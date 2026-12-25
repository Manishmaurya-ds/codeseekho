export default {
  id: 'own-counter-style',
  title: { en: 'Your own numbers: @counter-style', hi: 'Apne number: @counter-style' },
  blocks: [
    { en: 'You can invent a way of counting: with emojis, with letters of a language, with stars. `system` says how it goes on, `symbols` are the signs, `suffix` stands behind each.', hi: 'Ginne ka apna tareeka banao: emoji, kisi bhasha ke akshar, taare. `system` kaise aage badhe, `symbols` nishaan, `suffix` har ek ke baad.' },
    { title: { en: 'Moons that wax', hi: 'Badhta chand' }, code: `@counter-style moons {
  system: cyclic;
  symbols: "🌑" "🌓" "🌕" "🌗";
  suffix: "  ";
}
.steps { list-style: moons; }`, html: '<ol class="steps"><li>Boil</li><li>Wait</li><li>Pour</li><li>Drink</li></ol>' },
    { how: { en: '`cyclic` begins again when the signs are used up.', hi: '`cyclic` nishaan khatam hone par phir shuru.' } },
    { exercise: { task: { en: 'Name `ticks`, `cyclic`, only the sign `"✔"`, suffix `" "`; `.steps` uses it.', hi: 'Naam `ticks`, `cyclic`, sirf nishaan `"✔"`, suffix `" "`; `.steps` use kare.' }, html: '<ol class="steps"><li>Boil</li><li>Wait</li><li>Pour</li><li>Drink</li></ol>', starter: '', test: 'return sheet("@counter-style ticks {\\n  system: cyclic;\\n  symbols: \\"✔\\";\\n  suffix: \\" \\";\\n}\\n.steps {\\n  list-style: ticks;\\n}");', solution: `@counter-style ticks {
  system: cyclic;
  symbols: "✔";
  suffix: " ";
}
.steps {
  list-style: ticks;
}` } },
    { exercise: { task: { en: 'Name `step`, built on the normal numbers: `system: extends decimal`, `prefix: "Step "`, `suffix: ": "`.', hi: 'Naam `step`, normal number par: `system: extends decimal`, `prefix: "Step "`, `suffix: ": "`.' }, html: '<ol class="steps"><li>Boil</li><li>Wait</li><li>Pour</li><li>Drink</li></ol>', starter: '', test: 'return sheet("@counter-style step {\\n  system: extends decimal;\\n  prefix: \\"Step \\";\\n  suffix: \\": \\";\\n}\\n.steps {\\n  list-style: step;\\n}");', solution: `@counter-style step {
  system: extends decimal;
  prefix: "Step ";
  suffix: ": ";
}
.steps {
  list-style: step;
}` } },
    { exercise: { task: { en: 'Hindi letters: name `hindi`, `system: alphabetic`, `symbols: क ख ग घ`, `suffix: ") "`.', hi: 'Hindi akshar: naam `hindi`, `system: alphabetic`, `symbols: क ख ग घ`, `suffix: ") "`.' }, html: '<ol class="steps"><li>Boil</li><li>Wait</li><li>Pour</li><li>Drink</li></ol>', starter: '', test: 'return sheet("@counter-style hindi {\\n  system: alphabetic;\\n  symbols: क ख ग घ;\\n  suffix: \\") \\";\\n}\\n.steps {\\n  list-style: hindi;\\n}");', solution: `@counter-style hindi {
  system: alphabetic;
  symbols: क ख ग घ;
  suffix: ") ";
}
.steps {
  list-style: hindi;
}` } },
    { exercise: { task: { en: 'Everything a style can say, name `full`: `system: numeric`, `symbols: "0" "1" "2"`, `negative: "minus "`, `pad: 3 "0"`, `range: 1 26`, `fallback: decimal`, `speak-as: numbers`.', hi: 'Style sab kuch bata sakta hai, naam `full`: `system: numeric`, `symbols: "0" "1" "2"`, `negative: "minus "`, `pad: 3 "0"`, `range: 1 26`, `fallback: decimal`, `speak-as: numbers`.' }, html: '<ol class="steps"><li>Boil</li><li>Wait</li><li>Pour</li><li>Drink</li></ol>', starter: '', test: 'return sheet("@counter-style full {\\n  system: numeric;\\n  symbols: \\"0\\" \\"1\\" \\"2\\";\\n  negative: \\"minus \\";\\n  pad: 3 \\"0\\";\\n  range: 1 26;\\n  fallback: decimal;\\n  speak-as: numbers;\\n}\\n.steps {\\n  list-style: full;\\n}");', solution: `@counter-style full {
  system: numeric;
  symbols: "0" "1" "2";
  negative: "minus ";
  pad: 3 "0";
  range: 1 26;
  fallback: decimal;
  speak-as: numbers;
}
.steps {
  list-style: full;
}` } },
    { exercise: { task: { en: 'With the function `symbols()` you need no name (Firefox): `list-style: symbols(cyclic "◆" "◇")`, before it `list-style: square` for the others.', hi: '`symbols()` function se naam nahi chahiye (Firefox): `list-style: symbols(cyclic "◆" "◇")`, pehle baaki ke liye `list-style: square`.' }, html: '<ol class="steps"><li>Boil</li><li>Wait</li><li>Pour</li><li>Drink</li></ol>', starter: '', test: 'return ck(["loose",["src:/list-style:\\\\s*square\\\\s*;[\\\\s\\\\S]*list-style:\\\\s*symbols\\\\(\\\\s*cyclic\\\\s+\\"◆\\"\\\\s+\\"◇\\"\\\\s*\\\\)/","First square, then symbols(cyclic \\"◆\\" \\"◇\\")","Pehle square, phir symbols(cyclic \\"◆\\" \\"◇\\")"]]);', solution: `.steps {
  list-style: square;
  list-style: symbols(cyclic "◆" "◇");
}` } },
  ],
};
