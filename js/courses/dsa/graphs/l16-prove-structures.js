// DSA › Graphs › Prove it with code 2: claims about trees, heaps, tables, sorting and graphs.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, lesson } from '../kit.js';

export default lesson('prove-structures', 'Prove it with code 2: trees, heaps, sorting and graphs', 'Code se saabit karo 2: trees, heaps, sorting aur graphs',
  p(`By now you know the main data structures. Exams and interviews like to ask **"is this always true?"** about them: "A heap read in preorder is sorted, isn't it?", "The order of insertion doesn't matter for an AVL tree, right?", "How bad can quick sort get?"

You can answer such questions in three ways, and each has its own kind of program:

| Question | Program |
|---|---|
| "Is it always true?" | try all small structures, look for a **counterexample** |
| "How bad can it get?" | a **recurrence**: the worst structure of size n is built from the worst smaller ones |
| "Give an example where …" | **construct** it, and let a checker confirm it |

In this lesson you practise all three. Some exercises accept **every** correct construction; the checker tests the property, not one fixed answer.`,
    `Ab tak tum main data structures jaante ho. Exams aur interviews inke baare mein **"kya ye hamesha sach hai?"** poochna pasand karte hain: "Heap ko preorder mein padho to sorted hota hai na?", "AVL tree mein insertion ka kram mayne nahi rakhta, sahi?", "Quick sort kitna bura ho sakta hai?"

Aise sawaalon ka jawab teen tareekon se de sakte ho, har ek ka apna program:

| Sawaal | Program |
|---|---|
| "Kya hamesha sach hai?" | sab chhote structures try karo, **counterexample** dhoondho |
| "Kitna bura ho sakta hai?" | **recurrence**: size n ka sabse bura structure chhote sabse bure walon se banta hai |
| "Example do jahan …" | use **banao**, aur checker se confirm karao |

Is lesson mein teeno ki practice hai. Kuch exercises **har** sahi construction maante hain; checker property test karta hai, ek tay jawab nahi.`),
  ex('Is a heap sorted when you read it in preorder?', 'Kya heap preorder mein padhne par sorted hota hai?', c`from itertools import permutations

def is_heap(a):
    return all(a[(i - 1) // 2] <= a[i] for i in range(1, len(a)))

def preorder(a, i=0):
    if i >= len(a):
        return []
    return [a[i]] + preorder(a, 2 * i + 1) + preorder(a, 2 * i + 2)

heaps = [p for p in permutations(range(1, 8)) if is_heap(p)]
good = [p for p in heaps if preorder(p) == sorted(p)]
print(len(heaps), "heaps with the keys 1..7")
print("sorted in preorder:", good)
bad = next(p for p in heaps if preorder(p) != sorted(p))
print("counterexample:", bad, "gives", preorder(bad))`,
    `- We try all 5040 orders of 1 … 7 and keep the 80 heaps.
- Exactly **one** of them is sorted in preorder. So "always sorted" is wrong, but "can be sorted" is right.
- The counterexample is the friendliest heap of all, 1 2 3 4 5 6 7 level by level: in preorder it is 1 2 4 5 3 6 7.`,
    `- 1 … 7 ke saare 5040 kram try karke 80 heaps rakhte hain.
- Unme se theek **ek** preorder mein sorted hai. Yaani "hamesha sorted" galat, par "sorted ho sakta hai" sahi.
- Counterexample sabse seedha heap hai, level by level 1 2 3 4 5 6 7: preorder mein 1 2 4 5 3 6 7.`),
  ex('How bad can quick sort get? Ask a recurrence', 'Quick sort kitna bura ho sakta hai? Recurrence se poocho', c`from functools import lru_cache

@lru_cache(None)
def fewest(n):
    if n <= 1:
        return 0
    return n - 1 + min(fewest(k) + fewest(n - 1 - k) for k in range(n))

@lru_cache(None)
def most(n):
    if n <= 1:
        return 0
    return n - 1 + max(most(k) + most(n - 1 - k) for k in range(n))

for n in [3, 7, 15, 31, 63]:
    print(n, "best", fewest(n), "worst", most(n), "= n(n-1)/2:", n * (n - 1) // 2)`,
    `- One round compares the pivot with the other n − 1 items. Then k items are on the left and n − 1 − k on the right.
- The best case takes the split with the **smallest** rest, the worst case the split with the **largest**.
- In the worst case one side is always empty: n(n − 1)/2. In the best case the pivot is always in the middle; the numbers grow like n · log₂ n.
- Not a single list was sorted here. The recurrence looks at **all** lists of length n at once.`,
    `- Ek round pivot ko baaki n − 1 items se milata hai. Phir k items left aur n − 1 − k right mein hain.
- Best case **sabse chhote** baaki kaam wala bantwara leta hai, worst case **sabse bade** wala.
- Worst case mein ek taraf hamesha khaali: n(n − 1)/2. Best case mein pivot hamesha beech mein; numbers n · log₂ n ki tarah badhte hain.
- Yahan ek bhi list sort nahi hui. Recurrence length n ki **sab** lists ko ek saath dekhta hai.`),
  quiz(
    mcq('A DFS from any vertex of a **complete** graph with n vertices gives which tree?', 'n vertices wale **complete** graph mein kisi vertex se DFS kaunsa tree deta hai?', [['a path with n − 1 edges', 'n − 1 edges ka path'], ['a star', 'star'], ['a balanced binary tree', 'balanced binary tree']], 0, 'From every vertex there is an unvisited neighbour, so it always goes deeper.', 'Har vertex se koi na koi bina dekha padosi hota hai, isliye hamesha gehra jaata hai.'),
    mcq('And a BFS in the same graph?', 'Aur usi graph mein BFS?', [['a star', 'star'], ['a path', 'path'], ['two levels of equal size', 'barabar size ke do levels']], 0, 'All others are neighbours of the start.', 'Baaki sab shuruaat ke padosi hain.'),
    mcq('Which claim about AVL trees is true?', 'AVL trees ke baare mein kaunsa daava sahi hai?', [['The same keys can give different AVL trees, depending on the order', 'Same keys kram ke hisaab se alag AVL trees de sakti hain'], ['The same keys always give the same AVL tree', 'Same keys hamesha same AVL tree deti hain'], ['Every AVL tree is a complete tree', 'Har AVL tree complete tree hai']], 0, 'You construct such orders below.', 'Aise kram neeche khud banaoge.'),
    mcq('With at most c comparisons, how many of the n! orders can a sorting algorithm get right at most?', 'Zyada se zyada c comparisons se sorting algorithm n! kramon mein se kitne sahi kar sakta hai?', ['2^c', 'c²', 'c!'], 0, 'Each comparison has two answers, so there are at most 2^c different runs, and each run fits only one order.', 'Har comparison ke do jawab hain, isliye zyada se zyada 2^c alag runs, aur har run ek hi kram ke liye sahi.'),
  ),

  h('Trees', 'Trees'),
  fn({ en: 'In a tree every **inner** node has exactly `k` children (k ≥ 1). There are `inner` inner nodes. Return the number of leaves. (Check your formula: for k = 2 there is one more leaf than inner nodes. With inner = 0 the root itself is the only leaf.)', hi: 'Tree mein har **inner** node ke theek `k` children hain (k ≥ 1). `inner` inner nodes hain. Leaves ki ginti return karo. (Formula check: k = 2 par leaves inner nodes se ek zyada. inner = 0 par root khud akeli leaf hai.)', sig: 'leaves_of_full_tree(k, inner)', sol: c`def leaves_of_full_tree(k, inner):
    # every node except the root is a child: k * inner children
    all_nodes = k * inner + 1
    return all_nodes - inner`, gen: '(R.randint(1, 6), R.randint(0, 10**6))', ex: ['leaves_of_full_tree(2, 3) == 4', 'leaves_of_full_tree(3, 2) == 5', 'leaves_of_full_tree(4, 0) == 1'] }),
  fn({ en: '**Deep leaves.** Add up the depths of all **leaves** of a binary tree (nodes may have one child). Return the largest possible sum for n ≥ 1 nodes. The answer grows like n²: a long chain that ends in a bushy part. Let `best[n][k]` be the largest sum for n nodes with k leaves.', hi: '**Gehri leaves.** Binary tree ki sab **leaves** ki depths jodo (node ka ek child bhi ho sakta hai). n ≥ 1 nodes ke liye sabse bada mumkin jod return karo. Jawab n² ki tarah badhta hai: lambi chain jo ghane hisse par khatam hoti hai. `best[n][k]` = n nodes aur k leaves ka sabse bada jod.', sig: 'deepest_leaves_sum_max(n)', one: true, sol: c`from functools import lru_cache

@lru_cache(None)
def best(n, k):
    """largest sum of leaf depths with n nodes and k leaves, -1 if impossible"""
    if n == 1:
        return 0 if k == 1 else -1
    if k < 1 or 2 * k > n + 1:
        return -1
    result = -1
    below = best(n - 1, k)                       # the root has one child
    if below >= 0:
        result = below + k                       # every leaf is one deeper
    for a in range(1, n - 1):                    # two children with a and n-1-a nodes
        for i in range(1, k):
            x, y = best(a, i), best(n - 1 - a, k - i)
            if x >= 0 and y >= 0:
                result = max(result, x + y + k)
    return result

def deepest_leaves_sum_max(n):
    return max(best(n, k) for k in range(1, n + 1))`, cases: '[1, 2, 3, 4, 5, 6, 7, 9, 12, 14, 16]', ex: ['deepest_leaves_sum_max(1) == 0', 'deepest_leaves_sum_max(4) == 4', 'deepest_leaves_sum_max(3) == 2'], hint: ['Making the whole tree one level deeper adds 1 for each leaf, so add k.', 'Poora tree ek level neeche karne par har leaf ke liye 1 judta hai, yaani k jodo.'] }),
  fn({ en: '**The order matters, even here.** Return two different insertion orders (lists) of the **same** keys that lead to **different** AVL trees. The checker inserts them with a normal AVL insertion and compares. (With 3 keys it is impossible. Why?)', hi: '**Yahan bhi kram mayne rakhta hai.** **Same** keys ke do alag insertion kram (lists) return karo jinse **alag** AVL trees banein. Checker unhe normal AVL insertion se daalkar milata hai. (3 keys se namumkin hai. Kyun?)', sig: 'two_avl_orders()', cases: '[()]', mode: `lambda got, want, args: (lambda H: (lambda bal: (lambda ins: (lambda build: len(got) == 2 and sorted(got[0]) == sorted(got[1]) and len(set(got[0])) == len(got[0]) and build(got[0]) != build(got[1]))(lambda ks: __import__("functools").reduce(lambda t, k: ins(ins, t, k), ks, None)))(lambda f, t, k: (None, k, None) if t is None else bal((f(f, t[0], k), t[1], t[2]) if k < t[1] else (t[0], t[1], f(f, t[2], k)))))(lambda t: (lambda d: t if abs(d) < 2 else ((lambda l: ((l[0], l[1], (l[2], t[1], t[2]))))(t[0] if H(H, t[0][0]) >= H(H, t[0][2]) else ((t[0][0], t[0][1], t[0][2][0]), t[0][2][1], t[0][2][2]))) if d > 0 else ((lambda r: (((t[0], t[1], r[0]), r[1], r[2])))(t[2] if H(H, t[2][2]) >= H(H, t[2][0]) else (t[2][0][0], t[2][0][1], (t[2][0][2], t[2][1], t[2][2])))))(H(H, t[0]) - H(H, t[2]))))(lambda f, t: 0 if t is None else 1 + max(f(f, t[0]), f(f, t[2])))`, sol: c`def two_avl_orders():
    return [[2, 1, 3, 4], [3, 2, 4, 1]]`, ref: c`def two_avl_orders():
    return [[2, 1, 3, 4], [3, 2, 4, 1]]`, hint: ['With 4 keys the root can be the 2nd or the 3rd key. Choose orders in which no rotation happens.', '4 keys mein root doosri ya teesri key ho sakti hai. Aise kram chuno jinme koi rotation na ho.'] }),
  fn({ en: '**A rotation in a list is expensive.** A binary tree is stored in a list as in a heap (children of i at 2i + 1 and 2i + 2, `None` = no node). Rotate **left** at the root (the right child exists): the right child comes to the top, the old root becomes its left child. Return `(new list without None at the end, number of nodes that changed their index)`.', hi: '**List mein rotation mehnga hai.** Binary tree heap ki tarah list mein hai (i ke children 2i + 1 aur 2i + 2 par, `None` = node nahi). Root par **left** rotation karo (right child hai): right child upar aata hai, purana root uska left child ban jaata hai. `(nayi list, ant ke None ke bina, kitne nodes ka index badla)` return karo.', sig: 'list_rotate_left(a)', one: true, sol: c`def list_rotate_left(a):
    out = {}                                   # new index -> value
    moved = 0

    def copy(i, j):                            # the subtree at i moves to j
        nonlocal moved
        if i < len(a) and a[i] is not None:
            out[j] = a[i]
            moved += i != j
            copy(2 * i + 1, 2 * j + 1)
            copy(2 * i + 2, 2 * j + 2)

    out[0], out[1] = a[2], a[0]                # the new root and the old root
    moved = 2
    copy(1, 3)                                 # old left subtree
    copy(5, 4)                                 # middle subtree
    copy(6, 2)                                 # right subtree of the new root
    result = [None] * (max(out) + 1)
    for i, x in out.items():
        result[i] = x
    return result, moved`, cases: '[[1, None, 2], [1, 2, 3], [1, 2, 3, 4, 5, 6, 7], [5, 3, 8, None, 4, 7, 9, None, None, None, None, 6]]', ex: ['list_rotate_left([1, None, 2]) == ([2, 1], 2)', 'list_rotate_left([1, 2, 3]) == ([3, 1, None, 2], 3)'], hint: ['Copy whole subtrees with a recursive helper: from index i to index j.', 'Poore subtrees recursive helper se copy karo: index i se index j.'] }),
  fn({ en: '**Red-black, but not AVL.** Return a red-black tree that is **not** an AVL tree, as nested tuples `(colour, key, left, right)` with colour "R" or "B" and `None` for a missing child. Rules: search order, black root, no red child of a red node, the same number of black nodes on every way down to a `None`. Not AVL: at some node the heights of the two sides differ by 2 or more.', hi: '**Red-black, par AVL nahi.** Aisa red-black tree return karo jo AVL tree **nahi** hai, nested tuples `(colour, key, left, right)`, colour "R" ya "B", child na ho to `None`. Rules: search order, black root, red ka red child nahi, `None` tak har raaste par black nodes barabar. AVL nahi: kisi node par dono taraf ki heights mein 2 ya zyada fark.', sig: 'red_black_not_avl()', cases: '[()]', mode: `lambda got, want, args: (lambda keys, black, height, noavl, nored: got[0] == "B" and keys(keys, got) == sorted(set(keys(keys, got))) and black(black, got) is not None and nored(nored, got) and noavl(noavl, height, got))(lambda f, t: [] if t is None else f(f, t[2]) + [t[1]] + f(f, t[3]), lambda f, t: 0 if t is None else (lambda l, r: None if l is None or r is None or l != r or t[0] not in ("R", "B") else l + (t[0] == "B"))(f(f, t[2]), f(f, t[3])), lambda f, t: 0 if t is None else 1 + max(f(f, t[2]), f(f, t[3])), lambda f, hh, t: t is not None and (abs(hh(hh, t[2]) - hh(hh, t[3])) >= 2 or f(f, hh, t[2]) or f(f, hh, t[3])), lambda f, t: t is None or (not (t[0] == "R" and any(ch and ch[0] == "R" for ch in t[2:])) and f(f, t[2]) and f(f, t[3])))`, sol: c`def red_black_not_avl():
    return ("B", 1,
            ("B", 0, None, None),
            ("R", 4,
             ("B", 3, None, None),
             ("B", 6, None, ("R", 7, None, None))))`, hint: ['Make one side as short as possible (only black) and the other as long as possible (red and black in turn).', 'Ek taraf jitni ho sake chhoti (sirf black) aur doosri jitni ho sake lambi (red aur black baari-baari).'] }),

  fn({ en: 'Is the preorder list of a tree ever exactly its **postorder list backwards**? Trees are nested lists `[value, [children]]` with different values. Return `True` if it is so for this tree. Then find out for which shapes it happens. (Can it happen if every inner node has two children?)', hi: 'Kya kisi tree ki preorder list kabhi theek uski **postorder list ulti** hoti hai? Trees nested lists `[value, [children]]` hain, values alag. Is tree ke liye aisa ho to `True`. Phir pata karo kin shapes par hota hai. (Har inner node ke do children hon to ho sakta hai?)', sig: 'pre_is_post_backwards(tree)', one: true, sol: c`def pre_is_post_backwards(tree):
    def pre(t):
        out = [t[0]]
        for child in t[1]:
            out += pre(child)
        return out

    def post(t):
        out = []
        for child in t[1]:
            out += post(child)
        return out + [t[0]]

    return pre(tree) == post(tree)[::-1]`, cases: '[[1, []], [1, [[2, []]]], [1, [[2, [[3, []]]]]], [1, [[2, []], [3, []]]], [1, [[2, [[3, []], [4, []]]]]], [5, [[4, [[3, [[2, [[1, []]]]]]]]]]]', ex: ['pre_is_post_backwards([1, [[2, []]]]) == True', 'pre_is_post_backwards([1, [[2, []], [3, []]]]) == False'], hint: ['Only chains work: with two children, the left one comes first in both lists, so it can\'t come last in one of them.', 'Sirf chains chalti hain: do children hon to left wala dono lists mein pehle aata hai.'] }),
  fn({ en: '**Reading a tree in the mirror.** You know only the lists `pre`, `inside`, `post` (preorder, inorder, postorder) of a binary tree with different values. Return the three lists `(pre, inside, post)` of its **mirror image** (left and right exchanged at every node), without building a tree and without a loop.', hi: '**Tree ko aaine mein padhna.** Alag values wale binary tree ki sirf lists `pre`, `inside`, `post` (preorder, inorder, postorder) pata hain. Uski **mirror image** (har node par left-right badla hua) ki teeno lists `(pre, inside, post)` return karo, tree banaye bina aur loop ke bina.', sig: 'mirror_walks(pre, inside, post)', forbid: ['for', 'while'], cases: '[([1, 2, 4, 5, 3], [4, 2, 5, 1, 3], [4, 5, 2, 3, 1]), ([7], [7], [7]), ([1, 2, 3], [3, 2, 1], [3, 2, 1]), ([1, 2, 3], [1, 2, 3], [3, 2, 1])]', sol: c`def mirror_walks(pre, inside, post):
    # preorder of the mirror: root, right part, left part = postorder of the tree, read backwards
    return post[::-1], inside[::-1], pre[::-1]`, ex: ['mirror_walks([1, 2, 3], [2, 1, 3], [2, 3, 1]) == ([1, 3, 2], [3, 1, 2], [3, 2, 1])'] }),

  h('Heaps and tables', 'Heaps aur tables'),
  fn({ en: 'Among all min-heaps with the keys 1 … n (n ≤ 7), count how many are increasing in **preorder**, how many are increasing in **inorder**, and how many are **decreasing in postorder**. Return the three numbers. For which n are they 0?', hi: '1 … n keys (n ≤ 7) ke sab min-heaps mein se kitne **preorder** mein badhte hain, kitne **inorder** mein badhte hain, aur kitne **postorder mein ghatte** hain, gino. Teeno numbers return karo. Kis n par ye 0 hain?', sig: 'sorted_heap_counts(n)', one: true, sol: c`from itertools import permutations

def walk(a, i, kind):
    if i >= len(a):
        return []
    left, right = walk(a, 2 * i + 1, kind), walk(a, 2 * i + 2, kind)
    if kind == "pre":
        return [a[i]] + left + right
    if kind == "in":
        return left + [a[i]] + right
    return left + right + [a[i]]

def sorted_heap_counts(n):
    up = list(range(1, n + 1))
    pre = inside = post = 0
    for a in permutations(up):
        if all(a[(i - 1) // 2] < a[i] for i in range(1, n)):
            pre += walk(a, 0, "pre") == up
            inside += walk(a, 0, "in") == up
            post += walk(a, 0, "post") == up[::-1]
    return pre, inside, post`, cases: '[1, 2, 3, 4, 5, 6, 7]', ex: ['sorted_heap_counts(7) == (1, 0, 1)', 'sorted_heap_counts(1) == (1, 1, 1)'], hint: ['In a heap with 2 or more nodes the smallest key is the root, but inorder begins at the far left.', '2 ya zyada nodes ke heap mein sabse chhoti key root hai, par inorder sabse left se shuru hota hai.'] }),
  fn({ en: 'Now construct it: for n = 2ᵏ − 1 (a full tree) return the **list** of the min-heap with the keys 1 … n whose **preorder** is 1, 2, 3, …, n.', hi: 'Ab banao: n = 2ᵏ − 1 (full tree) ke liye 1 … n keys wale us min-heap ki **list** return karo jiska **preorder** 1, 2, 3, …, n hai.', sig: 'preorder_heap(n)', one: true, sol: c`def preorder_heap(n):
    a = [0] * n
    next_key = 0

    def fill(i):
        nonlocal next_key
        if i < n:
            next_key += 1
            a[i] = next_key
            fill(2 * i + 1)
            fill(2 * i + 2)

    fill(0)
    return a`, cases: '[1, 3, 7, 15, 31, 1023]', ex: ['preorder_heap(7) == [1, 2, 5, 3, 4, 6, 7]'] }),
  fn({ en: '**A bad idea for a queue.** Mr. Lazy builds a FIFO queue from a priority queue: each new item gets as key the **number of items that are in the queue at that moment** (before adding), and `remove` takes the smallest key (equal keys: the item added last). Return a list of commands, `"add"` or `"remove"`, for which the wrong item comes out at some point.', hi: '**Queue ka bura idea.** Mr. Lazy priority queue se FIFO queue banate hain: har naye item ki key us waqt **queue mein maujood items ki ginti** hai (jodne se pehle), aur `remove` sabse chhoti key leta hai (barabar: jo baad mein juda). `"add"` / `"remove"` commands ki aisi list return karo jisme kabhi galat item nikle.', sig: 'break_lazy_queue()', cases: '[()]', mode: `lambda got, want, args: (lambda st: any([(st["pq"].append((len(st["pq"]), -st["n"], st["n"])), st.__setitem__("n", st["n"] + 1), False)[2] if cmd == "add" else (bool(st["pq"]) and (lambda best: (st["pq"].remove(best), best[2] != min([x[2] for x in st["pq"]] + [best[2]]))[1])(min(st["pq"]))) for cmd in got]))({"pq": [], "n": 0}) and all(x in ("add", "remove") for x in got)`, sol: c`def break_lazy_queue():
    # keys: A gets 0, B gets 1; A leaves; C gets 1 as well; C comes out before B
    return ["add", "add", "remove", "add", "remove"]`, hint: ['The key of a later item must be equal to or smaller than the key of an earlier one that is still waiting. When does the number of items go down?', 'Baad wale item ki key kisi pehle wale ki key se chhoti ya barabar honi chahiye jo abhi khada hai. Items ki ginti kab ghatti hai?'] }),
  fn({ en: '**Why building from below is faster.** For a full heap of height h (levels 0 … h): return `(a, b)`. a = the most swaps when every node sinks from its level to the bottom (a node on level d can sink h − d levels). b = the most swaps when every node **rises** from its level to the top (d levels). Whole numbers, h up to 60. Then compare: a is smaller than the number of nodes!', hi: '**Neeche se banana tez kyun hai.** Height h (levels 0 … h) ke full heap ke liye `(a, b)` return karo. a = sabse zyada swaps jab har node apne level se neeche tak doobta hai (level d ka node h − d levels doob sakta hai). b = sabse zyada swaps jab har node apne level se upar tak **chadhta** hai (d levels). Poore numbers, h 60 tak. Phir milao: a nodes ki ginti se bhi kam hai!', sig: 'sink_or_rise(h)', one: true, sol: c`def sink_or_rise(h):
    sink = sum(2 ** d * (h - d) for d in range(h + 1))
    rise = sum(2 ** d * d for d in range(h + 1))
    return sink, rise`, gen: 'R.randint(0, 60)', ex: ['sink_or_rise(2) == (4, 10)', 'sink_or_rise(0) == (0, 0)'] }),
  fn({ en: 'n different keys are put into a chained hash table with m chains; before a key is added, it is compared with **all keys already in its chain**. Return `(fewest, most)` comparisons in total over all possible hash functions, for huge n and m (no loop over n).', hi: 'n alag keys m chains wali hash table mein daali jaati hain; jodne se pehle key apni chain ki **sab maujood keys** se milayi jaati hai. Sab mumkin hash functions par kul `(sabse kam, sabse zyada)` comparisons return karo, bahut bade n aur m ke liye (n par loop nahi).', sig: 'chain_comparisons(n, m)', forbid: ['for', 'while'], sol: c`def chain_comparisons(n, m):
    def pairs(k):                          # 0 + 1 + ... + (k - 1)
        return k * (k - 1) // 2
    size, extra = divmod(n, m)             # fairest: extra chains with size + 1 keys
    fewest = extra * pairs(size + 1) + (m - extra) * pairs(size)
    return fewest, pairs(n)`, gen: '(R.randint(0, 10**9), R.randint(1, 10**9))', cases: '[(0, 1), (5, 5), (7, 3), (6, 1)]', ex: ['chain_comparisons(7, 3) == (5, 21)', 'chain_comparisons(5, 5) == (0, 10)'], hint: ['A chain that ends with k keys has cost 0 + 1 + … + (k − 1). Spread the keys evenly for the minimum.', 'k keys par khatam chain ka kharcha 0 + 1 + … + (k − 1). Minimum ke liye keys barabar baanto.'] }),
  fn({ en: 'A sorted table (a list) loses entries one after the other. `positions[i]` is the index of the i-th deleted entry in the list **at that moment**. Each deletion moves all later entries one place. Return the total number of moves.', hi: 'Sorted table (list) se entries ek-ek karke hatti hain. `positions[i]` i-vi hatayi entry ka index hai, **us waqt** ki list mein. Har delete baad ki sab entries ko ek jagah khiskata hai. Kul moves return karo.', sig: 'moves_when_deleting(size, positions)', sol: c`def moves_when_deleting(size, positions):
    moves = 0
    for p in positions:
        moves += size - 1 - p
        size -= 1
    return moves`, gen: '(lambda n, k: (n, [R.randrange(n - i) for i in range(k)]))(*(lambda n: (n, R.randint(0, n)))(R.randint(1, 20)))', ex: ['moves_when_deleting(4, [0, 0]) == 5', 'moves_when_deleting(4, [3, 2]) == 0'], hint: ['Always deleting at the front is the worst: about n² / 2 moves. Always at the end: 0.', 'Hamesha aage se delete karna sabse bura: lagbhag n² / 2 moves. Hamesha ant se: 0.'] }),

  h('Sorting', 'Sorting'),
  fn({ en: '**A stability tester.** `sorter(items)` returns the pairs `(key, label)` sorted by key. Return `True` if it was stable on this input: pairs with equal keys are in the same order as in `items`. All pairs are different.', hi: '**Stability tester.** `sorter(items)` pairs `(key, label)` ko key se sort karke deta hai. Is input par stable tha to `True`: barabar key wale pairs usi kram mein hain jaise `items` mein. Sab pairs alag hain.', sig: 'was_stable(sorter, items)', cases: '[(lambda a: sorted(a, key=lambda t: t[0]), [(2, "a"), (1, "b"), (2, "c")]), (lambda a: sorted(a[::-1], key=lambda t: t[0]), [(2, "a"), (1, "b"), (2, "c")]), (lambda a: sorted(a), [(1, "b"), (1, "a")]), (lambda a: sorted(a), [(1, "a"), (1, "b"), (0, "z")]), (lambda a: sorted(a, key=lambda t: t[0], reverse=True)[::-1], [(1, "x"), (1, "y"), (0, "q")]), (lambda a: a, [])]', sol: c`def was_stable(sorter, items):
    result = sorter(list(items))
    place = {pair: i for i, pair in enumerate(items)}
    for a, b in zip(result, result[1:]):
        if a[0] == b[0] and place[a] > place[b]:
            return False
    return True`, ex: ['was_stable(lambda a: sorted(a, key=lambda t: t[0]), [(1, "b"), (1, "a")]) == True', 'was_stable(lambda a: sorted(a), [(1, "b"), (1, "a")]) == False'] }),
  fn({ en: '**The limit of comparing.** Return the largest number of input orders of n different items that an algorithm with at most c comparisons can sort correctly: no more than n! orders exist, and c yes/no answers give at most 2ᶜ different runs. (n up to 200)', hi: '**Comparison ki seema.** n alag items ke kitne input kramon ko zyada se zyada c comparisons wala algorithm sahi sort kar sakta hai, sabse badi ginti return karo: kram n! se zyada nahi, aur c haan/na jawab zyada se zyada 2ᶜ alag runs dete hain. (n 200 tak)', sig: 'orders_within_reach(n, c)', sol: c`import math

def orders_within_reach(n, c):
    return min(math.factorial(n), 2 ** c)`, gen: '(R.randint(1, 200), R.randint(0, 1500))', cases: '[(3, 2), (3, 3), (5, 5)]', ex: ['orders_within_reach(3, 2) == 4', 'orders_within_reach(3, 3) == 6', 'orders_within_reach(5, 5) == 32'] }),
  fn({ en: '**Random quick sort on average.** One round costs n − 1 comparisons; every pivot rank is equally likely. E(0) = E(1) = 0 and E(n) = n − 1 + the average of E(k) + E(n − 1 − k) over k = 0 … n − 1. Return E(n) rounded to 4 digits, for n up to 100,000. (Keep a running sum of the E values.) It stays below 2n·ln n.', hi: '**Random quick sort ka ausat.** Ek round n − 1 comparisons; har pivot rank barabar mumkin. E(0) = E(1) = 0 aur E(n) = n − 1 + k = 0 … n − 1 par E(k) + E(n − 1 − k) ka ausat. E(n) 4 digits tak round karke return karo, n 100,000 tak. (E values ka running sum rakho.) Ye 2n·ln n se kam rehta hai.', sig: 'expected_quick_sort(n)', one: true, mode: 'lambda got, want, args: abs(got - want) <= 1e-3 * max(1, abs(want)) * 0.01', big: '100000', limit: 3, sol: c`def expected_quick_sort(n):
    total = 0.0            # E(0) + ... + E(i - 1)
    value = 0.0
    for i in range(1, n + 1):
        value = i - 1 + 2 * total / i
        total += value
    return round(value, 4)`, gen: 'R.randint(0, 400)', ex: ['abs(expected_quick_sort(3) - 2.6667) < 0.001', 'expected_quick_sort(1) == 0'], hint: ['E(k) and E(n − 1 − k) run over the same values, so the average is 2/n times the sum.', 'E(k) aur E(n − 1 − k) wahi values lete hain, isliye ausat 2/n guna jod hai.'] }),
  fn({ en: '**Insertion sort on average.** Insertion sort needs one swap for each inversion (a pair in the wrong order). Return the **average number of inversions** over all n! orders of n different numbers, as a float, for n up to 10⁶. Find it with a trick: in an order and in the same order read backwards, every pair is an inversion in exactly one of the two.', hi: '**Insertion sort ka ausat.** Insertion sort ko har inversion (galat kram wali jodi) ke liye ek swap chahiye. n alag numbers ke sab n! kramon par **inversions ka ausat** float mein return karo, n 10⁶ tak. Trick: ek kram aur usi kram ko ulta padhne mein, har jodi theek ek mein inversion hai.', sig: 'average_inversions(n)', one: true, mode: 'float', sol: c`def average_inversions(n):
    # n(n-1)/2 pairs, each is an inversion in half of all orders
    return n * (n - 1) / 4`, gen: 'R.randint(1, 10**6)', cases: '[1, 2, 3, 4]', ex: ['average_inversions(2) == 0.5', 'average_inversions(4) == 3.0'] }),
  fn({ en: '**A guaranteed O(n log n) quick sort.** `median(list)` is given and finds the middle element (index (n − 1) // 2 of the sorted list) in O(n) time in every case. Use it as pivot and return the sorted list. The list may contain equal values; no `sort`/`sorted`.', hi: '**Pakka O(n log n) quick sort.** `median(list)` diya hai aur har case mein O(n) mein beech ka element (sorted list ka index (n − 1) // 2) dhoondhta hai. Use pivot banao aur sorted list return karo. Barabar values ho sakti hain; `sort`/`sorted` nahi.', sig: 'quick_sort_by_median(a, median)', forbid: ['sort', 'sorted'], cases: '[(a, lambda b: sorted(b)[(len(b) - 1) // 2]) for a in ([], [3], [2, 1], [5, 5, 5, 1], [9, -3, 4, 4, 0, 7], list(range(200, 0, -1)), [i * 37 % 101 for i in range(300)])]', sol: c`def quick_sort_by_median(a, median):
    if len(a) <= 1:
        return a[:]
    m = median(a)
    less = [x for x in a if x < m]
    same = [x for x in a if x == m]
    more = [x for x in a if x > m]
    return quick_sort_by_median(less, median) + same + quick_sort_by_median(more, median)`, ex: ['quick_sort_by_median([3, 1, 2], lambda b: 2 if len(b) == 3 else b[0]) == [1, 2, 3]'], hint: ['Each side has at most n/2 elements, so there are about log₂ n levels with O(n) work each.', 'Har taraf zyada se zyada n/2 elements, isliye lagbhag log₂ n levels, har ek par O(n) kaam.'] }),
  fn({ en: '**Where does the fast one win?** `slow(n)` and `fast(n)` are step counts. Return the smallest n₀ ≥ 1 such that fast(n) < slow(n) for **all** n from n₀ to `limit`, or `None` if fast loses at `limit`. (Real libraries use insertion sort for small pieces for this reason.)', hi: '**Tez wala kahan jeetta hai?** `slow(n)` aur `fast(n)` steps ki ginti hain. Sabse chhota n₀ ≥ 1 return karo jisse `limit` tak **har** n ke liye fast(n) < slow(n) ho, ya `limit` par fast haare to `None`. (Isi wajah se asli libraries chhote tukdon par insertion sort karti hain.)', sig: 'fast_wins_from(slow, fast, limit)', cases: '[(lambda n: n * n, lambda n: 20 * n, 100), (lambda n: n * n // 2, lambda n: 6 * n * n.bit_length(), 500), (lambda n: n, lambda n: n, 50), (lambda n: 5, lambda n: 1, 10), (lambda n: n * n, lambda n: 30 * n if n % 2 else 10 * n, 80)]', sol: c`def fast_wins_from(slow, fast, limit):
    start = None
    for n in range(limit, 0, -1):         # walk back while fast is better
        if fast(n) >= slow(n):
            break
        start = n
    return start`, ex: ['fast_wins_from(lambda n: n * n, lambda n: 20 * n, 100) == 21'] }),

  fn({ en: '**Better pivots, still quadratic.** Quick sort takes as pivot the median of d fixed items (d odd, d ≥ 1, d ≤ n), so at least d // 2 items land on each side. Finding the pivot is free, a round costs n − 1 comparisons, and pieces with fewer than d items cost m(m − 1)/2 for m items. Return the **worst** total for n items (n ≤ 200). Compare d = 1, 3, 9 with n(n − 1)/2: a constant d makes it cheaper, but it still grows like n².', hi: '**Behtar pivots, phir bhi quadratic.** Quick sort pivot ke liye d fixed items (d odd, d ≥ 1, d ≤ n) ka median leta hai, isliye har taraf kam se kam d // 2 items aate hain. Pivot dhoondhna muft, ek round n − 1 comparisons, aur d se kam items ke tukde m items par m(m − 1)/2. n items (n ≤ 200) ka **worst** total return karo. d = 1, 3, 9 ko n(n − 1)/2 se milao: constant d sasta karta hai, par badhta n² ki tarah hi hai.', sig: 'worst_with_median(n, d)', sol: c`def worst_with_median(n, d):
    half = d // 2
    worst = [0] * (n + 1)
    for m in range(2, n + 1):
        if m < d:
            worst[m] = m * (m - 1) // 2
        else:
            worst[m] = m - 1 + max(worst[k] + worst[m - 1 - k] for k in range(half, m - half))
    return worst[n]`, gen: '(lambda d: (R.randint(d, 60), d))(R.choice([1, 3, 5, 9]))', cases: '[(200, 1), (200, 3), (200, 9), (3, 3)]', ex: ['worst_with_median(10, 1) == 45', 'worst_with_median(3, 3) == 2'], hint: ['k items go left and m − 1 − k right, with k from d // 2 to m − 1 − d // 2.', 'k items left aur m − 1 − k right jaate hain, k d // 2 se m − 1 − d // 2 tak.'] }),

  h('Graphs and memory', 'Graphs aur memory'),
  fn({ en: '**Matrix or lists?** A simple undirected graph is given as sorted neighbour lists (0 … n − 1). A DFS visits everything that can be reached from 0. With a **matrix** it looks at a whole row of n cells for each visited vertex, with **lists** only at the neighbours. Return `(cells looked at, list entries looked at)`.', hi: '**Matrix ya lists?** Simple undirected graph sorted neighbour lists mein (0 … n − 1). DFS 0 se pahunchne layak sab dekhta hai. **Matrix** mein har visited vertex par n cells ki poori row dekhta hai, **lists** mein sirf padosi. `(dekhe gaye cells, dekhi gayi list entries)` return karo.', sig: 'dfs_looks(adj)', one: true, sol: c`def dfs_looks(adj):
    n = len(adj)
    seen = {0}
    stack = [0]
    entries = 0
    while stack:
        u = stack.pop()
        entries += len(adj[u])
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return n * len(seen), entries`, gen: 'rand_graph(R, R.randint(1, 8))', cases: '[[[]], [[1], [0], []]]', ex: ['dfs_looks([[1], [0, 2], [1], []]) == (12, 4)'] }),
  fn({ en: 'Return `(height of the DFS tree, height of the BFS tree)` for a **connected** undirected graph (sorted neighbour lists) started at `s`. The DFS is recursive and takes neighbours in the given order. Try a complete graph and a ring.', hi: '**Connected** undirected graph (sorted neighbour lists) ke liye `s` se shuru `(DFS tree ki height, BFS tree ki height)` return karo. DFS recursive hai aur padosi diye gaye kram mein leta hai. Complete graph aur ring par try karo.', sig: 'search_tree_heights(adj, s)', cases: '[([[]], 0), ([[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]], 0), ([[1, 5], [0, 2], [1, 3], [2, 4], [3, 5], [0, 4]], 2), ([[1, 2, 3, 4], [0], [0], [0], [0]], 0), ([[1, 2, 3, 4], [0], [0], [0], [0]], 3), ([[1, 2], [0, 2, 3], [0, 1, 4], [1], [2, 5], [4]], 0), ([[j for j in range(9) if j != i] for i in range(9)], 4)]', sol: c`from collections import deque

def search_tree_heights(adj, s):
    seen = set()

    def dfs(u):
        seen.add(u)
        height = 0
        for v in adj[u]:
            if v not in seen:
                height = max(height, 1 + dfs(v))
        return height

    dist = {s: 0}
    queue = deque([s])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                queue.append(v)
    return dfs(s), max(dist.values())`, ex: ['search_tree_heights([[1, 2], [0, 2], [0, 1]], 0) == (2, 1)'] }),
  fn({ en: '**Could it be a DFS tree?** `parent` describes a spanning tree of a connected undirected graph (root −1), `edges` are all edges of the graph. In a DFS tree every edge joins a vertex with one of its **ancestors**. Return the sorted list of the edges (as given) that break this rule; an empty list means: yes, it can be a DFS tree.', hi: '**Kya ye DFS tree ho sakta hai?** `parent` connected undirected graph ka spanning tree batata hai (root −1), `edges` graph ke sab edges hain. DFS tree mein har edge kisi vertex ko uske **ancestor** se jodta hai. Jo edges (jaise diye) ye rule todte hain unki sorted list return karo; khaali list ka matlab: haan, ho sakta hai.', sig: 'edges_against_dfs(parent, edges)', sol: c`def edges_against_dfs(parent, edges):
    def is_ancestor(a, v):
        while v != -1:
            if v == a:
                return True
            v = parent[v]
        return False
    return sorted((a, b) for a, b in edges if not is_ancestor(a, b) and not is_ancestor(b, a))`, gen: '(lambda n: (lambda par: (par, sorted({(min(i, par[i]), max(i, par[i])) for i in range(1, n)} | {tuple(sorted(R.sample(range(n), 2))) for _ in range(R.randint(0, 4))})))([-1] + [R.randrange(i) for i in range(1, n)]))(R.randint(2, 8))', ex: ['edges_against_dfs([-1, 0, 0], [(0, 1), (0, 2), (1, 2)]) == [(1, 2)]', 'edges_against_dfs([-1, 0, 1], [(0, 1), (0, 2), (1, 2)]) == []'] }),
  fn({ en: '**Which jumps can an edge make in a BFS?** Run a BFS from `s` and give every reached vertex its level (distance). For each edge u → v that starts at a reached vertex calculate level[v] − level[u]. (In an undirected graph, `directed` = False, every edge counts in both directions.) Return the sorted list of the different values. Look for a pattern: undirected graphs only give −1, 0, 1; directed ones never give more than 1. Why?', hi: '**BFS mein edge kitni chhalaang laga sakta hai?** `s` se BFS chalao aur har pahunche vertex ko uska level (doori) do. Pahunche vertex se shuru har edge u → v ke liye level[v] − level[u] nikaalo. (Undirected graph, `directed` = False, mein har edge dono taraf ginta hai.) Alag values ki sorted list return karo. Pattern dekho: undirected graphs sirf −1, 0, 1 dete hain; directed kabhi 1 se zyada nahi. Kyun?', sig: 'level_jumps(n, edges, directed, s)', sol: c`from collections import deque

def level_jumps(n, edges, directed, s):
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b)
        if not directed:
            adj[b].append(a)
    level = {s: 0}
    queue = deque([s])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if v not in level:
                level[v] = level[u] + 1
                queue.append(v)
    return sorted({level[v] - level[u] for u in level for v in adj[u]})`, gen: '(lambda n: (n, sorted({tuple(R.sample(range(n), 2)) for _ in range(R.randint(0, 10))}), R.choice([True, False]), R.randrange(n)))(R.randint(2, 8))', ex: ['level_jumps(4, [(0, 1), (1, 2), (2, 3), (3, 0)], True, 0) == [-3, 1]', 'level_jumps(4, [(0, 1), (1, 2), (2, 3), (3, 0)], False, 0) == [-1, 1]'], hint: ['If an edge led two levels down, BFS would have found that vertex one level earlier.', 'Edge do level neeche le jaata to BFS us vertex ko ek level pehle hi dhoondh leta.'] }),
  fn({ en: '**A slow way to compress a path.** In a union–find tree the way from x up to the root has `h` edges. Gopal walks up. Each time he arrives at a new vertex that is **not the root**, he puts it on his list (x is on the list from the start) and then changes the parent of **every** vertex on the list to the parent of this vertex. Return `(changes Gopal makes, changes of the normal two-pass method)`; the normal method changes the parent of every vertex on the way once, except the one directly below the root, which already points there. h ≥ 1, up to 10⁹.', hi: '**Path compress karne ka dheema tareeka.** Union–find tree mein x se root tak ka raasta `h` edges ka hai. Gopal upar chalta hai. Har baar jab wo naye vertex par pahunche jo **root nahi** hai, use apni list mein daalta hai (x shuru se list mein hai) aur list ke **har** vertex ka parent is vertex ke parent par kar deta hai. `(Gopal ke badlaav, normal two-pass tareeke ke badlaav)` return karo; normal tareeka raaste ke har vertex ka parent ek baar badalta hai, sivaay root ke theek neeche wale ke, jo pehle se wahan ishaara karta hai. h ≥ 1, 10⁹ tak.', sig: 'gopals_changes(h)', one: true, forbid: ['for', 'while'], sol: c`def gopals_changes(h):
    # new vertices that are not the root: h - 1; the list has 2, 3, ..., h vertices then
    return h * (h + 1) // 2 - 1, h - 1`, cases: '[1, 2, 3, 10, 1000000000]', gen: 'R.randint(1, 1000)', ex: ['gopals_changes(1) == (0, 0)', 'gopals_changes(2) == (2, 1)', 'gopals_changes(3) == (5, 2)'] }),
  fn({ en: 'How many **ordered pairs** (u, v), u ≠ v, are there such that v can be reached from u in a directed graph with n vertices? These are the edges of its transitive closure. (Check with a path of n vertices: n(n − 1)/2, and with a complete binary tree whose edges point down: the sum of all depths.)', hi: 'n vertices ke directed graph mein kitni **ordered jodiyan** (u, v), u ≠ v, hain jinme u se v tak pahunch sakte hain? Yahi uske transitive closure ke edges hain. (n vertices ke path par check: n(n − 1)/2, aur neeche ki taraf edges wale complete binary tree par: sab depths ka jod.)', sig: 'closure_edges(n, edges)', sol: c`def closure_edges(n, edges):
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b)
    total = 0
    for s in range(n):
        seen = {s}
        stack = [s]
        while stack:
            for v in adj[stack.pop()]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
        total += len(seen) - 1
    return total`, gen: '(lambda n: (n, [(R.randrange(n), R.randrange(n)) for _ in range(R.randint(0, 10))]))(R.randint(1, 8))', ex: ['closure_edges(4, [(0, 1), (1, 2), (2, 3)]) == 6', 'closure_edges(3, [(0, 1), (0, 2)]) == 2'] }),
  fn({ en: '**Make Dijkstra sweat.** The usual version pushes `(distance, vertex)` into the heap each time a distance becomes smaller. Return a list of directed edges `(a, b, w)` with w ≥ 1 on the vertices 0 … n − 1 so that a run from 0 makes at least n(n − 1)/2 pushes (without counting the start). At most one edge from a to b.', hi: '**Dijkstra ko paseena.** Aam version har baar distance chhoti hone par `(distance, vertex)` heap mein daalta hai. 0 … n − 1 vertices par directed edges `(a, b, w)`, w ≥ 1, ki list return karo taaki 0 se chalane par kam se kam n(n − 1)/2 pushes hon (shuruaat ke bina). a se b tak zyada se zyada ek edge.', sig: 'many_pushes(n)', one: true, cases: '[2, 3, 5, 10, 25]', mode: `lambda got, want, args: (lambda n: len({(a, b) for a, b, w in got}) == len(got) and all(0 <= a < n and 0 <= b < n and a != b and w >= 1 for a, b, w in got) and (lambda hq: (lambda st: ([None for _ in iter(lambda: bool(st["h"]), False) if (lambda item: item[0] <= st["d"].get(item[1], 10**18) and [(st["d"].__setitem__(b, item[0] + w), hq.heappush(st["h"], (item[0] + w, b)), st.__setitem__("p", st["p"] + 1)) for a, b, w in got if a == item[1] and item[0] + w < st["d"].get(b, 10**18)])(hq.heappop(st["h"])) and False], st["p"] >= n * (n - 1) // 2)[1])({"h": [(0, 0)], "d": {0: 0}, "p": 0}))(__import__("heapq")))(args[0])`, sol: c`def many_pushes(n):
    # vertices are finished in the order 0, 1, 2, ...; each finds a better way to all later ones
    edges = []
    for a in range(n):
        for b in range(a + 1, n):
            # distance of a is a; the offer for b must be better than all earlier offers
            edges.append((a, b, 1 if b == a + 1 else 2 * (n - a) + (b - a)))
    return edges`, hint: ['Let vertex a be finished at distance a, and let it offer each later vertex b a distance that is smaller than all offers before, but still larger than the final one.', 'Vertex a distance a par khatam ho, aur har baad wale vertex b ko aisi distance de jo pehle ke sab offers se chhoti ho, par aakhri se badi.'] }),
  fn({ en: '**Fool Dijkstra.** Dijkstra finishes a vertex when it leaves the heap for the first time and never changes it again. With negative weights that can be wrong. Return `(n, edges)`: a directed graph with vertices 0 … n − 1 and edges `(a, b, w)`, at least one w negative but **no negative cycle**, for which Dijkstra from 0 reports a wrong distance for some vertex.', hi: '**Dijkstra ko dhokha do.** Dijkstra vertex ko tab pakka kar deta hai jab wo pehli baar heap se nikle, aur phir kabhi nahi badalta. Negative weights ke saath ye galat ho sakta hai. `(n, edges)` return karo: vertices 0 … n − 1 aur edges `(a, b, w)` wala directed graph, kam se kam ek w negative par **koi negative cycle nahi**, jisme 0 se Dijkstra kisi vertex ki doori galat bataye.', sig: 'fool_dijkstra()', cases: '[()]', mode: `lambda got, want, args: (lambda n, E: n <= 50 and len(E) <= 200 and any(w < 0 for a, b, w in E) and all(0 <= a < n and 0 <= b < n for a, b, w in E) and (lambda inf: (lambda bf: (lambda ok: ok and (lambda st: ([None for _ in range(n) if (lambda left: left and (lambda u: (st["done"].add(u), [st["d"].__setitem__(b, min(st["d"][b], st["d"][u] + w)) for a, b, w in E if a == u and b not in st["done"]]))(min(left, key=lambda v: st["d"][v])))([v for v in range(n) if v not in st["done"] and st["d"][v] < inf])], st["d"] != bf)[1])({"d": [0] + [inf] * (n - 1), "done": set()}))(all(bf[a] == inf or bf[a] + w >= bf[b] for a, b, w in E)))(__import__("functools").reduce(lambda d, _: [min([d[v]] + [d[a] + w for a, b, w in E if b == v and d[a] < inf]) for v in range(n)], range(n), [0] + [inf] * (n - 1))))(10 ** 15))(got[0], got[1])`, sol: c`def fool_dijkstra():
    # vertex 1 is finished with 2, but the way over 2 costs only 3 - 2 = 1
    return 3, [(0, 1, 2), (0, 2, 3), (2, 1, -2)]`, hint: ['Three vertices are enough: a direct cheap way, and a detour that looks more expensive at first but ends with a negative edge.', 'Teen vertices kaafi hain: ek seedha sasta raasta, aur ek chakkar jo pehle mehnga lagta hai par negative edge par khatam hota hai.'] }),
  fn({ en: '**Will 64 bits ever be full?** A machine writes `per_second` memory cells per second without a break. Return the number of **whole years** (365 days) it needs to write all 2^`bits` cells once. Whole numbers only.', hi: '**Kya 64 bits kabhi bharenge?** Machine bina ruke har second `per_second` memory cells likhti hai. Sab 2^`bits` cells ek baar likhne mein kitne **poore saal** (365 din) lagenge, return karo. Sirf poore numbers.', sig: 'years_to_write(bits, per_second)', sol: c`def years_to_write(bits, per_second):
    return 2 ** bits // (per_second * 365 * 24 * 60 * 60)`, gen: '(R.randint(1, 128), R.randint(1, 10**10))', ex: ['years_to_write(64, 10**9) == 584', 'years_to_write(32, 10**9) == 0'] }),
  fn({ en: '**Searching inside a B-tree node.** A search tree has n ≥ 1 keys; each node has up to d ≥ 2 children, all full, so it needs L levels, where L is the smallest number with dᴸ ≥ n + 1. Return `(L · d, L · ⌈log₂ d⌉)`: the work if a node is searched item by item, and with binary search. Look at the second number for d = 2, 16, 256: it hardly changes. Why?', hi: '**B-tree node ke andar search.** Search tree mein n ≥ 1 keys; har node ke d ≥ 2 tak children, sab bhare, isliye L levels chahiye, jahan L sabse chhota number hai jiske liye dᴸ ≥ n + 1. `(L · d, L · ⌈log₂ d⌉)` return karo: node ko ek-ek karke dekhne ka kaam, aur binary search se. d = 2, 16, 256 par doosra number dekho: lagbhag badalta nahi. Kyun?', sig: 'node_search_work(n, d)', sol: c`def node_search_work(n, d):
    levels, reach = 0, 1
    while reach < n + 1:
        reach *= d
        levels += 1
    return levels * d, levels * (d - 1).bit_length()`, gen: '(R.randint(1, 10**9), R.choice([2, 3, 4, 10, 16, 64, 256, 1000]))', ex: ['node_search_work(255, 16) == (32, 8)', 'node_search_work(1, 2) == (2, 1)'], hint: ['⌈log₂ d⌉ is the number of bits of d − 1. And log_d(n) · log₂(d) = log₂(n).', '⌈log₂ d⌉ d − 1 ke bits ki ginti hai. Aur log_d(n) · log₂(d) = log₂(n).'] }),
  tip(`Whenever you read "it is easy to see that …", write five lines of code and look.`,
    `Jab bhi padho "it is easy to see that …", paanch lines code likho aur dekho.`),
);
