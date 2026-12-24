// DSA › Stacks › 4. Mixed stack practice (interview, contest, OPPE style). Original wording.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

export default lesson('stack-practice', 'Stack practice set', 'Stack practice set',
  p(`You now know the three faces of a stack:

1. **Matching**: something opens and must be closed in reverse order (brackets, tags, undo, folders).
2. **Collapsing**: a new item can destroy or change the item before it, again and again (asteroids, removing pairs, robots).
3. **Monotonic**: items wait for the next bigger or smaller one (temperatures, histograms).

For each problem below, first decide which face it shows. Then finish the sentence "my stack holds …". Only then write code.

A frequent interview question is also: "do I need the stack at all?" If you only ever look at its **size**, a counter is enough. If only the last item matters, one variable may do.`,
    `Ab tum stack ke teen chehre jaante ho:

1. **Matching**: kuch khulta hai aur ulte kram mein band hona chahiye (brackets, tags, undo, folders).
2. **Collapsing**: naya item pichhle item ko baar-baar mita ya badal sakta hai (asteroids, jodiyan hatana, robots).
3. **Monotonic**: items agle bade ya chhote ka intezaar karte hain (temperatures, histograms).

Neeche har problem ke liye pehle tay karo ki kaunsa chehra hai. Phir vaakya poora karo "mere stack mein … hai". Tab code likho.

Interview ka aam sawaal ye bhi hai: "kya stack chahiye hi?" Agar tum sirf uska **size** dekhte ho to counter kaafi hai. Agar sirf aakhri item maayne rakhta hai to ek variable bhi chal sakta hai.`),
  ex('Collapsing in action: asteroids', 'Collapsing kaam par: asteroids', c`def after_crashes(rocks):
    """Positive rocks fly right, negative ones left; the size is the absolute value."""
    flying = []                                   # rocks that survived so far
    for r in rocks:
        alive = True
        while alive and r < 0 and flying and flying[-1] > 0:      # they fly towards each other
            if flying[-1] < -r:
                flying.pop()                      # the old one breaks; the newcomer flies on
            else:
                if flying[-1] == -r:
                    flying.pop()                  # equal: both break
                alive = False
        if alive:
            flying.append(r)
    return flying

print(after_crashes([5, 10, -5]))
print(after_crashes([8, -8]), after_crashes([10, 2, -5]), after_crashes([-2, 4, -9]))`,
    `- A crash happens only when the last survivor flies right and the newcomer flies left.
- The \`while\` lets one big newcomer destroy several smaller rocks. The flag \`alive\` tells whether it is still there at the end.
- My stack holds "all rocks that are still flying, from left to right". Every rock is pushed and popped at most once: O(n).`,
    `- Takkar tabhi hoti hai jab aakhri bacha hua right ja raha ho aur naya left.
- \`while\` se ek bada naya rock kai chhote rocks tod sakta hai. Flag \`alive\` batata hai ki ant mein wo bacha ya nahi.
- Mere stack mein "saare rocks hain jo abhi ud rahe hain, left se right". Har rock zyada se zyada ek baar push aur pop hota hai: O(n).`),
  tip(`Test every stack solution on: an empty input, one item, all equal items, already sorted, and sorted backwards. These five inputs catch almost every stack bug.`,
    `Har stack solution ko inpar test karo: khaali input, ek item, sab barabar, pehle se sorted, aur ulta sorted. Ye paanch inputs lagbhag har stack bug pakad lete hain.`),

  quiz(
    mcq('Which problem does **not** need a real stack, only a counter?', 'Kis problem ko asli stack **nahi**, sirf counter chahiye?', [['Is a string of only ( and ) balanced?', 'Kya sirf ( aur ) wali string balanced hai?'], ['Is a string of ( ) [ ] { } balanced?', 'Kya ( ) [ ] { } wali string balanced hai?'], ['Next greater element', 'Agla bada element']], 0, 'With one kind of bracket the depth is enough.', 'Ek hi kism ke bracket mein gehraai kaafi hai.'),
    mcq('Five trains 1..5 arrive in order at a dead-end track (a stack) and leave one by one. Which leaving order is impossible?', 'Paanch trains 1..5 kram se ek band track (stack) par aati hain aur ek-ek karke nikalti hain. Kaunsa kram asambhav hai?', ['5 1 2 3 4', '1 2 3 4 5', '5 4 3 2 1', '2 1 3 5 4'], 0, 'If 5 leaves first, 1 to 4 are all inside with 4 on top, so 4 must be next.', 'Agar 5 pehle nikle to 1 se 4 sab andar hain aur 4 upar, isliye agla 4 hona chahiye.'),
    out('s = []\nfor ch in "abbaca":\n    if s and s[-1] == ch:\n        s.pop()\n    else:\n        s.append(ch)\nprint("".join(s))', 'ca', 'bb disappears, then aa meets and disappears too.', 'bb gayab, phir aa milte hain aur wo bhi gayab.'),
    mcq('A recursive function should become a loop with an explicit stack. What goes on that stack?', 'Recursive function ko explicit stack wale loop mein badalna hai. Us stack par kya jaata hai?', [['The work that still has to be done (the arguments of waiting calls)', 'Baaki bacha kaam (intezaar karti calls ke arguments)'], ['The final answer', 'Aakhri jawab'], ['The source code', 'Source code']], 0, 'You take over the job of Python\'s call stack.', 'Tum Python ke call stack ka kaam khud karte ho.'),
  ),

  h('Practice: collapsing', 'Practice: collapsing'),
  fn({ en: 'Positive asteroids move right, negative ones left, all at the same speed; the size is the absolute value. When two meet, the smaller breaks (equal: both). Return the survivors in order.', hi: 'Positive asteroids right jaate hain, negative left, sab same speed se; size absolute value hai. Do milen to chhota toot-ta hai (barabar: dono). Bache hue kram se return karo.', sig: 'asteroid_collision(asteroids)', one: true,
    sol: c`def asteroid_collision(asteroids):
    stack = []
    for a in asteroids:
        while a < 0 and stack and 0 < stack[-1] < -a:
            stack.pop()
        if a < 0 and stack and stack[-1] > 0:
            if stack[-1] == -a:
                stack.pop()             # both break; a bigger one simply stays
        else:
            stack.append(a)
    return stack`, ref: c`def asteroid_collision(asteroids):
    a = asteroids[:]
    while True:
        for i in range(len(a) - 1):
            if a[i] > 0 > a[i + 1]:
                x, y = a[i], -a[i + 1]
                a[i:i + 2] = [x] if x > y else [-y] if y > x else []
                break
        else:
            return a`, gen: '[R.choice([-1, 1]) * R.randint(1, 9) for _ in range(R.randint(0, 9))]', n: 40, ex: ['asteroid_collision([-7, -3, 9, -8, -5, 9, 4, -3]) == [-7, -3, 9, 9, 4]', 'asteroid_collision([-9, 4, 5, 2]) == [-9, 4, 5, 2]'] }),
  fn({ en: 'Robot i stands at positions[i] (all different, any order) with healths[i] and walks `"L"` or `"R"`. When two meet, the one with less health disappears and the other loses 1 health; equal healths: both disappear. Return the healths of the survivors in the **original input order**.', hi: 'Robot i positions[i] (sab alag, koi bhi kram) par healths[i] ke saath khada hai aur `"L"` ya `"R"` chalta hai. Do milen to kam health wala gayab, doosre ki 1 health kam; barabar ho to dono gayab. Bache robots ki healths **asli input kram** mein return karo.', sig: 'robot_healths(positions, healths, directions)',
    sol: c`def robot_healths(positions, healths, directions):
    health, stack = healths[:], []                  # stack: robots walking right
    for i in sorted(range(len(positions)), key=positions.__getitem__):
        if directions[i] == "R":
            stack.append(i)
            continue
        while stack and health[i] > 0:
            j = stack[-1]
            if health[j] < health[i]:
                health[j] = 0
                health[i] -= 1
                stack.pop()
            elif health[j] > health[i]:
                health[i] = 0
                health[j] -= 1
            else:
                health[i] = health[j] = 0
                stack.pop()
    return [x for x in health if x > 0]`, ref: c`def robot_healths(positions, healths, directions):
    row = [[positions[i], healths[i], directions[i], i] for i in range(len(positions))]
    row.sort()
    while True:
        for k in range(len(row) - 1):
            a, b = row[k], row[k + 1]
            if a[2] == "R" and b[2] == "L":
                if a[1] > b[1]:
                    a[1] -= 1
                    row.pop(k + 1)
                elif a[1] < b[1]:
                    b[1] -= 1
                    row.pop(k)
                else:
                    del row[k:k + 2]
                break
        else:
            return [r[1] for r in sorted(row, key=lambda r: r[3])]`, gen: '(lambda n: (R.sample(range(1, 30), n), rand_list(R, n, lo=1, hi=9), rand_str(R, n, "LR")))(R.randint(1, 7))', n: 40, ex: ['robot_healths([17, 22, 9, 29], [8, 3, 6, 1], \'RRLL\') == [8, 2, 6]', 'robot_healths([6, 2], [3, 9], \'RR\') == [3, 9]'] }),
  fn({ en: 'Cars on a road drive `L`, `R` or stand (`S`), all with the same speed. Two moving cars crashing count 2, a moving car hitting a standing one counts 1; crashed cars stand still. Return the total. (Shortcut: cars going left at the very left and right at the very right never crash; every other **moving** car counts 1.)', hi: 'Sadak par cars `L`, `R` ya khadi (`S`) hain, sab same speed. Do chalti cars ki takkar 2 ginti hai, chalti car khadi se takraaye to 1; takraayi cars ruk jaati hain. Kul return karo. (Shortcut: bilkul left mein left jaane wali aur bilkul right mein right jaane wali kabhi nahi takraati; baaki har **chalti** car 1 ginti hai.)', sig: 'road_collisions(road)', one: true,
    sol: c`def road_collisions(road):
    middle = road.lstrip("L").rstrip("R")
    return len(middle) - middle.count("S")`, ref: c`def road_collisions(road):
    s, total = list(road), 0
    while True:
        for i in range(len(s) - 1):
            pair = s[i] + s[i + 1]
            if pair in ("RL", "RS", "SL"):
                total += 2 if pair == "RL" else 1
                s[i] = s[i + 1] = "S"
                break
        else:
            return total`, gen: 'rand_str(R, R.randint(1, 9), "LRS")', ex: ['road_collisions(\'SRLSSRLLR\') == 5', 'road_collisions(\'LLRSLLSSR\') == 3'] }),
  fn({ en: 'Removing `"ab"` gives x points, removing `"ba"` gives y points, as often as you like. Return the maximum total. Remove the more valuable pair first, then the other.', hi: '`"ab"` hataane se x points, `"ba"` se y points, jitni baar chaho. Maximum kul return karo. Pehle zyada keemti jodi hatao, phir doosri.', sig: 'maximum_gain(s, x, y)',
    sol: c`def maximum_gain(s, x, y):
    def take(text, pair, points):
        stack, gained = [], 0
        for ch in text:
            if stack and stack[-1] + ch == pair:
                stack.pop()
                gained += points
            else:
                stack.append(ch)
        return stack, gained

    order = [("ab", x), ("ba", y)]
    order.sort(key=lambda t: -t[1])
    rest, first = take(s, *order[0])
    rest, second = take(rest, *order[1])
    return first + second`, ref: c`from functools import lru_cache

def maximum_gain(s, x, y):
    @lru_cache(None)
    def go(t):
        best = 0
        for i in range(len(t) - 1):
            if t[i:i + 2] == "ab":
                best = max(best, x + go(t[:i] + t[i + 2:]))
            elif t[i:i + 2] == "ba":
                best = max(best, y + go(t[:i] + t[i + 2:]))
        return best
    return go(s)`, gen: '(rand_str(R, R.randint(1, 9), "aabbc"), R.randint(1, 9), R.randint(1, 9))', n: 40, ex: ['maximum_gain(\'aaabbabcb\', 9, 7) == 27', 'maximum_gain(\'bcabbaaac\', 5, 8) == 16'] }),
  fn({ en: 'Start with an empty string and repeatedly insert `"abc"` at any place. Can the given string be produced?', hi: 'Khaali string se shuru karke baar-baar kisi bhi jagah `"abc"` daalo. Kya di gayi string ban sakti hai?', sig: 'is_abc_valid(s)', one: true,
    sol: c`def is_abc_valid(s):
    stack = []
    for ch in s:
        stack.append(ch)
        if stack[-3:] == ["a", "b", "c"]:
            del stack[-3:]
    return not stack`, ref: c`def is_abc_valid(s):
    while "abc" in s:
        s = s.replace("abc", "")
    return s == ""`, gen: 'R.choice([rand_str(R, 3 * R.randint(1, 3), "abc"), (lambda f: f(f, 3))(lambda f, d: "" if d == 0 else (lambda t, i: t[:i] + "abc" + t[i:])(f(f, d - 1), R.randint(0, 3 * (d - 1))))])', n: 40, ex: ['is_abc_valid(\'aaaacaabc\') is False', 'is_abc_valid(\'abcaabcbc\') is True'] }),
  fn({ en: 'While two neighbours have a common divisor greater than 1, replace them by their least common multiple. The final list doesn\'t depend on the order; return it.', hi: 'Jab tak do padosiyon ka 1 se bada common divisor ho, unhe unke least common multiple se badlo. Aakhri list kram par nirbhar nahi; use return karo.', sig: 'replace_non_coprimes(nums)', one: true,
    sol: c`from math import gcd

def replace_non_coprimes(nums):
    stack = []
    for x in nums:
        while stack and gcd(stack[-1], x) > 1:
            y = stack.pop()
            x = x * y // gcd(x, y)          # the merged number may merge again to the left
        stack.append(x)
    return stack`, ref: c`from math import gcd

def replace_non_coprimes(nums):
    a = nums[:]
    while True:
        for i in range(len(a) - 1):
            g = gcd(a[i], a[i + 1])
            if g > 1:
                a[i:i + 2] = [a[i] * a[i + 1] // g]
                break
        else:
            return a`, gen: 'rand_list(R, R.randint(1, 9), lo=1, hi=12)', ex: ['replace_non_coprimes([6, 2, 12, 1, 4, 11, 8, 1]) == [12, 1, 4, 11, 8, 1]', 'replace_non_coprimes([2, 5, 9, 11]) == [2, 5, 9, 11]'] }),
  fn({ en: 'The clumsy factorial of n writes n, n−1, …, 1 and puts the operators `*`, `/`, `+`, `-` between them in this order, again and again (normal priorities, division rounded down). Example: clumsy(10) = 10*9/8+7-6*5/4+3-2*1. Return its value using a stack.', hi: 'n ka clumsy factorial n, n−1, …, 1 likhta hai aur beech mein `*`, `/`, `+`, `-` isi kram mein baar-baar lagata hai (normal priority, division neeche round). Example: clumsy(10) = 10*9/8+7-6*5/4+3-2*1. Stack se value return karo.', sig: 'clumsy(n)', one: true, forbid: ['eval'],
    sol: c`def clumsy(n):
    stack = [n]
    for step, x in enumerate(range(n - 1, 0, -1)):
        kind = step % 4
        if kind == 0:
            stack.append(stack.pop() * x)
        elif kind == 1:
            top = stack.pop()
            stack.append(top // x if top >= 0 else -(-top // x))    # the sign belongs outside
        elif kind == 2:
            stack.append(x)
        else:
            stack.append(-x)
    return sum(stack)`, ref: c`def clumsy(n):
    text, ops = str(n), ["*", "//", "+", "-"]
    for i, x in enumerate(range(n - 1, 0, -1)):
        text += ops[i % 4] + str(x)
    return eval(text)`, gen: 'R.randint(1, 60)', ex: ['clumsy(36) == 37', 'clumsy(13) == 15'] }),
  fn({ en: 'A robot has a string t, empty at first. It can take the first letter of s and append it to t, or remove the last letter of t and write it on paper. Return the smallest string it can write using everything. Pop while the top is ≤ the smallest letter still to come.', hi: 'Robot ke paas string t hai, shuru mein khaali. Wo s ka pehla letter lekar t ke ant mein jod sakta hai, ya t ka aakhri letter hata kar kaagaz par likh sakta hai. Sab use karke sabse chhoti string jo wo likh sakta hai, return karo. Jab tak top aage aane wale sabse chhote letter se ≤ ho, pop karo.', sig: 'robot_with_string(s)', one: true,
    sol: c`def robot_with_string(s):
    least = [chr(127)] * (len(s) + 1)          # least[i]: smallest letter in s[i:]
    for i in range(len(s) - 1, -1, -1):
        least[i] = min(s[i], least[i + 1])
    stack, out = [], []
    for i, ch in enumerate(s):
        stack.append(ch)
        while stack and stack[-1] <= least[i + 1]:
            out.append(stack.pop())
    return "".join(out)`, ref: c`def robot_with_string(s):
    best = None
    todo = [(0, "", "")]
    while todo:
        i, t, paper = todo.pop()
        if i == len(s) and not t:
            best = paper if best is None or paper < best else best
            continue
        if i < len(s):
            todo.append((i + 1, t + s[i], paper))
        if t:
            todo.append((i, t[:-1], paper + t[-1]))
    return best`, gen: 'rand_str(R, R.randint(1, 7), "abcd")', ex: ['robot_with_string(\'aacdbbc\') == \'aabbcdc\'', 'robot_with_string(\'dbcddbb\') == \'bbbddcd\''] }),
  fn({ en: 'The pattern of length n contains `I` (increase) and `D` (decrease). Return the smallest string of different digits 1–9 with n + 1 digits that follows it. Push digits 1, 2, 3, … and empty the stack at every `I` and at the end.', hi: 'Length n ke pattern mein `I` (badho) aur `D` (ghato) hain. Alag digits 1–9 ki n + 1 digits wali sabse chhoti string return karo jo ise follow kare. Digits 1, 2, 3, … push karo aur har `I` par aur ant mein stack khaali karo.', sig: 'smallest_number_di(pattern)', one: true,
    sol: c`def smallest_number_di(pattern):
    out, stack = [], []
    for i, ch in enumerate(pattern + "I", 1):
        stack.append(str(i))
        if ch == "I":
            while stack:                  # a run of D's comes out backwards: decreasing
                out.append(stack.pop())
    return "".join(out)`, ref: c`from itertools import permutations

def smallest_number_di(pattern):
    n = len(pattern) + 1
    for p in permutations("123456789"[:n]):
        if all((p[i] < p[i + 1]) == (ch == "I") for i, ch in enumerate(pattern)):
            return "".join(p)`, gen: 'rand_str(R, R.randint(1, 6), "ID")', ex: ['smallest_number_di(\'IDDDII\') == \'1543267\'', 'smallest_number_di(\'IDIIII\') == \'1324567\''] }),
  fn({ en: 'Remove one subarray (maybe empty) so that the rest is non-decreasing. Return its smallest length. Idea: keep a sorted beginning and a sorted end and join them with two pointers.', hi: 'Ek subarray (khaali bhi) hatao taaki baaki non-decreasing ho. Uski sabse chhoti length return karo. Idea: sorted shuruaat aur sorted ant rakho aur unhe do pointers se jodo.', sig: 'shortest_removed(arr)', one: true,
    sol: c`def shortest_removed(arr):
    n, right = len(arr), len(arr) - 1
    while right > 0 and arr[right - 1] <= arr[right]:
        right -= 1                       # arr[right:] is the sorted end
    best, left = right, 0                # remove everything before it
    while left < right and (left == 0 or arr[left - 1] <= arr[left]):
        while right < n and arr[right] < arr[left]:
            right += 1                   # must be at least the last kept item on the left
        best = min(best, right - left - 1)
        left += 1
    return best`, ref: c`def shortest_removed(arr):
    n = len(arr)
    ok = lambda a: all(x <= y for x, y in zip(a, a[1:]))
    return min(j - i for i in range(n + 1) for j in range(i, n + 1) if ok(arr[:i] + arr[j:]))`, gen: 'rand_list(R, R.randint(1, 9), lo=0, hi=9)', n: 40, ex: ['shortest_removed([6, 2, 5, 0, 3, 5, 9, 7, 6]) == 7', 'shortest_removed([6, 5, 9, 9, 7, 5, 3, 4]) == 6'] }),

  h('Practice: visibility and towers', 'Practice: visibility aur towers'),
  fn({ en: 'heights[i] is the maximum height of tower i. Choose heights that go up (or stay) to a peak and then go down (or stay). Return the largest possible total height. Do it in O(n) with a stack from the left and one from the right: `left[i]` = best total of 0..i with peak i.', hi: 'heights[i] tower i ki maximum height hai. Heights aise chuno ki wo peak tak badhen (ya barabar rahen) aur phir ghaten (ya barabar). Sabse badi sambhav kul height return karo. O(n) mein left se ek aur right se ek stack se karo: `left[i]` = peak i ke saath 0..i ka best kul.', sig: 'maximum_tower_sum(heights)', one: true, big: '[R.randint(1, 10**9) for _ in range(100000)]', limit: 3,
    sol: c`def maximum_tower_sum(heights):
    def rising(h):
        totals, stack, total = [], [], 0       # stack of (height, how many towers have it)
        for x in h:
            width = 1
            while stack and stack[-1][0] > x:
                y, w = stack.pop()
                total -= y * w                 # these towers must be cut down to x
                width += w
            stack.append((x, width))
            total += x * width
            totals.append(total)
        return totals

    left, right = rising(heights), rising(heights[::-1])[::-1]
    return max(a + b - x for a, b, x in zip(left, right, heights))`, ref: c`def maximum_tower_sum(heights):
    best = 0
    for p in range(len(heights)):
        total, low = heights[p], heights[p]
        for i in range(p - 1, -1, -1):
            low = min(low, heights[i])
            total += low
        low = heights[p]
        for i in range(p + 1, len(heights)):
            low = min(low, heights[i])
            total += low
        best = max(best, total)
    return best`, gen: 'rand_list(R, R.randint(1, 9), lo=1, hi=9)', ex: ['maximum_tower_sum([8, 4, 8, 5, 8, 2, 9, 8, 8]) == 37', 'maximum_tower_sum([4, 3, 2, 9, 9, 3, 1, 6]) == 29'] }),
  fn({ en: 'Count the subarrays whose first and last items are both equal to the **maximum** of the subarray (single items count).', hi: 'Un subarrays ko gino jinke pehle aur aakhri items dono subarray ke **maximum** ke barabar hon (akele items bhi gine jaate hain).', sig: 'boundary_max(nums)', one: true,
    sol: c`def boundary_max(nums):
    total, stack = 0, []                 # (value, how many of them can still see the current item)
    for x in nums:
        while stack and stack[-1][0] < x:
            stack.pop()
        if stack and stack[-1][0] == x:
            stack[-1][1] += 1
        else:
            stack.append([x, 1])
        total += stack[-1][1]            # one subarray for each equal partner, plus the item alone
    return total`, ref: c`def boundary_max(nums):
    n = len(nums)
    return sum(nums[i] == nums[j] == max(nums[i:j + 1]) for i in range(n) for j in range(i, n))`, gen: 'rand_list(R, R.randint(1, 10), lo=1, hi=4)', ex: ['boundary_max([2, 2, 2, 1, 2, 3, 4, 4, 3, 1]) == 17', 'boundary_max([4, 1, 2, 1, 3, 4, 3, 3]) == 10'] }),
  fn({ en: 'Count the non-empty subarrays whose **first** item is not larger than any other item in them. Every item on an increasing stack is a possible start for the current end.', hi: 'Un non-empty subarrays ko gino jinka **pehla** item baaki kisi item se bada na ho. Badhte stack ka har item current ant ke liye sambhav shuruaat hai.', sig: 'valid_subarrays(nums)', one: true,
    sol: c`def valid_subarrays(nums):
    total, stack = 0, []
    for x in nums:
        while stack and stack[-1] > x:
            stack.pop()              # those starts are larger than x
        stack.append(x)
        total += len(stack)
    return total`, ref: c`def valid_subarrays(nums):
    n = len(nums)
    return sum(nums[i] == min(nums[i:j]) for i in range(n) for j in range(i + 1, n + 1))`, gen: 'rand_list(R, R.randint(1, 10), lo=0, hi=9)', ex: ['valid_subarrays([0, 6, 4, 5, 7, 2, 3, 4, 6, 4]) == 31', 'valid_subarrays([8, 0, 1, 7, 2, 1, 4, 3]) == 21'] }),
  fn({ en: 'From index i you jump forward. On jumps number 1, 3, 5, … go to the smallest value ≥ arr[i] on the right; on jumps 2, 4, … to the largest value ≤ arr[i] on the right (on equal values take the smallest index). Return how many start indexes can reach the last index. Find all jump targets with sorting + a monotonic stack of indexes.', hi: 'Index i se aage koodte ho. Jump number 1, 3, 5, … par right mein sabse chhoti value ≥ arr[i] par jao; jump 2, 4, … par right mein sabse badi value ≤ arr[i] par (barabar values mein sabse chhota index). Kitne shuruaati indexes se aakhri index tak pahunch sakte hain. Saare jump targets sorting + indexes ke monotonic stack se dhoondho.', sig: 'odd_even_jumps(arr)', one: true,
    sol: c`def odd_even_jumps(arr):
    n = len(arr)

    def targets(order):
        out, stack = [None] * n, []
        for i in order:                       # values in the wanted order
            while stack and stack[-1] < i:
                out[stack.pop()] = i          # the first later index with the next value
            stack.append(i)
        return out

    up = targets(sorted(range(n), key=lambda i: (arr[i], i)))
    down = targets(sorted(range(n), key=lambda i: (-arr[i], i)))
    odd, even = [False] * n, [False] * n      # can we finish if the next jump is odd / even?
    odd[-1] = even[-1] = True
    for i in range(n - 2, -1, -1):
        if up[i] is not None:
            odd[i] = even[up[i]]
        if down[i] is not None:
            even[i] = odd[down[i]]
    return sum(odd)`, ref: c`def odd_even_jumps(arr):
    n, good = len(arr), 0
    for s in range(n):
        i, odd = s, True
        while i != n - 1:
            later = [(arr[j], j) for j in range(i + 1, n) if (arr[j] >= arr[i] if odd else arr[j] <= arr[i])]
            if not later:
                break
            v = min(later)[0] if odd else max(later)[0]
            i = min(j for x, j in later if x == v)
            odd = not odd
        good += i == n - 1
    return good`, gen: 'rand_list(R, R.randint(1, 9), lo=0, hi=9)', n: 40, ex: ['odd_even_jumps([8, 8, 3, 6, 5, 3, 7, 3, 3]) == 6', 'odd_even_jumps([7, 8, 2, 5, 3, 3, 5, 7]) == 3'] }),

  h('Practice: parsers and iterators', 'Practice: parsers aur iterators'),
  cls({ name: 'NestedIterator', en: 'Walk through a nested list lazily: `hasNext()` tells whether another integer is left, `next()` returns it. Don\'t flatten everything in the constructor: keep a stack and unpack a list only when it comes to the top. (Here the input is an ordinary Python list of integers and lists; empty lists can occur.)', hi: 'Nested list par lazily chalo: `hasNext()` batata hai aur integer bacha hai ya nahi, `next()` use return karta hai. Constructor mein sab flat mat karo: stack rakho aur list ko tabhi kholo jab wo top par aaye. (Yahan input integers aur lists ki aam Python list hai; khaali lists ho sakti hain.)',
    starter: c`class NestedIterator:
    def __init__(self, nested):
        pass

    def hasNext(self):
        pass

    def next(self):
        pass
`,
    sol: c`class NestedIterator:
    def __init__(self, nested):
        self.stack = nested[::-1]

    def hasNext(self):
        while self.stack and isinstance(self.stack[-1], list):
            self.stack.extend(reversed(self.stack.pop()))      # unpack one level
        return bool(self.stack)

    def next(self):
        self.hasNext()                       # makes sure that an integer is on top
        return self.stack.pop()`,
    ops: '[[([4, [[], 6], 4],), (\'hasNext\',), (\'next\',), (\'hasNext\',), (\'next\',), (\'hasNext\',), (\'next\',), (\'hasNext\',)], [([[], [[]]],), ("hasNext",)]]',
    gen: '(lambda f, flat: (lambda t: [(t,)] + [x for _ in range(flat(flat, t)) for x in (("hasNext",), ("next",))] + [("hasNext",)])(f(f, 3)))(lambda f, d: [R.randint(0, 9) if d == 0 or R.random() < 0.6 else f(f, d - 1) for _ in range(R.randint(0, 3))], lambda flat, t: sum(flat(flat, x) if isinstance(x, list) else 1 for x in t))' }),
  fn({ en: 'Turn the text of a nested list of integers such as `"[123,[456,[-789]],[]]"` (or just `"324"`) into the real Python value. Build it with a stack; no `eval`, no `json`, no `literal_eval`.', hi: 'Integers ki nested list ke text jaise `"[123,[456,[-789]],[]]"` (ya sirf `"324"`) ko asli Python value mein badlo. Stack se banao; `eval`, `json`, `literal_eval` nahi.', sig: 'parse_nested(s)', one: true, forbid: ['eval', 'json', 'literal_eval'],
    sol: c`def parse_nested(s):
    if s[0] != "[":
        return int(s)
    stack, number = [[]], ""              # the first list is a holder for the result
    for ch in s:
        if ch == "[":
            stack.append([])
        elif ch in ",]":
            if number:
                stack[-1].append(int(number))
                number = ""
            if ch == "]":
                done = stack.pop()
                stack[-1].append(done)
        else:
            number += ch
    return stack[0][0]`, ref: c`import json

def parse_nested(s):
    return json.loads(s)`, gen: '(lambda f: str(f(f, 3)).replace(" ", ""))(lambda f, d: [R.randint(-99, 99) if d == 0 or R.random() < 0.6 else f(f, d - 1) for _ in range(R.randint(0, 3))])', ex: ['parse_nested(\'[11,83,[92,-93,-65]]\') == [11, 83, [92, -93, -65]]', 'parse_nested(\'[46,75,-95]\') == [46, 75, -95]'] }),
  fn({ en: 'A binary tree was written in preorder: node values, and `#` for "nothing here", separated by commas. Is the string a correct writing of some tree? Whenever the stack ends in "number # #", that finished subtree collapses into a single `#`.', hi: 'Binary tree preorder mein likha gaya: node values, aur "yahan kuch nahi" ke liye `#`, commas se alag. Kya string kisi tree ka sahi roop hai? Jab bhi stack "number # #" par khatam ho, wo poora subtree ek `#` ban jaata hai.', sig: 'is_valid_serialization(text)', one: true,
    sol: c`def is_valid_serialization(text):
    stack = []
    for part in text.split(","):
        stack.append(part)
        while len(stack) >= 3 and stack[-1] == stack[-2] == "#" and stack[-3] != "#":
            del stack[-3:]
            stack.append("#")
    return stack == ["#"]`, ref: c`def is_valid_serialization(text):
    parts = text.split(",")

    def read(i):
        if i >= len(parts):
            return 10 ** 9
        if parts[i] == "#":
            return i + 1
        return read(read(i + 1))
    return read(0) == len(parts)`, gen: 'R.choice([",".join(R.choice("#19") for _ in range(R.randint(1, 7))), (lambda f: f(f, 3))(lambda f, d: "#" if d == 0 or R.random() < 0.3 else str(R.randint(1, 9)) + "," + f(f, d - 1) + "," + f(f, d - 1))])', n: 50, ex: ['is_valid_serialization(\'2,4,5,#,#,2,#,#,2,7,#,#,4,#,#\') is True', 'is_valid_serialization(\'9,9,9,9,9,1,#\') is False'] }),
  fn({ en: 'Letters stand for themselves; `{a,b,…}` is a choice; two parts written side by side are joined in every combination. Return the sorted list of different words. Example: `"{a,b}{c,{d,e}}"` gives ac, ad, ae, bc, bd, be. Use a stack of (finished choices, current product).', hi: 'Letters khud hi hain; `{a,b,…}` ek choice hai; saath likhe do hisse har combination mein jud-te hain. Alag words ki sorted list return karo. Example: `"{a,b}{c,{d,e}}"` se ac, ad, ae, bc, bd, be. (poori choices, current product) ka stack use karo.', sig: 'expand_braces(text)', one: true,
    sol: c`def expand_braces(text):
    stack = []
    choices, product = set(), {""}
    for ch in text:
        if ch == "{":
            stack.append((choices, product))
            choices, product = set(), {""}
        elif ch == ",":
            choices |= product                       # this alternative is finished
            product = {""}
        elif ch == "}":
            group = choices | product
            choices, product = stack.pop()
            product = {a + b for a in product for b in group}
        else:
            product = {a + ch for a in product}
    return sorted(choices | product)`, ref: c`def expand_braces(text):
    pos = 0

    def union():
        nonlocal pos
        out = concat()
        while pos < len(text) and text[pos] == ",":
            pos += 1
            out |= concat()
        return out

    def concat():
        nonlocal pos
        out = {""}
        while pos < len(text) and text[pos] not in ",}":
            if text[pos] == "{":
                pos += 1
                part = union()
                pos += 1
            else:
                part = {text[pos]}
                pos += 1
            out = {a + b for a in out for b in part}
        return out
    return sorted(union())`, gen: '(lambda f: f(f, 3))(lambda f, d: R.choice("abc") if d == 0 or R.random() < 0.3 else "{" + ",".join("".join(f(f, d - 1) for _ in range(R.randint(1, 2))) for _ in range(R.randint(1, 2))) + "}")', ex: ['expand_braces(\'{{{b}}a,{{ab},a}{{b}a}}\') == [\'aba\', \'abba\', \'ba\']', 'expand_braces(\'{{{a,ba}c}}\') == [\'ac\', \'bac\']'] }),
  fn({ en: 'Strict tag checker. A tag name has 1–9 capital letters. The whole text must be inside **one** valid closed tag. Tags nest correctly, every `<` belongs to a tag or to `<![CDATA[…]]>`, and everything inside CDATA (up to the first `]]>`) is plain text. Return True if the code is valid.', hi: 'Sakht tag checker. Tag name mein 1–9 capital letters. Poora text **ek** valid closed tag ke andar hona chahiye. Tags sahi nested hon, har `<` kisi tag ya `<![CDATA[…]]>` ka ho, aur CDATA ke andar (pehle `]]>` tak) sab saada text hai. Code valid ho to True.', sig: 'tag_valid(code)', one: true,
    sol: c`def tag_valid(code):
    stack, i, n = [], 0, len(code)
    while i < n:
        if i > 0 and not stack:
            return False                              # something after the outer tag closed
        if code.startswith("<![CDATA[", i):
            j = code.find("]]>", i)
            if not stack or j == -1:
                return False
            i = j + 3
        elif code[i] == "<":
            j = code.find(">", i)
            if j == -1:
                return False
            closing = code[i + 1] == "/"
            name = code[i + 2:j] if closing else code[i + 1:j]
            if not 1 <= len(name) <= 9 or any(not "A" <= ch <= "Z" for ch in name):
                return False
            if closing:
                if not stack or stack.pop() != name:
                    return False
            else:
                stack.append(name)
            i = j + 1
        elif not stack:
            return False                              # text outside the tag
        else:
            i += 1
    return not stack`, ref: c`import re

def tag_valid(code):
    code = re.sub(r"<!\[CDATA\[.*?\]\]>", "c", code, flags=re.S)
    prev = None
    while code != prev:
        prev = code
        code = re.sub(r"<([A-Z]{1,9})>[^<]*</\1>", "@", code)     # @ stands for a finished tag
    return code == "@"`, gen: '(lambda f: (lambda t: t if R.random() < 0.6 else t.replace(R.choice(["</A>", "<B>", "x", ">"]), R.choice(["", "<", "</B>"]), 1))(f(f, 3)))(lambda f, d: (lambda n: "<" + n + ">" + "".join("x" if d == 0 or R.random() < 0.3 else "<![CDATA[<a>]]>" if R.random() < 0.2 else f(f, d - 1) for _ in range(R.randint(1, 2))) + "</" + n + ">")(R.choice(["A", "B", "DIV"])))', n: 50, cases: '["<A></A><B></B>", "<A>x</A>y", "<ABCDEFGHIJ></ABCDEFGHIJ>", "t", "<A><</A>", "<A><![CDATA[x]]></A>"]', ex: ['tag_valid(\'<DIV><B><A><![CDATA[<a>]]></A></B></DIV>\') is True', 'tag_valid(\'<DIV<B>xx</B></DIV>\') is False'] }),

  h('Input/output programs', 'Input/output programs'),
  prog({ en: '**A stack that knows its maximum.** Read n, then n queries: `1 x` pushes x, `2` deletes the top, `3` prints the maximum in the stack. Every query must be O(1).', hi: '**Maximum jaanne wala stack.** n padho, phir n queries: `1 x` x push, `2` top delete, `3` stack ka maximum print. Har query O(1).',
    sol: c`import sys
data = sys.stdin.read().split("\n")
best = []                       # best[i]: the maximum of the lowest i + 1 items
for line in data[1:int(data[0]) + 1]:
    q = line.split()
    if q[0] == "1":
        x = int(q[1])
        best.append(max(x, best[-1]) if best else x)
    elif q[0] == "2":
        best.pop()
    else:
        print(best[-1])`, inputs: ['7\n1 5\n1 2\n3\n1 8\n3\n2\n3'], gen: '(lambda st: (lambda qs: f"{len(qs)}\\n" + "\\n".join(qs))([(st.append(1), f"1 {R.randint(1, 99)}")[1] if not st or (r := R.random()) < 0.5 else (st.pop(), "2")[1] if r < 0.7 else "3" for _ in range(R.randint(1, 14))] + [(st.append(1), "1 5")[1], "3"]))([])' }),
  prog({ en: '**Three equal towers.** Three piles of cylinders are given from top to bottom. You may only remove cylinders from the top. Print the greatest height at which all three piles are equal. Input: a line with the three sizes, then three lines with heights.', hi: '**Teen barabar towers.** Cylinders ke teen dher top se bottom diye hain. Sirf upar se cylinders hata sakte ho. Wo sabse badi height print karo jis par teeno barabar hon. Input: teen sizes ki line, phir heights ki teen lines.',
    sol: c`input()
piles = [list(map(int, input().split())) for _ in range(3)]
tall = [sum(p) for p in piles]
top = [0, 0, 0]
while len(set(tall)) > 1:
    k = tall.index(max(tall))           # the tallest pile has to lose its top
    tall[k] -= piles[k][top[k]]
    top[k] += 1
print(tall[0])`, inputs: ['3 4 2\n2 5 3\n1 4 3 5\n6 8'], gen: '(lambda ps: " ".join(str(len(p)) for p in ps) + "\\n" + "\\n".join(" ".join(map(str, p)) for p in ps))([rand_list(R, R.randint(1, 6), lo=1, hi=4) for _ in range(3)])' }),
  prog({ en: '**Taking from two piles.** Two stacks are given from top to bottom. You take numbers from the tops as long as the sum of what you took is at most x. Print the largest number of items you can take. Input: `n m x`, then the two stacks.', hi: '**Do dheron se lena.** Do stacks top se bottom diye hain. Tops se numbers tab tak lete ho jab tak liye hue ka jod zyada se zyada x ho. Zyada se zyada kitne items le sakte ho, print karo. Input: `n m x`, phir dono stacks.',
    sol: c`n, m, x = map(int, input().split())
a = list(map(int, input().split()))
b = list(map(int, input().split()))
total = i = 0
while i < n and total + a[i] <= x:       # as much as possible from the first stack
    total += a[i]
    i += 1
best, j = i, 0
for value in b:                          # then trade items of a for items of b
    total += value
    j += 1
    while total > x and i > 0:
        i -= 1
        total -= a[i]
    if total > x:
        break
    best = max(best, i + j)
print(best)`, inputs: ['4 3 12\n3 5 2 6\n1 4 9'], gen: '(lambda a, b: f"{len(a)} {len(b)} {R.randint(0, 25)}\\n" + " ".join(map(str, a)) + "\\n" + " ".join(map(str, b)))(rand_list(R, R.randint(1, 6), lo=0, hi=9), rand_list(R, R.randint(1, 6), lo=0, hi=9))' }),
  prog({ en: '**Text editor with undo.** The text S starts empty. Read q, then q operations: `1 w` appends w; `2 k` deletes the last k characters; `3 k` prints the k-th character (1-based); `4` undoes the last not yet undone operation of type 1 or 2.', hi: '**Undo wala text editor.** Text S khaali shuru. q padho, phir q operations: `1 w` w jodo; `2 k` aakhri k characters delete; `3 k` k-va character (1-based) print; `4` type 1 ya 2 ka aakhri operation jo abhi undo nahi hua, undo.',
    sol: c`text, history = "", []
for _ in range(int(input())):
    op = input().split()
    if op[0] == "1":
        history.append(text)
        text += op[1]
    elif op[0] == "2":
        history.append(text)
        text = text[:len(text) - int(op[1])]
    elif op[0] == "3":
        print(text[int(op[1]) - 1])
    else:
        text = history.pop()`, inputs: ['7\n1 tea\n1 pot\n3 4\n2 5\n3 1\n4\n3 6'], gen: '(lambda k: "8\\n1 " + rand_str(R, 5, "abcd") + "\\n3 " + str(R.randint(1, 5)) + f"\\n2 {k}\\n1 " + rand_str(R, 3, "xyz") + "\\n3 " + str(R.randint(1, 8 - k)) + "\\n4\\n4\\n3 " + str(R.randint(1, 5)))(R.randint(1, 5))' }),
  prog({ en: '**Train station** (contest classic). Trains 1..n arrive in this order at a station with one dead-end track. Read n and the wanted order of departure. Print `Yes` if it is possible, else `No`, for each test case. Input: t, then for each case a line n and a line with the order.', hi: '**Train station** (contest classic). Trains 1..n isi kram mein ek band track wale station par aati hain. n aur jaane ka chaha hua kram padho. Har test case ke liye sambhav ho to `Yes`, warna `No` print karo. Input: t, phir har case ke liye n ki line aur kram ki line.',
    sol: c`for _ in range(int(input())):
    n = int(input())
    want = list(map(int, input().split()))
    track, arriving = [], 1
    for train in want:
        while arriving <= n and (not track or track[-1] != train):
            track.append(arriving)           # let trains in until the wanted one is on top
            arriving += 1
        if not track or track[-1] != train:
            print("No")
            break
        track.pop()
    else:
        print("Yes")`, inputs: ['3\n4\n2 1 4 3\n4\n3 1 2 4\n2\n1 2'], gen: '(lambda cs: f"{len(cs)}\\n" + "\\n".join(f"{len(x)}\\n" + " ".join(map(str, x)) for x in cs))([(lambda n: R.sample(range(1, n + 1), n))(R.randint(1, 5)) for _ in range(R.randint(1, 4))])' }),
  prog({ en: '**Longest regular bracket piece** (contest style). Read a string of `(` and `)`. Print the length of its longest substring that is a regular (balanced) bracket sequence and how many such substrings there are. If there is none, print `0 1`.', hi: '**Sabse lambi regular bracket string** (contest style). `(` aur `)` ki string padho. Uski sabse lambi balanced substring ki length aur aisi kitni substrings hain, print karo. Koi na ho to `0 1`.',
    sol: c`s = input().strip()
stack, best, count = [-1], 0, 1
for i, ch in enumerate(s):
    if ch == "(":
        stack.append(i)
        continue
    stack.pop()
    if not stack:
        stack.append(i)
        continue
    length = i - stack[-1]
    if length > best:
        best, count = length, 1
    elif length == best:
        count += 1
print(best, count)`, inputs: ['(()))()(())', ')('], gen: 'rand_str(R, R.randint(1, 14), "()")' }),
  prog({ en: '**OPPE-style: tray machine.** A machine handles numbered trays with commands, one per line, until `END`: `PUSH x`, `POP`, `DUP` (push a copy of the top), `SWAP` (exchange the top two), `ADD` and `MUL` (replace the top two by their sum / product), `SHOW` (print the stack from bottom to top, space-separated, or `EMPTY`). If a command doesn\'t find enough trays, print `ERROR` and leave the stack unchanged.', hi: '**OPPE-style: tray machine.** Machine numbered trays ko commands se sambhaalti hai, har line ek, `END` tak: `PUSH x`, `POP`, `DUP` (top ki copy push), `SWAP` (upar ke do badlo), `ADD` aur `MUL` (upar ke do ko jod / guna se badlo), `SHOW` (stack bottom se top, space se alag, ya `EMPTY`). Command ko kaafi trays na milen to `ERROR` print karo aur stack waisa hi rahe.',
    sol: c`stack = []
needs = {"PUSH": 0, "SHOW": 0, "POP": 1, "DUP": 1, "SWAP": 2, "ADD": 2, "MUL": 2}
while True:
    cmd = input().split()
    if cmd[0] == "END":
        break
    if len(stack) < needs[cmd[0]]:
        print("ERROR")
    elif cmd[0] == "PUSH":
        stack.append(int(cmd[1]))
    elif cmd[0] == "POP":
        stack.pop()
    elif cmd[0] == "DUP":
        stack.append(stack[-1])
    elif cmd[0] == "SWAP":
        stack[-1], stack[-2] = stack[-2], stack[-1]
    elif cmd[0] == "SHOW":
        print(*stack) if stack else print("EMPTY")
    else:
        b, a = stack.pop(), stack.pop()
        stack.append(a + b if cmd[0] == "ADD" else a * b)`, inputs: ['PUSH 3\nDUP\nMUL\nPUSH 4\nSWAP\nSHOW\nADD\nSHOW\nADD\nPOP\nSHOW\nEND'], gen: '"\\n".join(R.choice(["PUSH " + str(R.randint(1, 9)), "PUSH " + str(R.randint(1, 9)), "POP", "DUP", "SWAP", "ADD", "MUL", "SHOW"]) for _ in range(R.randint(1, 14))) + "\\nSHOW\\nEND"' }),
);
