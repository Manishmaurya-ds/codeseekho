export default {
  id: 'learn-board',
  title: { en: 'The leaderboard, with a Google Sheet as database', hi: 'Leaderboard, database Google Sheet' },
  blocks: [
    { en: `A leaderboard needs a place on the internet where the results of all learners meet. For a small project a **Google Sheet** is enough, and it costs nothing: a short script in the sheet receives results and gives the list back.

Think about people first: show first names or nicknames only, ask before you save anything, never collect more than you need, and give a way to delete it. Do not put phone numbers or mail addresses of learners into a public list.`, hi: `Leaderboard ko internet par ek jagah chahiye jahan sabke nateeje milte hain. Chhote project ke liye **Google Sheet** kaafi hai, muft: sheet mein chhoti script nateeje leti hai aur list wapas deti hai.

Pehle logon ka socho: sirf pehla naam ya nickname dikhao, save karne se pehle poochho, zaroorat se zyada kuch mat lo, aur delete karne ka raasta do. Learners ke phone number ya mail address kabhi public list mein mat daalo.` },
    { title: { en: 'In the Google Sheet: Extensions, Apps Script', hi: 'Google Sheet mein: Extensions, Apps Script' }, code: `function doPost(e) {
  const x = JSON.parse(e.postData.contents);
  const day = Number(x.day), marks = Number(x.marks), name = String(x.name).slice(0, 30);
  if (!name || !(day >= 1 && day <= 200) || !(marks >= -50 && marks <= 100)) return answer({ ok: false });
  SpreadsheetApp.getActive().getSheetByName('Results').appendRow([new Date(), name, day, marks, Number(x.seconds)]);
  return answer({ ok: true });
}
function doGet(e) {
  const rows = SpreadsheetApp.getActive().getSheetByName('Results').getDataRange().getValues().slice(1);
  return answer(rows.map(([, name, day, marks, seconds]) => ({ name, day, marks, seconds })));
}
function answer(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}`, run: false, lang: 'js' },
    { how: { en: `1. \`doPost\` runs when the site sends a result. Everything is checked first, because anybody could send anything.
2. \`slice(0, 30)\` cuts names that are too long.
3. \`doGet\` gives all rows back as JSON.
4. Then: Deploy, New deployment, Web app, access: anyone. The address you get goes into \`config.js\`.`, hi: `1. Site nateeja bheje to \`doPost\` chalta hai. Pehle sab check, kyunki koi bhi kuch bhi bhej sakta hai.
2. \`slice(0, 30)\` bahut lambe naam kaatta hai.
3. \`doGet\` saari rows JSON mein deta hai.
4. Phir: Deploy, New deployment, Web app, access: anyone. Jo address mile woh \`config.js\` mein.` } },
    { title: { en: 'The board', hi: 'Board' }, code: `<style>
  body { margin: 0; padding: 20px; background: #fbf7ef; color: #2a2521; font: 17px/1.6 Lora, Georgia, serif; }
  ol { max-width: 520px; margin: auto; padding: 0; list-style: none; }
  li { display: grid; grid-template-columns: 44px 1fr auto auto; gap: 12px; align-items: center; padding: 14px 18px; margin-bottom: 8px; border: 1px solid #e6dcc8; border-radius: 14px; background: #fffdf8; }
  li.me { border-color: #a3472f; background: #fbeee8; }
  li small { color: #7a6f63; }
</style>
<ol id="board"></ol>
<script>
  const results = [
    { name: 'Meera', marks: 30, seconds: 210 }, { name: 'Kabir', marks: 32, seconds: 305 }, { name: 'You', marks: 28.5, seconds: 260 },
    { name: 'Joy', marks: 30, seconds: 180 }, { name: 'Zoya', marks: 24, seconds: 200 },
  ];
  const clock = (s) => \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
  const sorted = [...results].sort((a, b) => b.marks - a.marks || a.seconds - b.seconds);
  board.innerHTML = sorted.map((r, i) => \`<li class="\${r.name === 'You' ? 'me' : ''}"><b>\${['🥇', '🥈', '🥉'][i] || i + 1}</b><span>\${r.name}</span><small>\${clock(r.seconds)}</small><b>\${r.marks}</b></li>\`).join('');
</script>` },
    { how: { en: `1. \`b.marks - a.marks || a.seconds - b.seconds\`: more marks first. When they are equal, the difference is 0, and \`||\` takes the second rule: less time first.
2. \`[...results]\` makes a copy, because \`sort\` changes the list itself.
3. The first three places get medals, all others their number.`, hi: `1. \`b.marks - a.marks || a.seconds - b.seconds\`: zyada marks pehle. Barabar ho to farak 0, aur \`||\` doosra niyam leta hai: kam samay pehle.
2. \`[...results]\` copy banata hai, kyunki \`sort\` list ko hi badal deta hai.
3. Pehle teen ko medal, baaki ko number.` } },
    { exercise: { task: { en: '`rank(results)` gives a new, sorted list: more `marks` first, with equal marks less `seconds` first. The old list stays.', hi: '`rank(results)` nayi sorted list de: zyada `marks` pehle, barabar ho to kam `seconds` pehle. Purani list waisi hi.' }, starter: `<p>Who leads?</p>
<script>
  function rank(results) {

  }
</script>`, test: `return ck([["js:(() => { const l = [{ n: 'a', marks: 5, seconds: 90 }, { n: 'b', marks: 9, seconds: 50 }, { n: 'c', marks: 5, seconds: 40 }]; return rank(l).map((x) => x.n).join('') === 'bca' && l.map((x) => x.n).join('') === 'abc'; })()","b first, then c (faster), then a. The old list must stay as it is.","Pehle b, phir c (tez), phir a. Purani list waisi hi rahe."]]);`, solution: `<p>Who leads?</p>
<script>
  function rank(results) {
    return [...results].sort((a, b) => b.marks - a.marks || a.seconds - b.seconds);
  }
</script>` } },
    { exercise: { task: { en: 'Only the first try counts: `first(list)` keeps for each `name` only the first entry.', hi: 'Sirf pehli koshish: `first(list)` har `name` ki sirf pehli entry rakhe.' }, starter: `<p>Fair play</p>
<script>
  function first(list) {

  }
</script>`, test: `return ck([["js:first([{ name: 'a', m: 1 }, { name: 'b', m: 2 }, { name: 'a', m: 9 }]).map((x) => x.name + x.m).join() === 'a1,b2'","Later tries of the same name are left out.","Usi naam ki baad ki koshish hatao."]]);`, solution: `<p>Fair play</p>
<script>
  function first(list) {
    const seen = new Set();
    return list.filter((x) => !seen.has(x.name) && seen.add(x.name));
  }
</script>` } },
    { exercise: { task: { en: 'Is the entry all right? `valid(x)`: `name` has 1 to 30 letters after trimming, `day` is a whole number from 1 to 200, `marks` a number from -50 to 100.', hi: 'Entry theek hai? `valid(x)`: `name` trim ke baad 1 se 30 akshar, `day` 1 se 200 ka poora number, `marks` -50 se 100 ka number.' }, starter: `<p>Trust nobody</p>
<script>
  function valid(x) {

  }
</script>`, test: `return ck([["js:valid({ name: 'Asha', day: 4, marks: 12.5 }) === true","A normal entry is valid.","Aam entry valid hai."],["js:valid({ name: '  ', day: 4, marks: 1 }) === false && valid({ name: 'A', day: 0, marks: 1 }) === false && valid({ name: 'A', day: 1.5, marks: 1 }) === false && valid({ name: 'A', day: 1, marks: 1000 }) === false && valid({ day: 1, marks: 1 }) === false","Empty names, wrong days and impossible marks are not valid.","Khaali naam, galat din aur namumkin marks valid nahi."]]);`, solution: `<p>Trust nobody</p>
<script>
  function valid(x) {
    const name = String(x.name ?? '').trim();
    return name.length >= 1 && name.length <= 30 && Number.isInteger(x.day) && x.day >= 1 && x.day <= 200 && typeof x.marks === 'number' && x.marks >= -50 && x.marks <= 100;
  }
</script>` } },
  ],
};
