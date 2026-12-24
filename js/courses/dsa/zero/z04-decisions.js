// DSA › Chapter 0 › Decisions: comparisons, if / elif / else, and / or / not.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, exIn, quiz, mcq, out, prog, lesson } from '../kit.js';

export default lesson('zero-if', '0.4 Decisions: if, elif, else', '0.4 Faisle: if, elif, else',
  p(`An algorithm must choose: is this number bigger than the best so far? Is the target in the left half or the right half? Python chooses with \`if\`.

First we need **questions** whose answer is \`True\` or \`False\`:

| Question | Python | For a = 5, b = 8 |
|---|---|---|
| equal? | \`a == b\` | False |
| not equal? | \`a != b\` | True |
| less / greater? | \`a < b\`, \`a > b\` | True, False |
| less or equal / greater or equal? | \`a <= b\`, \`a >= b\` | True, False |
| between? | \`1 <= a <= 10\` | True |
| even? | \`a % 2 == 0\` | False |

One \`=\` **gives** a value to a name. Two \`==\` **ask** whether two values are equal. Mixing them up is the most common typing mistake.`,
    `Algorithm ko chunna padta hai: kya ye number ab tak ke sabse bade se bada hai? Target left aadhe mein hai ya right mein? Python \`if\` se chunta hai.

Pehle aise **sawaal** chahiye jinka jawab \`True\` ya \`False\` ho:

| Sawaal | Python | a = 5, b = 8 ke liye |
|---|---|---|
| barabar? | \`a == b\` | False |
| barabar nahi? | \`a != b\` | True |
| chhota / bada? | \`a < b\`, \`a > b\` | True, False |
| chhota ya barabar / bada ya barabar? | \`a <= b\`, \`a >= b\` | True, False |
| beech mein? | \`1 <= a <= 10\` | True |
| even? | \`a % 2 == 0\` | False |

Ek \`=\` naam ko value **deta** hai. Do \`==\` **poochte** hain ki do values barabar hain ya nahi. Inhe mila dena sabse aam typing galti hai.`),
  h('if, elif, else and the four spaces', 'if, elif, else aur chaar spaces'),
  p(`The shape is always the same: a question, a **colon** \`:\`, and below it the lines that belong to the answer "yes", moved to the right by **4 spaces**. The spaces are not decoration. They tell Python which lines belong to the \`if\`. As soon as a line goes back to the left, the \`if\` part is over.

- \`if question:\` runs its lines when the answer is True.
- \`elif other question:\` ("else if") is asked **only if** everything above it was False. You can have many.
- \`else:\` catches everything that is left. It has no question.

Python goes from top to bottom and takes the **first** branch that is True, then skips all the others. So order matters: check the strictest condition first.`,
    `Shakal hamesha ek jaisi hai: ek sawaal, ek **colon** \`:\`, aur neeche wo lines jo "haan" wale jawab ki hain, **4 spaces** right mein khiski hui. Ye spaces sajawat nahi hain. Inse Python ko pata chalta hai kaunsi lines \`if\` ki hain. Jaise hi line wapas left mein aati hai, \`if\` ka hissa khatam.

- \`if sawaal:\` jawab True ho to apni lines chalata hai.
- \`elif doosra sawaal:\` ("warna agar") **tabhi** poocha jaata hai jab upar ka sab False tha. Kai ho sakte hain.
- \`else:\` jo bacha sab pakadta hai. Iska koi sawaal nahi hota.

Python upar se neeche jaata hai, **pehli** True branch leta hai aur baaki sab chhod deta hai. Isliye kram zaroori hai: sabse sakht condition pehle.`),
  exIn('Which half? The question of binary search', 'Kaunsa aadha? Binary search ka sawaal', '7 12', c`target, middle = map(int, input().split())
if target == middle:
    print("found it")
elif target < middle:
    print("go left")
else:
    print("go right")
print("done")`,
    `- For the input \`7 12\`: is 7 == 12? No. Is 7 < 12? Yes → \`go left\`, and the \`else\` is skipped.
- \`print("done")\` has no spaces in front, so it always runs.
- Change the input to \`12 12\` and then \`20 12\` and run again. You have now tested **every branch**. Do this for each \`if\` you write.`,
    `- Input \`7 12\` ke liye: kya 7 == 12? Nahi. Kya 7 < 12? Haan → \`go left\`, aur \`else\` chhoot jaata hai.
- \`print("done")\` ke aage spaces nahi hain, isliye wo hamesha chalta hai.
- Input ko \`12 12\` aur phir \`20 12\` karke dobara chalao. Ab tumne **har branch** test kar li. Har \`if\` ke saath aisa karo.`),
  ex('Why the order of the questions matters', 'Sawaalon ka kram kyun zaroori hai', c`marks = 95

if marks >= 40:            # wrong order: 95 stops here already
    print("wrong order says: pass")
elif marks >= 90:
    print("wrong order says: excellent")

if marks >= 90:            # strictest question first
    print("right order says: excellent")
elif marks >= 40:
    print("right order says: pass")
else:
    print("right order says: fail")`,
    `- 95 is also ≥ 40, so in the first version the first question already says yes and the second is never asked.
- In the second version the hardest question comes first, so every student lands in the best matching group.`,
    `- 95 bhi ≥ 40 hai, isliye pehle version mein pehla sawaal hi haan bol deta hai aur doosra kabhi poocha nahi jaata.
- Doosre version mein sabse sakht sawaal pehle hai, isliye har student sahi group mein aata hai.`),

  h('and, or, not', 'and, or, not'),
  p(`Join small questions into bigger ones:

- \`A and B\` is True only if **both** are True. "Is the position inside the grid?" → \`0 <= r and r < rows\`.
- \`A or B\` is True if **at least one** is True.
- \`not A\` turns True into False and False into True.

Python is lazy, in a good way: in \`A and B\`, if A is False, B is **not even looked at**. That is why \`if i < len(nums) and nums[i] == 5:\` is safe. When i is too big, Python stops at the first question and never touches \`nums[i]\`. In the other order it would crash. You will use this trick in almost every pointer problem.`,
    `Chhote sawaalon ko jodkar bade banao:

- \`A and B\` tabhi True hai jab **dono** True hon. "Kya position grid ke andar hai?" → \`0 <= r and r < rows\`.
- \`A or B\` True hai agar **kam se kam ek** True ho.
- \`not A\` True ko False aur False ko True karta hai.

Python thoda aalsi hai, acche matlab mein: \`A and B\` mein A False ho to B ko **dekha hi nahi jaata**. Isiliye \`if i < len(nums) and nums[i] == 5:\` surakshit hai. i bahut bada ho to Python pehle sawaal par hi ruk jaata hai aur \`nums[i]\` ko chhoota nahi. Ulte kram mein crash hota. Ye trick lagbhag har pointer problem mein kaam aayegi.`),
  ex('Is the cell inside the grid?', 'Kya cell grid ke andar hai?', c`rows, cols = 3, 4
r, c = 2, 4
inside = 0 <= r < rows and 0 <= c < cols
print("inside:", inside)
print("outside:", not inside)

year = 2028
leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
print(year, "leap year:", leap)`,
    `- Row 2 exists (0, 1, 2), but column 4 does not (columns are 0, 1, 2, 3). One False is enough to make \`and\` False.
- An answer like \`inside\` can be stored in a variable, just like a number.
- In the leap year rule the brackets show which questions belong together.`,
    `- Row 2 hai (0, 1, 2), par column 4 nahi hai (columns 0, 1, 2, 3 hain). Ek False \`and\` ko False banane ke liye kaafi hai.
- \`inside\` jaisa jawab variable mein rakh sakte ho, bilkul number ki tarah.
- Leap year rule mein brackets batate hain kaunse sawaal saath hain.`),
  h('An if inside an if, and the one-line form', 'if ke andar if, aur ek line wala roop'),
  p(`An \`if\` can stand inside another \`if\`; its lines move 4 more spaces to the right. Often \`and\` is easier to read.

For choosing one of two **values** there is a short form: \`smaller = a if a < b else b\`. Read it as in English: "a if a is smaller, else b".

Some values count as False by themselves: \`0\`, \`0.0\`, the empty text \`""\`, the empty list \`[]\` and \`None\`. Everything else counts as True. So \`if stack:\` means "if the stack is not empty". You'll see that in every stack program.`,
    `\`if\` ke andar doosra \`if\` ho sakta hai; uski lines 4 aur spaces right mein jaati hain. Aksar \`and\` padhne mein aasaan hota hai.

Do **values** mein se ek chunne ka chhota roop hai: \`smaller = a if a < b else b\`. English ki tarah padho: "a agar a chhota hai, warna b".

Kuch values apne aap False maani jaati hain: \`0\`, \`0.0\`, khaali text \`""\`, khaali list \`[]\` aur \`None\`. Baaki sab True. Isliye \`if stack:\` ka matlab hai "agar stack khaali nahi hai". Ye har stack program mein dikhega.`),
  warn(`\`if day == "sat" or "sun":\` is a trap. Python reads it as \`(day == "sat") or ("sun")\`, and a non-empty text is always True. Write the full question twice: \`if day == "sat" or day == "sun":\`, or \`if day in ("sat", "sun"):\`.`,
    `\`if day == "sat" or "sun":\` ek jaal hai. Python ise \`(day == "sat") or ("sun")\` padhta hai, aur non-empty text hamesha True hota hai. Poora sawaal do baar likho: \`if day == "sat" or day == "sun":\`, ya \`if day in ("sat", "sun"):\`.`),

  quiz(
    out('x = 7\nprint(x == 7, x != 7, x >= 8)', 'True False False', 'Three questions, three answers.', 'Teen sawaal, teen jawab.'),
    out('n = 15\nif n % 3 == 0:\n    print("A")\nif n % 5 == 0:\n    print("B")\nelse:\n    print("C")', 'A\nB', 'Two separate ifs: both are asked. The else belongs to the second one.', 'Do alag if: dono pooche jaate hain. else doosre ka hai.'),
    out('n = 15\nif n % 3 == 0:\n    print("A")\nelif n % 5 == 0:\n    print("B")', 'A', 'elif is asked only when the if above was False.', 'elif tabhi poocha jaata hai jab upar wala if False ho.'),
    out('print(not (3 > 2 and 2 > 5))', 'True', '3 > 2 is True but 2 > 5 is False, so the and is False and not makes it True.', '3 > 2 True hai par 2 > 5 False, isliye and False hai aur not use True karta hai.'),
    mcq('nums has 3 items and i = 3. Which condition is safe?', 'nums mein 3 items hain aur i = 3. Kaunsi condition surakshit hai?', ['`i < len(nums) and nums[i] == 0`', '`nums[i] == 0 and i < len(nums)`', '`nums[i] == 0 or i < len(nums)`'], 0, 'The first question is False, so nums[3] is never looked at.', 'Pehla sawaal False hai, isliye nums[3] dekha hi nahi jaata.'),
    out('items = []\nprint("full" if items else "empty")', 'empty', 'An empty list counts as False.', 'Khaali list False maani jaati hai.'),
    mcq('What is wrong with `if x = 5:`?', '`if x = 5:` mein kya galat hai?', [['A question needs ==', 'Sawaal ke liye == chahiye'], ['The colon must go', 'Colon hatana hai'], ['x must be a text', 'x text hona chahiye']], 0, 'One = gives a value; Python reports a SyntaxError.', 'Ek = value deta hai; Python SyntaxError deta hai.'),
  ),

  h('Practice: decisions', 'Practice: faisle'),
  prog({ en: 'Read a number `n`. Print `even` or `odd`, and on the next line `positive`, `negative` or `zero`.', hi: 'Number `n` padho. `even` ya `odd` print karo, aur agli line par `positive`, `negative` ya `zero`.', inputs: ['7', '-4', '0'], gen: 'str(R.randint(-30, 30))', sol: c`n = int(input())
if n % 2 == 0:
    print("even")
else:
    print("odd")
if n > 0:
    print("positive")
elif n < 0:
    print("negative")
else:
    print("zero")` }),
  prog({ en: 'Read `a` and `b` on one line. Print `<`, `>` or `=`: the sign that belongs between them.', hi: 'Ek line mein `a` aur `b` padho. `<`, `>` ya `=` print karo: wo nishaan jo unke beech aana chahiye.', inputs: ['3 8', '8 3', '5 5'], gen: 'f"{R.randint(0, 9)} {R.randint(0, 9)}"', sol: c`a, b = map(int, input().split())
if a < b:
    print("<")
elif a > b:
    print(">")
else:
    print("=")` }),
  prog({ en: 'Read three numbers. Print the largest **without** using `max` or sorting.', hi: 'Teen numbers padho. Sabse bada print karo, `max` ya sorting **ke bina**.', forbid: ['max', 'sorted', 'sort'], inputs: ['4 9 2', '7 7 1'], gen: 'f"{R.randint(-20, 20)} {R.randint(-20, 20)} {R.randint(-20, 20)}"', sol: c`a, b, c = map(int, input().split())
best = a
if b > best:
    best = b
if c > best:
    best = c
print(best)`, hint: ['Remember the best so far, starting with a. Then give b and c a chance.', 'Ab tak ka best yaad rakho, a se shuru. Phir b aur c ko mauka do.'] }),
  prog({ en: 'Read three numbers and print them from smallest to largest, using only `if` and swaps (no `sort`, `sorted`, `min`, `max`).', hi: 'Teen numbers padho aur chhote se bade print karo, sirf `if` aur swaps se (`sort`, `sorted`, `min`, `max` nahi).', forbid: ['sort', 'sorted', 'min', 'max'], inputs: ['5 2 9', '3 2 1'], gen: 'f"{R.randint(-9, 9)} {R.randint(-9, 9)} {R.randint(-9, 9)}"', sol: c`a, b, c = map(int, input().split())
if a > b:
    a, b = b, a
if b > c:
    b, c = c, b
if a > b:
    a, b = b, a
print(a, b, c)`, hint: ['Compare neighbours: a with b, b with c, and once more a with b. This is bubble sort for three items.', 'Padosiyon ko milao: a-b, b-c, aur ek baar phir a-b. Ye teen items ka bubble sort hai.'] }),
  prog({ en: 'A grid has `rows` rows and `cols` columns. Read `rows cols` on the first line and a cell `r c` on the second. Print `inside` or `outside` (counting starts at 0).', hi: 'Grid mein `rows` rows aur `cols` columns hain. Pehli line mein `rows cols` aur doosri mein cell `r c` padho. `inside` ya `outside` print karo (ginti 0 se).', inputs: ['3 4\n2 4', '3 4\n2 3', '3 4\n-1 0'], gen: 'f"{R.randint(1, 5)} {R.randint(1, 5)}\\n{R.randint(-1, 5)} {R.randint(-1, 5)}"', sol: c`rows, cols = map(int, input().split())
r, c = map(int, input().split())
if 0 <= r < rows and 0 <= c < cols:
    print("inside")
else:
    print("outside")` }),
  prog({ en: 'Read an exam mark (a whole number). Print `invalid` if it is not between 0 and 100, otherwise `S` for 90 and more, `A` for 75–89, `B` for 50–74 and `retry` below 50.', hi: 'Exam ka mark (poora number) padho. 0 se 100 ke beech na ho to `invalid`, warna 90 aur upar `S`, 75–89 `A`, 50–74 `B` aur 50 se neeche `retry` print karo.', inputs: ['91', '75', '50', '12', '101'], gen: 'str(R.randint(-10, 110))', sol: c`m = int(input())
if m < 0 or m > 100:
    print("invalid")
elif m >= 90:
    print("S")
elif m >= 75:
    print("A")
elif m >= 50:
    print("B")
else:
    print("retry")` }),
  prog({ en: 'Read a year. Print `366` if it is a leap year, else `365`. (Divisible by 4 but not by 100, or divisible by 400.)', hi: 'Saal padho. Leap year ho to `366`, warna `365` print karo. (4 se divide ho par 100 se nahi, ya 400 se divide ho.)', inputs: ['2028', '1900', '2000', '2027'], gen: 'str(R.choice([R.randint(1800, 2400), R.randint(18, 24) * 100]))', sol: c`y = int(input())
if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
    print(366)
else:
    print(365)` }),
  prog({ en: 'Read three side lengths. Print `not a triangle` if one side is as long as or longer than the other two together; otherwise `equilateral` (all equal), `isosceles` (exactly two equal) or `scalene`.', hi: 'Teen sides ki lambai padho. Koi side baaki do ke jod ke barabar ya zyada ho to `not a triangle`; warna `equilateral` (teeno barabar), `isosceles` (theek do barabar) ya `scalene` print karo.', inputs: ['3 3 3', '3 3 5', '3 4 5', '1 2 3'], gen: 'f"{R.randint(1, 6)} {R.randint(1, 6)} {R.randint(1, 6)}"', sol: c`a, b, c = map(int, input().split())
if a >= b + c or b >= a + c or c >= a + b:
    print("not a triangle")
elif a == b == c:
    print("equilateral")
elif a == b or b == c or a == c:
    print("isosceles")
else:
    print("scalene")` }),
  prog({ en: 'Two meetings are given on two lines as `start end` (start < end). Print `clash` if they share some time, else `ok`. If one ends exactly when the other starts, that is `ok`.', hi: 'Do meetings do lines mein `start end` (start < end) ke roop mein hain. Kuch samay saanjha ho to `clash`, warna `ok` print karo. Ek theek tab khatam ho jab doosri shuru ho, to `ok`.', inputs: ['9 11\n10 12', '9 10\n10 12', '10 12\n8 9'], gen: '"\\n".join((lambda a: f"{a} {a + R.randint(1, 6)}")(R.randint(0, 12)) for _ in range(2))', sol: c`s1, e1 = map(int, input().split())
s2, e2 = map(int, input().split())
if s1 < e2 and s2 < e1:
    print("clash")
else:
    print("ok")`, hint: ['They do not clash when one ends before (or when) the other starts. Turn that around.', 'Clash nahi hota jab ek doosre ke shuru hone se pehle (ya usi waqt) khatam ho. Ise ulta karo.'] }),
  prog({ en: 'Read an integer `n` (may be negative) and print its distance from 0, without `abs`.', hi: 'Integer `n` (negative bhi ho sakta hai) padho aur 0 se uski doori print karo, `abs` ke bina.', forbid: ['abs'], inputs: ['-8', '5'], gen: 'str(R.randint(-99, 99))', sol: c`n = int(input())
if n < 0:
    n = -n
print(n)` }),
  prog({ en: 'A queen on a chessboard moves along rows, columns and diagonals. Read her cell `r1 c1` and another cell `r2 c2` (two lines, different cells). Print `attack` if she can reach it in one move on an empty board, otherwise `safe`.', hi: 'Chess ki queen row, column aur diagonal mein chalti hai. Uska cell `r1 c1` aur doosra cell `r2 c2` padho (do lines, alag cells). Khaali board par ek chaal mein pahunch sake to `attack`, warna `safe` print karo.', inputs: ['0 0\n3 3', '0 0\n1 2', '4 1\n4 7'], gen: '"\\n".join(f"{x // 8} {x % 8}" for x in R.sample(range(64), 2))', sol: c`r1, c1 = map(int, input().split())
r2, c2 = map(int, input().split())
if r1 == r2 or c1 == c2 or abs(r1 - r2) == abs(c1 - c2):
    print("attack")
else:
    print("safe")`, hint: ['Two cells are on one diagonal when the row distance equals the column distance.', 'Do cells ek diagonal par hain jab row ki doori column ki doori ke barabar ho.'] }),
  prog({ en: 'The program should print `weekend` for `sat` and `sun`, and `workday` for the other days. It prints `weekend` for every day. Repair it.', hi: 'Program ko `sat` aur `sun` ke liye `weekend`, baaki dinon ke liye `workday` print karna hai. Abhi har din `weekend` print hota hai. Theek karo.', starter: 'day = input()\nif day == "sat" or "sun":\n    print("weekend")\nelse:\n    print("workday")\n', inputs: ['mon', 'sat', 'sun', 'fri'], sol: c`day = input()
if day == "sat" or day == "sun":
    print("weekend")
else:
    print("workday")` }),
  prog({ en: 'Read `x y` (neither is 0). Print the quadrant: `1` (right, up), `2` (left, up), `3` (left, down) or `4` (right, down).', hi: '`x y` padho (koi bhi 0 nahi). Quadrant print karo: `1` (right, upar), `2` (left, upar), `3` (left, neeche) ya `4` (right, neeche).', inputs: ['3 4', '-3 4', '-3 -4', '3 -4'], sol: c`x, y = map(int, input().split())
if x > 0 and y > 0:
    print(1)
elif x < 0 and y > 0:
    print(2)
elif x < 0 and y < 0:
    print(3)
else:
    print(4)` }),
  prog({ en: 'A binary search looks at positions `lo` to `hi`. Read `lo hi mid` and the word `left` or `right` on the next line. Going left keeps `lo` to `mid − 1`, going right keeps `mid + 1` to `hi`. Print the new `lo hi`, or `empty` if no position is left (lo > hi).', hi: 'Binary search positions `lo` se `hi` dekhti hai. `lo hi mid` padho aur agli line mein word `left` ya `right`. Left jaane par `lo` se `mid − 1` bachta hai, right jaane par `mid + 1` se `hi`. Naya `lo hi` print karo, ya koi position na bache (lo > hi) to `empty`.', inputs: ['0 9 4\nleft', '0 9 4\nright', '3 3 3\nleft'], gen: '(lambda a, d: f"{a} {a + d} {a + d // 2}\\n{R.choice([\'left\', \'right\'])}")(R.randint(0, 20), R.randint(0, 6))', sol: c`lo, hi, mid = map(int, input().split())
side = input()
if side == "left":
    hi = mid - 1
else:
    lo = mid + 1
if lo > hi:
    print("empty")
else:
    print(lo, hi)` }),
  prog({ en: 'Read a number of rupees to withdraw and the balance (one line). Print `blocked` if the amount is not a multiple of 100, `low balance` if it is more than the balance, and otherwise the new balance. Check in this order.', hi: 'Nikaalne ki rakam aur balance ek line mein padho. Rakam 100 ka multiple na ho to `blocked`, balance se zyada ho to `low balance`, warna naya balance print karo. Isi kram mein check karo.', inputs: ['500 1200', '550 200', '1300 1200'], gen: 'f"{R.choice([R.randint(1, 20) * 100, R.randint(1, 2000)])} {R.randint(0, 2000)}"', sol: c`amount, balance = map(int, input().split())
if amount % 100 != 0:
    print("blocked")
elif amount > balance:
    print("low balance")
else:
    print(balance - amount)` }),
  prog({ en: 'Rock, paper, scissors: read the two choices on one line (`rock`, `paper` or `scissors`). Print `first`, `second` or `draw`. Rock beats scissors, scissors beats paper, paper beats rock.', hi: 'Rock, paper, scissors: ek line mein do choices padho (`rock`, `paper` ya `scissors`). `first`, `second` ya `draw` print karo. Rock scissors ko, scissors paper ko, paper rock ko harata hai.', inputs: ['rock scissors', 'rock paper', 'paper paper'], gen: 'f"{R.choice([\'rock\', \'paper\', \'scissors\'])} {R.choice([\'rock\', \'paper\', \'scissors\'])}"', sol: c`a, b = input().split()
if a == b:
    print("draw")
elif (a == "rock" and b == "scissors") or (a == "scissors" and b == "paper") or (a == "paper" and b == "rock"):
    print("first")
else:
    print("second")` }),
);
