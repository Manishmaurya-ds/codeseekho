// DSA › Dynamic programming › 8. Games for two. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('dp-games', 'Games for two: who wins?', 'Do logon ke games: kaun jeetega?',
  p(`21 matches lie on the table. You and a friend take turns; each takes 1, 2 or 3 matches; whoever takes the last one wins. Is there a trick?

Think from the **end**:

- 0 matches left and it is your turn: you have **lost** (the other one took the last one).
- 1, 2, 3 left: you take all and **win**.
- 4 left: whatever you do, 1, 2 or 3 remain, and your friend wins. So 4 is a **losing position**.

The rule for all such games:

- A position is **winning** if there is **at least one** move to a losing position (you leave the bad place to the other one).
- It is **losing** if **all** moves lead to winning positions.

That is a DP over positions. Here the losing positions are 0, 4, 8, 12, …: always leave a multiple of 4.`,
    `Mez par 21 teeliyan hain. Tum aur dost baari-baari 1, 2 ya 3 teeliyan lete ho; aakhri lene wala jeetta hai. Koi trick?

**Ant** se socho:

- 0 bachi aur tumhari baari: tum **haar** gaye (aakhri doosre ne li).
- 1, 2, 3 bachi: sab lo aur **jeeto**.
- 4 bachi: kuch bhi karo, 1, 2 ya 3 bachengi aur dost jeetega. To 4 **haarne wali position** hai.

Aise saare games ka niyam:

- Position **jeetne wali** hai agar **kam se kam ek** move haarne wali position par le jaye (buri jagah doosre ke liye chhod do).
- **Haarne wali** hai agar **saare** moves jeetne wali positions par jaayein.

Ye positions par DP hai. Yahan haarne wali positions 0, 4, 8, 12, …: hamesha 4 ka multiple chhodo.`),
  h('Games with points', 'Points wale games'),
  ex('Taking coins from the two ends', 'Do siron se sikke lena', c`from functools import lru_cache

coins = [5, 3, 7, 10]

@lru_cache(None)
def lead(i, j):                    # (my points) - (other's points), if I begin with the coins i … j
    if i > j:
        return 0
    left = coins[i] - lead(i + 1, j)
    right = coins[j] - lead(i, j - 1)
    return max(left, right)

total = sum(coins)
d = lead(0, len(coins) - 1)
print("lead of the first player:", d)
print("points:", (total + d) // 2, "to", (total - d) // 2)

i, j, player = 0, len(coins) - 1, 1
while i <= j:
    if coins[i] - lead(i + 1, j) >= coins[j] - lead(i, j - 1):
        x, i = coins[i], i + 1
    else:
        x, j = coins[j], j - 1
    print(f"player {player} takes {x}")
    player = 3 - player`,
    `- **The minus sign is the whole trick.** After my move the other one is the beginner of the remaining game, and his lead is my deficit. So one function is enough for both players.
- From the lead d and the total T: mine = (T + d) / 2.
- Always taking the larger coin (greedy) is not right in general; DP looks at both possibilities.`,
    `- **Minus sign hi poori trick hai.** Mere move ke baad bache game mein doosra shuru karta hai, aur uski lead meri kami hai. To dono players ke liye ek function kaafi.
- Lead d aur total T se: mera = (T + d) / 2.
- Hamesha bada sikka lena (greedy) aam taur par sahi nahi; DP dono options dekhta hai.`),
  h('Several piles: XOR', 'Kai dher: XOR'),
  p(`**Nim**: several piles; in a move you take any number of things from **one** pile; whoever takes the last one wins. The wonderful result: the position is losing exactly if the **XOR** of all pile sizes is 0. Because: from XOR 0 every move destroys the 0; from XOR ≠ 0 there is always a move that restores it.

**Every** game of this kind (same moves for both, last move wins) behaves like a Nim pile: its size is the **Grundy number** = the smallest number ≥ 0 that does **not** occur among the Grundy numbers of the next positions (*mex*, minimum excluded). Several independent games together: XOR of the Grundy numbers.`,
    `**Nim**: kai dher; ek move mein **ek** dher se kitni bhi cheezein lo; aakhri lene wala jeetta hai. Kamaal ka result: position theek tab haarne wali hai jab saare dheron ke sizes ka **XOR** 0 ho. Kyunki: XOR 0 se har move 0 bigaadta hai; XOR ≠ 0 se hamesha ek move use wapas 0 kar deta hai.

Is tarah ka **har** game (dono ke same moves, aakhri move jeetta hai) Nim ke dher jaisa hai: uska size **Grundy number** = sabse chhota number ≥ 0 jo agli positions ke Grundy numbers mein **nahi** aata (*mex*, minimum excluded). Kai alag games saath: Grundy numbers ka XOR.`),
  warn(`"Both play optimally" means: you must assume the **best** answer of the other one, not a silly one. In code: max for me, minus the max for him.`,
    `"Dono optimally khelte hain" matlab: doosre ka **sabse achha** jawab maano, bewakoofi wala nahi. Code mein: mere liye max, uske liye minus max.`),

  quiz(
    mcq('Take 1 or 2 matches; the last one wins. Which positions are losing?', '1 ya 2 teeliyan lo; aakhri wala jeetta hai. Haarne wali positions?', ['0, 3, 6, 9, …', '0, 2, 4, …', '1, 4, 7, …', 'none'], 0, 'Always leave a multiple of 3.', 'Hamesha 3 ka multiple chhodo.'),
    mcq('Nim with piles 3, 5, 6. Does the player who moves win?', 'Dher 3, 5, 6 ka Nim. Chalne wala jeetega?', [['No: 3 ^ 5 ^ 6 = 0', 'Nahi: 3 ^ 5 ^ 6 = 0'], ['Yes', 'Haan'], ['It depends on luck', 'Kismat par']], 0, '011 ^ 101 ^ 110 = 000.', '011 ^ 101 ^ 110 = 000.'),
    mcq('The next positions have the Grundy numbers 0, 1, 3. The Grundy number here?', 'Agli positions ke Grundy numbers 0, 1, 3. Yahan ka Grundy number?', ['2', '4', '0', '3'], 0, 'mex: the smallest missing one.', 'mex: sabse chhota gayab.'),
  ),

  h('Practice: win or lose', 'Practice: jeet ya haar'),
  fn({ en: 'There are n stones; a move takes one of the numbers in `moves` (sorted, > 0). Who can\'t move loses. Return the list of all losing positions 0 … n.', hi: 'n patthar; ek move `moves` (sorted, > 0) ka koi number leta hai. Jo chal na sake haarta hai. 0 … n ki saari haarne wali positions ki list return karo.', sig: 'losing_positions(n, moves)',
    sol: c`def losing_positions(n, moves):
    win = [False] * (n + 1)
    for x in range(n + 1):
        win[x] = any(m <= x and not win[x - m] for m in moves)
    return [x for x in range(n + 1) if not win[x]]`, gen: '(R.randint(0, 40), sorted(R.sample(range(1, 9), R.randint(1, 4))))', ex: ['losing_positions(10, [1, 2, 3]) == [0, 4, 8]'] }),
  fn({ en: '1 to 3 stones per move, the last one wins. Can you win with n stones if you begin? n up to 10¹⁸: O(1).', hi: 'Har move 1 se 3 patthar, aakhri jeetta hai. n patthar se tum shuru karo to jeet sakte ho? n 10¹⁸ tak: O(1).', sig: 'wins_matches(n)', one: true,
    sol: c`def wins_matches(n):
    return n % 4 != 0`, ref: c`def wins_matches(n):
    w = [False]
    for x in range(1, n + 1):
        w.append(any(not w[x - m] for m in (1, 2, 3) if m <= x))
    return w[-1]`, gen: 'R.randint(1, 399)', ex: ['wins_matches(200) is False', 'wins_matches(294) is True'] }),
  fn({ en: 'Number n on the board. A move: choose a divisor x of n with 0 < x < n and replace n by n − x. Who can\'t move loses. Find out by DP who wins, then look for the simple rule.', hi: 'Board par number n. Move: n ka divisor x, 0 < x < n, chuno aur n ko n − x se badlo. Jo chal na sake haarta hai. DP se pata karo kaun jeetta hai, phir aasaan niyam dhoondho.', sig: 'divisor_winner(n)', one: true,
    sol: c`def divisor_winner(n):
    win = [False] * (n + 1)
    for x in range(2, n + 1):
        win[x] = any(x % d == 0 and not win[x - d] for d in range(1, x))
    return win[n]                              # turns out to be: n is even`, gen: 'R.randint(1, 60)', ex: ['divisor_winner(27) is False', 'divisor_winner(24) is True'] }),
  fn({ en: 'A move takes a square number of stones (1, 4, 9, …). Who can\'t move loses. Does the beginner win with n stones?', hi: 'Ek move square number (1, 4, 9, …) patthar leta hai. Jo chal na sake haarta hai. n patthar mein shuru karne wala jeetta hai?', sig: 'square_winner(n)', one: true,
    sol: c`def square_winner(n):
    win = [False]
    for x in range(1, n + 1):
        win.append(any(not win[x - k * k] for k in range(1, int(x ** 0.5) + 1)))
    return win[n]`, gen: 'R.randint(1, 200)', ex: ['square_winner(137) is False', 'square_winner(162) is True'] }),
  fn({ en: 'A move turns two neighbouring `++` into `--`. Who can\'t move loses. Does the beginner win? Use Grundy numbers: a run of length k falls into two independent runs i and k − 2 − i.', hi: 'Ek move do padosi `++` ko `--` banata hai. Jo chal na sake haarta hai. Shuru karne wala jeetta hai? Grundy numbers lo: k lambi run do alag runs i aur k − 2 − i mein tootti hai.', sig: 'flip_winner(s)', one: true,
    sol: c`def flip_winner(s):
    grundy = [0, 0]
    for k in range(2, len(s) + 1):
        reachable = {grundy[i] ^ grundy[k - 2 - i] for i in range(k - 1)}
        g = 0
        while g in reachable:
            g += 1
        grundy.append(g)
    total = 0
    for run in s.split("-"):
        total ^= grundy[len(run)]
    return total != 0`, ref: c`def flip_winner(s):
    from functools import lru_cache
    @lru_cache(None)
    def go(t):
        return any(t[i:i + 2] == "++" and not go(t[:i] + "--" + t[i + 2:]) for i in range(len(t) - 1))
    return go(s)`, gen: 'rand_str(R, R.randint(1, 11), "+++-")', ex: ['flip_winner(\'---+++-++-+\') is False', 'flip_winner(\'-++++--+-++\') is True'] }),
  fn({ en: 'Players take turns choosing a number 1 … m, each number only once in the game; who makes the running total ≥ `goal` wins. Does the beginner win? State: set of used numbers as bit mask (m ≤ 14 here).', hi: 'Players baari-baari 1 … m mein se number chunte hain, har number game mein ek baar; jisse kul total ≥ `goal` ho wo jeetta hai. Shuru karne wala jeetta hai? State: use hue numbers ka bit mask (yahan m ≤ 14).', sig: 'total_winner(m, goal)', n: 20,
    sol: c`from functools import lru_cache

def total_winner(m, goal):
    if goal <= 0:
        return True
    if m * (m + 1) // 2 < goal:
        return False                              # nobody ever gets there

    @lru_cache(None)
    def win(used, left):
        return any(x >= left or not win(used | 1 << x, left - x) for x in range(m, 0, -1) if not used >> x & 1)

    return win(0, goal)`, ref: c`def total_winner(m, goal):
    from functools import lru_cache
    if goal <= 0:
        return True
    @lru_cache(None)
    def go(free, s):
        for x in free:
            if s + x >= goal or go(tuple(y for y in free if y != x), s + x) is False:
                return True
        return False if free else None
    if sum(range(m + 1)) < goal:
        return False
    return bool(go(tuple(range(1, m + 1)), 0))`, gen: '(R.randint(1, 7), R.randint(0, 30))', ex: ['total_winner(4, 28) is False', 'total_winner(7, 12) is True'] }),
  prog({ en: '**Nim and a winning move.** Read n and n pile sizes. If the player to move loses, print `LOSE`. Otherwise print `WIN` and then a winning move `pile take` (pile from 1): the one with the smallest pile number.', hi: '**Nim aur jeetne wala move.** n aur n dheron ke sizes padho. Chalne wala haarta hai to `LOSE` print karo. Warna `WIN` aur phir jeetne wala move `dher kitne` (dher 1 se): sabse chhote dher number wala.',
    sol: c`n = int(input())
piles = list(map(int, input().split()))
x = 0
for a in piles:
    x ^= a
if x == 0:
    print("LOSE")
else:
    print("WIN")
    for i, a in enumerate(piles, 1):
        if a ^ x < a:                        # this pile can be made a ^ x: then the XOR of all is 0
            print(i, a - (a ^ x))
            break`, inputs: ['3\n3 4 5', '3\n3 5 6'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(0, 9)) for _ in range(n)))(R.randint(1, 5))' }),

  h('Practice: as many points as possible', 'Practice: zyada se zyada points'),
  fn({ en: 'Players take turns taking a number from one of the two ends. Return the points `(first, second)` if both play for the largest own lead.', hi: 'Players baari-baari kisi ek sire se number lete hain. Dono apni sabse badi lead ke liye khelein to points `(pehla, doosra)` return karo.', sig: 'end_game(nums)', one: true,
    sol: c`def end_game(nums):
    n = len(nums)
    lead = nums[:]                                  # lead[i] for the interval i … i + size - 1
    for size in range(2, n + 1):
        lead = [max(nums[i] - lead[i + 1], nums[i + size - 1] - lead[i]) for i in range(n - size + 1)]
    total = sum(nums)
    return (total + lead[0]) // 2, (total - lead[0]) // 2`, ref: c`def end_game(nums):
    def go(a, me, you):
        if not a:
            return me, you
        o = []
        for x, r in ((a[0], a[1:]), (a[-1], a[:-1])):
            y, m = go(r, you, me + x)
            o.append((m, y))
        return max(o, key=lambda q: q[0] - q[1])
    return go(nums, 0, 0)`, gen: 'rand_list(R, R.randint(1, 8), 1, 12)', ex: ['end_game([9, 10, 10, 11, 12, 9, 12, 11]) == (43, 41)', 'end_game([10, 10, 11, 4, 7]) == (24, 18)'] }),
  fn({ en: 'A move removes the left or right stone and brings the sum of the **remaining** ones. Return (points of the first − points of the second) if both play optimally.', hi: 'Ek move baayan ya daayan patthar hatata hai aur **bache** hue ka jod deta hai. Dono optimally khelein to (pehle ke points − doosre ke points) return karo.', sig: 'rest_game(stones)', one: true,
    sol: c`def rest_game(stones):
    n, prefix = len(stones), [0]
    for x in stones:
        prefix.append(prefix[-1] + x)
    lead = [0] * n
    for size in range(2, n + 1):
        lead = [max(prefix[i + size] - prefix[i + 1] - lead[i + 1], prefix[i + size - 1] - prefix[i] - lead[i]) for i in range(n - size + 1)]
    return lead[0]`, ref: c`def rest_game(stones):
    if len(stones) < 2:
        return 0
    return max(sum(stones[1:]) - rest_game(stones[1:]), sum(stones[:-1]) - rest_game(stones[:-1]))`, gen: 'rand_list(R, R.randint(1, 8), 1, 12)', ex: ['rest_game([6, 12, 10, 12, 10, 6, 5, 8]) == 38', 'rest_game([7, 5, 1, 7, 1, 6, 2, 8]) == 26'] }),
  fn({ en: 'In a move take the first 1, 2 or 3 values of the row (may be negative). Return the lead of the first player.', hi: 'Ek move mein line ki pehli 1, 2 ya 3 values lo (negative ho sakti hain). Pehle player ki lead return karo.', sig: 'front_game(values)', one: true,
    sol: c`def front_game(values):
    n = len(values)
    lead = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        got, options = 0, []
        for k in range(i, min(n, i + 3)):
            got += values[k]
            options.append(got - lead[k + 1])
        lead[i] = max(options)
    return lead[0]`, ref: c`def front_game(values):
    if not values:
        return 0
    return max(sum(values[:k]) - front_game(values[k:]) for k in range(1, min(3, len(values)) + 1))`, gen: 'rand_list(R, R.randint(1, 10), -9, 9)', ex: ['front_game([-9, 6, -1, -3, -5, -3, -3, -3, 9, 5]) == -3', 'front_game([-7, 2, 7, 2, 5, 2, 3, 7]) == 3'] }),
  fn({ en: 'Take the first X piles, 1 ≤ X ≤ 2M; then M becomes max(M, X); M starts with 1. Return the most stones the **first** player can get.', hi: 'Pehle X dher lo, 1 ≤ X ≤ 2M; phir M = max(M, X); M 1 se shuru. **Pehla** player zyada se zyada kitne patthar pa sakta hai?', sig: 'growing_moves(piles)', one: true,
    sol: c`from functools import lru_cache

def growing_moves(piles):
    n = len(piles)
    rest = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        rest[i] = rest[i + 1] + piles[i]

    @lru_cache(None)
    def most(i, m):                               # most stones for the player to move
        if i + 2 * m >= n:
            return rest[i]
        return rest[i] - min(most(i + x, max(m, x)) for x in range(1, 2 * m + 1))     # leave as little as possible

    return most(0, 1)`, ref: c`def growing_moves(piles):
    def lead(p, m):
        if not p:
            return 0
        return max(sum(p[:x]) - lead(p[x:], max(m, x)) for x in range(1, min(2 * m, len(p)) + 1))
    return (sum(piles) + lead(piles, 1)) // 2`, gen: 'rand_list(R, R.randint(1, 9), 1, 20)', ex: ['growing_moves([17, 16, 13, 12, 2, 18, 16, 17, 18]) == 81', 'growing_moves([13, 6, 14, 8, 7, 19, 3]) == 49'] }),
  fn({ en: 'A move takes the first x > 1 stones, scores their sum and puts one stone with this sum back in front; the game ends with one stone. Return the lead of the first player. (Every move scores a prefix sum of the original row!)', hi: 'Ek move pehle x > 1 patthar leta hai, unka jod points, aur us jod ka ek patthar aage wapas; ek patthar bache to khatam. Pehle player ki lead return karo. (Har move asli line ka prefix sum deta hai!)', sig: 'prefix_game(stones)', one: true,
    sol: c`def prefix_game(stones):
    prefix, s = [], 0
    for x in stones:
        s += x
        prefix.append(s)
    best = prefix[-1]                            # taking everything
    for i in range(len(stones) - 2, 0, -1):
        best = max(best, prefix[i] - best)       # stop at a later place, or take up to i and let the other one go on
    return best`, ref: c`def prefix_game(stones):
    if len(stones) == 1:
        return 0
    return max(sum(stones[:x]) - prefix_game([sum(stones[:x])] + stones[x:]) for x in range(2, len(stones) + 1))`, gen: 'rand_list(R, R.randint(2, 8), -9, 9)', ex: ['prefix_game([-8, 9, 2, -2, -5, -5, -5, -2]) == 2', 'prefix_game([1, 7, -9, -2, 1, -8, -5]) == 5'] }),
  fn({ en: 'One player: cut the row into two non-empty parts; the part with the larger sum is thrown away (equal: you choose), you score the sum of the other and go on with it. Return the most points.', hi: 'Ek player: line ko do non-empty hisson mein kaato; bade jod wala hissa phenka jaata hai (barabar: tum chuno), doosre ka jod points, aur usi se aage. Sabse zyada points return karo.', sig: 'keep_smaller(stones)', one: true,
    sol: c`from functools import lru_cache

def keep_smaller(stones):
    prefix = [0]
    for x in stones:
        prefix.append(prefix[-1] + x)

    @lru_cache(None)
    def go(i, j):
        best = 0
        for k in range(i + 1, j):
            left, right = prefix[k] - prefix[i], prefix[j] - prefix[k]
            if left <= right:
                best = max(best, left + go(i, k))
            if right <= left:
                best = max(best, right + go(k, j))
        return best

    return go(0, len(stones))`, ref: c`def keep_smaller(stones):
    best = 0
    for k in range(1, len(stones)):
        a, b = stones[:k], stones[k:]
        if sum(a) <= sum(b):
            best = max(best, sum(a) + keep_smaller(a))
        if sum(b) <= sum(a):
            best = max(best, sum(b) + keep_smaller(b))
    return best`, gen: 'rand_list(R, R.randint(1, 9), 1, 9)', ex: ['keep_smaller([2, 5, 7, 4, 1, 3, 4, 6, 1]) == 24', 'keep_smaller([4, 8, 9, 9, 4, 8, 2, 9]) == 36'] }),
  prog({ en: '**Last word.** Read n and k, then k different numbers. Two players take turns removing one of these numbers of stones from n; who can\'t move loses. Print `First` or `Second`.', hi: '**Aakhri baari.** n aur k, phir k alag numbers padho. Do players baari-baari n mein se in numbers mein se koi ek jitne patthar hatate hain; jo chal na sake haarta hai. `First` ya `Second` print karo.',
    sol: c`n, k = map(int, input().split())
moves = list(map(int, input().split()))
win = [False] * (n + 1)
for x in range(1, n + 1):
    win[x] = any(m <= x and not win[x - m] for m in moves)
print("First" if win[n] else "Second")`, inputs: ['6 2\n1 4', '3 1\n4', '9 3\n2 5 7'], gen: '(lambda k: f"{R.randint(1, 60)} {k}\\n" + " ".join(map(str, R.sample(range(1, 12), k))))(R.randint(1, 4))' }),
);
