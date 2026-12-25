export default {
  id: 'seo-sharing',
  title: { en: 'Search engines and sharing', hi: 'Search engine aur sharing' },
  blocks: [
    { en: `**SEO** (search engine optimisation) means: help Google and others to understand and show your page.

1. One clear \`<title>\` per page, 50 to 60 characters, the important words first.
2. A \`<meta name="description">\` that makes people want to click, about 150 characters.
3. One \`<h1>\`, then \`h2\`, \`h3\`.
4. Text that really answers the question of the visitor.
5. Short addresses with words: \`/red-shoes\`, not \`/p?id=71\`.
6. \`alt\` texts, fast loading, good on phones.
7. Links from page to page with useful texts.
8. \`<link rel="canonical" href="…">\` if one page has several addresses.
9. \`<meta name="robots" content="noindex">\` for pages that should not be found.`, hi: `**SEO** (search engine optimisation) matlab: Google aur doosron ko page samajhne aur dikhane mein madad.

1. Har page ka ek saaf \`<title>\`, 50 se 60 akshar, zaroori shabd pehle.
2. \`<meta name="description">\` jo click karne ka mann kare, lagbhag 150 akshar.
3. Ek \`<h1>\`, phir \`h2\`, \`h3\`.
4. Text jo sach mein visitor ke sawaal ka jawab de.
5. Chhote shabdon wale address: \`/red-shoes\`, \`/p?id=71\` nahi.
6. \`alt\` text, tez loading, phone par achha.
7. Page se page kaam ke text wale links.
8. Ek page ke kai address ho toh \`<link rel="canonical" href="…">\`.
9. Jo page nahi milna chahiye uske liye \`<meta name="robots" content="noindex">\`.` },
    { title: { en: 'The preview card for WhatsApp and others', hi: 'WhatsApp aur doosron ka preview card' }, code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Aruna House | Nine rooms above the sea in Varkala</title>
  <meta name="description" content="A quiet hotel with nine rooms, a pool and a view of the sea. Breakfast included. Two hours from Kochi.">
  <link rel="canonical" href="https://example.com/">
  <meta property="og:title" content="Aruna House, Varkala">
  <meta property="og:description" content="Nine rooms above the sea">
  <meta property="og:image" content="https://example.com/photos/villa.jpg">
  <meta property="og:url" content="https://example.com/">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
</head>
<body>
  <h1>Aruna House</h1>
</body>
</html>` },
    { how: { en: `1. \`og:\` stands for Open Graph. When somebody shares your link in WhatsApp, Facebook or LinkedIn, the picture and the text come from here.
2. The picture needs the full address with \`https://\`. 1200 × 630 pixels is the best size.
3. Note: \`property\`, not \`name\`, for the \`og:\` lines.`, hi: `1. \`og:\` Open Graph hai. Koi WhatsApp, Facebook ya LinkedIn par link share kare toh picture aur text yahan se aate hain.
2. Picture ko \`https://\` ke saath poora address chahiye. 1200 × 630 pixel best size.
3. Dhyaan: \`og:\` lines ke liye \`property\`, \`name\` nahi.` } },
    { title: { en: 'Facts for search engines: JSON-LD', hi: 'Search engine ke liye facts: JSON-LD' }, code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Spice Route",
  "telephone": "+91 484 000 0000",
  "address": { "@type": "PostalAddress", "addressLocality": "Kochi", "addressCountry": "IN" },
  "openingHours": "Mo-Su 11:00-23:00",
  "priceRange": "₹₹"
}
</script>
<h1>Spice Route</h1>
<p>Seafood and rice, daily from eleven.</p>` },
    { how: { en: `1. This block is invisible. It is JSON: names and values in double quotes, no comma after the last one.
2. \`@type\` says what it is: \`Restaurant\`, \`Product\`, \`Recipe\`, \`Event\`, \`Person\`, \`FAQPage\` …
3. Search engines can then show stars, prices or opening hours.`, hi: `1. Ye block dikhta nahi. JSON hai: naam aur value double quotes mein, aakhri ke baad comma nahi.
2. \`@type\` batata hai ye kya hai: \`Restaurant\`, \`Product\`, \`Recipe\`, \`Event\`, \`Person\`, \`FAQPage\` …
3. Search engine phir stars, daam ya timing dikha sakta hai.` } },
    { quiz: [{ q: { en: '? Where does WhatsApp get the picture for a shared link?', hi: 'Shared link ki picture WhatsApp kahan se leta hai?' }, options: [{ en: 'From the favicon', hi: 'Favicon se' }, { en: 'From `og:image`', hi: '`og:image` se' }, { en: 'From the first paragraph', hi: 'Pehle paragraph se' }, { en: 'It has none', hi: 'Uske paas nahi hoti' }], answer: 1, why: { en: 'Use the full address of a big picture.', hi: 'Badi picture ka poora address do.' } }, { q: { en: '? A thank-you page should not appear in Google. Which line?', hi: 'Thank-you page Google mein na aaye. Kaunsi line?' }, options: ['`<meta name="hidden">`', '`<meta name="robots" content="noindex">`', '`<title hidden>`', '`<nav noindex>`'], answer: 1, why: { en: 'Robots are the programs that read the web.', hi: 'Robots woh programs hain jo web padhte hain.' } }] },
    { exercise: { task: { en: 'Add the title for sharing: a `meta` with the property `og:title` and the content `Free chess lessons`, below the title.', hi: 'Sharing ka title jodo: title ke neeche property `og:title`, content `Free chess lessons` wala `meta`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Chess for beginners</title>
</head>
<body><h1>Chess for beginners</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Chess for beginners\\u003c/title>\\n  \\u003cmeta property=\\"og:title\\" content=\\"Free chess lessons\\">\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Chess for beginners\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Chess for beginners</title>
  <meta property="og:title" content="Free chess lessons">
</head>
<body><h1>Chess for beginners</h1></body>
</html>` } },
    { exercise: { task: { en: 'The preview has no picture: wrong attribute and short address. Correct: `property`, and `https://example.com/img/cake.jpg`.', hi: 'Preview mein picture nahi: galat attribute aur chhota address. Sahi: `property`, aur `https://example.com/img/cake.jpg`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Cakes</title>
  <meta name="og:image" content="img/cake.jpg">
</head>
<body><h1>Cakes</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Cakes\\u003c/title>\\n  \\u003cmeta property=\\"og:image\\" content=\\"https://example.com/img/cake.jpg\\">\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Cakes\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Cakes</title>
  <meta property="og:image" content="https://example.com/img/cake.jpg">
</head>
<body><h1>Cakes</h1></body>
</html>` } },
    { exercise: { task: { en: 'Keep this page out of search engines, with a line below the title.', hi: 'Title ke neeche line se is page ko search engine se bahar rakho.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Thank you</title>
</head>
<body><p>Your order is on the way.</p></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Thank you\\u003c/title>\\n  \\u003cmeta name=\\"robots\\" content=\\"noindex\\">\\n\\u003c/head>\\n\\u003cbody>\\u003cp>Your order is on the way.\\u003c/p>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Thank you</title>
  <meta name="robots" content="noindex">
</head>
<body><p>Your order is on the way.</p></body>
</html>` } },
    { exercise: { task: { en: 'Write JSON-LD for a person: `@context` `https://schema.org`, `@type` `Person`, `name` `Ravi Das`, `jobTitle` `Web developer`.', hi: 'Insaan ka JSON-LD likho: `@context` `https://schema.org`, `@type` `Person`, `name` `Ravi Das`, `jobTitle` `Web developer`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["script[type=\\"application/ld+json\\"]",["js:((d) => d['@context'] === 'https://schema.org' && d['@type'] === 'Person' && d.name === 'Ravi Das' && d.jobTitle === 'Web developer')((() => { try { return JSON.parse(doc.querySelector('script[type=\\"application/ld+json\\"]').textContent); } catch (e) { return {}; } })())","The JSON must be correct and hold the four values.","JSON sahi ho aur usme chaar values hon."]]);`, solution: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Ravi Das",
  "jobTitle": "Web developer"
}
</script>` } },
    { exercise: { task: { en: 'The JSON is broken: single quotes and a comma after the last entry. Repair it.', hi: 'JSON toota hai: single quotes aur aakhri entry ke baad comma. Theek karo.' }, starter: `<script type="application/ld+json">
{
  '@context': 'https://schema.org',
  '@type': 'Product',
  'name': 'Blue lamp',
}
</script>`, test: `return ck([["js:((d) => d['@type'] === 'Product' && d.name === 'Blue lamp' && d['@context'] === 'https://schema.org')((() => { try { return JSON.parse(doc.querySelector('script').textContent); } catch (e) { return {}; } })())","JSON wants double quotes and no comma at the end.","JSON ko double quotes chahiye aur ant mein comma nahi."]]);`, solution: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Blue lamp"
}
</script>` } },
    { exercise: { task: { en: 'The same page has the addresses `/shoes` and `/shoes?from=ad`. Name the real one: `https://example.com/shoes` as canonical, below the title.', hi: 'Ek page ke do address: `/shoes` aur `/shoes?from=ad`. Asli batao: title ke neeche canonical `https://example.com/shoes`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Shoes</title>
</head>
<body><h1>Shoes</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Shoes\\u003c/title>\\n  \\u003clink rel=\\"canonical\\" href=\\"https://example.com/shoes\\">\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Shoes\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Shoes</title>
  <link rel="canonical" href="https://example.com/shoes">
</head>
<body><h1>Shoes</h1></body>
</html>` } },
  ],
};
