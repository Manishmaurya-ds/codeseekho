export default {
  id: 'headings',
  title: { en: 'Headings h1 to h6', hi: 'Headings h1 se h6' },
  blocks: [
    { en: 'There are six levels of headings. `<h1>` is the most important, `<h6>` the least. Headings are like the chapter list of a book: people and search engines look at them first to see what a page is about.', hi: 'Headings ke chhah level hote hain. `<h1>` sabse zaroori, `<h6>` sabse kam. Headings kitaab ki chapter list jaisi hain: log aur search engine sabse pehle inhe dekhte hain ki page kis baare mein hai.' },
    { title: { en: 'All six levels', hi: 'Saare chhah level' }, code: `<h1>Heading level 1</h1>
<h2>Heading level 2</h2>
<h3>Heading level 3</h3>
<h4>Heading level 4</h4>
<h5>Heading level 5</h5>
<h6>Heading level 6</h6>` },
    { how: { en: 'Each level is a bit smaller. All are bold, and each starts on a new line with space around it.', hi: 'Har level thoda chhota hota hai. Sab bold hain, aur har ek nayi line se aas-paas jagah chhodkar shuru hota hai.' } },
    { h: { en: 'The rules of good headings', hi: 'Achhi headings ke niyam' } },
    { en: `1. One \`<h1>\` per page: the topic of the whole page.
2. \`<h2>\` for the main parts, \`<h3>\` for parts inside an \`<h2>\`, and so on.
3. Don't skip a level on the way down: after \`<h2>\` comes \`<h3>\`, not \`<h4>\`.
4. Never choose a heading because of its size. Size is the job of CSS.`, hi: `1. Ek page par ek \`<h1>\`: poore page ka topic.
2. \`<h2>\` main hisson ke liye, \`<h3>\` \`<h2>\` ke andar ke hisson ke liye, aur aise hi aage.
3. Neeche jaate waqt level mat chhodo: \`<h2>\` ke baad \`<h3>\` aata hai, \`<h4>\` nahi.
4. Size dekhkar heading kabhi mat chuno. Size CSS ka kaam hai.` },
    { title: { en: 'The headings of a recipe', hi: 'Ek recipe ki headings' }, code: `<h1>Aloo paratha</h1>
<h2>Ingredients</h2>
<h3>For the dough</h3>
<p>Wheat flour, water, salt</p>
<h3>For the filling</h3>
<p>Potatoes, chilli, coriander</p>
<h2>Method</h2>
<p>Fill the dough, roll it flat and fry it.</p>` },
    { how: { en: `1. \`h1\` is the name of the dish: the whole page is about it.
2. \`Ingredients\` and \`Method\` are the two main parts: \`h2\`.
3. \`For the dough\` and \`For the filling\` belong to \`Ingredients\`: \`h3\`.
4. \`Method\` goes back up to \`h2\`. Going up may skip levels, going down may not.`, hi: `1. \`h1\` dish ka naam hai: poora page isi par hai.
2. \`Ingredients\` aur \`Method\` do main hisse hain: \`h2\`.
3. \`For the dough\` aur \`For the filling\` \`Ingredients\` ke andar hain: \`h3\`.
4. \`Method\` wapas \`h2\` par aata hai. Upar jaate waqt level chhoot sakta hai, neeche jaate waqt nahi.` } },
    { tip: { en: `Somebody who can't see the page uses a screen reader. With one key it jumps from heading to heading. If you write a bold paragraph instead of a heading, that person can't find it.`, hi: 'Jo log page dekh nahi sakte woh screen reader use karte hain. Ek key se woh ek heading se doosri par jaata hai. Agar heading ki jagah bold paragraph likhoge, toh unhe woh nahi milega.' } },
    { quiz: [{ q: { en: '? How many `h1` should a page have?', hi: 'Ek page par kitne `h1` hone chahiye?' }, options: [{ en: 'One', hi: 'Ek' }, { en: 'Six', hi: 'Chhah' }, { en: 'One for each paragraph', hi: 'Har paragraph ke liye ek' }, { en: 'None', hi: 'Ek bhi nahi' }], answer: 0, why: { en: 'The `h1` is the topic of the page, and a page has one topic.', hi: '`h1` page ka topic hai, aur page ka ek hi topic hota hai.' } }, { q: { en: '? Which heading comes after `h2` for a part inside it?', hi: '`h2` ke andar ke hisse ke liye kaunsi heading aati hai?' }, options: ['`h1`', '`h3`', '`h4`', '`h6`'], answer: 1, why: { en: 'Go down one level at a time.', hi: 'Neeche ek-ek level jao.' } }, { q: { en: '? You want small text in the footer. Is `<h6>` a good idea?', hi: 'Footer mein chhota text chahiye. Kya `<h6>` theek hai?' }, options: [{ en: 'Yes, it is the smallest', hi: 'Haan, sabse chhota hai' }, { en: 'No, a heading is for a title, not for a size', hi: 'Nahi, heading title ke liye hoti hai, size ke liye nahi' }, { en: 'Yes, but only once', hi: 'Haan, par ek hi baar' }, { en: 'Only on phones', hi: 'Sirf phone par' }], answer: 1, why: { en: 'Use `<p>` or `<small>` and set the size with CSS.', hi: '`<p>` ya `<small>` lo aur size CSS se do.' } }] },
    { exercise: { task: { en: 'Write headings of level 1, 2 and 3 with the texts `Animals`, `Birds` and `Parrots`.', hi: 'Level 1, 2 aur 3 ki headings likho: `Animals`, `Birds` aur `Parrots`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1>Animals\\u003c/h1>\\n\\u003ch2>Birds\\u003c/h2>\\n\\u003ch3>Parrots\\u003c/h3>");', solution: `<h1>Animals</h1>
<h2>Birds</h2>
<h3>Parrots</h3>` } },
    { exercise: { task: { en: 'The level after `h2` was skipped. Repair the heading `Tickets`.', hi: '`h2` ke baad ek level chhoot gaya. `Tickets` heading theek karo.' }, starter: `<h1>Zoo</h1>
<h2>Your visit</h2>
<h4>Tickets</h4>
<p>Adults 100, children 40</p>`, test: 'return same("\\u003ch1>Zoo\\u003c/h1>\\n\\u003ch2>Your visit\\u003c/h2>\\n\\u003ch3>Tickets\\u003c/h3>\\n\\u003cp>Adults 100, children 40\\u003c/p>");', solution: `<h1>Zoo</h1>
<h2>Your visit</h2>
<h3>Tickets</h3>
<p>Adults 100, children 40</p>` } },
    { exercise: { task: { en: 'This page has two `h1`. `Football` is the topic. Make `Rules` a part of it.', hi: 'Is page par do `h1` hain. Topic `Football` hai. `Rules` ko uska hissa banao.' }, starter: `<h1>Football</h1>
<p>Eleven players in each team.</p>
<h1>Rules</h1>
<p>Only the goalkeeper may use the hands.</p>`, test: 'return same("\\u003ch1>Football\\u003c/h1>\\n\\u003cp>Eleven players in each team.\\u003c/p>\\n\\u003ch2>Rules\\u003c/h2>\\n\\u003cp>Only the goalkeeper may use the hands.\\u003c/p>");', solution: `<h1>Football</h1>
<p>Eleven players in each team.</p>
<h2>Rules</h2>
<p>Only the goalkeeper may use the hands.</p>` } },
    { exercise: { task: { en: 'Build the headings of a school page: `Green Valley School` is the topic, `Classes` and `Sports` are main parts, and `Hockey` and `Chess` belong to `Sports`. Write only headings.', hi: 'School page ki headings banao: `Green Valley School` topic hai, `Classes` aur `Sports` main hisse hain, aur `Hockey` aur `Chess` `Sports` ke andar hain. Sirf headings likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1>Green Valley School\\u003c/h1>\\n\\u003ch2>Classes\\u003c/h2>\\n\\u003ch2>Sports\\u003c/h2>\\n\\u003ch3>Hockey\\u003c/h3>\\n\\u003ch3>Chess\\u003c/h3>");', solution: `<h1>Green Valley School</h1>
<h2>Classes</h2>
<h2>Sports</h2>
<h3>Hockey</h3>
<h3>Chess</h3>` } },
    { exercise: { task: { en: 'These paragraphs are really headings. `Solar system` is the topic, the planets are main parts. Use the right tags.', hi: 'Ye paragraph asal mein headings hain. `Solar system` topic hai, planets main hisse hain. Sahi tags lagao.' }, starter: `<p><strong>Solar system</strong></p>
<p><strong>Mars</strong></p>
<p>The red planet.</p>
<p><strong>Saturn</strong></p>
<p>The planet with rings.</p>`, test: 'return same("\\u003ch1>Solar system\\u003c/h1>\\n\\u003ch2>Mars\\u003c/h2>\\n\\u003cp>The red planet.\\u003c/p>\\n\\u003ch2>Saturn\\u003c/h2>\\n\\u003cp>The planet with rings.\\u003c/p>");', solution: `<h1>Solar system</h1>
<h2>Mars</h2>
<p>The red planet.</p>
<h2>Saturn</h2>
<p>The planet with rings.</p>` } },
    { exercise: { task: { en: `The opening and closing tags don't match. Repair the headings: \`Computer\` is level 1, \`Keyboard\` level 2, \`Mouse\` level 2.`, hi: 'Opening aur closing tags alag hain. Headings theek karo: `Computer` level 1, `Keyboard` level 2, `Mouse` level 2.' }, starter: `<h1>Computer</h2>
<h2>Keyboard</h1>
<h2>Mouse</h3>`, test: 'return same("\\u003ch1>Computer\\u003c/h1>\\n\\u003ch2>Keyboard\\u003c/h2>\\n\\u003ch2>Mouse\\u003c/h2>");', solution: `<h1>Computer</h1>
<h2>Keyboard</h2>
<h2>Mouse</h2>` } },
    { exercise: { task: { en: 'Somebody used `h5` for a normal sentence because it is small. Make it a paragraph.', hi: 'Kisi ne chhota dikhne ke liye normal vaakya mein `h5` lagaya. Use paragraph banao.' }, starter: `<h1>Gym</h1>
<h5>Bring your own towel.</h5>`, test: 'return same("\\u003ch1>Gym\\u003c/h1>\\n\\u003cp>Bring your own towel.\\u003c/p>");', solution: `<h1>Gym</h1>
<p>Bring your own towel.</p>` } },
    { exercise: { task: { en: 'Write a page about a book: `h1` with the name of the book, two `h2` (`Story` and `Characters`), a paragraph below each `h2`, and below `Characters` at least two `h3` with names.', hi: 'Ek kitaab par page likho: `h1` mein kitaab ka naam, do `h2` (`Story` aur `Characters`), har `h2` ke neeche ek paragraph, aur `Characters` ke neeche kam se kam do `h3` naamon ke saath.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["h1*1","h2*2","h2=Story","h2=Characters","h2 + p*2+","h3*2+"]);', solution: `<h1>The Lost Kite</h1>
<h2>Story</h2>
<p>A kite flies from town to town.</p>
<h2>Characters</h2>
<p>Three friends follow it.</p>
<h3>Meena</h3>
<h3>Arjun</h3>` } },
    { exercise: { task: { en: 'Give this news page a correct outline: topic `City news`; main parts `Roads` and `Water`; `New flyover` belongs to `Roads`; `Tank cleaning` belongs to `Water`. Only change the tags.', hi: 'Is news page ko sahi outline do: topic `City news`; main hisse `Roads` aur `Water`; `New flyover` `Roads` ke andar; `Tank cleaning` `Water` ke andar. Sirf tags badlo.' }, starter: `<h3>City news</h3>
<h1>Roads</h1>
<h1>New flyover</h1>
<h2>Water</h2>
<h6>Tank cleaning</h6>`, test: 'return same("\\u003ch1>City news\\u003c/h1>\\n\\u003ch2>Roads\\u003c/h2>\\n\\u003ch3>New flyover\\u003c/h3>\\n\\u003ch2>Water\\u003c/h2>\\n\\u003ch3>Tank cleaning\\u003c/h3>");', solution: `<h1>City news</h1>
<h2>Roads</h2>
<h3>New flyover</h3>
<h2>Water</h2>
<h3>Tank cleaning</h3>` } },
  ],
};
