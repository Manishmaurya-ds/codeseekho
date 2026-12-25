export default {
  id: 'fetch-data',
  title: { en: 'Data from the internet: fetch and JSON', hi: 'Internet se data: fetch aur JSON' },
  blocks: [
    { en: `Weather, cricket scores, prices: most pages show data that comes from somewhere else. \`fetch\` gets it, nearly always as **JSON**.

\`const answer = await fetch(address);\`
\`const data = await answer.json();\`

A good page has four faces, not one:

1. **Loading**: something shows that it works.
2. **Finished**: the data.
3. **Empty**: nothing was found, said kindly.
4. **Mistake**: no internet, wrong address, with a button to try again.

Remember: \`fetch\` does not fail for 404. You must look at \`answer.ok\` yourself.`, hi: `Mausam, cricket score, daam: zyadatar pages kahin aur se aaya data dikhate hain. \`fetch\` use laata hai, lagbhag hamesha **JSON** mein.

\`const answer = await fetch(address);\`
\`const data = await answer.json();\`

Achhe page ke chaar chehre hote hain, ek nahi:

1. **Loading**: kuch dikhe ki kaam ho raha hai.
2. **Taiyaar**: data.
3. **Khaali**: kuch nahi mila, pyaar se bola.
4. **Galti**: internet nahi, galat address, dobara try ka button.

Yaad rakho: 404 par \`fetch\` fail nahi hota. \`answer.ok\` khud dekhna padta hai.` },
    { title: { en: 'Four faces of a list', hi: 'List ke chaar chehre' }, code: `<style>
  body { font-family: system-ui, sans-serif; padding: 16px; }
  #box { min-height: 120px; padding: 16px; border-radius: 14px; background: #f2f5fa; }
  .wait { height: 18px; margin: 10px 0; border-radius: 9px; background: linear-gradient(90deg, #dfe5ee 25%, #f4f7fb 50%, #dfe5ee 75%) 0 0 / 300% 100%; animation: shine 1.2s infinite linear; }
  @keyframes shine { to { background-position: -150% 0; } }
</style>
<button onclick="load(good)">Data</button> <button onclick="load(empty)">Nothing found</button> <button onclick="load('https://wrong.invalid/')">No internet</button>
<div id="box"></div>
<script>
  const good = 'data:application/json,' + encodeURIComponent(JSON.stringify([{ name: 'Mango', price: 90 }, { name: 'Litchi', price: 160 }]));
  const empty = 'data:application/json,[]';
  async function load(address) {
    box.innerHTML = '<div class="wait"></div><div class="wait"></div>';
    await new Promise((r) => setTimeout(r, 700)); // only here, so that you can see the waiting face
    try {
      const answer = await fetch(address);
      if (!answer.ok) throw new Error(answer.status);
      const list = await answer.json();
      box.innerHTML = list.length ? list.map((x) => \`<p>\${x.name}: <b>₹\${x.price}</b></p>\`).join('') : '<p>No fruit today. Look again tomorrow.</p>';
    } catch (e) {
      box.innerHTML = '<p>That did not work. Are you online?</p>';
      const again = document.createElement('button');
      again.textContent = 'Try again';
      again.onclick = () => load(address);
      box.append(again);
    }
  }
  load(good);
</script>` },
    { how: { en: `1. The \`data:\` address stands here for a server, so the example works everywhere.
2. \`answer.ok\` is false for 404 and 500. \`throw\` jumps into \`catch\`, so both kinds of mistakes end in one place.
3. The grey moving lines are called a skeleton. They feel faster than a turning circle.
4. The button calls the same function with the same address.`, hi: `1. Yahan \`data:\` address server ki jagah hai, taaki example har jagah chale.
2. 404 aur 500 par \`answer.ok\` false hota hai. \`throw\` seedha \`catch\` mein jaata hai, dono tarah ki galti ek jagah.
3. Chalti grey lines skeleton kehlaati hain. Ghoomte gole se tez lagti hain.
4. Button wahi function wahi address ke saath chalata hai.` } },
    { title: { en: 'A real weather page without a key', hi: 'Asli mausam page, bina key' }, code: `<h1 id="city">Kolkata</h1>
<p id="now">…</p>
<script>
  async function weather(lat, lon) {
    const address = \`https://api.open-meteo.com/v1/forecast?latitude=\${lat}&longitude=\${lon}&current=temperature_2m,wind_speed_10m\`;
    const answer = await fetch(address);
    if (!answer.ok) throw new Error('Weather server: ' + answer.status);
    const { current } = await answer.json();
    now.textContent = \`\${current.temperature_2m} °C, wind \${current.wind_speed_10m} km/h\`;
  }
  weather(22.57, 88.36).catch((e) => { now.textContent = e.message; });
</script>`, run: false },
    { warn: { en: 'A secret key in the JavaScript of a page is not secret: everybody can read it. Keys belong on a server.', hi: 'Page ki JavaScript mein secret key secret nahi: koi bhi padh sakta hai. Keys server par rehti hain.' } },
    { exercise: { task: { en: '`getJson(address)` fetches the address, throws an `Error` when `ok` is false, and gives the data.', hi: '`getJson(address)` address fetch kare, `ok` false ho to `Error` throw kare, warna data de.' }, starter: `<p>Data</p>
<script>
  async function getJson(address) {

  }
</script>`, test: 'return ck([["src:/fetch\\\\(\\\\s*address\\\\s*\\\\)/","Fetch the address.","Address fetch karo."],["src:/\\\\.ok\\\\b/","Look at ok.","ok dekho."],["src:/throw\\\\s+(new\\\\s+)?\\\\w*Error/","Throw an Error when ok is false.","ok false ho to Error throw karo."],["src:/return[^;]*\\\\.json\\\\(\\\\)|\\\\.json\\\\(\\\\)[\\\\s\\\\S]*return/","Give back the data from json().","json() se data wapas do."]]);', solution: `<p>Data</p>
<script>
  async function getJson(address) {
    const answer = await fetch(address);
    if (!answer.ok) throw new Error('Status ' + answer.status);
    return answer.json();
  }
</script>` } },
    { exercise: { task: { en: '`view(list)` gives the HTML for the three quiet faces: `null` gives `<p>Loading</p>`, an empty list `<p>Nothing found</p>`, otherwise a `ul` with one `li` per text.', hi: '`view(list)` teen haalat ka HTML de: `null` par `<p>Loading</p>`, khaali list par `<p>Nothing found</p>`, warna `ul`, har text ka ek `li`.' }, starter: `<p>Faces</p>
<script>
  function view(list) {

  }
</script>`, test: `return ck([["js:view(null) === '\\u003cp>Loading\\u003c/p>' && view([]) === '\\u003cp>Nothing found\\u003c/p>'","null is loading, [] is nothing found.","null matlab loading, [] matlab nothing found."],["js:view(['a', 'b']) === '\\u003cul>\\u003cli>a\\u003c/li>\\u003cli>b\\u003c/li>\\u003c/ul>'","Two texts give \\u003cul>\\u003cli>a\\u003c/li>\\u003cli>b\\u003c/li>\\u003c/ul>.","Do text se \\u003cul>\\u003cli>a\\u003c/li>\\u003cli>b\\u003c/li>\\u003c/ul>."]]);`, solution: `<p>Faces</p>
<script>
  function view(list) {
    if (list === null) return '<p>Loading</p>';
    if (list.length === 0) return '<p>Nothing found</p>';
    return \`<ul>\${list.map((x) => \`<li>\${x}</li>\`).join('')}</ul>\`;
  }
</script>` } },
    { exercise: { task: { en: 'Two requests at once are faster than one after the other: `both(a, b)` waits for two promises together and gives their results as a list.', hi: 'Do request ek saath, ek ke baad ek se tez: `both(a, b)` dono promises ka saath intezaar kare aur nateeje list mein de.' }, starter: `<p>Together</p>
<script>
  function both(a, b) {

  }
</script>`, test: 'return ck([["src:/Promise\\\\.all\\\\(\\\\s*\\\\[\\\\s*a\\\\s*,\\\\s*b\\\\s*\\\\]\\\\s*\\\\)/","Use Promise.all([a, b]).","Promise.all([a, b]) lagao."],["src:/return|=>/","Give the promise back.","Promise wapas do."]]);', solution: `<p>Together</p>
<script>
  function both(a, b) {
    return Promise.all([a, b]);
  }
</script>` } },
  ],
};
