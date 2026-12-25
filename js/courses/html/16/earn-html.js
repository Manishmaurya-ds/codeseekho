export default {
  id: 'earn-html',
  title: { en: 'Work with it: what people pay for', hi: 'Isse kaam: log kis cheez ke paise dete hain' },
  blocks: [
    { en: `With what you know now you can do real work. An honest look:

| Work | What the customer gets | What you need |
|---|---|---|
| Page for a local shop | one page, photos, map, call button | sections 6, 9 to 12 |
| Certificates, letters, reports | PDFs from a list | PDF chapters, mail merge |
| Printable planners | PDFs to sell | printables, good design |
| E-mail newsletters | one HTML mail that works everywhere | tables, inline styles |
| Repairing old sites | faster, readable on phones | responsive pages, developer tools |
| Landing page for an event | one page for one goal | hero, form, countdown |
| Small tools for offices | calculator, form, label printer | JavaScript chapters |

**How to start, step by step**

1. Build three pages for invented shops. Put them online. That is your portfolio.
2. Ask a shop you know. Show it a finished first draft, not an idea.
3. Write down before you start: what is included, how many changes, the price, the date, who pays for domain and photos.
4. Take a part before the work starts.
5. Hand over the files and a page of instructions. Ask for a true review.

Prices are very different from city to city and from customer to customer. Look at what others near you ask, and count your hours. Nobody can promise you an income; good, finished work is what brings the next customer.`, hi: `Jitna ab jaante ho, usse asli kaam ho sakta hai. Imaandaar nazar:

| Kaam | Customer ko kya milta hai | Kya chahiye |
|---|---|---|
| Local dukaan ka page | ek page, photos, map, call button | section 6, 9 se 12 |
| Certificate, letters, reports | list se PDF | PDF chapters, mail merge |
| Print wale planner | bechne ke PDF | printables, achha design |
| Email newsletter | ek HTML mail jo har jagah chale | tables, inline styles |
| Purani site theek karna | tez, phone par padhne layak | responsive pages, developer tools |
| Event ka landing page | ek lakshya, ek page | hero, form, countdown |
| Office ke chhote tools | calculator, form, label printer | JavaScript chapters |

**Kaise shuru karein, step by step**

1. Banayi hui dukaanon ke teen page banao. Online daalo. Yahi portfolio hai.
2. Jaan-pehchaan ki dukaan se poochho. Idea nahi, taiyaar pehla draft dikhao.
3. Shuru se pehle likho: kya shaamil, kitne badlaav, daam, tareekh, domain aur photos ka kharcha kaun dega.
4. Kaam se pehle ek hissa lo.
5. Files aur ek page ke nirdesh do. Sachcha review maango.

Daam sheher aur customer ke hisaab se bahut alag hote hain. Dekho aas-paas ke log kya lete hain, aur apne ghante gino. Income ka vaada koi nahi kar sakta; achha, poora kaam hi agla customer laata hai.` },
    { exercise: { task: { en: 'A small offer page: `section` with the `h2` `One page, one week`, a `ul` with `Text and photos by you`, `Two rounds of changes`, `Online on your address`, and a link `Ask for a date` to `mailto:hello@example.com`.', hi: 'Chhota offer page: `section` mein `h2` `One page, one week`, `ul` mein `Text and photos by you`, `Two rounds of changes`, `Online on your address`, aur `mailto:hello@example.com` ka link `Ask for a date`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csection>\\n  \\u003ch2>One page, one week\\u003c/h2>\\n  \\u003cul>\\n    \\u003cli>Text and photos by you\\u003c/li>\\n    \\u003cli>Two rounds of changes\\u003c/li>\\n    \\u003cli>Online on your address\\u003c/li>\\n  \\u003c/ul>\\n  \\u003ca href=\\"mailto:hello@example.com\\">Ask for a date\\u003c/a>\\n\\u003c/section>");', solution: `<section>
  <h2>One page, one week</h2>
  <ul>
    <li>Text and photos by you</li>
    <li>Two rounds of changes</li>
    <li>Online on your address</li>
  </ul>
  <a href="mailto:hello@example.com">Ask for a date</a>
</section>` } },
    { exercise: { task: { en: '`offer(hours, rate, extras)` gives the price: hours × rate plus the sum of the list `extras`, rounded up to full 100 rupees.', hi: '`offer(hours, rate, extras)` daam de: ghante × rate + `extras` list ka jod, upar ke poore 100 rupaye tak round.' }, starter: `<p>My price</p>
<script>
  function offer(hours, rate, extras) {

  }
</script>`, test: 'return ck([["js:offer(10, 333, [500, 250]) === 4100 && offer(2, 100, []) === 200","10 hours at 333 with 500 and 250 extra give 4100.","10 ghante, 333 rate, extra 500 aur 250 se 4100."]]);', solution: `<p>My price</p>
<script>
  function offer(hours, rate, extras) {
    const sum = hours * rate + extras.reduce((a, b) => a + b, 0);
    return Math.ceil(sum / 100) * 100;
  }
</script>` } },
  ],
};
