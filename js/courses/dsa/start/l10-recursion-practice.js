// DSA › Getting ready › Recursion practice: traces, kinds of recursion, puzzles and folders. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
const NOLOOP = ['for', 'while'];
// A small folder tree used in the examples: dict = folder, number = file size.
const TREE = `{"notes": {"a.txt": 3, "old": {"a.txt": 1, "b.txt": 2}}, "a.txt": 9, "empty": {}}`;
const TREE_GEN = `(lambda f: f(f, 0))(lambda f, d: {k: (f(f, d + 1) if d < 3 and R.random() < 0.45 else R.randint(1, 9)) for k in R.sample(["a.txt", "b.txt", "docs", "img", "z"], R.randint(0, 3))})`;

export default lesson('recursion-practice', 'Recursion practice: traces, puzzles and folders', 'Recursion practice: traces, puzzles aur folders',
  p(`Recursion feels strange until you can **see** it. This lesson makes it visible, then gives you lots of practice.

Think of a line of students. The teacher asks the last student, "how many of you are there?". He asks the one in front, who asks the one in front… The first student says "1", the next adds one and says "2", and the answer travels back. Each student does one tiny job and trusts the person in front. That trust is recursion.

A recursive function needs only two things:
1. a **base case** answered directly (the first student),
2. a **smaller call** whose answer you use (the student in front).

Recursions come in three shapes:

| Shape | Each call makes… | Examples | Typical cost |
|---|---|---|---|
| linear | at most 1 new call | factorial, list sum, binary search | O(n) or O(log n) calls |
| binary | up to 2 new calls | ruler, merge sort, tree walks | often O(n) calls in total |
| multiple | many new calls | puzzles, permutations, folders | can explode: n! or 2ⁿ |`,
    `Recursion tab tak ajeeb lagta hai jab tak use **dekh** na lo. Ye lesson use dikhata hai, phir bahut saari practice deta hai.

Students ki line socho. Teacher aakhri student se poochta hai, "tum kitne ho?". Wo aage wale se poochta hai, wo apne aage wale se… Pehla student kehta hai "1", agla ek jodkar "2" kehta hai, aur jawab wapas aata hai. Har student ek chhota kaam karta hai aur aage wale par bharosa karta hai. Yahi bharosa recursion hai.

Recursive function ko sirf do cheezein chahiye:
1. ek **base case** jiska jawab seedha mile (pehla student),
2. ek **chhoti call** jiska jawab tum use karo (aage wala student).

Recursion teen shape ki hoti hai:

| Shape | Har call banaati hai… | Examples | Aam keemat |
|---|---|---|---|
| linear | zyada se zyada 1 nayi call | factorial, list ka jod, binary search | O(n) ya O(log n) calls |
| binary | 2 tak nayi calls | ruler, merge sort, tree par chalna | aksar kul O(n) calls |
| multiple | kai nayi calls | puzzles, permutations, folders | phat sakti hai: n! ya 2ⁿ |`),

  h('Seeing a recursion: the trace', 'Recursion ko dekhna: trace'),
  ex('Two ways to compute a power, traced', 'Power nikaalne ke do tareeke, trace ke saath', c`def slow_power(x, n, depth=0):
    print("   " * depth + f"power({x}, {n})")
    if n == 0:
        return 1
    return x * slow_power(x, n - 1, depth + 1)

def quick_power(x, n, depth=0):
    print("   " * depth + f"power({x}, {n})")
    if n == 0:
        return 1
    half = quick_power(x, n // 2, depth + 1)    # one call, result used twice
    answer = half * half
    if n % 2 == 1:
        answer *= x
    print("   " * depth + f"returns {answer}")
    return answer

print(slow_power(2, 4))
print(quick_power(2, 13))`,
    `- Each deeper call is printed further to the right. That picture is the **recursion trace**.
- The slow version goes down one by one: n + 1 calls. The quick one halves n: 13 → 6 → 3 → 1 → 0, about log₂ n calls.
- The important detail is \`half * half\`. Writing \`quick_power(x, n//2) * quick_power(x, n//2)\` would make **two** calls each time and lose the whole advantage.`,
    `- Har gehri call aur right mein print hoti hai. Yahi tasveer **recursion trace** hai.
- Dheema version ek-ek karke neeche jaata hai: n + 1 calls. Tez wala n ko aadha karta hai: 13 → 6 → 3 → 1 → 0, lagbhag log₂ n calls.
- Zaroori baat \`half * half\` hai. \`quick_power(x, n//2) * quick_power(x, n//2)\` likhne se har baar **do** calls hongi aur saara faayda khatam.`),

  h('When recursion runs wild', 'Jab recursion bekaabu ho jaaye'),
  ex('Bad Fibonacci, good Fibonacci', 'Bura Fibonacci, accha Fibonacci', c`calls = 0
def bad_fib(n):
    global calls
    calls += 1
    if n <= 1:
        return n
    return bad_fib(n - 1) + bad_fib(n - 2)      # solves the same small problems again and again

def good_fib(n):
    """Return the pair (F(n), F(n-1)) with a single recursive call."""
    if n <= 1:
        return n, 0
    a, b = good_fib(n - 1)
    return a + b, a

print(bad_fib(20), "needed", calls, "calls")
print(good_fib(20)[0], "needed about 20 calls")
print(good_fib(200)[0])`,
    `- \`bad_fib(20)\` makes 21,891 calls, because F(18) is computed twice, F(17) three times, and so on. The count itself grows like Fibonacci: exponentially.
- The trick in \`good_fib\` is to **return more**: a pair instead of one number. Then one recursive call is enough and the work is O(n).
- Asking "what extra information would make the next step easy?" is one of the best recursion habits.`,
    `- \`bad_fib(20)\` 21,891 calls karta hai, kyunki F(18) do baar, F(17) teen baar, aur aise hi nikalta hai. Ye ginti khud Fibonacci jaisi badhti hai: exponentially.
- \`good_fib\` ki trick hai **zyada return karna**: ek number ki jagah jodi. Phir ek hi recursive call kaafi hai aur kaam O(n).
- "Kaunsi extra jaankari agla kadam aasaan kar degi?" poochna recursion ki sabse acchi aadat hai.`),

  h('Parameters that make recursion possible', 'Parameters jo recursion ko sambhav banaate hain'),
  p(`Often the original task is not recursive until you add parameters. To reverse a list in place, "reverse the whole list" gives no smaller version of itself. But "reverse the part from \`lo\` to \`hi\`" does: swap the two ends, then reverse from lo + 1 to hi − 1. Hide the extra parameters behind default values so users still call \`reverse(a)\`.

**Turning recursion into a loop.** If the recursive call is the very last thing a function does (**tail recursion**), nothing is waiting for its result, so you can replace the call by updating the variables and looping. Python does not do this for you, and it limits the depth to about 1000 calls: for long chains, use the loop. \`sys.setrecursionlimit\` can raise the limit, but each waiting call still uses memory.`,
    `Aksar asli kaam tab tak recursive nahi hota jab tak parameters na jodo. List ko wahin ulatna: "poori list ulto" apna koi chhota roop nahi deta. Lekin "\`lo\` se \`hi\` tak ka hissa ulto" deta hai: dono sire swap karo, phir lo + 1 se hi − 1 ulto. Extra parameters ko default values ke peeche chhupa do taaki log \`reverse(a)\` hi bulayen.

**Recursion ko loop banana.** Agar recursive call function ka bilkul aakhri kaam hai (**tail recursion**), to uske result ka koi intezaar nahi, isliye call ki jagah variables update karke loop chala sakte ho. Python ye khud nahi karta, aur gehraai lagbhag 1000 calls tak rakhta hai: lambi chains ke liye loop use karo. \`sys.setrecursionlimit\` limit badha sakta hai, par har intezaar karti call memory leti hai.`),
  tip(`Stuck? Write the sentence "If somebody gives me the answer for the smaller input, I finish by …". Whatever follows "by" is your code after the recursive call.`,
    `Atke ho? Ye vaakya likho: "Agar koi mujhe chhote input ka jawab de de, to main … karke khatam karta hoon." "…" mein jo aaye wahi recursive call ke baad ka code hai.`),
  warn(`\`a[1:]\` copies the list, so a recursion on slices does O(n²) copying in total. For long lists pass an index instead: \`total(a, i + 1)\`.`,
    `\`a[1:]\` list copy karta hai, isliye slices par recursion kul O(n²) copying karti hai. Lambi lists ke liye index bhejo: \`total(a, i + 1)\`.`),

  quiz(
    mcq('How many calls does the quick power make for n = 40, counting n = 0? (40, 20, 10, 5, 2, 1, 0)', 'Quick power n = 40 ke liye kitni calls karta hai, n = 0 ginkar? (40, 20, 10, 5, 2, 1, 0)', ['7', '40', '41', '6'], 0, 'n halves each time, so about log₂ n + 2 calls.', 'n har baar aadha, isliye lagbhag log₂ n + 2 calls.'),
    mcq('A recursion makes one call on half the data and constant extra work. Total time?', 'Recursion aadhe data par ek call aur constant extra kaam karti hai. Kul time?', ['O(log n)', 'O(n)', 'O(n log n)', 'O(2ⁿ)'], 0, 'n can be halved only log₂ n times.', 'n sirf log₂ n baar aadha ho sakta hai.'),
    mcq('Finding a maximum by "max of the first n − 1, compared with the last": time and stack depth?', '"Pehle n − 1 ka max, aakhri se compare" se maximum: time aur stack ki gehraai?', ['O(n) and O(n)', 'O(n) and O(1)', 'O(log n) and O(log n)', 'O(n²) and O(n)'], 0, 'n calls, all waiting at the same time.', 'n calls, sab ek saath intezaar karti hain.'),
    mcq('Adding neighbours in rounds (n → n/2 → n/4 … numbers) until one is left costs in total…', 'Rounds mein padosi jodna (n → n/2 → n/4 … numbers) jab tak ek bache, kul keemat…', ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'], 0, 'n/2 + n/4 + … + 1 = n − 1 additions.', 'n/2 + n/4 + … + 1 = n − 1 jod.'),
    mcq('Which function is tail recursive?', 'Kaunsa function tail recursive hai?', ['return go(n - 1, total + n)', 'return n + go(n - 1)', 'return go(n - 1) + go(n - 2)'], 0, 'Nothing is left to do after the call returns.', 'Call wapas aane ke baad kuch karna baaki nahi.'),
    mcq('Why does a recursion without a reachable base case crash in Python?', 'Bina pahunchne-layak base case wali recursion Python mein crash kyun hoti hai?', [['It passes the recursion limit: RecursionError', 'Recursion limit paar karti hai: RecursionError'], ['It returns None', 'None return karti hai'], ['Python changes it into a loop', 'Python use loop bana deta hai']], 0, 'Every waiting call takes stack space, so Python stops at about 1000.', 'Har intezaar karti call stack ki jagah leti hai, isliye Python lagbhag 1000 par rokta hai.'),
    out('def f(n):\n    if n == 0:\n        return ""\n    return f(n - 1) + str(n)\nprint(f(4))', '1234', 'The smaller string comes first, then n is added at the end.', 'Pehle chhoti string aati hai, phir aakhir mein n judta hai.'),
    out('def g(a):\n    if len(a) < 2:\n        return a\n    return [a[-1]] + g(a[1:-1]) + [a[0]]\nprint(g([8, 3, 5, 1, 9]))', '[9, 1, 5, 3, 8]', 'The ends change places, then the inside is handled the same way.', 'Sire jagah badalte hain, phir andar ka hissa waise hi hota hai.'),
  ),

  h('Practice: write the trace', 'Practice: trace likho'),
  fn({ en: 'Return the trace of the slow power: a list of strings. On entering a call add `"call n"`; just before returning add `"return value"`. So for x = 2, n = 1: `["call 1", "call 0", "return 1", "return 2"]`. Write a recursive helper that appends to one list.', hi: 'Slow power ka trace strings ki list mein return karo. Call mein ghuste hi `"call n"` jodo; return se theek pehle `"return value"`. Jaise x = 2, n = 1: `["call 1", "call 0", "return 1", "return 2"]`. Recursive helper likho jo ek hi list mein jode.', sig: 'trace_slow_power(x, n)',
    sol: c`def trace_slow_power(x, n):
    log = []

    def go(k):
        log.append(f"call {k}")
        value = 1 if k == 0 else x * go(k - 1)
        log.append(f"return {value}")
        return value

    go(n)
    return log`, gen: '(R.randint(1, 4), R.randint(0, 7))', ex: ['trace_slow_power(2, 1) == ["call 1", "call 0", "return 1", "return 2"]', 'len(trace_slow_power(2, 5)) == 12'] }),
  fn({ en: 'The same kind of trace for the **quick** power (halving n with `n // 2`, squaring the result, multiplying once more by x when n is odd).', hi: '**Quick** power ka waisa hi trace (n ko `n // 2` se aadha, result ka square, n odd ho to ek baar aur x se guna).', sig: 'trace_quick_power(x, n)',
    sol: c`def trace_quick_power(x, n):
    log = []

    def go(k):
        log.append(f"call {k}")
        if k == 0:
            value = 1
        else:
            half = go(k // 2)
            value = half * half * (x if k % 2 else 1)
        log.append(f"return {value}")
        return value

    go(n)
    return log`, gen: '(R.randint(1, 3), R.randint(0, 40))', ex: ['trace_quick_power(2, 3) == ["call 3", "call 1", "call 0", "return 1", "return 2", "return 8"]', 'len(trace_quick_power(2, 40)) == 14'] }),
  fn({ en: 'A list is reversed in place by swapping its two ends and then reversing the inside recursively. Return the list of **snapshots**: the starting list, and a copy after every swap.', hi: 'List ko wahin ulatne ke liye uske do sire swap karte hain aur phir andar ka hissa recursively. **Snapshots** ki list return karo: shuruaati list, aur har swap ke baad ek copy.', sig: 'reverse_snapshots(items)', one: true,
    sol: c`def reverse_snapshots(items):
    a = items[:]
    shots = [a[:]]

    def go(lo, hi):
        if lo < hi:
            a[lo], a[hi] = a[hi], a[lo]
            shots.append(a[:])
            go(lo + 1, hi - 1)

    go(0, len(a) - 1)
    return shots`, gen: 'rand_list(R, nmax=8)', ex: ['reverse_snapshots([8, 3, 5, 1, 9]) == [[8, 3, 5, 1, 9], [9, 3, 5, 1, 8], [9, 1, 5, 3, 8]]', 'reverse_snapshots([1]) == [[1]]'] }),
  fn({ en: 'A puzzle solver tries every ordered choice of `k` **different** items. Return them as a list of strings (items are single characters), in the order a recursion makes them: for each unused item from left to right, add it and go deeper.', hi: 'Puzzle solver `k` **alag** items ka har ordered chunaav try karta hai. Unhe strings ki list mein return karo (items ek-ek character hain), usi kram mein jaise recursion banati hai: har bache item ke liye left se right, use jodo aur gehre jao.', sig: 'ordered_choices(k, items)', forbid: ['itertools'],
    sol: c`def ordered_choices(k, items):
    if k == 0:
        return [""]
    out = []
    for i, ch in enumerate(items):
        rest = items[:i] + items[i + 1:]          # ch can't be used again
        out += [ch + tail for tail in ordered_choices(k - 1, rest)]
    return out`, ref: c`from itertools import permutations

def ordered_choices(k, items):
    return ["".join(p) for p in permutations(items, k)]`, gen: '(lambda s: (R.randint(0, min(4, len(s))), s))("".join(R.sample("abcde", R.randint(1, 5))))', ex: ['ordered_choices(2, "abc") == ["ab", "ac", "ba", "bc", "ca", "cb"]', 'len(ordered_choices(3, "abcd")) == 24'] }),

  h('Practice: numbers', 'Practice: numbers'),
  fn({ en: 'Return 1 + 1/2 + 1/3 + … + 1/n recursively (no loops).', hi: '1 + 1/2 + 1/3 + … + 1/n recursively return karo (loops nahi).', sig: 'harmonic(n)', one: true, mode: 'float', forbid: NOLOOP,
    sol: c`def harmonic(n):
    if n == 1:
        return 1.0
    return harmonic(n - 1) + 1 / n`, ref: c`def harmonic(n):
    return sum(1 / i for i in range(1, n + 1))`, gen: 'R.randint(1, 200)', ex: ['harmonic(2) == 1.5'] }),
  fn({ en: 'Turn a string of digits into its integer value recursively, without `int` on the whole string: the number of `"4073"` is 10 times the number of `"407"` plus the last digit. (Use `ord(ch) - ord("0")`.)', hi: 'Digits ki string ko recursively uski integer value mein badlo, poori string par `int` ke bina: `"4073"` ka number `"407"` ke number ka 10 guna plus aakhri digit hai. (`ord(ch) - ord("0")` use karo.)', sig: 'text_to_number(s)', one: true, forbid: NOLOOP.concat(['int', 'eval']),
    sol: c`def text_to_number(s):
    if s == "":
        return 0
    return 10 * text_to_number(s[:-1]) + ord(s[-1]) - ord("0")`, ref: c`def text_to_number(s):
    return int(s)`, gen: 'str(R.randint(0, 10**R.randint(1, 15)))', ex: ['text_to_number("4073") == 4073', 'text_to_number("007") == 7'] }),
  fn({ en: 'Multiply two positive integers using only `+` and `-`, recursively. (a × b = a + a × (b − 1).) The smaller number should decide how many calls are made.', hi: 'Do positive integers ko sirf `+` aur `-` se, recursively guna karo. (a × b = a + a × (b − 1).) Chhota number tay kare ki kitni calls hon.', sig: 'multiply(a, b)', forbid: NOLOOP.concat(['*', '/', 'sum']),
    sol: c`def multiply(a, b):
    if a < b:
        return multiply(b, a)            # keep the smaller number as the counter
    if b == 1:
        return a
    return a + multiply(a, b - 1)`, gen: '(R.randint(1, 10**6), R.randint(1, 300)) if R.random() < 0.5 else (R.randint(1, 300), R.randint(1, 10**6))', ex: ['multiply(6, 7) == 42', 'multiply(1, 9) == 9'] }),
  fn({ en: 'Compute x to the power n (n ≥ 0) with a **loop** that uses repeated squaring: go through the binary digits of n; square a running factor each round and multiply the answer by it when the current bit is 1. No recursion, no `**`, no `pow`. It must handle n = 10¹⁸ for x = 1 instantly.', hi: 'x ki power n (n ≥ 0) ek **loop** se nikaalo jo repeated squaring kare: n ke binary digits par chalo; har round factor ka square karo aur bit 1 ho to jawab ko usse guna karo. Recursion, `**`, `pow` nahi. x = 1 ke liye n = 10¹⁸ turant hona chahiye.', sig: 'power_loop(x, n)', forbid: ['**', 'pow'], big: '(1, 10**18)', limit: 1,
    sol: c`def power_loop(x, n):
    answer, factor = 1, x               # factor is x, x^2, x^4, x^8, ...
    while n > 0:
        if n % 2 == 1:
            answer *= factor
        factor *= factor
        n //= 2
    return answer`, gen: '(R.randint(-5, 9), R.randint(0, 60))', ex: ['power_loop(3, 5) == 243', 'power_loop(7, 0) == 1'] }),
  fn({ en: 'The list length is a power of two. In every round replace it by the sums of neighbours: item i becomes a[2i] + a[2i + 1]. Return the list of **all** rounds, starting with the original list and ending with the one-item list.', hi: 'List ki length 2 ki power hai. Har round mein use padosiyon ke jodon se badlo: item i banta hai a[2i] + a[2i + 1]. **Saare** rounds ki list return karo, asli list se shuru aur ek-item list par khatam.', sig: 'fold_rounds(nums)', one: true,
    sol: c`def fold_rounds(nums):
    if len(nums) == 1:
        return [nums]
    half = [nums[2 * i] + nums[2 * i + 1] for i in range(len(nums) // 2)]
    return [nums] + fold_rounds(half)`, gen: 'rand_list(R, 2 ** R.randint(0, 4))', ex: ['fold_rounds([1, 2, 3, 4]) == [[1, 2, 3, 4], [3, 7], [10]]', 'fold_rounds([5]) == [[5]]'] }),

  h('Practice: lists and strings', 'Practice: lists aur strings'),
  fn({ en: 'Return `(minimum, maximum)` of a non-empty list recursively, without loops and without calling `min(nums)` on the whole list: solve both halves and combine the two pairs.', hi: 'Non-empty list ka `(minimum, maximum)` recursively, loops ke bina aur poori list par `min(nums)` bulaye bina: dono aadhe hal karo aur dono jodiyan milao.', sig: 'both_ends(nums)', one: true, forbid: NOLOOP.concat(['sorted', 'sort', 'min(nums', 'max(nums']),
    sol: c`def both_ends(nums):
    if len(nums) == 1:
        return nums[0], nums[0]
    mid = len(nums) // 2
    lo1, hi1 = both_ends(nums[:mid])
    lo2, hi2 = both_ends(nums[mid:])
    return min(lo1, lo2), max(hi1, hi2)`, ref: c`def both_ends(nums):
    return min(nums), max(nums)`, gen: 'rand_list(R, R.randint(1, 12))', ex: ['both_ends([4, 9, 1, 7]) == (1, 9)', 'both_ends([3]) == (3, 3)'] }),
  fn({ en: 'Return `True` if the lowercase word has **more vowels than consonants**, using recursion (no loops, no `count`). Hint: a helper that returns the difference vowels − consonants.', hi: 'Agar lowercase word mein **consonants se zyada vowels** hon to `True`, recursion se (loops nahi, `count` nahi). Hint: helper jo farak vowels − consonants return kare.', sig: 'more_vowels(word)', one: true, forbid: NOLOOP.concat(['count', 'sum']),
    sol: c`def more_vowels(word):
    def diff(i):
        if i == len(word):
            return 0
        return (1 if word[i] in "aeiou" else -1) + diff(i + 1)
    return diff(0) > 0`, ref: c`def more_vowels(word):
    v = sum(ch in "aeiou" for ch in word)
    return v > len(word) - v`, gen: 'rand_str(R, R.randint(0, 10), "aeioubcdt")', ex: ['more_vowels("audio") is True', 'more_vowels("python") is False'] }),
  fn({ en: 'Rearrange the list so that all even values come before all odd values, **recursively and in place**: look at both ends; if the left is even move left on, if the right is odd move right on, otherwise swap. Return the list. Any order inside the two groups is accepted.', hi: 'List ko aise sajao ki saari even values saari odd values se pehle aayen, **recursively aur wahin**: dono sire dekho; left even ho to left aage, right odd ho to right peeche, warna swap. List return karo. Dono groups ke andar koi bhi kram chalega.', sig: 'evens_first(nums)', one: true, forbid: NOLOOP.concat(['sorted', 'sort']), mode: 'lambda g, w, a: isinstance(g, list) and sorted(g) == sorted(a[0]) and all(not (g[i] % 2 == 1 and g[i + 1] % 2 == 0) for i in range(len(g) - 1))',
    sol: c`def evens_first(nums):
    def go(lo, hi):
        if lo >= hi:
            return
        if nums[lo] % 2 == 0:
            go(lo + 1, hi)
        elif nums[hi] % 2 == 1:
            go(lo, hi - 1)
        else:
            nums[lo], nums[hi] = nums[hi], nums[lo]
            go(lo + 1, hi - 1)
    go(0, len(nums) - 1)
    return nums`, gen: 'rand_list(R, lo=0, hi=20)', ex: ['sorted(evens_first([1, 2, 3, 4])[:2]) == [2, 4]', 'evens_first([]) == []'] }),
  fn({ en: 'Rearrange the unsorted list so that all values ≤ k come before all values > k, recursively, in O(n). Return the list; any order inside the groups is fine. (This is the heart of quick sort.)', hi: 'Unsorted list ko aise sajao ki saari values ≤ k saari values > k se pehle aayen, recursively, O(n) mein. List return karo; groups ke andar koi bhi kram. (Yahi quick sort ka dil hai.)', sig: 'small_first(nums, k)', forbid: NOLOOP.concat(['sorted', 'sort']), mode: 'lambda g, w, a: isinstance(g, list) and sorted(g) == sorted(a[0]) and all(not (g[i] > a[1] and g[i + 1] <= a[1]) for i in range(len(g) - 1))',
    sol: c`def small_first(nums, k):
    def go(lo, hi):
        if lo >= hi:
            return
        if nums[lo] <= k:
            go(lo + 1, hi)
        elif nums[hi] > k:
            go(lo, hi - 1)
        else:
            nums[lo], nums[hi] = nums[hi], nums[lo]
            go(lo + 1, hi - 1)
    go(0, len(nums) - 1)
    return nums`, gen: '(rand_list(R), R.randint(-20, 20))', ex: ['sorted(small_first([9, 1, 8, 2], 5)[:2]) == [1, 2]'] }),
  fn({ en: 'The list holds different integers in increasing order. Find two of them that add up to k and return them as `(smaller, larger)`, or `None`. Recursively: compare the sum of the two ends with k and drop one end. O(n). (Any correct pair is accepted.)', hi: 'List mein alag integers badhte kram mein hain. Do aise dhoondho jinka jod k ho, `(chhota, bada)` return karo, ya `None`. Recursively: dono siron ka jod k se compare karo aur ek sira chhodo. O(n). (Koi bhi sahi jodi chalegi.)', sig: 'pair_for(nums, k)', forbid: NOLOOP, mode: 'lambda g, w, a: (g is None and w is None) or (w is not None and isinstance(g, tuple) and len(g) == 2 and g[0] < g[1] and g[0] in a[0] and g[1] in a[0] and sum(g) == a[1])',
    sol: c`def pair_for(nums, k):
    def go(lo, hi):
        if lo >= hi:
            return None
        s = nums[lo] + nums[hi]
        if s == k:
            return nums[lo], nums[hi]
        return go(lo + 1, hi) if s < k else go(lo, hi - 1)
    return go(0, len(nums) - 1)`, gen: '(sorted(R.sample(range(30), R.randint(0, 9))), R.randint(1, 55))', ex: ['pair_for([1, 4, 6, 9], 10) in [(1, 9), (4, 6)]', 'pair_for([1, 2], 9) is None'] }),

  h('Practice: the ruler and the towers', 'Practice: ruler aur towers'),
  fn({ en: 'A ruler interval with centre tick length c is drawn as: interval c − 1, one tick of c dashes, interval c − 1 (nothing for c = 0). Return the **total number of dashes** for c with a formula, no loop and no recursion. Hint: small values are 1, 4, 11, 26, …; compare with 2^(c+1).', hi: 'Centre tick length c wala ruler interval aise banta hai: interval c − 1, c dashes ki ek tick, interval c − 1 (c = 0 par kuch nahi). c ke liye **kul dashes** formula se return karo, loop aur recursion nahi. Hint: chhoti values 1, 4, 11, 26, … hain; 2^(c+1) se compare karo.', sig: 'ruler_dashes(c)', one: true, forbid: NOLOOP.concat(['sum']),
    sol: c`def ruler_dashes(c):
    return 2 ** (c + 1) - c - 2`, ref: c`def ruler_dashes(c):
    return 0 if c == 0 else 2 * ruler_dashes(c - 1) + c`, gen: 'R.randint(0, 20)', ex: ['ruler_dashes(3) == 11', 'ruler_dashes(0) == 0'] }),
  fn({ en: 'Return the list of tick lengths of the same ruler interval **without recursion**. Count i from 0 to 2ᶜ − 2: the tick length is one more than the number of 1-bits at the end of i in binary (i = 0111₂ gives 4).', hi: 'Usi ruler interval ki tick lengths ki list **recursion ke bina** return karo. i ko 0 se 2ᶜ − 2 tak gino: tick length, binary mein i ke ant ke 1-bits ki ginti se ek zyada hai (i = 0111₂ se 4).', sig: 'ruler_ticks(c)', one: true,
    sol: c`def ruler_ticks(c):
    out = []
    for i in range(2 ** c - 1):
        ones = 0
        while i % 2 == 1:                 # count the 1s at the end
            ones += 1
            i //= 2
        out.append(ones + 1)
    return out`, ref: c`def ruler_ticks(c):
    return [] if c == 0 else ruler_ticks(c - 1) + [c] + ruler_ticks(c - 1)`, gen: 'R.randint(0, 9)', ex: ['ruler_ticks(3) == [1, 2, 1, 3, 1, 2, 1]', 'ruler_ticks(0) == []'] }),
  fn({ en: 'Check a Towers of Hanoi solution. Disks 1 (small) to n (big) start on peg `"A"`. `moves` is a list of `(from, to)` pegs. Return `True` only if every move takes a disk from a non-empty peg and never puts it on a smaller disk, **and** at the end all disks are on `"C"`.', hi: 'Towers of Hanoi ka solution jaancho. Disks 1 (chhoti) se n (badi) peg `"A"` par shuru hoti hain. `moves` `(from, to)` pegs ki list hai. `True` tabhi jab har move non-empty peg se disk le aur kabhi chhoti disk par na rakhe, **aur** ant mein saari disks `"C"` par hon.', sig: 'hanoi_ok(n, moves)',
    sol: c`def hanoi_ok(n, moves):
    pegs = {"A": list(range(n, 0, -1)), "B": [], "C": []}
    for a, b in moves:
        if not pegs[a]:
            return False
        disk = pegs[a].pop()
        if pegs[b] and pegs[b][-1] < disk:
            return False                     # a bigger disk on a smaller one
        pegs[b].append(disk)
    return len(pegs["C"]) == n`, gen: '(lambda sol: (lambda n: (lambda m: (n, m if R.random() < 0.5 else (lambda k: m[:k] + [(R.choice("ABC"), R.choice("ABC"))] + m[k + 1:])(R.randrange(len(m)))))(sol(sol, n, "A", "B", "C")))(R.randint(1, 4)))(lambda f, n, a, b, c: [] if n == 0 else f(f, n - 1, a, c, b) + [(a, c)] + f(f, n - 1, b, a, c))', ex: ['hanoi_ok(2, [("A", "B"), ("A", "C"), ("B", "C")]) is True', 'hanoi_ok(2, [("A", "C"), ("A", "C")]) is False'] }),
  fn({ en: 'The best solution moves n disks from A to C (recursively: n − 1 disks to B, the biggest to C, n − 1 disks to C). Return the pegs `(A, B, C)` after the first `k` moves, each a list from bottom to top.', hi: 'Sabse accha solution n disks A se C le jaata hai (recursively: n − 1 disks B par, sabse badi C par, n − 1 disks C par). Pehli `k` moves ke baad pegs `(A, B, C)` return karo, har ek neeche se upar ki list.', sig: 'hanoi_after(n, k)',
    sol: c`def hanoi_after(n, k):
    pegs = {"A": list(range(n, 0, -1)), "B": [], "C": []}

    def moves(m, src, spare, dst):           # a generator: we only take what we need
        if m > 0:
            yield from moves(m - 1, src, dst, spare)
            yield src, dst
            yield from moves(m - 1, spare, src, dst)

    for _, (a, b) in zip(range(k), moves(n, "A", "B", "C")):
        pegs[b].append(pegs[a].pop())
    return pegs["A"], pegs["B"], pegs["C"]`, gen: '(lambda n: (n, R.randint(0, 2 ** n - 1)))(R.randint(1, 7))', ex: ['hanoi_after(3, 0) == ([3, 2, 1], [], [])', 'hanoi_after(3, 4) == ([], [2, 1], [3])', 'hanoi_after(3, 7) == ([], [], [3, 2, 1])'] }),

  h('Practice: puzzles and folders', 'Practice: puzzles aur folders'),
  fn({ en: '**Letter sums.** Each letter stands for a different digit, and no number starts with 0. Return all solutions of `a + b = c` as a sorted list of number triples. Example: TO + GO = OUT. (There are at most 6 different letters: try every ordered choice of digits.)', hi: '**Letter sums.** Har letter alag digit hai, aur koi number 0 se shuru nahi hota. `a + b = c` ke saare solutions number triples ki sorted list mein return karo. Example: TO + GO = OUT. (Zyada se zyada 6 alag letters hain: digits ka har ordered chunaav try karo.)', sig: 'solve_letters(a, b, c)', n: 6,
    sol: c`from itertools import permutations

def solve_letters(a, b, c):
    letters = sorted(set(a + b + c))
    first = {w[0] for w in (a, b, c)}
    weight = dict.fromkeys(letters, 0)       # how much one unit of the letter adds to a + b - c
    for w, sign in ((a, 1), (b, 1), (c, -1)):
        for place, ch in enumerate(reversed(w)):
            weight[ch] += sign * 10 ** place
    factors = [weight[ch] for ch in letters]
    found = []
    for digits in permutations(range(10), len(letters)):
        if sum(f * d for f, d in zip(factors, digits)) == 0:
            value = dict(zip(letters, digits))
            if all(value[ch] != 0 for ch in first):
                num = lambda w: int("".join(str(value[ch]) for ch in w))
                found.append((num(a), num(b), num(c)))
    return sorted(found)`, gen: 'R.choice([("TO", "GO", "OUT"), ("I", "BB", "ILL"), ("AS", "A", "MOM"), ("SO", "SO", "TOO"), ("AB", "BA", "CC"), ("ME", "ME", "BEE")])', ex: ['solve_letters("TO", "GO", "OUT") == [(21, 81, 102)]', 'solve_letters("I", "BB", "ILL") == [(1, 99, 100)]'] }),
  fn({ en: `A folder is a dict: names map to another dict (a sub-folder) or to a number (a file size). Return the paths of all **files** called \`name\`, joined with "/", in the order you meet them. For the folder \`${TREE}\` and "a.txt" the answer is \`["notes/a.txt", "notes/old/a.txt", "a.txt"]\`.`, hi: `Folder ek dict hai: naam kisi doosre dict (sub-folder) ya number (file size) se jude hain. \`name\` naam ki saari **files** ke paths, "/" se jude, milne ke kram mein return karo. Folder \`${TREE}\` aur "a.txt" ke liye jawab \`["notes/a.txt", "notes/old/a.txt", "a.txt"]\` hai.`, sig: 'find_files(folder, name)',
    sol: c`def find_files(folder, name):
    found = []

    def visit(f, path):
        for entry, item in f.items():
            if isinstance(item, dict):
                visit(item, path + entry + "/")
            elif entry == name:
                found.append(path + entry)

    visit(folder, "")
    return found`, gen: `(${TREE_GEN}, "a.txt")`, n: 40, ex: [`find_files(${TREE}, "b.txt") == ["notes/old/b.txt"]`, 'find_files({}, "x") == []'] }),
  fn({ en: 'Write a **generator** `walk(folder, path)` for the same kind of folder. For the folder itself and then for every folder inside it (depth first, in order) it yields `(path, [names of sub-folders], [names of files])`. A sub-folder\'s path is its parent\'s path + "/" + its name. (Python\'s `os.walk` works like this on a real disk.)', hi: 'Usi tarah ke folder ke liye **generator** `walk(folder, path)` likho. Khud folder ke liye aur phir uske andar ke har folder ke liye (depth first, kram se) wo `(path, [sub-folders ke naam], [files ke naam])` yield kare. Sub-folder ka path parent ka path + "/" + uska naam. (Python ka `os.walk` asli disk par aise hi kaam karta hai.)', sig: 'run(folder)', one: true,
    ...withRun(c`def walk(folder, path):
    pass`, c`def walk(folder, path):
    folders = [n for n, item in folder.items() if isinstance(item, dict)]
    files = [n for n, item in folder.items() if not isinstance(item, dict)]
    yield path, folders, files
    for n in folders:
        yield from walk(folder[n], path + "/" + n)     # pass on everything the smaller walk yields`, c`def run(folder):
    import inspect
    g = walk(folder, "home")
    if not inspect.isgenerator(g):
        return "walk must be a generator (use yield)"
    return list(g)`), gen: TREE_GEN, n: 40, ex: ['run({"x": 1, "d": {"y": 2}}) == [("home", ["d"], ["x"]), ("home/d", [], ["y"])]'] }),
);
