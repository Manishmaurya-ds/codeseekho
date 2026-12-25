export default {
  id: 'breaking-words',
  title: { en: 'Where long words may break', hi: 'Lambe shabd kahan toot sakte hain' },
  blocks: [
    { en: 'A web address or a very long word can be wider than the box. Then it sticks out and the whole page gets a scrollbar at the bottom. Three properties help, from soft to hard: `hyphens`, `overflow-wrap`, `word-break`.', hi: 'Web address ya bahut lamba shabd box se chauda ho sakta hai. Tab wo bahar nikalta hai aur poore page par neeche scrollbar aata hai. Teen property madad karti hain, naram se sakht: `hyphens`, `overflow-wrap`, `word-break`.' },
    { title: { en: 'An address that breaks, words with hyphens', hi: 'Address jo toot-ta hai, hyphen wale shabd' }, code: `.address { overflow-wrap: anywhere; }
.word { hyphens: auto; }`, html: `<style data-cs>
@layer base {
  .address, .word { width: 150px; padding: 10px; background: #eef4ff; }
}
</style>
<div lang="en">
  <p class="address">https://example.org/a/very/long/address/that/never/ends/and/never/breaks</p>
  <p class="word">Extraordinarily uncharacteristically misunderstandings</p>
</div>` },
    { how: { en: `1. \`overflow-wrap: anywhere\` breaks a word only if it does not fit at all.
2. \`hyphens: auto\` breaks between syllables and draws a \`-\`. It needs to know the language: \`lang="en"\` in the HTML.`, hi: `1. \`overflow-wrap: anywhere\` shabd tabhi todta hai jab wo bilkul fit na ho.
2. \`hyphens: auto\` syllable ke beech todta hai aur \`-\` banata hai. Use bhasha pata honi chahiye: HTML mein \`lang="en"\`.` } },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { overflow-wrap: break-word; }
.two { overflow-wrap: anywhere; }
.three { word-break: break-all; }
.four { word-break: keep-all; }
.five { hyphens: auto; }
.six { hyphens: none; }
.seven { hyphens: auto; hyphenate-character: "="; }
.eight { hyphens: auto; hyphenate-limit-chars: 8 4 3; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<main class="show">
<section>
  <code>overflow-wrap: break-word</code>
  <p class="recipe one">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>overflow-wrap: anywhere</code>
  <p class="recipe two">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>word-break: break-all</code>
  <p class="recipe three">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>word-break: keep-all</code>
  <p class="recipe four">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>hyphens: auto</code>
  <p class="recipe five">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>hyphens: none</code>
  <p class="recipe six">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>hyphens: auto; hyphenate-character: "="</code>
  <p class="recipe seven">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>hyphens: auto; hyphenate-limit-chars: 8 4 3</code>
  <p class="recipe eight">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`overflow-wrap: break-word\` | a word that is too long breaks somewhere, all others stay whole |
| \`overflow-wrap: anywhere\` | too long words break anywhere, and the box may also become narrower than the word |
| \`word-break: break-all\` | every word may break at every letter, also short ones |
| \`word-break: keep-all\` | Chinese, Japanese and Korean words are not broken |
| \`hyphens: auto\` | words break between syllables, with a hyphen |
| \`hyphens: none\` | words never break, not even at a place where the author allows it |
| \`hyphens: auto; hyphenate-character: "="\` | broken words end with an equals sign (\`"="\`) |
| \`hyphens: auto; hyphenate-limit-chars: 8 4 3\` | only words from 8 letters break, 4 letters stay before the hyphen and 3 come after it |
| \`line-break: strict\` | Japanese text follows the strict rules for breaks |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`overflow-wrap: break-word\` | jo shabd bahut lamba ho wo kahin toote, baaki poore rahen |
| \`overflow-wrap: anywhere\` | lambe shabd kahin bhi tooten, box shabd se patla bhi ho sake |
| \`word-break: break-all\` | har shabd har akshar par toot sakta hai, chhote bhi |
| \`word-break: keep-all\` | Chinese, Japanese, Korean shabd nahi toot-te |
| \`hyphens: auto\` | shabd syllable par toote, hyphen ke saath |
| \`hyphens: none\` | shabd kabhi na toote, jahan author ne ijaazat di wahan bhi nahi |
| \`hyphens: auto; hyphenate-character: "="\` | toote shabdon ke ant mein barabar ka nishaan (\`"="\`) |
| \`hyphens: auto; hyphenate-limit-chars: 8 4 3\` | sirf 8 akshar se bade shabd tooten, hyphen se pehle 4 aur baad mein 3 akshar |
| \`line-break: strict\` | Japanese text line todne ke sakht niyam maane |` },
    { tip: { en: `**New.** These browsers know it:

- \`hyphens\`: Chrome 55+, Firefox 43+, Safari 17+
- \`hyphenate-character\`: Chrome 106+, Firefox 98+, Safari 17+
- \`hyphenate-limit-chars\`: Chrome 109+, Firefox 137+, Safari 27.3+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`hyphens\`: Chrome 55+, Firefox 43+, Safari 17+
- \`hyphenate-character\`: Chrome 106+, Firefox 98+, Safari 17+
- \`hyphenate-limit-chars\`: Chrome 109+, Firefox 137+, Safari 27.3+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `word-break: keep-all` do?', hi: '`word-break: keep-all` kya karta hai?' }, options: [{ en: 'Chinese, Japanese and Korean words are not broken', hi: 'Chinese, Japanese, Korean shabd nahi toot-te' }, { en: 'Words never break, not even at a place where the author allows it', hi: 'Shabd kabhi na toote, jahan author ne ijaazat di wahan bhi nahi' }, { en: 'Only words from 8 letters break, 4 letters stay before the hyphen and 3 come after it', hi: 'Sirf 8 akshar se bade shabd tooten, hyphen se pehle 4 aur baad mein 3 akshar' }, { en: 'A word that is too long breaks somewhere, all others stay whole', hi: 'Jo shabd bahut lamba ho wo kahin toote, baaki poore rahen' }], answer: 0, why: { en: '`word-break: keep-all`: Chinese, Japanese and Korean words are not broken.', hi: '`word-break: keep-all`: Chinese, Japanese, Korean shabd nahi toot-te.' } }, { q: { en: 'Which line do you need for this: words break between syllables, with a hyphen?', hi: 'Iske liye kaunsi line: shabd syllable par toote, hyphen ke saath?' }, options: ['hyphens: auto', 'hyphens: auto; hyphenate-character: "="', 'line-break: strict', 'overflow-wrap: anywhere'], answer: 0, why: { en: '`hyphens: auto` is the one. Words break between syllables, with a hyphen.', hi: '`hyphens: auto` sahi hai. Shabd syllable par toote, hyphen ke saath.' } }] },
    { exercise: { task: { en: '**The diary page** (`.diary`): a word that is too long breaks somewhere, all others stay whole. You need `overflow-wrap`.', hi: '**Diary ka page** (`.diary`): jo shabd bahut lamba ho wo kahin toote, baaki poore rahen. Isme `overflow-wrap` lagega.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  overflow-wrap: break-word;\\n}");', solution: `.diary {
  overflow-wrap: break-word;
}` } },
    { exercise: { task: { en: '**The news** (`.news`): too long words break anywhere, and the box may also become narrower than the word. You need `overflow-wrap`.', hi: '**Khabar** (`.news`): lambe shabd kahin bhi tooten, box shabd se patla bhi ho sake. Isme `overflow-wrap` lagega.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: '', test: 'return sheet(".news {\\n  overflow-wrap: anywhere;\\n}");', solution: `.news {
  overflow-wrap: anywhere;
}` } },
    { exercise: { task: { en: '**The story** (`.story`): every word may break at every letter, also short ones. You need `word-break`.', hi: '**Kahani** (`.story`): har shabd har akshar par toot sakta hai, chhote bhi. Isme `word-break` lagega.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: '', test: 'return sheet(".story {\\n  word-break: break-all;\\n}");', solution: `.story {
  word-break: break-all;
}` } },
    { exercise: { task: { en: '**The sign at the pool** (`.sign`): Chinese, Japanese and Korean words are not broken. You need `word-break`.', hi: '**Pool ka board** (`.sign`): Chinese, Japanese, Korean shabd nahi toot-te. Isme `word-break` lagega.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: '', test: 'return sheet(".sign {\\n  word-break: keep-all;\\n}");', solution: `.sign {
  word-break: keep-all;
}` } },
    { exercise: { task: { en: '**The label on the jar** (`.label`): words break between syllables, with a hyphen. You need `hyphens`.', hi: '**Jar ka label** (`.label`): shabd syllable par toote, hyphen ke saath. Isme `hyphens` lagega.' }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>`, starter: '', test: 'return sheet(".label {\\n  hyphens: auto;\\n}");', solution: `.label {
  hyphens: auto;
}` } },
    { exercise: { task: { en: '**The plate on the bench** (`.plaque`): words never break, not even at a place where the author allows it.', hi: '**Bench ki plate** (`.plaque`): shabd kabhi na toote, jahan author ne ijaazat di wahan bhi nahi.' }, html: `<style data-cs>
@layer base {
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
}
</style>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>`, starter: '', test: 'return sheet(".plaque {\\n  hyphens: none;\\n}");', solution: `.plaque {
  hyphens: none;
}`, hint: { en: 'You need `hyphens`.', hi: 'Isme `hyphens` lagega.' } } },
    { exercise: { task: { en: '**The line on the menu** (`.menu-note`): broken words end with an equals sign (`"="`).', hi: '**Menu ki line** (`.menu-note`): toote shabdon ke ant mein barabar ka nishaan (`"="`).' }, html: `<style data-cs>
@layer base {
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<p class="menu-note">Everything here is made today. What is left at nine goes to the dogs of the street.</p>`, starter: '', test: 'return sheet(".menu-note {\\n  hyphens: auto;\\n  hyphenate-character: \\"=\\";\\n}");', solution: `.menu-note {
  hyphens: auto;
  hyphenate-character: "=";
}`, hint: { en: 'You need `hyphens`, `hyphenate-character`.', hi: 'Isme `hyphens`, `hyphenate-character` lagega.' } } },
    { exercise: { task: { en: '**The poem** (`.poem`): only words from 8 letters break, 4 letters stay before the hyphen and 3 come after it.', hi: '**Kavita** (`.poem`): sirf 8 akshar se bade shabd tooten, hyphen se pehle 4 aur baad mein 3 akshar.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: '', test: 'return sheet(".poem {\\n  hyphens: auto;\\n  hyphenate-limit-chars: 8 4 3;\\n}");', solution: `.poem {
  hyphens: auto;
  hyphenate-limit-chars: 8 4 3;
}`, hint: { en: 'You need `hyphens`, `hyphenate-limit-chars`.', hi: 'Isme `hyphens`, `hyphenate-limit-chars` lagega.' } } },
    { exercise: { task: { en: '**The notice at the lift** (`.notice`): Japanese text follows the strict rules for breaks.', hi: '**Lift ka notice** (`.notice`): Japanese text line todne ke sakht niyam maane.' }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>`, starter: '', test: 'return sheet(".notice {\\n  line-break: strict;\\n}");', solution: `.notice {
  line-break: strict;
}`, hint: { en: 'You need `line-break`.', hi: 'Isme `line-break` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The review** (`.review`): a word that is too long breaks somewhere, all others stay whole.', hi: '**Khaali jagah bharo.** **Review** (`.review`): jo shabd bahut lamba ho wo kahin toote, baaki poore rahen.' }, html: `<style data-cs>
@layer base {
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
}
</style>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>`, starter: `.review {
  ___: break-word;
}`, test: 'return sheet(".review {\\n  overflow-wrap: break-word;\\n}");', solution: `.review {
  overflow-wrap: break-word;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The letter** (`.letter`): words never break, not even at a place where the author allows it.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Chitthi** (`.letter`): shabd kabhi na toote, jahan author ne ijaazat di wahan bhi nahi.' }, html: `<style data-cs>
@layer base {
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<p class="letter">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>`, starter: `.letter {
  hyphens: "none";
}`, test: 'return sheet(".letter {\\n  hyphens: none;\\n}");', solution: `.letter {
  hyphens: none;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The recipe (\`.recipe\`): every word may break at every letter, also short ones
- The diary page (\`.diary\`): too long words break anywhere, and the box may also become narrower than the word`, hi: `**Do ek saath.**

- Recipe (\`.recipe\`): har shabd har akshar par toot sakta hai, chhote bhi
- Diary ka page (\`.diary\`): lambe shabd kahin bhi tooten, box shabd se patla bhi ho sake` }, html: `<style data-cs>
@layer base {
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="recipe">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".recipe {\\n  word-break: break-all;\\n}\\n.diary {\\n  overflow-wrap: anywhere;\\n}");', solution: `.recipe {
  word-break: break-all;
}
.diary {
  overflow-wrap: anywhere;
}` } },
    { warn: { en: '`word-break: break-all` cuts healthy words too. For addresses take `overflow-wrap: anywhere`.', hi: '`word-break: break-all` achhe-khaase shabd bhi kaat deta hai. Address ke liye `overflow-wrap: anywhere` lo.' } },
    { quiz: [{ q: { en: 'A user name is so long that the card becomes wider than the phone. What do you write?', hi: 'User ka naam itna lamba ki card phone se chauda ho gaya. Kya likhoge?' }, options: ['`white-space: nowrap`', '`overflow-wrap: anywhere`', '`text-align: justify`'], answer: 1, why: { en: 'Only a word that does not fit is broken. `nowrap` would make it worse.', hi: 'Sirf wo shabd toot-ta hai jo fit nahi hota. `nowrap` se aur kharab hota.' } }] },
  ],
};
