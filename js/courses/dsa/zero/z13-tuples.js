// DSA › Chapter 0 › Tuples, unpacking, enumerate and zip.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('zero-tuples', '0.13 Tuples: small fixed packets', '0.13 Tuples: chhote pakke packet',
  p(`A **tuple** is written with round brackets: \`point = (3, 5)\`. It is like a list that can **never be changed**. Use it for a small packet of things that belong together: a point (x, y), an edge (a, b, cost), a record (name, marks).

| | list \`[ ]\` | tuple \`( )\` |
|---|---|---|
| can change? | yes | no |
| typical use | many values of the same kind | a few values that belong together |
| can be a dict key or in a set? | no | **yes** |

The last row is the reason why DSA programs are full of tuples: cells of a grid \`(r, c)\` are stored in a set of visited places, and edges \`(cost, a, b)\` are put into a heap.

A tuple with one item needs a comma: \`(5,)\`. \`(5)\` is just the number 5.`,
    `**Tuple** round brackets se likhte hain: \`point = (3, 5)\`. Ye list jaisa hai par **kabhi badal nahi sakta**. Saath wali cheezon ke chhote packet ke liye use karo: point (x, y), edge (a, b, cost), record (name, marks).

| | list \`[ ]\` | tuple \`( )\` |
|---|---|---|
| badal sakta hai? | haan | nahi |
| aam istemaal | ek jaisi kai values | kuch values jo saath hain |
| dict key ya set mein? | nahi | **haan** |

Aakhri row ki wajah se DSA programs tuples se bhare hote hain: grid ke cells \`(r, c)\` visited jagahon ke set mein rakhte hain, aur edges \`(cost, a, b)\` heap mein.

Ek item wale tuple ko comma chahiye: \`(5,)\`. \`(5)\` bas number 5 hai.`),
  h('Unpacking: open the packet', 'Unpacking: packet kholo'),
  ex('Unpacking in assignments and loops', 'Assignment aur loops mein unpacking', c`point = (3, 5)
x, y = point
print(x, y, point[0])

edges = [("A", "B", 4), ("B", "C", 7)]
for a, b, cost in edges:                # opened in the loop head
    print(f"{a}-{b} costs {cost}")

first, *rest = [10, 20, 30, 40]         # the star takes everything that is left
print(first, rest)

print((2, 9) < (3, 1), (2, 9) < (2, 10))`,
    `- The number of names must match the number of items (except with a star).
- Opening the tuple in the loop head makes the code readable: \`cost\` is clearer than \`e[2]\`.
- Tuples are compared from the left: 2 < 3 decides at once. If the first parts are equal, the second parts decide. Sorting a list of tuples and heaps of tuples use exactly this rule.`,
    `- Naamon ki ginti items ki ginti ke barabar honi chahiye (star ko chhod kar).
- Loop ki pehli line mein tuple kholne se code saaf padha jaata hai: \`cost\` \`e[2]\` se behtar hai.
- Tuples left se milaye jaate hain: 2 < 3 turant faisla kar deta hai. Pehle hisse barabar hon to doosre faisla karte hain. Tuples ki list sort karna aur tuples ka heap yahi rule use karte hain.`),
  h('enumerate and zip', 'enumerate aur zip'),
  p(`- \`enumerate(a)\` gives pairs (index, value). \`enumerate(a, 1)\` starts counting at 1.
- \`zip(a, b)\` walks through two lists **at the same time** and gives pairs. It stops when the shorter one ends.

Both save you from juggling with indexes.`,
    `- \`enumerate(a)\` jodiyan (index, value) deta hai. \`enumerate(a, 1)\` ginti 1 se shuru karta hai.
- \`zip(a, b)\` do lists par **ek saath** chalta hai aur jodiyan deta hai. Chhoti khatam hote hi rukta hai.

Dono tumhe indexes ke jhanjhat se bachate hain.`),
  ex('Pairs everywhere', 'Har jagah jodiyan', c`names = ["Asha", "Ravi", "Bina"]
marks = [82, 91, 77]
for place, name in enumerate(names, 1):
    print(place, name)
for name, m in zip(names, marks):
    print(name, m)
pairs = list(zip(marks, names))
print(pairs)
best_marks, best_name = max(pairs)
print("best:", best_name, best_marks)

a = [1, 4, 9, 16]
print([y - x for x, y in zip(a, a[1:])])     # neighbours`,
    `- \`zip(marks, names)\` puts the marks first, so \`max\` compares by marks. This is a very common trick.
- \`zip(a, a[1:])\` pairs every item with the next one: (1, 4), (4, 9), (9, 16). A short way to look at neighbours.`,
    `- \`zip(marks, names)\` marks ko pehle rakhta hai, isliye \`max\` marks se milata hai. Bahut aam trick.
- \`zip(a, a[1:])\` har item ko agle ke saath jodta hai: (1, 4), (4, 9), (9, 16). Padosi dekhne ka chhota tareeka.`),
  warn(`\`t[0] = 5\` on a tuple is a \`TypeError\`. To "change" a tuple, build a new one: \`t = (5,) + t[1:]\`, or turn it into a list first.`,
    `Tuple par \`t[0] = 5\` \`TypeError\` deta hai. Tuple "badalna" ho to naya banao: \`t = (5,) + t[1:]\`, ya pehle list bana lo.`),

  quiz(
    out('t = (4, 7, 1)\na, b, c = t\nprint(b, len(t))', '7 3', 'b gets the second item.', 'b ko doosra item milta hai.'),
    out('print((1, 5) < (1, 3))', 'False', 'The first parts are equal, and 5 < 3 is False.', 'Pehle hisse barabar, aur 5 < 3 False.'),
    out('print(list(zip([1, 2, 3], ["a", "b"])))', "[(1, 'a'), (2, 'b')]", 'zip stops at the shorter list.', 'zip chhoti list par rukta hai.'),
    mcq('Which of these can be put into a set?', 'Inme se kya set mein rakh sakte ho?', ['`(2, 3)`', '`[2, 3]`', '`{2: 3}`'], 0, 'Things in a set must be unchangeable.', 'Set ki cheezein na badalne wali honi chahiye.'),
    out('for i, x in enumerate(["p", "q"], 5):\n    print(i, x, end=" ")', '5 p 6 q ', 'Counting starts at 5.', 'Ginti 5 se shuru.'),
    out('print(type((7)) == int, type((7,)) == tuple)', 'True True', 'The comma makes the tuple, not the brackets.', 'Tuple comma se banta hai, brackets se nahi.'),
  ),

  h('Practice: tuples', 'Practice: tuples'),
  fn({ en: 'Return the tuple with its first and last item exchanged. It has at least 2 items.', hi: 'Tuple return karo jisme pehla aur aakhri item badle hue hon. Kam se kam 2 items hain.', sig: 'swap_ends_tuple(t)', one: true, sol: c`def swap_ends_tuple(t):
    return (t[-1],) + t[1:-1] + (t[0],)`, gen: 'tuple(rand_list(R, R.randint(2, 7)))', ex: ['swap_ends_tuple((1, 2, 3)) == (3, 2, 1)', 'swap_ends_tuple((4, 9)) == (9, 4)'] }),
  fn({ en: 'Points `(x, y)` are given. Return the point that is farthest from (0, 0); equal distance: the one that comes first. Compare x² + y², no square root needed.', hi: 'Points `(x, y)` diye hain. (0, 0) se sabse door point return karo; doori barabar ho to jo pehle aaye. x² + y² milao, square root ki zaroorat nahi.', sig: 'farthest_point(points)', one: true, sol: c`def farthest_point(points):
    best = points[0]
    for x, y in points:
        if x * x + y * y > best[0] ** 2 + best[1] ** 2:
            best = (x, y)
    return best`, gen: '[(R.randint(-9, 9), R.randint(-9, 9)) for _ in range(R.randint(1, 6))]', ex: ['farthest_point([(1, 1), (-3, 2), (3, 2)]) == (-3, 2)'] }),
  fn({ en: 'Two lists of equal length: names and ages. Return the list of names of the people who are **at least 18**, in order. Use `zip`.', hi: 'Barabar length ki do lists: names aur ages. **Kam se kam 18** saal walon ke naam kram se return karo. `zip` use karo.', sig: 'adults(names, ages)', sol: c`def adults(names, ages):
    return [name for name, age in zip(names, ages) if age >= 18]`, gen: '(lambda n: ([rand_str(R, 3, "abcd") for _ in range(n)], rand_list(R, n, lo=10, hi=25)))(R.randint(1, 6))', ex: ['adults(["Asha", "Ravi"], [17, 18]) == ["Ravi"]'] }),
  fn({ en: 'The weighted total: multiply each value by its weight and add everything up (two lists of equal length).', hi: 'Weighted total: har value ko uske weight se guna karke sab jodo (barabar length ki do lists).', sig: 'weighted_total(values, weights)', sol: c`def weighted_total(values, weights):
    return sum(v * w for v, w in zip(values, weights))`, gen: '(lambda n: (rand_list(R, n), rand_list(R, n)))(R.randint(1, 6))', cases: '[([], [])]', ex: ['weighted_total([80, 60], [3, 1]) == 300'] }),
  fn({ en: 'Return a list of tuples `(place, name)` for the runners, where `times` gives each runner\'s time. Place 1 has the smallest time. Equal times: alphabetical (no shared places).', hi: 'Runners ke liye tuples `(place, name)` ki list return karo; `times` har runner ka samay deta hai. Place 1 sabse kam samay. Barabar samay: alphabetical (saanjhi place nahi).', sig: 'podium(names, times)', sol: c`def podium(names, times):
    order = sorted(zip(times, names))
    return [(place, name) for place, (t, name) in enumerate(order, 1)]`, gen: '(lambda n: (["r" + rand_str(R, 3, "abcdef") for _ in range(n)], rand_list(R, n, lo=10, hi=14)))(R.randint(1, 6))', ex: ['podium(["Asha", "Ravi", "Bina"], [12, 11, 12]) == [(1, "Ravi"), (2, "Asha"), (3, "Bina")]'] }),
  fn({ en: 'Intervals `(start, end)` are given. Return the pair `(earliest start, latest end)`.', hi: 'Intervals `(start, end)` diye hain. Jodi `(sabse pehla start, sabse baad ka end)` return karo.', sig: 'whole_span(intervals)', one: true, sol: c`def whole_span(intervals):
    return min(s for s, e in intervals), max(e for s, e in intervals)`, gen: '[(lambda s: (s, s + R.randint(1, 9)))(R.randint(0, 20)) for _ in range(R.randint(1, 6))]', ex: ['whole_span([(5, 9), (2, 4), (3, 12)]) == (2, 12)'] }),
  fn({ en: 'Return `True` if the numbers of the list go up and down in turn: each inner number is larger than both neighbours or smaller than both. Lists with fewer than 3 numbers: `True`.', hi: 'List ke numbers baari-baari upar-neeche jaayen to `True`: har beech wala number dono padosiyon se bada ya dono se chhota ho. 3 se kam numbers: `True`.', sig: 'zigzag_line(a)', one: true, sol: c`def zigzag_line(a):
    for x, y, z in zip(a, a[1:], a[2:]):
        if not (y > x and y > z or y < x and y < z):
            return False
    return True`, gen: '[R.randint(0, 4) + (5 if i % 2 else 0) for i in range(R.randint(0, 6))] if R.random() < 0.5 else rand_list(R)', ex: ['zigzag_line([1, 5, 2, 9]) == True', 'zigzag_line([1, 2, 3]) == False'], hint: ['zip can walk through three lists: a, a[1:], a[2:].', 'zip teen lists par chal sakta hai: a, a[1:], a[2:].'] }),
  fn({ en: 'Edges of a graph are tuples `(a, b)`. Return a sorted list of all points without repeats.', hi: 'Graph ke edges tuples `(a, b)` hain. Sab points ki sorted list bina dohraaye return karo.', sig: 'points_of(edges)', one: true, sol: c`def points_of(edges):
    out = []
    for a, b in edges:
        if a not in out:
            out.append(a)
        if b not in out:
            out.append(b)
    return sorted(out)`, gen: '[(R.randint(0, 9), R.randint(0, 9)) for _ in range(R.randint(0, 7))]', ex: ['points_of([(3, 1), (1, 7)]) == [1, 3, 7]'] }),
  fn({ en: 'Return a tuple of three values for the list: `(smallest, largest, largest − smallest)`. Go through the list **once**, without `min`, `max`, `sorted`.', hi: 'List ke liye teen values ka tuple return karo: `(sabse chhota, sabse bada, bada − chhota)`. List par **ek hi baar** chalo, `min`, `max`, `sorted` ke bina.', sig: 'range_facts(a)', one: true, forbid: ['min', 'max', 'sorted', 'sort'], sol: c`def range_facts(a):
    low = high = a[0]
    for x in a:
        if x < low:
            low = x
        if x > high:
            high = x
    return low, high, high - low`, gen: 'rand_list(R, R.randint(1, 9))', ex: ['range_facts([4, 9, -1]) == (-1, 9, 10)'] }),
  fn({ en: 'Turn a list into a list of **runs**: `(value, how many times in a row)`. `[7, 7, 7, 2, 7]` → `[(7, 3), (2, 1), (7, 1)]`.', hi: 'List ko **runs** ki list mein badlo: `(value, lagataar kitni baar)`. `[7, 7, 7, 2, 7]` → `[(7, 3), (2, 1), (7, 1)]`.', sig: 'to_runs(a)', one: true, sol: c`def to_runs(a):
    runs = []
    for x in a:
        if runs and runs[-1][0] == x:
            runs[-1] = (x, runs[-1][1] + 1)     # a new tuple replaces the old one
        else:
            runs.append((x, 1))
    return runs`, gen: 'rand_list(R, lo=0, hi=2)', ex: ['to_runs([7, 7, 7, 2, 7]) == [(7, 3), (2, 1), (7, 1)]', 'to_runs([]) == []'] }),
  fn({ en: 'And back: from runs `(value, count)` make the long list again.', hi: 'Aur wapas: runs `(value, count)` se lambi list phir banao.', sig: 'from_runs(runs)', one: true, sol: c`def from_runs(runs):
    out = []
    for value, count in runs:
        out += [value] * count
    return out`, gen: '[(R.randint(0, 5), R.randint(1, 4)) for _ in range(R.randint(0, 5))]', ex: ['from_runs([(7, 3), (2, 1)]) == [7, 7, 7, 2]'] }),
  fn({ en: 'Prices per kg: `offers` is a list of `(shop, rupees, kg)`. Return the name of the shop with the lowest price **per kg** (first one if equal). Compare without dividing: r1/k1 < r2/k2 is the same as r1·k2 < r2·k1.', hi: 'Per kg daam: `offers` `(shop, rupees, kg)` ki list hai. Jis shop ka **per kg** daam sabse kam ho uska naam return karo (barabar ho to pehli). Divide kiye bina milao: r1/k1 < r2/k2 wahi hai jo r1·k2 < r2·k1.', sig: 'cheapest_shop(offers)', one: true, sol: c`def cheapest_shop(offers):
    best = offers[0]
    for shop, rupees, kg in offers[1:]:
        if rupees * best[2] < best[1] * kg:
            best = (shop, rupees, kg)
    return best[0]`, gen: '[("s" + str(i), R.randint(10, 60), R.randint(1, 6)) for i in range(R.randint(1, 6))]', ex: ['cheapest_shop([("A", 50, 2), ("B", 60, 3), ("C", 20, 1)]) == "B"'] }),
);
