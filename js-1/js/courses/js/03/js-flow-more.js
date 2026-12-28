export default {
  id: 'js-flow-more',
  title: { en: 'Practice 2: decide and repeat', hi: 'Practice 2: faisla aur dohrana' },
  blocks: [
    { en: 'Before you write: say the solution in your own language, step by step, as if you explained it to a child. Then translate it into code.', hi: 'Likhne se pehle: solution apni bhasha mein bolo, step by step, jaise bachche ko samjha rahe ho. Phir code mein badlo.' },
    { exercise: { task: { en: `Write the function \`busTicket\`. Bus: up to 5 km 10, up to 15 km 20, further 35; students pay half.

- \`busTicket(4, false)\` → \`10\`
- \`busTicket(15, true)\` → \`10\``, hi: `Function \`busTicket\` likho. Bus: 5 km tak 10, 15 km tak 20, aage 35; students aadha.

- \`busTicket(4, false)\` → \`10\`
- \`busTicket(15, true)\` → \`10\`` }, starter: `function busTicket(km, student) {
  
}`, solution: `function busTicket(km, student) {
  let price = 35;
  if (km <= 5) price = 10;
  else if (km <= 15) price = 20;
  return student ? price / 2 : price;
}`, test: 'return jsx({"f":"busTicket","args":["4, false","15, true","16, false"]},["10","10","35"]);' } },
    { exercise: { task: { en: `Write the function \`umbrellaOrHat\`. Rain: \`'umbrella'\`. No rain, but over 30 degrees: \`'hat'\`. Both: \`'umbrella and hat'\`. Otherwise \`'nothing'\`.

- \`umbrellaOrHat(true, 20)\` → \`"umbrella"\`
- \`umbrellaOrHat(false, 35)\` → \`"hat"\``, hi: `Function \`umbrellaOrHat\` likho. Baarish: \`'umbrella'\`. Baarish nahi par 30 degree se zyada: \`'hat'\`. Dono: \`'umbrella and hat'\`. Warna \`'nothing'\`.

- \`umbrellaOrHat(true, 20)\` → \`"umbrella"\`
- \`umbrellaOrHat(false, 35)\` → \`"hat"\`` }, starter: `function umbrellaOrHat(rain, t) {
  
}`, solution: `function umbrellaOrHat(rain, t) {
  if (rain && t > 30) return 'umbrella and hat';
  if (rain) return 'umbrella';
  if (t > 30) return 'hat';
  return 'nothing';
}`, test: 'return jsx({"f":"umbrellaOrHat","args":["true, 20","false, 35","true, 35","false, 20"]},["\\"umbrella\\"","\\"hat\\"","\\"umbrella and hat\\"","\\"nothing\\""]);' } },
    { exercise: { task: { en: `Write the function \`nextLight\`. Traffic light: green → yellow → red → green. Which colour comes next?

- \`nextLight('green')\` → \`"yellow"\`
- \`nextLight('red')\` → \`"green"\``, hi: `Function \`nextLight\` likho. Traffic light: green → yellow → red → green. Agla rang?

- \`nextLight('green')\` → \`"yellow"\`
- \`nextLight('red')\` → \`"green"\`` }, starter: `function nextLight(now) {
  
}`, solution: `function nextLight(now) {
  switch (now) {
    case 'green':
      return 'yellow';
    case 'yellow':
      return 'red';
    default:
      return 'green';
  }
}`, test: `return jsx({"f":"nextLight","args":["'green'","'red'","'yellow'"]},["\\"yellow\\"","\\"green\\"","\\"red\\""]);` } },
    { exercise: { task: { en: `Write the function \`passOrFail\`. Pass needs at least 33 in **each** of three subjects and at least 120 altogether.

- \`passOrFail(40, 40, 40)\` → \`true\`
- \`passOrFail(90, 90, 20)\` → \`false\``, hi: `Function \`passOrFail\` likho. Pass: teeno subjects mein kam se kam 33 **har ek**, aur kul kam se kam 120.

- \`passOrFail(40, 40, 40)\` → \`true\`
- \`passOrFail(90, 90, 20)\` → \`false\`` }, starter: `function passOrFail(a, b, c) {
  
}`, solution: `function passOrFail(a, b, c) {
  return a >= 33 && b >= 33 && c >= 33 && a + b + c >= 120;
}`, test: 'return jsx({"f":"passOrFail","args":["40, 40, 40","90, 90, 20","33, 40, 40"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`triangleOk\`. Can three lengths form a triangle (each two together longer than the third)?

- \`triangleOk(3, 4, 5)\` → \`true\`
- \`triangleOk(1, 2, 3)\` → \`false\``, hi: `Function \`triangleOk\` likho. Kya teen lengths triangle bana sakti hain (koi bhi do milkar teesri se lambi)?

- \`triangleOk(3, 4, 5)\` → \`true\`
- \`triangleOk(1, 2, 3)\` → \`false\`` }, starter: `function triangleOk(a, b, c) {
  
}`, solution: `function triangleOk(a, b, c) {
  return a + b > c && a + c > b && b + c > a;
}`, test: 'return jsx({"f":"triangleOk","args":["3, 4, 5","1, 2, 3","1, 1, 5"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`oddsBetween\`. All odd numbers from \`a\` to \`b\` as a text with commas.

- \`oddsBetween(1, 7)\` → \`"1,3,5,7"\`
- \`oddsBetween(4, 4)\` → \`""\``, hi: `Function \`oddsBetween\` likho. \`a\` se \`b\` tak saare odd numbers text mein, commas ke saath.

- \`oddsBetween(1, 7)\` → \`"1,3,5,7"\`
- \`oddsBetween(4, 4)\` → \`""\`` }, starter: `function oddsBetween(a, b) {
  
}`, solution: `function oddsBetween(a, b) {
  const out = [];
  for (let i = a; i <= b; i++) if (i % 2 !== 0) out.push(i);
  return out.join(',');
}`, test: 'return jsx({"f":"oddsBetween","args":["1, 7","4, 4","2, 6"]},["\\"1,3,5,7\\"","\\"\\"","\\"3,5\\""]);' } },
    { exercise: { task: { en: `Write the function \`squaresUntil\`. The squares 1, 4, 9 … as long as they are not bigger than \`limit\`.

- \`squaresUntil(30)\` → \`[1, 4, 9, 16, 25]\`
- \`squaresUntil(1)\` → \`[1]\``, hi: `Function \`squaresUntil\` likho. Squares 1, 4, 9 … jab tak \`limit\` se bade nahi.

- \`squaresUntil(30)\` → \`[1, 4, 9, 16, 25]\`
- \`squaresUntil(1)\` → \`[1]\`` }, starter: `function squaresUntil(limit) {
  
}`, solution: `function squaresUntil(limit) {
  const out = [];
  let i = 1;
  while (i * i <= limit) {
    out.push(i * i);
    i++;
  }
  return out;
}`, test: 'return jsx({"f":"squaresUntil","args":["30","1","0"]},["[1, 4, 9, 16, 25]","[1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`ballBounce\`. A ball falls from \`height\` metres and always jumps up to half. How many times does it touch the ground until it jumps less than 1 metre?

- \`ballBounce(10)\` → \`4\`
- \`ballBounce(1)\` → \`1\``, hi: `Function \`ballBounce\` likho. Ball \`height\` metre se girti hai, har baar aadhi uchhalti hai. Kitni baar zameen chhue jab tak 1 metre se kam na uchhle?

- \`ballBounce(10)\` → \`4\`
- \`ballBounce(1)\` → \`1\`` }, starter: `function ballBounce(height) {
  
}`, solution: `function ballBounce(height) {
  let n = 0;
  while (height >= 1) {
    height /= 2;
    n++;
  }
  return n;
}`, test: 'return jsx({"f":"ballBounce","args":["10","1","100"]},["4","1","7"]);' } },
    { exercise: { task: { en: `Write the function \`multiplesOf\`. The first \`n\` multiples of \`k\`.

- \`multiplesOf(7, 4)\` → \`[7, 14, 21, 28]\`
- \`multiplesOf(5, 0)\` → \`[]\``, hi: `Function \`multiplesOf\` likho. \`k\` ke pehle \`n\` multiples.

- \`multiplesOf(7, 4)\` → \`[7, 14, 21, 28]\`
- \`multiplesOf(5, 0)\` → \`[]\`` }, starter: `function multiplesOf(k, n) {
  
}`, solution: `function multiplesOf(k, n) {
  const out = [];
  for (let i = 1; i <= n; i++) out.push(k * i);
  return out;
}`, test: 'return jsx({"f":"multiplesOf","args":["7, 4","5, 0"]},["[7, 14, 21, 28]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`countSevens\`. How many numbers from 1 to \`n\` contain the digit 7?

- \`countSevens(20)\` → \`2\`
- \`countSevens(80)\` → \`17\``, hi: `Function \`countSevens\` likho. 1 se \`n\` tak kitne numbers mein digit 7?

- \`countSevens(20)\` → \`2\`
- \`countSevens(80)\` → \`17\`` }, starter: `function countSevens(n) {
  
}`, solution: `function countSevens(n) {
  let count = 0;
  for (let i = 1; i <= n; i++) if (String(i).includes('7')) count++;
  return count;
}`, test: 'return jsx({"f":"countSevens","args":["20","80","6"]},["2","17","0"]);' } },
    { exercise: { task: { en: `Write the function \`savingBox\`. On day 1 you put 1 rupee into a box, on day 2 two rupees, on day 3 three … On which day are there at least \`goal\` rupees in it?

- \`savingBox(10)\` → \`4\`
- \`savingBox(100)\` → \`14\``, hi: `Function \`savingBox\` likho. Din 1 ko 1 rupee, din 2 ko do, din 3 ko teen … Kis din dibbe mein kam se kam \`goal\` rupees?

- \`savingBox(10)\` → \`4\`
- \`savingBox(100)\` → \`14\`` }, starter: `function savingBox(goal) {
  
}`, solution: `function savingBox(goal) {
  let sum = 0;
  let day = 0;
  while (sum < goal) {
    day++;
    sum += day;
  }
  return day;
}`, test: 'return jsx({"f":"savingBox","args":["10","100","1"]},["4","14","1"]);' } },
    { exercise: { task: { en: `Write the function \`skipLetters\`. The text without the letters that stand in \`out\`, with a loop and \`continue\`.

- \`skipLetters('banana', 'a')\` → \`"bnn"\`
- \`skipLetters('tea', 'xyz')\` → \`"tea"\``, hi: `Function \`skipLetters\` likho. Text bina un letters ke jo \`out\` mein hain, loop aur \`continue\` se.

- \`skipLetters('banana', 'a')\` → \`"bnn"\`
- \`skipLetters('tea', 'xyz')\` → \`"tea"\`` }, starter: `function skipLetters(text, out) {
  
}`, solution: `function skipLetters(text, out) {
  let result = '';
  for (const c of text) {
    if (out.includes(c)) continue;
    result += c;
  }
  return result;
}`, test: `return jsx({"f":"skipLetters","args":["'banana', 'a'","'tea', 'xyz'"]},["\\"bnn\\"","\\"tea\\""]);` } },
    { exercise: { task: { en: `Write the function \`firstBig\`. The first word with more than \`n\` letters; stop the loop as soon as it is found; none: \`''\`.

- \`firstBig(['a', 'milk', 'coffee'], 3)\` → \`"milk"\`
- \`firstBig(['a'], 3)\` → \`""\``, hi: `Function \`firstBig\` likho. \`n\` se zyada letters wala pehla word; milte hi loop roko; nahi: \`''\`.

- \`firstBig(['a', 'milk', 'coffee'], 3)\` → \`"milk"\`
- \`firstBig(['a'], 3)\` → \`""\`` }, starter: `function firstBig(words, n) {
  
}`, solution: `function firstBig(words, n) {
  let found = '';
  for (const w of words) {
    if (w.length > n) {
      found = w;
      break;
    }
  }
  return found;
}`, test: `return jsx({"f":"firstBig","args":["['a', 'milk', 'coffee'], 3","['a'], 3"]},["\\"milk\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`numberPyramid\`. Lines \`1\`, \`1 2\`, \`1 2 3\` … up to \`n\`.

- \`numberPyramid(3)\` → \`["1", "1 2", "1 2 3"]\`
- \`numberPyramid(1)\` → \`["1"]\``, hi: `Function \`numberPyramid\` likho. Lines \`1\`, \`1 2\`, \`1 2 3\` … \`n\` tak.

- \`numberPyramid(3)\` → \`["1", "1 2", "1 2 3"]\`
- \`numberPyramid(1)\` → \`["1"]\`` }, starter: `function numberPyramid(n) {
  
}`, solution: `function numberPyramid(n) {
  const lines = [];
  for (let row = 1; row <= n; row++) {
    let line = '';
    for (let i = 1; i <= row; i++) line += i === 1 ? '1' : \` \${i}\`;
    lines.push(line);
  }
  return lines;
}`, test: 'return jsx({"f":"numberPyramid","args":["3","1"]},["[\\"1\\", \\"1 2\\", \\"1 2 3\\"]","[\\"1\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`hollowSquare\`. A square of \`#\`, \`n\` × \`n\`, empty inside (spaces).

- \`hollowSquare(4)\` → \`["####", "#  #", "#  #", "####"]\`
- \`hollowSquare(2)\` → \`["##", "##"]\``, hi: `Function \`hollowSquare\` likho. \`#\` ka square, \`n\` × \`n\`, andar khaali (spaces).

- \`hollowSquare(4)\` → \`["####", "#  #", "#  #", "####"]\`
- \`hollowSquare(2)\` → \`["##", "##"]\`` }, starter: `function hollowSquare(n) {
  
}`, solution: `function hollowSquare(n) {
  const lines = [];
  for (let y = 0; y < n; y++) {
    let line = '';
    for (let x = 0; x < n; x++)
      line += y === 0 || y === n - 1 || x === 0 || x === n - 1 ? '#' : ' ';
    lines.push(line);
  }
  return lines;
}`, test: 'return jsx({"f":"hollowSquare","args":["4","2","1"]},["[\\"####\\", \\"#  #\\", \\"#  #\\", \\"####\\"]","[\\"##\\", \\"##\\"]","[\\"#\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`crossBoard\`. An X of \`x\` in a square of dots with side \`n\`.

