export default {
  id: 'lib-calc-4',
  title: { en: 'Calculators 4', hi: 'Calculators 4' },
  blocks: [
    { en: `Sixty-one small brains. The page is ready, the look is ready; you write the thinking: read the numbers, count, write the answer.

1. Do the first example by hand on paper. Which numbers do you multiply, add, divide?
2. Write the same in JavaScript, with the variables that are already there.
3. Compare with the examples. \`Math.round\`, \`Math.ceil\` (always up) and \`toFixed(1)\` (one digit) make the number nice.`, hi: `Iksath chhote dimaag. Page taiyaar, look taiyaar; tum soch likho: number padho, hisaab karo, jawab likho.

1. Pehla example kaagaz par haath se karo. Kaunse number guna, jod, bhaag?
2. Wahi JavaScript mein likho, jo variables pehle se hain unke saath.
3. Examples se milao. \`Math.round\`, \`Math.ceil\` (hamesha upar) aur \`toFixed(1)\` (ek digit) number ko sundar banate hain.` },
    { h: { en: 'Tiles for a floor', hi: 'Tiles for a floor' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Tiles for a floor.** The page and its look are ready. Write the brain: on every input the \`output\` shows the number of tiles, rounded up, with 10 % more for breakage.

Examples: \`300, 400, 50\` → \`53 tiles\`, \`200, 200, 20\` → \`111 tiles\`.`, hi: `**Tiles for a floor.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye tiles ki ginti, 10 % extra, upar round.

Examples: \`300, 400, 50\` → \`53 tiles\`, \`200, 200, 20\` → \`111 tiles\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Tiles for a floor</h1>
  <label>Room width in cm <input type="number" name="w" value="300" step="any"></label>
  <label>Room length in cm <input type="number" name="l" value="400" step="any"></label>
  <label>Tile in cm <input type="number" name="t" value="50" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const w = Number(f.w.value);
    const l = Number(f.l.value);
    const t = Number(f.t.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=w]').value = '300', $('[name=l]').value = '400', $('[name=t]').value = '50', $('[name=w]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"53 tiles\\")","For 300, 400, 50 there should be: 53 tiles","300, 400, 50 ke liye ye aana chahiye: 53 tiles"],["js:($('[name=w]').value = '200', $('[name=l]').value = '200', $('[name=t]').value = '20', $('[name=w]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"111 tiles\\")","For 200, 200, 20 there should be: 111 tiles","200, 200, 20 ke liye ye aana chahiye: 111 tiles"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Tiles for a floor</h1>
  <label>Room width in cm <input type="number" name="w" value="300" step="any"></label>
  <label>Room length in cm <input type="number" name="l" value="400" step="any"></label>
  <label>Tile in cm <input type="number" name="t" value="50" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const w = Number(f.w.value);
    const l = Number(f.l.value);
    const t = Number(f.t.value);
    const r = [Math.ceil(w * l / (t * t) * 1.1)];
    out.textContent = \`\${r[0]} tiles\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Pythagoras', hi: 'Pythagoras' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Pythagoras.** The page and its look are ready. Write the brain: on every input the \`output\` shows the long side, two digits.

Examples: \`3, 4\` → \`c = 5.00\`, \`1, 1\` → \`c = 1.41\`.`, hi: `**Pythagoras.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye lambi side, do digit.

Examples: \`3, 4\` → \`c = 5.00\`, \`1, 1\` → \`c = 1.41\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Pythagoras</h1>
  <label>Side a <input type="number" name="a" value="3" step="any"></label>
  <label>Side b <input type="number" name="b" value="4" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const a = Number(f.a.value);
    const b = Number(f.b.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=a]').value = '3', $('[name=b]').value = '4', $('[name=a]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"c = 5.00\\")","For 3, 4 there should be: c = 5.00","3, 4 ke liye ye aana chahiye: c = 5.00"],["js:($('[name=a]').value = '1', $('[name=b]').value = '1', $('[name=a]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"c = 1.41\\")","For 1, 1 there should be: c = 1.41","1, 1 ke liye ye aana chahiye: c = 1.41"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Pythagoras</h1>
  <label>Side a <input type="number" name="a" value="3" step="any"></label>
  <label>Side b <input type="number" name="b" value="4" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const a = Number(f.a.value);
    const b = Number(f.b.value);
    const r = [Math.sqrt(a * a + b * b).toFixed(2)];
    out.textContent = \`c = \${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Water a day', hi: 'Water a day' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Water a day.** The page and its look are ready. Write the brain: on every input the \`output\` shows the litres, one digit (35 ml for each kilo).

Examples: \`60\` → \`2.1 litres\`, \`80\` → \`2.8 litres\`.`, hi: `**Water a day.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye litre, ek digit (har kilo par 35 ml).

Examples: \`60\` → \`2.1 litres\`, \`80\` → \`2.8 litres\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Water a day</h1>
  <label>Weight in kg <input type="number" name="kg" value="60" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const kg = Number(f.kg.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=kg]').value = '60', $('[name=kg]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"2.1 litres\\")","For 60 there should be: 2.1 litres","60 ke liye ye aana chahiye: 2.1 litres"],["js:($('[name=kg]').value = '80', $('[name=kg]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"2.8 litres\\")","For 80 there should be: 2.8 litres","80 ke liye ye aana chahiye: 2.8 litres"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Water a day</h1>
  <label>Weight in kg <input type="number" name="kg" value="60" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const kg = Number(f.kg.value);
    const r = [(kg * 35 / 1000).toFixed(1)];
    out.textContent = \`\${r[0]} litres\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Steps to kilometres', hi: 'Steps to kilometres' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Steps to kilometres.** The page and its look are ready. Write the brain: on every input the \`output\` shows the kilometres, one digit.

Examples: \`8000, 70\` → \`5.6 km\`, \`10000, 75\` → \`7.5 km\`.`, hi: `**Steps to kilometres.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye kilometre, ek digit.

Examples: \`8000, 70\` → \`5.6 km\`, \`10000, 75\` → \`7.5 km\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Steps to kilometres</h1>
  <label>Steps <input type="number" name="steps" value="8000" step="any"></label>
  <label>Step length in cm <input type="number" name="cm" value="70" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const steps = Number(f.steps.value);
    const cm = Number(f.cm.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=steps]').value = '8000', $('[name=cm]').value = '70', $('[name=steps]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"5.6 km\\")","For 8000, 70 there should be: 5.6 km","8000, 70 ke liye ye aana chahiye: 5.6 km"],["js:($('[name=steps]').value = '10000', $('[name=cm]').value = '75', $('[name=steps]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"7.5 km\\")","For 10000, 75 there should be: 7.5 km","10000, 75 ke liye ye aana chahiye: 7.5 km"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Steps to kilometres</h1>
  <label>Steps <input type="number" name="steps" value="8000" step="any"></label>
  <label>Step length in cm <input type="number" name="cm" value="70" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const steps = Number(f.steps.value);
    const cm = Number(f.cm.value);
    const r = [(steps * cm / 100000).toFixed(1)];
    out.textContent = \`\${r[0]} km\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Running pace', hi: 'Running pace' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Running pace.** The page and its look are ready. Write the brain: on every input the \`output\` shows minutes and seconds for each kilometre.

Examples: \`5, 28\` → \`5:36 per km\`, \`10, 50\` → \`5:00 per km\`.`, hi: `**Running pace.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye har kilometre ke minute aur second.

Examples: \`5, 28\` → \`5:36 per km\`, \`10, 50\` → \`5:00 per km\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Running pace</h1>
  <label>Kilometres <input type="number" name="km" value="5" step="any"></label>
  <label>Minutes <input type="number" name="min" value="28" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const km = Number(f.km.value);
    const min = Number(f.min.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=km]').value = '5', $('[name=min]').value = '28', $('[name=km]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"5:36 per km\\")","For 5, 28 there should be: 5:36 per km","5, 28 ke liye ye aana chahiye: 5:36 per km"],["js:($('[name=km]').value = '10', $('[name=min]').value = '50', $('[name=km]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"5:00 per km\\")","For 10, 50 there should be: 5:00 per km","10, 50 ke liye ye aana chahiye: 5:00 per km"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Running pace</h1>
  <label>Kilometres <input type="number" name="km" value="5" step="any"></label>
  <label>Minutes <input type="number" name="min" value="28" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const km = Number(f.km.value);
    const min = Number(f.min.value);
    const r = [Math.floor(min / km), String(Math.round(min / km * 60) % 60).padStart(2, '0')];
    out.textContent = \`\${r[0]}:\${r[1]} per km\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Age in days', hi: 'Age in days' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Age in days.** The page and its look are ready. Write the brain: on every input the \`output\` shows the days, with 365 for each year.

Examples: \`18\` → \`About 6570 days\`, \`1\` → \`About 365 days\`.`, hi: `**Age in days.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye din, har saal 365.

Examples: \`18\` → \`About 6570 days\`, \`1\` → \`About 365 days\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Age in days</h1>
  <label>Years <input type="number" name="years" value="18" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const years = Number(f.years.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=years]').value = '18', $('[name=years]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"About 6570 days\\")","For 18 there should be: About 6570 days","18 ke liye ye aana chahiye: About 6570 days"],["js:($('[name=years]').value = '1', $('[name=years]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"About 365 days\\")","For 1 there should be: About 365 days","1 ke liye ye aana chahiye: About 365 days"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Age in days</h1>
  <label>Years <input type="number" name="years" value="18" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const years = Number(f.years.value);
    const r = [years * 365];
    out.textContent = \`About \${r[0]} days\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Dog years', hi: 'Dog years' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Dog years.** The page and its look are ready. Write the brain: on every input the \`output\` shows human years: the first two count 10.5, all others 4.

Examples: \`5\` → \`33 human years\`, \`2\` → \`21 human years\`, \`1\` → \`10.5 human years\`.`, hi: `**Dog years.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye insaani saal: pehle do 10.5, baaki 4.

Examples: \`5\` → \`33 human years\`, \`2\` → \`21 human years\`, \`1\` → \`10.5 human years\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Dog years</h1>
  <label>Age of the dog <input type="number" name="age" value="5" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const age = Number(f.age.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=age]').value = '5', $('[name=age]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"33 human years\\")","For 5 there should be: 33 human years","5 ke liye ye aana chahiye: 33 human years"],["js:($('[name=age]').value = '2', $('[name=age]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"21 human years\\")","For 2 there should be: 21 human years","2 ke liye ye aana chahiye: 21 human years"],["js:($('[name=age]').value = '1', $('[name=age]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"10.5 human years\\")","For 1 there should be: 10.5 human years","1 ke liye ye aana chahiye: 10.5 human years"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Dog years</h1>
  <label>Age of the dog <input type="number" name="age" value="5" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const age = Number(f.age.value);
    const r = [age <= 2 ? age * 10.5 : 21 + (age - 2) * 4];
    out.textContent = \`\${r[0]} human years\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Seconds to a clock', hi: 'Seconds to a clock' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Seconds to a clock.** The page and its look are ready. Write the brain: on every input the \`output\` shows the clock with two digits each.

Examples: \`3725\` → \`01:02:05\`, \`59\` → \`00:00:59\`.`, hi: `**Seconds to a clock.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye ghadi, do-do digit.

Examples: \`3725\` → \`01:02:05\`, \`59\` → \`00:00:59\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Seconds to a clock</h1>
  <label>Seconds <input type="number" name="s" value="3725" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const s = Number(f.s.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=s]').value = '3725', $('[name=s]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"01:02:05\\")","For 3725 there should be: 01:02:05","3725 ke liye ye aana chahiye: 01:02:05"],["js:($('[name=s]').value = '59', $('[name=s]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"00:00:59\\")","For 59 there should be: 00:00:59","59 ke liye ye aana chahiye: 00:00:59"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Seconds to a clock</h1>
  <label>Seconds <input type="number" name="s" value="3725" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const s = Number(f.s.value);
    const r = [String(Math.floor(s / 3600)).padStart(2, '0'), String(Math.floor(s / 60) % 60).padStart(2, '0'), String(s % 60).padStart(2, '0')];
    out.textContent = \`\${r[0]}:\${r[1]}:\${r[2]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Download time', hi: 'Download time' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Download time.** The page and its look are ready. Write the brain: on every input the \`output\` shows the minutes, one digit (8 bits are one byte).

Examples: \`2, 40\` → \`6.7 minutes\`, \`1, 100\` → \`1.3 minutes\`.`, hi: `**Download time.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye minute, ek digit (8 bit ek byte).

Examples: \`2, 40\` → \`6.7 minutes\`, \`1, 100\` → \`1.3 minutes\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Download time</h1>
  <label>Size in GB <input type="number" name="gb" value="2" step="any"></label>
  <label>Speed in Mbit/s <input type="number" name="mbit" value="40" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const gb = Number(f.gb.value);
    const mbit = Number(f.mbit.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=gb]').value = '2', $('[name=mbit]').value = '40', $('[name=gb]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"6.7 minutes\\")","For 2, 40 there should be: 6.7 minutes","2, 40 ke liye ye aana chahiye: 6.7 minutes"],["js:($('[name=gb]').value = '1', $('[name=mbit]').value = '100', $('[name=gb]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"1.3 minutes\\")","For 1, 100 there should be: 1.3 minutes","1, 100 ke liye ye aana chahiye: 1.3 minutes"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Download time</h1>
  <label>Size in GB <input type="number" name="gb" value="2" step="any"></label>
  <label>Speed in Mbit/s <input type="number" name="mbit" value="40" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const gb = Number(f.gb.value);
    const mbit = Number(f.mbit.value);
    const r = [(gb * 8000 / mbit / 60).toFixed(1)];
    out.textContent = \`\${r[0]} minutes\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Megapixels', hi: 'Megapixels' } },
    { result: 9, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Megapixels.** The page and its look are ready. Write the brain: on every input the \`output\` shows the megapixels, one digit.

Examples: \`4000, 3000\` → \`12.0 megapixels\`, \`1920, 1080\` → \`2.1 megapixels\`.`, hi: `**Megapixels.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye megapixel, ek digit.

Examples: \`4000, 3000\` → \`12.0 megapixels\`, \`1920, 1080\` → \`2.1 megapixels\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Megapixels</h1>
  <label>Width <input type="number" name="w" value="4000" step="any"></label>
  <label>Height <input type="number" name="h" value="3000" step="any"></label>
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
</script>`, test: `return ck([["js:($('[name=w]').value = '4000', $('[name=h]').value = '3000', $('[name=w]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"12.0 megapixels\\")","For 4000, 3000 there should be: 12.0 megapixels","4000, 3000 ke liye ye aana chahiye: 12.0 megapixels"],["js:($('[name=w]').value = '1920', $('[name=h]').value = '1080', $('[name=w]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"2.1 megapixels\\")","For 1920, 1080 there should be: 2.1 megapixels","1920, 1080 ke liye ye aana chahiye: 2.1 megapixels"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Megapixels</h1>
  <label>Width <input type="number" name="w" value="4000" step="any"></label>
  <label>Height <input type="number" name="h" value="3000" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const w = Number(f.w.value);
    const h = Number(f.h.value);
    const r = [(w * h / 1000000).toFixed(1)];
    out.textContent = \`\${r[0]} megapixels\`;
  }
  f.oninput = count;
  count();
</script>` } },
  ],
};
