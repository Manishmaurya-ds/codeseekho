export default {
  id: 'languages',
  title: { en: 'Languages and writing directions', hi: 'Bhashayein aur likhne ki disha' },
  blocks: [
    { en: `\`lang\` tells browsers, search engines and screen readers which language a text is in. Put it on \`<html>\` for the whole page, and on any element whose language is different.

| Code | Language | Code | Language |
|---|---|---|---|
| \`en\` | English | \`bn\` | Bengali |
| \`hi\` | Hindi | \`mr\` | Marathi |
| \`ta\` | Tamil | \`ur\` | Urdu |
| \`te\` | Telugu | \`gu\` | Gujarati |
| \`pa\` | Punjabi | \`kn\` | Kannada |

A country can follow: \`en-IN\` is English as used in India, \`en-US\` American English. For Hindi in Latin letters use \`hi-Latn\`.`, hi: `\`lang\` browser, search engine aur screen reader ko batata hai ki text kis bhasha mein hai. Poore page ke liye \`<html>\` par lagao, aur jis element ki bhasha alag ho us par bhi.

| Code | Bhasha | Code | Bhasha |
|---|---|---|---|
| \`en\` | English | \`bn\` | Bengali |
| \`hi\` | Hindi | \`mr\` | Marathi |
| \`ta\` | Tamil | \`ur\` | Urdu |
| \`te\` | Telugu | \`gu\` | Gujarati |
| \`pa\` | Punjabi | \`kn\` | Kannada |

Uske baad desh aa sakta hai: \`en-IN\` India wali English, \`en-US\` American English. Latin aksharon mein Hindi ke liye \`hi-Latn\`.` },
    { title: { en: 'Many languages on one page', hi: 'Ek page par kai bhashayein' }, code: `<p lang="hi">नमस्ते</p>
<p lang="ta">வணக்கம்</p>
<p lang="bn">নমস্কার</p>
<p lang="ur" dir="rtl">السلام علیکم</p>
<p>The French word <span lang="fr">bonjour</span> means good day.</p>` },
    { how: { en: `1. Each greeting has its own code, so a screen reader uses the right voice.
2. Urdu and Arabic are written from right to left: \`dir="rtl"\`.
3. For one word inside a sentence, use a \`span\`.`, hi: `1. Har greeting ka apna code hai, isliye screen reader sahi awaaz use karta hai.
2. Urdu aur Arabic right se left likhi jaati hai: \`dir="rtl"\`.
3. Vaakya ke andar ek shabd ke liye \`span\` use karo.` } },
    { en: 'Two rare helpers: `<bdi>` keeps a name of unknown direction from mixing up the line. `<bdo dir="rtl">` turns the direction of its text around. And `<ruby>` writes the pronunciation above a word.', hi: 'Do kam aane wale helper: `<bdi>` anjaan disha wale naam ko line bigaadne se rokta hai. `<bdo dir="rtl">` apne text ki disha palat deta hai. Aur `<ruby>` shabd ke upar uchcharan likhta hai.' },
    { title: { en: 'Turned around, and pronunciation', hi: 'Palta hua text, aur uchcharan' }, code: `<p><bdo dir="rtl">Hello</bdo></p>
<p>User <bdi>إيان</bdi>: 3 posts</p>
<p><ruby>漢<rp>(</rp><rt>kan</rt><rp>)</rp></ruby></p>
<p translate="no">CodeKite</p>` },
    { how: { en: `1. \`bdo\` shows \`olleH\`.
2. \`bdi\` keeps \`: 3 posts\` in the right place.
3. \`rt\` stands small above the sign. \`rp\` holds brackets for old browsers.
4. \`translate="no"\` tells translation tools to leave a brand name alone.`, hi: `1. \`bdo\` \`olleH\` dikhata hai.
2. \`bdi\` \`: 3 posts\` ko sahi jagah rakhta hai.
3. \`rt\` nishaan ke upar chhota dikhta hai. \`rp\` purane browsers ke liye brackets rakhta hai.
4. \`translate="no"\` translate tools ko brand naam na badalne ko kehta hai.` } },
    { quiz: [{ q: { en: '? Which code is Hindi?', hi: 'Hindi ka code kaunsa hai?' }, options: ['`in`', '`hd`', '`hi`', '`hindi`'], answer: 2, why: { en: '`in` is a country code (India), not a language.', hi: '`in` desh (India) ka code hai, bhasha ka nahi.' } }, { q: { en: '? What does `dir="rtl"` do?', hi: '`dir="rtl"` kya karta hai?' }, options: [{ en: 'Translates the text', hi: 'Text translate karta hai' }, { en: 'Writes from right to left', hi: 'Right se left likhta hai' }, { en: 'Makes the text bigger', hi: 'Text bada karta hai' }, { en: 'Turns the page upside down', hi: 'Page ulta karta hai' }], answer: 1, why: { en: 'rtl = right to left.', hi: 'rtl = right to left.' } }, { q: { en: '? One Tamil word stands in an English paragraph. Where does `lang="ta"` go?', hi: 'English paragraph mein ek Tamil shabd hai. `lang="ta"` kahan jaayega?' }, options: [{ en: 'On `<html>`', hi: '`<html>` par' }, { en: 'On the paragraph', hi: 'Paragraph par' }, { en: 'On a `<span>` around the word', hi: 'Shabd ke `<span>` par' }, { en: 'Nowhere', hi: 'Kahin nahi' }], answer: 2, why: { en: 'Mark exactly the part that is in another language.', hi: 'Bilkul wahi hissa mark karo jo doosri bhasha mein hai.' } }] },
    { exercise: { task: { en: 'Write the paragraph `வணக்கம்` with the right language code for Tamil.', hi: 'Paragraph `வணக்கம்` Tamil ke sahi code ke saath likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp lang=\\"ta\\">வணக்கம்\\u003c/p>");', solution: '<p lang="ta">வணக்கம்</p>' } },
    { exercise: { task: { en: 'Write the paragraph `The Spanish word gracias means thank you.` and mark `gracias` as Spanish (`es`).', hi: 'Paragraph `The Spanish word gracias means thank you.` likho aur `gracias` ko Spanish (`es`) batao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The Spanish word \\u003cspan lang=\\"es\\">gracias\\u003c/span> means thank you.\\u003c/p>");', solution: '<p>The Spanish word <span lang="es">gracias</span> means thank you.</p>' } },
    { exercise: { task: { en: 'Write the Urdu paragraph `شکریہ` with its language code and the right direction.', hi: 'Urdu paragraph `شکریہ` bhasha code aur sahi disha ke saath likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp lang=\\"ur\\" dir=\\"rtl\\">شکریہ\\u003c/p>");', solution: '<p lang="ur" dir="rtl">شکریہ</p>' } },
    { exercise: { task: { en: 'Show the word `mirror` turned around with `bdo`, inside a paragraph.', hi: '`bdo` se `mirror` shabd ulta dikhao, paragraph ke andar.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cbdo dir=\\"rtl\\">mirror\\u003c/bdo>\\u003c/p>");', solution: '<p><bdo dir="rtl">mirror</bdo></p>' } },
    { exercise: { task: { en: 'This page is written in Indian English. Set the language of the page to `en-IN`.', hi: 'Ye page Indian English mein hai. Page ki bhasha `en-IN` karo.' }, starter: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Lakhs and crores</title>
</head>
<body>
  <p>The city has 80 lakh people.</p>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en-IN\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Lakhs and crores\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cp>The city has 80 lakh people.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <title>Lakhs and crores</title>
</head>
<body>
  <p>The city has 80 lakh people.</p>
</body>
</html>` } },
    { exercise: { task: { en: 'Write three paragraphs with greetings and their codes: `नमस्ते` (Hindi), `Hola` (Spanish, `es`), `Hello` (English).', hi: 'Greetings ke teen paragraph codes ke saath likho: `नमस्ते` (Hindi), `Hola` (Spanish, `es`), `Hello` (English).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp lang=\\"hi\\">नमस्ते\\u003c/p>\\n\\u003cp lang=\\"es\\">Hola\\u003c/p>\\n\\u003cp lang=\\"en\\">Hello\\u003c/p>");', solution: `<p lang="hi">नमस्ते</p>
<p lang="es">Hola</p>
<p lang="en">Hello</p>` } },
    { exercise: { task: { en: 'The brand `Blue Leaf` must not be translated. Write the paragraph `Blue Leaf` with the right attribute.', hi: 'Brand `Blue Leaf` translate nahi hona chahiye. Sahi attribute ke saath paragraph `Blue Leaf` likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp translate=\\"no\\">Blue Leaf\\u003c/p>");', solution: '<p translate="no">Blue Leaf</p>' } },
    { exercise: { task: { en: 'Write `東京` with the pronunciation `Tokyo` above it. Use `ruby` and `rt` inside a paragraph (no `rp`).', hi: '`東京` likho, uske upar uchcharan `Tokyo`. Paragraph ke andar `ruby` aur `rt` use karo (`rp` nahi).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cruby>東京\\u003crt>Tokyo\\u003c/rt>\\u003c/ruby>\\u003c/p>");', solution: '<p><ruby>東京<rt>Tokyo</rt></ruby></p>' } },
    { exercise: { task: { en: 'Protect the user name in this line with `bdi`: `Score of سارا: 12`.', hi: 'Is line mein user ke naam ko `bdi` se bachao: `Score of سارا: 12`.' }, starter: '<p>Score of سارا: 12</p>', test: 'return same("\\u003cp>Score of \\u003cbdi>سارا\\u003c/bdi>: 12\\u003c/p>");', solution: '<p>Score of <bdi>سارا</bdi>: 12</p>' } },
    { exercise: { task: { en: 'The codes are mixed up. Repair them: the first text is Bengali, the second Punjabi, the third Hindi.', hi: 'Codes mil gaye hain. Theek karo: pehla text Bengali, doosra Punjabi, teesra Hindi.' }, starter: `<p lang="hi">ধন্যবাদ</p>
<p lang="bn">ਧੰਨਵਾਦ</p>
<p lang="pa">धन्यवाद</p>`, test: 'return same("\\u003cp lang=\\"bn\\">ধন্যবাদ\\u003c/p>\\n\\u003cp lang=\\"pa\\">ਧੰਨਵਾਦ\\u003c/p>\\n\\u003cp lang=\\"hi\\">धन्यवाद\\u003c/p>");', solution: `<p lang="bn">ধন্যবাদ</p>
<p lang="pa">ਧੰਨਵਾਦ</p>
<p lang="hi">धन्यवाद</p>` } },
  ],
};
