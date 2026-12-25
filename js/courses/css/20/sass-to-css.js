export default {
  id: 'sass-to-css',
  title: { en: 'Sass: what it was good for, and what CSS can do itself now', hi: 'Sass: kis kaam ka tha, aur ab CSS khud kya karti hai' },
  blocks: [
    { en: `**Sass** (\`.scss\` files) is a language that a program turns into CSS. Many companies use it. Good news: you can already read most of it.

| Sass | Today in CSS |
|---|---|
| \`$main: teal;\` | \`--main: teal;\` and \`var(--main)\` |
| nesting \`&:hover\` | the same in CSS |
| \`darken($main, 10%)\` | \`color-mix()\`, \`oklch(from …)\` |
| \`$a * 2\` | \`calc()\` |
| \`@use "buttons"\` | \`@import\` + a bundler |
| \`@mixin card\` / \`@include card\` | a class or, planned, \`@mixin\` |
| \`@extend .btn\` | two classes in the HTML |
| \`@each\`, \`@for\`, \`@if\` | only in Sass (or \`sibling-index()\`, \`if()\`) |

The great difference: Sass is finished before the visitor comes. CSS variables live on in the browser.`, hi: `**Sass** (\`.scss\` files) ek bhasha hai jise program CSS banata hai. Bahut companies use karti hain. Achhi khabar: zyada tum pehle se padh sakte ho.

| Sass | Aaj CSS mein |
|---|---|
| \`$main: teal;\` | \`--main: teal;\` aur \`var(--main)\` |
| nesting \`&:hover\` | CSS mein bhi |
| \`darken($main, 10%)\` | \`color-mix()\`, \`oklch(from …)\` |
| \`$a * 2\` | \`calc()\` |
| \`@use "buttons"\` | \`@import\` + bundler |
| \`@mixin card\` / \`@include card\` | class ya, plan mein, \`@mixin\` |
| \`@extend .btn\` | HTML mein do class |
| \`@each\`, \`@for\`, \`@if\` | sirf Sass (ya \`sibling-index()\`, \`if()\`) |

Bada farak: Sass visitor ke aane se pehle khatam. CSS variables browser mein zinda rehte hain.` },
    { exercise: { task: { en: `Translate into CSS (it uses only what CSS knows):

\`$main: teal; .card { padding: 20px; border: 2px solid $main; h3 { color: $main; } &:hover { background: ivory; } }\``, hi: `CSS mein badlo (sirf wo jo CSS jaanti hai):

\`$main: teal; .card { padding: 20px; border: 2px solid $main; h3 { color: $main; } &:hover { background: ivory; } }\`` }, html: '<div class="card"><h3>Tea</h3><p>Ginger</p></div><span class="m-1">a</span><span class="m-2">b</span><span class="m-3">c</span>', starter: '', test: 'return sheet(".card {\\n  --main: teal;\\n  padding: 20px;\\n  border: 2px solid var(--main);\\n  h3 {\\n    color: var(--main);\\n  }\\n  &:hover {\\n    background: ivory;\\n  }\\n}") && ck(["loose",["!src:/\\\\$/","CSS has no $ names: use --main and var(--main)","CSS mein $ nahi: --main aur var(--main)"]]);', solution: `.card {
  --main: teal;
  padding: 20px;
  border: 2px solid var(--main);
  h3 {
    color: var(--main);
  }
  &:hover {
    background: ivory;
  }
}` } },
    { exercise: { task: { en: 'What does this loop write? `@for $i from 1 through 3 { .m-#{$i} { margin: $i * 4px; } }` Write the finished CSS: three rules.', hi: 'Ye loop kya likhta hai? `@for $i from 1 through 3 { .m-#{$i} { margin: $i * 4px; } }` Bana hua CSS likho: teen rule.' }, html: '<div class="card"><h3>Tea</h3><p>Ginger</p></div><span class="m-1">a</span><span class="m-2">b</span><span class="m-3">c</span>', starter: '', test: 'return sheet(".m-1 {\\n  margin: 4px;\\n}\\n.m-2 {\\n  margin: 8px;\\n}\\n.m-3 {\\n  margin: 12px;\\n}");', solution: `.m-1 {
  margin: 4px;
}
.m-2 {
  margin: 8px;
}
.m-3 {
  margin: 12px;
}` } },
    { exercise: { task: { en: 'What does this mixin write? `@mixin center($gap) { display: flex; justify-content: center; gap: $gap; } .card { @include center(8px); }`', hi: 'Ye mixin kya likhta hai? `@mixin center($gap) { display: flex; justify-content: center; gap: $gap; } .card { @include center(8px); }`' }, html: '<div class="card"><h3>Tea</h3><p>Ginger</p></div><span class="m-1">a</span><span class="m-2">b</span><span class="m-3">c</span>', starter: '', test: 'return sheet(".card {\\n  display: flex;\\n  justify-content: center;\\n  gap: 8px;\\n}");', solution: `.card {
  display: flex;
  justify-content: center;
  gap: 8px;
}` } },
    { quiz: [{ q: { en: 'You want a button in the page that changes the main colour while it is running. Which one works?', hi: 'Page mein button jo chalte hue mukhya rang badle. Kaunsa chalega?' }, options: [{ en: '`$main` in Sass', hi: 'Sass ka `$main`' }, { en: '`--main` in CSS', hi: 'CSS ka `--main`' }], answer: 1, why: { en: 'The Sass name does not exist any more in the browser.', hi: 'Sass ka naam browser mein hai hi nahi.' } }] },
  ],
};
