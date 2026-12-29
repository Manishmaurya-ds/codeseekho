"""psycopg2 for the browser: the same names and the same behaviour, connected to the PostgreSQL that runs in the page.

Like the real library it writes the parameters into the SQL text itself, opens a transaction before the first command
and turns the answers of PostgreSQL into Python values. Only one connection is really open at a time.
"""
import collections
import datetime
import decimal
import json
import os
import re
import sys
import types
import uuid

import cs_bridge


# ---------------------------------------------------------------- errors
class Error(Exception):
    pgcode = None
    pgerror = None
    cursor = None
    diag = None


class Warning(Exception):  # noqa: A001
    pass


class InterfaceError(Error):
    pass


class DatabaseError(Error):
    pass


class DataError(DatabaseError):
    pass


class OperationalError(DatabaseError):
    pass


class IntegrityError(DatabaseError):
    pass


class InternalError(DatabaseError):
    pass


class ProgrammingError(DatabaseError):
    pass


class NotSupportedError(DatabaseError):
    pass


class QueryCanceledError(OperationalError):
    pass


for _c in (Error, Warning, InterfaceError, DatabaseError, DataError, OperationalError, IntegrityError, InternalError, ProgrammingError, NotSupportedError):
    _c.__module__ = "psycopg2"
QueryCanceledError.__module__ = "psycopg2.extensions"

_CODES = {  # SQLSTATE: (name, class above it)
    "23502": ("NotNullViolation", IntegrityError), "23503": ("ForeignKeyViolation", IntegrityError), "23505": ("UniqueViolation", IntegrityError),
    "23514": ("CheckViolation", IntegrityError), "23P01": ("ExclusionViolation", IntegrityError), "23000": ("IntegrityConstraintViolation", IntegrityError),
    "23001": ("RestrictViolation", IntegrityError),
    "22001": ("StringDataRightTruncation", DataError), "22003": ("NumericValueOutOfRange", DataError), "22007": ("InvalidDatetimeFormat", DataError),
    "22008": ("DatetimeFieldOverflow", DataError), "22012": ("DivisionByZero", DataError), "22P02": ("InvalidTextRepresentation", DataError),
    "22023": ("InvalidParameterValue", DataError), "2201X": ("InvalidRowCountInResultOffsetClause", DataError), "22026": ("StringDataLengthMismatch", DataError),
    "25P02": ("InFailedSqlTransaction", InternalError), "25001": ("ActiveSqlTransaction", InternalError), "25006": ("ReadOnlySqlTransaction", InternalError),
    "42601": ("SyntaxError", ProgrammingError), "42P01": ("UndefinedTable", ProgrammingError), "42703": ("UndefinedColumn", ProgrammingError),
    "42883": ("UndefinedFunction", ProgrammingError), "42P07": ("DuplicateTable", ProgrammingError), "42701": ("DuplicateColumn", ProgrammingError),
    "42702": ("AmbiguousColumn", ProgrammingError), "42803": ("GroupingError", ProgrammingError), "42804": ("DatatypeMismatch", ProgrammingError),
    "42501": ("InsufficientPrivilege", ProgrammingError), "42710": ("DuplicateObject", ProgrammingError), "42704": ("UndefinedObject", ProgrammingError),
    "42P10": ("InvalidColumnReference", ProgrammingError), "42830": ("InvalidForeignKey", ProgrammingError), "42712": ("DuplicateAlias", ProgrammingError),
    "42P02": ("UndefinedParameter", ProgrammingError), "42P18": ("IndeterminateDatatype", ProgrammingError), "42P16": ("InvalidTableDefinition", ProgrammingError),
    "42846": ("CannotCoerce", ProgrammingError), "42611": ("InvalidColumnDefinition", ProgrammingError), "42P19": ("InvalidRecursion", ProgrammingError),
    "42P20": ("WindowingError", ProgrammingError), "21000": ("CardinalityViolation", ProgrammingError), "3F000": ("InvalidSchemaName", ProgrammingError),
    "3D000": ("InvalidCatalogName", ProgrammingError), "0A000": ("FeatureNotSupported", NotSupportedError), "40001": ("SerializationFailure", OperationalError),
    "40P01": ("DeadlockDetected", OperationalError), "57014": ("QueryCanceled", QueryCanceledError), "2BP01": ("DependentObjectsStillExist", InternalError),
    "P0001": ("RaiseException", InternalError), "P0002": ("NoDataFound", InternalError), "P0003": ("TooManyRows", InternalError), "P0004": ("AssertFailure", InternalError),
    "55P03": ("LockNotAvailable", OperationalError), "55000": ("ObjectNotInPrerequisiteState", OperationalError), "3B001": ("InvalidSavepointSpecification", InternalError),
    "54000": ("ProgramLimitExceeded", OperationalError), "54001": ("StatementTooComplex", OperationalError),
}
_CLASS = {"22": DataError, "23": IntegrityError, "42": ProgrammingError, "3D": ProgrammingError, "3F": ProgrammingError, "26": ProgrammingError, "34": ProgrammingError,
          "21": ProgrammingError, "0A": NotSupportedError, "40": OperationalError, "53": OperationalError, "54": OperationalError, "55": OperationalError,
          "57": OperationalError, "58": OperationalError, "25": InternalError, "2B": InternalError, "P0": InternalError}
