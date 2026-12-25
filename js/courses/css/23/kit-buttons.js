export default {
  id: 'kit-buttons',
  title: { en: 'Buttons that a team can live with', hi: 'Button jinke saath team reh sake' },
  blocks: [
    { en: 'A UI kit is the box of parts of a company: buttons, fields, cards, menus. Every part has **versions**, **sizes** and **states**. We build one, piece by piece. All parts use the same tokens.', hi: 'UI kit company ke hisson ka dabba hai: button, field, card, menu. Har hisse ke **roop**, **size** aur **haalat**. Hum ek banate hain, tukda-tukda. Sab hisse wahi tokens use karte hain.' },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** **The normal one.** `.btn`: `inline-flex`, middle, `8px` apart, padding `12px 20px`, border `2px solid transparent`, corners `var(--round)`, ground `var(--main)`, `white`, font `600 16px/1.2 system-ui`, pointer. On hover ground `var(--main-dark)`. `:focus-visible`: `outline: 3px solid var(--main)`, `outline-offset: 3px`.', hi: '**Step 1.** **Aam button.** `.btn`: `inline-flex`, beech, `8px` doori, padding `12px 20px`, border `2px solid transparent`, kone `var(--round)`, zameen `var(--main)`, `white`, font `600 16px/1.2 system-ui`, pointer. Hover par zameen `var(--main-dark)`. `:focus-visible`: `outline: 3px solid var(--main)`, `outline-offset: 3px`.' }, html: `<style data-cs>
@layer base {
  :root { --main: #3a49d8; --main-dark: #2a37b0; --danger: #b3261e; --line: #cfd5e3; --ink: #161a2e; --round: 12px; }
}
</style>
<button class="btn">Save</button> <button class="btn btn--quiet">Later</button> <button class="btn btn--danger">Delete</button> <button class="btn btn--small">Small</button> <button class="btn" disabled>Not now</button> <button class="btn is-busy">Saving</button>`, starter: '/* Step 1: write here */', test: 'return sheet(".btn {\\n  display: inline-flex;\\n  align-items: center;\\n  gap: 8px;\\n  padding: 12px 20px;\\n  border: 2px solid transparent;\\n  border-radius: var(--round);\\n  background: var(--main);\\n  color: white;\\n  font: 600 16px/1.2 system-ui;\\n  cursor: pointer;\\n}\\n.btn:hover {\\n  background: var(--main-dark);\\n}\\n.btn:focus-visible {\\n  outline: 3px solid var(--main);\\n  outline-offset: 3px;\\n}");', solution: `.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: 2px solid transparent;
  border-radius: var(--round);
  background: var(--main);
  color: white;
  font: 600 16px/1.2 system-ui;
  cursor: pointer;
}
.btn:hover {
  background: var(--main-dark);
}
.btn:focus-visible {
  outline: 3px solid var(--main);
  outline-offset: 3px;
}` } },
    { exercise: { task: { en: '**Step 2.** **Versions.** `.btn--quiet`: ground `white`, border colour `var(--line)`, letters `var(--ink)`. `.btn--danger`: ground `var(--danger)`.', hi: '**Step 2.** **Roop.** `.btn--quiet`: zameen `white`, border rang `var(--line)`, akshar `var(--ink)`. `.btn--danger`: zameen `var(--danger)`.' }, html: `<style data-cs>
@layer base {
  :root { --main: #3a49d8; --main-dark: #2a37b0; --danger: #b3261e; --line: #cfd5e3; --ink: #161a2e; --round: 12px; }
}
</style>
<button class="btn">Save</button> <button class="btn btn--quiet">Later</button> <button class="btn btn--danger">Delete</button> <button class="btn btn--small">Small</button> <button class="btn" disabled>Not now</button> <button class="btn is-busy">Saving</button>`, starter: `.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: 2px solid transparent;
  border-radius: var(--round);
  background: var(--main);
  color: white;
  font: 600 16px/1.2 system-ui;
  cursor: pointer;
}
.btn:hover {
  background: var(--main-dark);
}
.btn:focus-visible {
  outline: 3px solid var(--main);
  outline-offset: 3px;
}
/* Step 2: write here */`, test: 'return sheet(".btn {\\n  display: inline-flex;\\n  align-items: center;\\n  gap: 8px;\\n  padding: 12px 20px;\\n  border: 2px solid transparent;\\n  border-radius: var(--round);\\n  background: var(--main);\\n  color: white;\\n  font: 600 16px/1.2 system-ui;\\n  cursor: pointer;\\n}\\n.btn:hover {\\n  background: var(--main-dark);\\n}\\n.btn:focus-visible {\\n  outline: 3px solid var(--main);\\n  outline-offset: 3px;\\n}\\n.btn--quiet {\\n  background: white;\\n  border-color: var(--line);\\n  color: var(--ink);\\n}\\n.btn--danger {\\n  background: var(--danger);\\n}");', solution: `.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: 2px solid transparent;
  border-radius: var(--round);
  background: var(--main);
  color: white;
  font: 600 16px/1.2 system-ui;
  cursor: pointer;
}
.btn:hover {
  background: var(--main-dark);
}
.btn:focus-visible {
  outline: 3px solid var(--main);
  outline-offset: 3px;
}
.btn--quiet {
  background: white;
  border-color: var(--line);
  color: var(--ink);
}
.btn--danger {
  background: var(--danger);
}` } },
    { exercise: { task: { en: '**Step 3.** **Size and rest.** `.btn--small`: padding `7px 12px`, `14px`. `.btn:disabled`: `opacity: 0.45`, `cursor: not-allowed`.', hi: '**Step 3.** **Size aur aaram.** `.btn--small`: padding `7px 12px`, `14px`. `.btn:disabled`: `opacity: 0.45`, `cursor: not-allowed`.' }, html: `<style data-cs>
@layer base {
  :root { --main: #3a49d8; --main-dark: #2a37b0; --danger: #b3261e; --line: #cfd5e3; --ink: #161a2e; --round: 12px; }
}
</style>
<button class="btn">Save</button> <button class="btn btn--quiet">Later</button> <button class="btn btn--danger">Delete</button> <button class="btn btn--small">Small</button> <button class="btn" disabled>Not now</button> <button class="btn is-busy">Saving</button>`, starter: `.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: 2px solid transparent;
  border-radius: var(--round);
  background: var(--main);
  color: white;
  font: 600 16px/1.2 system-ui;
  cursor: pointer;
}
.btn:hover {
  background: var(--main-dark);
}
.btn:focus-visible {
  outline: 3px solid var(--main);
  outline-offset: 3px;
}
.btn--quiet {
  background: white;
  border-color: var(--line);
  color: var(--ink);
}
.btn--danger {
  background: var(--danger);
}
/* Step 3: write here */`, test: 'return sheet(".btn {\\n  display: inline-flex;\\n  align-items: center;\\n  gap: 8px;\\n  padding: 12px 20px;\\n  border: 2px solid transparent;\\n  border-radius: var(--round);\\n  background: var(--main);\\n  color: white;\\n  font: 600 16px/1.2 system-ui;\\n  cursor: pointer;\\n}\\n.btn:hover {\\n  background: var(--main-dark);\\n}\\n.btn:focus-visible {\\n  outline: 3px solid var(--main);\\n  outline-offset: 3px;\\n}\\n.btn--quiet {\\n  background: white;\\n  border-color: var(--line);\\n  color: var(--ink);\\n}\\n.btn--danger {\\n  background: var(--danger);\\n}\\n.btn--small {\\n  padding: 7px 12px;\\n  font-size: 14px;\\n}\\n.btn:disabled {\\n  opacity: 0.45;\\n  cursor: not-allowed;\\n}");', solution: `.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: 2px solid transparent;
  border-radius: var(--round);
  background: var(--main);
  color: white;
  font: 600 16px/1.2 system-ui;
  cursor: pointer;
}
.btn:hover {
  background: var(--main-dark);
}
.btn:focus-visible {
  outline: 3px solid var(--main);
  outline-offset: 3px;
}
.btn--quiet {
  background: white;
  border-color: var(--line);
  color: var(--ink);
}
.btn--danger {
  background: var(--danger);
}
.btn--small {
  padding: 7px 12px;
  font-size: 14px;
}
.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}` } },
    { exercise: { task: { en: '**Step 4.** **Busy.** `.is-busy` cannot be clicked, and before the text turns a ring: `::before`, `16px` by `16px`, border `2px solid rgb(255 255 255 / 40%)`, its upper edge `white`, round, animation `spin 0.8s linear infinite` to `rotate: 1turn`.', hi: '**Step 4.** **Kaam mein.** `.is-busy` par click nahi, text se pehle ring ghoome: `::before`, `16px` × `16px`, border `2px solid rgb(255 255 255 / 40%)`, upar ka kinara `white`, gol, animation `spin 0.8s linear infinite`, `rotate: 1turn` tak.' }, html: `<style data-cs>
