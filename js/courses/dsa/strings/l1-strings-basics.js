// DSA › Strings › 1. String fundamentals for algorithms. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('strings-basics', 'Strings for algorithms: immutability, building and character arithmetic', 'Algorithms ke liye strings: immutability, banana aur character arithmetic',
  p(`A Python \`str\` is an **immutable sequence of Unicode characters**. Indexing \`s[i]\` and \`len(s)\` are O(1), slicing \`s[i:j]\` copies j − i characters, and \`x in s\` scans. Because strings can't change, every "modification" creates a new string:

- \`s = s + ch\` inside a loop can cost O(n²) in total (each step may copy everything so far). **Collect pieces in a list and \`"".join(parts)\` once**: O(n).
- To edit characters in place, convert to a list: \`a = list(s)\`, change \`a[i]\`, then \`"".join(a)\`.

**Character arithmetic**: \`ord(ch)\` gives the code point and \`chr(n)\` the character. \`ord(ch) − ord("a")\` maps 'a'..'z' to 0..25, which lets you use a list of 26 counters or shift letters (Caesar cipher). Uppercase letters are 32 code points before lowercase ones in ASCII ('A' = 65, 'a' = 97).

Useful methods (each O(n)): \`split\`, \`join\`, \`strip\`, \`lower\`/\`upper\`, \`startswith\`/\`endswith\`, \`find\`/\`index\`, \`replace\`, \`count\`, \`isdigit\`/\`isalpha\`/\`isalnum\`. Comparisons \`<\`, \`==\` are lexicographic, character by character.

Strings are the data of search engines, compilers, DNA analysis, chat apps and every NLP model (tokenisers split text into pieces before a model sees it), so string skills come up constantly in interviews.`,
    `Python \`str\` **Unicode characters ki immutable sequence** hai. Indexing \`s[i]\` aur \`len(s)\` O(1) hain, slicing \`s[i:j]\` j − i characters copy karta hai, aur \`x in s\` scan karta hai. Kyunki strings badal nahi sakti, har "badlaav" nayi string banata hai:

- Loop ke andar \`s = s + ch\` kul O(n²) le sakta hai (har kadam ab tak ka sab copy kar sakta hai). **Tukde list mein ikattha karo aur ek baar \`"".join(parts)\`**: O(n).
- Characters jagah par badalne ke liye list banao: \`a = list(s)\`, \`a[i]\` badlo, phir \`"".join(a)\`.

**Character arithmetic**: \`ord(ch)\` code point deta hai aur \`chr(n)\` character. \`ord(ch) − ord("a")\` 'a'..'z' ko 0..25 par le jaata hai, jisse 26 counters ki list use kar sakte ho ya letters khiskaa sakte ho (Caesar cipher). ASCII mein uppercase letters lowercase se 32 code points pehle hain ('A' = 65, 'a' = 97).

Kaam ke methods (har ek O(n)): \`split\`, \`join\`, \`strip\`, \`lower\`/\`upper\`, \`startswith\`/\`endswith\`, \`find\`/\`index\`, \`replace\`, \`count\`, \`isdigit\`/\`isalpha\`/\`isalnum\`. Comparisons \`<\`, \`==\` lexicographic hain, character dar character.

Strings search engines, compilers, DNA analysis, chat apps aur har NLP model ka data hain (tokenisers text ko model se pehle tukdon mein todte hain), isliye string skills interviews mein baar-baar aati hain.`),

  h('Build with a list, join once', 'List se banao, ek baar join karo'),
  ex('Reversing the words of a sentence', 'Sentence ke words ulte karna', c`def reverse_words(s):
    words = s.split()            # split() with no argument drops extra spaces
    return " ".join(reversed(words))

def reverse_words_manual(s):
    words, i, n = [], 0, len(s)
    while i < n:
        while i < n and s[i] == " ":
            i += 1               # skip spaces
        j = i
        while j < n and s[j] != " ":
            j += 1               # find the end of the word
        if i < j:
            words.append(s[i:j])
        i = j
    out = []
    for w in reversed(words):
        out.append(w)            # collect pieces...
    return " ".join(out)         # ...and join once

print(reverse_words("  the sky   is blue "), "|", reverse_words_manual("a good   example"))`,
    `- \`s.split()\` (no argument) splits on any run of whitespace and ignores leading/trailing spaces, which is exactly what most text problems want.
- The manual version shows the two-pointer scan that \`split\` does internally: skip spaces, mark a word, repeat.
- Pieces go into a list and \`" ".join\` builds the result in one O(n) pass.`,
    `- \`s.split()\` (bina argument) whitespace ki kisi bhi line par todta hai aur shuru/aakhir ke spaces ignore karta hai, jo zyaadatar text problems ko chahiye.
- Manual version wo two-pointer scan dikhata hai jo \`split\` andar karta hai: spaces chhodo, word mark karo, dohrao.
- Tukde list mein jaate hain aur \`" ".join\` ek O(n) pass mein result banata hai.`),
  ex('Grade-school addition on digit strings', 'Digit strings par school wala jod', c`def add_strings(a, b):
    i, j, carry = len(a) - 1, len(b) - 1, 0
    out = []
    while i >= 0 or j >= 0 or carry:
        d = carry
        if i >= 0:
            d += ord(a[i]) - ord("0")    # digit character -> number
            i -= 1
        if j >= 0:
            d += ord(b[j]) - ord("0")
            j -= 1
        out.append(chr(d % 10 + ord("0")))
        carry = d // 10
    return "".join(reversed(out))

print(add_strings("999", "1"), add_strings("456", "77"))`,
    `- We add from the rightmost digits, exactly as on paper, carrying into the next column. The loop continues while either string has digits **or** a carry is left.
- \`ord(ch) − ord("0")\` converts '7' to 7 without \`int()\`; \`chr(d + ord("0"))\` converts back.
- Digits are appended in reverse order, so we reverse once at the end. Big-number libraries work the same way, just in a larger base.`,
    `- Sabse right ke digits se jodte hain, bilkul kaagaz ki tarah, carry agle column mein. Loop tab tak chalta hai jab tak kisi string mein digits **ya** carry bacha ho.
- \`ord(ch) − ord("0")\` bina \`int()\` ke '7' ko 7 banata hai; \`chr(d + ord("0"))\` wapas.
- Digits ulte kram mein jude hain, isliye aakhir mein ek baar ulta karte hain. Big-number libraries bhi aise hi kaam karti hain, bas bade base mein.`),
  tip(`\`str.maketrans\` + \`translate\` replaces many characters in one pass, \`s[::-1]\` reverses, \`s.isascii()\` checks plain ASCII, and \`f"{n:08b}"\` formats numbers in binary with padding.`,
    `\`str.maketrans\` + \`translate\` ek pass mein kai characters badalta hai, \`s[::-1]\` ulta karta hai, \`s.isascii()\` saada ASCII check karta hai, aur \`f"{n:08b}"\` numbers ko padding ke saath binary mein format karta hai.`),
  warn(`\`s.split(" ")\` (with an explicit space) keeps empty strings for repeated spaces: \`"a  b".split(" ")\` is \`["a", "", "b"]\`. Use \`split()\` unless you really need the empty pieces.`,
    `\`s.split(" ")\` (explicit space ke saath) dohraaye spaces ke liye khaali strings rakhta hai: \`"a  b".split(" ")\` hai \`["a", "", "b"]\`. Jab tak khaali tukde na chahiye, \`split()\` use karo.`),

  quiz(
    mcq('Why is `s += ch` in a long loop risky?', 'Lambe loop mein `s += ch` risky kyun hai?', [['Each step may copy the whole string: O(n²) total', 'Har kadam poori string copy kar sakta hai: kul O(n²)'], ['It raises an error', 'Error deta hai'], ['It changes s in place', 's ko jagah par badalta hai']], 0, 'Strings are immutable.', 'Strings immutable hain.'),
    mcq('ord("d") − ord("a") equals…', 'ord("d") − ord("a") barabar…', ['3', '4', '100', '68'], 0, 'a = 0, b = 1, c = 2, d = 3.', 'a = 0, b = 1, c = 2, d = 3.'),
    out('print("a  b".split(), "a  b".split(" "))', "['a', 'b'] ['a', '', 'b']", 'split() vs split(" ").', 'split() vs split(" ").'),
    out('print(chr(ord("A") + 32), "b" < "ab", "Zebra" < "apple")', 'a False True', 'Comparison is by code point; uppercase comes first.', 'Comparison code point se; uppercase pehle.'),
    out('s = "hello"\na = list(s)\na[0] = "j"\nprint("".join(a), s)', 'jello hello', 'The original string is unchanged.', 'Asli string nahi badli.'),
    out('print("-".join(["2026", "12", "18"]), "  hi  ".strip() + "!")', '2026-12-18 hi!', 'join and strip.', 'join aur strip.'),
  ),

  h('Practice: everyday string operations', 'Practice: roz ke string operations'),
  fn({ en: 'Reverse the order of the words in `s`; words are separated by one or more spaces. Return them joined by single spaces with no leading or trailing spaces.', hi: '`s` ke words ka kram ulta karo; words ek ya zyada spaces se alag hain. Unhe single spaces se jodkar, shuru ya aakhir mein space ke bina return karo.', sig: 'reverse_words(s)', one: true,
    sol: c`def reverse_words(s):
    return " ".join(reversed(s.split()))`, gen: '" ".join(R.choice(["", "the", "sky", "is", "blue"]) for _ in range(R.randint(1, 6))) + R.choice(["", " ", "  "])', ex: ['reverse_words(\'is the the the is sky\') == \'sky is the the the is\'', 'reverse_words(\' blue   the   \') == \'the blue\''] }),
  fn({ en: 'Reverse the characters of every word in the sentence while keeping the word order and the single spaces.', hi: 'Sentence ke har word ke characters ulte karo, words ka kram aur single spaces rakhte hue.', sig: 'reverse_each_word(s)', one: true,
    sol: c`def reverse_each_word(s):
    return " ".join(w[::-1] for w in s.split(" "))`, gen: '" ".join(rand_str(R, R.randint(1, 5), "abcde") for _ in range(R.randint(1, 5)))', ex: ['reverse_each_word(\'adbdb ece bdb dcbb cb\') == \'bdbda ece bdb bbcd bc\'', 'reverse_each_word(\'bca dda dac\') == \'acb add cad\''] }),
  fn({ en: 'Return the length of the last word of `s` (words are separated by spaces; there may be trailing spaces). Scan from the end without `split`.', hi: '`s` ke aakhri word ki lambai (words spaces se alag; aakhir mein spaces ho sakte hain). Bina `split` ke aakhir se scan karo.', sig: 'length_of_last_word(s)', one: true, forbid: ['split'],
    sol: c`def length_of_last_word(s):
    i = len(s) - 1
    while i >= 0 and s[i] == " ":
        i -= 1
    length = 0
    while i >= 0 and s[i] != " ":
        length += 1
        i -= 1
    return length`, ref: c`def length_of_last_word(s):
    return len(s.split()[-1])`, gen: '" ".join(rand_str(R, R.randint(1, 5), "ab") for _ in range(R.randint(1, 4))) + " " * R.randint(0, 3)', ex: ['length_of_last_word(\'bbbaa aaaa baaab aaaab   \') == 5', 'length_of_last_word(\'aabb abbba babaa aaa   \') == 3'] }),
  fn({ en: 'Return the longest common prefix of all strings in the list ("" if none). Compare character by character up to the shortest string.', hi: 'List ki saari strings ka sabse lamba common prefix ("" agar koi nahi). Sabse chhoti string tak character dar character compare karo.', sig: 'longest_common_prefix(strs)', one: true, forbid: ['commonprefix'],
    sol: c`def longest_common_prefix(strs):
    if not strs:
        return ""
    shortest = min(strs, key=len)
    for i, ch in enumerate(shortest):
        if any(s[i] != ch for s in strs):
            return shortest[:i]
    return shortest`, ref: c`import os

def longest_common_prefix(strs):
    return os.path.commonprefix(strs)`, gen: '(lambda base: [base[:R.randint(0, len(base))] + rand_str(R, R.randint(0, 3), "xy") for _ in range(R.randint(1, 5))])(rand_str(R, R.randint(0, 6), "ab"))', ex: ['longest_common_prefix([\'bby\', \'bbaxy\', \'bbaxx\', \'bbyx\', \'bbayx\']) == \'bb\'', 'longest_common_prefix([\'b\', \'xxy\', \'bbbbbxyx\']) == \'\''] }),
  fn({ en: 'Convert uppercase letters A–Z in `s` to lowercase using `ord`/`chr` (no `lower`). Other characters stay the same.', hi: '`s` ke uppercase letters A–Z ko `ord`/`chr` se lowercase banao (`lower` nahi). Baaki characters waise hi rahein.', sig: 'to_lower(s)', one: true, forbid: ['lower', 'casefold', 'swapcase'],
    sol: c`def to_lower(s):
    out = []
    for ch in s:
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) + 32)
        out.append(ch)
    return "".join(out)`, ref: c`def to_lower(s):
    return "".join(ch.lower() if "A" <= ch <= "Z" else ch for ch in s)`, gen: 'rand_str(R, R.randint(0, 12), "aBcDz Z1!")', ex: ['to_lower(\' aDc1!z 11zz\') == \' adc1!z 11zz\'', 'to_lower(\'BzDZZ1c11Bc\') == \'bzdzz1c11bc\''] }),
  fn({ en: 'Return the IP address with every "." replaced by "[.]".', hi: 'IP address mein har "." ko "[.]" se badal kar return karo.', sig: 'defang_ip(address)', one: true,
    sol: c`def defang_ip(address):
    return address.replace(".", "[.]")`, gen: '".".join(str(R.randint(0, 255)) for _ in range(4))', ex: ['defang_ip(\'221.235.132.249\') == \'221[.]235[.]132[.]249\'', 'defang_ip(\'77.37.78.46\') == \'77[.]37[.]78[.]46\''] }),
  fn({ en: 'The command contains "G", "()" and "(al)". Interpret "G" as "G", "()" as "o" and "(al)" as "al", and return the result.', hi: 'Command mein "G", "()" aur "(al)" hain. "G" ko "G", "()" ko "o" aur "(al)" ko "al" samjho aur result return karo.', sig: 'interpret(command)', one: true,
    sol: c`def interpret(command):
    out, i = [], 0
    while i < len(command):
        if command[i] == "G":
            out.append("G")
            i += 1
        elif command.startswith("()", i):
            out.append("o")
            i += 2
        else:
            out.append("al")
            i += 4
    return "".join(out)`, ref: c`def interpret(command):
    return command.replace("()", "o").replace("(al)", "al")`, gen: '"".join(R.choice(["G", "()", "(al)"]) for _ in range(R.randint(1, 6)))', ex: ['interpret(\'(al)(al)(al)()(al)(al)\') == \'alalaloalal\'', 'interpret(\'G()G(al)()(al)\') == \'GoGaloal\''] }),
  fn({ en: 'Return the maximum number of words in any one sentence (words separated by single spaces).', hi: 'Kisi ek sentence mein words ki maximum ginti (words single spaces se alag).', sig: 'most_words_found(sentences)', one: true,
    sol: c`def most_words_found(sentences):
    return max(s.count(" ") + 1 for s in sentences)`, gen: '[" ".join(R.choice(["i", "am", "ok"]) for _ in range(R.randint(1, 6))) for _ in range(R.randint(1, 4))]', ex: ['most_words_found([\'am am i ok i\', \'ok i am ok am\', \'ok ok am\']) == 5', 'most_words_found([\'ok\', \'am i i ok ok am\']) == 6'] }),
  fn({ en: 'Return the sentence truncated to its first k words.', hi: 'Sentence ko uske pehle k words tak kaat kar return karo.', sig: 'truncate_sentence(s, k)',
    sol: c`def truncate_sentence(s, k):
    return " ".join(s.split(" ")[:k])`, gen: '(lambda ws: (" ".join(ws), R.randint(1, len(ws))))([R.choice(["Hello", "how", "are", "you"]) for _ in range(R.randint(1, 6))])', ex: ['truncate_sentence(\'Hello Hello Hello Hello you\', 2) == \'Hello Hello\'', 'truncate_sentence(\'you Hello Hello\', 1) == \'you\''] }),
  fn({ en: 'Typing an "i" reverses everything typed so far (the "i" itself is not added); other characters are appended. Return the final text.', hi: '"i" type karne se ab tak type kiya sab ulta ho jaata hai ("i" khud nahi judta); baaki characters judte hain. Aakhri text return karo.', sig: 'final_string(s)', one: true,
    sol: c`def final_string(s):
    out = []
    for ch in s:
        if ch == "i":
            out.reverse()
        else:
            out.append(ch)
    return "".join(out)`, gen: 'rand_str(R, R.randint(1, 12), "abci")', ex: ['final_string(\'baaacccaacbc\') == \'baaacccaacbc\'', 'final_string(\'cciabbiaaaab\') == \'bbaccaaaab\''] }),
  fn({ en: 'Each word of the shuffled sentence ends with its 1-based position (1–9). Return the original sentence.', hi: 'Shuffle kiye sentence ka har word apni 1-based position (1–9) par khatam hota hai. Asli sentence return karo.', sig: 'sort_sentence(s)', one: true,
    sol: c`def sort_sentence(s):
    words = s.split()
    out = [""] * len(words)
    for w in words:
        out[int(w[-1]) - 1] = w[:-1]
    return " ".join(out)`, gen: '(lambda ws: " ".join(R.sample([w + str(i + 1) for i, w in enumerate(ws)], len(ws))))([rand_str(R, R.randint(1, 4), "abcde") for _ in range(R.randint(1, 9))])', ex: ['sort_sentence(\'a6 c5 ba4 aaa3 aadb2 cc1\') == \'cc aadb aaa ba c a\'', 'sort_sentence(\'ad3 deea2 c1\') == \'c deea ad\''] }),
  fn({ en: 'Character s[i] must move to position indices[i]. Return the shuffled string.', hi: 'Character s[i] ko position indices[i] par jaana hai. Shuffle ki hui string return karo.', sig: 'restore_string(s, indices)',
    sol: c`def restore_string(s, indices):
    out = [""] * len(s)
    for ch, i in zip(s, indices):
        out[i] = ch
    return "".join(out)`, gen: '(lambda w: (w, R.sample(range(len(w)), len(w))))(rand_str(R, R.randint(1, 8), "mountain"))', ex: ['restore_string("tainmoun", [4, 5, 6, 7, 0, 1, 2, 3]) == "mountain"', 'restore_string("ba", [1, 0]) == "ab"'] }),
  fn({ en: 'Reverse the part of `word` from index 0 up to and including the first occurrence of `ch`. If ch is absent, return word unchanged.', hi: '`word` ko index 0 se `ch` ki pehli ghatna tak (usko milaakar) ulta karo. ch na ho to word waisa hi return karo.', sig: 'reverse_prefix(word, ch)',
    sol: c`def reverse_prefix(word, ch):
    i = word.find(ch)
    return word[:i + 1][::-1] + word[i + 1:] if i != -1 else word`, gen: '(rand_str(R, R.randint(1, 8), "abcd"), R.choice("abcdz"))', ex: ['reverse_prefix(\'bdbccddd\', \'a\') == \'bdbccddd\'', 'reverse_prefix(\'abbacddd\', \'b\') == \'babacddd\''] }),
  fn({ en: 'Capital usage is right if all letters are capitals, none are, or only the first is. Return `True` if `word` uses capitals right.', hi: 'Capitals sahi hain agar saare letters capital hon, koi na ho, ya sirf pehla ho. Agar `word` capitals sahi use kare to `True`.', sig: 'detect_capital_use(word)', one: true,
    sol: c`def detect_capital_use(word):
    return word.isupper() or word.islower() or (word[0].isupper() and word[1:].islower())`, gen: 'R.choice([rand_str(R, R.randint(1, 6), "aB"), "USA", "notebook", "Google", "FlaG"])', ex: ['detect_capital_use(\'notebook\') is True', 'detect_capital_use(\'BaaBBB\') is False'] }),
  fn({ en: '`s` has even length. Return `True` if its two halves contain the same number of vowels (a, e, i, o, u in either case).', hi: '`s` ki lambai even hai. Agar uske dono aadhe hisson mein vowels (a, e, i, o, u kisi bhi case mein) barabar hon to `True`.', sig: 'halves_are_alike(s)', one: true,
    sol: c`def halves_are_alike(s):
    vowels = set("aeiouAEIOU")
    half = len(s) // 2
    return sum(ch in vowels for ch in s[:half]) == sum(ch in vowels for ch in s[half:])`, gen: 'rand_str(R, 2 * R.randint(1, 5), "abeOx")', ex: ['halves_are_alike(\'OaObxxeabb\') is False', 'halves_are_alike(\'OxxabbaObx\') is True'] }),
  fn({ en: 'Merge two strings by alternating characters, starting with word1; append the rest of the longer one.', hi: 'Do strings ko baari-baari characters lekar milao, word1 se shuru; lambi wali ka bacha hissa aakhir mein jodo.', sig: 'merge_alternately(word1, word2)',
    sol: c`def merge_alternately(word1, word2):
    out = []
    for a, b in zip(word1, word2):
        out += [a, b]
    n = min(len(word1), len(word2))
    return "".join(out) + word1[n:] + word2[n:]`, gen: '(rand_str(R, R.randint(1, 6), "abc"), rand_str(R, R.randint(1, 6), "xyz"))', ex: ['merge_alternately(\'cccccb\', \'yyyyyx\') == \'cycycycycybx\'', 'merge_alternately(\'bbbcbc\', \'zzy\') == \'bzbzbycbc\''] }),
  fn({ en: 'Return `True` if `s` equals the concatenation of the first k words of `words` for some k ≥ 1.', hi: 'Agar kisi k ≥ 1 ke liye `s`, `words` ke pehle k words ko jodne ke barabar ho to `True`.', sig: 'is_prefix_string(s, words)',
    sol: c`def is_prefix_string(s, words):
    built = ""
    for w in words:
        built += w
        if len(built) >= len(s):
            return built == s
    return False`, gen: '(lambda ws: ("".join(ws[:R.randint(1, len(ws))]) + R.choice(["", "", "x"]), ws))([rand_str(R, R.randint(1, 3), "ab") for _ in range(R.randint(1, 4))])', ex: ['is_prefix_string(\'baabbbbaaax\', [\'baa\', \'bb\', \'bb\', \'aaa\']) is False', 'is_prefix_string(\'aa\', [\'aa\', \'a\', \'b\']) is True'] }),
  fn({ en: 'Return how many words start with `pref`.', hi: 'Kitne words `pref` se shuru hote hain.', sig: 'prefix_count(words, pref)',
    sol: c`def prefix_count(words, pref):
    return sum(w.startswith(pref) for w in words)`, gen: '([rand_str(R, R.randint(1, 4), "ab") for _ in range(R.randint(1, 6))], rand_str(R, R.randint(1, 2), "ab"))', ex: ['prefix_count([\'a\', \'abbb\', \'b\', \'babb\', \'bb\', \'aaab\'], \'b\') == 3', 'prefix_count([\'ab\', \'ba\', \'abb\'], \'ab\') == 2'] }),
  fn({ en: 'Return `True` if the two lists of strings form the same string when each is concatenated.', hi: 'Agar strings ki dono lists jodne par same string banayein to `True`.', sig: 'array_strings_are_equal(word1, word2)',
    sol: c`def array_strings_are_equal(word1, word2):
    return "".join(word1) == "".join(word2)`, gen: '([rand_str(R, R.randint(1, 3), "ab") for _ in range(R.randint(1, 3))], [rand_str(R, R.randint(1, 3), "ab") for _ in range(R.randint(1, 3))])', ex: ['array_strings_are_equal([\'aba\', \'baa\', \'aa\'], [\'aaa\', \'bbb\', \'b\']) is False', 'array_strings_are_equal([\'a\', \'b\'], [\'a\', \'b\']) is True'] }),
  fn({ en: 'In `s`, letters are at even indices and digits at odd indices. Replace each digit s[i] by chr(ord(s[i − 1]) + int(s[i])).', hi: '`s` mein letters even indices par aur digits odd indices par hain. Har digit s[i] ko chr(ord(s[i − 1]) + int(s[i])) se badlo.', sig: 'replace_digits(s)', one: true,
    sol: c`def replace_digits(s):
    a = list(s)
    for i in range(1, len(a), 2):
        a[i] = chr(ord(a[i - 1]) + int(a[i]))
    return "".join(a)`, gen: '"".join(R.choice("abcdef") + str(R.randint(0, 9)) for _ in range(R.randint(1, 4))) + R.choice(["", "q"])', ex: ['replace_digits(\'b5d3f2a3q\') == \'bgdgfhadq\'', 'replace_digits(\'d7b2b4d2q\') == \'dkbdbfdfq\''] }),
  fn({ en: '"1"–"9" stand for a–i and "10#"–"26#" for j–z. Decode `s`. Scan from the right: a "#" means the two digits before it form one letter.', hi: '"1"–"9" a–i ke liye aur "10#"–"26#" j–z ke liye hain. `s` decode karo. Right se scan karo: "#" matlab usse pehle ke do digits ek letter.', sig: 'freq_alphabets(s)', one: true,
    sol: c`def freq_alphabets(s):
    out = []
    i = len(s) - 1
    while i >= 0:
        if s[i] == "#":
            out.append(chr(int(s[i - 2:i]) + 96))
            i -= 3
        else:
            out.append(chr(int(s[i]) + 96))
            i -= 1
    return "".join(reversed(out))`, ref: c`import re

def freq_alphabets(s):
    return "".join(chr(int(m[:-1] if m.endswith("#") else m) + 96) for m in re.findall(r"\d\d#|\d", s))`, gen: '"".join((str(k) + "#") if k >= 10 else str(k) for k in [R.randint(1, 26) for _ in range(R.randint(1, 6))])', ex: ['freq_alphabets(\'15#19#14#22#10#22#\') == \'osnvjv\'', 'freq_alphabets(\'23#13#611#16#16#\') == \'wmfkpp\''] }),
  fn({ en: 'The value of a word is its letters (a = 0, b = 1, …, j = 9) read as a decimal number. Return `True` if value(first) + value(second) == value(target).', hi: 'Word ki value uske letters (a = 0, b = 1, …, j = 9) ko decimal number ki tarah padhne se milti hai. Agar value(first) + value(second) == value(target) to `True`.', sig: 'is_sum_equal(first, second, target)',
    sol: c`def is_sum_equal(first, second, target):
    def value(w):
        n = 0
        for ch in w:
            n = n * 10 + ord(ch) - ord("a")
        return n
    return value(first) + value(second) == value(target)`, gen: '(rand_str(R, R.randint(1, 3), "abcdefghij"), rand_str(R, R.randint(1, 3), "abcdefghij"), rand_str(R, R.randint(1, 3), "abcdefghij"))', ex: ['is_sum_equal(\'gjj\', \'aea\', \'chh\') is False', 'is_sum_equal(\'d\', \'d\', \'ag\') is True'] }),
  fn({ en: 'Capitalise each word of the title: words of length 1 or 2 become all lowercase; longer words get an uppercase first letter and lowercase rest.', hi: 'Title ke har word ko capitalise karo: lambai 1 ya 2 ke words poore lowercase; lambe words ka pehla letter uppercase aur baaki lowercase.', sig: 'capitalize_title(title)', one: true,
    sol: c`def capitalize_title(title):
    out = []
    for w in title.split():
        out.append(w.lower() if len(w) <= 2 else w[0].upper() + w[1:].lower())
    return " ".join(out)`, gen: '" ".join(rand_str(R, R.randint(1, 5), "aBcD") for _ in range(R.randint(1, 5)))', ex: ['capitalize_title(\'BcDc acDaD ccDBa cBDa\') == \'Bcdc Acdad Ccdba Cbda\'', 'capitalize_title(\'BaBac acaDB\') == \'Babac Acadb\''] }),
  fn({ en: 'The power of a string is the length of its longest run of one repeated character. Return it.', hi: 'String ki power uske ek hi character ki sabse lambi run ki lambai hai. Use return karo.', sig: 'max_power(s)', one: true,
    sol: c`def max_power(s):
    best = run = 1
    for a, b in zip(s, s[1:]):
        run = run + 1 if a == b else 1
        best = max(best, run)
    return best`, gen: 'rand_str(R, R.randint(1, 14), "ab")', ex: ['max_power(\'bbbbbbabbaaaba\') == 6', 'max_power(\'aaababbaababaa\') == 3'] }),
  fn({ en: '`widths[c]` is the pixel width of letter c. Lines hold 100 pixels; a letter that doesn\'t fit starts a new line. Return [number of lines, width used on the last line].', hi: '`widths[c]` letter c ki pixel width hai. Line 100 pixels ki hai; jo letter fit na ho wo nayi line shuru karta hai. [lines ki ginti, aakhri line par use hui width] return karo.', sig: 'number_of_lines(widths, s)',
    sol: c`def number_of_lines(widths, s):
    lines, used = 1, 0
    for ch in s:
        w = widths[ord(ch) - 97]
        if used + w > 100:
            lines += 1
            used = 0
        used += w
    return [lines, used]`, gen: '([R.randint(2, 10) for _ in range(26)], rand_str(R, R.randint(1, 40), "abcdz"))', ex: ['number_of_lines([5, 9, 9, 4, 7, 2, 8, 3, 5, 6, 2, 2, 5, 4, 4, 8, 6, 9, 3, 7, 9, 10, 3, 3, 8, 8], \'c\') == [1, 9]', 'number_of_lines([4, 2, 5, 8, 2, 6, 2, 10, 6, 10, 9, 9, 3, 5, 8, 9, 7, 8, 6, 2, 4, 4, 2, 7, 2, 7], \'b\') == [1, 2]'] }),
  fn({ en: '`num` contains only digits 6 and 9. Change at most one digit (6 → 9 or 9 → 6) to get the largest number: turn the first 6 into a 9.', hi: '`num` mein sirf digits 6 aur 9 hain. Sabse bada number paane ke liye zyada se zyada ek digit badlo (6 → 9 ya 9 → 6): pehle 6 ko 9 banao.', sig: 'maximum_69(num)', one: true,
    sol: c`def maximum_69(num):
    return int(str(num).replace("6", "9", 1))`, gen: 'int("".join(R.choice("69") for _ in range(R.randint(1, 6))))', ex: ['maximum_69(969999) == 999999', 'maximum_69(669699) == 969699'] }),
  fn({ en: 'Return `True` if every "a" in the string comes before every "b" (equivalently, "ba" never occurs).', hi: 'Agar string ka har "a" har "b" se pehle aaye to `True` (barabar baat: "ba" kabhi na aaye).', sig: 'check_a_before_b(s)', one: true,
    sol: c`def check_a_before_b(s):
    return "ba" not in s`, gen: 'rand_str(R, R.randint(1, 8), "ab")', ex: ['check_a_before_b(\'abbababb\') is False', 'check_a_before_b(\'aaabbbb\') is True'] }),
  fn({ en: 'Add two binary strings and return the binary sum, digit by digit with a carry (no `int(…, 2)`, no `bin`).', hi: 'Do binary strings jodo aur binary jod return karo, carry ke saath digit dar digit (`int(…, 2)` nahi, `bin` nahi).', sig: 'add_binary(a, b)', forbid: ['int', 'bin', 'format'],
    sol: c`def add_binary(a, b):
    i, j, carry = len(a) - 1, len(b) - 1, 0
    out = []
    while i >= 0 or j >= 0 or carry:
        total = carry
        if i >= 0:
            total += a[i] == "1"
            i -= 1
        if j >= 0:
            total += b[j] == "1"
            j -= 1
        out.append("1" if total % 2 else "0")
        carry = total // 2
    return "".join(reversed(out))`, ref: c`def add_binary(a, b):
    return bin(int(a, 2) + int(b, 2))[2:]`, gen: '("1" + rand_str(R, R.randint(0, 8), "01") if R.random() < 0.9 else "0", "1" + rand_str(R, R.randint(0, 8), "01"))', ex: ['add_binary(\'111011000\', \'100001000\') == \'1011100000\'', 'add_binary(\'11000\', \'101001\') == \'1000001\''] }),
  fn({ en: 'Add two non-negative integers given as digit strings and return the sum as a string, without converting the whole strings to ints.', hi: 'Digit strings ke roop mein diye do non-negative integers jodo aur jod string mein return karo, poori strings ko int mein badle bina.', sig: 'add_strings(num1, num2)', forbid: ['int', 'eval'],
    sol: c`def add_strings(num1, num2):
    i, j, carry = len(num1) - 1, len(num2) - 1, 0
    out = []
    while i >= 0 or j >= 0 or carry:
        d = carry
        if i >= 0:
            d += ord(num1[i]) - 48
            i -= 1
        if j >= 0:
            d += ord(num2[j]) - 48
            j -= 1
        out.append(chr(d % 10 + 48))
        carry = d // 10
    return "".join(reversed(out))`, ref: c`def add_strings(num1, num2):
    return str(int(num1) + int(num2))`, gen: '(str(R.randint(0, 10**R.randint(1, 18))), str(R.randint(0, 10**R.randint(1, 18))))', ex: ['add_strings(\'765689338674124180\', \'18\') == \'765689338674124198\'', 'add_strings(\'426774\', \'243749\') == \'670523\''] }),
  fn({ en: 'Multiply two non-negative integers given as digit strings and return the product as a string, using grade-school multiplication into a digit array (no int conversion of the inputs).', hi: 'Digit strings ke roop mein diye do non-negative integers ka guna karke product string mein return karo, digit array mein school wale guna se (inputs ko int mein badalna nahi).', sig: 'multiply_strings(num1, num2)', forbid: ['int', 'eval'],
    sol: c`def multiply_strings(num1, num2):
    m, n = len(num1), len(num2)
    res = [0] * (m + n)
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            prod = (ord(num1[i]) - 48) * (ord(num2[j]) - 48) + res[i + j + 1]
            res[i + j + 1] = prod % 10
            res[i + j] += prod // 10
    s = "".join(chr(d + 48) for d in res).lstrip("0")
    return s or "0"`, ref: c`def multiply_strings(num1, num2):
    return str(int(num1) * int(num2))`, gen: '(str(R.randint(0, 10**R.randint(1, 12))), str(R.randint(0, 10**R.randint(1, 12))))', ex: ['multiply_strings(\'9230862040\', \'278708950\') == \'2572723866763258000\'', 'multiply_strings(\'2\', \'94463381\') == \'188926762\''] }),
  fn({ en: '**Caesar cipher**: shift every lowercase letter of `s` forward by k positions (wrapping z → a); keep other characters. k may be large or negative.', hi: '**Caesar cipher**: `s` ke har lowercase letter ko k positions aage khiskaao (z → a ghoomkar); baaki characters rakho. k bada ya negative ho sakta hai.', sig: 'caesar(s, k)',
    sol: c`def caesar(s, k):
    out = []
    for ch in s:
        if "a" <= ch <= "z":
            ch = chr((ord(ch) - 97 + k) % 26 + 97)
        out.append(ch)
    return "".join(out)`, gen: '(rand_str(R, R.randint(0, 12), "abxyz -!"), R.randint(-60, 60))', ex: ['caesar("abc xyz", 3) == "def abc"', 'caesar("hello", -1) == "gdkkn"'] }),
  fn({ en: 'Return a tuple (vowels, consonants, digits, spaces, others) counting the characters of `s` (vowels: aeiou in either case; consonants: other letters).', hi: '`s` ke characters gin kar tuple (vowels, consonants, digits, spaces, others) return karo (vowels: aeiou kisi bhi case mein; consonants: baaki letters).', sig: 'char_classes(s)', one: true,
    sol: c`def char_classes(s):
    v = cons = d = sp = other = 0
    for ch in s:
        if ch.isalpha() and ch.isascii():
            if ch.lower() in "aeiou":
                v += 1
            else:
                cons += 1
        elif ch.isdigit():
            d += 1
        elif ch == " ":
            sp += 1
        else:
            other += 1
    return (v, cons, d, sp, other)`, gen: 'rand_str(R, R.randint(0, 15), "aEbZ1 !")', ex: ['char_classes("Hello World 42!") == (3, 7, 2, 2, 1)'] }),
);
