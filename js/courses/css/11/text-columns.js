export default {
  id: 'text-columns',
  title: { en: 'Text in columns like a newspaper', hi: 'Akhbaar jaisi columns' },
  blocks: [
    { en: '`columns: 3` cuts a text into three columns, `columns: 200px` into as many as fit. `column-gap` is the distance, `column-rule` the line between them.', hi: '`columns: 3` text ko teen column mein, `columns: 200px` jitne fit hon utne. `column-gap` doori, `column-rule` beech ki line.' },
    { exercise: { task: { en: 'Two columns with `30px` between them.', hi: 'Do column, beech mein `30px`.' }, html: '<article class="paper"><h2>The bus that sings</h2><p>The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p><p>The city thinks about a second bus, for people who want to get home.</p><p>The driver says there is only one rule: whoever knows the second verse sits in front.</p></article>', starter: '', test: 'return sheet(".paper {\\n  column-count: 2;\\n  column-gap: 30px;\\n}");', solution: `.paper {
  column-count: 2;
  column-gap: 30px;
}` } },
    { exercise: { task: { en: 'As many columns of at least `120px` as fit, with a line `1px solid gray` between them.', hi: 'Kam se kam `120px` ke jitne column aayen, beech mein `1px solid gray` line.' }, html: '<article class="paper"><h2>The bus that sings</h2><p>The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p><p>The city thinks about a second bus, for people who want to get home.</p><p>The driver says there is only one rule: whoever knows the second verse sits in front.</p></article>', starter: '', test: 'return sheet(".paper {\\n  column-width: 120px;\\n  column-rule: 1px solid gray;\\n}");', solution: `.paper {
  column-width: 120px;
  column-rule: 1px solid gray;
}` } },
    { exercise: { task: { en: 'The short form: `columns: 2 140px` (at most 2, each at least 140 pixels). The title goes over all columns: `column-span: all`.', hi: 'Chhota roop: `columns: 2 140px` (zyada se zyada 2, har ek kam se kam 140 pixel). Title saare column ke upar: `column-span: all`.' }, html: '<article class="paper"><h2>The bus that sings</h2><p>The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p><p>The city thinks about a second bus, for people who want to get home.</p><p>The driver says there is only one rule: whoever knows the second verse sits in front.</p></article>', starter: '', test: 'return sheet(".paper {\\n  columns: 2 140px;\\n}\\nh2 {\\n  column-span: all;\\n}");', solution: `.paper {
  columns: 2 140px;
}
h2 {
  column-span: all;
}` } },
    { exercise: { task: { en: 'No paragraph breaks in the middle: `break-inside: avoid`, with 2 columns.', hi: 'Koi paragraph beech se na toote: `break-inside: avoid`, 2 column.' }, html: '<article class="paper"><h2>The bus that sings</h2><p>The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p><p>The city thinks about a second bus, for people who want to get home.</p><p>The driver says there is only one rule: whoever knows the second verse sits in front.</p></article>', starter: '', test: 'return sheet(".paper {\\n  columns: 2;\\n}\\np {\\n  break-inside: avoid;\\n}");', solution: `.paper {
  columns: 2;
}
p {
  break-inside: avoid;
}` } },
    { exercise: { task: { en: 'The third paragraph starts a new column: `break-before: column` for `p:nth-of-type(3)`, in 3 columns.', hi: 'Teesra paragraph naye column se: `p:nth-of-type(3)` par `break-before: column`, 3 column.' }, html: '<article class="paper"><h2>The bus that sings</h2><p>The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p><p>The city thinks about a second bus, for people who want to get home.</p><p>The driver says there is only one rule: whoever knows the second verse sits in front.</p></article>', starter: '', test: 'return sheet(".paper {\\n  columns: 3;\\n}\\np:nth-of-type(3) {\\n  break-before: column;\\n}");', solution: `.paper {
  columns: 3;
}
p:nth-of-type(3) {
  break-before: column;
}` } },
    { exercise: { task: { en: 'The first column is filled completely before the next one starts: `column-fill: auto` with 2 columns and a height of `180px`.', hi: 'Pehla column poora bhare phir agla: `column-fill: auto`, 2 column, height `180px`.' }, html: '<article class="paper"><h2>The bus that sings</h2><p>The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p><p>The city thinks about a second bus, for people who want to get home.</p><p>The driver says there is only one rule: whoever knows the second verse sits in front.</p></article>', starter: '', test: 'return sheet(".paper {\\n  columns: 2;\\n  column-fill: auto;\\n  height: 180px;\\n}");', solution: `.paper {
  columns: 2;
  column-fill: auto;
  height: 180px;
}` } },
    { exercise: { task: { en: 'The line between the columns in single parts: 2 columns, `column-rule-style: dashed`, `column-rule-width: 3px`, `column-rule-color: crimson`.', hi: 'Beech ki line alag-alag: 2 column, `column-rule-style: dashed`, `column-rule-width: 3px`, `column-rule-color: crimson`.' }, html: '<article class="paper"><h2>The bus that sings</h2><p>The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p><p>The city thinks about a second bus, for people who want to get home.</p><p>The driver says there is only one rule: whoever knows the second verse sits in front.</p></article>', starter: '', test: 'return sheet(".paper {\\n  columns: 2;\\n  column-rule-style: dashed;\\n  column-rule-width: 3px;\\n  column-rule-color: crimson;\\n}");', solution: `.paper {
  columns: 2;
  column-rule-style: dashed;
  column-rule-width: 3px;
  column-rule-color: crimson;
}` } },
    { exercise: { task: { en: 'At a column break at least 3 lines stay below (`orphans: 3`) and 3 go up (`widows: 3`), in 2 columns.', hi: 'Column toote to kam se kam 3 line neeche (`orphans: 3`) aur 3 upar (`widows: 3`), 2 column.' }, html: '<article class="paper"><h2>The bus that sings</h2><p>The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p><p>The city thinks about a second bus, for people who want to get home.</p><p>The driver says there is only one rule: whoever knows the second verse sits in front.</p></article>', starter: '', test: 'return sheet(".paper {\\n  columns: 2;\\n  orphans: 3;\\n  widows: 3;\\n}");', solution: `.paper {
  columns: 2;
  orphans: 3;
  widows: 3;
}` } },
    { exercise: { task: { en: 'New: columns in several rows. Columns `column-width: 120px`, each only `column-height: 100px`, and then `column-wrap: wrap`.', hi: 'Naya: column kai rows mein. `column-width: 120px`, har ek sirf `column-height: 100px`, phir `column-wrap: wrap`.' }, html: '<article class="paper"><h2>The bus that sings</h2><p>The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p><p>The city thinks about a second bus, for people who want to get home.</p><p>The driver says there is only one rule: whoever knows the second verse sits in front.</p></article>', starter: '', test: 'return sheet(".paper {\\n  column-width: 120px;\\n  column-height: 100px;\\n  column-wrap: wrap;\\n}");', solution: `.paper {
  column-width: 120px;
  column-height: 100px;
  column-wrap: wrap;
}` } },
    { warn: { en: 'Never use columns for texts that are higher than the screen: people would have to scroll down, up again and down again.', hi: 'Screen se oonche text ke liye column mat lo: neeche, phir upar, phir neeche scroll karna padega.' } },
  ],
};
