export default {
  id: 'fluid-without-queries',
  title: { en: 'Flexible without a single question', hi: 'Bina ek bhi sawaal ke lacheela' },
  blocks: [
    { en: `The best responsive page has few media queries. Boxes that think for themselves need only four tools:

1. \`max-width\` instead of \`width\`
2. \`min()\` and \`clamp()\` for sizes, letters and air
3. \`repeat(auto-fit, minmax(min(100%, 220px), 1fr))\` for cards
4. \`flex-wrap: wrap\` for rows`, hi: `Sabse achhe responsive page mein kam media query hoti hain. Khud sochne wale box ko sirf chaar tool chahiye:

1. \`width\` ki jagah \`max-width\`
2. size, akshar, hawa ke liye \`min()\` aur \`clamp()\`
3. cards ke liye \`repeat(auto-fit, minmax(min(100%, 220px), 1fr))\`
4. row ke liye \`flex-wrap: wrap\`` },
    { exercise: { task: { en: '`.hero`: the air is `clamp(20px, 6vw, 80px)`, the title `clamp(30px, 8vw, 80px)`.', hi: '`.hero`: hawa `clamp(20px, 6vw, 80px)`, title `clamp(30px, 8vw, 80px)`.' }, html: `<style data-cs>
@layer base {
  .hero { background: #e3f2f7; } .cards article { background: #ffe08a; padding: 20px; } .bar { background: #1b2a49; color: white; } .bar a { color: white; }
}
</style>
<section class="hero"><h1>Slow boats to Kochi</h1><p>Four mornings on the river.</p></section>
<div class="cards"><article>One</article><article>Two</article><article>Three</article><article>Four</article></div>
<nav class="bar"><b>Tide</b><a href="#a">Boats</a><a href="#b">Dates</a><a href="#c">Prices</a><a href="#d">Way</a></nav>`, starter: '', test: 'return sheet(".hero {\\n  padding: clamp(20px, 6vw, 80px);\\n}\\n.hero h1 {\\n  font-size: clamp(30px, 8vw, 80px);\\n}") && ck(["loose",["src:/clamp\\\\([\\\\s\\\\S]*clamp\\\\(/","Use clamp() twice","clamp() do baar use karo"]]);', solution: `.hero {
  padding: clamp(20px, 6vw, 80px);
}
.hero h1 {
  font-size: clamp(30px, 8vw, 80px);
}` } },
    { exercise: { task: { en: 'The cards: as many of at least `150px` as fit (`auto-fit`, `min(100%, 150px)`), `10px` gap.', hi: 'Cards: kam se kam `150px` ke jitne aayen (`auto-fit`, `min(100%, 150px)`), `10px` gap.' }, html: `<style data-cs>
@layer base {
  .hero { background: #e3f2f7; } .cards article { background: #ffe08a; padding: 20px; } .bar { background: #1b2a49; color: white; } .bar a { color: white; }
}
</style>
<section class="hero"><h1>Slow boats to Kochi</h1><p>Four mornings on the river.</p></section>
<div class="cards"><article>One</article><article>Two</article><article>Three</article><article>Four</article></div>
<nav class="bar"><b>Tide</b><a href="#a">Boats</a><a href="#b">Dates</a><a href="#c">Prices</a><a href="#d">Way</a></nav>`, starter: '', test: 'return sheet(".cards {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr));\\n  gap: 10px;\\n}");', solution: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr));
  gap: 10px;
}` } },
    { exercise: { task: { en: 'The bar breaks into lines when it is too narrow: flex, wrap, gap `8px 18px`, padding `14px`.', hi: 'Bar patli hone par lines mein toote: flex, wrap, gap `8px 18px`, padding `14px`.' }, html: `<style data-cs>
@layer base {
  .hero { background: #e3f2f7; } .cards article { background: #ffe08a; padding: 20px; } .bar { background: #1b2a49; color: white; } .bar a { color: white; }
}
</style>
<section class="hero"><h1>Slow boats to Kochi</h1><p>Four mornings on the river.</p></section>
<div class="cards"><article>One</article><article>Two</article><article>Three</article><article>Four</article></div>
<nav class="bar"><b>Tide</b><a href="#a">Boats</a><a href="#b">Dates</a><a href="#c">Prices</a><a href="#d">Way</a></nav>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 8px 18px;\\n  padding: 14px;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  padding: 14px;
}` } },
    { exercise: { task: { en: 'The page (`body`) has at most `1100px` and stands in the middle; at the sides at least `16px` stay free: `width: min(100% - 32px, 1100px)`.', hi: 'Page (`body`) zyada se zyada `1100px`, beech mein; side mein kam se kam `16px` khaali: `width: min(100% - 32px, 1100px)`.' }, html: `<style data-cs>
@layer base {
  .hero { background: #e3f2f7; } .cards article { background: #ffe08a; padding: 20px; } .bar { background: #1b2a49; color: white; } .bar a { color: white; }
}
</style>
<section class="hero"><h1>Slow boats to Kochi</h1><p>Four mornings on the river.</p></section>
<div class="cards"><article>One</article><article>Two</article><article>Three</article><article>Four</article></div>
<nav class="bar"><b>Tide</b><a href="#a">Boats</a><a href="#b">Dates</a><a href="#c">Prices</a><a href="#d">Way</a></nav>`, starter: '', test: 'return sheet("body {\\n  width: min(100% - 32px, 1100px);\\n  margin-inline: auto;\\n}");', solution: `body {
  width: min(100% - 32px, 1100px);
  margin-inline: auto;
}` } },
  ],
};
