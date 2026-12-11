// Python › Advanced Python › 5. Testing, debugging and logging. Original lesson for CodeSeekho.
const c = String.raw;

// Shared helper prepended to tests that run the learner's unittest classes.
const RUN = c`import unittest, io
def _run(cls):
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(cls)
    res = unittest.TextTestRunner(stream=io.StringIO(), verbosity=0).run(suite)
    return res.wasSuccessful(), res.testsRun
def _catches(cls, name, bug):
    g = globals()
    real = g[name]
    g[name] = bug
    try:
        return not _run(cls)[0]
    finally:
        g[name] = real
`;

export default {
  id: 'testing-debugging',
  title: { en: 'Testing, debugging and logging', hi: 'Testing, debugging aur logging' },
  blocks: [
    { en: `Every programmer writes bugs. Professionals catch them early with **tests** (small programs that check your program), find them quickly with **debugging**, and understand running systems with **logging**.

**Why tests?** A test runs your function with known inputs and checks the outputs. Once written, it runs in a second, every time you change the code, so you know immediately if you broke something. Companies won't merge code without tests, and every exercise on this site is checked by tests just like these.

| Tool | Where it comes from | Good for |
|---|---|---|
| \`assert\` | built in | quick checks, simple test functions |
| \`unittest\` | standard library | organised test classes; no install needed |
| \`doctest\` | standard library | examples inside docstrings that are also tests |
| **pytest** | \`pip install pytest\` | the most popular tool: plain \`assert\`, fixtures, parametrize |
| \`unittest.mock\` | standard library | replacing slow or external things (APIs, email, time) with fakes |
| \`logging\` | standard library | recording what a program does, with levels |
| \`breakpoint()\` / pdb | built in | pausing a program to look inside |

**What to test:** normal cases, **edge cases** (empty list, zero, negative numbers, one item, very large values, boundaries like exactly 40 marks) and **error cases** (bad input should raise the right error).`,
      hi: `Har programmer bugs likhta hai. Professionals unhe **tests** (chhote programs jo tumhara program check karte hain) se jaldi pakadte hain, **debugging** se jaldi dhoondhte hain, aur **logging** se chalte systems ko samajhte hain.

**Tests kyun?** Test tumhare function ko jaane-pehchaane inputs ke saath chala kar outputs check karta hai. Ek baar likha to har baar code badalne par ek second mein chalta hai, aur turant pata chalta hai ki kuch toota to nahi. Companies bina tests ke code merge nahi karti, aur is site ki har exercise bhi aise hi tests se check hoti hai.

| Tool | Kahan se | Kis kaam ka |
|---|---|---|
| \`assert\` | built in | jaldi checks, saade test functions |
| \`unittest\` | standard library | vyavasthit test classes; install nahi chahiye |
| \`doctest\` | standard library | docstrings ke examples jo tests bhi hain |
| **pytest** | \`pip install pytest\` | sabse lokpriya tool: saada \`assert\`, fixtures, parametrize |
| \`unittest.mock\` | standard library | dheemi ya bahar ki cheezon (APIs, email, time) ko nakli se badalna |
| \`logging\` | standard library | program kya karta hai, levels ke saath record karna |
| \`breakpoint()\` / pdb | built in | program rok kar andar dekhna |

**Kya test karein:** normal cases, **edge cases** (khaali list, zero, negative numbers, ek item, bahut badi values, seemayein jaise bilkul 40 marks) aur **error cases** (galat input sahi error raise kare).` },

    { h: { en: 'assert and simple test functions', hi: 'assert aur saade test functions' } },
    { title: { en: 'Testing with plain asserts', hi: 'Saade asserts se testing' },
      code: c`def apply_discount(price, percent):
    if not 0 <= percent <= 100:
        raise ValueError("percent must be between 0 and 100")
    return round(price * (1 - percent / 100), 2)


def test_apply_discount():
    assert apply_discount(200, 10) == 180
    assert apply_discount(99.99, 0) == 99.99
    assert apply_discount(50, 100) == 0
    try:
        apply_discount(100, 150)
        assert False, "expected ValueError"
    except ValueError:
        pass


test_apply_discount()
print("all tests passed")

x = 5
assert x > 0, "x must be positive"
try:
    assert x > 10, f"x is only {x}"
except AssertionError as e:
    print("AssertionError:", e)` },
    { how: { en: `- **Lines 7–15** a test is just a function full of checks: normal case, two boundaries (0% and 100%), and the error case.
- **Line 13** \`assert False, "..."\` fails on purpose if no error was raised.
- **Line 19** silence means success → all tests passed.
- **Lines 21–26** \`assert condition, message\` does nothing when the condition is True and raises \`AssertionError\` with the message when it's False → AssertionError: x is only 5.`,
      hi: `- **Line 7–15** test bas checks se bhara function hai: normal case, do seemayein (0% aur 100%), aur error case.
- **Line 13** koi error raise na hua ho to \`assert False, "..."\` jaan-boojh kar fail hota hai.
- **Line 19** khamoshi matlab safalta → all tests passed.
- **Line 21–26** \`assert condition, message\` condition True ho to kuch nahi karta aur False ho to message ke saath \`AssertionError\` raise karta hai → AssertionError: x is only 5.` } },
    { warn: { en: `Use \`assert\` for **tests and for "this can never happen" checks** inside your code, not for checking user input: Python skips every \`assert\` when run with \`python -O\`. For bad input, raise a real error like \`ValueError\` (as \`apply_discount\` does).`,
      hi: `\`assert\` ko **tests aur "ye kabhi nahi ho sakta" checks** ke liye use karo, user input check karne ke liye nahi: \`python -O\` se chalane par Python har \`assert\` chhod deta hai. Galat input ke liye \`ValueError\` jaisa asli error raise karo (jaise \`apply_discount\` karta hai).` } },

    { h: { en: 'unittest: organised tests', hi: 'unittest: vyavasthit tests' } },
    { title: { en: 'A TestCase class', hi: 'TestCase class' },
      code: c`import sys
import unittest


def is_palindrome(text):
    cleaned = "".join(ch.lower() for ch in text if ch.isalnum())
    return cleaned == cleaned[::-1]


class TestPalindrome(unittest.TestCase):
    def test_simple_word(self):
        self.assertTrue(is_palindrome("madam"))

    def test_ignores_case_spaces_and_punctuation(self):
        self.assertTrue(is_palindrome("Never odd, or even!"))

    def test_not_a_palindrome(self):
        self.assertFalse(is_palindrome("python"))

    def test_empty_string(self):
        self.assertTrue(is_palindrome(""))


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestPalindrome)
result = unittest.TextTestRunner(stream=sys.stdout, verbosity=2).run(suite)
print(result.wasSuccessful(), result.testsRun)` },
    { how: { en: `- **Line 10** a test class inherits from \`unittest.TestCase\`.
- **Lines 11–21** every method whose name starts with \`test_\` is one test. Give tests names that describe the behaviour; the name is what you see when it fails.
- **Assert methods**: \`assertEqual(a, b)\`, \`assertTrue(x)\`, \`assertFalse(x)\`, \`assertIn(a, b)\`, \`assertIsNone(x)\`, \`assertAlmostEqual(a, b)\` (for floats), \`assertRaises(Error)\`. They print helpful messages like \`AssertionError: 19 != 20\`.
- **Lines 24–25** load the tests and run them, printing one line per test ("... ok") and a summary "Ran 4 tests". In a normal file you'd just write \`unittest.main()\` at the bottom, or run \`python -m unittest\` in the terminal.
- **Line 26** → True 4.`,
      hi: `- **Line 10** test class \`unittest.TestCase\` se inherit karti hai.
- **Line 11–21** jis method ka naam \`test_\` se shuru ho wo ek test hai. Tests ko aise naam do jo behaviour bataye; fail hone par yahi naam dikhta hai.
- **Assert methods**: \`assertEqual(a, b)\`, \`assertTrue(x)\`, \`assertFalse(x)\`, \`assertIn(a, b)\`, \`assertIsNone(x)\`, \`assertAlmostEqual(a, b)\` (floats ke liye), \`assertRaises(Error)\`. Ye \`AssertionError: 19 != 20\` jaise kaam ke messages dete hain.
- **Line 24–25** tests load karke chalao, har test ki ek line ("... ok") aur summary "Ran 4 tests" print hoti hai. Normal file mein bas neeche \`unittest.main()\` likhte ho, ya terminal mein \`python -m unittest\` chalate ho.
- **Line 26** → True 4.` } },
    { title: { en: 'setUp, assertRaises, subTest, and reading a failure', hi: 'setUp, assertRaises, subTest, aur failure padhna' },
      code: c`import sys
import unittest


class Cart:
    def __init__(self):
        self.items = {}

    def add(self, name, price, qty=1):
        if qty <= 0:
            raise ValueError("qty must be positive")
        self.items[name] = (price, qty)

    def total(self):
        return sum(p * q for p, q in self.items.values()) - 1   # bug!


class TestCart(unittest.TestCase):
    def setUp(self):
        self.cart = Cart()
        self.cart.add("pen", 10, 2)

    def test_total(self):
        self.assertEqual(self.cart.total(), 20)

    def test_bad_qty(self):
        with self.assertRaises(ValueError):
            self.cart.add("bag", 450, 0)

    def test_many_quantities(self):
        for qty in [1, 2, 5]:
            with self.subTest(qty=qty):
                self.cart.add("book", 100, qty)
                self.assertEqual(self.cart.total(), 20 + 100 * qty)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestCart)
result = unittest.TextTestRunner(stream=sys.stdout, verbosity=1).run(suite)
print("failures:", len(result.failures))` },
    { how: { en: `- **Lines 19–21** \`setUp\` runs **before every test**, giving each test a fresh cart. (\`tearDown\` runs after each one, for cleanup.)
- **Lines 26–28** \`with self.assertRaises(ValueError):\` passes only if the block raises that error.
- **Lines 30–34** \`subTest\` runs the same check for several values and reports each failing value separately.
- **Line 15** has a planted bug (\`- 1\`). Running the tests prints a report: \`test_total\` fails with **AssertionError: 19 != 20**, and each \`qty\` in \`test_many_quantities\` fails too (e.g. \`(qty=1)\` … \`119 != 120\`). The traceback points to the exact assert line.
- **Line 39** → failures: 4.

How to read a failure: find **which test** failed (its name), **what was expected vs. what came** (\`19 != 20\`), then look at the code that produced the wrong value. Delete \`- 1\` and run again: all green.`,
      hi: `- **Line 19–21** \`setUp\` **har test se pehle** chalta hai, har test ko naya cart deta hai. (\`tearDown\` har ek ke baad safaai ke liye chalta hai.)
- **Line 26–28** \`with self.assertRaises(ValueError):\` tabhi pass hota hai jab block wo error raise kare.
- **Line 30–34** \`subTest\` ek hi check kai values ke liye chalata hai aur har fail hui value alag se batata hai.
- **Line 15** mein jaan-boojh kar bug hai (\`- 1\`). Tests chalane par report print hoti hai: \`test_total\` **AssertionError: 19 != 20** ke saath fail hota hai, aur \`test_many_quantities\` mein har \`qty\` bhi fail hoti hai (jaise \`(qty=1)\` … \`119 != 120\`). Traceback bilkul us assert line ki taraf ishara karta hai.
- **Line 39** → failures: 4.

Failure kaise padhein: dekho **kaunsa test** fail hua (uska naam), **kya chahiye tha vs kya aaya** (\`19 != 20\`), phir galat value banane wala code dekho. \`- 1\` hatao aur dobara chalao: sab hara.` } },

    { h: { en: 'doctest and pytest', hi: 'doctest aur pytest' } },
    { title: { en: 'Examples in docstrings that run as tests', hi: 'Docstrings ke examples jo tests ki tarah chalte hain' },
      code: c`import doctest


def word_count(text):
    """Count the words in text.

    >>> word_count("hello world")
    2
    >>> word_count("   ")
    0
    >>> word_count("one")
    1
    """
    return len(text.split())


runner = doctest.DocTestRunner()
for test in doctest.DocTestFinder().find(word_count, "word_count", globs={"word_count": word_count}):
    runner.run(test)
print(runner.summarize(verbose=False))` },
    { how: { en: `- **Lines 7–12** lines starting with \`>>> \` look like an interactive Python session; the line below is the expected output. They document the function **and** test it.
- **Lines 17–20** find and run those examples → TestResults(failed=0, attempted=3). In a normal file, \`python -m doctest myfile.py -v\` does this for every function.

Doctests are great for small, pure functions and for keeping documentation honest; use unittest/pytest for anything bigger.`,
      hi: `- **Line 7–12** \`>>> \` se shuru lines interactive Python session jaisi dikhti hain; neeche wali line ummeed kiya gaya output hai. Ye function ko samjhaati **aur** test bhi karti hain.
- **Line 17–20** wo examples dhoondh kar chalao → TestResults(failed=0, attempted=3). Normal file mein \`python -m doctest myfile.py -v\` har function ke liye yahi karta hai.

Doctests chhote, saaf functions aur documentation ko sach rakhne ke liye badhiya hain; badi cheezon ke liye unittest/pytest use karo.` } },
    { run: false, title: { en: 'The same tests with pytest (on your computer)', hi: 'Wahi tests pytest se (apne computer par)' },
      code: c`# test_shop.py
import pytest
from shop import apply_discount


def test_discount():
    assert apply_discount(200, 10) == 180


@pytest.mark.parametrize("price, percent, expected", [
    (100, 0, 100),
    (100, 50, 50),
    (80, 25, 60),
])
def test_many(price, percent, expected):
    assert apply_discount(price, percent) == expected


def test_bad_percent():
    with pytest.raises(ValueError):
        apply_discount(100, 150)

# $ pip install pytest
# $ pytest -q
# .....                                                    [100%]
# 5 passed in 0.02s` },
    { how: { en: `pytest finds files named \`test_*.py\` and functions named \`test_*\`. You write plain \`assert\` statements and pytest shows detailed values when they fail. \`@pytest.mark.parametrize\` runs one test for many inputs (here 3 tests from one function), and \`pytest.raises\` checks errors. Most companies and open-source projects (NumPy, pandas, scikit-learn, FastAPI) use pytest.`,
      hi: `pytest \`test_*.py\` naam ki files aur \`test_*\` naam ke functions dhoondhta hai. Tum saade \`assert\` likhte ho aur fail hone par pytest poori values dikhata hai. \`@pytest.mark.parametrize\` ek test ko kai inputs ke liye chalata hai (yahan ek function se 3 tests), aur \`pytest.raises\` errors check karta hai. Zyaadatar companies aur open-source projects (NumPy, pandas, scikit-learn, FastAPI) pytest use karte hain.` } },

    { h: { en: 'Fakes for the outside world: mocks', hi: 'Bahar ki duniya ke nakli: mocks' } },
    { title: { en: 'Testing code that sends messages', hi: 'Message bhejne wale code ko test karna' },
      code: c`from unittest.mock import Mock


def send_sms(phone, text):
    raise RuntimeError("never send real SMS from a test!")


def remind(student, send=send_sms):
    if student["fees_due"] > 0:
        send(student["phone"], f"Fees due: Rs {student['fees_due']}")
        return True
    return False


fake_send = Mock()
print(remind({"phone": "98765", "fees_due": 500}, send=fake_send))
print(fake_send.call_count, fake_send.call_args)
fake_send.assert_called_once_with("98765", "Fees due: Rs 500")

fake_send.reset_mock()
print(remind({"phone": "91234", "fees_due": 0}, send=fake_send), fake_send.called)

weather = Mock(return_value=41)
print(weather("Delhi"), weather.call_args)` },
    { how: { en: `- **Line 8** the real sender is passed in as a parameter (with a default). This small design choice, **dependency injection**, makes the function easy to test.
- **Line 15** a \`Mock\` accepts any call and **records** it.
- **Lines 16–18** → True, then 1 call('98765', 'Fees due: Rs 500'). \`assert_called_once_with\` fails the test if the call was different.
- **Lines 20–21** no fees due, so nothing is sent → False False.
- **Lines 23–24** \`Mock(return_value=41)\` pretends to be a weather API → 41 call('Delhi').

Use mocks for things that are slow, cost money, need the internet, or have side effects (emails, payments, AI API calls). For code that imports the real thing directly, \`unittest.mock.patch\` replaces it temporarily.`,
      hi: `- **Line 8** asli bhejne wala parameter ki tarah (default ke saath) diya gaya hai. Ye chhota design faisla, **dependency injection**, function ko test karna aasaan banata hai.
- **Line 15** \`Mock\` koi bhi call le leta hai aur use **record** karta hai.
- **Line 16–18** → True, phir 1 call('98765', 'Fees due: Rs 500'). Call alag hui ho to \`assert_called_once_with\` test fail kar deta hai.
- **Line 20–21** fees baaki nahi, isliye kuch nahi bheja → False False.
- **Line 23–24** \`Mock(return_value=41)\` weather API hone ka naatak karta hai → 41 call('Delhi').

Mocks un cheezon ke liye use karo jo dheemi hon, paise lagein, internet chahiye, ya side effects hon (emails, payments, AI API calls). Jo code asli cheez seedha import karta hai, uske liye \`unittest.mock.patch\` use thodi der ke liye badal deta hai.` } },

    { h: { en: 'Debugging and logging', hi: 'Debugging aur logging' } },
    { en: `**A debugging routine that works:**

1. **Read the traceback from the bottom**: the last line says what went wrong, the lines above say where.
2. **Reproduce it** with the smallest input that fails, and turn that into a test.
3. **Look inside**: print the values (or use the debugger) just before the failing line. Is each value what you expected?
4. **Narrow it down**: if a long function is wrong, check the middle; then the half that's wrong; repeat (binary search, also what \`git bisect\` does across versions).
5. **Explain the code line by line** to someone (or a rubber duck). Saying it aloud often reveals the bug.
6. **Fix, then run all tests** so the fix doesn't break something else.

**The debugger:** put \`breakpoint()\` on a line and run the program in a terminal or VS Code. It pauses there and you can type \`p total\` (print a variable), \`n\` (next line), \`s\` (step into a function), \`c\` (continue), \`l\` (list code), \`q\` (quit). Editors show the same thing with buttons.

**Logging instead of print:** \`print\` is fine while debugging, but real programs use the \`logging\` module: every message has a **level** (DEBUG < INFO < WARNING < ERROR < CRITICAL), you can switch levels without editing code, add timestamps, and send logs to files or monitoring services.`,
      hi: `**Kaam karne wali debugging routine:**

1. **Traceback neeche se padho**: aakhri line batati hai kya galat hua, upar ki lines batati hain kahan.
2. **Dobara karke dikhao**: sabse chhote fail hone wale input se, aur use test bana do.
3. **Andar dekho**: fail hone wali line se theek pehle values print karo (ya debugger use karo). Har value wahi hai jo socha tha?
4. **Daayra chhota karo**: lamba function galat ho to beech check karo; phir galat wala aadha; dohrao (binary search, \`git bisect\` versions mein yahi karta hai).
5. **Code line-by-line kisi ko samjhao** (ya rubber duck ko). Bolne se aksar bug dikh jaata hai.
6. **Theek karo, phir saare tests chalao** taaki fix kuch aur na tode.

**Debugger:** kisi line par \`breakpoint()\` likho aur program terminal ya VS Code mein chalao. Wo wahan rukta hai aur tum \`p total\` (variable print), \`n\` (agli line), \`s\` (function ke andar jao), \`c\` (aage chalo), \`l\` (code dikhao), \`q\` (band karo) type kar sakte ho. Editors yahi buttons se dikhate hain.

**print ki jagah logging:** debugging ke waqt \`print\` theek hai, par asli programs \`logging\` module use karte hain: har message ka **level** hota hai (DEBUG < INFO < WARNING < ERROR < CRITICAL), code badle bina level badal sakte ho, timestamps jod sakte ho, aur logs files ya monitoring services ko bhej sakte ho.` },
    { title: { en: 'The logging module', hi: 'logging module' },
      code: c`import logging
import sys

logging.basicConfig(level=logging.DEBUG, stream=sys.stdout, force=True,
                    format="%(levelname)s %(name)s: %(message)s")
log = logging.getLogger("shop")


def checkout(cart):
    log.debug("cart = %s", cart)
    total = sum(cart.values())
    if total > 1000:
        log.warning("large order: %s", total)
    log.info("total computed: %s", total)
    return total


checkout({"pen": 10, "laptop": 45000})
log.setLevel(logging.WARNING)
checkout({"pen": 10})
try:
    1 / 0
except ZeroDivisionError:
    log.error("could not compute average", exc_info=False)` },
    { how: { en: `- **Lines 4–5** \`basicConfig\` sets the minimum level, where logs go (here the screen) and the format. In real apps you'd add \`%(asctime)s\` for the time and often write to a file.
- **Line 6** one named logger per module or area (\`"shop"\`); the name appears in every message.
- **Line 10** pass values as arguments (\`"cart = %s", cart\`) instead of an f-string; the text is only built if the message is actually shown.
- **Line 18** → DEBUG shop: cart = {'pen': 10, 'laptop': 45000} / WARNING shop: large order: 45010 / INFO shop: total computed: 45010.
- **Lines 19–20** raise the level to WARNING: the DEBUG and INFO messages disappear, without touching \`checkout\`'s code. Nothing prints for this small order.
- **Lines 21–24** → ERROR shop: could not compute average. (Inside \`except\`, \`log.exception(...)\` also prints the traceback.)`,
      hi: `- **Line 4–5** \`basicConfig\` sabse kam level, logs kahan jaayein (yahan screen) aur format set karta hai. Asli apps mein samay ke liye \`%(asctime)s\` jodte ho aur aksar file mein likhte ho.
- **Line 6** har module ya hisse ke liye ek naam wala logger (\`"shop"\`); naam har message mein dikhta hai.
- **Line 10** values f-string ki jagah arguments ki tarah do (\`"cart = %s", cart\`); text tabhi banta hai jab message sach mein dikhe.
- **Line 18** → DEBUG shop: cart = {'pen': 10, 'laptop': 45000} / WARNING shop: large order: 45010 / INFO shop: total computed: 45010.
- **Line 19–20** level WARNING karo: DEBUG aur INFO messages gayab, \`checkout\` ka code chhue bina. Is chhote order ke liye kuch print nahi hota.
- **Line 21–24** → ERROR shop: could not compute average. (\`except\` ke andar \`log.exception(...)\` traceback bhi print karta hai.)` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'try:\n    assert 2 + 2 == 5, "maths broke"\nexcept AssertionError as e:\n    print(e)', answer: 'maths broke', out: true, why: { en: 'A false assert raises with its message.', hi: 'Galat assert apne message ke saath raise hota hai.' } },
      { q: { en: 'In unittest, which methods are run as tests?', hi: 'unittest mein kaunse methods tests ki tarah chalte hain?' }, options: [{ en: 'All methods', hi: 'Saare methods' }, { en: 'Methods whose names start with test', hi: 'Jinke naam test se shuru hon' }, { en: 'Only setUp', hi: 'Sirf setUp' }], answer: 1, why: { en: 'The test_ prefix marks a test.', hi: 'test_ prefix test ko chinhit karta hai.' } },
      { q: { en: 'When does setUp run?', hi: 'setUp kab chalta hai?' }, options: [{ en: 'Once for the whole class', hi: 'Poori class ke liye ek baar' }, { en: 'Before every test method', hi: 'Har test method se pehle' }, { en: 'Only when a test fails', hi: 'Sirf test fail hone par' }], answer: 1, why: { en: 'Each test gets a fresh setup.', hi: 'Har test ko naya setup milta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from unittest.mock import Mock\nm = Mock(return_value=7)\nprint(m(1, 2) + m(), m.call_count)', answer: '14 2', out: true, why: { en: 'The mock returns 7 each time and counts calls.', hi: 'Mock har baar 7 lautata hai aur calls ginta hai.' } },
      { q: { en: 'Which logging level is the most serious?', hi: 'Kaunsa logging level sabse gambhir hai?' }, options: ['DEBUG', 'INFO', 'WARNING', 'CRITICAL'], answer: 3, why: { en: 'DEBUG < INFO < WARNING < ERROR < CRITICAL.', hi: 'DEBUG < INFO < WARNING < ERROR < CRITICAL.' } },
      { q: { en: 'A function should reject a negative age from a web form. What should it do?', hi: 'Function ko web form se aayi negative age rokni hai. Kya kare?' }, options: [{ en: 'assert age >= 0', hi: 'assert age >= 0' }, { en: 'raise ValueError(...)', hi: 'raise ValueError(...)' }, { en: 'print a warning and continue', hi: 'warning print karke aage badho' }], answer: 1, why: { en: 'asserts can be switched off with python -O.', hi: 'asserts python -O se band ho sakte hain.' } },
      { q: { en: 'Which are good edge cases for a function that averages a list?', hi: 'List ka average nikaalne wale function ke achhe edge cases kaunse hain?' }, options: [{ en: 'An empty list', hi: 'Khaali list' }, { en: 'A list with one number', hi: 'Ek number wali list' }, { en: 'Negative numbers', hi: 'Negative numbers' }, { en: 'Running it at night', hi: 'Raat mein chalana' }], answer: [0, 1, 2], why: { en: 'Edge cases are unusual inputs, not times of day.', hi: 'Edge cases anokhe inputs hain, din ka samay nahi.' } },
    ] },

    { h: { en: 'Practice: write tests that catch bugs', hi: 'Practice: bugs pakadne wale tests likho' } },
    { en: `In these exercises **you write the tests**. The checker runs your tests on the correct function (they must pass) and then on several **buggy versions** (your tests must fail for each one). That's exactly how you know a test suite is good.`,
      hi: `In exercises mein **tests tum likhoge**. Checker tumhare tests sahi function par chalata hai (pass hone chahiye) aur phir kai **buggy versions** par (har ek par tumhare tests fail hone chahiye). Achha test suite isi se pehchaana jaata hai.` },
    { exercise: { task: { en: 'Write `test_square()` with plain `assert`s that passes for the correct `square` but fails (raises `AssertionError`) for buggy versions like `x * 2` or one that breaks for negative numbers.', hi: 'Saade `assert`s ke saath `test_square()` likho jo sahi `square` par pass ho par buggy versions jaise `x * 2` ya negative numbers par toot jaane wale par fail (`AssertionError`) ho.' }, starter: 'def square(x):\n    return x * x\n\n\ndef test_square():\n    pass\n',
      test: c`test_square()
g = globals()
real = g["square"]
for bug in [lambda x: x * 2, lambda x: abs(x) * x, lambda x: x ** 2 if x > 0 else 0, lambda x: x * x + 1]:
    g["square"] = bug
    try:
        test_square()
        caught = False
    except AssertionError:
        caught = True
    finally:
        g["square"] = real
    assert caught, "Your test_square did not catch a buggy square(); test more values (negative, zero, larger)"`, solution: 'def square(x):\n    return x * x\n\n\ndef test_square():\n    assert square(3) == 9\n    assert square(0) == 0\n    assert square(-4) == 16\n    assert square(1.5) == 2.25' } },
    { exercise: { task: { en: 'Write a `unittest.TestCase` class `TestIsLeap` (at least 3 test methods) for `is_leap(year)`. Leap years: divisible by 4, except centuries, except centuries divisible by 400.', hi: '`is_leap(year)` ke liye `unittest.TestCase` class `TestIsLeap` likho (kam se kam 3 test methods). Leap years: 4 se divisible, centuries ko chhod kar, par 400 se divisible centuries leap hain.' }, starter: 'import unittest\n\n\ndef is_leap(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n\n\nclass TestIsLeap(unittest.TestCase):\n    pass\n',
      test: RUN + c`ok, n = _run(TestIsLeap)
assert ok and n >= 3, f"Your tests must pass on the correct is_leap and have at least 3 tests (ran {n})"
bugs = [lambda y: y % 4 == 0, lambda y: y % 4 == 0 and y % 100 != 0, lambda y: y % 400 == 0, lambda y: y % 4 == 0 or y % 400 == 0 and False]
for b in bugs:
    assert _catches(TestIsLeap, "is_leap", b), "A buggy is_leap passed your tests; include years like 2024, 2023, 1900 and 2000"`, solution: 'import unittest\n\n\ndef is_leap(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n\n\nclass TestIsLeap(unittest.TestCase):\n    def test_normal_leap_year(self):\n        self.assertTrue(is_leap(2024))\n\n    def test_normal_year(self):\n        self.assertFalse(is_leap(2023))\n\n    def test_century_is_not_leap(self):\n        self.assertFalse(is_leap(1900))\n\n    def test_400_century_is_leap(self):\n        self.assertTrue(is_leap(2000))' } },
    { exercise: { task: { en: 'Write `TestFizzBuzz` for `fizzbuzz(n)` (returns `"FizzBuzz"` for multiples of 15, `"Fizz"` for 3, `"Buzz"` for 5, else the number as a string).', hi: '`fizzbuzz(n)` ke liye `TestFizzBuzz` likho (15 ke multiples par `"FizzBuzz"`, 3 par `"Fizz"`, 5 par `"Buzz"`, warna number string mein).' }, starter: 'import unittest\n\n\ndef fizzbuzz(n):\n    if n % 15 == 0:\n        return "FizzBuzz"\n    if n % 3 == 0:\n        return "Fizz"\n    if n % 5 == 0:\n        return "Buzz"\n    return str(n)\n\n\nclass TestFizzBuzz(unittest.TestCase):\n    pass\n',
      test: RUN + c`ok, n = _run(TestFizzBuzz)
assert ok and n >= 1, "Your tests must pass on the correct fizzbuzz"
bugs = [
    lambda n: "Fizz" if n % 3 == 0 else "Buzz" if n % 5 == 0 else str(n),
    lambda n: "FizzBuzz" if n % 15 == 0 else "Fizz" if n % 3 == 0 else str(n),
    lambda n: "FizzBuzz" if n % 15 == 0 else "Fizz" if n % 3 == 0 else "Buzz" if n % 5 == 0 else n,
    lambda n: "FizzBuzz" if n % 15 == 0 else "Buzz" if n % 3 == 0 else "Fizz" if n % 5 == 0 else str(n),
]
for b in bugs:
    assert _catches(TestFizzBuzz, "fizzbuzz", b), "A buggy fizzbuzz passed your tests; check 15, 3, 5 and a plain number"`, solution: 'import unittest\n\n\ndef fizzbuzz(n):\n    if n % 15 == 0:\n        return "FizzBuzz"\n    if n % 3 == 0:\n        return "Fizz"\n    if n % 5 == 0:\n        return "Buzz"\n    return str(n)\n\n\nclass TestFizzBuzz(unittest.TestCase):\n    def test_values(self):\n        for n, want in [(15, "FizzBuzz"), (30, "FizzBuzz"), (9, "Fizz"), (10, "Buzz"), (7, "7")]:\n            with self.subTest(n=n):\n                self.assertEqual(fizzbuzz(n), want)' } },
    { exercise: { task: { en: 'Write `TestWithdraw` for `withdraw(balance, amount)`: it returns the new balance, allows withdrawing exactly the whole balance, and raises `ValueError` if amount <= 0 or amount > balance. Use `assertRaises`.', hi: '`withdraw(balance, amount)` ke liye `TestWithdraw` likho: ye naya balance lautata hai, poora balance nikaalne deta hai, aur amount <= 0 ya amount > balance par `ValueError` deta hai. `assertRaises` use karo.' }, starter: 'import unittest\n\n\ndef withdraw(balance, amount):\n    if amount <= 0 or amount > balance:\n        raise ValueError("invalid amount")\n    return balance - amount\n\n\nclass TestWithdraw(unittest.TestCase):\n    pass\n',
      test: RUN + c`ok, n = _run(TestWithdraw)
assert ok and n >= 1, "Your tests must pass on the correct withdraw"
def b1(balance, amount):
    return balance - amount
def b2(balance, amount):
    if amount <= 0 or amount >= balance:
        raise ValueError
    return balance - amount
def b3(balance, amount):
    if amount > balance:
        raise ValueError
    return balance - amount
def b4(balance, amount):
    if amount <= 0 or amount > balance:
        raise ValueError
    return balance + amount
for b in [b1, b2, b3, b4]:
    assert _catches(TestWithdraw, "withdraw", b), "A buggy withdraw passed your tests; test the normal case, the exact balance, zero/negative and too much"`, solution: 'import unittest\n\n\ndef withdraw(balance, amount):\n    if amount <= 0 or amount > balance:\n        raise ValueError("invalid amount")\n    return balance - amount\n\n\nclass TestWithdraw(unittest.TestCase):\n    def test_normal(self):\n        self.assertEqual(withdraw(500, 200), 300)\n\n    def test_whole_balance(self):\n        self.assertEqual(withdraw(500, 500), 0)\n\n    def test_too_much(self):\n        with self.assertRaises(ValueError):\n            withdraw(500, 501)\n\n    def test_zero_or_negative(self):\n        for amount in [0, -10]:\n            with self.subTest(amount=amount):\n                with self.assertRaises(ValueError):\n                    withdraw(500, amount)' } },
    { exercise: { task: { en: 'Write `TestAverage` for `average(nums)`, which returns the mean as a float and raises `ValueError` for an empty list. Use `assertAlmostEqual` for float results.', hi: '`average(nums)` ke liye `TestAverage` likho, jo mean float mein lautata hai aur khaali list par `ValueError` deta hai. Float results ke liye `assertAlmostEqual` use karo.' }, starter: 'import unittest\n\n\ndef average(nums):\n    if not nums:\n        raise ValueError("empty list")\n    return sum(nums) / len(nums)\n\n\nclass TestAverage(unittest.TestCase):\n    pass\n',
      test: RUN + c`ok, n = _run(TestAverage)
assert ok and n >= 1, "Your tests must pass on the correct average"
def b1(nums):
    return sum(nums) // len(nums) if nums else 0
def b2(nums):
    if not nums:
        return 0
    return sum(nums) / len(nums)
def b3(nums):
    if not nums:
        raise ValueError
    return sum(nums) // len(nums)
def b4(nums):
    if not nums:
        raise ValueError
    return sum(nums) / (len(nums) + 1)
for b in [b1, b2, b3, b4]:
    assert _catches(TestAverage, "average", b), "A buggy average passed your tests; use numbers with a fractional mean and test the empty list"`, solution: 'import unittest\n\n\ndef average(nums):\n    if not nums:\n        raise ValueError("empty list")\n    return sum(nums) / len(nums)\n\n\nclass TestAverage(unittest.TestCase):\n    def test_fractional_mean(self):\n        self.assertAlmostEqual(average([1, 2]), 1.5)\n\n    def test_single(self):\n        self.assertAlmostEqual(average([7]), 7.0)\n\n    def test_empty_raises(self):\n        with self.assertRaises(ValueError):\n            average([])' } },
    { exercise: { task: { en: 'Write `TestGrade` for `grade(marks)`: 90+ → "A", 75–89 → "B", 40–74 → "C", below 40 → "F". Use `subTest` with a table that includes the **boundaries** (90, 89, 75, 74, 40, 39).', hi: '`grade(marks)` ke liye `TestGrade` likho: 90+ → "A", 75–89 → "B", 40–74 → "C", 40 se kam → "F". **Seemaon** (90, 89, 75, 74, 40, 39) wali table ke saath `subTest` use karo.' }, starter: 'import unittest\n\n\ndef grade(marks):\n    if marks >= 90:\n        return "A"\n    if marks >= 75:\n        return "B"\n    if marks >= 40:\n        return "C"\n    return "F"\n\n\nclass TestGrade(unittest.TestCase):\n    pass\n',
      test: RUN + c`ok, n = _run(TestGrade)
assert ok and n >= 1, "Your tests must pass on the correct grade"
def make(a, b, c_):
    return lambda m: "A" if m >= a else "B" if m >= b else "C" if m >= c_ else "F"
for b in [make(91, 75, 40), make(90, 76, 40), make(90, 75, 41), make(89, 75, 40), make(90, 74, 40), make(90, 75, 39)]:
    assert _catches(TestGrade, "grade", b), "A buggy grade passed your tests; test every boundary value"`, solution: 'import unittest\n\n\ndef grade(marks):\n    if marks >= 90:\n        return "A"\n    if marks >= 75:\n        return "B"\n    if marks >= 40:\n        return "C"\n    return "F"\n\n\nclass TestGrade(unittest.TestCase):\n    def test_boundaries(self):\n        table = [(100, "A"), (90, "A"), (89, "B"), (75, "B"), (74, "C"), (40, "C"), (39, "F"), (0, "F")]\n        for marks, want in table:\n            with self.subTest(marks=marks):\n                self.assertEqual(grade(marks), want)' } },
    { exercise: { task: { en: 'Add at least two **doctest** examples to the docstring of `initials(name)` (for example `>>> initials("manish kumar maurya")` followed by `\'M.K.M.\'`).', hi: '`initials(name)` ki docstring mein kam se kam do **doctest** examples jodo (jaise `>>> initials("manish kumar maurya")` aur uske neeche `\'M.K.M.\'`).' }, starter: 'def initials(name):\n    """Return the initials of a name."""\n    return "".join(part[0].upper() + "." for part in name.split())\n',
      test: c`import doctest, io
def _doc(impl):
    runner = doctest.DocTestRunner(verbose=False)
    for t in doctest.DocTestFinder().find(initials, "initials", globs={"initials": impl}):
        runner.run(t, out=io.StringIO().write)
    return runner.failures, runner.tries
f, n = _doc(initials)
assert n >= 2 and f == 0, f"Need at least 2 passing examples (found {n}, failing {f})"
for bug in [lambda s: s[0].upper() + ".", lambda s: "".join(p[0] + "." for p in s.split()), lambda s: ".".join(p[0].upper() for p in s.split())]:
    assert _doc(bug)[0] > 0, "Your examples didn't catch a buggy initials(); use lowercase names with several words"`, solution: 'def initials(name):\n    """Return the initials of a name.\n\n    >>> initials("manish kumar maurya")\n    \'M.K.M.\'\n    >>> initials("asha")\n    \'A.\'\n    """\n    return "".join(part[0].upper() + "." for part in name.split())' } },
    { exercise: { task: { en: 'Write `TestRemind` using `unittest.mock.Mock` to test `remind(student, send)`: when fees are due, `send` must be called **once** with the phone and the exact message; when nothing is due, `send` must **not** be called.', hi: '`unittest.mock.Mock` se `remind(student, send)` ke liye `TestRemind` likho: fees baaki ho to `send` phone aur bilkul sahi message ke saath **ek baar** bulaya jaaye; kuch baaki na ho to `send` **na** bulaya jaaye.' }, starter: 'import unittest\nfrom unittest.mock import Mock\n\n\ndef remind(student, send):\n    if student["fees_due"] > 0:\n        send(student["phone"], f"Fees due: Rs {student[\'fees_due\']}")\n        return True\n    return False\n\n\nclass TestRemind(unittest.TestCase):\n    pass\n',
      test: RUN + c`ok, n = _run(TestRemind)
assert ok and n >= 2, "Need at least 2 passing tests (due and not due)"
def b1(student, send):
    send(student["phone"], f"Fees due: Rs {student['fees_due']}")
    return True
def b2(student, send):
    if student["fees_due"] > 0:
        send(student["phone"], "Please pay your fees")
        return True
    return False
def b3(student, send):
    return student["fees_due"] > 0
def b4(student, send):
    if student["fees_due"] > 0:
        send(student["phone"], f"Fees due: Rs {student['fees_due']}")
        send(student["phone"], f"Fees due: Rs {student['fees_due']}")
        return True
    return False
for b in [b1, b2, b3, b4]:
    assert _catches(TestRemind, "remind", b), "A buggy remind passed; use assert_called_once_with and assert_not_called"`, solution: 'import unittest\nfrom unittest.mock import Mock\n\n\ndef remind(student, send):\n    if student["fees_due"] > 0:\n        send(student["phone"], f"Fees due: Rs {student[\'fees_due\']}")\n        return True\n    return False\n\n\nclass TestRemind(unittest.TestCase):\n    def test_sends_when_due(self):\n        send = Mock()\n        self.assertTrue(remind({"phone": "98765", "fees_due": 500}, send))\n        send.assert_called_once_with("98765", "Fees due: Rs 500")\n\n    def test_silent_when_paid(self):\n        send = Mock()\n        self.assertFalse(remind({"phone": "98765", "fees_due": 0}, send))\n        send.assert_not_called()' } },
    { exercise: { task: { en: 'Build a tiny test runner: `run_tests(tests)` takes a list of test functions, calls each one, and returns a dict `name → "PASS"`, `"FAIL"` (raised `AssertionError`) or `"ERROR"` (raised anything else).', hi: 'Chhota test runner banao: `run_tests(tests)` test functions ki list le, har ek bulaye, aur dict `name → "PASS"`, `"FAIL"` (`AssertionError` aaya) ya `"ERROR"` (kuch aur aaya) lautaye.' }, starter: 'def run_tests(tests):\n    pass\n',
      test: c`def test_ok():
    assert 1 + 1 == 2
def test_bad():
    assert 1 + 1 == 3
def test_crash():
    {}["x"]
assert run_tests([test_ok, test_bad, test_crash]) == {"test_ok": "PASS", "test_bad": "FAIL", "test_crash": "ERROR"}
assert run_tests([]) == {}`, solution: 'def run_tests(tests):\n    results = {}\n    for test in tests:\n        try:\n            test()\n            results[test.__name__] = "PASS"\n        except AssertionError:\n            results[test.__name__] = "FAIL"\n        except Exception:\n            results[test.__name__] = "ERROR"\n    return results' } },

    { h: { en: 'Practice: find and fix the bug', hi: 'Practice: bug dhoondho aur theek karo' } },
    { exercise: { task: { en: '`count_vowels` gives wrong answers for some words. Find the bug and fix it (it should count a, e, i, o, u in any case).', hi: '`count_vowels` kuch shabdon par galat jawab deta hai. Bug dhoondho aur theek karo (ye kisi bhi case mein a, e, i, o, u gine).' }, starter: 'def count_vowels(text):\n    count = 0\n    for ch in text:\n        if ch in "aeiou":\n            count += 1\n    return count\n',
      test: c`assert count_vowels("India") == 3, f"count_vowels('India') should be 3, got {count_vowels('India')}"
assert count_vowels("AEIOU xyz") == 5 and count_vowels("rhythm") == 0 and count_vowels("") == 0`, solution: 'def count_vowels(text):\n    count = 0\n    for ch in text.lower():\n        if ch in "aeiou":\n            count += 1\n    return count' } },
    { exercise: { task: { en: '`last_n(items, n)` should return the last n items, but it returns one too many. Fix it (and make `n = 0` return `[]`).', hi: '`last_n(items, n)` ko aakhri n items lautane chahiye, par ye ek zyada lautata hai. Theek karo (aur `n = 0` par `[]` lautao).' }, starter: 'def last_n(items, n):\n    return items[-n - 1:]\n',
      test: c`assert last_n([1, 2, 3, 4, 5], 2) == [4, 5], f"Got {last_n([1, 2, 3, 4, 5], 2)}"
assert last_n([1, 2, 3], 3) == [1, 2, 3] and last_n([1, 2, 3], 0) == [] and last_n([], 2) == []`, solution: 'def last_n(items, n):\n    if n <= 0:\n        return []\n    return items[-n:]' } },
    { exercise: { task: { en: 'Each call of `add_item("x")` without a basket should start a **new** basket, but items pile up across calls. Fix the mutable-default bug.', hi: 'Bina basket ke `add_item("x")` ki har call ko **nayi** basket shuru karni chahiye, par items calls ke beech jamte jaate hain. Mutable-default bug theek karo.' }, starter: 'def add_item(item, basket=[]):\n    basket.append(item)\n    return basket\n',
      test: c`assert add_item("pen") == ["pen"] and add_item("book") == ["book"], "Each call should get a fresh basket"
mine = ["bag"]
assert add_item("pen", mine) == ["bag", "pen"] and mine == ["bag", "pen"]`, solution: 'def add_item(item, basket=None):\n    if basket is None:\n        basket = []\n    basket.append(item)\n    return basket' } },
    { exercise: { task: { en: '`all_positive(nums)` returns True too early. Fix it so it returns True only if **every** number is greater than 0 (True for an empty list).', hi: '`all_positive(nums)` jaldi True lauta deta hai. Theek karo taaki **har** number 0 se bada ho tabhi True lautaye (khaali list par True).' }, starter: 'def all_positive(nums):\n    for n in nums:\n        if n > 0:\n            return True\n        else:\n            return False\n',
      test: c`assert all_positive([1, 2, -3]) is False, "all_positive([1, 2, -3]) should be False"
assert all_positive([5, 1]) is True and all_positive([]) is True and all_positive([0]) is False`, solution: 'def all_positive(nums):\n    for n in nums:\n        if n <= 0:\n            return False\n    return True' } },
    { exercise: { task: { en: '`find_max(nums)` is wrong when all numbers are negative. Fix it without using `max()`; raise `ValueError` for an empty list.', hi: 'Saare numbers negative hon to `find_max(nums)` galat hai. `max()` ke bina theek karo; khaali list par `ValueError` do.' }, starter: 'def find_max(nums):\n    best = 0\n    for n in nums:\n        if n > best:\n            best = n\n    return best\n',
      test: c`import linecache, re
assert not re.search(r"\bmax\(", "".join(linecache.getlines("main.py"))), "Don't use max()"
assert find_max([-5, -2, -9]) == -2, f"Got {find_max([-5, -2, -9])}"
assert find_max([3, 8, 1]) == 8 and find_max([-1]) == -1
try:
    find_max([])
    raise AssertionError("Empty list should raise ValueError")
except ValueError:
    pass`, solution: 'def find_max(nums):\n    if not nums:\n        raise ValueError("empty list")\n    best = nums[0]\n    for n in nums[1:]:\n        if n > best:\n            best = n\n    return best' } },
    { exercise: { task: { en: '`percentage(part, total)` returns 0 for most inputs. Find the bug and fix it so it returns the percentage rounded to 1 decimal.', hi: '`percentage(part, total)` zyaadatar inputs par 0 lautata hai. Bug dhoondho aur theek karo taaki ye 1 decimal tak round percentage lautaye.' }, starter: 'def percentage(part, total):\n    return round(part // total * 100, 1)\n',
      test: c`assert percentage(45, 60) == 75.0, f"Got {percentage(45, 60)}"
assert percentage(1, 3) == 33.3 and percentage(60, 60) == 100.0 and percentage(0, 7) == 0.0`, solution: 'def percentage(part, total):\n    return round(part / total * 100, 1)' } },
    { exercise: { task: { en: 'Write `make_logger(name, stream)` that returns a logger at level INFO writing to `stream` with the format `"%(levelname)s:%(message)s"` (remove old handlers first and set `propagate = False`). Then write `check_orders(orders, logger)`: for each `(order_id, amount)` log `ERROR "bad amount <id>"` if amount <= 0, `WARNING "big order <id>"` if amount > 1000, else `INFO "ok <id>"`.', hi: '`make_logger(name, stream)` likho jo INFO level ka logger lautaye jo `stream` mein `"%(levelname)s:%(message)s"` format se likhe (pehle purane handlers hatao aur `propagate = False` karo). Phir `check_orders(orders, logger)` likho: har `(order_id, amount)` ke liye amount <= 0 par `ERROR "bad amount <id>"`, amount > 1000 par `WARNING "big order <id>"`, warna `INFO "ok <id>"` log karo.' }, starter: 'import logging\n',
      test: c`import io, logging
buf = io.StringIO()
lg = make_logger("orders", buf)
lg2 = make_logger("orders", buf)
assert lg is lg2 and lg.level == logging.INFO and lg.propagate is False
check_orders([("A1", 500), ("A2", 5000), ("A3", 0)], lg)
lg.debug("hidden")
assert buf.getvalue() == "INFO:ok A1\nWARNING:big order A2\nERROR:bad amount A3\n", f"Got {buf.getvalue()!r}"`, solution: 'import logging\n\n\ndef make_logger(name, stream):\n    logger = logging.getLogger(name)\n    logger.handlers.clear()\n    handler = logging.StreamHandler(stream)\n    handler.setFormatter(logging.Formatter("%(levelname)s:%(message)s"))\n    logger.addHandler(handler)\n    logger.setLevel(logging.INFO)\n    logger.propagate = False\n    return logger\n\n\ndef check_orders(orders, logger):\n    for order_id, amount in orders:\n        if amount <= 0:\n            logger.error("bad amount %s", order_id)\n        elif amount > 1000:\n            logger.warning("big order %s", order_id)\n        else:\n            logger.info("ok %s", order_id)' } },
    { exercise: { task: { en: '**[LeetCode 278: First Bad Version](https://leetcode.com/problems/first-bad-version/).** Versions 1…n; from some version on, every version is bad. Write `first_bad_version(n, is_bad)` that finds the first bad one with **binary search** (as few calls to `is_bad` as possible; this is how `git bisect` hunts down the change that introduced a bug).', hi: '**[LeetCode 278: First Bad Version](https://leetcode.com/problems/first-bad-version/).** Versions 1…n; kisi version se aage sab kharab hain. `first_bad_version(n, is_bad)` likho jo **binary search** se pehla kharab dhoondhe (`is_bad` ki kam se kam calls; `git bisect` isi tarah bug laane wala badlav dhoondhta hai).' }, starter: 'def first_bad_version(n, is_bad):\n    for v in range(1, n + 1):\n        if is_bad(v):\n            return v\n',
      test: c`calls = []
def make(bad):
    def is_bad(v):
        calls.append(v)
        if len(calls) > 40:
            raise AssertionError("More than 40 calls to is_bad; use binary search")
        return v >= bad
    return is_bad
for n, bad in [(5, 4), (1, 1), (10, 1), (10, 10), (2 ** 31 - 1, 1702766719)]:
    calls.clear()
    assert first_bad_version(n, make(bad)) == bad, f"n={n}, first bad={bad}"
    assert len(calls) <= 40, f"Used {len(calls)} calls; use binary search"`, solution: 'def first_bad_version(n, is_bad):\n    lo, hi = 1, n\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if is_bad(mid):\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo' } },
  ],
};
