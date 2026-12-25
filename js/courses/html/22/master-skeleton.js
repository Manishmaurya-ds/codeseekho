export default {
  id: 'master-skeleton',
  title: { en: 'Master: The skeleton of a page', hi: 'Master: Page ka dhaancha' },
  blocks: [
    { en: `One skill, twenty times: **The skeleton of a page**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`<header>\` with the name and the \`<nav>\`, \`<main>\` with what the page is about, \`<footer>\` with the small print. Only one \`<main>\`.`, hi: `Ek skill, bees baar: **Page ka dhaancha**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`<header>\` mein naam aur \`<nav>\`, \`<main>\` mein asli baat, \`<footer>\` mein chhoti baatein. \`<main>\` sirf ek.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<header>Lamp and Moth <nav><a href="#">Lamps</a></nav></header>
<main><h1>Light</h1></main>
<footer>Pune</footer>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- \`header\`: the name \`Green Door\` and a \`nav\` with the links \`Rooms\` (to \`#rooms\`) and \`Food\` (to \`#food\`)
- \`main\`: the title \`Sleep behind the green door\` (h1) and the paragraph \`Nine rooms and one very long breakfast.\`
- \`footer\`: \`Jaipur, near the well\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`header\`: naam \`Green Door\` aur \`nav\` mein links \`Rooms\` (\`#rooms\` par) aur \`Food\` (\`#food\` par)
- \`main\`: title \`Sleep behind the green door\` (h1) aur paragraph \`Nine rooms and one very long breakfast.\`
- \`footer\`: \`Jaipur, near the well\`` }, starter: `<___>
  <b>Green Door</b>
  <___><a href="#rooms">Rooms</a> <a href="#food">Food</a></nav>
</header>
<___>
  <h1>Sleep behind the green door</h1>
  <p>Nine rooms and one very long breakfast.</p>
</main>
<___>Jaipur, near the well</footer>`, test: 'return ck(["header~Green Door","header nav a[href=\\"#rooms\\"]=Rooms","header nav a[href=\\"#food\\"]=Food","main*1","main h1=Sleep behind the green door","main p=Nine rooms and one very long breakfast.","footer=Jaipur, near the well","!main footer"]);', solution: `<header>
  <b>Green Door</b>
  <nav><a href="#rooms">Rooms</a> <a href="#food">Food</a></nav>
</header>
<main>
  <h1>Sleep behind the green door</h1>
  <p>Nine rooms and one very long breakfast.</p>
</main>
<footer>Jaipur, near the well</footer>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- \`header\`: the name \`Salt Radio\` and a \`nav\` with the links \`Live\` (to \`#live\`) and \`Songs\` (to \`#songs\`)
- \`main\`: the title \`Music from the harbour\` (h1) and the paragraph \`We play what the fishermen ask for.\`
- \`footer\`: \`Radio 98.3\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`header\`: naam \`Salt Radio\` aur \`nav\` mein links \`Live\` (\`#live\` par) aur \`Songs\` (\`#songs\` par)
- \`main\`: title \`Music from the harbour\` (h1) aur paragraph \`We play what the fishermen ask for.\`
- \`footer\`: \`Radio 98.3\`` }, starter: `<___>
  <b>Salt Radio</b>
  <___><a href="#live">Live</a> <a href="#songs">Songs</a></nav>
</header>
<___>
  <h1>Music from the harbour</h1>
  <p>We play what the fishermen ask for.</p>
</main>
<___>Radio 98.3</footer>`, test: 'return ck(["header~Salt Radio","header nav a[href=\\"#live\\"]=Live","header nav a[href=\\"#songs\\"]=Songs","main*1","main h1=Music from the harbour","main p=We play what the fishermen ask for.","footer=Radio 98.3","!main footer"]);', solution: `<header>
  <b>Salt Radio</b>
  <nav><a href="#live">Live</a> <a href="#songs">Songs</a></nav>
</header>
<main>
  <h1>Music from the harbour</h1>
  <p>We play what the fishermen ask for.</p>
</main>
<footer>Radio 98.3</footer>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- \`header\`: the name \`Tiny Museum\` and a \`nav\` with the links \`Things\` (to \`#things\`) and \`Visit\` (to \`#visit\`)
- \`main\`: the title \`The smallest museum in town\` (h1) and the paragraph \`Forty objects in one old lift.\`
- \`footer\`: \`Open on Sundays\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`header\`: naam \`Tiny Museum\` aur \`nav\` mein links \`Things\` (\`#things\` par) aur \`Visit\` (\`#visit\` par)
- \`main\`: title \`The smallest museum in town\` (h1) aur paragraph \`Forty objects in one old lift.\`
- \`footer\`: \`Open on Sundays\`` }, starter: `<___>
  <b>Tiny Museum</b>
  <___><a href="#things">Things</a> <a href="#visit">Visit</a></nav>
</header>
<___>
  <h1>The smallest museum in town</h1>
  <p>Forty objects in one old lift.</p>
</main>
<___>Open on Sundays</footer>`, test: 'return ck(["header~Tiny Museum","header nav a[href=\\"#things\\"]=Things","header nav a[href=\\"#visit\\"]=Visit","main*1","main h1=The smallest museum in town","main p=Forty objects in one old lift.","footer=Open on Sundays","!main footer"]);', solution: `<header>
  <b>Tiny Museum</b>
  <nav><a href="#things">Things</a> <a href="#visit">Visit</a></nav>
</header>
<main>
  <h1>The smallest museum in town</h1>
  <p>Forty objects in one old lift.</p>
</main>
<footer>Open on Sundays</footer>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- \`header\`: the name \`Paper Zoo\` and a \`nav\` with the links \`Animals\` (to \`#animals\`) and \`Shop\` (to \`#shop\`)
- \`main\`: the title \`Animals you can fold\` (h1) and the paragraph \`One sheet, no glue, a whole elephant.\`
- \`footer\`: \`Made in Kolkata\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`header\`: naam \`Paper Zoo\` aur \`nav\` mein links \`Animals\` (\`#animals\` par) aur \`Shop\` (\`#shop\` par)
- \`main\`: title \`Animals you can fold\` (h1) aur paragraph \`One sheet, no glue, a whole elephant.\`
- \`footer\`: \`Made in Kolkata\`` }, starter: `<___>
  <b>Paper Zoo</b>
  <___><a href="#animals">Animals</a> <a href="#shop">Shop</a></nav>
</header>
<___>
  <h1>Animals you can fold</h1>
  <p>One sheet, no glue, a whole elephant.</p>
</main>
<___>Made in Kolkata</footer>`, test: 'return ck(["header~Paper Zoo","header nav a[href=\\"#animals\\"]=Animals","header nav a[href=\\"#shop\\"]=Shop","main*1","main h1=Animals you can fold","main p=One sheet, no glue, a whole elephant.","footer=Made in Kolkata","!main footer"]);', solution: `<header>
  <b>Paper Zoo</b>
  <nav><a href="#animals">Animals</a> <a href="#shop">Shop</a></nav>
</header>
<main>
  <h1>Animals you can fold</h1>
  <p>One sheet, no glue, a whole elephant.</p>
</main>
<footer>Made in Kolkata</footer>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`header\`: the name \`Bus 42\` and a \`nav\` with the links \`Stops\` (to \`#stops\`) and \`Tickets\` (to \`#tickets\`)
- \`main\`: the title \`The bus with a view\` (h1) and the paragraph \`It takes longer. That is the point.\`
- \`footer\`: \`Every twenty minutes\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`header\`: naam \`Bus 42\` aur \`nav\` mein links \`Stops\` (\`#stops\` par) aur \`Tickets\` (\`#tickets\` par)
- \`main\`: title \`The bus with a view\` (h1) aur paragraph \`It takes longer. That is the point.\`
- \`footer\`: \`Every twenty minutes\`` }, starter: `<header>
  <b>Bus 42</b>
  <nav><a href="#stops">Stops</a> <a href="#tickets">Tickets</a></nav>
</header>
`, test: 'return ck(["header~Bus 42","header nav a[href=\\"#stops\\"]=Stops","header nav a[href=\\"#tickets\\"]=Tickets","main*1","main h1=The bus with a view","main p=It takes longer. That is the point.","footer=Every twenty minutes","!main footer"]);', solution: `<header>
  <b>Bus 42</b>
  <nav><a href="#stops">Stops</a> <a href="#tickets">Tickets</a></nav>
</header>
<main>
  <h1>The bus with a view</h1>
  <p>It takes longer. That is the point.</p>
</main>
<footer>Every twenty minutes</footer>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`header\`: the name \`Moon Bakery\` and a \`nav\` with the links \`Bread\` (to \`#bread\`) and \`Times\` (to \`#times\`)
- \`main\`: the title \`Bread made at night\` (h1) and the paragraph \`Warm at five, gone by nine.\`
- \`footer\`: \`Behind the station\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`header\`: naam \`Moon Bakery\` aur \`nav\` mein links \`Bread\` (\`#bread\` par) aur \`Times\` (\`#times\` par)
- \`main\`: title \`Bread made at night\` (h1) aur paragraph \`Warm at five, gone by nine.\`
- \`footer\`: \`Behind the station\`` }, starter: `<header>
  <b>Moon Bakery</b>
  <nav><a href="#bread">Bread</a> <a href="#times">Times</a></nav>
</header>
`, test: 'return ck(["header~Moon Bakery","header nav a[href=\\"#bread\\"]=Bread","header nav a[href=\\"#times\\"]=Times","main*1","main h1=Bread made at night","main p=Warm at five, gone by nine.","footer=Behind the station","!main footer"]);', solution: `<header>
  <b>Moon Bakery</b>
  <nav><a href="#bread">Bread</a> <a href="#times">Times</a></nav>
</header>
<main>
  <h1>Bread made at night</h1>
  <p>Warm at five, gone by nine.</p>
</main>
<footer>Behind the station</footer>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`header\`: the name \`Nine Lives\` and a \`nav\` with the links \`Cats\` (to \`#cats\`) and \`Help\` (to \`#help\`)
- \`main\`: the title \`Old cats need sofas\` (h1) and the paragraph \`Forty of them are waiting for yours.\`
- \`footer\`: \`Thank you, says Pepper\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`header\`: naam \`Nine Lives\` aur \`nav\` mein links \`Cats\` (\`#cats\` par) aur \`Help\` (\`#help\` par)
- \`main\`: title \`Old cats need sofas\` (h1) aur paragraph \`Forty of them are waiting for yours.\`
- \`footer\`: \`Thank you, says Pepper\`` }, starter: `<header>
  <b>Nine Lives</b>
  <nav><a href="#cats">Cats</a> <a href="#help">Help</a></nav>
</header>
`, test: 'return ck(["header~Nine Lives","header nav a[href=\\"#cats\\"]=Cats","header nav a[href=\\"#help\\"]=Help","main*1","main h1=Old cats need sofas","main p=Forty of them are waiting for yours.","footer=Thank you, says Pepper","!main footer"]);', solution: `<header>
  <b>Nine Lives</b>
  <nav><a href="#cats">Cats</a> <a href="#help">Help</a></nav>
</header>
<main>
  <h1>Old cats need sofas</h1>
  <p>Forty of them are waiting for yours.</p>
</main>
<footer>Thank you, says Pepper</footer>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`header\`: the name \`The Long Table\` and a \`nav\` with the links \`Menu\` (to \`#menu\`) and \`Seats\` (to \`#seats\`)
- \`main\`: the title \`Everybody eats together\` (h1) and the paragraph \`One table, thirty chairs, no strangers.\`
- \`footer\`: \`Kochi harbour\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`header\`: naam \`The Long Table\` aur \`nav\` mein links \`Menu\` (\`#menu\` par) aur \`Seats\` (\`#seats\` par)
- \`main\`: title \`Everybody eats together\` (h1) aur paragraph \`One table, thirty chairs, no strangers.\`
- \`footer\`: \`Kochi harbour\`` }, starter: `<header>
  <b>The Long Table</b>
  <nav><a href="#menu">Menu</a> <a href="#seats">Seats</a></nav>
</header>
`, test: 'return ck(["header~The Long Table","header nav a[href=\\"#menu\\"]=Menu","header nav a[href=\\"#seats\\"]=Seats","main*1","main h1=Everybody eats together","main p=One table, thirty chairs, no strangers.","footer=Kochi harbour","!main footer"]);', solution: `<header>
  <b>The Long Table</b>
  <nav><a href="#menu">Menu</a> <a href="#seats">Seats</a></nav>
</header>
<main>
  <h1>Everybody eats together</h1>
  <p>One table, thirty chairs, no strangers.</p>
</main>
<footer>Kochi harbour</footer>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`header\`: the name \`Second Bell\` and a \`nav\` with the links \`Classes\` (to \`#classes\`) and \`Fees\` (to \`#fees\`)
- \`main\`: the title \`School for grown-ups\` (h1) and the paragraph \`Come after work, leave with a new word.\`
- \`footer\`: \`Lucknow, first floor\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`header\`: naam \`Second Bell\` aur \`nav\` mein links \`Classes\` (\`#classes\` par) aur \`Fees\` (\`#fees\` par)
- \`main\`: title \`School for grown-ups\` (h1) aur paragraph \`Come after work, leave with a new word.\`
- \`footer\`: \`Lucknow, first floor\`` }, starter: `<head>
  <b>Second Bell</b>
  <nav><a href="#classes">Classes</a> <a href="#fees">Fees</a><nav>
</header>
<main>
  <h1>School for grown-ups</h1>
  <p>Come after work, leave with a new word.</p>
</main>
<foot>Lucknow, first floor</footer>`, test: 'return ck(["header~Second Bell","header nav a[href=\\"#classes\\"]=Classes","header nav a[href=\\"#fees\\"]=Fees","main*1","main h1=School for grown-ups","main p=Come after work, leave with a new word.","footer=Lucknow, first floor","!main footer"]);', solution: `<header>
  <b>Second Bell</b>
  <nav><a href="#classes">Classes</a> <a href="#fees">Fees</a></nav>
</header>
<main>
  <h1>School for grown-ups</h1>
  <p>Come after work, leave with a new word.</p>
</main>
<footer>Lucknow, first floor</footer>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`header\`: the name \`Cloud Laundry\` and a \`nav\` with the links \`Prices\` (to \`#prices\`) and \`Pickup\` (to \`#pickup\`)
- \`main\`: the title \`Clean by tomorrow\` (h1) and the paragraph \`Give us the bag, keep your Sunday.\`
- \`footer\`: \`Seven days a week\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`header\`: naam \`Cloud Laundry\` aur \`nav\` mein links \`Prices\` (\`#prices\` par) aur \`Pickup\` (\`#pickup\` par)
- \`main\`: title \`Clean by tomorrow\` (h1) aur paragraph \`Give us the bag, keep your Sunday.\`
- \`footer\`: \`Seven days a week\`` }, starter: `<header>
  <b>Cloud Laundry</b>
  <nav><a href="#prices">Prices</a> <a href="#pickup">Pickup</a><nav>
</header>
<mian>
  <h1>Clean by tomorrow</h1>
  <p>Give us the bag, keep your Sunday.</p>
<footer>Seven days a week</footer>`, test: 'return ck(["header~Cloud Laundry","header nav a[href=\\"#prices\\"]=Prices","header nav a[href=\\"#pickup\\"]=Pickup","main*1","main h1=Clean by tomorrow","main p=Give us the bag, keep your Sunday.","footer=Seven days a week","!main footer"]);', solution: `<header>
  <b>Cloud Laundry</b>
  <nav><a href="#prices">Prices</a> <a href="#pickup">Pickup</a></nav>
</header>
<main>
  <h1>Clean by tomorrow</h1>
  <p>Give us the bag, keep your Sunday.</p>
</main>
<footer>Seven days a week</footer>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`header\`: the name \`Rust and Gold\` and a \`nav\` with the links \`Cars\` (to \`#cars\`) and \`Workshop\` (to \`#workshop\`)
- \`main\`: the title \`Old cars, new hearts\` (h1) and the paragraph \`We listen before we open the hood.\`
- \`footer\`: \`Since 1974\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`header\`: naam \`Rust and Gold\` aur \`nav\` mein links \`Cars\` (\`#cars\` par) aur \`Workshop\` (\`#workshop\` par)
- \`main\`: title \`Old cars, new hearts\` (h1) aur paragraph \`We listen before we open the hood.\`
- \`footer\`: \`Since 1974\`` }, starter: `<header>
  <b>Rust and Gold</b>
  <nav><a href="#cars">Cars</a> <a href="#workshop">Workshop</a></nav>
</header>
<main>
  <h1>Old cars, new hearts</h2>
  <p>We listen before we open the hood.</p>
<foot>Since 1974</footer>`, test: 'return ck(["header~Rust and Gold","header nav a[href=\\"#cars\\"]=Cars","header nav a[href=\\"#workshop\\"]=Workshop","main*1","main h1=Old cars, new hearts","main p=We listen before we open the hood.","footer=Since 1974","!main footer"]);', solution: `<header>
  <b>Rust and Gold</b>
  <nav><a href="#cars">Cars</a> <a href="#workshop">Workshop</a></nav>
</header>
<main>
  <h1>Old cars, new hearts</h1>
  <p>We listen before we open the hood.</p>
</main>
<footer>Since 1974</footer>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`header\`: the name \`Small Planet\` and a \`nav\` with the links \`Games\` (to \`#games\`) and \`Rules\` (to \`#rules\`)
- \`main\`: the title \`Board games for rainy days\` (h1) and the paragraph \`Two hundred boxes and one honest dice.\`
- \`footer\`: \`No phones on the table\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`header\`: naam \`Small Planet\` aur \`nav\` mein links \`Games\` (\`#games\` par) aur \`Rules\` (\`#rules\` par)
- \`main\`: title \`Board games for rainy days\` (h1) aur paragraph \`Two hundred boxes and one honest dice.\`
- \`footer\`: \`No phones on the table\`` }, starter: `<head>
  <b>Small Planet</b>
  <nav><a href="#games">Games</a> <a href="#rules">Rules</a><nav>
</header>
<main>
  <h1>Board games for rainy days</h1>
  <p>Two hundred boxes and one honest dice.</p>
</main>
<foot>No phones on the table</footer>`, test: 'return ck(["header~Small Planet","header nav a[href=\\"#games\\"]=Games","header nav a[href=\\"#rules\\"]=Rules","main*1","main h1=Board games for rainy days","main p=Two hundred boxes and one honest dice.","footer=No phones on the table","!main footer"]);', solution: `<header>
  <b>Small Planet</b>
  <nav><a href="#games">Games</a> <a href="#rules">Rules</a></nav>
</header>
<main>
  <h1>Board games for rainy days</h1>
  <p>Two hundred boxes and one honest dice.</p>
</main>
<footer>No phones on the table</footer>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`header\`: the name \`Tall Grass\` and a \`nav\` with the links \`Trips\` (to \`#trips\`) and \`Guides\` (to \`#guides\`)
- \`main\`: the title \`Walk where tigers walk\` (h1) and the paragraph \`Slowly, quietly, with somebody who knows.\`
- \`footer\`: \`Nagpur\``, hi: `Page khaali hai. Ye banao:

- \`header\`: naam \`Tall Grass\` aur \`nav\` mein links \`Trips\` (\`#trips\` par) aur \`Guides\` (\`#guides\` par)
- \`main\`: title \`Walk where tigers walk\` (h1) aur paragraph \`Slowly, quietly, with somebody who knows.\`
- \`footer\`: \`Nagpur\`` }, starter: '', test: 'return ck(["header~Tall Grass","header nav a[href=\\"#trips\\"]=Trips","header nav a[href=\\"#guides\\"]=Guides","main*1","main h1=Walk where tigers walk","main p=Slowly, quietly, with somebody who knows.","footer=Nagpur","!main footer"]);', solution: `<header>
  <b>Tall Grass</b>
  <nav><a href="#trips">Trips</a> <a href="#guides">Guides</a></nav>
</header>
<main>
  <h1>Walk where tigers walk</h1>
  <p>Slowly, quietly, with somebody who knows.</p>
</main>
<footer>Nagpur</footer>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`header\`: the name \`Ink and Ear\` and a \`nav\` with the links \`Books\` (to \`#books\`) and \`Voices\` (to \`#voices\`)
- \`main\`: the title \`Books that are read to you\` (h1) and the paragraph \`For long roads and tired eyes.\`
- \`footer\`: \`Eleven languages\``, hi: `Page khaali hai. Ye banao:

- \`header\`: naam \`Ink and Ear\` aur \`nav\` mein links \`Books\` (\`#books\` par) aur \`Voices\` (\`#voices\` par)
- \`main\`: title \`Books that are read to you\` (h1) aur paragraph \`For long roads and tired eyes.\`
- \`footer\`: \`Eleven languages\`` }, starter: '', test: 'return ck(["header~Ink and Ear","header nav a[href=\\"#books\\"]=Books","header nav a[href=\\"#voices\\"]=Voices","main*1","main h1=Books that are read to you","main p=For long roads and tired eyes.","footer=Eleven languages","!main footer"]);', solution: `<header>
  <b>Ink and Ear</b>
  <nav><a href="#books">Books</a> <a href="#voices">Voices</a></nav>
</header>
<main>
  <h1>Books that are read to you</h1>
  <p>For long roads and tired eyes.</p>
</main>
<footer>Eleven languages</footer>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`header\`: the name \`Plum Dentist\` and a \`nav\` with the links \`Team\` (to \`#team\`) and \`Prices\` (to \`#prices\`)
- \`main\`: the title \`A dentist who sings\` (h1) and the paragraph \`Quietly, and only if you want it.\`
- \`footer\`: \`Call before nine\``, hi: `Page khaali hai. Ye banao:

- \`header\`: naam \`Plum Dentist\` aur \`nav\` mein links \`Team\` (\`#team\` par) aur \`Prices\` (\`#prices\` par)
- \`main\`: title \`A dentist who sings\` (h1) aur paragraph \`Quietly, and only if you want it.\`
- \`footer\`: \`Call before nine\`` }, starter: '', test: 'return ck(["header~Plum Dentist","header nav a[href=\\"#team\\"]=Team","header nav a[href=\\"#prices\\"]=Prices","main*1","main h1=A dentist who sings","main p=Quietly, and only if you want it.","footer=Call before nine","!main footer"]);', solution: `<header>
  <b>Plum Dentist</b>
  <nav><a href="#team">Team</a> <a href="#prices">Prices</a></nav>
</header>
<main>
  <h1>A dentist who sings</h1>
  <p>Quietly, and only if you want it.</p>
</main>
<footer>Call before nine</footer>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`header\`: the name \`Kiln Street\` and a \`nav\` with the links \`Cups\` (to \`#cups\`) and \`Courses\` (to \`#courses\`)
- \`main\`: the title \`Make your own cup\` (h1) and the paragraph \`Two hours, some mud, a cup for life.\`
- \`footer\`: \`Saturday and Sunday\``, hi: `Page khaali hai. Ye banao:

- \`header\`: naam \`Kiln Street\` aur \`nav\` mein links \`Cups\` (\`#cups\` par) aur \`Courses\` (\`#courses\` par)
- \`main\`: title \`Make your own cup\` (h1) aur paragraph \`Two hours, some mud, a cup for life.\`
- \`footer\`: \`Saturday and Sunday\`` }, starter: '', test: 'return ck(["header~Kiln Street","header nav a[href=\\"#cups\\"]=Cups","header nav a[href=\\"#courses\\"]=Courses","main*1","main h1=Make your own cup","main p=Two hours, some mud, a cup for life.","footer=Saturday and Sunday","!main footer"]);', solution: `<header>
  <b>Kiln Street</b>
  <nav><a href="#cups">Cups</a> <a href="#courses">Courses</a></nav>
</header>
<main>
  <h1>Make your own cup</h1>
  <p>Two hours, some mud, a cup for life.</p>
</main>
<footer>Saturday and Sunday</footer>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** We are `Blue Ladder`. On top our name and two links, `Work` to `#work` and `Contact` to `#contact`. In the middle the big title `We paint high walls` and the paragraph `Up to forty metres, down to the last drop.`. At the foot `Insured, of course`. Use the right element for every part, blind people walk through the page with them.', hi: '**Message (dukaan jo kal khul rahi hai):** Hum hain `Blue Ladder`. Upar naam aur do links, `Work` `#work` par aur `Contact` `#contact` par. Beech mein bada title `We paint high walls` aur paragraph `Up to forty metres, down to the last drop.`. Neeche `Insured, of course`. Har hisse ka sahi element lagao, jo dekh nahi sakte wo inhi se page mein chalte hain.' }, starter: '', test: 'return ck(["header~Blue Ladder","header nav a[href=\\"#work\\"]=Work","header nav a[href=\\"#contact\\"]=Contact","main*1","main h1=We paint high walls","main p=Up to forty metres, down to the last drop.","footer=Insured, of course","!main footer"]);', solution: `<header>
  <b>Blue Ladder</b>
  <nav><a href="#work">Work</a> <a href="#contact">Contact</a></nav>
