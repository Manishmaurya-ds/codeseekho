export default {
  id: 'files',
  title: { en: 'Make and read files: Excel list, calendar, contact, smaller photos', hi: 'File banao aur padho: Excel list, calendar, contact, chhoti photos' },
  blocks: [
    { en: `A page can hand out files without any server. The recipe is always the same:

1. Make the text.
2. Put it into a \`Blob\` with the right type.
3. Make an address with \`URL.createObjectURL\` and click a link with \`download\`.

| File | Type | The text begins with |
|---|---|---|
| Table for Excel (\`.csv\`) | \`text/csv\` | \`Name,Price\` |
| Date for the calendar (\`.ics\`) | \`text/calendar\` | \`BEGIN:VCALENDAR\` |
| Contact for the phone (\`.vcf\`) | \`text/vcard\` | \`BEGIN:VCARD\` |
| Data (\`.json\`) | \`application/json\` | \`{\` |
| Web page (\`.html\`) | \`text/html\` | \`<!DOCTYPE html>\` |`, hi: `Page bina server file de sakta hai. Recipe hamesha ek hi:

1. Text banao.
2. Sahi type ke saath \`Blob\` mein daalo.
3. \`URL.createObjectURL\` se address banao aur \`download\` wale link par click karo.

| File | Type | Text ki shuruaat |
|---|---|---|
| Excel ki table (\`.csv\`) | \`text/csv\` | \`Name,Price\` |
| Calendar ki tareekh (\`.ics\`) | \`text/calendar\` | \`BEGIN:VCALENDAR\` |
| Phone ka contact (\`.vcf\`) | \`text/vcard\` | \`BEGIN:VCARD\` |
| Data (\`.json\`) | \`application/json\` | \`{\` |
| Web page (\`.html\`) | \`text/html\` | \`<!DOCTYPE html>\` |` },
    { title: { en: 'Four files from one page', hi: 'Ek page se chaar files' }, code: `<style>
  body { font-family: system-ui, sans-serif; padding: 20px; display: grid; gap: 12px; justify-items: start; }
  button { font: inherit; padding: 14px 20px; border: 0; border-radius: 12px; background: #1f7a5c; color: white; }
</style>
<button onclick="save('prices.csv', 'text/csv', '\\ufeffItem,Price\\nTea,20\\nSamosa,15')">Price list for Excel</button>
<button onclick="save('party.ics', 'text/calendar', party)">Party in my calendar</button>
<button onclick="save('asha.vcf', 'text/vcard', contact)">Save the contact</button>
<button onclick="save('data.json', 'application/json', JSON.stringify({ saved: new Date() }, null, 2))">Data</button>
<script>
  const party = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//demo//EN', 'BEGIN:VEVENT', 'UID:party-1@example.com', 'DTSTAMP:20270101T000000Z', 'DTSTART:20270312T190000', 'DTEND:20270312T230000', 'SUMMARY:Roof party', 'LOCATION:22 Park Street', 'END:VEVENT', 'END:VCALENDAR'].join('\\r\\n');
  const contact = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Verma;Asha', 'FN:Asha Verma', 'TEL;TYPE=CELL:+919830000000', 'EMAIL:asha@example.com', 'END:VCARD'].join('\\r\\n');
  function save(name, type, text) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    a.click();
    URL.revokeObjectURL(a.href);
  }
</script>` },
    { how: { en: `1. \`save\` is the recipe in five lines. The link is never shown, it is only clicked.
2. \`\\ufeff\` at the beginning of the CSV tells Excel that the text is UTF-8, so ₹ and Hindi letters stay right.
3. Calendar and contact files want \`\\r\\n\` at the end of each line.
4. \`DTSTART:20270312T190000\` is 12 March 2027, 19:00, in the time of the place.`, hi: `1. \`save\` paanch line mein poori recipe hai. Link dikhta nahi, sirf click hota hai.
2. CSV ki shuruaat mein \`\\ufeff\` Excel ko batata hai ki text UTF-8 hai, to ₹ aur Hindi akshar sahi rehte hain.
3. Calendar aur contact files har line ke ant mein \`\\r\\n\` chahti hain.
4. \`DTSTART:20270312T190000\` yaani 12 March 2027, 19:00, us jagah ka samay.` } },
    { title: { en: 'Make photos small before sending them', hi: 'Bhejne se pehle photo chhoti karo' }, code: `<input type="file" id="pick" accept="image/*" aria-label="Photo">
<label>Quality <input type="range" id="q" min="10" max="95" value="70"></label>
<p id="info">Choose a photo. It never leaves your device.</p>
<img id="small" alt="" style="max-width: 100%">
<script>
  async function shrink() {
    const file = pick.files[0];
    if (!file) return;
    const photo = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(photo.width, photo.height));
    const c = document.createElement('canvas');
    c.width = photo.width * scale;
    c.height = photo.height * scale;
    c.getContext('2d').drawImage(photo, 0, 0, c.width, c.height);
    c.toBlob((blob) => {
      small.src = URL.createObjectURL(blob);
      info.textContent = \`\${Math.round(file.size / 1024)} KB before, \${Math.round(blob.size / 1024)} KB now\`;
    }, 'image/jpeg', q.value / 100);
  }
  pick.onchange = shrink;
  q.onchange = shrink;
</script>` },
    { how: { en: `1. \`createImageBitmap(file)\` opens the photo without uploading it.
2. The longer side becomes at most 1600 pixels, small photos stay as they are (\`Math.min(1, …)\`).
3. \`toBlob\` writes a new JPEG. The last value is the quality from 0 to 1.`, hi: `1. \`createImageBitmap(file)\` bina upload photo kholta hai.
2. Lambi side zyada se zyada 1600 pixel, chhoti photo waisi hi (\`Math.min(1, …)\`).
3. \`toBlob\` naya JPEG likhta hai. Aakhri value 0 se 1 tak quality.` } },
    { exercise: { task: { en: '`csv(rows)` turns a list of lists into CSV text: cells with a comma or a quote are put into `"…"`, and a quote inside is doubled.', hi: '`csv(rows)` lists ki list ko CSV text banaye: comma ya quote wale cells `"…"` mein, andar ka quote do baar.' }, starter: `<p>Table to text</p>
<script>
  function csv(rows) {

  }
</script>`, test: `return ck([["js:csv([['Tea', 20], ['Bun', 5]]) === 'Tea,20\\\\nBun,5'","Simple cells stay as they are, lines end with \\\\n.","Saade cells waise hi, lines \\\\n se khatam."],["js:csv([['Delhi, old', 'say \\"hi\\"']]) === '\\"Delhi, old\\",\\"say \\"\\"hi\\"\\"\\"'","A cell with a comma or a quote goes into quotes.","Comma ya quote wala cell quotes mein."]]);`, solution: `<p>Table to text</p>
<script>
  function csv(rows) {
    const cell = (x) => (/[",\\n]/.test(x) ? \`"\${String(x).replaceAll('"', '""')}"\` : x);
    return rows.map((r) => r.map(cell).join(',')).join('\\n');
  }
</script>` } },
    { exercise: { task: { en: '`ics(title, start, end)` gives the text of a calendar file with one event. Lines: `BEGIN:VCALENDAR`, `VERSION:2.0`, `BEGIN:VEVENT`, `DTSTART:` and the start, `DTEND:` and the end, `SUMMARY:` and the title, `END:VEVENT`, `END:VCALENDAR`, joined with `\\r\\n`.', hi: '`ics(title, start, end)` ek event wali calendar file ka text de. Lines: `BEGIN:VCALENDAR`, `VERSION:2.0`, `BEGIN:VEVENT`, `DTSTART:` aur shuru, `DTEND:` aur ant, `SUMMARY:` aur title, `END:VEVENT`, `END:VCALENDAR`, `\\r\\n` se judi.' }, starter: `<p>Save the date</p>
<script>
  function ics(title, start, end) {

  }
</script>`, test: `return ck([["js:ics('Exam', '20270301T090000', '20270301T120000') === 'BEGIN:VCALENDAR\\\\r\\\\nVERSION:2.0\\\\r\\\\nBEGIN:VEVENT\\\\r\\\\nDTSTART:20270301T090000\\\\r\\\\nDTEND:20270301T120000\\\\r\\\\nSUMMARY:Exam\\\\r\\\\nEND:VEVENT\\\\r\\\\nEND:VCALENDAR'","Eight lines in this order, joined with \\\\r\\\\n.","Isi kram mein aath lines, \\\\r\\\\n se judi."]]);`, solution: `<p>Save the date</p>
<script>
  function ics(title, start, end) {
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', 'DTSTART:' + start, 'DTEND:' + end, 'SUMMARY:' + title, 'END:VEVENT', 'END:VCALENDAR'].join('\\r\\n');
  }
</script>` } },
    { exercise: { task: { en: 'A download link: `link(name, text)` gives an `a` element with the text `Save`, `download` = name and an address made from a `Blob` with the text.', hi: 'Download link: `link(name, text)` `a` element de: text `Save`, `download` = naam, address text ke `Blob` se.' }, starter: `<div id="box"></div>
<script>
  function link(name, text) {

  }
  box.append(link('hello.txt', 'Hello!') || '');
</script>`, test: `return ck(["live:#box a=Save",["js:$('#box a').download === 'hello.txt' && $('#box a').href.startsWith('blob:')","The link needs download=\\"hello.txt\\" and a blob: address.","Link mein download=\\"hello.txt\\" aur blob: address ho."]]);`, solution: `<div id="box"></div>
<script>
  function link(name, text) {
    const a = document.createElement('a');
    a.textContent = 'Save';
    a.download = name;
    a.href = URL.createObjectURL(new Blob([text]));
    return a;
  }
  box.append(link('hello.txt', 'Hello!') || '');
</script>` } },
    { exercise: { task: { en: 'File sizes for people: `size(bytes)` gives `900 B`, `1.5 KB`, `2.0 MB`. From 1024 on KB, from 1024 × 1024 on MB, with one digit after the point.', hi: 'Insaanon ke liye file size: `size(bytes)` de `900 B`, `1.5 KB`, `2.0 MB`. 1024 se KB, 1024 × 1024 se MB, point ke baad ek digit.' }, starter: `<p>How big?</p>
<script>
  function size(bytes) {

  }
</script>`, test: `return ck([["js:size(900) === '900 B' && size(1536) === '1.5 KB' && size(2097152) === '2.0 MB'","900 B, 1.5 KB, 2.0 MB","900 B, 1.5 KB, 2.0 MB"]]);`, solution: `<p>How big?</p>
<script>
  function size(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  }
</script>` } },
  ],
};
