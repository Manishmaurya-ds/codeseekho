export default {
  id: 'learn-plan',
  title: { en: 'The plan: content apart from code', hi: 'Plan: content alag, code alag' },
  blocks: [
    { en: `This is the biggest project of the course: a site that brings new words every day, with word cards, a quiz with a timer, streaks, a leaderboard, and a beautiful PDF for every day. You can use the same machine for anything that is learned bit by bit: words, formulas, cooking, a language, exam questions.

The secret of such a site is **order**. Four files, each with one job:

| File | Holds | Who changes it |
|---|---|---|
| \`config.js\` | settings: name, start date, time of the new day | you, once |
| \`data/days.js\` | all content: words, meanings, questions | you, again and again |
| \`assets/style.css\` | the look | rarely |
| \`assets/app.js\` | the machine that turns data into pages | when something new is needed |

A new day means: add data. Not one line of HTML is written again. That is why one person can fill two hundred days.`, hi: `Ye course ka sabse bada project hai: site jo har din naye shabd laati hai, word cards, timer wala quiz, streak, leaderboard, aur har din ka sundar PDF. Yahi machine kisi bhi cheez ke liye chalegi jo thodi-thodi seekhi jaati hai: shabd, formula, khaana banana, bhasha, exam ke sawaal.

Aisi site ka raaz **vyavastha** hai. Chaar files, har ek ka ek kaam:

| File | Kya hai | Kaun badalta hai |
|---|---|---|
| \`config.js\` | settings: naam, shuru ki tareekh, naye din ka samay | tum, ek baar |
| \`data/days.js\` | saara content: shabd, matlab, sawaal | tum, baar-baar |
| \`assets/style.css\` | look | kabhi-kabhi |
| \`assets/app.js\` | machine jo data ko page banati hai | jab kuch naya chahiye |

Naya din matlab: data jodo. HTML ki ek line bhi dobara nahi likhni. Isi liye ek insaan do sau din bhar sakta hai.` },
    { title: { en: 'The settings, config.js', hi: 'Settings, config.js' }, code: `window.CONFIG = {
  NAME: 'Shabd',
  DAYS: 100,
  START_DATE: '2027-01-04',  // day 1
  UNLOCK_HOUR: 6,            // a new day opens at six in the morning
};`, run: false, lang: 'js' },
    { title: { en: 'One day of content, data/days.js', hi: 'Ek din ka content, data/days.js' }, code: `window.DAYS = [
  {
    day: 1,
    sections: [
      {
        title: 'Useful words', color: '#a3472f',
        items: [
          {
            word: 'Frugal', say: 'FROO-gul', kind: 'adjective', hindi: 'किफ़ायती',
            meaning: 'careful with money and things; using only what is needed',
            examples: ['Her frugal lunch was rice and lemon.'],
            like: ['thrifty', 'sparing'], against: ['wasteful', 'lavish'],
            trick: 'Frugal and fruit both begin with fru: a plain fruit is a frugal lunch.',
          },
        ],
      },
    ],
    quiz: [
      { ask: 'Choose the word closest to FRUGAL', answers: ['thrifty', 'noisy', 'lavish', 'brave'], right: 0 },
    ],
  },
];`, run: false, lang: 'js' },
    { how: { en: `1. \`window.DAYS = […]\` makes the list known to all other scripts of the page.
2. A day has sections, a section has items, an item has fields. That is a tree of objects and lists.
3. Fields that are missing are simply not shown. So a short item needs only \`word\` and \`meaning\`.
4. The quiz stands next to the words of the same day: one place to write, one place to check.`, hi: `1. \`window.DAYS = […]\` list ko page ki saari scripts ke liye khol deta hai.
2. Din mein sections, section mein items, item mein fields. Object aur list ka ped.
3. Jo field nahi hai woh bas nahi dikhti. Chhote item ko sirf \`word\` aur \`meaning\` chahiye.
4. Quiz usi din ke shabdon ke paas hai: likhne ki ek jagah, check karne ki ek jagah.` } },
    { h: { en: 'The look: paper, ink, one warm colour', hi: 'Look: kaagaz, ink, ek garam rang' } },
    { en: 'A learning site should feel like a good book, not like an app that shouts. Cream paper, nearly black ink, one strong warm colour, one quiet second colour, a little gold for special things. Headings in a serif font, small things in a clear sans serif font.', hi: 'Seekhne ki site achhi kitaab jaisi lage, chillane wale app jaisi nahi. Cream kaagaz, lagbhag kaali ink, ek tez garam rang, ek shaant doosra rang, khaas cheezon ke liye thoda sona. Headings serif font mein, chhoti cheezein saaf sans serif mein.' },
    { quiz: [{ q: { en: '? A new day should be added. What do you change?', hi: 'Naya din jodna hai. Kya badloge?' }, options: ['`index.html`', '`assets/app.js`', '`data/days.js`', { en: 'All of them', hi: 'Sab' }], answer: 2, why: { en: 'Content lives only in the data file. The machine draws it.', hi: 'Content sirf data file mein rehta hai. Machine use banati hai.' } }, { q: { en: '? Why does `config.js` exist at all?', hi: '`config.js` hai hi kyun?' }, options: [{ en: 'Browsers need it', hi: 'Browser ko chahiye' }, { en: 'Everything a new owner must change stands in one short file', hi: 'Naye maalik ko jo badalna hai sab ek chhoti file mein hai' }, { en: 'It makes the page faster', hi: 'Page tez hota hai' }, { en: 'It hides secrets', hi: 'Secrets chhupata hai' }], answer: 1, why: { en: 'But remember: everybody can read it. No passwords in it.', hi: 'Par yaad rakho: koi bhi padh sakta hai. Isme password nahi.' } }] },
    { exercise: { task: { en: 'The colours as variables: `:root` with `--paper: #fbf7ef`, `--ink: #2a2521`, `--rust: #a3472f`, `--teal: #1f5e5b`, `--gold: #c9a24b`. `body` has the background `var(--paper)`, the text `var(--ink)` and the font `17px/1.6 Lora, Georgia, serif`.', hi: 'Rang variables mein: `:root` mein `--paper: #fbf7ef`, `--ink: #2a2521`, `--rust: #a3472f`, `--teal: #1f5e5b`, `--gold: #c9a24b`. `body` background `var(--paper)`, text `var(--ink)`, font `17px/1.6 Lora, Georgia, serif`.' }, starter: '<h1>Shabd</h1>', test: 'return same("\\u003cstyle>\\n  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }\\n  body { background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }\\n\\u003c/style>\\n\\u003ch1>Shabd\\u003c/h1>");', solution: `<style>
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
  body { background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
</style>
<h1>Shabd</h1>` } },
    { exercise: { task: { en: '`count(day)`: how many words has a day? Add up the items of all its sections.', hi: '`count(day)`: ek din mein kitne shabd? Saare sections ke items jodo.' }, starter: `<p>Data first</p>
<script>
  const day = { day: 1, sections: [{ items: ['a', 'b', 'c'] }, { items: ['d'] }] };
  function count(day) {

  }
</script>`, test: 'return ck([["js:count(day) === 4","The example has 4 words.","Example mein 4 shabd hain."],["js:count({ sections: [] }) === 0","A day without sections has 0.","Bina section ke din mein 0."]]);', solution: `<p>Data first</p>
<script>
  const day = { day: 1, sections: [{ items: ['a', 'b', 'c'] }, { items: ['d'] }] };
  function count(day) {
    return day.sections.reduce((n, s) => n + s.items.length, 0);
  }
</script>` } },
    { exercise: { task: { en: '`esc(text)` makes text safe before it goes into HTML: `&` becomes `&amp;`, `<` becomes `&lt;`, `>` becomes `&gt;`, `"` becomes `&quot;`.', hi: '`esc(text)` text ko HTML mein jaane se pehle surakshit kare: `&` ka `&amp;`, `<` ka `&lt;`, `>` ka `&gt;`, `"` ka `&quot;`.' }, starter: `<p>Safe text</p>
<script>
  function esc(text) {

  }
</script>`, test: `return ck([["js:esc('\\u003cb>\\"A & B\\"\\u003c/b>') === '&lt;b&gt;&quot;A &amp; B&quot;&lt;/b&gt;'","Replace & first, then the others.","Pehle & badlo, phir baaki."],["js:esc(5) === '5'","Numbers should work too.","Number bhi chale."]]);`, solution: `<p>Safe text</p>
<script>
  function esc(text) {
    return String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  }
</script>` } },
    { exercise: { task: { en: 'Find one day: `dayOf(days, n)` gives the day object with the number `n`, or `undefined`.', hi: 'Ek din dhoondho: `dayOf(days, n)` number `n` wala din de, warna `undefined`.' }, starter: `<p>Look it up</p>
<script>
  function dayOf(days, n) {

  }
</script>`, test: 'return ck([["js:dayOf([{ day: 1 }, { day: 7, x: 5 }], 7).x === 5 && dayOf([{ day: 1 }], 9) === undefined","Find it by its field day, not by its place.","Field day se dhoondho, jagah se nahi."]]);', solution: `<p>Look it up</p>
<script>
  function dayOf(days, n) {
    return days.find((d) => d.day === n);
  }
</script>` } },
  ],
};
