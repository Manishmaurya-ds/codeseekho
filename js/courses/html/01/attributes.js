export default {
  id: 'attributes',
  title: { en: 'Attributes', hi: 'Attributes' },
  blocks: [
    { en: `An **attribute** gives an element extra information. It stands in the opening tag, after the name:

\`<a href="menu.html">Our menu</a>\`

- \`href\` is the **name** of the attribute.
- \`menu.html\` is its **value**. The value stands in quotes.
- Between name and value there is \`=\` without spaces.`, hi: `**Attribute** element ko extra jaankari deta hai. Ye opening tag mein, naam ke baad aata hai:

\`<a href="menu.html">Our menu</a>\`

- \`href\` attribute ka **naam** hai.
- \`menu.html\` uski **value** hai. Value quotes mein hoti hai.
- Naam aur value ke beech \`=\` hota hai, bina space ke.` },
    { title: { en: 'Attributes you will use every day', hi: 'Roz kaam aane wale attributes' }, code: `<p title="A dish from Gujarat">Dhokla</p>
<p lang="hi">स्वागत है</p>
<a href="https://example.com">Visit the example site</a>
<br>
<img src="pics/mango.svg" alt="A ripe mango" width="120" height="90">` },
    { how: { en: `1. \`title\` shows a small text when the mouse rests on the word.
2. \`lang\` marks a piece of text in another language.
3. \`href\` is the address the link opens.
4. \`src\` says where the picture is, \`alt\` describes it in words, \`width\` and \`height\` are its size in pixels. One element can have several attributes, with a space between them. Their order does not matter.`, hi: `1. \`title\` mouse shabd par rokne par chhota text dikhata hai.
2. \`lang\` doosri bhasha ke text par nishaan lagata hai.
3. \`href\` woh address hai jo link kholta hai.
4. \`src\` batata hai picture kahan hai, \`alt\` use shabdon mein batata hai, \`width\` aur \`height\` pixels mein size hain. Ek element mein kai attributes ho sakte hain, beech mein space. Order se farq nahi padta.` } },
    { h: { en: 'Quotes', hi: 'Quotes' } },
    { en: `Always write the value in quotes. Without quotes a value ends at the first space, so \`title=A dish\` gives only \`A\`.

Use double quotes. If the value itself has a double quote in it, use single quotes outside: \`title='The "Golden" Temple'\`.`, hi: `Value hamesha quotes mein likho. Bina quotes ke value pehle space par khatam ho jaati hai, isliye \`title=A dish\` se sirf \`A\` milta hai.

Double quotes use karo. Agar value ke andar hi double quote hai, toh bahar single quotes lagao: \`title='The "Golden" Temple'\`.` },
    { h: { en: 'Attributes without a value', hi: 'Bina value ke attributes' } },
    { en: 'Some attributes are like a switch: they are there or they are not. They are called **boolean attributes**. `hidden` hides an element, `disabled` switches a button off, `checked` ticks a box.', hi: 'Kuch attributes switch jaise hote hain: ya toh hain ya nahi hain. Inhe **boolean attributes** kehte hain. `hidden` element ko chhupata hai, `disabled` button ko band karta hai, `checked` box par tick lagata hai.' },
    { title: { en: 'Switches', hi: 'Switch' }, code: `<button>Pay</button>
<button disabled>Sold out</button>
<p hidden>You can't see me.</p>
<p>You can see me.</p>` },
    { how: { en: `1. The second button is grey, and a click does nothing.
2. The first paragraph is in the code but not on the page.
3. \`disabled="false"\` would still switch the button off! Only removing the word switches it on.`, hi: `1. Doosra button grey hai, click se kuch nahi hota.
2. Pehla paragraph code mein hai par page par nahi.
3. \`disabled="false"\` se bhi button band hi rahega! Shabd hatane par hi button chalu hota hai.` } },
    { quiz: [{ q: { en: '? In `<a href="shop.html">Shop</a>`, what is `href`?', hi: '`<a href="shop.html">Shop</a>` mein `href` kya hai?' }, options: [{ en: 'The tag', hi: 'Tag' }, { en: 'The name of an attribute', hi: 'Attribute ka naam' }, { en: 'The content', hi: 'Content' }, { en: 'The value', hi: 'Value' }], answer: 1, why: { en: '`shop.html` is the value, `Shop` is the content.', hi: '`shop.html` value hai, `Shop` content hai.' } }, { q: { en: '? Where do attributes stand?', hi: 'Attributes kahan likhte hain?' }, options: [{ en: 'In the opening tag', hi: 'Opening tag mein' }, { en: 'In the closing tag', hi: 'Closing tag mein' }, { en: 'Between the tags', hi: 'Tags ke beech' }, { en: 'In both tags', hi: 'Dono tags mein' }], answer: 0, why: { en: 'The closing tag holds only the name.', hi: 'Closing tag mein sirf naam hota hai.' } }, { q: { en: '? What does `<button disabled="false">Go</button>` do?', hi: '`<button disabled="false">Go</button>` kya karta hai?' }, options: [{ en: 'The button works', hi: 'Button kaam karta hai' }, { en: 'The button is switched off', hi: 'Button band hai' }, { en: 'The page shows an error', hi: 'Page error dikhata hai' }, { en: 'The button is hidden', hi: 'Button chhup jaata hai' }], answer: 1, why: { en: 'With boolean attributes only being there counts, the value is ignored.', hi: 'Boolean attributes mein sirf hona ginta hai, value ko koi nahi dekhta.' } }, { q: { en: '? Which value is written correctly?', hi: 'Kaunsi value sahi likhi hai?' }, options: ['`<p title=Old fort>`', '`<p title "Old fort">`', '`<p title="Old fort">`', '`<p title="Old fort>`'], answer: 2, why: { en: 'Name, equals sign, value in quotes.', hi: 'Naam, barabar ka nishaan, quotes mein value.' } }] },
    { exercise: { task: { en: 'Write a link with the text `Read more` that opens `news.html`.', hi: '`Read more` text ka link likho jo `news.html` khole.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"news.html\\">Read more\\u003c/a>");', solution: '<a href="news.html">Read more</a>' } },
    { exercise: { task: { en: 'Write the paragraph `Vada pav` with the `title` `Street food from Mumbai`.', hi: '`Vada pav` paragraph likho jiska `title` `Street food from Mumbai` ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp title=\\"Street food from Mumbai\\">Vada pav\\u003c/p>");', solution: '<p title="Street food from Mumbai">Vada pav</p>' } },
    { exercise: { task: { en: 'Show the picture `pics/cat.svg` with the alternative text `An orange cat` and the width `200`.', hi: 'Picture `pics/cat.svg` dikhao, alternative text `An orange cat` aur width `200`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"pics/cat.svg\\" alt=\\"An orange cat\\" width=\\"200\\">");', solution: '<img src="pics/cat.svg" alt="An orange cat" width="200">' } },
    { exercise: { task: { en: 'The quotes are wrong or missing. Repair both elements. The title is `Best before June`.', hi: 'Quotes galat hain ya nahi hain. Dono elements theek karo. Title `Best before June` hai.' }, starter: `<p title=Best before June>Pickle</p>
<a href="pickle.html>Order</a>`, test: 'return same("\\u003cp title=\\"Best before June\\">Pickle\\u003c/p>\\n\\u003ca href=\\"pickle.html\\">Order\\u003c/a>");', solution: `<p title="Best before June">Pickle</p>
<a href="pickle.html">Order</a>` } },
    { exercise: { task: { en: 'Write a button `Submit` that is switched off.', hi: '`Submit` button likho jo band (switched off) ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbutton disabled>Submit\\u003c/button>");', solution: '<button disabled>Submit</button>' } },
    { exercise: { task: { en: 'The button should work, but it does not. Repair it.', hi: 'Button kaam karna chahiye, par nahi karta. Theek karo.' }, starter: '<button disabled="false">Book now</button>', test: 'return same("\\u003cbutton>Book now\\u003c/button>");', solution: '<button>Book now</button>' } },
    { exercise: { task: { en: 'Hide the second paragraph with an attribute.', hi: 'Doosre paragraph ko ek attribute se chhupao.' }, starter: `<p>Question: What is 12 × 12?</p>
<p>Answer: 144</p>`, test: 'return same("\\u003cp>Question: What is 12 × 12?\\u003c/p>\\n\\u003cp hidden>Answer: 144\\u003c/p>");', solution: `<p>Question: What is 12 × 12?</p>
<p hidden>Answer: 144</p>` } },
    { exercise: { task: { en: 'The paragraph `Bonjour` is French (`fr`). Say so with an attribute.', hi: '`Bonjour` paragraph French (`fr`) mein hai. Attribute se batao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp lang=\\"fr\\">Bonjour\\u003c/p>");', solution: '<p lang="fr">Bonjour</p>' } },
    { exercise: { task: { en: 'The value contains double quotes. Write the paragraph `Sachin` with the title `The "Master Blaster"` (with the quotes).', hi: 'Value ke andar double quotes hain. `Sachin` paragraph likho jiska title `The "Master Blaster"` ho (quotes ke saath).' }, starter: `<!-- Write your HTML here -->
`, test: `return same("\\u003cp title='The \\"Master Blaster\\"'>Sachin\\u003c/p>");`, solution: `<p title='The "Master Blaster"'>Sachin</p>` } },
    { exercise: { task: { en: 'Attributes moved into the closing tag. Put them where they belong.', hi: 'Attributes closing tag mein chale gaye. Unhe sahi jagah rakho.' }, starter: `<a>Contact</a href="contact.html">
<p>Paneer</p title="Fresh cheese">`, test: 'return same("\\u003ca href=\\"contact.html\\">Contact\\u003c/a>\\n\\u003cp title=\\"Fresh cheese\\">Paneer\\u003c/p>");', solution: `<a href="contact.html">Contact</a>
<p title="Fresh cheese">Paneer</p>` } },
    { exercise: { task: { en: 'Write an image `pics/train.svg` with the alternative text `Blue train`, width `240` and height `180`, and below it a link `Timetable` to `trains.html`.', hi: 'Image `pics/train.svg` likho, alternative text `Blue train`, width `240`, height `180`, aur uske neeche `Timetable` link jo `trains.html` khole.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"pics/train.svg\\" alt=\\"Blue train\\" width=\\"240\\" height=\\"180\\">\\n\\u003ca href=\\"trains.html\\">Timetable\\u003c/a>");', solution: `<img src="pics/train.svg" alt="Blue train" width="240" height="180">
<a href="trains.html">Timetable</a>` } },
    { exercise: { task: { en: 'This heading is in Hindi inside an English page. Mark it with `lang`. Then give the English paragraph the title `Greeting`.', hi: 'Ye heading English page ke andar Hindi mein hai. `lang` se batao. Phir English paragraph ko `Greeting` title do.' }, starter: `<h2>शुभ दीपावली</h2>
<p>Happy Diwali</p>`, test: 'return same("\\u003ch2 lang=\\"hi\\">शुभ दीपावली\\u003c/h2>\\n\\u003cp title=\\"Greeting\\">Happy Diwali\\u003c/p>");', solution: `<h2 lang="hi">शुभ दीपावली</h2>
<p title="Greeting">Happy Diwali</p>` } },
  ],
};
