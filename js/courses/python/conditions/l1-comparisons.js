// Python › Making decisions › 1. True, False and comparisons. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'booleans-comparisons',
  title: { en: 'True, False and comparison operators', hi: 'True, False aur comparison operators' },
  blocks: [
    { en: `Every useful program makes **decisions**. A ticket app checks *if* you are old enough for a discount. A result portal checks *if* your marks are 40 or more and prints "Pass". A login page checks *if* the password you typed matches the saved one.

Before a program can decide anything, it needs a way to ask a **yes-or-no question**. In Python the answer to a yes-or-no question is a special value: **\`True\`** (yes) or **\`False\`** (no). In this lesson you will learn:

- what \`True\` and \`False\` are, and the \`bool\` type they belong to,
- the six **comparison operators** (\`==\`, \`!=\`, \`<\`, \`>\`, \`<=\`, \`>=\`) that produce \`True\` or \`False\`,
- how strings are compared, how to chain comparisons like \`18 <= age <= 60\`,
- the membership operators \`in\` and \`not in\`,
- the difference between \`==\` and \`is\`, and why comparing decimals needs care.

The next lessons use all of this to write \`if\`, \`else\` and \`elif\`.`,
      hi: `Har kaam ka program **faisle** leta hai. Ticket app check karta hai *ki kya* aap discount ke liye umar mein theek ho. Result portal check karta hai *ki kya* marks 40 ya zyada hain, aur "Pass" print karta hai. Login page check karta hai *ki kya* aapka password save kiye hue password se milta hai.

Koi bhi faisla lene se pehle program ko ek **haan-ya-na wala sawaal** poochhna padta hai. Python mein aise sawaal ka jawab ek khaas value hota hai: **\`True\`** (haan) ya **\`False\`** (na). Is lesson mein aap seekhoge:

- \`True\` aur \`False\` kya hain, aur unka type \`bool\`,
- chhe **comparison operators** (\`==\`, \`!=\`, \`<\`, \`>\`, \`<=\`, \`>=\`) jo \`True\` ya \`False\` dete hain,
- strings kaise compare hoti hain, \`18 <= age <= 60\` jaise chained comparisons,
- membership operators \`in\` aur \`not in\`,
- \`==\` aur \`is\` ka farak, aur decimal numbers compare karte waqt kya dhyaan rakhna hai.

Agle lessons mein inhi ka use karke \`if\`, \`else\` aur \`elif\` likhenge.` },

    { h: { en: 'The bool type: True and False', hi: 'bool type: True aur False' } },
    { en: `Python has a data type called **\`bool\`** (short for *Boolean*, named after the mathematician George Boole). It has exactly **two values**: \`True\` and \`False\`.

Three rules to remember:

1. They start with a **capital letter**. \`true\` or \`TRUE\` is an error, because Python thinks it is the name of a variable that doesn't exist.
2. They are **not strings**. \`True\` has no quotes. \`"True"\` with quotes is just text that happens to spell True.
3. You can store them in variables, print them, and pass them around like any other value.

A variable that holds \`True\` or \`False\` is often named like a question: \`is_raining\`, \`has_paid\`, \`can_vote\`. Reading \`if has_paid:\` later feels like plain English.`,
      hi: `Python mein ek data type hai **\`bool\`** (*Boolean* ka chhota naam, mathematician George Boole ke naam par). Iski sirf **do values** hoti hain: \`True\` aur \`False\`.

Teen niyam yaad rakho:

1. Ye **capital letter** se shuru hote hain. \`true\` ya \`TRUE\` likhoge to error aayega, kyunki Python sochta hai ye kisi aise variable ka naam hai jo bana hi nahi.
2. Ye **strings nahi hain**. \`True\` ke saath quotes nahi lagte. \`"True"\` quotes ke saath sirf text hai jo True jaisa dikhta hai.
3. Inhe variables mein rakh sakte ho, print kar sakte ho, aur kisi bhi doosri value ki tarah use kar sakte ho.

Jo variable \`True\` ya \`False\` rakhta hai, uska naam aksar sawaal jaisa rakhte hain: \`is_raining\`, \`has_paid\`, \`can_vote\`. Baad mein \`if has_paid:\` padhna bilkul English jaisa lagta hai.` },
    { title: { en: 'Storing and printing True and False', hi: 'True aur False ko store aur print karna' },
      code: c`is_raining = True
has_umbrella = False

print(is_raining)
print(has_umbrella)
print(type(is_raining))
print(type("True"))` },
    { how: { en: `- **Line 1** \`is_raining = True\` creates a variable and stores the Boolean value \`True\` in it. No quotes, capital **T**.
- **Line 2** stores \`False\` in \`has_umbrella\`.
- **Lines 4–5** print the values. Python shows them as \`True\` and \`False\`.
- **Line 6** \`type(is_raining)\` asks "what kind of value is this?" The answer is \`<class 'bool'>\`.
- **Line 7** \`"True"\` is in quotes, so it is a string: \`<class 'str'>\`. Same letters, completely different type.`,
      hi: `- **Line 1** \`is_raining = True\` ek variable banata hai aur usme Boolean value \`True\` rakhta hai. Quotes nahi, capital **T**.
- **Line 2** \`has_umbrella\` mein \`False\` rakhta hai.
- **Line 4–5** values print karti hain. Python inhe \`True\` aur \`False\` dikhata hai.
- **Line 6** \`type(is_raining)\` poochhta hai "ye kis tarah ki value hai?" Jawab: \`<class 'bool'>\`.
- **Line 7** \`"True"\` quotes mein hai, isliye ye string hai: \`<class 'str'>\`. Letters same, type bilkul alag.` } },
    { title: { en: 'True and False are secretly 1 and 0', hi: 'True aur False andar se 1 aur 0 hain' },
      code: c`print(True + True)
print(True + False)
print(True * 10)
print(int(True), int(False))

passed = [True, False, True, True]
print("Students who passed:", sum(passed))` },
    { how: { en: `- In Python, \`bool\` is a special kind of integer: \`True\` behaves like **1** and \`False\` like **0** in arithmetic.
- **Line 1** \`True + True\` is \`1 + 1\`, so it prints **2**.
- **Line 2** \`True + False\` is \`1 + 0\` → **1**. **Line 3** \`True * 10\` → **10**.
- **Line 4** \`int(True)\` converts to the number 1, \`int(False)\` to 0.
- **Lines 6–7** are a real use: \`sum()\` of a list of True/False values **counts how many are True**. Three students passed, so it prints 3.`,
      hi: `- Python mein \`bool\` ek khaas tarah ka integer hai: ganit mein \`True\` **1** ki tarah aur \`False\` **0** ki tarah chalta hai.
- **Line 1** \`True + True\` matlab \`1 + 1\`, isliye **2** print hota hai.
- **Line 2** \`True + False\` matlab \`1 + 0\` → **1**. **Line 3** \`True * 10\` → **10**.
- **Line 4** \`int(True)\` number 1 banata hai, \`int(False)\` 0.
- **Line 6–7** asli use hai: True/False ki list ka \`sum()\` **ginta hai ki kitne True hain**. Teen students pass hue, isliye 3 print hota hai.` } },
    { warn: { en: `\`true\`, \`false\`, \`TRUE\` are **not** Python values. Writing \`x = true\` gives \`NameError: name 'true' is not defined\`. Always capital T and capital F.`,
      hi: `\`true\`, \`false\`, \`TRUE\` Python ki values **nahi** hain. \`x = true\` likhoge to \`NameError: name 'true' is not defined\` aayega. Hamesha capital T aur capital F.` } },

    { h: { en: 'The six comparison operators', hi: 'Chhe comparison operators' } },
    { en: `A **comparison** asks a question about two values and answers with \`True\` or \`False\`.

| Operator | Question it asks | Example | Result |
|---|---|---|---|
| \`==\` | Are they **equal**? | \`5 == 5\` | \`True\` |
| \`!=\` | Are they **not equal**? | \`5 != 3\` | \`True\` |
| \`<\` | Is the left one **smaller**? | \`3 < 8\` | \`True\` |
| \`>\` | Is the left one **bigger**? | \`3 > 8\` | \`False\` |
| \`<=\` | Smaller **or equal**? | \`8 <= 8\` | \`True\` |
| \`>=\` | Bigger **or equal**? | \`7 >= 8\` | \`False\` |

The most common beginner mistake is mixing up **\`=\`** and **\`==\`**:

- \`=\` (one sign) is **assignment**: "put this value in this variable". \`age = 18\`
- \`==\` (two signs) is **comparison**: "are these two equal?". \`age == 18\`

Think of \`==\` as a question mark: *is age equal to 18?*`,
      hi: `**Comparison** do values ke baare mein sawaal poochhta hai aur \`True\` ya \`False\` mein jawab deta hai.

| Operator | Kya poochhta hai | Example | Result |
|---|---|---|---|
| \`==\` | Kya dono **barabar** hain? | \`5 == 5\` | \`True\` |
| \`!=\` | Kya dono **barabar nahi** hain? | \`5 != 3\` | \`True\` |
| \`<\` | Kya left wala **chhota** hai? | \`3 < 8\` | \`True\` |
| \`>\` | Kya left wala **bada** hai? | \`3 > 8\` | \`False\` |
| \`<=\` | Chhota **ya barabar**? | \`8 <= 8\` | \`True\` |
| \`>=\` | Bada **ya barabar**? | \`7 >= 8\` | \`False\` |

Beginners ki sabse aam galti hai **\`=\`** aur **\`==\`** mein confusion:

- \`=\` (ek nishaan) **assignment** hai: "ye value is variable mein daal do". \`age = 18\`
- \`==\` (do nishaan) **comparison** hai: "kya ye dono barabar hain?". \`age == 18\`

\`==\` ko ek question mark samjho: *kya age 18 ke barabar hai?*` },
    { title: { en: 'All six operators on numbers', hi: 'Numbers par chhe operators' },
      code: c`a = 12
b = 20

print(a == b)
print(a != b)
print(a < b)
print(a > b)
print(a <= 12)
print(b >= 21)` },
    { how: { en: `- **Lines 1–2** store 12 in \`a\` and 20 in \`b\`.
- **Line 4** \`a == b\` → is 12 equal to 20? No → \`False\`.
- **Line 5** \`a != b\` → is 12 *not* equal to 20? Yes → \`True\`.
- **Line 6** \`a < b\` → is 12 smaller than 20? Yes → \`True\`.
- **Line 7** \`a > b\` → is 12 bigger than 20? No → \`False\`.
- **Line 8** \`a <= 12\` → is 12 smaller than *or equal to* 12? Equal counts → \`True\`.
- **Line 9** \`b >= 21\` → is 20 bigger than or equal to 21? No → \`False\`.`,
      hi: `- **Line 1–2** \`a\` mein 12 aur \`b\` mein 20 rakhte hain.
- **Line 4** \`a == b\` → kya 12, 20 ke barabar hai? Nahi → \`False\`.
- **Line 5** \`a != b\` → kya 12, 20 ke barabar *nahi* hai? Haan → \`True\`.
- **Line 6** \`a < b\` → kya 12, 20 se chhota hai? Haan → \`True\`.
- **Line 7** \`a > b\` → kya 12, 20 se bada hai? Nahi → \`False\`.
- **Line 8** \`a <= 12\` → kya 12, 12 se chhota *ya barabar* hai? Barabar bhi chalega → \`True\`.
- **Line 9** \`b >= 21\` → kya 20, 21 se bada ya barabar hai? Nahi → \`False\`.` } },
    { title: { en: 'Saving the answer of a comparison', hi: 'Comparison ka jawab variable mein rakhna' },
      code: c`age = 17
marks = 72

can_vote = age >= 18
passed = marks >= 40
is_topper = marks == 100

print("Can vote:", can_vote)
print("Passed:", passed)
print("Topper:", is_topper)` },
    { how: { en: `- A comparison is an **expression**: it produces a value, just like \`2 + 3\` produces 5. So you can store it.
- **Line 4** Python first works out \`age >= 18\` → \`17 >= 18\` → \`False\`, then stores \`False\` in \`can_vote\`.
- **Line 5** \`72 >= 40\` → \`True\` is stored in \`passed\`.
- **Line 6** \`72 == 100\` → \`False\` is stored in \`is_topper\`. Notice: \`=\` stores, \`==\` compares, both on one line.
- **Lines 8–10** print each label and its Boolean value.`,
      hi: `- Comparison ek **expression** hai: ye ek value banata hai, jaise \`2 + 3\` 5 banata hai. Isliye use store kar sakte ho.
- **Line 4** Python pehle \`age >= 18\` nikalta hai → \`17 >= 18\` → \`False\`, phir \`False\` ko \`can_vote\` mein rakhta hai.
- **Line 5** \`72 >= 40\` → \`True\`, \`passed\` mein.
- **Line 6** \`72 == 100\` → \`False\`, \`is_topper\` mein. Dhyaan do: ek hi line mein \`=\` store karta hai aur \`==\` compare.
- **Line 8–10** har label aur uski Boolean value print karti hain.` } },
    { title: { en: 'Equality across types: 10, 10.0 and "10"', hi: 'Alag types ki barabari: 10, 10.0 aur "10"' },
      code: c`print(10 == 10.0)
print(10 == "10")
print("10" == str(10))
print(int("10") == 10)
print(True == 1)` },
    { how: { en: `- **Line 1** \`10\` (int) and \`10.0\` (float) are the **same number**, so \`==\` says \`True\`.
- **Line 2** \`10\` is a number, \`"10"\` is text. A number is never equal to a string → \`False\`. This is a very common bug when reading \`input()\`, which always gives a string.
- **Line 3** \`str(10)\` turns the number into the text \`"10"\`, so now both sides are strings → \`True\`.
- **Line 4** \`int("10")\` turns the text into the number 10 → \`True\`.
- **Line 5** \`True\` behaves like 1, so \`True == 1\` is \`True\`.`,
      hi: `- **Line 1** \`10\` (int) aur \`10.0\` (float) **ek hi number** hain, isliye \`==\` \`True\` deta hai.
- **Line 2** \`10\` number hai, \`"10"\` text. Number kabhi string ke barabar nahi hota → \`False\`. \`input()\` hamesha string deta hai, isliye ye bahut aam bug hai.
- **Line 3** \`str(10)\` number ko text \`"10"\` banata hai, ab dono taraf strings → \`True\`.
- **Line 4** \`int("10")\` text ko number 10 banata hai → \`True\`.
- **Line 5** \`True\` 1 ki tarah chalta hai, isliye \`True == 1\` \`True\` hai.` } },
    { tip: { en: `Values read with \`input()\` are strings. Convert them before comparing with numbers: \`age = int(input("Age: "))\`, then \`age >= 18\` works.`,
      hi: `\`input()\` se aayi values strings hoti hain. Numbers se compare karne se pehle convert karo: \`age = int(input("Age: "))\`, phir \`age >= 18\` chalega.` } },
    { run: false, code: c`print(5 < "6")
# TypeError: '<' not supported between instances of 'int' and 'str'` },
    { en: `\`==\` and \`!=\` work between any two values (different types are simply "not equal"), but \`<\`, \`>\`, \`<=\`, \`>=\` need values that can be **ordered**. Asking "is 5 smaller than the text '6'?" makes no sense, so Python stops with a \`TypeError\`.`,
      hi: `\`==\` aur \`!=\` kinhi bhi do values ke beech chalte hain (alag types bas "barabar nahi" hote hain), lekin \`<\`, \`>\`, \`<=\`, \`>=\` ko aisi values chahiye jinka **order** ho sake. "Kya 5, text '6' se chhota hai?" ka koi matlab nahi, isliye Python \`TypeError\` deta hai.` },

    { h: { en: 'Comparing strings', hi: 'Strings compare karna' } },
    { en: `Strings can be compared too. \`==\` checks if two strings have **exactly the same characters**. \`<\` and \`>\` compare them in **dictionary order**, letter by letter from the left, the way words are arranged in a dictionary.

Things that surprise beginners:

- Comparison is **case-sensitive**: \`"Delhi" == "delhi"\` is \`False\`.
- Every character has a number (its *code point*, see \`ord()\`). **All capital letters come before all small letters**: \`"Z" < "a"\` is \`True\`. Digits come before letters.
- Python compares the **first different character** and stops. \`"apple" < "apricot"\` compares \`p\`/\`p\`, then \`p\`/\`r\`: \`p\` comes first, so \`True\`.
- If one string is the start of the other, the **shorter one is smaller**: \`"cat" < "catch"\` is \`True\`.
- Numbers inside strings are compared as text: \`"10" < "9"\` is \`True\` because the character \`1\` comes before \`9\`.

To compare without caring about capitals, convert both sides with \`.lower()\` first.`,
      hi: `Strings bhi compare hoti hain. \`==\` check karta hai ki kya dono strings ke **bilkul same characters** hain. \`<\` aur \`>\` unhe **dictionary order** mein compare karte hain, left se ek-ek letter, jaise dictionary mein shabd lage hote hain.

Beginners ko hairaan karne wali baatein:

- Comparison **case-sensitive** hai: \`"Delhi" == "delhi"\` \`False\` hai.
- Har character ka ek number hota hai (uska *code point*, \`ord()\` dekho). **Saare capital letters saare small letters se pehle aate hain**: \`"Z" < "a"\` \`True\` hai. Digits letters se pehle aate hain.
- Python **pehla alag character** compare karke ruk jaata hai. \`"apple" < "apricot"\` mein \`p\`/\`p\`, phir \`p\`/\`r\`: \`p\` pehle aata hai, isliye \`True\`.
- Agar ek string doosri ki shuruaat hai, to **chhoti wali chhoti** maani jaati hai: \`"cat" < "catch"\` \`True\` hai.
- Strings ke andar numbers text ki tarah compare hote hain: \`"10" < "9"\` \`True\` hai kyunki character \`1\`, \`9\` se pehle aata hai.

Capital-small ka farak ignore karna ho to dono taraf pehle \`.lower()\` lagao.` },
    { title: { en: 'Dictionary order and case', hi: 'Dictionary order aur capital-small' },
      code: c`print("apple" < "banana")
print("apple" < "apricot")
print("cat" < "catch")
print("Zebra" < "apple")
print(ord("Z"), ord("a"))
print("10" < "9")` },
    { how: { en: `- **Line 1** first letters \`a\` vs \`b\`: \`a\` comes first → \`True\`.
- **Line 2** \`a\`=\`a\`, \`p\`=\`p\`, then \`p\` vs \`r\`: \`p\` comes first → \`True\`.
- **Line 3** \`cat\` is the beginning of \`catch\`, and the shorter one is smaller → \`True\`.
- **Line 4** \`Z\` vs \`a\`: capitals come before small letters → \`True\`, even though Z is the last letter of the alphabet.
- **Line 5** shows why: \`ord("Z")\` is 90 and \`ord("a")\` is 97. Smaller number = comes first.
- **Line 6** \`"1"\` vs \`"9"\`: the character 1 comes first → \`True\`. Convert to \`int\` to compare as numbers.`,
      hi: `- **Line 1** pehle letters \`a\` vs \`b\`: \`a\` pehle → \`True\`.
- **Line 2** \`a\`=\`a\`, \`p\`=\`p\`, phir \`p\` vs \`r\`: \`p\` pehle → \`True\`.
- **Line 3** \`cat\`, \`catch\` ki shuruaat hai, aur chhoti string chhoti maani jaati hai → \`True\`.
- **Line 4** \`Z\` vs \`a\`: capitals small letters se pehle → \`True\`, bhale hi Z alphabet ka aakhri letter hai.
- **Line 5** wajah dikhata hai: \`ord("Z")\` 90 hai aur \`ord("a")\` 97. Chhota number = pehle.
- **Line 6** \`"1"\` vs \`"9"\`: character 1 pehle → \`True\`. Numbers ki tarah compare karna ho to \`int\` mein badlo.` } },
    { title: { en: 'Comparing without caring about capitals', hi: 'Capital-small ignore karke compare karna' },
      code: c`city = "DELHI"
answer = "Delhi"

print(city == answer)
print(city.lower() == answer.lower())
print(" yes ".strip().lower() == "yes")` },
    { how: { en: `- **Line 4** \`"DELHI" == "Delhi"\` → different capitals → \`False\`.
- **Line 5** \`.lower()\` makes both \`"delhi"\` before comparing → \`True\`. This is how quiz apps accept "delhi", "Delhi" or "DELHI".
- **Line 6** user input often has extra spaces. \`.strip()\` removes spaces at both ends, \`.lower()\` fixes capitals, then \`== "yes"\` → \`True\`.`,
      hi: `- **Line 4** \`"DELHI" == "Delhi"\` → capitals alag → \`False\`.
- **Line 5** compare karne se pehle \`.lower()\` dono ko \`"delhi"\` bana deta hai → \`True\`. Quiz apps isi tarah "delhi", "Delhi" ya "DELHI" sab accept karti hain.
- **Line 6** user input mein aksar extra spaces hote hain. \`.strip()\` dono taraf ke spaces hatata hai, \`.lower()\` capitals theek karta hai, phir \`== "yes"\` → \`True\`.` } },

    { h: { en: 'Chained comparisons', hi: 'Chained comparisons' } },
    { en: `In maths you write \`18 ≤ age ≤ 60\`. Python lets you write the same thing: **\`18 <= age <= 60\`**. This is called **chaining**. Python reads it as "\`18 <= age\` **and** \`age <= 60\`", and the answer is \`True\` only if **both** parts are true.

You can chain any comparison operators: \`a < b < c\` (strictly increasing), \`x == y == z\` (all three equal), \`0 <= score < 100\`. The middle value is worked out only once.`,
      hi: `Maths mein aap \`18 ≤ age ≤ 60\` likhte ho. Python mein bhi wahi likh sakte ho: **\`18 <= age <= 60\`**. Ise **chaining** kehte hain. Python ise "\`18 <= age\` **and** \`age <= 60\`" padhta hai, aur jawab \`True\` tabhi hai jab **dono** hisse sach hon.

Koi bhi comparison operators chain kar sakte ho: \`a < b < c\` (badhte hue), \`x == y == z\` (teeno barabar), \`0 <= score < 100\`. Beech wali value sirf ek baar nikali jaati hai.` },
    { title: { en: 'Is a value inside a range?', hi: 'Kya value kisi range ke andar hai?' },
      code: c`age = 25
temperature = 41
marks = 100

print(18 <= age <= 60)
print(20 <= temperature <= 35)
print(0 <= marks < 100)
print(1 < 2 < 3 < 4)
print(5 == 5 == 5.0)` },
    { how: { en: `- **Line 5** \`18 <= 25\` is True and \`25 <= 60\` is True → \`True\`. 25 is in the working-age range.
- **Line 6** \`20 <= 41\` is True but \`41 <= 35\` is False → \`False\`. Too hot.
- **Line 7** \`0 <= 100\` is True, \`100 < 100\` is False → \`False\`. Note \`<\` excludes 100 itself.
- **Line 8** every step increases → \`True\`.
- **Line 9** \`5 == 5\` and \`5 == 5.0\` → \`True\`.`,
      hi: `- **Line 5** \`18 <= 25\` True aur \`25 <= 60\` True → \`True\`. 25 range ke andar hai.
- **Line 6** \`20 <= 41\` True lekin \`41 <= 35\` False → \`False\`. Bahut garmi.
- **Line 7** \`0 <= 100\` True, \`100 < 100\` False → \`False\`. Dhyaan do, \`<\` khud 100 ko shaamil nahi karta.
- **Line 8** har kadam bada hota hai → \`True\`.
- **Line 9** \`5 == 5\` aur \`5 == 5.0\` → \`True\`.` } },

    { h: { en: 'Membership: in and not in', hi: 'Membership: in aur not in' } },
    { en: `**\`in\`** asks "is this value **inside** that collection?" and gives \`True\` or \`False\`. **\`not in\`** asks the opposite.

- With a **string**, \`in\` checks for a piece of text: \`"py" in "python"\` → \`True\`.
- With a **list** or **tuple**, it checks whether an item is one of the elements: \`3 in [1, 2, 3]\` → \`True\`.
- With a **dictionary**, it checks the **keys** (not the values).

\`in\` is also case-sensitive with strings.`,
      hi: `**\`in\`** poochhta hai "kya ye value us collection ke **andar** hai?" aur \`True\` ya \`False\` deta hai. **\`not in\`** ulta poochhta hai.

- **String** ke saath \`in\` text ka tukda dhoondhta hai: \`"py" in "python"\` → \`True\`.
- **List** ya **tuple** ke saath check karta hai ki item usme hai ya nahi: \`3 in [1, 2, 3]\` → \`True\`.
- **Dictionary** ke saath ye **keys** check karta hai (values nahi).

Strings ke saath \`in\` bhi case-sensitive hai.` },
    { title: { en: 'in and not in with strings, lists and dictionaries', hi: 'Strings, lists aur dictionaries ke saath in aur not in' },
      code: c`word = "programming"
cities = ["Delhi", "Patna", "Pune"]
pin_codes = {"Delhi": 110001, "Patna": 800001}

print("gram" in word)
print("Gram" in word)
print("Patna" in cities)
print("Mumbai" not in cities)
print("Delhi" in pin_codes)
print(110001 in pin_codes)
print("a" in "aeiou")` },
    { how: { en: `- **Line 5** \`"gram"\` appears inside \`"programming"\` → \`True\`.
- **Line 6** \`"Gram"\` with a capital G does not appear → \`False\`.
- **Line 7** \`"Patna"\` is one of the list items → \`True\`.
- **Line 8** \`"Mumbai"\` is not in the list, and we asked \`not in\` → \`True\`.
- **Line 9** \`"Delhi"\` is a **key** of the dictionary → \`True\`.
- **Line 10** \`110001\` is a **value**, not a key → \`False\`. Use \`110001 in pin_codes.values()\` to search values.
- **Line 11** a neat trick: is a letter a vowel? → \`True\`.`,
      hi: `- **Line 5** \`"gram"\`, \`"programming"\` ke andar hai → \`True\`.
- **Line 6** capital G wala \`"Gram"\` nahi hai → \`False\`.
- **Line 7** \`"Patna"\` list ka ek item hai → \`True\`.
- **Line 8** \`"Mumbai"\` list mein nahi hai, aur humne \`not in\` poochha → \`True\`.
- **Line 9** \`"Delhi"\` dictionary ki **key** hai → \`True\`.
- **Line 10** \`110001\` ek **value** hai, key nahi → \`False\`. Values mein dhoondhna ho to \`110001 in pin_codes.values()\`.
- **Line 11** ek achhi trick: kya letter vowel hai? → \`True\`.` } },

    { h: { en: '== compares values, is compares identity', hi: '== value compare karta hai, is identity' } },
    { en: `Python has two kinds of "same":

- **\`==\`** asks: do these two have the **same value**? Two different lists with the same items are equal.
- **\`is\`** asks: are these the **very same object** in memory? Two separate lists are never the same object, even if they look identical.

**Rule of thumb:** use \`==\` to compare values (numbers, strings, lists...). Use \`is\` **only** to check for \`None\` (\`if result is None:\`), and occasionally \`True\`/\`False\` objects. Using \`is\` for numbers or strings can seem to work sometimes and fail other times, because Python may or may not reuse the same object.`,
      hi: `Python mein "same" do tarah ka hota hai:

- **\`==\`** poochhta hai: kya dono ki **value same** hai? Same items wali do alag lists barabar hain.
- **\`is\`** poochhta hai: kya dono memory mein **bilkul ek hi object** hain? Do alag lists kabhi ek object nahi hoti, chahe bilkul ek jaisi dikhen.

**Seedha niyam:** values (numbers, strings, lists...) compare karne ke liye \`==\` use karo. \`is\` **sirf** \`None\` check karne ke liye (\`if result is None:\`), aur kabhi-kabhi \`True\`/\`False\` ke liye. Numbers ya strings par \`is\` kabhi chalta dikhega aur kabhi fail hoga, kyunki Python same object reuse kare ya na kare.` },
    { title: { en: 'Same value versus same object', hi: 'Same value bandaam same object' },
      code: c`a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(a == b)
print(a is b)
print(a is c)

c.append(4)
print(a)

result = None
print(result is None)
print(result is not None)` },
    { how: { en: `- **Lines 1–2** create **two separate lists** that happen to hold the same numbers.
- **Line 3** \`c = a\` does **not** copy. It gives the same list a second name.
- **Line 5** same values → \`a == b\` is \`True\`.
- **Line 6** two different objects → \`a is b\` is \`False\`.
- **Line 7** \`c\` and \`a\` are names for one object → \`True\`.
- **Lines 9–10** proof: adding 4 through \`c\` also changes \`a\`, prints \`[1, 2, 3, 4]\`.
- **Lines 12–14** the correct way to test for "no value": \`is None\` → \`True\`, \`is not None\` → \`False\`.`,
      hi: `- **Line 1–2** **do alag lists** banti hain jinme same numbers hain.
- **Line 3** \`c = a\` copy **nahi** karta. Usi list ko ek doosra naam deta hai.
- **Line 5** values same → \`a == b\` \`True\`.
- **Line 6** do alag objects → \`a is b\` \`False\`.
- **Line 7** \`c\` aur \`a\` ek hi object ke naam → \`True\`.
- **Line 9–10** saboot: \`c\` se 4 jodne par \`a\` bhi badal jaata hai, \`[1, 2, 3, 4]\` print hota hai.
- **Line 12–14** "koi value nahi" check karne ka sahi tareeka: \`is None\` → \`True\`, \`is not None\` → \`False\`.` } },

    { h: { en: 'Careful with decimals', hi: 'Decimals ke saath dhyaan' } },
    { en: `Computers store decimal numbers (floats) in binary, and many decimals like 0.1 cannot be stored exactly. Tiny errors appear: \`0.1 + 0.2\` becomes \`0.30000000000000004\`. So **never compare floats with \`==\` directly** when they come from calculations. Instead:

- use \`math.isclose(a, b)\`, which allows a tiny difference, or
- round both sides: \`round(a, 2) == round(b, 2)\`.

Comparing with \`<\` and \`>\` is usually fine.`,
      hi: `Computer decimal numbers (floats) ko binary mein rakhta hai, aur 0.1 jaise kai decimals bilkul sahi store nahi ho paate. Chhoti galtiyan aa jaati hain: \`0.1 + 0.2\` banta hai \`0.30000000000000004\`. Isliye calculation se aaye **floats ko seedhe \`==\` se kabhi compare mat karo**. Iski jagah:

- \`math.isclose(a, b)\` use karo, jo bahut chhota farak maaf kar deta hai, ya
- dono taraf round karo: \`round(a, 2) == round(b, 2)\`.

\`<\` aur \`>\` se compare karna aam taur par theek hai.` },
    { title: { en: 'Why 0.1 + 0.2 is not 0.3', hi: '0.1 + 0.2, 0.3 kyun nahi hai' },
      code: c`import math

total = 0.1 + 0.2
print(total)
print(total == 0.3)
print(math.isclose(total, 0.3))
print(round(total, 2) == 0.3)` },
    { how: { en: `- **Line 1** brings in the \`math\` module, which has \`isclose\`.
- **Lines 3–4** the sum is stored and printed: \`0.30000000000000004\`.
- **Line 5** exact comparison fails → \`False\`.
- **Line 6** \`math.isclose\` treats them as equal → \`True\`.
- **Line 7** rounding to 2 places gives \`0.3\` → \`True\`.`,
      hi: `- **Line 1** \`math\` module laata hai, jisme \`isclose\` hai.
- **Line 3–4** jod store aur print hota hai: \`0.30000000000000004\`.
- **Line 5** bilkul exact comparison fail → \`False\`.
- **Line 6** \`math.isclose\` dono ko barabar maanta hai → \`True\`.
- **Line 7** 2 decimal tak round karne par \`0.3\` → \`True\`.` } },
    { en: `**Python 2 note:** old Python 2 code sometimes uses \`cmp(a, b)\`, which returned -1, 0 or 1. It no longer exists in Python 3. If you ever need that, write \`(a > b) - (a < b)\`, which gives the same -1, 0 or 1 using the fact that True is 1 and False is 0.`,
      hi: `**Python 2 note:** purane Python 2 code mein kabhi \`cmp(a, b)\` milta hai, jo -1, 0 ya 1 deta tha. Python 3 mein ye nahi hai. Zaroorat ho to \`(a > b) - (a < b)\` likho. True = 1 aur False = 0 hone ki wajah se ye wahi -1, 0 ya 1 deta hai.` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(7 > 3)', options: ['True', 'False', '7', 'Error'], answer: 0, out: true,
        why: { en: '7 is bigger than 3, so the comparison is True.', hi: '7, 3 se bada hai, isliye comparison True hai.' } },
      { q: { en: 'Which of these is a valid Boolean value in Python?', hi: 'Inme se Python ki sahi Boolean value kaunsi hai?' }, options: ['true', 'TRUE', 'True', '"True"'], answer: 2,
        why: { en: 'Only `True` with a capital T and no quotes. `"True"` is a string.', hi: 'Sirf capital T wala, bina quotes ka `True`. `"True"` string hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'x = 5\nprint(x == 5.0)', options: ['True', 'False', 'Error'], answer: 0, out: true,
        why: { en: '5 and 5.0 are the same number.', hi: '5 aur 5.0 ek hi number hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(5 == "5")', options: ['True', 'False', 'Error'], answer: 1, out: true,
        why: { en: 'A number is never equal to a string.', hi: 'Number kabhi string ke barabar nahi hota.' } },
      { q: { en: 'Which line checks whether `marks` is equal to 100?', hi: 'Kaunsi line check karti hai ki `marks` 100 ke barabar hai?' }, options: ['marks = 100', 'marks == 100', 'marks === 100', 'marks =< 100'], answer: 1,
        why: { en: '`==` compares. `=` assigns. `===` and `=<` do not exist in Python.', hi: '`==` compare karta hai. `=` assign karta hai. `===` aur `=<` Python mein hote hi nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("Zoo" < "apple")', options: ['True', 'False'], answer: 0, out: true,
        why: { en: 'Capital letters come before small letters, so "Z" < "a".', hi: 'Capital letters small letters se pehle aate hain, isliye "Z" < "a".' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print("25" < "3")', options: ['True', 'False', 'Error'], answer: 0, out: true,
        why: { en: 'Strings compare character by character: "2" comes before "3".', hi: 'Strings character-by-character compare hoti hain: "2", "3" se pehle aata hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'age = 60\nprint(18 <= age < 60)', options: ['True', 'False'], answer: 1, out: true,
        why: { en: '`age < 60` is False because 60 is not less than 60.', hi: '`age < 60` False hai kyunki 60, 60 se kam nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(True + True + False)', answer: '2', out: true,
        why: { en: 'True counts as 1 and False as 0: 1 + 1 + 0 = 2.', hi: 'True 1 aur False 0 gina jaata hai: 1 + 1 + 0 = 2.' } },
      { q: { en: 'Select all expressions that are True.', hi: 'Jitne expressions True hain, sab chuno.' }, options: ['"py" in "python"', '"Py" in "python"', '4 in [1, 2, 4]', '"a" not in "cat"'], answer: [0, 2],
        why: { en: '`in` is case-sensitive ("Py" is not in "python"), and "a" *is* in "cat".', hi: '`in` case-sensitive hai ("Py", "python" mein nahi), aur "a", "cat" mein *hai*.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'd = {"a": 1, "b": 2}\nprint(2 in d)', options: ['True', 'False'], answer: 1, out: true,
        why: { en: '`in` on a dictionary checks keys. 2 is a value.', hi: 'Dictionary par `in` keys check karta hai. 2 ek value hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'a = [1, 2]\nb = [1, 2]\nprint(a == b, a is b)', options: ['True True', 'True False', 'False True', 'False False'], answer: 1, out: true,
        why: { en: 'Same values, but two different list objects.', hi: 'Values same, lekin do alag list objects.' } },
      { q: { en: 'Which is the recommended way to check that `x` has no value?', hi: '`x` mein koi value nahi hai, ye check karne ka recommended tareeka kaunsa hai?' }, options: ['x == None', 'x is None', 'x = None', 'None(x)'], answer: 1,
        why: { en: '`is None` is the standard, safest check.', hi: '`is None` standard aur sabse safe check hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(0.1 + 0.2 == 0.3)', options: ['True', 'False'], answer: 1, out: true,
        why: { en: '0.1 + 0.2 is stored as 0.30000000000000004.', hi: '0.1 + 0.2, 0.30000000000000004 ki tarah store hota hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'name = "ASHA"\nprint(name.lower() == "asha")', options: ['True', 'False'], answer: 0, out: true,
        why: { en: '.lower() turns "ASHA" into "asha".', hi: '.lower(), "ASHA" ko "asha" bana deta hai.' } },
      { q: { en: 'Which comparison raises a TypeError?', hi: 'Kaunsa comparison TypeError deta hai?' }, options: ['5 == "5"', '5 != "5"', '5 < "6"', '"5" < "6"'], answer: 2,
        why: { en: 'Ordering (<, >) a number against a string is not allowed. == and != are fine.', hi: 'Number aur string ke beech order (<, >) allowed nahi. == aur != chalte hain.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: {
      task: { en: 'Variables `a` and `b` hold two numbers. Print **one** line: the result of checking whether `a` is greater than `b` (it should print `True` or `False`).',
        hi: 'Variables `a` aur `b` mein do numbers hain. **Ek** line print karo: check karo ki `a`, `b` se bada hai ya nahi (`True` ya `False` print hona chahiye).' },
      starter: 'a = 15\nb = 9\n# print the comparison here\n',
      test: c`assert rerun(a=15, b=9) == "True", "For a = 15, b = 9 it should print True"
assert rerun(a=3, b=9) == "False", "For a = 3, b = 9 it should print False"
assert rerun(a=9, b=9) == "False", "For a = 9, b = 9 it should print False (equal is not greater)"`,
      solution: 'a = 15\nb = 9\nprint(a > b)',
    } },
    { exercise: {
      task: { en: 'Store in a variable `can_vote` whether `age` is **18 or more**, then print `can_vote`.',
        hi: '`can_vote` variable mein rakho ki `age` **18 ya usse zyada** hai ya nahi, phir `can_vote` print karo.' },
      starter: 'age = 20\n',
      test: c`assert rerun(age=20) == "True", "For age = 20 it should print True"
assert rerun(age=18) == "True", "For age = 18 it should print True (18 is allowed)"
assert rerun(age=17) == "False", "For age = 17 it should print False"
assert "can_vote" in globals(), "Create a variable named can_vote"`,
      solution: 'age = 20\ncan_vote = age >= 18\nprint(can_vote)',
    } },
    { exercise: {
      task: { en: 'Print whether `password` is **exactly** equal to `"chai@123"`.', hi: 'Print karo ki `password` **bilkul** `"chai@123"` ke barabar hai ya nahi.' },
      starter: 'password = "chai@123"\n',
      test: c`assert rerun(password="chai@123") == "True", "The right password should print True"
assert rerun(password="Chai@123") == "False", "Capitals matter: Chai@123 should print False"
assert rerun(password="chai") == "False", "A different password should print False"`,
      solution: 'password = "chai@123"\nprint(password == "chai@123")',
    } },
    { exercise: {
      task: { en: 'Print whether `temperature` is between 20 and 35 **including both ends**. Use a chained comparison.', hi: 'Print karo ki `temperature` 20 aur 35 ke beech hai ya nahi, **dono shaamil**. Chained comparison use karo.' },
      starter: 'temperature = 28\n',
      test: c`assert rerun(temperature=28) == "True"
assert rerun(temperature=20) == "True", "20 should be included"
assert rerun(temperature=35) == "True", "35 should be included"
assert rerun(temperature=36) == "False"
assert rerun(temperature=19) == "False"`,
      solution: 'temperature = 28\nprint(20 <= temperature <= 35)',
    } },
    { exercise: {
      task: { en: 'Print whether the city typed by a user (`city`) is the same as `"Patna"`, **ignoring capitals and extra spaces**.', hi: 'Print karo ki user ka likha `city`, `"Patna"` ke same hai ya nahi, **capitals aur extra spaces ignore karke**.' },
      starter: 'city = "  PATNA "\n',
      test: c`assert rerun(city="  PATNA ") == "True"
assert rerun(city="patna") == "True"
assert rerun(city="Pune") == "False"`,
      solution: 'city = "  PATNA "\nprint(city.strip().lower() == "patna")',
    } },
    { exercise: {
      task: { en: 'Print whether the single letter `ch` is a vowel (a, e, i, o, u, small or capital). Use `in`.', hi: 'Print karo ki akela letter `ch` vowel hai ya nahi (a, e, i, o, u, small ya capital). `in` use karo.' },
      starter: 'ch = "E"\n',
      test: c`for letter, want in [("E", "True"), ("a", "True"), ("u", "True"), ("b", "False"), ("Z", "False")]:
    assert rerun(ch=letter) == want, f"For ch = {letter!r} it should print {want}"`,
      solution: 'ch = "E"\nprint(ch.lower() in "aeiou")',
    } },
    { exercise: {
      task: { en: '`total` comes from a calculation with decimals. Print whether it equals `0.3` using `math.isclose`.', hi: '`total` decimals wali calculation se aaya hai. `math.isclose` se print karo ki ye `0.3` ke barabar hai ya nahi.' },
      starter: 'import math\ntotal = 0.1 + 0.2\n',
      test: c`assert rerun(total=0.1 + 0.2) == "True"
assert rerun(total=0.31) == "False"`,
      solution: 'import math\ntotal = 0.1 + 0.2\nprint(math.isclose(total, 0.3))',
    } },
    { exercise: {
      task: { en: '`pin` is a dictionary of city → PIN code. Print whether the **key** `"Kochi"` is in it, and on the next line whether the **value** `800001` is among its values.', hi: '`pin` ek dictionary hai, city → PIN code. Print karo ki **key** `"Kochi"` usme hai ya nahi, aur agli line mein ki **value** `800001` uski values mein hai ya nahi.' },
      starter: 'pin = {"Delhi": 110001, "Patna": 800001}\n',
      expect: 'False\nTrue',
      solution: 'pin = {"Delhi": 110001, "Patna": 800001}\nprint("Kochi" in pin)\nprint(800001 in pin.values())',
    } },
  ],
};
