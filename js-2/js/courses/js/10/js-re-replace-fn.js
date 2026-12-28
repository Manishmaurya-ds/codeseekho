export default {
  id: 'js-re-replace-fn',
  title: { en: 'Replace with a function', hi: 'Function se replace' },
  blocks: [
    { en: 'Instead of a text you give `replace` a function. It is called for **every hit** and gets: the hit, the groups, the position. What it gives back is inserted. So you can calculate while replacing.', hi: '`replace` ko text ki jagah function do. Wo **har hit** ke liye bulaya jaata hai aur use milta hai: hit, groups, position. Jo wapas de wo daala jaata hai. Yaani replace karte hue hisaab kar sakte ho.' },
    { title: { en: 'Calculating while replacing', hi: 'Replace karte hue hisaab' }, code: `console.log('Tea 15, bun 20'.replace(/\\d+/g, (n) => n * 2));
console.log('hello big world'.replace(/\\b\\w/g, (c) => c.toUpperCase()));
const names = { 1: 'one', 2: 'two' };
console.log('1 and 2 and 3'.replace(/\\d/g, (d) => names[d] ?? d));` },
    { exercise: { task: { en: `Write the function \`raiseAll\`. Every number in the text goes up by \`n\`.

- \`raiseAll('a 5 b 10', 1)\` → \`"a 6 b 11"\`
- \`raiseAll('x', 5)\` → \`"x"\``, hi: `Function \`raiseAll\` likho. Text ka har number \`n\` zyada.

- \`raiseAll('a 5 b 10', 1)\` → \`"a 6 b 11"\`
- \`raiseAll('x', 5)\` → \`"x"\`` }, starter: `function raiseAll(text, n) {
  
}`, solution: `function raiseAll(text, n) {
  return text.replace(/\\d+/g, (d) => Number(d) + n);
}`, test: `return jsx({"f":"raiseAll","args":["'a 5 b 10', 1","'x', 5"]},["\\"a 6 b 11\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`titleWords\`. Every word begins with a big letter (rest unchanged).

- \`titleWords('hello big world')\` → \`"Hello Big World"\`
- \`titleWords('x')\` → \`"X"\``, hi: `Function \`titleWords\` likho. Har word bade akshar se (baaki waisa).

- \`titleWords('hello big world')\` → \`"Hello Big World"\`
- \`titleWords('x')\` → \`"X"\`` }, starter: `function titleWords(text) {
  
}`, solution: `function titleWords(text) {
  return text.replace(/\\b\\w/g, (c) => c.toUpperCase());
}`, test: `return jsx({"f":"titleWords","args":["'hello big world'","'x'","''"]},["\\"Hello Big World\\"","\\"X\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`toKebab\`. \`'backgroundColor'\` becomes \`'background-color'\`.

- \`toKebab('backgroundColor')\` → \`"background-color"\`
- \`toKebab('x')\` → \`"x"\``, hi: `Function \`toKebab\` likho. \`'backgroundColor'\` se \`'background-color'\`.

- \`toKebab('backgroundColor')\` → \`"background-color"\`
- \`toKebab('x')\` → \`"x"\`` }, starter: `function toKebab(name) {
  
}`, solution: `function toKebab(name) {
  return name.replace(/[A-Z]/g, (c) => \`-\${c.toLowerCase()}\`);
}`, test: `return jsx({"f":"toKebab","args":["'backgroundColor'","'x'","'borderTopWidth'"]},["\\"background-color\\"","\\"x\\"","\\"border-top-width\\""]);` } },
    { exercise: { task: { en: `Write the function \`toCamel\`. And back: \`'background-color'\` becomes \`'backgroundColor'\`.

- \`toCamel('background-color')\` → \`"backgroundColor"\`
- \`toCamel('x')\` → \`"x"\``, hi: `Function \`toCamel\` likho. Aur wapas: \`'background-color'\` se \`'backgroundColor'\`.

- \`toCamel('background-color')\` → \`"backgroundColor"\`
- \`toCamel('x')\` → \`"x"\`` }, starter: `function toCamel(name) {
  
}`, solution: `function toCamel(name) {
  return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}`, test: `return jsx({"f":"toCamel","args":["'background-color'","'x'","'border-top-width'"]},["\\"backgroundColor\\"","\\"x\\"","\\"borderTopWidth\\""]);` } },
    { exercise: { task: { en: `Write the function \`renderTemplate\`. Fills \`{{ name }}\` (spaces inside are optional) from an object; unknown names stay empty.

- \`renderTemplate('Hi {{name}}, {{ n }} new, {{zz}}!', { name: 'Tara', n: 3 })\` → \`"Hi Tara, 3 new, !"\`
- \`renderTemplate('x', {})\` → \`"x"\``, hi: `Function \`renderTemplate\` likho. \`{{ name }}\` (andar spaces optional) object se bhare; anjaan naam khaali.

- \`renderTemplate('Hi {{name}}, {{ n }} new, {{zz}}!', { name: 'Tara', n: 3 })\` → \`"Hi Tara, 3 new, !"\`
- \`renderTemplate('x', {})\` → \`"x"\`` }, starter: `function renderTemplate(text, data) {
  
}`, solution: `function renderTemplate(text, data) {
  return text.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g, (_, k) => data[k] ?? '');
}`, test: `return jsx({"f":"renderTemplate","args":["'Hi {{name}}, {{ n }} new, {{zz}}!', { name: 'Tara', n: 3 }","'x', {}"]},["\\"Hi Tara, 3 new, !\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`escapeHtml\`. \`&\`, \`<\`, \`>\`, \`"\` become \`&amp;\`, \`&lt;\`, \`&gt;\`, \`&quot;\` in one go.

- \`escapeHtml('<a href="x">T & J</a>')\` → \`"&lt;a href=&quot;x&quot;&gt;T &amp; J&lt;/a&gt;"\`
- \`escapeHtml('ok')\` → \`"ok"\``, hi: `Function \`escapeHtml\` likho. \`&\`, \`<\`, \`>\`, \`"\` ek baar mein \`&amp;\`, \`&lt;\`, \`&gt;\`, \`&quot;\`.

- \`escapeHtml('<a href="x">T & J</a>')\` → \`"&lt;a href=&quot;x&quot;&gt;T &amp; J&lt;/a&gt;"\`
- \`escapeHtml('ok')\` → \`"ok"\`` }, starter: `function escapeHtml(text) {
  
}`, solution: `function escapeHtml(text) {
  return text.replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  );
}`, test: `return jsx({"f":"escapeHtml","args":["'<a href=\\"x\\">T & J</a>'","'ok'"]},["\\"&lt;a href=&quot;x&quot;&gt;T &amp; J&lt;/a&gt;\\"","\\"ok\\""]);` } },
    { exercise: { task: { en: `Write the function \`celsiusInText\`. \`'32F'\` in a text becomes \`'0C'\`, rounded.

- \`celsiusInText('cold 32F, hot 100F')\` → \`"cold 0C, hot 38C"\`
- \`celsiusInText('none')\` → \`"none"\``, hi: `Function \`celsiusInText\` likho. Text mein \`'32F'\` \`'0C'\` bane, round.

- \`celsiusInText('cold 32F, hot 100F')\` → \`"cold 0C, hot 38C"\`
- \`celsiusInText('none')\` → \`"none"\`` }, starter: `function celsiusInText(text) {
  
}`, solution: `function celsiusInText(text) {
  return text.replace(
    /(\\d+)F\\b/g,
    (_, f) => \`\${Math.round(((f - 32) * 5) / 9)}C\`,
  );
}`, test: `return jsx({"f":"celsiusInText","args":["'cold 32F, hot 100F'","'none'"]},["\\"cold 0C, hot 38C\\"","\\"none\\""]);` } },
    { exercise: { task: { en: `Write the function \`groupThousands\`. Puts a comma after every three digits: \`1234567\` becomes \`'1,234,567'\` (with a lookahead or a loop).

- \`groupThousands(1234567)\` → \`"1,234,567"\`
- \`groupThousands(999)\` → \`"999"\``, hi: `Function \`groupThousands\` likho. Har teen digits par comma: \`1234567\` se \`'1,234,567'\` (lookahead ya loop se).

- \`groupThousands(1234567)\` → \`"1,234,567"\`
- \`groupThousands(999)\` → \`"999"\`` }, starter: `function groupThousands(n) {
  
}`, solution: `function groupThousands(n) {
  return String(n).replace(/\\B(?=(\\d{3})+$)/g, ',');
}`, test: 'return jsx({"f":"groupThousands","args":["1234567","999","1000"]},["\\"1,234,567\\"","\\"999\\"","\\"1,000\\""]);' } },
  ],
};
