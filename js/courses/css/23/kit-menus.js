export default {
  id: 'kit-menus',
  title: { en: 'Menu bar, tab bar, breadcrumb, pages', hi: 'Menu bar, tab bar, breadcrumb, pages' },
  blocks: [
    { exercise: { task: { en: '**Menu bar.** `.bar`: flex, middle, `6px` apart, padding `10px 16px`, `white`, shadow `0 2px 14px rgb(22 26 46 / 10%)`, sticky at the top. `b`: `margin-right: auto`. Links: padding `8px 14px`, corners `99px`; `.on`: ground `#e8eaff`.', hi: '**Menu bar.** `.bar`: flex, beech, `6px` doori, padding `10px 16px`, `white`, shadow `0 2px 14px rgb(22 26 46 / 10%)`, upar sticky. `b`: `margin-right: auto`. Links: padding `8px 14px`, kone `99px`; `.on`: zameen `#e8eaff`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } a { color: #3a49d8; text-decoration: none; }
}
</style>
<nav class="bar"><b>Tide</b><a class="on" href="#1">Boats</a><a href="#2">Dates</a><a href="#3">Prices</a></nav>
<ol class="way"><li><a href="#h">Start</a></li><li><a href="#b">Boats</a></li><li>Blue one</li></ol>
<ul class="pages"><li><a href="#p1">1</a></li><li><a class="on" href="#p2">2</a></li><li><a href="#p3">3</a></li></ul>
<nav class="tabbar"><a class="on" href="#t1"><span>🏠</span>Home</a><a href="#t2"><span>🔎</span>Search</a><a href="#t3"><span>👤</span>Me</a></nav>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  align-items: center;\\n  gap: 6px;\\n  padding: 10px 16px;\\n  background: white;\\n  box-shadow: 0 2px 14px rgb(22 26 46 / 10%);\\n  position: sticky;\\n  top: 0;\\n}\\n.bar b {\\n  margin-right: auto;\\n}\\n.bar a {\\n  padding: 8px 14px;\\n  border-radius: 99px;\\n}\\n.bar .on {\\n  background: #e8eaff;\\n}");', solution: `.bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  background: white;
  box-shadow: 0 2px 14px rgb(22 26 46 / 10%);
  position: sticky;
  top: 0;
}
.bar b {
  margin-right: auto;
}
.bar a {
  padding: 8px 14px;
  border-radius: 99px;
}
.bar .on {
  background: #e8eaff;
}` } },
    { exercise: { task: { en: '**Breadcrumb.** `.way`: no points, no padding, flex, wraps, `8px` apart. Between the parts a `"/"` in `#9aa3b5`: `li + li::before` with `margin-right: 8px`.', hi: '**Breadcrumb.** `.way`: bina point, padding, flex, wrap, `8px` doori. Hisson ke beech `"/"`, `#9aa3b5`: `li + li::before`, `margin-right: 8px`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } a { color: #3a49d8; text-decoration: none; }
}
</style>
<nav class="bar"><b>Tide</b><a class="on" href="#1">Boats</a><a href="#2">Dates</a><a href="#3">Prices</a></nav>
<ol class="way"><li><a href="#h">Start</a></li><li><a href="#b">Boats</a></li><li>Blue one</li></ol>
<ul class="pages"><li><a href="#p1">1</a></li><li><a class="on" href="#p2">2</a></li><li><a href="#p3">3</a></li></ul>
<nav class="tabbar"><a class="on" href="#t1"><span>🏠</span>Home</a><a href="#t2"><span>🔎</span>Search</a><a href="#t3"><span>👤</span>Me</a></nav>`, starter: '', test: 'return sheet(".way {\\n  list-style: none;\\n  padding: 0;\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 8px;\\n}\\n.way li + li::before {\\n  content: \\"/\\";\\n  color: #9aa3b5;\\n  margin-right: 8px;\\n}");', solution: `.way {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.way li + li::before {
  content: "/";
  color: #9aa3b5;
  margin-right: 8px;
}` } },
    { exercise: { task: { en: '**Pages.** `.pages`: no points, no padding, flex, `6px`. Links: `40px` by `40px`, a grid with everything in the middle, corners `10px`, border `1px solid #cfd5e3`. `.on`: ground and border `#3a49d8`, `white`.', hi: '**Pages.** `.pages`: bina point, padding, flex, `6px`. Links: `40px` × `40px`, grid, sab beech mein, kone `10px`, border `1px solid #cfd5e3`. `.on`: zameen aur border `#3a49d8`, `white`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } a { color: #3a49d8; text-decoration: none; }
}
</style>
<nav class="bar"><b>Tide</b><a class="on" href="#1">Boats</a><a href="#2">Dates</a><a href="#3">Prices</a></nav>
<ol class="way"><li><a href="#h">Start</a></li><li><a href="#b">Boats</a></li><li>Blue one</li></ol>
<ul class="pages"><li><a href="#p1">1</a></li><li><a class="on" href="#p2">2</a></li><li><a href="#p3">3</a></li></ul>
<nav class="tabbar"><a class="on" href="#t1"><span>🏠</span>Home</a><a href="#t2"><span>🔎</span>Search</a><a href="#t3"><span>👤</span>Me</a></nav>`, starter: '', test: 'return sheet(".pages {\\n  list-style: none;\\n  padding: 0;\\n  display: flex;\\n  gap: 6px;\\n}\\n.pages a {\\n  width: 40px;\\n  height: 40px;\\n  display: grid;\\n  place-items: center;\\n  border-radius: 10px;\\n  border: 1px solid #cfd5e3;\\n}\\n.pages .on {\\n  background: #3a49d8;\\n  border-color: #3a49d8;\\n  color: white;\\n}");', solution: `.pages {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 6px;
}
.pages a {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  border: 1px solid #cfd5e3;
}
.pages .on {
  background: #3a49d8;
  border-color: #3a49d8;
  color: white;
}` } },
    { exercise: { task: { en: '**Tab bar of an app.** `.tabbar`: fixed at the bottom from edge to edge (`inset: auto 0 0`), a grid with 3 equal columns, `white`, line above `1px solid #e1e5ee`, `padding-bottom: env(safe-area-inset-bottom)`. Links: grid, middle (`justify-items`), padding `8px`, `13px`, `#7a8296`; `.on` `#3a49d8`. `span`: `22px`.', hi: '**App ka tab bar.** `.tabbar`: neeche fixed, kinare se kinare (`inset: auto 0 0`), 3 barabar column ka grid, `white`, upar line `1px solid #e1e5ee`, `padding-bottom: env(safe-area-inset-bottom)`. Links: grid, beech (`justify-items`), padding `8px`, `13px`, `#7a8296`; `.on` `#3a49d8`. `span`: `22px`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } a { color: #3a49d8; text-decoration: none; }
}
</style>
<nav class="bar"><b>Tide</b><a class="on" href="#1">Boats</a><a href="#2">Dates</a><a href="#3">Prices</a></nav>
<ol class="way"><li><a href="#h">Start</a></li><li><a href="#b">Boats</a></li><li>Blue one</li></ol>
<ul class="pages"><li><a href="#p1">1</a></li><li><a class="on" href="#p2">2</a></li><li><a href="#p3">3</a></li></ul>
<nav class="tabbar"><a class="on" href="#t1"><span>🏠</span>Home</a><a href="#t2"><span>🔎</span>Search</a><a href="#t3"><span>👤</span>Me</a></nav>`, starter: '', test: 'return sheet(".tabbar {\\n  position: fixed;\\n  inset: auto 0 0;\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  background: white;\\n  border-top: 1px solid #e1e5ee;\\n  padding-bottom: env(safe-area-inset-bottom);\\n}\\n.tabbar a {\\n  display: grid;\\n  justify-items: center;\\n  padding: 8px;\\n  font-size: 13px;\\n  color: #7a8296;\\n}\\n.tabbar .on {\\n  color: #3a49d8;\\n}\\n.tabbar span {\\n  font-size: 22px;\\n}");', solution: `.tabbar {
  position: fixed;
  inset: auto 0 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: white;
  border-top: 1px solid #e1e5ee;
  padding-bottom: env(safe-area-inset-bottom);
}
.tabbar a {
  display: grid;
  justify-items: center;
  padding: 8px;
  font-size: 13px;
  color: #7a8296;
}
.tabbar .on {
  color: #3a49d8;
}
.tabbar span {
  font-size: 22px;
}` } },
  ],
};
