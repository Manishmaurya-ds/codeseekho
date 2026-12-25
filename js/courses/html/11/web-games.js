export default {
  id: 'web-games',
  title: { en: 'Site 10: small games', hi: 'Site 10: chhote games' },
  blocks: [
    { en: 'A game is the best practice, because you see at once whether it works. First a complete one with explanation, then small pieces for you.', hi: 'Game sabse achhi practice hai, kyunki turant dikhta hai chala ya nahi. Pehle ek poora samjha kar, phir tumhare liye chhote tukde.' },
    { title: { en: 'Noughts and crosses for two', hi: 'Do logon ka tic-tac-toe' }, code: `<style>
  body { font-family: system-ui; text-align: center; }
  .board { display: grid; grid-template-columns: repeat(3, 80px); gap: 8px; justify-content: center; }
  .board button { height: 80px; font-size: 40px; border: 0; border-radius: 14px; background: #e9ecf8; }
  .board .win { background: #ffd166; }
</style>
<p id="info">X begins</p>
<div class="board" id="board"></div>
<p><button id="again">New game</button></p>
<script>
  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let turn, over;
  function start() {
    turn = 'X'; over = false; info.textContent = 'X begins';
    board.innerHTML = '<button aria-label="free"></button>'.repeat(9);
    [...board.children].forEach((b) => { b.onclick = () => play(b); });
  }
  function play(b) {
    if (over || b.textContent) return;
    b.textContent = turn; b.setAttribute('aria-label', turn);
    const cells = [...board.children];
    const line = lines.find((l) => l.every((i) => cells[i].textContent === turn));
    if (line) { over = true; line.forEach((i) => cells[i].classList.add('win')); info.textContent = turn + ' wins!'; }
    else if (cells.every((c) => c.textContent)) { over = true; info.textContent = 'Nobody wins'; }
    else { turn = turn === 'X' ? 'O' : 'X'; info.textContent = turn + ' plays'; }
  }
  again.onclick = start;
  start();
</script>` },
    { how: { en: `1. \`lines\` holds all eight winning lines as places 0 to 8.
2. A click is ignored if the field is taken or the game is over.
3. \`find\` looks for a line in which **every** field belongs to the player.
4. If there is none and the board is full, nobody wins. Otherwise the turn changes.`, hi: `1. \`lines\` mein aathon jeetne wali lines, jagah 0 se 8.
2. Field bhara ho ya game khatam ho toh click nahi maanta.
3. \`find\` aisi line dhoondhta hai jisme **har** field us khiladi ka ho.
4. Koi nahi aur board bhara: koi nahi jeeta. Warna baari badalti hai.` } },
    { exercise: { task: { en: 'A dice: a click on `roll` shows a random number from 1 to 6 in `dice`.', hi: 'Dice: `roll` par click `dice` mein 1 se 6 ka random number dikhaye.' }, starter: `<b id="dice">?</b> <button id="roll">Roll</button>
<script>

</script>`, test: `return ck([["js:(() => { const seen = new Set(); for (let i = 0; i \\u003c 400; i++) { $('#roll').click(); seen.add($('#dice').textContent.trim()); } return [...seen].sort().join('') === '123456'; })()","All numbers from 1 to 6 should come up, and no others.","1 se 6 saare number aayein, aur koi nahi."]]);`, solution: `<b id="dice">?</b> <button id="roll">Roll</button>
<script>
  roll.onclick = () => { dice.textContent = Math.floor(Math.random() * 6) + 1; };
</script>` } },
    { exercise: { task: { en: 'Heads or tails: a click on `toss` writes `Heads` or `Tails` into `coin`.', hi: 'Heads ya tails: `toss` par click `coin` mein `Heads` ya `Tails` likhe.' }, starter: `<b id="coin"></b> <button id="toss">Toss</button>
<script>

</script>`, test: `return ck([["js:(() => { const seen = new Set(); for (let i = 0; i \\u003c 200; i++) { $('#toss').click(); seen.add($('#coin').textContent.trim()); } return [...seen].sort().join() === 'Heads,Tails'; })()","Sometimes Heads, sometimes Tails.","Kabhi Heads, kabhi Tails."]]);`, solution: `<b id="coin"></b> <button id="toss">Toss</button>
<script>
  toss.onclick = () => { coin.textContent = Math.random() < 0.5 ? 'Heads' : 'Tails'; };
</script>` } },
    { exercise: { task: { en: 'Guess the number: the secret is 7. A click on `go` writes `Too small`, `Too big` or `Right!` into `say`, depending on `guess`.', hi: 'Number guess: secret 7. `go` par click `guess` ke hisaab se `say` mein `Too small`, `Too big` ya `Right!` likhe.' }, starter: `<input id="guess" type="number" aria-label="Your guess"> <button id="go">Try</button>
<p id="say"></p>
<script>
  const secret = 7;

</script>`, test: `return ck([["js:[['3', 'Too small'], ['12', 'Too big'], ['7', 'Right!']].every(([v, t]) => { $('#guess').value = v; $('#go').click(); return $('#say').textContent.trim() === t; })","3 is too small, 12 too big, 7 right.","3 chhota, 12 bada, 7 sahi."]]);`, solution: `<input id="guess" type="number" aria-label="Your guess"> <button id="go">Try</button>
<p id="say"></p>
<script>
  const secret = 7;
  go.onclick = () => {
    const n = Number(guess.value);
    say.textContent = n < secret ? 'Too small' : n > secret ? 'Too big' : 'Right!';
  };
</script>` } },
    { exercise: { task: { en: 'Catch the box: every click on `box` adds a point in `score` and moves the box to a random place: `left` and `top` from 0 to 200 pixels.', hi: 'Box pakdo: `box` par har click `score` mein point jode aur box ko random jagah le jaaye: `left` aur `top` 0 se 200 pixel.' }, starter: `<p>Points: <b id="score">0</b></p>
<div style="position: relative; height: 240px; background: #eef">
  <button id="box" style="position: absolute; left: 0; top: 0">Catch me</button>
</div>
<script>
  let points = 0;

</script>`, test: `return ck([["js:(() => { const places = new Set(); for (let i = 0; i \\u003c 20; i++) { $('#box').click(); places.add($('#box').style.left + $('#box').style.top); if (!(parseFloat($('#box').style.left) >= 0 && parseFloat($('#box').style.left) \\u003c= 200 && parseFloat($('#box').style.top) \\u003c= 200)) return false; } return $('#score').textContent.trim() === '20' && places.size > 10; })()","Each click: one point more and a new place from 0 to 200 pixels.","Har click: ek point aur nayi jagah 0 se 200 pixel."]]);`, solution: `<p>Points: <b id="score">0</b></p>
<div style="position: relative; height: 240px; background: #eef">
  <button id="box" style="position: absolute; left: 0; top: 0">Catch me</button>
</div>
<script>
  let points = 0;
  box.onclick = () => {
    points++;
    score.textContent = points;
    box.style.left = Math.random() * 200 + 'px';
    box.style.top = Math.random() * 200 + 'px';
  };
</script>` } },
    { exercise: { task: { en: 'A quiz question: a click on the right button (`data-ok`) writes `Correct`, on any other `Wrong` into `res`.', hi: 'Quiz: sahi button (`data-ok`) par click `res` mein `Correct`, baaki par `Wrong`.' }, starter: `<p>Which planet is the biggest?</p>
<button>Mars</button> <button data-ok>Jupiter</button> <button>Venus</button>
<p id="res"></p>
<script>

</script>`, test: `return ck([["js:$$('button').map((b) => { b.click(); return $('#res').textContent.trim(); }).join() === 'Wrong,Correct,Wrong'","Only Jupiter is correct.","Sirf Jupiter sahi hai."]]);`, solution: `<p>Which planet is the biggest?</p>
<button>Mars</button> <button data-ok>Jupiter</button> <button>Venus</button>
<p id="res"></p>
<script>
  document.querySelectorAll('button').forEach((b) => {
    b.onclick = () => { res.textContent = 'ok' in b.dataset ? 'Correct' : 'Wrong'; };
  });
</script>` } },
    { exercise: { task: { en: 'Move with the arrow keys: `ArrowRight` adds 10 to `x`, `ArrowLeft` takes 10 away, and `player` gets `left` = `x` pixels.', hi: 'Arrow keys se chalo: `ArrowRight` `x` mein 10 jode, `ArrowLeft` 10 ghataye, `player` ka `left` = `x` pixel.' }, starter: `<div id="player" style="position: relative; left: 100px; width: 30px; height: 30px; background: crimson"></div>
<script>
  let x = 100;

</script>`, test: `return ck([["js:(() => { const key = (k) => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: k, code: k, bubbles: true })); key('ArrowRight'); key('ArrowRight'); key('ArrowRight'); key('ArrowLeft'); return $('#player').style.left === '120px'; })()","Three times right and once left should end at 120px.","Teen baar right aur ek baar left se 120px."]]);`, solution: `<div id="player" style="position: relative; left: 100px; width: 30px; height: 30px; background: crimson"></div>
<script>
  let x = 100;
  document.onkeydown = (e) => {
    if (e.key === 'ArrowRight') x += 10;
    if (e.key === 'ArrowLeft') x -= 10;
    player.style.left = x + 'px';
  };
</script>` } },
  ],
};
