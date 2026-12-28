export default {
  id: 'js-hc-theme',
  title: { en: 'Dark mode done right', hi: 'Dark mode sahi tareeke se' },
  blocks: [
    { en: `Three states: light, dark, and **like the device**. The CSS has variables for all colours, JavaScript only sets \`data-theme\` on \`<html>\`:

\`\`\`
:root { color-scheme: light dark; --bg: light-dark(#ffffff, #0f172a); }
:root[data-theme="dark"] { color-scheme: dark; }
:root[data-theme="light"] { color-scheme: light; }
\`\`\`

The choice is stored in \`localStorage\`. Read it in a small script in the \`<head>\`, otherwise the page flashes white first. \`matchMedia('(prefers-color-scheme: dark)')\` tells what the device wants, its event \`change\` when it changes.`, hi: `Teen haalat: light, dark, aur **device jaisa**. CSS mein saare rangon ke variables, JavaScript sirf \`<html>\` par \`data-theme\` set karta hai:

\`\`\`
:root { color-scheme: light dark; --bg: light-dark(#ffffff, #0f172a); }
:root[data-theme="dark"] { color-scheme: dark; }
:root[data-theme="light"] { color-scheme: light; }
\`\`\`

Pasand \`localStorage\` mein. \`<head>\` ke chhote script mein padho, warna page pehle safed chamakta hai. \`matchMedia('(prefers-color-scheme: dark)')\` device ki pasand batata hai, \`change\` event badalne par.` },
    { exercise: { task: { en: 'A click on a button sets `data-theme` on `document.documentElement` (`auto` removes it), stores the choice under `theme`, and gives only this button `aria-pressed="true"`. At the start use the stored choice, otherwise `auto`.', hi: 'Button click `document.documentElement` par `data-theme` set kare (`auto` hataye), pasand `theme` mein store, aur sirf us button ko `aria-pressed="true"`. Shuru mein stored pasand, warna `auto`.' }, html: `<style data-cs>
@layer base {
  :root { color-scheme: light dark; } :root[data-theme="dark"] { color-scheme: dark; } :root[data-theme="light"] { color-scheme: light; }
  body { background: light-dark(#fffdf7, #0f172a); color: light-dark(#1c1917, #e2e8f0); } .seg { display: inline-flex; padding: 4px; border-radius: 12px; background: light-dark(#e7e5e4, #1e293b); } .seg button { border: 0; border-radius: 9px; padding: 8px 16px; background: none; color: inherit; font: inherit; } .seg button[aria-pressed="true"] { background: light-dark(#fff, #475569); }
}
</style>
<div class="seg"><button data-set="light">Light</button><button data-set="dark">Dark</button><button data-set="auto">Auto</button></div><p>Colours follow the choice.</p>`, starter: '', solution: `const buttons = document.querySelectorAll('[data-set]');
function setTheme(theme) {
  if (theme === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
  for (const b of buttons)
    b.setAttribute('aria-pressed', String(b.dataset.set === theme));
}
for (const b of buttons)
  b.addEventListener('click', () => setTheme(b.dataset.set));
setTheme(localStorage.getItem('theme') ?? 'auto');`, test: `return jsx({"do":[["x","see('[aria-pressed=\\"true\\"]')"],["click","[data-set=\\"dark\\"]"],["x","[document.documentElement.dataset.theme, localStorage.getItem('theme'), see('[aria-pressed=\\"true\\"]')]"],["click","[data-set=\\"auto\\"]"],["x","[document.documentElement.hasAttribute('data-theme'), localStorage.getItem('theme')]"]]},["\\"Auto\\"","[\\"dark\\", \\"dark\\", \\"Dark\\"]","[false, \\"auto\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`themeNow\`. What is really shown? \`choice\` is \`'light'\`, \`'dark'\` or \`'auto'\`, \`device\` is true if the device wants dark.

- \`themeNow('auto', true)\` → \`"dark"\`
- \`themeNow('auto', false)\` → \`"light"\``, hi: `Function \`themeNow\` likho. Asal mein kya dikhta hai? \`choice\` \`'light'\`, \`'dark'\` ya \`'auto'\`, \`device\` true agar device dark chahta hai.

- \`themeNow('auto', true)\` → \`"dark"\`
- \`themeNow('auto', false)\` → \`"light"\`` }, html: `<style data-cs>
@layer base {
  :root { color-scheme: light dark; } :root[data-theme="dark"] { color-scheme: dark; } :root[data-theme="light"] { color-scheme: light; }
  body { background: light-dark(#fffdf7, #0f172a); color: light-dark(#1c1917, #e2e8f0); } .seg { display: inline-flex; padding: 4px; border-radius: 12px; background: light-dark(#e7e5e4, #1e293b); } .seg button { border: 0; border-radius: 9px; padding: 8px 16px; background: none; color: inherit; font: inherit; } .seg button[aria-pressed="true"] { background: light-dark(#fff, #475569); }
}
</style>
<div class="seg"><button data-set="light">Light</button><button data-set="dark">Dark</button><button data-set="auto">Auto</button></div><p>Colours follow the choice.</p>`, starter: `function themeNow(choice, device) {
  
}`, solution: `function themeNow(choice, device) {
  return choice === 'auto' ? (device ? 'dark' : 'light') : choice;
}`, test: `return jsx({"f":"themeNow","args":["'auto', true","'auto', false","'light', true","'dark', false"]},["\\"dark\\"","\\"light\\"","\\"light\\"","\\"dark\\""]);` } },
  ],
};
