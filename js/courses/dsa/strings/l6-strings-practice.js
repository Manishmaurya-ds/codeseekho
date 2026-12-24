// DSA › Strings › 6. Mixed string practice (interview, contest, OPPE style). Original wording.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('strings-practice', 'String practice set', 'String practice set',
  p(`A mixed set of string problems. Most are solved by one clean pass with the right state: a counter, a stack-like list for "remove adjacent pairs", two pointers, or a small greedy rule. Read each statement twice, write the rule in your own words, and test the edge cases: empty string, one character, all characters equal, the pattern at the very start or end.

The last part has full programs in contest and OPPE style that read standard input.`,
    `String problems ka mixed set. Zyaadatar sahi state ke saath ek saaf pass se hal hote hain: counter, "padosi jode hatao" ke liye stack jaisi list, two pointers, ya chhota greedy niyam. Har statement do baar padho, niyam apne shabdon mein likho, aur edge cases test karo: khaali string, ek character, saare characters barabar, pattern bilkul shuru ya aakhir mein.

Aakhri hisse mein contest aur OPPE style ke poore programs hain jo standard input padhte hain.`),
  ex('A list as a stack: cancelling adjacent pairs', 'Stack ki tarah list: padosi jode cancel karna', c`def remove_adjacent_duplicates(s):
    stack = []
    for ch in s:
        if stack and stack[-1] == ch:
            stack.pop()          # ch cancels the previous equal character
        else:
            stack.append(ch)
    return "".join(stack)

print(remove_adjacent_duplicates("abbaca"), remove_adjacent_duplicates("azxxzy"))`,
    `- Removing a pair can create a new pair ("abba" → "aa" → ""). A stack handles this naturally: the top of the stack is always the character just before the current one in the reduced string.
- One pass, O(n). The same pattern solves "remove stars", "make the string great" and bracket problems.`,
    `- Ek jodi hataane se nayi jodi ban sakti hai ("abba" → "aa" → ""). Stack ise apne aap sambhaalta hai: stack ka top hamesha chhoti ki hui string mein current se theek pehla character hota hai.
- Ek pass, O(n). Yahi pattern "stars hatao", "string ko great banao" aur bracket problems hal karta hai.`),
  quiz(
    out('st = []\nfor ch in "aabccbd":\n    if st and st[-1] == ch:\n        st.pop()\n    else:\n        st.append(ch)\nprint("".join(st))', 'd', 'aa cancels, then cc, then bb; only d is left.', 'aa cancel, phir cc, phir bb; sirf d bachta hai.'),
    mcq('Depth of "(()(()))"?', '"(()(()))" ki depth?', ['3', '2', '4', '1'], 0, 'Track the running count of open brackets.', 'Khule brackets ki running ginti rakho.'),
  ),

  h('Practice: function problems', 'Practice: function problems'),
  fn({ en: 'Repeatedly remove two adjacent equal letters until none remain; return the final string (use a list as a stack).', hi: 'Do padosi barabar letters baar-baar hatao jab tak koi na bache; aakhri string return karo (list ko stack ki tarah use karo).', sig: 'remove_duplicates_adjacent(s)', one: true,
    sol: c`def remove_duplicates_adjacent(s):
    stack = []
    for ch in s:
        if stack and stack[-1] == ch:
            stack.pop()
        else:
            stack.append(ch)
    return "".join(stack)`, ref: c`def remove_duplicates_adjacent(s):
    changed = True
    while changed:
        changed = False
        for i in range(len(s) - 1):
            if s[i] == s[i + 1]:
                s = s[:i] + s[i + 2:]
                changed = True
                break
    return s`, gen: 'rand_str(R, R.randint(0, 14), "ab")', ex: ['remove_duplicates_adjacent(\'baaabababababa\') == \'babababababa\'', 'remove_duplicates_adjacent(\'babbbbbaaababa\') == \'babababa\''] }),
  fn({ en: 'Repeatedly remove k adjacent equal letters. Return the final string. Keep a stack of [letter, run count].', hi: 'k padosi barabar letters baar-baar hatao. Aakhri string return karo. [letter, run count] ka stack rakho.', sig: 'remove_k_duplicates(s, k)',
    sol: c`def remove_k_duplicates(s, k):
    stack = []                       # [char, count]
    for ch in s:
        if stack and stack[-1][0] == ch:
            stack[-1][1] += 1
            if stack[-1][1] == k:
                stack.pop()
        else:
            stack.append([ch, 1])
    return "".join(ch * n for ch, n in stack)`, ref: c`def remove_k_duplicates(s, k):
    while True:
        for i in range(len(s) - k + 1):
            if len(set(s[i:i + k])) == 1:
                s = s[:i] + s[i + k:]
                break
        else:
            return s`, gen: '(rand_str(R, R.randint(0, 14), "ab"), R.randint(2, 3))', ex: ['remove_k_duplicates(\'abaababaabbaa\', 3) == \'abaababaabbaa\'', 'remove_k_duplicates(\'baaabababab\', 3) == \'bbababab\''] }),
  fn({ en: 'A string is bad if two adjacent characters are the same letter in different cases ("aA"). Remove such pairs repeatedly; return the result.', hi: 'String bad hai agar do padosi characters same letter alag case mein hon ("aA"). Aise jode baar-baar hatao; result return karo.', sig: 'make_good(s)', one: true,
    sol: c`def make_good(s):
    stack = []
    for ch in s:
        if stack and stack[-1] != ch and stack[-1].lower() == ch.lower():
            stack.pop()
        else:
            stack.append(ch)
    return "".join(stack)`, gen: 'rand_str(R, R.randint(0, 12), "aAbB")', ex: ['make_good(\'ABAbABBBaaBA\') == \'ABAbABBBaaBA\'', 'make_good(\'BABBBBBbaaab\') == \'BABBBBaaab\''] }),
  fn({ en: 'Each "*" removes itself and the closest non-star character to its left. Return the final string.', hi: 'Har "*" khud ko aur apne left ka sabse paas wala non-star character hataata hai. Aakhri string return karo.', sig: 'remove_stars(s)', one: true,
    sol: c`def remove_stars(s):
    stack = []
    for ch in s:
        if ch == "*":
            stack.pop()
        else:
            stack.append(ch)
    return "".join(stack)`, gen: '(lambda f: f(f, R.randint(0, 10), 0))(lambda f, k, have: "" if k == 0 else (lambda use_star: ("*" + f(f, k - 1, have - 1)) if use_star else (R.choice("abc") + f(f, k - 1, have + 1)))(have > 0 and R.random() < 0.4))', ex: ['remove_stars(\'cb*abcbb*b\') == \'cabcbb\'', 'remove_stars(\'b*bcaacbb\') == \'bcaacbb\''] }),
  fn({ en: 'Repeatedly remove any occurrence of "AB" or "CD". Return the minimum possible final length (a stack works).', hi: '"AB" ya "CD" ki koi bhi ghatna baar-baar hatao. Aakhri kam se kam lambai return karo (stack chalta hai).', sig: 'min_length_ab_cd(s)', one: true,
    sol: c`def min_length_ab_cd(s):
    stack = []
    for ch in s:
        if stack and stack[-1] + ch in ("AB", "CD"):
            stack.pop()
        else:
            stack.append(ch)
    return len(stack)`, ref: c`def min_length_ab_cd(s):
    while "AB" in s or "CD" in s:
        s = s.replace("AB", "").replace("CD", "")
    return len(s)`, gen: 'rand_str(R, R.randint(0, 12), "ABCD")', ex: ['min_length_ab_cd(\'ADDBDCACDCAC\') == 10', 'min_length_ab_cd(\'ACCADBBCBBBB\') == 12'] }),
  fn({ en: 'Repeatedly remove the **leftmost** occurrence of `part` from `s` until it no longer occurs. Return the result.', hi: '`s` se `part` ki **sabse left** ghatna baar-baar hatao jab tak wo na rahe. Result return karo.', sig: 'remove_occurrences(s, part)',
    sol: c`def remove_occurrences(s, part):
    stack = []
    m = len(part)
    for ch in s:
        stack.append(ch)
        if len(stack) >= m and "".join(stack[-m:]) == part:
            del stack[-m:]
    return "".join(stack)`, ref: c`def remove_occurrences(s, part):
    while part in s:
        i = s.index(part)
        s = s[:i] + s[i + len(part):]
    return s`, gen: '(rand_str(R, R.randint(0, 14), "abc"), rand_str(R, R.randint(1, 3), "abc"))', ex: ['remove_occurrences(\'cabbbcbbcacbcb\', \'cba\') == \'cabbbcbbcacbcb\'', 'remove_occurrences(\'cabbbcaca\', \'ab\') == \'cbbcaca\''] }),
  fn({ en: 'Return the minimum number of "(" or ")" insertions to make the parentheses string valid. Track unmatched opens and count unmatched closes.', hi: 'Parentheses string ko valid banane ke liye kam se kam "(" ya ")" daalne ki ginti. Bina jode khule gino aur bina jode band gino.', sig: 'min_add_to_make_valid(s)', one: true,
    sol: c`def min_add_to_make_valid(s):
    open_, need = 0, 0
    for ch in s:
        if ch == "(":
            open_ += 1
        elif open_:
            open_ -= 1
        else:
            need += 1              # a ")" with nothing to close
    return open_ + need`, ref: c`def min_add_to_make_valid(s):
    while "()" in s:
        s = s.replace("()", "")
    return len(s)`, gen: 'rand_str(R, R.randint(0, 12), "()")', ex: ['min_add_to_make_valid(\'((()((((((((\') == 10', 'min_add_to_make_valid(\')(((()((())(\') == 6'] }),
  fn({ en: 'Return the maximum nesting depth of parentheses in the valid expression `s` (other characters are ignored).', hi: 'Valid expression `s` mein parentheses ki maximum nesting depth (baaki characters ignore).', sig: 'max_depth(s)', one: true,
    sol: c`def max_depth(s):
    depth = best = 0
    for ch in s:
        if ch == "(":
            depth += 1
            best = max(best, depth)
        elif ch == ")":
            depth -= 1
    return best`, gen: '(lambda f: f(f, 3))(lambda f, d: "" if d == 0 else "".join(R.choice(["1", "+", "(" + f(f, d - 1) + ")"]) for _ in range(R.randint(0, 3))))', ex: ['max_depth(\'((+))(+1)((1+()))\') == 3', 'max_depth(\'(1)((+11)())1\') == 2'] }),
  fn({ en: 'Split the valid parentheses string into primitive parts and remove the outermost pair of each. Return the result.', hi: 'Valid parentheses string ko primitive hisson mein todo aur har ek ki bahari jodi hatao. Result return karo.', sig: 'remove_outer_parentheses(s)', one: true,
    sol: c`def remove_outer_parentheses(s):
    out, depth = [], 0
    for ch in s:
        if ch == "(":
            if depth:
                out.append(ch)
            depth += 1
        else:
            depth -= 1
            if depth:
                out.append(ch)
    return "".join(out)`, gen: '(lambda f: "".join("(" + f(f, 2) + ")" for _ in range(R.randint(1, 3))))(lambda f, d: "" if d == 0 else "".join("(" + f(f, d - 1) + ")" for _ in range(R.randint(0, 2))))', ex: ['remove_outer_parentheses(\'(()(()))((()))((())(()))\') == \'()(())(())(())(())\'', 'remove_outer_parentheses(\'()((()))((()))\') == \'(())(())\''] }),
  fn({ en: 'Each log is "id content". Letter-logs (content of letters) come first, sorted by content then id; digit-logs (content of digits) keep their original order after them.', hi: 'Har log "id content" hai. Letter-logs (letters wala content) pehle, content phir id se sorted; digit-logs (digits wala content) unke baad apne asli kram mein.', sig: 'reorder_log_files(logs)', one: true,
    sol: c`def reorder_log_files(logs):
    letters, digits = [], []
    for log in logs:
        ident, rest = log.split(" ", 1)
        if rest[0].isdigit():
            digits.append(log)
        else:
            letters.append((rest, ident, log))
    return [log for _, _, log in sorted(letters)] + digits`, gen: '[f"{R.choice([\'a1\', \'g1\', \'zo4\', \'ab1\'])} " + R.choice(["art can", "act zoo", "own kit dig", "8 1 5 1", "3 6", "art zero"]) for _ in range(R.randint(1, 6))]', ex: ['reorder_log_files([\'a1 3 6\', \'a1 art can\']) == [\'a1 art can\', \'a1 3 6\']', 'reorder_log_files([\'a1 8 1 5 1\']) == [\'a1 8 1 5 1\']'] }),
  fn({ en: 'Return the minimum number of characters to append to the end of s so that t becomes a subsequence of s. Match as much of t as possible greedily.', hi: 's ke aakhir mein kam se kam kitne characters jodein taaki t, s ki subsequence ban jaaye. Greedy tareeke se t ka jitna ho sake utna milao.', sig: 'append_characters(s, t)',
    sol: c`def append_characters(s, t):
    j = 0
    for ch in s:
        if j < len(t) and ch == t[j]:
            j += 1
    return len(t) - j`, gen: '(rand_str(R, R.randint(1, 10), "abc"), rand_str(R, R.randint(1, 6), "abc"))', ex: ['append_characters(\'cbbcbaccca\', \'babbbb\') == 4', 'append_characters(\'abbcacacbc\', \'aaacab\') == 2'] }),
  fn({ en: 'An alphabetical continuous string has consecutive letters of the alphabet ("abc", "xyz"). Return the length of the longest such substring.', hi: 'Alphabetical continuous string mein alphabet ke lagaatar letters hote hain ("abc", "xyz"). Aisi sabse lambi substring ki lambai.', sig: 'longest_continuous_substring(s)', one: true,
    sol: c`def longest_continuous_substring(s):
    best = run = 1
    for a, b in zip(s, s[1:]):
        run = run + 1 if ord(b) == ord(a) + 1 else 1
        best = max(best, run)
    return best`, gen: 'rand_str(R, R.randint(1, 14), "abcd")', ex: ['longest_continuous_substring(\'cccadbdddabcad\') == 3', 'longest_continuous_substring(\'dcbbbcccbcaadb\') == 2'] }),
  fn({ en: 'The binary string starts with "1". Return `True` if all its 1s form one contiguous segment ("01" never occurs).', hi: 'Binary string "1" se shuru hoti hai. Agar uske saare 1 ek lagaatar hissa banayein ("01" kabhi na aaye) to `True`.', sig: 'check_ones_segment(s)', one: true,
    sol: c`def check_ones_segment(s):
    return "01" not in s`, gen: '"1" + rand_str(R, R.randint(0, 8), "01")', ex: ['check_ones_segment(\'110100110\') is False', 'check_ones_segment(\'111100000\') is True'] }),
  fn({ en: '`s` has "X" and "O". One move turns 3 consecutive characters into "O". Return the minimum moves to make all characters "O". Greedy: at each "X", spend one move and jump 3 ahead.', hi: '`s` mein "X" aur "O" hain. Ek move 3 lagaatar characters ko "O" banata hai. Saare characters "O" banane ke kam se kam moves. Greedy: har "X" par ek move lagao aur 3 aage kudo.', sig: 'minimum_moves_xo(s)', one: true,
    sol: c`def minimum_moves_xo(s):
    moves = i = 0
    while i < len(s):
        if s[i] == "X":
            moves += 1
            i += 3
        else:
            i += 1
    return moves`, gen: 'rand_str(R, R.randint(3, 14), "XOO")', ex: ['minimum_moves_xo(\'XXOOOOOXOOOXXO\') == 3', 'minimum_moves_xo(\'OXOOOOXOXXOOOX\') == 4'] }),
  fn({ en: 'A deci-binary number has only digits 0 and 1. Return the minimum number of deci-binary numbers that add up to n (a digit string): it is the largest digit.', hi: 'Deci-binary number mein sirf digits 0 aur 1 hote hain. Kam se kam kitne deci-binary numbers jodkar n (digit string) bane: ye sabse bada digit hai.', sig: 'min_partitions(n)', one: true,
    sol: c`def min_partitions(n):
    return int(max(n))`, gen: 'str(R.randint(1, 10**9))', ex: ['min_partitions(\'878002833\') == 8', 'min_partitions(\'101679928\') == 9'] }),
  fn({ en: 'Return the minimum number of flips to make the binary string alternating ("0101…" or "1010…").', hi: 'Binary string ko alternating ("0101…" ya "1010…") banane ke kam se kam flips.', sig: 'min_operations_alternating(s)', one: true,
    sol: c`def min_operations_alternating(s):
    start0 = sum(1 for i, ch in enumerate(s) if ch != "01"[i % 2])
    return min(start0, len(s) - start0)`, gen: 'rand_str(R, R.randint(1, 14), "01")', ex: ['min_operations_alternating(\'00100111010100\') == 5', 'min_operations_alternating(\'01110001010100\') == 3'] }),
  fn({ en: 'Return the largest substring of length 3 made of one repeated digit ("777"), or "" if none.', hi: 'Ek hi digit dohraakar bani lambai 3 ki sabse badi substring ("777"), ya "" agar koi nahi.', sig: 'largest_good_integer(num)', one: true,
    sol: c`def largest_good_integer(num):
    for d in "9876543210":
        if d * 3 in num:
            return d * 3
    return ""`, gen: 'rand_str(R, R.randint(3, 12), "1155")', ex: ['largest_good_integer(\'151115555151\') == \'555\'', 'largest_good_integer(\'515111151515\') == \'111\''] }),
  fn({ en: 'Return the largest-valued odd integer that is a non-empty prefix of the digit string `num` ("" if none): cut after the last odd digit.', hi: 'Digit string `num` ka wo non-empty prefix jo sabse badi value wala odd integer ho ("" agar koi nahi): aakhri odd digit ke baad kaato.', sig: 'largest_odd_number(num)', one: true,
    sol: c`def largest_odd_number(num):
    for i in range(len(num) - 1, -1, -1):
        if int(num[i]) % 2:
            return num[:i + 1]
    return ""`, gen: 'rand_str(R, R.randint(1, 10), "1234567890")', ex: ['largest_odd_number(\'9760110419\') == \'9760110419\'', 'largest_odd_number(\'5701276239\') == \'5701276239\''] }),
  fn({ en: 'Remove the trailing zeros of the positive integer string `num`.', hi: 'Positive integer string `num` ke aakhir ke zeros hatao.', sig: 'remove_trailing_zeros(num)', one: true,
    sol: c`def remove_trailing_zeros(num):
    return num.rstrip("0")`, gen: 'str(R.randint(1, 999)) + "0" * R.randint(0, 4)', ex: ['remove_trailing_zeros(\'7780000\') == \'778\'', 'remove_trailing_zeros(\'2040000\') == \'204\''] }),
  fn({ en: 'Split the binary string into two non-empty parts; the score is (zeros in the left part) + (ones in the right part). Return the maximum score.', hi: 'Binary string ko do non-empty hisson mein todo; score = (left hisse ke zeros) + (right hisse ke ones). Maximum score return karo.', sig: 'max_score_split(s)', one: true,
    sol: c`def max_score_split(s):
    zeros, ones = 0, s.count("1")
    best = 0
    for ch in s[:-1]:
        if ch == "0":
            zeros += 1
        else:
            ones -= 1
        best = max(best, zeros + ones)
    return best`, ref: c`def max_score_split(s):
    return max(s[:i].count("0") + s[i:].count("1") for i in range(1, len(s)))`, gen: 'rand_str(R, R.randint(2, 12), "01")', ex: ['max_score_split(\'010011011111\') == 10', 'max_score_split(\'101001011100\') == 7'] }),
  fn({ en: 'Return `True` if you can make s1 equal to s2 with **at most one** swap of two characters inside one of the strings.', hi: 'Agar ek string ke andar do characters ka **zyada se zyada ek** swap karke s1 ko s2 ke barabar bana sako to `True`.', sig: 'are_almost_equal(s1, s2)',
    sol: c`def are_almost_equal(s1, s2):
    diff = [i for i in range(len(s1)) if s1[i] != s2[i]]
    if not diff:
        return True
    if len(diff) != 2:
        return False
    i, j = diff
    return s1[i] == s2[j] and s1[j] == s2[i]`, ref: c`def are_almost_equal(s1, s2):
    if s1 == s2:
        return True
    a = list(s1)
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            a[i], a[j] = a[j], a[i]
            if "".join(a) == s2:
                return True
            a[i], a[j] = a[j], a[i]
    return False`, gen: '(lambda w: (w, (lambda a, i, j: (a.__setitem__(i, w[j]), a.__setitem__(j, w[i]), "".join(a))[2])(list(w), R.randrange(len(w)), R.randrange(len(w))) if R.random() < 0.6 else rand_str(R, len(w), "abc")))(rand_str(R, R.randint(1, 6), "abc"))', ex: ['are_almost_equal(\'ccaabc\', \'caaaba\') is False', 'are_almost_equal(\'abcaba\', \'abcaba\') is True'] }),
  fn({ en: 'Return `True` if you can swap **exactly one** pair of positions in s to get goal. If s == goal you need a repeated letter to swap harmlessly.', hi: 'Agar s mein positions ki **bilkul ek** jodi swap karke goal mil sake to `True`. Agar s == goal to bina nuksaan swap ke liye koi dohraaya letter chahiye.', sig: 'buddy_strings(s, goal)',
    sol: c`def buddy_strings(s, goal):
    if len(s) != len(goal):
        return False
    if s == goal:
        return len(set(s)) < len(s)
    diff = [i for i in range(len(s)) if s[i] != goal[i]]
    return len(diff) == 2 and s[diff[0]] == goal[diff[1]] and s[diff[1]] == goal[diff[0]]`, ref: c`def buddy_strings(s, goal):
    if len(s) != len(goal):
        return False
    a = list(s)
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            a[i], a[j] = a[j], a[i]
            if "".join(a) == goal:
                return True
            a[i], a[j] = a[j], a[i]
    return False`, gen: '(lambda w: (w, R.choice([w, w[::-1], rand_str(R, len(w), "ab"), w + "a"])))(rand_str(R, R.randint(1, 6), "ab"))', ex: ['buddy_strings(\'aaabbb\', \'aaabbba\') is False', 'buddy_strings(\'baaaab\', \'baaaab\') is True'] }),
  fn({ en: 'Return any string of length n (lowercase letters) in which every letter that occurs, occurs an odd number of times.', hi: 'Lambai n ki koi bhi string (lowercase letters) jisme har aane wala letter odd baar aaye.', sig: 'generate_the_string(n)', one: true,
    mode: 'lambda g, w, a: isinstance(g, str) and len(g) == a[0] and g.islower() and all(g.count(ch) % 2 for ch in set(g))',
    sol: c`def generate_the_string(n):
    return "a" * n if n % 2 else "a" * (n - 1) + "b"`, gen: 'R.randint(1, 30)', cases: '[30, 22]' }),
  fn({ en: 'The score of a string is the sum of |ord(s[i]) − ord(s[i + 1])| over adjacent pairs. Return it.', hi: 'String ka score padosi jodon par |ord(s[i]) − ord(s[i + 1])| ka jod hai. Use return karo.', sig: 'score_of_string(s)', one: true,
    sol: c`def score_of_string(s):
    return sum(abs(ord(a) - ord(b)) for a, b in zip(s, s[1:]))`, gen: 'rand_str(R, R.randint(2, 12), "aez")', ex: ['score_of_string(\'eazezzaeezee\') == 142', 'score_of_string(\'ezzzeeeaezaz\') == 121'] }),
  fn({ en: 'Keep consonants in place; sort the vowels (a, e, i, o, u in either case) by ASCII value and put them back into the vowel positions.', hi: 'Consonants apni jagah rakho; vowels (a, e, i, o, u kisi bhi case mein) ko ASCII value se sort karke vowel positions mein wapas rakho.', sig: 'sort_vowels(s)', one: true,
    sol: c`def sort_vowels(s):
    vowels = set("aeiouAEIOU")
    sorted_v = iter(sorted(ch for ch in s if ch in vowels))
    return "".join(next(sorted_v) if ch in vowels else ch for ch in s)`, gen: 'rand_str(R, R.randint(1, 12), "nOtebOokU")', ex: ['sort_vowels(\'eElUEccEdltU\') == \'EElEUccUdlte\'', 'sort_vowels(\'UOetllOleUt\') == \'OOUtllUleet\''] }),

  h('Practice: full programs', 'Practice: poore programs'),
  prog({ en: '**Words in one name.** Read one camelCase string (first word lowercase, each following word starts with a capital). Print the number of words.', hi: '**Ek naam mein kitne words.** Ek camelCase string padho (pehla word lowercase, har agla word capital se shuru). Words ki ginti print karo.',
    sol: c`s = input().strip()
print(1 + sum(1 for ch in s if ch.isupper()))`, inputs: ['openTheLargeWindowNow', 'hello'], gen: '"".join([rand_str(R, R.randint(1, 4), "abc")] + [R.choice("ABC") + rand_str(R, R.randint(0, 3), "abc") for _ in range(R.randint(0, 4))])' }),
  prog({ en: '**Equal neighbours vanish.** Read a string; repeatedly delete pairs of adjacent equal letters. Print the result, or "Empty String" if nothing is left.', hi: '**Barabar padosi gayab.** Ek string padho; padosi barabar letters ke jode baar-baar hatao. Result print karo, ya kuch na bache to "Empty String".',
    sol: c`s = input().strip()
stack = []
for ch in s:
    if stack and stack[-1] == ch:
        stack.pop()
    else:
        stack.append(ch)
print("".join(stack) or "Empty String")`, inputs: ['xyyzzxa', 'aa'], gen: 'rand_str(R, R.randint(1, 12), "ab")' }),
  prog({ en: '**No two alike side by side.** Read q, then q strings of "A" and "B". For each, print the minimum deletions so that no two adjacent characters are equal.', hi: '**Saath-saath do ek jaise nahi.** q padho, phir "A" aur "B" ki q strings. Har ek ke liye kam se kam deletions print karo taaki koi do padosi characters barabar na hon.',
    sol: c`q = int(input())
for _ in range(q):
    s = input().strip()
    print(sum(1 for a, b in zip(s, s[1:]) if a == b))`, inputs: ['3\nAABBA\nBABAB\nBBBA'], gen: '(lambda q: f"{q}\\n" + "\\n".join(rand_str(R, R.randint(1, 10), "AB") for _ in range(q)))(R.randint(1, 4))' }),
  prog({ en: '**Did every letter appear?** Read a sentence. Print "pangram" if it contains every letter a–z (ignoring case), else "not pangram".', hi: '**Har letter aaya?** Ek sentence padho. Agar usme har letter a–z ho (case ignore) to "pangram", warna "not pangram" print karo.',
    sol: c`s = input().lower()
print("pangram" if all(ch in s for ch in "abcdefghijklmnopqrstuvwxyz") else "not pangram")`, inputs: ['Fix my big jar of quick dew and save the plum zoo', 'Fix my big jar of quick dew and save the plum'], gen: 'R.choice(["The quick brown fox jumps over the lazy dog", "Hello World", "Pack my box with five dozen liquor jugs", "abc DEF"])' }),
  prog({ en: '**Too long words** (contest style). Read n, then n words. Print each word, except that words longer than 10 characters are abbreviated as first letter + number of letters in between + last letter ("localization" → "l10n").', hi: '**Bahut lambe words** (contest style). n padho, phir n words. Har word print karo, lekin 10 characters se lambe words ko pehla letter + beech ke letters ki ginti + aakhri letter likho ("localization" → "l10n").',
    sol: c`n = int(input())
for _ in range(n):
    w = input().strip()
    print(w if len(w) <= 10 else f"{w[0]}{len(w) - 2}{w[-1]}")`, inputs: ['3\nchai\nresponsibilities\nelectromagnetism'], gen: '(lambda ws: f"{len(ws)}\\n" + "\\n".join(ws))([rand_str(R, R.randint(1, 15), "abc") for _ in range(R.randint(1, 5))])' }),
  prog({ en: '**Initials** (OPPE style). Read n, then n full names (two or more words each). For each name print the initials in uppercase separated by dots, followed by the last name in title case: "mohandas karamchand gandhi" → "M.K. Gandhi".', hi: '**Initials** (OPPE style). n padho, phir n poore naam (har ek do ya zyada words). Har naam ke liye initials uppercase mein dots se alag, phir last name title case mein print karo: "mohandas karamchand gandhi" → "M.K. Gandhi".',
    sol: c`n = int(input())
for _ in range(n):
    parts = input().split()
    initials = "".join(p[0].upper() + "." for p in parts[:-1])
    print(initials + " " + parts[-1].capitalize())`, inputs: ['2\nmohandas karamchand gandhi\nAda lovelace'], gen: '(lambda names: f"{len(names)}\\n" + "\\n".join(names))([" ".join(R.choice(["ravi", "Kumar", "SHARMA", "anita", "desai"]) for _ in range(R.randint(2, 4))) for _ in range(R.randint(1, 3))])' }),
  prog({ en: '**Vowel report** (OPPE style). Read lines until a line "END". For each line print the number of vowels (a, e, i, o, u, any case) in it, and finally print the total on a line "TOTAL n".', hi: '**Vowel report** (OPPE style). "END" line aane tak lines padho. Har line ke liye usme vowels (a, e, i, o, u, koi bhi case) ki ginti print karo, aur aakhir mein "TOTAL n" line par kul ginti.',
    sol: c`total = 0
while True:
    line = input()
    if line == "END":
        break
    k = sum(1 for ch in line.lower() if ch in "aeiou")
    print(k)
    total += k
print("TOTAL", total)`, inputs: ['Hello World\nIIT Madras\nEND'], gen: '"\\n".join(rand_str(R, R.randint(0, 10), "aEbx ") for _ in range(R.randint(0, 4))) + "\\nEND"' }),
);
