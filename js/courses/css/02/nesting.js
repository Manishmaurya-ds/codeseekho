export default {
  id: 'nesting',
  title: { en: 'Rules inside of rules: nesting', hi: 'Rule ke andar rule: nesting' },
  blocks: [
    { en: 'You can write a rule **inside of** another one. The inner one then belongs to the outer one. `&` means "the element outside": `&:hover` is the card under the mouse, `& h3` a heading in the card.', hi: 'Rule ke **andar** rule likh sakte ho. Andar wala bahar wale ka hota hai. `&` yaani "bahar wala element": `&:hover` mouse ke neeche ka card, `& h3` card ki heading.' },
    { title: { en: 'Everything about the card in one place', hi: 'Card ki saari baatein ek jagah' }, code: `.card {
  padding: 20px;
  background: #eef4ff;

  h3 { color: navy; }

  &:hover { background: #dce8ff; }

  &.dark {
    background: #1b2333;
    color: white;

    h3 { color: gold; }
  }
}`, html: `<article class="card"><h3>Slow boats</h3><p>Four mornings.</p><a href="#x">Read</a></article>
<article class="card dark"><h3>Night train</h3><p>One bed.</p><a href="#y">Read</a></article>` },
    { how: { en: `1. \`h3 { }\` in the card is the same as \`.card h3 { }\`.
2. \`&:hover\` needs the \`&\` directly before the colon. With a space it would mean "anything hovered inside of the card".
3. \`&.dark\` is \`.card.dark\`. Inside of it, \`h3\` means \`.card.dark h3\`.`, hi: `1. Card ke andar \`h3 { }\` yaani \`.card h3 { }\`.
2. \`&:hover\` mein \`&\` colon ke theek pehle. Space hota to matlab "card ke andar jis par mouse hai".
3. \`&.dark\` yaani \`.card.dark\`. Uske andar \`h3\` yaani \`.card.dark h3\`.` } },
    { exercise: { task: { en: 'Write with nesting: `.card` has the background `linen`, its `h3` is `maroon`.', hi: 'Nesting se likho: `.card` ka background `linen`, uski `h3` `maroon`.' }, html: `<article class="card"><h3>Slow boats</h3><p>Four mornings.</p><a href="#x">Read</a></article>
<article class="card dark"><h3>Night train</h3><p>One bed.</p><a href="#y">Read</a></article>`, starter: '', test: 'return sheet(".card {\\n  background: linen;\\n\\n  h3 {\\n    color: maroon;\\n  }\\n}") && ck(["loose",["src:/\\\\{[^}]*\\\\{/","Write the second rule inside of the first","Doosra rule pehle ke andar likho"]]);', solution: `.card {
  background: linen;

  h3 {
    color: maroon;
  }
}` } },
    { exercise: { task: { en: 'With nesting: the card is `white`, under the mouse `ivory`, and its link is `crimson`.', hi: 'Nesting se: card `white`, mouse ke neeche `ivory`, uska link `crimson`.' }, html: `<article class="card"><h3>Slow boats</h3><p>Four mornings.</p><a href="#x">Read</a></article>
<article class="card dark"><h3>Night train</h3><p>One bed.</p><a href="#y">Read</a></article>`, starter: '', test: 'return sheet(".card {\\n  background: white;\\n\\n  &:hover {\\n    background: ivory;\\n  }\\n\\n  a {\\n    color: crimson;\\n  }\\n}") && ck(["loose",["src:/&:hover/","Use &:hover inside of the card","Card ke andar &:hover use karo"]]);', solution: `.card {
  background: white;

  &:hover {
    background: ivory;
  }

  a {
    color: crimson;
  }
}` } },
    { exercise: { task: { en: 'With nesting: `.card.dark` is `black` with `white` letters, and its link is `gold`. The other card does not change.', hi: 'Nesting se: `.card.dark` `black`, akshar `white`, link `gold`. Doosra card na badle.' }, html: `<article class="card"><h3>Slow boats</h3><p>Four mornings.</p><a href="#x">Read</a></article>
<article class="card dark"><h3>Night train</h3><p>One bed.</p><a href="#y">Read</a></article>`, starter: '', test: 'return sheet(".card {\\n  &.dark {\\n    background: black;\\n    color: white;\\n\\n    a {\\n      color: gold;\\n    }\\n  }\\n}") && ck(["loose",["src:/&\\\\.dark/","Use &.dark","&.dark use karo"]]);', solution: `.card {
  &.dark {
    background: black;
    color: white;

    a {
      color: gold;
    }
  }
}` } },
    { exercise: { task: { en: '`&` can also stand at the end: in a `.night` page the card is `midnightblue`. Write `.night & { … }` inside of `.card`.', hi: '`&` ant mein bhi aa sakta hai: `.night` page mein card `midnightblue`. `.card` ke andar `.night & { … }` likho.' }, html: `<article class="card"><h3>Slow boats</h3><p>Four mornings.</p><a href="#x">Read</a></article>
<article class="card dark"><h3>Night train</h3><p>One bed.</p><a href="#y">Read</a></article>`, starter: '', test: 'return sheet(".card {\\n  .night & {\\n    background: midnightblue;\\n  }\\n}") && ck(["loose",["src:/\\\\.night\\\\s+&/","Use .night &",".night & use karo"]]);', solution: `.card {
  .night & {
    background: midnightblue;
  }
}` } },
    { exercise: { task: { en: 'Turn these three rules into one nested rule.', hi: 'In teen rules ko ek nested rule banao.' }, html: `<article class="card"><h3>Slow boats</h3><p>Four mornings.</p><a href="#x">Read</a></article>
<article class="card dark"><h3>Night train</h3><p>One bed.</p><a href="#y">Read</a></article>`, starter: `.card {
  padding: 20px;
}
.card p {
  color: gray;
}
.card a:hover {
  color: red;
}`, test: 'return sheet(".card {\\n  padding: 20px;\\n\\n  p {\\n    color: gray;\\n  }\\n\\n  a:hover {\\n    color: red;\\n  }\\n}") && ck(["loose",["src:/^\\\\s*\\\\.card\\\\s*\\\\{[^}]*\\\\bp\\\\s*\\\\{/","Write p { } inside of .card { }","p { } ko .card { } ke andar likho"],["!src:/\\\\.card\\\\s+[pa]/","No rule may begin with .card p or .card a any more","Koi rule .card p ya .card a se shuru na ho"]]);', solution: `.card {
  padding: 20px;

  p {
    color: gray;
  }

  a:hover {
    color: red;
  }
}` } },
    { quiz: [{ q: { en: 'In `.menu { &:hover { … } }`, what is chosen?', hi: '`.menu { &:hover { … } }` mein kya chuna?' }, options: [{ en: 'The menu itself, while the mouse is over it', hi: 'Menu khud, jab mouse upar ho' }, { en: 'Everything in the menu that is hovered', hi: 'Menu mein jis par bhi mouse ho' }, { en: 'The parent of the menu', hi: 'Menu ka parent' }], answer: 0, why: { en: '`&` directly followed by `:hover` is `.menu:hover`.', hi: '`&` ke theek baad `:hover` yaani `.menu:hover`.' } }] },
  ],
};
