// DSA › Chapter 0 › Dictionaries: look things up at once, count, group.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('zero-dicts', '0.14 Dictionaries: find anything at once', '0.14 Dictionaries: kuch bhi turant dhoondho',
  p(`In a list you find things by **position**. In a **dictionary** (dict) you find things by a **key** that you choose: a name, a word, a number, a cell \`(r, c)\`.

\`phone = {"Asha": 98100, "Ravi": 98200}\`

Each entry is a pair **key: value**. \`phone["Asha"]\` gives 98100 **at once**, even if the dict has ten million entries. Python doesn't search through it; it calculates from the key where the entry must be (you'll learn how in the Hashing section).

That's why the dict is the number one tool for making slow solutions fast. Whenever you think "I'd have to search the list again and again", use a dict.`,
    `List mein cheezein **position** se milti hain. **Dictionary** (dict) mein cheezein us **key** se milti hain jo tum chunte ho: naam, word, number, cell \`(r, c)\`.

\`phone = {"Asha": 98100, "Ravi": 98200}\`

Har entry jodi hai **key: value**. \`phone["Asha"]\` 98100 **turant** deta hai, chahe dict mein ek crore entries hon. Python usme dhoondhta nahi; key se hisaab lagata hai ki entry kahan hogi (kaise, ye Hashing section mein seekhoge).

Isiliye dict dheeme solutions ko tez karne ka number one tool hai. Jab bhi lage "list mein baar-baar dhoondhna padega", dict use karo.`),
  h('The operations', 'Operations'),
  p(`| Code | Meaning |
|---|---|
| \`d = {}\` | empty dict |
| \`d[key] = value\` | add, or replace if the key exists |
| \`d[key]\` | get the value; \`KeyError\` if the key is missing |
| \`d.get(key, 0)\` | get the value, or 0 if it is missing |
| \`key in d\` | is the **key** there? (at once) |
| \`del d[key]\`, \`d.pop(key)\` | remove the entry |
| \`len(d)\` | number of entries |
| \`for k in d:\` | walk through the keys |
| \`for k, v in d.items():\` | keys and values together |
| \`d.values()\` | all values, for \`sum\`, \`max\` … |

Keys are unique: every key occurs once. A key must be unchangeable (number, string, tuple); a value can be anything, even a list. The entries keep the order in which they were added.`,
    `| Code | Matlab |
|---|---|
| \`d = {}\` | khaali dict |
| \`d[key] = value\` | jodo, ya key ho to value badlo |
| \`d[key]\` | value lo; key na ho to \`KeyError\` |
| \`d.get(key, 0)\` | value lo, ya na ho to 0 |
| \`key in d\` | kya **key** hai? (turant) |
| \`del d[key]\`, \`d.pop(key)\` | entry hatao |
| \`len(d)\` | entries ki ginti |
| \`for k in d:\` | keys par chalo |
| \`for k, v in d.items():\` | keys aur values saath |
| \`d.values()\` | sab values, \`sum\`, \`max\` ke liye … |

Keys unique hain: har key ek hi baar. Key na badalne wali honi chahiye (number, string, tuple); value kuch bhi ho sakti hai, list bhi. Entries usi kram mein rehti hain jisme jodi gayi.`),
  h('Pattern 1: counting', 'Pattern 1: ginna'),
  ex('How often does each value occur?', 'Har value kitni baar hai?', c`votes = ["rose", "lotus", "rose", "lily", "rose"]
count = {}
for v in votes:
    count[v] = count.get(v, 0) + 1
    print(v, count)
best = max(count, key=count.get)
print("winner:", best, count[best])`,
    `- For a new word \`count.get(v, 0)\` gives 0, plus 1 is 1. For a known word it gives the old count.
- This line, \`count[x] = count.get(x, 0) + 1\`, is the most useful line of this whole chapter.
- \`max(count, key=count.get)\` compares the **keys** by their counts and returns the key with the largest one.
- One walk through the list is enough. With a list and \`.count()\` you would walk through it again for every word.`,
    `- Naye word ke liye \`count.get(v, 0)\` 0 deta hai, plus 1 yaani 1. Pehle se hai to purani ginti deta hai.
- Ye line, \`count[x] = count.get(x, 0) + 1\`, is poore chapter ki sabse kaam ki line hai.
- \`max(count, key=count.get)\` **keys** ko unki ginti se milata hai aur sabse badi ginti wali key deta hai.
- List par ek hi chakkar kaafi hai. List aur \`.count()\` se har word ke liye dobara chalna padta.`),
  h('Pattern 2: grouping', 'Pattern 2: group banana'),
  ex('Words by their first letter', 'Pehle letter ke hisaab se words', c`words = ["set", "stack", "queue", "tree", "trie"]
groups = {}
for w in words:
    key = w[0]
    if key not in groups:
        groups[key] = []            # the first word of this group
    groups[key].append(w)
print(groups)
for letter, members in groups.items():
    print(letter, len(members), members)`,
    `- The value of each entry is a **list**. When a key appears for the first time, we create an empty list for it.
- Short form: \`groups.setdefault(key, []).append(w)\`.
- To group, you only need a good key: first letter, length, remainder, sorted letters (for anagrams) …`,
    `- Har entry ki value ek **list** hai. Key pehli baar aaye to uske liye khaali list banate hain.
- Chhota roop: \`groups.setdefault(key, []).append(w)\`.
- Group banane ke liye bas acchi key chahiye: pehla letter, length, remainder, sorted letters (anagrams ke liye) …`),
  h('Pattern 3: remember where you saw it', 'Pattern 3: yaad rakho kahan dekha tha'),
  ex('Two numbers with a given sum, in one walk', 'Diye gaye jod wale do numbers, ek chakkar mein', c`def find_pair(nums, target):
    seen = {}                         # value -> position
    for i, x in enumerate(nums):
        partner = target - x
        if partner in seen:
            return seen[partner], i
        seen[x] = i
    return None

print(find_pair([8, 3, 11, 6], 9))
print(find_pair([1, 2], 50))`,
    `- For each number we ask: "Has my partner already come by?" The dict answers at once.
- 8 → partner 1, not seen. 3 → partner 6, not seen. 11 → partner −2, no. 6 → partner 3: seen at position 1 → (1, 3).
- Two nested loops need about n² / 2 steps; this needs n. For n = 100,000 that is 5 billion versus 100 thousand.`,
    `- Har number ke liye poochte hain: "Kya mera saathi pehle aa chuka hai?" Dict turant jawab deta hai.
- 8 → saathi 1, nahi dekha. 3 → saathi 6, nahi. 11 → saathi −2, nahi. 6 → saathi 3: position 1 par dekha → (1, 3).
- Do nested loops ko lagbhag n² / 2 steps chahiye; isse n. n = 100,000 par ye 5 arab versus 1 lakh hai.`),
  warn(`Two traps: \`d["x"]\` with a missing key is a \`KeyError\` (use \`in\` or \`get\`), and you must not add or delete keys while you loop over the same dict (\`RuntimeError\`). Loop over \`list(d)\` instead.`,
    `Do jaal: key na ho to \`d["x"]\` \`KeyError\` deta hai (\`in\` ya \`get\` use karo), aur dict par loop chalate waqt usme keys jodna ya hatana mana hai (\`RuntimeError\`). \`list(d)\` par loop chalao.`),

  quiz(
    out('d = {"a": 1}\nd["b"] = 5\nd["a"] = 9\nprint(d)', "{'a': 9, 'b': 5}", 'An existing key gets a new value; a new key is added.', 'Maujood key ki value badalti hai; nayi key jud jaati hai.'),
    out('d = {"x": 3}\nprint(d.get("y", 0) + d.get("x", 0))', '3', 'The missing key counts as 0.', 'Na hone wali key 0 gini jaati hai.'),
    mcq('`x in d` for a dict asks…', 'Dict ke liye `x in d` poochta hai…', [['whether x is a key', 'kya x key hai'], ['whether x is a value', 'kya x value hai'], ['the position of x', 'x ki position']], 0, 'To search the values you need `x in d.values()`, and that is slow.', 'Values mein dhoondhna ho to `x in d.values()`, aur wo dheema hai.'),
    mcq('Which can NOT be a key?', 'Kya key NAHI ho sakta?', ['`[1, 2]`', '`(1, 2)`', '`"12"`', '`12`'], 0, 'A list can change, so it can\'t be a key.', 'List badal sakti hai, isliye key nahi ho sakti.'),
    out('c = {}\nfor ch in "aba":\n    c[ch] = c.get(ch, 0) + 1\nprint(c["a"], len(c))', '2 2', 'a occurs twice; there are two different letters.', 'a do baar; do alag letters.'),
    out('d = {"p": 4, "q": 7}\nprint(max(d, key=d.get), max(d.values()))', 'q 7', 'The first gives the key, the second the value.', 'Pehla key deta hai, doosra value.'),
  ),

  h('Practice: dictionaries', 'Practice: dictionaries'),
  fn({ en: 'Return a dict with each letter of the word and the **position of its last appearance**.', hi: 'Word ke har letter aur uski **aakhri baar aane ki position** ka dict return karo.', sig: 'last_seen_at(word)', one: true, sol: c`def last_seen_at(word):
    where = {}
    for i, ch in enumerate(word):
        where[ch] = i            # a later position replaces the earlier one
    return where`, gen: 'rand_str(R, R.randint(0, 9), "abcd")', ex: ['last_seen_at("noon") == {"n": 3, "o": 2}'] }),
  fn({ en: 'Return the dict turned around: value → key. All values are different.', hi: 'Dict ko ulta karke return karo: value → key. Sab values alag hain.', sig: 'turn_around(d)', one: true, sol: c`def turn_around(d):
    out = {}
    for k, v in d.items():
        out[v] = k
    return out`, gen: '(lambda n: dict(zip(R.sample("abcdefgh", n), R.sample(range(20), n))))(R.randint(0, 6))', ex: ['turn_around({"a": 1, "b": 2}) == {1: "a", 2: "b"}'] }),
  fn({ en: 'A shop has `stock` (item → pieces). An order (item → pieces) can be delivered if every item is there in sufficient number. Return `True` or `False`.', hi: 'Shop mein `stock` (item → pieces) hai. Order (item → pieces) tab de sakte hain jab har item kaafi ho. `True` ya `False` return karo.', sig: 'can_deliver(stock, order)', sol: c`def can_deliver(stock, order):
    for item, need in order.items():
        if stock.get(item, 0) < need:
            return False
    return True`, gen: '({x: R.randint(0, 6) for x in R.sample("abcd", R.randint(1, 4))}, {x: R.randint(1, 4) for x in R.sample("abcd", R.randint(0, 3))})', ex: ['can_deliver({"pen": 5}, {"pen": 2}) == True', 'can_deliver({"pen": 5}, {"book": 1}) == False'] }),
  fn({ en: 'Return the list of values that occur **exactly twice**, in order of their first appearance. Count with a dict.', hi: 'Jo values **theek do baar** aati hain unki list pehli baar aane ke kram mein return karo. Dict se gino.', sig: 'exactly_two(a)', one: true, sol: c`def exactly_two(a):
    count = {}
    for x in a:
        count[x] = count.get(x, 0) + 1
    return [x for x in count if count[x] == 2]`, gen: 'rand_list(R, lo=0, hi=5)', ex: ['exactly_two([4, 7, 4, 1, 7, 7]) == [4]'], hint: ['A dict keeps the order in which keys were added.', 'Dict keys ko jodne wale kram mein rakhta hai.'] }),
  fn({ en: 'Expenses: a list of `(person, rupees)`. Return a dict person → total rupees.', hi: 'Kharche: `(person, rupees)` ki list. Dict person → kul rupaye return karo.', sig: 'who_paid(expenses)', one: true, sol: c`def who_paid(expenses):
    total = {}
    for person, rupees in expenses:
        total[person] = total.get(person, 0) + rupees
    return total`, gen: '[(R.choice(["asha", "ravi", "bina"]), R.randint(1, 90)) for _ in range(R.randint(0, 7))]', ex: ['who_paid([("asha", 50), ("ravi", 20), ("asha", 5)]) == {"asha": 55, "ravi": 20}'] }),
  fn({ en: 'Group the numbers by their remainder when divided by `k`: dict remainder → list of numbers (in order). Only remainders that occur.', hi: 'Numbers ko `k` se divide karne ke remainder se group karo: dict remainder → numbers ki list (kram se). Sirf wo remainders jo aate hain.', sig: 'group_by_rest(a, k)', sol: c`def group_by_rest(a, k):
    groups = {}
    for x in a:
        if x % k not in groups:
            groups[x % k] = []
        groups[x % k].append(x)
    return groups`, gen: '(rand_list(R, lo=0, hi=30), R.randint(1, 5))', ex: ['group_by_rest([4, 7, 9, 1], 3) == {1: [4, 7, 1], 0: [9]}'] }),
  fn({ en: 'Do the two lists contain the same values equally often (in any order)? Use counting, **not** sorting.', hi: 'Kya dono lists mein wahi values utni hi baar hain (kisi bhi kram mein)? Ginti se karo, sorting se **nahi**.', sig: 'same_bag(a, b)', forbid: ['sort', 'sorted'], sol: c`def same_bag(a, b):
    count = {}
    for x in a:
        count[x] = count.get(x, 0) + 1
    for x in b:
        if count.get(x, 0) == 0:
            return False
        count[x] -= 1
    return len(a) == len(b)`, gen: '(lambda a: (a, R.sample(a, len(a)) if R.random() < 0.6 else rand_list(R, len(a), lo=0, hi=3)))(rand_list(R, lo=0, hi=3))', ex: ['same_bag([1, 2, 2], [2, 1, 2]) == True', 'same_bag([1, 1], [1]) == False'] }),
  fn({ en: 'Return the sum of the values of all items in `cart` (a list of item names, maybe repeated) using the dict `price`. Unknown items cost 0.', hi: '`cart` (item names ki list, dohraav ho sakta hai) ke sab items ka daam dict `price` se jodo. Anjaan items 0 ke hain.', sig: 'cart_total(cart, price)', sol: c`def cart_total(cart, price):
    return sum(price.get(item, 0) for item in cart)`, gen: '([R.choice("abcz") for _ in range(R.randint(0, 6))], {"a": R.randint(1, 9), "b": R.randint(1, 9), "c": R.randint(1, 9)})', ex: ['cart_total(["tea", "bun", "tea", "?"], {"tea": 10, "bun": 15}) == 35'] }),
  fn({ en: '**Race to k.** Votes come in one after the other. Return the first name that reaches `k` votes (k ≥ 1), or `None` if nobody does. One walk, large lists.', hi: '**k tak ki daud.** Votes ek ke baad ek aate hain. Jo naam sabse pehle `k` votes (k ≥ 1) tak pahunche use return karo, koi na pahunche to `None`. Ek chakkar, badi lists.', sig: 'first_to_k(votes, k)', big: '([i % 1000 for i in range(200000)], 200)', limit: 2, sol: c`def first_to_k(votes, k):
    count = {}
    for name in votes:
        count[name] = count.get(name, 0) + 1
        if count[name] == k:
            return name
    return None`, gen: '([R.choice("abcd") for _ in range(R.randint(0, 12))], R.randint(1, 4))', ex: ['first_to_k(["asha", "ravi", "ravi", "asha"], 2) == "ravi"', 'first_to_k(["asha"], 2) is None'] }),
  fn({ en: 'Marks: dict name → list of marks. Return a dict name → average (float) for the students with **at least one** mark.', hi: 'Marks: dict name → marks ki list. Jin students ka **kam se kam ek** mark hai unke liye dict name → ausat (float) return karo.', sig: 'averages(marks)', one: true, sol: c`def averages(marks):
    out = {}
    for name, values in marks.items():
        if values:
            out[name] = sum(values) / len(values)
    return out`, gen: '{x: [R.randint(0, 100) for _ in range(R.choice([0, 1, 2, 4]))] for x in R.sample(["asha", "ravi", "bina", "dev"], R.randint(1, 4))}', ex: ['averages({"asha": [80, 90], "ravi": []}) == {"asha": 85.0}'] }),
  fn({ en: 'Two dicts with numbers are merged: keys in both get the **sum**. Return a new dict; don\'t change the given ones.', hi: 'Numbers wale do dicts jodo: dono mein ho to **jod**. Naya dict return karo; diye gaye mat badlo.', sig: 'merge_counts(a, b)', sol: c`def merge_counts(a, b):
    out = dict(a)
    for k, v in b.items():
        out[k] = out.get(k, 0) + v
    return out`, gen: '({x: R.randint(1, 9) for x in R.sample("abcd", R.randint(0, 4))}, {x: R.randint(1, 9) for x in R.sample("abcd", R.randint(0, 4))})', ex: ['merge_counts({"a": 1, "b": 2}, {"b": 5}) == {"a": 1, "b": 7}'] }),
  fn({ en: 'Friends: pairs `(a, b)` mean that a and b know each other. Return a dict person → sorted list of friends. (This is an **adjacency list**, the usual way to store a graph.) No pair is given twice.', hi: 'Dost: jodi `(a, b)` ka matlab a aur b ek doosre ko jaante hain. Dict person → doston ki sorted list return karo. (Yahi **adjacency list** hai, graph rakhne ka aam tareeka.) Koi jodi do baar nahi.', sig: 'friend_lists(pairs)', one: true, sol: c`def friend_lists(pairs):
    friends = {}
    for a, b in pairs:
        friends.setdefault(a, []).append(b)
        friends.setdefault(b, []).append(a)
    for person in friends:
        friends[person].sort()
    return friends`, gen: 'R.sample([(a, b) for a in range(5) for b in range(a + 1, 5)], R.randint(0, 7))', ex: ['friend_lists([("A", "B"), ("C", "A")]) == {"A": ["B", "C"], "B": ["A"], "C": ["A"]}'] }),
  fn({ en: 'Roman numerals: `I V X L C D M` are 1, 5, 10, 50, 100, 500, 1000. Usually add them; but if a smaller sign stands directly before a larger one, subtract it (`IX` = 9). Return the number.', hi: 'Roman numerals: `I V X L C D M` yaani 1, 5, 10, 50, 100, 500, 1000. Aam taur par jodo; par chhota nishaan seedha bade se pehle ho to ghatao (`IX` = 9). Number return karo.', sig: 'roman_value(s)', one: true, sol: c`def roman_value(s):
    value = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    total = 0
    for i, ch in enumerate(s):
        if i + 1 < len(s) and value[ch] < value[s[i + 1]]:
            total -= value[ch]
        else:
            total += value[ch]
    return total`, gen: '(lambda n: "".join(t * 0 or s * (n // v % m) for s, v, m, t in ()) or "M" * (n // 1000) + ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"][n // 100 % 10] + ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"][n // 10 % 10] + ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"][n % 10])(R.randint(1, 3999))', ex: ['roman_value("MCMXCIV") == 1994', 'roman_value("VIII") == 8'] }),
  prog({ en: 'Read a sentence. Print each word (small letters) and how often it occurs as `word: n`, most frequent first; equal counts alphabetically.', hi: 'Sentence padho. Har word (chhote letters) aur wo kitni baar hai `word: n` ki tarah print karo, sabse zyada wala pehle; barabar ho to alphabetical.', inputs: ['Set map set List map SET'], gen: '" ".join(R.choice(["set", "Set", "map", "list", "heap"]) for _ in range(R.randint(1, 10)))', sol: c`count = {}
for w in input().lower().split():
    count[w] = count.get(w, 0) + 1
for w in sorted(count, key=lambda w: (-count[w], w)):
    print(f"{w}: {count[w]}")` }),
  prog({ en: '**Phone book.** Read `n`, then `n` commands: `add name number`, `del name` or `find name`. For `find` print the number or `unknown`. Adding an existing name replaces the number; deleting an unknown name does nothing.', hi: '**Phone book.** `n` padho, phir `n` commands: `add name number`, `del name` ya `find name`. `find` par number ya `unknown` print karo. Maujood naam add karne se number badalta hai; anjaan naam delete karne se kuch nahi hota.', inputs: ['5\nadd asha 981\nfind asha\nfind ravi\ndel asha\nfind asha'], gen: '(lambda n: f"{n}\\n" + "\\n".join((lambda x: f"add {x} {R.randint(100, 999)}" if (k := R.random()) < 0.4 else f"del {x}" if k < 0.55 else f"find {x}")(R.choice(["asha", "ravi", "bina"])) for _ in range(n)))(R.randint(1, 10))', sol: c`n = int(input())
book = {}
for _ in range(n):
    parts = input().split()
    if parts[0] == "add":
        book[parts[1]] = parts[2]
    elif parts[0] == "del":
        if parts[1] in book:
            del book[parts[1]]
    else:
        print(book.get(parts[1], "unknown"))` }),
);
