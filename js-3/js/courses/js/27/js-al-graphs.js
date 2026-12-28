export default {
  id: 'js-al-graphs',
  title: { en: 'Graphs: networks, ways, maps', hi: 'Graphs: networks, raaste, maps' },
  blocks: [
    { en: `Cities and roads, friends, links, tasks that need each other: **graphs**. Written as an object \`{ A: ['B', 'C'] }\` or, with lengths, \`{ A: { B: 5 } }\`. A grid is a graph, too: each field knows its neighbours.

- **BFS** (breadth first, queue): the shortest way if every step counts the same
- **DFS** (depth first, recursion): reach everything, find circles, islands
- **Dijkstra** (always take the nearest one): the shortest way with lengths
- **Topological order**: what must be done first?
- **Union-Find**: do two things belong to the same group?`, hi: `Cities aur roads, dost, links, ek doosre par nirbhar tasks: **graphs**. Object \`{ A: ['B', 'C'] }\` mein, lambai ke saath \`{ A: { B: 5 } }\`. Grid bhi graph hai: har field apne padosi jaanta hai.

- **BFS** (breadth first, queue): har step barabar ho toh sabse chhota raasta
- **DFS** (depth first, recursion): sab tak pahuncho, circles, islands
- **Dijkstra** (hamesha sabse paas wala): lambai ke saath sabse chhota raasta
- **Topological order**: pehle kya karna hai?
- **Union-Find**: kya do cheezein same group mein?` },
    { title: { en: 'The shortest way with BFS', hi: 'BFS se sabse chhota raasta' }, code: `const roads = { Pune: ['Goa', 'Surat'], Goa: ['Pune', 'Mysuru'], Surat: ['Pune', 'Delhi'], Mysuru: ['Goa'], Delhi: ['Surat'] };
function way(from, to) {
  const before = new Map([[from, null]]);
  const queue = [from];
  for (const city of queue) {
    if (city === to) break;
    for (const next of roads[city]) if (!before.has(next)) { before.set(next, city); queue.push(next); }
  }
  const path = [];
  for (let c = to; c; c = before.get(c)) path.unshift(c);
  return path;
}
console.log(way('Mysuru', 'Delhi').join(' -> '));` },
    { exercise: { task: { en: `Write the function \`stepsBetween\`. The smallest number of steps from \`a\` to \`b\` in a graph \`{ A: ['B'] }\`; −1 if there is no way.

- \`stepsBetween({ A: ['B'], B: ['C'], C: [] }, 'A', 'C')\` → \`2\`
- \`stepsBetween({ A: [], B: [] }, 'A', 'B')\` → \`-1\``, hi: `Function \`stepsBetween\` likho. Graph \`{ A: ['B'] }\` mein \`a\` se \`b\` tak kam se kam steps; raasta nahi toh −1.

- \`stepsBetween({ A: ['B'], B: ['C'], C: [] }, 'A', 'C')\` → \`2\`
- \`stepsBetween({ A: [], B: [] }, 'A', 'B')\` → \`-1\`` }, starter: `function stepsBetween(graph, a, b) {
  
}`, solution: `function stepsBetween(graph, a, b) {
  const steps = new Map([[a, 0]]);
  const q = [a];
  for (const x of q) {
    if (x === b) return steps.get(x);
    for (const y of graph[x])
      if (!steps.has(y)) {
        steps.set(y, steps.get(x) + 1);
        q.push(y);
      }
  }
  return -1;
}`, test: `return jsx({"f":"stepsBetween","args":["{ A: ['B'], B: ['C'], C: [] }, 'A', 'C'","{ A: [], B: [] }, 'A', 'B'","{ A: [] }, 'A', 'A'"]},["2","-1","0"]);` } },
    { exercise: { task: { en: `Write the function \`reachable\`. All places that can be reached from \`start\` (with itself), alphabetically.

- \`reachable({ A: ['B'], B: ['A', 'C'], C: [], D: ['A'] }, 'A')\` → \`["A", "B", "C"]\`
- \`reachable({ A: [] }, 'A')\` → \`["A"]\``, hi: `Function \`reachable\` likho. \`start\` se pahunchne layak saari jagah (khud bhi), alphabetically.

- \`reachable({ A: ['B'], B: ['A', 'C'], C: [], D: ['A'] }, 'A')\` → \`["A", "B", "C"]\`
- \`reachable({ A: [] }, 'A')\` → \`["A"]\`` }, starter: `function reachable(graph, start) {
  
}`, solution: `function reachable(graph, start) {
  const seen = new Set([start]);
  for (const x of seen) for (const y of graph[x]) seen.add(y);
  return [...seen].sort();
}`, test: `return jsx({"f":"reachable","args":["{ A: ['B'], B: ['A', 'C'], C: [], D: ['A'] }, 'A'","{ A: [] }, 'A'"]},["[\\"A\\", \\"B\\", \\"C\\"]","[\\"A\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`islands\`. A map of \`'#'\` (land) and \`'.'\` (water): how many islands? Fields hang together up, down, left, right.

- \`islands(['##.', '..#', '#.#'])\` → \`3\`
- \`islands(['...'])\` → \`0\``, hi: `Function \`islands\` likho. \`'#'\` (zameen) aur \`'.'\` (paani) ka map: kitne islands? Upar-neeche-baayein-daayein jude.

- \`islands(['##.', '..#', '#.#'])\` → \`3\`
- \`islands(['...'])\` → \`0\`` }, starter: `function islands(map) {
  
}`, solution: `function islands(map) {
  const g = map.map((r) => [...r]);
  const sink = (y, x) => {
    if (g[y]?.[x] !== '#') return;
    g[y][x] = '.';
    sink(y + 1, x);
    sink(y - 1, x);
    sink(y, x + 1);
    sink(y, x - 1);
  };
  let n = 0;
  g.forEach((r, y) =>
    r.forEach((c, x) => {
      if (g[y][x] === '#') {
        n++;
        sink(y, x);
      }
    }),
  );
  return n;
}`, test: `return jsx({"f":"islands","args":["['##.', '..#', '#.#']","['...']","['#']"]},["3","0","1"]);` } },
    { exercise: { task: { en: `Write the function \`mazeSteps\`. The shortest way through a maze (\`#\` wall) from top left to bottom right, in steps; −1 if there is none.

- \`mazeSteps(['..#', '#..', '#..'])\` → \`4\`
- \`mazeSteps(['.#', '#.'])\` → \`-1\``, hi: `Function \`mazeSteps\` likho. Maze (\`#\` deewar) mein upar-baayein se neeche-daayein, kam se kam steps; na ho toh −1.

- \`mazeSteps(['..#', '#..', '#..'])\` → \`4\`
- \`mazeSteps(['.#', '#.'])\` → \`-1\`` }, starter: `function mazeSteps(maze) {
  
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
    { exercise: { task: { en: `Write the function \`dijkstra\`. Shortest distances from \`start\` to all places in \`{ A: { B: 5 } }\` (only reachable ones), as an object.

- \`dijkstra({ A: { B: 5, C: 1 }, B: {}, C: { B: 2 }, D: {} }, 'A')\` → \`{ A: 0, B: 3, C: 1 }\`
- \`dijkstra({ A: {} }, 'A')\` → \`{ A: 0 }\``, hi: `Function \`dijkstra\` likho. \`{ A: { B: 5 } }\` mein \`start\` se sab tak sabse chhoti doori (sirf pahunchne layak), object.

- \`dijkstra({ A: { B: 5, C: 1 }, B: {}, C: { B: 2 }, D: {} }, 'A')\` → \`{ A: 0, B: 3, C: 1 }\`
- \`dijkstra({ A: {} }, 'A')\` → \`{ A: 0 }\`` }, starter: `function dijkstra(graph, start) {
  
}`, solution: `function dijkstra(graph, start) {
  const dist = { [start]: 0 };
  const open = new Set([start]);
  while (open.size) {
    const x = [...open].reduce((m, y) => (dist[y] < dist[m] ? y : m));
    open.delete(x);
    for (const [y, d] of Object.entries(graph[x]))
      if (dist[x] + d < (dist[y] ?? Infinity)) {
        dist[y] = dist[x] + d;
        open.add(y);
      }
  }
  return dist;
}`, test: `return jsx({"f":"dijkstra","args":["{ A: { B: 5, C: 1 }, B: {}, C: { B: 2 }, D: {} }, 'A'","{ A: {} }, 'A'"]},["{ A: 0, B: 3, C: 1 }","{ A: 0 }"]);` } },
    { exercise: { task: { en: `Write the function \`cheapestRoute\`. The shortest way with lengths, as \`[length, [places]]\`; none: null.

- \`cheapestRoute({ A: { B: 5, C: 1 }, B: {}, C: { B: 2 } }, 'A', 'B')\` → \`[3, ["A", "C", "B"]]\`
- \`cheapestRoute({ A: {}, B: {} }, 'A', 'B')\` → \`null\``, hi: `Function \`cheapestRoute\` likho. Lambai ke saath sabse chhota raasta, \`[length, [places]]\`; na ho: null.

- \`cheapestRoute({ A: { B: 5, C: 1 }, B: {}, C: { B: 2 } }, 'A', 'B')\` → \`[3, ["A", "C", "B"]]\`
- \`cheapestRoute({ A: {}, B: {} }, 'A', 'B')\` → \`null\`` }, starter: `function cheapestRoute(graph, a, b) {
  
}`, solution: `function cheapestRoute(graph, a, b) {
  const dist = { [a]: 0 };
  const from = {};
  const open = new Set([a]);
  while (open.size) {
    const x = [...open].reduce((m, y) => (dist[y] < dist[m] ? y : m));
    open.delete(x);
    for (const [y, d] of Object.entries(graph[x]))
      if (dist[x] + d < (dist[y] ?? Infinity)) {
        dist[y] = dist[x] + d;
        from[y] = x;
        open.add(y);
      }
  }
  if (!(b in dist)) return null;
  const way = [b];
  while (way[0] !== a) way.unshift(from[way[0]]);
  return [dist[b], way];
}`, test: `return jsx({"f":"cheapestRoute","args":["{ A: { B: 5, C: 1 }, B: {}, C: { B: 2 } }, 'A', 'B'","{ A: {}, B: {} }, 'A', 'B'"]},["[3, [\\"A\\", \\"C\\", \\"B\\"]]","null"]);` } },
    { exercise: { task: { en: `Write the function \`hasCycle\`. A directed graph \`{ A: ['B'] }\`: is there a circle?

- \`hasCycle({ A: ['B'], B: ['C'], C: ['A'] })\` → \`true\`
- \`hasCycle({ A: ['B', 'C'], B: ['C'], C: [] })\` → \`false\``, hi: `Function \`hasCycle\` likho. Directed graph \`{ A: ['B'] }\`: kya circle hai?

- \`hasCycle({ A: ['B'], B: ['C'], C: ['A'] })\` → \`true\`
- \`hasCycle({ A: ['B', 'C'], B: ['C'], C: [] })\` → \`false\`` }, starter: `function hasCycle(graph) {
  
}`, solution: `function hasCycle(graph) {
  const state = {};
  const go = (x) => {
    if (state[x] === 1) return true;
    if (state[x] === 2) return false;
    state[x] = 1;
    const hit = graph[x].some(go);
    state[x] = 2;
    return hit;
  };
  return Object.keys(graph).some(go);
}`, test: `return jsx({"f":"hasCycle","args":["{ A: ['B'], B: ['C'], C: ['A'] }","{ A: ['B', 'C'], B: ['C'], C: [] }"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`topoSort\`. Courses and what they need: \`{ sql: ['basics'], basics: [] }\`. An order in which it works (always the first possible one in the order of the keys), or null.

- \`topoSort({ sql: ['basics'], basics: [], web: ['basics', 'sql'] })\` → \`["basics", "sql", "web"]\`
- \`topoSort({ a: ['b'], b: ['a'] })\` → \`null\``, hi: `Function \`topoSort\` likho. Courses aur unki zaroorat: \`{ sql: ['basics'], basics: [] }\`. Chalne wala order (hamesha keys ke order mein pehla possible), ya null.

- \`topoSort({ sql: ['basics'], basics: [], web: ['basics', 'sql'] })\` → \`["basics", "sql", "web"]\`
- \`topoSort({ a: ['b'], b: ['a'] })\` → \`null\`` }, starter: `function topoSort(needs) {
  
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
    { exercise: { task: { en: `Write the function \`groupsOf\`. Pairs of friends: into how many groups do \`n\` people (0 to n−1) fall? Union-Find.

- \`groupsOf(5, [[0, 1], [1, 2], [3, 4]])\` → \`2\`
- \`groupsOf(3, [])\` → \`3\``, hi: `Function \`groupsOf\` likho. Doston ke pairs: \`n\` log (0 se n−1) kitne groups mein? Union-Find.

- \`groupsOf(5, [[0, 1], [1, 2], [3, 4]])\` → \`2\`
- \`groupsOf(3, [])\` → \`3\`` }, starter: `function groupsOf(n, pairs) {
  
}`, solution: `function groupsOf(n, pairs) {
  const up = Array.from({ length: n }, (_, i) => i);
  const top = (x) => (up[x] === x ? x : (up[x] = top(up[x])));
  let groups = n;
  for (const [a, b] of pairs) {
    const x = top(a);
    const y = top(b);
    if (x !== y) {
      up[x] = y;
      groups--;
    }
  }
  return groups;
}`, test: 'return jsx({"f":"groupsOf","args":["5, [[0, 1], [1, 2], [3, 4]]","3, []"]},["2","3"]);' } },
    { exercise: { task: { en: `Write the function \`spanningTree\`. Connect all villages as cheaply as possible: roads \`[a, b, cost]\`. Total cost (Kruskal: always the cheapest road that joins two groups).

- \`spanningTree([['A', 'B', 4], ['B', 'C', 2], ['A', 'C', 3], ['C', 'D', 5]])\` → \`10\`
- \`spanningTree([['X', 'Y', 7]])\` → \`7\``, hi: `Function \`spanningTree\` likho. Saare gaon sabse saste mein jodo: roads \`[a, b, cost]\`. Kul cost (Kruskal: hamesha sabse sasti road jo do groups jode).

- \`spanningTree([['A', 'B', 4], ['B', 'C', 2], ['A', 'C', 3], ['C', 'D', 5]])\` → \`10\`
- \`spanningTree([['X', 'Y', 7]])\` → \`7\`` }, starter: `function spanningTree(roads) {
  
}`, solution: `function spanningTree(roads) {
  const up = {};
  const top = (x) =>
    up[x] === undefined || up[x] === x ? x : (up[x] = top(up[x]));
  let sum = 0;
  for (const [a, b, c] of roads.toSorted((x, y) => x[2] - y[2])) {
    const x = top(a);
    const y = top(b);
    if (x !== y) {
      up[x] = y;
      sum += c;
    }
  }
  return sum;
}`, test: `return jsx({"f":"spanningTree","args":["[['A', 'B', 4], ['B', 'C', 2], ['A', 'C', 3], ['C', 'D', 5]]","[['X', 'Y', 7]]"]},["10","7"]);` } },
    { exercise: { task: { en: `Write the function \`twoTeams\`. Can the people be divided into two teams so that nobody is in a team with an enemy? \`enemies\` are pairs.

- \`twoTeams([['A', 'B'], ['B', 'C']])\` → \`true\`
- \`twoTeams([['A', 'B'], ['B', 'C'], ['C', 'A']])\` → \`false\``, hi: `Function \`twoTeams\` likho. Kya log do teams mein bant sakte hain ki koi dushman saath na ho? \`enemies\` pairs.

- \`twoTeams([['A', 'B'], ['B', 'C']])\` → \`true\`
- \`twoTeams([['A', 'B'], ['B', 'C'], ['C', 'A']])\` → \`false\`` }, starter: `function twoTeams(enemies) {
  
}`, solution: `function twoTeams(enemies) {
  const next = {};
  for (const [a, b] of enemies) {
    (next[a] ??= []).push(b);
    (next[b] ??= []).push(a);
  }
  const team = {};
  for (const start of Object.keys(next)) {
    if (start in team) continue;
    team[start] = 0;
    const q = [start];
    for (const x of q)
      for (const y of next[x]) {
        if (!(y in team)) {
          team[y] = 1 - team[x];
          q.push(y);
        } else if (team[y] === team[x]) return false;
      }
  }
  return true;
}`, test: `return jsx({"f":"twoTeams","args":["[['A', 'B'], ['B', 'C']]","[['A', 'B'], ['B', 'C'], ['C', 'A']]","[]"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`knightMoves\`. The fewest moves of a knight from one field to another on an 8 × 8 board (\`[x, y]\` from 0 to 7).

- \`knightMoves([0, 0], [1, 2])\` → \`1\`
- \`knightMoves([0, 0], [7, 7])\` → \`6\``, hi: `Function \`knightMoves\` likho. 8 × 8 board par knight ke kam se kam moves (\`[x, y]\` 0 se 7).

- \`knightMoves([0, 0], [1, 2])\` → \`1\`
- \`knightMoves([0, 0], [7, 7])\` → \`6\`` }, starter: `function knightMoves(from, to) {
  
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
  ],
};
