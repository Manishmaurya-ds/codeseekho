// Python › Functions › 6. Function practice in LeetCode style. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'functions-practice',
  title: { en: 'Function practice: LeetCode-style problems', hi: 'Function practice: LeetCode-style problems' },
  blocks: [
    { en: `On LeetCode, HackerRank and in most coding interviews you're given a **function header** and must fill in the body so it **returns** the right answer. This lesson trains exactly that format, using everything from the course so far.

Two professional habits to build now:
1. **Decompose**: split a problem into small helper functions with clear names; the main function then reads like a plan.
2. **Test with \`assert\`**: \`assert my_func(input) == expected\` stops with an error if the result is wrong. Write a few asserts, including edge cases, before you submit.

(On LeetCode the function sits inside \`class Solution:\` with a \`self\` parameter; you'll learn classes in the OOP chapter. The logic you write is identical.)`,
      hi: `LeetCode, HackerRank aur zyadatar coding interviews mein aapko **function header** diya jaata hai aur body bharni hoti hai taaki wo sahi answer **return** kare. Ye lesson bilkul isi format ki practice karata hai, ab tak course ki har cheez use karke.

Abhi se banane layak do professional aadatein:
1. **Todo (decompose)**: problem ko saaf naam wale chhote helper functions mein baanto; phir main function ek plan ki tarah padha jaata hai.
2. **\`assert\` se test**: \`assert my_func(input) == expected\` result galat ho to error ke saath ruk jaata hai. Submit se pehle edge cases samet kuch asserts likho.

(LeetCode par function \`class Solution:\` ke andar \`self\` parameter ke saath hota hai; classes OOP chapter mein seekhoge. Aap jo logic likhte ho wo bilkul same hai.)` },

    { h: { en: 'Solved: decomposing a problem', hi: 'Hal kiya: problem ko todna' } },
    { title: { en: 'Password strength with helper functions', hi: 'Helper functions se password strength' },
      code: c`def has_digit(s):
    return any(ch.isdigit() for ch in s)

def has_upper(s):
    return any(ch.isupper() for ch in s)

def has_symbol(s):
    return any(not ch.isalnum() for ch in s)

def strength(password):
    score = 0
    if len(password) >= 8:
        score += 1
    for check in (has_digit, has_upper, has_symbol):
        if check(password):
            score += 1
    return ["Very weak", "Weak", "Okay", "Good", "Strong"][score]

assert strength("abc") == "Very weak"
assert strength("Abcdefg1!") == "Strong"
for p in ["password", "Password1", "P@ss1"]:
    print(p, "->", strength(p))` },
    { how: { en: `- **Lines 1–8** three tiny helpers, each answering one yes/no question.
- **Lines 10–17** the main function reads like the rules: a point for length 8+, and a point for each check that passes (the helpers are stored in a tuple and called in a loop). The score picks a label from a list.
- **Lines 19–20** asserts act as tests: if one fails, Python stops with AssertionError.
- Output: password → Weak, Password1 → Good, P@ss1 → Okay.`,
      hi: `- **Line 1–8** teen chhote helpers, har ek ek haan/na sawaal ka jawab.
- **Line 10–17** main function niyamon ki tarah padha jaata hai: 8+ lambai ka ek point, aur har pass hone wale check ka ek point (helpers tuple mein rakh kar loop mein call). Score list se label chunta hai.
- **Line 19–20** asserts tests ki tarah: ek bhi fail ho to Python AssertionError ke saath rukta hai.
- Output: password → Weak, Password1 → Good, P@ss1 → Okay.` } },

    { h: { en: 'Solved: a LeetCode-style function', hi: 'Hal kiya: LeetCode-style function' } },
    { title: { en: 'Sorting the Sentence (LeetCode 1859)', hi: 'Sorting the Sentence (LeetCode 1859)' },
      code: c`def sort_sentence(s):
    words = s.split()
    ordered = [""] * len(words)
    for w in words:
        position = int(w[-1]) - 1
        ordered[position] = w[:-1]
    return " ".join(ordered)

assert sort_sentence("is2 sentence4 This1 a3") == "This is a sentence"
assert sort_sentence("Myself2 Me1 I4 and3") == "Me Myself and I"
print(sort_sentence("python3 love2 I1"))` },
    { how: { en: `[LeetCode 1859](https://leetcode.com/problems/sorting-the-sentence/): each word ends with its position (1–9). Make a list of empty slots, put each word (without its digit) in slot digit − 1, then join → I love python.`,
      hi: `[LeetCode 1859](https://leetcode.com/problems/sorting-the-sentence/): har shabd apni position (1–9) par khatam hota hai. Khaali slots ki list banao, har shabd (digit ke bina) slot digit − 1 mein rakho, phir join → I love python.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What happens when an assert fails?', hi: 'Assert fail hone par kya hota hai?' }, options: [{ en: 'it prints False and continues', hi: 'False print karke chalta rehta hai' }, { en: 'the program stops with AssertionError', hi: 'program AssertionError ke saath rukta hai' }, { en: 'nothing', hi: 'kuch nahi' }], answer: 1, why: { en: 'That is what makes asserts useful as tests.', hi: 'Isiliye asserts tests ki tarah kaam ke hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def f(nums):\n    return [nums[i] for i in nums]\nprint(f([2, 0, 1]))', answer: '[1, 2, 0]', out: true, why: { en: 'nums[2], nums[0], nums[1].', hi: 'nums[2], nums[0], nums[1].' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'def acr(words, s):\n    return "".join(w[0] for w in words) == s\nprint(acr(["alice", "bob"], "ab"))', answer: 'True', out: true, why: { en: 'First letters joined.', hi: 'Pehle letters jude.' } },
    ] },

    { h: { en: 'Practice: complete the functions', hi: 'Practice: functions poore karo' } },
    { exercise: { task: { en: '[LeetCode 1920](https://leetcode.com/problems/build-array-from-permutation/): return `ans` where `ans[i] = nums[nums[i]]`.', hi: '[LeetCode 1920](https://leetcode.com/problems/build-array-from-permutation/): `ans` return karo jahan `ans[i] = nums[nums[i]]`.' }, starter: 'def build_array(nums):\n    pass\n',
      test: c`assert build_array([0, 2, 1, 5, 3, 4]) == [0, 1, 2, 4, 5, 3]
assert build_array([5, 0, 1, 2, 3, 4]) == [4, 5, 0, 1, 2, 3]`, solution: 'def build_array(nums):\n    return [nums[nums[i]] for i in range(len(nums))]' } },
    { exercise: { task: { en: '[LeetCode 2160](https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/): split the 4 digits of `num` into two 2-digit numbers (leading zeros allowed) with the smallest possible sum; return that sum. Hint: sort the digits; pair the two smallest as tens digits.', hi: '[LeetCode 2160](https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/): `num` ke 4 digits ko do 2-digit numbers mein baanto (shuru mein zero chalega) jinka jod sabse kam ho; wo jod return karo. Hint: digits sort karo; do sabse chhote dahaai ke digits banao.' }, starter: 'def minimum_sum(num):\n    pass\n',
      test: c`assert minimum_sum(2932) == 52
assert minimum_sum(4009) == 13
assert minimum_sum(1111) == 22`, solution: 'def minimum_sum(num):\n    d = sorted(int(ch) for ch in str(num))\n    return (d[0] * 10 + d[2]) + (d[1] * 10 + d[3])' } },
    { exercise: { task: { en: '[LeetCode 1773](https://leetcode.com/problems/count-items-matching-a-rule/): each item is `[type, color, name]`. Return how many items match `rule_key` ("type", "color" or "name") with value `rule_value`.', hi: '[LeetCode 1773](https://leetcode.com/problems/count-items-matching-a-rule/): har item `[type, color, name]` hai. Kitne items `rule_key` ("type", "color" ya "name") par value `rule_value` se match karte hain return karo.' }, starter: 'def count_matches(items, rule_key, rule_value):\n    pass\n',
      test: c`items = [["phone", "blue", "pixel"], ["computer", "silver", "lenovo"], ["phone", "gold", "iphone"]]
assert count_matches(items, "color", "silver") == 1
assert count_matches(items, "type", "phone") == 2
assert count_matches(items, "name", "nokia") == 0`, solution: 'def count_matches(items, rule_key, rule_value):\n    index = {"type": 0, "color": 1, "name": 2}[rule_key]\n    return sum(1 for item in items if item[index] == rule_value)' } },
    { exercise: { task: { en: '[LeetCode 2114](https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/): return the largest number of words in any sentence of `sentences`.', hi: '[LeetCode 2114](https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/): `sentences` ke kisi bhi sentence mein shabdon ki sabse badi ginti return karo.' }, starter: 'def most_words_found(sentences):\n    pass\n',
      test: c`assert most_words_found(["alice and bob love leetcode", "i think so too", "this is great thanks very much"]) == 6
assert most_words_found(["please wait", "continue to fight", "continue to win"]) == 3`, solution: 'def most_words_found(sentences):\n    return max(len(s.split()) for s in sentences)' } },
    { exercise: { task: { en: '[LeetCode 2185](https://leetcode.com/problems/counting-words-with-a-given-prefix/): return how many words in `words` start with `pref`.', hi: '[LeetCode 2185](https://leetcode.com/problems/counting-words-with-a-given-prefix/): `words` mein kitne shabd `pref` se shuru hote hain return karo.' }, starter: 'def prefix_count(words, pref):\n    pass\n',
      test: c`assert prefix_count(["pay", "attention", "practice", "attend"], "at") == 2
assert prefix_count(["leetcode", "win", "loops", "success"], "code") == 0`, solution: 'def prefix_count(words, pref):\n    return sum(1 for w in words if w.startswith(pref))' } },
    { exercise: { task: { en: '[LeetCode 2942](https://leetcode.com/problems/find-words-containing-character/): return the list of indices of the words that contain the character `x`.', hi: '[LeetCode 2942](https://leetcode.com/problems/find-words-containing-character/): jin shabdon mein character `x` hai unke indices ki list return karo.' }, starter: 'def find_words_containing(words, x):\n    pass\n',
      test: c`assert find_words_containing(["leet", "code"], "e") == [0, 1]
assert find_words_containing(["abc", "bcd", "aaaa", "cbc"], "a") == [0, 2]
assert find_words_containing(["abc"], "z") == []`, solution: 'def find_words_containing(words, x):\n    return [i for i, w in enumerate(words) if x in w]' } },
    { exercise: { task: { en: '[LeetCode 2798](https://leetcode.com/problems/number-of-employees-who-met-the-target/): return how many employees worked at least `target` hours.', hi: '[LeetCode 2798](https://leetcode.com/problems/number-of-employees-who-met-the-target/): kitne employees ne kam se kam `target` ghante kaam kiya return karo.' }, starter: 'def met_target(hours, target):\n    pass\n',
      test: c`assert met_target([0, 1, 2, 3, 4], 2) == 3
assert met_target([5, 1, 4, 2, 2], 6) == 0`, solution: 'def met_target(hours, target):\n    return sum(1 for h in hours if h >= target)' } },
    { exercise: { task: { en: '[LeetCode 3065](https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-i/): one operation removes the smallest number. Return how many operations are needed so every remaining number is ≥ k.', hi: '[LeetCode 3065](https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-i/): ek operation sabse chhota number hatata hai. Kitne operations chahiye taaki har bacha number ≥ k ho, return karo.' }, starter: 'def min_operations(nums, k):\n    pass\n',
      test: c`assert min_operations([2, 11, 10, 1, 3], 10) == 3
assert min_operations([1, 1, 2, 4, 9], 1) == 0
assert min_operations([1, 1, 2, 4, 9], 9) == 4`, solution: 'def min_operations(nums, k):\n    return sum(1 for n in nums if n < k)' } },
    { exercise: { task: { en: '[LeetCode 2652](https://leetcode.com/problems/sum-multiples/): return the sum of all numbers from 1 to n divisible by 3, 5 or 7.', hi: '[LeetCode 2652](https://leetcode.com/problems/sum-multiples/): 1 se n tak ke un saare numbers ka jod return karo jo 3, 5 ya 7 se divisible hain.' }, starter: 'def sum_of_multiples(n):\n    pass\n',
      test: c`assert sum_of_multiples(7) == 21
assert sum_of_multiples(10) == 40
assert sum_of_multiples(9) == 30`, solution: 'def sum_of_multiples(n):\n    return sum(i for i in range(1, n + 1) if i % 3 == 0 or i % 5 == 0 or i % 7 == 0)' } },
    { exercise: { task: { en: '[LeetCode 1748](https://leetcode.com/problems/sum-of-unique-elements/): return the sum of the numbers that appear exactly once.', hi: '[LeetCode 1748](https://leetcode.com/problems/sum-of-unique-elements/): jo numbers bilkul ek baar aate hain unka jod return karo.' }, starter: 'def sum_of_unique(nums):\n    pass\n',
      test: c`assert sum_of_unique([1, 2, 3, 2]) == 4
assert sum_of_unique([1, 1, 1, 1, 1]) == 0
assert sum_of_unique([1, 2, 3, 4, 5]) == 15`, solution: 'from collections import Counter\n\ndef sum_of_unique(nums):\n    count = Counter(nums)\n    return sum(n for n, c in count.items() if c == 1)' } },
    { exercise: { task: { en: '[LeetCode 2006](https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/): return the number of pairs i < j with `|nums[i] − nums[j]| == k`.', hi: '[LeetCode 2006](https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/): aisi jodiyon i < j ki ginti return karo jahan `|nums[i] − nums[j]| == k`.' }, starter: 'def count_k_difference(nums, k):\n    pass\n',
      test: c`assert count_k_difference([1, 2, 2, 1], 1) == 4
assert count_k_difference([1, 3], 3) == 0
assert count_k_difference([3, 2, 1, 5, 4], 2) == 3`, solution: 'def count_k_difference(nums, k):\n    count = 0\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if abs(nums[i] - nums[j]) == k:\n                count += 1\n    return count' } },
    { exercise: { task: { en: '[LeetCode 1979](https://leetcode.com/problems/find-greatest-common-divisor-of-array/): return the GCD of the smallest and the largest number in `nums` (write your own gcd helper).', hi: '[LeetCode 1979](https://leetcode.com/problems/find-greatest-common-divisor-of-array/): `nums` ke sabse chhote aur sabse bade number ka GCD return karo (apna gcd helper likho).' }, starter: 'def find_gcd(nums):\n    pass\n',
      test: c`assert find_gcd([2, 5, 6, 9, 10]) == 2
assert find_gcd([7, 5, 6, 8, 3]) == 1
assert find_gcd([3, 3]) == 3`, solution: 'def gcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n\ndef find_gcd(nums):\n    return gcd(min(nums), max(nums))' } },
    { exercise: { task: { en: '[LeetCode 2441](https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/): return the largest positive k such that −k is also in `nums`, or −1.', hi: '[LeetCode 2441](https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/): sabse bada positive k return karo jiska −k bhi `nums` mein ho, warna −1.' }, starter: 'def find_max_k(nums):\n    pass\n',
      test: c`assert find_max_k([-1, 2, -3, 3]) == 3
assert find_max_k([-1, 10, 6, 7, -7, 1]) == 7
assert find_max_k([-10, 8, 6, 7, -2, -3]) == -1`, solution: 'def find_max_k(nums):\n    s = set(nums)\n    best = -1\n    for n in nums:\n        if n > 0 and -n in s and n > best:\n            best = n\n    return best' } },
    { exercise: { task: { en: '[LeetCode 1528](https://leetcode.com/problems/shuffle-string/): character `s[i]` must move to position `indices[i]`. Return the shuffled string.', hi: '[LeetCode 1528](https://leetcode.com/problems/shuffle-string/): character `s[i]` ko position `indices[i]` par jaana hai. Shuffled string return karo.' }, starter: 'def restore_string(s, indices):\n    pass\n',
      test: c`assert restore_string("codeleet", [4, 5, 6, 7, 0, 2, 1, 3]) == "leetcode"
assert restore_string("abc", [0, 1, 2]) == "abc"`, solution: 'def restore_string(s, indices):\n    result = [""] * len(s)\n    for ch, i in zip(s, indices):\n        result[i] = ch\n    return "".join(result)' } },
    { exercise: { task: { en: '[LeetCode 2828](https://leetcode.com/problems/check-if-a-string-is-an-acronym-of-words/): return `True` if `s` is formed by the first letters of `words` in order.', hi: '[LeetCode 2828](https://leetcode.com/problems/check-if-a-string-is-an-acronym-of-words/): agar `s` `words` ke pehle letters se kram se bana hai to `True` return karo.' }, starter: 'def is_acronym(words, s):\n    pass\n',
      test: c`assert is_acronym(["alice", "bob", "charlie"], "abc") is True
assert is_acronym(["an", "apple"], "a") is False
assert is_acronym(["never", "gonna", "give"], "ngg") is True`, solution: 'def is_acronym(words, s):\n    return "".join(w[0] for w in words) == s' } },
    { exercise: { task: { en: '[LeetCode 2367](https://leetcode.com/problems/number-of-arithmetic-triplets/): `nums` is strictly increasing. Return how many triplets i < j < k have `nums[j] − nums[i] == diff` and `nums[k] − nums[j] == diff`. Hint: use a set.', hi: '[LeetCode 2367](https://leetcode.com/problems/number-of-arithmetic-triplets/): `nums` strictly badhta hai. Kitne triplets i < j < k mein `nums[j] − nums[i] == diff` aur `nums[k] − nums[j] == diff` hai return karo. Hint: set use karo.' }, starter: 'def arithmetic_triplets(nums, diff):\n    pass\n',
      test: c`assert arithmetic_triplets([0, 1, 4, 6, 7, 10], 3) == 2
assert arithmetic_triplets([4, 5, 6, 7, 8, 9], 2) == 2`, solution: 'def arithmetic_triplets(nums, diff):\n    s = set(nums)\n    return sum(1 for n in nums if n + diff in s and n + 2 * diff in s)' } },
    { exercise: { task: { en: '[LeetCode 1309](https://leetcode.com/problems/decrypt-string-from-alphabet-to-integer-mapping/): "1"–"9" map to a–i, and "10#"–"26#" map to j–z. Decode `s`. Hint: walk the string; if the character 2 ahead is "#", take two digits.', hi: '[LeetCode 1309](https://leetcode.com/problems/decrypt-string-from-alphabet-to-integer-mapping/): "1"–"9" a–i se, aur "10#"–"26#" j–z se map hote hain. `s` decode karo. Hint: string par chalo; agar 2 aage "#" ho to do digits lo.' }, starter: 'def freq_alphabets(s):\n    pass\n',
      test: c`assert freq_alphabets("10#11#12") == "jkab"
assert freq_alphabets("1326#") == "acz"
assert freq_alphabets("25#") == "y"`, solution: 'def freq_alphabets(s):\n    result = []\n    i = 0\n    while i < len(s):\n        if i + 2 < len(s) and s[i + 2] == "#":\n            result.append(chr(96 + int(s[i:i + 2])))\n            i += 3\n        else:\n            result.append(chr(96 + int(s[i])))\n            i += 1\n    return "".join(result)' } },
    { exercise: { task: { en: 'Write `is_strong(password)` using three helper functions (`long_enough`, `has_digit`, `has_upper`) and return `True` only if all three pass. Add at least two `assert` tests of your own at the bottom.', hi: 'Teen helper functions (`long_enough`, `has_digit`, `has_upper`) se `is_strong(password)` likho jo sirf teeno pass hone par `True` return kare. Neeche kam se kam do apne `assert` tests jodo.' }, starter: 'def long_enough(p):\n    pass\n\ndef has_digit(p):\n    pass\n\ndef has_upper(p):\n    pass\n\ndef is_strong(password):\n    pass\n',
      test: c`import linecache
assert "".join(linecache.getlines("main.py")).count("assert") >= 2, "Add at least two asserts"
for p, w in [("Abcdefg1", True), ("abcdefg1", False), ("ABCDEFGH", False), ("Ab1", False)]:
    assert is_strong(p) == w, f"is_strong({p!r}) should be {w}"
assert long_enough("12345678") and not long_enough("1234567")`, solution: 'def long_enough(p):\n    return len(p) >= 8\n\ndef has_digit(p):\n    return any(ch.isdigit() for ch in p)\n\ndef has_upper(p):\n    return any(ch.isupper() for ch in p)\n\ndef is_strong(password):\n    return long_enough(password) and has_digit(password) and has_upper(password)\n\nassert is_strong("Python123")\nassert not is_strong("python")' } },
  ],
};
