export default {
  id: 'js-for-of',
  title: { en: 'for … of and for … in', hi: 'for … of aur for … in' },
  blocks: [
    { en: `Mostly you want to go through a text or a list from the first to the last element. For that there is a loop without counting:

\`for (const item of list) { … }\` gives one **element** after the other.

And \`for (const key in object) { … }\` gives the **names** (keys) of an object. Don't use \`for … in\` for lists: it gives the numbers as text (\`'0'\`, \`'1'\`).

| Loop | Gives you | For |
|---|---|---|
| \`for (let i = 0; …)\` | the position | when you need the number, or steps |
| \`for … of\` | the element | lists, texts, Map, Set |
| \`for … in\` | the key | objects |`, hi: `Zyadatar tumhe text ya list ke pehle se aakhri element tak jaana hota hai. Uske liye bina ginti wala loop:

\`for (const item of list) { … }\` ek ke baad ek **element** deta hai.

Aur \`for (const key in object) { … }\` object ke **naam** (keys). Lists ke liye \`for … in\` mat lo: numbers text mein deta hai (\`'0'\`, \`'1'\`).

| Loop | Kya deta hai | Kis liye |
|---|---|---|
| \`for (let i = 0; …)\` | position | jab number chahiye, ya steps |
| \`for … of\` | element | lists, texts, Map, Set |
| \`for … in\` | key | objects |` },
    { title: { en: 'Through a list, a text and an object', hi: 'List, text aur object mein se' }, code: `for (const fruit of ['mango', 'banana', 'kiwi']) console.log(fruit);

for (const letter of 'Hey') console.log(letter);

const prices = { tea: 15, coffee: 25 };
for (const name in prices) console.log(name, prices[name]);

for (const [i, fruit] of ['mango', 'banana'].entries()) console.log(i, fruit);` },
    { how: { en: 'The last line gives number **and** element: `entries()` makes pairs of them.', hi: 'Aakhri line number **aur** element dono deti hai: `entries()` unke pairs banata hai.' } },
    { exercise: { task: { en: `Write the function \`sumList\`. It adds all numbers of a list.

- \`sumList([3, 4, 5])\` → \`12\`
- \`sumList([])\` → \`0\``, hi: `Function \`sumList\` likho. List ke saare numbers jode.

- \`sumList([3, 4, 5])\` → \`12\`
- \`sumList([])\` → \`0\`` }, starter: `function sumList(list) {
  
}`, solution: `function sumList(list) {
  let sum = 0;
  for (const n of list) {
    sum += n;
  }
  return sum;
}`, test: 'return jsx({"f":"sumList","args":["[3, 4, 5]","[]","[-1, 1]"]},["12","0","0"]);' } },
    { exercise: { task: { en: `Write the function \`biggestIn\`. It gives the biggest number of a list, without \`Math.max\`. The list is never empty.

- \`biggestIn([3, 9, 2])\` → \`9\`
- \`biggestIn([-5, -2])\` → \`-2\``, hi: `Function \`biggestIn\` likho. List ka sabse bada number, bina \`Math.max\`. List khaali nahi hoti.

- \`biggestIn([3, 9, 2])\` → \`9\`
- \`biggestIn([-5, -2])\` → \`-2\`` }, starter: `function biggestIn(list) {
  
}`, solution: `function biggestIn(list) {
  let big = list[0];
  for (const n of list) {
    if (n > big) big = n;
  }
  return big;
}`, test: 'return jsx({"f":"biggestIn","args":["[3, 9, 2]","[-5, -2]","[7]"],"src":[["!/Math\\\\.max/","Without Math.max this time","Is baar bina Math.max"]]},["9","-2","7"]);' } },
    { exercise: { task: { en: `Write the function \`countLetter\`. How often is \`letter\` in the text?

- \`countLetter('banana', 'a')\` → \`3\`
- \`countLetter('hello', 'z')\` → \`0\``, hi: `Function \`countLetter\` likho. Text mein \`letter\` kitni baar?

- \`countLetter('banana', 'a')\` → \`3\`
- \`countLetter('hello', 'z')\` → \`0\`` }, starter: `function countLetter(text, letter) {
  
}`, solution: `function countLetter(text, letter) {
  let count = 0;
  for (const c of text) {
    if (c === letter) count++;
  }
  return count;
}`, test: `return jsx({"f":"countLetter","args":["'banana', 'a'","'hello', 'z'","'', 'x'"]},["3","0","0"]);` } },
    { exercise: { task: { en: `Write the function \`countVowels\`. It counts a, e, i, o, u (small letters).

- \`countVowels('education')\` → \`5\`
- \`countVowels('rhythm')\` → \`0\``, hi: `Function \`countVowels\` likho. a, e, i, o, u ginta hai (chhote akshar).

- \`countVowels('education')\` → \`5\`
- \`countVowels('rhythm')\` → \`0\`` }, starter: `function countVowels(text) {
  
}`, solution: `function countVowels(text) {
  let count = 0;
  for (const c of text) {
    if ('aeiou'.includes(c)) count++;
  }
  return count;
}`, test: `return jsx({"f":"countVowels","args":["'education'","'rhythm'","'aeiou'"]},["5","0","5"]);` } },
    { exercise: { task: { en: `Write the function \`backwards\`. It turns a text round with a loop.

- \`backwards('abc')\` → \`"cba"\`
- \`backwards('India')\` → \`"aidnI"\``, hi: `Function \`backwards\` likho. Loop se text ulta kare.

- \`backwards('abc')\` → \`"cba"\`
- \`backwards('India')\` → \`"aidnI"\`` }, starter: `function backwards(text) {
  
}`, solution: `function backwards(text) {
  let result = '';
  for (const c of text) {
    result = c + result;
  }
  return result;
}`, test: `return jsx({"f":"backwards","args":["'abc'","'India'","''"]},["\\"cba\\"","\\"aidnI\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`evenOnes\`. It gives a new list with the even numbers only. Start with \`const result = [];\` and use \`result.push(n)\`.

- \`evenOnes([1, 2, 3, 4])\` → \`[2, 4]\`
- \`evenOnes([5])\` → \`[]\``, hi: `Function \`evenOnes\` likho. Sirf even numbers ki nayi list de. \`const result = [];\` se shuru, \`result.push(n)\` use karo.

- \`evenOnes([1, 2, 3, 4])\` → \`[2, 4]\`
- \`evenOnes([5])\` → \`[]\`` }, starter: `function evenOnes(list) {
  
}`, solution: `function evenOnes(list) {
  const result = [];
  for (const n of list) {
    if (n % 2 === 0) result.push(n);
  }
  return result;
}`, test: 'return jsx({"f":"evenOnes","args":["[1, 2, 3, 4]","[5]","[0, -2]"]},["[2, 4]","[]","[0, -2]"]);' } },
    { exercise: { task: { en: `Write the function \`totalPrice\`. The object has prices: \`{ tea: 15, bun: 20 }\`. It gives their sum.

- \`totalPrice({ tea: 15, bun: 20 })\` → \`35\`
- \`totalPrice({})\` → \`0\``, hi: `Function \`totalPrice\` likho. Object mein prices hain: \`{ tea: 15, bun: 20 }\`. Unka jod de.

- \`totalPrice({ tea: 15, bun: 20 })\` → \`35\`
- \`totalPrice({})\` → \`0\`` }, starter: `function totalPrice(prices) {
  
}`, solution: `function totalPrice(prices) {
  let sum = 0;
  for (const name in prices) {
    sum += prices[name];
  }
  return sum;
}`, test: 'return jsx({"f":"totalPrice","args":["{ tea: 15, bun: 20 }","{}","{ a: 1, b: 2, c: 3 }"]},["35","0","6"]);' } },
    { exercise: { task: { en: `Write the function \`keysOver\`. It gives a list of the names whose value is more than \`limit\`.

- \`keysOver({ a: 5, b: 50, c: 70 }, 10)\` → \`["b", "c"]\`
- \`keysOver({ x: 1 }, 5)\` → \`[]\``, hi: `Function \`keysOver\` likho. Un naamon ki list jinki value \`limit\` se zyada.

- \`keysOver({ a: 5, b: 50, c: 70 }, 10)\` → \`["b", "c"]\`
- \`keysOver({ x: 1 }, 5)\` → \`[]\`` }, starter: `function keysOver(object, limit) {
  
}`, solution: `function keysOver(object, limit) {
  const names = [];
  for (const key in object) {
    if (object[key] > limit) names.push(key);
  }
  return names;
}`, test: 'return jsx({"f":"keysOver","args":["{ a: 5, b: 50, c: 70 }, 10","{ x: 1 }, 5"]},["[\\"b\\", \\"c\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`positionOf\`. It gives the position of \`wanted\` in the list, or -1. Without \`indexOf\`.

- \`positionOf(['a', 'b', 'c'], 'c')\` → \`2\`
- \`positionOf(['a'], 'z')\` → \`-1\``, hi: `Function \`positionOf\` likho. List mein \`wanted\` ki position de, ya -1. Bina \`indexOf\`.

- \`positionOf(['a', 'b', 'c'], 'c')\` → \`2\`
- \`positionOf(['a'], 'z')\` → \`-1\`` }, starter: `function positionOf(list, wanted) {
  
}`, solution: `function positionOf(list, wanted) {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === wanted) return i;
  }
  return -1;
}`, test: `return jsx({"f":"positionOf","args":["['a', 'b', 'c'], 'c'","['a'], 'z'","[5, 5], 5"],"src":[["!/indexOf|findIndex/","Without indexOf and findIndex","Bina indexOf aur findIndex"]]},["2","-1","0"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`allPositive\`: says whether every number is above 0.

- \`allPositive([1, 2, 3])\` → \`true\`
- \`allPositive([1, -2, 3])\` → \`false\``, hi: `**Galti dhoondho.** \`allPositive\`: kya har number 0 se upar hai.

- \`allPositive([1, 2, 3])\` → \`true\`
- \`allPositive([1, -2, 3])\` → \`false\`` }, starter: `function allPositive(list) {
  for (const n of list) {
    if (n > 0) return true;
  }
  return false;
}`, solution: `function allPositive(list) {
  for (const n of list) {
    if (n <= 0) return false;
  }
  return true;
}`, test: 'return jsx({"f":"allPositive","args":["[1, 2, 3]","[1, -2, 3]","[-1, 2]"]},["true","false","false"]);' } },
    { quiz: [{ q: { en: 'Which loop gives the elements of a list?', hi: 'List ke elements kaunsa loop deta hai?' }, options: ['`for … in`', '`for … of`'], answer: 1, why: { en: '`of` gives elements, `in` gives keys.', hi: '`of` elements, `in` keys.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let s = '';
for (const i in ['x', 'y']) s += i;
for (const v of ['x', 'y']) s += v;
console.log(s);`, out: true, answer: '01xy', why: { en: '`in` gives the positions, `of` the elements.', hi: '`in` positions, `of` elements.' } }] },
  ],
};
