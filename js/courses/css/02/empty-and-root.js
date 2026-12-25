export default {
  id: 'empty-and-root',
  title: { en: 'Empty elements and the root', hi: 'Khaali elements aur root' },
  blocks: [
    { en: '`:empty` finds elements without any content, not even a space. `:root` is the highest element of the page, the `<html>`: the place for things that hold for the whole page, above all variables.', hi: '`:empty` bina content wale elements dhoondhta hai, space bhi nahi. `:root` page ka sabse upar wala element, `<html>`: poore page ki baatein yahin, khaaskar variables.' },
    { title: { en: 'All of them at work', hi: 'Sab ek saath' }, code: `.note:empty {
  color: crimson;
}
p:not(:empty) {
  background: gold;
}
:empty {
  outline: 3px solid teal;
}`, html: `<style data-cs>
@layer base {
  .basket, p, .note { min-height: 24px; }
}
</style>
<ul class="basket"></ul>
<p>Hello</p>
<p></p>
<div class="note"></div>
<div class="note">Milk is out.</div>` },
    { en: `| Selector | It chooses |
|---|---|
| \`.note:empty\` | a \`.note\` without any content |
| \`p:not(:empty)\` | paragraphs that contain something |
| \`:empty\` | everything that is empty |`, hi: `| Selector | Kise chunta hai |
|---|---|
| \`.note:empty\` | bina content wali \`.note\` |
| \`p:not(:empty)\` | paragraph jinme kuch hai |
| \`:empty\` | har khaali cheez |` },
    { quiz: [{ q: { en: 'Whom does `:empty` choose?', hi: '`:empty` kise chunta hai?' }, options: [{ en: 'A `.note` without any content', hi: 'Bina content wali `.note`' }, { en: 'Paragraphs that contain something', hi: 'Paragraph jinme kuch hai' }, { en: 'Everything that is empty', hi: 'Har khaali cheez' }], answer: 2, why: { en: '`:empty`: everything that is empty.', hi: '`:empty`: har khaali cheez.' } }, { q: { en: 'Which selector chooses this: paragraphs that contain something?', hi: 'Kaunsa selector ye chunta hai: paragraph jinme kuch hai?' }, options: [':empty', '.note:empty', 'p:not(:empty)'], answer: 2, why: { en: '`p:not(:empty)` is the one. Paragraphs that contain something.', hi: '`p:not(:empty)` sahi hai. Paragraph jinme kuch hai.' } }] },
    { exercise: { task: { en: 'Give `outline: 3px solid teal` to **a `.note` without any content**. All others stay as they are.', hi: '**Bina content wali `.note`**: sirf inhe `outline: 3px solid teal` do. Baaki jaise hain waise rahen.' }, html: `<style data-cs>
@layer base {
  .basket, p, .note { min-height: 24px; }
}
</style>
<ul class="basket"></ul>
<p>Hello</p>
<p></p>
<div class="note"></div>
<div class="note">Milk is out.</div>`, starter: '', test: 'return sheet(".note:empty {\\n  outline: 3px solid teal;\\n}") && ck(["loose",["src:/:empty/","This time use :empty","Is baar :empty use karo"]]);', solution: `.note:empty {
  outline: 3px solid teal;
}` } },
    { exercise: { task: { en: 'Give `background: lightblue` to **paragraphs that contain something**. All others stay as they are.', hi: '**Paragraph jinme kuch hai**: sirf inhe `background: lightblue` do. Baaki jaise hain waise rahen.' }, html: `<style data-cs>
@layer base {
  .basket, p, .note { min-height: 24px; }
}
</style>
<ul class="basket"></ul>
<p>Hello</p>
<p></p>
<div class="note"></div>
<div class="note">Milk is out.</div>`, starter: '', test: 'return sheet("p:not(:empty) {\\n  background: lightblue;\\n}") && ck(["loose",["src:/:not/","This time use :not","Is baar :not use karo"],["src:/:empty/","This time use :empty","Is baar :empty use karo"]]);', solution: `p:not(:empty) {
  background: lightblue;
}` } },
    { exercise: { task: { en: 'Give `color: royalblue` to **everything that is empty**. All others stay as they are.', hi: '**Har khaali cheez**: sirf inhe `color: royalblue` do. Baaki jaise hain waise rahen.' }, html: `<style data-cs>
@layer base {
  .basket, p, .note { min-height: 24px; }
}
</style>
<ul class="basket"></ul>
<p>Hello</p>
<p></p>
<div class="note"></div>
<div class="note">Milk is out.</div>`, starter: '', test: 'return sheet(":empty {\\n  color: royalblue;\\n}") && ck(["loose",["src:/:empty/","This time use :empty","Is baar :empty use karo"]]);', solution: `:empty {
  color: royalblue;
}`, hint: { en: 'The pattern is `:…`', hi: 'Pattern: `:…`' } } },
    { exercise: { task: { en: '**Fill the gap.** Give `text-decoration: underline` to **a `.note` without any content**. All others stay as they are.', hi: '**Khaali jagah bharo.** **Bina content wali `.note`**: sirf inhe `text-decoration: underline` do. Baaki jaise hain waise rahen.' }, html: `<style data-cs>
@layer base {
  .basket, p, .note { min-height: 24px; }
}
</style>
<ul class="basket"></ul>
<p>Hello</p>
<p></p>
<div class="note"></div>
<div class="note">Milk is out.</div>`, starter: `.note:___ {
  text-decoration: underline;
}`, test: 'return sheet(".note:empty {\\n  text-decoration: underline;\\n}") && ck(["loose",["src:/:empty/","This time use :empty","Is baar :empty use karo"]]);', solution: `.note:empty {
  text-decoration: underline;
}` } },
    { exercise: { task: { en: `**Two rules.**

- \`background: palegreen\` for a \`.note\` without any content
- \`outline: 2px dashed crimson\` for paragraphs that contain something`, hi: `**Do rules.**

- Bina content wali \`.note\`: \`background: palegreen\`
- Paragraph jinme kuch hai: \`outline: 2px dashed crimson\`` }, html: `<style data-cs>
@layer base {
  .basket, p, .note { min-height: 24px; }
}
</style>
<ul class="basket"></ul>
<p>Hello</p>
<p></p>
<div class="note"></div>
<div class="note">Milk is out.</div>`, starter: '', test: 'return sheet(".note:empty {\\n  background: palegreen;\\n}\\np:not(:empty) {\\n  outline: 2px dashed crimson;\\n}") && ck(["loose",["src:/:empty/","This time use :empty","Is baar :empty use karo"],["src:/:not/","This time use :not","Is baar :not use karo"],["src:/:empty/","This time use :empty","Is baar :empty use karo"]]);', solution: `.note:empty {
  background: palegreen;
}
p:not(:empty) {
  outline: 2px dashed crimson;
}` } },
    { exercise: { task: { en: 'Hide the empty note completely: `display: none`.', hi: 'Khaali note bilkul chhupao: `display: none`.' }, html: `<style data-cs>
@layer base {
  .basket, p, .note { min-height: 24px; }
}
</style>
<ul class="basket"></ul>
<p>Hello</p>
<p></p>
<div class="note"></div>
<div class="note">Milk is out.</div>`, starter: '', test: 'return sheet(".note:empty {\\n  display: none;\\n}");', solution: `.note:empty {
  display: none;
}` } },
    { exercise: { task: { en: 'Write `background: #fff7e0` for the root of the page.', hi: 'Page ke root par `background: #fff7e0`.' }, html: `<style data-cs>
@layer base {
  .basket, p, .note { min-height: 24px; }
}
</style>
<ul class="basket"></ul>
<p>Hello</p>
<p></p>
<div class="note"></div>
<div class="note">Milk is out.</div>`, starter: '', test: 'return sheet(":root {\\n  background: #fff7e0;\\n}") && ck(["loose",["src:/:root/","This time use :root","Is baar :root use karo"]]);', solution: `:root {
  background: #fff7e0;
}` } },
  ],
};
