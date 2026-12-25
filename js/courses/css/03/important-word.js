export default {
  id: 'important-word',
  title: { en: 'The word !important, and who writes CSS at all', hi: '!important, aur CSS likhta kaun hai' },
  blocks: [
    { en: `Three people write CSS for a page: the **browser** (its basic styles), the **visitor** (own settings, for example larger letters) and the **author**: you. Normally the author wins over the visitor, and the visitor over the browser.

\`!important\` turns this around: such a line beats all normal lines, and a visitor who writes \`!important\` beats even you. That is why it exists: for people who **need** large letters.`, hi: `Page ke liye teen log CSS likhte hain: **browser** (base styles), **visitor** (apni setting, jaise bade akshar), aur **author**: tum. Normally author visitor se jeet-ta hai, visitor browser se.

\`!important\` ise palat deta hai: aisi line saari normal lines ko haraati hai, aur jo visitor \`!important\` likhe wo tumse bhi jeet jaata hai. Isi liye ye bana: unke liye jinhe bade akshar **chahiye**.` },
    { title: { en: 'The light rule wins, because of one word', hi: 'Halka rule jeet-ta hai, ek shabd ki wajah se' }, code: `p { color: teal !important; }
#a.note { color: red; }`, html: `<p id="a" class="note">Do I have a colour?</p>
<div class="hidden">I am hidden.</div>
<button style="background: orange">Orange</button>` },
    { how: { en: 'Without `!important` the heavy selector would win. If you find such a word in a file, somebody has lost a fight there. Look for the reason and take a better selector or a layer.', hi: '`!important` ke bina bhaari selector jeet-ta. File mein ye shabd dikhe to samjho koi ladai haar gaya. Wajah dhoondho, behtar selector ya layer lo.' } },
    { exercise: { task: { en: 'The style in the HTML (`style="background: orange"`) beats every selector. Only one word is stronger: make the button `teal`.', hi: 'HTML ka style (`style="background: orange"`) har selector ko haraata hai. Sirf ek shabd usse takatwar: button `teal` karo.' }, html: `<p id="a" class="note">Do I have a colour?</p>
<div class="hidden">I am hidden.</div>
<button style="background: orange">Orange</button>`, starter: '', test: 'return sheet("button {\\n  background: teal !important;\\n}");', solution: `button {
  background: teal !important;
}` } },
    { exercise: { task: { en: 'A class that always hides: `.hidden` with `display: none`, stronger than everything else. This is one of the few good places for `!important`.', hi: 'Hamesha chhupane wali class: `.hidden` par `display: none`, sabse takatwar. `!important` ki gini-chuni achhi jagah.' }, html: `<p id="a" class="note">Do I have a colour?</p>
<div class="hidden">I am hidden.</div>
<button style="background: orange">Orange</button>`, starter: '', test: `return ck(["loose",["js:getComputedStyle($('.hidden')).display === 'none'",".hidden is still visible",".hidden abhi dikh raha hai"],["src:/display:\\\\s*none\\\\s*!important/","Use !important here","Yahan !important use karo"]]);`, solution: `.hidden {
  display: none !important;
}` } },
    { exercise: { task: { en: 'Clean up: make the paragraph `navy` **without** `!important`, by a heavier selector in the second rule. Take the word out of the first one.', hi: 'Safai: paragraph ko `!important` ke **bina** `navy` karo, doosre rule mein bhaari selector se. Pehle se shabd hatao.' }, html: `<p id="a" class="note">Do I have a colour?</p>
<div class="hidden">I am hidden.</div>
<button style="background: orange">Orange</button>`, starter: `p { color: gray !important; }
p { color: navy !important; }`, test: 'return sheet("p { color: gray; }\\np.note { color: navy; }") && ck(["loose",["!src:/important/","There is still an !important","Abhi bhi !important hai"]]);', solution: `p { color: gray; }
p.note { color: navy; }` } },
    { quiz: [{ q: { en: 'Two lines, both with `!important`, equal weight. Who wins?', hi: 'Do lines, dono `!important`, barabar wazan. Kaun jeetega?' }, options: [{ en: 'The first one', hi: 'Pehli' }, { en: 'The later one', hi: 'Baad wali' }, { en: 'Neither', hi: 'Koi nahi' }], answer: 1, why: { en: 'Among important lines the normal rules hold again: weight, then order.', hi: 'Important lines ke beech phir wahi niyam: wazan, phir order.' } }] },
  ],
};
