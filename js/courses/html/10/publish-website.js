export default {
  id: 'publish-website',
  title: { en: 'Put your website online', hi: 'Website online karo' },
  blocks: [
    { en: `A website is only a folder of files on a computer that is always on. For HTML, CSS and JavaScript there is free hosting:

- **GitHub Pages**: upload files to a repository, switch on Pages in the settings. Address: \`name.github.io/project\`.
- **Netlify**, **Cloudflare Pages**, **Vercel**: drag the folder into the browser, done.

**Your own name** such as \`my-shop.in\` costs a few hundred rupees a year at a domain shop. In the settings of the domain you point it to the hosting.

**Checklist before going live**

1. The start page is called \`index.html\`.
2. All names in small letters, no spaces, all paths relative.
3. Title, description, favicon, \`og:image\`.
4. Every link clicked, every picture there.
5. Tested on a phone.
6. A \`404.html\`.
7. A page with contact data, and a privacy page if you collect anything.`, hi: `Website sirf files ka folder hai aise computer par jo hamesha chalu hai. HTML, CSS aur JavaScript ke liye free hosting:

- **GitHub Pages**: files repository mein upload karo, settings mein Pages chalu karo. Address: \`name.github.io/project\`.
- **Netlify**, **Cloudflare Pages**, **Vercel**: folder browser mein kheencho, ho gaya.

**Apna naam** jaise \`my-shop.in\` domain shop par saal ke kuch sau rupaye ka. Domain ki settings mein use hosting ki taraf karo.

**Live karne se pehle checklist**

1. Pehla page \`index.html\`.
2. Saare naam chhote aksharon mein, space nahi, saare path relative.
3. Title, description, favicon, \`og:image\`.
4. Har link click kiya, har picture hai.
5. Phone par test kiya.
6. \`404.html\`.
7. Contact page, aur kuch collect karte ho toh privacy page.` },
    { title: { en: 'Upload to GitHub Pages with three commands', hi: 'Teen commands se GitHub Pages par upload' }, code: `git init && git add . && git commit -m "My first website"
git remote add origin https://github.com/yourname/my-site.git
git push -u origin main

Then on github.com: Settings > Pages > Branch: main > Save
After a minute: https://yourname.github.io/my-site/`, run: false, lang: 'text' },
    { how: { en: 'Without git you can do it in the browser too: "Add file" → "Upload files", then switch on Pages.', hi: 'Bina git ke browser mein bhi: "Add file" → "Upload files", phir Pages chalu.' } },
    { h: { en: 'A website that installs like an app', hi: 'App ki tarah install hone wali website' } },
    { en: 'A **PWA** (progressive web app) can stand on the home screen and work without internet. It needs `https`, a manifest file and a service worker.', hi: '**PWA** (progressive web app) home screen par aa sakta hai aur bina internet chal sakta hai. Use `https`, manifest file aur service worker chahiye.' },
    { title: { en: 'manifest.json and the service worker', hi: 'manifest.json aur service worker' }, code: `<!-- in the head of every page -->
<link rel="manifest" href="manifest.json">
<script>
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
</script>

/* manifest.json */
{
  "name": "Recipe Box",
  "short_name": "Recipes",
  "start_url": "./index.html",
  "display": "standalone",
  "background_color": "#fff8ec",
  "theme_color": "#b5452c",
  "icons": [{ "src": "icon-512.png", "sizes": "512x512", "type": "image/png" }]
}

// sw.js: keep the files for offline use
const FILES = ['./', './index.html', './style.css'];
self.addEventListener('install', (e) => e.waitUntil(caches.open('v1').then((c) => c.addAll(FILES))));
self.addEventListener('fetch', (e) => e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request))));`, run: false },
    { how: { en: `1. The manifest gives name, colours and icon.
2. \`install\`: put the listed files into a store called \`v1\`.
3. \`fetch\`: every request first looks into the store, then into the internet.
4. When you change your files, change \`v1\` to \`v2\`, otherwise visitors keep the old ones.`, hi: `1. Manifest naam, rang aur icon deta hai.
2. \`install\`: list ki files \`v1\` naam ke store mein.
3. \`fetch\`: har request pehle store mein, phir internet mein dekhti hai.
4. Files badlo toh \`v1\` ko \`v2\` karo, warna visitors purani hi dekhenge.` } },
    { quiz: [{ q: { en: '? What must the start page be called?', hi: 'Pehle page ka naam?' }, options: ['`home.html`', '`index.html`', '`start.html`', '`main.html`'], answer: 1, why: { en: 'The server looks for this name.', hi: 'Server yahi naam dhoondhta hai.' } }, { q: { en: '? Pictures work on your computer, but not online. The most common reason?', hi: 'Pictures computer par chalti hain, online nahi. Sabse aam wajah?' }, options: [{ en: 'The internet is slow', hi: 'Internet slow' }, { en: 'Capital letters in the file name, or a path like `C:\\…`', hi: 'File naam mein bade akshar, ya `C:\\…` jaisa path' }, { en: 'Too many colours', hi: 'Zyada rang' }, { en: 'The title is missing', hi: 'Title nahi hai' }], answer: 1, why: { en: 'Servers know the difference between `Photo.JPG` and `photo.jpg`.', hi: 'Server `Photo.JPG` aur `photo.jpg` mein farq karta hai.' } }] },
    { exercise: { task: { en: 'These paths work only on one computer. Make them relative: the files are in the folders `css` and `img` next to the page.', hi: 'Ye paths sirf ek computer par chalte hain. Relative banao: files page ke paas `css` aur `img` folders mein hain.' }, starter: `<link rel="stylesheet" href="C:\\Users\\ravi\\site\\css\\style.css">
<img src="C:\\Users\\ravi\\site\\img\\shop.jpg" alt="Our shop">`, test: 'return ck(["link[rel=\\"stylesheet\\"][href=\\"css/style.css\\"]","img[src=\\"img/shop.jpg\\"][alt=\\"Our shop\\"]"]);', solution: `<link rel="stylesheet" href="css/style.css">
<img src="img/shop.jpg" alt="Our shop">` } },
    { exercise: { task: { en: 'Link the manifest `manifest.json` in the head, below the title.', hi: 'Head mein title ke neeche manifest `manifest.json` link karo.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Recipe Box</title>
</head>
<body><h1>Recipe Box</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Recipe Box\\u003c/title>\\n  \\u003clink rel=\\"manifest\\" href=\\"manifest.json\\">\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Recipe Box\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Recipe Box</title>
  <link rel="manifest" href="manifest.json">
</head>
<body><h1>Recipe Box</h1></body>
</html>` } },
    { exercise: { task: { en: 'Make this page ready for the internet: it needs doctype, `lang`, charset, viewport, the title `Pickle House`, the description `Home-made pickles from Kanpur.` and the favicon `pics/logo.svg`.', hi: 'Is page ko internet ke liye taiyaar karo: doctype, `lang`, charset, viewport, title `Pickle House`, description `Home-made pickles from Kanpur.`, favicon `pics/logo.svg`.' }, starter: '<h1>Pickle House</h1>', test: 'return ck([["src:/^\\\\s*\\u003c!doctype html>/i","The first line should be \\u003c!DOCTYPE html>","Pehli line \\u003c!DOCTYPE html> honi chahiye"],"html[lang]","head meta[charset]","head meta[name=\\"viewport\\"][content*=\\"width=device-width\\"]","head title=Pickle House","head meta[name=\\"description\\"][content=\\"Home-made pickles from Kanpur.\\"]","head link[rel~=\\"icon\\"][href=\\"pics/logo.svg\\"]","body h1=Pickle House"]);', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pickle House</title>
  <meta name="description" content="Home-made pickles from Kanpur.">
  <link rel="icon" href="pics/logo.svg">
</head>
<body>
  <h1>Pickle House</h1>
</body>
</html>` } },
  ],
};
