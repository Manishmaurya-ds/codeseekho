// DSA › Hashing › 5. Building maps, sets and multimaps as classes. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
const STORE = c`class Store:
    """A map that can only do the five basic things."""

    def __init__(self):
        self.__pairs = []

    def __getitem__(self, k):
        for a, v in self.__pairs:
            if a == k:
                return v
        raise KeyError(k)

    def __setitem__(self, k, v):
        for pair in self.__pairs:
            if pair[0] == k:
                pair[1] = v
                return
        self.__pairs.append([k, v])

    def __delitem__(self, k):
        for i, pair in enumerate(self.__pairs):
            if pair[0] == k:
                del self.__pairs[i]
                return
        raise KeyError(k)

    def __len__(self):
        return len(self.__pairs)

    def __iter__(self):
        for k, _ in self.__pairs:
            yield k
`;
const BASIC = c`class BasicSet:
    """A set that can only do the five basic things."""

    def __init__(self, items=()):
        self.__items = {}
        for x in items:
            self.add(x)

    def __contains__(self, x):
        return x in self.__items

    def __iter__(self):
        return iter(list(self.__items))

    def __len__(self):
        return len(self.__items)

    def add(self, x):
        self.__items[x] = True

    def discard(self, x):
        self.__items.pop(x, None)
`;

