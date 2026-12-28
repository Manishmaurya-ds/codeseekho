export default {
  id: 'js-big-own',
  title: { en: 'Your own big website: the plan', hi: 'Apni badi website: plan' },
  blocks: [
    { en: `You have now built more than forty websites from the inside. For your own idea take this order; it is the one that companies use.

1. **One sentence**: "People can … so that …". If you cannot say it, do not code yet.
2. **The smallest version** (*MVP*): only the one thing without which the idea makes no sense. Online after two weeks.
3. **Data first**: draw the tables. Which thing has how many of which other thing?
4. **Rules as functions** with tests, without any page.
5. **Page** for the phone first, then bigger.
6. **Server**: Node + Express (or a ready service), database PostgreSQL. All rights are checked there.
7. **Login**: use a tried library or service; passwords are only stored hashed.
8. **Online**: a static page on GitHub Pages, Netlify, Cloudflare Pages; a server on Render, Railway, Fly.io or a small own one. A domain costs little.
9. **Watch**: errors (a log), speed, what people really click.
10. **Improve one thing per week.** Not all at once.

| What you want | You learned it in |
|---|---|
| Search and filter | marketplace, mail, search engine |
| Live updates | chat, live sport, prices |
| Uploads | photo studio, cloud files |
| Reservations without double booking | tickets, rides, homes |
| Recommendations | video, music, marketplace |
| Rights ("who may see what?") | social network, cloud files |`, hi: `Ab tum chaalis se zyada websites andar se bana chuke ho. Apne idea ke liye ye order lo; companies bhi yahi karti hain.

1. **Ek vaakya**: "Log … kar sakte hain taaki …". Bol na sako toh abhi code mat karo.
2. **Sabse chhota version** (*MVP*): sirf wo ek cheez jiske bina idea bekaar. Do hafte mein online.
3. **Pehle data**: tables banao. Kis cheez ke paas kitni doosri cheezein?
4. **Rules functions mein** tests ke saath, bina page.
5. **Page** pehle phone ke liye, phir bada.
6. **Server**: Node + Express (ya ready service), database PostgreSQL. Saare rights wahan check.
7. **Login**: aazmayi library ya service; passwords sirf hashed store.
8. **Online**: static page GitHub Pages, Netlify, Cloudflare Pages par; server Render, Railway, Fly.io ya chhote apne par. Domain sasta hai.
9. **Dekho**: errors (log), speed, log asal mein kya click karte hain.
10. **Har hafte ek cheez sudhaaro.** Sab ek saath nahi.

| Kya chahiye | Kahan seekha |
|---|---|
| Search aur filter | marketplace, mail, search engine |
| Live updates | chat, live sport, prices |
| Uploads | photo studio, cloud files |
| Bina double booking reservation | tickets, rides, homes |
| Recommendations | video, music, marketplace |
| Rights ("kaun kya dekhe?") | social network, cloud files |` },
    { exercise: { task: { en: `Write the function \`tablesFor\`. From sentences to tables: \`facts\` = \`['user has many posts', 'post has one title', 'user has one name', 'post has many likes']\` → \`{ user: ['name'], post: ['title', 'user_id'], like: ['post_id'] }\`: "has one x" is a column; "has many xs" makes the table \`x\` (without the \`s\` at the end) with a column \`y_id\`. Order as in the facts.

- \`tablesFor(['user has one name', 'user has many posts', 'post has one title', 'post has many likes'])\` → \`{ user: ["name"], post: ["user_id", "title"], like: ["post_id"] }\`
- \`tablesFor(['shop has many orders'])\` → \`{ shop: [], order: ["shop_id"] }\``, hi: `Function \`tablesFor\` likho. Vaakyon se tables: \`facts\` = \`['user has many posts', 'post has one title', 'user has one name', 'post has many likes']\` → \`{ user: ['name'], post: ['title', 'user_id'], like: ['post_id'] }\`: "has one x" column; "has many xs" table \`x\` (aakhri \`s\` bina) banaye column \`y_id\` ke saath. Order facts jaisa.

- \`tablesFor(['user has one name', 'user has many posts', 'post has one title', 'post has many likes'])\` → \`{ user: ["name"], post: ["user_id", "title"], like: ["post_id"] }\`
- \`tablesFor(['shop has many orders'])\` → \`{ shop: [], order: ["shop_id"] }\`` }, starter: `function tablesFor(facts) {
  
}`, solution: `function tablesFor(facts) {
  const out = {};
  for (const f of facts) {
    const [who, , n, what] = f.split(' ');
    out[who] ??= [];
    if (n === 'one') out[who].push(what);
    else (out[what.replace(/s$/, '')] ??= []).push(\`\${who}_id\`);
  }
  return out;
}`, test: `return jsx({"f":"tablesFor","args":["['user has one name', 'user has many posts', 'post has one title', 'post has many likes']","['shop has many orders']"]},[["{ user: [\\"name\\"], post: [\\"user_id\\", \\"title\\"], like: [\\"post_id\\"] }","{ like: [\\"post_id\\"], post: [\\"user_id\\", \\"title\\"], user: [\\"name\\"] }"],["{ shop: [], order: [\\"shop_id\\"] }","{ order: [\\"shop_id\\"], shop: [] }"]]);` } },
    { exercise: { task: { en: `Write the function \`firstVersion\`. What belongs into the first version? \`ideas\` = \`[{ name, value, days }]\`, \`days\` you have. Take the ideas by \`value / days\`, best first (equal: as given), as long as they fit into the remaining days; an idea that does not fit is skipped. Give the names.

- \`firstVersion([], 5)\` → \`[]\``, hi: `Function \`firstVersion\` likho. Pehle version mein kya? \`ideas\` = \`[{ name, value, days }]\`, tumhare paas \`days\`. Ideas \`value / days\` se, best pehle (barabar: diye order mein), jab tak bache dino mein aayein; na aaye toh chhodo. Naam do.

- \`firstVersion([], 5)\` → \`[]\`` }, starter: `function firstVersion(ideas, days) {
  
}`, solution: `function firstVersion(ideas, days) {
  let left = days;
  return ideas
    .toSorted((a, b) => b.value / b.days - a.value / a.days)
    .filter((i) => {
      if (i.days > left) return false;
      left -= i.days;
      return true;
    })
    .map((i) => i.name);
}`, test: `return jsx({"f":"firstVersion","args":["[{ name: 'chat', value: 8, days: 10 }, { name: 'search', value: 9, days: 3 }, { name: 'dark mode', value: 2, days: 1 }, { name: 'photos', value: 6, days: 4 }], 9","[], 5"]},["[\\"search\\", \\"dark mode\\", \\"photos\\"]","[]"]);` } },
    { quiz: [{ q: { en: 'Two weeks, one idea, no money. What do you do first?', hi: 'Do hafte, ek idea, paisa nahi. Pehle kya?' }, options: [{ en: 'Build login, settings and dark mode', hi: 'Login, settings aur dark mode banao' }, { en: 'Build the one thing without which the idea makes no sense, and show it to five people', hi: 'Wo ek cheez banao jiske bina idea bekaar, aur paanch logon ko dikhao' }, { en: 'Rent ten servers for the case of success', hi: 'Success ke liye das servers kiraye par lo' }], answer: 1, why: { en: 'Most big websites began with a page that could do exactly one thing.', hi: 'Zyadatar badi websites ek aise page se shuru hui jo bas ek kaam karta tha.' } }] },
  ],
};
