// DSA › Chapter 0 › Reading error messages, debugging, try/except, assert.
// Original lesson written for CodeSeekho.
import { c, p, h, tip, warn, ex, show, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('zero-errors', '0.16 Errors and debugging: find the mistake calmly', '0.16 Errors aur debugging: aaram se galti dhoondho',
  p(`Writing code is one half of programming. The other half is finding out why it doesn't work. Good programmers are not people without mistakes; they are people who find their mistakes **quickly**.

There are three kinds:

1. **Syntax error**: Python can't even read the program (missing colon, bracket, quote). Nothing runs.
2. **Runtime error** (exception): the program starts and then crashes on some line.
3. **Wrong answer**: no error at all, but the output is wrong. The hardest kind; a dry run helps.`,
    `Code likhna programming ka aadha hissa hai. Doosra aadha ye pata karna hai ki wo chal kyun nahi raha. Acche programmers wo nahi jo galti nahi karte; wo hain jo apni galti **jaldi** dhoondh lete hain.

Teen prakaar:

1. **Syntax error**: Python program padh hi nahi paata (colon, bracket, quote chhoota). Kuch nahi chalta.
2. **Runtime error** (exception): program shuru hota hai aur kisi line par crash hota hai.
3. **Wrong answer**: koi error nahi, par output galat. Sabse mushkil; dry run madad karta hai.`),
  h('How to read a traceback', 'Traceback kaise padhein'),
  show('A crash and its message', 'Ek crash aur uska message', c`def average(nums):
    return sum(nums) / len(nums)

print(average([4, 6]))
print(average([]))

# Traceback (most recent call last):
#   File "main.py", line 5, in <module>
#     print(average([]))
#   File "main.py", line 2, in average
#     return sum(nums) / len(nums)
# ZeroDivisionError: division by zero`,
    `Read it **from the bottom to the top**:

1. The last line says **what** happened: something was divided by zero.
2. The lines above say **where**: line 2, inside \`average\`.
3. Above that: **who called it**: line 5, with an empty list.

So the idea "sum / number" is fine, but nobody thought about the empty list. The fix belongs in \`average\`: decide what the average of nothing should be.`,
    `Ise **neeche se upar** padho:

1. Aakhri line batati hai **kya** hua: kisi cheez ko zero se divide kiya.
2. Upar ki lines batati hain **kahan**: line 2, \`average\` ke andar.
3. Uske upar: **kisne bulaya**: line 5, khaali list ke saath.

Yaani "jod / ginti" idea theek hai, par khaali list kisi ne nahi sochi. Sudhaar \`average\` mein hoga: tay karo ki "kuch nahi" ka ausat kya ho.`),
  p(`**The errors you will meet most often in DSA:**

| Error | Typical cause | What to check |
|---|---|---|
| \`IndexError\` | position ≥ len, or empty list | the last value of i; \`range(len(a))\` or \`len(a) - 1\`? |
| \`KeyError\` | key not in the dict | \`in\` or \`.get()\` |
| \`TypeError: 'NoneType' …\` | a function returned nothing, or a node is None | forgotten \`return\`; \`a = a.sort()\` |
| \`TypeError: 'int' object is not iterable\` | \`for i in 5\` | \`range(5)\` |
| \`AttributeError: 'NoneType' object has no attribute 'next'\` | you walked past the end of a linked list | test \`while node:\` |
| \`UnboundLocalError\` | using a local name before it got a value | set a start value |
| \`ValueError\` | \`int("abc")\`, unpacking the wrong number of values | look at the data |
| \`RecursionError\` | a function calls itself forever | stop condition |
| \`ZeroDivisionError\` | empty list, b = 0 | special case |`,
    `**DSA mein sabse zyada milne wale errors:**

| Error | Aam wajah | Kya check karein |
|---|---|---|
| \`IndexError\` | position ≥ len, ya khaali list | i ki aakhri value; \`range(len(a))\` ya \`len(a) - 1\`? |
| \`KeyError\` | key dict mein nahi | \`in\` ya \`.get()\` |
| \`TypeError: 'NoneType' …\` | function ne kuch return nahi kiya, ya node None hai | bhoola hua \`return\`; \`a = a.sort()\` |
| \`TypeError: 'int' object is not iterable\` | \`for i in 5\` | \`range(5)\` |
| \`AttributeError: 'NoneType' object has no attribute 'next'\` | linked list ke ant se aage chale gaye | \`while node:\` check |
| \`UnboundLocalError\` | local naam value milne se pehle use kiya | shuru ki value do |
| \`ValueError\` | \`int("abc")\`, galat ginti mein unpack | data dekho |
| \`RecursionError\` | function khud ko hamesha bulata raha | rukne ki shart |
| \`ZeroDivisionError\` | khaali list, b = 0 | khaas case |`),
  h('Debugging in four steps', 'Debugging ke chaar kadam'),
  p(`1. **Make it small.** Find the shortest input that goes wrong. A list with 2 items is better than one with 200.
2. **Say what you expect** for this input, before you look at the output.
3. **Print the variables inside the loop**, with labels: \`print("i", i, "best", best)\`.
4. **Compare line by line.** The first line that differs from your expectation shows the bug. Fix only that, then test again.

And always test the **odd cases**: empty list, one item, all equal, negative numbers, already sorted, the target at the very first and very last place.`,
    `1. **Chhota karo.** Sabse chhota input dhoondho jo galat ho. 2 items ki list 200 wali se behtar hai.
2. **Bolo ki kya aana chahiye**, output dekhne se pehle.
3. **Loop ke andar variables print karo**, labels ke saath: \`print("i", i, "best", best)\`.
4. **Line by line milao.** Jo pehli line ummeed se alag ho wahi bug dikhati hai. Sirf wahi theek karo, phir test karo.

Aur **ajeeb cases** hamesha test karo: khaali list, ek item, sab barabar, negative numbers, pehle se sorted, target bilkul pehli aur bilkul aakhri jagah.`),
  ex('A silent bug, found with print', 'Chupa bug, print se pakda', c`def longest_run(a):          # length of the longest run of equal neighbours
    best = run = 1
    for i in range(1, len(a)):
        if a[i] == a[i - 1]:
            run += 1
        else:
            best = max(best, run)
            run = 1
        print("i", i, "a[i]", a[i], "run", run, "best", best)
    return best

print("answer", longest_run([7, 7, 2, 2, 2]))`,
    `- We expect 3, but the answer is 2.
- The printed lines show the reason: at the end \`run\` is 3, but \`best\` is still 2. \`best\` is only updated when a **different** value comes, and after the last run nothing comes.
- Fix: \`return max(best, run)\`, or update \`best\` in every round. "The last group is forgotten" is a very common bug. Remember it.
- Remove the debugging prints when you are done.`,
    `- 3 aana chahiye, par jawab 2 hai.
- Print hui lines wajah dikhati hain: ant mein \`run\` 3 hai, par \`best\` ab bhi 2. \`best\` tabhi update hota hai jab **alag** value aaye, aur aakhri run ke baad kuch nahi aata.
- Sudhaar: \`return max(best, run)\`, ya har chakkar mein \`best\` update karo. "Aakhri group bhool gaye" bahut aam bug hai. Yaad rakho.
- Kaam ho jaaye to debugging prints hata do.`),
  h('try / except: when an error is expected', 'try / except: jab error ki ummeed ho'),
  p(`Sometimes an error is normal: the user types letters instead of a number. Then you can catch it:

\`try:\` contains the risky line, \`except ValueError:\` says what to do if exactly this error happens. If nothing goes wrong, the \`except\` part is skipped.

Always name the error. A bare \`except:\` hides real bugs. You can also raise an error yourself: \`raise ValueError("size must be positive")\`. Your own data structures will do this, for example when somebody pops from an empty stack.`,
    `Kabhi error normal hota hai: user number ki jagah letters likh deta hai. Tab use pakad sakte ho:

\`try:\` mein khatre wali line hoti hai, \`except ValueError:\` batata hai ki theek yahi error aaye to kya karna hai. Sab theek ho to \`except\` wala hissa chhoot jaata hai.

Error ka naam hamesha likho. Khaali \`except:\` asli bugs chhupa deta hai. Error khud bhi de sakte ho: \`raise ValueError("size must be positive")\`. Tumhare apne data structures ye karenge, jaise khaali stack se pop karne par.`),
  ex('Catching and raising', 'Pakadna aur dena', c`def to_number(text):
    try:
        return int(text)
    except ValueError:
        return None

print([to_number(t) for t in ["12", "abc", "-7", ""]])

def pop_top(stack):
    if not stack:
        raise IndexError("pop from an empty stack")
    return stack.pop()

try:
    pop_top([])
except IndexError as e:
    print("caught:", e)

assert to_number("5") == 5       # says nothing when it is true`,
    `- \`int("abc")\` raises a \`ValueError\`; we catch it and return \`None\` instead of crashing.
- \`as e\` gives the error a name, so that we can print its message.
- \`assert condition\` is a small self-test: silent if True, an \`AssertionError\` if False. Put a few asserts under every function you write.`,
    `- \`int("abc")\` \`ValueError\` deta hai; hum use pakad kar crash ki jagah \`None\` return karte hain.
- \`as e\` error ko naam deta hai, taaki uska message print kar sakein.
- \`assert condition\` chhota self-test hai: True ho to chup, False ho to \`AssertionError\`. Apne har function ke neeche kuch asserts likho.`),

  quiz(
    mcq('Where do you look first in a traceback?', 'Traceback mein sabse pehle kahan dekhte hain?', [['the last line', 'aakhri line'], ['the first line', 'pehli line'], ['the middle', 'beech mein']], 0, 'It says what went wrong.', 'Wahi batati hai kya galat hua.'),
    mcq('`a = [3, 1]`, `a = a.sort()`, `print(a[0])`. What happens?', '`a = [3, 1]`, `a = a.sort()`, `print(a[0])`. Kya hoga?', ['TypeError (None)', '1', '3', 'IndexError'], 0, 'sort returns None, and None[0] is impossible.', 'sort None deta hai, aur None[0] mumkin nahi.'),
    mcq('a has 5 items. Which loop crashes with `a[i + 1]` inside?', 'a mein 5 items hain. Andar `a[i + 1]` ho to kaunsa loop crash hoga?', ['`for i in range(5)`', '`for i in range(4)`', '`for i in range(0)`'], 0, 'For i = 4, a[5] does not exist.', 'i = 4 par a[5] hai hi nahi.'),
    out('try:\n    x = int("4x")\n    print("A")\nexcept ValueError:\n    print("B")\nprint("C")', 'B\nC', 'The error jumps directly to except; A is skipped.', 'Error seedha except par le jaata hai; A chhoot jaata hai.'),
    mcq('Which odd case breaks `max(a)`?', 'Kaunsa ajeeb case `max(a)` ko tod deta hai?', [['the empty list', 'khaali list'], ['a list with one item', 'ek item wali list'], ['negative numbers', 'negative numbers']], 0, 'There is no largest item: ValueError.', 'Sabse bada item hai hi nahi: ValueError.'),
    mcq('Your program prints a wrong answer but no error. Best next step?', 'Program galat jawab deta hai par error nahi. Agla sahi kadam?', [['Take a tiny input and print the variables in the loop', 'Chhota input lo aur loop mein variables print karo'], ['Change random lines', 'Kuch bhi lines badlo'], ['Put everything in try/except', 'Sab try/except mein daalo']], 0, 'Find the first line that differs from what you expect.', 'Pehli line dhoondho jo ummeed se alag ho.'),
  ),

  h('Practice: repair shop', 'Practice: marammat ki dukaan'),
  p(`Every function below has a bug. Read it, predict what happens, then repair it. Change as little as possible.`,
    `Neeche har function mein ek bug hai. Padho, socho kya hoga, phir theek karo. Jitna kam ho sake utna badlo.`),
  fn({ en: 'Should return the length of the longest run of equal neighbours. **Two** bugs: the last run is forgotten, and an empty list should give 0.', hi: 'Barabar padosiyon ki sabse lambi lagataar line ki lambai return honi chahiye. **Do** bugs: aakhri run bhool jaata hai, aur khaali list par 0 aana chahiye.', sig: 'longest_equal_run(a)', one: true, starter: 'def longest_equal_run(a):\n    best = run = 1\n    for i in range(1, len(a)):\n        if a[i] == a[i - 1]:\n            run += 1\n        else:\n            best = max(best, run)\n            run = 1\n    return best\n', sol: c`def longest_equal_run(a):
    if not a:
        return 0
    best = run = 1
    for i in range(1, len(a)):
        if a[i] == a[i - 1]:
            run += 1
            best = max(best, run)
        else:
            run = 1
    return best`, gen: 'rand_list(R, lo=0, hi=1)', cases: '[[], [7, 7, 2, 2, 2]]', ex: ['longest_equal_run([7, 7, 2, 2, 2]) == 3', 'longest_equal_run([]) == 0'] }),
  fn({ en: 'Should count the neighbours that are in the wrong order (`a[i] > a[i + 1]`). It crashes with an `IndexError`.', hi: 'Galat kram wale padosiyon (`a[i] > a[i + 1]`) ki ginti karni chahiye. `IndexError` se crash hota hai.', sig: 'wrong_order_count(a)', one: true, starter: 'def wrong_order_count(a):\n    count = 0\n    for i in range(len(a)):\n        if a[i] > a[i + 1]:\n            count += 1\n    return count\n', sol: c`def wrong_order_count(a):
    count = 0
    for i in range(len(a) - 1):
        if a[i] > a[i + 1]:
            count += 1
    return count`, gen: 'rand_list(R)', ex: ['wrong_order_count([3, 1, 2, 0]) == 2', 'wrong_order_count([]) == 0'] }),
  fn({ en: 'Should return the largest product of two **different positions**. It gives a wrong answer, for example for `[5, 2]`, because it multiplies a number with itself.', hi: 'Do **alag positions** ka sabse bada product return hona chahiye. Jawab galat aata hai, jaise `[5, 2]` par, kyunki number ko khud se guna kar deta hai.', sig: 'best_product(a)', one: true, starter: 'def best_product(a):\n    best = a[0] * a[1]\n    for i in range(len(a)):\n        for j in range(i, len(a)):\n            if a[i] * a[j] > best:\n                best = a[i] * a[j]\n    return best\n', sol: c`def best_product(a):
    best = a[0] * a[1]
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            if a[i] * a[j] > best:
                best = a[i] * a[j]
    return best`, gen: 'rand_list(R, R.randint(2, 8), lo=-9, hi=9)', ex: ['best_product([5, 2]) == 10', 'best_product([-4, 1, -3]) == 12'] }),
  fn({ en: 'Should return the words sorted by length. It returns `None`. (The given list must not change either.)', hi: 'Words ko length se sort karke return karna chahiye. `None` return hota hai. (Di gayi list bhi nahi badalni chahiye.)', sig: 'short_to_long(words)', one: true, starter: 'def short_to_long(words):\n    return words.sort(key=len)\n', sol: c`def short_to_long(words):
    return sorted(words, key=len)`, gen: '[rand_str(R, R.randint(1, 5), "ab") for _ in range(R.randint(0, 6))]', ex: ['short_to_long(["queue", "set", "heap"]) == ["set", "heap", "queue"]'] }),
  fn({ en: 'Should return the smallest number of a non-empty list. It returns 0 for `[4, 9]`.', hi: 'Non-empty list ka sabse chhota number return hona chahiye. `[4, 9]` par 0 return hota hai.', sig: 'true_minimum(a)', one: true, forbid: ['min'], starter: 'def true_minimum(a):\n    best = 0\n    for x in a:\n        if x < best:\n            best = x\n    return best\n', sol: c`def true_minimum(a):
    best = a[0]
    for x in a:
        if x < best:
            best = x
    return best`, gen: 'rand_list(R, R.randint(1, 8))', ex: ['true_minimum([4, 9]) == 4', 'true_minimum([-3, 2]) == -3'] }),
  fn({ en: 'Should build a multiplication table with `n` rows and columns (cell (i, j) = (i + 1)(j + 1)). All rows look like the last one. Why?', hi: '`n` rows aur columns ki pahaade wali table (cell (i, j) = (i + 1)(j + 1)) banani chahiye. Sab rows aakhri jaisi dikhti hain. Kyun?', sig: 'times_table(n)', one: true, starter: 'def times_table(n):\n    table = [[0] * n] * n\n    for i in range(n):\n        for j in range(n):\n            table[i][j] = (i + 1) * (j + 1)\n    return table\n', sol: c`def times_table(n):
    table = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            table[i][j] = (i + 1) * (j + 1)
    return table`, gen: 'R.randint(1, 6)', ex: ['times_table(2) == [[1, 2], [2, 4]]'] }),
  fn({ en: 'Should count each letter. It crashes with a `KeyError` at the first letter.', hi: 'Har letter ginna chahiye. Pehle letter par hi `KeyError` se crash hota hai.', sig: 'letters_counted(word)', one: true, starter: 'def letters_counted(word):\n    count = {}\n    for ch in word:\n        count[ch] += 1\n    return count\n', sol: c`def letters_counted(word):
    count = {}
    for ch in word:
        count[ch] = count.get(ch, 0) + 1
    return count`, gen: 'rand_str(R, R.randint(0, 8), "abc")', ex: ['letters_counted("noon") == {"n": 2, "o": 2}'] }),
  h('Practice: expect the unexpected', 'Practice: anhoni ki taiyaari'),
  fn({ en: 'Texts come from a form. Return the sum of all texts that are whole numbers; ignore the others. Use `try`/`except ValueError`.', hi: 'Form se texts aate hain. Jo texts poore numbers hain unka jod return karo; baaki chhod do. `try`/`except ValueError` use karo.', sig: 'sum_valid(texts)', one: true, sol: c`def sum_valid(texts):
    total = 0
    for t in texts:
        try:
            total += int(t)
        except ValueError:
            pass            # not a number: do nothing
    return total`, gen: '[R.choice(["5", "-3", "x", "", "4.5", "12", "7a"]) for _ in range(R.randint(0, 7))]', ex: ['sum_valid(["5", "x", "-3", ""]) == 2'] }),
  fn({ en: 'Return `a[i]`, but if there is no such position return `default`. Negative i should count as "no such position".', hi: '`a[i]` return karo, par aisi position na ho to `default`. Negative i ko "position nahi hai" maano.', sig: 'item_or(a, i, default)', sol: c`def item_or(a, i, default):
    if 0 <= i < len(a):
        return a[i]
    return default`, gen: '(rand_list(R), R.randint(-3, 9), -1)', ex: ['item_or([4, 5], 1, 0) == 5', 'item_or([4, 5], -1, 0) == 0'] }),
  fn({ en: 'Write a small calculator `calc(text)` for texts such as `"8 / 2"` (number, sign, number with spaces). Signs `+ - * /`. Return the result, `"bad number"` if a number can\'t be read as an int, `"bad sign"` for another sign, and `"no division by zero"`. Check in this order.', hi: '`"8 / 2"` jaise texts ke liye chhota calculator `calc(text)` likho (number, nishaan, number, spaces ke saath). Nishaan `+ - * /`. Result return karo; number int ki tarah na padha jaaye to `"bad number"`, doosra nishaan ho to `"bad sign"`, aur `"no division by zero"`. Isi kram mein check karo.', sig: 'calc(text)', one: true, sol: c`def calc(text):
    left, sign, right = text.split()
    try:
        a, b = int(left), int(right)
    except ValueError:
        return "bad number"
    if sign == "+":
        return a + b
    if sign == "-":
        return a - b
    if sign == "*":
        return a * b
    if sign != "/":
        return "bad sign"
    if b == 0:
        return "no division by zero"
    return a / b`, gen: 'f"{R.choice([4, 8, -3, 0, \'x\'])} {R.choice(\'+-*/?\')} {R.choice([2, 4, 0, \'y\'])}"', ex: ['calc("8 / 2") == 4.0', 'calc("8 / 0") == "no division by zero"', 'calc("x + 1") == "bad number"'] }),
  prog({ en: 'Read texts, one per line, until a line `end`. For each line print `ok n` with the number doubled if it is a whole number, else `skip`. At the end print the number of skipped lines.', hi: 'Texts padho, har line mein ek, jab tak `end` na aaye. Poora number ho to `ok n` print karo (n = do guna number), warna `skip`. Ant mein kitni lines skip hui, print karo.', inputs: ['12\nabc\n-4\nend', 'end'], gen: '"\\n".join([R.choice(["12", "abc", "-4", "3.5", "0", "x1"]) for _ in range(R.randint(0, 6))] + ["end"])', sol: c`skipped = 0
while True:
    line = input()
    if line == "end":
        break
    try:
        print("ok", int(line) * 2)
    except ValueError:
        print("skip")
        skipped += 1
print(skipped)` }),
);
