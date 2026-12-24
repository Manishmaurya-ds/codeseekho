// DSA › Stacks › 1. Stacks from zero: the idea, building them, and first uses. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, cls, prog, lesson } from '../kit.js';

const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});
// A deliberately small stack: exercises may use only these operations.
const STACK = c`class Stack:
    """Only push, pop, top, is_empty and len are allowed."""

    def __init__(self, items=()):
        self.__data = list(items)          # the last item is the top

    def push(self, x):
        self.__data.append(x)

    def pop(self):
        return self.__data.pop()

    def top(self):
        return self.__data[-1]

    def is_empty(self):
        return not self.__data

    def __len__(self):
        return len(self.__data)

    def show(self):                        # for the test helper: bottom to top
        return list(self.__data)
`;

export default lesson('stacks', 'Stacks from zero: last in, first out', 'Stacks zero se: jo aakhir mein aaya, wo pehle gaya',
  p(`Picture a pile of clean plates. You put a new plate **on top**, and you take a plate **from the top**. The plate at the bottom has to wait until everything above it is gone. That's a **stack**.

The rule has a name: **LIFO**, *last in, first out*.

A stack offers very few operations, and that is its strength:

| Operation | What it does | Cost |
|---|---|---|
| \`push(x)\` | put x on top | O(1) |
| \`pop()\` | remove the top item and return it | O(1) |
| \`top()\` (or peek) | look at the top item without removing it | O(1) |
| \`is_empty()\`, \`len\` | is anything there, and how much | O(1) |

You meet stacks every day without noticing:
- **Undo** in an editor: the last change is undone first.
- **Back** in a browser: the last page you visited comes back first.
- **Function calls**: when f calls g and g calls h, h must finish first. Python keeps the waiting calls on the *call stack*. (So recursion is a stack in disguise.)
- **Brackets**: in \`( [ ] )\` the last opened bracket must be closed first.

The signal to look for in a problem: "the **most recent** thing that is still open / waiting / not matched". When you hear that, think stack.`,
    `Saaf plates ka dher socho. Nayi plate **upar** rakhte ho, aur plate **upar se** hi lete ho. Sabse neeche wali ko tab tak rukna padta hai jab tak uske upar ka sab na hate. Yahi **stack** hai.

Is niyam ka naam hai **LIFO**, *last in, first out*: jo aakhir mein aaya wo pehle gaya.

Stack bahut kam operations deta hai, aur yahi uski taakat hai:

| Operation | Kya karta hai | Keemat |
|---|---|---|
| \`push(x)\` | x ko upar rakho | O(1) |
| \`pop()\` | upar wala item hata kar return karo | O(1) |
| \`top()\` (ya peek) | upar wala item dekho, hatao mat | O(1) |
| \`is_empty()\`, \`len\` | kuch hai kya, aur kitna | O(1) |

Tum roz stacks se milte ho bina jaane:
- Editor mein **Undo**: aakhri badlaav pehle wapas hota hai.
- Browser mein **Back**: aakhri dekha page pehle wapas aata hai.
- **Function calls**: f ne g ko bulaya aur g ne h ko, to h pehle khatam hoga. Python intezaar karti calls ko *call stack* par rakhta hai. (Yaani recursion chhupa hua stack hai.)
- **Brackets**: \`( [ ] )\` mein aakhir mein khula bracket pehle band hona chahiye.

Problem mein ye ishaara dhoondho: "**sabse haal ki** cheez jo abhi khuli / intezaar mein / bina match ke hai". Ye sunte hi stack socho.`),

  h('Using a Python list as a stack', 'Python list ko stack ki tarah use karna'),
  ex('push, pop, top', 'push, pop, top', c`stack = []                  # empty stack; the END of the list is the top
stack.append("maths")       # push
stack.append("physics")
stack.append("biology")
print("top is", stack[-1])  # look at the top
print("take", stack.pop())  # pop
print("take", stack.pop())
print("left:", stack, "| empty?", not stack)`,
    `- We use the end of the list as the top, because \`append\` and \`pop()\` at the end are O(1). At the front (\`insert(0, x)\`, \`pop(0)\`) every operation would shift all items: O(n).
- \`stack[-1]\` only looks. On an empty list it raises IndexError, so test \`if stack:\` first.
- The books come back in the opposite order: biology first. A stack **reverses**.`,
    `- List ke ant ko top maante hain, kyunki ant par \`append\` aur \`pop()\` O(1) hain. Shuru mein (\`insert(0, x)\`, \`pop(0)\`) har operation saare items khiskaata: O(n).
- \`stack[-1]\` sirf dekhta hai. Khaali list par IndexError deta hai, isliye pehle \`if stack:\` jaancho.
- Kitaabein ulte kram mein wapas aati hain: pehle biology. Stack **ulat** deta hai.`),

  h('Building your own stack class', 'Apni stack class banana'),
  ex('A stack with clear errors', 'Saaf errors wala stack', c`class Empty(Exception):
    """Raised when something is asked from an empty container."""

class ArrayStack:
    def __init__(self):
        self._data = []              # hidden list: users only see the stack operations

    def __len__(self):
        return len(self._data)

    def is_empty(self):
        return len(self._data) == 0

    def push(self, x):
        self._data.append(x)

    def top(self):
        if self.is_empty():
            raise Empty("the stack is empty")
        return self._data[-1]

    def pop(self):
        if self.is_empty():
            raise Empty("the stack is empty")
        return self._data.pop()

s = ArrayStack()
for x in (5, 3):
    s.push(x)
print(s.pop(), len(s), s.top(), s.pop(), s.is_empty())
try:
    s.pop()
except Empty as problem:
    print("caught:", problem)`,
    `- The class **wraps** a list and offers only stack operations, with stack names. This pattern is called an **adapter**: like a plug adapter, it changes the shape of the socket, not the electricity.
- Hiding the list protects the rule. Nobody can accidentally remove something from the middle.
- Our own exception \`Empty\` tells the user what went wrong in the language of stacks, not of lists.`,
    `- Class ek list ko **lapet-ti** hai aur sirf stack operations deti hai, stack ke naamon se. Is pattern ko **adapter** kehte hain: plug adapter ki tarah, socket ka shape badalta hai, bijli nahi.
- List chhupane se niyam bacha rehta hai. Koi galti se beech se kuch nahi hata sakta.
- Hamari apni exception \`Empty\` user ko stack ki bhasha mein batati hai kya gadbad hui, list ki nahi.`),
  ex('The same stack made of linked nodes', 'Wahi stack linked nodes se', c`class Node:
    def __init__(self, value, below):
        self.value, self.below = value, below

class LinkedStack:
    def __init__(self):
        self._top, self._n = None, 0

    def push(self, x):
        self._top = Node(x, self._top)      # the new node sits on the old top
        self._n += 1

    def pop(self):
        x = self._top.value
        self._top = self._top.below         # the node below becomes the top
        self._n -= 1
        return x

s = LinkedStack()
for ch in "abc":
    s.push(ch)
print(s.pop(), s.pop(), s._n)`,
    `- The top is the **head** of a singly linked list, because adding and removing at the head is O(1).
- Every operation is O(1) in the worst case, with no occasional big copy as in an array. The price is one extra reference per item.
- Both versions behave the same for the user. That's the point of an abstract data type: the *what* stays, the *how* can change.`,
    `- Top singly linked list ka **head** hai, kyunki head par jodna aur hataana O(1) hai.
- Har operation worst case mein bhi O(1) hai, array jaisi kabhi-kabhi wali badi copy nahi. Keemat: har item par ek extra reference.
- User ke liye dono version same chalte hain. Abstract data type ka yahi matlab hai: *kya* wahi rehta hai, *kaise* badal sakta hai.`),

  h('First uses: reversing and matching', 'Pehle use: ulatna aur match karna'),
  ex('Are the brackets balanced?', 'Kya brackets balanced hain?', c`def balanced(text):
    partner = {")": "(", "]": "[", "}": "{"}
    waiting = []                          # opening brackets that are not closed yet
    for ch in text:
        if ch in "([{":
            waiting.append(ch)
        elif ch in partner:
            if not waiting or waiting.pop() != partner[ch]:
                return False              # nothing to close, or the wrong kind
    return not waiting                    # everything must be closed

for t in ("a[i] + (b * {c})", "(]", "((a)", "a)("):
    print(t, "->", balanced(t))`,
    `- An opening bracket is pushed: it is now *waiting* for its partner.
- A closing bracket must match the **most recently** opened one, that is the top. If the stack is empty or the kinds differ, the text is wrong.
- At the end the stack must be empty, otherwise something was never closed: "((a)".
- Each character is pushed and popped at most once: O(n). Editors use exactly this to highlight a wrong bracket.`,
    `- Khulta bracket push hota hai: ab wo apne partner ka *intezaar* karta hai.
- Band hone wala bracket **sabse haal mein** khule wale se match hona chahiye, yaani top se. Stack khaali ho ya kism alag ho to text galat hai.
- Ant mein stack khaali hona chahiye, warna kuch band hi nahi hua: "((a)".
- Har character zyada se zyada ek baar push aur pop hota hai: O(n). Editors galat bracket dikhane ke liye bilkul yahi karte hain.`),
  tip(`Ask yourself what the stack **means**: "opening brackets still waiting", "pages I can go back to", "numbers not used yet". If you can finish the sentence "my stack holds all … that …", the code almost writes itself.`,
    `Khud se poochho ki stack ka **matlab** kya hai: "abhi intezaar karte khule brackets", "pages jin par wapas ja sakta hoon", "abhi use na hue numbers". Agar ye vaakya poora kar sako "mere stack mein saare … hain jo …", to code lagbhag khud likh jaata hai.`),
  warn(`\`pop()\` and \`stack[-1]\` crash on an empty list. Every pop needs either a test before it, or a reason why the stack can't be empty at that point.`,
    `\`pop()\` aur \`stack[-1]\` khaali list par crash karte hain. Har pop se pehle ya to test chahiye, ya ye wajah ki us jagah stack khaali ho hi nahi sakta.`),

  quiz(
    mcq('LIFO means…', 'LIFO ka matlab…', [['Last in, first out', 'Last in, first out'], ['Last in, final out', 'Last in, final out'], ['Longest in, first out', 'Longest in, first out']], 0, 'The newest item leaves first.', 'Sabse naya item pehle nikalta hai.'),
    out('s = []\nfor x in [4, 1]:\n    s.append(x)\na = s.pop()\ns.append(7)\ns.append(9)\nb = s.pop()\nc = s.pop()\ns.append(6)\nprint(a, b, c, s)', '1 9 7 [4, 6]', 'Always the newest one that is still there.', 'Hamesha sabse naya jo abhi bacha hai.'),
    mcq('An empty stack gets 30 pushes, 9 looks at the top, and 14 pops of which 5 found it empty (error caught). Size now?', 'Khaali stack par 30 push, 9 baar top dekha, aur 14 pop hue jinme 5 par stack khaali mila (error pakda). Ab size?', ['21', '16', '7', '25'], 0, 'Looking changes nothing, and a failed pop removes nothing: 30 − 9 = 21.', 'Dekhne se kuch nahi badalta, aur fail hua pop kuch nahi hataata: 30 − 9 = 21.'),
    mcq('Which end of a Python list should be the top?', 'Python list ka kaunsa sira top hona chahiye?', [['The end, because append and pop there are O(1)', 'Ant, kyunki wahan append aur pop O(1) hain'], ['The beginning, because index 0 is easy', 'Shuru, kyunki index 0 aasaan hai'], ['It makes no difference', 'Koi farak nahi']], 0, 'At the front every operation shifts the whole list.', 'Shuru mein har operation poori list khiskaata hai.'),
    mcq('Which is the best definition of a correctly matched text?', 'Sahi match hue text ki sabse acchi definition kaunsi hai?', [['It is empty, or "( M ) N" where M and N are correctly matched (for any bracket kind)', 'Wo khaali hai, ya "( M ) N" jahan M aur N sahi match hain (kisi bhi bracket kism ke liye)'], ['It has as many ( as )', 'Usme ( aur ) barabar hain'], ['It starts with ( and ends with )', '( se shuru aur ) par khatam']], 0, 'Equal counts are not enough: ")(" has equal counts but is wrong.', 'Barabar ginti kaafi nahi: ")(" mein ginti barabar hai par galat hai.'),
    mcq('Where does Python keep the functions that are waiting for an inner call to finish?', 'Andar ki call khatam hone ka intezaar karte functions ko Python kahan rakhta hai?', [['On the call stack', 'Call stack par'], ['In a queue', 'Queue mein'], ['In a dict', 'Dict mein']], 0, 'The last called function finishes first.', 'Aakhri bulaya function pehle khatam hota hai.'),
    mcq('Three different numbers lie in a stack in random order. You pop one into x; then you may pop the second and keep the larger in x. How likely is x the largest of all three?', 'Teen alag numbers random kram mein stack mein hain. Ek pop karke x mein rakho; phir doosra pop karke bada wala x mein rakho. x teeno mein sabse bada hone ka chance?', ['2/3', '1/2', '1/3', '1'], 0, 'x is the largest unless the largest is the third one, which has chance 1/3. One comparison is enough.', 'x sabse bada hai jab tak sabse bada teesra na ho, jiska chance 1/3 hai. Ek comparison kaafi hai.'),
  ),

  h('Practice: stack basics', 'Practice: stack ki shuruaat'),
  fn({ en: '`ops` is a list of operations on an empty stack: a number means push it, `"pop"` means pop. Return the list of values returned by the pops; a pop on an empty stack gives `None`.', hi: '`ops` khaali stack par operations ki list hai: number ka matlab push, `"pop"` ka matlab pop. Pops se mili values ki list return karo; khaali stack par pop `None` deta hai.', sig: 'pop_values(ops)', one: true,
    sol: c`def pop_values(ops):
    stack, out = [], []
    for op in ops:
        if op == "pop":
            out.append(stack.pop() if stack else None)
        else:
            stack.append(op)
    return out`, gen: '[R.choice(["pop", R.randint(1, 9), R.randint(1, 9)]) for _ in range(R.randint(0, 14))]', ex: ['pop_values([6, 2, "pop", 8, "pop", "pop", "pop"]) == [2, 8, 6, None]'] }),
  fn({ en: 'Reverse a list **in place** with a stack: push all items, then write them back in the order they are popped. No `reverse`, `reversed` or slicing.', hi: 'List ko stack se **wahin** ulto: saare items push karo, phir jis kram mein pop hon usi mein wapas likho. `reverse`, `reversed` ya slicing nahi.', sig: 'reverse_with_stack(items)', one: true, mutate: 0, forbid: ['reverse', 'reversed', '::'],
    sol: c`def reverse_with_stack(items):
    stack = []
    for x in items:
        stack.append(x)
    for i in range(len(items)):
        items[i] = stack.pop()`, gen: 'rand_list(R, R.randint(1, 8))', ex: ['reverse_with_stack([1, 2, 3]) == [3, 2, 1]'] }),
  fn({ en: 'A small class `Stack` is given; you may use only its public operations. Write `transfer(S, T)` that moves all items from S onto T, one at a time (the top of S goes first).', hi: 'Chhoti class `Stack` di hai; sirf uske public operations use kar sakte ho. `transfer(S, T)` likho jo S ke saare items ek-ek karke T par le jaaye (S ka top pehle).', sig: 'run(s, t)',
    ...withRun(STACK + c`

def transfer(S, T):
    pass`, STACK + c`

def transfer(S, T):
    while not S.is_empty():
        T.push(S.pop())`, c`def run(s, t):
    S, T = Stack(s), Stack(t)
    transfer(S, T)
    return S.show(), T.show()`), gen: '(rand_list(R, nmax=5), rand_list(R, nmax=4))', ex: ['run([1, 2, 3], [9]) == ([], [9, 3, 2, 1])'] }),
  fn({ en: 'Turn the content of stack S upside down using **only two more stacks** and pushes and pops (no lists, no recursion). Think: what does one transfer do to the order? And three?', hi: 'Stack S ka saamaan ulta karo, **sirf do aur stacks** aur push/pop se (lists nahi, recursion nahi). Socho: ek transfer kram ke saath kya karta hai? Aur teen?', sig: 'run(s)', one: true, forbid: ['['],
    starter: STACK.replace('return self.__data[-1]', 'return next(reversed(self.__data))') + c`

def flip(S):
    A, B = Stack(), Stack()


# test helper: leave this part as it is
def run(s):
    S = Stack(s)
    flip(S)
    return S.show()
`,
    sol: STACK.replace('return self.__data[-1]', 'return next(reversed(self.__data))') + c`

def flip(S):
    A, B = Stack(), Stack()
    for X, Y in ((S, A), (A, B), (B, S)):      # every transfer turns the order around once
        while not X.is_empty():
            Y.push(X.pop())


def run(s):
    S = Stack(s)
    flip(S)
    return S.show()`, gen: 'rand_list(R, nmax=6)', ref: STACK.replace('return self.__data[-1]', 'return next(reversed(self.__data))') + c`

def run(s):
    return list(reversed(s))`, ex: ['run(list(range(4))) == list(reversed(range(4)))'] }),
  fn({ en: 'Write `empty_out(S)` that removes all items of the given stack **recursively** (no loops).', hi: '`empty_out(S)` likho jo diye stack ke saare items **recursively** hataaye (loops nahi).', sig: 'run(s)', one: true, forbid: ['while', 'for x', 'for _'],
    ...withRun(STACK.replace('# for the test helper: bottom to top', '# bottom to top') + c`

def empty_out(S):
    pass`, STACK.replace('# for the test helper: bottom to top', '# bottom to top') + c`

def empty_out(S):
    if not S.is_empty():
        S.pop()
        empty_out(S)             # one item fewer: the same job on a smaller stack`, c`def run(s):
    S = Stack(s)
    empty_out(S)
    return S.show()`), gen: 'rand_list(R, R.randint(1, 9))', ex: ['run([1, 2, 3]) == []'] }),
  fn({ en: 'Three non-empty stacks R, S, T. Using only pushes and pops on them (no other storage), put all of T **below** the original items of S, both groups keeping their order; T ends empty and R must look exactly as before. Example: R = [3, 1], S = [20, 30, 40], T = [7, 9, 8] → S = [7, 9, 8, 20, 30, 40]. Hint: remember how many items you moved.', hi: 'Teen non-empty stacks R, S, T. Sirf inpar push aur pop se (aur koi storage nahi) T ke saare items S ke asli items ke **neeche** rakho, dono groups apne kram mein; T ant mein khaali aur R bilkul pehle jaisa. Example: R = [3, 1], S = [20, 30, 40], T = [7, 9, 8] → S = [7, 9, 8, 20, 30, 40]. Hint: yaad rakho kitne items hilaaye.', sig: 'run(r, s, t)',
    ...withRun(STACK + c`

def slide_below(R, S, T):
    pass`, STACK + c`

def slide_below(R, S, T):
    s_count, t_count = len(S), len(T)
    for _ in range(s_count):
        R.push(S.pop())            # S waits upside down on R
    for _ in range(t_count):
        R.push(T.pop())            # then T, upside down as well
    for _ in range(t_count + s_count):
        S.push(R.pop())            # coming back turns both groups the right way round`, c`def run(r, s, t):
    R, S, T = Stack(r), Stack(s), Stack(t)
    slide_below(R, S, T)
    return R.show(), S.show(), T.show()`), gen: '(rand_list(R, R.randint(1, 4)), rand_list(R, R.randint(1, 4)), rand_list(R, R.randint(1, 4)))', ex: ['run([3, 1], [20, 30, 40], [7, 9, 8]) == ([3, 1], [7, 9, 8, 20, 30, 40], [])'] }),
  fn({ en: 'A stream gives 1, 2, 3, …, n. You can `"Push"` the next number onto a stack or, after pushing, `"Pop"` it. Return the list of operations that leaves exactly `target` (strictly increasing) on the stack; stop as soon as it is reached.', hi: 'Stream 1, 2, 3, …, n deti hai. Agla number stack par `"Push"` kar sakte ho, ya push ke baad `"Pop"`. Operations ki wo list return karo jisse stack par bilkul `target` (strictly badhta) bache; milte hi ruk jao.', sig: 'build_with_stack(target, n)',
    sol: c`def build_with_stack(target, n):
    out, number = [], 0
    for want in target:
        number += 1
        while number < want:               # not wanted: push it and take it off again
            out += ["Push", "Pop"]
            number += 1
        out.append("Push")
    return out`, gen: '(lambda n: (sorted(R.sample(range(1, n + 1), R.randint(1, n))), n))(R.randint(1, 9))', ex: ['build_with_stack([1, 2, 3, 4], 4) == [\'Push\', \'Push\', \'Push\', \'Push\']', 'build_with_stack([1, 2], 2) == [\'Push\', \'Push\']'] }),
  fn({ en: 'Keep a record of scores: an integer adds a new score, `"+"` adds the sum of the previous two, `"D"` adds double the previous one, `"C"` cancels the previous score. Return the sum of the final record.', hi: 'Scores ka record rakho: integer naya score jodta hai, `"+"` pichhle do ka jod, `"D"` pichhle ka double, `"C"` pichhla score cancel. Aakhri record ka jod return karo.', sig: 'cal_points(ops)', one: true,
    sol: c`def cal_points(ops):
    record = []
    for op in ops:
        if op == "+":
            record.append(record[-1] + record[-2])
        elif op == "D":
            record.append(2 * record[-1])
        elif op == "C":
            record.pop()
        else:
            record.append(int(op))
    return sum(record)`, gen: '(lambda st: [(lambda k: (st.append(st[0]) if False else None, k)[1])(k) for k in (lambda f: f(f, 0, R.randint(1, 10)))(lambda f, size, left: [] if left == 0 else (lambda op: [op] + f(f, size + (-1 if op == "C" else 1), left - 1))(R.choice([str(R.randint(-9, 9))] * 2 + (["+"] if size >= 2 else []) + (["D", "C"] if size >= 1 else []))))])([0])', ex: ['cal_points([\'-8\', \'D\', \'+\', \'-8\', \'-2\', \'+\', \'+\', \'8\']) == -72', 'cal_points([\'1\', \'D\', \'C\', \'D\', \'0\']) == 3'] }),
  fn({ en: 'You start in the main folder. Each log entry is `"../"` (go up one folder; stay if already at the top), `"./"` (stay) or `"name/"` (go into a folder). Return how many steps up it takes to get back to the main folder at the end.', hi: 'Main folder se shuru. Har log entry `"../"` (ek folder upar; sabse upar ho to wahin), `"./"` (wahin raho) ya `"name/"` (folder ke andar) hai. Ant mein main folder tak wapas aane ke liye kitne kadam upar jaana padega, return karo.', sig: 'min_steps_home(logs)', one: true,
    sol: c`def min_steps_home(logs):
    depth = 0                       # the stack's size is all we need
    for entry in logs:
        if entry == "../":
            depth = max(0, depth - 1)
        elif entry != "./":
            depth += 1
    return depth`, gen: '[R.choice(["../", "./", "a/", "b1/", "c/"]) for _ in range(R.randint(1, 9))]', ex: ['min_steps_home([\'a/\', \'../\', \'b1/\', \'../\', \'c/\', \'a/\', \'c/\']) == 3', 'min_steps_home([\'c/\', \'a/\', \'../\', \'c/\']) == 2'] }),

  h('Practice: building stacks', 'Practice: stacks banana'),
  cls({ name: 'BoundedStack', en: 'A stack with an optional size limit: `BoundedStack(limit=None)`. `push(x)` raises `Full` when the limit is reached; `pop()` and `top()` raise `Empty` when there is nothing. Also `__len__()`. Define both exception classes yourself. **Reserve the memory at the start**: when a limit is given, create a list of that length once and never use `append`/`pop` on it.', hi: 'Optional limit wala stack: `BoundedStack(limit=None)`. Limit par `push(x)` `Full` raise kare; kuch na ho to `pop()` aur `top()` `Empty`. `__len__()` bhi. Dono exception classes khud banao. **Memory shuru mein hi lo**: limit di ho to usi length ki list ek baar banao aur us par `append`/`pop` kabhi mat karo.',
    starter: c`class Empty(Exception):
    pass


class Full(Exception):
    pass


class BoundedStack:
    def __init__(self, limit=None):
        pass

    def __len__(self):
        pass

    def push(self, x):
        pass

    def pop(self):
        pass

    def top(self):
        pass
`,
    sol: c`class Empty(Exception):
    pass


class Full(Exception):
    pass


class BoundedStack:
    def __init__(self, limit=None):
        self._limit = limit
        self._data = [] if limit is None else [None] * limit
        self._n = 0                             # how many slots are in use

    def __len__(self):
        return self._n

    def push(self, x):
        if self._n == self._limit:
            raise Full("the stack is full")
        if self._limit is None and self._n == len(self._data):
            self._data.append(x)
        else:
            self._data[self._n] = x
        self._n += 1

    def pop(self):
        x = self.top()
        self._n -= 1
        self._data[self._n] = None              # forget the item
        return x

    def top(self):
        if self._n == 0:
            raise Empty("the stack is empty")
        return self._data[self._n - 1]`,
    ops: '[[(2,), ("push", 1), ("push", 2), ("push", 3), ("top",), ("pop",), ("pop",), ("pop",), ("__len__",)], [(), ("push", 5), ("push", 6), ("push", 7), ("pop",), ("__len__",)], [(0,), ("push", 1)]]',
    gen: '[R.choice([(), (R.randint(1, 4),)])] + [R.choice([("push", R.randint(0, 9)), ("push", R.randint(0, 9)), ("pop",), ("top",), ("__len__",)]) for _ in range(16)]' }),
  cls({ name: 'LinkedStack', en: 'Build a stack from singly linked nodes with a **header node** that never holds data; the real top is `header.next`. Operations: `push(x)`, `pop()`, `top()` (raise `IndexError` when empty), `__len__()`, and `to_list()` from top to bottom. No Python list for storage.', hi: 'Singly linked nodes se stack banao jisme ek **header node** ho jo kabhi data nahi rakhta; asli top `header.next` hai. Operations: `push(x)`, `pop()`, `top()` (khaali ho to `IndexError`), `__len__()`, aur `to_list()` top se bottom. Storage ke liye Python list nahi.',
    starter: c`class Node:
    def __init__(self, value=None, next=None):
        self.value, self.next = value, next


class LinkedStack:
    def __init__(self):
        self._header = Node()

    def __len__(self):
        pass

    def push(self, x):
        pass

    def pop(self):
        pass

    def top(self):
        pass

    def to_list(self):
        pass
`,
    sol: c`class Node:
    def __init__(self, value=None, next=None):
        self.value, self.next = value, next


class LinkedStack:
    def __init__(self):
        self._header = Node()
        self._n = 0

    def __len__(self):
        return self._n

    def push(self, x):
        self._header.next = Node(x, self._header.next)
        self._n += 1

    def pop(self):
        x = self.top()
        self._header.next = self._header.next.next
        self._n -= 1
        return x

    def top(self):
        if self._header.next is None:
            raise IndexError("empty stack")
        return self._header.next.value

    def to_list(self):
        out, node = [], self._header.next
        while node:
            out.append(node.value)
            node = node.next
        return out`,
    ops: '[[(), ("push", 1), ("push", 2), ("to_list",), ("pop",), ("top",), ("pop",), ("pop",), ("__len__",)]]',
    gen: '[()] + [R.choice([("push", R.randint(0, 9)), ("push", R.randint(0, 9)), ("pop",), ("top",), ("__len__",), ("to_list",)]) for _ in range(16)]' }),
  cls({ name: 'LeakyStack', en: '**Undo with limited memory.** `LeakyStack(limit)` (limit ≥ 1) always accepts a push; when it is full, the **oldest** item at the bottom is thrown away. `push(x)`, `pop()` and `top()` (`None` when empty), `__len__()`. Use a **circular array** with `limit` slots, so every operation is O(1).', hi: '**Kam memory wala undo.** `LeakyStack(limit)` (limit ≥ 1) hamesha push leta hai; bhara ho to neeche ka **sabse purana** item phenk deta hai. `push(x)`, `pop()` aur `top()` (khaali ho to `None`), `__len__()`. `limit` slots wala **circular array** use karo, taaki har operation O(1) ho.', forbid: ['deque', 'append', 'insert'],
    starter: c`class LeakyStack:
    def __init__(self, limit):
        self._slots = [None] * limit

    def __len__(self):
        pass

    def push(self, x):
        pass

    def pop(self):
        pass

    def top(self):
        pass
`,
    sol: c`class LeakyStack:
    def __init__(self, limit):
        self._slots = [None] * limit
        self._next = 0                 # where the next item goes (wraps around)
        self._n = 0

    def __len__(self):
        return self._n

    def push(self, x):
        self._slots[self._next] = x    # when full this overwrites the oldest item
        self._next = (self._next + 1) % len(self._slots)
        self._n = min(self._n + 1, len(self._slots))

    def pop(self):
        if self._n == 0:
            return None
        self._next = (self._next - 1) % len(self._slots)
        self._n -= 1
        return self._slots[self._next]

    def top(self):
        return self._slots[self._next - 1] if self._n else None`,
    ops: '[[(3,), ("push", "a"), ("push", "b"), ("push", "c"), ("push", "d"), ("__len__",), ("pop",), ("pop",), ("pop",), ("pop",), ("push", "e"), ("top",)]]',
    gen: '[(R.randint(1, 4),)] + [R.choice([("push", R.randint(0, 9)), ("push", R.randint(0, 9)), ("pop",), ("top",), ("__len__",)]) for _ in range(20)]' }),
  cls({ name: 'LinkedLeakyStack', en: 'The same leaky behaviour with **linked nodes**: items in a doubly linked list, top at one end, and when there are more than `limit` items the node at the other end is cut off. `push(x)`, `pop()` (`None` when empty), `to_list()` from top to bottom.', hi: 'Wahi leaky vyavhaar **linked nodes** se: items doubly linked list mein, top ek sire par, aur `limit` se zyada items hone par doosre sire ka node kaat do. `push(x)`, `pop()` (khaali ho to `None`), `to_list()` top se bottom.', forbid: ['deque'],
    starter: c`class Node:
    def __init__(self, value):
        self.value, self.above, self.below = value, None, None


class LinkedLeakyStack:
    def __init__(self, limit):
        pass

    def push(self, x):
        pass

    def pop(self):
        pass

    def to_list(self):
        pass
`,
    sol: c`class Node:
    def __init__(self, value):
        self.value, self.above, self.below = value, None, None


class LinkedLeakyStack:
    def __init__(self, limit):
        self._limit, self._n = limit, 0
        self._top = self._bottom = None

    def push(self, x):
        node = Node(x)
        node.below = self._top
        if self._top:
            self._top.above = node
        else:
            self._bottom = node
        self._top = node
        self._n += 1
        if self._n > self._limit:              # leak: drop the oldest node
            self._bottom = self._bottom.above
            self._bottom.below = None
            self._n -= 1

    def pop(self):
        if self._top is None:
            return None
        x = self._top.value
        self._top = self._top.below
        if self._top:
            self._top.above = None
        else:
            self._bottom = None
        self._n -= 1
        return x

    def to_list(self):
        out, node = [], self._top
        while node:
            out.append(node.value)
            node = node.below
        return out`,
    ops: '[[(2,), ("push", 1), ("push", 2), ("push", 3), ("to_list",), ("pop",), ("pop",), ("pop",), ("push", 4), ("to_list",)]]',
    gen: '[(R.randint(1, 4),)] + [R.choice([("push", R.randint(0, 9)), ("push", R.randint(0, 9)), ("pop",), ("to_list",)]) for _ in range(18)]' }),
  cls({ name: 'TwoStacks', en: '**Two stacks in one array.** `TwoStacks(size)`: a red stack grows from the left end, a blue stack from the right end. `push(colour, x)` with colour `"red"` or `"blue"` returns False if the array is completely full, else True; `pop(colour)` and `top(colour)` return `None` if that stack is empty; `count(colour)`. All O(1).', hi: '**Ek array mein do stacks.** `TwoStacks(size)`: red stack left sire se badhta hai, blue right sire se. `push(colour, x)`, colour `"red"` ya `"blue"`, array poora bhara ho to False, warna True; `pop(colour)` aur `top(colour)` wo stack khaali ho to `None`; `count(colour)`. Sab O(1).', forbid: ['append'],
    starter: c`class TwoStacks:
    def __init__(self, size):
        self._data = [None] * size

    def push(self, colour, x):
        pass

    def pop(self, colour):
        pass

    def top(self, colour):
        pass

    def count(self, colour):
        pass
`,
    sol: c`class TwoStacks:
    def __init__(self, size):
        self._data = [None] * size
        self._n = {"red": 0, "blue": 0}

    def _slot(self, colour, depth):
        """The array index of the item number depth (1 = bottom) of that stack."""
        return depth - 1 if colour == "red" else len(self._data) - depth

    def push(self, colour, x):
        if self._n["red"] + self._n["blue"] == len(self._data):
            return False                        # the two tops have met
        self._n[colour] += 1
        self._data[self._slot(colour, self._n[colour])] = x
        return True

    def top(self, colour):
        n = self._n[colour]
        return self._data[self._slot(colour, n)] if n else None

    def pop(self, colour):
        x = self.top(colour)
        if self._n[colour]:
            self._n[colour] -= 1
        return x

    def count(self, colour):
        return self._n[colour]`,
    ops: '[[(3,), ("push", "red", 1), ("push", "blue", 9), ("push", "red", 2), ("push", "blue", 8), ("pop", "blue"), ("pop", "blue"), ("push", "red", 3), ("top", "red"), ("count", "red")]]',
    gen: '[(R.randint(1, 5),)] + [(lambda col: R.choice([("push", col, R.randint(0, 9)), ("push", col, R.randint(0, 9)), ("pop", col), ("top", col), ("count", col)]))(R.choice(["red", "blue"])) for _ in range(18)]' }),
  cls({ name: 'MinStack', en: 'A stack that also knows its smallest item: `push(val)`, `pop()`, `top()`, `getMin()`, all O(1). Idea: store with every item the minimum of everything from it down to the bottom. (The operations are never called on an empty stack.)', hi: 'Stack jo apna sabse chhota item bhi jaanta hai: `push(val)`, `pop()`, `top()`, `getMin()`, sab O(1). Idea: har item ke saath usse bottom tak ka minimum rakho. (Khaali stack par operations nahi bulaye jaate.)',
    starter: c`class MinStack:
    def __init__(self):
        pass

    def push(self, val):
        pass

    def pop(self):
        pass

    def top(self):
        pass

    def getMin(self):
        pass
`,
    sol: c`class MinStack:
    def __init__(self):
        self._s = []                       # pairs (value, smallest value up to here)

    def push(self, val):
        smallest = min(val, self._s[-1][1]) if self._s else val
        self._s.append((val, smallest))

    def pop(self):
        self._s.pop()

    def top(self):
        return self._s[-1][0]

    def getMin(self):
        return self._s[-1][1]`,
    ops: '[[(), (\'push\', 6), (\'getMin\',), (\'push\', 4), (\'getMin\',), (\'push\', -4), (\'getMin\',), (\'push\', 3), (\'getMin\',), (\'push\', -6), (\'getMin\',), (\'push\', -7), (\'getMin\',), (\'push\', 8), (\'getMin\',), (\'pop\',), (\'top\',), (\'getMin\',), (\'pop\',), (\'top\',), (\'getMin\',), (\'push\', -6), (\'getMin\',), (\'push\', -7), (\'getMin\',), (\'push\', 6), (\'getMin\',), (\'push\', -7), (\'getMin\',), (\'push\', -6), (\'getMin\',), (\'push\', -9), (\'getMin\',), (\'push\', 3), (\'getMin\',)]]',
    gen: '(lambda st: [()] + [x for _ in range(16) for x in ([(st.append(1), ("push", R.randint(-9, 9)))[1], ("getMin",)] if len(st) < 2 or R.random() < 0.55 else [(st.pop(), ("pop",))[1], ("top",), ("getMin",)])])([])' }),
  cls({ name: 'MaxStack', en: 'A stack with `push(x)`, `pop()`, `top()`, `peekMax()` and `popMax()`: remove and return the largest value; if it occurs several times, the one nearest the top. An O(n) `popMax` (move items to a second stack and back) is accepted.', hi: '`push(x)`, `pop()`, `top()`, `peekMax()` aur `popMax()` wala stack: sabse badi value hata kar return karo; kai baar ho to top ke sabse paas wali. O(n) `popMax` (items doosre stack par le jaakar wapas) chalega.',
    starter: c`class MaxStack:
    def __init__(self):
        pass

    def push(self, x):
        pass

    def pop(self):
        pass

    def top(self):
        pass

    def peekMax(self):
        pass

    def popMax(self):
        pass
`,
    sol: c`class MaxStack:
    def __init__(self):
        self._s = []                      # pairs (value, largest up to here)

    def push(self, x):
        self._s.append((x, max(x, self._s[-1][1]) if self._s else x))

    def pop(self):
        return self._s.pop()[0]

    def top(self):
        return self._s[-1][0]

    def peekMax(self):
        return self._s[-1][1]

    def popMax(self):
        big, moved = self.peekMax(), []
        while self.top() != big:
            moved.append(self.pop())      # set aside what lies above the maximum
        self.pop()
        while moved:
            self.push(moved.pop())        # push again: their maxima are recalculated
        return big`,
    ops: '[[(), (\'push\', 6), (\'peekMax\',), (\'push\', 4), (\'peekMax\',), (\'push\', 6), (\'peekMax\',), (\'push\', 1), (\'peekMax\',), (\'pop\',), (\'top\',), (\'pop\',), (\'top\',), (\'popMax\',), (\'top\',), (\'push\', 4), (\'peekMax\',), (\'push\', 6), (\'peekMax\',), (\'push\', 4), (\'peekMax\',), (\'pop\',), (\'top\',), (\'push\', 4), (\'peekMax\',), (\'popMax\',), (\'top\',), (\'popMax\',), (\'top\',), (\'push\', 6), (\'peekMax\',), (\'pop\',), (\'top\',)]]',
    gen: '(lambda st: [()] + [x for _ in range(16) for x in ([(st.append(1), ("push", R.randint(0, 6)))[1], ("peekMax",)] if len(st) < 2 or R.random() < 0.55 else [(st.pop(), R.choice([("pop",), ("popMax",)]))[1], ("top",)])])([])' }),
  cls({ name: 'FreqStack', en: '`push(val)` pushes; `pop()` removes and returns the value that is currently **most frequent** in the stack, and among ties the one pushed most recently. Trick: keep one stack per frequency.', hi: '`push(val)` push karta hai; `pop()` wo value hata kar deta hai jo abhi stack mein **sabse zyada baar** hai, barabari mein sabse haal mein push hui. Trick: har frequency ka ek stack rakho.',
    starter: c`class FreqStack:
    def __init__(self):
        pass

    def push(self, val):
        pass

    def pop(self):
        pass
`,
    sol: c`from collections import Counter, defaultdict


class FreqStack:
    def __init__(self):
        self.freq = Counter()
        self.group = defaultdict(list)       # f -> values, in the order they reached frequency f
        self.best = 0

    def push(self, val):
        self.freq[val] += 1
        f = self.freq[val]
        self.group[f].append(val)
        self.best = max(self.best, f)

    def pop(self):
        val = self.group[self.best].pop()
        self.freq[val] -= 1
        if not self.group[self.best]:
            self.best -= 1                   # that value still sits in the group below
        return val`,
    ref: c`from collections import Counter


class FreqStack:
    def __init__(self):
        self.s = []

    def push(self, val):
        self.s.append(val)

    def pop(self):
        c = Counter(self.s)
        m = max(c.values())
        for i in range(len(self.s) - 1, -1, -1):
            if c[self.s[i]] == m:
                return self.s.pop(i)`,
    ops: '[[(), (\'push\', 4), (\'push\', 1), (\'push\', 3), (\'pop\',), (\'push\', 3), (\'push\', 3), (\'pop\',), (\'push\', 3), (\'pop\',), (\'push\', 2), (\'push\', 1), (\'push\', 2), (\'pop\',), (\'push\', 1), (\'pop\',), (\'push\', 4), (\'push\', 4), (\'push\', 4), (\'push\', 4), (\'push\', 1), (\'push\', 2), (\'push\', 2), (\'pop\',), (\'pop\',)]]',
    gen: '(lambda st: [()] + [(st.append(1), ("push", R.randint(1, 4)))[1] if not st or R.random() < 0.6 else (st.pop(), ("pop",))[1] for _ in range(24)])([])', n: 25 }),

  h('Practice: thinking with stacks', 'Practice: stacks se sochna'),
  fn({ en: 'All values are different. Can `popped` be the order in which the values come out if they are pushed in the order `pushed`, with pops allowed at any time? Simulate: push, and pop as long as the top is the next expected value.', hi: 'Saari values alag hain. Agar values `pushed` kram mein push hon aur beech mein kabhi bhi pop kar sako, to kya wo `popped` kram mein nikal sakti hain? Simulate karo: push karo, aur jab tak top agli expected value ho, pop karo.', sig: 'validate_sequences(pushed, popped)',
    sol: c`def validate_sequences(pushed, popped):
    stack, j = [], 0
    for x in pushed:
        stack.append(x)
        while stack and stack[-1] == popped[j]:
            stack.pop()
            j += 1
    return not stack`, ref: c`def validate_sequences(pushed, popped):
    from functools import lru_cache

    @lru_cache(None)
    def go(i, stack, j):
        if j == len(popped):
            return True
        if stack and stack[-1] == popped[j] and go(i, stack[:-1], j + 1):
            return True
        return i < len(pushed) and go(i + 1, stack + (pushed[i],), j)
    return go(0, (), 0)`, gen: '(lambda n: (list(range(n)), R.sample(range(n), n)))(R.randint(1, 5))', n: 40, ex: ['validate_sequences([0, 1, 2, 3, 4], [3, 0, 2, 4, 1]) is False', 'validate_sequences([0, 1, 2], [2, 1, 0]) is True'] }),
  fn({ en: 'Produce all orderings of the numbers 1..n **without recursion**, using your own stack of unfinished orderings: pop one; if it has n numbers, save it, otherwise push it again with every unused number added. Return them sorted.', hi: 'Numbers 1..n ke saare kram **recursion ke bina** banao, adhoore kramon ke apne stack se: ek pop karo; usme n numbers hon to save karo, warna har bacha number jodkar phir push karo. Sorted return karo.', sig: 'orderings(n)', one: true, forbid: ['itertools'],
    sol: c`def orderings(n):
    stack, done = [[]], []
    while stack:
        part = stack.pop()
        if len(part) == n:
            done.append(part)
        else:
            for x in range(1, n + 1):
                if x not in part:
                    stack.append(part + [x])
    return sorted(done)`, ref: c`def orderings(n):
    from itertools import permutations
    return [list(p) for p in permutations(range(1, n + 1))]`, gen: 'R.randint(1, 5)', n: 6, ex: ['orderings(2) == [[1, 2], [2, 1]]', 'len(orderings(4)) == 24'] }),
  fn({ en: 'Sort a stack (given as a list, last item = top) so that the **smallest item is on top**, using only one extra stack and a single variable: pop x; while the top of the helper stack is smaller than x, move it back; push x on the helper. Return the final stack as a list. No `sort`.', hi: 'Stack (list mein, aakhri item = top) ko aise sort karo ki **sabse chhota upar** ho, sirf ek extra stack aur ek variable se: x pop karo; jab tak helper stack ka top x se chhota ho use wapas le jao; x helper par push karo. Aakhri stack list mein return karo. `sort` nahi.', sig: 'sort_stack(stack)', one: true, forbid: ['sort', 'sorted', 'min', 'max'],
    sol: c`def sort_stack(stack):
    helper = []                          # always sorted, smallest on top
    while stack:
        x = stack.pop()
        while helper and helper[-1] < x:
            stack.append(helper.pop())   # smaller items must go above x, so take them off first
        helper.append(x)
    return helper`, ref: c`def sort_stack(stack):
    return sorted(stack, reverse=True)`, gen: 'rand_list(R, nmax=8)', ex: ['sort_stack([3, 1, 2]) == [3, 2, 1]', 'sort_stack([]) == []'] }),
  fn({ en: 'Put x at the **bottom** of a stack (a list, last item = top) using recursion and only `append`/`pop` at the end: take the top off, insert x below the rest, put the top back. Return the stack.', hi: 'x ko stack (list, aakhri item = top) ke **bilkul neeche** rakho, recursion aur sirf ant ke `append`/`pop` se: top hatao, baaki ke neeche x daalo, top wapas rakho. Stack return karo.', sig: 'push_bottom(stack, x)', forbid: ['insert', '+', 'while', 'for'],
    sol: c`def push_bottom(stack, x):
    if not stack:
        stack.append(x)
        return stack
    top = stack.pop()
    push_bottom(stack, x)
    stack.append(top)
    return stack`, gen: '(rand_list(R, nmax=7), R.randint(0, 9))', ex: ['push_bottom([1, 2], 7) == [7, 1, 2]', 'push_bottom([], 5) == [5]'] }),
  fn({ en: 'Repeatedly delete the first digit together with the closest non-digit on its left. The tests always allow this. Return the final string.', hi: 'Baar-baar pehla digit aur uske left ka sabse paas wala non-digit saath mein hatao. Tests mein ye hamesha ho sakta hai. Aakhri string return karo.', sig: 'clear_digits(s)', one: true,
    sol: c`def clear_digits(s):
    kept = []
    for ch in s:
        if ch.isdigit():
            kept.pop()             # the closest letter still there
        else:
            kept.append(ch)
    return "".join(kept)`, gen: '(lambda f: f(f, 0, R.randint(1, 12)))(lambda f, open_, left: "" if left == 0 else (lambda ch: ch + f(f, open_ + (-1 if ch.isdigit() else 1), left - 1))(R.choice("abc" + ("123" if open_ else "")) ))', ex: ['clear_digits(\'cbababac1b3b\') == \'cbababab\'', 'clear_digits(\'cbaacacbaa\') == \'cbaacacbaa\''] }),
  prog({ en: '**Undo and redo.** Read q, then q lines: `type X` appends the word X to the text, `undo` takes back the last change, `redo` repeats an undone change (a new `type` forgets everything that could be redone), `print` shows the words separated by spaces (or `(empty)`). Useless undos and redos do nothing. Two stacks are all you need.', hi: '**Undo aur redo.** q padho, phir q lines: `type X` text mein word X jodta hai, `undo` aakhri badlaav wapas leta hai, `redo` undo kiya badlaav dohraata hai (naya `type` saare redo bhula deta hai), `print` words space se alag dikhata hai (ya `(empty)`). Bekaar undo aur redo kuch nahi karte. Do stacks kaafi hain.',
    sol: c`done, undone = [], []
for _ in range(int(input())):
    cmd = input().split()
    if cmd[0] == "type":
        done.append(cmd[1])
        undone.clear()
    elif cmd[0] == "undo":
        if done:
            undone.append(done.pop())
    elif cmd[0] == "redo":
        if undone:
            done.append(undone.pop())
    else:
        print(" ".join(done) or "(empty)")`, inputs: ['8\ntype I\ntype like\nundo\nprint\nredo\ntype chai\nredo\nprint', '2\nundo\nprint'], gen: '(lambda cs: f"{len(cs) + 1}\\n" + "\\n".join(cs) + "\\nprint")([R.choice(["type " + R.choice(["a", "b", "c"]), "type " + R.choice(["a", "b", "c"]), "undo", "undo", "redo", "print"]) for _ in range(R.randint(1, 12))])' }),
);
