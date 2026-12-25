export default {
  id: 'page-transitions',
  title: { en: 'From page to page: view transitions', hi: 'Page se page: view transitions' },
  blocks: [
    { en: `A click on a link normally cuts hard from one page to the next. One line in **both** pages makes a soft fade out of it: \`@view-transition { navigation: auto; }\`.

If a picture on both pages has the same \`view-transition-name\`, it **flies** from its old place to the new one. The parts can be styled:

| Pseudo-element | What it is |
|---|---|
| \`::view-transition\` | the layer over everything |
| \`::view-transition-group(photo)\` | place and size, this one moves |
| \`::view-transition-image-pair(photo)\` | both pictures together |
| \`::view-transition-old(photo)\`, \`::view-transition-new(photo)\` | the picture before and after |`, hi: `Link par click normally ek page se doosre par sakht cut. **Dono** pages mein ek line use naram bana deti hai: \`@view-transition { navigation: auto; }\`.

Dono pages par picture ka same \`view-transition-name\` ho to wo purani jagah se nayi par **udti** hai. Hisse style ho sakte hain:

| Pseudo-element | Kya hai |
|---|---|
| \`::view-transition\` | sabke upar ki parat |
| \`::view-transition-group(photo)\` | jagah aur size, yahi hilta hai |
| \`::view-transition-image-pair(photo)\` | dono tasveer saath |
| \`::view-transition-old(photo)\`, \`::view-transition-new(photo)\` | pehle aur baad ki tasveer |` },
    { exercise: { task: { en: 'Switch it on for the whole site.', hi: 'Poori site ke liye chalu karo.' }, html: `<style data-cs>
@layer base {
  @keyframes slide-in { from { translate: 100% 0; } }
}
</style>
<img class="photo" src="photos/room.jpg" alt="Room" width="200"><h1 class="title">Lighthouse Nine</h1>`, starter: '', test: 'return ck(["loose",["src:/@view-transition\\\\s*\\\\{\\\\s*navigation:\\\\s*auto;?\\\\s*\\\\}/","Write @view-transition { navigation: auto; }","@view-transition { navigation: auto; } likho"]]);', solution: `@view-transition {
  navigation: auto;
}` } },
    { exercise: { task: { en: 'The photo flies: `view-transition-name: photo`; its flight takes `0.6s` (`::view-transition-group(photo)`, `animation-duration`).', hi: 'Photo ude: `view-transition-name: photo`; udaan `0.6s` (`::view-transition-group(photo)`, `animation-duration`).' }, html: `<style data-cs>
@layer base {
  @keyframes slide-in { from { translate: 100% 0; } }
}
</style>
<img class="photo" src="photos/room.jpg" alt="Room" width="200"><h1 class="title">Lighthouse Nine</h1>`, starter: '', test: 'return sheet(".photo {\\n  view-transition-name: photo;\\n}\\n::view-transition-group(photo) {\\n  animation-duration: 0.6s;\\n}");', solution: `.photo {
  view-transition-name: photo;
}
::view-transition-group(photo) {
  animation-duration: 0.6s;
}` } },
    { exercise: { task: { en: 'The new page (`root`) comes in from the right: `::view-transition-new(root)` with `animation: slide-in 0.4s`, the old one stands still: `animation: none`.', hi: 'Naya page (`root`) right se aaye: `::view-transition-new(root)` par `animation: slide-in 0.4s`, purana ruka: `animation: none`.' }, html: `<style data-cs>
@layer base {
  @keyframes slide-in { from { translate: 100% 0; } }
}
</style>
<img class="photo" src="photos/room.jpg" alt="Room" width="200"><h1 class="title">Lighthouse Nine</h1>`, starter: '', test: 'return sheet("::view-transition-new(root) {\\n  animation: slide-in 0.4s;\\n}\\n::view-transition-old(root) {\\n  animation: none;\\n}");', solution: `::view-transition-new(root) {
  animation: slide-in 0.4s;
}
::view-transition-old(root) {
  animation: none;
}` } },
    { exercise: { task: { en: 'Many things get the same rules by a class: `.title` with `view-transition-name: title` and `view-transition-class: soft`; `::view-transition-group(*.soft)` takes `0.8s`.', hi: 'Kai cheezon ko class se same rules: `.title` par `view-transition-name: title`, `view-transition-class: soft`; `::view-transition-group(*.soft)` `0.8s`.' }, html: `<style data-cs>
@layer base {
  @keyframes slide-in { from { translate: 100% 0; } }
}
</style>
<img class="photo" src="photos/room.jpg" alt="Room" width="200"><h1 class="title">Lighthouse Nine</h1>`, starter: '', test: 'return sheet(".title {\\n  view-transition-name: title;\\n  view-transition-class: soft;\\n}\\n::view-transition-group(*.soft) {\\n  animation-duration: 0.8s;\\n}");', solution: `.title {
  view-transition-name: title;
  view-transition-class: soft;
}
::view-transition-group(*.soft) {
  animation-duration: 0.8s;
}` } },
    { exercise: { task: { en: 'The two pictures are mixed normally, without a bright flash: `::view-transition-image-pair(photo)` with `isolation: auto`; the layer over everything has the ground `black`.', hi: 'Dono tasveer normally milen, bina chamak: `::view-transition-image-pair(photo)` par `isolation: auto`; sabke upar ki parat `black`.' }, html: `<style data-cs>
@layer base {
  @keyframes slide-in { from { translate: 100% 0; } }
}
</style>
<img class="photo" src="photos/room.jpg" alt="Room" width="200"><h1 class="title">Lighthouse Nine</h1>`, starter: '', test: 'return sheet("::view-transition-image-pair(photo) {\\n  isolation: auto;\\n}\\n::view-transition {\\n  background: black;\\n}");', solution: `::view-transition-image-pair(photo) {
  isolation: auto;
}
::view-transition {
  background: black;
}` } },
    { exercise: { task: { en: 'Different movements for "forward" and "back": in the type `back` (`:root:active-view-transition-type(back)`) the new page has `animation-direction: reverse`.', hi: '"Aage" aur "peeche" alag: type `back` mein (`:root:active-view-transition-type(back)`) naye page par `animation-direction: reverse`.' }, html: `<style data-cs>
@layer base {
  @keyframes slide-in { from { translate: 100% 0; } }
}
</style>
<img class="photo" src="photos/room.jpg" alt="Room" width="200"><h1 class="title">Lighthouse Nine</h1>`, starter: '', test: 'return sheet(":root:active-view-transition-type(back)::view-transition-new(root) {\\n  animation-direction: reverse;\\n}");', solution: `:root:active-view-transition-type(back)::view-transition-new(root) {
  animation-direction: reverse;
}` } },
    { exercise: { task: { en: 'While any transition runs (`:root:active-view-transition`), the mouse waits: `cursor: wait`. A group can hold others inside: `.photo` with `view-transition-group: contain`.', hi: 'Jab koi transition chale (`:root:active-view-transition`) mouse ruke: `cursor: wait`. Group doosron ko andar rakhe: `.photo` par `view-transition-group: contain`.' }, html: `<style data-cs>
@layer base {
  @keyframes slide-in { from { translate: 100% 0; } }
}
</style>
<img class="photo" src="photos/room.jpg" alt="Room" width="200"><h1 class="title">Lighthouse Nine</h1>`, starter: '', test: 'return sheet(":root:active-view-transition {\\n  cursor: wait;\\n}\\n.photo {\\n  view-transition-group: contain;\\n}");', solution: `:root:active-view-transition {
  cursor: wait;
}
.photo {
  view-transition-group: contain;
}` } },
  ],
};
