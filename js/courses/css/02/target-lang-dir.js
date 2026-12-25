export default {
  id: 'target-lang-dir',
  title: { en: 'Jump targets, languages, directions', hi: 'Jump ke target, bhasha, disha' },
  blocks: [
    { en: 'More states that a page knows: which part was jumped to (`:target`), which language a text has (`:lang`), in which direction it is read (`:dir`).', hi: 'Aur baatein jo page jaanta hai: kis hisse par jump hua (`:target`), text ki bhasha (`:lang`), padhne ki disha (`:dir`).' },
    { exercise: { task: { en: 'The section that somebody jumped to with a link (`section:target`) gets the background `lightyellow`.', hi: 'Jis section par link se jump hua (`section:target`) uska background `lightyellow`.' }, html: `<nav><a href="#tea">Tea</a> <a href="#rain">Rain</a></nav>
<section id="tea"><h3>Tea</h3><p lang="fr">Le thé est prêt.</p></section>
<section id="rain"><h3>Rain</h3><p lang="hi">बारिश आ गई।</p><p lang="ar" dir="rtl">المطر</p></section>`, starter: '', test: 'return sheet("section:target {\\n  background: lightyellow;\\n}");', solution: `section:target {
  background: lightyellow;
}` } },
    { exercise: { task: { en: 'French texts are slanted: `font-style: italic` for everything in French (`:lang(fr)`).', hi: 'French text tirchha: French ki har cheez (`:lang(fr)`) ko `font-style: italic`.' }, html: `<nav><a href="#tea">Tea</a> <a href="#rain">Rain</a></nav>
<section id="tea"><h3>Tea</h3><p lang="fr">Le thé est prêt.</p></section>
<section id="rain"><h3>Rain</h3><p lang="hi">बारिश आ गई।</p><p lang="ar" dir="rtl">المطر</p></section>`, starter: '', test: 'return sheet(":lang(fr) {\\n  font-style: italic;\\n}") && ck(["loose",["src:/:lang\\\\(/","This time use :lang( )","Is baar :lang( ) use karo"]]);', solution: `:lang(fr) {
  font-style: italic;
}` } },
    { exercise: { task: { en: 'Paragraphs in Hindi and Arabic are `22px` big: one `:lang` can take both, `:lang(hi, ar)`.', hi: 'Hindi aur Arabic paragraph `22px` bade: ek `:lang` dono le sakta hai, `:lang(hi, ar)`.' }, html: `<nav><a href="#tea">Tea</a> <a href="#rain">Rain</a></nav>
<section id="tea"><h3>Tea</h3><p lang="fr">Le thé est prêt.</p></section>
<section id="rain"><h3>Rain</h3><p lang="hi">बारिश आ गई।</p><p lang="ar" dir="rtl">المطر</p></section>`, starter: '', test: 'return sheet("p:lang(hi, ar) {\\n  font-size: 22px;\\n}") && ck(["loose",["src:/:lang\\\\(/","This time use :lang( )","Is baar :lang( ) use karo"]]);', solution: `p:lang(hi, ar) {
  font-size: 22px;
}` } },
    { exercise: { task: { en: 'Paragraphs that are read from right to left (`:dir(rtl)`) get a `4px solid teal` line on their right side (`border-right`).', hi: 'Right se left padhe jaane wale paragraph (`:dir(rtl)`) ke right mein `4px solid teal` line (`border-right`).' }, html: `<nav><a href="#tea">Tea</a> <a href="#rain">Rain</a></nav>
<section id="tea"><h3>Tea</h3><p lang="fr">Le thé est prêt.</p></section>
<section id="rain"><h3>Rain</h3><p lang="hi">बारिश आ गई।</p><p lang="ar" dir="rtl">المطر</p></section>`, starter: '', test: 'return sheet("p:dir(rtl) {\\n  border-right: 4px solid teal;\\n}") && ck(["loose",["src:/:dir\\\\(/","This time use :dir( )","Is baar :dir( ) use karo"]]);', solution: `p:dir(rtl) {
  border-right: 4px solid teal;
}` } },
    { exercise: { task: { en: 'In a long page the menu can show where the reader is: give the link whose part is in view (`a:target-current`) `font-weight: bold`.', hi: 'Lambe page mein menu dikha sakta hai ki reader kahan hai: jis link ka hissa saamne hai (`a:target-current`) use `font-weight: bold`.' }, html: `<nav><a href="#tea">Tea</a> <a href="#rain">Rain</a></nav>
<section id="tea"><h3>Tea</h3><p lang="fr">Le thé est prêt.</p></section>
<section id="rain"><h3>Rain</h3><p lang="hi">बारिश आ गई।</p><p lang="ar" dir="rtl">المطر</p></section>`, starter: '', test: 'return sheet("a:target-current {\\n  font-weight: bold;\\n}");', solution: `a:target-current {
  font-weight: bold;
}` } },
    { quiz: [{ q: { en: 'What does `#tea:target` mean?', hi: '`#tea:target` ka matlab?' }, options: [{ en: 'The element `#tea` while the mouse is over it', hi: '`#tea` jab mouse upar ho' }, { en: 'The element `#tea` after a click on a link to `#tea`', hi: '`#tea` jab `#tea` wale link par click ho chuka ho' }, { en: 'A link to `#tea`', hi: '`#tea` ka link' }], answer: 1, why: { en: '`:target` is the element whose id stands at the end of the address.', hi: '`:target` wo element jiski id address ke ant mein hai.' } }] },
  ],
};
