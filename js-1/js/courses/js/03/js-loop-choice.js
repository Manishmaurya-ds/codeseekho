export default {
  id: 'js-loop-choice',
  title: { en: 'Which loop when? And typical mistakes', hi: 'Kaunsa loop kab? Aur typical galtiyan' },
  blocks: [
    { en: `| Situation | Take |
|---|---|
| "for each element" | \`for … of\` |
| "10 times", or I need the number | \`for\` |
| "until something happens" | \`while\` |
| "at least once" | \`do … while\` |
| "for each key of an object" | \`for … in\`, or \`for (const [key, value] of Object.entries(o))\` |

Three mistakes that everybody makes once:

1. **One too many or too few**: \`<=\` instead of \`<\`. A list with 5 elements has the positions 0 to 4.
2. **Result made inside of the loop**: \`let sum = 0\` must stand **before** the loop, otherwise it is set back in every round.
3. **\`return\` too early**: a \`return\` in the loop ends everything in the first round. For "all are …" you can say no early, but yes only at the end.`, hi: `| Situation | Lo |
|---|---|
| "har element ke liye" | \`for … of\` |
| "10 baar", ya number chahiye | \`for\` |
| "jab tak kuch ho na jaaye" | \`while\` |
| "kam se kam ek baar" | \`do … while\` |
| "object ki har key" | \`for … in\`, ya \`for (const [key, value] of Object.entries(o))\` |

Teen galtiyan jo sab ek baar karte hain:

1. **Ek zyada ya kam**: \`<\` ki jagah \`<=\`. 5 elements ki list mein positions 0 se 4.
2. **Result loop ke andar banaya**: \`let sum = 0\` loop se **pehle** ho, warna har round mein reset.
3. **\`return\` bahut jaldi**: loop mein \`return\` pehle hi round mein sab khatam kar deta hai. "Sab … hain" mein na jaldi bol sakte ho, haan sirf ant mein.` },
    { exercise: { task: { en: `**Find the mistake.** \`averageOf\`: gives the average of a list.

- \`averageOf([2, 4, 6])\` → \`4\`
- \`averageOf([10])\` → \`10\``, hi: `**Galti dhoondho.** \`averageOf\`: list ka average de.

- \`averageOf([2, 4, 6])\` → \`4\`
- \`averageOf([10])\` → \`10\`` }, starter: `function averageOf(list) {
  let sum;
  for (const n of list) {
    sum = 0;
    sum += n;
  }
  return sum / list.length;
}`, solution: `function averageOf(list) {
  let sum = 0;
  for (const n of list) {
    sum += n;
  }
  return sum / list.length;
}`, test: 'return jsx({"f":"averageOf","args":["[2, 4, 6]","[10]","[1, 2]"]},["4","10","1.5"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`lastElement\`: gives the last element of a list.

- \`lastElement([1, 2, 3])\` → \`3\`
- \`lastElement(['a'])\` → \`"a"\``, hi: `**Galti dhoondho.** \`lastElement\`: list ka aakhri element de.

- \`lastElement([1, 2, 3])\` → \`3\`
- \`lastElement(['a'])\` → \`"a"\`` }, starter: `function lastElement(list) {
  return list[list.length];
}`, solution: `function lastElement(list) {
  return list[list.length - 1];
}`, test: `return jsx({"f":"lastElement","args":["[1, 2, 3]","['a']","[true, false]"]},["3","\\"a\\"","false"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`hasName\`: says whether the name is in the list.

- \`hasName(['Asha', 'Ravi'], 'Ravi')\` → \`true\`
- \`hasName(['Asha'], 'Tom')\` → \`false\``, hi: `**Galti dhoondho.** \`hasName\`: kya naam list mein hai.

- \`hasName(['Asha', 'Ravi'], 'Ravi')\` → \`true\`
- \`hasName(['Asha'], 'Tom')\` → \`false\`` }, starter: `function hasName(names, wanted) {
  for (const n of names) {
    if (n === wanted) {
      return true;
    } else {
      return false;
    }
  }
}`, solution: `function hasName(names, wanted) {
  for (const n of names) {
    if (n === wanted) return true;
  }
  return false;
}`, test: `return jsx({"f":"hasName","args":["['Asha', 'Ravi'], 'Ravi'","['Asha'], 'Tom'","[], 'x'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`countUpTo\`: gives the list 1 … n.

- \`countUpTo(4)\` → \`[1, 2, 3, 4]\`
- \`countUpTo(1)\` → \`[1]\``, hi: `**Galti dhoondho.** \`countUpTo\`: list 1 … n de.

- \`countUpTo(4)\` → \`[1, 2, 3, 4]\`
- \`countUpTo(1)\` → \`[1]\`` }, starter: `function countUpTo(n) {
  for (let i = 1; i <= n; i++) {
    const list = [];
    list.push(i);
    return list;
  }
}`, solution: `function countUpTo(n) {
  const list = [];
  for (let i = 1; i <= n; i++) {
    list.push(i);
  }
  return list;
}`, test: 'return jsx({"f":"countUpTo","args":["4","1","0"]},["[1, 2, 3, 4]","[1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`loopToOf\`. Write this with \`for … of\`. The result stays the same.

- \`loopToOf(['a', 'bb'])\` → \`"ABB"\`
- \`loopToOf([])\` → \`""\``, hi: `Function \`loopToOf\` likho. Ise \`for … of\` se likho. Result same rahe.

- \`loopToOf(['a', 'bb'])\` → \`"ABB"\`
- \`loopToOf([])\` → \`""\`` }, starter: `function loopToOf(words) {
  let text = '';
  for (let i = 0; i < words.length; i++) {
    text += words[i].toUpperCase();
  }
  return text;
}`, solution: `function loopToOf(words) {
  let text = '';
  for (const word of words) {
    text += word.toUpperCase();
  }
  return text;
}`, test: `return jsx({"f":"loopToOf","args":["['a', 'bb']","[]","['x', 'y', 'z']"],"src":[["/for\\\\s*\\\\(\\\\s*(const|let)\\\\s+\\\\w+\\\\s+of/","Use for … of","for … of use karo"]]},["\\"ABB\\"","\\"\\"","\\"XYZ\\""]);` } },
    { quiz: [{ q: { en: 'You want to read lines until an empty line comes. Which loop?', hi: 'Khaali line aane tak lines padhni hain. Kaunsa loop?' }, options: ['`for`', '`while`', '`for … in`'], answer: 1, why: { en: `You don't know before how many lines there are.`, hi: 'Pehle se nahi pata kitni lines hain.' } }] },
  ],
};
