export default {
  id: 'text-part-selectors',
  title: { en: 'First letter, first line, marked text', hi: 'Pehla akshar, pehli line, select kiya text' },
  blocks: [
    { en: 'Some pseudo-elements are parts of a text that have no tag of their own.', hi: 'Kuch pseudo-elements text ke hisse hain jinka apna tag nahi.' },
    { title: { en: 'All of them at once', hi: 'Sab ek saath' }, code: `.story::first-letter { font-size: 40px; color: crimson; }
.story::first-line { font-weight: bold; }
::selection { background: gold; }
li::marker { color: orange; }
input::placeholder { color: thistle; }`, html: `<style data-cs>
@layer base {
  .story { max-width: 260px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why.</p>
<ul><li>Myna</li><li>Kite</li></ul>
<input placeholder="Your name">
<input type="file">` },
    { how: { en: 'Make the preview narrower or wider: the first line is always the first **visible** line, whatever words are in it. Then mark some text with the mouse: it becomes golden.', hi: 'Preview ko patla ya chauda karo: first-line hamesha pehli **dikhne wali** line hai, shabd koi bhi hon. Phir mouse se text select karo: sunehra.' } },
    { exercise: { task: { en: 'The first line of `.story` is `teal` and in capitals.', hi: '`.story` ki pehli line `teal` aur bade aksharon mein.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 260px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why.</p>
<ul><li>Myna</li><li>Kite</li></ul>
<input placeholder="Your name">
<input type="file">`, starter: '', test: 'return sheet(".story::first-line {\\n  color: teal;\\n  text-transform: uppercase;\\n}");', solution: `.story::first-line {
  color: teal;
  text-transform: uppercase;
}` } },
    { exercise: { task: { en: 'The first letter of `.story` is `50px` big and `darkorange`.', hi: '`.story` ka pehla akshar `50px` aur `darkorange`.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 260px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why.</p>
<ul><li>Myna</li><li>Kite</li></ul>
<input placeholder="Your name">
<input type="file">`, starter: '', test: 'return sheet(".story::first-letter {\\n  font-size: 50px;\\n  color: darkorange;\\n}");', solution: `.story::first-letter {
  font-size: 50px;
  color: darkorange;
}` } },
    { exercise: { task: { en: 'Marked text has a `black` ground and `yellow` letters.', hi: 'Select kiya text: zameen `black`, akshar `yellow`.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 260px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why.</p>
<ul><li>Myna</li><li>Kite</li></ul>
<input placeholder="Your name">
<input type="file">`, starter: '', test: 'return sheet("::selection {\\n  background: black;\\n  color: yellow;\\n}");', solution: `::selection {
  background: black;
  color: yellow;
}` } },
    { exercise: { task: { en: 'The points of the list are `crimson` and `24px` big.', hi: 'List ke points `crimson` aur `24px`.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 260px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why.</p>
<ul><li>Myna</li><li>Kite</li></ul>
<input placeholder="Your name">
<input type="file">`, starter: '', test: 'return sheet("li::marker {\\n  color: crimson;\\n  font-size: 24px;\\n}");', solution: `li::marker {
  color: crimson;
  font-size: 24px;
}` } },
    { exercise: { task: { en: 'The points are little stars: `content: "★ "`.', hi: 'Points chhote taare: `content: "★ "`.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 260px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why.</p>
<ul><li>Myna</li><li>Kite</li></ul>
<input placeholder="Your name">
<input type="file">`, starter: '', test: 'return sheet("li::marker {\\n  content: \\"★ \\";\\n}");', solution: `li::marker {
  content: "★ ";
}` } },
    { exercise: { task: { en: 'The hint in the field is slanted and `gray`.', hi: 'Field ka hint tirchha aur `gray`.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 260px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why.</p>
<ul><li>Myna</li><li>Kite</li></ul>
<input placeholder="Your name">
<input type="file">`, starter: '', test: 'return sheet("input::placeholder {\\n  font-style: italic;\\n  color: gray;\\n}");', solution: `input::placeholder {
  font-style: italic;
  color: gray;
}` } },
    { exercise: { task: { en: 'The button of the file field (`::file-selector-button`) has the background `teal`, `white` letters and no border.', hi: 'File field ka button (`::file-selector-button`): background `teal`, akshar `white`, bina border.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 260px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why.</p>
<ul><li>Myna</li><li>Kite</li></ul>
<input placeholder="Your name">
<input type="file">`, starter: '', test: 'return sheet("input::file-selector-button {\\n  background: teal;\\n  color: white;\\n  border: 0;\\n}");', solution: `input::file-selector-button {
  background: teal;
  color: white;
  border: 0;
}` } },
    { en: `Four more, for special moments:

| Pseudo-element | What it is |
|---|---|
| \`::target-text\` | the words that a link with \`#:~:text=…\` jumps to |
| \`::spelling-error\`, \`::grammar-error\` | words that the browser marks as mistakes |
| \`::highlight(name)\` | ranges that JavaScript has marked under a name |`, hi: `Chaar aur, khaas mauke ke liye:

| Pseudo-element | Kya hai |
|---|---|
| \`::target-text\` | shabd jin par \`#:~:text=…\` wala link jump karta hai |
| \`::spelling-error\`, \`::grammar-error\` | shabd jinhe browser galti maanta hai |
| \`::highlight(name)\` | hisse jinhe JavaScript ne naam dekar mark kiya |` },
    { exercise: { task: { en: 'Words that a text link jumps to: `::target-text` with the background `palegreen`.', hi: 'Text link ke shabd: `::target-text`, background `palegreen`.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 260px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why.</p>
<ul><li>Myna</li><li>Kite</li></ul>
<input placeholder="Your name">
<input type="file">`, starter: '', test: 'return sheet("::target-text {\\n  background: palegreen;\\n}");', solution: `::target-text {
  background: palegreen;
}` } },
    { exercise: { task: { en: 'Spelling mistakes get a thick wave: `text-decoration: underline wavy 2px orange` for `::spelling-error`, and grammar mistakes the same in `royalblue`.', hi: 'Spelling galti par moti lehar: `::spelling-error` par `text-decoration: underline wavy 2px orange`, grammar galti par wahi `royalblue` mein.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 260px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why.</p>
<ul><li>Myna</li><li>Kite</li></ul>
<input placeholder="Your name">
<input type="file">`, starter: '', test: 'return sheet("::spelling-error {\\n  text-decoration: underline wavy 2px orange;\\n}\\n::grammar-error {\\n  text-decoration: underline wavy 2px royalblue;\\n}");', solution: `::spelling-error {
  text-decoration: underline wavy 2px orange;
}
::grammar-error {
  text-decoration: underline wavy 2px royalblue;
}` } },
    { exercise: { task: { en: 'The results of a search that JavaScript marked as `found`: `::highlight(found)` with the background `gold`.', hi: 'Search ke nateeje jo JavaScript ne `found` naam se mark kiye: `::highlight(found)`, background `gold`.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 260px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why.</p>
<ul><li>Myna</li><li>Kite</li></ul>
<input placeholder="Your name">
<input type="file">`, starter: '', test: 'return sheet("::highlight(found) {\\n  background: gold;\\n}");', solution: `::highlight(found) {
  background: gold;
}` } },
  ],
};
