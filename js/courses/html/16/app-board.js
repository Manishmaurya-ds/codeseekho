export default {
  id: 'app-board',
  title: { en: 'App: a board with cards to drag', hi: 'App: cards kheenchne wala board' },
  blocks: [
    { en: 'Teams plan with three columns: to do, doing, done. The cards are dragged from one to the next. The browser brings dragging along; it needs three events: `dragstart` on the card, `dragover` (allow it) and `drop` on the column.', hi: 'Teams teen columns se plan karti hain: karna hai, ho raha hai, ho gaya. Cards kheench ke aage le jaate hain. Kheenchna browser mein pehle se hai; teen events chahiye: card par `dragstart`, column par `dragover` (ijaazat) aur `drop`.' },
    { title: { en: 'The board', hi: 'Board' }, code: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: linear-gradient(135deg, #3a1c71, #d76d77, #ffaf7b); min-height: 420px; box-sizing: border-box; }
  .board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .col { padding: 12px; border-radius: 16px; background: rgb(255 255 255 / 25%); min-height: 260px; }
  .col.over { background: rgb(255 255 255 / 50%); }
  .col h2 { font-size: 16px; color: white; margin: 0 0 10px; }
  .card { padding: 12px; margin-bottom: 8px; border-radius: 10px; background: white; cursor: grab; }
  .card.moving { opacity: 0.4; }
</style>
<div class="board">
  <section class="col"><h2>To do</h2><div class="card" draggable="true" tabindex="0">Write the text</div><div class="card" draggable="true" tabindex="0">Choose photos</div></section>
  <section class="col"><h2>Doing</h2><div class="card" draggable="true" tabindex="0">Logo</div></section>
  <section class="col"><h2>Done</h2></section>
</div>
<script>
  let card = null;
  const cols = [...document.querySelectorAll('.col')];
  document.addEventListener('dragstart', (e) => { card = e.target.closest('.card'); card.classList.add('moving'); });
  document.addEventListener('dragend', () => card.classList.remove('moving'));
  for (const col of cols) {
    col.ondragover = (e) => { e.preventDefault(); col.classList.add('over'); };
    col.ondragleave = () => col.classList.remove('over');
    col.ondrop = () => { col.classList.remove('over'); col.append(card); };
  }
  document.addEventListener('keydown', (e) => {
    const c = e.target.closest('.card'), way = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    const to = c && way && cols[cols.indexOf(c.parentElement) + way];
    if (to) { to.append(c); c.focus(); }
  });
</script>` },
    { how: { en: `1. \`card\` remembers which card is on the way.
2. \`dragover\` must call \`preventDefault()\`, otherwise the browser forbids dropping.
3. \`append\` moves an existing element. Nothing has to be deleted at the old place.
4. Not everybody can drag, and phones do it badly: the arrow keys move the focused card as well.`, hi: `1. \`card\` yaad rakhta hai kaunsa card raaste mein hai.
2. \`dragover\` mein \`preventDefault()\` zaroori, warna browser girane nahi deta.
3. \`append\` maujood element ko khiskata hai. Purani jagah se kuch delete nahi karna.
4. Sab kheench nahi sakte, aur phone par ye achha nahi chalta: arrow keys bhi focus wale card ko khiskati hain.` } },
    { exercise: { task: { en: '`move(card, step)` moves a card to the neighbour column, `1` right, `-1` left. At the edge nothing happens.', hi: '`move(card, step)` card ko padosi column mein le jaaye, `1` right, `-1` left. Kinaare par kuch na ho.' }, starter: `<div class="col" id="a"><p class="card">Tea</p></div>
<div class="col" id="b"></div>
<script>
  const cols = [...document.querySelectorAll('.col')];
  function move(card, step) {

  }
</script>`, test: `return ck([["js:(move($('.card'), 1), $('.card').parentElement.id === 'b')","One step right should bring the card to column b.","Ek kadam right se card column b mein."],["js:(move($('.card'), 1), $('.card').parentElement.id === 'b')","At the right edge the card stays.","Right kinaare par card wahin rahe."],["js:(move($('.card'), -1), move($('.card'), -1), $('.card').parentElement.id === 'a')","Left goes back to a and stops there.","Left se wapas a mein, aur wahin ruke."]]);`, solution: `<div class="col" id="a"><p class="card">Tea</p></div>
<div class="col" id="b"></div>
<script>
  const cols = [...document.querySelectorAll('.col')];
  function move(card, step) {
    const to = cols[cols.indexOf(card.parentElement) + step];
    if (to) to.append(card);
  }
</script>` } },
    { exercise: { task: { en: 'Count the cards: `count()` writes the number of cards of each column into its `b`.', hi: 'Cards gino: `count()` har column ke cards ki ginti uske `b` mein likhe.' }, starter: `<div class="col"><b></b><p class="card">1</p><p class="card">2</p></div>
<div class="col"><b></b></div>
<script>
  function count() {

  }
  count();
</script>`, test: `return ck([["js:$$('.col b').map((b) => b.textContent).join() === '2,0'","The numbers should be 2 and 0.","Number 2 aur 0 ho."],["js:($$('.col')[1].append($('.card')), count(), $$('.col b').map((b) => b.textContent).join() === '1,1')","After moving a card and count() again: 1 and 1.","Card khiska ke count() phir: 1 aur 1."]]);`, solution: `<div class="col"><b></b><p class="card">1</p><p class="card">2</p></div>
<div class="col"><b></b></div>
<script>
  function count() {
    for (const col of document.querySelectorAll('.col')) col.querySelector('b').textContent = col.querySelectorAll('.card').length;
  }
  count();
</script>` } },
  ],
};
