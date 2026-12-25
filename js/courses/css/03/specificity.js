export default {
  id: 'specificity',
  title: { en: 'The weight of a selector', hi: 'Selector ka wazan' },
  blocks: [
    { en: `Several rules hit the same element and say different things about the same property. Who wins? First the **weight** of the selector is compared. Count three numbers:

1. How many **ids** (\`#menu\`)?
2. How many **classes**, attributes and states (\`.big\`, \`[href]\`, \`:hover\`)?
3. How many **names** of elements and pseudo-elements (\`p\`, \`::before\`)?

Compare from left to right. \`1-0-0\` beats \`0-9-9\`: one id beats any number of classes. Only if all three are equal, the **later** rule wins.`, hi: `Kai rules same element par lagte hain aur same property ke baare mein alag bolte hain. Kaun jeetega? Pehle selector ka **wazan** dekha jaata hai. Teen number gino:

1. Kitni **id** (\`#menu\`)?
2. Kitni **class**, attribute aur state (\`.big\`, \`[href]\`, \`:hover\`)?
3. Kitne element ke **naam** aur pseudo-element (\`p\`, \`::before\`)?

Left se right milao. \`1-0-0\` \`0-9-9\` ko haraata hai: ek id kitni bhi class ko. Teeno barabar ho tabhi **baad wala** rule jeet-ta hai.` },
    { title: { en: 'Four rules, one winner', hi: 'Chaar rules, ek jeet' }, code: `p { color: gray; }
main p { color: blue; }
.note { color: green; }
p.note { color: crimson; }`, html: '<main id="page"><p class="note hot">What colour am I?</p></main>' },
    { how: { en: '`p` weighs 0-0-1, `main p` 0-0-2, `.note` 0-1-0, `p.note` 0-1-1. The heaviest is `p.note`: the text is crimson. The order in the file does not matter here.', hi: '`p` ka wazan 0-0-1, `main p` 0-0-2, `.note` 0-1-0, `p.note` 0-1-1. Sabse bhaari `p.note`: text crimson. File ka order yahan matter nahi karta.' } },
    { quiz: [{ q: { en: 'What does `#menu .item a:hover` weigh?', hi: '`#menu .item a:hover` ka wazan?' }, options: ['1-1-1', '1-2-1', '1-1-2', '0-3-1'], answer: 1, why: { en: 'One id; one class and one state make 2; one name.', hi: 'Ek id; ek class aur ek state milke 2; ek naam.' } }, { q: { en: 'What does `ul li a` weigh?', hi: '`ul li a` ka wazan?' }, options: ['3-0-0', '0-3-0', '0-0-3'], answer: 2, why: { en: 'Three names.', hi: 'Teen naam.' } }, { q: { en: 'Which colour has the text?', hi: 'Text ka rang?' }, options: ['green', 'orange', 'navy'], answer: 1, code: `.note { color: green; }
#page p { color: orange; }
p.note.hot { color: navy; }`, why: { en: '`#page p` has an id: 1-0-1 beats 0-2-1.', hi: '`#page p` mein id hai: 1-0-1, 0-2-1 ko haraata hai.' } }, { q: { en: 'What does `:is(#page, main) p` weigh?', hi: '`:is(#page, main) p` ka wazan?' }, options: ['1-0-1', '0-0-2', '0-1-1'], answer: 0, why: { en: '`:is()` weighs as much as the strongest entry of its list, here the id.', hi: '`:is()` ka wazan uski list ki sabse takatwar entry jitna, yahan id.' } }] },
    { exercise: { task: { en: 'Without changing the given rules: add **one rule below** so that the note becomes `seagreen`. A selector with two classes is enough.', hi: 'Diye rules badle bina **neeche ek rule** jodo jisse note `seagreen` ho. Do class wala selector kaafi hai.' }, html: '<main id="page"><p class="note hot">What colour am I?</p></main>', starter: 'p.note { color: crimson; }', test: 'return sheet("p.note { color: crimson; }\\n.note.hot { color: seagreen; }");', solution: `p.note { color: crimson; }
.note.hot { color: seagreen; }` } },
    { exercise: { task: { en: 'Somebody used an id. Beat it without `!important`: the text should be `teal`.', hi: 'Kisi ne id lagayi. `!important` ke bina haraao: text `teal` ho.' }, html: '<main id="page"><p class="note hot">What colour am I?</p></main>', starter: '#page p { color: red; }', test: 'return sheet("#page p { color: red; }\\n#page .note { color: teal; }") && ck(["loose",["!src:/important/","Without !important, please","!important ke bina"]]);', solution: `#page p { color: red; }
#page .note { color: teal; }` } },
    { exercise: { task: { en: 'The base style should be easy to overrule. Put `:where( )` around the selector of the first rule, so that `.note` wins.', hi: 'Base style aasani se badla ja sake. Pehle rule ke selector ko `:where( )` mein daalo, taaki `.note` jeete.' }, html: '<main id="page"><p class="note hot">What colour am I?</p></main>', starter: `#page p { color: gray; }
.note { color: darkorange; }`, test: 'return sheet(":where(#page p) { color: gray; }\\n.note { color: darkorange; }");', solution: `:where(#page p) { color: gray; }
.note { color: darkorange; }` } },
    { tip: { en: 'Write selectors as light as possible: one class is enough almost always. Then you can overrule everything later without a fight.', hi: 'Selector jitna halka ho utna achha: lagbhag hamesha ek class kaafi hai. Tab baad mein sab kuch bina ladai ke badal sakte ho.' } },
  ],
};
