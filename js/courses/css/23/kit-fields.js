export default {
  id: 'kit-fields',
  title: { en: 'A field with all its moods', hi: 'Field ki saari haalat' },
  blocks: [
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** **Structure.** `.field`: grid, `6px` apart, `margin-bottom: 20px`. `label`: weight 600. `input`: font `inherit`, padding `12px 14px`, border `2px solid var(--line)`, corners `var(--round)`. `small`: `#5d6b7c`.', hi: '**Step 1.** **Dhaancha.** `.field`: grid, `6px` doori, `margin-bottom: 20px`. `label`: motai 600. `input`: font `inherit`, padding `12px 14px`, border `2px solid var(--line)`, kone `var(--round)`. `small`: `#5d6b7c`.' }, html: `<style data-cs>
@layer base {
  :root { --main: #3a49d8; --danger: #b3261e; --good: #0f7b4f; --line: #cfd5e3; --ink: #161a2e; --round: 12px; } body { font: 16px/1.4 system-ui; }
}
</style>
<div class="field"><label for="n">Name</label><input id="n" placeholder="Asha Verma"><small>As on your ticket</small></div>
<div class="field field--bad"><label for="m">Mail</label><input id="m" value="asha@" aria-invalid="true"><small>There is something missing after the @</small></div>
<div class="field field--good"><label for="c">City</label><input id="c" value="Kochi"><small>We come there on Fridays</small></div>
<div class="field"><label for="x">Member number</label><input id="x" value="1184" disabled></div>`, starter: '/* Step 1: write here */', test: 'return sheet(".field {\\n  display: grid;\\n  gap: 6px;\\n  margin-bottom: 20px;\\n}\\n.field label {\\n  font-weight: 600;\\n}\\n.field input {\\n  font: inherit;\\n  padding: 12px 14px;\\n  border: 2px solid var(--line);\\n  border-radius: var(--round);\\n}\\n.field small {\\n  color: #5d6b7c;\\n}");', solution: `.field {
  display: grid;
  gap: 6px;
  margin-bottom: 20px;
}
.field label {
  font-weight: 600;
}
.field input {
  font: inherit;
  padding: 12px 14px;
  border: 2px solid var(--line);
  border-radius: var(--round);
}
.field small {
  color: #5d6b7c;
}` } },
    { exercise: { task: { en: '**Step 2.** **Focus and sleep.** In focus: border colour `var(--main)`, `outline: 4px solid rgb(58 73 216 / 18%)`. Disabled: ground `#eef0f5`, letters `#5d6b7c`.', hi: '**Step 2.** **Focus aur neend.** Focus par: border rang `var(--main)`, `outline: 4px solid rgb(58 73 216 / 18%)`. Disabled: zameen `#eef0f5`, akshar `#5d6b7c`.' }, html: `<style data-cs>
@layer base {
  :root { --main: #3a49d8; --danger: #b3261e; --good: #0f7b4f; --line: #cfd5e3; --ink: #161a2e; --round: 12px; } body { font: 16px/1.4 system-ui; }
}
</style>
<div class="field"><label for="n">Name</label><input id="n" placeholder="Asha Verma"><small>As on your ticket</small></div>
<div class="field field--bad"><label for="m">Mail</label><input id="m" value="asha@" aria-invalid="true"><small>There is something missing after the @</small></div>
<div class="field field--good"><label for="c">City</label><input id="c" value="Kochi"><small>We come there on Fridays</small></div>
<div class="field"><label for="x">Member number</label><input id="x" value="1184" disabled></div>`, starter: `.field {
  display: grid;
  gap: 6px;
  margin-bottom: 20px;
}
.field label {
  font-weight: 600;
}
.field input {
  font: inherit;
  padding: 12px 14px;
  border: 2px solid var(--line);
  border-radius: var(--round);
}
.field small {
  color: #5d6b7c;
}
/* Step 2: write here */`, test: 'return sheet(".field {\\n  display: grid;\\n  gap: 6px;\\n  margin-bottom: 20px;\\n}\\n.field label {\\n  font-weight: 600;\\n}\\n.field input {\\n  font: inherit;\\n  padding: 12px 14px;\\n  border: 2px solid var(--line);\\n  border-radius: var(--round);\\n}\\n.field small {\\n  color: #5d6b7c;\\n}\\n.field input:focus {\\n  border-color: var(--main);\\n  outline: 4px solid rgb(58 73 216 / 18%);\\n}\\n.field input:disabled {\\n  background: #eef0f5;\\n  color: #5d6b7c;\\n}");', solution: `.field {
  display: grid;
  gap: 6px;
  margin-bottom: 20px;
}
.field label {
  font-weight: 600;
}
.field input {
  font: inherit;
  padding: 12px 14px;
  border: 2px solid var(--line);
  border-radius: var(--round);
}
.field small {
  color: #5d6b7c;
}
.field input:focus {
  border-color: var(--main);
  outline: 4px solid rgb(58 73 216 / 18%);
}
.field input:disabled {
  background: #eef0f5;
  color: #5d6b7c;
}` } },
    { exercise: { task: { en: '**Step 3.** **Good and bad.** `.field--bad`: border of the field and the small text in `var(--danger)`, before the text `"⚠ "`. `.field--good`: the same in `var(--good)` with `"✓ "`.', hi: '**Step 3.** **Achha aur bura.** `.field--bad`: field ka border aur chhota text `var(--danger)`, text se pehle `"⚠ "`. `.field--good`: wahi `var(--good)`, `"✓ "`.' }, html: `<style data-cs>
@layer base {
  :root { --main: #3a49d8; --danger: #b3261e; --good: #0f7b4f; --line: #cfd5e3; --ink: #161a2e; --round: 12px; } body { font: 16px/1.4 system-ui; }
}
</style>
<div class="field"><label for="n">Name</label><input id="n" placeholder="Asha Verma"><small>As on your ticket</small></div>
<div class="field field--bad"><label for="m">Mail</label><input id="m" value="asha@" aria-invalid="true"><small>There is something missing after the @</small></div>
<div class="field field--good"><label for="c">City</label><input id="c" value="Kochi"><small>We come there on Fridays</small></div>
<div class="field"><label for="x">Member number</label><input id="x" value="1184" disabled></div>`, starter: `.field {
  display: grid;
  gap: 6px;
  margin-bottom: 20px;
}
.field label {
  font-weight: 600;
}
.field input {
  font: inherit;
  padding: 12px 14px;
  border: 2px solid var(--line);
  border-radius: var(--round);
}
.field small {
  color: #5d6b7c;
}
.field input:focus {
  border-color: var(--main);
  outline: 4px solid rgb(58 73 216 / 18%);
}
.field input:disabled {
  background: #eef0f5;
  color: #5d6b7c;
}
/* Step 3: write here */`, test: 'return sheet(".field {\\n  display: grid;\\n  gap: 6px;\\n  margin-bottom: 20px;\\n}\\n.field label {\\n  font-weight: 600;\\n}\\n.field input {\\n  font: inherit;\\n  padding: 12px 14px;\\n  border: 2px solid var(--line);\\n  border-radius: var(--round);\\n}\\n.field small {\\n  color: #5d6b7c;\\n}\\n.field input:focus {\\n  border-color: var(--main);\\n  outline: 4px solid rgb(58 73 216 / 18%);\\n}\\n.field input:disabled {\\n  background: #eef0f5;\\n  color: #5d6b7c;\\n}\\n.field--bad input {\\n  border-color: var(--danger);\\n}\\n.field--bad small {\\n  color: var(--danger);\\n}\\n.field--bad small::before {\\n  content: \\"⚠ \\";\\n}\\n.field--good input {\\n  border-color: var(--good);\\n}\\n.field--good small {\\n  color: var(--good);\\n}\\n.field--good small::before {\\n  content: \\"✓ \\";\\n}");', solution: `.field {
  display: grid;
  gap: 6px;
  margin-bottom: 20px;
}
.field label {
  font-weight: 600;
}
.field input {
  font: inherit;
  padding: 12px 14px;
  border: 2px solid var(--line);
  border-radius: var(--round);
}
.field small {
  color: #5d6b7c;
}
.field input:focus {
  border-color: var(--main);
  outline: 4px solid rgb(58 73 216 / 18%);
}
.field input:disabled {
  background: #eef0f5;
  color: #5d6b7c;
}
.field--bad input {
  border-color: var(--danger);
}
.field--bad small {
  color: var(--danger);
}
.field--bad small::before {
  content: "⚠ ";
}
.field--good input {
  border-color: var(--good);
}
.field--good small {
  color: var(--good);
}
.field--good small::before {
  content: "✓ ";
}` } },
  ],
};
