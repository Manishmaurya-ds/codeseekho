export default {
  id: 'js-gm-how',
  title: { en: 'How games are made', hi: 'Games kaise bante hain' },
  blocks: [
    { en: `Every game consists of three parts, whether it is noughts and crosses or a race in 3-D:

1. **The state**: everything one must know to continue the game later (board, positions, whose turn, points).
2. **The rules**: functions \`state → new state\`. They know nothing about the page, so they can be tested.
3. **The picture**: draws the state. It decides nothing.

Turn games wait for a click; action games run in a **game loop** (\`requestAnimationFrame\`): read the keys → move by \`speed × time\` → collisions → draw. Always calculate with the time that passed (\`dt\`), otherwise the game runs twice as fast on a 120 Hz screen.`, hi: `Har game ke teen hisse, chahe tic-tac-toe ho ya 3-D race:

1. **State**: sab kuch jo game baad mein chalane ko chahiye (board, positions, kiski baari, points).
2. **Rules**: functions \`state → naya state\`. Page ka kuch nahi jaante, isliye test ho sakte hain.
3. **Tasveer**: state draw karti hai. Kuch decide nahi karti.

Baari wale games click ka intezaar karte hain; action games **game loop** mein (\`requestAnimationFrame\`): keys padho → \`speed × time\` se chalo → takkar → draw. Hamesha beete time (\`dt\`) se calculate karo, warna 120 Hz screen par game double tez chalega.` },
    { title: { en: 'The loop, step by step', hi: 'Loop, step by step' }, code: `let state = { x: 0, speed: 60 }; // px per second
const step = (s, dt) => ({ ...s, x: s.x + s.speed * dt });

// 60 pictures per second and 120 pictures per second: the same place after one second
for (const rate of [60, 120]) {
  let s = state;
  for (let i = 0; i < rate; i++) s = step(s, 1 / rate);
  console.log(rate, 'Hz:', Math.round(s.x), 'px');
}` },
    { exercise: { task: { en: `Write the function \`overlap\`. Two boxes \`{ x, y, w, h }\`: do they overlap? Touching at the edge does not count. This one function is in almost every game.

- \`overlap({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 })\` → \`true\`
- \`overlap({ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 5, h: 5 })\` → \`false\``, hi: `Function \`overlap\` likho. Do boxes \`{ x, y, w, h }\`: overlap? Kinara chhoona nahi ginta. Ye ek function lagbhag har game mein hai.

- \`overlap({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 })\` → \`true\`
- \`overlap({ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 5, h: 5 })\` → \`false\`` }, starter: `function overlap(a, b) {
  
}`, solution: `function overlap(a, b) {
  return (
    a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
  );
}`, test: 'return jsx({"f":"overlap","args":["{ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }","{ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 5, h: 5 }","{ x: 0, y: 0, w: 10, h: 10 }, { x: 2, y: 20, w: 3, h: 3 }"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`circleHit\`. Does a circle \`{ x, y, r }\` touch a box? Find the point of the box that is nearest to the middle of the circle; it counts if its distance is smaller than \`r\`.

- \`circleHit({ x: 5, y: -3, r: 4 }, { x: 0, y: 0, w: 10, h: 10 })\` → \`true\`
- \`circleHit({ x: -3, y: -3, r: 4 }, { x: 0, y: 0, w: 10, h: 10 })\` → \`false\``, hi: `Function \`circleHit\` likho. Circle \`{ x, y, r }\` box ko chhoota hai? Box ka wo point jo circle ke beech ke sabse paas; doori \`r\` se kam ho toh haan.

- \`circleHit({ x: 5, y: -3, r: 4 }, { x: 0, y: 0, w: 10, h: 10 })\` → \`true\`
- \`circleHit({ x: -3, y: -3, r: 4 }, { x: 0, y: 0, w: 10, h: 10 })\` → \`false\`` }, starter: `function circleHit(c, b) {
  
}`, solution: `function circleHit(c, b) {
  const x = Math.max(b.x, Math.min(c.x, b.x + b.w));
  const y = Math.max(b.y, Math.min(c.y, b.y + b.h));
  return Math.hypot(c.x - x, c.y - y) < c.r;
}`, test: 'return jsx({"f":"circleHit","args":["{ x: 5, y: -3, r: 4 }, { x: 0, y: 0, w: 10, h: 10 }","{ x: -3, y: -3, r: 4 }, { x: 0, y: 0, w: 10, h: 10 }","{ x: 5, y: 5, r: 1 }, { x: 0, y: 0, w: 10, h: 10 }"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`diceRoll\`. Computer dice that can be repeated (for tests and replays): \`s = (s × 48271) % 2147483647\`, the number is \`1 + s % 6\`. Give \`n\` rolls for a start value.

- \`diceRoll(1, 6)\` → \`[2, 1, 1, 2, 2, 6]\`
- \`diceRoll(2026, 4)\` → \`[5, 3, 1, 5]\``, hi: `Function \`diceRoll\` likho. Dohrane layak computer dice (tests aur replays ke liye): \`s = (s × 48271) % 2147483647\`, number \`1 + s % 6\`. Start value ke \`n\` rolls do.

- \`diceRoll(1, 6)\` → \`[2, 1, 1, 2, 2, 6]\`
- \`diceRoll(2026, 4)\` → \`[5, 3, 1, 5]\`` }, starter: `function diceRoll(seed, n) {
  
}`, solution: `function diceRoll(seed, n) {
  let s = seed;
  return Array.from({ length: n }, () => {
    s = (s * 48271) % 2147483647;
    return 1 + (s % 6);
  });
}`, test: 'return jsx({"f":"diceRoll","args":["1, 6","2026, 4","5, 0"]},["[2, 1, 1, 2, 2, 6]","[5, 3, 1, 5]","[]"]);' } },
  ],
};
