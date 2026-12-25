export default {
  id: 'lib-calc-6',
  title: { en: 'Calculators 6', hi: 'Calculators 6' },
  blocks: [
    { en: `Sixty-one small brains. The page is ready, the look is ready; you write the thinking: read the numbers, count, write the answer.

1. Do the first example by hand on paper. Which numbers do you multiply, add, divide?
2. Write the same in JavaScript, with the variables that are already there.
3. Compare with the examples. \`Math.round\`, \`Math.ceil\` (always up) and \`toFixed(1)\` (one digit) make the number nice.`, hi: `Iksath chhote dimaag. Page taiyaar, look taiyaar; tum soch likho: number padho, hisaab karo, jawab likho.

1. Pehla example kaagaz par haath se karo. Kaunse number guna, jod, bhaag?
2. Wahi JavaScript mein likho, jo variables pehle se hain unke saath.
3. Examples se milao. \`Math.round\`, \`Math.ceil\` (hamesha upar) aur \`toFixed(1)\` (ek digit) number ko sundar banate hain.` },
    { h: { en: 'Reading time', hi: 'Reading time' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Reading time.** The page and its look are ready. Write the brain: on every input the \`output\` shows the minutes, rounded up (200 words a minute).

Examples: \`1500\` → \`8 min to read\`, \`200\` → \`1 min to read\`.`, hi: `**Reading time.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye minute, upar round (200 shabd har minute).

Examples: \`1500\` → \`8 min to read\`, \`200\` → \`1 min to read\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Reading time</h1>
  <label>Words <input type="number" name="words" value="1500" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const words = Number(f.words.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=words]').value = '1500', $('[name=words]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"8 min to read\\")","For 1500 there should be: 8 min to read","1500 ke liye ye aana chahiye: 8 min to read"],["js:($('[name=words]').value = '200', $('[name=words]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"1 min to read\\")","For 200 there should be: 1 min to read","200 ke liye ye aana chahiye: 1 min to read"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Reading time</h1>
  <label>Words <input type="number" name="words" value="1500" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const words = Number(f.words.value);
    const r = [Math.ceil(words / 200)];
    out.textContent = \`\${r[0]} min to read\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Speech time', hi: 'Speech time' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Speech time.** The page and its look are ready. Write the brain: on every input the \`output\` shows minutes and seconds at 130 words a minute.

Examples: \`650\` → \`5:00 min\`, \`200\` → \`1:32 min\`.`, hi: `**Speech time.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye 130 shabd/minute par minute aur second.

Examples: \`650\` → \`5:00 min\`, \`200\` → \`1:32 min\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Speech time</h1>
  <label>Words <input type="number" name="words" value="650" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const words = Number(f.words.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=words]').value = '650', $('[name=words]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"5:00 min\\")","For 650 there should be: 5:00 min","650 ke liye ye aana chahiye: 5:00 min"],["js:($('[name=words]').value = '200', $('[name=words]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"1:32 min\\")","For 200 there should be: 1:32 min","200 ke liye ye aana chahiye: 1:32 min"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Speech time</h1>
  <label>Words <input type="number" name="words" value="650" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const words = Number(f.words.value);
    const r = [Math.floor(words / 130), String(Math.round(words / 130 * 60) % 60).padStart(2, '0')];
    out.textContent = \`\${r[0]}:\${r[1]} min\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Pages for a book', hi: 'Pages for a book' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Pages for a book.** The page and its look are ready. Write the brain: on every input the \`output\` shows the pages, rounded up, always even.

Examples: \`30000, 275\` → \`110 pages\`, \`1000, 300\` → \`4 pages\`.`, hi: `**Pages for a book.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye pages, upar round, hamesha even.

Examples: \`30000, 275\` → \`110 pages\`, \`1000, 300\` → \`4 pages\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Pages for a book</h1>
  <label>Words <input type="number" name="words" value="30000" step="any"></label>
  <label>Words on a page <input type="number" name="per" value="275" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const words = Number(f.words.value);
    const per = Number(f.per.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=words]').value = '30000', $('[name=per]').value = '275', $('[name=words]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"110 pages\\")","For 30000, 275 there should be: 110 pages","30000, 275 ke liye ye aana chahiye: 110 pages"],["js:($('[name=words]').value = '1000', $('[name=per]').value = '300', $('[name=words]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"4 pages\\")","For 1000, 300 there should be: 4 pages","1000, 300 ke liye ye aana chahiye: 4 pages"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Pages for a book</h1>
  <label>Words <input type="number" name="words" value="30000" step="any"></label>
  <label>Words on a page <input type="number" name="per" value="275" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const words = Number(f.words.value);
    const per = Number(f.per.value);
    const r = [Math.ceil(words / per / 2) * 2];
    out.textContent = \`\${r[0]} pages\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Boxes for books', hi: 'Boxes for books' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Boxes for books.** The page and its look are ready. Write the brain: on every input the \`output\` shows the boxes, rounded up.

Examples: \`230, 24\` → \`10 boxes\`, \`48, 24\` → \`2 boxes\`.`, hi: `**Boxes for books.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye dabbe, upar round.

Examples: \`230, 24\` → \`10 boxes\`, \`48, 24\` → \`2 boxes\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Boxes for books</h1>
  <label>Books <input type="number" name="books" value="230" step="any"></label>
  <label>Books in a box <input type="number" name="per" value="24" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const books = Number(f.books.value);
    const per = Number(f.per.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=books]').value = '230', $('[name=per]').value = '24', $('[name=books]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"10 boxes\\")","For 230, 24 there should be: 10 boxes","230, 24 ke liye ye aana chahiye: 10 boxes"],["js:($('[name=books]').value = '48', $('[name=per]').value = '24', $('[name=books]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"2 boxes\\")","For 48, 24 there should be: 2 boxes","48, 24 ke liye ye aana chahiye: 2 boxes"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Boxes for books</h1>
  <label>Books <input type="number" name="books" value="230" step="any"></label>
  <label>Books in a box <input type="number" name="per" value="24" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const books = Number(f.books.value);
    const per = Number(f.per.value);
    const r = [Math.ceil(books / per)];
    out.textContent = \`\${r[0]} boxes\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Buses for a trip', hi: 'Buses for a trip' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Buses for a trip.** The page and its look are ready. Write the brain: on every input the \`output\` shows the buses and the empty seats.

Examples: \`130, 45\` → \`3 buses, 5 empty seats\`, \`90, 45\` → \`2 buses, 0 empty seats\`.`, hi: `**Buses for a trip.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye bus aur khaali seat.

Examples: \`130, 45\` → \`3 buses, 5 empty seats\`, \`90, 45\` → \`2 buses, 0 empty seats\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Buses for a trip</h1>
  <label>Children <input type="number" name="p" value="130" step="any"></label>
  <label>Seats in a bus <input type="number" name="s" value="45" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const p = Number(f.p.value);
    const s = Number(f.s.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=p]').value = '130', $('[name=s]').value = '45', $('[name=p]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"3 buses, 5 empty seats\\")","For 130, 45 there should be: 3 buses, 5 empty seats","130, 45 ke liye ye aana chahiye: 3 buses, 5 empty seats"],["js:($('[name=p]').value = '90', $('[name=s]').value = '45', $('[name=p]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"2 buses, 0 empty seats\\")","For 90, 45 there should be: 2 buses, 0 empty seats","90, 45 ke liye ye aana chahiye: 2 buses, 0 empty seats"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Buses for a trip</h1>
  <label>Children <input type="number" name="p" value="130" step="any"></label>
  <label>Seats in a bus <input type="number" name="s" value="45" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const p = Number(f.p.value);
    const s = Number(f.s.value);
    const r = [Math.ceil(p / s), Math.ceil(p / s) * s - p];
    out.textContent = \`\${r[0]} buses, \${r[1]} empty seats\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Leap year', hi: 'Leap year' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Leap year.** The page and its look are ready. Write the brain: on every input the \`output\` shows 28 or 29 days.

Examples: \`2028\` → \`February has 29 days\`, \`2100\` → \`February has 28 days\`, \`2000\` → \`February has 29 days\`.`, hi: `**Leap year.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye 28 ya 29 din.

Examples: \`2028\` → \`February has 29 days\`, \`2100\` → \`February has 28 days\`, \`2000\` → \`February has 29 days\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Leap year</h1>
  <label>Year <input type="number" name="y" value="2028" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const y = Number(f.y.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=y]').value = '2028', $('[name=y]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"February has 29 days\\")","For 2028 there should be: February has 29 days","2028 ke liye ye aana chahiye: February has 29 days"],["js:($('[name=y]').value = '2100', $('[name=y]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"February has 28 days\\")","For 2100 there should be: February has 28 days","2100 ke liye ye aana chahiye: February has 28 days"],["js:($('[name=y]').value = '2000', $('[name=y]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"February has 29 days\\")","For 2000 there should be: February has 29 days","2000 ke liye ye aana chahiye: February has 29 days"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Leap year</h1>
  <label>Year <input type="number" name="y" value="2028" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const y = Number(f.y.value);
    const r = [(y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28];
    out.textContent = \`February has \${r[0]} days\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Even or odd', hi: 'Even or odd' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Even or odd.** The page and its look are ready. Write the brain: on every input the \`output\` shows even or odd.

Examples: \`7\` → \`odd\`, \`12\` → \`even\`.`, hi: `**Even or odd.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye even ya odd.

Examples: \`7\` → \`odd\`, \`12\` → \`even\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Even or odd</h1>
  <label>Number <input type="number" name="n" value="7" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const n = Number(f.n.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=n]').value = '7', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"odd\\")","For 7 there should be: odd","7 ke liye ye aana chahiye: odd"],["js:($('[name=n]').value = '12', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"even\\")","For 12 there should be: even","12 ke liye ye aana chahiye: even"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Even or odd</h1>
  <label>Number <input type="number" name="n" value="7" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const n = Number(f.n.value);
    const r = [n % 2 === 0 ? 'even' : 'odd'];
    out.textContent = \`\${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Roman numbers', hi: 'Roman numbers' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Roman numbers.** The page and its look are ready. Write the brain: on every input the \`output\` shows the Roman number (1 to 3999).

Examples: \`2027\` → \`MMXXVII\`, \`49\` → \`XLIX\`, \`1994\` → \`MCMXCIV\`.`, hi: `**Roman numbers.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye Roman number (1 se 3999).

Examples: \`2027\` → \`MMXXVII\`, \`49\` → \`XLIX\`, \`1994\` → \`MCMXCIV\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Roman numbers</h1>
  <label>Number <input type="number" name="n" value="2027" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const n = Number(f.n.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=n]').value = '2027', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"MMXXVII\\")","For 2027 there should be: MMXXVII","2027 ke liye ye aana chahiye: MMXXVII"],["js:($('[name=n]').value = '49', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"XLIX\\")","For 49 there should be: XLIX","49 ke liye ye aana chahiye: XLIX"],["js:($('[name=n]').value = '1994', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"MCMXCIV\\")","For 1994 there should be: MCMXCIV","1994 ke liye ye aana chahiye: MCMXCIV"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Roman numbers</h1>
  <label>Number <input type="number" name="n" value="2027" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const n = Number(f.n.value);
    const r = [[[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce(([s, r], [v, t]) => [s + t.repeat(Math.floor(r / v)), r % v], ['', n])[0]];
    out.textContent = \`\${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Binary number', hi: 'Binary number' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Binary number.** The page and its look are ready. Write the brain: on every input the \`output\` shows the number written with 0 and 1.

Examples: \`13\` → \`1101\`, \`255\` → \`11111111\`.`, hi: `**Binary number.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye number 0 aur 1 mein.

Examples: \`13\` → \`1101\`, \`255\` → \`11111111\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Binary number</h1>
  <label>Number <input type="number" name="n" value="13" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const n = Number(f.n.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=n]').value = '13', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"1101\\")","For 13 there should be: 1101","13 ke liye ye aana chahiye: 1101"],["js:($('[name=n]').value = '255', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"11111111\\")","For 255 there should be: 11111111","255 ke liye ye aana chahiye: 11111111"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Binary number</h1>
  <label>Number <input type="number" name="n" value="13" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const n = Number(f.n.value);
    const r = [n.toString(2)];
    out.textContent = \`\${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Factorial', hi: 'Factorial' } },
    { result: 9, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Factorial.** The page and its look are ready. Write the brain: on every input the \`output\` shows n × (n − 1) × … × 1.

Examples: \`5\` → \`120\`, \`0\` → \`1\`, \`7\` → \`5040\`.`, hi: `**Factorial.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye n × (n − 1) × … × 1.

Examples: \`5\` → \`120\`, \`0\` → \`1\`, \`7\` → \`5040\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Factorial</h1>
  <label>Number <input type="number" name="n" value="5" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const n = Number(f.n.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=n]').value = '5', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"120\\")","For 5 there should be: 120","5 ke liye ye aana chahiye: 120"],["js:($('[name=n]').value = '0', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"1\\")","For 0 there should be: 1","0 ke liye ye aana chahiye: 1"],["js:($('[name=n]').value = '7', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"5040\\")","For 7 there should be: 5040","7 ke liye ye aana chahiye: 5040"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Factorial</h1>
  <label>Number <input type="number" name="n" value="5" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const n = Number(f.n.value);
    const r = [Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => a * b, 1)];
    out.textContent = \`\${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
  ],
};
