// JavaScript course. Console output appears under the editor; examples with `html` also show a live page.
import { jsSections } from './js/index.js';
import { coreA } from './js-pro-1.js';
import { coreB, asyncJs } from './js-pro-2.js';
import { browser, proJs } from './js-pro-3.js';

const course = {
  id: 'js',
  name: 'JavaScript',
  icon: 'brand-javascript',
  color: '#D9A400',
  color2: '#B88600',
  runner: 'js',
  blurb: { en: 'The language of the web, complete: 5,300+ coding problems, 500+ projects, 40 games, how big websites are built, Node.js, TypeScript, React, interview and master level.', hi: 'Web ki language, poori: 5,300+ coding problems, 500+ projects, 40 games, badi websites kaise banti hain, Node.js, TypeScript, React, interview aur master level.' },
  sections: [
    {
      title: { en: 'JavaScript basics', hi: 'JavaScript ki basics' },
      lessons: [
        {
          id: 'console',
          title: { en: 'Your first JavaScript', hi: 'Aapka pehla JavaScript' },
          blocks: [
            { en: `**JavaScript** runs in every web browser. It is what makes pages react when you tap, type or scroll.

\`console.log()\` prints a message to the **console**, a panel developers use to see what their code is doing. Here, the console output appears below the editor.`,
              hi: `**JavaScript** har web browser mein chalti hai. Isi se page tap, type ya scroll karne par react karta hai.

\`console.log()\` **console** mein message print karta hai. Console wo panel hai jisme developers dekhte hain ki unka code kya kar raha hai. Yahan console ka output editor ke neeche dikhta hai.` },
            { code: 'console.log("Namaste from JavaScript!");\nconsole.log(7 * 6);\nconsole.log("Total:", 250 + 125);\n\n// This is a comment. JavaScript ignores it.\n/* So is this,\n   across lines */' },
            { tip: { en: 'End statements with a semicolon `;`. JavaScript often works without them, but using them avoids rare surprises.', hi: 'Statements ke end mein semicolon `;` lagao. JavaScript aksar bina iske bhi chal jaati hai, lekin lagane se kabhi-kabhi ki ajeeb galtiyan bachti hain.' } },
            {
              exercise: {
                task: { en: 'Print `Hello, JS` and then the result of `12 * 12` on the next line.', hi: '`Hello, JS` print karo aur agli line mein `12 * 12` ka result.' },
                starter: '',
                expect: 'Hello, JS\n144',
                solution: 'console.log("Hello, JS");\nconsole.log(12 * 12);',
              },
            },
          ],
        },
        {
          id: 'variables',
          title: { en: 'Variables and types', hi: 'Variables aur types' },
          blocks: [
            { en: `Make variables with \`let\` (can change) or \`const\` (can’t be reassigned). Prefer \`const\` and use \`let\` only when the value must change. You may see \`var\` in old code; avoid it.

Main types: **string** \`"hi"\`, **number** \`42\` or \`3.5\`, **boolean** \`true\`/\`false\`, **null**, **undefined**, plus **objects** and **arrays**. \`typeof\` tells you the type.`,
              hi: `Variables \`let\` (badal sakta hai) ya \`const\` (dobara assign nahi hota) se banao. \`const\` pehle chuno, \`let\` sirf tab jab value badalni ho. Purane code mein \`var\` dikhega; use mat karo.

Main types: **string** \`"hi"\`, **number** \`42\` ya \`3.5\`, **boolean** \`true\`/\`false\`, **null**, **undefined**, aur **objects** va **arrays**. \`typeof\` type batata hai.` },
            { code: 'const name = "Kabir";\nlet score = 10;\nscore = score + 5;\n\nconsole.log(name, score);\nconsole.log(typeof name, typeof score, typeof true);\n\n// Template literals: backticks and ${ }\nconsole.log(`${name} has ${score} points`);\n\n// Converting\nconsole.log(Number("42") + 8);\nconsole.log(String(99) + " problems");\nconsole.log("5" + 3, "5" - 3);   // careful!' },
            { warn: { en: '`"5" + 3` gives `"53"` (text joining), but `"5" - 3` gives `2`. Convert with `Number()` before doing maths with text from forms.', hi: '`"5" + 3` deta hai `"53"` (text judta hai), lekin `"5" - 3` deta hai `2`. Form se aaye text par maths se pehle `Number()` se convert karo.' } },
            {
              exercise: {
                task: { en: 'Make a `const city = "Pune"` and a `let temp = 31`. Then print exactly: `Pune is 31°C today` using a template literal.', hi: '`const city = "Pune"` aur `let temp = 31` banao. Phir template literal se bilkul ye print karo: `Pune is 31°C today`' },
                starter: '',
                expect: 'Pune is 31°C today',
                solution: 'const city = "Pune";\nlet temp = 31;\nconsole.log(`${city} is ${temp}°C today`);',
              },
            },
          ],
        },
        {
          id: 'conditions',
          title: { en: 'Conditions', hi: 'Conditions' },
          blocks: [
            { en: `\`if\`, \`else if\` and \`else\` choose what to run. Conditions go in round brackets, the code in curly braces.

Compare with \`===\` (equal) and \`!==\` (not equal). They also check the type, so \`5 === "5"\` is \`false\`. Combine with \`&&\` (and), \`||\` (or), \`!\` (not).`,
              hi: `\`if\`, \`else if\` aur \`else\` tay karte hain kya chalega. Condition round brackets mein, code curly braces mein.

\`===\` (barabar) aur \`!==\` (barabar nahi) se compare karo. Ye type bhi check karte hain, isliye \`5 === "5"\` \`false\` hai. \`&&\` (and), \`||\` (or), \`!\` (not) se jodo.` },
            { code: 'const marks = 82;\n\nif (marks >= 90) {\n  console.log("A+");\n} else if (marks >= 75) {\n  console.log("A");\n} else {\n  console.log("Keep going");\n}\n\nconst age = 17;\nconsole.log(age >= 18 ? "Can vote" : "Too young to vote");\n\nconst day = "Sun";\nswitch (day) {\n  case "Sat":\n  case "Sun":\n    console.log("Weekend!");\n    break;\n  default:\n    console.log("Weekday");\n}' },
            {
              exercise: {
                task: { en: 'The variable `n` is 15. Print `FizzBuzz` if it divides by both 3 and 5, `Fizz` if only by 3, `Buzz` if only by 5, otherwise the number.', hi: '`n` ki value 15 hai. Agar 3 aur 5 dono se bhaag ho to `FizzBuzz`, sirf 3 se `Fizz`, sirf 5 se `Buzz`, warna number print karo.' },
                starter: 'const n = 15;\n',
                expect: 'FizzBuzz',
                hint: { en: 'Check `n % 15 === 0` first, then `n % 3`, then `n % 5`.', hi: 'Pehle `n % 15 === 0` check karo, phir `n % 3`, phir `n % 5`.' },
                solution: 'const n = 15;\nif (n % 15 === 0) console.log("FizzBuzz");\nelse if (n % 3 === 0) console.log("Fizz");\nelse if (n % 5 === 0) console.log("Buzz");\nelse console.log(n);',
              },
            },
          ],
        },
        {
          id: 'loops',
          title: { en: 'Loops', hi: 'Loops' },
          blocks: [
            { en: `The classic \`for\` loop has three parts: start, condition, step. \`for...of\` walks through the items of an array or string. \`while\` repeats while a condition is true.`, hi: `Classic \`for\` loop ke teen hisse hain: shuru, condition, kadam. \`for...of\` array ya string ke items par chalta hai. \`while\` condition sach rehne tak chalta hai.` },
            { code: 'for (let i = 1; i <= 5; i++) {\n  console.log(`7 x ${i} = ${7 * i}`);\n}\n\nfor (const fruit of ["aam", "kela", "seb"]) {\n  console.log(fruit.toUpperCase());\n}\n\nlet coins = 1;\nlet day = 1;\nwhile (coins < 100) {\n  coins *= 2;\n  day++;\n}\nconsole.log(`Day ${day}: ${coins} coins`);' },
            {
              exercise: {
                task: { en: 'Print the even numbers from 2 to 10, one per line.', hi: '2 se 10 tak ke even numbers, har line mein ek, print karo.' },
                starter: '',
                expect: '2\n4\n6\n8\n10',
                solution: 'for (let i = 2; i <= 10; i += 2) {\n  console.log(i);\n}',
              },
            },
          ],
        },
        {
          id: 'functions',
          title: { en: 'Functions and arrow functions', hi: 'Functions aur arrow functions' },
          blocks: [
            { en: `A **function** is reusable code. You can write it with \`function\`, or as a shorter **arrow function** \`(a, b) => a + b\`. Parameters can have default values.`, hi: `**Function** dobara use hone wala code hai. Ise \`function\` se likh sakte ho, ya chhote **arrow function** \`(a, b) => a + b\` ki tarah. Parameters ki default value ho sakti hai.` },
            { code: 'function greet(name) {\n  return `Hello, ${name}!`;\n}\nconsole.log(greet("Meera"));\n\nconst withGst = (price, rate = 18) => price + (price * rate) / 100;\nconsole.log(withGst(1000));\nconsole.log(withGst(1000, 5));\n\n// Functions can be passed around like values\nconst twice = (fn, x) => fn(fn(x));\nconsole.log(twice((n) => n * 3, 2));' },
            {
              exercise: {
                task: { en: 'Write an arrow function `square` that returns a number times itself, then print `square(9)`.', hi: 'Ek arrow function `square` likho jo number ko khud se guna karke return kare, phir `square(9)` print karo.' },
                starter: '',
                expect: '81',
                solution: 'const square = (n) => n * n;\nconsole.log(square(9));',
              },
            },
          ],
        },
        {
          id: 'arrays',
          title: { en: 'Arrays and array methods', hi: 'Arrays aur array methods' },
          blocks: [
            { en: `An **array** is an ordered list: \`[10, 20, 30]\`. Positions start at 0. \`push\` adds at the end, \`pop\` removes from the end, \`length\` counts items.

The most useful methods take a function:

- \`map\` changes every item and gives a new array
- \`filter\` keeps items that pass a test
- \`reduce\` combines all items into one value
- \`find\`, \`some\`, \`every\`, \`includes\`, \`sort\`, \`join\``,
              hi: `**Array** ek order wali list hai: \`[10, 20, 30]\`. Position 0 se shuru hoti hai. \`push\` end mein jodta hai, \`pop\` end se hatata hai, \`length\` items ginta hai.

Sabse kaam ke methods ek function lete hain:

- \`map\` har item badal ke naya array deta hai
- \`filter\` test pass karne wale items rakhta hai
- \`reduce\` saare items ko ek value mein jodta hai
- \`find\`, \`some\`, \`every\`, \`includes\`, \`sort\`, \`join\`` },
            { code: 'const prices = [499, 120, 1299, 60, 899];\n\nconsole.log(prices.length, prices[0]);\nconsole.log(prices.map((p) => p * 2));\nconsole.log(prices.filter((p) => p < 500));\nconsole.log(prices.reduce((sum, p) => sum + p, 0));\nconsole.log(prices.find((p) => p > 1000));\nconsole.log([...prices].sort((a, b) => a - b));\nconsole.log(["chai", "samosa"].join(" + "));' },
            {
              exercise: {
                task: { en: 'From `marks`, print a new array with only the marks of 40 or more.', hi: '`marks` se ek naya array print karo jisme sirf 40 ya usse zyada marks ho.' },
                starter: 'const marks = [35, 82, 40, 19, 67];\n',
                expect: '[82, 40, 67]',
                solution: 'const marks = [35, 82, 40, 19, 67];\nconsole.log(marks.filter((m) => m >= 40));',
              },
            },
          ],
        },
        {
          id: 'objects',
          title: { en: 'Objects and JSON', hi: 'Objects aur JSON' },
          blocks: [
            { en: `An **object** groups related data as **key: value** pairs. Read values with a dot (\`user.name\`) or brackets (\`user["name"]\`). Objects can hold arrays, other objects and functions (**methods**).

**JSON** is the text format apps use to send objects over the internet. \`JSON.stringify\` turns an object into text; \`JSON.parse\` turns text back into an object.`,
              hi: `**Object** mile-jule data ko **key: value** jodon mein rakhta hai. Value dot (\`user.name\`) ya brackets (\`user["name"]\`) se padho. Object mein arrays, doosre objects aur functions (**methods**) bhi ho sakte hain.

**JSON** wo text format hai jisme apps internet par objects bhejti hain. \`JSON.stringify\` object ko text banata hai; \`JSON.parse\` text ko wapas object.` },
            { code: 'const student = {\n  name: "Ishita",\n  city: "Kolkata",\n  marks: [88, 92, 79],\n  average() {\n    return this.marks.reduce((a, b) => a + b) / this.marks.length;\n  },\n};\n\nconsole.log(student.name, student["city"]);\nstudent.course = "Data Science";   // add a key\nconsole.log(student.average().toFixed(1));\n\nconst { name, city } = student;    // destructuring\nconsole.log(name, "from", city);\n\nconst text = JSON.stringify({ id: 1, done: false });\nconsole.log(text, typeof text);\nconsole.log(JSON.parse(text).done);' },
            {
              exercise: {
                task: { en: 'Make an object `book` with `title: "Godan"` and `author: "Premchand"`, then print `Godan by Premchand`.', hi: '`book` object banao jisme `title: "Godan"` aur `author: "Premchand"` ho, phir `Godan by Premchand` print karo.' },
                starter: '',
                expect: 'Godan by Premchand',
                solution: 'const book = { title: "Godan", author: "Premchand" };\nconsole.log(`${book.title} by ${book.author}`);',
              },
            },
          ],
        },
      ],
    },
    {
      title: { en: 'JavaScript on web pages', hi: 'Web pages par JavaScript' },
      lessons: [
        {
          id: 'dom-events',
          title: { en: 'The DOM and events', hi: 'DOM aur events' },
          blocks: [
            { en: `The **DOM** is the page as JavaScript sees it: a tree of elements you can find and change.

- \`document.querySelector("css selector")\` finds an element
- \`.textContent\` changes its text, \`.style\` its look, \`.classList\` its classes
- \`addEventListener("click", fn)\` runs \`fn\` when something happens

These examples include a small page. Run, then use the page.`,
              hi: `**DOM** page ka wo roop hai jo JavaScript dekhti hai: elements ka ek tree jise dhoondh ke badal sakte ho.

- \`document.querySelector("css selector")\` element dhoondhta hai
- \`.textContent\` text badalta hai, \`.style\` look, \`.classList\` classes
- \`addEventListener("click", fn)\` kuch hone par \`fn\` chalata hai

In examples ke saath ek chhota page hai. Run karo, phir page use karo.` },
            { code: 'const btn = document.querySelector("#like");\nconst count = document.querySelector("#count");\nlet likes = 0;\n\nbtn.addEventListener("click", () => {\n  likes++;\n  count.textContent = likes;\n  btn.style.background = likes % 2 ? "#E4572E" : "#1E2A78";\n  console.log("Likes:", likes);\n});', html: '<button id="like" style="padding:10px 18px;border:0;border-radius:10px;background:#1E2A78;color:#fff;font-size:16px">❤ Like</button>\n<span id="count" style="font:700 22px system-ui;margin-left:10px">0</span>' },
            { en: `Reading what someone types works the same way. The \`input\` event fires on every key:`, hi: `Koi kya type kar raha hai, ye padhna bhi aise hi hota hai. \`input\` event har key par chalta hai:` },
            { code: 'const box = document.querySelector("#name");\nconst out = document.querySelector("#hello");\n\nbox.addEventListener("input", () => {\n  const name = box.value.trim();\n  out.textContent = name ? `Namaste, ${name}! 👋` : "Type your name";\n});\n\n// Make new elements\nconst li = document.createElement("li");\nli.textContent = "Created with JavaScript";\ndocument.querySelector("#list").append(li);', html: '<input id="name" placeholder="Your name" style="padding:8px;font-size:16px">\n<p id="hello">Type your name</p>\n<ul id="list"><li>Written in HTML</li></ul>' },
            {
              exercise: {
                task: { en: 'When the button `#go` is clicked, change the text of `#msg` to `Done!`. (The check clicks the button for you.)', hi: 'Jab `#go` button click ho, `#msg` ka text `Done!` kar do. (Check khud button click karega.)' },
                html: '<button id="go">Go</button><p id="msg">Waiting…</p>',
                starter: 'const go = document.querySelector("#go");\n',
                test: "document.querySelector('#go').click(); return document.querySelector('#msg').textContent.trim() === 'Done!';",
                solution: 'const go = document.querySelector("#go");\ngo.addEventListener("click", () => {\n  document.querySelector("#msg").textContent = "Done!";\n});',
              },
            },
          ],
        },
        {
          id: 'canvas',
          title: { en: 'Drawing and animation with canvas', hi: 'Canvas se drawing aur animation' },
          blocks: [
            { en: `\`<canvas>\` is a drawing surface. Get its **2D context** and draw shapes, text and images with code. Combine it with \`requestAnimationFrame\` to animate, which is how many browser games are made.`, hi: `\`<canvas>\` ek drawing surface hai. Uska **2D context** lo aur code se shapes, text aur images banao. \`requestAnimationFrame\` ke saath animation bhi hoti hai, bahut se browser games aise hi bante hain.` },
            { code: 'const c = document.querySelector("canvas");\nconst ctx = c.getContext("2d");\n\nctx.fillStyle = "#FF9933";  ctx.fillRect(0, 0, 300, 50);\nctx.fillStyle = "#FFFFFF";  ctx.fillRect(0, 50, 300, 50);\nctx.fillStyle = "#138808";  ctx.fillRect(0, 100, 300, 50);\n\nctx.strokeStyle = "#000080";\nctx.lineWidth = 2;\nctx.beginPath();\nctx.arc(150, 75, 20, 0, Math.PI * 2);\nctx.stroke();\nfor (let i = 0; i < 24; i++) {\n  const a = (i / 24) * Math.PI * 2;\n  ctx.beginPath();\n  ctx.moveTo(150, 75);\n  ctx.lineTo(150 + 20 * Math.cos(a), 75 + 20 * Math.sin(a));\n  ctx.stroke();\n}', html: '<canvas width="300" height="150" style="border:1px solid #ccc"></canvas>' },
            { code: 'const c = document.querySelector("canvas");\nconst ctx = c.getContext("2d");\nlet x = 30, y = 30, dx = 3, dy = 2;\n\nfunction frame() {\n  ctx.clearRect(0, 0, c.width, c.height);\n  ctx.beginPath();\n  ctx.arc(x, y, 14, 0, Math.PI * 2);\n  ctx.fillStyle = "#E4572E";\n  ctx.fill();\n  x += dx; y += dy;\n  if (x < 14 || x > c.width - 14) dx = -dx;   // bounce off the walls\n  if (y < 14 || y > c.height - 14) dy = -dy;\n  requestAnimationFrame(frame);\n}\nframe();', html: '<canvas width="300" height="160" style="background:#0f1630;border-radius:10px"></canvas>' },
            {
              exercise: {
                task: { en: 'Draw a filled **blue** rectangle (`fillStyle = "blue"`) on the canvas at x 20, y 20, 100 wide and 60 tall.', hi: 'Canvas par **blue** (`fillStyle = "blue"`) rectangle banao: x 20, y 20, chaudai 100, unchai 60.' },
                html: '<canvas width="200" height="120" style="border:1px solid #ccc"></canvas>',
                starter: 'const ctx = document.querySelector("canvas").getContext("2d");\n',
                test: "const ctx = document.querySelector('canvas').getContext('2d'); const p = ctx.getImageData(70, 50, 1, 1).data; const q = ctx.getImageData(150, 100, 1, 1).data; return p[2] > 200 && p[0] < 30 && p[3] === 255 && q[3] === 0;",
                solution: 'const ctx = document.querySelector("canvas").getContext("2d");\nctx.fillStyle = "blue";\nctx.fillRect(20, 20, 100, 60);',
              },
            },
          ],
        },
      ],
    },
  ],
};

const [basics, web] = course.sections;
const old = [basics, coreA, coreB, asyncJs, web, browser, proJs];
// The first, shorter course stays as a revision at the end.
course.sections = [...jsSections, ...old.map((s) => ({ title: { en: `Revision: ${s.title.en}`, hi: `Revision: ${s.title.hi}` }, lessons: s.lessons }))];

export default course;
