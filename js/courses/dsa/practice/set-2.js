// DSA › Practice sets › Set 2: strings. Tasks in our own words.
import { c, p, h, tip, quiz, mcq, fn, lesson } from '../kit.js';

export default lesson('set-2', 'Practice set 2: strings', 'Practice set 2: strings',
  p(`String problems are list problems with letters. The usual tools:

- **Counting**: \`Counter\`, or a list of 26 numbers.
- **Groups of equal letters**: a loop with a start index, or \`itertools.groupby\`.
- **Two pointers**: compare from both ends, or walk through two strings at different speeds.
- **Building**: collect pieces in a list and \`"".join\` at the end; \`s += x\` in a loop copies the string again and again.
- **Sliding window** for "shortest / longest substring with …".`,
    `String problems, letters wali list problems hain. Aam tools:

- **Ginti**: \`Counter\`, ya 26 numbers ki list.
- **Barabar letters ke groups**: start index wala loop, ya \`itertools.groupby\`.
- **Two pointers**: dono siron se compare, ya do strings par alag raftaar se chalna.
- **Banana**: tukde list mein jama karo aur ant mein \`"".join\`; loop mein \`s += x\` baar-baar string copy karta hai.
- **Sliding window** "sabse chhota / lamba substring jisme …" ke liye.`),
  quiz(
    mcq('Two words have the same letters in a different order. The fastest usual test?', 'Do words ke letters same, order alag. Sabse tez aam test?', [['Compare the letter counts', 'Letter counts compare karo'], ['Try all orders', 'Saare orders aazmao'], ['Compare the first letters', 'Pehle letters compare karo']], 0, 'O(n) instead of n!.', 'n! ki jagah O(n).'),
    mcq('Why is `"".join(parts)` better than `s += part` in a long loop?', 'Lambe loop mein `"".join(parts)`, `s += part` se behtar kyun?', [['Strings can\'t change, so += may copy everything each time', 'Strings badalti nahi, isliye += har baar sab copy kar sakta hai'], ['It sorts the parts', 'Wo parts sort karta hai'], ['It needs no memory', 'Use memory nahi chahiye']], 0, 'O(n) against O(n²) in the worst case.', 'O(n) vs worst case O(n²).'),
  ),

  h('Easy', 'Easy'),
  fn({ en: 'Return the number of words, i.e. runs of characters that aren\'t spaces, without `split`.', hi: 'Words ki ginti (bina space wale characters ki runs) return karo, bina `split`.', sig: 'count_words(s)', one: true, forbid: ['split'],
    sol: c`def count_words(s):
    return sum(ch != " " and (i == 0 or s[i - 1] == " ") for i, ch in enumerate(s))`, ref: c`def count_words(s):
    import re
    return len(re.findall("[^ ]+", s))`, gen: 'rand_str(R, R.randint(0, 14), "ab,  ")', ex: ['count_words(\'b ,a  a  abbaa\') == 4', 'count_words(\'a  a,, ,  ,  ,\') == 5'] }),
  fn({ en: 'Return the words that can be typed with the letters of only one row of the keyboard (`qwertyuiop`, `asdfghjkl`, `zxcvbnm`), ignoring case.', hi: 'Wo words return karo jo keyboard ki ek hi row (`qwertyuiop`, `asdfghjkl`, `zxcvbnm`) se likhe ja sakein, bade/chhote letters ignore.', sig: 'one_row_words(words)', one: true,
    sol: c`def one_row_words(words):
    rows = [set("qwertyuiop"), set("asdfghjkl"), set("zxcvbnm")]
    return [w for w in words if any(set(w.lower()) <= row for row in rows)]`, gen: '[R.choice([rand_str(R, R.randint(1, 5), "qwerTY"), rand_str(R, R.randint(1, 5), "asdF"), rand_str(R, R.randint(1, 4), "azq")]) for _ in range(R.randint(0, 6))]', ex: ['one_row_words([\'zzaz\', \'a\', \'sda\', \'qqq\']) == [\'a\', \'sda\', \'qqq\']', 'one_row_words([\'aF\', \'wqq\']) == [\'aF\', \'wqq\']'] }),
  fn({ en: 'Moves U, D, L, R. Is the robot back at the start at the end?', hi: 'Moves U, D, L, R. Kya robot ant mein shuruaat par wapas hai?', sig: 'back_home(moves)', one: true,
    sol: c`def back_home(moves):
    return moves.count("U") == moves.count("D") and moves.count("L") == moves.count("R")`, gen: '(lambda s: s + s.translate(str.maketrans("UDLR", "DURL")) if R.random() < .5 else s)(rand_str(R, R.randint(0, 5), "UDLR"))', ex: ['back_home(\'URLRDDLRLU\') is True', 'back_home(\'LDURR\') is False'] }),
  fn({ en: '`plate` holds letters, digits, spaces. Return the first shortest word that contains all letters of the plate (ignoring case, with repeats). One always exists.', hi: '`plate` mein letters, digits, spaces. Wo pehla sabse chhota word return karo jisme plate ke saare letters (case ignore, repeats ke saath) hon. Ek hamesha hai.', sig: 'completing_word(plate, words)',
    sol: c`from collections import Counter

def completing_word(plate, words):
    need = Counter(ch for ch in plate.lower() if ch.isalpha())
    return min((w for w in words if not need - Counter(w)), key=len)`, gen: '(rand_str(R, 5, "aBc1 "), [rand_str(R, R.randint(1, 7), "abc") for _ in range(4)] + ["aaaaabbbbbccccc"])', ex: ['completing_word(\'aa 1 \', [\'cc\', \'aba\', \'ca\', \'c\', \'aaaaabbbbbccccc\']) == \'aba\'', 'completing_word(\'aa1 1\', [\'aa\', \'a\', \'bc\', \'bacac\', \'aaaaabbbbbccccc\']) == \'aa\''] }),
  fn({ en: 'Write each word in Morse code without gaps. Return how many different codes there are. The table (a – z) is given in the starter.', hi: 'Har word ko bina gap Morse code mein likho. Kitne alag codes hain? Table (a – z) starter mein di hai.', sig: 'morse_codes(words)', one: true,
    starter: c`TABLE = ".- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --..".split()

def morse_codes(words):
    pass
`,
    sol: c`TABLE = ".- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --..".split()

def morse_codes(words):
    return len({"".join(TABLE[ord(ch) - 97] for ch in w) for w in words})`, gen: '[rand_str(R, R.randint(1, 4), "aetnim") for _ in range(R.randint(0, 10))]', ex: ['morse_codes([\'e\', \'anni\', \'tnin\', \'ini\', \'t\', \'n\', \'eme\']) == 7', 'morse_codes([\'ena\', \'m\', \'inam\', \'a\']) == 4'] }),
  fn({ en: 'Return for each place of s the distance to the nearest `ch` (it occurs). Two passes: from the left and from the right.', hi: 's ki har jagah ke liye sabse paas wale `ch` (wo hai) ki doori return karo. Do pass: baayen se aur daayen se.', sig: 'distance_to(s, ch)',
    sol: c`def distance_to(s, ch):
    n = len(s)
    out = [n] * n
    for order in (range(n), range(n - 1, -1, -1)):
        d = n
        for i in order:
            d = 0 if s[i] == ch else d + 1
            out[i] = min(out[i], d)
    return out`, ref: c`def distance_to(s, ch):
    return [min(abs(i - j) for j, x in enumerate(s) if x == ch) for i in range(len(s))]`, gen: '(lambda s: (s, R.choice(s)))(rand_str(R, R.randint(1, 12), "abcd"))', ex: ['distance_to(\'caddaabaac\', \'a\') == [1, 0, 1, 1, 0, 0, 1, 0, 0, 1]', 'distance_to(\'abdcb\', \'c\') == [3, 2, 1, 0, 1]'] }),
  fn({ en: 'Rules for word i (from 1): begins with a vowel: append `ma`; else move the first letter to the end and append `ma`; then append i times the letter `a`. Return the new sentence.', hi: 'Word i (1 se) ke niyam: vowel se shuru ho to `ma` jodo; warna pehla letter ant mein le jao aur `ma` jodo; phir i baar `a`. Naya sentence return karo.', sig: 'goat_latin(sentence)', one: true,
    sol: c`def goat_latin(sentence):
    out = []
    for i, w in enumerate(sentence.split(), 1):
        if w[0].lower() not in "aeiou":
            w = w[1:] + w[0]
        out.append(w + "ma" + "a" * i)
    return " ".join(out)`, gen: '" ".join(rand_str(R, R.randint(1, 4), "abeTO") for _ in range(R.randint(1, 5)))', ex: ['goat_latin(\'O ebe b aTba\') == \'Omaa ebemaaa bmaaaa aTbamaaaaa\'', 'goat_latin(\'O e e\') == \'Omaa emaaa emaaaa\''] }),
  fn({ en: 'Return `[start, end]` of all runs of at least three equal letters, from left to right.', hi: 'Kam se kam teen barabar letters ki saari runs ke `[start, end]` baayen se daayen return karo.', sig: 'large_groups(s)', one: true,
    sol: c`def large_groups(s):
    out, start = [], 0
    for i in range(1, len(s) + 1):
        if i == len(s) or s[i] != s[start]:
            if i - start >= 3:
                out.append([start, i - 1])
            start = i
    return out`, ref: c`def large_groups(s):
    import re
    return [[m.start(), m.end() - 1] for m in re.finditer(r"(.)\1\1+", s)]`, gen: 'rand_str(R, R.randint(1, 16), "ab")', ex: ['large_groups(\'aabbbbbbbbaaabbb\') == [[2, 9], [10, 12], [13, 15]]', 'large_groups(\'aaabaaaa\') == [[0, 2], [4, 7]]'] }),
  fn({ en: 'Words of equal length written below each other. How many **columns** are not sorted from top to bottom?', hi: 'Barabar length ke words ek doosre ke neeche. Kitne **columns** upar se neeche sorted nahi?', sig: 'bad_columns(words)', one: true,
    sol: c`def bad_columns(words):
    return sum(any(a > b for a, b in zip(q, q[1:])) for q in zip(*words))`, gen: '(lambda m: [rand_str(R, m, "abc") for _ in range(R.randint(1, 4))])(R.randint(1, 6))', ex: ['bad_columns([\'caacac\', \'bacbba\', \'bacaac\', \'abbbaa\']) == 5', 'bad_columns([\'bbcc\', \'ccac\', \'baba\']) == 4'] }),
  fn({ en: 'Return all words that directly follow the pair `first second` in the text.', hi: 'Text mein `first second` jode ke theek baad aane wale saare words return karo.', sig: 'after_pair(text, first, second)',
    sol: c`def after_pair(text, first, second):
    w = text.split()
    return [z for x, y, z in zip(w, w[1:], w[2:]) if (x, y) == (first, second)]`, gen: '(" ".join(R.choice(["a", "we", "go"]) for _ in range(R.randint(1, 14))), R.choice(["a", "we", "go"]), R.choice(["a", "we", "go"]))', ex: ['after_pair(\'we a a go a a we a a go\', \'we\', \'a\') == [\'a\', \'a\']', 'after_pair(\'a go go go\', \'we\', \'we\') == []'] }),
  fn({ en: 'Write the words as columns and return the rows, without spaces at the **end** of a row.', hi: 'Words ko columns ki tarah likho aur rows return karo, row ke **ant** mein spaces nahi.', sig: 'vertical_words(s)', one: true,
    sol: c`from itertools import zip_longest

def vertical_words(s):
    return ["".join(row).rstrip() for row in zip_longest(*s.split(), fillvalue=" ")]`, gen: '" ".join(rand_str(R, R.randint(1, 5), "ABC") for _ in range(R.randint(1, 5)))', ex: ['vertical_words(\'A CBBCC CBA\') == [\'ACC\', \' BB\', \' BA\', \' C\', \' C\']', 'vertical_words(\'ABBA\') == [\'A\', \'B\', \'B\', \'A\']'] }),
  fn({ en: 'Letters and digits. Return an order in which no two letters and no two digits are neighbours, or `""`. Any order.', hi: 'Letters aur digits. Aisa kram return karo jisme koi do letters ya do digits padosi na hon, ya `""`. Koi bhi.', sig: 'mix_kinds(s)', one: true, mode: 'lambda g, w, a: (g == "") == (w == "") and (g == "" or sorted(g) == sorted(a[0]) and all(x.isdigit() != y.isdigit() for x, y in zip(g, g[1:])))',
    sol: c`def mix_kinds(s):
    a, b = [ch for ch in s if ch.isalpha()], [ch for ch in s if ch.isdigit()]
    if abs(len(a) - len(b)) > 1:
        return ""
    if len(a) < len(b):
        a, b = b, a
    out = [""] * len(s)
    out[::2], out[1::2] = a, b
    return "".join(out)`, gen: 'rand_str(R, R.randint(1, 7), "ab12")', cases: '[\'1ab2b2b\', \'2b21b1b\']' }),

  h('Medium', 'Medium'),
  fn({ en: 'The endless text `…zabcdefghijklmnopqrstuvwxyzabc…`. How many **different** non-empty substrings of s occur in it? For each letter only the longest run that ends with it matters.', hi: 'Anant text `…zabcdefghijklmnopqrstuvwxyzabc…`. s ke kitne **alag** non-empty substrings usme aate hain? Har letter ke liye sirf us par khatam sabse lambi run matter karti hai.', sig: 'ring_substrings(s)', one: true,
    sol: c`def ring_substrings(s):
    longest, run = {}, 0
    for i, ch in enumerate(s):
        run = run + 1 if i and (ord(ch) - ord(s[i - 1])) % 26 == 1 else 1
        longest[ch] = max(longest.get(ch, 0), run)
    return sum(longest.values())`, ref: c`def ring_substrings(s):
    t = "abcdefghijklmnopqrstuvwxyz" * 3
    return len({s[i:j] for i in range(len(s)) for j in range(i + 1, len(s) + 1) if s[i:j] in t})`, gen: 'rand_str(R, R.randint(1, 10), "zabc")', ex: ['ring_substrings(\'caacbccczc\') == 5', 'ring_substrings(\'bcczzacbcc\') == 6'] }),
  fn({ en: 'Return the length of the longest word in the list that is not a subsequence of any **other** word, or −1.', hi: 'List ke us sabse lambe word ki length return karo jo kisi **doosre** word ki subsequence nahi, ya −1.', sig: 'uncommon_length(words)', one: true,
    sol: c`def uncommon_length(words):
    def inside(a, b):
        it = iter(b)
        return all(ch in it for ch in a)

    return max((len(a) for i, a in enumerate(words) if not any(i != j and inside(a, b) for j, b in enumerate(words))), default=-1)`, gen: '[rand_str(R, R.randint(1, 4), "ab") for _ in range(R.randint(2, 6))]', ex: ['uncommon_length([\'aab\', \'abb\', \'aaba\', \'baab\', \'aaba\', \'baaa\']) == 4', 'uncommon_length([\'ab\', \'bbb\', \'aa\', \'aa\']) == 3'] }),
  fn({ en: 'Return the longest word of the dictionary that you get by deleting letters of s (equal length: alphabetically first), or `""`.', hi: 'Dictionary ka sabse lamba word return karo jo s ke letters delete karke mile (barabar length: alphabet mein pehla), ya `""`.', sig: 'word_by_deleting(s, words)',
    sol: c`def word_by_deleting(s, words):
    def inside(w):
        it = iter(s)
        return all(ch in it for ch in w)

    return min((w for w in words if inside(w)), key=lambda w: (-len(w), w), default="")`, gen: '(rand_str(R, R.randint(1, 8), "abc"), [rand_str(R, R.randint(1, 4), "abc") for _ in range(R.randint(1, 6))])', ex: ['word_by_deleting(\'babcbbba\', [\'cabc\', \'caa\', \'b\', \'bbcb\']) == \'bbcb\'', 'word_by_deleting(\'a\', [\'bc\', \'ba\', \'cca\']) == \'\''] }),
  fn({ en: 'All places of s that are covered by one of the `words` become bold. Put `<b>` … `</b>` around each largest bold stretch.', hi: 's ki jo jagahein kisi `words` se dhaki hain wo bold. Har sabse bade bold hisse ke aas-paas `<b>` … `</b>` lagao.', sig: 'make_bold(s, words)',
    sol: c`def make_bold(s, words):
    bold = [False] * len(s)
    for w in words:
        i = s.find(w)
        while i >= 0:
            bold[i:i + len(w)] = [True] * len(w)
            i = s.find(w, i + 1)
    out = []
    for i, ch in enumerate(s):
        if bold[i] and (i == 0 or not bold[i - 1]):
            out.append("<b>")
        out.append(ch)
        if bold[i] and (i == len(s) - 1 or not bold[i + 1]):
            out.append("</b>")
    return "".join(out)`, gen: '(rand_str(R, R.randint(1, 10), "abc"), [rand_str(R, R.randint(1, 3), "abc") for _ in range(R.randint(0, 3))])', ex: ['make_bold(\'bbacbcaaab\', [\'cba\', \'bb\']) == \'<b>bb</b>acbcaaab\'', 'make_bold(\'bac\', [\'ccc\', \'abb\']) == \'bac\''] }),
  fn({ en: 'A time `"HH:MM"`. Using only its digits (each as often as you like), return the **next** possible time (maybe on the next day).', hi: 'Time `"HH:MM"`. Sirf uske digits (jitni baar chaho) se **agla** mumkin time (shayad agle din) return karo.', sig: 'next_time(time)', one: true,
    sol: c`def next_time(time):
    minute, digits = int(time[:2]) * 60 + int(time[3:]), set(time)
    while True:
        minute = (minute + 1) % 1440
        text = f"{minute // 60:02}:{minute % 60:02}"
        if set(text) <= digits:
            return text`, gen: 'f"{R.randint(0, 23):02}:{R.randint(0, 59):02}"', ex: ['next_time(\'19:19\') == \'11:11\'', 'next_time(\'05:35\') == \'05:50\''] }),
  fn({ en: 'A word can be stretched: choose a group of equal letters and make it longer, to length ≥ 3. How many of the `words` can become s?', hi: 'Word ko kheench sakte ho: barabar letters ka group chuno aur length ≥ 3 tak lamba karo. Kitne `words`, s ban sakte hain?', sig: 'stretchy(s, words)',
    sol: c`from itertools import groupby

def stretchy(s, words):
    def groups(t):
        return [(ch, len(list(g))) for ch, g in groupby(t)]

    goal = groups(s)
    count = 0
    for w in words:
        have = groups(w)
        if len(have) == len(goal) and all(a == b and (x == y or x < y and y >= 3) for (a, x), (b, y) in zip(have, goal)):
            count += 1
    return count`, gen: '(lambda s: (s, [rand_str(R, R.randint(1, 4), "ab") for _ in range(6)]))("".join(ch * R.randint(1, 4) for ch in "aba"[:R.randint(1, 3)]))', ex: ['stretchy(\'aaaa\', [\'b\', \'aaaa\', \'aabb\', \'a\', \'ba\', \'b\']) == 2', 'stretchy(\'a\', [\'ba\', \'bb\', \'b\', \'b\', \'b\', \'a\']) == 1'] }),
  fn({ en: 'For every substring count the letters that occur in it **exactly once**; return the sum over all substrings. For each letter: distance to the one before · distance to the one after.', hi: 'Har substring mein **theek ek baar** aane wale letters gino; saare substrings ka jod return karo. Har letter ke liye: pichhle se doori · agle se doori.', sig: 'unique_letter_sum(s)', one: true,
    sol: c`def unique_letter_sum(s):
    places, total = {}, 0
    for i, ch in enumerate(s):
        places.setdefault(ch, [-1]).append(i)
    for p in places.values():
        p.append(len(s))
        total += sum((b - a) * (d - b) for a, b, d in zip(p, p[1:], p[2:]))
    return total`, ref: c`def unique_letter_sum(s):
    n = len(s)
    return sum(s[i:j].count(ch) == 1 for i in range(n) for j in range(i + 1, n + 1) for ch in set(s[i:j]))`, gen: 'rand_str(R, R.randint(1, 10), "abc")', ex: ['unique_letter_sum(\'abbbbbacab\') == 59', 'unique_letter_sum(\'cbabbabbaa\') == 45'] }),
  fn({ en: 'An e-mail `name@domain`: all lower case, name → first letter + `*****` + last letter. A phone number (10–13 digits with `+ - ( )` and spaces): `***-***-1234` with the last four digits, and for a country code of 1–3 digits in front `+*-`, `+**-` or `+***-`.', hi: 'E-mail `name@domain`: sab chhote letters, name → pehla letter + `*****` + aakhri letter. Phone (10–13 digits, `+ - ( )` aur spaces ke saath): `***-***-1234` aakhri chaar digits ke saath, aur 1–3 digits ka country code ho to aage `+*-`, `+**-` ya `+***-`.', sig: 'mask_info(s)', one: true,
    sol: c`def mask_info(s):
    if "@" in s:
        name, domain = s.lower().split("@")
        return name[0] + "*****" + name[-1] + "@" + domain
    digits = [ch for ch in s if ch.isdigit()]
    code = len(digits) - 10
    return ("+" + "*" * code + "-" if code else "") + "***-***-" + "".join(digits[-4:])`, gen: 'R.choice([rand_str(R, R.randint(2, 5), "abCD") + "@Mail.com", "+" * R.randint(0, 1) + "(" + rand_str(R, R.randint(10, 13), "0123456789") + ")", "1-23 " + rand_str(R, 8, "0123456789")])', ex: ['mask_info(\'+(9977145216733)\') == \'+***-***-***-6733\'', 'mask_info(\'(6670591965)\') == \'***-***-1965\''] }),
  fn({ en: 'Lists `at`, `old`, `new`: if `old[k]` stands at place `at[k]` of the **original** s, it is replaced by `new[k]`; all at the same time (no overlaps). Return the result.', hi: 'Lists `at`, `old`, `new`: agar **original** s ki jagah `at[k]` par `old[k]` ho to use `new[k]` se badlo; sab ek saath (overlap nahi). Result return karo.', sig: 'replace_all_at(s, at, old, new)',
    sol: c`def replace_all_at(s, at, old, new):
    for i, a, b in sorted(zip(at, old, new), reverse=True):        # from the right: places on the left stay valid
        if s[i:i + len(a)] == a:
            s = s[:i] + b + s[i + len(a):]
    return s`, ref: c`def replace_all_at(s, at, old, new):
    d = {i: (a, b) for i, a, b in zip(at, old, new) if s.startswith(a, i)}
    o, i = "", 0
    while i < len(s):
        if i in d:
            o += d[i][1]
            i += len(d[i][0])
        else:
            o += s[i]
            i += 1
    return o`, gen: '(lambda s: (lambda at: (s, at, [s[i:i + 2] if R.random() < .7 else "zz" for i in at], [rand_str(R, R.randint(0, 3), "XY") for _ in at]))(R.sample(range(0, len(s) - 1, 2), R.randint(0, 3))))(rand_str(R, 8, "abc"))', ex: ['replace_all_at(\'bbbcaacb\', [4], [\'aa\'], [\'YYY\']) == \'bbbcYYYcb\'', 'replace_all_at(\'caccacbc\', [], [], []) == \'caccacbc\''] }),
  fn({ en: 'Dominoes: `L` falls left, `R` falls right, `.` stands. All fall at the same time; a domino pushed from both sides at once stays. Return the final picture.', hi: 'Dominoes: `L` baayen girta hai, `R` daayen, `.` khada. Sab ek saath girte hain; dono taraf se ek saath dhakka mile to khada rehta hai. Antim tasveer return karo.', sig: 'push_dominoes(s)', one: true,
    sol: c`def push_dominoes(s):
    out, last = [], 0                                    # last: place of the last pushed domino
    t = "L" + s + "R"
    for i in range(1, len(t)):
        if t[i] == ".":
            continue
        gap = i - last - 1
        if t[last] == t[i]:
            out.append(t[i] * gap)
        elif t[last] == "L":
            out.append("." * gap)
        else:                                             # R … L
            out.append("R" * (gap // 2) + "." * (gap % 2) + "L" * (gap // 2))
        out.append(t[i])
        last = i
    return "".join(out)[:-1]`, ref: c`def push_dominoes(s):
    while True:
        t = "".join(ch if ch != "." else "R" if s[i - 1:i] == "R" and s[i + 1:i + 2] != "L" else "L" if s[i + 1:i + 2] == "L" and s[i - 1:i] != "R" else "." for i, ch in enumerate(s))
        if t == s:
            return s
        s = t`, gen: 'rand_str(R, R.randint(1, 12), "LR...")', ex: ['push_dominoes(\'.....L..L...\') == \'LLLLLLLLL...\'', 'push_dominoes(\'.R.......L.\') == \'.RRRR.LLLL.\''] }),
  fn({ en: 'Return the words that have the same letter pattern as `pattern` (a one-to-one renaming of the letters).', hi: 'Wo words return karo jinka letter pattern `pattern` jaisa ho (letters ka ek-se-ek naya naam).', sig: 'same_pattern(words, pattern)',
    sol: c`def same_pattern(words, pattern):
    def shape(w):
        return [w.index(ch) for ch in w]

    return [w for w in words if shape(w) == shape(pattern)]`, gen: '(lambda m: ([rand_str(R, m, "abc") for _ in range(R.randint(0, 7))], rand_str(R, m, "abc")))(R.randint(1, 4))', ex: ['same_pattern([\'c\', \'a\', \'a\', \'b\'], \'a\') == [\'c\', \'a\', \'a\', \'b\']', 'same_pattern([\'acbc\', \'abba\'], \'abaa\') == []'] }),
  fn({ en: 'You may swap letters at two even places or two odd places. How many groups of words that can be turned into each other are there?', hi: 'Do even jagahon ya do odd jagahon ke letters badal sakte ho. Ek doosre mein badalne wale words ke kitne groups hain?', sig: 'swap_groups(words)', one: true,
    sol: c`def swap_groups(words):
    return len({(tuple(sorted(w[::2])), tuple(sorted(w[1::2]))) for w in words})`, gen: '(lambda m: [rand_str(R, m, "abc") for _ in range(R.randint(1, 8))])(R.randint(1, 4))', ex: ['swap_groups([\'ba\', \'cb\', \'aa\', \'cb\', \'ca\', \'ab\', \'ca\', \'ba\']) == 5', 'swap_groups([\'c\', \'b\', \'a\', \'a\', \'b\']) == 3'] }),
  fn({ en: 'String of 0 and 1. Fewest flips so that all 0s stand before all 1s?', hi: '0 aur 1 ki string. Kam se kam flips taaki saare 0, saare 1 se pehle hon?', sig: 'flips_to_sorted(s)', one: true,
    sol: c`def flips_to_sorted(s):
    ones = flips = 0
    for ch in s:
        if ch == "1":
            ones += 1
        else:
            flips = min(flips + 1, ones)        # flip this 0, or all the ones before it
    return flips`, ref: c`def flips_to_sorted(s):
    return min(s[:k].count("1") + s[k:].count("0") for k in range(len(s) + 1))`, gen: 'rand_str(R, R.randint(1, 12), "01")', ex: ['flips_to_sorted(\'100100000110\') == 3', 'flips_to_sorted(\'011001110100\') == 5'] }),
  fn({ en: 'For each query: the exact word if it is in the list; else the first word that is equal ignoring case; else the first word that is equal ignoring case **and** treating all vowels as the same; else `""`.', hi: 'Har query ke liye: list mein exact word ho to wahi; warna pehla word jo case ignore karke barabar; warna pehla word jo case ignore **aur** saare vowels ek jaise maan kar barabar; warna `""`.', sig: 'spellcheck(words, queries)',
    sol: c`def spellcheck(words, queries):
    def soft(w):
        return "".join("*" if ch in "aeiou" else ch for ch in w.lower())

    exact, lower, vowels = set(words), {}, {}
    for w in words:
        lower.setdefault(w.lower(), w)
        vowels.setdefault(soft(w), w)
    return [q if q in exact else lower.get(q.lower(), vowels.get(soft(q), "")) for q in queries]`, gen: '([rand_str(R, R.randint(1, 3), "kKaEi") for _ in range(R.randint(1, 5))], [rand_str(R, R.randint(1, 3), "kKaEi") for _ in range(R.randint(1, 5))])', ex: ['spellcheck([\'Ea\'], [\'i\', \'a\', \'EiK\', \'k\']) == [\'\', \'\', \'\', \'\']', 'spellcheck([\'i\'], [\'k\', \'E\']) == [\'\', \'i\']'] }),
  fn({ en: 'How many subsequences of `source` must be put one after the other to get `target`? −1 if impossible.', hi: '`target` banane ke liye `source` ki kitni subsequences ek ke baad ek lagani hongi? Namumkin: −1.', sig: 'pieces_needed(source, target)',
    sol: c`def pieces_needed(source, target):
    if not set(target) <= set(source):
        return -1
    count = i = 0
    while i < len(target):
        count += 1
        for ch in source:                          # one walk through source takes as much as possible
            if i < len(target) and ch == target[i]:
                i += 1
    return count`, gen: '(rand_str(R, R.randint(1, 6), "abc"), rand_str(R, R.randint(1, 8), "abc"))', ex: ['pieces_needed(\'bccbaa\', \'acaaaaca\') == 4', 'pieces_needed(\'cbbcbb\', \'bcaabbaa\') == -1'] }),
  fn({ en: 'You may swap two letters once. Return the length of the longest run of one letter that is possible.', hi: 'Ek baar do letters badal sakte ho. Ek hi letter ki sabse lambi mumkin run ki length return karo.', sig: 'run_after_swap(s)', one: true,
    sol: c`from collections import Counter
from itertools import groupby

def run_after_swap(s):
    count = Counter(s)
    groups = [(ch, len(list(g))) for ch, g in groupby(s)]
    best = max(min(k + 1, count[ch]) for ch, k in groups)
    for (a, x), (_, y), (b, z) in zip(groups, groups[1:], groups[2:]):
        if a == b and y == 1:                       # close a hole of one letter
            best = max(best, min(x + z + 1, count[a]))
    return best`, ref: c`def run_after_swap(s):
    from itertools import groupby
    b = 0
    n = len(s)
    for i in range(n):
        for j in range(i, n):
            t = list(s)
            t[i], t[j] = t[j], t[i]
            b = max(b, max(len(list(g)) for _, g in groupby(t)))
    return b`, gen: 'rand_str(R, R.randint(1, 10), "aab")', ex: ['run_after_swap(\'baaababaaa\') == 5', 'run_after_swap(\'ababaabaaa\') == 6'] }),
  fn({ en: 's has only Q, W, E, R; n is divisible by 4. Return the length of the shortest substring you can replace (freely) so that each letter occurs n/4 times. What matters is the rest **outside** the window.', hi: 's mein sirf Q, W, E, R; n 4 se divide hota hai. Sabse chhote substring ki length return karo jise (kuch bhi se) badalkar har letter n/4 baar aaye. Window ke **bahar** wala matter karta hai.', sig: 'balance_window(s)', one: true,
    sol: c`from collections import Counter

def balance_window(s):
    n, outside = len(s), Counter(s)
    k, best, i = n // 4, n, 0
    for j, ch in enumerate(s):
        outside[ch] -= 1
        while i < n and all(outside[x] <= k for x in "QWER"):
            best = min(best, j - i + 1)
            outside[s[i]] += 1
            i += 1
    return best`, ref: c`def balance_window(s):
    n = len(s)
    return min(j - i for i in range(n + 1) for j in range(i, n + 1) if all((s[:i] + s[j:]).count(x) <= n // 4 for x in "QWER"))`, gen: 'rand_str(R, 4 * R.randint(1, 3), "QWER")', ex: ['balance_window(\'QRQRRREQWWQR\') == 3', 'balance_window(\'QEERWEQWREWR\') == 1'] }),
  fn({ en: 'Count the pairs (substring of s, substring of t) of equal length that differ in exactly one place.', hi: 'Barabar length ke wo pairs (s ka substring, t ka substring) gino jo theek ek jagah alag hon.', sig: 'one_difference(s, t)',
    sol: c`def one_difference(s, t):
    total = 0
    for i in range(len(s)):
        for j in range(len(t)):
            differ, k = 0, 0
            while i + k < len(s) and j + k < len(t):
                differ += s[i + k] != t[j + k]
                if differ > 1:
                    break
                total += differ                    # 1 as soon as there is exactly one difference
                k += 1
    return total`, ref: c`def one_difference(s, t):
    return sum(sum(x != y for x, y in zip(s[i:i + k], t[j:j + k])) == 1 for k in range(1, min(len(s), len(t)) + 1) for i in range(len(s) - k + 1) for j in range(len(t) - k + 1))`, gen: '(rand_str(R, R.randint(1, 7), "ab"), rand_str(R, R.randint(1, 7), "ab"))', ex: ['one_difference(\'aababaa\', \'babbabb\') == 65', 'one_difference(\'baabaaa\', \'aaaabba\') == 60'] }),
  fn({ en: 'String of a and b. Fewest deletions so that no b stands before an a?', hi: 'a aur b ki string. Kam se kam deletions taaki koi b, a se pehle na ho?', sig: 'delete_for_order(s)', one: true,
    sol: c`def delete_for_order(s):
    bs = cost = 0
    for ch in s:
        if ch == "b":
            bs += 1
        else:
            cost = min(cost + 1, bs)
    return cost`, ref: c`def delete_for_order(s):
    return min(s[:k].count("b") + s[k:].count("a") for k in range(len(s) + 1))`, gen: 'rand_str(R, R.randint(1, 12), "ab")', ex: ['delete_for_order(\'ababaabbbbba\') == 3', 'delete_for_order(\'baabaabbbaba\') == 4'] }),
  fn({ en: 'Cut the text into as many pieces as possible such that the first equals the last, the second equals the last but one, … Return the number.', hi: 'Text ko zyada se zyada tukdon mein kaato taaki pehla = aakhri, doosra = second last, … Ginti return karo.', sig: 'mirror_pieces(text)', one: true,
    sol: c`def mirror_pieces(text):
    count, i, j = 0, 0, len(text)
    while i < j:
        for k in range(1, (j - i) // 2 + 1):       # the shortest fitting piece is always a good choice
            if text[i:i + k] == text[j - k:j]:
                count, i, j = count + 2, i + k, j - k
                break
        else:
            return count + 1
    return count`, ref: c`def mirror_pieces(text):
    if not text:
        return 0
    return max([1] + [2 + mirror_pieces(text[k:-k]) for k in range(1, len(text) // 2 + 1) if text[:k] == text[-k:]])`, gen: '(lambda a, b, m: a + b + m + b + a)(rand_str(R, R.randint(0, 3), "ab"), rand_str(R, R.randint(0, 2), "ab"), rand_str(R, R.randint(1, 4), "ab"))', ex: ['mirror_pieces(\'abbbbbaabbbabb\') == 10', 'mirror_pieces(\'abaaabbaaaaaba\') == 11'] }),
);
