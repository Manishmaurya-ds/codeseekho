export default {
  id: 'js-hunt-loop2',
  title: { en: 'Bug hunt: loops that stop too early or too late (2)', hi: 'Bug hunt: Loops jo galat ruk jaate hain (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`maxInWindows\`: The biggest number in each window of size \`k\`, in O(n) (keep a queue of candidates).

\`maxInWindows([1, 3, -1, -3, 5, 3, 6, 7], 3)\` gives \`[3, 3, -1, 5, 5, 7]\`. It should give \`[3, 3, 5, 5, 6, 7]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`maxInWindows\`: Har size \`k\` window ka sabse bada number, O(n) mein (candidates ki queue).

\`maxInWindows([1, 3, -1, -3, 5, 3, 6, 7], 3)\` \`[3, 3, -1, 5, 5, 7]\` deta hai. Hona chahiye \`[3, 3, 5, 5, 6, 7]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function maxInWindows(list, k) {
  const q = [];
  const out = [];
  for (let i = 0; i < list.length; i++) {
    if (q.length && list[q.at(-1)] <= list[i]) q.pop();
    q.push(i);
    if (q[0] <= i - k) q.shift();
    if (i >= k - 1) out.push(list[q[0]]);
  }
  return out;
}`, solution: `function maxInWindows(list, k) {
  const q = [];
  const out = [];
  for (let i = 0; i < list.length; i++) {
    while (q.length && list[q.at(-1)] <= list[i]) q.pop();
    q.push(i);
    if (q[0] <= i - k) q.shift();
    if (i >= k - 1) out.push(list[q[0]]);
  }
  return out;
}`, test: 'return jsx({"f":"maxInWindows","args":["[1, 3, -1, -3, 5, 3, 6, 7], 3","[4, 2], 1","[9, 8, 7], 2"]},["[3, 3, 5, 5, 6, 7]","[4, 2]","[9, 8]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`bowling\`: Points of a bowling game (rolls without marks): strike 10 + the next two, spare 10 + the next one, ten frames.

\`bowling(Array(12).fill(10))\` gives \`150\`. It should give \`300\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bowling\`: Bowling ke points (rolls): strike 10 + agle do, spare 10 + agla ek, das frames.

\`bowling(Array(12).fill(10))\` \`150\` deta hai. Hona chahiye \`300\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bowling(r) {
  let s = 0;
  let i = 0;
  for (let f = 0; f < 10; f += 2) {
    if (r[i] === 10) {
      s += 10 + r[i + 1] + r[i + 2];
      i++;
    } else {
      const two = r[i] + r[i + 1];
      s += two === 10 ? 10 + r[i + 2] : two;
      i += 2;
    }
  }
  return s;
}`, solution: `function bowling(r) {
  let s = 0;
  let i = 0;
  for (let f = 0; f < 10; f++) {
    if (r[i] === 10) {
      s += 10 + r[i + 1] + r[i + 2];
      i++;
    } else {
      const two = r[i] + r[i + 1];
      s += two === 10 ? 10 + r[i + 2] : two;
      i += 2;
    }
  }
  return s;
}`, test: 'return jsx({"f":"bowling","args":["Array(12).fill(10)","Array(20).fill(3)","[5, 5, 3, ...Array(17).fill(0)]"]},["300","60","16"]);' } },
    { exercise: { task: { en: `**Bug report.** \`topoSort\`: Courses and what they need: \`{ sql: ['basics'], basics: [] }\`. An order in which it works (always the first possible one in the order of the keys), or null.

\`topoSort({ sql: ['basics'], basics: [], web: ['basics', 'sql'] })\` gives \`["basics"]\`. It should give \`["basics", "sql", "web"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`topoSort\`: Courses aur unki zaroorat: \`{ sql: ['basics'], basics: [] }\`. Chalne wala order (hamesha keys ke order mein pehla possible), ya null.

\`topoSort({ sql: ['basics'], basics: [], web: ['basics', 'sql'] })\` \`["basics"]\` deta hai. Hona chahiye \`["basics", "sql", "web"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function topoSort(needs) {
  const out = [];
  const keys = Object.keys(needs);
  if (out.length < keys.length) {
    const x = keys.find(
      (k) => !out.includes(k) && needs[k].every((n) => out.includes(n)),
    );
    if (!x) return null;
    out.push(x);
  }
  return out;
}`, solution: `function topoSort(needs) {
  const out = [];
  const keys = Object.keys(needs);
  while (out.length < keys.length) {
    const x = keys.find(
      (k) => !out.includes(k) && needs[k].every((n) => out.includes(n)),
    );
    if (!x) return null;
    out.push(x);
  }
  return out;
}`, test: `return jsx({"f":"topoSort","args":["{ sql: ['basics'], basics: [], web: ['basics', 'sql'] }","{ a: ['b'], b: ['a'] }"]},["[\\"basics\\", \\"sql\\", \\"web\\"]","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`parseFlags\`: Turn arguments into an object: \`['--port=80', '--fast', 'file.txt']\` → \`{ port: '80', fast: true, _: ['file.txt'] }\`.

\`parseFlags(['a', 'b', '--x=1=2'])\` gives \`{ _: ["a"] }\`. It should give \`{ _: ["a", "b"], x: "1=2" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`parseFlags\`: Arguments ko object: \`['--port=80', '--fast', 'file.txt']\` → \`{ port: '80', fast: true, _: ['file.txt'] }\`.

\`parseFlags(['a', 'b', '--x=1=2'])\` \`{ _: ["a"] }\` deta hai. Hona chahiye \`{ _: ["a", "b"], x: "1=2" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function parseFlags(args) {
  const out = { _: [] };
  for (const a of args) {
    if (!a.startsWith('--')) {
      out._.push(a);
      break;
    }
    const i = a.indexOf('=');
    if (i < 0) out[a.slice(2)] = true;
    else out[a.slice(2, i)] = a.slice(i + 1);
  }
  return out;
}`, solution: `function parseFlags(args) {
  const out = { _: [] };
  for (const a of args) {
    if (!a.startsWith('--')) {
      out._.push(a);
      continue;
    }
    const i = a.indexOf('=');
    if (i < 0) out[a.slice(2)] = true;
    else out[a.slice(2, i)] = a.slice(i + 1);
  }
  return out;
}`, test: `return jsx({"f":"parseFlags","args":["['--port=80', '--fast', 'file.txt']","[]","['a', 'b', '--x=1=2']"]},[["{ _: [\\"file.txt\\"], port: \\"80\\", fast: true }","{ _: [\\"file.txt\\"], fast: true, port: \\"80\\" }"],"{ _: [] }","{ _: [\\"a\\", \\"b\\"], x: \\"1=2\\" }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`nextPermutation\`: The next bigger arrangement of the numbers; after the biggest comes the smallest.

\`nextPermutation([3, 2, 1])\` gives \`[undefined, 1, 2]\`. It should give \`[1, 2, 3]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nextPermutation\`: Numbers ka agla bada arrangement; sabse bade ke baad sabse chhota.

\`nextPermutation([3, 2, 1])\` \`[undefined, 1, 2]\` deta hai. Hona chahiye \`[1, 2, 3]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nextPermutation(list) {
  const l = [...list];
  let i = l.length - 2;
  if (i >= 0 && l[i] >= l[i + 1]) i--;
  if (i >= 0) {
    let j = l.length - 1;
    while (l[j] <= l[i]) j--;
    [l[i], l[j]] = [l[j], l[i]];
  }
  return [...l.slice(0, i + 1), ...l.slice(i + 1).reverse()];
}`, solution: `function nextPermutation(list) {
  const l = [...list];
  let i = l.length - 2;
  while (i >= 0 && l[i] >= l[i + 1]) i--;
  if (i >= 0) {
    let j = l.length - 1;
    while (l[j] <= l[i]) j--;
    [l[i], l[j]] = [l[j], l[i]];
  }
  return [...l.slice(0, i + 1), ...l.slice(i + 1).reverse()];
}`, test: 'return jsx({"f":"nextPermutation","args":["[1, 2, 3]","[3, 2, 1]","[1, 3, 2]"]},["[1, 3, 2]","[1, 2, 3]","[2, 1, 3]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`stackItems\`: Put \`n\` of an item into an inventory \`[{ id, n }]\` with stacks of at most \`max\`, first fill existing ones (new list).

\`stackItems([], 'gem', 5, 2)\` gives \`[{ id: "gem", n: 2 }]\`. It should give \`[{ id: "gem", n: 2 }, { id: "gem", n: 2 }, { id: "gem", n: 1 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`stackItems\`: Item ke \`n\` inventory \`[{ id, n }]\` mein, stack zyada se zyada \`max\`, pehle maujood bharo (nayi list).

\`stackItems([], 'gem', 5, 2)\` \`[{ id: "gem", n: 2 }]\` deta hai. Hona chahiye \`[{ id: "gem", n: 2 }, { id: "gem", n: 2 }, { id: "gem", n: 1 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function stackItems(inv, id, n, max) {
  const out = inv.map((s) => {
    if (s.id !== id) return s;
    const x = Math.min(n, max - s.n);
    n -= x;
    return { ...s, n: s.n + x };
  });
  if (n > 0) {
    const x = Math.min(n, max);
    out.push({ id, n: x });
    n -= x;
  }
  return out;
}`, solution: `function stackItems(inv, id, n, max) {
  const out = inv.map((s) => {
    if (s.id !== id) return s;
    const x = Math.min(n, max - s.n);
    n -= x;
    return { ...s, n: s.n + x };
  });
  while (n > 0) {
    const x = Math.min(n, max);
    out.push({ id, n: x });
    n -= x;
  }
  return out;
}`, test: `return jsx({"f":"stackItems","args":["[{ id: 'arrow', n: 95 }], 'arrow', 20, 99","[], 'gem', 5, 2"]},["[{ id: \\"arrow\\", n: 99 }, { id: \\"arrow\\", n: 16 }]","[{ id: \\"gem\\", n: 2 }, { id: \\"gem\\", n: 2 }, { id: \\"gem\\", n: 1 }]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`runLengthBack\`: And back again: \`'a3b1c12'\` gives the long text. The numbers may have several digits.

\`runLengthBack('x12')\` gives \`"x"\`. It should give \`"xxxxxxxxxxxx"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`runLengthBack\`: Aur wapas: \`'a3b1'\` se lamba text. Numbers kai digit ke ho sakte hain.

\`runLengthBack('x12')\` \`"x"\` deta hai. Hona chahiye \`"xxxxxxxxxxxx"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function runLengthBack(text) {
  let result = '';
  let i = 0;
  while (i < text.length) {
    const letter = text[i++];
    let digits = '';
    if (i < text.length && text[i] >= '0' && text[i] <= '9')
      digits += text[i++];
    result += letter.repeat(Number(digits));
  }
  return result;
}`, solution: `function runLengthBack(text) {
  let result = '';
  let i = 0;
  while (i < text.length) {
    const letter = text[i++];
    let digits = '';
    while (i < text.length && text[i] >= '0' && text[i] <= '9')
      digits += text[i++];
    result += letter.repeat(Number(digits));
  }
  return result;
}`, test: `return jsx({"f":"runLengthBack","args":["'a3b1'","'x12'","''"]},["\\"aaab\\"","\\"xxxxxxxxxxxx\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`mineField\`: The complete field for Minesweeper: \`'*'\` stays, all others get their number.

\`mineField(['*..', '...', '..*'])\` gives \`["*10", "020", "01*"]\`. It should give \`["*10", "121", "01*"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mineField\`: Minesweeper ka poora field: \`'*'\` rahe, baaki ko number.

\`mineField(['*..', '...', '..*'])\` \`["*10", "020", "01*"]\` deta hai. Hona chahiye \`["*10", "121", "01*"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mineField(g) {
  return g.map((row, y) =>
    [...row]
      .map((c, x) => {
        if (c === '*') return c;
        let n = 0;
        for (let a = -1; a <= 1; a++)
          for (let b = -1; b <= 1; b += 2)
            if (g[y + a]?.[x + b] === '*') n++;
        return n;
      })
      .join(''),
  );
}`, solution: `function mineField(g) {
  return g.map((row, y) =>
    [...row]
      .map((c, x) => {
        if (c === '*') return c;
        let n = 0;
        for (let a = -1; a <= 1; a++)
          for (let b = -1; b <= 1; b++) if (g[y + a]?.[x + b] === '*') n++;
        return n;
      })
      .join(''),
  );
}`, test: `return jsx({"f":"mineField","args":["['*..', '...', '..*']","['..']"]},["[\\"*10\\", \\"121\\", \\"01*\\"]","[\\"00\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`shortestSection\`: The length of the shortest section with a sum of at least \`goal\` (positive numbers), 0 if there is none.

\`shortestSection([2, 3, 1, 2, 4, 3], 7)\` gives \`5\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`shortestSection\`: Sabse chhota hissa jiska jod kam se kam \`goal\` (positive numbers), na ho toh 0.

\`shortestSection([2, 3, 1, 2, 4, 3], 7)\` \`5\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function shortestSection(list, goal) {
  let start = 0;
  let sum = 0;
  let best = Infinity;
  for (let i = 0; i < list.length; i += 2) {
    sum += list[i];
    while (sum >= goal) {
      best = Math.min(best, i - start + 1);
      sum -= list[start++];
    }
  }
  return best === Infinity ? 0 : best;
}`, solution: `function shortestSection(list, goal) {
  let start = 0;
  let sum = 0;
  let best = Infinity;
  for (let i = 0; i < list.length; i++) {
    sum += list[i];
    while (sum >= goal) {
      best = Math.min(best, i - start + 1);
      sum -= list[start++];
    }
  }
  return best === Infinity ? 0 : best;
}`, test: 'return jsx({"f":"shortestSection","args":["[2, 3, 1, 2, 4, 3], 7","[1, 1], 5","[9], 5"]},["2","0","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`vending\`: A machine with coins 5, 10, 20: insert until the price is reached; give the change with as few coins as possible, or \`null\` if it is not enough.

\`vending(35, [20, 20, 20])\` gives \`[20, 5]\`. It should give \`[5]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`vending\`: Machine, coins 5, 10, 20: price tak daalo; bacha hua kam se kam coins mein, ya kam ho toh \`null\`.

\`vending(35, [20, 20, 20])\` \`[20, 5]\` deta hai. Hona chahiye \`[5]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function vending(price, coins) {
  let sum = 0;
  for (const c of coins) {
    sum += c;
    if (sum >= price) continue;
  }
  if (sum < price) return null;
  let rest = sum - price;
  const out = [];
  for (const c of [20, 10, 5])
    while (rest >= c) {
      out.push(c);
      rest -= c;
    }
  return out;
}`, solution: `function vending(price, coins) {
  let sum = 0;
  for (const c of coins) {
    sum += c;
    if (sum >= price) break;
  }
  if (sum < price) return null;
  let rest = sum - price;
  const out = [];
  for (const c of [20, 10, 5])
    while (rest >= c) {
      out.push(c);
      rest -= c;
    }
  return out;
}`, test: 'return jsx({"f":"vending","args":["25, [20, 10]","35, [20, 20, 20]","50, [10]"]},["[5]","[5]","null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`codeHint\`: A secret of 4 colours (letters). For a guess give \`[black, white]\`: \`black\` = right colour at the right place, \`white\` = right colour at a wrong place; every peg counts once.

\`codeHint('RRGG', 'RRRB')\` gives \`[1, 1]\`. It should give \`[2, 0]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`codeHint\`: 4 rangon (letters) ka secret. Guess par \`[black, white]\`: \`black\` = sahi rang sahi jagah, \`white\` = sahi rang galat jagah; har ek ek baar ginta.

\`codeHint('RRGG', 'RRRB')\` \`[1, 1]\` deta hai. Hona chahiye \`[2, 0]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function codeHint(secret, guess) {
  let black = 0;
  const left = {};
  for (let i = 0; i < 4; i += 2) if (secret[i] === guess[i]) black++;
  for (const c of secret) left[c] = (left[c] ?? 0) + 1;
  let all = 0;
  for (const c of guess)
    if (left[c]) {
      left[c]--;
      all++;
    }
  return [black, all - black];
}`, solution: `function codeHint(secret, guess) {
  let black = 0;
  const left = {};
  for (let i = 0; i < 4; i++) if (secret[i] === guess[i]) black++;
  for (const c of secret) left[c] = (left[c] ?? 0) + 1;
  let all = 0;
  for (const c of guess)
    if (left[c]) {
      left[c]--;
      all++;
    }
  return [black, all - black];
}`, test: `return jsx({"f":"codeHint","args":["'RGBY', 'RBGO'","'RRGG', 'GGRR'","'RRGG', 'RRRB'","'RGBY', 'RGBY'"]},["[1, 2]","[0, 4]","[2, 0]","[4, 0]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`lzwPack\`: Compress like LZW: start with single signs (code = char code), new entries from 256 on.

\`lzwPack('ababab')\` gives \`[undefined, 128, 98, 129, 129]\`. It should give \`[97, 98, 256, 256]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lzwPack\`: LZW jaisa compress: single signs se shuru (code = char code), nayi entries 256 se.

\`lzwPack('ababab')\` \`[undefined, 128, 98, 129, 129]\` deta hai. Hona chahiye \`[97, 98, 256, 256]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lzwPack(t) {
  const d = new Map();
  for (let i = 0; i < 256; i += 2) d.set(String.fromCharCode(i), i);
  const out = [];
  let w = '';
  for (const c of t) {
    if (d.has(w + c)) w += c;
    else {
      out.push(d.get(w));
      d.set(w + c, d.size);
      w = c;
    }
  }
  if (w) out.push(d.get(w));
  return out;
}`, solution: `function lzwPack(t) {
  const d = new Map();
  for (let i = 0; i < 256; i++) d.set(String.fromCharCode(i), i);
  const out = [];
  let w = '';
  for (const c of t) {
    if (d.has(w + c)) w += c;
    else {
      out.push(d.get(w));
      d.set(w + c, d.size);
      w = c;
    }
  }
  if (w) out.push(d.get(w));
  return out;
}`, test: `return jsx({"f":"lzwPack","args":["'ababab'","'aaaa'","''"]},["[97, 98, 256, 256]","[97, 256, 97]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`batchOrders\`: One rider, two orders? \`orders\` = \`[{ id, shop, x, y }]\`. Join two neighbours in the list if they come from the same shop and their addresses are at most 2 apart (\`|dx| + |dy|\`); each order only once: \`[[1, 2], [3]]\`.

\`batchOrders([{ id: 1, shop: 'A', x: 0, y: 0 }, { id: 2, shop: 'A', x: 1, y: 1 }, { id: 3, shop: 'A', x: 1, y: 2 }, { id: 4, shop: 'B', x: 1, y: 2 }])\` gives \`[[1, 2], [4]]\`. It should give \`[[1, 2], [3], [4]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`batchOrders\`: Ek rider, do orders? \`orders\` = \`[{ id, shop, x, y }]\`. List ke do padosi jodo agar shop same aur pate max 2 door (\`|dx| + |dy|\`); har order ek baar: \`[[1, 2], [3]]\`.

\`batchOrders([{ id: 1, shop: 'A', x: 0, y: 0 }, { id: 2, shop: 'A', x: 1, y: 1 }, { id: 3, shop: 'A', x: 1, y: 2 }, { id: 4, shop: 'B', x: 1, y: 2 }])\` \`[[1, 2], [4]]\` deta hai. Hona chahiye \`[[1, 2], [3], [4]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function batchOrders(orders) {
  const out = [];
  for (let i = 0; i < orders.length; i += 2) {
    const [a, b] = [orders[i], orders[i + 1]];
    if (
      b &&
      a.shop === b.shop &&
      Math.abs(a.x - b.x) + Math.abs(a.y - b.y) <= 2
    ) {
      out.push([a.id, b.id]);
      i++;
    } else out.push([a.id]);
  }
  return out;
}`, solution: `function batchOrders(orders) {
  const out = [];
  for (let i = 0; i < orders.length; i++) {
    const [a, b] = [orders[i], orders[i + 1]];
    if (
      b &&
      a.shop === b.shop &&
      Math.abs(a.x - b.x) + Math.abs(a.y - b.y) <= 2
    ) {
      out.push([a.id, b.id]);
      i++;
    } else out.push([a.id]);
  }
  return out;
}`, test: `return jsx({"f":"batchOrders","args":["[{ id: 1, shop: 'A', x: 0, y: 0 }, { id: 2, shop: 'A', x: 1, y: 1 }, { id: 3, shop: 'A', x: 1, y: 2 }, { id: 4, shop: 'B', x: 1, y: 2 }]","[]"]},["[[1, 2], [3], [4]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`examPlan\`: Topics with hours \`{ name, hours }\` and \`perDay\` hours: plan by days, topics in order, longer ones are divided: list of \`{ name: hours }\`.

\`examPlan([{ name: 'SQL', hours: 3 }, { name: 'JS', hours: 4 }], 5)\` gives \`[{ SQL: 3, JS: 2 }]\`. It should give \`[{ SQL: 3, JS: 2 }, { JS: 2 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`examPlan\`: Topics \`{ name, hours }\` aur \`perDay\` ghante: dinon ka plan, order mein, lambe baante hue: \`{ name: hours }\` ki list.

\`examPlan([{ name: 'SQL', hours: 3 }, { name: 'JS', hours: 4 }], 5)\` \`[{ SQL: 3, JS: 2 }]\` deta hai. Hona chahiye \`[{ SQL: 3, JS: 2 }, { JS: 2 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function examPlan(topics, perDay) {
  const days = [];
  let free = 0;
  for (const { name, hours } of topics) {
    let h = hours;
    if (h > 0) {
      if (!free) {
        days.push({});
        free = perDay;
      }
      const x = Math.min(h, free);
      days.at(-1)[name] = x;
      h -= x;
      free -= x;
    }
  }
  return days;
}`, solution: `function examPlan(topics, perDay) {
  const days = [];
  let free = 0;
  for (const { name, hours } of topics) {
    let h = hours;
    while (h > 0) {
      if (!free) {
        days.push({});
        free = perDay;
      }
      const x = Math.min(h, free);
      days.at(-1)[name] = x;
      h -= x;
      free -= x;
    }
  }
  return days;
}`, test: `return jsx({"f":"examPlan","args":["[{ name: 'SQL', hours: 3 }, { name: 'JS', hours: 4 }], 5","[{ name: 'A', hours: 1 }], 5"]},[["[{ SQL: 3, JS: 2 }, { JS: 2 }]","[{ JS: 2, SQL: 3 }, { JS: 2 }]"],"[{ A: 1 }]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`searchRotated\`: A sorted list was cut and the parts swapped: \`[6, 7, 1, 2, 4]\`. Find the index of \`x\`, or −1, in O(log n).

\`searchRotated([6, 7, 1, 2, 4], 2)\` gives \`-1\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`searchRotated\`: Sorted list kaat kar hisse badle: \`[6, 7, 1, 2, 4]\`. \`x\` ka index, ya −1, O(log n) mein.

\`searchRotated([6, 7, 1, 2, 4], 2)\` \`-1\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function searchRotated(list, x) {
  let a = 0;
  let b = list.length - 1;
  if (a <= b) {
    const m = (a + b) >> 1;
    if (list[m] === x) return m;
    if (list[a] <= list[m]) {
      if (list[a] <= x && x < list[m]) b = m - 1;
      else a = m + 1;
    } else if (list[m] < x && x <= list[b]) a = m + 1;
    else b = m - 1;
  }
  return -1;
}`, solution: `function searchRotated(list, x) {
  let a = 0;
  let b = list.length - 1;
  while (a <= b) {
    const m = (a + b) >> 1;
    if (list[m] === x) return m;
    if (list[a] <= list[m]) {
      if (list[a] <= x && x < list[m]) b = m - 1;
      else a = m + 1;
    } else if (list[m] < x && x <= list[b]) a = m + 1;
    else b = m - 1;
  }
  return -1;
}`, test: 'return jsx({"f":"searchRotated","args":["[6, 7, 1, 2, 4], 2","[6, 7, 1, 2, 4], 7","[3, 1], 1","[5], 9"]},["3","1","1","-1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`repeats\`: A repeated date: \`(first, rule, until)\` with ISO dates; \`rule\` is \`{ every: 1, unit: 'week' }\` or unit \`'day'\`/\`'month'\`. All dates up to and including \`until\`. (Months: the same day; the days here are at most 28.)

\`repeats('2026-03-02', { every: 2, unit: 'week' }, '2026-04-01')\` gives \`["2026-03-02"]\`. It should give \`["2026-03-02", "2026-03-16", "2026-03-30"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`repeats\`: Dohrati date: \`(first, rule, until)\` ISO dates; \`rule\` \`{ every: 1, unit: 'week' }\` ya unit \`'day'\`/\`'month'\`. \`until\` tak ki saari dates (shaamil). (Mahine: wahi din; yahan max 28.)

\`repeats('2026-03-02', { every: 2, unit: 'week' }, '2026-04-01')\` \`["2026-03-02"]\` deta hai. Hona chahiye \`["2026-03-02", "2026-03-16", "2026-03-30"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function repeats(first, { every, unit }, until) {
  const out = [];
  const d = new Date(first);
  if (d.toISOString().slice(0, 10) <= until) {
    out.push(d.toISOString().slice(0, 10));
    if (unit === 'month') d.setUTCMonth(d.getUTCMonth() + every);
    else d.setUTCDate(d.getUTCDate() + every * (unit === 'week' ? 7 : 1));
  }
  return out;
}`, solution: `function repeats(first, { every, unit }, until) {
  const out = [];
  const d = new Date(first);
  while (d.toISOString().slice(0, 10) <= until) {
    out.push(d.toISOString().slice(0, 10));
    if (unit === 'month') d.setUTCMonth(d.getUTCMonth() + every);
    else d.setUTCDate(d.getUTCDate() + every * (unit === 'week' ? 7 : 1));
  }
  return out;
}`, test: `return jsx({"f":"repeats","args":["'2026-03-02', { every: 2, unit: 'week' }, '2026-04-01'","'2026-01-28', { every: 1, unit: 'month' }, '2026-04-30'","'2026-03-02', { every: 1, unit: 'day' }, '2026-03-01'"]},["[\\"2026-03-02\\", \\"2026-03-16\\", \\"2026-03-30\\"]","[\\"2026-01-28\\", \\"2026-02-28\\", \\"2026-03-28\\", \\"2026-04-28\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`robotClean\`: A robot in a room (\`'.'\` free, \`'#'\` wall) starts at top left looking right; if something is in front it turns right. How many fields has it cleaned after \`n\` moves (turning is no move)?

\`robotClean(['...', '...', '...'], 8)\` gives \`5\`. It should give \`8\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`robotClean\`: Robot room (\`'.'\` khaali, \`'#'\` deewar) mein upar-baayein se daayein dekhta hai; saamne kuch ho toh daayein mudta hai. \`n\` moves baad kitne fields saaf (mudna move nahi)?

\`robotClean(['...', '...', '...'], 8)\` \`5\` deta hai. Hona chahiye \`8\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function robotClean(room, n) {
  let y = 0;
  let x = 0;
  let [a, b] = [0, 1];
  const seen = new Set(['0,0']);
  for (let i = 0; i < n; i += 2) {
    for (let t = 0; t < 4 && room[y + a]?.[x + b] !== '.'; t++)
      [a, b] = [b, -a];
    if (room[y + a]?.[x + b] !== '.') break;
    y += a;
    x += b;
    seen.add(\`\${y},\${x}\`);
  }
  return seen.size;
}`, solution: `function robotClean(room, n) {
  let y = 0;
  let x = 0;
  let [a, b] = [0, 1];
  const seen = new Set(['0,0']);
  for (let i = 0; i < n; i++) {
    for (let t = 0; t < 4 && room[y + a]?.[x + b] !== '.'; t++)
      [a, b] = [b, -a];
    if (room[y + a]?.[x + b] !== '.') break;
    y += a;
    x += b;
    seen.add(\`\${y},\${x}\`);
  }
  return seen.size;
}`, test: `return jsx({"f":"robotClean","args":["['...', '...', '...'], 8","['..', '#.'], 1"]},["8","2"]);` } },
    { exercise: { task: { en: `**Bug report.** \`spiral\`: Reads a grid in a spiral from outside to inside: right, down, left, up …

\`spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\` gives \`[1, 2, 3, 6, 9, 8, 7, 4]\`. It should give \`[1, 2, 3, 6, 9, 8, 7, 4, 5]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`spiral\`: Grid ko spiral mein padhe, bahar se andar: right, neeche, left, upar …

\`spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\` \`[1, 2, 3, 6, 9, 8, 7, 4]\` deta hai. Hona chahiye \`[1, 2, 3, 6, 9, 8, 7, 4, 5]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function spiral(grid) {
  const g = grid.map((r) => [...r]);
  const result = [];
  if (g.length) {
    result.push(...g.shift());
    for (const row of g) if (row.length) result.push(row.pop());
    if (g.length) result.push(...g.pop().reverse());
    for (const row of [...g].reverse())
      if (row.length) result.push(row.shift());
  }
  return result;
}`, solution: `function spiral(grid) {
  const g = grid.map((r) => [...r]);
  const result = [];
  while (g.length) {
    result.push(...g.shift());
    for (const row of g) if (row.length) result.push(row.pop());
    if (g.length) result.push(...g.pop().reverse());
    for (const row of [...g].reverse())
      if (row.length) result.push(row.shift());
  }
  return result;
}`, test: 'return jsx({"f":"spiral","args":["[[1, 2, 3], [4, 5, 6], [7, 8, 9]]","[[1, 2], [3, 4]]","[[1, 2, 3]]"]},["[1, 2, 3, 6, 9, 8, 7, 4, 5]","[1, 2, 4, 3]","[1, 2, 3]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`biggestRect\`: The biggest rectangle in a bar chart with these heights (bars of width 1).

\`biggestRect([2, 1, 5, 6, 2, 3])\` gives \`6\`. It should give \`10\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`biggestRect\`: In heights ke bar chart mein sabse bada rectangle (width 1).

\`biggestRect([2, 1, 5, 6, 2, 3])\` \`6\` deta hai. Hona chahiye \`10\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function biggestRect(h) {
  const stack = [];
  let best = 0;
  for (let i = 0; i <= h.length; i++) {
    const now = h[i] ?? 0;
    if (stack.length && h[stack.at(-1)] >= now) {
      const top = h[stack.pop()];
      best = Math.max(
        best,
        top * (i - (stack.length ? stack.at(-1) + 1 : 0)),
      );
    }
    stack.push(i);
  }
  return best;
}`, solution: `function biggestRect(h) {
  const stack = [];
  let best = 0;
  for (let i = 0; i <= h.length; i++) {
    const now = h[i] ?? 0;
    while (stack.length && h[stack.at(-1)] >= now) {
      const top = h[stack.pop()];
      best = Math.max(
        best,
        top * (i - (stack.length ? stack.at(-1) + 1 : 0)),
      );
    }
    stack.push(i);
  }
  return best;
}`, test: 'return jsx({"f":"biggestRect","args":["[2, 1, 5, 6, 2, 3]","[2, 2]","[]"]},["10","4","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cellsOf\`: A range \`'B2:C4'\` → all cells row by row: \`['B2', 'C2', 'B3', …]\` (columns with one letter, the corners may be exchanged).

\`cellsOf('B2:C3')\` gives \`["B2", "B3"]\`. It should give \`["B2", "C2", "B3", "C3"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cellsOf\`: Range \`'B2:C4'\` → saare cells row by row: \`['B2', 'C2', 'B3', …]\` (ek letter ke columns, kone ulte ho sakte hain).

\`cellsOf('B2:C3')\` \`["B2", "B3"]\` deta hai. Hona chahiye \`["B2", "C2", "B3", "C3"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cellsOf(range) {
  const [a, b] = range.split(':');
  const [c1, c2] = [a.charCodeAt(0), b.charCodeAt(0)].sort((x, y) => x - y);
  const [r1, r2] = [Number(a.slice(1)), Number(b.slice(1))].sort(
    (x, y) => x - y,
  );
  const out = [];
  for (let r = r1; r <= r2; r++)
    for (let c = c1; c <= c2; c += 2) out.push(String.fromCharCode(c) + r);
  return out;
}`, solution: `function cellsOf(range) {
  const [a, b] = range.split(':');
  const [c1, c2] = [a.charCodeAt(0), b.charCodeAt(0)].sort((x, y) => x - y);
  const [r1, r2] = [Number(a.slice(1)), Number(b.slice(1))].sort(
    (x, y) => x - y,
  );
  const out = [];
  for (let r = r1; r <= r2; r++)
    for (let c = c1; c <= c2; c++) out.push(String.fromCharCode(c) + r);
  return out;
}`, test: `return jsx({"f":"cellsOf","args":["'B2:C3'","'A3:A1'","'D7:D7'"]},["[\\"B2\\", \\"C2\\", \\"B3\\", \\"C3\\"]","[\\"A1\\", \\"A2\\", \\"A3\\"]","[\\"D7\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`romanOf\`: It writes a number (1 to 3999) with Roman digits. Go through the values 1000 M, 900 CM, 500 D, 400 CD, 100 C, 90 XC, 50 L, 40 XL, 10 X, 9 IX, 5 V, 4 IV, 1 I.

\`romanOf(3000)\` gives \`"MCMDCDCXCX"\`. It should give \`"MMM"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`romanOf\`: Number (1 se 3999) Roman digits mein. Values: 1000 M, 900 CM, 500 D, 400 CD, 100 C, 90 XC, 50 L, 40 XL, 10 X, 9 IX, 5 V, 4 IV, 1 I.

\`romanOf(3000)\` \`"MCMDCDCXCX"\` deta hai. Hona chahiye \`"MMM"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function romanOf(n) {
  const steps = [
    [1000, 'M'],
    [900, 'CM'],
    [500, 'D'],
    [400, 'CD'],
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let text = '';
  for (const [value, letters] of steps) {
    if (n >= value) {
      text += letters;
      n -= value;
    }
  }
  return text;
}`, solution: `function romanOf(n) {
  const steps = [
    [1000, 'M'],
    [900, 'CM'],
    [500, 'D'],
    [400, 'CD'],
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let text = '';
  for (const [value, letters] of steps) {
    while (n >= value) {
      text += letters;
      n -= value;
    }
  }
  return text;
}`, test: 'return jsx({"f":"romanOf","args":["14","1999","4","3000"]},["\\"XIV\\"","\\"MCMXCIX\\"","\\"IV\\"","\\"MMM\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`riderRoute\`: One rider, several stops: always drive to the nearest next one, starting at \`[0, 0]\`: order of the names.

\`riderRoute({ A: [5, 0], B: [1, 0], C: [2, 2] })\` gives \`["B"]\`. It should give \`["B", "C", "A"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`riderRoute\`: Ek rider, kai stops: hamesha sabse paas wale par, \`[0, 0]\` se: naamon ka order.

\`riderRoute({ A: [5, 0], B: [1, 0], C: [2, 2] })\` \`["B"]\` deta hai. Hona chahiye \`["B", "C", "A"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function riderRoute(stops) {
  let at = [0, 0];
  const left = { ...stops };
  const out = [];
  if (Object.keys(left).length) {
    const n = Object.keys(left).reduce((a, b) =>
      Math.hypot(left[b][0] - at[0], left[b][1] - at[1]) <
      Math.hypot(left[a][0] - at[0], left[a][1] - at[1])
        ? b
        : a,
    );
    out.push(n);
    at = left[n];
    delete left[n];
  }
  return out;
}`, solution: `function riderRoute(stops) {
  let at = [0, 0];
  const left = { ...stops };
  const out = [];
  while (Object.keys(left).length) {
    const n = Object.keys(left).reduce((a, b) =>
      Math.hypot(left[b][0] - at[0], left[b][1] - at[1]) <
      Math.hypot(left[a][0] - at[0], left[a][1] - at[1])
        ? b
        : a,
    );
    out.push(n);
    at = left[n];
    delete left[n];
  }
  return out;
}`, test: 'return jsx({"f":"riderRoute","args":["{ A: [5, 0], B: [1, 0], C: [2, 2] }","{ A: [1, 1] }"]},["[\\"B\\", \\"C\\", \\"A\\"]","[\\"A\\"]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`orderBook\`: Buy orders \`[price, n]\` and sell orders: what is traded (highest buyer with the cheapest seller, at the seller's price)? List \`[price, n]\`.

\`orderBook([[101, 5], [100, 3]], [[99, 2], [101, 4], [105, 1]])\` gives \`[[99, 2]]\`. It should give \`[[99, 2], [101, 3]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`orderBook\`: Buy orders \`[price, n]\` aur sell orders: kya trade hua (sabse oonchi buy, sabse sasti sell, seller ki price)? List \`[price, n]\`.

\`orderBook([[101, 5], [100, 3]], [[99, 2], [101, 4], [105, 1]])\` \`[[99, 2]]\` deta hai. Hona chahiye \`[[99, 2], [101, 3]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function orderBook(buy, sell) {
  const b = buy.map((x) => [...x]).sort((x, y) => y[0] - x[0]);
  const s = sell.map((x) => [...x]).sort((x, y) => x[0] - y[0]);
  const out = [];
  if (b.length && s.length && b[0][0] >= s[0][0]) {
    const n = Math.min(b[0][1], s[0][1]);
    out.push([s[0][0], n]);
    b[0][1] -= n;
    s[0][1] -= n;
    if (!b[0][1]) b.shift();
    if (!s[0][1]) s.shift();
  }
  return out;
}`, solution: `function orderBook(buy, sell) {
  const b = buy.map((x) => [...x]).sort((x, y) => y[0] - x[0]);
  const s = sell.map((x) => [...x]).sort((x, y) => x[0] - y[0]);
  const out = [];
  while (b.length && s.length && b[0][0] >= s[0][0]) {
    const n = Math.min(b[0][1], s[0][1]);
    out.push([s[0][0], n]);
    b[0][1] -= n;
    s[0][1] -= n;
    if (!b[0][1]) b.shift();
    if (!s[0][1]) s.shift();
  }
  return out;
}`, test: 'return jsx({"f":"orderBook","args":["[[101, 5], [100, 3]], [[99, 2], [101, 4], [105, 1]]","[[90, 1]], [[95, 1]]"]},["[[99, 2], [101, 3]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`queens\`: In how many ways can \`n\` queens stand on an n × n board without attacking each other?

\`queens(4)\` gives \`0\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`queens\`: \`n\` queens n × n board par bina hamle ke kitne tareekon se?

\`queens(4)\` \`0\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function queens(n) {
  const go = (row, cols, a, b) => {
    if (row === n) return 1;
    let sum = 0;
    for (let c = 0; c < n; c += 2) {
      if (cols.has(c) || a.has(row + c) || b.has(row - c)) continue;
      sum += go(
        row + 1,
        new Set(cols).add(c),
        new Set(a).add(row + c),
        new Set(b).add(row - c),
      );
    }
    return sum;
  };
  return go(0, new Set(), new Set(), new Set());
}`, solution: `function queens(n) {
  const go = (row, cols, a, b) => {
    if (row === n) return 1;
    let sum = 0;
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || a.has(row + c) || b.has(row - c)) continue;
      sum += go(
        row + 1,
        new Set(cols).add(c),
        new Set(a).add(row + c),
        new Set(b).add(row - c),
      );
    }
    return sum;
  };
  return go(0, new Set(), new Set(), new Set());
}`, test: 'return jsx({"f":"queens","args":["1","4","6","3"]},["1","2","4","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`laddersShort\`: The fewest throws from 1 to 100 (you may choose the dice): breadth-first search.

\`laddersShort({})\` gives \`21\`. It should give \`17\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`laddersShort\`: 1 se 100 tak sabse kam throws (dice tum chuno): breadth-first search.

\`laddersShort({})\` \`21\` deta hai. Hona chahiye \`17\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function laddersShort(jumps) {
  let ring = [1];
  const seen = new Set(ring);
  for (let n = 0; ring.length; n++) {
    if (ring.includes(100)) return n;
    const next = [];
    for (const p of ring)
      for (let d = 1; d <= 6; d += 2) {
        if (p + d > 100) continue;
        const t = jumps[p + d] ?? p + d;
        if (!seen.has(t)) {
          seen.add(t);
          next.push(t);
        }
      }
    ring = next;
  }
  return -1;
}`, solution: `function laddersShort(jumps) {
  let ring = [1];
  const seen = new Set(ring);
  for (let n = 0; ring.length; n++) {
    if (ring.includes(100)) return n;
    const next = [];
    for (const p of ring)
      for (let d = 1; d <= 6; d++) {
        if (p + d > 100) continue;
        const t = jumps[p + d] ?? p + d;
        if (!seen.has(t)) {
          seen.add(t);
          next.push(t);
        }
      }
    ring = next;
  }
  return -1;
}`, test: 'return jsx({"f":"laddersShort","args":["{}","{ 2: 90 }","{ 7: 60, 65: 98, 12: 3 }"]},["17","3","3"]);' } },
    { exercise: { task: { en: `**Bug report.** \`inversions\`: How many pairs stand in the wrong order (\`i < j\`, \`list[i] > list[j]\`)? With merge sort in O(n log n).

\`inversions([2, 4, 1, 3])\` gives \`1\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`inversions\`: Kitne pairs galat order mein (\`i < j\`, \`list[i] > list[j]\`)? Merge sort se O(n log n).

\`inversions([2, 4, 1, 3])\` \`1\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function inversions(list) {
  const go = (l) => {
    if (l.length < 2) return [l, 0];
    const m = l.length >> 1;
    const [a, x] = go(l.slice(0, m));
    const [b, y] = go(l.slice(m));
    const out = [];
    let n = x + y;
    let i = 0;
    let j = 0;
    if (i < a.length || j < b.length) {
      if (j >= b.length || (i < a.length && a[i] <= b[j])) out.push(a[i++]);
      else {
        n += a.length - i;
        out.push(b[j++]);
      }
    }
    return [out, n];
  };
  return go(list)[1];
}`, solution: `function inversions(list) {
  const go = (l) => {
    if (l.length < 2) return [l, 0];
    const m = l.length >> 1;
    const [a, x] = go(l.slice(0, m));
    const [b, y] = go(l.slice(m));
    const out = [];
    let n = x + y;
    let i = 0;
    let j = 0;
    while (i < a.length || j < b.length) {
      if (j >= b.length || (i < a.length && a[i] <= b[j])) out.push(a[i++]);
      else {
        n += a.length - i;
        out.push(b[j++]);
      }
    }
    return [out, n];
  };
  return go(list)[1];
}`, test: 'return jsx({"f":"inversions","args":["[2, 4, 1, 3]","[1, 2]","[3, 2, 1]"]},["3","0","3"]);' } },
    { exercise: { task: { en: `**Bug report.** \`mazeSteps\`: The shortest way through a maze (\`#\` wall) from top left to bottom right, in steps; −1 if there is none.

\`mazeSteps(['..#', '#..', '#..'])\` gives \`8\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mazeSteps\`: Maze (\`#\` deewar) mein upar-baayein se neeche-daayein, kam se kam steps; na ho toh −1.

\`mazeSteps(['..#', '#..', '#..'])\` \`8\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mazeSteps(maze) {
  const h = maze.length;
  const w = maze[0].length;
  const seen = new Set(['0,0']);
  let row = [[0, 0]];
  for (let s = 0; row.length; s += 2) {
    const next = [];
    for (const [y, x] of row) {
      if (y === h - 1 && x === w - 1) return s;
      for (const [a, b] of [
        [y + 1, x],
        [y - 1, x],
        [y, x + 1],
        [y, x - 1],
      ])
        if (maze[a]?.[b] === '.' && !seen.has(\`\${a},\${b}\`)) {
          seen.add(\`\${a},\${b}\`);
          next.push([a, b]);
        }
    }
    row = next;
  }
  return -1;
}`, solution: `function mazeSteps(maze) {
  const h = maze.length;
  const w = maze[0].length;
  const seen = new Set(['0,0']);
  let row = [[0, 0]];
  for (let s = 0; row.length; s++) {
    const next = [];
    for (const [y, x] of row) {
      if (y === h - 1 && x === w - 1) return s;
      for (const [a, b] of [
        [y + 1, x],
        [y - 1, x],
        [y, x + 1],
        [y, x - 1],
      ])
        if (maze[a]?.[b] === '.' && !seen.has(\`\${a},\${b}\`)) {
          seen.add(\`\${a},\${b}\`);
          next.push([a, b]);
        }
    }
    row = next;
  }
  return -1;
}`, test: `return jsx({"f":"mazeSteps","args":["['..#', '#..', '#..']","['.#', '#.']","['.']"]},["4","-1","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`knightMoves\`: The fewest moves of a knight from one field to another on an 8 × 8 board (\`[x, y]\` from 0 to 7).

\`knightMoves([0, 0], [1, 2])\` gives \`2\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`knightMoves\`: 8 × 8 board par knight ke kam se kam moves (\`[x, y]\` 0 se 7).

\`knightMoves([0, 0], [1, 2])\` \`2\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function knightMoves(from, to) {
  const seen = new Set([String(from)]);
  let row = [from];
  for (let n = 0; ; n += 2) {
    const next = [];
    for (const [x, y] of row) {
      if (x === to[0] && y === to[1]) return n;
      for (const [a, b] of [
        [1, 2],
        [2, 1],
        [-1, 2],
        [-2, 1],
        [1, -2],
        [2, -1],
        [-1, -2],
        [-2, -1],
      ]) {
        const p = [x + a, y + b];
        if (p.every((v) => v >= 0 && v < 8) && !seen.has(String(p))) {
          seen.add(String(p));
          next.push(p);
        }
      }
    }
    row = next;
  }
}`, solution: `function knightMoves(from, to) {
  const seen = new Set([String(from)]);
  let row = [from];
  for (let n = 0; ; n++) {
    const next = [];
    for (const [x, y] of row) {
      if (x === to[0] && y === to[1]) return n;
      for (const [a, b] of [
        [1, 2],
        [2, 1],
        [-1, 2],
        [-2, 1],
        [1, -2],
        [2, -1],
        [-1, -2],
        [-2, -1],
      ]) {
        const p = [x + a, y + b];
        if (p.every((v) => v >= 0 && v < 8) && !seen.has(String(p))) {
          seen.add(String(p));
          next.push(p);
        }
      }
    }
    row = next;
  }
}`, test: 'return jsx({"f":"knightMoves","args":["[0, 0], [1, 2]","[0, 0], [7, 7]","[3, 3], [3, 3]"]},["1","6","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`codesLeft\`: Which codes are still possible? \`colors\` = \`'RGB'\`, codes of length \`n\`, \`history\` = \`[[guess, black, white], …]\`. Try all codes (in the order of the letters) and keep those that would have given exactly these hints. Write your own hint function inside.

\`codesLeft('RG', 2, [['RR', 1, 0]])\` gives \`["RG"]\`. It should give \`["RG", "GR"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`codesLeft\`: Kaunse codes abhi possible? \`colors\` = \`'RGB'\`, length \`n\`, \`history\` = \`[[guess, black, white], …]\`. Saare codes try (letters ke order mein), wahi rakho jo exactly yahi hints dete. Hint function andar likho.

\`codesLeft('RG', 2, [['RR', 1, 0]])\` \`["RG"]\` deta hai. Hona chahiye \`["RG", "GR"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function codesLeft(colors, n, history) {
  const hint = (s, g) => {
    let b = 0;
    let all = 0;
    const left = [...s];
    for (let i = 0; i < s.length; i += 2) if (s[i] === g[i]) b++;
    for (const c of g) {
      const k = left.indexOf(c);
      if (k >= 0) {
        left.splice(k, 1);
        all++;
      }
    }
    return [b, all - b];
  };
  let codes = [''];
  for (let i = 0; i < n; i++)
    codes = codes.flatMap((c) => [...colors].map((x) => c + x));
  return codes.filter((c) =>
    history.every(([g, b, w]) => {
      const h = hint(c, g);
      return h[0] === b && h[1] === w;
    }),
  );
}`, solution: `function codesLeft(colors, n, history) {
  const hint = (s, g) => {
    let b = 0;
    let all = 0;
    const left = [...s];
    for (let i = 0; i < s.length; i++) if (s[i] === g[i]) b++;
    for (const c of g) {
      const k = left.indexOf(c);
      if (k >= 0) {
        left.splice(k, 1);
        all++;
      }
    }
    return [b, all - b];
  };
  let codes = [''];
  for (let i = 0; i < n; i++)
    codes = codes.flatMap((c) => [...colors].map((x) => c + x));
  return codes.filter((c) =>
    history.every(([g, b, w]) => {
      const h = hint(c, g);
      return h[0] === b && h[1] === w;
    }),
  );
}`, test: `return jsx({"f":"codesLeft","args":["'RG', 2, [['RR', 1, 0]]","'RGB', 3, [['RGB', 1, 2], ['RRG', 1, 1]]","'RG', 1, []"]},["[\\"RG\\", \\"GR\\"]","[\\"GRB\\"]","[\\"R\\", \\"G\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`wordDiff\`: What was changed? Compare two texts word by word (longest common subsequence): taken away \`-word\`, new \`+word\`, the same as it is.

\`wordDiff('tea is hot', 'tea is very hot')\` gives \`"tea"\`. It should give \`"tea is +very hot"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`wordDiff\`: Kya badla? Do texts word by word compare karo (longest common subsequence): hata \`-word\`, naya \`+word\`, same waisa.

\`wordDiff('tea is hot', 'tea is very hot')\` \`"tea"\` deta hai. Hona chahiye \`"tea is +very hot"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function wordDiff(a, b) {
  const [p, q] = [a.split(' '), b.split(' ')];
  const n = Array.from({ length: p.length + 1 }, () =>
    Array(q.length + 1).fill(0),
  );
  for (let i = p.length - 1; i >= 0; i--)
    for (let j = q.length - 1; j >= 0; j--)
      n[i][j] =
        p[i] === q[j]
          ? n[i + 1][j + 1] + 1
          : Math.max(n[i + 1][j], n[i][j + 1]);
  const out = [];
  let [i, j] = [0, 0];
  if (i < p.length || j < q.length) {
    if (i < p.length && j < q.length && p[i] === q[j]) {
      out.push(p[i]);
      i++;
      j++;
    } else if (
      i < p.length &&
      (j === q.length || n[i + 1][j] >= n[i][j + 1])
    )
      out.push(\`-\${p[i++]}\`);
    else out.push(\`+\${q[j++]}\`);
  }
  return out.join(' ');
}`, solution: `function wordDiff(a, b) {
  const [p, q] = [a.split(' '), b.split(' ')];
  const n = Array.from({ length: p.length + 1 }, () =>
    Array(q.length + 1).fill(0),
  );
  for (let i = p.length - 1; i >= 0; i--)
    for (let j = q.length - 1; j >= 0; j--)
      n[i][j] =
        p[i] === q[j]
          ? n[i + 1][j + 1] + 1
          : Math.max(n[i + 1][j], n[i][j + 1]);
  const out = [];
  let [i, j] = [0, 0];
  while (i < p.length || j < q.length) {
    if (i < p.length && j < q.length && p[i] === q[j]) {
      out.push(p[i]);
      i++;
      j++;
    } else if (
      i < p.length &&
      (j === q.length || n[i + 1][j] >= n[i][j + 1])
    )
      out.push(\`-\${p[i++]}\`);
    else out.push(\`+\${q[j++]}\`);
  }
  return out.join(' ');
}`, test: `return jsx({"f":"wordDiff","args":["'tea is hot', 'tea is very hot'","'a b c', 'a x c'","'x', 'x'"]},["\\"tea is +very hot\\"","\\"a -b +x c\\"","\\"x\\""]);` } },
  ],
};
