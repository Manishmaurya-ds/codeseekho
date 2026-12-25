export default {
  id: 'build-map',
  title: { en: 'The big map: which tools for which thing', hi: 'Bada naksha: kis cheez ke liye kaunse tools' },
  blocks: [
    { en: `Every website and app is made of a few layers. Add a layer only when the thing needs it:

| Layers | What becomes possible | Examples |
|---|---|---|
| **HTML** | pages that can be read, linked, filled in | article, form, FAQ that unfolds, manual, table, story with choices |
| **+ CSS** | design, layout, movement, print | premium landing page, PDF, poster, invitation, animated picture |
| **+ JavaScript** | thinking and reacting in the browser | calculator, quiz, game, editor, drawing, voice, offline app |
| **+ Python** | work done before or behind the page | hundreds of pages or PDFs from data, reports, e-mails, a server, machine learning |
| **+ SQL** | remembering for everybody, for years | shop, school register, library, blog with comments, bookings |

What HTML alone cannot do: calculate, remember, know who is logged in. What HTML with JavaScript cannot do: keep a secret, or show one person what another person typed. For that you need a server (Python) and a database (SQL).`, hi: `Har website aur app kuch paraton se banta hai. Parat tabhi jodo jab zaroorat ho:

| Paratein | Kya ban sakta hai | Udaharan |
|---|---|---|
| **HTML** | padhne, link karne, bharne wale page | article, form, khulne wala FAQ, manual, table, choices wali kahani |
| **+ CSS** | design, layout, motion, print | premium landing page, PDF, poster, invitation, animated picture |
| **+ JavaScript** | browser mein sochna aur jawab dena | calculator, quiz, game, editor, drawing, awaaz, offline app |
| **+ Python** | page se pehle ya peeche ka kaam | data se sau-sau pages ya PDF, reports, emails, server, machine learning |
| **+ SQL** | sabke liye, saalon tak yaad rakhna | shop, school register, library, comments wala blog, booking |

Sirf HTML kya nahi kar sakta: hisaab, yaad rakhna, kaun logged in hai jaan-na. HTML + JavaScript kya nahi kar sakta: secret rakhna, ya ek insaan ka likha doosre ko dikhana. Uske liye server (Python) aur database (SQL) chahiye.` },
    { h: { en: 'A hundred ideas, sorted by layers', hi: 'Sau ideas, paraton ke hisaab se' } },
    { en: `**HTML alone:** resume, recipe book, school timetable, FAQ, user manual, family tree as nested lists, story with links, exam form, price list, travel diary, glossary, song archive, link collection, survey, museum guide with audio, picture map, press release, instruction sheet, page with a video, dictionary.

**HTML + CSS:** landing page, portfolio, hotel, restaurant menu, invoice, certificate, wedding card, poster, magazine, business cards, brochure, calendar, flash cards, CSS drawing, animated logo, loading animation, tabs without script, comic, photo gallery, slides.

**+ JavaScript:** to-do list, calculator, EMI and tax calculator, quiz, typing test, stopwatch, notes, expense diary, drawing app, photo editor, meme maker, QR code maker, music player, piano, snake, memory, chess board, weather page, currency converter, resume builder, kanban board, invoice maker, password maker, countdown, map with markers, voice reader, camera booth.

**+ Python:** report cards for a class, salary slips, site from text files, price tracker, mail newsletter, chart report, chatbot, image resizer, web scraper for allowed pages, link checker, API for an app, machine learning demo page.

**+ SQL:** online shop, blog, library, hospital appointments, hostel register, attendance, exam portal with results, booking system, job board, forum, stock keeping, leaderboard, visitors' book, school fees.`, hi: `**Sirf HTML:** resume, recipe book, school timetable, FAQ, user manual, nested lists se family tree, links wali kahani, exam form, price list, travel diary, glossary, gaano ka archive, link collection, survey, audio wala museum guide, picture map, press release, nirdesh, video wala page, dictionary.

**HTML + CSS:** landing page, portfolio, hotel, restaurant menu, invoice, certificate, shaadi ka card, poster, magazine, business card, brochure, calendar, flash cards, CSS drawing, animated logo, loading animation, bina script tabs, comic, photo gallery, slides.

**+ JavaScript:** to-do list, calculator, EMI aur tax calculator, quiz, typing test, stopwatch, notes, kharcha diary, drawing app, photo editor, meme maker, QR code maker, music player, piano, saanp, memory, chess board, mausam page, currency converter, resume builder, kanban board, invoice maker, password maker, countdown, markers wala map, voice reader, camera booth.

**+ Python:** poori class ke report card, salary slips, text files se site, price tracker, mail newsletter, chart report, chatbot, image resizer, ijaazat wale pages ka scraper, link checker, app ke liye API, machine learning demo page.

**+ SQL:** online shop, blog, library, hospital appointment, hostel register, attendance, result wala exam portal, booking system, job board, forum, stock, leaderboard, visitors' book, school fees.` },
    { quiz: [{ q: { en: '? A page should show visitors what other visitors wrote. What is needed at least?', hi: 'Page par ek visitor ka likha doosre visitors ko dikhe. Kam se kam kya chahiye?' }, options: [{ en: 'HTML and CSS', hi: 'HTML aur CSS' }, { en: 'HTML and JavaScript with `localStorage`', hi: 'HTML aur `localStorage` wali JavaScript' }, { en: 'A server and a place to store, for example Python and SQL', hi: 'Server aur rakhne ki jagah, jaise Python aur SQL' }, { en: 'A bigger screen', hi: 'Badi screen' }], answer: 2, why: { en: '`localStorage` stays in one browser only.', hi: '`localStorage` sirf ek browser mein rehta hai.' } }, { q: { en: '? A shop wants an invoice as PDF, made by hand twice a week. Which layers?', hi: 'Dukaan ko hafte mein do baar haath se bana invoice PDF chahiye. Kaunsi paratein?' }, options: [{ en: 'HTML and CSS, a little JavaScript for the sum', hi: 'HTML aur CSS, jod ke liye thoda JavaScript' }, { en: 'Python and SQL', hi: 'Python aur SQL' }, { en: 'Only SQL', hi: 'Sirf SQL' }, { en: 'A phone app', hi: 'Phone app' }], answer: 0, why: { en: 'Do not build a machine for a job of two minutes.', hi: 'Do minute ke kaam ke liye machine mat banao.' } }] },
  ],
};
