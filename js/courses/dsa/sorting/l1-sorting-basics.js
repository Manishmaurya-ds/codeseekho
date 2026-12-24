// DSA › Sorting › 1. Elementary sorts, stability and Python's sort. Replaces the old short lesson with the same id.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

const NOSORT = ['sorted', 'sort', 'heapq', 'min', 'max'];

export default lesson('sorting', 'Sorting basics: bubble, selection, insertion and stability', 'Sorting basics: bubble, selection, insertion aur stability',
  p(`**Sorting** puts items in order. It is the most-used algorithmic step in practice: binary search needs it, duplicates become neighbours, greedy algorithms process items "smallest first", databases sort for ORDER BY and merge joins, and leaderboards, file listings and search results are all sorted.

Three simple O(n²) algorithms teach the core ideas:

| Algorithm | Idea | Best | Worst | Stable | Swaps |
|---|---|---|---|---|---|
| Bubble sort | swap adjacent out-of-order pairs; the largest "bubbles" to the end each pass | O(n) with early exit | O(n²) | yes | many |
| Selection sort | find the minimum of the unsorted part, swap it to the front | O(n²) | O(n²) | no | at most n − 1 |
| Insertion sort | take the next item and shift larger items right until it fits | O(n) on sorted input | O(n²) | yes | — (shifts) |

**Stable** means equal keys keep their original relative order. It matters when you sort by one key after another (sort by name, then stably by city: people in the same city stay in name order).

The number of **inversions** (pairs i < j with a[i] > a[j]) measures how unsorted a list is. Bubble sort makes exactly that many swaps and insertion sort exactly that many shifts, which is why insertion sort is great on nearly-sorted data and why real libraries use it for small pieces.

Any sort that only **compares** items needs Ω(n log n) comparisons in the worst case. Python's built-in \`sorted\` / \`list.sort\` is **Timsort**: O(n log n) worst case, O(n) on already-sorted runs, and stable. In real code, use it with a \`key\` function; write your own sorts to understand them, and because interviews ask.`,
    `**Sorting** items ko kram mein rakhti hai. Practice mein ye sabse zyada use hone wala algorithmic kadam hai: binary search ko iski zaroorat hai, duplicates padosi ban jaate hain, greedy algorithms items ko "sabse chhota pehle" process karte hain, databases ORDER BY aur merge joins ke liye sort karte hain, aur leaderboards, file listings aur search results sab sorted hote hain.

Teen saral O(n²) algorithms mool idea sikhaate hain:

| Algorithm | Idea | Best | Worst | Stable | Swaps |
|---|---|---|---|---|---|
| Bubble sort | galat kram ke padosi jode swap karo; har pass sabse bada aakhir tak "bubble" karta hai | early exit ke saath O(n) | O(n²) | haan | bahut |
| Selection sort | unsorted hisse ka minimum dhoondho, use aage swap karo | O(n²) | O(n²) | nahi | zyada se zyada n − 1 |
| Insertion sort | agla item lo aur bade items right khiskaao jab tak wo fit na ho | sorted input par O(n) | O(n²) | haan | — (shifts) |

**Stable** matlab barabar keys apna asli aapsi kram rakhti hain. Ye tab zaroori hai jab ek key ke baad doosri key se sort karo (naam se sort, phir city se stably: ek city ke log naam ke kram mein rehte hain).

**Inversions** ki ginti (jode i < j jahan a[i] > a[j]) batati hai list kitni unsorted hai. Bubble sort bilkul utne swaps aur insertion sort bilkul utne shifts karta hai, isiliye insertion sort lagbhag sorted data par shaandaar hai aur asli libraries chhote tukdon ke liye ise use karti hain.

Jo bhi sort sirf items **compare** karta hai use worst case mein Ω(n log n) comparisons chahiye. Python ka built-in \`sorted\` / \`list.sort\` **Timsort** hai: worst case O(n log n), pehle se sorted runs par O(n), aur stable. Asli code mein ise \`key\` function ke saath use karo; apne sorts samajhne ke liye likho, aur kyunki interviews poochhte hain.`),

  h('Insertion sort, step by step', 'Insertion sort, kadam dar kadam'),
  ex('Shifting items into place', 'Items ko unki jagah khiskaana', c`def insertion_sort(a):
    a = a[:]
    shifts = 0
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:      # strictly greater: keeps equal items in order (stable)
            a[j + 1] = a[j]               # shift right
            j -= 1
            shifts += 1
        a[j + 1] = key
        print(f"after i={i}: {a}")
    return a, shifts

print(insertion_sort([5, 2, 4, 6, 1, 3]))`,
    `- Invariant: before step i, a[:i] is sorted. We lift out a[i] and shift every larger item of the sorted part one place right, then drop key into the gap.
- Using \`>\` (not \`>=\`) means equal items never pass each other, so the sort is stable.
- The total number of shifts, 9 here, equals the number of inversions in the input.`,
    `- Invariant: step i se pehle a[:i] sorted hai. a[i] uthaate hain aur sorted hisse ke har bade item ko ek jagah right khiskaate hain, phir key ko khaali jagah mein rakhte hain.
- \`>=\` ki jagah \`>\` use karne se barabar items ek doosre ko paar nahi karte, isliye sort stable hai.
- Kul shifts, yahan 9, input ke inversions ke barabar hain.`),
  ex('Sorting by several keys', 'Kai keys se sort karna', c`people = [("Riya", "Pune", 21), ("Aman", "Delhi", 25), ("Zoya", "Pune", 19), ("Dev", "Delhi", 25)]

by_city_then_age_desc = sorted(people, key=lambda p: (p[1], -p[2]))
print(by_city_then_age_desc)

# the same result with two stable sorts: secondary key first, then primary key
step1 = sorted(people, key=lambda p: p[2], reverse=True)
step2 = sorted(step1, key=lambda p: p[1])
print(step2 == by_city_then_age_desc)`,
    `- A tuple key sorts by the first item, then breaks ties with the second. Negating a number reverses its order inside the tuple.
- Because Python's sort is stable, sorting by the secondary key first and then by the primary key gives the same order. This trick also works for keys you can't negate, like strings in reverse.
- Aman and Dev (Delhi, 25) tie on both keys and keep their original order.`,
    `- Tuple key pehle item se sort karti hai, phir barabari doosre se todti hai. Number ko negative karne se tuple ke andar uska kram ulta hota hai.
- Python ka sort stable hai, isliye pehle secondary key se phir primary key se sort karna same kram deta hai. Ye trick un keys ke liye bhi chalti hai jinhe negative nahi kar sakte, jaise ulte kram mein strings.
- Aman aur Dev (Delhi, 25) dono keys par barabar hain aur apna asli kram rakhte hain.`),
  tip(`\`sorted(x)\` returns a new list and works on any iterable; \`x.sort()\` sorts a list in place and returns None. Writing \`x = x.sort()\` is a classic bug that leaves x as None.`,
    `\`sorted(x)\` nayi list deta hai aur kisi bhi iterable par chalta hai; \`x.sort()\` list ko jagah par sort karke None return karta hai. \`x = x.sort()\` likhna classic bug hai jo x ko None bana deta hai.`),
  warn(`Selection sort is not stable: swapping the minimum to the front can jump an item over an equal one. If you need stability with few writes, use insertion sort.`,
    `Selection sort stable nahi hai: minimum ko aage swap karne se koi item barabar item ke upar se kood sakta hai. Kam writes ke saath stability chahiye to insertion sort use karo.`),

  quiz(
    mcq('Which sort makes at most n − 1 swaps?', 'Kaunsa sort zyada se zyada n − 1 swaps karta hai?', ['Selection sort', 'Bubble sort', 'Insertion sort'], 0, 'One swap per position.', 'Har position ek swap.'),
    mcq('Insertion sort on an already sorted list takes…', 'Pehle se sorted list par insertion sort kitna leta hai?', ['O(n)', 'O(n²)', 'O(n log n)', 'O(1)'], 0, 'No shifts at all.', 'Koi shift nahi.'),
    mcq('A sort is stable if…', 'Sort stable hai agar…', [['equal keys keep their relative order', 'barabar keys apna aapsi kram rakhein'], ['it uses O(1) memory', 'O(1) memory use kare'], ['it never swaps', 'kabhi swap na kare']], 0, 'Needed for multi-key sorting.', 'Multi-key sorting ke liye zaroori.'),
    mcq('Number of inversions in [3, 1, 2]?', '[3, 1, 2] mein inversions?', ['2', '1', '3', '0'], 0, '(3, 1) and (3, 2).', '(3, 1) aur (3, 2).'),
    out('a = [3, 1, 2]\nb = a.sort()\nprint(a, b)', '[1, 2, 3] None', 'list.sort works in place and returns None.', 'list.sort jagah par kaam karta hai aur None deta hai.'),
    out('print(sorted(["b", "A", "a", "B"]), sorted(["b", "A", "a", "B"], key=str.lower))', "['A', 'B', 'a', 'b'] ['A', 'a', 'b', 'B']", 'Uppercase sorts first; key=str.lower ignores case (and is stable).', 'Uppercase pehle; key=str.lower case ignore karta hai (aur stable hai).'),
  ),

  h('Practice: write the classic sorts', 'Practice: classic sorts likho'),
  fn({ en: 'Implement **bubble sort** with an early exit when a pass makes no swaps. Return a new sorted list (no built-in sorting).', hi: 'Pass mein koi swap na ho to jaldi rukne wala **bubble sort** banao. Nayi sorted list return karo (built-in sorting nahi).', sig: 'bubble_sort(nums)', one: true, forbid: NOSORT,
    sol: c`def bubble_sort(nums):
    a = nums[:]
    n = len(a)
    for end in range(n - 1, 0, -1):
        swapped = False
        for i in range(end):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                swapped = True
        if not swapped:
            break                    # already sorted
    return a`, ref: c`def bubble_sort(nums):
    return sorted(nums)`, gen: 'rand_list(R, nmax=12)', ex: ['bubble_sort([5, 1, 4, 2, 8]) == [1, 2, 4, 5, 8]', 'bubble_sort([]) == []'] }),
  fn({ en: 'Return the list of arrays after each **pass** of bubble sort (without early exit, n − 1 passes for n ≥ 2; each pass bubbles the largest remaining item to the end). For n ≤ 1 return [].', hi: 'Bubble sort ke har **pass** ke baad ke arrays ki list (early exit ke bina, n ≥ 2 ke liye n − 1 passes; har pass bacha sabse bada item aakhir tak le jaata hai). n ≤ 1 ke liye [].', sig: 'bubble_passes(nums)', one: true, forbid: NOSORT,
    sol: c`def bubble_passes(nums):
    a = nums[:]
    states = []
    for end in range(len(a) - 1, 0, -1):
        for i in range(end):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
        states.append(a[:])
    return states`, gen: 'rand_list(R, R.randint(0, 6), lo=0, hi=9)', ex: ['bubble_passes([3, 1, 2]) == [[1, 2, 3], [1, 2, 3]]', 'bubble_passes([4, 3, 2, 1]) == [[3, 2, 1, 4], [2, 1, 3, 4], [1, 2, 3, 4]]'] }),
  fn({ en: 'Return the number of swaps bubble sort performs on `nums` (it equals the number of inversions).', hi: '`nums` par bubble sort kitne swaps karta hai (ye inversions ki ginti ke barabar hai).', sig: 'bubble_swaps(nums)', one: true,
    sol: c`def bubble_swaps(nums):
    a = nums[:]
    swaps = 0
    for end in range(len(a) - 1, 0, -1):
        for i in range(end):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                swaps += 1
    return swaps`, ref: c`def bubble_swaps(nums):
    return sum(1 for i in range(len(nums)) for j in range(i + 1, len(nums)) if nums[i] > nums[j])`, gen: 'rand_list(R, R.randint(0, 10), lo=0, hi=6)', ex: ['bubble_swaps([3, 2, 1]) == 3', 'bubble_swaps([1, 2, 3]) == 0'] }),
  fn({ en: 'Implement **selection sort**: for each position, find the minimum of the rest and swap it into place. Return a new sorted list (no built-in sorting, no `min`).', hi: '**Selection sort** banao: har position ke liye baaki ka minimum dhoondho aur use jagah par swap karo. Nayi sorted list return karo (built-in sorting nahi, `min` nahi).', sig: 'selection_sort(nums)', one: true, forbid: NOSORT,
    sol: c`def selection_sort(nums):
    a = nums[:]
    for i in range(len(a)):
        m = i
        for j in range(i + 1, len(a)):
            if a[j] < a[m]:
                m = j
        a[i], a[m] = a[m], a[i]
    return a`, ref: c`def selection_sort(nums):
    return sorted(nums)`, gen: 'rand_list(R, nmax=12)', ex: ['selection_sort([64, 25, 12, 22, 11]) == [11, 12, 22, 25, 64]'] }),
  fn({ en: 'Run selection sort and return the list of `(i, m)` swaps it performs, one per position i in 0..n−2, where m is the index of the minimum of a[i:] (the **first** minimum on ties). Include swaps where m == i.', hi: 'Selection sort chalao aur uske kiye swaps `(i, m)` ki list return karo, har position i in 0..n−2 ke liye ek, jahan m a[i:] ke minimum ka index hai (barabari mein **pehla** minimum). m == i wale swaps bhi shaamil karo.', sig: 'selection_swaps(nums)', one: true, forbid: NOSORT,
    sol: c`def selection_swaps(nums):
    a = nums[:]
    out = []
    for i in range(len(a) - 1):
        m = i
        for j in range(i + 1, len(a)):
            if a[j] < a[m]:
                m = j
        out.append((i, m))
        a[i], a[m] = a[m], a[i]
    return out`, gen: 'rand_list(R, R.randint(0, 7), lo=0, hi=9)', ex: ['selection_swaps([3, 1, 2]) == [(0, 1), (1, 2)]'] }),
  fn({ en: 'Implement **insertion sort** (stable, shifting larger items right). Return a new sorted list.', hi: '**Insertion sort** banao (stable, bade items right khiskaate hue). Nayi sorted list return karo.', sig: 'insertion_sort(nums)', one: true, forbid: NOSORT,
    sol: c`def insertion_sort(nums):
    a = nums[:]
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a`, ref: c`def insertion_sort(nums):
    return sorted(nums)`, gen: 'rand_list(R, nmax=12)', big: 'list(range(5000))', limit: 1, ex: ['insertion_sort([5, 2, 4, 6, 1, 3]) == [1, 2, 3, 4, 5, 6]'] }),
  fn({ en: 'Sort a list of (key, label) pairs by key only, **stably**, with insertion sort (equal keys keep their input order). Return the new list.', hi: '(key, label) jodon ki list ko sirf key se **stably** insertion sort se sort karo (barabar keys input ka kram rakhein). Nayi list return karo.', sig: 'stable_sort_by_key(pairs)', one: true, forbid: NOSORT,
    sol: c`def stable_sort_by_key(pairs):
    a = pairs[:]
    for i in range(1, len(a)):
        item = a[i]
        j = i - 1
        while j >= 0 and a[j][0] > item[0]:     # strictly greater keeps stability
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = item
    return a`, ref: c`def stable_sort_by_key(pairs):
    return sorted(pairs, key=lambda p: p[0])`, gen: '[(R.randint(0, 3), ch) for ch in rand_str(R, R.randint(0, 8), "abcdefgh")]', ex: ['stable_sort_by_key([(2, "a"), (1, "b"), (2, "c"), (1, "d")]) == [(1, "b"), (1, "d"), (2, "a"), (2, "c")]'] }),
  fn({ en: 'Bubble sort with early exit stops after the first pass **without** a swap. Return how many passes it makes on `nums` (this last, quiet pass counts too). Lists with fewer than two items: 0.', hi: 'Early exit wala bubble sort pehle **bina swap** wale pass ke baad rukta hai. `nums` par kitne passes karta hai (yeh aakhri, shaant pass bhi gino)? Do se kam items: 0.', sig: 'passes_needed(nums)', one: true,
    sol: c`def passes_needed(nums):
    a, passes = nums[:], 0
    swapped = len(a) > 1
    while swapped:
        swapped = False
        passes += 1
        for i in range(len(a) - 1):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                swapped = True
    return passes`, ref: c`def passes_needed(nums):
    # one pass lets every item with bigger ones before it go one place to the left
    if len(nums) < 2:
        return 0
    return 1 + max(sum(y > x for y in nums[:i]) for i, x in enumerate(nums))`, gen: 'rand_list(R, R.randint(0, 9), 0, 9)', ex: ['passes_needed([1, 2, 3]) == 1', 'passes_needed([2, 3, 1]) == 3', 'passes_needed([3, 1, 2]) == 2'] }),
  fn({ en: 'Return the **minimum number of swaps** (any two positions) needed to sort a list of distinct numbers. Map each value to its sorted position; every cycle of length L needs L − 1 swaps.', hi: 'Alag numbers ki list sort karne ke liye **kam se kam swaps** (koi bhi do positions). Har value ko uski sorted position se map karo; lambai L ka har cycle L − 1 swaps leta hai.', sig: 'min_swaps_to_sort(nums)', one: true,
    sol: c`def min_swaps_to_sort(nums):
    target = {v: i for i, v in enumerate(sorted(nums))}
    seen = [False] * len(nums)
    swaps = 0
    for i in range(len(nums)):
        length = 0
        j = i
        while not seen[j]:
            seen[j] = True
            j = target[nums[j]]           # where this value belongs
            length += 1
        if length:
            swaps += length - 1
    return swaps`, ref: c`def min_swaps_to_sort(nums):
    from collections import deque
    start, goal = tuple(nums), tuple(sorted(nums))
    dist = {start: 0}
    q = deque([start])
    while q:
        s = q.popleft()
        if s == goal:
            return dist[s]
        for i in range(len(s)):
            for j in range(i + 1, len(s)):
                t = list(s)
                t[i], t[j] = t[j], t[i]
                t = tuple(t)
                if t not in dist:
                    dist[t] = dist[s] + 1
                    q.append(t)`, gen: 'R.sample(range(20), R.randint(0, 6))', ex: ['min_swaps_to_sort([4, 3, 2, 1]) == 2', 'min_swaps_to_sort([1, 5, 4, 3, 2]) == 2', 'min_swaps_to_sort([10, 19, 6, 3, 5]) == 2'] }),

  h('Practice: problems solved by sorting', 'Practice: sorting se hal hone wale problems'),
  fn({ en: 'Sort arr1 so that the elements that appear in arr2 come first in arr2\'s order, followed by the remaining elements in ascending order.', hi: 'arr1 ko aise sort karo ki arr2 mein aane wale elements pehle arr2 ke kram mein aayein, phir baaki elements badhte kram mein.', sig: 'relative_sort_array(arr1, arr2)',
    sol: c`def relative_sort_array(arr1, arr2):
    rank = {v: i for i, v in enumerate(arr2)}
    return sorted(arr1, key=lambda x: (rank.get(x, len(arr2)), x))`, gen: '(lambda b: ([R.choice(b + [R.randint(20, 30)]) for _ in range(R.randint(0, 10))], b))(R.sample(range(10), R.randint(1, 5)))', ex: ['relative_sort_array([9, 3, 9, 21, 3], [9, 3, 1, 6]) == [9, 9, 3, 3, 21]', 'relative_sort_array([4, 5], [9, 1, 4, 5]) == [4, 5]'] }),
  fn({ en: 'Return the names sorted by height in descending order (heights are distinct).', hi: 'Naam height ke ghatte kram mein sorted return karo (heights alag hain).', sig: 'sort_people(names, heights)',
    sol: c`def sort_people(names, heights):
    return [name for _, name in sorted(zip(heights, names), reverse=True)]`, gen: '(lambda n: (R.sample(["Mary", "John", "Emma", "Bob", "Asha", "Ravi"], n), R.sample(range(150, 190), n)))(R.randint(1, 6))', ex: ['sort_people([\'Ravi\', \'Mary\'], [155, 169]) == [\'Mary\', \'Ravi\']', 'sort_people([\'Emma\'], [178]) == [\'Emma\']'] }),
  fn({ en: 'Scores are distinct. Return each athlete\'s rank as a string: "Gold Medal", "Silver Medal", "Bronze Medal" for the top three, then "4", "5", …', hi: 'Scores alag hain. Har athlete ka rank string mein: top teen ke liye "Gold Medal", "Silver Medal", "Bronze Medal", phir "4", "5", …', sig: 'find_relative_ranks(score)', one: true,
    sol: c`def find_relative_ranks(score):
    medals = ["Gold Medal", "Silver Medal", "Bronze Medal"]
    out = [""] * len(score)
    for place, i in enumerate(sorted(range(len(score)), key=lambda i: -score[i])):
        out[i] = medals[place] if place < 3 else str(place + 1)
    return out`, gen: 'R.sample(range(100), R.randint(1, 7))', ex: ['find_relative_ranks([15, 59]) == [\'Silver Medal\', \'Gold Medal\']', 'find_relative_ranks([47]) == [\'Gold Medal\']'] }),
  fn({ en: 'Replace each element by its rank: the smallest value gets 1, equal values get the same rank, ranks are consecutive.', hi: 'Har element ko uske rank se badlo: sabse chhoti value ko 1, barabar values ko same rank, ranks lagaatar.', sig: 'array_rank_transform(arr)', one: true,
    sol: c`def array_rank_transform(arr):
    rank = {v: i + 1 for i, v in enumerate(sorted(set(arr)))}
    return [rank[v] for v in arr]`, gen: 'rand_list(R, lo=-5, hi=5)', ex: ['array_rank_transform([0, 4, -2, -3, -1, 5, -3]) == [4, 5, 2, 1, 3, 6, 1]', 'array_rank_transform([-3, 5, 5, -3]) == [1, 2, 2, 1]'] }),
  fn({ en: 'Move students (positions) to seats (positions), one step = move one student by 1. Return the minimum total moves: sort both and pair them in order.', hi: 'Students (positions) ko seats (positions) tak le jao, ek kadam = ek student ko 1 khiskaana. Kam se kam kul kadam: dono sort karke kram se jodo.', sig: 'min_moves_to_seat(seats, students)',
    sol: c`def min_moves_to_seat(seats, students):
    return sum(abs(a - b) for a, b in zip(sorted(seats), sorted(students)))`, ref: c`from itertools import permutations

def min_moves_to_seat(seats, students):
    return min(sum(abs(a - b) for a, b in zip(seats, p)) for p in permutations(students))`, gen: '(lambda n: (rand_list(R, n, lo=1, hi=10), rand_list(R, n, lo=1, hi=10)))(R.randint(1, 6))', ex: ['min_moves_to_seat([3, 10, 7, 7, 2, 1], [10, 4, 2, 10, 8, 7]) == 11', 'min_moves_to_seat([5, 2, 4, 5], [1, 3, 4, 5]) == 3'] }),
  fn({ en: 'Group the 2n numbers into n pairs to maximise Σ min(pair). Sort and add every element at an even index.', hi: '2n numbers ko n jodon mein group karo taaki Σ min(jodi) maximum ho. Sort karke har even index ka element jodo.', sig: 'array_pair_sum(nums)', one: true,
    sol: c`def array_pair_sum(nums):
    return sum(sorted(nums)[::2])`, ref: c`def array_pair_sum(nums):
    def best(rest):
        if not rest:
            return 0
        a = rest[0]
        return max(min(a, rest[j]) + best(rest[1:j] + rest[j + 1:]) for j in range(1, len(rest)))
    return best(list(nums))`, gen: 'rand_list(R, 2 * R.randint(1, 4), lo=-5, hi=10)', ex: ['array_pair_sum([2, -1, -3, -3, -3, -5, 4, -3]) == -9', 'array_pair_sum([9, 7, 5, 5, 2, 7, 6, 5]) == 20'] }),
  fn({ en: 'Return the largest perimeter of a triangle with positive area using three of the lengths, or 0. Sort descending and check consecutive triples a ≥ b ≥ c with b + c > a.', hi: 'Teen lambaiyon se positive area wale triangle ka sabse bada perimeter, ya 0. Ghatte kram mein sort karo aur lagaatar triples a ≥ b ≥ c check karo jahan b + c > a.', sig: 'largest_perimeter(nums)', one: true,
    sol: c`def largest_perimeter(nums):
    a = sorted(nums, reverse=True)
    for i in range(len(a) - 2):
        if a[i + 1] + a[i + 2] > a[i]:
            return a[i] + a[i + 1] + a[i + 2]
    return 0`, ref: c`from itertools import combinations

def largest_perimeter(nums):
    return max([sum(t) for t in combinations(nums, 3) if max(t) * 2 < sum(t)], default=0)`, gen: 'rand_list(R, R.randint(3, 8), lo=1, hi=15)', ex: ['largest_perimeter([13, 7, 15, 15, 12, 10, 15, 13]) == 45', 'largest_perimeter([9, 13, 5, 1, 14, 1, 14]) == 41'] }),
  fn({ en: 'Return the maximum product of three numbers in the list: either the three largest, or the two smallest (both negative) times the largest.', hi: 'List ke teen numbers ka maximum guna: ya teen sabse bade, ya do sabse chhote (dono negative) guna sabse bada.', sig: 'maximum_product_three(nums)', one: true,
    sol: c`def maximum_product_three(nums):
    a = sorted(nums)
    return max(a[-1] * a[-2] * a[-3], a[0] * a[1] * a[-1])`, ref: c`from itertools import combinations

def maximum_product_three(nums):
    return max(x * y * z for x, y, z in combinations(nums, 3))`, gen: 'rand_list(R, R.randint(3, 8), lo=-10, hi=10)', ex: ['maximum_product_three([-8, -9, 10, -5, -5, -9, 7, -10]) == 900', 'maximum_product_three([9, -2, 5, -8, 2, 1, 3]) == 144'] }),
  fn({ en: 'For every two candies bought, a third one costing no more than the cheaper of the two is free. Return the minimum total cost: sort descending and skip every third candy.', hi: 'Har do khareedi candies par teesri, jo dono mein sasti se zyada mehngi na ho, muft. Kam se kam kul keemat: ghatte kram mein sort karo aur har teesri candy chhodo.', sig: 'minimum_cost_candies(cost)', one: true,
    sol: c`def minimum_cost_candies(cost):
    return sum(c for i, c in enumerate(sorted(cost, reverse=True)) if i % 3 != 2)`, gen: 'rand_list(R, R.randint(1, 10), lo=1, hi=20)', ex: ['minimum_cost_candies([2, 16, 12, 12, 15, 12, 19, 12, 14, 1]) == 86', 'minimum_cost_candies([16, 9, 20, 4, 9, 2, 10]) == 56'] }),
  fn({ en: 'Child i is content with a cookie of size ≥ g[i]. Each child gets at most one cookie. Return the maximum number of content children: sort both and match greedily.', hi: 'Bachcha i size ≥ g[i] ki cookie se khush hai. Har bachche ko zyada se zyada ek cookie. Maximum khush bachche: dono sort karke greedy milao.', sig: 'find_content_children(g, s)',
    sol: c`def find_content_children(g, s):
    g, s = sorted(g), sorted(s)
    child = 0
    for cookie in s:
        if child < len(g) and cookie >= g[child]:
            child += 1
    return child`, ref: c`from itertools import permutations

def find_content_children(g, s):
    best = 0
    for p in permutations(s, min(len(g), len(s))):
        for q in permutations(g, len(p)):
            best = max(best, sum(1 for a, b in zip(q, p) if b >= a))
    return best`, gen: '(rand_list(R, R.randint(1, 4), lo=1, hi=6), rand_list(R, R.randint(0, 4), lo=1, hi=6))', ex: ['find_content_children([6, 1, 1, 2], [3, 2, 4, 6]) == 4', 'find_content_children([5, 5, 4, 2], [2, 4, 3, 1]) == 2'] }),
  fn({ en: 'Pick k scores to minimise (highest − lowest). Sort and slide a window of size k.', hi: 'k scores aise chuno ki (sabse zyada − sabse kam) minimum ho. Sort karke size k ki window khiskaao.', sig: 'minimum_difference_k(nums, k)',
    sol: c`def minimum_difference_k(nums, k):
    a = sorted(nums)
    return min(a[i + k - 1] - a[i] for i in range(len(a) - k + 1))`, ref: c`from itertools import combinations

def minimum_difference_k(nums, k):
    return min(max(c) - min(c) for c in combinations(nums, k))`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 8), lo=0, hi=30))', ex: ['minimum_difference_k([14, 30, 27, 12, 14, 23, 26, 28], 6) == 14', 'minimum_difference_k([1, 30, 10, 6, 20, 9], 5) == 19'] }),
  fn({ en: 'Return all pairs [a, b] (a < b) of distinct values whose difference equals the minimum absolute difference, in ascending order. Sort; only neighbours can be closest.', hi: 'Alag values ke saare jode [a, b] (a < b) jinka farak minimum absolute difference ke barabar ho, badhte kram mein. Sort karo; sirf padosi sabse paas ho sakte hain.', sig: 'minimum_abs_difference(arr)', one: true,
    sol: c`def minimum_abs_difference(arr):
    a = sorted(arr)
    best = min(b - x for x, b in zip(a, a[1:]))
    return [[x, b] for x, b in zip(a, a[1:]) if b - x == best]`, ref: c`def minimum_abs_difference(arr):
    d = min(abs(x - y) for i, x in enumerate(arr) for y in arr[i + 1:])
    return sorted([min(x, y), max(x, y)] for i, x in enumerate(arr) for y in arr[i + 1:] if abs(x - y) == d)`, gen: 'R.sample(range(-15, 15), R.randint(2, 8))', ex: ['minimum_abs_difference([8, -7, 6, 2, 9, 0, 7]) == [[6, 7], [7, 8], [8, 9]]', 'minimum_abs_difference([13, -1, -9, 10]) == [[10, 13]]'] }),
  fn({ en: 'One operation lowers (one copy of) the largest value to the next smaller distinct value. Return the number of operations until all elements are equal. In sorted order, each element costs the number of distinct values below it.', hi: 'Ek operation sabse badi value (ki ek copy) ko agli chhoti alag value tak ghatata hai. Saare elements barabar hone tak operations ki ginti. Sorted kram mein har element ki keemat usse neeche alag values ki ginti hai.', sig: 'reduction_operations(nums)', one: true,
    sol: c`def reduction_operations(nums):
    a = sorted(nums)
    ops = steps = 0
    for i in range(1, len(a)):
        if a[i] != a[i - 1]:
            steps += 1
        ops += steps
    return ops`, ref: c`def reduction_operations(nums):
    a = nums[:]
    ops = 0
    while len(set(a)) > 1:
        top = max(a)
        nxt = max(v for v in a if v < top)
        a[a.index(top)] = nxt
        ops += 1
    return ops`, gen: 'rand_list(R, R.randint(1, 8), lo=1, hi=5)', ex: ['reduction_operations([2, 2, 2, 3, 4, 3, 5, 5]) == 10', 'reduction_operations([3, 5, 5, 3, 2, 1, 4, 2]) == 17'] }),

  h('Practice: show your work', 'Practice: kaam dikhaao'),
  prog({ en: '**Insertion sort, round by round.** Read n and a line of n integers. Run insertion sort and, after inserting each element from index 1 to n − 1, print the whole array on one line.', hi: '**Insertion sort, round ke baad round.** n aur n integers ki line padho. Insertion sort chalao aur index 1 se n − 1 tak har element daalne ke baad poora array ek line par print karo.',
    sol: c`n = int(input())
a = list(map(int, input().split()))
for i in range(1, n):
    key, j = a[i], i - 1
    while j >= 0 and a[j] > key:
        a[j + 1] = a[j]
        j -= 1
    a[j + 1] = key
    print(*a)`, inputs: ['5\n7 2 9 4 1'], gen: '(lambda a: f"{len(a)}\\n" + " ".join(map(str, a)))(rand_list(R, R.randint(2, 7), lo=0, hi=9))' }),
  prog({ en: '**Insertion sort, the last element.** The list is sorted except its last element. Insert that element: each time an item shifts right, print the array (with the shifted item duplicated); finally print the array with the element in place.', hi: '**Insertion sort, aakhri element.** List ka aakhri element chhod kar baaki sorted hai. Us element ko daalo: har baar jab koi item right khiske, array print karo (khiske item ki copy ke saath); aakhir mein element ke jagah par hone wala array print karo.',
    sol: c`n = int(input())
a = list(map(int, input().split()))
key = a[-1]
j = n - 2
while j >= 0 and a[j] > key:
    a[j + 1] = a[j]
    print(*a)
    j -= 1
a[j + 1] = key
print(*a)`, inputs: ['5\n1 3 7 9 4'], gen: '(lambda a: f"{len(a)}\\n" + " ".join(map(str, a)))(sorted(R.sample(range(1, 20), R.randint(1, 6))) + [R.randint(0, 20)])' }),
  prog({ en: '**Counting swaps.** Read n and n integers. Run bubble sort and print three lines: "Array is sorted in K swaps.", "First Element: X", "Last Element: Y".', hi: '**Counting swaps.** n aur n integers padho. Bubble sort chalao aur teen lines print karo: "Array is sorted in K swaps.", "First Element: X", "Last Element: Y".',
    sol: c`n = int(input())
a = list(map(int, input().split()))
swaps = 0
for end in range(n - 1, 0, -1):
    for i in range(end):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]
            swaps += 1
print(f"Array is sorted in {swaps} swaps.")
print(f"First Element: {a[0]}")
print(f"Last Element: {a[-1]}")`, inputs: ['4\n4 1 3 2'], gen: '(lambda a: f"{len(a)}\\n" + " ".join(map(str, a)))(rand_list(R, R.randint(1, 8), lo=0, hi=9))' }),
);