errors = types.ModuleType("psycopg2.errors")
errorcodes = types.ModuleType("psycopg2.errorcodes")
_BY_CODE = {}
_upper = lambda name: re.sub(r"(?<!^)(?=[A-Z])", "_", name).upper()  # noqa: E731
for _code, (_name, _base) in _CODES.items():
    _BY_CODE[_code] = type(_name, (_base,), {"__module__": "psycopg2.errors"})
    setattr(errors, _name, _BY_CODE[_code])
    setattr(errorcodes, _upper(_name), _code)
errors.lookup = lambda code: _BY_CODE[code]
errorcodes.lookup = lambda code: _upper(_CODES[code][0])


class Diagnostics:
    def __init__(self, e):
        self.sqlstate, self.severity, self.message_primary = e.get("code"), e.get("severity"), e.get("message")
        self.message_detail, self.message_hint = e.get("detail"), e.get("hint")
        self.table_name, self.column_name, self.constraint_name, self.schema_name = e.get("table"), e.get("column"), e.get("constraint"), e.get("schema")
        self.statement_position, self.context = e.get("position"), e.get("where")


def _error(e, sql, cursor=None):
    text = e["message"]
    if e.get("position"):
        upto = sql[: int(e["position"]) - 1]
        line = upto.count("\n") + 1
        head = f"LINE {line}: "
        text += f"\n{head}{sql.split(chr(10))[line - 1]}\n{' ' * (len(head) + len(upto) - upto.rfind(chr(10)) - 1)}^"
    text += "\n"
    for label, key in (("DETAIL", "detail"), ("HINT", "hint"), ("CONTEXT", "where")):
        if e.get(key):
            text += f"{label}:  {e[key]}\n"
    exc = (_BY_CODE.get(e["code"]) or _CLASS.get(e["code"][:2], DatabaseError))(text)
    exc.pgcode, exc.pgerror, exc.cursor, exc.diag = e["code"], f"{e.get('severity', 'ERROR')}:  {text}", cursor, Diagnostics(e)
    return exc


# ---------------------------------------------------------------- Python value -> SQL text
class AsIs:
    def __init__(self, adapted):
        self.adapted = adapted

    def getquoted(self):
        return str(self.adapted).encode()

    def __str__(self):
        return str(self.adapted)


class Binary:
    def __init__(self, obj):
        self.adapted = bytes(obj)

    def getquoted(self):
        return ("'\\x" + self.adapted.hex() + "'::bytea").encode()


class Json:
    def __init__(self, adapted, dumps=None):
        self.adapted, self._dumps = adapted, dumps or json.dumps

    def getquoted(self):
        return _quote(self._dumps(self.adapted)).encode()


_adapters = {}


def _quote(text):
    if "\x00" in text:
        raise ValueError("A string literal cannot contain NUL (0x00) characters.")
    q = text.replace("'", "''")
    return " E'" + q.replace("\\", "\\\\") + "'" if "\\" in q else "'" + q + "'"


def _literal(v):  # noqa: C901
    for cls in type(v).__mro__:
        if cls in _adapters:
            w = _adapters[cls](v)
            q = w.getquoted() if hasattr(w, "getquoted") else str(w)
            return q.decode() if isinstance(q, bytes) else q
    if v is None:
        return "NULL"
    if hasattr(v, "getquoted"):
        q = v.getquoted()
        return q.decode() if isinstance(q, bytes) else q
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, int):
        return str(int(v)) if v >= 0 else f" {int(v)}"
    if isinstance(v, float) and type(v).__module__ != "numpy":
        if v != v or v in (float("inf"), float("-inf")):
            return f"'{'NaN' if v != v else 'Infinity' if v > 0 else '-Infinity'}'::float"
        return repr(float(v)) if v >= 0 else f" {float(v)!r}"
    if isinstance(v, decimal.Decimal):
        return "'NaN'::numeric" if v.is_nan() else str(v) if v >= 0 else f" {v}"
    if isinstance(v, str):
        return _quote(v)
    if isinstance(v, (bytes, bytearray, memoryview)):
        return "'\\x" + bytes(v).hex() + "'::bytea"
    if isinstance(v, datetime.datetime):
        return f"'{v.isoformat()}'::timestamp" + ("tz" if v.tzinfo else "")
    if isinstance(v, datetime.date):
        return f"'{v.isoformat()}'::date"
    if isinstance(v, datetime.time):
        return f"'{v.isoformat()}'::time" + ("tz" if v.tzinfo else "")
    if isinstance(v, datetime.timedelta):
        return f"'{v.days} days {v.seconds}.{v.microseconds:06d} seconds'::interval"
    if isinstance(v, list):
        return "ARRAY[" + ",".join(_literal(x) for x in v) + "]" if v else "'{}'"
    if isinstance(v, tuple):
        return "(" + ", ".join(_literal(x) for x in v) + ")"
    name = f"numpy.{type(v).__name__}" if type(v).__module__ == "numpy" else type(v).__name__
    raise ProgrammingError(f"can't adapt type '{name}'")


