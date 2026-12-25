export default {
  id: 'project-signup',
  title: { en: 'Project: a sign-up form like the best apps', hi: 'Project: best apps jaisa sign-up form' },
  blocks: [
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `.sign`: at most `380px`, `margin: 20px auto`, padding `32px 28px`, `white`, corners `28px`, shadow `0 20px 60px rgb(27 36 64 / 18%)`, a grid with `16px`, font `16px/1.4 system-ui`.', hi: '**Step 1.** `.sign`: zyada se zyada `380px`, `margin: 20px auto`, padding `32px 28px`, `white`, kone `28px`, shadow `0 20px 60px rgb(27 36 64 / 18%)`, grid `16px`, font `16px/1.4 system-ui`.' }, html: `<form class="sign">
  <h1>Come in</h1><p class="sub">Half a minute, and one cup of tea.</p>
  <label>Name <input required placeholder="Asha Verma"></label>
  <label>Mail <input type="email" required placeholder="asha@example.com"></label>
  <fieldset><legend>I come for</legend><label class="pill"><input type="radio" name="w" checked> Books</label><label class="pill"><input type="radio" name="w"> Tea</label><label class="pill"><input type="radio" name="w"> The cat</label></fieldset>
  <button>Join</button>
</form>`, starter: '/* Step 1: write here */', test: 'return sheet(".sign {\\n  max-width: 380px;\\n  margin: 20px auto;\\n  padding: 32px 28px;\\n  background: white;\\n  border-radius: 28px;\\n  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);\\n  display: grid;\\n  gap: 16px;\\n  font: 16px/1.4 system-ui;\\n}");', solution: `.sign {
  max-width: 380px;
  margin: 20px auto;
  padding: 32px 28px;
  background: white;
  border-radius: 28px;
  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);
  display: grid;
  gap: 16px;
  font: 16px/1.4 system-ui;
}` } },
    { exercise: { task: { en: '**Step 2.** `h1` and `.sub` without margin; `h1` `34px`, line height 1; `.sub` `#667085`.', hi: '**Step 2.** `h1` aur `.sub` bina margin; `h1` `34px`, line height 1; `.sub` `#667085`.' }, html: `<form class="sign">
  <h1>Come in</h1><p class="sub">Half a minute, and one cup of tea.</p>
  <label>Name <input required placeholder="Asha Verma"></label>
  <label>Mail <input type="email" required placeholder="asha@example.com"></label>
  <fieldset><legend>I come for</legend><label class="pill"><input type="radio" name="w" checked> Books</label><label class="pill"><input type="radio" name="w"> Tea</label><label class="pill"><input type="radio" name="w"> The cat</label></fieldset>
  <button>Join</button>
</form>`, starter: `.sign {
  max-width: 380px;
  margin: 20px auto;
  padding: 32px 28px;
  background: white;
  border-radius: 28px;
  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);
  display: grid;
  gap: 16px;
  font: 16px/1.4 system-ui;
}
/* Step 2: write here */`, test: 'return sheet(".sign {\\n  max-width: 380px;\\n  margin: 20px auto;\\n  padding: 32px 28px;\\n  background: white;\\n  border-radius: 28px;\\n  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);\\n  display: grid;\\n  gap: 16px;\\n  font: 16px/1.4 system-ui;\\n}\\nh1, .sub {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 34px;\\n  line-height: 1;\\n}\\n.sub {\\n  color: #667085;\\n}");', solution: `.sign {
  max-width: 380px;
  margin: 20px auto;
  padding: 32px 28px;
  background: white;
  border-radius: 28px;
  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);
  display: grid;
  gap: 16px;
  font: 16px/1.4 system-ui;
}
h1, .sub {
  margin: 0;
}
h1 {
  font-size: 34px;
  line-height: 1;
}
.sub {
  color: #667085;
}` } },
    { exercise: { task: { en: '**Step 3.** Direct labels of the form: grid, `6px`, weight 600. Their fields: font `inherit`, padding `14px 16px`, border `2px solid #d5dbe8`, corners `14px`; in focus border `#3a5bd9` and `outline: 4px solid #dbe3ff`.', hi: '**Step 3.** Form ke seedhe labels: grid, `6px`, motai 600. Unki fields: font `inherit`, padding `14px 16px`, border `2px solid #d5dbe8`, kone `14px`; focus par border `#3a5bd9`, `outline: 4px solid #dbe3ff`.' }, html: `<form class="sign">
  <h1>Come in</h1><p class="sub">Half a minute, and one cup of tea.</p>
  <label>Name <input required placeholder="Asha Verma"></label>
  <label>Mail <input type="email" required placeholder="asha@example.com"></label>
  <fieldset><legend>I come for</legend><label class="pill"><input type="radio" name="w" checked> Books</label><label class="pill"><input type="radio" name="w"> Tea</label><label class="pill"><input type="radio" name="w"> The cat</label></fieldset>
  <button>Join</button>
