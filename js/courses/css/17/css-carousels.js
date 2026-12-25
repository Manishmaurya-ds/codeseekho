export default {
  id: 'css-carousels',
  title: { en: 'A carousel without JavaScript', hi: 'Bina JavaScript ka carousel' },
  blocks: [
    { en: `Buttons and dots for a scroller, made by CSS alone:

- \`::scroll-button(left)\` and \`::scroll-button(right)\` with \`content\`
- \`scroll-marker-group: after\` makes a place for the dots, \`::scroll-marker\` one dot for each child, \`:target-current\` is the active one`, hi: `Scroller ke liye button aur dots, sirf CSS se:

- \`::scroll-button(left)\` aur \`::scroll-button(right)\`, \`content\` ke saath
- \`scroll-marker-group: after\` dots ki jagah, \`::scroll-marker\` har bachche ka dot, \`:target-current\` active wala` },
    { exercise: { task: { en: 'Two buttons: `.show::scroll-button(left)` with `content: "‹"`, `.show::scroll-button(right)` with `content: "›"`; both `28px` big.', hi: 'Do button: `.show::scroll-button(left)` `content: "‹"`, `.show::scroll-button(right)` `content: "›"`; dono `28px`.' }, html: `<style data-cs>
@layer base {
  .show { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; list-style: none; padding: 0; scrollbar-width: none; } .show li { flex: 0 0 100%; scroll-snap-align: center; } .show img { width: 100%; height: 200px; object-fit: cover; border-radius: 16px; }
}
</style>
<ul class="show"><li><img src="photos/sea.jpg" alt="Sea"></li><li><img src="photos/cat.jpg" alt="Cat"></li><li><img src="photos/moon.jpg" alt="Moon"></li></ul>`, starter: '', test: 'return sheet(".show::scroll-button(left) {\\n  content: \\"‹\\";\\n  font-size: 28px;\\n}\\n.show::scroll-button(right) {\\n  content: \\"›\\";\\n  font-size: 28px;\\n}");', solution: `.show::scroll-button(left) {
  content: "‹";
  font-size: 28px;
}
.show::scroll-button(right) {
  content: "›";
  font-size: 28px;
}` } },
    { exercise: { task: { en: 'A place for the dots below (`scroll-marker-group: after`), in a flex row with `8px`; each `li::scroll-marker` has `content: ""`, `12px` by `12px`, round, `lightgray`; the current one (`:target-current`) is `crimson`.', hi: 'Neeche dots ki jagah (`scroll-marker-group: after`), flex, `8px`; har `li::scroll-marker`: `content: ""`, `12px` × `12px`, gol, `lightgray`; current (`:target-current`) `crimson`.' }, html: `<style data-cs>
@layer base {
  .show { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; list-style: none; padding: 0; scrollbar-width: none; } .show li { flex: 0 0 100%; scroll-snap-align: center; } .show img { width: 100%; height: 200px; object-fit: cover; border-radius: 16px; }
}
</style>
<ul class="show"><li><img src="photos/sea.jpg" alt="Sea"></li><li><img src="photos/cat.jpg" alt="Cat"></li><li><img src="photos/moon.jpg" alt="Moon"></li></ul>`, starter: '', test: 'return sheet(".show {\\n  scroll-marker-group: after;\\n}\\n.show::scroll-marker-group {\\n  display: flex;\\n  gap: 8px;\\n}\\n.show li::scroll-marker {\\n  content: \\"\\";\\n  width: 12px;\\n  height: 12px;\\n  border-radius: 50%;\\n  background: lightgray;\\n}\\n.show li::scroll-marker:target-current {\\n  background: crimson;\\n}");', solution: `.show {
  scroll-marker-group: after;
}
.show::scroll-marker-group {
  display: flex;
  gap: 8px;
}
.show li::scroll-marker {
  content: "";
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: lightgray;
}
.show li::scroll-marker:target-current {
  background: crimson;
}` } },
    { exercise: { task: { en: 'An existing menu with links can do the same as the dots: `nav` with `scroll-target-group: auto`, and `a:target-current` is `bold` (`font-weight`).', hi: 'Links wala menu bhi dots ka kaam kare: `nav` par `scroll-target-group: auto`, aur `a:target-current` `bold` (`font-weight`).' }, html: `<style data-cs>
@layer base {
  .show { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; list-style: none; padding: 0; scrollbar-width: none; } .show li { flex: 0 0 100%; scroll-snap-align: center; } .show img { width: 100%; height: 200px; object-fit: cover; border-radius: 16px; }
}
</style>
<ul class="show"><li><img src="photos/sea.jpg" alt="Sea"></li><li><img src="photos/cat.jpg" alt="Cat"></li><li><img src="photos/moon.jpg" alt="Moon"></li></ul>`, starter: '', test: 'return ck(["loose","rule:nav{scroll-target-group: auto}","rule:a:target-current{font-weight: bold}"]);', solution: `nav {
  scroll-target-group: auto;
}
a:target-current {
  font-weight: bold;
}` } },
  ],
};
