// DSA › Contest and interview sets › Interview practice 2: design a class. Original wording for CodeSeekho.
import { c, p, h, tip, warn, quiz, mcq, fn, cls, prog, lesson } from '../kit.js';

export default lesson('mock-2', 'Interview practice 2: design a class', 'Interview practice 2: class design karo',
  p(`"Design a leaderboard." "Design an ATM." In a design question you choose the **data structures** and write a small class. The interviewer watches three things: do you ask about the requirements, do you choose fitting structures, is the code clean?

**How to begin**

1. Write down the **methods** with their inputs and outputs.
2. Ask how **often** each one is called. The frequent ones must be fast.
3. For each method ask: which structure makes *this* one fast? Often you need **two structures together** that are kept in step: a dict for finding + a heap or a linked list for the order.
4. Say the running time of each method.

| I need … | Structure |
|---|---|
| find by key | dict |
| smallest / largest again and again | heap (with lazy deletion) |
| order of use, remove in the middle | doubly linked list + dict, or \`OrderedDict\` |
| undo | stack |
| sums over ranges that change | Fenwick tree |
| beginnings of words | trie |
| "value at time t" | list per key + binary search |`,
    `"Leaderboard design karo." "ATM design karo." Design sawaal mein tum **data structures** chunte ho aur chhoti class likhte ho. Interviewer teen cheezein dekhta hai: requirements poochhte ho, sahi structures chunte ho, code saaf hai?

**Shuru kaise karein**

1. **Methods** unke input aur output ke saath likho.
2. Poochho har ek **kitni baar** call hoga. Zyada wale tez hone chahiye.
3. Har method ke liye poochho: *ise* kaunsa structure tez banata hai? Aksar **do structures saath** chahiye jo ek saath update hon: dhoondhne ke liye dict + kram ke liye heap ya linked list.
4. Har method ka running time bolo.

| Mujhe chahiye … | Structure |
|---|---|
| key se dhoondhna | dict |
| baar-baar sabse chhota / bada | heap (lazy deletion ke saath) |
| use ka kram, beech se hatana | doubly linked list + dict, ya \`OrderedDict\` |
| undo | stack |
| badalti ranges ke jod | Fenwick tree |
| words ki shuruaat | trie |
| "time t par value" | har key ki list + binary search |`),
  quiz(
    mcq('A cache must find by key in O(1) and throw out the least recently used in O(1). Which pair of structures?', 'Cache ko key se O(1) mein dhoondhna aur least recently used O(1) mein nikaalna hai. Kaunsi jodi?', [['Dict + doubly linked list', 'Dict + doubly linked list'], ['Two heaps', 'Do heaps'], ['Sorted list', 'Sorted list']], 0, 'The dict points to the list nodes.', 'Dict list ke nodes ko point karta hai.'),
    mcq('"Lazy deletion" in a heap means …', 'Heap mein "lazy deletion" matlab …', [['Old entries stay in the heap and are ignored when they reach the top', 'Purani entries heap mein rehti hain aur top par aane par ignore hoti hain'], ['Deleting at night', 'Raat ko delete karna'], ['Never deleting anything', 'Kabhi kuch delete na karna']], 0, 'Compare the entry with the current value in a dict.', 'Entry ko dict ki abhi wali value se compare karo.'),
  ),

  h('Warm-up designs', 'Warm-up designs'),
  cls({ name: 'NoughtsBoard', en: '`NoughtsBoard(n)`: n × n board. `move(row, col, player)` (player 1 or 2, always legal) returns the winner\'s number or 0; once somebody has won, always his number. O(1) per move: only counters for rows, columns and diagonals.', hi: '`NoughtsBoard(n)`: n × n board. `move(row, col, player)` (player 1 ya 2, hamesha legal) jeetne wale ka number ya 0 return karta hai; koi jeet jaaye to hamesha uska number. Har move O(1): sirf rows, columns aur diagonals ke counters.',
    starter: c`class NoughtsBoard:
    def __init__(self, n):
        pass

    def move(self, row, col, player):
        pass
`,
    sol: c`class NoughtsBoard:
    def __init__(self, n):
        self._n, self._count, self._winner = n, {}, 0

    def move(self, row, col, player):
        lines = [("row", row), ("col", col)]
        if row == col:
            lines.append(("diagonal", 0))
        if row + col == self._n - 1:
            lines.append(("diagonal", 1))
        for line in lines:
            key = (player, line)
            self._count[key] = self._count.get(key, 0) + 1
            if self._count[key] == self._n and not self._winner:
                self._winner = player
        return self._winner`, ref: c`class NoughtsBoard:
    def __init__(self, n):
        self.g = [[0] * n for _ in range(n)]
        self.w = 0

    def move(self, r, k, p):
        g = self.g
        g[r][k] = p
        n = len(g)
        L = g + [list(q) for q in zip(*g)] + [[g[i][i] for i in range(n)], [g[i][n - 1 - i] for i in range(n)]]
        self.w = self.w or (p if [p] * n in L else 0)
        return self.w`,
    ops: '[[(3,), (\'move\', 2, 0, 1), (\'move\', 0, 0, 2), (\'move\', 1, 1, 1), (\'move\', 0, 2, 2), (\'move\', 1, 0, 1), (\'move\', 0, 1, 2), (\'move\', 1, 2, 1), (\'move\', 2, 2, 2), (\'move\', 2, 1, 1)]]', gen: '(lambda n: [(n,)] + [("move", k // n, k % n, 1 + i % 2) for i, k in enumerate(R.sample(range(n * n), n * n))])(R.randint(1, 4))' }),
  cls({ name: 'CashMachine', en: 'Notes 20, 50, 100, 200, 500. `CashMachine()`, `deposit(counts)` (five counts, smallest note first), `withdraw(amount)`: always as many of the **largest** notes as possible; returns the five counts, or `[-1]` (nothing is taken) if that doesn\'t work out exactly.', hi: 'Notes 20, 50, 100, 200, 500. `CashMachine()`, `deposit(counts)` (paanch gintiyan, sabse chhota note pehle), `withdraw(amount)`: hamesha jitne ho sakein **sabse bade** notes; paanch gintiyan return, ya theek na baithe to `[-1]` (kuch nahi nikalta).',
    starter: c`class CashMachine:
    def __init__(self):
        pass

    def deposit(self, counts):
        pass

    def withdraw(self, amount):
        pass
`,
    sol: c`class CashMachine:
    NOTES = [20, 50, 100, 200, 500]

    def __init__(self):
        self._have = [0] * 5

    def deposit(self, counts):
        self._have = [a + b for a, b in zip(self._have, counts)]

    def withdraw(self, amount):
        out = [0] * 5
        for i in range(4, -1, -1):
            out[i] = min(amount // self.NOTES[i], self._have[i])
            amount -= out[i] * self.NOTES[i]
        if amount:
            return [-1]
        self._have = [a - b for a, b in zip(self._have, out)]
        return out`,
    ops: '[[(), (\'deposit\', [1, 0, 0, 0, 0]), (\'withdraw\', 190), (\'deposit\', [0, 0, 0, 1, 0]), (\'withdraw\', 860), (\'deposit\', [0, 1, 0, 1, 0]), (\'deposit\', [0, 2, 0, 0, 2]), (\'withdraw\', 50), (\'withdraw\', 380), (\'deposit\', [1, 1, 2, 1, 0]), (\'withdraw\', 300), (\'deposit\', [0, 1, 1, 2, 1]), (\'withdraw\', 820)]]', gen: '[()] + [R.choice([("deposit", rand_list(R, 5, 0, 2)), ("withdraw", 10 * R.randint(2, 90))]) for _ in range(12)]' }),
  cls({ name: 'NeighbourSums', en: '`NeighbourSums(grid)` with different values. `straight(v)`: sum of the up to four neighbours (up, down, left, right) of the cell with value v; `diagonal(v)`: the diagonal ones.', hi: '`NeighbourSums(grid)`, alag values. `straight(v)`: value v wale cell ke chaar tak padosiyon (upar, neeche, baayen, daayen) ka jod; `diagonal(v)`: diagonal wale.',
    starter: c`class NeighbourSums:
    def __init__(self, grid):
        pass

    def straight(self, v):
        pass

    def diagonal(self, v):
        pass
`,
    sol: c`class NeighbourSums:
    def __init__(self, grid):
        self._cell = {(i, j): x for i, row in enumerate(grid) for j, x in enumerate(row)}
        self._place = {x: cell for cell, x in self._cell.items()}

    def _sum(self, v, steps):
        i, j = self._place[v]
        return sum(self._cell.get((i + a, j + b), 0) for a, b in steps)

    def straight(self, v):
        return self._sum(v, ((1, 0), (-1, 0), (0, 1), (0, -1)))

    def diagonal(self, v):
        return self._sum(v, ((1, 1), (1, -1), (-1, 1), (-1, -1)))`,
    ops: '[[([[6, 7, 5], [4, 0, 3], [8, 1, 2]],), (\'diagonal\', 2), (\'straight\', 8), (\'straight\', 5), (\'diagonal\', 6), (\'straight\', 3), (\'straight\', 5), (\'diagonal\', 2), (\'diagonal\', 0)]]', gen: '(lambda n: (lambda q: [([q[i * n:i * n + n] for i in range(n)],)] + [(R.choice(["straight", "diagonal"]), R.randrange(n * n)) for _ in range(8)])(R.sample(range(n * n), n * n)))(R.randint(1, 4))' }),
  cls({ name: 'TrackRobot', en: 'Grid `width` × `height`, robot at (0, 0) looking East. `step(n)`: n steps; before leaving the grid it turns left (that costs no step). `place()` → [x, y], `facing()` → "North" etc. n up to 10⁵ many times: it always walks round the border!', hi: '`width` × `height` grid, robot (0, 0) par East dekhta hai. `step(n)`: n kadam; grid se bahar jaane se pehle baayen mudta hai (kadam nahi lagta). `place()` → [x, y], `facing()` → "North" waghera. n 10⁵ tak kai baar: wo hamesha border par ghoomta hai!',
    starter: c`class TrackRobot:
    def __init__(self, width, height):
        pass

    def step(self, n):
        pass

    def place(self):
        pass

    def facing(self):
        pass
`,
    sol: c`class TrackRobot:
    def __init__(self, width, height):
        w, h = width - 1, height - 1
        self._ring = [(x, 0, "East") for x in range(1, w + 1)] + [(w, y, "North") for y in range(1, h + 1)] + [(x, h, "West") for x in range(w - 1, -1, -1)] + [(0, y, "South") for y in range(h - 1, -1, -1)]
        self._at, self._moved = -1, False              # index -1: the corner (0, 0)

    def step(self, n):
        if n:
            self._at, self._moved = (self._at + n) % len(self._ring), True

    def place(self):
        return list(self._ring[self._at][:2])

    def facing(self):
        return self._ring[self._at][2] if self._moved else "East"`, ref: c`class TrackRobot:
    def __init__(self, width, height):
        self.w, self.h, self.x, self.y, self.d = width, height, 0, 0, 0

    def step(self, n):
        for _ in range(n):
            while True:
                a, b = ((1, 0), (0, 1), (-1, 0), (0, -1))[self.d]
                if 0 <= self.x + a < self.w and 0 <= self.y + b < self.h:
                    break
                self.d = (self.d + 1) % 4
            self.x += a
            self.y += b

    def place(self):
        return [self.x, self.y]

    def facing(self):
        return ["East", "North", "West", "South"][self.d]`,
    ops: '[[(3, 2), (\'place\',), (\'facing\',), (\'facing\',), (\'step\', 6), (\'facing\',), (\'facing\',), (\'facing\',), (\'facing\',), (\'place\',), (\'facing\',), (\'step\', 9), (\'facing\',)]]', gen: '[(R.randint(2, 5), R.randint(2, 5))] + [R.choice([("step", R.randint(1, 20)), ("place",), ("facing",)]) for _ in range(12)]' }),

  h('Two structures together', 'Do structures saath'),
  cls({ name: 'PointsTable', en: '`PointsTable()`: `add(player, x)` adds x points (new players start with 0); `top(k)` → sum of the k best scores; `reset(player)` removes him. Say the running time you choose for each method.', hi: '`PointsTable()`: `add(player, x)` x points jodta hai (naye 0 se); `top(k)` → k sabse achhe scores ka jod; `reset(player)` hataata hai. Har method ke liye apna chuna running time bolo.',
    starter: c`class PointsTable:
    def __init__(self):
        pass

    def add(self, player, x):
        pass

    def top(self, k):
        pass

    def reset(self, player):
        pass
`,
    sol: c`from bisect import bisect_left, insort

class PointsTable:
    def __init__(self):
        self._score, self._sorted = {}, []           # dict for finding, sorted list for the order

    def _remove(self, player):
        x = self._score.pop(player, None)
        if x is not None:
            self._sorted.pop(bisect_left(self._sorted, x))
        return x or 0

    def add(self, player, x):
        x += self._remove(player)
        self._score[player] = x
        insort(self._sorted, x)

    def top(self, k):
        return sum(self._sorted[-k:])

    def reset(self, player):
        self._remove(player)`, ref: c`class PointsTable:
    def __init__(self):
        self.s = {}

    def add(self, p, x):
        self.s[p] = self.s.get(p, 0) + x

    def top(self, k):
        return sum(sorted(self.s.values(), reverse=True)[:k])

    def reset(self, p):
        self.s.pop(p, None)`,
    ops: '[[(), (\'reset\', 2), (\'add\', 4, 13), (\'top\', 5), (\'add\', 3, 24), (\'top\', 1), (\'reset\', 2), (\'add\', 2, 17), (\'reset\', 2), (\'add\', 1, 21), (\'add\', 4, 1), (\'add\', 5, 23), (\'add\', 5, 6), (\'add\', 4, 24), (\'add\', 4, 8), (\'add\', 2, 17), (\'add\', 5, 14)]]', gen: '[()] + [R.choice([("add", R.randint(1, 5), R.randint(1, 30)), ("add", R.randint(1, 5), R.randint(1, 30)), ("top", R.randint(1, 5)), ("reset", R.randint(1, 5))]) for _ in range(16)]' }),
  cls({ name: 'FileSharing', en: '`FileSharing(m)`: file chunks 1 … m. `join(owned)` gives the new user the **smallest free** id (from 1) and returns it; `leave(user)` frees the id; `request(user, chunk)` → sorted list of all users who own the chunk; if the list isn\'t empty, the asking user owns it afterwards too.', hi: '`FileSharing(m)`: file chunks 1 … m. `join(owned)` naye user ko **sabse chhoti khaali** id (1 se) deta aur return karta hai; `leave(user)` id khaali karta hai; `request(user, chunk)` → chunk rakhne wale saare users ki sorted list; khaali na ho to poochhne wale ke paas bhi aa jaata hai.',
    starter: c`class FileSharing:
    def __init__(self, m):
        pass

    def join(self, owned):
        pass

    def leave(self, user):
        pass

    def request(self, user, chunk):
        pass
`,
    sol: c`from heapq import heappop, heappush

class FileSharing:
    def __init__(self, m):
        self._free, self._next, self._owned = [], 1, {}

    def join(self, owned):
        if self._free:
            user = heappop(self._free)
        else:
            user, self._next = self._next, self._next + 1
        self._owned[user] = set(owned)
        return user

    def leave(self, user):
        del self._owned[user]
        heappush(self._free, user)

    def request(self, user, chunk):
        out = sorted(u for u, own in self._owned.items() if chunk in own)
        if out:
            self._owned[user].add(chunk)
        return out`,
    ops: '[[(5,), (\'join\', [1, 3, 4]), (\'request\', 1, 4), (\'join\', [5, 4, 2]), (\'request\', 2, 3), (\'request\', 1, 1), (\'request\', 1, 3), (\'request\', 2, 1), (\'leave\', 1), (\'leave\', 2), (\'join\', []), (\'leave\', 1), (\'join\', []), (\'join\', []), (\'request\', 1, 5), (\'request\', 1, 4), (\'join\', [2, 4])]]', gen: '(lambda f: f(f, [(5,)], [], 16))(lambda f, o, live, k: o if k == 0 else (lambda free: f(f, o + [("join", R.sample(range(1, 6), R.randint(0, 3)))], live + [free], k - 1))(next(i for i in range(1, 99) if i not in live)) if not live or R.random() < .35 else f(f, o + [("request", R.choice(live), R.randint(1, 5))], live, k - 1) if R.random() < .7 else (lambda u: f(f, o + [("leave", u)], [x for x in live if x != u], k - 1))(R.choice(live)))' }),
  cls({ name: 'RecentQueue', en: '`RecentQueue(n)` holds 1 … n in order. `fetch(k)` moves the k-th element (from 1) to the end and returns it. Aim for O(√n): cut the queue into blocks.', hi: '`RecentQueue(n)` mein 1 … n kram mein. `fetch(k)` k-ve element (1 se) ko ant mein le jaata aur return karta hai. O(√n) ka target: queue ko blocks mein kaato.',
    starter: c`class RecentQueue:
    def __init__(self, n):
        pass

    def fetch(self, k):
        pass
`,
    sol: c`from collections import deque
from math import isqrt

class RecentQueue:
    def __init__(self, n):
        self._size = isqrt(n) + 1
        self._blocks = [deque(range(i, min(i + self._size, n + 1))) for i in range(1, n + 1, self._size)]

    def fetch(self, k):
        b, i = divmod(k - 1, self._size)               # all blocks except the last are always full
        block = self._blocks[b]
        x = block[i]
        del block[i]
        for j in range(b + 1, len(self._blocks)):       # close the gap: one element from each later block
            self._blocks[j - 1].append(self._blocks[j].popleft())
        self._blocks[-1].append(x)
        return x`, ref: c`class RecentQueue:
    def __init__(self, n):
        self.a = list(range(1, n + 1))

    def fetch(self, k):
        self.a.append(self.a.pop(k - 1))
        return self.a[-1]`,
    ops: '[[(17,), (\'fetch\', 11), (\'fetch\', 6), (\'fetch\', 15), (\'fetch\', 6), (\'fetch\', 15), (\'fetch\', 3), (\'fetch\', 1), (\'fetch\', 16), (\'fetch\', 14), (\'fetch\', 10), (\'fetch\', 15), (\'fetch\', 17)]]', gen: '(lambda n: [(n,)] + [("fetch", R.randint(1, n)) for _ in range(12)])(R.randint(1, 20))' }),
  cls({ name: 'FastBits', en: '`FastBits(n)`: n bits, all 0. `fix(i)` sets 1, `unfix(i)` sets 0, `flip()` turns **all** round, `every()` / `some()` → are all / is any 1, `count()`, `text()` → string. Everything except `text` in O(1). (Remember only *that* it was flipped.)', hi: '`FastBits(n)`: n bits, sab 0. `fix(i)` 1, `unfix(i)` 0, `flip()` **sab** palat-ta hai, `every()` / `some()` → sab / koi 1 hai kya, `count()`, `text()` → string. `text` chhodkar sab O(1). (Bas yaad rakho *ki* flip hua.)',
    starter: c`class FastBits:
    def __init__(self, n):
        pass

    def fix(self, i):
        pass

    def unfix(self, i):
        pass

    def flip(self):
        pass

    def every(self):
        pass

    def some(self):
        pass

    def count(self):
        pass

    def text(self):
        pass
`,
    sol: c`class FastBits:
    def __init__(self, n):
        self._bits, self._turned, self._ones = [0] * n, 0, 0

    def _set(self, i, value):
        if self._bits[i] ^ self._turned != value:
            self._bits[i] ^= 1
            self._ones += 1 if value else -1

    def fix(self, i):
        self._set(i, 1)

    def unfix(self, i):
        self._set(i, 0)

    def flip(self):
        self._turned ^= 1
        self._ones = len(self._bits) - self._ones

    def every(self):
        return self._ones == len(self._bits)

    def some(self):
        return self._ones > 0

    def count(self):
        return self._ones

    def text(self):
        return "".join(str(b ^ self._turned) for b in self._bits)`, ref: c`class FastBits:
    def __init__(self, n):
        self.b = [0] * n

    def fix(self, i):
        self.b[i] = 1

    def unfix(self, i):
        self.b[i] = 0

    def flip(self):
        self.b = [1 - x for x in self.b]

    def every(self):
        return 0 not in self.b

    def some(self):
        return 1 in self.b

    def count(self):
        return sum(self.b)

    def text(self):
        return "".join(map(str, self.b))`,
    ops: '[[(1,), (\'flip\',), (\'count\',), (\'every\',), (\'some\',), (\'every\',), (\'count\',), (\'text\',), (\'text\',), (\'flip\',), (\'flip\',), (\'flip\',), (\'count\',), (\'count\',), (\'text\',), (\'some\',), (\'some\',), (\'fix\', 0), (\'unfix\', 0)]]', gen: '(lambda n: [(n,)] + [R.choice([("fix", R.randrange(n)), ("unfix", R.randrange(n)), ("flip",), ("every",), ("some",), ("count",), ("text",)]) for _ in range(18)])(R.randint(1, 6))' }),
  cls({ name: 'SecretWriter', en: '`SecretWriter(keys, values, dictionary)`: keys[i] (one letter) is written as values[i] (two letters; several keys may share one). `encrypt(word)` → text, or `""` if a letter has no key; `decrypt(code)` → **how many** words of the dictionary encrypt to this code. The trick: encrypt the dictionary once.', hi: '`SecretWriter(keys, values, dictionary)`: keys[i] (ek letter) values[i] (do letters; kai keys ka same ho sakta hai) likha jaata hai. `encrypt(word)` → text, ya letter ki key na ho to `""`; `decrypt(code)` → dictionary ke **kitne** words is code mein encrypt hote hain. Trick: dictionary ek baar encrypt karo.',
    starter: c`class SecretWriter:
    def __init__(self, keys, values, dictionary):
        pass

    def encrypt(self, word):
        pass

    def decrypt(self, code):
        pass
`,
    sol: c`from collections import Counter

class SecretWriter:
    def __init__(self, keys, values, dictionary):
        self._map = dict(zip(keys, values))
        self._codes = Counter(self.encrypt(w) for w in dictionary)
        del self._codes[""]                            # words that can't be written

    def encrypt(self, word):
        if any(ch not in self._map for ch in word):
            return ""
        return "".join(self._map[ch] for ch in word)

    def decrypt(self, code):
        return self._codes[code]`,
    ops: '[[([\'a\', \'b\', \'c\'], [\'pq\', \'zz\', \'zz\'], [\'c\', \'dac\', \'d\', \'a\', \'cd\', \'c\']), (\'encrypt\', \'b\'), (\'encrypt\', \'aa\'), (\'encrypt\', \'a\'), (\'decrypt\', \'zz\'), (\'decrypt\', \'zz\'), (\'decrypt\', \'zzpqzz\'), (\'decrypt\', \'zzpq\'), (\'encrypt\', \'c\')]]', gen: '(lambda v: [(["a", "b", "c"], v, [rand_str(R, R.randint(1, 3), "abcd") for _ in range(6)])] + [R.choice([("encrypt", rand_str(R, R.randint(1, 3), "abcd")), ("decrypt", "".join(R.choice(v) for _ in range(R.randint(1, 3))))]) for _ in range(8)])([R.choice(["xy", "zz", "pq"]) for _ in range(3)])' }),

  h('Whole systems', 'Poore systems'),
  cls({ name: 'Sheet', en: '**A small spreadsheet.** `Sheet()`: `put(cell, x)` stores a number, or a formula given as a list of cells that are added (`["A1", "B2", "B2"]`). `value(cell)` → the current value (empty cells are 0). A formula that would lead back to itself is refused: `put` returns False and changes nothing, else True.', hi: '**Chhoti spreadsheet.** `Sheet()`: `put(cell, x)` number rakhta hai, ya formula: jodne wale cells ki list (`["A1", "B2", "B2"]`). `value(cell)` → abhi ki value (khaali cells 0). Jo formula khud par wapas aaye wo mana: `put` False return karta hai aur kuch nahi badalta, warna True.',
    starter: c`class Sheet:
    def __init__(self):
        pass

    def put(self, cell, x):
        pass

    def value(self, cell):
        pass
`,
    sol: c`class Sheet:
    def __init__(self):
        self._cells = {}

    def _needs(self, cell, goal):
        """Does the formula of cell use goal, directly or not?"""
        seen, stack = {cell}, [cell]
        while stack:
            v = stack.pop()
            if v == goal:
                return True
            x = self._cells.get(v, 0)
            for w in x if isinstance(x, list) else []:
                if w not in seen:
                    seen.add(w)
                    stack.append(w)
        return False

    def put(self, cell, x):
        if isinstance(x, list) and any(self._needs(w, cell) for w in set(x)):
            return False
        self._cells[cell] = x
        return True

    def value(self, cell):
        known = {}

        def go(v):
            if v not in known:
                x = self._cells.get(v, 0)
                known[v] = sum(go(w) for w in x) if isinstance(x, list) else x
            return known[v]

        return go(cell)`,
    ops: '[[(), ("put", "A1", 5), ("put", "B1", ["A1", "A1"]), ("value", "B1"), ("put", "A1", 7), ("value", "B1"), ("put", "A1", ["B1"]), ("value", "A1"), ("put", "C1", ["C1"]), ("value", "Z9")]]', gen: '[()] + [R.choice([("put", R.choice("ABCDE"), R.randint(1, 9)), ("put", R.choice("ABCDE"), [R.choice("ABCDE") for _ in range(R.randint(1, 3))]), ("value", R.choice("ABCDE"))]) for _ in range(18)]' }),
  cls({ name: 'Elevator', en: '**Elevator.** `Elevator(top)`: floors 0 … top, starts at 0, at rest. `press(f)` requests a floor. `move()`: if there are no requests, nothing happens; at rest it takes the direction to the **nearest** request (equally near: up; a request for the current floor is served by this `move` without moving). It moves one floor in its direction, serves this floor if requested, and comes to **rest** when there is no request further on in its direction (the next `move()` then chooses a direction afresh). Returns the floor. `waiting()` → sorted open requests.', hi: '**Lift.** `Elevator(top)`: floors 0 … top, 0 se shuru, ruki hui. `press(f)` floor maangta hai. `move()`: request na ho to kuch nahi; ruki ho to **sabse paas** ki request ki direction leti hai (barabar: upar; abhi ke floor ki request isi `move` mein bina hile poori). Apni direction mein ek floor chalti hai, us floor ki request ho to poori karti hai, aur direction mein aage koi request na ho to ruk jaati hai. Floor return karti hai. `waiting()` → sorted baaki requests.',
    starter: c`class Elevator:
    def __init__(self, top):
        pass

    def press(self, f):
        pass

    def move(self):
        pass

    def waiting(self):
        pass
`,
    sol: c`class Elevator:
    def __init__(self, top):
        self._floor, self._way, self._open = 0, 0, set()       # way: 1 up, -1 down, 0 at rest

    def press(self, f):
        self._open.add(f)

    def move(self):
        if not self._open:
            self._way = 0
            return self._floor
        if self._floor in self._open and self._way == 0:
            self._open.remove(self._floor)
            return self._floor
        if self._way == 0:
            goal = min(self._open, key=lambda f: (abs(f - self._floor), -f))
            self._way = 1 if goal > self._floor else -1
        self._floor += self._way
        self._open.discard(self._floor)
        if not any((f - self._floor) * self._way > 0 for f in self._open):
            self._way = 0
        return self._floor

    def waiting(self):
        return sorted(self._open)`,
    ops: '[[(9,), ("move",), ("press", 3), ("press", 1), ("move",), ("waiting",), ("press", 0), ("move",), ("move",), ("move",), ("move",), ("move",), ("waiting",)]]', gen: '[(8,)] + [R.choice([("press", R.randint(0, 8)), ("move",), ("move",), ("move",), ("waiting",)]) for _ in range(24)]' }),
  cls({ name: 'VersionStore', en: '**Key–value store with transactions.** `VersionStore()`: `set(key, x)`, `get(key)` → value or None, `remove(key)`; `begin()` opens a transaction (they can be nested), `rollback()` undoes everything since the last `begin` → True, or False without an open one; `commit()` makes **all** open transactions final → True/False.', hi: '**Transactions wala key–value store.** `VersionStore()`: `set(key, x)`, `get(key)` → value ya None, `remove(key)`; `begin()` transaction kholta hai (ek ke andar ek), `rollback()` pichhle `begin` ke baad sab wapas → True, ya koi khula na ho to False; `commit()` **saare** khule pakke karta hai → True/False.',
    starter: c`class VersionStore:
    def __init__(self):
        pass

    def set(self, key, x):
        pass

    def get(self, key):
        pass

    def remove(self, key):
        pass

    def begin(self):
        pass

    def rollback(self):
        pass

    def commit(self):
        pass
`,
    sol: c`class VersionStore:
    def __init__(self):
        self._data, self._undo = {}, []              # undo: for each open transaction a list (key, old value)

    def _change(self, key, x):
        if self._undo:
            self._undo[-1].append((key, self._data.get(key)))
        if x is None:
            self._data.pop(key, None)
        else:
            self._data[key] = x

    def set(self, key, x):
        self._change(key, x)

    def get(self, key):
        return self._data.get(key)

    def remove(self, key):
        self._change(key, None)

    def begin(self):
        self._undo.append([])

    def rollback(self):
        if not self._undo:
            return False
        for key, old in reversed(self._undo.pop()):
            if old is None:
                self._data.pop(key, None)
            else:
                self._data[key] = old
        return True

    def commit(self):
        ok, self._undo = bool(self._undo), []
        return ok`, ref: c`class VersionStore:
    def __init__(self):
        self.s = [{}]

    def set(self, k, x):
        self.s[-1][k] = x

    def get(self, k):
        return self.s[-1].get(k)

    def remove(self, k):
        self.s[-1].pop(k, None)

    def begin(self):
        self.s.append(dict(self.s[-1]))

    def rollback(self):
        if len(self.s) == 1:
            return False
        self.s.pop()
        return True

    def commit(self):
        ok = len(self.s) > 1
        self.s = [self.s[-1]]
        return ok`,
    ops: '[[(), ("set", "a", 10), ("begin",), ("set", "a", 20), ("begin",), ("remove", "a"), ("get", "a"), ("rollback",), ("get", "a"), ("rollback",), ("get", "a"), ("rollback",), ("begin",), ("set", "b", 1), ("commit",), ("get", "b"), ("commit",)]]', gen: '[()] + [R.choice([("set", R.choice("abc"), R.randint(1, 9)), ("set", R.choice("abc"), R.randint(1, 9)), ("get", R.choice("abc")), ("get", R.choice("abc")), ("remove", R.choice("abc")), ("begin",), ("begin",), ("rollback",), ("commit",)]) for _ in range(24)]' }),
  cls({ name: 'SearchBox', en: '**Search suggestions.** `SearchBox(history)`: list of `(sentence, times)`. `type(ch)`: the user types one character; returns the up to 3 sentences that begin with everything typed so far, most often used first (equal: alphabetically). `"#"` ends the input: the typed sentence counts once more, returns `[]`, and typing begins again.', hi: '**Search suggestions.** `SearchBox(history)`: `(sentence, baar)` ki list. `type(ch)`: user ek character likhta hai; ab tak likhe se shuru hone wale 3 tak sentences return, sabse zyada use wala pehle (barabar: alphabet). `"#"` input khatam karta hai: likha sentence ek baar aur ginta hai, `[]` return, aur likhna phir shuru.',
    starter: c`class SearchBox:
    def __init__(self, history):
        pass

    def type(self, ch):
        pass
`,
    sol: c`class SearchBox:
    def __init__(self, history):
        self._count, self._begin, self._typed = {}, {}, ""       # begin: prefix -> set of sentences
        for sentence, times in history:
            self._learn(sentence, times)

    def _learn(self, sentence, times):
        if sentence not in self._count:
            for i in range(1, len(sentence) + 1):
                self._begin.setdefault(sentence[:i], set()).add(sentence)
        self._count[sentence] = self._count.get(sentence, 0) + times

    def type(self, ch):
        if ch == "#":
            self._learn(self._typed, 1)
            self._typed = ""
            return []
        self._typed += ch
        found = self._begin.get(self._typed, ())
        return sorted(found, key=lambda s: (-self._count[s], s))[:3]`,
    ops: '[[([("i am home", 4), ("idli recipe", 3), ("igloo", 2), ("i am late", 4)],), ("type", "i"), ("type", " "), ("type", "a"), ("type", "#"), ("type", "i"), ("type", " "), ("type", "a")]]', gen: '[([(s, R.randint(1, 4)) for s in sorted({rand_str(R, R.randint(1, 4), "ab") for _ in range(6)})],)] + [("type", "a")] + [("type", R.choice("aabb#")) for _ in range(12)]' }),
);
