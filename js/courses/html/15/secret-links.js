export default {
  id: 'secret-links',
  title: { en: 'Links that can do more, and tricks of the address bar', hi: 'Links jo zyada kar sakte hain, aur address bar ke tricks' },
  blocks: [
    { en: `A link is not only for pages. These beginnings start other programs, without one line of script:

| \`href\` starts with | Opens |
|---|---|
| \`tel:+919830000000\` | the phone |
| \`sms:+919830000000?body=Hello\` | a text message with finished words |
| \`mailto:a@example.com?subject=Hi&body=Text\` | a mail with subject and text |
| \`https://wa.me/919830000000?text=Hi\` | WhatsApp with a finished text |
| \`https://www.google.com/maps/dir/?api=1&destination=Jaipur\` | the way to a place |
| \`https://calendar.google.com/calendar/render?action=TEMPLATE&text=Party\` | a new entry in the calendar |
| \`page.html#:~:text=free%20delivery\` | the page, scrolled to these words and marked |

And in the address bar of a computer:

- \`data:text/html,<body contenteditable>\` is an empty sheet to type on. Bookmark it: a notebook in every browser.
- \`view-source:https://example.com\` shows the HTML of a page.
- \`about:blank\` is an empty page to try things in the developer tools.`, hi: `Link sirf pages ke liye nahi. Ye shuruaatein doosre programs kholti hain, bina script:

| \`href\` ki shuruaat | Kholta hai |
|---|---|
| \`tel:+919830000000\` | phone |
| \`sms:+919830000000?body=Hello\` | taiyaar shabdon wala SMS |
| \`mailto:a@example.com?subject=Hi&body=Text\` | subject aur text wala mail |
| \`https://wa.me/919830000000?text=Hi\` | taiyaar text ke saath WhatsApp |
| \`https://www.google.com/maps/dir/?api=1&destination=Jaipur\` | jagah ka raasta |
| \`https://calendar.google.com/calendar/render?action=TEMPLATE&text=Party\` | calendar mein nayi entry |
| \`page.html#:~:text=free%20delivery\` | page, inhi shabdon tak scroll aur highlight |

Aur computer ki address bar mein:

- \`data:text/html,<body contenteditable>\` likhne ke liye khaali kaagaz hai. Bookmark karo: har browser mein copy.
- \`view-source:https://example.com\` page ka HTML dikhata hai.
- \`about:blank\` khaali page hai, developer tools mein try karne ke liye.` },
    { title: { en: 'A whole page inside a link', hi: 'Ek link ke andar poora page' }, code: `<p>These links hold everything themselves. No file, no server.</p>
<a href="data:text/plain,Remember%20the%20milk" download="note.txt">Download a note</a><br>
<a href="mailto:shop@example.com?subject=Order&amp;body=I%20want%202%20cups.%0AThank%20you">Order by mail</a><br>
<a href="sms:+919830000000?body=I%20am%20late">Send a text message</a>
<p id="page" contenteditable style="border: 2px dashed #99a; padding: 16px">Click here and write. Every element can become a text field.</p>` },
    { how: { en: `1. A \`data:\` address carries its content in itself. \`%20\` is a space.
2. \`%0A\` in the mail is a new line. The \`&\` between subject and body is written \`&amp;\` in HTML.
3. \`contenteditable\` makes any element writable. With \`document.designMode = 'on'\` even a whole page.`, hi: `1. \`data:\` address apna content khud saath rakhta hai. \`%20\` space hai.
2. Mail mein \`%0A\` nayi line. Subject aur body ke beech ka \`&\` HTML mein \`&amp;\` likha jaata hai.
3. \`contenteditable\` kisi bhi element ko likhne layak banata hai. \`document.designMode = 'on'\` se poora page.` } },
    { exercise: { task: { en: 'A text message: link `I am late` to the number `+919830000000` with the body `Ten minutes`.', hi: 'SMS: link `I am late`, number `+919830000000`, body `Ten minutes`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"sms:+919830000000?body=Ten%20minutes\\">I am late\\u003c/a>");', solution: '<a href="sms:+919830000000?body=Ten%20minutes">I am late</a>' } },
    { exercise: { task: { en: 'The way: link `Route` to Google Maps with the destination `Hawa Mahal, Jaipur` (encoded). The address begins with `https://www.google.com/maps/dir/?api=1`.', hi: 'Raasta: Google Maps ka link `Route`, destination `Hawa Mahal, Jaipur` (encoded). Address `https://www.google.com/maps/dir/?api=1` se shuru.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["a=Route",["js:(() => { const u = new URL(doc.querySelector('a').getAttribute('href')); return u.origin + u.pathname === 'https://www.google.com/maps/dir/' && u.searchParams.get('api') === '1' && u.searchParams.get('destination') === 'Hawa Mahal, Jaipur'; })()","The address needs api=1 and destination=Hawa Mahal, Jaipur (encoded).","Address mein api=1 aur destination=Hawa Mahal, Jaipur (encoded) ho."]]);`, solution: '<a href="https://www.google.com/maps/dir/?api=1&amp;destination=Hawa%20Mahal%2C%20Jaipur">Route</a>' } },
    { exercise: { task: { en: 'Jump to words on another page: link `Delivery` to `help.html`, marked at the words `free delivery`.', hi: 'Doosre page ke shabdon par jump: `help.html` ka link `Delivery`, shabd `free delivery` highlight.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"help.html#:~:text=free%20delivery\\">Delivery\\u003c/a>");', solution: '<a href="help.html#:~:text=free%20delivery">Delivery</a>' } },
    { exercise: { task: { en: `\`mail(to, subject, body)\` builds the address: \`mail('a@b.in', 'Hi', 'Tom & I')\` gives \`mailto:a@b.in?subject=Hi&body=Tom%20%26%20I\`.`, hi: `\`mail(to, subject, body)\` address banaye: \`mail('a@b.in', 'Hi', 'Tom & I')\` de \`mailto:a@b.in?subject=Hi&body=Tom%20%26%20I\`.` }, starter: `<p>Letters</p>
<script>
  function mail(to, subject, body) {

  }
</script>`, test: `return ck([["js:mail('a@b.in', 'Hi', 'Tom & I') === 'mailto:a@b.in?subject=Hi&body=Tom%20%26%20I'","Encode subject and body with encodeURIComponent.","Subject aur body ko encodeURIComponent se encode karo."]]);`, solution: `<p>Letters</p>
<script>
  function mail(to, subject, body) {
    return \`mailto:\${to}?subject=\${encodeURIComponent(subject)}&body=\${encodeURIComponent(body)}\`;
  }
</script>` } },
    { exercise: { task: { en: 'A note to download without a script: link `Shopping list` with a `data:text/plain,` address holding `Rice` and `Salt` on two lines (`%0A`), saved as `list.txt`.', hi: 'Bina script download: link `Shopping list`, `data:text/plain,` address mein `Rice` aur `Salt` do lines par (`%0A`), `list.txt` naam se save.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"data:text/plain,Rice%0ASalt\\" download=\\"list.txt\\">Shopping list\\u003c/a>");', solution: '<a href="data:text/plain,Rice%0ASalt" download="list.txt">Shopping list</a>' } },
  ],
};
