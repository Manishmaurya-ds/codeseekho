export default {
  id: 'js-cv-loop',
  title: { en: 'The game loop', hi: 'Game loop' },
  blocks: [
    { en: `Every game, every simulation has the same heart:

\`\`\`
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);   // seconds since the last picture
  last = now;
  update(dt);      // calculate
  draw();          // erase and draw again
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
\`\`\`

- Speed in **pixels per second**: \`x += speed * dt\`
- Gravity: \`vy += g * dt; y += vy * dt\`
- Limit \`dt\`: after a pause in another tab it would be gigantic
- Keep \`update\` free of drawing: then you can test it with plain numbers, as in the exercises below.`, hi: `Har game, har simulation ka dil same hai:

\`\`\`
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);   // pichhli tasveer se seconds
  last = now;
  update(dt);      // calculate
  draw();          // mitao aur phir banao
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
\`\`\`

- Speed **pixels per second** mein: \`x += speed * dt\`
- Gravity: \`vy += g * dt; y += vy * dt\`
- \`dt\` limit karo: doosre tab ke pause ke baad bahut bada hota
- \`update\` mein drawing mat rakho: tab simple numbers se test hota hai, jaise neeche.` },
    { title: { en: 'Bouncing balls', hi: 'Uchhalti balls' }, code: `const canvas = document.querySelector('#cv');
const c = canvas.getContext('2d');
const balls = Array.from({ length: 12 }, (_, i) => ({
  x: 20 + i * 22, y: 20 + (i % 4) * 12, vx: 60 - i * 9, vy: 0, r: 6 + (i % 3) * 3, color: \`hsl(\${i * 30} 90% 60%)\`,
}));
function update(dt) {
  for (const b of balls) {
    b.vy += 500 * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.y > canvas.height - b.r) { b.y = canvas.height - b.r; b.vy *= -0.85; }
    if (b.x < b.r || b.x > canvas.width - b.r) { b.vx *= -1; b.x = Math.min(canvas.width - b.r, Math.max(b.r, b.x)); }
  }
}
function draw() {
  c.clearRect(0, 0, canvas.width, canvas.height);
  for (const b of balls) { c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fillStyle = b.color; c.fill(); }
}
let last = performance.now();
const end = last + 8000;
requestAnimationFrame(function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  update(dt);
  draw();
  if (now < end) requestAnimationFrame(frame);
});`, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #0b1220; }
}
</style>
<canvas id="cv" width="300" height="180"></canvas>` },
    { exercise: { task: { en: `Write the function \`moveBall\`. One step: new object with \`x + vx·dt\`, \`y + vy·dt\`, the rest unchanged.

- \`moveBall({ x: 0, y: 10, vx: 100, vy: -20 }, 0.5)\` → \`{ x: 50, y: 0, vx: 100, vy: -20 }\`
- \`moveBall({ x: 5, y: 5, vx: 0, vy: 0, r: 3 }, 1)\` → \`{ x: 5, y: 5, vx: 0, vy: 0, r: 3 }\``, hi: `Function \`moveBall\` likho. Ek step: naya object \`x + vx·dt\`, \`y + vy·dt\`, baaki same.

- \`moveBall({ x: 0, y: 10, vx: 100, vy: -20 }, 0.5)\` → \`{ x: 50, y: 0, vx: 100, vy: -20 }\`
- \`moveBall({ x: 5, y: 5, vx: 0, vy: 0, r: 3 }, 1)\` → \`{ x: 5, y: 5, vx: 0, vy: 0, r: 3 }\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #0b1220; }
}
</style>
<canvas id="cv" width="300" height="180"></canvas>`, starter: `function moveBall(ball, dt) {
  
}`, solution: `function moveBall(ball, dt) {
  return { ...ball, x: ball.x + ball.vx * dt, y: ball.y + ball.vy * dt };
}`, test: 'return jsx({"f":"moveBall","args":["{ x: 0, y: 10, vx: 100, vy: -20 }, 0.5","{ x: 5, y: 5, vx: 0, vy: 0, r: 3 }, 1"]},[["{ x: 50, y: 0, vx: 100, vy: -20 }","{ vx: 100, vy: -20, x: 50, y: 0 }"],["{ x: 5, y: 5, vx: 0, vy: 0, r: 3 }","{ r: 3, vx: 0, vy: 0, x: 5, y: 5 }"]]);' } },
    { exercise: { task: { en: `Write the function \`bounce1d\`. One dimension: position \`x\`, speed \`v\`, walls at 0 and \`max\`. Move by \`v\`; whoever is outside is put at the wall and turns round. Give \`[x, v]\`.

- \`bounce1d(5, 3, 10)\` → \`[8, 3]\`
- \`bounce1d(9, 3, 10)\` → \`[10, -3]\``, hi: `Function \`bounce1d\` likho. Ek dimension: position \`x\`, speed \`v\`, deewar 0 aur \`max\`. \`v\` chalo; bahar ho toh deewar par aur ulta. \`[x, v]\` do.

- \`bounce1d(5, 3, 10)\` → \`[8, 3]\`
- \`bounce1d(9, 3, 10)\` → \`[10, -3]\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #0b1220; }
}
</style>
<canvas id="cv" width="300" height="180"></canvas>`, starter: `function bounce1d(x, v, max) {
  
}`, solution: `function bounce1d(x, v, max) {
  x += v;
  if (x > max) return [max, -v];
  if (x < 0) return [0, -v];
  return [x, v];
}`, test: 'return jsx({"f":"bounce1d","args":["5, 3, 10","9, 3, 10","1, -4, 10"]},["[8, 3]","[10, -3]","[0, 4]"]);' } },
    { exercise: { task: { en: `Write the function \`circlesHit\`. Do two circles \`{ x, y, r }\` touch?

- \`circlesHit({ x: 0, y: 0, r: 5 }, { x: 8, y: 0, r: 3 })\` → \`true\`
- \`circlesHit({ x: 0, y: 0, r: 5 }, { x: 9, y: 0, r: 3 })\` → \`false\``, hi: `Function \`circlesHit\` likho. Kya do circles \`{ x, y, r }\` chhoote hain?

- \`circlesHit({ x: 0, y: 0, r: 5 }, { x: 8, y: 0, r: 3 })\` → \`true\`
- \`circlesHit({ x: 0, y: 0, r: 5 }, { x: 9, y: 0, r: 3 })\` → \`false\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #0b1220; }
}
</style>
<canvas id="cv" width="300" height="180"></canvas>`, starter: `function circlesHit(a, b) {
  
}`, solution: `function circlesHit(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y) <= a.r + b.r;
}`, test: 'return jsx({"f":"circlesHit","args":["{ x: 0, y: 0, r: 5 }, { x: 8, y: 0, r: 3 }","{ x: 0, y: 0, r: 5 }, { x: 9, y: 0, r: 3 }","{ x: 1, y: 1, r: 1 }, { x: 2, y: 2, r: 1 }"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`boxesHit\`. Do two boxes \`{ x, y, w, h }\` overlap? Touching edges don't count.

- \`boxesHit({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 })\` → \`true\`
- \`boxesHit({ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 5, h: 5 })\` → \`false\``, hi: `Function \`boxesHit\` likho. Kya do boxes \`{ x, y, w, h }\` overlap karte hain? Sirf kinare chhoona nahi ginta.

- \`boxesHit({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 })\` → \`true\`
- \`boxesHit({ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 5, h: 5 })\` → \`false\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #0b1220; }
}
</style>
<canvas id="cv" width="300" height="180"></canvas>`, starter: `function boxesHit(a, b) {
  
}`, solution: `function boxesHit(a, b) {
  return (
    a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
  );
}`, test: 'return jsx({"f":"boxesHit","args":["{ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }","{ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 5, h: 5 }","{ x: 0, y: 0, w: 4, h: 4 }, { x: 1, y: 1, w: 1, h: 1 }"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`circleBox\`. Does a circle hit a box? Take the point of the box that is closest to the centre.

- \`circleBox({ x: 0, y: 0, r: 5 }, { x: 3, y: 3, w: 10, h: 10 })\` → \`true\`
- \`circleBox({ x: 0, y: 0, r: 5 }, { x: 4, y: 4, w: 10, h: 10 })\` → \`false\``, hi: `Function \`circleBox\` likho. Circle box se takraya? Box ka center se sabse paas wala point lo.

- \`circleBox({ x: 0, y: 0, r: 5 }, { x: 3, y: 3, w: 10, h: 10 })\` → \`true\`
- \`circleBox({ x: 0, y: 0, r: 5 }, { x: 4, y: 4, w: 10, h: 10 })\` → \`false\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #0b1220; }
}
</style>
<canvas id="cv" width="300" height="180"></canvas>`, starter: `function circleBox(c, b) {
  
}`, solution: `function circleBox(c, b) {
  const x = Math.min(b.x + b.w, Math.max(b.x, c.x));
  const y = Math.min(b.y + b.h, Math.max(b.y, c.y));
  return Math.hypot(c.x - x, c.y - y) <= c.r;
}`, test: 'return jsx({"f":"circleBox","args":["{ x: 0, y: 0, r: 5 }, { x: 3, y: 3, w: 10, h: 10 }","{ x: 0, y: 0, r: 5 }, { x: 4, y: 4, w: 10, h: 10 }","{ x: 5, y: 5, r: 1 }, { x: 0, y: 0, w: 10, h: 10 }"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`moveTowards\`. Move from point \`[x, y]\` towards \`[tx, ty]\` by at most \`step\`, without overshooting. Two digits.

- \`moveTowards([0, 0], [10, 0], 4)\` → \`[4, 0]\`
- \`moveTowards([0, 0], [3, 4], 10)\` → \`[3, 4]\``, hi: `Function \`moveTowards\` likho. Point \`[x, y]\` se \`[tx, ty]\` ki taraf zyada se zyada \`step\`, aage mat nikalna. Do digits.

- \`moveTowards([0, 0], [10, 0], 4)\` → \`[4, 0]\`
- \`moveTowards([0, 0], [3, 4], 10)\` → \`[3, 4]\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #0b1220; }
}
</style>
<canvas id="cv" width="300" height="180"></canvas>`, starter: `function moveTowards([x, y], [tx, ty], step) {
  
}`, solution: `function moveTowards([x, y], [tx, ty], step) {
  const d = Math.hypot(tx - x, ty - y);
  if (d <= step) return [tx, ty];
  const r = (n) => Math.round(n * 100) / 100;
  return [r(x + ((tx - x) / d) * step), r(y + ((ty - y) / d) * step)];
}`, test: 'return jsx({"f":"moveTowards","args":["[0, 0], [10, 0], 4","[0, 0], [3, 4], 10","[0, 0], [3, 4], 2.5"]},["[4, 0]","[3, 4]","[1.5, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`jumpHeights\`. A jump: start speed \`v\`, gravity \`g\`, one step per frame (\`height += v; v -= g\`). Give all heights until the ground (0, not below) is reached again.

- \`jumpHeights(10, 4)\` → \`[10, 16, 18, 16, 10, 0]\`
- \`jumpHeights(3, 1)\` → \`[3, 5, 6, 6, 5, 3, 0]\``, hi: `Function \`jumpHeights\` likho. Jump: shuru speed \`v\`, gravity \`g\`, har frame ek step (\`height += v; v -= g\`). Saari oonchaiyan jab tak zameen (0, neeche nahi) phir aaye.

- \`jumpHeights(10, 4)\` → \`[10, 16, 18, 16, 10, 0]\`
- \`jumpHeights(3, 1)\` → \`[3, 5, 6, 6, 5, 3, 0]\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #0b1220; }
}
</style>
<canvas id="cv" width="300" height="180"></canvas>`, starter: `function jumpHeights(v, g) {
  
}`, solution: `function jumpHeights(v, g) {
  const out = [];
  let h = 0;
  do {
    h = Math.max(0, h + v);
    v -= g;
    out.push(h);
  } while (h > 0);
  return out;
}`, test: 'return jsx({"f":"jumpHeights","args":["10, 4","3, 1"]},["[10, 16, 18, 16, 10, 0]","[3, 5, 6, 6, 5, 3, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`spriteFrame\`. An animation has \`n\` pictures, each shown for \`ms\` milliseconds, in a ring. Which picture (0 …) is shown at time \`t\`?

- \`spriteFrame(0, 4, 100)\` → \`0\`
- \`spriteFrame(250, 4, 100)\` → \`2\``, hi: `Function \`spriteFrame\` likho. Animation mein \`n\` tasveerein, har ek \`ms\` milliseconds, ring mein. Time \`t\` par kaunsi (0 …)?

- \`spriteFrame(0, 4, 100)\` → \`0\`
- \`spriteFrame(250, 4, 100)\` → \`2\`` }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #0b1220; }
}
</style>
<canvas id="cv" width="300" height="180"></canvas>`, starter: `function spriteFrame(t, n, ms) {
  
}`, solution: `function spriteFrame(t, n, ms) {
  return Math.floor(t / ms) % n;
}`, test: 'return jsx({"f":"spriteFrame","args":["0, 4, 100","250, 4, 100","450, 4, 100"]},["0","2","0"]);' } },
    { quiz: [{ q: { en: 'Why `dt` instead of "5 px per picture"?', hi: '"Har tasveer 5 px" ki jagah `dt` kyun?' }, options: [{ en: 'Phones draw 60, 90 or 120 pictures per second; with `dt` the speed is the same everywhere', hi: 'Phones 60, 90 ya 120 tasveerein banate hain; `dt` se speed har jagah same' }, { en: 'It is prettier', hi: 'Sundar hai' }, { en: 'requestAnimationFrame demands it', hi: 'requestAnimationFrame maangta hai' }], answer: 0, why: { en: 'And if one picture takes longer, the movement stays right.', hi: 'Aur ek tasveer der kare toh bhi movement sahi.' } }] },
  ],
};
