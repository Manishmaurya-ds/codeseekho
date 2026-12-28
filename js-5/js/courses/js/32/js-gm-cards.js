export default {
  id: 'js-gm-cards',
  title: { en: 'Card games: 21 and war', hi: 'Card games: 21 aur war' },
  blocks: [
    { exercise: { task: { en: `Write the function \`cardValue\`. The value of a hand for the game "21": \`['A♠', 'K♥', '5♦']\`: 2–10 their number, J Q K 10, an ace 11, or 1 if the sum would be above 21.

- \`cardValue(['A♠', 'K♥'])\` → \`21\`
- \`cardValue(['A♠', 'K♥', '5♦'])\` → \`16\``, hi: `Function \`cardValue\` likho. "21" game mein haath ki value: \`['A♠', 'K♥', '5♦']\`: 2–10 apna number, J Q K 10, ace 11, ya 21 se upar ho toh 1.

- \`cardValue(['A♠', 'K♥'])\` → \`21\`
- \`cardValue(['A♠', 'K♥', '5♦'])\` → \`16\`` }, starter: `function cardValue(hand) {
  
}`, solution: `function cardValue(hand) {
  let sum = 0;
  let aces = 0;
  for (const c of hand) {
    const r = c.slice(0, -1);
    if (r === 'A') {
      aces++;
      sum += 11;
    } else sum += 'JQK'.includes(r) ? 10 : Number(r);
  }
  while (sum > 21 && aces) {
    sum -= 10;
    aces--;
  }
  return sum;
}`, test: `return jsx({"f":"cardValue","args":["['A♠', 'K♥']","['A♠', 'K♥', '5♦']","['A♠', 'A♥', '9♦']","['10♣', '9♣', '5♣']"]},["21","16","21","24"]);` } },
    { exercise: { task: { en: `Write the function \`warRounds\`. The game "war": both turn over a card (numbers 2–14); the higher one takes both (own card first, then the other, below the own pile). Equal cards: each keeps the own card and puts it below. How many rounds until somebody has no card? At most \`max\`.

- \`warRounds([3, 9], [2, 4], 100)\` → \`2\`
- \`warRounds([5], [5], 10)\` → \`10\``, hi: `Function \`warRounds\` likho. "War" game: dono card kholein (numbers 2–14); bada dono le (pehle apna, phir doosra, apne dher ke neeche). Barabar: har ek apna card neeche. Kitne rounds jab tak kisi ke paas card na ho? Max \`max\`.

- \`warRounds([3, 9], [2, 4], 100)\` → \`2\`
- \`warRounds([5], [5], 10)\` → \`10\`` }, starter: `function warRounds(a, b, max) {
  
}`, solution: `function warRounds(a, b, max) {
  const p = [...a];
  const q = [...b];
  let n = 0;
  while (p.length && q.length && n < max) {
    n++;
    const [x, y] = [p.shift(), q.shift()];
    if (x > y) p.push(x, y);
    else if (y > x) q.push(y, x);
    else {
      p.push(x);
      q.push(y);
    }
  }
  return n;
}`, test: 'return jsx({"f":"warRounds","args":["[3, 9], [2, 4], 100","[5], [5], 10","[2, 14], [3, 4], 100"]},["2","10","4"]);' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `deck(random = Math.random)`: 52 cards (`A♠`, `2♠` … `K♠`, then `♥`, `♦`, `♣`), shuffled (Fisher–Yates from the end, `Math.floor(random() * (i + 1))`). `worth(hand)` as described above (ace 11 or 1).', hi: '**Step 1.** `deck(random = Math.random)`: 52 cards (`A♠`, `2♠` … `K♠`, phir `♥`, `♦`, `♣`), shuffle (Fisher–Yates ant se, `Math.floor(random() * (i + 1))`). `worth(hand)` upar jaisa (ace 11 ya 1).' }, html: `<style data-cs>
@layer base {
  html { background: radial-gradient(#1c6b4a, #0c3b28); min-height: 100%; } body { padding: 16px; color: #eafff4; font-family: Georgia, serif; } .hand { display: flex; min-height: 104px; } .hand span { display: grid; place-items: center; width: 72px; height: 100px; margin-right: -22px; border-radius: 9px; background: white; color: #161616; font-size: 24px; box-shadow: -3px 3px 8px #0006; } .hand .red { color: #c81e1e; } .hand .back { background: repeating-linear-gradient(45deg, #9b2226 0 6px, #ae2012 6px 12px); color: transparent; } button { padding: 12px 20px; border: 0; border-radius: 10px; background: #f5d776; font: inherit; } button:disabled { opacity: .4; } #info { font-size: 21px; }
}
</style>
<h3>Bank</h3><div id="bank" class="hand"></div><h3>You: <span id="sum"></span></h3><div id="you" class="hand"></div><button id="hit">Card</button> <button id="stand">Stop</button> <button id="again">New</button><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function deck(random = Math.random) {
  const cards = [...'♠♥♦♣'].flatMap((s) =>
    ['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'].map((r) => r + s),
  );
  for (let i = 51; i > 0; i--) {
    const k = Math.floor(random() * (i + 1));
    [cards[i], cards[k]] = [cards[k], cards[i]];
  }
  return cards;
}
function worth(hand) {
  let sum = hand.reduce((s, c) => {
    const r = c.slice(0, -1);
    return s + (r === 'A' ? 11 : 'JQK'.includes(r) ? 10 : Number(r));
  }, 0);
  for (const c of hand) if (c[0] === 'A' && sum > 21) sum -= 10;
  return sum;
}`, test: `return jsx({"do":[["x","[deck(() => 0.999).slice(0, 3), deck(() => 0)[0], new Set(deck()).size, worth(['A♠', 'A♥', '9♦']), worth(['K♠', 'Q♥', '2♦'])]"]]},["[[\\"A♠\\", \\"2♠\\", \\"3♠\\"], \\"2♠\\", 52, 21, 22]"]);` } },
    { exercise: { task: { en: '**Step 2.** The game: `start(cards = deck())`: you and the bank get two cards each (you, bank, you, bank, taken from the **end** with `pop`); the second card of the bank is hidden (`<span class="back">`). Cards are `<span class="red">5♥</span>` (`red` for ♥ ♦). `#sum` your value. `Card` takes one more, above 21: `Too much!`. `Stop`: the bank takes cards while it has less than 17; then `You win!`, `The bank wins` or `Even`. After the end `Card` and `Stop` are `disabled` and all is visible; `New` starts again.', hi: '**Step 2.** Game: `start(cards = deck())`: tum aur bank do-do cards (tum, bank, tum, bank, `pop` se **ant** se); bank ka doosra chhupa (`<span class="back">`). Cards `<span class="red">5♥</span>` (♥ ♦ par `red`). `#sum` tumhari value. `Card` ek aur, 21 se upar: `Too much!`. `Stop`: bank 17 se kam rehne tak le; phir `You win!`, `The bank wins` ya `Even`. Ant ke baad `Card`, `Stop` `disabled`, sab dikhe; `New` phir shuru.' }, html: `<style data-cs>
@layer base {
  html { background: radial-gradient(#1c6b4a, #0c3b28); min-height: 100%; } body { padding: 16px; color: #eafff4; font-family: Georgia, serif; } .hand { display: flex; min-height: 104px; } .hand span { display: grid; place-items: center; width: 72px; height: 100px; margin-right: -22px; border-radius: 9px; background: white; color: #161616; font-size: 24px; box-shadow: -3px 3px 8px #0006; } .hand .red { color: #c81e1e; } .hand .back { background: repeating-linear-gradient(45deg, #9b2226 0 6px, #ae2012 6px 12px); color: transparent; } button { padding: 12px 20px; border: 0; border-radius: 10px; background: #f5d776; font: inherit; } button:disabled { opacity: .4; } #info { font-size: 21px; }
}
</style>
<h3>Bank</h3><div id="bank" class="hand"></div><h3>You: <span id="sum"></span></h3><div id="you" class="hand"></div><button id="hit">Card</button> <button id="stand">Stop</button> <button id="again">New</button><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

function deck(random = Math.random) {
  const cards = [...'♠♥♦♣'].flatMap((s) =>
    ['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'].map((r) => r + s),
  );
  for (let i = 51; i > 0; i--) {
    const k = Math.floor(random() * (i + 1));
    [cards[i], cards[k]] = [cards[k], cards[i]];
  }
  return cards;
}
function worth(hand) {
  let sum = hand.reduce((s, c) => {
    const r = c.slice(0, -1);
    return s + (r === 'A' ? 11 : 'JQK'.includes(r) ? 10 : Number(r));
  }, 0);
  for (const c of hand) if (c[0] === 'A' && sum > 21) sum -= 10;
  return sum;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function deck(random = Math.random) {
  const cards = [...'♠♥♦♣'].flatMap((s) =>
    ['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'].map((r) => r + s),
  );
  for (let i = 51; i > 0; i--) {
    const k = Math.floor(random() * (i + 1));
    [cards[i], cards[k]] = [cards[k], cards[i]];
  }
  return cards;
}
function worth(hand) {
  let sum = hand.reduce((s, c) => {
    const r = c.slice(0, -1);
    return s + (r === 'A' ? 11 : 'JQK'.includes(r) ? 10 : Number(r));
  }, 0);
  for (const c of hand) if (c[0] === 'A' && sum > 21) sum -= 10;
  return sum;
}

let cards;
let you;
let bank;
let over;
function start(list = deck()) {
  cards = list;
  you = [cards.pop()];
  bank = [cards.pop()];
  you.push(cards.pop());
  bank.push(cards.pop());
  over = false;
  render('');
}
function render(text) {
  const card = (c, hidden) =>
    \`<span class="\${hidden ? 'back' : /[♥♦]/.test(c) ? 'red' : ''}">\${hidden ? '?' : c}</span>\`;
  $('#you').innerHTML = you.map((c) => card(c)).join('');
  $('#bank').innerHTML = bank
    .map((c, i) => card(c, i === 1 && !over))
    .join('');
  $('#sum').textContent = worth(you);
  $('#info').textContent = text;
  $('#hit').disabled = over;
  $('#stand').disabled = over;
}
$('#hit').addEventListener('click', () => {
  you.push(cards.pop());
  over = worth(you) > 21;
  render(over ? 'Too much!' : '');
});
$('#stand').addEventListener('click', () => {
  while (worth(bank) < 17) bank.push(cards.pop());
  over = true;
  const [a, b] = [worth(you), worth(bank)];
  render(b > 21 || a > b ? 'You win!' : a === b ? 'Even' : 'The bank wins');
});
$('#again').addEventListener('click', () => start());
start();`, test: `return jsx({"do":[["x","(() => { start(['2♣', '9♦', '5♥', '6♣', 'K♠', '10♠']); return [see('#sum'), see('#bank span'), document.querySelectorAll('.red').length]; })()"],["click","#stand"],["x","[see('#info'), see('#bank span'), document.querySelector('#hit').disabled]"],["x","(() => { start(['9♠', '3♥', '6♦', 'J♣', '5♠', 'Q♠']); document.querySelector('#hit').click(); const a = [see('#sum'), see('#info')]; document.querySelector('#hit').click(); return [...a, see('#sum'), see('#info')]; })()"],["click","#again"],["x","[document.querySelectorAll('.hand span').length, document.querySelectorAll('.back').length]"]]},["[\\"16\\", [\\"K♠\\", \\"?\\"], 0]","[\\"You win!\\", [\\"K♠\\", \\"5♥\\", \\"9♦\\"], true]","[\\"23\\", \\"Too much!\\", \\"23\\", \\"Too much!\\"]","[4, 1]"]);` } },
  ],
};