def _fill(query, params):
    """Puts the parameters into the query, exactly where %s or %(name)s stand."""
    if isinstance(query, Composable):
        query = query.as_string(None)
    if isinstance(query, bytes):
        query = query.decode()
    if params is None or (not params and not isinstance(params, collections.abc.Mapping)):
        return query
    named = isinstance(params, collections.abc.Mapping)
    values = None if named else list(params)
    out, i, n = [], 0, 0
    for m in re.finditer(r"%(?:\((\w[^)]*)\))?(.?)", query, re.S):
        out.append(query[i:m.start()])
        i = m.end()
        name, kind = m.groups()
        if kind == "%" and name is None:
            out.append("%")
            continue
        if not kind:
            raise ProgrammingError("incomplete placeholder: '%' without 's'" if name is None else "incomplete placeholder: '%(' without ')'")
        if kind != "s":
            raise ValueError(f"unsupported format character '{kind}' (0x{ord(kind):x}) at index {m.end() - 1}")
        if name is not None:
            if not named:
                raise TypeError("format requires a mapping")
            out.append(_literal(params[name]))
        else:
            if named:
                raise TypeError("dict is not a sequence")
            if n >= len(values):
                raise IndexError("list index out of range" if isinstance(params, list) else "tuple index out of range")
            out.append(_literal(values[n]))
            n += 1
    out.append(query[i:])
    if not named and n < len(values):
        raise TypeError("not all arguments converted during string formatting")
    return "".join(out)


# ---------------------------------------------------------------- SQL text -> Python value
def _zone(text):
    m = re.search(r"([+-])(\d\d)(?::?(\d\d))?$", text)
    minutes = (int(m[2]) * 60 + int(m[3] or 0)) * (-1 if m[1] == "-" else 1)
    return datetime.timezone.utc if minutes == 0 else datetime.timezone(datetime.timedelta(minutes=minutes))


def _micro(text):
    return int((text or "0").ljust(6, "0")[:6])


def _stamp(text):
    if "infinity" in text:
        return datetime.datetime.max if text[0] != "-" else datetime.datetime.min
    m = re.match(r"(\d+)-(\d\d)-(\d\d)[ T](\d\d):(\d\d):(\d\d)(?:\.(\d+))?(.*)$", text)
    return datetime.datetime(*(int(m[i]) for i in range(1, 7)), _micro(m[7]), _zone(m[8]) if m[8] else None)


def _time(text):
    m = re.match(r"(\d\d):(\d\d):(\d\d)(?:\.(\d+))?(.*)$", text)
    return datetime.time(int(m[1]) % 24, int(m[2]), int(m[3]), _micro(m[4]), _zone(m[5]) if m[5] else None)


def _interval(text):
    days = sum(int(n) * {"y": 365, "m": 30, "d": 1}[u] for n, u in re.findall(r"(-?\d+) (y|m|d)", text))
    m = re.search(r"(-?)(\d+):(\d\d):(\d\d)(?:\.(\d+))?", text)
    if not m:
        return datetime.timedelta(days=days)
    sec = int(m[2]) * 3600 + int(m[3]) * 60 + int(m[4]) + _micro(m[5]) / 1e6
    return datetime.timedelta(days=days, seconds=-sec if m[1] else sec)


def _array(text, cast):
    """'{1,2,NULL}' -> [1, 2, None], also nested and with quotes."""
    if text[0] == "[":
        text = text[text.index("=") + 1:]
    pos = 0

    def read():
        nonlocal pos
        out = []
        pos += 1
        while text[pos] != "}":
            c = text[pos]
            if c == ",":
                pos += 1
            elif c == "{":
                out.append(read())
            elif c == '"':
                pos += 1
                s = ""
                while text[pos] != '"':
                    if text[pos] == "\\":
                        pos += 1
                    s += text[pos]
                    pos += 1
                pos += 1
                out.append(cast(s))
            else:
                end = pos
                while text[end] not in ",}":
                    end += 1
                s = text[pos:end]
                pos = end
                out.append(None if s == "NULL" else cast(s))
        pos += 1
        return out

    return read()


_text = lambda s: s  # noqa: E731
_CAST = {16: lambda s: s == "t", 20: int, 21: int, 23: int, 26: int, 700: float, 701: float, 1700: decimal.Decimal,
         1082: lambda s: datetime.date.max if s == "infinity" else datetime.date.fromisoformat(s), 1083: _time, 1266: _time, 1114: _stamp, 1184: _stamp, 1186: _interval,
         114: json.loads, 3802: json.loads, 17: lambda s: memoryview(bytes.fromhex(s[2:]))}
_ARRAYS = {1000: 16, 1005: 21, 1007: 23, 1016: 20, 1021: 700, 1022: 701, 1231: 1700, 1182: 1082, 1183: 1083, 1115: 1114, 1185: 1184, 1187: 1186, 1009: 25, 1015: 25, 1014: 25,
           199: 114, 3807: 3802}


def _value(text, oid):
    if text is None:
        return None
    if oid in _ARRAYS:
        return _array(text, _CAST.get(_ARRAYS[oid], _text))
    return _CAST.get(oid, _text)(text)


class Column(collections.namedtuple("Column", "name type_code display_size internal_size precision scale null_ok")):
    def __repr__(self):
        return f"Column(name={self.name!r}, type_code={self.type_code})"


# ---------------------------------------------------------------- connection and cursor
STATUS_READY, STATUS_BEGIN = 1, 2
_open = []


