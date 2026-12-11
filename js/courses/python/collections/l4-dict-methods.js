// Python › Tuples, sets and dictionaries › 4. Every dictionary method and sorting dicts. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'dict-methods',
  title: { en: 'Dictionary methods: update, pop, setdefault, fromkeys, sorting', hi: 'Dictionary methods: update, pop, setdefault, fromkeys, sorting' },
  blocks: [
    { en: `Here is every dictionary method in one place:

| Method | What it does | Returns |
|---|---|---|
| \`d.get(k, default=None)\` | value for k, or the default | value |
| \`d.setdefault(k, default)\` | value for k; if k is missing, **inserts** k: default first | value |
| \`d.update(other)\` | adds/overwrites pairs from another dict (or pairs, or keywords) | \`None\` |
| \`d.pop(k)\` / \`d.pop(k, default)\` | removes k and returns its value (KeyError if missing and no default) | value |
| \`d.popitem()\` | removes and returns the **last inserted** pair | (key, value) |
| \`d.keys()\`, \`d.values()\`, \`d.items()\` | live **views** of the keys / values / pairs | view |
| \`d.copy()\` | shallow copy | new dict |
| \`d.clear()\` | removes everything | \`None\` |
| \`dict.fromkeys(keys, value=None)\` | new dict with every key set to the same value | new dict |
| \`a \\| b\`, \`a \\|= b\` (Python 3.9+) | merge; values from b win | new dict / in place |

Dictionaries have **no** \`sort()\` method; to show them in order use \`sorted(d)\` (keys), \`sorted(d.items())\` or \`sorted(d.items(), key=...)\` and rebuild a dict if you need one.`,
      hi: `Har dictionary method ek jagah:

| Method | Kya karta hai | Lautata hai |
|---|---|---|
| \`d.get(k, default=None)\` | k ki value, ya default | value |
| \`d.setdefault(k, default)\` | k ki value; k na ho to pehle k: default **daal deta** hai | value |
| \`d.update(other)\` | doosre dict (ya jodiyon, ya keywords) se jodiyaan jodta/badalta hai | \`None\` |
| \`d.pop(k)\` / \`d.pop(k, default)\` | k hata kar uski value lautata hai (missing aur default na ho to KeyError) | value |
| \`d.popitem()\` | **aakhri daali** jodi hata kar lautata hai | (key, value) |
| \`d.keys()\`, \`d.values()\`, \`d.items()\` | keys / values / jodiyon ke live **views** | view |
| \`d.copy()\` | shallow copy | naya dict |
| \`d.clear()\` | sab hatata hai | \`None\` |
| \`dict.fromkeys(keys, value=None)\` | naya dict jisme har key ki ek hi value | naya dict |
| \`a \\| b\`, \`a \\|= b\` (Python 3.9+) | merge; b ki values jeetti hain | naya dict / jagah par |

Dictionaries ka \`sort()\` method **nahi** hai; kram mein dikhane ke liye \`sorted(d)\` (keys), \`sorted(d.items())\` ya \`sorted(d.items(), key=...)\` use karo aur zaroorat ho to dict dobara banao.` },

    { h: { en: 'update, merge and fromkeys', hi: 'update, merge aur fromkeys' } },
    { title: { en: 'Combining settings', hi: 'Settings milaana' },
      code: c`defaults = {"theme": "light", "font": 14, "lang": "en"}
user = {"theme": "dark", "lang": "hi"}

settings = defaults.copy()
settings.update(user)
print(settings)

print(defaults | user)
print(user | defaults)

settings.update(font=16, sound=False)
print(settings)

subjects = ["Maths", "Science", "English"]
print(dict.fromkeys(subjects, 0))
print(list(dict.fromkeys([3, 1, 3, 2, 1])))` },
    { how: { en: `- **Lines 4–6** start from a **copy** of the defaults (so they stay unchanged), then let the user's choices overwrite → theme dark, font 14, lang hi.
- **Lines 8–9** the \`|\` operator merges into a new dict; on a clash the **right** side wins, so the order matters.
- **Line 11** \`update\` also takes keyword arguments; "sound" is new, so it's added.
- **Line 15** every subject starts at 0: {'Maths': 0, 'Science': 0, 'English': 0}.
- **Line 16** a neat trick: remove duplicates while **keeping the order** → [3, 1, 2].`,
      hi: `- **Line 4–6** defaults ki **copy** se shuru (taaki wo na badlein), phir user ki pasand se overwrite → theme dark, font 14, lang hi.
- **Line 8–9** \`|\` operator naye dict mein merge karta hai; takraav par **right** side jeetti hai, isliye kram maayne rakhta hai.
- **Line 11** \`update\` keyword arguments bhi leta hai; "sound" naya hai, isliye juda.
- **Line 15** har subject 0 se shuru: {'Maths': 0, 'Science': 0, 'English': 0}.
- **Line 16** saaf trick: **kram rakhte hue** duplicates hatao → [3, 1, 2].` } },
    { warn: { en: `\`dict.fromkeys(keys, [])\` gives **every** key the **same** list object, so appending to one appends to all. For a separate list per key use a comprehension: \`{k: [] for k in keys}\`.`,
      hi: `\`dict.fromkeys(keys, [])\` **har** key ko **ek hi** list object deta hai, isliye ek mein append sab mein append hota hai. Har key ki alag list ke liye comprehension: \`{k: [] for k in keys}\`.` } },

    { h: { en: 'pop, popitem, clear', hi: 'pop, popitem, clear' } },
    { title: { en: 'Removing pairs and getting the value back', hi: 'Jodiyaan hatana aur value wapas paana' },
      code: c`cart = {"pen": 10, "book": 120, "bag": 700}
price = cart.pop("book")
print(price, cart)

print(cart.pop("laptop", "not in cart"))

last = cart.popitem()
print(last, cart)

cart.clear()
print(cart, len(cart))` },
    { how: { en: `- **Line 2** pop removes "book" **and** gives back 120 (useful for "remove and use").
- **Line 5** with a default, popping a missing key returns the default instead of raising KeyError.
- **Line 7** popitem removes the most recently added pair → ('bag', 700); handy for treating a dict like a stack.
- **Line 10** clear empties it → {} 0.`,
      hi: `- **Line 2** pop "book" hatata hai **aur** 120 wapas deta hai ("hatao aur use karo" ke liye kaam ka).
- **Line 5** default ke saath missing key ka pop KeyError ki jagah default lautata hai.
- **Line 7** popitem sabse naye jodi hatata hai → ('bag', 700); dict ko stack ki tarah use karne ke liye.
- **Line 10** clear khaali kar deta hai → {} 0.` } },

    { h: { en: 'setdefault and views', hi: 'setdefault aur views' } },
    { en: `\`d.setdefault(k, default)\` = "give me d[k]; if it doesn't exist yet, create it with this default first". It's perfect for **grouping**: \`groups.setdefault(key, []).append(item)\`.

\`keys()\`, \`values()\` and \`items()\` return **views**: they always reflect the current dict (no copy is made). Wrap them in \`list()\` if you need a list. Key views behave like sets: \`d1.keys() & d2.keys()\` gives the common keys.`,
      hi: `\`d.setdefault(k, default)\` = "mujhe d[k] do; agar abhi nahi hai to pehle is default ke saath bana do". **Grouping** ke liye perfect: \`groups.setdefault(key, []).append(item)\`.

\`keys()\`, \`values()\` aur \`items()\` **views** lautate hain: ye hamesha current dict dikhate hain (copy nahi banti). List chahiye to \`list()\` mein lapeto. Key views sets jaise chalte hain: \`d1.keys() & d2.keys()\` saajhi keys deta hai.` },
    { title: { en: 'Grouping words by first letter', hi: 'Pehle letter se shabd group karna' },
      code: c`words = ["apple", "avocado", "banana", "blueberry", "cherry"]
groups = {}
for w in words:
    groups.setdefault(w[0], []).append(w)
print(groups)

stock = {"pen": 50, "book": 0}
print(stock.setdefault("pen", 100), stock.setdefault("bag", 25), stock)

keys = stock.keys()
stock["ink"] = 5
print(list(keys), list(stock.values()))
print({"a": 1, "b": 2}.keys() & {"b": 3, "c": 4}.keys())` },
    { how: { en: `- **Line 4** for "apple": "a" isn't a key yet, so setdefault creates \`"a": []\` and returns that list; then append adds the word. Next time "a" exists and the same list is returned → {'a': [...2 words], 'b': [...], 'c': [...]}.
- **Line 8** "pen" exists → 50 (unchanged). "bag" is missing → inserted with 25.
- **Lines 10–12** the view \`keys\` was made **before** adding "ink" but still shows it.
- **Line 13** common keys of two dicts → {'b'}.`,
      hi: `- **Line 4** "apple" ke liye: "a" abhi key nahi, isliye setdefault \`"a": []\` banata hai aur wo list lautata hai; phir append shabd jodta hai. Agli baar "a" hai aur wahi list milti hai → {'a': [...2 shabd], 'b': [...], 'c': [...]}.
- **Line 8** "pen" hai → 50 (nahi badla). "bag" nahi → 25 ke saath juda.
- **Line 10–12** view \`keys\` "ink" jodne se **pehle** bana tha par phir bhi use dikhata hai.
- **Line 13** do dicts ki saajhi keys → {'b'}.` } },

    { h: { en: 'Sorting a dictionary', hi: 'Dictionary sort karna' } },
    { title: { en: 'By key, by value, top-k', hi: 'Key se, value se, top-k' },
      code: c`sales = {"Pune": 340, "Delhi": 910, "Agra": 120, "Mumbai": 910, "Goa": 560}

print(sorted(sales))
for city, amount in sorted(sales.items()):
    print(city, amount)

by_value = sorted(sales.items(), key=lambda kv: kv[1], reverse=True)
print(by_value[:3])
print(dict(by_value))

ranked = sorted(sales, key=sales.get, reverse=True)
print(ranked)` },
    { how: { en: `- **Line 3** \`sorted(d)\` sorts the **keys** → ['Agra', 'Delhi', 'Goa', 'Mumbai', 'Pune'].
- **Lines 4–5** \`sorted(d.items())\` sorts pairs by key, so you can print them in order.
- **Line 7** sort the pairs by **value** (item 1 of each pair), highest first; equal values keep their original order (Delhi before Mumbai).
- **Line 8** top 3 cities. **Line 9** \`dict()\` turns the sorted pairs back into a dict that keeps that order.
- **Line 11** only the keys, ordered by their values.`,
      hi: `- **Line 3** \`sorted(d)\` **keys** sort karta hai → ['Agra', 'Delhi', 'Goa', 'Mumbai', 'Pune'].
- **Line 4–5** \`sorted(d.items())\` jodiyon ko key se sort karta hai, taaki kram mein print kar sako.
- **Line 7** jodiyon ko **value** (har jodi ka item 1) se sort, sabse badi pehle; barabar values apna original kram rakhti hain (Delhi, Mumbai se pehle).
- **Line 8** top 3 shehar. **Line 9** \`dict()\` sorted jodiyon ko wapas dict banata hai jo wo kram rakhta hai.
- **Line 11** sirf keys, unki values ke kram mein.` } },
    { tip: { en: `Invert a dictionary (value → key) with \`{v: k for k, v in d.items()}\`, but only when values are unique; otherwise later keys overwrite earlier ones. To keep all keys per value, group them with \`setdefault(v, []).append(k)\`.`,
      hi: `Dictionary ulti (value → key) \`{v: k for k, v in d.items()}\` se karo, par sirf jab values unique hon; warna baad wali keys pehle wali ko overwrite karti hain. Har value ki saari keys rakhne ke liye \`setdefault(v, []).append(k)\` se group karo.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = {"x": 1, "y": 2}\na.update({"y": 9, "z": 3})\nprint(a)', answer: "{'x': 1, 'y': 9, 'z': 3}", out: true, why: { en: 'y overwritten, z added.', hi: 'y badla, z juda.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print({"a": 1} | {"a": 2, "b": 3})', answer: "{'a': 2, 'b': 3}", out: true, why: { en: 'The right side wins.', hi: 'Right side jeetti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"a": 1, "b": 2}\nv = d.pop("a")\nprint(v, d)', answer: "1 {'b': 2}", out: true, why: { en: 'pop returns the removed value.', hi: 'pop hatayi value lautata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {}\nd.setdefault("k", []).append(1)\nd.setdefault("k", []).append(2)\nprint(d)', answer: "{'k': [1, 2]}", out: true, why: { en: 'The list is created once and reused.', hi: 'List ek baar bani aur dobara use hui.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(dict.fromkeys("ab", 0))', answer: "{'a': 0, 'b': 0}", out: true, why: { en: 'Every key gets the same value.', hi: 'Har key ko same value.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"b": 2, "a": 3, "c": 1}\nprint(sorted(d, key=d.get))', answer: "['c', 'b', 'a']", out: true, why: { en: 'Keys ordered by their values 1, 2, 3.', hi: 'Keys unki values 1, 2, 3 ke kram mein.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"x": 1, "y": 2}\nprint(d.popitem())', answer: "('y', 2)", out: true, why: { en: 'The last inserted pair.', hi: 'Aakhri daali jodi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print({v: k for k, v in {"a": 1, "b": 2}.items()})', answer: "{1: 'a', 2: 'b'}", out: true, why: { en: 'An inverted dictionary.', hi: 'Ulti dictionary.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Start from a **copy** of `defaults`, apply `user` on top with `update`, and print the result and then `defaults` (unchanged).', hi: '`defaults` ki **copy** se shuru karo, upar se `update` se `user` lagao, aur result aur phir `defaults` (bina badle) print karo.' }, starter: 'defaults = {"theme": "light", "font": 14, "lang": "en"}\nuser = {"theme": "dark", "lang": "hi"}\n',
      test: c`for d, u in [({"theme": "light", "font": 14, "lang": "en"}, {"theme": "dark", "lang": "hi"}), ({"a": 1}, {})]:
    s = d.copy()
    s.update(u)
    assert rerun(defaults=d, user=u) == f"{s}\n{d}"`, solution: 'defaults = {"theme": "light", "font": 14, "lang": "en"}\nuser = {"theme": "dark", "lang": "hi"}\nsettings = defaults.copy()\nsettings.update(user)\nprint(settings)\nprint(defaults)' } },
    { exercise: { task: { en: 'Merge `a` and `b` with the `|` operator so that **a\'s** values win on clashes, and print the result.', hi: '`|` operator se `a` aur `b` aise milao ki takraav par **a ki** values jeetein, aur result print karo.' }, starter: 'a = {"x": 1, "y": 2}\nb = {"y": 20, "z": 30}\n',
      test: c`for a, b in [({"x": 1, "y": 2}, {"y": 20, "z": 30}), ({"k": 0}, {"k": 9})]:
    assert rerun(a=a, b=b) == str(b | a)`, solution: 'a = {"x": 1, "y": 2}\nb = {"y": 20, "z": 30}\nprint(b | a)' } },
    { exercise: { task: { en: 'Create a dictionary with every subject in `subjects` set to 0 using `fromkeys`, then add 5 to `"Maths"` and print it.', hi: '`fromkeys` se `subjects` ke har subject ko 0 wali dictionary banao, phir `"Maths"` mein 5 jodo aur print karo.' }, starter: 'subjects = ["Maths", "Science", "English"]\n',
      test: c`for v in [["Maths", "Science", "English"], ["Maths"]]:
    d = dict.fromkeys(v, 0)
    d["Maths"] += 5
    assert rerun(subjects=v) == str(d)`, solution: 'subjects = ["Maths", "Science", "English"]\nscores = dict.fromkeys(subjects, 0)\nscores["Maths"] += 5\nprint(scores)' } },
    { exercise: { task: { en: 'Remove duplicates from `emails` while keeping the original order, using `dict.fromkeys`, and print the list.', hi: '`dict.fromkeys` se `emails` ke duplicates original kram rakhte hue hatao, aur list print karo.' }, starter: 'emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com", "b@x.com"]\n',
      test: c`for v in [["a@x.com", "b@x.com", "a@x.com", "c@x.com", "b@x.com"], ["z"], []]:
    assert rerun(emails=v) == str(list(dict.fromkeys(v)))`, solution: 'emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com", "b@x.com"]\nprint(list(dict.fromkeys(emails)))' } },
    { exercise: { task: { en: 'Remove `item` from `cart` with `pop` and print `Removed ITEM costing PRICE`; if it is not in the cart, print `ITEM not in cart` (use a default in `pop`).', hi: '`pop` se `cart` se `item` hatao aur `Removed ITEM costing PRICE` print karo; cart mein na ho to `ITEM not in cart` (`pop` mein default use karo).' }, starter: 'cart = {"pen": 10, "book": 120, "bag": 700}\nitem = "book"\n',
      test: c`for it in ["book", "laptop", "pen"]:
    c0 = {"pen": 10, "book": 120, "bag": 700}
    want = f"Removed {it} costing {c0[it]}" if it in c0 else f"{it} not in cart"
    assert rerun(item=it) == want`, solution: 'cart = {"pen": 10, "book": 120, "bag": 700}\nitem = "book"\nprice = cart.pop(item, None)\nif price is None:\n    print(item, "not in cart")\nelse:\n    print("Removed", item, "costing", price)' } },
    { exercise: { task: { en: 'Group the `words` by their length with `setdefault` and print the dictionary.', hi: '`setdefault` se `words` ko unki lambai se group karo aur dictionary print karo.' }, starter: 'words = ["hi", "cat", "to", "dog", "mango", "be"]\n',
      test: c`for v in [["hi", "cat", "to", "dog", "mango", "be"], ["a"]]:
    g = {}
    for w in v:
        g.setdefault(len(w), []).append(w)
    assert rerun(words=v) == str(g)`, solution: 'words = ["hi", "cat", "to", "dog", "mango", "be"]\ngroups = {}\nfor w in words:\n    groups.setdefault(len(w), []).append(w)\nprint(groups)' } },
    { exercise: { task: { en: 'Group students by city: `records` is a list of `(name, city)`. Build `city → [names]` with `setdefault` and print it.', hi: 'Students ko shehar se group karo: `records` `(name, city)` ki list hai. `setdefault` se `city → [names]` banao aur print karo.' }, starter: 'records = [("Asha", "Delhi"), ("Ravi", "Pune"), ("Meera", "Delhi"), ("Om", "Goa")]\n',
      test: c`for v in [[("Asha", "Delhi"), ("Ravi", "Pune"), ("Meera", "Delhi"), ("Om", "Goa")], [("X", "Y")]]:
    g = {}
    for n, cty in v:
        g.setdefault(cty, []).append(n)
    assert rerun(records=v) == str(g)`, solution: 'records = [("Asha", "Delhi"), ("Ravi", "Pune"), ("Meera", "Delhi"), ("Om", "Goa")]\nby_city = {}\nfor name, city in records:\n    by_city.setdefault(city, []).append(name)\nprint(by_city)' } },
    { exercise: { task: { en: 'Print the items of `sales` sorted by city name, as `City: amount`, one per line.', hi: '`sales` ke items shehar ke naam se sort karke `City: amount` ki tarah, har line mein ek, print karo.' }, starter: 'sales = {"Pune": 340, "Delhi": 910, "Agra": 120}\n',
      test: c`for d in [{"Pune": 340, "Delhi": 910, "Agra": 120}, {"b": 1, "a": 2}]:
    assert rerun(sales=d) == "\n".join(f"{k}: {v}" for k, v in sorted(d.items()))`, solution: 'sales = {"Pune": 340, "Delhi": 910, "Agra": 120}\nfor city, amount in sorted(sales.items()):\n    print(f"{city}: {amount}")' } },
    { exercise: { task: { en: 'Print the top `k` cities by sales (highest first) as a list of names.', hi: 'Sales ke hisaab se top `k` shehar (sabse zyada pehle) naamon ki list ki tarah print karo.' }, starter: 'sales = {"Pune": 340, "Delhi": 910, "Agra": 120, "Goa": 560}\nk = 2\n',
      test: c`for d, k in [({"Pune": 340, "Delhi": 910, "Agra": 120, "Goa": 560}, 2), ({"a": 1}, 1), ({"x": 5, "y": 7, "z": 6}, 3)]:
    assert rerun(sales=d, k=k) == str(sorted(d, key=d.get, reverse=True)[:k])`, solution: 'sales = {"Pune": 340, "Delhi": 910, "Agra": 120, "Goa": 560}\nk = 2\nprint(sorted(sales, key=sales.get, reverse=True)[:k])' } },
    { exercise: { task: { en: 'Build a new dictionary of `scores` sorted by value from lowest to highest and print it.', hi: '`scores` ki value ke hisaab se kam se zyada sorted nayi dictionary banao aur print karo.' }, starter: 'scores = {"Asha": 91, "Ravi": 78, "Meera": 85}\n',
      test: c`for d in [{"Asha": 91, "Ravi": 78, "Meera": 85}, {"x": 2, "y": 1}]:
    assert rerun(scores=d) == str(dict(sorted(d.items(), key=lambda kv: kv[1])))`, solution: 'scores = {"Asha": 91, "Ravi": 78, "Meera": 85}\nprint(dict(sorted(scores.items(), key=lambda kv: kv[1])))' } },
    { exercise: { task: { en: 'Invert the `code_to_state` dictionary (state → code) with a dict comprehension and print it.', hi: 'Dict comprehension se `code_to_state` dictionary ulti karo (state → code) aur print karo.' }, starter: 'code_to_state = {"UP": "Uttar Pradesh", "MH": "Maharashtra", "DL": "Delhi"}\n',
      test: c`for d in [{"UP": "Uttar Pradesh", "MH": "Maharashtra", "DL": "Delhi"}, {"a": "b"}]:
    assert rerun(code_to_state=d) == str({v: k for k, v in d.items()})`, solution: 'code_to_state = {"UP": "Uttar Pradesh", "MH": "Maharashtra", "DL": "Delhi"}\nprint({state: code for code, state in code_to_state.items()})' } },
    { exercise: { task: { en: 'Print the sorted list of keys that `a` and `b` have in common, using key views.', hi: 'Key views se `a` aur `b` ki saajhi keys ki sorted list print karo.' }, starter: 'a = {"x": 1, "y": 2, "z": 3}\nb = {"z": 9, "x": 0, "w": 5}\n',
      test: c`for a, b in [({"x": 1, "y": 2, "z": 3}, {"z": 9, "x": 0, "w": 5}), ({"p": 1}, {"q": 2})]:
    assert rerun(a=a, b=b) == str(sorted(a.keys() & b.keys()))`, solution: 'a = {"x": 1, "y": 2, "z": 3}\nb = {"z": 9, "x": 0, "w": 5}\nprint(sorted(a.keys() & b.keys()))' } },
    { exercise: { task: { en: 'Inventory: apply each `(item, change)` in `moves` to `stock` (missing items start at 0, use `get`), then print the final stock, leaving out items whose count is 0.', hi: 'Inventory: `moves` ke har `(item, change)` ko `stock` par lagao (missing items 0 se shuru, `get` use karo), phir 0 wale items chhod kar final stock print karo.' }, starter: 'stock = {"pen": 10, "book": 3}\nmoves = [("pen", -4), ("ink", 5), ("book", -3), ("pen", 2)]\n',
      test: c`for st, mv in [({"pen": 10, "book": 3}, [("pen", -4), ("ink", 5), ("book", -3), ("pen", 2)]), ({}, [("a", 1)])]:
    s = dict(st)
    for it, ch in mv:
        s[it] = s.get(it, 0) + ch
    assert rerun(stock=st, moves=mv) == str({k: v for k, v in s.items() if v != 0})`, solution: 'stock = {"pen": 10, "book": 3}\nmoves = [("pen", -4), ("ink", 5), ("book", -3), ("pen", 2)]\nfor item, change in moves:\n    stock[item] = stock.get(item, 0) + change\nprint({k: v for k, v in stock.items() if v != 0})' } },
    { exercise: { task: { en: 'Keep removing the last inserted pair of `tasks` with `popitem` and print `Doing TASK (PRIORITY)` until it is empty.', hi: '`popitem` se `tasks` ki aakhri daali jodi hatate raho aur khaali hone tak `Doing TASK (PRIORITY)` print karo.' }, starter: 'tasks = {"email": 2, "report": 1, "call": 3}\n',
      test: c`for d in [{"email": 2, "report": 1, "call": 3}, {}]:
    assert rerun(tasks=d) == "\n".join(f"Doing {k} ({v})" for k, v in reversed(list(d.items())))`, solution: 'tasks = {"email": 2, "report": 1, "call": 3}\nwhile tasks:\n    task, priority = tasks.popitem()\n    print(f"Doing {task} ({priority})")' } },
    { exercise: { task: { en: 'Make a separate empty list for each key in `days` (avoid the shared-list trap), add `"gym"` to `"Mon"` only, and print the dictionary.', hi: '`days` ki har key ke liye alag khaali list banao (shared-list jaal se bacho), sirf `"Mon"` mein `"gym"` jodo, aur dictionary print karo.' }, starter: 'days = ["Mon", "Tue", "Wed"]\nplan = dict.fromkeys(days, [])\nplan["Mon"].append("gym")\nprint(plan)\n',
      test: c`assert rerun() == "{'Mon': ['gym'], 'Tue': [], 'Wed': []}", "Use {d: [] for d in days} so every day gets its own list"`, solution: 'days = ["Mon", "Tue", "Wed"]\nplan = {d: [] for d in days}\nplan["Mon"].append("gym")\nprint(plan)' } },
  ],
};
