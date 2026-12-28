export default {
  id: 'js-big-stats',
  title: { en: 'Who visits my website? (like Google Analytics)', hi: 'Meri website kaun dekhta hai? (Google Analytics jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`sessions\`. Clicks belong to one visit as long as less than 30 minutes lie between them. \`events\` = \`[{ who, minute }]\` (sorted by minute). How many visits per person?

- \`sessions([])\` → \`{}\``, hi: `Function \`sessions\` likho. Clicks ek visit hain jab tak beech mein 30 minute se kam. \`events\` = \`[{ who, minute }]\` (minute se sorted). Har insaan ki kitni visits?

- \`sessions([])\` → \`{}\`` }, starter: `function sessions(events) {
  
}`, solution: `function sessions(events) {
  const last = {};
  const n = {};
  for (const { who, minute } of events) {
    if (last[who] === undefined || minute - last[who] >= 30)
      n[who] = (n[who] ?? 0) + 1;
    last[who] = minute;
  }
  return n;
}`, test: `return jsx({"f":"sessions","args":["[{ who: 'a', minute: 0 }, { who: 'a', minute: 20 }, { who: 'b', minute: 25 }, { who: 'a', minute: 50 }, { who: 'a', minute: 79 }]","[]"]},["{ a: 2, b: 1 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`funnel\`. How many people make it through all steps **in this order**? \`visits\` = list of page lists, \`steps\` = pages. Give the number for each step.

- \`funnel([], ['a'])\` → \`[0]\``, hi: `Function \`funnel\` likho. Kitne log saare steps **isi order mein** karte hain? \`visits\` = page lists ki list, \`steps\` = pages. Har step ki ginti do.

- \`funnel([], ['a'])\` → \`[0]\`` }, starter: `function funnel(visits, steps) {
  
}`, solution: `function funnel(visits, steps) {
  return steps.map(
    (_, k) =>
      visits.filter((v) => {
        let i = 0;
        for (const p of v) if (p === steps[i] && i <= k) i++;
        return i > k;
      }).length,
  );
}`, test: `return jsx({"f":"funnel","args":["[['home', 'shop', 'cart', 'pay'], ['home', 'cart'], ['shop', 'home', 'shop'], ['home']], ['home', 'shop', 'cart']","[], ['a']"]},["[4, 2, 1]","[0]"]);` } },
    { exercise: { task: { en: `Write the function \`deviceOf\`. From the user agent: \`Android\`, \`iPhone\`, \`Windows\`, \`Mac\`, \`Linux\` or \`Other\` (careful: Android also contains the word Linux, iPhone also \`Mac OS X\`).

- \`deviceOf('Mozilla/5.0 (Linux; Android 14; Pixel 8)')\` → \`"Android"\`
- \`deviceOf('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)')\` → \`"iPhone"\``, hi: `Function \`deviceOf\` likho. User agent se: \`Android\`, \`iPhone\`, \`Windows\`, \`Mac\`, \`Linux\` ya \`Other\` (dhyaan: Android mein Linux bhi, iPhone mein \`Mac OS X\` bhi).

- \`deviceOf('Mozilla/5.0 (Linux; Android 14; Pixel 8)')\` → \`"Android"\`
- \`deviceOf('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)')\` → \`"iPhone"\`` }, starter: `function deviceOf(ua) {
  
}`, solution: `function deviceOf(ua) {
  return (
    ['Android', 'iPhone', 'Windows', 'Mac', 'Linux'].find((d) =>
      ua.includes(d),
    ) ?? 'Other'
  );
}`, test: `return jsx({"f":"deviceOf","args":["'Mozilla/5.0 (Linux; Android 14; Pixel 8)'","'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)'","'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'","'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)'","'bot'"]},["\\"Android\\"","\\"iPhone\\"","\\"Windows\\"","\\"Mac\\"","\\"Other\\""]);` } },
    { exercise: { task: { en: `Write the small script that such services give you: \`track(name, data = {})\` puts \`{ name, page: location.pathname, at: number of ms since the start (rounded), ...data }\` into \`queue\`. Each click on a \`button\` or \`a\` is tracked as \`click\` with \`{ id }\`. \`flush()\` sends all entries at once with \`navigator.sendBeacon('/api/echo', JSON.stringify(queue))\` and empties the queue; it runs when the page is hidden (\`visibilitychange\`), because this is the last safe moment.`, hi: `Wo chhoti script likho jo aisi services deti hain: \`track(name, data = {})\` \`{ name, page: location.pathname, at: shuru se ms (round), ...data }\` \`queue\` mein daale. \`button\` ya \`a\` par har click \`click\` \`{ id }\` ke saath track. \`flush()\` sab ek saath \`navigator.sendBeacon('/api/echo', JSON.stringify(queue))\` se bheje, queue khaali; page chhupte hi chale (\`visibilitychange\`), kyunki wahi aakhri pakka pal hai.` }, html: `<style data-cs>
@layer base {
  html { background: #f2f7f2; } body { padding: 18px; font-family: system-ui, sans-serif; color: #17301d; } button { padding: 12px 22px; border: 0; border-radius: 12px; background: #1f7a3d; color: white; font: inherit; } #deep { margin-top: 30px; padding: 24px; border-radius: 16px; background: white; }
}
</style>
<h2>My little shop</h2><button id="buy">Buy</button> <a href="#more" id="more">More</a><div id="deep">Far below</div>`, starter: '', solution: `let queue = [];
function track(name, data = {}) {
  queue.push({
    name,
    page: location.pathname,
    at: Math.round(performance.now()),
    ...data,
  });
}
document.addEventListener('click', (event) => {
  const e = event.target.closest('button, a');
  if (e) track('click', { id: e.id });
});
function flush() {
  if (!queue.length) return;
  navigator.sendBeacon('/api/echo', JSON.stringify(queue));
  queue = [];
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') flush();
});`, test: `return jsx({"do":[["click","#buy"],["x","(() => { document.querySelector('#deep').click(); track('scroll', { depth: 50 }); return queue.map(({ name, id, depth }) => [name, id ?? depth]); })()"],["x","(() => { const sent = []; Object.defineProperty(navigator, 'sendBeacon', { value: (u, d) => { sent.push([u, JSON.parse(d).length]); return true; }, configurable: true }); Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); document.dispatchEvent(new Event('visibilitychange')); return [sent, queue.length]; })()"]]},["[[\\"click\\", \\"buy\\"], [\\"scroll\\", 50]]","[[[\\"/api/echo\\", 2]], 0]"]);` } },
    { title: { en: 'The numbers of the day with SQL', hi: 'Din ke numbers SQL se' }, code: `CREATE TABLE views (who TEXT, page TEXT, day TEXT);
INSERT INTO views VALUES ('a', '/', '1 Mar'), ('a', '/shop', '1 Mar'), ('b', '/', '1 Mar'), ('a', '/', '2 Mar'), ('c', '/shop', '2 Mar'), ('c', '/shop', '2 Mar');

SELECT day, COUNT(*) AS views, COUNT(DISTINCT who) AS people, ROUND(1.0 * COUNT(*) / COUNT(DISTINCT who), 1) AS pages_each
FROM views GROUP BY day ORDER BY day;`, lang: 'sql' },
    { how: { en: '*Views* count each opening, *people* each person only once. Always say which of them you mean.', hi: '*Views* har baar ginta hai, *people* har insaan ek baar. Hamesha batao kaunsa matlab hai.' } },
    { warn: { en: 'Ask before you track people, collect as little as possible and never names. In many countries the law demands it (in Europe the GDPR, in India the DPDP Act).', hi: 'Track karne se pehle poochho, kam se kam data lo, naam kabhi nahi. Kai deshon mein kanoon hai (Europe mein GDPR, India mein DPDP Act).' } },
  ],
};