def _exec(sql):
    return json.loads(cs_bridge.exec(sql))


class connection:  # noqa: N801
    Error, Warning, InterfaceError, DatabaseError, DataError, OperationalError = Error, Warning, InterfaceError, DatabaseError, DataError, OperationalError
    IntegrityError, InternalError, ProgrammingError, NotSupportedError = IntegrityError, InternalError, ProgrammingError, NotSupportedError

    def __init__(self, settings, cursor_factory=None):
        self._set, self.cursor_factory = settings, cursor_factory
        self.closed, self._auto, self.status, self.notices = 0, False, STATUS_READY, []
        self.encoding, self.isolation_level, self.readonly, self.deferrable = "UTF8", None, None, None
        self.server_version, self.protocol_version = 180007, 3
        self.info = types.SimpleNamespace(dbname=settings.get("dbname"), user=settings.get("user"), host=settings.get("host"), port=int(settings.get("port") or 5432),
                                          server_version=180007, transaction_status=0, status=0, backend_pid=4711, password=settings.get("password"))
        _open.append(self)

    def __repr__(self):
        return f"<connection object at 0x7f3a5c2e; dsn: '{self.dsn}', closed: {self.closed}>"

    def _check(self):
        if self.closed:
            raise InterfaceError("connection already closed")

    @property
    def dsn(self):
        return " ".join(f"{k}={'xxx' if k == 'password' else v}" for k, v in self._set.items() if v)

    @property
    def autocommit(self):
        return self._auto

    @autocommit.setter
    def autocommit(self, on):
        if self.status == STATUS_BEGIN:
            raise ProgrammingError("set_session cannot be used inside a transaction")
        self._auto = bool(on)

    def set_session(self, isolation_level=None, readonly=None, deferrable=None, autocommit=None):
        self._check()
        if self.status == STATUS_BEGIN:
            raise ProgrammingError("set_session cannot be used inside a transaction")
        if isolation_level is not None:
            self.isolation_level = isolation_level
        if readonly is not None:
            self.readonly = readonly
        if autocommit is not None:
            self._auto = autocommit

    def set_isolation_level(self, level):
        if self.status == STATUS_BEGIN:
            self.commit()
        self._auto = level == 0
        self.isolation_level = level or None

    def set_client_encoding(self, enc):
        self.encoding = enc

    def get_dsn_parameters(self):
        return {k: str(v) for k, v in self._set.items() if v and k != "password"}

    def get_transaction_status(self):
        return 0 if self.status == STATUS_READY else 2

    def get_backend_pid(self):
        return 4711

    def _begin(self):
        if self._auto or self.status == STATUS_BEGIN:
            return
        level = {1: "READ COMMITTED", 2: "REPEATABLE READ", 3: "SERIALIZABLE", 4: "READ UNCOMMITTED"}.get(self.isolation_level, self.isolation_level)
        _exec("BEGIN" + (f" ISOLATION LEVEL {level}" if level else "") + (" READ ONLY" if self.readonly else ""))
        self.status = STATUS_BEGIN

    def cursor(self, name=None, cursor_factory=None, scrollable=None, withhold=False):
        self._check()
        return (cursor_factory or self.cursor_factory or cursor)(self, name)

    def commit(self):
        self._check()
        if self.status == STATUS_BEGIN:
            r = _exec("COMMIT")
            self.status = STATUS_READY
            if r["error"]:
                raise _error(r["error"], "COMMIT")

    def rollback(self):
        self._check()
        if self.status == STATUS_BEGIN:
            _exec("ROLLBACK")
        self.status = STATUS_READY

    def reset(self):
        self.rollback()
        _exec("RESET ALL")

    def cancel(self):
        pass

    def close(self):
        if not self.closed:
            if self.status == STATUS_BEGIN:
                _exec("ROLLBACK")
            self.closed, self.status = 1, STATUS_READY
            if self in _open:
                _open.remove(self)

    def __enter__(self):
        self._check()
        return self

    def __exit__(self, kind, exc, tb):
        if kind:
            self.rollback()
        else:
            self.commit()


