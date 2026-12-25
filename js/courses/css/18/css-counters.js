export default {
  id: 'css-counters',
  title: { en: 'Counting with CSS', hi: 'CSS se ginna' },
  blocks: [
    { en: `CSS can count: chapters, questions, figures. Three steps:

1. \`counter-reset: question\` starts a counter at 0.
2. \`counter-increment: question\` adds one, at every element with this rule.
3. \`counter(question)\` in \`content\` writes the number.

For numbers like 2.1 use \`counters(item, ".")\`.`, hi: `CSS gin sakta hai: chapter, sawaal, tasveer. Teen kadam:

1. \`counter-reset: question\` ginti 0 se shuru.
2. \`counter-increment: question\` ek jodta hai, har element par.
3. \`content\` mein \`counter(question)\` number likhta hai.

2.1 jaise number ke liye \`counters(item, ".")\`.` },
    { title: { en: 'Questions that count themselves', hi: 'Sawaal jo khud ginte hain' }, code: `.quiz { counter-reset: question; }
.quiz h3 { counter-increment: question; }
.quiz h3::before {
  content: "Question " counter(question) ": ";
  color: crimson;
}`, html: `<article class="quiz"><h3>What is a cup?</h3><h3>Who breaks it?</h3><h3>Who glues it?</h3></article>
<ol class="tree"><li>Tea<ol><li>Green</li><li>Black</li></ol></li><li>Coffee</li></ol>` },
    { how: { en: 'Put a new `h3` into the middle: all numbers change by themselves.', hi: 'Beech mein nayi `h3` daalo: saare number khud badal jaate hain.' } },
    { exercise: { task: { en: 'The counter is called `q`; before each `h3` stands `1) `, `2) ` …', hi: 'Counter ka naam `q`; har `h3` se pehle `1) `, `2) ` …' }, html: `<article class="quiz"><h3>What is a cup?</h3><h3>Who breaks it?</h3><h3>Who glues it?</h3></article>
<ol class="tree"><li>Tea<ol><li>Green</li><li>Black</li></ol></li><li>Coffee</li></ol>`, starter: '', test: 'return sheet(".quiz {\\n  counter-reset: q;\\n}\\n.quiz h3 {\\n  counter-increment: q;\\n}\\n.quiz h3::before {\\n  content: counter(q) \\") \\";\\n}");', solution: `.quiz {
  counter-reset: q;
}
.quiz h3 {
  counter-increment: q;
}
.quiz h3::before {
  content: counter(q) ") ";
}` } },
    { exercise: { task: { en: 'The same in Roman numbers: `counter(q, upper-roman) ". "`.', hi: 'Wahi Roman number mein: `counter(q, upper-roman) ". "`.' }, html: `<article class="quiz"><h3>What is a cup?</h3><h3>Who breaks it?</h3><h3>Who glues it?</h3></article>
<ol class="tree"><li>Tea<ol><li>Green</li><li>Black</li></ol></li><li>Coffee</li></ol>`, starter: '', test: 'return sheet(".quiz {\\n  counter-reset: q;\\n}\\n.quiz h3 {\\n  counter-increment: q;\\n}\\n.quiz h3::before {\\n  content: counter(q, upper-roman) \\". \\";\\n}");', solution: `.quiz {
  counter-reset: q;
}
.quiz h3 {
  counter-increment: q;
}
.quiz h3::before {
  content: counter(q, upper-roman) ". ";
}` } },
    { exercise: { task: { en: 'The numbers begin at 10 and go up by 10: reset to `0`, increment by `10`; before each `counter(q) " points: "`.', hi: 'Number 10 se shuru, 10-10 badhen: reset `0`, increment `10`; pehle `counter(q) " points: "`.' }, html: `<article class="quiz"><h3>What is a cup?</h3><h3>Who breaks it?</h3><h3>Who glues it?</h3></article>
<ol class="tree"><li>Tea<ol><li>Green</li><li>Black</li></ol></li><li>Coffee</li></ol>`, starter: '', test: 'return sheet(".quiz {\\n  counter-reset: q 0;\\n}\\n.quiz h3 {\\n  counter-increment: q 10;\\n}\\n.quiz h3::before {\\n  content: counter(q) \\" points: \\";\\n}");', solution: `.quiz {
  counter-reset: q 0;
}
.quiz h3 {
  counter-increment: q 10;
}
.quiz h3::before {
  content: counter(q) " points: ";
}` } },
    { exercise: { task: { en: 'A tree with 1, 1.1, 1.2, 2: `.tree` and the `ol` in it reset `item`, have no points; each `li` counts up, and before it stands `counters(item, ".") " "`.', hi: 'Ped 1, 1.1, 1.2, 2: `.tree` aur andar ka `ol` `item` reset karein, point nahi; har `li` gine, pehle `counters(item, ".") " "`.' }, html: `<article class="quiz"><h3>What is a cup?</h3><h3>Who breaks it?</h3><h3>Who glues it?</h3></article>
<ol class="tree"><li>Tea<ol><li>Green</li><li>Black</li></ol></li><li>Coffee</li></ol>`, starter: '', test: 'return sheet(".tree, .tree ol {\\n  counter-reset: item;\\n  list-style: none;\\n}\\n.tree li {\\n  counter-increment: item;\\n}\\n.tree li::before {\\n  content: counters(item, \\".\\") \\" \\";\\n}");', solution: `.tree, .tree ol {
  counter-reset: item;
  list-style: none;
}
.tree li {
  counter-increment: item;
}
.tree li::before {
  content: counters(item, ".") " ";
}` } },
    { exercise: { task: { en: 'The second question should be number 7: `counter-set: q 7` for `h3:nth-child(2)`; everything else as in the first exercise with `q` (only `counter(q)`).', hi: 'Doosra sawaal number 7 ho: `h3:nth-child(2)` par `counter-set: q 7`; baaki pehle jaisa, `q` (sirf `counter(q)`).' }, html: `<article class="quiz"><h3>What is a cup?</h3><h3>Who breaks it?</h3><h3>Who glues it?</h3></article>
<ol class="tree"><li>Tea<ol><li>Green</li><li>Black</li></ol></li><li>Coffee</li></ol>`, starter: '', test: 'return sheet(".quiz {\\n  counter-reset: q;\\n}\\n.quiz h3 {\\n  counter-increment: q;\\n}\\n.quiz h3:nth-child(2) {\\n  counter-set: q 7;\\n}\\n.quiz h3::before {\\n  content: counter(q);\\n}");', solution: `.quiz {
  counter-reset: q;
}
.quiz h3 {
  counter-increment: q;
}
.quiz h3:nth-child(2) {
  counter-set: q 7;
}
.quiz h3::before {
  content: counter(q);
}` } },
    { quiz: [{ q: { en: 'Which property adds one?', hi: 'Kaunsi property ek jodti hai?' }, options: ['`counter-reset`', '`counter-increment`', '`counter()`'], answer: 1, why: { en: 'Reset starts, increment adds, `counter()` writes.', hi: 'Reset shuru, increment jodta, `counter()` likhta.' } }] },
  ],
};
