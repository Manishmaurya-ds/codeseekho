export default {
  id: 'lib-calc-3',
  title: { en: 'Calculators 3', hi: 'Calculators 3' },
  blocks: [
    { en: `Sixty-one small brains. The page is ready, the look is ready; you write the thinking: read the numbers, count, write the answer.

1. Do the first example by hand on paper. Which numbers do you multiply, add, divide?
2. Write the same in JavaScript, with the variables that are already there.
3. Compare with the examples. \`Math.round\`, \`Math.ceil\` (always up) and \`toFixed(1)\` (one digit) make the number nice.`, hi: `Iksath chhote dimaag. Page taiyaar, look taiyaar; tum soch likho: number padho, hisaab karo, jawab likho.

1. Pehla example kaagaz par haath se karo. Kaunse number guna, jod, bhaag?
2. Wahi JavaScript mein likho, jo variables pehle se hain unke saath.
3. Examples se milao. \`Math.round\`, \`Math.ceil\` (hamesha upar) aur \`toFixed(1)\` (ek digit) number ko sundar banate hain.` },
    { h: { en: 'Acres to square metres', hi: 'Acres to square metres' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Acres to square metres.** The page and its look are ready. Write the brain: on every input the \`output\` shows the square metres, rounded.

Examples: \`2\` → \`8094 m²\`, \`0.5\` → \`2023 m²\`.`, hi: `**Acres to square metres.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye square metre, round karke.

Examples: \`2\` → \`8094 m²\`, \`0.5\` → \`2023 m²\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Acres to square metres</h1>
  <label>Acres <input type="number" name="a" value="2" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const a = Number(f.a.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=a]').value = '2', $('[name=a]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"8094 m²\\")","For 2 there should be: 8094 m²","2 ke liye ye aana chahiye: 8094 m²"],["js:($('[name=a]').value = '0.5', $('[name=a]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"2023 m²\\")","For 0.5 there should be: 2023 m²","0.5 ke liye ye aana chahiye: 2023 m²"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Acres to square metres</h1>
  <label>Acres <input type="number" name="a" value="2" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const a = Number(f.a.value);
    const r = [Math.round(a * 4046.86)];
    out.textContent = \`\${r[0]} m²\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Rupees to dollars', hi: 'Rupees to dollars' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Rupees to dollars.** The page and its look are ready. Write the brain: on every input the \`output\` shows the dollars, two digits.

Examples: \`1000, 85\` → \`11.76 dollars\`, \`170, 85\` → \`2.00 dollars\`.`, hi: `**Rupees to dollars.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye dollar, do digit.

Examples: \`1000, 85\` → \`11.76 dollars\`, \`170, 85\` → \`2.00 dollars\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Rupees to dollars</h1>
  <label>Rupees <input type="number" name="rs" value="1000" step="any"></label>
  <label>Rupees for one dollar <input type="number" name="rate" value="85" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const rs = Number(f.rs.value);
    const rate = Number(f.rate.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=rs]').value = '1000', $('[name=rate]').value = '85', $('[name=rs]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"11.76 dollars\\")","For 1000, 85 there should be: 11.76 dollars","1000, 85 ke liye ye aana chahiye: 11.76 dollars"],["js:($('[name=rs]').value = '170', $('[name=rate]').value = '85', $('[name=rs]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"2.00 dollars\\")","For 170, 85 there should be: 2.00 dollars","170, 85 ke liye ye aana chahiye: 2.00 dollars"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Rupees to dollars</h1>
  <label>Rupees <input type="number" name="rs" value="1000" step="any"></label>
  <label>Rupees for one dollar <input type="number" name="rate" value="85" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const rs = Number(f.rs.value);
    const rate = Number(f.rate.value);
    const r = [(rs / rate).toFixed(2)];
    out.textContent = \`\${r[0]} dollars\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Gold for a ring', hi: 'Gold for a ring' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Gold for a ring.** The page and its look are ready. Write the brain: on every input the \`output\` shows the price of the gold with the making charge.

Examples: \`4, 9000, 10\` → \`₹39600\`, \`2, 8000, 5\` → \`₹16800\`.`, hi: `**Gold for a ring.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye banane ke charge ke saath sone ka daam.

Examples: \`4, 9000, 10\` → \`₹39600\`, \`2, 8000, 5\` → \`₹16800\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Gold for a ring</h1>
  <label>Grams <input type="number" name="g" value="4" step="any"></label>
  <label>Price per gram <input type="number" name="price" value="9000" step="any"></label>
  <label>Making charge in % <input type="number" name="make" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const g = Number(f.g.value);
    const price = Number(f.price.value);
    const make = Number(f.make.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=g]').value = '4', $('[name=price]').value = '9000', $('[name=make]').value = '10', $('[name=g]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"₹39600\\")","For 4, 9000, 10 there should be: ₹39600","4, 9000, 10 ke liye ye aana chahiye: ₹39600"],["js:($('[name=g]').value = '2', $('[name=price]').value = '8000', $('[name=make]').value = '5', $('[name=g]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"₹16800\\")","For 2, 8000, 5 there should be: ₹16800","2, 8000, 5 ke liye ye aana chahiye: ₹16800"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Gold for a ring</h1>
  <label>Grams <input type="number" name="g" value="4" step="any"></label>
  <label>Price per gram <input type="number" name="price" value="9000" step="any"></label>
  <label>Making charge in % <input type="number" name="make" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const g = Number(f.g.value);
    const price = Number(f.price.value);
    const make = Number(f.make.value);
    const r = [Math.round(g * price * (1 + make / 100))];
    out.textContent = \`₹\${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Percentage of marks', hi: 'Percentage of marks' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Percentage of marks.** The page and its look are ready. Write the brain: on every input the \`output\` shows the percent, one digit.

Examples: \`412, 500\` → \`82.4 %\`, \`30, 40\` → \`75.0 %\`.`, hi: `**Percentage of marks.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye percent, ek digit.

Examples: \`412, 500\` → \`82.4 %\`, \`30, 40\` → \`75.0 %\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Percentage of marks</h1>
  <label>Marks <input type="number" name="got" value="412" step="any"></label>
  <label>Out of <input type="number" name="all" value="500" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const got = Number(f.got.value);
    const all = Number(f.all.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=got]').value = '412', $('[name=all]').value = '500', $('[name=got]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"82.4 %\\")","For 412, 500 there should be: 82.4 %","412, 500 ke liye ye aana chahiye: 82.4 %"],["js:($('[name=got]').value = '30', $('[name=all]').value = '40', $('[name=got]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"75.0 %\\")","For 30, 40 there should be: 75.0 %","30, 40 ke liye ye aana chahiye: 75.0 %"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Percentage of marks</h1>
  <label>Marks <input type="number" name="got" value="412" step="any"></label>
  <label>Out of <input type="number" name="all" value="500" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const got = Number(f.got.value);
    const all = Number(f.all.value);
    const r = [(got / all * 100).toFixed(1)];
    out.textContent = \`\${r[0]} %\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Marks you still need', hi: 'Marks you still need' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Marks you still need.** The page and its look are ready. Write the brain: on every input the \`output\` shows the marks needed in the last test for this average.

Examples: \`230, 4, 80\` → \`You need 90 marks\`, \`150, 3, 70\` → \`You need 60 marks\`.`, hi: `**Marks you still need.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye average ke liye aakhri test mein kitne marks.

Examples: \`230, 4, 80\` → \`You need 90 marks\`, \`150, 3, 70\` → \`You need 60 marks\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Marks you still need</h1>
  <label>Marks so far <input type="number" name="sum" value="230" step="any"></label>
  <label>Tests in all <input type="number" name="tests" value="4" step="any"></label>
  <label>Average you want <input type="number" name="goal" value="80" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const sum = Number(f.sum.value);
    const tests = Number(f.tests.value);
    const goal = Number(f.goal.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=sum]').value = '230', $('[name=tests]').value = '4', $('[name=goal]').value = '80', $('[name=sum]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"You need 90 marks\\")","For 230, 4, 80 there should be: You need 90 marks","230, 4, 80 ke liye ye aana chahiye: You need 90 marks"],["js:($('[name=sum]').value = '150', $('[name=tests]').value = '3', $('[name=goal]').value = '70', $('[name=sum]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"You need 60 marks\\")","For 150, 3, 70 there should be: You need 60 marks","150, 3, 70 ke liye ye aana chahiye: You need 60 marks"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Marks you still need</h1>
  <label>Marks so far <input type="number" name="sum" value="230" step="any"></label>
  <label>Tests in all <input type="number" name="tests" value="4" step="any"></label>
  <label>Average you want <input type="number" name="goal" value="80" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const sum = Number(f.sum.value);
    const tests = Number(f.tests.value);
    const goal = Number(f.goal.value);
    const r = [goal * tests - sum];
    out.textContent = \`You need \${r[0]} marks\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Average of three', hi: 'Average of three' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Average of three.** The page and its look are ready. Write the brain: on every input the \`output\` shows the average, one digit.

Examples: \`7, 8, 9\` → \`Average 8.0\`, \`1, 2, 2\` → \`Average 1.7\`.`, hi: `**Average of three.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye average, ek digit.

Examples: \`7, 8, 9\` → \`Average 8.0\`, \`1, 2, 2\` → \`Average 1.7\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Average of three</h1>
  <label>First <input type="number" name="a" value="7" step="any"></label>
  <label>Second <input type="number" name="b" value="8" step="any"></label>
  <label>Third <input type="number" name="c" value="9" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const a = Number(f.a.value);
    const b = Number(f.b.value);
    const c = Number(f.c.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=a]').value = '7', $('[name=b]').value = '8', $('[name=c]').value = '9', $('[name=a]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Average 8.0\\")","For 7, 8, 9 there should be: Average 8.0","7, 8, 9 ke liye ye aana chahiye: Average 8.0"],["js:($('[name=a]').value = '1', $('[name=b]').value = '2', $('[name=c]').value = '2', $('[name=a]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Average 1.7\\")","For 1, 2, 2 there should be: Average 1.7","1, 2, 2 ke liye ye aana chahiye: Average 1.7"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Average of three</h1>
  <label>First <input type="number" name="a" value="7" step="any"></label>
  <label>Second <input type="number" name="b" value="8" step="any"></label>
  <label>Third <input type="number" name="c" value="9" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const a = Number(f.a.value);
    const b = Number(f.b.value);
    const c = Number(f.c.value);
    const r = [((a + b + c) / 3).toFixed(1)];
    out.textContent = \`Average \${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Grade points', hi: 'Grade points' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Grade points.** The page and its look are ready. Write the brain: on every input the \`output\` shows the grade point average of two subjects, two digits.

Examples: \`9, 4, 7, 2\` → \`GPA 8.33\`, \`10, 3, 10, 3\` → \`GPA 10.00\`.`, hi: `**Grade points.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye do subjects ka grade average, do digit.

Examples: \`9, 4, 7, 2\` → \`GPA 8.33\`, \`10, 3, 10, 3\` → \`GPA 10.00\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Grade points</h1>
  <label>Grade 1 <input type="number" name="g1" value="9" step="any"></label>
  <label>Credits 1 <input type="number" name="k1" value="4" step="any"></label>
  <label>Grade 2 <input type="number" name="g2" value="7" step="any"></label>
  <label>Credits 2 <input type="number" name="k2" value="2" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const g1 = Number(f.g1.value);
    const k1 = Number(f.k1.value);
    const g2 = Number(f.g2.value);
    const k2 = Number(f.k2.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=g1]').value = '9', $('[name=k1]').value = '4', $('[name=g2]').value = '7', $('[name=k2]').value = '2', $('[name=g1]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"GPA 8.33\\")","For 9, 4, 7, 2 there should be: GPA 8.33","9, 4, 7, 2 ke liye ye aana chahiye: GPA 8.33"],["js:($('[name=g1]').value = '10', $('[name=k1]').value = '3', $('[name=g2]').value = '10', $('[name=k2]').value = '3', $('[name=g1]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"GPA 10.00\\")","For 10, 3, 10, 3 there should be: GPA 10.00","10, 3, 10, 3 ke liye ye aana chahiye: GPA 10.00"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Grade points</h1>
  <label>Grade 1 <input type="number" name="g1" value="9" step="any"></label>
  <label>Credits 1 <input type="number" name="k1" value="4" step="any"></label>
  <label>Grade 2 <input type="number" name="g2" value="7" step="any"></label>
  <label>Credits 2 <input type="number" name="k2" value="2" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const g1 = Number(f.g1.value);
    const k1 = Number(f.k1.value);
    const g2 = Number(f.g2.value);
    const k2 = Number(f.k2.value);
    const r = [((g1 * k1 + g2 * k2) / (k1 + k2)).toFixed(2)];
    out.textContent = \`GPA \${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Attendance', hi: 'Attendance' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Attendance.** The page and its look are ready. Write the brain: on every input the \`output\` shows the percent, rounded.

Examples: \`66, 80\` → \`83 % present\`, \`75, 100\` → \`75 % present\`.`, hi: `**Attendance.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye percent, round karke.

Examples: \`66, 80\` → \`83 % present\`, \`75, 100\` → \`75 % present\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Attendance</h1>
  <label>Days present <input type="number" name="there" value="66" step="any"></label>
  <label>Days in all <input type="number" name="all" value="80" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const there = Number(f.there.value);
    const all = Number(f.all.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=there]').value = '66', $('[name=all]').value = '80', $('[name=there]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"83 % present\\")","For 66, 80 there should be: 83 % present","66, 80 ke liye ye aana chahiye: 83 % present"],["js:($('[name=there]').value = '75', $('[name=all]').value = '100', $('[name=there]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"75 % present\\")","For 75, 100 there should be: 75 % present","75, 100 ke liye ye aana chahiye: 75 % present"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Attendance</h1>
  <label>Days present <input type="number" name="there" value="66" step="any"></label>
  <label>Days in all <input type="number" name="all" value="80" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const there = Number(f.there.value);
    const all = Number(f.all.value);
    const r = [Math.round(there / all * 100)];
    out.textContent = \`\${r[0]} % present\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Area of a circle', hi: 'Area of a circle' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Area of a circle.** The page and its look are ready. Write the brain: on every input the \`output\` shows the area, two digits.

Examples: \`5\` → \`78.54 cm²\`, \`1\` → \`3.14 cm²\`.`, hi: `**Area of a circle.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye area, do digit.

Examples: \`5\` → \`78.54 cm²\`, \`1\` → \`3.14 cm²\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Area of a circle</h1>
  <label>Radius in cm <input type="number" name="rad" value="5" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const rad = Number(f.rad.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=rad]').value = '5', $('[name=rad]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"78.54 cm²\\")","For 5 there should be: 78.54 cm²","5 ke liye ye aana chahiye: 78.54 cm²"],["js:($('[name=rad]').value = '1', $('[name=rad]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"3.14 cm²\\")","For 1 there should be: 3.14 cm²","1 ke liye ye aana chahiye: 3.14 cm²"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Area of a circle</h1>
  <label>Radius in cm <input type="number" name="rad" value="5" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const rad = Number(f.rad.value);
    const r = [(Math.PI * rad * rad).toFixed(2)];
    out.textContent = \`\${r[0]} cm²\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Paint for a room', hi: 'Paint for a room' } },
    { result: 9, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Paint for a room.** The page and its look are ready. Write the brain: on every input the \`output\` shows the litres, rounded up.

Examples: \`12, 3, 10\` → \`4 litres of paint\`, \`10, 2.5, 10\` → \`3 litres of paint\`.`, hi: `**Paint for a room.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye litre, upar round.

Examples: \`12, 3, 10\` → \`4 litres of paint\`, \`10, 2.5, 10\` → \`3 litres of paint\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Paint for a room</h1>
  <label>Wall width in m <input type="number" name="w" value="12" step="any"></label>
  <label>Height in m <input type="number" name="h" value="3" step="any"></label>
  <label>Square metres per litre <input type="number" name="per" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const w = Number(f.w.value);
    const h = Number(f.h.value);
    const per = Number(f.per.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=w]').value = '12', $('[name=h]').value = '3', $('[name=per]').value = '10', $('[name=w]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"4 litres of paint\\")","For 12, 3, 10 there should be: 4 litres of paint","12, 3, 10 ke liye ye aana chahiye: 4 litres of paint"],["js:($('[name=w]').value = '10', $('[name=h]').value = '2.5', $('[name=per]').value = '10', $('[name=w]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"3 litres of paint\\")","For 10, 2.5, 10 there should be: 3 litres of paint","10, 2.5, 10 ke liye ye aana chahiye: 3 litres of paint"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Paint for a room</h1>
  <label>Wall width in m <input type="number" name="w" value="12" step="any"></label>
  <label>Height in m <input type="number" name="h" value="3" step="any"></label>
  <label>Square metres per litre <input type="number" name="per" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const w = Number(f.w.value);
    const h = Number(f.h.value);
    const per = Number(f.per.value);
    const r = [Math.ceil(w * h / per)];
    out.textContent = \`\${r[0]} litres of paint\`;
  }
  f.oninput = count;
  count();
</script>` } },
  ],
};