class cursor:  # noqa: N801
    def __init__(self, conn, name=None):
        self.connection, self.name = conn, name
        self.closed, self.description, self.rowcount, self.query, self.statusmessage = False, None, -1, None, None
        self.arraysize, self.itersize, self.rownumber, self.lastrowid = 1, 2000, 0, 0
        self._rows, self.withhold, self.scrollable, self.row_factory = None, False, None, None

    def __repr__(self):
        return f"<cursor object at 0x7f3a5c2f; closed: {-1 if self.closed else 0}>"

    def _check(self):
        if self.closed:
            raise InterfaceError("cursor already closed")
        self.connection._check()

    def mogrify(self, query, vars=None):  # noqa: A002
        return _fill(query, vars).encode()

    def execute(self, query, vars=None):  # noqa: A002
        self._check()
        sql = _fill(query, vars)
        if not sql.strip():
            raise ProgrammingError("can't execute an empty query")
        self._run(sql)

    def _run(self, sql):
        conn = self.connection
        conn._begin()
        self.query = sql.encode()
        r = _exec(sql)
        conn.notices.extend(f"{n['severity']}:  {n['message']}\n" for n in r["notices"])
        if r["status"] == "I" and not conn._auto:
            conn.status = STATUS_READY  # the text itself contained COMMIT or ROLLBACK
        self.description, self._rows, self.rownumber = None, None, 0
        if r["error"]:
            self.rowcount = -1
            raise _error(r["error"], sql, self)
        last = r["results"][-1] if r["results"] else {"columns": None, "tag": "", "rows": []}
        self.statusmessage = last["tag"]
        count = re.search(r"(\d+)$", last["tag"] or "")
        self.rowcount = int(count[1]) if count else -1
        if last["columns"] is not None:
            oids = last["oids"]
            self.description = tuple(self._column(n, o, m) for n, o, m in zip(last["columns"], oids, last["mods"]))
            self._rows = [tuple(_value(v, o) for v, o in zip(row, oids)) for row in last["rows"]]

    @staticmethod
    def _column(name, oid, mod):
        size = {16: 1, 20: 8, 21: 2, 23: 4, 700: 4, 701: 8, 1082: 4, 1114: 8, 1184: 8}.get(oid, -1)
        precision = scale = None
        if oid == 1700 and mod > 0:
            precision, scale = (mod - 4) >> 16, (mod - 4) & 0xFFFF
        elif oid in (1042, 1043) and mod > 0:
            size = mod - 4
        return Column(name, oid, None, size, precision, scale, None)

    def executemany(self, query, vars_list):
        self._check()
        n = 0
        for v in vars_list:
            self.execute(query, v)
            n += max(0, self.rowcount)
        self.rowcount, self.description, self._rows = n, None, None

    def callproc(self, name, parameters=None):
        args = parameters or []
        text = ",".join(f"{k} := {_literal(v)}" for k, v in args.items()) if isinstance(args, dict) else ",".join(_literal(v) for v in args)
        self.execute(f"SELECT * FROM {name}({text})")
        return parameters

    def _need(self):
        self._check()
        if self._rows is None:
            raise ProgrammingError("no results to fetch")

    def _make(self, row):
        return row

    def fetchone(self):
        self._need()
        if self.rownumber >= len(self._rows):
            return None
        self.rownumber += 1
        return self._make(self._rows[self.rownumber - 1])

    def fetchmany(self, size=None):
        self._need()
        size = self.arraysize if size is None else size
        part = self._rows[self.rownumber:self.rownumber + size]
        self.rownumber += len(part)
        return [self._make(r) for r in part]

    def fetchall(self):
        self._need()
        part = self._rows[self.rownumber:]
        self.rownumber = len(self._rows)
        return [self._make(r) for r in part]

    def scroll(self, value, mode="relative"):
        self._need()
        to = self.rownumber + value if mode == "relative" else value
        if not 0 <= to < len(self._rows):
            raise ProgrammingError("scroll destination out of bounds")
        self.rownumber = to

    def __iter__(self):
        return self

    def __next__(self):
        row = self.fetchone()
        if row is None:
            raise StopIteration
        return row

    def close(self):
        self.closed = True

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self.close()

    def setinputsizes(self, sizes):
        pass

    def setoutputsize(self, size, column=None):
        pass

    # ---- COPY
    def copy_from(self, file, table, sep="\t", null="\\N", size=8192, columns=None):
        rows = []
        for line in file:
            line = (line.decode() if isinstance(line, bytes) else line).rstrip("\n")
            if line and line != "\\.":
                rows.append([None if v == null else v for v in line.split(sep)])
        self._insert(table, columns, rows)

    def _insert(self, table, columns, rows):
        self._check()
        cols = f" ({', '.join(_name(c) for c in columns)})" if columns else ""
        n = 0
        for i in range(0, len(rows), 500):
            part = rows[i:i + 500]
            self._run(f"INSERT INTO {_name(table)}{cols} VALUES " + ", ".join("(" + ", ".join("NULL" if v is None else _quote(str(v)) for v in r) + ")" for r in part))
            n += len(part)
        self.rowcount, self.statusmessage, self.description, self._rows = n, f"COPY {n}", None, None

    def copy_to(self, file, table, sep="\t", null="\\N", columns=None):
        self._out(file, f"SELECT {', '.join(_name(c) for c in columns) if columns else '*'} FROM {_name(table)}", sep, null, False, False)

    def _out(self, file, sql, sep, null, header, is_csv):
        import csv

        self._check()
        self.connection._begin()
        r = _exec(sql)
        if r["error"]:
            raise _error(r["error"], sql, self)
        res = r["results"][-1]
        if is_csv:
            w = csv.writer(file, delimiter=sep, lineterminator="\n")
            if header:
                w.writerow(res["columns"])
            w.writerows([null if v is None else v for v in row] for row in res["rows"])
        else:
            for row in res["rows"]:
                file.write(sep.join(null if v is None else v for v in row) + "\n")
        self.rowcount = len(res["rows"])

    def copy_expert(self, sql, file, size=8192):
        import csv

        m = re.match(r"\s*COPY\s+(\((?P<q>.*)\)|(?P<t>[\w.\"]+)\s*(\((?P<c>[^)]*)\))?)\s+(?P<d>FROM|TO)\s+STD(IN|OUT)\s*(?P<o>.*)$", _fill(sql, None), re.I | re.S)
        if not m:
            raise ProgrammingError("copy_expert needs a COPY ... FROM STDIN or COPY ... TO STDOUT statement")
        o = m["o"]
        is_csv = bool(re.search(r"\bCSV\b", o, re.I))
        header = bool(re.search(r"\bHEADER\b(?!\s*(false|off))", o, re.I))
        d = re.search(r"DELIMITER\s+(?:AS\s+)?E?'(\\t|.)'", o, re.I)
        sep = (d[1] if d else ("," if is_csv else "\t")).replace("\\t", "\t")
        nul = re.search(r"\bNULL\s+(?:AS\s+)?'([^']*)'", o, re.I)
        null = nul[1] if nul else ("" if is_csv else "\\N")
        cols = [c.strip().strip('"') for c in m["c"].split(",")] if m["c"] else None
        if m["d"].upper() == "TO":
            self._out(file, m["q"] or f"SELECT {m['c'] or '*'} FROM {m['t']}", sep, null, header, is_csv)
            return
        text = file.read()
        text = text.decode() if isinstance(text, bytes) else text
        rows = list(csv.reader(text.splitlines(), delimiter=sep)) if is_csv else [x.split(sep) for x in text.splitlines()]
        self._insert(m["t"].strip('"'), cols, [[None if v == null else v for v in r] for r in rows[header:] if r])


