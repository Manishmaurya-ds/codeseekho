// DSA › Chapter 0 › Lists 2: comprehensions, sorting with a key, any/all, min/max with key.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('zero-list-tools', '0.11 Lists, part 2: comprehensions and sorting', '0.11 Lists, part 2: comprehensions aur sorting',
  p(`"Start with an empty list, loop, maybe check, append" appears so often that Python has a short form for it, the **list comprehension**:

\`[expression for x in group if condition]\`

Read it from the middle: *for each x in the group, if the condition is true, put the expression into the list.* The \`if\` part may be left out.`,
    `"Khaali list se shuru, loop, shayad check, append" itni baar aata hai ki Python mein iska chhota roop hai, **list comprehension**:

\`[expression for x in group if condition]\`

Beech se padho: *group ke har x ke liye, agar condition sach hai, to expression ko list mein daalo.* \`if\` wala hissa chhod sakte ho.`),
  ex('Loop and comprehension side by side', 'Loop aur comprehension saath-saath', c`nums = [4, 7, 2, 9, 6]

squares = []
for x in nums:
    if x % 2 == 0:
        squares.append(x * x)
print(squares)

print([x * x for x in nums if x % 2 == 0])       # the same in one line
print([x if x < 5 else 5 for x in nums])         # choose a value: if/else in front
print([i for i in range(len(nums)) if nums[i] > 5])   # indexes, not values
print([0] * 4, [[0] * 3 for _ in range(2)])`,
    `- The first two outputs are equal: \`[16, 4, 36]\`.
- An \`if\` **at the end** decides *whether* an item is taken. An \`if … else …\` **at the front** decides *which value* is taken; then no item is lost.
- With \`range(len(nums))\` you collect positions: here 1, 3, 4.
- \`[0] * 4\` is a list of four zeros. For a grid use a comprehension so that every row is its own list (why: see part 0.12).
- If a comprehension becomes hard to read, write the normal loop. Nobody loses marks for a clear loop.`,
    `- Pehle do output barabar hain: \`[16, 4, 36]\`.
- **Ant** mein \`if\` tay karta hai ki item *liya jaaye ya nahi*. **Aage** \`if … else …\` tay karta hai *kaunsi value* li jaaye; tab koi item nahi khota.
- \`range(len(nums))\` se positions jama hoti hain: yahan 1, 3, 4.
- \`[0] * 4\` chaar zeros ki list hai. Grid ke liye comprehension use karo taaki har row apni alag list ho (kyun: part 0.12 dekho).
- Comprehension padhna mushkil ho jaaye to normal loop likho. Saaf loop ke marks koi nahi kaat-ta.`),
  h('Sorting: sort() and sorted()', 'Sorting: sort() aur sorted()'),
  p(`- \`a.sort()\` sorts the list **itself** and returns \`None\`.
- \`sorted(a)\` returns a **new** sorted list and leaves \`a\` alone. It also accepts strings, tuples, sets …
- \`reverse=True\` sorts from large to small.
- \`key=function\` says **by what** to sort. Python calls the function on each item and compares the results.

A small function without a name is written with \`lambda\`: \`lambda s: len(s)\` means "take s, give back len(s)". It is the same as \`def f(s): return len(s)\`.

If the key returns a **tuple**, Python compares the first parts; only if they are equal, it looks at the second parts. That's how "by marks from high to low, then by name" is done: \`key=lambda t: (-t[1], t[0])\`. The minus turns the order of numbers around.

Sorting n items takes about n · log₂ n steps: for a million items about 20 million, that is a second or so. Often it is the first step of a clever solution.`,
    `- \`a.sort()\` list ko **khud** sort karta hai aur \`None\` return karta hai.
- \`sorted(a)\` **nayi** sorted list deta hai aur \`a\` ko nahi chhota. Ye strings, tuples, sets … bhi leta hai.
- \`reverse=True\` bade se chhota sort karta hai.
- \`key=function\` batata hai **kis hisaab se** sort karna hai. Python har item par function call karke results milata hai.

Bina naam ka chhota function \`lambda\` se likhte hain: \`lambda s: len(s)\` ka matlab "s lo, len(s) do". Ye \`def f(s): return len(s)\` jaisa hi hai.

Key **tuple** return kare to Python pehle hisse milata hai; wo barabar hon tabhi doosre hisse dekhta hai. "Marks bade se chhote, phir naam se" aise hota hai: \`key=lambda t: (-t[1], t[0])\`. Minus numbers ka kram ulta kar deta hai.

n items sort karne mein lagbhag n · log₂ n steps lagte hain: das lakh items ke liye lagbhag 2 crore, yaani ek second ke aas-paas. Aksar ye chalaak solution ka pehla kadam hota hai.`),
  ex('Four ways to sort', 'Sort ke chaar tareeke', c`nums = [5, -8, 3, -1]
print(sorted(nums), nums)
print(sorted(nums, reverse=True))
print(sorted(nums, key=abs))

words = ["heap", "queue", "set", "tree"]
print(sorted(words, key=len))

marks = [("Asha", 82), ("Ravi", 91), ("Bina", 82)]
print(sorted(marks, key=lambda t: (-t[1], t[0])))

result = nums.sort()
print(result, nums)`,
    `- \`sorted(nums)\` leaves \`nums\` as it was; you see the old order printed next to it.
- \`key=abs\` compares 5, 8, 3, 1 but keeps the original numbers in the result.
- "heap" and "tree" both have length 4. They keep their old order: Python's sort is **stable**.
- Ravi has the most marks. Asha and Bina are equal, so the name decides.
- \`nums.sort()\` returns \`None\`! The mistake \`nums = nums.sort()\` destroys your list.`,
    `- \`sorted(nums)\` \`nums\` ko waisa hi chhodta hai; saath mein purana kram print hua hai.
- \`key=abs\` 5, 8, 3, 1 ko milata hai par result mein asli numbers rakhta hai.
- "heap" aur "tree" dono ki length 4 hai. Unka purana kram bana rehta hai: Python ka sort **stable** hai.
- Ravi ke sabse zyada marks. Asha aur Bina barabar hain, isliye naam faisla karta hai.
- \`nums.sort()\` \`None\` deta hai! \`nums = nums.sort()\` wali galti list barbaad kar deti hai.`),
  h('any, all, sum, min and max with a condition', 'Condition ke saath any, all, sum, min aur max'),
  ex('Whole questions in one line', 'Poore sawaal ek line mein', c`nums = [4, 7, 2, 9]
print(any(x > 8 for x in nums))          # is there at least one?
print(all(x > 0 for x in nums))          # is it true for every item?
print(sum(1 for x in nums if x % 2 == 0))    # count
words = ["heap", "queue", "set"]
print(max(words, key=len), min(words, key=len))
print(max(range(len(nums)), key=lambda i: nums[i]))   # index of the largest`,
    `- \`any\` stops at the first True, \`all\` stops at the first False.
- \`sum(1 for …)\` adds a 1 for every match, so it counts.
- \`max(words, key=len)\` returns the **word**, not its length.
- The last line is a trick: compare positions by the value stored there. If several are equal, the first wins.`,
    `- \`any\` pehle True par rukta hai, \`all\` pehle False par.
- \`sum(1 for …)\` har match par 1 jodta hai, yaani ginta hai.
- \`max(words, key=len)\` **word** deta hai, uski length nahi.
- Aakhri line ek trick hai: positions ko wahan rakhi value se milao. Kai barabar hon to pehla jeetta hai.`),
  tip(`In DSA exercises you should be able to write the loops yourself **and** know the short forms. Use the loop to learn, the short form to save time.`,
    `DSA exercises mein loops khud likhna bhi aana chahiye **aur** chhote roop bhi. Seekhne ke liye loop, samay bachane ke liye chhota roop.`),

  quiz(
    out('print([x + 1 for x in [3, 5]])', '[4, 6]', 'One result for each item.', 'Har item ka ek result.'),
    out('print([x for x in range(10) if x % 4 == 0])', '[0, 4, 8]', '0 is also divisible by 4.', '0 bhi 4 se divide hota hai.'),
    out('a = [3, 1, 2]\nb = a.sort()\nprint(b)', 'None', 'sort works in place and returns None.', 'sort in place kaam karta hai aur None deta hai.'),
    out('print(sorted(["bb", "a", "ccc"], key=len, reverse=True))', "['ccc', 'bb', 'a']", 'Longest first.', 'Sabse lamba pehle.'),
    mcq('Sort pairs (name, age) by age from old to young, then by name. Which key?', 'Jodiyan (name, age) ko age bade se chhote, phir naam se sort karo. Kaunsi key?', ['`lambda t: (-t[1], t[0])`', '`lambda t: (t[1], t[0])`', '`lambda t: (t[0], -t[1])`'], 0, 'The minus reverses the numbers only.', 'Minus sirf numbers ko ulta karta hai.'),
    out('print(all(x > 0 for x in []))', 'True', 'There is no item that breaks the rule.', 'Koi item rule nahi todta.'),
    out('print(["even" if x % 2 == 0 else "odd" for x in [1, 2]])', "['odd', 'even']", 'if/else in front chooses a value for every item.', 'Aage wala if/else har item ke liye value chunta hai.'),
  ),

  h('Practice: comprehensions', 'Practice: comprehensions'),
  fn({ en: 'Return the lengths of all words, in the same order, using a comprehension.', hi: 'Sab words ki lengths usi kram mein comprehension se return karo.', sig: 'word_sizes(words)', one: true, forbid: ['append'], sol: c`def word_sizes(words):
    return [len(w) for w in words]`, gen: '[rand_str(R, R.randint(0, 6), "ab") for _ in range(R.randint(0, 6))]', ex: ['word_sizes(["heap", "set"]) == [4, 3]'] }),
  fn({ en: 'Return the **positions** where `x` occurs in the list, in one line.', hi: 'List mein `x` jin **positions** par hai unki list ek line mein return karo.', sig: 'places_of(a, x)', forbid: ['append'], sol: c`def places_of(a, x):
    return [i for i in range(len(a)) if a[i] == x]`, gen: '(rand_list(R, lo=0, hi=3), R.randint(0, 3))', ex: ['places_of([5, 1, 5], 5) == [0, 2]'] }),
  fn({ en: 'Return the list with every negative number replaced by 0 (nothing is removed).', hi: 'List return karo jisme har negative number 0 ban jaaye (kuch hatana nahi).', sig: 'no_debts(a)', one: true, sol: c`def no_debts(a):
    return [x if x > 0 else 0 for x in a]`, gen: 'rand_list(R)', ex: ['no_debts([4, -2, 0]) == [4, 0, 0]'] }),
  fn({ en: 'Return all numbers from 1 to n that are divisible by 3 or 5 but **not by both**.', hi: '1 se n tak ke wo numbers return karo jo 3 ya 5 se divide hote hain par **dono se nahi**.', sig: 'three_or_five(n)', one: true, sol: c`def three_or_five(n):
    return [x for x in range(1, n + 1) if (x % 3 == 0) != (x % 5 == 0)]`, gen: 'R.randint(0, 80)', ex: ['three_or_five(15) == [3, 5, 6, 9, 10, 12]'] }),
  fn({ en: 'A list of lists is given. Return one flat list with all items in reading order.', hi: 'Lists ki list di hai. Sab items ki ek seedhi list padhne ke kram mein return karo.', sig: 'flatten_rows(rows)', one: true, sol: c`def flatten_rows(rows):
    return [x for row in rows for x in row]`, gen: '[rand_list(R, R.randint(0, 3)) for _ in range(R.randint(0, 4))]', ex: ['flatten_rows([[1, 2], [], [3]]) == [1, 2, 3]'], hint: ['Two fors in one comprehension: write them in the same order as nested loops.', 'Ek comprehension mein do for: nested loops wale kram mein likho.'] }),
  h('Practice: sorting', 'Practice: sorting'),
  fn({ en: 'Return the words sorted from longest to shortest; equally long words alphabetically.', hi: 'Words ko sabse lambe se sabse chhote sort karke return karo; barabar lambe alphabetical.', sig: 'long_first(words)', one: true, sol: c`def long_first(words):
    return sorted(words, key=lambda w: (-len(w), w))`, gen: '[rand_str(R, R.randint(1, 4), "abc") for _ in range(R.randint(0, 8))]', ex: ['long_first(["set", "queue", "heap", "tree"]) == ["queue", "heap", "tree", "set"]'] }),
  fn({ en: 'Return the names of the `k` students with the highest marks. `students` is a list of `(name, marks)`. Equal marks: alphabetical order. k is at most the number of students.', hi: 'Sabse zyada marks wale `k` students ke naam return karo. `students` `(name, marks)` ki list hai. Marks barabar hon to alphabetical. k students ki ginti se zyada nahi.', sig: 'toppers(students, k)', sol: c`def toppers(students, k):
    ranked = sorted(students, key=lambda s: (-s[1], s[0]))
    return [name for name, marks in ranked[:k]]`, gen: '(lambda n: ([(rand_str(R, 3, "abcd"), R.randint(60, 65)) for _ in range(n)], R.randint(0, n)))(R.randint(1, 7))', ex: ['toppers([("Asha", 82), ("Ravi", 91), ("Bina", 82)], 2) == ["Ravi", "Asha"]'] }),
  fn({ en: 'Sort the numbers by their **last digit**; numbers with the same last digit keep the order they had in the list. All numbers are ≥ 0.', hi: 'Numbers ko **aakhri digit** se sort karo; same aakhri digit walon ka kram list wala hi rahe. Sab numbers ≥ 0.', sig: 'by_last_digit(a)', one: true, sol: c`def by_last_digit(a):
    return sorted(a, key=lambda x: x % 10)`, gen: 'rand_list(R, lo=0, hi=99)', ex: ['by_last_digit([42, 11, 32, 90]) == [90, 11, 42, 32]'] }),
  fn({ en: 'Return the smallest difference between any two numbers of the list (at least 2 numbers). Sort first: then the closest two are neighbours.', hi: 'List ke kinhi do numbers ka sabse chhota fark return karo (kam se kam 2 numbers). Pehle sort karo: tab sabse paas wale padosi hote hain.', sig: 'closest_gap(a)', one: true, sol: c`def closest_gap(a):
    b = sorted(a)
    return min(b[i + 1] - b[i] for i in range(len(b) - 1))`, gen: 'rand_list(R, R.randint(2, 9), lo=-50, hi=50)', ex: ['closest_gap([12, 3, 8, 20]) == 4'] }),
  fn({ en: 'Two words are **anagrams** if they use the same letters equally often. Compare their sorted letters. Ignore capital/small.', hi: 'Do words **anagram** hain agar dono mein wahi letters utni hi baar hon. Unke sorted letters milao. Capital/small ka fark nahi.', sig: 'same_letters(a, b)', sol: c`def same_letters(a, b):
    return sorted(a.lower()) == sorted(b.lower())`, gen: '(lambda s: (s, "".join(R.sample(s, len(s))).upper() if R.random() < 0.6 else rand_str(R, len(s), "abc")))(rand_str(R, R.randint(1, 5), "abc"))', ex: ['same_letters("Listen", "Silent") == True', 'same_letters("aab", "abb") == False'] }),
  fn({ en: 'Write **bubble sort** in place: go through the list again and again, swap neighbours that are in the wrong order, and stop after a round without a swap. No `sort`, no `sorted`. Return nothing.', hi: '**Bubble sort** in place likho: list par baar-baar chalo, galat kram wale padosiyon ko swap karo, aur bina swap wale round ke baad ruko. `sort`, `sorted` nahi. Kuch return mat karo.', sig: 'bubble_up(a)', one: true, mutate: 0, forbid: ['sort', 'sorted'], sol: c`def bubble_up(a):
    swapped = True
    while swapped:
        swapped = False
        for i in range(len(a) - 1):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                swapped = True`, gen: 'rand_list(R)', ex: ['bubble_up([3, 1, 2]) == [1, 2, 3]'] }),
  h('Practice: any, all, key', 'Practice: any, all, key'),
  fn({ en: 'A password is **strong** if it has at least 8 characters, at least one digit, at least one capital letter and no space. Use `any` and `all`.', hi: 'Password **strong** hai agar kam se kam 8 characters, kam se kam ek digit, ek capital letter ho aur space na ho. `any` aur `all` use karo.', sig: 'strong_password(s)', one: true, sol: c`def strong_password(s):
    return (len(s) >= 8 and any(ch.isdigit() for ch in s)
            and any(ch.isupper() for ch in s) and all(ch != " " for ch in s))`, gen: 'rand_str(R, R.randint(6, 11), "abcdAB12 " if R.random() < 0.3 else "abcdAB12")', ex: ['strong_password("Heap2026!") == True', 'strong_password("heap2026") == False'] }),
  fn({ en: 'Return the number of the list that is **closest to** `target`; if two are equally close, the smaller one.', hi: 'List ka wo number return karo jo `target` ke **sabse paas** hai; do barabar paas hon to chhota wala.', sig: 'closest_to(a, target)', sol: c`def closest_to(a, target):
    return min(a, key=lambda x: (abs(x - target), x))`, gen: '(rand_list(R, R.randint(1, 8)), R.randint(-20, 20))', ex: ['closest_to([4, 10, 7], 9) == 10', 'closest_to([4, 6], 5) == 4'] }),
  fn({ en: 'Is every number of the list a multiple of the number **before** it? (`[2, 6, 12]`: yes.) All numbers are ≥ 1; lists with fewer than 2 numbers count as yes.', hi: 'Kya list ka har number apne **pehle wale** ka multiple hai? (`[2, 6, 12]`: haan.) Sab numbers ≥ 1; 2 se kam numbers wali list haan.', sig: 'multiple_chain(a)', one: true, sol: c`def multiple_chain(a):
    return all(a[i] % a[i - 1] == 0 for i in range(1, len(a)))`, gen: '(lambda n: [2 ** k * R.choice([1, 1, 1, 3]) for k in range(n)] if R.random() < 0.6 else rand_list(R, n, lo=1, hi=6))(R.randint(0, 5))', ex: ['multiple_chain([2, 6, 12]) == True', 'multiple_chain([2, 5]) == False'] }),
  prog({ en: 'Read numbers on one line. Print them sorted so that all **odd** numbers come first (from small to large) and then the even ones (from large to small).', hi: 'Ek line mein numbers padho. Aise sort karke print karo ki pehle sab **odd** (chhote se bade) aur phir even (bade se chhote) aayein.', inputs: ['4 7 2 9 6 1'], gen: '" ".join(str(R.randint(1, 30)) for _ in range(R.randint(1, 10)))', sol: c`nums = list(map(int, input().split()))
odd = sorted(x for x in nums if x % 2 == 1)
even = sorted((x for x in nums if x % 2 == 0), reverse=True)
print(*(odd + even))`, hint: ['`print(*items)` prints the items of a list separated by spaces.', '`print(*items)` list ke items ko spaces ke saath print karta hai.'] }),
);
