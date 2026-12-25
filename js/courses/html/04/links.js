export default {
  id: 'links',
  title: { en: 'Links', hi: 'Links' },
  blocks: [
    { en: `Links make the web. The element is \`<a>\` (anchor), the address stands in \`href\`:

\`<a href="https://example.com">Example site</a>\`

Three kinds of addresses:

- **Another website**: the full address with \`https://\`
- **A page of your own site**: only the file, \`menu.html\`
- **Something else**: \`mailto:\` opens a mail, \`tel:\` a phone call, \`https://wa.me/919800000000\` a WhatsApp chat`, hi: `Links se hi web banta hai. Element \`<a>\` (anchor) hai, address \`href\` mein:

\`<a href="https://example.com">Example site</a>\`

Teen tarah ke address:

- **Doosri website**: \`https://\` ke saath poora address
- **Apni site ka page**: sirf file, \`menu.html\`
- **Kuch aur**: \`mailto:\` mail kholta hai, \`tel:\` phone call, \`https://wa.me/919800000000\` WhatsApp chat` },
    { title: { en: 'The usual links', hi: 'Aam links' }, code: `<p><a href="https://example.com">Open the example site</a></p>
<p><a href="menu.html">Our menu</a></p>
<p><a href="mailto:hello@example.com?subject=Table%20for%20two">Mail us</a></p>
<p><a href="tel:+919800000000">Call 98000 00000</a></p>
<p><a href="https://example.com" target="_blank" rel="noopener">Open in a new tab</a></p>` },
    { how: { en: `1. A full address leaves your site.
2. A short one stays inside your site.
3. \`mailto:\` can already fill in the subject. \`%20\` stands for a space.
4. \`tel:\` with the country code: on a phone one tap starts the call.
5. \`target="_blank"\` opens a new tab. \`rel="noopener"\` stops the new page from controlling yours.`, hi: `1. Poora address tumhari site se bahar le jaata hai.
2. Chhota address site ke andar rehta hai.
3. \`mailto:\` subject pehle se bhar sakta hai. \`%20\` space ke liye hai.
4. Country code ke saath \`tel:\`: phone par ek tap se call.
5. \`target="_blank"\` naya tab kholta hai. \`rel="noopener"\` naye page ko tumhare page par control nahi deta.` } },
    { en: '**Good link text** says where the link goes. People and screen readers often read only the links. `Read the timetable` is good. `Click here` says nothing.', hi: '**Achha link text** batata hai link kahan jaata hai. Log aur screen reader aksar sirf links padhte hain. `Read the timetable` achha hai. `Click here` kuch nahi batata.' },
    { quiz: [{ q: { en: '? Which link opens another website correctly?', hi: 'Doosri website sahi kaunsa link kholta hai?' }, options: ['`<a href="www.example.com">`', '`<a href="https://www.example.com">`', '`<a link="https://www.example.com">`', '`<a src="https://www.example.com">`'], answer: 1, why: { en: 'Without `https://` the browser looks for a file called `www.example.com` on your own site.', hi: '`https://` ke bina browser tumhari site par `www.example.com` naam ki file dhoondhta hai.' } }, { q: { en: '? What does `target="_blank"` do?', hi: '`target="_blank"` kya karta hai?' }, options: [{ en: 'Opens an empty page', hi: 'Khaali page kholta hai' }, { en: 'Opens the link in a new tab', hi: 'Link naye tab mein kholta hai' }, { en: 'Deletes the link', hi: 'Link hatata hai' }, { en: 'Downloads the page', hi: 'Page download karta hai' }], answer: 1, why: { en: '`_self`, the normal case, uses the same tab.', hi: '`_self`, normal haalat, same tab use karta hai.' } }, { q: { en: '? Which link text is best?', hi: 'Sabse achha link text?' }, options: ['`Click here`', '`Link`', { en: '`Download the exam timetable`', hi: '`Download the exam timetable`' }, { en: '`More`', hi: '`More`' }], answer: 2, why: { en: 'It makes sense even without the text around it.', hi: 'Aas-paas ke text ke bina bhi samajh aata hai.' } }] },
    { exercise: { task: { en: 'Write a link `Weather report` to `https://example.com/weather`.', hi: 'Link `Weather report` likho jo `https://example.com/weather` khole.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"https://example.com/weather\\">Weather report\\u003c/a>");', solution: '<a href="https://example.com/weather">Weather report</a>' } },
    { exercise: { task: { en: 'The link should open another website, but it looks for a file. Repair it.', hi: 'Link doosri website khole, par woh file dhoondhta hai. Theek karo.' }, starter: '<a href="www.example.com">Partner site</a>', test: 'return same("\\u003ca href=\\"https://www.example.com\\">Partner site\\u003c/a>");', solution: '<a href="https://www.example.com">Partner site</a>' } },
    { exercise: { task: { en: 'Write a link `Our team` to the page `team.html` of the same site.', hi: 'Same site ke page `team.html` ka link `Our team` likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"team.html\\">Our team\\u003c/a>");', solution: '<a href="team.html">Our team</a>' } },
    { exercise: { task: { en: 'Open the link in a new tab, with the safe `rel="noopener"`.', hi: 'Link naye tab mein kholo, surakshit `rel="noopener"` ke saath.' }, starter: '<a href="https://example.com/map">Map</a>', test: 'return same("\\u003ca href=\\"https://example.com/map\\" target=\\"_blank\\" rel=\\"noopener\\">Map\\u003c/a>");', solution: '<a href="https://example.com/map" target="_blank" rel="noopener">Map</a>' } },
    { exercise: { task: { en: 'Write a link `Write to us` that opens a mail to `help@example.com`.', hi: 'Link `Write to us` likho jo `help@example.com` par mail khole.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"mailto:help@example.com\\">Write to us\\u003c/a>");', solution: '<a href="mailto:help@example.com">Write to us</a>' } },
    { exercise: { task: { en: 'Write a mail link `Report a problem` to `help@example.com` with the subject `Broken lamp`.', hi: '`help@example.com` ka mail link `Report a problem` likho, subject `Broken lamp`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"mailto:help@example.com?subject=Broken%20lamp\\">Report a problem\\u003c/a>");', solution: '<a href="mailto:help@example.com?subject=Broken%20lamp">Report a problem</a>' } },
    { exercise: { task: { en: 'Write a link `Call the doctor` that calls `+911122334455`.', hi: 'Link `Call the doctor` likho jo `+911122334455` par call kare.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"tel:+911122334455\\">Call the doctor\\u003c/a>");', solution: '<a href="tel:+911122334455">Call the doctor</a>' } },
    { exercise: { task: { en: 'Write a link `Chat on WhatsApp` to the number 91 98765 43210 (address `https://wa.me/` and the number without spaces).', hi: 'Link `Chat on WhatsApp` number 91 98765 43210 ke liye likho (address `https://wa.me/` aur bina space ka number).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"https://wa.me/919876543210\\">Chat on WhatsApp\\u003c/a>");', solution: '<a href="https://wa.me/919876543210">Chat on WhatsApp</a>' } },
    { exercise: { task: { en: 'Put a link inside a sentence: the paragraph `Read the rules before you play.` with `Read the rules` linked to `rules.html`.', hi: 'Vaakya ke andar link daalo: paragraph `Read the rules before you play.`, `Read the rules` `rules.html` se linked.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003ca href=\\"rules.html\\">Read the rules\\u003c/a> before you play.\\u003c/p>");', solution: '<p><a href="rules.html">Read the rules</a> before you play.</p>' } },
    { exercise: { task: { en: 'Write a better link text: the whole sentence becomes one link `See the photos of the school trip`.', hi: 'Achha link text likho: poora vaakya ek link `See the photos of the school trip` ban jaaye.' }, starter: '<p>To see the photos of the school trip <a href="trip.html">click here</a></p>', test: 'return same("\\u003cp>\\u003ca href=\\"trip.html\\">See the photos of the school trip\\u003c/a>\\u003c/p>");', solution: '<p><a href="trip.html">See the photos of the school trip</a></p>' } },
    { exercise: { task: { en: 'Make a menu: a `nav` with three links `Home` (`index.html`), `Courses` (`courses.html`), `Contact` (`contact.html`).', hi: 'Menu banao: `nav` mein teen links `Home` (`index.html`), `Courses` (`courses.html`), `Contact` (`contact.html`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cnav>\\n  \\u003ca href=\\"index.html\\">Home\\u003c/a>\\n  \\u003ca href=\\"courses.html\\">Courses\\u003c/a>\\n  \\u003ca href=\\"contact.html\\">Contact\\u003c/a>\\n\\u003c/nav>");', solution: `<nav>
  <a href="index.html">Home</a>
  <a href="courses.html">Courses</a>
  <a href="contact.html">Contact</a>
</nav>` } },
    { exercise: { task: { en: 'A picture can be a link too: put the image `pics/logo.svg` (alternative text `Home page`, width `60`) inside a link to `index.html`.', hi: 'Picture bhi link ho sakti hai: image `pics/logo.svg` (alternative text `Home page`, width `60`) ko `index.html` ke link mein daalo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"index.html\\">\\u003cimg src=\\"pics/logo.svg\\" alt=\\"Home page\\" width=\\"60\\">\\u003c/a>");', solution: '<a href="index.html"><img src="pics/logo.svg" alt="Home page" width="60"></a>' } },
  ],
};
