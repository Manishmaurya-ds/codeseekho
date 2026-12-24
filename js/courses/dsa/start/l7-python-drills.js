// DSA › Getting ready › Python drills: the Python skills DSA code leans on. Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, exIn, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

/** Starter + solution that share a "run" helper used by the checker (for random or generator tasks). */
const withRun = (stub, sol, runner) => ({
  starter: `${stub.trim()}\n\n\n# test helper: leave this part as it is\n${runner.trim()}\n`,
  sol: `${sol.trim()}\n\n\n${runner.trim()}`,
});

export default lesson('python-drills', 'Python drills: ranges, comprehensions, generators and exceptions', 'Python drills: ranges, comprehensions, generators aur exceptions',
  p(`Good DSA code is short because it uses Python's basic tools well. This lesson revises the ones you will meet on every page, from the beginning:

- **range(start, stop, step)**: numbers from start, moving by step, stopping **before** stop.
- **Negative indexes**: \`s[-1]\` is the last item. For a sequence of length n, index −k means n − k.
- **Comprehensions**: build a list in one line, \`[f(x) for x in data if test(x)]\`.
- **Mutable and immutable**: a list can be changed in place; numbers, strings and tuples cannot.
- **Random numbers**: \`randrange(n)\` gives 0..n−1, \`randint(a, b)\` gives a..b with both ends included.
- **Generators**: functions with \`yield\` that hand out values one at a time and pause in between.
- **Exceptions**: \`try\` risky code, \`except\` the error you expect.`,
    `Accha DSA code chhota hota hai kyunki wo Python ke basic tools achhe se use karta hai. Ye lesson unhe shuru se dohraata hai jo har page par milenge:

- **range(start, stop, step)**: start se numbers, step se badhte hue, stop se **pehle** rukte hain.
- **Negative indexes**: \`s[-1]\` aakhri item hai. Length n ki sequence mein index −k ka matlab n − k.
- **Comprehensions**: ek line mein list banao, \`[f(x) for x in data if test(x)]\`.
- **Mutable aur immutable**: list wahin badli ja sakti hai; numbers, strings aur tuples nahi.
- **Random numbers**: \`randrange(n)\` 0..n−1 deta hai, \`randint(a, b)\` a..b dono siron samet.
- **Generators**: \`yield\` wale functions jo values ek-ek karke dete hain aur beech mein ruk jaate hain.
- **Exceptions**: risky code ko \`try\` karo, jis error ki ummeed ho use \`except\` karo.`),

  h('Ranges and comprehensions', 'Ranges aur comprehensions'),
  ex('Reading a range like a sentence', 'Range ko sentence ki tarah padhna', c`print(list(range(5)))            # 0 up to, not including, 5
print(list(range(10, 25, 5)))    # from 10, step 5, before 25
print(list(range(9, 0, -3)))     # going down: stop before 0

squares = [n * n for n in range(1, 6)]
odd_squares = [n * n for n in range(1, 6) if n % 2 == 1]
print(squares, odd_squares, sum(squares))

word = "python"
print(word[-1], word[len(word) - 1], word[-6], word[0])`,
    `- \`range(9, 0, -3)\` gives 9, 6, 3. The next value would be 0, and stop is never included.
- Read a comprehension from the middle: "for n in 1..5, if n is odd, give me n × n".
- \`sum(...)\` can add the values directly, so many loops become one line.
- \`word[-1]\` and \`word[len(word) - 1]\` are the same character: −k means "k from the end".`,
    `- \`range(9, 0, -3)\` 9, 6, 3 deta hai. Agli value 0 hoti, aur stop kabhi shaamil nahi hota.
- Comprehension ko beech se padho: "1..5 ke har n ke liye, agar n odd hai, n × n do".
- \`sum(...)\` values seedhe jod sakta hai, isliye kai loops ek line ban jaate hain.
- \`word[-1]\` aur \`word[len(word) - 1]\` ek hi character hain: −k matlab "aakhir se k-va".`),

  h('Changing a list inside a function', 'Function ke andar list badalna'),
  ex('Why one version works and the other does not', 'Ek version kyun chalta hai aur doosra nahi', c`def raise_all(prices, factor):
    for i in range(len(prices)):
        prices[i] = prices[i] * factor     # puts a new number into the list's slot i

def raise_wrong(prices, factor):
    for p in prices:
        p = p * factor                     # only moves the name p to a new number

a = [10, 20, 30]
raise_all(a, 2)
print(a)
b = [10, 20, 30]
raise_wrong(b, 2)
print(b)`,
    `- \`prices\` and \`a\` are two names for the same list. Assigning to \`prices[i]\` changes a slot **inside** that list, so the caller sees it.
- In the wrong version, \`p\` is just a name tag for the current number. \`p = p * factor\` ties the tag to a new number; the list slot still holds the old one.
- Rule: to change a list, assign to \`list[i]\` (or use its methods), never to the loop variable.`,
    `- \`prices\` aur \`a\` ek hi list ke do naam hain. \`prices[i]\` mein value daalna us list ke **andar** ka slot badalta hai, isliye bulane wale ko dikhta hai.
- Galat version mein \`p\` bas current number ka name tag hai. \`p = p * factor\` tag ko naye number se baandhta hai; list ka slot purana hi rehta hai.
- Niyam: list badalni ho to \`list[i]\` mein daalo (ya uske methods use karo), loop variable mein kabhi nahi.`),

  h('Generators: values one at a time', 'Generators: values ek-ek karke'),
  p(`A normal function returns once and forgets everything. A **generator** uses \`yield\`: it gives one value, **pauses** with all its variables kept, and continues when the next value is asked for. So it can describe a huge (even endless) series without storing it.

Reading a generator: put it in a \`for\` loop, or call \`next(g)\` for a single value. When it finishes, \`for\` stops by itself, while \`next\` raises \`StopIteration\`.`,
    `Aam function ek baar return karta hai aur sab bhool jaata hai. **Generator** \`yield\` use karta hai: ek value deta hai, apne saare variables sambhaal kar **ruk** jaata hai, aur agli value maangne par aage badhta hai. Isliye wo bahut badi (yahan tak ki endless) series ko store kiye bina bata sakta hai.

Generator padhna: use \`for\` loop mein rakho, ya ek value ke liye \`next(g)\` bulao. Khatam hone par \`for\` khud rukta hai, jabki \`next\` \`StopIteration\` deta hai.`),
  ex('Even numbers forever, and a pair of divisors at a time', 'Hamesha even numbers, aur ek baar mein divisors ki jodi', c`def evens():
    n = 0
    while True:            # endless, but it only runs when somebody asks
        yield n
        n += 2

g = evens()
print(next(g), next(g), next(g))

def divisor_pairs(n):
    d = 1
    while d * d <= n:      # stop at the square root
        if n % d == 0:
            yield d, n // d
        d += 1

print(list(divisor_pairs(36)))`,
    `- The first \`next(g)\` runs until \`yield 0\` and pauses. The second continues after the yield: n becomes 2, and so on.
- Divisors come in pairs: if d divides n, so does n // d. One of the two is at most √n, so checking up to the square root is enough. For n = 10⁶ that is 1000 steps instead of a million.
- 36 = 6 × 6 gives the pair (6, 6): remember that case when you want each divisor only once.`,
    `- Pehla \`next(g)\` \`yield 0\` tak chalkar rukta hai. Doosra yield ke baad se aage badhta hai: n 2 banta hai, aur aise hi.
- Divisors jodiyon mein aate hain: d agar n ko divide kare to n // d bhi karega. Dono mein se ek zyada se zyada √n hai, isliye square root tak dekhna kaafi hai. n = 10⁶ ke liye dus lakh ki jagah 1000 kadam.
- 36 = 6 × 6 jodi (6, 6) deta hai: jab har divisor ek hi baar chahiye ho to ye case yaad rakhna.`),

  h('Exceptions: planning for things that go wrong', 'Exceptions: gadbad ki taiyaari'),
  exIn('Handling bad input without crashing', 'Galat input ko crash hue bina sambhaalna', '12\nabc\n0\n', c`def share(total, text):
    try:
        people = int(text)            # may raise ValueError
        return total // people        # may raise ZeroDivisionError
    except ValueError:
        return "please type a number"
    except ZeroDivisionError:
        return "nobody to share with"

while True:
    try:
        line = input()
    except EOFError:                  # no more input lines
        break
    print(line, "->", share(60, line))`,
    `- Code in \`try\` runs normally until something raises. Python then jumps to the first matching \`except\` and continues after it.
- Catch the **specific** error you expect. A bare \`except:\` also hides your own typing mistakes.
- \`input()\` raises \`EOFError\` when the input has ended. That is the standard way to read "all remaining lines".`,
    `- \`try\` ka code normal chalta hai jab tak kuch raise na ho. Phir Python pehle milte \`except\` par jaata hai aur uske baad aage badhta hai.
- Wahi **khaas** error pakdo jiski ummeed hai. Khaali \`except:\` tumhari apni typing galtiyan bhi chhupa deta hai.
- Input khatam hone par \`input()\` \`EOFError\` deta hai. "Saari bachi lines" padhne ka yahi aam tareeka hai.`),
  tip(`To check code that uses random numbers, run it thousands of times and look at the **counts**: every allowed result should appear, and about equally often.`,
    `Random numbers wale code ko jaanchne ke liye use hazaaron baar chalao aur **counts** dekho: har allowed result aana chahiye, aur lagbhag barabar baar.`),
  warn(`Integer checks with division can surprise you: \`-7 // 2\` is −4 (rounded down), and \`-7 % 2\` is 1. Python's \`%\` always has the sign of the divisor.`,
    `Division wale integer checks chaunka sakte hain: \`-7 // 2\` −4 hai (neeche round), aur \`-7 % 2\` 1 hai. Python ke \`%\` ka sign hamesha divisor ka hota hai.`),

  quiz(
    mcq('For a string s of length n, which index is the same as s[-k] (1 ≤ k ≤ n)?', 'Length n ki string s mein s[-k] (1 ≤ k ≤ n) kis index ke barabar hai?', ['n - k', 'k - n', 'n - k - 1', 'k'], 0, 's[-1] is s[n-1], s[-n] is s[0].', 's[-1] yaani s[n-1], s[-n] yaani s[0].'),
    out('print(list(range(20, 60, 10)))', '[20, 30, 40, 50]', '60 is the stop, so it is not included.', '60 stop hai, isliye shaamil nahi.'),
    out('print(list(range(4, -5, -4)))', '[4, 0, -4]', 'Going down by 4 while the value is greater than −5.', '4-4 ghatte hue jab tak value −5 se badi hai.'),
    out('print([i * (i + 1) for i in range(5)])', '[0, 2, 6, 12, 20]', 'i times the next number.', 'i guna agla number.'),
    out('print([2 ** k for k in range(6)])', '[1, 2, 4, 8, 16, 32]', 'Powers of two start at 2⁰ = 1.', 'Do ki powers 2⁰ = 1 se shuru hoti hain.'),
    out('data = [1, 2, 3]\nfor v in data:\n    v = v * 10\nprint(data)', '[1, 2, 3]', 'Reassigning the loop variable never changes the list.', 'Loop variable ko nayi value dene se list nahi badalti.'),
    out('def grow(items):\n    items.append(0)\nx = [5]\ngrow(x)\ngrow(x)\nprint(x)', '[5, 0, 0]', 'The function changes the same list object the caller owns.', 'Function wahi list object badalta hai jo bulane wale ka hai.'),
    mcq('What does `yield` do that `return` does not?', '`yield` aisa kya karta hai jo `return` nahi?', [['Gives a value and pauses, keeping all variables', 'Value deta hai aur ruk jaata hai, saare variables sambhaal kar'], ['Prints the value', 'Value print karta hai'], ['Ends the program', 'Program khatam karta hai']], 0, 'The function continues from the same line at the next request.', 'Agli maang par function usi line se aage badhta hai.'),
    mcq('Which one can give the value 6: randrange(6) or randint(1, 6)?', 'Value 6 kaun de sakta hai: randrange(6) ya randint(1, 6)?', [['Only randint(1, 6)', 'Sirf randint(1, 6)'], ['Only randrange(6)', 'Sirf randrange(6)'], ['Both', 'Dono']], 0, 'randrange stops before its limit; randint includes both ends.', 'randrange limit se pehle rukta hai; randint dono sire leta hai.'),
    mcq('Reversing a list with a loop that swaps ends takes how many swaps for n items?', 'Siron ko swap karke list ulatne mein n items ke liye kitne swaps?', ['n // 2', 'n', 'n²', '2n'], 0, 'Each swap fixes two items; the middle one (if any) stays. list.reverse() does the same work.', 'Har swap do items theek karta hai; beech wala (ho to) wahin rehta hai. list.reverse() bhi yahi karta hai.'),
  ),

  h('Practice: numbers and loops', 'Practice: numbers aur loops'),
  fn({ en: 'A tray holds `size` eggs. Return `True` if `eggs` eggs fill trays completely, with none left over. A tray of size 0 can only be "filled" by 0 eggs.', hi: 'Ek tray mein `size` ande aate hain. Agar `eggs` ande trays poori bhar dein aur ek bhi na bache to `True`. Size 0 ki tray sirf 0 andon se "bhar" sakti hai.', sig: 'fills_trays(eggs, size)', hint: ['The remainder tells you what is left over. Handle size 0 first.', 'Remainder batata hai kya bacha. Size 0 ko pehle sambhaalo.'],
    sol: c`def fills_trays(eggs, size):
    if size == 0:
        return eggs == 0
    return eggs % size == 0`, gen: '(R.randint(0, 40), R.randint(0, 9))', ex: ['fills_trays(30, 6) is True', 'fills_trays(31, 6) is False', 'fills_trays(5, 0) is False'] }),
  fn({ en: 'Decide whether a non-negative integer k is even **without** `*`, `/` or `%`. (Look at the last bit, or at the last digit.)', hi: 'Non-negative integer k even hai ya nahi, `*`, `/` ya `%` **ke bina** batao. (Aakhri bit ya aakhri digit dekho.)', sig: 'is_even_plain(k)', one: true, forbid: ['*', '/', '%', 'divmod'], hint: ['str(k)[-1] is the last digit; k & 1 is the last bit.', 'str(k)[-1] aakhri digit hai; k & 1 aakhri bit.'],
    sol: c`def is_even_plain(k):
    return str(k)[-1] in "02468"      # k & 1 == 0 works as well`, gen: 'R.randint(0, 10**6)', ex: ['is_even_plain(14) is True', 'is_even_plain(7) is False', 'is_even_plain(0) is True'] }),
  fn({ en: 'Return the coldest and the hottest temperature of a non-empty list as a tuple `(low, high)`, in **one** loop and without `min`, `max` or sorting.', hi: 'Non-empty list ka sabse thanda aur sabse garam temperature tuple `(low, high)` mein return karo, **ek** loop mein aur `min`, `max` ya sorting ke bina.', sig: 'low_high(temps)', one: true, forbid: ['min', 'max', 'sorted', 'sort'],
    sol: c`def low_high(temps):
    low = high = temps[0]
    for t in temps:
        if t < low:
            low = t
        elif t > high:
            high = t
    return low, high`, gen: 'rand_list(R, R.randint(1, 9))', ex: ['low_high([21, 35, 18, 30]) == (18, 35)', 'low_high([7]) == (7, 7)'] }),
  fn({ en: 'Square rugs have sides 1, 2, 3, … up to **but not including** n metres, one of each. Return their total area, using a loop.', hi: 'Chaukor rugs ki bhujaayein 1, 2, 3, … n metre se **pehle** tak hain, har ek ka ek. Unka kul area loop se return karo.', sig: 'rug_area(n)', one: true,
    sol: c`def rug_area(n):
    total = 0
    for side in range(1, n):
        total += side * side
    return total`, gen: 'R.randint(1, 60)', ex: ['rug_area(4) == 14', 'rug_area(1) == 0'] }),
  fn({ en: 'The same total area of rugs with sides 1..n−1, but as a **single expression**: `sum` with a comprehension. (`+=` and `append` are not allowed.)', hi: 'Bhujaayein 1..n−1 wale rugs ka wahi kul area, lekin **ek hi expression** mein: `sum` aur comprehension. (`+=` aur `append` mana hain.)', sig: 'rug_area_short(n)', one: true, forbid: ['+=', 'append', 'while'],
    sol: c`def rug_area_short(n):
    return sum(side * side for side in range(1, n))`, gen: 'R.randint(1, 60)', ex: ['rug_area_short(4) == 14'] }),
  fn({ en: 'Now only the rugs with an **odd** side are bought (sides 1, 3, 5, … below n). Return the total area with a loop.', hi: 'Ab sirf **odd** bhuja wale rugs khareede (bhujaayein 1, 3, 5, … n se kam). Kul area loop se return karo.', sig: 'odd_rug_area(n)', one: true,
    sol: c`def odd_rug_area(n):
    total = 0
    side = 1
    while side < n:
        total += side * side
        side += 2
    return total`, gen: 'R.randint(1, 60)', ex: ['odd_rug_area(6) == 35', 'odd_rug_area(1) == 0'] }),
  fn({ en: 'The odd-rug total again, in one expression. Use the step of `range` instead of an `if`.', hi: 'Odd rugs ka jod phir se, ek expression mein. `if` ki jagah `range` ka step use karo.', sig: 'odd_rug_area_short(n)', one: true, forbid: ['+=', 'append', 'while', 'if'],
    sol: c`def odd_rug_area_short(n):
    return sum(side * side for side in range(1, n, 2))`, gen: 'R.randint(1, 60)', ex: ['odd_rug_area_short(6) == 35'] }),
  prog({ en: 'Read a positive integer. Print how many times it can be divided by 2 (keeping the fraction) before the value becomes **less than 2**. Example: 10 → 5 → 2.5 → 1.25 is 3 times.', hi: 'Ek positive integer padho. Print karo ki use 2 se (fraction rakhte hue) kitni baar divide karna padta hai jab tak value **2 se kam** na ho. Example: 10 → 5 → 2.5 → 1.25 yaani 3 baar.',
    sol: c`x = float(input())
times = 0
while x >= 2:
    x /= 2
    times += 1
print(times)`, inputs: ['10', '2', '1', '64'], gen: 'str(R.randint(1, 10**6))' }),

  h('Practice: indexes, ranges and comprehensions', 'Practice: indexes, ranges aur comprehensions'),
  fn({ en: 'A sequence has length n and `k` is a valid index, maybe negative (−n ≤ k < n). Return the equivalent index that is ≥ 0.', hi: 'Sequence ki length n hai aur `k` valid index hai, shayad negative (−n ≤ k < n). Barabar wala index jo ≥ 0 ho, return karo.', sig: 'positive_index(n, k)',
    sol: c`def positive_index(n, k):
    return k if k >= 0 else n + k`, gen: '(lambda n: (n, R.randint(-n, n - 1)))(R.randint(1, 20))', ex: ['positive_index(6, -1) == 5', 'positive_index(6, -6) == 0', 'positive_index(6, 2) == 2'] }),
  fn({ en: 'Given a list of at least two evenly spaced different integers (going up or down), return a tuple `(start, stop, step)` such that `list(range(start, stop, step))` gives exactly that list. Any correct stop is accepted.', hi: 'Kam se kam do alag, barabar doori wale integers ki list (badhti ya ghatti) di hai. Tuple `(start, stop, step)` return karo jisse `list(range(start, stop, step))` bilkul wahi list de. Koi bhi sahi stop chalega.', sig: 'range_for(values)', one: true, mode: 'lambda g, w, a: isinstance(g, tuple) and len(g) == 3 and list(range(*g)) == a[0]', hint: ['step is the difference of the first two values; stop is last + step.', 'step pehli do values ka farak hai; stop = aakhri + step.'],
    sol: c`def range_for(values):
    step = values[1] - values[0]
    return values[0], values[-1] + step, step`, gen: '(lambda s, d, n: [s + d * i for i in range(n)])(R.randint(-20, 20), R.choice([-7, -3, -2, -1, 1, 2, 5, 10]), R.randint(2, 8))', ex: ['list(range(*range_for([15, 25, 35]))) == [15, 25, 35]', 'list(range(*range_for([6, 3, 0, -3]))) == [6, 3, 0, -3]'] }),
  fn({ en: 'Return `[1, b, b², …]` with `count` terms, using a comprehension.', hi: 'Comprehension se `[1, b, b², …]` return karo, `count` terms ke saath.', sig: 'power_list(b, count)', forbid: ['append'],
    sol: c`def power_list(b, count):
    return [b ** k for k in range(count)]`, gen: '(R.randint(-3, 5), R.randint(0, 9))', ex: ['power_list(3, 4) == [1, 3, 9, 27]', 'power_list(2, 0) == []'] }),
  fn({ en: 'Return the first `count` **rectangle numbers** 1×2, 2×3, 3×4, … using a comprehension.', hi: 'Comprehension se pehle `count` **rectangle numbers** 1×2, 2×3, 3×4, … return karo.', sig: 'rectangle_numbers(count)', one: true, forbid: ['append'],
    sol: c`def rectangle_numbers(count):
    return [k * (k + 1) for k in range(1, count + 1)]`, gen: 'R.randint(0, 20)', ex: ['rectangle_numbers(4) == [2, 6, 12, 20]'] }),
  fn({ en: 'Return the list of letters from `first` to `last` (both included), using `ord` and `chr` in a comprehension. Don\'t type the alphabet.', hi: '`first` se `last` (dono shaamil) tak ke letters ki list, comprehension mein `ord` aur `chr` se. Alphabet type mat karo.', sig: 'letters_between(first, last)', forbid: ['append', 'string', 'abcdef'],
    sol: c`def letters_between(first, last):
    return [chr(code) for code in range(ord(first), ord(last) + 1)]`, gen: '(lambda a, b: (chr(min(a, b)), chr(max(a, b))))(R.randint(97, 122), R.randint(97, 122))', ex: ['letters_between("p", "s") == ["p", "q", "r", "s"]', 'len(letters_between("a", "z")) == 26'] }),
  fn({ en: 'Return a new list with the items in the opposite order, using a loop with indexes. No `reversed`, `.reverse()` or slicing with step −1.', hi: 'Items ulte kram wali nayi list return karo, indexes wale loop se. `reversed`, `.reverse()` ya step −1 slicing nahi.', sig: 'backwards(items)', one: true, forbid: ['reversed', 'reverse', '::'],
    sol: c`def backwards(items):
    out = []
    for i in range(len(items) - 1, -1, -1):
        out.append(items[i])
    return out`, gen: 'rand_list(R)', ex: ['backwards([1, 2, 3]) == [3, 2, 1]', 'backwards([]) == []'] }),
  fn({ en: 'A shop needs every price changed by the same factor. Change the list **in place** (return nothing).', hi: 'Dukaan ko har price ek hi factor se badalni hai. List ko **wahin** badlo (kuch return mat karo).', sig: 'rescale(prices, factor)', mutate: 0,
    sol: c`def rescale(prices, factor):
    for i in range(len(prices)):
        prices[i] *= factor`, gen: '(rand_list(R, R.randint(1, 8), lo=1, hi=50), R.randint(2, 5))', ex: ['rescale([10, 25], 3) == [30, 75]'] }),
  fn({ en: 'Return the list of products `[a[0]*b[0], a[1]*b[1], …]` for two lists of the same length. Use `zip`.', hi: 'Barabar length ki do lists ke liye products ki list `[a[0]*b[0], a[1]*b[1], …]` return karo. `zip` use karo.', sig: 'line_totals(quantity, price)',
    sol: c`def line_totals(quantity, price):
    return [q * p for q, p in zip(quantity, price)]`, gen: '(lambda n: (rand_list(R, n), rand_list(R, n)))(R.randint(0, 8))', ex: ['line_totals([2, 1, 4], [10, 99, 5]) == [20, 99, 20]'] }),
  fn({ en: 'The **p-length** of a list of numbers v is (|v₁|ᵖ + |v₂|ᵖ + …)^(1/p). With p = 2 it is the ordinary straight-line length. Write `vector_length(v, p=2)` with p = 2 as the **default** value.', hi: 'Numbers ki list v ki **p-length** (|v₁|ᵖ + |v₂|ᵖ + …)^(1/p) hai. p = 2 par ye aam seedhi length hai. `vector_length(v, p=2)` likho, p = 2 **default** value ho.', sig: 'vector_length(v, p=2)', mode: 'float',
    sol: c`def vector_length(v, p=2):
    return sum(abs(x) ** p for x in v) ** (1 / p)`, gen: 'R.choice([(rand_list(R, R.randint(1, 5), lo=-9, hi=9),), (rand_list(R, R.randint(1, 5), lo=-9, hi=9), R.randint(1, 4))])', ex: ['round(vector_length([6, 8]), 6) == 10.0', 'round(vector_length([3, -4], 1), 6) == 7.0'] }),

  h('Practice: pairs and words', 'Practice: jodiyan aur words'),
  fn({ en: 'Return `True` if two items at **different positions** have an **odd product**. (Think: when is a product odd?)', hi: 'Agar **alag positions** ke do items ka **product odd** ho to `True`. (Socho: product odd kab hota hai?)', sig: 'has_odd_product(nums)', one: true, hint: ['A product is odd only if both numbers are odd.', 'Product tabhi odd hai jab dono numbers odd hon.'],
    sol: c`def has_odd_product(nums):
    odd = 0
    for x in nums:
        if x % 2 == 1:
            odd += 1
            if odd == 2:
                return True
    return False`, ref: c`def has_odd_product(nums):
    return any(nums[i] * nums[j] % 2 == 1 for i in range(len(nums)) for j in range(i))`, gen: 'rand_list(R, lo=0, hi=9, nmax=5)', ex: ['has_odd_product([2, 7, 4, 5]) is True', 'has_odd_product([2, 7, 4]) is False'] }),
  fn({ en: 'Count the vowels (a, e, i, o, u in either case) in a string.', hi: 'String mein vowels (a, e, i, o, u, chhote ya bade) gino.', sig: 'count_vowels(text)', one: true,
    sol: c`def count_vowels(text):
    return sum(ch in "aeiouAEIOU" for ch in text)`, gen: 'rand_str(R, R.randint(0, 15), "abcdeiouAEXz ")', ex: ['count_vowels("Education") == 5', 'count_vowels("rhythm") == 0'] }),
  fn({ en: 'Return the sentence without punctuation: keep letters, digits and spaces, drop everything else.', hi: 'Sentence bina punctuation ke return karo: letters, digits aur spaces rakho, baaki sab hatao.', sig: 'plain_text(sentence)', one: true,
    sol: c`def plain_text(sentence):
    return "".join(ch for ch in sentence if ch.isalnum() or ch == " ")`, gen: 'rand_str(R, R.randint(0, 15), "abZ9 ,.!?\'-")', ex: ['plain_text("Wait, what? It\'s 9 o\'clock!") == "Wait what Its 9 oclock"'] }),
  prog({ en: 'Read lines until the input ends, then print all the lines in **reverse order** (last line first). Catch `EOFError`.', hi: 'Input khatam hone tak lines padho, phir saari lines **ulte kram** mein print karo (aakhri line pehle). `EOFError` pakdo.',
    sol: c`lines = []
while True:
    try:
        lines.append(input())
    except EOFError:
        break
for line in reversed(lines):
    print(line)`, inputs: ['first\nsecond\nthird', 'only one'], gen: '"\\n".join(rand_str(R, R.randint(1, 6), "abc") for _ in range(R.randint(1, 6)))' }),
  prog({ en: 'Read a word made of **different** letters. Print every possible arrangement of its letters, one per line, in alphabetical order.', hi: '**Alag-alag** letters wala ek word padho. Uske letters ki har sambhav arrangement, har line ek, alphabetical kram mein print karo.', hint: ['itertools.permutations(sorted(word)) already gives them in alphabetical order.', 'itertools.permutations(sorted(word)) unhe pehle se alphabetical kram mein deta hai.'],
    sol: c`from itertools import permutations
word = input().strip()
for p in permutations(sorted(word)):
    print("".join(p))`, inputs: ['bat', 'z', 'mango'], gen: '"".join(R.sample("abcdefgh", R.randint(1, 5)))' }),
  prog({ en: 'Read three integers a, b, c (one line). Print, in this order and each on its own line, every formula that is true: `a+b=c`, `a-b=c`, `a*b=c`, `a=b+c`, `a=b-c`, `a=b*c`. Print `none` if no formula works.', hi: 'Teen integers a, b, c (ek line) padho. Isi kram mein, har ek alag line par, wo formule print karo jo sach hain: `a+b=c`, `a-b=c`, `a*b=c`, `a=b+c`, `a=b-c`, `a=b*c`. Koi na chale to `none`.',
    sol: c`a, b, c = map(int, input().split())
checks = [("a+b=c", a + b == c), ("a-b=c", a - b == c), ("a*b=c", a * b == c),
          ("a=b+c", a == b + c), ("a=b-c", a == b - c), ("a=b*c", a == b * c)]
found = [text for text, ok in checks if ok]
print("\n".join(found) if found else "none")`, inputs: ['2 3 5', '6 2 3', '1 2 9', '2 2 4'], gen: '" ".join(str(R.randint(0, 4)) for _ in range(3))' }),

  h('Practice: errors, generators and random numbers', 'Practice: errors, generators aur random numbers'),
  fn({ en: 'Try to store `value` at index `i` of `data`. Return `"saved"`, or `"no such slot"` if the index is out of range. Use `try`/`except IndexError` (Python\'s normal negative indexes are allowed).', hi: '`data` ke index `i` par `value` rakhne ki koshish karo. `"saved"` return karo, ya index range se bahar ho to `"no such slot"`. `try`/`except IndexError` use karo (Python ke normal negative indexes allowed hain).', sig: 'store_at(data, i, value)', forbid: ['len'],
    sol: c`def store_at(data, i, value):
    try:
        data[i] = value
        return "saved"
    except IndexError:
        return "no such slot"`, gen: '(rand_list(R, nmax=5), R.randint(-7, 7), 0)', ex: ['store_at([1, 2], 1, 9) == "saved"', 'store_at([1, 2], 2, 9) == "no such slot"'] }),
  fn({ en: 'Write a **generator** `divisors_up(n)` that yields the divisors of n in **increasing** order, checking only up to √n. (Yield the small ones as you find them, remember their partners, and yield those afterwards in reverse.)', hi: 'Ek **generator** `divisors_up(n)` likho jo n ke divisors **badhte** kram mein de, sirf √n tak check karke. (Chhote milte hi yield karo, unke partners yaad rakho, aur baad mein ulte kram mein yield karo.)', sig: 'run(n)', one: true, big: '10**12', limit: 3,
    ...withRun(c`def divisors_up(n):
    pass`, c`def divisors_up(n):
    partners = []
    d = 1
    while d * d < n:
        if n % d == 0:
            yield d
            partners.append(n // d)
        d += 1
    if d * d == n:                 # a perfect square: this divisor has no separate partner
        yield d
    yield from reversed(partners)`, c`def run(n):
    import inspect
    g = divisors_up(n)
    if not inspect.isgenerator(g):
        return "divisors_up must be a generator (use yield)"
    return list(g)`), gen: 'R.randint(1, 400)', ex: ['run(36) == [1, 2, 3, 4, 6, 9, 12, 18, 36]', 'run(7) == [1, 7]'] }),
  fn({ en: 'Write `pick_one(items)` that returns a random item of a non-empty list, each equally likely, using only `random.randrange`. The helper calls it 6000 times and checks that every item turns up about equally often.', hi: '`pick_one(items)` likho jo non-empty list ka random item de, har ek barabar sambhav, sirf `random.randrange` se. Helper ise 6000 baar bulata hai aur dekhta hai ki har item lagbhag barabar baar aaye.', sig: 'run(items, seed)', forbid: ['choice', 'choices', 'sample', 'shuffle'],
    ...withRun(c`import random


def pick_one(items):
    pass`, c`import random


def pick_one(items):
    return items[random.randrange(len(items))]`, c`def run(items, seed):
    random.seed(seed)
    counts = {x: 0 for x in items}
    for _ in range(6000):
        x = pick_one(items)
        if x not in counts:
            return "returned something that is not in the list"
        counts[x] += 1
    fair = 6000 / len(items)
    return all(0.7 * fair < n < 1.3 * fair for n in counts.values())`), gen: '(R.sample(range(50), R.randint(1, 6)), R.randint(0, 99))', n: 6, ex: ['run([10, 20, 30], 1) is True'] }),
  fn({ en: 'Write `my_shuffle(items)` that shuffles a list **in place** so that every order is equally likely, using only `random.randint`. (Fisher–Yates: for i from the last index down to 1, swap item i with a random item from 0..i.) The helper shuffles a 3-item list 6000 times and checks that all 6 orders are about equally frequent.', hi: '`my_shuffle(items)` likho jo list ko **wahin** aise mila de ki har kram barabar sambhav ho, sirf `random.randint` se. (Fisher–Yates: aakhri index se 1 tak i ke liye, item i ko 0..i ke random item se swap karo.) Helper 3 items ki list 6000 baar milata hai aur dekhta hai ki saare 6 kram lagbhag barabar aayen.', sig: 'run(seed)', one: true, forbid: ['choice', 'choices', 'sample', 'shuffle', 'permutations'],
    ...withRun(c`import random


def my_shuffle(items):
    pass`, c`import random


def my_shuffle(items):
    for i in range(len(items) - 1, 0, -1):
        j = random.randint(0, i)          # both ends included
        items[i], items[j] = items[j], items[i]`, c`def run(seed):
    random.seed(seed)
    counts = {}
    for _ in range(6000):
        a = [1, 2, 3]
        my_shuffle(a)
        if sorted(a) != [1, 2, 3]:
            return "the items changed"
        counts[tuple(a)] = counts.get(tuple(a), 0) + 1
    return len(counts) == 6 and all(850 < n < 1150 for n in counts.values())`), gen: 'R.randint(0, 99)', n: 5, ex: ['run(3) is True'] }),
  fn({ en: 'Write `noisy_lines(sentence, total, typos)` that returns `total` lines "1. sentence", "2. sentence", … where exactly `typos` **different** lines contain one wrong character (chosen at random), and the rest are perfect. The helper checks numbering, length and the number of damaged lines.', hi: '`noisy_lines(sentence, total, typos)` likho jo `total` lines "1. sentence", "2. sentence", … de, jinme theek `typos` **alag** lines mein ek character galat ho (random chuna hua), baaki bilkul sahi. Helper numbering, length aur kharab lines ki ginti jaanchta hai.', sig: 'run(sentence, total, typos, seed)',
    ...withRun(c`import random


def noisy_lines(sentence, total, typos):
    pass`, c`import random


def noisy_lines(sentence, total, typos):
    bad = set(random.sample(range(total), typos))    # which lines get a typo
    out = []
    for i in range(total):
        text = sentence
        if i in bad:
            k = random.randrange(len(text))
            wrong = "#" if text[k] != "#" else "@"
            text = text[:k] + wrong + text[k + 1:]
        out.append(f"{i + 1}. {text}")
    return out`, c`def run(sentence, total, typos, seed):
    random.seed(seed)
    lines = noisy_lines(sentence, total, typos)
    if len(lines) != total:
        return "wrong number of lines"
    damaged = 0
    for i, line in enumerate(lines, 1):
        head = f"{i}. "
        if not line.startswith(head) or len(line) != len(head) + len(sentence):
            return "bad numbering or length in line " + str(i)
        diff = sum(a != b for a, b in zip(line[len(head):], sentence))
        if diff > 1:
            return "more than one wrong character in line " + str(i)
        damaged += diff
    return damaged == typos`), gen: '(R.choice(["I will test my code before I push it.", "practice daily"]), R.randint(5, 60), R.randint(0, 5), R.randint(0, 99))', n: 10, ex: ['run("I will test my code before I push it.", 100, 8, 5) is True'] }),
  fn({ en: 'Estimate by experiment the chance that among n people at least two share a birthday (365 equally likely days). `shared_birthday_chance(n, trials)` makes `trials` random groups and returns the fraction with a shared birthday. The helper compares it with the exact value and allows an error of 0.05.', hi: 'Experiment se andaaza lagao ki n logon mein kam se kam do ka birthday same hone ka chance kya hai (365 barabar sambhav din). `shared_birthday_chance(n, trials)` `trials` random groups banata hai aur same birthday wale hisse ko return karta hai. Helper exact value se compare karta hai, 0.05 tak ki galti chalegi.', sig: 'run(n, seed)',
    ...withRun(c`import random


def shared_birthday_chance(n, trials):
    pass`, c`import random


def shared_birthday_chance(n, trials):
    hits = 0
    for _ in range(trials):
        days = [random.randrange(365) for _ in range(n)]
        if len(set(days)) < n:             # fewer different days than people
            hits += 1
    return hits / trials`, c`def run(n, seed):
    random.seed(seed)
    got = shared_birthday_chance(n, 3000)
    if got is None:
        return "nothing returned"
    all_different = 1.0
    for k in range(n):
        all_different *= (365 - k) / 365
    return abs(got - (1 - all_different)) < 0.05`), gen: '(R.choice([5, 10, 15, 20, 23, 30, 40, 60]), R.randint(0, 99))', n: 8, ex: ['run(23, 1) is True'] }),

  h('Practice: small programs', 'Practice: chhote programs'),
  fn({ en: '**Make change** with as few notes and coins as possible. The bill is `charged` rupees and the customer gives `given` rupees (given ≥ charged). Return a list of `(value, count)` for the change, biggest value first, leaving out zero counts. Available: 500, 200, 100, 50, 20, 10, 5, 2, 1.', hi: '**Chhutta do**, jitne kam notes aur coins ho sake. Bill `charged` rupaye ka hai aur customer `given` rupaye deta hai (given ≥ charged). Chhutte ke liye `(value, count)` ki list return karo, badi value pehle, zero count chhod kar. Uplabdh: 500, 200, 100, 50, 20, 10, 5, 2, 1.', sig: 'make_change(charged, given)', hint: ['Take as many of the biggest value as fit, then move to the next.', 'Sabse badi value jitni baar aaye lo, phir agli par jao.'],
    sol: c`def make_change(charged, given):
    rest, out = given - charged, []
    for value in (500, 200, 100, 50, 20, 10, 5, 2, 1):
        count, rest = divmod(rest, value)
        if count:
            out.append((value, count))
    return out`, gen: '(lambda a, b: (min(a, b), max(a, b)))(R.randint(1, 2000), R.randint(1, 2000))', ex: ['make_change(263, 500) == [(200, 1), (20, 1), (10, 1), (5, 1), (2, 1)]', 'make_change(70, 70) == []'] }),
  prog({ en: '**Line-by-line calculator.** The input has one item per line: a whole number, then `+`, `-` or `*`, then a number, and so on, ending with `=`. After every line print what the display shows: a typed number shows itself; an operator or `=` shows the result so far (work strictly left to right).', hi: '**Line-by-line calculator.** Input mein har line par ek cheez: whole number, phir `+`, `-` ya `*`, phir number, aur aage, aakhir mein `=`. Har line ke baad display print karo: type kiya number khud dikhta hai; operator ya `=` ab tak ka result dikhata hai (seedha left se right chalo).',
    sol: c`total, op = 0, "+"
number = 0
while True:
    token = input().strip()
    if token not in ("+", "-", "*", "="):
        number = int(token)
        print(number)
        continue
    if op == "+":                 # finish the operation that was waiting
        total += number
    elif op == "-":
        total -= number
    else:
        total *= number
    print(total)
    if token == "=":
        break
    op = token`, inputs: ['12\n+\n3\n*\n2\n=', '5\n='], gen: '(lambda k: "\\n".join([str(R.randint(0, 20))] + [x for _ in range(k) for x in (R.choice("+-*"), str(R.randint(0, 9)))] + ["="]))(R.randint(0, 5))' }),
  prog({ en: '**Button calculator.** One line holds the buttons pressed, separated by spaces: digits `0`–`9`, `+`, `-`, `*`, `=` and `C` (clear everything). Digits typed one after another build a number. After each button print the display: the number being typed, or after an operator or `=` the result so far. `C` shows 0. A digit after `=` starts a new number.', hi: '**Button calculator.** Ek line mein dabaaye gaye buttons, space se alag: digits `0`–`9`, `+`, `-`, `*`, `=` aur `C` (sab saaf). Ek ke baad ek digits number banate hain. Har button ke baad display print karo: type ho raha number, ya operator/`=` ke baad ab tak ka result. `C` 0 dikhata hai. `=` ke baad digit naya number shuru karta hai.',
    sol: c`total, op, typed = 0, None, ""

def finish():
    """Apply the waiting operator to the number just typed."""
    global total, typed
    if typed == "":
        return
    n = int(typed)
    if op == "+":
        total += n
    elif op == "-":
        total -= n
    elif op == "*":
        total *= n
    else:
        total = n                 # nothing waiting: a fresh number
    typed = ""

for b in input().split():
    if b.isdigit():
        typed += b
        print(int(typed))
    elif b == "C":
        total, op, typed = 0, None, ""
        print(0)
    else:
        finish()
        op = None if b == "=" else b
        print(total)`, inputs: ['1 2 + 7 = C 5 * 3 =', '4 0 - 5 - 5 ='], gen: '" ".join(x for _ in range(R.randint(1, 3)) for x in ([str(R.randint(0, 9)) for _ in range(R.randint(1, 2))] + [y for _ in range(R.randint(1, 2)) for y in (R.choice("+-*"), str(R.randint(0, 9)))] + [R.choice(["=", "C"])]))' }),
);
