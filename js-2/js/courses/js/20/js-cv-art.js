export default {
  id: 'js-cv-art',
  title: { en: 'Practice: patterns, curves, simulations', hi: 'Practice: patterns, curves, simulations' },
  blocks: [
    { en: 'Numbers become pictures. The functions here give points, lines and colours; the example shows what you can make of them.', hi: 'Numbers se tasveerein. Yahan ke functions points, lines, rang dete hain; example dikhata hai kya ban sakta hai.' },
    { title: { en: 'A tree of lines', hi: 'Lines ka ped' }, code: `const c = document.querySelector('#cv').getContext('2d');
c.lineCap = 'round';
function branch(x, y, length, angle, width) {
  if (length < 5) return;
  const x2 = x + length * Math.cos(angle);
  const y2 = y + length * Math.sin(angle);
  c.strokeStyle = length < 16 ? '#f9a8d4' : '#a16207';
  c.lineWidth = width;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x2, y2);
  c.stroke();
  branch(x2, y2, length * 0.76, angle - 0.42, width * 0.7);
  branch(x2, y2, length * 0.72, angle + 0.38, width * 0.7);
}
branch(150, 290, 66, -Math.PI / 2, 9);`, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>` },
    { exercise: { task: { en: `Write the function \`polygon\`. The corners of a regular polygon with \`n\` corners, radius \`r\`, centre (0, 0), first corner at the right (angle 0), rounded to whole numbers.

- \`polygon(4, 10)\` → \`[[10, 0], [0, 10], [-10, 0], [0, -10]]\`
- \`polygon(6, 100)\` → \`[[100, 0], [50, 87], [-50, 87], [-100, 0], [-50, -87], [50, -87]]\``, hi: `Function \`polygon\` likho. \`n\` kono wale regular polygon ke kone, radius \`r\`, center (0, 0), pehla daayein (angle 0), poore numbers.

- \`polygon(4, 10)\` → \`[[10, 0], [0, 10], [-10, 0], [0, -10]]\`
- \`polygon(6, 100)\` → \`[[100, 0], [50, 87], [-50, 87], [-100, 0], [-50, -87], [50, -87]]\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function polygon(n, r) {
  
}`, solution: `function polygon(n, r) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i * 2 * Math.PI) / n;
    return [
      Math.round(r * Math.cos(a)) + 0,
      Math.round(r * Math.sin(a)) + 0,
    ];
  });
}`, test: 'return jsx({"f":"polygon","args":["4, 10","6, 100","3, 50"]},["[[10, 0], [0, 10], [-10, 0], [0, -10]]","[[100, 0], [50, 87], [-50, 87], [-100, 0], [-50, -87], [50, -87]]","[[50, 0], [-25, 43], [-25, -43]]"]);' } },
    { exercise: { task: { en: `Write the function \`star\`. The points of a star with \`n\` tips: 2n points, alternating with radius \`R\` and \`r\`, the first tip on the right; whole numbers.

- \`star(2, 10, 4)\` → \`[[10, 0], [0, 4], [-10, 0], [0, -4]]\`
- \`star(5, 100, 40)\` → \`[[100, 0], [32, 24], [31, 95], [-12, 38], [-81, 59], [-40, 0], [-81, -59], [-12, -38], [31, -95], [32, -24]]\``, hi: `Function \`star\` likho. \`n\` tips ke star ke points: 2n points, baari baari radius \`R\` aur \`r\`, pehli tip daayein; poore numbers.

- \`star(2, 10, 4)\` → \`[[10, 0], [0, 4], [-10, 0], [0, -4]]\`
- \`star(5, 100, 40)\` → \`[[100, 0], [32, 24], [31, 95], [-12, 38], [-81, 59], [-40, 0], [-81, -59], [-12, -38], [31, -95], [32, -24]]\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function star(n, R, r) {
  
}`, solution: `function star(n, R, r) {
  return Array.from({ length: 2 * n }, (_, i) => {
    const a = (i * Math.PI) / n;
    const q = i % 2 ? r : R;
    return [
      Math.round(q * Math.cos(a)) + 0,
      Math.round(q * Math.sin(a)) + 0,
    ];
  });
}`, test: 'return jsx({"f":"star","args":["2, 10, 4","5, 100, 40"]},["[[10, 0], [0, 4], [-10, 0], [0, -4]]","[[100, 0], [32, 24], [31, 95], [-12, 38], [-81, 59], [-40, 0], [-81, -59], [-12, -38], [31, -95], [32, -24]]"]);' } },
    { exercise: { task: { en: `Write the function \`spiralPoints\`. \`n\` points: angle \`i\` (radians), radius \`i * grow\`; one digit.

- \`spiralPoints(4, 2)\` → \`[[0, 0], [1.1, 1.7], [-1.7, 3.6], [-5.9, 0.8]]\`
- \`spiralPoints(1, 5)\` → \`[[0, 0]]\``, hi: `Function \`spiralPoints\` likho. \`n\` points: angle \`i\` (radians), radius \`i * grow\`; ek digit.

- \`spiralPoints(4, 2)\` → \`[[0, 0], [1.1, 1.7], [-1.7, 3.6], [-5.9, 0.8]]\`
- \`spiralPoints(1, 5)\` → \`[[0, 0]]\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function spiralPoints(n, grow) {
  
}`, solution: `function spiralPoints(n, grow) {
  return Array.from({ length: n }, (_, i) =>
    [i * grow * Math.cos(i), i * grow * Math.sin(i)].map(
      (v) => Math.round(v * 10) / 10 + 0,
    ),
  );
}`, test: 'return jsx({"f":"spiralPoints","args":["4, 2","1, 5"]},["[[0, 0], [1.1, 1.7], [-1.7, 3.6], [-5.9, 0.8]]","[[0, 0]]"]);' } },
    { exercise: { task: { en: `Write the function \`mixColors\`. Mix two colours \`[r, g, b]\`: t = 0 gives the first, 1 the second; rounded.

- \`mixColors([0, 0, 0], [255, 255, 255], 0.5)\` → \`[128, 128, 128]\`
- \`mixColors([255, 0, 0], [0, 0, 255], 0.25)\` → \`[191, 0, 64]\``, hi: `Function \`mixColors\` likho. Do rang \`[r, g, b]\` milao: t = 0 pehla, 1 doosra; rounded.

- \`mixColors([0, 0, 0], [255, 255, 255], 0.5)\` → \`[128, 128, 128]\`
- \`mixColors([255, 0, 0], [0, 0, 255], 0.25)\` → \`[191, 0, 64]\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function mixColors(a, b, t) {
  
}`, solution: `function mixColors(a, b, t) {
  return a.map((v, i) => Math.round(v + (b[i] - v) * t));
}`, test: 'return jsx({"f":"mixColors","args":["[0, 0, 0], [255, 255, 255], 0.5","[255, 0, 0], [0, 0, 255], 0.25"]},["[128, 128, 128]","[191, 0, 64]"]);' } },
    { exercise: { task: { en: `Write the function \`hslToRgb\`. Hue (0–360), saturation and lightness (0–1) to \`[r, g, b]\`. With \`a = s * min(l, 1 - l)\` and \`k = (n + h / 30) % 12\` each part is \`l - a * max(-1, min(k - 3, 9 - k, 1))\` for n = 0, 8, 4, times 255, rounded.

- \`hslToRgb(0, 1, 0.5)\` → \`[255, 0, 0]\`
- \`hslToRgb(120, 1, 0.5)\` → \`[0, 255, 0]\``, hi: `Function \`hslToRgb\` likho. Hue (0–360), saturation, lightness (0–1) se \`[r, g, b]\`. \`a = s * min(l, 1 - l)\`, \`k = (n + h / 30) % 12\`, har hissa \`l - a * max(-1, min(k - 3, 9 - k, 1))\`, n = 0, 8, 4, guna 255, rounded.

- \`hslToRgb(0, 1, 0.5)\` → \`[255, 0, 0]\`
- \`hslToRgb(120, 1, 0.5)\` → \`[0, 255, 0]\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function hslToRgb(h, s, l) {
  
}`, solution: `function hslToRgb(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  return [0, 8, 4].map((n) => {
    const k = (n + h / 30) % 12;
    return Math.round(
      (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255,
    );
  });
}`, test: 'return jsx({"f":"hslToRgb","args":["0, 1, 0.5","120, 1, 0.5","210, 0.5, 0.4","0, 0, 1"]},["[255, 0, 0]","[0, 255, 0]","[51, 102, 153]","[255, 255, 255]"]);' } },
    { exercise: { task: { en: `Write the function \`textOn\`. Black or white text on this background \`[r, g, b]\`? Brightness = \`(299 r + 587 g + 114 b) / 1000\`; from 128 on \`'black'\`, below \`'white'\`.

- \`textOn([255, 255, 0])\` → \`"black"\`
- \`textOn([20, 40, 120])\` → \`"white"\``, hi: `Function \`textOn\` likho. Is background \`[r, g, b]\` par black ya white text? Brightness = \`(299 r + 587 g + 114 b) / 1000\`; 128 se \`'black'\`, neeche \`'white'\`.

- \`textOn([255, 255, 0])\` → \`"black"\`
- \`textOn([20, 40, 120])\` → \`"white"\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function textOn([r, g, b]) {
  
}`, solution: `function textOn([r, g, b]) {
  return (299 * r + 587 * g + 114 * b) / 1000 >= 128 ? 'black' : 'white';
}`, test: 'return jsx({"f":"textOn","args":["[255, 255, 0]","[20, 40, 120]","[128, 128, 128]"]},["\\"black\\"","\\"white\\"","\\"black\\""]);' } },
    { exercise: { task: { en: `Write the function \`mandelbrot\`. How many steps (at most \`max\`) until \`z = z² + c\` leaves the circle with radius 2? \`c = a + bi\`, \`z\` starts at 0. This makes the famous fractal.

- \`mandelbrot(0, 0, 50)\` → \`50\`
- \`mandelbrot(1, 0, 50)\` → \`3\``, hi: `Function \`mandelbrot\` likho. \`z = z² + c\` radius 2 ka circle kitne steps (zyada se zyada \`max\`) mein chhodta hai? \`c = a + bi\`, \`z\` 0 se. Isse mashhoor fractal banta hai.

- \`mandelbrot(0, 0, 50)\` → \`50\`
- \`mandelbrot(1, 0, 50)\` → \`3\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function mandelbrot(a, b, max) {
  
}`, solution: `function mandelbrot(a, b, max) {
  let x = 0;
  let y = 0;
  for (let i = 0; i < max; i++) {
    [x, y] = [x * x - y * y + a, 2 * x * y + b];
    if (x * x + y * y > 4) return i + 1;
  }
  return max;
}`, test: 'return jsx({"f":"mandelbrot","args":["0, 0, 50","1, 0, 50","-0.75, 0.2, 100","2, 2, 10"]},["50","3","16","1"]);' } },
    { exercise: { task: { en: `Write the function \`lifeStep\`. Conway's Game of Life, one step. A cell lives next if it has 3 living neighbours, or 2 and is alive now. Outside everything is dead.

- \`lifeStep([[0, 1, 0], [0, 1, 0], [0, 1, 0]])\` → \`[[0, 0, 0], [1, 1, 1], [0, 0, 0]]\`
- \`lifeStep([[1, 1], [1, 1]])\` → \`[[1, 1], [1, 1]]\``, hi: `Function \`lifeStep\` likho. Conway ka Game of Life, ek step. Cell zinda: 3 zinda padosi, ya 2 aur abhi zinda. Bahar sab mara.

- \`lifeStep([[0, 1, 0], [0, 1, 0], [0, 1, 0]])\` → \`[[0, 0, 0], [1, 1, 1], [0, 0, 0]]\`
- \`lifeStep([[1, 1], [1, 1]])\` → \`[[1, 1], [1, 1]]\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function lifeStep(grid) {
  
}`, solution: `function lifeStep(grid) {
  return grid.map((row, y) =>
    row.map((cell, x) => {
      let n = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++)
          if (dx || dy) n += grid[y + dy]?.[x + dx] ?? 0;
      return n === 3 || (n === 2 && cell) ? 1 : 0;
    }),
  );
}`, test: 'return jsx({"f":"lifeStep","args":["[[0, 1, 0], [0, 1, 0], [0, 1, 0]]","[[1, 1], [1, 1]]","[[1, 0], [0, 0]]"]},["[[0, 0, 0], [1, 1, 1], [0, 0, 0]]","[[1, 1], [1, 1]]","[[0, 0], [0, 0]]"]);' } },
    { exercise: { task: { en: `Write the function \`rule\`. A line of cells (\`'0'\`, \`'1'\`), next line after Wolfram's rule number: the three cells above (left, itself, right; outside 0) form a number 0–7, and the bit of the rule at this place decides.

- \`rule('00100', 90)\` → \`"01010"\`
- \`rule('00100', 30)\` → \`"01110"\``, hi: `Function \`rule\` likho. Cells ki line (\`'0'\`, \`'1'\`), Wolfram ke rule number se agli: upar ke teen cells (baayein, khud, daayein; bahar 0) 0–7 number, rule ka us jagah ka bit tay karta hai.

- \`rule('00100', 90)\` → \`"01010"\`
- \`rule('00100', 30)\` → \`"01110"\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function rule(line, n) {
  
}`, solution: `function rule(line, n) {
  return [...line]
    .map((_, i) => {
      const k = parseInt(
        (line[i - 1] ?? '0') + line[i] + (line[i + 1] ?? '0'),
        2,
      );
      return (n >> k) & 1;
    })
    .join('');
}`, test: `return jsx({"f":"rule","args":["'00100', 90","'00100', 30","'11011', 110"]},["\\"01010\\"","\\"01110\\"","\\"11111\\""]);` } },
    { exercise: { task: { en: `Write the function \`kochLength\`. A Koch line: each step replaces every piece by 4 pieces a third as long. Total length after \`n\` steps, two digits.

- \`kochLength(9, 1)\` → \`12\`
- \`kochLength(9, 2)\` → \`16\``, hi: `Function \`kochLength\` likho. Koch line: har step har tukde ko 4 tukdon (ek tihaai lambe) se badalta hai. \`n\` steps baad kul lambai, do digits.

- \`kochLength(9, 1)\` → \`12\`
- \`kochLength(9, 2)\` → \`16\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function kochLength(length, n) {
  
}`, solution: `function kochLength(length, n) {
  return Math.round(length * (4 / 3) ** n * 100) / 100;
}`, test: 'return jsx({"f":"kochLength","args":["9, 1","9, 2","100, 5"]},["12","16","421.4"]);' } },
    { exercise: { task: { en: `Write the function \`turtle\`. A turtle starts at (0, 0) and looks to the right. \`F\` = 1 step forward, \`L\` = turn left 90°, \`R\` = right. Give all points it visits (y grows upwards).

- \`turtle('FFLF')\` → \`[[0, 0], [1, 0], [2, 0], [2, 1]]\`
- \`turtle('RF')\` → \`[[0, 0], [0, -1]]\``, hi: `Function \`turtle\` likho. Turtle (0, 0) par, daayein dekhta hai. \`F\` = 1 step aage, \`L\` = baayein 90°, \`R\` = daayein. Saare points do (y upar badhta hai).

- \`turtle('FFLF')\` → \`[[0, 0], [1, 0], [2, 0], [2, 1]]\`
- \`turtle('RF')\` → \`[[0, 0], [0, -1]]\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function turtle(commands) {
  
}`, solution: `function turtle(commands) {
  let x = 0;
  let y = 0;
  let dx = 1;
  let dy = 0;
  const points = [[0, 0]];
  for (const c of commands) {
    if (c === 'F') {
      x += dx;
      y += dy;
      points.push([x, y]);
    } else if (c === 'L') [dx, dy] = [-dy + 0, dx];
    else [dx, dy] = [dy, -dx + 0];
  }
  return points;
}`, test: `return jsx({"f":"turtle","args":["'FFLF'","'RF'","''"]},["[[0, 0], [1, 0], [2, 0], [2, 1]]","[[0, 0], [0, -1]]","[[0, 0]]"]);` } },
    { exercise: { task: { en: `Write the function \`lSystem\`. Replace each sign by its rule (signs without a rule stay), \`n\` times.

- \`lSystem('F', { F: 'F+F' }, 2)\` → \`"F+F+F+F"\`
- \`lSystem('A', { A: 'AB', B: 'A' }, 4)\` → \`"ABAABABA"\``, hi: `Function \`lSystem\` likho. Har sign ko uske rule se badlo (bina rule wale rahein), \`n\` baar.

- \`lSystem('F', { F: 'F+F' }, 2)\` → \`"F+F+F+F"\`
- \`lSystem('A', { A: 'AB', B: 'A' }, 4)\` → \`"ABAABABA"\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 16px; background: #020617; }
}
</style>
<canvas id="cv" width="300" height="300"></canvas>`, starter: `function lSystem(text, rules, n) {
  
}`, solution: `function lSystem(text, rules, n) {
  for (let i = 0; i < n; i++)
    text = [...text].map((c) => rules[c] ?? c).join('');
  return text;
}`, test: `return jsx({"f":"lSystem","args":["'F', { F: 'F+F' }, 2","'A', { A: 'AB', B: 'A' }, 4"]},["\\"F+F+F+F\\"","\\"ABAABABA\\""]);` } },
  ],
};
