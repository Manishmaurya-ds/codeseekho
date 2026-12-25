export default {
  id: 'web-dashboard',
  title: { en: 'Site 8: a dashboard', hi: 'Site 8: dashboard' },
  blocks: [
    { en: 'Offices love dashboards: numbers at a glance, a chart, a table. You build one for a school, with a chart made of SVG by a script.', hi: 'Offices ko dashboard pasand hai: ek nazar mein numbers, chart, table. Tum school ka banaoge, SVG chart script se.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** The numbers: a `section` with the class `tiles` and three `div`. In each a `span` with the name and a `strong` with the value: `Students` `842`, `Present today` `791`, `New books` `56`.', hi: '**Step 1.** Numbers: class `tiles` wala `section`, teen `div`. Har ek mein naam ka `span` aur value ka `strong`: `Students` `842`, `Present today` `791`, `New books` `56`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
  </style>
</head>
<body>
  <main>
    <!-- Step 1: write here -->
  </main>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>School dashboard\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cmain>\\n    \\u003csection class=\\"tiles\\">\\n      \\u003cdiv>\\u003cspan>Students\\u003c/span>\\u003cstrong>842\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>Present today\\u003c/span>\\u003cstrong>791\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>New books\\u003c/span>\\u003cstrong>56\\u003c/strong>\\u003c/div>\\n    \\u003c/section>\\n  \\u003c/main>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
  </main>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** `main`: at most 960 pixels, `margin: 0 auto`, 20 pixels of padding, a grid with 16 pixels of gap. `.tiles`: a grid with columns that fit by themselves (at least 150 pixels), gap 16 pixels. `.tiles div`: background `white`, 20 pixels of padding, corners 16 pixels. `.tiles strong`: a block, 34 pixels.', hi: '**Step 2.** `main`: max 960 pixel, `margin: 0 auto`, padding 20 pixel, 16 pixel gap ka grid. `.tiles`: khud fit columns (kam se kam 150 pixel), gap 16. `.tiles div`: background `white`, padding 20, kone 16 pixel. `.tiles strong`: block, 34 pixel.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    /* Step 2: write here */
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
  </main>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>School dashboard\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }\\n    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }\\n    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }\\n    .tiles div { background: white; padding: 20px; border-radius: 16px; }\\n    .tiles strong { display: block; font-size: 34px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cmain>\\n    \\u003csection class=\\"tiles\\">\\n      \\u003cdiv>\\u003cspan>Students\\u003c/span>\\u003cstrong>842\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>Present today\\u003c/span>\\u003cstrong>791\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>New books\\u003c/span>\\u003cstrong>56\\u003c/strong>\\u003c/div>\\n    \\u003c/section>\\n  \\u003c/main>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
  </main>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** The chart: a `section` with the class `panel`, the `h2` `Present this week` and an empty `svg` with the id `chart`, the `viewBox` `0 0 300 120`, `role="img"` and the label `Bar chart of the week`.', hi: '**Step 3.** Chart: class `panel` wala `section`, `h2` `Present this week`, aur khaali `svg`: id `chart`, `viewBox` `0 0 300 120`, `role="img"`, label `Bar chart of the week`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <!-- Step 3: write here -->
  </main>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>School dashboard\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }\\n    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }\\n    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }\\n    .tiles div { background: white; padding: 20px; border-radius: 16px; }\\n    .tiles strong { display: block; font-size: 34px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cmain>\\n    \\u003csection class=\\"tiles\\">\\n      \\u003cdiv>\\u003cspan>Students\\u003c/span>\\u003cstrong>842\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>Present today\\u003c/span>\\u003cstrong>791\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>New books\\u003c/span>\\u003cstrong>56\\u003c/strong>\\u003c/div>\\n    \\u003c/section>\\n    \\u003csection class=\\"panel\\">\\n      \\u003ch2>Present this week\\u003c/h2>\\n      \\u003csvg id=\\"chart\\" viewBox=\\"0 0 300 120\\" role=\\"img\\" aria-label=\\"Bar chart of the week\\">\\u003c/svg>\\n    \\u003c/section>\\n  \\u003c/main>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <section class="panel">
      <h2>Present this week</h2>
      <svg id="chart" viewBox="0 0 300 120" role="img" aria-label="Bar chart of the week"></svg>
    </section>
  </main>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** `.panel`: background `white`, 20 pixels of padding, corners 16 pixels. `h2`: 18 pixels, `margin-top` 0. `#chart`: 100% wide, `fill: #3b5bdb`.', hi: '**Step 4.** `.panel`: background `white`, padding 20, kone 16 pixel. `h2`: 18 pixel, `margin-top` 0. `#chart`: 100% chauda, `fill: #3b5bdb`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
    /* Step 4: write here */
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <section class="panel">
      <h2>Present this week</h2>
      <svg id="chart" viewBox="0 0 300 120" role="img" aria-label="Bar chart of the week"></svg>
    </section>
  </main>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>School dashboard\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }\\n    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }\\n    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }\\n    .tiles div { background: white; padding: 20px; border-radius: 16px; }\\n    .tiles strong { display: block; font-size: 34px; }\\n    .panel { background: white; padding: 20px; border-radius: 16px; }\\n    h2 { font-size: 18px; margin-top: 0; }\\n    #chart { width: 100%; fill: #3b5bdb; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cmain>\\n    \\u003csection class=\\"tiles\\">\\n      \\u003cdiv>\\u003cspan>Students\\u003c/span>\\u003cstrong>842\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>Present today\\u003c/span>\\u003cstrong>791\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>New books\\u003c/span>\\u003cstrong>56\\u003c/strong>\\u003c/div>\\n    \\u003c/section>\\n    \\u003csection class=\\"panel\\">\\n      \\u003ch2>Present this week\\u003c/h2>\\n      \\u003csvg id=\\"chart\\" viewBox=\\"0 0 300 120\\" role=\\"img\\" aria-label=\\"Bar chart of the week\\">\\u003c/svg>\\n    \\u003c/section>\\n  \\u003c/main>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
    .panel { background: white; padding: 20px; border-radius: 16px; }
    h2 { font-size: 18px; margin-top: 0; }
    #chart { width: 100%; fill: #3b5bdb; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <section class="panel">
      <h2>Present this week</h2>
      <svg id="chart" viewBox="0 0 300 120" role="img" aria-label="Bar chart of the week"></svg>
    </section>
  </main>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** The table: a `section` with the class `panel`, the `h2` `Classes`, an input with the id `seek` and `placeholder` and `aria-label` `Search`, and a `table` with a `thead` (`Class`, `Teacher`) and an empty `tbody` with the id `rows`.', hi: '**Step 5.** Table: class `panel` wala `section`, `h2` `Classes`, id `seek` wala input (`placeholder` aur `aria-label` `Search`), aur `table`: `thead` (`Class`, `Teacher`), id `rows` wala khaali `tbody`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
    .panel { background: white; padding: 20px; border-radius: 16px; }
    h2 { font-size: 18px; margin-top: 0; }
    #chart { width: 100%; fill: #3b5bdb; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <section class="panel">
      <h2>Present this week</h2>
      <svg id="chart" viewBox="0 0 300 120" role="img" aria-label="Bar chart of the week"></svg>
    </section>
    <!-- Step 5: write here -->
  </main>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>School dashboard\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }\\n    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }\\n    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }\\n    .tiles div { background: white; padding: 20px; border-radius: 16px; }\\n    .tiles strong { display: block; font-size: 34px; }\\n    .panel { background: white; padding: 20px; border-radius: 16px; }\\n    h2 { font-size: 18px; margin-top: 0; }\\n    #chart { width: 100%; fill: #3b5bdb; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cmain>\\n    \\u003csection class=\\"tiles\\">\\n      \\u003cdiv>\\u003cspan>Students\\u003c/span>\\u003cstrong>842\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>Present today\\u003c/span>\\u003cstrong>791\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>New books\\u003c/span>\\u003cstrong>56\\u003c/strong>\\u003c/div>\\n    \\u003c/section>\\n    \\u003csection class=\\"panel\\">\\n      \\u003ch2>Present this week\\u003c/h2>\\n      \\u003csvg id=\\"chart\\" viewBox=\\"0 0 300 120\\" role=\\"img\\" aria-label=\\"Bar chart of the week\\">\\u003c/svg>\\n    \\u003c/section>\\n    \\u003csection class=\\"panel\\">\\n      \\u003ch2>Classes\\u003c/h2>\\n      \\u003cinput id=\\"seek\\" placeholder=\\"Search\\" aria-label=\\"Search\\">\\n      \\u003ctable>\\n        \\u003cthead>\\u003ctr>\\u003cth>Class\\u003c/th>\\u003cth>Teacher\\u003c/th>\\u003c/tr>\\u003c/thead>\\n        \\u003ctbody id=\\"rows\\">\\u003c/tbody>\\n      \\u003c/table>\\n    \\u003c/section>\\n  \\u003c/main>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
    .panel { background: white; padding: 20px; border-radius: 16px; }
    h2 { font-size: 18px; margin-top: 0; }
    #chart { width: 100%; fill: #3b5bdb; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <section class="panel">
      <h2>Present this week</h2>
      <svg id="chart" viewBox="0 0 300 120" role="img" aria-label="Bar chart of the week"></svg>
    </section>
    <section class="panel">
      <h2>Classes</h2>
      <input id="seek" placeholder="Search" aria-label="Search">
      <table>
        <thead><tr><th>Class</th><th>Teacher</th></tr></thead>
        <tbody id="rows"></tbody>
      </table>
    </section>
  </main>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** `table`: 100% wide, single lines. `th` and `td`: text on the left, 12 and 0 pixels of padding (`12px 0`), a line below `1px solid #e3e7ef`. `#seek`: 100% wide, 10 pixels of padding, border `1px solid #cfd6e4`, corners 10 pixels.', hi: '**Step 6.** `table`: 100% chaudi, single lines. `th` aur `td`: text left, padding `12px 0`, neeche line `1px solid #e3e7ef`. `#seek`: 100% chauda, padding 10, border `1px solid #cfd6e4`, kone 10 pixel.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
    .panel { background: white; padding: 20px; border-radius: 16px; }
    h2 { font-size: 18px; margin-top: 0; }
    #chart { width: 100%; fill: #3b5bdb; }
    /* Step 6: write here */
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <section class="panel">
      <h2>Present this week</h2>
      <svg id="chart" viewBox="0 0 300 120" role="img" aria-label="Bar chart of the week"></svg>
    </section>
    <section class="panel">
      <h2>Classes</h2>
      <input id="seek" placeholder="Search" aria-label="Search">
      <table>
        <thead><tr><th>Class</th><th>Teacher</th></tr></thead>
        <tbody id="rows"></tbody>
      </table>
    </section>
  </main>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>School dashboard\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }\\n    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }\\n    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }\\n    .tiles div { background: white; padding: 20px; border-radius: 16px; }\\n    .tiles strong { display: block; font-size: 34px; }\\n    .panel { background: white; padding: 20px; border-radius: 16px; }\\n    h2 { font-size: 18px; margin-top: 0; }\\n    #chart { width: 100%; fill: #3b5bdb; }\\n    table { width: 100%; border-collapse: collapse; }\\n    th, td { text-align: left; padding: 12px 0; border-bottom: 1px solid #e3e7ef; }\\n    #seek { width: 100%; padding: 10px; border: 1px solid #cfd6e4; border-radius: 10px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cmain>\\n    \\u003csection class=\\"tiles\\">\\n      \\u003cdiv>\\u003cspan>Students\\u003c/span>\\u003cstrong>842\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>Present today\\u003c/span>\\u003cstrong>791\\u003c/strong>\\u003c/div>\\n      \\u003cdiv>\\u003cspan>New books\\u003c/span>\\u003cstrong>56\\u003c/strong>\\u003c/div>\\n    \\u003c/section>\\n    \\u003csection class=\\"panel\\">\\n      \\u003ch2>Present this week\\u003c/h2>\\n      \\u003csvg id=\\"chart\\" viewBox=\\"0 0 300 120\\" role=\\"img\\" aria-label=\\"Bar chart of the week\\">\\u003c/svg>\\n    \\u003c/section>\\n    \\u003csection class=\\"panel\\">\\n      \\u003ch2>Classes\\u003c/h2>\\n      \\u003cinput id=\\"seek\\" placeholder=\\"Search\\" aria-label=\\"Search\\">\\n      \\u003ctable>\\n        \\u003cthead>\\u003ctr>\\u003cth>Class\\u003c/th>\\u003cth>Teacher\\u003c/th>\\u003c/tr>\\u003c/thead>\\n        \\u003ctbody id=\\"rows\\">\\u003c/tbody>\\n      \\u003c/table>\\n    \\u003c/section>\\n  \\u003c/main>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
    .panel { background: white; padding: 20px; border-radius: 16px; }
    h2 { font-size: 18px; margin-top: 0; }
    #chart { width: 100%; fill: #3b5bdb; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 12px 0; border-bottom: 1px solid #e3e7ef; }
    #seek { width: 100%; padding: 10px; border: 1px solid #cfd6e4; border-radius: 10px; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <section class="panel">
      <h2>Present this week</h2>
      <svg id="chart" viewBox="0 0 300 120" role="img" aria-label="Bar chart of the week"></svg>
    </section>
    <section class="panel">
      <h2>Classes</h2>
      <input id="seek" placeholder="Search" aria-label="Search">
      <table>
        <thead><tr><th>Class</th><th>Teacher</th></tr></thead>
        <tbody id="rows"></tbody>
      </table>
    </section>
  </main>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** Script for the chart: `const week = [80, 95, 70, 100, 60];` becomes five `rect`: `x` is 10 + number × 58 (first number 0), `width` 40, `height` is the value, `y` is 110 minus the value, `rx` 6. Write them into `chart.innerHTML`.', hi: '**Step 7.** Chart ki script: `const week = [80, 95, 70, 100, 60];` se paanch `rect`: `x` = 10 + number × 58 (pehla number 0), `width` 40, `height` value, `y` = 110 minus value, `rx` 6. `chart.innerHTML` mein likho.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
    .panel { background: white; padding: 20px; border-radius: 16px; }
    h2 { font-size: 18px; margin-top: 0; }
    #chart { width: 100%; fill: #3b5bdb; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 12px 0; border-bottom: 1px solid #e3e7ef; }
    #seek { width: 100%; padding: 10px; border: 1px solid #cfd6e4; border-radius: 10px; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <section class="panel">
      <h2>Present this week</h2>
      <svg id="chart" viewBox="0 0 300 120" role="img" aria-label="Bar chart of the week"></svg>
    </section>
    <section class="panel">
      <h2>Classes</h2>
      <input id="seek" placeholder="Search" aria-label="Search">
      <table>
        <thead><tr><th>Class</th><th>Teacher</th></tr></thead>
        <tbody id="rows"></tbody>
      </table>
    </section>
  </main>
  <script>
    // Step 7: write here
  </script>
