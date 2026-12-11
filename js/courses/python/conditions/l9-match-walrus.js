// Python › Making decisions › 9. match/case (structural pattern matching) and the walrus operator. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'match-case',
  title: { en: 'match/case and the walrus operator (:=)', hi: 'match/case aur walrus operator (:=)' },
  blocks: [
    { en: `Python 3.10 added the **\`match\` statement** (structural pattern matching). Other languages have a \`switch\`; Python's \`match\` does that and much more: it can check the **shape** of data (a list with two items, a dict with a "type" key, an object of a class) and pull values out of it in the same step.

\`\`\`
match subject:
    case pattern1:
        ...
    case pattern2 if condition:     # a guard
        ...
    case _:                         # anything else (like else)
        ...
\`\`\`

Python tries the cases **top to bottom** and runs only the **first** that matches. If none matches and there is no \`case _\`, nothing happens (no error).

| Pattern | Matches | Example |
|---|---|---|
| **Literal** | an exact value | \`case 404:\`, \`case "quit":\`, \`case None:\` |
| **OR** | any of several | \`case "y" \\| "yes":\` |
| **Wildcard** | anything, binds nothing | \`case _:\` |
| **Capture** | anything, and saves it in a name | \`case other:\` |
| **Sequence** | lists/tuples of a given shape | \`case [x, y]:\`, \`case [first, *rest]:\` |
| **Mapping** | dicts that have these keys | \`case {"type": "click", "x": x}:\` |
| **Class** | objects of a class with these attributes | \`case Point(x=0, y=y):\` |
| **Guard** | a pattern plus an extra \`if\` | \`case [x, y] if x == y:\` |
| **as** | save the matched part | \`case [1 \\| 2 as n, *_]:\` |

The second tool here, the **walrus operator \`:=\`** (Python 3.8), **assigns a value inside an expression**, so you can compute something, store it, and test it at the same time.

**Where you'll see these in industry:** command-line tools and chatbots that parse commands, handling JSON events from APIs and webhooks, compilers and interpreters walking syntax trees, game input handling, and data pipelines that process records of different shapes.`,
      hi: `Python 3.10 ne **\`match\` statement** (structural pattern matching) joda. Doosri bhashaon mein \`switch\` hota hai; Python ka \`match\` wo bhi karta hai aur bahut zyada: ye data ka **aakaar** check kar sakta hai (do items wali list, "type" key wala dict, kisi class ka object) aur usi kadam mein usse values nikaal sakta hai.

\`\`\`
match subject:
    case pattern1:
        ...
    case pattern2 if condition:     # guard
        ...
    case _:                         # baaki sab (else jaisa)
        ...
\`\`\`

Python cases **upar se neeche** try karta hai aur sirf **pehla** match hone wala chalata hai. Koi match na ho aur \`case _\` na ho, to kuch nahi hota (koi error nahi).

| Pattern | Kise match karta hai | Example |
|---|---|---|
| **Literal** | bilkul wahi value | \`case 404:\`, \`case "quit":\`, \`case None:\` |
| **OR** | kai mein se koi bhi | \`case "y" \\| "yes":\` |
| **Wildcard** | kuch bhi, naam mein nahi rakhta | \`case _:\` |
| **Capture** | kuch bhi, aur naam mein rakh leta hai | \`case other:\` |
| **Sequence** | diye aakaar ki lists/tuples | \`case [x, y]:\`, \`case [first, *rest]:\` |
| **Mapping** | in keys wale dicts | \`case {"type": "click", "x": x}:\` |
| **Class** | in attributes wale class ke objects | \`case Point(x=0, y=y):\` |
| **Guard** | pattern ke saath ek extra \`if\` | \`case [x, y] if x == y:\` |
| **as** | match hua hissa save karo | \`case [1 \\| 2 as n, *_]:\` |

Yahan doosra tool, **walrus operator \`:=\`** (Python 3.8), **expression ke andar value assign** karta hai, taaki kuch nikaal kar, rakh kar, usi waqt test kar sako.

**Industry mein kahan dikhega:** commands parse karne wale command-line tools aur chatbots, APIs aur webhooks ke JSON events sambhalna, syntax trees par chalne wale compilers aur interpreters, game input, aur alag-alag aakaar ke records process karne wali data pipelines.` },

    { h: { en: 'Literal, OR and wildcard patterns', hi: 'Literal, OR aur wildcard patterns' } },
    { title: { en: 'HTTP status messages', hi: 'HTTP status messages' },
      code: c`def status_text(code):
    match code:
        case 200:
            return "OK"
        case 301 | 302:
            return "Moved"
        case 404:
            return "Not found"
        case 500 | 502 | 503:
            return "Server error"
        case _:
            return "Unknown"

for code in [200, 302, 404, 503, 418]:
    print(code, status_text(code))` },
    { how: { en: `- **Line 2** \`match code:\` the value being checked is called the **subject**.
- **Line 3** a **literal pattern**: matches only if \`code == 200\`.
- **Line 5** \`|\` means **or**: 301 or 302.
- **Line 11** \`_\` matches anything: the fallback, like \`else\`. Put it **last**; a case after it could never run (Python even refuses to run code where \`case _\` isn't last).
- Output → 200 OK / 302 Moved / 404 Not found / 503 Server error / 418 Unknown.
- The same with \`if/elif\`: \`if code == 200: ... elif code in (301, 302): ...\`. For simple values both are fine; \`match\` shines when the data has structure.`,
      hi: `- **Line 2** \`match code:\` jis value ko check karte hain use **subject** kehte hain.
- **Line 3** **literal pattern**: sirf tab match jab \`code == 200\`.
- **Line 5** \`|\` matlab **ya**: 301 ya 302.
- **Line 11** \`_\` kuch bhi match karta hai: \`else\` jaisa fallback. Ise **aakhri** rakho; iske baad wala case kabhi nahi chal sakta (Python aisa code chalane se mana bhi kar deta hai jahan \`case _\` aakhri na ho).
- Output → 200 OK / 302 Moved / 404 Not found / 503 Server error / 418 Unknown.
- Yahi \`if/elif\` se: \`if code == 200: ... elif code in (301, 302): ...\`. Saadhi values ke liye dono theek; \`match\` tab chamakta hai jab data ka structure ho.` } },
    { warn: { en: `**A bare name is a capture, not a comparison.** \`case RED:\` does **not** compare with a variable called RED; it matches **anything** and stores it in a new variable RED. To compare with a constant, use a **dotted name** (\`case Color.RED:\`, \`case settings.LIMIT:\`) or a literal, or a guard (\`case x if x == RED:\`).`,
      hi: `**Akela naam capture hai, comparison nahi.** \`case RED:\` RED naam ke variable se compare **nahi** karta; ye **kuch bhi** match karke use naye variable RED mein rakh leta hai. Constant se compare karne ke liye **dotted name** (\`case Color.RED:\`, \`case settings.LIMIT:\`), literal, ya guard (\`case x if x == RED:\`) use karo.` } },

    { h: { en: 'Sequence patterns: matching the shape of a list', hi: 'Sequence patterns: list ka aakaar match karna' } },
    { title: { en: 'A tiny command interpreter', hi: 'Chhota command interpreter' },
      code: c`def run(command):
    match command.split():
        case ["quit" | "exit"]:
            return "Bye"
        case ["go", direction]:
            return f"Going {direction}"
        case ["pick", item, "and", other]:
            return f"Picked {item} and {other}"
        case ["drop", *items] if items:
            return f"Dropped {len(items)} items: {', '.join(items)}"
        case []:
            return "Say something"
        case [verb, *_]:
            return f"I don't understand '{verb}'"

for cmd in ["go north", "pick pen and book", "drop a b c", "drop", "", "exit", "dance now"]:
    print(repr(cmd), "->", run(cmd))` },
    { how: { en: `- **Line 2** the subject is the **list of words**.
- **Line 3** a one-item list whose item is "quit" or "exit" → "exit" gives Bye.
- **Line 5** exactly two items, the first is "go": the second is **captured** in \`direction\` → "go north" → Going north.
- **Line 7** four items with fixed words in places 1 and 3 → Picked pen and book.
- **Line 9** \`*items\` collects **all remaining** items into a list (like unpacking). The **guard** \`if items\` requires at least one → "drop a b c" → Dropped 3 items: a, b, c. Plain "drop" fails the guard and moves on.
- **Line 11** \`[]\` matches an empty list → "" → Say something.
- **Line 13** any non-empty list: the first word in \`verb\`, \`*_\` ignores the rest → "drop" → I don't understand 'drop', "dance now" → I don't understand 'dance'.
- Sequence patterns match lists and tuples (and other sequences), but **not strings**: \`case [a, b]\` never matches "hi".`,
      hi: `- **Line 2** subject **shabdon ki list** hai.
- **Line 3** ek item wali list jiska item "quit" ya "exit" ho → "exit" se Bye.
- **Line 5** bilkul do items, pehla "go": doosra \`direction\` mein **capture** → "go north" → Going north.
- **Line 7** chaar items, jagah 1 aur 3 par fixed shabd → Picked pen and book.
- **Line 9** \`*items\` **baaki saare** items list mein ikattha karta hai (unpacking jaisa). **Guard** \`if items\` kam se kam ek maangta hai → "drop a b c" → Dropped 3 items: a, b, c. Akela "drop" guard mein fail hokar aage badhta hai.
- **Line 11** \`[]\` khaali list match karta hai → "" → Say something.
- **Line 13** koi bhi non-empty list: pehla shabd \`verb\` mein, \`*_\` baaki nazarandaaz → "drop" → I don't understand 'drop', "dance now" → I don't understand 'dance'.
- Sequence patterns lists aur tuples (aur doosre sequences) match karte hain, par **strings nahi**: \`case [a, b]\` "hi" ko kabhi match nahi karta.` } },

    { h: { en: 'Mapping and class patterns: JSON events and objects', hi: 'Mapping aur class patterns: JSON events aur objects' } },
    { title: { en: 'Handling events from an app', hi: 'App ke events sambhalna' },
      code: c`from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

def handle(event):
    match event:
        case {"type": "click", "pos": [x, y]}:
            return f"click at {x},{y}"
        case {"type": "key", "key": "Enter" | "Return"}:
            return "submit"
        case {"type": "key", "key": str(k)} if len(k) == 1:
            return f"typed {k}"
        case {"type": "scroll", "amount": int(n) | float(n)}:
            return f"scroll {n}"
        case Point(x=0, y=0):
            return "origin"
        case Point(x=0, y=y):
            return f"on y-axis at {y}"
        case Point() as p:
            return f"point {p.x},{p.y}"
        case _:
            return "ignored"

events = [{"type": "click", "pos": [10, 20], "button": "left"}, {"type": "key", "key": "Enter"},
          {"type": "key", "key": "a"}, {"type": "scroll", "amount": 2.5}, {"type": "scroll", "amount": "x"},
          Point(0, 0), Point(0, 7), Point(3, 4), "hello"]
for e in events:
    print(handle(e))` },
    { how: { en: `- **Line 10** a **mapping pattern** matches any dict that has these keys with matching values. **Extra keys are allowed** ("button" is ignored). \`"pos": [x, y]\` also checks that pos is a 2-item sequence and captures both → click at 10,20.
- **Line 12** an OR inside a mapping → submit.
- **Line 14** \`str(k)\` means "a str, captured as k"; with the guard it only matches single characters → typed a.
- **Line 16** \`int(n) | float(n)\`: a number of either type → scroll 2.5. "x" is a string, so that event falls to \`_\` → ignored.
- **Lines 18–23** **class patterns** check \`isinstance\` and then attributes: Point(0, 0) → origin, Point(0, 7) → on y-axis at 7, Point(3, 4) → \`Point()\` matches any Point and \`as p\` saves it → point 3,4.
- "hello" matches nothing else → ignored.
- Dataclasses support **positional** class patterns too: \`case Point(0, y):\` works because dataclasses define \`__match_args__\`.`,
      hi: `- **Line 10** **mapping pattern** un keys aur milti values wale kisi bhi dict ko match karta hai. **Extra keys chalti hain** ("button" nazarandaaz). \`"pos": [x, y]\` ye bhi check karta hai ki pos 2-item sequence hai aur dono capture karta hai → click at 10,20.
- **Line 12** mapping ke andar OR → submit.
- **Line 14** \`str(k)\` matlab "ek str, k mein capture"; guard ke saath sirf ek character match → typed a.
- **Line 16** \`int(n) | float(n)\`: dono mein se kisi type ka number → scroll 2.5. "x" string hai, isliye wo event \`_\` par girta hai → ignored.
- **Line 18–23** **class patterns** \`isinstance\` phir attributes check karte hain: Point(0, 0) → origin, Point(0, 7) → on y-axis at 7, Point(3, 4) → \`Point()\` koi bhi Point match karta hai aur \`as p\` use save karta hai → point 3,4.
- "hello" kuch aur match nahi karta → ignored.
- Dataclasses **positional** class patterns bhi chalate hain: \`case Point(0, y):\` chalta hai kyunki dataclasses \`__match_args__\` banati hain.` } },
    { tip: { en: `**match vs if/elif vs a dict.** For "value → result" lookups, a **dict** is shortest (\`STATUS.get(code, "Unknown")\`). For conditions on ranges (\`marks >= 90\`) use **if/elif**: \`match\` has no \`<\` patterns (only guards). Use **match** when you're checking the **structure** of lists, dicts or objects and unpacking them at the same time.`,
      hi: `**match vs if/elif vs dict.** "value → result" lookup ke liye **dict** sabse chhota (\`STATUS.get(code, "Unknown")\`). Ranges wali conditions (\`marks >= 90\`) ke liye **if/elif**: \`match\` mein \`<\` patterns nahi (sirf guards). **match** tab use karo jab lists, dicts ya objects ka **structure** check karke usi waqt unpack karna ho.` } },

    { h: { en: 'The walrus operator :=', hi: 'Walrus operator :=' } },
    { title: { en: 'Assign and test in one step', hi: 'Ek kadam mein assign aur test' },
      code: c`import re

# 1. while loop: read until an empty line (input() replaced by a list here)
lines = iter(["apple", "banana", ""])
while (line := next(lines)) != "":
    print("got", line)

# 2. if: compute once, use twice
text = "Order #4521 shipped"
if (m := re.search(r"#(\d+)", text)):
    print("order", m.group(1))

# 3. comprehension: keep a computed value without computing it twice
nums = [3, 8, 12, 5, 20]
big_squares = [sq for n in nums if (sq := n * n) > 50]
print(big_squares)

# 4. the value of the expression is the assigned value
print(total := sum(nums), total + 1)` },
    { how: { en: `- **Line 5** \`(line := next(lines))\` reads a line, stores it in \`line\` **and** gives it to the comparison. Without walrus you'd write the read twice (before the loop and at the end) or use \`while True\` + \`break\`. Output → got apple / got banana.
- **Line 10** the regex search runs **once**; if it found something, \`m\` is ready to use → order 4521.
- **Line 15** each square is computed once, tested, and kept → [64, 144, 400].
- **Line 18** an assignment expression has a value: total is 48 → 48 49.
- **Parentheses matter**: \`if m := re.search(...)\` works, but \`x = y := 5\` is a syntax error, and \`(n := len(a)) > 10\` is different from \`n := len(a) > 10\` (the second stores True/False!). Use walrus only when it makes the code clearer.`,
      hi: `- **Line 5** \`(line := next(lines))\` line padhta hai, \`line\` mein rakhta hai **aur** comparison ko deta hai. Walrus ke bina padhna do baar likhte (loop se pehle aur ant mein) ya \`while True\` + \`break\`. Output → got apple / got banana.
- **Line 10** regex search **ek baar** chalta hai; kuch mila to \`m\` use ke liye taiyaar → order 4521.
- **Line 15** har square ek baar nikalta hai, test hota hai, aur rakha jaata hai → [64, 144, 400].
- **Line 18** assignment expression ki value hoti hai: total 48 → 48 49.
- **Brackets zaroori hain**: \`if m := re.search(...)\` chalta hai, par \`x = y := 5\` syntax error hai, aur \`(n := len(a)) > 10\` alag hai \`n := len(a) > 10\` se (doosra True/False rakhta hai!). Walrus tabhi use karo jab code saaf bane.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 7\nmatch x:\n    case 1 | 2:\n        print("small")\n    case 7:\n        print("seven")\n    case _:\n        print("other")', answer: 'seven', out: true, why: { en: 'The first matching case runs.', hi: 'Pehla match hone wala case chalta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'match [1, 2, 3, 4]:\n    case [a, b]:\n        print("two")\n    case [first, *rest]:\n        print(first, rest)', answer: '1 [2, 3, 4]', out: true, why: { en: '[a, b] needs exactly two items.', hi: '[a, b] ko bilkul do items chahiye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'LIMIT = 10\nv = 3\nmatch v:\n    case LIMIT:\n        print("limit", LIMIT)', answer: 'limit 3', out: true, why: { en: 'A bare name captures: LIMIT becomes 3.', hi: 'Akela naam capture karta hai: LIMIT 3 ban jaata hai.' } },
      { q: { en: 'Does `case {"type": "a"}:` match `{"type": "a", "id": 5}`?', hi: 'Kya `case {"type": "a"}:` `{"type": "a", "id": 5}` ko match karta hai?' }, options: [{ en: 'Yes, extra keys are allowed', hi: 'Haan, extra keys chalti hain' }, { en: 'No, keys must be exactly the same', hi: 'Nahi, keys bilkul same honi chahiye' }], answer: 0, why: { en: 'Use **rest to capture the extra keys if needed.', hi: 'Zaroorat ho to extra keys **rest se capture karo.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'data = [1, 5, 9]\nif (n := len(data)) > 2:\n    print(n)', answer: '3', out: true, why: { en: 'n is the length.', hi: 'n length hai.' } },
      { q: { en: 'What is stored in n?', hi: 'n mein kya rakha gaya?' }, code: 'data = [1, 5, 9]\nif n := len(data) > 2:\n    print(n)', answer: 'True', out: true, why: { en: 'Without brackets, n gets the comparison result.', hi: 'Brackets ke bina n ko comparison ka result milta hai.' } },
      { q: { en: 'Which patterns exist in match/case?', hi: 'match/case mein kaunse patterns hote hain?' }, options: [{ en: 'Sequence [a, *rest]', hi: 'Sequence [a, *rest]' }, { en: 'Mapping {"k": v}', hi: 'Mapping {"k": v}' }, { en: 'Comparison case > 5', hi: 'Comparison case > 5' }, { en: 'Class Point(x=0)', hi: 'Class Point(x=0)' }], answer: [0, 1, 3], why: { en: 'Use a guard for comparisons: case x if x > 5.', hi: 'Comparison ke liye guard: case x if x > 5.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `day_type(day)` using `match`: "Saturday" or "Sunday" → "weekend", the five weekdays → "weekday", anything else → "invalid".', hi: '`match` se `day_type(day)` likho: "Saturday" ya "Sunday" → "weekend", paanch weekdays → "weekday", baaki → "invalid".' }, starter: 'def day_type(day):\n    pass\n',
      test: c`import linecache
assert "match" in "".join(linecache.getlines("main.py"))
assert day_type("Sunday") == "weekend" and day_type("Monday") == "weekday" and day_type("Friday") == "weekday" and day_type("Funday") == "invalid"`, solution: 'def day_type(day):\n    match day:\n        case "Saturday" | "Sunday":\n            return "weekend"\n        case "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday":\n            return "weekday"\n        case _:\n            return "invalid"' } },
    { exercise: { task: { en: 'Write `calc(a, op, b)` with `match op`: "+", "-", "*", "/" do the operation; "/" with b == 0 returns "error" (use a guard); any other op returns "unknown".', hi: '`match op` se `calc(a, op, b)` likho: "+", "-", "*", "/" operation karein; b == 0 ke saath "/" "error" lautaye (guard use karo); koi aur op "unknown".' }, starter: 'def calc(a, op, b):\n    pass\n',
      test: c`import linecache
assert "match" in "".join(linecache.getlines("main.py"))
assert calc(6, "+", 2) == 8 and calc(6, "-", 2) == 4 and calc(6, "*", 2) == 12 and calc(6, "/", 2) == 3 and calc(1, "/", 0) == "error" and calc(1, "%", 2) == "unknown"`, solution: 'def calc(a, op, b):\n    match op:\n        case "+":\n            return a + b\n        case "-":\n            return a - b\n        case "*":\n            return a * b\n        case "/" if b == 0:\n            return "error"\n        case "/":\n            return a / b\n        case _:\n            return "unknown"' } },
    { exercise: { task: { en: 'Write `describe(seq)` using sequence patterns: `[]` → "empty", one item → "one: X", two items → "pair: X, Y", more → "starts with X, N more" (N = number of other items).', hi: 'Sequence patterns se `describe(seq)` likho: `[]` → "empty", ek item → "one: X", do items → "pair: X, Y", zyada → "starts with X, N more" (N = baaki items ki ginti).' }, starter: 'def describe(seq):\n    pass\n',
      test: c`import linecache
assert "case [" in "".join(linecache.getlines("main.py"))
assert describe([]) == "empty" and describe([5]) == "one: 5" and describe((1, 2)) == "pair: 1, 2" and describe([7, 8, 9, 10]) == "starts with 7, 3 more"`, solution: 'def describe(seq):\n    match seq:\n        case []:\n            return "empty"\n        case [x]:\n            return f"one: {x}"\n        case [x, y]:\n            return f"pair: {x}, {y}"\n        case [x, *rest]:\n            return f"starts with {x}, {len(rest)} more"' } },
    { exercise: { task: { en: 'Write `quadrant(point)` for a tuple `(x, y)` using match with guards: (0, 0) → "origin", x == 0 → "y-axis", y == 0 → "x-axis", otherwise "Q1", "Q2", "Q3" or "Q4".', hi: 'Tuple `(x, y)` ke liye guards wale match se `quadrant(point)` likho: (0, 0) → "origin", x == 0 → "y-axis", y == 0 → "x-axis", warna "Q1", "Q2", "Q3" ya "Q4".' }, starter: 'def quadrant(point):\n    pass\n',
      test: c`import linecache
assert "match" in "".join(linecache.getlines("main.py"))
assert [quadrant(p) for p in [(0, 0), (0, 5), (3, 0), (2, 3), (-2, 3), (-2, -3), (2, -3)]] == ["origin", "y-axis", "x-axis", "Q1", "Q2", "Q3", "Q4"]`, solution: 'def quadrant(point):\n    match point:\n        case (0, 0):\n            return "origin"\n        case (0, _):\n            return "y-axis"\n        case (_, 0):\n            return "x-axis"\n        case (x, y) if x > 0 and y > 0:\n            return "Q1"\n        case (x, y) if x < 0 and y > 0:\n            return "Q2"\n        case (x, y) if x < 0:\n            return "Q3"\n        case _:\n            return "Q4"' } },
    { exercise: { task: { en: 'Write `bot(message)` for a chat bot: split the text into words and match: `["hi"]` or `["hello"]` → "Hello!", `["add", a, b]` → the sum of the two numbers as a string, `["say", *words]` → the words joined by spaces, `["help"]` → "Commands: hi, add, say", anything else → "Sorry?".', hi: 'Chat bot ke liye `bot(message)` likho: text ko shabdon mein todo aur match karo: `["hi"]` ya `["hello"]` → "Hello!", `["add", a, b]` → do numbers ka jod string mein, `["say", *words]` → spaces se jude shabd, `["help"]` → "Commands: hi, add, say", baaki → "Sorry?".' }, starter: 'def bot(message):\n    pass\n',
      test: c`assert bot("hi") == "Hello!" and bot("hello") == "Hello!" and bot("add 4 5") == "9" and bot("say good morning all") == "good morning all"
assert bot("help") == "Commands: hi, add, say" and bot("add 4") == "Sorry?" and bot("") == "Sorry?"`, solution: 'def bot(message):\n    match message.split():\n        case ["hi" | "hello"]:\n            return "Hello!"\n        case ["add", a, b]:\n            return str(int(a) + int(b))\n        case ["say", *words]:\n            return " ".join(words)\n        case ["help"]:\n            return "Commands: hi, add, say"\n        case _:\n            return "Sorry?"' } },
    { exercise: { task: { en: 'Write `area(shape)` for dicts like `{"kind": "circle", "r": 2}`, `{"kind": "rect", "w": 3, "h": 4}`, `{"kind": "square", "side": 5}` using mapping patterns. Return the area rounded to 2 (π = `math.pi`); unknown shapes → None.', hi: 'Mapping patterns se `{"kind": "circle", "r": 2}`, `{"kind": "rect", "w": 3, "h": 4}`, `{"kind": "square", "side": 5}` jaise dicts ke liye `area(shape)` likho. Area 2 round karke lautao (π = `math.pi`); anjaan shapes → None.' }, starter: 'import math\n\ndef area(shape):\n    pass\n',
      test: c`assert area({"kind": "circle", "r": 2}) == 12.57 and area({"kind": "rect", "w": 3, "h": 4, "color": "red"}) == 12 and area({"kind": "square", "side": 5}) == 25
assert area({"kind": "triangle"}) is None and area({"kind": "rect", "w": 3}) is None`, solution: 'import math\n\ndef area(shape):\n    match shape:\n        case {"kind": "circle", "r": r}:\n            return round(math.pi * r * r, 2)\n        case {"kind": "rect", "w": w, "h": h}:\n            return round(w * h, 2)\n        case {"kind": "square", "side": s}:\n            return round(s * s, 2)\n        case _:\n            return None' } },
    { exercise: { task: { en: 'Webhook handler: write `handle_payment(event)` for JSON-like dicts. `{"event": "payment", "status": "success", "amount": a}` → "received a", status "failed" with a "reason" → "failed: reason", `{"event": "refund", "amount": a}` → "refund a" (amount must be an int, use `int(a)`), anything else → "ignored".', hi: 'Webhook handler: JSON jaise dicts ke liye `handle_payment(event)` likho. `{"event": "payment", "status": "success", "amount": a}` → "received a", "reason" ke saath status "failed" → "failed: reason", `{"event": "refund", "amount": a}` → "refund a" (amount int hona chahiye, `int(a)` use karo), baaki → "ignored".' }, starter: 'def handle_payment(event):\n    pass\n',
      test: c`assert handle_payment({"event": "payment", "status": "success", "amount": 500, "id": "p1"}) == "received 500"
assert handle_payment({"event": "payment", "status": "failed", "reason": "insufficient funds"}) == "failed: insufficient funds"
assert handle_payment({"event": "refund", "amount": 200}) == "refund 200" and handle_payment({"event": "refund", "amount": "200"}) == "ignored" and handle_payment({"event": "login"}) == "ignored"`, solution: 'def handle_payment(event):\n    match event:\n        case {"event": "payment", "status": "success", "amount": a}:\n            return f"received {a}"\n        case {"event": "payment", "status": "failed", "reason": r}:\n            return f"failed: {r}"\n        case {"event": "refund", "amount": int(a)}:\n            return f"refund {a}"\n        case _:\n            return "ignored"' } },
    { exercise: { task: { en: 'Write `split_config(d)` that matches a dict having a "name" key and captures all **other** keys with `**rest`. Return `(name, rest)`; if there is no "name", return `(None, d)`.', hi: '`split_config(d)` likho jo "name" key wale dict ko match kare aur **baaki** saari keys `**rest` se capture kare. `(name, rest)` lautao; "name" na ho to `(None, d)`.' }, starter: 'def split_config(d):\n    pass\n',
      test: c`import linecache
assert "**rest" in "".join(linecache.getlines("main.py"))
assert split_config({"name": "app", "port": 80, "debug": True}) == ("app", {"port": 80, "debug": True}) and split_config({"port": 1}) == (None, {"port": 1})`, solution: 'def split_config(d):\n    match d:\n        case {"name": name, **rest}:\n            return name, rest\n        case _:\n            return None, d' } },
    { exercise: { task: { en: 'Using the given dataclasses, write `describe_shape(s)` with class patterns: `Circle(r=0)` → "dot", any `Circle` → "circle r=R", `Rect(w, h)` where w == h → "square S", any `Rect` → "rect WxH", anything else → "unknown".', hi: 'Diye dataclasses se class patterns wala `describe_shape(s)` likho: `Circle(r=0)` → "dot", koi bhi `Circle` → "circle r=R", `Rect(w, h)` jahan w == h → "square S", koi bhi `Rect` → "rect WxH", baaki → "unknown".' }, starter: 'from dataclasses import dataclass\n\n@dataclass\nclass Circle:\n    r: float\n\n@dataclass\nclass Rect:\n    w: float\n    h: float\n\ndef describe_shape(s):\n    pass\n',
      test: c`assert describe_shape(Circle(0)) == "dot" and describe_shape(Circle(3)) == "circle r=3" and describe_shape(Rect(4, 4)) == "square 4" and describe_shape(Rect(2, 5)) == "rect 2x5" and describe_shape(5) == "unknown"`, solution: 'from dataclasses import dataclass\n\n@dataclass\nclass Circle:\n    r: float\n\n@dataclass\nclass Rect:\n    w: float\n    h: float\n\ndef describe_shape(s):\n    match s:\n        case Circle(r=0):\n            return "dot"\n        case Circle(r=r):\n            return f"circle r={r}"\n        case Rect(w, h) if w == h:\n            return f"square {w}"\n        case Rect(w, h):\n            return f"rect {w}x{h}"\n        case _:\n            return "unknown"' } },
    { exercise: { task: { en: 'Write `type_name(value)` with class patterns for built-in types: `bool()` → "bool" (check it **before** int, because True is also an int), `int()` → "int", `float()` → "float", `str()` → "str", `list()` | `tuple()` → "sequence", `dict()` → "dict", anything else → "other".', hi: 'Built-in types ke class patterns se `type_name(value)` likho: `bool()` → "bool" (int se **pehle** check karo, kyunki True bhi int hai), `int()` → "int", `float()` → "float", `str()` → "str", `list()` | `tuple()` → "sequence", `dict()` → "dict", baaki → "other".' }, starter: 'def type_name(value):\n    pass\n',
      test: c`assert [type_name(v) for v in [True, 3, 2.5, "a", [1], (1,), {}, None]] == ["bool", "int", "float", "str", "sequence", "sequence", "dict", "other"]`, solution: 'def type_name(value):\n    match value:\n        case bool():\n            return "bool"\n        case int():\n            return "int"\n        case float():\n            return "float"\n        case str():\n            return "str"\n        case list() | tuple():\n            return "sequence"\n        case dict():\n            return "dict"\n        case _:\n            return "other"' } },
    { exercise: { task: { en: 'Evaluate a tiny expression tree: write `evaluate(node)` where a node is a number, or a tuple `("+", left, right)`, `("*", left, right)` or `("neg", x)`. Use `match` and recursion.', hi: 'Chhota expression tree evaluate karo: `evaluate(node)` likho jahan node number hai, ya tuple `("+", left, right)`, `("*", left, right)` ya `("neg", x)`. `match` aur recursion use karo.' }, starter: 'def evaluate(node):\n    pass\n',
      test: c`assert evaluate(5) == 5 and evaluate(("+", 2, 3)) == 5 and evaluate(("*", ("+", 1, 2), ("neg", 4))) == -12 and evaluate(("neg", ("neg", 7))) == 7`, solution: 'def evaluate(node):\n    match node:\n        case int() | float():\n            return node\n        case ("+", left, right):\n            return evaluate(left) + evaluate(right)\n        case ("*", left, right):\n            return evaluate(left) * evaluate(right)\n        case ("neg", x):\n            return -evaluate(x)' } },
    { exercise: { task: { en: 'Rewrite with **walrus**: write `read_all(source)` where `source` is a function that returns the next line each call and `""` when finished. Collect the lines into a list using `while (line := source()) != "":`.', hi: '**Walrus** se dobara likho: `read_all(source)` likho jahan `source` ek function hai jo har call par agli line aur khatam hone par `""` lautata hai. `while (line := source()) != "":` se lines list mein ikattha karo.' }, starter: 'def read_all(source):\n    pass\n',
      test: c`import linecache
assert ":=" in "".join(linecache.getlines("main.py"))
it = iter(["a", "b", "c", ""])
assert read_all(lambda: next(it)) == ["a", "b", "c"]
it2 = iter([""])
assert read_all(lambda: next(it2)) == []`, solution: 'def read_all(source):\n    lines = []\n    while (line := source()) != "":\n        lines.append(line)\n    return lines' } },
    { exercise: { task: { en: 'Using a walrus inside a list comprehension, write `long_words(words, n)` returning `(word, length)` pairs for words longer than `n`, computing `len(word)` only once per word.', hi: 'List comprehension ke andar walrus se `long_words(words, n)` likho jo `n` se lambe shabdon ke `(word, length)` jode lautaye, har shabd ka `len(word)` sirf ek baar nikaal kar.' }, starter: 'def long_words(words, n):\n    pass\n',
      test: c`import linecache
assert ":=" in "".join(linecache.getlines("main.py"))
assert long_words(["hi", "python", "data", "science"], 4) == [("python", 6), ("science", 7)]`, solution: 'def long_words(words, n):\n    return [(w, size) for w in words if (size := len(w)) > n]' } },
    { exercise: { task: { en: 'Write `find_pin(text)` that uses `if (m := re.search(r"\\b\\d{6}\\b", text)):` to return the 6-digit PIN code found in the text as a string, or "no pin".', hi: '`find_pin(text)` likho jo `if (m := re.search(r"\\b\\d{6}\\b", text)):` se text mein mila 6-digit PIN code string mein lautaye, warna "no pin".' }, starter: 'import re\n\ndef find_pin(text):\n    pass\n',
      test: c`import linecache
assert ":=" in "".join(linecache.getlines("main.py"))
assert find_pin("Village Rampur, PIN 221005, UP") == "221005" and find_pin("call 9876543210") == "no pin"`, solution: 'import re\n\ndef find_pin(text):\n    if (m := re.search(r"\\b\\d{6}\\b", text)):\n        return m.group()\n    return "no pin"' } },
    { exercise: { task: { en: 'Data pipeline: write `process(records)` for a list of records shaped like `{"type": "sale", "items": [{"price": p, "qty": q}, ...]}`, `{"type": "refund", "amount": a}` or anything else. Use `match` to return `(total_sales, total_refunds, skipped)` where sales add price × qty of every item.', hi: 'Data pipeline: `{"type": "sale", "items": [{"price": p, "qty": q}, ...]}`, `{"type": "refund", "amount": a}` ya kuch aur aakaar ke records ki list ke liye `process(records)` likho. `match` se `(total_sales, total_refunds, skipped)` lautao jahan sales har item ka price × qty jodte hain.' }, starter: 'def process(records):\n    pass\n',
      test: c`recs = [{"type": "sale", "items": [{"price": 100, "qty": 2}, {"price": 50, "qty": 1}]}, {"type": "refund", "amount": 30}, {"type": "sale", "items": []}, {"type": "ping"}, "bad", {"type": "refund", "amount": 20}]
assert process(recs) == (250, 50, 2)`, solution: 'def process(records):\n    sales = refunds = skipped = 0\n    for r in records:\n        match r:\n            case {"type": "sale", "items": list(items)}:\n                sales += sum(i["price"] * i["qty"] for i in items)\n            case {"type": "refund", "amount": a}:\n                refunds += a\n            case _:\n                skipped += 1\n    return sales, refunds, skipped' } },
    { exercise: { task: { en: 'Traffic light state machine: write `next_state(state, event)` with `match (state, event)`: ("red", "timer") → "green", ("green", "timer") → "yellow", ("yellow", "timer") → "red", (any state, "emergency") → "red", (any state, "power_off") → "off", ("off", "power_on") → "red", otherwise keep the same state.', hi: 'Traffic light state machine: `match (state, event)` se `next_state(state, event)` likho: ("red", "timer") → "green", ("green", "timer") → "yellow", ("yellow", "timer") → "red", (koi bhi state, "emergency") → "red", (koi bhi state, "power_off") → "off", ("off", "power_on") → "red", warna wahi state.' }, starter: 'def next_state(state, event):\n    pass\n',
      test: c`import linecache
assert "match" in "".join(linecache.getlines("main.py"))
s = "red"
seen = []
for e in ["timer", "timer", "timer", "timer", "emergency", "power_off", "timer", "power_on", "nonsense"]:
    s = next_state(s, e); seen.append(s)
assert seen == ["green", "yellow", "red", "green", "red", "off", "off", "red", "red"]`, solution: 'def next_state(state, event):\n    match (state, event):\n        case ("red", "timer"):\n            return "green"\n        case ("green", "timer"):\n            return "yellow"\n        case ("yellow", "timer"):\n            return "red"\n        case (_, "emergency"):\n            return "red"\n        case (_, "power_off"):\n            return "off"\n        case ("off", "power_on"):\n            return "red"\n        case _:\n            return state' } },
  ],
};
