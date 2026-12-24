// DSA › Trees › 7. Expression trees, floor plans, game trees, decision trees. Original lesson for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
// random full trees as nested tuples (op, left, right), and their level order
const FULL = (ops, leaves, depth = 3) => `(lambda g: g(g, ${depth}))(lambda g, d: (R.choice(${ops}), g(g, d - 1), g(g, d - 1)) if d and R.random() < 0.7 else ${leaves})`;
const LEVEL = (t) => `(lambda f, t: f(f, [t]))(lambda f, row: [None if n is None else n[0] if isinstance(n, tuple) else n for n in row] + (f(f, [k for n in row if n is not None for k in (n[1:] if isinstance(n, tuple) else (None, None))]) if any(isinstance(n, tuple) for n in row) else []), ${t})`;
const NUM = 'str(R.randint(0, 12))';
const TOKENS = (t) => `(lambda f, t: f(f, t))(lambda f, t: ["("] + f(f, t[1]) + [t[0]] + f(f, t[2]) + [")"] if isinstance(t, tuple) else [t], ${t})`;
const BOARD = '(lambda order, k: "".join("X" if i in order[:k:2] else "O" if i in order[1:k:2] else "." for i in range(9)))(R.sample(range(9), 9), R.randint(0, 9))';

export default lesson('expression-trees', 'Expression, game and decision trees', 'Expression, game aur decision trees',
  p(`How does Python calculate \`(3 + 4) * 2\`? It doesn't read from left to right. First it builds a tree: \`*\` at the top, below it on the left \`+\` with 3 and 4, on the right the 2. Then it calculates **from the leaves to the root**, which is a postorder traversal. Such a tree is an **expression tree**:

- **leaves** hold numbers or variables,
- **inner nodes** hold operators,
- brackets and priorities are not needed any more: they are contained in the **shape**.

The same picture appears everywhere: compilers, spreadsheets, SQL query planners, and the computation graphs of PyTorch and TensorFlow, which don't only calculate values but also derivatives on the way back ("backpropagation").

This lesson uses trees as **models**: for formulas, for floor plans, for games and for machine learning.`,
    `Python \`(3 + 4) * 2\` kaise nikaalta hai? Wo left se right nahi padhta. Pehle tree banata hai: upar \`*\`, uske neeche left mein \`+\` (3 aur 4 ke saath), right mein 2. Phir **leaves se root tak** hisaab karta hai, yaani postorder traversal. Aisa tree **expression tree** kehlata hai:

- **leaves** mein numbers ya variables,
- **andar ke nodes** mein operators,
- brackets aur priorities ki zaroorat nahi rehti: wo **shape** mein hi hain.

Yahi tasveer har jagah hai: compilers, spreadsheets, SQL query planners, aur PyTorch/TensorFlow ke computation graphs, jo values ke saath wapsi mein derivatives bhi nikaalte hain ("backpropagation").

Is lesson mein trees **model** hain: formulas ke, floor plans ke, games ke aur machine learning ke.`),

  h('From text to tree', 'Text se tree'),
  p(`Three steps:

1. **Tokenize**: cut \`"(27 + 8)"\` into \`["(", "27", "+", "8", ")"]\`. Spaces disappear, digits that belong together stay together.
2. **Parse**: build the tree from the tokens.
3. **Evaluate**, print, simplify, differentiate…: any traversal you like.

For fully bracketed expressions there's a beautifully simple parser: \`"("\` means: a left expression, an operator, a right expression and \`")"\` follow. Anything else is a leaf. For normal formulas such as \`2+3*4\`, write one function per priority level: a **sum** consists of products, a **product** consists of factors, a **factor** is a number or a sum in brackets.`,
    `Teen kadam:

1. **Tokenize**: \`"(27 + 8)"\` ko \`["(", "27", "+", "8", ")"]\` mein kaato. Spaces gayab, saath wale digits saath rehte hain.
2. **Parse**: tokens se tree banao.
3. **Evaluate**, print, simplify, differentiate…: jo traversal chaho.

Poore bracket wale expressions ke liye bahut simple parser hai: \`"("\` matlab: ab left expression, operator, right expression aur \`")"\` aayenge. Baaki sab leaf. Aam formulas jaise \`2+3*4\` ke liye har priority level ki ek function: **sum** products se banta hai, **product** factors se, **factor** number hai ya bracket mein sum.`),
  ex('Parse and evaluate with priorities', 'Priorities ke saath parse aur evaluate', c`import re

def parse(text):
    tokens = re.findall(r"\d+|[-+*/()]", text) + ["end"]
    pos = 0

    def take():
        nonlocal pos
        pos += 1
        return tokens[pos - 1]

    def total():                                  # sum: product (+|- product)*
        left = product()
        while tokens[pos] in "+-":
            left = (take(), left, product())
        return left

    def product():                                # product: factor (*|/ factor)*
        left = factor()
        while tokens[pos] in "*/":
            left = (take(), left, factor())
        return left

    def factor():
        t = take()
        if t == "(":
            inside = total()
            take()                                # the closing bracket
            return inside
        return int(t)

    return total()

def value(t):
    if isinstance(t, int):
        return t
    op, a, b = t[0], value(t[1]), value(t[2])     # children first: postorder
    return a + b if op == "+" else a - b if op == "-" else a * b if op == "*" else a / b

for text in ["2+3*4", "(2+3)*4", "10-4-3", "2*(7-(1+2))"]:
    tree = parse(text)
    print(text, "->", tree, "=", value(tree))`,
    `- A tree is a tuple \`(operator, left, right)\` here, or just a number. Small programs don't always need a class.
- \`10-4-3\` becomes \`("-", ("-", 10, 4), 3)\`: the loop puts the old result to the left. That's what "left-associative" means.
- Priorities come from the order of the functions: \`total\` calls \`product\`, so products are finished before a sum sees them.`,
    `- Yahan tree ek tuple \`(operator, left, right)\` hai, ya bas number. Chhote programs ko hamesha class nahi chahiye.
- \`10-4-3\` ban-ta hai \`("-", ("-", 10, 4), 3)\`: loop purane result ko left mein rakhta hai. "Left-associative" ka yahi matlab.
- Priorities functions ke kram se aati hain: \`total\`, \`product\` ko bulata hai, isliye sum se pehle products poore ho jaate hain.`),

  h('Game trees', 'Game trees'),
  p(`Noughts and crosses, chess, Go: the **root** is the present position, the **children** are the positions after one legal move, the **leaves** are finished games. Give every leaf a value from X's point of view: +1 X wins, 0 draw, −1 O wins.

Both players play well. So on X's turn the value of a node is the **maximum** of its children, on O's turn the **minimum**. That's the **minimax** rule: one postorder traversal. Two improvements make it fast:

- **Memoization**: many move orders lead to the same board (${'`functools.lru_cache`'}).
- **Alpha-beta pruning**: "I already have a move worth 0. Here the opponent can force −1, so I needn't look at the rest of this branch."

Classical chess programs work this way. AlphaGo replaced the exact values by estimates from a neural network.`,
    `Zero-kaata, shatranj, Go: **root** abhi ki position, **children** ek legal chaal ke baad ki positions, **leaves** khatam games. Har leaf ko X ke nazariye se value do: +1 X jeeta, 0 draw, −1 O jeeta.

Dono players accha khelte hain. Isliye X ki baari par node ki value children ka **maximum**, O ki baari par **minimum**. Yahi **minimax** rule hai: ek postorder traversal. Do sudhaar ise tez banate hain:

- **Memoization**: kai chaal-kram ek hi board tak pahunchte hain (${'`functools.lru_cache`'}).
- **Alpha-beta pruning**: "Mere paas pehle se 0 wali chaal hai. Yahan opponent −1 kara sakta hai, to is branch ka baaki dekhna hi nahi."

Classical chess programs aise hi chalte hain. AlphaGo ne exact values ki jagah neural network ke andaaze lagaye.`),
  ex('A perfect noughts-and-crosses player', 'Zero-kaata ka perfect player', c`from functools import lru_cache

LINES = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]

def winner(b):
    for i, j, k in LINES:
        if b[i] != "." and b[i] == b[j] == b[k]:
            return b[i]
    return None

@lru_cache(None)
def value(b, player):
    """Result under perfect play: 1 X wins, 0 draw, -1 O wins."""
    w = winner(b)
    if w:
        return 1 if w == "X" else -1
    if "." not in b:
        return 0
    other = "O" if player == "X" else "X"
    results = [value(b[:i] + player + b[i + 1:], other) for i in range(9) if b[i] == "."]
    return max(results) if player == "X" else min(results)

print("empty board:", value("." * 9, "X"))
print("X in a corner, O on an edge:", value("XO.......", "X"))
print("positions examined:", value.cache_info().currsize)`,
    `- The board is a string of 9 characters: strings can be dictionary keys, which the cache needs.
- With perfect play the game is a draw. But if O answers a corner with a bad edge move, X can force a win.
- Without the cache the program would go through 255,168 complete games; with it only a few thousand different positions.`,
    `- Board 9 characters ki string hai: strings dictionary keys ban sakti hain, cache ko yahi chahiye.
- Perfect khel mein game draw hota hai. Par O agar corner ka jawab galat edge chaal se de, to X jeet pakki kar sakta hai.
- Cache ke bina program 2,55,168 poore games se guzarta; cache ke saath sirf kuch hazaar alag positions.`),
  tip(`A **decision tree** in machine learning is the same object: every inner node asks a question about the data ("age < 30?"), every leaf holds the answer. \`predict\` is just a walk from the root to a leaf. You'll write one below.`,
    `Machine learning ka **decision tree** wahi cheez hai: har andar ka node data ke baare mein sawaal poochhta hai ("age < 30?"), har leaf mein jawab hai. \`predict\` bas root se leaf tak chalna hai. Neeche khud likhoge.`),
  warn(`Never use \`eval()\` on text from a user: it executes **any** Python code, also code that deletes files. A small parser like the one above accepts only formulas.`,
    `User ke text par kabhi \`eval()\` mat chalao: wo **koi bhi** Python code chalata hai, files mitaane wala bhi. Upar jaisa chhota parser sirf formulas maanta hai.`),

  quiz(
    mcq('In the tree for `(((3 + 2) * (6 - 2)) / ((9 + 3) - 2))`: which operator is at the root?', '`(((3 + 2) * (6 - 2)) / ((9 + 3) - 2))` ke tree mein root par kaunsa operator hai?', ['/', '*', '-', '+'], 0, 'The root is what is calculated last.', 'Root wahi hai jo sabse aakhir mein nikaala jaata hai.'),
    mcq('Leaves 1, 5, 6, 7, three operators from + − × /, value 21. Which works?', 'Leaves 1, 5, 6, 7, teen operators + − × / mein se, value 21. Kaunsa sahi?', ['6 / (1 − 5 / 7)', '(7 − 5 + 1) × 6', '7 × (6 − 5 + 1)', '(5 − 1) × 6 − 7'], 0, '1 − 5/7 = 2/7 and 6 / (2/7) = 21. The others give 18, 14 and 17.', '1 − 5/7 = 2/7 aur 6 / (2/7) = 21. Baaki 18, 14 aur 17 dete hain.'),
    mcq('Postfix `8 2 5 * + 1 3 2 * + 4 - /`. Value?', 'Postfix `8 2 5 * + 1 3 2 * + 4 - /`. Value?', ['6', '18', '3', '2'], 0, '(8 + 10) / (1 + 6 − 4) = 18 / 3.', '(8 + 10) / (1 + 6 − 4) = 18 / 3.'),
    mcq('A formula with k binary operators: how many leaves has its tree?', 'k binary operators wala formula: tree mein kitni leaves?', ['k + 1', 'k', '2k', 'k − 1'], 0, 'A full binary tree: leaves = inner nodes + 1.', 'Full binary tree: leaves = andar ke nodes + 1.'),
    mcq('Which traversal evaluates the tree? Which one prints the usual form with brackets?', 'Kaunsa traversal tree ko evaluate karta hai? Kaunsa brackets ke saath aam roop print karta hai?', ['postorder; inorder', 'preorder; postorder', 'inorder; preorder', 'level order; inorder'], 0, 'Values come from the children. The operator is written between its two sides.', 'Values children se aati hain. Operator dono sides ke beech likha jaata hai.'),
    mcq('It is O\'s turn (minimum). The three possible moves have the values 1, 0 and 1. The value of this node?', 'O ki baari (minimum). Teen chaalon ki values 1, 0, 1. Is node ki value?', ['0', '1', '-1', '2'], 0, 'O chooses the smallest.', 'O sabse chhota chunta hai.'),
    mcq('Slicing plan: box A is 3 wide and 2 high, box B 2 wide and 5 high; they stand side by side. Smallest frame?', 'Plan: box A 3 chauda 2 ooncha, box B 2 chauda 5 ooncha; dono aas-paas khade. Sabse chhota frame?', ['5 wide, 5 high', '5 wide, 7 high', '3 wide, 7 high', '3 wide, 5 high'], 0, 'Widths add up, the height is the maximum.', 'Widths judti hain, height maximum hai.'),
  ),

  h('Practice: text and trees', 'Practice: text aur trees'),
  fn({ en: 'Cut a formula into tokens: numbers with several digits (perhaps with a decimal point), names like `rate2`, and the single characters `+ - * / ( )`. Ignore spaces.', hi: 'Formula ko tokens mein kaato: kai digits ke numbers (shayad decimal point ke saath), `rate2` jaise naam, aur akele characters `+ - * / ( )`. Spaces chhodo.', sig: 'tokenize_formula(raw)', one: true,
    sol: c`def tokenize_formula(raw):
    tokens, i = [], 0
    while i < len(raw):
        ch = raw[i]
        if ch.isspace():
            i += 1
        elif ch in "+-*/()":
            tokens.append(ch)
            i += 1
        else:
            j = i
            while j < len(raw) and (raw[j].isalnum() or raw[j] in "._"):
                j += 1                      # the token goes on
            tokens.append(raw[i:j])
            i = j
    return tokens`, ref: c`import re
def tokenize_formula(raw):
    return re.findall(r"[\w.]+|[-+*/()]", raw)`, gen: '"".join(R.choice(["12", "3.5", "x", "rate2"]) + R.choice(["", " "]) + R.choice(["+", "-", "*", "/", "(", ")"]) + R.choice(["", "  "]) for _ in range(R.randint(0, 6)))', ex: ['tokenize_formula("(27 + 8)") == ["(", "27", "+", "8", ")"]', 'tokenize_formula(" 2*(rate2-0.5)") == ["2", "*", "(", "rate2", "-", "0.5", ")"]'] }),
  fn({ en: 'The tokens form a **fully bracketed** expression: a single leaf, or `(` left operator right `)`. Build the tree with `TreeNode` (all values are strings) by **recursion**.', hi: 'Tokens **poore bracket wala** expression hain: ek leaf, ya `(` left operator right `)`. **Recursion** se `TreeNode` ka tree banao (saari values strings).', sig: 'build_expression(tokens)', one: true, out: 'T',
    sol: c`def build_expression(tokens):
    stream = iter(tokens)

    def read():
        t = next(stream)
        if t != "(":
            return TreeNode(t)                 # a leaf
        left = read()
        node = TreeNode(next(stream), left)    # the operator
        node.right = read()
        next(stream)                           # the closing bracket
        return node

    return read()`, ref: c`def build_expression(tokens):
    stack = []
    for t in tokens:
        if t == ")":
            right, op, left = stack.pop(), stack.pop(), stack.pop()
            op.left, op.right = left, right
            stack.append(op)
        elif t != "(":
            stack.append(TreeNode(t))
    return stack.pop()`, gen: TOKENS(FULL('"+-*/"', NUM)), ex: ['build_expression(["(", "3", "+", "x", ")"]) == ["+", "3", "x"]', 'build_expression(["7"]) == ["7"]'] }),
  fn({ en: 'Evaluate **every** subtree of a fully bracketed expression (tokens; whole numbers; operators `+ - *`) and return the values in postorder. The last one is the value of the whole expression.', hi: 'Poore bracket wale expression (tokens; whole numbers; operators `+ - *`) ke **har** subtree ki value nikaalo aur postorder mein return karo. Aakhri poore expression ki value hai.', sig: 'subtree_values(tokens)', one: true,
    sol: c`def subtree_values(tokens):
    out, stack = [], []
    for t in tokens:
        if t == "(":
            continue
        if t == ")":
            b, op, a = stack.pop(), stack.pop(), stack.pop()
            v = a + b if op == "+" else a - b if op == "-" else a * b
            stack.append(v)
            out.append(v)                 # an inner node is finished
        elif t in "+-*":
            stack.append(t)
        else:
            stack.append(int(t))
            out.append(int(t))            # a leaf
    return out`, gen: TOKENS(FULL('"+-*"', NUM)), ex: ['subtree_values(["(", "(", "3", "+", "4", ")", "*", "2", ")"]) == [3, 4, 7, 2, 14]'] }),
  fn({ en: 'The leaves of the tree are number texts or variable names. Evaluate it with the values in the dictionary `env`; a name that is not in `env` raises `KeyError`. `/` is true division.', hi: 'Tree ki leaves number text ya variable names hain. Dictionary `env` ki values se evaluate karo; `env` mein na ho to `KeyError`. `/` true division hai.', sig: 'evaluate_with(root, env)', io: 'T',
    sol: c`def evaluate_with(root, env):
    if root.left is None:                         # a leaf
        return int(root.val) if root.val.isdigit() else env[root.val]
    a, b = evaluate_with(root.left, env), evaluate_with(root.right, env)
    if root.val == "+":
        return a + b
    if root.val == "-":
        return a - b
    return a * b if root.val == "*" else a / b`, gen: `(${LEVEL(FULL('"+-*/"', 'R.choice(["x", "y", str(R.randint(1, 9)), "z" if R.random() < 0.15 else "x"])', 2))}, {"x": R.randint(-3, 5), "y": R.randint(1, 5)})`, n: 40, ex: ['evaluate_with(["+", "*", "z", "x", "y"], {"x": 3, "y": 4, "z": 5}) == 17'] }),
  fn({ en: 'Write the tree in the usual form with brackets around **every** operation, without spaces.', hi: 'Tree ko aam roop mein likho, **har** operation ke ird-gird brackets, bina spaces.', sig: 'to_infix_full(root)', one: true, io: 'T',
    sol: c`def to_infix_full(root):
    if root.left is None:
        return root.val
    return "(" + to_infix_full(root.left) + root.val + to_infix_full(root.right) + ")"`, gen: LEVEL(FULL('"+-*/"', NUM)), ex: ['to_infix_full(["*", "+", "2", "3", "4"]) == "((3+4)*2)"', 'to_infix_full(["5"]) == "5"'] }),
  fn({ en: 'Return `(prefix, postfix)` of the tree, tokens separated by one space.', hi: 'Tree ka `(prefix, postfix)` return karo, tokens ek space se alag.', sig: 'prefix_postfix(root)', one: true, io: 'T',
    sol: c`def prefix_postfix(root):
    if root is None:
        return "", ""
    (a, x), (b, y) = prefix_postfix(root.left), prefix_postfix(root.right)
    return " ".join(filter(None, (root.val, a, b))), " ".join(filter(None, (x, y, root.val)))`, gen: LEVEL(FULL('"+-*/"', NUM)), ex: ['prefix_postfix(["*", "+", "2", "3", "4"]) == ("* + 3 4 2", "3 4 + 2 *")'] }),
  fn({ en: 'The text contains one-digit numbers, `+ - * /` and brackets, with the usual priorities (left-associative). Build the tree.', hi: 'Text mein ek digit ke numbers, `+ - * /` aur brackets hain, aam priorities (left-associative). Tree banao.', sig: 'exp_tree(s)', one: true, out: 'T',
    sol: c`def exp_tree(s):
    pos = 0

    def chain(ops, part):
        """part (op part)* : grows to the left"""
        nonlocal pos
        node = part()
        while pos < len(s) and s[pos] in ops:
            op = s[pos]
            pos += 1
            node = TreeNode(op, node, part())
        return node

    def factor():
        nonlocal pos
        ch = s[pos]
        pos += 1
        if ch != "(":
            return TreeNode(ch)
        node = total()
        pos += 1                               # ")"
        return node

    def product():
        return chain("*/", factor)

    def total():
        return chain("+-", product)

    return total()`, ref: c`def exp_tree(s):
    prio = {"+": 1, "-": 1, "*": 2, "/": 2}
    vals, ops = [], []
    def join():
        op = ops.pop()
        b, a = vals.pop(), vals.pop()
        vals.append(TreeNode(op, a, b))
    for ch in s:
        if ch.isdigit():
            vals.append(TreeNode(ch))
        elif ch == "(":
            ops.append(ch)
        elif ch == ")":
            while ops[-1] != "(":
                join()
            ops.pop()
        else:
            while ops and ops[-1] != "(" and prio[ops[-1]] >= prio[ch]:
                join()
            ops.append(ch)
    while ops:
        join()
    return vals[0]`, gen: '(lambda g: g(g, 3))(lambda g, d: "".join(x for i in range(R.randint(1, 4)) for x in ([R.choice("+-*/")] if i else []) + ["(" + g(g, d - 1) + ")" if d and R.random() < 0.3 else str(R.randint(0, 9))]))', ex: ['exp_tree(\'(2+5*3)\') == [\'+\', \'2\', \'*\', None, None, \'5\', \'3\']', 'exp_tree(\'(4+(1))\') == [\'+\', \'4\', \'1\']'] }),
  fn({ en: 'Write the tree in the usual form with **as few brackets as possible** (left-associative, so `8-(3-2)` needs them, `(8-3)-2` doesn\'t). An operand needs brackets if its operator has lower priority; on the **right** side of `-` and `/` also if it has the same priority. On the right side of `+` or `*` an operand of the same priority goes without brackets only if the parent is `+`, or the parent is `*` and the operand is `*`.', hi: 'Tree ko aam roop mein **kam se kam brackets** ke saath likho (left-associative, yaani `8-(3-2)` ko chahiye, `(8-3)-2` ko nahi). Operand ko brackets tab chahiye jab uske operator ki priority kam ho; `-` aur `/` ke **right** mein same priority par bhi. `+` ya `*` ke right mein same priority ka operand bina brackets tabhi jaata hai jab parent `+` ho, ya parent `*` aur operand `*` ho.', sig: 'fewest_brackets(root)', one: true, io: 'T',
    sol: c`def fewest_brackets(root):
    prio = {"+": 1, "-": 1, "*": 2, "/": 2}

    def write(t):
        if t.left is None:
            return t.val
        left, right = write(t.left), write(t.right)
        mine, a, b = prio[t.val], prio.get(t.left.val, 9), prio.get(t.right.val, 9)
        if a < mine:
            left = "(" + left + ")"
        same_is_fine = t.val == "+" or (t.val == "*" and t.right.val == "*")
        if b < mine or (b == mine and not same_is_fine):
            right = "(" + right + ")"
        return left + t.val + right

    return write(root)`, gen: LEVEL(FULL('"+-*/"', 'str(R.randint(1, 9))')), n: 40, ex: ['fewest_brackets(["-", "8", "-", None, None, "3", "2"]) == "8-(3-2)"', 'fewest_brackets(["-", "-", "2", "8", "3"]) == "8-3-2"', 'fewest_brackets(["*", "+", "4", "1", "2"]) == "(1+2)*4"'] }),
  fn({ en: '**Object-oriented.** Write the classes `Number(value)` and `Operation(op, left, right)`, both with a method `evaluate()`; no `if` that asks "am I a leaf?". Then `build_tree(postfix)` makes the tree from postfix tokens (`+ - * /`, `/` as whole-number division `//`).', hi: '**Object-oriented.** Classes `Number(value)` aur `Operation(op, left, right)` likho, dono mein method `evaluate()`; "kya main leaf hoon?" wala `if` nahi. Phir `build_tree(postfix)` postfix tokens se tree banaye (`+ - * /`, `/` yaani `//`).', sig: 'run(postfix)', one: true,
    ...withRun(c`class Number:
    pass


class Operation:
    pass


def build_tree(postfix):
    pass`, c`import operator

class Number:
    def __init__(self, value):
        self.value = value

    def evaluate(self):
        return self.value


class Operation:
    TABLE = {"+": operator.add, "-": operator.sub, "*": operator.mul, "/": operator.floordiv}

    def __init__(self, op, left, right):
        self.op, self.left, self.right = op, left, right

    def evaluate(self):
        return self.TABLE[self.op](self.left.evaluate(), self.right.evaluate())


def build_tree(postfix):
    stack = []
    for t in postfix:
        if t in Operation.TABLE:
            right, left = stack.pop(), stack.pop()
            stack.append(Operation(t, left, right))
        else:
            stack.append(Number(int(t)))
    return stack.pop()`, c`def run(postfix):
    tree = build_tree(postfix)
    return tree.evaluate(), type(tree).__name__, Operation("+", tree, Number(1)).evaluate()`),
    gen: `(lambda f, t: f(f, t))(lambda f, t: f(f, t[1]) + f(f, t[2]) + [t[0]] if isinstance(t, tuple) else [t], ${FULL('"+-*/"', 'str(R.randint(1, 9))')})`, ex: ['run([\'6\', \'5\', \'+\', \'2\', \'+\']) == (13, \'Operation\', 14)', 'run([\'9\']) == (9, \'Number\', 10)'] }),
  fn({ en: 'Both trees contain only `+`, `-` and one-letter variables. Are the two expressions always equal? Count every variable with its sign.', hi: 'Dono trees mein sirf `+`, `-` aur ek-letter variables hain. Kya dono expressions hamesha barabar hain? Har variable ko sign ke saath gino.', sig: 'same_expression(a, b)', io: 'TT',
    sol: c`from collections import Counter

def same_expression(a, b):
    count = Counter()

    def walk(t, sign):
        if t.left is None:
            count[t.val] += sign
        else:
            walk(t.left, sign)
            walk(t.right, sign if t.val == "+" else -sign)    # a minus turns its right side

    walk(a, 1)
    walk(b, -1)
    return not any(count.values())`, gen: `R.choice([(["+", "a", "+", None, None, "b", "c"], ["+", "+", R.choice("ab"), "b", "c"]), (["-", "a", "-", None, None, "b", "c"], R.choice([["-", "+", "b", "a", "c"], ["-", "-", "c", "a", "b"]])), (${LEVEL(FULL('"+-"', 'R.choice("ab")', 2))}, ${LEVEL(FULL('"+-"', 'R.choice("ab")', 2))})])`, n: 40, ex: ['same_expression([\'b\'], [\'-\', \'-\', \'+\', \'a\', \'b\', \'b\', \'b\']) is False', 'same_expression([\'a\'], [\'a\']) is True'] }),

  h('Practice: more with formulas', 'Practice: formulas ke saath aur'),
  fn({ en: '**Derivatives, as in neural network libraries.** The expression is a nested tuple: a number, the text `"x"`, or `(op, left, right)` with `+ - *`. Return `(value, derivative)` at the given x. Rules: (a+b)\' = a\' + b\', (a−b)\' = a\' − b\', (a·b)\' = a\'·b + a·b\'.', hi: '**Derivatives, neural network libraries jaisa.** Expression nested tuple hai: number, text `"x"`, ya `(op, left, right)`, op `+ - *`. Diye x par `(value, derivative)` return karo. Rules: (a+b)\' = a\' + b\', (a−b)\' = a\' − b\', (a·b)\' = a\'·b + a·b\'.', sig: 'value_and_slope(expr, x)',
    sol: c`def value_and_slope(expr, x):
    if expr == "x":
        return x, 1
    if not isinstance(expr, tuple):
        return expr, 0                                # constants do not change
    op, left, right = expr
    (a, da), (b, db) = value_and_slope(left, x), value_and_slope(right, x)
    if op == "+":
        return a + b, da + db
    if op == "-":
        return a - b, da - db
    return a * b, da * b + a * db`, gen: `(${FULL('"+-*"', 'R.choice(["x", R.randint(0, 5)])')}, R.randint(-3, 3))`, ex: ['value_and_slope(("+", ("*", "x", "x"), ("*", 3, "x")), 2) == (10, 7)', 'value_and_slope(5, 100) == (5, 0)'] }),
  fn({ en: 'Simplify an expression (nested tuples as before) from the leaves up: two numbers are calculated; `0 + e`, `e + 0`, `e - 0`, `1 * e`, `e * 1` become `e`; `0 * e` and `e * 0` become 0. Nothing else is changed.', hi: 'Expression (pehle jaise nested tuples) ko leaves se upar simplify karo: do numbers ka hisaab; `0 + e`, `e + 0`, `e - 0`, `1 * e`, `e * 1` ban-te hain `e`; `0 * e` aur `e * 0` ban-te hain 0. Aur kuch nahi badalta.', sig: 'simplify(expr)', one: true,
    sol: c`def simplify(expr):
    if not isinstance(expr, tuple):
        return expr
    op, a, b = expr[0], simplify(expr[1]), simplify(expr[2])
    if isinstance(a, int) and isinstance(b, int):
        return a + b if op == "+" else a - b if op == "-" else a * b
    if op == "*":
        if a == 0 or b == 0:
            return 0
        if a == 1:
            return b
        if b == 1:
            return a
    elif b == 0:
        return a                              # e + 0 and e - 0
    elif op == "+" and a == 0:
        return b
    return (op, a, b)`, gen: FULL('"+-*"', 'R.choice(["x", "y", 0, 1, 1, 0, R.randint(0, 5)])'), n: 50, ex: ['simplify(("+", ("*", 1, "x"), ("-", 3, 3))) == "x"', 'simplify(("-", 0, "x")) == ("-", 0, "x")', 'simplify(("*", ("+", 2, 3), "x")) == ("*", 5, "x")'] }),
  fn({ en: '**Registers.** A processor needs one register for a leaf. For an operation it calculates one side, keeps the result in one register and calculates the other side; it may choose which side comes first. Return the smallest number of registers for the whole (full) tree.', hi: '**Registers.** Processor ko leaf ke liye ek register chahiye. Operation ke liye wo ek side nikaalta hai, result ek register mein rakhta hai aur doosri side nikaalta hai; kaunsi pehle, wo chun sakta hai. Poore (full) tree ke liye kam se kam registers return karo.', sig: 'registers_needed(root)', one: true, io: 'T', hint: ['Do the harder side first. If the sides need a and b registers: max(a, b), but one more if a = b.', 'Mushkil side pehle karo. Sides ko a aur b registers chahiye: max(a, b), par a = b ho to ek aur.'],
    sol: c`def registers_needed(root):
    if root.left is None:
        return 1
    a, b = registers_needed(root.left), registers_needed(root.right)
    return a + 1 if a == b else max(a, b)`, ref: c`def registers_needed(root):
    if root.left is None:
        return 1
    a, b = registers_needed(root.left), registers_needed(root.right)
    return min(max(a, 1 + b), max(b, 1 + a))`, gen: LEVEL(FULL('"+-*/"', NUM, 4)), ex: ['registers_needed(["+", "1", "2"]) == 2', 'registers_needed(["+", "+", "3", "1", "2"]) == 2', 'registers_needed(["*", "+", "-", "1", "2", "3", "4"]) == 3'] }),
  fn({ en: 'Combine all the numbers, each used exactly once, with `+ - * /` and brackets so that the result is `target` (fractions on the way are allowed). Return such a formula as a string, or None. Any correct formula is accepted.', hi: 'Saare numbers, har ek bilkul ek baar, `+ - * /` aur brackets se aise jodo ki result `target` ho (beech mein fractions chalenge). Aisa formula string mein return karo, ya None. Koi bhi sahi formula chalega.', sig: 'formula_for(numbers, target)', hint: ['Take any two (value, text) pairs, replace them by one combined pair, go on with a shorter list. Use Fraction.', 'Koi do (value, text) pairs lo, unhe ek mile hue pair se badlo, chhoti list ke saath aage badho. Fraction use karo.'],
    mode: 'lambda g, w, a: g is None if w is None else isinstance(g, str) and set(g) <= set("0123456789+-*/() ") and sorted(map(int, "".join(ch if ch.isdigit() else " " for ch in g).split())) == sorted(a[0]) and abs(eval(g) - a[1]) < 1e-6',
    sol: c`from fractions import Fraction

def formula_for(numbers, target):
    def search(items):
        if len(items) == 1:
            value, text = items[0]
            return text if value == target else None
        for i in range(len(items)):
            for j in range(len(items)):
                if i == j:
                    continue
                (a, s), (b, t) = items[i], items[j]
                rest = [items[k] for k in range(len(items)) if k not in (i, j)]
                options = [(a - b, f"({s}-{t})")]
                if i < j:                                  # + and * do not care about the order
                    options += [(a + b, f"({s}+{t})"), (a * b, f"({s}*{t})")]
                if b:
                    options.append((a / b, f"({s}/{t})"))
                for option in options:
                    found = search(rest + [option])
                    if found:
                        return found
        return None

    return search([(Fraction(x), str(x)) for x in numbers])`, gen: '([R.randint(1, 9) for _ in range(R.randint(1, 4))], R.randint(5, 24))', n: 12, cases: '[([1, 1, 6, 1], 13), ([1, 9, 3], 13)]' }),
  fn({ en: 'The text contains numbers and `+ - *` without brackets. Return the results of **all** ways to set the brackets (that is: of all expression trees with this inorder), in any order, with repetitions.', hi: 'Text mein numbers aur `+ - *` hain, brackets nahi. Brackets lagane ke **saare** tareekon (yaani is inorder wale saare expression trees) ke results, kisi bhi kram mein, repetitions ke saath return karo.', sig: 'all_bracketings(s)', one: true, mode: 'sorted',
    sol: c`import re
from functools import lru_cache

def all_bracketings(s):
    parts = re.findall(r"\d+|[-+*]", s)

    @lru_cache(None)
    def results(i, j):                       # parts[i:j], i and j-1 are numbers
        if j - i == 1:
            return [int(parts[i])]
        found = []
        for k in range(i + 1, j, 2):         # which operator is the root?
            for a in results(i, k):
                for b in results(k + 1, j):
                    found.append(a + b if parts[k] == "+" else a - b if parts[k] == "-" else a * b)
        return found

    return results(0, len(parts))`, gen: 'str(R.randint(0, 12)) + "".join(R.choice("+-*") + str(R.randint(0, 12)) for _ in range(R.randint(0, 5)))', cases: '[\'5*12*11*8\', \'1*6-7+6\']' }),
  fn({ en: 'Leaves are 0 (False) or 1 (True); inner nodes are 2 (OR) or 3 (AND). Return the value as a bool.', hi: 'Leaves 0 (False) ya 1 (True); andar ke nodes 2 (OR) ya 3 (AND). Value bool mein return karo.', sig: 'evaluate_logic(root)', one: true, io: 'T',
    sol: c`def evaluate_logic(root):
    if root.left is None:
        return root.val == 1
    a, b = evaluate_logic(root.left), evaluate_logic(root.right)
    return a or b if root.val == 2 else a and b`, gen: LEVEL(FULL('[2, 3]', 'R.randint(0, 1)')), ex: ['evaluate_logic([3, 0, 3, None, None, 2, 2, 0, 1, 0, 0]) is False', 'evaluate_logic([2, 0, 2, None, None, 1, 1]) is True'] }),
  fn({ en: 'Leaves 0/1; inner nodes 2 = OR, 3 = AND, 4 = XOR (two children each) and 5 = NOT (**one** child, left or right). Return the smallest number of leaves to flip so that the tree evaluates to `result`. Return from every node a pair: cost for False, cost for True.', hi: 'Leaves 0/1; andar ke nodes 2 = OR, 3 = AND, 4 = XOR (do children) aur 5 = NOT (**ek** child, left ya right). Kam se kam kitni leaves flip karni hain taaki tree ki value `result` ho? Har node se jodi return karo: False ka kharcha, True ka kharcha.', sig: 'min_flips_logic(root, result)', io: 'T',
    sol: c`def min_flips_logic(root, result):
    def cost(t):
        if t.val <= 1:
            return (t.val, 1 - t.val)                      # already right: 0, otherwise 1
        if t.val == 5:
            no, yes = cost(t.left or t.right)
            return yes, no
        a, b = cost(t.left), cost(t.right)
        best = [float("inf")] * 2
        for x in (0, 1):
            for y in (0, 1):
                v = x | y if t.val == 2 else x & y if t.val == 3 else x ^ y
                best[v] = min(best[v], a[x] + b[y])
        return tuple(best)
    return cost(root)[result]`, gen: `(R.choice([${LEVEL(FULL('[2, 3, 4]', 'R.randint(0, 1)'))}, [5, R.randint(0, 1)], [3, 5, 4, 2, None, 1, 0, 1, 0], [2, 5, 1, None, 0]]), R.random() < 0.5)`, n: 40, ex: ['min_flips_logic([2, 3, 0, 4, 3, None, None, 0, 1, 1, 0], True) == 1', 'min_flips_logic([2, 5, 1, None, 0], False) == 2'] }),

  h('Practice: floor plans', 'Practice: floor plans'),
  p(`An architect divides a rectangle by straight cuts, each cut going all the way through its piece. That's a tree again: a leaf is a room, an inner node is a cut.

- \`("V", a, b)\`: a vertical cut, a stands **left** of b,
- \`("H", a, b)\`: a horizontal cut, a lies **above** b,
- \`(name, w, h)\` with a one-letter name: a room that needs at least width w and height h.`,
    `Architect ek rectangle ko seedhe cuts se baant-ta hai, har cut apne tukde ke aar-paar jaata hai. Ye phir tree hai: leaf kamra hai, andar ka node cut hai.

- \`("V", a, b)\`: vertical cut, a, b ke **left** mein,
- \`("H", a, b)\`: horizontal cut, a, b ke **upar**,
- \`(name, w, h)\`, ek letter ka naam: kamra jise kam se kam w width aur h height chahiye.`),
  fn({ en: 'Return the smallest `(width, height)` of a frame that has room for the whole plan. (Room names are lowercase letters.)', hi: 'Poore plan ke liye sabse chhota frame `(width, height)` return karo. (Kamron ke naam lowercase letters.)', sig: 'plan_size(plan)', one: true,
    sol: c`def plan_size(plan):
    kind, a, b = plan
    if kind not in ("V", "H"):
        return a, b
    (w1, h1), (w2, h2) = plan_size(a), plan_size(b)
    return (w1 + w2, max(h1, h2)) if kind == "V" else (max(w1, w2), h1 + h2)`, gen: FULL('"VH"', '(R.choice("abc"), R.randint(1, 5), R.randint(1, 5))'), ex: ['plan_size(("V", ("a", 3, 2), ("H", ("b", 2, 4), ("c", 1, 1)))) == (5, 5)', 'plan_size(("a", 4, 7)) == (4, 7)'] }),
  cls({ name: 'FloorPlan', en: '**The complete floor plan program.** `FloorPlan(name)` starts with one room of size 1×1. `cut(room, how, new)` divides a room: with `"V"` the new room stands to its right, with `"H"` below it; the new room is 1×1. `set_min(room, w, h)` sets its smallest size. `size()` → (width, height) of the smallest frame. `corners()` → dict name → (x, y) of the top left corner when everything is pushed to the top left as in the tree (x to the right, y downwards). `tree()` → text such as `"V(a,H(b,c))"`. `draw()` → list of rows, one letter per unit square, `.` for unused.', hi: '**Poora floor plan program.** `FloorPlan(name)` 1×1 ke ek kamre se shuru. `cut(room, how, new)` kamra baant-ta hai: `"V"` mein naya kamra uske right, `"H"` mein neeche; naya kamra 1×1. `set_min(room, w, h)` sabse chhota size. `size()` → sabse chhote frame ki (width, height). `corners()` → dict name → top left corner ka (x, y), jab sab tree ke hisaab se top left mein sarka ho (x right, y neeche). `tree()` → text jaise `"V(a,H(b,c))"`. `draw()` → rows ki list, har unit square ka ek letter, khaali `.`.',
    starter: c`class FloorPlan:
    def __init__(self, name):
        pass

    def cut(self, room, how, new):
        pass

    def set_min(self, room, w, h):
        pass

    def size(self):
        pass

    def corners(self):
        pass

    def tree(self):
        pass

    def draw(self):
        pass
`,
    sol: c`class FloorPlan:
    def __init__(self, name):
        self._root = [name, None, None]          # [name or cut, first, second]
        self._leaf = {name: self._root}          # room name -> its node
        self._min = {name: (1, 1)}

    def cut(self, room, how, new):
        node = self._leaf[room]
        first, second = [room, None, None], [new, None, None]
        node[:] = [how, first, second]           # the leaf becomes a cut
        self._leaf[room], self._leaf[new] = first, second
        self._min[new] = (1, 1)

    def set_min(self, room, w, h):
        self._min[room] = (w, h)

    def _size(self, node):
        name, a, b = node
        if a is None:
            return self._min[name]
        (w1, h1), (w2, h2) = self._size(a), self._size(b)
        return (w1 + w2, max(h1, h2)) if name == "V" else (max(w1, w2), h1 + h2)

    def size(self):
        return self._size(self._root)

    def corners(self):
        out = {}

        def place(node, x, y):
            name, a, b = node
            if a is None:
                out[name] = (x, y)
                return
            w, h = self._size(a)
            place(a, x, y)
            place(b, x + w, y) if name == "V" else place(b, x, y + h)

        place(self._root, 0, 0)
        return out

    def tree(self):
        def text(node):
            name, a, b = node
            return name if a is None else f"{name}({text(a)},{text(b)})"
        return text(self._root)

    def draw(self):
        width, height = self.size()
        grid = [["."] * width for _ in range(height)]
        for name, (x, y) in self.corners().items():
            w, h = self._min[name]
            for r in range(y, y + h):
                grid[r][x:x + w] = [name] * w
        return ["".join(row) for row in grid]`,
    ops: '[[("a",), ("size",), ("cut", "a", "V", "b"), ("cut", "b", "H", "c"), ("tree",), ("set_min", "a", 3, 2), ("set_min", "b", 2, 2), ("set_min", "c", 1, 2), ("size",), ("corners",), ("draw",)]]',
    gen: '[("a",)] + [("cut", "abcdef"[R.randint(0, i)], R.choice("VH"), "bcdefg"[i]) for i in range(R.randint(1, 4))] + [("set_min", R.choice("ab"), R.randint(1, 4), R.randint(1, 4)) for _ in range(3)] + [("size",), ("corners",), ("tree",), ("draw",)]' }),

  h('Practice: game trees', 'Practice: game trees'),
  fn({ en: 'A small game tree is a nested list: a number is a finished game with that value, a list contains the positions after each move. The player at the root wants the **largest** value, the players take turns. Return the value of the game.', hi: 'Chhota game tree nested list hai: number yaani khatam game ki value, list mein har chaal ke baad ki positions. Root wala player **sabse badi** value chahta hai, players baari-baari khelte hain. Game ki value return karo.', sig: 'minimax(tree, maximizing=True)', one: true,
    sol: c`def minimax(tree, maximizing=True):
    if not isinstance(tree, list):
        return tree
    results = [minimax(child, not maximizing) for child in tree]
    return max(results) if maximizing else min(results)`, gen: '(lambda g: g(g, 3))(lambda g, d: [g(g, d - 1) for _ in range(R.randint(1, 3))] if d and R.random() < 0.85 else R.randint(-9, 9))', ex: ['minimax([[3, 5], [2, 9]]) == 3', 'minimax([[1, [7, 4]], [6, 2]]) == 2', 'minimax(4) == 4'] }),
  fn({ en: '**Alpha-beta pruning.** The same game trees. Go through the moves from left to right with a window (alpha, beta) and stop at a node as soon as alpha ≥ beta. Return `(value, number of leaves looked at)`. The root starts with the window (−∞, ∞).', hi: '**Alpha-beta pruning.** Wahi game trees. Chaalein left se right dekho, window (alpha, beta) ke saath, aur jaise hi alpha ≥ beta ho us node par ruk jao. `(value, kitni leaves dekhi)` return karo. Root ki window (−∞, ∞).', sig: 'alpha_beta(tree)', one: true,
    sol: c`def alpha_beta(tree):
    looked = 0

    def play(t, maximizing, alpha, beta):
        nonlocal looked
        if not isinstance(t, list):
            looked += 1
            return t
        best = float("-inf") if maximizing else float("inf")
        for child in t:
            v = play(child, not maximizing, alpha, beta)
            if maximizing:
                best = max(best, v)
                alpha = max(alpha, best)      # I already have this much
            else:
                best = min(best, v)
                beta = min(beta, best)        # the opponent already holds me to this
            if alpha >= beta:
                break                         # nobody will let the game come here
        return best

    return play(tree, True, float("-inf"), float("inf")), looked`, gen: '(lambda g: g(g, 3))(lambda g, d: [g(g, d - 1) for _ in range(R.randint(1, 3))] if d else R.randint(-9, 9))', n: 30, ex: ['alpha_beta([[3, 5], [2, 9]]) == (3, 3)', 'alpha_beta([[3, 5], [4, 9]]) == (4, 4)'] }),
  fn({ en: 'The moves `[row, col]` alternate, X begins. Return `"X"`, `"O"`, `"Draw"` or `"Pending"` (not finished).', hi: 'Chaalein `[row, col]` baari-baari, X shuru karta hai. `"X"`, `"O"`, `"Draw"` ya `"Pending"` (khatam nahi) return karo.', sig: 'game_status(moves)', one: true,
    sol: c`def game_status(moves):
    score = {}                                   # line -> sum of +1 / -1
    for i, (r, c) in enumerate(moves):
        sign = 1 if i % 2 == 0 else -1
        lines = [("row", r), ("col", c)] + [("down", 0)] * (r == c) + [("up", 0)] * (r + c == 2)
        for line in lines:
            score[line] = score.get(line, 0) + sign
            if abs(score[line]) == 3:
                return "X" if sign == 1 else "O"
    return "Draw" if len(moves) == 9 else "Pending"`, gen: '(lambda order, k: (lambda L: [[i // 3, i % 3] for i in order[:next((m for m in range(1, k + 1) if any(set(l) <= set(order[(m - 1) % 2:m:2]) for l in L)), k)]])([(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]))(R.sample(range(9), 9), R.randint(3, 9))', n: 40, ex: ['game_status([[0, 0], [1, 2], [0, 1], [1, 1], [0, 2]]) == \'X\'', 'game_status([[0, 0], [2, 1], [1, 1]]) == \'Pending\''] }),
  fn({ en: 'Can this board (string of 9 characters `X`, `O`, `.`, row by row) occur in a real game? X begins, and the game ends as soon as someone has three in a line.', hi: 'Kya ye board (9 characters `X`, `O`, `.` ki string, row by row) asli game mein aa sakta hai? X shuru karta hai, aur teen ek line mein aate hi game khatam.', sig: 'possible_board(board)', one: true,
    sol: c`def possible_board(board):
    lines = ["012", "345", "678", "036", "147", "258", "048", "246"]
    won = {p for p in "XO" if any(all(board[int(i)] == p for i in line) for line in lines)}
    extra = board.count("X") - board.count("O")
    if won == {"X", "O"} or extra not in (0, 1):
        return False
    if "X" in won and extra != 1:             # X made the last move
        return False
    return not ("O" in won and extra != 0)`, ref: c`def possible_board(board, _cache={}):
    if not _cache:
        L = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]
        todo = ["." * 9]
        for b in todo:
            if b in _cache:
                continue
            _cache[b] = True
            if any(b[i] != "." and b[i] == b[j] == b[k] for i, j, k in L):
                continue
            p = "X" if b.count("X") == b.count("O") else "O"
            todo += [b[:i] + p + b[i + 1:] for i in range(9) if b[i] == "."]
    return board in _cache`, gen: `R.choice([${BOARD}, rand_str(R, 9, "XO."), "XXXOO....", "XXX.OO...", "OOOXX.X..", "XXXOOO..."])`, n: 50, ex: ['possible_board(\'XXXOOO...\') is False', 'possible_board(\'...X.O...\') is True'] }),
  fn({ en: 'The board is a string of 9 characters. Whose turn it is follows from the counts (X begins). Return the result with perfect play from here: 1 (X wins), 0 (draw), −1 (O wins). Use memoization.', hi: 'Board 9 characters ki string hai. Kiski baari hai ginti se pata chalta hai (X shuru karta hai). Yahan se perfect khel ka result return karo: 1 (X jeeta), 0 (draw), −1 (O jeeta). Memoization use karo.', sig: 'perfect_result(board)', one: true,
    sol: c`from functools import lru_cache

LINES = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]

@lru_cache(None)
def perfect_result(board):
    for i, j, k in LINES:
        if board[i] != "." and board[i] == board[j] == board[k]:
            return 1 if board[i] == "X" else -1
    if "." not in board:
        return 0
    player = "X" if board.count("X") == board.count("O") else "O"
    results = [perfect_result(board[:i] + player + board[i + 1:]) for i in range(9) if board[i] == "."]
    return max(results) if player == "X" else min(results)`, gen: BOARD, n: 20, ex: ['perfect_result(".........") == 0', 'perfect_result("XX.OO....") == 1', 'perfect_result("XO.......") == 1'] }),
  fn({ en: 'Now the player: return the list of **all best moves** (cell numbers 0…8 in increasing order) for the player whose turn it is. The game is not finished yet.', hi: 'Ab khud player: jiski baari hai uske liye **saari sabse acchi chaalein** (cell numbers 0…8, badhte kram mein) return karo. Game abhi khatam nahi.', sig: 'best_moves(board)', one: true,
    sol: c`from functools import lru_cache

LINES = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]

@lru_cache(None)
def outcome(board, player):
    """1, 0, -1 from the point of view of the player who moves now."""
    if any(board[i] != "." and board[i] == board[j] == board[k] for i, j, k in LINES):
        return -1                                  # the opponent has just completed a line
    if "." not in board:
        return 0
    return max(value for value, _ in options(board, player))

def options(board, player):
    other = "O" if player == "X" else "X"
    return [(-outcome(board[:i] + player + board[i + 1:], other), i) for i in range(9) if board[i] == "."]

def best_moves(board):
    player = "X" if board.count("X") == board.count("O") else "O"
    moves = options(board, player)
    best = max(moves)[0]
    return [i for value, i in moves if value == best]`, gen: 'R.choice([".........", "X........", "....X....", "XO.......", "X...O...X", "XX.OO....", "XOX.O....", "X.O.X...O", "XO..X....", "XOXOX.O..", ".X.......", "O...X..X."])', n: 14, ex: ['best_moves("X........") == [4]', 'best_moves("XX.OO....") == [2]'] }),

  h('Practice: decision trees', 'Practice: decision trees'),
  fn({ en: 'A decision tree is a label (a string), or a tuple `(feature, limit, yes, no)`: if `row[feature] < limit`, go on with `yes`, otherwise with `no`. Return the label for the dictionary `row`.', hi: 'Decision tree ek label (string) hai, ya tuple `(feature, limit, yes, no)`: `row[feature] < limit` ho to `yes`, warna `no` ke saath aage badho. Dictionary `row` ke liye label return karo.', sig: 'classify(tree, row)',
    sol: c`def classify(tree, row):
    while isinstance(tree, tuple):
        feature, limit, yes, no = tree
        tree = yes if row[feature] < limit else no
    return tree`, gen: '((lambda g: g(g, 3))(lambda g, d: (R.choice(["age", "income"]), R.randint(1, 9), g(g, d - 1), g(g, d - 1)) if d and R.random() < 0.8 else R.choice(["yes", "no", "ask"])), {"age": R.randint(0, 10), "income": R.randint(0, 10)})', ex: ['classify(("age", 18, "no", ("income", 30, "ask", "yes")), {"age": 25, "income": 50}) == "yes"', 'classify("no", {}) == "no"'] }),
  fn({ en: 'Explain a decision tree: return one line of text per leaf from left to right, like `"age < 18 -> no"` or `"age >= 18 and income < 30 -> ask"`. A tree that is only a label gives `["always -> label"]`.', hi: 'Decision tree samjhao: har leaf ke liye, left se right, ek line return karo, jaise `"age < 18 -> no"` ya `"age >= 18 and income < 30 -> ask"`. Sirf label wala tree `["always -> label"]` deta hai.', sig: 'tree_rules(tree)', one: true,
    sol: c`def tree_rules(tree):
    rules = []

    def walk(t, conditions):
        if isinstance(t, str):
            rules.append((" and ".join(conditions) or "always") + " -> " + t)
            return
        feature, limit, yes, no = t
        walk(yes, conditions + [f"{feature} < {limit}"])
        walk(no, conditions + [f"{feature} >= {limit}"])

    walk(tree, [])
    return rules`, gen: '(lambda g: g(g, 3))(lambda g, d: (R.choice(["age", "income"]), R.randint(1, 9), g(g, d - 1), g(g, d - 1)) if d and R.random() < 0.75 else R.choice(["yes", "no", "ask"]))', ex: ['tree_rules(("age", 18, "no", ("income", 30, "ask", "yes"))) == ["age < 18 -> no", "age >= 18 and income < 30 -> ask", "age >= 18 and income >= 30 -> yes"]'] }),
  fn({ en: '**Learning a split.** `data` is a list of pairs (number, label). Try every limit of the form "midway between two neighbouring different numbers" and predict on each side the most common label. Return `(errors, limit)` with the fewest errors, for ties the smallest limit. If all numbers are equal, return `(errors, None)`.', hi: '**Split seekhna.** `data` pairs (number, label) ki list hai. Har limit "do padosi alag numbers ke beech" aazmao aur dono taraf sabse aam label predict karo. Sabse kam errors wali `(errors, limit)` return karo, barabari mein sabse chhoti limit. Saare numbers barabar ho to `(errors, None)`.', sig: 'best_split(data)', one: true,
    sol: c`from collections import Counter

def best_split(data):
    data = sorted(data)
    left, right = Counter(), Counter(label for _, label in data)
    best = (len(data) - max(right.values()), None)
    found = False
    for i in range(len(data) - 1):
        x, label = data[i]
        left[label] += 1                               # this row moves to the left side
        right[label] -= 1
        if x == data[i + 1][0]:
            continue                                   # no limit fits between equal numbers
        errors = len(data) - max(left.values()) - max(right.values())
        if not found or errors < best[0]:
            best, found = (errors, (x + data[i + 1][0]) / 2), True
    return best`, ref: c`from collections import Counter
def best_split(data):
    xs = sorted({x for x, _ in data})
    def errors(part):
        return len(part) - max(Counter(part).values()) if part else 0
    options = [(a + b) / 2 for a, b in zip(xs, xs[1:])]
    if not options:
        return errors([l for _, l in data]), None
    return min((errors([l for x, l in data if x < m]) + errors([l for x, l in data if x >= m]), m) for m in options)`, gen: '[(R.randint(1, 8), R.choice("ab")) for _ in range(R.randint(1, 10))]', n: 40, ex: ['best_split([(1, "a"), (2, "a"), (5, "b"), (6, "b")]) == (0, 3.5)', 'best_split([(1, "a"), (1, "b")]) == (1, None)'] }),
  prog({ en: '**Calculator with variables.** Every line is either `name = formula` or just a formula, until a line `end`. Formulas contain whole numbers, names, `+ - *` and brackets with the usual priorities. For a line with only a formula print its value; if it contains an unknown name, print `error`. An assignment with an unknown name also prints `error` and changes nothing.', hi: '**Variables wala calculator.** Har line `name = formula` hai ya sirf formula, line `end` tak. Formulas mein whole numbers, names, `+ - *` aur brackets, aam priorities ke saath. Sirf formula wali line ki value print karo; anjaan naam ho to `error`. Anjaan naam wala assignment bhi `error` print karta hai aur kuch nahi badalta.',
    sol: c`import re

env = {}

def evaluate(text):
    tokens = re.findall(r"\w+|[-+*()]", text) + ["end"]
    pos = 0

    def take():
        nonlocal pos
        pos += 1
        return tokens[pos - 1]

    def total():
        v = product()
        while tokens[pos] in ("+", "-"):
            v = v + product() if take() == "+" else v - product()
        return v

    def product():
        v = factor()
        while tokens[pos] == "*":
            take()
            v *= factor()
        return v

    def factor():
        t = take()
        if t == "(":
            v = total()
            take()
            return v
        return int(t) if t.isdigit() else env[t]        # KeyError for an unknown name

    return total()

while True:
    line = input().strip()
    if line == "end":
        break
    name, sign, formula = line.rpartition("=")
    try:
        v = evaluate(formula)
        if sign:
            env[name.strip()] = v
        else:
            print(v)
    except KeyError:
        print("error")`, inputs: ['x = 4\ny = x * (x - 1)\ny - 2 * x\nz + 1\nend', '2 + 3 * 4\nend'], gen: '"\\n".join(["a = " + str(R.randint(1, 9)), "b = a * " + str(R.randint(1, 5)) + " - 3", "(a + b) * " + str(R.randint(1, 4)), "c = d + 1", "a - b - 1", "b * " + R.choice(["a", "c"]), "end"])' }),
);
