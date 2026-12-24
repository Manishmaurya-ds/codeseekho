// DSA › Stacks › 2. Reading structured text with a stack: brackets, tags, postfix, calculators. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('stack-parsing', 'Reading expressions with a stack: brackets, postfix and calculators', 'Stack se expressions padhna: brackets, postfix aur calculators',
  p(`How does a calculator understand \`2 + 3 * (4 - 1)\`? How does a browser know which \`</li>\` closes which \`<li>\`? How does Python read \`f(g(x), [1, 2])\`? Reading such **nested** text is called *parsing*, and a stack is the natural tool, because the part you opened last must be finished first.

**Three ways to write the same sum**

| Notation | Example | Where is the operator? |
|---|---|---|
| infix | \`(5 + 2) * 3\` | between its two numbers (what people write) |
| postfix | \`5 2 + 3 *\` | after its two numbers |
| prefix | \`* + 5 2 3\` | before its two numbers |

Infix needs brackets and priority rules (\`*\` before \`+\`). Postfix needs **neither**: you simply do each operator when you meet it, on the last two results. That's why calculators and many languages (including the Python virtual machine) turn your code into a postfix-like form first.`,
    `Calculator \`2 + 3 * (4 - 1)\` kaise samajhta hai? Browser kaise jaanta hai ki kaunsa \`</li>\` kis \`<li>\` ko band karta hai? Python \`f(g(x), [1, 2])\` kaise padhta hai? Aise **nested** text ko padhna *parsing* kehlata hai, aur stack iska swabhaavik tool hai, kyunki jo hissa aakhir mein khola wo pehle khatam hona chahiye.

**Ek hi hisaab likhne ke teen tareeke**

| Notation | Example | Operator kahan hai? |
|---|---|---|
| infix | \`(5 + 2) * 3\` | apne do numbers ke beech (jo log likhte hain) |
| postfix | \`5 2 + 3 *\` | apne do numbers ke baad |
| prefix | \`* + 5 2 3\` | apne do numbers se pehle |

Infix ko brackets aur priority niyam (\`*\` pehle, \`+\` baad mein) chahiye. Postfix ko **dono nahi**: operator milte hi use aakhri do results par kar do. Isiliye calculators aur kai languages (Python ki virtual machine bhi) tumhare code ko pehle postfix jaisa bana leti hain.`),

  h('Evaluating postfix', 'Postfix ki value nikaalna'),
  ex('Numbers wait, operators act', 'Numbers intezaar karte hain, operators kaam', c`def evaluate(text):
    stack = []
    for token in text.split():
        if token in ("+", "-", "*", "/"):
            b = stack.pop()              # the SECOND number was pushed last
            a = stack.pop()
            if token == "+": stack.append(a + b)
            elif token == "-": stack.append(a - b)
            elif token == "*": stack.append(a * b)
            else: stack.append(a / b)
        else:
            stack.append(int(token))
        print(f"{token:>3}  stack: {stack}")
    return stack.pop()

print("answer:", evaluate("5 2 + 8 3 - * 4 /"))`,
    `- A number is pushed: it waits until an operator needs it.
- An operator takes the last two results. Careful with the order: the first pop is the **right** number. For \`8 3 -\` that gives a = 8, b = 3.
- The result goes back on the stack, ready for the next operator. At the end exactly one value is left.
- One push per token and at most two pops: O(n).`,
    `- Number push hota hai: wo tab tak intezaar karta hai jab tak kisi operator ko uski zaroorat na ho.
- Operator aakhri do results leta hai. Kram ka dhyaan: pehla pop **right** wala number hai. \`8 3 -\` mein a = 8, b = 3.
- Result wapas stack par jaata hai, agle operator ke liye taiyaar. Ant mein bilkul ek value bachti hai.
- Har token par ek push aur zyada se zyada do pops: O(n).`),

  h('From infix to postfix', 'Infix se postfix'),
  p(`The famous method (called *shunting-yard*, because it moves tokens like train wagons over a side track) uses one stack for operators:

- a number goes straight to the output;
- an operator first sends to the output every operator on the stack that has **higher or equal** priority, then it is pushed itself;
- \`(\` is pushed; \`)\` sends operators to the output until the matching \`(\` is found, and both brackets disappear;
- at the end, everything left on the stack goes to the output.

"Higher or equal" makes \`8 - 3 - 2\` mean (8 − 3) − 2. For powers (\`**\`) we use only "higher", because \`2 ** 3 ** 2\` means \`2 ** (3 ** 2)\`.`,
    `Mashhoor tareeka (*shunting-yard*, kyunki ye tokens ko side track par train ke dabbon ki tarah hilaata hai) operators ke liye ek stack use karta hai:

- number seedha output mein;
- operator pehle stack ke un saare operators ko output mein bhejta hai jinki priority **zyada ya barabar** hai, phir khud push hota hai;
- \`(\` push hota hai; \`)\` operators ko output mein bhejta hai jab tak matching \`(\` na mile, aur dono brackets gayab;
- ant mein stack par bacha sab output mein.

"Zyada ya barabar" se \`8 - 3 - 2\` ka matlab (8 − 3) − 2 hota hai. Powers (\`**\`) ke liye sirf "zyada", kyunki \`2 ** 3 ** 2\` ka matlab \`2 ** (3 ** 2)\` hai.`),
  ex('Convert, then compute', 'Badlo, phir hisaab karo', c`PRIORITY = {"+": 1, "-": 1, "*": 2, "/": 2}

def to_postfix(tokens):
    out, ops = [], []
    for t in tokens:
        if t.isdigit():
            out.append(t)
        elif t == "(":
            ops.append(t)
        elif t == ")":
            while ops[-1] != "(":
                out.append(ops.pop())
            ops.pop()                                # throw away the "("
        else:
            while ops and ops[-1] != "(" and PRIORITY[ops[-1]] >= PRIORITY[t]:
                out.append(ops.pop())
            ops.append(t)
    return " ".join(out + ops[::-1])                 # the rest, top first

for text in ("2 + 3 * 4", "( 2 + 3 ) * 4", "8 - 3 - 2", "2 * ( 3 + 4 * 5 )"):
    print(f"{text:22} ->  {to_postfix(text.split())}")`,
    `- In \`2 + 3 * 4\` the \`+\` stays on the stack while \`*\` is pushed above it, so \`*\` comes out first: multiplication before addition.
- In \`8 - 3 - 2\` the second \`-\` first sends the earlier one to the output (equal priority): left to right.
- The numbers never change their order; only the operators move.`,
    `- \`2 + 3 * 4\` mein \`+\` stack par rehta hai aur \`*\` uske upar push hota hai, isliye \`*\` pehle nikalta hai: guna pehle, jod baad mein.
- \`8 - 3 - 2\` mein doosra \`-\` pehle wale ko output mein bhejta hai (barabar priority): left se right.
- Numbers ka kram kabhi nahi badalta; sirf operators hilte hain.`),

  h('Matching HTML tags', 'HTML tags match karna'),
  ex('Which tag was opened last?', 'Kaunsa tag aakhir mein khula?', c`import re

def tags_ok(page):
    waiting = []
    for closing, name in re.findall(r"<(/?)(\w+)[^<>]*>", page):
        if not closing:
            waiting.append(name)
        elif not waiting or waiting.pop() != name:
            return False
    return not waiting

print(tags_ok('<ul class="menu"><li>Tea</li><li>Milk</li></ul>'))
print(tags_ok("<b><i>oops</b></i>"))`,
    `- The pattern finds each tag: an optional \`/\`, the name, and then anything up to \`>\` (that part skips attributes like class="menu").
- An opening tag waits on the stack; a closing tag must match the one opened last.
- \`<b><i>…</b>\` fails, because \`i\` was opened last and must be closed first.`,
    `- Pattern har tag dhoondhta hai: optional \`/\`, naam, aur phir \`>\` tak kuch bhi (ye hissa class="menu" jaise attributes chhod deta hai).
- Khulta tag stack par intezaar karta hai; band hone wala tag aakhir mein khule wale se match hona chahiye.
- \`<b><i>…</b>\` fail hota hai, kyunki \`i\` aakhir mein khula tha aur pehle band hona chahiye.`),
  tip(`When nested parts carry data (a half-built string, a number, a partial sum), push that **state** on the stack at "(" and take it back at ")". Decoding \`3[a2[c]]\`, calculators and scores of nested brackets all work this way.`,
    `Jab nested hisson mein data ho (aadhi bani string, number, adhoora jod), to "(" par wo **state** stack par push karo aur ")" par wapas lo. \`3[a2[c]]\` decode karna, calculators aur nested brackets ke scores sab aise chalte hain.`),
  warn(`The calculators here round division **towards zero**: −7 / 2 = −3. Python's \`//\` rounds down: −7 // 2 = −4. Use \`int(a / b)\` for small numbers, or work with \`abs\` and put the sign back.`,
    `Yahan ke calculators division ko **zero ki taraf** round karte hain: −7 / 2 = −3. Python ka \`//\` neeche round karta hai: −7 // 2 = −4. Chhote numbers ke liye \`int(a / b)\`, ya \`abs\` se kaam karke sign wapas lagao.`),

  quiz(
    out('s = []\nfor t in "7 4 - 2 *".split():\n    if t.isdigit():\n        s.append(int(t))\n    else:\n        b, a = s.pop(), s.pop()\n        s.append(a - b if t == "-" else a * b)\nprint(s)', '[6]', '(7 − 4) · 2.', '(7 − 4) · 2.'),
    mcq('Postfix of (6 + 1) * (9 - 4)?', '(6 + 1) * (9 - 4) ka postfix?', ['6 1 + 9 4 - *', '6 1 9 4 + - *', '* + 6 1 - 9 4', '6 + 1 * 9 - 4'], 0, 'Each bracket becomes "numbers, then operator"; the * comes last.', 'Har bracket "numbers, phir operator" banta hai; * aakhir mein.'),
    mcq('In shunting-yard, why pop operators of **equal** priority too?', 'Shunting-yard mein **barabar** priority wale operators bhi kyun pop karte hain?', [['So that 8 - 3 - 2 is done left to right', 'Taaki 8 - 3 - 2 left se right ho'], ['To save memory', 'Memory bachane'], ['Because of brackets', 'Brackets ki wajah se']], 0, 'Otherwise you would compute 8 − (3 − 2).', 'Warna 8 − (3 − 2) nikalta.'),
    mcq('Why does postfix never need brackets?', 'Postfix ko brackets kabhi kyun nahi chahiye?', [['The order of the tokens already fixes the order of the operations', 'Tokens ka kram hi operations ka kram tay kar deta hai'], ['It has no operators', 'Usme operators nahi hote'], ['Brackets are written later', 'Brackets baad mein likhte hain']], 0, 'Each operator always uses the last two results.', 'Har operator hamesha aakhri do results leta hai.'),
    mcq('Reading "((a)" with the matching algorithm, when is the mistake found?', 'Matching algorithm se "((a)" padhte hue galti kab pata chalti hai?', [['At the end: the stack is not empty', 'Ant mein: stack khaali nahi'], ['At the first (', 'Pehle ( par'], ['At )', ') par'], ['Never', 'Kabhi nahi']], 0, 'Every character looked fine; one bracket is simply still waiting.', 'Har character theek laga; bas ek bracket abhi bhi intezaar mein hai.'),
  ),

  h('Practice: brackets', 'Practice: brackets'),
  fn({ en: 'The string contains only `()[]{}`. Return `True` if every bracket is closed by the same kind in the right order.', hi: 'String mein sirf `()[]{}` hain. Agar har bracket usi kism ke bracket se sahi kram mein band ho to `True`.', sig: 'is_valid(s)', one: true,
    sol: c`def is_valid(s):
    partner = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in partner:
            if not stack or stack.pop() != partner[ch]:
                return False
        else:
            stack.append(ch)
    return not stack`, ref: c`def is_valid(s):
    while "()" in s or "[]" in s or "{}" in s:
        s = s.replace("()", "").replace("[]", "").replace("{}", "")
    return s == ""`, gen: 'R.choice([rand_str(R, R.randint(0, 8), "()[]{}"), (lambda f: f(f, 3))(lambda f, d: "" if d == 0 else "".join(a + f(f, d - 1) + b for a, b in R.sample(["()", "[]", "{}"], R.randint(0, 2))))])', n: 50, ex: ['is_valid(\'{()[(){}]}[{(){}}[{}[]]]\') is True', 'is_valid(\']}((([((\') is False'] }),
  fn({ en: 'An editor wants to show the **first problem**. The text may contain any characters. Return the 0-based position of the first closing bracket that doesn\'t match; if there is none but some brackets stay open, return the position of the **last** bracket that is still open; if all is well return −1.', hi: 'Editor **pehli gadbad** dikhana chahta hai. Text mein koi bhi characters ho sakte hain. Pehle galat closing bracket ki 0-based position return karo; aisa koi na ho par kuch brackets khule reh jaayen to **aakhri** khule bracket ki position; sab theek ho to −1.', sig: 'bracket_problem(text)', one: true,
    sol: c`def bracket_problem(text):
    partner = {")": "(", "]": "[", "}": "{"}
    stack = []                                # positions of the open brackets
    for i, ch in enumerate(text):
        if ch in "([{":
            stack.append(i)
        elif ch in partner:
            if not stack or text[stack.pop()] != partner[ch]:
                return i
    return stack[-1] if stack else -1`, gen: 'rand_str(R, R.randint(0, 9), "()[]xy")', n: 40, ex: ['bracket_problem("print(a[0)]") == 9', 'bracket_problem("f((x)") == 1', 'bracket_problem("ok(1)") == -1'] }),
  fn({ en: 'Remove as few parentheses as possible so that the string (letters and parentheses) becomes valid. Return any valid result of maximal length.', hi: 'Kam se kam parentheses hatao taaki string (letters aur parentheses) valid ho jaaye. Sabse lambi koi bhi valid string return karo.', sig: 'min_remove_to_make_valid(s)', one: true,
    mode: 'lambda g, w, a: isinstance(g, str) and len(g) == len(w) and (lambda it: all(ch in it for ch in g))(iter(a[0])) and (lambda f: f(f, g, 0))(lambda f, t, d: d == 0 if not t else (d >= 0 and f(f, t[1:], d + (t[0] == "(") - (t[0] == ")")) and d + (t[0] == "(") - (t[0] == ")") >= 0))',
    sol: c`def min_remove_to_make_valid(s):
    chars, stack = list(s), []
    for i, ch in enumerate(s):
        if ch == "(":
            stack.append(i)
        elif ch == ")":
            if stack:
                stack.pop()
            else:
                chars[i] = ""            # nothing to close
    for i in stack:
        chars[i] = ""                    # never closed
    return "".join(chars)`, gen: 'rand_str(R, R.randint(0, 10), "()ab")', n: 40, cases: '[\'aa()()a()a\', \'abb(aa)aab\']' }),
  fn({ en: 'Return the length of the longest **contiguous** valid piece of a string of `(` and `)`. Keep positions on the stack; the bottom is the position just before the current valid stretch.', hi: '`(` aur `)` ki string ke sabse lambe **lagaatar** valid tukde ki length return karo. Stack par positions rakho; sabse neeche current valid hisse se theek pehle wali position.', sig: 'longest_valid(s)', one: true,
    sol: c`def longest_valid(s):
    stack, best = [-1], 0
    for i, ch in enumerate(s):
        if ch == "(":
            stack.append(i)
        else:
            stack.pop()
            if stack:
                best = max(best, i - stack[-1])
            else:
                stack.append(i)          # this ")" can never be inside a valid piece
    return best`, ref: c`def longest_valid(s):
    def ok(t):
        d = 0
        for ch in t:
            d += 1 if ch == "(" else -1
            if d < 0:
                return False
        return d == 0
    return max((j - i for i in range(len(s)) for j in range(i, len(s) + 1) if ok(s[i:j])), default=0)`, gen: 'rand_str(R, R.randint(0, 12), "()")', n: 40, ex: ['longest_valid(\'(((())(()())\') == 10', 'longest_valid(\')()((((())))\') == 8'] }),
  fn({ en: 'For a balanced string: `()` scores 1, `AB` scores A + B, `(A)` scores 2·A. Return the score. Push the score so far when a bracket opens.', hi: 'Balanced string ke liye: `()` ka score 1, `AB` ka A + B, `(A)` ka 2·A. Score return karo. Bracket khulne par ab tak ka score push karo.', sig: 'score_of_parentheses(s)', one: true,
    sol: c`def score_of_parentheses(s):
    stack, score = [], 0
    for ch in s:
        if ch == "(":
            stack.append(score)           # remember what came before this bracket
            score = 0
        else:
            score = stack.pop() + max(2 * score, 1)
    return score`, ref: c`def score_of_parentheses(s):
    total = depth = 0
    for i, ch in enumerate(s):
        depth += 1 if ch == "(" else -1
        if ch == ")" and s[i - 1] == "(":
            total += 2 ** depth
    return total`, gen: '(lambda f: "(" + f(f, 4) + ")")(lambda f, d: "" if d == 0 else "".join("(" + f(f, d - 1) + ")" for _ in range(R.randint(0, 2))))', ex: ['score_of_parentheses(\'((((())(()))((())))(((()))((()())(()))))\') == 112', 'score_of_parentheses(\'((((()))((())(())))())\') == 50'] }),
  fn({ en: 'Reverse the text inside every matching pair of parentheses, starting with the innermost, and return the string without brackets.', hi: 'Har matching parentheses ke andar ka text ulto, sabse andar wale se shuru karke, aur brackets ke bina string return karo.', sig: 'reverse_parentheses(s)', one: true,
    sol: c`def reverse_parentheses(s):
    stack, current = [], []
    for ch in s:
        if ch == "(":
            stack.append(current)         # pause the outer text
            current = []
        elif ch == ")":
            current = stack.pop() + current[::-1]
        else:
            current.append(ch)
    return "".join(current)`, gen: '(lambda f: f(f, 3))(lambda f, d: "".join(R.choice("abcd") if d == 0 or R.random() < 0.6 else "(" + f(f, d - 1) + ")" for _ in range(R.randint(1, 3))))', ex: ['reverse_parentheses(\'((ab)(b(db)a)(c(a)))(b(b(b))c)\') == \'cabbdaabcbbb\'', 'reverse_parentheses(\'((b(ccb)d)(c))d\') == \'cbbccdd\''] }),
  fn({ en: 's has equally many `[` and `]`. Swapping any two characters is one step. Return the fewest swaps to balance it. Remove matching pairs in your mind: what is left looks like `]]]…[[[`, and one swap repairs two pairs.', hi: 's mein `[` aur `]` barabar hain. Koi bhi do characters swap karna ek kadam. Balance karne ke kam se kam swaps return karo. Mann mein matching jodiyan hatao: bacha hua `]]]…[[[` jaisa dikhta hai, aur ek swap do jodiyan theek karta hai.', sig: 'min_swaps(s)', one: true,
    sol: c`def min_swaps(s):
    waiting = 0                     # "[" still open: a stack whose size is all we need
    unmatched = 0
    for ch in s:
        if ch == "[":
            waiting += 1
        elif waiting:
            waiting -= 1
        else:
            unmatched += 1
    return (unmatched + 1) // 2`, ref: c`def min_swaps(s):
    def ok(t):
        d = 0
        for ch in t:
            d += 1 if ch == "[" else -1
            if d < 0:
                return False
        return True
    seen, layer, steps = {s}, [s], 0
    while True:
        if any(ok(t) for t in layer):
            return steps
        nxt = []
        for t in layer:
            for i in range(len(t)):
                for j in range(i + 1, len(t)):
                    if t[i] != t[j]:
                        u = t[:i] + t[j] + t[i + 1:j] + t[i] + t[j + 1:]
                        if u not in seen:
                            seen.add(u)
                            nxt.append(u)
        layer, steps = nxt, steps + 1`, gen: '(lambda k: "".join(R.sample("[" * k + "]" * k, 2 * k)))(R.randint(1, 4))', ex: ['min_swaps(\'[]]][[[]\') == 1', 'min_swaps(\'[][[][]]\') == 0'] }),
  fn({ en: 'Here every `(` must be closed by **two consecutive** `))`. Return the fewest characters you must insert to balance the string.', hi: 'Yahan har `(` ko **do lagaatar** `))` se band hona hai. String balance karne ke liye kam se kam kitne characters daalne padenge.', sig: 'min_insertions(s)', one: true,
    sol: c`def min_insertions(s):
    added = waiting = 0              # waiting: "(" without their "))"
    i = 0
    while i < len(s):
        if s[i] == "(":
            waiting += 1
            i += 1
            continue
        if i + 1 < len(s) and s[i + 1] == ")":
            i += 2
        else:
            added += 1               # the second ")" is missing
            i += 1
        if waiting:
            waiting -= 1
        else:
            added += 1               # an opening bracket is missing
    return added + 2 * waiting`, ref: c`def min_insertions(s):
    from functools import lru_cache
    n = len(s)

    @lru_cache(None)
    def go(i, need):                 # need: how many ")" are still owed; an odd need must be paid at once
        if need < 0:
            return 10 ** 6
        if i == n:
            return need
        if s[i] == "(":
            if need % 2 == 1:
                return 1 + go(i, need - 1)
            return go(i + 1, need + 2)
        if need == 0:
            return 1 + go(i, 2)
        return go(i + 1, need - 1)
    return go(0, 0)`, gen: 'rand_str(R, R.randint(0, 12), "())")', n: 40, ex: ['min_insertions(\')(())(())(((\') == 12', 'min_insertions(\')()))((())()\') == 9'] }),
  fn({ en: 'The string has `(`, `)` and `*`; each `*` can be `(`, `)` or nothing. Can it be valid? Keep two stacks of positions: open brackets and stars.', hi: 'String mein `(`, `)` aur `*` hain; har `*` `(`, `)` ya kuch nahi ban sakta hai. Kya ye valid ho sakti hai? Positions ke do stacks rakho: khule brackets aur stars.', sig: 'check_valid_string(s)', one: true,
    sol: c`def check_valid_string(s):
    opens, stars = [], []
    for i, ch in enumerate(s):
        if ch == "(":
            opens.append(i)
        elif ch == "*":
            stars.append(i)
        elif opens:
            opens.pop()
        elif stars:
            stars.pop()              # use a star as "("
        else:
            return False
    while opens and stars:
        if opens.pop() > stars.pop():    # the star must stand to the right to act as ")"
            return False
    return not opens`, ref: c`def check_valid_string(s):
    states = {0}
    for ch in s:
        nxt = set()
        for d in states:
            if ch in "(*":
                nxt.add(d + 1)
            if ch in ")*":
                nxt.add(d - 1)
            if ch == "*":
                nxt.add(d)
        states = {d for d in nxt if d >= 0}
    return 0 in states`, gen: 'rand_str(R, R.randint(1, 10), "()*")', n: 50, ex: ['check_valid_string(\')**)*))))(\') is False', 'check_valid_string(\'(((*))))(*\') is True'] }),
  fn({ en: 's is a string of parentheses; you may change s[i] only where `locked[i] == "0"`. Can s become valid?', hi: 's parentheses ki string hai; s[i] sirf wahan badal sakte ho jahan `locked[i] == "0"`. Kya s valid ban sakti hai?', sig: 'can_be_valid(s, locked)',
    sol: c`def can_be_valid(s, locked):
    if len(s) % 2:
        return False
    opens, free = [], []
    for i, ch in enumerate(s):
        if locked[i] == "0":
            free.append(i)
        elif ch == "(":
            opens.append(i)
        elif opens:
            opens.pop()
        elif free:
            free.pop()
        else:
            return False
    while opens and free and opens[-1] < free[-1]:
        opens.pop()
        free.pop()
    return not opens`, ref: c`def can_be_valid(s, locked):
    states = {0}
    for ch, k in zip(s, locked):
        steps = [1, -1] if k == "0" else [1 if ch == "(" else -1]
        states = {d + x for d in states for x in steps if d + x >= 0}
    return 0 in states`, gen: '(lambda n: (rand_str(R, n, "()"), rand_str(R, n, "01")))(R.randint(1, 9))', n: 50, ex: ['can_be_valid(\'()())(())\', \'101110000\') is False', 'can_be_valid(\'))()()()\', \'01000110\') is True'] }),

  h('Practice: tags and folders', 'Practice: tags aur folders'),
  fn({ en: 'Check a small HTML page: every opening tag `<name …>` (it may have attributes such as `<table border="3" align="left">`) needs its closing tag `</name>` in the right order. Attribute values never contain `<` or `>`. Return `True` or `False`. Do it with `find` or a regular expression plus a stack.', hi: 'Chhota HTML page jaancho: har opening tag `<name …>` (attributes ho sakte hain jaise `<table border="3" align="left">`) ko sahi kram mein closing tag `</name>` chahiye. Attribute values mein `<` ya `>` nahi hote. `True` ya `False` return karo. `find` ya regular expression aur ek stack se karo.', sig: 'html_ok(page)', one: true,
    sol: c`def html_ok(page):
    stack, i = [], page.find("<")
    while i != -1:
        j = page.find(">", i)
        if j == -1:
            return False                       # a tag that never ends
        inside = page[i + 1:j]
        if inside.startswith("/"):
            if not stack or stack.pop() != inside[1:].strip():
                return False
        else:
            stack.append(inside.split()[0])    # only the name, without attributes
        i = page.find("<", j)
    return not stack`, gen: '(lambda f: (lambda t: t if R.random() < 0.6 else t.replace(R.choice(["</p>", "<b>", "</div>"]), R.choice(["", "</b>"]), 1))(f(f, 3)))(lambda f, d: "text" if d == 0 else "".join((lambda n: "<" + n + R.choice(["", \' id="x1"\', \' class="a b" width="5"\']) + ">" + f(f, d - 1) + "</" + n + ">")(R.choice(["p", "b", "div"])) for _ in range(R.randint(1, 2))))', n: 40, ex: ['html_ok(\'<table border="3" align="left"><tr>hi</tr></table>\') is True', 'html_ok("<b><i>x</b></i>") is False', 'html_ok("plain") is True'] }),
  fn({ en: 'Simplify an absolute Unix path: `.` means "here", `..` means "one folder up" (nothing happens at the root), several slashes count as one. Any other name (even `...`) is a folder. The result starts with `/` and has no slash at the end (except `/` itself).', hi: 'Absolute Unix path saral karo: `.` matlab "yahin", `..` matlab "ek folder upar" (root par kuch nahi), kai slashes ek maane jaate hain. Koi bhi aur naam (`...` bhi) folder hai. Result `/` se shuru ho aur ant mein slash na ho (`/` khud ke alawa).', sig: 'simplify_path(path)', one: true,
    sol: c`def simplify_path(path):
    stack = []
    for part in path.split("/"):
        if part == "..":
            if stack:
                stack.pop()
        elif part and part != ".":
            stack.append(part)
    return "/" + "/".join(stack)`, gen: '"/" + "/".join(R.choice(["a", "b", "..", ".", "", "..."]) for _ in range(R.randint(0, 7)))', ex: ['simplify_path(\'/.../b/a/.../.../a\') == \'/.../b/a/.../.../a\'', 'simplify_path(\'/...//a/../..//...\') == \'/...\''] }),
  fn({ en: 'A folder tree is written as one string: each name is on its own line (`\\n`), and the number of tabs (`\\t`) at its start is its depth. Files contain a dot. Return the length of the longest full path to a **file**, with `/` between names (0 if there is no file).', hi: 'Folder tree ek string mein likha hai: har naam apni line (`\\n`) par, aur shuru ke tabs (`\\t`) ki ginti uski gehraai. Files mein dot hota hai. Kisi **file** tak ke sabse lambe poore path ki length return karo, naamon ke beech `/` (koi file na ho to 0).', sig: 'length_longest_path(text)', one: true,
    sol: c`def length_longest_path(text):
    best, lengths = 0, []                 # lengths[d]: length of the path of the open folder at depth d
    for line in text.split("\n"):
        name = line.lstrip("\t")
        depth = len(line) - len(name)
        while len(lengths) > depth:       # leave folders that are finished
            lengths.pop()
        full = (lengths[-1] + 1 if lengths else 0) + len(name)
        lengths.append(full)
        if "." in name:
            best = max(best, full)
    return best`, gen: '(lambda f: "\\n".join(f(f, 0)))(lambda f, d: [x for _ in range(R.randint(1, 2)) for x in ([chr(9) * d + R.choice(["a.py", "long.text", "b.c"])] if R.random() < 0.4 or d == 3 else [chr(9) * d + R.choice(["dir", "photos", "x"])] + f(f, d + 1))])', ex: ['length_longest_path(\'photos\\n\\tdir\\n\\t\\tphotos\\n\\t\\t\\tlong.text\') == 27', 'length_longest_path(\'dir\\n\\tlong.text\\na.py\') == 13'] }),
  fn({ en: 'n functions run on one CPU. Logs are `"id:start:t"` (starts at the beginning of second t) and `"id:end:t"` (ends at the end of second t); functions can call each other, also themselves. Return for each function its own running time, without the time of functions it called.', hi: 'n functions ek CPU par chalte hain. Logs `"id:start:t"` (second t ki shuruaat mein shuru) aur `"id:end:t"` (second t ke ant mein khatam) hain; functions ek doosre ko, khud ko bhi, bula sakte hain. Har function ka apna running time return karo, bulaye functions ke time ke bina.', sig: 'exclusive_time(n, logs)',
    sol: c`def exclusive_time(n, logs):
    result, stack, last = [0] * n, [], 0        # stack: functions that are running or waiting
    for entry in logs:
        fid, kind, t = entry.split(":")
        fid, t = int(fid), int(t)
        if kind == "start":
            if stack:
                result[stack[-1]] += t - last   # the caller ran until now
            stack.append(fid)
            last = t
        else:
            result[stack.pop()] += t - last + 1
            last = t + 1                        # the next moment belongs to the caller
    return result`, ref: c`def exclusive_time(n, logs):
    result, events = [0] * n, {}
    end = 0
    for e in logs:
        f, k, t = e.split(":")
        events.setdefault(int(t), []).append((k, int(f)))
        end = max(end, int(t))
    stack = []
    for t in range(end + 1):
        for k, f in events.get(t, []):
            if k == "start":
                stack.append(f)
        if stack:
            result[stack[-1]] += 1
        for k, f in events.get(t, []):
            if k == "end":
                stack.pop()
    return result`, gen: '(lambda f: (3, f(f, [0], 3)))(lambda f, clock, d: (lambda me, s: [f"{me}:start:{s}"] + [x for _ in range(R.randint(0, 2) if d else 0) for x in ((clock.__setitem__(0, clock[0] + 1), f(f, clock, d - 1))[1])] + [(clock.__setitem__(0, clock[0] + 1 + R.randint(0, 2)), f"{me}:end:{clock[0]}")[1]])(R.randint(0, 2), clock[0]))', ex: ['exclusive_time(3, [\'0:start:0\', \'0:end:3\']) == [4, 0, 0]', 'exclusive_time(3, [\'0:start:0\', \'0:end:2\']) == [3, 0, 0]'] }),

  h('Practice: postfix and calculators', 'Practice: postfix aur calculators'),
  fn({ en: 'Evaluate a postfix expression given as a list of tokens: integers and `+ - * /`. Division between integers is cut **towards zero**.', hi: 'Tokens ki list mein diye postfix expression ki value nikaalo: integers aur `+ - * /`. Integer division **zero ki taraf** kat-ta hai.', sig: 'eval_rpn(tokens)', one: true, forbid: ['eval'],
    sol: c`def eval_rpn(tokens):
    stack = []
    for t in tokens:
        if t in ("+", "-", "*", "/"):
            b, a = stack.pop(), stack.pop()
            if t == "+":
                stack.append(a + b)
            elif t == "-":
                stack.append(a - b)
            elif t == "*":
                stack.append(a * b)
            else:
                q = abs(a) // abs(b)
                stack.append(q if (a < 0) == (b < 0) else -q)
        else:
            stack.append(int(t))
    return stack[0]`, gen: '(lambda f: f(f, 3))(lambda f, d: [str(R.choice([-7, -3, 1, 2, 5, 9]))] if d == 0 or R.random() < 0.25 else (lambda op: f(f, d - 1) + (f(f, d - 1) if op != "/" else [str(R.choice([-4, -2, 2, 3]))]) + [op])(R.choice("+-*/")))', n: 40, ex: ['eval_rpn([\'2\', \'1\', \'*\', \'5\', \'1\', \'-\', \'*\', \'5\', \'-\']) == 3', 'eval_rpn([\'9\', \'3\', \'/\', \'2\', \'/\']) == 1'] }),
  prog({ en: '**Postfix calculator.** Every input line is a postfix expression with integers and `+ - * /`, separated by spaces. For each line print the value with exactly 2 decimals, or `error` if the expression is broken: too few numbers for an operator, numbers left over at the end, an unknown token, or division by zero.', hi: '**Postfix calculator.** Input ki har line integers aur `+ - * /` wala, space se alag postfix expression hai. Har line ki value bilkul 2 decimals ke saath print karo, ya `error` agar expression toota hai: operator ke liye numbers kam, ant mein numbers zyada, anjaana token, ya zero se division.',
    sol: c`import sys

def value(tokens):
    stack = []
    for t in tokens:
        if t in ("+", "-", "*", "/"):
            b, a = stack.pop(), stack.pop()        # IndexError if a number is missing
            stack.append(a + b if t == "+" else a - b if t == "-" else a * b if t == "*" else a / b)
        else:
            stack.append(int(t))                   # ValueError for an unknown token
    if len(stack) != 1:
        raise ValueError("numbers left over")
    return stack[0]

for line in sys.stdin.read().splitlines():
    try:
        print(f"{value(line.split()):.2f}")
    except (IndexError, ValueError, ZeroDivisionError):
        print("error")`, inputs: ['5 2 + 8 3 - * 4 /\n1 +\n1 2\n4 0 /\n3 x *'], gen: '"\\n".join(" ".join(R.choice(["1", "2", "7", "+", "-", "*", "/", "0"]) if R.random() < 0.3 else ["3", "4", "+", "2", "*", "5", "-"][i % 7] for i in range(R.randint(1, 7))) for _ in range(R.randint(1, 4)))' }),
  fn({ en: 'Convert an infix expression to postfix. Tokens are separated by single spaces: single letters or numbers, `+ - * / ^` and parentheses. Priorities: `^` highest and right-associative, then `* /`, then `+ -` (left-associative). Return the tokens joined by spaces.', hi: 'Infix expression ko postfix mein badlo. Tokens ek space se alag: ek letter ya number, `+ - * / ^` aur parentheses. Priority: `^` sabse zyada aur right-associative, phir `* /`, phir `+ -` (left-associative). Tokens space se jodkar return karo.', sig: 'infix_to_postfix(text)', one: true,
    sol: c`def infix_to_postfix(text):
    priority = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}
    out, ops = [], []
    for t in text.split():
        if t == "(":
            ops.append(t)
        elif t == ")":
            while ops[-1] != "(":
                out.append(ops.pop())
            ops.pop()
        elif t in priority:
            while ops and ops[-1] != "(" and (priority[ops[-1]] > priority[t]
                                              or (priority[ops[-1]] == priority[t] and t != "^")):
                out.append(ops.pop())
            ops.append(t)
        else:
            out.append(t)
    while ops:
        out.append(ops.pop())
    return " ".join(out)`, ref: c`def infix_to_postfix(text):
    tokens = text.split()
    pos = 0

    def atom():
        nonlocal pos
        t = tokens[pos]
        pos += 1
        if t == "(":
            r = level(0)
            pos += 1
            return r
        return [t]

    groups = ["+-", "*/"]

    def level(k):
        nonlocal pos
        if k == 2:
            left = atom()
            if pos < len(tokens) and tokens[pos] == "^":
                pos += 1
                return left + level(2) + ["^"]
            return left
        left = level(k + 1)
        while pos < len(tokens) and tokens[pos] in groups[k]:
            op = tokens[pos]
            pos += 1
            left = left + level(k + 1) + [op]
        return left
    return " ".join(level(0))`, gen: '(lambda f: f(f, 3))(lambda f, d: R.choice("abcxyz") if d == 0 else (" " + R.choice("+-*/^") + " ").join((lambda s: "( " + s + " )" if R.random() < 0.4 and len(s) > 1 else s)(f(f, d - 1)) for _ in range(R.randint(1, 3)))).replace("  ", " ")', n: 40, ex: ['infix_to_postfix("a + b * c") == "a b c * +"', 'infix_to_postfix("( a + b ) * c - d") == "a b + c * d -"', 'infix_to_postfix("a ^ b ^ c") == "a b c ^ ^"'] }),
  fn({ en: 'Evaluate a **prefix** expression (operator first), tokens separated by spaces, integers and `+ - *`. Tip: read it from right to left with the postfix method; now the first pop is the **left** number.', hi: '**Prefix** expression (operator pehle) ki value nikaalo, tokens space se alag, integers aur `+ - *`. Tip: right se left postfix wale tareeke se padho; ab pehla pop **left** number hai.', sig: 'eval_prefix(text)', one: true, forbid: ['eval'],
    sol: c`def eval_prefix(text):
    stack = []
    for t in reversed(text.split()):
        if t in ("+", "-", "*"):
            a, b = stack.pop(), stack.pop()
            stack.append(a + b if t == "+" else a - b if t == "-" else a * b)
        else:
            stack.append(int(t))
    return stack[0]`, ref: c`def eval_prefix(text):
    tokens = iter(text.split())

    def read():
        t = next(tokens)
        if t in "+-*":
            a, b = read(), read()
            return {"+": a + b, "-": a - b, "*": a * b}[t]
        return int(t)
    return read()`, gen: '(lambda f: f(f, 3))(lambda f, d: str(R.randint(0, 9)) if d == 0 or R.random() < 0.25 else R.choice("+-*") + " " + f(f, d - 1) + " " + f(f, d - 1))', ex: ['eval_prefix("* + 5 2 3") == 21', 'eval_prefix("- 9 4") == 5'] }),
  fn({ en: 'Turn postfix (tokens separated by spaces) into a fully bracketed infix string: `"5 2 + 3 *"` becomes `"((5+2)*3)"`. Push **strings** instead of numbers.', hi: 'Postfix (tokens space se alag) ko poori tarah bracket wali infix string mein badlo: `"5 2 + 3 *"` banta hai `"((5+2)*3)"`. Numbers ki jagah **strings** push karo.', sig: 'postfix_to_infix(text)', one: true,
    sol: c`def postfix_to_infix(text):
    stack = []
    for t in text.split():
        if t in ("+", "-", "*", "/"):
            b, a = stack.pop(), stack.pop()
            stack.append(f"({a}{t}{b})")
        else:
            stack.append(t)
    return stack[0]`, gen: '(lambda f: f(f, 3))(lambda f, d: R.choice("abc123") if d == 0 or R.random() < 0.25 else f(f, d - 1) + " " + f(f, d - 1) + " " + R.choice("+-*/"))', ex: ['postfix_to_infix("5 2 + 3 *") == "((5+2)*3)"', 'postfix_to_infix("x") == "x"'] }),
  fn({ en: 'Evaluate a string with non-negative integers, `+`, `-`, parentheses and spaces (a minus sign may also stand alone in front of a number or bracket). Keep the running result and sign; at "(" push both, at ")" take them back.', hi: 'Non-negative integers, `+`, `-`, parentheses aur spaces wali string ki value nikaalo (minus sign akela kisi number ya bracket ke aage bhi ho sakta hai). Running result aur sign rakho; "(" par dono push karo, ")" par wapas lo.', sig: 'calculate(s)', one: true, forbid: ['eval'],
    sol: c`def calculate(s):
    total, sign, number, stack = 0, 1, 0, []
    for ch in s:
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch in "+-":
            total += sign * number
            number, sign = 0, 1 if ch == "+" else -1
        elif ch == "(":
            stack.append((total, sign))       # pause the outer sum
            total, sign = 0, 1
        elif ch == ")":
            total += sign * number
            number = 0
            before, outer_sign = stack.pop()
            total = before + outer_sign * total
    return total + sign * number`, ref: c`def calculate(s):
    return eval(compile(s.replace(" ", ""), "s", "eval"))`, gen: '(lambda f: f(f, 3))(lambda f, d: str(R.randint(1, 30)) if d == 0 else R.choice(["", "-"]) + R.choice(["+", " - ", "-", " + "]).join((lambda t: "(" + t + ")" if not t.isdigit() else t)(f(f, d - 1)) for _ in range(R.randint(1, 3))))', n: 40, ex: ['calculate(\'(29-20) + ((-27)) + ((29 + 6)+22+(4-12-2))\') == 29', 'calculate(\'-((6+21+9)-(15+12+29))\') == 20'] }),
  fn({ en: 'Evaluate a string with non-negative integers, `+ - * /` and spaces, no parentheses. Division is cut towards zero. Push signed numbers; on `*` and `/` combine with the top at once; add everything at the end.', hi: 'Non-negative integers, `+ - * /` aur spaces wali string ki value nikaalo, parentheses nahi. Division zero ki taraf kat-ta hai. Signed numbers push karo; `*` aur `/` par turant top ke saath milao; ant mein sab jodo.', sig: 'calculate_two(s)', one: true, forbid: ['eval'],
    sol: c`def calculate_two(s):
    stack, number, op = [], 0, "+"
    for ch in s + "+":                       # the extra + finishes the last number
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch != " ":
            if op == "+":
                stack.append(number)
            elif op == "-":
                stack.append(-number)
            elif op == "*":
                stack.append(stack.pop() * number)
            else:
                a = stack.pop()
                stack.append(a // number if a >= 0 else -(-a // number))
            op, number = ch, 0
    return sum(stack)`, ref: c`def calculate_two(s):
    import re
    tokens = re.findall(r"\d+|[-+*/]", s)
    vals, ops = [int(tokens[0])], []
    for op, n in zip(tokens[1::2], tokens[2::2]):
        n = int(n)
        if op == "*":
            vals[-1] *= n
        elif op == "/":
            vals[-1] //= n
        else:
            ops.append(op)
            vals.append(n)
    total = vals[0]
    for op, v in zip(ops, vals[1:]):
        total += v if op == "+" else -v
    return total`, gen: 'str(R.randint(0, 50)) + "".join(R.choice(["+", "-", "*", "/", " + ", " * "]) + str(R.randint(1, 12)) for _ in range(R.randint(0, 6)))', n: 40, ex: ['calculate_two(\'15/6*4 * 12 + 6 * 10 + 10\') == 166', 'calculate_two(\'25 * 7 + 6 * 4-9-1+12\') == 201'] }),
  fn({ en: 'The full calculator: non-negative integers, `+ - * /` and parentheses, no spaces. Division is cut towards zero (tests never divide by zero). One way: the method of the previous problem, with recursion or a stack of states for brackets.', hi: 'Poora calculator: non-negative integers, `+ - * /` aur parentheses, spaces nahi. Division zero ki taraf kat-ta hai (tests mein zero se division nahi). Ek tareeka: pichhli problem ka tareeka, brackets ke liye recursion ya states ka stack.', sig: 'calculate_three(s)', one: true, forbid: ['eval'],
    sol: c`def calculate_three(s):
    def apply(stack, op, number):
        if op == "+":
            stack.append(number)
        elif op == "-":
            stack.append(-number)
        elif op == "*":
            stack.append(stack.pop() * number)
        else:
            a = stack.pop()
            q = abs(a) // abs(number)
            stack.append(q if (a < 0) == (number < 0) else -q)

    paused, stack, number, op = [], [], 0, "+"
    for ch in s:
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch == "(":
            paused.append((stack, op))        # the bracket's value will play the role of a number
            stack, number, op = [], 0, "+"
        elif ch == ")":
            apply(stack, op, number)
            number = sum(stack)
            stack, op = paused.pop()
        else:
            apply(stack, op, number)
            number, op = 0, ch
    apply(stack, op, number)
    return sum(stack)`, ref: c`def calculate_three(s):
    pos = 0

    def atom():
        nonlocal pos
        if s[pos] == "(":
            pos += 1
            v = add()
            pos += 1
            return v
        j = pos
        while pos < len(s) and s[pos].isdigit():
            pos += 1
        return int(s[j:pos])

    def mul():
        nonlocal pos
        v = atom()
        while pos < len(s) and s[pos] in "*/":
            op = s[pos]
            pos += 1
            w = atom()
            if op == "*":
                v *= w
            else:
                q = abs(v) // abs(w)
                v = q if (v < 0) == (w < 0) else -q
        return v

    def add():
        nonlocal pos
        v = mul()
        while pos < len(s) and s[pos] in "+-":
            op = s[pos]
            pos += 1
            w = mul()
            v = v + w if op == "+" else v - w
        return v
    return add()`, gen: '(lambda f: f(f, 3))(lambda f, d: str(R.randint(0, 20)) if d == 0 else "".join((R.choice("+-*") if i else "") + (lambda t: "(" + t + ")" if not t.isdigit() else t)(f(f, d - 1)) + (("/" + str(R.randint(1, 5))) if R.random() < 0.3 else "") for i in range(R.randint(1, 3))))', n: 40, ex: ['calculate_three(\'((7/4-15/5*15/1))*((3-18-7/1)+(13*14)/5)\') == -616', 'calculate_three(\'((9/2+2)+(0/2*7/4*8)/2)\') == 6'] }),
  fn({ en: '`k[text]` means text repeated k times; pieces can be nested: `"3[a2[c]]"` is `"accaccacc"`. Decode the string. At "[" push the text so far and the number.', hi: '`k[text]` ka matlab text k baar; tukde nested ho sakte hain: `"3[a2[c]]"` matlab `"accaccacc"`. String decode karo. "[" par ab tak ka text aur number push karo.', sig: 'decode_string(s)', one: true,
    sol: c`def decode_string(s):
    stack, text, number = [], "", 0
    for ch in s:
        if ch.isdigit():
            number = 10 * number + int(ch)
        elif ch == "[":
            stack.append((text, number))
            text, number = "", 0
        elif ch == "]":
            before, times = stack.pop()
            text = before + times * text
        else:
            text += ch
    return text`, gen: '(lambda f: f(f, 3))(lambda f, d: "".join(R.choice("abc") if d == 0 or R.random() < 0.5 else str(R.choice([1, 2, 3, 10])) + "[" + f(f, d - 1) + "]" for _ in range(R.randint(1, 2))))', ex: ['decode_string(\'10[ca]2[3[c]a]\') == \'cacacacacacacacacacacccaccca\'', 'decode_string(\'1[ba]10[a]\') == \'baaaaaaaaaaa\''] }),
  fn({ en: 'Count the atoms in a chemical formula such as `"K4(ON(SO3)2)2"`. An element is a capital letter plus optional small letters, then an optional count; groups in parentheses can have a count too. Return the elements in alphabetical order, each followed by its count if it is more than 1: `"K4N2O14S4"`.', hi: '`"K4(ON(SO3)2)2"` jaise chemical formula mein atoms gino. Element ek capital letter aur optional small letters, phir optional count; parentheses wale groups ka bhi count ho sakta hai. Elements alphabetical kram mein return karo, har ek ke baad uska count agar 1 se zyada ho: `"K4N2O14S4"`.', sig: 'count_of_atoms(formula)', one: true,
    sol: c`import re
from collections import Counter

def count_of_atoms(formula):
    stack = [Counter()]
    for name, n1, opening, closing, n2 in re.findall(r"([A-Z][a-z]*)(\d*)|(\()|(\))(\d*)", formula):
        if name:
            stack[-1][name] += int(n1 or 1)
        elif opening:
            stack.append(Counter())            # a new group with its own counts
        else:
            group = stack.pop()
            for atom, k in group.items():
                stack[-1][atom] += k * int(n2 or 1)
    return "".join(a + (str(k) if k > 1 else "") for a, k in sorted(stack[0].items()))`, gen: '(lambda f: f(f, 2))(lambda f, d: "".join((R.choice(["H", "O", "Mg", "N"]) if d == 0 or R.random() < 0.6 else "(" + f(f, d - 1) + ")") + R.choice(["", "", "2", "3", "10"]) for _ in range(R.randint(1, 3))))', ex: ['count_of_atoms(\'N10H2((O2H3)2(H)3(OMg10)3)10\') == \'H92Mg300N10O70\'', 'count_of_atoms(\'(O2(H10O)3Mg3)\') == \'H30Mg3O5\''] }),
  fn({ en: 'Evaluate a boolean expression: `t`, `f`, `!(e)` (not), `&(e1,e2,…)` (all true), `|(e1,e2,…)` (at least one true). Push characters; at ")" collect the values back to "(" and apply the operator in front of it.', hi: 'Boolean expression ki value nikaalo: `t`, `f`, `!(e)` (not), `&(e1,e2,…)` (sab true), `|(e1,e2,…)` (kam se kam ek true). Characters push karo; ")" par "(" tak ki values wapas lo aur uske aage wala operator lagao.', sig: 'parse_bool_expr(s)', one: true, forbid: ['eval'],
    sol: c`def parse_bool_expr(s):
    stack = []
    for ch in s:
        if ch == ")":
            values = set()
            while stack[-1] != "(":
                values.add(stack.pop())
            stack.pop()
            op = stack.pop()
            if op == "!":
                stack.append("t" if "f" in values else "f")
            elif op == "&":
                stack.append("f" if "f" in values else "t")
            else:
                stack.append("t" if "t" in values else "f")
        elif ch != ",":
            stack.append(ch)
    return stack[0] == "t"`, ref: c`def parse_bool_expr(s):
    pos = 0

    def read():
        nonlocal pos
        ch = s[pos]
        pos += 1
        if ch in "tf":
            return ch == "t"
        pos += 1
        vals = [read()]
        while s[pos] == ",":
            pos += 1
            vals.append(read())
        pos += 1
        return not vals[0] if ch == "!" else all(vals) if ch == "&" else any(vals)
    return read()`, gen: '(lambda f: f(f, 3))(lambda f, d: R.choice("tf") if d == 0 or R.random() < 0.2 else (lambda op: op + "(" + ",".join(f(f, d - 1) for _ in range(1 if op == "!" else R.randint(1, 3))) + ")")(R.choice("!&|")))', n: 40, ex: ['parse_bool_expr(\'|(&(t,!(f)),|(&(t,t,f),|(t),|(t,f,f)),f)\') is True', 'parse_bool_expr(\'|(&(t,&(f,t),!(t)))\') is False'] }),
  fn({ en: 'Evaluate a nested ternary expression with one-character values, e.g. `"T?T?F:5:3"`: `T?a:b` is a, `F?a:b` is b, and the groups belong together from right to left. Return the resulting character. Tip: go through the string from the right.', hi: 'Ek-character values wale nested ternary expression ki value nikaalo, jaise `"T?T?F:5:3"`: `T?a:b` a hai, `F?a:b` b hai, aur groups right se left judte hain. Result character return karo. Tip: string ko right se chalo.', sig: 'parse_ternary(s)', one: true,
    sol: c`def parse_ternary(s):
    stack = []
    i = len(s) - 1
    while i >= 0:
        if i > 0 and s[i - 1] == "?" or s[i] == ":":
            if s[i] != ":":
                stack.append(s[i])
            i -= 1
        elif s[i] == "?":
            first, second = stack.pop(), stack.pop()
            stack.append(first if s[i - 1] == "T" else second)
            i -= 2                        # jump over the condition
        else:
            stack.append(s[i])
            i -= 1
    return stack[0]`, ref: c`def parse_ternary(s):
    def read(i):
        if i + 1 < len(s) and s[i + 1] == "?":
            a, j = read(i + 2)
            b, k = read(j + 1)
            return (a if s[i] == "T" else b), k
        return s[i], i + 1
    return read(0)[0]`, gen: '(lambda f: f(f, 3))(lambda f, d: R.choice("TF123456789") if d == 0 or R.random() < 0.25 else R.choice("TF") + "?" + f(f, d - 1) + ":" + f(f, d - 1))', n: 50, ex: ['parse_ternary(\'T?T?F?8:8:T?F:8:F?F?9:F:F?5:T\') == \'8\'', 'parse_ternary(\'T?T?9:3:T?F?6:1:T?4:T\') == \'9\''] }),
  fn({ en: 'Flatten a nested list **without recursion** using a stack: push the items in reverse order, pop one, and if it is a list push its items in reverse, otherwise output it.', hi: 'Nested list ko **recursion ke bina** stack se flat karo: items ulte kram mein push karo, ek pop karo, list ho to uske items ulte push karo, warna output mein daalo.', sig: 'flatten_with_stack(nested)', one: true, hint: ['isinstance(x, list) tells you whether x is a list.', 'isinstance(x, list) batata hai x list hai ya nahi.'],
    sol: c`def flatten_with_stack(nested):
    stack, out = nested[::-1], []
    while stack:
        x = stack.pop()
        if isinstance(x, list):
            stack.extend(reversed(x))       # its first item ends on top
        else:
            out.append(x)
    return out`, ref: c`def flatten_with_stack(nested):
    out = []
    for x in nested:
        out += flatten_with_stack(x) if isinstance(x, list) else [x]
    return out`, gen: '(lambda f: f(f, 3))(lambda f, d: [R.randint(0, 9) if d == 0 or R.random() < 0.6 else f(f, d - 1) for _ in range(R.randint(0, 4))])', ex: ['flatten_with_stack([1, [2, [3]], [], 4]) == [1, 2, 3, 4]'] }),
);
