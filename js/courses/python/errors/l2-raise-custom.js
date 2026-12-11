// Python › Errors and exceptions › 2. else, finally, raise, custom exceptions, assert. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'raise-finally-custom',
  title: { en: 'else, finally, raise and your own exceptions', hi: 'else, finally, raise aur apne exceptions' },
  blocks: [
    { en: `The full shape of exception handling:

\`\`\`
try:
    risky code
except ValueError as e:
    handle one kind of error
except (KeyError, IndexError):
    handle two other kinds the same way
else:
    runs only if NO exception happened
finally:
    ALWAYS runs (error or not): close files, release resources, log
\`\`\`

And the other side: **raising** errors yourself. When your function gets input it can't handle (a negative age, an empty password, an unknown command), \`raise ValueError("clear message")\` stops it and tells the caller exactly what's wrong. You can also define your **own exception classes** for your program's specific problems (\`InsufficientBalanceError\`), which is what real libraries do.

Exceptions form a **family tree**: \`Exception\` → \`ArithmeticError\` → \`ZeroDivisionError\`; \`Exception\` → \`LookupError\` → \`KeyError\`, \`IndexError\`. Catching a parent catches all its children.`,
      hi: `Exception handling ki poori shakl:

\`\`\`
try:
    risky code
except ValueError as e:
    ek tarah ka error sambhalo
except (KeyError, IndexError):
    do aur tarah ke errors ek hi tareeke se
else:
    sirf tab chalta hai jab KOI exception na ho
finally:
    HAMESHA chalta hai (error ho ya na ho): files band karo, resources chhodo, log karo
\`\`\`

Aur doosri taraf: errors khud **raise** karna. Jab aapke function ko aisa input mile jo wo sambhal na sake (negative umar, khaali password, anjaan command), \`raise ValueError("saaf message")\` use rok deta hai aur caller ko bilkul batata hai kya galat hai. Apne program ki khaas dikkaton ke liye **apni exception classes** bhi bana sakte ho (\`InsufficientBalanceError\`), asli libraries yahi karti hain.

Exceptions ek **family tree** banate hain: \`Exception\` → \`ArithmeticError\` → \`ZeroDivisionError\`; \`Exception\` → \`LookupError\` → \`KeyError\`, \`IndexError\`. Parent pakadna uske saare bacche pakadta hai.` },

    { h: { en: 'else and finally', hi: 'else aur finally' } },
    { title: { en: 'The four blocks together', hi: 'Chaaron blocks saath' },
      code: c`def convert(text):
    try:
        value = int(text)
    except ValueError:
        print(f"{text!r}: not a number")
    else:
        print(f"{text!r}: converted to {value}")
    finally:
        print("  (checked", repr(text) + ")")

convert("42")
convert("abc")

def risky(n):
    try:
        return 10 / n
    finally:
        print("finally runs even with return")

print(risky(5))` },
    { how: { en: `- **Lines 2–9** for "42": no error → \`else\` runs, then \`finally\`. For "abc": \`except\` runs, then \`finally\`. Putting the "success" code in \`else\` keeps the \`try\` block tiny.
- **Lines 14–20** \`finally\` runs even when the try block **returns**: the message prints before 2.0 is printed by the caller. That's why cleanup goes in finally.`,
      hi: `- **Line 2–9** "42" ke liye: error nahi → \`else\` chalta hai, phir \`finally\`. "abc" ke liye: \`except\`, phir \`finally\`. "Success" wala code \`else\` mein rakhne se \`try\` block chhota rehta hai.
- **Line 14–20** try block **return** kare tab bhi \`finally\` chalta hai: caller ke 2.0 print karne se pehle message print hota hai. Isiliye cleanup finally mein jaata hai.` } },

    { h: { en: 'raise: reporting problems from your own code', hi: 'raise: apne code se dikkat batana' } },
    { title: { en: 'Validating arguments', hi: 'Arguments validate karna' },
      code: c`def set_age(age):
    if not isinstance(age, int):
        raise TypeError(f"age must be an int, not {type(age).__name__}")
    if age < 0 or age > 130:
        raise ValueError(f"age {age} is out of range 0-130")
    return age

for value in [21, -4, "20"]:
    try:
        print("OK:", set_age(value))
    except (TypeError, ValueError) as e:
        print(type(e).__name__, "->", e)` },
    { how: { en: `- **Lines 2–5** the function **checks** its input and **raises** with a clear message instead of silently returning a wrong value.
- **Lines 8–12** the caller decides what to do: here print the error type and message:
  - OK: 21
  - ValueError -> age -4 is out of range 0-130
  - TypeError -> age must be an int, not str
"Fail loudly and early" makes bugs easy to find.`,
      hi: `- **Line 2–5** function apna input **check** karta hai aur galat value chupchaap lautane ki jagah saaf message ke saath **raise** karta hai.
- **Line 8–12** caller tay karta hai kya karna hai: yahan error type aur message print:
  - OK: 21
  - ValueError -> age -4 is out of range 0-130
  - TypeError -> age must be an int, not str
"Zor se aur jaldi fail karo" bugs dhoondhna aasaan banata hai.` } },
    { title: { en: 'Re-raising and chaining', hi: 'Dobara raise aur chaining' },
      code: c`def load_config(text):
    try:
        key, value = text.split("=")
    except ValueError as e:
        raise ValueError(f"bad config line: {text!r}") from e
    return key.strip(), value.strip()

print(load_config("theme = dark"))
try:
    load_config("no equals sign")
except ValueError as e:
    print("Error:", e)
    print("Caused by:", repr(e.__cause__))

def careful(n):
    try:
        return 100 // n
    except ZeroDivisionError:
        print("logging the problem...")
        raise

try:
    careful(0)
except ZeroDivisionError:
    print("caller still sees ZeroDivisionError")` },
    { how: { en: `- **Line 5** \`raise NewError(...) from e\` replaces a low-level error with a clearer one while keeping the original as \`__cause__\` (tracebacks show both).
- **Line 12–13** Error: bad config line: 'no equals sign', caused by the unpacking ValueError.
- **Lines 15–20** a bare \`raise\` inside \`except\` re-raises the **same** exception after doing something (like logging), so the caller can still handle it.`,
      hi: `- **Line 5** \`raise NewError(...) from e\` low-level error ko saaf error se badalta hai aur original ko \`__cause__\` ki tarah rakhta hai (tracebacks dono dikhate hain).
- **Line 12–13** Error: bad config line: 'no equals sign', jiski wajah unpacking ka ValueError hai.
- **Line 15–20** \`except\` ke andar khaali \`raise\` kuch karne (jaise logging) ke baad **wahi** exception dobara raise karta hai, taaki caller use sambhal sake.` } },

    { h: { en: 'Your own exceptions', hi: 'Apne exceptions' } },
    { en: `A custom exception is a class that inherits from \`Exception\` (classes are covered fully in the OOP chapter; this pattern is all you need now):

\`\`\`
class InsufficientBalanceError(Exception):
    pass
\`\`\`

Then \`raise InsufficientBalanceError("message")\` and \`except InsufficientBalanceError:\`. Custom names make code self-explanatory and let callers catch **your** errors separately from Python's.`,
      hi: `Custom exception ek class hai jo \`Exception\` se inherit karti hai (classes OOP chapter mein poori; abhi bas ye pattern chahiye):

\`\`\`
class InsufficientBalanceError(Exception):
    pass
\`\`\`

Phir \`raise InsufficientBalanceError("message")\` aur \`except InsufficientBalanceError:\`. Custom naam code ko khud samjhaane wala banate hain aur callers ko **aapke** errors Python ke errors se alag pakadne dete hain.` },
    { title: { en: 'A bank withdrawal with custom errors', hi: 'Custom errors ke saath bank withdrawal' },
      code: c`class BankError(Exception):
    pass

class InsufficientBalanceError(BankError):
    pass

class InvalidAmountError(BankError):
    pass

def withdraw(balance, amount):
    if amount <= 0:
        raise InvalidAmountError(f"amount must be positive, got {amount}")
    if amount > balance:
        raise InsufficientBalanceError(f"need {amount}, have only {balance}")
    return balance - amount

balance = 5000
for amt in [1200, -50, 9000]:
    try:
        balance = withdraw(balance, amt)
        print("Withdrew", amt, "-> balance", balance)
    except InsufficientBalanceError as e:
        print("Declined:", e)
    except BankError as e:
        print("Bank error:", e)` },
    { how: { en: `- **Lines 1–8** a small family: both specific errors are \`BankError\`s.
- **Lines 10–15** the function raises the right error for each problem.
- **Lines 18–25** except blocks are checked **top to bottom**: the specific InsufficientBalanceError first, then the parent BankError catches the rest:
  - Withdrew 1200 -> balance 3800
  - Bank error: amount must be positive, got -50
  - Declined: need 9000, have only 3800`,
      hi: `- **Line 1–8** chhota parivaar: dono khaas errors \`BankError\` hain.
- **Line 10–15** function har dikkat ke liye sahi error raise karta hai.
- **Line 18–25** except blocks **upar se neeche** check hote hain: pehle khaas InsufficientBalanceError, phir parent BankError baaki pakadta hai:
  - Withdrew 1200 -> balance 3800
  - Bank error: amount must be positive, got -50
  - Declined: need 9000, have only 3800` } },

    { h: { en: 'assert, and EAFP vs LBYL', hi: 'assert, aur EAFP vs LBYL' } },
    { en: `- \`assert condition, "message"\` raises \`AssertionError\` if the condition is False. Use it for **checks during development and tests** ("this should never happen"), not for validating user input (asserts can be switched off with \`python -O\`).
- Two styles: **LBYL** ("look before you leap": \`if key in d: ...\`) and **EAFP** ("easier to ask forgiveness than permission": \`try: d[key] except KeyError: ...\`). Python code often prefers EAFP, especially when failure is rare or checking first is expensive or racy (files can disappear between the check and the open).`,
      hi: `- \`assert condition, "message"\` condition False ho to \`AssertionError\` deta hai. Ise **development aur tests ke checks** ke liye use karo ("aisa kabhi nahi hona chahiye"), user input validate karne ke liye nahi (\`python -O\` se asserts band ho sakte hain).
- Do styles: **LBYL** ("koodne se pehle dekho": \`if key in d: ...\`) aur **EAFP** ("ijaazat se aasaan maafi maangna": \`try: d[key] except KeyError: ...\`). Python code aksar EAFP pasand karta hai, khaas kar jab fail hona kam ho ya pehle check mehnga ya race wala ho (check aur open ke beech file gayab ho sakti hai).` },
    { title: { en: 'Assertions as built-in tests', hi: 'Built-in tests ki tarah assertions' },
      code: c`def percentage(part, whole):
    assert whole > 0, "whole must be positive"
    return part / whole * 100

assert percentage(1, 4) == 25
assert round(percentage(1, 3), 2) == 33.33
print("All tests passed")

try:
    percentage(1, 0)
except AssertionError as e:
    print("AssertionError:", e)` },
    { how: { en: `- **Line 2** documents and enforces an assumption.
- **Lines 5–7** quick tests: if any fails, the program stops right there.
- **Lines 9–12** a failing assert carries its message → AssertionError: whole must be positive.`,
      hi: `- **Line 2** ek maanyata likhti aur laagu karti hai.
- **Line 5–7** jaldi tests: koi fail ho to program wahin rukta hai.
- **Line 9–12** fail hone wala assert apna message saath laata hai → AssertionError: whole must be positive.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'try:\n    x = int("5")\nexcept ValueError:\n    print("E")\nelse:\n    print("L")\nfinally:\n    print("F")', answer: 'L\nF', out: true, why: { en: 'No error: else, then finally.', hi: 'Error nahi: else, phir finally.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'try:\n    x = int("a")\nexcept ValueError:\n    print("E")\nelse:\n    print("L")\nfinally:\n    print("F")', answer: 'E\nF', out: true, why: { en: 'Error: except, then finally; else is skipped.', hi: 'Error: except, phir finally; else chhoota.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f():\n    try:\n        return "T"\n    finally:\n        print("F")\nprint(f())', answer: 'F\nT', out: true, why: { en: 'finally runs before the function actually returns.', hi: 'Function sach mein return karne se pehle finally chalta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'try:\n    raise ValueError("bad")\nexcept ValueError as e:\n    print("caught", e)', answer: 'caught bad', out: true, why: { en: 'You can raise and catch your own errors.', hi: 'Apne errors raise aur catch kar sakte ho.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'try:\n    {}["x"]\nexcept LookupError:\n    print("lookup")', answer: 'lookup', out: true, why: { en: 'KeyError is a child of LookupError.', hi: 'KeyError LookupError ka baccha hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'class MyError(Exception):\n    pass\ntry:\n    raise MyError("oops")\nexcept Exception as e:\n    print(type(e).__name__, e)', answer: 'MyError oops', out: true, why: { en: 'Custom exceptions are Exceptions.', hi: 'Custom exceptions Exception hain.' } },
      { q: { en: 'Should you use assert to validate user input?', hi: 'Kya user input validate karne ke liye assert use karein?' }, options: [{ en: 'yes, always', hi: 'haan, hamesha' }, { en: 'no — asserts can be disabled; raise ValueError instead', hi: 'nahi — asserts band ho sakte hain; ValueError raise karo' }], answer: 1, why: { en: 'Asserts are for developer checks and tests.', hi: 'Asserts developer checks aur tests ke liye hain.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `set_marks(m)` that returns m if 0 ≤ m ≤ 100, and otherwise raises `ValueError("marks must be between 0 and 100")`.', hi: '`set_marks(m)` likho jo 0 ≤ m ≤ 100 ho to m return kare, warna `ValueError("marks must be between 0 and 100")` raise kare.' }, starter: 'def set_marks(m):\n    pass\n',
      test: c`assert set_marks(0) == 0 and set_marks(100) == 100
for bad in [-1, 101]:
    try:
        set_marks(bad)
        assert False, f"set_marks({bad}) must raise ValueError"
    except ValueError as e:
        assert str(e) == "marks must be between 0 and 100"`, solution: 'def set_marks(m):\n    if m < 0 or m > 100:\n        raise ValueError("marks must be between 0 and 100")\n    return m' } },
    { exercise: { task: { en: 'Write `make_username(name)` that raises `TypeError` if name is not a str, `ValueError` if it is empty after stripping, and otherwise returns it stripped and lowercased.', hi: '`make_username(name)` likho jo name str na ho to `TypeError`, strip ke baad khaali ho to `ValueError` raise kare, warna strip aur lowercase karke return kare.' }, starter: 'def make_username(name):\n    pass\n',
      test: c`assert make_username("  Asha ") == "asha"
for bad, err in [(42, TypeError), (None, TypeError), ("   ", ValueError), ("", ValueError)]:
    try:
        make_username(bad)
        assert False, f"{bad!r} must raise {err.__name__}"
    except err:
        pass`, solution: 'def make_username(name):\n    if not isinstance(name, str):\n        raise TypeError("name must be a string")\n    name = name.strip()\n    if not name:\n        raise ValueError("name cannot be empty")\n    return name.lower()' } },
    { exercise: { task: { en: 'Use try/except/else/finally: convert `text` to int; on success print `Value: N` (in else), on failure print `Invalid`, and always print `Done` at the end (in finally).', hi: 'try/except/else/finally use karo: `text` ko int banao; success par (else mein) `Value: N`, fail par `Invalid`, aur hamesha aakhir mein (finally mein) `Done` print karo.' }, starter: 'text = "42"\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "else:" in src and "finally:" in src, "Use else and finally"
assert rerun(text="42") == "Value: 42\nDone"
assert rerun(text="x") == "Invalid\nDone"`, solution: 'text = "42"\ntry:\n    n = int(text)\nexcept ValueError:\n    print("Invalid")\nelse:\n    print("Value:", n)\nfinally:\n    print("Done")' } },
    { exercise: { task: { en: 'Write `withdraw(balance, amount)` that raises `ValueError` for amount ≤ 0, raises `InsufficientBalanceError` (define it as a subclass of Exception) if amount > balance, and otherwise returns the new balance.', hi: '`withdraw(balance, amount)` likho jo amount ≤ 0 par `ValueError`, amount > balance par `InsufficientBalanceError` (Exception ki subclass define karo) raise kare, warna naya balance return kare.' }, starter: 'class InsufficientBalanceError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    pass\n',
      test: c`assert withdraw(500, 200) == 300 and withdraw(500, 500) == 0
for b, a, err in [(500, 0, ValueError), (500, -5, ValueError), (500, 501, InsufficientBalanceError)]:
    try:
        withdraw(b, a)
        assert False, f"withdraw({b}, {a}) must raise {err.__name__}"
    except err:
        pass
assert issubclass(InsufficientBalanceError, Exception)`, solution: 'class InsufficientBalanceError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError("amount must be positive")\n    if amount > balance:\n        raise InsufficientBalanceError("not enough balance")\n    return balance - amount' } },
    { exercise: { task: { en: 'Process the list of withdrawals from a balance of 1000 using the given `withdraw`. For each amount print `ok BALANCE`, `declined` (InsufficientBalanceError) or `invalid` (ValueError).', hi: 'Diye `withdraw` se 1000 ke balance se withdrawals ki list process karo. Har amount ke liye `ok BALANCE`, `declined` (InsufficientBalanceError) ya `invalid` (ValueError) print karo.' }, starter: 'class InsufficientBalanceError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError("amount must be positive")\n    if amount > balance:\n        raise InsufficientBalanceError("not enough")\n    return balance - amount\n\nbalance = 1000\namounts = [300, -20, 900, 700]\n',
      test: c`assert rerun() == "ok 700\ninvalid\ndeclined\nok 0"`, solution: 'class InsufficientBalanceError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError("amount must be positive")\n    if amount > balance:\n        raise InsufficientBalanceError("not enough")\n    return balance - amount\n\nbalance = 1000\namounts = [300, -20, 900, 700]\nfor a in amounts:\n    try:\n        balance = withdraw(balance, a)\n        print("ok", balance)\n    except InsufficientBalanceError:\n        print("declined")\n    except ValueError:\n        print("invalid")' } },
    { exercise: { task: { en: 'Write `parse_setting(line)` that splits `"key = value"` into a stripped `(key, value)` tuple. If the line has no `=` (unpacking fails), raise `ValueError(f"bad line: {line!r}")` **from** the original error.', hi: '`parse_setting(line)` likho jo `"key = value"` ko strip kiye `(key, value)` tuple mein tode. Line mein `=` na ho (unpacking fail) to original error **se** `ValueError(f"bad line: {line!r}")` raise karo.' }, starter: 'def parse_setting(line):\n    pass\n',
      test: c`assert parse_setting(" theme = dark ") == ("theme", "dark")
try:
    parse_setting("oops")
    assert False, "must raise ValueError"
except ValueError as e:
    assert str(e) == "bad line: 'oops'"
    assert e.__cause__ is not None, "use raise ... from e"`, solution: 'def parse_setting(line):\n    try:\n        key, value = line.split("=")\n    except ValueError as e:\n        raise ValueError(f"bad line: {line!r}") from e\n    return key.strip(), value.strip()' } },
    { exercise: { task: { en: 'Write `safe_sqrt(x)` that raises `ValueError("negative input")` for x < 0 and returns `x ** 0.5` otherwise. Then, in a loop over `values`, print the square root rounded to 2 decimals or `error: negative input`.', hi: '`safe_sqrt(x)` likho jo x < 0 par `ValueError("negative input")` raise kare aur warna `x ** 0.5` return kare. Phir `values` par loop mein square root 2 decimal round karke ya `error: negative input` print karo.' }, starter: 'values = [16, -4, 2]\n',
      test: c`assert safe_sqrt(9) == 3.0
try:
    safe_sqrt(-1)
    assert False
except ValueError:
    pass
assert rerun() == "4.0\nerror: negative input\n1.41"`, solution: 'values = [16, -4, 2]\n\ndef safe_sqrt(x):\n    if x < 0:\n        raise ValueError("negative input")\n    return x ** 0.5\n\nfor v in values:\n    try:\n        print(round(safe_sqrt(v), 2))\n    except ValueError as e:\n        print("error:", e)' } },
    { exercise: { task: { en: 'Write `run_command(cmd)` that returns `"started"`, `"stopped"` or `"status ok"` for `"start"`, `"stop"`, `"status"`, and raises a custom `UnknownCommandError` (subclass of Exception) for anything else.', hi: '`run_command(cmd)` likho jo `"start"`, `"stop"`, `"status"` ke liye `"started"`, `"stopped"` ya `"status ok"` return kare, aur baaki kisi ke liye custom `UnknownCommandError` (Exception ki subclass) raise kare.' }, starter: 'class UnknownCommandError(Exception):\n    pass\n\ndef run_command(cmd):\n    pass\n',
      test: c`assert [run_command(c) for c in ["start", "stop", "status"]] == ["started", "stopped", "status ok"]
try:
    run_command("dance")
    assert False, "must raise UnknownCommandError"
except UnknownCommandError:
    pass`, solution: 'class UnknownCommandError(Exception):\n    pass\n\ndef run_command(cmd):\n    actions = {"start": "started", "stop": "stopped", "status": "status ok"}\n    if cmd not in actions:\n        raise UnknownCommandError(f"unknown command: {cmd}")\n    return actions[cmd]' } },
    { exercise: { task: { en: 'Write `careful_divide(a, b, log)` that returns a / b; if b is 0 it appends `"division by zero"` to the list `log` and then **re-raises** the ZeroDivisionError with a bare `raise`.', hi: '`careful_divide(a, b, log)` likho jo a / b return kare; b 0 ho to list `log` mein `"division by zero"` jode aur phir khaali `raise` se ZeroDivisionError **dobara raise** kare.' }, starter: 'def careful_divide(a, b, log):\n    pass\n',
      test: c`log = []
assert careful_divide(9, 3, log) == 3 and log == []
try:
    careful_divide(1, 0, log)
    assert False, "the error must be re-raised"
except ZeroDivisionError:
    pass
assert log == ["division by zero"]`, solution: 'def careful_divide(a, b, log):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        log.append("division by zero")\n        raise' } },
    { exercise: { task: { en: 'Write `read_score(text)` using EAFP: try `int(text)`; on ValueError return 0. Also write `first_char_upper(s)` using LBYL: return `s[0].upper()` only if `s` is non-empty, else `""`.', hi: 'EAFP se `read_score(text)` likho: `int(text)` try karo; ValueError par 0 return karo. LBYL se `first_char_upper(s)` bhi likho: `s` khaali na ho tabhi `s[0].upper()`, warna `""`.' }, starter: 'def read_score(text):\n    pass\n\ndef first_char_upper(s):\n    pass\n',
      test: c`assert read_score("12") == 12 and read_score("x") == 0
assert first_char_upper("python") == "P" and first_char_upper("") == ""`, solution: 'def read_score(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\ndef first_char_upper(s):\n    if s:\n        return s[0].upper()\n    return ""' } },
    { exercise: { task: { en: 'Add `assert` statements to test `area(w, h)`: at least three asserts including one for 0. Then make `area` raise `ValueError` for negative sides.', hi: '`area(w, h)` test karne ke liye `assert` statements jodo: kam se kam teen asserts, ek 0 ke liye. Phir `area` ko negative sides par `ValueError` raise karne do.' }, starter: 'def area(w, h):\n    return w * h\n',
      test: c`import linecache
assert "".join(linecache.getlines("main.py")).count("assert") >= 3, "Write at least three asserts"
assert area(3, 4) == 12 and area(0, 5) == 0
try:
    area(-1, 2)
    assert False, "negative sides must raise ValueError"
except ValueError:
    pass`, solution: 'def area(w, h):\n    if w < 0 or h < 0:\n        raise ValueError("sides cannot be negative")\n    return w * h\n\nassert area(3, 4) == 12\nassert area(0, 5) == 0\nassert area(2.5, 2) == 5' } },
    { exercise: { task: { en: 'Simulate a file-like resource: `opened` is a list; append `"open"` before the try, do `10 / n` inside try, and append `"closed"` in `finally`. Write `use_resource(n, opened)` returning the result (or letting the error propagate).', hi: 'File jaise resource ko simulate karo: `opened` ek list hai; try se pehle `"open"` jodo, try ke andar `10 / n` karo, aur `finally` mein `"closed"` jodo. `use_resource(n, opened)` likho jo result return kare (ya error aage jaane de).' }, starter: 'def use_resource(n, opened):\n    pass\n',
      test: c`log = []
assert use_resource(2, log) == 5 and log == ["open", "closed"]
log = []
try:
    use_resource(0, log)
    assert False
except ZeroDivisionError:
    pass
assert log == ["open", "closed"], "finally must run even on error"`, solution: 'def use_resource(n, opened):\n    opened.append("open")\n    try:\n        return 10 / n\n    finally:\n        opened.append("closed")' } },
    { exercise: { task: { en: 'Write `validate_pin(pin)` that raises `ValueError` with the message `"PIN must be 4 digits"` unless `pin` is a string of exactly 4 digits; otherwise return True. Then read a PIN with `input()` and print `OK` or the error message.', hi: '`validate_pin(pin)` likho jo `pin` bilkul 4 digits ki string na ho to `"PIN must be 4 digits"` message ke saath `ValueError` raise kare; warna True return kare. Phir `input()` se PIN padho aur `OK` ya error message print karo.' }, starter: '', stdin: '12a4',
      test: c`assert validate_pin("0472") is True
for bad in ["472", "12a4", "12345", ""]:
    try:
        validate_pin(bad)
        assert False, f"{bad!r} must raise"
    except ValueError as e:
        assert str(e) == "PIN must be 4 digits"
assert rerun(_input=["12a4"]) == "PIN must be 4 digits"
assert rerun(_input=["9999"]) == "OK"`, solution: 'def validate_pin(pin):\n    if len(pin) != 4 or not pin.isdigit():\n        raise ValueError("PIN must be 4 digits")\n    return True\n\ntry:\n    validate_pin(input())\n    print("OK")\nexcept ValueError as e:\n    print(e)' } },
    { exercise: { task: { en: 'Write `classify_error(e)` that returns `"lookup"` for KeyError/IndexError (catch the parent `LookupError`), `"math"` for any `ArithmeticError`, and `"other"` otherwise. Use `isinstance`.', hi: '`classify_error(e)` likho jo KeyError/IndexError (parent `LookupError`) par `"lookup"`, kisi bhi `ArithmeticError` par `"math"`, warna `"other"` return kare. `isinstance` use karo.' }, starter: 'def classify_error(e):\n    pass\n',
      test: c`assert classify_error(KeyError("k")) == "lookup" and classify_error(IndexError()) == "lookup"
assert classify_error(ZeroDivisionError()) == "math" and classify_error(OverflowError()) == "math"
assert classify_error(ValueError()) == "other"`, solution: 'def classify_error(e):\n    if isinstance(e, LookupError):\n        return "lookup"\n    if isinstance(e, ArithmeticError):\n        return "math"\n    return "other"' } },
    { exercise: { task: { en: 'Write `checked_average(nums)` that raises `TypeError("all items must be numbers")` if any item is not an int/float (bools not allowed), raises `ValueError("empty list")` for an empty list, and otherwise returns the average.', hi: '`checked_average(nums)` likho jo koi item int/float na ho (bools allowed nahi) to `TypeError("all items must be numbers")`, khaali list par `ValueError("empty list")` raise kare, warna average return kare.' }, starter: 'def checked_average(nums):\n    pass\n',
      test: c`assert checked_average([2, 4]) == 3 and checked_average([1.5]) == 1.5
for bad, err in [([], ValueError), ([1, "2"], TypeError), ([True, 2], TypeError)]:
    try:
        checked_average(bad)
        assert False, f"{bad} must raise {err.__name__}"
    except err:
        pass`, solution: 'def checked_average(nums):\n    if not nums:\n        raise ValueError("empty list")\n    for x in nums:\n        if isinstance(x, bool) or not isinstance(x, (int, float)):\n            raise TypeError("all items must be numbers")\n    return sum(nums) / len(nums)' } },
  ],
};
