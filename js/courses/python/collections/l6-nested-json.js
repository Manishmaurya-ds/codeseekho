// Python › Tuples, sets and dictionaries › 6. Nested data and JSON. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'nested-data',
  title: { en: 'Nested data and JSON: lists of dicts, dicts of lists', hi: 'Nested data aur JSON: dicts ki lists, lists ke dicts' },
  blocks: [
    { en: `Real data is rarely a flat list. A student has a name, several marks and an address; a shop has many products, each with a price and stock. In Python such data is built by **nesting**: lists inside dicts, dicts inside lists, any depth.

The two most common shapes:
- **A list of dicts** = a table: each dict is one row (record), the keys are the column names. \`[{"name": "Asha", "marks": 91}, {"name": "Ravi", "marks": 78}]\`. pandas can turn this straight into a DataFrame.
- **A dict of lists / dicts** = data grouped by a key: \`{"Delhi": [..], "Pune": [..]}\`.

**JSON** (JavaScript Object Notation) is the text format the whole web uses to send such data: every API (weather, payments, maps, AI models) returns JSON. It looks almost exactly like Python dicts and lists. The \`json\` module converts between the two: \`json.loads(text)\` → Python data, \`json.dumps(data)\` → JSON text.`,
      hi: `Asli data shayad hi kabhi seedhi list hota hai. Student ka naam, kai marks aur pata hota hai; dukaan mein kai products, har ek ka daam aur stock. Python mein aisa data **nesting** se banta hai: dicts ke andar lists, lists ke andar dicts, kitni bhi gehraai.

Do sabse aam shaklein:
- **Dicts ki list** = table: har dict ek row (record), keys column naam. \`[{"name": "Asha", "marks": 91}, {"name": "Ravi", "marks": 78}]\`. pandas ise seedha DataFrame bana sakta hai.
- **Lists / dicts ka dict** = key se grouped data: \`{"Delhi": [..], "Pune": [..]}\`.

**JSON** (JavaScript Object Notation) wo text format hai jisse poora web aisa data bhejta hai: har API (weather, payments, maps, AI models) JSON lautata hai. Ye lagbhag bilkul Python dicts aur lists jaisa dikhta hai. \`json\` module dono ke beech badalta hai: \`json.loads(text)\` → Python data, \`json.dumps(data)\` → JSON text.` },

    { h: { en: 'Reading deep values', hi: 'Gehri values padhna' } },
    { title: { en: 'Following the path step by step', hi: 'Raasta kadam-dar-kadam' },
      code: c`student = {
    "name": "Asha",
    "marks": {"Maths": 91, "Science": 84},
    "hobbies": ["chess", "music"],
    "address": {"city": "Varanasi", "pin": "221005"},
}
print(student["marks"]["Maths"])
print(student["hobbies"][-1])
print(student["address"]["city"].upper())

student["marks"]["English"] = 77
student["hobbies"].append("coding")
print(student["marks"], student["hobbies"])

print(student.get("phone", {}).get("mobile", "not given"))` },
    { how: { en: `- **Line 7** read left to right: the "marks" value (a dict), then its "Maths" key → 91.
- **Line 8** the "hobbies" list, last item → music.
- **Line 9** a nested dict, then a string method → VARANASI.
- **Lines 11–12** change inner objects in place: add a subject, append a hobby.
- **Line 15** safe deep access: if "phone" is missing, \`get\` gives an empty dict, whose \`get\` then gives the default → not given.`,
      hi: `- **Line 7** baayein se daayein padho: "marks" ki value (ek dict), phir uski "Maths" key → 91.
- **Line 8** "hobbies" list, aakhri item → music.
- **Line 9** nested dict, phir string method → VARANASI.
- **Line 11–12** andar ke objects jagah par badlo: subject jodo, hobby append karo.
- **Line 15** surakshit gehri access: "phone" na ho to \`get\` khaali dict deta hai, jiska \`get\` phir default deta hai → not given.` } },

    { h: { en: 'Lists of dicts: working with records', hi: 'Dicts ki lists: records ke saath kaam' } },
    { title: { en: 'Filter, sort, aggregate', hi: 'Filter, sort, aggregate' },
      code: c`students = [
    {"name": "Asha", "city": "Delhi", "marks": 91},
    {"name": "Ravi", "city": "Pune", "marks": 78},
    {"name": "Meera", "city": "Delhi", "marks": 85},
    {"name": "Om", "city": "Goa", "marks": 62},
]
for s in students:
    print(f"{s['name']:<6} {s['city']:<6} {s['marks']}")

toppers = [s["name"] for s in students if s["marks"] >= 80]
print("80+:", toppers)

ranked = sorted(students, key=lambda s: s["marks"], reverse=True)
print("Rank 1:", ranked[0]["name"])

avg = sum(s["marks"] for s in students) / len(students)
print("Average:", avg)

by_city = {}
for s in students:
    by_city.setdefault(s["city"], []).append(s["name"])
print(by_city)` },
    { how: { en: `- **Lines 7–8** each record is a dict; print its fields as a table.
- **Line 10** filter rows (like SQL WHERE) → ['Asha', 'Meera'].
- **Line 13** sort rows by a field (like ORDER BY) → Rank 1: Asha.
- **Line 16** aggregate a column (like AVG) → 79.0.
- **Lines 19–21** group by a field (like GROUP BY) → {'Delhi': ['Asha', 'Meera'], 'Pune': ['Ravi'], 'Goa': ['Om']}.
These four operations are the heart of data analysis; pandas and SQL do the same at scale.`,
      hi: `- **Line 7–8** har record ek dict hai; uske fields table ki tarah print.
- **Line 10** rows filter (SQL WHERE jaisa) → ['Asha', 'Meera'].
- **Line 13** field se rows sort (ORDER BY jaisa) → Rank 1: Asha.
- **Line 16** column aggregate (AVG jaisa) → 79.0.
- **Line 19–21** field se group (GROUP BY jaisa) → {'Delhi': ['Asha', 'Meera'], 'Pune': ['Ravi'], 'Goa': ['Om']}.
Ye chaar operations data analysis ka dil hain; pandas aur SQL bade paimaane par yahi karte hain.` } },

    { h: { en: 'JSON: loads and dumps', hi: 'JSON: loads aur dumps' } },
    { en: `- \`json.loads(text)\` parses a JSON string into Python objects. (\`json.load(file)\` reads from a file.)
- \`json.dumps(obj)\` turns Python objects into a JSON string; \`indent=2\` pretty-prints it, \`sort_keys=True\` sorts the keys, \`ensure_ascii=False\` keeps Hindi text readable. (\`json.dump(obj, file)\` writes to a file.)

JSON vs Python: JSON uses \`true/false/null\` where Python uses \`True/False/None\`; JSON strings must use **double quotes**; JSON keys are always strings (a dict key 1 becomes "1"); tuples become lists.`,
      hi: `- \`json.loads(text)\` JSON string ko Python objects mein padhta hai. (\`json.load(file)\` file se padhta hai.)
- \`json.dumps(obj)\` Python objects ko JSON string banata hai; \`indent=2\` sundar print karta hai, \`sort_keys=True\` keys sort karta hai, \`ensure_ascii=False\` Hindi text padhne layak rakhta hai. (\`json.dump(obj, file)\` file mein likhta hai.)

JSON vs Python: JSON \`true/false/null\` use karta hai jahan Python \`True/False/None\`; JSON strings **double quotes** mein hi; JSON keys hamesha strings (dict key 1 "1" ban jaati hai); tuples lists ban jaate hain.` },
    { title: { en: 'Reading an API response', hi: 'API response padhna' },
      code: c`import json

response = '''
{
  "city": "Pune",
  "current": {"temp_c": 31.5, "humidity": 48, "raining": false},
  "forecast": [
    {"day": "Mon", "max": 33, "min": 22},
    {"day": "Tue", "max": 35, "min": 23},
    {"day": "Wed", "max": 30, "min": 21}
  ],
  "alert": null
}
'''
data = json.loads(response)
print(type(data), data["city"], data["current"]["temp_c"])
print(data["current"]["raining"], data["alert"])
hottest = max(data["forecast"], key=lambda d: d["max"])
print("Hottest day:", hottest["day"], hottest["max"])

summary = {"city": data["city"], "avg_max": sum(d["max"] for d in data["forecast"]) / 3}
print(json.dumps(summary))
print(json.dumps({"naam": "आशा", "ok": True, "x": None}, ensure_ascii=False))` },
    { how: { en: `- **Line 15** the JSON text becomes a normal dict.
- **Line 16** nested access works as usual → Pune 31.5.
- **Line 17** JSON false/null became Python False/None.
- **Line 18** the forecast is a list of dicts; \`max\` with a key finds the hottest → Tue 35.
- **Line 21** \`dumps\` turns a dict back into JSON text → {"city": "Pune", "avg_max": 32.666...}.
- **Line 22** Python True/None become JSON true/null; \`ensure_ascii=False\` keeps आशा readable.`,
      hi: `- **Line 15** JSON text normal dict ban gaya.
- **Line 16** nested access waise hi chalta hai → Pune 31.5.
- **Line 17** JSON false/null Python False/None ban gaye.
- **Line 18** forecast dicts ki list hai; key ke saath \`max\` sabse garam din dhoondhta hai → Tue 35.
- **Line 21** \`dumps\` dict ko wapas JSON text banata hai → {"city": "Pune", "avg_max": 32.666...}.
- **Line 22** Python True/None JSON true/null bante hain; \`ensure_ascii=False\` आशा padhne layak rakhta hai.` } },
    { title: { en: 'Pretty printing and round trips', hi: 'Sundar printing aur round trip' },
      code: c`import json

order = {"id": 101, "items": [("pen", 2), ("book", 1)], 7: "lucky"}
text = json.dumps(order, indent=2, sort_keys=False)
print(text)
back = json.loads(text)
print(back["items"], back["7"])` },
    { how: { en: `- **Line 4** \`indent=2\` puts each key on its own line, indented, much easier to read in logs.
- **Lines 6–7** after a round trip the tuples have become **lists** and the int key 7 has become the **string** "7": JSON has no tuples and only string keys.`,
      hi: `- **Line 4** \`indent=2\` har key ko alag line mein indent ke saath rakhta hai, logs mein padhna kahin aasaan.
- **Line 6–7** round trip ke baad tuples **lists** ban gaye aur int key 7 **string** "7" ban gayi: JSON mein tuples nahi aur sirf string keys.` } },
    { warn: { en: `Copying nested data: \`d.copy()\` copies only the outer dict; the inner lists/dicts are **shared**. To get a fully independent copy use \`import copy; copy.deepcopy(d)\`.`,
      hi: `Nested data copy karna: \`d.copy()\` sirf bahar ka dict copy karta hai; andar ki lists/dicts **share** hoti hain. Poori tarah alag copy ke liye \`import copy; copy.deepcopy(d)\` use karo.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"a": {"b": [10, 20, 30]}}\nprint(d["a"]["b"][1])', answer: '20', out: true, why: { en: 'dict → dict → list index 1.', hi: 'dict → dict → list index 1.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'rows = [{"n": "A", "m": 5}, {"n": "B", "m": 9}]\nprint(max(rows, key=lambda r: r["m"])["n"])', answer: 'B', out: true, why: { en: 'The row with the largest m.', hi: 'Sabse bade m wali row.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import json\nprint(json.loads(\'{"ok": true, "v": null}\'))', answer: "{'ok': True, 'v': None}", out: true, why: { en: 'JSON true/null become True/None.', hi: 'JSON true/null True/None bante hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import json\nprint(json.dumps({"a": (1, 2), 3: False}))', answer: '{"a": [1, 2], "3": false}', out: true, why: { en: 'Tuples become lists; keys become strings.', hi: 'Tuples lists; keys strings.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"x": {}}\nprint(d.get("y", {}).get("z", 0))', answer: '0', out: true, why: { en: 'Safe chained get.', hi: 'Surakshit chained get.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = {"k": [1]}\nb = a.copy()\nb["k"].append(2)\nprint(a)', answer: "{'k': [1, 2]}", out: true, why: { en: 'A shallow copy shares the inner list.', hi: 'Shallow copy andar ki list share karti hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'From `student`, print the Science mark, the second hobby, and the PIN code, one per line.', hi: '`student` se Science mark, doosri hobby aur PIN code, har line mein ek, print karo.' }, starter: 'student = {"name": "Asha", "marks": {"Maths": 91, "Science": 84}, "hobbies": ["chess", "music"], "address": {"city": "Varanasi", "pin": "221005"}}\n',
      test: c`assert rerun() == "84\nmusic\n221005"`, solution: 'student = {"name": "Asha", "marks": {"Maths": 91, "Science": 84}, "hobbies": ["chess", "music"], "address": {"city": "Varanasi", "pin": "221005"}}\nprint(student["marks"]["Science"])\nprint(student["hobbies"][1])\nprint(student["address"]["pin"])' } },
    { exercise: { task: { en: 'Add `"English": 77` to the student\'s marks and append `"coding"` to the hobbies, then print the total of all marks.', hi: 'Student ke marks mein `"English": 77` jodo aur hobbies mein `"coding"` append karo, phir saare marks ka total print karo.' }, starter: 'student = {"marks": {"Maths": 91, "Science": 84}, "hobbies": ["chess"]}\n',
      test: c`assert rerun() == str(91 + 84 + 77)
import linecache
src = "".join(linecache.getlines("main.py"))
assert "append" in src and "English" in src, "Add the subject and append the hobby"`, solution: 'student = {"marks": {"Maths": 91, "Science": 84}, "hobbies": ["chess"]}\nstudent["marks"]["English"] = 77\nstudent["hobbies"].append("coding")\nprint(sum(student["marks"].values()))' } },
    { exercise: { task: { en: 'Print the user\'s mobile number from `user`, or `not given` if any level is missing (use chained `get` with `{}` defaults).', hi: '`user` se user ka mobile number print karo, ya koi bhi level missing ho to `not given` (`{}` defaults ke saath chained `get`).' }, starter: 'user = {"name": "Ravi", "contact": {"email": "r@x.com", "mobile": "98765"}}\n',
      test: c`for u in [{"name": "Ravi", "contact": {"email": "r@x.com", "mobile": "98765"}}, {"name": "Om"}, {"contact": {"email": "e"}}]:
    assert rerun(user=u) == u.get("contact", {}).get("mobile", "not given")`, solution: 'user = {"name": "Ravi", "contact": {"email": "r@x.com", "mobile": "98765"}}\nprint(user.get("contact", {}).get("mobile", "not given"))' } },
    { exercise: { task: { en: 'Print each student in `students` as `Asha (Delhi): 91`, one per line.', hi: '`students` ke har student ko `Asha (Delhi): 91` ki tarah, har line mein ek, print karo.' }, starter: 'students = [{"name": "Asha", "city": "Delhi", "marks": 91}, {"name": "Ravi", "city": "Pune", "marks": 78}]\n',
      test: c`for v in [[{"name": "Asha", "city": "Delhi", "marks": 91}, {"name": "Ravi", "city": "Pune", "marks": 78}], []]:
    assert rerun(students=v) == "\n".join(f"{s['name']} ({s['city']}): {s['marks']}" for s in v)`, solution: 'students = [{"name": "Asha", "city": "Delhi", "marks": 91}, {"name": "Ravi", "city": "Pune", "marks": 78}]\nfor s in students:\n    print(f"{s[\'name\']} ({s[\'city\']}): {s[\'marks\']}")' } },
    { exercise: { task: { en: 'Print the names of students from `"Delhi"` with 80 or more marks, as a list.', hi: '`"Delhi"` ke 80 ya zyada marks wale students ke naam list ki tarah print karo.' }, starter: 'students = [{"name": "Asha", "city": "Delhi", "marks": 91}, {"name": "Ravi", "city": "Pune", "marks": 88}, {"name": "Meera", "city": "Delhi", "marks": 72}, {"name": "Kabir", "city": "Delhi", "marks": 80}]\n',
      test: c`assert rerun() == "['Asha', 'Kabir']"`, solution: 'students = [{"name": "Asha", "city": "Delhi", "marks": 91}, {"name": "Ravi", "city": "Pune", "marks": 88}, {"name": "Meera", "city": "Delhi", "marks": 72}, {"name": "Kabir", "city": "Delhi", "marks": 80}]\nprint([s["name"] for s in students if s["city"] == "Delhi" and s["marks"] >= 80])' } },
    { exercise: { task: { en: 'Sort `products` by price (cheapest first) and print the names as a list.', hi: '`products` ko price se sort karo (sabse sasta pehle) aur naam list ki tarah print karo.' }, starter: 'products = [{"name": "pen", "price": 10}, {"name": "bag", "price": 700}, {"name": "book", "price": 120}]\n',
      test: c`for v in [[{"name": "pen", "price": 10}, {"name": "bag", "price": 700}, {"name": "book", "price": 120}], [{"name": "x", "price": 1}]]:
    assert rerun(products=v) == str([p["name"] for p in sorted(v, key=lambda p: p["price"])])`, solution: 'products = [{"name": "pen", "price": 10}, {"name": "bag", "price": 700}, {"name": "book", "price": 120}]\nprint([p["name"] for p in sorted(products, key=lambda p: p["price"])])' } },
    { exercise: { task: { en: 'Print the total value of the stock: the sum of price × qty over all products.', hi: 'Stock ki kul value print karo: saare products ka price × qty ka jod.' }, starter: 'products = [{"name": "pen", "price": 10, "qty": 50}, {"name": "bag", "price": 700, "qty": 3}, {"name": "book", "price": 120, "qty": 10}]\n',
      test: c`for v in [[{"name": "pen", "price": 10, "qty": 50}, {"name": "bag", "price": 700, "qty": 3}, {"name": "book", "price": 120, "qty": 10}], []]:
    assert rerun(products=v) == str(sum(p["price"] * p["qty"] for p in v))`, solution: 'products = [{"name": "pen", "price": 10, "qty": 50}, {"name": "bag", "price": 700, "qty": 3}, {"name": "book", "price": 120, "qty": 10}]\nprint(sum(p["price"] * p["qty"] for p in products))' } },
    { exercise: { task: { en: 'Group `students` by city into a dict `city → average marks` (rounded to 1 decimal) and print it.', hi: '`students` ko shehar se group karke dict `city → average marks` (1 decimal round) banao aur print karo.' }, starter: 'students = [{"name": "Asha", "city": "Delhi", "marks": 91}, {"name": "Ravi", "city": "Pune", "marks": 78}, {"name": "Meera", "city": "Delhi", "marks": 85}]\n',
      test: c`for v in [[{"name": "Asha", "city": "Delhi", "marks": 91}, {"name": "Ravi", "city": "Pune", "marks": 78}, {"name": "Meera", "city": "Delhi", "marks": 85}]]:
    g = {}
    for s in v:
        g.setdefault(s["city"], []).append(s["marks"])
    assert rerun(students=v) == str({k: round(sum(m) / len(m), 1) for k, m in g.items()})`, solution: 'students = [{"name": "Asha", "city": "Delhi", "marks": 91}, {"name": "Ravi", "city": "Pune", "marks": 78}, {"name": "Meera", "city": "Delhi", "marks": 85}]\ngroups = {}\nfor s in students:\n    groups.setdefault(s["city"], []).append(s["marks"])\nprint({city: round(sum(m) / len(m), 1) for city, m in groups.items()})' } },
    { exercise: { task: { en: 'Turn the list of records into a "column" dictionary: `{"name": [...], "marks": [...]}` (the shape pandas likes), and print it.', hi: 'Records ki list ko "column" dictionary banao: `{"name": [...], "marks": [...]}` (pandas ko pasand shakl), aur print karo.' }, starter: 'rows = [{"name": "Asha", "marks": 91}, {"name": "Ravi", "marks": 78}, {"name": "Meera", "marks": 85}]\n',
      test: c`for v in [[{"name": "Asha", "marks": 91}, {"name": "Ravi", "marks": 78}, {"name": "Meera", "marks": 85}], [{"name": "x", "marks": 0}]]:
    assert rerun(rows=v) == str({k: [r[k] for r in v] for k in v[0]})`, solution: 'rows = [{"name": "Asha", "marks": 91}, {"name": "Ravi", "marks": 78}, {"name": "Meera", "marks": 85}]\ncolumns = {}\nfor row in rows:\n    for key, value in row.items():\n        columns.setdefault(key, []).append(value)\nprint(columns)' } },
    { exercise: { task: { en: 'Do the opposite: turn the column dictionary `cols` into a list of row dicts using `zip`, and print it.', hi: 'Ulta karo: `zip` se column dictionary `cols` ko row dicts ki list banao, aur print karo.' }, starter: 'cols = {"name": ["Asha", "Ravi"], "marks": [91, 78]}\n',
      test: c`for v in [{"name": ["Asha", "Ravi"], "marks": [91, 78]}, {"a": [1], "b": [2]}]:
    assert rerun(cols=v) == str([dict(zip(v.keys(), vals)) for vals in zip(*v.values())])`, solution: 'cols = {"name": ["Asha", "Ravi"], "marks": [91, 78]}\nrows = []\nfor values in zip(*cols.values()):\n    rows.append(dict(zip(cols.keys(), values)))\nprint(rows)' } },
    { exercise: { task: { en: 'Parse the JSON text `raw` with `json.loads` and print the city, the current temperature, and the highest `max` in the forecast, one per line.', hi: '`json.loads` se JSON text `raw` padho aur shehar, current temperature, aur forecast ka sabse bada `max`, har line mein ek, print karo.' }, starter: 'import json\nraw = \'{"city": "Pune", "current": {"temp_c": 31.5}, "forecast": [{"day": "Mon", "max": 33}, {"day": "Tue", "max": 35}]}\'\n',
      test: c`assert rerun() == "Pune\n31.5\n35"`, solution: 'import json\nraw = \'{"city": "Pune", "current": {"temp_c": 31.5}, "forecast": [{"day": "Mon", "max": 33}, {"day": "Tue", "max": 35}]}\'\ndata = json.loads(raw)\nprint(data["city"])\nprint(data["current"]["temp_c"])\nprint(max(d["max"] for d in data["forecast"]))' } },
    { exercise: { task: { en: 'Convert `report` to JSON text with **sorted keys** (no indent) and print it.', hi: '`report` ko **sorted keys** ke saath JSON text (bina indent) banao aur print karo.' }, starter: 'import json\nreport = {"student": "Asha", "passed": True, "marks": [91, 84], "remarks": None}\n',
      test: c`import json
assert rerun() == json.dumps({"student": "Asha", "passed": True, "marks": [91, 84], "remarks": None}, sort_keys=True)`, solution: 'import json\nreport = {"student": "Asha", "passed": True, "marks": [91, 84], "remarks": None}\nprint(json.dumps(report, sort_keys=True))' } },
    { exercise: { task: { en: 'The API sent a list of orders as JSON. Print the total amount of orders with status `"paid"`.', hi: 'API ne orders ki list JSON mein bheji. `"paid"` status wale orders ki kul raqam print karo.' }, starter: 'import json\nraw = \'[{"id": 1, "amount": 250, "status": "paid"}, {"id": 2, "amount": 100, "status": "failed"}, {"id": 3, "amount": 400, "status": "paid"}]\'\n',
      test: c`assert rerun() == "650"`, solution: 'import json\nraw = \'[{"id": 1, "amount": 250, "status": "paid"}, {"id": 2, "amount": 100, "status": "failed"}, {"id": 3, "amount": 400, "status": "paid"}]\'\norders = json.loads(raw)\nprint(sum(o["amount"] for o in orders if o["status"] == "paid"))' } },
    { exercise: { task: { en: 'Count how many students have each hobby across the whole class (a frequency dict of all hobbies) and print it.', hi: 'Poori class mein har hobby kitne students ki hai gino (saari hobbies ka frequency dict) aur print karo.' }, starter: 'students = [{"name": "Asha", "hobbies": ["chess", "music"]}, {"name": "Ravi", "hobbies": ["cricket", "chess"]}, {"name": "Om", "hobbies": ["music"]}]\n',
      test: c`for v in [[{"name": "Asha", "hobbies": ["chess", "music"]}, {"name": "Ravi", "hobbies": ["cricket", "chess"]}, {"name": "Om", "hobbies": ["music"]}]]:
    f = {}
    for s in v:
        for h in s["hobbies"]:
            f[h] = f.get(h, 0) + 1
    assert rerun(students=v) == str(f)`, solution: 'students = [{"name": "Asha", "hobbies": ["chess", "music"]}, {"name": "Ravi", "hobbies": ["cricket", "chess"]}, {"name": "Om", "hobbies": ["music"]}]\nfreq = {}\nfor s in students:\n    for h in s["hobbies"]:\n        freq[h] = freq.get(h, 0) + 1\nprint(freq)' } },
    { exercise: { task: { en: 'Make a fully independent copy of `config` with `copy.deepcopy`, change the copy\'s `"db"` `"port"` to 5433, and print both port numbers (original first).', hi: '`copy.deepcopy` se `config` ki poori alag copy banao, copy ka `"db"` `"port"` 5433 karo, aur dono port numbers print karo (original pehle).' }, starter: 'import copy\nconfig = {"db": {"host": "localhost", "port": 5432}, "debug": True}\n',
      test: c`import linecache
assert "deepcopy" in "".join(linecache.getlines("main.py")), "Use copy.deepcopy"
assert rerun() == "5432 5433"`, solution: 'import copy\nconfig = {"db": {"host": "localhost", "port": 5432}, "debug": True}\nnew = copy.deepcopy(config)\nnew["db"]["port"] = 5433\nprint(config["db"]["port"], new["db"]["port"])' } },
    { exercise: { task: { en: 'Print the leaderboard from the nested `scores` (player → list of round scores): one line per player as `NAME TOTAL`, highest total first.', hi: 'Nested `scores` (player → round scores ki list) se leaderboard print karo: har player ki ek line `NAME TOTAL`, sabse bada total pehle.' }, starter: 'scores = {"Asha": [10, 25, 15], "Ravi": [30, 5, 20], "Om": [12, 12, 12]}\n',
      test: c`for v in [{"Asha": [10, 25, 15], "Ravi": [30, 5, 20], "Om": [12, 12, 12]}, {"x": [1]}]:
    order = sorted(v.items(), key=lambda kv: sum(kv[1]), reverse=True)
    assert rerun(scores=v) == "\n".join(f"{k} {sum(s)}" for k, s in order)`, solution: 'scores = {"Asha": [10, 25, 15], "Ravi": [30, 5, 20], "Om": [12, 12, 12]}\ntotals = {name: sum(rounds) for name, rounds in scores.items()}\nfor name in sorted(totals, key=totals.get, reverse=True):\n    print(name, totals[name])' } },
  ],
};
