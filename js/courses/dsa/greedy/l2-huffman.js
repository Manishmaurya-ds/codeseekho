// DSA › Greedy and divide & conquer › 2. Huffman coding. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, fn, prog, lesson } from '../kit.js';

export default lesson('huffman', 'Huffman coding: make a text smaller', 'Huffman coding: text ko chhota karo',
  p(`In a computer every letter of a simple text takes 8 bits, an *e* as well as a *z*. But in most texts *e* occurs a hundred times more often than *z*. Idea: give **frequent letters short codes** and rare ones long codes. Morse did it in 1838 with dots and dashes.

There is one danger. If e = \`0\`, t = \`01\` and a = \`1\`, what is \`01\`? "t" or "ea"? To avoid this, **no code may be the beginning of another code**. Such a code is called **prefix-free**. You can draw it as a binary tree: left = 0, right = 1, and the letters sit **only in the leaves**. Then reading is easy: go down from the root bit by bit; at a leaf write the letter and start again at the root.

**David Huffman** found the best such tree in 1951, as a student, and his method is a wonderful greedy algorithm:

1. Each letter is a small tree with its frequency as weight.
2. Take the **two lightest** trees and hang them under a new root, whose weight is the sum.
3. Repeat until one tree is left.`,
    `Computer mein simple text ka har letter 8 bits leta hai, *e* bhi aur *z* bhi. Par zyadatar texts mein *e* *z* se sau guna zyada aata hai. Idea: **baar-baar aane wale letters ko chhote codes** do aur kam aane walon ko lambe. Morse ne 1838 mein dots aur dashes se yahi kiya.

Ek khatra hai. e = \`0\`, t = \`01\`, a = \`1\` ho to \`01\` kya hai? "t" ya "ea"? Isse bachne ke liye **koi code doosre code ki shuruaat nahi ho sakta**. Aisa code **prefix-free** kehlata hai. Ise binary tree mein bana sakte ho: baayan = 0, daayan = 1, aur letters **sirf leaves** mein. Tab padhna aasaan: root se bit-bit neeche jao; leaf par letter likho aur phir root se shuru.

**David Huffman** ne 1951 mein, student rehte hue, sabse achha aisa tree dhoondha, aur unka tareeka ek khoobsurat greedy algorithm hai:

1. Har letter ek chhota tree hai, weight = uski frequency.
2. **Do sabse halke** trees lo aur ek naye root ke neeche latkao, jiska weight dono ka jod.
3. Dohrao jab tak ek tree bache.`),
  ex('Build the tree, read off the codes', 'Tree banao, codes padho', c`import heapq
from collections import Counter

text = "banana bandana"
heap = [(n, i, ch) for i, (ch, n) in enumerate(sorted(Counter(text).items()))]
heapq.heapify(heap)                                     # (weight, running number, tree)
number = len(heap)
print("frequencies:", {ch: n for n, _, ch in heap})
while len(heap) > 1:
    n1, _, left = heapq.heappop(heap)                   # the two lightest trees
    n2, _, right = heapq.heappop(heap)
    print(f"  join {left!r} ({n1}) and {right!r} ({n2}) -> {n1 + n2}")
    heapq.heappush(heap, (n1 + n2, number, (left, right)))
    number += 1

codes = {}
def walk(tree, code):
    if isinstance(tree, str):
        codes[tree] = code or "0"                       # a text with only one kind of letter
    else:
        walk(tree[0], code + "0")
        walk(tree[1], code + "1")
walk(heap[0][2], "")
print(codes)
bits = "".join(codes[ch] for ch in text)
print(bits, len(bits), "bits instead of", 8 * len(text))`,
    `- *a* occurs 6 times and gets the shortest code; the space and *d* occur once and get the longest ones.
- The running number in the middle of the tuples only prevents Python from comparing trees when two weights are equal.
- With n different letters there are n − 1 joins and a heap: O(n log n), plus O(length) for counting.
- With equal weights several trees are possible. The codes then differ, but the total number of bits is always the same.`,
    `- *a* 6 baar aata hai aur sabse chhota code paata hai; space aur *d* ek baar aate hain, sabse lambe codes.
- Tuples ke beech ka running number bas isliye hai ki do weights barabar hon to Python trees compare na kare.
- n alag letters mein n − 1 joins aur heap: O(n log n), ginne ke liye O(length) alag.
- Barabar weights par kai trees mumkin hain. Codes alag honge, par bits ki kul ginti hamesha same.`),
  p(`**Why is it the best?** (exchange again) In an optimal tree the two rarest letters can be placed at the **deepest** level next to each other: if another letter x sat there, exchange x with the rarer one; the frequent letter moves up, so the total doesn't get longer. Now treat these two brothers as **one** new letter with the sum of their frequencies. What remains is the same problem with one letter less.

**The total length without codes.** Each join lifts all letters below it one level deeper, so it costs its weight. Total bits = **sum of all join weights**. In the example 2 + 4 + 8 + 14 = 28.

Where is it used? ZIP, PNG, JPEG and MP3 all use Huffman codes as their last step.`,
    `**Ye best kyun hai?** (phir exchange) Optimal tree mein do sabse kam aane wale letters ko **sabse gehre** level par paas-paas rakh sakte hain: wahan koi aur letter x ho to use kam wale se badal do; baar-baar aane wala upar jaata hai, to kul lambai nahi badhti. Ab in do bhaiyon ko **ek** naya letter maano, frequency dono ka jod. Bacha wahi problem, ek letter kam.

**Codes ke bina kul lambai.** Har join apne neeche ke saare letters ko ek level gehra karta hai, to uska kharcha uska weight hai. Kul bits = **saare join weights ka jod**. Example mein 2 + 4 + 8 + 14 = 28.

Kahan kaam aata hai? ZIP, PNG, JPEG aur MP3 sab aakhri step mein Huffman codes lete hain.`),
  warn(`The receiver needs the tree (or the frequencies), too. For very short texts this extra cost is larger than the gain. A compressed file therefore always begins with a **header** that describes the codes.`,
    `Paane wale ko tree (ya frequencies) bhi chahiye. Bahut chhote texts mein ye extra kharcha fayde se bada hota hai. Isliye compressed file hamesha **header** se shuru hoti hai jo codes batata hai.`),

  quiz(
    mcq('Which code is prefix-free?', 'Kaunsa code prefix-free hai?', ['a=0, b=10, c=11', 'a=0, b=01, c=11', 'a=1, b=10, c=00', 'a=0, b=00, c=1'], 0, 'In the others one code is the beginning of another.', 'Baaki mein ek code doosre ki shuruaat hai.'),
    mcq('Text "hot pots on top": how often do o, t, p and the space occur?', 'Text "hot pots on top": o, t, p aur space kitni baar?', ['o 4, t 3, p 2, space 3', 'o 3, t 3, p 2, space 3', 'o 4, t 2, p 2, space 4', 'o 4, t 3, p 3, space 3'], 0, 'The first step is always the frequency table.', 'Pehla kadam hamesha frequency table.'),
    mcq('Frequencies a 5, b 2, c 1, d 1. Total number of bits with Huffman?', 'Frequencies a 5, b 2, c 1, d 1. Huffman se kul bits?', ['15', '18', '9', '16'], 0, 'Joins: 1 + 1 = 2, 2 + 2 = 4, 4 + 5 = 9; sum 15.', 'Joins: 1 + 1 = 2, 2 + 2 = 4, 4 + 5 = 9; jod 15.'),
    mcq('8 letters, all equally frequent. How long are the codes?', '8 letters, sab barabar baar. Codes kitne lambe?', [['all 3 bits', 'sab 3 bits'], ['1 to 7 bits', '1 se 7 bits'], ['all 8 bits', 'sab 8 bits']], 0, 'The tree is balanced: Huffman gains nothing over a fixed length.', 'Tree balanced hai: fixed length se kuch fayda nahi.'),
    mcq('Can a Huffman tree have a node with exactly one child?', 'Kya Huffman tree mein theek ek child wala node ho sakta hai?', [['No: every inner node comes from joining two trees', 'Nahi: har andar ka node do trees jodne se banta hai'], ['Yes, often', 'Haan, aksar'], ['Only at the root', 'Sirf root par']], 0, 'With one child one bit would be wasted.', 'Ek child ho to ek bit bekaar jaata.'),
  ),

  h('Practice', 'Practice'),
  fn({ en: '**Frequency table.** Return the list of `(letter, count)` sorted by count, ties by letter.', hi: '**Frequency table.** `(letter, count)` ki list count se sorted, barabari letter se, return karo.', sig: 'letter_table(text)', one: true,
    sol: c`from collections import Counter

def letter_table(text):
    return sorted(Counter(text).items(), key=lambda q: (q[1], q[0]))`, gen: 'rand_str(R, R.randint(0, 12), "abc d")', ex: ['letter_table("hot pots") == [(" ", 1), ("h", 1), ("p", 1), ("s", 1), ("o", 2), ("t", 2)]'] }),
  fn({ en: 'Return the number of bits of the Huffman-coded text **without** building codes (sum of the join weights). A text with a single kind of letter needs 1 bit per letter; empty text: 0.', hi: 'Codes banaye **bina** (join weights ka jod) Huffman-coded text ke bits ki ginti return karo. Ek hi tarah ke letter wale text ko har letter 1 bit; khaali text: 0.', sig: 'huffman_bits(text)', one: true,
    sol: c`import heapq
from collections import Counter

def huffman_bits(text):
    heap = list(Counter(text).values())
    heapq.heapify(heap)
    if len(heap) == 1:
        return heap[0]
    total = 0
    while len(heap) > 1:
        both = heapq.heappop(heap) + heapq.heappop(heap)
        total += both
        heapq.heappush(heap, both)
    return total`, ref: c`def huffman_bits(text):
    f = sorted(text.count(ch) for ch in set(text))
    if len(f) < 2:
        return sum(f)
    t = 0
    while len(f) > 1:
        a, b = f[0], f[1]
        t += a + b
        f = sorted(f[2:] + [a + b])
    return t`, gen: 'rand_str(R, R.randint(0, 15), "abcde")', ex: ['huffman_bits("banana bandana") == 28', 'huffman_bits("aaaa") == 4'] }),
  fn({ en: 'Return a dictionary letter → code of an **optimal prefix-free code** for the text (at least two different letters). Any optimal one is accepted.', hi: 'Text (kam se kam do alag letters) ke liye **optimal prefix-free code** ki dictionary letter → code return karo. Koi bhi optimal chalega.', sig: 'huffman_codes(text)', one: true, mode: 'lambda g, w, a: isinstance(g, dict) and set(g) == set(a[0]) and all(x and set(x) <= {"0", "1"} for x in g.values()) and not any(x != y and g[y].startswith(g[x]) for x in g for y in g) and len(set(g.values())) == len(g) and sum(len(g[ch]) for ch in a[0]) == sum(len(w[ch]) for ch in a[0])',
    sol: c`import heapq
from collections import Counter

def huffman_codes(text):
    heap = [(n, i, [ch]) for i, (ch, n) in enumerate(Counter(text).items())]
    heapq.heapify(heap)
    codes, number = dict.fromkeys(text, ""), len(heap)
    while len(heap) > 1:
        n1, _, left = heapq.heappop(heap)
        n2, _, right = heapq.heappop(heap)
        for ch in left:                       # all letters of the left tree get one more 0 in front
            codes[ch] = "0" + codes[ch]
        for ch in right:
            codes[ch] = "1" + codes[ch]
        heapq.heappush(heap, (n1 + n2, number, left + right))
        number += 1
    return codes`, gen: 'rand_str(R, R.randint(0, 14), "abcde") + "xy"', ex: ['sorted(map(len, huffman_codes("aaaaabbcd").values())) == [1, 2, 3, 3]'] }),
  fn({ en: '**Decode.** `codes` is a prefix-free dictionary letter → code. Turn the bit string back into the text (it is valid).', hi: '**Decode.** `codes` prefix-free dictionary letter → code hai. Bit string ko wapas text banao (sahi hai).', sig: 'decode_bits(bits, codes)',
    sol: c`def decode_bits(bits, codes):
    letter = {code: ch for ch, code in codes.items()}
    out, now = [], ""
    for b in bits:
        now += b
        if now in letter:                    # prefix-free: no longer code can begin like this
            out.append(letter[now])
            now = ""
    return "".join(out)`, gen: '(lambda t, cs: ("".join(cs[ch] for ch in t), cs))(rand_str(R, R.randint(0, 10), "abcd"), R.choice([{"a": "0", "b": "10", "c": "110", "d": "111"}, {"a": "00", "b": "01", "c": "10", "d": "11"}, {"a": "111", "b": "110", "c": "10", "d": "0"}]))', ex: ['decode_bits("0101100", {"a": "0", "b": "10", "c": "110"}) == "abca"'] }),
  fn({ en: '**Is this code uniquely readable at once?** Return True if no code is a prefix of another one (equal codes count as prefix). O(total length · log) by sorting.', hi: '**Kya ye code turant saaf padha ja sakta hai?** True return karo agar koi code doosre ka prefix nahi (barabar codes bhi prefix maane jaate hain). Sort karke O(kul length · log).', sig: 'is_prefix_free(codes)', one: true,
    sol: c`def is_prefix_free(codes):
    codes = sorted(codes)                     # a prefix stands directly before some word that begins with it
    return not any(b.startswith(a) for a, b in zip(codes, codes[1:]))`, ref: c`def is_prefix_free(codes):
    return not any(i != j and b.startswith(a) for i, a in enumerate(codes) for j, b in enumerate(codes))`, gen: '[rand_str(R, R.randint(1, 4), "01") for _ in range(R.randint(1, 5))]', ex: ['is_prefix_free(["0", "10", "11"]) == True', 'is_prefix_free(["0", "01"]) == False'] }),
  fn({ en: '**Compress and decompress.** Write `compress(text)` → a pair (header, bits) and `decompress(header, bits)`. The helper checks that decompressing gives the text back and that `bits` (a string of 0/1) has the optimal length. The header may be any Python value, but it must not contain the text itself. Also for texts with one kind of letter and for "".', hi: '**Compress aur decompress.** `compress(text)` → pair (header, bits) aur `decompress(header, bits)` likho. Helper jaanchta hai ki decompress karne par text wapas mile aur `bits` (0/1 ki string) ki length optimal ho. Header koi bhi Python value ho sakta hai, par usme text khud na ho. Ek hi tarah ke letter wale text aur "" ke liye bhi.', sig: 'run_compress(text)', one: true,
    starter: c`import heapq
from collections import Counter

def compress(text):
    pass


def decompress(header, bits):
    pass


# test helper: leave this part as it is
def run_compress(text):
    header, bits = compress(text)
    assert set(bits) <= {"0", "1"}, "bits must consist of 0 and 1"
    assert len(text) < 6 or text not in str(header), "the header contains the text itself"
    assert decompress(header, bits) == text, "decompress(compress(text)) is not the text"
    return len(bits)
`,
    sol: c`import heapq
from collections import Counter

def codes_from(counts):
    heap = [(n, i, [ch]) for i, (ch, n) in enumerate(sorted(counts.items()))]
    heapq.heapify(heap)
    codes, number = dict.fromkeys(counts, ""), len(heap)
    if len(heap) == 1:
        return {heap[0][2][0]: "0"}
    while len(heap) > 1:
        n1, _, left = heapq.heappop(heap)
        n2, _, right = heapq.heappop(heap)
        for ch in left:
            codes[ch] = "0" + codes[ch]
        for ch in right:
            codes[ch] = "1" + codes[ch]
        heapq.heappush(heap, (n1 + n2, number, left + right))
        number += 1
    return codes


def compress(text):
    counts = Counter(text)                     # the header: both sides can build the same tree from it
    codes = codes_from(counts)
    return dict(counts), "".join(codes[ch] for ch in text)


def decompress(header, bits):
    letter = {code: ch for ch, code in codes_from(header).items()}
    out, now = [], ""
    for b in bits:
        now += b
        if now in letter:
            out.append(letter[now])
            now = ""
    return "".join(out)


def run_compress(text):
    header, bits = compress(text)
    assert set(bits) <= {"0", "1"}, "bits must consist of 0 and 1"
    assert len(text) < 6 or text not in str(header), "the header contains the text itself"
    assert decompress(header, bits) == text, "decompress(compress(text)) is not the text"
    return len(bits)`, ref: c`def run_compress(text):
    f = sorted(text.count(ch) for ch in set(text))
    if len(f) < 2:
        return sum(f)
    t = 0
    while len(f) > 1:
        a, b = f[0], f[1]
        t += a + b
        f = sorted(f[2:] + [a + b])
    return t`, gen: 'rand_str(R, R.randint(0, 25), R.choice(["ab", "a", "abcdefg ", "aaab"]))', ex: ['run_compress("aaaaabbcd") == 15', 'run_compress("") == 0'] }),
  fn({ en: '**Three symbols instead of two.** A channel knows the signs 0, 1, 2. Return the smallest total number of signs for letters with these frequencies: always join the **three** lightest trees. First add letters with frequency 0 until (n − 1) is even; otherwise the last join isn\'t full. (n ≥ 2)', hi: '**Do ke bajaye teen signs.** Channel 0, 1, 2 jaanta hai. In frequencies wale letters ke liye signs ki sabse kam kul ginti return karo: hamesha **teen** sabse halke trees jodo. Pehle 0 frequency wale letters jodo jab tak (n − 1) even na ho; warna aakhri join poora nahi hota. (n ≥ 2)', sig: 'three_way_code(freq)', one: true,
    sol: c`import heapq

def three_way_code(freq):
    heap = freq[:] + [0] * ((len(freq) - 1) % 2)
    heapq.heapify(heap)
    total = 0
    while len(heap) > 1:
        s = sum(heapq.heappop(heap) for _ in range(3))
        total += s
        heapq.heappush(heap, s)
    return total`, ref: c`def three_way_code(freq):
    from itertools import product
    n, best = len(freq), 10 ** 9
    f = sorted(freq, reverse=True)
    for ls in product(range(1, n + 1), repeat=n):
        if list(ls) == sorted(ls) and sum(3 ** (n - x) for x in ls) <= 3 ** n:
            best = min(best, sum(a * b for a, b in zip(f, ls)))
    return best`, n: 25, gen: 'rand_list(R, R.randint(2, 5), 1, 9)', ex: ['three_way_code([5, 2, 1, 1]) == 11', 'three_way_code([4, 4]) == 8'] }),
  prog({ en: '**Text statistics.** Read one line of text (at least one character). Print the number of bits with 8 bits per character, the number of bits with Huffman codes (one kind of letter: 1 bit each), and the saving in percent with one decimal.', hi: '**Text statistics.** Text ki ek line padho (kam se kam ek character). Har character 8 bits ke hisaab se bits, Huffman codes se bits (ek hi tarah ka letter: 1 bit), aur bachat percent mein ek decimal ke saath print karo.',
    sol: c`import heapq
from collections import Counter

text = input()
heap = list(Counter(text).values())
heapq.heapify(heap)
bits = len(text) if len(heap) == 1 else 0
while len(heap) > 1:
    s = heapq.heappop(heap) + heapq.heappop(heap)
    bits += s
    heapq.heappush(heap, s)
plain = 8 * len(text)
print(plain)
print(bits)
print(f"{100 * (plain - bits) / plain:.1f}")`, inputs: ['banana bandana', 'zzzz'], gen: 'rand_str(R, R.randint(1, 20), "abcdef") ' }),
);
