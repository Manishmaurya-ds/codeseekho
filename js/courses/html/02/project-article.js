export default {
  id: 'project-article',
  title: { en: 'Project: a newspaper article', hi: 'Project: akhbaar ka article' },
  blocks: [
    { en: 'This time you mark up a real article. Every kind of text element has a job here. Take the steps one by one.', hi: 'Is baar tum ek asli article ko HTML doge. Yahan har text element ka kaam hai. Ek-ek step karo.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write the `h1` `The library on wheels` and below it a paragraph with small print: `By Sana Khan, 4 October 2026`. The date is a `time`.', hi: '**Step 1.** `h1` `The library on wheels` likho aur neeche small print wala paragraph: `By Sana Khan, 4 October 2026`. Tareekh `time` mein.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <!-- Step 1: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>The library on wheels\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>The library on wheels\\u003c/h1>\\n  \\u003cp>\\u003csmall>By Sana Khan, \\u003ctime datetime=\\"2026-10-04\\">4 October 2026\\u003c/time>\\u003c/small>\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** Write the first paragraph: `A blue bus full of books visits twelve villages near Kota every week.` `every week` is stressed.', hi: '**Step 2.** Pehla paragraph: `A blue bus full of books visits twelve villages near Kota every week.` `every week` par zor.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <!-- Step 2: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>The library on wheels\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>The library on wheels\\u003c/h1>\\n  \\u003cp>\\u003csmall>By Sana Khan, \\u003ctime datetime=\\"2026-10-04\\">4 October 2026\\u003c/time>\\u003c/small>\\u003c/p>\\n  \\u003cp>A blue bus full of books visits twelve villages near Kota \\u003cem>every week\\u003c/em>.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** Write the `h2` `How it began` and the paragraph `The driver, Mohan Lal, once read The Jungle Book to his daughter.` The book is a work.', hi: '**Step 3.** `h2` `How it began` aur paragraph `The driver, Mohan Lal, once read The Jungle Book to his daughter.` Kitaab ek kaam (work) hai.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <!-- Step 3: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>The library on wheels\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>The library on wheels\\u003c/h1>\\n  \\u003cp>\\u003csmall>By Sana Khan, \\u003ctime datetime=\\"2026-10-04\\">4 October 2026\\u003c/time>\\u003c/small>\\u003c/p>\\n  \\u003cp>A blue bus full of books visits twelve villages near Kota \\u003cem>every week\\u003c/em>.\\u003c/p>\\n  \\u003ch2>How it began\\u003c/h2>\\n  \\u003cp>The driver, Mohan Lal, once read \\u003ccite>The Jungle Book\\u003c/cite> to his daughter.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <h2>How it began</h2>
  <p>The driver, Mohan Lal, once read <cite>The Jungle Book</cite> to his daughter.</p>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** Add a block quotation with the paragraph `The next day she asked for another book, and then another.`', hi: '**Step 4.** Block quote jodo jisme paragraph `The next day she asked for another book, and then another.` ho.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <h2>How it began</h2>
  <p>The driver, Mohan Lal, once read <cite>The Jungle Book</cite> to his daughter.</p>
  <!-- Step 4: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>The library on wheels\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>The library on wheels\\u003c/h1>\\n  \\u003cp>\\u003csmall>By Sana Khan, \\u003ctime datetime=\\"2026-10-04\\">4 October 2026\\u003c/time>\\u003c/small>\\u003c/p>\\n  \\u003cp>A blue bus full of books visits twelve villages near Kota \\u003cem>every week\\u003c/em>.\\u003c/p>\\n  \\u003ch2>How it began\\u003c/h2>\\n  \\u003cp>The driver, Mohan Lal, once read \\u003ccite>The Jungle Book\\u003c/cite> to his daughter.\\u003c/p>\\n  \\u003cblockquote>\\n    \\u003cp>The next day she asked for another book, and then another.\\u003c/p>\\n  \\u003c/blockquote>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <h2>How it began</h2>
  <p>The driver, Mohan Lal, once read <cite>The Jungle Book</cite> to his daughter.</p>
  <blockquote>
    <p>The next day she asked for another book, and then another.</p>
  </blockquote>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** Write the `h2` `Numbers` and the paragraph `The bus carries 1,200 books in 14 m2.` with the 2 raised and `1,200 books` important.', hi: '**Step 5.** `h2` `Numbers` aur paragraph `The bus carries 1,200 books in 14 m2.`, 2 upar aur `1,200 books` zaroori.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <h2>How it began</h2>
  <p>The driver, Mohan Lal, once read <cite>The Jungle Book</cite> to his daughter.</p>
  <blockquote>
    <p>The next day she asked for another book, and then another.</p>
  </blockquote>
  <!-- Step 5: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>The library on wheels\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>The library on wheels\\u003c/h1>\\n  \\u003cp>\\u003csmall>By Sana Khan, \\u003ctime datetime=\\"2026-10-04\\">4 October 2026\\u003c/time>\\u003c/small>\\u003c/p>\\n  \\u003cp>A blue bus full of books visits twelve villages near Kota \\u003cem>every week\\u003c/em>.\\u003c/p>\\n  \\u003ch2>How it began\\u003c/h2>\\n  \\u003cp>The driver, Mohan Lal, once read \\u003ccite>The Jungle Book\\u003c/cite> to his daughter.\\u003c/p>\\n  \\u003cblockquote>\\n    \\u003cp>The next day she asked for another book, and then another.\\u003c/p>\\n  \\u003c/blockquote>\\n  \\u003ch2>Numbers\\u003c/h2>\\n  \\u003cp>The bus carries \\u003cstrong>1,200 books\\u003c/strong> in 14 m\\u003csup>2\\u003c/sup>.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <h2>How it began</h2>
  <p>The driver, Mohan Lal, once read <cite>The Jungle Book</cite> to his daughter.</p>
  <blockquote>
    <p>The next day she asked for another book, and then another.</p>
  </blockquote>
  <h2>Numbers</h2>
  <p>The bus carries <strong>1,200 books</strong> in 14 m<sup>2</sup>.</p>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** A correction: the paragraph `Members: 800 950` where `800` is deleted and `950` inserted (one space between them).', hi: '**Step 6.** Sudhaar: paragraph `Members: 800 950` jisme `800` hataya aur `950` joda gaya (beech mein ek space).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <h2>How it began</h2>
  <p>The driver, Mohan Lal, once read <cite>The Jungle Book</cite> to his daughter.</p>
  <blockquote>
    <p>The next day she asked for another book, and then another.</p>
  </blockquote>
  <h2>Numbers</h2>
  <p>The bus carries <strong>1,200 books</strong> in 14 m<sup>2</sup>.</p>
  <!-- Step 6: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>The library on wheels\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>The library on wheels\\u003c/h1>\\n  \\u003cp>\\u003csmall>By Sana Khan, \\u003ctime datetime=\\"2026-10-04\\">4 October 2026\\u003c/time>\\u003c/small>\\u003c/p>\\n  \\u003cp>A blue bus full of books visits twelve villages near Kota \\u003cem>every week\\u003c/em>.\\u003c/p>\\n  \\u003ch2>How it began\\u003c/h2>\\n  \\u003cp>The driver, Mohan Lal, once read \\u003ccite>The Jungle Book\\u003c/cite> to his daughter.\\u003c/p>\\n  \\u003cblockquote>\\n    \\u003cp>The next day she asked for another book, and then another.\\u003c/p>\\n  \\u003c/blockquote>\\n  \\u003ch2>Numbers\\u003c/h2>\\n  \\u003cp>The bus carries \\u003cstrong>1,200 books\\u003c/strong> in 14 m\\u003csup>2\\u003c/sup>.\\u003c/p>\\n  \\u003cp>Members: \\u003cdel>800\\u003c/del> \\u003cins>950\\u003c/ins>\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <h2>How it began</h2>
  <p>The driver, Mohan Lal, once read <cite>The Jungle Book</cite> to his daughter.</p>
  <blockquote>
    <p>The next day she asked for another book, and then another.</p>
  </blockquote>
  <h2>Numbers</h2>
  <p>The bus carries <strong>1,200 books</strong> in 14 m<sup>2</sup>.</p>
  <p>Members: <del>800</del> <ins>950</ins></p>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** Add a dividing line and the paragraph `An NGO pays for the fuel.` with the long form `Non-Governmental Organisation` for `NGO`.', hi: '**Step 7.** Baantne wali line aur paragraph `An NGO pays for the fuel.` jodo, `NGO` ka poora naam `Non-Governmental Organisation`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <h2>How it began</h2>
  <p>The driver, Mohan Lal, once read <cite>The Jungle Book</cite> to his daughter.</p>
  <blockquote>
    <p>The next day she asked for another book, and then another.</p>
  </blockquote>
  <h2>Numbers</h2>
  <p>The bus carries <strong>1,200 books</strong> in 14 m<sup>2</sup>.</p>
  <p>Members: <del>800</del> <ins>950</ins></p>
  <!-- Step 7: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>The library on wheels\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>The library on wheels\\u003c/h1>\\n  \\u003cp>\\u003csmall>By Sana Khan, \\u003ctime datetime=\\"2026-10-04\\">4 October 2026\\u003c/time>\\u003c/small>\\u003c/p>\\n  \\u003cp>A blue bus full of books visits twelve villages near Kota \\u003cem>every week\\u003c/em>.\\u003c/p>\\n  \\u003ch2>How it began\\u003c/h2>\\n  \\u003cp>The driver, Mohan Lal, once read \\u003ccite>The Jungle Book\\u003c/cite> to his daughter.\\u003c/p>\\n  \\u003cblockquote>\\n    \\u003cp>The next day she asked for another book, and then another.\\u003c/p>\\n  \\u003c/blockquote>\\n  \\u003ch2>Numbers\\u003c/h2>\\n  \\u003cp>The bus carries \\u003cstrong>1,200 books\\u003c/strong> in 14 m\\u003csup>2\\u003c/sup>.\\u003c/p>\\n  \\u003cp>Members: \\u003cdel>800\\u003c/del> \\u003cins>950\\u003c/ins>\\u003c/p>\\n  \\u003chr>\\n  \\u003cp>An \\u003cabbr title=\\"Non-Governmental Organisation\\">NGO\\u003c/abbr> pays for the fuel.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <h2>How it began</h2>
  <p>The driver, Mohan Lal, once read <cite>The Jungle Book</cite> to his daughter.</p>
  <blockquote>
    <p>The next day she asked for another book, and then another.</p>
  </blockquote>
  <h2>Numbers</h2>
  <p>The bus carries <strong>1,200 books</strong> in 14 m<sup>2</sup>.</p>
  <p>Members: <del>800</del> <ins>950</ins></p>
  <hr>
  <p>An <abbr title="Non-Governmental Organisation">NGO</abbr> pays for the fuel.</p>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** End with an `address`: `City News`, new line, a mail link `news@example.com`. Below it the paragraph `© 2026 City News`.', hi: '**Step 8.** `address` par khatam karo: `City News`, nayi line, mail link `news@example.com`. Uske neeche paragraph `© 2026 City News`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <h2>How it began</h2>
  <p>The driver, Mohan Lal, once read <cite>The Jungle Book</cite> to his daughter.</p>
  <blockquote>
    <p>The next day she asked for another book, and then another.</p>
  </blockquote>
  <h2>Numbers</h2>
  <p>The bus carries <strong>1,200 books</strong> in 14 m<sup>2</sup>.</p>
  <p>Members: <del>800</del> <ins>950</ins></p>
  <hr>
  <p>An <abbr title="Non-Governmental Organisation">NGO</abbr> pays for the fuel.</p>
  <!-- Step 8: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>The library on wheels\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>The library on wheels\\u003c/h1>\\n  \\u003cp>\\u003csmall>By Sana Khan, \\u003ctime datetime=\\"2026-10-04\\">4 October 2026\\u003c/time>\\u003c/small>\\u003c/p>\\n  \\u003cp>A blue bus full of books visits twelve villages near Kota \\u003cem>every week\\u003c/em>.\\u003c/p>\\n  \\u003ch2>How it began\\u003c/h2>\\n  \\u003cp>The driver, Mohan Lal, once read \\u003ccite>The Jungle Book\\u003c/cite> to his daughter.\\u003c/p>\\n  \\u003cblockquote>\\n    \\u003cp>The next day she asked for another book, and then another.\\u003c/p>\\n  \\u003c/blockquote>\\n  \\u003ch2>Numbers\\u003c/h2>\\n  \\u003cp>The bus carries \\u003cstrong>1,200 books\\u003c/strong> in 14 m\\u003csup>2\\u003c/sup>.\\u003c/p>\\n  \\u003cp>Members: \\u003cdel>800\\u003c/del> \\u003cins>950\\u003c/ins>\\u003c/p>\\n  \\u003chr>\\n  \\u003cp>An \\u003cabbr title=\\"Non-Governmental Organisation\\">NGO\\u003c/abbr> pays for the fuel.\\u003c/p>\\n  \\u003caddress>City News\\u003cbr>\\u003ca href=\\"mailto:news@example.com\\">news@example.com\\u003c/a>\\u003c/address>\\n  \\u003cp>&copy; 2026 City News\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The library on wheels</title>
</head>
<body>
  <h1>The library on wheels</h1>
  <p><small>By Sana Khan, <time datetime="2026-10-04">4 October 2026</time></small></p>
  <p>A blue bus full of books visits twelve villages near Kota <em>every week</em>.</p>
  <h2>How it began</h2>
  <p>The driver, Mohan Lal, once read <cite>The Jungle Book</cite> to his daughter.</p>
  <blockquote>
    <p>The next day she asked for another book, and then another.</p>
  </blockquote>
  <h2>Numbers</h2>
  <p>The bus carries <strong>1,200 books</strong> in 14 m<sup>2</sup>.</p>
  <p>Members: <del>800</del> <ins>950</ins></p>
  <hr>
  <p>An <abbr title="Non-Governmental Organisation">NGO</abbr> pays for the fuel.</p>
  <address>City News<br><a href="mailto:news@example.com">news@example.com</a></address>
  <p>&copy; 2026 City News</p>
</body>
</html>` } },
    { exercise: { task: { en: 'Write your own short article from nothing about anything in your town. Use a complete page frame, one `h1`, two `h2`, and each of these at least once: `strong`, `em`, `time` with `datetime`, `blockquote` or `q`, `abbr` with `title`, `sup` or `sub`, `address`.', hi: 'Apne sheher ki kisi bhi cheez par chhota article shuru se likho. Poora dhaancha, ek `h1`, do `h2`, aur ye sab kam se kam ek baar: `strong`, `em`, `datetime` wala `time`, `blockquote` ya `q`, `title` wala `abbr`, `sup` ya `sub`, `address`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck([["src:/^\\\\s*\\u003c!doctype html>/i","The first line should be \\u003c!DOCTYPE html>","Pehli line \\u003c!DOCTYPE html> honi chahiye"],"html[lang]","head meta[charset]",["js:doc.title.trim().length > 1","Write a text in \\u003ctitle>.","\\u003ctitle> mein text likho."],"h1*1","h2*2+","strong","em","time[datetime]","blockquote, q","abbr[title]","sup, sub","address"]);', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Our new park</title>
</head>
<body>
  <h1>Our new park</h1>
  <p>The park opens on <time datetime="2026-12-30">30 December</time>. Entry is <strong>free</strong>.</p>
  <h2>What is there</h2>
  <p>A lake of 900 m<sup>2</sup>, and <em>real</em> ducks.</p>
  <h2>Who built it</h2>
  <p>The <abbr title="Town Garden Club">TGC</abbr> says: <q>please don't feed the ducks</q>.</p>
  <address>Garden Office, Lake Road</address>
</body>
</html>` } },
  ],
};
