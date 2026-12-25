export default {
  id: 'games-2',
  title: { en: 'Games: snake, memory, bricks', hi: 'Games: saanp, memory, bricks' },
  blocks: [
    { en: 'Every game is the same loop: read the keys, move the things, look what touches what, draw. When you have built one, you can build them all.', hi: 'Har game wahi loop hai: keys padho, cheezein khiskao, dekho kya kisse takraya, banao. Ek bana liya to sab bana sakte ho.' },
    { title: { en: 'Snake', hi: 'Saanp' }, code: `<style>
  body { margin: 0; text-align: center; font-family: system-ui, sans-serif; background: #10231b; color: #d7f5e3; }
  canvas { width: min(92vw, 380px); margin-top: 12px; border-radius: 14px; background: #17352a; touch-action: none; }
</style>
<p>Points: <b id="points">0</b></p>
<canvas id="c" width="400" height="400" tabindex="0"></canvas>
<p>Arrow keys, or swipe on the field</p>
<script>
  const pen = c.getContext('2d'), N = 20;
  let snake, way, next, apple, timer;
  const place = () => [Math.floor(Math.random() * N), Math.floor(Math.random() * N)];
  const on = (list, [x, y]) => list.some(([a, b]) => a === x && b === y);
  function begin() {
    snake = [[8, 10], [7, 10], [6, 10]];
    way = next = [1, 0];
    apple = [14, 10];
    clearInterval(timer);
    timer = setInterval(tick, 130);
  }
  function tick() {
    way = next;
    const head = [snake[0][0] + way[0], snake[0][1] + way[1]];
    if (head.some((v) => v < 0 || v >= N) || on(snake, head)) return begin();
    snake.unshift(head);
    if (on([apple], head)) { do apple = place(); while (on(snake, apple)); } else snake.pop();
    points.textContent = snake.length - 3;
    pen.clearRect(0, 0, 400, 400);
    pen.fillStyle = '#ff5a5f';
    pen.beginPath();
    pen.arc(apple[0] * 20 + 10, apple[1] * 20 + 10, 8, 0, 7);
    pen.fill();
    snake.forEach(([x, y], i) => { pen.fillStyle = i ? '#5fd38d' : '#c8ffd9'; pen.fillRect(x * 20 + 1, y * 20 + 1, 18, 18); });
  }
  const turn = (d) => { if (d && d[0] !== -way[0]) next = d; else if (d && d[1] !== -way[1]) next = d; };
  document.onkeydown = (e) => { const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (d) { e.preventDefault(); turn(d); } };
  let from;
  c.onpointerdown = (e) => { from = [e.clientX, e.clientY]; };
  c.onpointerup = (e) => { const x = e.clientX - from[0], y = e.clientY - from[1]; turn(Math.abs(x) > Math.abs(y) ? [Math.sign(x), 0] : [0, Math.sign(y)]); };
  begin();
</script>` },
    { how: { en: `1. The snake is a list of places, the head first. To move means: put a new head in front, take the tail off.
2. On an apple the tail stays, so the snake grows by one.
3. \`turn\` forbids going straight back, otherwise the snake would bite itself at once.
4. Swiping: the longer of the two ways (left-right or up-down) decides.`, hi: `1. Saanp jagahon ki list hai, sar pehle. Chalna matlab: aage naya sar, peeche se poonchh hatao.
2. Seb par poonchh rehti hai, isliye saanp ek se badhta hai.
3. \`turn\` seedha ulta mudne nahi deta, warna saanp turant khud ko kaat leta.
4. Swipe: do raaston mein se lamba (left-right ya upar-neeche) tay karta hai.` } },
    { title: { en: 'Memory with emojis', hi: 'Emoji wala memory game' }, code: `<style>
  #m { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; max-width: 380px; margin: auto; }
  #m button { aspect-ratio: 1; font-size: 34px; border: 0; border-radius: 14px; background: #5b3fd6; transition: transform 0.3s, background 0.3s; }
  #m button.open { background: #efeaff; transform: rotateY(180deg); }
</style>
<div id="m"></div>
<script>
  const deck = [...'🥭🪁🐘🚂🌧️🪔🏏🍛'.matchAll(/\\p{Emoji}\\uFE0F?/gu)].map((x) => x[0]);
  const cards = [...deck, ...deck].map((e) => [Math.random(), e]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  let open = [];
  cards.forEach((face, i) => {
    const b = document.createElement('button');
    b.ariaLabel = 'Card ' + (i + 1);
    b.onclick = () => {
      if (open.length === 2 || b.classList.contains('open')) return;
      b.classList.add('open');
      b.textContent = face;
      open.push(b);
      if (open.length < 2) return;
      const [x, y] = open;
      if (x.textContent === y.textContent) { open = []; return; }
      setTimeout(() => { for (const z of [x, y]) { z.classList.remove('open'); z.textContent = ''; } open = []; }, 800);
    };
    m.append(b);
  });
</script>` },
    { how: { en: `1. The deck is taken twice and shuffled: every card gets a random number, then they are sorted by it.
2. \`open\` holds the cards that are face up and not yet decided, at most two.
3. Equal: they stay open, the list becomes empty. Different: after 0.8 seconds both turn back.`, hi: `1. Deck do baar liya aur mila diya: har card ko random number, phir usi se sort.
2. \`open\` mein khule aur abhi tay na hue cards, zyada se zyada do.
3. Barabar: khule rehte hain, list khaali. Alag: 0.8 second baad dono wapas.` } },
    { exercise: { task: { en: 'Does it touch? `hit(a, b)` is true when two boxes `{ x, y, w, h }` lie over each other.', hi: 'Takraya? `hit(a, b)` true jab do box `{ x, y, w, h }` ek doosre par chadhe hon.' }, starter: `<p>Crash test</p>
<script>
  function hit(a, b) {

  }
</script>`, test: 'return ck([["js:hit({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }) === true","These two lie over each other.","Ye dono ek doosre par hain."],["js:hit({ x: 0, y: 0, w: 10, h: 10 }, { x: 20, y: 0, w: 10, h: 10 }) === false && hit({ x: 0, y: 0, w: 10, h: 10 }, { x: 0, y: 30, w: 10, h: 10 }) === false","Boxes next to or under each other do not touch.","Saath ya neeche wale box nahi takraate."]]);', solution: `<p>Crash test</p>
<script>
  function hit(a, b) {
    return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  }
</script>` } },
    { exercise: { task: { en: 'The snake moves: `go(snake, [dx, dy])` gives a new list: new head in front, tail gone.', hi: 'Saanp chale: `go(snake, [dx, dy])` nayi list de: aage naya sar, poonchh gayi.' }, starter: `<p>Sss</p>
<script>
  function go(snake, [dx, dy]) {

  }
</script>`, test: `return ck([["js:JSON.stringify(go([[5, 5], [4, 5], [3, 5]], [1, 0])) === '[[6,5],[5,5],[4,5]]'","[[5,5],[4,5],[3,5]] to the right becomes [[6,5],[5,5],[4,5]].","[[5,5],[4,5],[3,5]] right chale to [[6,5],[5,5],[4,5]]."]]);`, solution: `<p>Sss</p>
<script>
  function go(snake, [dx, dy]) {
    const [x, y] = snake[0];
    return [[x + dx, y + dy], ...snake.slice(0, -1)];
  }
</script>` } },
    { exercise: { task: { en: 'Three in a row: `winner(list)` gets nine places with `X`, `O` or an empty text and gives `X`, `O` or `null`.', hi: 'Teen ek line mein: `winner(list)` ko nau jagah milti hain, `X`, `O` ya khaali text; de `X`, `O` ya `null`.' }, starter: `<p>Noughts and crosses</p>
<script>
  function winner(list) {

  }
</script>`, test: `return ck([["js:winner(['X', 'X', 'X', '', 'O', '', 'O', '', '']) === 'X' && winner(['O', 'X', '', 'O', 'X', '', 'O', '', 'X']) === 'O'","Rows and columns count.","Rows aur columns gine jaayein."],["js:winner(['X', 'O', '', 'O', 'X', '', '', '', 'X']) === 'X' && winner(['', '', 'O', '', 'O', '', 'O', '', '']) === 'O'","The two diagonals count too.","Dono tirchhi lines bhi."],["js:winner(['', '', '', '', '', '', '', '', '']) === null","An empty field has no winner.","Khaali field mein koi nahi jeeta."]]);`, solution: `<p>Noughts and crosses</p>
<script>
  function winner(list) {
    const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    for (const [a, b, c] of lines) if (list[a] && list[a] === list[b] && list[a] === list[c]) return list[a];
    return null;
  }
</script>` } },
  ],
};
