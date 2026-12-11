// Python › Concurrency, the internet and packaging › 2. asyncio: coroutines, the event loop, tasks, gather. Original lesson for CodeSeekho.
const c = String.raw;

// A tiny event loop with a virtual clock: lets async code run in the browser and shows how asyncio works inside.
const MINI = c`import heapq
from types import coroutine

@coroutine
def sleep(seconds):
    yield ("sleep", seconds)

@coroutine
def now():
    return (yield ("now", None))

@coroutine
def spawn(coro):
    return (yield ("spawn", coro))

@coroutine
def wait(task):
    return (yield ("wait", task))

class Task:
    def __init__(self, coro):
        self.coro, self.done, self.result, self.error, self.waiters = coro, False, None, None, []

def run(main):
    """A tiny event loop with a virtual clock. Returns (result, finish_time)."""
    clock, counter, ready = 0.0, 0, []

    def schedule(task, at, value=None, error=None):
        nonlocal counter
        heapq.heappush(ready, (at, counter, task, value, error))
        counter += 1

    root = Task(main)
    schedule(root, 0.0)
    while ready:
        clock, _, task, value, error = heapq.heappop(ready)
        try:
            request = task.coro.throw(error) if error else task.coro.send(value)
        except StopIteration as stop:
            task.done, task.result = True, stop.value
            for w in task.waiters:
                schedule(w, clock, stop.value)
            continue
        except Exception as e:
            task.done, task.error = True, e
            if task is root:
                raise
            for w in task.waiters:
                schedule(w, clock, error=e)
            continue
        kind, arg = request
        if kind == "sleep":
            schedule(task, clock + arg)
        elif kind == "now":
            schedule(task, clock, clock)
        elif kind == "spawn":
            child = Task(arg)
            schedule(child, clock)
            schedule(task, clock, child)
        elif kind == "wait":
            if arg.done:
                schedule(task, clock, arg.result, arg.error)
            else:
                arg.waiters.append(task)
    return root.result, clock

async def gather(*coros):
    tasks = [await spawn(c) for c in coros]
    return [await wait(t) for t in tasks]
`;

