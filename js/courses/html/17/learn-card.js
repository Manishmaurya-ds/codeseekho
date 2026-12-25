export default {
  id: 'learn-card',
  title: { en: 'The word card: from data to a beautiful card', hi: 'Word card: data se sundar card tak' },
  blocks: [
    { en: 'The heart of the site. One function gets an item and gives its HTML. Every field that is missing leaves no empty space, because each part is only written when it is there.', hi: 'Site ka dil. Ek function item leta hai aur HTML deta hai. Jo field nahi hai woh khaali jagah nahi chhodti, kyunki har hissa tabhi likha jaata hai jab ho.' },
    { title: { en: 'Two cards from two objects', hi: 'Do objects se do cards' }, code: `<style>
  body { margin: 0; padding: 20px; background: #fbf7ef; color: #2a2521; font: 17px/1.6 Lora, Georgia, serif; }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 16px; }
  .word { padding: 20px; background: #fffdf8; border: 1px solid #e6dcc8; border-left: 4px solid var(--c, #a3472f); border-radius: 14px; }
  .word h3 { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0; font-size: 26px; font-weight: 600; }
  .word .say { font: 600 13px Poppins, system-ui, sans-serif; padding: 4px 9px; border-radius: 7px; background: #f8e4dc; color: #a3472f; }
  .word button { border: 0; border-radius: 50%; width: 34px; height: 34px; background: #f1e8d6; }
  .word i { font-size: 15px; color: #7a6f63; }
  .word .hi { font-size: 19px; color: #1f5e5b; font-weight: 600; margin: 4px 0; }
  .word ul { padding-left: 18px; color: #6a6057; font-style: italic; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; font: 14px Poppins, system-ui, sans-serif; margin-top: 8px; }
  .chips span { padding: 3px 11px; border-radius: 99px; background: #dcefe9; color: #1f5e5b; }
  .chips.no span { background: #fbe0db; color: #a3372f; }
  .trick { margin-top: 12px; padding: 10px 14px; border-radius: 10px; background: #f7edd6; font-size: 15px; }
</style>
<div class="cards" id="cards"></div>
<script>
  const items = [
    { word: 'Frugal', say: 'FROO-gul', kind: 'adjective', hindi: 'किफ़ायती', meaning: 'careful with money and things; using only what is needed', examples: ['Her frugal lunch was rice and lemon.'], like: ['thrifty', 'sparing'], against: ['wasteful', 'lavish'], trick: 'A plain fruit is a frugal lunch: both begin with fru.' },
    { word: 'Brisk', say: 'brisk', kind: 'adjective', hindi: 'फुर्तीला', meaning: 'quick and full of energy', examples: ['A brisk walk before breakfast.'], against: ['slow'], color: '#2a9d8f' },
  ];
  const chips = (list, cls = '') => list?.length ? \`<div class="chips \${cls}">\${list.map((x) => \`<span>\${x}</span>\`).join('')}</div>\` : '';
  const card = (x) => \`<article class="word" style="--c: \${x.color || '#a3472f'}">
    <h3>\${x.word} <span class="say">\${x.say}</span> <button data-say="\${x.word}" aria-label="Listen to \${x.word}">🔊</button> <i>\${x.kind}</i></h3>
    <p class="hi" lang="hi">\${x.hindi}</p><p>\${x.meaning}</p>
    \${x.examples ? \`<ul>\${x.examples.map((e) => \`<li>\${e}</li>\`).join('')}</ul>\` : ''}
    \${chips(x.like)}\${chips(x.against, 'no')}
    \${x.trick ? \`<p class="trick"><b>Trick</b> \${x.trick}</p>\` : ''}</article>\`;
  cards.innerHTML = items.map(card).join('');
  cards.onclick = (e) => {
    const word = e.target.closest('[data-say]')?.dataset.say;
    if (!word) return;
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-IN';
    u.rate = 0.85;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  };
</script>` },
    { how: { en: `1. \`card(x)\` is one long template. \`\${x.trick ? … : ''}\` means: only when there is a trick.
2. \`chips\` is a small helper, because synonyms and antonyms look alike and differ only in colour.
3. The strong colour of a section goes in as the variable \`--c\`, so one CSS rule serves all sections.
4. One listener on \`#cards\` serves all loudspeaker buttons, also those of tomorrow.`, hi: `1. \`card(x)\` ek lamba template hai. \`\${x.trick ? … : ''}\` matlab: sirf tab jab trick ho.
2. \`chips\` chhota helper hai, kyunki synonym aur antonym ek jaise dikhte hain, sirf rang alag.
3. Section ka tez rang variable \`--c\` mein jaata hai, isliye ek CSS rule saare sections ke liye.
4. \`#cards\` par ek listener saare speaker buttons ke liye, kal ke bhi.` } },
    { exercise: { task: { en: 'The card in plain HTML: an `article` with the class `word`: the `h3` `Lucid`, a paragraph with `lang="hi"` and `स्पष्ट`, a paragraph `easy to understand`.', hi: 'Card saade HTML mein: class `word` ka `article`: `h3` `Lucid`, `lang="hi"` wala paragraph `स्पष्ट`, paragraph `easy to understand`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003carticle class=\\"word\\">\\n  \\u003ch3>Lucid\\u003c/h3>\\n  \\u003cp lang=\\"hi\\">स्पष्ट\\u003c/p>\\n  \\u003cp>easy to understand\\u003c/p>\\n\\u003c/article>");', solution: `<article class="word">
  <h3>Lucid</h3>
  <p lang="hi">स्पष्ट</p>
  <p>easy to understand</p>
</article>` } },
    { exercise: { task: { en: 'Its look: `.word` has 20 pixels of padding, the background `#fffdf8`, the border `1px solid #e6dcc8`, corners 14 pixels and then a left border `4px solid #a3472f`.', hi: 'Uska look: `.word` padding 20 pixel, background `#fffdf8`, border `1px solid #e6dcc8`, kone 14 pixel, phir left border `4px solid #a3472f`.' }, starter: '<article class="word"><h3>Lucid</h3></article>', test: 'return same("\\u003cstyle>\\n  .word { padding: 20px; background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 14px; border-left: 4px solid #a3472f; }\\n\\u003c/style>\\n\\u003carticle class=\\"word\\">\\u003ch3>Lucid\\u003c/h3>\\u003c/article>");', solution: `<style>
  .word { padding: 20px; background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 14px; border-left: 4px solid #a3472f; }
</style>
<article class="word"><h3>Lucid</h3></article>` } },
    { exercise: { task: { en: '`chips(list)` gives `<div class="chips"><span>a</span><span>b</span></div>`, and an empty text when the list is empty or missing.', hi: '`chips(list)` de `<div class="chips"><span>a</span><span>b</span></div>`, list khaali ya na ho to khaali text.' }, starter: `<p>Small pills</p>
<script>
  function chips(list) {

  }
</script>`, test: `return ck([["js:chips(['a', 'b']) === '\\u003cdiv class=\\"chips\\">\\u003cspan>a\\u003c/span>\\u003cspan>b\\u003c/span>\\u003c/div>'","Two words give two spans in a div.","Do shabd se div mein do span."],["js:chips([]) === '' && chips(undefined) === ''","Nothing gives an empty text.","Kuch na ho to khaali text."]]);`, solution: `<p>Small pills</p>
<script>
  function chips(list) {
    if (!list || !list.length) return '';
    return \`<div class="chips">\${list.map((x) => \`<span>\${x}</span>\`).join('')}</div>\`;
  }
</script>` } },
    { exercise: { task: { en: '`card(x)` with optional parts: always `<article><h3>WORD</h3><p>MEANING</p></article>`; when there is a `trick`, `<p class="trick">TRICK</p>` stands before `</article>`.', hi: '`card(x)`, kuch hisse zaroori nahi: hamesha `<article><h3>WORD</h3><p>MEANING</p></article>`; `trick` ho to `</article>` se pehle `<p class="trick">TRICK</p>`.' }, starter: `<div id="out"></div>
<script>
  function card(x) {

  }
</script>`, test: `return ck([["js:card({ word: 'Zeal', meaning: 'great energy' }) === '\\u003carticle>\\u003ch3>Zeal\\u003c/h3>\\u003cp>great energy\\u003c/p>\\u003c/article>'","Without a trick there is no third paragraph and no undefined.","Bina trick teesra paragraph nahi, undefined bhi nahi."],["js:card({ word: 'Zeal', meaning: 'great energy', trick: 'Z' }) === '\\u003carticle>\\u003ch3>Zeal\\u003c/h3>\\u003cp>great energy\\u003c/p>\\u003cp class=\\"trick\\">Z\\u003c/p>\\u003c/article>'","With a trick it stands at the end.","Trick ho to ant mein."]]);`, solution: `<div id="out"></div>
<script>
  function card(x) {
    return \`<article><h3>\${x.word}</h3><p>\${x.meaning}</p>\${x.trick ? \`<p class="trick">\${x.trick}</p>\` : ''}</article>\`;
  }
</script>` } },
    { exercise: { task: { en: 'Search all words: `find(items, text)` gives the items whose `word`, `meaning` or `hindi` contains the text, big and small letters alike.', hi: 'Saare shabdon mein dhoondho: `find(items, text)` woh items de jinke `word`, `meaning` ya `hindi` mein text ho, chhote-bade akshar barabar.' }, starter: `<p>Search</p>
<script>
  function find2(items, text) {

  }
</script>`, test: `return ck([["js:(() => { const l = [{ word: 'Brisk', meaning: 'quick', hindi: 'फुर्तीला' }, { word: 'Zeal', meaning: 'energy' }]; return find2(l, 'QUI')[0].word === 'Brisk' && find2(l, 'फुर्ती').length === 1 && find2(l, 'zea').length === 1 && find2(l, 'xyz').length === 0; })()","Look in all three fields; a missing field must not cause an error.","Teeno fields mein dekho; field na ho to error na aaye."]]);`, solution: `<p>Search</p>
<script>
  function find2(items, text) {
    const t = text.toLowerCase();
    return items.filter((x) => [x.word, x.meaning, x.hindi].some((v) => (v || '').toLowerCase().includes(t)));
  }
</script>`, hint: { en: 'The function is called `find2`, because `find` already belongs to the browser window.', hi: 'Function ka naam `find2` hai, kyunki `find` browser window ka apna hai.' } } },
  ],
};