def _name(n):
    return ".".join(p if re.fullmatch(r"[a-z_][a-z0-9_$]*", p) else '"' + p.strip('"').replace('"', '""') + '"' for p in str(n).split("."))


def parse_dsn(dsn):
    if re.match(r"postgres(ql)?://", dsn):
        from urllib.parse import parse_qsl, unquote, urlsplit

        u = urlsplit(dsn)
        out = {"user": unquote(u.username or ""), "password": unquote(u.password or ""), "dbname": u.path.lstrip("/"), "host": u.hostname, "port": str(u.port or ""), **dict(parse_qsl(u.query))}
        return {k: v for k, v in out.items() if v}
    out, rest = {}, dsn
    while rest.strip():
        m = re.match(r"\s*(\w+)\s*=\s*('(?:[^'\\]|\\.)*'|\S*)", rest)
        if not m:
            raise ProgrammingError(f'invalid dsn: missing "=" after "{rest.strip().split()[0]}" in connection info string\n')
        out[m[1]] = re.sub(r"\\(.)", r"\1", m[2][1:-1]) if m[2].startswith("'") else m[2]
        rest = rest[m.end():]
    return out


_KNOWN = set("dbname database user password host port connect_timeout options sslmode application_name client_encoding keepalives hostaddr service keepalives_idle keepalives_interval "
             "keepalives_count target_session_attrs sslrootcert sslcert sslkey passfile".split())


def connect(dsn=None, connection_factory=None, cursor_factory=None, **kwargs):
    if dsn is None and not kwargs:
        raise TypeError("missing dsn and no parameters")
    s = parse_dsn(dsn) if dsn else {}
    for k, v in kwargs.items():
        if k not in _KNOWN:
            raise ProgrammingError(f'invalid dsn: invalid connection option "{k}"\n')
        s["dbname" if k == "database" else k] = v
    for k, env in (("dbname", "PGDATABASE"), ("user", "PGUSER"), ("password", "PGPASSWORD"), ("host", "PGHOST"), ("port", "PGPORT")):
        if s.get(k) is None and os.environ.get(env):
            s[k] = os.environ[env]
    if not s.get("user"):
        s["user"] = "postgres"
    name = s["dbname"] = s.get("dbname") or s["user"]
    s["host"], s["port"] = s.get("host") or "localhost", s.get("port") or "5432"
    where = f'connection to server at "{s["host"]}" (127.0.0.1), port {s["port"]} failed: '
    if str(s["host"]) not in ("localhost", "127.0.0.1", "::1") and not str(s["host"]).startswith("/"):
        raise OperationalError(f'could not translate host name "{s["host"]}" to address: Name or service not known\n')
    if str(s["port"]) != "5432":
        raise OperationalError(where + "Connection refused\n\tIs the server running on that host and accepting TCP/IP connections?\n")
    if name not in cs_bridge.names().split():
        raise OperationalError(where + f'FATAL:  database "{name}" does not exist\n')
    if name != cs_bridge.current():
        for c in _open:
            c.closed = 2  # the page has one server process: a second database takes its place
        cs_bridge.use(name)
    return (connection_factory or connection)(s, cursor_factory)


# ---------------------------------------------------------------- psycopg2.extras
class DictRow(list):
    __slots__ = ("_index",)

    def __init__(self, cur, row):
        super().__init__(row)
        self._index = {d.name: i for i, d in enumerate(cur.description)}

    def __getitem__(self, x):
        return list.__getitem__(self, self._index[x] if isinstance(x, str) else x)

    def __setitem__(self, x, v):
        list.__setitem__(self, self._index[x] if isinstance(x, str) else x, v)

    def keys(self):
        return iter(self._index)

    def values(self):
        return iter(list(self))

    def items(self):
        return iter((k, self[k]) for k in self._index)

    def get(self, x, default=None):
        return self[x] if x in self._index else default

    def copy(self):
        return dict(self.items())

    def __contains__(self, x):
        return x in self._index


class DictCursor(cursor):
    def _make(self, row):
        return DictRow(self, row)


