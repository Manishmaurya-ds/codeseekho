// Python › Tuples, sets and dictionaries › 2. Sets. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'sets',
  title: { en: 'Sets: unique items, fast membership and set maths', hi: 'Sets: unique items, tez membership aur set maths' },
  blocks: [
    { en: `A **set** is a collection of **unique** items in curly braces: \`tags = {"python", "ai", "data"}\`. Three things make sets special:

1. **No duplicates.** Adding an item that's already there does nothing, so \`set(list)\` is the quickest way to remove duplicates.
2. **Very fast \`in\`.** Checking \`x in my_set\` takes about the same time whether the set has 10 items or 10 million (it uses hashing). The same check on a list scans every item.
3. **Set maths:** union (everything), intersection (common), difference (in one but not the other), just like Venn diagrams in school.

Sets are **unordered**: there is no index (\`s[0]\` is an error) and the printing order may look random. Items must be **immutable** (numbers, strings, tuples), not lists.

**Where they're used:** removing duplicate records, finding common customers between two campaigns, which users visited page A but not page B, checking banned words or blocked IPs quickly, the vocabulary (unique words) of a text in NLP, and "visited" sets in graph algorithms.`,
      hi: `**Set** curly braces mein **unique** items ka collection hai: \`tags = {"python", "ai", "data"}\`. Teen cheezein sets ko khaas banati hain:

1. **Duplicates nahi.** Jo item pehle se hai use jodne se kuch nahi hota, isliye \`set(list)\` duplicates hatane ka sabse tez tareeka hai.
2. **Bahut tez \`in\`.** \`x in my_set\` check karne mein lagbhag utna hi samay lagta hai chahe set mein 10 items hon ya 1 crore (ye hashing use karta hai). List par wahi check har item scan karta hai.
3. **Set maths:** union (sab kuch), intersection (saajha), difference (ek mein par doosre mein nahi), school ke Venn diagrams jaisa.

Sets **unordered** hain: index nahi hota (\`s[0]\` error hai) aur print ka kram random lag sakta hai. Items **immutable** hone chahiye (numbers, strings, tuples), lists nahi.

**Kahan use hote hain:** duplicate records hatana, do campaigns ke saajha customers dhoondhna, kin users ne page A dekha par page B nahi, banned shabd ya blocked IPs jaldi check karna, NLP mein text ki vocabulary (unique shabd), aur graph algorithms mein "visited" sets.` },

    { h: { en: 'Creating sets and removing duplicates', hi: 'Sets banana aur duplicates hatana' } },
    { title: { en: 'Unique items', hi: 'Unique items' },
      code: c`marks = [72, 88, 72, 95, 88, 72]
unique = set(marks)
print(len(marks), len(unique), sorted(unique))

letters = set("mississippi")
print(sorted(letters), len(letters))

empty = set()
not_a_set = {}
print(type(empty), type(not_a_set))

words = "the cat and the hat and the bat".split()
print(len(words), "words,", len(set(words)), "unique")` },
    { how: { en: `- **Lines 2–3** 6 marks but only 3 different values; \`sorted\` turns the set into a sorted list for neat printing → [72, 88, 95].
- **Line 5** the unique letters of a word → ['i', 'm', 'p', 's'], 4.
- **Lines 8–10** an empty set must be written \`set()\`: \`{}\` is an empty **dictionary**.
- **Line 13** 8 words, 5 unique: the "vocabulary size" of the sentence.`,
      hi: `- **Line 2–3** 6 marks par sirf 3 alag values; \`sorted\` set ko saaf print ke liye sorted list banata hai → [72, 88, 95].
- **Line 5** shabd ke unique letters → ['i', 'm', 'p', 's'], 4.
- **Line 8–10** khaali set \`set()\` likhna padta hai: \`{}\` khaali **dictionary** hai.
- **Line 13** 8 shabd, 5 unique: sentence ka "vocabulary size".` } },
    { tip: { en: `\`set()\` loses the original order. To remove duplicates **and keep the order** of first appearance, use \`list(dict.fromkeys(items))\` (dictionaries remember insertion order), covered in the dictionary lessons.`,
      hi: `\`set()\` original kram kho deta hai. Duplicates hatane **aur pehli baar aane ka kram rakhne** ke liye \`list(dict.fromkeys(items))\` use karo (dictionaries daalne ka kram yaad rakhti hain), dictionary lessons mein.` } },

    { h: { en: 'Adding and removing: add, update, remove, discard, pop, clear', hi: 'Jodna aur hatana: add, update, remove, discard, pop, clear' } },
    { en: `| Method | What it does |
|---|---|
| \`s.add(x)\` | add one item (nothing happens if it's already there) |
| \`s.update(seq)\` | add every item of another collection |
| \`s.remove(x)\` | remove x; **KeyError** if it isn't there |
| \`s.discard(x)\` | remove x if present; **no error** if not |
| \`s.pop()\` | remove and return an arbitrary item |
| \`s.clear()\` | remove everything |
| \`s.copy()\` | a shallow copy |`,
      hi: `| Method | Kya karta hai |
|---|---|
| \`s.add(x)\` | ek item jodo (pehle se ho to kuch nahi) |
| \`s.update(seq)\` | doosre collection ka har item jodo |
| \`s.remove(x)\` | x hatao; na ho to **KeyError** |
| \`s.discard(x)\` | ho to x hatao; na ho to **error nahi** |
| \`s.pop()\` | koi bhi ek item hata kar lautao |
| \`s.clear()\` | sab hatao |
| \`s.copy()\` | shallow copy |` },
    { title: { en: 'Changing a set', hi: 'Set badalna' },
      code: c`skills = {"python", "sql"}
skills.add("excel")
skills.add("python")
skills.update(["pandas", "sql", "numpy"])
print(sorted(skills), len(skills))

skills.discard("java")
skills.remove("excel")
print(sorted(skills))
print("python" in skills, "java" not in skills)` },
    { how: { en: `- **Line 3** "python" is already there, so nothing changes.
- **Line 4** update adds pandas and numpy; sql is a duplicate → 5 skills.
- **Line 7** discard of a missing item is silent. **Line 8** remove works because "excel" is present (it would raise KeyError otherwise).
- **Line 10** fast membership checks → True True.`,
      hi: `- **Line 3** "python" pehle se hai, isliye kuch nahi badla.
- **Line 4** update pandas aur numpy jodta hai; sql duplicate → 5 skills.
- **Line 7** missing item ka discard chupchaap. **Line 8** remove chala kyunki "excel" hai (warna KeyError).
- **Line 10** tez membership check → True True.` } },

    { h: { en: 'Set operations', hi: 'Set operations' } },
    { en: `| Operation | Operator | Method | Gives |
|---|---|---|---|
| Union | \`a \\| b\` | \`a.union(b)\` | items in a **or** b |
| Intersection | \`a & b\` | \`a.intersection(b)\` | items in **both** |
| Difference | \`a - b\` | \`a.difference(b)\` | in a but **not** in b |
| Symmetric difference | \`a ^ b\` | \`a.symmetric_difference(b)\` | in exactly **one** of them |
| Subset | \`a <= b\` | \`a.issubset(b)\` | every item of a is in b |
| Superset | \`a >= b\` | \`a.issuperset(b)\` | a contains all of b |
| Disjoint | | \`a.isdisjoint(b)\` | no common items |

The methods also accept lists and other collections (\`a.union([1, 2])\`); the operators need both sides to be sets. In-place versions change a: \`a |= b\`, \`a &= b\`, \`a -= b\` (or \`intersection_update\`, \`difference_update\`...).`,
      hi: `| Operation | Operator | Method | Deta hai |
|---|---|---|---|
| Union | \`a \\| b\` | \`a.union(b)\` | a **ya** b mein items |
| Intersection | \`a & b\` | \`a.intersection(b)\` | **dono** mein |
| Difference | \`a - b\` | \`a.difference(b)\` | a mein par b mein **nahi** |
| Symmetric difference | \`a ^ b\` | \`a.symmetric_difference(b)\` | bilkul **ek** mein |
| Subset | \`a <= b\` | \`a.issubset(b)\` | a ka har item b mein |
| Superset | \`a >= b\` | \`a.issuperset(b)\` | a mein b ka sab |
| Disjoint | | \`a.isdisjoint(b)\` | koi saajha item nahi |

Methods lists aur doosre collections bhi lete hain (\`a.union([1, 2])\`); operators ko dono taraf sets chahiye. In-place versions a ko badalte hain: \`a |= b\`, \`a &= b\`, \`a -= b\` (ya \`intersection_update\`, \`difference_update\`...).` },
    { title: { en: 'Two course batches as Venn diagrams', hi: 'Do course batches Venn diagram ki tarah' },
      code: c`python_batch = {"Asha", "Ravi", "Meera", "Kabir"}
sql_batch = {"Ravi", "Kabir", "Zoya"}

print("Either:", sorted(python_batch | sql_batch))
print("Both:", sorted(python_batch & sql_batch))
print("Only Python:", sorted(python_batch - sql_batch))
print("Only SQL:", sorted(sql_batch - python_batch))
print("Exactly one:", sorted(python_batch ^ sql_batch))

print({"Ravi", "Kabir"} <= sql_batch, python_batch.isdisjoint({"Om"}))` },
    { how: { en: `- **Line 4** union: all 5 students.
- **Line 5** intersection: Kabir and Ravi take both.
- **Lines 6–7** differences are not symmetric: Python-only (Asha, Meera) vs SQL-only (Zoya).
- **Line 8** symmetric difference: in exactly one batch → Asha, Meera, Zoya.
- **Line 10** {Ravi, Kabir} is a subset of the SQL batch → True; no "Om" in the Python batch → True.`,
      hi: `- **Line 4** union: saare 5 students.
- **Line 5** intersection: Kabir aur Ravi dono lete hain.
- **Line 6–7** differences symmetric nahi: sirf Python (Asha, Meera) vs sirf SQL (Zoya).
- **Line 8** symmetric difference: bilkul ek batch mein → Asha, Meera, Zoya.
- **Line 10** {Ravi, Kabir} SQL batch ka subset hai → True; Python batch mein "Om" nahi → True.` } },
    { title: { en: 'Why sets are fast', hi: 'Sets tez kyun hain' },
      code: c`import time

big_list = list(range(300_000))
big_set = set(big_list)

t = time.perf_counter()
for _ in range(20):
    299_999 in big_list
list_time = time.perf_counter() - t

t = time.perf_counter()
for _ in range(20):
    299_999 in big_set
set_time = time.perf_counter() - t

print("Set lookups were faster:", set_time < list_time)` },
    { how: { en: `Searching a list checks items one by one (the target here is the last of 300,000). A set jumps straight to where the item would be using its **hash**, so the lookup takes the same tiny time regardless of size. Rule: if you'll check \`in\` many times on a big collection, make it a set first.`,
      hi: `List mein dhoondhna items ek-ek karke check karta hai (yahan target 3 lakh mein aakhri hai). Set apne **hash** se seedha wahan pahunchta hai jahan item hona chahiye, isliye size kuch bhi ho lookup utna hi chhota samay leta hai. Niyam: bade collection par baar-baar \`in\` check karna ho to pehle use set bana lo.` } },
    { tip: { en: `A **frozenset** is an immutable set (\`frozenset({1, 2})\`). Because it can't change, it can be a dictionary key or an item inside another set. **Set comprehensions** work like list comprehensions with braces: \`{w.lower() for w in words}\`.`,
      hi: `**frozenset** immutable set hai (\`frozenset({1, 2})\`). Kyunki badal nahi sakta, ye dictionary key ya doosre set ka item ban sakta hai. **Set comprehensions** braces ke saath list comprehensions jaise chalte hain: \`{w.lower() for w in words}\`.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len({1, 2, 2, 3, 3, 3}))', answer: '3', out: true, why: { en: 'Duplicates are dropped.', hi: 'Duplicates hat jaate hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(type({}))', answer: "<class 'dict'>", out: true, why: { en: '{} is an empty dictionary; use set() for a set.', hi: '{} khaali dictionary hai; set ke liye set().' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = {1, 2, 3}\nb = {3, 4}\nprint(sorted(a | b), sorted(a & b))', answer: '[1, 2, 3, 4] [3]', out: true, why: { en: 'Union and intersection.', hi: 'Union aur intersection.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = {1, 2, 3}\nb = {3, 4}\nprint(sorted(a - b), sorted(a ^ b))', answer: '[1, 2] [1, 2, 4]', out: true, why: { en: 'Difference and symmetric difference.', hi: 'Difference aur symmetric difference.' } },
      { q: { en: 'What happens?', hi: 'Kya hoga?' }, code: 's = {1, 2}\ns.discard(5)\ns.remove(5)', options: [{ en: 'both are fine', hi: 'dono theek' }, { en: 'discard is fine, remove raises KeyError', hi: 'discard theek, remove KeyError deta hai' }, { en: 'both raise errors', hi: 'dono error dete hain' }], answer: 1, why: { en: 'discard is the safe one.', hi: 'discard surakshit wala hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print({1, 2} <= {1, 2, 3}, {1, 4}.isdisjoint({2, 3}))', answer: 'True True', out: true, why: { en: 'Subset; no common items.', hi: 'Subset; koi saajha item nahi.' } },
      { q: { en: 'Which line raises an error?', hi: 'Kaunsi line error deti hai?' }, options: ['{(1, 2), (3, 4)}', '{[1, 2], [3, 4]}', '{"a", "b"}', 'set([1, 1])'], answer: 1, why: { en: 'Lists are mutable and cannot be set items.', hi: 'Lists mutable hain, set items nahi ban sakti.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = {3, 1, 2}\ns.add(2)\ns.update([4, 1])\nprint(sorted(s))', answer: '[1, 2, 3, 4]', out: true, why: { en: 'Only new items are added.', hi: 'Sirf naye items jude.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print how many **different** values `nums` has, and the sorted list of those values.', hi: '`nums` mein kitni **alag** values hain, aur un values ki sorted list print karo.' }, starter: 'nums = [4, 2, 4, 7, 2, 9, 7, 4]\n',
      test: c`for v in [[4, 2, 4, 7, 2, 9, 7, 4], [1], []]:
    assert rerun(nums=v) == f"{len(set(v))} {sorted(set(v))}"`, solution: 'nums = [4, 2, 4, 7, 2, 9, 7, 4]\nunique = set(nums)\nprint(len(unique), sorted(unique))' } },
    { exercise: { task: { en: 'Print the number of unique words in `text`, ignoring capital letters.', hi: 'Capital letters ignore karke `text` mein unique shabdon ki ginti print karo.' }, starter: 'text = "The cat and the Hat and THE bat"\n',
      test: c`for v in ["The cat and the Hat and THE bat", "a A a", "one"]:
    assert rerun(text=v) == str(len(set(v.lower().split())))`, solution: 'text = "The cat and the Hat and THE bat"\nprint(len(set(text.lower().split())))' } },
    { exercise: { task: { en: 'Add `"pandas"` to `skills`, add all of `more` with one call, safely remove `"java"` (it may not be there), then print the sorted skills.', hi: '`skills` mein `"pandas"` jodo, ek call se saare `more` jodo, `"java"` surakshit tareeke se hatao (shayad na ho), phir sorted skills print karo.' }, starter: 'skills = {"python", "sql", "java"}\nmore = ["numpy", "sql"]\n',
      test: c`for sk, mo in [({"python", "sql", "java"}, ["numpy", "sql"]), ({"c"}, [])]:
    s = set(sk)
    s.add("pandas")
    s.update(mo)
    s.discard("java")
    assert rerun(skills=sk, more=mo) == str(sorted(s))`, solution: 'skills = {"python", "sql", "java"}\nmore = ["numpy", "sql"]\nskills.add("pandas")\nskills.update(more)\nskills.discard("java")\nprint(sorted(skills))' } },
    { exercise: { task: { en: 'Print the students who are in **both** batches, sorted, as a list.', hi: '**Dono** batches mein jo students hain, sorted list ki tarah print karo.' }, starter: 'a = {"Asha", "Ravi", "Meera", "Kabir"}\nb = {"Ravi", "Kabir", "Zoya"}\n',
      test: c`for a, b in [({"Asha", "Ravi", "Meera", "Kabir"}, {"Ravi", "Kabir", "Zoya"}), ({"x"}, {"y"})]:
    assert rerun(a=a, b=b) == str(sorted(a & b))`, solution: 'a = {"Asha", "Ravi", "Meera", "Kabir"}\nb = {"Ravi", "Kabir", "Zoya"}\nprint(sorted(a & b))' } },
    { exercise: { task: { en: 'Print (sorted lists, one per line): everyone in either batch, those only in `a`, and those in exactly one batch.', hi: '(Sorted lists, har line mein ek) print karo: kisi bhi batch mein sab, sirf `a` wale, aur jo bilkul ek batch mein hain.' }, starter: 'a = {"Asha", "Ravi", "Meera", "Kabir"}\nb = {"Ravi", "Kabir", "Zoya"}\n',
      test: c`for a, b in [({"Asha", "Ravi", "Meera", "Kabir"}, {"Ravi", "Kabir", "Zoya"}), ({1, 2}, {2, 3})]:
    assert rerun(a=a, b=b) == f"{sorted(a | b)}\n{sorted(a - b)}\n{sorted(a ^ b)}"`, solution: 'a = {"Asha", "Ravi", "Meera", "Kabir"}\nb = {"Ravi", "Kabir", "Zoya"}\nprint(sorted(a | b))\nprint(sorted(a - b))\nprint(sorted(a ^ b))' } },
    { exercise: { task: { en: 'A job needs `required` skills. Print `True` if the candidate has all of them (subset check), and on the next line the sorted list of missing skills.', hi: 'Job ko `required` skills chahiye. Agar candidate ke paas sab hain to `True` (subset check), aur agli line mein missing skills ki sorted list print karo.' }, starter: 'required = {"python", "sql", "excel"}\ncandidate = {"python", "excel", "powerbi"}\n',
      test: c`for r, cd in [({"python", "sql", "excel"}, {"python", "excel", "powerbi"}), ({"a"}, {"a", "b"})]:
    assert rerun(required=r, candidate=cd) == f"{r <= cd}\n{sorted(r - cd)}"`, solution: 'required = {"python", "sql", "excel"}\ncandidate = {"python", "excel", "powerbi"}\nprint(required.issubset(candidate))\nprint(sorted(required - candidate))' } },
    { exercise: { task: { en: '[LeetCode 217](https://leetcode.com/problems/contains-duplicate/) Contains Duplicate: print `True` if any value appears at least twice, by comparing lengths with a set.', hi: '[LeetCode 217](https://leetcode.com/problems/contains-duplicate/) Contains Duplicate: set se length compare karke `True` print karo agar koi value kam se kam do baar aaye.' }, starter: 'nums = [1, 2, 3, 1]\n',
      test: c`for v in [[1, 2, 3, 1], [1, 2, 3, 4], []]:
    assert rerun(nums=v) == str(len(set(v)) != len(v))`, solution: 'nums = [1, 2, 3, 1]\nprint(len(set(nums)) != len(nums))' } },
    { exercise: { task: { en: '[LeetCode 349](https://leetcode.com/problems/intersection-of-two-arrays/) Intersection of Two Arrays: print the sorted list of unique values that appear in both lists.', hi: '[LeetCode 349](https://leetcode.com/problems/intersection-of-two-arrays/) Intersection of Two Arrays: dono lists mein aane wali unique values ki sorted list print karo.' }, starter: 'nums1 = [4, 9, 5]\nnums2 = [9, 4, 9, 8, 4]\n',
      test: c`for a, b in [([4, 9, 5], [9, 4, 9, 8, 4]), ([1, 2, 2, 1], [2, 2]), ([1], [2])]:
    assert rerun(nums1=a, nums2=b) == str(sorted(set(a) & set(b)))`, solution: 'nums1 = [4, 9, 5]\nnums2 = [9, 4, 9, 8, 4]\nprint(sorted(set(nums1) & set(nums2)))' } },
    { exercise: { task: { en: '[LeetCode 1832](https://leetcode.com/problems/check-if-the-sentence-is-pangram/) Pangram: print `True` if `sentence` contains every letter a–z at least once.', hi: '[LeetCode 1832](https://leetcode.com/problems/check-if-the-sentence-is-pangram/) Pangram: agar `sentence` mein a–z ka har letter kam se kam ek baar hai to `True` print karo.' }, starter: 'sentence = "thequickbrownfoxjumpsoverthelazydog"\n',
      test: c`for v in ["thequickbrownfoxjumpsoverthelazydog", "leetcode", "abcdefghijklmnopqrstuvwxyz"]:
    assert rerun(sentence=v) == str(len(set(v)) == 26)`, solution: 'sentence = "thequickbrownfoxjumpsoverthelazydog"\nprint(len(set(sentence)) == 26)' } },
    { exercise: { task: { en: '[LeetCode 771](https://leetcode.com/problems/jewels-and-stones/) with a set: make a set of `jewels`, then count the stones that are in it.', hi: 'Set ke saath [LeetCode 771](https://leetcode.com/problems/jewels-and-stones/): `jewels` ka set banao, phir jo stones usme hain unhe gino.' }, starter: 'jewels = "aA"\nstones = "aAAbbbb"\n',
      test: c`for j, s in [("aA", "aAAbbbb"), ("z", "ZZ")]:
    assert rerun(jewels=j, stones=s) == str(sum(ch in set(j) for ch in s))`, solution: 'jewels = "aA"\nstones = "aAAbbbb"\nj = set(jewels)\nprint(sum(1 for ch in stones if ch in j))' } },
    { exercise: { task: { en: '[LeetCode 2215](https://leetcode.com/problems/find-the-difference-of-two-arrays/): print two sorted lists: the distinct values of `nums1` not in `nums2`, and those of `nums2` not in `nums1`.', hi: '[LeetCode 2215](https://leetcode.com/problems/find-the-difference-of-two-arrays/): do sorted lists print karo: `nums1` ki wo alag values jo `nums2` mein nahi, aur `nums2` ki jo `nums1` mein nahi.' }, starter: 'nums1 = [1, 2, 3]\nnums2 = [2, 4, 6]\n',
      test: c`for a, b in [([1, 2, 3], [2, 4, 6]), ([1, 2, 3, 3], [1, 1, 2, 2])]:
    assert rerun(nums1=a, nums2=b) == f"{sorted(set(a) - set(b))}\n{sorted(set(b) - set(a))}"`, solution: 'nums1 = [1, 2, 3]\nnums2 = [2, 4, 6]\na, b = set(nums1), set(nums2)\nprint(sorted(a - b))\nprint(sorted(b - a))' } },
    { exercise: { task: { en: 'Find the first repeated item in `nums` using a `seen` set (add as you go; stop at the first item already seen). Print it, or `None` if there is no repeat.', hi: '`seen` set se `nums` ka pehla repeat item dhoondho (chalte-chalte jodo; pehle dekhe item par ruko). Print karo, ya repeat na ho to `None`.' }, starter: 'nums = [3, 8, 5, 8, 3]\n',
      test: c`for v in [[3, 8, 5, 8, 3], [1, 2, 3], [7, 7]]:
    seen, ans = set(), None
    for x in v:
        if x in seen:
            ans = x
            break
        seen.add(x)
    assert rerun(nums=v) == str(ans)`, solution: 'nums = [3, 8, 5, 8, 3]\nseen = set()\nfor x in nums:\n    if x in seen:\n        print(x)\n        break\n    seen.add(x)\nelse:\n    print(None)' } },
    { exercise: { task: { en: 'Remove the duplicates from `items` but **keep the order** of first appearance, using a `seen` set and a result list. Print the list.', hi: '`seen` set aur result list se `items` ke duplicates hatao par pehli baar aane ka **kram rakho**. List print karo.' }, starter: 'items = ["b", "a", "b", "c", "a", "d"]\n',
      test: c`for v in [["b", "a", "b", "c", "a", "d"], [1, 1, 1], []]:
    assert rerun(items=v) == str(list(dict.fromkeys(v)))`, solution: 'items = ["b", "a", "b", "c", "a", "d"]\nseen = set()\nresult = []\nfor x in items:\n    if x not in seen:\n        seen.add(x)\n        result.append(x)\nprint(result)' } },
    { exercise: { task: { en: 'Print the words of `comment` that are in the `banned` set, in the order they appear (lowercased).', hi: '`comment` ke wo shabd jo `banned` set mein hain, aane ke kram mein (lowercase) print karo.' }, starter: 'banned = {"spam", "scam", "fake"}\ncomment = "This SPAM offer is a Scam not real"\n',
      test: c`for v in ["This SPAM offer is a Scam not real", "all good", "fake fake"]:
    assert rerun(comment=v) == str([w for w in v.lower().split() if w in {"spam", "scam", "fake"}])`, solution: 'banned = {"spam", "scam", "fake"}\ncomment = "This SPAM offer is a Scam not real"\nprint([w for w in comment.lower().split() if w in banned])' } },
    { exercise: { task: { en: 'Print the sorted list of letters that appear in **every** word of `words` (intersection of the letter sets of all words).', hi: '`words` ke **har** shabd mein aane wale letters ki sorted list print karo (saare shabdon ke letter sets ka intersection).' }, starter: 'words = ["bella", "label", "roller"]\n',
      test: c`for v in [["bella", "label", "roller"], ["cool", "lock", "cook"], ["abc"]]:
    common = set(v[0])
    for w in v[1:]:
        common &= set(w)
    assert rerun(words=v) == str(sorted(common))`, solution: 'words = ["bella", "label", "roller"]\ncommon = set(words[0])\nfor w in words[1:]:\n    common = common & set(w)\nprint(sorted(common))' } },
    { exercise: { task: { en: '[LeetCode 268](https://leetcode.com/problems/missing-number/) with sets: print the number from 0..n missing in `nums` (n = len(nums)) using a set difference.', hi: 'Sets ke saath [LeetCode 268](https://leetcode.com/problems/missing-number/): set difference se `nums` mein gayab 0..n wala number (n = len(nums)) print karo.' }, starter: 'nums = [3, 0, 1]\n',
      test: c`for v in [[3, 0, 1], [0, 1], [9, 6, 4, 2, 3, 5, 7, 0, 1]]:
    assert rerun(nums=v) == str((set(range(len(v) + 1)) - set(v)).pop())`, solution: 'nums = [3, 0, 1]\nmissing = set(range(len(nums) + 1)) - set(nums)\nprint(missing.pop())' } },
    { exercise: { task: { en: 'Build a set of the lowercase words of `text` with a **set comprehension**, excluding words shorter than 3 letters, and print it sorted.', hi: '**Set comprehension** se `text` ke lowercase shabdon ka set banao, 3 letters se chhote shabd chhod kar, aur sorted print karo.' }, starter: 'text = "AI and ML are Part of AI and Data Science"\n',
      test: c`import linecache
assert "{" in "".join(linecache.getlines("main.py")), "Use a set comprehension { ... for ... }"
for v in ["AI and ML are Part of AI and Data Science", "a bb ccc"]:
    assert rerun(text=v) == str(sorted({w.lower() for w in v.split() if len(w) >= 3}))`, solution: 'text = "AI and ML are Part of AI and Data Science"\nwords = {w.lower() for w in text.split() if len(w) >= 3}\nprint(sorted(words))' } },
  ],
};
