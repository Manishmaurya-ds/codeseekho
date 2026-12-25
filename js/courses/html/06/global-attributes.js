export default {
  id: 'global-attributes',
  title: { en: 'Global attributes', hi: 'Global attributes' },
  blocks: [
    { en: `These attributes work on **every** element:

| Attribute | Use |
|---|---|
| \`id\`, \`class\`, \`style\` | names and look |
| \`title\` | small text on hover |
| \`lang\`, \`dir\`, \`translate\` | language |
| \`hidden\` | not shown |
| \`contenteditable\` | visitors can write into it |
| \`spellcheck\` | check the spelling or not |
| \`tabindex\` | reachable with the Tab key |
| \`draggable\` | can be dragged |
| \`data-…\` | your own data |
| \`inert\` | nothing inside can be used |
| \`accesskey\`, \`autocapitalize\`, \`enterkeyhint\`, \`inputmode\`, \`popover\` | keyboard and more |`, hi: `Ye attributes **har** element par chalte hain:

| Attribute | Kaam |
|---|---|
| \`id\`, \`class\`, \`style\` | naam aur roop |
| \`title\` | hover par chhota text |
| \`lang\`, \`dir\`, \`translate\` | bhasha |
| \`hidden\` | nahi dikhta |
| \`contenteditable\` | visitor isme likh sakta hai |
| \`spellcheck\` | spelling check ho ya nahi |
| \`tabindex\` | Tab key se pahunch |
| \`draggable\` | ghaseet sakte hain |
| \`data-…\` | tumhara apna data |
| \`inert\` | andar kuch use nahi ho sakta |
| \`accesskey\`, \`autocapitalize\`, \`enterkeyhint\`, \`inputmode\`, \`popover\` | keyboard aur aur bhi |` },
    { title: { en: 'Try them', hi: 'Try karo' }, code: `<p contenteditable="true" style="border: 1px dashed gray; padding: 10px">Tap here and change this text.</p>
<p contenteditable="true" spellcheck="false">No red lines undr wrong wrds here.</p>
<div inert><a href="#x">This link does not react.</a></div>
<button data-price="250" data-name="Cap" onclick="alert(this.dataset.name + ': ' + this.dataset.price)">What does the cap cost?</button>` },
    { how: { en: `1. \`contenteditable\` turns any element into a small editor.
2. \`inert\` switches a whole area off.
3. \`data-price\` is your own attribute. JavaScript reads it as \`dataset.price\`. The name starts with \`data-\` and has only small letters.`, hi: `1. \`contenteditable\` kisi bhi element ko chhota editor bana deta hai.
2. \`inert\` poora hissa band karta hai.
3. \`data-price\` tumhara apna attribute hai. JavaScript ise \`dataset.price\` se padhta hai. Naam \`data-\` se shuru, sirf chhote akshar.` } },
    { quiz: [{ q: { en: '? How may your own attribute be called?', hi: 'Tumhara apna attribute kya kehla sakta hai?' }, options: ['`price="5"`', '`data-price="5"`', '`my_price="5"`', '`Data Price="5"`'], answer: 1, why: { en: 'The prefix `data-` keeps it apart from real attributes.', hi: '`data-` ise asli attributes se alag rakhta hai.' } }, { q: { en: '? What does `tabindex="0"` do?', hi: '`tabindex="0"` kya karta hai?' }, options: [{ en: 'Hides the element', hi: 'Element chhupata hai' }, { en: 'Makes it reachable with the Tab key', hi: 'Tab key se pahunch deta hai' }, { en: 'Opens a tab', hi: 'Tab kholta hai' }, { en: 'Makes it first', hi: 'Sabse pehle karta hai' }], answer: 1, why: { en: '`-1` means: not with Tab, only with a script. Avoid bigger numbers.', hi: '`-1` matlab: Tab se nahi, sirf script se. Bade numbers se bacho.' } }] },
    { exercise: { task: { en: 'Write a paragraph `Write your wish here` that visitors can change.', hi: 'Paragraph `Write your wish here` likho jise visitor badal sake.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["js:/^(true|plaintext-only)?$/.test(doc.querySelector('p')?.getAttribute('contenteditable') ?? 'x')","The paragraph needs contenteditable=\\"true\\".","Paragraph ko contenteditable=\\"true\\" chahiye."],"p=Write your wish here"]);`, solution: '<p contenteditable="true">Write your wish here</p>' } },
    { exercise: { task: { en: 'Store the number `42` as `data-stock` on the paragraph `Umbrellas`.', hi: 'Paragraph `Umbrellas` par number `42` `data-stock` mein rakho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp data-stock=\\"42\\">Umbrellas\\u003c/p>");', solution: '<p data-stock="42">Umbrellas</p>' } },
    { exercise: { task: { en: 'Switch off the spelling check for the editable paragraph.', hi: 'Badle ja sakne wale paragraph ka spelling check band karo.' }, starter: '<p contenteditable="true">Kochi Kattappana Kozhikode</p>', test: 'return same("\\u003cp contenteditable=\\"true\\" spellcheck=\\"false\\">Kochi Kattappana Kozhikode\\u003c/p>");', solution: '<p contenteditable="true" spellcheck="false">Kochi Kattappana Kozhikode</p>' } },
    { exercise: { task: { en: 'The `div` box should be reachable with the Tab key.', hi: '`div` box Tab key se pahunch mein aana chahiye.' }, starter: '<div class="tile">Photo 1</div>', test: 'return same("\\u003cdiv class=\\"tile\\" tabindex=\\"0\\">Photo 1\\u003c/div>");', solution: '<div class="tile" tabindex="0">Photo 1</div>' } },
    { exercise: { task: { en: 'Make the picture `pics/bike.svg` (`Red bicycle`, width `150`) draggable.', hi: 'Picture `pics/bike.svg` (`Red bicycle`, width `150`) ko ghaseetne layak banao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"pics/bike.svg\\" alt=\\"Red bicycle\\" width=\\"150\\" draggable=\\"true\\">");', solution: '<img src="pics/bike.svg" alt="Red bicycle" width="150" draggable="true">' } },
    { exercise: { task: { en: 'The shop is closed: switch off everything inside the `section` at once.', hi: 'Shop band hai: `section` ke andar sab ek saath band karo.' }, starter: `<section>
  <a href="#order">Order</a>
  <button>Pay</button>
</section>`, test: 'return same("\\u003csection inert>\\n  \\u003ca href=\\"#order\\">Order\\u003c/a>\\n  \\u003cbutton>Pay\\u003c/button>\\n\\u003c/section>");', solution: `<section inert>
  <a href="#order">Order</a>
  <button>Pay</button>
</section>` } },
    { exercise: { task: { en: 'Write a button `Zoya` with three data attributes: `data-id` `7`, `data-team` `blue`, `data-score` `31`.', hi: 'Button `Zoya` likho teen data attributes ke saath: `data-id` `7`, `data-team` `blue`, `data-score` `31`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbutton data-id=\\"7\\" data-team=\\"blue\\" data-score=\\"31\\">Zoya\\u003c/button>");', solution: '<button data-id="7" data-team="blue" data-score="31">Zoya</button>' } },
  ],
};
