"""mysql.connector, pymysql and MySQLdb for the browser: the same names and habits, answered by SQLite.

There is no MySQL server in a browser. This stand-in understands the MySQL of courses and exams: AUTO_INCREMENT, SHOW TABLES,
DESCRIBE, texts in double quotes, %s, NOW(), DATE_FORMAT() ... Nothing is saved without commit(), as in the real library.
"""
import datetime
import decimal
import math
import os
import random
import re
import shutil
import sqlite3
import sys
import tempfile
import types

HERE = os.path.dirname(os.path.abspath(__file__))
_DIR = None
_made = {}
_last = [None]
_open = []


# ---------------------------------------------------------------- errors
class Error(Exception):
    def __init__(self, msg=None, errno=None, sqlstate=None):
        super().__init__(msg)
        self.msg, self.errno, self.sqlstate = msg, -1 if errno is None else errno, sqlstate
        self.args = (self.errno, self._text(), sqlstate) if errno else (msg,)

    def _text(self):
        return f"{self.errno} ({self.sqlstate}): {self.msg}" if self.sqlstate else f"{self.errno}: {self.msg}" if self.errno != -1 else str(self.msg)

    def __str__(self):
        return self._text()


class Warning(Exception):  # noqa: A001
    pass


class InterfaceError(Error):
    pass


class DatabaseError(Error):
    pass


class InternalError(DatabaseError):
    pass


class OperationalError(DatabaseError):
    pass


class ProgrammingError(DatabaseError):
    pass


class IntegrityError(DatabaseError):
    pass


class DataError(DatabaseError):
    pass


class NotSupportedError(DatabaseError):
    pass


for _c in (Error, Warning, InterfaceError, DatabaseError, InternalError, OperationalError, ProgrammingError, IntegrityError, DataError, NotSupportedError):
    _c.__module__ = "mysql.connector.errors"

CODES = {"ER_DUP_ENTRY": 1062, "ER_NO_SUCH_TABLE": 1146, "ER_BAD_DB_ERROR": 1049, "ER_ACCESS_DENIED_ERROR": 1045, "ER_PARSE_ERROR": 1064, "ER_BAD_FIELD_ERROR": 1054, "ER_BAD_NULL_ERROR": 1048,
         "ER_TABLE_EXISTS_ERROR": 1050, "ER_DB_CREATE_EXISTS": 1007, "ER_DB_DROP_EXISTS": 1008, "ER_NO_REFERENCED_ROW_2": 1452, "ER_ROW_IS_REFERENCED_2": 1451, "ER_NO_DB_ERROR": 1046,
         "ER_WRONG_VALUE_COUNT_ON_ROW": 1136, "ER_CHECK_CONSTRAINT_VIOLATED": 3819, "CR_CONN_HOST_ERROR": 2003, "CR_SERVER_GONE_ERROR": 2006, "ER_BAD_TABLE_ERROR": 1051}


def _translate_error(exc, sql, db):
    t = str(exc)
    m = re.match(r"no such table: (?:main\.)?(.+)", t)
    if m:
        drop = re.match(r"\s*DROP\b", sql, re.I)
        return ProgrammingError(f"Unknown table '{db}.{m[1]}'", 1051, "42S02") if drop else ProgrammingError(f"Table '{db}.{m[1]}' doesn't exist", 1146, "42S02")
    m = re.match(r"no such column: (.+)|table (\w+) has no column named (\w+)", t)
    if m:
        name = m[1] or m[3]
        place = "field list" if m[3] or not re.search(rf"\b(?:WHERE|ON)\b[\s\S]*{re.escape(name)}", sql, re.I) or re.search(rf"SELECT[\s\S]*?{re.escape(name)}[\s\S]*?FROM", sql, re.I) else "where clause"
        return ProgrammingError(f"Unknown column '{name}' in '{place}'", 1054, "42S22")
    m = re.match(r"table [`\"]?(\w+)[`\"]? already exists", t)
    if m:
        return ProgrammingError(f"Table '{m[1]}' already exists", 1050, "42S01")
    m = re.match(r"UNIQUE constraint failed: (.+)", t)
    if m:
        cols = [c.split(".") for c in m[1].split(", ")]
        key = _key_name(db, cols[0][0], [c[1] for c in cols])
        return IntegrityError(f"Duplicate entry '{_dup_value(sql, db, cols)}' for key '{cols[0][0]}.{key}'", 1062, "23000")
    m = re.match(r"NOT NULL constraint failed: \w+\.(\w+)", t)
    if m:
        given = re.search(r"\(([^()]*)\)\s*VALUES", sql, re.I)
        if given and m[1].lower() not in [x.strip(' `"').lower() for x in given[1].split(",")]:
            return DatabaseError(f"Field '{m[1]}' doesn't have a default value", 1364, "HY000")
        return IntegrityError(f"Column '{m[1]}' cannot be null", 1048, "23000")
    if t.startswith("FOREIGN KEY constraint failed"):
        if re.match(r"\s*(DELETE|UPDATE|DROP)", sql, re.I):
            return IntegrityError("Cannot delete or update a parent row: a foreign key constraint fails", 1451, "23000")
        return IntegrityError("Cannot add or update a child row: a foreign key constraint fails", 1452, "23000")
    m = re.match(r"CHECK constraint failed: (.+)", t)
    if m:
        return DatabaseError(f"Check constraint '{m[1]}' is violated.", 3819, "HY000")
    if re.search(r"has \d+ columns but \d+ values|\d+ values for \d+ columns", t):
        return DataError("Column count doesn't match value count at row 1", 1136, "21S01")
    m = re.match(r"no such function: (\w+)", t)
    if m:
        return ProgrammingError(f"FUNCTION {db}.{m[1]} does not exist", 1305, "42000")
    m = re.match(r'near "([^"]*)": syntax error', t)
    if m or "incomplete input" in t or "unrecognized token" in t:
        i = sql.find(m[1]) if m and m[1] else len(sql)
        near = sql[i:i + 80].rstrip(";\n ") if i >= 0 else m[1]
        return ProgrammingError(f"You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '{near}' at line {sql[:max(i, 0)].count(chr(10)) + 1}", 1064, "42000")
    return DatabaseError(t[0].upper() + t[1:], 1105, "HY000")