</body>
</html>`, test: `return ck([["js:$$('#chart rect').length === 5","There should be five bars.","Paanch bars hon."],["js:$$('#chart rect').every((r, i) => +r.getAttribute('height') === [80, 95, 70, 100, 60][i] && +r.getAttribute('y') === 110 - [80, 95, 70, 100, 60][i] && +r.getAttribute('x') === 10 + i * 58 && +r.getAttribute('width') === 40)","Check x, y, width and height of the bars.","Bars ke x, y, width aur height check karo."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
    .panel { background: white; padding: 20px; border-radius: 16px; }
    h2 { font-size: 18px; margin-top: 0; }
    #chart { width: 100%; fill: #3b5bdb; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 12px 0; border-bottom: 1px solid #e3e7ef; }
    #seek { width: 100%; padding: 10px; border: 1px solid #cfd6e4; border-radius: 10px; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <section class="panel">
      <h2>Present this week</h2>
      <svg id="chart" viewBox="0 0 300 120" role="img" aria-label="Bar chart of the week"></svg>
    </section>
    <section class="panel">
      <h2>Classes</h2>
      <input id="seek" placeholder="Search" aria-label="Search">
      <table>
        <thead><tr><th>Class</th><th>Teacher</th></tr></thead>
        <tbody id="rows"></tbody>
      </table>
    </section>
  </main>
  <script>
    const week = [80, 95, 70, 100, 60];
    chart.innerHTML = week.map((v, i) =>
      \`<rect x="\${10 + i * 58}" y="\${110 - v}" width="40" height="\${v}" rx="6" />\`).join('');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: `**Step 8.** Script for the table: \`const list = [['8 A', 'Ms. Rao'], ['8 B', 'Mr. Khan'], ['9 A', 'Ms. Das']];\`. A function \`show()\` writes only the rows that contain the text of \`seek\` (big or small letters don't matter). It runs at the start and with every input.`, hi: `**Step 8.** Table ki script: \`const list = [['8 A', 'Ms. Rao'], ['8 B', 'Mr. Khan'], ['9 A', 'Ms. Das']];\`. Function \`show()\` sirf woh rows likhe jinme \`seek\` ka text ho (bade-chhote akshar se farq nahi). Shuru mein aur har input par chale.` }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
    .panel { background: white; padding: 20px; border-radius: 16px; }
    h2 { font-size: 18px; margin-top: 0; }
    #chart { width: 100%; fill: #3b5bdb; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 12px 0; border-bottom: 1px solid #e3e7ef; }
    #seek { width: 100%; padding: 10px; border: 1px solid #cfd6e4; border-radius: 10px; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <section class="panel">
      <h2>Present this week</h2>
      <svg id="chart" viewBox="0 0 300 120" role="img" aria-label="Bar chart of the week"></svg>
    </section>
    <section class="panel">
      <h2>Classes</h2>
      <input id="seek" placeholder="Search" aria-label="Search">
      <table>
        <thead><tr><th>Class</th><th>Teacher</th></tr></thead>
        <tbody id="rows"></tbody>
      </table>
    </section>
  </main>
  <script>
    const week = [80, 95, 70, 100, 60];
    chart.innerHTML = week.map((v, i) =>
      \`<rect x="\${10 + i * 58}" y="\${110 - v}" width="40" height="\${v}" rx="6" />\`).join('');
    // Step 8: write here
  </script>
</body>
</html>`, test: `return ck([["js:$$('#rows tr').length === 3","At the start all three classes are shown.","Shuru mein teeno classes dikhein."],["js:($('#seek').value = 'KHAN', $('#seek').dispatchEvent(new Event('input', { bubbles: true })), $$('#rows tr').length === 1 && $('#rows').textContent.includes('8 B'))","Searching for KHAN should leave only 8 B.","KHAN dhoondhne par sirf 8 B rahe."],["js:($('#seek').value = '8', $('#seek').dispatchEvent(new Event('input', { bubbles: true })), $$('#rows tr').length === 2)","Searching for 8 should leave two rows.","8 dhoondhne par do rows rahein."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>School dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f2f4f8; color: #1a2233; font-family: system-ui, sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 20px; display: grid; gap: 16px; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
    .tiles div { background: white; padding: 20px; border-radius: 16px; }
    .tiles strong { display: block; font-size: 34px; }
    .panel { background: white; padding: 20px; border-radius: 16px; }
    h2 { font-size: 18px; margin-top: 0; }
    #chart { width: 100%; fill: #3b5bdb; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 12px 0; border-bottom: 1px solid #e3e7ef; }
    #seek { width: 100%; padding: 10px; border: 1px solid #cfd6e4; border-radius: 10px; }
  </style>
</head>
<body>
  <main>
    <section class="tiles">
      <div><span>Students</span><strong>842</strong></div>
      <div><span>Present today</span><strong>791</strong></div>
      <div><span>New books</span><strong>56</strong></div>
    </section>
    <section class="panel">
      <h2>Present this week</h2>
      <svg id="chart" viewBox="0 0 300 120" role="img" aria-label="Bar chart of the week"></svg>
    </section>
    <section class="panel">
      <h2>Classes</h2>
      <input id="seek" placeholder="Search" aria-label="Search">
      <table>
        <thead><tr><th>Class</th><th>Teacher</th></tr></thead>
        <tbody id="rows"></tbody>
      </table>
    </section>
  </main>
  <script>
    const week = [80, 95, 70, 100, 60];
    chart.innerHTML = week.map((v, i) =>
      \`<rect x="\${10 + i * 58}" y="\${110 - v}" width="40" height="\${v}" rx="6" />\`).join('');
    const list = [['8 A', 'Ms. Rao'], ['8 B', 'Mr. Khan'], ['9 A', 'Ms. Das']];
    function show() {
      const word = seek.value.toLowerCase();
      rows.innerHTML = list
        .filter((r) => r.join(' ').toLowerCase().includes(word))
        .map((r) => \`<tr><td>\${r[0]}</td><td>\${r[1]}</td></tr>\`).join('');
    }
    seek.oninput = show;
    show();
  </script>
</body>
</html>` } },
    { exercise: { task: { en: 'Colour a tile by its value: finish the script so that each `strong` with a number below 50 becomes `crimson`, and all others `seagreen`.', hi: 'Value se tile rango: script poora karo ki 50 se kam number wala `strong` `crimson` ho, baaki `seagreen`.' }, starter: `<p>Maths <strong>72</strong></p>
<p>Physics <strong>41</strong></p>
<p>Art <strong>95</strong></p>
<script>

</script>`, test: `return ck([["js:$$('strong').map((s) => getComputedStyle(s).color).join('|') === 'rgb(46, 139, 87)|rgb(220, 20, 60)|rgb(46, 139, 87)'","72 and 95 seagreen, 41 crimson.","72 aur 95 seagreen, 41 crimson."]]);`, solution: `<p>Maths <strong>72</strong></p>
<p>Physics <strong>41</strong></p>
<p>Art <strong>95</strong></p>
<script>
  document.querySelectorAll('strong').forEach((s) => {
    s.style.color = Number(s.textContent) < 50 ? 'crimson' : 'seagreen';
  });
</script>` } },
  ],
};