@layer base {
  :root { --main: #3a49d8; --main-dark: #2a37b0; --danger: #b3261e; --line: #cfd5e3; --ink: #161a2e; --round: 12px; }
}
</style>
<button class="btn">Save</button> <button class="btn btn--quiet">Later</button> <button class="btn btn--danger">Delete</button> <button class="btn btn--small">Small</button> <button class="btn" disabled>Not now</button> <button class="btn is-busy">Saving</button>`, starter: `.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: 2px solid transparent;
  border-radius: var(--round);
  background: var(--main);
  color: white;
  font: 600 16px/1.2 system-ui;
  cursor: pointer;
}
.btn:hover {
  background: var(--main-dark);
}
.btn:focus-visible {
  outline: 3px solid var(--main);
  outline-offset: 3px;
}
.btn--quiet {
  background: white;
  border-color: var(--line);
  color: var(--ink);
}
.btn--danger {
  background: var(--danger);
}
.btn--small {
  padding: 7px 12px;
  font-size: 14px;
}
.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
/* Step 4: write here */`, test: 'return sheet(".btn {\\n  display: inline-flex;\\n  align-items: center;\\n  gap: 8px;\\n  padding: 12px 20px;\\n  border: 2px solid transparent;\\n  border-radius: var(--round);\\n  background: var(--main);\\n  color: white;\\n  font: 600 16px/1.2 system-ui;\\n  cursor: pointer;\\n}\\n.btn:hover {\\n  background: var(--main-dark);\\n}\\n.btn:focus-visible {\\n  outline: 3px solid var(--main);\\n  outline-offset: 3px;\\n}\\n.btn--quiet {\\n  background: white;\\n  border-color: var(--line);\\n  color: var(--ink);\\n}\\n.btn--danger {\\n  background: var(--danger);\\n}\\n.btn--small {\\n  padding: 7px 12px;\\n  font-size: 14px;\\n}\\n.btn:disabled {\\n  opacity: 0.45;\\n  cursor: not-allowed;\\n}\\n.is-busy {\\n  pointer-events: none;\\n}\\n.is-busy::before {\\n  content: \\"\\";\\n  width: 16px;\\n  height: 16px;\\n  border: 2px solid rgb(255 255 255 / 40%);\\n  border-top-color: white;\\n  border-radius: 50%;\\n  animation: spin 0.8s linear infinite;\\n}\\n@keyframes spin {\\n  to {\\n    rotate: 1turn;\\n  }\\n}");', solution: `.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: 2px solid transparent;
  border-radius: var(--round);
  background: var(--main);
  color: white;
  font: 600 16px/1.2 system-ui;
  cursor: pointer;
}
.btn:hover {
  background: var(--main-dark);
}
.btn:focus-visible {
  outline: 3px solid var(--main);
  outline-offset: 3px;
}
.btn--quiet {
  background: white;
  border-color: var(--line);
  color: var(--ink);
}
.btn--danger {
  background: var(--danger);
}
.btn--small {
  padding: 7px 12px;
  font-size: 14px;
}
.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.is-busy {
  pointer-events: none;
}
.is-busy::before {
  content: "";
  width: 16px;
  height: 16px;
  border: 2px solid rgb(255 255 255 / 40%);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    rotate: 1turn;
  }
}` } },
  ],
};
