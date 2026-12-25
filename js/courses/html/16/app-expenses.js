export default {
  id: 'app-expenses',
  title: { en: 'App: money diary with a chart', hi: 'App: chart wali kharcha diary' },
  blocks: [
    { en: `The app every family can use: write down what was spent, see the sum of each group as a ring, take the list to Excel. It is built in the way all bigger apps are built:

1. **State**: one list in a variable. It is the truth.
2. **Draw**: a function that makes the whole page from the state.
3. **Change**: every button changes the state and calls draw again.

Learn these three words and you understand React, Vue and all the others.`, hi: `App jo har parivaar kaam mein le sakta hai: kharcha likho, har group ka jod ring mein dekho, list Excel mein le jao. Ye usi tarah bana hai jaise saare bade apps:

1. **State**: ek variable mein ek list. Wahi sach hai.
2. **Draw**: function jo state se poora page banata hai.
3. **Change**: har button state badalta hai aur phir draw bulata hai.

Ye teen shabd seekh lo, React, Vue aur baaki sab samajh aa jaayenge.` },
    { title: { en: 'The diary', hi: 'Diary' }, code: `<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #f4f6f3; color: #1d2b24; }
  main { max-width: 520px; margin: auto; padding: 20px; }
  form { display: grid; grid-template-columns: 1fr 100px; gap: 8px; }
  input, select, button { font: inherit; padding: 12px; border-radius: 12px; border: 1px solid #c9d3cc; box-sizing: border-box; width: 100%; }
  form button { grid-column: 1 / -1; background: #1f7a5c; color: white; border: 0; }
  #ring { width: 190px; aspect-ratio: 1; margin: 24px auto; border-radius: 50%; display: grid; place-items: center; }
  #ring b { width: 130px; aspect-ratio: 1; border-radius: 50%; display: grid; place-items: center; background: #f4f6f3; font-size: 24px; }
  li { display: flex; align-items: center; gap: 10px; padding: 12px 0; border-bottom: 1px solid #dde4df; }
  li i { width: 12px; height: 12px; border-radius: 50%; }
  li span { flex: 1; }
  li button { width: auto; padding: 6px 12px; }
  ul { padding: 0; }
</style>
<main>
  <form id="f">
    <input name="what" placeholder="What?" aria-label="What" required><input name="sum" type="number" min="1" placeholder="₹" aria-label="Amount" required>
    <select name="group" aria-label="Group" style="grid-column: 1 / -1"><option>Food</option><option>Travel</option><option>Home</option><option>Fun</option></select>
    <button>Add</button>
  </form>
  <div id="ring"><b id="total"></b></div>
  <ul id="list"></ul>
</main>
<script>
  const colours = { Food: '#e4572e', Travel: '#1b98c9', Home: '#e0a800', Fun: '#7c5cff' };
  let items = [{ what: 'Vegetables', sum: 240, group: 'Food' }, { what: 'Bus', sum: 60, group: 'Travel' }, { what: 'Cinema', sum: 300, group: 'Fun' }];
  function draw() {
    const all = items.reduce((n, x) => n + x.sum, 0);
    total.textContent = '₹' + all.toLocaleString('en-IN');
    let at = 0;
    const parts = Object.keys(colours).map((g) => {
      const from = at;
      at += items.filter((x) => x.group === g).reduce((n, x) => n + x.sum, 0) / (all || 1) * 100;
      return \`\${colours[g]} \${from}% \${at}%\`;
    });
    ring.style.background = \`conic-gradient(\${parts.join(', ')}, #dde4df 0)\`;
    list.replaceChildren(...items.map((x, i) => {
      const li = document.createElement('li');
      li.innerHTML = \`<i style="background: \${colours[x.group]}"></i><span></span><b>₹\${x.sum}</b><button aria-label="Delete">✕</button>\`;
      li.querySelector('span').textContent = x.what;
      li.querySelector('button').onclick = () => { items.splice(i, 1); draw(); };
      return li;
    }));
  }
  f.onsubmit = (e) => {
    e.preventDefault();
    const d = new FormData(f);
    items.unshift({ what: d.get('what'), sum: Number(d.get('sum')), group: d.get('group') });
    f.reset();
    draw();
  };
  draw();
</script>` },
    { how: { en: `1. \`items\` is the state. Nothing else on the page is remembered.
2. \`draw\` adds everything up, then makes one piece of the ring per group: from where the last ended to where this one ends.
3. The word the user typed goes in with \`textContent\`, never with \`innerHTML\`. So nobody can smuggle a tag into the page.
4. Delete and add do the same two things: change \`items\`, call \`draw\`.`, hi: `1. \`items\` state hai. Page par aur kuch yaad nahi rakha jaata.
2. \`draw\` sab jodta hai, phir har group ka ring ka hissa: jahan pichhla khatam hua wahan se.
3. User ka likha shabd \`textContent\` se jaata hai, \`innerHTML\` se kabhi nahi. Isliye koi tag chori se andar nahi daal sakta.
4. Delete aur add wahi do kaam karte hain: \`items\` badlo, \`draw\` bulao.` } },
    { exercise: { task: { en: `\`sums(items)\` gives the total per group: \`[{ group: 'Food', sum: 20 }, …]\` becomes \`{ Food: 50, Fun: 10 }\`.`, hi: `\`sums(items)\` har group ka jod de: \`[{ group: 'Food', sum: 20 }, …]\` ban jaaye \`{ Food: 50, Fun: 10 }\`.` }, starter: `<p>Groups</p>
<script>
  function sums(items) {

  }
</script>`, test: `return ck([["js:JSON.stringify(sums([{ group: 'Food', sum: 20 }, { group: 'Fun', sum: 10 }, { group: 'Food', sum: 30 }])) === '{\\"Food\\":50,\\"Fun\\":10}'","Food 20 + 30 and Fun 10 give { Food: 50, Fun: 10 }.","Food 20 + 30 aur Fun 10 se { Food: 50, Fun: 10 }."],["js:Object.keys(sums([])).length === 0","An empty list gives an empty object.","Khaali list se khaali object."]]);`, solution: `<p>Groups</p>
<script>
  function sums(items) {
    const out = {};
    for (const x of items) out[x.group] = (out[x.group] || 0) + x.sum;
    return out;
  }
</script>` } },
    { exercise: { task: { en: 'Add and draw: finish `add(name)`. It puts the name at the end of `names` and calls `draw()`. The `ul` always shows the whole list.', hi: 'Jodo aur banao: `add(name)` poora karo. Naam `names` ke ant mein aur `draw()` chale. `ul` hamesha poori list dikhaye.' }, starter: `<ul id="u"></ul>
<script>
  const names = ['Asha'];
  function draw() {

  }
  function add(name) {

  }
  draw();
</script>`, test: `return ck([["js:$$('#u li').map((x) => x.textContent).join() === 'Asha'","At the start the list shows Asha.","Shuru mein list mein Asha ho."],["js:(add('Omar'), add('\\u003cb>Zed\\u003c/b>'), $$('#u li').map((x) => x.textContent).join() === 'Asha,Omar,\\u003cb>Zed\\u003c/b>')","After two calls there are three names, and tags in a name stay text.","Do calls ke baad teen naam, aur naam ke tags text hi rahein."]]);`, solution: `<ul id="u"></ul>
<script>
  const names = ['Asha'];
  function draw() {
    u.replaceChildren(...names.map((n) => {
      const li = document.createElement('li');
      li.textContent = n;
      return li;
    }));
  }
  function add(name) {
    names.push(name);
    draw();
  }
  draw();
</script>` } },
    { exercise: { task: { en: 'Undo: every change first puts a copy of `items` on the pile `old`. Write `change(fn)` and `undo()`.', hi: 'Undo: har badlaav pehle `items` ki copy `old` dher par rakhe. `change(fn)` aur `undo()` likho.' }, starter: `<p>One step back</p>
<script>
  let items = [1, 2];
  const old = [];
  function change(fn) {

  }
  function undo() {

  }
</script>`, test: `return ck([["js:(change((l) => l.push(3)), change((l) => l.push(4)), items.join() === '1,2,3,4')","change should run the function on items.","change function ko items par chalaye."],["js:(undo(), items.join() === '1,2,3')","One undo goes back one step.","Ek undo ek kadam wapas."],["js:(undo(), undo(), undo(), items.join() === '1,2')","More undos than changes do nothing.","Badlaav se zyada undo kuch na kare."]]);`, solution: `<p>One step back</p>
<script>
  let items = [1, 2];
  const old = [];
  function change(fn) {
    old.push([...items]);
    fn(items);
  }
  function undo() {
    if (old.length) items = old.pop();
  }
</script>` } },
  ],
};
