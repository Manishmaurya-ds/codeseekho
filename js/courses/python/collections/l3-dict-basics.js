// Python › Tuples, sets and dictionaries › 3. Dictionary basics. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'dictionaries',
  title: { en: 'Dictionaries: looking things up by key', hi: 'Dictionaries: key se cheezein dhoondhna' },
  blocks: [
    { en: `A **dictionary** (\`dict\`) stores **key → value** pairs: \`marks = {"Asha": 91, "Ravi": 78}\`. Instead of a position number, you look a value up by its **key**: \`marks["Asha"]\` → 91. Think of a real dictionary (word → meaning), a phone book (name → number), or a PIN-code lookup (PIN → city).

Key facts:
- Keys are **unique**; assigning to an existing key replaces its value.
- Keys must be **immutable**: strings, numbers, tuples. Values can be anything, even lists or other dicts.
- Lookups are **very fast** (hashing, like sets), no matter how big the dict is.
- Since Python 3.7, dicts **remember insertion order**.

Dictionaries are everywhere: JSON data from web APIs is dictionaries and lists; configuration settings; counting things (word → count); caching results; a row of a table (column → value). A pandas DataFrame can be built straight from a dict of lists.`,
      hi: `**Dictionary** (\`dict\`) **key → value** jodiyaan rakhta hai: \`marks = {"Asha": 91, "Ravi": 78}\`. Position number ki jagah value ko uski **key** se dhoondhte ho: \`marks["Asha"]\` → 91. Asli dictionary (shabd → matlab), phone book (naam → number), ya PIN-code lookup (PIN → shehar) socho.

Zaroori baatein:
- Keys **unique** hoti hain; maujooda key par assign karne se value badal jaati hai.
- Keys **immutable** honi chahiye: strings, numbers, tuples. Values kuch bhi ho sakti hain, lists ya doosre dicts bhi.
- Lookups **bahut tez** hain (sets ki tarah hashing), dict kitna bhi bada ho.
- Python 3.7 se dicts **daalne ka kram yaad** rakhte hain.

Dictionaries har jagah hain: web APIs ka JSON data dictionaries aur lists hai; configuration settings; cheezein ginna (shabd → ginti); results cache karna; table ki ek row (column → value). Pandas DataFrame seedha lists ke dict se ban sakta hai.` },

    { h: { en: 'Creating, reading and changing', hi: 'Banana, padhna aur badalna' } },
    { title: { en: 'A small phone book', hi: 'Chhoti phone book' },
      code: c`phone = {"Asha": "98765", "Ravi": "91234"}
print(phone["Asha"], len(phone))

phone["Meera"] = "99887"
phone["Ravi"] = "90000"
print(phone)

del phone["Asha"]
print(phone, "Asha" in phone, "Ravi" in phone)

student = {"name": "Kabir", "age": 20, "marks": [72, 88], "city": "Pune"}
print(student["marks"][1], student["name"].upper())` },
    { how: { en: `- **Line 2** read by key; 2 pairs.
- **Line 4** a **new** key adds a pair. **Line 5** an **existing** key replaces the value (no duplicate keys).
- **Line 8** \`del\` removes a pair. **Line 9** \`in\` checks **keys** (not values) → False True.
- **Lines 11–12** values can be any type: a list here, so \`student["marks"][1]\` is 88.`,
      hi: `- **Line 2** key se padho; 2 jodiyaan.
- **Line 4** **nayi** key jodi jodti hai. **Line 5** **maujooda** key value badalti hai (duplicate keys nahi).
- **Line 8** \`del\` jodi hatata hai. **Line 9** \`in\` **keys** check karta hai (values nahi) → False True.
- **Line 11–12** values kisi bhi type ki: yahan list, isliye \`student["marks"][1]\` 88 hai.` } },
    { run: false, title: { en: 'Error: a key that is not there', hi: 'Error: jo key hai hi nahi' },
      code: c`phone = {"Asha": "98765"}
print(phone["Zoya"])     # KeyError: 'Zoya'
bad = {["a", "b"]: 1}    # TypeError: unhashable type: 'list'` },

    { h: { en: 'get(): reading safely', hi: 'get(): surakshit padhna' } },
    { en: `\`d[key]\` raises **KeyError** for a missing key. \`d.get(key)\` returns \`None\` instead, and \`d.get(key, default)\` returns your default. Use \`[]\` when the key **must** exist (a missing key is a bug), and \`get\` when missing is normal.`,
      hi: `Missing key par \`d[key]\` **KeyError** deta hai. \`d.get(key)\` uski jagah \`None\` lautata hai, aur \`d.get(key, default)\` aapka default. Jab key **honi hi chahiye** tab \`[]\` (missing key bug hai), aur jab missing hona normal ho tab \`get\`.` },
    { title: { en: 'Defaults with get', hi: 'get se defaults' },
      code: c`prices = {"tea": 15, "coffee": 30, "samosa": 20}
print(prices.get("tea"), prices.get("juice"), prices.get("juice", 0))

order = ["tea", "samosa", "juice", "tea"]
total = 0
for item in order:
    total += prices.get(item, 0)
print("Bill:", total)

pin_city = {"221005": "Varanasi", "110001": "New Delhi"}
pin = "400001"
print(pin_city.get(pin, "Unknown PIN"))` },
    { how: { en: `- **Line 2** 15, None (missing), 0 (our default).
- **Lines 4–8** unknown items cost 0 instead of crashing the bill → 15 + 20 + 0 + 15 = 50.
- **Line 12** a friendly message for a missing key → Unknown PIN.`,
      hi: `- **Line 2** 15, None (missing), 0 (hamara default).
- **Line 4–8** anjaan items bill crash karne ki jagah 0 ke → 15 + 20 + 0 + 15 = 50.
- **Line 12** missing key ke liye friendly message → Unknown PIN.` } },

    { h: { en: 'Looping: keys, values, items', hi: 'Looping: keys, values, items' } },
    { en: `- \`for k in d:\` loops over the **keys** (same as \`d.keys()\`).
- \`for v in d.values():\` loops over the values.
- \`for k, v in d.items():\` gives **(key, value)** pairs, unpacked into two names. This is the one you'll use most.
- \`len(d)\` counts pairs; \`sum(d.values())\`, \`max(d.values())\` summarise values.`,
      hi: `- \`for k in d:\` **keys** par loop (\`d.keys()\` jaisa).
- \`for v in d.values():\` values par loop.
- \`for k, v in d.items():\` **(key, value)** jodiyaan deta hai, do naamon mein unpack. Sabse zyada yahi use hoga.
- \`len(d)\` jodiyaan ginta hai; \`sum(d.values())\`, \`max(d.values())\` values ka saar.` },
    { title: { en: 'Report card from a dict', hi: 'Dict se report card' },
      code: c`marks = {"Maths": 91, "Science": 84, "English": 77, "Hindi": 88}
for subject in marks:
    print(subject, end=" ")
print()

for subject, m in marks.items():
    print(f"{subject:<8} {m:>3}  {'*' * (m // 10)}")

print("Total:", sum(marks.values()), "Average:", sum(marks.values()) / len(marks))
best = max(marks, key=marks.get)
print("Best subject:", best, marks[best])` },
    { how: { en: `- **Lines 2–3** keys in insertion order: Maths Science English Hindi.
- **Lines 6–7** items() gives subject and mark; a little star bar shows the mark visually.
- **Line 9** total 340, average 85.0.
- **Line 10** \`max(marks, key=marks.get)\` compares the **keys by their values** and returns the key with the largest value → Maths 91.`,
      hi: `- **Line 2–3** daalne ke kram mein keys: Maths Science English Hindi.
- **Line 6–7** items() subject aur mark deta hai; chhota star bar mark ko dikhata hai.
- **Line 9** total 340, average 85.0.
- **Line 10** \`max(marks, key=marks.get)\` **keys ko unki values se** compare karke sabse badi value wali key lautata hai → Maths 91.` } },

    { h: { en: 'Building dictionaries', hi: 'Dictionaries banana' } },
    { title: { en: 'dict(), zip and comprehensions', hi: 'dict(), zip aur comprehensions' },
      code: c`names = ["Asha", "Ravi", "Meera"]
scores = [91, 78, 85]
d = dict(zip(names, scores))
print(d)

print(dict(city="Pune", pin="411001"))
print(dict([("a", 1), ("b", 2)]))

squares = {n: n * n for n in range(1, 6)}
print(squares)
passed = {name: s for name, s in d.items() if s >= 80}
print(passed)
lengths = {w: len(w) for w in "data science rocks".split()}
print(lengths)` },
    { how: { en: `- **Line 3** \`zip\` pairs two lists, \`dict\` turns the pairs into key → value → {'Asha': 91, 'Ravi': 78, 'Meera': 85}.
- **Lines 6–7** keyword arguments or a list of pairs also work.
- **Line 9** a **dict comprehension** \`{key: value for ...}\` → {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}.
- **Line 11** with a filter: only scores ≥ 80.
- **Line 13** word → length.`,
      hi: `- **Line 3** \`zip\` do lists jodta hai, \`dict\` jodiyon ko key → value banata hai → {'Asha': 91, 'Ravi': 78, 'Meera': 85}.
- **Line 6–7** keyword arguments ya jodiyon ki list bhi chalti hai.
- **Line 9** **dict comprehension** \`{key: value for ...}\` → {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}.
- **Line 11** filter ke saath: sirf ≥ 80 scores.
- **Line 13** shabd → lambai.` } },
    { tip: { en: `Dictionaries compare with \`==\` by content, ignoring order: \`{"a": 1, "b": 2} == {"b": 2, "a": 1}\` is True. Like lists, \`d2 = d\` is **not** a copy; use \`d.copy()\` or \`dict(d)\`.`,
      hi: `Dictionaries \`==\` se content se compare hoti hain, kram ignore karke: \`{"a": 1, "b": 2} == {"b": 2, "a": 1}\` True hai. Lists ki tarah \`d2 = d\` copy **nahi** hai; \`d.copy()\` ya \`dict(d)\` use karo.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"a": 1, "b": 2}\nprint(d["b"], len(d))', answer: '2 2', out: true, why: { en: 'Look up by key; 2 pairs.', hi: 'Key se lookup; 2 jodiyaan.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"a": 1}\nd["a"] = 5\nd["b"] = 7\nprint(d)', answer: "{'a': 5, 'b': 7}", out: true, why: { en: 'Existing key replaced, new key added.', hi: 'Maujooda key badli, nayi key judi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"x": 10}\nprint(d.get("y"), d.get("y", 0))', answer: 'None 0', out: true, why: { en: 'get never raises KeyError.', hi: 'get kabhi KeyError nahi deta.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"a": 1, "b": 2}\nprint("a" in d, 1 in d)', answer: 'True False', out: true, why: { en: 'in checks keys, not values.', hi: 'in keys check karta hai, values nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"a": 3, "b": 9, "c": 5}\nprint(max(d, key=d.get))', answer: 'b', out: true, why: { en: 'The key with the largest value.', hi: 'Sabse badi value wali key.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(dict(zip("ab", [1, 2])))', answer: "{'a': 1, 'b': 2}", out: true, why: { en: 'zip pairs, dict builds.', hi: 'zip jodta hai, dict banata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print({n: n % 2 for n in range(3)})', answer: '{0: 0, 1: 1, 2: 0}', out: true, why: { en: 'A dict comprehension.', hi: 'Dict comprehension.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"a": 1, "b": 2}\ntotal = 0\nfor k, v in d.items():\n    total += v\nprint(total)', answer: '3', out: true, why: { en: 'Sum of the values.', hi: 'Values ka jod.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print Ravi\'s mark from `marks`, then add `"Zoya": 88`, change Asha\'s mark to 95, and print the dictionary.', hi: '`marks` se Ravi ka mark print karo, phir `"Zoya": 88` jodo, Asha ka mark 95 karo, aur dictionary print karo.' }, starter: 'marks = {"Asha": 91, "Ravi": 78}\n',
      test: c`assert rerun() == "78\n{'Asha': 95, 'Ravi': 78, 'Zoya': 88}"`, solution: 'marks = {"Asha": 91, "Ravi": 78}\nprint(marks["Ravi"])\nmarks["Zoya"] = 88\nmarks["Asha"] = 95\nprint(marks)' } },
    { exercise: { task: { en: 'Print the city for `pin` using `get`, or `Unknown` if the PIN is not in the dictionary.', hi: '`get` se `pin` ka shehar print karo, ya PIN dictionary mein na ho to `Unknown`.' }, starter: 'pin_city = {"221005": "Varanasi", "110001": "New Delhi", "400001": "Mumbai"}\npin = "110001"\n',
      test: c`d = {"221005": "Varanasi", "110001": "New Delhi", "400001": "Mumbai"}
for p in ["110001", "999999", "221005"]:
    assert rerun(pin=p) == d.get(p, "Unknown")`, solution: 'pin_city = {"221005": "Varanasi", "110001": "New Delhi", "400001": "Mumbai"}\npin = "110001"\nprint(pin_city.get(pin, "Unknown"))' } },
    { exercise: { task: { en: 'Remove `"coffee"` from `menu` with `del` if it is there, then print the remaining item names, one per line.', hi: 'Agar `menu` mein `"coffee"` hai to `del` se hatao, phir bache item names, har line mein ek, print karo.' }, starter: 'menu = {"tea": 15, "coffee": 30, "samosa": 20}\n',
      test: c`for m in [{"tea": 15, "coffee": 30, "samosa": 20}, {"tea": 1}]:
    assert rerun(menu=m) == "\n".join(k for k in m if k != "coffee")`, solution: 'menu = {"tea": 15, "coffee": 30, "samosa": 20}\nif "coffee" in menu:\n    del menu["coffee"]\nfor item in menu:\n    print(item)' } },
    { exercise: { task: { en: 'Print every subject and mark as `Maths: 91`, one per line, using `.items()`.', hi: '`.items()` se har subject aur mark `Maths: 91` ki tarah, har line mein ek, print karo.' }, starter: 'marks = {"Maths": 91, "Science": 84, "English": 77}\n',
      test: c`for m in [{"Maths": 91, "Science": 84, "English": 77}, {"X": 0}]:
    assert rerun(marks=m) == "\n".join(f"{k}: {v}" for k, v in m.items())`, solution: 'marks = {"Maths": 91, "Science": 84, "English": 77}\nfor subject, mark in marks.items():\n    print(f"{subject}: {mark}")' } },
    { exercise: { task: { en: 'Print the total and the average (1 decimal) of the values in `marks`.', hi: '`marks` ki values ka total aur average (1 decimal) print karo.' }, starter: 'marks = {"Maths": 91, "Science": 84, "English": 77, "Hindi": 88}\n',
      test: c`for m in [{"Maths": 91, "Science": 84, "English": 77, "Hindi": 88}, {"a": 5}]:
    assert rerun(marks=m) == f"{sum(m.values())} {round(sum(m.values()) / len(m), 1)}"`, solution: 'marks = {"Maths": 91, "Science": 84, "English": 77, "Hindi": 88}\ntotal = sum(marks.values())\nprint(total, round(total / len(marks), 1))' } },
    { exercise: { task: { en: 'Print the subject with the lowest mark and that mark, using `min` with `key=marks.get`.', hi: '`key=marks.get` ke saath `min` se sabse kam mark wala subject aur wo mark print karo.' }, starter: 'marks = {"Maths": 91, "Science": 84, "English": 77, "Hindi": 88}\n',
      test: c`for m in [{"Maths": 91, "Science": 84, "English": 77, "Hindi": 88}, {"a": 5, "b": 2}]:
    k = min(m, key=m.get)
    assert rerun(marks=m) == f"{k} {m[k]}"`, solution: 'marks = {"Maths": 91, "Science": 84, "English": 77, "Hindi": 88}\nweak = min(marks, key=marks.get)\nprint(weak, marks[weak])' } },
    { exercise: { task: { en: 'Compute the bill for `order` using the `prices` dictionary (unknown items cost 0) and print it.', hi: '`prices` dictionary se `order` ka bill nikaalo (anjaan items ka 0) aur print karo.' }, starter: 'prices = {"tea": 15, "coffee": 30, "samosa": 20}\norder = ["tea", "samosa", "juice", "tea"]\n',
      test: c`p = {"tea": 15, "coffee": 30, "samosa": 20}
for o in [["tea", "samosa", "juice", "tea"], [], ["coffee"]]:
    assert rerun(order=o) == str(sum(p.get(x, 0) for x in o))`, solution: 'prices = {"tea": 15, "coffee": 30, "samosa": 20}\norder = ["tea", "samosa", "juice", "tea"]\ntotal = 0\nfor item in order:\n    total += prices.get(item, 0)\nprint(total)' } },
    { exercise: { task: { en: 'Build a dictionary from the two lists with `zip` and print it.', hi: '`zip` se do lists se dictionary banao aur print karo.' }, starter: 'names = ["Asha", "Ravi", "Meera"]\nscores = [91, 78, 85]\n',
      test: c`for n, s in [(["Asha", "Ravi", "Meera"], [91, 78, 85]), ([], [])]:
    assert rerun(names=n, scores=s) == str(dict(zip(n, s)))`, solution: 'names = ["Asha", "Ravi", "Meera"]\nscores = [91, 78, 85]\nprint(dict(zip(names, scores)))' } },
    { exercise: { task: { en: 'Build `{n: n³}` for n = 1..`k` with a dict comprehension and print it.', hi: 'Dict comprehension se n = 1..`k` ke liye `{n: n³}` banao aur print karo.' }, starter: 'k = 5\n',
      test: c`for v in [5, 1, 0]:
    assert rerun(k=v) == str({n: n ** 3 for n in range(1, v + 1)})`, solution: 'k = 5\nprint({n: n ** 3 for n in range(1, k + 1)})' } },
    { exercise: { task: { en: 'Make a new dictionary with only the students who scored 80 or more (dict comprehension with `if`) and print it.', hi: 'Sirf 80 ya zyada wale students ki nayi dictionary banao (`if` wala dict comprehension) aur print karo.' }, starter: 'scores = {"Asha": 91, "Ravi": 78, "Meera": 85, "Om": 60}\n',
      test: c`for d in [{"Asha": 91, "Ravi": 78, "Meera": 85, "Om": 60}, {"x": 1}]:
    assert rerun(scores=d) == str({k: v for k, v in d.items() if v >= 80})`, solution: 'scores = {"Asha": 91, "Ravi": 78, "Meera": 85, "Om": 60}\nprint({name: s for name, s in scores.items() if s >= 80})' } },
    { exercise: { task: { en: 'Increase every price in `prices` by 10% (round to 2 decimals) by looping over the keys and assigning, then print the dictionary.', hi: 'Keys par loop karke aur assign karke `prices` ka har daam 10% badhao (2 decimal round), phir dictionary print karo.' }, starter: 'prices = {"tea": 15, "coffee": 30, "samosa": 20}\n',
      test: c`for d in [{"tea": 15, "coffee": 30, "samosa": 20}, {"x": 9.99}]:
    assert rerun(prices=d) == str({k: round(v * 1.1, 2) for k, v in d.items()})`, solution: 'prices = {"tea": 15, "coffee": 30, "samosa": 20}\nfor item in prices:\n    prices[item] = round(prices[item] * 1.1, 2)\nprint(prices)' } },
    { exercise: { task: { en: 'Print the grade of each student (`A` for 90+, `B` for 75–89, `C` otherwise) as `Asha: A`, one per line.', hi: 'Har student ka grade (90+ par `A`, 75–89 par `B`, warna `C`) `Asha: A` ki tarah, har line mein ek, print karo.' }, starter: 'scores = {"Asha": 91, "Ravi": 78, "Meera": 85, "Om": 60}\n',
      test: c`for d in [{"Asha": 91, "Ravi": 78, "Meera": 85, "Om": 60}, {"x": 90, "y": 75, "z": 74}]:
    g = lambda s: "A" if s >= 90 else "B" if s >= 75 else "C"
    assert rerun(scores=d) == "\n".join(f"{k}: {g(v)}" for k, v in d.items())`, solution: 'scores = {"Asha": 91, "Ravi": 78, "Meera": 85, "Om": 60}\nfor name, s in scores.items():\n    if s >= 90:\n        grade = "A"\n    elif s >= 75:\n        grade = "B"\n    else:\n        grade = "C"\n    print(f"{name}: {grade}")' } },
    { exercise: { task: { en: 'Translate each English word in `sentence` to Hindi using `en_hi`; keep words that are not in the dictionary unchanged. Print the translated sentence.', hi: '`en_hi` se `sentence` ke har English shabd ko Hindi mein badlo; jo shabd dictionary mein nahi unhe waisa hi rakho. Badla hua sentence print karo.' }, starter: 'en_hi = {"i": "main", "love": "pyaar karta hoon", "water": "paani", "python": "Python"}\nsentence = "I love python and water"\n',
      test: c`d = {"i": "main", "love": "pyaar karta hoon", "water": "paani", "python": "Python"}
for s in ["I love python and water", "hello"]:
    assert rerun(sentence=s) == " ".join(d.get(w.lower(), w) for w in s.split())`, solution: 'en_hi = {"i": "main", "love": "pyaar karta hoon", "water": "paani", "python": "Python"}\nsentence = "I love python and water"\nwords = []\nfor w in sentence.split():\n    words.append(en_hi.get(w.lower(), w))\nprint(" ".join(words))' } },
    { exercise: { task: { en: 'Read `name:mark` pairs from one line of input separated by commas (e.g. `Asha:91,Ravi:78`), build a dictionary with int marks, and print it.', hi: 'Input ki ek line se commas se alag `name:mark` jodiyaan padho (jaise `Asha:91,Ravi:78`), int marks ki dictionary banao, aur print karo.' }, starter: '', stdin: 'Asha:91,Ravi:78,Meera:85',
      test: c`for line in ["Asha:91,Ravi:78,Meera:85", "X:0"]:
    d = {}
    for part in line.split(","):
        k, v = part.split(":")
        d[k] = int(v)
    assert rerun(_input=[line]) == str(d)`, solution: 'marks = {}\nfor part in input().split(","):\n    name, mark = part.split(":")\n    marks[name] = int(mark)\nprint(marks)' } },
    { exercise: { task: { en: 'Print `True` if the two dictionaries have the same pairs (order does not matter), and on the next line the sorted list of keys that are in `a` but not in `b`.', hi: 'Agar do dictionaries ki jodiyaan same hain (kram maayne nahi) to `True`, aur agli line mein `a` mein par `b` mein nahi wali keys ki sorted list print karo.' }, starter: 'a = {"x": 1, "y": 2, "z": 3}\nb = {"y": 2, "x": 1}\n',
      test: c`for a, b in [({"x": 1, "y": 2, "z": 3}, {"y": 2, "x": 1}), ({"p": 1}, {"p": 1})]:
    assert rerun(a=a, b=b) == f"{a == b}\n{sorted(set(a) - set(b))}"`, solution: 'a = {"x": 1, "y": 2, "z": 3}\nb = {"y": 2, "x": 1}\nprint(a == b)\nprint(sorted(set(a) - set(b)))' } },
  ],
};