class RealDictRow(dict):
    pass


class RealDictCursor(cursor):
    def _make(self, row):
        return RealDictRow(zip([d.name for d in self.description], row))


class NamedTupleCursor(cursor):
    def _make(self, row):
        names = [re.sub(r"\W", "_", d.name) for d in self.description]
        return collections.namedtuple("Record", ["f" + n if n[0] in "_0123456789" else n for n in names], rename=True)._make(row)


class LoggingConnection(connection):
    def initialize(self, logobj):
        self._log = logobj


def execute_batch(cur, sql, argslist, page_size=100):
    args = list(argslist)
    for i in range(0, len(args), page_size):
        cur.execute(";".join(_fill(sql, a) for a in args[i:i + page_size]))


def execute_values(cur, sql, argslist, template=None, page_size=100, fetch=False):
    text = sql.as_string(cur) if isinstance(sql, Composable) else sql
    if len(re.findall(r"(?<!%)%s", text)) != 1:
        raise ValueError("the query contains " + ("more than one '%s' placeholder" if "%s" in text else "no '%s' placeholder"))
    args, out = list(argslist), []
    pre, post = re.split(r"(?<!%)%s", text)
    for i in range(0, len(args), page_size):
        rows = ",".join(_fill(template, a) if template else "(" + ",".join(_literal(v) for v in a) + ")" for a in args[i:i + page_size])
        cur._check()
        cur._run(pre.replace("%%", "%") + rows + post.replace("%%", "%"))
        if fetch:
            out.extend(cur.fetchall())
    return out if fetch else None


def register_adapter(cls, func):
    _adapters[cls] = func


def adapt(v):
    class _Adapted:
        adapted = v

        def getquoted(self):
            return _literal(v).encode()

        def __str__(self):
            return _literal(v)

    return _Adapted()


def register_uuid(oids=None, conn_or_curs=None):
    _CAST[2950] = uuid.UUID
    _ARRAYS[2951] = 2950
    _adapters[uuid.UUID] = lambda u: AsIs(f"'{u}'::uuid")


# ---------------------------------------------------------------- psycopg2.sql
class Composable:
    def __init__(self, wrapped):
        self._wrapped = wrapped

    def __repr__(self):
        return f"{type(self).__name__}({self._wrapped!r})"

    def __add__(self, other):
        return Composed([self]) + (other if isinstance(other, Composed) else Composed([other]))

    def __mul__(self, n):
        return Composed([self] * n)

    def __eq__(self, other):
        return type(self) is type(other) and self._wrapped == other._wrapped

    __hash__ = None


class Composed(Composable):
    def __init__(self, seq):
        items = list(seq)
        for i in items:
            if not isinstance(i, Composable):
                raise TypeError(f"Composed elements must be Composable, got {i!r} instead")
        super().__init__(items)

    seq = property(lambda self: list(self._wrapped))

    def as_string(self, context=None):
        return "".join(x.as_string(context) for x in self._wrapped)

    def __iter__(self):
        return iter(self._wrapped)

    def __add__(self, other):
        return Composed(self._wrapped + (other._wrapped if isinstance(other, Composed) else [other]))

    def join(self, joiner):
        return (SQL(joiner) if isinstance(joiner, str) else joiner).join(self._wrapped)


class SQL(Composable):
    string = property(lambda self: self._wrapped)

    def as_string(self, context=None):
        return self._wrapped

    def format(self, *args, **kwargs):
        import string

        out, n = [], 0
        for text, name, spec, conv in string.Formatter().parse(self._wrapped):
            if text:
                out.append(SQL(text))
            if name is None:
                continue
            if spec or conv:
                raise ValueError("no format specification supported by SQL" if spec else "no format conversion supported by SQL")
            if name == "":
                out.append(args[n])
                n += 1
            else:
                out.append(args[int(name)] if name.isdigit() else kwargs[name])
        return Composed(out)

    def join(self, seq):
        out = []
        for i, x in enumerate(seq):
            if i:
                out.append(self)
            out.append(x)
        return Composed(out)


class Identifier(Composable):
    def __init__(self, *strings):
        if not strings:
            raise TypeError("Identifier cannot be empty")
        for s in strings:
            if not isinstance(s, str):
                raise TypeError("SQL identifier parts must be strings")
        super().__init__(strings)

    strings = property(lambda self: self._wrapped)
    string = property(lambda self: self._wrapped[0])

    def __repr__(self):
        return f"Identifier({', '.join(map(repr, self._wrapped))})"

    def as_string(self, context=None):
        return ".".join('"' + s.replace('"', '""') + '"' for s in self._wrapped)


class Literal(Composable):
    wrapped = property(lambda self: self._wrapped)

    def as_string(self, context=None):
        return _literal(self._wrapped)


class Placeholder(Composable):
    def __init__(self, name=None):
        super().__init__(name)

    name = property(lambda self: self._wrapped)

    def __repr__(self):
        return f"Placeholder({'' if self._wrapped is None else repr(self._wrapped)})"

    def as_string(self, context=None):
        return "%s" if self._wrapped is None else f"%({self._wrapped})s"


# ---------------------------------------------------------------- psycopg2.pool
class PoolError(Error):
    pass


