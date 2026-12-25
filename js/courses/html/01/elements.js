export default {
  id: 'elements',
  title: { en: 'Elements and nesting', hi: 'Elements aur nesting' },
  blocks: [
    { en: `An **element** is everything from the opening tag to the closing tag:

\`<p>\` + \`Hello\` + \`</p>\` = one paragraph element

Elements may stand **inside** other elements. This is called **nesting**. The outer element is the **parent**, the inner one is the **child**. A whole page is one big tree of parents and children.`, hi: `**Element** opening tag se closing tag tak sab kuch hota hai:

\`<p>\` + \`Hello\` + \`</p>\` = ek paragraph element

Elements doosre elements ke **andar** aa sakte hain. Ise **nesting** kehte hain. Bahar wala element **parent**, andar wala **child**. Poora page parents aur children ka ek bada ped hai.` },
    { title: { en: 'A strong word inside a paragraph', hi: 'Paragraph ke andar ek khaas shabd' }, code: `<p>This road is <strong>closed</strong> today.</p>
<p>Take the <em>old</em> bridge.</p>` },
    { how: { en: `1. \`<strong>\` stands inside \`<p>\`. It marks an important word, and browsers show it bold.
2. \`<em>\` marks a word you stress when you speak, and browsers show it in italics.
3. The inner element closes **before** the outer one: \`</strong>\` first, \`</p>\` last.`, hi: `1. \`<strong>\` \`<p>\` ke andar hai. Ye zaroori shabd par nishaan hai, browser ise bold dikhata hai.
2. \`<em>\` us shabd par nishaan hai jis par bolte waqt zor dete ho, browser ise tirchha dikhata hai.
3. Andar wala element bahar wale se **pehle** band hota hai: pehle \`</strong>\`, phir \`</p>\`.` } },
    { warn: { en: 'Boxes must not overlap. `<p><strong>closed</p></strong>` is wrong. Think of a box in a box: you close the small one first.', hi: 'Dabbe ek-doosre ko kaat nahi sakte. `<p><strong>closed</p></strong>` galat hai. Dabbe ke andar dabba socho: pehle chhota band karo.' } },
    { h: { en: 'Empty elements', hi: 'Khaali elements' } },
    { en: `Some elements have no content, so they have no closing tag. They are called **void elements**. You will use these often:

- \`<br>\` a new line
- \`<hr>\` a dividing line
- \`<img>\` a picture
- \`<input>\` a form field
- \`<meta>\` information in the head
- \`<link>\` a link to a style file or an icon

You may see \`<br />\` in old code. It means the same. We write \`<br>\`.`, hi: `Kuch elements mein content nahi hota, isliye unka closing tag bhi nahi hota. Inhe **void elements** kehte hain. Ye baar-baar kaam aayenge:

- \`<br>\` nayi line
- \`<hr>\` baantne wali line
- \`<img>\` picture
- \`<input>\` form ka field
- \`<meta>\` head mein jaankari
- \`<link>\` style file ya icon ka link

Purane code mein \`<br />\` dikh sakta hai. Matlab wahi hai. Hum \`<br>\` likhte hain.` },
    { title: { en: 'Void elements at work', hi: 'Void elements kaam karte hue' }, code: `<h2>Address</h2>
<p>12 Lake Road<br>Udaipur<br>Rajasthan</p>
<hr>
<p>Call before you come.</p>` },
    { how: { en: `1. Each \`<br>\` starts a new line inside the same paragraph.
2. \`<hr>\` draws a line: a new topic begins.`, hi: `1. Har \`<br>\` usi paragraph mein nayi line shuru karta hai.
2. \`<hr>\` ek line kheenchta hai: naya topic shuru.` } },
    { h: { en: 'Capital letters and forgotten tags', hi: 'Bade akshar aur bhoole hue tags' } },
    { en: `\`<P>\` and \`<p>\` mean the same, but everybody writes small letters. Do the same.

If you forget \`</p>\`, the browser closes the paragraph for you at the next \`<p>\`. With other elements it goes wrong: a forgotten \`</strong>\` makes the rest of the page bold. So always close your tags.`, hi: `\`<P>\` aur \`<p>\` ka matlab ek hi hai, par sab chhote akshar likhte hain. Tum bhi wahi karo.

Agar \`</p>\` bhool gaye toh browser agle \`<p>\` par paragraph khud band kar deta hai. Doosre elements mein gadbad hoti hai: \`</strong>\` bhoolne par baaki poora page bold ho jaata hai. Isliye tags hamesha band karo.` },
    { title: { en: 'See what a forgotten tag does', hi: 'Dekho tag bhoolne se kya hota hai' }, code: `<p>Our shop is <strong>open today.</p>
<p>Why is this line bold too?</p>` },
    { how: { en: `1. \`<strong>\` was never closed.
2. The browser carries the bold style into the next paragraph. Add \`</strong>\` after \`open\` and run it again.`, hi: `1. \`<strong>\` band hi nahi hua.
2. Browser bold style ko agle paragraph mein bhi le jaata hai. \`open\` ke baad \`</strong>\` lagao aur phir se run karo.` } },
    { quiz: [{ q: { en: '? What is an element?', hi: 'Element kya hota hai?' }, options: [{ en: 'Only the opening tag', hi: 'Sirf opening tag' }, { en: 'Only the text', hi: 'Sirf text' }, { en: 'Opening tag, content and closing tag together', hi: 'Opening tag, content aur closing tag milkar' }, { en: 'A file', hi: 'Ek file' }], answer: 2, why: { en: 'The tags are the ends, the element is the whole thing.', hi: 'Tags kinaare hain, element poori cheez hai.' } }, { q: { en: '? Which nesting is right?', hi: 'Kaunsi nesting sahi hai?' }, options: ['`<p><em>now</p></em>`', '`<p><em>now</em></p>`', '`<em><p>now</em></p>`', '`<p><em>now</p>`'], answer: 1, why: { en: 'The element that opened last closes first.', hi: 'Jo element sabse baad mein khula, woh sabse pehle band hota hai.' } }, { q: { en: '? Which elements have no closing tag? Choose all.', hi: 'Kin elements ka closing tag nahi hota? Sab chuno.' }, options: ['`<br>`', '`<p>`', '`<img>`', '`<hr>`', '`<strong>`'], answer: [0, 2, 3], why: { en: `\`br\`, \`img\` and \`hr\` are void elements: they can't hold content.`, hi: '`br`, `img` aur `hr` void elements hain: inmein content nahi aa sakta.' } }, { q: { en: '? In `<p>Hi <em>you</em></p>`, what is the parent of `em`?', hi: '`<p>Hi <em>you</em></p>` mein `em` ka parent kaun hai?' }, options: ['`p`', '`Hi`', '`you`', { en: 'There is none', hi: 'Koi nahi' }], answer: 0, why: { en: '`em` stands directly inside `p`.', hi: '`em` seedha `p` ke andar hai.' } }] },
    { exercise: { task: { en: 'Write the paragraph `Please wear a helmet.` and mark `helmet` with `strong`.', hi: '`Please wear a helmet.` paragraph likho aur `helmet` par `strong` lagao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Please wear a \\u003cstrong>helmet\\u003c/strong>.\\u003c/p>");', solution: '<p>Please wear a <strong>helmet</strong>.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `I really like this song.` and mark `really` with `em`.', hi: '`I really like this song.` paragraph likho aur `really` par `em` lagao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>I \\u003cem>really\\u003c/em> like this song.\\u003c/p>");', solution: '<p>I <em>really</em> like this song.</p>' } },
    { exercise: { task: { en: 'The tags overlap. Put them in the right order.', hi: 'Tags ek-doosre ko kaat rahe hain. Sahi order mein lagao.' }, starter: '<p>The exam starts <strong>at nine</p></strong>', test: 'return same("\\u003cp>The exam starts \\u003cstrong>at nine\\u003c/strong>\\u003c/p>");', solution: '<p>The exam starts <strong>at nine</strong></p>' } },
    { exercise: { task: { en: 'Write one paragraph with three lines: `Ravi Kumar`, `5 Station Road` and `Patna`. Use `br` between the lines.', hi: 'Teen lines wala ek paragraph likho: `Ravi Kumar`, `5 Station Road` aur `Patna`. Lines ke beech `br` lagao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Ravi Kumar\\u003cbr>5 Station Road\\u003cbr>Patna\\u003c/p>");', solution: '<p>Ravi Kumar<br>5 Station Road<br>Patna</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Part one is over.`, a dividing line, and the paragraph `Part two begins.`', hi: '`Part one is over.` paragraph, ek baantne wali line, aur `Part two begins.` paragraph likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Part one is over.\\u003c/p>\\n\\u003chr>\\n\\u003cp>Part two begins.\\u003c/p>");', solution: `<p>Part one is over.</p>
<hr>
<p>Part two begins.</p>` } },
    { exercise: { task: { en: 'Somebody closed void elements. Take the wrong closing tags away.', hi: 'Kisi ne void elements ko band kar diya hai. Galat closing tags hatao.' }, starter: `<p>Red<br></br>Green</p>
<hr></hr>
<p>Blue</p>`, test: 'return same("\\u003cp>Red\\u003cbr>Green\\u003c/p>\\n\\u003chr>\\n\\u003cp>Blue\\u003c/p>");', solution: `<p>Red<br>Green</p>
<hr>
<p>Blue</p>` } },
    { exercise: { task: { en: 'The whole page turned bold. Close the tag right after `free`.', hi: 'Poora page bold ho gaya. `free` ke turant baad tag band karo.' }, starter: `<p>Entry is <strong>free for children.</p>
<p>Adults pay 50 rupees.</p>`, test: 'return same("\\u003cp>Entry is \\u003cstrong>free\\u003c/strong> for children.\\u003c/p>\\n\\u003cp>Adults pay 50 rupees.\\u003c/p>");', solution: `<p>Entry is <strong>free</strong> for children.</p>
<p>Adults pay 50 rupees.</p>` } },
    { exercise: { task: { en: 'Write `h1` `Weather today` and mark `today` with `em` inside the heading.', hi: '`h1` `Weather today` likho aur heading ke andar `today` par `em` lagao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1>Weather \\u003cem>today\\u003c/em>\\u003c/h1>");', solution: '<h1>Weather <em>today</em></h1>' } },
    { exercise: { task: { en: 'Nest two elements: the paragraph `Do not touch the wire!` has `Do not touch` in `strong`, and inside it `not` in `em`.', hi: 'Do elements andar-andar daalo: `Do not touch the wire!` paragraph mein `Do not touch` `strong` mein ho, aur uske andar `not` `em` mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cstrong>Do \\u003cem>not\\u003c/em> touch\\u003c/strong> the wire!\\u003c/p>");', solution: '<p><strong>Do <em>not</em> touch</strong> the wire!</p>' } },
    { exercise: { task: { en: 'Change all tags to small letters.', hi: 'Saare tags chhote aksharon mein karo.' }, starter: `<H1>Museum</H1>
<P>Closed on <STRONG>Monday</STRONG>.</P>`, test: 'return same("\\u003ch1>Museum\\u003c/h1>\\n\\u003cp>Closed on \\u003cstrong>Monday\\u003c/strong>.\\u003c/p>") && ck([["!src:/\\u003c\\\\/?[A-Z]/","There is still a tag with capital letters.","Abhi bhi ek tag bade aksharon mein hai."]]);', solution: `<h1>Museum</h1>
<p>Closed on <strong>Monday</strong>.</p>` } },
    { exercise: { task: { en: 'Find the three mistakes and repair them. The heading should be `Festival`, and `lights` is `strong`.', hi: 'Teen galtiyan dhoondho aur theek karo. Heading `Festival` honi chahiye, aur `lights` `strong` hai.' }, starter: `<h1>Festival<h1>
<p>We put <strong>lights<strong> in every window.`, test: 'return same("\\u003ch1>Festival\\u003c/h1>\\n\\u003cp>We put \\u003cstrong>lights\\u003c/strong> in every window.\\u003c/p>");', solution: `<h1>Festival</h1>
<p>We put <strong>lights</strong> in every window.</p>` } },
    { exercise: { task: { en: 'Write a poem of your own with two verses: two paragraphs, each with at least three lines (at least two `br` in each).', hi: 'Apni ek kavita do hisson mein likho: do paragraph, har ek mein kam se kam teen lines (har ek mein kam se kam do `br`).' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["p*2+",["js:[...doc.querySelectorAll('p')].slice(0, 2).every((e) => e.querySelectorAll('br').length >= 2)","Each of the two paragraphs needs at least two \\u003cbr>.","Dono paragraph mein kam se kam do \\u003cbr> chahiye."]]);`, solution: `<p>Rain on the roof<br>tea on the stove<br>and nobody goes out</p>
<p>Clouds move on<br>the road is a mirror<br>children jump in</p>` } },
  ],
};
