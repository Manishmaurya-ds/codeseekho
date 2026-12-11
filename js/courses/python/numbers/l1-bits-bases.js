// Python › Numbers in depth › 1. Binary, octal, hex and bitwise operators. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'bits-and-bases',
  title: { en: 'Binary, hex and bitwise operators: &, |, ^, ~, <<, >>', hi: 'Binary, hex aur bitwise operators: &, |, ^, ~, <<, >>' },
  blocks: [
    { en: `Computers store every number as **bits** (0s and 1s). Most of the time you don't care, but some problems become easy, fast or even possible only when you work with the bits directly.

**Number bases.** We count in base 10 (digits 0–9). Computers use base 2 (**binary**, 0–1). Programmers also use base 16 (**hexadecimal**, 0–9 and a–f) because one hex digit = exactly 4 bits, and base 8 (**octal**) for Linux file permissions.

| Base | Literal in Python | Convert to text | Text back to int |
|---|---|---|---|
| 2 | \`0b1101\` | \`bin(13)\` → '0b1101', \`f"{13:b}"\` → '1101' | \`int("1101", 2)\` |
| 8 | \`0o755\` | \`oct(493)\` → '0o755', \`f"{493:o}"\` | \`int("755", 8)\` |
| 16 | \`0xff\` | \`hex(255)\` → '0xff', \`f"{255:x}"\`, \`f"{255:X}"\` | \`int("ff", 16)\` |

**Bitwise operators** work on each bit position separately:

| Operator | Name | Rule for each bit | 12 op 10 (1100 op 1010) |
|---|---|---|---|
| \`a & b\` | AND | 1 only if **both** are 1 | 1000 = 8 |
| \`a \\| b\` | OR | 1 if **either** is 1 | 1110 = 14 |
| \`a ^ b\` | XOR | 1 if they are **different** | 0110 = 6 |
| \`~a\` | NOT | flips every bit; in Python \`~a == -a - 1\` | \`~12\` = -13 |
| \`a << n\` | left shift | moves bits left, adds n zeros = a × 2ⁿ | \`12 << 2\` = 48 |
| \`a >> n\` | right shift | drops n bits from the right = a // 2ⁿ | \`12 >> 2\` = 3 |

They also have assignment forms: \`&=\`, \`|=\`, \`^=\`, \`<<=\`, \`>>=\`.

**Where bits are used in industry:** file permissions (\`chmod 755\`), network masks (255.255.255.0), colours (\`#FF8800\` = red, green, blue bytes), feature flags and settings packed into one integer, hashing and checksums, compression and encryption, graphics and game engines, embedded/IoT devices, database bitmap indexes, Bloom filters, and many **DSA interview problems** (subsets with bitmasks, single number, counting bits).`,
      hi: `Computer har number ko **bits** (0 aur 1) mein rakhta hai. Zyaadatar waqt isse farak nahi padta, par kuch problems tabhi aasaan, tez ya mumkin hote hain jab seedha bits ke saath kaam karo.

**Number bases.** Hum base 10 mein ginte hain (digits 0–9). Computer base 2 (**binary**, 0–1) use karte hain. Programmers base 16 (**hexadecimal**, 0–9 aur a–f) bhi use karte hain kyunki ek hex digit = bilkul 4 bits, aur Linux file permissions ke liye base 8 (**octal**).

| Base | Python mein literal | Text mein badlo | Text se wapas int |
|---|---|---|---|
| 2 | \`0b1101\` | \`bin(13)\` → '0b1101', \`f"{13:b}"\` → '1101' | \`int("1101", 2)\` |
| 8 | \`0o755\` | \`oct(493)\` → '0o755', \`f"{493:o}"\` | \`int("755", 8)\` |
| 16 | \`0xff\` | \`hex(255)\` → '0xff', \`f"{255:x}"\`, \`f"{255:X}"\` | \`int("ff", 16)\` |

**Bitwise operators** har bit position par alag se kaam karte hain:

| Operator | Naam | Har bit ka niyam | 12 op 10 (1100 op 1010) |
|---|---|---|---|
| \`a & b\` | AND | 1 sirf jab **dono** 1 | 1000 = 8 |
| \`a \\| b\` | OR | 1 agar **koi bhi** 1 | 1110 = 14 |
| \`a ^ b\` | XOR | 1 agar **alag** hon | 0110 = 6 |
| \`~a\` | NOT | har bit palat-ta hai; Python mein \`~a == -a - 1\` | \`~12\` = -13 |
| \`a << n\` | left shift | bits baayein, n zero jodta = a × 2ⁿ | \`12 << 2\` = 48 |
| \`a >> n\` | right shift | daayein se n bits hataata = a // 2ⁿ | \`12 >> 2\` = 3 |

Inke assignment roop bhi hain: \`&=\`, \`|=\`, \`^=\`, \`<<=\`, \`>>=\`.

**Industry mein bits kahan:** file permissions (\`chmod 755\`), network masks (255.255.255.0), rang (\`#FF8800\` = red, green, blue bytes), ek integer mein bhare feature flags aur settings, hashing aur checksums, compression aur encryption, graphics aur game engines, embedded/IoT devices, database bitmap indexes, Bloom filters, aur bahut se **DSA interview problems** (bitmask se subsets, single number, counting bits).` },

    { h: { en: 'Converting between bases', hi: 'Bases ke beech badalna' } },
    { title: { en: 'bin, oct, hex, int(text, base) and format specs', hi: 'bin, oct, hex, int(text, base) aur format specs' },
      code: c`n = 45
print(bin(n), oct(n), hex(n))
print(f"{n:b} {n:o} {n:x} {n:X}")
print(f"{n:08b}", f"{n:#010b}", format(n, "04x"))
print(int("101101", 2), int("55", 8), int("2d", 16), int("0x2d", 0))
print(0b101101 == 45 == 0o55 == 0x2d)
print(n.bit_length(), bin(n).count("1"), (255).bit_length())

# decimal to binary by hand: keep dividing by 2
digits = ""
m = n
while m > 0:
    digits = str(m % 2) + digits
    m //= 2
print(digits)` },
    { how: { en: `- **Line 2** the built-ins add a prefix → 0b101101 0o55 0x2d.
- **Line 3** format specs \`b o x X\` give the digits without a prefix → 101101 55 2d 2D.
- **Line 4** \`08b\` pads with zeros to 8 characters (one byte) → 00101101; \`#010b\` keeps the prefix in a width of 10 → 0b00101101; \`04x\` → 002d.
- **Line 5** \`int(text, base)\` parses any base from 2 to 36 → 45 45 45 45. Base 0 means "read the prefix".
- **Line 6** all four literals are the same number → True.
- **Line 7** \`bit_length()\` is how many bits are needed → 6; \`bin(n).count("1")\` counts the 1 bits → 4 (Python 3.10+ also has \`n.bit_count()\`); 255 needs 8 bits.
- **Lines 10–14** the school method: the remainders of repeated division by 2, read backwards → 101101.`,
      hi: `- **Line 2** built-ins prefix jodte hain → 0b101101 0o55 0x2d.
- **Line 3** format specs \`b o x X\` bina prefix ke digits dete hain → 101101 55 2d 2D.
- **Line 4** \`08b\` 8 characters (ek byte) tak zero bharta hai → 00101101; \`#010b\` 10 chaudai mein prefix rakhta hai → 0b00101101; \`04x\` → 002d.
- **Line 5** \`int(text, base)\` 2 se 36 tak koi bhi base padhta hai → 45 45 45 45. Base 0 matlab "prefix padho".
- **Line 6** chaaron literals ek hi number → True.
- **Line 7** \`bit_length()\` kitne bits chahiye → 6; \`bin(n).count("1")\` 1 wale bits ginta hai → 4 (Python 3.10+ mein \`n.bit_count()\` bhi); 255 ko 8 bits chahiye.
- **Line 10–14** school wala tareeka: 2 se baar-baar bhaag ke remainders, ulte padho → 101101.` } },

    { h: { en: 'The bitwise operators in action', hi: 'Bitwise operators kaam karte hue' } },
    { title: { en: 'AND, OR, XOR, NOT and shifts', hi: 'AND, OR, XOR, NOT aur shifts' },
      code: c`a, b = 12, 10
print(f"{a:04b} {b:04b}")
print(a & b, a | b, a ^ b, f"{a & b:04b} {a | b:04b} {a ^ b:04b}")
print(~a, ~0, ~-1)
print(a << 1, a << 3, a >> 1, a >> 3, -12 >> 1)

# common tricks
n = 40
print(n & 1 == 0)                 # even?
print(n & (n - 1) == 0, 64 & 63)  # power of two?
print(n & -n)                     # lowest set bit
x, y = 5, 9
x ^= y; y ^= x; x ^= y            # swap without a temp (just for fun)
print(x, y, 7 ^ 7, 7 ^ 0)` },
    { how: { en: `- **Line 3** 1100 & 1010 → 1000 (8); | → 1110 (14); ^ → 0110 (6).
- **Line 4** \`~a\` is \`-a - 1\` because Python integers behave like infinitely long **two's complement** numbers → -13 -1 0.
- **Line 5** shifting left multiplies by powers of 2 and right divides (rounding down, even for negatives) → 24 96 6 1 -6.
- **Line 9** the last bit of an even number is 0 → True. Faster than \`%\` in low-level languages; in Python both are fine.
- **Line 10** a power of two has exactly one 1 bit, and \`n - 1\` flips it and everything after it, so \`n & (n-1)\` is 0 only for powers of two → False (40 = 101000) and 64 & 63 → 0.
- **Line 11** \`n & -n\` keeps only the lowest 1 bit → 8. (Used in Fenwick trees.)
- **Lines 13–14** XOR facts: \`x ^ x == 0\`, \`x ^ 0 == x\`, and XOR is its own inverse, so three XORs swap → 9 5 0 7. In Python just write \`x, y = y, x\`.`,
      hi: `- **Line 3** 1100 & 1010 → 1000 (8); | → 1110 (14); ^ → 0110 (6).
- **Line 4** \`~a\` = \`-a - 1\` kyunki Python integers anant lambe **two's complement** numbers jaise behave karte hain → -13 -1 0.
- **Line 5** left shift 2 ki ghaaton se guna aur right bhaag (neeche round, negatives mein bhi) → 24 96 6 1 -6.
- **Line 9** even number ka aakhri bit 0 → True. Low-level bhashaon mein \`%\` se tez; Python mein dono theek.
- **Line 10** power of two mein bilkul ek 1 bit hota hai, aur \`n - 1\` use aur uske baad sab palat deta hai, isliye \`n & (n-1)\` sirf power of two ke liye 0 → False (40 = 101000) aur 64 & 63 → 0.
- **Line 11** \`n & -n\` sirf sabse neeche wala 1 bit rakhta hai → 8. (Fenwick trees mein use.)
- **Line 13–14** XOR tathya: \`x ^ x == 0\`, \`x ^ 0 == x\`, aur XOR apna ulta khud hai, isliye teen XOR swap karte hain → 9 5 0 7. Python mein bas \`x, y = y, x\` likho.` } },
    { warn: { en: `**\`&\`/\`|\` are not \`and\`/\`or\`.** \`and\`/\`or\` work on truth values and short-circuit; \`&\`/\`|\` work on bits and always evaluate both sides.
**Precedence:** in Python, \`&\`, \`^\`, \`|\` bind **tighter than comparisons** (so \`n & 1 == 0\` means \`(n & 1) == 0\`, unlike C or Java) but **looser than \`+\`, \`-\` and shifts** (\`x & 1 + 1\` is \`x & 2\`). This is why pandas filters need brackets: \`df.a > 1 & df.b < 5\` becomes \`df.a > (1 & df.b) < 5\`; write \`(df.a > 1) & (df.b < 5)\`. When in doubt, add brackets.`,
      hi: `**\`&\`/\`|\`, \`and\`/\`or\` nahi hain.** \`and\`/\`or\` truth values par chalte aur short-circuit karte hain; \`&\`/\`|\` bits par chalte aur hamesha dono taraf chalate hain.
**Precedence:** Python mein \`&\`, \`^\`, \`|\` **comparisons se pehle** judte hain (isliye \`n & 1 == 0\` matlab \`(n & 1) == 0\`, C ya Java se alag) par **\`+\`, \`-\` aur shifts ke baad** (\`x & 1 + 1\` = \`x & 2\`). Isiliye pandas filters ko brackets chahiye: \`df.a > 1 & df.b < 5\` ban jaata hai \`df.a > (1 & df.b) < 5\`; likho \`(df.a > 1) & (df.b < 5)\`. Shak ho to brackets lagao.` } },

    { h: { en: 'Flags: many on/off settings in one number', hi: 'Flags: ek number mein kai on/off settings' } },
    { title: { en: 'Linux-style permissions with bit flags', hi: 'Bit flags se Linux jaisi permissions' },
      code: c`READ, WRITE, EXECUTE = 4, 2, 1      # 100, 010, 001

perm = READ | WRITE                 # turn bits on
print(perm, f"{perm:03b}")
print(bool(perm & WRITE), bool(perm & EXECUTE))   # test bits
perm |= EXECUTE                     # add one
perm &= ~WRITE                      # remove one
perm ^= READ                        # toggle one
print(perm, f"{perm:03b}")

def rwx(p):
    return "".join(ch if p & bit else "-" for ch, bit in zip("rwx", (READ, WRITE, EXECUTE)))

mode = 0o754                        # owner, group, others
print(rwx(mode >> 6), rwx((mode >> 3) & 0b111), rwx(mode & 0b111))

from enum import IntFlag
class Perm(IntFlag):
    R = 4
    W = 2
    X = 1
p = Perm.R | Perm.X
print(Perm.W in p, Perm.X in p, int(p))` },
    { how: { en: `- **Line 1** each permission is one bit, so any combination fits in 3 bits.
- **Line 3** \`|\` switches bits on → 6 110.
- **Line 5** \`&\` with a flag tests it → True False.
- **Lines 6–8** the four everyday bit operations: **set** \`|=\`, **clear** \`&= ~flag\`, **toggle** \`^=\`, **test** \`&\`. After them → 1 001 (only execute).
- **Lines 11–12** turns 3 bits into the "rwx" text you see in \`ls -l\`.
- **Line 14** \`chmod 754\` in octal: each octal digit is 3 bits. Shifting and masking with \`0b111\` pulls out each group → rwx r-x r--.
- **Lines 17–23** the standard library's \`enum.IntFlag\` gives readable flag names with the same bit maths → False True 5. \`re.IGNORECASE | re.MULTILINE\` is exactly this.`,
      hi: `- **Line 1** har permission ek bit, isliye koi bhi combination 3 bits mein aata hai.
- **Line 3** \`|\` bits on karta hai → 6 110.
- **Line 5** flag ke saath \`&\` test karta hai → True False.
- **Line 6–8** roz ke chaar bit kaam: **set** \`|=\`, **clear** \`&= ~flag\`, **toggle** \`^=\`, **test** \`&\`. Inke baad → 1 001 (sirf execute).
- **Line 11–12** 3 bits ko \`ls -l\` mein dikhne wale "rwx" text mein badalta hai.
- **Line 14** octal mein \`chmod 754\`: har octal digit 3 bits. Shift aur \`0b111\` mask se har group nikalta hai → rwx r-x r--.
- **Line 17–23** standard library ka \`enum.IntFlag\` wahi bit maths padhne laayak naamon ke saath deta hai → False True 5. \`re.IGNORECASE | re.MULTILINE\` bilkul yahi hai.` } },

    { h: { en: 'Bitmasks in DSA: all subsets', hi: 'DSA mein bitmasks: saare subsets' } },
    { title: { en: 'Every subset of a list using the bits of 0 … 2ⁿ − 1', hi: '0 … 2ⁿ − 1 ke bits se list ke saare subsets' },
      code: c`items = ["a", "b", "c"]
n = len(items)
subsets = []
for mask in range(1 << n):                      # 0 .. 7
    subset = [items[i] for i in range(n) if mask >> i & 1]
    subsets.append(subset)
    print(f"{mask:03b}", subset)
print(len(subsets))

# LeetCode 136: every number appears twice except one
nums = [4, 1, 2, 1, 2]
single = 0
for x in nums:
    single ^= x
print(single)` },
    { how: { en: `- **Line 4** \`1 << n\` = 2ⁿ = 8 masks. Each mask is a yes/no answer for every item.
- **Line 5** \`mask >> i & 1\` reads bit i (shift binds tighter than \`&\`): if it's 1, item i is in the subset.
- Output → 000 [] / 001 ['a'] / 010 ['b'] / 011 ['a', 'b'] / 100 ['c'] / 101 ['a', 'c'] / 110 ['b', 'c'] / 111 ['a', 'b', 'c'], then 8. This is [LeetCode 78 Subsets](https://leetcode.com/problems/subsets/) and the basis of "bitmask DP".
- **Lines 11–15** [LeetCode 136 Single Number](https://leetcode.com/problems/single-number/): pairs cancel because \`x ^ x == 0\` and order doesn't matter → 4, in O(n) time and O(1) memory.`,
      hi: `- **Line 4** \`1 << n\` = 2ⁿ = 8 masks. Har mask har item ke liye haan/na jawab hai.
- **Line 5** \`mask >> i & 1\` bit i padhta hai (shift \`&\` se pehle hota hai): 1 hai to item i subset mein.
- Output → 000 [] / 001 ['a'] / 010 ['b'] / 011 ['a', 'b'] / 100 ['c'] / 101 ['a', 'c'] / 110 ['b', 'c'] / 111 ['a', 'b', 'c'], phir 8. Ye [LeetCode 78 Subsets](https://leetcode.com/problems/subsets/) hai aur "bitmask DP" ki neev.
- **Line 11–15** [LeetCode 136 Single Number](https://leetcode.com/problems/single-number/): jode cancel hote hain kyunki \`x ^ x == 0\` aur kram se farak nahi → 4, O(n) samay aur O(1) memory mein.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(6 & 3, 6 | 3, 6 ^ 3)', answer: '2 7 5', out: true, why: { en: '110 & 011 = 010; | = 111; ^ = 101.', hi: '110 & 011 = 010; | = 111; ^ = 101.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(5 << 2, 50 >> 3, ~5)', answer: '20 6 -6', out: true, why: { en: '5×4, 50//8, -5-1.', hi: '5×4, 50//8, -5-1.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(int("ff", 16), f"{10:b}", hex(16))', answer: '255 1010 0x10', out: true, why: { en: 'Base conversions.', hi: 'Base conversions.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(6 & 1 == 0, 5 & 1 + 1)', answer: 'True 0', out: true, why: { en: '(6 & 1) == 0 is True; 5 & (1 + 1) = 5 & 2 = 0.', hi: '(6 & 1) == 0 True hai; 5 & (1 + 1) = 5 & 2 = 0.' } },
      { q: { en: 'Which expression is 0 exactly when n (> 0) is a power of two?', hi: 'Kaunsa expression tabhi 0 hai jab n (> 0) power of two ho?' }, options: ['n & (n - 1)', 'n | (n - 1)', 'n ^ n'], answer: 0, why: { en: 'A power of two has one set bit.', hi: 'Power of two mein ek hi set bit hota hai.' } },
      { q: { en: 'Which operation clears the WRITE flag in `perm`?', hi: '`perm` mein WRITE flag kaun hataata hai?' }, options: ['perm &= ~WRITE', 'perm |= WRITE', 'perm ^= ~WRITE'], answer: 0, why: { en: 'AND with everything except that bit.', hi: 'Us bit ko chhod sab ke saath AND.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `to_binary(n)` that converts a non-negative int to its binary string **without** `bin`, `format` or f-string specs (repeated division by 2). `to_binary(0)` is "0".', hi: '`to_binary(n)` likho jo non-negative int ko binary string mein **bina** `bin`, `format` ya f-string specs ke badle (2 se baar-baar bhaag). `to_binary(0)` "0" hai.' }, starter: 'def to_binary(n):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "bin(" not in src and "format(" not in src and ":b}" not in src
assert [to_binary(x) for x in [0, 1, 2, 5, 45, 255]] == ["0", "1", "10", "101", "101101", "11111111"]`, solution: 'def to_binary(n):\n    if n == 0:\n        return "0"\n    digits = ""\n    while n > 0:\n        digits = str(n % 2) + digits\n        n //= 2\n    return digits' } },
    { exercise: { task: { en: 'Write `from_base(text, base)` that converts a string of digits (0–9 then a–z, any case) in the given base to an int **without** using `int(text, base)` (you may use `int()` on a single digit character or a lookup string).', hi: '`from_base(text, base)` likho jo diye base mein digits ki string (0–9 phir a–z, koi bhi case) ko **bina** `int(text, base)` ke int mein badle (ek digit character par `int()` ya lookup string use kar sakte ho).' }, starter: 'DIGITS = "0123456789abcdefghijklmnopqrstuvwxyz"\n\ndef from_base(text, base):\n    pass\n',
      test: c`import linecache
assert ", base)" not in "".join(l for l in linecache.getlines("main.py") if "def " not in l)
assert from_base("101101", 2) == 45 and from_base("FF", 16) == 255 and from_base("755", 8) == 493 and from_base("z", 36) == 35 and from_base("0", 2) == 0`, solution: 'DIGITS = "0123456789abcdefghijklmnopqrstuvwxyz"\n\ndef from_base(text, base):\n    value = 0\n    for ch in text.lower():\n        value = value * base + DIGITS.index(ch)\n    return value' } },
    { exercise: { task: { en: 'Write `to_base(n, base)` converting a non-negative int to a string in any base 2–36 (digits 0–9a–z).', hi: '`to_base(n, base)` likho jo non-negative int ko 2–36 ke kisi bhi base mein string banaye (digits 0–9a–z).' }, starter: 'DIGITS = "0123456789abcdefghijklmnopqrstuvwxyz"\n\ndef to_base(n, base):\n    pass\n',
      test: c`assert to_base(255, 16) == "ff" and to_base(493, 8) == "755" and to_base(45, 2) == "101101" and to_base(35, 36) == "z" and to_base(0, 7) == "0" and to_base(100, 3) == "10201"`, solution: 'DIGITS = "0123456789abcdefghijklmnopqrstuvwxyz"\n\ndef to_base(n, base):\n    if n == 0:\n        return "0"\n    out = ""\n    while n:\n        n, r = divmod(n, base)\n        out = DIGITS[r] + out\n    return out' } },
    { exercise: { task: { en: 'Colours: write `hex_to_rgb(code)` ("#FF8800" → (255, 136, 0)) and `rgb_to_hex(r, g, b)` ((255, 136, 0) → "#FF8800", upper case, 2 digits each).', hi: 'Rang: `hex_to_rgb(code)` ("#FF8800" → (255, 136, 0)) aur `rgb_to_hex(r, g, b)` ((255, 136, 0) → "#FF8800", upper case, har ek 2 digits) likho.' }, starter: 'def hex_to_rgb(code):\n    pass\n\ndef rgb_to_hex(r, g, b):\n    pass\n',
      test: c`assert hex_to_rgb("#FF8800") == (255, 136, 0) and hex_to_rgb("#0a0b0c") == (10, 11, 12)
assert rgb_to_hex(255, 136, 0) == "#FF8800" and rgb_to_hex(0, 5, 15) == "#00050F"`, solution: 'def hex_to_rgb(code):\n    value = int(code[1:], 16)\n    return (value >> 16) & 0xFF, (value >> 8) & 0xFF, value & 0xFF\n\ndef rgb_to_hex(r, g, b):\n    return f"#{r:02X}{g:02X}{b:02X}"' } },
    { exercise: { task: { en: 'Count the 1 bits: write `count_ones(n)` for a non-negative int using a loop with `n & 1` and `n >>= 1` (no `bin`, no `bit_count`). ([LeetCode 191](https://leetcode.com/problems/number-of-1-bits/))', hi: '1 bits gino: non-negative int ke liye `n & 1` aur `n >>= 1` wale loop se `count_ones(n)` likho (`bin` aur `bit_count` nahi). ([LeetCode 191](https://leetcode.com/problems/number-of-1-bits/))' }, starter: 'def count_ones(n):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "bin(" not in src and "bit_count" not in src and ">>" in src
assert [count_ones(x) for x in [0, 1, 11, 128, 255, 2**40 - 1]] == [0, 1, 3, 1, 8, 40]`, solution: 'def count_ones(n):\n    count = 0\n    while n:\n        count += n & 1\n        n >>= 1\n    return count' } },
    { exercise: { task: { en: 'Write `is_power_of_two(n)` in one line with the `n & (n - 1)` trick (n ≤ 0 → False). ([LeetCode 231](https://leetcode.com/problems/power-of-two/))', hi: '`n & (n - 1)` trick se ek line mein `is_power_of_two(n)` likho (n ≤ 0 → False). ([LeetCode 231](https://leetcode.com/problems/power-of-two/))' }, starter: 'def is_power_of_two(n):\n    pass\n',
      test: c`import linecache
assert "&" in "".join(linecache.getlines("main.py"))
assert [is_power_of_two(x) for x in [1, 2, 16, 1024, 0, -8, 6, 12]] == [True, True, True, True, False, False, False, False]`, solution: 'def is_power_of_two(n):\n    return n > 0 and n & (n - 1) == 0' } },
    { exercise: { task: { en: 'Write the four bit helpers: `set_bit(n, i)`, `clear_bit(n, i)`, `toggle_bit(n, i)` and `get_bit(n, i)` (returns 0 or 1), where i = 0 is the lowest bit.', hi: 'Chaar bit helpers likho: `set_bit(n, i)`, `clear_bit(n, i)`, `toggle_bit(n, i)` aur `get_bit(n, i)` (0 ya 1 lautaye), jahan i = 0 sabse neeche wala bit.' }, starter: 'def set_bit(n, i):\n    pass\n\ndef clear_bit(n, i):\n    pass\n\ndef toggle_bit(n, i):\n    pass\n\ndef get_bit(n, i):\n    pass\n',
      test: c`assert set_bit(0b1000, 1) == 0b1010 and set_bit(5, 0) == 5 and clear_bit(0b1111, 2) == 0b1011 and clear_bit(8, 0) == 8
assert toggle_bit(0b1010, 0) == 0b1011 and toggle_bit(0b1010, 1) == 0b1000 and get_bit(0b1010, 1) == 1 and get_bit(0b1010, 2) == 0`, solution: 'def set_bit(n, i):\n    return n | (1 << i)\n\ndef clear_bit(n, i):\n    return n & ~(1 << i)\n\ndef toggle_bit(n, i):\n    return n ^ (1 << i)\n\ndef get_bit(n, i):\n    return (n >> i) & 1' } },
    { exercise: { task: { en: 'Find the number that appears once when every other number appears twice, in O(1) extra memory using XOR. ([LeetCode 136](https://leetcode.com/problems/single-number/))', hi: 'Jab baaki har number do baar aaye, ek baar aane wala number XOR se O(1) extra memory mein dhoondho. ([LeetCode 136](https://leetcode.com/problems/single-number/))' }, starter: 'def single_number(nums):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "^" in src and "Counter" not in src and "count(" not in src
assert single_number([4, 1, 2, 1, 2]) == 4 and single_number([7]) == 7 and single_number([-3, 5, 5]) == -3`, solution: 'def single_number(nums):\n    result = 0\n    for x in nums:\n        result ^= x\n    return result' } },
    { exercise: { task: { en: 'A list holds n distinct numbers from 0..n with one missing. Find it using XOR (XOR all indices 0..n and all values). ([LeetCode 268](https://leetcode.com/problems/missing-number/))', hi: 'List mein 0..n ke n alag numbers hain, ek gayab. XOR se dhoondho (saare indices 0..n aur saari values ka XOR). ([LeetCode 268](https://leetcode.com/problems/missing-number/))' }, starter: 'def missing_number(nums):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "^" in src and "sum(" not in src
assert missing_number([3, 0, 1]) == 2 and missing_number([0, 1]) == 2 and missing_number([9, 6, 4, 2, 3, 5, 7, 0, 1]) == 8 and missing_number([1]) == 0`, solution: 'def missing_number(nums):\n    result = len(nums)\n    for i, x in enumerate(nums):\n        result ^= i ^ x\n    return result' } },
    { exercise: { task: { en: 'Hamming distance: the number of bit positions where two ints differ (XOR them, then count the 1s). ([LeetCode 461](https://leetcode.com/problems/hamming-distance/))', hi: 'Hamming distance: do ints jin bit positions par alag hain unki ginti (XOR karo, phir 1 gino). ([LeetCode 461](https://leetcode.com/problems/hamming-distance/))' }, starter: 'def hamming(x, y):\n    pass\n',
      test: c`assert hamming(1, 4) == 2 and hamming(3, 1) == 1 and hamming(255, 0) == 8 and hamming(7, 7) == 0`, solution: 'def hamming(x, y):\n    return bin(x ^ y).count("1")' } },
    { exercise: { task: { en: 'Counting bits: return a list where item i is the number of 1 bits in i, for i = 0..n, in O(n) using `ans[i] = ans[i >> 1] + (i & 1)`. ([LeetCode 338](https://leetcode.com/problems/counting-bits/))', hi: 'Counting bits: list lautao jisme item i, i ke 1 bits ki ginti ho, i = 0..n, O(n) mein `ans[i] = ans[i >> 1] + (i & 1)` se. ([LeetCode 338](https://leetcode.com/problems/counting-bits/))' }, starter: 'def count_bits(n):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "bin(" not in src and ">>" in src
assert count_bits(5) == [0, 1, 1, 2, 1, 2] and count_bits(0) == [0] and count_bits(16)[-1] == 1 and sum(count_bits(15)) == 32`, solution: 'def count_bits(n):\n    ans = [0] * (n + 1)\n    for i in range(1, n + 1):\n        ans[i] = ans[i >> 1] + (i & 1)\n    return ans' } },
    { exercise: { task: { en: 'Reverse the bits of a 32-bit unsigned integer (bit 0 becomes bit 31 and so on). ([LeetCode 190](https://leetcode.com/problems/reverse-bits/))', hi: '32-bit unsigned integer ke bits ulte karo (bit 0 bit 31 banta hai, wagairah). ([LeetCode 190](https://leetcode.com/problems/reverse-bits/))' }, starter: 'def reverse_bits(n):\n    pass\n',
      test: c`assert reverse_bits(0b00000010100101000001111010011100) == 964176192 and reverse_bits(1) == 2**31 and reverse_bits(0) == 0 and reverse_bits(2**32 - 1) == 2**32 - 1`, solution: 'def reverse_bits(n):\n    result = 0\n    for _ in range(32):\n        result = (result << 1) | (n & 1)\n        n >>= 1\n    return result' } },
    { exercise: { task: { en: 'Write `subsets(items)` returning every subset (as lists, in mask order 0 … 2ⁿ − 1, items in their original order) using a bitmask loop. ([LeetCode 78](https://leetcode.com/problems/subsets/))', hi: 'Bitmask loop se `subsets(items)` likho jo har subset (lists, mask kram 0 … 2ⁿ − 1 mein, items asli kram mein) lautaye. ([LeetCode 78](https://leetcode.com/problems/subsets/))' }, starter: 'def subsets(items):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "<<" in src and "itertools" not in src
assert subsets([1, 2, 3]) == [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]] and subsets([]) == [[]] and len(subsets(list(range(10)))) == 1024`, solution: 'def subsets(items):\n    n = len(items)\n    return [[items[i] for i in range(n) if mask >> i & 1] for mask in range(1 << n)]' } },
    { exercise: { task: { en: 'Permissions: write `parse_mode(text)` turning an "rwxr-xr--" string (9 characters) into its octal number as an int (0o754 = 492), and `mode_text(mode)` doing the reverse.', hi: 'Permissions: `parse_mode(text)` likho jo "rwxr-xr--" string (9 characters) ko uske octal number int (0o754 = 492) mein badle, aur `mode_text(mode)` jo ulta kare.' }, starter: 'def parse_mode(text):\n    pass\n\ndef mode_text(mode):\n    pass\n',
      test: c`assert parse_mode("rwxr-xr--") == 0o754 and parse_mode("rw-r--r--") == 0o644 and parse_mode("---------") == 0
assert mode_text(0o754) == "rwxr-xr--" and mode_text(0o777) == "rwxrwxrwx" and mode_text(0o600) == "rw-------"`, solution: 'def parse_mode(text):\n    mode = 0\n    for ch in text:\n        mode = (mode << 1) | (ch != "-")\n    return mode\n\ndef mode_text(mode):\n    return "".join(ch if mode >> (8 - i) & 1 else "-" for i, ch in enumerate("rwxrwxrwx"))' } },
    { exercise: { task: { en: 'Networking: write `ip_to_int(ip)` ("192.168.1.10" → 3232235786), `int_to_ip(n)`, and `same_network(ip1, ip2, prefix)` that is True when both addresses share the first `prefix` bits (mask = the top `prefix` bits of 32 set to 1).', hi: 'Networking: `ip_to_int(ip)` ("192.168.1.10" → 3232235786), `int_to_ip(n)`, aur `same_network(ip1, ip2, prefix)` likho jo True ho jab dono addresses ke pehle `prefix` bits same hon (mask = 32 mein se upar ke `prefix` bits 1).' }, starter: 'def ip_to_int(ip):\n    pass\n\ndef int_to_ip(n):\n    pass\n\ndef same_network(ip1, ip2, prefix):\n    pass\n',
      test: c`assert ip_to_int("192.168.1.10") == 3232235786 and ip_to_int("0.0.0.1") == 1 and int_to_ip(3232235786) == "192.168.1.10" and int_to_ip(4294967295) == "255.255.255.255"
assert same_network("192.168.1.10", "192.168.1.200", 24) and not same_network("192.168.1.10", "192.168.2.10", 24) and same_network("10.1.2.3", "10.200.0.1", 8)`, solution: 'def ip_to_int(ip):\n    n = 0\n    for part in ip.split("."):\n        n = (n << 8) | int(part)\n    return n\n\ndef int_to_ip(n):\n    return ".".join(str((n >> shift) & 255) for shift in (24, 16, 8, 0))\n\ndef same_network(ip1, ip2, prefix):\n    mask = ((1 << prefix) - 1) << (32 - prefix)\n    return ip_to_int(ip1) & mask == ip_to_int(ip2) & mask' } },
    { exercise: { task: { en: 'Add two non-negative integers **without** `+` or `-`: repeat `carry = (a & b) << 1`, `a = a ^ b`, `b = carry` until b is 0. ([LeetCode 371](https://leetcode.com/problems/sum-of-two-integers/), non-negative version)', hi: 'Do non-negative integers **bina** `+` ya `-` ke jodo: `carry = (a & b) << 1`, `a = a ^ b`, `b = carry` dohraao jab tak b 0 na ho. ([LeetCode 371](https://leetcode.com/problems/sum-of-two-integers/), non-negative version)' }, starter: 'def add(a, b):\n    pass\n',
      test: c`import linecache
src = "".join(l for l in linecache.getlines("main.py") if not l.lstrip().startswith("#"))
assert "+" not in src and "-" not in src and "sum(" not in src
assert add(2, 3) == 5 and add(0, 0) == 0 and add(1234, 8766) == 10000 and add(2**40, 1) == 2**40 + 1`, solution: 'def add(a, b):\n    while b:\n        carry = (a & b) << 1\n        a = a ^ b\n        b = carry\n    return a' } },
  ],
};
