export default {
  id: 'attribute-selectors',
  title: { en: 'Choose by attribute', hi: 'Attribute se chuno' },
  blocks: [
    { en: 'Square brackets look at the attributes of an element: `[href]` has this attribute at all, `[type="email"]` has exactly this value. With one more sign you can look at **parts** of the value: beginning, end, middle.', hi: 'Square brackets element ke attribute dekhte hain: `[href]` ye attribute hai ya nahi, `[type="email"]` bilkul yahi value. Ek aur nishaan se value ka **hissa** dekh sakte ho: shuruaat, ant, beech.' },
    { title: { en: 'Four selectors, four colours', hi: 'Chaar selector, chaar rang' }, code: `a[href] {
  color: crimson;
}
[title="Write to us"] {
  background: gold;
}
a[href^="https"] {
  outline: 3px solid teal;
}
a[href$=".pdf"] {
  letter-spacing: 3px;
}`, html: `<p><a href="https://example.org">Partner</a></p>
<p><a href="files/menu.pdf">Menu</a></p>
<p><a href="files/map-kochi.PDF">Map</a></p>
<p><a href="mailto:hello@example.com" title="Write to us">Mail</a></p>
<p><a name="end">The end</a></p>
<p lang="en-GB" data-tags="tea milk hot">Tea, the British way</p>` },
    { en: `| Selector | It chooses |
|---|---|
| \`a[href]\` | links that really lead somewhere (they have an \`href\`) |
| \`[title="Write to us"]\` | the element whose title is exactly \`Write to us\` |
| \`a[href^="https"]\` | links whose address **begins** with \`https\` |
| \`a[href$=".pdf"]\` | links whose address **ends** with \`.pdf\`, small letters |
| \`a[href*="kochi"]\` | links that have \`kochi\` **somewhere** in the address |
| \`a[href$=".pdf" i]\` | links that end with \`.pdf\`, big or small letters (\`i\`) |
| \`[data-tags~="milk"]\` | the element with the single **word** \`milk\` in its list \`data-tags\` |
| \`[lang\\|="en"]\` | the element whose language is \`en\` or begins with \`en-\` |`, hi: `| Selector | Kise chunta hai |
|---|---|
| \`a[href]\` | links jo sach mein kahin jaate hain (\`href\` hai) |
| \`[title="Write to us"]\` | element jiska title bilkul \`Write to us\` |
| \`a[href^="https"]\` | links jinka address \`https\` se **shuru** |
| \`a[href$=".pdf"]\` | links jinka address \`.pdf\` par **khatam**, chhote akshar |
| \`a[href*="kochi"]\` | links jinke address mein **kahin** \`kochi\` |
| \`a[href$=".pdf" i]\` | links jo \`.pdf\` par khatam, bade ya chhote akshar (\`i\`) |
| \`[data-tags~="milk"]\` | element jiski list \`data-tags\` mein pura **shabd** \`milk\` |
| \`[lang\\|="en"]\` | element jiski bhasha \`en\` ya \`en-\` se shuru |` },
    { quiz: [{ q: { en: 'Whom does `a[href*="kochi"]` choose?', hi: '`a[href*="kochi"]` kise chunta hai?' }, options: [{ en: 'The element with the single word `milk` in its list `data-tags`', hi: 'Element jiski list `data-tags` mein pura shabd `milk`' }, { en: 'The element whose language is `en` or begins with `en-`', hi: 'Element jiski bhasha `en` ya `en-` se shuru' }, { en: 'Links that have `kochi` somewhere in the address', hi: 'Links jinke address mein kahin `kochi`' }, { en: 'Links that end with `.pdf`, big or small letters (`i`)', hi: 'Links jo `.pdf` par khatam, bade ya chhote akshar (`i`)' }], answer: 2, why: { en: '`a[href*="kochi"]`: links that have `kochi` **somewhere** in the address.', hi: '`a[href*="kochi"]`: links jinke address mein **kahin** `kochi`.' } }, { q: { en: 'Which selector chooses this: the element whose language is `en` or begins with `en-`?', hi: 'Kaunsa selector ye chunta hai: element jiski bhasha `en` ya `en-` se shuru?' }, options: ['[title="Write to us"]', 'a[href^="https"]', '[lang|="en"]', 'a[href]'], answer: 2, why: { en: '`[lang|="en"]` is the one. The element whose language is `en` or begins with `en-`.', hi: '`[lang|="en"]` sahi hai. Element jiski bhasha `en` ya `en-` se shuru.' } }] },
    { exercise: { task: { en: 'Give `color: seagreen` to **links that really lead somewhere (they have an `href`)**. All others stay as they are.', hi: '**Links jo sach mein kahin jaate hain (`href` hai)**: sirf inhe `color: seagreen` do. Baaki jaise hain waise rahen.' }, html: `<p><a href="https://example.org">Partner</a></p>
<p><a href="files/menu.pdf">Menu</a></p>
<p><a href="files/map-kochi.PDF">Map</a></p>
<p><a href="mailto:hello@example.com" title="Write to us">Mail</a></p>
<p><a name="end">The end</a></p>
<p lang="en-GB" data-tags="tea milk hot">Tea, the British way</p>`, starter: '', test: 'return sheet("a[href] {\\n  color: seagreen;\\n}");', solution: `a[href] {
  color: seagreen;
}` } },
    { exercise: { task: { en: 'Give `background: pink` to **the element whose title is exactly `Write to us`**. All others stay as they are.', hi: '**Element jiska title bilkul `Write to us`**: sirf inhe `background: pink` do. Baaki jaise hain waise rahen.' }, html: `<p><a href="https://example.org">Partner</a></p>
<p><a href="files/menu.pdf">Menu</a></p>
<p><a href="files/map-kochi.PDF">Map</a></p>
<p><a href="mailto:hello@example.com" title="Write to us">Mail</a></p>
<p><a name="end">The end</a></p>
<p lang="en-GB" data-tags="tea milk hot">Tea, the British way</p>`, starter: '', test: 'return sheet("[title=\\"Write to us\\"] {\\n  background: pink;\\n}");', solution: `[title="Write to us"] {
  background: pink;
}` } },
    { exercise: { task: { en: 'Give `letter-spacing: 3px` to **links whose address begins with `https`**. All others stay as they are.', hi: '**Links jinka address `https` se shuru**: sirf inhe `letter-spacing: 3px` do. Baaki jaise hain waise rahen.' }, html: `<p><a href="https://example.org">Partner</a></p>
<p><a href="files/menu.pdf">Menu</a></p>
<p><a href="files/map-kochi.PDF">Map</a></p>
<p><a href="mailto:hello@example.com" title="Write to us">Mail</a></p>
<p><a name="end">The end</a></p>
<p lang="en-GB" data-tags="tea milk hot">Tea, the British way</p>`, starter: '', test: 'return sheet("a[href^=\\"https\\"] {\\n  letter-spacing: 3px;\\n}") && ck(["loose",["src:/\\\\^=/","This time use ^=","Is baar ^= use karo"]]);', solution: `a[href^="https"] {
  letter-spacing: 3px;
}` } },
    { exercise: { task: { en: 'Give `background: lavender` to **links whose address ends with `.pdf`, small letters**. All others stay as they are.', hi: '**Links jinka address `.pdf` par khatam, chhote akshar**: sirf inhe `background: lavender` do. Baaki jaise hain waise rahen.' }, html: `<p><a href="https://example.org">Partner</a></p>
<p><a href="files/menu.pdf">Menu</a></p>
<p><a href="files/map-kochi.PDF">Map</a></p>
<p><a href="mailto:hello@example.com" title="Write to us">Mail</a></p>
<p><a name="end">The end</a></p>
<p lang="en-GB" data-tags="tea milk hot">Tea, the British way</p>`, starter: '', test: 'return sheet("a[href$=\\".pdf\\"] {\\n  background: lavender;\\n}") && ck(["loose",["src:/\\\\$=/","This time use $=","Is baar $= use karo"]]);', solution: `a[href$=".pdf"] {
  background: lavender;
}` } },
    { exercise: { task: { en: 'Give `color: crimson` to **links that have `kochi` somewhere in the address**. All others stay as they are.', hi: '**Links jinke address mein kahin `kochi`**: sirf inhe `color: crimson` do. Baaki jaise hain waise rahen.' }, html: `<p><a href="https://example.org">Partner</a></p>
<p><a href="files/menu.pdf">Menu</a></p>
<p><a href="files/map-kochi.PDF">Map</a></p>
<p><a href="mailto:hello@example.com" title="Write to us">Mail</a></p>
<p><a name="end">The end</a></p>
<p lang="en-GB" data-tags="tea milk hot">Tea, the British way</p>`, starter: '', test: 'return sheet("a[href*=\\"kochi\\"] {\\n  color: crimson;\\n}") && ck(["loose",["src:/\\\\*=/","This time use *=","Is baar *= use karo"]]);', solution: `a[href*="kochi"] {
  color: crimson;
}`, hint: { en: 'The pattern is `a[href*="…"]`', hi: 'Pattern: `a[href*="…"]`' } } },
    { exercise: { task: { en: 'Give `background: gold` to **links that end with `.pdf`, big or small letters (`i`)**. All others stay as they are.', hi: '**Links jo `.pdf` par khatam, bade ya chhote akshar (`i`)**: sirf inhe `background: gold` do. Baaki jaise hain waise rahen.' }, html: `<p><a href="https://example.org">Partner</a></p>
<p><a href="files/menu.pdf">Menu</a></p>
<p><a href="files/map-kochi.PDF">Map</a></p>
<p><a href="mailto:hello@example.com" title="Write to us">Mail</a></p>
<p><a name="end">The end</a></p>
<p lang="en-GB" data-tags="tea milk hot">Tea, the British way</p>`, starter: '', test: 'return sheet("a[href$=\\".pdf\\" i] {\\n  background: gold;\\n}") && ck(["loose",["src:/\\\\$=/","This time use $=","Is baar $= use karo"]]);', solution: `a[href$=".pdf" i] {
  background: gold;
}`, hint: { en: 'The pattern is `a[href$=".…" i]`', hi: 'Pattern: `a[href$=".…" i]`' } } },
    { exercise: { task: { en: 'Give `outline: 3px solid teal` to **the element with the single word `milk` in its list `data-tags`**. All others stay as they are.', hi: '**Element jiski list `data-tags` mein pura shabd `milk`**: sirf inhe `outline: 3px solid teal` do. Baaki jaise hain waise rahen.' }, html: `<p><a href="https://example.org">Partner</a></p>
<p><a href="files/menu.pdf">Menu</a></p>
<p><a href="files/map-kochi.PDF">Map</a></p>
<p><a href="mailto:hello@example.com" title="Write to us">Mail</a></p>
<p><a name="end">The end</a></p>
<p lang="en-GB" data-tags="tea milk hot">Tea, the British way</p>`, starter: '', test: 'return sheet("[data-tags~=\\"milk\\"] {\\n  outline: 3px solid teal;\\n}") && ck(["loose",["src:/~=/","This time use ~=","Is baar ~= use karo"]]);', solution: `[data-tags~="milk"] {
  outline: 3px solid teal;
}`, hint: { en: 'The pattern is `[data-tags~="…"]`', hi: 'Pattern: `[data-tags~="…"]`' } } },
    { exercise: { task: { en: 'Give `background: lightblue` to **the element whose language is `en` or begins with `en-`**. All others stay as they are.', hi: '**Element jiski bhasha `en` ya `en-` se shuru**: sirf inhe `background: lightblue` do. Baaki jaise hain waise rahen.' }, html: `<p><a href="https://example.org">Partner</a></p>
<p><a href="files/menu.pdf">Menu</a></p>
<p><a href="files/map-kochi.PDF">Map</a></p>
<p><a href="mailto:hello@example.com" title="Write to us">Mail</a></p>
<p><a name="end">The end</a></p>
<p lang="en-GB" data-tags="tea milk hot">Tea, the British way</p>`, starter: '', test: 'return sheet("[lang|=\\"en\\"] {\\n  background: lightblue;\\n}") && ck(["loose",["src:/\\\\|=/","This time use |=","Is baar |= use karo"]]);', solution: `[lang|="en"] {
  background: lightblue;
}`, hint: { en: 'The pattern is `[lang|="…"]`', hi: 'Pattern: `[lang|="…"]`' } } },
    { exercise: { task: { en: '**Fill the gap.** Give `color: royalblue` to **links that end with `.pdf`, big or small letters (`i`)**. All others stay as they are.', hi: '**Khaali jagah bharo.** **Links jo `.pdf` par khatam, bade ya chhote akshar (`i`)**: sirf inhe `color: royalblue` do. Baaki jaise hain waise rahen.' }, html: `<p><a href="https://example.org">Partner</a></p>
<p><a href="files/menu.pdf">Menu</a></p>
<p><a href="files/map-kochi.PDF">Map</a></p>
<p><a href="mailto:hello@example.com" title="Write to us">Mail</a></p>
<p><a name="end">The end</a></p>
<p lang="en-GB" data-tags="tea milk hot">Tea, the British way</p>`, starter: `a[href$="___" i] {
  color: royalblue;
}`, test: 'return sheet("a[href$=\\".pdf\\" i] {\\n  color: royalblue;\\n}") && ck(["loose",["src:/\\\\$=/","This time use $=","Is baar $= use karo"]]);', solution: `a[href$=".pdf" i] {
  color: royalblue;
}` } },
    { exercise: { task: { en: `**Two rules.**

- \`text-decoration: underline\` for the element whose title is exactly \`Write to us\`
- \`background: palegreen\` for links whose address **begins** with \`https\``, hi: `**Do rules.**

- Element jiska title bilkul \`Write to us\`: \`text-decoration: underline\`
- Links jinka address \`https\` se **shuru**: \`background: palegreen\`` }, html: `<p><a href="https://example.org">Partner</a></p>
<p><a href="files/menu.pdf">Menu</a></p>
<p><a href="files/map-kochi.PDF">Map</a></p>
<p><a href="mailto:hello@example.com" title="Write to us">Mail</a></p>
<p><a name="end">The end</a></p>
<p lang="en-GB" data-tags="tea milk hot">Tea, the British way</p>`, starter: '', test: 'return sheet("[title=\\"Write to us\\"] {\\n  text-decoration: underline;\\n}\\na[href^=\\"https\\"] {\\n  background: palegreen;\\n}") && ck(["loose",["src:/\\\\^=/","This time use ^=","Is baar ^= use karo"]]);', solution: `[title="Write to us"] {
  text-decoration: underline;
}
a[href^="https"] {
  background: palegreen;
}` } },
    { tip: { en: 'Learn the three signs like this: `^` points up to the start of the line, `$` is what you pay at the end, `*` can be anywhere.', hi: 'Teen nishaan aise yaad rakho: `^` shuruaat ki taraf ishara, `$` paise ant mein dete hain, `*` kahin bhi.' } },
    { exercise: { task: { en: 'Give the background `lightcyan` only to the mail fields that are **not** switched off: combine two brackets, `[type="email"]` and `:enabled`.', hi: '`lightcyan` background sirf un mail fields ko jo band **nahi** hain: `[type="email"]` aur `:enabled` jodo.' }, html: `<form>
  <input type="text" value="Asha">
  <input type="email" value="asha@example.com">
  <input type="email" value="" disabled>
</form>`, starter: '', test: 'return sheet("input[type=\\"email\\"]:enabled {\\n  background: lightcyan;\\n}");', solution: `input[type="email"]:enabled {
  background: lightcyan;
}` } },
    { exercise: { task: { en: '`[data-x="a" s]` with an `s` compares big and small letters exactly. Give a `2px solid red` border to the field with the value exactly `Asha` (with `s`).', hi: '`[data-x="a" s]` mein `s` bade-chhote akshar ka fark dekhta hai. Bilkul `Asha` value wali field ko `2px solid red` border do (`s` ke saath).' }, html: `<form>
  <input type="text" value="Asha">
  <input type="email" value="asha@example.com">
  <input type="email" value="" disabled>
</form>`, starter: '', test: 'return sheet("input[value=\\"Asha\\" s] {\\n  border: 2px solid red;\\n}");', solution: `input[value="Asha" s] {
  border: 2px solid red;
}` } },
  ],
};
