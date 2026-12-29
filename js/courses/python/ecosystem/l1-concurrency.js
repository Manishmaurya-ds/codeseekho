// Python › Concurrency, the internet and packaging › 1. Threads, processes, the GIL, executors, locks and queues. Original lesson for CodeSeekho.
const c = String.raw;

const SYNC = c`from concurrent.futures import Future

class SyncExecutor:
    """Same interface as ThreadPoolExecutor, but runs each job immediately (works in the browser)."""
    def submit(self, fn, *args, **kwargs):
        f = Future()
        try:
            f.set_result(fn(*args, **kwargs))
        except Exception as e:
            f.set_exception(e)
        return f

    def map(self, fn, *iterables):
        return [fn(*args) for args in zip(*iterables)]

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        return False
`;

export default {
  id: 'concurrency',
  title: { en: 'Doing many things at once: threads, processes, the GIL, executors, locks and queues', hi: 'Ek saath kai kaam: threads, processes, GIL, executors, locks aur queues' },
  blocks: [
    { en: `A program that downloads 100 web pages one after another spends almost all its time **waiting** for the network. A program that resizes 10,000 photos keeps one CPU core at 100% while the other cores sit idle. **Concurrency** fixes both, but the right tool depends on what the program is waiting for.

| Term | Meaning |
|---|---|
| **Process** | a running program with its own memory. Processes don't share variables. |
| **Thread** | a line of execution **inside** a process. Threads share the same memory (fast, but risky). |
| **Concurrency** | making progress on several tasks by switching between them |
| **Parallelism** | literally running at the same moment on several CPU cores |
| **I/O-bound** | waiting for network, disk, database, user (downloads, API calls, web servers) |
| **CPU-bound** | busy calculating (image processing, simulations, parsing huge files, ML training in pure Python) |
| **GIL** (Global Interpreter Lock) | in standard CPython, only **one thread runs Python code at a time**. Threads still help I/O (the GIL is released while waiting) but don't speed up pure-Python calculations. Python 3.13 has an experimental "free-threaded" build without the GIL. |

| Tool | Best for | Notes |
|---|---|---|
| \`concurrent.futures.ThreadPoolExecutor\` | many I/O tasks (downloads, API calls) | simplest; shared memory |
| \`concurrent.futures.ProcessPoolExecutor\` / \`multiprocessing\` | CPU-heavy work on all cores | data is pickled between processes; needs \`if __name__ == "__main__":\` |
| \`asyncio\` (next lesson) | thousands of network connections in one thread | needs async libraries (aiohttp, async DB drivers) |
| NumPy, pandas, scikit-learn | number crunching | already run in C/C++ and many release the GIL, often parallel inside |

**Dangers of shared memory:** a **race condition** happens when two threads read-modify-write the same data and one update is lost; fix it with a **Lock**. A **deadlock** happens when two threads each hold a lock the other needs; fix it by always taking locks in the same order. **Queues** (\`queue.Queue\`) are the safe way to pass work between threads.

**Note for this website:** your code runs inside the browser (WebAssembly), which cannot start real threads or processes. Only the executors of \`concurrent.futures\` work here as well: they do their jobs one after the other. So the example that starts threads is marked to run on your computer, and the exercises use the same interfaces (\`Future\`, \`executor.submit/map\`, \`Lock\`, \`Queue\`) with a small executor that runs jobs immediately. Code written this way works unchanged with a real \`ThreadPoolExecutor\`.`,
      hi: `100 web pages ek ke baad ek download karne wala program lagbhag saara samay network ka **intezaar** karta hai. 10,000 photos resize karne wala program ek CPU core ko 100% par rakhta hai jabki baaki cores khaali baithe hain. **Concurrency** dono ko theek karti hai, par sahi tool is par tika hai ki program kiska intezaar kar raha hai.

| Shabd | Matlab |
|---|---|
| **Process** | apni memory wala chalta program. Processes variables share nahi karte. |
| **Thread** | process ke **andar** execution ki ek line. Threads same memory share karte hain (tez, par jokhim bhara). |
| **Concurrency** | kai kaamon ke beech badal-badal kar sab mein aage badhna |
| **Parallelism** | sach mein ek hi pal mein kai CPU cores par chalna |
| **I/O-bound** | network, disk, database, user ka intezaar (downloads, API calls, web servers) |
| **CPU-bound** | hisaab mein vyast (image processing, simulations, badi files parse karna, pure Python mein ML training) |
| **GIL** (Global Interpreter Lock) | standard CPython mein **ek waqt par ek hi thread Python code chalata hai**. Threads phir bhi I/O mein madad karte hain (intezaar ke dauraan GIL chhoot jaata hai) par pure-Python hisaab tez nahi karte. Python 3.13 mein GIL ke bina experimental "free-threaded" build hai. |

| Tool | Kiske liye best | Notes |
|---|---|---|
| \`concurrent.futures.ThreadPoolExecutor\` | kai I/O kaam (downloads, API calls) | sabse saral; saanjhi memory |
| \`concurrent.futures.ProcessPoolExecutor\` / \`multiprocessing\` | saare cores par CPU-bhaari kaam | processes ke beech data pickle hota hai; \`if __name__ == "__main__":\` chahiye |
| \`asyncio\` (agla lesson) | ek thread mein hazaaron network connections | async libraries chahiye (aiohttp, async DB drivers) |
| NumPy, pandas, scikit-learn | number crunching | pehle se C/C++ mein chalte hain, kai GIL chhodte hain, aksar andar parallel |

**Saanjhi memory ke khatre:** **race condition** tab hoti hai jab do threads ek hi data ko padh-badal-likhte hain aur ek update kho jaata hai; **Lock** se theek karo. **Deadlock** tab hota hai jab do threads ke paas wo lock ho jo doosre ko chahiye; locks hamesha ek hi kram mein lekar theek karo. **Queues** (\`queue.Queue\`) threads ke beech kaam bhejne ka surakshit tareeka hain.

**Is website ke liye note:** aapka code browser (WebAssembly) ke andar chalta hai, jo asli threads ya processes shuru nahi kar sakta. Sirf \`concurrent.futures\` ke executors yahan bhi chalte hain: woh kaam ek ke baad ek karte hain. Isliye threads shuru karne wala example apne computer par chalane ke liye mark hai, aur exercises wahi interfaces (\`Future\`, \`executor.submit/map\`, \`Lock\`, \`Queue\`) ek chhote executor ke saath use karti hain jo kaam turant chalata hai. Aise likha code asli \`ThreadPoolExecutor\` ke saath bina badle chalta hai.` },

    { h: { en: 'Threads and processes on your computer', hi: 'Apne computer par threads aur processes' } },
    { run: false, title: { en: 'Downloads with threads, number crunching with processes', hi: 'Threads se downloads, processes se number crunching' },
      code: c`import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor, as_completed

URLS = ["https://www.python.org", "https://pypi.org", "https://docs.python.org/3/"]

def fetch(url):
    with urllib.request.urlopen(url, timeout=10) as r:
        return url, len(r.read())

def count_primes(limit):                       # pure-Python CPU work
    return sum(all(n % d for d in range(2, int(n ** 0.5) + 1)) for n in range(2, limit))

if __name__ == "__main__":                     # required for processes on Windows and macOS
    start = time.perf_counter()
    with ThreadPoolExecutor(max_workers=8) as pool:
        futures = [pool.submit(fetch, u) for u in URLS]
        for f in as_completed(futures):        # results arrive as each finishes
            print(f.result())
    print(f"threads: {time.perf_counter() - start:.1f} s")   # ~ time of the slowest page, not the sum

    start = time.perf_counter()
    with ProcessPoolExecutor() as pool:        # one worker per CPU core by default
        print(sum(pool.map(count_primes, [50_000] * 4)))
    print(f"processes: {time.perf_counter() - start:.1f} s")  # ~4x faster on a 4-core laptop than a loop

# Lower-level tools
import threading
lock = threading.Lock()
total = 0
def add_many():
    global total
    for _ in range(100_000):
        with lock:                             # without the lock, updates can be lost
            total += 1
threads = [threading.Thread(target=add_many) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()                     # wait for all to finish
print(total)                                   # 400000` },
    { how: { en: `- **ThreadPoolExecutor** keeps a pool of worker threads. \`submit\` returns a **Future** (a box that will hold the result); \`as_completed\` yields futures as they finish; \`f.result()\` returns the value or re-raises the worker's exception. Downloading 3 pages takes about as long as the slowest one.
- **ProcessPoolExecutor** has the same interface but runs separate Python processes, so CPU work really runs in parallel. Arguments and results are **pickled**, so they must be picklable, and the \`__main__\` guard stops child processes from re-running the main code.
- **threading.Thread(target=...)** is the low-level way: \`start()\` launches, \`join()\` waits. \`total += 1\` is really read, add, write; with 4 threads, two can read the same old value and one increment is lost. \`with lock:\` lets only one thread do it at a time.
- In real projects you'll mostly use executors (or asyncio), and libraries like requests/httpx, Celery or RQ for background jobs, and Spark/Dask/Ray to spread work across many machines.`,
      hi: `- **ThreadPoolExecutor** worker threads ka pool rakhta hai. \`submit\` ek **Future** lautata hai (ek dabba jisme result aayega); \`as_completed\` futures khatam hote hi deta hai; \`f.result()\` value lautata hai ya worker ka exception dobara raise karta hai. 3 pages download karna lagbhag sabse dheeme page jitna samay leta hai.
- **ProcessPoolExecutor** ka interface wahi hai par alag Python processes chalata hai, isliye CPU kaam sach mein parallel chalta hai. Arguments aur results **pickle** hote hain, isliye pickle laayak hone chahiye, aur \`__main__\` guard child processes ko main code dobara chalaane se rokta hai.
- **threading.Thread(target=...)** low-level tareeka: \`start()\` shuru, \`join()\` intezaar. \`total += 1\` asal mein padhna, jodna, likhna hai; 4 threads ke saath do ek hi purani value padh sakte hain aur ek increment kho jaata hai. \`with lock:\` ek waqt par ek hi thread ko karne deta hai.
- Asli projects mein zyaadatar executors (ya asyncio), aur background jobs ke liye requests/httpx, Celery ya RQ jaisi libraries, aur kai machines par kaam baantne ke liye Spark/Dask/Ray use karoge.` } },

    { h: { en: 'Futures, races, locks and queues (runs here)', hi: 'Futures, races, locks aur queues (yahin chalta hai)' } },
    { title: { en: 'The same ideas without real threads', hi: 'Asli threads ke bina wahi vichaar' },
      code: SYNC + c`
def fetch(url):
    if "bad" in url:
        raise ConnectionError(url)
    return len(url)

with SyncExecutor() as ex:
    futures = {u: ex.submit(fetch, u) for u in ["a.in/x", "bad.in", "b.in/yy"]}
    for url, f in futures.items():
        print(url, f.result() if f.exception() is None else f"failed: {f.exception()!r}")
    print(ex.map(fetch, ["q.in", "w.in/1"]))

def worker(name, counter, log):
    value = counter["n"]
    log.append(f"{name} read {value}")
    yield                                   # the scheduler may switch threads here
    counter["n"] = value + 1
    log.append(f"{name} wrote {value + 1}")
    yield

counter, log = {"n": 0}, []
a, b = worker("A", counter, log), worker("B", counter, log)
for w in [a, b, a, b]:                      # A reads, B reads, A writes, B writes
    next(w, None)
print(counter["n"], log)

import queue
import threading

q = queue.Queue()
for item in ["img1", "img2", None]:          # None is the "stop" signal
    q.put(item)
done = []
while (item := q.get()) is not None:
    done.append(item.upper())
print(done, q.empty())

lock = threading.Lock()
with lock:
    print(lock.locked())
print(lock.locked())` },
    { how: { en: `- **Lines 1–20** \`SyncExecutor\` has the same methods as a real executor, but runs each job immediately and puts the result (or the exception) in a real \`concurrent.futures.Future\`.
- **Lines 27–30** submit three jobs and check each future: \`f.exception()\` is None when it worked → a.in/x 6 / bad.in failed: ConnectionError('bad.in') / b.in/yy 7. One failed download doesn't stop the others.
- **Line 31** \`map\` returns results in input order → [4, 6].
- **Lines 33–45** a **race condition** made visible: each "thread" is a generator that pauses between reading and writing, and we choose the switching order. Both read 0, both write 1: two increments, but the counter is 1 → 1 ['A read 0', 'B read 0', 'A wrote 1', 'B wrote 1']. Real threads switch at unpredictable moments, so this bug appears only sometimes, which makes it hard to find.
- **Lines 47–56** \`queue.Queue\` is thread-safe: producers \`put\`, consumers \`get\` (waiting when empty). A sentinel (None) tells the consumer to stop → ['IMG1', 'IMG2'] True.
- **Lines 58–61** a lock used as a context manager is held inside the \`with\` and released after, even if an error happens → True False.`,
      hi: `- **Line 1–20** \`SyncExecutor\` ke methods asli executor jaise hain, par har kaam turant chalata hai aur result (ya exception) asli \`concurrent.futures.Future\` mein rakhta hai.
- **Line 27–30** teen kaam submit karo aur har future jaancho: kaam chala to \`f.exception()\` None → a.in/x 6 / bad.in failed: ConnectionError('bad.in') / b.in/yy 7. Ek fail download baaki ko nahi rokta.
- **Line 31** \`map\` input ke kram mein results lautata hai → [4, 6].
- **Line 33–45** **race condition** dikhaayi gayi: har "thread" ek generator hai jo padhne aur likhne ke beech rukta hai, aur badalne ka kram hum chunte hain. Dono 0 padhte, dono 1 likhte: do increments, par counter 1 → 1 ['A read 0', 'B read 0', 'A wrote 1', 'B wrote 1']. Asli threads anjaane palon mein badalte hain, isliye ye bug kabhi-kabhi hi dikhta hai, jo use dhoondhna mushkil banata hai.
- **Line 47–56** \`queue.Queue\` thread-safe hai: producers \`put\`, consumers \`get\` (khaali ho to intezaar). Sentinel (None) consumer ko rukne ko kehta hai → ['IMG1', 'IMG2'] True.
- **Line 58–61** context manager ki tarah lock \`with\` ke andar pakda rehta hai aur baad mein chhoot jaata hai, error ho tab bhi → True False.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'You must download 500 web pages. Which is the best fit?', hi: '500 web pages download karne hain. Sabse sahi kya?' }, options: ['ThreadPoolExecutor or asyncio', 'ProcessPoolExecutor', { en: 'A plain loop', hi: 'Saadha loop' }], answer: 0, why: { en: 'I/O-bound: the time is spent waiting.', hi: 'I/O-bound: samay intezaar mein jaata hai.' } },
      { q: { en: 'Why don\'t threads speed up a pure-Python prime counter in standard CPython?', hi: 'Standard CPython mein threads pure-Python prime counter tez kyun nahi karte?' }, options: [{ en: 'The GIL lets only one thread run Python code at a time', hi: 'GIL ek waqt par ek hi thread ko Python code chalane deta hai' }, { en: 'Threads are disabled by default', hi: 'Threads default mein band hain' }, { en: 'Primes cannot be parallelised', hi: 'Primes parallel nahi ho sakte' }], answer: 0, why: { en: 'Use processes for CPU-bound work.', hi: 'CPU-bound ke liye processes.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from concurrent.futures import Future\nf = Future()\nf.set_result(42)\nprint(f.done(), f.result())', answer: 'True 42', out: true, why: { en: 'A future holds a result once set.', hi: 'Set hone par future result rakhta hai.' } },
      { q: { en: 'Two threads each hold one lock and wait for the other\'s lock. This is a…', hi: 'Do threads ke paas ek-ek lock hai aur doosre ke lock ka intezaar. Ye hai…' }, options: ['deadlock', 'race condition', 'memory leak'], answer: 0, why: { en: 'Take locks in a fixed order.', hi: 'Locks fixed kram mein lo.' } },
      { q: { en: 'Which are needed for ProcessPoolExecutor code to work reliably?', hi: 'ProcessPoolExecutor code bharose se chale, iske liye kya zaroori?' }, options: [{ en: 'An if __name__ == "__main__": guard', hi: 'if __name__ == "__main__": guard' }, { en: 'Picklable arguments and results', hi: 'Pickle laayak arguments aur results' }, { en: 'A global Lock around every line', hi: 'Har line ke aas-paas global Lock' }], answer: [0, 1], why: { en: 'Processes don\'t share memory.', hi: 'Processes memory share nahi karte.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `choose_tool(task)` returning "threads" for tasks that are mostly waiting ("download", "api", "database", "email"), "processes" for heavy calculation ("resize images", "simulation", "prime search", "video encode"), and "unknown" otherwise. Use two sets.', hi: '`choose_tool(task)` likho jo zyaadatar intezaar wale kaamon ("download", "api", "database", "email") ke liye "threads", bhaari hisaab ("resize images", "simulation", "prime search", "video encode") ke liye "processes", warna "unknown" lautaye. Do sets use karo.' }, starter: 'def choose_tool(task):\n    pass\n',
      test: c`assert [choose_tool(t) for t in ["download", "api", "resize images", "prime search", "email", "dance"]] == ["threads", "threads", "processes", "processes", "threads", "unknown"]`, solution: 'IO_BOUND = {"download", "api", "database", "email"}\nCPU_BOUND = {"resize images", "simulation", "prime search", "video encode"}\n\ndef choose_tool(task):\n    if task in IO_BOUND:\n        return "threads"\n    if task in CPU_BOUND:\n        return "processes"\n    return "unknown"' } },
    { exercise: { task: { en: 'Before sending work to n workers, split it: `split_work(items, n)` returns n lists, sizes differing by at most 1 (bigger ones first), keeping the original order.', hi: 'n workers ko kaam bhejne se pehle baanto: `split_work(items, n)` n lists lautaye, sizes mein zyada se zyada 1 ka antar (badi pehle), asli kram bana rahe.' }, starter: 'def split_work(items, n):\n    pass\n',
      test: c`assert split_work(list(range(10)), 3) == [[0, 1, 2, 3], [4, 5, 6], [7, 8, 9]] and split_work([1, 2], 4) == [[1], [2], [], []] and split_work([], 2) == [[], []]`, solution: 'def split_work(items, n):\n    size, extra = divmod(len(items), n)\n    out, start = [], 0\n    for i in range(n):\n        end = start + size + (1 if i < extra else 0)\n        out.append(items[start:end])\n        start = end\n    return out' } },
    { exercise: { task: { en: 'Amdahl\'s law: if a fraction `p` of a program can run in parallel on `n` cores, the speed-up is 1 / ((1 − p) + p / n). Write `speedup(p, n)` (rounded to 2) and `max_speedup(p)` = 1 / (1 − p) (infinite cores; return `float("inf")` when p == 1).', hi: 'Amdahl ka niyam: program ka `p` hissa `n` cores par parallel chal sake to speed-up 1 / ((1 − p) + p / n) hai. `speedup(p, n)` (2 round) aur `max_speedup(p)` = 1 / (1 − p) (anant cores; p == 1 par `float("inf")`) likho.' }, starter: 'def speedup(p, n):\n    pass\n\ndef max_speedup(p):\n    pass\n',
      test: c`assert speedup(0.9, 4) == 3.08 and speedup(0.5, 2) == 1.33 and speedup(1, 8) == 8 and speedup(0, 16) == 1
assert max_speedup(0.9) == 10 or round(max_speedup(0.9), 6) == 10 and max_speedup(1) == float("inf")
assert round(max_speedup(0.95), 2) == 20`, solution: 'def speedup(p, n):\n    return round(1 / ((1 - p) + p / n), 2)\n\ndef max_speedup(p):\n    if p == 1:\n        return float("inf")\n    return 1 / (1 - p)' } },
    { exercise: { task: { en: 'Write the `SyncExecutor` class yourself: `submit(fn, *args, **kwargs)` returns a completed `concurrent.futures.Future` (result or exception set), `map(fn, *iterables)` returns a list, and it works in a `with` block.', hi: '`SyncExecutor` class khud likho: `submit(fn, *args, **kwargs)` poora hua `concurrent.futures.Future` lautaye (result ya exception set), `map(fn, *iterables)` list lautaye, aur ye `with` block mein chale.' }, starter: 'from concurrent.futures import Future\n\nclass SyncExecutor:\n    pass\n',
      test: c`from concurrent.futures import Future, wait
with SyncExecutor() as ex:
    f1 = ex.submit(pow, 2, 10); f2 = ex.submit(int, "x"); f3 = ex.submit(sorted, [3, 1], reverse=True)
    assert isinstance(f1, Future) and f1.result() == 1024 and isinstance(f2.exception(), ValueError) and f3.result() == [3, 1]
    assert len(wait([f1, f2, f3]).done) == 3 and ex.map(max, [1, 5], [4, 2]) == [4, 5]`, solution: SYNC  } },
    { exercise: { task: { en: 'Write `fetch_all(urls, fetch, executor)` that submits `fetch(url)` for every URL to the executor and returns `(results, errors)`: dicts url → result and url → error message (`str(exception)`). It must work with any executor (a real ThreadPoolExecutor or the given SyncExecutor).', hi: '`fetch_all(urls, fetch, executor)` likho jo har URL ke liye `fetch(url)` executor ko submit kare aur `(results, errors)` lautaye: dicts url → result aur url → error message (`str(exception)`). Ye kisi bhi executor ke saath chale (asli ThreadPoolExecutor ya diya SyncExecutor).' }, starter: SYNC + '\ndef fetch_all(urls, fetch, executor):\n    pass\n',
      test: c`def fake_fetch(url):
    if url.endswith(".bad"):
        raise TimeoutError(f"timeout: {url}")
    return f"<html {url}>"
with SyncExecutor() as ex:
    res, err = fetch_all(["a.in", "b.bad", "c.in"], fake_fetch, ex)
assert res == {"a.in": "<html a.in>", "c.in": "<html c.in>"} and err == {"b.bad": "timeout: b.bad"}`, solution: SYNC + '\ndef fetch_all(urls, fetch, executor):\n    futures = {url: executor.submit(fetch, url) for url in urls}\n    results, errors = {}, {}\n    for url, f in futures.items():\n        if f.exception() is None:\n            results[url] = f.result()\n        else:\n            errors[url] = str(f.exception())\n    return results, errors' } },
    { exercise: { task: { en: 'Write `parallel_word_count(texts, executor)`: map each text to a `Counter` of its lower-case words using `executor.map`, then **reduce** them into one Counter by adding. Return the 3 most common as a list of pairs. (Map-reduce: the same shape works with ProcessPoolExecutor on many cores.)', hi: '`parallel_word_count(texts, executor)` likho: `executor.map` se har text ko uske lowercase shabdon ke `Counter` mein map karo, phir jod kar ek Counter mein **reduce** karo. 3 sabse aam jodon ki list lautao. (Map-reduce: yahi aakaar kai cores par ProcessPoolExecutor ke saath chalta hai.)' }, starter: SYNC + 'from collections import Counter\n\ndef parallel_word_count(texts, executor):\n    pass\n',
      test: c`calls = []
class Spy(SyncExecutor):
    def map(self, fn, *its):
        calls.append(fn); return super().map(fn, *its)
texts = ["Data is good", "good data is great", "data DATA"]
assert parallel_word_count(texts, Spy()) == [("data", 4), ("is", 2), ("good", 2)] and len(calls) == 1`, solution: SYNC + 'from collections import Counter\n\ndef count_words(text):\n    return Counter(text.lower().split())\n\ndef parallel_word_count(texts, executor):\n    total = Counter()\n    for part in executor.map(count_words, texts):\n        total += part\n    return total.most_common(3)' } },
    { exercise: { task: { en: 'Race simulator: each worker (a letter) increments a shared counter (starting at 0) in two steps: its **first** appearance in `schedule` reads the counter, its **second** writes "value it read + 1". Write `run_schedule(schedule)` returning `(final_counter, lost_updates)` where lost_updates = number of workers − final counter.', hi: 'Race simulator: har worker (ek akshar) saanjhe counter (0 se shuru) ko do kadamon mein badhaata hai: `schedule` mein uska **pehla** aana counter padhta hai, **doosra** "padhi value + 1" likhta hai. `run_schedule(schedule)` likho jo `(final_counter, lost_updates)` lautaye jahan lost_updates = workers ki ginti − final counter.' }, starter: 'def run_schedule(schedule):\n    pass\n',
      test: c`assert run_schedule("ABAB") == (1, 1) and run_schedule("AABB") == (2, 0) and run_schedule("ABCCBA") == (1, 2) and run_schedule("AABCBC") == (2, 1) and run_schedule("") == (0, 0)`, solution: 'def run_schedule(schedule):\n    counter = 0\n    read = {}\n    for w in schedule:\n        if w not in read:\n            read[w] = counter\n        else:\n            counter = read[w] + 1\n    return counter, len(read) - counter' } },
    { exercise: { task: { en: 'Thread-safe counter: class `SafeCounter` with a `threading.Lock` in `self._lock`, `increment(n=1)` and `value` (a property), both using `with self._lock:`.', hi: 'Thread-safe counter: class `SafeCounter` jisme `self._lock` mein `threading.Lock`, `increment(n=1)` aur `value` (property) ho, dono `with self._lock:` use karein.' }, starter: 'import threading\n\nclass SafeCounter:\n    pass\n',
      test: c`import threading, inspect
c_ = SafeCounter()
for _ in range(1000):
    c_.increment()
c_.increment(5)
assert c_.value == 1005 and isinstance(c_._lock, type(threading.Lock()))
import linecache
assert "".join(linecache.getlines("main.py")).count("with self._lock") >= 2`, solution: 'import threading\n\nclass SafeCounter:\n    def __init__(self):\n        self._lock = threading.Lock()\n        self._value = 0\n\n    def increment(self, n=1):\n        with self._lock:\n            self._value += n\n\n    @property\n    def value(self):\n        with self._lock:\n            return self._value' } },
    { exercise: { task: { en: 'Avoid deadlocks: `transfer_lock_order(from_acc, to_acc)` returns the two account ids in the order their locks must be taken (always the smaller id first), and `transfer(accounts, locks, a, b, amount)` takes both locks in that order (with nested `with`) and moves the money (raise ValueError if not enough).', hi: 'Deadlocks se bacho: `transfer_lock_order(from_acc, to_acc)` do account ids us kram mein lautaye jismein unke locks lene hain (hamesha chhoti id pehle), aur `transfer(accounts, locks, a, b, amount)` dono locks usi kram mein le (nested `with` se) aur paisa bheje (kam ho to ValueError).' }, starter: 'import threading\n\ndef transfer_lock_order(from_acc, to_acc):\n    pass\n\ndef transfer(accounts, locks, a, b, amount):\n    pass\n',
      test: c`import threading
assert transfer_lock_order(7, 3) == (3, 7) and transfer_lock_order(1, 2) == (1, 2)
accounts = {1: 500, 2: 100}
locks = {1: threading.Lock(), 2: threading.Lock()}
transfer(accounts, locks, 2, 1, 50)
assert accounts == {1: 550, 2: 50} and not locks[1].locked() and not locks[2].locked()
try:
    transfer(accounts, locks, 2, 1, 999); ok = False
except ValueError:
    ok = True
assert ok and not locks[2].locked()`, solution: 'import threading\n\ndef transfer_lock_order(from_acc, to_acc):\n    return (min(from_acc, to_acc), max(from_acc, to_acc))\n\ndef transfer(accounts, locks, a, b, amount):\n    first, second = transfer_lock_order(a, b)\n    with locks[first]:\n        with locks[second]:\n            if accounts[a] < amount:\n                raise ValueError("not enough money")\n            accounts[a] -= amount\n            accounts[b] += amount' } },
    { exercise: { task: { en: 'Producer/consumer with `queue.Queue`: `produce(q, items)` puts every item then a `None` sentinel; `consume(q, handle)` gets items until None, calls `handle(item)` for each, calls `q.task_done()` for every item taken (including the sentinel) and returns how many real items it handled.', hi: '`queue.Queue` se producer/consumer: `produce(q, items)` har item phir `None` sentinel daale; `consume(q, handle)` None tak items le, har ek par `handle(item)` bulaye, har liye item (sentinel samet) par `q.task_done()` bulaye aur asli items ki ginti lautaye.' }, starter: 'import queue\n\ndef produce(q, items):\n    pass\n\ndef consume(q, handle):\n    pass\n',
      test: c`import queue
q = queue.Queue()
produce(q, ["a.jpg", "b.jpg", "c.jpg"])
seen = []
assert consume(q, seen.append) == 3 and seen == ["a.jpg", "b.jpg", "c.jpg"] and q.empty() and q.unfinished_tasks == 0`, solution: 'import queue\n\ndef produce(q, items):\n    for item in items:\n        q.put(item)\n    q.put(None)\n\ndef consume(q, handle):\n    count = 0\n    while True:\n        item = q.get()\n        q.task_done()\n        if item is None:\n            return count\n        handle(item)\n        count += 1' } },
    { exercise: { task: { en: 'Priority jobs: use `queue.PriorityQueue` to write `run_jobs(jobs)` where jobs are `(priority, name)` (lower number = more urgent). Put them all in, then get them out and return the names in the order they would run.', hi: 'Priority jobs: `queue.PriorityQueue` se `run_jobs(jobs)` likho jahan jobs `(priority, name)` hain (kam number = zyada zaroori). Sab daalo, phir nikaalo aur naam us kram mein lautao jismein chalenge.' }, starter: 'import queue\n\ndef run_jobs(jobs):\n    pass\n',
      test: c`import linecache
assert "PriorityQueue" in "".join(linecache.getlines("main.py"))
assert run_jobs([(3, "backup"), (1, "payment"), (2, "email"), (1, "otp")]) == ["otp", "payment", "email", "backup"]`, solution: 'import queue\n\ndef run_jobs(jobs):\n    q = queue.PriorityQueue()\n    for job in jobs:\n        q.put(job)\n    order = []\n    while not q.empty():\n        order.append(q.get()[1])\n    return order' } },
    { exercise: { task: { en: 'How long will it take? `finish_time(durations, workers)` returns the time when all I/O tasks are done if each free worker takes the next task in list order (use a min-heap of worker free-times with `heapq`).', hi: 'Kitna samay lagega? `finish_time(durations, workers)` wo samay lautaye jab saare I/O kaam ho jaayein agar har khaali worker list kram mein agla kaam le (`heapq` ke saath workers ke free-times ka min-heap).' }, starter: 'import heapq\n\ndef finish_time(durations, workers):\n    pass\n',
      test: c`assert finish_time([2, 2, 2, 2], 2) == 4 and finish_time([5, 1, 1, 1, 1, 1], 2) == 5 and finish_time([3, 1, 2], 1) == 6 and finish_time([], 3) == 0 and finish_time([4, 4], 8) == 4`, solution: 'import heapq\n\ndef finish_time(durations, workers):\n    free = [0] * workers\n    for d in durations:\n        start = heapq.heappop(free)\n        heapq.heappush(free, start + d)\n    return max(free)' } },
    { exercise: { task: { en: 'Retry with backoff (network calls fail sometimes): `retry(func, attempts=3, base_delay=1, sleep=time.sleep)` calls `func()`; on an exception it sleeps `base_delay * 2**i` (1, 2, 4…) and tries again; after the last failure it re-raises. Return func\'s result. (`sleep` is a parameter so tests can pass a fake.)', hi: 'Backoff ke saath retry (network calls kabhi fail hote hain): `retry(func, attempts=3, base_delay=1, sleep=time.sleep)` `func()` bulaye; exception par `base_delay * 2**i` (1, 2, 4…) so kar dobara koshish kare; aakhri fail ke baad dobara raise kare. func ka result lautao. (`sleep` parameter hai taaki tests nakli de sakein.)' }, starter: 'import time\n\ndef retry(func, attempts=3, base_delay=1, sleep=time.sleep):\n    pass\n',
      test: c`slept = []
tries = iter([ConnectionError("x"), ConnectionError("y"), "ok"])
def flaky():
    v = next(tries)
    if isinstance(v, Exception): raise v
    return v
assert retry(flaky, attempts=3, sleep=slept.append) == "ok" and slept == [1, 2]
slept.clear()
def always_bad(): raise TimeoutError("down")
try:
    retry(always_bad, attempts=4, base_delay=0.5, sleep=slept.append); ok = False
except TimeoutError:
    ok = True
assert ok and slept == [0.5, 1.0, 2.0]`, solution: 'import time\n\ndef retry(func, attempts=3, base_delay=1, sleep=time.sleep):\n    for i in range(attempts):\n        try:\n            return func()\n        except Exception:\n            if i == attempts - 1:\n                raise\n            sleep(base_delay * 2 ** i)' } },
    { exercise: { task: { en: 'Thread-safe memo cache: class `LockedCache(func)` with `get(key)` that returns `func(key)` computed **once** per key, storing results in a dict and guarding the check-and-store with a `threading.Lock`; count real computations in `self.misses`.', hi: 'Thread-safe memo cache: class `LockedCache(func)` jiska `get(key)` har key ke liye **ek baar** nikala `func(key)` lautaye, results dict mein rakhe aur check-and-store ko `threading.Lock` se bachaaye; asli computations `self.misses` mein gino.' }, starter: 'import threading\n\nclass LockedCache:\n    pass\n',
      test: c`import linecache
c_ = LockedCache(lambda k: k * k)
assert [c_.get(k) for k in [2, 3, 2, 2, 3]] == [4, 9, 4, 4, 9] and c_.misses == 2 and "with self._lock" in "".join(linecache.getlines("main.py"))`, solution: 'import threading\n\nclass LockedCache:\n    def __init__(self, func):\n        self.func = func\n        self._data = {}\n        self._lock = threading.Lock()\n        self.misses = 0\n\n    def get(self, key):\n        with self._lock:\n            if key not in self._data:\n                self._data[key] = self.func(key)\n                self.misses += 1\n            return self._data[key]' } },
    { exercise: { task: { en: 'Batch API calls: many APIs limit how many items one request may contain. `send_in_batches(items, size, send, executor)` splits items into batches of `size`, submits `send(batch)` for each batch to the executor, and returns the total of the results (each send returns how many items it saved), in batch order.', hi: 'API calls ke batches: kai APIs ek request mein items ki seema rakhti hain. `send_in_batches(items, size, send, executor)` items ko `size` ke batches mein tode, har batch ke liye `send(batch)` executor ko submit kare, aur results ka jod lautaye (har send batata hai kitne items save hue), batch kram mein.' }, starter: SYNC + '\ndef send_in_batches(items, size, send, executor):\n    pass\n',
      test: c`sent = []
def send(batch):
    sent.append(list(batch)); return len(batch)
with SyncExecutor() as ex:
    assert send_in_batches(list(range(7)), 3, send, ex) == 7
assert sent == [[0, 1, 2], [3, 4, 5], [6]]`, solution: SYNC + '\ndef send_in_batches(items, size, send, executor):\n    batches = [items[i:i + size] for i in range(0, len(items), size)]\n    futures = [executor.submit(send, b) for b in batches]\n    return sum(f.result() for f in futures)' } },
  ],
};
