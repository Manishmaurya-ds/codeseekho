// DSA › Chapter 0 › Lists 1: create, read, change, grow, shrink, walk.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('zero-lists', '0.10 Lists, part 1: your first data structure', '0.10 Lists, part 1: tumhara pehla data structure',
  p(`A **list** keeps many values in order under one name: \`temps = [31, 28, 35]\`. It is the most important data structure in Python; stacks, queues, heaps, matrices and even graphs are built with it.

Indexes and slices work exactly as for strings: \`temps[0]\` is 31, \`temps[-1]\` is 35, \`temps[:2]\` is \`[31, 28]\`, \`len(temps)\` is 3.

**The big difference:** a list **can be changed**. \`temps[1] = 30\` puts a new value at index 1.`,
    `**List** kai values ko kram mein ek naam ke neeche rakhti hai: \`temps = [31, 28, 35]\`. Ye Python ka sabse zaroori data structure hai; stacks, queues, heaps, matrices, yahan tak ki graphs isi se bante hain.

Indexes aur slices bilkul strings jaise hain: \`temps[0]\` 31, \`temps[-1]\` 35, \`temps[:2]\` \`[31, 28]\`, \`len(temps)\` 3.

**Bada fark:** list **badal sakti hai**. \`temps[1] = 30\` index 1 par nayi value rakhta hai.`),
  h('The operations, and how fast they are', 'Operations, aur wo kitne tez hain'),
  p(`| Code | What it does | Speed for n items |
|---|---|---|
| \`a[i]\`, \`a[i] = x\` | read / change one place | at once |
| \`a.append(x)\` | add at the end | at once |
| \`a.pop()\` | remove and return the last | at once |
| \`a.pop(0)\`, \`a.insert(0, x)\` | at the front | up to n steps: everybody moves |
| \`a.insert(i, x)\` | put x before index i | up to n steps |
| \`a.remove(x)\` | delete the first x (error if none) | up to n steps |
| \`x in a\` | is it inside? | up to n steps |
| \`a.index(x)\`, \`a.count(x)\` | first position / how many | up to n steps |
| \`len(a)\` | number of items | at once |
| \`sum(a)\`, \`min(a)\`, \`max(a)\` | over all items | n steps |

Why is the front so slow? Imagine a row of people on numbered chairs. If someone leaves the last chair, nobody moves. If someone leaves the **first** chair, everyone moves one chair forward.`,
    `| Code | Kya karta hai | n items par speed |
|---|---|---|
| \`a[i]\`, \`a[i] = x\` | ek jagah padho / badlo | turant |
| \`a.append(x)\` | ant mein jodo | turant |
| \`a.pop()\` | aakhri hatao aur return karo | turant |
| \`a.pop(0)\`, \`a.insert(0, x)\` | aage ke sire par | n steps tak: sab khisakte hain |
| \`a.insert(i, x)\` | index i se pehle x rakho | n steps tak |
| \`a.remove(x)\` | pehla x hatao (na ho to error) | n steps tak |
| \`x in a\` | andar hai kya? | n steps tak |
| \`a.index(x)\`, \`a.count(x)\` | pehli position / kitni baar | n steps tak |
| \`len(a)\` | items ki ginti | turant |
| \`sum(a)\`, \`min(a)\`, \`max(a)\` | sab items par | n steps |

Aage ka sira itna dheema kyun? Number wali kursiyon par logon ki line socho. Aakhri kursi se koi uthe to koi nahi hilta. **Pehli** kursi se koi uthe to sab ek kursi aage khisakte hain.`),
  ex('A list grows, shrinks and changes', 'List badhti, ghatti aur badalti hai', c`queue = ["Asha", "Ravi"]
queue.append("Bina")
print(queue)
queue.insert(1, "Dev")          # Dev goes before index 1
print(queue)
last = queue.pop()
print(last, queue)
first = queue.pop(0)
print(first, queue)
queue[0] = "DEV"
print(queue, len(queue), "Ravi" in queue)`,
    `| after | queue |
|---|---|
| start | Asha, Ravi |
| append Bina | Asha, Ravi, Bina |
| insert Dev at 1 | Asha, Dev, Ravi, Bina |
| pop() | Asha, Dev, Ravi (gives back Bina) |
| pop(0) | Dev, Ravi (gives back Asha) |
| queue[0] = "DEV" | DEV, Ravi |

\`append\` + \`pop()\` = a **stack** (last in, first out). \`append\` + \`pop(0)\` = a **queue** (first in, first out), only slow. You already know two data structures.`,
    `| iske baad | queue |
|---|---|
| shuru | Asha, Ravi |
| append Bina | Asha, Ravi, Bina |
| insert Dev at 1 | Asha, Dev, Ravi, Bina |
| pop() | Asha, Dev, Ravi (Bina wapas mila) |
| pop(0) | Dev, Ravi (Asha wapas mili) |
| queue[0] = "DEV" | DEV, Ravi |

\`append\` + \`pop()\` = **stack** (jo aakhir mein aaya pehle nikla). \`append\` + \`pop(0)\` = **queue** (jo pehle aaya pehle nikla), bas dheema. Tum do data structures jaan chuke ho.`),
  h('Two ways to walk through a list', 'List par chalne ke do tareeke'),
  p(`- \`for x in a:\` gives the **values**. Use it when positions don't matter.
- \`for i in range(len(a)):\` gives the **indexes**. Use it when you need the position, the neighbours \`a[i - 1]\`, \`a[i + 1]\`, or when you want to **change** the list: \`a[i] = …\`.
- \`for i, x in enumerate(a):\` gives both.

Changing \`x\` does not change the list, because \`x\` is only a name for the value: \`for x in a: x = 0\` leaves the list as it was.`,
    `- \`for x in a:\` **values** deta hai. Tab use karo jab position se matlab na ho.
- \`for i in range(len(a)):\` **indexes** deta hai. Tab use karo jab position, padosi \`a[i - 1]\`, \`a[i + 1]\` chahiye, ya list ko **badalna** ho: \`a[i] = …\`.
- \`for i, x in enumerate(a):\` dono deta hai.

\`x\` badalne se list nahi badalti, kyunki \`x\` sirf value ka naam hai: \`for x in a: x = 0\` list ko waisi hi chhodta hai.`),
  ex('Building a new list and changing in place', 'Nayi list banana aur wahin badalna', c`marks = [55, 91, 38, 74]

passed = []                      # start empty, append what you want
for m in marks:
    if m >= 40:
        passed.append(m)
print(passed, marks)

for i in range(len(marks)):      # change the list itself
    marks[i] += 5
print(marks)

for x in marks:                  # this changes nothing
    x = 0
print(marks)`,
    `- "Empty list + loop + append" is how you build almost every result list.
- \`marks[i] += 5\` changes the place inside the list. This is called working **in place**: no second list, no extra memory.
- The last loop only moves the name \`x\` around. The list stays the same.`,
    `- "Khaali list + loop + append": lagbhag har result list aise hi banti hai.
- \`marks[i] += 5\` list ke andar wali jagah badalta hai. Ise **in place** kaam karna kehte hain: doosri list nahi, extra memory nahi.
- Aakhri loop sirf naam \`x\` ko ghumata hai. List waisi hi rehti hai.`),
  h('Two names for one list', 'Ek list ke do naam'),
  p(`\`b = a\` does **not** copy a list. Both names point to the same list, so a change through one name is visible through the other. Make a real copy with \`b = a[:]\` or \`b = list(a)\` or \`b = a.copy()\`.

The same happens when you pass a list to a function: the function gets the **same** list, not a copy. If it changes the list, the caller sees it. Sometimes you want this ("sort in place"), sometimes it is a bug.`,
    `\`b = a\` list ki copy **nahi** banata. Dono naam usi list par hain, isliye ek naam se kiya badlaav doosre se bhi dikhta hai. Asli copy \`b = a[:]\` ya \`b = list(a)\` ya \`b = a.copy()\` se banao.

List ko function mein dene par bhi yahi hota hai: function ko **wahi** list milti hai, copy nahi. Wo list badle to call karne wale ko dikhta hai. Kabhi yahi chahiye ("in place sort"), kabhi ye bug hai.`),
  ex('Shared or copied?', 'Saanjhi ya copy?', c`a = [1, 2, 3]
b = a
copy = a[:]
b.append(4)
print(a, copy)

def add_zero(items):
    items.append(0)          # changes the caller's list

def fresh_with_zero(items):
    return items + [0]       # builds a new list

add_zero(a)
print(a)
print(fresh_with_zero(copy), copy)`,
    `- \`b.append(4)\` shows up in \`a\`; \`copy\` is safe.
- \`add_zero\` returns nothing, but \`a\` has changed.
- \`items + [0]\` creates a new list, so \`copy\` stays [1, 2, 3].`,
    `- \`b.append(4)\` \`a\` mein bhi dikhta hai; \`copy\` surakshit hai.
- \`add_zero\` kuch return nahi karta, par \`a\` badal gayi.
- \`items + [0]\` nayi list banata hai, isliye \`copy\` [1, 2, 3] hi rehti hai.`),
  warn(`Never remove items from a list while you loop over it with \`for x in a:\`. The rest slides to the left and the loop jumps over the next item. Build a new list with the items you want to keep.`,
    `\`for x in a:\` se loop chalate waqt usi list se items kabhi mat hatao. Baaki left mein khisak jaate hain aur loop agla item chhod deta hai. Jo rakhna hai unki nayi list banao.`),

  quiz(
    out('a = [4, 5, 6]\na[1] = 9\na.append(7)\nprint(a, len(a))', '[4, 9, 6, 7] 4', 'One place is changed, one item is added.', 'Ek jagah badli, ek item juda.'),
    out('a = [1, 2]\nb = a\nb.append(3)\nprint(a)', '[1, 2, 3]', 'a and b are the same list.', 'a aur b ek hi list hain.'),
    out('a = [3, 1, 2]\nx = a.pop(0)\nprint(x, a)', '3 [1, 2]', 'pop(0) takes the front item.', 'pop(0) aage wala item nikaalta hai.'),
    mcq('Which operation is slow for a list with a million items?', 'Das lakh items ki list par kaunsa operation dheema hai?', ['`a.pop(0)`', '`a.pop()`', '`a.append(5)`', '`a[500000]`'], 0, 'All other items must move one place.', 'Baaki sab items ko ek jagah khisakna padta hai.'),
    out('a = [5, 6]\nfor x in a:\n    x += 1\nprint(a)', '[5, 6]', 'x is only a name for the value; the list was not touched.', 'x sirf value ka naam hai; list ko chhua nahi.'),
    out('a = [10, 20, 30, 40]\nprint(a[1:3], a[-2:])', '[20, 30] [30, 40]', 'Slices work as for strings.', 'Slices strings jaise hi hain.'),
    mcq('append + pop() gives which data structure?', 'append + pop() se kaunsa data structure banta hai?', ['stack', 'queue', 'tree'], 0, 'Last in, first out.', 'Jo aakhir mein aaya, pehle nikla.'),
  ),

  h('Practice: lists', 'Practice: lists'),
  fn({ en: 'Return the first, the middle (index n // 2) and the last item as a new list. The list is not empty.', hi: 'Pehla, beech wala (index n // 2) aur aakhri item nayi list mein return karo. List khaali nahi hai.', sig: 'three_views(a)', one: true, sol: c`def three_views(a):
    return [a[0], a[len(a) // 2], a[-1]]`, gen: 'rand_list(R, R.randint(1, 9))', ex: ['three_views([4, 7, 2, 9]) == [4, 2, 9]', 'three_views([5]) == [5, 5, 5]'] }),
  fn({ en: 'Return the list of all items at positions 0, k, 2k, … (k ≥ 1), using a loop.', hi: 'Positions 0, k, 2k, … (k ≥ 1) ke items ki list loop se return karo.', sig: 'every_kth(a, k)', forbid: ['::'], sol: c`def every_kth(a, k):
    out = []
    for i in range(0, len(a), k):
        out.append(a[i])
    return out`, gen: '(rand_list(R), R.randint(1, 4))', ex: ['every_kth([5, 6, 7, 8, 9], 2) == [5, 7, 9]'] }),
  fn({ en: 'Return the list of **differences** between neighbours: a[1] − a[0], a[2] − a[1], …', hi: 'Padosiyon ke **fark** ki list return karo: a[1] − a[0], a[2] − a[1], …', sig: 'steps_between(a)', one: true, sol: c`def steps_between(a):
    out = []
    for i in range(1, len(a)):
        out.append(a[i] - a[i - 1])
    return out`, gen: 'rand_list(R)', ex: ['steps_between([3, 8, 6]) == [5, -2]', 'steps_between([4]) == []'] }),
  fn({ en: 'Change the list **in place**: swap the first item with the second, the third with the fourth, and so on. If the length is odd, the last item stays. Return nothing.', hi: 'List ko **in place** badlo: pehla-doosra, teesra-chautha, aise hi adla-badli. Length odd ho to aakhri item wahin. Kuch return mat karo.', sig: 'swap_pairs_in_list(a)', one: true, mutate: 0, sol: c`def swap_pairs_in_list(a):
    for i in range(0, len(a) - 1, 2):
        a[i], a[i + 1] = a[i + 1], a[i]`, gen: 'rand_list(R, R.randint(1, 9))', ex: ['swap_pairs_in_list([1, 2, 3, 4, 5]) == [2, 1, 4, 3, 5]'] }),
  fn({ en: 'Turn around only the part of the list from index `i` to index `j` (both included), **in place**, with two pointers (no `reverse`, `reversed`, slicing). The rest stays. Both indexes exist. Return nothing.', hi: 'List ka sirf index `i` se index `j` tak ka hissa (dono shaamil) do pointers se **in place** ulta karo (`reverse`, `reversed`, slicing nahi). Baaki waisa hi rahe. Dono index maujood hain. Kuch return mat karo.', sig: 'flip_part(a, i, j)', mutate: 0, forbid: ['reverse', 'reversed', '::'], sol: c`def flip_part(a, i, j):
    left, right = i, j
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1`, gen: '(lambda a: (a, *sorted(R.choices(range(len(a)), k=2))))(rand_list(R, R.randint(1, 9)))', ex: ['flip_part([1, 2, 3, 4, 5], 1, 3) == [1, 4, 3, 2, 5]', 'flip_part([7, 8], 0, 0) == [7, 8]'] }),
  fn({ en: 'Remove **all** items equal to `x` and return a new list (order stays).', hi: '`x` ke barabar **sab** items hatakar nayi list return karo (kram wahi).', sig: 'drop_all(a, x)', sol: c`def drop_all(a, x):
    out = []
    for item in a:
        if item != x:
            out.append(item)
    return out`, gen: '(rand_list(R, lo=0, hi=4), R.randint(0, 4))', ex: ['drop_all([3, 5, 3, 3, 7], 3) == [5, 7]'] }),
  fn({ en: 'Insert `x` into a list that is already sorted from small to large, so that it stays sorted. Find the place yourself with a loop, then build the new list with slices. Equal values: before or after gives the same list.', hi: '`x` ko chhote se bade sorted list mein aise daalo ki wo sorted rahe. Jagah loop se khud dhoondho, phir slices se nayi list banao.', sig: 'put_in_place(a, x)', forbid: ['sort', 'sorted', 'bisect'], sol: c`def put_in_place(a, x):
    i = 0
    while i < len(a) and a[i] < x:
        i += 1
    return a[:i] + [x] + a[i:]`, gen: '(sorted(rand_list(R)), R.randint(-20, 20))', ex: ['put_in_place([2, 5, 9], 6) == [2, 5, 6, 9]', 'put_in_place([], 1) == [1]'], hint: ['The order of the two questions in the while matters: first check i < len(a).', 'while ke do sawaalon ka kram zaroori hai: pehle i < len(a) check karo.'] }),
  fn({ en: 'Two lists have the same length. Return a new list that takes items in turn: a[0], b[0], a[1], b[1], …', hi: 'Do lists ki length barabar hai. Nayi list return karo jo baari-baari items le: a[0], b[0], a[1], b[1], …', sig: 'zip_up(a, b)', sol: c`def zip_up(a, b):
    out = []
    for i in range(len(a)):
        out.append(a[i])
        out.append(b[i])
    return out`, gen: '(lambda n: (rand_list(R, n), rand_list(R, n)))(R.randint(1, 6))', cases: '[([], [])]', ex: ['zip_up([1, 2], [8, 9]) == [1, 8, 2, 9]'] }),
  fn({ en: 'Move all zeros to the **front** and keep the order of the other numbers. Return a new list.', hi: 'Sab zeros ko **aage** le jao aur baaki numbers ka kram wahi rakho. Nayi list return karo.', sig: 'zeros_first(a)', one: true, sol: c`def zeros_first(a):
    zeros = []
    rest = []
    for x in a:
        if x == 0:
            zeros.append(x)
        else:
            rest.append(x)
    return zeros + rest`, gen: 'rand_list(R, lo=0, hi=3)', ex: ['zeros_first([4, 0, 7, 0]) == [0, 0, 4, 7]'] }),
  fn({ en: 'Return the list of indexes at which the value is **larger than all values before it** (index 0 always counts). For an empty list return `[]`.', hi: 'Un indexes ki list return karo jahan value **apne se pehle ki sab values se badi** hai (index 0 hamesha). Khaali list ke liye `[]`.', sig: 'record_days(a)', one: true, sol: c`def record_days(a):
    days = []
    best = None
    for i, x in enumerate(a):
        if best is None or x > best:
            days.append(i)
            best = x
    return days`, gen: 'rand_list(R)', ex: ['record_days([4, 2, 7, 7, 9]) == [0, 2, 4]'] }),
  fn({ en: 'Cut the list into pieces of length `k` (k ≥ 1); the last piece may be shorter. Return a list of lists.', hi: 'List ko `k` lambai (k ≥ 1) ke tukdon mein kaato; aakhri tukda chhota ho sakta hai. Lists ki list return karo.', sig: 'cut_into(a, k)', sol: c`def cut_into(a, k):
    pieces = []
    for i in range(0, len(a), k):
        pieces.append(a[i:i + k])
    return pieces`, gen: '(rand_list(R), R.randint(1, 4))', ex: ['cut_into([1, 2, 3, 4, 5], 2) == [[1, 2], [3, 4], [5]]'] }),
  fn({ en: 'Return the largest sum of `k` neighbouring items (1 ≤ k ≤ length). Try every start position and add up the slice. (Later the **sliding window** makes this fast.)', hi: '`k` saath-saath wale items ka sabse bada jod return karo (1 ≤ k ≤ length). Har shuruaat try karo aur slice ka jod karo. (Baad mein **sliding window** ise tez banayega.)', sig: 'best_k_sum(a, k)', sol: c`def best_k_sum(a, k):
    best = sum(a[:k])
    for i in range(1, len(a) - k + 1):
        s = sum(a[i:i + k])
        if s > best:
            best = s
    return best`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 9)))', ex: ['best_k_sum([2, 9, 1, 7], 2) == 11', 'best_k_sum([-3, -1], 1) == -1'] }),
  fn({ en: 'A list has lost one number: it should contain every number from 1 to n once (n = length + 1), in any order. Return the missing number using sums, no `in`.', hi: 'List se ek number kho gaya: usme 1 se n tak har number ek baar hona chahiye tha (n = length + 1), kisi bhi kram mein. Khoya number sums se return karo, `in` se dhoondhe bina.', sig: 'lost_number(a)', one: true, sol: c`def lost_number(a):
    n = len(a) + 1
    return n * (n + 1) // 2 - sum(a)`, gen: '(lambda n: (lambda x: [y for y in R.sample(range(1, n + 1), n) if y != x])(R.randint(1, n)))(R.randint(1, 12))', ex: ['lost_number([3, 1, 4]) == 2', 'lost_number([]) == 1'] }),
  fn({ en: 'Repair the function: it should return a list without the negative numbers, but it removes items while looping and leaves some behind.', hi: 'Function theek karo: ise negative numbers ke bina list return karni hai, par wo loop ke dauraan items hataata hai aur kuch chhoot jaate hain.', sig: 'without_negatives(a)', one: true, starter: 'def without_negatives(a):\n    for x in a:\n        if x < 0:\n            a.remove(x)\n    return a\n', sol: c`def without_negatives(a):
    out = []
    for x in a:
        if x >= 0:
            out.append(x)
    return out`, gen: 'rand_list(R, lo=-5, hi=5)', cases: '[[-1, -2, 3, -4, -5]]', ex: ['without_negatives([-1, -2, 3]) == [3]'] }),
  fn({ en: '**A stack with a list.** `ops` contains numbers and the word `"pop"`. A number is pushed (append). `"pop"` removes the top number and **writes it down**; on an empty stack write down `None`. Return the list of written values.', hi: '**List se stack.** `ops` mein numbers aur word `"pop"` hain. Number push hota hai (append). `"pop"` upar wala number hata kar **likh leta hai**; khaali stack par `None` likho. Likhi hui values ki list return karo.', sig: 'stack_log(ops)', one: true, sol: c`def stack_log(ops):
    stack = []
    written = []
    for x in ops:
        if x == "pop":
            written.append(stack.pop() if stack else None)
        else:
            stack.append(x)
    return written`, gen: '[R.choice(["pop", R.randint(1, 9)]) for _ in range(R.randint(0, 10))]', ex: ['stack_log([5, 8, "pop", "pop", "pop"]) == [8, 5, None]'] }),
  fn({ en: 'Rotate the list to the **right** by `k` places and return a new list; k may be larger than the length. An empty list stays empty.', hi: 'List ko `k` jagah **right** ghumao aur nayi list return karo; k length se bada ho sakta hai. Khaali list khaali rahe.', sig: 'turn_right(a, k)', sol: c`def turn_right(a, k):
    if not a:
        return []
    k %= len(a)
    return a[len(a) - k:] + a[:len(a) - k]`, gen: '(rand_list(R), R.randint(0, 20))', ex: ['turn_right([1, 2, 3, 4], 1) == [4, 1, 2, 3]', 'turn_right([1, 2, 3], 4) == [3, 1, 2]'], hint: ['Turning by the full length changes nothing, so k % len(a) is enough. Careful with a[-0:].', 'Poori length ghumane se kuch nahi badalta, isliye k % len(a) kaafi hai. a[-0:] se bacho.'] }),
);
