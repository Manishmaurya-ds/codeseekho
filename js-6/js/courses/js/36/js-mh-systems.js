export default {
  id: 'js-mh-systems',
  title: { en: 'Think in systems: what big programs do inside', hi: 'Systems mein socho: bade programs andar kya karte hain' },
  blocks: [
    { exercise: { task: { en: `Write the function \`hashRing\`. **Consistent hashing**: servers and keys sit on a circle of 360 degrees; a key belongs to the next server clockwise (same place counts). Servers \`{ name: degree }\`, keys as degrees. If a server fails, only its keys move.

- \`hashRing({ A: 90, B: 200, C: 330 }, [10, 90, 91, 250, 350])\` → \`["A", "A", "B", "C", "A"]\`
- \`hashRing({ X: 5 }, [6])\` → \`["X"]\``, hi: `Function \`hashRing\` likho. **Consistent hashing**: servers aur keys 360 degree ke circle par; key ghadi ki disha mein agle server ki (same jagah bhi). Servers \`{ name: degree }\`, keys degrees. Server fail ho toh sirf uski keys hilti hain.

- \`hashRing({ A: 90, B: 200, C: 330 }, [10, 90, 91, 250, 350])\` → \`["A", "A", "B", "C", "A"]\`
- \`hashRing({ X: 5 }, [6])\` → \`["X"]\`` }, starter: `function hashRing(servers, keys) {
  
}`, solution: `function hashRing(servers, keys) {
  const sorted = Object.entries(servers).sort((a, b) => a[1] - b[1]);
  return keys.map(
    (k) => (sorted.find(([, at]) => at >= k) ?? sorted[0])[0],
  );
}`, test: 'return jsx({"f":"hashRing","args":["{ A: 90, B: 200, C: 330 }, [10, 90, 91, 250, 350]","{ X: 5 }, [6]"]},["[\\"A\\", \\"A\\", \\"B\\", \\"C\\", \\"A\\"]","[\\"X\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`vectorClock\`. Two computers change the same document. Each keeps a counter per computer: \`{ A: 2, B: 1 }\`. Which version is newer: \`'first'\`, \`'second'\`, \`'same'\`, or \`'conflict'\` (each knows something the other does not)?

- \`vectorClock({ A: 2, B: 1 }, { A: 1, B: 1 })\` → \`"first"\`
- \`vectorClock({ A: 1 }, { B: 1 })\` → \`"conflict"\``, hi: `Function \`vectorClock\` likho. Do computers ek hi document badalte hain. Har ek har computer ka counter rakhta hai: \`{ A: 2, B: 1 }\`. Kaunsa naya: \`'first'\`, \`'second'\`, \`'same'\`, ya \`'conflict'\` (dono kuch alag jaante hain)?

- \`vectorClock({ A: 2, B: 1 }, { A: 1, B: 1 })\` → \`"first"\`
- \`vectorClock({ A: 1 }, { B: 1 })\` → \`"conflict"\`` }, starter: `function vectorClock(a, b) {
  
}`, solution: `function vectorClock(a, b) {
  const all = [...new Set([...Object.keys(a), ...Object.keys(b)])];
  const more = all.some((k) => (a[k] ?? 0) > (b[k] ?? 0));
  const less = all.some((k) => (a[k] ?? 0) < (b[k] ?? 0));
  return more && less
    ? 'conflict'
    : more
      ? 'first'
      : less
        ? 'second'
        : 'same';
}`, test: 'return jsx({"f":"vectorClock","args":["{ A: 2, B: 1 }, { A: 1, B: 1 }","{ A: 1 }, { B: 1 }","{ A: 1 }, { A: 1, C: 3 }","{}, {}"]},["\\"first\\"","\\"conflict\\"","\\"second\\"","\\"same\\""]);' } },
    { exercise: { task: { en: `Write the function \`transformEdits\`. Two people type in the same text at the same moment (**operational transformation**). Two insertions \`{ at, text }\` were made on the same \`start\`. First comes \`a\`; move \`b\` so that both intentions stay (same place: \`b\` behind \`a\`). The final text.

- \`transformEdits('tea', { at: 0, text: 'hot ' }, { at: 3, text: '!' })\` → \`"hot tea!"\`
- \`transformEdits('x', { at: 1, text: 'a' }, { at: 1, text: 'b' })\` → \`"xab"\``, hi: `Function \`transformEdits\` likho. Do log ek hi text mein ek saath type karte hain (**operational transformation**). Dono insertions \`{ at, text }\` same \`start\` par bani. Pehle \`a\`; \`b\` ko aise hilao ki dono ka iraada bache (same jagah: \`b\` \`a\` ke peeche). Final text.

- \`transformEdits('tea', { at: 0, text: 'hot ' }, { at: 3, text: '!' })\` → \`"hot tea!"\`
- \`transformEdits('x', { at: 1, text: 'a' }, { at: 1, text: 'b' })\` → \`"xab"\`` }, starter: `function transformEdits(start, a, b) {
  
}`, solution: `function transformEdits(start, a, b) {
  const insert = (t, { at, text }) => t.slice(0, at) + text + t.slice(at);
  const moved = {
    at: b.at >= a.at ? b.at + a.text.length : b.at,
    text: b.text,
  };
  return insert(insert(start, a), moved);
}`, test: `return jsx({"f":"transformEdits","args":["'tea', { at: 0, text: 'hot ' }, { at: 3, text: '!' }","'x', { at: 1, text: 'a' }, { at: 1, text: 'b' }","'abc', { at: 3, text: 'd' }, { at: 0, text: '_' }"]},["\\"hot tea!\\"","\\"xab\\"","\\"_abcd\\""]);` } },
    { exercise: { task: { en: `Write the function \`mvccRead\`. A database keeps every version: \`[key, value, from]\` (valid from transaction number \`from\`). A reader who began at number \`at\` sees only the state of that time. Value or null.

- \`mvccRead([['a', 1, 1], ['a', 2, 5], ['b', 9, 3]], 'a', 4)\` → \`1\`
- \`mvccRead([['a', 1, 1], ['a', 2, 5]], 'a', 5)\` → \`2\``, hi: `Function \`mvccRead\` likho. Database har version rakhta hai: \`[key, value, from]\` (transaction number \`from\` se valid). Number \`at\` par shuru hua reader sirf us waqt ki haalat dekhta hai. Value ya null.

- \`mvccRead([['a', 1, 1], ['a', 2, 5], ['b', 9, 3]], 'a', 4)\` → \`1\`
- \`mvccRead([['a', 1, 1], ['a', 2, 5]], 'a', 5)\` → \`2\`` }, starter: `function mvccRead(versions, key, at) {
  
}`, solution: `function mvccRead(versions, key, at) {
  const fitting = versions.filter(([k, , from]) => k === key && from <= at);
  return fitting.length
    ? fitting.reduce((a, b) => (b[2] > a[2] ? b : a))[1]
    : null;
}`, test: `return jsx({"f":"mvccRead","args":["[['a', 1, 1], ['a', 2, 5], ['b', 9, 3]], 'a', 4","[['a', 1, 1], ['a', 2, 5]], 'a', 5","[], 'x', 1"]},["1","2","null"]);` } },
    { exercise: { task: { en: `Write the function \`journalReplay\`. A database writes everything into a log first. After a crash: replay only the changes of transactions that were finished with \`commit\`. Lines \`'begin 1'\`, \`'set 1 a 5'\`, \`'commit 1'\`.

- \`journalReplay(['begin 1', 'set 1 a 5', 'begin 2', 'set 2 a 9', 'set 1 b 7', 'commit 1'])\` → \`{ a: 5, b: 7 }\`
- \`journalReplay([])\` → \`{}\``, hi: `Function \`journalReplay\` likho. Database pehle sab log mein likhta hai. Crash ke baad: sirf unhi transactions ke badlaav jo \`commit\` hue. Lines \`'begin 1'\`, \`'set 1 a 5'\`, \`'commit 1'\`.

- \`journalReplay(['begin 1', 'set 1 a 5', 'begin 2', 'set 2 a 9', 'set 1 b 7', 'commit 1'])\` → \`{ a: 5, b: 7 }\`
- \`journalReplay([])\` → \`{}\`` }, starter: `function journalReplay(lines) {
  
}`, solution: `function journalReplay(lines) {
  const parts = lines.map((l) => l.split(' '));
  const done = new Set(
    parts.filter((p) => p[0] === 'commit').map((p) => p[1]),
  );
  const data = {};
  for (const [kind, id, key, value] of parts)
    if (kind === 'set' && done.has(id)) data[key] = Number(value);
  return data;
}`, test: `return jsx({"f":"journalReplay","args":["['begin 1', 'set 1 a 5', 'begin 2', 'set 2 a 9', 'set 1 b 7', 'commit 1']","[]"]},["{ a: 5, b: 7 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`garbage\`. The **mark and sweep** of a JavaScript engine: objects and what they point to, plus the roots. Which are never reached and can be thrown away? Sorted. (A circle does not save them.)

- \`garbage({ a: ['b'], b: [], c: ['d'], d: ['c'] }, ['a'])\` → \`["c", "d"]\`
- \`garbage({ x: [] }, [])\` → \`["x"]\``, hi: `Function \`garbage\` likho. JavaScript engine ka **mark and sweep**: objects aur wo kise point karte hain, plus roots. Kaun kabhi nahi milte aur phenke ja sakte hain? Sorted. (Chakkar unhe nahi bachata.)

- \`garbage({ a: ['b'], b: [], c: ['d'], d: ['c'] }, ['a'])\` → \`["c", "d"]\`
- \`garbage({ x: [] }, [])\` → \`["x"]\`` }, starter: `function garbage(points, roots) {
  
}`, solution: `function garbage(points, roots) {
  const alive = new Set();
  const stack = [...roots];
  while (stack.length) {
    const x = stack.pop();
    if (alive.has(x)) continue;
    alive.add(x);
    stack.push(...points[x]);
  }
  return Object.keys(points)
    .filter((k) => !alive.has(k))
    .sort();
}`, test: `return jsx({"f":"garbage","args":["{ a: ['b'], b: [], c: ['d'], d: ['c'] }, ['a']","{ x: [] }, []"]},["[\\"c\\", \\"d\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`eventLoopOrder\`. Simulate the event loop: lines \`['log', x]\`, \`['timeout', x]\`, \`['micro', x]\`. First all logs, then the microtasks, then the timeouts, each in its order. Now the difficulty: \`['timeout', x, 'micro', y]\` starts a microtask when it runs, and this comes **before** the next timeout.

- \`eventLoopOrder([['timeout', 1], ['micro', 2], ['log', 3]])\` → \`[3, 2, 1]\`
- \`eventLoopOrder([['timeout', 'a', 'micro', 'b'], ['timeout', 'c'], ['micro', 'd']])\` → \`["d", "a", "b", "c"]\``, hi: `Function \`eventLoopOrder\` likho. Event loop simulate karo: \`['log', x]\`, \`['timeout', x]\`, \`['micro', x]\`. Pehle logs, phir microtasks, phir timeouts. Mushkil: \`['timeout', x, 'micro', y]\` chalte waqt microtask shuru karta hai, jo **agle timeout se pehle** aata hai.

- \`eventLoopOrder([['timeout', 1], ['micro', 2], ['log', 3]])\` → \`[3, 2, 1]\`
- \`eventLoopOrder([['timeout', 'a', 'micro', 'b'], ['timeout', 'c'], ['micro', 'd']])\` → \`["d", "a", "b", "c"]\`` }, starter: `function eventLoopOrder(lines) {
  
}`, solution: `function eventLoopOrder(lines) {
  const out = [];
  const micro = [];
  const later = [];
  for (const [kind, x, , inner] of lines) {
    if (kind === 'log') out.push(x);
    else if (kind === 'micro') micro.push(x);
    else later.push([x, inner]);
  }
  out.push(...micro);
  for (const [x, inner] of later) {
    out.push(x);
    if (inner !== undefined) out.push(inner);
  }
  return out;
}`, test: `return jsx({"f":"eventLoopOrder","args":["[['timeout', 1], ['micro', 2], ['log', 3]]","[['timeout', 'a', 'micro', 'b'], ['timeout', 'c'], ['micro', 'd']]"]},["[3, 2, 1]","[\\"d\\", \\"a\\", \\"b\\", \\"c\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`raftVote\`. Three or more servers elect a leader. A candidate wins with **more than half** of all \`n\` votes (missing answers count as "no"). With \`n\` servers: how many may fail so that an election is still possible? \`[wins, mayFail]\`

- \`raftVote(5, 3)\` → \`[true, 2]\`
- \`raftVote(4, 2)\` → \`[false, 1]\``, hi: `Function \`raftVote\` likho. Teen ya zyada servers leader chunte hain. Candidate **aadhe se zyada** \`n\` votes se jeete (jawab nahi = "no"). \`n\` servers mein kitne fail ho sakte hain ki election phir bhi ho? \`[wins, mayFail]\`

- \`raftVote(5, 3)\` → \`[true, 2]\`
- \`raftVote(4, 2)\` → \`[false, 1]\`` }, starter: `function raftVote(n, votes) {
  
}`, solution: `function raftVote(n, votes) {
  return [votes > n / 2, Math.ceil(n / 2) - 1];
}`, test: 'return jsx({"f":"raftVote","args":["5, 3","4, 2","3, 2"]},["[true, 2]","[false, 1]","[true, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`packBits\`. Save flags in as few bytes as possible: a list of true/false into bytes, the first one in the highest bit, missing ones 0.

