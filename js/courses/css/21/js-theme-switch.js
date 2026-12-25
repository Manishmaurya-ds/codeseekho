export default {
  id: 'js-theme-switch',
  title: { en: 'A theme that remembers', hi: 'Theme jo yaad rakhe' },
  blocks: [
    { en: 'Three parts: the button writes `data-theme="dark"` on the `html` element, CSS changes the variables, `localStorage` remembers. At the start the script reads the memory first, then the wish of the system.', hi: 'Teen hisse: button `html` par `data-theme="dark"` likhta hai, CSS variables badalti hai, `localStorage` yaad rakhta hai. Shuru mein script pehle yaad padhta hai, phir system ki ichchha.' },
    { title: { en: 'The whole switch', hi: 'Poora switch' }, code: `const root = document.documentElement;
const saved = localStorage.getItem('theme');
const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
root.dataset.theme = saved ?? system;

document.querySelector('#theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
});`, lang: 'js', html: `<style data-cs>
@layer base {
  :root { --ground: #fbf6ee; --text: #101828; } [data-theme="dark"] { --ground: #14121f; --text: #efeaff; } .page { background: var(--ground); color: var(--text); padding: 30px; border-radius: 20px; }
}
</style>
<main class="page"><h1>Harbour</h1><button id="theme">Dark</button></main>` },
    { how: { en: '`saved ?? system` means: what is saved; if nothing is saved, the wish of the system. In a real page this script stands in the `head`, so nobody sees a white flash.', hi: '`saved ?? system` yaani: jo saved hai; kuch nahi to system ki ichchha. Asli page mein ye script `head` mein hoti hai, taaki safed chamak na dikhe.' } },
    { exercise: { task: { en: 'Three themes with one button: each click goes on from `light` to `dark` to `sepia` and again to `light`. At the start `light`. Write it into `document.documentElement.dataset.theme`.', hi: 'Ek button se teen theme: har click `light` se `dark` se `sepia` aur phir `light`. Shuru mein `light`. `document.documentElement.dataset.theme` mein likho.' }, lang: 'js', html: `<style data-cs>
@layer base {
  :root { --ground: #fbf6ee; --text: #101828; } [data-theme="dark"] { --ground: #14121f; --text: #efeaff; } .page { background: var(--ground); color: var(--text); padding: 30px; border-radius: 20px; }
}
</style>
<main class="page"><h1>Harbour</h1><button id="theme">Dark</button></main>`, starter: '', test: `return ck(["loose",["js:document.documentElement.dataset.theme === 'light'","Start with light","light se shuru"],["js:([0, 0, 0].map(() => ($('#theme').click(), document.documentElement.dataset.theme)).join() === 'dark,sepia,light')","Three clicks: dark, sepia, light","Teen click: dark, sepia, light"]]);`, solution: `const themes = ['light', 'dark', 'sepia'];
const root = document.documentElement;
root.dataset.theme = themes[0];
document.querySelector('#theme').addEventListener('click', () => {
  const next = (themes.indexOf(root.dataset.theme) + 1) % themes.length;
  root.dataset.theme = themes[next];
});` } },
    { exercise: { task: { en: 'The button says what comes next: `Dark` while it is light, `Light` while it is dark. Two themes, start `light`.', hi: 'Button batata hai aage kya aayega: light mein `Dark`, dark mein `Light`. Do theme, shuru `light`.' }, lang: 'js', html: `<style data-cs>
@layer base {
  :root { --ground: #fbf6ee; --text: #101828; } [data-theme="dark"] { --ground: #14121f; --text: #efeaff; } .page { background: var(--ground); color: var(--text); padding: 30px; border-radius: 20px; }
}
</style>
<main class="page"><h1>Harbour</h1><button id="theme">Dark</button></main>`, starter: '', test: `return ck(["loose",["js:($('#theme').click(), document.documentElement.dataset.theme === 'dark' && $('#theme').textContent.trim() === 'Light')","After one click: dark, and the button says Light","Ek click ke baad dark, button Light kahe"],["js:($('#theme').click(), document.documentElement.dataset.theme === 'light' && $('#theme').textContent.trim() === 'Dark')","After two clicks: light, and the button says Dark","Do click ke baad light, button Dark kahe"]]);`, solution: `const root = document.documentElement;
const button = document.querySelector('#theme');
root.dataset.theme = 'light';
button.addEventListener('click', () => {
  const dark = root.dataset.theme === 'light';
  root.dataset.theme = dark ? 'dark' : 'light';
  button.textContent = dark ? 'Light' : 'Dark';
});` } },
  ],
};
