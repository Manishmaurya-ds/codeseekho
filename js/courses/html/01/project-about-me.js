export default {
  id: 'project-about-me',
  title: { en: 'Project: a page about me', hi: 'Project: mere baare mein page' },
  blocks: [
    { en: 'Now you build a complete page, step by step. Each step starts with the finished work of the step before, so you can always continue. At the end you have a small page about a person that you can change and call your own.', hi: 'Ab tum step by step ek poora page banaoge. Har step pichhle step ke taiyaar kaam se shuru hota hai, isliye tum hamesha aage badh sakte ho. Aakhir mein tumhare paas ek insaan ke baare mein chhota page hoga, jise badalkar apna bana sakte ho.' },
    { title: { en: 'This is what we build', hi: 'Hum ye banayenge' }, code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
  <hr>
  <h2>What I like</h2>
  <p>Badminton, old Hindi songs and <em>very</em> strong tea.</p>
  <h2>My favourite place</h2>
  <p title="A big lake in Bhopal">The Upper Lake in the evening.</p>
  <h2>Contact</h2>
  <p>Asha Verma<br>Bhopal<br>Madhya Pradesh</p>
  <p><a href="mailto:asha@example.com">Write me a mail</a></p>
</body>
</html>` },
    { how: { en: `1. The frame is the same as always: doctype, \`html\`, \`head\`, \`body\`.
2. One \`h1\` with the name, then three parts with \`h2\`.
3. The link starts with \`mailto:\`, so it opens the mail app.`, hi: `1. Dhaancha hamesha wala: doctype, \`html\`, \`head\`, \`body\`.
2. Naam ka ek \`h1\`, phir \`h2\` wale teen hisse.
3. Link \`mailto:\` se shuru hota hai, isliye mail app khulta hai.` } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Fill the head: charset `utf-8`, the viewport line (`width=device-width, initial-scale=1`) and the title `Asha Verma`.', hi: '**Step 1.** Head bharo: charset `utf-8`, viewport wali line (`width=device-width, initial-scale=1`) aur title `Asha Verma`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Step 1: write here -->
</head>
<body>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Asha Verma\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** Show the picture `pics/asha.svg` with the alternative text `Drawing of Asha` and the width `140`.', hi: '**Step 2.** Picture `pics/asha.svg` dikhao, alternative text `Drawing of Asha`, width `140`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <!-- Step 2: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Asha Verma\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cimg src=\\"pics/asha.svg\\" alt=\\"Drawing of Asha\\" width=\\"140\\">\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** Write the main heading `Asha Verma` and below it the paragraph `Student from Bhopal, learning to build websites.` with `Bhopal` in `strong`.', hi: '**Step 3.** Main heading `Asha Verma` likho aur neeche paragraph `Student from Bhopal, learning to build websites.` jisme `Bhopal` `strong` ho.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <!-- Step 3: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Asha Verma\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cimg src=\\"pics/asha.svg\\" alt=\\"Drawing of Asha\\" width=\\"140\\">\\n  \\u003ch1>Asha Verma\\u003c/h1>\\n  \\u003cp>Student from \\u003cstrong>Bhopal\\u003c/strong>, learning to build websites.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** Add a dividing line, the `h2` `What I like` and the paragraph `Badminton, old Hindi songs and very strong tea.` with `very` in `em`.', hi: '**Step 4.** Baantne wali line, `h2` `What I like` aur paragraph `Badminton, old Hindi songs and very strong tea.` jodo, `very` `em` mein.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
  <!-- Step 4: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Asha Verma\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cimg src=\\"pics/asha.svg\\" alt=\\"Drawing of Asha\\" width=\\"140\\">\\n  \\u003ch1>Asha Verma\\u003c/h1>\\n  \\u003cp>Student from \\u003cstrong>Bhopal\\u003c/strong>, learning to build websites.\\u003c/p>\\n  \\u003chr>\\n  \\u003ch2>What I like\\u003c/h2>\\n  \\u003cp>Badminton, old Hindi songs and \\u003cem>very\\u003c/em> strong tea.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
  <hr>
  <h2>What I like</h2>
  <p>Badminton, old Hindi songs and <em>very</em> strong tea.</p>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** Add the `h2` `My favourite place` and the paragraph `The Upper Lake in the evening.` with the title `A big lake in Bhopal`.', hi: '**Step 5.** `h2` `My favourite place` aur paragraph `The Upper Lake in the evening.` jodo, jiska title `A big lake in Bhopal` ho.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
  <hr>
  <h2>What I like</h2>
  <p>Badminton, old Hindi songs and <em>very</em> strong tea.</p>
  <!-- Step 5: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Asha Verma\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cimg src=\\"pics/asha.svg\\" alt=\\"Drawing of Asha\\" width=\\"140\\">\\n  \\u003ch1>Asha Verma\\u003c/h1>\\n  \\u003cp>Student from \\u003cstrong>Bhopal\\u003c/strong>, learning to build websites.\\u003c/p>\\n  \\u003chr>\\n  \\u003ch2>What I like\\u003c/h2>\\n  \\u003cp>Badminton, old Hindi songs and \\u003cem>very\\u003c/em> strong tea.\\u003c/p>\\n  \\u003ch2>My favourite place\\u003c/h2>\\n  \\u003cp title=\\"A big lake in Bhopal\\">The Upper Lake in the evening.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
  <hr>
  <h2>What I like</h2>
  <p>Badminton, old Hindi songs and <em>very</em> strong tea.</p>
  <h2>My favourite place</h2>
  <p title="A big lake in Bhopal">The Upper Lake in the evening.</p>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** Add the `h2` `Contact` and a paragraph with three lines: `Asha Verma`, `Bhopal`, `Madhya Pradesh`.', hi: '**Step 6.** `h2` `Contact` aur teen lines wala paragraph jodo: `Asha Verma`, `Bhopal`, `Madhya Pradesh`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
  <hr>
  <h2>What I like</h2>
  <p>Badminton, old Hindi songs and <em>very</em> strong tea.</p>
  <h2>My favourite place</h2>
  <p title="A big lake in Bhopal">The Upper Lake in the evening.</p>
  <!-- Step 6: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Asha Verma\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cimg src=\\"pics/asha.svg\\" alt=\\"Drawing of Asha\\" width=\\"140\\">\\n  \\u003ch1>Asha Verma\\u003c/h1>\\n  \\u003cp>Student from \\u003cstrong>Bhopal\\u003c/strong>, learning to build websites.\\u003c/p>\\n  \\u003chr>\\n  \\u003ch2>What I like\\u003c/h2>\\n  \\u003cp>Badminton, old Hindi songs and \\u003cem>very\\u003c/em> strong tea.\\u003c/p>\\n  \\u003ch2>My favourite place\\u003c/h2>\\n  \\u003cp title=\\"A big lake in Bhopal\\">The Upper Lake in the evening.\\u003c/p>\\n  \\u003ch2>Contact\\u003c/h2>\\n  \\u003cp>Asha Verma\\u003cbr>Bhopal\\u003cbr>Madhya Pradesh\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
  <hr>
  <h2>What I like</h2>
  <p>Badminton, old Hindi songs and <em>very</em> strong tea.</p>
  <h2>My favourite place</h2>
  <p title="A big lake in Bhopal">The Upper Lake in the evening.</p>
  <h2>Contact</h2>
  <p>Asha Verma<br>Bhopal<br>Madhya Pradesh</p>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** Add a paragraph with a link `Write me a mail` to `mailto:asha@example.com`.', hi: '**Step 7.** Ek paragraph jodo jisme `Write me a mail` link ho, address `mailto:asha@example.com`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
  <hr>
  <h2>What I like</h2>
  <p>Badminton, old Hindi songs and <em>very</em> strong tea.</p>
  <h2>My favourite place</h2>
  <p title="A big lake in Bhopal">The Upper Lake in the evening.</p>
  <h2>Contact</h2>
  <p>Asha Verma<br>Bhopal<br>Madhya Pradesh</p>
  <!-- Step 7: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Asha Verma\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cimg src=\\"pics/asha.svg\\" alt=\\"Drawing of Asha\\" width=\\"140\\">\\n  \\u003ch1>Asha Verma\\u003c/h1>\\n  \\u003cp>Student from \\u003cstrong>Bhopal\\u003c/strong>, learning to build websites.\\u003c/p>\\n  \\u003chr>\\n  \\u003ch2>What I like\\u003c/h2>\\n  \\u003cp>Badminton, old Hindi songs and \\u003cem>very\\u003c/em> strong tea.\\u003c/p>\\n  \\u003ch2>My favourite place\\u003c/h2>\\n  \\u003cp title=\\"A big lake in Bhopal\\">The Upper Lake in the evening.\\u003c/p>\\n  \\u003ch2>Contact\\u003c/h2>\\n  \\u003cp>Asha Verma\\u003cbr>Bhopal\\u003cbr>Madhya Pradesh\\u003c/p>\\n  \\u003cp>\\u003ca href=\\"mailto:asha@example.com\\">Write me a mail\\u003c/a>\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
  <hr>
  <h2>What I like</h2>
  <p>Badminton, old Hindi songs and <em>very</em> strong tea.</p>
  <h2>My favourite place</h2>
  <p title="A big lake in Bhopal">The Upper Lake in the evening.</p>
  <h2>Contact</h2>
  <p>Asha Verma<br>Bhopal<br>Madhya Pradesh</p>
  <p><a href="mailto:asha@example.com">Write me a mail</a></p>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** Last step: write the comment `end of the page` as the last thing in the body.', hi: '**Step 8.** Aakhri step: body ki aakhri cheez comment `end of the page` likho.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
  <hr>
  <h2>What I like</h2>
  <p>Badminton, old Hindi songs and <em>very</em> strong tea.</p>
  <h2>My favourite place</h2>
  <p title="A big lake in Bhopal">The Upper Lake in the evening.</p>
  <h2>Contact</h2>
  <p>Asha Verma<br>Bhopal<br>Madhya Pradesh</p>
  <p><a href="mailto:asha@example.com">Write me a mail</a></p>
  <!-- Step 8: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Asha Verma\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cimg src=\\"pics/asha.svg\\" alt=\\"Drawing of Asha\\" width=\\"140\\">\\n  \\u003ch1>Asha Verma\\u003c/h1>\\n  \\u003cp>Student from \\u003cstrong>Bhopal\\u003c/strong>, learning to build websites.\\u003c/p>\\n  \\u003chr>\\n  \\u003ch2>What I like\\u003c/h2>\\n  \\u003cp>Badminton, old Hindi songs and \\u003cem>very\\u003c/em> strong tea.\\u003c/p>\\n  \\u003ch2>My favourite place\\u003c/h2>\\n  \\u003cp title=\\"A big lake in Bhopal\\">The Upper Lake in the evening.\\u003c/p>\\n  \\u003ch2>Contact\\u003c/h2>\\n  \\u003cp>Asha Verma\\u003cbr>Bhopal\\u003cbr>Madhya Pradesh\\u003c/p>\\n  \\u003cp>\\u003ca href=\\"mailto:asha@example.com\\">Write me a mail\\u003c/a>\\u003c/p>\\n  \\u003c!-- end of the page -->\\n\\u003c/body>\\n\\u003c/html>") && ck([["src:/\\u003c!--\\\\s*end of the page\\\\s*-->\\\\s*\\u003c\\\\/body>/i","Write \\u003c!-- end of the page --> right before \\u003c/body>.","\\u003c/body> se theek pehle \\u003c!-- end of the page --> likho."]]);', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha Verma</title>
</head>
<body>
  <img src="pics/asha.svg" alt="Drawing of Asha" width="140">
  <h1>Asha Verma</h1>
  <p>Student from <strong>Bhopal</strong>, learning to build websites.</p>
  <hr>
  <h2>What I like</h2>
  <p>Badminton, old Hindi songs and <em>very</em> strong tea.</p>
  <h2>My favourite place</h2>
  <p title="A big lake in Bhopal">The Upper Lake in the evening.</p>
  <h2>Contact</h2>
  <p>Asha Verma<br>Bhopal<br>Madhya Pradesh</p>
  <p><a href="mailto:asha@example.com">Write me a mail</a></p>
  <!-- end of the page -->
</body>
</html>` } },
    { h: { en: 'Now your own page', hi: 'Ab tumhara apna page' } },
    { exercise: { task: { en: 'Build the page about yourself (or a person you like) from nothing. It needs the complete frame, a title, one picture with `alt`, one `h1`, at least three `h2`, at least four paragraphs, a `strong`, an `em`, one `br` and one link.', hi: 'Apne (ya kisi pasand ke insaan ke) baare mein page bilkul shuru se banao. Poora dhaancha, title, `alt` wali ek picture, ek `h1`, kam se kam teen `h2`, kam se kam chaar paragraph, ek `strong`, ek `em`, ek `br` aur ek link chahiye.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck([["src:/^\\\\s*\\u003c!doctype html>/i","The first line should be \\u003c!DOCTYPE html>","Pehli line \\u003c!DOCTYPE html> honi chahiye"],"html[lang]","head meta[charset]","head meta[name=\\"viewport\\"]",["js:doc.title.trim().length > 1","Write a text in \\u003ctitle>.","\\u003ctitle> mein text likho."],"img[src][alt]","h1*1","h2*3+","p*4+","strong","em","br","a[href]"]);', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ravi's page</title>
</head>
<body>
  <img src="pics/ravi.svg" alt="Drawing of Ravi" width="140">
  <h1>Ravi Das</h1>
  <p>I repair <strong>bicycles</strong>.</p>
  <h2>My day</h2>
  <p>I open the shop at eight and close it <em>late</em>.</p>
  <h2>My bicycle</h2>
  <p>It is red and older than I am.</p>
  <h2>Contact</h2>
  <p>Ravi Das<br>Kolkata</p>
  <p><a href="mailto:ravi@example.com">Mail me</a></p>
</body>
</html>` } },
  ],
};
