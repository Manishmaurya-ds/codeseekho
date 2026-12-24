// DSA › Sorting › 6. Mixed sorting practice (interview, contest, OPPE style). Original wording.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

const NUMS_IN = (lo, hi, nmax) => `(lambda a: f"{len(a)}\\n" + " ".join(map(str, a)))([R.randint(${lo}, ${hi}) for _ in range(R.randint(1, ${nmax}))])`;

export default lesson('sorting-practice', 'Sorting practice set', 'Sorting practice set',
  p(`A big mixed set where **sorting is the key step**. When you see a problem that feels hard in the given order, ask: "would it be easy if the data were sorted?" Sorting often turns a search over pairs or orders into a single greedy scan:
- **Pair things up**: sort and match ends (smallest with largest) or match neighbours.
- **Greedy order**: sort by the quantity that decides who should go first (cheapest, smallest requirement, biggest gap).
- **Median / k-th**: after sorting, the median minimises total distance; the k-th element is just a[k − 1].
- **Group equal items**: after sorting, equal values sit together.
- **Counting sort** when values are small, giving O(n).

The section ends with input/output programs in contest and OPPE style, where you read from standard input and print the answer.`,
    `Ek bada mixed set jahan **sorting mukhya kadam** hai. Jab koi problem diye gaye kram mein mushkil lage, poochho: "agar data sorted hota to kya aasaan hota?" Sorting aksar jodon ya kramon ki khoj ko ek greedy scan mein badal deta hai:
- **Jodiyan banao**: sort karke siron ko milao (sabse chhota sabse bade ke saath) ya padosiyon ko.
- **Greedy kram**: us quantity se sort karo jo tay karti hai kaun pehle jaaye (sabse sasta, sabse chhoti zaroorat, sabse bada gap).
- **Median / k-va**: sort ke baad median kul doori minimum karta hai; k-va element bas a[k − 1] hai.
- **Barabar items group karo**: sort ke baad barabar values saath baithti hain.
- Values chhoti hon to **counting sort**, O(n) deta hai.

Section ke aakhir mein contest aur OPPE style ke input/output programs hain, jahan tum standard input se padhkar jawab print karte ho.`),
  ex('Exchange argument: why sorting gives the best order', 'Exchange argument: sorting sabse accha kram kyun deta hai', c`# Reducing dishes: dish i cooked at time t (1, 2, ...) gives t * s[i]. You may drop dishes.
def max_satisfaction(s):
    s = sorted(s, reverse=True)
    best = running = suffix = 0
    for x in s:
        suffix += x               # adding x shifts every chosen dish one step later
        running += suffix
        best = max(best, running)
    return best

print(max_satisfaction([-1, -8, 0, 5, -9]))   # cook -1, 0, 5 -> -1*1 + 0*2 + 5*3 = 14`,
    `- If a better dish were cooked earlier than a worse one, swapping them can only increase the total: that is the **exchange argument**, and it proves the chosen dishes should be cooked in increasing order.
- Adding dishes from the best downwards, each new dish goes first and pushes all others one step later, which adds the current suffix sum. We stop gaining once that sum turns negative, so we track the best running total.`,
    `- Agar behtar dish buri dish se pehle pakti, to unhe swap karne se kul sirf badh sakta hai: yahi **exchange argument** hai, aur ye saabit karta hai ki chuni gayi dishes badhte kram mein pakni chahiye.
- Sabse acchi se neeche dishes jodte hue, har nayi dish sabse pehle jaati hai aur baaki sab ko ek kadam aage dhakelti hai, jo current suffix sum jodta hai. Jab wo sum negative ho jaaye to faayda rukta hai, isliye best running total track karte hain.`),
  quiz(
    mcq('To minimise the largest pair sum when pairing 2n numbers, pair…', '2n numbers ki jodiyan banate hue sabse badi jodi ka jod minimum karne ke liye…', [['The smallest with the largest', 'Sabse chhote ko sabse bade ke saath'], ['Neighbours in sorted order', 'Sorted kram mein padosi'], ['In input order', 'Input kram mein']], 0, 'Balancing ends keeps every sum close to the middle.', 'Siron ko balance karne se har jod beech ke paas rehta hai.'),
    mcq('Which point minimises the total |x − p| over all x?', 'Kaunsa point saare x par kul |x − p| minimum karta hai?', [['The median', 'Median'], ['The mean', 'Mean'], ['The maximum', 'Maximum']], 0, 'Moving away from the median makes more distances grow than shrink.', 'Median se door jaane par zyada dooriyan badhti hain.'),
    mcq('Proving a greedy sort order correct by swapping two adjacent items is called…', 'Do padosi items swap karke greedy sort kram ko sahi saabit karna kehlata hai…', [['An exchange argument', 'Exchange argument'], ['Amortised analysis', 'Amortised analysis'], ['Divide and conquer', 'Divide and conquer']], 0, 'If a swap never hurts, the sorted order is optimal.', 'Agar swap kabhi nuksaan na kare to sorted kram optimal hai.'),
    out('a = sorted([3, 5, 2, 3])\nprint(max(a[i] + a[-1 - i] for i in range(len(a) // 2)))', '7', 'Pairs (2, 5) and (3, 3).', 'Jodiyan (2, 5) aur (3, 3).'),
  ),

  h('Practice: greedy after sorting', 'Practice: sorting ke baad greedy'),
  fn({ en: 'One move increments any element by 1. Return the minimum number of moves to make all values distinct. Sort and push each value up to at least previous + 1.', hi: 'Ek move kisi element ko 1 badhata hai. Saari values alag karne ke kam se kam moves. Sort karo aur har value ko kam se kam pichhli + 1 tak dhakelo.', sig: 'min_increment_for_unique(nums)', one: true,
    sol: c`def min_increment_for_unique(nums):
    moves, need = 0, None
    for x in sorted(nums):
        if need is not None and x < need:
            moves += need - x
            x = need
        need = x + 1
    return moves`, ref: c`def min_increment_for_unique(nums):
    used, moves = set(), 0
    for x in sorted(nums):
        while x in used:
            x += 1
            moves += 1
        used.add(x)
    return moves`, gen: 'rand_list(R, R.randint(0, 9), lo=0, hi=5)', big: '[R.randint(0, 1000) for _ in range(100000)]', limit: 3, ex: ['min_increment_for_unique([2, 0, 3, 5, 5, 2, 4, 1, 1]) == 13', 'min_increment_for_unique([0, 3, 4, 0, 2, 0, 3, 4]) == 12'] }),
  fn({ en: 'Exactly k times, choose an index and negate the value there (the same index may be chosen again). Return the largest possible sum.', hi: 'Bilkul k baar ek index chuno aur wahan ki value negate karo (wahi index dobara chun sakte ho). Sabse bada sambhav jod return karo.', sig: 'largest_sum_after_k_negations(nums, k)',
    sol: c`def largest_sum_after_k_negations(nums, k):
    a = sorted(nums, key=abs, reverse=True)
    for i in range(len(a)):
        if k and a[i] < 0:
            a[i] = -a[i]
            k -= 1
    if k % 2:
        a[-1] = -a[-1]            # waste the remaining flips on the smallest |value|
    return sum(a)`, ref: c`def largest_sum_after_k_negations(nums, k):
    states = {tuple(nums)}
    for _ in range(k):
        states = {s[:i] + (-s[i],) + s[i + 1:] for s in states for i in range(len(s))}
    return max(sum(s) for s in states)`, gen: '(rand_list(R, R.randint(1, 5), lo=-5, hi=5), R.randint(1, 4))', ex: ['largest_sum_after_k_negations([-4, -4, -4, -2, -4], 4) == 14', 'largest_sum_after_k_negations([-2, -3, -3, 3, -3], 3) == 10'] }),
  fn({ en: 'Split the four digits of num (1000–9999) into two new integers (leading zeros allowed, every digit used once). Return the minimum possible sum. Sort the digits and put the two smallest in the tens places.', hi: 'num (1000–9999) ke chaar digits ko do naye integers mein baanto (aage zeros chalenge, har digit ek baar). Kam se kam sambhav jod. Digits sort karo aur do sabse chhote tens ki jagah rakho.', sig: 'minimum_sum_four_digits(num)', one: true,
    sol: c`def minimum_sum_four_digits(num):
    d = sorted(int(ch) for ch in str(num))
    return (d[0] * 10 + d[2]) + (d[1] * 10 + d[3])`, ref: c`from itertools import permutations

def minimum_sum_four_digits(num):
    return min(int("".join(p[:i])) + int("".join(p[i:])) for p in permutations(str(num)) for i in range(1, 4))`, gen: 'R.randint(1000, 9999)', ex: ['minimum_sum_four_digits(6746) == 113', 'minimum_sum_four_digits(4678) == 115'] }),
  fn({ en: 'There are 3n piles. Each round you pick any 3 piles; Alice takes the largest, you take the second largest, Bob the smallest. Return the maximum coins you can get.', hi: '3n piles hain. Har round tum koi 3 piles chunte ho; Alice sabse badi leti hai, tum doosri sabse badi, Bob sabse chhoti. Tum maximum kitne coins le sakte ho.', sig: 'max_coins(piles)', one: true,
    sol: c`def max_coins(piles):
    a = sorted(piles)
    return sum(a[len(a) // 3::2])          # Bob gets the n smallest; you get every second pile after that`, gen: '[R.randint(1, 20) for _ in range(3 * R.randint(1, 4))]', ex: ['max_coins([20, 16, 13, 16, 10, 1, 3, 13, 5, 18, 2, 17]) == 57', 'max_coins([17, 20, 13, 11, 13, 11]) == 30'] }),
  fn({ en: 'Bag i holds capacity[i] rocks and has rocks[i] now. You can add `additional` rocks in total. Return the maximum number of full bags. Fill the bags that need the fewest rocks first.', hi: 'Bag i mein capacity[i] rocks aate hain aur abhi rocks[i] hain. Kul `additional` rocks daal sakte ho. Maximum kitne bags poore. Sabse kam rocks chahne wale bags pehle bharo.', sig: 'maximum_bags(capacity, rocks, additional)',
    sol: c`def maximum_bags(capacity, rocks, additional):
    full = 0
    for need in sorted(c - r for c, r in zip(capacity, rocks)):
        if need > additional:
            break
        additional -= need
        full += 1
    return full`, gen: '(lambda n: (lambda cap: (cap, [R.randint(0, c) for c in cap], R.randint(0, 10)))([R.randint(1, 8) for _ in range(n)]))(R.randint(1, 7))', ex: ['maximum_bags([3, 6, 7, 7, 4, 1, 3], [1, 6, 0, 6, 3, 1, 1], 9) == 6', 'maximum_bags([1, 7, 1], [1, 5, 0], 10) == 3'] }),
  fn({ en: 'Split the even-length list into pairs so that the largest pair sum is as small as possible. Return that value. Pair the smallest with the largest.', hi: 'Even lambai ki list ko jodiyon mein baanto taaki sabse bada jodi-jod jitna ho sake chhota ho. Wo value return karo. Sabse chhote ko sabse bade ke saath jodo.', sig: 'min_pair_sum(nums)', one: true,
    sol: c`def min_pair_sum(nums):
    a = sorted(nums)
    return max(a[i] + a[-1 - i] for i in range(len(a) // 2))`, ref: c`def min_pair_sum(nums):
    def best(rest):
        if not rest:
            return 0
        first, others = rest[0], rest[1:]
        return min(max(first + others[i], best(others[:i] + others[i + 1:])) for i in range(len(others)))
    return best(list(nums))`, gen: '[R.randint(1, 9) for _ in range(2 * R.randint(1, 4))]', ex: ['min_pair_sum([8, 7, 1, 5, 3, 8, 5, 6]) == 12', 'min_pair_sum([9, 2, 8, 5, 2, 3, 1, 8]) == 10'] }),
  fn({ en: 'Given points [x, y], return the widest gap between consecutive distinct x-coordinates (no point strictly inside). Only x matters: sort the x values.', hi: 'Points [x, y] diye hain; lagaatar x-coordinates ke beech sabse chauda gap (andar koi point nahi). Sirf x maayne rakhta hai: x values sort karo.', sig: 'max_width_of_vertical_area(points)', one: true,
    sol: c`def max_width_of_vertical_area(points):
    xs = sorted(x for x, _ in points)
    return max(b - a for a, b in zip(xs, xs[1:]))`, gen: '[[R.randint(0, 20), R.randint(0, 9)] for _ in range(R.randint(2, 7))]', ex: ['max_width_of_vertical_area([[13, 9], [20, 4], [3, 0], [17, 5], [14, 2]]) == 10', 'max_width_of_vertical_area([[5, 1], [11, 3], [5, 5]]) == 6'] }),
  fn({ en: 'Permute nums into perm to maximise the number of indices with perm[i] > nums[i]. Return that maximum. Sort, then match each value with the next strictly bigger unused value (two pointers).', hi: 'nums ko perm mein badlo taaki perm[i] > nums[i] wale indices maximum hon. Wo maximum return karo. Sort karo, phir har value ko agli strictly badi unused value se milao (do pointers).', sig: 'maximize_greatness(nums)', one: true,
    sol: c`def maximize_greatness(nums):
    a = sorted(nums)
    i = 0
    for x in a:                   # x tries to beat the smallest value not yet beaten
        if x > a[i]:
            i += 1
    return i`, ref: c`from itertools import permutations

def maximize_greatness(nums):
    return max(sum(p > q for p, q in zip(perm, nums)) for perm in permutations(nums))`, gen: 'rand_list(R, R.randint(1, 6), lo=1, hi=5)', ex: ['maximize_greatness([2, 1, 3, 3, 2, 3]) == 3', 'maximize_greatness([4, 2, 2, 2, 2, 5]) == 2'] }),
  fn({ en: 'Player i can train with trainer j if players[i] ≤ trainers[j]; each person is used at most once. Return the maximum number of matches.', hi: 'Player i trainer j ke saath train kar sakta hai agar players[i] ≤ trainers[j]; har vyakti zyada se zyada ek baar. Maximum kitne matches.', sig: 'match_players_and_trainers(players, trainers)',
    sol: c`def match_players_and_trainers(players, trainers):
    p, t = sorted(players), sorted(trainers)
    i = 0
    for cap in t:
        if i < len(p) and p[i] <= cap:
            i += 1
    return i`, gen: '(rand_list(R, R.randint(1, 7), lo=1, hi=9), rand_list(R, R.randint(1, 7), lo=1, hi=9))', ex: ['match_players_and_trainers([8, 2, 5, 8, 4, 1, 6], [6, 9, 5, 6, 3, 2, 4]) == 6', 'match_players_and_trainers([7, 1, 3, 4], [1, 1, 4, 8]) == 3'] }),
  fn({ en: 'Cooking the chosen dishes at times 1, 2, 3, … gives Σ time · satisfaction. You may skip dishes and pick the order. Return the maximum total.', hi: 'Chuni dishes ko time 1, 2, 3, … par pakaane se Σ time · satisfaction milta hai. Dishes chhod sakte ho aur kram chun sakte ho. Maximum kul return karo.', sig: 'max_satisfaction(satisfaction)', one: true,
    sol: c`def max_satisfaction(satisfaction):
    best = running = suffix = 0
    for x in sorted(satisfaction, reverse=True):
        suffix += x
        running += suffix
        best = max(best, running)
    return best`, ref: c`from itertools import combinations

def max_satisfaction(satisfaction):
    best = 0
    for r in range(1, len(satisfaction) + 1):
        for chosen in combinations(satisfaction, r):
            best = max(best, sum((i + 1) * v for i, v in enumerate(sorted(chosen))))
    return best`, gen: 'rand_list(R, R.randint(1, 8), lo=-9, hi=9)', ex: ['max_satisfaction([5, -9, -6, -2, -7, -5, -7, -9]) == 8', 'max_satisfaction([-3, -4, 5, 5, 2, 7, 4]) == 116'] }),
  fn({ en: 'A planet of mass m can destroy an asteroid of mass a ≤ m and then gains a. In any order, can it destroy all asteroids? Return a boolean. Take the smallest first.', hi: 'Mass m wala planet mass a ≤ m wala asteroid tod sakta hai aur phir a paata hai. Kisi bhi kram mein, kya ye saare asteroids tod sakta hai? Boolean return karo. Sabse chhota pehle lo.', sig: 'asteroids_destroyed(mass, asteroids)',
    sol: c`def asteroids_destroyed(mass, asteroids):
    for a in sorted(asteroids):
        if a > mass:
            return False
        mass += a
    return True`, gen: '(R.randint(1, 10), rand_list(R, R.randint(1, 7), lo=1, hi=25))', ex: ['asteroids_destroyed(8, [24, 25, 25, 12, 22, 19, 20]) is False', 'asteroids_destroyed(7, [17, 7, 25, 15, 12]) is True'] }),
  fn({ en: 'Using subsets of the coins, how many consecutive integers starting from 0 can you make? Sort; if you can make 0..reach and the next coin c ≤ reach + 1, you can make 0..reach + c.', hi: 'Coins ke subsets se 0 se shuru hone wale kitne lagaatar integers bana sakte ho? Sort karo; agar 0..reach bana sakte ho aur agla coin c ≤ reach + 1 hai to 0..reach + c bana sakte ho.', sig: 'get_maximum_consecutive(coins)', one: true,
    sol: c`def get_maximum_consecutive(coins):
    reach = 0
    for c in sorted(coins):
        if c > reach + 1:
            break
        reach += c
    return reach + 1`, ref: c`def get_maximum_consecutive(coins):
    sums = {0}
    for c in coins:
        sums |= {s + c for s in sums}
    v = 0
    while v in sums:
        v += 1
    return v`, gen: 'rand_list(R, R.randint(1, 8), lo=1, hi=10)', ex: ['get_maximum_consecutive([5, 4, 10, 7, 10, 10, 2, 6]) == 1', 'get_maximum_consecutive([1, 8, 6, 10, 6, 9, 5, 4]) == 2'] }),
  fn({ en: 'Choose at least 3 sides forming a polygon: the longest side must be strictly less than the sum of the others. Return the largest perimeter, or −1.', hi: 'Kam se kam 3 bhujaayein chuno jo polygon banaayen: sabse lambi bhuja baaki ke jod se strictly chhoti ho. Sabse bada perimeter, ya −1.', sig: 'largest_perimeter_polygon(nums)', one: true,
    sol: c`def largest_perimeter_polygon(nums):
    a = sorted(nums)
    total = sum(a)
    for i in range(len(a) - 1, 1, -1):     # try a[i] as the longest side
        if a[i] < total - a[i]:
            return total
        total -= a[i]
    return -1`, ref: c`from itertools import combinations

def largest_perimeter_polygon(nums):
    best = -1
    for r in range(3, len(nums) + 1):
        for sides in combinations(nums, r):
            if max(sides) < sum(sides) - max(sides):
                best = max(best, sum(sides))
    return best`, gen: 'rand_list(R, R.randint(3, 8), lo=1, hi=20)', ex: ['largest_perimeter_polygon([19, 12, 11, 19, 16, 8, 15, 10]) == 110', 'largest_perimeter_polygon([5, 13, 1, 8, 17, 1, 20]) == 65'] }),
  fn({ en: 'Choose a group of k students. Student i is happy if selected and k > nums[i], or not selected and k < nums[i]. Count the groups (by size and members) where everyone is happy. After sorting, only "the k smallest" can work for each k.', hi: 'k students ka group chuno. Student i khush hai agar chuna gaya aur k > nums[i], ya nahi chuna gaya aur k < nums[i]. Kitne groups mein sab khush hain. Sort ke baad har k ke liye sirf "k sabse chhote" chal sakte hain.', sig: 'count_happy_ways(nums)', one: true,
    sol: c`def count_happy_ways(nums):
    a = sorted(nums)
    n = len(a)
    ways = 0
    for k in range(n + 1):
        if (k == 0 or a[k - 1] < k) and (k == n or a[k] > k):
            ways += 1
    return ways`, ref: c`from itertools import combinations

def count_happy_ways(nums):
    n, ways = len(nums), 0
    for k in range(n + 1):
        for chosen in combinations(range(n), k):
            s = set(chosen)
            if all((k > nums[i]) if i in s else (k < nums[i]) for i in range(n)):
                ways += 1
    return ways`, gen: '(lambda n: [R.randint(0, n - 1) for _ in range(n)])(R.randint(1, 8))', ex: ['count_happy_ways([6, 6, 0, 1, 7, 0, 1, 2]) == 2', 'count_happy_ways([6, 0, 0, 1, 0, 2, 6, 0]) == 1'] }),
  fn({ en: 'Split the even-length skill list into pairs with equal total skill. Return the sum of products of each pair, or −1 if impossible. Sort and pair the ends.', hi: 'Even lambai ki skill list ko barabar kul skill wali jodiyon mein baanto. Har jodi ke product ka jod return karo, ya asambhav ho to −1. Sort karke siron ko jodo.', sig: 'divide_players(skill)', one: true,
    sol: c`def divide_players(skill):
    a = sorted(skill)
    n = len(a)
    target = a[0] + a[-1]
    chem = 0
    for i in range(n // 2):
        if a[i] + a[n - 1 - i] != target:
            return -1
        chem += a[i] * a[n - 1 - i]
    return chem`, gen: 'R.choice([[R.randint(1, 6) for _ in range(2 * R.randint(1, 4))], (lambda t, k: R.sample([x for i in range(k) for x in (lambda a: (a, t - a))(R.randint(1, t - 1))], 2 * k))(R.randint(2, 10), R.randint(1, 4))])', ex: ['divide_players([1, 5, 5, 6, 2, 2, 1, 6]) == 32', 'divide_players([4, 4, 5, 1, 3, 4, 2, 5]) == -1'] }),
  fn({ en: 'While the even-length list is not empty, remove its minimum and maximum and record their average. Return how many distinct averages were recorded.', hi: 'Jab tak even lambai ki list khaali na ho, uska minimum aur maximum hatao aur unka ausat likho. Kitne alag ausat likhe gaye.', sig: 'distinct_averages(nums)', one: true,
    sol: c`def distinct_averages(nums):
    a = sorted(nums)
    return len({a[i] + a[-1 - i] for i in range(len(a) // 2)})   # compare sums, not floats`, gen: '[R.randint(0, 9) for _ in range(2 * R.randint(1, 4))]', ex: ['distinct_averages([4, 7, 7, 6, 6, 7, 6, 6]) == 3', 'distinct_averages([1, 2, 3, 4, 4, 1, 8, 7]) == 4'] }),
  fn({ en: 'Salaries are distinct (at least 3). Return the average excluding the minimum and maximum, as a float.', hi: 'Salaries alag hain (kam se kam 3). Minimum aur maximum chhodkar ausat, float mein.', sig: 'average_salary(salary)', one: true, mode: 'float',
    sol: c`def average_salary(salary):
    a = sorted(salary)
    return sum(a[1:-1]) / (len(a) - 2)`, gen: 'R.sample(range(1000, 10000, 100), R.randint(3, 8))', cases: '[[3100, 8400, 3500, 8600, 8700], [4000, 6900, 4300]]' }),
  fn({ en: 'Each round Alice removes the minimum, then Bob removes the new minimum; Bob appends his number to `arr`, then Alice appends hers. Return `arr`. (Sort and swap each pair.)', hi: 'Har round Alice minimum hataati hai, phir Bob naya minimum; Bob apna number `arr` mein jodta hai, phir Alice apna. `arr` return karo. (Sort karke har jodi swap karo.)', sig: 'number_game(nums)', one: true,
    sol: c`def number_game(nums):
    a = sorted(nums)
    for i in range(0, len(a), 2):
        a[i], a[i + 1] = a[i + 1], a[i]
    return a`, gen: '[R.randint(1, 9) for _ in range(2 * R.randint(1, 4))]', ex: ['number_game([1, 3, 7, 6, 8, 7, 3, 5]) == [3, 1, 5, 3, 7, 6, 8, 7]', 'number_game([8, 3, 8, 2]) == [3, 2, 8, 8]'] }),
  fn({ en: 'Packs of apples must go into boxes with the given capacities (apples from one pack may be split). Return the minimum number of boxes needed; it is always possible in the tests. Use the biggest boxes first.', hi: 'Seb ke packs diye capacities wale boxes mein jaane hain (ek pack ke seb baante ja sakte hain). Kam se kam kitne boxes; tests mein hamesha sambhav. Sabse bade boxes pehle.', sig: 'minimum_boxes(apple, capacity)',
    sol: c`def minimum_boxes(apple, capacity):
    left = sum(apple)
    for used, cap in enumerate(sorted(capacity, reverse=True), 1):
        left -= cap
        if left <= 0:
            return used`, gen: '(lambda ap: (ap, [R.randint(1, 8) for _ in range(R.randint(0, 4))] + [sum(ap)]))([R.randint(1, 5) for _ in range(R.randint(1, 4))])', ex: ['minimum_boxes([4, 5, 2, 2], [1, 2, 6, 3, 13]) == 1', 'minimum_boxes([4, 3, 1], [6, 6, 2, 4, 8]) == 1'] }),
  fn({ en: 'Select k children one by one. Each time you select a child, every unselected child\'s happiness drops by 1 (not below 0). Return the maximum total happiness of the selected children.', hi: 'Ek-ek karke k bachche chuno. Har baar chunne par har na chune bachche ki khushi 1 ghatti hai (0 se neeche nahi). Chune bachchon ki maximum kul khushi.', sig: 'maximum_happiness_sum(happiness, k)',
    sol: c`def maximum_happiness_sum(happiness, k):
    a = sorted(happiness, reverse=True)
    return sum(max(a[i] - i, 0) for i in range(k))`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 8), lo=1, hi=9))', ex: ['maximum_happiness_sum([5, 8, 7, 2, 8, 1, 5, 1], 8) == 23', 'maximum_happiness_sum([9, 5, 1, 9, 9, 7, 1], 4) == 28'] }),
  fn({ en: 'n processors each have 4 cores and become free at processor_time[i]; there are 4n tasks (each runs on one core). Return the minimum time when all tasks are done. Give the longest tasks to the processors that free up earliest.', hi: 'n processors mein har ek ke 4 cores hain aur wo processor_time[i] par free hote hain; 4n tasks hain (har ek ek core par). Saare tasks khatam hone ka kam se kam time. Sabse lambe tasks sabse jaldi free hone wale processors ko do.', sig: 'min_processing_time(processor_time, tasks)',
    sol: c`def min_processing_time(processor_time, tasks):
    p = sorted(processor_time)
    t = sorted(tasks, reverse=True)
    return max(p[i] + t[4 * i] for i in range(len(p)))     # t[4i] is the longest task in group i`, gen: '(lambda n: ([R.randint(0, 20) for _ in range(n)], [R.randint(1, 10) for _ in range(4 * n)]))(R.randint(1, 3))', ex: ['min_processing_time([6, 2, 16], [9, 9, 3, 3, 2, 2, 2, 8, 6, 8, 9, 2]) == 18', 'min_processing_time([17], [10, 7, 5, 10]) == 27'] }),
  fn({ en: 'Start with `power` and score 0. Play a token face up (power ≥ token: lose token power, gain 1 score) or face down (score ≥ 1: lose 1 score, gain token power); each token at most once. Return the maximum score. Sort; buy cheap tokens, sell the most expensive when stuck.', hi: '`power` aur score 0 se shuru. Token face up khelo (power ≥ token: token power ghatao, 1 score lo) ya face down (score ≥ 1: 1 score do, token power lo); har token zyada se zyada ek baar. Maximum score. Sort karo; saste tokens khareedo, atakne par sabse mehanga becho.', sig: 'bag_of_tokens_score(tokens, power)',
    sol: c`def bag_of_tokens_score(tokens, power):
    t = sorted(tokens)
    lo, hi, score, best = 0, len(t) - 1, 0, 0
    while lo <= hi:
        if power >= t[lo]:
            power -= t[lo]; lo += 1; score += 1
            best = max(best, score)
        elif score > 0:
            power += t[hi]; hi -= 1; score -= 1
        else:
            break
    return best`, ref: c`from functools import lru_cache

def bag_of_tokens_score(tokens, power):
    n = len(tokens)
    @lru_cache(None)
    def go(mask, pw, sc):
        best = sc
        for i in range(n):
            if not mask >> i & 1:
                if pw >= tokens[i]:
                    best = max(best, go(mask | 1 << i, pw - tokens[i], sc + 1))
                if sc >= 1:
                    best = max(best, go(mask | 1 << i, pw + tokens[i], sc - 1))
        return best
    return go(0, power, 0)`, gen: '(rand_list(R, R.randint(0, 6), lo=1, hi=20), R.randint(0, 20))', ex: ['bag_of_tokens_score([20, 1, 12, 20, 16, 16], 14) == 2', 'bag_of_tokens_score([20, 18, 5, 17, 6, 3], 15) == 3'] }),

  h('Practice: order, medians and checks', 'Practice: kram, medians aur jaanch'),
  fn({ en: 'Return `True` if the values can be rearranged into an arithmetic progression.', hi: 'Agar values ko arithmetic progression mein dobara sajaya ja sake to `True`.', sig: 'can_make_arithmetic_progression(arr)', one: true,
    sol: c`def can_make_arithmetic_progression(arr):
    a = sorted(arr)
    return all(a[i + 1] - a[i] == a[1] - a[0] for i in range(len(a) - 1))`, gen: 'R.choice([rand_list(R, R.randint(2, 7), lo=0, hi=9), (lambda s, d, n: R.sample([s + d * i for i in range(n)], n))(R.randint(-5, 5), R.randint(-3, 3), R.randint(2, 7))])', ex: ['can_make_arithmetic_progression([-7, -5, -15, -17, -11, -13, -9]) is True', 'can_make_arithmetic_progression([5, 0, 6, 4, 5, 9, 7]) is False'] }),
  fn({ en: 'Count the elements that have both a strictly smaller and a strictly greater element in the list.', hi: 'Un elements ko gino jinke liye list mein strictly chhota aur strictly bada dono element hon.', sig: 'count_middle_elements(nums)', one: true,
    sol: c`def count_middle_elements(nums):
    lo, hi = min(nums), max(nums)
    return sum(lo < x < hi for x in nums)`, gen: 'rand_list(R, R.randint(1, 9), lo=-3, hi=3)', ex: ['count_middle_elements([-1, -3, -3, -3, 1, -3, -3, -1, -3]) == 2', 'count_middle_elements([-2, 2, 1, 3, 2, 1, 1, 2]) == 6'] }),
  fn({ en: 'One operation adds or subtracts x from any cell. Return the minimum operations to make all cells equal, or −1 if impossible. All values must share the same remainder mod x; then move everything to the median.', hi: 'Ek operation kisi cell mein x jodta ya ghatata hai. Saare cells barabar karne ke kam se kam operations, ya asambhav ho to −1. Saari values ka mod x remainder same hona chahiye; phir sab ko median par le jao.', sig: 'min_operations_uni_grid(grid, x)',
    sol: c`def min_operations_uni_grid(grid, x):
    vals = sorted(v for row in grid for v in row)
    if any((v - vals[0]) % x for v in vals):
        return -1
    m = vals[len(vals) // 2]
    return sum(abs(v - m) // x for v in vals)`, ref: c`def min_operations_uni_grid(grid, x):
    vals = [v for row in grid for v in row]
    if any((v - vals[0]) % x for v in vals):
        return -1
    return min(sum(abs(v - t) // x for v in vals) for t in range(min(vals), max(vals) + 1, x))`, gen: '(lambda x: ((lambda m, n: [[R.choice([R.randint(0, 20), 3 + x * R.randint(0, 5)]) for _ in range(n)] for _ in range(m)])(R.randint(1, 3), R.randint(1, 3)), x))(R.randint(1, 4))', ex: ['min_operations_uni_grid([[23, 15, 3], [3, 23, 11], [7, 15, 15]], 4) == 13', 'min_operations_uni_grid([[15, 15], [15, 16]], 4) == -1'] }),
  fn({ en: 'One move takes one of the first k letters of s and appends it to the end. Return the lexicographically smallest string reachable. With k = 1 only rotations are possible; with k ≥ 2 any order is reachable, so sort.', hi: 'Ek move s ke pehle k letters mein se ek ko utha kar aakhir mein jodta hai. Pahunch sakne wali lexicographically sabse chhoti string. k = 1 par sirf rotations sambhav; k ≥ 2 par koi bhi kram, isliye sort karo.', sig: 'orderly_queue(s, k)',
    sol: c`def orderly_queue(s, k):
    if k == 1:
        return min(s[i:] + s[:i] for i in range(len(s)))
    return "".join(sorted(s))`, ref: c`def orderly_queue(s, k):
    seen, frontier = {s}, [s]
    while frontier:
        nxt = []
        for t in frontier:
            for i in range(min(k, len(t))):
                u = t[:i] + t[i + 1:] + t[i]
                if u not in seen:
                    seen.add(u)
                    nxt.append(u)
        frontier = nxt
    return min(seen)`, gen: '(lambda s: (s, R.randint(1, len(s))))(rand_str(R, R.randint(1, 6), "abc"))', ex: ['orderly_queue(\'caaaaa\', 1) == \'aaaaac\'', 'orderly_queue(\'bccabc\', 5) == \'abbccc\''] }),

  h('Input/output programs', 'Input/output programs'),
  prog({ en: '**Sorting huge numbers.** Read n, then n numbers as strings with up to 30 digits and no leading zeros. Print them in increasing numeric order, one per line, without converting to int: compare by (length, string).', hi: '**Bahut bade numbers sort karo.** n padho, phir n numbers strings ke roop mein, 30 digits tak aur aage zeros nahi. Unhe badhte numeric kram mein, har line ek, print karo, int mein badle bina: (lambai, string) se compare karo.',
    sol: c`n = int(input())
nums = [input().strip() for _ in range(n)]
for s in sorted(nums, key=lambda s: (len(s), s)):
    print(s)`, inputs: ['5\n90071992547409919007199\n12\n7\n12\n99999999999'], gen: '(lambda a: f"{len(a)}\\n" + "\\n".join(a))([str(R.randint(1, 10**R.randint(1, 30))) for _ in range(R.randint(1, 7))])' }),
  prog({ en: '**The nearest pairs.** Read n and n distinct integers. Find the smallest absolute difference between any two, and print every pair with that difference, in increasing order, flattened on one line (for pairs (1, 2) and (2, 3) print "1 2 2 3").', hi: '**Sabse paas wale jode.** n aur n alag integers padho. Kinhi do ke beech sabse chhota absolute farak dhoondho, aur us farak wali har jodi badhte kram mein, ek line par phailaakar print karo (jodiyan (1, 2) aur (2, 3) ke liye "1 2 2 3").',
    sol: c`n = int(input())
a = sorted(map(int, input().split()))
best = min(a[i + 1] - a[i] for i in range(n - 1))
out = []
for i in range(n - 1):
    if a[i + 1] - a[i] == best:
        out += [a[i], a[i + 1]]
print(*out)`, inputs: ['6\n14 -3 40 9 27 -8', '3\n6 8 10'], gen: '(lambda a: f"{len(a)}\\n" + " ".join(map(str, a)))(R.sample(range(-30, 31), R.randint(2, 9)))' }),
  prog({ en: '**Find the median.** Read an odd n and n integers. Print the median.', hi: '**Median dhoondho.** Odd n aur n integers padho. Median print karo.',
    sol: c`n = int(input())
a = sorted(map(int, input().split()))
print(a[n // 2])`, inputs: ['5\n9 1 7 3 3'], gen: '(lambda a: f"{len(a)}\\n" + " ".join(map(str, a)))([R.randint(-20, 20) for _ in range(2 * R.randint(0, 5) + 1)])' }),
  prog({ en: '**Toys on a budget.** The first line has n and budget k; the second has n toy prices. Print the maximum number of toys he can buy.', hi: '**Budget mein toys.** Pehli line mein n aur budget k; doosri mein n toy prices. Maximum kitne toys khareed sakta hai, print karo.',
    sol: c`n, k = map(int, input().split())
count = 0
for p in sorted(map(int, input().split())):
    if p > k:
        break
    k -= p
    count += 1
print(count)`, inputs: ['6 40\n25 8 60 9 14 30', '3 5\n6 9 7'], gen: '(lambda a: f"{len(a)} {R.randint(0, 40)}\\n" + " ".join(map(str, a)))([R.randint(1, 20) for _ in range(R.randint(1, 8))])' }),
  prog({ en: '**Spending alarms.** The first line has n and d; the second has n daily expenditures (each 0–200). From day d + 1 on, a notification is sent if that day\'s spending is at least **twice the median** of the previous d days. Print the number of notifications. Keep a counting array of size 201 for the window so each median costs O(201).', hi: '**Kharche ke alarm.** Pehli line mein n aur d; doosri mein n rozana kharche (har ek 0–200). Din d + 1 se, notification jaata hai agar us din ka kharcha pichhle d dinon ke **median ka kam se kam doguna** ho. Notifications ki ginti print karo. Window ke liye 201 size ka counting array rakho taaki har median O(201) le.',
    sol: c`n, d = map(int, input().split())
exp = list(map(int, input().split()))
count = [0] * 201
for x in exp[:d]:
    count[x] += 1

def kth(k):                     # k-th smallest (1-based) in the window
    seen = 0
    for v in range(201):
        seen += count[v]
        if seen >= k:
            return v

alerts = 0
for i in range(d, n):
    if d % 2:
        twice_median = 2 * kth(d // 2 + 1)
    else:
        twice_median = kth(d // 2) + kth(d // 2 + 1)
    if exp[i] >= twice_median:
        alerts += 1
    count[exp[i - d]] -= 1      # slide the window
    count[exp[i]] += 1
print(alerts)`, inputs: ['8 3\n4 6 5 10 3 12 20 9', '4 2\n1 1 1 2'], gen: '(lambda n: f"{n} {R.randint(1, n)}\\n" + " ".join(str(R.randint(0, 10)) for _ in range(n)))(R.randint(1, 12))' }),
  prog({ en: '**The bigger share.** Read n and n coin values. Take coins so that your sum is **strictly greater** than the sum of the coins left, using as few coins as possible. Print that number.', hi: '**Bada hissa.** n aur n coin values padho. Coins aise lo ki tumhara jod bache coins ke jod se **strictly zyada** ho, jitne kam coins ho sake. Wo ginti print karo.',
    sol: c`n = int(input())
a = sorted(map(int, input().split()), reverse=True)
total, mine = sum(a), 0
for i, x in enumerate(a, 1):
    mine += x
    if mine > total - mine:
        print(i)
        break`, inputs: ['3\n5 5 5', '4\n9 2 3 1'], gen: NUMS_IN(1, 10, 8) }),
  prog({ en: '**Put the sum in order.** Read a sum like "3+2+1" written with the numbers 1, 2 and 3 only. Print the same sum with the numbers in non-decreasing order.', hi: '**Jod ko kram mein lagao.** "3+2+1" jaisa jod padho jo sirf 1, 2 aur 3 se likha hai. Wahi jod numbers ko non-decreasing kram mein rakhkar print karo.',
    sol: c`s = input().strip()
print("+".join(sorted(s.split("+"))))`, inputs: ['2+1+3+1', '3+3+2', '2'], gen: '"+".join(R.choice("123") for _ in range(R.randint(1, 8)))' }),
  prog({ en: '**Cubes slide to the right.** Read n and the heights of n columns of cubes. When gravity pulls to the right, the columns end up sorted in non-decreasing order. Print the new heights.', hi: '**Cubes right ki taraf khisakte hain.** n aur cubes ke n columns ki heights padho. Jab gravity right ki taraf khinchti hai, columns non-decreasing kram mein ho jaate hain. Nayi heights print karo.',
    sol: c`n = int(input())
print(*sorted(map(int, input().split())))`, inputs: ['5\n4 1 3 3 2', '2\n1 6'], gen: NUMS_IN(1, 9, 8) }),
  prog({ en: '**The hero\'s fights.** The first line has the hero\'s strength s and n. Each of the next n lines has a dragon\'s strength x and bonus y. The hero beats a dragon only if s > x, then gains y. He chooses the order. Print "YES" if he can beat all dragons, else "NO". Fight the weakest first.', hi: '**Hero ki ladaiyan.** Pehli line mein hero ki taakat s aur n. Agli n lines mein dragon ki taakat x aur bonus y. Hero dragon ko tabhi harata hai jab s > x, phir y paata hai. Kram wo chunta hai. Saare dragons hara sake to "YES", warna "NO". Sabse kamzor se pehle lado.',
    sol: c`s, n = map(int, input().split())
dragons = sorted(tuple(map(int, input().split())) for _ in range(n))
for x, y in dragons:
    if s <= x:
        print("NO")
        break
    s += y
else:
    print("YES")`, inputs: ['5 3\n7 2\n4 3\n9 1', '4 2\n3 1\n5 9'], gen: '(lambda ds: f"{R.randint(1, 15)} {len(ds)}\\n" + "\\n".join(f"{x} {y}" for x, y in ds))([(R.randint(1, 30), R.randint(0, 10)) for _ in range(R.randint(1, 5))])' }),
  prog({ en: '**Sorted with few swaps.** Read n and n distinct integers. An array is beautiful when it is sorted, ascending **or** descending. Print the minimum number of swaps (any two positions) to make it beautiful. Count cycles of the permutation for both targets and take the smaller.', hi: '**Kam swaps mein sorted.** n aur n alag integers padho. Array sundar hai jab sorted ho, badhte **ya** ghatte. Sundar banane ke liye kam se kam swaps (koi bhi do positions) print karo. Dono targets ke liye permutation ke cycles gino aur chhota lo.',
    sol: c`n = int(input())
a = list(map(int, input().split()))

def swaps(target):
    pos = {v: i for i, v in enumerate(target)}
    seen = [False] * n
    total = 0
    for i in range(n):
        length = 0
        j = i
        while not seen[j]:
            seen[j] = True
            j = pos[a[j]]          # where the value at j must go
            length += 1
        if length:
            total += length - 1    # a cycle of length L needs L - 1 swaps
    return total

print(min(swaps(sorted(a)), swaps(sorted(a, reverse=True))))`, inputs: ['4\n3 1 4 2', '5\n5 2 3 4 1'], gen: '(lambda a: f"{len(a)}\\n" + " ".join(map(str, a)))(R.sample(range(1, 30), R.randint(1, 8)))' }),
  prog({ en: '**OPPE-style: merit list.** Read n, then n lines "roll name marks" (rolls are distinct). Print the merit list sorted by marks (high to low), then roll (low to high). Each line is "rank roll name marks", where equal marks share a rank and the next rank skips (1, 1, 3, …).', hi: '**OPPE-style: merit list.** n padho, phir n lines "roll name marks" (rolls alag hain). Merit list marks (zyada se kam), phir roll (kam se zyada) se sorted print karo. Har line "rank roll name marks" hai, jahan barabar marks ka ek rank aur agla rank skip karta hai (1, 1, 3, …).',
    sol: c`n = int(input())
rows = []
for _ in range(n):
    roll, name, marks = input().split()
    rows.append((int(roll), name, int(marks)))
rows.sort(key=lambda r: (-r[2], r[0]))
rank = 0
for i, (roll, name, marks) in enumerate(rows):
    if i == 0 or marks != rows[i - 1][2]:
        rank = i + 1               # competition ranking: position of the first in the tie
    print(rank, roll, name, marks)`, inputs: ['5\n3 asha 90\n1 ravi 85\n2 bina 90\n5 arun 70\n4 dev 85'], gen: '(lambda rolls: f"{len(rolls)}\\n" + "\\n".join(f"{r} {rand_str(R, R.randint(2, 4), \'abcde\')} {R.choice([60, 70, 80, 90])}" for r in rolls))(R.sample(range(1, 40), R.randint(1, 7)))' }),
  prog({ en: '**OPPE-style: words by vowels.** Read one line of lowercase words. Print them sorted by the number of vowels (fewest first), then alphabetically, space-separated.', hi: '**OPPE-style: vowels se words.** Lowercase words ki ek line padho. Unhe vowels ki ginti (sabse kam pehle), phir alphabetical kram se sort karke space se alag print karo.',
    sol: c`words = input().split()
vowels = lambda w: sum(ch in "aeiou" for ch in w)
print(*sorted(words, key=lambda w: (vowels(w), w)))`, inputs: ['banana apple kiwi sky', 'the quick brown fox'], gen: '" ".join(rand_str(R, R.randint(1, 5), "abeiost") for _ in range(R.randint(1, 6)))' }),
);
