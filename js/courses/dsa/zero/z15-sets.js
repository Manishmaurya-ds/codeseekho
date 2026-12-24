// DSA › Chapter 0 › Sets: unique things, membership, visited places. Choosing the right container.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('zero-sets', '0.15 Sets, and choosing the right container', '0.15 Sets, aur sahi container chunna',
  p(`A **set** is a bag in which every value can be only **once**, and there is no order. Think of a guest list at the door: the only question is "are you on the list?", and the answer comes at once.

\`seen = {3, 8, 5}\`

| Code | Meaning |
|---|---|
| \`s = set()\` | empty set (\`{}\` would be an empty **dict**!) |
| \`set(a)\` | the different values of a list |
| \`s.add(x)\` | put x in (nothing happens if it is there) |
| \`s.remove(x)\`, \`s.discard(x)\` | take out; \`discard\` gives no error if missing |
| \`x in s\` | is x inside? **at once**, for a list it takes up to n steps |
| \`a \\| b\` | union: in a or b |
| \`a & b\` | intersection: in both |
| \`a - b\` | difference: in a but not in b |
| \`a ^ b\` | in exactly one of them |
| \`a <= b\` | is a completely inside b? |

A set has no positions, so \`s[0]\` is an error. For a fixed order use \`sorted(s)\`.`,
    `**Set** ek thaila hai jisme har value sirf **ek baar** ho sakti hai, aur koi kram nahi. Gate par mehmaanon ki list socho: sawaal bas ek, "kya tum list mein ho?", aur jawab turant.

\`seen = {3, 8, 5}\`

| Code | Matlab |
|---|---|
| \`s = set()\` | khaali set (\`{}\` khaali **dict** hota!) |
| \`set(a)\` | list ki alag-alag values |
| \`s.add(x)\` | x daalo (pehle se ho to kuch nahi) |
| \`s.remove(x)\`, \`s.discard(x)\` | nikaalo; \`discard\` na hone par error nahi deta |
| \`x in s\` | kya x andar hai? **turant**, list mein n steps tak |
| \`a \\| b\` | union: a ya b mein |
| \`a & b\` | intersection: dono mein |
| \`a - b\` | difference: a mein par b mein nahi |
| \`a ^ b\` | theek ek mein |
| \`a <= b\` | kya a poora b ke andar hai? |

Set mein positions nahi hoti, isliye \`s[0]\` error hai. Pakka kram chahiye to \`sorted(s)\`.`),
  ex('Set operations', 'Set ke operations', c`python_class = {"Asha", "Ravi", "Bina"}
dsa_class = {"Ravi", "Dev", "Bina"}
print(sorted(python_class & dsa_class))
print(sorted(python_class - dsa_class))
print(sorted(python_class | dsa_class))
nums = [4, 1, 4, 4, 2]
print(len(nums), len(set(nums)), sorted(set(nums)))`,
    `- Bina and Ravi are in both classes, only Asha is in Python but not in DSA.
- \`len(set(nums)) < len(nums)\` means "there is at least one repeated value". A one-line answer to a famous problem.
- We print \`sorted(...)\`, because a set prints its values in an order you can't rely on.`,
    `- Bina aur Ravi dono classes mein hain, sirf Asha Python mein hai par DSA mein nahi.
- \`len(set(nums)) < len(nums)\` ka matlab "kam se kam ek value dohrayi hai". Ek mashhoor problem ka ek line jawab.
- \`sorted(...)\` print karte hain, kyunki set apni values kis kram mein print karega, uspar bharosa nahi.`),
  h('The visited pattern', 'Visited wala pattern'),
  p(`The most important use in DSA: remember **where you have already been**. Without it, a search in a graph or maze would run in circles forever.`,
    `DSA mein sabse zaroori istemaal: yaad rakhna **kahan ja chuke ho**. Iske bina graph ya bhool-bhulaiya mein search hamesha gol-gol ghoomti rahegi.`),
  ex('Does the robot visit a place twice?', 'Kya robot kisi jagah do baar jaata hai?', c`def comes_back(moves):
    x = y = 0
    visited = {(0, 0)}
    for m in moves:
        if m == "R":
            x += 1
        elif m == "L":
            x -= 1
        elif m == "U":
            y += 1
        else:
            y -= 1
        if (x, y) in visited:
            return (x, y)
        visited.add((x, y))
    return None

print(comes_back("RRU"))
print(comes_back("RULD"))`,
    `- A place is a tuple \`(x, y)\`; lists can't be put into a set.
- After every step we ask first, then add. If we added first, the place would always be "already there".
- RULD walks around a square and comes back to the start.`,
    `- Jagah tuple \`(x, y)\` hai; list set mein nahi rakh sakte.
- Har kadam ke baad pehle poochte hain, phir jodte hain. Pehle jodte to jagah hamesha "pehle se" hoti.
- RULD square ka chakkar lagakar shuruaat par wapas aata hai.`),
  h('Which container for which job?', 'Kis kaam ke liye kaunsa container?'),
  p(`This decision is half of DSA. Ask what you need to do **most often**:

| You need… | Use | Example |
|---|---|---|
| order and positions | list | marks in order of roll number |
| a small packet that never changes | tuple | a point, an edge |
| "is x there?" very often, or no repeats | set | visited cells |
| look up something **by** something, count, group | dict | word → count |
| always the last added | list as a stack | undo, brackets |
| always the first added | \`deque\` (part 0.18) | waiting line, BFS |
| always the smallest | \`heapq\` (part 0.18) | next task by priority |`,
    `Ye faisla aadhi DSA hai. Poochho ki **sabse zyada baar** kya karna hai:

| Chahiye… | Use karo | Example |
|---|---|---|
| kram aur positions | list | roll number ke kram mein marks |
| chhota packet jo na badle | tuple | point, edge |
| baar-baar "kya x hai?", ya dohraav nahi | set | visited cells |
| kisi cheez **se** kuch dhoondhna, ginna, group | dict | word → ginti |
| hamesha aakhri joda hua | list, stack ki tarah | undo, brackets |
| hamesha pehla joda hua | \`deque\` (part 0.18) | line, BFS |
| hamesha sabse chhota | \`heapq\` (part 0.18) | priority se agla kaam |`),
  tip(`A classic speed-up: if a loop contains \`if x in some_list\`, turn the list into a set **before** the loop. n · n steps become n steps.`,
    `Speed badhane ka purana nuskha: loop ke andar \`if x in some_list\` ho to loop se **pehle** list ko set bana lo. n · n steps ki jagah n steps.`),

  quiz(
    out('print(len({3, 3, 4}), len(set("banana")))', '2 3', 'Repeats count once: b, a, n.', 'Dohraav ek baar: b, a, n.'),
    out('a = {1, 2, 3}\nb = {3, 4}\nprint(sorted(a & b), sorted(a ^ b))', '[3] [1, 2, 4]', 'In both: 3. In exactly one: 1, 2, 4.', 'Dono mein: 3. Theek ek mein: 1, 2, 4.'),
    mcq('What is `{}`?', '`{}` kya hai?', [['an empty dict', 'khaali dict'], ['an empty set', 'khaali set'], ['an error', 'error']], 0, 'The empty set is `set()`.', 'Khaali set `set()` hai.'),
    mcq('You ask "is x there?" 100,000 times. Best container?', '100,000 baar poochna hai "kya x hai?". Sabse accha container?', ['set', 'list', 'tuple', 'string'], 0, 'A set answers at once; a list searches every time.', 'Set turant jawab deta hai; list har baar dhoondhti hai.'),
    mcq('You must know how often each word occurs. Best container?', 'Har word kitni baar hai, jaanna hai. Sabse accha container?', ['dict', 'set', 'tuple'], 0, 'word → count.', 'word → ginti.'),
    out('s = {5}\ns.add(5)\ns.add(6)\ns.discard(9)\nprint(len(s))', '2', '5 is already there; discarding a missing 9 does nothing.', '5 pehle se hai; na hone wale 9 ko discard karne se kuch nahi.'),
  ),

  h('Practice: sets', 'Practice: sets'),
  fn({ en: 'Return the list without repeated values; each value stays at the place of its **first** appearance. n up to 100,000: use a set to remember.', hi: 'List bina dohraav ke return karo; har value apni **pehli** jagah par rahe. n 100,000 tak: yaad rakhne ke liye set use karo.', sig: 'keep_first(a)', one: true, big: 'list(range(60000)) * 2', limit: 2, sol: c`def keep_first(a):
    seen = set()
    out = []
    for x in a:
        if x not in seen:
            seen.add(x)
            out.append(x)
    return out`, gen: 'rand_list(R, lo=0, hi=6)', ex: ['keep_first([4, 1, 4, 2, 1]) == [4, 1, 2]'] }),
  fn({ en: 'Return a sorted list of the values that are in **all three** lists.', hi: 'Jo values **teeno** lists mein hain unki sorted list return karo.', sig: 'in_all_three(a, b, c)', sol: c`def in_all_three(a, b, c):
    return sorted(set(a) & set(b) & set(c))`, gen: '(rand_list(R, lo=0, hi=6), rand_list(R, lo=0, hi=6), rand_list(R, lo=0, hi=6))', ex: ['in_all_three([1, 2, 3], [2, 3], [3, 2, 9]) == [2, 3]'] }),
  fn({ en: '`invited` and `came` are lists of names. Return a tuple of two sorted lists: who was invited but didn\'t come, and who came without an invitation.', hi: '`invited` aur `came` naamon ki lists hain. Do sorted lists ka tuple return karo: kaun bulaya gaya par nahi aaya, aur kaun bina bulaye aaya.', sig: 'party_check(invited, came)', sol: c`def party_check(invited, came):
    a, b = set(invited), set(came)
    return sorted(a - b), sorted(b - a)`, gen: '(R.sample("abcdef", R.randint(0, 5)), R.sample("abcdef", R.randint(0, 5)))', ex: ['party_check(["Asha", "Ravi"], ["Ravi", "Dev"]) == (["Asha"], ["Dev"])'] }),
  fn({ en: 'Can the word `note` be written with the letters of `magazine` if **every letter may be used again and again**? (Then only the different letters count.)', hi: 'Kya word `note` `magazine` ke letters se likha ja sakta hai agar **har letter baar-baar use ho sakta hai**? (Tab sirf alag letters mayne rakhte hain.)', sig: 'letters_available(note, magazine)', sol: c`def letters_available(note, magazine):
    return set(note) <= set(magazine)`, gen: '(rand_str(R, R.randint(0, 5), "abc"), rand_str(R, R.randint(0, 5), "abcd"))', ex: ['letters_available("noon", "on") == True', 'letters_available("moon", "on") == False'] }),
  fn({ en: 'Return the smallest whole number ≥ 0 that is **not** in the list. Put the list into a set and try 0, 1, 2, …', hi: 'Sabse chhota poora number ≥ 0 return karo jo list mein **nahi** hai. List ko set mein daalo aur 0, 1, 2, … try karo.', sig: 'first_free(a)', one: true, big: 'list(range(100000))', limit: 2, sol: c`def first_free(a):
    taken = set(a)
    n = 0
    while n in taken:
        n += 1
    return n`, gen: 'rand_list(R, lo=0, hi=7)', ex: ['first_free([0, 1, 3]) == 2', 'first_free([5]) == 0'] }),
  fn({ en: 'How many **different** words does the text contain if capitals and the signs `. , ! ?` are ignored?', hi: 'Capital letters aur nishaan `. , ! ?` ko chhod kar text mein kitne **alag** words hain?', sig: 'vocabulary_size(text)', one: true, sol: c`def vocabulary_size(text):
    for sign in ".,!?":
        text = text.replace(sign, " ")
    return len(set(text.lower().split()))`, gen: '" ".join(R.choice(["Heap", "heap,", "tree.", "Tree!", "set", "set?"]) for _ in range(R.randint(0, 8)))', ex: ['vocabulary_size("Think. Code, think!") == 2'] }),
  fn({ en: 'How many **different** cells does the robot stand on (the start counts)? `moves` consists of `U D L R`, the area is unlimited.', hi: 'Robot kitne **alag** cells par khada hota hai (shuruaat bhi gini jaati hai)? `moves` mein `U D L R` hain, jagah ki koi seema nahi.', sig: 'cells_touched(moves)', one: true, sol: c`def cells_touched(moves):
    step = {"U": (0, 1), "D": (0, -1), "L": (-1, 0), "R": (1, 0)}
    x = y = 0
    visited = {(0, 0)}
    for m in moves:
        x += step[m][0]
        y += step[m][1]
        visited.add((x, y))
    return len(visited)`, gen: 'rand_str(R, R.randint(0, 14), "UDLR")', ex: ['cells_touched("RLR") == 2', 'cells_touched("") == 1'] }),
  fn({ en: 'Does the list contain two values whose **difference is exactly** `k` (k ≥ 1)? One walk with a set.', hi: 'Kya list mein do values hain jinka **fark theek** `k` (k ≥ 1) hai? Set ke saath ek chakkar.', sig: 'has_gap(a, k)', sol: c`def has_gap(a, k):
    values = set(a)
    return any(x + k in values for x in values)`, gen: '(rand_list(R), R.randint(1, 6))', ex: ['has_gap([4, 9, 1], 3) == True', 'has_gap([4, 4], 1) == False'] }),
  fn({ en: 'Start with n ≥ 1 and replace it again and again by the **sum of the squares of its digits**. Return `True` if you reach 1, `False` if you run into a circle. A set tells you when a number repeats.', hi: 'n ≥ 1 se shuru karke use baar-baar **digits ke squares ke jod** se badlo. 1 tak pahuncho to `True`, gol chakkar mein phanso to `False`. Number dohraaye to set bata dega.', sig: 'reaches_one(n)', one: true, sol: c`def reaches_one(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        total = 0
        while n > 0:
            total += (n % 10) ** 2
            n //= 10
        n = total
    return n == 1`, gen: 'R.randint(1, 1000)', ex: ['reaches_one(19) == True', 'reaches_one(2) == False'] }),
  fn({ en: 'Return the values that occur in the list **more than once**, as a sorted list, each one time. Use two sets: `seen` and `again`.', hi: 'Jo values list mein **ek se zyada baar** aati hain unki sorted list return karo, har ek ek baar. Do sets use karo: `seen` aur `again`.', sig: 'seen_again(a)', one: true, sol: c`def seen_again(a):
    seen, again = set(), set()
    for x in a:
        if x in seen:
            again.add(x)
        seen.add(x)
    return sorted(again)`, gen: 'rand_list(R, lo=0, hi=5)', ex: ['seen_again([3, 1, 3, 2, 1, 3]) == [1, 3]'] }),
  prog({ en: 'Read `n`, then `n` lines with the clubs of each student (club names separated by spaces, at least one). Print the clubs that **every** student is in, sorted, on one line, or `none`.', hi: '`n` padho, phir `n` lines mein har student ke clubs (naam spaces se alag, kam se kam ek). Jo clubs **har** student ke paas hain unhe sorted ek line mein print karo, ya `none`.', inputs: ['3\nchess music code\nmusic code\ncode music dance', '2\nchess\nmusic'], gen: '(lambda n: f"{n}\\n" + "\\n".join(" ".join(R.sample(["art", "chess", "code", "music"], R.randint(1, 4))) for _ in range(n)))(R.randint(1, 4))', sol: c`n = int(input())
common = set(input().split())
for _ in range(n - 1):
    common &= set(input().split())
print(*sorted(common) if common else ["none"])` }),
  prog({ en: 'A lottery ticket has some numbers (first line); the drawn numbers are on the second line. Print how many hits the ticket has and the numbers that were hit, from small to large: `3 hits: 4 8 15` (or `0 hits:`).', hi: 'Lottery ticket par kuch numbers hain (pehli line); nikle hue numbers doosri line mein. Kitne hits hain aur kaunse numbers, chhote se bade print karo: `3 hits: 4 8 15` (ya `0 hits:`).', inputs: ['4 8 15 16 23\n15 4 9 8', '1\n2'], gen: '" ".join(map(str, R.sample(range(1, 15), R.randint(1, 6)))) + "\\n" + " ".join(map(str, R.sample(range(1, 15), R.randint(1, 6))))', sol: c`ticket = set(map(int, input().split()))
drawn = set(map(int, input().split()))
hits = sorted(ticket & drawn)
print(f"{len(hits)} hits:", *hits)` }),
);