- \`packBits([true, false, false, false, false, false, false, true, true])\` → \`[129, 128]\`
- \`packBits([])\` → \`[]\``, hi: `Function \`packBits\` likho. Flags ko kam se kam bytes mein: true/false ki list bytes mein, pehla sabse upar wale bit mein, missing 0.

- \`packBits([true, false, false, false, false, false, false, true, true])\` → \`[129, 128]\`
- \`packBits([])\` → \`[]\`` }, starter: `function packBits(flags) {
  
}`, solution: `function packBits(flags) {
  const out = Array(Math.ceil(flags.length / 8)).fill(0);
  flags.forEach((f, i) => {
    if (f) out[i >> 3] += 128 >> (i % 8);
  });
  return out;
}`, test: 'return jsx({"f":"packBits","args":["[true, false, false, false, false, false, false, true, true]","[]"]},["[129, 128]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`varintBytes\`. Small numbers in few bytes (this is how network formats save space): 7 bits per byte, lowest first, the highest bit says "more follows".

- \`varintBytes(5)\` → \`[5]\`
- \`varintBytes(300)\` → \`[172, 2]\``, hi: `Function \`varintBytes\` likho. Chhote numbers kam bytes mein (network formats aise jagah bachate hain): har byte 7 bits, sabse neeche wale pehle, sabse upar ka bit "aur hai".

- \`varintBytes(5)\` → \`[5]\`
- \`varintBytes(300)\` → \`[172, 2]\`` }, starter: `function varintBytes(n) {
  
}`, solution: `function varintBytes(n) {
  const out = [];
  do {
    const low = n % 128;
    n = Math.floor(n / 128);
    out.push(n ? low + 128 : low);
  } while (n);
  return out;
}`, test: 'return jsx({"f":"varintBytes","args":["5","300","0","16384"]},["[5]","[172, 2]","[0]","[128, 128, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`deltaPack\`. Sensor values change little: save the first one and then only the differences; and back. Give \`[packed, unpacked]\`.

