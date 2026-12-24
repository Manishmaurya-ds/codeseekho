// DSA › Hashing › 2. How hash tables work inside. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

const KEYS = 'R.sample(range(0, 60), R.randint(1, 8))';

export default lesson('hash-tables-internals', 'Inside a hash table: hash functions, collisions and resizing', 'Hash table ke andar: hash functions, collisions aur resizing',
  p(`A hash table is an array of **m buckets** plus a **hash function** h that turns a key into a number. The key goes to bucket \`h(key) % m\`. If h spreads keys evenly, each bucket holds about n/m keys, the **load factor** α, so lookups cost O(1 + α).

Two keys landing in the same bucket is a **collision**; they are unavoidable (pigeonhole principle). Two families of fixes:
- **Separate chaining**: each bucket holds a small list of (key, value) pairs; a lookup scans one list. Simple, and deletion is easy. Java's HashMap uses chaining.
- **Open addressing**: everything lives in the array itself; on a collision, **probe** other slots in a fixed order: linear probing (h, h + 1, h + 2, …), quadratic probing (h + 1², h + 2², …) or double hashing (h + i·h₂(key)). Deleting needs a **tombstone** marker, otherwise later probe chains would break. Python's dict uses open addressing with a pseudo-random probe sequence.

To keep α small, the table **resizes** (usually doubles) when α passes a threshold (≈0.75 for chaining, ≈0.5–0.66 for open addressing) and re-inserts every key: O(n) once, amortised O(1) per insert, exactly like dynamic arrays.

A good hash function is fast, deterministic and spreads similar keys far apart. For strings the classic choice is the **polynomial hash** h(s) = s₀·bᵏ⁻¹ + s₁·bᵏ⁻² + … + sₖ₋₁ (mod p). It can be **rolled** along a text in O(1) per step, which powers Rabin–Karp search and duplicate detection. Variants appear in Bloom filters (spell-checkers, caches), consistent hashing (spreading data over servers) and checksums.`,
    `Hash table **m buckets** ka array hai plus ek **hash function** h jo key ko number banata hai. Key bucket \`h(key) % m\` mein jaati hai. Agar h keys ko barabar failata hai, to har bucket mein lagbhag n/m keys hoti hain, ye **load factor** α hai, isliye lookups O(1 + α) lete hain.

Do keys ka ek hi bucket mein aana **collision** hai; ye tal nahi sakte (pigeonhole principle). Do tarah ke ilaaj:
- **Separate chaining**: har bucket (key, value) jodon ki chhoti list rakhta hai; lookup ek list scan karta hai. Saral, aur deletion aasaan. Java ka HashMap chaining use karta hai.
- **Open addressing**: sab kuch array mein hi rehta hai; collision par ek fixed kram mein doosre slots **probe** karo: linear probing (h, h + 1, h + 2, …), quadratic probing (h + 1², h + 2², …) ya double hashing (h + i·h₂(key)). Delete karne ke liye **tombstone** marker chahiye, warna baad ki probe chains toot jaatin. Python ka dict pseudo-random probe sequence ke saath open addressing use karta hai.

α chhota rakhne ke liye table tab **resize** (aam taur par dugna) hoti hai jab α ek seema paar kare (chaining ke liye ≈0.75, open addressing ke liye ≈0.5–0.66) aur har key dobara daalti hai: ek baar O(n), har insert amortised O(1), bilkul dynamic arrays jaisa.

Accha hash function tez, deterministic hota hai aur milti-julti keys ko door failata hai. Strings ke liye classic chunav **polynomial hash** h(s) = s₀·bᵏ⁻¹ + s₁·bᵏ⁻² + … + sₖ₋₁ (mod p) hai. Ise text par har kadam O(1) mein **roll** kiya ja sakta hai, jo Rabin–Karp search aur duplicate detection chalata hai. Iske roop Bloom filters (spell-checkers, caches), consistent hashing (servers par data failana) aur checksums mein dikhte hain.`),

  h('Separate chaining from scratch', 'Shuru se separate chaining'),
  ex('A tiny chained hash map', 'Ek chhota chained hash map', c`class ChainedMap:
    def __init__(self, m=4):
        self.buckets = [[] for _ in range(m)]
        self.n = 0

    def _bucket(self, key):
        return self.buckets[hash(key) % len(self.buckets)]

    def put(self, key, value):
        b = self._bucket(key)
        for pair in b:
            if pair[0] == key:
                pair[1] = value          # update in place
                return
        b.append([key, value])
        self.n += 1
        if self.n > 0.75 * len(self.buckets):
            self._resize(2 * len(self.buckets))

    def get(self, key, default=None):
        for k, v in self._bucket(key):
            if k == key:
                return v
        return default

    def _resize(self, m):
        old = [pair for b in self.buckets for pair in b]
        self.buckets = [[] for _ in range(m)]
        for k, v in old:                 # every key must be re-placed: % m changed
            self._bucket(k).append([k, v])

d = ChainedMap()
for i, word in enumerate(["apple", "kiwi", "fig", "plum", "pear"]):
    d.put(word, i)
print(d.get("fig"), d.get("pear"), d.get("mango", -1), len(d.buckets))`,
    `- Each bucket is a list of [key, value] pairs. \`put\` updates an existing key or appends a new pair.
- After the 4th insert the load factor exceeds 0.75, so the table doubles to 8 buckets. Every key is re-inserted because its bucket index \`hash(key) % m\` depends on m.
- Lookups scan only one bucket, so with a low load factor they are O(1) on average.`,
    `- Har bucket [key, value] jodon ki list hai. \`put\` maujood key update karta hai ya naya joda jodta hai.
- 4th insert ke baad load factor 0.75 paar karta hai, isliye table dugni hokar 8 buckets ki hoti hai. Har key dobara daali jaati hai kyunki uska bucket index \`hash(key) % m\`, m par nirbhar hai.
- Lookups sirf ek bucket scan karte hain, isliye kam load factor par ausatan O(1).`),
  ex('Polynomial rolling hash', 'Polynomial rolling hash', c`B, MOD = 131, 10**9 + 7

def poly_hash(s):
    h = 0
    for ch in s:
        h = (h * B + ord(ch)) % MOD     # Horner's rule
    return h

def window_hashes(text, k):
    top = pow(B, k - 1, MOD)            # weight of the character leaving the window
    h = poly_hash(text[:k])
    out = [h]
    for i in range(k, len(text)):
        h = (h - ord(text[i - k]) * top) % MOD   # remove the old first char
        h = (h * B + ord(text[i])) % MOD         # shift and add the new char
        out.append(h)
    return out

hs = window_hashes("abcabc", 3)
print(hs, hs[0] == hs[3], hs[0] == poly_hash("abc"))`,
    `- The hash treats the string as a number in base B, reduced mod a large prime. Horner's rule computes it left to right.
- Rolling: subtract the leaving character times B^(k−1), multiply by B, add the new character. Every window hash costs O(1) after the first.
- Equal strings always get equal hashes; different strings collide only rarely (about 1 in 10⁹), so a match is usually confirmed by a direct comparison.`,
    `- Hash string ko base B ka number maanta hai, bade prime ke mod. Horner ka niyam ise left se right nikaalta hai.
- Rolling: jaane wale character × B^(k−1) ghatao, B se guna karo, naya character jodo. Pehle ke baad har window hash O(1).
- Barabar strings ke hamesha barabar hash; alag strings kabhi-kabhaar hi takraati hain (lagbhag 10⁹ mein 1), isliye match ko aksar seedhe compare karke pakka karte hain.`),
  tip(`Your own classes can be dict keys: define \`__eq__\` and a matching \`__hash__\` (objects that are equal must have equal hashes), e.g. \`def __hash__(self): return hash((self.x, self.y))\`. Or simply use \`@dataclass(frozen=True)\`, which generates both.`,
    `Apni classes bhi dict keys ban sakti hain: \`__eq__\` aur usse mel khaata \`__hash__\` define karo (barabar objects ke hash barabar hone chahiye), jaise \`def __hash__(self): return hash((self.x, self.y))\`. Ya bas \`@dataclass(frozen=True)\` use karo, jo dono bana deta hai.`),
  warn(`Never change a key object after putting it in a dict or set: its hash changes, it now "lives" in the wrong bucket and can't be found. That is exactly why lists are not hashable.`,
    `Dict ya set mein daalne ke baad key object kabhi mat badlo: uska hash badal jaata hai, wo galat bucket mein "rehti" hai aur mil nahi sakti. Isiliye lists hashable nahi hain.`),

  quiz(
    mcq('With chaining, n keys and m buckets, the expected lookup cost is…', 'Chaining mein n keys aur m buckets ke saath expected lookup keemat…', ['O(1 + n/m)', 'O(log n)', 'O(n)', 'O(m)'], 0, 'The load factor α = n/m.', 'Load factor α = n/m.'),
    mcq('Why does open addressing need tombstones for deletion?', 'Open addressing ko deletion ke liye tombstones kyun chahiye?', [['An empty slot would cut later probe chains short', 'Khaali slot baad ki probe chains ko beech mein kaat deta'], ['To save memory', 'Memory bachane'], ['To keep order', 'Kram rakhne']], 0, 'Search stops at a truly empty slot.', 'Search sach mein khaali slot par rukti hai.'),
    mcq('Why re-insert every key when resizing?', 'Resize par har key dobara kyun daalni padti hai?', [['The bucket index h % m depends on m', 'Bucket index h % m, m par nirbhar hai'], ['Keys get new hashes', 'Keys ko naye hash milte hain'], ['To sort them', 'Sort karne']], 0, 'm changed, so % m changed.', 'm badla, to % m badla.'),
    mcq('Linear probing with h(k) = k % 7: 10 then 17 are inserted. Where does 17 go?', 'h(k) = k % 7 ke saath linear probing: pehle 10 phir 17. 17 kahan jaayega?', ['Slot 4', 'Slot 3', 'Slot 0', 'Slot 17'], 0, 'Both hash to 3; 17 probes to 4.', 'Dono ka hash 3; 17 probe karke 4.'),
    out('print(hash(5) == hash(5.0), (1, 2) in {(1, 2)}, len({1, 1.0, True}))', 'True True 1', 'Equal values must hash equally: 1, 1.0 and True are one key.', 'Barabar values ka hash barabar: 1, 1.0 aur True ek hi key.'),
    out('h = 0\nfor ch in "ab":\n    h = h * 10 + (ord(ch) - 96)\nprint(h)', 12, 'Polynomial hash with base 10: a=1, b=2.', 'Base 10 ke saath polynomial hash: a=1, b=2.'),
  ),

  h('Practice: simulate the mechanics', 'Practice: mechanics simulate karo'),
  fn({ en: 'Separate chaining with h(k) = k % m: insert the distinct non-negative `keys` in order and return the table as a list of m lists (each bucket in insertion order).', hi: 'h(k) = k % m ke saath separate chaining: distinct non-negative `keys` kram se daalo aur table ko m lists ki list ke roop mein return karo (har bucket insertion order mein).', sig: 'chain_table(keys, m)',
    sol: c`def chain_table(keys, m):
    table = [[] for _ in range(m)]
    for k in keys:
        table[k % m].append(k)
    return table`, gen: `(${KEYS}, R.randint(1, 7))`, ex: ['chain_table([15, 11, 27, 8, 12], 7) == [[], [15, 8], [], [], [11], [12], [27]]'] }),
  fn({ en: 'Linear probing with h(k) = k % m: insert the distinct `keys` (len ≤ m) in order into a table of m slots; on a collision try the next slot (wrapping around). Return the table with `None` for empty slots.', hi: 'h(k) = k % m ke saath linear probing: distinct `keys` (len ≤ m) ko m slots ki table mein kram se daalo; collision par agla slot (ghoomkar) aazmaao. Khaali slots ke liye `None` wali table return karo.', sig: 'linear_probe_table(keys, m)',
    sol: c`def linear_probe_table(keys, m):
    table = [None] * m
    for k in keys:
        i = k % m
        while table[i] is not None:
            i = (i + 1) % m
        table[i] = k
    return table`, gen: '(lambda ks: (ks, R.randint(len(ks), len(ks) + 4)))(R.sample(range(0, 60), R.randint(1, 7)))', ex: ['linear_probe_table([18, 41, 22, 44, 59, 32, 31, 73], 13) == [None, None, 41, None, None, 18, 44, 59, 32, 22, 31, 73, None]'] }),
  fn({ en: 'Quadratic probing with h(k) = k % m and probe sequence h, h + 1², h + 2², … (mod m). Insert the distinct keys; if a key cannot be placed within m probes, skip it. Return the table (None = empty).', hi: 'h(k) = k % m aur probe sequence h, h + 1², h + 2², … (mod m) ke saath quadratic probing. Distinct keys daalo; agar koi key m probes mein na baithe to use chhod do. Table return karo (None = khaali).', sig: 'quadratic_probe_table(keys, m)',
    sol: c`def quadratic_probe_table(keys, m):
    table = [None] * m
    for k in keys:
        for i in range(m):
            slot = (k % m + i * i) % m
            if table[slot] is None:
                table[slot] = k
                break
    return table`, gen: '(lambda ks: (ks, R.randint(len(ks), len(ks) + 4)))(R.sample(range(0, 60), R.randint(1, 7)))', ex: ['quadratic_probe_table([89, 18, 49, 58, 69], 10) == [49, None, 58, 69, None, None, None, None, 18, 89]'] }),
  fn({ en: 'Double hashing: h₁(k) = k % m, h₂(k) = r − (k % r), probe slot (h₁ + i·h₂) % m for i = 0, 1, 2, … (m prime, r < m prime). Insert the distinct keys (len ≤ m) and return the table.', hi: 'Double hashing: h₁(k) = k % m, h₂(k) = r − (k % r), i = 0, 1, 2, … ke liye slot (h₁ + i·h₂) % m probe karo (m prime, r < m prime). Distinct keys (len ≤ m) daalkar table return karo.', sig: 'double_hash_table(keys, m, r)',
    sol: c`def double_hash_table(keys, m, r):
    table = [None] * m
    for k in keys:
        step = r - k % r
        i = 0
        while table[(k % m + i * step) % m] is not None:
            i += 1
        table[(k % m + i * step) % m] = k
    return table`, gen: '(lambda m: (R.sample(range(0, 80), R.randint(1, m)), m, R.choice([p for p in (2, 3, 5, 7) if p < m])))(R.choice([5, 7, 11, 13]))', ex: ['double_hash_table([89, 18, 49, 58, 69], 11, 7) == [None, 89, None, 58, 69, 49, None, 18, None, None, None]'] }),
  fn({ en: 'Return the number of **collisions** when inserting the keys with h(k) = k % m and chaining: a collision happens each time a key lands in a bucket that is already non-empty.', hi: 'h(k) = k % m aur chaining ke saath keys daalte waqt **collisions** ki ginti: har baar jab key pehle se bhare bucket mein gire, ek collision.', sig: 'count_collisions(keys, m)',
    sol: c`def count_collisions(keys, m):
    used = set()
    collisions = 0
    for k in keys:
        b = k % m
        if b in used:
            collisions += 1
        used.add(b)
    return collisions`, gen: `(${KEYS}, R.randint(1, 7))`, ex: ['count_collisions([1, 8, 15, 2], 7) == 2'] }),
  fn({ en: 'Simulate inserting n distinct keys into a chained table that starts with m buckets and **doubles** whenever the load factor (keys / buckets) becomes greater than 0.75 after an insert. Return the list of bucket counts after each insert.', hi: 'n distinct keys ko m buckets se shuru hone wali chained table mein daalna simulate karo jo har insert ke baad load factor (keys / buckets) 0.75 se zyada hone par **dugni** hoti hai. Har insert ke baad bucket counts ki list return karo.', sig: 'bucket_counts(n, m)',
    sol: c`def bucket_counts(n, m):
    out = []
    for keys in range(1, n + 1):
        if keys > 0.75 * m:
            m *= 2
        out.append(m)
    return out`, gen: '(R.randint(0, 30), R.randint(1, 8))', ex: ['bucket_counts(7, 4) == [4, 4, 4, 8, 8, 8, 16]'] }),
  fn({ en: 'Return the polynomial hash of `s`: (s₀·Bᵏ⁻¹ + … + sₖ₋₁) mod `mod`, using ord(ch) as the character value (Horner\'s rule).', hi: '`s` ka polynomial hash: (s₀·Bᵏ⁻¹ + … + sₖ₋₁) mod `mod`, character value ord(ch) (Horner ka niyam).', sig: 'poly_hash(s, B, mod)',
    sol: c`def poly_hash(s, B, mod):
    h = 0
    for ch in s:
        h = (h * B + ord(ch)) % mod
    return h`, ref: c`def poly_hash(s, B, mod):
    k = len(s)
    return sum(ord(ch) * B ** (k - 1 - i) for i, ch in enumerate(s)) % mod`, gen: '(rand_str(R, R.randint(0, 10), "abcxyz"), R.choice([31, 131, 257]), R.choice([101, 10**9 + 7, 998244353]))', ex: ['poly_hash("ab", 10, 10000) == 97 * 10 + 98', 'poly_hash("", 31, 101) == 0'] }),
  fn({ en: 'Return the list of polynomial hashes (base B, modulus mod, value ord(ch)) of every length-k window of `text`, computed by **rolling** in O(1) per step.', hi: '`text` ki har lambai-k window ke polynomial hashes (base B, modulus mod, value ord(ch)) ki list, har kadam O(1) **rolling** se.', sig: 'window_hashes(text, k, B, mod)',
    sol: c`def window_hashes(text, k, B, mod):
    if k > len(text):
        return []
    top = pow(B, k - 1, mod)
    h = 0
    for ch in text[:k]:
        h = (h * B + ord(ch)) % mod
    out = [h]
    for i in range(k, len(text)):
        h = ((h - ord(text[i - k]) * top) * B + ord(text[i])) % mod
        out.append(h)
    return out`, ref: c`def window_hashes(text, k, B, mod):
    def ph(s):
        h = 0
        for ch in s:
            h = (h * B + ord(ch)) % mod
        return h
    return [ph(text[i:i + k]) for i in range(len(text) - k + 1)]`, gen: '(rand_str(R, R.randint(1, 12), "abc"), R.randint(1, 5), R.choice([31, 131]), R.choice([101, 10**9 + 7]))', big: '("".join(R.choice("acgt") for _ in range(100000)), 1000, 131, 10**9 + 7)', limit: 2, ex: ['window_hashes("abab", 2, 10, 10**9) == [97 * 10 + 98, 98 * 10 + 97, 97 * 10 + 98]'] }),
  fn({ en: 'Return all 10-letter sequences that occur more than once in the DNA string `s`, sorted.', hi: 'DNA string `s` mein ek se zyada baar aane wale saare 10-letter sequences, sorted.', sig: 'find_repeated_dna(s)', one: true,
    sol: c`def find_repeated_dna(s):
    seen, repeated = set(), set()
    for i in range(len(s) - 9):
        chunk = s[i:i + 10]
        if chunk in seen:
            repeated.add(chunk)
        seen.add(chunk)
    return sorted(repeated)`, ref: c`from collections import Counter

def find_repeated_dna(s):
    return sorted(k for k, v in Counter(s[i:i + 10] for i in range(len(s) - 9)).items() if v > 1)`, gen: '"".join(R.choice("AC") for _ in range(R.randint(5, 22)))', ex: ['find_repeated_dna(\'AACACACACACACACC\') == [\'ACACACACAC\', \'CACACACACA\']', 'find_repeated_dna(\'CAACACAAACCACAAACACCAC\') == []'] }),
  fn({ en: 'Return the number of **distinct** substrings of length k in `s`, using rolling hashes in a set (pair two different moduli to make accidental collisions essentially impossible).', hi: '`s` ki lambai k wali **distinct** substrings ki ginti, set mein rolling hashes se (do alag moduli ki jodi rakho taaki galti se takraav lagbhag namumkin ho).', sig: 'distinct_k_substrings(s, k)',
    sol: c`def distinct_k_substrings(s, k):
    if k > len(s):
        return 0
    B = 131
    M1, M2 = 10**9 + 7, 998244353
    top1, top2 = pow(B, k - 1, M1), pow(B, k - 1, M2)
    h1 = h2 = 0
    for ch in s[:k]:
        h1 = (h1 * B + ord(ch)) % M1
        h2 = (h2 * B + ord(ch)) % M2
    seen = {(h1, h2)}
    for i in range(k, len(s)):
        h1 = ((h1 - ord(s[i - k]) * top1) * B + ord(s[i])) % M1
        h2 = ((h2 - ord(s[i - k]) * top2) * B + ord(s[i])) % M2
        seen.add((h1, h2))
    return len(seen)`, ref: c`def distinct_k_substrings(s, k):
    return len({s[i:i + k] for i in range(len(s) - k + 1)})`, gen: '(rand_str(R, R.randint(1, 15), "ab"), R.randint(1, 5))', big: '("".join(R.choice("ab") for _ in range(100000)), 20)', limit: 3, ex: ['distinct_k_substrings("abab", 2) == 2', 'distinct_k_substrings("aaa", 4) == 0'] }),
  fn({ en: 'hash(sub) = Σ val(sub[i])·power^i mod modulo, with val(a) = 1 … val(z) = 26 (note: the **first** letter has the **smallest** power). Return the first substring of length k with hash `hash_value` (one exists). Roll from the right end.', hi: 'hash(sub) = Σ val(sub[i])·power^i mod modulo, val(a) = 1 … val(z) = 26 (dhyaan: **pehle** letter ki **sabse chhoti** power). Lambai k ki pehli substring jiska hash `hash_value` ho (ek hai). Right sire se roll karo.', sig: 'sub_str_hash(s, power, modulo, k, hash_value)',
    sol: c`def sub_str_hash(s, power, modulo, k, hash_value):
    n = len(s)
    top = pow(power, k, modulo)
    h = 0
    best = 0
    for i in range(n - 1, -1, -1):          # window s[i:i+k], built right to left
        h = (h * power + ord(s[i]) - 96) % modulo
        if i + k < n:
            h = (h - (ord(s[i + k]) - 96) * top) % modulo
        if i + k <= n and h == hash_value:
            best = i                         # keep the leftmost match
    return s[best:best + k]`, ref: c`def sub_str_hash(s, power, modulo, k, hash_value):
    for i in range(len(s) - k + 1):
        sub = s[i:i + k]
        if sum((ord(ch) - 96) * pow(power, j, modulo) for j, ch in enumerate(sub)) % modulo == hash_value:
            return sub`, gen: '(lambda s, p, m, k: (s, p, m, k, (lambda i: sum((ord(ch) - 96) * pow(p, j, m) for j, ch in enumerate(s[i:i + k])) % m)(R.randrange(len(s) - k + 1))))(rand_str(R, R.randint(3, 10), "abc"), R.randint(2, 30), R.choice([7, 13, 97, 1000]), R.randint(1, 3))', ex: ['sub_str_hash(\'bccacbbbcb\', 14, 1000, 3, 435) == \'acb\'', 'sub_str_hash(\'cbacb\', 26, 13, 3, 2) == \'bac\''] }),
  fn({ en: '**Consistent hashing**: servers sit at positions on a ring of size `ring` (sorted, distinct). Each key position is served by the first server at or after it, wrapping around to the first server. Return the server position for each key, using `bisect`.', hi: '**Consistent hashing**: servers size `ring` ke ring par positions par hain (sorted, alag). Har key position ko uske barabar ya baad wala pehla server sambhaalta hai, ghoomkar pehle server tak. Har key ka server position `bisect` se return karo.', sig: 'assign_servers(servers, keys, ring)',
    sol: c`import bisect

def assign_servers(servers, keys, ring):
    out = []
    for k in keys:
        i = bisect.bisect_left(servers, k % ring)
        out.append(servers[i % len(servers)])
    return out`, ref: c`def assign_servers(servers, keys, ring):
    out = []
    for k in keys:
        p = k % ring
        later = [s for s in servers if s >= p]
        out.append(min(later) if later else min(servers))
    return out`, gen: '(sorted(R.sample(range(100), R.randint(1, 5))), [R.randint(0, 150) for _ in range(R.randint(1, 8))], 100)', ex: ['assign_servers([10, 40, 70], [5, 10, 41, 99], 100) == [10, 10, 70, 10]'] }),

  h('Practice: build your own hash structures', 'Practice: apne hash structures banao'),
  cls({ name: 'MyHashSet', en: 'Implement a hash set for non-negative integer keys **without** Python sets or dicts: use 1009 buckets with separate chaining. Methods: `add(key)`, `remove(key)`, `contains(key)` → bool.', hi: 'Non-negative integer keys ke liye hash set Python sets ya dicts ke **bina** banao: separate chaining ke saath 1009 buckets. Methods: `add(key)`, `remove(key)`, `contains(key)` → bool.', forbid: ['set(', 'dict(', '{'],
    starter: c`class MyHashSet:
    def __init__(self):
        pass
`,
    sol: c`class MyHashSet:
    def __init__(self):
        self.m = 1009
        self.buckets = [[] for _ in range(self.m)]

    def add(self, key):
        b = self.buckets[key % self.m]
        if key not in b:
            b.append(key)

    def remove(self, key):
        b = self.buckets[key % self.m]
        if key in b:
            b.remove(key)

    def contains(self, key):
        return key in self.buckets[key % self.m]`,
    ref: c`class MyHashSet:
    def __init__(self):
        self.s = set()

    def add(self, key):
        self.s.add(key)

    def remove(self, key):
        self.s.discard(key)

    def contains(self, key):
        return key in self.s`,
    ops: '[[(), (\'add\', 12), (\'remove\', 19), (\'remove\', 13), (\'contains\', 1012), (\'add\', 12), (\'remove\', 1), (\'remove\', 18), (\'add\', 1012)]]', gen: '[()] + [R.choice([("add", R.choice([R.randint(0, 20), 1009 + R.randint(0, 5)])), ("remove", R.randint(0, 20)), ("contains", R.choice([R.randint(0, 20), 1009 + R.randint(0, 5)]))]) for _ in range(R.randint(1, 25))]', n: 30 }),
  cls({ name: 'MyHashMap', en: 'Implement a hash map for non-negative integer keys and values without dicts: `put(key, value)` inserts or updates, `get(key)` returns the value or −1, `remove(key)` deletes it if present. Use chaining with [key, value] pairs.', hi: 'Non-negative integer keys aur values ke liye dicts ke bina hash map banao: `put(key, value)` daale ya update kare, `get(key)` value ya −1 de, `remove(key)` ho to hataaye. [key, value] jodon ke saath chaining use karo.', forbid: ['dict(', '{'],
    starter: c`class MyHashMap:
    def __init__(self):
        pass
`,
    sol: c`class MyHashMap:
    def __init__(self):
        self.m = 1009
        self.buckets = [[] for _ in range(self.m)]

    def put(self, key, value):
        b = self.buckets[key % self.m]
        for pair in b:
            if pair[0] == key:
                pair[1] = value
                return
        b.append([key, value])

    def get(self, key):
        for k, v in self.buckets[key % self.m]:
            if k == key:
                return v
        return -1

    def remove(self, key):
        b = self.buckets[key % self.m]
        for i, (k, _) in enumerate(b):
            if k == key:
                b.pop(i)
                return`,
    ref: c`class MyHashMap:
    def __init__(self):
        self.d = {}

    def put(self, key, value):
        self.d[key] = value

    def get(self, key):
        return self.d.get(key, -1)

    def remove(self, key):
        self.d.pop(key, None)`,
    ops: '[[(), (\'get\', 14), (\'remove\', 14), (\'remove\', 10), (\'put\', 11, 60), (\'put\', 14, 21), (\'get\', 8), (\'put\', 12, 14), (\'get\', 1010)]]', gen: '[()] + [R.choice([("put", R.choice([R.randint(0, 15), 1009 + R.randint(0, 3)]), R.randint(0, 99)), ("get", R.choice([R.randint(0, 15), 1009 + R.randint(0, 3)])), ("remove", R.randint(0, 15))]) for _ in range(R.randint(1, 25))]', n: 30 }),
  cls({ name: 'ProbingMap', en: 'Open addressing with **linear probing and tombstones**. Start with capacity 8. h(k) = k % capacity for integer keys ≥ 0. `put(k, v)`: if the key exists anywhere in its probe chain update it; otherwise store it in the first empty or tombstone slot of the chain. After an insertion of a new key, if size > capacity // 2, double the capacity and re-insert all live keys (in increasing slot order of the old table). `get(k)` returns the value or −1 (stop at an empty slot, skip tombstones). `remove(k)` marks a tombstone and returns True, or returns False if absent. `size()` and `capacity()`.', hi: '**Linear probing aur tombstones** ke saath open addressing. Capacity 8 se shuru. Integer keys ≥ 0 ke liye h(k) = k % capacity. `put(k, v)`: agar key probe chain mein kahin hai to update; warna chain ke pehle khaali ya tombstone slot mein rakho. Nayi key daalne ke baad agar size > capacity // 2, capacity dugni karke saari zinda keys dobara daalo (purani table ke badhte slot kram mein). `get(k)` value ya −1 (khaali slot par ruko, tombstones chhodo). `remove(k)` tombstone lagaye aur True de, ya na ho to False. `size()` aur `capacity()`.',
    starter: c`class ProbingMap:
    def __init__(self):
        pass
`,
    sol: c`class ProbingMap:
    EMPTY, TOMB = None, ("tomb",)

    def __init__(self, cap=8):
        self.cap, self.n = cap, 0
        self.keys = [self.EMPTY] * cap
        self.vals = [None] * cap

    def _find(self, k):
        """Return (index of k or None, first free slot seen or None)."""
        i, free = k % self.cap, None
        for _ in range(self.cap):
            key = self.keys[i]
            if key is self.EMPTY:
                return None, free if free is not None else i
            if key is self.TOMB:
                if free is None:
                    free = i
            elif key == k:
                return i, free
            i = (i + 1) % self.cap
        return None, free

    def put(self, k, v):
        idx, free = self._find(k)
        if idx is not None:
            self.vals[idx] = v
            return
        self.keys[free], self.vals[free] = k, v
        self.n += 1
        if self.n > self.cap // 2:
            live = [(key, val) for key, val in zip(self.keys, self.vals) if key is not self.EMPTY and key is not self.TOMB]
            self.__init__(2 * self.cap)
            for key, val in live:
                self.put(key, val)

    def get(self, k):
        idx, _ = self._find(k)
        return -1 if idx is None else self.vals[idx]

    def remove(self, k):
        idx, _ = self._find(k)
        if idx is None:
            return False
        self.keys[idx], self.vals[idx] = self.TOMB, None
        self.n -= 1
        return True

    def size(self):
        return self.n

    def capacity(self):
        return self.cap`,
    ref: c`class ProbingMap:
    def __init__(self):
        self.d = {}
        self.cap = 8

    def put(self, k, v):
        if k not in self.d:
            self.d[k] = v
            if len(self.d) > self.cap // 2:
                self.cap *= 2
        else:
            self.d[k] = v

    def get(self, k):
        return self.d.get(k, -1)

    def remove(self, k):
        return self.d.pop(k, None) is not None

    def size(self):
        return len(self.d)

    def capacity(self):
        return self.cap`,
    ops: '[[(), ("put", 3, 30), ("put", 11, 110), ("put", 19, 190), ("get", 19), ("remove", 11), ("get", 19), ("put", 27, 270), ("get", 27), ("size",), ("put", 5, 50), ("put", 6, 60), ("capacity",), ("get", 3), ("get", 11)]]', gen: '[()] + [R.choice([("put", R.randint(0, 40), R.randint(0, 99)), ("put", 8 * R.randint(0, 4), R.randint(0, 99)), ("get", R.randint(0, 40)), ("remove", R.randint(0, 40)), ("size",), ("capacity",)]) for _ in range(R.randint(1, 30))]', n: 40 }),
  cls({ name: 'RandomizedSet', en: 'Keep a list of values plus a dict value → index. `insert(v)` returns False if present, else appends and returns True. `remove(v)` returns False if absent; otherwise **moves the last item into v\'s slot**, pops the end, and returns True. `pick(r)` returns items[r % size] (a deterministic stand-in for getRandom). All O(1).', hi: 'Values ki list aur dict value → index rakho. `insert(v)` maujood ho to False, warna append karke True. `remove(v)` na ho to False; warna **aakhri item ko v ki jagah rakho**, end pop karo, True return karo. `pick(r)` items[r % size] de (getRandom ka deterministic roop). Sab O(1).',
    starter: c`class RandomizedSet:
    def __init__(self):
        pass
`,
    sol: c`class RandomizedSet:
    def __init__(self):
        self.items = []
        self.pos = {}

    def insert(self, v):
        if v in self.pos:
            return False
        self.pos[v] = len(self.items)
        self.items.append(v)
        return True

    def remove(self, v):
        if v not in self.pos:
            return False
        i = self.pos.pop(v)
        last = self.items.pop()
        if i < len(self.items):          # v was not the last item
            self.items[i] = last
            self.pos[last] = i
        return True

    def pick(self, r):
        return self.items[r % len(self.items)]`,
    ops: '[[(), (\'insert\', 0), (\'remove\', 3), (\'insert\', 5), (\'insert\', 5), (\'remove\', 6), (\'insert\', 99), (\'pick\', 2), (\'pick\', 5)]]', gen: '(lambda ops: [()] + ops)([R.choice([("insert", R.randint(0, 6)), ("insert", R.randint(0, 6)), ("remove", R.randint(0, 6))]) for _ in range(R.randint(1, 15))] + [("insert", 99), ("pick", R.randint(0, 9)), ("pick", R.randint(0, 9))])', n: 30 }),
  cls({ name: 'FrequencyTracker', en: '`add(x)` and `delete_one(x)` (if present) change the count of x; `has_frequency(f)` returns True if some number currently appears exactly f times. Keep a count dict and a "count of counts" dict so every operation is O(1).', hi: '`add(x)` aur `delete_one(x)` (ho to) x ki ginti badalte hain; `has_frequency(f)` True de agar abhi koi number bilkul f baar ho. Count dict aur "counts ki ginti" dict rakho taaki har operation O(1) ho.',
    starter: c`class FrequencyTracker:
    def __init__(self):
        pass
`,
    sol: c`from collections import Counter

class FrequencyTracker:
    def __init__(self):
        self.count = Counter()
        self.freq = Counter()          # f -> how many numbers have count f

    def add(self, x):
        self.freq[self.count[x]] -= 1
        self.count[x] += 1
        self.freq[self.count[x]] += 1

    def delete_one(self, x):
        if self.count[x] > 0:
            self.freq[self.count[x]] -= 1
            self.count[x] -= 1
            self.freq[self.count[x]] += 1

    def has_frequency(self, f):
        return self.freq[f] > 0`,
    ref: c`class FrequencyTracker:
    def __init__(self):
        self.items = []

    def add(self, x):
        self.items.append(x)

    def delete_one(self, x):
        if x in self.items:
            self.items.remove(x)

    def has_frequency(self, f):
        return any(self.items.count(v) == f for v in set(self.items))`,
    ops: '[[(), (\'add\', 2), (\'delete_one\', 1), (\'has_frequency\', 4), (\'delete_one\', 3), (\'has_frequency\', 1), (\'delete_one\', 1)]]', gen: '[()] + [R.choice([("add", R.randint(1, 4)), ("delete_one", R.randint(1, 4)), ("has_frequency", R.randint(1, 4))]) for _ in range(R.randint(1, 20))]', n: 30 }),
  cls({ name: 'TimeMap', en: '`set(key, value, timestamp)` stores a value (timestamps for each key arrive in increasing order). `get(key, timestamp)` returns the value set at the largest timestamp ≤ the given one, or "". Keep, per key, parallel lists of times and values and use `bisect`.', hi: '`set(key, value, timestamp)` value rakhe (har key ke timestamps badhte kram mein aate hain). `get(key, timestamp)` diye timestamp se ≤ sabse bade timestamp par rakhi value de, ya "". Har key ke liye times aur values ki parallel lists rakho aur `bisect` use karo.',
    starter: c`class TimeMap:
    def __init__(self):
        pass
`,
    sol: c`import bisect
from collections import defaultdict

class TimeMap:
    def __init__(self):
        self.times = defaultdict(list)
        self.values = defaultdict(list)

    def set(self, key, value, timestamp):
        self.times[key].append(timestamp)
        self.values[key].append(value)

    def get(self, key, timestamp):
        i = bisect.bisect_right(self.times[key], timestamp)
        return self.values[key][i - 1] if i else ""`,
    ref: c`class TimeMap:
    def __init__(self):
        self.rows = []

    def set(self, key, value, timestamp):
        self.rows.append((key, timestamp, value))

    def get(self, key, timestamp):
        best = None
        for k, t, v in self.rows:
            if k == key and t <= timestamp and (best is None or t >= best[0]):
                best = (t, v)
        return best[1] if best else ""`,
    ops: '[[(), (\'get\', \'b\', 1), (\'set\', \'a\', \'y\', 7), (\'set\', \'b\', \'z\', 8), (\'set\', \'a\', \'y\', 12), (\'set\', \'a\', \'x\', 13), (\'get\', \'a\', 38), (\'set\', \'b\', \'x\', 19)]]', gen: '(lambda ts: [()] + [R.choice([("set", R.choice("ab"), R.choice(["x", "y", "z"]), t), ("get", R.choice("ab"), R.randint(0, 40))]) for t in ts])(sorted(R.sample(range(1, 40), R.randint(1, 12))))', n: 30 }),
  cls({ name: 'FindSumPairs', en: '`FindSumPairs(nums1, nums2)`. `add(index, val)` adds val to nums2[index]. `count(tot)` returns the number of pairs (i, j) with nums1[i] + nums2[j] == tot. nums1 is short; keep a Counter of nums2 and update it on add.', hi: '`FindSumPairs(nums1, nums2)`. `add(index, val)` nums2[index] mein val jode. `count(tot)` aise jodon (i, j) ki ginti de jahan nums1[i] + nums2[j] == tot. nums1 chhota hai; nums2 ka Counter rakho aur add par update karo.',
    starter: c`class FindSumPairs:
    def __init__(self, nums1, nums2):
        pass
`,
    sol: c`from collections import Counter

class FindSumPairs:
    def __init__(self, nums1, nums2):
        self.nums1, self.nums2 = nums1, nums2[:]
        self.c2 = Counter(self.nums2)

    def add(self, index, val):
        old = self.nums2[index]
        self.c2[old] -= 1
        self.nums2[index] = old + val
        self.c2[old + val] += 1

    def count(self, tot):
        return sum(self.c2[tot - x] for x in self.nums1)`,
    ref: c`class FindSumPairs:
    def __init__(self, nums1, nums2):
        self.a, self.b = nums1, nums2[:]

    def add(self, index, val):
        self.b[index] += val

    def count(self, tot):
        return sum(1 for x in self.a for y in self.b if x + y == tot)`,
    ops: '[[([5, 1, 5], [4, 1]), (\'add\', 1, 2), (\'count\', 8), (\'count\', 8), (\'count\', 9), (\'count\', 12), (\'count\', 10), (\'add\', 1, 2)]]', gen: '(lambda a, b: [(a, b)] + [R.choice([("add", R.randrange(len(b)), R.randint(1, 3)), ("count", R.randint(2, 12))]) for _ in range(R.randint(1, 10))])(rand_list(R, R.randint(1, 4), lo=1, hi=5), rand_list(R, R.randint(1, 6), lo=1, hi=5))', n: 30 }),
  cls({ name: 'Codec', en: '`encode(long_url)` returns a short URL "http://tiny.url/" + a code; encoding the same long URL twice must return the same short URL; codes are assigned as base-62 counters 0, 1, 2, … using the digits "0-9a-zA-Z". `decode(short_url)` returns the original URL.', hi: '`encode(long_url)` short URL "http://tiny.url/" + code de; same long URL do baar encode karne par same short URL; codes base-62 counters 0, 1, 2, … ke roop mein "0-9a-zA-Z" digits se diye jaate hain. `decode(short_url)` asli URL de.',
    starter: c`class Codec:
    def __init__(self):
        pass
`,
    sol: c`import string

class Codec:
    DIGITS = string.digits + string.ascii_lowercase + string.ascii_uppercase
    PREFIX = "http://tiny.url/"

    def __init__(self):
        self.by_long, self.by_code = {}, {}

    def _code(self, n):
        s = ""
        while True:
            n, r = divmod(n, 62)
            s = self.DIGITS[r] + s
            if n == 0:
                return s

    def encode(self, long_url):
        if long_url not in self.by_long:
            code = self._code(len(self.by_code))
            self.by_long[long_url] = code
            self.by_code[code] = long_url
        return self.PREFIX + self.by_long[long_url]

    def decode(self, short_url):
        return self.by_code[short_url[len(self.PREFIX):]]`,
    ops: '[[(), (\'encode\', \'https://b.io/p\'), (\'encode\', \'https://c.org/q?x=1\'), (\'encode\', \'https://a.io\'), (\'decode\', \'http://tiny.url/0\'), (\'decode\', \'http://tiny.url/1\'), (\'decode\', \'http://tiny.url/2\')]]', gen: '(lambda urls: [()] + [("encode", u) for u in urls] + [("decode", "http://tiny.url/" + str(i)) for i in range(min(3, len(set(urls))))])([R.choice(["https://a.io", "https://b.io/p", "https://c.org/q?x=1"]) for _ in range(R.randint(1, 6))])', n: 25 }),
  cls({ name: 'BloomFilter', en: 'A **Bloom filter** with m bits and k hash functions hᵢ(x) = (aᵢ·x + bᵢ) % m, where aᵢ = 2i + 3 and bᵢ = 7i + 1 for i = 0..k−1 (x is a non-negative int). `add(x)` sets those k bits; `might_contain(x)` returns True if all k bits are set (false positives are possible, false negatives are not); `bits_set()` returns how many bits are 1.', hi: 'm bits aur k hash functions hᵢ(x) = (aᵢ·x + bᵢ) % m wala **Bloom filter**, jahan i = 0..k−1 ke liye aᵢ = 2i + 3 aur bᵢ = 7i + 1 (x non-negative int). `add(x)` wo k bits set kare; `might_contain(x)` True de agar saari k bits set hon (false positives ho sakte hain, false negatives nahi); `bits_set()` batae kitni bits 1 hain.',
    starter: c`class BloomFilter:
    def __init__(self, m, k):
        pass
`,
    sol: c`class BloomFilter:
    def __init__(self, m, k):
        self.m, self.k = m, k
        self.bits = [0] * m

    def _positions(self, x):
        return [((2 * i + 3) * x + 7 * i + 1) % self.m for i in range(self.k)]

    def add(self, x):
        for p in self._positions(x):
            self.bits[p] = 1

    def might_contain(self, x):
        return all(self.bits[p] for p in self._positions(x))

    def bits_set(self):
        return sum(self.bits)`,
    ops: '[[(16, 2), ("add", 5), ("might_contain", 5), ("might_contain", 6), ("bits_set",), ("add", 6), ("bits_set",)]]', gen: '[(R.randint(8, 40), R.randint(1, 4))] + [R.choice([("add", R.randint(0, 50)), ("might_contain", R.randint(0, 50)), ("bits_set",)]) for _ in range(R.randint(1, 15))]', n: 25 }),
);
