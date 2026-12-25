export default {
  id: 'lib-calc-5',
  title: { en: 'Calculators 5', hi: 'Calculators 5' },
  blocks: [
    { en: `Sixty-one small brains. The page is ready, the look is ready; you write the thinking: read the numbers, count, write the answer.

1. Do the first example by hand on paper. Which numbers do you multiply, add, divide?
2. Write the same in JavaScript, with the variables that are already there.
3. Compare with the examples. \`Math.round\`, \`Math.ceil\` (always up) and \`toFixed(1)\` (one digit) make the number nice.`, hi: `Iksath chhote dimaag. Page taiyaar, look taiyaar; tum soch likho: number padho, hisaab karo, jawab likho.

1. Pehla example kaagaz par haath se karo. Kaunse number guna, jod, bhaag?
2. Wahi JavaScript mein likho, jo variables pehle se hain unke saath.
3. Examples se milao. \`Math.round\`, \`Math.ceil\` (hamesha upar) aur \`toFixed(1)\` (ek digit) number ko sundar banate hain.` },
    { h: { en: 'Print size of a photo', hi: 'Print size of a photo' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Print size of a photo.** The page and its look are ready. Write the brain: on every input the \`output\` shows width and height in cm at 300 dpi, rounded.

Examples: \`3000, 2000\` → \`25 × 17 cm\`, \`1200, 900\` → \`10 × 8 cm\`.`, hi: `**Print size of a photo.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye 300 dpi par chaudai aur lambai cm mein, round karke.

Examples: \`3000, 2000\` → \`25 × 17 cm\`, \`1200, 900\` → \`10 × 8 cm\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Print size of a photo</h1>
  <label>Pixels wide <input type="number" name="w" value="3000" step="any"></label>
  <label>Pixels high <input type="number" name="h" value="2000" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const w = Number(f.w.value);
    const h = Number(f.h.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=w]').value = '3000', $('[name=h]').value = '2000', $('[name=w]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"25 × 17 cm\\")","For 3000, 2000 there should be: 25 × 17 cm","3000, 2000 ke liye ye aana chahiye: 25 × 17 cm"],["js:($('[name=w]').value = '1200', $('[name=h]').value = '900', $('[name=w]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"10 × 8 cm\\")","For 1200, 900 there should be: 10 × 8 cm","1200, 900 ke liye ye aana chahiye: 10 × 8 cm"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Print size of a photo</h1>
  <label>Pixels wide <input type="number" name="w" value="3000" step="any"></label>
  <label>Pixels high <input type="number" name="h" value="2000" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const w = Number(f.w.value);
    const h = Number(f.h.value);
    const r = [Math.round(w / 300 * 2.54), Math.round(h / 300 * 2.54)];
    out.textContent = \`\${r[0]} × \${r[1]} cm\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Pixels to rem', hi: 'Pixels to rem' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Pixels to rem.** The page and its look are ready. Write the brain: on every input the \`output\` shows the rem.

Examples: \`24\` → \`1.5rem\`, \`16\` → \`1rem\`.`, hi: `**Pixels to rem.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye rem.

Examples: \`24\` → \`1.5rem\`, \`16\` → \`1rem\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Pixels to rem</h1>
  <label>Pixels <input type="number" name="px" value="24" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const px = Number(f.px.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=px]').value = '24', $('[name=px]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"1.5rem\\")","For 24 there should be: 1.5rem","24 ke liye ye aana chahiye: 1.5rem"],["js:($('[name=px]').value = '16', $('[name=px]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"1rem\\")","For 16 there should be: 1rem","16 ke liye ye aana chahiye: 1rem"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Pixels to rem</h1>
  <label>Pixels <input type="number" name="px" value="24" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const px = Number(f.px.value);
    const r = [px / 16];
    out.textContent = \`\${r[0]}rem\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Photo shape', hi: 'Photo shape' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Photo shape.** The page and its look are ready. Write the brain: on every input the \`output\` shows the height for this width at 16 to 9, rounded.

Examples: \`1280\` → \`720 px high\`, \`1000\` → \`563 px high\`.`, hi: `**Photo shape.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye is chaudai par 16:9 ki lambai, round karke.

Examples: \`1280\` → \`720 px high\`, \`1000\` → \`563 px high\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Photo shape</h1>
  <label>Width in px <input type="number" name="w" value="1280" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const w = Number(f.w.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=w]').value = '1280', $('[name=w]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"720 px high\\")","For 1280 there should be: 720 px high","1280 ke liye ye aana chahiye: 720 px high"],["js:($('[name=w]').value = '1000', $('[name=w]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"563 px high\\")","For 1000 there should be: 563 px high","1000 ke liye ye aana chahiye: 563 px high"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Photo shape</h1>
  <label>Width in px <input type="number" name="w" value="1280" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const w = Number(f.w.value);
    const r = [Math.round(w * 9 / 16)];
    out.textContent = \`\${r[0]} px high\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Rice for guests', hi: 'Rice for guests' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Rice for guests.** The page and its look are ready. Write the brain: on every input the \`output\` shows the grams of rice and the cups of water (75 g for each, 200 g is a cup, double water).

Examples: \`8\` → \`600 g rice, 6 cups of water\`, \`4\` → \`300 g rice, 3 cups of water\`.`, hi: `**Rice for guests.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye chawal gram mein aur paani cup mein (har ek 75 g, 200 g ek cup, dugna paani).

Examples: \`8\` → \`600 g rice, 6 cups of water\`, \`4\` → \`300 g rice, 3 cups of water\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Rice for guests</h1>
  <label>Guests <input type="number" name="n" value="8" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const n = Number(f.n.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=n]').value = '8', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"600 g rice, 6 cups of water\\")","For 8 there should be: 600 g rice, 6 cups of water","8 ke liye ye aana chahiye: 600 g rice, 6 cups of water"],["js:($('[name=n]').value = '4', $('[name=n]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"300 g rice, 3 cups of water\\")","For 4 there should be: 300 g rice, 3 cups of water","4 ke liye ye aana chahiye: 300 g rice, 3 cups of water"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Rice for guests</h1>
  <label>Guests <input type="number" name="n" value="8" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const n = Number(f.n.value);
    const r = [n * 75, n * 75 / 200 * 2];
    out.textContent = \`\${r[0]} g rice, \${r[1]} cups of water\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Bigger recipe', hi: 'Bigger recipe' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Bigger recipe.** The page and its look are ready. Write the brain: on every input the \`output\` shows the new amount.

Examples: \`250, 4, 10\` → \`625 g\`, \`100, 2, 3\` → \`150 g\`.`, hi: `**Bigger recipe.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye nayi maatra.

Examples: \`250, 4, 10\` → \`625 g\`, \`100, 2, 3\` → \`150 g\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Bigger recipe</h1>
  <label>Amount in g <input type="number" name="g" value="250" step="any"></label>
  <label>For people <input type="number" name="from" value="4" step="any"></label>
  <label>Now for <input type="number" name="to" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const g = Number(f.g.value);
    const from = Number(f.from.value);
    const to = Number(f.to.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=g]').value = '250', $('[name=from]').value = '4', $('[name=to]').value = '10', $('[name=g]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"625 g\\")","For 250, 4, 10 there should be: 625 g","250, 4, 10 ke liye ye aana chahiye: 625 g"],["js:($('[name=g]').value = '100', $('[name=from]').value = '2', $('[name=to]').value = '3', $('[name=g]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"150 g\\")","For 100, 2, 3 there should be: 150 g","100, 2, 3 ke liye ye aana chahiye: 150 g"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Bigger recipe</h1>
  <label>Amount in g <input type="number" name="g" value="250" step="any"></label>
  <label>For people <input type="number" name="from" value="4" step="any"></label>
  <label>Now for <input type="number" name="to" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const g = Number(f.g.value);
    const from = Number(f.from.value);
    const to = Number(f.to.value);
    const r = [g / from * to];
    out.textContent = \`\${r[0]} g\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Tea for the office', hi: 'Tea for the office' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Tea for the office.** The page and its look are ready. Write the brain: on every input the \`output\` shows the cups a month and the cost, 22 days.

Examples: \`12, 2, 10\` → \`528 cups, ₹5280\`, \`5, 1, 12\` → \`110 cups, ₹1320\`.`, hi: `**Tea for the office.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye mahine ke cup aur kharcha, 22 din.

Examples: \`12, 2, 10\` → \`528 cups, ₹5280\`, \`5, 1, 12\` → \`110 cups, ₹1320\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Tea for the office</h1>
  <label>People <input type="number" name="p" value="12" step="any"></label>
  <label>Cups a day <input type="number" name="c" value="2" step="any"></label>
  <label>Price of a cup <input type="number" name="price" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const p = Number(f.p.value);
    const c = Number(f.c.value);
    const price = Number(f.price.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=p]').value = '12', $('[name=c]').value = '2', $('[name=price]').value = '10', $('[name=p]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"528 cups, ₹5280\\")","For 12, 2, 10 there should be: 528 cups, ₹5280","12, 2, 10 ke liye ye aana chahiye: 528 cups, ₹5280"],["js:($('[name=p]').value = '5', $('[name=c]').value = '1', $('[name=price]').value = '12', $('[name=p]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"110 cups, ₹1320\\")","For 5, 1, 12 there should be: 110 cups, ₹1320","5, 1, 12 ke liye ye aana chahiye: 110 cups, ₹1320"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Tea for the office</h1>
  <label>People <input type="number" name="p" value="12" step="any"></label>
  <label>Cups a day <input type="number" name="c" value="2" step="any"></label>
  <label>Price of a cup <input type="number" name="price" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const p = Number(f.p.value);
    const c = Number(f.c.value);
    const price = Number(f.price.value);
    const r = [p * c * 22, p * c * 22 * price];
    out.textContent = \`\${r[0]} cups, ₹\${r[1]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Hourly wage', hi: 'Hourly wage' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Hourly wage.** The page and its look are ready. Write the brain: on every input the \`output\` shows the wage for each hour, rounded.

Examples: \`24000, 40\` → \`₹138 an hour\`, \`52000, 30\` → \`₹400 an hour\`.`, hi: `**Hourly wage.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye har ghante ka paisa, round karke.

Examples: \`24000, 40\` → \`₹138 an hour\`, \`52000, 30\` → \`₹400 an hour\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Hourly wage</h1>
  <label>Salary a month <input type="number" name="month" value="24000" step="any"></label>
  <label>Hours a week <input type="number" name="hours" value="40" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const month = Number(f.month.value);
    const hours = Number(f.hours.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=month]').value = '24000', $('[name=hours]').value = '40', $('[name=month]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"₹138 an hour\\")","For 24000, 40 there should be: ₹138 an hour","24000, 40 ke liye ye aana chahiye: ₹138 an hour"],["js:($('[name=month]').value = '52000', $('[name=hours]').value = '30', $('[name=month]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"₹400 an hour\\")","For 52000, 30 there should be: ₹400 an hour","52000, 30 ke liye ye aana chahiye: ₹400 an hour"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Hourly wage</h1>
  <label>Salary a month <input type="number" name="month" value="24000" step="any"></label>
  <label>Hours a week <input type="number" name="hours" value="40" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const month = Number(f.month.value);
    const hours = Number(f.hours.value);
    const r = [Math.round(month / (hours * 52 / 12))];
    out.textContent = \`₹\${r[0]} an hour\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Price for a job', hi: 'Price for a job' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Price for a job.** The page and its look are ready. Write the brain: on every input the \`output\` shows hours times wage, and a quarter on top.

Examples: \`12, 400\` → \`Cost ₹4800, ask ₹6000\`, \`4, 500\` → \`Cost ₹2000, ask ₹2500\`.`, hi: `**Price for a job.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye ghante × rate, aur upar se chauthai.

Examples: \`12, 400\` → \`Cost ₹4800, ask ₹6000\`, \`4, 500\` → \`Cost ₹2000, ask ₹2500\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Price for a job</h1>
  <label>Hours <input type="number" name="hours" value="12" step="any"></label>
  <label>₹ an hour <input type="number" name="rate" value="400" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const hours = Number(f.hours.value);
    const rate = Number(f.rate.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=hours]').value = '12', $('[name=rate]').value = '400', $('[name=hours]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Cost ₹4800, ask ₹6000\\")","For 12, 400 there should be: Cost ₹4800, ask ₹6000","12, 400 ke liye ye aana chahiye: Cost ₹4800, ask ₹6000"],["js:($('[name=hours]').value = '4', $('[name=rate]').value = '500', $('[name=hours]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Cost ₹2000, ask ₹2500\\")","For 4, 500 there should be: Cost ₹2000, ask ₹2500","4, 500 ke liye ye aana chahiye: Cost ₹2000, ask ₹2500"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Price for a job</h1>
  <label>Hours <input type="number" name="hours" value="12" step="any"></label>
  <label>₹ an hour <input type="number" name="rate" value="400" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const hours = Number(f.hours.value);
    const rate = Number(f.rate.value);
    const r = [hours * rate, hours * rate * 1.25];
    out.textContent = \`Cost ₹\${r[0]}, ask ₹\${r[1]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Profit', hi: 'Profit' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Profit.** The page and its look are ready. Write the brain: on every input the \`output\` shows the profit and the percent of the cost, rounded.

Examples: \`80, 100\` → \`₹20, that is 25 %\`, \`50, 40\` → \`₹-10, that is -20 %\`.`, hi: `**Profit.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye munaafa aur laagat ka percent, round karke.

Examples: \`80, 100\` → \`₹20, that is 25 %\`, \`50, 40\` → \`₹-10, that is -20 %\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Profit</h1>
  <label>Bought for <input type="number" name="buy" value="80" step="any"></label>
  <label>Sold for <input type="number" name="sell" value="100" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const buy = Number(f.buy.value);
    const sell = Number(f.sell.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=buy]').value = '80', $('[name=sell]').value = '100', $('[name=buy]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"₹20, that is 25 %\\")","For 80, 100 there should be: ₹20, that is 25 %","80, 100 ke liye ye aana chahiye: ₹20, that is 25 %"],["js:($('[name=buy]').value = '50', $('[name=sell]').value = '40', $('[name=buy]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"₹-10, that is -20 %\\")","For 50, 40 there should be: ₹-10, that is -20 %","50, 40 ke liye ye aana chahiye: ₹-10, that is -20 %"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Profit</h1>
  <label>Bought for <input type="number" name="buy" value="80" step="any"></label>
  <label>Sold for <input type="number" name="sell" value="100" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const buy = Number(f.buy.value);
    const sell = Number(f.sell.value);
    const r = [sell - buy, Math.round((sell - buy) / buy * 100)];
    out.textContent = \`₹\${r[0]}, that is \${r[1]} %\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Break even', hi: 'Break even' } },
    { result: 9, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Break even.** The page and its look are ready. Write the brain: on every input the \`output\` shows the pieces you must sell, rounded up.

Examples: \`5000, 30, 50\` → \`250 pieces\`, \`1000, 3, 10\` → \`143 pieces\`.`, hi: `**Break even.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye kitne piece bechne honge, upar round.

Examples: \`5000, 30, 50\` → \`250 pieces\`, \`1000, 3, 10\` → \`143 pieces\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Break even</h1>
  <label>Fixed cost <input type="number" name="fixed" value="5000" step="any"></label>
  <label>Cost of a piece <input type="number" name="cost" value="30" step="any"></label>
  <label>Price of a piece <input type="number" name="price" value="50" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const fixed = Number(f.fixed.value);
    const cost = Number(f.cost.value);
    const price = Number(f.price.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=fixed]').value = '5000', $('[name=cost]').value = '30', $('[name=price]').value = '50', $('[name=fixed]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"250 pieces\\")","For 5000, 30, 50 there should be: 250 pieces","5000, 30, 50 ke liye ye aana chahiye: 250 pieces"],["js:($('[name=fixed]').value = '1000', $('[name=cost]').value = '3', $('[name=price]').value = '10', $('[name=fixed]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"143 pieces\\")","For 1000, 3, 10 there should be: 143 pieces","1000, 3, 10 ke liye ye aana chahiye: 143 pieces"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Break even</h1>
  <label>Fixed cost <input type="number" name="fixed" value="5000" step="any"></label>
  <label>Cost of a piece <input type="number" name="cost" value="30" step="any"></label>
  <label>Price of a piece <input type="number" name="price" value="50" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const fixed = Number(f.fixed.value);
    const cost = Number(f.cost.value);
    const price = Number(f.price.value);
    const r = [Math.ceil(fixed / (price - cost))];
    out.textContent = \`\${r[0]} pieces\`;
  }
  f.oninput = count;
  count();
</script>` } },
  ],
};