</form>`, starter: `.sign {
  max-width: 380px;
  margin: 20px auto;
  padding: 32px 28px;
  background: white;
  border-radius: 28px;
  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);
  display: grid;
  gap: 16px;
  font: 16px/1.4 system-ui;
}
h1, .sub {
  margin: 0;
}
h1 {
  font-size: 34px;
  line-height: 1;
}
.sub {
  color: #667085;
}
/* Step 3: write here */`, test: 'return sheet(".sign {\\n  max-width: 380px;\\n  margin: 20px auto;\\n  padding: 32px 28px;\\n  background: white;\\n  border-radius: 28px;\\n  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);\\n  display: grid;\\n  gap: 16px;\\n  font: 16px/1.4 system-ui;\\n}\\nh1, .sub {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 34px;\\n  line-height: 1;\\n}\\n.sub {\\n  color: #667085;\\n}\\n.sign > label {\\n  display: grid;\\n  gap: 6px;\\n  font-weight: 600;\\n}\\n.sign > label input {\\n  font: inherit;\\n  padding: 14px 16px;\\n  border: 2px solid #d5dbe8;\\n  border-radius: 14px;\\n}\\n.sign > label input:focus {\\n  border-color: #3a5bd9;\\n  outline: 4px solid #dbe3ff;\\n}");', solution: `.sign {
  max-width: 380px;
  margin: 20px auto;
  padding: 32px 28px;
  background: white;
  border-radius: 28px;
  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);
  display: grid;
  gap: 16px;
  font: 16px/1.4 system-ui;
}
h1, .sub {
  margin: 0;
}
h1 {
  font-size: 34px;
  line-height: 1;
}
.sub {
  color: #667085;
}
.sign > label {
  display: grid;
  gap: 6px;
  font-weight: 600;
}
.sign > label input {
  font: inherit;
  padding: 14px 16px;
  border: 2px solid #d5dbe8;
  border-radius: 14px;
}
.sign > label input:focus {
  border-color: #3a5bd9;
  outline: 4px solid #dbe3ff;
}` } },
    { exercise: { task: { en: '**Step 4.** The pills: `fieldset` without border, padding and margin, flex with `8px`, wraps. `.pill`: padding `10px 18px`, corners `99px`, ground `#eef1f7`; its radio button is not visible (`appearance: none`, `margin: 0`); the chosen pill is `#1b2440` with `white` letters.', hi: '**Step 4.** Pills: `fieldset` bina border, padding, margin, flex `8px`, wrap. `.pill`: padding `10px 18px`, kone `99px`, zameen `#eef1f7`; radio dikhe nahi (`appearance: none`, `margin: 0`); chuni pill `#1b2440`, akshar `white`.' }, html: `<form class="sign">
  <h1>Come in</h1><p class="sub">Half a minute, and one cup of tea.</p>
  <label>Name <input required placeholder="Asha Verma"></label>
  <label>Mail <input type="email" required placeholder="asha@example.com"></label>
  <fieldset><legend>I come for</legend><label class="pill"><input type="radio" name="w" checked> Books</label><label class="pill"><input type="radio" name="w"> Tea</label><label class="pill"><input type="radio" name="w"> The cat</label></fieldset>
  <button>Join</button>
