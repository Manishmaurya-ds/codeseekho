// DSA › Getting ready › Start here: what DSA is, how memory looks, dry runs, and a method for solving problems.
// Original lesson written for CodeSeekho, for complete beginners.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('dsa-start', 'Start here: what is DSA, and how do you solve a problem?', 'Yahan se shuru karo: DSA kya hai, aur problem kaise hal karte hain?',
  p(`Welcome! This course starts from zero. If you can write a small Python program with \`if\`, \`for\` and a function, you're ready. If not, do **Chapter 0** (Python for DSA) first; it starts with your very first line of code. Everything else is explained when it first appears.

**Data structure** = a way to **arrange** data so that you can use it easily.
**Algorithm** = a fixed list of **steps** that solves a problem.
**DSA** = choosing the right arrangement and the right steps, so your program is correct and fast.

You already use both every day:

| Real life | Data structure | Why it fits |
|---|---|---|
| Row of lockers with numbers | array / list | go straight to locker 25 |
| Pile of plates | stack | only the top plate is easy to take |
| Queue at a ticket window | queue | first person in is served first |
| Dictionary book, phone contacts | hash table / sorted array | find a word or name quickly |
| Family chart, folders on a computer | tree | one parent, many children |
| Metro map, friends on social media | graph | anyone can connect to anyone |
| Treasure hunt with clues | linked list | each clue tells you where the next one is |

And an algorithm is like a recipe: clear steps, in order, that end, and give the same dish every time.

**Why does it matter?** Imagine finding a name among 10 lakh names. Checking one by one can take 10,00,000 checks. If the names are sorted, opening the middle and throwing away half each time takes about **20** checks. Same computer, same data, better idea. That's DSA, and that's why interviews test it.`,
    `Swagat hai! Ye course zero se shuru hota hai. Agar tum \`if\`, \`for\` aur function wala chhota Python program likh sakte ho, to tum taiyaar ho. Nahi to pehle **Chapter 0** (DSA ke liye Python) karo; wo tumhari pehli code line se shuru hota hai. Baaki sab pehli baar aate hi samjhaya jaata hai.

**Data structure** = data ko **sajaane** ka tareeka taaki use aasaani se use kar sako.
**Algorithm** = kadmon (**steps**) ki tay list jo problem hal karti hai.
**DSA** = sahi sajawat aur sahi steps chunna, taaki program sahi bhi ho aur tez bhi.

Tum dono ko roz use karte ho:

| Asli zindagi | Data structure | Kyun fit hai |
|---|---|---|
| Number wale lockers ki line | array / list | seedhe locker 25 par jao |
| Plates ka dher | stack | sirf upar wali plate aasaani se uthti hai |
| Ticket window ki line | queue | jo pehle aaya, pehle uska kaam |
| Dictionary book, phone contacts | hash table / sorted array | word ya naam jaldi milta hai |
| Family chart, computer ke folders | tree | ek parent, kai bachche |
| Metro map, social media ke dost | graph | koi bhi kisi se jud sakta hai |
| Clues wala treasure hunt | linked list | har clue batata hai agla kahan hai |

Aur algorithm ek recipe jaisa hai: saaf steps, kram mein, jo khatam hote hain, aur har baar wahi dish dete hain.

**Ye zaroori kyun hai?** Socho 10 lakh naamon mein ek naam dhoondhna hai. Ek-ek dekhne par 10,00,000 checks lag sakte hain. Agar naam sorted hain, to beech kholo aur har baar aadha phenk do: lagbhag **20** checks. Wahi computer, wahi data, behtar idea. Yahi DSA hai, aur isiliye interviews mein pucha jaata hai.`),

  h('How data sits in memory', 'Memory mein data kaise rehta hai'),
  p(`Think of memory as a long street of numbered boxes. In Python a variable is **not** a box that contains a value; it is a **name tag** tied to an object somewhere in memory.

- \`a = 5\` creates the object 5 and ties the tag \`a\` to it.
- \`b = a\` ties a second tag to the **same** object. Nothing is copied.
- A list object holds a row of references (addresses) to its items, side by side. That's why \`nums[7]\` is instant: the computer calculates "start + 7 steps" and jumps there.

This one idea explains many surprises later: two names can point to one list, a function can change the list you gave it, and a linked list is just objects pointing to other objects.`,
    `Memory ko number wale boxes ki lambi gali samjho. Python mein variable wo box **nahi** hai jisme value rakhi ho; wo ek **name tag** hai jo memory mein kahin rakhe object se bandha hai.

- \`a = 5\` object 5 banata hai aur tag \`a\` usse baandhta hai.
- \`b = a\` **usi** object par doosra tag baandhta hai. Kuch copy nahi hota.
- List object apne items ke references (pate) ek line mein, saath-saath rakhta hai. Isiliye \`nums[7]\` turant milta hai: computer "shuru + 7 kadam" ginta hai aur wahan kood jaata hai.

Ye ek baat aage ke kai jhatke samjha deti hai: do naam ek hi list par ho sakte hain, function tumhari di hui list badal sakta hai, aur linked list bas objects hain jo doosre objects ki taraf ishaara karte hain.`),
  ex('Two names, one list', 'Do naam, ek list', c`a = [1, 2, 3]
b = a                 # same list, second name
c = a[:]              # a new list with the same items (a copy)
b.append(4)
print(a)              # changed through b
print(c)              # the copy did not change
print(a is b, a is c, a[:3] == c)`,
    `- \`b = a\` copies the name tag, not the list. So \`b.append(4)\` changes the one shared list, and \`a\` shows it too.
- \`a[:]\` builds a new list. Changes to \`a\` don't reach \`c\`.
- \`is\` asks "same object?", \`==\` asks "equal contents?".`,
    `- \`b = a\` name tag copy karta hai, list nahi. Isliye \`b.append(4)\` ek hi saanjhi list badalta hai, aur \`a\` mein bhi dikhta hai.
- \`a[:]\` nayi list banata hai. \`a\` ke badlaav \`c\` tak nahi pahunchte.
- \`is\` poochta hai "kya same object hai?", \`==\` poochta hai "kya andar ka saamaan barabar hai?".`),

  h('Dry run: be the computer', 'Dry run: khud computer bano'),
  p(`The most useful beginner skill is the **dry run**: take pen and paper, make one column for each variable, and follow the code line by line exactly as it is written (not as you hope it works). When your code is wrong, the dry run shows you the first line where reality differs from your plan.`,
    `Beginner ke liye sabse kaam ki skill **dry run** hai: pen aur kaagaz lo, har variable ke liye ek column banao, aur code ko line by line bilkul waisa hi follow karo jaisa likha hai (waisa nahi jaisa tum chahte ho). Code galat ho to dry run wo pehli line dikhata hai jahan sach aur tumhara plan alag hote hain.`),
  ex('A dry run printed by the program itself', 'Program khud apna dry run print karta hai', c`nums = [4, 7, 2, 9]
biggest = nums[0]
print("start: biggest =", biggest)
for i in range(1, len(nums)):
    if nums[i] > biggest:
        biggest = nums[i]
        note = "bigger, so update"
    else:
        note = "not bigger, ignore"
    print("i =", i, "| nums[i] =", nums[i], "| biggest =", biggest, "|", note)
print("answer:", biggest)`,
    `- We remember one thing, \`biggest\`: the largest value **seen so far**. At the start we have only seen the first item.
- Each turn looks at one new item. If it beats \`biggest\`, we remember it instead.
- Read the printed rows like a table: that table is the dry run. At the end \`biggest\` is the largest of all items, because every item had its chance.
- The loop looks at each item once: for n items it makes n − 1 comparisons.`,
    `- Hum ek hi cheez yaad rakhte hain, \`biggest\`: **ab tak dekhi** sabse badi value. Shuru mein sirf pehla item dekha hai.
- Har baar ek naya item dekhte hain. Agar wo \`biggest\` ko hara de to use yaad rakh lete hain.
- Print hui rows ko table ki tarah padho: wahi table dry run hai. Aakhir mein \`biggest\` sab mein sabse bada hai, kyunki har item ko mauka mila.
- Loop har item ko ek baar dekhta hai: n items ke liye n − 1 comparisons.`),

  h('A method that works for every problem', 'Har problem ke liye ek tareeka'),
  p(`Don't start typing immediately. Follow these six steps; with practice they take two minutes.

1. **Read twice.** What goes in, what comes out? Say it in your own words.
2. **Do small examples by hand.** Include a normal one and an odd one (empty list, one item, all equal, negative numbers).
3. **Find a simple correct way**, even if it is slow. This is called **brute force**: usually "try everything".
4. **Write the steps in plain words** (pseudo-code), then turn each line into Python.
5. **Dry run** your code on the small examples.
6. **Ask "can it be faster?"** Look for repeated work. Can you remember something (a set, a dict, a running total)? Can sorting help?

**Pseudo-code** is just the plan in simple language, for example:

- set total to 0
- for each number in the list: add it to total
- return total

The limits given in a problem tell you how fast the answer must be. A computer does roughly 10⁷ simple Python steps per second:

| n is about | What usually fits in time |
|---|---|
| up to 10 | trying every ordering |
| up to 20 | trying every subset |
| up to 500 | three nested loops |
| up to 5,000 | two nested loops |
| up to 10⁵ or 10⁶ | one loop, or sorting |
| 10⁹ or more | halving (binary search) or a formula |

You'll learn each of these ideas properly in the coming lessons. For now, just remember the table exists.`,
    `Turant type karna shuru mat karo. Ye chhe kadam follow karo; practice se do minute lagte hain.

1. **Do baar padho.** Kya andar jaata hai, kya bahar aata hai? Apne shabdon mein bolo.
2. **Chhote examples haath se karo.** Ek aam aur ek ajeeb (khaali list, ek item, sab barabar, negative numbers).
3. **Ek saada sahi tareeka dhoondho**, chahe dheema ho. Ise **brute force** kehte hain: aksar "sab kuch try karo".
4. **Steps saade shabdon mein likho** (pseudo-code), phir har line ko Python mein badlo.
5. Chhote examples par code ka **dry run** karo.
6. **Poochho "aur tez ho sakta hai?"** Baar-baar hone wala kaam dhoondho. Kuch yaad rakh sakte ho (set, dict, running total)? Sorting madad karegi?

**Pseudo-code** bas plan hai saadi bhasha mein, jaise:

- total ko 0 karo
- list ke har number ke liye: use total mein jodo
- total return karo

Problem mein diye limits batate hain ki jawab kitna tez hona chahiye. Computer ek second mein lagbhag 10⁷ saade Python kadam karta hai:

| n lagbhag | Aksar kya time mein aata hai |
|---|---|
| 10 tak | har kram try karna |
| 20 tak | har subset try karna |
| 500 tak | teen nested loops |
| 5,000 tak | do nested loops |
| 10⁵ ya 10⁶ tak | ek loop, ya sorting |
| 10⁹ ya zyada | aadha karte jaana (binary search) ya formula |

Aane wale lessons mein har idea theek se seekhoge. Abhi bas yaad rakho ki ye table hai.`),
  ex('The method in action: is there a repeated value?', 'Tareeka kaam karte hue: kya koi value dohraati hai?', c`# Step 3: brute force - compare every pair
def has_repeat_slow(nums):
    checks = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            checks += 1
            if nums[i] == nums[j]:
                return True, checks
    return False, checks

# Step 6: repeated work = searching again and again. Remember what we have seen.
def has_repeat_fast(nums):
    seen, checks = set(), 0
    for x in nums:
        checks += 1
        if x in seen:                 # a set answers "seen it?" almost instantly
            return True, checks
        seen.add(x)
    return False, checks

data = list(range(1000))              # 1000 different values: the worst case
print(has_repeat_slow([3, 1, 3]), has_repeat_fast([3, 1, 3]))
print(has_repeat_slow(data)[1], "checks versus", has_repeat_fast(data)[1])`,
    `- The slow version compares every pair. For 1000 different values that is 1000 × 999 / 2 = 499,500 checks.
- The fast version asks one question per item: "have I seen you?" That is 1000 checks.
- Both are correct. The second uses a little extra memory (the set) to save a lot of time. This trade, **memory for time**, appears all through DSA.`,
    `- Dheema version har jodi compare karta hai. 1000 alag values ke liye 1000 × 999 / 2 = 499,500 checks.
- Tez version har item se ek sawaal poochta hai: "kya tumhe dekha hai?" Yaani 1000 checks.
- Dono sahi hain. Doosra thodi extra memory (set) lekar bahut time bachata hai. **Memory dekar time lena**, ye sauda poore DSA mein dikhta hai.`),
  tip(`Every coding box below has a **Run** button to try things and a **Check** button that tests your code on many hidden inputs. Wrong answers are normal: read the message, dry run that input, fix, check again.`,
    `Neeche har coding box mein **Run** button hai try karne ke liye aur **Check** button jo tumhare code ko kai chhupe inputs par test karta hai. Galat jawab aana normal hai: message padho, us input ka dry run karo, theek karo, dobara check karo.`),
  warn(`A function must **return** its answer, not print it. \`print\` shows something on the screen; \`return\` gives the value back to whoever called the function, which is what the checker reads.`,
    `Function ko jawab **return** karna hai, print nahi. \`print\` screen par dikhata hai; \`return\` value us jagah wapas deta hai jahan se function bulaya gaya, aur checker wahi padhta hai.`),

  quiz(
    mcq('A pile of plates where you only take the top one is like a…', 'Plates ka dher jisme sirf upar wali lete ho, kiske jaisa hai?', ['stack', 'queue', 'graph', 'dictionary'], 0, 'Last plate in is the first one out.', 'Aakhri rakhi plate sabse pehle nikalti hai.'),
    mcq('What is an algorithm?', 'Algorithm kya hai?', [['A fixed list of clear steps that solves a problem and ends', 'Saaf kadmon ki tay list jo problem hal karke khatam hoti hai'], ['A very fast computer', 'Bahut tez computer'], ['A Python library', 'Python library'], ['A kind of list', 'Ek tarah ki list']], 0, 'A recipe is a good picture of it.', 'Recipe iski acchi tasveer hai.'),
    mcq('What does `b = a` do when a is a list?', 'Jab a list ho to `b = a` kya karta hai?', [['Gives the same list a second name', 'Usi list ko doosra naam deta hai'], ['Makes a copy of the list', 'List ki copy banata hai'], ['Moves the list to b and empties a', 'List b mein le jaata hai aur a khaali karta hai']], 0, 'Names are tags on objects; nothing is copied.', 'Naam objects par tags hain; kuch copy nahi hota.'),
    mcq('Brute force usually means…', 'Brute force ka aam matlab…', [['Try every possibility, simple but maybe slow', 'Har sambhaavna try karo, saral par shayad dheema'], ['Guess the answer', 'Jawab ka andaaza lagao'], ['Use a bigger computer', 'Bada computer use karo']], 0, 'It is a good first version and a good way to test a faster one.', 'Ye accha pehla version hai aur tez version ko test karne ka accha tareeka.'),
    mcq('n can be 10⁵. Which plan is safe in Python?', 'n 10⁵ ho sakta hai. Python mein kaunsa plan surakshit hai?', [['One loop, or sorting', 'Ek loop, ya sorting'], ['Two nested loops', 'Do nested loops'], ['Try every subset', 'Har subset try karo']], 0, 'Two nested loops would be about 10¹⁰ steps.', 'Do nested loops lagbhag 10¹⁰ kadam honge.'),
    out('a = [1, 2]\nb = a\nb[0] = 9\nprint(a)', '[9, 2]', 'a and b are two names for one list.', 'a aur b ek hi list ke do naam hain.'),
    out('a = [1, 2]\nb = a[:]\nb[0] = 9\nprint(a)', '[1, 2]', 'b is a copy, so a is untouched.', 'b copy hai, isliye a nahi badla.'),
    out('total = 0\nfor x in [2, 3, 4]:\n    total += x\n    if total > 4:\n        break\nprint(total)', '5', 'After 2 and 3 the total is 5, which is more than 4, so the loop stops.', '2 aur 3 ke baad total 5 hai, jo 4 se zyada hai, isliye loop rukta hai.'),
  ),

  h('Practice: your first steps', 'Practice: tumhare pehle kadam'),
  fn({ en: 'Return the sum of all numbers in the list. Write the loop yourself (don\'t use `sum`).', hi: 'List ke saare numbers ka jod return karo. Loop khud likho (`sum` mat use karo).', sig: 'add_all(nums)', one: true, forbid: ['sum'], hint: ['Start with total = 0 and add each number.', 'total = 0 se shuru karo aur har number jodo.'],
    sol: c`def add_all(nums):
    total = 0
    for x in nums:
        total += x
    return total`, gen: 'rand_list(R)', ex: ['add_all([2, 3, 4]) == 9', 'add_all([]) == 0'] }),
  fn({ en: 'Return the smallest number in a non-empty list, without using `min` or sorting.', hi: 'Non-empty list ka sabse chhota number return karo, `min` ya sorting ke bina.', sig: 'smallest(nums)', one: true, forbid: ['min', 'sorted', 'sort'], hint: ['Remember the smallest seen so far.', 'Ab tak ka sabse chhota yaad rakho.'],
    sol: c`def smallest(nums):
    best = nums[0]
    for x in nums:
        if x < best:
            best = x
    return best`, gen: 'rand_list(R, R.randint(1, 9))', ex: ['smallest([4, 7, 2, 9]) == 2', 'smallest([-1]) == -1'] }),
  fn({ en: 'Count how many numbers in the list are strictly greater than `limit`.', hi: 'List ke kitne numbers `limit` se strictly bade hain, gino.', sig: 'count_above(nums, limit)',
    sol: c`def count_above(nums, limit):
    count = 0
    for x in nums:
        if x > limit:
            count += 1
    return count`, gen: '(rand_list(R), R.randint(-10, 10))', ex: ['count_above([5, 1, 8, 5], 4) == 3', 'count_above([1, 2], 9) == 0'] }),
  fn({ en: 'Return the first position (index) **at or after** `start` where `x` appears, or −1 if there is none. Check items one by one (**linear search**); don\'t use `.index`.', hi: '`start` par ya uske baad `x` pehli baar kis position (index) par hai, na ho to −1. Items ek-ek dekho (**linear search**); `.index` mat use karo.', sig: 'find_from(nums, x, start)', forbid: ['index'],
    sol: c`def find_from(nums, x, start):
    for i in range(start, len(nums)):
        if nums[i] == x:
            return i          # stop at the first match
    return -1                 # the loop ended without finding it`, gen: '(lambda a: (a, R.randint(0, 5), R.randint(0, len(a))))(rand_list(R, lo=0, hi=5))', ex: ['find_from([4, 7, 7], 7, 2) == 2', 'find_from([4, 7], 4, 1) == -1'] }),
  fn({ en: 'Return the average of a non-empty list as a float.', hi: 'Non-empty list ka ausat float mein return karo.', sig: 'average(nums)', one: true, mode: 'float',
    sol: c`def average(nums):
    return sum(nums) / len(nums)`, gen: 'rand_list(R, R.randint(1, 9))', ex: ['average([2, 4]) == 3.0', 'average([1, 2]) == 1.5'] }),
  fn({ en: 'Return a **new** list where every number is doubled. The original list must stay the same (the checker calls your function on a copy, so just don\'t modify `nums`).', hi: '**Nayi** list return karo jisme har number do guna ho. Asli list waisi hi rahe (bas `nums` ko mat badlo).', sig: 'doubled(nums)', one: true,
    sol: c`def doubled(nums):
    out = []
    for x in nums:
        out.append(2 * x)
    return out`, gen: 'rand_list(R)', ex: ['doubled([1, 5]) == [2, 10]', 'doubled([]) == []'] }),
  fn({ en: 'Now the opposite: change the given list **in place** so that every number is doubled, and return nothing. Assign to `nums[i]`.', hi: 'Ab ulta: di gayi list ko **wahin** badlo taaki har number do guna ho, aur kuch return mat karo. `nums[i]` mein value daalo.', sig: 'double_in_place(nums)', one: true, mutate: 0,
    sol: c`def double_in_place(nums):
    for i in range(len(nums)):
        nums[i] *= 2`, gen: 'rand_list(R, R.randint(1, 9), lo=1, hi=20)', ex: ['double_in_place([1, 5]) == [2, 10]'] }),
  fn({ en: 'Return every pair that the "compare every pair" method looks at, as a list of tuples of positions `(i, j)` with i < j, in the order the two nested loops visit them, for a list of n items.', hi: '"Har jodi compare karo" tareeka n items ki list mein jin jodiyon ko dekhta hai, unki list return karo: positions ke tuples `(i, j)`, i < j, usi kram mein jisme do nested loops unhe dekhte hain.', sig: 'pairs_in_order(n)', one: true,
    sol: c`def pairs_in_order(n):
    out = []
    for i in range(n):
        for j in range(i + 1, n):     # start after i, so no pair is repeated
            out.append((i, j))
    return out`, gen: 'R.randint(0, 9)', ex: ['pairs_in_order(3) == [(0, 1), (0, 2), (1, 2)]', 'pairs_in_order(1) == []'] }),
  fn({ en: 'You look for page `target` in a book with pages 1..n. Each time you open the middle page `(lo + hi) // 2` of the part that is left; if it is not the target, keep only the half that contains it. Return the list of pages you opened, ending with the target.', hi: 'Tum 1..n pages wali book mein page `target` dhoondh rahe ho. Har baar bache hisse ka beech wala page `(lo + hi) // 2` kholte ho; wo target na ho to sirf wo aadha rakho jisme target hai. Khole gaye pages ki list return karo, aakhri target.', sig: 'pages_opened(n, target)',
    sol: c`def pages_opened(n, target):
    lo, hi, opened = 1, n, []
    while True:
        mid = (lo + hi) // 2
        opened.append(mid)
        if mid == target:
            return opened
        if target < mid:
            hi = mid - 1
        else:
            lo = mid + 1`, gen: '(lambda n: (n, R.randint(1, n)))(R.randint(1, 1000))', ex: ['pages_opened(100, 75) == [50, 75]', 'pages_opened(8, 1) == [4, 2, 1]'] }),
  fn({ en: '**Record the dry run.** For the "find the biggest" loop, return the list of values that `biggest` takes: the first item, and then the new value each time it is updated.', hi: '**Dry run record karo.** "Sabse bada dhoondho" loop ke liye `biggest` ki values ki list return karo: pehla item, aur phir har update par nayi value.', sig: 'biggest_history(nums)', one: true,
    sol: c`def biggest_history(nums):
    history = [nums[0]]
    for x in nums[1:]:
        if x > history[-1]:
            history.append(x)
    return history`, gen: 'rand_list(R, R.randint(1, 10))', ex: ['biggest_history([4, 7, 2, 9]) == [4, 7, 9]', 'biggest_history([5, 5]) == [5]'] }),
  fn({ en: 'Follow the pseudo-code: set `out` to an empty list; for each number, if it is even put its half into `out`, otherwise put three times the number; return `out`.', hi: 'Pseudo-code follow karo: `out` ko khaali list karo; har number ke liye, even ho to uska aadha `out` mein daalo, warna number ka teen guna; `out` return karo.', sig: 'follow_plan(nums)', one: true,
    sol: c`def follow_plan(nums):
    out = []
    for x in nums:
        if x % 2 == 0:
            out.append(x // 2)
        else:
            out.append(3 * x)
    return out`, gen: 'rand_list(R, lo=0, hi=30)', ex: ['follow_plan([4, 5]) == [2, 15]'] }),
  fn({ en: 'Going from left to right, return the first value you meet that you have **already seen**, or `None` if all values are different. Use a set, so that 200,000 numbers are handled quickly.', hi: 'Left se right jaate hue wo pehli value return karo jo tum **pehle dekh chuke ho**, sab alag hon to `None`. Set use karo, taaki 200,000 numbers jaldi ho jaayen.', sig: 'first_seen_again(nums)', one: true, big: 'list(range(200000))', limit: 2,
    sol: c`def first_seen_again(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return x
        seen.add(x)
    return None`, gen: 'rand_list(R, lo=0, hi=15, nmax=8)', ex: ['first_seen_again([3, 1, 2, 1, 3]) == 1', 'first_seen_again([3, 1, 2]) is None'] }),
  fn({ en: '`plates` is a pile written bottom to top. Do the actions in order: a number puts that plate on top, the word "take" removes the top plate (do nothing if the pile is empty). Return the final pile.', hi: '`plates` ek dher hai, neeche se upar likha. Actions kram se karo: number us plate ko upar rakhta hai, word "take" upar wali plate hataata hai (dher khaali ho to kuch mat karo). Aakhri dher return karo.', sig: 'plate_pile(plates, actions)',
    sol: c`def plate_pile(plates, actions):
    pile = plates[:]
    for a in actions:
        if a == "take":
            if pile:
                pile.pop()
        else:
            pile.append(a)
    return pile`, gen: '(rand_list(R, lo=1, hi=9, nmax=4), [R.choice(["take", R.randint(1, 9)]) for _ in range(R.randint(0, 8))])', ex: ['plate_pile([1, 2], ["take", 7, 8, "take"]) == [1, 7]', 'plate_pile([], ["take"]) == []'] }),
  fn({ en: 'People join the back of a ticket line, and the front person is served first. `events` contains a name (joins) or "serve". Return the list of names in the order they were served ("serve" on an empty line does nothing).', hi: 'Log ticket line ke peeche judte hain, aur aage wale ka kaam pehle hota hai. `events` mein naam (judta hai) ya "serve" hai. Jis kram mein logon ka kaam hua, naamon ki list return karo (khaali line par "serve" kuch nahi karta).', sig: 'ticket_line(events)', one: true,
    sol: c`def ticket_line(events):
    line, served = [], []
    for e in events:
        if e == "serve":
            if line:
                served.append(line.pop(0))
        else:
            line.append(e)
    return served`, gen: '[R.choice(["serve", "asha", "ravi", "bina", "dev"]) for _ in range(R.randint(0, 9))]', ex: ['ticket_line(["asha", "ravi", "serve", "bina", "serve"]) == ["asha", "ravi"]', 'ticket_line(["serve"]) == []'] }),
  fn({ en: '**Treasure hunt.** `next_clue[i]` is the number of the clue you go to after clue i, or −1 when the hunt ends. Starting at clue `start`, return the list of clue numbers you visit in order. (This is a linked list in disguise. The tests never go in circles.)', hi: '**Treasure hunt.** `next_clue[i]` wo clue number hai jahan clue i ke baad jaate ho, ya −1 jab hunt khatam. Clue `start` se shuru karke jin clue numbers par jaate ho unki list kram se return karo. (Ye chhupi hui linked list hai. Tests kabhi gol nahi ghoomte.)', sig: 'follow_clues(next_clue, start)',
    sol: c`def follow_clues(next_clue, start):
    path = []
    while start != -1:
        path.append(start)
        start = next_clue[start]
    return path`, gen: '(lambda n: (lambda order: ([order[order.index(i) + 1] if order.index(i) + 1 < n else -1 for i in range(n)], R.randrange(n)))(R.sample(range(n), n)))(R.randint(1, 8))', ex: ['follow_clues([2, -1, 1], 0) == [0, 2, 1]', 'follow_clues([-1], 0) == [0]'] }),
);
