// Python › Loops › 7. Loop problems and LeetCode practice. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'loops-practice',
  title: { en: 'Loop problems: interview and LeetCode practice', hi: 'Loop problems: interview aur LeetCode practice' },
  blocks: [
    { en: `Loops plus conditions are enough to solve a huge share of beginner and intermediate interview problems. This lesson works through three famous ones in detail and then gives you about twenty LeetCode problems to solve on your own.

For each problem, before coding, decide:
1. **What do I loop over?** (the items, the indexes, the digits, a counter with \`while\`)
2. **What do I remember between rounds?** (a total, a count, the best so far, the previous item...) This is the "state" of your loop.
3. **When can I stop early?** (\`break\`)
4. **What are the edge cases?** (empty input, one item, all equal, negatives)

Statements are short summaries in our own words; follow the links to read the full problem and submit on LeetCode (Python 3). There your code goes inside a function and you \`return\` the answer.`,
      hi: `Loops aur conditions milkar beginner aur intermediate interview problems ka bahut bada hissa hal kar dete hain. Ye lesson teen mashhoor problems detail mein hal karta hai aur phir lagbhag bees LeetCode problems khud hal karne ko deta hai.

Har problem ke liye coding se pehle tay karo:
1. **Kis par loop karun?** (items, indexes, digits, \`while\` wala counter)
2. **Rounds ke beech kya yaad rakhun?** (total, count, ab tak ka best, pichhla item...) Ye aapke loop ka "state" hai.
3. **Jaldi kab ruk sakta hoon?** (\`break\`)
4. **Edge cases kya hain?** (khaali input, ek item, sab barabar, negatives)

Statements hamare apne shabdon mein chhota saar hain; poora problem padhne aur LeetCode par submit karne ke liye links kholo (Python 3). Wahan code function ke andar jaata hai aur aap answer \`return\` karte ho.` },

    { h: { en: 'Solved: Best Time to Buy and Sell Stock (LeetCode 121)', hi: 'Hal kiya: Best Time to Buy and Sell Stock (LeetCode 121)' } },
    { en: `[LeetCode 121](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/): \`prices[i]\` is a share's price on day i. Buy on one day and sell on a **later** day; what's the maximum profit? (0 if you can't make any.)

Trying every pair (buy day, sell day) works but is O(n²). The smart idea: walk through the days once, remembering the **cheapest price seen so far**. On each day, "if I sold today, I'd earn price − cheapest"; keep the best of those.`,
      hi: `[LeetCode 121](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/): \`prices[i]\` din i par share ka daam hai. Ek din khareedo aur **baad** ke kisi din becho; sabse zyada munaafa kitna? (Kuch na kama sako to 0.)

Har jodi (khareed din, bech din) try karna chalta hai par O(n²) hai. Samajhdaar idea: dino par ek baar chalo, **ab tak ka sabse sasta daam** yaad rakhte hue. Har din, "aaj bechun to daam − sabse sasta milega"; inme se sabse accha rakho.` },
    { title: { en: 'One pass with a running minimum', hi: 'Running minimum ke saath ek pass' },
      code: c`prices = [7, 1, 5, 3, 6, 4]
cheapest = prices[0]
best = 0
for p in prices:
    if p < cheapest:
        cheapest = p
    elif p - cheapest > best:
        best = p - cheapest
print("Max profit:", best)` },
    { how: { en: `| Day price | cheapest so far | profit if sold today | best |
|---|---|---|---|
| 7 | 7 | 0 | 0 |
| 1 | 1 | 0 | 0 |
| 5 | 1 | 4 | 4 |
| 3 | 1 | 2 | 4 |
| 6 | 1 | 5 | 5 |
| 4 | 1 | 3 | 5 |

Buy at 1, sell at 6 → **5**. One loop, two remembered values, O(n). If prices only fall, best stays 0.`,
      hi: `| Din ka daam | ab tak sabse sasta | aaj beche to munaafa | best |
|---|---|---|---|
| 7 | 7 | 0 | 0 |
| 1 | 1 | 0 | 0 |
| 5 | 1 | 4 | 4 |
| 3 | 1 | 2 | 4 |
| 6 | 1 | 5 | 5 |
| 4 | 1 | 3 | 5 |

1 par khareedo, 6 par becho → **5**. Ek loop, do yaad rakhi values, O(n). Agar daam sirf girein to best 0 rehta hai.` } },

    { h: { en: 'Solved: Maximum Subarray (LeetCode 53, Kadane)', hi: 'Hal kiya: Maximum Subarray (LeetCode 53, Kadane)' } },
    { en: `[LeetCode 53](https://leetcode.com/problems/maximum-subarray/): find the largest sum of a **contiguous** part of the list (at least one item). For [-2, 1, -3, 4, -1, 2, 1, -5, 4] it's 4 + (−1) + 2 + 1 = **6**.

**Kadane's algorithm** keeps \`current\` = the best sum of a part that **ends at this item**. At each item: either extend the previous part (\`current + x\`) or start fresh at \`x\`, whichever is bigger. Track the overall best.`,
      hi: `[LeetCode 53](https://leetcode.com/problems/maximum-subarray/): list ke kisi **lagaatar** hisse ka sabse bada jod dhoondho (kam se kam ek item). [-2, 1, -3, 4, -1, 2, 1, -5, 4] ke liye 4 + (−1) + 2 + 1 = **6**.

**Kadane ka algorithm** \`current\` = **is item par khatam hone wale** hisse ka best jod rakhta hai. Har item par: ya pichhla hissa badhao (\`current + x\`) ya \`x\` se naya shuru karo, jo bada ho. Overall best track karo.` },
    { title: { en: "Kadane's algorithm", hi: 'Kadane ka algorithm' },
      code: c`nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
current = nums[0]
best = nums[0]
for x in nums[1:]:
    current = max(x, current + x)
    best = max(best, current)
print("Largest sum:", best)` },
    { how: { en: `- **Lines 2–3** start with the first item (works even if every number is negative).
- **Line 5** at 4, \`current + x\` = −2 + 4 = 2 < 4, so a fresh start at 4 is better. Then 4 − 1 = 3, 3 + 2 = 5, 5 + 1 = 6, 6 − 5 = 1, 1 + 4 = 5.
- **Line 6** the best value seen is **6**. This idea, "best answer ending here, built from the previous one", is the doorway to **dynamic programming** in the DSA course.`,
      hi: `- **Line 2–3** pehle item se shuru (saare numbers negative hon tab bhi chalta hai).
- **Line 5** 4 par \`current + x\` = −2 + 4 = 2 < 4, isliye 4 se naya shuru behtar. Phir 4 − 1 = 3, 3 + 2 = 5, 5 + 1 = 6, 6 − 5 = 1, 1 + 4 = 5.
- **Line 6** dekha gaya best **6**. Ye idea, "yahan khatam hone wala best jawab, pichhle se bana", DSA course mein **dynamic programming** ka darwaza hai.` } },

    { h: { en: 'Solved: Longest Common Prefix (LeetCode 14)', hi: 'Hal kiya: Longest Common Prefix (LeetCode 14)' } },
    { title: { en: 'Column by column', hi: 'Column-dar-column' },
      code: c`words = ["flower", "flow", "flight"]
prefix = ""
for i in range(len(words[0])):
    ch = words[0][i]
    for w in words[1:]:
        if i >= len(w) or w[i] != ch:
            break
    else:
        prefix += ch
        continue
    break
print("Common prefix:", repr(prefix))` },
    { how: { en: `[LeetCode 14](https://leetcode.com/problems/longest-common-prefix/): the longest starting text shared by all words.
- **Lines 3–4** look at position i of the first word.
- **Lines 5–7** check that every other word has the same character there; stop at the first word that doesn't (or is too short).
- **Lines 8–10** the inner loop's \`else\` runs only if **all** words matched → add the character and \`continue\` to the next column.
- **Line 11** reached only after an inner \`break\` → stop the outer loop too. Result 'fl'.`,
      hi: `[LeetCode 14](https://leetcode.com/problems/longest-common-prefix/): sab shabdon mein saajha sabse lamba shuruaati text.
- **Line 3–4** pehle shabd ki position i dekho.
- **Line 5–7** check karo ki baaki har shabd mein wahan wahi character hai; pehle aise shabd par ruko jo match na kare (ya chhota ho).
- **Line 8–10** andar wale loop ka \`else\` sirf tab chalta hai jab **saare** shabd match hue → character jodo aur agle column ke liye \`continue\`.
- **Line 11** sirf andar ke \`break\` ke baad pahunchte hain → bahar wala loop bhi roko. Result 'fl'.` } },
    { tip: { en: `Stuck on a problem? Solve a tiny example **by hand** on paper and write down exactly what you remember after each step. That list of "things I remember" is your set of variables, and "what I do each step" is your loop body.`,
      hi: `Problem par atke ho? Ek chhota example kaagaz par **haath se** hal karo aur har step ke baad jo yaad rakhte ho wo likho. "Jo yaad rakhta hoon" wali list aapke variables hain, aur "har step mein kya karta hoon" aapki loop body.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'Max profit for prices [7, 6, 4, 3, 1]?', hi: 'Prices [7, 6, 4, 3, 1] ke liye max profit?' }, code: 'prices = [7, 6, 4, 3, 1]\ncheapest = prices[0]\nbest = 0\nfor p in prices:\n    cheapest = min(cheapest, p)\n    best = max(best, p - cheapest)\nprint(best)', answer: '0', out: true, why: { en: 'Prices only fall, so no profit is possible.', hi: 'Daam sirf girte hain, munaafa mumkin nahi.' } },
      { q: { en: 'What does Kadane give for [-3, -1, -2]?', hi: '[-3, -1, -2] ke liye Kadane kya deta hai?' }, code: 'nums = [-3, -1, -2]\ncur = best = nums[0]\nfor x in nums[1:]:\n    cur = max(x, cur + x)\n    best = max(best, cur)\nprint(best)', answer: '-1', out: true, why: { en: 'The best single item is -1.', hi: 'Sabse accha ek item -1 hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a, b = 0, 1\nfor _ in range(6):\n    a, b = b, a + b\nprint(a)', answer: '8', out: true, why: { en: 'Fibonacci: 0 1 1 2 3 5 8.', hi: 'Fibonacci: 0 1 1 2 3 5 8.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 0\nfor n in [4, 1, 2, 1, 2]:\n    x ^= n\nprint(x)', answer: '4', out: true, why: { en: 'XOR cancels pairs; the single 4 remains.', hi: 'XOR jodon ko kaat deta hai; akela 4 bachta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'best = run = 0\nfor x in [1, 1, 0, 1, 1, 1]:\n    run = run + 1 if x == 1 else 0\n    best = max(best, run)\nprint(best)', answer: '3', out: true, why: { en: 'The longest run of 1s has length 3.', hi: '1s ka sabse lamba silsila 3 ka hai.' } },
    ] },

    { h: { en: 'Practice: LeetCode problems', hi: 'Practice: LeetCode problems' } },
    { exercise: { task: { en: '[LeetCode 121](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) Best Time to Buy and Sell Stock: print the maximum profit from one buy followed by one later sell (0 if none). Use one loop.', hi: '[LeetCode 121](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/): ek khareed aur baad mein ek bikri se sabse zyada munaafa print karo (na ho to 0). Ek loop use karo.' }, starter: 'prices = [7, 1, 5, 3, 6, 4]\n',
      test: c`for v in [[7, 1, 5, 3, 6, 4], [7, 6, 4, 3, 1], [2, 4, 1], [1]]:
    best, lo = 0, v[0]
    for p in v:
        lo = min(lo, p)
        best = max(best, p - lo)
    assert rerun(prices=v) == str(best), f"For {v}"`, solution: 'prices = [7, 1, 5, 3, 6, 4]\ncheapest = prices[0]\nbest = 0\nfor p in prices:\n    if p < cheapest:\n        cheapest = p\n    elif p - cheapest > best:\n        best = p - cheapest\nprint(best)' } },
    { exercise: { task: { en: '[LeetCode 53](https://leetcode.com/problems/maximum-subarray/) Maximum Subarray: print the largest sum of a contiguous part of `nums`.', hi: '[LeetCode 53](https://leetcode.com/problems/maximum-subarray/) Maximum Subarray: `nums` ke kisi lagaatar hisse ka sabse bada jod print karo.' }, starter: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\n',
      test: c`for v in [[-2, 1, -3, 4, -1, 2, 1, -5, 4], [1], [5, 4, -1, 7, 8], [-3, -1, -2]]:
    best = max(sum(v[i:j]) for i in range(len(v)) for j in range(i + 1, len(v) + 1))
    assert rerun(nums=v) == str(best), f"For {v}"`, solution: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\ncurrent = best = nums[0]\nfor x in nums[1:]:\n    current = max(x, current + x)\n    best = max(best, current)\nprint(best)' } },
    { exercise: { task: { en: '[LeetCode 14](https://leetcode.com/problems/longest-common-prefix/) Longest Common Prefix: print the longest prefix shared by all `words` (an empty line if none).', hi: '[LeetCode 14](https://leetcode.com/problems/longest-common-prefix/) Longest Common Prefix: saare `words` ka saajha sabse lamba prefix print karo (na ho to khaali line).' }, starter: 'words = ["flower", "flow", "flight"]\n',
      test: c`import os
for v in [["flower", "flow", "flight"], ["dog", "racecar", "car"], ["same", "same"], ["a"]]:
    assert rerun(words=v) == os.path.commonprefix(v)`, solution: 'words = ["flower", "flow", "flight"]\nprefix = words[0]\nfor w in words[1:]:\n    while not w.startswith(prefix):\n        prefix = prefix[:-1]\nprint(prefix)' } },
    { exercise: { task: { en: '[LeetCode 1295](https://leetcode.com/problems/find-numbers-with-even-number-of-digits/): print how many numbers in `nums` have an even number of digits.', hi: '[LeetCode 1295](https://leetcode.com/problems/find-numbers-with-even-number-of-digits/): `nums` mein kitne numbers mein even sankhya mein digits hain print karo.' }, starter: 'nums = [12, 345, 2, 6, 7896]\n',
      test: c`for v in [[12, 345, 2, 6, 7896], [555, 901, 482, 1771], [10]]:
    assert rerun(nums=v) == str(sum(1 for x in v if len(str(x)) % 2 == 0))`, solution: 'nums = [12, 345, 2, 6, 7896]\ncount = 0\nfor n in nums:\n    if len(str(n)) % 2 == 0:\n        count += 1\nprint(count)' } },
    { exercise: { task: { en: '[LeetCode 2520](https://leetcode.com/problems/count-the-digits-that-divide-a-number/): print how many digits of `num` divide `num` exactly (no digit is 0).', hi: '[LeetCode 2520](https://leetcode.com/problems/count-the-digits-that-divide-a-number/): `num` ke kitne digits `num` ko poora divide karte hain print karo (koi digit 0 nahi).' }, starter: 'num = 1248\n',
      test: c`for v in [1248, 7, 121]:
    assert rerun(num=v) == str(sum(1 for d in str(v) if v % int(d) == 0))`, solution: 'num = 1248\ncount = 0\nfor d in str(num):\n    if num % int(d) == 0:\n        count += 1\nprint(count)' } },
    { exercise: { task: { en: '[LeetCode 771](https://leetcode.com/problems/jewels-and-stones/) Jewels and Stones: each character of `jewels` is a jewel type. Print how many characters in `stones` are jewels (case-sensitive).', hi: '[LeetCode 771](https://leetcode.com/problems/jewels-and-stones/) Jewels and Stones: `jewels` ka har character ek jewel type hai. `stones` ke kitne characters jewels hain print karo (case-sensitive).' }, starter: 'jewels = "aA"\nstones = "aAAbbbb"\n',
      test: c`for j, s in [("aA", "aAAbbbb"), ("z", "ZZ"), ("abc", "")]:
    assert rerun(jewels=j, stones=s) == str(sum(1 for ch in s if ch in j))`, solution: 'jewels = "aA"\nstones = "aAAbbbb"\ncount = 0\nfor ch in stones:\n    if ch in jewels:\n        count += 1\nprint(count)' } },
    { exercise: { task: { en: '[LeetCode 1470](https://leetcode.com/problems/shuffle-the-array/) Shuffle the Array: `nums` = [x1, ..., xn, y1, ..., yn]. Print [x1, y1, x2, y2, ...].', hi: '[LeetCode 1470](https://leetcode.com/problems/shuffle-the-array/) Shuffle the Array: `nums` = [x1, ..., xn, y1, ..., yn]. [x1, y1, x2, y2, ...] print karo.' }, starter: 'nums = [2, 5, 1, 3, 4, 7]\nn = 3\n',
      test: c`for v, n in [([2, 5, 1, 3, 4, 7], 3), ([1, 2, 3, 4, 4, 3, 2, 1], 4), ([1, 1, 2, 2], 2)]:
    out = []
    for i in range(n):
        out += [v[i], v[i + n]]
    assert rerun(nums=v, n=n) == str(out)`, solution: 'nums = [2, 5, 1, 3, 4, 7]\nn = 3\nresult = []\nfor x, y in zip(nums[:n], nums[n:]):\n    result.append(x)\n    result.append(y)\nprint(result)' } },
    { exercise: { task: { en: '[LeetCode 1431](https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/): for each kid, print whether giving them all `extra` candies would make them have the most (ties count). Print a list of True/False.', hi: '[LeetCode 1431](https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/): har bacche ke liye batao ki saari `extra` candies dene par kya uske paas sabse zyada hongi (barabari bhi chalegi). True/False ki list print karo.' }, starter: 'candies = [2, 3, 5, 1, 3]\nextra = 3\n',
      test: c`for v, e in [([2, 3, 5, 1, 3], 3), ([4, 2, 1, 1, 2], 1), ([12, 1, 12], 10)]:
    m = max(v)
    assert rerun(candies=v, extra=e) == str([x + e >= m for x in v])`, solution: 'candies = [2, 3, 5, 1, 3]\nextra = 3\nmost = max(candies)\nresult = []\nfor c in candies:\n    result.append(c + extra >= most)\nprint(result)' } },
    { exercise: { task: { en: '[LeetCode 1732](https://leetcode.com/problems/find-the-highest-altitude/) Find the Highest Altitude: a biker starts at altitude 0; `gain[i]` is the change between points. Print the highest altitude reached.', hi: '[LeetCode 1732](https://leetcode.com/problems/find-the-highest-altitude/) Find the Highest Altitude: biker altitude 0 se shuru karta hai; `gain[i]` points ke beech badlaav hai. Sabse oonchi altitude print karo.' }, starter: 'gain = [-5, 1, 5, 0, -7]\n',
      test: c`for v in [[-5, 1, 5, 0, -7], [-4, -3, -2, -1, 4, 3, 2], [3]]:
    alt, best = 0, 0
    for g in v:
        alt += g
        best = max(best, alt)
    assert rerun(gain=v) == str(best)`, solution: 'gain = [-5, 1, 5, 0, -7]\naltitude = 0\nhighest = 0\nfor g in gain:\n    altitude += g\n    if altitude > highest:\n        highest = altitude\nprint(highest)' } },
    { exercise: { task: { en: '[LeetCode 485](https://leetcode.com/problems/max-consecutive-ones/) Max Consecutive Ones: print the length of the longest run of 1s in `nums`.', hi: '[LeetCode 485](https://leetcode.com/problems/max-consecutive-ones/) Max Consecutive Ones: `nums` mein 1s ke sabse lambe silsile ki lambai print karo.' }, starter: 'nums = [1, 1, 0, 1, 1, 1]\n',
      test: c`for v in [[1, 1, 0, 1, 1, 1], [1, 0, 1, 1, 0, 1], [0, 0], [1]]:
    assert rerun(nums=v) == str(max(len(s) for s in "".join(map(str, v)).split("0")))`, solution: 'nums = [1, 1, 0, 1, 1, 1]\nbest = 0\nrun = 0\nfor x in nums:\n    if x == 1:\n        run += 1\n        best = max(best, run)\n    else:\n        run = 0\nprint(best)' } },
    { exercise: { task: { en: '[LeetCode 1446](https://leetcode.com/problems/consecutive-characters/) Consecutive Characters: print the length of the longest run of the same character in `s`.', hi: '[LeetCode 1446](https://leetcode.com/problems/consecutive-characters/) Consecutive Characters: `s` mein ek hi character ke sabse lambe silsile ki lambai print karo.' }, starter: 's = "abbcccddddeeeeedcba"\n',
      test: c`import itertools
for v in ["abbcccddddeeeeedcba", "leetcode", "a", "zzz"]:
    assert rerun(s=v) == str(max(len(list(g)) for _, g in itertools.groupby(v)))`, solution: 's = "abbcccddddeeeeedcba"\nbest = 1\nrun = 1\nfor i in range(1, len(s)):\n    if s[i] == s[i - 1]:\n        run += 1\n        best = max(best, run)\n    else:\n        run = 1\nprint(best)' } },
    { exercise: { task: { en: '[LeetCode 1491](https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/): all salaries are different. Print the average excluding the minimum and the maximum, using one loop to find total, min and max.', hi: '[LeetCode 1491](https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/): saari salaries alag hain. Minimum aur maximum chhod kar average print karo, ek loop mein total, min aur max nikaal kar.' }, starter: 'salary = [4000, 3000, 1000, 2000]\n',
      test: c`for v in [[4000, 3000, 1000, 2000], [1000, 2000, 3000], [6000, 5000, 4000, 3000, 2000, 1000]]:
    assert rerun(salary=v) == str((sum(v) - min(v) - max(v)) / (len(v) - 2))`, solution: 'salary = [4000, 3000, 1000, 2000]\ntotal = 0\nlow = high = salary[0]\nfor s in salary:\n    total += s\n    low = min(low, s)\n    high = max(high, s)\nprint((total - low - high) / (len(salary) - 2))' } },
    { exercise: { task: { en: '[LeetCode 1688](https://leetcode.com/problems/count-of-matches-in-tournament/): with `n` teams, each round pairs teams (an odd team out advances free). Print the total number of matches played until one winner remains. Use `while`.', hi: '[LeetCode 1688](https://leetcode.com/problems/count-of-matches-in-tournament/): `n` teams mein har round teams ki jodiyaan banti hain (odd bachi team muft aage). Ek winner bachne tak kul matches print karo. `while` use karo.' }, starter: 'n = 7\n',
      test: c`for v in [7, 14, 1, 2]:
    assert rerun(n=v) == str(v - 1)`, solution: 'n = 7\nmatches = 0\nwhile n > 1:\n    matches += n // 2\n    n = n // 2 + n % 2\nprint(matches)' } },
    { exercise: { task: { en: '[LeetCode 509](https://leetcode.com/problems/fibonacci-number/) Fibonacci Number: F(0) = 0, F(1) = 1, F(n) = F(n−1) + F(n−2). Print F(n) with a loop.', hi: '[LeetCode 509](https://leetcode.com/problems/fibonacci-number/) Fibonacci Number: F(0) = 0, F(1) = 1, F(n) = F(n−1) + F(n−2). Loop se F(n) print karo.' }, starter: 'n = 10\n',
      test: c`fib = [0, 1]
for _ in range(50):
    fib.append(fib[-1] + fib[-2])
for v in [10, 0, 1, 2, 30]:
    assert rerun(n=v) == str(fib[v])`, solution: 'n = 10\na, b = 0, 1\nfor _ in range(n):\n    a, b = b, a + b\nprint(a)' } },
    { exercise: { task: { en: '[LeetCode 70](https://leetcode.com/problems/climbing-stairs/) Climbing Stairs: you can climb 1 or 2 steps at a time. Print how many different ways there are to reach step `n`. (Hint: ways(n) = ways(n−1) + ways(n−2).)', hi: '[LeetCode 70](https://leetcode.com/problems/climbing-stairs/) Climbing Stairs: ek baar mein 1 ya 2 seedhi chadh sakte ho. Seedhi `n` tak pahunchne ke kitne alag tareeke hain print karo. (Hint: ways(n) = ways(n−1) + ways(n−2).)' }, starter: 'n = 5\n',
      test: c`for v, w in [(5, 8), (1, 1), (2, 2), (3, 3), (10, 89)]:
    assert rerun(n=v) == str(w)`, solution: 'n = 5\na, b = 1, 1\nfor _ in range(n):\n    a, b = b, a + b\nprint(a)' } },
    { exercise: { task: { en: '[LeetCode 263](https://leetcode.com/problems/ugly-number/) Ugly Number: print `True` if `n` (> 0) has no prime factors other than 2, 3 and 5. Divide out 2s, 3s and 5s with `while` loops.', hi: '[LeetCode 263](https://leetcode.com/problems/ugly-number/) Ugly Number: agar `n` (> 0) ke 2, 3 aur 5 ke alawa koi prime factor nahi to `True`. `while` loops se 2, 3 aur 5 bhaag kar nikaalo.' }, starter: 'n = 30\n',
      test: c`for v in [30, 1, 14, 6, 8, 49]:
    x = v
    for p in (2, 3, 5):
        while x % p == 0:
            x //= p
    assert rerun(n=v) == str(x == 1), f"For {v}"`, solution: 'n = 30\nfor p in [2, 3, 5]:\n    while n % p == 0:\n        n //= p\nprint(n == 1)' } },
    { exercise: { task: { en: '[LeetCode 202](https://leetcode.com/problems/happy-number/) Happy Number: replace `n` by the sum of the squares of its digits, repeatedly. If it reaches 1 it\'s happy (`True`); if a number repeats it loops forever (`False`). Keep the numbers seen in a list.', hi: '[LeetCode 202](https://leetcode.com/problems/happy-number/) Happy Number: `n` ko baar-baar uske digits ke squares ke jod se badlo. 1 tak pahunche to happy (`True`); koi number dobara aaye to hamesha ghoomta rahega (`False`). Dekhe numbers ek list mein rakho.' }, starter: 'n = 19\n',
      test: c`def happy(x):
    seen = set()
    while x != 1 and x not in seen:
        seen.add(x)
        x = sum(int(d) ** 2 for d in str(x))
    return x == 1
for v in [19, 2, 1, 7, 4]:
    assert rerun(n=v) == str(happy(v)), f"For {v}"`, solution: 'n = 19\nseen = []\nwhile n != 1 and n not in seen:\n    seen.append(n)\n    total = 0\n    for d in str(n):\n        total += int(d) ** 2\n    n = total\nprint(n == 1)' } },
    { exercise: { task: { en: '[LeetCode 136](https://leetcode.com/problems/single-number/) Single Number: every number appears twice except one. Print it using XOR (`^`) in a loop: x ^ x = 0 and x ^ 0 = x.', hi: '[LeetCode 136](https://leetcode.com/problems/single-number/) Single Number: har number do baar aata hai sivaay ek ke. Loop mein XOR (`^`) se use print karo: x ^ x = 0 aur x ^ 0 = x.' }, starter: 'nums = [4, 1, 2, 1, 2]\n',
      test: c`for v, w in [([4, 1, 2, 1, 2], 4), ([2, 2, 1], 1), ([1], 1), ([-3, 7, 7], -3)]:
    assert rerun(nums=v) == str(w)`, solution: 'nums = [4, 1, 2, 1, 2]\nx = 0\nfor n in nums:\n    x ^= n\nprint(x)' } },
    { exercise: { task: { en: '[LeetCode 268](https://leetcode.com/problems/missing-number/) Missing Number: `nums` has n different numbers from 0..n with exactly one missing. Print the missing one.', hi: '[LeetCode 268](https://leetcode.com/problems/missing-number/) Missing Number: `nums` mein 0..n ke n alag numbers hain, bilkul ek gayab. Gayab wala print karo.' }, starter: 'nums = [3, 0, 1]\n',
      test: c`for v in [[3, 0, 1], [0, 1], [9, 6, 4, 2, 3, 5, 7, 0, 1], [1]]:
    n = len(v)
    assert rerun(nums=v) == str(n * (n + 1) // 2 - sum(v))`, solution: 'nums = [3, 0, 1]\nexpected = 0\nactual = 0\nfor i in range(len(nums) + 1):\n    expected += i\nfor x in nums:\n    actual += x\nprint(expected - actual)' } },
    { exercise: { task: { en: '[LeetCode 2894](https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/): print (sum of numbers 1..n **not** divisible by m) − (sum of those divisible by m).', hi: '[LeetCode 2894](https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/): (1..n ke wo numbers jo m se divisible **nahi** unka jod) − (jo divisible hain unka jod) print karo.' }, starter: 'n = 10\nm = 3\n',
      test: c`for n, m in [(10, 3), (5, 6), (5, 1)]:
    a = sum(i for i in range(1, n + 1) if i % m)
    b = sum(i for i in range(1, n + 1) if i % m == 0)
    assert rerun(n=n, m=m) == str(a - b)`, solution: 'n = 10\nm = 3\nnum1 = 0\nnum2 = 0\nfor i in range(1, n + 1):\n    if i % m == 0:\n        num2 += i\n    else:\n        num1 += i\nprint(num1 - num2)' } },
    { exercise: { task: { en: '[LeetCode 1351](https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/): print how many negative numbers the 2-D list `grid` contains (nested loops).', hi: '[LeetCode 1351](https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/): 2-D list `grid` mein kitne negative numbers hain print karo (nested loops).' }, starter: 'grid = [[4, 3, 2, -1], [3, 2, 1, -1], [1, 1, -1, -2], [-1, -1, -2, -3]]\n',
      test: c`for v in [[[4, 3, 2, -1], [3, 2, 1, -1], [1, 1, -1, -2], [-1, -1, -2, -3]], [[3, 2], [1, 0]], [[-1]]]:
    assert rerun(grid=v) == str(sum(1 for r in v for x in r if x < 0))`, solution: 'grid = [[4, 3, 2, -1], [3, 2, 1, -1], [1, 1, -1, -2], [-1, -1, -2, -3]]\ncount = 0\nfor row in grid:\n    for x in row:\n        if x < 0:\n            count += 1\nprint(count)' } },
  ],
};