def _key_name(db, table, cols):
    try:
        con = sqlite3.connect(_path(db))
        pk = [r[1] for r in con.execute(f'PRAGMA table_info("{table}")') if r[5]]
        con.close()
        return "PRIMARY" if [c.lower() for c in pk] == [c.lower() for c in cols] else cols[0]
    except sqlite3.Error:
        return cols[0]


def _dup_value(sql, db, cols):
    m = re.search(r"VALUES\s*\(([\s\S]*?)\)\s*(?:;|$|ON\b)", sql, re.I)
    if not m:
        return "?"
    vals = [x.strip().strip("'") for x in re.findall(r"'(?:[^']|'')*'|[^,]+", m[1])]
    named = re.search(r"INTO\s+\S+\s*\(([^()]*)\)\s*VALUES", sql, re.I)
    try:
        con = sqlite3.connect(_path(db))
        names = [x.strip(' `"') for x in named[1].split(",")] if named else [r[1] for r in con.execute(f'PRAGMA table_info("{cols[0][0]}")')]
        con.close()
        low = [n.lower() for n in names]
        return "-".join(vals[low.index(c[1].lower())] for c in cols)
    except (sqlite3.Error, ValueError, IndexError):
        return vals[0] if vals else "?"


# ---------------------------------------------------------------- databases
def _path(name):
    return os.path.join(_DIR, name.lower() + ".sqlite")


def _seed_file(name):
    return os.path.join(HERE, "mysql", name.lower() + ".sql")


def _exists(name):
    return name.lower() in _made or os.path.exists(_seed_file(name))


def _connect_file(name):
    new = not os.path.exists(_path(name))
    con = sqlite3.connect(_path(name), detect_types=sqlite3.PARSE_DECLTYPES, isolation_level=None)
    if new and os.path.exists(_seed_file(name)):
        with open(_seed_file(name), encoding="utf-8") as fh:
            con.executescript("BEGIN;" + re.sub(r"\b(TEXT|(?:VAR)?CHAR\s*\(\d+\))(?!\s*\[)", r"\1 COLLATE NOCASE", fh.read()) + ";COMMIT;")
    con.execute("PRAGMA foreign_keys = ON")
    con.execute("PRAGMA busy_timeout = 100")
    for fname, n, fn in _functions(name):
        con.create_function(fname, n, fn)
    _made.setdefault(name.lower(), name)
    return con


def _names():
    out = set(_made.values())
    folder = os.path.join(HERE, "mysql")
    if os.path.isdir(folder):
        out |= {f[:-4] for f in os.listdir(folder)}
    return sorted(out, key=str.lower)


# ---------------------------------------------------------------- MySQL's functions
def _d(x):
    if x is None:
        return None
    t = str(x)
    try:
        return datetime.datetime.fromisoformat(t) if len(t) > 10 else datetime.datetime.fromisoformat(t + " 00:00:00")
    except ValueError:
        return None


_FMT = {"%Y": "%Y", "%y": "%y", "%m": "%m", "%d": "%d", "%H": "%H", "%i": "%M", "%s": "%S", "%S": "%S", "%M": "%B", "%b": "%b", "%W": "%A", "%a": "%a", "%p": "%p", "%h": "%I", "%I": "%I", "%j": "%j", "%T": "%H:%M:%S", "%w": "%w", "%%": "%%"}


def _date_format(x, f):
    d = _d(x)
    if d is None or f is None:
        return None
    return d.strftime(re.sub(r"%(.)", lambda m: str(d.day) if m[1] == "e" else str(d.month) if m[1] == "c" else str(d.hour) if m[1] == "k" else _FMT.get(m[0], m[1]), f))


def _null(fn):
    return lambda *a: None if any(x is None for x in a) else fn(*a)


def _part(name):
    return lambda x: None if _d(x) is None else getattr(_d(x), name)


def _add_time(x, n, unit, sign=1):
    d = _d(x)
    if d is None or n is None:
        return None
    n = int(float(n)) * sign
    unit = str(unit).upper()
    if unit in ("MONTH", "YEAR", "QUARTER"):
        months = d.year * 12 + d.month - 1 + n * {"MONTH": 1, "YEAR": 12, "QUARTER": 3}[unit]
        y, m = divmod(months, 12)
        last = (datetime.date(y + (m == 11), (m + 1) % 12 + 1, 1) - datetime.timedelta(days=1)).day
        d = d.replace(year=y, month=m + 1, day=min(d.day, last))
    else:
        d += datetime.timedelta(**{{"DAY": "days", "WEEK": "weeks", "HOUR": "hours", "MINUTE": "minutes", "SECOND": "seconds"}[unit]: n})
    return d.isoformat(sep=" ") if len(str(x)) > 10 or unit in ("HOUR", "MINUTE", "SECOND") else d.date().isoformat()