export default lesson('map-classes', 'Building maps, sets and multimaps', 'Maps, sets aur multimaps banana',
  p(`You use \`dict\` and \`set\` every day. In this lesson you look at them as a **builder**. What must a map be able to do at least? Python's answer (in the module \`collections.abc\`) is: **five** methods. Everything else can be made from them:

| Must be written | Comes for free |
|---|---|
| \`__getitem__\`, \`__setitem__\`, \`__delitem__\`, \`__len__\`, \`__iter__\` | \`in\`, \`get\`, \`keys\`, \`values\`, \`items\`, \`==\`, \`pop\`, \`popitem\`, \`setdefault\`, \`update\`, \`clear\` |

For a set the five are \`__contains__\`, \`__iter__\`, \`__len__\`, \`add\`, \`discard\`; union, intersection, comparison and so on follow.

The free versions are correct for every map, but not always fast: the general \`setdefault\` looks for the key twice. A good class then overrides it.`,
    `Tum \`dict\` aur \`set\` roz use karte ho. Is lesson mein unhe **banane wale** ki nazar se dekhte hain. Map ko kam se kam kya aana chahiye? Python ka jawab (module \`collections.abc\` mein): **paanch** methods. Baaki sab unse ban sakta hai:

| Likhna padega | Muft milta hai |
|---|---|
| \`__getitem__\`, \`__setitem__\`, \`__delitem__\`, \`__len__\`, \`__iter__\` | \`in\`, \`get\`, \`keys\`, \`values\`, \`items\`, \`==\`, \`pop\`, \`popitem\`, \`setdefault\`, \`update\`, \`clear\` |

Set ke paanch hain \`__contains__\`, \`__iter__\`, \`__len__\`, \`add\`, \`discard\`; union, intersection, comparison waghera nikal aate hain.

Muft wale har map ke liye sahi hain, par hamesha tez nahi: aam \`setdefault\` key do baar dhoondhta hai. Acchi class use override karti hai.`),
  ex('Your own map with MutableMapping', 'MutableMapping se apna map', c`from collections.abc import MutableMapping

class CaselessMap(MutableMapping):
    """A dictionary for which 'Delhi' and 'DELHI' are the same key."""

    def __init__(self):
        self._data = {}                           # lower-case key -> (original key, value)

    def __getitem__(self, k):
        return self._data[k.lower()][1]

    def __setitem__(self, k, v):
        self._data[k.lower()] = (k, v)

    def __delitem__(self, k):
        del self._data[k.lower()]

    def __len__(self):
        return len(self._data)

    def __iter__(self):
        return (original for original, _ in self._data.values())

m = CaselessMap()
m["Delhi"] = 11
m["PATNA"] = 800
print("delhi" in m, m.get("Pune", "?"), m.pop("patna"), list(m.items()))
m.update({"DELHI": 110, "Agra": 282})
print(m.setdefault("agra", 0), len(m), dict(m))`,
    `- Only five short methods are written, yet \`in\`, \`get\`, \`pop\`, \`items\`, \`update\` and \`setdefault\` all work, and they all respect our rule about capital letters.
- This is the **template method** idea: the base class knows the recipes, your class provides the steps.`,
    `- Sirf paanch chhote methods likhe, phir bhi \`in\`, \`get\`, \`pop\`, \`items\`, \`update\` aur \`setdefault\` sab chalte hain, aur sab hamare capital letters wale rule ko maante hain.
- Yahi **template method** idea hai: base class recipes jaanti hai, tumhari class kadam deti hai.`),

  h('Hash codes and compression', 'Hash codes aur compression'),
  p(`A hash function has two parts:

1. **Hash code**: key → any integer. It should be different for different keys as often as possible.
2. **Compression**: integer → index 0…N−1 of the table.

**Codes for strings.** Adding the character codes is bad: "stop", "post", "pots", "spot" all collide. The order must matter:
- **polynomial**: \`h = h * a + ord(ch)\`; good values for a are 33, 37, 39, 41,
- **cyclic shift**: rotate the bits of h by 5 places, then add the character. No multiplication: fast in hardware.

**Compression.** \`code % N\` is simple, and N should be a prime: with N = 100 and keys that are multiples of 10, only ten buckets would be used. Better mixing gives **MAD** (multiply, add, divide): \`((a·code + b) mod p) mod N\` with a prime p larger than N and random a, b. Then no fixed set of keys is bad for everybody.`,
    `Hash function ke do hisse hain:

1. **Hash code**: key → koi bhi integer. Alag keys ke liye jitna ho sake alag.
2. **Compression**: integer → table ka index 0…N−1.

**Strings ke codes.** Character codes jodna bura hai: "stop", "post", "pots", "spot" sab takraate hain. Kram maayne rakhna chahiye:
- **polynomial**: \`h = h * a + ord(ch)\`; a ke acche maan 33, 37, 39, 41,
- **cyclic shift**: h ke bits 5 jagah ghumao, phir character jodo. Multiplication nahi: hardware mein tez.

**Compression.** \`code % N\` saada hai, aur N prime hona chahiye: N = 100 aur 10 ke multiples wali keys ho to sirf das buckets use honge. Behtar milaawat **MAD** (multiply, add, divide): \`((a·code + b) mod p) mod N\`, p prime aur N se bada, a, b random. Tab koi pakka key-set sabke liye bura nahi hota.`),
  ex('Which code collides how often?', 'Kaunsa code kitna takraata hai?', c`from itertools import permutations

def by_sum(s):
    return sum(map(ord, s))

def polynomial(s, a):
    h = 0
    for ch in s:
        h = (h * a + ord(ch)) % 2 ** 32
    return h

def cyclic(s, shift=5):
    h = 0
    for ch in s:
        h = ((h << shift) | (h >> (32 - shift))) % 2 ** 32
        h = (h + ord(ch)) % 2 ** 32
    return h

words = {"".join(q) for q in permutations("listen")} | {f"row{i}col{j}" for i in range(60) for j in range(60)}
print(len(words), "different words")
codes = {"sum": by_sum, "polynomial 2": lambda s: polynomial(s, 2),
         "polynomial 33": lambda s: polynomial(s, 33), "cyclic 5": cyclic, "cyclic 0": lambda s: cyclic(s, 0)}
for name, code in codes.items():
    print(f"{name:14} {len(words) - len({code(w) for w in words}):6} collisions")`,
    `- The sum can't tell permutations apart, and there are few different sums: almost everything collides.
- A shift by 0 bits is nothing but the sum again.
- Collisions of the **code** can't be repaired by a larger table; those of the compression can.`,
    `- Sum permutations mein farak nahi kar pata, aur alag sums kam hain: lagbhag sab takraata hai.
- 0 bits ka shift wahi sum hai.
- **Code** ke collisions badi table se theek nahi hote; compression ke hote hain.`),

  h('Sets, multisets, multimaps', 'Sets, multisets, multimaps'),
  p(`- A **set** is a map without values.
- A **multiset** (bag) may contain an element several times: store element → count. Python: \`collections.Counter\`.
- A **multimap** gives several values to one key: an index of a book (word → pages), a phone book (name → numbers). Store key → **list** of values. Python: \`collections.defaultdict(list)\`.
- An **ordered dictionary** remembers the order in which the keys came. Since Python 3.7 every \`dict\` does this. For O(1) deletion *and* order you combine a hash table with a doubly linked list: exactly the design of an LRU cache.`,
    `- **Set** bina values ka map hai.
- **Multiset** (bag) mein element kai baar ho sakta hai: element → ginti rakho. Python: \`collections.Counter\`.
- **Multimap** ek key ko kai values deta hai: kitaab ka index (shabd → pages), phone book (naam → numbers). Key → values ki **list** rakho. Python: \`collections.defaultdict(list)\`.
- **Ordered dictionary** yaad rakhta hai keys kis kram mein aayi. Python 3.7 se har \`dict\` aisa karta hai. O(1) delete *aur* kram ke liye hash table ko doubly linked list ke saath jodo: bilkul LRU cache ka design.`),
  tip(`Hash codes are expensive for long strings. Python's \`str\` calculates its code once and remembers it; and a \`dict\` stores the code beside each key. So a resize needs no new hash codes, and most wrong keys are recognised by comparing two integers.`,
    `Lambi strings ke hash codes mehnge hain. Python ka \`str\` apna code ek baar nikaal kar yaad rakhta hai; aur \`dict\` har key ke saath code rakhta hai. Isliye resize mein naye codes nahi chahiye, aur zyadatar galat keys do integers compare karke pehchaani jaati hain.`),
  warn(`If you define \`__eq__\` in a class and forget \`__hash__\`, Python makes its objects unhashable. The rule: **equal objects must have equal hash codes**; build the hash from exactly the data that \`__eq__\` compares.`,
    `Class mein \`__eq__\` likho aur \`__hash__\` bhool jao to Python uske objects ko unhashable bana deta hai. Rule: **barabar objects ke hash codes barabar**; hash usi data se banao jo \`__eq__\` compare karta hai.`),

  quiz(
    mcq('A map stored as an unsorted list of pairs. Time to insert n different keys into the empty map?', 'Pairs ki unsorted list wala map. Khaali map mein n alag keys insert karne ka time?', ['O(n²)', 'O(n)', 'O(n log n)', 'O(1)'], 0, 'Before each insert the whole list is searched for the key.', 'Har insert se pehle poori list mein key dhoondhi jaati hai.'),
    mcq('Which collision method still works with more keys than table cells?', 'Table cells se zyada keys ho to kaunsa collision tareeka phir bhi chalta hai?', ['Separate chaining', 'Linear probing', 'Quadratic probing', 'Double hashing'], 0, 'Open addressing stores at most one item per cell.', 'Open addressing har cell mein zyada se zyada ek item rakhta hai.'),
    mcq('n keys are put into a table with chaining. Worst and best total time?', 'n keys chaining wali table mein daali. Worst aur best kul time?', ['O(n²) and O(n)', 'O(n) and O(1)', 'O(n log n) and O(n)', 'O(n²) and O(1)'], 0, 'Worst: all in one bucket, 0 + 1 + … + (n − 1) comparisons.', 'Worst: sab ek bucket mein, 0 + 1 + … + (n − 1) comparisons.'),
    mcq('N is prime. How many different values has i² mod N for i = 1 … N − 1?', 'N prime hai. i = 1 … N − 1 ke liye i² mod N ki kitni alag values?', ['(N − 1) / 2', 'N − 1', 'N', '√N'], 0, 'i and N − i have the same square. So with the start cell, quadratic probing sees only (N + 1)/2 cells: it can fail although the table has free cells.', 'i aur N − i ka square same. Yaani start cell ke saath quadratic probing sirf (N + 1)/2 cells dekhta hai: khaali cells hote hue bhi fail ho sakta hai.'),
    mcq('How can quadratic probing reach **all** cells?', 'Quadratic probing **saare** cells tak kaise pahunche?', [['Prime N with N mod 4 = 3, and steps +1, −1, +4, −4, +9, −9, …', 'Prime N jisme N mod 4 = 3, aur kadam +1, −1, +4, −4, +9, −9, …'], ['With an even N', 'Even N se'], ['It is impossible', 'Asambhav']], 0, 'For such primes −1 is no square, so the plus cells and the minus cells never coincide: 1 + 2 · (N − 1)/2 = N.', 'Aise primes mein −1 square nahi hota, isliye plus aur minus cells kabhi nahi milte: 1 + 2 · (N − 1)/2 = N.'),
    mcq('Two different `Position` objects refer to the same node and are equal by `__eq__`. A correct `__hash__`?', 'Do alag `Position` objects ek hi node ko batate hain aur `__eq__` se barabar hain. Sahi `__hash__`?', ['hash of the id of the node', 'id of the Position object', 'a random number', 'the element of the node'], 0, 'Equal positions share the node, so they get the same code. The element could change later.', 'Barabar positions ka node same, to code bhi same. Element baad mein badal sakta hai.'),
    out('from collections import Counter\na, b = Counter("aabbb"), Counter("abbcc")\nprint(sorted((a + b).items()), sorted((a & b).items()))', "[('a', 3), ('b', 5), ('c', 2)] [('a', 1), ('b', 2)]", 'Adding counts; the intersection takes the smaller count.', 'Ginti judti hai; intersection chhoti ginti leta hai.'),
  ),

  h('Practice: maps from five methods', 'Practice: paanch methods se maps'),
  cls({ name: 'FullMap', en: 'The class `Store` can only do the five basic things (it is given). Write `FullMap(Store)` with these methods, using **only** those five: `has(k)`, `get(k, d)`, `pop(k, d)` (value removed, or d if k is missing), `popitem()` (first pair, `KeyError` if empty), `setdefault(k, d)`, `update(pairs)` (list of pairs), `items()` (list), `clear()`; `put(k, v)` and `size()` are there for the tests.', hi: 'Class `Store` sirf paanch basic cheezein kar sakta hai (diya hai). `FullMap(Store)` ye methods **sirf** un paanch se likho: `has(k)`, `get(k, d)`, `pop(k, d)` (value hatakar, k na ho to d), `popitem()` (pehla pair, khaali par `KeyError`), `setdefault(k, d)`, `update(pairs)` (pairs ki list), `items()` (list), `clear()`; `put(k, v)` aur `size()` tests ke liye diye hain.', forbid: ['_Store__pairs'],
    starter: `${STORE}\n\n${c`class FullMap(Store):
    def put(self, k, v):
        self[k] = v

    def size(self):
        return len(self)
`}`,
    sol: `${STORE}\n\n${c`class FullMap(Store):
    def put(self, k, v):
        self[k] = v

    def size(self):
        return len(self)

    def has(self, k):
        try:
            self[k]
            return True
        except KeyError:
            return False

    def get(self, k, d):
        try:
            return self[k]
        except KeyError:
            return d

    def pop(self, k, d):
        try:
            v = self[k]
        except KeyError:
            return d
        del self[k]
        return v

    def popitem(self):
        for k in self:
            v = self[k]
            del self[k]
            return k, v
        raise KeyError("empty")

    def setdefault(self, k, d):
        try:
            return self[k]
        except KeyError:
            self[k] = d
            return d

    def update(self, pairs):
        for k, v in pairs:
            self[k] = v

    def items(self):
        return [(k, self[k]) for k in self]

    def clear(self):
        for k in list(self):
            del self[k]`}`,
    ops: '[[(), ("popitem",), ("put", "a", 1), ("setdefault", "a", 9), ("setdefault", "b", 2), ("get", "z", 0), ("update", [("c", 3), ("a", 7)]), ("items",), ("pop", "b", 0), ("pop", "b", 0), ("has", "b"), ("popitem",), ("clear",), ("size",)]]',
    gen: '[()] + [R.choice([("put", R.choice("abcd"), i), ("setdefault", R.choice("abcd"), i), ("get", R.choice("abcd"), -1), ("pop", R.choice("abcd"), -1), ("popitem",), ("has", R.choice("abcd")), ("items",), ("update", [(R.choice("abcd"), -i)])]) for i in range(20)] + [("size",)]' }),
  cls({ name: 'ListMap', en: 'The simplest map: an unsorted list of pairs. `set(k, v)`, `get(k)`, `delete(k)` (`KeyError`), `size()`, `items()` in **one** pass O(n) (the general version from the last exercise needs O(n²) here: why?), `setdefault(k, d)` with only **one** search.', hi: 'Sabse saada map: pairs ki unsorted list. `set(k, v)`, `get(k)`, `delete(k)` (`KeyError`), `size()`, `items()` **ek** pass O(n) mein (pichle exercise wala aam version yahan O(n²): kyun?), `setdefault(k, d)` sirf **ek** khoj mein.', forbid: ['dict'],
    starter: c`class ListMap:
    def __init__(self):
        self._pairs = []          # lists [key, value]
`,
    sol: c`class ListMap:
    def __init__(self):
        self._pairs = []

    def _find(self, k):
        for pair in self._pairs:
            if pair[0] == k:
                return pair
        return None

    def set(self, k, v):
        pair = self._find(k)
        if pair:
            pair[1] = v
        else:
            self._pairs.append([k, v])

    def get(self, k):
        pair = self._find(k)
        if pair is None:
            raise KeyError(k)
        return pair[1]

    def setdefault(self, k, d):
        pair = self._find(k)              # the one and only search
        if pair is None:
            pair = [k, d]
            self._pairs.append(pair)
        return pair[1]

    def delete(self, k):
        for i, pair in enumerate(self._pairs):
            if pair[0] == k:
                self._pairs.pop(i)
                return
        raise KeyError(k)

    def size(self):
        return len(self._pairs)

    def items(self):
        return [tuple(pair) for pair in self._pairs]`,
    ops: '[[(), ("set", "a", 1), ("set", "b", 2), ("set", "a", 3), ("get", "a"), ("get", "z"), ("setdefault", "b", 9), ("setdefault", "c", 9), ("delete", "a"), ("delete", "a"), ("items",), ("size",)]]', gen: '[()] + [R.choice([("set", R.choice("abcd"), i), ("get", R.choice("abcd")), ("delete", R.choice("abcd")), ("setdefault", R.choice("abcd"), i), ("items",)]) for i in range(20)]' }),

  h('Practice: hash codes', 'Practice: hash codes'),
  fn({ en: 'The **cyclic shift** code with 32 bits: for each character first rotate h to the left by `shift` bits (what falls out on the left comes in on the right), then add `ord(ch)`, everything modulo 2³².', hi: '32 bits ka **cyclic shift** code: har character ke liye pehle h ko `shift` bits left ghumao (jo left se gire wo right se aaye), phir `ord(ch)` jodo, sab 2³² modulo.', sig: 'cyclic_code(s, shift)',
    sol: c`def cyclic_code(s, shift):
    mask, code = (1 << 32) - 1, 0
    for ch in s:
        code = (code << shift & mask) | (code >> (32 - shift))
        code = code + ord(ch) & mask
    return code`, ref: c`def cyclic_code(s, shift):
    h = 0
    for ch in s:
        b = format(h, "032b")
        h = (int(b[shift:] + b[:shift], 2) + ord(ch)) % 2 ** 32
    return h`, gen: '(rand_str(R, R.randint(0, 14)), R.randint(0, 31))', ex: ['cyclic_code("ab", 5) == 97 * 32 + 98', 'cyclic_code("stop", 0) == cyclic_code("pots", 0)'] }),
  fn({ en: 'Compare codes: return the number of collisions = (number of **different** strings) − (number of different codes). `kind` is `"sum"` (sum of `ord`) or `"poly"` (polynomial with the parameter a, modulo 2³²; for `"sum"` ignore a).', hi: 'Codes compare karo: collisions = (**alag** strings ki ginti) − (alag codes ki ginti). `kind` `"sum"` (`ord` ka jod) ya `"poly"` (parameter a ka polynomial, 2³² modulo; `"sum"` mein a ignore).', sig: 'code_collisions(words, kind, a)',
    sol: c`def code_collisions(words, kind, a):
    def code(s):
        h = 0
        for ch in s:
            h = (h * a + ord(ch)) % 2 ** 32
        return h

    if kind == "sum":
        a = 1                              # a polynomial with a = 1 is just the sum
    different = set(words)
    return len(different) - len({code(w) for w in different})`, gen: '([rand_str(R, R.randint(1, 4), "abc") for _ in range(R.randint(0, 25))], R.choice(["sum", "poly"]), R.choice([2, 3, 33, 37]))', ex: ['code_collisions(["stop", "pots", "post", "stop"], "sum", 0) == 2', 'code_collisions(["stop", "pots", "post", "stop"], "poly", 33) == 0'] }),
  fn({ en: 'Phone numbers (texts with 10 digits). **Folding**: cut the number into the pieces 3 + 3 + 4 digits and add them. Return `(collisions of folding, collisions of "last 4 digits")` for the different numbers of the list. Test it with the numbers of one city: which is worse?', hi: 'Phone numbers (10 digits ke texts). **Folding**: number ko 3 + 3 + 4 digits mein kaato aur jodo. List ke alag numbers ke liye `(folding ke collisions, "aakhri 4 digits" ke collisions)` return karo. Ek sheher ke numbers par aazmao: kaunsa bura?', sig: 'phone_collisions(numbers)', one: true,
    sol: c`def phone_collisions(numbers):
    different = set(numbers)
    folded = {int(x[:3]) + int(x[3:6]) + int(x[6:]) for x in different}
    last = {x[-4:] for x in different}
    return len(different) - len(folded), len(different) - len(last)`, gen: '["98" + str(R.randint(1, 3)) + rand_str(R, 7, "0129") for _ in range(R.randint(0, 40))]', ex: ['phone_collisions(["9811234567", "9814567123", "9811234567", "9120004567"]) == (0, 1)', 'phone_collisions(["1002000001", "2001000001"]) == (1, 1)'] }),
  fn({ en: '**A perfect code.** Number plates look like `MH12AB3456`: 2 letters, 2 digits, 2 letters, 4 digits. Give each plate its own number 0, 1, 2, … in alphabetical order, so that no two plates collide and the numbers are as small as possible: treat the plate as a number with mixed bases 26 and 10.', hi: '**Perfect code.** Number plates `MH12AB3456` jaisi: 2 letters, 2 digits, 2 letters, 4 digits. Har plate ko alphabet kram mein apna number 0, 1, 2, … do, taaki koi do na takraayen aur numbers jitne ho sake chhote: plate ko mile-jule bases 26 aur 10 ka number maano.', sig: 'plate_code(plate)', one: true,
    sol: c`def plate_code(plate):
    code = 0
    for ch in plate:
        if ch.isdigit():
            code = code * 10 + int(ch)
        else:
            code = code * 26 + ord(ch) - ord("A")
    return code`, ref: c`def plate_code(plate):
    a = (ord(plate[0]) - 65) * 26 + ord(plate[1]) - 65
    b = (ord(plate[4]) - 65) * 26 + ord(plate[5]) - 65
    return ((a * 100 + int(plate[2:4])) * 676 + b) * 10000 + int(plate[6:])`, gen: 'rand_str(R, 2, "ABKMZ") + rand_str(R, 2, "0189") + rand_str(R, 2, "ABZ") + rand_str(R, 4, "0129")', ex: ['plate_code("AA00AA0000") == 0', 'plate_code("AA00AB0000") == 10000', 'plate_code("ZZ99ZZ9999") == 26 ** 4 * 10 ** 6 - 1'] }),
  fn({ en: 'Which prime should the table get? Return the smallest prime ≥ m (m ≥ 2). It lies below 2m; find it with a **sieve** up to 2m that only needs the primes up to √(2m).', hi: 'Table ko kaunsa prime? m (m ≥ 2) se bada-ya-barabar sabse chhota prime return karo. Wo 2m se neeche hai; 2m tak ki **sieve** se dhoondho, jise sirf √(2m) tak ke primes chahiye.', sig: 'table_size(m)', one: true,
    sol: c`def table_size(m):
    limit = 2 * m
    prime = bytearray([1]) * (limit + 1)
    i = 2
    while i * i <= limit:
        if prime[i]:
            for k in range(i * i, limit + 1, i):
                prime[k] = 0
        i += 1
    return prime.index(1, m)          # the first cell from m on that is still marked`, ref: c`def table_size(m):
    while any(m % d == 0 for d in range(2, int(m ** 0.5) + 1)):
        m += 1
    return m`, gen: 'R.randint(2, 3000)', ex: ['table_size(14) == 17', 'table_size(100) == 101', 'table_size(2) == 2'] }),
  fn({ en: 'Table of N cells, start cell 0. Return `(a, b)`: how many different cells are visited by the steps i² for i = 0 … N − 1, and how many by 0, +1², −1², +2², −2², … up to i = (N − 1) // 2 (all modulo N).', hi: 'N cells ki table, start cell 0. `(a, b)` return karo: i = 0 … N − 1 ke kadam i² kitne alag cells dekhte hain, aur 0, +1², −1², +2², −2², … i = (N − 1) // 2 tak kitne (sab N modulo).', sig: 'probe_reach(N)', one: true,
    sol: c`def probe_reach(N):
    plain = {i * i % N for i in range(N)}
    both = {s * i * i % N for i in range((N - 1) // 2 + 1) for s in (1, -1)}
    return len(plain), len(both)`, gen: 'R.choice([2, 3, 5, 7, 8, 10, 11, 12, 13, 16, 17, 19, 23, 31, 37])', ex: ['probe_reach(11) == (6, 11)', 'probe_reach(13) == (7, 7)'] }),
  cls({ name: 'Spot', en: 'Objects as keys: `Spot(floor, number)` is a parking place. Two spots are equal if floor and number agree. Write `__eq__` (also: comparison with another type gives False) and a matching `__hash__`. The tests call `same(floor, number)` → is it equal to a new Spot?, `found(places)` → is this spot in the **set** of the given places?, and `like(x)` → is it equal to x?', hi: 'Objects keys ke roop mein: `Spot(floor, number)` parking ki jagah. Do spots barabar hain agar floor aur number same. `__eq__` (doosre type se comparison False) aur mel khaata `__hash__` likho. Tests `same(floor, number)` → naye Spot ke barabar?, `found(places)` → kya ye spot di hui jagahon ke **set** mein hai?, aur `like(x)` → x ke barabar? bulate hain.',
    starter: c`class Spot:
    def __init__(self, floor, number):
        self.floor, self.number = floor, number

    # your code: __eq__ and __hash__

    def same(self, floor, number):
        return self == Spot(floor, number)

    def found(self, places):
        return self in {Spot(*q) for q in places}

    def like(self, x):
        return self == x
`,
    sol: c`class Spot:
    def __init__(self, floor, number):
        self.floor, self.number = floor, number

    def __eq__(self, other):
        return isinstance(other, Spot) and (self.floor, self.number) == (other.floor, other.number)

    def __hash__(self):
        return hash((self.floor, self.number))       # the same data as in __eq__

    def same(self, floor, number):
        return self == Spot(floor, number)

    def found(self, places):
        return self in {Spot(*q) for q in places}

    def like(self, x):
        return self == x`,
    ops: '[[(2, 14), ("same", 2, 14), ("same", 14, 2), ("found", [(1, 1), (2, 14)]), ("found", [(14, 2)]), ("like", (2, 14)), ("like", None)]]', gen: '[(R.randint(1, 2), R.randint(1, 2))] + [("same", R.randint(1, 2), R.randint(1, 2)) for _ in range(3)] + [("found", [(R.randint(1, 2), R.randint(1, 2)) for _ in range(2)]) for _ in range(3)]' }),

  h('Practice: better tables', 'Practice: behtar tables'),
  fn({ en: '**Delete without a tombstone** in a linear probing table. `table` holds non-negative integers or None, h(k) = k % len(table), and at least one cell is None. Remove `key` (it is there) and move later keys back so that every remaining key can still be found (no None between its home cell and its place). Walk on from the hole until the next None; a key may fill the hole if its home cell is not strictly behind the hole on the (circular) way. Return the table.', hi: 'Linear probing table mein **tombstone ke bina delete**. `table` mein non-negative integers ya None, h(k) = k % len(table), kam se kam ek cell None. `key` (maujood) hatao aur baad ki keys peeche sarkao taaki har bachi key mil sake (uske ghar cell aur jagah ke beech None na ho). Khaali jagah se agle None tak chalo; key wo jagah le sakti hai agar uska ghar cell (gol raaste par) us jagah ke strictly baad na ho. Table return karo.', sig: 'probe_delete(table, key)',
    sol: c`def probe_delete(table, key):
    table, N = table[:], len(table)
    hole = table.index(key)
    j = hole
    while True:
        j = (j + 1) % N
        if table[j] is None:
            break
        home = table[j] % N
        # distance from home to j and from the hole to j, measured backwards around the circle
        if (j - home) % N >= (j - hole) % N:
            table[hole] = table[j]             # the key moves closer to its home
            hole = j
    table[hole] = None
    return table`, ref: c`def probe_delete(table, key):
    N, i = len(table), table.index(key)
    table = table[:]
    table[i] = None
    j = (i + 1) % N
    while table[j] is not None:            # take out the rest of the cluster and insert it again
        k, table[j] = table[j], None
        s = k % N
        while table[s] is not None:
            s = (s + 1) % N
        table[s] = k
        j = (j + 1) % N
    return table`, gen: '(lambda N: (lambda ks: (lambda t: ([(lambda s: t.__setitem__(s, k))(next((k + d) % N for d in range(N) if t[(k + d) % N] is None)) for k in ks], (t, R.choice(ks)))[1])([None] * N))(R.sample(range(40), R.randint(1, N - 1))))(R.randint(3, 11))', n: 60, ex: ['probe_delete([None, 1, 8, 15, 4, None, None], 1) == [None, 8, 15, None, 4, None, None]'] }),
  cls({ name: 'ProbeMap', en: '**One frame, several strategies.** `ProbeMap(N, kind)` with integer keys k ≥ 0 has N cells and never grows. The base idea: a method `_cells(k)` yields the cells to try, one after the other; all other methods use only this. `kind`: `"linear"`: h, h+1, h+2, …; `"quadratic"`: h + i²; `"double"`: h + i · (1 + k % (N − 2)); with h = k % N, i = 0 … N − 1, all modulo N. `put(k, v)` → True, or False if no cell is found (use the first tombstone on the way if k isn\'t there); `get(k)` (`KeyError`); `delete(k)` (`KeyError`), leaves a tombstone; `cells()` → list with key, None, or `"x"` for a tombstone.', hi: '**Ek dhaancha, kai strategies.** `ProbeMap(N, kind)`: integer keys k ≥ 0, N cells, kabhi nahi badhta. Idea: method `_cells(k)` aazmane wale cells ek-ek karke yield karta hai; baaki saare methods sirf isi ko use karte hain. `kind`: `"linear"`: h, h+1, h+2, …; `"quadratic"`: h + i²; `"double"`: h + i · (1 + k % (N − 2)); h = k % N, i = 0 … N − 1, sab N modulo. `put(k, v)` → True, cell na mile to False (k na ho to raaste ka pehla tombstone use karo); `get(k)` (`KeyError`); `delete(k)` (`KeyError`), tombstone chhodta hai; `cells()` → key, None, ya tombstone ke liye `"x"` ki list.',
    starter: c`class ProbeMap:
    def __init__(self, N, kind):
        self._table, self._kind = [None] * N, kind

    def _cells(self, k):
        """Yield the cells to try for key k."""
        pass
`,
    sol: c`class ProbeMap:
    GONE = object()

    def __init__(self, N, kind):
        self._table, self._kind = [None] * N, kind

    def _cells(self, k):
        N = len(self._table)
        step = {"linear": lambda i: i, "quadratic": lambda i: i * i,
                "double": lambda i: i * (1 + k % (N - 2))}[self._kind]
        for i in range(N):
            yield (k + step(i)) % N

    def _find(self, k):
        """(cell of k or None, first usable cell or None)"""
        usable = None
        for j in self._cells(k):
            entry = self._table[j]
            if entry is None:
                return None, j if usable is None else usable
            if entry is self.GONE:
                usable = j if usable is None else usable
            elif entry[0] == k:
                return j, None
        return None, usable

    def put(self, k, v):
        j, usable = self._find(k)
        if j is None:
            j = usable
        if j is None:
            return False
        self._table[j] = (k, v)
        return True

    def get(self, k):
        j, _ = self._find(k)
        if j is None:
            raise KeyError(k)
        return self._table[j][1]

    def delete(self, k):
        j, _ = self._find(k)
        if j is None:
            raise KeyError(k)
        self._table[j] = self.GONE

    def cells(self):
        return ["x" if e is self.GONE else e and e[0] for e in self._table]`,
    ops: '[[(7, "quadratic"), ("put", 10, "a"), ("put", 17, "b"), ("put", 24, "c"), ("cells",), ("delete", 17), ("get", 24), ("get", 17), ("put", 31, "d"), ("cells",), ("put", 3, "e"), ("put", 38, "f"), ("cells",)], [(7, "double"), ("put", 10, "a"), ("put", 17, "b"), ("put", 24, "c"), ("cells",)]]',
    gen: '[(R.choice([5, 7, 11]), R.choice(["linear", "quadratic", "double"]))] + [R.choice([("put", R.randint(1, 30), i), ("put", R.randint(1, 30), i), ("get", R.randint(1, 30)), ("delete", R.randint(1, 30)), ("cells",)]) for i in range(25)] + [("cells",)]' }),
  cls({ name: 'ThriftyMap', en: '**Chaining that saves memory.** `ThriftyMap(max_load)` starts with 4 buckets; integer keys k ≥ 0, bucket = k % number of buckets. An empty bucket is None; a bucket with one item holds the pair `(k, v)` **directly**; only from two items on a list of pairs is used (new pairs at the end). After an insert with size > max_load · buckets the number of buckets doubles and all pairs are inserted again, bucket by bucket. `put(k, v)`, `get(k)` (`KeyError`), `delete(k)` (`KeyError`; a list that shrinks to one pair becomes a direct pair again), `raw()` → the table, `size()`.', hi: '**Memory bachane wali chaining.** `ThriftyMap(max_load)` 4 buckets se shuru; integer keys k ≥ 0, bucket = k % buckets ki ginti. Khaali bucket None; ek item wala bucket pair `(k, v)` **seedha** rakhta hai; do items se pairs ki list (naye ant mein). Insert ke baad size > max_load · buckets ho to buckets dugne aur saare pairs bucket by bucket dobara insert. `put(k, v)`, `get(k)` (`KeyError`), `delete(k)` (`KeyError`; ek pair tak simti list phir seedha pair), `raw()` → table, `size()`.',
    starter: c`class ThriftyMap:
    def __init__(self, max_load):
        self._max, self._table, self._size = max_load, [None] * 4, 0

    def raw(self):
        return self._table

    def size(self):
        return self._size
`,
    sol: c`class ThriftyMap:
    def __init__(self, max_load):
        self._max, self._table, self._size = max_load, [None] * 4, 0

    def raw(self):
        return self._table

    def size(self):
        return self._size

    def _pairs(self, i):
        """The content of a bucket as a list, whatever its form is."""
        b = self._table[i]
        return [] if b is None else b if isinstance(b, list) else [b]

    def _store(self, i, pairs):
        self._table[i] = None if not pairs else pairs[0] if len(pairs) == 1 else pairs

    def put(self, k, v):
        i = k % len(self._table)
        pairs = self._pairs(i)
        for j, (a, _) in enumerate(pairs):
            if a == k:
                pairs[j] = (k, v)
                break
        else:
            pairs.append((k, v))
            self._size += 1
        self._store(i, pairs)
        if self._size > self._max * len(self._table):
            old = [pair for i in range(len(self._table)) for pair in self._pairs(i)]
            self._table = [None] * (2 * len(self._table))
            for a, b in old:
                i = a % len(self._table)
                self._store(i, self._pairs(i) + [(a, b)])

    def get(self, k):
        for a, v in self._pairs(k % len(self._table)):
            if a == k:
                return v
        raise KeyError(k)

    def delete(self, k):
        i = k % len(self._table)
        pairs = self._pairs(i)
        rest = [pair for pair in pairs if pair[0] != k]
        if len(rest) == len(pairs):
            raise KeyError(k)
        self._store(i, rest)
        self._size -= 1`,
    ops: '[[(1.0,), ("put", 1, "a"), ("put", 5, "b"), ("put", 9, "c"), ("raw",), ("get", 5), ("put", 5, "B"), ("delete", 1), ("delete", 1), ("raw",), ("put", 2, "d"), ("put", 3, "e"), ("put", 4, "f"), ("raw",), ("size",)]]',
    gen: '[(R.choice([0.5, 1.0, 2.0]),)] + [R.choice([("put", R.randint(0, 25), i), ("put", R.randint(0, 25), i), ("get", R.randint(0, 25)), ("delete", R.randint(0, 25)), ("raw",)]) for i in range(20)] + [("raw",), ("size",)]' }),
  fn({ en: '**Remember the hash codes.** Calculating a code is expensive. Write a chained map `CachedMap` with 4 buckets at the start that doubles when size > number of buckets, and stores the code of each key beside it. Methods `put(k, v)`, `get(k)`. The helper counts calls of `hash`: every `put` and every `get` may cause exactly **one**, a resize **none**.', hi: '**Hash codes yaad rakho.** Code nikaalna mehnga hai. Chaining map `CachedMap` likho: 4 buckets se shuru, size > buckets par dugna, har key ke saath uska code. Methods `put(k, v)`, `get(k)`. Helper `hash` ke calls ginta hai: har `put` aur har `get` bilkul **ek**, resize **ek bhi nahi**.', sig: 'run(words, wanted)',
    ...withRun(c`class CachedMap:
    def __init__(self):
        self._table, self._size = [[] for _ in range(4)], 0

    def put(self, k, v):
        pass

    def get(self, k):
        pass`, c`class CachedMap:
    def __init__(self):
        self._table, self._size = [[] for _ in range(4)], 0

    def put(self, k, v):
        code = hash(k)                                     # once, and never again for this key
        bucket = self._table[code % len(self._table)]
        for entry in bucket:
            if entry[0] == code and entry[1] == k:         # cheap test first
                entry[2] = v
                return
        bucket.append([code, k, v])
        self._size += 1
        if self._size > len(self._table):
            old = [entry for b in self._table for entry in b]
            self._table = [[] for _ in range(2 * len(self._table))]
            for entry in old:
                self._table[entry[0] % len(self._table)].append(entry)

    def get(self, k):
        code = hash(k)
        for c, key, v in self._table[code % len(self._table)]:
            if c == code and key == k:
                return v
        raise KeyError(k)`, c`class Word:
    calls = 0

    def __init__(self, text):
        self.text = text

    def __eq__(self, other):
        return self.text == other.text

    def __hash__(self):
        Word.calls += 1
        code = 0
        for ch in self.text:
            code = (code * 33 + ord(ch)) % 2 ** 32
        return code


def run(words, wanted):
    m, Word.calls, out = CachedMap(), 0, []
    for i, w in enumerate(words):
        m.put(Word(w), i)
    puts = Word.calls
    for w in wanted:
        try:
            out.append(m.get(Word(w)))
        except KeyError:
            out.append(None)
    return out, puts, Word.calls - puts`), gen: '([rand_str(R, R.randint(1, 3), "abc") for _ in range(R.randint(0, 25))], [rand_str(R, R.randint(1, 3), "abc") for _ in range(6)])', ex: ['run(["ab", "c", "ab", "d", "e", "f"], ["ab", "zz", "f"]) == ([2, None, 5], 6, 3)'] }),
  fn({ en: '**An experiment.** Insert the different non-negative integers `keys` with h(k) = k % N into a table with N cells (len(keys) ≤ N). Return the average number of cells (linear probing) or pairs (chaining; new pairs at the end of the chain) that a successful search looks at, for each: `(linear, chaining)`, rounded to 2 digits. Try load factors 0.5, 0.75, 0.9, 1.0 with random keys.', hi: '**Experiment.** Alag non-negative integers `keys` ko h(k) = k % N se N cells ki table mein daalo (len(keys) ≤ N). Safal khoj ausatan kitne cells (linear probing) ya pairs (chaining; naye pairs chain ke ant mein) dekhti hai: `(linear, chaining)`, 2 digits tak round. Random keys ke saath load factor 0.5, 0.75, 0.9, 1.0 aazmao.', sig: 'average_looks(keys, N)',
    sol: c`def average_looks(keys, N):
    table, chains = [None] * N, [0] * N
    linear = chaining = 0
    for k in keys:
        j, looks = k % N, 1
        while table[j] is not None:
            j, looks = (j + 1) % N, looks + 1
        table[j] = k
        linear += looks                      # a later search takes the same way
        chains[k % N] += 1
        chaining += chains[k % N]
    n = len(keys)
    return round(linear / n, 2), round(chaining / n, 2)`, gen: '(lambda N: (R.sample(range(200), R.randint(1, N)), N))(R.randint(3, 20))', ex: ['average_looks([1, 8, 15, 2], 7) == (2.25, 1.75)'] }),

  h('Practice: sets, bags, multimaps', 'Practice: sets, bags, multimaps'),
  cls({ name: 'RichSet', en: 'The class `BasicSet` has only `in`, `iter`, `len`, `add`, `discard` (given). Write `RichSet(BasicSet)` with: `take_one()` (removes and returns the **first** element, `KeyError` if empty), `disjoint(items)` → no common element with the RichSet of `items`, in O(min(n, m)): walk over the **smaller** set; `common(items)` (intersection), `either(items)` (union), `minus(items)`, `exclusive(items)` (in exactly one of them), all as sorted lists; `inside(items)` → is it a subset?', hi: 'Class `BasicSet` mein sirf `in`, `iter`, `len`, `add`, `discard` (diya hai). `RichSet(BasicSet)` likho: `take_one()` (**pehla** element hatakar deta hai, khaali par `KeyError`), `disjoint(items)` → `items` ke RichSet se koi common nahi, O(min(n, m)): **chhote** set par chalo; `common(items)` (intersection), `either(items)` (union), `minus(items)`, `exclusive(items)` (bilkul ek mein), sab sorted lists; `inside(items)` → kya subset hai?',
    starter: `${BASIC}\n\n${c`class RichSet(BasicSet):
    pass
`}`,
    sol: `${BASIC}\n\n${c`class RichSet(BasicSet):
    def take_one(self):
        for x in self:
            self.discard(x)
            return x
        raise KeyError("empty")

    def disjoint(self, items):
        other = RichSet(items)
        small, large = (self, other) if len(self) <= len(other) else (other, self)
        return not any(x in large for x in small)

    def common(self, items):
        other = RichSet(items)
        small, large = (self, other) if len(self) <= len(other) else (other, self)
        return sorted(x for x in small if x in large)

    def either(self, items):
        both = RichSet(self)
        for x in items:
            both.add(x)
        return sorted(both)

    def minus(self, items):
        other = RichSet(items)
        return sorted(x for x in self if x not in other)

    def exclusive(self, items):
        other = RichSet(items)
        return sorted([x for x in self if x not in other] + [x for x in other if x not in self])

    def inside(self, items):
        other = RichSet(items)
        return len(self) <= len(other) and all(x in other for x in self)`}`,
    ops: '[[([1, 2, 3],), ("disjoint", [4, 5]), ("disjoint", [3, 9, 9]), ("common", [3, 2, 7]), ("either", [3, 4]), ("minus", [1]), ("exclusive", [3, 4]), ("inside", [1, 2, 3, 4]), ("inside", [1, 2]), ("take_one",), ("take_one",), ("take_one",), ("take_one",)]]', gen: '[([R.randint(1, 8) for _ in range(R.randint(0, 6))],)] + [(m, [R.randint(1, 8) for _ in range(R.randint(0, 6))]) for m in ("disjoint", "common", "either", "minus", "exclusive", "inside")] + [("take_one",), ("take_one",)]' }),
  cls({ name: 'Bag', en: 'A **multiset**: `add(x, times)`, `remove(x)` (one copy, `KeyError` if there is none), `count(x)`, `size()` (all copies), `distinct()`, `most_common(k)` (pairs, by falling count, then x), `merge(items)` adds all items of a list.', hi: '**Multiset**: `add(x, times)`, `remove(x)` (ek copy, na ho to `KeyError`), `count(x)`, `size()` (saari copies), `distinct()`, `most_common(k)` (pairs, ghatti ginti, phir x), `merge(items)` list ki saari items jodta hai.', forbid: ['Counter'],
    starter: c`class Bag:
    def __init__(self):
        self._count, self._size = {}, 0
`,
    sol: c`class Bag:
    def __init__(self):
        self._count, self._size = {}, 0

    def add(self, x, times):
        if times > 0:
            self._count[x] = self._count.get(x, 0) + times
            self._size += times

    def remove(self, x):
        if x not in self._count:
            raise KeyError(x)
        self._count[x] -= 1
        self._size -= 1
        if self._count[x] == 0:
            del self._count[x]              # keep no zeros: distinct() stays right

    def count(self, x):
        return self._count.get(x, 0)

    def size(self):
        return self._size

    def distinct(self):
        return len(self._count)

    def most_common(self, k):
        return sorted(self._count.items(), key=lambda q: (-q[1], q[0]))[:k]

    def merge(self, items):
        for x in items:
            self.add(x, 1)`,
    ops: '[[(), ("add", "a", 2), ("add", "b", 1), ("remove", "b"), ("remove", "b"), ("distinct",), ("merge", ["c", "a", "c", "c"]), ("most_common", 2), ("size",), ("count", "z"), ("add", "q", 0), ("distinct",)]]', gen: '[()] + [R.choice([("add", R.choice("abcd"), R.randint(0, 3)), ("remove", R.choice("abcd")), ("count", R.choice("abcd")), ("size",), ("distinct",), ("most_common", R.randint(1, 4)), ("merge", [R.choice("abcd") for _ in range(3)])]) for _ in range(20)]' }),
  cls({ name: 'MultiMap', en: 'Several values per key, stored in a dictionary key → list. `add(k, v)`, `find(k)` → first value (`KeyError`), `find_all(k)` → list (perhaps empty), `pop(k)` → removes and returns the first pair `(k, v)` (`KeyError`; no empty lists may remain), `size()` = number of pairs in O(1), `keys()` (each once, in order of first adding), `items()`.', hi: 'Har key ki kai values, dictionary key → list mein. `add(k, v)`, `find(k)` → pehli value (`KeyError`), `find_all(k)` → list (shayad khaali), `pop(k)` → pehla pair `(k, v)` hatakar (`KeyError`; khaali lists na bachen), `size()` = pairs ki ginti O(1) mein, `keys()` (har ek ek baar, pehli baar judne ke kram mein), `items()`.',
    starter: c`class MultiMap:
    def __init__(self):
        self._map, self._size = {}, 0
`,
    sol: c`class MultiMap:
    def __init__(self):
        self._map, self._size = {}, 0

    def add(self, k, v):
        self._map.setdefault(k, []).append(v)
        self._size += 1

    def find(self, k):
        return self._map[k][0]

    def find_all(self, k):
        return self._map.get(k, [])[:]

    def pop(self, k):
        values = self._map[k]
        v = values.pop(0)
        if not values:
            del self._map[k]
        self._size -= 1
        return k, v

    def size(self):
        return self._size

    def keys(self):
        return list(self._map)

    def items(self):
        return [(k, v) for k, values in self._map.items() for v in values]`,
    ops: '[[(), ("add", "ravi", 111), ("add", "asha", 222), ("add", "ravi", 333), ("find", "ravi"), ("find_all", "ravi"), ("find_all", "x"), ("pop", "ravi"), ("pop", "ravi"), ("pop", "ravi"), ("keys",), ("items",), ("size",)]]', gen: '[()] + [R.choice([("add", R.choice("abc"), i), ("add", R.choice("abc"), i), ("find", R.choice("abc")), ("find_all", R.choice("abc")), ("pop", R.choice("abc")), ("keys",), ("items",)]) for i in range(22)] + [("size",)]' }),
  cls({ name: 'OrderKeeper', en: '**An ordered dictionary**, all operations O(1): a hash table (key → node) plus a doubly linked list in order of arrival. `set(k, v)` (an existing key keeps its place), `get(k)`, `delete(k)` (`KeyError`), `items()`, `items_back()` (from the newest to the oldest), `to_end(k)` (moves k behind all others, `KeyError`), `pop_oldest()`, `pop_newest()` → pair (`KeyError` if empty). Don\'t rely on the order of Python\'s `dict`.', hi: '**Ordered dictionary**, saare operations O(1): hash table (key → node) aur aane ke kram mein doubly linked list. `set(k, v)` (maujood key apni jagah rehti hai), `get(k)`, `delete(k)` (`KeyError`), `items()`, `items_back()` (naye se purane tak), `to_end(k)` (k ko sabke peeche, `KeyError`), `pop_oldest()`, `pop_newest()` → pair (khaali par `KeyError`). Python ke `dict` ke kram par bharosa mat karo.', forbid: ['OrderedDict', 'reversed'],
    starter: c`class OrderKeeper:
    class _Node:
        def __init__(self, key=None, value=None):
            self.key, self.value, self.prev, self.next = key, value, self, self

    def __init__(self):
        self._ring = self._Node()          # one guard node: ring.next = oldest, ring.prev = newest
        self._node = {}
`,
    sol: c`class OrderKeeper:
    class _Node:
        def __init__(self, key=None, value=None):
            self.key, self.value, self.prev, self.next = key, value, self, self

    def __init__(self):
        self._ring = self._Node()
        self._node = {}

    def _append(self, node):
        last = self._ring.prev
        node.prev, node.next = last, self._ring
        last.next = self._ring.prev = node

    def _unlink(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def set(self, k, v):
        if k in self._node:
            self._node[k].value = v
        else:
            self._node[k] = self._Node(k, v)
            self._append(self._node[k])

    def get(self, k):
        return self._node[k].value

    def delete(self, k):
        self._unlink(self._node.pop(k))

    def to_end(self, k):
        node = self._node[k]
        self._unlink(node)
        self._append(node)

    def _pop(self, node):
        if node is self._ring:
            raise KeyError("empty")
        self.delete(node.key)
        return node.key, node.value

    def pop_oldest(self):
        return self._pop(self._ring.next)

    def pop_newest(self):
        return self._pop(self._ring.prev)

    def items(self):
        out, node = [], self._ring.next
        while node is not self._ring:
            out.append((node.key, node.value))
            node = node.next
        return out

    def items_back(self):
        out, node = [], self._ring.prev
        while node is not self._ring:
            out.append((node.key, node.value))
            node = node.prev
        return out`,
    ops: '[[(), ("pop_oldest",), ("set", "a", 1), ("set", "b", 2), ("set", "c", 3), ("set", "a", 9), ("items",), ("to_end", "a"), ("items",), ("delete", "b"), ("delete", "b"), ("items_back",), ("pop_oldest",), ("pop_newest",), ("pop_newest",)]]', gen: '[()] + [R.choice([("set", R.choice("abcde"), i), ("set", R.choice("abcde"), i), ("get", R.choice("abcde")), ("delete", R.choice("abcde")), ("to_end", R.choice("abcde")), ("pop_oldest",), ("pop_newest",), ("items",), ("items_back",)]) for i in range(25)]' }),
  fn({ en: '**The index of a book.** `words` is the list of all words of a document. Return the sorted list of pairs `(word, positions)`, where positions is the increasing list of indices at which the word stands. Upper and lower case are the same.', hi: '**Kitaab ka index.** `words` document ke saare shabdon ki list. Pairs `(word, positions)` ki sorted list return karo, positions un indices ki badhti list jahan shabd hai. Chhote-bade letters same.', sig: 'word_index(words)', one: true,
    sol: c`def word_index(words):
    places = {}
    for i, w in enumerate(words):
        places.setdefault(w.lower(), []).append(i)     # the positions come out sorted by themselves
    return sorted(places.items())`, gen: '[R.choice(["a", "B", "b", "Tree", "tree", "is"]) for _ in range(R.randint(0, 12))]', ex: ['word_index(["The", "cat", "and", "the", "dog"]) == [("and", [2]), ("cat", [1]), ("dog", [4]), ("the", [0, 3])]'] }),
  cls({ name: 'SpellChecker', en: '`SpellChecker(words)` (lowercase). `check(s)` → `[s]` if s is a word; otherwise all words that one of these mistakes could have turned into s, sorted, each once: two neighbouring letters swapped, one letter too many, one letter missing, one letter wrong. `sounds(s)` → all words that sound like s: treat `ph` as `f`, `ck` as `k`, `ee` as `i`, and double letters as one (in this order, on both sides). Build all variants of s and look them up: don\'t compare s with every word.', hi: '`SpellChecker(words)` (lowercase). `check(s)` → s shabd ho to `[s]`; warna wo saare words jinhe in galtiyon mein se ek s bana sakti thi, sorted, har ek ek baar: do padosi letters ulte, ek letter zyada, ek letter kam, ek letter galat. `sounds(s)` → s jaise sunne wale words: `ph` ko `f`, `ck` ko `k`, `ee` ko `i`, aur double letters ko ek maano (isi kram mein, dono taraf). s ke saare variants banakar dhoondho: s ko har word se compare mat karo.',
    starter: c`class SpellChecker:
    def __init__(self, words):
        pass

    def check(self, s):
        pass

    def sounds(self, s):
        pass
`,
    sol: c`import re
from string import ascii_lowercase

class SpellChecker:
    def __init__(self, words):
        self._words, self._by_sound = set(words), {}
        for w in self._words:
            self._by_sound.setdefault(self._sound(w), []).append(w)

    def _sound(self, s):
        s = s.replace("ph", "f").replace("ck", "k").replace("ee", "i")
        return re.sub(r"(.)\1+", r"\1", s)

    def check(self, s):
        if s in self._words:
            return [s]
        cuts = [(s[:i], s[i:]) for i in range(len(s) + 1)]
        found = {a + b[1] + b[0] + b[2:] for a, b in cuts if len(b) > 1}            # swapped
        found |= {a + b[1:] for a, b in cuts if b}                                  # one too many
        found |= {a + ch + b for a, b in cuts for ch in ascii_lowercase}            # one missing
        found |= {a + ch + b[1:] for a, b in cuts if b for ch in ascii_lowercase}   # one wrong
        return sorted(found & self._words)

    def sounds(self, s):
        return sorted(self._by_sound.get(self._sound(s), []))`,
    ops: '[[(["cat", "act", "cart", "coat", "chat", "at", "photo", "filter", "bak", "back"],), ("check", "cat"), ("check", "cta"), ("check", "caat"), ("check", "ct"), ("check", "zzz"), ("sounds", "foto"), ("sounds", "bakk"), ("sounds", "fillter")]]', gen: '[([rand_str(R, R.randint(1, 4), "abc") for _ in range(20)],)] + [("check", rand_str(R, R.randint(1, 4), "abc")) for _ in range(6)] + [("sounds", rand_str(R, R.randint(1, 4), "abc")) for _ in range(2)]' }),
  prog({ en: '**OPPE-style: library.** Read n and n lines `author;title`. Then q and q lines, each an author. For each print the titles in alphabetical order, joined by `, `, or `no books`. Author names are compared without regard to capital letters and outer spaces.', hi: '**OPPE-style: library.** n aur n lines `author;title` padho. Phir q aur q lines, har ek mein author. Har ek ke liye titles alphabet kram mein, `, ` se jude, ya `no books` print karo. Author naam capital letters aur bahar ke spaces ki parwah kiye bina compare hote hain.',
    sol: c`books = {}
for _ in range(int(input())):
    author, title = input().split(";", 1)
    books.setdefault(author.strip().lower(), []).append(title.strip())
for _ in range(int(input())):
    print(", ".join(sorted(books.get(input().strip().lower(), []))) or "no books")`, inputs: ['3\nPremchand;Godan\npremchand ;Gaban\nTagore;Gora\n3\nPREMCHAND\nTagore\nNarayan'], gen: '(lambda A: f"5\\n" + "\\n".join(f"{R.choice(A)};Book {R.randint(1, 9)}" for _ in range(5)) + "\\n3\\n" + "\\n".join(R.choice(A + ["Unknown"]) for _ in range(3)))(["Rao", "rao", "Sen", "SEN ", "Das"])' }),
);
