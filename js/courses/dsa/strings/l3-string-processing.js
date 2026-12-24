// DSA › Strings › 3. Parsing, formatting, encoding and validation. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, cls, lesson } from '../kit.js';

export default lesson('string-processing', 'String processing: parsing, formatting and encoding', 'String processing: parsing, formatting aur encoding',
  p(`Real software spends a lot of time turning text into structure and back: reading dates, phone numbers, version strings and file paths, validating user input, compressing data, and formatting output for people. These problems are rarely about clever algorithms; they are about being **precise**:

- **Scan with an index** \`i\` and handle one token at a time (a run of digits, a word, a symbol). Many bugs come from forgetting the last token when the loop ends.
- **Define the grammar** in plain words before coding: "optional spaces, optional sign, then digits, stop at the first non-digit".
- **Use the right tool**: \`split\`/\`join\` for separators, \`str.isdigit\` for checks, f-strings for padding (\`f"{x:02d}"\`), slicing from the end for groups (\`s[-3:]\`), and \`re\` for complicated patterns.
- **Round-trip test**: if you write an encoder, check that \`decode(encode(x)) == x\` for tricky inputs (empty strings, separators inside the data).

Interviewers like these problems because they reveal care with edge cases: empty input, leading zeros, signs, overflow limits, trailing separators.`,
    `Asli software text ko structure mein aur wapas badalne mein bahut samay lagata hai: dates, phone numbers, version strings aur file paths padhna, user input validate karna, data compress karna, aur logon ke liye output format karna. Ye problems shayad hi hoshiyaar algorithms ke baare mein hote hain; ye **sateek** hone ke baare mein hain:

- **Index ke saath scan** \`i\` aur ek baar mein ek token sambhaalo (digits ki run, word, symbol). Bahut bugs loop khatam hone par aakhri token bhoolne se aate hain.
- Code se pehle saade shabdon mein **grammar define** karo: "optional spaces, optional sign, phir digits, pehle non-digit par ruko".
- **Sahi tool**: separators ke liye \`split\`/\`join\`, checks ke liye \`str.isdigit\`, padding ke liye f-strings (\`f"{x:02d}"\`), groups ke liye aakhir se slicing (\`s[-3:]\`), aur complicated patterns ke liye \`re\`.
- **Round-trip test**: agar encoder likha hai, tricky inputs (khaali strings, data ke andar separators) par check karo ki \`decode(encode(x)) == x\`.

Interviewers ye problems pasand karte hain kyunki ye edge cases ki parwah dikhate hain: khaali input, aage ke zeros, signs, overflow limits, aakhir ke separators.`),

  h('Run-length encoding', 'Run-length encoding'),
  ex('Encode and decode runs', 'Runs encode aur decode karna', c`def rle_encode(s):
    out, i = [], 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1                       # extend the run of s[i]
        out.append(f"{s[i]}{j - i}")
        i = j
    return "".join(out)

def rle_decode(code):
    out, i = [], 0
    while i < len(code):
        ch = code[i]
        j = i + 1
        while j < len(code) and code[j].isdigit():
            j += 1                       # the count may have several digits
        out.append(ch * int(code[i + 1:j]))
        i = j
    return "".join(out)

e = rle_encode("aaabccccccccccd")
print(e, rle_decode(e) == "aaabccccccccccd")`,
    `- Encoding finds each maximal run with an inner pointer j and writes "letter + length". "cccccccccc" becomes "c10".
- Decoding must read **all** the digits after a letter, not just one, or "c10" would be misread as "c1" followed by "0".
- RLE is used in fax machines, BMP/PCX images and as a step inside JPEG and video codecs.`,
    `- Encoding inner pointer j se har poori run dhoondhta hai aur "letter + lambai" likhta hai. "cccccccccc" ban jaata hai "c10".
- Decoding ko letter ke baad ke **saare** digits padhne chahiye, sirf ek nahi, warna "c10" ko "c1" phir "0" padh lega.
- RLE fax machines, BMP/PCX images mein, aur JPEG aur video codecs ke andar ek kadam ke roop mein use hota hai.`),
  ex('Parsing an integer like atoi', 'atoi ki tarah integer parse karna', c`def my_atoi(s):
    i, n = 0, len(s)
    while i < n and s[i] == " ":
        i += 1                           # 1. skip leading spaces
    sign = 1
    if i < n and s[i] in "+-":
        sign = -1 if s[i] == "-" else 1  # 2. optional sign
        i += 1
    value = 0
    while i < n and s[i].isdigit():
        value = value * 10 + int(s[i])   # 3. digits until the first non-digit
        i += 1
    value *= sign
    return max(-2**31, min(2**31 - 1, value))   # 4. clamp to 32-bit range

print(my_atoi("   -42abc"), my_atoi("4193 with words"), my_atoi("words 987"), my_atoi("-91283472332"))`,
    `- The grammar is written as four numbered steps, and the code follows it line by line.
- Parsing stops at the first non-digit; text before any digit gives 0.
- Python ints never overflow, so we clamp at the end to mimic a 32-bit integer.`,
    `- Grammar chaar numbered kadmon mein likhi hai, aur code line dar line usi ko follow karta hai.
- Parsing pehle non-digit par rukti hai; kisi digit se pehle ka text 0 deta hai.
- Python ints overflow nahi hote, isliye 32-bit integer jaisa banane ke liye aakhir mein clamp karte hain.`),
  tip(`f-string formatting is a parser's best friend in reverse: \`f"{n:,}"\` adds thousands separators, \`f"{x:>8}"\` right-aligns, \`f"{v:.2f}"\` fixes decimals, \`f"{d:02d}"\` pads with zeros.`,
    `f-string formatting ulte parser ka sabse accha dost hai: \`f"{n:,}"\` hazaar ke separators jodta hai, \`f"{x:>8}"\` right-align karta hai, \`f"{v:.2f}"\` decimals fix karta hai, \`f"{d:02d}"\` zeros se pad karta hai.`),
  warn(`Joining items with a separator is only reversible if the separator can't appear inside an item. Length-prefix encoding ("5#hello") avoids that problem completely.`,
    `Items ko separator se jodna tabhi ulta ho sakta hai jab separator item ke andar na aa sake. Length-prefix encoding ("5#hello") is dikkat ko poori tarah hata deti hai.`),

  quiz(
    mcq('Why must an RLE decoder read several digits after a letter?', 'RLE decoder ko letter ke baad kai digits kyun padhne chahiye?', [['Run lengths can be 10 or more', 'Run lambaiyan 10 ya zyada ho sakti hain'], ['To skip spaces', 'Spaces chhodne'], ['Letters can be digits', 'Letters digits ho sakte hain']], 0, '"c10" is ten c\'s.', '"c10" das c hain.'),
    mcq('Which encoding of a list of strings is always reversible?', 'Strings ki list ki kaunsi encoding hamesha ulti ho sakti hai?', [['Length-prefix, e.g. "3#abc2#de"', 'Length-prefix, jaise "3#abc2#de"'], ['Join with commas', 'Commas se jodo'], ['Join with spaces', 'Spaces se jodo']], 0, 'The length tells exactly where each item ends.', 'Lambai batati hai item kahan khatam hota hai.'),
    out('print(f"{1234567:,}", f"{7:03d}", f"{3.14159:.2f}")', '1,234,567 007 3.14', 'Formatting specs.', 'Formatting specs.'),
    out('print("a.b.c".split(".", 1), "2026-12-18".split("-")[::-1])', "['a', 'b.c'] ['18', '12', '2026']", 'maxsplit and reversing.', 'maxsplit aur ulta karna.'),
  ),

  h('Practice: encode, decode, compress', 'Practice: encode, decode, compress'),
  fn({ en: 'Run-length encode `s`: each maximal run becomes the letter followed by its length ("aaabcc" → "a3b1c2").', hi: '`s` ko run-length encode karo: har poori run letter aur uski lambai ban jaaye ("aaabcc" → "a3b1c2").', sig: 'rle_encode(s)', one: true,
    sol: c`def rle_encode(s):
    out, i = [], 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        out.append(f"{s[i]}{j - i}")
        i = j
    return "".join(out)`, ref: c`from itertools import groupby

def rle_encode(s):
    return "".join(f"{k}{len(list(g))}" for k, g in groupby(s))`, gen: '"".join(ch * R.randint(1, 12) for ch in rand_str(R, R.randint(0, 5), "abc"))', ex: ['rle_encode("aaabcc") == "a3b1c2"', 'rle_encode("") == ""'] }),
  fn({ en: 'Decode a run-length string made of letter + count pairs (counts can have several digits): "a3b1c12" → "aaab" + 12 c\'s.', hi: 'Letter + count jodon se bani run-length string decode karo (counts mein kai digits ho sakte hain): "a3b1c12" → "aaab" + 12 c.', sig: 'rle_decode(code)', one: true,
    sol: c`def rle_decode(code):
    out, i = [], 0
    while i < len(code):
        ch, j = code[i], i + 1
        while j < len(code) and code[j].isdigit():
            j += 1
        out.append(ch * int(code[i + 1:j]))
        i = j
    return "".join(out)`, ref: c`import re

def rle_decode(code):
    return "".join(ch * int(n) for ch, n in re.findall(r"(\D)(\d+)", code))`, gen: '"".join(R.choice("abc") + str(R.randint(1, 15)) for _ in range(R.randint(0, 5)))', ex: ['rle_decode("a3b1c2") == "aaabcc"', 'rle_decode("z12") == "z" * 12'] }),
  fn({ en: 'Compress the list of characters **in place**: each run becomes the character, followed by the count digits if the run is longer than 1 ("a","a","b","c","c","c" → "a","2","b","c","3"). Finish with `del chars[w:]` and return w.', hi: 'Characters ki list ko **jagah par** compress karo: har run character ban jaaye, aur run 1 se lambi ho to count ke digits ("a","a","b","c","c","c" → "a","2","b","c","3"). Aakhir mein `del chars[w:]` karke w return karo.', sig: 'compress(chars)', one: true, mutate: 0,
    sol: c`def compress(chars):
    w = i = 0
    while i < len(chars):
        j = i
        while j < len(chars) and chars[j] == chars[i]:
            j += 1
        chars[w] = chars[i]
        w += 1
        if j - i > 1:
            for d in str(j - i):
                chars[w] = d
                w += 1
        i = j
    del chars[w:]
    return w`, ref: c`from itertools import groupby

def compress(chars):
    out = []
    for k, g in groupby(chars):
        n = len(list(g))
        out.append(k)
        if n > 1:
            out.extend(str(n))
    chars[:] = out
    return len(out)`, gen: 'list("".join(ch * R.randint(1, 12) for ch in rand_str(R, R.randint(1, 4), "abc")))', ex: ['compress([\'c\', \'c\', \'c\', \'c\', \'c\', \'c\', \'c\']) == [\'c\', \'7\']', 'compress([\'b\', \'b\', \'b\']) == [\'b\', \'3\']'] }),
  fn({ en: 'countAndSay(1) = "1"; each next term reads the previous one aloud in runs ("21" is "one 2, one 1" → "1211"). Return the n-th term.', hi: 'countAndSay(1) = "1"; har agla term pichhle ko runs mein bolkar padhta hai ("21" matlab "ek 2, ek 1" → "1211"). n-va term return karo.', sig: 'count_and_say(n)', one: true,
    sol: c`def count_and_say(n):
    s = "1"
    for _ in range(n - 1):
        out, i = [], 0
        while i < len(s):
            j = i
            while j < len(s) and s[j] == s[i]:
                j += 1
            out.append(f"{j - i}{s[i]}")
            i = j
        s = "".join(out)
    return s`, ref: c`from itertools import groupby

def count_and_say(n):
    s = "1"
    for _ in range(n - 1):
        s = "".join(f"{len(list(g))}{k}" for k, g in groupby(s))
    return s`, gen: 'R.randint(1, 15)', ex: ['count_and_say(13) == \'1321132132111213122112311311222113111221131221\'', 'count_and_say(10) == \'13211311123113112211\''] }),
  cls({ name: 'StringCodec', en: '`encode(strs)` turns a list of strings into one string using **length-prefix** format: for each item write its length, a "#", then the item ("3#abc0#2#de"). `decode(s)` reverses it. Items may contain "#" and digits.', hi: '`encode(strs)` strings ki list ko **length-prefix** format se ek string banaye: har item ke liye uski lambai, "#", phir item ("3#abc0#2#de"). `decode(s)` ulta kare. Items mein "#" aur digits ho sakte hain.',
    starter: c`class StringCodec:
    def encode(self, strs):
        pass

    def decode(self, s):
        pass
`,
    sol: c`class StringCodec:
    def encode(self, strs):
        return "".join(f"{len(w)}#{w}" for w in strs)

    def decode(self, s):
        out, i = [], 0
        while i < len(s):
            j = s.index("#", i)          # the length ends at the first #
            size = int(s[i:j])
            out.append(s[j + 1:j + 1 + size])
            i = j + 1 + size
        return out`,
    ops: '[[(), ("encode", ["abc", "", "de"]), ("decode", "3#abc0#2#de"), ("decode", "4#a#1b")]]', gen: '(lambda words: [(), ("encode", words), ("decode", "".join(f"{len(w)}#{w}" for w in words))])([rand_str(R, R.randint(0, 4), "a#1 ") for _ in range(R.randint(0, 5))])', n: 30 }),
  fn({ en: 'Write `s` in a zigzag on `num_rows` rows (down, then diagonally up, repeating) and return the rows read left to right, top to bottom.', hi: '`s` ko `num_rows` rows par zigzag mein likho (neeche, phir tirchha upar, dohraate hue) aur rows ko left se right, upar se neeche padh kar return karo.', sig: 'zigzag_convert(s, num_rows)',
    sol: c`def zigzag_convert(s, num_rows):
    if num_rows == 1 or num_rows >= len(s):
        return s
    rows = [[] for _ in range(num_rows)]
    r, step = 0, 1
    for ch in s:
        rows[r].append(ch)
        if r == 0:
            step = 1
        elif r == num_rows - 1:
            step = -1
        r += step
    return "".join("".join(row) for row in rows)`, ref: c`def zigzag_convert(s, num_rows):
    if num_rows == 1:
        return s
    cycle = 2 * num_rows - 2
    def row_of(i):
        k = i % cycle
        return k if k < num_rows else cycle - k
    return "".join(ch for _, _, ch in sorted((row_of(i), i, ch) for i, ch in enumerate(s)))`, gen: '(rand_str(R, R.randint(1, 15), "abcdefgh"), R.randint(1, 5))', ex: ['zigzag_convert(\'ccfgfcbadhhdcce\', 3) == \'cfdccgcahdcfbhe\'', 'zigzag_convert(\'gfgbehebef\', 5) == \'gefbfgebhe\''] }),

  h('Practice: parsing and validating', 'Practice: parsing aur validating'),
  fn({ en: 'Implement atoi: skip leading spaces, read an optional sign, read digits until a non-digit, and clamp to [−2³¹, 2³¹ − 1]. Return 0 if no digits are read. Don\'t call `int` on the whole string.', hi: 'atoi banao: aage ke spaces chhodo, optional sign padho, non-digit tak digits padho, aur [−2³¹, 2³¹ − 1] mein clamp karo. Koi digit na padha jaaye to 0. Poori string par `int` mat lagao.', sig: 'my_atoi(s)', one: true,
    sol: c`def my_atoi(s):
    i, n = 0, len(s)
    while i < n and s[i] == " ":
        i += 1
    sign = 1
    if i < n and s[i] in "+-":
        sign = -1 if s[i] == "-" else 1
        i += 1
    value = 0
    while i < n and s[i].isdigit():
        value = value * 10 + ord(s[i]) - 48
        i += 1
    return max(-2**31, min(2**31 - 1, sign * value))`, ref: c`import re

def my_atoi(s):
    m = re.match(r" *([+-]?\d+)", s)
    if not m:
        return 0
    return max(-2**31, min(2**31 - 1, int(m.group(1))))`, gen: 'R.choice([" " * R.randint(0, 2), ""]) + R.choice(["", "+", "-", "+-"]) + rand_str(R, R.randint(0, 12), "0123456789") + R.choice(["", "abc", " 12", "."])', ex: ['my_atoi(\'  -05466438210abc\') == -2147483648', 'my_atoi(\'+381304854079.\') == 2147483647'] }),
  fn({ en: 'Return "IPv4", "IPv6" or "Neither". IPv4: four decimal parts 0–255 with no leading zeros, separated by dots. IPv6: eight parts of 1–4 hexadecimal digits (either case), separated by colons.', hi: '"IPv4", "IPv6" ya "Neither" return karo. IPv4: dots se alag chaar decimal hisse 0–255, aage zeros ke bina. IPv6: colons se alag aath hisse, har ek mein 1–4 hexadecimal digits (kisi bhi case mein).', sig: 'valid_ip_address(query_ip)', one: true,
    sol: c`def valid_ip_address(query_ip):
    def v4(part):
        return part.isdigit() and part.isascii() and len(part) <= 3 and (part == "0" or part[0] != "0") and int(part) <= 255
    def v6(part):
        return 1 <= len(part) <= 4 and all(ch in "0123456789abcdefABCDEF" for ch in part)
    if query_ip.count(".") == 3 and all(v4(p) for p in query_ip.split(".")):
        return "IPv4"
    if query_ip.count(":") == 7 and all(v6(p) for p in query_ip.split(":")):
        return "IPv6"
    return "Neither"`, ref: c`import re

def valid_ip_address(query_ip):
    part4 = r"(25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)"
    if re.fullmatch(r"(" + part4 + r"\.){3}" + part4, query_ip):
        return "IPv4"
    if re.fullmatch(r"([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}", query_ip):
        return "IPv6"
    return "Neither"`, gen: 'R.choice([".".join(R.choice(["0", "1", "01", "255", "256", "99", "", "a"]) for _ in range(R.choice([3, 4, 4, 4, 5]))), ":".join(R.choice(["2001", "0db8", "85a3", "0", "", "abcde", "G1", "FFFF"]) for _ in range(R.choice([7, 8, 8, 9])))])', ex: ['valid_ip_address(\'2001:abcde:2001:85a3:85a3:G1:0:0db8\') == \'Neither\'', 'valid_ip_address(\'99.99.255.255\') == \'IPv4\''] }),
  fn({ en: 'Compare version strings like "1.01" and "1.001" part by part as integers (missing parts count as 0). Return −1, 0 or 1.', hi: '"1.01" aur "1.001" jaise version strings ko hisse dar hisse integers ki tarah compare karo (gaayab hisse 0 maane jaate hain). −1, 0 ya 1 return karo.', sig: 'compare_version(version1, version2)',
    sol: c`def compare_version(version1, version2):
    a = list(map(int, version1.split(".")))
    b = list(map(int, version2.split(".")))
    n = max(len(a), len(b))
    a += [0] * (n - len(a))
    b += [0] * (n - len(b))
    return (a > b) - (a < b)`, gen: '(".".join(str(R.randint(0, 3)).zfill(R.randint(1, 3)) for _ in range(R.randint(1, 4))), ".".join(str(R.randint(0, 3)).zfill(R.randint(1, 3)) for _ in range(R.randint(1, 4))))', ex: ['compare_version(\'001.03.002.001\', \'000.001.000.001\') == 1', 'compare_version(\'01.000\', \'003.003.1.03\') == -1'] }),
  fn({ en: 'In the local name (before "@"), dots are ignored and everything after a "+" is ignored; the domain is kept as is. Return how many different addresses actually receive mail.', hi: 'Local name ("@" se pehle) mein dots ignore hote hain aur "+" ke baad ka sab ignore; domain waisa hi rehta hai. Kitne alag addresses asal mein mail paate hain.', sig: 'num_unique_emails(emails)', one: true,
    sol: c`def num_unique_emails(emails):
    seen = set()
    for e in emails:
        local, domain = e.split("@")
        local = local.split("+")[0].replace(".", "")
        seen.add(local + "@" + domain)
    return len(seen)`, gen: '[R.choice(["test.email", "test.e.mail", "testemail", "a", "b.c"]) + R.choice(["", "+alex", "+x.y"]) + "@" + R.choice(["mailbox.in", "mail.box.in"]) for _ in range(R.randint(1, 6))]', ex: ['num_unique_emails([\'testemail@mailbox.in\', \'a@mail.box.in\']) == 2', 'num_unique_emails([\'b.c+x.y@mail.box.in\']) == 1'] }),
  fn({ en: 'Return the integer n ≥ 0 as a string with a dot "." as the thousands separator (1234567 → "1.234.567"), grouping digits from the right yourself (no format spec).', hi: 'Integer n ≥ 0 ko string banao jisme hazaar ka separator dot "." ho (1234567 → "1.234.567"), digits ko right se khud group karte hue (format spec nahi).', sig: 'thousand_separator(n)', one: true, forbid: [':,', 'format'],
    sol: c`def thousand_separator(n):
    s = str(n)
    groups = []
    while len(s) > 3:
        groups.append(s[-3:])
        s = s[:-3]
    groups.append(s)
    return ".".join(reversed(groups))`, ref: c`def thousand_separator(n):
    return f"{n:,}".replace(",", ".")`, gen: 'R.randint(0, 10**R.randint(1, 12))', ex: ['thousand_separator(184935418221) == \'184.935.418.221\'', 'thousand_separator(8564165744) == \'8.564.165.744\''] }),
  fn({ en: 'Remove the dashes from `s`, uppercase it, and regroup it with dashes so every group has exactly k characters except possibly the **first**, which may be shorter (but not empty).', hi: '`s` se dashes hatao, uppercase karo, aur dashes se dobara group karo taaki har group mein bilkul k characters hon, sivaye shaayad **pehle** ke, jo chhota ho sakta hai (khaali nahi).', sig: 'license_key_formatting(s, k)',
    sol: c`def license_key_formatting(s, k):
    raw = s.replace("-", "").upper()
    first = len(raw) % k or k
    groups = [raw[:first]] if raw else []
    for i in range(first, len(raw), k):
        groups.append(raw[i:i + k])
    return "-".join(groups)`, ref: c`def license_key_formatting(s, k):
    raw = s.replace("-", "").upper()[::-1]
    return "-".join(raw[i:i + k] for i in range(0, len(raw), k))[::-1]`, gen: '(rand_str(R, R.randint(1, 14), "ab2-c-"), R.randint(1, 4))', ex: ['license_key_formatting(\'ab-2a22ba-bbba\', 1) == \'A-B-2-A-2-2-B-A-B-B-B-A\'', 'license_key_formatting(\'c-c---2c2aa\', 4) == \'CC2-C2AA\''] }),
  fn({ en: 'Remove spaces and dashes, then group the digits in blocks of 3 from the left until 4 or fewer remain: 4 left → two blocks of 2; 3 → one block; 2 → one block. Join with dashes.', hi: 'Spaces aur dashes hatao, phir digits ko left se 3 ke blocks mein group karo jab tak 4 ya kam na bachein: 4 bache → 2 ke do blocks; 3 → ek block; 2 → ek block. Dashes se jodo.', sig: 'reformat_number(number)', one: true,
    sol: c`def reformat_number(number):
    d = number.replace(" ", "").replace("-", "")
    blocks = []
    while len(d) > 4:
        blocks.append(d[:3])
        d = d[3:]
    if len(d) == 4:
        blocks += [d[:2], d[2:]]
    else:
        blocks.append(d)
    return "-".join(blocks)`, gen: 'rand_str(R, R.randint(2, 14), "0123456789 -").strip(" -") or "12"', ex: ['reformat_number(\'82495418381170\') == \'824-954-183-811-70\'', 'reformat_number(\'0-43-54 8 90\') == \'043-548-90\''] }),
  fn({ en: 'Redistribute all spaces of `text` so that the gaps between words are equal and as large as possible; extra spaces go at the end. (With one word, all spaces go at the end.)', hi: '`text` ke saare spaces aise baanto ki words ke beech ke gap barabar aur jitne ho sake bade hon; bache spaces aakhir mein. (Ek word ho to saare spaces aakhir mein.)', sig: 'reorder_spaces(text)', one: true,
    sol: c`def reorder_spaces(text):
    words = text.split()
    spaces = text.count(" ")
    if len(words) == 1:
        return words[0] + " " * spaces
    gap, extra = divmod(spaces, len(words) - 1)
    return (" " * gap).join(words) + " " * extra`, gen: '(lambda ws: "".join(" " * R.randint(0, 3) + w for w in ws) + " " * R.randint(0, 3))([rand_str(R, R.randint(1, 4), "ab") for _ in range(R.randint(1, 4))])', ex: ['reorder_spaces(\'   abaa   bbaa   bbbb\') == \'abaa    bbaa    bbbb \'', 'reorder_spaces(\'  aabaabbb \') == \'aabaabbb   \''] }),
  fn({ en: 'A token is valid if: it has no digits; at most one hyphen, which must be surrounded by lowercase letters; at most one punctuation mark (! . ,) which must be at the end. Count valid tokens (split on spaces).', hi: 'Token valid hai agar: usme koi digit na ho; zyada se zyada ek hyphen, jo lowercase letters se ghira ho; zyada se zyada ek punctuation (! . ,) jo aakhir mein ho. Valid tokens gino (spaces par todkar).', sig: 'count_valid_words(sentence)', one: true,
    sol: c`def count_valid_words(sentence):
    def valid(tok):
        if any(ch.isdigit() for ch in tok):
            return False
        for i, ch in enumerate(tok):
            if ch in "!.,":
                if i != len(tok) - 1:
                    return False
            elif ch == "-":
                if tok.count("-") > 1 or i == 0 or i == len(tok) - 1:
                    return False
                if not (tok[i - 1].isalpha() and tok[i + 1].isalpha()):
                    return False
        return True
    return sum(valid(t) for t in sentence.split())`, ref: c`import re

def count_valid_words(sentence):
    pat = re.compile(r"[a-z]*([a-z]-[a-z]+)?[!.,]?")
    return sum(1 for t in sentence.split() if pat.fullmatch(t))`, gen: '" ".join(R.choice(["cat", "a-b", "-ab", "ab-", "a-b-c", "hi!", "h!i", "a1", "!", "x,", "go.", "a-b."]) for _ in range(R.randint(1, 6)))', ex: ['count_valid_words(\'cat cat a-b-c a-b. ab- a-b-c\') == 3', 'count_valid_words(\'a-b ab- h!i -ab go. ab-\') == 2'] }),
  fn({ en: 'Convert a date like "20th Oct 2052" (day with st/nd/rd/th, month abbreviation, year) to "2052-10-20".', hi: '"20th Oct 2052" jaisi date (st/nd/rd/th wala din, month ka chhota naam, saal) ko "2052-10-20" banao.', sig: 'reformat_date(date)', one: true,
    sol: c`def reformat_date(date):
    months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    day, month, year = date.split()
    return f"{year}-{months.index(month) + 1:02d}-{int(day[:-2]):02d}"`, gen: '(lambda d: f"{d}{\'th\' if 11 <= d <= 13 else {1: \'st\', 2: \'nd\', 3: \'rd\'}.get(d % 10, \'th\')} {R.choice([\'Jan\', \'Feb\', \'Mar\', \'Oct\', \'Dec\'])} {R.randint(1900, 2100)}")(R.randint(1, 31))', ex: ['reformat_date(\'17th Dec 2067\') == \'2067-12-17\'', 'reformat_date(\'6th Jan 1917\') == \'1917-01-06\''] }),
  fn({ en: 'Given "YYYY-MM-DD", return the day number within the year (Gregorian leap years: divisible by 4 and not by 100, or divisible by 400). No `datetime`.', hi: '"YYYY-MM-DD" diya hai, saal ke andar din ka number return karo (Gregorian leap years: 4 se divisible aur 100 se nahi, ya 400 se divisible). `datetime` nahi.', sig: 'day_of_year(date)', one: true, forbid: ['datetime', 'calendar', 'strptime'],
    sol: c`def day_of_year(date):
    y, m, d = map(int, date.split("-"))
    days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    if y % 4 == 0 and (y % 100 != 0 or y % 400 == 0):
        days[1] = 29
    return sum(days[:m - 1]) + d`, ref: c`import datetime

def day_of_year(date):
    return datetime.date.fromisoformat(date).timetuple().tm_yday`, gen: '(lambda y, m: f"{y:04d}-{m:02d}-{R.randint(1, 28):02d}")(R.choice([1900, 2000, 2019, 2020, 2024, 2100]), R.randint(1, 12))', ex: ['day_of_year(\'1900-04-15\') == 105', 'day_of_year(\'2000-12-17\') == 352'] }),
  fn({ en: 'Return the weekday name ("Sunday" … "Saturday") of a date in 1971–2100 by counting days from a known date (1 Jan 1971 was a Friday). No `datetime`.', hi: '1971–2100 ki date ka weekday naam ("Sunday" … "Saturday"), ek jaani hui date se din gin kar (1 Jan 1971 Friday tha). `datetime` nahi.', sig: 'day_of_the_week(day, month, year)', forbid: ['datetime', 'calendar'],
    sol: c`def day_of_the_week(day, month, year):
    names = ["Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"]
    def leap(y):
        return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
    days = sum(366 if leap(y) else 365 for y in range(1971, year))
    month_days = [31, 29 if leap(year) else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    days += sum(month_days[:month - 1]) + day - 1
    return names[days % 7]`, ref: c`import datetime

def day_of_the_week(day, month, year):
    return datetime.date(year, month, day).strftime("%A")`, gen: '(R.randint(1, 28), R.randint(1, 12), R.randint(1971, 2100))', ex: ['day_of_the_week(17, 10, 2018) == \'Wednesday\'', 'day_of_the_week(12, 11, 2015) == \'Thursday\''] }),
  fn({ en: 'The sentence contains words and positive numbers (no leading zeros). Return `True` if the numbers are strictly increasing from left to right.', hi: 'Sentence mein words aur positive numbers hain (aage zeros nahi). Agar numbers left se right strictly badhte hon to `True`.', sig: 'are_numbers_ascending(s)', one: true,
    sol: c`def are_numbers_ascending(s):
    nums = [int(t) for t in s.split() if t.isdigit()]
    return all(a < b for a, b in zip(nums, nums[1:]))`, gen: '" ".join(R.choice(["a", "box", str(R.randint(1, 20))]) for _ in range(R.randint(1, 8)))', ex: ['are_numbers_ascending(\'box box box box box 14 box 19\') is True', 'are_numbers_ascending(\'14 4 box 13 6 a a a\') is False'] }),
  fn({ en: 'The value of a string is its number if it consists of digits only, otherwise its length. Return the maximum value.', hi: 'String ki value uska number hai agar wo sirf digits ho, warna uski lambai. Maximum value return karo.', sig: 'maximum_value(strs)', one: true,
    sol: c`def maximum_value(strs):
    return max(int(s) if s.isdigit() else len(s) for s in strs)`, gen: '[R.choice([str(R.randint(0, 999)).zfill(R.randint(1, 4)), rand_str(R, R.randint(1, 5), "ab1")]) for _ in range(R.randint(1, 5))]', ex: ['maximum_value([\'720\', \'bab1\', \'b11b\', \'ab11\', \'11b11\']) == 720', 'maximum_value([\'a1b1\', \'0088\', \'588\']) == 588'] }),
  fn({ en: 'A word is a price if it is "$" followed by digits only. Apply the discount percentage to every price, writing it with exactly two decimals ("$1.00"); other words stay. Return the sentence.', hi: 'Word price hai agar wo "$" ke baad sirf digits ho. Har price par discount percentage lagao, bilkul do decimals ke saath ("$1.00"); baaki words waise hi. Sentence return karo.', sig: 'discount_prices(sentence, discount)',
    sol: c`def discount_prices(sentence, discount):
    out = []
    for w in sentence.split(" "):
        if len(w) > 1 and w[0] == "$" and w[1:].isdigit():
            w = "$" + f"{int(w[1:]) * (100 - discount) / 100:.2f}"
        out.append(w)
    return " ".join(out)`, gen: '(" ".join(R.choice(["there", "$1", "$2", "$", "$3$", "$10", "a$5", "$100"]) for _ in range(R.randint(1, 6))), R.choice([0, 10, 50, 100, 25]))', ex: ['discount_prices(\'$2 $10 $1 there\', 10) == \'$1.80 $9.00 $0.90 there\'', 'discount_prices(\'$3$ $3$ $\', 25) == \'$3$ $3$ $\''] }),
  fn({ en: 'Replace the HTML entities &quot; &apos; &amp; &gt; &lt; &frasl; by " \' & > < / in one left-to-right pass (so "&amp;gt;" becomes "&gt;", not ">").', hi: 'HTML entities &quot; &apos; &amp; &gt; &lt; &frasl; ko " \' & > < / se ek left-se-right pass mein badlo (taaki "&amp;gt;" ban jaaye "&gt;", ">" nahi).', sig: 'entity_parser(text)', one: true,
    sol: c`def entity_parser(text):
    table = {"&quot;": '"', "&apos;": "'", "&amp;": "&", "&gt;": ">", "&lt;": "<", "&frasl;": "/"}
    out, i = [], 0
    while i < len(text):
        if text[i] == "&":
            for ent, ch in table.items():
                if text.startswith(ent, i):
                    out.append(ch)
                    i += len(ent)
                    break
            else:
                out.append("&")
                i += 1
        else:
            out.append(text[i])
            i += 1
    return "".join(out)`, ref: c`import re

def entity_parser(text):
    table = {"&quot;": '"', "&apos;": "'", "&amp;": "&", "&gt;": ">", "&lt;": "<", "&frasl;": "/"}
    return re.sub(r"&(quot|apos|amp|gt|lt|frasl);", lambda m: table[m.group(0)], text)`, gen: '"".join(R.choice(["&amp;", "&gt;", "&lt;", "x", "&", "&quot;", "gt;", "&frasl;", " "]) for _ in range(R.randint(1, 8)))', ex: ['entity_parser(\'&lt;x&amp;&quot;gt;xgt;&frasl;\') == \'<x&"gt;xgt;/\'', 'entity_parser(\'&amp;gt;&lt;&lt;\') == \'&gt;<<\''] }),
  fn({ en: 'Return a list of strings for 1..n: "FizzBuzz" for multiples of 15, "Fizz" for 3, "Buzz" for 5, otherwise the number.', hi: '1..n ke liye strings ki list: 15 ke multiples ke liye "FizzBuzz", 3 ke liye "Fizz", 5 ke liye "Buzz", warna number.', sig: 'fizz_buzz(n)', one: true,
    sol: c`def fizz_buzz(n):
    out = []
    for i in range(1, n + 1):
        s = ("Fizz" if i % 3 == 0 else "") + ("Buzz" if i % 5 == 0 else "")
        out.append(s or str(i))
    return out`, gen: 'R.randint(1, 40)', ex: ['fizz_buzz(7) == [\'1\', \'2\', \'Fizz\', \'4\', \'Buzz\', \'Fizz\', \'7\']', 'fizz_buzz(4) == [\'1\', \'2\', \'Fizz\', \'4\']'] }),
  fn({ en: 'Count non-empty substrings with equal numbers of consecutive 0s and 1s where all 0s and all 1s are grouped ("0011", "01"). Using run lengths, each adjacent pair of runs a, b contributes min(a, b).', hi: 'Wo non-empty substrings gino jinme lagaatar 0s aur 1s barabar hon aur saare 0s aur saare 1s ek group mein hon ("0011", "01"). Run lengths se, runs ki har padosi jodi a, b min(a, b) jodti hai.', sig: 'count_binary_substrings(s)', one: true,
    sol: c`def count_binary_substrings(s):
    prev, cur, total = 0, 1, 0
    for i in range(1, len(s)):
        if s[i] == s[i - 1]:
            cur += 1
        else:
            total += min(prev, cur)
            prev, cur = cur, 1
    return total + min(prev, cur)`, ref: c`import re

def count_binary_substrings(s):
    n = len(s)
    count = 0
    for i in range(n):
        for j in range(i + 2, n + 1, 2):
            t = s[i:j]
            h = len(t) // 2
            if (t[:h] == "0" * h and t[h:] == "1" * h) or (t[:h] == "1" * h and t[h:] == "0" * h):
                count += 1
    return count`, gen: 'rand_str(R, R.randint(1, 14), "01")', ex: ['count_binary_substrings(\'10001011010101\') == 10', 'count_binary_substrings(\'00100001110101\') == 9'] }),
  fn({ en: 'Fully justify the words into lines of exactly `max_width` characters: greedily pack words; spread extra spaces as evenly as possible between words (left gaps get more); a line with one word and the **last line** are left-justified and padded with spaces.', hi: 'Words ko bilkul `max_width` characters ki lines mein poori tarah justify karo: greedy tareeke se words bharo; extra spaces words ke beech jitna ho sake barabar baanto (left ke gaps ko zyada); ek word wali line aur **aakhri line** left-justified aur spaces se padded.', sig: 'full_justify(words, max_width)',
    sol: c`def full_justify(words, max_width):
    lines, i = [], 0
    while i < len(words):
        j, length = i, 0
        while j < len(words) and length + len(words[j]) + (j - i) <= max_width:
            length += len(words[j])
            j += 1
        line_words = words[i:j]
        gaps = j - i - 1
        if j == len(words) or gaps == 0:          # last line or single word
            line = " ".join(line_words)
            line += " " * (max_width - len(line))
        else:
            spaces = max_width - length
            each, extra = divmod(spaces, gaps)
            line = ""
            for k, w in enumerate(line_words[:-1]):
                line += w + " " * (each + (1 if k < extra else 0))
            line += line_words[-1]
        lines.append(line)
        i = j
    return lines`, gen: '(lambda W: ([rand_str(R, R.randint(1, W), "abc") for _ in range(R.randint(1, 8))], W))(R.randint(3, 10))', ex: ['full_justify([\'b\', \'ab\', \'acbbca\'], 7) == [\'b    ab\', \'acbbca \']', 'full_justify([\'bcbaaaa\'], 8) == [\'bcbaaaa \']'] }),
);
