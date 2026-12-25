export default {
  id: 'lists-nested',
  title: { en: 'Nested lists and description lists', hi: 'Nested lists aur description lists' },
  blocks: [
    { en: `A list may stand inside an item of another list. Put the inner list **inside** the \`<li>\`, before \`</li>\`.

A **description list** \`<dl>\` holds pairs: \`<dt>\` is the term, \`<dd>\` its description. Use it for a glossary, for questions with answers or for facts such as "Weight: 2 kg".`, hi: `List doosri list ke item ke andar aa sakti hai. Andar wali list \`<li>\` ke **andar**, \`</li>\` se pehle rakho.

**Description list** \`<dl>\` mein jodiyan hoti hain: \`<dt>\` shabd, \`<dd>\` uska matlab. Shabd-arth, sawaal-jawab ya "Weight: 2 kg" jaise facts ke liye.` },
    { title: { en: 'A list in a list', hi: 'List ke andar list' }, code: `<ul>
  <li>Vegetables
    <ul>
      <li>Carrot</li>
      <li>Spinach</li>
    </ul>
  </li>
  <li>Fruit</li>
</ul>` },
    { how: { en: `1. The first \`<li>\` contains the word \`Vegetables\` **and** the inner list.
2. Its \`</li>\` comes after the inner \`</ul>\`.`, hi: `1. Pehle \`<li>\` mein \`Vegetables\` shabd **aur** andar wali list hai.
2. Uska \`</li>\` andar wale \`</ul>\` ke baad aata hai.` } },
    { title: { en: 'Terms and descriptions', hi: 'Shabd aur matlab' }, code: `<style> dt { font-weight: 700; margin-top: 10px; } dd { margin-left: 18px; color: #555; } </style>
<dl>
  <dt>Raga</dt>
  <dd>A pattern of notes for a melody</dd>
  <dt>Tala</dt>
  <dd>The rhythm of a piece</dd>
  <dd>Counted with claps</dd>
</dl>` },
    { how: { en: 'One term may have several descriptions, and several terms may share one.', hi: 'Ek shabd ke kai matlab ho sakte hain, aur kai shabdon ka ek matlab bhi.' } },
    { quiz: [{ q: { en: '? Where does an inner list belong?', hi: 'Andar wali list kahan jaati hai?' }, options: [{ en: 'After `</ul>`', hi: '`</ul>` ke baad' }, { en: 'Between two `<li>`', hi: 'Do `<li>` ke beech' }, { en: 'Inside an `<li>`', hi: '`<li>` ke andar' }, { en: 'In the head', hi: 'Head mein' }], answer: 2, why: { en: 'It belongs to the item it explains.', hi: 'Woh us item ki hai jise samjhati hai.' } }, { q: { en: '? Which elements build a glossary?', hi: 'Shabd-arth kinse bante hain?' }, options: ['`ul`, `li`', '`ol`, `li`', '`dl`, `dt`, `dd`', '`table`, `td`'], answer: 2, why: { en: 'Description list, term, description.', hi: 'Description list, term, description.' } }] },
    { exercise: { task: { en: 'Add an inner bullet list with `Dosa` and `Idli` to the item `South`.', hi: 'Item `South` mein `Dosa` aur `Idli` ki andar wali bullet list jodo.' }, starter: `<ul>
  <li>South</li>
  <li>North</li>
</ul>`, test: 'return same("\\u003cul>\\n  \\u003cli>South\\n    \\u003cul>\\n      \\u003cli>Dosa\\u003c/li>\\n      \\u003cli>Idli\\u003c/li>\\n    \\u003c/ul>\\n  \\u003c/li>\\n  \\u003cli>North\\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li>South
    <ul>
      <li>Dosa</li>
      <li>Idli</li>
    </ul>
  </li>
  <li>North</li>
</ul>` } },
    { exercise: { task: { en: 'The inner list stands between the items. Move it into the item `Red`.', hi: 'Andar wali list items ke beech hai. Use `Red` item mein le jao.' }, starter: `<ul>
  <li>Red</li>
  <ul>
    <li>Tomato</li>
  </ul>
  <li>Green</li>
</ul>`, test: 'return same("\\u003cul>\\n  \\u003cli>Red\\n    \\u003cul>\\n      \\u003cli>Tomato\\u003c/li>\\n    \\u003c/ul>\\n  \\u003c/li>\\n  \\u003cli>Green\\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li>Red
    <ul>
      <li>Tomato</li>
    </ul>
  </li>
  <li>Green</li>
</ul>` } },
    { exercise: { task: { en: 'Write a description list: `HTML` with `The structure of a page`, `CSS` with `The look of a page`.', hi: 'Description list likho: `HTML` ka `The structure of a page`, `CSS` ka `The look of a page`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdl>\\n  \\u003cdt>HTML\\u003c/dt>\\n  \\u003cdd>The structure of a page\\u003c/dd>\\n  \\u003cdt>CSS\\u003c/dt>\\n  \\u003cdd>The look of a page\\u003c/dd>\\n\\u003c/dl>");', solution: `<dl>
  <dt>HTML</dt>
  <dd>The structure of a page</dd>
  <dt>CSS</dt>
  <dd>The look of a page</dd>
</dl>` } },
    { exercise: { task: { en: 'Write a numbered list with two items: `Dough` with the inner bullets `Flour` and `Water`, and `Bake`.', hi: 'Do items ki number wali list: `Dough` jisme andar bullets `Flour` aur `Water`, aur `Bake`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col>\\n  \\u003cli>Dough\\n    \\u003cul>\\n      \\u003cli>Flour\\u003c/li>\\n      \\u003cli>Water\\u003c/li>\\n    \\u003c/ul>\\n  \\u003c/li>\\n  \\u003cli>Bake\\u003c/li>\\n\\u003c/ol>");', solution: `<ol>
  <li>Dough
    <ul>
      <li>Flour</li>
      <li>Water</li>
    </ul>
  </li>
  <li>Bake</li>
</ol>` } },
    { exercise: { task: { en: 'Write the facts of a phone as a description list: `Weight` `190 g`, `Battery` `5000 mAh`, `Price` `₹14,999`.', hi: 'Phone ke facts description list mein: `Weight` `190 g`, `Battery` `5000 mAh`, `Price` `₹14,999`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdl>\\n  \\u003cdt>Weight\\u003c/dt>\\n  \\u003cdd>190 g\\u003c/dd>\\n  \\u003cdt>Battery\\u003c/dt>\\n  \\u003cdd>5000 mAh\\u003c/dd>\\n  \\u003cdt>Price\\u003c/dt>\\n  \\u003cdd>₹14,999\\u003c/dd>\\n\\u003c/dl>");', solution: `<dl>
  <dt>Weight</dt>
  <dd>190 g</dd>
  <dt>Battery</dt>
  <dd>5000 mAh</dd>
  <dt>Price</dt>
  <dd>₹14,999</dd>
</dl>` } },
    { exercise: { task: { en: 'Two words with one meaning: `Aubergine` and `Brinjal` are both `A purple vegetable`. Write it as a description list with one `dd`.', hi: 'Do shabd, ek matlab: `Aubergine` aur `Brinjal` dono `A purple vegetable`. Ek `dd` wali description list likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdl>\\n  \\u003cdt>Aubergine\\u003c/dt>\\n  \\u003cdt>Brinjal\\u003c/dt>\\n  \\u003cdd>A purple vegetable\\u003c/dd>\\n\\u003c/dl>");', solution: `<dl>
  <dt>Aubergine</dt>
  <dt>Brinjal</dt>
  <dd>A purple vegetable</dd>
</dl>` } },
    { exercise: { task: { en: 'Three levels: `India` contains `Kerala`, `Kerala` contains `Kochi`. Use bullet lists.', hi: 'Teen level: `India` mein `Kerala`, `Kerala` mein `Kochi`. Bullet lists use karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\n  \\u003cli>India\\n    \\u003cul>\\n      \\u003cli>Kerala\\n        \\u003cul>\\n          \\u003cli>Kochi\\u003c/li>\\n        \\u003c/ul>\\n      \\u003c/li>\\n    \\u003c/ul>\\n  \\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li>India
    <ul>
      <li>Kerala
        <ul>
          <li>Kochi</li>
        </ul>
      </li>
    </ul>
  </li>
</ul>` } },
    { exercise: { task: { en: 'Build an FAQ: `dl` with two questions of your own in `dt` (with a question mark) and an answer in `dd` for each.', hi: 'FAQ banao: `dl` mein apne do sawaal `dt` mein (question mark ke saath) aur har ek ka jawab `dd` mein.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["dl dt*2+","dl dd*2+",["js:[...doc.querySelectorAll('dt')].every((e) => e.textContent.includes('?'))","Every dt should be a question with a question mark.","Har dt question mark wala sawaal ho."]]);`, solution: `<dl>
  <dt>Do you deliver on Sunday?</dt>
  <dd>Yes, until noon.</dd>
  <dt>Can I pay in cash?</dt>
  <dd>Yes, at the door.</dd>
</dl>` } },
  ],
};
