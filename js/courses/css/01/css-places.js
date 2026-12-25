export default {
  id: 'css-places',
  title: { en: 'Three places for CSS', hi: 'CSS ki teen jagah' },
  blocks: [
    { en: `CSS can stand in three places:

1. In a **file of its own**, for example \`style.css\`, connected with \`<link rel="stylesheet" href="style.css">\` in the head. One file dresses a hundred pages. That is how real websites do it.
2. In a \`<style>\` element in the head: for one single page.
3. In the element itself: \`<p style="color: red">\`. Only for a single exception, it is hard to change later.`, hi: `CSS teen jagah likha ja sakta hai:

1. **Apni file** mein, jaise \`style.css\`, head mein \`<link rel="stylesheet" href="style.css">\` se judi. Ek file sau pages ko sajati hai. Asli websites aise hi karti hain.
2. Head mein \`<style>\` element: sirf ek page ke liye.
3. Element mein hi: \`<p style="color: red">\`. Sirf ek apvaad ke liye, baad mein badalna mushkil.` },
    { title: { en: 'A complete page with its styles inside', hi: 'Poora page, styles andar' }, code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Tide School</title>
  <style>
    h1 { color: teal; }
  </style>
</head>
<body>
  <h1>Tide School</h1>
  <p style="color: crimson">Closed on Monday, the sea needs a break.</p>
</body>
</html>`, lang: 'html' },
    { how: { en: '`<style>` works for the whole page, `style="…"` only for this one paragraph. An own file would hold only the line `h1 { color: teal; }`, without `<style>`.', hi: '`<style>` poore page ke liye, `style="…"` sirf is paragraph ke liye. Apni file mein sirf `h1 { color: teal; }` hota, bina `<style>`.' } },
    { exercise: { task: { en: 'Connect the file `css/shop.css` in the head of this page.', hi: 'Is page ke head mein file `css/shop.css` jodo.' }, lang: 'html', starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Shop</title>

</head>
<body><h1>Shop</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Shop\\u003c/title>\\n  \\u003clink rel=\\"stylesheet\\" href=\\"css/shop.css\\">\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Shop\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Shop</title>
  <link rel="stylesheet" href="css/shop.css">
</head>
<body><h1>Shop</h1></body>
</html>` } },
    { exercise: { task: { en: 'Write a `<style>` element with one rule, `h1` in `seagreen`, and below it the heading `Garden` (h1).', hi: '`<style>` element mein ek rule, `h1` `seagreen`, aur neeche heading `Garden` (h1).' }, lang: 'html', starter: '', test: 'return same("\\u003cstyle>\\n  h1 { color: seagreen; }\\n\\u003c/style>\\n\\u003ch1>Garden\\u003c/h1>");', solution: `<style>
  h1 { color: seagreen; }
</style>
<h1>Garden</h1>` } },
    { exercise: { task: { en: 'Only this one paragraph gets letters in `crimson`: use the attribute `style`.', hi: 'Sirf is paragraph ke akshar `crimson`: attribute `style` lagao.' }, lang: 'html', starter: `<p>We are closed today.</p>
<p>Tomorrow at nine.</p>`, test: 'return same("\\u003cp style=\\"color: crimson\\">We are closed today.\\u003c/p>\\n\\u003cp>Tomorrow at nine.\\u003c/p>");', solution: `<p style="color: crimson">We are closed today.</p>
<p>Tomorrow at nine.</p>` } },
    { exercise: { task: { en: 'A stylesheet only for printing: connect `print.css` with `media="print"`.', hi: 'Sirf print ke liye stylesheet: `print.css` ko `media="print"` ke saath jodo.' }, lang: 'html', starter: '', test: 'return same("\\u003clink rel=\\"stylesheet\\" href=\\"print.css\\" media=\\"print\\">");', solution: '<link rel="stylesheet" href="print.css" media="print">' } },
    { en: 'Inside of a CSS file you can load another one with `@import`. It must stand at the very top, before all rules. In big projects people avoid it, because the files load one after the other.', hi: 'CSS file ke andar doosri file `@import` se load hoti hai. Wo sabse upar honi chahiye, saare rules se pehle. Bade projects mein log ise kam use karte hain, kyunki files ek ke baad ek load hoti hain.' },
    { exercise: { task: { en: 'Load `colours.css` at the top, then make the `h1` `teal`.', hi: 'Sabse upar `colours.css` load karo, phir `h1` ko `teal`.' }, html: '<h1>Colours from another file</h1>', starter: '', test: `return sheet("@import url(\\"colours.css\\");\\nh1 {\\n  color: teal;\\n}") && ck(["loose",["src:/^\\\\s*(\\\\/\\\\*[\\\\s\\\\S]*?\\\\*\\\\/\\\\s*)*@import\\\\s+(url\\\\()?\\\\s*[\\"']?colours\\\\.css/","The @import must be the first line, with colours.css","@import pehli line ho, colours.css ke saath"]]);`, solution: `@import url("colours.css");
h1 {
  color: teal;
}` } },
    { exercise: { task: { en: 'The same, but only for wide screens: `@import url("wide.css") (min-width: 800px);`', hi: 'Wahi, par sirf chaudi screen ke liye: `@import url("wide.css") (min-width: 800px);`' }, html: '<h1>Colours from another file</h1>', starter: '', test: `return sheet("@import url(\\"wide.css\\") (min-width: 800px);\\nh1 {\\n  color: navy;\\n}") && ck(["loose",["src:/@import\\\\s+(url\\\\()?\\\\s*[\\"']?wide\\\\.css[\\"']?\\\\s*\\\\)?\\\\s*\\\\(min-width:\\\\s*800px\\\\)/","The condition (min-width: 800px) stands after the file name","Shart (min-width: 800px) file ke naam ke baad aaye"]]);`, solution: `@import url("wide.css") (min-width: 800px);
h1 {
  color: navy;
}` } },
    { quiz: [{ q: { en: 'A website has 60 pages, all with the same look. Where does the CSS belong?', hi: 'Website ke 60 pages, sabka look ek. CSS kahan?' }, options: [{ en: 'In a `<style>` on each page', hi: 'Har page ke `<style>` mein' }, { en: 'In one file that all pages load', hi: 'Ek file mein jo saare pages load karein' }, { en: 'In the `style` attribute of each element', hi: 'Har element ke `style` attribute mein' }], answer: 1, why: { en: 'Change one file, and all 60 pages change.', hi: 'Ek file badlo, saare 60 pages badal jaayen.' } }] },
  ],
};
