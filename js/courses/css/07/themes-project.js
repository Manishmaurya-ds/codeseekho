export default {
  id: 'themes-project',
  title: { en: 'Project: one page, four themes', hi: 'Project: ek page, chaar theme' },
  blocks: [
    { en: 'The page stays the same, only variables change. This is how apps offer themes.', hi: 'Page wahi rehta hai, sirf variables badalte hain. Apps aise hi theme dete hain.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** The names: `.app` has `--ground: #ffffff`, `--card: #f1f3f7`, `--ink: #1c2433`, `--hot: #3a5bd9`.', hi: '**Step 1.** Naam: `.app` mein `--ground: #ffffff`, `--card: #f1f3f7`, `--ink: #1c2433`, `--hot: #3a5bd9`.' }, html: `<main class="app" data-theme="sea">
  <h1>Good evening, Asha</h1>
  <p class="card">You have three letters and one jar of jam.</p>
  <button>Open them</button>
</main>`, starter: '/* Step 1: write here */', test: 'return ck(["loose",["src:/--ground:\\\\s*#(fff){1,2}\\\\b/i","--ground: #ffffff is missing","--ground: #ffffff nahi hai"],["src:/--hot:\\\\s*#3a5bd9/i","--hot: #3a5bd9 is missing","--hot: #3a5bd9 nahi hai"],["src:/--card:\\\\s*#f1f3f7/i","--card: #f1f3f7 is missing","--card: #f1f3f7 nahi hai"],["src:/--ink:\\\\s*#1c2433/i","--ink: #1c2433 is missing","--ink: #1c2433 nahi hai"]]);', solution: `.app {
  --ground: #ffffff;
  --card: #f1f3f7;
  --ink: #1c2433;
  --hot: #3a5bd9;
}` } },
    { exercise: { task: { en: '**Step 2.** Use them: `.app` ground and letters from the variables, padding `28px`, font `18px/1.5 system-ui`, corners `20px`.', hi: '**Step 2.** Lagao: `.app` ki zameen aur akshar variable se, padding `28px`, font `18px/1.5 system-ui`, kone `20px`.' }, html: `<main class="app" data-theme="sea">
  <h1>Good evening, Asha</h1>
  <p class="card">You have three letters and one jar of jam.</p>
  <button>Open them</button>
</main>`, starter: `.app {
  --ground: #ffffff;
  --card: #f1f3f7;
  --ink: #1c2433;
  --hot: #3a5bd9;
}
/* Step 2: write here */`, test: 'return sheet(".app {\\n  --ground: #ffffff;\\n  --card: #f1f3f7;\\n  --ink: #1c2433;\\n  --hot: #3a5bd9;\\n}\\n.app {\\n  background: var(--ground);\\n  color: var(--ink);\\n  padding: 28px;\\n  font: 18px/1.5 system-ui;\\n  border-radius: 20px;\\n}") && ck(["loose",["src:/var\\\\(\\\\s*--ground/","Use var(--ground)","var(--ground) use karo"]]);', solution: `.app {
  --ground: #ffffff;
  --card: #f1f3f7;
  --ink: #1c2433;
  --hot: #3a5bd9;
}
.app {
  background: var(--ground);
  color: var(--ink);
  padding: 28px;
  font: 18px/1.5 system-ui;
  border-radius: 20px;
}` } },
    { exercise: { task: { en: '**Step 3.** `.card`: ground `var(--card)`, padding `18px`, corners `14px`. The button: ground `var(--hot)`, letters `var(--ground)`, no border, padding `12px 24px`, corners `99px`, font `inherit`.', hi: '**Step 3.** `.card`: zameen `var(--card)`, padding `18px`, kone `14px`. Button: zameen `var(--hot)`, akshar `var(--ground)`, bina border, padding `12px 24px`, kone `99px`, font `inherit`.' }, html: `<main class="app" data-theme="sea">
  <h1>Good evening, Asha</h1>
  <p class="card">You have three letters and one jar of jam.</p>
  <button>Open them</button>
</main>`, starter: `.app {
  --ground: #ffffff;
  --card: #f1f3f7;
  --ink: #1c2433;
  --hot: #3a5bd9;
}
.app {
  background: var(--ground);
  color: var(--ink);
  padding: 28px;
  font: 18px/1.5 system-ui;
  border-radius: 20px;
}
/* Step 3: write here */`, test: 'return sheet(".app {\\n  --ground: #ffffff;\\n  --card: #f1f3f7;\\n  --ink: #1c2433;\\n  --hot: #3a5bd9;\\n}\\n.app {\\n  background: var(--ground);\\n  color: var(--ink);\\n  padding: 28px;\\n  font: 18px/1.5 system-ui;\\n  border-radius: 20px;\\n}\\n.card {\\n  background: var(--card);\\n  padding: 18px;\\n  border-radius: 14px;\\n}\\nbutton {\\n  background: var(--hot);\\n  color: var(--ground);\\n  border: 0;\\n  padding: 12px 24px;\\n  border-radius: 99px;\\n  font: inherit;\\n}");', solution: `.app {
  --ground: #ffffff;
  --card: #f1f3f7;
  --ink: #1c2433;
  --hot: #3a5bd9;
}
.app {
  background: var(--ground);
  color: var(--ink);
  padding: 28px;
  font: 18px/1.5 system-ui;
  border-radius: 20px;
}
.card {
  background: var(--card);
  padding: 18px;
  border-radius: 14px;
}
button {
  background: var(--hot);
  color: var(--ground);
  border: 0;
  padding: 12px 24px;
  border-radius: 99px;
  font: inherit;
}` } },
    { exercise: { task: { en: '**Step 4.** The theme `sea`: `.app[data-theme="sea"]` with `--ground: #e3f4f8`, `--card: #ffffff`, `--ink: #0b3c4d`, `--hot: #0e7fa8`.', hi: '**Step 4.** Theme `sea`: `.app[data-theme="sea"]`, `--ground: #e3f4f8`, `--card: #ffffff`, `--ink: #0b3c4d`, `--hot: #0e7fa8`.' }, html: `<main class="app" data-theme="sea">
  <h1>Good evening, Asha</h1>
  <p class="card">You have three letters and one jar of jam.</p>
  <button>Open them</button>
</main>`, starter: `.app {
  --ground: #ffffff;
  --card: #f1f3f7;
  --ink: #1c2433;
  --hot: #3a5bd9;
}
.app {
  background: var(--ground);
  color: var(--ink);
  padding: 28px;
  font: 18px/1.5 system-ui;
  border-radius: 20px;
}
.card {
  background: var(--card);
  padding: 18px;
  border-radius: 14px;
}
button {
  background: var(--hot);
  color: var(--ground);
  border: 0;
  padding: 12px 24px;
  border-radius: 99px;
  font: inherit;
}
/* Step 4: write here */`, test: `return ck(["loose",["js:getComputedStyle($('.app')).backgroundColor === 'rgb(227, 244, 248)' && getComputedStyle($('button')).backgroundColor === 'rgb(14, 127, 168)'","The page should now have the colours of the theme sea","Page par ab theme sea ke rang hon"]]);`, solution: `.app {
  --ground: #ffffff;
  --card: #f1f3f7;
  --ink: #1c2433;
  --hot: #3a5bd9;
}
.app {
  background: var(--ground);
  color: var(--ink);
  padding: 28px;
  font: 18px/1.5 system-ui;
  border-radius: 20px;
}
.card {
  background: var(--card);
  padding: 18px;
  border-radius: 14px;
}
button {
  background: var(--hot);
  color: var(--ground);
  border: 0;
  padding: 12px 24px;
  border-radius: 99px;
  font: inherit;
}
.app[data-theme="sea"] {
  --ground: #e3f4f8;
  --card: #ffffff;
  --ink: #0b3c4d;
  --hot: #0e7fa8;
}` } },
    { exercise: { task: { en: '**Step 5.** The theme `night`: `--ground: #14121f`, `--card: #231f36`, `--ink: #efeaff`, `--hot: #ffb347`.', hi: '**Step 5.** Theme `night`: `--ground: #14121f`, `--card: #231f36`, `--ink: #efeaff`, `--hot: #ffb347`.' }, html: `<main class="app" data-theme="sea">
  <h1>Good evening, Asha</h1>
  <p class="card">You have three letters and one jar of jam.</p>
  <button>Open them</button>
</main>`, starter: `.app {
  --ground: #ffffff;
  --card: #f1f3f7;
  --ink: #1c2433;
  --hot: #3a5bd9;
}
.app {
  background: var(--ground);
  color: var(--ink);
  padding: 28px;
  font: 18px/1.5 system-ui;
  border-radius: 20px;
}
.card {
  background: var(--card);
  padding: 18px;
  border-radius: 14px;
}
button {
  background: var(--hot);
  color: var(--ground);
  border: 0;
  padding: 12px 24px;
  border-radius: 99px;
  font: inherit;
}
.app[data-theme="sea"] {
  --ground: #e3f4f8;
  --card: #ffffff;
  --ink: #0b3c4d;
  --hot: #0e7fa8;
}
/* Step 5: write here */`, test: `return ck(["loose",["js:($('.app').dataset.theme = 'night', getComputedStyle($('.app')).backgroundColor === 'rgb(20, 18, 31)' && getComputedStyle($('button')).backgroundColor === 'rgb(255, 179, 71)')","With data-theme=\\"night\\" the page should become dark","data-theme=\\"night\\" se page gehra ho"]]);`, solution: `.app {
  --ground: #ffffff;
  --card: #f1f3f7;
  --ink: #1c2433;
  --hot: #3a5bd9;
}
.app {
  background: var(--ground);
  color: var(--ink);
  padding: 28px;
  font: 18px/1.5 system-ui;
  border-radius: 20px;
}
.card {
  background: var(--card);
  padding: 18px;
  border-radius: 14px;
}
button {
  background: var(--hot);
  color: var(--ground);
  border: 0;
  padding: 12px 24px;
  border-radius: 99px;
  font: inherit;
}
.app[data-theme="sea"] {
  --ground: #e3f4f8;
  --card: #ffffff;
  --ink: #0b3c4d;
  --hot: #0e7fa8;
}
.app[data-theme="night"] {
  --ground: #14121f;
  --card: #231f36;
  --ink: #efeaff;
  --hot: #ffb347;
}` } },
  ],
};
