// Python › Tuples, sets and dictionaries › 5. Counting and grouping: Counter, defaultdict. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'dict-counting',
  title: { en: 'Counting and grouping: frequency dicts, Counter, defaultdict', hi: 'Ginna aur group karna: frequency dicts, Counter, defaultdict' },
  blocks: [
    { en: `"How many times does each thing appear?" is one of the most common questions in programming and data analysis: word frequencies in reviews, votes per party, sales per product, characters in a password, errors per server. The answer is a **frequency dictionary**: item → count.

Three ways, from basic to professional:
1. A plain dict with \`if/else\` or \`d[x] = d.get(x, 0) + 1\`.
2. \`collections.defaultdict(int)\`: missing keys start at 0 automatically.
3. \`collections.Counter\`: counts a whole sequence in one call and has extras like \`most_common()\`.

The same "dictionary as a lookup table" idea, called a **hash map**, is the key to many fast interview solutions (two-sum, anagrams, first unique character...). In pandas, \`df["col"].value_counts()\` and \`groupby\` do this on whole tables.`,
      hi: `"Har cheez kitni baar aati hai?" programming aur data analysis ke sabse aam sawaalon mein se hai: reviews mein shabdon ki frequency, party ke hisaab se vote, product ke hisaab se sales, password ke characters, server ke hisaab se errors. Jawab hai **frequency dictionary**: item → ginti.

Teen tareeke, basic se professional tak:
1. \`if/else\` ya \`d[x] = d.get(x, 0) + 1\` wala saada dict.
2. \`collections.defaultdict(int)\`: missing keys apne aap 0 se shuru.
3. \`collections.Counter\`: ek call mein poori sequence ginta hai aur \`most_common()\` jaisi extras deta hai.

Yahi "dictionary lookup table ki tarah" wala idea, jise **hash map** kehte hain, kai tez interview solutions ki chaabi hai (two-sum, anagrams, pehla unique character...). Pandas mein \`df["col"].value_counts()\` aur \`groupby\` poori tables par yahi karte hain.` },

    { h: { en: 'Counting with a plain dictionary', hi: 'Saade dictionary se ginna' } },
    { title: { en: 'Votes and letters', hi: 'Votes aur letters' },
      code: c`votes = ["A", "B", "A", "C", "B", "A"]
count = {}
for v in votes:
    if v in count:
        count[v] += 1
    else:
        count[v] = 1
print(count)

letters = {}
for ch in "mississippi":
    letters[ch] = letters.get(ch, 0) + 1
print(letters)
winner = max(count, key=count.get)
print("Winner:", winner, "with", count[winner], "votes")` },
    { how: { en: `- **Lines 3–7** first time a vote appears, create it with 1; afterwards add 1 → {'A': 3, 'B': 2, 'C': 1}.
- **Line 11** the shorter form: \`get(ch, 0)\` gives the current count (0 if new), then +1 → {'m': 1, 'i': 4, 's': 4, 'p': 2}.
- **Line 13** the key with the largest count → Winner: A with 3 votes.`,
      hi: `- **Line 3–7** vote pehli baar aaye to 1 ke saath banao; baad mein 1 jodo → {'A': 3, 'B': 2, 'C': 1}.
- **Line 11** chhota roop: \`get(ch, 0)\` current ginti deta hai (naya ho to 0), phir +1 → {'m': 1, 'i': 4, 's': 4, 'p': 2}.
- **Line 13** sabse badi ginti wali key → Winner: A with 3 votes.` } },

    { h: { en: 'Counter', hi: 'Counter' } },
    { en: `\`from collections import Counter\`. \`Counter(seq)\` counts everything in one go. It behaves like a dict (missing keys give 0 instead of KeyError) and adds:
- \`c.most_common(k)\` → the k most frequent items as (item, count) pairs,
- \`c.total()\` → sum of all counts (Python 3.10+), \`c.elements()\` → items repeated by their counts,
- maths between counters: \`c1 + c2\`, \`c1 - c2\` (drops counts ≤ 0), \`c1 & c2\` (min), \`c1 | c2\` (max),
- \`c.update(seq)\` adds more counts.`,
      hi: `\`from collections import Counter\`. \`Counter(seq)\` ek baar mein sab gin leta hai. Ye dict jaisa chalta hai (missing keys KeyError ki jagah 0 deti hain) aur jodta hai:
- \`c.most_common(k)\` → k sabse zyada aane wale items (item, count) jodiyon ki tarah,
- \`c.total()\` → saari counts ka jod (Python 3.10+), \`c.elements()\` → items apni counts jitni baar,
- counters ke beech maths: \`c1 + c2\`, \`c1 - c2\` (≤ 0 counts hata deta hai), \`c1 & c2\` (min), \`c1 | c2\` (max),
- \`c.update(seq)\` aur counts jodta hai.` },
    { title: { en: 'Word frequency in a review', hi: 'Review mein shabdon ki frequency' },
      code: c`from collections import Counter

review = "good food good service bad parking good price fair price"
words = Counter(review.split())
print(words)
print(words["good"], words["excellent"])
print(words.most_common(2))

week1 = Counter({"tea": 30, "coffee": 12})
week2 = Counter({"tea": 25, "juice": 8})
print(week1 + week2)
print(week1 - week2)

print(Counter("listen") == Counter("silent"))` },
    { how: { en: `- **Line 4** one call counts every word; printed most frequent first.
- **Line 6** 3, and 0 for a word that never appeared (no KeyError).
- **Line 7** the top 2: [('good', 3), ('price', 2)].
- **Line 11** adding counters adds counts per key → tea 55, coffee 12, juice 8.
- **Line 12** subtracting keeps only positive results → tea 5, coffee 12.
- **Line 14** two words are **anagrams** exactly when their letter counts are equal → True.`,
      hi: `- **Line 4** ek call har shabd ginti hai; sabse zyada wala pehle print.
- **Line 6** 3, aur kabhi na aaye shabd ke liye 0 (KeyError nahi).
- **Line 7** top 2: [('good', 3), ('price', 2)].
- **Line 11** counters jodne se har key ki counts judti hain → tea 55, coffee 12, juice 8.
- **Line 12** ghatane par sirf positive results bachte hain → tea 5, coffee 12.
- **Line 14** do shabd tabhi **anagrams** hain jab unke letter counts barabar hon → True.` } },

    { h: { en: 'defaultdict', hi: 'defaultdict' } },
    { en: `\`defaultdict(factory)\` creates a missing key automatically using \`factory()\`: \`defaultdict(int)\` starts at 0, \`defaultdict(list)\` starts with \`[]\`, \`defaultdict(set)\` with an empty set. It removes the "if key not in d" step from counting and grouping code.`,
      hi: `\`defaultdict(factory)\` missing key ko \`factory()\` se apne aap banata hai: \`defaultdict(int)\` 0 se, \`defaultdict(list)\` \`[]\` se, \`defaultdict(set)\` khaali set se shuru karta hai. Ye counting aur grouping code se "agar key d mein nahi" wala kadam hata deta hai.` },
    { title: { en: 'Grouping and summing per category', hi: 'Category ke hisaab se group aur jod' },
      code: c`from collections import defaultdict

sales = [("Pune", 340), ("Delhi", 910), ("Pune", 120), ("Goa", 560), ("Delhi", 90)]
total = defaultdict(int)
orders = defaultdict(list)
for city, amount in sales:
    total[city] += amount
    orders[city].append(amount)
print(dict(total))
print(dict(orders))

anagrams = defaultdict(list)
for w in ["eat", "tea", "tan", "ate", "nat", "bat"]:
    anagrams["".join(sorted(w))].append(w)
print(list(anagrams.values()))` },
    { how: { en: `- **Lines 4–8** no setup needed: \`total[city] += amount\` works even the first time (starts at 0), and \`orders[city].append\` gets a fresh list. This is a "group by city, sum amount" (like SQL GROUP BY or pandas groupby).
- **Line 9** {'Pune': 460, 'Delhi': 1000, 'Goa': 560}.
- **Lines 12–15** [LeetCode 49](https://leetcode.com/problems/group-anagrams/) Group Anagrams: anagrams have the same sorted letters, so use the sorted word as the key → [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']].`,
      hi: `- **Line 4–8** koi setup nahi: \`total[city] += amount\` pehli baar bhi chalta hai (0 se shuru), aur \`orders[city].append\` ko nayi list milti hai. Ye "shehar se group karo, amount jodo" hai (SQL GROUP BY ya pandas groupby jaisa).
- **Line 9** {'Pune': 460, 'Delhi': 1000, 'Goa': 560}.
- **Line 12–15** [LeetCode 49](https://leetcode.com/problems/group-anagrams/) Group Anagrams: anagrams ke sorted letters same hote hain, isliye sorted shabd ko key banao → [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']].` } },

    { h: { en: 'The hash-map pattern', hi: 'Hash-map pattern' } },
    { title: { en: 'Two Sum in one pass (LeetCode 1)', hi: 'Ek pass mein Two Sum (LeetCode 1)' },
      code: c`nums = [2, 7, 11, 15]
target = 9
seen = {}
for i, x in enumerate(nums):
    need = target - x
    if need in seen:
        print("Indices:", seen[need], i)
        break
    seen[x] = i` },
    { how: { en: `[LeetCode 1](https://leetcode.com/problems/two-sum/). Remember each number's index in a dict as you go. For each new x, the partner you need is target − x; a dict lookup tells you instantly whether you've seen it.
- i = 0, x = 2: need 7, not seen; store {2: 0}.
- i = 1, x = 7: need 2, **seen at 0** → Indices: 0 1.
One pass, O(n), instead of checking every pair (O(n²)). "Store what you've seen in a dict, look up what you need" solves a huge number of problems.`,
      hi: `[LeetCode 1](https://leetcode.com/problems/two-sum/). Chalte-chalte har number ka index dict mein yaad rakho. Har naye x ke liye chahiye wala partner target − x hai; dict lookup turant batata hai ki wo dekha hai ya nahi.
- i = 0, x = 2: 7 chahiye, nahi dekha; {2: 0} rakho.
- i = 1, x = 7: 2 chahiye, **0 par dekha** → Indices: 0 1.
Ek pass, O(n), har jodi check karne (O(n²)) ki jagah. "Jo dekha dict mein rakho, jo chahiye dhoondho" bahut saare problems hal karta hai.` } },
    { tip: { en: `Choosing: use **Counter** to count a sequence, **defaultdict(list)** to group, **defaultdict(int)** to sum per key, and a plain dict with \`get\` when you want to avoid imports or need full control.`,
      hi: `Chunna: sequence ginne ke liye **Counter**, group karne ke liye **defaultdict(list)**, key ke hisaab se jodne ke liye **defaultdict(int)**, aur imports se bachna ho ya poora control chahiye to \`get\` ke saath saada dict.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {}\nfor ch in "aab":\n    d[ch] = d.get(ch, 0) + 1\nprint(d)', answer: "{'a': 2, 'b': 1}", out: true, why: { en: 'A frequency dict.', hi: 'Frequency dict.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from collections import Counter\nc = Counter("banana")\nprint(c["a"], c["z"])', answer: '3 0', out: true, why: { en: 'Missing keys count as 0.', hi: 'Missing keys 0 gini jaati hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from collections import Counter\nprint(Counter("abracadabra").most_common(1))', answer: "[('a', 5)]", out: true, why: { en: 'a appears 5 times.', hi: 'a 5 baar aata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from collections import defaultdict\nd = defaultdict(list)\nd["x"].append(1)\nprint(dict(d))', answer: "{'x': [1]}", out: true, why: { en: 'The missing key got a new list.', hi: 'Missing key ko nayi list mili.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from collections import Counter\nprint(Counter("act") == Counter("cat"))', options: ['True', 'False'], answer: 0, out: true, why: { en: 'Same letters with the same counts.', hi: 'Same letters same counts ke saath.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from collections import Counter\nprint(dict(Counter(a=3, b=1) - Counter(a=1, b=2)))', answer: "{'a': 2}", out: true, why: { en: 'Counts ≤ 0 are dropped.', hi: '≤ 0 counts hat jaate hain.' } },
      { q: { en: 'Two Sum with a dict takes how many passes over the list?', hi: 'Dict ke saath Two Sum list par kitne pass leta hai?' }, options: ['1', '2', 'n', 'n²'], answer: 0, why: { en: 'One pass with instant lookups.', hi: 'Turant lookups ke saath ek pass.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Count how many times each fruit appears in `basket` with a plain dict and `get`, and print the dict.', hi: 'Saade dict aur `get` se `basket` mein har fruit kitni baar aaya gino, aur dict print karo.' }, starter: 'basket = ["apple", "mango", "apple", "kiwi", "mango", "apple"]\n',
      test: c`import linecache
assert "Counter" not in "".join(linecache.getlines("main.py")), "Use a plain dictionary here"
for v in [["apple", "mango", "apple", "kiwi", "mango", "apple"], ["x"], []]:
    d = {}
    for f in v:
        d[f] = d.get(f, 0) + 1
    assert rerun(basket=v) == str(d)`, solution: 'basket = ["apple", "mango", "apple", "kiwi", "mango", "apple"]\ncount = {}\nfor fruit in basket:\n    count[fruit] = count.get(fruit, 0) + 1\nprint(count)' } },
    { exercise: { task: { en: 'Print the frequency of each character of `word` (in order of first appearance) as `m:1 i:4 s:4 p:2` on one line.', hi: '`word` ke har character ki frequency (pehli baar aane ke kram mein) ek line mein `m:1 i:4 s:4 p:2` ki tarah print karo.' }, starter: 'word = "mississippi"\n',
      test: c`from collections import Counter
for v in ["mississippi", "aab", "z"]:
    assert rerun(word=v) == " ".join(f"{k}:{n}" for k, n in Counter(v).items())`, solution: 'word = "mississippi"\nfreq = {}\nfor ch in word:\n    freq[ch] = freq.get(ch, 0) + 1\nprint(" ".join(f"{ch}:{n}" for ch, n in freq.items()))' } },
    { exercise: { task: { en: 'Use `Counter` to print the 3 most common words of `text` (lowercased) as a list of (word, count) pairs.', hi: '`Counter` se `text` (lowercase) ke 3 sabse aam shabd (word, count) jodiyon ki list ki tarah print karo.' }, starter: 'text = "The cat and the dog and THE bird and the fish"\n',
      test: c`from collections import Counter
for v in ["The cat and the dog and THE bird and the fish", "a b a c b a"]:
    assert rerun(text=v) == str(Counter(v.lower().split()).most_common(3))`, solution: 'from collections import Counter\ntext = "The cat and the dog and THE bird and the fish"\nprint(Counter(text.lower().split()).most_common(3))' } },
    { exercise: { task: { en: 'Print the winner of the election (the name with the most votes; first one if tied) and their vote count.', hi: 'Chunaav ka winner (sabse zyada vote wala naam; barabari mein pehla) aur uske vote print karo.' }, starter: 'votes = ["Asha", "Ravi", "Asha", "Meera", "Ravi", "Asha"]\n',
      test: c`from collections import Counter
for v in [["Asha", "Ravi", "Asha", "Meera", "Ravi", "Asha"], ["X"], ["B", "A", "A", "B"]]:
    name, n = Counter(v).most_common(1)[0]
    assert rerun(votes=v) == f"{name} {n}"`, solution: 'votes = ["Asha", "Ravi", "Asha", "Meera", "Ravi", "Asha"]\ncount = {}\nfor v in votes:\n    count[v] = count.get(v, 0) + 1\nwinner = max(count, key=count.get)\nprint(winner, count[winner])' } },
    { exercise: { task: { en: '[LeetCode 242](https://leetcode.com/problems/valid-anagram/) Valid Anagram with counting: print `True` if `t` is an anagram of `s`.', hi: 'Counting se [LeetCode 242](https://leetcode.com/problems/valid-anagram/) Valid Anagram: agar `t`, `s` ka anagram hai to `True` print karo.' }, starter: 's = "anagram"\nt = "nagaram"\n',
      test: c`for s, t in [("anagram", "nagaram"), ("rat", "car"), ("aacc", "ccac")]:
    assert rerun(s=s, t=t) == str(sorted(s) == sorted(t))`, solution: 'from collections import Counter\ns = "anagram"\nt = "nagaram"\nprint(Counter(s) == Counter(t))' } },
    { exercise: { task: { en: '[LeetCode 387](https://leetcode.com/problems/first-unique-character-in-a-string/): print the index of the first character in `s` that appears only once, or `-1`.', hi: '[LeetCode 387](https://leetcode.com/problems/first-unique-character-in-a-string/): `s` ke pehle aise character ka index print karo jo sirf ek baar aata hai, warna `-1`.' }, starter: 's = "loveleetcode"\n',
      test: c`for v in ["loveleetcode", "leetcode", "aabb", "z"]:
    ans = next((i for i, ch in enumerate(v) if v.count(ch) == 1), -1)
    assert rerun(s=v) == str(ans)`, solution: 'from collections import Counter\ns = "loveleetcode"\ncount = Counter(s)\nfor i, ch in enumerate(s):\n    if count[ch] == 1:\n        print(i)\n        break\nelse:\n    print(-1)' } },
    { exercise: { task: { en: '[LeetCode 383](https://leetcode.com/problems/ransom-note/) Ransom Note: print `True` if every letter needed for `note` is available in `magazine` (each letter can be used once).', hi: '[LeetCode 383](https://leetcode.com/problems/ransom-note/) Ransom Note: agar `note` ke liye chahiye har letter `magazine` mein milta hai (har letter ek baar use) to `True` print karo.' }, starter: 'note = "aa"\nmagazine = "aab"\n',
      test: c`from collections import Counter
for n, m in [("aa", "aab"), ("aa", "ab"), ("a", "b"), ("", "x")]:
    assert rerun(note=n, magazine=m) == str(not (Counter(n) - Counter(m)))`, solution: 'from collections import Counter\nnote = "aa"\nmagazine = "aab"\nneed = Counter(note)\nhave = Counter(magazine)\nprint(all(have[ch] >= n for ch, n in need.items()))' } },
    { exercise: { task: { en: '[LeetCode 1](https://leetcode.com/problems/two-sum/) Two Sum: print the two indices whose numbers add up to `target`, using a dictionary of seen numbers (one pass).', hi: '[LeetCode 1](https://leetcode.com/problems/two-sum/) Two Sum: dekhe hue numbers ki dictionary (ek pass) se wo do indices print karo jinke numbers ka jod `target` ho.' }, starter: 'nums = [2, 7, 11, 15]\ntarget = 9\n',
      test: c`for nums, t in [([2, 7, 11, 15], 9), ([3, 2, 4], 6), ([3, 3], 6)]:
    seen = {}
    for i, x in enumerate(nums):
        if t - x in seen:
            ans = f"{seen[t - x]} {i}"
            break
        seen[x] = i
    assert rerun(nums=nums, target=t) == ans`, solution: 'nums = [2, 7, 11, 15]\ntarget = 9\nseen = {}\nfor i, x in enumerate(nums):\n    if target - x in seen:\n        print(seen[target - x], i)\n        break\n    seen[x] = i' } },
    { exercise: { task: { en: 'Sum the sales per city with `defaultdict(int)` and print the result as a normal dict.', hi: '`defaultdict(int)` se har shehar ki sales jodo aur result normal dict ki tarah print karo.' }, starter: 'sales = [("Pune", 340), ("Delhi", 910), ("Pune", 120), ("Goa", 560), ("Delhi", 90)]\n',
      test: c`for v in [[("Pune", 340), ("Delhi", 910), ("Pune", 120), ("Goa", 560), ("Delhi", 90)], [("x", 1)]]:
    d = {}
    for cty, a in v:
        d[cty] = d.get(cty, 0) + a
    assert rerun(sales=v) == str(d)`, solution: 'from collections import defaultdict\nsales = [("Pune", 340), ("Delhi", 910), ("Pune", 120), ("Goa", 560), ("Delhi", 90)]\ntotal = defaultdict(int)\nfor city, amount in sales:\n    total[city] += amount\nprint(dict(total))' } },
    { exercise: { task: { en: '[LeetCode 49](https://leetcode.com/problems/group-anagrams/) Group Anagrams: group the words that are anagrams of each other (key = sorted letters) and print the list of groups in order of first appearance.', hi: '[LeetCode 49](https://leetcode.com/problems/group-anagrams/) Group Anagrams: ek doosre ke anagram shabdon ko group karo (key = sorted letters) aur groups ki list pehli baar aane ke kram mein print karo.' }, starter: 'words = ["eat", "tea", "tan", "ate", "nat", "bat"]\n',
      test: c`for v in [["eat", "tea", "tan", "ate", "nat", "bat"], ["a"], ["ab", "ba", "c"]]:
    g = {}
    for w in v:
        g.setdefault("".join(sorted(w)), []).append(w)
    assert rerun(words=v) == str(list(g.values()))`, solution: 'from collections import defaultdict\nwords = ["eat", "tea", "tan", "ate", "nat", "bat"]\ngroups = defaultdict(list)\nfor w in words:\n    groups["".join(sorted(w))].append(w)\nprint(list(groups.values()))' } },
    { exercise: { task: { en: '[LeetCode 1207](https://leetcode.com/problems/unique-number-of-occurrences/): print `True` if no two different values in `arr` occur the same number of times.', hi: '[LeetCode 1207](https://leetcode.com/problems/unique-number-of-occurrences/): agar `arr` ki koi do alag values same baar nahi aatin to `True` print karo.' }, starter: 'arr = [1, 2, 2, 1, 1, 3]\n',
      test: c`from collections import Counter
for v in [[1, 2, 2, 1, 1, 3], [1, 2], [-3, 0, 1, -3, 1, 1, 1, -3, 10, 0]]:
    cnt = Counter(v).values()
    assert rerun(arr=v) == str(len(set(cnt)) == len(cnt))`, solution: 'from collections import Counter\narr = [1, 2, 2, 1, 1, 3]\ncounts = list(Counter(arr).values())\nprint(len(set(counts)) == len(counts))' } },
    { exercise: { task: { en: 'Print a text histogram of the letters in `word`, one letter per line in alphabetical order: the letter, a space, then one `*` per occurrence.', hi: '`word` ke letters ka text histogram print karo, alphabetical kram mein har line mein ek letter: letter, space, phir har occurrence ke liye ek `*`.' }, starter: 'word = "banana"\n',
      test: c`from collections import Counter
for v in ["banana", "aab", "z"]:
    c2 = Counter(v)
    assert rerun(word=v) == "\n".join(f"{k} {'*' * c2[k]}" for k in sorted(c2))`, solution: 'from collections import Counter\nword = "banana"\ncount = Counter(word)\nfor letter in sorted(count):\n    print(letter, "*" * count[letter])' } },
    { exercise: { task: { en: 'Combine two weeks of sales with `Counter` addition and print the total per item as a normal dict.', hi: '`Counter` jod se do hafton ki sales milao aur har item ka total normal dict ki tarah print karo.' }, starter: 'week1 = {"tea": 30, "coffee": 12}\nweek2 = {"tea": 25, "juice": 8}\n',
      test: c`from collections import Counter
for a, b in [({"tea": 30, "coffee": 12}, {"tea": 25, "juice": 8}), ({"x": 1}, {"x": 2})]:
    assert rerun(week1=a, week2=b) == str(dict(Counter(a) + Counter(b)))`, solution: 'from collections import Counter\nweek1 = {"tea": 30, "coffee": 12}\nweek2 = {"tea": 25, "juice": 8}\nprint(dict(Counter(week1) + Counter(week2)))' } },
    { exercise: { task: { en: '[LeetCode 205](https://leetcode.com/problems/isomorphic-strings/) Isomorphic Strings: print `True` if each character of `s` can be replaced by one character to get `t`, consistently in both directions (use two dictionaries).', hi: '[LeetCode 205](https://leetcode.com/problems/isomorphic-strings/) Isomorphic Strings: agar `s` ke har character ko ek character se badal kar `t` milta hai, dono taraf ek jaisa (do dictionaries use karo), to `True` print karo.' }, starter: 's = "egg"\nt = "add"\n',
      test: c`for s, t in [("egg", "add"), ("foo", "bar"), ("paper", "title"), ("badc", "baba")]:
    assert rerun(s=s, t=t) == str(len(set(s)) == len(set(t)) == len(set(zip(s, t))))`, solution: 's = "egg"\nt = "add"\nst = {}\nts = {}\nok = True\nfor a, b in zip(s, t):\n    if st.get(a, b) != b or ts.get(b, a) != a:\n        ok = False\n        break\n    st[a] = b\n    ts[b] = a\nprint(ok)' } },
    { exercise: { task: { en: '[LeetCode 290](https://leetcode.com/problems/word-pattern/) Word Pattern: print `True` if the words of `s` follow `pattern` (each letter maps to exactly one word and vice versa).', hi: '[LeetCode 290](https://leetcode.com/problems/word-pattern/) Word Pattern: agar `s` ke shabd `pattern` ko follow karte hain (har letter bilkul ek shabd se aur ulta) to `True` print karo.' }, starter: 'pattern = "abba"\ns = "dog cat cat dog"\n',
      test: c`for p, s in [("abba", "dog cat cat dog"), ("abba", "dog cat cat fish"), ("aaaa", "dog cat cat dog"), ("aaa", "dog dog dog dog")]:
    w = s.split()
    ok = len(w) == len(p) and len(set(p)) == len(set(w)) == len(set(zip(p, w)))
    assert rerun(pattern=p, s=s) == str(ok)`, solution: 'pattern = "abba"\ns = "dog cat cat dog"\nwords = s.split()\nok = len(words) == len(pattern)\np2w = {}\nw2p = {}\nif ok:\n    for ch, w in zip(pattern, words):\n        if p2w.get(ch, w) != w or w2p.get(w, ch) != ch:\n            ok = False\n            break\n        p2w[ch] = w\n        w2p[w] = ch\nprint(ok)' } },
    { exercise: { task: { en: '[LeetCode 347](https://leetcode.com/problems/top-k-frequent-elements/) Top K Frequent Elements: print the `k` most frequent numbers (most frequent first) as a list.', hi: '[LeetCode 347](https://leetcode.com/problems/top-k-frequent-elements/) Top K Frequent Elements: `k` sabse zyada aane wale numbers (sabse zyada pehle) list ki tarah print karo.' }, starter: 'nums = [1, 1, 1, 2, 2, 3]\nk = 2\n',
      test: c`from collections import Counter
for v, k in [([1, 1, 1, 2, 2, 3], 2), ([1], 1), ([4, 4, 5, 5, 5, 6], 1)]:
    assert rerun(nums=v, k=k) == str([x for x, _ in Counter(v).most_common(k)])`, solution: 'from collections import Counter\nnums = [1, 1, 1, 2, 2, 3]\nk = 2\nprint([x for x, n in Counter(nums).most_common(k)])' } },
  ],
};
