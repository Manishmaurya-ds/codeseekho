// DSA › Arrays › 8. Intervals and sweep lines. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

const IV = (n, span, lo = 0) => `[(lambda a: [a, a + R.randint(${lo}, ${span})])(R.randint(0, 20)) for _ in range(R.randint(${n}))]`;

export default lesson('intervals', 'Intervals: merging, scheduling and sweep lines', 'Intervals: merging, scheduling aur sweep lines',
  p(`An **interval** [start, end] describes a stretch of time or space: a meeting, a booking, a range of IP addresses, a gene on a chromosome. Interval problems reduce to a few questions: do two intervals overlap, how do we merge them, how many overlap at once, and which ones should we keep?

**Overlap test** for closed intervals [a, b] and [c, d]: they overlap exactly when \`a <= d and c <= b\` (equivalently \`max(a, c) <= min(b, d)\`). Their intersection is [max(a, c), min(b, d)].

Three patterns solve nearly everything:
1. **Sort by start, then merge**: walk in start order; if the next interval starts before the current one ends, extend the end, otherwise start a new block. O(n log n).
2. **Sort by end, then greedy**: to keep the most non-overlapping intervals (activity selection), always take the one that **finishes first**; it leaves the most room for the rest. The same idea gives the minimum arrows for balloons.
3. **Sweep line**: turn each interval into two events, +1 at its start and −1 at its end, sort the events and scan, keeping a running count. The maximum count is the most simultaneous overlaps (minimum meeting rooms, peak load, maximum people at a party).

Calendars (Google Calendar's free/busy), CPU scheduling, video players merging buffered ranges and databases merging index ranges all use these.`,
    `**Interval** [start, end] samay ya jagah ka ek hissa batata hai: meeting, booking, IP addresses ki range, chromosome par gene. Interval problems kuch sawaalon tak simat jaate hain: kya do intervals overlap karte hain, unhe kaise milaayein, ek saath kitne overlap karte hain, aur kaunse rakhein?

Band intervals [a, b] aur [c, d] ka **overlap test**: wo tabhi overlap karte hain jab \`a <= d and c <= b\` (barabar: \`max(a, c) <= min(b, d)\`). Unka intersection [max(a, c), min(b, d)] hai.

Teen patterns lagbhag sab hal karte hain:
1. **Start se sort, phir merge**: start ke kram mein chalo; agar agla interval current ke khatam hone se pehle shuru ho to end badhao, warna naya block shuru karo. O(n log n).
2. **End se sort, phir greedy**: sabse zyada non-overlapping intervals rakhne ke liye (activity selection) hamesha wo lo jo **sabse pehle khatam** ho; ye baaki ke liye sabse zyada jagah chhodta hai. Yahi idea balloons ke liye kam se kam arrows deta hai.
3. **Sweep line**: har interval ko do events banao, start par +1 aur end par −1, events sort karke scan karo, running count rakhte hue. Maximum count sabse zyada ek saath overlaps hai (kam se kam meeting rooms, peak load, party mein sabse zyada log).

Calendars (Google Calendar ka free/busy), CPU scheduling, buffered ranges milaane wale video players aur index ranges milaane wale databases sab inhe use karte hain.`),

  h('Merge after sorting by start', 'Start se sort karke merge'),
  ex('Merging overlapping intervals', 'Overlap karne wale intervals milaana', c`def merge(intervals):
    out = []
    for start, end in sorted(intervals):          # sort by start
        if out and start <= out[-1][1]:           # overlaps the last block
            out[-1][1] = max(out[-1][1], end)     # extend it
        else:
            out.append([start, end])              # a new block
    return out

print(merge([[1, 3], [8, 10], [2, 6], [15, 18], [17, 20]]))`,
    `- Sorted: [1,3], [2,6], [8,10], [15,18], [17,20]. [2,6] starts before 3 ends → block becomes [1,6]. [8,10] starts after 6 → new block. [17,20] overlaps [15,18] → [15,20].
- \`max(...)\` matters when one interval sits entirely inside another, like [1, 10] followed by [2, 3].`,
    `- Sorted: [1,3], [2,6], [8,10], [15,18], [17,20]. [2,6], 3 khatam hone se pehle shuru → block [1,6]. [8,10], 6 ke baad shuru → naya block. [17,20], [15,18] se overlap → [15,20].
- \`max(...)\` tab zaroori hai jab ek interval doosre ke poora andar ho, jaise [1, 10] ke baad [2, 3].`),
  ex('Sweep line: how many overlap at once?', 'Sweep line: ek saath kitne overlap?', c`def max_overlap(intervals):
    events = []
    for s, e in intervals:          # half-open meetings [s, e)
        events.append((s, 1))
        events.append((e, -1))
    events.sort()                   # at equal times, -1 (ending) comes before +1
    best = cur = 0
    for _, delta in events:
        cur += delta
        best = max(best, cur)
    return best

print(max_overlap([[0, 30], [5, 10], [15, 20]]))
print(max_overlap([[1, 5], [5, 10]]))`,
    `- Each interval contributes a +1 event at its start and a −1 at its end. Scanning events in time order, \`cur\` is the number of intervals active right now.
- Sorting tuples puts (5, −1) before (5, 1), so a meeting ending at 5 frees its room before one starting at 5 needs it: [1, 5] and [5, 10] need just one room.
- The answer equals the minimum number of meeting rooms. O(n log n).`,
    `- Har interval apne start par +1 aur end par −1 event deta hai. Events ko samay ke kram mein scan karne par \`cur\` abhi chal rahe intervals ki ginti hai.
- Tuples sort karne se (5, −1), (5, 1) se pehle aata hai, isliye 5 par khatam hone wali meeting 5 par shuru hone wali se pehle room khaali karti hai: [1, 5] aur [5, 10] ko ek hi room chahiye.
- Jawab kam se kam meeting rooms ki ginti hai. O(n log n).`),
  tip(`Always pin down whether intervals are **closed** [a, b] (touching endpoints overlap) or **half-open** [a, b) (they don't). Problems differ on this, and it changes \`<\` vs \`<=\` in every comparison.`,
    `Hamesha tay karo ki intervals **band** [a, b] hain (chhoote endpoints overlap karte hain) ya **half-open** [a, b) (nahi karte). Problems isme alag hote hain, aur ye har comparison mein \`<\` vs \`<=\` badal deta hai.`),
  warn(`Greedy by **start** time does not maximise the number of non-overlapping intervals: one long early interval can block many short ones. Sort by **end** for that question.`,
    `**Start** time se greedy non-overlapping intervals ki ginti maximum nahi karta: ek lamba pehla interval kai chhote rok sakta hai. Us sawaal ke liye **end** se sort karo.`),

  quiz(
    mcq('Closed intervals [a, b] and [c, d] overlap when…', 'Band intervals [a, b] aur [c, d] kab overlap karte hain?', ['a <= d and c <= b', 'a < c < b', 'b <= c', 'a == c'], 0, 'Neither ends before the other starts.', 'Koi bhi doosre ke shuru hone se pehle khatam nahi hota.'),
    mcq('To keep the most non-overlapping intervals, greedily pick by…', 'Sabse zyada non-overlapping intervals rakhne ke liye greedy kis se chuno?', [['Earliest end', 'Sabse pehla end'], ['Earliest start', 'Sabse pehla start'], ['Shortest length', 'Sabse chhoti lambai']], 0, 'Finishing first leaves the most room.', 'Pehle khatam hona sabse zyada jagah chhodta hai.'),
    mcq('Minimum meeting rooms equals…', 'Kam se kam meeting rooms barabar hai…', [['The maximum number of meetings running at the same moment', 'Ek hi pal mein chal rahi meetings ki maximum ginti'], ['The number of meetings', 'Meetings ki ginti'], ['The longest meeting', 'Sabse lambi meeting']], 0, 'Sweep-line peak.', 'Sweep-line ka shikhar.'),
    out('print(sorted([[3, 4], [1, 9], [1, 2]]))', '[[1, 2], [1, 9], [3, 4]]', 'Lists sort by start, then end.', 'Lists start se, phir end se sort.'),
    out('a, b = [2, 7], [5, 10]\nprint([max(a[0], b[0]), min(a[1], b[1])])', '[5, 7]', 'Intersection of overlapping intervals.', 'Overlap karte intervals ka intersection.'),
    out('ev = sorted([(5, 1), (5, -1), (1, 1)])\nprint(ev)', '[(1, 1), (5, -1), (5, 1)]', 'Ends sort before starts at the same time.', 'Same samay par ends starts se pehle.'),
  ),

  h('Practice: merging and inserting', 'Practice: merging aur inserting'),
  fn({ en: 'Merge all overlapping (closed) intervals and return the result sorted by start.', hi: 'Saare overlap karne wale (band) intervals milao aur result start se sorted return karo.', sig: 'merge_intervals(intervals)', one: true,
    sol: c`def merge_intervals(intervals):
    out = []
    for s, e in sorted(intervals):
        if out and s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out`, ref: c`def merge_intervals(intervals):
    covered = set()
    for s, e in intervals:
        covered.update(range(2 * s, 2 * e + 1))
    out, pts = [], sorted(covered)
    for p in pts:
        if out and p == out[-1][1] + 1:
            out[-1][1] = p
        else:
            out.append([p, p])
    return [[a // 2, b // 2] for a, b in out]`, gen: IV('1, 7', 6), ex: ['merge_intervals([[16, 19], [5, 10], [1, 5]]) == [[1, 10], [16, 19]]', 'merge_intervals([[9, 13], [13, 14]]) == [[9, 14]]'] }),
  fn({ en: '`intervals` are sorted and non-overlapping. Insert `new` and merge where needed, in O(n): copy those ending before it, merge those overlapping it, copy the rest.', hi: '`intervals` sorted aur non-overlapping hain. `new` daalo aur jahan zaroori ho milao, O(n) mein: usse pehle khatam hone wale copy karo, overlap wale milao, baaki copy karo.', sig: 'insert_interval(intervals, new)', forbid: ['sort', 'sorted'],
    sol: c`def insert_interval(intervals, new):
    out, i, n = [], 0, len(intervals)
    s, e = new
    while i < n and intervals[i][1] < s:          # entirely before
        out.append(intervals[i])
        i += 1
    while i < n and intervals[i][0] <= e:         # overlapping: merge
        s, e = min(s, intervals[i][0]), max(e, intervals[i][1])
        i += 1
    out.append([s, e])
    out.extend(intervals[i:])                     # entirely after
    return out`, ref: c`def insert_interval(intervals, new):
    out = []
    for s, e in sorted(intervals + [new]):
        if out and s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out`, gen: '((lambda pts: [[pts[k], pts[k + 1]] for k in range(0, len(pts) - 1, 2)])(sorted(R.sample(range(30), 2 * R.randint(0, 5)))), (lambda a: [a, a + R.randint(0, 8)])(R.randint(0, 28)))', ex: ['insert_interval([[0, 8], [16, 21]], [20, 24]) == [[0, 8], [16, 24]]', 'insert_interval([[6, 12]], [4, 9]) == [[4, 12]]'] }),
  fn({ en: 'Given a sorted list of distinct integers, return the smallest list of ranges covering them: "a->b" for a run a..b, or "a" for a single number.', hi: 'Distinct integers ki sorted list ke liye unhe dhakne wali sabse chhoti ranges ki list: run a..b ke liye "a->b", akele number ke liye "a".', sig: 'summary_ranges(nums)', one: true,
    sol: c`def summary_ranges(nums):
    out = []
    i = 0
    while i < len(nums):
        j = i
        while j + 1 < len(nums) and nums[j + 1] == nums[j] + 1:
            j += 1
        out.append(str(nums[i]) if i == j else f"{nums[i]}->{nums[j]}")
        i = j + 1
    return out`, gen: 'sorted(R.sample(range(-5, 20), R.randint(0, 10)))', ex: ['summary_ranges([-2, 1, 4, 10, 12]) == [\'-2\', \'1\', \'4\', \'10\', \'12\']', 'summary_ranges([-2, 5, 7]) == [\'-2\', \'5\', \'7\']'] }),
  fn({ en: 'All numbers of the sorted distinct list `nums` lie in [lower, upper]. Return the missing ranges as [start, end] pairs covering every number in [lower, upper] not in nums.', hi: 'Sorted distinct list `nums` ke saare numbers [lower, upper] mein hain. Gaayab ranges [start, end] jodon ke roop mein return karo jo [lower, upper] ke har us number ko dhakein jo nums mein nahi.', sig: 'find_missing_ranges(nums, lower, upper)',
    sol: c`def find_missing_ranges(nums, lower, upper):
    out = []
    prev = lower - 1
    for x in nums + [upper + 1]:
        if x - prev >= 2:
            out.append([prev + 1, x - 1])
        prev = x
    return out`, ref: c`def find_missing_ranges(nums, lower, upper):
    have = set(nums)
    out = []
    for x in range(lower, upper + 1):
        if x not in have:
            if out and out[-1][1] == x - 1:
                out[-1][1] = x
            else:
                out.append([x, x])
    return out`, gen: '(lambda lo, hi: (sorted(R.sample(range(lo, hi + 1), R.randint(0, hi - lo + 1))), lo, hi))(R.randint(-5, 5), R.randint(5, 15))', ex: ['find_missing_ranges([1, 3, 4, 5], -2, 10) == [[-2, 0], [2, 2], [6, 10]]', 'find_missing_ranges([3, 4, 5, 6, 7, 8], 3, 8) == []'] }),
  fn({ en: 'An interval [a, b) is covered by [c, d) if c ≤ a and b ≤ d. Remove covered intervals and return how many remain. Sort by start ascending and end **descending**, then track the largest end seen.', hi: 'Interval [a, b), [c, d) se covered hai agar c ≤ a aur b ≤ d. Covered intervals hatao aur bache hue gino. Start badhte aur end **ghatte** kram mein sort karo, phir ab tak ka sabse bada end rakho.', sig: 'remove_covered_intervals(intervals)', one: true,
    sol: c`def remove_covered_intervals(intervals):
    count = max_end = 0
    for s, e in sorted(intervals, key=lambda iv: (iv[0], -iv[1])):
        if e > max_end:            # not inside any earlier interval
            count += 1
            max_end = e
    return count`, ref: c`def remove_covered_intervals(intervals):
    return sum(1 for i, (a, b) in enumerate(intervals) if not any(j != i and c <= a and b <= d for j, (c, d) in enumerate(intervals)))`, gen: '[list(t) for t in {(a, a + R.randint(1, 8)) for a in R.sample(range(15), R.randint(1, 7))}]', ex: ['remove_covered_intervals([[11, 19], [0, 3], [13, 16], [3, 6], [4, 11]]) == 4', 'remove_covered_intervals([[7, 11], [3, 9], [1, 5]]) == 3'] }),
  fn({ en: '`intervals` are sorted, disjoint half-open intervals [a, b). Remove the half-open range `to_remove` from them and return what is left.', hi: '`intervals` sorted, alag half-open intervals [a, b) hain. Unme se half-open range `to_remove` hatao aur jo bache wo return karo.', sig: 'remove_interval(intervals, to_remove)',
    sol: c`def remove_interval(intervals, to_remove):
    x, y = to_remove
    out = []
    for a, b in intervals:
        if b <= x or a >= y:          # no overlap
            out.append([a, b])
            continue
        if a < x:
            out.append([a, x])        # left piece survives
        if b > y:
            out.append([y, b])        # right piece survives
    return out`, ref: c`def remove_interval(intervals, to_remove):
    x, y = to_remove
    pts = sorted(p for a, b in intervals for p in range(a, b) if not x <= p < y)
    out = []
    for p in pts:
        if out and out[-1][1] == p:
            out[-1][1] = p + 1
        else:
            out.append([p, p + 1])
    return out`, gen: '((lambda pts: [[pts[k], pts[k + 1]] for k in range(0, len(pts) - 1, 2)])(sorted(R.sample(range(30), 2 * R.randint(0, 5)))), (lambda a: [a, a + R.randint(1, 10)])(R.randint(0, 25)))', ex: ['remove_interval([[5, 8], [18, 21]], [13, 17]) == [[5, 8], [18, 21]]', 'remove_interval([[1, 3]], [15, 16]) == [[1, 3]]'] }),
  fn({ en: 'Return the total length covered by the union of half-open intervals [a, b) (overlaps counted once).', hi: 'Half-open intervals [a, b) ke union se dhaki kul lambai (overlaps ek baar).', sig: 'union_length(intervals)', one: true,
    sol: c`def union_length(intervals):
    total = 0
    cur_s = cur_e = None
    for s, e in sorted(intervals):
        if cur_e is None or s > cur_e:
            if cur_e is not None:
                total += cur_e - cur_s
            cur_s, cur_e = s, e
        else:
            cur_e = max(cur_e, e)
    if cur_e is not None:
        total += cur_e - cur_s
    return total`, ref: c`def union_length(intervals):
    return len({p for s, e in intervals for p in range(s, e)})`, gen: IV('0, 7', 8), ex: ['union_length([[1, 4], [2, 6], [8, 9]]) == 6', 'union_length([]) == 0'] }),
  fn({ en: 'Each car covers the integer points [start, end] (closed). Return how many integer points are covered by at least one car, with a difference array.', hi: 'Har car integer points [start, end] (band) dhakti hai. Kam se kam ek car se dhake integer points ki ginti, difference array se.', sig: 'number_of_points(nums)', one: true,
    sol: c`def number_of_points(nums):
    diff = [0] * 102
    for s, e in nums:
        diff[s] += 1
        diff[e + 1] -= 1
    covered = run = 0
    for i in range(102):
        run += diff[i]
        covered += run > 0
    return covered`, ref: c`def number_of_points(nums):
    return len({p for s, e in nums for p in range(s, e + 1)})`, gen: '[(lambda a: [a, a + R.randint(0, 10)])(R.randint(1, 80)) for _ in range(R.randint(1, 6))]', ex: ['number_of_points([[2, 12], [18, 19], [1, 7], [6, 6], [13, 14]]) == 16', 'number_of_points([[10, 15], [75, 75], [8, 8]]) == 8'] }),

  h('Practice: greedy by end and sweep lines', 'Practice: end se greedy aur sweep lines'),
  fn({ en: 'Meetings are half-open [start, end). Return `True` if one person can attend all of them (no two overlap).', hi: 'Meetings half-open [start, end) hain. Agar ek insaan sab attend kar sake (koi do overlap na karein) to `True`.', sig: 'can_attend_meetings(intervals)', one: true, n: 40,
    sol: c`def can_attend_meetings(intervals):
    iv = sorted(intervals)
    return all(iv[i][1] <= iv[i + 1][0] for i in range(len(iv) - 1))`, ref: c`def can_attend_meetings(intervals):
    return not any(max(a[0], b[0]) < min(a[1], b[1]) for i, a in enumerate(intervals) for b in intervals[i + 1:])`, gen: IV('0, 5', 5, 1), ex: ['can_attend_meetings([[1, 6], [2, 4], [0, 3], [10, 12], [3, 5]]) is False', 'can_attend_meetings([[10, 14], [16, 19]]) is True'] }),
  fn({ en: 'Return the minimum number of rooms needed for the half-open meetings [start, end) using a sweep line.', hi: 'Half-open meetings [start, end) ke liye kam se kam rooms sweep line se.', sig: 'min_meeting_rooms(intervals)', one: true,
    sol: c`def min_meeting_rooms(intervals):
    events = sorted([(s, 1) for s, _ in intervals] + [(e, -1) for _, e in intervals])
    best = cur = 0
    for _, d in events:
        cur += d
        best = max(best, cur)
    return best`, ref: c`def min_meeting_rooms(intervals):
    return max([sum(1 for s, e in intervals if s <= t < e) for s0, _ in intervals for t in [s0]], default=0)`, gen: IV('0, 7', 8, 1), big: '[(lambda a: [a, a + R.randint(1, 1000)])(R.randint(0, 10**6)) for _ in range(100000)]', limit: 3, ex: ['min_meeting_rooms([[9, 14], [2, 6], [8, 11], [12, 17], [7, 14]]) == 3', 'min_meeting_rooms([[1, 9], [4, 8], [13, 17]]) == 2'] }),
  fn({ en: 'Intervals are **closed** [left, right]. Divide them into the minimum number of groups so that no two intervals in a group intersect (touching counts as intersecting). Return that number.', hi: 'Intervals **band** [left, right] hain. Unhe kam se kam groups mein baanto taaki ek group ke koi do intervals intersect na karein (chhoona bhi intersect ginta hai). Wo ginti return karo.', sig: 'min_groups(intervals)', one: true,
    sol: c`def min_groups(intervals):
    events = []
    for l, r in intervals:
        events.append((l, 1))
        events.append((r + 1, -1))      # closed: still busy at r
    events.sort()
    best = cur = 0
    for _, d in events:
        cur += d
        best = max(best, cur)
    return best`, ref: c`def min_groups(intervals):
    return max([sum(1 for l, r in intervals if l <= t <= r) for t in range(0, 50)], default=0)`, gen: '[(lambda a: [a, a + R.randint(0, 6)])(R.randint(1, 20)) for _ in range(R.randint(1, 7))]', ex: ['min_groups([[8, 12], [8, 8], [15, 21], [8, 9], [17, 21]]) == 3', 'min_groups([[9, 11], [2, 4], [6, 7]]) == 1'] }),
  fn({ en: 'People arrive and leave a party at times [arrive, leave) (half-open). Return the **earliest time** at which the number of people present is maximal.', hi: 'Log party mein [arrive, leave) (half-open) samay par aate-jaate hain. Wo **sabse pehla samay** jab maujood logon ki ginti maximum ho.', sig: 'busiest_time(intervals)', one: true,
    sol: c`def busiest_time(intervals):
    events = sorted([(s, 1) for s, _ in intervals] + [(e, -1) for _, e in intervals])
    best = cur = 0
    when = None
    for t, d in events:
        cur += d
        if cur > best:
            best, when = cur, t
    return when`, ref: c`def busiest_time(intervals):
    times = sorted({s for s, _ in intervals})
    count = lambda t: sum(1 for s, e in intervals if s <= t < e)
    best = max(count(t) for t in times)
    return next(t for t in times if count(t) == best)`, gen: '[(lambda a: [a, a + R.randint(1, 6)])(R.randint(0, 20)) for _ in range(R.randint(1, 7))]', ex: ['busiest_time([[1, 4], [2, 5], [9, 12], [5, 9], [5, 12]]) == 2'] }),
  fn({ en: 'Return the minimum number of intervals to remove so that the rest don\'t overlap (touching ends like [1, 2] and [2, 3] are fine). Greedy: sort by end and keep each interval that starts at or after the last kept end.', hi: 'Kam se kam kitne intervals hataayein taaki baaki overlap na karein (chhoote ends jaise [1, 2] aur [2, 3] theek hain). Greedy: end se sort karo aur har wo interval rakho jo aakhri rakhe end par ya baad shuru ho.', sig: 'erase_overlap_intervals(intervals)', one: true,
    sol: c`def erase_overlap_intervals(intervals):
    kept, last_end = 0, float("-inf")
    for s, e in sorted(intervals, key=lambda iv: iv[1]):
        if s >= last_end:
            kept += 1
            last_end = e
    return len(intervals) - kept`, ref: c`from itertools import combinations

def erase_overlap_intervals(intervals):
    n = len(intervals)
    for k in range(n, -1, -1):
        for keep in combinations(intervals, k):
            ks = sorted(keep)
            if all(ks[i][1] <= ks[i + 1][0] for i in range(len(ks) - 1)):
                return n - k`, gen: '[(lambda a: [a, a + R.randint(1, 5)])(R.randint(0, 12)) for _ in range(R.randint(1, 7))]', ex: ['erase_overlap_intervals([[12, 14], [4, 5], [8, 11], [1, 5], [11, 16]]) == 2', 'erase_overlap_intervals([[7, 11], [4, 5], [2, 6]]) == 1'] }),
  fn({ en: 'Balloons span closed ranges [x_start, x_end] on the x-axis. A vertical arrow at x bursts all balloons with x_start ≤ x ≤ x_end. Return the minimum arrows. Greedy: sort by end, shoot at the end of the first unburst balloon.', hi: 'Balloons x-axis par band ranges [x_start, x_end] mein hain. x par khadi arrow x_start ≤ x ≤ x_end wale sab balloons phodti hai. Kam se kam arrows. Greedy: end se sort karo, pehle na phoote balloon ke end par chalao.', sig: 'find_min_arrows(points)', one: true,
    sol: c`def find_min_arrows(points):
    arrows, last = 0, float("-inf")
    for s, e in sorted(points, key=lambda p: p[1]):
        if s > last:            # not burst by the previous arrow
            arrows += 1
            last = e
    return arrows`, ref: c`def find_min_arrows(points):
    left = [list(p) for p in points]
    arrows = 0
    while left:
        x = min(e for _, e in left)
        left = [p for p in left if not p[0] <= x <= p[1]]
        arrows += 1
    return arrows`, gen: '[(lambda a: [a, a + R.randint(0, 5)])(R.randint(0, 15)) for _ in range(R.randint(1, 8))]', ex: ['find_min_arrows([[6, 8], [15, 20], [7, 10], [0, 2], [15, 20]]) == 3', 'find_min_arrows([[6, 8], [1, 6], [9, 11]]) == 2'] }),
  fn({ en: 'Pair [c, d] can follow [a, b] if b < c. Return the length of the longest chain you can form (any order). Greedy by second element.', hi: 'Jodi [c, d], [a, b] ke baad aa sakti hai agar b < c. Sabse lambi chain ki lambai (koi bhi kram). Doosre element se greedy.', sig: 'find_longest_chain(pairs)', one: true,
    sol: c`def find_longest_chain(pairs):
    count, last = 0, float("-inf")
    for a, b in sorted(pairs, key=lambda p: p[1]):
        if a > last:
            count += 1
            last = b
    return count`, ref: c`def find_longest_chain(pairs):
    ps = sorted(pairs)
    best = [1] * len(ps)
    for i in range(len(ps)):
        for j in range(i):
            if ps[j][1] < ps[i][0]:
                best[i] = max(best[i], best[j] + 1)
    return max(best)`, gen: '[(lambda a: [a, a + R.randint(1, 5)])(R.randint(-5, 15)) for _ in range(R.randint(1, 8))]', ex: ['find_longest_chain([[10, 15], [2, 4], [3, 6], [14, 18], [9, 12]]) == 3', 'find_longest_chain([[7, 9], [3, 7], [9, 10]]) == 2'] }),
  fn({ en: 'Two people have sorted lists of free slots [start, end). Return the earliest slot [s, s + duration] that fits inside a free slot of **both**, or [] if none. Two pointers over the sorted lists.', hi: 'Do logon ke paas khaali slots [start, end) ki sorted lists hain. Sabse pehla slot [s, s + duration] jo **dono** ke khaali slot mein aaye, ya [] agar koi nahi. Sorted lists par two pointers.', sig: 'min_available_duration(slots1, slots2, duration)',
    sol: c`def min_available_duration(slots1, slots2, duration):
    a, b = sorted(slots1), sorted(slots2)
    i = j = 0
    while i < len(a) and j < len(b):
        lo = max(a[i][0], b[j][0])
        hi = min(a[i][1], b[j][1])
        if hi - lo >= duration:
            return [lo, lo + duration]
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return []`, ref: c`def min_available_duration(slots1, slots2, duration):
    best = None
    for a in slots1:
        for b in slots2:
            lo, hi = max(a[0], b[0]), min(a[1], b[1])
            if hi - lo >= duration and (best is None or lo < best):
                best = lo
    return [] if best is None else [best, best + duration]`, gen: '(lambda f: (f(), f(), R.randint(1, 5)))(lambda: (lambda pts: [[pts[k], pts[k + 1]] for k in range(0, len(pts) - 1, 2)])(sorted(R.sample(range(40), 2 * R.randint(1, 4)))))', ex: ['min_available_duration([[1, 4], [15, 27]], [[0, 8], [25, 39]], 1) == [1, 2]', 'min_available_duration([[36, 37]], [[5, 10]], 1) == []'] }),
  fn({ en: '`schedule[i]` is employee i\'s sorted list of busy intervals [s, e). Return the finite intervals when **everyone** is free (gaps between the merged busy times), sorted.', hi: '`schedule[i]` employee i ke busy intervals [s, e) ki sorted list hai. Wo finite intervals jab **sab** khaali hon (merged busy times ke beech ke gaps), sorted.', sig: 'employee_free_time(schedule)', one: true,
    sol: c`def employee_free_time(schedule):
    busy = sorted(iv for person in schedule for iv in person)
    free = []
    end = busy[0][1]
    for s, e in busy[1:]:
        if s > end:
            free.append([end, s])
        end = max(end, e)
    return free`, ref: c`def employee_free_time(schedule):
    busy = {t for person in schedule for s, e in person for t in range(s, e)}
    lo = min(s for p in schedule for s, _ in p)
    hi = max(e for p in schedule for _, e in p)
    out = []
    for t in range(lo, hi):
        if t not in busy:
            if out and out[-1][1] == t:
                out[-1][1] = t + 1
            else:
                out.append([t, t + 1])
    return out`, gen: '[(lambda pts: [[pts[k], pts[k + 1]] for k in range(0, len(pts) - 1, 2)])(sorted(R.sample(range(25), 2 * R.randint(1, 3)))) for _ in range(R.randint(1, 3))]', ex: ['employee_free_time([[[0, 6], [7, 8], [10, 21]]]) == [[6, 7], [8, 10]]', 'employee_free_time([[[4, 7], [8, 9]]]) == [[7, 8]]'] }),
  fn({ en: 'Clips are [start, end]. Return the minimum number of clips needed to cover [0, time], or −1. Greedy: among clips starting at or before the current reach, jump to the furthest end.', hi: 'Clips [start, end] hain. [0, time] dhakne ke liye kam se kam clips, ya −1. Greedy: current pahunch par ya pehle shuru hone wale clips mein sabse door end tak kudo.', sig: 'video_stitching(clips, time)',
    sol: c`def video_stitching(clips, time):
    clips = sorted(clips)
    count = reach = i = 0
    while reach < time:
        furthest = reach
        while i < len(clips) and clips[i][0] <= reach:
            furthest = max(furthest, clips[i][1])
            i += 1
        if furthest == reach:
            return -1            # stuck
        count += 1
        reach = furthest
    return count`, ref: c`def video_stitching(clips, time):
    INF = float("inf")
    dp = [0] + [INF] * time
    for t in range(1, time + 1):
        for s, e in clips:
            if s < t <= e:
                dp[t] = min(dp[t], dp[s] + 1)
    return -1 if dp[time] == INF else dp[time]`, gen: '([(lambda a: [a, a + R.randint(1, 5)])(R.randint(0, 10)) for _ in range(R.randint(1, 8))], R.randint(1, 12))', ex: ['video_stitching([[9, 11], [1, 6], [2, 4], [0, 2], [1, 2]], 2) == 1', 'video_stitching([[6, 11], [10, 15]], 10) == -1'] }),
  fn({ en: 'A garden spans [0, n]; tap i at point i waters [i − ranges[i], i + ranges[i]]. Return the minimum taps to water the whole garden, or −1. Convert taps to intervals and run the video-stitching greedy.', hi: 'Garden [0, n] hai; point i ka tap i [i − ranges[i], i + ranges[i]] seenchta hai. Poora garden seenchne ke liye kam se kam taps, ya −1. Taps ko intervals banao aur video-stitching wala greedy chalao.', sig: 'min_taps(n, ranges)',
    sol: c`def min_taps(n, ranges):
    reach_from = [0] * (n + 1)          # furthest right end for each left start
    for i, r in enumerate(ranges):
        left, right = max(0, i - r), min(n, i + r)
        reach_from[left] = max(reach_from[left], right)
    taps = reach = furthest = 0
    for x in range(n):
        furthest = max(furthest, reach_from[x])
        if x == reach:                  # must open another tap here
            if furthest <= x:
                return -1
            taps += 1
            reach = furthest
    return taps`, ref: c`def min_taps(n, ranges):
    INF = float("inf")
    dp = [0] + [INF] * n
    for x in range(1, n + 1):
        for i, r in enumerate(ranges):
            if i - r < x <= i + r:
                dp[x] = min(dp[x], dp[max(0, i - r)] + 1)
    return -1 if dp[n] == INF else dp[n]`, gen: '(lambda n: (n, [R.randint(0, 3) for _ in range(n + 1)]))(R.randint(1, 10))', ex: ['min_taps(10, [3, 0, 0, 1, 0, 1, 2, 1, 3, 3, 3]) == 4', 'min_taps(6, [3, 2, 1, 0, 0, 0, 1]) == -1'] }),
  fn({ en: 'events[i] = [start, end, value] (closed times). Choose at most two events that don\'t overlap (the second must start after the first ends: end < start). Return the maximum total value. Sort by start and use suffix maxima with binary search (`bisect`).', hi: 'events[i] = [start, end, value] (band samay). Zyada se zyada do aise events chuno jo overlap na karein (doosra pehle ke khatam hone ke baad shuru ho: end < start). Maximum kul value. Start se sort karke suffix maxima aur binary search (`bisect`) use karo.', sig: 'max_two_events(events)', one: true,
    sol: c`import bisect

def max_two_events(events):
    ev = sorted(events)
    starts = [s for s, _, _ in ev]
    suffix = [0] * (len(ev) + 1)
    for i in range(len(ev) - 1, -1, -1):
        suffix[i] = max(suffix[i + 1], ev[i][2])
    best = 0
    for s, e, v in ev:
        j = bisect.bisect_right(starts, e)     # first event starting after e
        best = max(best, v + suffix[j])
    return best`, ref: c`def max_two_events(events):
    best = max(v for _, _, v in events)
    for i, (s1, e1, v1) in enumerate(events):
        for j, (s2, e2, v2) in enumerate(events):
            if i != j and e1 < s2:
                best = max(best, v1 + v2)
    return best`, gen: '[(lambda a: [a, a + R.randint(0, 5), R.randint(1, 10)])(R.randint(1, 15)) for _ in range(R.randint(1, 7))]', ex: ['max_two_events([[5, 7, 4], [2, 4, 4], [2, 7, 4], [8, 12, 8]]) == 12', 'max_two_events([[9, 10, 10], [3, 3, 8]]) == 18'] }),
  fn({ en: 'For each query point q, return the size (right − left + 1) of the smallest closed interval containing q, or −1. Sort intervals by start and queries by value; push intervals that have started into a min-heap keyed by size, popping those that already ended.', hi: 'Har query point q ke liye q ko rakhne wale sabse chhote band interval ka size (right − left + 1), ya −1. Intervals start se aur queries value se sort karo; shuru ho chuke intervals ko size wale min-heap mein daalo, khatam ho chuke nikaalte hue.', sig: 'min_interval_queries(intervals, queries)',
    sol: c`import heapq

def min_interval_queries(intervals, queries):
    iv = sorted(intervals)
    answer = {}
    heap = []
    i = 0
    for q in sorted(set(queries)):
        while i < len(iv) and iv[i][0] <= q:
            l, r = iv[i]
            heapq.heappush(heap, (r - l + 1, r))
            i += 1
        while heap and heap[0][1] < q:          # ended before q
            heapq.heappop(heap)
        answer[q] = heap[0][0] if heap else -1
    return [answer[q] for q in queries]`, ref: c`def min_interval_queries(intervals, queries):
    return [min([r - l + 1 for l, r in intervals if l <= q <= r], default=-1) for q in queries]`, gen: '([(lambda a: [a, a + R.randint(0, 6)])(R.randint(1, 15)) for _ in range(R.randint(1, 6))], [R.randint(0, 22) for _ in range(R.randint(1, 6))])', ex: ['min_interval_queries([[5, 9], [14, 17], [7, 9], [14, 17]], [11]) == [-1]', 'min_interval_queries([[14, 16], [4, 9]], [7]) == [6]'] }),

  h('Practice: calendar classes', 'Practice: calendar classes'),
  cls({ name: 'MyCalendar', en: '`book(start, end)` adds the half-open event [start, end) and returns True if it does not overlap any existing event; otherwise returns False and adds nothing.', hi: '`book(start, end)` half-open event [start, end) jode aur True return kare agar wo kisi maujood event se overlap na kare; warna False aur kuch na jode.',
    starter: c`class MyCalendar:
    def __init__(self):
        pass

    def book(self, start, end):
        pass
`,
    sol: c`class MyCalendar:
    def __init__(self):
        self.events = []

    def book(self, start, end):
        for s, e in self.events:
            if s < end and start < e:       # half-open overlap test
                return False
        self.events.append((start, end))
        return True`,
    ops: '[[(), (\'book\', 11, 13), (\'book\', 25, 30), (\'book\', 17, 19), (\'book\', 10, 14), (\'book\', 17, 23), (\'book\', 23, 27)]]', gen: '[()] + [("book", *(lambda a: (a, a + R.randint(1, 6)))(R.randint(0, 30))) for _ in range(R.randint(1, 12))]', n: 30 }),
  cls({ name: 'MyCalendarTwo', en: 'Like MyCalendar, but a booking is allowed unless it would create a **triple** booking (some moment covered by three events). Keep the list of events and the list of double-booked overlaps.', hi: 'MyCalendar jaisa, lekin booking tab tak allowed hai jab tak wo **triple** booking (koi pal teen events se dhaka) na banaye. Events ki list aur double-booked overlaps ki list rakho.',
    starter: c`class MyCalendarTwo:
    def __init__(self):
        pass

    def book(self, start, end):
        pass
`,
    sol: c`class MyCalendarTwo:
    def __init__(self):
        self.events = []
        self.doubles = []

    def book(self, start, end):
        for s, e in self.doubles:
            if s < end and start < e:
                return False                # would be a triple booking
        for s, e in self.events:
            if s < end and start < e:
                self.doubles.append((max(s, start), min(e, end)))
        self.events.append((start, end))
        return True`,
    ref: c`class MyCalendarTwo:
    def __init__(self):
        self.events = []

    def book(self, start, end):
        for t in range(start, end):
            if sum(1 for s, e in self.events if s <= t < e) >= 2:
                return False
        self.events.append((start, end))
        return True`,
    ops: '[[(), ("book", 10, 20), ("book", 50, 60), ("book", 10, 40), ("book", 5, 15), ("book", 5, 10), ("book", 25, 55)]]', gen: '[()] + [("book", *(lambda a: (a, a + R.randint(1, 6)))(R.randint(0, 20))) for _ in range(R.randint(1, 12))]', n: 30 }),
  cls({ name: 'MyCalendarThree', en: 'Every `book(start, end)` is accepted. After each booking return the maximum number of events that overlap at any moment so far (sweep over a sorted dictionary of +1/−1 changes).', hi: 'Har `book(start, end)` maan li jaati hai. Har booking ke baad ab tak kisi bhi pal mein overlap karne wale events ki maximum ginti return karo (+1/−1 badlaavon ki sorted dictionary par sweep).',
    starter: c`class MyCalendarThree:
    def __init__(self):
        pass

    def book(self, start, end):
        pass
`,
    sol: c`class MyCalendarThree:
    def __init__(self):
        self.delta = {}

    def book(self, start, end):
        self.delta[start] = self.delta.get(start, 0) + 1
        self.delta[end] = self.delta.get(end, 0) - 1
        best = cur = 0
        for t in sorted(self.delta):
            cur += self.delta[t]
            best = max(best, cur)
        return best`,
    ref: c`class MyCalendarThree:
    def __init__(self):
        self.events = []

    def book(self, start, end):
        self.events.append((start, end))
        return max(sum(1 for s, e in self.events if s <= t < e) for s0, _ in self.events for t in [s0])`,
    ops: '[[(), ("book", 10, 20), ("book", 50, 60), ("book", 10, 40), ("book", 5, 15), ("book", 5, 10), ("book", 25, 55)]]', gen: '[()] + [("book", *(lambda a: (a, a + R.randint(1, 6)))(R.randint(0, 20))) for _ in range(R.randint(1, 12))]', n: 30 }),
  cls({ name: 'CountIntervals', en: '`add(left, right)` adds the closed interval [left, right]; `count()` returns how many integers are covered by at least one added interval. Keep the stored intervals merged and a running total.', hi: '`add(left, right)` band interval [left, right] jode; `count()` batae kam se kam ek jode gaye interval se kitne integers dhake hain. Rakhe intervals merged aur ek running total rakho.',
    starter: c`class CountIntervals:
    def __init__(self):
        pass

    def add(self, left, right):
        pass

    def count(self):
        pass
`,
    sol: c`import bisect

class CountIntervals:
    def __init__(self):
        self.iv = []          # sorted, disjoint [l, r]
        self.total = 0

    def add(self, left, right):
        i = bisect.bisect_left(self.iv, [left, float("-inf")])
        if i and self.iv[i - 1][1] >= left:       # the previous interval reaches into ours
            i -= 1
        j = i
        while j < len(self.iv) and self.iv[j][0] <= right:
            left = min(left, self.iv[j][0])
            right = max(right, self.iv[j][1])
            self.total -= self.iv[j][1] - self.iv[j][0] + 1
            j += 1
        self.iv[i:j] = [[left, right]]
        self.total += right - left + 1

    def count(self):
        return self.total`,
    ref: c`class CountIntervals:
    def __init__(self):
        self.pts = set()

    def add(self, left, right):
        self.pts.update(range(left, right + 1))

    def count(self):
        return len(self.pts)`,
    ops: '[[(), (\'add\', 12, 15), (\'add\', 4, 9), (\'add\', 5, 10), (\'add\', 24, 24), (\'count\',), (\'add\', 19, 20)]]', gen: '[()] + [R.choice([("add", *(lambda a: (a, a + R.randint(0, 5)))(R.randint(0, 25))), ("count",)]) for _ in range(R.randint(1, 15))]', n: 40 }),
);
