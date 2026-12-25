export default {
  id: 'desktop-apps-css',
  title: { en: 'CSS outside of the browser', hi: 'Browser ke bahar CSS' },
  blocks: [
    { en: 'CSS also paints desktop apps (Electron), installed web apps, books (print programs), screens in cars, and smart televisions. Some words exist only there.', hi: 'CSS desktop apps (Electron), installed web apps, kitaabein (print program), car ki screen aur smart TV bhi rangti hai. Kuch shabd sirf wahin hain.' },
    { exercise: { task: { en: 'An app without a frame: the bar can be pulled like a window: `app-region: drag` and the older `-webkit-app-region: drag`; the button inside not: `no-drag` for both.', hi: 'Bina frame ki app: bar window ki tarah kheenchi jaaye: `app-region: drag` aur purana `-webkit-app-region: drag`; andar ka button nahi: dono par `no-drag`.' }, html: '<header class="titlebar">My notes <button class="close">×</button></header><main class="page">Text</main>', starter: '', test: 'return ck(["loose",["src:/\\\\.titlebar\\\\s*\\\\{[^}]*app-region:\\\\s*drag/",".titlebar needs app-region: drag",".titlebar par app-region: drag"],["src:/\\\\.close\\\\s*\\\\{[^}]*app-region:\\\\s*no-drag/","The button needs app-region: no-drag","Button par app-region: no-drag"]]);', solution: `.titlebar {
  -webkit-app-region: drag;
  app-region: drag;
}
.titlebar .close {
  -webkit-app-region: no-drag;
  app-region: no-drag;
}` } },
    { exercise: { task: { en: 'An installed web app has no address bar. Only then (`display-mode: standalone`) `.titlebar` appears; otherwise it is hidden.', hi: 'Installed web app mein address bar nahi. Sirf tab (`display-mode: standalone`) `.titlebar` dikhe; warna chhupa.' }, html: '<header class="titlebar">My notes <button class="close">×</button></header><main class="page">Text</main>', starter: '', test: 'return sheet(".titlebar {\\n  display: none;\\n}\\n@media (display-mode: standalone) {\\n  .titlebar {\\n    display: flex;\\n  }\\n}");', solution: `.titlebar {
  display: none;
}
@media (display-mode: standalone) {
  .titlebar {
    display: flex;
  }
}` } },
    { exercise: { task: { en: 'The title bar uses the place beside the window buttons: `left: env(titlebar-area-x, 0)`, `width: env(titlebar-area-width, 100%)`, `position: fixed`, `top: 0`.', hi: 'Title bar window buttons ke paas ki jagah le: `left: env(titlebar-area-x, 0)`, `width: env(titlebar-area-width, 100%)`, `position: fixed`, `top: 0`.' }, html: '<header class="titlebar">My notes <button class="close">×</button></header><main class="page">Text</main>', starter: '', test: 'return sheet(".titlebar {\\n  position: fixed;\\n  top: 0;\\n  left: env(titlebar-area-x, 0);\\n  width: env(titlebar-area-width, 100%);\\n}") && ck(["loose",["src:/env\\\\(\\\\s*titlebar-area-x/","Use env(titlebar-area-x, 0)","env(titlebar-area-x, 0) use karo"]]);', solution: `.titlebar {
  position: fixed;
  top: 0;
  left: env(titlebar-area-x, 0);
  width: env(titlebar-area-width, 100%);
}` } },
    { exercise: { task: { en: 'On a television people sit far away: `@media (pointer: none) and (min-width: 1200px)`: `body` has `font-size: 32px`, `.page` padding `5vh 5vw` (old televisions cut the edges).', hi: 'TV par log door baithte hain: `@media (pointer: none) and (min-width: 1200px)`: `body` `font-size: 32px`, `.page` padding `5vh 5vw` (purane TV kinare kaat-te hain).' }, html: '<header class="titlebar">My notes <button class="close">×</button></header><main class="page">Text</main>', starter: '', test: 'return sheet("@media (pointer: none) and (min-width: 1200px) {\\n  body {\\n    font-size: 32px;\\n  }\\n  .page {\\n    padding: 5vh 5vw;\\n  }\\n}");', solution: `@media (pointer: none) and (min-width: 1200px) {
  body {
    font-size: 32px;
  }
  .page {
    padding: 5vh 5vw;
  }
}` } },
  ],
};
