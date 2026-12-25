export default {
  id: 'intl',
  title: { en: 'Numbers, money and dates the Indian way: Intl', hi: 'Number, paisa aur tareekh Indian tarike se: Intl' },
  blocks: [
    { en: `\`Intl\` is built into every browser and knows how the whole world writes numbers, money and dates. No library needed:

| Code | Result |
|---|---|
| \`(1234567).toLocaleString('en-IN')\` | 12,34,567 |
| \`(499).toLocaleString('en-IN', { style: 'currency', currency: 'INR' })\` | ₹499.00 |
| \`new Intl.NumberFormat('en-IN', { notation: 'compact' }).format(2500000)\` | 25L |
| \`date.toLocaleDateString('hi-IN', { dateStyle: 'full' })\` | date in Hindi |
| \`new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(-1, 'day')\` | yesterday |
| \`new Intl.ListFormat('en').format(['a', 'b', 'c'])\` | a, b, and c |
| \`names.sort(new Intl.Collator('hi').compare)\` | Hindi words in the right order |

Never glue money together by hand. \`Intl\` also knows Nepal, Japan and Brazil.`, hi: `\`Intl\` har browser mein hota hai aur jaanta hai ki poori duniya number, paisa aur tareekh kaise likhti hai. Koi library nahi:

| Code | Nateeja |
|---|---|
| \`(1234567).toLocaleString('en-IN')\` | 12,34,567 |
| \`(499).toLocaleString('en-IN', { style: 'currency', currency: 'INR' })\` | ₹499.00 |
| \`new Intl.NumberFormat('en-IN', { notation: 'compact' }).format(2500000)\` | 25L |
| \`date.toLocaleDateString('hi-IN', { dateStyle: 'full' })\` | Hindi mein tareekh |
| \`new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(-1, 'day')\` | yesterday |
| \`new Intl.ListFormat('en').format(['a', 'b', 'c'])\` | a, b, and c |
| \`names.sort(new Intl.Collator('hi').compare)\` | Hindi shabd sahi kram mein |

Paisa kabhi haath se jod ke mat likho. \`Intl\` Nepal, Japan aur Brazil bhi jaanta hai.` },
    { title: { en: 'One date, five countries', hi: 'Ek tareekh, paanch desh' }, code: `<style>
  table { border-collapse: collapse; width: 100%; font-family: system-ui, sans-serif; }
  td { padding: 10px; border-bottom: 1px solid #dde; }
</style>
<table id="t"></table>
<script>
  const day = new Date(2027, 7, 15), price = 125000;
  const places = { India: ['en-IN', 'INR'], 'India (Hindi)': ['hi-IN', 'INR'], Germany: ['de-DE', 'EUR'], Japan: ['ja-JP', 'JPY'], 'United States': ['en-US', 'USD'] };
  t.innerHTML = Object.entries(places).map(([name, [lang, currency]]) => \`<tr><td>\${name}</td><td>\${day.toLocaleDateString(lang, { dateStyle: 'long' })}</td><td>\${price.toLocaleString(lang, { style: 'currency', currency, maximumFractionDigits: 0 })}</td></tr>\`).join('');
</script>` },
    { how: { en: `1. The date and the number are the same in all rows. Only the language changes the writing.
2. \`dateStyle\` may be \`short\`, \`medium\`, \`long\` or \`full\`.
3. \`maximumFractionDigits: 0\` leaves out the paise.`, hi: `1. Tareekh aur number har row mein wahi. Sirf bhasha likhne ka tarika badalti hai.
2. \`dateStyle\` \`short\`, \`medium\`, \`long\` ya \`full\` ho sakta hai.
3. \`maximumFractionDigits: 0\` paise hata deta hai.` } },
    { exercise: { task: { en: '`rupees(n)` gives `₹12,34,567` for 1234567: Indian commas, no paise.', hi: '`rupees(n)` 1234567 ke liye `₹12,34,567` de: Indian comma, paise nahi.' }, starter: `<p>Money</p>
<script>
  function rupees(n) {

  }
</script>`, test: `return ck([["js:rupees(1234567).replace(/\\\\s/g, '') === '₹12,34,567' && rupees(99.6).replace(/\\\\s/g, '') === '₹100'","1234567 should be ₹12,34,567 and 99.6 should be ₹100.","1234567 ho ₹12,34,567 aur 99.6 ho ₹100."]]);`, solution: `<p>Money</p>
<script>
  function rupees(n) {
    return n.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  }
</script>` } },
    { exercise: { task: { en: '`ago(days)` gives `today`, `yesterday`, `3 days ago` or `tomorrow` (for -1) with `Intl.RelativeTimeFormat`.', hi: '`ago(days)` `Intl.RelativeTimeFormat` se de `today`, `yesterday`, `3 days ago` ya `tomorrow` (-1 ke liye).' }, starter: `<p>When?</p>
<script>
  function ago(days) {

  }
</script>`, test: `return ck([["js:ago(1) === 'yesterday' && ago(3) === '3 days ago' && ago(-1) === 'tomorrow' && ago(0) === 'today'","1 is yesterday, 3 is 3 days ago, -1 is tomorrow.","1 yesterday, 3 hai 3 days ago, -1 tomorrow."]]);`, solution: `<p>When?</p>
<script>
  function ago(days) {
    return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(-days, 'day');
  }
</script>` } },
    { exercise: { task: { en: '`weekday(text)` gives the English name of the day for a date like `2027-08-15`: `Sunday`.', hi: '`weekday(text)` `2027-08-15` jaisi tareekh ke din ka English naam de: `Sunday`.' }, starter: `<p>Which day?</p>
<script>
  function weekday(text) {

  }
</script>`, test: `return ck([["js:weekday('2027-08-15') === 'Sunday' && weekday('2027-01-26') === 'Tuesday'","15 August 2027 is a Sunday, 26 January 2027 a Tuesday.","15 August 2027 Sunday hai, 26 January 2027 Tuesday."]]);`, solution: `<p>Which day?</p>
<script>
  function weekday(text) {
    return new Date(text + 'T12:00').toLocaleDateString('en-IN', { weekday: 'long' });
  }
</script>` } },
  ],
};
