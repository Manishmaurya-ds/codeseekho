export default {
  id: 'js-view-transition',
  title: { en: 'Soft changes between two states', hi: 'Do haalat ke beech naram badlav' },
  blocks: [
    { en: '`document.startViewTransition(change)`: the browser takes a photo before, runs your `change`, takes a photo after and fades. CSS decides how. If a browser does not know it, just change.', hi: '`document.startViewTransition(change)`: browser pehle photo leta hai, tumhara `change` chalata hai, phir photo, aur fade. Kaise, CSS tay kare. Browser na jaane to bas badal do.' },
    { title: { en: 'Sort, and everybody walks to the new place', hi: 'Sort karo, sab apni nayi jagah chalkar jaayen' }, code: `const list = document.querySelector('.names');
[...list.children].forEach((li, i) => { li.style.viewTransitionName = 'name-' + i; });

function sort() {
  list.append(...[...list.children].sort((a, b) => a.textContent.localeCompare(b.textContent)));
}
document.querySelector('#sort').addEventListener('click', () => {
  if (document.startViewTransition) document.startViewTransition(sort);
  else sort();
});`, lang: 'js', html: `<style data-cs>
@layer base {
  .names { list-style: none; padding: 0; } .names li { padding: 10px; margin: 6px 0; background: #eef4ff; border-radius: 10px; }
}
</style>
<ul class="names"><li>Farida</li><li>Asha</li><li>Kabir</li></ul><button id="sort">A to Z</button>` },
    { how: { en: 'Each `li` has its own name, so the browser knows who is who before and after.', hi: 'Har `li` ka apna naam, isliye browser jaanta hai pehle aur baad mein kaun kaun hai.' } },
    { exercise: { task: { en: 'Write the function `softly(change)`: it uses `document.startViewTransition` if it exists, otherwise it just calls `change()`.', hi: 'Function `softly(change)` likho: `document.startViewTransition` ho to use kare, warna sirf `change()` bulaye.' }, lang: 'js', html: `<style data-cs>
@layer base {
  .names { list-style: none; padding: 0; } .names li { padding: 10px; margin: 6px 0; background: #eef4ff; border-radius: 10px; }
}
</style>
<ul class="names"><li>Farida</li><li>Asha</li><li>Kabir</li></ul><button id="sort">A to Z</button>`, starter: '', test: 'return ck(["loose",["js:(document.startViewTransition = (f) => { window.used = 1; f(); }, softly(() => { window.a = 1; }), window.used === 1 && window.a === 1)","With view transitions: use them, and run change","View transition ho to use karo, change chale"],["js:(document.startViewTransition = undefined, softly(() => { window.b = 1; }), window.b === 1)","Without them: just call change()","Na ho to sirf change() bulao"]]);', solution: `function softly(change) {
  if (document.startViewTransition) document.startViewTransition(change);
  else change();
}` } },
  ],
};
