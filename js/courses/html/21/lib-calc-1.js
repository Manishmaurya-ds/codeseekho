export default {
  id: 'lib-calc-1',
  title: { en: 'Calculators 1', hi: 'Calculators 1' },
  blocks: [
    { en: `Sixty-one small brains. The page is ready, the look is ready; you write the thinking: read the numbers, count, write the answer.

1. Do the first example by hand on paper. Which numbers do you multiply, add, divide?
2. Write the same in JavaScript, with the variables that are already there.
3. Compare with the examples. \`Math.round\`, \`Math.ceil\` (always up) and \`toFixed(1)\` (one digit) make the number nice.`, hi: `Iksath chhote dimaag. Page taiyaar, look taiyaar; tum soch likho: number padho, hisaab karo, jawab likho.

1. Pehla example kaagaz par haath se karo. Kaunse number guna, jod, bhaag?
2. Wahi JavaScript mein likho, jo variables pehle se hain unke saath.
3. Examples se milao. \`Math.round\`, \`Math.ceil\` (hamesha upar) aur \`toFixed(1)\` (ek digit) number ko sundar banate hain.` },
    { h: { en: 'Tip for the waiter', hi: 'Tip for the waiter' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Tip for the waiter.** The page and its look are ready. Write the brain: on every input the \`output\` shows the tip and the sum.

Examples: \`850, 10\` → \`Tip ₹85, together ₹935\`, \`400, 5\` → \`Tip ₹20, together ₹420\`.`, hi: `**Tip for the waiter.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye tip aur kul.

Examples: \`850, 10\` → \`Tip ₹85, together ₹935\`, \`400, 5\` → \`Tip ₹20, together ₹420\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Tip for the waiter</h1>
  <label>Bill in ₹ <input type="number" name="bill" value="850" step="any"></label>
  <label>Tip in % <input type="number" name="rate" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const bill = Number(f.bill.value);
    const rate = Number(f.rate.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=bill]').value = '850', $('[name=rate]').value = '10', $('[name=bill]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Tip ₹85, together ₹935\\")","For 850, 10 there should be: Tip ₹85, together ₹935","850, 10 ke liye ye aana chahiye: Tip ₹85, together ₹935"],["js:($('[name=bill]').value = '400', $('[name=rate]').value = '5', $('[name=bill]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Tip ₹20, together ₹420\\")","For 400, 5 there should be: Tip ₹20, together ₹420","400, 5 ke liye ye aana chahiye: Tip ₹20, together ₹420"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Tip for the waiter</h1>
  <label>Bill in ₹ <input type="number" name="bill" value="850" step="any"></label>
  <label>Tip in % <input type="number" name="rate" value="10" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const bill = Number(f.bill.value);
    const rate = Number(f.rate.value);
    const r = [bill * rate / 100, bill + bill * rate / 100];
    out.textContent = \`Tip ₹\${r[0]}, together ₹\${r[1]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Split the bill', hi: 'Split the bill' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Split the bill.** The page and its look are ready. Write the brain: on every input the \`output\` shows what each person pays.

Examples: \`1800, 6\` → \`Each pays ₹300\`, \`500, 4\` → \`Each pays ₹125\`.`, hi: `**Split the bill.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye har insaan kitna de.

Examples: \`1800, 6\` → \`Each pays ₹300\`, \`500, 4\` → \`Each pays ₹125\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Split the bill</h1>
  <label>Bill in ₹ <input type="number" name="bill" value="1800" step="any"></label>
  <label>People <input type="number" name="people" value="6" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const bill = Number(f.bill.value);
    const people = Number(f.people.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=bill]').value = '1800', $('[name=people]').value = '6', $('[name=bill]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Each pays ₹300\\")","For 1800, 6 there should be: Each pays ₹300","1800, 6 ke liye ye aana chahiye: Each pays ₹300"],["js:($('[name=bill]').value = '500', $('[name=people]').value = '4', $('[name=bill]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Each pays ₹125\\")","For 500, 4 there should be: Each pays ₹125","500, 4 ke liye ye aana chahiye: Each pays ₹125"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff0ec; color: #4c1f15; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #e2512f; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #e2512f; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Split the bill</h1>
  <label>Bill in ₹ <input type="number" name="bill" value="1800" step="any"></label>
  <label>People <input type="number" name="people" value="6" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const bill = Number(f.bill.value);
    const people = Number(f.people.value);
    const r = [bill / people];
    out.textContent = \`Each pays ₹\${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Body mass index', hi: 'Body mass index' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Body mass index.** The page and its look are ready. Write the brain: on every input the \`output\` shows the BMI, with one digit.

Examples: \`62, 170\` → \`BMI 21.5\`, \`80, 180\` → \`BMI 24.7\`.`, hi: `**Body mass index.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye BMI, ek digit ke saath.

Examples: \`62, 170\` → \`BMI 21.5\`, \`80, 180\` → \`BMI 24.7\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Body mass index</h1>
  <label>Weight in kg <input type="number" name="kg" value="62" step="any"></label>
  <label>Height in cm <input type="number" name="cm" value="170" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const kg = Number(f.kg.value);
    const cm = Number(f.cm.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=kg]').value = '62', $('[name=cm]').value = '170', $('[name=kg]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"BMI 21.5\\")","For 62, 170 there should be: BMI 21.5","62, 170 ke liye ye aana chahiye: BMI 21.5"],["js:($('[name=kg]').value = '80', $('[name=cm]').value = '180', $('[name=kg]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"BMI 24.7\\")","For 80, 180 there should be: BMI 24.7","80, 180 ke liye ye aana chahiye: BMI 24.7"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Body mass index</h1>
  <label>Weight in kg <input type="number" name="kg" value="62" step="any"></label>
  <label>Height in cm <input type="number" name="cm" value="170" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const kg = Number(f.kg.value);
    const cm = Number(f.cm.value);
    const r = [(kg / (cm / 100) ** 2).toFixed(1)];
    out.textContent = \`BMI \${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Discount', hi: 'Discount' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Discount.** The page and its look are ready. Write the brain: on every input the \`output\` shows the new price and what you save.

Examples: \`1200, 25\` → \`Pay ₹900, save ₹300\`, \`800, 50\` → \`Pay ₹400, save ₹400\`.`, hi: `**Discount.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye naya daam aur bachat.

Examples: \`1200, 25\` → \`Pay ₹900, save ₹300\`, \`800, 50\` → \`Pay ₹400, save ₹400\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Discount</h1>
  <label>Price in ₹ <input type="number" name="price" value="1200" step="any"></label>
  <label>Discount in % <input type="number" name="off" value="25" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const price = Number(f.price.value);
    const off = Number(f.off.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=price]').value = '1200', $('[name=off]').value = '25', $('[name=price]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Pay ₹900, save ₹300\\")","For 1200, 25 there should be: Pay ₹900, save ₹300","1200, 25 ke liye ye aana chahiye: Pay ₹900, save ₹300"],["js:($('[name=price]').value = '800', $('[name=off]').value = '50', $('[name=price]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Pay ₹400, save ₹400\\")","For 800, 50 there should be: Pay ₹400, save ₹400","800, 50 ke liye ye aana chahiye: Pay ₹400, save ₹400"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Discount</h1>
  <label>Price in ₹ <input type="number" name="price" value="1200" step="any"></label>
  <label>Discount in % <input type="number" name="off" value="25" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const price = Number(f.price.value);
    const off = Number(f.off.value);
    const r = [price * (1 - off / 100), price * off / 100];
    out.textContent = \`Pay ₹\${r[0]}, save ₹\${r[1]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'GST added', hi: 'GST added' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**GST added.** The page and its look are ready. Write the brain: on every input the \`output\` shows the tax and the price with tax.

Examples: \`1000, 18\` → \`GST ₹180, total ₹1180\`, \`500, 5\` → \`GST ₹25, total ₹525\`.`, hi: `**GST added.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye tax aur tax ke saath daam.

Examples: \`1000, 18\` → \`GST ₹180, total ₹1180\`, \`500, 5\` → \`GST ₹25, total ₹525\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>GST added</h1>
  <label>Price in ₹ <input type="number" name="price" value="1000" step="any"></label>
  <label>GST in % <input type="number" name="rate" value="18" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const price = Number(f.price.value);
    const rate = Number(f.rate.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=price]').value = '1000', $('[name=rate]').value = '18', $('[name=price]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"GST ₹180, total ₹1180\\")","For 1000, 18 there should be: GST ₹180, total ₹1180","1000, 18 ke liye ye aana chahiye: GST ₹180, total ₹1180"],["js:($('[name=price]').value = '500', $('[name=rate]').value = '5', $('[name=price]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"GST ₹25, total ₹525\\")","For 500, 5 there should be: GST ₹25, total ₹525","500, 5 ke liye ye aana chahiye: GST ₹25, total ₹525"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f4; color: #1e2a35; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #3d617d; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #3d617d; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>GST added</h1>
  <label>Price in ₹ <input type="number" name="price" value="1000" step="any"></label>
  <label>GST in % <input type="number" name="rate" value="18" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const price = Number(f.price.value);
    const rate = Number(f.rate.value);
    const r = [price * rate / 100, price * (1 + rate / 100)];
    out.textContent = \`GST ₹\${r[0]}, total ₹\${r[1]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'GST taken out', hi: 'GST taken out' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**GST taken out.** The page and its look are ready. Write the brain: on every input the \`output\` shows the price before tax.

Examples: \`1180, 18\` → \`Before tax ₹1000\`, \`525, 5\` → \`Before tax ₹500\`.`, hi: `**GST taken out.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye tax se pehle ka daam.

Examples: \`1180, 18\` → \`Before tax ₹1000\`, \`525, 5\` → \`Before tax ₹500\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>GST taken out</h1>
  <label>Total in ₹ <input type="number" name="total" value="1180" step="any"></label>
  <label>GST in % <input type="number" name="rate" value="18" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const total = Number(f.total.value);
    const rate = Number(f.rate.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=total]').value = '1180', $('[name=rate]').value = '18', $('[name=total]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Before tax ₹1000\\")","For 1180, 18 there should be: Before tax ₹1000","1180, 18 ke liye ye aana chahiye: Before tax ₹1000"],["js:($('[name=total]').value = '525', $('[name=rate]').value = '5', $('[name=total]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Before tax ₹500\\")","For 525, 5 there should be: Before tax ₹500","525, 5 ke liye ye aana chahiye: Before tax ₹500"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>GST taken out</h1>
  <label>Total in ₹ <input type="number" name="total" value="1180" step="any"></label>
  <label>GST in % <input type="number" name="rate" value="18" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const total = Number(f.total.value);
    const rate = Number(f.rate.value);
    const r = [Math.round(total / (1 + rate / 100))];
    out.textContent = \`Before tax ₹\${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Simple interest', hi: 'Simple interest' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Simple interest.** The page and its look are ready. Write the brain: on every input the \`output\` shows the interest and the sum at the end.

Examples: \`10000, 6, 3\` → \`Interest ₹1800, at the end ₹11800\`, \`5000, 10, 2\` → \`Interest ₹1000, at the end ₹6000\`.`, hi: `**Simple interest.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye byaaj aur ant ki rakam.

Examples: \`10000, 6, 3\` → \`Interest ₹1800, at the end ₹11800\`, \`5000, 10, 2\` → \`Interest ₹1000, at the end ₹6000\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Simple interest</h1>
  <label>Money in ₹ <input type="number" name="sum" value="10000" step="any"></label>
  <label>Interest in % a year <input type="number" name="rate" value="6" step="any"></label>
  <label>Years <input type="number" name="years" value="3" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const sum = Number(f.sum.value);
    const rate = Number(f.rate.value);
    const years = Number(f.years.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=sum]').value = '10000', $('[name=rate]').value = '6', $('[name=years]').value = '3', $('[name=sum]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Interest ₹1800, at the end ₹11800\\")","For 10000, 6, 3 there should be: Interest ₹1800, at the end ₹11800","10000, 6, 3 ke liye ye aana chahiye: Interest ₹1800, at the end ₹11800"],["js:($('[name=sum]').value = '5000', $('[name=rate]').value = '10', $('[name=years]').value = '2', $('[name=sum]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"Interest ₹1000, at the end ₹6000\\")","For 5000, 10, 2 there should be: Interest ₹1000, at the end ₹6000","5000, 10, 2 ke liye ye aana chahiye: Interest ₹1000, at the end ₹6000"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4effe; color: #2f1b5c; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #7044e0; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #7044e0; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Simple interest</h1>
  <label>Money in ₹ <input type="number" name="sum" value="10000" step="any"></label>
  <label>Interest in % a year <input type="number" name="rate" value="6" step="any"></label>
  <label>Years <input type="number" name="years" value="3" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const sum = Number(f.sum.value);
    const rate = Number(f.rate.value);
    const years = Number(f.years.value);
    const r = [sum * rate * years / 100, sum + sum * rate * years / 100];
    out.textContent = \`Interest ₹\${r[0]}, at the end ₹\${r[1]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Compound interest', hi: 'Compound interest' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Compound interest.** The page and its look are ready. Write the brain: on every input the \`output\` shows the sum at the end, rounded.

Examples: \`10000, 8, 5\` → \`At the end ₹14693\`, \`2000, 10, 2\` → \`At the end ₹2420\`.`, hi: `**Compound interest.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye ant ki rakam, round karke.

Examples: \`10000, 8, 5\` → \`At the end ₹14693\`, \`2000, 10, 2\` → \`At the end ₹2420\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Compound interest</h1>
  <label>Money in ₹ <input type="number" name="sum" value="10000" step="any"></label>
  <label>Interest in % a year <input type="number" name="rate" value="8" step="any"></label>
  <label>Years <input type="number" name="years" value="5" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const sum = Number(f.sum.value);
    const rate = Number(f.rate.value);
    const years = Number(f.years.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=sum]').value = '10000', $('[name=rate]').value = '8', $('[name=years]').value = '5', $('[name=sum]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"At the end ₹14693\\")","For 10000, 8, 5 there should be: At the end ₹14693","10000, 8, 5 ke liye ye aana chahiye: At the end ₹14693"],["js:($('[name=sum]').value = '2000', $('[name=rate]').value = '10', $('[name=years]').value = '2', $('[name=sum]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"At the end ₹2420\\")","For 2000, 10, 2 there should be: At the end ₹2420","2000, 10, 2 ke liye ye aana chahiye: At the end ₹2420"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9f7f1; color: #0f3d33; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #12866a; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #12866a; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Compound interest</h1>
  <label>Money in ₹ <input type="number" name="sum" value="10000" step="any"></label>
  <label>Interest in % a year <input type="number" name="rate" value="8" step="any"></label>
  <label>Years <input type="number" name="years" value="5" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const sum = Number(f.sum.value);
    const rate = Number(f.rate.value);
    const years = Number(f.years.value);
    const r = [Math.round(sum * (1 + rate / 100) ** years)];
    out.textContent = \`At the end ₹\${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Monthly payment of a loan', hi: 'Monthly payment of a loan' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Monthly payment of a loan.** The page and its look are ready. Write the brain: on every input the \`output\` shows the monthly payment, rounded.

Examples: \`100000, 12, 12\` → \`₹8885 a month\`, \`500000, 9, 60\` → \`₹10379 a month\`.`, hi: `**Monthly payment of a loan.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye mahine ki kist, round karke.

Examples: \`100000, 12, 12\` → \`₹8885 a month\`, \`500000, 9, 60\` → \`₹10379 a month\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Monthly payment of a loan</h1>
  <label>Loan in ₹ <input type="number" name="sum" value="100000" step="any"></label>
  <label>Interest in % a year <input type="number" name="rate" value="12" step="any"></label>
  <label>Months <input type="number" name="months" value="12" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const sum = Number(f.sum.value);
    const rate = Number(f.rate.value);
    const months = Number(f.months.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=sum]').value = '100000', $('[name=rate]').value = '12', $('[name=months]').value = '12', $('[name=sum]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"₹8885 a month\\")","For 100000, 12, 12 there should be: ₹8885 a month","100000, 12, 12 ke liye ye aana chahiye: ₹8885 a month"],["js:($('[name=sum]').value = '500000', $('[name=rate]').value = '9', $('[name=months]').value = '60', $('[name=sum]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"₹10379 a month\\")","For 500000, 9, 60 there should be: ₹10379 a month","500000, 9, 60 ke liye ye aana chahiye: ₹10379 a month"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eaf3fd; color: #10304f; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #1d6fd1; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #1d6fd1; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Monthly payment of a loan</h1>
  <label>Loan in ₹ <input type="number" name="sum" value="100000" step="any"></label>
  <label>Interest in % a year <input type="number" name="rate" value="12" step="any"></label>
  <label>Months <input type="number" name="months" value="12" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const sum = Number(f.sum.value);
    const rate = Number(f.rate.value);
    const months = Number(f.months.value);
    const r = [Math.round(sum * rate / 1200 * (1 + rate / 1200) ** months / ((1 + rate / 1200) ** months - 1))];
    out.textContent = \`₹\${r[0]} a month\`;
  }
  f.oninput = count;
  count();
</script>` } },
    { h: { en: 'Savings every month', hi: 'Savings every month' } },
    { result: 9, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Savings every month.** The page and its look are ready. Write the brain: on every input the \`output\` shows what you put in and what you have at the end, without interest.

Examples: \`500, 3\` → \`You will have ₹18000\`, \`1200, 1\` → \`You will have ₹14400\`.`, hi: `**Savings every month.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye kitna daala aur ant mein kitna, bina byaaj.

Examples: \`500, 3\` → \`You will have ₹18000\`, \`1200, 1\` → \`You will have ₹14400\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Savings every month</h1>
  <label>Every month in ₹ <input type="number" name="month" value="500" step="any"></label>
  <label>Years <input type="number" name="years" value="3" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const month = Number(f.month.value);
    const years = Number(f.years.value);

  }
  f.oninput = count;
  count();
</script>`, test: `return ck([["js:($('[name=month]').value = '500', $('[name=years]').value = '3', $('[name=month]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"You will have ₹18000\\")","For 500, 3 there should be: You will have ₹18000","500, 3 ke liye ye aana chahiye: You will have ₹18000"],["js:($('[name=month]').value = '1200', $('[name=years]').value = '1', $('[name=month]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"You will have ₹14400\\")","For 1200, 1 there should be: You will have ₹14400","1200, 1 ke liye ye aana chahiye: You will have ₹14400"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff7e0; color: #423000; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #b77900; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #b77900; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Savings every month</h1>
  <label>Every month in ₹ <input type="number" name="month" value="500" step="any"></label>
  <label>Years <input type="number" name="years" value="3" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const month = Number(f.month.value);
    const years = Number(f.years.value);
    const r = [month * 12 * years];
    out.textContent = \`You will have ₹\${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
  ],
};
