// DSA › Stacks › 3. Monotonic stacks: next greater element, histograms, contributions. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

export default lesson('monotonic-stack', 'Monotonic stacks: the next bigger thing', 'Monotonic stacks: agli badi cheez',
  p(`People stand in a line, all looking to the right. Whom does each one see first above everybody shorter? The first **taller** person to the right. Checking everyone for everyone is O(n²). There's a much better way.

Walk along the line and keep a stack of people who are **still waiting** for a taller person. When a new person arrives:
1. everyone at the top of the stack who is shorter has found the answer: it's the new person. Pop them.
2. the new person starts waiting too. Push.

What remains on the stack is always sorted: tallest at the bottom, shortest on top. That's why it is called a **monotonic stack**. Every person is pushed once and popped at most once, so the whole job is **O(n)**, even though there is a loop inside a loop.

**Four questions, one tool.** Choose the comparison:

| You want for each item… | Walk | Pop while the top is… |
|---|---|---|
| next greater (to the right) | left → right | smaller than the new item |
| next smaller (to the right) | left → right | bigger than the new item |
| previous greater (to the left) | left → right | smaller or equal; then the top is the answer |
| previous smaller (to the left) | left → right | bigger or equal; then the top is the answer |

We usually push **indexes** instead of values, because from an index we get both the value and the distance.`,
    `Log line mein khade hain, sab right ki taraf dekh rahe hain. Har ek ko chhote logon ke upar sabse pehle kaun dikhta hai? Right mein pehla **lamba** vyakti. Har ek ke liye sabko dekhna O(n²) hai. Isse kaafi behtar tareeka hai.

Line par chalo aur un logon ka stack rakho jo **abhi bhi intezaar** mein hain kisi lambe ke. Naya vyakti aane par:
1. stack ke top par jo bhi usse chhota hai use jawab mil gaya: naya vyakti. Unhe pop karo.
2. naya vyakti bhi intezaar shuru karta hai. Push.

Stack par jo bachta hai wo hamesha sorted rehta hai: sabse lamba neeche, sabse chhota upar. Isiliye ise **monotonic stack** kehte hain. Har vyakti ek baar push aur zyada se zyada ek baar pop hota hai, isliye poora kaam **O(n)** hai, bhale loop ke andar loop dikhe.

**Chaar sawaal, ek tool.** Comparison chuno:

| Har item ke liye chahiye… | Chalo | Tab tak pop karo jab top… |
|---|---|---|
| agla bada (right mein) | left → right | naye item se chhota ho |
| agla chhota (right mein) | left → right | naye item se bada ho |
| pichhla bada (left mein) | left → right | chhota ya barabar ho; phir top jawab hai |
| pichhla chhota (left mein) | left → right | bada ya barabar ho; phir top jawab hai |

Hum aksar values ki jagah **indexes** push karte hain, kyunki index se value aur doori dono milti hain.`),

  h('Next greater element', 'Agla bada element'),
  ex('Watch the waiting stack', 'Intezaar wala stack dekho', c`def next_greater(a):
    answer = [None] * len(a)
    waiting = []                                  # indexes that have not met a bigger value yet
    for i, x in enumerate(a):
        while waiting and a[waiting[-1]] < x:
            answer[waiting.pop()] = x             # x is the first bigger value for that index
        waiting.append(i)
        print(f"after {x}: waiting values", [a[j] for j in waiting])
    return answer                                 # whoever still waits has no bigger value

print(next_greater([2, 1, 5, 3, 4]))`,
    `- 2 and 1 wait. Then 5 arrives and solves both: they are popped with the answer 5.
- 3 waits above 5, and 4 solves 3. At the end 5 and 4 are still waiting: nothing bigger comes after them.
- Look at the printed stacks: the values always go down from bottom to top.
- Cost: 5 pushes and 3 pops in total. The inner \`while\` can't run more often than there were pushes.`,
    `- 2 aur 1 intezaar karte hain. Phir 5 aata hai aur dono ko jawab deta hai: wo 5 jawab ke saath pop hote hain.
- 3, 5 ke upar intezaar karta hai, aur 4 use jawab deta hai. Ant mein 5 aur 4 intezaar mein: unke baad kuch bada nahi.
- Print hue stacks dekho: values neeche se upar hamesha ghatti hain.
- Keemat: kul 5 push aur 3 pop. Andar ka \`while\` utni baar se zyada nahi chal sakta jitne push hue.`),

  h('The largest rectangle in a histogram', 'Histogram mein sabse bada rectangle'),
  p(`Bars of width 1 stand side by side. The largest rectangle has some bar as its **lowest** one. For bar i, the rectangle can stretch left and right until it meets a **smaller** bar. So we need, for each bar, the previous smaller and the next smaller one. A stack with increasing heights gives both at the same moment: when bar i is popped by a smaller bar at position r, then r is the next smaller, and the new top of the stack is the previous smaller.`,
    `Width 1 ke bars saath-saath khade hain. Sabse bade rectangle ka koi ek bar **sabse chhota** hota hai. Bar i ke liye rectangle left aur right tab tak failta hai jab tak **chhota** bar na mile. Yaani har bar ke liye pichhla chhota aur agla chhota chahiye. Badhti heights wala stack dono ek hi pal mein deta hai: jab bar i ko position r ka chhota bar pop karta hai, to r agla chhota hai, aur stack ka naya top pichhla chhota.`),
  ex('One pass, one stack', 'Ek pass, ek stack', c`def largest_rectangle(heights):
    best, stack = 0, []                     # indexes with increasing heights
    for r, h in enumerate(heights + [0]):   # the 0 at the end empties the stack
        while stack and heights[stack[-1]] >= h:
            height = heights[stack.pop()]
            left = stack[-1] if stack else -1       # the previous smaller bar
            width = r - left - 1
            best = max(best, height * width)
        stack.append(r)
    return best

print(largest_rectangle([2, 1, 5, 6, 2, 3]))`,
    `- When 2 (index 4) arrives, bar 6 is popped: it lies between index 2 and 4, width 1, area 6. Then bar 5: between index 1 and 4, width 2, area **10**.
- The extra bar of height 0 makes sure that every bar is popped once, so every bar is tested as the lowest one.
- If the bars are equal, the first popped one gives too small a width, but the last one of the group gives the right width. The maximum is still correct.`,
    `- Jab 2 (index 4) aata hai, bar 6 pop hota hai: wo index 2 aur 4 ke beech hai, width 1, area 6. Phir bar 5: index 1 aur 4 ke beech, width 2, area **10**.
- Height 0 ka extra bar pakka karta hai ki har bar ek baar pop ho, isliye har bar sabse chhote ki tarah test hota hai.
- Bars barabar hon to pehle pop hone wala kam width deta hai, par group ka aakhri sahi width deta hai. Maximum phir bhi sahi hai.`),

  h('Counting contributions', 'Contribution ginna'),
  p(`"Sum of the minimum of **every** subarray" sounds like O(n²) work, because there are n(n + 1)/2 subarrays. Turn the question around: for each item, in **how many** subarrays is it the minimum? If the previous smaller item is L steps away and the next smaller item R steps away, the answer is L · R (choose the left end in L ways and the right end in R ways). Add item · L · R for all items: O(n).

With equal items, count each subarray only once: use "smaller" on one side and "smaller **or equal**" on the other.`,
    `"**Har** subarray ke minimum ka jod" O(n²) kaam lagta hai, kyunki n(n + 1)/2 subarrays hain. Sawaal palto: har item **kitne** subarrays mein minimum hai? Agar pichhla chhota item L kadam door aur agla chhota R kadam door hai, to jawab L · R (left sira L tareekon se, right sira R tareekon se). Saare items ka item · L · R jodo: O(n).

Barabar items hon to har subarray ek hi baar gino: ek taraf "chhota" aur doosri taraf "chhota **ya barabar**" use karo.`),
  tip(`Words that point to a monotonic stack: "next / previous greater or smaller", "how far can I see", "until a taller one comes", "remove digits to make it smallest", "largest rectangle", "minimum of every subarray".`,
    `Monotonic stack ki taraf ishaara karte shabd: "agla / pichhla bada ya chhota", "kitni door tak dikhta hai", "jab tak lamba na aaye", "digits hatakar sabse chhota banao", "sabse bada rectangle", "har subarray ka minimum".`),
  warn(`Decide early what happens with **equal** values: pop on \`<\` or on \`<=\`? Test your code on a list like [2, 2, 2]: that's where most mistakes hide.`,
    `Pehle hi tay karo ki **barabar** values par kya hoga: \`<\` par pop ya \`<=\` par? Code ko [2, 2, 2] jaisi list par test karo: zyaadatar galtiyan wahin chhupi hoti hain.`),

  quiz(
    mcq('The next-greater code has a while loop inside a for loop. Why is it O(n)?', 'Next-greater code mein for ke andar while loop hai. Phir O(n) kyun?', [['Each index is pushed once and popped at most once', 'Har index ek baar push aur zyada se zyada ek baar pop hota hai'], ['The while loop runs at most twice', 'while loop zyada se zyada do baar chalta hai'], ['The list is sorted', 'List sorted hai']], 0, 'Total pops ≤ total pushes = n.', 'Kul pops ≤ kul pushes = n.'),
    mcq('For next **greater** elements the stack, from bottom to top, is…', 'Agle **bade** elements ke liye stack neeche se upar…', [['decreasing (equal values allowed)', 'ghatta hua (barabar values allowed)'], ['increasing', 'badhta hua'], ['in random order', 'random kram mein']], 0, 'A bigger newcomer removes all smaller ones above.', 'Bada naya item upar ke saare chhote hata deta hai.'),
    out('a, s, r = [3, 1, 4, 2], [], []\nfor i, x in enumerate(a):\n    while s and a[s[-1]] < x:\n        r.append((a[s.pop()], x))\n    s.append(i)\nprint(r)', '[(1, 4), (3, 4)]', '4 is the next greater value of 1 and of 3.', '4, 1 aur 3 dono ka agla bada hai.'),
    mcq('An item has its previous smaller item 3 steps to the left and its next smaller item 2 steps to the right. In how many subarrays is it the minimum?', 'Kisi item ka pichhla chhota 3 kadam left aur agla chhota 2 kadam right hai. Kitne subarrays mein wo minimum hai?', ['6', '5', '3', '2'], 0, '3 choices for the left end times 2 for the right end.', 'Left sire ke 3 guna right sire ke 2.'),
    mcq('You remove k digits to get the smallest number. Which digit should go first?', 'Sabse chhota number paane ke liye k digits hatane hain. Pehle kaunsa digit jaaye?', [['The first digit that is bigger than the one after it', 'Pehla digit jo apne agle se bada ho'], ['The biggest digit', 'Sabse bada digit'], ['The last digit', 'Aakhri digit']], 0, 'Making an early place smaller matters more than anything later.', 'Aage ki jagah chhoti karna baad ki kisi bhi jagah se zyada maayne rakhta hai.'),
  ),

  h('Practice: next and previous', 'Practice: agla aur pichhla'),
  fn({ en: 'Return a list with, for each item, the **previous smaller** value (the nearest strictly smaller one to the left) or −1. One pass.', hi: 'Har item ke liye **pichhli chhoti** value (left mein sabse paas ki strictly chhoti) ya −1 ki list return karo. Ek pass.', sig: 'previous_smaller(nums)', one: true, big: '[R.randint(0, 10**9) for _ in range(200000)]', limit: 2,
    sol: c`def previous_smaller(nums):
    out, stack = [], []                # stack values increase from bottom to top
    for x in nums:
        while stack and stack[-1] >= x:
            stack.pop()                # x is smaller and nearer: this one is useless now
        out.append(stack[-1] if stack else -1)
        stack.append(x)
    return out`, ref: c`def previous_smaller(nums):
    return [next((nums[j] for j in range(i - 1, -1, -1) if nums[j] < x), -1) for i, x in enumerate(nums)]`, gen: 'rand_list(R, lo=0, hi=9)', ex: ['previous_smaller([4, 2, 5, 3, 3]) == [-1, -1, 2, 2, 2]'] }),
  fn({ en: 'Item i gets a discount equal to the price of the first later item j with prices[j] ≤ prices[i] (no discount if there is none). Return the final prices.', hi: 'Item i ko pehle baad wale item j ki price jitna discount milta hai jiske liye prices[j] ≤ prices[i] (na ho to discount nahi). Final prices return karo.', sig: 'final_prices(prices)', one: true,
    sol: c`def final_prices(prices):
    out, stack = prices[:], []
    for i, x in enumerate(prices):
        while stack and prices[stack[-1]] >= x:
            out[stack.pop()] -= x
        stack.append(i)
    return out`, ref: c`def final_prices(prices):
    return [x - next((y for y in prices[i + 1:] if y <= x), 0) for i, x in enumerate(prices)]`, gen: 'rand_list(R, R.randint(1, 10), lo=1, hi=9)', ex: ['final_prices([8, 6, 4, 5, 2, 3, 9, 2]) == [2, 2, 2, 3, 0, 1, 7, 2]', 'final_prices([7, 8, 1, 3]) == [6, 7, 1, 3]'] }),
  fn({ en: '`nums1` is a subset of `nums2` (all values different). For each value of nums1 return the next greater value to its right **in nums2**, or −1.', hi: '`nums1`, `nums2` ka subset hai (saari values alag). nums1 ki har value ke liye **nums2 mein** uske right ki agli badi value, ya −1.', sig: 'next_greater_in(nums1, nums2)',
    sol: c`def next_greater_in(nums1, nums2):
    greater, stack = {}, []
    for x in nums2:
        while stack and stack[-1] < x:
            greater[stack.pop()] = x
        stack.append(x)
    return [greater.get(x, -1) for x in nums1]`, gen: '(lambda a: (R.sample(a, R.randint(0, len(a))), a))(R.sample(range(20), R.randint(1, 8)))', ex: ['next_greater_in([15, 5, 0, 13], [13, 15, 5, 0]) == [-1, -1, -1, 15]', 'next_greater_in([16, 15], [16, 15]) == [-1, -1]'] }),
  fn({ en: 'The list is **circular**: after the last item comes the first. Return the next greater value for each item, or −1. Walk around twice.', hi: 'List **circular** hai: aakhri item ke baad pehla. Har item ki agli badi value, ya −1. Do chakkar lagao.', sig: 'next_greater_circular(nums)', one: true,
    sol: c`def next_greater_circular(nums):
    n = len(nums)
    out, stack = [-1] * n, []
    for i in range(2 * n):
        x = nums[i % n]
        while stack and nums[stack[-1]] < x:
            out[stack.pop()] = x
        if i < n:                      # push every index only once
            stack.append(i)
    return out`, ref: c`def next_greater_circular(nums):
    n = len(nums)
    return [next((nums[(i + d) % n] for d in range(1, n) if nums[(i + d) % n] > nums[i]), -1) for i in range(n)]`, gen: 'rand_list(R, R.randint(1, 9), lo=0, hi=6)', ex: ['next_greater_circular([0, 1, 5, 6, 6, 0, 6]) == [1, 5, 6, -1, -1, 6, -1]', 'next_greater_circular([4, 4, 1, 1]) == [-1, -1, 4, 4]'] }),
  fn({ en: 'For every day return how many days you have to wait for a warmer temperature (0 if it never comes).', hi: 'Har din ke liye kitne din intezaar karna padega jab tak zyada garam din aaye (na aaye to 0).', sig: 'daily_temperatures(temps)', one: true, big: '[R.randint(30, 100) for _ in range(200000)]', limit: 2,
    sol: c`def daily_temperatures(temps):
    wait, stack = [0] * len(temps), []
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            wait[j] = i - j             # indexes give the distance
        stack.append(i)
    return wait`, ref: c`def daily_temperatures(temps):
    return [next((j - i for j in range(i + 1, len(temps)) if temps[j] > t), 0) for i, t in enumerate(temps)]`, gen: 'rand_list(R, R.randint(1, 10), lo=30, hi=36)', ex: ['daily_temperatures([36, 34, 30, 32, 36, 30, 36]) == [0, 3, 1, 1, 0, 1, 0]', 'daily_temperatures([30, 33, 31, 32]) == [1, 0, 1, 0]'] }),
  cls({ name: 'StockSpanner', en: 'Prices come one per day. `next(price)` returns the **span**: how many days in a row, ending today, the price was ≤ today\'s price. Store pairs (price, span) so that popped days are counted at once. Amortised O(1).', hi: 'Prices roz ek aati hain. `next(price)` **span** return karta hai: aaj par khatam hone wale kitne lagaatar dinon mein price aaj ki price se ≤ thi. (price, span) jodiyan rakho taaki pop hue din ek saath gine jaayen. Amortised O(1).',
    starter: c`class StockSpanner:
    def __init__(self):
        pass

    def next(self, price):
        pass
`,
    sol: c`class StockSpanner:
    def __init__(self):
        self.stack = []                      # (price, span), prices decreasing

    def next(self, price):
        span = 1
        while self.stack and self.stack[-1][0] <= price:
            span += self.stack.pop()[1]      # swallow all days that pair stands for
        self.stack.append((price, span))
        return span`,
    ref: c`class StockSpanner:
    def __init__(self):
        self.p = []

    def next(self, price):
        self.p.append(price)
        n = 0
        while n < len(self.p) and self.p[-1 - n] <= price:
            n += 1
        return n`,
    ops: '[[(), (\'next\', 2), (\'next\', 3), (\'next\', 8), (\'next\', 6), (\'next\', 5), (\'next\', 5), (\'next\', 3)]]',
    gen: '[()] + [("next", R.randint(1, 9)) for _ in range(R.randint(1, 15))]' }),
  fn({ en: 'The ocean is to the right of the last building. A building has a view if all buildings to its right are **smaller**. Return the indexes of buildings with a view, in increasing order.', hi: 'Samundar aakhri building ke right mein hai. Building ko nazaara tab dikhta hai jab uske right ki saari buildings **chhoti** hon. Nazaare wali buildings ke indexes badhte kram mein return karo.', sig: 'ocean_view(heights)', one: true,
    sol: c`def ocean_view(heights):
    stack = []
    for i, x in enumerate(heights):
        while stack and heights[stack[-1]] <= x:
            stack.pop()                 # x blocks their view
        stack.append(i)
    return stack                        # whoever survives sees the ocean`, ref: c`def ocean_view(heights):
    return [i for i in range(len(heights)) if all(heights[j] < heights[i] for j in range(i + 1, len(heights)))]`, gen: 'rand_list(R, R.randint(1, 9), lo=1, hi=7)', ex: ['ocean_view([1, 6, 5, 7, 1, 1, 6, 4, 2]) == [3, 6, 7, 8]', 'ocean_view([2, 3, 1, 5, 2, 1]) == [3, 4, 5]'] }),
  fn({ en: 'All heights are different. Person i sees person j to the right if everyone between them is shorter than **both**. Return how many people each one can see to the right.', hi: 'Saari heights alag hain. Vyakti i, right ke vyakti j ko dekh sakta hai agar beech ke sab **dono** se chhote hon. Har ek right mein kitne logon ko dekh sakta hai, return karo.', sig: 'can_see(heights)', one: true,
    sol: c`def can_see(heights):
    out, stack = [0] * len(heights), []       # walk from right to left
    for i in range(len(heights) - 1, -1, -1):
        while stack and stack[-1] < heights[i]:
            stack.pop()
            out[i] += 1                       # seen, and hidden from everyone further left
        if stack:
            out[i] += 1                       # the first taller person is visible too
        stack.append(heights[i])
    return out`, ref: c`def can_see(heights):
    n = len(heights)
    return [sum(max(heights[i + 1:j], default=0) < min(heights[i], heights[j]) for j in range(i + 1, n)) for i in range(n)]`, gen: 'R.sample(range(1, 30), R.randint(1, 9))', ex: ['can_see([15, 3, 9, 27, 5, 25, 21]) == [3, 1, 1, 2, 1, 1, 0]', 'can_see([3, 8, 22, 20]) == [1, 1, 1, 0]'] }),
  fn({ en: 'For every item return the **second** greater value to its right: the next value greater than the item that comes after its first greater one (−1 if there is none). Use two stacks: items waiting for their first, and items waiting for their second greater value.', hi: 'Har item ke liye right mein **doosri** badi value: pehli badi value ke baad aane wali agli value jo item se badi ho (na ho to −1). Do stacks use karo: pehli badi value ka intezaar karte items, aur doosri ka.', sig: 'second_greater(nums)', one: true,
    sol: c`def second_greater(nums):
    out = [-1] * len(nums)
    first, second = [], []
    for i, x in enumerate(nums):
        while second and nums[second[-1]] < x:
            out[second.pop()] = x
        moved = []
        while first and nums[first[-1]] < x:
            moved.append(first.pop())
        second.extend(reversed(moved))      # keep the order: values still decrease upwards
        first.append(i)
    return out`, ref: c`def second_greater(nums):
    out = []
    for i, x in enumerate(nums):
        big = [y for y in nums[i + 1:] if y > x]
        out.append(big[1] if len(big) > 1 else -1)
    return out`, gen: 'rand_list(R, R.randint(1, 10), lo=0, hi=9)', n: 40, ex: ['second_greater([7, 3, 9, 0, 1, 3, 7]) == [-1, 7, -1, 3, 7, -1, -1]', 'second_greater([0, 2, 5, 9]) == [5, 9, -1, -1]'] }),
  fn({ en: 'In one step, remove **all** items that are smaller than the item directly before them (all at the same time). Return the number of steps until nothing changes. For each item compute the step in which it disappears: one more than the largest such step among the items it has to wait for.', hi: 'Ek step mein wo **saare** items hatao jo apne theek pehle wale item se chhote hain (sab ek saath). Kuch na badle tab tak kitne steps, return karo. Har item ke liye nikaalo wo kis step mein gayab hota hai: jin items ka use intezaar karna hai unke sabse bade step se ek zyada.', sig: 'total_steps(nums)', one: true,
    sol: c`def total_steps(nums):
    stack, best = [], 0                  # (value, step in which it disappears; 0 = never)
    for x in nums:
        step = 0
        while stack and stack[-1][0] <= x:
            step = max(step, stack.pop()[1])
        step = step + 1 if stack else 0  # a bigger item is on the left: it will be removed
        best = max(best, step)
        stack.append((x, step))
    return best`, ref: c`def total_steps(nums):
    steps = 0
    while True:
        keep = [x for i, x in enumerate(nums) if i == 0 or nums[i - 1] <= x]
        if len(keep) == len(nums):
            return steps
        nums, steps = keep, steps + 1`, gen: 'rand_list(R, R.randint(1, 12), lo=1, hi=9)', n: 40, ex: ['total_steps([2, 1, 1, 2, 9, 9, 1, 5, 2, 9, 2, 7]) == 2', 'total_steps([8, 9, 6, 2, 2, 6, 9, 6]) == 3'] }),

  h('Practice: rectangles', 'Practice: rectangles'),
  fn({ en: 'Return the area of the largest rectangle that fits under the bars (each of width 1). O(n).', hi: 'Bars (har ek ki width 1) ke andar fit hone wale sabse bade rectangle ka area return karo. O(n).', sig: 'largest_rectangle_area(heights)', one: true, big: 'list(range(1, 100001)) + list(range(100000, 0, -1))', limit: 2,
    sol: c`def largest_rectangle_area(heights):
    best, stack = 0, []
    for r, h in enumerate(heights + [0]):
        while stack and heights[stack[-1]] >= h:
            height = heights[stack.pop()]
            left = stack[-1] if stack else -1
            best = max(best, height * (r - left - 1))
        stack.append(r)
    return best`, ref: c`def largest_rectangle_area(heights):
    n = len(heights)
    return max((min(heights[i:j]) * (j - i) for i in range(n) for j in range(i + 1, n + 1)), default=0)`, gen: 'rand_list(R, R.randint(1, 9), lo=0, hi=8)', ex: ['largest_rectangle_area([3, 6, 1, 1, 0, 5, 6, 0, 2]) == 10', 'largest_rectangle_area([5, 3, 1, 1, 2, 5, 7, 8]) == 15'] }),
  fn({ en: 'A grid holds the characters `"0"` and `"1"`. Return the area of the largest rectangle containing only ones. For every row build the histogram "how many ones in a row upwards" and use the previous problem: O(rows · columns).', hi: 'Grid mein characters `"0"` aur `"1"` hain. Sirf ones wale sabse bade rectangle ka area return karo. Har row ke liye histogram "upar ki taraf lagaatar kitne ones" banao aur pichhli problem use karo: O(rows · columns).', sig: 'maximal_rectangle(grid)', one: true,
    sol: c`def maximal_rectangle(grid):
    def largest(h):
        best, stack = 0, []
        for r, x in enumerate(h + [0]):
            while stack and h[stack[-1]] >= x:
                height = h[stack.pop()]
                best = max(best, height * (r - (stack[-1] if stack else -1) - 1))
            stack.append(r)
        return best

    up, best = [0] * len(grid[0]), 0
    for row in grid:
        up = [u + 1 if ch == "1" else 0 for u, ch in zip(up, row)]
        best = max(best, largest(up))
    return best`, ref: c`def maximal_rectangle(grid):
    m, n, best = len(grid), len(grid[0]), 0
    for r1 in range(m):
        for r2 in range(r1, m):
            for c1 in range(n):
                for c2 in range(c1, n):
                    if all(grid[r][k] == "1" for r in range(r1, r2 + 1) for k in range(c1, c2 + 1)):
                        best = max(best, (r2 - r1 + 1) * (c2 - c1 + 1))
    return best`, gen: '(lambda m, n: [[R.choice("0111") for _ in range(n)] for _ in range(m)])(R.randint(1, 4), R.randint(1, 5))', ex: ['maximal_rectangle([[\'0\', \'1\', \'1\', \'1\'], [\'0\', \'0\', \'1\', \'0\']]) == 3', 'maximal_rectangle([[\'0\', \'1\'], [\'1\', \'1\']]) == 2'] }),
  fn({ en: 'Return how many rectangles of a 0/1 grid contain only ones. For each cell as bottom-right corner, the count is the sum of the minimum heights of the bars ending there; keep it with a stack.', hi: '0/1 grid ke kitne rectangles mein sirf ones hain, return karo. Har cell ko bottom-right kona maano: ginti wahan khatam hone wale bars ki minimum heights ka jod hai; use stack se rakho.', sig: 'num_submat(mat)', one: true,
    sol: c`def num_submat(mat):
    n = len(mat[0])
    up, total = [0] * n, 0
    for row in mat:
        up = [u + 1 if x else 0 for u, x in zip(up, row)]
        stack, ending = [], 0             # stack of (height, how many columns it covers)
        for x in up:
            width = 1
            while stack and stack[-1][0] >= x:
                height, w = stack.pop()
                ending -= height * w      # these columns are limited by x now
                width += w
            stack.append((x, width))
            ending += x * width
            total += ending
    return total`, ref: c`def num_submat(mat):
    m, n = len(mat), len(mat[0])
    return sum(all(mat[r][k] for r in range(r1, r2 + 1) for k in range(c1, c2 + 1))
               for r1 in range(m) for r2 in range(r1, m) for c1 in range(n) for c2 in range(c1, n))`, gen: '(lambda m, n: [[R.choice([0, 1, 1]) for _ in range(n)] for _ in range(m)])(R.randint(1, 4), R.randint(1, 4))', ex: ['num_submat([[0, 1, 1], [1, 0, 1], [0, 1, 0], [1, 1, 0]]) == 11', 'num_submat([[1, 1], [1, 1], [1, 0]]) == 12'] }),
  fn({ en: 'The score of a subarray is its minimum times its length. Return the best score among the subarrays that contain index k.', hi: 'Subarray ka score = uska minimum guna uski length. Index k wale subarrays mein sabse accha score return karo.', sig: 'maximum_score(nums, k)',
    sol: c`def maximum_score(nums, k):
    best, stack = 0, []
    for r, x in enumerate(nums + [0]):
        while stack and nums[stack[-1]] >= x:
            height = nums[stack.pop()]
            left = stack[-1] if stack else -1
            if left < k < r:                    # the rectangle covers index k
                best = max(best, height * (r - left - 1))
        stack.append(r)
    return best`, ref: c`def maximum_score(nums, k):
    return max(min(nums[i:j + 1]) * (j - i + 1) for i in range(k + 1) for j in range(k, len(nums)))`, gen: '(lambda a: (a, R.randrange(len(a))))(rand_list(R, R.randint(1, 9), lo=1, hi=9))', ex: ['maximum_score([8, 7, 3, 4, 4, 4, 9, 1, 6], 0) == 21', 'maximum_score([9, 5, 2, 8, 1, 5, 9], 5) == 10'] }),
  fn({ en: 'The min-product of a subarray is its minimum times its **sum** (all numbers are positive). Return the largest one modulo 10⁹ + 7 (compare before taking the remainder). Combine the stack with prefix sums.', hi: 'Subarray ka min-product = uska minimum guna uska **jod** (saare numbers positive). Sabse bada, modulo 10⁹ + 7 return karo (remainder lene se pehle compare karo). Stack ko prefix sums ke saath jodo.', sig: 'max_sum_min_product(nums)', one: true,
    sol: c`def max_sum_min_product(nums):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    best, stack = 0, []
    for r, x in enumerate(nums + [0]):
        while stack and nums[stack[-1]] >= x:
            low = nums[stack.pop()]
            left = stack[-1] + 1 if stack else 0
            best = max(best, low * (prefix[r] - prefix[left]))
        stack.append(r)
    return best % (10 ** 9 + 7)`, ref: c`def max_sum_min_product(nums):
    n = len(nums)
    return max(min(nums[i:j]) * sum(nums[i:j]) for i in range(n) for j in range(i + 1, n + 1)) % (10 ** 9 + 7)`, gen: 'rand_list(R, R.randint(1, 9), lo=1, hi=9)', ex: ['max_sum_min_product([6, 9, 9, 2, 3, 2, 2, 1, 7]) == 162', 'max_sum_min_product([2, 6, 4, 1, 6, 9, 3, 1]) == 90'] }),

  h('Practice: contributions and ranges', 'Practice: contributions aur ranges'),
  fn({ en: 'Return the sum of the minimum of every subarray, modulo 10⁹ + 7, in O(n).', hi: 'Har subarray ke minimum ka jod, modulo 10⁹ + 7, O(n) mein return karo.', sig: 'sum_subarray_mins(arr)', one: true, big: '[R.randint(1, 30000) for _ in range(100000)]', limit: 2,
    sol: c`def sum_subarray_mins(arr):
    total, stack = 0, []
    for r in range(len(arr) + 1):
        while stack and (r == len(arr) or arr[stack[-1]] >= arr[r]):
            mid = stack.pop()
            left = stack[-1] if stack else -1
            total += arr[mid] * (mid - left) * (r - mid)     # L choices times R choices
        stack.append(r)
    return total % (10 ** 9 + 7)`, ref: c`def sum_subarray_mins(arr):
    n = len(arr)
    return sum(min(arr[i:j]) for i in range(n) for j in range(i + 1, n + 1)) % (10 ** 9 + 7)`, gen: 'rand_list(R, R.randint(1, 9), lo=1, hi=5)', ex: ['sum_subarray_mins([4, 4, 5, 5, 1, 2, 5, 5, 3]) == 100', 'sum_subarray_mins([5, 4, 5, 1, 1, 5, 2, 2]) == 65'] }),
  fn({ en: 'The range of a subarray is its maximum minus its minimum. Return the sum of all ranges, in O(n): (sum of all maxima) − (sum of all minima).', hi: 'Subarray ki range = maximum − minimum. Saari ranges ka jod O(n) mein return karo: (saare maxima ka jod) − (saare minima ka jod).', sig: 'subarray_ranges(nums)', one: true,
    sol: c`def subarray_ranges(nums):
    def sum_of_minima(a):
        total, stack = 0, []
        for r in range(len(a) + 1):
            while stack and (r == len(a) or a[stack[-1]] >= a[r]):
                mid = stack.pop()
                left = stack[-1] if stack else -1
                total += a[mid] * (mid - left) * (r - mid)
            stack.append(r)
        return total
    return -sum_of_minima([-x for x in nums]) - sum_of_minima(nums)     # max(a) = -min(-a)`, ref: c`def subarray_ranges(nums):
    n = len(nums)
    return sum(max(nums[i:j]) - min(nums[i:j]) for i in range(n) for j in range(i + 1, n + 1))`, gen: 'rand_list(R, R.randint(1, 9), lo=-5, hi=5)', ex: ['subarray_ranges([-2, 1, -4, -1, -2, 2, -2, -2, -2]) == 156', 'subarray_ranges([-1, 1, 4, 5, -1, 3, 2]) == 102'] }),
  fn({ en: 'Find a length k such that some subarray of length k has **all** its items greater than threshold / k. Return any such k, or −1. (minimum · length > threshold.)', hi: 'Aisi length k dhoondho jisme length k ke kisi subarray ke **saare** items threshold / k se bade hon. Koi bhi aisa k, ya −1 return karo. (minimum · length > threshold.)', sig: 'valid_subarray_size(nums, threshold)', mode: 'lambda g, w, a: g == -1 if w == -1 else isinstance(g, int) and 1 <= g <= len(a[0]) and any(min(a[0][i:i + g]) * g > a[1] for i in range(len(a[0]) - g + 1))',
    sol: c`def valid_subarray_size(nums, threshold):
    stack = []
    for r in range(len(nums) + 1):
        while stack and (r == len(nums) or nums[stack[-1]] >= nums[r]):
            low = nums[stack.pop()]
            width = r - (stack[-1] if stack else -1) - 1
            if low * width > threshold:
                return width
        stack.append(r)
    return -1`, ref: c`def valid_subarray_size(nums, threshold):
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n + 1):
            if min(nums[i:j]) * (j - i) > threshold:
                return j - i
    return -1`, gen: '(rand_list(R, R.randint(1, 8), lo=1, hi=9), R.randint(1, 25))', cases: '[([1, 3, 9, 9, 4, 7, 2, 2], 15), ([5, 9, 7, 6, 4, 1, 6], 13)]' }),
  fn({ en: 'Return the largest j − i with i < j and nums[i] ≤ nums[j] (0 if there is none). Put the indexes of new strict minima on a stack, then walk j from the right and pop while the condition holds.', hi: 'Sabse bada j − i return karo jahan i < j aur nums[i] ≤ nums[j] (na ho to 0). Naye strict minima ke indexes stack par rakho, phir j ko right se chalao aur jab tak shart sach ho pop karo.', sig: 'max_width_ramp(nums)', one: true,
    sol: c`def max_width_ramp(nums):
    stack = []
    for i, x in enumerate(nums):
        if not stack or x < nums[stack[-1]]:
            stack.append(i)                 # only these can be the best left end
    best = 0
    for j in range(len(nums) - 1, -1, -1):
        while stack and nums[stack[-1]] <= nums[j]:
            best = max(best, j - stack.pop())   # a smaller j can't do better with this i
    return best`, ref: c`def max_width_ramp(nums):
    n = len(nums)
    return max((j - i for i in range(n) for j in range(i + 1, n) if nums[i] <= nums[j]), default=0)`, gen: 'rand_list(R, R.randint(1, 10), lo=0, hi=9)', ex: ['max_width_ramp([6, 6, 3, 1, 5, 3, 2, 7, 0, 1]) == 7', 'max_width_ramp([3, 2, 4, 0, 6, 5, 1, 2]) == 6'] }),
  fn({ en: 'Is there a "132 pattern": positions i < j < k with nums[i] < nums[k] < nums[j]? Walk from the right; keep the best possible "2" (the largest value that has a bigger one to its left) and a stack of candidates for "3".', hi: 'Kya "132 pattern" hai: positions i < j < k jahan nums[i] < nums[k] < nums[j]? Right se chalo; sabse accha sambhav "2" (sabse badi value jiske left mein usse badi ho) aur "3" ke candidates ka stack rakho.', sig: 'find_132(nums)', one: true,
    sol: c`def find_132(nums):
    two, stack = float("-inf"), []
    for x in reversed(nums):
        if x < two:
            return True                  # x is the "1"
        while stack and stack[-1] < x:
            two = stack.pop()            # x is a "3" for this value
        stack.append(x)
    return False`, ref: c`def find_132(nums):
    n = len(nums)
    return any(nums[i] < nums[k] < nums[j] for i in range(n) for j in range(i + 1, n) for k in range(j + 1, n))`, gen: 'rand_list(R, R.randint(1, 8), lo=0, hi=9)', n: 40, ex: ['find_132([8, 8, 7, 1, 1, 3, 0, 4]) is False', 'find_132([3, 0, 1, 5, 8, 7, 4]) is True'] }),
  fn({ en: 'Return the length of the shortest subarray which, when sorted, makes the whole list sorted (0 if it already is). A stack finds the leftmost item that must move; a second pass finds the rightmost.', hi: 'Sabse chhote subarray ki length jise sort karne se poori list sorted ho jaaye (pehle se sorted ho to 0). Stack sabse left wala item dhoondhta hai jise hilna hai; doosra pass sabse right wala.', sig: 'find_unsorted(nums)', one: true, forbid: ['sorted', 'sort'],
    sol: c`def find_unsorted(nums):
    left, stack = len(nums), []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] > x:
            left = min(left, stack.pop())     # x must move in front of this item
        stack.append(i)
    right, stack = -1, []
    for i in range(len(nums) - 1, -1, -1):
        while stack and nums[stack[-1]] < nums[i]:
            right = max(right, stack.pop())
        stack.append(i)
    return right - left + 1 if right > left else 0`, ref: c`def find_unsorted(nums):
    s = sorted(nums)
    bad = [i for i in range(len(nums)) if nums[i] != s[i]]
    return bad[-1] - bad[0] + 1 if bad else 0`, gen: 'rand_list(R, R.randint(1, 9), lo=0, hi=9)', ex: ['find_unsorted([0, 7, 6, 1, 8, 6, 6, 5, 9]) == 7', 'find_unsorted([1, 3, 6, 6, 4, 0, 1, 1]) == 8'] }),
  fn({ en: 'Cut the list into as many pieces as possible so that sorting each piece separately sorts the whole list. Return that number. Stack idea: keep the maximum of each piece; a smaller newcomer joins pieces together.', hi: 'List ko jitne ho sake utne tukdon mein kaato taaki har tukda alag sort karne se poori list sorted ho jaaye. Wo ginti return karo. Stack idea: har tukde ka maximum rakho; chhota naya item tukdon ko jod deta hai.', sig: 'max_chunks(arr)', one: true,
    sol: c`def max_chunks(arr):
    stack = []                        # the maximum of every piece so far
    for x in arr:
        top = x
        while stack and stack[-1] > x:
            top = max(top, stack.pop())     # these pieces must become one
        stack.append(top)
    return len(stack)`, ref: c`def max_chunks(arr):
    n, s, count, start = len(arr), sorted(arr), 0, 0
    for i in range(1, n + 1):
        if sorted(arr[start:i]) == s[start:i]:
            count, start = count + 1, i
    return count`, gen: 'rand_list(R, R.randint(1, 10), lo=0, hi=9)', ex: ['max_chunks([5, 2, 0, 8, 7, 0, 4, 0, 1, 3]) == 1', 'max_chunks([6, 3, 2, 6, 3, 4, 0, 7]) == 2'] }),

  h('Practice: smallest and largest results', 'Practice: sabse chhote aur bade results'),
  fn({ en: 'Remove k digits from the number string so that the result is as small as possible. Return it without leading zeros (`"0"` if nothing is left).', hi: 'Number string se k digits hatao taaki result jitna ho sake chhota ho. Aage zeros ke bina return karo (kuch na bache to `"0"`).', sig: 'remove_k_digits(num, k)',
    sol: c`def remove_k_digits(num, k):
    stack = []
    for d in num:
        while k and stack and stack[-1] > d:
            stack.pop()                    # a smaller digit moves to an earlier place
            k -= 1
        stack.append(d)
    if k:
        stack = stack[:-k]                 # digits increase: drop the last ones
    return "".join(stack).lstrip("0") or "0"`, ref: c`from itertools import combinations

def remove_k_digits(num, k):
    n = len(num)
    return str(min(int("".join(num[i] for i in keep) or "0") for keep in combinations(range(n), n - k)))`, gen: '(lambda s: (s, R.randint(0, len(s))))(str(R.randint(1, 10**R.randint(1, 8))))', ex: ['remove_k_digits(\'36784084\', 0) == \'36784084\'', 'remove_k_digits(\'19614183\', 0) == \'19614183\''] }),
  fn({ en: 'Return the lexicographically smallest subsequence of length k (order kept).', hi: 'Length k ki lexicographically sabse chhoti subsequence (kram wahi) return karo.', sig: 'most_competitive(nums, k)',
    sol: c`def most_competitive(nums, k):
    stack = []
    for i, x in enumerate(nums):
        # pop only if enough items are left to fill k places again
        while stack and stack[-1] > x and len(stack) - 1 + len(nums) - i >= k:
            stack.pop()
        if len(stack) < k:
            stack.append(x)
    return stack`, ref: c`from itertools import combinations

def most_competitive(nums, k):
    return list(min(combinations(nums, k)))`, gen: '(lambda a: (a, R.randint(1, len(a))))(rand_list(R, R.randint(1, 9), lo=0, hi=9))', ex: ['most_competitive([9, 2, 0, 9, 1, 8, 1], 7) == [9, 2, 0, 9, 1, 8, 1]', 'most_competitive([2, 1, 0, 9], 4) == [2, 1, 0, 9]'] }),
  fn({ en: 'Remove repeated letters so that every letter appears exactly once and the result is the lexicographically smallest possible. A bigger letter may be popped only if it appears again later.', hi: 'Dohraaye letters hatao taaki har letter bilkul ek baar aaye aur result lexicographically sabse chhota ho. Bada letter tabhi pop ho sakta hai jab wo aage phir aaye.', sig: 'remove_duplicate_letters(s)', one: true,
    sol: c`def remove_duplicate_letters(s):
    last = {ch: i for i, ch in enumerate(s)}
    stack = []
    for i, ch in enumerate(s):
        if ch in stack:
            continue
        while stack and stack[-1] > ch and last[stack[-1]] > i:
            stack.pop()
        stack.append(ch)
    return "".join(stack)`, ref: c`from itertools import permutations

def remove_duplicate_letters(s):
    def inside(t):
        it = iter(s)
        return all(ch in it for ch in t)
    return next(("".join(p) for p in permutations(sorted(set(s))) if inside(p)), "")`, gen: 'rand_str(R, R.randint(1, 10), "abcde")', ex: ['remove_duplicate_letters(\'acddababbe\') == \'acdbe\'', 'remove_duplicate_letters(\'cbaaaacded\') == \'bacde\''] }),
  fn({ en: 'Two digit lists. Choose k digits in total, keeping the order inside each list, and merge them into the largest possible number. Return its digits. Plan: for each split i + (k − i) take the largest subsequence of each list (stack) and merge greedily.', hi: 'Do digit lists. Kul k digits chuno, har list ke andar ka kram rakhte hue, aur unhe sabse bade sambhav number mein merge karo. Digits return karo. Plan: har split i + (k − i) ke liye har list ki sabse badi subsequence (stack) lo aur greedy merge karo.', sig: 'max_number(nums1, nums2, k)',
    sol: c`def max_number(nums1, nums2, k):
    def pick(nums, size):                       # the largest subsequence of this size
        stack, drop = [], len(nums) - size
        for x in nums:
            while drop and stack and stack[-1] < x:
                stack.pop()
                drop -= 1
            stack.append(x)
        return stack[:size]

    def merge(a, b):
        out = []
        while a or b:
            if a > b:                           # compare the whole remaining lists, not one digit
                out.append(a[0])
                a = a[1:]
            else:
                out.append(b[0])
                b = b[1:]
        return out

    return max(merge(pick(nums1, i), pick(nums2, k - i))
               for i in range(max(0, k - len(nums2)), min(k, len(nums1)) + 1))`, ref: c`from itertools import combinations
from functools import lru_cache

def max_number(nums1, nums2, k):
    @lru_cache(None)
    def merge(a, b):
        if not a or not b:
            return a or b
        return max((a[0],) + merge(a[1:], b), (b[0],) + merge(a, b[1:]))
    best = ()
    for i in range(max(0, k - len(nums2)), min(k, len(nums1)) + 1):
        for a in set(combinations(nums1, i)):
            for b in set(combinations(nums2, k - i)):
                best = max(best, merge(a, b))
    return list(best)`, gen: '(lambda a, b: (a, b, R.randint(1, len(a) + len(b))))(rand_list(R, R.randint(1, 4), lo=0, hi=9), rand_list(R, R.randint(1, 4), lo=0, hi=9))', ex: ['max_number([4, 8, 0, 3], [7, 5, 8], 7) == [7, 5, 8, 4, 8, 0, 3]', 'max_number([1], [8, 9, 2], 3) == [9, 2, 1]'] }),
  fn({ en: 'Repeatedly remove one item: choose two neighbours, pay their product, and delete the **smaller** of the two. Return the least total cost until one item is left. Best plan: remove each small item together with its smaller bigger-neighbour (a decreasing stack).', hi: 'Baar-baar ek item hatao: do padosi chuno, unka product do, aur dono mein se **chhota** hatao. Ek item bachne tak ki kam se kam kul keemat return karo. Sabse accha plan: har chhote item ko uske chhote wale bade-padosi ke saath hatao (ghatta stack).', sig: 'min_cost_leaves(arr)', one: true,
    sol: c`def min_cost_leaves(arr):
    cost, stack = 0, [float("inf")]
    for x in arr:
        while stack[-1] <= x:
            small = stack.pop()
            cost += small * min(stack[-1], x)     # the cheaper of its two bigger neighbours
        stack.append(x)
    while len(stack) > 2:
        cost += stack.pop() * stack[-1]
    return cost`, ref: c`from functools import lru_cache

def min_cost_leaves(arr):
    @lru_cache(None)
    def go(a):
        if len(a) == 1:
            return 0
        best = float("inf")
        for i in range(len(a) - 1):
            keep = max(a[i], a[i + 1])
            best = min(best, a[i] * a[i + 1] + go(a[:i] + (keep,) + a[i + 2:]))
        return best
    return go(tuple(arr))`, gen: 'rand_list(R, R.randint(2, 7), lo=1, hi=9)', ex: ['min_cost_leaves([3, 5, 8, 9, 7, 9, 6]) == 325', 'min_cost_leaves([7, 6, 1, 8, 2, 4, 5]) == 172'] }),
  fn({ en: 'Cars drive in one lane; `cars[i] = [position, speed]` with increasing positions. When car i catches the next car it slows down to that car\'s speed. Return for each car the time when it catches the next one (−1 if never), as floats. Work from right to left with a stack of cars that could still be caught.', hi: 'Cars ek lane mein chalti hain; `cars[i] = [position, speed]`, positions badhti hui. Car i agli car ko pakadte hi uski speed par aa jaati hai. Har car ke liye wo time (float) return karo jab wo agli ko pakadti hai (kabhi nahi to −1). Right se left chalo, un cars ke stack ke saath jo ab bhi pakdi ja sakti hain.', sig: 'collision_times(cars)', one: true, mode: 'lambda g, w, a: isinstance(g, list) and len(g) == len(w) and all(abs(x - y) < 1e-5 for x, y in zip(g, w))',
    sol: c`def collision_times(cars):
    out, stack = [-1.0] * len(cars), []
    for i in range(len(cars) - 1, -1, -1):
        pos, speed = cars[i]
        while stack:
            j = stack[-1]
            if speed <= cars[j][1]:
                stack.pop()                     # j is not slower: i can only catch what j catches
                continue
            t = (cars[j][0] - pos) / (speed - cars[j][1])
            if out[j] == -1 or t <= out[j]:
                out[i] = t                      # j is still driving on its own at that moment
                break
            stack.pop()                         # j has already joined another car by then
        stack.append(i)
    return out`, ref: c`def collision_times(cars):
    from fractions import Fraction as F
    n = len(cars)
    pos, speed = [F(p) for p, _ in cars], [F(s) for _, s in cars]
    out, now = [-1.0] * n, F(0)
    lead = list(range(n))                        # lead[i]: the car whose speed i has
    while True:
        best = None
        for i in range(n - 1):
            if out[i] == -1.0 and speed[i] > speed[i + 1]:
                t = (pos[i + 1] - pos[i]) / (speed[i] - speed[i + 1])
                if best is None or t < best:
                    best = t
        if best is None:
            return out
        hit = [i for i in range(n - 1) if out[i] == -1.0 and speed[i] > speed[i + 1]
               and (pos[i + 1] - pos[i]) / (speed[i] - speed[i + 1]) == best]
        pos = [p + best * s for p, s in zip(pos, speed)]
        now += best
        for i in hit:
            out[i] = float(now)
        for i in range(n - 2, -1, -1):           # joined cars take the speed of the one in front
            if out[i] != -1.0:
                speed[i] = speed[i + 1]`, gen: '(lambda ps: [[p, R.randint(1, 5)] for p in ps])(sorted(R.sample(range(1, 30), R.randint(1, 6))))', n: 40, cases: '[[[11, 2], [22, 1], [28, 2]], [[4, 2], [7, 5]]]' }),
);
