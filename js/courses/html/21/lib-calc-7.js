export default {
  id: 'lib-calc-7',
  title: { en: 'Calculators 7', hi: 'Calculators 7' },
  blocks: [
    { en: `Sixty-one small brains. The page is ready, the look is ready; you write the thinking: read the numbers, count, write the answer.

1. Do the first example by hand on paper. Which numbers do you multiply, add, divide?
2. Write the same in JavaScript, with the variables that are already there.
3. Compare with the examples. \`Math.round\`, \`Math.ceil\` (always up) and \`toFixed(1)\` (one digit) make the number nice.`, hi: `Iksath chhote dimaag. Page taiyaar, look taiyaar; tum soch likho: number padho, hisaab karo, jawab likho.

1. Pehla example kaagaz par haath se karo. Kaunse number guna, jod, bhaag?
2. Wahi JavaScript mein likho, jo variables pehle se hain unke saath.
3. Examples se milao. \`Math.round\`, \`Math.ceil\` (hamesha upar) aur \`toFixed(1)\` (ek digit) number ko sundar banate hain.` },
    { h: { en: 'Biggest common divisor', hi: 'Biggest common divisor' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Biggest common divisor.** The page and its look are ready. Write the brain: on every input the \`output\` shows the biggest number that divides both.

Examples: \`24, 36\` → \`12\`, \`17, 5\` → \`1\`.`, hi: `**Biggest common divisor.** Page aur uska look taiyaar hai. Dimaag likho: har input par \`output\` dikhaye dono ko baantne wala sabse bada number.

Examples: \`24, 36\` → \`12\`, \`17, 5\` → \`1\`.` }, starter: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Biggest common divisor</h1>
  <label>First <input type="number" name="a" value="24" step="any"></label>
  <label>Second <input type="number" name="b" value="36" step="any"></label>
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
</script>`, test: `return ck([["js:($('[name=a]').value = '24', $('[name=b]').value = '36', $('[name=a]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"12\\")","For 24, 36 there should be: 12","24, 36 ke liye ye aana chahiye: 12"],["js:($('[name=a]').value = '17', $('[name=b]').value = '5', $('[name=a]').dispatchEvent(new Event('input', { bubbles: true })), document.getElementById('out').textContent.replace(/[\\\\s\\\\u00a0]+/g, ' ').trim() === \\"1\\")","For 17, 5 there should be: 1","17, 5 ke liye ye aana chahiye: 1"]]);`, solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #ffeff4; color: #551631; font: 18px/1.5 system-ui, sans-serif; }
  form { width: min(88vw, 360px); display: grid; gap: 14px; padding: 28px; box-sizing: border-box; border-radius: 26px; background: white; box-shadow: 0 24px 60px rgb(0 0 0 / 14%); }
  h1 { margin: 0; font-size: 26px; line-height: 1.1; }
  label { display: grid; gap: 4px; font-size: 15px; }
  input { font: inherit; padding: 12px 14px; border: 2px solid #d02f66; border-radius: 12px; background: transparent; color: inherit; }
  output { padding: 18px; border-radius: 16px; background: #d02f66; color: white; font-size: 21px; font-weight: 700; text-align: center; }
</style>
<form id="f">
  <h1>Biggest common divisor</h1>
  <label>First <input type="number" name="a" value="24" step="any"></label>
  <label>Second <input type="number" name="b" value="36" step="any"></label>
  <output id="out"></output>
</form>
<script>
  const f = document.getElementById('f'), out = document.getElementById('out');
  function count() {
    const a = Number(f.a.value);
    const b = Number(f.b.value);
    const r = [((x, y) => { while (y) [x, y] = [y, x % y]; return x; })(a, b)];
    out.textContent = \`\${r[0]}\`;
  }
  f.oninput = count;
  count();
</script>` } },
  ],
};