export default {
  id: 'asyncio-in-depth',
  title: { en: 'asyncio: async/await, the event loop, tasks and gather', hi: 'asyncio: async/await, event loop, tasks aur gather' },
  blocks: [
    { en: `Threads let the operating system switch between tasks. **asyncio** does the switching **inside one thread**, cooperatively: a function marked \`async def\` runs until it reaches \`await\` on something slow (a network reply, a timer), then **hands control back** to the **event loop**, which runs another task that is ready. One thread can juggle thousands of connections this way, which is why modern web servers and bots use it.

| Piece | What it is |
|---|---|
| \`async def f():\` | defines a **coroutine function**; calling \`f()\` makes a coroutine object but **doesn't run it** |
| \`await x\` | pause this coroutine until \`x\` (another coroutine, a task, a future) is finished, letting others run meanwhile |
| **event loop** | the scheduler that resumes coroutines when what they wait for is ready (\`asyncio.run(main())\` starts it) |
| \`asyncio.create_task(coro)\` | start a coroutine running "in the background" |
| \`await asyncio.gather(a(), b(), c())\` | run several concurrently and get all results (in order) |
| \`async with asyncio.TaskGroup() as tg:\` (3.11+) | structured way to start tasks; if one fails, the others are cancelled |
| \`asyncio.timeout(5)\` / \`wait_for(coro, 5)\` | give up after a time limit |
| \`asyncio.Semaphore(10)\` | allow at most 10 at once (don't overload a server) |
| \`asyncio.Queue\` | pass work between producer and consumer tasks |
| \`async for\`, \`async with\` | loop over / use resources that need awaiting (streams, DB connections) |

**Rules:** you can only \`await\` inside \`async def\`; a normal blocking call (\`time.sleep\`, \`requests.get\`) inside a coroutine **freezes the whole loop**, so use async libraries (\`asyncio.sleep\`, **httpx**/**aiohttp**, async database drivers) or \`await asyncio.to_thread(blocking_func)\`.

**Where you'll meet it:** FastAPI and other async web frameworks, Discord/Telegram bots, web scrapers that fetch hundreds of pages, websockets and chat servers, and calling LLM APIs many times in parallel.

**In this browser** the real event loop belongs to the web page, so \`asyncio.run()\` can't be used here. The runnable parts of this lesson use a **tiny event loop written in Python** (about 60 lines) with a pretend clock: your \`async def\` code is exactly the same, and you can see how asyncio works inside. The real-asyncio examples are marked to run on your computer.`,
      hi: `Threads operating system ko kaamon ke beech badalne dete hain. **asyncio** ye badalna **ek thread ke andar**, milkar karta hai: \`async def\` wala function tab tak chalta hai jab tak kisi dheemi cheez (network jawab, timer) par \`await\` na kare, phir **control wapas** **event loop** ko deta hai, jo koi aur taiyaar task chalata hai. Ek thread aise hazaaron connections sambhal sakta hai, isiliye aadhunik web servers aur bots ise use karte hain.

| Hissa | Kya hai |
|---|---|
| \`async def f():\` | **coroutine function** banata hai; \`f()\` bulaane se coroutine object banta hai par **chalta nahi** |
| \`await x\` | is coroutine ko tab tak roko jab tak \`x\` (doosra coroutine, task, future) khatam na ho, beech mein doosron ko chalne do |
| **event loop** | scheduler jo coroutines ko tab jagata hai jab unka intezaar poora ho (\`asyncio.run(main())\` ise shuru karta hai) |
| \`asyncio.create_task(coro)\` | coroutine ko "background" mein chalana shuru karo |
| \`await asyncio.gather(a(), b(), c())\` | kai ek saath chalao aur saare results (kram se) lo |
| \`async with asyncio.TaskGroup() as tg:\` (3.11+) | tasks shuru karne ka vyavasthit tareeka; ek fail ho to baaki cancel |
| \`asyncio.timeout(5)\` / \`wait_for(coro, 5)\` | samay seema ke baad chhod do |
| \`asyncio.Semaphore(10)\` | ek saath zyada se zyada 10 (server overload mat karo) |
| \`asyncio.Queue\` | producer aur consumer tasks ke beech kaam bhejna |
| \`async for\`, \`async with\` | await maangne wale resources par loop / use (streams, DB connections) |

**Niyam:** \`await\` sirf \`async def\` ke andar; coroutine ke andar saadhi rokne wali call (\`time.sleep\`, \`requests.get\`) **poore loop ko jama deti hai**, isliye async libraries (\`asyncio.sleep\`, **httpx**/**aiohttp**, async database drivers) ya \`await asyncio.to_thread(blocking_func)\` use karo.

**Kahan milega:** FastAPI aur doosre async web frameworks, Discord/Telegram bots, saikdon pages laane wale web scrapers, websockets aur chat servers, aur LLM APIs ko kai baar parallel bulaana.

**Is browser mein** asli event loop web page ka hai, isliye yahan \`asyncio.run()\` nahi chal sakta. Is lesson ke chalne wale hisse **Python mein likha chhota event loop** (lagbhag 60 lines) nakli ghadi ke saath use karte hain: aapka \`async def\` code bilkul wahi hai, aur aap dekh sakte ho asyncio andar se kaise kaam karta hai. Asli-asyncio examples apne computer par chalane ke liye mark hain.` },

    { h: { en: 'Real asyncio (on your computer)', hi: 'Asli asyncio (apne computer par)' } },
    { run: false, title: { en: 'gather, TaskGroup, timeouts, semaphores and httpx', hi: 'gather, TaskGroup, timeouts, semaphores aur httpx' },
      code: c`import asyncio
import time

async def download(name, seconds):
    print("start", name)
    await asyncio.sleep(seconds)        # stands in for a network call
    print("done", name)
    return f"{name}.html"

async def main():
    start = time.perf_counter()
    pages = await asyncio.gather(download("a", 2), download("b", 1), download("c", 3))
    print(pages, f"{time.perf_counter() - start:.1f} s")      # ['a.html', 'b.html', 'c.html'] 3.0 s (not 6)

    async with asyncio.TaskGroup() as tg:                        # Python 3.11+
        t1 = tg.create_task(download("x", 1))
        t2 = tg.create_task(download("y", 1))
    print(t1.result(), t2.result())

    try:
        async with asyncio.timeout(1.5):
            await download("slow", 5)
    except TimeoutError:
        print("gave up on slow")

    limit = asyncio.Semaphore(2)                                 # at most 2 at a time
    async def polite(name):
        async with limit:
            return await download(name, 1)
    print(await asyncio.gather(*(polite(f"p{i}") for i in range(6))))   # ~3 s

asyncio.run(main())

# Real HTTP: pip install httpx
import httpx
async def fetch_all(urls):
    async with httpx.AsyncClient(timeout=10) as client:
        responses = await asyncio.gather(*(client.get(u) for u in urls))
        return [(r.url, r.status_code) for r in responses]` },
    { how: { en: `- \`asyncio.run(main())\` creates the event loop, runs \`main\` until it finishes and closes the loop: call it **once**, at the top of your program.
- \`gather\` runs the three downloads concurrently: total time ≈ the longest (3 s) instead of the sum (6 s). Results come back in the order you passed them, not the order they finished.
- \`TaskGroup\` is the modern, safer way: leaving the \`async with\` waits for every task, and if one raises, the rest are cancelled and the errors are raised together as an ExceptionGroup.
- \`asyncio.timeout\` cancels the work inside if it takes too long (raising TimeoutError).
- A \`Semaphore(2)\` is a counter of free "slots": \`async with limit:\` waits for a slot. Six 1-second downloads, two at a time, take about 3 s. Use this to respect a website's or API's rate limits.
- With **httpx**, the requests themselves are async, so a hundred pages take about as long as the slowest few.`,
      hi: `- \`asyncio.run(main())\` event loop banata hai, \`main\` khatam hone tak chalata hai aur loop band karta hai: program ke sabse upar **ek baar** bulao.
- \`gather\` teeno downloads ek saath chalata hai: kul samay ≈ sabse lamba (3 s), jod (6 s) nahi. Results usi kram mein aate hain jismein diye, khatam hone ke kram mein nahi.
- \`TaskGroup\` aadhunik, surakshit tareeka hai: \`async with\` se nikalna har task ka intezaar karta hai, aur ek raise kare to baaki cancel hote hain aur errors ExceptionGroup mein saath raise hote hain.
- \`asyncio.timeout\` bahut der lagne par andar ka kaam cancel karta hai (TimeoutError raise karke).
- \`Semaphore(2)\` khaali "slots" ka counter hai: \`async with limit:\` slot ka intezaar karta hai. Chhah 1-second downloads, do-do karke, lagbhag 3 s lete hain. Website ya API ki rate limits maanne ke liye ise use karo.
- **httpx** ke saath requests khud async hain, isliye sau pages lagbhag sabse dheeme kuch pages jitna samay lete hain.` } },

    { h: { en: 'How it works inside: a tiny event loop', hi: 'Andar kaise kaam karta hai: chhota event loop' } },
    { title: { en: 'The same program on our mini loop (runs here)', hi: 'Wahi program hamare mini loop par (yahin chalta hai)' },
      code: MINI + c`
log = []

async def download(name, seconds):
    log.append(f"{await now()}: start {name}")
    await sleep(seconds)
    log.append(f"{await now()}: done {name}")
    return f"{name}.html"

async def concurrent():
    return await gather(download("a", 2), download("b", 1), download("c", 3))

async def one_by_one():
    return [await download(n, s) for n, s in [("a", 2), ("b", 1), ("c", 3)]]

print(run(concurrent()))
print(log)
print(run(one_by_one()))

coro = download("x", 1)
print(type(coro).__name__)
coro.close()` },
    { how: { en: `- **The mini loop (lines 1–69)**: \`sleep\`, \`now\`, \`spawn\` and \`wait\` are tiny awaitables that **yield a request** (like ("sleep", 2)) up to the loop. A coroutine is a pausable function: \`coro.send(value)\` runs it until its next \`await\` of such a request. \`run\` keeps a heap of tasks ordered by the (pretend) time they should wake, so it jumps straight to the next event instead of really waiting. \`gather\` = spawn every coroutine as a task, then wait for each. Real asyncio has the same structure (with \`Future\`s and real time).
- **Line 85** concurrent: all three start at 0.0 and the program finishes at 3.0 → (['a.html', 'b.html', 'c.html'], 3.0).
- **Line 86** the log shows the interleaving → ['0.0: start a', '0.0: start b', '0.0: start c', '1.0: done b', '2.0: done a', '3.0: done c'].
- **Line 87** awaiting one after another adds the times → (['a.html', 'b.html', 'c.html'], 6.0).
- **Lines 89–91** calling an async function only creates a **coroutine** object; nothing ran → coroutine. (Python warns "coroutine was never awaited" if you forget the \`await\`, one of the most common async bugs; \`close()\` silences it here.)`,
      hi: `- **Mini loop (line 1–69)**: \`sleep\`, \`now\`, \`spawn\` aur \`wait\` chhote awaitables hain jo loop tak **ek request yield** karte hain (jaise ("sleep", 2)). Coroutine rukne wala function hai: \`coro.send(value)\` use agle aise \`await\` tak chalata hai. \`run\` tasks ka heap (nakli) jaagne ke samay ke kram mein rakhta hai, isliye sach mein intezaar karne ki jagah seedha agle event par koodta hai. \`gather\` = har coroutine ko task bana kar spawn karo, phir har ek ka intezaar. Asli asyncio ka structure yahi hai (\`Future\`s aur asli samay ke saath).
- **Line 85** concurrent: teeno 0.0 par shuru aur program 3.0 par khatam → (['a.html', 'b.html', 'c.html'], 3.0).
- **Line 86** log adla-badli dikhata hai → ['0.0: start a', '0.0: start b', '0.0: start c', '1.0: done b', '2.0: done a', '3.0: done c'].
- **Line 87** ek ke baad ek await karne se samay jud jaate hain → (['a.html', 'b.html', 'c.html'], 6.0).
- **Line 89–91** async function bulaana sirf **coroutine** object banata hai; kuch nahi chala → coroutine. (\`await\` bhoolne par Python "coroutine was never awaited" chetaata hai, sabse aam async bugs mein se ek; yahan \`close()\` use chup karata hai.)` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does calling `fetch()` do if it is defined with `async def`?', hi: '`fetch()` `async def` se bana ho to use bulaane se kya hota hai?' }, options: [{ en: 'Creates a coroutine object without running the body', hi: 'Body chalaaye bina coroutine object banata hai' }, { en: 'Runs the body immediately', hi: 'Body turant chalata hai' }, { en: 'Starts a new thread', hi: 'Naya thread shuru karta hai' }], answer: 0, why: { en: 'It runs when awaited or scheduled.', hi: 'Await ya schedule hone par chalta hai.' } },
      { q: { en: 'Three tasks wait 1 s, 2 s and 4 s and are run with gather. About how long does it take?', hi: 'Teen tasks 1 s, 2 s aur 4 s intezaar karte hain aur gather se chalte hain. Lagbhag kitna samay?' }, options: ['4 s', '7 s', '1 s'], answer: 0, why: { en: 'They wait at the same time.', hi: 'Ek saath intezaar karte hain.' } },
      { q: { en: 'Inside an async function you call `time.sleep(5)`. What happens?', hi: 'Async function ke andar `time.sleep(5)` bulaya. Kya hoga?' }, options: [{ en: 'The whole event loop freezes for 5 s', hi: 'Poora event loop 5 s jama rehta hai' }, { en: 'Only that task pauses', hi: 'Sirf wo task rukta hai' }], answer: 0, why: { en: 'Use await asyncio.sleep instead.', hi: 'Iski jagah await asyncio.sleep.' } },
      { q: { en: 'Which limits an async scraper to 5 requests at a time?', hi: 'Async scraper ko ek saath 5 requests tak kaun seemit karta hai?' }, options: ['asyncio.Semaphore(5)', 'asyncio.Queue(5)', 'asyncio.sleep(5)'], answer: 0, why: { en: 'A semaphore counts free slots.', hi: 'Semaphore khaali slots ginta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'async def f():\n    return 7\nc = f()\ntry:\n    c.send(None)\nexcept StopIteration as e:\n    print("result", e.value)', answer: 'result 7', out: true, why: { en: 'A finished coroutine raises StopIteration with its return value.', hi: 'Khatam coroutine apni return value ke saath StopIteration deta hai.' } },
    ] },

    { h: { en: 'Practice: write async code (runs on the mini loop)', hi: 'Practice: async code likho (mini loop par chalta hai)' } },
    { en: `Every starter below begins with the mini event loop (\`sleep\`, \`now\`, \`spawn\`, \`wait\`, \`gather\`, \`run\`). Write your code **below** it, exactly as you would with asyncio: \`await sleep(...)\` here = \`await asyncio.sleep(...)\` there, and \`run(main())\` returns \`(result, finish_time)\`.`,
      hi: `Neeche ka har starter mini event loop (\`sleep\`, \`now\`, \`spawn\`, \`wait\`, \`gather\`, \`run\`) se shuru hota hai. Apna code uske **neeche** likho, bilkul asyncio jaisa: yahan \`await sleep(...)\` = wahan \`await asyncio.sleep(...)\`, aur \`run(main())\` \`(result, finish_time)\` lautata hai.` },
    { exercise: { task: { en: 'Write `async def greet(name)` that waits 1 second (`await sleep(1)`) and returns `"Hello, <name>!"`.', hi: '`async def greet(name)` likho jo 1 second ruke (`await sleep(1)`) aur `"Hello, <name>!"` lautaye.' }, starter: MINI + '\nasync def greet(name):\n    pass\n',
      test: c`import inspect
assert inspect.iscoroutinefunction(greet) and run(greet("Asha")) == ("Hello, Asha!", 1.0)`, solution: MINI + '\nasync def greet(name):\n    await sleep(1)\n    return f"Hello, {name}!"' } },
    { exercise: { task: { en: 'Given `fetch(url)` (waits `len(url) / 10` seconds), write `fetch_one_by_one(urls)` (awaits each in turn) and `fetch_together(urls)` (uses `gather`), both returning the list of results.', hi: 'Diye `fetch(url)` (`len(url) / 10` second rukta hai) se `fetch_one_by_one(urls)` (har ek ka baari-baari await) aur `fetch_together(urls)` (`gather` use kare) likho, dono results ki list lautayein.' }, starter: MINI + '\nasync def fetch(url):\n    await sleep(len(url) / 10)\n    return url.upper()\n\nasync def fetch_one_by_one(urls):\n    pass\n\nasync def fetch_together(urls):\n    pass\n',
      test: c`urls = ["a.in", "bb.in", "cccccc.in"]
assert run(fetch_one_by_one(urls)) == (["A.IN", "BB.IN", "CCCCCC.IN"], 1.8)
r, t = run(fetch_together(urls))
assert r == ["A.IN", "BB.IN", "CCCCCC.IN"] and t == 0.9`, solution: MINI + '\nasync def fetch(url):\n    await sleep(len(url) / 10)\n    return url.upper()\n\nasync def fetch_one_by_one(urls):\n    return [await fetch(u) for u in urls]\n\nasync def fetch_together(urls):\n    return await gather(*(fetch(u) for u in urls))' } },
    { exercise: { task: { en: 'Make a two-step pipeline concurrent: `handle(order)` waits 2 s for payment then 1 s for the invoice and returns `f"done {order}"`. Write `handle_all(orders)` so that 10 orders finish in 3 s total, not 30.', hi: 'Do-kadam pipeline ko concurrent banao: `handle(order)` payment ke liye 2 s phir invoice ke liye 1 s rukta hai aur `f"done {order}"` lautata hai. `handle_all(orders)` aise likho ki 10 orders kul 3 s mein khatam hon, 30 mein nahi.' }, starter: MINI + '\nasync def handle(order):\n    await sleep(2)\n    await sleep(1)\n    return f"done {order}"\n\nasync def handle_all(orders):\n    pass\n',
      test: c`r, t = run(handle_all(list(range(10))))
assert r == [f"done {i}" for i in range(10)] and t == 3.0`, solution: MINI + '\nasync def handle(order):\n    await sleep(2)\n    await sleep(1)\n    return f"done {order}"\n\nasync def handle_all(orders):\n    return await gather(*(handle(o) for o in orders))' } },
    { exercise: { task: { en: 'Be polite to a server: `fetch_in_batches(urls, size)` gathers the URLs in batches of `size` (one batch after another) and returns all results in order. With `fetch` taking 1 s, 5 URLs in batches of 2 take 3 s.', hi: 'Server ke saath shishtata: `fetch_in_batches(urls, size)` URLs ko `size` ke batches mein (ek batch ke baad doosra) gather kare aur saare results kram se lautaye. 1 s lene wale `fetch` ke saath 5 URLs 2 ke batches mein 3 s lete hain.' }, starter: MINI + '\nasync def fetch(url):\n    await sleep(1)\n    return f"<{url}>"\n\nasync def fetch_in_batches(urls, size):\n    pass\n',
      test: c`urls = [f"u{i}" for i in range(5)]
assert run(fetch_in_batches(urls, 2)) == ([f"<u{i}>" for i in range(5)], 3.0) and run(fetch_in_batches(urls, 10))[1] == 1.0`, solution: MINI + '\nasync def fetch(url):\n    await sleep(1)\n    return f"<{url}>"\n\nasync def fetch_in_batches(urls, size):\n    results = []\n    for i in range(0, len(urls), size):\n        results += await gather(*(fetch(u) for u in urls[i:i + size]))\n    return results' } },
    { exercise: { task: { en: 'Write `gather_dict(jobs)` where `jobs` is a dict name → coroutine; run them all concurrently and return a dict name → result.', hi: '`gather_dict(jobs)` likho jahan `jobs` dict name → coroutine hai; sab ek saath chalao aur dict name → result lautao.' }, starter: MINI + '\nasync def gather_dict(jobs):\n    pass\n',
      test: c`async def price(item, delay):
    await sleep(delay); return {"pen": 10, "bag": 700}[item]
r, t = run(gather_dict({"pen": price("pen", 1), "bag": price("bag", 2)}))
assert r == {"pen": 10, "bag": 700} and t == 2.0`, solution: MINI + '\nasync def gather_dict(jobs):\n    results = await gather(*jobs.values())\n    return dict(zip(jobs.keys(), results))' } },
    { exercise: { task: { en: 'One failure shouldn\'t lose all results: write `async def safe(coro)` returning `("ok", value)` or `("error", str(exception))`, and `fetch_report(urls, fetch)` that gathers `safe(fetch(u))` for all URLs.', hi: 'Ek failure saare results na khoye: `async def safe(coro)` likho jo `("ok", value)` ya `("error", str(exception))` lautaye, aur `fetch_report(urls, fetch)` jo sab URLs ke liye `safe(fetch(u))` gather kare.' }, starter: MINI + '\nasync def safe(coro):\n    pass\n\nasync def fetch_report(urls, fetch):\n    pass\n',
      test: c`async def fetch(u):
    await sleep(1)
    if "down" in u: raise ConnectionError(f"{u} is down")
    return len(u)
assert run(fetch_report(["a.in", "down.in", "ccc.in"], fetch)) == ([("ok", 4), ("error", "down.in is down"), ("ok", 6)], 1.0)`, solution: MINI + '\nasync def safe(coro):\n    try:\n        return ("ok", await coro)\n    except Exception as e:\n        return ("error", str(e))\n\nasync def fetch_report(urls, fetch):\n    return await gather(*(safe(fetch(u)) for u in urls))' } },
    { exercise: { task: { en: 'Async retry: `async def with_retry(make_coro, attempts, delay)` calls `make_coro()` (a function returning a new coroutine each time), returns its result, and on an exception waits `delay` seconds (`await sleep(delay)`) and tries again; after the last attempt it re-raises.', hi: 'Async retry: `async def with_retry(make_coro, attempts, delay)` `make_coro()` bulaye (har baar naya coroutine lautane wala function), result lautaye, aur exception par `delay` second ruk kar (`await sleep(delay)`) dobara koshish kare; aakhri koshish ke baad dobara raise kare.' }, starter: MINI + '\nasync def with_retry(make_coro, attempts, delay):\n    pass\n',
      test: c`outcomes = iter([TimeoutError(), TimeoutError(), "ok"])
async def flaky():
    await sleep(1)
    v = next(outcomes)
    if isinstance(v, Exception): raise v
    return v
assert run(with_retry(flaky, 3, 0.5)) == ("ok", 4.0)
async def dead():
    raise ConnectionError("no")
try:
    run(with_retry(dead, 2, 1)); ok = False
except ConnectionError:
    ok = True
assert ok`, solution: MINI + '\nasync def with_retry(make_coro, attempts, delay):\n    for i in range(attempts):\n        try:\n            return await make_coro()\n        except Exception:\n            if i == attempts - 1:\n                raise\n            await sleep(delay)' } },
    { exercise: { task: { en: 'Async generator: write `async def ticks(n, every)` that yields 1, 2, …, n, waiting `every` seconds before each, and `async def collect(n, every)` that gathers them into a list with `async for`.', hi: 'Async generator: `async def ticks(n, every)` likho jo 1, 2, …, n yield kare, har ek se pehle `every` second ruk kar, aur `async def collect(n, every)` jo `async for` se unhe list mein ikattha kare.' }, starter: MINI + '\nasync def ticks(n, every):\n    pass\n\nasync def collect(n, every):\n    pass\n',
      test: c`import inspect, linecache
assert inspect.isasyncgenfunction(ticks) and "async for" in "".join(linecache.getlines("main.py"))
assert run(collect(3, 0.5)) == ([1, 2, 3], 1.5) and run(collect(0, 1)) == ([], 0.0)`, solution: MINI + '\nasync def ticks(n, every):\n    for i in range(1, n + 1):\n        await sleep(every)\n        yield i\n\nasync def collect(n, every):\n    return [x async for x in ticks(n, every)]' } },
    { exercise: { task: { en: 'Async context manager: class `Connection(log)` whose `__aenter__` waits 0.5 s, appends "open" to the log and returns itself; `__aexit__` waits 0.5 s and appends "close" (even after an error). It has `async def query(sql)` that waits 1 s and returns f"rows for {sql}". Write `async def report(log)` using `async with Connection(log) as db:` to run one query.', hi: 'Async context manager: class `Connection(log)` jiska `__aenter__` 0.5 s ruke, log mein "open" jode aur khud ko lautaye; `__aexit__` 0.5 s ruke aur "close" jode (error ke baad bhi). Isme `async def query(sql)` ho jo 1 s ruk kar f"rows for {sql}" lautaye. `async with Connection(log) as db:` se ek query chalane wala `async def report(log)` likho.' }, starter: MINI + '\nclass Connection:\n    pass\n\nasync def report(log):\n    pass\n',
      test: c`log = []
assert run(report(log)) == ("rows for SELECT 1", 2.0) and log == ["open", "close"]
log2 = []
async def broken(log):
    async with Connection(log):
        raise ValueError("x")
try:
    run(broken(log2))
except ValueError:
    pass
assert log2 == ["open", "close"]`, solution: MINI + '\nclass Connection:\n    def __init__(self, log):\n        self.log = log\n\n    async def __aenter__(self):\n        await sleep(0.5)\n        self.log.append("open")\n        return self\n\n    async def __aexit__(self, exc_type, exc, tb):\n        await sleep(0.5)\n        self.log.append("close")\n        return False\n\n    async def query(self, sql):\n        await sleep(1)\n        return f"rows for {sql}"\n\nasync def report(log):\n    async with Connection(log) as db:\n        return await db.query("SELECT 1")' } },
    { exercise: { task: { en: 'Timeline: `async def worker(name, steps, log)` loops over `steps` (durations); for each it awaits `sleep(d)` and appends `(await now(), name)` to the log. Write `async def simulate(plan)` where plan is a dict name → steps: start every worker with `spawn`, wait for all, and return the log **sorted**.', hi: 'Timeline: `async def worker(name, steps, log)` `steps` (durations) par loop kare; har ek par `sleep(d)` await kare aur log mein `(await now(), name)` jode. `async def simulate(plan)` likho jahan plan dict name → steps hai: har worker ko `spawn` se shuru karo, sabka intezaar karo, aur log **sorted** lautao.' }, starter: MINI + '\nasync def worker(name, steps, log):\n    pass\n\nasync def simulate(plan):\n    pass\n',
      test: c`import linecache
assert "spawn(" in "".join(linecache.getlines("main.py")).split("async def simulate")[1]
assert run(simulate({"A": [1, 1], "B": [1.5]})) == ([(1.0, "A"), (1.5, "B"), (2.0, "A")], 2.0)`, solution: MINI + '\nasync def worker(name, steps, log):\n    for d in steps:\n        await sleep(d)\n        log.append((await now(), name))\n\nasync def simulate(plan):\n    log = []\n    tasks = [await spawn(worker(name, steps, log)) for name, steps in plan.items()]\n    for t in tasks:\n        await wait(t)\n    return sorted(log)' } },
    { exercise: { task: { en: '"Sleep sort" (a fun demo of concurrency, not a real algorithm): for each non-negative number start a task that sleeps that many seconds then appends the number to a shared list. Return the list after all finish.', hi: '"Sleep sort" (concurrency ka mazedaar demo, asli algorithm nahi): har non-negative number ke liye task shuru karo jo utne second so kar number saanjhi list mein jode. Sab khatam hone ke baad list lautao.' }, starter: MINI + '\nasync def sleep_sort(nums):\n    pass\n',
      test: c`assert run(sleep_sort([3, 1, 2, 0, 2])) == ([0, 1, 2, 2, 3], 3.0)`, solution: MINI + '\nasync def sleep_sort(nums):\n    out = []\n\n    async def one(n):\n        await sleep(n)\n        out.append(n)\n\n    await gather(*(one(n) for n in nums))\n    return out' } },
    { exercise: { task: { en: 'Limit concurrency like a semaphore: `limited_gather(coro_funcs, limit)` runs zero-argument async functions with at most `limit` running at a time: start `limit` worker tasks that repeatedly take the next function index from a shared list and await it, storing results by index. Return the results in order. (6 jobs of 1 s with limit 2 → 3 s.)', hi: 'Semaphore ki tarah concurrency seemit karo: `limited_gather(coro_funcs, limit)` bina argument wale async functions chalaye, ek waqt mein zyada se zyada `limit`: `limit` worker tasks shuru karo jo saanjhi list se agle function ka index lekar await karein, results index se rakho. Results kram se lautao. (1 s ke 6 jobs limit 2 ke saath → 3 s.)' }, starter: MINI + '\nasync def limited_gather(coro_funcs, limit):\n    pass\n',
      test: c`def job(i, d):
    async def f():
        await sleep(d); return i * 10
    return f
r, t = run(limited_gather([job(i, 1) for i in range(6)], 2))
assert r == [0, 10, 20, 30, 40, 50] and t == 3.0
assert run(limited_gather([job(0, 3), job(1, 1), job(2, 1), job(3, 1)], 2)) == ([0, 10, 20, 30], 3.0)`, solution: MINI + '\nasync def limited_gather(coro_funcs, limit):\n    results = [None] * len(coro_funcs)\n    todo = list(range(len(coro_funcs)))\n\n    async def worker():\n        while todo:\n            i = todo.pop(0)\n            results[i] = await coro_funcs[i]()\n\n    await gather(*(worker() for _ in range(limit)))\n    return results' } },
    { exercise: { task: { en: 'Producer and consumer: `async def producer(items, inbox)` appends each item to the list `inbox` every 1 s; `async def consumer(inbox, done, count)` checks every 0.5 s, moves any items from inbox to `done` (in order, upper-cased) and stops after `count` items. Write `async def pipeline(items)` running both concurrently and returning `done`.', hi: 'Producer aur consumer: `async def producer(items, inbox)` har 1 s par list `inbox` mein ek item jode; `async def consumer(inbox, done, count)` har 0.5 s jaanche, inbox ke items `done` mein le jaaye (kram se, upper-case) aur `count` items ke baad ruke. `async def pipeline(items)` likho jo dono ko saath chalaye aur `done` lautaye.' }, starter: MINI + '\nasync def producer(items, inbox):\n    pass\n\nasync def consumer(inbox, done, count):\n    pass\n\nasync def pipeline(items):\n    pass\n',
      test: c`r, t = run(pipeline(["a", "b", "c"]))
assert r == ["A", "B", "C"] and t == 3.0`, solution: MINI + '\nasync def producer(items, inbox):\n    for item in items:\n        await sleep(1)\n        inbox.append(item)\n\nasync def consumer(inbox, done, count):\n    while len(done) < count:\n        await sleep(0.5)\n        while inbox:\n            done.append(inbox.pop(0).upper())\n\nasync def pipeline(items):\n    inbox, done = [], []\n    await gather(producer(items, inbox), consumer(inbox, done, len(items)))\n    return done' } },
    { exercise: { task: { en: 'Drive a coroutine by hand (what an event loop does): write `drive(coro)` that keeps calling `coro.send(None)` and counts how many times it pauses, until StopIteration; return `(result, pauses)`. Test it with coroutines that await our `sleep` (each pause yields one request).', hi: 'Coroutine haath se chalao (event loop yahi karta hai): `drive(coro)` likho jo StopIteration tak `coro.send(None)` bulata rahe aur gine kitni baar ruka; `(result, pauses)` lautao. Hamare `sleep` ko await karne wale coroutines se test karo (har rukna ek request yield karta hai).' }, starter: MINI + '\ndef drive(coro):\n    pass\n',
      test: c`async def three_waits():
    await sleep(1); await sleep(2); await sleep(3)
    return "finished"
async def instant():
    return 5
assert drive(three_waits()) == ("finished", 3) and drive(instant()) == (5, 0)`, solution: MINI + '\ndef drive(coro):\n    pauses = 0\n    while True:\n        try:\n            coro.send(None)\n            pauses += 1\n        except StopIteration as stop:\n            return stop.value, pauses' } },
    { exercise: { task: { en: 'Deadline: write `async def with_deadline(coro_func, deadline, fallback)` that starts `coro_func()` as a task, and also a timer task that sleeps `deadline`; whichever finishes first decides: return the job\'s result if it finished by the deadline, else `fallback` (use `now()` after waiting the job to compare). Hint: wait for the job, then check if `await now()` ≤ deadline.', hi: 'Deadline: `async def with_deadline(coro_func, deadline, fallback)` likho jo `coro_func()` ko task ki tarah shuru kare; job deadline tak khatam hua to uska result, warna `fallback` lautaye (job ka intezaar karke `now()` se compare karo). Hint: job ka intezaar karo, phir jaancho `await now()` ≤ deadline.' }, starter: MINI + '\nasync def with_deadline(coro_func, deadline, fallback):\n    pass\n',
      test: c`async def quick():
    await sleep(1); return "fresh data"
async def slow():
    await sleep(5); return "too late"
assert run(with_deadline(quick, 2, "cached"))[0] == "fresh data" and run(with_deadline(slow, 2, "cached"))[0] == "cached"`, solution: MINI + '\nasync def with_deadline(coro_func, deadline, fallback):\n    start = await now()\n    task = await spawn(coro_func())\n    result = await wait(task)\n    if await now() - start <= deadline:\n        return result\n    return fallback' } },
  ],
};
