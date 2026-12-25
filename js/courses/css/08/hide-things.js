export default {
  id: 'hide-things',
  title: { en: 'Five ways to hide something', hi: 'Kuch chhupane ke paanch tareeke' },
  blocks: [
    { en: `| You write | Can you see it? | Does it keep its place? | Do screen readers read it? |
|---|---|---|---|
| \`display: none\` | no | no | no |
| \`visibility: hidden\` | no | yes | no |
| \`opacity: 0\` | no | yes | **yes** |
| \`content-visibility: hidden\` | no | the box stays | no |
| the class \`sr-only\` below | no | no | **yes** |`, hi: `| Likhte ho | Dikhta hai? | Jagah rehti hai? | Screen reader padhta hai? |
|---|---|---|---|
| \`display: none\` | nahi | nahi | nahi |
| \`visibility: hidden\` | nahi | haan | nahi |
| \`opacity: 0\` | nahi | haan | **haan** |
| \`content-visibility: hidden\` | nahi | box rehta hai | nahi |
| neeche wali class \`sr-only\` | nahi | nahi | **haan** |` },
    { exercise: { task: { en: '`.two` cannot be seen, but its place stays empty.', hi: '`.two` dikhe nahi, par jagah khaali rahe.' }, html: `<p>One</p>
<p class="two">Two</p>
<p>Three</p>
<table><tr class="gone"><td>Row one</td></tr><tr><td>Row two</td></tr></table>
<button><span class="icon">🔍</span><span class="sr-only">Search</span></button>`, starter: '', test: 'return sheet(".two {\\n  visibility: hidden;\\n}");', solution: `.two {
  visibility: hidden;
}` } },
    { exercise: { task: { en: '`.two` is gone, `Three` moves up.', hi: '`.two` gayab, `Three` upar aaye.' }, html: `<p>One</p>
<p class="two">Two</p>
<p>Three</p>
<table><tr class="gone"><td>Row one</td></tr><tr><td>Row two</td></tr></table>
<button><span class="icon">🔍</span><span class="sr-only">Search</span></button>`, starter: '', test: 'return sheet(".two {\\n  display: none;\\n}");', solution: `.two {
  display: none;
}` } },
    { exercise: { task: { en: 'A table row can fold up: `visibility: collapse` for `.gone`.', hi: 'Table row mud sakti hai: `.gone` par `visibility: collapse`.' }, html: `<p>One</p>
<p class="two">Two</p>
<p>Three</p>
<table><tr class="gone"><td>Row one</td></tr><tr><td>Row two</td></tr></table>
<button><span class="icon">🔍</span><span class="sr-only">Search</span></button>`, starter: '', test: 'return sheet(".gone {\\n  visibility: collapse;\\n}");', solution: `.gone {
  visibility: collapse;
}` } },
    { exercise: { task: { en: 'The famous class for blind visitors: `.sr-only` has `position: absolute`, `width: 1px`, `height: 1px`, `overflow: hidden`, `clip-path: inset(50%)`, `white-space: nowrap`.', hi: 'Blind visitors ke liye mashhoor class: `.sr-only`: `position: absolute`, `width: 1px`, `height: 1px`, `overflow: hidden`, `clip-path: inset(50%)`, `white-space: nowrap`.' }, html: `<p>One</p>
<p class="two">Two</p>
<p>Three</p>
<table><tr class="gone"><td>Row one</td></tr><tr><td>Row two</td></tr></table>
<button><span class="icon">🔍</span><span class="sr-only">Search</span></button>`, starter: '', test: 'return sheet(".sr-only {\\n  position: absolute;\\n  width: 1px;\\n  height: 1px;\\n  overflow: hidden;\\n  clip-path: inset(50%);\\n  white-space: nowrap;\\n}");', solution: `.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}` } },
    { exercise: { task: { en: 'The content of `.two` is skipped, its box stays and can come back fast: `content-visibility: hidden`.', hi: '`.two` ka content chhoda, box rahe aur jaldi wapas aa sake: `content-visibility: hidden`.' }, html: `<p>One</p>
<p class="two">Two</p>
<p>Three</p>
<table><tr class="gone"><td>Row one</td></tr><tr><td>Row two</td></tr></table>
<button><span class="icon">🔍</span><span class="sr-only">Search</span></button>`, starter: '', test: 'return sheet(".two {\\n  content-visibility: hidden;\\n}");', solution: `.two {
  content-visibility: hidden;
}` } },
    { quiz: [{ q: { en: 'A button has only a picture of a lens. What helps blind people?', hi: 'Button par sirf lens ki picture. Blind logon ki madad?' }, options: [{ en: 'A bigger picture', hi: 'Badi picture' }, { en: 'The word "Search" with the class `sr-only`', hi: 'Shabd "Search", class `sr-only` ke saath' }, '`display: none`'], answer: 1, why: { en: 'Nobody sees the word, but the screen reader says it.', hi: 'Shabd kisi ko dikhta nahi, par screen reader bolta hai.' } }] },
  ],
};
