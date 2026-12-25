export default {
  id: 'fast-css',
  title: { en: 'CSS that loads fast', hi: 'CSS jo jaldi load ho' },
  blocks: [
    { en: `A page stays white until its CSS has arrived. So:

- Few files, minified and compressed (brotli or gzip).
- What the first screen needs may stand in a \`<style>\` in the head: **critical CSS**.
- CSS for paper or for wide screens gets a \`media\` in its \`<link>\`: then it does not hold up the phone.
- No \`@import\` in files for visitors: each one is a new trip to the server.
- Fonts: \`woff2\`, only the letters you need, \`font-display: swap\`.`, hi: `CSS aane tak page safed rehta hai. Isliye:

- Kam files, minify aur compress (brotli ya gzip).
- Pehli screen ki CSS head ke \`<style>\` mein ho sakti hai: **critical CSS**.
- Print ya chaudi screen ki CSS ko \`<link>\` mein \`media\`: phir phone ko nahi rokti.
- Visitors ki files mein \`@import\` nahi: har ek server tak naya safar.
- Fonts: \`woff2\`, sirf zaroori akshar, \`font-display: swap\`.` },
    { exercise: { task: { en: 'Three files in the `<head>`: `css/base.css` for everybody, `css/wide.css` only from `60rem` (`media="(min-width: 60rem)"`), `css/paper.css` only for printing.', hi: '`<head>` mein teen files: `css/base.css` sabke liye, `css/wide.css` sirf `60rem` se (`media="(min-width: 60rem)"`), `css/paper.css` sirf print ke liye.' }, lang: 'html', starter: '', test: 'return same("\\u003clink rel=\\"stylesheet\\" href=\\"css/base.css\\">\\n\\u003clink rel=\\"stylesheet\\" href=\\"css/wide.css\\" media=\\"(min-width: 60rem)\\">\\n\\u003clink rel=\\"stylesheet\\" href=\\"css/paper.css\\" media=\\"print\\">");', solution: `<link rel="stylesheet" href="css/base.css">
<link rel="stylesheet" href="css/wide.css" media="(min-width: 60rem)">
<link rel="stylesheet" href="css/paper.css" media="print">` } },
    { exercise: { task: { en: 'The main font should start early: `<link rel="preload">` for `fonts/lora.woff2`, `as="font"`, `type="font/woff2"`, `crossorigin`; after it the stylesheet `css/site.css`.', hi: 'Mukhya font jaldi shuru: `<link rel="preload">`, `fonts/lora.woff2`, `as="font"`, `type="font/woff2"`, `crossorigin`; baad mein stylesheet `css/site.css`.' }, lang: 'html', starter: '', test: 'return same("\\u003clink rel=\\"preload\\" href=\\"fonts/lora.woff2\\" as=\\"font\\" type=\\"font/woff2\\" crossorigin>\\n\\u003clink rel=\\"stylesheet\\" href=\\"css/site.css\\">");', solution: `<link rel="preload" href="fonts/lora.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css">` } },
    { exercise: { task: { en: '**Minified CSS is still CSS.** Someone sent `h1{color:#0a6b7d;margin:0}p{margin:0}`. Write it so that people can read it.', hi: '**Minified CSS bhi CSS hai.** Kisi ne `h1{color:#0a6b7d;margin:0}p{margin:0}` bheja. Insaan ke padhne layak likho.' }, html: '<h1>Tide School</h1><p>Learn to swim against nothing at all.</p>', starter: 'h1{color:#0a6b7d;margin:0}p{margin:0;}', test: 'return sheet("h1 {\\n  color: #0a6b7d;\\n  margin: 0;\\n}\\np {\\n  margin: 0;\\n}") && ck(["loose",["src:/h1\\\\s*\\\\{\\\\s*\\\\n\\\\s+color[^\\\\n]+\\\\n\\\\s*margin[^\\\\n]+\\\\n\\\\}/","One line for each declaration","Har declaration ki apni line"]]);', solution: `h1 {
  color: #0a6b7d;
  margin: 0;
}
p {
  margin: 0;
}` } },
    { quiz: [{ q: { en: 'Which line holds up the first picture of a phone the longest?', hi: 'Phone par pehli tasveer ko sabse zyada kaun rokta hai?' }, options: ['`<link rel="stylesheet" href="paper.css" media="print">`', { en: '`@import url("theme.css");` inside of `base.css`', hi: '`base.css` ke andar `@import url("theme.css");`' }, '`<style>h1 { color: teal; }</style>`'], answer: 1, why: { en: 'The phone must read `base.css` first before it even learns about `theme.css`: two trips one after the other.', hi: 'Phone pehle `base.css` padhta hai, tab `theme.css` ka pata chalta hai: do safar ek ke baad ek.' } }] },
  ],
};
