// Python › Advanced Python › 6. Measuring and improving speed and memory. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'performance',
  title: { en: 'Performance: measuring speed and memory, and making code faster', hi: 'Performance: speed aur memory naapna, aur code tez banana' },
  blocks: [
    { en: `Python is fast enough for most work, but sooner or later a script takes minutes instead of seconds, or a website page feels slow. The professional approach is always the same:

1. **Make it correct first** (with tests).
2. **Measure** where the time actually goes: programmers are famously bad at guessing.
3. **Fix the biggest cause**, usually by choosing a better **algorithm or data structure**, not by micro-tweaks.
4. **Measure again** and stop when it's fast enough.

| Tool | Measures | Use |
|---|---|---|
| \`time.perf_counter()\` | wall-clock time of a block | quick checks, logging how long a job took |
| \`timeit\` | a small snippet run many times | comparing two ways of doing something |
| \`cProfile\` + \`pstats\` | every function: calls and time | finding the slow part of a whole program |
| \`sys.getsizeof\`, \`tracemalloc\` | memory of an object / of the program | memory problems with big data |

| Speed-up | Example |
|---|---|
| **Better algorithm** (Big-O) | O(n²) nested loops → O(n) with a set or dict |
| **Right data structure** | \`in\` on a set/dict is O(1); \`deque\` for queues; \`heapq\` for top-k; \`bisect\` for sorted lists |
| **Don't repeat work** | cache results with \`functools.lru_cache\`/\`cache\`; move work out of loops |
| **Use built-ins** | \`sum\`, \`sorted\`, \`min\`/\`max\`, \`Counter\`, \`"".join\`, comprehensions run in C |
| **Process lazily** | generators instead of huge lists save memory |
| **Vectorise** | NumPy/pandas operations instead of Python loops (often 10–100× faster) |
| **Go parallel or compiled** | multiprocessing, Numba, Cython, PyPy, or rewrite a hot spot in C/Rust |

**Where this matters in industry:** web backends with thousands of requests a second, data pipelines over millions of rows, ML feature engineering, trading systems, coding interviews (every LeetCode problem has time limits) and competitive programming.`,
      hi: `Python zyaadatar kaam ke liye kaafi tez hai, par kabhi na kabhi script seconds ki jagah minutes leti hai, ya website ka page dheema lagta hai. Professional tareeka hamesha ek:

1. **Pehle sahi banao** (tests ke saath).
2. **Naapo** ki samay asal mein kahan jaa raha hai: programmers andaaza lagane mein mashhoor roop se kharab hain.
3. **Sabse bada kaaran theek karo**, aam taur par behtar **algorithm ya data structure** chun kar, chhote-mote badlaav se nahi.
4. **Phir naapo** aur kaafi tez hone par ruko.

| Tool | Kya naapta hai | Use |
|---|---|---|
| \`time.perf_counter()\` | block ka wall-clock samay | jaldi check, kaam ka samay log karna |
| \`timeit\` | chhota snippet kai baar chala kar | kuch karne ke do tareekon ki tulna |
| \`cProfile\` + \`pstats\` | har function: calls aur samay | poore program ka dheema hissa dhoondhna |
| \`sys.getsizeof\`, \`tracemalloc\` | object / program ki memory | bade data ke saath memory problems |

| Speed-up | Example |
|---|---|
| **Behtar algorithm** (Big-O) | O(n²) nested loops → set ya dict se O(n) |
| **Sahi data structure** | set/dict par \`in\` O(1); queues ke liye \`deque\`; top-k ke liye \`heapq\`; sorted lists ke liye \`bisect\` |
| **Kaam mat dohraao** | \`functools.lru_cache\`/\`cache\` se results cache karo; kaam loops se bahar nikaalo |
| **Built-ins use karo** | \`sum\`, \`sorted\`, \`min\`/\`max\`, \`Counter\`, \`"".join\`, comprehensions C mein chalte hain |
| **Aalas se process** | badi lists ki jagah generators memory bachate hain |
| **Vectorise** | Python loops ki jagah NumPy/pandas operations (aksar 10–100× tez) |
| **Parallel ya compiled** | multiprocessing, Numba, Cython, PyPy, ya garam hissa C/Rust mein dobara likho |

**Industry mein kahan zaroori:** hazaaron requests per second wale web backends, laakhon rows par data pipelines, ML feature engineering, trading systems, coding interviews (har LeetCode problem ki time limit hoti hai) aur competitive programming.` },

    { h: { en: 'Measuring time', hi: 'Samay naapna' } },
    { title: { en: 'perf_counter, timeit, and the power of a better algorithm', hi: 'perf_counter, timeit, aur behtar algorithm ki taaqat' },
      code: c`import time
import timeit

items = list(range(100_000))
as_set = set(items)
t_list = timeit.timeit(lambda: 99_999 in items, number=200)
t_set = timeit.timeit(lambda: 99_999 in as_set, number=200)
print(t_set < t_list, t_list / t_set > 100)

start = time.perf_counter()
total = sum(i * i for i in range(1_000_000))
elapsed = time.perf_counter() - start
print(total, f"took {elapsed:.3f} s" if elapsed > 0 else "")

def has_duplicate_slow(nums):            # O(n²): compares every pair
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False

def has_duplicate_fast(nums):            # O(n): a set drops duplicates
    return len(set(nums)) != len(nums)

data = list(range(2000))
slow = timeit.timeit(lambda: has_duplicate_slow(data), number=1)
fast = timeit.timeit(lambda: has_duplicate_fast(data), number=1)
print(has_duplicate_slow(data), has_duplicate_fast(data), slow > 10 * fast)` },
    { how: { en: `- **Lines 6–7** \`timeit.timeit(func, number=200)\` runs the function 200 times and returns the **total seconds**. Searching a list checks items one by one (O(n)); a set jumps straight to the answer with hashing (O(1)) → True True: the set is over 100× faster here, and the gap grows with the data.
- **Lines 10–13** \`perf_counter()\` is a high-resolution clock for measuring durations (don't use \`time.time()\` for that) → 333332833333500000 and the time it took (different on every computer, so compare times only on the same machine).
- **Lines 15–24** the same question answered two ways. With 2000 numbers the slow one makes about 2 million comparisons; the fast one about 2000 steps → False False True. Double the data and the slow one gets **4×** slower, the fast one only 2×.
- In a notebook (Jupyter/Colab) you can simply write \`%timeit expression\`.`,
      hi: `- **Line 6–7** \`timeit.timeit(func, number=200)\` function ko 200 baar chala kar **kul seconds** lautata hai. List mein khojna items ek-ek karke jaanchta hai (O(n)); set hashing se seedha jawab par pahunchta hai (O(1)) → True True: yahan set 100× se zyada tez, aur data ke saath antar badhta hai.
- **Line 10–13** \`perf_counter()\` samay naapne ki high-resolution ghadi hai (iske liye \`time.time()\` mat use karo) → 333332833333500000 aur laga samay (har computer par alag, isliye samay sirf ek hi machine par compare karo).
- **Line 15–24** ek hi sawaal do tarah se. 2000 numbers ke saath dheema wala lagbhag 20 laakh comparisons karta hai; tez wala lagbhag 2000 kadam → False False True. Data dugna karo to dheema **4×** dheema hota hai, tez sirf 2×.
- Notebook (Jupyter/Colab) mein bas \`%timeit expression\` likh sakte ho.` } },

    { h: { en: 'Profiling: where does the time go?', hi: 'Profiling: samay kahan jaata hai?' } },
    { title: { en: 'cProfile and pstats', hi: 'cProfile aur pstats' },
      code: c`import cProfile
import io
import pstats

def parse(lines):
    return [line.split(",") for line in lines]

def total_of(rows):
    total = 0
    for r in rows:
        total += sum(int(x) for x in r)
    return total

def report():
    rows = parse(["1,2,3"] * 20000)
    return total_of(rows)

prof = cProfile.Profile()
prof.enable()
result = report()
prof.disable()

out = io.StringIO()
stats = pstats.Stats(prof, stream=out).sort_stats("cumulative")
stats.print_stats(5)                      # top 5 lines of the report
print(result)
calls = {key[2]: value[1] for key, value in stats.stats.items() if key[2] in ("parse", "total_of", "report")}
print(dict(sorted(calls.items())))
print("ncalls" in out.getvalue())` },
    { how: { en: `- **Lines 18–21** switch the profiler on, run the code, switch it off. (From a terminal: \`python -m cProfile -s cumulative my_script.py\` profiles a whole script.)
- **Lines 23–25** \`pstats\` sorts the results. The report has columns **ncalls** (how many calls), **tottime** (time inside the function itself), **cumtime** (including everything it called). Sort by \`"cumulative"\` to find the expensive branch, then by \`"tottime"\` to find the exact hot function.
- **Line 26** → 120000.
- **Line 28** the raw numbers are in \`stats.stats\` → {'parse': 1, 'report': 1, 'total_of': 1}: each called once. In this program the report would show that most time is in \`total_of\`'s generator and \`int()\`: those 60000 conversions are the thing to optimise (for example with NumPy or by converting once while parsing).
- Visual tools: **snakeviz** draws the profile as a chart; **line_profiler** times every line; **py-spy** profiles a running program without changing it.`,
      hi: `- **Line 18–21** profiler on karo, code chalao, off karo. (Terminal se: \`python -m cProfile -s cumulative my_script.py\` poori script profile karta hai.)
- **Line 23–25** \`pstats\` results sort karta hai. Report ke columns: **ncalls** (kitni calls), **tottime** (sirf function ke andar ka samay), **cumtime** (uske bulaye sab samet). Mehngi shaakha dhoondhne ke liye \`"cumulative"\` se sort karo, phir garam function ke liye \`"tottime"\` se.
- **Line 26** → 120000.
- **Line 28** kachche numbers \`stats.stats\` mein → {'parse': 1, 'report': 1, 'total_of': 1}: har ek ek baar bula. Is program mein report dikhati ki zyaadatar samay \`total_of\` ke generator aur \`int()\` mein hai: wo 60000 conversions hi optimise karne ki cheez hain (jaise NumPy se ya parse karte waqt ek hi baar badal kar).
- Visual tools: **snakeviz** profile ko chart banata hai; **line_profiler** har line ka samay deta hai; **py-spy** chalte program ko bina badle profile karta hai.` } },

    { h: { en: 'Caching, heaps, bisect, deque and memory', hi: 'Caching, heaps, bisect, deque aur memory' } },
    { title: { en: 'Standard-library tools that make code fast', hi: 'Code tez banane wale standard-library tools' },
      code: c`from functools import lru_cache
from collections import deque
import bisect
import heapq
import sys
import tracemalloc

calls = 0

@lru_cache(maxsize=None)
def ways(n):                      # ways to climb n stairs taking 1 or 2 steps
    global calls
    calls += 1
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)

print(ways(80), calls, ways.cache_info())

scores = [56, 91, 78, 99, 64, 85, 72]
print(heapq.nlargest(3, scores), heapq.nsmallest(2, scores))

ranks = [10, 20, 30, 40]
bisect.insort(ranks, 25)
print(ranks, bisect.bisect_left(ranks, 30), bisect.bisect_right(ranks, 30))
grades, cut = "FDCBA", [40, 50, 60, 75]
print([grades[bisect.bisect(cut, m)] for m in [35, 40, 59, 74, 90]])

recent = deque(maxlen=3)
for x in range(6):
    recent.append(x)
print(recent)

print(sys.getsizeof([0] * 1000) > sys.getsizeof(range(1000)), sys.getsizeof(x for x in range(10**6)) < 1000)
tracemalloc.start()
big = [str(i) * 10 for i in range(10000)]
current, peak = tracemalloc.get_traced_memory()
tracemalloc.stop()
print(peak > 100_000)` },
    { how: { en: `- **Lines 10–18** without the cache, \`ways(80)\` would make about 10¹⁷ calls (it would never finish). \`lru_cache\` remembers each answer, so each n is computed once → 37889062373143906 81 CacheInfo(hits=78, misses=81, maxsize=None, currsize=81). (\`functools.cache\` is the same with no size limit; \`maxsize=128\` keeps only the most recent results. Arguments must be hashable. This is **memoization**, the heart of dynamic programming.)
- **Line 21** \`heapq.nlargest/nsmallest\` find the top k in O(n log k) without sorting everything → [99, 91, 85] [56, 64].
- **Lines 23–25** \`bisect.insort\` inserts into a sorted list keeping it sorted; \`bisect_left\`/\`bisect_right\` binary-search the position (O(log n)) → [10, 20, 25, 30, 40] 3 4.
- **Lines 26–27** a classic trick: grade boundaries with \`bisect\` instead of a long if/elif → ['F', 'D', 'C', 'B', 'A'].
- **Lines 29–32** a \`deque\` with \`maxlen\` keeps only the last 3 items (a "recent items" buffer); appends and pops at both ends are O(1), while \`list.pop(0)\` is O(n) → deque([3, 4, 5], maxlen=3).
- **Line 34** a list of 1000 items uses far more memory than a \`range\`; a generator over a million numbers is tiny → True True.
- **Lines 35–39** \`tracemalloc\` measures memory used by Python while it runs → True (peak above 100 KB).`,
      hi: `- **Line 10–18** cache ke bina \`ways(80)\` lagbhag 10¹⁷ calls karta (kabhi khatam na hota). \`lru_cache\` har jawab yaad rakhta hai, isliye har n ek baar nikalta hai → 37889062373143906 81 CacheInfo(hits=78, misses=81, maxsize=None, currsize=81). (\`functools.cache\` bina size seema ke wahi hai; \`maxsize=128\` sirf haal ke results rakhta hai. Arguments hashable hone chahiye. Ye **memoization** hai, dynamic programming ka dil.)
- **Line 21** \`heapq.nlargest/nsmallest\` sab sort kiye bina O(n log k) mein top k dhoondhte hain → [99, 91, 85] [56, 64].
- **Line 23–25** \`bisect.insort\` sorted list mein sorted rakhte hue daalta hai; \`bisect_left\`/\`bisect_right\` binary search se jagah (O(log n)) → [10, 20, 25, 30, 40] 3 4.
- **Line 26–27** classic trick: lambi if/elif ki jagah \`bisect\` se grade seemayein → ['F', 'D', 'C', 'B', 'A'].
- **Line 29–32** \`maxlen\` wala \`deque\` sirf aakhri 3 items rakhta hai ("recent items" buffer); dono siron par append aur pop O(1), jabki \`list.pop(0)\` O(n) → deque([3, 4, 5], maxlen=3).
- **Line 34** 1000 items ki list \`range\` se kahin zyada memory leti hai; das laakh numbers par generator chhota sa → True True.
- **Line 35–39** \`tracemalloc\` chalte waqt Python ki memory naapta hai → True (peak 100 KB se upar).` } },
    { tip: { en: `**Micro-tips that are worth knowing (after the big wins):** build strings with \`"".join(parts)\` not \`+=\` in a loop; prefer comprehensions and built-ins to manual loops; look up attributes once outside a loop (\`append = out.append\`); use \`dict.get\`/\`defaultdict\` instead of try/except in hot loops where keys are often missing; read files line by line; and in pandas avoid \`iterrows\`, use column operations. Never sacrifice readability for a 2% gain.`,
      hi: `**Kaam ki chhoti tips (bade faayde ke baad):** loop mein \`+=\` ki jagah \`"".join(parts)\` se strings banao; haath ke loops ki jagah comprehensions aur built-ins; attributes loop ke bahar ek baar dekho (\`append = out.append\`); garam loops mein jahan keys aksar gayab hon wahan try/except ki jagah \`dict.get\`/\`defaultdict\`; files line by line padho; aur pandas mein \`iterrows\` se bacho, column operations use karo. 2% faayde ke liye padhne-laayakpan kabhi mat chhodo.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'Which lookup is O(1) on average?', hi: 'Average mein kaunsa lookup O(1) hai?' }, options: ['x in a_set', 'x in a_list', 'a_list.index(x)', 'sorted(a_list)'], answer: 0, why: { en: 'Sets and dicts use hashing.', hi: 'Sets aur dicts hashing use karte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import heapq\nprint(heapq.nlargest(2, [5, 1, 9, 7]))', answer: '[9, 7]', out: true, why: { en: 'Top 2, biggest first.', hi: 'Top 2, sabse bada pehle.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import bisect\na = [1, 3, 5]\nbisect.insort(a, 4)\nprint(a, bisect.bisect_left(a, 5))', answer: '[1, 3, 4, 5] 3', out: true, why: { en: 'Inserted in order; 5 is at index 3.', hi: 'Kram mein daala; 5 index 3 par.' } },
      { q: { en: 'A function is called 1000 times with the same few arguments and is slow. The best first fix?', hi: 'Ek function wahi kuch arguments ke saath 1000 baar bulaya jaata hai aur dheema hai. Pehla behtar sudhaar?' }, options: [{ en: 'Cache it with functools.lru_cache', hi: 'functools.lru_cache se cache karo' }, { en: 'Rename variables to shorter names', hi: 'Variables ke naam chhote karo' }, { en: 'Add more comments', hi: 'Aur comments jodo' }], answer: 0, why: { en: 'Don\'t repeat work.', hi: 'Kaam mat dohraao.' } },
      { q: { en: 'In a cProfile report, which column includes time spent in functions it called?', hi: 'cProfile report mein kaunsa column bulaye gaye functions ka samay bhi jodta hai?' }, options: ['cumtime', 'tottime', 'ncalls'], answer: 0, why: { en: 'tottime is only the function itself.', hi: 'tottime sirf function khud.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `time_it(func, *args, repeat=5)` that calls `func(*args)` `repeat` times using `time.perf_counter` and returns `(result, best_seconds)` where best_seconds is the fastest single run.', hi: '`time_it(func, *args, repeat=5)` likho jo `time.perf_counter` se `func(*args)` ko `repeat` baar bulaye aur `(result, best_seconds)` lautaye jahan best_seconds sabse tez ek run ho.' }, starter: 'import time\n\ndef time_it(func, *args, repeat=5):\n    pass\n',
      test: c`import time
calls = []
def f(x):
    calls.append(x); time.sleep(0.01); return x * 2
r, best = time_it(f, 21, repeat=3)
assert r == 42 and len(calls) == 3 and 0.009 < best < 0.5`, solution: 'import time\n\ndef time_it(func, *args, repeat=5):\n    best = float("inf")\n    result = None\n    for _ in range(repeat):\n        start = time.perf_counter()\n        result = func(*args)\n        best = min(best, time.perf_counter() - start)\n    return result, best' } },
    { exercise: { task: { en: 'Write a decorator `timed` that stores the duration of the last call in `wrapper.last_seconds` (a float) and returns the function\'s result unchanged. Keep the name with `functools.wraps`.', hi: 'Decorator `timed` likho jo aakhri call ka samay `wrapper.last_seconds` (float) mein rakhe aur function ka result bina badle lautaye. `functools.wraps` se naam bachao.' }, starter: 'import time\nfrom functools import wraps\n\ndef timed(func):\n    pass\n',
      test: c`import time
@timed
def nap(t):
    time.sleep(t); return "done"
assert nap(0.02) == "done" and 0.015 < nap.last_seconds < 0.5 and nap.__name__ == "nap"`, solution: 'import time\nfrom functools import wraps\n\ndef timed(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        result = func(*args, **kwargs)\n        wrapper.last_seconds = time.perf_counter() - start\n        return result\n    return wrapper' } },
    { exercise: { task: { en: 'Make it O(n): `common_items(a, b)` returns the sorted list of values that appear in both lists (no duplicates). Don\'t use nested loops or `in` on a list.', hi: 'O(n) banao: `common_items(a, b)` dono lists mein aane wali values ki sorted list lautaye (bina duplicates). Nested loops ya list par `in` mat use karo.' }, starter: 'def common_items(a, b):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert src.count("for ") <= 1
assert common_items([3, 1, 2, 3, 9], [9, 3, 7, 3]) == [3, 9] and common_items(list(range(200000)), list(range(100000, 300000)))[:2] == [100000, 100001]`, solution: 'def common_items(a, b):\n    return sorted(set(a) & set(b))' } },
    { exercise: { task: { en: 'Two Sum in O(n): return the indices `[i, j]` (i < j) of the two numbers that add up to `target`, using a dict of value → index seen so far. ([LeetCode 1](https://leetcode.com/problems/two-sum/))', hi: 'O(n) mein Two Sum: `target` tak judne wale do numbers ke indices `[i, j]` (i < j) lautao, ab tak dekhe value → index ke dict se. ([LeetCode 1](https://leetcode.com/problems/two-sum/))' }, starter: 'def two_sum(nums, target):\n    pass\n',
      test: c`import linecache
assert "".join(linecache.getlines("main.py")).count("for ") <= 1
assert two_sum([2, 7, 11, 15], 9) == [0, 1] and two_sum([3, 2, 4], 6) == [1, 2] and two_sum([3, 3], 6) == [0, 1]
big = list(range(200000))
assert two_sum(big, 399997) == [199998, 199999]`, solution: 'def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen:\n            return [seen[target - x], i]\n        seen[x] = i' } },
    { exercise: { task: { en: 'Memoize: write `grid_paths(r, c)` = number of ways to go from the top-left to the bottom-right of an r × c grid moving only right or down, recursively with `@lru_cache` (paths(r, c) = paths(r-1, c) + paths(r, c-1); a single row or column has 1 path). ([LeetCode 62](https://leetcode.com/problems/unique-paths/))', hi: 'Memoize: `grid_paths(r, c)` likho = r × c grid ke upar-baayein se neeche-daayein sirf daayein ya neeche chal kar jaane ke tareeke, `@lru_cache` ke saath recursion se (paths(r, c) = paths(r-1, c) + paths(r, c-1); ek row ya column mein 1 path). ([LeetCode 62](https://leetcode.com/problems/unique-paths/))' }, starter: 'from functools import lru_cache\n\ndef grid_paths(r, c):\n    pass\n',
      test: c`import linecache
assert "lru_cache" in "".join(l for l in linecache.getlines("main.py") if l.strip().startswith("@"))
assert grid_paths(3, 7) == 28 and grid_paths(3, 2) == 3 and grid_paths(1, 1) == 1 and grid_paths(18, 18) == 2333606220`, solution: 'from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef grid_paths(r, c):\n    if r == 1 or c == 1:\n        return 1\n    return grid_paths(r - 1, c) + grid_paths(r, c - 1)' } },
    { exercise: { task: { en: 'Write `cache_stats(n)` that clears the cache of the given memoized `fib`, calls `fib(n)`, and returns `(fib(n), hits, misses)` from `fib.cache_info()`.', hi: '`cache_stats(n)` likho jo diye memoized `fib` ka cache saaf kare, `fib(n)` bulaye, aur `fib.cache_info()` se `(fib(n), hits, misses)` lautaye.' }, starter: 'from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\ndef cache_stats(n):\n    pass\n',
      test: c`assert cache_stats(10) == (55, 8, 11) and cache_stats(30) == (832040, 28, 31)`, solution: 'from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\ndef cache_stats(n):\n    fib.cache_clear()\n    value = fib(n)\n    info = fib.cache_info()\n    return value, info.hits, info.misses' } },
    { exercise: { task: { en: 'Top-k without sorting everything: `top_k_frequent(words, k)` returns the k most common words, most common first (ties alphabetical), using `Counter` and `heapq.nsmallest` with key `(-count, word)`. ([LeetCode 692](https://leetcode.com/problems/top-k-frequent-words/))', hi: 'Sab sort kiye bina top-k: `top_k_frequent(words, k)` k sabse aam shabd lautaye, sabse aam pehle (barabari alphabetical), `Counter` aur key `(-count, word)` wale `heapq.nsmallest` se. ([LeetCode 692](https://leetcode.com/problems/top-k-frequent-words/))' }, starter: 'import heapq\nfrom collections import Counter\n\ndef top_k_frequent(words, k):\n    pass\n',
      test: c`import linecache
assert "heapq" in "".join(linecache.getlines("main.py")) and "sorted(" not in "".join(linecache.getlines("main.py"))
assert top_k_frequent(["i", "love", "code", "i", "love", "python"], 2) == ["i", "love"]
assert top_k_frequent(["the", "day", "is", "sunny", "the", "the", "the", "sunny", "is", "is"], 4) == ["the", "is", "sunny", "day"]`, solution: 'import heapq\nfrom collections import Counter\n\ndef top_k_frequent(words, k):\n    counts = Counter(words)\n    return heapq.nsmallest(k, counts, key=lambda w: (-counts[w], w))' } },
    { exercise: { task: { en: 'Kth largest in a stream: write class `KthLargest(k, nums)` with `add(val)` returning the current k-th largest value. Keep a min-heap of size k with `heapq`. ([LeetCode 703](https://leetcode.com/problems/kth-largest-element-in-a-stream/))', hi: 'Stream mein kth sabse bada: class `KthLargest(k, nums)` likho jiska `add(val)` abhi ka k-va sabse bada value lautaye. `heapq` se size k ka min-heap rakho. ([LeetCode 703](https://leetcode.com/problems/kth-largest-element-in-a-stream/))' }, starter: 'import heapq\n\nclass KthLargest:\n    def __init__(self, k, nums):\n        pass\n\n    def add(self, val):\n        pass\n',
      test: c`kl = KthLargest(3, [4, 5, 8, 2])
assert [kl.add(v) for v in [3, 5, 10, 9, 4]] == [4, 5, 5, 8, 8]
k1 = KthLargest(1, [])
assert [k1.add(v) for v in [-3, -2, -4, 0, 4]] == [-3, -2, -2, 0, 4]`, solution: 'import heapq\n\nclass KthLargest:\n    def __init__(self, k, nums):\n        self.k = k\n        self.heap = []\n        for n in nums:\n            self.add(n)\n\n    def add(self, val):\n        heapq.heappush(self.heap, val)\n        if len(self.heap) > self.k:\n            heapq.heappop(self.heap)\n        return self.heap[0]' } },
    { exercise: { task: { en: 'Write `grade(marks)` using `bisect` (no if/elif): below 33 → "F", 33–44 → "D", 45–59 → "C", 60–74 → "B", 75–89 → "A", 90+ → "A+". Then `grade_all(marks_list)` returning the list of grades.', hi: '`bisect` se (bina if/elif) `grade(marks)` likho: 33 se kam → "F", 33–44 → "D", 45–59 → "C", 60–74 → "B", 75–89 → "A", 90+ → "A+". Phir `grade_all(marks_list)` jo grades ki list lautaye.' }, starter: 'import bisect\n\ndef grade(marks):\n    pass\n\ndef grade_all(marks_list):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "bisect" in src and "elif" not in src
assert grade_all([0, 32, 33, 44, 45, 59, 60, 74, 75, 89, 90, 100]) == ["F", "F", "D", "D", "C", "C", "B", "B", "A", "A", "A+", "A+"]`, solution: 'import bisect\n\nCUTS = [33, 45, 60, 75, 90]\nGRADES = ["F", "D", "C", "B", "A", "A+"]\n\ndef grade(marks):\n    return GRADES[bisect.bisect_right(CUTS, marks)]\n\ndef grade_all(marks_list):\n    return [grade(m) for m in marks_list]' } },
    { exercise: { task: { en: 'Write `count_in_range(sorted_nums, lo, hi)` returning how many values `v` satisfy `lo <= v <= hi` in O(log n) with `bisect_left` and `bisect_right` (no loops).', hi: '`count_in_range(sorted_nums, lo, hi)` likho jo `bisect_left` aur `bisect_right` se O(log n) mein (bina loops) batae kitni values `lo <= v <= hi` hain.' }, starter: 'import bisect\n\ndef count_in_range(sorted_nums, lo, hi):\n    pass\n',
      test: c`import linecache
assert "for " not in "".join(linecache.getlines("main.py"))
nums = [1, 3, 3, 5, 8, 8, 8, 12]
assert count_in_range(nums, 3, 8) == 6 and count_in_range(nums, 4, 7) == 1 and count_in_range(nums, 13, 20) == 0 and count_in_range(list(range(10**6)), 10, 19) == 10`, solution: 'import bisect\n\ndef count_in_range(sorted_nums, lo, hi):\n    return bisect.bisect_right(sorted_nums, hi) - bisect.bisect_left(sorted_nums, lo)' } },
    { exercise: { task: { en: 'Moving average with a fixed window: write `moving_average(values, k)` returning the average of each window of k values (rounded to 2) in O(n) using a `deque(maxlen=k)` and a running sum (don\'t re-sum each window).', hi: 'Fixed window ka moving average: `moving_average(values, k)` likho jo k values ke har window ka average (2 round) O(n) mein lautaye, `deque(maxlen=k)` aur chalte jod se (har window dobara mat jodo).' }, starter: 'from collections import deque\n\ndef moving_average(values, k):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "deque" in src and "sum(" not in src
assert moving_average([1, 2, 3, 4, 5, 6], 3) == [2.0, 3.0, 4.0, 5.0] and moving_average([10, 20], 3) == [] and moving_average([5, 7], 1) == [5.0, 7.0]`, solution: 'from collections import deque\n\ndef moving_average(values, k):\n    window = deque(maxlen=k)\n    total = 0\n    out = []\n    for v in values:\n        if len(window) == k:\n            total -= window[0]\n        window.append(v)\n        total += v\n        if len(window) == k:\n            out.append(round(total / k, 2))\n    return out' } },
    { exercise: { task: { en: 'Prefix sums: write class `RangeSum(nums)` that pre-computes prefix sums once, so `query(i, j)` (sum of nums[i..j] inclusive) is O(1). ([LeetCode 303](https://leetcode.com/problems/range-sum-query-immutable/))', hi: 'Prefix sums: class `RangeSum(nums)` likho jo ek baar prefix sums pehle se nikaale, taaki `query(i, j)` (nums[i..j] ka jod, dono shaamil) O(1) ho. ([LeetCode 303](https://leetcode.com/problems/range-sum-query-immutable/))' }, starter: 'class RangeSum:\n    def __init__(self, nums):\n        pass\n\n    def query(self, i, j):\n        pass\n',
      test: c`import linecache, inspect
r = RangeSum([-2, 0, 3, -5, 2, -1])
assert r.query(0, 2) == 1 and r.query(2, 5) == -1 and r.query(0, 5) == -3 and r.query(3, 3) == -5
q = inspect.getsource(RangeSum.query)
assert "for " not in q and "sum(" not in q`, solution: 'class RangeSum:\n    def __init__(self, nums):\n        self.prefix = [0]\n        for n in nums:\n            self.prefix.append(self.prefix[-1] + n)\n\n    def query(self, i, j):\n        return self.prefix[j + 1] - self.prefix[i]' } },
    { exercise: { task: { en: 'Fix the slow string builder: `make_csv_line(values)` must join the values (converted with `str`) with commas using `"".join`/`",".join`, not `+=` in a loop.', hi: 'Dheema string builder theek karo: `make_csv_line(values)` values (`str` se badli) ko `",".join` se commas ke saath jode, loop mein `+=` se nahi.' }, starter: 'def make_csv_line(values):\n    line = ""\n    for v in values:\n        line += str(v) + ","\n    return line\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "+=" not in src and ".join(" in src
assert make_csv_line([1, "a", 2.5]) == "1,a,2.5" and make_csv_line([]) == "" and len(make_csv_line(range(100000))) == 588889`, solution: 'def make_csv_line(values):\n    return ",".join(str(v) for v in values)' } },
    { exercise: { task: { en: 'Profile it: write `most_called(func, *args)` that runs `func(*args)` under `cProfile.Profile`, and returns the name of the **Python** function (not a built-in, i.e. whose file name doesn\'t start with "~") with the most calls, from `pstats.Stats(prof).stats` (key = (file, line, name), value[1] = number of calls).', hi: 'Profile karo: `most_called(func, *args)` likho jo `cProfile.Profile` ke neeche `func(*args)` chalaye, aur `pstats.Stats(prof).stats` se sabse zyada calls wale **Python** function (built-in nahi, yaani jiski file name "~" se shuru na ho) ka naam lautaye (key = (file, line, name), value[1] = calls ki ginti).' }, starter: 'import cProfile\nimport pstats\n\ndef most_called(func, *args):\n    pass\n',
      test: c`def helper(x):
    return x * 2
def work(n):
    total = 0
    for i in range(n):
        total += helper(i)
    return total + len(str(n))
assert most_called(work, 500) == "helper"
def fact(n):
    return 1 if n < 2 else n * fact(n - 1)
assert most_called(fact, 30) == "fact"`, solution: 'import cProfile\nimport pstats\n\ndef most_called(func, *args):\n    prof = cProfile.Profile()\n    prof.enable()\n    func(*args)\n    prof.disable()\n    stats = pstats.Stats(prof).stats\n    python_funcs = {key: value for key, value in stats.items() if not key[0].startswith("~")}\n    best = max(python_funcs, key=lambda key: python_funcs[key][1])\n    return best[2]' } },
    { exercise: { task: { en: 'Memory: write `memory_report(n)` returning `(list_bytes, generator_bytes, range_bytes)` = `sys.getsizeof` of `[i * i for i in range(n)]`, `(i * i for i in range(n))` and `range(n)`. Then make `sum_squares(n)` compute the sum without building a list.', hi: 'Memory: `memory_report(n)` likho jo `(list_bytes, generator_bytes, range_bytes)` = `[i * i for i in range(n)]`, `(i * i for i in range(n))` aur `range(n)` ka `sys.getsizeof` lautaye. Phir `sum_squares(n)` bina list banaye jod nikaale.' }, starter: 'import sys\n\ndef memory_report(n):\n    pass\n\ndef sum_squares(n):\n    pass\n',
      test: c`import inspect
lb, gb, rb = memory_report(100000)
assert lb > 100 * gb and gb < 1000 and rb < 100
assert sum_squares(1000) == 332833500 and "[" not in inspect.getsource(sum_squares)`, solution: 'import sys\n\ndef memory_report(n):\n    return (\n        sys.getsizeof([i * i for i in range(n)]),\n        sys.getsizeof(i * i for i in range(n)),\n        sys.getsizeof(range(n)),\n    )\n\ndef sum_squares(n):\n    return sum(i * i for i in range(n))' } },
    { exercise: { task: { en: 'Vectorise: write `normalise(values)` returning a list of `(v - mean) / std` (population std, rounded to 3) using **NumPy** array operations with no Python loop or comprehension.', hi: 'Vectorise: `normalise(values)` likho jo `(v - mean) / std` (population std, 3 round) ki list lautaye, **NumPy** array operations se, bina Python loop ya comprehension ke.' }, starter: 'import numpy as np\n\ndef normalise(values):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "for " not in src and "np." in src
assert normalise([2, 4, 4, 4, 5, 5, 7, 9]) == [-1.5, -0.5, -0.5, -0.5, 0.0, 0.0, 1.0, 2.0]`, solution: 'import numpy as np\n\ndef normalise(values):\n    a = np.array(values, dtype=float)\n    return ((a - a.mean()) / a.std()).round(3).tolist()' } },
  ],
};
