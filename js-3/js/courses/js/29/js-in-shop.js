export default {
  id: 'js-in-shop',
  title: { en: 'Online shops', hi: 'Online shops' },
  blocks: [
    { en: '**JavaScript in shops:** product pages, filters, cart, checkout, recommendations, stock, prices for thousands of products. Every 100 milliseconds less loading time brings measurable sales, and every unclear step in the checkout costs some.', hi: '**Shops mein JavaScript:** product pages, filters, cart, checkout, recommendations, stock, hazaaron prices. Har 100 milliseconds kam loading naapne layak sales laati hai, aur checkout ka har uljha step sales khota hai.' },
    { exercise: { task: { en: `Write the function \`addToCart\`. Cart \`[{ id, count }]\`: add one of this product (new list; at most 10 of each).

- \`addToCart([{ id: 1, count: 2 }], 1)\` → \`[{ id: 1, count: 3 }]\`
- \`addToCart([{ id: 1, count: 10 }], 1)\` → \`[{ id: 1, count: 10 }]\``, hi: `Function \`addToCart\` likho. Cart \`[{ id, count }]\`: is product ka ek jodo (nayi list; har ek zyada se zyada 10).

- \`addToCart([{ id: 1, count: 2 }], 1)\` → \`[{ id: 1, count: 3 }]\`
- \`addToCart([{ id: 1, count: 10 }], 1)\` → \`[{ id: 1, count: 10 }]\`` }, starter: `function addToCart(cart, id) {
  
}`, solution: `function addToCart(cart, id) {
  return cart.some((c) => c.id === id)
    ? cart.map((c) =>
        c.id === id ? { ...c, count: Math.min(10, c.count + 1) } : c,
      )
    : [...cart, { id, count: 1 }];
}`, test: 'return jsx({"f":"addToCart","args":["[{ id: 1, count: 2 }], 1","[{ id: 1, count: 10 }], 1","[], 5"]},[["[{ id: 1, count: 3 }]","[{ count: 3, id: 1 }]"],["[{ id: 1, count: 10 }]","[{ count: 10, id: 1 }]"],["[{ id: 5, count: 1 }]","[{ count: 1, id: 5 }]"]]);' } },
    { exercise: { task: { en: `Write the function \`cartSummary\`. \`{ items, subtotal, shipping, total }\` from \`[{ price, count }]\`: shipping 49, free from 499, nothing for an empty cart.

- \`cartSummary([{ price: 200, count: 2 }])\` → \`{ items: 2, subtotal: 400, shipping: 49, total: 449 }\`
- \`cartSummary([{ price: 500, count: 1 }])\` → \`{ items: 1, subtotal: 500, shipping: 0, total: 500 }\``, hi: `Function \`cartSummary\` likho. \`[{ price, count }]\` se \`{ items, subtotal, shipping, total }\`: shipping 49, 499 se free, khaali cart par 0.

- \`cartSummary([{ price: 200, count: 2 }])\` → \`{ items: 2, subtotal: 400, shipping: 49, total: 449 }\`
- \`cartSummary([{ price: 500, count: 1 }])\` → \`{ items: 1, subtotal: 500, shipping: 0, total: 500 }\`` }, starter: `function cartSummary(cart) {
  
}`, solution: `function cartSummary(cart) {
  const items = cart.reduce((s, c) => s + c.count, 0);
  const subtotal = cart.reduce((s, c) => s + c.price * c.count, 0);
  const shipping = !items || subtotal >= 499 ? 0 : 49;
  return { items, subtotal, shipping, total: subtotal + shipping };
}`, test: 'return jsx({"f":"cartSummary","args":["[{ price: 200, count: 2 }]","[{ price: 500, count: 1 }]","[]"]},[["{ items: 2, subtotal: 400, shipping: 49, total: 449 }","{ items: 2, shipping: 49, subtotal: 400, total: 449 }"],["{ items: 1, subtotal: 500, shipping: 0, total: 500 }","{ items: 1, shipping: 0, subtotal: 500, total: 500 }"],["{ items: 0, subtotal: 0, shipping: 0, total: 0 }","{ items: 0, shipping: 0, subtotal: 0, total: 0 }"]]);' } },
    { exercise: { task: { en: `Write the function \`couponPrice\`. Coupons \`{ kind: 'percent' or 'amount', value, min, max }\`: new price; \`min\` = necessary total, \`max\` = highest discount.

- \`couponPrice(1000, { kind: 'percent', value: 20, min: 500, max: 150 })\` → \`850\`
- \`couponPrice(300, { kind: 'percent', value: 20, min: 500, max: 150 })\` → \`300\``, hi: `Function \`couponPrice\` likho. Coupons \`{ kind: 'percent' ya 'amount', value, min, max }\`: nayi price; \`min\` = zaroori total, \`max\` = sabse zyada discount.

- \`couponPrice(1000, { kind: 'percent', value: 20, min: 500, max: 150 })\` → \`850\`
- \`couponPrice(300, { kind: 'percent', value: 20, min: 500, max: 150 })\` → \`300\`` }, starter: `function couponPrice(total, c) {
  
}`, solution: `function couponPrice(total, c) {
  return total < c.min
    ? total
    : total -
        Math.min(
          c.max,
          c.kind === 'percent' ? (total * c.value) / 100 : c.value,
        );
}`, test: `return jsx({"f":"couponPrice","args":["1000, { kind: 'percent', value: 20, min: 500, max: 150 }","300, { kind: 'percent', value: 20, min: 500, max: 150 }","600, { kind: 'amount', value: 100, min: 0, max: 999 }"]},["850","300","500"]);` } },
    { exercise: { task: { en: `Write the function \`bestCoupon\`. Which coupon code saves the most? \`{ code, off, min }\` (off in rupees); none fits: null.

- \`bestCoupon(800, [{ code: 'A', off: 50, min: 0 }, { code: 'B', off: 200, min: 1000 }, { code: 'C', off: 90, min: 700 }])\` → \`"C"\`
- \`bestCoupon(10, [{ code: 'A', off: 5, min: 100 }])\` → \`null\``, hi: `Function \`bestCoupon\` likho. Kaunsa coupon code sabse zyada bachata? \`{ code, off, min }\` (off rupees); koi nahi: null.

- \`bestCoupon(800, [{ code: 'A', off: 50, min: 0 }, { code: 'B', off: 200, min: 1000 }, { code: 'C', off: 90, min: 700 }])\` → \`"C"\`
- \`bestCoupon(10, [{ code: 'A', off: 5, min: 100 }])\` → \`null\`` }, starter: `function bestCoupon(total, list) {
  
}`, solution: `function bestCoupon(total, list) {
  return (
    list.filter((c) => total >= c.min).sort((a, b) => b.off - a.off)[0]
      ?.code ?? null
  );
}`, test: `return jsx({"f":"bestCoupon","args":["800, [{ code: 'A', off: 50, min: 0 }, { code: 'B', off: 200, min: 1000 }, { code: 'C', off: 90, min: 700 }]","10, [{ code: 'A', off: 5, min: 100 }]"]},["\\"C\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`filterProducts\`. Filter \`{ category, min, max, inStock }\`: fields that are missing in the filter don't count. Names.

- \`filterProducts([{ name: 'Mug', category: 'home', price: 200, stock: 0 }], { category: 'home', inStock: true })\` → \`[]\`
- \`filterProducts([{ name: 'Mug', category: 'home', price: 200, stock: 0 }], {})\` → \`["Mug"]\``, hi: `Function \`filterProducts\` likho. Filter \`{ category, min, max, inStock }\`: jo field na ho wo nahi ginta. Naam do.

- \`filterProducts([{ name: 'Mug', category: 'home', price: 200, stock: 0 }], { category: 'home', inStock: true })\` → \`[]\`
- \`filterProducts([{ name: 'Mug', category: 'home', price: 200, stock: 0 }], {})\` → \`["Mug"]\`` }, starter: `function filterProducts(l, f) {
  
}`, solution: `function filterProducts(l, f) {
  return l
    .filter(
      (p) =>
        (!f.category || p.category === f.category) &&
        p.price >= (f.min ?? 0) &&
        p.price <= (f.max ?? Infinity) &&
        (!f.inStock || p.stock > 0),
    )
    .map((p) => p.name);
}`, test: `return jsx({"f":"filterProducts","args":["[{ name: 'Mug', category: 'home', price: 200, stock: 0 }, { name: 'Pen', category: 'office', price: 10, stock: 5 }], { max: 100 }","[{ name: 'Mug', category: 'home', price: 200, stock: 0 }], { category: 'home', inStock: true }","[{ name: 'Mug', category: 'home', price: 200, stock: 0 }], {}"]},["[\\"Pen\\"]","[]","[\\"Mug\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`facetCounts\`. Numbers behind the filters: how many products per value of each of these fields?

- \`facetCounts([{ color: 'red', size: 'S' }, { color: 'red', size: 'M' }], ['color', 'size'])\` → \`{ color: { red: 2 }, size: { S: 1, M: 1 } }\`
- \`facetCounts([], ['a'])\` → \`{ a: {} }\``, hi: `Function \`facetCounts\` likho. Filters ke peeche ke numbers: in fields ki har value ke kitne products?

- \`facetCounts([{ color: 'red', size: 'S' }, { color: 'red', size: 'M' }], ['color', 'size'])\` → \`{ color: { red: 2 }, size: { S: 1, M: 1 } }\`
- \`facetCounts([], ['a'])\` → \`{ a: {} }\`` }, starter: `function facetCounts(l, fields) {
  
}`, solution: `function facetCounts(l, fields) {
  return Object.fromEntries(
    fields.map((f) => [
      f,
      l.reduce((o, p) => ({ ...o, [p[f]]: (o[p[f]] ?? 0) + 1 }), {}),
    ]),
  );
}`, test: `return jsx({"f":"facetCounts","args":["[{ color: 'red', size: 'S' }, { color: 'red', size: 'M' }], ['color', 'size']","[], ['a']"]},[["{ color: { red: 2 }, size: { S: 1, M: 1 } }","{ color: { red: 2 }, size: { M: 1, S: 1 } }"],"{ a: {} }"]);` } },
    { exercise: { task: { en: `Write the function \`searchRank\`. Points for a search word: 3 if the name begins with it, 2 if it contains it, 1 if only the text contains it. Names sorted by points (then alphabetically), 0 points left out.

- \`searchRank([], 'x')\` → \`[]\``, hi: `Function \`searchRank\` likho. Search word ke points: naam usse shuru 3, naam mein 2, sirf text mein 1. Points se sorted naam (phir alphabetically), 0 chhodo.

- \`searchRank([], 'x')\` → \`[]\`` }, starter: `function searchRank(l, q) {
  
}`, solution: `function searchRank(l, q) {
  const p = (x) => {
    const n = x.name.toLowerCase();
    return n.startsWith(q)
      ? 3
      : n.includes(q)
        ? 2
        : x.text.toLowerCase().includes(q)
          ? 1
          : 0;
  };
  return l
    .filter(p)
    .sort((a, b) => p(b) - p(a) || a.name.localeCompare(b.name))
    .map((x) => x.name);
}`, test: `return jsx({"f":"searchRank","args":["[{ name: 'Tea cup', text: '' }, { name: 'Green tea', text: '' }, { name: 'Mug', text: 'for tea' }, { name: 'Pen', text: '' }], 'tea'","[], 'x'"]},["[\\"Tea cup\\", \\"Green tea\\", \\"Mug\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`reviewSummary\`. Stars of reviews: \`{ average, count, bars }\`, average one digit, bars = percent for 5, 4, 3, 2, 1 stars.

- \`reviewSummary([5, 5, 4, 1])\` → \`{ average: 3.8, count: 4, bars: [50, 25, 0, 0, 25] }\`
- \`reviewSummary([])\` → \`{ average: 0, count: 0, bars: [0, 0, 0, 0, 0] }\``, hi: `Function \`reviewSummary\` likho. Reviews ke stars: \`{ average, count, bars }\`, average ek digit, bars = 5, 4, 3, 2, 1 stars ke percent.

- \`reviewSummary([5, 5, 4, 1])\` → \`{ average: 3.8, count: 4, bars: [50, 25, 0, 0, 25] }\`
- \`reviewSummary([])\` → \`{ average: 0, count: 0, bars: [0, 0, 0, 0, 0] }\`` }, starter: `function reviewSummary(s) {
  
}`, solution: `function reviewSummary(s) {
  return {
    average: s.length
      ? Math.round((s.reduce((a, b) => a + b, 0) / s.length) * 10) / 10
      : 0,
    count: s.length,
    bars: [5, 4, 3, 2, 1].map((n) =>
      s.length
        ? Math.round((s.filter((x) => x === n).length / s.length) * 100)
        : 0,
    ),
  };
}`, test: 'return jsx({"f":"reviewSummary","args":["[5, 5, 4, 1]","[]"]},[["{ average: 3.8, count: 4, bars: [50, 25, 0, 0, 25] }","{ average: 3.8, bars: [50, 25, 0, 0, 25], count: 4 }"],["{ average: 0, count: 0, bars: [0, 0, 0, 0, 0] }","{ average: 0, bars: [0, 0, 0, 0, 0], count: 0 }"]]);' } },
    { exercise: { task: { en: `Write the function \`fairRating\`. A product with one 5-star review should not be on top. Rating with 10 imaginary reviews of 3.5: \`(sum + 35) / (n + 10)\`, two digits.

- \`fairRating([5])\` → \`3.64\`
- \`fairRating([5, 5, 5, 5, 5, 5, 5, 5, 5, 5])\` → \`4.25\``, hi: `Function \`fairRating\` likho. Ek 5-star review wala product sabse upar na aaye. 10 kalpanik 3.5 reviews ke saath: \`(sum + 35) / (n + 10)\`, do digits.

- \`fairRating([5])\` → \`3.64\`
- \`fairRating([5, 5, 5, 5, 5, 5, 5, 5, 5, 5])\` → \`4.25\`` }, starter: `function fairRating(s) {
  
}`, solution: `function fairRating(s) {
  return (
    Math.round(
      ((s.reduce((a, b) => a + b, 0) + 35) / (s.length + 10)) * 100,
    ) / 100
  );
}`, test: 'return jsx({"f":"fairRating","args":["[5]","[5, 5, 5, 5, 5, 5, 5, 5, 5, 5]","[]"]},["3.64","4.25","3.5"]);' } },
    { exercise: { task: { en: `Write the function \`variantName\`. SKU from product and options: \`('TSHIRT', { color: 'red', size: 'xl' })\` → \`'TSHIRT-RED-XL'\` (options alphabetically by key).

- \`variantName('TSHIRT', { size: 'xl', color: 'red' })\` → \`"TSHIRT-RED-XL"\`
- \`variantName('MUG', {})\` → \`"MUG"\``, hi: `Function \`variantName\` likho. Product aur options se SKU: \`('TSHIRT', { color: 'red', size: 'xl' })\` → \`'TSHIRT-RED-XL'\` (options key se alphabetically).

- \`variantName('TSHIRT', { size: 'xl', color: 'red' })\` → \`"TSHIRT-RED-XL"\`
- \`variantName('MUG', {})\` → \`"MUG"\`` }, starter: `function variantName(p, o) {
  
}`, solution: `function variantName(p, o) {
  return [
    p,
    ...Object.keys(o)
      .sort()
      .map((k) => o[k].toUpperCase()),
  ].join('-');
}`, test: `return jsx({"f":"variantName","args":["'TSHIRT', { size: 'xl', color: 'red' }","'MUG', {}"]},["\\"TSHIRT-RED-XL\\"","\\"MUG\\""]);` } },
    { exercise: { task: { en: `Write the function \`reserveStock\`. Reserve an order \`{ id: count }\` only if everything is there, otherwise change nothing: \`{ ok, stock }\`.

- \`reserveStock({ pen: 5, mug: 1 }, { pen: 2, mug: 1 })\` → \`{ ok: true, stock: { pen: 3, mug: 0 } }\`
- \`reserveStock({ pen: 5, mug: 0 }, { pen: 2, mug: 1 })\` → \`{ ok: false, stock: { pen: 5, mug: 0 } }\``, hi: `Function \`reserveStock\` likho. Order \`{ id: count }\` sirf sab ho toh reserve, warna kuch na badle: \`{ ok, stock }\`.

- \`reserveStock({ pen: 5, mug: 1 }, { pen: 2, mug: 1 })\` → \`{ ok: true, stock: { pen: 3, mug: 0 } }\`
- \`reserveStock({ pen: 5, mug: 0 }, { pen: 2, mug: 1 })\` → \`{ ok: false, stock: { pen: 5, mug: 0 } }\`` }, starter: `function reserveStock(stock, order) {
  
}`, solution: `function reserveStock(stock, order) {
  const ok = Object.entries(order).every(([k, n]) => (stock[k] ?? 0) >= n);
  return {
    ok,
    stock: ok
      ? Object.fromEntries(
          Object.entries(stock).map(([k, n]) => [k, n - (order[k] ?? 0)]),
        )
      : stock,
  };
}`, test: 'return jsx({"f":"reserveStock","args":["{ pen: 5, mug: 1 }, { pen: 2, mug: 1 }","{ pen: 5, mug: 0 }, { pen: 2, mug: 1 }"]},[["{ ok: true, stock: { pen: 3, mug: 0 } }","{ ok: true, stock: { mug: 0, pen: 3 } }"],["{ ok: false, stock: { pen: 5, mug: 0 } }","{ ok: false, stock: { mug: 0, pen: 5 } }"]]);' } },
    { exercise: { task: { en: `Write the function \`abandonedCarts\`. Carts \`{ user, minutes, items }\` that have something in them and have not been touched for 60 to 1440 minutes: names for the reminder mail.

- \`abandonedCarts([])\` → \`[]\``, hi: `Function \`abandonedCarts\` likho. Carts \`{ user, minutes, items }\` jinme kuch hai aur 60 se 1440 minutes se chhue nahi: reminder mail ke naam.

- \`abandonedCarts([])\` → \`[]\`` }, starter: `function abandonedCarts(l) {
  
}`, solution: `function abandonedCarts(l) {
  return l
    .filter((c) => c.items > 0 && c.minutes >= 60 && c.minutes <= 1440)
    .map((c) => c.user);
}`, test: `return jsx({"f":"abandonedCarts","args":["[{ user: 'A', minutes: 70, items: 2 }, { user: 'B', minutes: 5, items: 1 }, { user: 'C', minutes: 90, items: 0 }, { user: 'D', minutes: 5000, items: 1 }]","[]"]},["[\\"A\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`funnelRates\`. Visitors per step of the checkout: percent that go on from each step to the next (rounded).

- \`funnelRates([1000, 400, 200, 150])\` → \`[40, 50, 75]\`
- \`funnelRates([10])\` → \`[]\``, hi: `Function \`funnelRates\` likho. Checkout ke har step ke visitors: har step se agle tak kitne percent (rounded).

- \`funnelRates([1000, 400, 200, 150])\` → \`[40, 50, 75]\`
- \`funnelRates([10])\` → \`[]\`` }, starter: `function funnelRates(n) {
  
}`, solution: `function funnelRates(n) {
  return n.slice(1).map((x, i) => Math.round((x / n[i]) * 100));
}`, test: 'return jsx({"f":"funnelRates","args":["[1000, 400, 200, 150]","[10]"]},["[40, 50, 75]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`priceEnding\`. Marketing prices: round down to the next number that ends in 99 (at least 99).

- \`priceEnding(1234)\` → \`1199\`
- \`priceEnding(599)\` → \`599\``, hi: `Function \`priceEnding\` likho. Marketing prices: 99 par khatam hone wale agle number tak neeche round (kam se kam 99).

- \`priceEnding(1234)\` → \`1199\`
- \`priceEnding(599)\` → \`599\`` }, starter: `function priceEnding(p) {
  
}`, solution: `function priceEnding(p) {
  return Math.max(99, Math.floor((p + 1) / 100) * 100 - 1);
}`, test: 'return jsx({"f":"priceEnding","args":["1234","599","50","1200"]},["1199","599","99","1199"]);' } },
    { exercise: { task: { en: `Write the function \`deliveryDate\`. Working days from Monday to Friday: order date (ISO) plus \`n\` working days; after 14 o'clock one more.

- \`deliveryDate('2026-01-02', 10, 1)\` → \`"2026-01-05"\`
- \`deliveryDate('2026-01-02', 15, 1)\` → \`"2026-01-06"\``, hi: `Function \`deliveryDate\` likho. Monday se Friday working days: order date (ISO) plus \`n\` working days; 14 baje ke baad ek zyada.

- \`deliveryDate('2026-01-02', 10, 1)\` → \`"2026-01-05"\`
- \`deliveryDate('2026-01-02', 15, 1)\` → \`"2026-01-06"\`` }, starter: `function deliveryDate(iso, hour, n) {
  
}`, solution: `function deliveryDate(iso, hour, n) {
  const d = new Date(\`\${iso}T00:00Z\`);
  let left = n + (hour >= 14 ? 1 : 0);
  while (left > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (d.getUTCDay() % 6) left--;
  }
  return d.toISOString().slice(0, 10);
}`, test: `return jsx({"f":"deliveryDate","args":["'2026-01-02', 10, 1","'2026-01-02', 15, 1","'2026-01-05', 9, 3"]},["\\"2026-01-05\\"","\\"2026-01-06\\"","\\"2026-01-08\\""]);` } },
    { exercise: { task: { en: `Write the function \`returnAllowed\`. Return within \`days\` days after delivery, not for \`'food'\` and \`'underwear'\`, only unopened electronics.

- \`returnAllowed({ kind: 'books', opened: true }, 5, 10)\` → \`true\`
- \`returnAllowed({ kind: 'food' }, 1, 10)\` → \`false\``, hi: `Function \`returnAllowed\` likho. Delivery ke \`days\` din mein return, \`'food'\` aur \`'underwear'\` nahi, electronics sirf unopened.

- \`returnAllowed({ kind: 'books', opened: true }, 5, 10)\` → \`true\`
- \`returnAllowed({ kind: 'food' }, 1, 10)\` → \`false\`` }, starter: `function returnAllowed(item, since, days) {
  
}`, solution: `function returnAllowed(item, since, days) {
  return (
    since <= days &&
    !['food', 'underwear'].includes(item.kind) &&
    !(item.kind === 'electronics' && item.opened)
  );
}`, test: `return jsx({"f":"returnAllowed","args":["{ kind: 'books', opened: true }, 5, 10","{ kind: 'food' }, 1, 10","{ kind: 'electronics', opened: true }, 1, 10","{ kind: 'books' }, 11, 10"]},["true","false","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`productJson\`. Structured data for search engines: from \`{ name, price, stock }\` an object with \`'@type': 'Product'\`, \`name\` and \`offers: { '@type': 'Offer', price, priceCurrency: 'INR', availability: 'InStock' or 'OutOfStock' }\`.`, hi: `Function \`productJson\` likho. Search engines ke liye structured data: \`{ name, price, stock }\` se \`'@type': 'Product'\`, \`name\`, \`offers: { '@type': 'Offer', price, priceCurrency: 'INR', availability: 'InStock' ya 'OutOfStock' }\`.` }, starter: `function productJson({ name, price, stock }) {
  
}`, solution: `function productJson({ name, price, stock }) {
  return {
    '@type': 'Product',
    name,
    offers: {
      '@type': 'Offer',
      price,
      priceCurrency: 'INR',
      availability: stock > 0 ? 'InStock' : 'OutOfStock',
    },
  };
}`, test: `return jsx({"f":"productJson","args":["{ name: 'Mug', price: 240, stock: 3 }","{ name: 'Lamp', price: 850, stock: 0 }"]},[["{ \\"@type\\": \\"Product\\", name: \\"Mug\\", offers: { \\"@type\\": \\"Offer\\", price: 240, priceCurrency: \\"INR\\", availability: \\"InStock\\" } }","{ \\"@type\\": \\"Product\\", name: \\"Mug\\", offers: { \\"@type\\": \\"Offer\\", availability: \\"InStock\\", price: 240, priceCurrency: \\"INR\\" } }"],["{ \\"@type\\": \\"Product\\", name: \\"Lamp\\", offers: { \\"@type\\": \\"Offer\\", price: 850, priceCurrency: \\"INR\\", availability: \\"OutOfStock\\" } }","{ \\"@type\\": \\"Product\\", name: \\"Lamp\\", offers: { \\"@type\\": \\"Offer\\", availability: \\"OutOfStock\\", price: 850, priceCurrency: \\"INR\\" } }"]]);` } },
  ],
};