</header>
<main>
  <h1>We paint high walls</h1>
  <p>Up to forty metres, down to the last drop.</p>
</main>
<footer>Insured, of course</footer>` } },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** We are `Owl Post`. On top our name and two links, `Send` to `#send` and `Price` to `#price`. In the middle the big title `Letters by hand` and the paragraph `Written, folded, and brought to the door.`. At the foot `Before breakfast`. Use the right element for every part, blind people walk through the page with them.', hi: '**Message (Omar, aakhri minute par):** Hum hain `Owl Post`. Upar naam aur do links, `Send` `#send` par aur `Price` `#price` par. Beech mein bada title `Letters by hand` aur paragraph `Written, folded, and brought to the door.`. Neeche `Before breakfast`. Har hisse ka sahi element lagao, jo dekh nahi sakte wo inhi se page mein chalte hain.' }, starter: '', test: 'return ck(["header~Owl Post","header nav a[href=\\"#send\\"]=Send","header nav a[href=\\"#price\\"]=Price","main*1","main h1=Letters by hand","main p=Written, folded, and brought to the door.","footer=Before breakfast","!main footer"]);', solution: `<header>
  <b>Owl Post</b>
  <nav><a href="#send">Send</a> <a href="#price">Price</a></nav>
</header>
<main>
  <h1>Letters by hand</h1>
  <p>Written, folded, and brought to the door.</p>
