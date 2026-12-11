// Python › Working with text › 10. Characters, Unicode, encode/decode, translate. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'string-unicode',
  title: { en: 'Characters and Unicode: ord, chr, encode, decode, translate', hi: 'Characters aur Unicode: ord, chr, encode, decode, translate' },
  blocks: [
    { en: `Computers only store numbers. Every character, "A", "अ", "₹", "😀", has a **code point**: a number given to it by the **Unicode** standard, which covers almost every script on Earth. Python strings are sequences of these code points, which is why Hindi and emoji work out of the box.

- \`ord(ch)\` → the code of one character: \`ord("A")\` = 65.
- \`chr(n)\` → the character with that code: \`chr(65)\` = "A".
- \`s.encode()\` → turns text into **bytes** (UTF-8 by default) for saving to files or sending over the internet; \`b.decode()\` turns bytes back into text.
- \`str.maketrans\` + \`s.translate\` → replace or delete many characters in **one pass**.

**Where they're used:** ciphers and password hashing, checking character ranges ("is this a capital letter?"), file and network I/O, fixing garbled text ("mojibake") in data, and building vocabularies for NLP models (which turn characters or words into numbers).`,
      hi: `Computer sirf numbers rakhta hai. Har character, "A", "अ", "₹", "😀", ka ek **code point** hota hai: **Unicode** standard dwara diya gaya number, jo duniya ki lagbhag har lipi ko cover karta hai. Python strings inhi code points ka sequence hain, isliye Hindi aur emoji bina kuch kiye chalte hain.

- \`ord(ch)\` → ek character ka code: \`ord("A")\` = 65.
- \`chr(n)\` → us code wala character: \`chr(65)\` = "A".
- \`s.encode()\` → text ko **bytes** mein badalta hai (default UTF-8) files mein save karne ya internet par bhejne ke liye; \`b.decode()\` bytes ko wapas text banata hai.
- \`str.maketrans\` + \`s.translate\` → kai characters ko **ek hi baar** mein badalna ya mitana.

**Kahan use hote hain:** ciphers aur password hashing, character range check ("kya ye capital letter hai?"), file aur network I/O, data mein bigda text ("mojibake") theek karna, aur NLP models ke liye vocabulary banana (jo characters ya shabdon ko numbers mein badalte hain).` },

    { h: { en: 'ord() and chr()', hi: 'ord() aur chr()' } },
    { en: `Useful facts about the codes:
- "A"–"Z" are 65–90, "a"–"z" are 97–122: a small letter is always **32 more** than its capital.
- "0"–"9" are 48–57, so \`ord(d) - ord("0")\` turns a digit character into its value.
- Hindi (Devanagari) lives at 2304–2431: "अ" is 2309. "₹" is 8377.
- \`ord\` needs **exactly one** character; \`ord("AB")\` is a TypeError.

Because letters are consecutive numbers, you can do maths on them: the position of a letter in the alphabet is \`ord(ch) - ord("a")\`, and \`chr(ord(ch) + 1)\` is the next letter.`,
      hi: `Codes ke baare mein kaam ki baatein:
- "A"–"Z" 65–90 hain, "a"–"z" 97–122: small letter hamesha apne capital se **32 zyada** hota hai.
- "0"–"9" 48–57 hain, isliye \`ord(d) - ord("0")\` digit character ko uski value mein badalta hai.
- Hindi (Devanagari) 2304–2431 par hai: "अ" 2309 hai. "₹" 8377 hai.
- \`ord\` ko **bilkul ek** character chahiye; \`ord("AB")\` TypeError hai.

Kyunki letters lagaatar numbers hain, unpar maths kar sakte ho: alphabet mein letter ki position \`ord(ch) - ord("a")\` hai, aur \`chr(ord(ch) + 1)\` agla letter.` },
    { title: { en: 'Characters as numbers', hi: 'Characters numbers ki tarah' },
      code: c`print(ord("A"), ord("Z"), ord("a"), ord("z"))
print(ord("0"), ord("9"), ord("अ"), ord("₹"))
print(chr(65), chr(97), chr(2309), chr(128512))

ch = "d"
print("Position:", ord(ch) - ord("a") + 1)
print("Next:", chr(ord(ch) + 1))
print("Capital:", chr(ord(ch) - 32))
print("Digit value:", ord("7") - ord("0"))` },
    { how: { en: `- **Line 1** 65 90 97 122. **Line 2** 48 57 2309 8377.
- **Line 3** back from numbers: A a अ 😀.
- **Line 6** "d" is the 4th letter: 100 − 97 + 1 = 4.
- **Line 7** next letter → e. **Line 8** subtract 32 → D (this is what \`upper()\` does for English letters).
- **Line 9** "7" as a character → the number 7, without \`int()\`.`,
      hi: `- **Line 1** 65 90 97 122. **Line 2** 48 57 2309 8377.
- **Line 3** numbers se wapas: A a अ 😀.
- **Line 6** "d" 4tha letter: 100 − 97 + 1 = 4.
- **Line 7** agla letter → e. **Line 8** 32 ghatao → D (English letters ke liye \`upper()\` yahi karta hai).
- **Line 9** character "7" → number 7, bina \`int()\`.` } },

    { h: { en: 'Character ranges and comparisons', hi: 'Character ranges aur comparisons' } },
    { en: `String comparison uses these codes, character by character. So you can test ranges directly: \`"a" <= ch <= "z"\` is True for small English letters, \`"0" <= ch <= "9"\` for digits. This explains earlier surprises: "Z" (90) < "a" (97), and "10" < "9" because "1" (49) < "9" (57).`,
      hi: `String comparison inhi codes ka use karta hai, character-by-character. Isliye ranges seedhe test kar sakte ho: small English letters ke liye \`"a" <= ch <= "z"\` True, digits ke liye \`"0" <= ch <= "9"\`. Isse pehle ke surprises samajh aate hain: "Z" (90) < "a" (97), aur "10" < "9" kyunki "1" (49) < "9" (57).` },
    { title: { en: 'Range checks with codes', hi: 'Codes se range check' },
      code: c`ch = "G"
print("A" <= ch <= "Z", "a" <= ch <= "z", "0" <= ch <= "9")
print("Z" < "a", ord("Z"), ord("a"))
print("apple" < "apricot", ord("p"), ord("r"))` },
    { how: { en: `- **Line 2** "G" is a capital: True False False.
- **Line 3** True, because 90 < 97.
- **Line 4** the first difference is the 3rd letter: "p" (112) < "r" (114) → True.`,
      hi: `- **Line 2** "G" capital hai: True False False.
- **Line 3** True, kyunki 90 < 97.
- **Line 4** pehla farak teesre letter par: "p" (112) < "r" (114) → True.` } },

    { h: { en: 'A tiny cipher with ord and chr', hi: 'ord aur chr se chhota cipher' } },
    { en: `The **Caesar cipher** shifts every letter by a fixed number: with shift 3, "a" → "d", "x" → "a" (wrapping around). For one letter the formula is:

\`chr((ord(ch) - ord("a") + shift) % 26 + ord("a"))\`

Read it inside out: turn the letter into 0–25, add the shift, wrap with \`% 26\`, turn it back into a letter. With loops (next section) you'll apply it to a whole message. The same idea of "turn characters into numbers, do maths, turn them back" is the heart of every encryption method and of how language models read text.`,
      hi: `**Caesar cipher** har letter ko ek tay number se khiskaata hai: shift 3 se "a" → "d", "x" → "a" (ghoom kar). Ek letter ke liye formula:

\`chr((ord(ch) - ord("a") + shift) % 26 + ord("a"))\`

Andar se bahar padho: letter ko 0–25 banao, shift jodo, \`% 26\` se ghumao, wapas letter banao. Loops (agla section) ke saath poore message par lagaoge. "Characters ko numbers banao, maths karo, wapas badlo" wala yahi idea har encryption tareeke aur language models ke text padhne ke dil mein hai.` },
    { title: { en: 'Shifting letters', hi: 'Letters khiskaana' },
      code: c`shift = 3
ch = "x"
pos = ord(ch) - ord("a")
new = chr((pos + shift) % 26 + ord("a"))
print(ch, "->", new)

back = chr((ord(new) - ord("a") - shift) % 26 + ord("a"))
print(new, "->", back)` },
    { how: { en: `- **Line 3** "x" is position 23. **Line 4** (23 + 3) % 26 = 0 → "a". So x → a.
- **Line 7** decrypt by subtracting the shift; Python's \`%\` gives a non-negative result even for negative numbers, so (0 − 3) % 26 = 23 → back to "x".`,
      hi: `- **Line 3** "x" position 23 par hai. **Line 4** (23 + 3) % 26 = 0 → "a". Isliye x → a.
- **Line 7** shift ghata kar decrypt; Python ka \`%\` negative numbers ke liye bhi non-negative result deta hai, isliye (0 − 3) % 26 = 23 → wapas "x".` } },

    { h: { en: 'encode() and decode(): text and bytes', hi: 'encode() aur decode(): text aur bytes' } },
    { en: `A \`str\` is text; a \`bytes\` value (written \`b"..."\`) is raw data. To store or send text you must **encode** it, usually with **UTF-8**, the encoding of the web:
- English characters take **1 byte** each, Hindi characters **3 bytes**, most emoji **4 bytes**. So \`len(s)\` (characters) and \`len(s.encode())\` (bytes) can differ.
- \`b.decode("utf-8")\` turns the bytes back into the same text.
- Decoding with the **wrong** encoding gives errors or garbled text (mojibake like "à¤¨"). \`errors="ignore"\` or \`"replace"\` handles bad bytes.
- \`"₹".encode("ascii")\` fails: ASCII has only 128 characters.`,
      hi: `\`str\` text hai; \`bytes\` value (\`b"..."\` likhte hain) kaccha data hai. Text rakhne ya bhejne ke liye use **encode** karna padta hai, aam taur par **UTF-8** se, jo web ki encoding hai:
- English characters **1 byte** lete hain, Hindi characters **3 bytes**, zyadatar emoji **4 bytes**. Isliye \`len(s)\` (characters) aur \`len(s.encode())\` (bytes) alag ho sakte hain.
- \`b.decode("utf-8")\` bytes ko wapas wahi text banata hai.
- **Galat** encoding se decode karne par errors ya bigda text milta hai ("à¤¨" jaisa mojibake). \`errors="ignore"\` ya \`"replace"\` kharab bytes sambhalta hai.
- \`"₹".encode("ascii")\` fail hota hai: ASCII mein sirf 128 characters hain.` },
    { title: { en: 'Characters vs bytes', hi: 'Characters vs bytes' },
      code: c`for_web = "Hi नमस्ते ₹😀"
data = for_web.encode("utf-8")
print(type(data), len(for_web), "characters,", len(data), "bytes")
print("A".encode(), "अ".encode())
print(data.decode("utf-8"))

print("café".encode("ascii", errors="replace"))
print("अ".encode().decode("latin-1"))` },
    { how: { en: `- **Line 2** encode to bytes. **Line 3** \`<class 'bytes'>\`; **12** characters but **29** bytes: "Hi " and the space are 4 bytes, the 6 code points of "नमस्ते" are 18 bytes, "₹" is 3 and "😀" is 4.
- **Line 4** b'A' is one byte; अ is three bytes b'\\xe0\\xa4\\x85'.
- **Line 5** decoding gives the original text back.
- **Line 7** "é" can't be ASCII, so it is replaced by "?" → b'caf?'.
- **Line 8** decoding with the wrong encoding → mojibake "à¤\\x85".`,
      hi: `- **Line 2** bytes mein encode. **Line 3** \`<class 'bytes'>\`; **12** characters par **29** bytes: "Hi " aur space 4 bytes, "नमस्ते" ke 6 code points 18 bytes, "₹" 3 aur "😀" 4.
- **Line 4** b'A' ek byte; अ teen bytes b'\\xe0\\xa4\\x85'.
- **Line 5** decode se original text wapas.
- **Line 7** "é" ASCII nahi ho sakta, isliye "?" se badla → b'caf?'.
- **Line 8** galat encoding se decode → mojibake "à¤\\x85".` } },

    { h: { en: 'maketrans() and translate()', hi: 'maketrans() aur translate()' } },
    { en: `\`str.maketrans(from, to, delete)\` builds a translation **table**; \`s.translate(table)\` applies it to every character in one fast pass.
- \`from\` and \`to\` must be the same length: the i-th character of \`from\` becomes the i-th of \`to\`.
- The optional third string lists characters to **delete**.
- You can also pass a dictionary: \`str.maketrans({"a": "4", "e": "3"})\`, where values may be longer strings or \`None\` (delete).

Compared with chained \`replace\` calls, translate handles **swaps** correctly (all replacements happen at once) and is faster on big text.`,
      hi: `\`str.maketrans(from, to, delete)\` translation **table** banata hai; \`s.translate(table)\` use har character par ek tez pass mein lagata hai.
- \`from\` aur \`to\` same length ke hone chahiye: \`from\` ka i-th character \`to\` ka i-th ban jaata hai.
- Optional teesri string un characters ki list hai jinhe **delete** karna hai.
- Dictionary bhi de sakte ho: \`str.maketrans({"a": "4", "e": "3"})\`, jahan values lambi strings ya \`None\` (delete) ho sakti hain.

Chained \`replace\` ke mukable translate **adla-badli** sahi karta hai (saare badlaav ek saath hote hain) aur bade text par tez hai.` },
    { title: { en: 'Swapping, deleting and leetspeak', hi: 'Adla-badli, mitana aur leetspeak' },
      code: c`table = str.maketrans("-_", "_-")
print("a-b_c-d".translate(table))

no_vowels = str.maketrans("", "", "aeiouAEIOU")
print("Programming in Python".translate(no_vowels))

leet = str.maketrans({"a": "4", "e": "3", "o": "0", "s": "$$"})
print("password is secret".translate(leet))

clean = str.maketrans("", "", ",.!?;:")
print("Hello, world! How are you?".translate(clean))

rot13 = str.maketrans("abcdefghijklmnopqrstuvwxyz", "nopqrstuvwxyzabcdefghijklm")
print("hello".translate(rot13), "uryyb".translate(rot13))` },
    { how: { en: `- **Lines 1–2** a true swap in one step: "-" ↔ "_" → a_b-c_d (no placeholder needed).
- **Lines 4–5** delete all vowels → "Prgrmmng n Pythn".
- **Lines 7–8** dictionary form: one character can become several ("s" → "$$") → "p4$$$$w0rd i$$ $$3cr3t".
- **Lines 10–11** remove punctuation before counting words, a standard NLP cleaning step → "Hello world How are you".
- **Lines 13–14** ROT13 (shift by 13): applying it twice gives the original → uryyb hello.`,
      hi: `- **Line 1–2** ek kadam mein asli adla-badli: "-" ↔ "_" → a_b-c_d (placeholder nahi chahiye).
- **Line 4–5** saare vowels mitao → "Prgrmmng n Pythn".
- **Line 7–8** dictionary form: ek character kai ban sakta hai ("s" → "$$") → "p4$$$$w0rd i$$ $$3cr3t".
- **Line 10–11** shabd ginne se pehle punctuation hatao, NLP cleaning ka standard kadam → "Hello world How are you".
- **Line 13–14** ROT13 (13 se shift): do baar lagane par original → uryyb hello.` } },
    { tip: { en: `The \`string\` module has ready-made character sets: \`string.ascii_lowercase\` ("abc...z"), \`string.ascii_uppercase\`, \`string.digits\` ("0123456789"), \`string.punctuation\` ("!\\"#$%&..."). Example: \`str.maketrans("", "", string.punctuation)\` removes every punctuation mark.`,
      hi: `\`string\` module mein bane-banaye character sets hain: \`string.ascii_lowercase\` ("abc...z"), \`string.ascii_uppercase\`, \`string.digits\` ("0123456789"), \`string.punctuation\` ("!\\"#$%&..."). Example: \`str.maketrans("", "", string.punctuation)\` har punctuation mark hata deta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(ord("B"))', answer: '66', out: true, why: { en: 'A is 65, so B is 66.', hi: 'A 65 hai, isliye B 66.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(chr(100))', answer: 'd', out: true, why: { en: 'a is 97, so 100 is d.', hi: 'a 97 hai, isliye 100 d hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(ord("a") - ord("A"))', answer: '32', out: true, why: { en: 'Small letters are 32 after capitals.', hi: 'Small letters capitals se 32 aage.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(chr(ord("y") + 1))', answer: 'z', out: true, why: { en: 'The next letter.', hi: 'Agla letter.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len("अ"), len("अ".encode()))', options: ['1 3', '1 1', '3 3', '3 1'], answer: 0, out: true, why: { en: 'One character, three UTF-8 bytes.', hi: 'Ek character, teen UTF-8 bytes.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(b"Hi".decode())', answer: 'Hi', out: true, why: { en: 'decode turns bytes into text.', hi: 'decode bytes ko text banata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("abc".translate(str.maketrans("abc", "xyz")))', answer: 'xyz', out: true, why: { en: 'a→x, b→y, c→z.', hi: 'a→x, b→y, c→z.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("hello".translate(str.maketrans("", "", "l")))', answer: 'heo', out: true, why: { en: 'The third argument deletes characters.', hi: 'Teesra argument characters mitata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("a" <= "m" <= "z", "A" <= "m" <= "Z")', options: ['True False', 'True True', 'False True'], answer: 0, out: true, why: { en: '"m" is a small letter.', hi: '"m" small letter hai.' } },
      { q: { en: 'What happens?', hi: 'Kya hoga?' }, code: 'print(ord("ab"))', options: [{ en: 'TypeError', hi: 'TypeError' }, { en: 'prints 97 98', hi: '97 98 print' }, { en: 'prints 195', hi: '195 print' }], answer: 0, why: { en: 'ord needs exactly one character.', hi: 'ord ko bilkul ek character chahiye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(chr((ord("z") - 97 + 1) % 26 + 97))', answer: 'a', out: true, why: { en: 'Shifting z by 1 wraps around to a.', hi: 'z ko 1 se khiskaane par ghoom kar a.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the Unicode code of `ch`.', hi: '`ch` ka Unicode code print karo.' }, starter: 'ch = "M"\n',
      test: c`for v in ["M", "a", "अ", "₹"]:
    assert rerun(ch=v) == str(ord(v))`, solution: 'ch = "M"\nprint(ord(ch))' } },
    { exercise: { task: { en: 'Print the character whose code is `n`.', hi: 'Jis character ka code `n` hai wo print karo.' }, starter: 'n = 72\n',
      test: c`for v in [72, 97, 2309, 8377]:
    assert rerun(n=v) == chr(v)`, solution: 'n = 72\nprint(chr(n))' } },
    { exercise: { task: { en: 'Print the position of the small letter `ch` in the alphabet (a = 1, z = 26).', hi: 'Small letter `ch` ki alphabet mein position print karo (a = 1, z = 26).' }, starter: 'ch = "d"\n',
      test: c`for v in ["d", "a", "z", "m"]:
    assert rerun(ch=v) == str(ord(v) - 96)`, solution: 'ch = "d"\nprint(ord(ch) - ord("a") + 1)' } },
    { exercise: { task: { en: 'Print the letter at position `p` of the alphabet in capitals (1 → `A`, 26 → `Z`). Use `chr`.', hi: 'Alphabet ki position `p` wala letter capital mein print karo (1 → `A`, 26 → `Z`). `chr` use karo.' }, starter: 'p = 5\n',
      test: c`for v in [5, 1, 26]:
    assert rerun(p=v) == chr(64 + v)`, solution: 'p = 5\nprint(chr(ord("A") + p - 1))' } },
    { exercise: { task: { en: 'Without using `upper()`, print the capital version of the small letter `ch` using `ord` and `chr`.', hi: '`upper()` ke bina, `ord` aur `chr` se small letter `ch` ka capital version print karo.' }, starter: 'ch = "g"\n',
      test: c`import linecache
assert "upper" not in "".join(linecache.getlines("main.py")), "Don't use upper()"
for v in ["g", "a", "z"]:
    assert rerun(ch=v) == v.upper()`, solution: 'ch = "g"\nprint(chr(ord(ch) - 32))' } },
    { exercise: { task: { en: 'Print the numeric value of the digit character `d` **without** `int()` (use `ord`).', hi: 'Digit character `d` ki numeric value `int()` **ke bina** print karo (`ord` use karo).' }, starter: 'd = "7"\n',
      test: c`import linecache
import re
assert not re.search(r"\bint\(", "".join(linecache.getlines("main.py"))), "Don't use int()"
for v in "0729":
    assert rerun(d=v) == v`, solution: 'd = "7"\nprint(ord(d) - ord("0"))' } },
    { exercise: { task: { en: 'Caesar cipher for one small letter: print `ch` shifted forward by `shift`, wrapping from `z` to `a`.', hi: 'Ek small letter ka Caesar cipher: `ch` ko `shift` aage khiska kar print karo, `z` se `a` par ghoom kar.' }, starter: 'ch = "x"\nshift = 3\n',
      test: c`for ch, k in [("x", 3), ("a", 1), ("m", 13), ("z", 26), ("b", 27)]:
    assert rerun(ch=ch, shift=k) == chr((ord(ch) - 97 + k) % 26 + 97), f"For {ch!r} and shift {k}"`, solution: 'ch = "x"\nshift = 3\nprint(chr((ord(ch) - ord("a") + shift) % 26 + ord("a")))' } },
    { exercise: { task: { en: 'Print `True` if `ch` is a capital English letter, checked by comparing with `"A"` and `"Z"` (no is-methods).', hi: 'Agar `ch` capital English letter hai to `True`, `"A"` aur `"Z"` se compare karke (is-methods ke bina).' }, starter: 'ch = "G"\n',
      test: c`import linecache
assert ".is" not in "".join(linecache.getlines("main.py")), "Compare with \"A\" and \"Z\" instead"
for v in ["G", "g", "A", "Z", "5", "["]:
    assert rerun(ch=v) == str("A" <= v <= "Z"), f"For {v!r}"`, solution: 'ch = "G"\nprint("A" <= ch <= "Z")' } },
    { exercise: { task: { en: 'Print the number of characters in `text` and, on the next line, the number of bytes it takes in UTF-8.', hi: '`text` mein characters ki ginti aur agli line mein UTF-8 mein uske bytes print karo.' }, starter: 'text = "नमस्ते India"\n',
      test: c`for v in ["नमस्ते India", "abc", "₹😀"]:
    assert rerun(text=v) == f"{len(v)}\n{len(v.encode())}"`, solution: 'text = "नमस्ते India"\nprint(len(text))\nprint(len(text.encode("utf-8")))' } },
    { exercise: { task: { en: '`data` holds UTF-8 bytes. Decode them and print the text in capitals.', hi: '`data` mein UTF-8 bytes hain. Decode karke text capitals mein print karo.' }, starter: 'data = b"hello codeseekho"\n',
      test: c`for v in [b"hello codeseekho", b"abc"]:
    assert rerun(data=v) == v.decode().upper()`, solution: 'data = b"hello codeseekho"\nprint(data.decode("utf-8").upper())' } },
    { exercise: { task: { en: 'Remove all vowels (small and capital) from `text` with `maketrans` + `translate`.', hi: '`maketrans` + `translate` se `text` se saare vowels (small aur capital) hatao.' }, starter: 'text = "Programming in Python"\n',
      test: c`import linecache
assert "translate" in "".join(linecache.getlines("main.py")), "Use translate"
for v in ["Programming in Python", "bAEIOUc aeiou d", "rhythm"]:
    assert rerun(text=v) == v.translate(str.maketrans("", "", "aeiouAEIOU"))`, solution: 'text = "Programming in Python"\ntable = str.maketrans("", "", "aeiouAEIOU")\nprint(text.translate(table))' } },
    { exercise: { task: { en: 'Remove the punctuation marks `, . ! ? ; :` from `text` using `translate`, then print the number of words.', hi: '`translate` se `text` se punctuation marks `, . ! ? ; :` hatao, phir shabdon ki ginti print karo.' }, starter: 'text = "Hello, world! How are you? Fine ; thanks ."\n',
      test: c`for v in ["Hello, world! How are you? Fine ; thanks .", "a,b", "!!!"]:
    assert rerun(text=v) == str(len(v.translate(str.maketrans("", "", ",.!?;:")).split()))`, solution: 'text = "Hello, world! How are you? Fine ; thanks ."\nclean = text.translate(str.maketrans("", "", ",.!?;:"))\nprint(len(clean.split()))' } },
    { exercise: { task: { en: 'Encode `msg` with ROT13 for small letters using `maketrans` with the two alphabets, and print it.', hi: '`maketrans` mein do alphabets dekar small letters ke liye `msg` ko ROT13 se encode karke print karo.' }, starter: 'msg = "hello world"\n',
      test: c`import codecs
for v in ["hello world", "uryyb", "abc xyz"]:
    assert rerun(msg=v) == codecs.encode(v, "rot13")`, solution: 'msg = "hello world"\nplain = "abcdefghijklmnopqrstuvwxyz"\nrot = plain[13:] + plain[:13]\nprint(msg.translate(str.maketrans(plain, rot)))' } },
    { exercise: { task: { en: 'DNA complement: in `dna`, swap `A`↔`T` and `C`↔`G` in one step with `translate`, then print the **reverse** of the result (the "reverse complement").', hi: 'DNA complement: `dna` mein `translate` se ek kadam mein `A`↔`T` aur `C`↔`G` badlo, phir result ka **ulta** print karo ("reverse complement").' }, starter: 'dna = "AAGCTTC"\n',
      test: c`for v in ["AAGCTTC", "ACGT", "GGGA"]:
    assert rerun(dna=v) == v.translate(str.maketrans("ATCG", "TAGC"))[::-1]`, solution: 'dna = "AAGCTTC"\nprint(dna.translate(str.maketrans("ATCG", "TAGC"))[::-1])' } },
    { exercise: { task: { en: 'Convert Devanagari digits in `num` (like `२०२५`) to English digits using `translate`, then print the number plus 1.', hi: '`num` mein Devanagari digits (jaise `२०२५`) ko `translate` se English digits mein badlo, phir number + 1 print karo.' }, starter: 'num = "२०२५"\n',
      test: c`import linecache
assert "translate" in "".join(linecache.getlines("main.py")), "Use translate"
for v in ["२०२५", "९", "१००"]:
    assert rerun(num=v) == str(int(v) + 1)`, solution: 'num = "२०२५"\ntable = str.maketrans("०१२३४५६७८९", "0123456789")\nprint(int(num.translate(table)) + 1)' } },
    { exercise: { task: { en: 'Make leetspeak with a dictionary table: `a`→`4`, `e`→`3`, `i`→`1`, `o`→`0`, `s`→`5`. Print the translated `word`.', hi: 'Dictionary table se leetspeak banao: `a`→`4`, `e`→`3`, `i`→`1`, `o`→`0`, `s`→`5`. Translate kiya `word` print karo.' }, starter: 'word = "passwords are secret"\n',
      test: c`for v in ["passwords are secret", "hi", "xyz"]:
    assert rerun(word=v) == v.translate(str.maketrans({"a": "4", "e": "3", "i": "1", "o": "0", "s": "5"}))`, solution: 'word = "passwords are secret"\ntable = str.maketrans({"a": "4", "e": "3", "i": "1", "o": "0", "s": "5"})\nprint(word.translate(table))' } },
  ],
};
