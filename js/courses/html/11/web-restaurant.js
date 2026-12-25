export default {
  id: 'web-restaurant',
  title: { en: 'Site 4: a restaurant with a menu', hi: 'Site 4: menu wala restaurant' },
  blocks: [
    { en: 'Guests want four things: what is there to eat, what does it cost, where is it, how do I book. This page answers all four and switches between menus without any JavaScript.', hi: 'Guests ko chaar cheezein chahiye: kya khaana hai, kitne ka, kahan hai, booking kaise. Ye page chaaron batata hai aur bina JavaScript menus badalta hai.' },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** A `header` with the `h1` `Banyan Kitchen`, the paragraph `Karnataka food, cooked on fire` and the link `Reserve` to `tel:+918210000000`.', hi: '**Step 1.** `header` mein `h1` `Banyan Kitchen`, paragraph `Karnataka food, cooked on fire`, link `Reserve` jo `tel:+918210000000` par.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
  </style>
</head>
<body>
  <!-- Step 1: write here -->
  <section class="menu">
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Banyan Kitchen | Mysuru\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }\\n    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }\\n    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Banyan Kitchen\\u003c/h1>\\n    \\u003cp>Karnataka food, cooked on fire\\u003c/p>\\n    \\u003ca href=\\"tel:+918210000000\\">Reserve\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection class=\\"menu\\">\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** `header`: background `linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover`, text `white`, centred, 90 and 20 pixels of padding. `header a`: `inline-block`, border `1px solid white`, text `white`, 12 and 28 pixels of padding, no underline.', hi: '**Step 2.** `header`: background `linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover`, text `white`, beech, padding 90 aur 20 pixel. `header a`: `inline-block`, border `1px solid white`, text `white`, padding 12 aur 28 pixel, underline nahi.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    /* Step 2: write here */
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Banyan Kitchen | Mysuru\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }\\n    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }\\n    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }\\n    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }\\n    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Banyan Kitchen\\u003c/h1>\\n    \\u003cp>Karnataka food, cooked on fire\\u003c/p>\\n    \\u003ca href=\\"tel:+918210000000\\">Reserve\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection class=\\"menu\\">\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** The switch: two radio buttons with the name `tab` and the ids `lunch` (chosen) and `dinner`, each followed by its label `Lunch` and `Dinner` (with `for`). Order: input, label, input, label.', hi: '**Step 3.** Switch: name `tab` ke do radio, ids `lunch` (chuna) aur `dinner`, har ek ke baad uska label `Lunch` aur `Dinner` (`for` ke saath). Order: input, label, input, label.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <!-- Step 3: write here -->
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Banyan Kitchen | Mysuru\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }\\n    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }\\n    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }\\n    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }\\n    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Banyan Kitchen\\u003c/h1>\\n    \\u003cp>Karnataka food, cooked on fire\\u003c/p>\\n    \\u003ca href=\\"tel:+918210000000\\">Reserve\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection class=\\"menu\\">\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"lunch\\" checked>\\n    \\u003clabel for=\\"lunch\\">Lunch\\u003c/label>\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"dinner\\">\\n    \\u003clabel for=\\"dinner\\">Dinner\\u003c/label>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** Hide the circles and make the labels to tabs: `[name="tab"]` is `position: absolute` with `opacity: 0`. `label` is `inline-block`, 12 and 26 pixels of padding, `cursor: pointer`. `[name="tab"]:checked + label` has the line `border-bottom: 3px solid #b5452c`.', hi: '**Step 4.** Gole chhupao aur labels ko tabs banao: `[name="tab"]` `position: absolute`, `opacity: 0`. `label` `inline-block`, padding 12 aur 26 pixel, `cursor: pointer`. `[name="tab"]:checked + label` ko `border-bottom: 3px solid #b5452c`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    <!-- Step 4: write here -->
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Banyan Kitchen | Mysuru\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }\\n    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }\\n    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }\\n    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }\\n    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }\\n    [name=\\"tab\\"] { position: absolute; opacity: 0; }\\n    label { display: inline-block; padding: 12px 26px; cursor: pointer; }\\n    [name=\\"tab\\"]:checked + label { border-bottom: 3px solid #b5452c; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Banyan Kitchen\\u003c/h1>\\n    \\u003cp>Karnataka food, cooked on fire\\u003c/p>\\n    \\u003ca href=\\"tel:+918210000000\\">Reserve\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection class=\\"menu\\">\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"lunch\\" checked>\\n    \\u003clabel for=\\"lunch\\">Lunch\\u003c/label>\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"dinner\\">\\n    \\u003clabel for=\\"dinner\\">Dinner\\u003c/label>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    [name="tab"] { position: absolute; opacity: 0; }
    label { display: inline-block; padding: 12px 26px; cursor: pointer; }
    [name="tab"]:checked + label { border-bottom: 3px solid #b5452c; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** The lunch menu: a `ul` with the class `day` and two items. In each a `span` with the dish and a `b` with the price: `Bisi bele bath` `₹180`, `Neer dosa` `₹140`.', hi: '**Step 5.** Lunch menu: class `day` wali `ul`, do items. Har ek mein dish ka `span` aur daam ka `b`: `Bisi bele bath` `₹180`, `Neer dosa` `₹140`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    [name="tab"] { position: absolute; opacity: 0; }
    label { display: inline-block; padding: 12px 26px; cursor: pointer; }
    [name="tab"]:checked + label { border-bottom: 3px solid #b5452c; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
    <!-- Step 5: write here -->
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Banyan Kitchen | Mysuru\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }\\n    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }\\n    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }\\n    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }\\n    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }\\n    [name=\\"tab\\"] { position: absolute; opacity: 0; }\\n    label { display: inline-block; padding: 12px 26px; cursor: pointer; }\\n    [name=\\"tab\\"]:checked + label { border-bottom: 3px solid #b5452c; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Banyan Kitchen\\u003c/h1>\\n    \\u003cp>Karnataka food, cooked on fire\\u003c/p>\\n    \\u003ca href=\\"tel:+918210000000\\">Reserve\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection class=\\"menu\\">\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"lunch\\" checked>\\n    \\u003clabel for=\\"lunch\\">Lunch\\u003c/label>\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"dinner\\">\\n    \\u003clabel for=\\"dinner\\">Dinner\\u003c/label>\\n    \\u003cul class=\\"day\\">\\n      \\u003cli>\\u003cspan>Bisi bele bath\\u003c/span> \\u003cb>₹180\\u003c/b>\\u003c/li>\\n      \\u003cli>\\u003cspan>Neer dosa\\u003c/span> \\u003cb>₹140\\u003c/b>\\u003c/li>\\n    \\u003c/ul>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    [name="tab"] { position: absolute; opacity: 0; }
    label { display: inline-block; padding: 12px 26px; cursor: pointer; }
    [name="tab"]:checked + label { border-bottom: 3px solid #b5452c; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
    <ul class="day">
      <li><span>Bisi bele bath</span> <b>₹180</b></li>
      <li><span>Neer dosa</span> <b>₹140</b></li>
    </ul>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** `ul` has no bullets and no padding (`0`). `li` is a flex box with its parts at the edges, 14 pixels of padding above and below (0 at the sides) and a dotted line below: `1px dotted #b9a892`.', hi: '**Step 6.** `ul` bina bullets, padding `0`. `li` flex box, hisse kinaaron par, padding upar-neeche 14 pixel (side 0), neeche dotted line: `1px dotted #b9a892`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    [name="tab"] { position: absolute; opacity: 0; }
    label { display: inline-block; padding: 12px 26px; cursor: pointer; }
    [name="tab"]:checked + label { border-bottom: 3px solid #b5452c; }
    /* Step 6: write here */
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
    <ul class="day">
      <li><span>Bisi bele bath</span> <b>₹180</b></li>
      <li><span>Neer dosa</span> <b>₹140</b></li>
    </ul>
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Banyan Kitchen | Mysuru\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }\\n    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }\\n    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }\\n    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }\\n    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }\\n    [name=\\"tab\\"] { position: absolute; opacity: 0; }\\n    label { display: inline-block; padding: 12px 26px; cursor: pointer; }\\n    [name=\\"tab\\"]:checked + label { border-bottom: 3px solid #b5452c; }\\n    ul { list-style: none; padding: 0; }\\n    li { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px dotted #b9a892; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Banyan Kitchen\\u003c/h1>\\n    \\u003cp>Karnataka food, cooked on fire\\u003c/p>\\n    \\u003ca href=\\"tel:+918210000000\\">Reserve\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection class=\\"menu\\">\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"lunch\\" checked>\\n    \\u003clabel for=\\"lunch\\">Lunch\\u003c/label>\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"dinner\\">\\n    \\u003clabel for=\\"dinner\\">Dinner\\u003c/label>\\n    \\u003cul class=\\"day\\">\\n      \\u003cli>\\u003cspan>Bisi bele bath\\u003c/span> \\u003cb>₹180\\u003c/b>\\u003c/li>\\n      \\u003cli>\\u003cspan>Neer dosa\\u003c/span> \\u003cb>₹140\\u003c/b>\\u003c/li>\\n    \\u003c/ul>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    [name="tab"] { position: absolute; opacity: 0; }
    label { display: inline-block; padding: 12px 26px; cursor: pointer; }
    [name="tab"]:checked + label { border-bottom: 3px solid #b5452c; }
    ul { list-style: none; padding: 0; }
    li { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px dotted #b9a892; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
    <ul class="day">
      <li><span>Bisi bele bath</span> <b>₹180</b></li>
      <li><span>Neer dosa</span> <b>₹140</b></li>
    </ul>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** The dinner menu: a `ul` with the class `night`: `Pandi curry` `₹420`, `Akki roti` `₹90`, `Filter coffee` `₹60`.', hi: '**Step 7.** Dinner menu: class `night` wali `ul`: `Pandi curry` `₹420`, `Akki roti` `₹90`, `Filter coffee` `₹60`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    [name="tab"] { position: absolute; opacity: 0; }
    label { display: inline-block; padding: 12px 26px; cursor: pointer; }
    [name="tab"]:checked + label { border-bottom: 3px solid #b5452c; }
    ul { list-style: none; padding: 0; }
    li { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px dotted #b9a892; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
    <ul class="day">
      <li><span>Bisi bele bath</span> <b>₹180</b></li>
      <li><span>Neer dosa</span> <b>₹140</b></li>
    </ul>
    <!-- Step 7: write here -->
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Banyan Kitchen | Mysuru\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }\\n    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }\\n    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }\\n    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }\\n    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }\\n    [name=\\"tab\\"] { position: absolute; opacity: 0; }\\n    label { display: inline-block; padding: 12px 26px; cursor: pointer; }\\n    [name=\\"tab\\"]:checked + label { border-bottom: 3px solid #b5452c; }\\n    ul { list-style: none; padding: 0; }\\n    li { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px dotted #b9a892; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Banyan Kitchen\\u003c/h1>\\n    \\u003cp>Karnataka food, cooked on fire\\u003c/p>\\n    \\u003ca href=\\"tel:+918210000000\\">Reserve\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection class=\\"menu\\">\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"lunch\\" checked>\\n    \\u003clabel for=\\"lunch\\">Lunch\\u003c/label>\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"dinner\\">\\n    \\u003clabel for=\\"dinner\\">Dinner\\u003c/label>\\n    \\u003cul class=\\"day\\">\\n      \\u003cli>\\u003cspan>Bisi bele bath\\u003c/span> \\u003cb>₹180\\u003c/b>\\u003c/li>\\n      \\u003cli>\\u003cspan>Neer dosa\\u003c/span> \\u003cb>₹140\\u003c/b>\\u003c/li>\\n    \\u003c/ul>\\n    \\u003cul class=\\"night\\">\\n      \\u003cli>\\u003cspan>Pandi curry\\u003c/span> \\u003cb>₹420\\u003c/b>\\u003c/li>\\n      \\u003cli>\\u003cspan>Akki roti\\u003c/span> \\u003cb>₹90\\u003c/b>\\u003c/li>\\n      \\u003cli>\\u003cspan>Filter coffee\\u003c/span> \\u003cb>₹60\\u003c/b>\\u003c/li>\\n    \\u003c/ul>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    [name="tab"] { position: absolute; opacity: 0; }
    label { display: inline-block; padding: 12px 26px; cursor: pointer; }
    [name="tab"]:checked + label { border-bottom: 3px solid #b5452c; }
    ul { list-style: none; padding: 0; }
    li { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px dotted #b9a892; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
    <ul class="day">
      <li><span>Bisi bele bath</span> <b>₹180</b></li>
      <li><span>Neer dosa</span> <b>₹140</b></li>
    </ul>
    <ul class="night">
      <li><span>Pandi curry</span> <b>₹420</b></li>
      <li><span>Akki roti</span> <b>₹90</b></li>
      <li><span>Filter coffee</span> <b>₹60</b></li>
    </ul>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** Now the trick: `#lunch:checked ~ .night` and `#dinner:checked ~ .day` have `display: none`.', hi: '**Step 8.** Ab trick: `#lunch:checked ~ .night` aur `#dinner:checked ~ .day` ko `display: none`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    [name="tab"] { position: absolute; opacity: 0; }
    label { display: inline-block; padding: 12px 26px; cursor: pointer; }
    [name="tab"]:checked + label { border-bottom: 3px solid #b5452c; }
    ul { list-style: none; padding: 0; }
    li { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px dotted #b9a892; }
    /* Step 8: write here */
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
    <ul class="day">
      <li><span>Bisi bele bath</span> <b>₹180</b></li>
      <li><span>Neer dosa</span> <b>₹140</b></li>
    </ul>
    <ul class="night">
      <li><span>Pandi curry</span> <b>₹420</b></li>
      <li><span>Akki roti</span> <b>₹90</b></li>
      <li><span>Filter coffee</span> <b>₹60</b></li>
    </ul>
  </section>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Banyan Kitchen | Mysuru\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }\\n    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }\\n    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }\\n    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }\\n    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }\\n    [name=\\"tab\\"] { position: absolute; opacity: 0; }\\n    label { display: inline-block; padding: 12px 26px; cursor: pointer; }\\n    [name=\\"tab\\"]:checked + label { border-bottom: 3px solid #b5452c; }\\n    ul { list-style: none; padding: 0; }\\n    li { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px dotted #b9a892; }\\n    #lunch:checked ~ .night, #dinner:checked ~ .day { display: none; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Banyan Kitchen\\u003c/h1>\\n    \\u003cp>Karnataka food, cooked on fire\\u003c/p>\\n    \\u003ca href=\\"tel:+918210000000\\">Reserve\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection class=\\"menu\\">\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"lunch\\" checked>\\n    \\u003clabel for=\\"lunch\\">Lunch\\u003c/label>\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"dinner\\">\\n    \\u003clabel for=\\"dinner\\">Dinner\\u003c/label>\\n    \\u003cul class=\\"day\\">\\n      \\u003cli>\\u003cspan>Bisi bele bath\\u003c/span> \\u003cb>₹180\\u003c/b>\\u003c/li>\\n      \\u003cli>\\u003cspan>Neer dosa\\u003c/span> \\u003cb>₹140\\u003c/b>\\u003c/li>\\n    \\u003c/ul>\\n    \\u003cul class=\\"night\\">\\n      \\u003cli>\\u003cspan>Pandi curry\\u003c/span> \\u003cb>₹420\\u003c/b>\\u003c/li>\\n      \\u003cli>\\u003cspan>Akki roti\\u003c/span> \\u003cb>₹90\\u003c/b>\\u003c/li>\\n      \\u003cli>\\u003cspan>Filter coffee\\u003c/span> \\u003cb>₹60\\u003c/b>\\u003c/li>\\n    \\u003c/ul>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>") && ck([["js:($('#lunch').click(), getComputedStyle($('.night')).display === 'none' && getComputedStyle($('.day')).display !== 'none')","Lunch chosen: only the day menu may be visible.","Lunch chuna: sirf din ka menu dikhe."],["js:($('#dinner').click(), getComputedStyle($('.day')).display === 'none' && getComputedStyle($('.night')).display !== 'none')","Dinner chosen: only the evening menu may be visible.","Dinner chuna: sirf raat ka menu dikhe."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    [name="tab"] { position: absolute; opacity: 0; }
    label { display: inline-block; padding: 12px 26px; cursor: pointer; }
    [name="tab"]:checked + label { border-bottom: 3px solid #b5452c; }
    ul { list-style: none; padding: 0; }
    li { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px dotted #b9a892; }
    #lunch:checked ~ .night, #dinner:checked ~ .day { display: none; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
    <ul class="day">
      <li><span>Bisi bele bath</span> <b>₹180</b></li>
      <li><span>Neer dosa</span> <b>₹140</b></li>
    </ul>
    <ul class="night">
      <li><span>Pandi curry</span> <b>₹420</b></li>
      <li><span>Akki roti</span> <b>₹90</b></li>
      <li><span>Filter coffee</span> <b>₹60</b></li>
    </ul>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 9.** The end: a `footer` with an `address`: `8 Fort Road, Mysuru`, new line, and `Open 12 to 23, Monday closed` where `12` and `23` are `time` elements (`12:00`, `23:00`).', hi: '**Step 9.** Ant: `footer` mein `address`: `8 Fort Road, Mysuru`, nayi line, aur `Open 12 to 23, Monday closed` jisme `12` aur `23` `time` elements (`12:00`, `23:00`).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    [name="tab"] { position: absolute; opacity: 0; }
    label { display: inline-block; padding: 12px 26px; cursor: pointer; }
    [name="tab"]:checked + label { border-bottom: 3px solid #b5452c; }
    ul { list-style: none; padding: 0; }
    li { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px dotted #b9a892; }
    #lunch:checked ~ .night, #dinner:checked ~ .day { display: none; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
    <ul class="day">
      <li><span>Bisi bele bath</span> <b>₹180</b></li>
      <li><span>Neer dosa</span> <b>₹140</b></li>
    </ul>
    <ul class="night">
      <li><span>Pandi curry</span> <b>₹420</b></li>
      <li><span>Akki roti</span> <b>₹90</b></li>
      <li><span>Filter coffee</span> <b>₹60</b></li>
    </ul>
  </section>
  <!-- Step 9: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Banyan Kitchen | Mysuru\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }\\n    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }\\n    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }\\n    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }\\n    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }\\n    [name=\\"tab\\"] { position: absolute; opacity: 0; }\\n    label { display: inline-block; padding: 12px 26px; cursor: pointer; }\\n    [name=\\"tab\\"]:checked + label { border-bottom: 3px solid #b5452c; }\\n    ul { list-style: none; padding: 0; }\\n    li { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px dotted #b9a892; }\\n    #lunch:checked ~ .night, #dinner:checked ~ .day { display: none; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Banyan Kitchen\\u003c/h1>\\n    \\u003cp>Karnataka food, cooked on fire\\u003c/p>\\n    \\u003ca href=\\"tel:+918210000000\\">Reserve\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection class=\\"menu\\">\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"lunch\\" checked>\\n    \\u003clabel for=\\"lunch\\">Lunch\\u003c/label>\\n    \\u003cinput type=\\"radio\\" name=\\"tab\\" id=\\"dinner\\">\\n    \\u003clabel for=\\"dinner\\">Dinner\\u003c/label>\\n    \\u003cul class=\\"day\\">\\n      \\u003cli>\\u003cspan>Bisi bele bath\\u003c/span> \\u003cb>₹180\\u003c/b>\\u003c/li>\\n      \\u003cli>\\u003cspan>Neer dosa\\u003c/span> \\u003cb>₹140\\u003c/b>\\u003c/li>\\n    \\u003c/ul>\\n    \\u003cul class=\\"night\\">\\n      \\u003cli>\\u003cspan>Pandi curry\\u003c/span> \\u003cb>₹420\\u003c/b>\\u003c/li>\\n      \\u003cli>\\u003cspan>Akki roti\\u003c/span> \\u003cb>₹90\\u003c/b>\\u003c/li>\\n      \\u003cli>\\u003cspan>Filter coffee\\u003c/span> \\u003cb>₹60\\u003c/b>\\u003c/li>\\n    \\u003c/ul>\\n  \\u003c/section>\\n  \\u003cfooter>\\n    \\u003caddress>8 Fort Road, Mysuru\\u003cbr>Open \\u003ctime datetime=\\"12:00\\">12\\u003c/time> to \\u003ctime datetime=\\"23:00\\">23\\u003c/time>, Monday closed\\u003c/address>\\n  \\u003c/footer>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Banyan Kitchen | Mysuru</title>
  <style>
    body { margin: 0; background: #fbf6ec; color: #2b2118; font-family: Georgia, serif; }
    section { max-width: 640px; margin: 0 auto; padding: 40px 20px; }
    footer { text-align: center; padding: 20px 20px 60px; line-height: 1.8; }
    header { background: linear-gradient(rgb(30 15 5 / 60%), rgb(30 15 5 / 80%)), url(photos/cookbook.jpg) center / cover; color: white; text-align: center; padding: 90px 20px; }
    header a { display: inline-block; border: 1px solid white; color: white; padding: 12px 28px; text-decoration: none; }
    [name="tab"] { position: absolute; opacity: 0; }
    label { display: inline-block; padding: 12px 26px; cursor: pointer; }
    [name="tab"]:checked + label { border-bottom: 3px solid #b5452c; }
    ul { list-style: none; padding: 0; }
    li { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px dotted #b9a892; }
    #lunch:checked ~ .night, #dinner:checked ~ .day { display: none; }
  </style>
</head>
<body>
  <header>
    <h1>Banyan Kitchen</h1>
    <p>Karnataka food, cooked on fire</p>
    <a href="tel:+918210000000">Reserve</a>
  </header>
  <section class="menu">
    <input type="radio" name="tab" id="lunch" checked>
    <label for="lunch">Lunch</label>
    <input type="radio" name="tab" id="dinner">
    <label for="dinner">Dinner</label>
    <ul class="day">
      <li><span>Bisi bele bath</span> <b>₹180</b></li>
      <li><span>Neer dosa</span> <b>₹140</b></li>
    </ul>
    <ul class="night">
      <li><span>Pandi curry</span> <b>₹420</b></li>
      <li><span>Akki roti</span> <b>₹90</b></li>
      <li><span>Filter coffee</span> <b>₹60</b></li>
    </ul>
  </section>
  <footer>
    <address>8 Fort Road, Mysuru<br>Open <time datetime="12:00">12</time> to <time datetime="23:00">23</time>, Monday closed</address>
  </footer>
</body>
</html>` } },
    { exercise: { task: { en: 'Pure CSS tabs again, with three parts: radios `a`, `b`, `c` (name `t`, `a` chosen), and `div` with the classes `pa`, `pb`, `pc`. Write the CSS: all three `div` are hidden, and only the one that belongs to the chosen radio is a `block`.', hi: 'Phir se CSS tabs, teen hisse: radio `a`, `b`, `c` (name `t`, `a` chuna), aur `div` classes `pa`, `pb`, `pc`. CSS likho: teeno `div` chhupe, sirf chune radio wala `block`.' }, starter: `<style>

</style>
<input type="radio" name="t" id="a" checked><label for="a">One</label>
<input type="radio" name="t" id="b"><label for="b">Two</label>
<input type="radio" name="t" id="c"><label for="c">Three</label>
<div class="pa">First text</div>
<div class="pb">Second text</div>
<div class="pc">Third text</div>`, test: `return ck([["js:['a', 'b', 'c'].every((x) => { $('#' + x).click(); return ['a', 'b', 'c'].every((y) => (getComputedStyle($('.p' + y)).display !== 'none') === (x === y)); })","Each radio button should show only its own text.","Har radio sirf apna text dikhaye."],"!script"]);`, solution: `<style>
  .pa, .pb, .pc { display: none; }
  #a:checked ~ .pa, #b:checked ~ .pb, #c:checked ~ .pc { display: block; }
</style>
<input type="radio" name="t" id="a" checked><label for="a">One</label>
<input type="radio" name="t" id="b"><label for="b">Two</label>
<input type="radio" name="t" id="c"><label for="c">Three</label>
<div class="pa">First text</div>
<div class="pb">Second text</div>
<div class="pc">Third text</div>` } },
  ],
};
