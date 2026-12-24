// DSA › Chapter 0 › Python OPPE pattern, section 2: medium tasks with loops, dicts, texts and input.
// All problems are original, written for CodeSeekho; only the kind of skill follows the usual exam style.
import { c, p, h, tip, warn, ex, exIn, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('zero-oppe-medium', '0.20 Python OPPE practice 2: medium tasks', '0.20 Python OPPE practice 2: medium kaam',
  p(`Medium tasks need one loop, one container and one good idea. Use this plan:

1. **Say the result type**: a number? a list? a dict? a printed line?
2. **Choose the container**: counting or grouping → dict; no repeats → set; order matters → list.
3. **Write the loop** with the pattern you know (count, collect, best, flag, previous).
4. **Check the end**: does the last group or word get lost?

Half of the medium tasks are "read lines, collect in a dict, print in a certain order". Learn the solved example below until you can write it without looking.`,
    `Medium kaam mein ek loop, ek container aur ek accha idea chahiye. Ye plan use karo:

1. **Result ka type bolo**: number? list? dict? print ki line?
2. **Container chuno**: ginna ya group → dict; dohraav nahi → set; kram zaroori → list.
3. **Loop likho** us pattern se jo tum jaante ho (count, collect, best, flag, previous).
4. **Ant check karo**: aakhri group ya word chhoot to nahi raha?

Aadhe medium kaam hote hain "lines padho, dict mein jama karo, ek kram mein print karo". Neeche ka hal kiya example tab tak seekho jab tak bina dekhe likh na sako.`),
  exIn('Solved: read, collect, sort, print', 'Hal kiya: padho, jama karo, sort karo, print karo', '5\nAsha,Tea,20\nRavi,Bun,15\nAsha,Bun,15\nBina,Tea,20\nRavi,Tea,20', c`n = int(input())
spent = {}
items = {}
for _ in range(n):
    name, item, rupees = input().split(",")
    spent[name] = spent.get(name, 0) + int(rupees)
    items.setdefault(name, []).append(item)

for name in sorted(spent, key=lambda x: (-spent[x], x)):
    print(f"{name}: {spent[name]} ({', '.join(sorted(items[name]))})")`,
    `- \`split(",")\` cuts one line into three texts. Only the third one is a number, so only it gets \`int\`.
- Two dicts share the same keys: one collects money, one collects lists.
- \`key=lambda x: (-spent[x], x)\` sorts by money from high to low, and for equal money by name. Asha and Ravi both spent 35, so Asha comes first.
- Inside an f-string with double quotes, use single quotes: \`{', '.join(...)}\`.`,
    `- \`split(",")\` ek line ko teen texts mein kaat-ta hai. Sirf teesra number hai, isliye sirf uspar \`int\`.
- Do dicts ki keys ek jaisi hain: ek paisa jama karta hai, doosra lists.
- \`key=lambda x: (-spent[x], x)\` paise bade se chhote sort karta hai, aur barabar ho to naam se. Asha aur Ravi dono ne 35 kharch kiye, isliye Asha pehle.
- Double quotes wali f-string ke andar single quotes use karo: \`{', '.join(...)}\`.`),
  quiz(
    mcq('A task says: "Print the clubs in the order in which they first appear." Which container is enough?', 'Task: "Clubs us kram mein print karo jisme wo pehli baar aaye." Kaunsa container kaafi hai?', [['a dict (it keeps the order of adding)', 'dict (jodne ka kram rakhta hai)'], ['a set', 'set'], ['a sorted list', 'sorted list']], 0, 'A set has no order at all.', 'Set mein koi kram nahi hota.'),
    out('d = {}\nd.setdefault("a", []).append(1)\nd.setdefault("a", []).append(2)\nprint(d)', "{'a': [1, 2]}", 'The second call finds the list that is already there.', 'Doosri call ko pehle se bani list milti hai.'),
    out('print(sorted({"b": 2, "a": 2, "c": 5}.items(), key=lambda t: (-t[1], t[0])))', "[('c', 5), ('a', 2), ('b', 2)]", 'High numbers first, equal numbers by key.', 'Bade numbers pehle, barabar hon to key se.'),
  ),

  h('Lists and numbers', 'Lists aur numbers'),
  fn({ en: 'In every run of equal neighbours keep **at most** `k` items (k ≥ 1): `trim_runs([5, 5, 5, 2, 2, 5], 2)` → `[5, 5, 2, 2, 5]`.', hi: 'Barabar padosiyon ki har lagataar line mein **zyada se zyada** `k` items rakho (k ≥ 1): `trim_runs([5, 5, 5, 2, 2, 5], 2)` → `[5, 5, 2, 2, 5]`.', sig: 'trim_runs(a, k)', sol: c`def trim_runs(a, k):
    out = []
    run = 0
    prev = None
    for x in a:
        run = run + 1 if x == prev else 1
        if run <= k:
            out.append(x)
        prev = x
    return out`, gen: '(rand_list(R, lo=0, hi=1), R.randint(1, 3))', ex: ['trim_runs([5, 5, 5, 2, 2, 5], 2) == [5, 5, 2, 2, 5]'] }),
  fn({ en: 'Return all **different value pairs** `(x, y)` with x ≤ y and x + y = total that can be formed from two positions of the list, sorted, each pair once.', hi: 'List ki do positions se banne wali sab **alag value jodiyan** `(x, y)`, x ≤ y aur x + y = total, sorted return karo, har jodi ek baar.', sig: 'value_pairs(a, total)', sol: c`def value_pairs(a, total):
    seen = set()
    pairs = set()
    for x in a:
        if total - x in seen:
            pairs.add((min(x, total - x), max(x, total - x)))
        seen.add(x)
    return sorted(pairs)`, gen: '(rand_list(R, lo=-3, hi=6), R.randint(-2, 9))', ex: ['value_pairs([1, 5, 3, 3, 1], 6) == [(1, 5), (3, 3)]'] }),
  fn({ en: 'Add 1 to the item at position 0, subtract 2 from position 1, add 3 to position 2, subtract 4 from position 3, and so on. Return a new list.', hi: 'Position 0 ke item mein 1 jodo, position 1 se 2 ghatao, position 2 mein 3 jodo, position 3 se 4 ghatao, aise hi. Nayi list return karo.', sig: 'wave_change(a)', one: true, sol: c`def wave_change(a):
    return [x + i + 1 if i % 2 == 0 else x - i - 1 for i, x in enumerate(a)]`, gen: 'rand_list(R)', ex: ['wave_change([10, 10, 10, 10]) == [11, 8, 13, 6]'] }),
  fn({ en: 'Return the number of the column with the largest sum and that sum as a tuple `(column, sum)`; the leftmost if equal.', hi: 'Sabse bade jod wale column ka number aur wo jod tuple `(column, sum)` mein return karo; barabar ho to sabse left wala.', sig: 'heaviest_column(grid)', one: true, sol: c`def heaviest_column(grid):
    best = None
    for c in range(len(grid[0])):
        s = sum(row[c] for row in grid)
        if best is None or s > best[1]:
            best = (c, s)
    return best`, gen: '(lambda c: [rand_list(R, c, lo=-3, hi=5) for _ in range(R.randint(1, 4))])(R.randint(1, 4))', ex: ['heaviest_column([[1, 5], [4, 0]]) == (0, 5)'] }),
  fn({ en: 'Group whole numbers ≥ 0 by their **digit sum**: dict digit sum → list of numbers in increasing order.', hi: 'Poore numbers ≥ 0 ko **digit sum** se group karo: dict digit sum → badhte kram mein numbers ki list.', sig: 'by_digit_sum(nums)', one: true, sol: c`def by_digit_sum(nums):
    groups = {}
    for x in sorted(nums):
        key = sum(int(d) for d in str(x))
        groups.setdefault(key, []).append(x)
    return groups`, gen: 'rand_list(R, lo=0, hi=60)', ex: ['by_digit_sum([21, 5, 12]) == {5: [5], 3: [12, 21]}'] }),
  fn({ en: 'Keep only the multiples of `d`, then move the **last** of them to the front. Return the new list.', hi: 'Sirf `d` ke multiples rakho, phir unme se **aakhri** ko aage le aao. Nayi list return karo.', sig: 'keep_and_turn(a, d)', sol: c`def keep_and_turn(a, d):
    kept = [x for x in a if x % d == 0]
    return kept[-1:] + kept[:-1]`, gen: '(rand_list(R, lo=0, hi=20), R.randint(1, 5))', ex: ['keep_and_turn([3, 4, 9, 6], 3) == [6, 3, 9]', 'keep_and_turn([1], 2) == []'], hint: ['Slices such as kept[-1:] also work for an empty list.', 'kept[-1:] jaise slices khaali list par bhi chalte hain.'] }),
  fn({ en: 'The items at the positions 0, 2, 4, … move one place to the right **among themselves** (the last of them goes to position 0). The other items stay.', hi: 'Positions 0, 2, 4, … ke items **aapas mein** ek jagah right khisakte hain (unme aakhri position 0 par). Baaki items wahin.', sig: 'turn_even_places(a)', one: true, sol: c`def turn_even_places(a):
    out = a[:]
    even = a[::2]
    out[::2] = even[-1:] + even[:-1]
    return out`, gen: 'rand_list(R)', ex: ['turn_even_places([1, 2, 3, 4, 5]) == [5, 2, 1, 4, 3]'] }),
  fn({ en: 'Split the list into `k` parts in order, as **equal** as possible; the longer parts come first. Return a list of k lists (some may be empty).', hi: 'List ko kram mein `k` hisson mein baanto, jitna ho sake **barabar**; lambe hisse pehle. k lists ki list return karo (kuch khaali ho sakti hain).', sig: 'fair_parts(a, k)', sol: c`def fair_parts(a, k):
    size, extra = divmod(len(a), k)
    parts = []
    start = 0
    for i in range(k):
        end = start + size + (1 if i < extra else 0)
        parts.append(a[start:end])
        start = end
    return parts`, gen: '(rand_list(R), R.randint(1, 5))', ex: ['fair_parts([1, 2, 3, 4, 5], 3) == [[1, 2], [3, 4], [5]]', 'fair_parts([1], 2) == [[1], []]'] }),
  fn({ en: 'Combine the list from left to right: start with the first number; add the second, then take the **distance** |result − third|, add the fourth, distance to the fifth, and so on. Return the result.', hi: 'List ko left se right milao: pehle number se shuru; doosra jodo, phir teesre se **doori** |result − teesra| lo, chautha jodo, paanchve se doori, aise hi. Result return karo.', sig: 'fold_alternately(a)', one: true, sol: c`def fold_alternately(a):
    result = a[0]
    for i in range(1, len(a)):
        if i % 2 == 1:
            result += a[i]
        else:
            result = abs(result - a[i])
    return result`, gen: 'rand_list(R, R.randint(1, 8))', ex: ['fold_alternately([4, 6, 13, 2]) == 5', 'fold_alternately([7]) == 7'] }),
  fn({ en: 'What kind of sequence is it (at least 3 numbers)? Return `"plus d"` if every step adds the same d, `"times r"` if every step multiplies by the same whole number r, else `"other"`. Check "plus" first. No number is 0.', hi: 'Ye kaisa sequence hai (kam se kam 3 numbers)? Har kadam same d jodta ho to `"plus d"`, har kadam same poore number r se guna karta ho to `"times r"`, warna `"other"` return karo. "plus" pehle check karo. Koi number 0 nahi.', sig: 'sequence_kind(a)', one: true, sol: c`def sequence_kind(a):
    d = a[1] - a[0]
    if all(a[i] - a[i - 1] == d for i in range(1, len(a))):
        return f"plus {d}"
    if a[1] % a[0] == 0:
        r = a[1] // a[0]
        if all(a[i] == a[i - 1] * r for i in range(1, len(a))):
            return f"times {r}"
    return "other"`, gen: '(lambda s, k, n: [s + 50 + k * i for i in range(n)] if (w := R.random()) < 0.4 else [s * k ** i for i in range(n)] if w < 0.8 else rand_list(R, n, lo=1, hi=5))(R.randint(1, 5), R.randint(-3, 4) or 2, R.randint(3, 6))', ex: ['sequence_kind([3, 7, 11]) == "plus 4"', 'sequence_kind([2, 6, 18]) == "times 3"', 'sequence_kind([1, 2, 4, 7]) == "other"'] }),
  fn({ en: '**Snakes and ladders.** You stand on field 0; the goal is field `last`. For each roll move forward; if the roll would lead **beyond** the goal, stay. If you land on a field that is a key of `jumps`, go to its value (only once per roll). Return the final field.', hi: '**Saanp-seedhi.** Tum field 0 par ho; goal field `last`. Har roll par aage badho; roll goal ke **paar** le jaaye to wahin raho. Jis field par pahuncho wo `jumps` ki key ho to uski value par jao (ek roll mein ek baar). Aakhri field return karo.', sig: 'board_position(jumps, rolls, last)', sol: c`def board_position(jumps, rolls, last):
    pos = 0
    for r in rolls:
        if pos + r <= last:
            pos += r
            pos = jumps.get(pos, pos)
    return pos`, gen: '({x: R.randint(0, 20) for x in R.sample(range(1, 20), 4)}, [R.randint(1, 6) for _ in range(R.randint(0, 9))], 20)', ex: ['board_position({3: 11, 14: 4}, [3, 3, 6], 20) == 10', 'board_position({}, [6, 6, 6, 6], 20) == 18'] }),
  fn({ en: '**Hand cricket.** Both players show numbers. While they differ, the batter scores his number; if they are equal, he is out (this ball doesn\'t count). If the batter shows 0, he scores the bowler\'s number. Return the runs.', hi: '**Hand cricket.** Dono players numbers dikhate hain. Alag hon to batter ko apna number milta hai; barabar ho to out (wo ball nahi ginti). Batter 0 dikhaye to use bowler ka number milta hai. Runs return karo.', sig: 'hand_cricket(bat, bowl)', sol: c`def hand_cricket(bat, bowl):
    runs = 0
    for a, b in zip(bat, bowl):
        if a == b:
            break
        runs += b if a == 0 else a
    return runs`, gen: '(lambda n: ([R.randint(0, 6) for _ in range(n)], [R.randint(0, 6) for _ in range(n)]))(R.randint(0, 9))', ex: ['hand_cricket([4, 0, 6, 2], [1, 5, 6, 3]) == 9'] }),
  fn({ en: '**Grace marks.** Round every mark up to the next multiple of 5, but only if the difference is 1 or 2; marks below 38 stay. Return a new list.', hi: '**Grace marks.** Har mark ko agle 5 ke multiple tak badhao, par sirf tab jab fark 1 ya 2 ho; 38 se kam marks waise hi. Nayi list return karo.', sig: 'grace_marks(marks)', one: true, sol: c`def grace_marks(marks):
    out = []
    for m in marks:
        up = (m + 4) // 5 * 5
        if m >= 38 and up - m <= 2:
            out.append(up)
        else:
            out.append(m)
    return out`, gen: 'rand_list(R, lo=30, hi=100)', ex: ['grace_marks([73, 67, 38, 33]) == [75, 67, 40, 33]'] }),
  fn({ en: 'Walk clockwise around the **border** of the grid, starting in the top left corner, and return the values as a list (each cell once). The grid has at least 2 rows and 2 columns.', hi: 'Grid ke **border** par upar left kone se clockwise chalo aur values ki list return karo (har cell ek baar). Kam se kam 2 rows aur 2 columns.', sig: 'border_walk(grid)', one: true, sol: c`def border_walk(grid):
    top = grid[0]
    right = [row[-1] for row in grid[1:]]
    bottom = grid[-1][:-1][::-1]
    left = [row[0] for row in grid[1:-1]][::-1]
    return top + right + bottom + left`, gen: '(lambda c: [rand_list(R, c, lo=0, hi=9) for _ in range(R.randint(2, 4))])(R.randint(2, 4))', ex: ['border_walk([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == [1, 2, 3, 6, 9, 8, 7, 4]'] }),

  h('Texts', 'Texts'),
  fn({ en: 'Reverse every **third** word of the sentence (the 3rd, 6th, 9th …); words are separated by one space.', hi: 'Sentence ka har **teesra** word (3rd, 6th, 9th …) ulta karo; words ek space se alag.', sig: 'flip_every_third(sentence)', one: true, sol: c`def flip_every_third(sentence):
    words = sentence.split(" ")
    for i in range(2, len(words), 3):
        words[i] = words[i][::-1]
    return " ".join(words)`, gen: '" ".join(rand_str(R, R.randint(1, 4), "abc") for _ in range(R.randint(1, 8)))', ex: ['flip_every_third("we love clean code") == "we love naelc code"'] }),
  fn({ en: 'A sentence is **valid** if it is not empty, starts with a capital letter, ends with `.`, `!` or `?`, has no two spaces in a row, and no such end sign anywhere else. Return `True` or `False`.', hi: 'Sentence **valid** hai agar khaali nahi, capital letter se shuru, `.`, `!` ya `?` par khatam, lagataar do spaces nahi, aur aisa end sign kahin aur nahi. `True` ya `False` return karo.', sig: 'valid_sentence(s)', one: true, sol: c`def valid_sentence(s):
    if s == "" or not s[0].isupper() or s[-1] not in ".!?":
        return False
    if "  " in s:
        return False
    return not any(ch in ".!?" for ch in s[:-1])`, gen: 'R.choice(["Hi", "hi", "We  go", "We go", "We. go", "It is ok"]) + R.choice([".", "!", "", "?", ".."])', cases: '["", "A.", "."]', ex: ['valid_sentence("We go.") == True', 'valid_sentence("We  go.") == False'] }),
  fn({ en: 'Behind every word with at least two vowels write the number of its vowels in brackets: `"data is power"` → `"data(2) is power(2)"`. (Small letters only, one space between words.)', hi: 'Kam se kam do vowels wale har word ke peeche vowels ki ginti bracket mein likho: `"data is power"` → `"data(2) is power(2)"`. (Sirf chhote letters, words ke beech ek space.)', sig: 'tag_vowels(s)', one: true, sol: c`def tag_vowels(s):
    out = []
    for w in s.split(" "):
        v = sum(1 for ch in w if ch in "aeiou")
        out.append(f"{w}({v})" if v >= 2 else w)
    return " ".join(out)`, gen: '" ".join(rand_str(R, R.randint(1, 5), "aebc") for _ in range(R.randint(1, 5)))', ex: ['tag_vowels("data is power") == "data(2) is power(2)"'] }),
  fn({ en: 'Replace every vowel by the **next vowel** (a → e → i → o → u → a) and every other letter stays. Capitals stay capitals.', hi: 'Har vowel ko **agle vowel** se badlo (a → e → i → o → u → a), baaki letters waise hi. Capital capital rahe.', sig: 'next_vowels(s)', one: true, sol: c`def next_vowels(s):
    order = "aeioua"
    out = []
    for ch in s:
        i = order.find(ch.lower())
        if i == -1:
            out.append(ch)
        else:
            new = order[i + 1]
            out.append(new.upper() if ch.isupper() else new)
    return "".join(out)`, gen: 'rand_str(R, R.randint(0, 9), "aeiouAUbx ")', ex: ['next_vowels("Uma is ok") == "Ame os uk"'] }),
  fn({ en: 'Hide the consonants: replace every letter that is not a vowel by `#`; digits, spaces and signs stay. But the **first letter of the whole text** always stays visible.', hi: 'Consonants chhupao: jo letter vowel nahi use `#` se badlo; digits, spaces, nishaan waise hi. Par **poore text ka pehla letter** hamesha dikhe.', sig: 'hide_consonants(s)', one: true, sol: c`def hide_consonants(s):
    out = []
    shown_first = False
    for ch in s:
        if ch.isalpha() and not shown_first:
            out.append(ch)
            shown_first = True
        elif ch.isalpha() and ch.lower() not in "aeiou":
            out.append("#")
        else:
            out.append(ch)
    return "".join(out)`, gen: 'rand_str(R, R.randint(0, 9), "abcEK 1!")', ex: ['hide_consonants("Data 101") == "Da#a 101"', 'hide_consonants("1 bus") == "1 bu#"'] }),
  fn({ en: 'Solve an equation of the form `"3x + 5 = 20"` or `"2x - 7 = 1"` (whole numbers, spaces exactly like this, the coefficient is written even if it is 1). Return x as a float.', hi: '`"3x + 5 = 20"` ya `"2x - 7 = 1"` jaisi equation hal karo (poore numbers, spaces theek aise hi, 1 ho to bhi coefficient likha hai). x float mein return karo.', sig: 'solve_x(equation)', one: true, mode: 'float', sol: c`def solve_x(equation):
    a, sign, b, _, c = equation.split()
    a = int(a[:-1])                 # without the x
    b = int(b) if sign == "+" else -int(b)
    return (int(c) - b) / a`, gen: 'f"{R.choice([-4, -1, 1, 2, 3, 5])}x {R.choice(\'+-\')} {R.randint(0, 20)} = {R.randint(-20, 40)}"', ex: ['solve_x("3x + 5 = 20") == 5.0', 'solve_x("2x - 7 = 1") == 4.0'] }),
  fn({ en: 'A text such as `"2*3 + 4*1 + 5*5"` contains only products joined by ` + `. Return its value without `eval`.', hi: '`"2*3 + 4*1 + 5*5"` jaise text mein sirf ` + ` se jude products hain. `eval` ke bina uski value return karo.', sig: 'sum_products(text)', one: true, forbid: ['eval'], sol: c`def sum_products(text):
    total = 0
    for part in text.split(" + "):
        product = 1
        for x in part.split("*"):
            product *= int(x)
        total += product
    return total`, gen: '" + ".join("*".join(str(R.randint(0, 9)) for _ in range(R.randint(1, 3))) for _ in range(R.randint(1, 4)))', ex: ['sum_products("2*3 + 4*1 + 5*5") == 35', 'sum_products("7") == 7'] }),
  fn({ en: 'Chess moves: `"Nf3"` means knight to f3. The letters are K king, Q queen, R rook, B bishop, N knight; a move without a capital letter is a pawn move (`"e4"`). An `x` before the square means that a piece is taken. Return for example `"knight to f3"`, `"pawn to e4"` or `"bishop takes c6"`.', hi: 'Chess moves: `"Nf3"` yaani knight to f3. Letters: K king, Q queen, R rook, B bishop, N knight; capital letter na ho to pawn ki chaal (`"e4"`). Square se pehle `x` ka matlab mohra maara. Jaise `"knight to f3"`, `"pawn to e4"` ya `"bishop takes c6"` return karo.', sig: 'chess_words(move)', one: true, sol: c`def chess_words(move):
    names = {"K": "king", "Q": "queen", "R": "rook", "B": "bishop", "N": "knight"}
    piece = "pawn"
    if move[0] in names:
        piece = names[move[0]]
        move = move[1:]
    if move[0] == "x":
        return f"{piece} takes {move[1:]}"
    return f"{piece} to {move}"`, gen: 'R.choice(["", "K", "Q", "R", "B", "N"]) + R.choice(["", "x"]) + R.choice("abcdefgh") + str(R.randint(1, 8))', ex: ['chess_words("Nf3") == "knight to f3"', 'chess_words("Bxc6") == "bishop takes c6"', 'chess_words("e4") == "pawn to e4"'] }),
  fn({ en: 'Reverse the order of the **digits** in the text; all other characters stay where they are: `"a1b23"` → `"a3b21"`.', hi: 'Text ke **digits** ka kram ulta karo; baaki characters apni jagah: `"a1b23"` → `"a3b21"`.', sig: 'digits_turned(s)', one: true, sol: c`def digits_turned(s):
    digits = [ch for ch in s if ch.isdigit()]
    out = []
    for ch in s:
        out.append(digits.pop() if ch.isdigit() else ch)
    return "".join(out)`, gen: 'rand_str(R, R.randint(0, 9), "ab1234")', ex: ['digits_turned("a1b23") == "a3b21"'], hint: ['pop() takes the digits from the back: exactly the reversed order.', 'pop() digits ko peeche se leta hai: theek ulta kram.'] }),
  fn({ en: 'Names such as `"rani kumari devi"` (at least two words). Shorten each to `"Devi, R. K."` and return the list sorted alphabetically.', hi: '`"rani kumari devi"` jaise naam (kam se kam do words). Har ek ko `"Devi, R. K."` banao aur list alphabetical sort karke return karo.', sig: 'library_names(names)', one: true, sol: c`def library_names(names):
    out = []
    for name in names:
        *first, last = name.split()
        initials = " ".join(w[0].upper() + "." for w in first)
        out.append(f"{last.capitalize()}, {initials}")
    return sorted(out)`, gen: '[" ".join(R.choice(["rani", "amit", "devi", "roy", "om"]) for _ in range(R.randint(2, 3))) for _ in range(R.randint(0, 5))]', ex: ['library_names(["rani kumari devi", "amit roy"]) == ["Devi, R. K.", "Roy, A."]'] }),
  fn({ en: 'Return the words that contain a letter **twice in a row** (like `letter`), in order, ignoring capitals.', hi: 'Wo words kram se return karo jinme koi letter **lagataar do baar** ho (jaise `letter`), capital ka fark nahi.', sig: 'double_letter_words(sentence)', one: true, sol: c`def double_letter_words(sentence):
    found = []
    for w in sentence.split():
        low = w.lower()
        if any(low[i] == low[i + 1] for i in range(len(low) - 1)):
            found.append(w)
    return found`, gen: '" ".join(rand_str(R, R.randint(1, 5), "abA") for _ in range(R.randint(0, 5)))', ex: ['double_letter_words("a tree and Aark bus") == ["tree", "Aark"]'] }),
  fn({ en: 'Count the words whose first letter equals the last letter but whose **second** letter differs from the **second last**. Words need at least 4 letters to count.', hi: 'Un words ko gino jinka pehla letter aakhri ke barabar ho par **doosra** letter **aakhri se doosre** se alag ho. Kam se kam 4 letters wale words hi ginte hain.', sig: 'frame_words(words)', one: true, sol: c`def frame_words(words):
    return sum(1 for w in words if len(w) >= 4 and w[0] == w[-1] and w[1] != w[-2])`, gen: '[rand_str(R, R.randint(1, 6), "ab") for _ in range(R.randint(0, 7))]', ex: ['frame_words(["arena", "noon", "abca", "aba"]) == 2'] }),
  fn({ en: 'Return the list of all words that come **directly after** the word `w` (ignoring capitals). If w is followed by w, the second w counts as a following word.', hi: 'Un sab words ki list return karo jo word `w` ke **theek baad** aate hain (capital ka fark nahi). w ke baad w aaye to doosra w bhi gina jaata hai.', sig: 'words_after(sentence, w)', sol: c`def words_after(sentence, w):
    words = sentence.split()
    return [words[i + 1] for i in range(len(words) - 1) if words[i].lower() == w.lower()]`, gen: '(" ".join(R.choice(["the", "The", "sea", "sun"]) for _ in range(R.randint(0, 8))), "the")', ex: ['words_after("The sun and the sea", "the") == ["sun", "sea"]'] }),

  h('Read and print', 'Padho aur print karo'),
  prog({ en: 'Films watched: read lines `title;h:mm` until the line `stop`. Print the total time as `Hh MMm` (minutes two digits), and on the next line the **different** titles in alphabetical order separated by `, `.', hi: 'Dekhi hui filmein: `title;h:mm` lines padho jab tak `stop` na aaye. Kul samay `Hh MMm` (minutes do digits) print karo, aur agli line mein **alag** titles alphabetical, `, ` se alag.', inputs: ['Lagaan;3:44\nDangal;2:41\nLagaan;3:44\nstop', 'A;0:05\nstop'], gen: '"\\n".join([f"{R.choice([\'Lagaan\', \'Dangal\', \'Sholay\', \'PK\'])};{R.randint(0, 3)}:{R.randint(0, 59):02d}" for _ in range(R.randint(1, 5))] + ["stop"])', sol: c`total = 0
titles = set()
while True:
    line = input()
    if line == "stop":
        break
    title, time = line.split(";")
    h, m = time.split(":")
    total += int(h) * 60 + int(m)
    titles.add(title)
print(f"{total // 60}h {total % 60:02d}m")
print(", ".join(sorted(titles)))` }),
  prog({ en: 'Orders: read `n`, then `n` lines `id item amount status` where status is `done`, `open` or `cancelled`. Print for each item with at least one `done` order `item total` (only done orders), highest total first, equal: alphabetically. At the end print `lost x` with the sum of the cancelled orders.', hi: 'Orders: `n` padho, phir `n` lines `id item amount status`, status `done`, `open` ya `cancelled`. Jis item ka kam se kam ek `done` order ho uske liye `item total` (sirf done) print karo, sabse bada total pehle, barabar ho to alphabetical. Ant mein `lost x` print karo: cancelled orders ka jod.', inputs: ['4\n1 pen 20 done\n2 book 90 cancelled\n3 pen 5 done\n4 bag 25 done'], gen: '(lambda n: f"{n}\\n" + "\\n".join(f"{i} {R.choice([\'pen\', \'book\', \'bag\'])} {R.randint(1, 9) * 10} {R.choice([\'done\', \'done\', \'open\', \'cancelled\'])}" for i in range(n)))(R.randint(1, 8))', sol: c`n = int(input())
total = {}
lost = 0
for _ in range(n):
    _id, item, amount, status = input().split()
    if status == "done":
        total[item] = total.get(item, 0) + int(amount)
    elif status == "cancelled":
        lost += int(amount)
for item in sorted(total, key=lambda x: (-total[x], x)):
    print(item, total[item])
print("lost", lost)` }),
  prog({ en: 'Read a line of text. Print how often each digit occurs, one per line as `digit: count`, in increasing order of the digits, only digits that occur; if there is none print `no digits`.', hi: 'Text ki line padho. Har digit kitni baar hai `digit: count` ki tarah print karo, digits badhte kram mein, sirf jo aate hain; ek bhi na ho to `no digits`.', inputs: ['Room 101, floor 3', 'no numbers here'], gen: 'rand_str(R, R.randint(1, 12), "ab 0123")', sol: c`text = input()
found = False
for d in "0123456789":
    if text.count(d) > 0:
        print(f"{d}: {text.count(d)}")
        found = True
if not found:
    print("no digits")` }),
  prog({ en: 'Money transfers: read lines `from to amount` until the line `end`. Everyone starts with 0. Print each person\'s final balance as `name balance`, alphabetically.', hi: 'Paise ke transfers: `from to amount` lines padho jab tak `end` na aaye. Sab 0 se shuru karte hain. Har insaan ka aakhri balance `name balance`, alphabetical print karo.', inputs: ['asha ravi 50\nravi bina 20\nend'], gen: '"\\n".join(["{} {} {}".format(*R.sample(["asha", "ravi", "bina", "dev"], 2), R.randint(1, 50)) for _ in range(R.randint(1, 7))] + ["end"])', sol: c`balance = {}
while True:
    line = input()
    if line == "end":
        break
    a, b, amount = line.split()
    balance[a] = balance.get(a, 0) - int(amount)
    balance[b] = balance.get(b, 0) + int(amount)
for name in sorted(balance):
    print(name, balance[name])` }),
  prog({ en: 'Read `n` (even) and `n` lines of text. Exchange the lines in pairs (1 ↔ 2, 3 ↔ 4, …) and print the first line of every new pair **backwards**.', hi: '`n` (even) aur `n` lines padho. Lines ki jodiyon mein adla-badli karo (1 ↔ 2, 3 ↔ 4, …) aur har nayi jodi ki pehli line **ulti** print karo.', inputs: ['4\nred\nblue\ncat\ndog'], gen: '(lambda n: f"{n}\\n" + "\\n".join(rand_str(R, R.randint(1, 5), "abcd") for _ in range(n)))(R.choice([2, 4, 6]))', sol: c`n = int(input())
lines = [input() for _ in range(n)]
for i in range(0, n, 2):
    print(lines[i + 1][::-1])
    print(lines[i])` }),
);
