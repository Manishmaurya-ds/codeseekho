export default {
  id: 'js-num-random',
  title: { en: 'Random numbers', hi: 'Random numbers' },
  blocks: [
    { en: `\`Math.random()\` gives a number from 0 up to 1 (1 itself never comes). Everything else is made from it:

\`Math.floor(Math.random() * 6) + 1\` is a die: \`* 6\` gives 0 to 5.999…, \`floor\` gives 0 to 5, \`+ 1\` gives 1 to 6.

In general, from \`min\` to \`max\` (both included): \`Math.floor(Math.random() * (max - min + 1)) + min\`.

**Not for secrets!** For passwords and codes use \`crypto.getRandomValues()\` or \`crypto.randomUUID()\`: nobody can predict them.`, hi: `\`Math.random()\` 0 se 1 tak number deta hai (1 khud kabhi nahi aata). Baaki sab isse banta hai:

\`Math.floor(Math.random() * 6) + 1\` dice hai: \`* 6\` 0 se 5.999…, \`floor\` 0 se 5, \`+ 1\` 1 se 6.

Aam taur par \`min\` se \`max\` (dono shaamil): \`Math.floor(Math.random() * (max - min + 1)) + min\`.

**Secrets ke liye nahi!** Passwords aur codes ke liye \`crypto.getRandomValues()\` ya \`crypto.randomUUID()\`: koi andaaza nahi laga sakta.` },
    { title: { en: 'Dice, colours and shuffled cards', hi: 'Dice, colours aur phente hue cards' }, code: `const dice = () => Math.floor(Math.random() * 6) + 1;
console.log(dice(), dice(), dice());

const pick = (list) => list[Math.floor(Math.random() * list.length)];
console.log(pick(['red', 'green', 'blue']));

function shuffle(list) {
  const cards = [...list];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
console.log(shuffle([1, 2, 3, 4, 5]));` },
    { how: { en: 'Shuffling goes from the end to the beginning and swaps each card with a random one before it (or itself). The often seen `list.sort(() => Math.random() - 0.5)` does not mix fairly.', hi: 'Phentna ant se shuru tak jaata hai aur har card ko usse pehle ke kisi random card (ya khud) se badalta hai. Aksar dikhne wala `list.sort(() => Math.random() - 0.5)` fair nahi hai.' } },
    { exercise: { task: { en: 'Write `randomInt(min, max)`: a random whole number, both ends included.', hi: '`randomInt(min, max)` likho: random poora number, dono sire shaamil.' }, starter: '', solution: `function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}`, test: 'return jsx({"do":[["x","(() => { const s = new Set(); for (let i = 0; i < 2000; i++) s.add(randomInt(1, 6)); return [...s].sort(); })()","In 2000 throws exactly the numbers 1 to 6 should appear","2000 baar mein theek 1 se 6 aane chahiye"],["x","(() => { const s = new Set(); for (let i = 0; i < 500; i++) s.add(randomInt(-1, 1)); return [...s].map((x) => x + 0).sort((a, b) => a - b); })()"]]},["[1, 2, 3, 4, 5, 6]","[-1, 0, 1]"]);' } },
    { exercise: { task: { en: 'Write `pickOne(list)`: a random element of the list.', hi: '`pickOne(list)` likho: list ka random element.' }, starter: '', solution: `function pickOne(list) {
  return list[Math.floor(Math.random() * list.length)];
}`, test: `return jsx({"do":[["x","(() => { const s = new Set(); for (let i = 0; i < 500; i++) s.add(pickOne(['a', 'b', 'c'])); return [...s].sort(); })()","Every element has to come at some time, and nothing else","Har element kabhi na kabhi aana chahiye, aur kuch nahi"],["x","pickOne([7])"]]},["[\\"a\\", \\"b\\", \\"c\\"]","7"]);` } },
    { exercise: { task: { en: 'Write `shuffled(list)`: a mixed copy. The old list stays as it is.', hi: '`shuffled(list)` likho: phenti hui copy. Purani list waisi rahe.' }, starter: '', solution: `function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}`, test: 'return jsx({"do":[["x","shuffled([3, 1, 2]).sort()"],["x","(() => { const a = [1, 2, 3, 4, 5, 6, 7, 8]; shuffled(a); return a; })()","The original list must not change","Original list badalni nahi chahiye"],["x","(() => { const a = Array.from({ length: 50 }, (_, i) => i); let same = 0; for (let i = 0; i < 5; i++) if (String(shuffled(a)) === String(a)) same++; return same; })()","The order should really change","Order sach mein badalna chahiye"]]},["[1, 2, 3]","[1, 2, 3, 4, 5, 6, 7, 8]","0"]);' } },
    { exercise: { task: { en: `Write \`randomColor()\`: a text like \`'#3fa09c'\` with 6 random hex digits.`, hi: `\`randomColor()\` likho: 6 random hex digits wala text jaise \`'#3fa09c'\`.` }, starter: '', solution: `function randomColor() {
  const n = Math.floor(Math.random() * 0x1000000);
  return \`#\${n.toString(16).padStart(6, '0')}\`;
}`, test: `return jsx({"do":[["x","(() => { for (let i = 0; i < 3000; i++) if (!/^#[0-9a-f]{6}$/i.test(randomColor())) return 'wrong'; return 'fine'; })()","Each colour needs # and exactly 6 hex digits (padStart!)","Har colour mein # aur theek 6 hex digits (padStart!)"],["x","(() => { const s = new Set(); for (let i = 0; i < 20; i++) s.add(randomColor()); return s.size > 15; })()"]]},["\\"fine\\"","true"]);` } },
    { exercise: { task: { en: 'Write `makeCode(length)`: a code from capital letters and digits, but without `0`, `O`, `1` and `I`, because people mix them up.', hi: '`makeCode(length)` likho: bade akshar aur digits ka code, par bina `0`, `O`, `1`, `I`, kyunki log unhe mila dete hain.' }, starter: '', solution: `function makeCode(length) {
  const signs = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < length; i++) {
    code += signs[Math.floor(Math.random() * signs.length)];
  }
  return code;
}`, test: 'return jsx({"do":[["x","makeCode(6).length"],["x","/^[A-HJ-NP-Z2-9]{400}$/.test(makeCode(400))","Only A-Z and 2-9 are allowed, without O and I","Sirf A-Z aur 2-9, bina O aur I"]]},["6","true"]);' } },
    { exercise: { task: { en: `Write \`weighted(object)\`: \`{ rare: 1, common: 9 }\` gives \`'rare'\` in about 10 % of all cases, \`'common'\` in 90 %.`, hi: `\`weighted(object)\` likho: \`{ rare: 1, common: 9 }\` lagbhag 10 % baar \`'rare'\`, 90 % \`'common'\`.` }, starter: '', solution: `function weighted(object) {
  const all = Object.entries(object);
  const sum = all.reduce((s, [, w]) => s + w, 0);
  let r = Math.random() * sum;
  for (const [name, w] of all) {
    r -= w;
    if (r < 0) return name;
  }
}`, test: `return jsx({"do":[["x","(() => { let rare = 0; for (let i = 0; i < 4000; i++) if (weighted({ rare: 1, common: 9 }) === 'rare') rare++; return rare > 250 && rare < 600; })()","About 400 of 4000 should be rare","4000 mein lagbhag 400 rare hon"],["x","weighted({ only: 5 })"]]},["true","\\"only\\""]);` } },
    { quiz: [{ q: { en: 'What does `Math.floor(Math.random() * 3)` give?', hi: '`Math.floor(Math.random() * 3)` kya deta hai?' }, options: [{ en: '1, 2 or 3', hi: '1, 2 ya 3' }, { en: '0, 1 or 2', hi: '0, 1 ya 2' }, { en: '0, 1, 2 or 3', hi: '0, 1, 2 ya 3' }], answer: 1, why: { en: '3 itself never comes, because `Math.random()` is always smaller than 1.', hi: '3 khud kabhi nahi, kyunki `Math.random()` hamesha 1 se chhota.' } }, { q: { en: 'What do you take for a password-reset code?', hi: 'Password-reset code ke liye kya loge?' }, options: ['`Math.random()`', '`crypto.getRandomValues()`', '`Date.now()`'], answer: 1, why: { en: '`Math.random` can be predicted by somebody who knows a few values.', hi: '`Math.random` ko kuch values jaanne wala predict kar sakta hai.' } }] },
  ],
};
