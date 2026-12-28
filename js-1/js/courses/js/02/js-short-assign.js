export default {
  id: 'js-short-assign',
  title: { en: 'Shorter: += -= *= ++ --', hi: 'Chhota: += -= *= ++ --' },
  blocks: [
    { en: `"Take the old value and change it" is so common that there are short forms:

| Short | Long |
|---|---|
| \`x += 5\` | \`x = x + 5\` |
| \`x -= 5\` | \`x = x - 5\` |
| \`x *= 2\`, \`x /= 2\`, \`x %= 2\`, \`x **= 2\` | the same with the other signs |
| \`x++\` | \`x = x + 1\` |
| \`x--\` | \`x = x - 1\` |

\`++\` can stand before or after the name. Alone in a line there is no difference. Inside of another expression there is: \`x++\` gives the **old** value and then counts, \`++x\` counts first and gives the **new** value. Good programmers write it alone in a line, then nobody has to think.`, hi: `"Purani value lo aur badlo" itna common hai ki chhote roop hain:

| Chhota | Lamba |
|---|---|
| \`x += 5\` | \`x = x + 5\` |
| \`x -= 5\` | \`x = x - 5\` |
| \`x *= 2\`, \`x /= 2\`, \`x %= 2\`, \`x **= 2\` | doosre signs ke saath same |
| \`x++\` | \`x = x + 1\` |
| \`x--\` | \`x = x - 1\` |

\`++\` naam ke pehle ya baad mein aa sakta hai. Line mein akela ho toh fark nahi. Doosre expression ke andar fark hai: \`x++\` **purani** value deta hai phir ginta hai, \`++x\` pehle ginta hai aur **nayi** value deta hai. Achhe programmers ise akela line mein likhte hain, phir kisi ko sochna nahi padta.` },
    { title: { en: 'A savings box', hi: 'Gullak' }, code: `let box = 100;
box += 50;
box -= 30;
box *= 2;
box++;
console.log(box);

let a = 5;
let b = a++;   // b gets the old value
let c = ++a;   // a counts first
console.log(a, b, c);` },
    { how: { en: '100 → 150 → 120 → 240 → 241. In the lower part: `b` gets 5, `a` becomes 6. Then `++a` makes it 7, and `c` gets 7.', hi: '100 → 150 → 120 → 240 → 241. Neeche: `b` ko 5 milta hai, `a` 6 hota hai. Phir `++a` use 7 banata hai, `c` ko 7.' } },
    { exercise: { task: { en: 'Start with `points = 10`. Add 5, double it, subtract 1 (use `+=`, `*=`, `--`). Print the result.', hi: '`points = 10` se shuru. 5 jodo, dugna karo, 1 ghatao (`+=`, `*=`, `--`). Result print karo.' }, starter: 'let points = 10;', solution: `let points = 10;
points += 5;
points *= 2;
points--;
console.log(points);`, test: 'return jsx({"do":[["out",""]],"src":[["/\\\\+=/","Use +=","+= use karo"],["/\\\\*=/","Use *=","*= use karo"]]},["\\"29\\""]);' } },
    { exercise: { task: { en: `\`+=\` also works with text. Build the text \`Hello World!\` in three steps, beginning with \`let text = 'Hello';\`, and print it.`, hi: `\`+=\` text ke saath bhi chalta hai. \`let text = 'Hello';\` se shuru karke teen kadam mein \`Hello World!\` banao aur print karo.` }, starter: `let text = 'Hello';`, solution: `let text = 'Hello';
text += ' World';
text += '!';
console.log(text);`, test: 'return jsx({"do":[["out",""]],"src":[["/\\\\+=/","Use +=","+= use karo"]]},["\\"Hello World!\\""]);' } },
    { exercise: { task: { en: 'Write the five long lines in their short form. The output stays the same.', hi: 'Paanch lambi lines ko chhote roop mein likho. Output same rahe.' }, starter: `let n = 20;
n = n + 4;
n = n - 2;
n = n * 3;
n = n / 6;
n = n % 4;
console.log(n);`, solution: `let n = 20;
n += 4;
n -= 2;
n *= 3;
n /= 6;
n %= 4;
console.log(n);`, test: 'return jsx({"do":[["out",""]],"src":[["!/n = n/","There is still a long form","Abhi bhi lamba roop hai"]]},["\\"3\\""]);' } },
    { quiz: [{ q: { en: '`let x = 3; let y = x++;` What are `x` and `y`?', hi: '`let x = 3; let y = x++;` `x` aur `y` kya hain?' }, options: [{ en: 'both 4', hi: 'dono 4' }, { en: '`x` is 4, `y` is 3', hi: '`x` 4, `y` 3' }, { en: '`x` is 3, `y` is 4', hi: '`x` 3, `y` 4' }], answer: 1, why: { en: '`x++` gives the old value first and counts afterwards.', hi: '`x++` pehle purani value deta hai, baad mein ginta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let k = 8;
k -= 3;
k *= 2;
k %= 4;
console.log(k);`, out: true, answer: '2', why: { en: '8 - 3 = 5, times 2 = 10, 10 % 4 = 2.', hi: '8 - 3 = 5, guna 2 = 10, 10 % 4 = 2.' } }] },
  ],
};
