export default {
  id: 'js-br-time',
  title: { en: 'Smooth work: requestAnimationFrame, performance', hi: 'Smooth kaam: requestAnimationFrame, performance' },
  blocks: [
    { en: `- \`requestAnimationFrame(fn)\`: calls the function right before the next picture is drawn (60 or 120 times per second) and gives it the time. For everything that moves. It sleeps in a hidden tab.
- Always calculate with the **time that has passed**, not with "a little per picture". Otherwise your game runs twice as fast on a 120 Hz phone.
- \`performance.now()\`: an exact clock for measuring; \`performance.mark('a')\`, \`performance.measure('x', 'a')\`
- \`requestIdleCallback(fn)\`: when the browser has nothing else to do
- \`queueMicrotask(fn)\`: right after the current code
- \`structuredClone(x)\`: a real, deep copy
- \`crypto.randomUUID()\`, \`crypto.getRandomValues(array)\`: real randomness for ids and passwords; \`await crypto.subtle.digest('SHA-256', data)\`: a fingerprint`, hi: `- \`requestAnimationFrame(fn)\`: agli tasveer banne se theek pehle function bulata hai (60 ya 120 baar per second) aur time deta hai. Har chalne wali cheez ke liye. Chhupe tab mein sota hai.
- Hamesha **beete time** se calculate karo, "har tasveer par thoda" se nahi. Warna 120 Hz phone par game double tez.
- \`performance.now()\`: naapne ki exact ghadi; \`performance.mark('a')\`, \`performance.measure('x', 'a')\`
- \`requestIdleCallback(fn)\`: jab browser khaali ho
- \`queueMicrotask(fn)\`: abhi ke code ke turant baad
- \`structuredClone(x)\`: asli gehri copy
- \`crypto.randomUUID()\`, \`crypto.getRandomValues(array)\`: ids aur passwords ke liye asli randomness; \`await crypto.subtle.digest('SHA-256', data)\`: fingerprint` },
    { title: { en: 'Move with time', hi: 'Time ke saath chalao' }, code: `const dot = document.querySelector('#dot');
const start = performance.now();
function frame(now) {
  const t = Math.min(1, (now - start) / 1500);        // 0 … 1 in 1.5 seconds
  const soft = 1 - (1 - t) ** 3;                       // fast, then slower
  dot.style.transform = \`translateX(\${soft * 260}px)\`;
  if (t < 1) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`, html: `<style data-cs>
@layer base {
  #track { position: relative; height: 40px; width: 300px; border-radius: 20px; background: #e2e8f0; } #dot { position: absolute; width: 40px; height: 40px; border-radius: 50%; background: #ea580c; }
}
</style>
<div id="track"><i id="dot"></i></div><p id="info"></p>` },
    { exercise: { task: { en: 'Write `countTo(element, end, ms)`: the number in the element runs from 0 to `end` in `ms` milliseconds and stops exactly there.', hi: '`countTo(element, end, ms)` likho: element ka number 0 se `end` tak `ms` mein, theek wahin ruke.' }, html: `<style data-cs>
@layer base {
  #track { position: relative; height: 40px; width: 300px; border-radius: 20px; background: #e2e8f0; } #dot { position: absolute; width: 40px; height: 40px; border-radius: 50%; background: #ea580c; }
}
</style>
<div id="track"><i id="dot"></i></div><p id="info"></p>`, starter: '', solution: `function countTo(element, end, ms) {
  const start = performance.now();
  function frame(now) {
    const t = Math.min(1, Math.max(0, (now - start) / ms));
    element.textContent = Math.round(end * t);
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}`, test: `return jsx({"do":[["x","(() => { countTo(document.querySelector('#info'), 500, 100); return true; })()"],["wait","600"],["see","#info"]]},["true","\\"500\\""]);` } },
    { exercise: { task: { en: `Write the function \`easeInOut\`. A soft curve for t from 0 to 1: first half \`2t²\`, second half \`1 - 2(1-t)²\`.

- \`easeInOut(0)\` → \`0\`
- \`easeInOut(0.25)\` → \`0.125\``, hi: `Function \`easeInOut\` likho. t 0 se 1 ki naram curve: pehla aadha \`2t²\`, doosra \`1 - 2(1-t)²\`.

- \`easeInOut(0)\` → \`0\`
- \`easeInOut(0.25)\` → \`0.125\`` }, html: `<style data-cs>
@layer base {
  #track { position: relative; height: 40px; width: 300px; border-radius: 20px; background: #e2e8f0; } #dot { position: absolute; width: 40px; height: 40px; border-radius: 50%; background: #ea580c; }
}
</style>
<div id="track"><i id="dot"></i></div><p id="info"></p>`, starter: `function easeInOut(t) {
  
}`, solution: `function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2;
}`, test: 'return jsx({"f":"easeInOut","args":["0","0.25","0.5","0.75","1"]},["0","0.125","0.5","0.875","1"]);' } },
    { exercise: { task: { en: `Write the function \`lerp\`. The value between a and b at t (0 → a, 1 → b).

- \`lerp(10, 20, 0.5)\` → \`15\`
- \`lerp(0, 100, 0.25)\` → \`25\``, hi: `Function \`lerp\` likho. t par a aur b ke beech ki value (0 → a, 1 → b).

- \`lerp(10, 20, 0.5)\` → \`15\`
- \`lerp(0, 100, 0.25)\` → \`25\`` }, html: `<style data-cs>
@layer base {
  #track { position: relative; height: 40px; width: 300px; border-radius: 20px; background: #e2e8f0; } #dot { position: absolute; width: 40px; height: 40px; border-radius: 50%; background: #ea580c; }
}
</style>
<div id="track"><i id="dot"></i></div><p id="info"></p>`, starter: `function lerp(a, b, t) {
  
}`, solution: `function lerp(a, b, t) {
  return a + (b - a) * t;
}`, test: 'return jsx({"f":"lerp","args":["10, 20, 0.5","0, 100, 0.25","5, 5, 0.9"]},["15","25","5"]);' } },
    { exercise: { task: { en: 'Write `sha256(text)`: the fingerprint as 64 hexadecimal signs (a promise). `new TextEncoder().encode(text)` makes bytes.', hi: '`sha256(text)` likho: fingerprint 64 hexadecimal signs mein (promise). `new TextEncoder().encode(text)` bytes banata hai.' }, html: `<style data-cs>
@layer base {
  #track { position: relative; height: 40px; width: 300px; border-radius: 20px; background: #e2e8f0; } #dot { position: absolute; width: 40px; height: 40px; border-radius: 50%; background: #ea580c; }
}
</style>
<div id="track"><i id="dot"></i></div><p id="info"></p>`, starter: '', solution: `async function sha256(text) {
  const bytes = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(bytes)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}`, test: `return jsx({"do":[["x","sha256('hello')"],["x","sha256('')"]]},["\\"2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824\\"","\\"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855\\""]);` } },
    { exercise: { task: { en: 'Write `makePassword(length)`: random signs from `a-z A-Z 0-9` with `crypto.getRandomValues`.', hi: '`makePassword(length)` likho: `a-z A-Z 0-9` se random signs, `crypto.getRandomValues` se.' }, html: `<style data-cs>
@layer base {
  #track { position: relative; height: 40px; width: 300px; border-radius: 20px; background: #e2e8f0; } #dot { position: absolute; width: 40px; height: 40px; border-radius: 50%; background: #ea580c; }
}
</style>
<div id="track"><i id="dot"></i></div><p id="info"></p>`, starter: '', solution: `function makePassword(length) {
  const signs =
    'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return [...crypto.getRandomValues(new Uint32Array(length))]
    .map((n) => signs[n % signs.length])
    .join('');
}`, test: 'return jsx({"do":[["x","/^[a-zA-Z0-9]{16}$/.test(makePassword(16))"],["x","new Set(Array.from({ length: 50 }, () => makePassword(10))).size"]],"src":[["!/Math\\\\.random/","Math.random can be guessed","Math.random ka andaza lag sakta hai"]]},["true","50"]);' } },
    { quiz: [{ q: { en: 'Your animation adds 5 px per picture. What is wrong?', hi: 'Animation har tasveer par 5 px jodta hai. Kya galat?' }, options: [{ en: 'On a screen with 120 Hz it is twice as fast', hi: '120 Hz screen par double tez' }, { en: '5 is too much', hi: '5 zyada hai' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 0, why: { en: 'Multiply the speed (px per second) with the time that has passed.', hi: 'Speed (px per second) ko beete time se guna karo.' } }] },
  ],
};
