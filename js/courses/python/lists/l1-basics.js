// Python › Lists › 1. List basics. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'lists',
  title: { en: 'Lists: storing many values in order', hi: 'Lists: kai values ko kram se rakhna' },
  blocks: [
    { en: `A **list** stores many values in one variable, **in order**, inside square brackets: \`marks = [72, 88, 95]\`. Lists are Python's most used container: a shopping cart, the rows of a CSV file, the words of a sentence, the predictions of a model, the pixels of an image row. NumPy arrays and pandas columns (the core of data science) behave like supercharged lists.

Key facts:
- Items keep their **order** and are reached by **index** from 0, exactly like strings: \`marks[0]\`, \`marks[-1]\`, \`marks[1:3]\`.
- A list can hold **any types**, even mixed: \`["Asha", 21, True, 9.5]\`, and even other lists.
- Lists are **mutable**: unlike strings you can change, add and remove items **in place**.
- \`len()\`, \`in\`, \`for\`, \`+\`, \`*\`, \`min/max/sum/sorted\` all work on lists.`,
      hi: `**List** ek variable mein kai values **kram se**, square brackets ke andar rakhti hai: \`marks = [72, 88, 95]\`. Lists Python ka sabse zyada use hone wala container hai: shopping cart, CSV file ki rows, sentence ke shabd, model ki predictions, image row ke pixels. NumPy arrays aur pandas columns (data science ka dil) taaqatwar lists jaise chalte hain.

Zaroori baatein:
- Items apna **kram** rakhte hain aur 0 se **index** dwara milte hain, bilkul strings ki tarah: \`marks[0]\`, \`marks[-1]\`, \`marks[1:3]\`.
- List mein **koi bhi types** ho sakte hain, mile-jule bhi: \`["Asha", 21, True, 9.5]\`, aur doosri lists bhi.
- Lists **mutable** hain: strings ke ulat items ko **jagah par** badal, jod aur hata sakte ho.
- \`len()\`, \`in\`, \`for\`, \`+\`, \`*\`, \`min/max/sum/sorted\` sab lists par chalte hain.` },

    { h: { en: 'Creating lists and reading items', hi: 'Lists banana aur items padhna' } },
    { title: { en: 'Index, slice, length', hi: 'Index, slice, length' },
      code: c`marks = [72, 88, 95, 64, 81]
print(marks)
print(marks[0], marks[-1], marks[2])
print(marks[1:4], marks[:2], marks[::-1])
print(len(marks), 95 in marks, 50 in marks)

empty = []
mixed = ["Asha", 21, True, 9.5]
print(len(empty), mixed, type(mixed))

print(list("hello"), list(range(5)))
print("a,b,c".split(","))` },
    { how: { en: `- **Line 3** first, last and third items: 72 81 95.
- **Line 4** slices return **new lists**: [88, 95, 64], [72, 88], and the list reversed.
- **Line 5** 5 items; \`in\` checks membership → True False.
- **Lines 7–9** an empty list has length 0; one list can mix types.
- **Line 11** \`list()\` turns any sequence into a list: characters of a string, numbers of a range.
- **Line 12** \`split\` also gives a list.`,
      hi: `- **Line 3** pehla, aakhri aur teesra item: 72 81 95.
- **Line 4** slices **nayi lists** lautate hain: [88, 95, 64], [72, 88], aur ulti list.
- **Line 5** 5 items; \`in\` membership check karta hai → True False.
- **Line 7–9** khaali list ki length 0; ek list mein types mila sakte ho.
- **Line 11** \`list()\` kisi bhi sequence ko list banata hai: string ke characters, range ke numbers.
- **Line 12** \`split\` bhi list deta hai.` } },

    { h: { en: 'Changing items: lists are mutable', hi: 'Items badalna: lists mutable hain' } },
    { en: `Assign to an index to replace an item: \`marks[0] = 75\`. Assign to a **slice** to replace a whole section, even with a different number of items. \`del marks[i]\` deletes by position. None of this was possible with strings.`,
      hi: `Item badalne ke liye index par assign karo: \`marks[0] = 75\`. Poora hissa badalne ke liye **slice** par assign karo, alag ginti ke items se bhi. \`del marks[i]\` position se delete karta hai. Strings ke saath ye kuch bhi mumkin nahi tha.` },
    { title: { en: 'Replacing and deleting in place', hi: 'Jagah par badalna aur mitana' },
      code: c`marks = [72, 88, 95, 64, 81]
marks[0] = 75
marks[-1] += 4
print(marks)

marks[1:3] = [90, 91, 92]
print(marks, len(marks))

del marks[0]
print(marks)
del marks[1:3]
print(marks)

word = "cat"
letters = list(word)
letters[0] = "b"
print("".join(letters))` },
    { how: { en: `- **Lines 2–3** replace the first item; add 4 to the last → [75, 88, 95, 64, 85].
- **Line 6** two items (88, 95) are replaced by three → [75, 90, 91, 92, 64, 85], length 6.
- **Line 9** delete position 0. **Line 11** delete positions 1 and 2 → [90, 64, 85].
- **Lines 14–17** to "edit" a string, turn it into a list, change it, and join it back → bat.`,
      hi: `- **Line 2–3** pehla item badlo; aakhri mein 4 jodo → [75, 88, 95, 64, 85].
- **Line 6** do items (88, 95) teen se badle → [75, 90, 91, 92, 64, 85], length 6.
- **Line 9** position 0 delete. **Line 11** position 1 aur 2 delete → [90, 64, 85].
- **Line 14–17** string ko "edit" karne ke liye list banao, badlo, aur wapas join karo → bat.` } },

    { h: { en: '+, * and built-in functions', hi: '+, * aur built-in functions' } },
    { title: { en: 'Combining and summarising', hi: 'Jodna aur saar nikaalna' },
      code: c`a = [1, 2, 3]
b = [4, 5]
print(a + b, b * 3)
print([0] * 5)

prices = [120, 45, 300, 89]
print(min(prices), max(prices), sum(prices), sorted(prices))
print("Average:", sum(prices) / len(prices))
print(any(p > 250 for p in prices), all(p > 40 for p in prices))` },
    { how: { en: `- **Line 3** \`+\` joins into a new list [1, 2, 3, 4, 5]; \`*\` repeats → [4, 5, 4, 5, 4, 5].
- **Line 4** a quick way to make a list of 5 zeros (counters, scores).
- **Line 7** 45 300 554 and a sorted copy.
- **Line 8** average 138.5. **Line 9** is any price above 250? True. Are all above 40? True.`,
      hi: `- **Line 3** \`+\` nayi list mein jodta hai [1, 2, 3, 4, 5]; \`*\` repeat → [4, 5, 4, 5, 4, 5].
- **Line 4** 5 zeros ki list banane ka jaldi tareeka (counters, scores).
- **Line 7** 45 300 554 aur sorted copy.
- **Line 8** average 138.5. **Line 9** koi price 250 se upar? True. Sab 40 se upar? True.` } },

    { h: { en: 'Aliasing: two names, one list', hi: 'Aliasing: do naam, ek list' } },
    { en: `This is the most important (and most surprising) thing about lists. \`b = a\` does **not** copy the list. It makes \`b\` a second **name** for the **same** list object. Change it through \`b\` and you'll see the change through \`a\` too.

To get an independent copy, use \`a.copy()\`, \`list(a)\` or \`a[:]\`. These make a **shallow** copy: fine for lists of numbers and strings. For lists that contain other lists, use \`copy.deepcopy(a)\`. The \`is\` operator tells you whether two names point to the same object.`,
      hi: `Lists ki sabse zaroori (aur sabse chaunkaane wali) baat. \`b = a\` list ki copy **nahi** banata. Ye \`b\` ko **usi** list object ka doosra **naam** bana deta hai. \`b\` se badlo to \`a\` mein bhi badlaav dikhega.

Alag copy ke liye \`a.copy()\`, \`list(a)\` ya \`a[:]\` use karo. Ye **shallow** copy banate hain: numbers aur strings ki lists ke liye theek. Jin lists mein doosri lists hon unke liye \`copy.deepcopy(a)\`. \`is\` operator batata hai ki do naam same object ki taraf hain ya nahi.` },
    { title: { en: 'The aliasing surprise', hi: 'Aliasing wala surprise' },
      code: c`a = [1, 2, 3]
b = a
b.append(4)
print(a, b, a is b)

c = a.copy()
c.append(5)
print(a, c, a is c)

import copy
grid = [[1, 2], [3, 4]]
shallow = grid.copy()
deep = copy.deepcopy(grid)
grid[0][0] = 99
print(shallow, deep)` },
    { how: { en: `- **Lines 2–4** \`b = a\` → one list, two names. Appending through b changes "a" too: [1, 2, 3, 4] [1, 2, 3, 4] True.
- **Lines 6–8** \`copy()\` makes a new list; changing c leaves a alone: [1, 2, 3, 4] [1, 2, 3, 4, 5] False.
- **Lines 10–15** a shallow copy copies the outer list but **shares** the inner lists, so it sees the 99; the deep copy copied everything → [[99, 2], [3, 4]] [[1, 2], [3, 4]].`,
      hi: `- **Line 2–4** \`b = a\` → ek list, do naam. b se append karne par "a" bhi badla: [1, 2, 3, 4] [1, 2, 3, 4] True.
- **Line 6–8** \`copy()\` nayi list banata hai; c badalne se a nahi badla: [1, 2, 3, 4] [1, 2, 3, 4, 5] False.
- **Line 10–15** shallow copy bahar ki list copy karti hai par andar ki lists **share** karti hai, isliye use 99 dikhta hai; deep copy ne sab copy kiya → [[99, 2], [3, 4]] [[1, 2], [3, 4]].` } },
    { title: { en: 'Changing items while looping', hi: 'Loop karte hue items badalna' },
      code: c`prices = [100, 250, 80]
for p in prices:
    p = p * 2
print(prices)

for i in range(len(prices)):
    prices[i] = prices[i] * 2
print(prices)

doubled = [p * 2 for p in prices]
print(doubled)` },
    { how: { en: `- **Lines 2–4** \`p\` is just a name for each number; making p bigger does not touch the list → still [100, 250, 80].
- **Lines 6–8** to change the list itself, assign through the **index** → [200, 500, 160].
- **Line 10** or build a **new** list with a list comprehension (its own lesson comes later in this section).`,
      hi: `- **Line 2–4** \`p\` har number ka bas ek naam hai; p bada karne se list nahi badalti → abhi bhi [100, 250, 80].
- **Line 6–8** list khud badalne ke liye **index** se assign karo → [200, 500, 160].
- **Line 10** ya list comprehension se **nayi** list banao (iska lesson isi section mein aage).` } },
    { warn: { en: `Don't add or remove items from a list **while** looping over that same list; items get skipped. Loop over a copy (\`for x in items[:]\`) or build a new list instead.`,
      hi: `Jis list par loop chal raha ho usi mein loop ke **dauraan** items na jodo na hatao; items chhoot jaate hain. Copy par loop karo (\`for x in items[:]\`) ya nayi list banao.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [10, 20, 30, 40]\nprint(x[1], x[-2])', answer: '20 30', out: true, why: { en: 'Index 1 and second from the end.', hi: 'Index 1 aur end se doosra.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [10, 20, 30, 40]\nprint(x[1:3])', answer: '[20, 30]', out: true, why: { en: 'Positions 1 and 2.', hi: 'Position 1 aur 2.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [1, 2, 3]\nx[1] = 9\nprint(x)', answer: '[1, 9, 3]', out: true, why: { en: 'Lists can be changed in place.', hi: 'Lists jagah par badal sakti hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = [1, 2]\nb = a\nb.append(3)\nprint(a)', answer: '[1, 2, 3]', out: true, why: { en: 'a and b are the same list.', hi: 'a aur b ek hi list hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = [1, 2]\nb = a[:]\nb.append(3)\nprint(a)', answer: '[1, 2]', out: true, why: { en: 'a[:] is a copy.', hi: 'a[:] copy hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print([1, 2] * 2 + [3])', answer: '[1, 2, 1, 2, 3]', out: true, why: { en: '* first, then +.', hi: 'Pehle *, phir +.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len([[1, 2], [3, 4, 5]]))', answer: '2', out: true, why: { en: 'The outer list has two items (both lists).', hi: 'Bahar ki list mein do items (dono lists).' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [5, 6, 7]\nfor v in x:\n    v += 1\nprint(x)', answer: '[5, 6, 7]', out: true, why: { en: 'Changing the loop variable does not change the list.', hi: 'Loop variable badalne se list nahi badalti.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [1, 2, 3, 4, 5]\ndel x[1:3]\nprint(x)', answer: '[1, 4, 5]', out: true, why: { en: 'Positions 1 and 2 are removed.', hi: 'Position 1 aur 2 hate.' } },
      { q: { en: 'Which create an independent copy of list a? (choose all)', hi: 'Kaun list a ki alag copy banate hain? (sab chuno)' }, options: ['b = a', 'b = a.copy()', 'b = list(a)', 'b = a[:]'], answer: [1, 2, 3], why: { en: 'b = a only adds a second name.', hi: 'b = a sirf doosra naam jodta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the first item, the last item and the number of items of `cities`, on one line.', hi: '`cities` ka pehla item, aakhri item aur items ki ginti ek line mein print karo.' }, starter: 'cities = ["Delhi", "Mumbai", "Pune", "Goa"]\n',
      test: c`for v in [["Delhi", "Mumbai", "Pune", "Goa"], ["X"], ["a", "b"]]:
    assert rerun(cities=v) == f"{v[0]} {v[-1]} {len(v)}"`, solution: 'cities = ["Delhi", "Mumbai", "Pune", "Goa"]\nprint(cities[0], cities[-1], len(cities))' } },
    { exercise: { task: { en: 'Print the middle three items of `nums` (the list always has an odd length ≥ 3) as a list.', hi: '`nums` ke beech ke teen items list ki tarah print karo (list ki length hamesha odd ≥ 3).' }, starter: 'nums = [1, 2, 3, 4, 5, 6, 7]\n',
      test: c`for v in [[1, 2, 3, 4, 5, 6, 7], [9, 8, 7], [1, 2, 3, 4, 5]]:
    m = len(v) // 2
    assert rerun(nums=v) == str(v[m - 1:m + 2])`, solution: 'nums = [1, 2, 3, 4, 5, 6, 7]\nmid = len(nums) // 2\nprint(nums[mid - 1:mid + 2])' } },
    { exercise: { task: { en: 'Change the price of the second item in `prices` to `99`, then print the list.', hi: '`prices` mein doosre item ka daam `99` karo, phir list print karo.' }, starter: 'prices = [120, 250, 80]\n',
      test: c`for v in [[120, 250, 80], [1, 2]]:
    w = v[:]
    w[1] = 99
    assert rerun(prices=v) == str(w)`, solution: 'prices = [120, 250, 80]\nprices[1] = 99\nprint(prices)' } },
    { exercise: { task: { en: 'Increase **every** price in `prices` by 10% **in place** (assign through the index), then print the list. Round each new value to 2 decimals.', hi: '`prices` ka **har** daam 10% **jagah par** badhao (index se assign karo), phir list print karo. Har nayi value 2 decimal tak round karo.' }, starter: 'prices = [100, 250, 80]\n',
      test: c`for v in [[100, 250, 80], [10], [19.99, 5]]:
    assert rerun(prices=v) == str([round(p * 1.1, 2) for p in v])`, solution: 'prices = [100, 250, 80]\nfor i in range(len(prices)):\n    prices[i] = round(prices[i] * 1.1, 2)\nprint(prices)' } },
    { exercise: { task: { en: 'Print the total, the average (rounded to 1 decimal), the highest and the lowest of `marks`, one per line, using built-in functions.', hi: 'Built-in functions se `marks` ka total, average (1 decimal tak round), sabse zyada aur sabse kam, har line mein ek print karo.' }, starter: 'marks = [72, 88, 95, 64, 81]\n',
      test: c`for v in [[72, 88, 95, 64, 81], [50], [1, 2]]:
    assert rerun(marks=v) == f"{sum(v)}\n{round(sum(v) / len(v), 1)}\n{max(v)}\n{min(v)}"`, solution: 'marks = [72, 88, 95, 64, 81]\nprint(sum(marks))\nprint(round(sum(marks) / len(marks), 1))\nprint(max(marks))\nprint(min(marks))' } },
    { exercise: { task: { en: 'Join the lists `a` and `b` into a new list `c` and print it, then print `a` to show it is unchanged.', hi: 'Lists `a` aur `b` ko nayi list `c` mein jodo aur print karo, phir `a` print karke dikhao ki wo nahi badli.' }, starter: 'a = [1, 2, 3]\nb = [4, 5]\n',
      test: c`for a, b in [([1, 2, 3], [4, 5]), ([], [1])]:
    assert rerun(a=a, b=b) == f"{a + b}\n{a}"`, solution: 'a = [1, 2, 3]\nb = [4, 5]\nc = a + b\nprint(c)\nprint(a)' } },
    { exercise: { task: { en: 'Make a list of `n` zeros using `*` and print it.', hi: '`*` se `n` zeros ki list banao aur print karo.' }, starter: 'n = 5\n',
      test: c`for v in [5, 1, 0]:
    assert rerun(n=v) == str([0] * v)`, solution: 'n = 5\nprint([0] * n)' } },
    { exercise: { task: { en: 'Fix the aliasing bug: `backup` should keep the **original** list even after `items` changes. Print `backup` at the end.', hi: 'Aliasing bug theek karo: `items` badalne ke baad bhi `backup` mein **original** list rehni chahiye. End mein `backup` print karo.' }, starter: 'items = ["pen", "book"]\nbackup = items\nitems.append("bag")\nprint(backup)\n',
      test: c`assert rerun() == "['pen', 'book']", "backup must be a copy: use items.copy()"`, solution: 'items = ["pen", "book"]\nbackup = items.copy()\nitems.append("bag")\nprint(backup)' } },
    { exercise: { task: { en: 'Replace the first two items of `team` with the three names in `new` (slice assignment) and print the list.', hi: 'Slice assignment se `team` ke pehle do items ko `new` ke teen naamon se badlo aur list print karo.' }, starter: 'team = ["A", "B", "C", "D"]\nnew = ["X", "Y", "Z"]\n',
      test: c`for t, n in [(["A", "B", "C", "D"], ["X", "Y", "Z"]), (["p", "q"], ["r"])]:
    w = t[:]
    w[:2] = n
    assert rerun(team=t, new=n) == str(w)`, solution: 'team = ["A", "B", "C", "D"]\nnew = ["X", "Y", "Z"]\nteam[:2] = new\nprint(team)' } },
    { exercise: { task: { en: 'Delete the last two items of `nums` with `del` and print the list.', hi: '`del` se `nums` ke aakhri do items hatao aur list print karo.' }, starter: 'nums = [1, 2, 3, 4, 5]\n',
      test: c`import linecache
assert "del" in "".join(linecache.getlines("main.py")), "Use del"
for v in [[1, 2, 3, 4, 5], [9, 8], [1, 2, 3]]:
    assert rerun(nums=v) == str(v[:-2])`, solution: 'nums = [1, 2, 3, 4, 5]\ndel nums[-2:]\nprint(nums)' } },
    { exercise: { task: { en: 'Change the first letter of `word` to a capital by turning it into a list, changing item 0, and joining it back.', hi: '`word` ko list banakar, item 0 badal kar aur wapas join karke uska pehla letter capital karo.' }, starter: 'word = "python"\n',
      test: c`import linecache
assert "list(" in "".join(linecache.getlines("main.py")), "Use list(word)"
for v in ["python", "a", "india"]:
    assert rerun(word=v) == v[0].upper() + v[1:]`, solution: 'word = "python"\nletters = list(word)\nletters[0] = letters[0].upper()\nprint("".join(letters))' } },
    { exercise: { task: { en: 'Swap the first and the last item of `nums` in place and print the list.', hi: '`nums` ka pehla aur aakhri item jagah par adla-badli karo aur list print karo.' }, starter: 'nums = [1, 2, 3, 4]\n',
      test: c`for v in [[1, 2, 3, 4], [5, 6], [7]]:
    w = v[:]
    w[0], w[-1] = w[-1], w[0]
    assert rerun(nums=v) == str(w)`, solution: 'nums = [1, 2, 3, 4]\nnums[0], nums[-1] = nums[-1], nums[0]\nprint(nums)' } },
    { exercise: { task: { en: 'Print `True` if `item` is in the shopping list `cart` (ignore capital letters), otherwise `False`.', hi: 'Agar `item` shopping list `cart` mein hai (capital letters ignore karke) to `True`, warna `False`.' }, starter: 'cart = ["milk", "bread", "eggs"]\nitem = "Bread"\n',
      test: c`for c, i in [(["milk", "bread", "eggs"], "Bread"), (["milk"], "tea"), (["a"], "A")]:
    assert rerun(cart=c, item=i) == str(i.lower() in c)`, solution: 'cart = ["milk", "bread", "eggs"]\nitem = "Bread"\nprint(item.lower() in cart)' } },
    { exercise: { task: { en: 'Print every item of `nums` at an even index (0, 2, 4, ...) as a list, using slicing.', hi: 'Slicing se `nums` ke even index (0, 2, 4, ...) wale items list ki tarah print karo.' }, starter: 'nums = [10, 11, 12, 13, 14, 15]\n',
      test: c`for v in [[10, 11, 12, 13, 14, 15], [1], []]:
    assert rerun(nums=v) == str(v[::2])`, solution: 'nums = [10, 11, 12, 13, 14, 15]\nprint(nums[::2])' } },
    { exercise: { task: { en: 'Print the second student\'s third mark from the 2-D list `marks` (each row is one student).', hi: '2-D list `marks` (har row ek student) se doosre student ka teesra mark print karo.' }, starter: 'marks = [[72, 88, 95], [64, 70, 58], [90, 92, 99]]\n',
      test: c`for v in [[[72, 88, 95], [64, 70, 58], [90, 92, 99]], [[1, 2, 3], [4, 5, 6]]]:
    assert rerun(marks=v) == str(v[1][2])`, solution: 'marks = [[72, 88, 95], [64, 70, 58], [90, 92, 99]]\nprint(marks[1][2])' } },
    { exercise: { task: { en: 'Read a line of numbers separated by spaces with `input()`, turn them into a list of ints, and print the list and its sum.', hi: '`input()` se spaces wali numbers ki line padho, ints ki list banao, aur list aur uska jod print karo.' }, starter: '', stdin: '4 8 15 16 23 42',
      test: c`for vals in [[4, 8, 15, 16, 23, 42], [1], [-1, 1]]:
    assert rerun(_input=[" ".join(map(str, vals))]) == f"{vals}\n{sum(vals)}"`, solution: 'nums = []\nfor part in input().split():\n    nums.append(int(part))\nprint(nums)\nprint(sum(nums))' } },
  ],
};
