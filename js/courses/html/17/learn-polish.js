export default {
  id: 'learn-polish',
  title: { en: 'Dark mode, toasts, phone bar, soft entrances', hi: 'Dark mode, toast, phone bar, naram aana' },
  blocks: [
    { en: `Small things make a site feel finished: a dark mode that remembers, a bar at the bottom on phones, a short message after an action, cards that come in one after the other.

The dark mode is a second set of the same variables. And one trap: set the theme in a tiny script in the \`head\`, before anything is painted, otherwise the page flashes white at night.`, hi: `Chhoti cheezein site ko poora banati hain: yaad rakhne wala dark mode, phone par neeche bar, kaam ke baad chhota message, ek-ek karke aate cards.

Dark mode unhi variables ka doosra set hai. Aur ek jaal: theme ko \`head\` ki chhoti script mein set karo, kuch paint hone se pehle, warna raat mein page safed chamakta hai.` },
    { title: { en: 'Everything together', hi: 'Sab ek saath' }, code: `<style>
  :root { --paper: #fbf7ef; --card: #fffdf8; --ink: #2a2521; --line: #e6dcc8; --rust: #a3472f; }
  [data-theme="dark"] { --paper: #1d1916; --card: #29231f; --ink: #f3e9da; --line: #443a32; --rust: #e58a6c; }
  body { margin: 0; min-height: 440px; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; transition: background 0.4s, color 0.4s; }
  main { padding: 20px 20px 90px; display: grid; gap: 12px; }
  .card { padding: 18px; border-radius: 16px; background: var(--card); border: 1px solid var(--line); animation: rise 0.6s both; animation-delay: calc(var(--i) * 80ms); }
  @keyframes rise { from { opacity: 0; transform: translateY(16px); } }
  .tabs { position: fixed; inset: auto 0 0 0; display: flex; background: var(--card); border-top: 1px solid var(--line); }
  .tabs a { flex: 1; padding: 10px; text-align: center; color: inherit; text-decoration: none; font: 13px Poppins, system-ui, sans-serif; }
  .tabs a:first-child { color: var(--rust); }
  #toast { position: fixed; left: 50%; bottom: 80px; translate: -50% 30px; padding: 12px 22px; border-radius: 99px; background: var(--ink); color: var(--paper); opacity: 0; transition: 0.3s; pointer-events: none; }
  #toast.on { opacity: 1; translate: -50% 0; }
  button { font: inherit; padding: 10px 20px; border-radius: 99px; border: 1px solid var(--line); background: var(--card); color: inherit; }
</style>
<main>
  <p><button id="theme">Day and night</button> <button onclick="toast('Saved. See you tomorrow!')">Finish the day</button></p>
  <div class="card" style="--i: 0">Eighteen words</div><div class="card" style="--i: 1">Sixteen questions</div><div class="card" style="--i: 2">One PDF</div>
</main>
<nav class="tabs"><a href="#/">Home</a><a href="#/board">Board</a><a href="#/streaks">Streaks</a></nav>
<div id="toast" role="status"></div>
<script>
  const root = document.documentElement;
  theme.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* private window */ }
  };
  let timer;
  function toast(text) {
    const box = document.getElementById('toast');
    box.textContent = text;
    box.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(() => box.classList.remove('on'), 2200);
  }
</script>` },
    { how: { en: `1. The dark theme only changes the variables. No other rule is written twice.
2. \`--i\` gives each card its number, \`calc(var(--i) * 80ms)\` its waiting time: they come in one after the other.
3. The toast has \`role="status"\`, so screen readers say it aloud. \`clearTimeout\` keeps a second message from vanishing too early.
4. The bar at the bottom needs free space below the content (90 pixels), otherwise it hides the last card.`, hi: `1. Dark theme sirf variables badalta hai. Koi doosra rule do baar nahi.
2. \`--i\` har card ko number deta hai, \`calc(var(--i) * 80ms)\` intezaar: ek ke baad ek aate hain.
3. Toast par \`role="status"\`, isliye screen reader bolta hai. \`clearTimeout\` doosre message ko jaldi gayab hone se rokta hai.
4. Neeche ki bar ko content ke neeche khaali jagah chahiye (90 pixel), warna aakhri card chhup jaata hai.` } },
    { exercise: { task: { en: 'The dark set: `:root` with `--paper: white` and `--ink: black`, `[data-theme="dark"]` with `--paper: #1d1916` and `--ink: #f3e9da`. `body` uses both (background, text).', hi: 'Dark set: `:root` mein `--paper: white`, `--ink: black`; `[data-theme="dark"]` mein `--paper: #1d1916`, `--ink: #f3e9da`. `body` dono le (background, text).' }, starter: `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head><meta charset="utf-8"><title>Night</title></head>
<body><p>Good night</p></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\" data-theme=\\"dark\\">\\n\\u003chead>\\u003cmeta charset=\\"utf-8\\">\\u003ctitle>Night\\u003c/title>\\n\\u003cstyle>\\n  :root { --paper: white; --ink: black; }\\n  [data-theme=\\"dark\\"] { --paper: #1d1916; --ink: #f3e9da; }\\n  body { background: var(--paper); color: var(--ink); }\\n\\u003c/style>\\u003c/head>\\n\\u003cbody>\\u003cp>Good night\\u003c/p>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head><meta charset="utf-8"><title>Night</title>
<style>
  :root { --paper: white; --ink: black; }
  [data-theme="dark"] { --paper: #1d1916; --ink: #f3e9da; }
  body { background: var(--paper); color: var(--ink); }
</style></head>
<body><p>Good night</p></body>
</html>` } },
    { exercise: { task: { en: 'Which theme at the start? `startTheme(saved, systemDark)`: what was saved wins; when nothing was saved (`null`), `dark` if the system is dark, otherwise `light`.', hi: 'Shuru mein kaunsa theme? `startTheme(saved, systemDark)`: jo save hai wahi; kuch nahi (`null`) to system dark ho to `dark`, warna `light`.' }, starter: `<p>First paint</p>
<script>
  function startTheme(saved, systemDark) {

  }
</script>`, test: `return ck([["js:startTheme('light', true) === 'light' && startTheme(null, true) === 'dark' && startTheme(null, false) === 'light'","The choice of the visitor always wins.","Visitor ki pasand hamesha jeetti hai."]]);`, solution: `<p>First paint</p>
<script>
  function startTheme(saved, systemDark) {
    return saved || (systemDark ? 'dark' : 'light');
  }
</script>` } },
    { exercise: { task: { en: 'The side note of a book: `.side` is `fixed` at the right edge (`right: 10px; top: 40%`), written from top to bottom (`writing-mode: vertical-rl`), 12 pixels small with a letter spacing of 2 pixels.', hi: 'Kitaab jaisa side note: `.side` right kinaare par `fixed` (`right: 10px; top: 40%`), upar se neeche likha (`writing-mode: vertical-rl`), 12 pixel, letter spacing 2 pixel.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .side { position: fixed; right: 10px; top: 40%; writing-mode: vertical-rl; font-size: 12px; letter-spacing: 2px; }\\n\\u003c/style>\\n\\u003cp class=\\"side\\">Made with care in Bhopal\\u003c/p>");', solution: `<style>
  .side { position: fixed; right: 10px; top: 40%; writing-mode: vertical-rl; font-size: 12px; letter-spacing: 2px; }
</style>
<p class="side">Made with care in Bhopal</p>` } },
  ],
};