- \`crossBoard(3)\` → \`["x.x", ".x.", "x.x"]\`
- \`crossBoard(5)\` → \`["x...x", ".x.x.", "..x..", ".x.x.", "x...x"]\``, hi: `Function \`crossBoard\` likho. Dots ke square (side \`n\`) mein \`x\` ka X.

- \`crossBoard(3)\` → \`["x.x", ".x.", "x.x"]\`
- \`crossBoard(5)\` → \`["x...x", ".x.x.", "..x..", ".x.x.", "x...x"]\`` }, starter: `function crossBoard(n) {
  
}`, solution: `function crossBoard(n) {
  const lines = [];
  for (let r = 0; r < n; r++) {
    let line = '';
    for (let c = 0; c < n; c++)
      line += r === c || r + c === n - 1 ? 'x' : '.';
    lines.push(line);
  }
  return lines;
}`, test: 'return jsx({"f":"crossBoard","args":["3","5"]},["[\\"x.x\\", \\".x.\\", \\"x.x\\"]","[\\"x...x\\", \\".x.x.\\", \\"..x..\\", \\".x.x.\\", \\"x...x\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`handshakePairs\`. All pairs of names that shake hands: \`['Mia-Dev', …]\`, nobody twice, nobody with himself.

- \`handshakePairs(['Mia', 'Dev', 'Om'])\` → \`["Mia-Dev", "Mia-Om", "Dev-Om"]\`
- \`handshakePairs(['Mia'])\` → \`[]\``, hi: `Function \`handshakePairs\` likho. Haath milane wale saare pairs: \`['Mia-Dev', …]\`, koi do baar nahi, khud se nahi.

- \`handshakePairs(['Mia', 'Dev', 'Om'])\` → \`["Mia-Dev", "Mia-Om", "Dev-Om"]\`
- \`handshakePairs(['Mia'])\` → \`[]\`` }, starter: `function handshakePairs(names) {
  
}`, solution: `function handshakePairs(names) {
  const out = [];
  for (let i = 0; i < names.length; i++)
    for (let k = i + 1; k < names.length; k++)
      out.push(\`\${names[i]}-\${names[k]}\`);
  return out;
}`, test: `return jsx({"f":"handshakePairs","args":["['Mia', 'Dev', 'Om']","['Mia']"]},["[\\"Mia-Dev\\", \\"Mia-Om\\", \\"Dev-Om\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`guessHint\`. A guessing game: \`'too small'\`, \`'too big'\`, \`'right'\`; if it is wrong by at most 3, \`'close, '\` stands in front.

- \`guessHint(50, 50)\` → \`"right"\`
- \`guessHint(48, 50)\` → \`"close, too small"\``, hi: `Function \`guessHint\` likho. Guess game: \`'too small'\`, \`'too big'\`, \`'right'\`; 3 tak ka fark ho toh aage \`'close, '\`.

- \`guessHint(50, 50)\` → \`"right"\`
- \`guessHint(48, 50)\` → \`"close, too small"\`` }, starter: `function guessHint(guess, secret) {
  
}`, solution: `function guessHint(guess, secret) {
  if (guess === secret) return 'right';
  const text = guess < secret ? 'too small' : 'too big';
  return Math.abs(guess - secret) <= 3 ? \`close, \${text}\` : text;
}`, test: 'return jsx({"f":"guessHint","args":["50, 50","48, 50","90, 50"]},["\\"right\\"","\\"close, too small\\"","\\"too big\\""]);' } },
    { exercise: { task: { en: `Write the function \`clockTicks\`. A clock strikes once at 1 o'clock, twice at 2 … twelve times at 12, and again from 1. How many strokes from hour \`a\` to hour \`b\` (0–23, both included; 0 strikes twelve times)?

- \`clockTicks(1, 3)\` → \`6\`
- \`clockTicks(0, 0)\` → \`12\``, hi: `Function \`clockTicks\` likho. Ghadi 1 baje ek, 2 baje do … 12 baje barah baar, phir 1 se. Hour \`a\` se \`b\` (0–23, dono; 0 par barah) kitni baar?

- \`clockTicks(1, 3)\` → \`6\`
- \`clockTicks(0, 0)\` → \`12\`` }, starter: `function clockTicks(a, b) {
  
}`, solution: `function clockTicks(a, b) {
  let n = 0;
  for (let h = a; h <= b; h++) n += h % 12 || 12;
  return n;
}`, test: 'return jsx({"f":"clockTicks","args":["1, 3","0, 0","11, 14"]},["6","12","26"]);' } },
    { exercise: { task: { en: `Write the function \`luckyTickets\`. Tickets \`from\` … \`to\` (4 digits): how many are lucky, that is, the first two digits together equal the last two?

- \`luckyTickets(1000, 1010)\` → \`2\`
- \`luckyTickets(1230, 1240)\` → \`1\``, hi: `Function \`luckyTickets\` likho. Tickets \`from\` … \`to\` (4 digits): kitne lucky, yaani pehle do digits ka jod = aakhri do ka?

- \`luckyTickets(1000, 1010)\` → \`2\`
- \`luckyTickets(1230, 1240)\` → \`1\`` }, starter: `function luckyTickets(from, to) {
  
}`, solution: `function luckyTickets(from, to) {
  let n = 0;
  for (let t = from; t <= to; t++) {
    const [a, b, c, d] = String(t);
    if (Number(a) + Number(b) === Number(c) + Number(d)) n++;
  }
  return n;
}`, test: 'return jsx({"f":"luckyTickets","args":["1000, 1010","1230, 1240"]},["2","1"]);' } },
  ],
};
