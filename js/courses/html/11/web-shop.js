export default {
  id: 'web-shop',
  title: { en: 'Premium shop: jewellery with a bag', hi: 'Premium shop: bag wali jewellery shop' },
  blocks: [
    { en: 'A small online shop: products from data, a bag that counts and calculates, all prices in the Indian form. The products stand in one array, so adding one takes ten seconds.', hi: 'Chhoti online shop: data se products, ginne aur hisaab karne wala bag, saare daam Indian tareeke se. Products ek array mein hain, naya jodna das second ka kaam.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** The top: a `header` with the `h1` `Meera Jewels` and a `p` with the text `Bag: ` and an empty `b` with the id `count` that says `0`.', hi: '**Step 1.** Upar: `header` mein `h1` `Meera Jewels` aur `p`: text `Bag: ` aur id `count` wala `b` jisme `0`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
  </style>
</head>
<body>
  <!-- Step 1: write here -->
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meera Jewels\\u003c/title>\\n  \\u003cstyle>\\n    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Meera Jewels\\u003c/h1>\\n    \\u003cp>Bag: \\u003cb id=\\"count\\">0\\u003c/b>\\u003c/p>\\n  \\u003c/header>\\n  \\u003cscript>\\n    const goods = [\\n      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },\\n      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },\\n      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },\\n    ];\\n    const rupees = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** `header` is sticky at the top (`z-index: 1`), flex with its parts at the edges and at the same height, 12 and 20 pixels of padding, background `var(--wine)`, text `var(--gold)`. `h1`: 24 pixels, weight 400, margin 0.', hi: '**Step 2.** `header` upar sticky (`z-index: 1`), flex, hisse kinaaron par ek height, padding 12 aur 20, background `var(--wine)`, text `var(--gold)`. `h1`: 24 pixel, weight 400, margin 0.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    /* Step 2: write here */
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meera Jewels\\u003c/title>\\n  \\u003cstyle>\\n    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }\\n    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }\\n    h1 { font-size: 24px; font-weight: 400; margin: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Meera Jewels\\u003c/h1>\\n    \\u003cp>Bag: \\u003cb id=\\"count\\">0\\u003c/b>\\u003c/p>\\n  \\u003c/header>\\n  \\u003cscript>\\n    const goods = [\\n      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },\\n      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },\\n      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },\\n    ];\\n    const rupees = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** The place for the products: an empty `main` with the id `shop`.', hi: '**Step 3.** Products ki jagah: id `shop` wala khaali `main`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <!-- Step 3: write here -->
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meera Jewels\\u003c/title>\\n  \\u003cstyle>\\n    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }\\n    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }\\n    h1 { font-size: 24px; font-weight: 400; margin: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Meera Jewels\\u003c/h1>\\n    \\u003cp>Bag: \\u003cb id=\\"count\\">0\\u003c/b>\\u003c/p>\\n  \\u003c/header>\\n  \\u003cmain id=\\"shop\\">\\u003c/main>\\n  \\u003cscript>\\n    const goods = [\\n      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },\\n      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },\\n      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },\\n    ];\\n    const rupees = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <main id="shop"></main>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** `#shop`: a grid with columns that fit by themselves (at least 240 pixels), gap 24 pixels, 24 pixels of padding. `article`: background `white`, centred text, 24 pixels of padding below. `article img`: 100% wide, square (`aspect-ratio: 1`), `object-fit: cover`.', hi: '**Step 4.** `#shop`: khud fit columns ka grid (kam se kam 240 pixel), gap 24, padding 24 pixel. `article`: background `white`, text beech, neeche padding 24. `article img`: 100% chaudi, square (`aspect-ratio: 1`), `object-fit: cover`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
    /* Step 4: write here */
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <main id="shop"></main>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meera Jewels\\u003c/title>\\n  \\u003cstyle>\\n    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }\\n    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }\\n    h1 { font-size: 24px; font-weight: 400; margin: 0; }\\n    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }\\n    article { background: white; text-align: center; padding-bottom: 24px; }\\n    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Meera Jewels\\u003c/h1>\\n    \\u003cp>Bag: \\u003cb id=\\"count\\">0\\u003c/b>\\u003c/p>\\n  \\u003c/header>\\n  \\u003cmain id=\\"shop\\">\\u003c/main>\\n  \\u003cscript>\\n    const goods = [\\n      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },\\n      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },\\n      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },\\n    ];\\n    const rupees = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }
    article { background: white; text-align: center; padding-bottom: 24px; }
    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <main id="shop"></main>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** The sum: a `footer` with the paragraph `Total: ` and a `b` with the id `total` that says `₹0`.', hi: '**Step 5.** Jod: `footer` mein paragraph `Total: ` aur id `total` wala `b`, `₹0`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }
    article { background: white; text-align: center; padding-bottom: 24px; }
    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <main id="shop"></main>
  <!-- Step 5: write here -->
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meera Jewels\\u003c/title>\\n  \\u003cstyle>\\n    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }\\n    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }\\n    h1 { font-size: 24px; font-weight: 400; margin: 0; }\\n    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }\\n    article { background: white; text-align: center; padding-bottom: 24px; }\\n    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Meera Jewels\\u003c/h1>\\n    \\u003cp>Bag: \\u003cb id=\\"count\\">0\\u003c/b>\\u003c/p>\\n  \\u003c/header>\\n  \\u003cmain id=\\"shop\\">\\u003c/main>\\n  \\u003cfooter>\\u003cp>Total: \\u003cb id=\\"total\\">₹0\\u003c/b>\\u003c/p>\\u003c/footer>\\n  \\u003cscript>\\n    const goods = [\\n      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },\\n      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },\\n      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },\\n    ];\\n    const rupees = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }
    article { background: white; text-align: center; padding-bottom: 24px; }
    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <main id="shop"></main>
  <footer><p>Total: <b id="total">₹0</b></p></footer>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** `article button`: 12 and 28 pixels of padding, border `1px solid var(--gold)`, no background (`transparent`), the font is inherited, text `var(--wine)`; on hover the background is `var(--gold)`. `footer`: centred, 40 pixels of padding, 22 pixels.', hi: '**Step 6.** `article button`: padding 12 aur 28, border `1px solid var(--gold)`, background `transparent`, font inherit, text `var(--wine)`; hover par background `var(--gold)`. `footer`: beech, padding 40, 22 pixel.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }
    article { background: white; text-align: center; padding-bottom: 24px; }
    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }
    /* Step 6: write here */
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <main id="shop"></main>
  <footer><p>Total: <b id="total">₹0</b></p></footer>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meera Jewels\\u003c/title>\\n  \\u003cstyle>\\n    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }\\n    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }\\n    h1 { font-size: 24px; font-weight: 400; margin: 0; }\\n    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }\\n    article { background: white; text-align: center; padding-bottom: 24px; }\\n    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }\\n    article button { padding: 12px 28px; border: 1px solid var(--gold); background: transparent; font: inherit; color: var(--wine); }\\n    article button:hover { background: var(--gold); }\\n    footer { text-align: center; padding: 40px; font-size: 22px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Meera Jewels\\u003c/h1>\\n    \\u003cp>Bag: \\u003cb id=\\"count\\">0\\u003c/b>\\u003c/p>\\n  \\u003c/header>\\n  \\u003cmain id=\\"shop\\">\\u003c/main>\\n  \\u003cfooter>\\u003cp>Total: \\u003cb id=\\"total\\">₹0\\u003c/b>\\u003c/p>\\u003c/footer>\\n  \\u003cscript>\\n    const goods = [\\n      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },\\n      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },\\n      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },\\n    ];\\n    const rupees = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }
    article { background: white; text-align: center; padding-bottom: 24px; }
    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }
    article button { padding: 12px 28px; border: 1px solid var(--gold); background: transparent; font: inherit; color: var(--wine); }
    article button:hover { background: var(--gold); }
    footer { text-align: center; padding: 40px; font-size: 22px; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <main id="shop"></main>
  <footer><p>Total: <b id="total">₹0</b></p></footer>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** Script 1: for every entry of `goods` one `article` in `shop` with the `img` (`src`, `alt`), an `h2` (name), a `p` (price with `rupees`) and a `button` `Add to bag`.', hi: '**Step 7.** Script 1: `goods` ki har entry ka `article` `shop` mein: `img` (`src`, `alt`), `h2` (naam), `p` (`rupees` se daam), `button` `Add to bag`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }
    article { background: white; text-align: center; padding-bottom: 24px; }
    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }
    article button { padding: 12px 28px; border: 1px solid var(--gold); background: transparent; font: inherit; color: var(--wine); }
    article button:hover { background: var(--gold); }
    footer { text-align: center; padding: 40px; font-size: 22px; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <main id="shop"></main>
  <footer><p>Total: <b id="total">₹0</b></p></footer>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
    // Step 7: write here
  </script>
</body>
</html>`, test: `return ck([["js:$$('#shop article').length === 3","Three products: three articles.","Teen products: teen articles."],["js:$$('#shop article h2').map((h) => h.textContent.trim()).join() === 'Meera ring,Noor watch,Amber perfume'","The names stand in an h2.","Naam h2 mein hon."],["js:$$('#shop article p').map((p) => p.textContent.trim()).join('|') === '₹2,40,000|₹1,24,000|₹8,900'","The prices: ₹2,40,000, ₹1,24,000, ₹8,900","Daam: ₹2,40,000, ₹1,24,000, ₹8,900"],["js:$$('#shop img').every((i) => i.alt && /photos\\\\//.test(i.getAttribute('src')))","Every picture needs src and alt.","Har picture ko src aur alt chahiye."],["js:$$('#shop button').length === 3 && $$('#shop button').every((b) => b.textContent.trim() === 'Add to bag')","Every product needs the button Add to bag.","Har product ko button Add to bag chahiye."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }
    article { background: white; text-align: center; padding-bottom: 24px; }
    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }
    article button { padding: 12px 28px; border: 1px solid var(--gold); background: transparent; font: inherit; color: var(--wine); }
    article button:hover { background: var(--gold); }
    footer { text-align: center; padding: 40px; font-size: 22px; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <main id="shop"></main>
  <footer><p>Total: <b id="total">₹0</b></p></footer>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
    shop.innerHTML = goods.map((g) => \`
      <article>
        <img src="\${g.img}" alt="\${g.alt}">
        <h2>\${g.name}</h2>
        <p>\${rupees(g.price)}</p>
        <button>Add to bag</button>
      </article>\`).join('');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** Script 2: a click on a button raises `count` by one and adds the price of this product to `total` (shown with `rupees`).', hi: '**Step 8.** Script 2: button par click `count` ek badhaye aur us product ka daam `total` mein jode (`rupees` se dikhao).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }
    article { background: white; text-align: center; padding-bottom: 24px; }
    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }
    article button { padding: 12px 28px; border: 1px solid var(--gold); background: transparent; font: inherit; color: var(--wine); }
    article button:hover { background: var(--gold); }
    footer { text-align: center; padding: 40px; font-size: 22px; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <main id="shop"></main>
  <footer><p>Total: <b id="total">₹0</b></p></footer>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
    shop.innerHTML = goods.map((g) => \`
      <article>
        <img src="\${g.img}" alt="\${g.alt}">
        <h2>\${g.name}</h2>
        <p>\${rupees(g.price)}</p>
        <button>Add to bag</button>
      </article>\`).join('');
    // Step 8: write here
  </script>
</body>
</html>`, test: `return ck([["js:($$('#shop button')[2].click(), $('#count').textContent.trim() === '1' && $('#total').textContent.trim() === '₹8,900')","One perfume: 1 and ₹8,900.","Ek perfume: 1 aur ₹8,900."],["js:($$('#shop button')[0].click(), $('#count').textContent.trim() === '2' && $('#total').textContent.trim() === '₹2,48,900')","Perfume and ring: 2 and ₹2,48,900.","Perfume aur ring: 2 aur ₹2,48,900."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera Jewels</title>
  <style>
    :root { --wine: #4a0f22; --gold: #c9a45c; --cream: #fbf5ec; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--wine); font-family: Georgia, serif; }
    header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: var(--wine); color: var(--gold); }
    h1 { font-size: 24px; font-weight: 400; margin: 0; }
    #shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; padding: 24px; }
    article { background: white; text-align: center; padding-bottom: 24px; }
    article img { width: 100%; aspect-ratio: 1; object-fit: cover; }
    article button { padding: 12px 28px; border: 1px solid var(--gold); background: transparent; font: inherit; color: var(--wine); }
    article button:hover { background: var(--gold); }
    footer { text-align: center; padding: 40px; font-size: 22px; }
  </style>
</head>
<body>
  <header>
    <h1>Meera Jewels</h1>
    <p>Bag: <b id="count">0</b></p>
  </header>
  <main id="shop"></main>
  <footer><p>Total: <b id="total">₹0</b></p></footer>
  <script>
    const goods = [
      { name: 'Meera ring', price: 240000, img: 'photos/ring.jpg', alt: 'Gold ring with a diamond' },
      { name: 'Noor watch', price: 124000, img: 'photos/watch.jpg', alt: 'Gold watch with a blue dial' },
      { name: 'Amber perfume', price: 8900, img: 'photos/perfume.jpg', alt: 'Amber perfume bottle' },
    ];
    const rupees = (n) => '₹' + n.toLocaleString('en-IN');
    shop.innerHTML = goods.map((g) => \`
      <article>
        <img src="\${g.img}" alt="\${g.alt}">
        <h2>\${g.name}</h2>
        <p>\${rupees(g.price)}</p>
        <button>Add to bag</button>
      </article>\`).join('');
    let n = 0, sum = 0;
    document.querySelectorAll('#shop button').forEach((b, i) => {
      b.onclick = () => {
        n += 1;
        sum += goods[i].price;
        count.textContent = n;
        total.textContent = rupees(sum);
      };
    });
  </script>
</body>
</html>` } },
    { exercise: { task: { en: 'Sort the goods: a click on `cheap` shows the names in `list` from the lowest to the highest price, one `li` each.', hi: 'Goods sort karo: `cheap` par click `list` mein naam sabse kam se zyada daam tak dikhaye, har ek `li`.' }, starter: `<button id="cheap">Lowest price first</button>
<ul id="list"></ul>
<script>
  const goods = [{ name: 'Ring', price: 900 }, { name: 'Chain', price: 400 }, { name: 'Bangle', price: 650 }];

</script>`, test: `return ck([["js:($('#cheap').click(), $$('#list li').map((l) => l.textContent.trim()).join() === 'Chain,Bangle,Ring')","The order: Chain, Bangle, Ring","Order: Chain, Bangle, Ring"]]);`, solution: `<button id="cheap">Lowest price first</button>
<ul id="list"></ul>
<script>
  const goods = [{ name: 'Ring', price: 900 }, { name: 'Chain', price: 400 }, { name: 'Bangle', price: 650 }];
  cheap.onclick = () => {
    const order = [...goods].sort((a, b) => a.price - b.price);
    list.innerHTML = order.map((g) => \`<li>\${g.name}</li>\`).join('');
  };
</script>` } },
  ],
};
