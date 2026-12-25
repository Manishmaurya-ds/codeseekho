export default {
  id: 'practice-selectors',
  title: { en: 'Practice: find the right element', hi: 'Practice: sahi element dhoondho' },
  blocks: [
    { en: `A **selector** finds elements, in CSS and in JavaScript (\`querySelectorAll\`). Here the HTML is fixed, and you write one rule that colours exactly the right elements. The checker looks at the result, so every selector that fits is right.

**Example.** "Colour only the first paragraph after the heading." The heading is \`h2\`, "right after" is \`+\`, so: \`h2 + p { color: red; }\`.`, hi: `**Selector** CSS aur JavaScript (\`querySelectorAll\`) mein elements dhoondhta hai. Yahan HTML fixed hai, tum ek rule likhte ho jo bilkul sahi elements ko range. Checker natija dekhta hai, isliye jo bhi selector fit ho sahi hai.

**Example.** "Sirf heading ke baad ka pehla paragraph rango." Heading \`h2\`, "turant baad" \`+\`, toh: \`h2 + p { color: red; }\`.` },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: `<style>
  h2 + p { color: red; }
</style>
<h2>News</h2>
<p>I am red.</p>
<p>I am not.</p>` },
    { exercise: { task: { en: 'Colour in `crimson`: the second item of the list.', hi: '`crimson` rango: list ka doosra item.' }, starter: `<style>

</style>
<ul>
<li id="a">1</li>
<li id="b">2</li>
<li id="c">3</li>
</ul>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"li:nth-child(2)\\"))","Exactly these elements should be crimson: the second item of the list.","Bilkul yahi elements crimson hon: list ka doosra item."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  li:nth-child(2) { color: crimson; }
</style>
<ul>
<li id="a">1</li>
<li id="b">2</li>
<li id="c">3</li>
</ul>` } },
    { exercise: { task: { en: 'Colour in `crimson`: the last item of the list.', hi: '`crimson` rango: list ka aakhri item.' }, starter: `<style>

</style>
<ul>
<li id="a">Mon</li>
<li id="b">Tue</li>
<li id="c">Wed</li>
<li id="d">Thu</li>
</ul>`, test: `return ck([["js:$$('#a, #b, #c, #d').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"li:last-child\\"))","Exactly these elements should be crimson: the last item of the list.","Bilkul yahi elements crimson hon: list ka aakhri item."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  li:last-child { color: crimson; }
</style>
<ul>
<li id="a">Mon</li>
<li id="b">Tue</li>
<li id="c">Wed</li>
<li id="d">Thu</li>
</ul>` } },
    { exercise: { task: { en: 'Colour in `crimson`: every third item (3, 6).', hi: '`crimson` rango: har teesra item (3, 6).' }, starter: `<style>

</style>
<ol>
<li id="a">1</li>
<li id="b">2</li>
<li id="c">3</li>
<li id="d">4</li>
<li id="e">5</li>
<li id="f">6</li>
</ol>`, test: `return ck([["js:$$('#a, #b, #c, #d, #e, #f').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"li:nth-child(3n)\\"))","Exactly these elements should be crimson: every third item.","Bilkul yahi elements crimson hon: har teesra item."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  li:nth-child(3n) { color: crimson; }
</style>
<ol>
<li id="a">1</li>
<li id="b">2</li>
<li id="c">3</li>
<li id="d">4</li>
<li id="e">5</li>
<li id="f">6</li>
</ol>` } },
    { exercise: { task: { en: 'Colour in `crimson`: the first three items.', hi: '`crimson` rango: pehle teen items.' }, starter: `<style>

</style>
<ol>
<li id="a">1</li>
<li id="b">2</li>
<li id="c">3</li>
<li id="d">4</li>
<li id="e">5</li>
</ol>`, test: `return ck([["js:$$('#a, #b, #c, #d, #e').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"li:nth-child(-n+3)\\"))","Exactly these elements should be crimson: the first three items.","Bilkul yahi elements crimson hon: pehle teen items."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  li:nth-child(-n+3) { color: crimson; }
</style>
<ol>
<li id="a">1</li>
<li id="b">2</li>
<li id="c">3</li>
<li id="d">4</li>
<li id="e">5</li>
</ol>` } },
    { exercise: { task: { en: 'Colour in `crimson`: all items except the first.', hi: '`crimson` rango: pehle ke alawa saare items.' }, starter: `<style>

</style>
<ul>
<li id="a">Title</li>
<li id="b">One</li>
<li id="c">Two</li>
</ul>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"li:not(:first-child)\\"))","Exactly these elements should be crimson: all items except the first.","Bilkul yahi elements crimson hon: pehle ke alawa saare items."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  li:not(:first-child) { color: crimson; }
</style>
<ul>
<li id="a">Title</li>
<li id="b">One</li>
<li id="c">Two</li>
</ul>` } },
    { exercise: { task: { en: 'Colour in `crimson`: all links that open a PDF (address ends in `.pdf`).', hi: '`crimson` rango: PDF kholne wale saare links (address `.pdf` par khatam).' }, starter: `<style>

</style>
<p><a id="a" href="a.html">Page</a> <a id="b" href="files/b.pdf">Plan</a> <a id="c" href="c.pdf">Form</a> <a id="d" href="pdf.html">About PDF</a></p>`, test: `return ck([["js:$$('#a, #b, #c, #d').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"a[href$=\\\\\\".pdf\\\\\\"]\\"))","Exactly these elements should be crimson: all links that open a PDF.","Bilkul yahi elements crimson hon: PDF kholne wale saare links."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  a[href$=".pdf"] { color: crimson; }
</style>
<p><a id="a" href="a.html">Page</a> <a id="b" href="files/b.pdf">Plan</a> <a id="c" href="c.pdf">Form</a> <a id="d" href="pdf.html">About PDF</a></p>` } },
    { exercise: { task: { en: 'Colour in `crimson`: all mail links.', hi: '`crimson` rango: saare mail links.' }, starter: `<style>

</style>
<p><a id="a" href="mailto:a@example.com">Mail</a> <a id="b" href="tel:100">Phone</a> <a id="c" href="mailto:b@example.com">Mail 2</a></p>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"a[href^=\\\\\\"mailto:\\\\\\"]\\"))","Exactly these elements should be crimson: all mail links.","Bilkul yahi elements crimson hon: saare mail links."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  a[href^="mailto:"] { color: crimson; }
</style>
<p><a id="a" href="mailto:a@example.com">Mail</a> <a id="b" href="tel:100">Phone</a> <a id="c" href="mailto:b@example.com">Mail 2</a></p>` } },
    { exercise: { task: { en: 'Colour in `crimson`: links whose address contains `shop`.', hi: '`crimson` rango: jin links ke address mein `shop` ho.' }, starter: `<style>

</style>
<p><a id="a" href="/shop/a">A</a> <a id="b" href="/blog/b">B</a> <a id="c" href="https://example.com/shop">C</a></p>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"a[href*=\\\\\\"shop\\\\\\"]\\"))","Exactly these elements should be crimson: links whose address contains shop.","Bilkul yahi elements crimson hon: jin links ke address mein shop ho."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  a[href*="shop"] { color: crimson; }
</style>
<p><a id="a" href="/shop/a">A</a> <a id="b" href="/blog/b">B</a> <a id="c" href="https://example.com/shop">C</a></p>` } },
    { exercise: { task: { en: 'Colour in `crimson`: pictures replaced here by boxes: all `div` that have an attribute `data-new`.', hi: '`crimson` rango: saare `div` jinme `data-new` attribute ho.' }, starter: `<style>

</style>
<div id="a">Old</div>
<div id="b" data-new>New</div>
<div id="c" data-new="yes">New too</div>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"div[data-new]\\"))","Exactly these elements should be crimson: pictures replaced here by boxes: all div that have an attribute data-new.","Bilkul yahi elements crimson hon: saare div jinme data-new attribute ho."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  div[data-new] { color: crimson; }
</style>
<div id="a">Old</div>
<div id="b" data-new>New</div>
<div id="c" data-new="yes">New too</div>` } },
    { exercise: { task: { en: 'Colour in `crimson`: paragraphs that are direct children of `main` (not the one in the `div`).', hi: '`crimson` rango: `main` ke seedhe paragraph (`div` wala nahi).' }, starter: `<style>

</style>
<main><p id="a">One</p>
<div><p id="b">Two</p>
</div><p id="c">Three</p>
</main>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"main > p\\"))","Exactly these elements should be crimson: paragraphs that are direct children of main.","Bilkul yahi elements crimson hon: main ke seedhe paragraph."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  main > p { color: crimson; }
</style>
<main><p id="a">One</p>
<div><p id="b">Two</p>
</div><p id="c">Three</p>
</main>` } },
    { exercise: { task: { en: 'Colour in `crimson`: every paragraph after the `h2`, but not the one before it.', hi: '`crimson` rango: `h2` ke baad ke saare paragraph, pehle wala nahi.' }, starter: `<style>

</style>
<p id="a">Before</p>
<h2>Title</h2><p id="b">After 1</p>
<p id="c">After 2</p>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"h2 ~ p\\"))","Exactly these elements should be crimson: every paragraph after the h2, but not the one before it.","Bilkul yahi elements crimson hon: h2 ke baad ke saare paragraph, pehle wala nahi."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  h2 ~ p { color: crimson; }
</style>
<p id="a">Before</p>
<h2>Title</h2><p id="b">After 1</p>
<p id="c">After 2</p>` } },
    { exercise: { task: { en: 'Colour in `crimson`: the text of the label whose checkbox is ticked (the label comes after it).', hi: '`crimson` rango: jis checkbox par tick hai uska label (label baad mein).' }, starter: `<style>

</style>
<input type="checkbox" id="x" checked><label id="a" for="x">Tea</label><input type="checkbox" id="y"><label id="b" for="y">Milk</label>`, test: `return ck([["js:$$('#a, #b').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"input:checked + label\\"))","Exactly these elements should be crimson: the text of the label whose checkbox is ticked.","Bilkul yahi elements crimson hon: jis checkbox par tick hai uska label."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  input:checked + label { color: crimson; }
</style>
<input type="checkbox" id="x" checked><label id="a" for="x">Tea</label><input type="checkbox" id="y"><label id="b" for="y">Milk</label>` } },
    { exercise: { task: { en: 'Colour in `gold`: empty table cells (give them the background instead of a text colour).', hi: '`gold` rango: khaali table cells (text rang ki jagah background).' }, starter: `<style>

</style>
<table>
<tr><td id="a">1</td><td id="b"></td><td id="c">3</td><td id="d"></td></tr>
</table>`, test: `return ck([["js:$$('#a, #b, #c, #d').every((e) => (getComputedStyle(e).backgroundColor === 'rgb(255, 215, 0)') === e.matches(\\"td:empty\\"))","Exactly these elements should be gold: empty table cells.","Bilkul yahi elements gold hon: khaali table cells."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  td:empty { background-color: gold; }
</style>
<table>
<tr><td id="a">1</td><td id="b"></td><td id="c">3</td><td id="d"></td></tr>
</table>` } },
    { exercise: { task: { en: 'Colour in `crimson`: fields that must be filled.', hi: '`crimson` rango: jo fields bharna zaroori hain.' }, starter: `<style>

</style>
<input id="a" value="Name" required><input id="b" value="Nick"><input id="c" value="Mail" required>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\":required\\"))","Exactly these elements should be crimson: fields that must be filled.","Bilkul yahi elements crimson hon: jo fields bharna zaroori hain."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  :required { color: crimson; }
</style>
<input id="a" value="Name" required><input id="b" value="Nick"><input id="c" value="Mail" required>` } },
    { exercise: { task: { en: 'Colour in `crimson`: all fields that are switched off.', hi: '`crimson` rango: saare band fields.' }, starter: `<style>

</style>
<input id="a" value="1"><input id="b" value="2" disabled><button id="c" disabled>Go</button><button id="d">Stop</button>`, test: `return ck([["js:$$('#a, #b, #c, #d').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\":disabled\\"))","Exactly these elements should be crimson: all fields that are switched off.","Bilkul yahi elements crimson hon: saare band fields."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  :disabled { color: crimson; }
</style>
<input id="a" value="1"><input id="b" value="2" disabled><button id="c" disabled>Go</button><button id="d">Stop</button>` } },
    { exercise: { task: { en: 'Colour in `crimson`: the only child: a `b` that is alone in its paragraph (no other elements).', hi: '`crimson` rango: akela bachcha: `b` jo paragraph mein akela element ho.' }, starter: `<style>

</style>
<p><b id="a">Alone</b></p>
<p><b id="b">Two</b> <i>friends</i></p>`, test: `return ck([["js:$$('#a, #b').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"b:only-child\\"))","Exactly these elements should be crimson: the only child: a b that is alone in its paragraph.","Bilkul yahi elements crimson hon: akela bachcha: b jo paragraph mein akela element ho."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  b:only-child { color: crimson; }
</style>
<p><b id="a">Alone</b></p>
<p><b id="b">Two</b> <i>friends</i></p>` } },
    { exercise: { task: { en: 'Colour in `crimson`: a card that contains a picture placeholder (`:has(i)`).', hi: '`crimson` rango: card jisme `i` ho (`:has(i)`).' }, starter: `<style>

</style>
<div id="a">Text</div>
<div id="b">Icon <i>★</i></div>
<div id="c">Text</div>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"div:has(i)\\"))","Exactly these elements should be crimson: a card that contains a picture placeholder.","Bilkul yahi elements crimson hon: card jisme i ho."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  div:has(i) { color: crimson; }
</style>
<div id="a">Text</div>
<div id="b">Icon <i>★</i></div>
<div id="c">Text</div>` } },
    { exercise: { task: { en: 'Colour in `crimson`: `h2` and `h3` inside `article`, but no other headings.', hi: '`crimson` rango: `article` ke andar `h2` aur `h3`, baaki headings nahi.' }, starter: `<style>

</style>
<h2 id="a">Out</h2><article><h2 id="b">In</h2><h3 id="c">In too</h3><h4 id="d">No</h4></article>`, test: `return ck([["js:$$('#a, #b, #c, #d').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"article :is(h2, h3)\\"))","Exactly these elements should be crimson: h2 and h3 inside article, but no other headings.","Bilkul yahi elements crimson hon: article ke andar h2 aur h3, baaki headings nahi."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  article :is(h2, h3) { color: crimson; }
</style>
<h2 id="a">Out</h2><article><h2 id="b">In</h2><h3 id="c">In too</h3><h4 id="d">No</h4></article>` } },
    { exercise: { task: { en: 'Colour in `crimson`: elements with both classes `seat` and `free`.', hi: '`crimson` rango: jin elements mein `seat` aur `free` dono class hon.' }, starter: `<style>

</style>
<span id="a" class="seat">1</span> <span id="b" class="seat free">2</span> <span id="c" class="free">3</span>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\".seat.free\\"))","Exactly these elements should be crimson: elements with both classes seat and free.","Bilkul yahi elements crimson hon: jin elements mein seat aur free dono class hon."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  .seat.free { color: crimson; }
</style>
<span id="a" class="seat">1</span> <span id="b" class="seat free">2</span> <span id="c" class="free">3</span>` } },
    { exercise: { task: { en: 'Colour in `crimson`: all `span` except those with the class `old`.', hi: '`crimson` rango: class `old` wale chhodkar saare `span`.' }, starter: `<style>

</style>
<span id="a">1</span> <span id="b" class="old">2</span> <span id="c">3</span>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"span:not(.old)\\"))","Exactly these elements should be crimson: all span except those with the class old.","Bilkul yahi elements crimson hon: class old wale chhodkar saare span."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  span:not(.old) { color: crimson; }
</style>
<span id="a">1</span> <span id="b" class="old">2</span> <span id="c">3</span>` } },
    { exercise: { task: { en: 'Colour in `crimson`: the first paragraph inside each `section`.', hi: '`crimson` rango: har `section` ka pehla paragraph.' }, starter: `<style>

</style>
<section><h3>A</h3><p id="a">1</p>
<p id="b">2</p>
</section><section><h3>B</h3><p id="c">3</p>
<p id="d">4</p>
</section>`, test: `return ck([["js:$$('#a, #b, #c, #d').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"section p:first-of-type\\"))","Exactly these elements should be crimson: the first paragraph inside each section.","Bilkul yahi elements crimson hon: har section ka pehla paragraph."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  section p:first-of-type { color: crimson; }
</style>
<section><h3>A</h3><p id="a">1</p>
<p id="b">2</p>
</section><section><h3>B</h3><p id="c">3</p>
<p id="d">4</p>
</section>` } },
    { exercise: { task: { en: 'Colour in `crimson`: words written in Hindi (`lang`).', hi: '`crimson` rango: Hindi mein likhe shabd (`lang`).' }, starter: `<style>

</style>
<p><span id="a" lang="hi">नमस्ते</span> and <span id="b" lang="ta">வணக்கம்</span> and <span id="c" lang="hi">धन्यवाद</span></p>`, test: `return ck([["js:$$('#a, #b, #c').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"[lang=\\\\\\"hi\\\\\\"]\\"))","Exactly these elements should be crimson: words written in Hindi.","Bilkul yahi elements crimson hon: Hindi mein likhe shabd."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  [lang="hi"] { color: crimson; }
</style>
<p><span id="a" lang="hi">नमस्ते</span> and <span id="b" lang="ta">வணக்கம்</span> and <span id="c" lang="hi">धन्यवाद</span></p>` } },
    { exercise: { task: { en: 'Colour in `crimson`: the second column of the table.', hi: '`crimson` rango: table ka doosra column.' }, starter: `<style>

</style>
<table>
<tr><td id="a">1</td><td id="b">2</td><td id="c">3</td></tr>
<tr><td id="d">4</td><td id="e">5</td><td id="f">6</td></tr>
</table>`, test: `return ck([["js:$$('#a, #b, #c, #d, #e, #f').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"td:nth-child(2)\\"))","Exactly these elements should be crimson: the second column of the table.","Bilkul yahi elements crimson hon: table ka doosra column."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  td:nth-child(2) { color: crimson; }
</style>
<table>
<tr><td id="a">1</td><td id="b">2</td><td id="c">3</td></tr>
<tr><td id="d">4</td><td id="e">5</td><td id="f">6</td></tr>
</table>` } },
    { exercise: { task: { en: 'Colour in `crimson`: the rows from the third on (colour their cells).', hi: '`crimson` rango: teesri row se aage ke cells.' }, starter: `<style>

</style>
<table>
<tr><td id="a">1</td></tr>
<tr><td id="b">2</td></tr>
<tr><td id="c">3</td></tr>
<tr><td id="d">4</td></tr>
</table>`, test: `return ck([["js:$$('#a, #b, #c, #d').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"tr:nth-child(n+3) td\\"))","Exactly these elements should be crimson: the rows from the third on.","Bilkul yahi elements crimson hon: teesri row se aage ke cells."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  tr:nth-child(n+3) td { color: crimson; }
</style>
<table>
<tr><td id="a">1</td></tr>
<tr><td id="b">2</td></tr>
<tr><td id="c">3</td></tr>
<tr><td id="d">4</td></tr>
</table>` } },
    { exercise: { task: { en: 'Colour in `crimson`: the last but one item.', hi: '`crimson` rango: aakhri se pehla item.' }, starter: `<style>

</style>
<ul>
<li id="a">1</li>
<li id="b">2</li>
<li id="c">3</li>
<li id="d">4</li>
</ul>`, test: `return ck([["js:$$('#a, #b, #c, #d').every((e) => (getComputedStyle(e).color === 'rgb(220, 20, 60)') === e.matches(\\"li:nth-last-child(2)\\"))","Exactly these elements should be crimson: the last but one item.","Bilkul yahi elements crimson hon: aakhri se pehla item."],["js:doc.body.querySelectorAll('[style], font').length === 0","Use one rule, no style attributes.","Ek rule use karo, style attribute nahi."]]);`, solution: `<style>
  li:nth-last-child(2) { color: crimson; }
</style>
<ul>
<li id="a">1</li>
<li id="b">2</li>
<li id="c">3</li>
<li id="d">4</li>
</ul>` } },
  ],
};
