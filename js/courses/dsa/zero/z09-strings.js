// DSA › Chapter 0 › Strings: positions, slices, building, useful methods.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('zero-strings', '0.9 Strings: text as a row of characters', '0.9 Strings: text, characters ki line',
  p(`A **string** is a row of characters. Every character has a position, called its **index**, and counting starts at 0:

| character | h | e | a | p |
|---|---|---|---|---|
| index | 0 | 1 | 2 | 3 |
| from the end | −4 | −3 | −2 | −1 |

- \`s[0]\` is the first character, \`s[-1]\` the last one, \`s[-2]\` the last but one.
- \`len(s)\` is the number of characters, here 4. So the last valid index is \`len(s) - 1\`.
- \`s[4]\` does not exist: \`IndexError: string index out of range\`.

Why start at 0? The index says **how many steps you walk from the beginning**. For the first character you walk 0 steps.`,
    `**String** characters ki ek line hai. Har character ki ek position hoti hai, jise **index** kehte hain, aur ginti 0 se shuru hoti hai:

| character | h | e | a | p |
|---|---|---|---|---|
| index | 0 | 1 | 2 | 3 |
| peeche se | −4 | −3 | −2 | −1 |

- \`s[0]\` pehla character, \`s[-1]\` aakhri, \`s[-2]\` aakhri se pehla.
- \`len(s)\` characters ki ginti hai, yahan 4. Isliye aakhri sahi index \`len(s) - 1\` hai.
- \`s[4]\` hai hi nahi: \`IndexError: string index out of range\`.

0 se kyun shuru? Index batata hai **shuruaat se kitne kadam chalna hai**. Pehle character ke liye 0 kadam.`),
  h('Slices: cutting out a piece', 'Slices: tukda kaatna'),
  p(`\`s[a:b]\` gives the characters from index a up to **but not including** b, just like \`range(a, b)\`. The length of the piece is b − a.

| Slice of \`s = "algorithm"\` | Result | Meaning |
|---|---|---|
| \`s[0:4]\` | algo | first four |
| \`s[:4]\` | algo | same, 0 may be left out |
| \`s[4:]\` | rithm | from index 4 to the end |
| \`s[-3:]\` | thm | the last three |
| \`s[1:-1]\` | lgorith | without first and last |
| \`s[::2]\` | agrtm | every second character |
| \`s[::-1]\` | mhtirogla | backwards |

A slice never crashes: \`s[2:100]\` simply stops at the end. A slice is always a **new** string.`,
    `\`s[a:b]\` index a se b tak, **b ke bina**, characters deta hai, bilkul \`range(a, b)\` ki tarah. Tukde ki lambai b − a hai.

| \`s = "algorithm"\` ka slice | Result | Matlab |
|---|---|---|
| \`s[0:4]\` | algo | pehle chaar |
| \`s[:4]\` | algo | wahi, 0 chhod sakte ho |
| \`s[4:]\` | rithm | index 4 se ant tak |
| \`s[-3:]\` | thm | aakhri teen |
| \`s[1:-1]\` | lgorith | pehla aur aakhri hata kar |
| \`s[::2]\` | agrtm | har doosra character |
| \`s[::-1]\` | mhtirogla | ulta |

Slice kabhi crash nahi hota: \`s[2:100]\` bas ant par ruk jaata hai. Slice hamesha **nayi** string hai.`),
  ex('Index, slice, compare', 'Index, slice, compare', c`s = "algorithm"
print(s[0], s[-1], len(s))
print(s[:4], s[-3:], s[::-1])
print("level" == "level"[::-1])      # reads the same backwards: a palindrome
print("go" in s, "gor" in s)         # is this piece inside?
print("apple" < "banana", "Zoo" < "apple")`,
    `- \`"gor" in s\` is True because the letters g, o, r stand next to each other in al**gor**ithm. \`"go"\` too.
- Strings are compared like in a dictionary, letter by letter. But all capital letters come **before** all small letters, so \`"Zoo" < "apple"\` is True. Use \`.lower()\` on both before comparing when case should not matter.`,
    `- \`"gor" in s\` True hai kyunki al**gor**ithm mein g, o, r saath-saath hain. \`"go"\` bhi.
- Strings dictionary ki tarah letter by letter milayi jaati hain. Par saare capital letters chhote letters se **pehle** aate hain, isliye \`"Zoo" < "apple"\` True hai. Case se fark na padna ho to milane se pehle dono par \`.lower()\` lagao.`),

  h('Strings can\'t be changed, so build new ones', 'Strings badalti nahi, isliye nayi banao'),
  p(`\`s[0] = "A"\` is a \`TypeError\`. Strings are **immutable** (not changeable). To "change" text you build a new string. The standard way:

1. start with an empty result: \`result = ""\` (or an empty list \`parts = []\`),
2. walk through the characters with \`for ch in s:\`,
3. add what you want to keep.

For long texts collect the pieces in a list and glue them at the end with \`"".join(parts)\`. Adding to a string again and again can copy the whole text each time, which is slow for 100,000 characters.`,
    `\`s[0] = "A"\` \`TypeError\` deta hai. Strings **immutable** hain (badal nahi sakti). Text "badalne" ke liye nayi string banate hain. Aam tareeka:

1. khaali result se shuru: \`result = ""\` (ya khaali list \`parts = []\`),
2. \`for ch in s:\` se characters par chalo,
3. jo rakhna ho wo jodo.

Lambe text ke liye tukde list mein jama karo aur ant mein \`"".join(parts)\` se jodo. String mein baar-baar jodne par har baar poora text copy ho sakta hai, jo 100,000 characters par dheema hai.`),
  ex('Three walks through a text', 'Text par teen sair', c`s = "Data Structures 101"

vowels = 0
for ch in s:
    if ch.lower() in "aeiou":
        vowels += 1
print("vowels:", vowels)

only_letters = ""
for ch in s:
    if ch.isalpha():
        only_letters += ch
print(only_letters)

parts = []
for i, ch in enumerate(s):          # index and character together
    parts.append(ch.upper() if i % 2 == 0 else ch)
print("".join(parts))`,
    `- \`ch.lower() in "aeiou"\` checks both A and a with one question.
- \`isalpha()\` is True for letters; \`isdigit()\` for digits; \`isalnum()\` for either; \`isspace()\` for spaces.
- \`enumerate(s)\` gives pairs (0, "D"), (1, "a"), … so you have the position and the character at once.
- \`"".join(parts)\` glues a list of strings. The text before the dot is put **between** the parts: \`"-".join(["a", "b"])\` is \`a-b\`.`,
    `- \`ch.lower() in "aeiou"\` ek hi sawaal se A aur a dono check karta hai.
- \`isalpha()\` letters ke liye True; \`isdigit()\` digits; \`isalnum()\` dono mein se koi; \`isspace()\` spaces.
- \`enumerate(s)\` jodiyan (0, "D"), (1, "a"), … deta hai, yaani position aur character ek saath.
- \`"".join(parts)\` strings ki list ko jodta hai. Dot se pehle wala text tukdon ke **beech** aata hai: \`"-".join(["a", "b"])\` hai \`a-b\`.`),
  h('The string methods you really need', 'String methods jo sach mein chahiye'),
  p(`| Method | What it does | Example |
|---|---|---|
| \`s.lower()\`, \`s.upper()\` | small / capital letters | "Ab" → "ab", "AB" |
| \`s.strip()\` | remove spaces at both ends | " hi " → "hi" |
| \`s.split()\`, \`s.split(",")\` | cut into a list | "a b" → ["a", "b"] |
| \`sep.join(list)\` | glue a list | ",".join(["a","b"]) → "a,b" |
| \`s.replace("a", "b")\` | replace every a by b | "banana" → "bbnbnb" |
| \`s.count("a")\` | how many times | "banana" → 3 |
| \`s.find("na")\` | first index, or −1 | "banana" → 2 |
| \`s.startswith("ba")\`, \`s.endswith("na")\` | begin / end | True, True |
| \`ord("a")\`, \`chr(97)\` | character ↔ number | 97, "a" |

Every method returns a **new** string. \`s.upper()\` alone on a line does nothing useful; write \`s = s.upper()\`.

\`ord\` is worth a second look: a–z have the numbers 97 to 122 in order. So \`ord(ch) - ord("a")\` turns a letter into 0 … 25, a perfect list index. You will count letters with this trick.`,
    `| Method | Kya karta hai | Example |
|---|---|---|
| \`s.lower()\`, \`s.upper()\` | chhote / capital letters | "Ab" → "ab", "AB" |
| \`s.strip()\` | dono siron ke spaces hatao | " hi " → "hi" |
| \`s.split()\`, \`s.split(",")\` | list mein kaato | "a b" → ["a", "b"] |
| \`sep.join(list)\` | list ko jodo | ",".join(["a","b"]) → "a,b" |
| \`s.replace("a", "b")\` | har a ko b se badlo | "banana" → "bbnbnb" |
| \`s.count("a")\` | kitni baar | "banana" → 3 |
| \`s.find("na")\` | pehla index, ya −1 | "banana" → 2 |
| \`s.startswith("ba")\`, \`s.endswith("na")\` | shuru / ant | True, True |
| \`ord("a")\`, \`chr(97)\` | character ↔ number | 97, "a" |

Har method **nayi** string deta hai. Akela \`s.upper()\` line par likhne se kuch nahi hota; \`s = s.upper()\` likho.

\`ord\` ko dobara dekho: a–z ke numbers kram se 97 se 122 hain. Isliye \`ord(ch) - ord("a")\` letter ko 0 … 25 banata hai, ekdum sahi list index. Isi trick se letters ginoge.`),
  ex('Counting letters with a list of 26 zeros', '26 zeros ki list se letters ginna', c`word = "banana"
counts = [0] * 26
for ch in word:
    counts[ord(ch) - ord("a")] += 1

for i in range(26):
    if counts[i] > 0:
        print(chr(ord("a") + i), counts[i])`,
    `- \`[0] * 26\` makes a list with 26 zeros, one for each letter.
- For "b" the index is 98 − 97 = 1, so \`counts[1]\` goes up by one.
- At the end we walk over the 26 places and turn the index back into a letter with \`chr\`.`,
    `- \`[0] * 26\` 26 zeros ki list banata hai, har letter ke liye ek.
- "b" ke liye index 98 − 97 = 1, isliye \`counts[1]\` ek badhta hai.
- Ant mein 26 jagahon par chalte hain aur \`chr\` se index ko wapas letter banate hain.`),
  warn(`\`s.find("x")\` returns −1 when x is missing, and −1 is also a valid index (the last character)! So always check \`if pos != -1\` before you use the position.`,
    `x na mile to \`s.find("x")\` −1 deta hai, aur −1 ek sahi index bhi hai (aakhri character)! Isliye position use karne se pehle \`if pos != -1\` zaroor check karo.`),

  quiz(
    out('s = "queue"\nprint(s[1], s[-1], s[1:3])', 'u e ue', 'Index 1 is u, the last is e, the slice has indexes 1 and 2.', 'Index 1 u hai, aakhri e, slice mein index 1 aur 2.'),
    out('print("stack"[::-1][0])', 'k', 'Reversed it is "kcats"; its first character is k.', 'Ulta karne par "kcats"; pehla character k.'),
    out('s = "abc"\ns.upper()\nprint(s)', 'abc', 'The new string was not stored.', 'Nayi string kahin rakhi hi nahi.'),
    out('print("-".join(["x", "y", "z"]))', 'x-y-z', 'The separator goes between the parts.', 'Separator tukdon ke beech aata hai.'),
    mcq('s has length n. Which index is out of range?', 's ki lambai n hai. Kaunsa index range ke bahar hai?', ['`n`', '`n - 1`', '`-n`', '`0`'], 0, 'The indexes are 0 … n − 1 and −1 … −n.', 'Indexes 0 … n − 1 aur −1 … −n hain.'),
    out('print(ord("d") - ord("a"))', '3', 'a is 0, b is 1, c is 2, d is 3.', 'a 0, b 1, c 2, d 3.'),
    out('print("mississippi".count("ss"), "mississippi".find("ss"))', '2 2', 'Two times, and the first starts at index 2.', 'Do baar, aur pehla index 2 par shuru.'),
    mcq('You want to change the first letter of s to "X". What works?', 's ka pehla letter "X" karna hai. Kya chalega?', ['`s = "X" + s[1:]`', '`s[0] = "X"`', '`s.replace(0, "X")`'], 0, 'Strings can\'t be changed; build a new one.', 'Strings badalti nahi; nayi banao.'),
  ),

  h('Practice: strings', 'Practice: strings'),
  fn({ en: 'Return the string without its middle character if the length is odd, and without its **two** middle characters if it is even. The string has at least 1 character.', hi: 'Length odd ho to beech wala character, even ho to beech ke **do** characters hata kar string return karo. String mein kam se kam 1 character hai.', sig: 'without_middle(s)', one: true, sol: c`def without_middle(s):
    n = len(s)
    if n % 2 == 1:
        return s[:n // 2] + s[n // 2 + 1:]
    return s[:n // 2 - 1] + s[n // 2 + 1:]`, gen: 'rand_str(R, R.randint(1, 9), "abcdef")', ex: ['without_middle("stack") == "stck"', 'without_middle("heap") == "hp"'] }),
  fn({ en: 'Move the first `k` characters to the end (0 ≤ k ≤ length). `move_front("abcdef", 2)` → `"cdefab"`.', hi: 'Pehle `k` characters ko ant mein le jao (0 ≤ k ≤ length). `move_front("abcdef", 2)` → `"cdefab"`.', sig: 'move_front(s, k)', sol: c`def move_front(s, k):
    return s[k:] + s[:k]`, gen: '(lambda s: (s, R.randint(0, len(s))))(rand_str(R, R.randint(0, 8), "abcdef"))', ex: ['move_front("abcdef", 2) == "cdefab"'] }),
  fn({ en: 'Count how many characters are **equal to the next character** (`"aabbb"` → 3).', hi: 'Kitne characters **apne agle character ke barabar** hain, gino (`"aabbb"` → 3).', sig: 'same_as_next(s)', one: true, sol: c`def same_as_next(s):
    count = 0
    for i in range(len(s) - 1):
        if s[i] == s[i + 1]:
            count += 1
    return count`, gen: 'rand_str(R, R.randint(0, 12), "ab")', ex: ['same_as_next("aabbb") == 3', 'same_as_next("") == 0'], hint: ['Stop one position before the end, so that s[i + 1] exists.', 'Ant se ek position pehle ruko, taaki s[i + 1] ho.'] }),
  fn({ en: 'Is the string a palindrome? Compare the ends with **two pointers**: `left` from the front, `right` from the back. No slicing, no `reversed`.', hi: 'Kya string palindrome hai? Dono siron ko **two pointers** se milao: `left` aage se, `right` peeche se. Slicing, `reversed` nahi.', sig: 'mirror_word(s)', one: true, forbid: ['reversed', '::'], sol: c`def mirror_word(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True`, gen: '(lambda t: t + t[::-1] if R.random() < 0.5 else t)(rand_str(R, R.randint(0, 6), "ab"))', ex: ['mirror_word("level") == True', 'mirror_word("stack") == False'] }),
  fn({ en: 'Return a string where the characters at even indexes come first and then those at odd indexes, but the odd ones **in reverse order**. `"abcdef"` → `"acefdb"`.', hi: 'Aisi string return karo jisme pehle even indexes ke characters aur phir odd indexes ke, par odd wale **ulte kram** mein. `"abcdef"` → `"acefdb"`.', sig: 'fold_text(s)', one: true, sol: c`def fold_text(s):
    return s[::2] + s[1::2][::-1]`, gen: 'rand_str(R, R.randint(0, 10), "abcdefgh")', ex: ['fold_text("abcdef") == "acefdb"', 'fold_text("a") == "a"'] }),
  fn({ en: 'Return how many **different** small letters occur in the word. Use a list of 26 values, not a set.', hi: 'Word mein kitne **alag** chhote letters hain, return karo. 26 values ki list use karo, set nahi.', sig: 'different_letters(word)', one: true, forbid: ['set'], sol: c`def different_letters(word):
    seen = [False] * 26
    for ch in word:
        seen[ord(ch) - ord("a")] = True
    count = 0
    for x in seen:
        if x:
            count += 1
    return count`, gen: 'rand_str(R, R.randint(0, 15), "abcdefgz")', ex: ['different_letters("banana") == 3'] }),
  fn({ en: 'Shift every small letter by `k` places in the alphabet (after z comes a); leave other characters alone. 0 ≤ k ≤ 25.', hi: 'Har chhote letter ko alphabet mein `k` jagah aage khiskao (z ke baad a); baaki characters waise hi. 0 ≤ k ≤ 25.', sig: 'shift_letters(s, k)', sol: c`def shift_letters(s, k):
    parts = []
    for ch in s:
        if "a" <= ch <= "z":
            pos = (ord(ch) - ord("a") + k) % 26
            parts.append(chr(ord("a") + pos))
        else:
            parts.append(ch)
    return "".join(parts)`, gen: '(rand_str(R, R.randint(0, 10), "abcxyz -!A"), R.randint(0, 25))', ex: ['shift_letters("xyz!", 3) == "abc!"'], hint: ['Letter → 0…25, add k, % 26, back to a letter.', 'Letter → 0…25, k jodo, % 26, wapas letter.'] }),
  fn({ en: 'Count the **words** in a sentence yourself, without `split`: a word begins where a character is not a space and the one before it is a space (or there is none). There may be several spaces.', hi: 'Sentence ke **words** khud gino, `split` ke bina: word wahan shuru hota hai jahan character space nahi hai aur usse pehla space hai (ya hai hi nahi). Kai spaces ho sakte hain.', sig: 'words_by_hand(s)', one: true, forbid: ['split'], sol: c`def words_by_hand(s):
    count = 0
    prev = " "
    for ch in s:
        if ch != " " and prev == " ":
            count += 1
        prev = ch
    return count`, gen: '"".join(R.choice("ab  ") for _ in range(R.randint(0, 14)))', ex: ['words_by_hand("  two  words ") == 2', 'words_by_hand("") == 0'] }),
  fn({ en: 'Return the longest word of a sentence (words separated by spaces). If several are equally long, the **last** of them. The sentence has at least one word.', hi: 'Sentence ka sabse lamba word return karo (words spaces se alag). Kai barabar lambe hon to **aakhri** wala. Sentence mein kam se kam ek word hai.', sig: 'last_longest_word(sentence)', one: true, sol: c`def last_longest_word(sentence):
    best = ""
    for word in sentence.split():
        if len(word) >= len(best):
            best = word
    return best`, gen: '" ".join(rand_str(R, R.randint(1, 6), "abc") for _ in range(R.randint(1, 6)))', ex: ['last_longest_word("i like binary search") == "search"', 'last_longest_word("ab cd") == "cd"'] }),
  fn({ en: 'Return the text with every run of equal characters shortened to **one** character: `"aaabccaa"` → `"abca"`.', hi: 'Text return karo jisme barabar characters ki har lagataar line **ek** character ban jaaye: `"aaabccaa"` → `"abca"`.', sig: 'squeeze(s)', one: true, sol: c`def squeeze(s):
    parts = []
    for ch in s:
        if not parts or parts[-1] != ch:
            parts.append(ch)
    return "".join(parts)`, gen: 'rand_str(R, R.randint(0, 14), "abc")', ex: ['squeeze("aaabccaa") == "abca"', 'squeeze("") == ""'], hint: ['Compare with the last character you kept.', 'Jo character aakhri rakha tha usse milao.'] }),
  fn({ en: 'Return the index where `small` first begins inside `big`, or −1. Try every start position and compare slices. No `find`, no `index`. An empty `small` begins at 0.', hi: '`big` ke andar `small` pehli baar kis index par shuru hota hai, ya −1. Har shuruaat try karo aur slices milao. `find`, `index` nahi. Khaali `small` 0 par shuru hota hai.', sig: 'where_is(big, small)', forbid: ['find', 'index', 'startswith'], sol: c`def where_is(big, small):
    k = len(small)
    for i in range(len(big) - k + 1):
        if big[i:i + k] == small:
            return i
    return -1`, gen: '(rand_str(R, R.randint(0, 14), "ab"), rand_str(R, R.randint(0, 3), "ab"))', ex: ['where_is("banana", "nan") == 2', 'where_is("aaa", "b") == -1'], hint: ['The last possible start is len(big) − len(small).', 'Aakhri mumkin shuruaat len(big) − len(small) hai.'] }),
  fn({ en: 'A string contains letters and digits. Return the **sum of the whole numbers** in it, where neighbouring digits form one number: `"a12b3"` → 15.', hi: 'String mein letters aur digits hain. Usme ke **poore numbers ka jod** return karo, saath wale digits ek number banate hain: `"a12b3"` → 15.', sig: 'sum_of_numbers(s)', one: true, sol: c`def sum_of_numbers(s):
    total = 0
    current = 0
    for ch in s:
        if ch.isdigit():
            current = current * 10 + int(ch)
        else:
            total += current
            current = 0
    return total + current`, gen: 'rand_str(R, R.randint(0, 12), "ab1230")', ex: ['sum_of_numbers("a12b3") == 15', 'sum_of_numbers("7") == 7', 'sum_of_numbers("") == 0'], hint: ['Build the current number digit by digit; add it when it ends. Don\'t forget the one at the very end.', 'Abhi wala number digit by digit banao; khatam ho to jodo. Bilkul ant wala mat bhoolna.'] }),
  fn({ en: 'Return `True` if `b` can be made from `a` by changing **exactly one** character (same length, one position differs).', hi: '`a` mein **theek ek** character badalne se `b` ban jaaye to `True` (same length, ek position alag).', sig: 'one_letter_apart(a, b)', sol: c`def one_letter_apart(a, b):
    if len(a) != len(b):
        return False
    different = 0
    for i in range(len(a)):
        if a[i] != b[i]:
            different += 1
    return different == 1`, gen: '(lambda s: (s, "".join(ch if R.random() < 0.8 else R.choice("abc") for ch in s) + ("" if R.random() < 0.9 else "a")))(rand_str(R, R.randint(1, 6), "abc"))', ex: ['one_letter_apart("cat", "cut") == True', 'one_letter_apart("cat", "cat") == False'] }),
  fn({ en: 'Put a dash after every `k` characters, counted **from the right**, never at the start: `group_from_right("1234567", 3)` → `"1-234-567"`.', hi: 'Har `k` characters ke baad dash lagao, **right se** ginkar, shuru mein kabhi nahi: `group_from_right("1234567", 3)` → `"1-234-567"`.', sig: 'group_from_right(s, k)', sol: c`def group_from_right(s, k):
    parts = []
    first = len(s) % k
    if first > 0:
        parts.append(s[:first])
    for i in range(first, len(s), k):
        parts.append(s[i:i + k])
    return "-".join(parts)`, gen: '(rand_str(R, R.randint(0, 12), "123"), R.randint(1, 5))', ex: ['group_from_right("1234567", 3) == "1-234-567"', 'group_from_right("1234", 2) == "12-34"'], hint: ['The first group has len(s) % k characters (if that is not 0); all others have k.', 'Pehle group mein len(s) % k characters hain (0 na ho to); baaki sab mein k.'] }),
  fn({ en: '**Typing with a backspace key.** `keys` is a list of texts: a single character is typed at the end, the word `"back"` deletes the last character (nothing happens if the line is empty). Return the final line.', hi: '**Backspace wali typing.** `keys` texts ki list hai: ek character ant mein type hota hai, word `"back"` aakhri character hata deta hai (line khaali ho to kuch nahi). Aakhri line return karo.', sig: 'typed_line(keys)', one: true, sol: c`def typed_line(keys):
    line = ""
    for k in keys:
        if k == "back":
            line = line[:-1]
        else:
            line += k
    return line`, gen: '[R.choice(["a", "b", "c", "back"]) for _ in range(R.randint(0, 12))]', ex: ['typed_line(["h", "a", "back", "i"]) == "hi"', 'typed_line(["back"]) == ""'] }),
  fn({ en: 'Compare version numbers such as `"1.10.2"` and `"1.9"`. Return −1, 0 or 1 if a is older than, equal to or newer than b. Missing parts count as 0 (`"1.0"` equals `"1"`).', hi: '`"1.10.2"` aur `"1.9"` jaise version numbers milao. a, b se purana ho to −1, barabar 0, naya 1 return karo. Jo hissa nahi hai wo 0 maana jaata hai (`"1.0"` barabar `"1"`).', sig: 'newer_version(a, b)', sol: c`def newer_version(a, b):
    x = [int(t) for t in a.split(".")]
    y = [int(t) for t in b.split(".")]
    while len(x) < len(y):
        x.append(0)
    while len(y) < len(x):
        y.append(0)
    for i in range(len(x)):
        if x[i] < y[i]:
            return -1
        if x[i] > y[i]:
            return 1
    return 0`, gen: '(".".join(str(R.randint(0, 11)) for _ in range(R.randint(1, 3))), ".".join(str(R.randint(0, 11)) for _ in range(R.randint(1, 3))))', cases: '[("1.0", "1"), ("1.10", "1.9"), ("2", "2.0.1")]', ex: ['newer_version("1.10.2", "1.9") == 1', 'newer_version("1.0", "1") == 0'], hint: ['As text "10" comes before "9"! Convert each part to int.', 'Text mein "10" "9" se pehle aata hai! Har hisse ko int banao.'] }),
);
