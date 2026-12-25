export default {
  id: 'good-components',
  title: { en: 'Components that survive', hi: 'Components jo tikte hain' },
  blocks: [
    { en: `Six habits of people who write CSS for years:

1. A component has **no outer margin**. The parent decides the distance with \`gap\`.
2. It asks its **container**, not the screen.
3. Its settings are **variables** with a default: \`var(--pad, 16px)\`.
4. Low weight: one class, or \`:where()\`.
5. Min and max instead of fixed sizes.
6. It works with a long word, without a picture, and with twice the text.`, hi: `Saalon se CSS likhne walon ki chhe aadatein:

1. Component ka **bahar ka margin nahi**. Doori parent \`gap\` se tay kare.
2. Wo apne **container** se poochhe, screen se nahi.
3. Settings **variables** hon, default ke saath: \`var(--pad, 16px)\`.
4. Kam wazan: ek class, ya \`:where()\`.
5. Fixed size ki jagah min aur max.
6. Lamba shabd, bina picture, dugna text: tab bhi chale.` },
    { exercise: { task: { en: '`.note` with settings: ground `var(--note-ground, #fff3d6)`, padding `var(--note-pad, 16px)`, corners `14px`; long words may break (`overflow-wrap: anywhere`). `.big` only changes `--note-pad` to `32px`.', hi: '`.note` settings ke saath: zameen `var(--note-ground, #fff3d6)`, padding `var(--note-pad, 16px)`, kone `14px`; lambe shabd toot saken (`overflow-wrap: anywhere`). `.big` sirf `--note-pad` `32px` kare.' }, html: `<style data-cs>
@layer base {
  .stack { width: 220px; }
}
</style>
<div class="stack"><article class="note">Short.</article><article class="note big">Donaudampfschifffahrtsgesellschaft writes to you.</article><article class="note">Long, and longer, and a bit more than that.</article></div>`, starter: '', test: 'return sheet(".note {\\n  background: var(--note-ground, #fff3d6);\\n  padding: var(--note-pad, 16px);\\n  border-radius: 14px;\\n  overflow-wrap: anywhere;\\n}\\n.big {\\n  --note-pad: 32px;\\n}") && ck(["loose",["src:/\\\\.big\\\\s*\\\\{\\\\s*--note-pad:\\\\s*32px;?\\\\s*\\\\}/",".big changes only the variable",".big sirf variable badle"]]);', solution: `.note {
  background: var(--note-ground, #fff3d6);
  padding: var(--note-pad, 16px);
  border-radius: 14px;
  overflow-wrap: anywhere;
}
.big {
  --note-pad: 32px;
}` } },
    { exercise: { task: { en: '**The stack**: the parent makes the distances. `.stack` is a grid with `gap: 16px`; no margin at the notes.', hi: '**Stack**: doori parent banata hai. `.stack` grid, `gap: 16px`; notes par margin nahi.' }, html: `<style data-cs>
@layer base {
  .stack { width: 220px; }
}
</style>
<div class="stack"><article class="note">Short.</article><article class="note big">Donaudampfschifffahrtsgesellschaft writes to you.</article><article class="note">Long, and longer, and a bit more than that.</article></div>`, starter: '', test: 'return sheet(".stack {\\n  display: grid;\\n  gap: 16px;\\n}");', solution: `.stack {
  display: grid;
  gap: 16px;
}` } },
    { exercise: { task: { en: 'The same with the famous "owl": every child that has a brother before it gets a `margin-top` of `24px`: `.stack > * + *`.', hi: 'Wahi mashhoor "owl" se: jis bachche se pehle bhai ho use `margin-top` `24px`: `.stack > * + *`.' }, html: `<style data-cs>
@layer base {
  .stack { width: 220px; }
}
</style>
<div class="stack"><article class="note">Short.</article><article class="note big">Donaudampfschifffahrtsgesellschaft writes to you.</article><article class="note">Long, and longer, and a bit more than that.</article></div>`, starter: '', test: 'return sheet(".stack > * + * {\\n  margin-top: 24px;\\n}");', solution: `.stack > * + * {
  margin-top: 24px;
}` } },
    { exercise: { task: { en: 'Defaults that anybody can beat: `:where(.note)` with `color: teal`.', hi: 'Default jise koi bhi hara sake: `:where(.note)`, `color: teal`.' }, html: `<style data-cs>
@layer base {
  .stack { width: 220px; }
}
</style>
<div class="stack"><article class="note">Short.</article><article class="note big">Donaudampfschifffahrtsgesellschaft writes to you.</article><article class="note">Long, and longer, and a bit more than that.</article></div>`, starter: '', test: 'return sheet(":where(.note) {\\n  color: teal;\\n}") && ck(["loose",["src:/:where\\\\(\\\\s*\\\\.note\\\\s*\\\\)/","Use :where(.note), it weighs nothing",":where(.note) use karo, wazan zero"]]);', solution: `:where(.note) {
  color: teal;
}` } },
  ],
};