class SimpleConnectionPool:
    def __init__(self, minconn, maxconn, *args, **kwargs):
        self.minconn, self.maxconn, self.closed = int(minconn), int(maxconn), False
        self._args, self._kwargs, self._used = args, kwargs, {}
        self._free = [connect(*args, **kwargs) for _ in range(self.minconn)]

    def getconn(self, key=None):
        if self.closed:
            raise PoolError("connection pool is closed")
        if not self._free:
            if len(self._used) >= self.maxconn:
                raise PoolError("connection pool exhausted")
            self._free.append(connect(*self._args, **self._kwargs))
        conn = self._free.pop()
        self._used[id(conn)] = conn
        return conn

    def putconn(self, conn, key=None, close=False):
        if self.closed:
            raise PoolError("connection pool is closed")
        if id(conn) not in self._used:
            raise PoolError("trying to put unkeyed connection")
        del self._used[id(conn)]
        if close or conn.closed or len(self._free) >= self.minconn:
            conn.close()
        else:
            conn.rollback()
            self._free.append(conn)

    def closeall(self):
        if self.closed:
            raise PoolError("connection pool is closed")
        for c in self._free + list(self._used.values()):
            c.close()
        self.closed = True


class ThreadedConnectionPool(SimpleConnectionPool):
    pass


# ---------------------------------------------------------------- the modules under their usual names
def _module(name, **content):
    m = types.ModuleType(name)
    m.__dict__.update(content)
    m.__file__ = f"{name.replace('.', '/')}.py"
    sys.modules[name] = m
    return m


def install():
    err = {c.__name__: c for c in (Error, Warning, InterfaceError, DatabaseError, DataError, OperationalError, IntegrityError, InternalError, ProgrammingError, NotSupportedError)}
    ext = _module("psycopg2.extensions", connection=connection, cursor=cursor, AsIs=AsIs, Binary=Binary, register_adapter=register_adapter, adapt=adapt, parse_dsn=parse_dsn, Column=Column,
                  Diagnostics=Diagnostics, QueryCanceledError=QueryCanceledError, ISOLATION_LEVEL_AUTOCOMMIT=0, ISOLATION_LEVEL_READ_UNCOMMITTED=4, ISOLATION_LEVEL_READ_COMMITTED=1,
                  ISOLATION_LEVEL_REPEATABLE_READ=2, ISOLATION_LEVEL_SERIALIZABLE=3, STATUS_READY=1, STATUS_BEGIN=2, STATUS_IN_TRANSACTION=2, TRANSACTION_STATUS_IDLE=0,
                  TRANSACTION_STATUS_INTRANS=2, TRANSACTION_STATUS_INERROR=3, QuotedString=lambda s: adapt(str(s)), quote_ident=lambda s, scope=None: '"' + s.replace('"', '""') + '"',
                  new_type=lambda oids, name, f: (tuple(oids), name, f), register_type=lambda t, scope=None: [_CAST.__setitem__(o, lambda s, f=t[2]: f(s, None)) for o in t[0]],
                  make_dsn=lambda dsn=None, **k: " ".join([dsn or ""] + [f"{a}={b}" for a, b in k.items()]).strip())
    nothing = lambda *a, **k: None  # noqa: E731
    extras = _module("psycopg2.extras", DictCursor=DictCursor, RealDictCursor=RealDictCursor, NamedTupleCursor=NamedTupleCursor, DictRow=DictRow, RealDictRow=RealDictRow, Json=Json,
                     execute_batch=execute_batch, execute_values=execute_values, register_uuid=register_uuid, register_json=nothing, LoggingConnection=LoggingConnection,
                     register_default_json=nothing, register_default_jsonb=nothing, register_hstore=nothing)
    sql = _module("psycopg2.sql", SQL=SQL, Identifier=Identifier, Literal=Literal, Placeholder=Placeholder, Composed=Composed, Composable=Composable, NULL=SQL("NULL"), DEFAULT=SQL("DEFAULT"))
    pool = _module("psycopg2.pool", SimpleConnectionPool=SimpleConnectionPool, ThreadedConnectionPool=ThreadedConnectionPool, PoolError=PoolError, AbstractConnectionPool=SimpleConnectionPool)
    sys.modules["psycopg2.errors"], sys.modules["psycopg2.errorcodes"] = errors, errorcodes
    main = _module("psycopg2", connect=connect, extensions=ext, extras=extras, sql=sql, pool=pool, errors=errors, errorcodes=errorcodes, __version__="2.9.11 (dt dec pq3 ext lo64)", apilevel="2.0",
                   threadsafety=2, paramstyle="pyformat", Binary=Binary, Date=datetime.date, Time=datetime.time, Timestamp=datetime.datetime, STRING=1043, NUMBER=23, BINARY=17, DATETIME=1114,
                   ROWID=26, __libpq_version__=170000, **err)
    main.__path__ = []


def fresh():
    """Before every program: no open connections, no special adapters, the usual variables for the login."""
    for c in list(_open):
        c.closed = 1
    _open.clear()
    _adapters.clear()
    _CAST.pop(2950, None)
    cs_bridge.use(cs_bridge.current())  # every program finds the database as it was in the beginning
    install()
    for k, v in {"PGUSER": "postgres", "PGPASSWORD": "practice", "PGHOST": "localhost", "PGPORT": "5432"}.items():
        os.environ.setdefault(k, v)