</main>
<footer>Before breakfast</footer>` } },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** We are `Deep Forest FM`. On top our name and two links, `Shows` to `#shows` and `People` to `#people`. In the middle the big title `The radio with birds` and the paragraph `Nothing else before eight in the morning.`. At the foot `Do not call, just listen`. Use the right element for every part, blind people walk through the page with them.', hi: '**Message (chaalis bachchon wali teacher):** Hum hain `Deep Forest FM`. Upar naam aur do links, `Shows` `#shows` par aur `People` `#people` par. Beech mein bada title `The radio with birds` aur paragraph `Nothing else before eight in the morning.`. Neeche `Do not call, just listen`. Har hisse ka sahi element lagao, jo dekh nahi sakte wo inhi se page mein chalte hain.' }, starter: '', test: 'return ck(["header~Deep Forest FM","header nav a[href=\\"#shows\\"]=Shows","header nav a[href=\\"#people\\"]=People","main*1","main h1=The radio with birds","main p=Nothing else before eight in the morning.","footer=Do not call, just listen","!main footer"]);', solution: `<header>
  <b>Deep Forest FM</b>
  <nav><a href="#shows">Shows</a> <a href="#people">People</a></nav>
</header>
<main>
  <h1>The radio with birds</h1>
  <p>Nothing else before eight in the morning.</p>
