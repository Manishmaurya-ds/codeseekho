export default {
  id: 'lib-calc-2',
  title: { en: 'Calculators 2', hi: 'Calculators 2' },
  blocks: [
    { en: `Sixty-one small brains. The page is ready, the look is ready; you write the thinking: read the numbers, count, write the answer.

1. Do the first example by hand on paper. Which numbers do you multiply, add, divide?
2. Write the same in JavaScript, with the variables that are already there.
3. Compare with the examples. \`Math.round\`, \`Math.ceil\` (always up) and \`toFixed(1)\` (one digit) make the number nice.`, hi: `Iksath chhote dimaag. Page taiyaar, look taiyaar; tum soch likho: number padho, hisaab karo, jawab likho.

1. Pehla example kaagaz par haath se karo. Kaunse number guna, jod, bhaag?
2. Wahi JavaScript mein likho, jo variables pehle se hain unke saath.
3. Examples se milao. \`Math.round\`, \`Math.ceil\` (hamesha upar) aur \`toFixed(1)\` (ek digit) number ko sundar banate hain.` },
    { h: { en: 'Petrol for a trip', hi: 'Petrol for a trip' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Petrol for a trip.** The page and its look are ready. Write the brain: on every input the \`output\` shows the litres and the cost.

Examples: \`300, 20, 100\` → \`15 litres, ₹1500\`, \`120, 15, 110\` → \`8 litres, ₹880\`.`, hi: `**Petrol for a trip.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye litre aur kharcha.

Examples: \`300, 20, 100\` → \`15 litres, ₹1500\`, \`120, 15, 110\` → \`8 litres, ₹880\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Petrol for a trip</h1>
  <label>Kilometres <input type="number" name="km" value="300" step="any"></label>
  <label>Kilometres per litre <input type="number" name="per" value="20" step="any"></label>
  <label>Price per litre <input type="number" name="price" value="100" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const km = Number(f.km.value);
    const per = Number(f.per.value);
    const price = Number(f.price.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=km]').value = '300', $('[name=per]').value = '20', $('[name=price]').value = '100', $('[name=km]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"15 litres, ₹1500\\")","For 300, 20, 100 there should be: 15 litres, ₹1500","300, 20, 100 ke liye ye aana chahiye: 15 litres, ₹1500"],["js:($('[name=km]').value = '120', $('[name=per]').value = '15', $('[name=price]').value = '110', $('[name=km]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"8 litres, ₹880\\")","For 120, 15, 110 there should be: 8 litres, ₹880","120, 15, 110 ke liye ye aana chahiye: 8 litres, ₹880"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Petrol for a trip</h1>
  <label>Kilometres <input type="number" name="km" value="300" step="any"></label>
  <label>Kilometres per litre <input type="number" name="per" value="20" step="any"></label>
  <label>Price per litre <input type="number" name="price" value="100" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const km = Number(f.km.value);
    const per = Number(f.per.value);
    const price = Number(f.price.value);
    const r = [km / per, km / per * price];
    out.textContent = \`\${r[0]} litres, ₹\${r[1]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Travel time', hi: 'Travel time' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Travel time.** The page and its look are ready. Write the brain: on every input the \`output\` shows the time in hours and minutes.

Examples: \`150, 60\` → \`2 h 30 min\`, \`45, 60\` → \`0 h 45 min\`.`, hi: `**Travel time.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye samay ghante aur minute mein.

Examples: \`150, 60\` → \`2 h 30 min\`, \`45, 60\` → \`0 h 45 min\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Travel time</h1>
  <label>Kilometres <input type="number" name="km" value="150" step="any"></label>
  <label>Speed in km/h <input type="number" name="speed" value="60" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const km = Number(f.km.value);
    const speed = Number(f.speed.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=km]').value = '150', $('[name=speed]').value = '60', $('[name=km]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"2 h 30 min\\")","For 150, 60 there should be: 2 h 30 min","150, 60 ke liye ye aana chahiye: 2 h 30 min"],["js:($('[name=km]').value = '45', $('[name=speed]').value = '60', $('[name=km]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"0 h 45 min\\")","For 45, 60 there should be: 0 h 45 min","45, 60 ke liye ye aana chahiye: 0 h 45 min"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Travel time</h1>
  <label>Kilometres <input type="number" name="km" value="150" step="any"></label>
  <label>Speed in km/h <input type="number" name="speed" value="60" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const km = Number(f.km.value);
    const speed = Number(f.speed.value);
    const r = [Math.floor(km / speed), Math.round(km / speed * 60) % 60];
    out.textContent = \`\${r[0]} h \${r[1]} min\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Average speed', hi: 'Average speed' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Average speed.** The page and its look are ready. Write the brain: on every input the \`output\` shows the speed in km/h.

Examples: \`90, 75\` → \`72 km/h\`, \`10, 30\` → \`20 km/h\`.`, hi: `**Average speed.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye speed km/h mein.

Examples: \`90, 75\` → \`72 km/h\`, \`10, 30\` → \`20 km/h\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Average speed</h1>
  <label>Kilometres <input type="number" name="km" value="90" step="any"></label>
  <label>Minutes <input type="number" name="min" value="75" step="any"></label>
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
</script>`, test: `return ck([["js:($('[name=km]').value = '90', $('[name=min]').value = '75', $('[name=km]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"72 km/h\\")","For 90, 75 there should be: 72 km/h","90, 75 ke liye ye aana chahiye: 72 km/h"],["js:($('[name=km]').value = '10', $('[name=min]').value = '30', $('[name=km]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"20 km/h\\")","For 10, 30 there should be: 20 km/h","10, 30 ke liye ye aana chahiye: 20 km/h"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Average speed</h1>
  <label>Kilometres <input type="number" name="km" value="90" step="any"></label>
  <label>Minutes <input type="number" name="min" value="75" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const km = Number(f.km.value);
    const min = Number(f.min.value);
    const r = [km / (min / 60)];
    out.textContent = \`\${r[0]} km/h\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Electricity bill', hi: 'Electricity bill' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Electricity bill.** The page and its look are ready. Write the brain: on every input the \`output\` shows the units used and the cost.

Examples: \`4210, 4330, 7\` → \`120 units, ₹840\`, \`100, 150, 6\` → \`50 units, ₹300\`.`, hi: `**Electricity bill.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye kharch units aur daam.

Examples: \`4210, 4330, 7\` → \`120 units, ₹840\`, \`100, 150, 6\` → \`50 units, ₹300\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Electricity bill</h1>
  <label>Old number <input type="number" name="old" value="4210" step="any"></label>
  <label>New number <input type="number" name="new2" value="4330" step="any"></label>
  <label>Price per unit <input type="number" name="price" value="7" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const old = Number(f.old.value);
    const new2 = Number(f.new2.value);
    const price = Number(f.price.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=old]').value = '4210', $('[name=new2]').value = '4330', $('[name=price]').value = '7', $('[name=old]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"120 units, ₹840\\")","For 4210, 4330, 7 there should be: 120 units, ₹840","4210, 4330, 7 ke liye ye aana chahiye: 120 units, ₹840"],["js:($('[name=old]').value = '100', $('[name=new2]').value = '150', $('[name=price]').value = '6', $('[name=old]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"50 units, ₹300\\")","For 100, 150, 6 there should be: 50 units, ₹300","100, 150, 6 ke liye ye aana chahiye: 50 units, ₹300"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Electricity bill</h1>
  <label>Old number <input type="number" name="old" value="4210" step="any"></label>
  <label>New number <input type="number" name="new2" value="4330" step="any"></label>
  <label>Price per unit <input type="number" name="price" value="7" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const old = Number(f.old.value);
    const new2 = Number(f.new2.value);
    const price = Number(f.price.value);
    const r = [new2 - old, (new2 - old) * price];
    out.textContent = \`\${r[0]} units, ₹\${r[1]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Cost of a lamp', hi: 'Cost of a lamp' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Cost of a lamp.** The page and its look are ready. Write the brain: on every input the \`output\` shows the cost in a month of 30 days.

Examples: \`60, 5, 8\` → \`₹72 a month\`, \`100, 10, 7\` → \`₹210 a month\`.`, hi: `**Cost of a lamp.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye 30 din ke mahine ka kharcha.

Examples: \`60, 5, 8\` → \`₹72 a month\`, \`100, 10, 7\` → \`₹210 a month\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Cost of a lamp</h1>
  <label>Watt <input type="number" name="watt" value="60" step="any"></label>
  <label>Hours a day <input type="number" name="hours" value="5" step="any"></label>
  <label>Price per unit <input type="number" name="price" value="8" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const watt = Number(f.watt.value);
    const hours = Number(f.hours.value);
    const price = Number(f.price.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=watt]').value = '60', $('[name=hours]').value = '5', $('[name=price]').value = '8', $('[name=watt]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"₹72 a month\\")","For 60, 5, 8 there should be: ₹72 a month","60, 5, 8 ke liye ye aana chahiye: ₹72 a month"],["js:($('[name=watt]').value = '100', $('[name=hours]').value = '10', $('[name=price]').value = '7', $('[name=watt]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"₹210 a month\\")","For 100, 10, 7 there should be: ₹210 a month","100, 10, 7 ke liye ye aana chahiye: ₹210 a month"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #12121d; color: #eceaf6; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: #1e1e2e; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #8d7bff; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #8d7bff; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Cost of a lamp</h1>
  <label>Watt <input type="number" name="watt" value="60" step="any"></label>
  <label>Hours a day <input type="number" name="hours" value="5" step="any"></label>
  <label>Price per unit <input type="number" name="price" value="8" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const watt = Number(f.watt.value);
    const hours = Number(f.hours.value);
    const price = Number(f.price.value);
    const r = [watt * hours * 30 / 1000 * price];
    out.textContent = \`₹\${r[0]} a month\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Celsius to Fahrenheit', hi: 'Celsius to Fahrenheit' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Celsius to Fahrenheit.** The page and its look are ready. Write the brain: on every input the \`output\` shows the temperature in °F.

Examples: \`37\` → \`98.6 °F\`, \`0\` → \`32 °F\`, \`100\` → \`212 °F\`.`, hi: `**Celsius to Fahrenheit.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye temperature °F mein.

Examples: \`37\` → \`98.6 °F\`, \`0\` → \`32 °F\`, \`100\` → \`212 °F\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Celsius to Fahrenheit</h1>
  <label>Degrees Celsius <input type="number" name="c" value="37" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const c = Number(f.c.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=c]').value = '37', $('[name=c]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"98.6 °F\\")","For 37 there should be: 98.6 °F","37 ke liye ye aana chahiye: 98.6 °F"],["js:($('[name=c]').value = '0', $('[name=c]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"32 °F\\")","For 0 there should be: 32 °F","0 ke liye ye aana chahiye: 32 °F"],["js:($('[name=c]').value = '100', $('[name=c]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"212 °F\\")","For 100 there should be: 212 °F","100 ke liye ye aana chahiye: 212 °F"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Celsius to Fahrenheit</h1>
  <label>Degrees Celsius <input type="number" name="c" value="37" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const c = Number(f.c.value);
    const r = [Math.round((c * 9 / 5 + 32) * 10) / 10];
    out.textContent = \`\${r[0]} °F\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Fahrenheit to Celsius', hi: 'Fahrenheit to Celsius' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Fahrenheit to Celsius.** The page and its look are ready. Write the brain: on every input the \`output\` shows the temperature in °C, one digit.

Examples: \`100\` → \`37.8 °C\`, \`32\` → \`0.0 °C\`.`, hi: `**Fahrenheit to Celsius.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye temperature °C mein, ek digit.

Examples: \`100\` → \`37.8 °C\`, \`32\` → \`0.0 °C\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Fahrenheit to Celsius</h1>
  <label>Degrees Fahrenheit <input type="number" name="fh" value="100" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const fh = Number(f.fh.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=fh]').value = '100', $('[name=fh]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"37.8 °C\\")","For 100 there should be: 37.8 °C","100 ke liye ye aana chahiye: 37.8 °C"],["js:($('[name=fh]').value = '32', $('[name=fh]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"0.0 °C\\")","For 32 there should be: 0.0 °C","32 ke liye ye aana chahiye: 0.0 °C"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Fahrenheit to Celsius</h1>
  <label>Degrees Fahrenheit <input type="number" name="fh" value="100" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const fh = Number(f.fh.value);
    const r = [((fh - 32) * 5 / 9).toFixed(1)];
    out.textContent = \`\${r[0]} °C\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Kilometres to miles', hi: 'Kilometres to miles' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Kilometres to miles.** The page and its look are ready. Write the brain: on every input the \`output\` shows the miles, two digits.

Examples: \`10\` → \`6.21 miles\`, \`42.195\` → \`26.22 miles\`.`, hi: `**Kilometres to miles.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye miles, do digit.

Examples: \`10\` → \`6.21 miles\`, \`42.195\` → \`26.22 miles\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Kilometres to miles</h1>
  <label>Kilometres <input type="number" name="km" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const km = Number(f.km.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=km]').value = '10', $('[name=km]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"6.21 miles\\")","For 10 there should be: 6.21 miles","10 ke liye ye aana chahiye: 6.21 miles"],["js:($('[name=km]').value = '42.195', $('[name=km]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"26.22 miles\\")","For 42.195 there should be: 26.22 miles","42.195 ke liye ye aana chahiye: 26.22 miles"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Kilometres to miles</h1>
  <label>Kilometres <input type="number" name="km" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const km = Number(f.km.value);
    const r = [(km * 0.621371).toFixed(2)];
    out.textContent = \`\${r[0]} miles\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Feet and inches to cm', hi: 'Feet and inches to cm' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Feet and inches to cm.** The page and its look are ready. Write the brain: on every input the \`output\` shows the height in cm, rounded.

Examples: \`5, 7\` → \`170 cm\`, \`6, 0\` → \`183 cm\`.`, hi: `**Feet and inches to cm.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye height cm mein, round karke.

Examples: \`5, 7\` → \`170 cm\`, \`6, 0\` → \`183 cm\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Feet and inches to cm</h1>
  <label>Feet <input type="number" name="ft" value="5" step="any"></label>
  <label>Inches <input type="number" name="inch" value="7" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const ft = Number(f.ft.value);
    const inch = Number(f.inch.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=ft]').value = '5', $('[name=inch]').value = '7', $('[name=ft]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"170 cm\\")","For 5, 7 there should be: 170 cm","5, 7 ke liye ye aana chahiye: 170 cm"],["js:($('[name=ft]').value = '6', $('[name=inch]').value = '0', $('[name=ft]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"183 cm\\")","For 6, 0 there should be: 183 cm","6, 0 ke liye ye aana chahiye: 183 cm"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Feet and inches to cm</h1>
  <label>Feet <input type="number" name="ft" value="5" step="any"></label>
  <label>Inches <input type="number" name="inch" value="7" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const ft = Number(f.ft.value);
    const inch = Number(f.inch.value);
    const r = [Math.round(ft * 30.48 + inch * 2.54)];
    out.textContent = \`\${r[0]} cm\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Kilos to pounds', hi: 'Kilos to pounds' } },
    { result: 9, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Kilos to pounds.** The page and its look are ready. Write the brain: on every input the \`output\` shows the pounds, one digit.

Examples: \`70\` → \`154.3 lb\`, \`1\` → \`2.2 lb\`.`, hi: `**Kilos to pounds.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye pounds, ek digit.

Examples: \`70\` → \`154.3 lb\`, \`1\` → \`2.2 lb\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Kilos to pounds</h1>
  <label>Kilograms <input type="number" name="kg" value="70" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const kg = Number(f.kg.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=kg]').value = '70', $('[name=kg]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"154.3 lb\\")","For 70 there should be: 154.3 lb","70 ke liye ye aana chahiye: 154.3 lb"],["js:($('[name=kg]').value = '1', $('[name=kg]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"2.2 lb\\")","For 1 there should be: 2.2 lb","1 ke liye ye aana chahiye: 2.2 lb"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Kilos to pounds</h1>
  <label>Kilograms <input type="number" name="kg" value="70" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const kg = Number(f.kg.value);
    const r = [(kg * 2.20462).toFixed(1)];
    out.textContent = \`\${r[0]} lb\`;
  }
  f.oninput = count;
  count();
</script>` } },
  ],
};
