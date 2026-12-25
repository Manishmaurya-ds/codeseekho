export default {
  id: 'before-and-after',
  title: { en: 'Things that are not in the HTML: before and after', hi: 'Jo HTML mein nahi: before aur after' },
  blocks: [
    { en: '`::before` and `::after` make a new thing **inside** of an element, in front of its content or behind it. Without the property `content` they do not appear, even an empty one (`content: ""`) is needed. They are perfect for decoration: signs, lines, ribbons, quotation marks.', hi: '`::before` aur `::after` element ke **andar** nayi cheez banate hain, content ke aage ya peeche. `content` property ke bina dikhte nahi, khaali bhi (`content: ""`) zaroori hai. Sajawat ke liye perfect: nishaan, line, ribbon, quote.' },
    { title: { en: 'Four times decoration without touching the HTML', hi: 'Chaar baar sajawat, HTML chhue bina' }, code: `.tip::before { content: "Tip: "; font-weight: bold; }
.more::after { content: " →"; }

.lined::after {
  content: "";
  display: block;
  width: 60px;
  height: 4px;
  background: crimson;
}

.todo li::before { content: attr(data-day) " "; color: gray; }`, html: `<p class="tip">Bring an umbrella.</p>
<a class="more" href="#x">All rooms</a>
<h2 class="lined">Friday</h2>
<ul class="todo"><li data-day="Mon">Water the mint</li><li data-day="Tue">Call the plumber</li></ul>` },
    { how: { en: `1. A word before, an arrow after.
2. \`content: ""\` makes an empty box. With \`display: block\`, a size and a colour it becomes a line.
3. \`attr(data-day)\` takes the text out of the attribute.`, hi: `1. Aage shabd, peeche arrow.
2. \`content: ""\` khaali box banata hai. \`display: block\`, size aur rang se line ban jaati hai.
3. \`attr(data-day)\` attribute se text leta hai.` } },
    { exercise: { task: { en: 'Before every `li` stands a green tick: `content: "✓ "` in `seagreen`.', hi: 'Har `li` se pehle hara tick: `content: "✓ "`, `seagreen`.' }, html: `<p class="tip">Bring an umbrella.</p>
<a class="more" href="#x">All rooms</a>
<h2 class="lined">Friday</h2>
<ul class="todo"><li data-day="Mon">Water the mint</li><li data-day="Tue">Call the plumber</li></ul>`, starter: '', test: 'return sheet("li::before {\\n  content: \\"✓ \\";\\n  color: seagreen;\\n}");', solution: `li::before {
  content: "✓ ";
  color: seagreen;
}` } },
    { exercise: { task: { en: '`.tip` begins with `Look: ` in `crimson`.', hi: '`.tip` `Look: ` se shuru ho, `crimson` mein.' }, html: `<p class="tip">Bring an umbrella.</p>
<a class="more" href="#x">All rooms</a>
<h2 class="lined">Friday</h2>
<ul class="todo"><li data-day="Mon">Water the mint</li><li data-day="Tue">Call the plumber</li></ul>`, starter: '', test: 'return sheet(".tip::before {\\n  content: \\"Look: \\";\\n  color: crimson;\\n}");', solution: `.tip::before {
  content: "Look: ";
  color: crimson;
}` } },
    { exercise: { task: { en: '`.lined` gets a line **before** the text: an empty block, `100%` wide, `2px` high, background `teal`.', hi: '`.lined` ke text se **pehle** line: khaali block, `100%` chauda, `2px` ooncha, background `teal`.' }, html: `<p class="tip">Bring an umbrella.</p>
<a class="more" href="#x">All rooms</a>
<h2 class="lined">Friday</h2>
<ul class="todo"><li data-day="Mon">Water the mint</li><li data-day="Tue">Call the plumber</li></ul>`, starter: '', test: 'return sheet(".lined::before {\\n  content: \\"\\";\\n  display: block;\\n  width: 100%;\\n  height: 2px;\\n  background: teal;\\n}");', solution: `.lined::before {
  content: "";
  display: block;
  width: 100%;
  height: 2px;
  background: teal;
}` } },
    { exercise: { task: { en: 'After the link stands its address in brackets, taken from the attribute: `content: " (" attr(href) ")"`.', hi: 'Link ke baad bracket mein uska address, attribute se: `content: " (" attr(href) ")"`.' }, html: `<p class="tip">Bring an umbrella.</p>
<a class="more" href="#x">All rooms</a>
<h2 class="lined">Friday</h2>
<ul class="todo"><li data-day="Mon">Water the mint</li><li data-day="Tue">Call the plumber</li></ul>`, starter: '', test: 'return sheet(".more::after {\\n  content: \\" (\\" attr(href) \\")\\";\\n}");', solution: `.more::after {
  content: " (" attr(href) ")";
}` } },
    { exercise: { task: { en: 'The day stands **behind** the text of each `li`, in `gray`: a space and `attr(data-day)`.', hi: 'Din har `li` ke text ke **baad**, `gray` mein: ek space aur `attr(data-day)`.' }, html: `<p class="tip">Bring an umbrella.</p>
<a class="more" href="#x">All rooms</a>
<h2 class="lined">Friday</h2>
<ul class="todo"><li data-day="Mon">Water the mint</li><li data-day="Tue">Call the plumber</li></ul>`, starter: '', test: 'return sheet("li::after {\\n  content: \\" \\" attr(data-day);\\n  color: gray;\\n}");', solution: `li::after {
  content: " " attr(data-day);
  color: gray;
}` } },
    { exercise: { task: { en: 'A picture before the tip: `content: url("pics/chai.svg")`.', hi: 'Tip se pehle picture: `content: url("pics/chai.svg")`.' }, html: `<p class="tip">Bring an umbrella.</p>
<a class="more" href="#x">All rooms</a>
<h2 class="lined">Friday</h2>
<ul class="todo"><li data-day="Mon">Water the mint</li><li data-day="Tue">Call the plumber</li></ul>`, starter: '', test: 'return sheet(".tip::before {\\n  content: url(\\"pics/chai.svg\\");\\n}");', solution: `.tip::before {
  content: url("pics/chai.svg");
}` } },
    { exercise: { task: { en: 'Why does nothing appear? Repair it.', hi: 'Kuch kyun nahi dikhta? Theek karo.' }, html: `<p class="tip">Bring an umbrella.</p>
<a class="more" href="#x">All rooms</a>
<h2 class="lined">Friday</h2>
<ul class="todo"><li data-day="Mon">Water the mint</li><li data-day="Tue">Call the plumber</li></ul>`, starter: `.more::before {
  width: 20px;
  height: 20px;
  background: gold;
  display: inline-block;
}`, test: 'return sheet(".more::before {\\n  content: \\"\\";\\n  width: 20px;\\n  height: 20px;\\n  background: gold;\\n  display: inline-block;\\n}");', solution: `.more::before {
  content: "";
  width: 20px;
  height: 20px;
  background: gold;
  display: inline-block;
}` } },
    { warn: { en: 'Screen readers may read `content` aloud, and nobody can copy or search it. Important words belong into the HTML.', hi: 'Screen reader `content` padh sakta hai, aur koi use copy ya search nahi kar sakta. Zaroori shabd HTML mein.' } },
    { quiz: [{ q: { en: 'What is always needed for `::before`?', hi: '`::before` ke liye hamesha kya chahiye?' }, options: ['`display`', '`content`', '`position`'], answer: 1, why: { en: 'No `content`, no box.', hi: '`content` nahi to box nahi.' } }] },
  ],
};
