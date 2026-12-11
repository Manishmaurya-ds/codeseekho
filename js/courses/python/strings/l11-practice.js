// Python › Working with text › 11. String problems and LeetCode practice. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'strings-practice',
  title: { en: 'String problems: interview and LeetCode practice', hi: 'String problems: interview aur LeetCode practice' },
  blocks: [
    { en: `String questions are the most common type in coding interviews and online tests. This lesson solves real LeetCode problems using **only** what this section taught: indexing, slicing, methods, \`split\`/\`join\`, \`translate\`, and formatting. Many "hard-looking" problems collapse into one or two lines once you know the right method.

How to approach any string problem:
1. **Restate it** with a tiny example you can check by hand.
2. Ask: *is there a method that already does this?* (\`count\`, \`find\`, \`replace\`, \`split\`, \`strip\`, \`[::-1]\`...)
3. Think about **edge cases**: empty string, one character, all the same character, capitals, spaces at the ends.
4. Write it, run it, then test the edge cases.

Problem statements here are short summaries in our own words; the links open the full problem on LeetCode, where you can submit (choose Python 3). In LeetCode you write the code inside a function and \`return\` the answer; here we use variables and \`print\` (functions come in a later chapter).`,
      hi: `String sawaal coding interviews aur online tests mein sabse aam hain. Ye lesson asli LeetCode problems **sirf** isi section ki cheezon se hal karta hai: indexing, slicing, methods, \`split\`/\`join\`, \`translate\` aur formatting. Sahi method pata ho to bahut saare "mushkil dikhne wale" problems ek-do line mein simat jaate hain.

Kisi bhi string problem ko kaise pakdein:
1. **Apne shabdon mein dohraao**, ek chhote example ke saath jo haath se check ho sake.
2. Poochho: *kya koi method pehle se ye karta hai?* (\`count\`, \`find\`, \`replace\`, \`split\`, \`strip\`, \`[::-1]\`...)
3. **Edge cases** socho: empty string, ek character, sab same character, capitals, ends par spaces.
4. Likho, chalao, phir edge cases test karo.

Yahan problem statements hamare apne shabdon mein chhota saar hain; links LeetCode par poora problem kholte hain, jahan submit kar sakte ho (Python 3 chuno). LeetCode mein code function ke andar likh kar answer \`return\` karte ho; yahan hum variables aur \`print\` use karte hain (functions aage ke chapter mein).` },

    { h: { en: 'Solved: Valid Palindrome (LeetCode 125)', hi: 'Hal kiya: Valid Palindrome (LeetCode 125)' } },
    { en: `[LeetCode 125](https://leetcode.com/problems/valid-palindrome/): after making every letter small and removing everything that is **not** a letter or digit, does the text read the same backwards? "A man, a plan, a canal: Panama" → "amanaplanacanalpanama" → yes.

Plan: lower-case, delete punctuation and spaces with \`translate\`, compare with the reverse.`,
      hi: `[LeetCode 125](https://leetcode.com/problems/valid-palindrome/): har letter small karke aur jo letter ya digit **nahi** hai wo sab hata kar, kya text ulta padhne par same hai? "A man, a plan, a canal: Panama" → "amanaplanacanalpanama" → haan.

Plan: lower karo, \`translate\` se punctuation aur spaces mitao, ulte se compare karo.` },
    { title: { en: 'Valid Palindrome', hi: 'Valid Palindrome' },
      code: c`import string

s = "A man, a plan, a canal: Panama"
remove = string.punctuation + " "
clean = s.lower().translate(str.maketrans("", "", remove))
print(clean)
print(clean == clean[::-1])` },
    { how: { en: `- **Line 1** the \`string\` module gives \`string.punctuation\`, all 32 ASCII punctuation marks.
- **Line 4** characters to delete: punctuation plus space.
- **Line 5** lower-case first, then delete in one pass → amanaplanacanalpanama.
- **Line 7** palindrome check → True. (For text with non-English symbols you'd filter with a loop and \`isalnum()\`.)`,
      hi: `- **Line 1** \`string\` module \`string.punctuation\` deta hai, saare 32 ASCII punctuation marks.
- **Line 4** mitane wale characters: punctuation aur space.
- **Line 5** pehle lower, phir ek pass mein delete → amanaplanacanalpanama.
- **Line 7** palindrome check → True. (Non-English symbols wale text ke liye loop aur \`isalnum()\` se filter karte.)` } },

    { h: { en: 'Solved: Roman to Integer (LeetCode 13)', hi: 'Hal kiya: Roman to Integer (LeetCode 13)' } },
    { en: `[LeetCode 13](https://leetcode.com/problems/roman-to-integer/): convert a Roman numeral like "MCMXCIV" to 1994. Symbols: I=1, V=5, X=10, L=50, C=100, D=500, M=1000. A smaller symbol **before** a bigger one is subtracted (IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900).

A clever loop-free idea: **rewrite the six subtractive pairs in additive form** (IV → IIII, IX → VIIII, XL → XXXX, XC → LXXXX, CD → CCCC, CM → DCCCC). Now every symbol simply adds its value, so the answer is a sum of \`count × value\`.`,
      hi: `[LeetCode 13](https://leetcode.com/problems/roman-to-integer/): "MCMXCIV" jaise Roman numeral ko 1994 mein badlo. Symbols: I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Bade se **pehle** chhota symbol ghataya jaata hai (IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900).

Ek chalaak bina-loop idea: **chhah ghataane wale jodon ko jodne wale roop mein likho** (IV → IIII, IX → VIIII, XL → XXXX, XC → LXXXX, CD → CCCC, CM → DCCCC). Ab har symbol bas apni value jodta hai, isliye jawab \`count × value\` ka jod hai.` },
    { title: { en: 'Roman to Integer', hi: 'Roman to Integer' },
      code: c`s = "MCMXCIV"
t = (s.replace("IV", "IIII").replace("IX", "VIIII")
      .replace("XL", "XXXX").replace("XC", "LXXXX")
      .replace("CD", "CCCC").replace("CM", "DCCCC"))
print(t)
total = (t.count("I") * 1 + t.count("V") * 5 + t.count("X") * 10
         + t.count("L") * 50 + t.count("C") * 100
         + t.count("D") * 500 + t.count("M") * 1000)
print(total)` },
    { how: { en: `- **Lines 2–4** the brackets let one long expression continue over several lines. Each \`replace\` rewrites one pair: MCMXCIV → M DCCCC LXXXX IIII.
- **Line 5** prints MDCCCCLXXXXIIII.
- **Lines 6–8** 1000 + 500 + 4×100 + 50 + 4×10 + 4×1 = **1994**.`,
      hi: `- **Line 2–4** brackets ek lambe expression ko kai lines tak chalne dete hain. Har \`replace\` ek jodi dobara likhta hai: MCMXCIV → M DCCCC LXXXX IIII.
- **Line 5** MDCCCCLXXXXIIII print karta hai.
- **Line 6–8** 1000 + 500 + 4×100 + 50 + 4×10 + 4×1 = **1994**.` } },

    { h: { en: 'Solved: Repeated Substring Pattern (LeetCode 459)', hi: 'Hal kiya: Repeated Substring Pattern (LeetCode 459)' } },
    { en: `[LeetCode 459](https://leetcode.com/problems/repeated-substring-pattern/): can \`s\` be built by repeating one of its substrings? "abab" = "ab" × 2 → yes; "aba" → no.

The famous trick: double the string and cut off the first and last character. If \`s\` is made of a repeated block, it will appear **inside** that shorter doubled string; otherwise it can only appear at the very start and end, which we removed.`,
      hi: `[LeetCode 459](https://leetcode.com/problems/repeated-substring-pattern/): kya \`s\` apne kisi substring ko repeat karke ban sakti hai? "abab" = "ab" × 2 → haan; "aba" → nahi.

Mashhoor trick: string ko double karo aur pehla aur aakhri character kaat do. Agar \`s\` repeated block se bani hai to wo us chhoti doubled string ke **andar** milegi; warna wo sirf bilkul shuru aur end par mil sakti thi, jo humne hata diya.` },
    { title: { en: 'Repeated Substring Pattern', hi: 'Repeated Substring Pattern' },
      code: c`s = "abcabc"
doubled = (s + s)[1:-1]
print(doubled, s in doubled)

s = "abcab"
print((s + s)[1:-1], s in (s + s)[1:-1])` },
    { how: { en: `- **Line 2** "abcabcabcabc" without its ends → "bcabcabcab".
- **Line 3** "abcabc" is found inside (starting at position 2) → True.
- **Line 6** for "abcab" the trimmed double is "bcababca", and "abcab" is not inside → False.`,
      hi: `- **Line 2** "abcabcabcabc" bina ends → "bcabcabcab".
- **Line 3** "abcabc" andar mil gaya (position 2 se) → True.
- **Line 6** "abcab" ke liye kata hua double "bcababca" hai, aur "abcab" andar nahi → False.` } },

    { h: { en: 'Solved: Reverse Prefix and Halves Alike', hi: 'Hal kiya: Reverse Prefix aur Halves Alike' } },
    { title: { en: 'Reverse Prefix of Word (LeetCode 2000)', hi: 'Reverse Prefix of Word (LeetCode 2000)' },
      code: c`word = "abcdefd"
ch = "d"
i = word.find(ch)
print(word[:i + 1][::-1] + word[i + 1:])

word = "abcd"
ch = "z"
i = word.find(ch)
print(word[:i + 1][::-1] + word[i + 1:])` },
    { how: { en: `[LeetCode 2000](https://leetcode.com/problems/reverse-prefix-of-word/): reverse the part of \`word\` from the start up to and including the first \`ch\`.
- **Line 3** the first "d" is at 3. **Line 4** reverse "abcd" → "dcba", add the rest "efd" → dcbaefd.
- **Lines 6–9** when \`ch\` is missing, \`find\` gives -1, so \`word[:0]\` is "" and \`word[0:]\` is the whole word → abcd unchanged. The -1 works for us here!`,
      hi: `[LeetCode 2000](https://leetcode.com/problems/reverse-prefix-of-word/): \`word\` ka shuru se pehle \`ch\` tak (usko milakar) ka hissa ulta karo.
- **Line 3** pehla "d" 3 par. **Line 4** "abcd" ulta → "dcba", baaki "efd" jodo → dcbaefd.
- **Line 6–9** jab \`ch\` na ho, \`find\` -1 deta hai, isliye \`word[:0]\` "" aur \`word[0:]\` poora shabd → abcd bina badle. Yahan -1 hamare kaam aaya!` } },
    { title: { en: 'Determine if String Halves Are Alike (LeetCode 1704)', hi: 'Determine if String Halves Are Alike (LeetCode 1704)' },
      code: c`s = "textbook"
half = len(s) // 2
a, b = s[:half], s[half:]
no_vowels = str.maketrans("", "", "aeiouAEIOU")
va = len(a) - len(a.translate(no_vowels))
vb = len(b) - len(b.translate(no_vowels))
print(a, va, b, vb, va == vb)` },
    { how: { en: `[LeetCode 1704](https://leetcode.com/problems/determine-if-string-halves-are-alike/): split an even-length string into two halves; do they have the same number of vowels?
- **Line 3** "text" and "book".
- **Lines 5–6** vowels = length before deleting vowels − length after. "text" has 1, "book" has 2.
- **Line 7** text 1 book 2 False.`,
      hi: `[LeetCode 1704](https://leetcode.com/problems/determine-if-string-halves-are-alike/): even-length string ko do aadhon mein todo; kya dono mein barabar vowels hain?
- **Line 3** "text" aur "book".
- **Line 5–6** vowels = vowels mitane se pehle ki length − baad ki length. "text" mein 1, "book" mein 2.
- **Line 7** text 1 book 2 False.` } },
    { tip: { en: `Loops will give you more general tools (checking each character, building results step by step). After the Loops section, come back and try solving these again in a second way. Solving one problem two ways is one of the best ways to improve.`,
      hi: `Loops aapko zyada general tools denge (har character check karna, result kadam-dar-kadam banana). Loops section ke baad wapas aakar inhe doosre tareeke se hal karo. Ek problem do tareekon se hal karna sudharne ka sabse accha tareeka hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 's = "abab"\nprint(s in (s + s)[1:-1])', options: ['True', 'False'], answer: 0, out: true, why: { en: '"abab" is "ab" repeated.', hi: '"abab", "ab" ka repeat hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("IX".replace("IX", "VIIII").count("I"))', answer: '4', out: true, why: { en: 'VIIII has four I.', hi: 'VIIII mein chaar I.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("Hello World".lower())', answer: 'hello world', out: true, why: { en: 'LeetCode 709 in one call.', hi: 'LeetCode 709 ek call mein.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(" ".join("Hello how are you".split()[:2]))', answer: 'Hello how', out: true, why: { en: 'The first k = 2 words.', hi: 'Pehle k = 2 shabd.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("52786".rstrip("02468"))', answer: '527', out: true, why: { en: 'Even digits at the end are removed.', hi: 'End ke even digits hat gaye.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(int(str(9669).replace("6", "9", 1)))', answer: '9969', out: true, why: { en: 'Change only the first 6.', hi: 'Sirf pehla 6 badlo.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(sorted("cab"))', options: ["['a', 'b', 'c']", 'abc', "['c', 'a', 'b']", "('a', 'b', 'c')"], answer: 0, out: true, why: { en: 'sorted returns a list of the characters in order.', hi: 'sorted characters ki kram wali list lautata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'm = "UDLR"\nprint(m.count("U") == m.count("D") and m.count("L") == m.count("R"))', options: ['True', 'False'], answer: 0, out: true, why: { en: 'Up cancels down and left cancels right.', hi: 'Up-down aur left-right ek doosre ko kaat dete hain.' } },
    ] },

    { h: { en: 'Practice: LeetCode problems', hi: 'Practice: LeetCode problems' } },
    { exercise: { task: { en: '[LeetCode 709](https://leetcode.com/problems/to-lower-case/) To Lower Case: print `s` with every capital letter made small.', hi: '[LeetCode 709](https://leetcode.com/problems/to-lower-case/) To Lower Case: `s` ka har capital letter small karke print karo.' }, starter: 's = "Hello"\n',
      test: c`for v in ["Hello", "here", "LOVELY", "MiXeD 123"]:
    assert rerun(s=v) == v.lower()`, solution: 's = "Hello"\nprint(s.lower())' } },
    { exercise: { task: { en: '[LeetCode 344](https://leetcode.com/problems/reverse-string/) Reverse String (here the input is a string, not a list): print `s` reversed.', hi: '[LeetCode 344](https://leetcode.com/problems/reverse-string/) Reverse String (yahan input list nahi, string hai): `s` ulta print karo.' }, starter: 's = "hello"\n',
      test: c`for v in ["hello", "Hannah", "a"]:
    assert rerun(s=v) == v[::-1]`, solution: 's = "hello"\nprint(s[::-1])' } },
    { exercise: { task: { en: '[LeetCode 434](https://leetcode.com/problems/number-of-segments-in-a-string/) Number of Segments: print how many groups of non-space characters `s` has.', hi: '[LeetCode 434](https://leetcode.com/problems/number-of-segments-in-a-string/) Number of Segments: `s` mein non-space characters ke kitne group hain print karo.' }, starter: 's = "Hello, my name is John"\n',
      test: c`for v in ["Hello, my name is John", "Hello", "", "   a  b "]:
    assert rerun(s=v) == str(len(v.split()))`, solution: 's = "Hello, my name is John"\nprint(len(s.split()))' } },
    { exercise: { task: { en: '[LeetCode 1816](https://leetcode.com/problems/truncate-sentence/) Truncate Sentence: print only the first `k` words of `s` (words separated by single spaces).', hi: '[LeetCode 1816](https://leetcode.com/problems/truncate-sentence/) Truncate Sentence: `s` ke sirf pehle `k` shabd print karo (single spaces se alag).' }, starter: 's = "Hello how are you Contestant"\nk = 4\n',
      test: c`for s, k in [("Hello how are you Contestant", 4), ("What is the solution to this problem", 4), ("chopper is not a tanuki", 5)]:
    assert rerun(s=s, k=k) == " ".join(s.split()[:k])`, solution: 's = "Hello how are you Contestant"\nk = 4\nprint(" ".join(s.split()[:k]))' } },
    { exercise: { task: { en: '[LeetCode 520](https://leetcode.com/problems/detect-capital/) Detect Capital: print `True` if `word` is all capitals, all small, or only the first letter capital; otherwise `False`.', hi: '[LeetCode 520](https://leetcode.com/problems/detect-capital/) Detect Capital: agar `word` poora capital, poora small, ya sirf pehla letter capital hai to `True`, warna `False`.' }, starter: 'word = "USA"\n',
      test: c`for v in ["USA", "FlaG", "leetcode", "Google", "g", "gG"]:
    want = str(v.isupper() or v.islower() or (v[0].isupper() and v[1:].islower()) or len(v) == 1)
    assert rerun(word=v) == want, f"For {v!r} print {want}"`, solution: 'word = "USA"\nprint(word.isupper() or word.islower() or word.istitle())' } },
    { exercise: { task: { en: '[LeetCode 1903](https://leetcode.com/problems/largest-odd-number-in-string/) Largest Odd Number in String: `num` is a string of digits. Print the largest odd number that is a prefix of `num` (hint: drop even digits from the end). Print an empty line if none.', hi: '[LeetCode 1903](https://leetcode.com/problems/largest-odd-number-in-string/) Largest Odd Number in String: `num` digits ki string hai. Sabse bada odd number jo `num` ka prefix ho print karo (hint: end se even digits hatao). Na ho to khaali line.' }, starter: 'num = "52"\n',
      test: c`for v in ["52", "4206", "35427", "7"]:
    assert rerun(num=v) == v.rstrip("02468")`, solution: 'num = "52"\nprint(num.rstrip("02468"))' } },
    { exercise: { task: { en: '[LeetCode 657](https://leetcode.com/problems/robot-return-to-origin/) Robot Return to Origin: `moves` has U, D, L, R steps. Print `True` if the robot ends where it started.', hi: '[LeetCode 657](https://leetcode.com/problems/robot-return-to-origin/) Robot Return to Origin: `moves` mein U, D, L, R kadam hain. Robot jahan se chala wahin pahunche to `True` print karo.' }, starter: 'moves = "UD"\n',
      test: c`for v in ["UD", "LL", "RRDDLLUU", "URDLU", ""]:
    want = str(v.count("U") == v.count("D") and v.count("L") == v.count("R"))
    assert rerun(moves=v) == want, f"For {v!r} print {want}"`, solution: 'moves = "UD"\nprint(moves.count("U") == moves.count("D") and moves.count("L") == moves.count("R"))' } },
    { exercise: { task: { en: '[LeetCode 2278](https://leetcode.com/problems/percentage-of-letter-in-string/) Percentage of Letter: print the percentage of characters in `s` equal to `letter`, rounded **down** to a whole number.', hi: '[LeetCode 2278](https://leetcode.com/problems/percentage-of-letter-in-string/) Percentage of Letter: `s` ke kitne percent characters `letter` ke barabar hain, poore number tak **neeche** round karke print karo.' }, starter: 's = "foobar"\nletter = "o"\n',
      test: c`for s, l in [("foobar", "o"), ("jjjj", "k"), ("aaab", "a")]:
    assert rerun(s=s, letter=l) == str(s.count(l) * 100 // len(s))`, solution: 's = "foobar"\nletter = "o"\nprint(s.count(letter) * 100 // len(s))' } },
    { exercise: { task: { en: '[LeetCode 1323](https://leetcode.com/problems/maximum-69-number/) Maximum 69 Number: `num` has only digits 6 and 9. Change **at most one** digit to get the largest number, and print it.', hi: '[LeetCode 1323](https://leetcode.com/problems/maximum-69-number/) Maximum 69 Number: `num` mein sirf 6 aur 9 digits hain. **Zyada se zyada ek** digit badal kar sabse bada number banao aur print karo.' }, starter: 'num = 9669\n',
      test: c`for v in [9669, 9996, 9999, 6666]:
    assert rerun(num=v) == str(int(str(v).replace("6", "9", 1)))`, solution: 'num = 9669\nprint(int(str(num).replace("6", "9", 1)))' } },
    { exercise: { task: { en: '[LeetCode 1880](https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/): letters a–j stand for digits 0–9 ("acb" → 021 → 21). Print `True` if the value of `first` + the value of `second` equals the value of `target`. Use `translate`.', hi: '[LeetCode 1880](https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/): letters a–j digits 0–9 hain ("acb" → 021 → 21). Agar `first` ki value + `second` ki value = `target` ki value to `True` print karo. `translate` use karo.' }, starter: 'first = "acb"\nsecond = "cba"\ntarget = "cdb"\n',
      test: c`t = str.maketrans("abcdefghij", "0123456789")
for f, s, g in [("acb", "cba", "cdb"), ("aaa", "a", "aab"), ("aaa", "a", "aaaa")]:
    want = str(int(f.translate(t)) + int(s.translate(t)) == int(g.translate(t)))
    assert rerun(first=f, second=s, target=g) == want`, solution: 'first = "acb"\nsecond = "cba"\ntarget = "cdb"\nt = str.maketrans("abcdefghij", "0123456789")\nprint(int(first.translate(t)) + int(second.translate(t)) == int(target.translate(t)))' } },
    { exercise: { task: { en: '[LeetCode 242](https://leetcode.com/problems/valid-anagram/) Valid Anagram: print `True` if `t` uses exactly the same letters as `s`. New tool: `sorted(text)` gives the characters in order as a list, so two anagrams have equal sorted lists.', hi: '[LeetCode 242](https://leetcode.com/problems/valid-anagram/) Valid Anagram: agar `t` mein bilkul `s` wale letters hain to `True` print karo. Naya tool: `sorted(text)` characters ko kram se list mein deta hai, isliye do anagrams ki sorted lists barabar hoti hain.' }, starter: 's = "anagram"\nt = "nagaram"\n',
      test: c`for s, t in [("anagram", "nagaram"), ("rat", "car"), ("listen", "silent"), ("a", "ab")]:
    assert rerun(s=s, t=t) == str(sorted(s) == sorted(t))`, solution: 's = "anagram"\nt = "nagaram"\nprint(sorted(s) == sorted(t))' } },
    { exercise: { task: { en: '[LeetCode 796](https://leetcode.com/problems/rotate-string/) Rotate String: print `True` if `goal` can be made by moving characters from the front of `s` to the back.', hi: '[LeetCode 796](https://leetcode.com/problems/rotate-string/) Rotate String: agar `s` ke aage ke characters peeche le jaakar `goal` ban sakta hai to `True` print karo.' }, starter: 's = "abcde"\ngoal = "cdeab"\n',
      test: c`for s, g in [("abcde", "cdeab"), ("abcde", "abced"), ("aa", "a")]:
    assert rerun(s=s, goal=g) == str(len(s) == len(g) and g in s + s)`, solution: 's = "abcde"\ngoal = "cdeab"\nprint(len(s) == len(goal) and goal in s + s)' } },
    { exercise: { task: { en: '[LeetCode 1784](https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/): `s` is a binary string starting with `1`. Print `True` if all the 1s are in one block (no `0` followed later by a `1`).', hi: '[LeetCode 1784](https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/): `s` `1` se shuru hone wali binary string hai. Agar saare 1 ek hi block mein hain (koi `0` ke baad phir `1` nahi) to `True`.' }, starter: 's = "1001"\n',
      test: c`for v in ["1001", "110", "1", "1110001"]:
    assert rerun(s=v) == str("01" not in v)`, solution: 's = "1001"\nprint("01" not in s)' } },
    { exercise: { task: { en: '[LeetCode 2124](https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/): `s` has only `a` and `b`. Print `True` if every `a` comes before every `b`.', hi: '[LeetCode 2124](https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/): `s` mein sirf `a` aur `b` hain. Agar har `a` har `b` se pehle aata hai to `True`.' }, starter: 's = "aaabbb"\n',
      test: c`for v in ["aaabbb", "abab", "bbb", "a"]:
    assert rerun(s=v) == str("ba" not in v)`, solution: 's = "aaabbb"\nprint("ba" not in s)' } },
    { exercise: { task: { en: '[LeetCode 2315](https://leetcode.com/problems/count-asterisks/) Count Asterisks: the `|` signs in `s` come in pairs. Print how many `*` are **outside** the pairs. Hint: after `split("|")` the outside parts are at even positions, `[::2]`.', hi: '[LeetCode 2315](https://leetcode.com/problems/count-asterisks/) Count Asterisks: `s` mein `|` jodon mein aate hain. Jodon ke **bahar** kitne `*` hain print karo. Hint: `split("|")` ke baad bahar wale hisse even positions `[::2]` par hain.' }, starter: 's = "l|*e*et|c**o|*de|"\n',
      test: c`for v in ["l|*e*et|c**o|*de|", "iamprogrammer", "yo|uar|e**|b|e***au|tifu|l"]:
    assert rerun(s=v) == str("".join(v.split("|")[::2]).count("*"))`, solution: 's = "l|*e*et|c**o|*de|"\nprint("".join(s.split("|")[::2]).count("*"))' } },
    { exercise: { task: { en: '[LeetCode 2833](https://leetcode.com/problems/furthest-point-from-origin/): `moves` has `L`, `R` and `_` (which can be either). Print the furthest distance from 0 you can reach.', hi: '[LeetCode 2833](https://leetcode.com/problems/furthest-point-from-origin/): `moves` mein `L`, `R` aur `_` (jo kuch bhi ho sakta hai) hain. 0 se sabse door kitna pahunch sakte ho print karo.' }, starter: 'moves = "L_RL__R"\n',
      test: c`for v in ["L_RL__R", "_R__LL_", "_______"]:
    assert rerun(moves=v) == str(abs(v.count("L") - v.count("R")) + v.count("_"))`, solution: 'moves = "L_RL__R"\nprint(abs(moves.count("L") - moves.count("R")) + moves.count("_"))' } },
    { exercise: { task: { en: '[LeetCode 1556](https://leetcode.com/problems/thousand-separator/) Thousand Separator: print `n` with a `.` between every group of three digits (`1234567` → `1.234.567`).', hi: '[LeetCode 1556](https://leetcode.com/problems/thousand-separator/) Thousand Separator: `n` ko teen digits ke har group ke beech `.` ke saath print karo (`1234567` → `1.234.567`).' }, starter: 'n = 1234567\n',
      test: c`for v in [1234567, 987, 1000, 0]:
    assert rerun(n=v) == f"{v:,}".replace(",", ".")`, solution: 'n = 1234567\nprint(f"{n:,}".replace(",", "."))' } },
  ],
};