- \`deltaPack([1000, 1002, 1001, 1005])\` → \`[[1000, 2, -1, 4], [1000, 1002, 1001, 1005]]\`
- \`deltaPack([7])\` → \`[[7], [7]]\``, hi: `Function \`deltaPack\` likho. Sensor values kam badalti hain: pehli save karo, phir sirf fark; aur wapas. \`[packed, unpacked]\` do.

- \`deltaPack([1000, 1002, 1001, 1005])\` → \`[[1000, 2, -1, 4], [1000, 1002, 1001, 1005]]\`
- \`deltaPack([7])\` → \`[[7], [7]]\`` }, starter: `function deltaPack(list) {
  
}`, solution: `function deltaPack(list) {
  const packed = list.map((x, i) => (i ? x - list[i - 1] : x));
  let sum = 0;
  return [packed, packed.map((d) => (sum += d))];
}`, test: 'return jsx({"f":"deltaPack","args":["[1000, 1002, 1001, 1005]","[7]","[]"]},["[[1000, 2, -1, 4], [1000, 1002, 1001, 1005]]","[[7], [7]]","[[], []]"]);' } },
    { exercise: { task: { en: `Write the function \`schedulerRR\`. **Round robin**: programs \`{ name, need }\` get \`slice\` milliseconds in turn until they are finished. When (ms) is each finished?

- \`schedulerRR([{ name: 'A', need: 5 }, { name: 'B', need: 3 }, { name: 'C', need: 1 }], 2)\` → \`{ C: 5, B: 8, A: 9 }\`
- \`schedulerRR([{ name: 'X', need: 9 }], 4)\` → \`{ X: 9 }\``, hi: `Function \`schedulerRR\` likho. **Round robin**: programs \`{ name, need }\` ko baari-baari \`slice\` milliseconds, jab tak khatam. Har ek kab (ms) khatam?

- \`schedulerRR([{ name: 'A', need: 5 }, { name: 'B', need: 3 }, { name: 'C', need: 1 }], 2)\` → \`{ C: 5, B: 8, A: 9 }\`
- \`schedulerRR([{ name: 'X', need: 9 }], 4)\` → \`{ X: 9 }\`` }, starter: `function schedulerRR(programs, slice) {
  
}`, solution: `function schedulerRR(programs, slice) {
  const queue = programs.map((p) => ({ ...p }));
  const done = {};
  let time = 0;
  while (queue.length) {
    const p = queue.shift();
    const run = Math.min(slice, p.need);
    time += run;
    p.need -= run;
    if (p.need) queue.push(p);
    else done[p.name] = time;
  }
  return done;
}`, test: `return jsx({"f":"schedulerRR","args":["[{ name: 'A', need: 5 }, { name: 'B', need: 3 }, { name: 'C', need: 1 }], 2","[{ name: 'X', need: 9 }], 4"]},[["{ C: 5, B: 8, A: 9 }","{ A: 9, B: 8, C: 5 }"],"{ X: 9 }"]);` } },
    { exercise: { task: { en: `Write the function \`deadlock\`. Program A waits for something that B holds, B for something of A: nothing moves any more. \`waits\` = \`{ A: 'B', B: 'A', C: 'A' }\` (who waits for whom). Which programs stand in the circle? Sorted; none: \`[]\`.

- \`deadlock({ A: 'B', B: 'A', C: 'A' })\` → \`["A", "B"]\`
- \`deadlock({ A: 'B' })\` → \`[]\``, hi: `Function \`deadlock\` likho. A us cheez ka intezaar karta hai jo B ke paas, B A ki: sab ruk gaya. \`waits\` = \`{ A: 'B', B: 'A', C: 'A' }\`. Chakkar mein kaun? Sorted; koi nahi: \`[]\`.

- \`deadlock({ A: 'B', B: 'A', C: 'A' })\` → \`["A", "B"]\`
- \`deadlock({ A: 'B' })\` → \`[]\`` }, starter: `function deadlock(waits) {
  
}`, solution: `function deadlock(waits) {
  return Object.keys(waits)
    .filter((start) => {
      let x = waits[start];
      for (
        let i = 0;
        x !== undefined && i < Object.keys(waits).length;
        i++
      ) {
        if (x === start) return true;
        x = waits[x];
      }
      return false;
    })
    .sort();
}`, test: `return jsx({"f":"deadlock","args":["{ A: 'B', B: 'A', C: 'A' }","{ A: 'B' }","{ X: 'X' }"]},["[\\"A\\", \\"B\\"]","[]","[\\"X\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`pageFaults\`. Memory has room for \`size\` pages; the one unused for longest goes out (LRU). How often must a page be loaded?

- \`pageFaults([1, 2, 3, 1, 4, 1, 2], 3)\` → \`5\`
- \`pageFaults([1, 1, 1], 1)\` → \`1\``, hi: `Function \`pageFaults\` likho. Memory mein \`size\` pages ki jagah; sabse lambe waqt se unused bahar (LRU). Kitni baar page load?

- \`pageFaults([1, 2, 3, 1, 4, 1, 2], 3)\` → \`5\`
- \`pageFaults([1, 1, 1], 1)\` → \`1\`` }, starter: `function pageFaults(pages, size) {
  
}`, solution: `function pageFaults(pages, size) {
  const memory = new Set();
  let faults = 0;
  for (const p of pages) {
    if (!memory.delete(p)) {
      faults++;
      if (memory.size === size) memory.delete(memory.values().next().value);
    }
    memory.add(p);
  }
  return faults;
}`, test: 'return jsx({"f":"pageFaults","args":["[1, 2, 3, 1, 4, 1, 2], 3","[1, 1, 1], 1","[], 2"]},["5","1","0"]);' } },
  ],
};
