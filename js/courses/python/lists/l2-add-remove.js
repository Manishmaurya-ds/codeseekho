// Python › Lists › 2. Adding and removing: append, extend, insert, remove, pop, clear. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'list-add-remove',
  title: { en: 'Adding and removing: append, extend, insert, remove, pop, clear', hi: 'Jodna aur hatana: append, extend, insert, remove, pop, clear' },
  blocks: [
    { en: `These methods change a list **in place** (the list itself changes) and most of them **return \`None\`**:

| Method | What it does | Example (starting from \`x = [1, 2, 3]\`) |
|---|---|---|
| \`x.append(v)\` | add **one** item at the end | \`x.append(4)\` → [1, 2, 3, 4] |
| \`x.extend(seq)\` | add **every** item of another sequence | \`x.extend([4, 5])\` → [1, 2, 3, 4, 5] |
| \`x.insert(i, v)\` | put v **before** position i | \`x.insert(0, 9)\` → [9, 1, 2, 3] |
| \`x.remove(v)\` | delete the **first** item equal to v (ValueError if absent) | \`x.remove(2)\` → [1, 3] |
| \`x.pop()\` | remove **and return** the last item | returns 3, x → [1, 2] |
| \`x.pop(i)\` | remove and return the item at position i | \`x.pop(0)\` returns 1 |
| \`x.clear()\` | remove everything | → [] |
| \`del x[i]\` / \`del x[a:b]\` | delete by position / slice (a statement, not a method) | \`del x[0]\` → [2, 3] |

**Where they're used:** shopping carts and to-do lists (append/remove), collecting results in a loop (append), undo history and the "stack" data structure (append + pop), queues of tasks (pop(0)), and building datasets row by row before turning them into a pandas DataFrame.`,
      hi: `Ye methods list ko **jagah par** badalte hain (list khud badalti hai) aur zyadatar **\`None\` lautate** hain:

| Method | Kya karta hai | Example (\`x = [1, 2, 3]\` se shuru) |
|---|---|---|
| \`x.append(v)\` | end mein **ek** item jodo | \`x.append(4)\` → [1, 2, 3, 4] |
| \`x.extend(seq)\` | doosri sequence ka **har** item jodo | \`x.extend([4, 5])\` → [1, 2, 3, 4, 5] |
| \`x.insert(i, v)\` | v ko position i se **pehle** rakho | \`x.insert(0, 9)\` → [9, 1, 2, 3] |
| \`x.remove(v)\` | v ke barabar **pehla** item hatao (na ho to ValueError) | \`x.remove(2)\` → [1, 3] |
| \`x.pop()\` | aakhri item hatao **aur lautao** | 3 lautata hai, x → [1, 2] |
| \`x.pop(i)\` | position i wala item hatao aur lautao | \`x.pop(0)\` 1 lautata hai |
| \`x.clear()\` | sab hatao | → [] |
| \`del x[i]\` / \`del x[a:b]\` | position / slice se hatao (statement, method nahi) | \`del x[0]\` → [2, 3] |

**Kahan use hote hain:** shopping carts aur to-do lists (append/remove), loop mein results ikattha karna (append), undo history aur "stack" data structure (append + pop), tasks ki queue (pop(0)), aur pandas DataFrame banane se pehle dataset row-by-row banana.` },

    { h: { en: 'append, extend and insert', hi: 'append, extend aur insert' } },
    { title: { en: 'Growing a list', hi: 'List badhana' },
      code: c`cart = ["milk"]
cart.append("bread")
cart.extend(["eggs", "tea"])
cart.insert(1, "butter")
print(cart)

a = [1, 2]
a.append([3, 4])
b = [1, 2]
b.extend([3, 4])
print(a, len(a))
print(b, len(b))

letters = []
letters.extend("hi")
print(letters)` },
    { how: { en: `- **Lines 2–4** append one item, extend with two, insert "butter" before position 1 → ['milk', 'butter', 'bread', 'eggs', 'tea'].
- **Lines 7–12** the key difference: \`append([3, 4])\` adds **one** item (a list inside the list) → [1, 2, [3, 4]], length 3. \`extend([3, 4])\` adds **each** item → [1, 2, 3, 4], length 4.
- **Lines 14–16** extend takes any sequence; a string adds its characters → ['h', 'i'].`,
      hi: `- **Line 2–4** ek item append, do se extend, position 1 se pehle "butter" insert → ['milk', 'butter', 'bread', 'eggs', 'tea'].
- **Line 7–12** asli farak: \`append([3, 4])\` **ek** item jodta hai (list ke andar list) → [1, 2, [3, 4]], length 3. \`extend([3, 4])\` **har** item jodta hai → [1, 2, 3, 4], length 4.
- **Line 14–16** extend koi bhi sequence leta hai; string apne characters jodti hai → ['h', 'i'].` } },
    { warn: { en: `\`cart = cart.append("x")\` is a classic bug: \`append\` changes the list and returns \`None\`, so \`cart\` becomes \`None\`. Just write \`cart.append("x")\`. The same goes for \`extend\`, \`insert\`, \`remove\`, \`sort\`, \`reverse\` and \`clear\`.`,
      hi: `\`cart = cart.append("x")\` classic bug hai: \`append\` list badalta hai aur \`None\` lautata hai, isliye \`cart\` \`None\` ban jaata hai. Bas \`cart.append("x")\` likho. \`extend\`, \`insert\`, \`remove\`, \`sort\`, \`reverse\` aur \`clear\` ke saath bhi yahi.` } },

    { h: { en: 'remove, pop, clear and del', hi: 'remove, pop, clear aur del' } },
    { en: `- Use **\`remove(value)\`** when you know **what** to delete, **\`pop(index)\`** / **\`del\`** when you know **where**.
- \`remove\` deletes only the **first** match; check with \`in\` first, or you'll get ValueError when the value isn't there.
- \`pop\` is the only one that gives the removed item back, which is exactly what a stack ("last in, first out") needs.`,
      hi: `- Jab pata ho **kya** hatana hai tab **\`remove(value)\`**, jab pata ho **kahan** tab **\`pop(index)\`** / **\`del\`**.
- \`remove\` sirf **pehla** match hatata hai; pehle \`in\` se check karo, warna value na hone par ValueError aayega.
- Sirf \`pop\` hataya hua item wapas deta hai, jo stack ("last in, first out") ko bilkul chahiye.` },
    { title: { en: 'Shrinking a list', hi: 'List chhoti karna' },
      code: c`nums = [5, 3, 8, 3, 1]
nums.remove(3)
print(nums)

last = nums.pop()
first = nums.pop(0)
print(last, first, nums)

if 99 in nums:
    nums.remove(99)
else:
    print("99 not found, nothing removed")

del nums[0]
print(nums)
nums.clear()
print(nums, len(nums))` },
    { how: { en: `- **Line 2** only the first 3 goes → [5, 8, 3, 1].
- **Lines 5–7** pop() returns 1 (the last), pop(0) returns 5 (the first) → 1 5 [8, 3].
- **Lines 9–12** check before removing to avoid ValueError.
- **Lines 14–17** del removes position 0 → [3]; clear empties the list → [] 0.`,
      hi: `- **Line 2** sirf pehla 3 gaya → [5, 8, 3, 1].
- **Line 5–7** pop() 1 lautata hai (aakhri), pop(0) 5 (pehla) → 1 5 [8, 3].
- **Line 9–12** ValueError se bachne ke liye hatane se pehle check.
- **Line 14–17** del position 0 hatata hai → [3]; clear list khaali karta hai → [] 0.` } },
    { run: false, title: { en: 'Errors: removing what is not there', hi: 'Errors: jo hai hi nahi use hatana' },
      code: c`nums = [1, 2]
nums.remove(5)    # ValueError: list.remove(x): x not in list
[].pop()          # IndexError: pop from empty list` },

    { h: { en: 'Stacks and queues', hi: 'Stacks aur queues' } },
    { en: `- A **stack** is "last in, first out" (LIFO), like a pile of plates. \`append\` pushes, \`pop()\` takes the top. Used for undo, browser back buttons, matching brackets, and recursion inside the computer.
- A **queue** is "first in, first out" (FIFO), like a ticket line. With a list: \`append\` to join, \`pop(0)\` to serve. \`pop(0)\` gets slow on huge lists (every item shifts), so real programs use \`collections.deque\` with \`popleft()\`.`,
      hi: `- **Stack** "last in, first out" (LIFO) hai, plates ke dher jaisa. \`append\` upar rakhta hai, \`pop()\` upar wala uthata hai. Undo, browser back button, brackets match karna aur computer ke andar recursion ke liye.
- **Queue** "first in, first out" (FIFO) hai, ticket ki line jaisi. List se: line mein lagne ke liye \`append\`, serve karne ke liye \`pop(0)\`. Bahut badi lists par \`pop(0)\` dheema hota hai (har item khiskta hai), isliye asli programs \`collections.deque\` aur \`popleft()\` use karte hain.` },
    { title: { en: 'Undo with a stack, a ticket queue', hi: 'Stack se undo, ticket queue' },
      code: c`history = []
for action in ["type A", "type B", "bold", "type C"]:
    history.append(action)
print("Undo:", history.pop())
print("Undo:", history.pop())
print("Left:", history)

queue = ["Asha", "Ravi"]
queue.append("Meera")
print("Serving", queue.pop(0))
print("Waiting:", queue)

from collections import deque
line = deque(["P1", "P2"])
line.append("P3")
print(line.popleft(), list(line))` },
    { how: { en: `- **Lines 1–6** the most recent actions are undone first: "type C", then "bold" → Left: ['type A', 'type B'].
- **Lines 8–11** the first person to join is served first → Serving Asha, Waiting ['Ravi', 'Meera'].
- **Lines 13–16** the same with a deque: popleft() is fast → P1 ['P2', 'P3'].`,
      hi: `- **Line 1–6** sabse naye actions pehle undo: "type C", phir "bold" → Left: ['type A', 'type B'].
- **Line 8–11** jo pehle line mein laga wo pehle serve → Serving Asha, Waiting ['Ravi', 'Meera'].
- **Line 13–16** deque ke saath wahi: popleft() tez hai → P1 ['P2', 'P3'].` } },

    { h: { en: 'Removing every match safely', hi: 'Har match surakshit tareeke se hatana' } },
    { title: { en: 'Three correct ways', hi: 'Teen sahi tareeke' },
      code: c`nums = [1, 2, 2, 3, 2, 4]

a = nums[:]
while 2 in a:
    a.remove(2)
print(a)

b = []
for x in nums:
    if x != 2:
        b.append(x)
print(b)

c = [x for x in nums if x != 2]
print(c, nums)` },
    { how: { en: `- **Lines 3–6** keep removing while a 2 is left (fine for small lists; each \`in\` and \`remove\` scans the list).
- **Lines 8–12** build a **new** list of the items you want to keep: clear and fast.
- **Line 14** the same as a list comprehension. All give [1, 3, 4]; the original \`nums\` is unchanged. Avoid removing from a list while a \`for\` loop walks over it.`,
      hi: `- **Line 3–6** jab tak 2 bacha hai hatate raho (chhoti lists ke liye theek; har \`in\` aur \`remove\` list scan karta hai).
- **Line 8–12** jo items rakhne hain unki **nayi** list banao: saaf aur tez.
- **Line 14** wahi list comprehension se. Sab [1, 3, 4] dete hain; original \`nums\` nahi badla. Jis list par \`for\` loop chal raha ho usse hatane se bacho.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [1, 2]\nx.append([3])\nprint(x)', answer: '[1, 2, [3]]', out: true, why: { en: 'append adds one item, here a list.', hi: 'append ek item jodta hai, yahan list.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [1, 2]\nx.extend([3, 4])\nprint(x)', answer: '[1, 2, 3, 4]', out: true, why: { en: 'extend adds each item.', hi: 'extend har item jodta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = ["a", "c"]\nx.insert(1, "b")\nprint(x)', answer: "['a', 'b', 'c']", out: true, why: { en: 'Inserted before position 1.', hi: 'Position 1 se pehle.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [3, 1, 3]\nx.remove(3)\nprint(x)', answer: '[1, 3]', out: true, why: { en: 'Only the first 3 is removed.', hi: 'Sirf pehla 3 hata.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [10, 20, 30]\nv = x.pop(1)\nprint(v, x)', answer: '20 [10, 30]', out: true, why: { en: 'pop returns the removed item.', hi: 'pop hataya item lautata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = [1]\nx = x.append(2)\nprint(x)', answer: 'None', out: true, why: { en: 'append returns None.', hi: 'append None lautata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = []\ns.append(1)\ns.append(2)\ns.append(3)\nprint(s.pop(), s.pop())', answer: '3 2', out: true, why: { en: 'A stack gives back the most recent items first.', hi: 'Stack sabse naye items pehle lautata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = list("abc")\nx.extend("de")\nprint(len(x))', answer: '5', out: true, why: { en: 'extend with a string adds its characters.', hi: 'String se extend uske characters jodta hai.' } },
      { q: { en: 'What happens?', hi: 'Kya hoga?' }, code: 'x = [1, 2]\nx.remove(9)', options: [{ en: 'nothing', hi: 'kuch nahi' }, { en: 'ValueError', hi: 'ValueError' }, { en: 'IndexError', hi: 'IndexError' }], answer: 1, why: { en: 'remove raises ValueError if the value is missing.', hi: 'Value na ho to remove ValueError deta hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Add `"tea"` to the end of `cart` and print the list.', hi: '`cart` ke end mein `"tea"` jodo aur list print karo.' }, starter: 'cart = ["milk", "bread"]\n',
      test: c`for v in [["milk", "bread"], []]:
    assert rerun(cart=v) == str(v + ["tea"])`, solution: 'cart = ["milk", "bread"]\ncart.append("tea")\nprint(cart)' } },
    { exercise: { task: { en: 'Add all items of `more` to `cart` with **one** method call, then print `cart`.', hi: '**Ek** method call se `more` ke saare items `cart` mein jodo, phir `cart` print karo.' }, starter: 'cart = ["milk"]\nmore = ["eggs", "rice", "dal"]\n',
      test: c`import linecache
assert "extend" in "".join(linecache.getlines("main.py")), "Use extend"
for a, b in [(["milk"], ["eggs", "rice", "dal"]), ([], ["x"])]:
    assert rerun(cart=a, more=b) == str(a + b)`, solution: 'cart = ["milk"]\nmore = ["eggs", "rice", "dal"]\ncart.extend(more)\nprint(cart)' } },
    { exercise: { task: { en: 'Insert `"VIP"` at the front of the queue `line` and print it.', hi: 'Queue `line` ke sabse aage `"VIP"` insert karo aur print karo.' }, starter: 'line = ["Asha", "Ravi"]\n',
      test: c`for v in [["Asha", "Ravi"], []]:
    assert rerun(line=v) == str(["VIP"] + v)`, solution: 'line = ["Asha", "Ravi"]\nline.insert(0, "VIP")\nprint(line)' } },
    { exercise: { task: { en: 'Insert `value` into the sorted list `nums` at the right place so it stays sorted (find the first position whose item is bigger; if none, add at the end). Print the list.', hi: '`value` ko sorted list `nums` mein sahi jagah insert karo taaki wo sorted rahe (pehli position dhoondho jiska item bada ho; na ho to end mein). List print karo.' }, starter: 'nums = [1, 3, 5, 7]\nvalue = 4\n',
      test: c`for n, v in [([1, 3, 5, 7], 4), ([1, 3], 0), ([1, 3], 9), ([], 5), ([2, 2], 2)]:
    assert rerun(nums=n, value=v) == str(sorted(n + [v]))`, solution: 'nums = [1, 3, 5, 7]\nvalue = 4\npos = len(nums)\nfor i in range(len(nums)):\n    if nums[i] > value:\n        pos = i\n        break\nnums.insert(pos, value)\nprint(nums)' } },
    { exercise: { task: { en: 'Remove `"bread"` from `cart` if it is there (no error if it isn\'t), then print the list.', hi: 'Agar `cart` mein `"bread"` hai to hatao (na ho to error nahi), phir list print karo.' }, starter: 'cart = ["milk", "bread", "eggs"]\n',
      test: c`for v in [["milk", "bread", "eggs"], ["milk"], ["bread", "bread"]]:
    w = v[:]
    if "bread" in w:
        w.remove("bread")
    assert rerun(cart=v) == str(w)`, solution: 'cart = ["milk", "bread", "eggs"]\nif "bread" in cart:\n    cart.remove("bread")\nprint(cart)' } },
    { exercise: { task: { en: 'Remove **every** `0` from `nums` using `while ... in ...` and `remove`, then print the list.', hi: '`while ... in ...` aur `remove` se `nums` se **har** `0` hatao, phir list print karo.' }, starter: 'nums = [0, 1, 0, 2, 0, 3]\n',
      test: c`for v in [[0, 1, 0, 2, 0, 3], [1, 2], [0, 0]]:
    assert rerun(nums=v) == str([x for x in v if x != 0])`, solution: 'nums = [0, 1, 0, 2, 0, 3]\nwhile 0 in nums:\n    nums.remove(0)\nprint(nums)' } },
    { exercise: { task: { en: 'Build a list of the squares of 1 to `n` with `append` in a loop and print it.', hi: 'Loop mein `append` se 1 se `n` tak ke squares ki list banao aur print karo.' }, starter: 'n = 5\n',
      test: c`for v in [5, 1, 0]:
    assert rerun(n=v) == str([i * i for i in range(1, v + 1)])`, solution: 'n = 5\nsquares = []\nfor i in range(1, n + 1):\n    squares.append(i * i)\nprint(squares)' } },
    { exercise: { task: { en: 'Split `nums` into two new lists, `evens` and `odds`, using `append`, then print both.', hi: '`append` se `nums` ko do nayi lists `evens` aur `odds` mein baanto, phir dono print karo.' }, starter: 'nums = [3, 8, 5, 12, 7, 6]\n',
      test: c`for v in [[3, 8, 5, 12, 7, 6], [2], []]:
    assert rerun(nums=v) == f"{[x for x in v if x % 2 == 0]}\n{[x for x in v if x % 2]}"`, solution: 'nums = [3, 8, 5, 12, 7, 6]\nevens = []\nodds = []\nfor n in nums:\n    if n % 2 == 0:\n        evens.append(n)\n    else:\n        odds.append(n)\nprint(evens)\nprint(odds)' } },
    { exercise: { task: { en: 'Remove and print the last item of `stack`, then print what is left.', hi: '`stack` ka aakhri item hata kar print karo, phir jo bacha wo print karo.' }, starter: 'stack = ["a", "b", "c"]\n',
      test: c`for v in [["a", "b", "c"], ["x"]]:
    assert rerun(stack=v) == f"{v[-1]}\n{v[:-1]}"`, solution: 'stack = ["a", "b", "c"]\nprint(stack.pop())\nprint(stack)' } },
    { exercise: { task: { en: 'Serve the queue: repeatedly `pop(0)` from `queue` and print `Serving NAME` until the queue is empty.', hi: 'Queue serve karo: `queue` se baar-baar `pop(0)` karo aur khaali hone tak `Serving NAME` print karo.' }, starter: 'queue = ["Asha", "Ravi", "Meera"]\n',
      test: c`for v in [["Asha", "Ravi", "Meera"], ["X"], []]:
    assert rerun(queue=v) == "\n".join(f"Serving {n}" for n in v)`, solution: 'queue = ["Asha", "Ravi", "Meera"]\nwhile queue:\n    print("Serving", queue.pop(0))' } },
    { exercise: { task: { en: 'Valid brackets with a stack ([LeetCode 20](https://leetcode.com/problems/valid-parentheses/)): print `True` if every bracket in `s` (only `()[]{}`) is closed in the right order.', hi: 'Stack se valid brackets ([LeetCode 20](https://leetcode.com/problems/valid-parentheses/)): agar `s` (sirf `()[]{}`) ka har bracket sahi kram mein band hota hai to `True` print karo.' }, starter: 's = "([]{})"\n',
      test: c`def ok(s):
    st = []
    pairs = {")": "(", "]": "[", "}": "{"}
    for ch in s:
        if ch in "([{":
            st.append(ch)
        elif not st or st.pop() != pairs[ch]:
            return False
    return not st
for v in ["([]{})", "(]", "([)]", "{[]}", "((", ")", ""]:
    assert rerun(s=v) == str(ok(v)), f"For {v!r}"`, solution: 's = "([]{})"\nstack = []\nvalid = True\nfor ch in s:\n    if ch in "([{":\n        stack.append(ch)\n    else:\n        if not stack:\n            valid = False\n            break\n        top = stack.pop()\n        if (top, ch) not in [("(", ")"), ("[", "]"), ("{", "}")]:\n            valid = False\n            break\nprint(valid and not stack)' } },
    { exercise: { task: { en: 'Simulate an editor: for each command in `commands`, `"type X"` appends X to `text` (a list of words) and `"undo"` removes the last word (if any). Print the final words joined with spaces.', hi: 'Editor simulate karo: `commands` ke har command mein `"type X"` X ko `text` (shabdon ki list) mein jodta hai aur `"undo"` aakhri shabd hatata hai (agar ho). Aakhir mein shabd spaces se jod kar print karo.' }, starter: 'commands = ["type hello", "type wrold", "undo", "type world", "type !"]\n',
      test: c`for cmds in [["type hello", "type wrold", "undo", "type world", "type !"], ["undo", "type a"], ["type x", "undo", "undo"]]:
    t = []
    for cmd in cmds:
        if cmd == "undo":
            if t:
                t.pop()
        else:
            t.append(cmd[5:])
    assert rerun(commands=cmds) == " ".join(t)`, solution: 'commands = ["type hello", "type wrold", "undo", "type world", "type !"]\ntext = []\nfor cmd in commands:\n    if cmd == "undo":\n        if text:\n            text.pop()\n    else:\n        text.append(cmd[5:])\nprint(" ".join(text))' } },
    { exercise: { task: { en: '[LeetCode 1929](https://leetcode.com/problems/concatenation-of-array/) Concatenation of Array: print a list that is `nums` followed by `nums` again, built with `extend` on a copy.', hi: '[LeetCode 1929](https://leetcode.com/problems/concatenation-of-array/) Concatenation of Array: aisi list print karo jo `nums` ke baad phir `nums` ho, copy par `extend` se bani.' }, starter: 'nums = [1, 2, 1]\n',
      test: c`for v in [[1, 2, 1], [1, 3, 2, 1], [5]]:
    assert rerun(nums=v) == str(v + v)`, solution: 'nums = [1, 2, 1]\nans = nums.copy()\nans.extend(nums)\nprint(ans)' } },
    { exercise: { task: { en: 'Remove the items at positions 1 to 3 (inclusive) of `nums` with **one** `del` statement and print the list.', hi: '**Ek** `del` statement se `nums` ki position 1 se 3 (3 samet) ke items hatao aur list print karo.' }, starter: 'nums = [10, 20, 30, 40, 50, 60]\n',
      test: c`import linecache
assert "".join(linecache.getlines("main.py")).count("del") == 1, "Use one del with a slice"
for v in [[10, 20, 30, 40, 50, 60], [1, 2, 3, 4]]:
    assert rerun(nums=v) == str(v[:1] + v[4:])`, solution: 'nums = [10, 20, 30, 40, 50, 60]\ndel nums[1:4]\nprint(nums)' } },
    { exercise: { task: { en: 'Read words with `input()` until the user types `end`, adding each to a list. Then print the list and how many words were entered.', hi: '`input()` se shabd tab tak padho jab tak user `end` type na kare, har ek list mein jodte hue. Phir list aur kitne shabd aaye print karo.' }, starter: '', stdin: 'apple\nmango\nkiwi\nend',
      test: c`for ws in [["apple", "mango", "kiwi"], [], ["x"]]:
    assert rerun(_input=ws + ["end"]) == f"{ws}\n{len(ws)}"`, solution: 'words = []\nwhile True:\n    w = input()\n    if w == "end":\n        break\n    words.append(w)\nprint(words)\nprint(len(words))' } },
    { exercise: { task: { en: 'Move every `0` in `nums` to the end while keeping the order of the other numbers ([LeetCode 283](https://leetcode.com/problems/move-zeroes/) idea): build the result with `append`, count the zeros, then `extend` with that many zeros.', hi: '`nums` ke har `0` ko end mein le jao, baaki numbers ka kram rakhte hue ([LeetCode 283](https://leetcode.com/problems/move-zeroes/) idea): `append` se result banao, zeros gino, phir utne zeros se `extend` karo.' }, starter: 'nums = [0, 1, 0, 3, 12]\n',
      test: c`for v in [[0, 1, 0, 3, 12], [0], [1, 2], [0, 0, 1]]:
    assert rerun(nums=v) == str([x for x in v if x] + [0] * v.count(0))`, solution: 'nums = [0, 1, 0, 3, 12]\nresult = []\nzeros = 0\nfor n in nums:\n    if n == 0:\n        zeros += 1\n    else:\n        result.append(n)\nresult.extend([0] * zeros)\nprint(result)' } },
  ],
};