</main>
<footer>Do not call, just listen</footer>` } },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** We are `Seven Steps`. On top our name and two links, `Dance` to `#dance` and `Dates` to `#dates`. In the middle the big title `Learn to dance in a kitchen` and the paragraph `Seven steps, any song, no mirror.`. At the foot `Goa and online`. Use the right element for every part, blind people walk through the page with them.', hi: '**Message (Asha, jo bread banati hai):** Hum hain `Seven Steps`. Upar naam aur do links, `Dance` `#dance` par aur `Dates` `#dates` par. Beech mein bada title `Learn to dance in a kitchen` aur paragraph `Seven steps, any song, no mirror.`. Neeche `Goa and online`. Har hisse ka sahi element lagao, jo dekh nahi sakte wo inhi se page mein chalte hain.' }, starter: '', test: 'return ck(["header~Seven Steps","header nav a[href=\\"#dance\\"]=Dance","header nav a[href=\\"#dates\\"]=Dates","main*1","main h1=Learn to dance in a kitchen","main p=Seven steps, any song, no mirror.","footer=Goa and online","!main footer"]);', solution: `<header>
  <b>Seven Steps</b>
  <nav><a href="#dance">Dance</a> <a href="#dates">Dates</a></nav>
</header>
<main>
  <h1>Learn to dance in a kitchen</h1>
  <p>Seven steps, any song, no mirror.</p>
</main>
<footer>Goa and online</footer>` } },
  ],
};
