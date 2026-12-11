// Python › Errors and exceptions › 1. Reading errors and try/except. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'errors',
  title: { en: 'Errors and exceptions: reading tracebacks and try/except', hi: 'Errors aur exceptions: traceback padhna aur try/except' },
  blocks: [
    { en: `Every programmer sees errors all day; the skill is **reading** them calmly and **handling** the ones you can expect.

There are two kinds:
- **Syntax errors** — Python can't even understand the code (missing colon, bracket, quote, wrong indentation). Nothing runs until you fix them.
- **Exceptions** — the code is valid but something goes wrong **while running**: dividing by zero, converting "abc" to int, opening a file that isn't there, a missing dict key. An unhandled exception stops the program and prints a **traceback**.

Common exceptions you'll meet:

| Exception | Typical cause |
|---|---|
| \`ValueError\` | right type, wrong value: \`int("abc")\` |
| \`TypeError\` | wrong type: \`"5" + 5\`, calling with wrong arguments |
| \`NameError\` | a name that doesn't exist (typo, used before assignment) |
| \`IndexError\` | list index out of range |
| \`KeyError\` | dict key not found |
| \`ZeroDivisionError\` | dividing by 0 |
| \`AttributeError\` | \`"abc".push()\`, \`None.split()\` |
| \`FileNotFoundError\` | opening a file that doesn't exist |
| \`ImportError / ModuleNotFoundError\` | a module that isn't installed or is misspelled |
| \`RecursionError\` | recursion without a base case |

\`try/except\` lets your program **catch** an exception and do something sensible (show a message, use a default, ask again) instead of crashing.`,
      hi: `Har programmer din bhar errors dekhta hai; hunar hai unhe shaanti se **padhna** aur jo ummeed ho sakti hai unhe **sambhalna**.

Do tarah ke hote hain:
- **Syntax errors** — Python code samajh hi nahi paata (colon, bracket, quote gayab, galat indentation). Theek karne tak kuch nahi chalta.
- **Exceptions** — code sahi hai par **chalte waqt** kuch gadbad hoti hai: zero se bhaag, "abc" ko int banana, jo file nahi hai use kholna, dict key gayab. Na sambhala exception program rok deta hai aur **traceback** print karta hai.

Aam exceptions jo milenge:

| Exception | Aam wajah |
|---|---|
| \`ValueError\` | sahi type, galat value: \`int("abc")\` |
| \`TypeError\` | galat type: \`"5" + 5\`, galat arguments se call |
| \`NameError\` | aisa naam jo hai hi nahi (typo, assign se pehle use) |
| \`IndexError\` | list index range ke bahar |
| \`KeyError\` | dict key nahi mili |
| \`ZeroDivisionError\` | 0 se bhaag |
| \`AttributeError\` | \`"abc".push()\`, \`None.split()\` |
| \`FileNotFoundError\` | aisi file kholna jo hai nahi |
| \`ImportError / ModuleNotFoundError\` | module install nahi ya spelling galat |
| \`RecursionError\` | base case ke bina recursion |

\`try/except\` program ko exception **pakadne** deta hai aur crash hone ki jagah kuch samajhdaari karne deta hai (message dikhao, default lo, phir poochho).` },

    { h: { en: 'Reading a traceback', hi: 'Traceback padhna' } },
    { en: `A traceback is read **from the bottom up**:
1. The **last line** names the exception and the reason: \`ZeroDivisionError: division by zero\`.
2. The lines above show **where** it happened: the file, the line number and the code, with the innermost call last.
3. Go to that line, check the values of the variables involved (add a \`print\` if needed), and fix the cause.`,
      hi: `Traceback **neeche se upar** padha jaata hai:
1. **Aakhri line** exception aur wajah batati hai: \`ZeroDivisionError: division by zero\`.
2. Upar ki lines **kahan** hua dikhati hain: file, line number aur code, sabse andar wala call aakhir mein.
3. Us line par jao, wahan ke variables ki values check karo (zaroorat ho to \`print\` daalo), aur wajah theek karo.` },
    { run: false, title: { en: 'A traceback, explained', hi: 'Traceback, samjhaaya hua' },
      code: c`def average(marks):
    return sum(marks) / len(marks)

print(average([80, 90]))
print(average([]))

# Traceback (most recent call last):
#   File "main.py", line 5, in <module>
#     print(average([]))
#   File "main.py", line 2, in average
#     return sum(marks) / len(marks)
# ZeroDivisionError: division by zero` },
    { tip: { en: `Read it bottom-up: the error is a **division by zero** on **line 2** inside \`average\`, which was called from **line 5** with an empty list. The fix: decide what the average of no marks should be (0? None?) and handle that case.`,
      hi: `Neeche se upar padho: error **line 2** par \`average\` ke andar **zero se bhaag** hai, jo **line 5** se khaali list ke saath call hua. Ilaaj: tay karo ki koi marks na hon to average kya ho (0? None?) aur wo case sambhalo.` } },

    { h: { en: 'try / except', hi: 'try / except' } },
    { en: `\`\`\`
try:
    code that might fail
except SomeError:
    what to do if it fails
\`\`\`
If the code in \`try\` raises \`SomeError\`, Python jumps straight to the matching \`except\` block; the rest of the \`try\` block is skipped. If no error happens, the \`except\` block is skipped. **Always name the exception** you expect: a bare \`except:\` also hides bugs you didn't expect (even typos).`,
      hi: `\`\`\`
try:
    jo code fail ho sakta hai
except SomeError:
    fail hone par kya karna hai
\`\`\`
Agar \`try\` ka code \`SomeError\` deta hai, Python seedha matching \`except\` block par koodta hai; \`try\` block ka baaki hissa chhoot jaata hai. Error na ho to \`except\` block chhoot jaata hai. Jis exception ki ummeed ho **hamesha uska naam likho**: khaali \`except:\` un bugs ko bhi chhupa deta hai jinki ummeed nahi thi (typos bhi).` },
    { title: { en: 'Catching expected problems', hi: 'Ummeed wali dikkatein pakadna' },
      code: c`for text in ["42", "3.5", "abc"]:
    try:
        n = int(text)
        print(text, "->", n * 2)
    except ValueError:
        print(text, "-> not a whole number")

marks = {"Asha": 91}
try:
    print(marks["Ravi"])
except KeyError as e:
    print("No marks for", e)

def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_divide(10, 4), safe_divide(1, 0))` },
    { how: { en: `- **Lines 1–6** "42" works; "3.5" and "abc" raise ValueError inside \`int()\`, so the \`print\` in the try block is skipped and the except message is shown. The loop **continues** with the next item instead of crashing.
- **Lines 9–12** \`except KeyError as e\` gives you the exception object; printing it shows the missing key → No marks for 'Ravi'.
- **Lines 14–20** a function that returns None instead of crashing → 2.5 None.`,
      hi: `- **Line 1–6** "42" chalta hai; "3.5" aur "abc" \`int()\` ke andar ValueError dete hain, isliye try block ka \`print\` chhoot jaata hai aur except message dikhta hai. Loop crash hone ki jagah agle item ke saath **chalta rehta** hai.
- **Line 9–12** \`except KeyError as e\` exception object deta hai; use print karne par gayab key dikhti hai → No marks for 'Ravi'.
- **Line 14–20** function jo crash ki jagah None lautata hai → 2.5 None.` } },
    { title: { en: 'Ask again until the input is valid', hi: 'Sahi input aane tak phir poochho' },
      stdin: 'twenty\n-3\n21',
      code: c`while True:
    try:
        age = int(input("Age: "))
        if age < 0:
            print("Age can't be negative.")
            continue
        break
    except ValueError:
        print("Please type a number.")
print("You will be", age + 1, "next year.")` },
    { how: { en: `- "twenty" → ValueError → message, loop again.
- "-3" converts fine but fails our own rule → message, \`continue\`.
- "21" passes both checks → \`break\` → You will be 22 next year.
This pattern (loop + try/except + break) is the standard way to read numbers from users safely.`,
      hi: `- "twenty" → ValueError → message, phir loop.
- "-3" badal jaata hai par hamare niyam mein fail → message, \`continue\`.
- "21" dono checks pass → \`break\` → You will be 22 next year.
Ye pattern (loop + try/except + break) users se numbers surakshit tareeke se padhne ka standard tareeka hai.` } },
    { warn: { en: `Keep the \`try\` block **small**: put only the line that can fail inside it. A big try block with a broad except can hide real bugs in the other lines.`,
      hi: `\`try\` block **chhota** rakho: sirf wo line andar rakho jo fail ho sakti hai. Bada try block aur broad except baaki lines ke asli bugs chhupa sakta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'Which exception does int("12a") raise?', hi: 'int("12a") kaunsa exception deta hai?' }, options: ['TypeError', 'ValueError', 'NameError', 'SyntaxError'], answer: 1, why: { en: 'Right type (str), wrong value.', hi: 'Sahi type (str), galat value.' } },
      { q: { en: 'Which exception does "5" + 5 raise?', hi: '"5" + 5 kaunsa exception deta hai?' }, options: ['TypeError', 'ValueError', 'KeyError'], answer: 0, why: { en: 'You cannot add str and int.', hi: 'str aur int jod nahi sakte.' } },
      { q: { en: 'Which exception does [1, 2][5] raise?', hi: '[1, 2][5] kaunsa exception deta hai?' }, options: ['KeyError', 'IndexError', 'ValueError'], answer: 1, why: { en: 'Index out of range.', hi: 'Index range ke bahar.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'try:\n    x = 1 / 0\n    print("A")\nexcept ZeroDivisionError:\n    print("B")\nprint("C")', answer: 'B\nC', out: true, why: { en: 'A is skipped; the program continues after except.', hi: 'A chhoot gaya; except ke baad program chalta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'try:\n    print(int("7") + 1)\nexcept ValueError:\n    print("bad")', answer: '8', out: true, why: { en: 'No error, so except is skipped.', hi: 'Error nahi, isliye except chhoota.' } },
      { q: { en: 'Where should you start reading a traceback?', hi: 'Traceback kahan se padhna shuru karein?' }, options: [{ en: 'the first line', hi: 'pehli line' }, { en: 'the last line', hi: 'aakhri line' }, { en: 'the middle', hi: 'beech' }], answer: 1, why: { en: 'It names the exception and the reason.', hi: 'Wo exception aur wajah batati hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"a": 1}\ntry:\n    d["b"]\nexcept KeyError as e:\n    print("missing", e)', answer: "missing 'b'", out: true, why: { en: 'The exception object shows the key.', hi: 'Exception object key dikhata hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Fix the program so it prints `Cannot divide by zero` instead of crashing when `b` is 0 (use try/except ZeroDivisionError). Otherwise print the result.', hi: 'Program theek karo taaki `b` 0 hone par crash ki jagah `Cannot divide by zero` print kare (try/except ZeroDivisionError). Warna result print karo.' }, starter: 'a = 10\nb = 0\nprint(a / b)\n',
      test: c`import linecache
assert "except ZeroDivisionError" in "".join(linecache.getlines("main.py")), "Catch ZeroDivisionError by name"
assert rerun(b=0) == "Cannot divide by zero"
assert rerun(b=4) == "2.5"`, solution: 'a = 10\nb = 0\ntry:\n    print(a / b)\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")' } },
    { exercise: { task: { en: 'Convert each item of `raw` to an int; for items that fail, print `skip: ITEM`. At the end print the total of the good numbers.', hi: '`raw` ke har item ko int banao; jo fail hon unke liye `skip: ITEM` print karo. Aakhir mein acche numbers ka total print karo.' }, starter: 'raw = ["10", "abc", "25", "4.5", "7"]\n',
      test: c`for v in [["10", "abc", "25", "4.5", "7"], ["x"], ["1", "2"]]:
    lines, total = [], 0
    for item in v:
        try:
            total += int(item)
        except ValueError:
            lines.append(f"skip: {item}")
    lines.append(str(total))
    assert rerun(raw=v) == "\n".join(lines)`, solution: 'raw = ["10", "abc", "25", "4.5", "7"]\ntotal = 0\nfor item in raw:\n    try:\n        total += int(item)\n    except ValueError:\n        print("skip:", item)\nprint(total)' } },
    { exercise: { task: { en: 'Write `safe_int(text, default=0)` that returns `int(text)`, or `default` if the text is not a valid whole number.', hi: '`safe_int(text, default=0)` likho jo `int(text)` return kare, ya text sahi poora number na ho to `default`.' }, starter: 'def safe_int(text, default=0):\n    pass\n',
      test: c`assert safe_int("42") == 42 and safe_int(" -7 ") == -7
assert safe_int("abc") == 0 and safe_int("3.5", None) is None and safe_int("", -1) == -1`, solution: 'def safe_int(text, default=0):\n    try:\n        return int(text)\n    except ValueError:\n        return default' } },
    { exercise: { task: { en: 'Write `get_mark(marks, name)` that returns the mark, or the text `"not found"` when the name is missing — using try/except KeyError (not `get`).', hi: '`get_mark(marks, name)` likho jo mark return kare, ya naam na ho to text `"not found"` — try/except KeyError se (`get` nahi).' }, starter: 'def get_mark(marks, name):\n    pass\n',
      test: c`import linecache
assert "except KeyError" in "".join(linecache.getlines("main.py")), "Use try/except KeyError"
m = {"Asha": 91, "Ravi": 78}
assert get_mark(m, "Asha") == 91 and get_mark(m, "Zoya") == "not found"`, solution: 'def get_mark(marks, name):\n    try:\n        return marks[name]\n    except KeyError:\n        return "not found"' } },
    { exercise: { task: { en: 'Write `item_at(items, i)` that returns `items[i]`, or `None` if the index is out of range (catch IndexError).', hi: '`item_at(items, i)` likho jo `items[i]` return kare, ya index range ke bahar ho to `None` (IndexError pakdo).' }, starter: 'def item_at(items, i):\n    pass\n',
      test: c`assert item_at([1, 2, 3], 1) == 2 and item_at([1, 2, 3], -1) == 3
assert item_at([1, 2, 3], 5) is None and item_at([], 0) is None`, solution: 'def item_at(items, i):\n    try:\n        return items[i]\n    except IndexError:\n        return None' } },
    { exercise: { task: { en: 'Write `average(nums)` that returns the average, or `0` for an empty list, by catching `ZeroDivisionError`.', hi: '`average(nums)` likho jo average return kare, ya khaali list par `0`, `ZeroDivisionError` pakad kar.' }, starter: 'def average(nums):\n    pass\n',
      test: c`assert average([80, 90]) == 85 and average([]) == 0 and average([7]) == 7`, solution: 'def average(nums):\n    try:\n        return sum(nums) / len(nums)\n    except ZeroDivisionError:\n        return 0' } },
    { exercise: { task: { en: 'Read an age with `input()`; keep asking until it is a whole number (print `Please type a number.` after a bad answer). Then print `Next year: N`.', hi: '`input()` se umar padho; poora number hone tak poochhte raho (galat jawab ke baad `Please type a number.` print karo). Phir `Next year: N` print karo.' }, starter: '', stdin: 'twenty\n21',
      test: c`for answers in [["twenty", "21"], ["5"], ["a", "b", "30"]]:
    want = "\n".join(["Please type a number."] * (len(answers) - 1) + [f"Next year: {int(answers[-1]) + 1}"])
    assert rerun(_input=answers) == want`, solution: 'while True:\n    try:\n        age = int(input())\n        break\n    except ValueError:\n        print("Please type a number.")\nprint("Next year:", age + 1)' } },
    { exercise: { task: { en: 'For each pair `(a, b)` in `pairs`, print `a / b` rounded to 2 decimals, or `undefined` when b is 0.', hi: '`pairs` ke har `(a, b)` ke liye `a / b` 2 decimal tak round karke print karo, ya b 0 ho to `undefined`.' }, starter: 'pairs = [(10, 4), (1, 0), (9, 3), (5, 0)]\n',
      test: c`for v in [[(10, 4), (1, 0), (9, 3), (5, 0)], [(1, 3)]]:
    assert rerun(pairs=v) == "\n".join(str(round(a / b, 2)) if b else "undefined" for a, b in v)`, solution: 'pairs = [(10, 4), (1, 0), (9, 3), (5, 0)]\nfor a, b in pairs:\n    try:\n        print(round(a / b, 2))\n    except ZeroDivisionError:\n        print("undefined")' } },
    { exercise: { task: { en: 'Write `name_of_error(code)` that runs `eval(code)` inside try/except Exception as e and returns the exception class name (`type(e).__name__`), or `"OK"` if there is no error. (eval is safe here because we wrote the inputs.)', hi: '`name_of_error(code)` likho jo try/except Exception as e ke andar `eval(code)` chalaaye aur exception class ka naam (`type(e).__name__`) return kare, ya error na ho to `"OK"`. (eval yahan surakshit hai kyunki inputs humne likhe.)' }, starter: 'def name_of_error(code):\n    pass\n',
      test: c`cases = {"1 / 0": "ZeroDivisionError", "int('x')": "ValueError", "'5' + 5": "TypeError", "[1][3]": "IndexError", "{}['k']": "KeyError", "undefined_name": "NameError", "'a'.push()": "AttributeError", "2 + 2": "OK"}
for code, w in cases.items():
    assert name_of_error(code) == w, f"{code!r} should give {w}"`, solution: 'def name_of_error(code):\n    try:\n        eval(code)\n        return "OK"\n    except Exception as e:\n        return type(e).__name__' } },
    { exercise: { task: { en: 'Write `parse_price(text)` that turns `"₹1,250.50"` into `1250.5`. If the text can\'t be converted, return `None`.', hi: '`parse_price(text)` likho jo `"₹1,250.50"` ko `1250.5` banaye. Text badal na sake to `None` return karo.' }, starter: 'def parse_price(text):\n    pass\n',
      test: c`assert parse_price("₹1,250.50") == 1250.5 and parse_price("99") == 99.0
assert parse_price("free") is None and parse_price("₹") is None`, solution: 'def parse_price(text):\n    try:\n        return float(text.replace("₹", "").replace(",", ""))\n    except ValueError:\n        return None' } },
    { exercise: { task: { en: 'Count how many strings in `data` are valid numbers (int or float) by trying `float(x)` in a try/except. Print the count.', hi: 'try/except mein `float(x)` try karke gino ki `data` ki kitni strings sahi numbers (int ya float) hain. Ginti print karo.' }, starter: 'data = ["12", "3.14", "abc", "-7", "1e5", "", "4,5"]\n',
      test: c`def ok(x):
    try:
        float(x)
        return True
    except ValueError:
        return False
for v in [["12", "3.14", "abc", "-7", "1e5", "", "4,5"], ["x"]]:
    assert rerun(data=v) == str(sum(ok(x) for x in v))`, solution: 'data = ["12", "3.14", "abc", "-7", "1e5", "", "4,5"]\ncount = 0\nfor x in data:\n    try:\n        float(x)\n        count += 1\n    except ValueError:\n        pass\nprint(count)' } },
    { exercise: { task: { en: 'Fix the AttributeError: some items in `names` are `None`. Print each name in capitals, or `(missing)` for None, using try/except AttributeError.', hi: 'AttributeError theek karo: `names` ke kuch items `None` hain. try/except AttributeError se har naam capitals mein, ya None ke liye `(missing)` print karo.' }, starter: 'names = ["asha", None, "ravi"]\nfor n in names:\n    print(n.upper())\n',
      test: c`import linecache
assert "except AttributeError" in "".join(linecache.getlines("main.py")), "Catch AttributeError"
assert rerun() == "ASHA\n(missing)\nRAVI"`, solution: 'names = ["asha", None, "ravi"]\nfor n in names:\n    try:\n        print(n.upper())\n    except AttributeError:\n        print("(missing)")' } },
    { exercise: { task: { en: 'Read two numbers on separate lines with `input()` and print their quotient rounded to 2 decimals. Print `Invalid number` if either isn\'t a number, and `Cannot divide by zero` if the second is 0 (two except blocks).', hi: 'Alag lines mein `input()` se do numbers padho aur unka bhaagfal 2 decimal round karke print karo. Koi number na ho to `Invalid number`, aur doosra 0 ho to `Cannot divide by zero` (do except blocks).' }, starter: '', stdin: '10\n4',
      test: c`for a, b, w in [("10", "4", "2.5"), ("1", "0", "Cannot divide by zero"), ("x", "2", "Invalid number"), ("9", "y", "Invalid number")]:
    assert rerun(_input=[a, b]) == w, f"For {a!r}, {b!r} print {w}"`, solution: 'try:\n    a = float(input())\n    b = float(input())\n    print(round(a / b, 2))\nexcept ValueError:\n    print("Invalid number")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")' } },
    { exercise: { task: { en: 'Find the bug from the traceback comment and fix the function so `total_marks([("Asha", "91"), ("Ravi", "78")])` returns 169.', hi: 'Traceback comment se bug dhoondho aur function theek karo taaki `total_marks([("Asha", "91"), ("Ravi", "78")])` 169 return kare.' }, starter: 'def total_marks(records):\n    total = 0\n    for name, mark in records:\n        total += mark\n    return total\n\n# TypeError: unsupported operand type(s) for +=: \'int\' and \'str\'\n',
      test: c`assert total_marks([("Asha", "91"), ("Ravi", "78")]) == 169
assert total_marks([]) == 0`, solution: 'def total_marks(records):\n    total = 0\n    for name, mark in records:\n        total += int(mark)\n    return total' } },
    { exercise: { task: { en: 'Write `lookup(data, *keys)` that follows the keys into nested dicts (e.g. `lookup(cfg, "db", "port")`) and returns the value, or `None` if any key is missing or a level is not a dict (catch KeyError and TypeError together with `except (KeyError, TypeError)`).', hi: '`lookup(data, *keys)` likho jo nested dicts mein keys follow kare (jaise `lookup(cfg, "db", "port")`) aur value return kare, ya koi key gayab ho ya level dict na ho to `None` (`except (KeyError, TypeError)` se dono saath pakdo).' }, starter: 'def lookup(data, *keys):\n    pass\n',
      test: c`cfg = {"db": {"host": "x", "port": 5432}, "debug": True}
assert lookup(cfg, "db", "port") == 5432
assert lookup(cfg, "db", "user") is None
assert lookup(cfg, "debug", "level") is None
assert lookup(cfg) == cfg`, solution: 'def lookup(data, *keys):\n    try:\n        for k in keys:\n            data = data[k]\n        return data\n    except (KeyError, TypeError):\n        return None' } },
  ],
};
