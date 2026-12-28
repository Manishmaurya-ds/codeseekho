export default {
  id: 'js-mh-graphs',
  title: { en: 'Networks: maps, games, dependencies', hi: 'Networks: maps, games, dependencies' },
  blocks: [
    { exercise: { task: { en: `Write the function \`bridges\`. Which roads of a network are the only connection between two parts (if they break, something is cut off)? **Low-link** numbers. Pairs \`[small, big]\`, sorted.

- \`bridges(5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]])\` → \`[[1, 3], [3, 4]]\`
- \`bridges(3, [[0, 1], [1, 2], [2, 0]])\` → \`[]\``, hi: `Function \`bridges\` likho. Network ki kaunsi sadak do hisson ka akela connection hai (tooti toh kuch kat gaya)? **Low-link** numbers. Pairs \`[chhota, bada]\`, sorted.

- \`bridges(5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]])\` → \`[[1, 3], [3, 4]]\`
- \`bridges(3, [[0, 1], [1, 2], [2, 0]])\` → \`[]\`` }, starter: `function bridges(n, roads) {
  
}`, solution: `function bridges(n, roads) {
  const next = Array.from({ length: n }, () => []);
  roads.forEach(([a, b], id) => {
    next[a].push([b, id]);
    next[b].push([a, id]);
  });
  const time = Array(n).fill(-1);
  const low = Array(n).fill(0);
  let clock = 0;
  const out = [];
  function visit(x, from) {
    time[x] = low[x] = clock++;
    for (const [y, id] of next[x]) {
      if (id === from) continue;
      if (time[y] >= 0) {
        low[x] = Math.min(low[x], time[y]);
        continue;
      }
      visit(y, id);
      low[x] = Math.min(low[x], low[y]);
      if (low[y] > time[x]) out.push([Math.min(x, y), Math.max(x, y)]);
    }
  }
  for (let x = 0; x < n; x++) if (time[x] < 0) visit(x, -1);
  return out.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}`, test: 'return jsx({"f":"bridges","args":["5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]","3, [[0, 1], [1, 2], [2, 0]]"]},["[[1, 3], [3, 4]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`strongGroups\`. One-way streets: groups of places that can **all** reach each other. Each group sorted, the groups by their first place.

- \`strongGroups(5, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4]])\` → \`[[0, 1, 2], [3], [4]]\`
- \`strongGroups(2, [])\` → \`[[0], [1]]\``, hi: `Function \`strongGroups\` likho. One-way sadkein: jagahon ke groups jo **sab** ek doosre tak pahunchein. Har group sorted, groups apni pehli jagah se.

- \`strongGroups(5, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4]])\` → \`[[0, 1, 2], [3], [4]]\`
- \`strongGroups(2, [])\` → \`[[0], [1]]\`` }, starter: `function strongGroups(n, streets) {
  
}`, solution: `function strongGroups(n, streets) {
  const go = Array.from({ length: n }, () => []);
  const back = Array.from({ length: n }, () => []);
  for (const [a, b] of streets) {
    go[a].push(b);
    back[b].push(a);
  }
  const seen = new Set();
  const order = [];
  const walk = (x, map, list) => {
    if (seen.has(x)) return;
    seen.add(x);
    for (const y of map[x]) walk(y, map, list);
    list.push(x);
  };
  for (let x = 0; x < n; x++) walk(x, go, order);
  seen.clear();
  const groups = [];
  for (const x of order.reverse()) {
    if (seen.has(x)) continue;
    const group = [];
    walk(x, back, group);
    groups.push(group.sort((a, b) => a - b));
  }
  return groups.sort((a, b) => a[0] - b[0]);
}`, test: 'return jsx({"f":"strongGroups","args":["5, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4]]","2, []"]},["[[0, 1, 2], [3], [4]]","[[0], [1]]"]);' } },
    { exercise: { task: { en: `Write the function \`starRoute\`. **A\\*** on a grid (\`#\` = wall), four directions, from \`[row, column]\` to a goal: length of the shortest way, \`-1\` if none. As an estimate take the distance in rows + columns.

- \`starRoute(['..#', '.#.', '...'], [0, 0], [1, 2])\` → \`5\`
- \`starRoute(['.#.', '##.'], [0, 0], [0, 2])\` → \`-1\``, hi: `Function \`starRoute\` likho. Grid (\`#\` = deewar) par **A\\***, chaar directions, \`[row, column]\` se goal: sabse chhote raaste ki length, nahi: \`-1\`. Andaza: rows + columns ki doori.

- \`starRoute(['..#', '.#.', '...'], [0, 0], [1, 2])\` → \`5\`
- \`starRoute(['.#.', '##.'], [0, 0], [0, 2])\` → \`-1\`` }, starter: `function starRoute(map, [r0, c0], [r1, c1]) {
  
}`, solution: `function starRoute(map, [r0, c0], [r1, c1]) {
  const far = (r, c) => Math.abs(r - r1) + Math.abs(c - c1);
  const best = new Map([[\`\${r0},\${c0}\`, 0]]);
  const open = [[far(r0, c0), 0, r0, c0]];
  while (open.length) {
    open.sort((a, b) => b[0] - a[0]);
    const [, steps, r, c] = open.pop();
    if (r === r1 && c === c1) return steps;
    for (const [y, x] of [
      [r + 1, c],
      [r - 1, c],
      [r, c + 1],
      [r, c - 1],
    ]) {
      const key = \`\${y},\${x}\`;
      if (
        (map[y]?.[x] ?? '#') === '#' ||
        (best.get(key) ?? Infinity) <= steps + 1
      )
        continue;
      best.set(key, steps + 1);
      open.push([steps + 1 + far(y, x), steps + 1, y, x]);
    }
  }
  return -1;
}`, test: `return jsx({"f":"starRoute","args":["['..#', '.#.', '...'], [0, 0], [1, 2]","['.#.', '##.'], [0, 0], [0, 2]","['.'], [0, 0], [0, 0]"]},["5","-1","0"]);` } },
    { exercise: { task: { en: `Write the function \`allDistances\`. The shortest distances between **all** places at once (**Floyd-Warshall**): \`n\` places, two-way roads \`[a, b, km]\`. Table; not reachable: \`-1\`.

- \`allDistances(4, [[0, 1, 5], [1, 2, 2], [0, 2, 9]])\` → \`[[0, 5, 7, -1], [5, 0, 2, -1], [7, 2, 0, -1], [-1, -1, -1, 0]]\`
- \`allDistances(1, [])\` → \`[[0]]\``, hi: `Function \`allDistances\` likho. **Saari** jagahon ke beech sabse chhoti doori ek saath (**Floyd-Warshall**): \`n\` jagah, do-tarfa sadkein \`[a, b, km]\`. Table; pahunch nahi: \`-1\`.

- \`allDistances(4, [[0, 1, 5], [1, 2, 2], [0, 2, 9]])\` → \`[[0, 5, 7, -1], [5, 0, 2, -1], [7, 2, 0, -1], [-1, -1, -1, 0]]\`
- \`allDistances(1, [])\` → \`[[0]]\`` }, starter: `function allDistances(n, roads) {
  
}`, solution: `function allDistances(n, roads) {
  const d = Array.from({ length: n }, (_, a) =>
    Array.from({ length: n }, (_, b) => (a === b ? 0 : Infinity)),
  );
  for (const [a, b, km] of roads) {
    d[a][b] = Math.min(d[a][b], km);
    d[b][a] = Math.min(d[b][a], km);
  }
  for (let via = 0; via < n; via++) {
    for (let a = 0; a < n; a++)
      for (let b = 0; b < n; b++)
        d[a][b] = Math.min(d[a][b], d[a][via] + d[via][b]);
  }
  return d.map((r) => r.map((x) => (x === Infinity ? -1 : x)));
}`, test: 'return jsx({"f":"allDistances","args":["4, [[0, 1, 5], [1, 2, 2], [0, 2, 9]]","1, []"]},["[[0, 5, 7, -1], [5, 0, 2, -1], [7, 2, 0, -1], [-1, -1, -1, 0]]","[[0]]"]);' } },
    { exercise: { task: { en: `Write the function \`freeMoney\`. Exchange rates \`[from, to, rate]\`: is there a circle in which money becomes more (product > 1)? **Bellman-Ford** with \`-Math.log(rate)\`: a negative circle.

- \`freeMoney([['INR', 'USD', 0.012], ['USD', 'EUR', 0.9], ['EUR', 'INR', 95]])\` → \`true\`
- \`freeMoney([['A', 'B', 2], ['B', 'A', 0.5]])\` → \`false\``, hi: `Function \`freeMoney\` likho. Exchange rates \`[from, to, rate]\`: kya koi chakkar hai jisme paisa badhe (guna > 1)? \`-Math.log(rate)\` ke saath **Bellman-Ford**: negative chakkar.

- \`freeMoney([['INR', 'USD', 0.012], ['USD', 'EUR', 0.9], ['EUR', 'INR', 95]])\` → \`true\`
- \`freeMoney([['A', 'B', 2], ['B', 'A', 0.5]])\` → \`false\`` }, starter: `function freeMoney(rates) {
  
}`, solution: `function freeMoney(rates) {
  const dist = {};
  for (const [a, b] of rates) dist[a] = dist[b] = 0;
  const n = Object.keys(dist).length;
  for (let round = 0; round <= n; round++) {
    let changed = false;
    for (const [a, b, rate] of rates) {
      const d = dist[a] - Math.log(rate);
      if (d < dist[b] - 1e-9) {
        dist[b] = d;
        changed = true;
      }
    }
    if (!changed) return false;
  }
  return n > 0;
}`, test: `return jsx({"f":"freeMoney","args":["[['INR', 'USD', 0.012], ['USD', 'EUR', 0.9], ['EUR', 'INR', 95]]","[['A', 'B', 2], ['B', 'A', 0.5]]","[]"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`pipeFlow\`. How much water can flow at most from \`s\` to \`t\` through pipes \`[a, b, litres]\`? Look for a way with room again and again (**Edmonds-Karp**), and allow water to flow back.

- \`pipeFlow([['s', 'a', 10], ['s', 'b', 5], ['a', 'b', 15], ['a', 't', 5], ['b', 't', 10]], 's', 't')\` → \`15\`
- \`pipeFlow([['s', 'a', 3]], 's', 't')\` → \`0\``, hi: `Function \`pipeFlow\` likho. Pipes \`[a, b, litres]\` se \`s\` se \`t\` tak zyada se zyada kitna paani? Baar-baar jagah wala raasta dhoondho (**Edmonds-Karp**), paani wapas bhi jaa sake.

- \`pipeFlow([['s', 'a', 10], ['s', 'b', 5], ['a', 'b', 15], ['a', 't', 5], ['b', 't', 10]], 's', 't')\` → \`15\`
- \`pipeFlow([['s', 'a', 3]], 's', 't')\` → \`0\`` }, starter: `function pipeFlow(pipes, s, t) {
  
}`, solution: `function pipeFlow(pipes, s, t) {
  const room = {};
  for (const [a, b, x] of pipes) {
    (room[a] ??= {})[b] = (room[a][b] ?? 0) + x;
    (room[b] ??= {})[a] ??= 0;
  }
  let total = 0;
  for (;;) {
    const from = new Map([[s, null]]);
    const queue = [s];
    while (queue.length && !from.has(t)) {
      const x = queue.shift();
      for (const [y, free] of Object.entries(room[x] ?? {})) {
        if (free > 0 && !from.has(y)) {
          from.set(y, x);
          queue.push(y);
        }
      }
    }
    if (!from.has(t)) return total;
    let least = Infinity;
    for (let y = t; from.get(y) !== null; y = from.get(y))
      least = Math.min(least, room[from.get(y)][y]);
    for (let y = t; from.get(y) !== null; y = from.get(y)) {
      room[from.get(y)][y] -= least;
      room[y][from.get(y)] += least;
    }
    total += least;
  }
}`, test: `return jsx({"f":"pipeFlow","args":["[['s', 'a', 10], ['s', 'b', 5], ['a', 'b', 15], ['a', 't', 5], ['b', 't', 10]], 's', 't'","[['s', 'a', 3]], 's', 't'"]},["15","0"]);` } },
    { exercise: { task: { en: `Write the function \`mostPairs\`. Who can do which job? \`{ Mia: ['cook', 'drive'], … }\`. How many people can get a job at the same time (one each)?

- \`mostPairs({ A: ['x', 'y'], B: ['x'], C: ['y'] })\` → \`2\`
- \`mostPairs({ A: ['x'], B: ['y'] })\` → \`2\``, hi: `Function \`mostPairs\` likho. Kaun kaunsa kaam? \`{ Mia: ['cook', 'drive'], … }\`. Ek saath kitne logon ko kaam (ek-ek)?

- \`mostPairs({ A: ['x', 'y'], B: ['x'], C: ['y'] })\` → \`2\`
- \`mostPairs({ A: ['x'], B: ['y'] })\` → \`2\`` }, starter: `function mostPairs(can) {
  
}`, solution: `function mostPairs(can) {
  const taken = new Map();
  const find = (person, seen) => {
    for (const job of can[person]) {
      if (seen.has(job)) continue;
      seen.add(job);
      if (!taken.has(job) || find(taken.get(job), seen)) {
        taken.set(job, person);
        return true;
      }
    }
    return false;
  };
  return Object.keys(can).filter((p) => find(p, new Set())).length;
}`, test: `return jsx({"f":"mostPairs","args":["{ A: ['x', 'y'], B: ['x'], C: ['y'] }","{ A: ['x'], B: ['y'] }","{}"]},["2","2","0"]);` } },
    { exercise: { task: { en: `Write the function \`stableMatch\`. Students and colleges with lists of wishes: a **stable** solution (nobody would rather swap): students ask in the order of their wishes, a college keeps the one it likes best. Object student → college.

- \`stableMatch({ a: ['X', 'Y'], b: ['X', 'Y'] }, { X: ['b', 'a'], Y: ['a', 'b'] })\` → \`{ a: "Y", b: "X" }\`
- \`stableMatch({ a: ['X'] }, { X: ['a'] })\` → \`{ a: "X" }\``, hi: `Function \`stableMatch\` likho. Students aur colleges ki wish lists: **stable** hal (koi adla-badli na chaahe): students apne order mein poochhein, college sabse pasand rakhe. Object student → college.

- \`stableMatch({ a: ['X', 'Y'], b: ['X', 'Y'] }, { X: ['b', 'a'], Y: ['a', 'b'] })\` → \`{ a: "Y", b: "X" }\`
- \`stableMatch({ a: ['X'] }, { X: ['a'] })\` → \`{ a: "X" }\`` }, starter: `function stableMatch(students, colleges) {
  
}`, solution: `function stableMatch(students, colleges) {
  const has = {};
  const next = {};
  const free = Object.keys(students);
  while (free.length) {
    const s = free.shift();
    next[s] ??= 0;
    const c = students[s][next[s]++];
    if (c === undefined) continue;
    const rank = (x) => colleges[c].indexOf(x);
    if (has[c] === undefined) has[c] = s;
    else if (rank(s) < rank(has[c])) {
      free.push(has[c]);
      has[c] = s;
    } else free.push(s);
  }
  return Object.fromEntries(
    Object.entries(has)
      .map(([c, s]) => [s, c])
      .sort(),
  );
}`, test: `return jsx({"f":"stableMatch","args":["{ a: ['X', 'Y'], b: ['X', 'Y'] }, { X: ['b', 'a'], Y: ['a', 'b'] }","{ a: ['X'] }, { X: ['a'] }"]},["{ a: \\"Y\\", b: \\"X\\" }","{ a: \\"X\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`eulerTrail\`. Draw a figure without lifting the pencil and without a line twice: is it possible? At most two points with an odd number of lines, and all lines connected.

- \`eulerTrail([[0, 1], [1, 2], [2, 0]])\` → \`true\`
- \`eulerTrail([[0, 1], [0, 2], [0, 3]])\` → \`false\``, hi: `Function \`eulerTrail\` likho. Pencil uthaaye bina aur koi line do baar khinche bina figure: ho sakta? Zyada se zyada do points par odd lines, aur saari lines judi.

- \`eulerTrail([[0, 1], [1, 2], [2, 0]])\` → \`true\`
- \`eulerTrail([[0, 1], [0, 2], [0, 3]])\` → \`false\`` }, starter: `function eulerTrail(lines) {
  
}`, solution: `function eulerTrail(lines) {
  const next = new Map();
  for (const [a, b] of lines) {
    next.set(a, [...(next.get(a) ?? []), b]);
    next.set(b, [...(next.get(b) ?? []), a]);
  }
  if ([...next.values()].filter((l) => l.length % 2).length > 2)
    return false;
  const seen = new Set();
  const walk = (x) => {
    if (seen.has(x)) return;
    seen.add(x);
    next.get(x).forEach(walk);
  };
  if (lines.length) walk(lines[0][0]);
  return seen.size === next.size;
}`, test: 'return jsx({"f":"eulerTrail","args":["[[0, 1], [1, 2], [2, 0]]","[[0, 1], [0, 2], [0, 3]]","[[0, 1], [2, 3]]"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`colorMap\`. Give neighbouring countries different colours (0, 1, 2 …) with as few colours as possible. How many colours are needed? Try 1, 2, 3 … with backtracking.

- \`colorMap(4, [[0, 1], [1, 2], [2, 0], [2, 3]])\` → \`3\`
- \`colorMap(3, [])\` → \`1\``, hi: `Function \`colorMap\` likho. Padosi deshon ko alag rang (0, 1, 2 …), kam se kam rang. Kitne chahiye? 1, 2, 3 … backtracking se try.

- \`colorMap(4, [[0, 1], [1, 2], [2, 0], [2, 3]])\` → \`3\`
- \`colorMap(3, [])\` → \`1\`` }, starter: `function colorMap(n, borders) {
  
}`, solution: `function colorMap(n, borders) {
  const color = Array(n).fill(-1);
  const fits = (x, c) =>
    borders.every(
      ([a, b]) =>
        !((a === x && color[b] === c) || (b === x && color[a] === c)),
    );
  const fill = (x, colors) => {
    if (x === n) return true;
    for (let c = 0; c < colors; c++) {
      if (!fits(x, c)) continue;
      color[x] = c;
      if (fill(x + 1, colors)) return true;
      color[x] = -1;
    }
    return false;
  };
  let colors = 0;
  while (!fill(0, colors)) colors++;
  return colors;
}`, test: 'return jsx({"f":"colorMap","args":["4, [[0, 1], [1, 2], [2, 0], [2, 3]]","3, []","4, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]"]},["3","1","4"]);' } },
    { exercise: { task: { en: `Write the function \`shortestTour\`. Visit all places once and return: the shortest round trip through a distance table (start 0). For up to 12 places with **bit masks**: best way to a set of places that ends at one of them.

- \`shortestTour([[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]])\` → \`80\`
- \`shortestTour([[0, 7], [7, 0]])\` → \`14\``, hi: `Function \`shortestTour\` likho. Saari jagah ek-ek baar, phir wapas: distance table se sabse chhota round trip (start 0). 12 jagah tak **bit masks**: jagahon ke set tak ka best raasta jo ek par khatam.

- \`shortestTour([[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]])\` → \`80\`
- \`shortestTour([[0, 7], [7, 0]])\` → \`14\`` }, starter: `function shortestTour(d) {
  
}`, solution: `function shortestTour(d) {
  const n = d.length;
  const all = 1 << n;
  const best = Array.from({ length: all }, () => Array(n).fill(Infinity));
  best[1][0] = 0;
  for (let mask = 1; mask < all; mask += 2) {
    for (let last = 0; last < n; last++) {
      if (best[mask][last] === Infinity) continue;
      for (let next = 1; next < n; next++) {
        if (mask & (1 << next)) continue;
        const with2 = mask + (1 << next);
        best[with2][next] = Math.min(
          best[with2][next],
          best[mask][last] + d[last][next],
        );
      }
    }
  }
  return n === 1
    ? 0
    : Math.min(...best[all - 1].map((x, last) => x + d[last][0]));
}`, test: 'return jsx({"f":"shortestTour","args":["[[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]","[[0, 7], [7, 0]]","[[0]]"]},["80","14","0"]);' } },
    { exercise: { task: { en: `Write the function \`earliestFinish\`. Tasks \`{ name: [days, after…] }\`: when is each finished at the earliest, if everything possible runs at the same time? Object with days.

- \`earliestFinish({ plan: [2], build: [5, 'plan'], paint: [1, 'build'], garden: [3, 'plan'] })\` → \`{ plan: 2, build: 7, paint: 8, garden: 5 }\`
- \`earliestFinish({ a: [1] })\` → \`{ a: 1 }\``, hi: `Function \`earliestFinish\` likho. Tasks \`{ name: [days, after…] }\`: sab kuch saath chale toh har ek jaldi se jaldi kab khatam? Object.

- \`earliestFinish({ plan: [2], build: [5, 'plan'], paint: [1, 'build'], garden: [3, 'plan'] })\` → \`{ plan: 2, build: 7, paint: 8, garden: 5 }\`
- \`earliestFinish({ a: [1] })\` → \`{ a: 1 }\`` }, starter: `function earliestFinish(tasks) {
  
}`, solution: `function earliestFinish(tasks) {
  const done = {};
  const end = (name) => {
    const [days, ...after] = tasks[name];
    return (done[name] ??= days + Math.max(0, ...after.map(end)));
  };
  for (const name of Object.keys(tasks)) end(name);
  return done;
}`, test: `return jsx({"f":"earliestFinish","args":["{ plan: [2], build: [5, 'plan'], paint: [1, 'build'], garden: [3, 'plan'] }","{ a: [1] }"]},[["{ plan: 2, build: 7, paint: 8, garden: 5 }","{ build: 7, garden: 5, paint: 8, plan: 2 }"],"{ a: 1 }"]);` } },
    { exercise: { task: { en: `Write the function \`criticalPath\`. The same tasks: which ones must **not** be late, otherwise everything is late (the critical path)? In the order of \`tasks\`.

- \`criticalPath({ plan: [2], build: [5, 'plan'], paint: [1, 'build'], garden: [3, 'plan'] })\` → \`["plan", "build", "paint"]\`
- \`criticalPath({ a: [1], b: [1] })\` → \`["a", "b"]\``, hi: `Function \`criticalPath\` likho. Wahi tasks: kaunse late **nahi** ho sakte, warna sab late (critical path)? \`tasks\` ke order mein.

- \`criticalPath({ plan: [2], build: [5, 'plan'], paint: [1, 'build'], garden: [3, 'plan'] })\` → \`["plan", "build", "paint"]\`
- \`criticalPath({ a: [1], b: [1] })\` → \`["a", "b"]\`` }, starter: `function criticalPath(tasks) {
  
}`, solution: `function criticalPath(tasks) {
  const memo = {};
  const end = (n) =>
    (memo[n] ??= tasks[n][0] + Math.max(0, ...tasks[n].slice(1).map(end)));
  const names = Object.keys(tasks);
  const total = Math.max(...names.map(end));
  const latest = Object.fromEntries(names.map((n) => [n, total]));
  for (const n of names.toSorted((a, b) => end(b) - end(a))) {
    for (const before of tasks[n].slice(1))
      latest[before] = Math.min(latest[before], latest[n] - tasks[n][0]);
  }
  return names.filter((n) => latest[n] === end(n));
}`, test: `return jsx({"f":"criticalPath","args":["{ plan: [2], build: [5, 'plan'], paint: [1, 'build'], garden: [3, 'plan'] }","{ a: [1], b: [1] }"]},["[\\"plan\\", \\"build\\", \\"paint\\"]","[\\"a\\", \\"b\\"]"]);` } },
  ],
};
