export default {
  id: 'js-mh-structures',
  title: { en: 'Data structures that make programs fast', hi: 'Data structures jo programs tez banate hain' },
  blocks: [
    { en: 'A master does not write longer programs, but chooses the right structure. The same question that takes a minute with a list takes a thousandth of a second with the fitting tree. Each task here is a question that a slow solution would not survive with a million values.', hi: 'Master lambe programs nahi likhta, sahi structure chunta hai. Jo sawaal list se ek minute leta hai, sahi tree se second ka hazaarwa hissa. Yahan har task aisa sawaal hai jo million values par slow solution se nahi bachega.' },
    { exercise: { task: { en: `Write the function \`fenwickSums\`. Operations \`['add', i, x]\` and \`['sum', a, b]\` (from place a to b, both included) on \`n\` zeros. Each in O(log n): use a **Fenwick tree** (\`tree[i]\` holds the sum of the last \`i & -i\` places). Give the results of all \`sum\`.

- \`fenwickSums(5, [['add', 1, 5], ['add', 3, 2], ['sum', 0, 2], ['sum', 1, 3], ['add', 1, -5], ['sum', 0, 4]])\` → \`[5, 7, 2]\`
- \`fenwickSums(1, [['sum', 0, 0]])\` → \`[0]\``, hi: `Function \`fenwickSums\` likho. \`n\` zeros par operations \`['add', i, x]\` aur \`['sum', a, b]\` (a se b, dono shaamil). Har ek O(log n) mein: **Fenwick tree** (\`tree[i]\` mein pichhli \`i & -i\` jagahon ka jod). Saare \`sum\` ke results do.

- \`fenwickSums(5, [['add', 1, 5], ['add', 3, 2], ['sum', 0, 2], ['sum', 1, 3], ['add', 1, -5], ['sum', 0, 4]])\` → \`[5, 7, 2]\`
- \`fenwickSums(1, [['sum', 0, 0]])\` → \`[0]\`` }, starter: `function fenwickSums(n, ops) {
  
}`, solution: `function fenwickSums(n, ops) {
  const tree = Array(n + 1).fill(0);
  const add = (i, x) => {
    for (let k = i + 1; k <= n; k += k & -k) tree[k] += x;
  };
  const upTo = (i) => {
    let sum = 0;
    for (let k = i + 1; k > 0; k -= k & -k) sum += tree[k];
    return sum;
  };
  const out = [];
  for (const [kind, a, b] of ops) {
    if (kind === 'add') add(a, b);
    else out.push(upTo(b) - upTo(a - 1));
  }
  return out;
}`, test: `return jsx({"f":"fenwickSums","args":["5, [['add', 1, 5], ['add', 3, 2], ['sum', 0, 2], ['sum', 1, 3], ['add', 1, -5], ['sum', 0, 4]]","1, [['sum', 0, 0]]"]},["[5, 7, 2]","[0]"]);` } },
    { exercise: { task: { en: `Write the function \`segmentMin\`. Operations \`['set', i, x]\` and \`['min', a, b]\` on a list, each in O(log n): a **segment tree** (each node holds the smallest value of its two children). Results of all \`min\`.

- \`segmentMin([5, 2, 8, 1, 9], [['min', 0, 2], ['set', 1, 7], ['min', 0, 2], ['min', 2, 4]])\` → \`[2, 5, 1]\`
- \`segmentMin([3], [['min', 0, 0]])\` → \`[3]\``, hi: `Function \`segmentMin\` likho. List par \`['set', i, x]\` aur \`['min', a, b]\`, har ek O(log n): **segment tree** (har node apne do bachchon ki sabse chhoti value). Saare \`min\` ke results.

- \`segmentMin([5, 2, 8, 1, 9], [['min', 0, 2], ['set', 1, 7], ['min', 0, 2], ['min', 2, 4]])\` → \`[2, 5, 1]\`
- \`segmentMin([3], [['min', 0, 0]])\` → \`[3]\`` }, starter: `function segmentMin(list, ops) {
  
}`, solution: `function segmentMin(list, ops) {
  const n = list.length;
  const tree = [...Array(n).fill(0), ...list];
  for (let i = n - 1; i > 0; i--)
    tree[i] = Math.min(tree[2 * i], tree[2 * i + 1]);
  const out = [];
  for (const [kind, a, b] of ops) {
    if (kind === 'set') {
      let i = a + n;
      tree[i] = b;
      while (i > 1) {
        i >>= 1;
        tree[i] = Math.min(tree[2 * i], tree[2 * i + 1]);
      }
    } else {
      let best = Infinity;
      let from = a + n;
      let to = b + n + 1;
      while (from < to) {
        if (from % 2) best = Math.min(best, tree[from++]);
        if (to % 2) best = Math.min(best, tree[--to]);
        from >>= 1;
        to >>= 1;
      }
      out.push(best);
    }
  }
  return out;
}`, test: `return jsx({"f":"segmentMin","args":["[5, 2, 8, 1, 9], [['min', 0, 2], ['set', 1, 7], ['min', 0, 2], ['min', 2, 4]]","[3], [['min', 0, 0]]"]},["[2, 5, 1]","[3]"]);` } },
    { exercise: { task: { en: `Write the function \`friendCircles\`. People \`0 … n-1\` become friends one pair after the other. After each pair: how many separate circles are there? **Union-find** with path shortening.

- \`friendCircles(5, [[0, 1], [2, 3], [1, 0], [1, 3], [4, 0]])\` → \`[4, 3, 3, 2, 1]\`
- \`friendCircles(2, [])\` → \`[]\``, hi: `Function \`friendCircles\` likho. Log \`0 … n-1\` ek-ek pair dost bante hain. Har pair ke baad: kitne alag circles? **Union-find**, path chhota karte hue.

- \`friendCircles(5, [[0, 1], [2, 3], [1, 0], [1, 3], [4, 0]])\` → \`[4, 3, 3, 2, 1]\`
- \`friendCircles(2, [])\` → \`[]\`` }, starter: `function friendCircles(n, pairs) {
  
}`, solution: `function friendCircles(n, pairs) {
  const boss = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (boss[x] !== x) {
      boss[x] = boss[boss[x]];
      x = boss[x];
    }
    return x;
  };
  let circles = n;
  return pairs.map(([a, b]) => {
    const [x, y] = [find(a), find(b)];
    if (x !== y) {
      boss[x] = y;
      circles--;
    }
    return circles;
  });
}`, test: 'return jsx({"f":"friendCircles","args":["5, [[0, 1], [2, 3], [1, 0], [1, 3], [4, 0]]","2, []"]},["[4, 3, 3, 2, 1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`ringLog\`. A **ring buffer** with \`size\` places: \`push\` overwrites the oldest entry when it is full, and nothing is ever moved. After pushing the whole list: the contents from old to new.

- \`ringLog(3, [1, 2, 3, 4, 5])\` → \`[3, 4, 5]\`
- \`ringLog(4, ['a'])\` → \`["a"]\``, hi: `Function \`ringLog\` likho. \`size\` jagah ka **ring buffer**: bhara ho toh \`push\` sabse purani entry par likhe, kuch hilta nahi. Poori list push ke baad: purane se naye contents.

- \`ringLog(3, [1, 2, 3, 4, 5])\` → \`[3, 4, 5]\`
- \`ringLog(4, ['a'])\` → \`["a"]\`` }, starter: `function ringLog(size, list) {
  
}`, solution: `function ringLog(size, list) {
  const ring = Array(size);
  let count = 0;
  for (const x of list) ring[count++ % size] = x;
  const used = Math.min(count, size);
  return Array.from(
    { length: used },
    (_, i) => ring[(count - used + i) % size],
  );
}`, test: `return jsx({"f":"ringLog","args":["3, [1, 2, 3, 4, 5]","4, ['a']","2, []"]},["[3, 4, 5]","[\\"a\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`bloomCheck\`. A **Bloom filter** saves words in a few bits and never forgets one, but sometimes says "yes" wrongly. \`bits\` places, two addresses per word: sum of the codes \`% bits\` and sum of code · (place + 1) \`% bits\`. Add \`words\`, then test \`asked\`.

- \`bloomCheck(32, ['tea', 'cup'], ['tea', 'cup', 'milk', 'eat'])\` → \`[true, true, false, false]\`
- \`bloomCheck(8, [], ['x'])\` → \`[false]\``, hi: `Function \`bloomCheck\` likho. **Bloom filter** words ko kuch bits mein rakhta hai, kabhi bhoolta nahi, par kabhi galti se "haan". \`bits\` jagah, har word ke do address: codes ka jod \`% bits\`, aur code · (jagah + 1) ka jod \`% bits\`. \`words\` daalo, \`asked\` test karo.

- \`bloomCheck(32, ['tea', 'cup'], ['tea', 'cup', 'milk', 'eat'])\` → \`[true, true, false, false]\`
- \`bloomCheck(8, [], ['x'])\` → \`[false]\`` }, starter: `function bloomCheck(bits, words, asked) {
  
}`, solution: `function bloomCheck(bits, words, asked) {
  const places = Array(bits).fill(false);
  const addresses = (w) => {
    let a = 0;
    let b = 0;
    [...w].forEach((c, i) => {
      a += c.charCodeAt(0);
      b += c.charCodeAt(0) * (i + 1);
    });
    return [a % bits, b % bits];
  };
  for (const w of words) for (const p of addresses(w)) places[p] = true;
  return asked.map((w) => addresses(w).every((p) => places[p]));
}`, test: `return jsx({"f":"bloomCheck","args":["32, ['tea', 'cup'], ['tea', 'cup', 'milk', 'eat']","8, [], ['x']"]},["[true, true, false, false]","[false]"]);` } },
    { exercise: { task: { en: `Write the function \`lfuCache\`. A cache with \`size\` places that throws out the entry that was used **least often** (equal: the one not used for longest). Operations \`['put', k, v]\`, \`['get', k]\`; results of all \`get\` (missing: null).

- \`lfuCache(1, [['get', 'x']])\` → \`[null]\``, hi: `Function \`lfuCache\` likho. \`size\` jagah ka cache jo **sabse kam baar** use hui entry nikaale (barabar: jo sabse lambe waqt se use nahi hui). \`['put', k, v]\`, \`['get', k]\`; saare \`get\` ke results (nahi: null).

- \`lfuCache(1, [['get', 'x']])\` → \`[null]\`` }, starter: `function lfuCache(size, ops) {
  
}`, solution: `function lfuCache(size, ops) {
  const map = new Map();
  let clock = 0;
  const out = [];
  const touch = (e) => {
    e.uses++;
    e.last = clock++;
  };
  for (const [kind, key, value] of ops) {
    const found = map.get(key);
    if (kind === 'get') {
      if (found) touch(found);
      out.push(found ? found.value : null);
    } else if (found) {
      found.value = value;
      touch(found);
    } else {
      if (map.size === size) {
        const [worst] = [...map].reduce((a, b) =>
          b[1].uses < a[1].uses ||
          (b[1].uses === a[1].uses && b[1].last < a[1].last)
            ? b
            : a,
        );
        map.delete(worst);
      }
      const e = { value, uses: 0, last: 0 };
      touch(e);
      map.set(key, e);
    }
  }
  return out;
}`, test: `return jsx({"f":"lfuCache","args":["2, [['put', 'a', 1], ['put', 'b', 2], ['get', 'a'], ['put', 'c', 3], ['get', 'b'], ['get', 'a'], ['get', 'c']]","1, [['get', 'x']]"]},["[1, null, 1, 3]","[null]"]);` } },
    { exercise: { task: { en: `Write the function \`minStack\`. A stack that also knows its smallest value at any time in O(1): keep the smallest value so far with each entry. Operations \`['push', x]\`, \`['pop']\`, \`['min']\`; results of all \`min\` (empty: null).

- \`minStack([['push', 5], ['push', 2], ['push', 7], ['min'], ['pop'], ['pop'], ['min'], ['pop'], ['min']])\` → \`[2, 5, null]\`
- \`minStack([['min']])\` → \`[null]\``, hi: `Function \`minStack\` likho. Stack jo O(1) mein apni sabse chhoti value bhi jaane: har entry ke saath ab tak ka sabse chhota. \`['push', x]\`, \`['pop']\`, \`['min']\`; saare \`min\` (khaali: null).

- \`minStack([['push', 5], ['push', 2], ['push', 7], ['min'], ['pop'], ['pop'], ['min'], ['pop'], ['min']])\` → \`[2, 5, null]\`
- \`minStack([['min']])\` → \`[null]\`` }, starter: `function minStack(ops) {
  
}`, solution: `function minStack(ops) {
  const stack = [];
  const out = [];
  for (const [kind, x] of ops) {
    if (kind === 'push')
      stack.push([x, stack.length ? Math.min(x, stack.at(-1)[1]) : x]);
    else if (kind === 'pop') stack.pop();
    else out.push(stack.length ? stack.at(-1)[1] : null);
  }
  return out;
}`, test: `return jsx({"f":"minStack","args":["[['push', 5], ['push', 2], ['push', 7], ['min'], ['pop'], ['pop'], ['min'], ['pop'], ['min']]","[['min']]"]},["[2, 5, null]","[null]"]);` } },
    { exercise: { task: { en: `Write the function \`queueOfStacks\`. A queue made of two stacks only (\`push\` and \`pop\` allowed): give the order in which things come out for operations \`['in', x]\` and \`['out']\` (empty: null).

- \`queueOfStacks([['in', 1], ['in', 2], ['out'], ['in', 3], ['out'], ['out'], ['out']])\` → \`[1, 2, 3, null]\`
- \`queueOfStacks([['out']])\` → \`[null]\``, hi: `Function \`queueOfStacks\` likho. Sirf do stacks (\`push\`, \`pop\`) se queue: \`['in', x]\`, \`['out']\` ke liye nikalne ka order (khaali: null).

- \`queueOfStacks([['in', 1], ['in', 2], ['out'], ['in', 3], ['out'], ['out'], ['out']])\` → \`[1, 2, 3, null]\`
- \`queueOfStacks([['out']])\` → \`[null]\`` }, starter: `function queueOfStacks(ops) {
  
}`, solution: `function queueOfStacks(ops) {
  const front = [];
  const back = [];
  const out = [];
  for (const [kind, x] of ops) {
    if (kind === 'in') {
      back.push(x);
      continue;
    }
    if (!front.length) while (back.length) front.push(back.pop());
    out.push(front.length ? front.pop() : null);
  }
  return out;
}`, test: `return jsx({"f":"queueOfStacks","args":["[['in', 1], ['in', 2], ['out'], ['in', 3], ['out'], ['out'], ['out']]","[['out']]"]},["[1, 2, 3, null]","[null]"]);` } },
    { exercise: { task: { en: `Write the function \`sparseMax\`. Many questions, list never changes: a **sparse table** saves the biggest value of each stretch of 2, 4, 8 … places; every question is then answered with two overlapping stretches. \`[a, b]\` both included.

- \`sparseMax([3, 9, 2, 7, 5], [[0, 0], [0, 4], [2, 4], [2, 3]])\` → \`[3, 9, 7, 7]\`
- \`sparseMax([1], [[0, 0]])\` → \`[1]\``, hi: `Function \`sparseMax\` likho. Bahut sawaal, list badalti nahi: **sparse table** 2, 4, 8 … jagahon ke har tukde ki sabse badi value; har sawaal do overlapping tukdon se. \`[a, b]\` dono shaamil.

- \`sparseMax([3, 9, 2, 7, 5], [[0, 0], [0, 4], [2, 4], [2, 3]])\` → \`[3, 9, 7, 7]\`
- \`sparseMax([1], [[0, 0]])\` → \`[1]\`` }, starter: `function sparseMax(list, questions) {
  
}`, solution: `function sparseMax(list, questions) {
  const table = [list];
  for (let size = 2; size <= list.length; size *= 2) {
    const before = table.at(-1);
    table.push(
      Array.from({ length: list.length - size + 1 }, (_, i) =>
        Math.max(before[i], before[i + size / 2]),
      ),
    );
  }
  return questions.map(([a, b]) => {
    const level = 31 - Math.clz32(b - a + 1);
    return Math.max(table[level][a], table[level][b - 2 ** level + 1]);
  });
}`, test: 'return jsx({"f":"sparseMax","args":["[3, 9, 2, 7, 5], [[0, 0], [0, 4], [2, 4], [2, 3]]","[1], [[0, 0]]"]},["[3, 9, 7, 7]","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`intervalHits\`. Bookings \`[from, to)\`; for each time in \`times\`: how many are running? Sort the starts and the ends separately and search both by halving.

- \`intervalHits([[1, 5], [2, 3], [4, 8]], [0, 2, 3, 4, 8])\` → \`[0, 2, 1, 2, 0]\`
- \`intervalHits([], [1])\` → \`[0]\``, hi: `Function \`intervalHits\` likho. Bookings \`[from, to)\`; \`times\` ke har pal: kitni chal rahi? Starts aur ends alag sort karo, dono mein halving search.

- \`intervalHits([[1, 5], [2, 3], [4, 8]], [0, 2, 3, 4, 8])\` → \`[0, 2, 1, 2, 0]\`
- \`intervalHits([], [1])\` → \`[0]\`` }, starter: `function intervalHits(bookings, times) {
  
}`, solution: `function intervalHits(bookings, times) {
  const up = (a, b) => a - b;
  const starts = bookings.map((b) => b[0]).sort(up);
  const ends = bookings.map((b) => b[1]).sort(up);
  // how many values are <= x
  const count = (list, x) => {
    let low = 0;
    let high = list.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (list[middle] <= x) low = middle + 1;
      else high = middle;
    }
    return low;
  };
  return times.map((t) => count(starts, t) - count(ends, t));
}`, test: 'return jsx({"f":"intervalHits","args":["[[1, 5], [2, 3], [4, 8]], [0, 2, 3, 4, 8]","[], [1]"]},["[0, 2, 1, 2, 0]","[0]"]);' } },
    { exercise: { task: { en: `Write the function \`persistentVersions\`. Every change makes a new version, and old versions stay valid (that is how Git and undo work). Operations \`['set', version, key, value]\` build a new version on the given one (0 is empty); share everything unchanged with \`Object.create\`. Give the value of each question \`[version, key]\` (missing: null).

- \`persistentVersions([], [[0, 'x']])\` → \`[null]\``, hi: `Function \`persistentVersions\` likho. Har badlaav naya version, purane bhi valid (Git aur undo aise hi). \`['set', version, key, value]\` diye version par naya banaye (0 khaali); baaki sab \`Object.create\` se share. Har sawaal \`[version, key]\` ki value (nahi: null).

- \`persistentVersions([], [[0, 'x']])\` → \`[null]\`` }, starter: `function persistentVersions(ops, questions) {
  
}`, solution: `function persistentVersions(ops, questions) {
  const versions = [Object.create(null)];
  for (const [, version, key, value] of ops) {
    const next = Object.create(versions[version]);
    next[key] = value;
    versions.push(next);
  }
  return questions.map(([v, key]) => versions[v][key] ?? null);
}`, test: `return jsx({"f":"persistentVersions","args":["[['set', 0, 'a', 1], ['set', 1, 'b', 2], ['set', 1, 'a', 9]], [[1, 'a'], [2, 'a'], [3, 'a'], [3, 'b'], [2, 'b']]","[], [[0, 'x']]"]},["[1, 1, 9, null, 2]","[null]"]);` } },
    { exercise: { task: { en: `Write the function \`gapEditor\`. A text editor with a **gap buffer**: two stacks, left and right of the cursor. Keys: a sign is typed, \`'<'\` and \`'>'\` move, \`'#'\` deletes to the left. Give the text with \`|\` at the cursor.

- \`gapEditor('tae<<#e>a')\` → \`"eaa|e"\`
- \`gapEditor('')\` → \`"|"\``, hi: `Function \`gapEditor\` likho. **Gap buffer** wala text editor: cursor ke baayein aur daayein do stacks. Keys: sign type ho, \`'<'\` \`'>'\` hilaye, \`'#'\` baayein delete. Text do, cursor par \`|\`.

- \`gapEditor('tae<<#e>a')\` → \`"eaa|e"\`
- \`gapEditor('')\` → \`"|"\`` }, starter: `function gapEditor(keys) {
  
}`, solution: `function gapEditor(keys) {
  const left = [];
  const right = [];
  for (const k of keys) {
    if (k === '<') {
      if (left.length) right.push(left.pop());
    } else if (k === '>') {
      if (right.length) left.push(right.pop());
    } else if (k === '#') left.pop();
    else left.push(k);
  }
  return \`\${left.join('')}|\${right.toReversed().join('')}\`;
}`, test: `return jsx({"f":"gapEditor","args":["'tae<<#e>a'","''","'ab<<<<c'"]},["\\"eaa|e\\"","\\"|\\"","\\"c|ab\\""]);` } },
  ],
};