</form>`, starter: `.sign {
  max-width: 380px;
  margin: 20px auto;
  padding: 32px 28px;
  background: white;
  border-radius: 28px;
  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);
  display: grid;
  gap: 16px;
  font: 16px/1.4 system-ui;
}
h1, .sub {
  margin: 0;
}
h1 {
  font-size: 34px;
  line-height: 1;
}
.sub {
  color: #667085;
}
.sign > label {
  display: grid;
  gap: 6px;
  font-weight: 600;
}
.sign > label input {
  font: inherit;
  padding: 14px 16px;
  border: 2px solid #d5dbe8;
  border-radius: 14px;
}
.sign > label input:focus {
  border-color: #3a5bd9;
  outline: 4px solid #dbe3ff;
}
/* Step 4: write here */`, test: 'return sheet(".sign {\\n  max-width: 380px;\\n  margin: 20px auto;\\n  padding: 32px 28px;\\n  background: white;\\n  border-radius: 28px;\\n  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);\\n  display: grid;\\n  gap: 16px;\\n  font: 16px/1.4 system-ui;\\n}\\nh1, .sub {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 34px;\\n  line-height: 1;\\n}\\n.sub {\\n  color: #667085;\\n}\\n.sign > label {\\n  display: grid;\\n  gap: 6px;\\n  font-weight: 600;\\n}\\n.sign > label input {\\n  font: inherit;\\n  padding: 14px 16px;\\n  border: 2px solid #d5dbe8;\\n  border-radius: 14px;\\n}\\n.sign > label input:focus {\\n  border-color: #3a5bd9;\\n  outline: 4px solid #dbe3ff;\\n}\\nfieldset {\\n  border: 0;\\n  padding: 0;\\n  margin: 0;\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 8px;\\n}\\n.pill {\\n  padding: 10px 18px;\\n  border-radius: 99px;\\n  background: #eef1f7;\\n}\\n.pill input {\\n  appearance: none;\\n  margin: 0;\\n}\\n.pill:has(:checked) {\\n  background: #1b2440;\\n  color: white;\\n}");', solution: `.sign {
  max-width: 380px;
  margin: 20px auto;
  padding: 32px 28px;
  background: white;
  border-radius: 28px;
  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);
  display: grid;
  gap: 16px;
  font: 16px/1.4 system-ui;
}
h1, .sub {
  margin: 0;
}
h1 {
  font-size: 34px;
  line-height: 1;
}
.sub {
  color: #667085;
}
.sign > label {
  display: grid;
  gap: 6px;
  font-weight: 600;
}
.sign > label input {
  font: inherit;
  padding: 14px 16px;
  border: 2px solid #d5dbe8;
  border-radius: 14px;
}
.sign > label input:focus {
  border-color: #3a5bd9;
  outline: 4px solid #dbe3ff;
}
fieldset {
  border: 0;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pill {
  padding: 10px 18px;
  border-radius: 99px;
  background: #eef1f7;
}
.pill input {
  appearance: none;
  margin: 0;
}
.pill:has(:checked) {
  background: #1b2440;
  color: white;
}` } },
    { exercise: { task: { en: '**Step 5.** The button: padding `16px`, no border, corners `16px`, `#3a5bd9`, `white`, font `inherit`, weight 700; as long as something is missing (`.sign:has(:invalid) button`): `opacity: 0.5`.', hi: '**Step 5.** Button: padding `16px`, bina border, kone `16px`, `#3a5bd9`, `white`, font `inherit`, motai 700; jab tak kuch adhoora (`.sign:has(:invalid) button`): `opacity: 0.5`.' }, html: `<form class="sign">
  <h1>Come in</h1><p class="sub">Half a minute, and one cup of tea.</p>
  <label>Name <input required placeholder="Asha Verma"></label>
  <label>Mail <input type="email" required placeholder="asha@example.com"></label>
  <fieldset><legend>I come for</legend><label class="pill"><input type="radio" name="w" checked> Books</label><label class="pill"><input type="radio" name="w"> Tea</label><label class="pill"><input type="radio" name="w"> The cat</label></fieldset>
  <button>Join</button>
</form>`, starter: `.sign {
  max-width: 380px;
  margin: 20px auto;
  padding: 32px 28px;
  background: white;
  border-radius: 28px;
  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);
  display: grid;
  gap: 16px;
  font: 16px/1.4 system-ui;
}
h1, .sub {
  margin: 0;
}
h1 {
  font-size: 34px;
  line-height: 1;
}
.sub {
  color: #667085;
}
.sign > label {
  display: grid;
  gap: 6px;
  font-weight: 600;
}
.sign > label input {
  font: inherit;
  padding: 14px 16px;
  border: 2px solid #d5dbe8;
  border-radius: 14px;
}
.sign > label input:focus {
  border-color: #3a5bd9;
  outline: 4px solid #dbe3ff;
}
fieldset {
  border: 0;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pill {
  padding: 10px 18px;
  border-radius: 99px;
  background: #eef1f7;
}
.pill input {
  appearance: none;
  margin: 0;
}
.pill:has(:checked) {
  background: #1b2440;
  color: white;
}
/* Step 5: write here */`, test: 'return sheet(".sign {\\n  max-width: 380px;\\n  margin: 20px auto;\\n  padding: 32px 28px;\\n  background: white;\\n  border-radius: 28px;\\n  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);\\n  display: grid;\\n  gap: 16px;\\n  font: 16px/1.4 system-ui;\\n}\\nh1, .sub {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 34px;\\n  line-height: 1;\\n}\\n.sub {\\n  color: #667085;\\n}\\n.sign > label {\\n  display: grid;\\n  gap: 6px;\\n  font-weight: 600;\\n}\\n.sign > label input {\\n  font: inherit;\\n  padding: 14px 16px;\\n  border: 2px solid #d5dbe8;\\n  border-radius: 14px;\\n}\\n.sign > label input:focus {\\n  border-color: #3a5bd9;\\n  outline: 4px solid #dbe3ff;\\n}\\nfieldset {\\n  border: 0;\\n  padding: 0;\\n  margin: 0;\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 8px;\\n}\\n.pill {\\n  padding: 10px 18px;\\n  border-radius: 99px;\\n  background: #eef1f7;\\n}\\n.pill input {\\n  appearance: none;\\n  margin: 0;\\n}\\n.pill:has(:checked) {\\n  background: #1b2440;\\n  color: white;\\n}\\nbutton {\\n  padding: 16px;\\n  border: 0;\\n  border-radius: 16px;\\n  background: #3a5bd9;\\n  color: white;\\n  font: inherit;\\n  font-weight: 700;\\n}\\n.sign:has(:invalid) button {\\n  opacity: 0.5;\\n}");', solution: `.sign {
  max-width: 380px;
  margin: 20px auto;
  padding: 32px 28px;
  background: white;
  border-radius: 28px;
  box-shadow: 0 20px 60px rgb(27 36 64 / 18%);
  display: grid;
  gap: 16px;
  font: 16px/1.4 system-ui;
}
h1, .sub {
  margin: 0;
}
h1 {
  font-size: 34px;
  line-height: 1;
}
.sub {
  color: #667085;
}
.sign > label {
  display: grid;
  gap: 6px;
  font-weight: 600;
}
.sign > label input {
  font: inherit;
  padding: 14px 16px;
  border: 2px solid #d5dbe8;
  border-radius: 14px;
}
.sign > label input:focus {
  border-color: #3a5bd9;
  outline: 4px solid #dbe3ff;
}
fieldset {
  border: 0;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pill {
  padding: 10px 18px;
  border-radius: 99px;
  background: #eef1f7;
}
.pill input {
  appearance: none;
  margin: 0;
}
.pill:has(:checked) {
  background: #1b2440;
  color: white;
}
button {
  padding: 16px;
  border: 0;
  border-radius: 16px;
  background: #3a5bd9;
  color: white;
  font: inherit;
  font-weight: 700;
}
.sign:has(:invalid) button {
  opacity: 0.5;
}` } },
  ],
};
