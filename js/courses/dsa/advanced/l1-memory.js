// DSA › Memory, flows and hard problems › 1. How memory works. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, cls, prog, lesson } from '../kit.js';

export default lesson('memory', 'How memory works', 'Memory kaise kaam karti hai',
  p(`Think of a very long street of small houses, each with a number. One house holds one **byte**. The number is its **address**. That is the main memory (RAM).

When your program makes a list, somebody must find a free row of houses for it. When nobody needs the list any more, somebody must free the houses again. This somebody is the **memory manager**. In Python you never see it, but it works all the time.

Two areas:

- The **call stack**: every running function call has a *frame* with its local variables. A call puts a frame on top, a \`return\` takes it away. Very simple, very fast. (Too many frames: \`RecursionError\`.)
- The **heap** (not the priority queue, only the same name!): all objects live here, for as long as they are needed. Free places appear anywhere, in any order. That is the interesting part.`,
    `Chhote gharon ki bahut lambi gali socho, har ghar ka ek number. Ek ghar mein ek **byte**. Number uska **address** hai. Yahi main memory (RAM) hai.

Program list banata hai to kisi ko uske liye gharon ki khaali line dhoondhni padti hai. List ki zaroorat khatam ho to kisi ko ghar wapas khaali karne padte hain. Ye kaam **memory manager** karta hai. Python mein tum use kabhi nahi dekhte, par wo hamesha kaam karta hai.

Do areas:

- **Call stack**: har chalte function call ka ek *frame* jisme local variables. Call frame upar rakhta hai, \`return\` hata deta hai. Bahut aasaan, bahut tez. (Bahut zyada frames: \`RecursionError\`.)
- **Heap** (priority queue nahi, bas naam same!): saare objects yahan rehte hain, jab tak zaroorat ho. Khaali jagah kahin bhi, kisi bhi kram mein banti hai. Yahi mazedaar hissa hai.`),
  h('Finding a hole', 'Khaali jagah dhoondhna'),
  p(`The free areas are called **holes**. A request says "I need k bytes in one piece". Which hole should it get?

| Strategy | Rule | Effect |
|---|---|---|
| first fit | the first hole that is large enough | fast, good in practice |
| next fit | like first fit, but go on where the last search ended | spreads the blocks over the memory |
| best fit | the smallest hole that is large enough | leaves many tiny useless rests |
| worst fit | the largest hole | large holes are gone soon |

After some time the free memory lies in many small pieces: **fragmentation**. Then there may be 1000 free bytes, but no place for a block of 100. Two cures: neighbouring holes are **joined** at once when a block is freed, and some systems **move** all blocks together (*compaction*).`,
    `Khaali areas ko **holes** kehte hain. Request kehti hai "mujhe k bytes ek saath chahiye". Kaunsa hole dein?

| Strategy | Niyam | Asar |
|---|---|---|
| first fit | pehla kaafi bada hole | tez, practice mein achha |
| next fit | first fit jaisa, par wahan se aage jahan pichhli khoj ruki | blocks poori memory mein failte hain |
| best fit | sabse chhota kaafi bada hole | bahut saare chhote bekaar tukde bachte hain |
| worst fit | sabse bada hole | bade holes jaldi khatam |

Kuch time baad khaali memory bahut saare chhote tukdon mein hoti hai: **fragmentation**. Tab 1000 bytes khaali ho sakte hain, par 100 ke block ki jagah nahi. Do ilaaj: block free hote hi padosi holes **jod** diye jaate hain, aur kuch systems saare blocks ko **khiska** kar saath laate hain (*compaction*).`),
  ex('Four strategies, the same requests', 'Chaar strategies, wahi requests', c`def choose(holes, k, rule, start=0):
    """holes: list of (address, size) sorted by address"""
    fits = [(a, s) for a, s in holes if s >= k]
    if not fits:
        return None
    if rule == "first":
        return fits[0]
    if rule == "best":
        return min(fits, key=lambda x: x[1])
    if rule == "worst":
        return max(fits, key=lambda x: x[1])
    later = [x for x in fits if x[0] >= start]         # next fit
    return later[0] if later else fits[0]

for rule in ("first", "next", "best", "worst"):
    holes, start, places = [(0, 30), (50, 12), (80, 45)], 0, []
    for k in (10, 12, 25, 18):
        hole = choose(holes, k, rule, start)
        if hole is None:
            places.append("no place")
            continue
        a, s = hole
        i = holes.index(hole)
        holes[i:i + 1] = [(a + k, s - k)] if s > k else []
        places.append(a)
        start = a + k
    print(f"{rule:>5}: addresses {places}, holes left {holes}")`,
    `- The block is cut from the **front** of the hole; the rest stays a hole.
- Best fit puts the 12 into the hole of exactly 12 bytes: no rest at all.
- Which strategy wins depends on the requests. In the exercises you build the simulator and try it.`,
    `- Block hole ke **aage** se kaata jaata hai; baaki hole rehta hai.
- Best fit 12 ko theek 12 bytes wale hole mein rakhta hai: koi tukda nahi bachta.
- Kaunsi strategy jeetegi ye requests par depend karta hai. Exercises mein tum simulator banaoge aur aazmaoge.`),
  h('Who takes the rubbish away?', 'Kachra kaun uthata hai?'),
  p(`In C the programmer must free memory himself. Forgetting it is a *memory leak*; freeing too early is a crash. Python does it for you, with two methods:

1. **Reference counting.** Every object counts how many names, list places and so on point to it. When the counter falls to 0, it is freed at once. Weak point: two objects that point to **each other** never reach 0, even if nobody else needs them.
2. **Mark and sweep** (the *garbage collector*). Begin with the *roots* (all variables of running functions and modules). Walk along all references and **mark** what you reach: that is a DFS. Then **sweep**: everything unmarked is rubbish, also circles.

So the memory of your computer is a graph, and garbage collection is graph search.`,
    `C mein programmer ko memory khud free karni padti hai. Bhoolna *memory leak* hai; bahut jaldi free karna crash. Python tumhare liye karta hai, do tareekon se:

1. **Reference counting.** Har object ginta hai kitne naam, list ki jagah waghera usko point karte hain. Counter 0 hote hi turant free. Kamzori: do objects jo **ek doosre** ko point karte hain kabhi 0 nahi hote, chahe kisi aur ko zaroorat na ho.
2. **Mark aur sweep** (*garbage collector*). *Roots* (chalte functions aur modules ke saare variables) se shuru. Saare references par chalo aur jo mile use **mark** karo: ye DFS hai. Phir **sweep**: jo mark nahi wo kachra, circles bhi.

To tumhare computer ki memory ek graph hai, aur garbage collection graph search.`),
  ex('Reference counts in real Python', 'Asli Python mein reference counts', c`import sys, gc

class Node:
    def __init__(self, name):
        self.name, self.friend = name, None

    def __del__(self):
        print("   freed:", self.name)

a = Node("A")
print(sys.getrefcount(a) - 1)          # minus the one of the call itself
b = a
print(sys.getrefcount(a) - 1)
del b
print("delete the last name of A:")
del a

x, y = Node("X"), Node("Y")
x.friend, y.friend = y, x              # a circle
print("delete both names of the circle:")
del x, y
print("nothing happened, now the collector runs:")
gc.collect()`,
    `- \`del\` deletes a **name**, not the object. The object goes when its last reference goes.
- X and Y hold each other; only the garbage collector finds out that nobody can reach them.`,
    `- \`del\` **naam** mitata hai, object nahi. Object tab jaata hai jab uska aakhri reference jaaye.
- X aur Y ek doosre ko pakde hain; sirf garbage collector samajhta hai ki un tak koi pahunch nahi sakta.`),
  h('Near and far memory', 'Paas aur door ki memory'),
  p(`Not all memory is equally fast. If one step in the processor took **one second**, then:

| Where | Real time | In our slow world |
|---|---|---|
| register / L1 cache | about 1 ns | 1 – 4 seconds |
| main memory (RAM) | about 100 ns | several minutes |
| SSD | about 100 µs | a day or more |
| hard disk | about 10 ms | several months |

So the computer never fetches a single byte from far away. It fetches a whole **block** (*cache line* of 64 bytes, *page* of 4096 bytes) and hopes that you need the neighbours next. Programs that walk through memory **in order** profit from it. That is why an array is much faster in practice than a linked list with the same O(n).`,
    `Saari memory ek jaisi tez nahi. Agar processor ka ek kadam **ek second** leta, to:

| Kahan | Asli time | Hamari slow duniya mein |
|---|---|---|
| register / L1 cache | lagbhag 1 ns | 1 – 4 second |
| main memory (RAM) | lagbhag 100 ns | kai minute |
| SSD | lagbhag 100 µs | ek din ya zyada |
| hard disk | lagbhag 10 ms | kai mahine |

Isliye computer door se kabhi akela byte nahi laata. Poora **block** laata hai (*cache line* 64 bytes, *page* 4096 bytes) aur ummeed karta hai ki tumhe agle padosi chahiye honge. Jo programs memory mein **kram se** chalte hain unhe fayda hota hai. Isiliye same O(n) par bhi array, linked list se practice mein bahut tez hai.`),
  quiz(
    mcq('Free holes: 100, 500, 200, 300 (in this order). A request for 210. Best fit takes …', 'Khaali holes: 100, 500, 200, 300 (is kram mein). 210 ki request. Best fit kaunsa lega?', ['300', '500', '200', '100'], 0, 'The smallest one that is large enough.', 'Sabse chhota jo kaafi bada ho.'),
    mcq('Same holes, first fit?', 'Wahi holes, first fit?', ['500', '300', '200', '100'], 0, '100 is too small, 500 is the first that fits.', '100 chhota hai, 500 pehla jo fit hota hai.'),
    mcq('Two objects point to each other, nobody else to them. Who frees them?', 'Do objects ek doosre ko point karte hain, aur koi nahi. Kaun free karta hai?', [['Mark and sweep', 'Mark aur sweep'], ['Reference counting', 'Reference counting'], ['Nobody can', 'Koi nahi kar sakta']], 0, 'Both counters stay at 1.', 'Dono counters 1 par rehte hain.'),
    mcq('A processor with 64-bit addresses could address 2⁶⁴ memory cells. A machine writes 10 billion cells per second. How long would filling all of them take?', '64-bit addresses wala processor 2⁶⁴ cells tak pahunch sakta hai. Machine har second 10 arab cells likhti hai. Sab bharne mein kitna time?', [['Almost 60 years', 'Lagbhag 60 saal'], ['About 30 minutes', 'Lagbhag 30 minute'], ['About two days', 'Lagbhag do din']], 0, '2⁶⁴ ≈ 1.8 · 10¹⁹, divided by 10¹⁰ per second is 1.8 · 10⁹ seconds. Nobody will buy a computer with that much memory: at ₹200 per GB it would cost more than ₹3 lakh crore.', '2⁶⁴ ≈ 1.8 · 10¹⁹, bhaag 10¹⁰ har second = 1.8 · 10⁹ second. Itni memory wala computer koi nahi khareedega: ₹200 per GB par ₹3 lakh crore se zyada.'),
  ),

  h('Practice: holes and blocks', 'Practice: holes aur blocks'),
  fn({ en: '**Where does it go?** `holes`: list of `(address, size)` sorted by address; request of k bytes; `rule` is "first", "best" or "worst" (equal sizes: the smaller address). Return the address, or −1.', hi: '**Kahan jaayega?** `holes`: address se sorted `(address, size)` ki list; k bytes ki request; `rule` "first", "best" ya "worst" (barabar size: chhota address). Address return karo, ya −1.', sig: 'pick_hole(holes, k, rule)',
    sol: c`def pick_hole(holes, k, rule):
    fits = [(size, a) for a, size in holes if size >= k]
    if not fits:
        return -1
    if rule == "first":
        return fits[0][1]
    if rule == "best":
        return min(fits)[1]
    return min(fits, key=lambda x: (-x[0], x[1]))[1]`, gen: '((lambda q: [(a, R.randint(1, 9)) for a in sorted(q)])(R.sample(range(0, 200, 10), R.randint(1, 7))), R.randint(1, 9), R.choice(["first", "best", "worst"]))', ex: ['pick_hole([(0, 100), (150, 500), (700, 200), (950, 300)], 210, "best") == 950', 'pick_hole([(0, 5)], 6, "first") == -1'] }),
  fn({ en: '**Join neighbours.** `holes`: list of `(address, size)` in any order, no overlaps. Return the sorted list after joining all holes that touch.', hi: '**Padosi jodo.** `holes`: kisi bhi kram mein `(address, size)`, koi overlap nahi. Chhoone wale saare holes jodne ke baad sorted list return karo.', sig: 'join_holes(holes)', one: true,
    sol: c`def join_holes(holes):
    out = []
    for a, size in sorted(holes):
        if out and out[-1][0] + out[-1][1] == a:
            out[-1] = (out[-1][0], out[-1][1] + size)
        else:
            out.append((a, size))
    return out`, ref: c`def join_holes(holes):
    cells = {x for a, s in holes for x in range(a, a + s)}
    out = []
    for x in sorted(cells):
        if x - 1 not in cells:
            y = x
            while y in cells:
                y += 1
            out.append((x, y - x))
    return out`, gen: '(lambda f: f(f, 0, []))(lambda f, a, acc: R.sample(acc, len(acc)) if len(acc) == R.randint(1, 8) or a > 60 else f(f, a + (s := R.randint(1, 6)) + R.choice([0, 0, 1, 3]), acc + [(a, s)]))', ex: ['join_holes([(10, 5), (0, 10), (20, 2)]) == [(0, 15), (20, 2)]'] }),
  fn({ en: '**How broken is the memory?** Fragmentation = 1 − (largest hole) / (all free bytes). `sizes`: sizes of the holes. No free byte: 0.0.', hi: '**Memory kitni tooti hai?** Fragmentation = 1 − (sabse bada hole) / (saare free bytes). `sizes`: holes ke sizes. Koi free byte nahi: 0.0.', sig: 'fragmentation(sizes)', one: true, mode: 'float',
    sol: c`def fragmentation(sizes):
    return 1 - max(sizes) / sum(sizes) if sum(sizes) else 0.0`, gen: 'rand_list(R, R.randint(0, 8), 1, 50)', ex: ['fragmentation([10, 10, 20]) == 0.5', 'fragmentation([]) == 0.0'] }),
  fn({ en: '**Push together.** `blocks`: `(name, address, size)` in any order. Move all blocks to the front without changing their order in memory. Return `(new, free)`: a dict name → new address, and the first free address.', hi: '**Saath khiskao.** `blocks`: kisi bhi kram mein `(name, address, size)`. Saare blocks aage khiskao, memory mein unka kram wahi rahe. `(new, free)` return karo: dict name → naya address, aur pehla free address.', sig: 'compact(blocks)', one: true,
    sol: c`def compact(blocks):
    new, free = {}, 0
    for name, _, size in sorted(blocks, key=lambda b: b[1]):
        new[name] = free
        free += size
    return new, free`, gen: '(lambda n: R.sample([(chr(97 + i), 20 * i + R.randint(0, 9), R.randint(1, 10)) for i in range(n)], n))(R.randint(0, 7))', ex: ['compact([("b", 50, 5), ("a", 10, 20)]) == ({"a": 0, "b": 20}, 25)'] }),
  cls({ name: 'MemoryManager', en: '**The simulator.** `MemoryManager(size, rule)` with the rules "first", "next", "best", "worst" manages the addresses 0 … size − 1. `alloc(name, k)` returns the start address (always the front of the chosen hole; equal sizes: smaller address) or −1. `release(name)` frees this block, joins neighbouring holes and returns True (False if there is no such block). `holes()` returns the sorted list of `(address, size)`. Next fit: look for the first hole **that begins at or after** the end of the last block given out, otherwise begin again at 0.', hi: '**Simulator.** `MemoryManager(size, rule)`, rules "first", "next", "best", "worst", addresses 0 … size − 1 sambhalta hai. `alloc(name, k)` start address (hamesha chune hue hole ka aage; barabar size: chhota address) ya −1. `release(name)` ye block free karta hai, padosi holes jodta hai aur True deta hai (aisa block na ho to False). `holes()` `(address, size)` ki sorted list. Next fit: pehla hole jo pichhle diye block ke ant **par ya uske baad shuru** ho, warna phir 0 se.',
    starter: c`class MemoryManager:
    def __init__(self, size, rule):
        pass

    def alloc(self, name, k):
        pass

    def release(self, name):
        pass

    def holes(self):
        pass
`,
    sol: c`class MemoryManager:
    def __init__(self, size, rule):
        self._free, self._rule = [(0, size)], rule
        self._used, self._last = {}, 0

    def alloc(self, name, k):
        fits = [(a, s) for a, s in self._free if s >= k]
        if not fits:
            return -1
        if self._rule == "best":
            hole = min(fits, key=lambda x: (x[1], x[0]))
        elif self._rule == "worst":
            hole = min(fits, key=lambda x: (-x[1], x[0]))
        elif self._rule == "next":
            hole = next((x for x in fits if x[0] >= self._last), fits[0])
        else:
            hole = fits[0]
        a, s = hole
        i = self._free.index(hole)
        self._free[i:i + 1] = [(a + k, s - k)] if s > k else []
        self._used[name] = (a, k)
        self._last = a + k
        return a

    def release(self, name):
        if name not in self._used:
            return False
        joined = []
        for x, s in sorted(self._free + [self._used.pop(name)]):
            if joined and sum(joined[-1]) == x:
                joined[-1] = (joined[-1][0], joined[-1][1] + s)
            else:
                joined.append((x, s))
        self._free = joined
        return True

    def holes(self):
        return self._free[:]`,
    ops: '[[(100, "best"), ("alloc", "a", 30), ("alloc", "b", 20), ("alloc", "c", 10), ("release", "a"), ("release", "c"), ("holes",), ("alloc", "d", 25), ("holes",), ("release", "x")], [(20, "next"), ("alloc", "a", 5), ("alloc", "b", 5), ("alloc", "c", 5), ("release", "a"), ("alloc", "d", 3), ("alloc", "e", 3), ("holes",)]]',
    n: 60, gen: '(lambda names: [(R.choice([30, 40, 60]), R.choice(["first", "next", "best", "worst"]))] + [op for i, x in enumerate(names) for op in ([("alloc", x, R.randint(1, 14))] + ([("release", R.choice(names[:i + 1]))] if R.random() < 0.6 else []) + ([("holes",)] if R.random() < 0.4 else []))] + [("holes",)])("abcdefghijklmnop")' }),
  fn({ en: '**Which rule is best here?** `ops`: numbers; k > 0 asks for k bytes, −j frees the block of the j-th request (from 1; if that request failed, nothing happens). Return a dict rule → number of failed requests for the rules "first", "next", "best", "worst" (same details as above).', hi: '**Yahan kaunsa rule best?** `ops`: numbers; k > 0 k bytes maangta hai, −j j-vi request (1 se) ka block free karta hai (wo request fail thi to kuch nahi). Rules "first", "next", "best", "worst" ke liye dict rule → fail requests return karo (details upar jaisi).', sig: 'compare_rules(size, ops)',
    sol: c`def compare_rules(size, ops):
    result = {}
    for rule in ("first", "next", "best", "worst"):
        cells, last, given, failed = [0] * size, 0, [], 0
        for op in ops:
            if op < 0:
                block = given[-op - 1]
                if block:
                    a, k = block
                    cells[a:a + k] = [0] * k
                    given[-op - 1] = None
                continue
            holes, a = [], 0                                  # look at the memory cell by cell
            while a < size:
                b = a
                while b < size and cells[b] == 0:
                    b += 1
                if b - a >= op:
                    holes.append((a, b - a))
                a = b + 1
            if not holes:
                failed += 1
                given.append(None)
                continue
            if rule == "best":
                a = min(holes, key=lambda x: (x[1], x[0]))[0]
            elif rule == "worst":
                a = min(holes, key=lambda x: (-x[1], x[0]))[0]
            elif rule == "next":
                a = next((x for x, _ in holes if x >= last), holes[0][0])
            else:
                a = holes[0][0]
            cells[a:a + op] = [1] * op
            given.append((a, op))
            last = a + op
        result[rule] = failed
    return result`, gen: '(R.choice([20, 30, 40]), (lambda f: f(f, [], 0, 0))(lambda f, o, n, k: o if k == 25 else (f(f, o + [-R.randint(1, n)], n, k + 1) if n and R.random() < 0.45 else f(f, o + [R.randint(1, 12)], n + 1, k + 1))))', ex: ['compare_rules(10, [4, 4, -1, 3, 5]) == {"first": 1, "next": 1, "best": 1, "worst": 1}'] }),
  fn({ en: '**The buddy system.** The memory has 2ᵏ bytes. A request is rounded up to a power of two. A free block that is too large is cut into two halves ("buddies") again and again; always take the smallest free block that is large enough, with the smallest address. Return the addresses of all requests (−1 if impossible). Nothing is freed.', hi: '**Buddy system.** Memory 2ᵏ bytes. Request agli power of two tak round hoti hai. Zyada bada free block baar-baar do aadhon ("buddies") mein kaata jaata hai; hamesha sabse chhota kaafi bada free block, sabse chhote address wala. Saari requests ke addresses return karo (namumkin: −1). Kuch free nahi hota.', sig: 'buddy_places(k, requests)',
    sol: c`def buddy_places(k, requests):
    free, out = [(1 << k, 0)], []                       # (size, address)
    for need in requests:
        size = 1
        while size < need:
            size *= 2
        fits = [b for b in free if b[0] >= size]
        if not fits:
            out.append(-1)
            continue
        s, a = min(fits)
        free.remove((s, a))
        while s > size:
            s //= 2
            free.append((s, a + s))                     # the right half stays free
        out.append(a)
    return out`, gen: '(R.randint(3, 6), rand_list(R, R.randint(1, 8), 1, 20))', ex: ['buddy_places(4, [3, 5, 2, 4]) == [0, 8, 4, -1]'] }),

  h('Practice: garbage', 'Practice: kachra'),
  fn({ en: '**Mark and sweep.** `refs[x]`: list of the objects x points to (dict for all objects); `roots`: directly reachable. Return the sorted list of the garbage.', hi: '**Mark aur sweep.** `refs[x]`: x jin objects ko point karta hai (saare objects ka dict); `roots`: seedhe pahunch wale. Kachre ki sorted list return karo.', sig: 'unreachable(roots, refs)',
    sol: c`def unreachable(roots, refs):
    marked, stack = set(roots), list(roots)
    while stack:
        for y in refs[stack.pop()]:
            if y not in marked:
                marked.add(y)
                stack.append(y)
    return sorted(x for x in refs if x not in marked)`, gen: '(lambda n: (R.sample(range(n), R.randint(0, 2)), {x: [y for y in range(n) if R.random() < 0.2] for x in range(n)}))(R.randint(2, 9))', ex: ['unreachable([0], {0: [1], 1: [], 2: [3], 3: [2]}) == [2, 3]'] }),
  fn({ en: '**What reference counting misses.** Same input. At first all objects live, and the roots hold one reference each to their objects. Free every object whose counter is 0, which lowers the counters of the objects it points to, and so on. Return the sorted list of the garbage that is **never** freed this way (circles and everything they hold).', hi: '**Reference counting se kya chhoot-ta hai.** Wahi input. Shuru mein saare objects zinda, roots apne objects ko ek-ek reference dete hain. Jiska counter 0 ho use free karo, isse uske point kiye objects ke counters ghatte hain, aur aage. Wo kachra sorted return karo jo aise **kabhi** free nahi hota (circles aur jo wo pakde hain).', sig: 'missed_by_counting(roots, refs)',
    sol: c`def missed_by_counting(roots, refs):
    count = dict.fromkeys(refs, 0)
    for x in list(roots) + [y for ys in refs.values() for y in ys]:
        count[x] += 1
    dead = [x for x in refs if count[x] == 0]
    for x in dead:                                     # the list grows: like Kahn's algorithm
        for y in refs[x]:
            count[y] -= 1
            if count[y] == 0:
                dead.append(y)
    alive, stack = set(roots), list(roots)
    while stack:
        for y in refs[stack.pop()]:
            if y not in alive:
                alive.add(y)
                stack.append(y)
    return sorted(set(refs) - set(dead) - alive)`, ref: c`def missed_by_counting(roots, refs):
    live = set(refs)
    while True:
        z = {x for x in live if x not in roots and not any(x in refs[y] for y in live)}
        if not z:
            break
        live -= z
    ok = set(roots)
    for _ in refs:
        ok |= {y for x in ok for y in refs[x]}
    return sorted(live - ok)`, gen: '(lambda n: (R.sample(range(n), R.randint(0, 2)), {x: [y for y in range(n) if R.random() < 0.18] for x in range(n)}))(R.randint(2, 9))', ex: ['missed_by_counting([0], {0: [1], 1: [], 2: [3], 3: [2], 4: [1]}) == [2, 3]'] }),
  cls({ name: 'NodePool', en: '**A linked list inside an array.** `NodePool(n)`: n node places. `new(value)` returns the index of a free place (or −1), `drop(i)` frees it, `value(i)` returns the stored value. The free places themselves form a linked list (*free list*): the place freed **last** is given out first; in the beginning 0, 1, 2, …. All in O(1), no search.', hi: '**Array ke andar linked list.** `NodePool(n)`: n nodes ki jagah. `new(value)` khaali jagah ka index (ya −1), `drop(i)` free karta hai, `value(i)` rakhi value. Khaali jagahein khud ek linked list (*free list*) hain: jo **aakhri** mein free hui wo pehle milti hai; shuru mein 0, 1, 2, …. Sab O(1), koi khoj nahi.',
    starter: c`class NodePool:
    def __init__(self, n):
        pass

    def new(self, value):
        pass

    def drop(self, i):
        pass

    def value(self, i):
        pass
`,
    sol: c`class NodePool:
    def __init__(self, n):
        self._next = list(range(1, n)) + [-1] if n else []     # a free place stores the next free place
        self._value = [None] * n
        self._free = 0 if n else -1

    def new(self, value):
        i = self._free
        if i != -1:
            self._free = self._next[i]
            self._value[i] = value
        return i

    def drop(self, i):
        self._value[i] = None
        self._next[i], self._free = self._free, i

    def value(self, i):
        return self._value[i]`,
    ops: '[[(3,), ("new", 7), ("new", 8), ("new", 9), ("new", 1), ("drop", 0), ("drop", 2), ("new", 5), ("new", 6), ("value", 2), ("value", 0)], [(0,), ("new", 1)]]', gen: '(lambda n: [(n,)] + [("new", R.randint(1, 99)) for _ in range(n)] + [x for i in R.sample(range(n), n) for x in ([("drop", i)] if R.random() < 0.6 else [("value", i)])] + [("new", R.randint(1, 99)) for _ in range(n)])(R.randint(1, 8))' }),

  h('Practice: addresses', 'Practice: addresses'),
  fn({ en: '**Where is table[i][j]?** A table with `cols` columns is stored row after row from address `base`; each element needs `size` bytes. Return the address of row i, column j.', hi: '**table[i][j] kahan hai?** `cols` columns ka table address `base` se row ke baad row rakha hai; har element `size` bytes. Row i, column j ka address return karo.', sig: 'cell_address(base, size, cols, i, j)',
    sol: c`def cell_address(base, size, cols, i, j):
    return base + (i * cols + j) * size`, gen: '(lambda m: (R.randint(0, 5000), R.choice([1, 2, 4, 8]), m, R.randint(0, 20), R.randrange(m)))(R.randint(1, 30))', ex: ['cell_address(1000, 4, 10, 2, 3) == 1092'] }),
  fn({ en: '**Struct size** (C interview classic). The fields have the given sizes (1, 2, 4 or 8). A field of size s must begin at an address divisible by s, and the total size must be divisible by the largest field. Return the total size with the needed gaps.', hi: '**Struct size** (C interview classic). Fields ke sizes diye hain (1, 2, 4 ya 8). Size s wala field s se divide hone wale address par shuru ho, aur kul size sabse bade field se divide ho. Zaroori gaps ke saath kul size return karo.', sig: 'struct_size(fields)', one: true,
    sol: c`def struct_size(fields):
    end = 0
    for s in fields:
        end = -(-end // s) * s + s                  # next multiple of s, then the field itself
    big = max(fields)
    return -(-end // big) * big`, ref: c`def struct_size(fields):
    e = 0
    for s in fields + [max(fields)]:
        while e % s:
            e += 1
        e += s
    return e - max(fields)`, gen: '[R.choice([1, 2, 4, 8]) for _ in range(R.randint(1, 8))]', ex: ['struct_size([1, 4, 1]) == 12', 'struct_size([4, 1, 1]) == 8', 'struct_size([8]) == 8'] }),
  fn({ en: '**Bytes of a number.** Return the list of the n bytes of x (0 ≤ x < 256ⁿ) in *little endian* order: the lowest byte first (so most processors store it).', hi: '**Number ke bytes.** x (0 ≤ x < 256ⁿ) ke n bytes ki list *little endian* kram mein return karo: sabse chhota byte pehle (zyadatar processors aise rakhte hain).', sig: 'little_endian(x, n)', forbid: ['to_bytes'],
    sol: c`def little_endian(x, n):
    out = []
    for _ in range(n):
        x, byte = divmod(x, 256)
        out.append(byte)
    return out`, gen: '(lambda n: (R.randrange(256 ** n), n))(R.randint(1, 5))', ex: ['little_endian(258, 4) == [2, 1, 0, 0]'] }),
  fn({ en: '**By rows or by columns?** A table with `rows` × `cols` numbers lies row after row in memory; one block holds B numbers (the table begins at a block border). The fast memory has room for only **one** block. Return `(a, b)`: how many blocks are fetched if you read the table row by row, and column by column.', hi: '**Row se ya column se?** `rows` × `cols` numbers ka table memory mein row ke baad row; ek block mein B numbers (table block border par shuru). Fast memory mein sirf **ek** block ki jagah. `(a, b)` return karo: table row by row aur column by column padhne par kitne blocks laaye jaate hain.', sig: 'blocks_fetched(rows, cols, B)',
    sol: c`def blocks_fetched(rows, cols, B):
    def fetch(order):
        now, count = None, 0
        for i, j in order:
            block = (i * cols + j) // B
            if block != now:
                now, count = block, count + 1
        return count

    return (fetch((i, j) for i in range(rows) for j in range(cols)), fetch((i, j) for j in range(cols) for i in range(rows)))`, gen: '(R.randint(1, 12), R.randint(1, 12), R.randint(1, 8))', ex: ['blocks_fetched(100, 100, 10) == (1000, 10000)', 'blocks_fetched(2, 2, 4) == (1, 1)'] }),
  fn({ en: '**The deepest moment.** `events`: a positive number s = a function is called and its frame needs s bytes; 0 = the running function returns. Return the most bytes on the call stack at any time.', hi: '**Sabse gehra pal.** `events`: positive number s = function call, frame ko s bytes chahiye; 0 = chalta function return karta hai. Call stack par kisi bhi samay sabse zyada bytes return karo.', sig: 'stack_peak(events)', one: true,
    sol: c`def stack_peak(events):
    frames, used, peak = [], 0, 0
    for e in events:
        if e:
            frames.append(e)
            used += e
            peak = max(peak, used)
        else:
            used -= frames.pop()
    return peak`, gen: '(lambda f: f(f, [], 0, R.randint(1, 16)))(lambda f, o, d, k: o if k == 0 else (f(f, o + [0], d - 1, k - 1) if d and R.random() < 0.45 else f(f, o + [R.randint(1, 40)], d + 1, k - 1)))', ex: ['stack_peak([10, 20, 0, 5, 5, 0, 0, 0]) == 30'] }),
  prog({ en: '**OPPE-style: memory commands.** The first line is the size of the memory. Then until the input line `end`: `new NAME k` (first fit; print the address, or `full`), `free NAME` (print `ok` or `unknown`), `show` (print the holes as `address:size` separated by spaces, or `none`). A name is used only once at a time.', hi: '**OPPE-style: memory commands.** Pehli line memory ka size. Phir line `end` tak: `new NAME k` (first fit; address ya `full` print), `free NAME` (`ok` ya `unknown` print), `show` (holes `address:size` spaces ke saath, ya `none`). Ek naam ek samay ek hi baar.',
    sol: c`size = int(input())
blocks = {}                                          # name -> (address, size)

def holes():
    out, a = [], 0
    for start, k in sorted(blocks.values()) + [(size, 0)]:
        if start > a:
            out.append((a, start - a))
        a = start + k
    return out

while (line := input()) != "end":
    word = line.split()
    if word[0] == "new":
        k = int(word[2])
        place = next((a for a, s in holes() if s >= k), None)
        if place is None:
            print("full")
        else:
            blocks[word[1]] = (place, k)
            print(place)
    elif word[0] == "free":
        print("ok" if blocks.pop(word[1], None) else "unknown")
    else:
        print(" ".join(f"{a}:{s}" for a, s in holes()) or "none")`, inputs: ['20\nnew a 8\nnew b 8\nfree a\nshow\nnew c 5\nnew d 9\nfree x\nend', '5\nnew a 5\nshow\nend'], gen: '(lambda names: f"{R.randint(10, 30)}\\n" + "".join(R.choice([f"new {x} {R.randint(1, 12)}\\n", f"new {x} {R.randint(1, 6)}\\nshow\\n", f"new {x} {R.randint(1, 8)}\\nfree {R.choice(names)}\\n"]) for x in names) + "show\\nend")("abcdefgh"[:R.randint(1, 8)])' }),
);
