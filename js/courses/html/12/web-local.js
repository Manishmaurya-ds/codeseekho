export default {
  id: 'web-local',
  title: { en: 'Websites for shops around you: gym, clinic, coaching, salon', hi: 'Aas-paas ki dukaanon ki website: gym, clinic, coaching, salon' },
  blocks: [
    { en: `Most people who pay for a website are not big companies. They are the gym, the dentist, the coaching centre, the salon, the bakery and the pet clinic in your street. They all need the same few things, and you can build every one of them:

| The visitor asks | The page answers with |
|---|---|
| Are you open now? | a line that is calculated from the clock |
| How do I get there? | address, map link, landmark, parking |
| What does it cost? | an honest price table |
| Can I trust you? | real photos, names, years, permits |
| How do I book? | a big button for phone and WhatsApp |

Put the answer to "open now?" and the call button on the first screen. On a phone these two are more important than any effect.`, hi: `Website ke paise dene wale zyadatar log badi companies nahi hote. Woh hain tumhari gali ka gym, dentist, coaching centre, salon, bakery aur pet clinic. Sabko wahi thodi si cheezein chahiye, aur tum har ek bana sakte ho:

| Visitor poochhta hai | Page ka jawab |
|---|---|
| Abhi khula hai? | ghadi se nikli hui line |
| Kaise pahunchein? | address, map link, landmark, parking |
| Kitna lagega? | imaandaar price table |
| Bharosa kaise karein? | asli photos, naam, saal, permit |
| Booking kaise? | phone aur WhatsApp ka bada button |

"Abhi khula hai?" ka jawab aur call button pehli screen par rakho. Phone par ye do kisi bhi effect se zyada zaroori hain.` },
    { title: { en: 'A pet clinic on one screen', hi: 'Ek screen par pet clinic' }, code: `<style>
  body { margin: 0; font: 17px/1.5 system-ui, sans-serif; color: #17302b; }
  .top { padding: 40px 24px; color: white; background: linear-gradient(90deg, rgb(10 50 44 / 90%), rgb(10 50 44 / 20%)), url(photos/cat.jpg) center / cover; }
  h1 { font-size: clamp(34px, 8vw, 60px); line-height: 1.05; margin: 12px 0; max-width: 10em; }
  #state { display: inline-block; padding: 6px 14px; border-radius: 99px; background: white; color: #17302b; font-weight: 600; }
  .do { display: flex; flex-wrap: wrap; gap: 10px; }
  .do a { padding: 14px 22px; border-radius: 12px; background: #ffcf5c; color: #17302b; text-decoration: none; font-weight: 700; }
  table { width: 100%; border-collapse: collapse; }
  td { padding: 14px 24px; border-bottom: 1px solid #dfe7e4; }
  td:last-child { text-align: right; }
</style>
<header class="top">
  <span id="state"></span>
  <h1>Small paws, careful hands</h1>
  <p class="do"><a href="tel:+919830000000">Call</a> <a href="https://wa.me/919830000000?text=Hello%2C%20my%20pet%20needs%20help">WhatsApp</a> <a href="https://www.google.com/maps/search/?api=1&amp;query=Paws%20Clinic%20Kolkata">Way</a></p>
</header>
<table>
  <tr><td>First visit</td><td>₹400</td></tr>
  <tr><td>Vaccination</td><td>from ₹650</td></tr>
  <tr><td>Claws and ears</td><td>₹250</td></tr>
</table>
<script>
  // 0 is Sunday. Each day: [opens, closes], or null when closed
  const hours = [null, [9, 19], [9, 19], [9, 19], [9, 19], [9, 19], [10, 14]];
  const now = new Date(), today = hours[now.getDay()], h = now.getHours() + now.getMinutes() / 60;
  state.textContent = today && h >= today[0] && h < today[1] ? \`Open now, until \${today[1]}:00\` : 'Closed now';
</script>` },
    { how: { en: `1. \`tel:\` opens the phone, \`wa.me\` opens WhatsApp with a finished text, the Google Maps address opens the way. No app, no fee.
2. \`hours\` is a list with seven places, one per day, because \`getDay()\` counts from Sunday 0 to Saturday 6.
3. \`getHours() + getMinutes() / 60\` turns half past nine into 9.5, so it can be compared.
4. The price table is small, but it answers the question that is asked most.`, hi: `1. \`tel:\` phone kholta hai, \`wa.me\` taiyaar text ke saath WhatsApp, Google Maps ka address raasta. Na app, na fees.
2. \`hours\` saat jagah ki list hai, har din ke liye ek, kyunki \`getDay()\` Sunday 0 se Saturday 6 tak ginta hai.
3. \`getHours() + getMinutes() / 60\` saadhe nau ko 9.5 bana deta hai, taaki tulna ho sake.
4. Price table chhoti hai, par sabse zyada poochhe gaye sawaal ka jawab deti hai.` } },
    { warn: { en: 'Never invent reviews or stars. Ask the shop for real ones and for the permission to show them.', hi: 'Reviews ya stars kabhi khud mat banao. Dukaan se asli maango aur dikhane ki ijaazat lo.' } },
    { exercise: { task: { en: 'The gym: a timetable. `table` with the caption `Classes`, a head row `Time`, `Monday`, `Tuesday` (`scope="col"`), and two rows with `th` (`scope="row"`): `06:30` with `Yoga`, `Strength`, and `18:00` with `Boxing`, `Zumba`. Use `thead` and `tbody`.', hi: 'Gym: timetable. Caption `Classes` wali `table`, head row `Time`, `Monday`, `Tuesday` (`scope="col"`), do rows `th` (`scope="row"`) ke saath: `06:30` mein `Yoga`, `Strength`; `18:00` mein `Boxing`, `Zumba`. `thead` aur `tbody` lagao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ccaption>Classes\\u003c/caption>\\n  \\u003cthead>\\n    \\u003ctr>\\u003cth scope=\\"col\\">Time\\u003c/th>\\u003cth scope=\\"col\\">Monday\\u003c/th>\\u003cth scope=\\"col\\">Tuesday\\u003c/th>\\u003c/tr>\\n  \\u003c/thead>\\n  \\u003ctbody>\\n    \\u003ctr>\\u003cth scope=\\"row\\">06:30\\u003c/th>\\u003ctd>Yoga\\u003c/td>\\u003ctd>Strength\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003cth scope=\\"row\\">18:00\\u003c/th>\\u003ctd>Boxing\\u003c/td>\\u003ctd>Zumba\\u003c/td>\\u003c/tr>\\n  \\u003c/tbody>\\n\\u003c/table>");', solution: `<table>
  <caption>Classes</caption>
  <thead>
    <tr><th scope="col">Time</th><th scope="col">Monday</th><th scope="col">Tuesday</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">06:30</th><td>Yoga</td><td>Strength</td></tr>
    <tr><th scope="row">18:00</th><td>Boxing</td><td>Zumba</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: 'The salon: a price list with dots. `dl` with three `div` (`Haircut` `₹300`, `Colour` `₹1,200`, `Beard` `₹150`). Each `div` is a flex box with a gap of 8 pixels. Between name and price runs a dotted line: an empty `i` between `dt` and `dd` with `flex: 1` and `border-bottom: 2px dotted #bbb`.', hi: 'Salon: dots wali price list. `dl` mein teen `div` (`Haircut` `₹300`, `Colour` `₹1,200`, `Beard` `₹150`). Har `div` flex box, gap 8 pixel. Naam aur daam ke beech dotted line: `dt` aur `dd` ke beech khaali `i` par `flex: 1` aur `border-bottom: 2px dotted #bbb`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  div { display: flex; gap: 8px; }\\n  i { flex: 1; border-bottom: 2px dotted #bbb; }\\n\\u003c/style>\\n\\u003cdl>\\n  \\u003cdiv>\\u003cdt>Haircut\\u003c/dt>\\u003ci>\\u003c/i>\\u003cdd>₹300\\u003c/dd>\\u003c/div>\\n  \\u003cdiv>\\u003cdt>Colour\\u003c/dt>\\u003ci>\\u003c/i>\\u003cdd>₹1,200\\u003c/dd>\\u003c/div>\\n  \\u003cdiv>\\u003cdt>Beard\\u003c/dt>\\u003ci>\\u003c/i>\\u003cdd>₹150\\u003c/dd>\\u003c/div>\\n\\u003c/dl>");', solution: `<style>
  div { display: flex; gap: 8px; }
  i { flex: 1; border-bottom: 2px dotted #bbb; }
</style>
<dl>
  <div><dt>Haircut</dt><i></i><dd>₹300</dd></div>
  <div><dt>Colour</dt><i></i><dd>₹1,200</dd></div>
  <div><dt>Beard</dt><i></i><dd>₹150</dd></div>
</dl>` } },
    { exercise: { task: { en: 'The clinic: write `isOpen(day, hour)`. Monday to Friday (1 to 5) from 9 to 19, Saturday (6) from 10 to 14, Sunday closed. It gives `true` or `false`.', hi: 'Clinic: `isOpen(day, hour)` likho. Monday se Friday (1 se 5) 9 se 19, Saturday (6) 10 se 14, Sunday band. `true` ya `false` de.' }, starter: `<p>The door knows the time.</p>
<script>
  function isOpen(day, hour) {

  }
</script>`, test: 'return ck([["js:isOpen(1, 9) === true && isOpen(5, 18.9) === true","Open on Monday at 9 and on Friday shortly before 19.","Monday 9 baje aur Friday 19 se thoda pehle khula."],["js:isOpen(1, 8.9) === false && isOpen(5, 19) === false","Closed before 9 and from 19 on.","9 se pehle aur 19 se band."],["js:isOpen(6, 12) === true && isOpen(6, 15) === false","Saturday only from 10 to 14.","Saturday sirf 10 se 14."],["js:isOpen(0, 12) === false","Sunday is closed.","Sunday band."]]);', solution: `<p>The door knows the time.</p>
<script>
  function isOpen(day, hour) {
    if (day === 0) return false;
    if (day === 6) return hour >= 10 && hour < 14;
    return hour >= 9 && hour < 19;
  }
</script>` } },
    { exercise: { task: { en: 'The coaching centre: a WhatsApp button that already contains the class. Every `button` in `#classes` has a `data-class`. Its click sets the `href` of `#ask` to `https://wa.me/919830000000?text=` plus the encoded text `I want to join: ` and the class.', hi: 'Coaching: WhatsApp button jisme class pehle se ho. `#classes` ke har `button` mein `data-class` hai. Click par `#ask` ka `href` ho: `https://wa.me/919830000000?text=` aur encoded text `I want to join: ` aur class.' }, starter: `<div id="classes">
  <button data-class="Maths 10">Maths 10</button>
  <button data-class="Physics & Lab">Physics &amp; Lab</button>
</div>
<a id="ask" href="https://wa.me/919830000000">Ask on WhatsApp</a>
<script>

</script>`, test: `return ck([["js:($$('#classes button')[0].click(), new URL($('#ask').href).searchParams.get('text') === 'I want to join: Maths 10')","After the first button the text should be: I want to join: Maths 10","Pehle button ke baad text: I want to join: Maths 10"],["js:($$('#classes button')[1].click(), new URL($('#ask').href).searchParams.get('text') === 'I want to join: Physics & Lab')","The & must be encoded, otherwise the text ends there.","& encode hona chahiye, warna text wahin khatam."]]);`, solution: `<div id="classes">
  <button data-class="Maths 10">Maths 10</button>
  <button data-class="Physics & Lab">Physics &amp; Lab</button>
</div>
<a id="ask" href="https://wa.me/919830000000">Ask on WhatsApp</a>
<script>
  classes.onclick = (e) => {
    if (!e.target.dataset.class) return;
    ask.href = 'https://wa.me/919830000000?text=' + encodeURIComponent('I want to join: ' + e.target.dataset.class);
  };
</script>` } },
    { exercise: { task: { en: 'The bakery: a bar that always stays at the bottom of the phone. A `nav` with the links `Call` (`tel:+919830000000`) and `Way` (`https://maps.app.goo.gl/example`). `nav` is `fixed` with `inset: auto 0 0 0`, a flex box. The links have `flex: 1`, 18 pixels of padding, centred text, the background `#7a3e12` and the text `white`.', hi: 'Bakery: phone ke neeche hamesha rehne wali patti. `nav` mein links `Call` (`tel:+919830000000`) aur `Way` (`https://maps.app.goo.gl/example`). `nav` `fixed`, `inset: auto 0 0 0`, flex box. Links `flex: 1`, padding 18, text beech, background `#7a3e12`, text `white`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  nav { position: fixed; inset: auto 0 0 0; display: flex; }\\n  nav a { flex: 1; padding: 18px; text-align: center; background: #7a3e12; color: white; }\\n\\u003c/style>\\n\\u003cnav>\\n  \\u003ca href=\\"tel:+919830000000\\">Call\\u003c/a>\\n  \\u003ca href=\\"https://maps.app.goo.gl/example\\">Way\\u003c/a>\\n\\u003c/nav>");', solution: `<style>
  nav { position: fixed; inset: auto 0 0 0; display: flex; }
  nav a { flex: 1; padding: 18px; text-align: center; background: #7a3e12; color: white; }
</style>
<nav>
  <a href="tel:+919830000000">Call</a>
  <a href="https://maps.app.goo.gl/example">Way</a>
</nav>` } },
    { exercise: { task: { en: 'Tell Google the hours: a `script` of the type `application/ld+json` with `@context` `https://schema.org`, `@type` `ExerciseGym`, `name` `Iron Lane`, `telephone` `+919830000000` and `openingHours` `Mo-Sa 06:00-22:00`.', hi: 'Google ko samay batao: `application/ld+json` type ka `script`, `@context` `https://schema.org`, `@type` `ExerciseGym`, `name` `Iron Lane`, `telephone` `+919830000000`, `openingHours` `Mo-Sa 06:00-22:00`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["js:(() => { try { const x = JSON.parse(doc.querySelector('script[type=\\"application/ld+json\\"]').textContent); return x['@context'] === 'https://schema.org' && x['@type'] === 'ExerciseGym' && x.name === 'Iron Lane' && x.telephone === '+919830000000' && x.openingHours === 'Mo-Sa 06:00-22:00'; } catch (e) { return false; } })()","Check the five entries, the quotes and the commas.","Paanch entries, quotes aur comma dekho."]]);`, solution: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  "name": "Iron Lane",
  "telephone": "+919830000000",
  "openingHours": "Mo-Sa 06:00-22:00"
}
</script>` } },
    { exercise: { task: { en: 'A review with the permission of the customer: a `figure` with a `blockquote` (paragraph `My back stopped hurting after six weeks.`) and a `figcaption` `Farhan, member since 2023`.', hi: 'Customer ki ijaazat wala review: `figure` mein `blockquote` (paragraph `My back stopped hurting after six weeks.`) aur `figcaption` `Farhan, member since 2023`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfigure>\\n  \\u003cblockquote>\\n    \\u003cp>My back stopped hurting after six weeks.\\u003c/p>\\n  \\u003c/blockquote>\\n  \\u003cfigcaption>Farhan, member since 2023\\u003c/figcaption>\\n\\u003c/figure>");', solution: `<figure>
  <blockquote>
    <p>My back stopped hurting after six weeks.</p>
  </blockquote>
  <figcaption>Farhan, member since 2023</figcaption>
</figure>` } },
  ],
};
