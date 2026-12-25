export default {
  id: 'css-only-things',
  title: { en: 'Without a script: tabs, menu, dark mode', hi: 'Bina script: tabs, menu, dark mode' },
  blocks: [
    { en: 'A hidden checkbox or radio button remembers a state, `:has(:checked)` reads it. So whole little apps work without JavaScript.', hi: 'Chhupa checkbox ya radio haalat yaad rakhta hai, `:has(:checked)` padhta hai. Chhoti apps bina JavaScript chalti hain.' },
    { exercise: { task: { en: 'Dark mode: if the box in `.night` is ticked, `.app` is `#14121f` with `#efeaff` letters (`.app:has(.night :checked)`).', hi: 'Dark mode: `.night` ka box tick ho to `.app` `#14121f`, akshar `#efeaff` (`.app:has(.night :checked)`).' }, html: `<style data-cs>
@layer base {
  .app { padding: 16px; background: #fdf6ec; }
}
</style>
<main class="app">
  <label class="night"><input type="checkbox"> Night</label>
  <div class="tabs"><label><input type="radio" name="t" id="t1" checked> Tea</label><label><input type="radio" name="t" id="t2"> Rain</label></div>
  <section class="p1">Ginger and patience.</section>
  <section class="p2">Loud on a tin roof.</section>
  <label class="burger"><input type="checkbox"> Menu</label><nav class="list"><a href="#a">Rooms</a> <a href="#b">Food</a></nav>
</main>`, starter: '', test: 'return sheet(".app:has(.night :checked) {\\n  background: #14121f;\\n  color: #efeaff;\\n}");', solution: `.app:has(.night :checked) {
  background: #14121f;
  color: #efeaff;
}` } },
    { exercise: { task: { en: 'Tabs: both sections are hidden; `.p1` appears if `#t1` is chosen, `.p2` if `#t2` is.', hi: 'Tabs: dono section chhupe; `#t1` chuna to `.p1`, `#t2` chuna to `.p2`.' }, html: `<style data-cs>
@layer base {
  .app { padding: 16px; background: #fdf6ec; }
}
</style>
<main class="app">
  <label class="night"><input type="checkbox"> Night</label>
  <div class="tabs"><label><input type="radio" name="t" id="t1" checked> Tea</label><label><input type="radio" name="t" id="t2"> Rain</label></div>
  <section class="p1">Ginger and patience.</section>
  <section class="p2">Loud on a tin roof.</section>
  <label class="burger"><input type="checkbox"> Menu</label><nav class="list"><a href="#a">Rooms</a> <a href="#b">Food</a></nav>
</main>`, starter: '', test: 'return sheet(".p1, .p2 {\\n  display: none;\\n}\\n.app:has(#t1:checked) .p1, .app:has(#t2:checked) .p2 {\\n  display: block;\\n}");', solution: `.p1, .p2 {
  display: none;
}
.app:has(#t1:checked) .p1, .app:has(#t2:checked) .p2 {
  display: block;
}` } },
    { exercise: { task: { en: 'The menu `.list` is hidden, and appears when the box in `.burger` is ticked (it is its neighbour).', hi: 'Menu `.list` chhupa, `.burger` ka box tick ho to dikhe (wo uska padosi hai).' }, html: `<style data-cs>
@layer base {
  .app { padding: 16px; background: #fdf6ec; }
}
</style>
<main class="app">
  <label class="night"><input type="checkbox"> Night</label>
  <div class="tabs"><label><input type="radio" name="t" id="t1" checked> Tea</label><label><input type="radio" name="t" id="t2"> Rain</label></div>
  <section class="p1">Ginger and patience.</section>
  <section class="p2">Loud on a tin roof.</section>
  <label class="burger"><input type="checkbox"> Menu</label><nav class="list"><a href="#a">Rooms</a> <a href="#b">Food</a></nav>
</main>`, starter: '', test: 'return sheet(".list {\\n  display: none;\\n}\\n.burger:has(:checked) + .list {\\n  display: block;\\n}");', solution: `.list {
  display: none;
}
.burger:has(:checked) + .list {
  display: block;
}` } },
  ],
};
