// DSA › Chapter 0 › Modules a DSA student needs: math, Counter, defaultdict, deque, heapq, bisect, itertools; first look at recursion.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('zero-modules', '0.18 Useful modules, and a first look at recursion', '0.18 Kaam ke modules, aur recursion ki pehli jhalak',
  p(`A **module** is a box of ready-made tools. You open it with \`import\`. For DSA you need only a handful:

| Module | Tool | What for |
|---|---|---|
| \`math\` | \`gcd\`, \`isqrt\`, \`ceil\`, \`inf\` | number problems, "infinite" start value |
| \`collections\` | \`Counter\` | count things in one line |
| \`collections\` | \`defaultdict\` | a dict that creates missing entries itself |
| \`collections\` | \`deque\` | a line that is fast at **both** ends |
| \`heapq\` | \`heappush\`, \`heappop\` | always get the smallest at once |
| \`bisect\` | \`bisect_left\`, \`bisect_right\` | binary search in a sorted list |
| \`itertools\` | \`permutations\`, \`combinations\` | all orders, all choices |

Two ways to import: \`import math\` and then \`math.gcd(12, 18)\`, or \`from math import gcd\` and then simply \`gcd(12, 18)\`.

You'll learn **how these tools work inside** in the main course (and build them yourself). Here you only learn to use them.`,
    `**Module** bane-banaye tools ka dabba hai. Ise \`import\` se kholte ho. DSA ke liye bas kuch chahiye:

| Module | Tool | Kis liye |
|---|---|---|
| \`math\` | \`gcd\`, \`isqrt\`, \`ceil\`, \`inf\` | number problems, "infinite" shuru ki value |
| \`collections\` | \`Counter\` | ek line mein ginna |
| \`collections\` | \`defaultdict\` | dict jo na hone wali entries khud banaye |
| \`collections\` | \`deque\` | line jo **dono** siron par tez hai |
| \`heapq\` | \`heappush\`, \`heappop\` | hamesha sabse chhota turant |
| \`bisect\` | \`bisect_left\`, \`bisect_right\` | sorted list mein binary search |
| \`itertools\` | \`permutations\`, \`combinations\` | sab kram, sab chunaav |

Import ke do tareeke: \`import math\` phir \`math.gcd(12, 18)\`, ya \`from math import gcd\` phir bas \`gcd(12, 18)\`.

**Ye tools andar kaise kaam karte hain**, ye main course mein seekhoge (aur khud banaoge). Yahan sirf use karna seekho.`),
  ex('Counter and defaultdict', 'Counter aur defaultdict', c`from collections import Counter, defaultdict

c = Counter("banana")
print(c["a"], c["z"])               # a missing key counts as 0, no KeyError
print(c.most_common(2))

groups = defaultdict(list)          # a missing key starts with an empty list
for w in ["set", "stack", "tree"]:
    groups[w[0]].append(w)
print(dict(groups))`,
    `- \`Counter(anything)\` does the counting loop from part 0.14 for you.
- \`most_common(2)\` gives the two most frequent entries as \`(value, count)\`.
- \`defaultdict(list)\` calls \`list()\` for a new key, so you can append at once. \`defaultdict(int)\` starts with 0, good for counting.`,
    `- \`Counter(kuch bhi)\` part 0.14 wala ginne ka loop khud kar deta hai.
- \`most_common(2)\` do sabse zyada aane wali entries \`(value, count)\` ki tarah deta hai.
- \`defaultdict(list)\` nayi key ke liye \`list()\` bulata hai, isliye seedha append kar sakte ho. \`defaultdict(int)\` 0 se shuru, ginne ke liye accha.`),
  ex('deque: a fast waiting line', 'deque: tez line', c`from collections import deque

line = deque(["Asha", "Ravi"])
line.append("Bina")            # join at the back
print(line.popleft())          # serve at the front: at once
line.appendleft("VIP")         # even the front can grow
print(list(line), line[0], len(line))`,
    `- A list needs up to n steps for \`pop(0)\`; a deque needs one step for \`popleft()\`.
- Every BFS (shortest path in a maze) uses \`append\` and \`popleft\`.`,
    `- List ko \`pop(0)\` ke liye n steps tak lagte hain; deque ko \`popleft()\` ke liye ek.
- Har BFS (bhool-bhulaiya mein sabse chhota raasta) \`append\` aur \`popleft\` use karta hai.`),
  ex('heapq and bisect', 'heapq aur bisect', c`import heapq
from bisect import bisect_left, bisect_right

tasks = []
heapq.heappush(tasks, (3, "sweep"))
heapq.heappush(tasks, (1, "doctor"))
heapq.heappush(tasks, (2, "bank"))
while tasks:
    print(heapq.heappop(tasks))        # always the smallest one

a = [2, 5, 5, 5, 9]                    # must be sorted
print(bisect_left(a, 5), bisect_right(a, 5))
print("how many 5s:", bisect_right(a, 5) - bisect_left(a, 5))`,
    `- A heap is a normal list that the \`heapq\` functions keep in a special order. The smallest is always \`tasks[0]\`. Pairs are compared by their first part, the priority.
- \`bisect_left(a, 5)\` is the first position where 5 could stand (1), \`bisect_right\` the position after the last 5 (4). It finds them by halving, so a million items need only 20 steps.`,
    `- Heap ek normal list hai jise \`heapq\` ke functions khaas kram mein rakhte hain. Sabse chhota hamesha \`tasks[0]\`. Jodiyan pehle hisse, yaani priority, se milti hain.
- \`bisect_left(a, 5)\` pehli position hai jahan 5 aa sakta hai (1), \`bisect_right\` aakhri 5 ke baad ki position (4). Aadha karke dhoondhta hai, isliye das lakh items par sirf 20 steps.`),
  ex('math and itertools', 'math aur itertools', c`import math
from itertools import combinations, permutations

print(math.gcd(12, 18), math.isqrt(50), math.ceil(7 / 2))
best = math.inf                       # bigger than every number
for x in [7, 3, 9]:
    best = min(best, x)
print(best)
print(list(combinations("ABC", 2)))
print(["".join(p) for p in permutations("ABC")])`,
    `- \`math.isqrt(50)\` is the whole part of √50: 7. Exact, no float trouble.
- \`math.inf\` is a safe start for "smallest so far" when there is no first item yet.
- \`combinations\` = choices without order; \`permutations\` = all orders. n items have n! orders, so only use it for small n (up to 8 or so).`,
    `- \`math.isqrt(50)\` √50 ka poora hissa: 7. Exact, float ki dikkat nahi.
- \`math.inf\` "ab tak ka sabse chhota" ki surakshit shuruaat hai jab pehla item na ho.
- \`combinations\` = bina kram ke chunaav; \`permutations\` = sab kram. n items ke n! kram hote hain, isliye sirf chhote n (8 tak) ke liye.`),
  h('A first look at recursion', 'Recursion ki pehli jhalak'),
  p(`A function may call other functions; it may even call **itself**. This is called recursion, and the main course explains it slowly, with pictures. The idea in one picture: you stand in a cinema line and want to know your place. Ask the person in front of you. They ask the person in front of them. The first person says "1", and the answers come back: 2, 3, 4 …

Every recursive function needs two things:

1. a **stop**: a case so small that the answer is known,
2. a **smaller question**: the function asks itself something smaller and builds its answer from it.`,
    `Function doosre functions bula sakta hai; wo **khud ko** bhi bula sakta hai. Ise recursion kehte hain, aur main course ise tasveeron ke saath aaram se samjhata hai. Idea ek tasveer mein: cinema ki line mein khade ho aur apni jagah jaanni hai. Aage wale se poocho. Wo apne aage wale se poochta hai. Pehla kehta hai "1", aur jawab wapas aate hain: 2, 3, 4 …

Har recursive function ko do cheezein chahiye:

1. **Rukna**: itna chhota case jiska jawab pata ho,
2. **Chhota sawaal**: function khud se kuch chhota poochta hai aur usse apna jawab banata hai.`),
  ex('Counting down and adding up', 'Ulti ginti aur jod', c`def countdown(n):
    if n == 0:                 # stop
        print("Go!")
        return
    print(n)
    countdown(n - 1)           # the same job, one smaller

countdown(3)

def total(nums):
    if not nums:               # stop: nothing left
        return 0
    return nums[0] + total(nums[1:])

print(total([4, 7, 2]))`,
    `- \`countdown(3)\` prints 3 and hands the rest to \`countdown(2)\`, and so on. Without the stop it would run until a \`RecursionError\`.
- total([4, 7, 2]) = 4 + total([7, 2]) = 4 + (7 + total([2])) = 4 + (7 + (2 + total([]))) = 4 + 7 + 2 + 0 = 13.`,
    `- \`countdown(3)\` 3 print karke baaki kaam \`countdown(2)\` ko deta hai, aise hi aage. Rukne ki shart na ho to \`RecursionError\` tak chalta.
- total([4, 7, 2]) = 4 + total([7, 2]) = 4 + (7 + total([2])) = 4 + (7 + (2 + total([]))) = 4 + 7 + 2 + 0 = 13.`),
  tip(`In interviews you may usually use these modules, but the interviewer may ask: "How does it work inside?" So first learn to use them, then learn to build them.`,
    `Interviews mein ye modules aam taur par use kar sakte ho, par interviewer pooch sakta hai: "Andar kaise kaam karta hai?" Isliye pehle use karna seekho, phir banana.`),

  quiz(
    out('from collections import Counter\nprint(Counter([1, 2, 1])[1], Counter([1, 2, 1])[7])', '2 0', 'A missing key gives 0.', 'Na hone wali key 0 deti hai.'),
    mcq('Best tool for a waiting line with 100,000 people?', '100,000 logon ki line ke liye sabse accha tool?', ['`deque`', '`list` with `pop(0)`', '`set`', '`tuple`'], 0, 'Both ends work at once.', 'Dono sire turant kaam karte hain.'),
    out('import heapq\nh = [5, 1, 4]\nheapq.heapify(h)\nprint(heapq.heappop(h), heapq.heappop(h))', '1 4', 'Always the smallest that is left.', 'Hamesha bacha hua sabse chhota.'),
    out('from bisect import bisect_left\nprint(bisect_left([10, 20, 30], 25))', '2', '25 would stand at index 2.', '25 index 2 par aayega.'),
    mcq('What does every recursive function need?', 'Har recursive function ko kya chahiye?', [['a case where it stops', 'ek case jahan wo rukta hai'], ['a loop', 'ek loop'], ['a global variable', 'ek global variable']], 0, 'Otherwise it calls itself forever.', 'Warna wo khud ko hamesha bulata rahega.'),
    out('import math\nprint(math.isqrt(26), math.gcd(8, 12))', '5 4', '5² = 25 ≤ 26; 4 divides both.', '5² = 25 ≤ 26; 4 dono ko divide karta hai.'),
  ),

  h('Practice: use the tools', 'Practice: tools use karo'),
  fn({ en: 'Return the most frequent value of the list and its count as a tuple; if several are equally frequent, the smallest value. Use `Counter`.', hi: 'List ki sabse zyada aane wali value aur uski ginti tuple mein return karo; barabar hon to sabse chhoti value. `Counter` use karo.', sig: 'top_value(a)', one: true, sol: c`from collections import Counter

def top_value(a):
    count = Counter(a)
    best = min(count, key=lambda x: (-count[x], x))
    return best, count[best]`, gen: 'rand_list(R, R.randint(1, 9), lo=0, hi=4)', ex: ['top_value([4, 2, 4, 2, 9]) == (2, 2)'] }),
  fn({ en: 'Can `word` be cut out of the letters of `poster`, each letter used only as often as it is there? Compare two Counters (or subtract them).', hi: 'Kya `word` `poster` ke letters se kaat kar ban sakta hai, har letter utni hi baar jitna wahan hai? Do Counters milao (ya ghatao).', sig: 'cut_out(word, poster)', sol: c`from collections import Counter

def cut_out(word, poster):
    return not (Counter(word) - Counter(poster))`, gen: '(rand_str(R, R.randint(0, 5), "abc"), rand_str(R, R.randint(0, 8), "abc"))', ex: ['cut_out("noon", "onion") == True', 'cut_out("nooo", "onion") == False'], hint: ['Counter subtraction keeps only positive counts: what is missing.', 'Counter ghatane par sirf positive ginti bachti hai: jo kam pad raha hai.'] }),
  fn({ en: 'Hot potato: the names stand in a circle and pass a potato. After `k` passes (k ≥ 1) the person who has it leaves; the next person starts with the potato. The first name starts. Return the last person left. Use a `deque`: a pass moves the front person to the back.', hi: 'Hot potato: naam gol ghere mein khade hain aur aalu aage dete hain. `k` baar dene ke baad (k ≥ 1) jiske paas aalu ho wo bahar; agla aalu se shuru karta hai. Pehla naam shuru karta hai. Aakhri bacha insaan return karo. `deque` use karo: ek pass aage wale ko peeche bhejta hai.', sig: 'potato_winner(names, k)', sol: c`from collections import deque

def potato_winner(names, k):
    circle = deque(names)
    while len(circle) > 1:
        for _ in range(k):
            circle.append(circle.popleft())
        circle.popleft()
    return circle[0]`, gen: '(R.sample("abcdefghij", R.randint(1, 9)), R.randint(1, 7))', ex: ['potato_winner(["a", "b", "c"], 1) == "c"', 'potato_winner(["x"], 5) == "x"'] }),
  fn({ en: 'Return the `k` smallest numbers in increasing order by pushing everything into a heap and popping k times. k is at most the length.', hi: '`k` sabse chhote numbers badhte kram mein return karo: sab heap mein daalo aur k baar pop karo. k length se zyada nahi.', sig: 'k_cheapest(prices, k)', forbid: ['sort', 'sorted'], sol: c`import heapq

def k_cheapest(prices, k):
    heap = []
    for x in prices:
        heapq.heappush(heap, x)
    return [heapq.heappop(heap) for _ in range(k)]`, gen: '(lambda a: (a, R.randint(0, len(a))))(rand_list(R))', ex: ['k_cheapest([7, 2, 9, 4], 2) == [2, 4]'] }),
  fn({ en: '`marks` is sorted. How many marks lie from `low` to `high`, both included? Use `bisect`, no loop.', hi: '`marks` sorted hai. `low` se `high` tak (dono shaamil) kitne marks hain? `bisect` use karo, loop nahi.', sig: 'marks_between(marks, low, high)', forbid: ['for', 'while', 'sum'], sol: c`from bisect import bisect_left, bisect_right

def marks_between(marks, low, high):
    return bisect_right(marks, high) - bisect_left(marks, low)`, gen: '(lambda a: (sorted(rand_list(R, lo=0, hi=20)), a, a + R.randint(0, 9)))(R.randint(0, 20))', ex: ['marks_between([35, 40, 40, 71, 90], 40, 71) == 3'] }),
  fn({ en: 'Return how many **teams of three** from the list of strengths have a total strength divisible by `m`. Use `combinations`.', hi: 'Strengths ki list se **teen ki kitni teams** ka kul jod `m` se divide hota hai, return karo. `combinations` use karo.', sig: 'teams_divisible(strength, m)', sol: c`from itertools import combinations

def teams_divisible(strength, m):
    return sum(1 for team in combinations(strength, 3) if sum(team) % m == 0)`, gen: '(rand_list(R, lo=1, hi=9), R.randint(1, 5))', ex: ['teams_divisible([1, 2, 3, 6], 3) == 2'] }),
  fn({ en: 'Reduce a fraction: return `(a, b)` for the fraction num/den in lowest terms (both > 0). Use `math.gcd`.', hi: 'Fraction ko chhota karo: num/den (dono > 0) ko lowest terms mein `(a, b)` return karo. `math.gcd` use karo.', sig: 'lowest_terms(num, den)', sol: c`import math

def lowest_terms(num, den):
    g = math.gcd(num, den)
    return num // g, den // g`, gen: '(lambda g: (g * R.randint(1, 20), g * R.randint(1, 20)))(R.randint(1, 9))', ex: ['lowest_terms(12, 18) == (2, 3)'] }),
  h('Practice: first recursion', 'Practice: pehli recursion'),
  fn({ en: 'Return n + (n − 1) + … + 1 **recursively**, without a loop (n ≥ 0).', hi: 'n + (n − 1) + … + 1 **recursion** se return karo, loop ke bina (n ≥ 0).', sig: 'add_down(n)', one: true, forbid: ['for', 'while', 'sum'], sol: c`def add_down(n):
    if n == 0:
        return 0
    return n + add_down(n - 1)`, gen: 'R.randint(0, 200)', ex: ['add_down(4) == 10', 'add_down(0) == 0'] }),
  fn({ en: 'Count how often `x` occurs in the list, recursively: look at the first item, ask yourself about the rest.', hi: 'List mein `x` kitni baar hai, recursion se gino: pehla item dekho, baaki ke baare mein khud se poocho.', sig: 'how_often(a, x)', forbid: ['for', 'while', 'count'], sol: c`def how_often(a, x):
    if not a:
        return 0
    first = 1 if a[0] == x else 0
    return first + how_often(a[1:], x)`, gen: '(rand_list(R, lo=0, hi=3), R.randint(0, 3))', ex: ['how_often([4, 1, 4], 4) == 2'] }),
  fn({ en: 'Return the text backwards, recursively: the last letter first, then the rest backwards.', hi: 'Text ulta return karo, recursion se: pehle aakhri letter, phir baaki ulta.', sig: 'say_backwards(s)', one: true, forbid: ['for', 'while', 'reversed', '::'], sol: c`def say_backwards(s):
    if s == "":
        return ""
    return s[-1] + say_backwards(s[:-1])`, gen: 'rand_str(R, R.randint(0, 9), "abc")', ex: ['say_backwards("heap") == "paeh"'] }),
  h('Practice: fast input', 'Practice: tez input'),
  prog({ en: 'Large inputs are read faster with `import sys` and `data = sys.stdin.read().split()`: all words of the whole input in one list. The first number is `n`, then n numbers follow (over several lines). Print how many **different** numbers there are and the most frequent number (the smallest if equal).', hi: 'Bade inputs `import sys` aur `data = sys.stdin.read().split()` se tez padhe jaate hain: poore input ke sab words ek list mein. Pehla number `n`, phir n numbers (kai lines mein). Kitne **alag** numbers hain aur sabse zyada aane wala number (barabar ho to chhota) print karo.', inputs: ['6\n4 2 4\n9 2\n7'], gen: '(lambda n: f"{n}\\n" + "".join(str(R.randint(0, 6)) + R.choice([" ", "\\n"]) for _ in range(n)))(R.randint(1, 12))', sol: c`import sys
from collections import Counter

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n + 1]))
count = Counter(nums)
best = min(count, key=lambda x: (-count[x], x))
print(len(count), best)` }),
);
