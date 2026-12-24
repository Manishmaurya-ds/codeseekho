// DSA › Sorting › 7. Sorting and selection, deeper. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
const CHAIN = c`class Node:
    def __init__(self, x):
        self.x, self.prev, self.next = x, None, None


class Chain:
    """A doubly linked list with two guard nodes: head and tail."""

    def __init__(self, items=()):
        self.head, self.tail = Node(None), Node(None)
        self.head.next, self.tail.prev = self.tail, self.head
        for x in items:
            node = Node(x)
            node.prev, node.next = self.tail.prev, self.tail
            node.prev.next = self.tail.prev = node


def show(chain):
    """Values forwards; checks the backward links too."""
    out, node = [], chain.head.next
    while node is not chain.tail:
        assert node.prev.next is node and node.next.prev is node, "broken links"
        out.append(node.x)
        node = node.next
    return out


def nodes(chain):
    out, node = set(), chain.head.next
    while node is not chain.tail:
        out.add(id(node))
        node = node.next
    return out
`;

export default lesson('sorting-deeper', 'Sorting and selection: the deeper questions', 'Sorting aur selection: gehre sawaal',
  p(`You know how merge sort, quick sort, heap sort and radix sort work. Now come the questions that separate "I can use it" from "I understand it": What can go wrong? How can one **attack** quick sort? How do you prove that an output is really sorted? And do you need to sort at all if you only want the median?

**Which algorithm for what?**

| Data | Good choice | Why |
|---|---|---|
| fewer than about 50 elements, or almost sorted | insertion sort | tiny overhead; O(n + number of inversions) |
| general comparable objects | merge sort (Python's Timsort) | O(n log n) always, **stable** |
| numbers in an array, little memory | quick sort with random pivots | fast in practice, in place |
| a guarantee and no extra memory | heap sort | O(n log n) worst case, O(1) memory |
| integers from a small range, bytes | counting / bucket sort | O(n + N) |
| 32-bit integers, fixed-length keys | radix sort | O(d · (n + N)) |
| long strings | multi-key quick sort or radix sort | compares characters, not whole strings again and again |
| data on a disk | external merge sort | reads long pieces one after the other |`,
    `Tum jaante ho merge sort, quick sort, heap sort aur radix sort kaise chalte hain. Ab wo sawaal jo "use kar sakta hoon" ko "samajhta hoon" se alag karte hain: Kya galat ho sakta hai? Quick sort par **hamla** kaise karein? Kaise saabit karein ki output sach mein sorted hai? Aur sirf median chahiye to kya sort karna zaroori hai?

**Kiske liye kaunsa algorithm?**

| Data | Accha chunaav | Kyun |
|---|---|---|
| lagbhag 50 se kam elements, ya lagbhag sorted | insertion sort | bahut kam overhead; O(n + inversions ki ginti) |
| aam comparable objects | merge sort (Python ka Timsort) | hamesha O(n log n), **stable** |
| array mein numbers, kam memory | random pivots wala quick sort | practice mein tez, in place |
| guarantee aur extra memory nahi | heap sort | worst case O(n log n), O(1) memory |
| chhoti range ke integers, bytes | counting / bucket sort | O(n + N) |
| 32-bit integers, pakki length ki keys | radix sort | O(d · (n + N)) |
| lambi strings | multi-key quick sort ya radix sort | characters compare, baar-baar poori strings nahi |
| disk par data | external merge sort | lambe tukde ek ke baad ek padhta hai |`),

  h('The limit: why not faster than n log n?', 'Seema: n log n se tez kyun nahi?'),
  p(`An algorithm that only **compares** is a decision tree: each comparison has two answers. With k comparisons it can distinguish at most **2ᵏ** cases. But n different elements can stand in **n!** orders, and each needs a different treatment. So 2ᵏ ≥ n!, that is k ≥ log₂(n!) ≈ n log₂ n − 1.44 n. No trick can beat that.

Counting sort and radix sort are faster because they don't compare; they use the keys as **addresses**.

**Quick sort is random, but reliable.** With a random pivot, half of all choices are "good": both sides get at least a quarter. After a good split the size is at most 3/4, so an element can be in at most log₄⸝₃ n ≈ 2.4 · log₂ n good splits. On average every second split is good. The chance that some element of a million needs, say, ten times the average is smaller than the chance of a computer error.`,
    `Jo algorithm sirf **compare** karta hai wo decision tree hai: har comparison ke do jawab. k comparisons se zyada se zyada **2ᵏ** cases alag kar sakta hai. Par n alag elements **n!** kram mein ho sakte hain, aur har ek ko alag ilaaj chahiye. Yaani 2ᵏ ≥ n!, matlab k ≥ log₂(n!) ≈ n log₂ n − 1.44 n. Koi trick ise nahi hara sakti.

Counting sort aur radix sort tez hain kyunki wo compare nahi karte; keys ko **address** ki tarah use karte hain.

**Quick sort random hai, par bharosemand.** Random pivot ke saath aadhe chunaav "acche" hain: dono taraf kam se kam ek chauthai. Acche split ke baad size zyada se zyada 3/4, yaani element zyada se zyada log₄⸝₃ n ≈ 2.4 · log₂ n acche splits mein ho sakta hai. Ausatan har doosra split accha. Das lakh mein se kisi element ko ausat se das guna lagne ka chance computer ki galti se bhi kam hai.`),
  ex('Experiment: when does insertion sort win?', 'Experiment: insertion sort kab jeet-ta hai?', c`import random

class Num:
    steps = 0

    def __init__(self, x):
        self.x = x

    def __lt__(self, other):
        Num.steps += 1
        return self.x < other.x

def insertion(a):
    for i in range(1, len(a)):
        x, j = a[i], i
        while j and x < a[j - 1]:
            a[j] = a[j - 1]
            j -= 1
        a[j] = x

def quick(a, choose):
    if len(a) < 2:
        return a
    pivot = a[choose(len(a))]
    less, equal, more = [], [], []
    for y in a:
        (less if y < pivot else more if pivot < y else equal).append(y)
    return quick(less, choose) + equal + quick(more, choose)

def steps(sort, data):
    a = [Num(x) for x in data]
    Num.steps = 0
    sort(a)
    return Num.steps

R = random.Random(1)
first = lambda a: quick(a, lambda n: 0)
rand = lambda a: quick(a, lambda n: R.randrange(n))
print(f"{'data':>14} {'n':>5} {'insertion':>10} {'quick, first':>13} {'quick, random':>14}")
for n in (8, 32, 200):
    shuffled = R.sample(range(n), n)
    almost = list(range(n))
    almost[n // 2], almost[n // 2 + 1] = almost[n // 2 + 1], almost[n // 2]
    for name, data in (("random", shuffled), ("almost sorted", almost), ("reversed", list(range(n, 0, -1)))):
        print(f"{name:>14} {n:5} {steps(insertion, data):10} {steps(first, data):13} {steps(rand, data):14}")`,
    `- Random data: for n = 8 insertion sort needs the fewest steps; for n = 200 quick sort is far ahead. Good libraries switch to insertion sort for small pieces.
- Almost sorted: insertion sort needs about n steps. Quick sort with the **first** element as pivot falls into its worst case, n²/2 and more.
- With a random pivot no data is bad. That's the point of chance: the enemy can't prepare.`,
    `- Random data: n = 8 par insertion sort ko sabse kam kadam; n = 200 par quick sort bahut aage. Acchi libraries chhote tukdon ke liye insertion sort par aa jaati hain.
- Lagbhag sorted: insertion sort ko lagbhag n kadam. **Pehle** element ke pivot wala quick sort apne worst case mein girta hai, n²/2 aur zyada.
- Random pivot ke saath koi data bura nahi. Kismat ka yahi faayda: dushman taiyaari nahi kar sakta.`),

  h('Selection: the k-th smallest without sorting', 'Selection: bina sort kiye k-va sabse chhota'),
  p(`**Quick select**: split like quick sort, but continue only in the part that contains position k. Expected work: n + 3n/4 + 9n/16 + … = O(n). In the worst case still O(n²).

There's a version with a **guarantee**, the *median of medians*:

1. Divide the elements into groups of 5 and take the median of each group.
2. Find the median of these n/5 medians **with the same algorithm** (recursively). It's the pivot.

Why is it good? Half of the groups have a median below the pivot, and each of them contributes 3 elements that are smaller: about 3n/10. So at most 7n/10 elements remain. T(n) = T(n/5) + T(7n/10) + O(n), and because 1/5 + 7/10 = 9/10 < 1, the sum is a geometric series: **O(n)**.

With it quick sort could be made O(n log n) in the worst case, too. In practice the constants are too large; random pivots win.`,
    `**Quick select**: quick sort jaisa baanto, par sirf us hisse mein aage jao jisme position k hai. Expected kaam: n + 3n/4 + 9n/16 + … = O(n). Worst case phir bhi O(n²).

**Guarantee** wala version bhi hai, *median of medians*:

1. Elements ko 5-5 ke groups mein baanto aur har group ka median lo.
2. In n/5 medians ka median **isi algorithm se** (recursively) nikaalo. Wahi pivot.

Ye accha kyun? Aadhe groups ka median pivot se neeche, aur har ek 3 chhote elements deta hai: lagbhag 3n/10. Yaani zyada se zyada 7n/10 bachte hain. T(n) = T(n/5) + T(7n/10) + O(n), aur kyunki 1/5 + 7/10 = 9/10 < 1, jod geometric series hai: **O(n)**.

Isse quick sort bhi worst case mein O(n log n) ban sakta hai. Practice mein constants bahut bade; random pivots jeette hain.`),
  tip(`**Decorate, sort, undecorate** makes any sorting algorithm stable: sort the pairs (key, original index). It also works when a sorting function has no \`key\` parameter.`,
    `**Decorate, sort, undecorate** kisi bhi sorting algorithm ko stable bana deta hai: (key, asli index) pairs sort karo. Tab bhi chalta hai jab sorting function mein \`key\` parameter na ho.`),
  warn(`"The output is sorted" doesn't prove a sorting program right. \`return [0] * n\` always gives a sorted list. You must also check that it's a **rearrangement** of the input.`,
    `"Output sorted hai" se sorting program sahi saabit nahi hota. \`return [0] * n\` hamesha sorted list deta hai. Ye bhi jaancho ki wo input ka hi **rearrangement** hai.`),

  quiz(
    mcq('n = 13 elements, merge sort splits into halves (rounded). How many levels does the recursion have below the top?', 'n = 13 elements, merge sort aadha-aadha (round karke) baant-ta hai. Upar ke neeche recursion ke kitne levels?', ['4', '3', '13', '6'], 0, '⌈log₂ 13⌉ = 4: 13 → 7 → 4 → 2 → 1. For any n the height is ⌈log₂ n⌉, and each level costs O(n): so O(n log n) even if n is no power of two.', '⌈log₂ 13⌉ = 4: 13 → 7 → 4 → 2 → 1. Kisi bhi n ke liye height ⌈log₂ n⌉, har level O(n): isliye n power of two na ho tab bhi O(n log n).'),
    mcq('In a drawing of the merge sort tree: what happens on the way down, what on the way up?', 'Merge sort tree ki drawing mein: neeche jaate waqt kya hota hai, upar aate waqt kya?', [['Down: dividing (a recursive call); up: a sorted part is returned for merging', 'Neeche: baantna (recursive call); upar: sorted hissa merge ke liye lautta hai'], ['Down: merging; up: dividing', 'Neeche: merge; upar: baantna'], ['Both ways: comparing', 'Dono: comparing']], 0, 'All real work happens on the way up.', 'Asli kaam upar aate waqt hota hai.'),
    mcq('When is merge sort stable?', 'Merge sort stable kab hai?', [['If on equality the element of the left part is taken first', 'Jab barabari par left hisse ka element pehle liya jaaye'], ['Always, however it is written', 'Hamesha, kaise bhi likho'], ['Never', 'Kabhi nahi']], 0, 'So the merge test must be "right < left → take right, otherwise left". This holds for lists and for linked lists.', 'Yaani merge test "right < left → right lo, warna left". Lists aur linked lists dono ke liye.'),
    mcq('Quick sort takes the **middle** element as pivot. Running time on an already sorted list?', 'Quick sort **beech** ka element pivot leta hai. Pehle se sorted list par time?', ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'], 0, 'The middle of a sorted list is its median: perfect halves. But there are other lists that are bad for this rule; you will build one.', 'Sorted list ka beech uska median hai: perfect aadhe. Par is rule ke liye buri lists bhi hain; ek tum banaoge.'),
    mcq('Quick sort always takes the median of the **last 5** elements as pivot. Worst case?', 'Quick sort hamesha **aakhri 5** elements ka median pivot leta hai. Worst case?', ['O(n²)', 'O(n log n)', 'O(n)', 'O(n log log n)'], 0, 'In the worst case each step removes only a constant number of elements: n + (n − 3) + (n − 6) + …', 'Worst case mein har kadam sirf constant elements hatata hai: n + (n − 3) + (n − 6) + …'),
    mcq('What is the best case of quick sort for different elements?', 'Alag elements par quick sort ka best case?', ['Θ(n log n)', 'Θ(n)', 'Θ(n²)', 'Θ(log n)'], 0, 'It is a comparison sort. Even with perfect halves there are log₂ n levels with about n comparisons.', 'Ye comparison sort hai. Perfect aadhon par bhi log₂ n levels, har ek mein lagbhag n comparisons.'),
    mcq('In-place quick sort with two pointers that both **stop at elements equal to the pivot**. All n elements are equal. Time?', 'Do pointers wala in-place quick sort, dono **pivot ke barabar elements par ruk-te** hain. Saare n elements barabar. Time?', ['O(n log n)', 'O(n²)', 'O(n)', 'O(1)'], 0, 'Equal elements are swapped "for nothing", but the pointers meet in the middle: equal halves. If they ran over equal elements, one side would be empty: O(n²).', 'Barabar elements "bekaar" swap hote hain, par pointers beech mein milte hain: barabar aadhe. Barabar ke upar se guzar jaate to ek side khaali: O(n²).'),
    mcq('Of the n! possible inputs, how many at most can be sorted correctly with just n comparisons?', 'n! sambhav inputs mein se zyada se zyada kitne sirf n comparisons se sahi sort ho sakte hain?', ['2ⁿ', 'n!', 'n²', 'n'], 0, 'n comparisons have at most 2ⁿ different sequences of answers.', 'n comparisons ke jawabon ke zyada se zyada 2ⁿ alag sequences.'),
    mcq('A comparison-based method puts the k smallest of n elements in order in O(n) time. How large can k be at most?', 'Comparison-based tareeka n mein se k sabse chhote elements O(n) time mein kram se deta hai. k zyada se zyada kitna?', ['O(n / log n)', 'O(n)', 'O(√n)', 'O(log n)'], 0, 'Sorting k elements needs k log k comparisons; that must be O(n).', 'k elements sort karne mein k log k comparisons; wo O(n) hona chahiye.'),
    mcq('A list of n zeros and ones. Merge sort / three-way quick sort / bucket sort need:', 'n zeros aur ones ki list. Merge sort / three-way quick sort / bucket sort ko chahiye:', ['O(n log n) / O(n) / O(n)', 'O(n) / O(n) / O(n)', 'O(n log n) / O(n log n) / O(n log n)', 'O(n²) / O(n) / O(1)'], 0, 'Merge sort always halves. The three-way quick sort is finished after one or two rounds. Bucket sort has two buckets and is stable.', 'Merge sort hamesha aadha karta hai. Three-way quick sort ek-do round mein khatam. Bucket sort ke do buckets, aur stable.'),
    mcq('Is bucket sort in place?', 'Kya bucket sort in place hai?', [['No: the buckets hold all n entries outside the list', 'Nahi: buckets saari n entries list ke bahar rakhte hain'], ['Yes', 'Haan']], 0, 'O(n + N) extra memory.', 'O(n + N) extra memory.'),
    mcq('A random permutation of n different numbers: how many inversions on average?', 'n alag numbers ka random permutation: ausatan kitne inversions?', ['n(n − 1) / 4', 'n(n − 1) / 2', 'n log n', 'n / 2'], 0, 'Each of the n(n − 1)/2 pairs is in the wrong order with probability 1/2. So insertion sort takes Θ(n²) steps on average.', 'n(n − 1)/2 pairs mein har ek probability 1/2 se galat kram mein. Isliye insertion sort ausatan Θ(n²).'),
    mcq('Which input is O(n) for insertion sort but still n log n for merge sort and heap sort? And reversed?', 'Kaunsa input insertion sort ke liye O(n) par merge sort aur heap sort ke liye n log n? Aur ulta?', [['A sorted list of different numbers; reversed, insertion sort needs O(n²)', 'Alag numbers ki sorted list; ulta karo to insertion sort O(n²)'], ['A list of equal numbers; reversed the same', 'Barabar numbers; ulta bhi same'], ['There is none', 'Aisa koi nahi']], 0, 'Merge sort and heap sort hardly notice the order.', 'Merge sort aur heap sort kram par dhyaan hi nahi dete.'),
    mcq('Worst case of simple quick select, for example k = 1 and always the largest element as pivot?', 'Saade quick select ka worst case, jaise k = 1 aur hamesha sabse bada element pivot?', ['Θ(n²)', 'Θ(n)', 'Θ(n log n)', 'Θ(log n)'], 0, 'n + (n − 1) + (n − 2) + …', 'n + (n − 1) + (n − 2) + …'),
  ),

  h('Practice: attack and prove', 'Practice: hamla aur proof'),
  fn({ en: '**Kill quick sort.** This quick sort uses the **middle** element `a[len(a) // 2]` as pivot (the parts keep their order). Return a permutation of 0…n−1 for which every pivot is the **largest** element of its part, so that the recursion is n levels deep. Any such list is accepted.', hi: '**Quick sort ko maaro.** Ye quick sort **beech** ka element `a[len(a) // 2]` pivot leta hai (hisse apna kram rakhte hain). 0…n−1 ka aisa permutation return karo jisme har pivot apne hisse ka **sabse bada** element ho, taaki recursion n levels gehri ho. Koi bhi aisi list chalegi.', sig: 'run(n)', one: true, hint: ['Build it backwards: from a bad list of length n − 1, insert the number n − 1 at the place that will be the middle of the longer list.', 'Ulta banao: n − 1 length ki buri list mein number n − 1 ko us jagah daalo jo lambi list ka beech hogi.'],
    ...withRun(c`def killer(n):
    pass`, c`def killer(n):
    bad = []
    for largest in range(n):
        bad.insert((largest + 1) // 2, largest)      # the middle of a list with largest + 1 elements
    return bad`, c`def run(n):
    a = list(killer(n))
    if sorted(a) != list(range(n)):
        return "not a permutation"
    depth = 0
    while a:
        depth += 1
        pivot = a[len(a) // 2]
        if pivot != max(a):
            return f"level {depth}: the pivot {pivot} is not the largest"
        a = [x for x in a if x < pivot]
    return depth`), gen: 'R.randint(0, 40)', ex: ['run(5) == 5', 'run(100) == 100'] }),
  fn({ en: '**Find the bug.** The helper contains two broken versions of an in-place quick sort. In version 1 the outer loop runs while `left < right` instead of `left <= right`; in version 2 the inner test before swapping is `left < right` instead of `left <= right`. Return for each a list that it does **not** sort correctly (or on which it doesn\'t stop). Write a small search program that tries all short lists.', hi: '**Bug dhoondho.** Helper mein in-place quick sort ke do toote versions hain. Version 1 mein bahari loop `left <= right` ki jagah `left < right` tak; version 2 mein swap se pehle ka test `left <= right` ki jagah `left < right`. Har ek ke liye aisi list return karo jise wo sahi sort **nahi** karta (ya jis par rukta nahi). Chhota search program likho jo saari chhoti lists aazmaye.', sig: 'run(version)', one: true,
    ...withRun(c`def failing_list(version):
    """A list that broken_sort(list, version) gets wrong."""
    pass`, c`from itertools import product

def failing_list(version):
    for n in range(1, 5):
        for a in product(range(n), repeat=n):
            copy = list(a)
            if broken_sort(copy, version) == "endless" or copy != sorted(a):
                return list(a)`, c`def broken_sort(a, version):
    """Sorts a in place, more or less. Returns "endless" if it runs too long."""
    steps = 0

    def go(lo, hi):
        nonlocal steps
        if lo >= hi:
            return
        pivot, left, right = a[hi], lo, hi - 1
        while (left < right) if version == 1 else (left <= right):
            steps += 1
            if steps > 2000:
                raise TimeoutError
            while left <= right and a[left] < pivot:
                left += 1
            while left <= right and pivot < a[right]:
                right -= 1
            if (left < right) if version == 2 else (left <= right):
                a[left], a[right] = a[right], a[left]
                left, right = left + 1, right - 1
        a[left], a[hi] = a[hi], a[left]
        go(lo, left - 1)
        go(left + 1, hi)

    try:
        go(0, len(a) - 1)
    except TimeoutError:
        return "endless"


def run(version):
    a = list(failing_list(version))
    copy = a[:]
    result = broken_sort(copy, version)
    return "found" if result == "endless" or copy != sorted(a) else "this list is sorted correctly"`), cases: '[1, 2]', ex: ['run(1) == "found"', 'run(2) == "found"'] }),
  fn({ en: '**A checkable sort.** A sorting service returns besides the sorted list T also `places`, where `places[i]` is the index in S from which T[i] came. Check in O(n) that T is really a sorting of S: T increasing (not strictly), `places` a permutation of 0…n−1, and T[i] == S[places[i]].', hi: '**Jaanchne layak sort.** Ek sorting service sorted list T ke saath `places` bhi deta hai: `places[i]` S ka wo index jahan se T[i] aaya. O(n) mein jaancho ki T sach mein S ka sort hai: T badhta (barabar chalega), `places` 0…n−1 ka permutation, aur T[i] == S[places[i]].', sig: 'proves_sorted(S, T, places)',
    sol: c`def proves_sorted(S, T, places):
    n = len(S)
    if len(T) != n or len(places) != n or any(a > b for a, b in zip(T, T[1:])):
        return False
    used = [False] * n
    for x, i in zip(T, places):
        if not 0 <= i < n or used[i] or S[i] != x:
            return False
        used[i] = True                      # no element may be used twice
    return True`, gen: '(lambda S: (lambda q: (S, [S[i] for i in q], q) if R.random() < 0.5 else (S, sorted(S), R.choice([q, [q[0]] * len(q), q[::-1], [i + 1 for i in q]])))(sorted(range(len(S)), key=lambda i: S[i])))([R.randint(1, 4) for _ in range(R.randint(1, 5))])', n: 50, ex: ['proves_sorted([5, 3, 5], [3, 5, 5], [1, 2, 0]) is True', 'proves_sorted([5, 3, 4], [3, 3, 5], [1, 1, 0]) is False'] }),
  fn({ en: 'An **anti-stable** sort is the opposite of a stable one: equal keys come out in the **reverse** of their input order. Sort the pairs (key, value) by key with a merge sort of this kind.', hi: '**Anti-stable** sort stable ka ulta hai: barabar keys input ke **ulte** kram mein nikalti hain. (key, value) pairs ko aise merge sort se key ke hisaab se sort karo.', sig: 'anti_stable_sort(pairs)', one: true, forbid: ['sorted', 'sort', 'reversed'],
    sol: c`def anti_stable_sort(pairs):
    if len(pairs) < 2:
        return pairs[:]
    mid = len(pairs) // 2
    left, right = anti_stable_sort(pairs[:mid]), anti_stable_sort(pairs[mid:])
    out, i, j = [], 0, 0
    while i < len(left) or j < len(right):
        if i == len(left) or (j < len(right) and right[j][0] <= left[i][0]):   # equal: right first
            out.append(right[j])
            j += 1
        else:
            out.append(left[i])
            i += 1
    return out`, ref: c`def anti_stable_sort(pairs):
    return sorted(pairs[::-1], key=lambda q: q[0])`, gen: '[(R.randint(1, 4), i) for i in range(R.randint(0, 10))]', ex: ['anti_stable_sort([(2, "a"), (1, "b"), (2, "c")]) == [(1, "b"), (2, "c"), (2, "a")]'] }),
  fn({ en: '**Any sort becomes stable.** `rough_sort(items)` in the helper sorts a list in place, but not stably, and it only uses `<`. Write `stable_by_key(items, key)` with its help (no other sorting): decorate, sort, undecorate.', hi: '**Har sort stable ban sakta hai.** Helper ka `rough_sort(items)` list ko wahin sort karta hai, par stable nahi, aur sirf `<` use karta hai. Uski madad se `stable_by_key(items, key)` likho (koi aur sorting nahi): decorate, sort, undecorate.', sig: 'run(items, d)', forbid: ['sorted', 'sort'],
    ...withRun(c`def stable_by_key(items, key):
    pass`, c`def stable_by_key(items, key):
    decorated = [(key(x), i, x) for i, x in enumerate(items)]     # i decides between equal keys
    rough_sort(decorated)
    return [x for _, _, x in decorated]`, c`def rough_sort(a):
    """Selection sort with far swaps: not stable."""
    for i in range(len(a)):
        k = i
        for j in range(i + 1, len(a)):
            if a[j] < a[k]:
                k = j
        a[i], a[k] = a[k], a[i]


def run(items, d):
    return stable_by_key(items, lambda x: x % d)`), ref: c`def run(items, d):
    return sorted(items, key=lambda x: x % d)`, gen: '([R.randint(0, 50) for _ in range(R.randint(0, 12))], R.randint(1, 5))', ex: ['run([13, 23, 3, 12], 10) == [12, 13, 23, 3]'] }),
  fn({ en: 'Sort items **descending** by `key` but stable: equal keys keep their input order (like `sort(reverse=True)`). You may use `sorted` with `key`, but not `reverse=` and no minus sign (keys can be strings). Trick: turn the list round twice.', hi: 'Items ko `key` se **ghatte** kram mein par stable sort karo: barabar keys input ka kram rakhen (`sort(reverse=True)` jaisa). `sorted` aur `key` use kar sakte ho, `reverse=` nahi aur minus sign nahi (keys strings ho sakti hain). Trick: list ko do baar ulto.', sig: 'sort_down(pairs)', one: true, forbid: ['reverse'],
    sol: c`def sort_down(pairs):
    """pairs (key, value), descending by key"""
    return sorted(pairs[::-1], key=lambda q: q[0])[::-1]`, ref: c`def sort_down(pairs):
    out = []
    for q in pairs:
        i = len(out)
        while i and out[i - 1][0] < q[0]:
            i -= 1
        out.insert(i, q)
    return out`, gen: '[(R.choice(["a", "b", "c"]), i) for i in range(R.randint(0, 9))]', ex: ['sort_down([("a", 1), ("b", 2), ("a", 3)]) == [("b", 2), ("a", 1), ("a", 3)]'] }),

  h('Practice: merging and linked lists', 'Practice: merge aur linked lists'),
  fn({ en: 'Two increasing lists without repetitions. Return their union, increasing and without repetitions, in one pass O(n).', hi: 'Do badhti lists bina repetition. Unka union, badhta aur bina repetition, ek pass O(n) mein return karo.', sig: 'union_of_sorted(a, b)', forbid: ['set', 'sorted', 'sort'],
    sol: c`def union_of_sorted(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] < b[j]:
            out.append(a[i])
            i += 1
        elif b[j] < a[i]:
            out.append(b[j])
            j += 1
        else:                      # in both: take it once, move both
            out.append(a[i])
            i, j = i + 1, j + 1
    return out + a[i:] + b[j:]`, ref: c`def union_of_sorted(a, b):
    return sorted(set(a) | set(b))`, gen: '(sorted(R.sample(range(15), R.randint(0, 8))), sorted(R.sample(range(15), R.randint(0, 8))))', ex: ['union_of_sorted([1, 3, 5], [2, 3, 6]) == [1, 2, 3, 5, 6]'] }),
  fn({ en: '**Merge by relinking.** The class `Chain` is a doubly linked list with guard nodes. `merge(A, B)`: both are sorted; afterwards A holds all nodes, sorted (equal values: those of A first), and B is empty. Create **no** new nodes.', hi: '**Links badal kar merge.** Class `Chain` guard nodes wali doubly linked list hai. `merge(A, B)`: dono sorted; baad mein A mein saare nodes, sorted (barabar values: A ke pehle), aur B khaali. **Naye** nodes nahi.', sig: 'run(a, b)',
    ...withRun(c`def merge(A, B):
    pass`, c`def merge(A, B):
    spot = A.head.next
    while B.head.next is not B.tail:
        node = B.head.next
        while spot is not A.tail and spot.x <= node.x:
            spot = spot.next
        B.head.next, node.next.prev = node.next, B.head         # take it out of B
        node.prev, node.next = spot.prev, spot                  # put it in front of spot
        spot.prev.next = node
        spot.prev = node`, `${CHAIN}\n\n${c`def run(a, b):
    A, B = Chain(a), Chain(b)
    before = nodes(A) | nodes(B)
    merge(A, B)
    return show(A), show(B), nodes(A) == before`}`), gen: '(sorted(R.randint(0, 12) for _ in range(R.randint(0, 7))), sorted(R.randint(0, 12) for _ in range(R.randint(0, 7))))', ex: ['run([1, 4, 9], [2, 4, 10]) == ([1, 2, 4, 4, 9, 10], [], True)'] }),
  fn({ en: '**Sort by relinking**: `sort_chain(L)` sorts a `Chain` without creating nodes and without changing `x` of a node. Any method; merge sort gives O(n log n).', hi: '**Links badal kar sort**: `sort_chain(L)` ek `Chain` ko sort karta hai, naye nodes banaye bina aur kisi node ka `x` badle bina. Koi bhi tareeka; merge sort O(n log n) deta hai.', sig: 'run(items)', one: true, forbid: ['sorted', 'sort'],
    ...withRun(c`def sort_chain(L):
    pass`, c`def sort_chain(L):
    def split(first, n):
        """Cut a singly linked chain after n nodes; return the rest."""
        while first and n > 1:
            first, n = first.next, n - 1
        if first is None:
            return None
        rest, first.next = first.next, None
        return rest

    def merge(a, b):
        dummy = tail = Node(None)
        while a and b:
            if b.x < a.x:
                tail.next, b = b, b.next
            else:
                tail.next, a = a, a.next
            tail = tail.next
        tail.next = a or b
        return dummy.next

    def arrange(first, n):
        if n < 2:
            return first
        rest = split(first, n // 2)
        return merge(arrange(first, n // 2), arrange(rest, n - n // 2))

    n, node = 0, L.head.next
    while node is not L.tail:
        n, node = n + 1, node.next
    if n == 0:
        return
    first = L.head.next
    L.tail.prev.next = None                       # as a singly linked chain
    node, last = arrange(first, n), L.head
    while node:                                   # repair the backward links
        last.next, node.prev = node, last
        last, node = node, node.next
    last.next, L.tail.prev = L.tail, last`, `${CHAIN}\n\n${c`def run(items):
    L = Chain(items)
    before, content = nodes(L), {}
    node = L.head.next
    while node is not L.tail:
        content[id(node)] = node.x
        node = node.next
    sort_chain(L)
    node, same = L.head.next, True
    while node is not L.tail:
        same = same and content.get(id(node)) == node.x
        node = node.next
    return show(L), nodes(L) == before, same`}`), gen: '[R.randint(0, 20) for _ in range(R.randint(0, 12))]', ex: ['run([3, 1, 2]) == ([1, 2, 3], True, True)'] }),
  fn({ en: '**A queue of queues.** Put every number into its own queue and all these into one line. Then again and again: take the two queues at the front, merge them, put the result at the end, until only one is left. Return the list of states of the line (as lists), from the start to the end.', hi: '**Queues ki queue.** Har number apni queue mein, aur wo sab ek line mein. Phir baar-baar: aage ki do queues lo, merge karo, result ant mein rakho, jab tak ek na bache. Line ke states (lists), shuru se ant tak, return karo.', sig: 'queue_merge_states(nums)', one: true,
    sol: c`from collections import deque

def queue_merge_states(nums):
    line = deque([x] for x in nums)
    states = [list(line)]
    while len(line) > 1:
        a, b = deque(line.popleft()), deque(line.popleft())
        merged = []
        while a and b:
            merged.append(b.popleft() if b[0] < a[0] else a.popleft())
        line.append(merged + list(a) + list(b))
        states.append(list(line))
    return states`, gen: '[R.randint(0, 20) for _ in range(R.randint(0, 7))]', ex: ['queue_merge_states([3, 1, 2]) == [[[3], [1], [2]], [[2], [1, 3]], [[1, 2, 3]]]'] }),

  h('Practice: quick sort in place', 'Practice: in-place quick sort'),
  fn({ en: 'In-place quick sort with **random** pivots. The big test has sorted and equal numbers: random pivots and a partition that stops at equal elements are needed, and the recursion should go only into the smaller part (loop for the larger one).', hi: '**Random** pivots wala in-place quick sort. Bade test mein sorted aur barabar numbers: random pivots aur barabar elements par rukne wala partition chahiye, aur recursion sirf chhote hisse mein (bade ke liye loop).', sig: 'quick_sort_random(a)', one: true, mutate: 0, forbid: ['sorted', 'sort', 'heapq'], big: 'list(range(12000)) + [7] * 12000', limit: 5,
    sol: c`import random

def quick_sort_random(a):
    def go(lo, hi):
        while lo < hi:
            pivot = a[random.randint(lo, hi)]
            i, j = lo, hi
            while i <= j:
                while a[i] < pivot:
                    i += 1
                while pivot < a[j]:
                    j -= 1
                if i <= j:                          # also swaps equal elements: balanced parts
                    a[i], a[j] = a[j], a[i]
                    i, j = i + 1, j - 1
            if j - lo < hi - i:                     # recursion into the smaller part only
                go(lo, j)
                lo = i
            else:
                go(i, hi)
                hi = j

    go(0, len(a) - 1)`, ref: c`def quick_sort_random(a):
    a[:] = sorted(a)`, gen: 'rand_list(R, nmax=15)', ex: [] }),
  fn({ en: '**Without recursion.** Sort `a` in place with quick sort and your own stack of ranges (lo, hi). Always push the larger part and go on with the smaller one: then the stack never holds more than log₂ n ranges. Return the largest number of ranges that were on the stack at the same time; use the last element as pivot. The helper checks both.', hi: '**Bina recursion.** `a` ko quick sort aur ranges (lo, hi) ke apne stack se wahin sort karo. Hamesha bada hissa push karo aur chhote ke saath aage badho: tab stack mein kabhi log₂ n se zyada ranges nahi. Stack par ek saath sabse zyada kitni ranges thi, return karo; pivot aakhri element. Helper dono jaanchta hai.', sig: 'run(nums)', one: true, forbid: ['sorted', 'sort'],
    ...withRun(c`def quick_sort_stack(a):
    pass`, c`def quick_sort_stack(a):
    stack, most = [], 0
    lo, hi = 0, len(a) - 1
    while True:
        while lo < hi:
            pivot, i = a[hi], lo
            for j in range(lo, hi):
                if a[j] < pivot:
                    a[i], a[j] = a[j], a[i]
                    i += 1
            a[i], a[hi] = a[hi], a[i]
            left, right = (lo, i - 1), (i + 1, hi)
            small, large = (left, right) if i - lo < hi - i else (right, left)
            stack.append(large)
            most = max(most, len(stack))
            lo, hi = small
        if not stack:
            return most
        lo, hi = stack.pop()`, c`def run(nums):
    a = nums[:]
    most = quick_sort_stack(a)
    return a, isinstance(most, int) and 2 ** most <= 2 * len(a) + 1`), ref: c`def run(nums):
    return sorted(nums), True`, gen: 'R.choice([[R.randint(0, 50) for _ in range(R.randint(0, 40))], list(range(R.randint(1, 60)))])', ex: ['run([3, 1, 2]) == ([1, 2, 3], True)'] }),
  fn({ en: 'Sort a list of 0s and 1s in place with two pointers, without counting.', hi: '0s aur 1s ki list ko do pointers se, bina ginti, wahin sort karo.', sig: 'sort_bits(a)', one: true, mutate: 0, forbid: ['sorted', 'sort', 'count', 'sum'],
    sol: c`def sort_bits(a):
    i, j = 0, len(a) - 1
    while i < j:
        if a[i] == 0:
            i += 1
        elif a[j] == 1:
            j -= 1
        else:
            a[i], a[j] = 0, 1`, ref: c`def sort_bits(a):
    a[:] = sorted(a)`, gen: '[R.randint(0, 1) for _ in range(R.randint(0, 12))]', ex: [] }),

  h('Practice: selection', 'Practice: selection'),
  fn({ en: '**Quick select that saves memory**: first only **count** how many elements are smaller than, equal to and greater than the pivot; build a new list only for the part that is needed. Return the k-th smallest (k from 1).', hi: '**Memory bachane wala quick select**: pehle sirf **gino** ki pivot se chhote, barabar aur bade kitne; nayi list sirf us hisse ki banao jo chahiye. k-va sabse chhota (k 1 se) return karo.', sig: 'select_by_counting(a, k)', forbid: ['sorted', 'sort', 'heapq'],
    sol: c`import random

def select_by_counting(a, k):
    while True:
        pivot = random.choice(a)
        less = sum(x < pivot for x in a)
        equal = sum(x == pivot for x in a)
        if k <= less:
            a = [x for x in a if x < pivot]
        elif k <= less + equal:
            return pivot
        else:
            k -= less + equal
            a = [x for x in a if x > pivot]`, ref: c`def select_by_counting(a, k):
    return sorted(a)[k - 1]`, gen: '(lambda a: (a, R.randint(1, len(a))))([R.randint(0, 15) for _ in range(R.randint(1, 14))])', ex: ['select_by_counting([7, 2, 9, 2], 3) == 7'] }),
  fn({ en: '**In-place quick select**: no new lists; the order of `a` may change. Return the k-th smallest. Afterwards position k − 1 holds the answer, smaller or equal elements stand before it, larger or equal ones behind it: the helper checks this.', hi: '**In-place quick select**: nayi lists nahi; `a` ka kram badal sakta hai. k-va sabse chhota return karo. Baad mein position k − 1 par jawab, uske pehle chhote-ya-barabar, baad mein bade-ya-barabar: helper jaanchta hai.', sig: 'run(nums, k)', forbid: ['sorted', 'sort', 'heapq'],
    ...withRun(c`def select_in_place(a, k):
    pass`, c`import random

def select_in_place(a, k):
    lo, hi, k = 0, len(a) - 1, k - 1
    while lo < hi:
        pivot = a[random.randint(lo, hi)]
        i, j = lo, hi
        while i <= j:
            while a[i] < pivot:
                i += 1
            while pivot < a[j]:
                j -= 1
            if i <= j:
                a[i], a[j] = a[j], a[i]
                i, j = i + 1, j - 1
        if k <= j:
            hi = j
        elif k >= i:
            lo = i
        else:
            break                       # between j and i everything equals the pivot
    return a[k]`, c`def run(nums, k):
    a = nums[:]
    x = select_in_place(a, k)
    good = a[k - 1] == x and all(y <= x for y in a[:k]) and all(y >= x for y in a[k - 1:])
    return x, good, len(a) == len(nums) and all(a.count(y) == nums.count(y) for y in nums)`), ref: c`def run(nums, k):
    return sorted(nums)[k - 1], True, True`, gen: '(lambda a: (a, R.randint(1, len(a))))([R.randint(0, 15) for _ in range(R.randint(1, 14))])', ex: ['run([7, 2, 9, 2], 3) == (7, True, True)'] }),
  fn({ en: '**Median of medians.** Write the deterministic selection: groups of 5, median of each, recursively their median as pivot. Return the k-th smallest (k from 1).', hi: '**Median of medians.** Deterministic selection likho: 5-5 ke groups, har ek ka median, unka median recursively pivot. k-va sabse chhota (k 1 se) return karo.', sig: 'select_for_sure(a, k)', big: '(list(range(30000)), 15000)', limit: 4,
    sol: c`def select_for_sure(a, k):
    if len(a) <= 10:
        return sorted(a)[k - 1]
    groups = [sorted(a[i:i + 5]) for i in range(0, len(a), 5)]
    medians = [g[len(g) // 2] for g in groups]
    pivot = select_for_sure(medians, (len(medians) + 1) // 2)
    less = [x for x in a if x < pivot]
    if k <= len(less):
        return select_for_sure(less, k)
    equal = a.count(pivot)
    if k <= len(less) + equal:
        return pivot
    return select_for_sure([x for x in a if x > pivot], k - len(less) - equal)`, ref: c`def select_for_sure(a, k):
    return sorted(a)[k - 1]`, gen: '(lambda a: (a, R.randint(1, len(a))))([R.randint(0, 40) for _ in range(R.randint(1, 40))])', ex: ['select_for_sure([5, 1, 4, 2, 3], 2) == 2'] }),
  fn({ en: '**Neighbours of the median.** The median here is the element with rank (n + 1) // 2. Return the m numbers closest to it (all numbers different; the median itself counts; ties: the smaller number), sorted. O(n) without the final sort: find the median by selection, then select by distance.', hi: '**Median ke padosi.** Yahan median rank (n + 1) // 2 ka element hai. Uske sabse paas ke m numbers (saare alag; median khud bhi; barabari: chhota number) sorted return karo. Aakhri sort ke bina O(n): selection se median, phir doori se selection.', sig: 'near_median(a, m)',
    sol: c`import random

def near_median(a, m):
    def select(items, k):
        """The k-th smallest of different items."""
        while True:
            pivot = random.choice(items)
            less = [x for x in items if x < pivot]
            if k <= len(less):
                items = less
            elif k == len(less) + 1:
                return pivot
            else:
                k -= len(less) + 1
                items = [x for x in items if x > pivot]

    median = select(a, (len(a) + 1) // 2)
    pairs = [(abs(x - median), x) for x in a]
    limit = select(pairs, m)
    return sorted(x for d, x in pairs if (d, x) <= limit)`, ref: c`def near_median(a, m):
    med = sorted(a)[(len(a) + 1) // 2 - 1]
    return sorted(sorted(a, key=lambda x: (abs(x - med), x))[:m])`, gen: '(lambda a: (a, R.randint(1, len(a))))(R.sample(range(60), R.randint(1, 14)))', ex: ['near_median([10, 1, 7, 3, 20], 3) == [3, 7, 10]'] }),
  fn({ en: '**Quantiles.** Return the elements with the ranks ⌈n/k⌉, ⌈2n/k⌉, …, n (k ≤ n) in O(n log k): select the middle one of the wanted ranks, split, and go on with half of the ranks on each side.', hi: '**Quantiles.** Ranks ⌈n/k⌉, ⌈2n/k⌉, …, n (k ≤ n) wale elements O(n log k) mein return karo: chahiye ranks mein beech wala select karo, baanto, aur dono taraf aadhe ranks ke saath aage.', sig: 'quantiles(a, k)', forbid: ['sorted', 'sort'],
    sol: c`import random

def quantiles(a, k):
    n = len(a)
    ranks = [(i * n + k - 1) // k for i in range(1, k + 1)]
    found = {}

    def go(items, offset, ranks):
        """All ranks lie in offset + 1 ... offset + len(items)."""
        if not ranks:
            return
        wanted = ranks[len(ranks) // 2] - offset
        part, k, before = items, wanted, 0
        while True:                                  # quick select for the middle rank
            pivot = random.choice(part)
            less = [x for x in part if x < pivot]
            same = sum(x == pivot for x in part)
            if k <= len(less):
                part = less
            elif k <= len(less) + same:
                break
            else:
                k -= len(less) + same
                part = [x for x in part if x > pivot]
        less, more = [x for x in items if x < pivot], [x for x in items if x > pivot]
        first, last = offset + len(less) + 1, offset + len(items) - len(more)
        for r in ranks:
            if first <= r <= last:
                found[r] = pivot
        go(less, offset, [r for r in ranks if r < first])
        go(more, last, [r for r in ranks if r > last])

    go(a, 0, ranks)
    return [found[r] for r in ranks]`, ref: c`def quantiles(a, k):
    s, n = sorted(a), len(a)
    return [s[(i * n + k - 1) // k - 1] for i in range(1, k + 1)]`, gen: '(lambda a: (a, R.randint(1, len(a))))([R.randint(0, 30) for _ in range(R.randint(1, 16))])', ex: ['quantiles([9, 1, 5, 3, 7, 2, 8, 4], 4) == [2, 4, 7, 9]'] }),

  h('Practice: keys as addresses', 'Practice: keys as addresses'),
  fn({ en: '**Bucket sort for entries**: `entries` are pairs (key, value) with 0 ≤ key < N. Return them sorted by key, stable, in O(n + N).', hi: '**Entries ke liye bucket sort**: `entries` (key, value) pairs, 0 ≤ key < N. Key se sorted, stable, O(n + N) mein return karo.', sig: 'bucket_sort_entries(entries, N)', forbid: ['sorted', 'sort'],
    sol: c`def bucket_sort_entries(entries, N):
    buckets = [[] for _ in range(N)]
    for entry in entries:
        buckets[entry[0]].append(entry)
    return [entry for bucket in buckets for entry in bucket]`, ref: c`def bucket_sort_entries(entries, N):
    return sorted(entries, key=lambda e: e[0])`, gen: '(lambda N: ([(R.randrange(N), i) for i in range(R.randint(0, 12))], N))(R.randint(1, 6))', ex: ['bucket_sort_entries([(2, "a"), (0, "b"), (2, "c")], 3) == [(0, "b"), (2, "a"), (2, "c")]'] }),
  fn({ en: 'Sort tuples of equal length d, whose numbers lie in 0…N−1, in dictionary order with radix sort: O(d · (n + N)). Which position must come first?', hi: 'Barabar length d ke tuples, numbers 0…N−1, dictionary kram mein radix sort se: O(d · (n + N)). Kaunsi position pehle leni hai?', sig: 'radix_sort_tuples(rows, N)', forbid: ['sorted', 'sort'],
    sol: c`def radix_sort_tuples(rows, N):
    d = len(rows[0]) if rows else 0
    for pos in reversed(range(d)):                 # the least important position first
        buckets = [[] for _ in range(N)]
        for row in rows:
            buckets[row[pos]].append(row)          # stable: keeps the order of the later positions
        rows = [row for bucket in buckets for row in bucket]
    return rows`, ref: c`def radix_sort_tuples(rows, N):
    return sorted(rows)`, gen: '(lambda N, d: ([tuple(R.randrange(N) for _ in range(d)) for _ in range(R.randint(0, 10))], N))(R.randint(2, 5), R.randint(1, 4))', ex: ['radix_sort_tuples([(2, 0, 1), (0, 1, 1), (2, 0, 0)], 3) == [(0, 1, 1), (2, 0, 0), (2, 0, 1)]'] }),
  fn({ en: 'n integers in the range 0 … n² − 1. Sort them in O(n): write each as x = q · n + r and use two rounds of bucket sort.', hi: 'n integers, range 0 … n² − 1. O(n) mein sort karo: har ek ko x = q · n + r likho aur bucket sort ke do round.', sig: 'sort_up_to_square(a)', one: true, forbid: ['sorted', 'sort'],
    sol: c`def sort_up_to_square(a):
    n = len(a)
    for digit in (lambda x: x % n, lambda x: x // n):
        buckets = [[] for _ in range(n)]
        for x in a:
            buckets[digit(x)].append(x)
        a = [x for bucket in buckets for x in bucket]
    return a`, ref: c`def sort_up_to_square(a):
    return sorted(a)`, gen: '(lambda n: [R.randrange(n * n) for _ in range(n)])(R.randint(1, 12))', ex: ['sort_up_to_square([8, 0, 5]) == [0, 5, 8]'] }),
  fn({ en: '**Many lists at once.** k lists with numbers 0…N−1, n numbers altogether. Return all lists sorted in O(n + N) in total (not O(n + k·N)!): distribute all (list number, value) into **one** set of buckets.', hi: '**Kai lists ek saath.** k lists, numbers 0…N−1, kul n numbers. Saari lists sorted, kul O(n + N) mein (O(n + k·N) nahi!): saare (list number, value) **ek** hi buckets mein daalo.', sig: 'sort_many(lists, N)', forbid: ['sorted', 'sort'],
    sol: c`def sort_many(lists, N):
    buckets = [[] for _ in range(N)]
    for i, row in enumerate(lists):
        for x in row:
            buckets[x].append(i)               # the value x belongs to list i
    out = [[] for _ in lists]
    for x, owners in enumerate(buckets):       # in increasing order of x
        for i in owners:
            out[i].append(x)
    return out`, ref: c`def sort_many(lists, N):
    return [sorted(row) for row in lists]`, gen: '(lambda N: ([[R.randrange(N) for _ in range(R.randint(0, 5))] for _ in range(R.randint(1, 5))], N))(R.randint(1, 8))', ex: ['sort_many([[3, 1], [], [2, 0, 2]], 4) == [[1, 3], [], [0, 2, 2]]'] }),

  h('Practice: sorting as a tool', 'Practice: sorting as a tool'),
  fn({ en: '**Remove duplicates** from a list of comparable but perhaps unhashable elements (so no `set` or `dict`): return the different elements in increasing order, O(n log n).', hi: 'Comparable par shayad unhashable elements ki list se **duplicates hatao** (yaani `set` ya `dict` nahi): alag elements badhte kram mein, O(n log n).', sig: 'distinct_items(a)', one: true, forbid: ['set', 'dict', 'Counter'],
    sol: c`def distinct_items(a):
    out = []
    for x in sorted(a):
        if not out or out[-1] != x:       # equal elements are neighbours now
            out.append(x)
    return out`, gen: '[[R.randint(0, 2), R.randint(0, 2)] for _ in range(R.randint(0, 10))]', ex: ['distinct_items([[2, 1], [1, 5], [2, 1]]) == [[1, 5], [2, 1]]'] }),
  fn({ en: 'Do the lists a and b contain the same **set** of elements (repetitions don\'t matter)? Elements are only comparable, not hashable. O(n log n).', hi: 'Kya lists a aur b mein elements ka same **set** hai (repetition maayne nahi rakhta)? Elements sirf comparable, hashable nahi. O(n log n).', sig: 'same_elements(a, b)', forbid: ['set', 'dict', 'Counter', 'in'],
    sol: c`def same_elements(a, b):
    a, b, i, j = sorted(a), sorted(b), 0, 0
    while i < len(a) and j < len(b):
        x = a[i]
        if x != b[j]:
            return False
        while i < len(a) and a[i] == x:       # skip all copies in both lists
            i += 1
        while j < len(b) and b[j] == x:
            j += 1
    return i == len(a) and j == len(b)`, ref: c`def same_elements(a, b):
    return all(x in b for x in a) and all(x in a for x in b)`, gen: '([[R.randint(0, 2)] for _ in range(R.randint(0, 5))], [[R.randint(0, 2)] for _ in range(R.randint(0, 5))])', n: 40, ex: ['same_elements([[1], [2], [1]], [[2], [1]]) is True', 'same_elements([[1]], [[1], [3]]) is False'] }),
  fn({ en: '**Election, version 1.** Each vote is the (huge) integer ID of a candidate. Return the ID with the most votes (ties: the smaller ID) in O(n log n) worst case, without hashing.', hi: '**Election, version 1.** Har vote candidate ka (bahut bada) integer ID. Sabse zyada votes wala ID (barabari: chhota ID) worst case O(n log n) mein, bina hashing.', sig: 'winner_by_sorting(votes)', one: true, forbid: ['dict', 'set', 'Counter'],
    sol: c`def winner_by_sorting(votes):
    best, best_run, run, last = None, 0, 0, None
    for v in sorted(votes):
        run = run + 1 if v == last else 1
        last = v
        if run > best_run:                  # strictly more: the smaller ID stays on ties
            best, best_run = v, run
    return best`, ref: c`def winner_by_sorting(votes):
    return min(votes, key=lambda v: (-votes.count(v), v))`, gen: '[R.choice([10 ** 20, 7, 10 ** 15 + 3, 99]) for _ in range(R.randint(1, 10))]', ex: ['winner_by_sorting([7, 99, 7, 99, 5]) == 7'] }),
  fn({ en: '**Election, version 2.** There are only k different candidates, k much smaller than n, but their IDs are huge. O(n log k): keep a **sorted list of the candidates** with counters, and find each vote by binary search.', hi: '**Election, version 2.** Sirf k alag candidates, k n se bahut chhota, par IDs bahut bade. O(n log k): **candidates ki sorted list** counters ke saath rakho, har vote binary search se dhoondho.', sig: 'winner_few(votes)', one: true, forbid: ['dict', 'set', 'Counter', 'sorted', 'sort'],
    sol: c`from bisect import bisect_left

def winner_few(votes):
    ids, count = [], []
    for v in votes:
        i = bisect_left(ids, v)
        if i == len(ids) or ids[i] != v:
            ids.insert(i, v)                 # happens only k times
            count.insert(i, 0)
        count[i] += 1
    return ids[count.index(max(count))]`, ref: c`def winner_few(votes):
    return min(votes, key=lambda v: (-votes.count(v), v))`, gen: '[R.choice([10 ** 20, 7, 10 ** 15 + 3]) for _ in range(R.randint(1, 12))]', ex: ['winner_few([7, 99, 99]) == 99'] }),
  fn({ en: '**Election, version 3.** The k candidates are numbered 1…k. O(n + k).', hi: '**Election, version 3.** k candidates ke numbers 1…k. O(n + k).', sig: 'winner_numbered(votes, k)',
    sol: c`def winner_numbered(votes, k):
    count = [0] * (k + 1)
    for v in votes:
        count[v] += 1
    return max(range(1, k + 1), key=count.__getitem__)       # the first one on ties`, ref: c`def winner_numbered(votes, k):
    return min(range(1, k + 1), key=lambda v: (-votes.count(v), v))`, gen: '(lambda k: ([R.randint(1, k) for _ in range(R.randint(1, 12))], k))(R.randint(1, 5))', ex: ['winner_numbered([3, 1, 3, 2, 1, 3], 4) == 3'] }),
  fn({ en: '**List all inversions**: return all pairs of values (x, y) where x stands before y and x > y, in O(n + number of inversions) plus sorting the output: use insertion sort; each step to the left is one inversion. Any order of the pairs.', hi: '**Saare inversions likho**: saare value pairs (x, y) jahan x, y se pehle hai aur x > y, O(n + inversions) mein: insertion sort use karo; left ka har kadam ek inversion hai. Pairs kisi bhi kram mein.', sig: 'all_inversions(a)', one: true, mode: 'sorted',
    sol: c`def all_inversions(a):
    row, found = [], []
    for y in a:
        i = len(row)
        while i and row[i - 1] > y:
            i -= 1
            found.append((row[i], y))        # row[i] came earlier and is larger
        row.insert(i, y)
    return found`, ref: c`def all_inversions(a):
    return [(x, y) for i, x in enumerate(a) for y in a[i + 1:] if x > y]`, gen: '[R.randint(0, 9) for _ in range(R.randint(0, 9))]', ex: ['sorted(all_inversions([3, 1, 2])) == [(3, 1), (3, 2)]'] }),
  fn({ en: 'Is there a number in `a` and a number in `b` with the sum m? O(n log n) by sorting both and moving two pointers in opposite directions; no hashing.', hi: 'Kya `a` ka koi number aur `b` ka koi number jodkar m deta hai? Dono sort karke do pointers ulti dishaon mein: O(n log n); hashing nahi.', sig: 'cross_sum(a, b, m)', forbid: ['set', 'dict'],
    sol: c`def cross_sum(a, b, m):
    a, b = sorted(a), sorted(b)
    i, j = 0, len(b) - 1
    while i < len(a) and j >= 0:
        s = a[i] + b[j]
        if s == m:
            return True
        if s < m:
            i += 1
        else:
            j -= 1
    return False`, ref: c`def cross_sum(a, b, m):
    return any(x + y == m for x in a for y in b)`, gen: '([R.randint(-9, 9) for _ in range(R.randint(0, 6))], [R.randint(-9, 9) for _ in range(R.randint(0, 6))], R.randint(-12, 12))', n: 40, ex: ['cross_sum([1, 5], [3, 8], 9) is True', 'cross_sum([1, 5], [3, 8], 10) is False'] }),
  fn({ en: '**Nuts and bolts.** Each nut fits exactly one bolt. You can only try a nut with a bolt: `compare(nut, bolt)` gives −1 (nut too small), 0 (fits) or 1 (too large). Nuts can\'t be compared with nuts, nor bolts with bolts. Return the matching pairs (any order) with expected O(n log n) comparisons: a nut divides the bolts, and the fitting bolt divides the nuts.', hi: '**Nuts aur bolts.** Har nut bilkul ek bolt mein fit. Sirf nut ko bolt ke saath aazma sakte ho: `compare(nut, bolt)` −1 (nut chhota), 0 (fit) ya 1 (bada). Nut-nut ya bolt-bolt compare nahi. Matching pairs (koi bhi kram) expected O(n log n) comparisons mein: ek nut bolts ko baant-ta hai, aur fit bolt nuts ko.', sig: 'run(sizes_n, sizes_b)',
    ...withRun(c`def match(nuts, bolts):
    pass`, c`import random

def match(nuts, bolts):
    if not nuts:
        return []
    nut = random.choice(nuts)
    small, large, fit = [], [], None
    for b in bolts:
        test = compare(nut, b)
        if test == 0:
            fit = b
        elif test > 0:
            small.append(b)                      # the bolt is smaller than our nut
        else:
            large.append(b)
    small_nuts = [x for x in nuts if compare(x, fit) < 0]
    large_nuts = [x for x in nuts if compare(x, fit) > 0]
    return match(small_nuts, small) + [(nut, fit)] + match(large_nuts, large)`, c`calls = [0]

class Nut:
    def __init__(self, size):
        self.__size = size


class Bolt:
    def __init__(self, size):
        self.__size = size


def compare(nut, bolt):
    if not (isinstance(nut, Nut) and isinstance(bolt, Bolt)):
        raise TypeError("compare(nut, bolt) please")
    calls[0] += 1
    a, b = nut._Nut__size, bolt._Bolt__size
    return (a > b) - (a < b)


def run(sizes_n, sizes_b):
    nuts, bolts = [Nut(s) for s in sizes_n], [Bolt(s) for s in sizes_b]
    calls[0] = 0
    pairs = list(match(nuts, bolts))
    used = calls[0]
    fits = all(compare(n, b) == 0 for n, b in pairs)
    n = len(sizes_n)
    return len(pairs) == n and len({id(q[0]) for q in pairs}) == n, fits, n < 100 or used <= n * n // 8`), ref: c`def run(sizes_n, sizes_b):
    return True, True, True`, gen: '(lambda s: (s, R.sample(s, len(s))))(R.sample(range(900), R.choice([0, 1, 2, 5, 9, 400])))', ex: ['run([3, 1, 2], [2, 3, 1]) == (True, True, True)'] }),
  fn({ en: '**A magic sieve.** `sieve_split(a, k)` divides a list in O(n) into k parts of at most ⌈n/k⌉ elements, where nothing in an earlier part is larger than anything in a later one. Sort with it (no other sorting; k ≥ 2 is fixed) in O(n log n / log k). The helper counts the total length of all lists given to the function.', hi: '**Jaadui chhalni.** `sieve_split(a, k)` list ko O(n) mein k hisson mein baant-ta hai, har ek mein zyada se zyada ⌈n/k⌉ elements, aur pehle hisse ka kuch baad wale se bada nahi. Isse sort karo (koi aur sorting nahi; k ≥ 2 pakka), O(n log n / log k). Helper function ko di gayi saari lists ki kul length ginta hai.', sig: 'run(nums, k)', forbid: ['sorted', 'sort'],
    ...withRun(c`def sieve_sort(a, k):
    pass`, c`def sieve_sort(a, k):
    if len(a) < 2:
        return a[:]
    return [x for part in sieve_split(a, k) for x in sieve_sort(part, k)]`, c`import heapq
work = [0]

def sieve_split(a, k):
    work[0] += len(a)
    heap = [(x, i) for i, x in enumerate(a)]
    heapq.heapify(heap)
    size, parts = -(-len(a) // k), []
    while heap:
        part = [heapq.heappop(heap)[1] for _ in range(min(size, len(heap)))]
        parts.append([a[i] for i in part[1::2] + part[::2]])       # shuffled a little
    return parts


def run(nums, k):
    work[0] = 0
    result, levels, size = sieve_sort(nums[:], k), 0, len(nums)
    while size > 1:
        size, levels = -(-size // k), levels + 1
    return result, work[0] <= len(nums) * levels`), ref: c`def run(nums, k):
    return sorted(nums), True`, gen: '([R.randint(0, 50) for _ in range(R.randint(0, 30))], R.randint(2, 6))', ex: ['run([3, 1, 2], 2) == ([1, 2, 3], True)'] }),
  prog({ en: '**A sorting film.** Read a line of numbers from 1 to 9. Show selection sort: before the first step and after each swap step (for i = 0 … n − 2, the smallest of the rest comes to place i, also if nothing moves) print the numbers as bars side by side: rows from the top (highest number) to the bottom, `#` for a filled place and `.` for an empty one; after each picture print a line `---`.', hi: '**Sorting film.** 1 se 9 tak ke numbers ki line padho. Selection sort dikhao: pehle kadam se pehle aur har swap kadam ke baad (i = 0 … n − 2, bache hue ka sabse chhota jagah i par, kuch na hile tab bhi) numbers ko saath-saath bars mein print karo: rows upar (sabse bada number) se neeche, bhari jagah `#`, khaali `.`; har tasveer ke baad line `---`.',
    sol: c`a = list(map(int, input().split()))

def picture():
    for level in range(max(a), 0, -1):
        print("".join("#" if x >= level else "." for x in a))
    print("---")

picture()
for i in range(len(a) - 1):
    k = min(range(i, len(a)), key=a.__getitem__)
    a[i], a[k] = a[k], a[i]
    picture()`, inputs: ['3 1 2', '2'], gen: '" ".join(str(R.randint(1, 6)) for _ in range(R.randint(1, 6)))' }),
);
