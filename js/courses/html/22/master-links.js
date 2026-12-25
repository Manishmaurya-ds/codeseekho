export default {
  id: 'master-links',
  title: { en: 'Master: Links of every kind', hi: 'Master: Har tarah ke links' },
  blocks: [
    { en: `One skill, twenty times: **Links of every kind**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

The address stands in \`href\`: a page, \`mailto:\` for a mail, \`tel:\` for a call, \`#name\` for a place on the same page. \`target="_blank"\` opens a new tab, \`download\` saves the file.`, hi: `Ek skill, bees baar: **Har tarah ke links**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

Address \`href\` mein: page, mail ke liye \`mailto:\`, call ke liye \`tel:\`, isi page ki jagah ke liye \`#name\`. \`target="_blank"\` naya tab kholta hai, \`download\` file save karta hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<a href="menu.html">Menu</a>
<a href="mailto:hello@example.com">Write to us</a>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 2 gaps. When you are done, there is:

- a link with the text \`Our story\`
- it goes to \`story.html\`
- below it a paragraph \`Thank you for reading.\``, hi: `2 khaali jagah bharo. Ho jaaye to page par:

- link jiska text \`Our story\`
- wo \`story.html\` par jaaye
- neeche paragraph \`Thank you for reading.\`` }, starter: `<a ___="___">Our story</a>
<p>Thank you for reading.</p>`, test: 'return ck(["a[href=\\"story.html\\"]=Our story","p=Thank you for reading."]);', solution: `<a href="story.html">Our story</a>
<p>Thank you for reading.</p>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a link with the text \`The city map\`
- it opens \`https://example.org/map\` in a new tab
- below it a paragraph \`Thank you for reading.\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- link jiska text \`The city map\`
- wo \`https://example.org/map\` naye tab mein khole
- neeche paragraph \`Thank you for reading.\`` }, starter: `<a ___="___" ___>The city map</a>
<p>Thank you for reading.</p>`, test: 'return ck(["a[href=\\"https://example.org/map\\"][target=\\"_blank\\"]=The city map","p=Thank you for reading."]);', solution: `<a href="https://example.org/map" target="_blank">The city map</a>
<p>Thank you for reading.</p>` } },
    { exercise: { task: { en: `Fill the 2 gaps. When you are done, there is:

- a link with the text \`Ask the baker\`
- it starts a mail to \`bread@example.com\`
- below it a paragraph \`Thank you for reading.\``, hi: `2 khaali jagah bharo. Ho jaaye to page par:

- link jiska text \`Ask the baker\`
- wo \`bread@example.com\` ko mail shuru kare
- neeche paragraph \`Thank you for reading.\`` }, starter: `<a ___="___">Ask the baker</a>
<p>Thank you for reading.</p>`, test: 'return ck(["a[href=\\"mailto:bread@example.com\\"]=Ask the baker","p=Thank you for reading."]);', solution: `<a href="mailto:bread@example.com">Ask the baker</a>
<p>Thank you for reading.</p>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a link with the text \`Down to the prices\`
- it jumps to the \`h2\` with the id \`prices\` and the text \`Prices\`, which stands below it`, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- link jiska text \`Down to the prices\`
- wo neeche wale \`h2\` par jaaye jiski id \`prices\` aur text \`Prices\` hai` }, starter: `<a ___="___">Down to the prices</a>
<h2 id="___">Prices</h2>`, test: 'return ck(["a[href=\\"#prices\\"]=Down to the prices","h2#prices=Prices"]);', solution: `<a href="#prices">Down to the prices</a>
<h2 id="prices">Prices</h2>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a link with the text \`All rooms\`
- it goes to \`rooms.html\`
- below it a paragraph \`Thank you for reading.\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- link jiska text \`All rooms\`
- wo \`rooms.html\` par jaaye
- neeche paragraph \`Thank you for reading.\`` }, starter: `
<p>Thank you for reading.</p>`, test: 'return ck(["a[href=\\"rooms.html\\"]=All rooms","p=Thank you for reading."]);', solution: `<a href="rooms.html">All rooms</a>
<p>Thank you for reading.</p>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a link with the text \`Weather for sailors\`
- it opens \`https://example.org/wind\` in a new tab
- below it a paragraph \`Thank you for reading.\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- link jiska text \`Weather for sailors\`
- wo \`https://example.org/wind\` naye tab mein khole
- neeche paragraph \`Thank you for reading.\`` }, starter: `
<p>Thank you for reading.</p>`, test: 'return ck(["a[href=\\"https://example.org/wind\\"][target=\\"_blank\\"]=Weather for sailors","p=Thank you for reading."]);', solution: `<a href="https://example.org/wind" target="_blank">Weather for sailors</a>
<p>Thank you for reading.</p>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a link with the text \`Call the workshop\`
- it calls \`+911234500001\`
- below it a paragraph \`Thank you for reading.\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- link jiska text \`Call the workshop\`
- wo \`+911234500001\` ko call kare
- neeche paragraph \`Thank you for reading.\`` }, starter: `
<p>Thank you for reading.</p>`, test: 'return ck(["a[href=\\"tel:+911234500001\\"]=Call the workshop","p=Thank you for reading."]);', solution: `<a href="tel:+911234500001">Call the workshop</a>
<p>Thank you for reading.</p>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a link with the text \`The menu as a file\`
- it saves the file \`menu.pdf\`
- below it a paragraph \`Thank you for reading.\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- link jiska text \`The menu as a file\`
- wo file \`menu.pdf\` save kare
- neeche paragraph \`Thank you for reading.\`` }, starter: `
<p>Thank you for reading.</p>`, test: 'return ck(["a[href=\\"menu.pdf\\"][download]=The menu as a file","p=Thank you for reading."]);', solution: `<a href="menu.pdf" download>The menu as a file</a>
<p>Thank you for reading.</p>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a link with the text \`Straight to the recipe\`
- it jumps to the \`h2\` with the id \`recipe\` and the text \`The recipe\`, which stands below it`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- link jiska text \`Straight to the recipe\`
- wo neeche wale \`h2\` par jaaye jiski id \`recipe\` aur text \`The recipe\` hai` }, starter: `<a herf="recipe">Straight to the recipe<a>
<h2 id="recipe">The recipe</h2>`, test: 'return ck(["a[href=\\"#recipe\\"]=Straight to the recipe","h2#recipe=The recipe"]);', solution: `<a href="#recipe">Straight to the recipe</a>
<h2 id="recipe">The recipe</h2>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a link with the text \`Write to the captain\`
- it starts a mail to \`captain@example.org\`
- below it a paragraph \`Thank you for reading.\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- link jiska text \`Write to the captain\`
- wo \`captain@example.org\` ko mail shuru kare
- neeche paragraph \`Thank you for reading.\`` }, starter: `<a herf="mail:captain@example.org">Write to the captain<a>
<p>Thank you for reading.</p>`, test: 'return ck(["a[href=\\"mailto:captain@example.org\\"]=Write to the captain","p=Thank you for reading."]);', solution: `<a href="mailto:captain@example.org">Write to the captain</a>
<p>Thank you for reading.</p>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a link with the text \`Songs of last night\`
- it opens \`https://example.net/songs\` in a new tab
- below it a paragraph \`Thank you for reading.\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- link jiska text \`Songs of last night\`
- wo \`https://example.net/songs\` naye tab mein khole
- neeche paragraph \`Thank you for reading.\`` }, starter: `<a href="https:/example.net/songs" target="new page">Songs of last night<a>
<p>Thank you for reading.</p>`, test: 'return ck(["a[href=\\"https://example.net/songs\\"][target=\\"_blank\\"]=Songs of last night","p=Thank you for reading."]);', solution: `<a href="https://example.net/songs" target="_blank">Songs of last night</a>
<p>Thank you for reading.</p>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a link with the text \`Form for parents\`
- it saves the file \`form.pdf\`
- below it a paragraph \`Thank you for reading.\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- link jiska text \`Form for parents\`
- wo file \`form.pdf\` save kare
- neeche paragraph \`Thank you for reading.\`` }, starter: `<a herf="form.pdf" save>Form for parents<a>
<p>Thank you for reading.</p>`, test: 'return ck(["a[href=\\"form.pdf\\"][download]=Form for parents","p=Thank you for reading."]);', solution: `<a href="form.pdf" download>Form for parents</a>
<p>Thank you for reading.</p>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a link with the text \`Ring the night bell\`
- it calls \`+911234500002\`
- below it a paragraph \`Thank you for reading.\``, hi: `Page khaali hai. Ye banao:

- link jiska text \`Ring the night bell\`
- wo \`+911234500002\` ko call kare
- neeche paragraph \`Thank you for reading.\`` }, starter: '', test: 'return ck(["a[href=\\"tel:+911234500002\\"]=Ring the night bell","p=Thank you for reading."]);', solution: `<a href="tel:+911234500002">Ring the night bell</a>
<p>Thank you for reading.</p>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a link with the text \`Tickets for Friday\`
- it goes to \`friday.html\`
- below it a paragraph \`Thank you for reading.\``, hi: `Page khaali hai. Ye banao:

- link jiska text \`Tickets for Friday\`
- wo \`friday.html\` par jaaye
- neeche paragraph \`Thank you for reading.\`` }, starter: '', test: 'return ck(["a[href=\\"friday.html\\"]=Tickets for Friday","p=Thank you for reading."]);', solution: `<a href="friday.html">Tickets for Friday</a>
<p>Thank you for reading.</p>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a link with the text \`How to find us\`
- it jumps to the \`h2\` with the id \`way\` and the text \`The way\`, which stands below it`, hi: `Page khaali hai. Ye banao:

- link jiska text \`How to find us\`
- wo neeche wale \`h2\` par jaaye jiski id \`way\` aur text \`The way\` hai` }, starter: '', test: 'return ck(["a[href=\\"#way\\"]=How to find us","h2#way=The way"]);', solution: `<a href="#way">How to find us</a>
<h2 id="way">The way</h2>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a link with the text \`Timetable for the wall\`
- it saves the file \`timetable.pdf\`
- below it a paragraph \`Thank you for reading.\``, hi: `Page khaali hai. Ye banao:

- link jiska text \`Timetable for the wall\`
- wo file \`timetable.pdf\` save kare
- neeche paragraph \`Thank you for reading.\`` }, starter: '', test: 'return ck(["a[href=\\"timetable.pdf\\"][download]=Timetable for the wall","p=Thank you for reading."]);', solution: `<a href="timetable.pdf" download>Timetable for the wall</a>
<p>Thank you for reading.</p>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from your little brother):** When people click on `Send us your photo`, their mail program should open with a mail to `photos@example.net`. Below it a paragraph `Thank you for reading.`', hi: '**Message (Tumhara chhota bhai):** `Send us your photo` par click se mail program khule, `photos@example.net` ke liye. Neeche paragraph `Thank you for reading.`' }, starter: '', test: 'return ck(["a[href=\\"mailto:photos@example.net\\"]=Send us your photo","p=Thank you for reading."]);', solution: `<a href="mailto:photos@example.net">Send us your photo</a>
<p>Thank you for reading.</p>` } },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** The words `The river from above` should open `https://example.org/river`, but my page must stay open. So a new tab. Below it a paragraph `Thank you for reading.`', hi: '**Message (raat ki naav ka captain):** Shabd `The river from above` se `https://example.org/river` khule, par mera page khula rahe. Yaani naya tab. Neeche paragraph `Thank you for reading.`' }, starter: '', test: 'return ck(["a[href=\\"https://example.org/river\\"][target=\\"_blank\\"]=The river from above","p=Thank you for reading."]);', solution: `<a href="https://example.org/river" target="_blank">The river from above</a>
<p>Thank you for reading.</p>` } },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** A click on `Wake up the plumber` should call `+911234500003`. Below it a paragraph `Thank you for reading.`', hi: '**Message (dukaan jo kal khul rahi hai):** `Wake up the plumber` par click se `+911234500003` ko call lage. Neeche paragraph `Thank you for reading.`' }, starter: '', test: 'return ck(["a[href=\\"tel:+911234500003\\"]=Wake up the plumber","p=Thank you for reading."]);', solution: `<a href="tel:+911234500003">Wake up the plumber</a>
<p>Thank you for reading.</p>` } },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** The page is long. A click on `Questions people ask` should jump down to the heading `Questions` (an h2, id `faq`).', hi: '**Message (Omar, aakhri minute par):** Page lamba hai. `Questions people ask` par click neeche heading `Questions` (h2, id `faq`) par le jaaye.' }, starter: '', test: 'return ck(["a[href=\\"#faq\\"]=Questions people ask","h2#faq=Questions"]);', solution: `<a href="#faq">Questions people ask</a>
<h2 id="faq">Questions</h2>` } },
  ],
};
