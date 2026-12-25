export default {
  id: 'quotes-and-caps',
  title: { en: 'Quotation marks and big first letters', hi: 'Quote ke nishaan aur bada pehla akshar' },
  blocks: [
    { en: '`<q>` gets its quotation marks from CSS: `quotes` chooses them. And `::first-letter` is the first letter of a text; with `initial-letter` it grows over several lines, like in old books.', hi: '`<q>` ko quote ke nishaan CSS se milte hain: `quotes` unhe chunta hai. Aur `::first-letter` text ka pehla akshar; `initial-letter` se wo kai lines jitna bada, purani kitaabon jaisa.' },
    { title: { en: 'A chapter opening', hi: 'Chapter ki shuruaat' }, code: `.story::first-letter {
  initial-letter: 3;
  color: crimson;
  margin-right: 8px;
}
q { quotes: "«" "»" "‹" "›"; }`, html: `<style data-cs>
@layer base {
  .story { max-width: 300px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why. Then came a girl with a screwdriver, and the lift learned to say please.</p>
<p>She said: <q>Ask <q>why</q> first.</q></p>` },
    { how: { en: `1. The first letter is three lines high and sinks three lines deep.
2. \`quotes\` has four signs: opening, closing, and the pair for a quote inside of a quote.`, hi: `1. Pehla akshar teen line ooncha aur teen line gehra.
2. \`quotes\` mein chaar nishaan: khulne wala, band wala, aur quote ke andar ke quote ki jodi.` } },
    { exercise: { task: { en: 'The first letter of `.story` is 2 lines high.', hi: '`.story` ka pehla akshar 2 line ooncha.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 300px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why. Then came a girl with a screwdriver, and the lift learned to say please.</p>
<p>She said: <q>Ask <q>why</q> first.</q></p>`, starter: '', test: 'return sheet(".story::first-letter {\\n  initial-letter: 2;\\n}");', solution: `.story::first-letter {
  initial-letter: 2;
}` } },
    { exercise: { task: { en: 'The first letter is 4 lines high but sinks only 1 line: it looks out at the top.', hi: 'Pehla akshar 4 line ooncha par sirf 1 line gehra: upar se jhaankta hai.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 300px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why. Then came a girl with a screwdriver, and the lift learned to say please.</p>
<p>She said: <q>Ask <q>why</q> first.</q></p>`, starter: '', test: 'return sheet(".story::first-letter {\\n  initial-letter: 4 1;\\n}");', solution: `.story::first-letter {
  initial-letter: 4 1;
}` } },
    { exercise: { task: { en: 'The quotes should be the German ones: `„` and `“`, inside `‚` and `‘`.', hi: 'Quote German wale: `„` aur `“`, andar `‚` aur `‘`.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 300px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why. Then came a girl with a screwdriver, and the lift learned to say please.</p>
<p>She said: <q>Ask <q>why</q> first.</q></p>`, starter: '', test: 'return sheet("q {\\n  quotes: \\"„\\" \\"“\\" \\"‚\\" \\"‘\\";\\n}");', solution: `q {
  quotes: "„" "“" "‚" "‘";
}` } },
    { exercise: { task: { en: 'No quotation marks at all.', hi: 'Quote ke nishaan bilkul nahi.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 300px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why. Then came a girl with a screwdriver, and the lift learned to say please.</p>
<p>She said: <q>Ask <q>why</q> first.</q></p>`, starter: '', test: 'return sheet("q {\\n  quotes: none;\\n}");', solution: `q {
  quotes: none;
}` } },
    { exercise: { task: { en: 'The marks may hang outside of the text, so that the letters stand exactly below each other: `hanging-punctuation: first last` for all `p` (Safari shows it).', hi: 'Nishaan text ke bahar latak saken, taaki akshar bilkul ek ke neeche ek hon: saare `p` par `hanging-punctuation: first last` (Safari dikhata hai).' }, html: `<style data-cs>
@layer base {
  .story { max-width: 300px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window, and nobody asked why. Then came a girl with a screwdriver, and the lift learned to say please.</p>
<p>She said: <q>Ask <q>why</q> first.</q></p>`, starter: '', test: 'return sheet("p {\\n  hanging-punctuation: first last;\\n}");', solution: `p {
  hanging-punctuation: first last;
}` } },
  ],
};