def _functions(db):
    now = lambda: datetime.datetime.now().replace(microsecond=0).isoformat(sep=" ")
    text = lambda x: str(x)
    trunc = lambda x, n: math.trunc(x * 10 ** n) / 10 ** n
    return [
        ("concat", -1, _null(lambda *a: "".join(text(x) for x in a))), ("concat_ws", -1, lambda s, *a: None if s is None else str(s).join(text(x) for x in a if x is not None)),
        ("now", 0, now), ("sysdate", 0, now), ("curdate", 0, lambda: now()[:10]), ("curtime", 0, lambda: now()[11:]),
        ("year", 1, _part("year")), ("month", 1, _part("month")), ("day", 1, _part("day")), ("dayofmonth", 1, _part("day")), ("hour", 1, _part("hour")), ("minute", 1, _part("minute")), ("second", 1, _part("second")),
        ("dayname", 1, lambda x: _d(x) and _d(x).strftime("%A")), ("monthname", 1, lambda x: _d(x) and _d(x).strftime("%B")), ("dayofweek", 1, lambda x: _d(x) and _d(x).isoweekday() % 7 + 1), ("weekday", 1, lambda x: None if _d(x) is None else _d(x).weekday()),
        ("dayofyear", 1, lambda x: _d(x) and int(_d(x).strftime("%j"))), ("quarter", 1, lambda x: _d(x) and (_d(x).month + 2) // 3), ("last_day", 1, lambda x: x and _add_time(str(x)[:8] + "01", 1, "MONTH") and (_d(_add_time(str(x)[:8] + "01", 1, "MONTH")) - datetime.timedelta(days=1)).date().isoformat()),
        ("datediff", 2, _null(lambda a, b: (_d(str(a)[:10]) - _d(str(b)[:10])).days)), ("date_format", 2, _date_format), ("date_add_", 3, _add_time), ("date_sub_", 3, lambda x, n, u: _add_time(x, n, u, -1)),
        ("timestampdiff_", 3, _null(lambda u, a, b: _diff(u, _d(a), _d(b)))),
        ("left", 2, _null(lambda s, n: text(s)[:max(0, int(n))])), ("right", 2, _null(lambda s, n: text(s)[-int(n):] if n > 0 else "")), ("mid", 3, _null(lambda s, a, n: text(s)[int(a) - 1:int(a) - 1 + int(n)])), ("mid", 2, _null(lambda s, a: text(s)[int(a) - 1:])),
        ("lcase", 1, _null(lambda s: text(s).lower())), ("ucase", 1, _null(lambda s: text(s).upper())), ("char_length", 1, _null(lambda s: len(text(s)))), ("character_length", 1, _null(lambda s: len(text(s)))),
        ("locate", 2, _null(lambda a, s: text(s).lower().find(text(a).lower()) + 1)), ("reverse", 1, _null(lambda s: text(s)[::-1])), ("repeat", 2, _null(lambda s, n: text(s) * max(0, int(n)))), ("space", 1, _null(lambda n: " " * int(n))),
        ("lpad", 3, _null(lambda s, n, p: text(s)[:int(n)] if len(text(s)) >= n else (p * int(n))[:int(n) - len(text(s))] + text(s))), ("rpad", 3, _null(lambda s, n, p: (text(s) + p * int(n))[:int(n)])), ("ascii", 1, _null(lambda s: ord(text(s)[0]) if text(s) else 0)),
        ("substring_index", 3, _null(lambda s, d, n: d.join(text(s).split(d)[:int(n)] if n > 0 else text(s).split(d)[int(n):]))), ("field", -1, lambda x, *a: next((i for i, y in enumerate(a, 1) if y == x), 0)),
        ("pow", 2, _null(lambda a, b: a ** b)), ("power", 2, _null(lambda a, b: a ** b)), ("mod", 2, lambda a, b: None if not b or a is None else math.fmod(a, b) if isinstance(a, float) or isinstance(b, float) else int(math.fmod(a, b))), ("truncate", 2, _null(trunc)),
        ("sqrt", 1, _null(lambda a: math.sqrt(a) if a >= 0 else None)), ("ceil", 1, _null(math.ceil)), ("ceiling", 1, _null(math.ceil)), ("floor", 1, _null(math.floor)), ("rand", 0, random.random), ("pi", 0, lambda: 3.141593), ("isnull", 1, lambda x: int(x is None)),
        ("greatest", -1, _null(lambda *a: max(a))), ("least", -1, _null(lambda *a: min(a))), ("if_", 3, lambda c, a, b: a if c else b), ("format", 2, _null(lambda x, n: f"{x:,.{int(n)}f}")),
        ("version", 0, lambda: "8.0.36-browser"), ("database", 0, lambda: db), ("schema", 0, lambda: db), ("user", 0, lambda: "root@localhost"), ("current_user", 0, lambda: "root@localhost"),
        ("div_", 2, lambda a, b: None if a is None or not b else a / b), ("intdiv_", 2, lambda a, b: None if a is None or not b else int(a / b)),
    ]


def _diff(unit, a, b):
    unit = unit.upper()
    if unit in ("YEAR", "MONTH", "QUARTER"):
        m = (b.year - a.year) * 12 + b.month - a.month
        rest = (b.day, b.time()) < (a.day, a.time())
        m = m - 1 if m > 0 and rest else m + 1 if m < 0 and (b.day, b.time()) > (a.day, a.time()) else m
        return int(m / {"YEAR": 12, "MONTH": 1, "QUARTER": 3}[unit])
    return int((b - a).total_seconds() / {"SECOND": 1, "MINUTE": 60, "HOUR": 3600, "DAY": 86400, "WEEK": 604800}[unit])


# ---------------------------------------------------------------- MySQL -> SQLite
_TOK = re.compile(r"""'(?:[^'\\]|\\.|'')*'|"(?:[^"\\]|\\.|"")*"|`[^`]*`|--[ \t][^\n]*|--$|\#[^\n]*|/\*[\s\S]*?\*/|\w+|\s+|[<>!=:|&]{2,3}|.""", re.S)
_ESC = {"n": "\n", "t": "\t", "r": "\r", "0": "\0", "b": "\b", "Z": "\x1a"}


def _literal(t):
    q, body = t[0], t[1:-1]
    body = body.replace(q * 2, q)
    body = re.sub(r"\\(.)", lambda m: m[0] if m[1] in "%_" else _ESC.get(m[1], m[1]), body, flags=re.S)
    return "'" + body.replace("'", "''") + "'"


def _tokens(sql):
    out = []
    for t in _TOK.findall(sql):
        if t[0] in "'\"" and len(t) > 1:
            out.append(_literal(t))
        elif t[0] == "`":
            out.append('"' + t[1:-1] + '"')
        elif t.startswith("--") or t[0] == "#" or t.startswith("/*"):
            out.append(" ")
        else:
            out.append(t)
    return out


def split_statements(sql):
    out, cur = [], ""
    for t in _TOK.findall(sql):
        if t == ";":
            out.append(cur)
            cur = ""
        else:
            cur += t
    return [s for s in [*out, cur] if s.strip()]


def _brackets(T, i):
    """The place after the bracket that belongs to the one at i."""
    depth = 0
    for k in range(i, len(T)):
        depth += (T[k] == "(") - (T[k] == ")")
        if depth == 0:
            return k + 1
    return len(T)


def _words(sql):
    T = _tokens(sql)
    ddl = re.match(r"\s*(CREATE\s+(TEMPORARY\s+)?TABLE|ALTER\s+TABLE)", sql, re.I)
    out, i = [], 0
    prev = lambda: next((x.upper() for x in reversed(out) if x.strip()), "")
    while i < len(T):
        t, u = T[i], T[i].upper()
        j = i + 1
        while j < len(T) and T[j].isspace():
            j += 1
        nxt = T[j] if j < len(T) else ""
        if u == "IF" and nxt == "(":
            out.append("if_")
        elif u in ("DATE_ADD", "DATE_SUB", "ADDDATE", "SUBDATE") and nxt == "(":
            e = _brackets(T, j)
            inside = "".join(T[j + 1:e - 1])
            m = re.match(r"([\s\S]*),\s*INTERVAL\s+([\s\S]+?)\s+(\w+)\s*$", inside, re.I)
            name = "date_add_" if u in ("DATE_ADD", "ADDDATE") else "date_sub_"
            out.append(f"{name}({_words(m[1])}, {_words(m[2])}, '{m[3]}')" if m else "".join(T[i:e]))
            i = e
            continue
        elif u == "INTERVAL" and prev() in ("+", "-") and not ddl:
            m = re.match(r"\s*('[^']*'|\w+)\s+(\w+)", "".join(T[i + 1:]))
            k, left = len(out) - 1, []
            while out[k].isspace():
                k -= 1
            sign = out[k]
            left = out[:k]
            while left and left[-1].isspace():
                left.pop()
            start = len(left) - 1
            if left and left[-1] == ")":
                depth = 0
                for start in range(len(left) - 1, -1, -1):
                    depth += (left[start] == ")") - (left[start] == "(")
                    if depth == 0:
                        break
                if start and re.fullmatch(r"\w+", left[start - 1]):
                    start -= 1
            elif start >= 2 and left[start - 1] == ".":
                start -= 2
            what = "".join(left[start:])
            out = left[:start] + [f"{'date_add_' if sign == '+' else 'date_sub_'}({what}, {m[1]}, '{m[2]}')"]
            rest = "".join(T[i + 1:])[m.end():]
            return "".join(out) + _words(rest)
        elif u == "TIMESTAMPDIFF" and nxt == "(":
            out.append("timestampdiff_")
            out.append("(")
            k = j + 1
            while T[k].isspace():
                k += 1
            out.append(f"'{T[k]}'")
            i = k + 1
            continue
        elif u in ("DATABASE", "USER", "VERSION", "SCHEMA") and nxt == "(":
            out.append(t.lower())
        elif u == "DIV":
            out.append("/")  # whole numbers divide to whole numbers in SQLite
        elif t == "/" and not ddl:
            out.append("* 1.0 /")
        elif t == "&&":
            out.append(" AND ")
        elif t == "||":
            out.append(" OR ")
        elif u == "REGEXP" or u == "RLIKE":
            out.append("REGEXP")
        elif u == "LOCK" and "".join(T[i:]).upper().split()[:4] == ["LOCK", "IN", "SHARE", "MODE"]:
            break
        elif u == "FOR" and nxt.upper() == "UPDATE":
            break
        elif u == "SEPARATOR":
            out.append(",")
        elif u == "ENUM" and nxt == "(" and ddl:
            e = _brackets(T, j)
            col = next(x for x in reversed(out) if x.strip())
            out.append(f"TEXT COLLATE NOCASE CHECK ({col} IN {''.join(T[j:e])})")
            i = e
            continue
        elif ddl and u in ("UNSIGNED", "SIGNED", "ZEROFILL"):
            pass
        elif ddl and u in ("CHARSET", "ENGINE", "COLLATE") and nxt == "=":
            i = j + 1
            while i < len(T) and T[i].isspace():
                i += 1
            i += 1
            continue
        elif ddl and u == "DEFAULT" and nxt.upper() in ("CHARSET", "CHARACTER"):
            pass
        elif ddl and u in ("VARCHAR", "CHAR", "TEXT", "TINYTEXT", "MEDIUMTEXT", "LONGTEXT"):
            e = _brackets(T, j) if nxt == "(" else i + 1
            out.append("".join(T[i:e]) + " COLLATE NOCASE")
            i = e
            continue
        elif ddl and u in ("INT", "BIGINT", "SMALLINT", "TINYINT", "MEDIUMINT", "INTEGER"):
            out.append("INTEGER")
            if nxt == "(":
                i = _brackets(T, j)
                continue
        elif ddl and u == "DOUBLE" and nxt == "(":
            out.append("DOUBLE")
        elif u in ("TRUE", "FALSE"):
            out.append("1" if u == "TRUE" else "0")
        elif u == "LEFT" and nxt == "(" or u == "RIGHT" and nxt == "(":
            out.append(f'"{t.lower()}"')
        else:
            out.append(t)
        i += 1
    s = "".join(out)
    if ddl:
        s = re.sub(r"\b(INTEGER)((?:\s+NOT\s+NULL|\s+PRIMARY\s+KEY|\s+UNIQUE)*)\s+AUTO_INCREMENT((?:\s+NOT\s+NULL|\s+PRIMARY\s+KEY|\s+UNIQUE)*)", r"INTEGER PRIMARY KEY AUTOINCREMENT", s, flags=re.I)
        m = re.search(r'("?\w+"?)\s+INTEGER PRIMARY KEY AUTOINCREMENT', s)
        if m:  # the key may also be named at the end: PRIMARY KEY (id)
            s = re.sub(rf",\s*PRIMARY\s+KEY\s*\(\s*{re.escape(m[1])}\s*\)", "", s, flags=re.I)
            s = re.sub(r"\)\s*AUTO_INCREMENT\s*=\s*\d+", ")", s, flags=re.I)
        s = re.sub(r"\bADD\s+(?!COLUMN\b|CONSTRAINT\b|PRIMARY\b|UNIQUE\b|FOREIGN\b|INDEX\b)(\w+)", r"ADD COLUMN \1", s, flags=re.I)
    return s


def _describe(con, table):
    rows = con.execute(f'PRAGMA table_info("{table}")').fetchall()
    if not rows:
        return None
    sql = con.execute("SELECT sql FROM sqlite_master WHERE lower(name) = lower(?)", (table,)).fetchone()[0] or ""
    uniq = {con.execute(f'PRAGMA index_info("{r[1]}")').fetchone()[2] for r in con.execute(f'PRAGMA index_list("{table}")') if r[2]}
    refs = {r[3] for r in con.execute(f'PRAGMA foreign_key_list("{table}")')}
    out = []
    for _, name, kind, notnull, default, pk in rows:
        k = kind.lower()
        k = {"integer": "int", "real": "float", "": "text"}.get(k, k)
        out.append((name, k, "NO" if notnull or pk else "YES", "PRI" if pk else "UNI" if name in uniq else "MUL" if name in refs else "", default.strip("'") if default else None, "auto_increment" if pk and "AUTOINCREMENT" in sql.upper() else ""))
    return out


def _value(v):
    if isinstance(v, str):
        if re.fullmatch(r"\d{4}-\d\d-\d\d", v):
            try:
                return datetime.date.fromisoformat(v)
            except ValueError:
                return v
        if re.fullmatch(r"\d{4}-\d\d-\d\d[ T]\d\d:\d\d:\d\d(\.\d+)?", v):
            return datetime.datetime.fromisoformat(v)
    return v


for _name, _fn in (("DATE", lambda b: _value(b.decode())), ("DATETIME", lambda b: _value(b.decode())), ("TIMESTAMP", lambda b: _value(b.decode())), ("DECIMAL", lambda b: decimal.Decimal(b.decode())), ("NUMERIC", lambda b: decimal.Decimal(b.decode()))):
    sqlite3.register_converter(_name, _fn)


def _quote(v):
    if v is None:
        return "NULL"
    if isinstance(v, bool):
        return "1" if v else "0"
    if isinstance(v, (int, float, decimal.Decimal)):
        return str(v)
    if isinstance(v, (bytes, bytearray)):
        v = bytes(v).decode("utf-8", "replace")
    if isinstance(v, datetime.datetime):
        v = v.replace(microsecond=0).isoformat(sep=" ")
    if isinstance(v, (tuple, list, set, dict)):
        raise ProgrammingError(f"Failed processing format-parameters; Python '{type(v).__name__}' cannot be converted to a MySQL type")
    return "'" + str(v).replace("\\", "\\\\").replace("'", "\\'") + "'"


# ---------------------------------------------------------------- connection and cursor
class MySQLConnection:
    style = "connector"

    def __init__(self, **kw):
        self._con = None
        self.autocommit = bool(kw.get("autocommit", False))
        self._user, self._dict, self._buffered = kw.get("user"), kw.get("cursorclass"), kw.get("buffered", False)
        self.database = None
        self._busy = None
        self._open = True
        if kw.get("database"):
            self._use(kw["database"])
        _open.append(self)

    def _use(self, name):
        if not _exists(name):
            raise self._e(ProgrammingError(f"Unknown database '{name}'", 1049, "42000"))
        if self._con:
            self._con.close()
        self._con = _connect_file(name)
        self.database = _made[name.lower()]
        _last[0] = self.database

    def _e(self, err):
        return err if self.style == "connector" else _pymysql_error(err)

    def _need(self):
        if not self._open:
            raise self._e(OperationalError("MySQL Connection not available.")) if self.style == "connector" else _pymysql_error(InterfaceError("(0, '')"))

    def is_connected(self):
        return self._open

    def cursor(self, *args, buffered=None, dictionary=False, named_tuple=False, prepared=False, raw=None, cursor_class=None, **_):
        self._need()
        if self._busy and self._busy._rest and self.style == "connector" and not self._busy._buffered:
            raise InternalError("Unread result found")
        cls = args[0] if args and self.style != "connector" else self._dict
        return Cursor(self, self._buffered if buffered is None else buffered, dictionary or bool(cls and "Dict" in getattr(cls, "__name__", "")), named_tuple)

    def commit(self):
        self._need()
        if self._con and self._con.in_transaction:
            self._con.execute("COMMIT")

    def rollback(self):
        self._need()
        if self._con and self._con.in_transaction:
            self._con.execute("ROLLBACK")

    def start_transaction(self, **_):
        self._need()
        if self._con and self._con.in_transaction:
            raise self._e(ProgrammingError("Transaction already in progress"))
        self._con.execute("BEGIN")

    begin = start_transaction

    @property
    def in_transaction(self):
        return bool(self._con and self._con.in_transaction)

    def close(self):
        if self._open and self._con:
            if self._con.in_transaction:
                self._con.execute("ROLLBACK")  # what was not committed is lost
            self._con.close()
        self._open = False

    disconnect = close

    def reconnect(self, attempts=1, delay=0):
        self._open = True
        self._con = None
        if self.database:
            self._use(self.database)

    def ping(self, reconnect=False, attempts=1, delay=0):
        if not self._open:
            if not reconnect:
                raise self._e(InterfaceError("Connection to MySQL is not available."))
            self.reconnect()

    def select_db(self, name):
        self._use(name)

    def cmd_query(self, sql):
        self.cursor().execute(sql)

    def get_server_info(self):
        return "8.0.36-browser"

    @property
    def server_version(self):
        return (8, 0, 36)

    server_info = property(get_server_info)
    user = property(lambda s: s._user)

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self.close()


class Cursor:
    def __init__(self, con, buffered, as_dict, named):
        self.connection, self._con = con, con
        self._buffered = buffered or con.style != "connector"
        self._as_dict, self._named = as_dict, named
        self._rest, self._given = [], 0
        self.description, self.lastrowid, self.statement = None, (None if con.style == "connector" else 0), None
        self._count, self.arraysize, self._closed = -1, 1, False

    # -- running
    def _params(self, sql, params):
        if params is None or params == () and "%" not in sql:
            return sql
        try:
            if isinstance(params, dict):
                return re.sub(r"%\((\w+)\)s", lambda m: _quote(params[m[1]]), sql).replace("%%", "%")
            if not isinstance(params, (tuple, list)):
                if self._con.style == "connector":
                    raise ProgrammingError(f"Could not process parameters: {type(params).__name__}({params}), it must be of type list, tuple or dict")
                params = (params,)
            values = iter(params)
            n = len(re.findall(r"(?<!%)%s", sql))
            if n > len(params):
                raise ProgrammingError("Not enough parameters for the SQL statement")
            if n < len(params):
                raise ProgrammingError("Not all parameters were used in the SQL statement")
            return re.sub(r"%(s|%)", lambda m: _quote(next(values)) if m[1] == "s" else "%", sql)
        except Error as e:
            raise self._con._e(e) from None

    def execute(self, operation, params=None, multi=False):
        con = self._con
        con._need()
        if self._closed:
            raise con._e(ProgrammingError("Cursor is not connected"))
        busy = con._busy
        if busy and busy._rest and not busy._buffered:
            raise InternalError("Unread result found")
        if isinstance(operation, bytes):
            operation = operation.decode()
        sql = self._params(operation, params)
        parts = split_statements(sql)
        if not parts:
            raise con._e(ProgrammingError("Query was empty", 1065, "42000"))
        if len(parts) > 1 and not multi:
            at = parts[1].strip()
            raise con._e(ProgrammingError(f"You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '{at[:80]}' at line 1", 1064, "42000"))
        for p in parts:
            self._one(p.strip())
        self.statement = sql
        if con.style != "connector":
            return self._count
        return iter([self]) if multi else None

    def _result(self, names, rows):
        if any(isinstance(v, decimal.Decimal) for r in rows[:50] for v in r):
            text = " ".join(r[0] or "" for r in self._con._con.execute("SELECT sql FROM sqlite_master"))
            scale = {m[0].lower(): int(m[1]) for m in re.findall(r"(\w+)\"?\s+(?:DECIMAL|NUMERIC)\s*\(\s*\d+\s*,\s*(\d+)\s*\)", text, re.I)}
            step = [decimal.Decimal(1).scaleb(-scale[n.lower()]) if n.lower() in scale else None for n in names]
            rows = [tuple(v.quantize(s) if isinstance(v, decimal.Decimal) and s else v for v, s in zip(r, step)) for r in rows]
        self.description = [(n, 253, None, None, None, None, 1, 0) for n in names]
        self._rest, self._given = [tuple(_value(v) for v in r) for r in rows], 0
        self._count = len(rows) if self._buffered else -1
        self._con._busy = self

    def _one(self, sql):
        con = self._con
        self.description, self._rest, self._count = None, [], 0
        word = re.match(r"\s*(\w+)", sql)
        word = word[1].upper() if word else ""
        m = re.fullmatch(r"\s*(CREATE|DROP)\s+(?:DATABASE|SCHEMA)\s+(IF\s+(?:NOT\s+)?EXISTS\s+)?[`\"]?(\w+)[`\"]?[\s\S]*", sql, re.I)
        if m:
            name, there = m[3], _exists(m[3])
            if m[1].upper() == "CREATE":
                if there and not m[2]:
                    raise con._e(DatabaseError(f"Can't create database '{name}'; database exists", 1007, "HY000"))
                _made.setdefault(name.lower(), name)
            else:
                if not there and not m[2]:
                    raise con._e(DatabaseError(f"Can't drop database '{name}'; database doesn't exist", 1008, "HY000"))
                _made.pop(name.lower(), None)
                for f in (_path(name),):
                    if os.path.exists(f):
                        os.remove(f)
            self._count = 1
            return
        m = re.fullmatch(r"\s*USE\s+[`\"]?(\w+)[`\"]?\s*", sql, re.I)
        if m:
            con._use(m[1])
            return
        if re.fullmatch(r"\s*SHOW\s+(DATABASES|SCHEMAS)\s*", sql, re.I):
            return self._result(["Database"], [(n,) for n in _names()])
        if con._con is None:
            if word == "SELECT" and not re.search(r"\bFROM\b", sql, re.I):
                tmp = sqlite3.connect(":memory:")
                for f, n, fn in _functions(None):
                    tmp.create_function(f, n, fn)
                cur = tmp.execute(_words(sql))
                return self._result([d[0] for d in cur.description], cur.fetchall())
            raise con._e(ProgrammingError("No database selected", 1046, "3D000"))
        db = con._con
        m = re.fullmatch(r"\s*SHOW\s+(?:FULL\s+)?TABLES(?:\s+(?:FROM|IN)\s+\w+)?(?:\s+LIKE\s+('[^']*'|\"[^\"]*\"))?\s*", sql, re.I)
        if m:
            q = f" AND name LIKE {_literal(m[1])}" if m[1] else ""
            return self._result([f"Tables_in_{con.database}"], db.execute(f"SELECT name FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%'{q} ORDER BY name").fetchall())
        m = re.fullmatch(r"\s*(?:DESC|DESCRIBE|EXPLAIN|SHOW\s+(?:FULL\s+)?(?:COLUMNS|FIELDS)\s+(?:FROM|IN))\s+[`\"]?(\w+)[`\"]?\s*", sql, re.I)
        if m:
            rows = _describe(db, m[1])
            if rows is None:
                raise con._e(ProgrammingError(f"Table '{con.database}.{m[1]}' doesn't exist", 1146, "42S02"))
            return self._result(["Field", "Type", "Null", "Key", "Default", "Extra"], rows)
        m = re.fullmatch(r"\s*SHOW\s+CREATE\s+TABLE\s+[`\"]?(\w+)[`\"]?\s*", sql, re.I)
        if m:
            row = db.execute("SELECT name, sql FROM sqlite_master WHERE lower(name) = lower(?)", (m[1],)).fetchone()
            if not row:
                raise con._e(ProgrammingError(f"Table '{con.database}.{m[1]}' doesn't exist", 1146, "42S02"))
            return self._result(["Table", "Create Table"], [row])
        if word == "SET":
            m = re.fullmatch(r"\s*SET\s+(?:SESSION\s+)?(?:@@)?AUTOCOMMIT\s*=\s*(\w+)\s*", sql, re.I)
            if m:
                con.autocommit = m[1].upper() in ("1", "ON", "TRUE")
            return
        if word == "START":
            sql, word = "BEGIN", "BEGIN"
        ddl = word in ("CREATE", "ALTER", "DROP", "TRUNCATE", "RENAME")
        if ddl and db.in_transaction:
            db.execute("COMMIT")  # MySQL commits by itself before it changes a table
        text = sql
        m = re.fullmatch(r"\s*TRUNCATE\s+(?:TABLE\s+)?[`\"]?(\w+)[`\"]?\s*", sql, re.I)
        if m:
            text = f"DELETE FROM {m[1]}"
        m = re.fullmatch(r"\s*RENAME\s+TABLE\s+(\S+)\s+TO\s+(\S+)\s*", sql, re.I)
        if m:
            text = f"ALTER TABLE {m[1]} RENAME TO {m[2]}"
        m = re.fullmatch(r"(\s*ALTER\s+TABLE\s+\S+)\s+(MODIFY|CHANGE)\b([\s\S]*)", sql, re.I)
        if m:
            c = re.match(r"\s*(?:COLUMN\s+)?(\w+)\s+(\w+)", m[3])
            if m[2].upper() == "MODIFY":
                return  # SQLite does not care about the length of a text
            text = f"{m[1]} RENAME COLUMN {c[1]} TO {c[2]}"
        try:
            if word in ("INSERT", "UPDATE", "DELETE", "REPLACE") and not con.autocommit and not db.in_transaction:
                db.execute("BEGIN")
            lite = _words(text)
            up = re.search(r"\bON\s+DUPLICATE\s+KEY\s+UPDATE\b", lite, re.I)
            if up:
                lite = lite[:up.start()] + "ON CONFLICT DO UPDATE SET " + re.sub(r"\bVALUES\s*\(\s*(\w+)\s*\)", r"excluded.\1", lite[up.end():], flags=re.I)
            lite = re.sub(r"^(\s*)INSERT\s+IGNORE\b", r"\1INSERT OR IGNORE", lite, flags=re.I)
            cur = db.execute(lite)
        except sqlite3.Error as exc:
            raise con._e(_translate_error(exc, sql, con.database)) from None
        if cur.description:
            self._result([d[0] for d in cur.description], cur.fetchall())
        else:
            self._count = max(cur.rowcount, 0) if not ddl else 0
            if word in ("INSERT", "REPLACE"):
                auto = db.execute("SELECT 1 FROM sqlite_master WHERE sql LIKE '%AUTOINCREMENT%' AND lower(name) = lower(?)", (re.search(r"INTO\s+[`\"]?(\w+)", sql, re.I)[1],)).fetchone() if re.search(r"INTO\s+[`\"]?\w+", sql, re.I) else None
                self.lastrowid = cur.lastrowid if auto else 0
            con._busy = None

    def executemany(self, operation, seq):
        total = 0
        for p in seq:
            self.execute(operation, p)
            total += max(self._count, 0)
        self._count = total
        return total if self._con.style != "connector" else None

    def callproc(self, name, args=()):
        raise self._con._e(NotSupportedError("Stored procedures need a real MySQL server; the one in the browser has none"))

    # -- reading
    def _shape(self, row):
        if self._as_dict:
            return dict(zip(self.column_names, row))
        if self._named:
            import collections

            return collections.namedtuple("Row", self.column_names, rename=True)(*row)
        return row

    def _ready(self):
        if self.description is None:
            raise self._con._e(InterfaceError("No result set to fetch from")) if self._con.style == "connector" else _pymysql_error(ProgrammingError("execute() first"))

    def _took(self, n):
        self._given += n
        if not self._buffered:
            self._count = self._given

    def fetchone(self):
        if self.description is None:
            self._ready()
        if not self._rest:
            return None
        self._took(1)
        return self._shape(self._rest.pop(0))

    def fetchmany(self, size=None):
        self._ready()
        n = size or self.arraysize
        rows, self._rest = self._rest[:n], self._rest[n:]
        self._took(len(rows))
        return self._list(self._shape(r) for r in rows)

    def fetchall(self):
        self._ready()
        rows, self._rest = self._rest, []
        self._took(len(rows))
        return self._list(self._shape(r) for r in rows)

    def _list(self, rows):
        return list(rows) if self._con.style == "connector" or self._as_dict else tuple(rows)

    def __iter__(self):
        while (row := self.fetchone()) is not None:
            yield row

    @property
    def rowcount(self):
        return self._count

    @property
    def column_names(self):
        return tuple(d[0] for d in self.description or ())

    with_rows = property(lambda s: s.description is not None)
    _executed = property(lambda s: s.statement)

    def close(self):
        if self._rest and not self._buffered:
            raise InternalError("Unread result found")
        self._closed, self._rest = True, []

    def nextset(self):
        return None

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self._rest = []
        self._closed = True


def _login(kw):
    kw = dict(kw)
    for a, b in (("passwd", "password"), ("db", "database"), ("username", "user")):
        if a in kw:
            kw[b] = kw.pop(a)
    host = kw.get("host") or "localhost"
    if host not in ("localhost", "127.0.0.1", "::1"):
        raise DatabaseError(f"Can't connect to MySQL server on '{host}:{kw.get('port', 3306)}' (-2 Name or service not known)", 2003, "HY000")
    if not kw.get("user") or kw.get("password") == "wrong":
        raise ProgrammingError(f"Access denied for user '{kw.get('user') or ''}'@'localhost' (using password: {'YES' if kw.get('password') else 'NO'})", 1045, "28000")
    return kw


_ARGS = {"host", "user", "password", "passwd", "database", "db", "port", "username", "autocommit", "buffered", "charset", "use_unicode", "raise_on_warnings", "auth_plugin", "connection_timeout", "connect_timeout", "collation", "use_pure", "pool_name", "pool_size", "cursorclass", "unix_socket", "ssl_disabled"}


def connect(*args, **kw):
    odd = set(kw) - _ARGS
    if odd:
        raise AttributeError(f"Unsupported argument '{sorted(odd)[0]}'")
    return MySQLConnection(**_login(kw))


# ---------------------------------------------------------------- pymysql and MySQLdb
class PyConnection(MySQLConnection):
    style = "pymysql"


_py = {}


def _pymysql_error(err):
    for c in type(err).__mro__:
        if c.__name__ in _py:
            e = _py[c.__name__](err.errno, err.msg) if err.errno != -1 else _py[c.__name__](err.msg)
            return e
    return err


def _py_connect(host=None, user=None, password="", database=None, port=0, **kw):
    try:
        return PyConnection(**_login({"host": host, "user": user, "password": kw.pop("passwd", password), "database": kw.pop("db", database), "port": port or 3306, **kw}))
    except Error as e:
        if e.errno == 1045:
            raise _py["OperationalError"](e.errno, e.msg) from None
        if e.errno in (2003, 1049):
            raise _py["OperationalError"](e.errno, e.msg) from None
        raise _pymysql_error(e) from None


def _modules():
    out = {}
    base = type("MySQLError", (Exception,), {"__module__": "pymysql.err"})
    _py.clear()
    _py["MySQLError"] = base
    _py["Error"] = type("Error", (base,), {"__module__": "pymysql.err"})
    for name, over in (("InterfaceError", "Error"), ("DatabaseError", "Error"), ("DataError", "DatabaseError"), ("OperationalError", "DatabaseError"), ("IntegrityError", "DatabaseError"), ("InternalError", "DatabaseError"), ("ProgrammingError", "DatabaseError"), ("NotSupportedError", "DatabaseError")):
        _py[name] = type(name, (_py[over],), {"__module__": "pymysql.err"})
    mysql = types.ModuleType("mysql")
    mysql.__path__ = []
    con = types.ModuleType("mysql.connector", __doc__)
    con.__path__ = []
    con.connect, con.Connect, con.MySQLConnection, con.apilevel, con.paramstyle, con.threadsafety, con.__version__ = connect, connect, MySQLConnection, "2.0", "pyformat", 1, "9.1.0"
    errors = types.ModuleType("mysql.connector.errors")
    for c in (Error, Warning, InterfaceError, DatabaseError, InternalError, OperationalError, ProgrammingError, IntegrityError, DataError, NotSupportedError):
        setattr(errors, c.__name__, c)
        setattr(con, c.__name__, c)
    code = types.ModuleType("mysql.connector.errorcode")
    code.__dict__.update(CODES)
    con.errors, con.errorcode, mysql.connector = errors, code, con
    pooling = types.ModuleType("mysql.connector.pooling")

    class MySQLConnectionPool:
        def __init__(self, pool_name="pool", pool_size=5, **kw):
            self.pool_name, self.pool_size, self._kw = pool_name, pool_size, kw

        def get_connection(self):
            return connect(**self._kw)

    pooling.MySQLConnectionPool = con.pooling = MySQLConnectionPool
    con.pooling = pooling
    out.update({"mysql": mysql, "mysql.connector": con, "mysql.connector.errors": errors, "mysql.connector.errorcode": code, "mysql.connector.pooling": pooling})
    cursors = types.ModuleType("pymysql.cursors")
    cursors.Cursor = type("Cursor", (), {})
    cursors.DictCursor = type("DictCursor", (cursors.Cursor,), {})
    cursors.SSCursor, cursors.SSDictCursor = cursors.Cursor, cursors.DictCursor
    err = types.ModuleType("pymysql.err")
    err.__dict__.update(_py)
    for name in ("pymysql", "MySQLdb"):
        m = types.ModuleType(name)
        m.__path__ = []
        m.connect, m.Connect, m.cursors, m.err, m.apilevel, m.paramstyle = _py_connect, _py_connect, cursors, err, "2.0", "pyformat"
        m.__dict__.update(_py)
        m.__version__ = "1.1.1"
        m.install_as_MySQLdb = lambda: sys.modules.__setitem__("MySQLdb", sys.modules["pymysql"])
        out[name], out[name + ".cursors"] = m, cursors
    out["pymysql.err"] = err
    return out


def fresh():
    """Every program finds the server as new."""
    global _DIR
    for c in _open:
        try:
            if c._con:
                c._con.close()
        except sqlite3.Error:
            pass
    _open.clear()
    if _DIR:
        shutil.rmtree(_DIR, ignore_errors=True)
    _DIR = tempfile.mkdtemp(prefix="cs-mysql-")
    _made.clear()
    _last[0] = None
    sys.modules.update(_modules())


def look(sql):
    """For the checks: what a query gives after the program has ended (did it commit?)."""
    for c in _open:
        c.close()
    if not _last[0]:
        return "no database"
    con = _connect_file(_last[0])
    try:
        return "\n".join(map(str, con.execute(_words(sql)).fetchall()[:60]))
    except sqlite3.Error as exc:
        return str(exc)
    finally:
        con.close()
