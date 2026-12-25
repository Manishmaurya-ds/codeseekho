export default {
  id: 'safe-pages',
  title: { en: 'Safe pages', hi: 'Surakshit pages' },
  blocks: [
    { en: `A web page is open to the whole world, also to bad people. The most important dangers:

- **XSS** (cross-site scripting): a visitor writes \`<script>\` or \`<img onerror=…>\` into a comment, and your page runs it for everybody. **Defence**: put foreign text into the page only with \`textContent\`, never with \`innerHTML\`.
- **Phishing**: links that lie about their target.
- **Clickjacking**: your page is hidden in a foreign iframe.
- **Mixed content**: an \`https\` page loads files with \`http\`.

| Tool | Effect |
|---|---|
| \`https://\` | nobody can read along or change the page |
| \`rel="noopener noreferrer"\` | a new tab gets no access and no origin |
| \`sandbox\` on iframes | takes rights away |
| \`integrity="sha384-…" crossorigin\` | a file from a CDN runs only if it is unchanged |
| Content Security Policy | says which scripts may run at all |
| \`autocomplete="new-password"\` | password managers can help |

And never put passwords or secret keys into HTML or JavaScript. Everybody can read them.`, hi: `Web page poori duniya ke liye khula hai, bure logon ke liye bhi. Sabse zaroori khatre:

- **XSS** (cross-site scripting): visitor comment mein \`<script>\` ya \`<img onerror=…>\` likhta hai, aur page use sabke liye chalata hai. **Bachaav**: anjaan text sirf \`textContent\` se daalo, \`innerHTML\` se kabhi nahi.
- **Phishing**: links jo apne target ke baare mein jhooth bolte hain.
- **Clickjacking**: tumhara page kisi aur ke iframe mein chhupa.
- **Mixed content**: \`https\` page \`http\` se files laata hai.

| Auzaar | Asar |
|---|---|
| \`https://\` | koi beech mein padh ya badal nahi sakta |
| \`rel="noopener noreferrer"\` | naye tab ko na access na origin |
| iframe par \`sandbox\` | adhikaar le leta hai |
| \`integrity="sha384-…" crossorigin\` | CDN ki file tabhi chale jab badli na ho |
| Content Security Policy | batata hai kaunsi scripts chal sakti hain |
| \`autocomplete="new-password"\` | password manager madad kare |

Aur password ya secret key HTML ya JavaScript mein kabhi nahi. Sab padh sakte hain.` },
    { title: { en: 'Foreign text: wrong and right', hi: 'Anjaan text: galat aur sahi' }, code: `<input id="comment" size="40" value="Nice! <b onclick='alert(1)'>click me</b>">
<button id="go">Post</button>
<p>With innerHTML: <span id="bad"></span></p>
<p>With textContent: <span id="good"></span></p>
<script>
  go.onclick = () => {
    bad.innerHTML = comment.value;
    good.textContent = comment.value;
  };
</script>` },
    { how: { en: `1. \`innerHTML\` turns the text into real elements. The bold word runs foreign code when you click it.
2. \`textContent\` shows the same text letter by letter. Nothing can run.
3. So: \`innerHTML\` only for texts you wrote yourself.`, hi: `1. \`innerHTML\` text ko asli elements banata hai. Bold shabd par click anjaan code chalata hai.
2. \`textContent\` wahi text akshar-akshar dikhata hai. Kuch chal nahi sakta.
3. Isliye \`innerHTML\` sirf apne likhe text ke liye.` } },
    { title: { en: 'A Content Security Policy', hi: 'Content Security Policy' }, code: `<meta http-equiv="Content-Security-Policy"
      content="default-src 'self'; img-src 'self' https://images.example.com; script-src 'self'">`, run: false },
    { how: { en: 'Only files of your own site may load, pictures also from one other server. Scripts written directly in the HTML no longer run, and that includes injected ones. Better still is to send this line as a header from the server.', hi: 'Sirf apni site ki files load hon, pictures ek aur server se bhi. HTML mein seedhi likhi scripts nahi chalti, injected bhi nahi. Isse behtar hai server se header mein bhejna.' } },
    { quiz: [{ q: { en: `? A visitor's comment should appear on your page. Which line is safe?`, hi: 'Visitor ka comment page par dikhana hai. Surakshit line?' }, options: ['`box.innerHTML = comment`', '`box.textContent = comment`', '`document.write(comment)`', '`eval(comment)`'], answer: 1, why: { en: 'Text stays text.', hi: 'Text text hi rehta hai.' } }, { q: { en: '? Where may you store the secret key of a payment service?', hi: 'Payment service ki secret key kahan rakho?' }, options: [{ en: 'In a comment', hi: 'Comment mein' }, 'In `localStorage`', { en: 'In a hidden field', hi: 'Hidden field mein' }, { en: 'Only on the server', hi: 'Sirf server par' }], answer: 3, why: { en: 'Everything in the browser is public.', hi: 'Browser ka sab kuch public hai.' } }, { q: { en: '? What does `integrity` check?', hi: '`integrity` kya check karta hai?' }, options: [{ en: 'The spelling', hi: 'Spelling' }, { en: 'That the file is exactly the one you tested', hi: 'File wahi hai jo tumne test ki thi' }, { en: 'The internet speed', hi: 'Internet speed' }, { en: 'The age of the visitor', hi: 'Visitor ki umar' }], answer: 1, why: { en: 'If one letter changed, the browser refuses it.', hi: 'Ek akshar bhi badle toh browser mana karta hai.' } }] },
    { exercise: { task: { en: `Make the script safe: show the name with the method that can't run foreign code.`, hi: 'Script surakshit karo: naam us tareeke se dikhao jo anjaan code na chalaye.' }, starter: `<input id="n" value="<img src=x onerror=alert(1)>">
<p id="out"></p>
<script>
  out.innerHTML = 'Hello ' + n.value;
</script>`, test: `return ck([["js:$('#out').children.length === 0 && $('#out').textContent.startsWith('Hello \\u003cimg')","The text must appear as text, not as an element.","Text text ki tarah dikhe, element ki tarah nahi."],["!src:/innerHTML/","Don't use innerHTML here.","Yahan innerHTML mat use karo."]]);`, solution: `<input id="n" value="<img src=x onerror=alert(1)>">
<p id="out"></p>
<script>
  out.textContent = 'Hello ' + n.value;
</script>` } },
    { exercise: { task: { en: 'The page uses `https`, but these files come with `http`. Repair both.', hi: 'Page `https` hai, par ye files `http` se aati hain. Dono theek karo.' }, starter: `<img src="http://example.com/a.jpg" alt="Garden">
<script src="http://example.com/b.js"></script>`, test: 'return ck(["img[src=\\"https://example.com/a.jpg\\"]","script[src=\\"https://example.com/b.js\\"]",["!src:/http:\\\\/\\\\//","There is still an address with http://","Abhi bhi ek address http:// wala hai"]]);', solution: `<img src="https://example.com/a.jpg" alt="Garden">
<script src="https://example.com/b.js"></script>` } },
    { exercise: { task: { en: 'Open the foreign page in a new tab and give it neither access nor origin.', hi: 'Anjaan page naye tab mein kholo, na access do na origin.' }, starter: '<a href="https://example.com">Partner</a>', test: 'return ck(["a[href=\\"https://example.com\\"][target=\\"_blank\\"][rel~=\\"noopener\\"][rel~=\\"noreferrer\\"]=Partner"]);', solution: '<a href="https://example.com" target="_blank" rel="noopener noreferrer">Partner</a>' } },
    { exercise: { task: { en: 'This link lies: the text shows your bank, the address goes elsewhere. Point it to `https://bank.example.com`.', hi: 'Ye link jhooth bolta hai: text bank ka, address kahin aur. `https://bank.example.com` par karo.' }, starter: '<a href="https://evil.example.net">https://bank.example.com</a>', test: 'return same("\\u003ca href=\\"https://bank.example.com\\">https://bank.example.com\\u003c/a>");', solution: '<a href="https://bank.example.com">https://bank.example.com</a>' } },
    { exercise: { task: { en: `Write a policy with \`meta\` that allows only files of the own site: \`default-src 'self'\`.`, hi: `\`meta\` se policy likho jo sirf apni site ki files allow kare: \`default-src 'self'\`.` }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["meta[http-equiv=\\"Content-Security-Policy\\"][content=\\"default-src 'self'\\"]"]);`, solution: `<meta http-equiv="Content-Security-Policy" content="default-src 'self'">` } },
    { exercise: { task: { en: 'A secret stands in the page. Take the comment and the hidden field with the key away. The rest stays.', hi: 'Page mein secret hai. Key wala comment aur hidden field hatao. Baaki rahe.' }, starter: `<!-- admin password: mango123 -->
<form action="/pay" method="post">
  <input type="hidden" name="key" value="sk_live_9f3">
  <button>Pay</button>
</form>`, test: 'return same("\\u003cform action=\\"/pay\\" method=\\"post\\">\\n  \\u003cbutton>Pay\\u003c/button>\\n\\u003c/form>") && ck([["!src:/mango123|sk_live/","The secret is still in the code.","Secret abhi bhi code mein hai."]]);', solution: `<form action="/pay" method="post">
  <button>Pay</button>
</form>` } },
  ],
};
