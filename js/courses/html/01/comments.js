export default {
  id: 'comments',
  title: { en: 'Comments', hi: 'Comments' },
  blocks: [
    { en: `A **comment** is a note in the code. The browser skips it. It starts with \`<!--\` and ends with \`-->\`.

Use comments to

- remind yourself what a part is for,
- mark where a part begins and ends,
- switch a piece of code off for a while.`, hi: `**Comment** code mein likha ek note hai. Browser use chhod deta hai. Ye \`<!--\` se shuru aur \`-->\` par khatam hota hai.

Comments ka use:

- khud ko yaad dilana ki ye hissa kis liye hai,
- batana ki hissa kahan shuru aur kahan khatam hota hai,
- code ka tukda thodi der ke liye band karna.` },
    { title: { en: 'Notes that nobody sees on the page', hi: 'Notes jo page par nahi dikhte' }, code: `<!-- Main heading of the shop -->
<h1>Toy shop</h1>

<!-- TODO: add the prices tomorrow -->
<p>We sell wooden toys.</p>

<p>Open <!-- until 8 in summer --> every day.</p>` },
    { how: { en: `1. The first comment explains the next line.
2. \`TODO\` is a common word for work that is still open.
3. A comment may even stand in the middle of a sentence.`, hi: `1. Pehla comment agli line ko samjhata hai.
2. \`TODO\` baaki kaam ke liye use hone wala aam shabd hai.
3. Comment vaakya ke beech mein bhi aa sakta hai.` } },
    { title: { en: 'Switch code off', hi: 'Code band karo' }, code: `<h2>Menu</h2>
<p>Idli 40</p>
<!--
<p>Mango shake 60</p>
<p>Only in summer!</p>
-->
<p>Dosa 70</p>` },
    { how: { en: `1. The comment covers two whole lines. They are still in the file, but not on the page.
2. In summer you take away \`<!--\` and \`-->\` and they are back.`, hi: `1. Comment do poori lines ko dhakta hai. Woh file mein hain, par page par nahi.
2. Garmi mein \`<!--\` aur \`-->\` hatao aur woh wapas aa jaayengi.` } },
    { warn: { en: `Comments are not secret. Everybody can read them with "View page source". Never write a password in a comment. And a comment can't stand inside another comment: the first \`-->\` ends it.`, hi: 'Comments secret nahi hote. Koi bhi "View page source" se padh sakta hai. Comment mein password kabhi mat likho. Aur ek comment ke andar doosra comment nahi aata: pehla `-->` use khatam kar deta hai.' } },
    { quiz: [{ q: { en: '? Which one is a correct comment?', hi: 'Sahi comment kaunsa hai?' }, options: ['`// note`', '`<!- note ->`', '`<!-- note -->`', '`# note`'], answer: 2, why: { en: 'An exclamation mark and two hyphens open it, two hyphens and `>` close it.', hi: 'Exclamation mark aur do hyphen se khulta hai, do hyphen aur `>` se band hota hai.' } }, { q: { en: '? Who can read your HTML comments?', hi: 'Tumhare HTML comments kaun padh sakta hai?' }, options: [{ en: 'Only you', hi: 'Sirf tum' }, { en: 'Everybody who opens the page source', hi: 'Jo bhi page source khole' }, { en: 'Only the server', hi: 'Sirf server' }, { en: 'Nobody', hi: 'Koi nahi' }], answer: 1, why: { en: 'The comment is sent to the browser with the page.', hi: 'Comment page ke saath browser tak jaata hai.' } }, { q: { en: '? What does the page show for `<p>One</p><!-- <p>Two</p> --><p>Three</p>`?', hi: '`<p>One</p><!-- <p>Two</p> --><p>Three</p>` se page par kya dikhta hai?' }, options: ['One Two Three', 'One Three', 'Two', { en: 'Nothing', hi: 'Kuch nahi' }], answer: 1, why: { en: 'The second paragraph stands inside a comment.', hi: 'Doosra paragraph comment ke andar hai.' } }] },
    { exercise: { task: { en: 'Write the comment `Shop address` and below it the paragraph `21 Hill Street`.', hi: 'Comment `Shop address` likho aur uske neeche paragraph `21 Hill Street`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003c!-- Shop address -->\\n\\u003cp>21 Hill Street\\u003c/p>") && ck([["src:/\\u003c!--\\\\s*Shop address\\\\s*-->/i","Write the comment: \\u003c!-- Shop address -->","Comment likho: \\u003c!-- Shop address -->"]]);', solution: `<!-- Shop address -->
<p>21 Hill Street</p>` } },
    { exercise: { task: { en: `Switch the second paragraph off with a comment. Don't delete it.`, hi: 'Doosre paragraph ko comment se band karo. Delete mat karo.' }, starter: `<p>Monday to Friday</p>
<p>Also on Sunday</p>`, test: 'return same("\\u003cp>Monday to Friday\\u003c/p>\\n\\u003c!-- \\u003cp>Also on Sunday\\u003c/p> -->") && ck([["src:/\\u003c!--[\\\\s\\\\S]*Also on Sunday[\\\\s\\\\S]*-->/","The line about Sunday must stay in the code, inside a comment.","Sunday wali line code mein comment ke andar rehni chahiye."]]);', solution: `<p>Monday to Friday</p>
<!-- <p>Also on Sunday</p> -->` } },
    { exercise: { task: { en: 'The comment was never closed, so the page is empty. Repair it.', hi: 'Comment band nahi hua, isliye page khaali hai. Theek karo.' }, starter: `<!-- Welcome text
<h1>Welcome</h1>
<p>Come in!</p>`, test: 'return same("\\u003c!-- Welcome text -->\\n\\u003ch1>Welcome\\u003c/h1>\\n\\u003cp>Come in!\\u003c/p>");', solution: `<!-- Welcome text -->
<h1>Welcome</h1>
<p>Come in!</p>` } },
    { exercise: { task: { en: 'The discount is back. Switch the hidden line on again.', hi: 'Discount wapas aa gaya. Chhupi line phir se chalu karo.' }, starter: `<h2>Shoes</h2>
<!-- <p>10% off this week</p> -->`, test: 'return same("\\u003ch2>Shoes\\u003c/h2>\\n\\u003cp>10% off this week\\u003c/p>");', solution: `<h2>Shoes</h2>
<p>10% off this week</p>` } },
    { exercise: { task: { en: 'The note is visible on the page. Turn the first line into a comment.', hi: 'Note page par dikh raha hai. Pehli line ko comment banao.' }, starter: `Remember: ask Papa for the photo
<h1>Family</h1>`, test: 'return same("\\u003c!-- Remember: ask Papa for the photo -->\\n\\u003ch1>Family\\u003c/h1>") && ck([["src:/\\u003c!--[\\\\s\\\\S]*ask Papa[\\\\s\\\\S]*-->/","Keep the note, but inside a comment.","Note rakho, par comment ke andar."]]);', solution: `<!-- Remember: ask Papa for the photo -->
<h1>Family</h1>` } },
    { exercise: { task: { en: 'Hide only the words ` (not on Friday)` in the middle of the sentence with a comment. The page should show `Free lunch for all.`', hi: 'Vaakya ke beech ke shabd `(not on Friday)` ko comment se chhupao. Page par `Free lunch for all.` dikhna chahiye.' }, starter: '<p>Free lunch (not on Friday) for all.</p>', test: `return ck(["src:/\\u003c!--\\\\s*\\\\(not on Friday\\\\)\\\\s*-->/",["js:doc.querySelector('p').textContent.replace(/\\\\s+/g, ' ').trim() === 'Free lunch for all.'","The page should show: Free lunch for all.","Page par dikhna chahiye: Free lunch for all."]]);`, solution: '<p>Free lunch <!-- (not on Friday) -->for all.</p>' } },
    { exercise: { task: { en: 'One comment stands inside another one, and `-->` appears on the page. Make one single comment of it, with both notes. The page shows only the heading.', hi: 'Ek comment doosre ke andar hai, aur page par `-->` dikhta hai. Dono notes ka ek hi comment banao. Page par sirf heading dikhe.' }, starter: `<!-- Old menu <!-- from 2019 --> do not use -->
<h1>New menu</h1>`, test: 'return same("\\u003c!-- Old menu from 2019 do not use -->\\n\\u003ch1>New menu\\u003c/h1>");', solution: `<!-- Old menu from 2019 do not use -->
<h1>New menu</h1>` } },
    { exercise: { task: { en: 'Mark the parts of this page with comments: `header starts` before the `h1` and `footer starts` before the last paragraph.', hi: 'Is page ke hisson par comments lagao: `h1` se pehle `header starts` aur aakhri paragraph se pehle `footer starts`.' }, starter: `<h1>Travel club</h1>
<p>We walk every Sunday.</p>
<p>Mail us any time.</p>`, test: 'return same("\\u003c!-- header starts -->\\n\\u003ch1>Travel club\\u003c/h1>\\n\\u003cp>We walk every Sunday.\\u003c/p>\\n\\u003c!-- footer starts -->\\n\\u003cp>Mail us any time.\\u003c/p>") && ck([["src:/\\u003c!--\\\\s*header starts\\\\s*-->\\\\s*\\u003ch1>/i","The comment \\"header starts\\" must stand right before \\u003ch1>.","Comment \\"header starts\\" \\u003ch1> se theek pehle hona chahiye."],["src:/\\u003c!--\\\\s*footer starts\\\\s*-->\\\\s*\\u003cp>Mail/i","The comment \\"footer starts\\" must stand right before the last paragraph.","Comment \\"footer starts\\" aakhri paragraph se theek pehle hona chahiye."]]);', solution: `<!-- header starts -->
<h1>Travel club</h1>
<p>We walk every Sunday.</p>
<!-- footer starts -->
<p>Mail us any time.</p>` } },
  ],
};
