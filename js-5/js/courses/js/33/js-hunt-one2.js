export default {
  id: 'js-hunt-one2',
  title: { en: 'Bug hunt: one too many, one too few (2)', hi: 'Bug hunt: Ek zyada, ek kam (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`twoSum\`: The positions \`[i, j]\` of two numbers with the sum \`target\`, or null. A Map remembers number → position, so one loop is enough.

\`twoSum([2, 7, 11, 15], 9)\` gives \`null\`. It should give \`[0, 1]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`twoSum\`: Do numbers ki positions \`[i, j]\` jinka jod \`target\`, ya null. Map number → position yaad rakhe, ek loop kaafi.

\`twoSum([2, 7, 11, 15], 9)\` \`null\` deta hai. Hona chahiye \`[0, 1]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function twoSum(list, target) {
  const seen = new Map();
  for (let i = 1; i < list.length; i++) {
    const need = target - list[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(list[i], i);
  }
  return null;
}`, solution: `function twoSum(list, target) {
  const seen = new Map();
  for (let i = 0; i < list.length; i++) {
    const need = target - list[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(list[i], i);
  }
  return null;
}`, test: 'return jsx({"f":"twoSum","args":["[2, 7, 11, 15], 9","[3, 3], 6","[1], 5"]},["[0, 1]","[0, 1]","null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`wordFrequencyTop\`: The three most frequent words of a text (small letters), ties by the alphabet.

\`wordFrequencyTop('the cat and the dog and the bird')\` gives \`["the", "and"]\`. It should give \`["the", "and", "bird"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`wordFrequencyTop\`: Text ke teen sabse zyada aane wale words (chhote akshar), barabar ho toh alphabet se.

\`wordFrequencyTop('the cat and the dog and the bird')\` \`["the", "and"]\` deta hai. Hona chahiye \`["the", "and", "bird"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function wordFrequencyTop(text) {
  const c = {};
  for (const w of text.toLowerCase().match(/[a-z]+/g) ?? [])
    c[w] = (c[w] ?? 0) + 1;
  return Object.keys(c)
    .sort((a, b) => c[b] - c[a] || (a < b ? -1 : 1))
    .slice(0, 3 - 1);
}`, solution: `function wordFrequencyTop(text) {
  const c = {};
  for (const w of text.toLowerCase().match(/[a-z]+/g) ?? [])
    c[w] = (c[w] ?? 0) + 1;
  return Object.keys(c)
    .sort((a, b) => c[b] - c[a] || (a < b ? -1 : 1))
    .slice(0, 3);
}`, test: `return jsx({"f":"wordFrequencyTop","args":["'the cat and the dog and the bird'","'b a'"]},["[\\"the\\", \\"and\\", \\"bird\\"]","[\\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`noTwice\`: Nobody wants five posts of the same person in a row. \`posts\` is a list of names in the order of the points. Take always the first post that is from somebody else than the one before; if there is none, take the first that is left.

\`noTwice(['a', 'a', 'a', 'b', 'c'])\` gives \`["a", "a", "b", "c", "a"]\`. It should give \`["a", "b", "a", "c", "a"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`noTwice\`: Ek hi insaan ke paanch posts lagataar kisi ko nahi chahiye. \`posts\` points ke order mein naam. Hamesha pehla post lo jo pichle wale se alag insaan ka ho; na ho toh bacha hua pehla.

\`noTwice(['a', 'a', 'a', 'b', 'c'])\` \`["a", "a", "b", "c", "a"]\` deta hai. Hona chahiye \`["a", "b", "a", "c", "a"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function noTwice(posts) {
  const left = [...posts];
  const out = [];
  while (left.length) {
    const i = Math.max(
      0,
      left.findIndex((p) => p !== out.at(-2)),
    );
    out.push(...left.splice(i, 1));
  }
  return out;
}`, solution: `function noTwice(posts) {
  const left = [...posts];
  const out = [];
  while (left.length) {
    const i = Math.max(
      0,
      left.findIndex((p) => p !== out.at(-1)),
    );
    out.push(...left.splice(i, 1));
  }
  return out;
}`, test: `return jsx({"f":"noTwice","args":["['a', 'a', 'a', 'b', 'c']","['a', 'a']","['a', 'b', 'a']"]},["[\\"a\\", \\"b\\", \\"a\\", \\"c\\", \\"a\\"]","[\\"a\\", \\"a\\"]","[\\"a\\", \\"b\\", \\"a\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`codeNumber\`: And back: from the text to the number (same 58 signs). A sign that does not belong to them: \`-1\`.

\`codeNumber('1')\` gives \`58\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`codeNumber\`: Aur wapas: text se number (wahi 58 signs). Koi aur sign: \`-1\`.

\`codeNumber('1')\` \`58\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function codeNumber(text) {
  const signs =
    '123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
  let n = 1;
  for (const c of text) {
    if (!signs.includes(c)) return -1;
    n = n * 58 + signs.indexOf(c);
  }
  return n;
}`, solution: `function codeNumber(text) {
  const signs =
    '123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
  let n = 0;
  for (const c of text) {
    if (!signs.includes(c)) return -1;
    n = n * 58 + signs.indexOf(c);
  }
  return n;
}`, test: `return jsx({"f":"codeNumber","args":["'1'","'Z'","'21'","'a0b'"]},["0","57","58","-1"]);` } },
    { exercise: { task: { en: `**Bug report.** \`parseHeader\`: The header of an HTTP answer: lines \`Name: value\` → object with small names.

\`parseHeader('Content-Type: text/html\\nX-Id: 5: a')\` gives \`{ "content-typ": "text/html", "x-i": "5: a" }\`. It should give \`{ "content-type": "text/html", "x-id": "5: a" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`parseHeader\`: HTTP jawab ka header: lines \`Name: value\` → chhote naamon wala object.

\`parseHeader('Content-Type: text/html\\nX-Id: 5: a')\` \`{ "content-typ": "text/html", "x-i": "5: a" }\` deta hai. Hona chahiye \`{ "content-type": "text/html", "x-id": "5: a" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function parseHeader(t) {
  return Object.fromEntries(
    t
      .split('\\n')
      .filter(Boolean)
      .map((l) => {
        const i = l.indexOf(':');
        return [l.slice(0, i - 1).toLowerCase(), l.slice(i + 1).trim()];
      }),
  );
}`, solution: `function parseHeader(t) {
  return Object.fromEntries(
    t
      .split('\\n')
      .filter(Boolean)
      .map((l) => {
        const i = l.indexOf(':');
        return [l.slice(0, i).toLowerCase(), l.slice(i + 1).trim()];
      }),
  );
}`, test: `return jsx({"f":"parseHeader","args":["'Content-Type: text/html\\\\nX-Id: 5: a'","''"]},["{ \\"content-type\\": \\"text/html\\", \\"x-id\\": \\"5: a\\" }","{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`hasCircle\`: \`next[i]\` tells where entry i leads (−1: end). Start at 0: do we ever run in a circle? Without a Set: slow and fast pointer.

\`hasCircle([-1])\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`hasCircle\`: \`next[i]\` batata hai entry i kahan jaati hai (−1: ant). 0 se: kya kabhi circle? Bina Set: slow aur fast pointer.

\`hasCircle([-1])\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function hasCircle(next) {
  let slow = 0;
  let fast = 1;
  for (;;) {
    fast = next[fast];
    if (fast === -1) return false;
    fast = next[fast];
    if (fast === -1) return false;
    slow = next[slow];
    if (slow === fast) return true;
  }
}`, solution: `function hasCircle(next) {
  let slow = 0;
  let fast = 0;
  for (;;) {
    fast = next[fast];
    if (fast === -1) return false;
    fast = next[fast];
    if (fast === -1) return false;
    slow = next[slow];
    if (slow === fast) return true;
  }
}`, test: 'return jsx({"f":"hasCircle","args":["[1, 2, 0]","[1, 2, -1]","[-1]","[1, 1]"]},["true","false","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`tokenBucket\`: Rate limit with a bucket: it holds \`size\` tokens, gets one new token every \`every\` ms (never more than \`size\`), each request takes one. Which requests (times in ms, ascending) are allowed?

\`tokenBucket([0, 500, 1000, 1500, 2000], 1, 1000)\` gives \`[false, true, false, true, false]\`. It should give \`[true, false, true, false, true]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`tokenBucket\`: Bucket se rate limit: \`size\` tokens, har \`every\` ms ek naya (\`size\` se zyada nahi), har request ek leti hai. Kaunsi requests (time ms, badhte) allowed?

\`tokenBucket([0, 500, 1000, 1500, 2000], 1, 1000)\` \`[false, true, false, true, false]\` deta hai. Hona chahiye \`[true, false, true, false, true]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function tokenBucket(times, size, every) {
  let tokens = size;
  let last = 1;
  return times.map((t) => {
    tokens = Math.min(size, tokens + (t - last) / every);
    last = t;
    if (tokens < 1) return false;
    tokens--;
    return true;
  });
}`, solution: `function tokenBucket(times, size, every) {
  let tokens = size;
  let last = 0;
  return times.map((t) => {
    tokens = Math.min(size, tokens + (t - last) / every);
    last = t;
    if (tokens < 1) return false;
    tokens--;
    return true;
  });
}`, test: 'return jsx({"f":"tokenBucket","args":["[0, 1, 2, 3], 2, 1000","[0, 500, 1000, 1500, 2000], 1, 1000"]},["[true, true, false, false]","[true, false, true, false, true]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`semanticSearch\`: Documents \`{ text, v }\` and the vector of the question: the \`k\` most similar texts.

\`semanticSearch([{ text: 'tea', v: [1, 0] }, { text: 'milk', v: [0.8, 0.6] }, { text: 'car', v: [0, 1] }], [1, 0.1], 2)\` gives \`["tea"]\`. It should give \`["tea", "milk"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`semanticSearch\`: Documents \`{ text, v }\` aur sawaal ka vector: \`k\` sabse similar texts.

\`semanticSearch([{ text: 'tea', v: [1, 0] }, { text: 'milk', v: [0.8, 0.6] }, { text: 'car', v: [0, 1] }], [1, 0.1], 2)\` \`["tea"]\` deta hai. Hona chahiye \`["tea", "milk"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function semanticSearch(docs, q, k) {
  const s = (a, b) =>
    a.reduce((t, v, i) => t + v * b[i], 0) /
    Math.hypot(...a) /
    Math.hypot(...b);
  return docs
    .toSorted((a, b) => s(b.v, q) - s(a.v, q))
    .slice(0, k - 1)
    .map((d) => d.text);
}`, solution: `function semanticSearch(docs, q, k) {
  const s = (a, b) =>
    a.reduce((t, v, i) => t + v * b[i], 0) /
    Math.hypot(...a) /
    Math.hypot(...b);
  return docs
    .toSorted((a, b) => s(b.v, q) - s(a.v, q))
    .slice(0, k)
    .map((d) => d.text);
}`, test: `return jsx({"f":"semanticSearch","args":["[{ text: 'tea', v: [1, 0] }, { text: 'milk', v: [0.8, 0.6] }, { text: 'car', v: [0, 1] }], [1, 0.1], 2","[{ text: 'x', v: [1, 1] }], [1, 0], 5"]},["[\\"tea\\", \\"milk\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`allOrders\`: All orders of the letters as a list: \`'abc'\` has 6. Take each letter as the first one and put it before all orders of the rest.

\`allOrders('abc')\` gives \`["bca", "cba"]\`. It should give \`["abc", "acb", "bac", "bca", "cab", "cba"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`allOrders\`: Letters ke saare order list mein: \`'abc'\` ke 6. Har letter ko pehla lo aur baaki ke saare orders ke aage lagao.

\`allOrders('abc')\` \`["bca", "cba"]\` deta hai. Hona chahiye \`["abc", "acb", "bac", "bca", "cab", "cba"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function allOrders(text) {
  if (text.length <= 1) return [text];
  const result = [];
  for (let i = 1; i < text.length; i++) {
    const rest = text.slice(0, i) + text.slice(i + 1);
    for (const order of allOrders(rest)) result.push(text[i] + order);
  }
  return result;
}`, solution: `function allOrders(text) {
  if (text.length <= 1) return [text];
  const result = [];
  for (let i = 0; i < text.length; i++) {
    const rest = text.slice(0, i) + text.slice(i + 1);
    for (const order of allOrders(rest)) result.push(text[i] + order);
  }
  return result;
}`, test: `return jsx({"f":"allOrders","args":["'abc'","'a'","'ab'"]},["[\\"abc\\", \\"acb\\", \\"bac\\", \\"bca\\", \\"cab\\", \\"cba\\"]","[\\"a\\"]","[\\"ab\\", \\"ba\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`guessRounds\`: A robot guesses a number between 1 and 100: it always takes the middle and learns "higher" or "lower". How many guesses until it hits \`secret\`?

\`guessRounds(1)\` gives \`7\`. It should give \`6\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`guessRounds\`: Robot 1 se 100 mein number guess karta hai: hamesha beech ka leta hai aur "bada" ya "chhota" jaanta hai. \`secret\` tak kitne guesses?

\`guessRounds(1)\` \`7\` deta hai. Hona chahiye \`6\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function guessRounds(secret) {
  let low = 0;
  let high = 100;
  let guesses = 0;
  while (true) {
    guesses++;
    const middle = Math.floor((low + high) / 2);
    if (middle === secret) return guesses;
    if (middle < secret) low = middle + 1;
    else high = middle - 1;
  }
}`, solution: `function guessRounds(secret) {
  let low = 1;
  let high = 100;
  let guesses = 0;
  while (true) {
    guesses++;
    const middle = Math.floor((low + high) / 2);
    if (middle === secret) return guesses;
    if (middle < secret) low = middle + 1;
    else high = middle - 1;
  }
}`, test: 'return jsx({"f":"guessRounds","args":["50","1","100","75"]},["1","6","7","2"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cardValue\`: The value of a hand for the game "21": \`['A♠', 'K♥', '5♦']\`: 2–10 their number, J Q K 10, an ace 11, or 1 if the sum would be above 21.

\`cardValue(['10♣', '9♣', '5♣'])\` gives \`14\`. It should give \`24\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cardValue\`: "21" game mein haath ki value: \`['A♠', 'K♥', '5♦']\`: 2–10 apna number, J Q K 10, ace 11, ya 21 se upar ho toh 1.

\`cardValue(['10♣', '9♣', '5♣'])\` \`14\` deta hai. Hona chahiye \`24\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cardValue(hand) {
  let sum = 0;
  let aces = 1;
  for (const c of hand) {
    const r = c.slice(0, -1);
    if (r === 'A') {
      aces++;
      sum += 11;
    } else sum += 'JQK'.includes(r) ? 10 : Number(r);
  }
  while (sum > 21 && aces) {
    sum -= 10;
    aces--;
  }
  return sum;
}`, solution: `function cardValue(hand) {
  let sum = 0;
  let aces = 0;
  for (const c of hand) {
    const r = c.slice(0, -1);
    if (r === 'A') {
      aces++;
      sum += 11;
    } else sum += 'JQK'.includes(r) ? 10 : Number(r);
  }
  while (sum > 21 && aces) {
    sum -= 10;
    aces--;
  }
  return sum;
}`, test: `return jsx({"f":"cardValue","args":["['A♠', 'K♥']","['A♠', 'K♥', '5♦']","['A♠', 'A♥', '9♦']","['10♣', '9♣', '5♣']"]},["21","16","21","24"]);` } },
    { exercise: { task: { en: `**Bug report.** \`boughtWith\`: The same in JavaScript: \`orders\` is a list of lists of product names. Which products were bought together with \`name\`, most often first (equal: alphabetically)? At most 3.

\`boughtWith([['cup', 'tea'], ['tea', 'cup', 'milk'], ['milk'], ['tea', 'honey']], 'tea')\` gives \`["cup", "honey"]\`. It should give \`["cup", "honey", "milk"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`boughtWith\`: Wahi JavaScript mein: \`orders\` product naamon ki lists. \`name\` ke saath kya kharida gaya, sabse zyada pehle (barabar: alphabetically)? Zyada se zyada 3.

\`boughtWith([['cup', 'tea'], ['tea', 'cup', 'milk'], ['milk'], ['tea', 'honey']], 'tea')\` \`["cup", "honey"]\` deta hai. Hona chahiye \`["cup", "honey", "milk"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function boughtWith(orders, name) {
  const n = new Map();
  for (const o of orders)
    if (o.includes(name))
      for (const p of o) if (p !== name) n.set(p, (n.get(p) ?? 0) + 1);
  return [...n]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3 - 1)
    .map(([p]) => p);
}`, solution: `function boughtWith(orders, name) {
  const n = new Map();
  for (const o of orders)
    if (o.includes(name))
      for (const p of o) if (p !== name) n.set(p, (n.get(p) ?? 0) + 1);
  return [...n]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([p]) => p);
}`, test: `return jsx({"f":"boughtWith","args":["[['cup', 'tea'], ['tea', 'cup', 'milk'], ['milk'], ['tea', 'honey']], 'tea'","[['a', 'b']], 'x'","[['a', 'e', 'd'], ['a', 'c', 'b']], 'a'"]},["[\\"cup\\", \\"honey\\", \\"milk\\"]","[]","[\\"b\\", \\"c\\", \\"d\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`diffOp\`: From the old and the new text find the smallest single operation \`{ at, del, ins }\` (same beginning, same end). No difference: \`{ at: length, del: 0, ins: '' }\`.

\`diffOp('abcabc', 'abc')\` gives \`{ at: 3, del: 2, ins: "" }\`. It should give \`{ at: 3, del: 3, ins: "" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`diffOp\`: Purane aur naye text se sabse chhota ek operation \`{ at, del, ins }\` (same shuruaat, same ant). Farq nahi: \`{ at: length, del: 0, ins: '' }\`.

\`diffOp('abcabc', 'abc')\` \`{ at: 3, del: 2, ins: "" }\` deta hai. Hona chahiye \`{ at: 3, del: 3, ins: "" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function diffOp(a, b) {
  let s = 0;
  while (s < a.length && s < b.length && a[s] === b[s]) s++;
  let e = 1;
  while (
    e < a.length - s &&
    e < b.length - s &&
    a[a.length - 1 - e] === b[b.length - 1 - e]
  )
    e++;
  return { at: s, del: a.length - s - e, ins: b.slice(s, b.length - e) };
}`, solution: `function diffOp(a, b) {
  let s = 0;
  while (s < a.length && s < b.length && a[s] === b[s]) s++;
  let e = 0;
  while (
    e < a.length - s &&
    e < b.length - s &&
    a[a.length - 1 - e] === b[b.length - 1 - e]
  )
    e++;
  return { at: s, del: a.length - s - e, ins: b.slice(s, b.length - e) };
}`, test: `return jsx({"f":"diffOp","args":["'Hello world', 'Hello big world'","'abcabc', 'abc'","'same', 'same'","'cat', 'cut'"]},["{ at: 6, del: 0, ins: \\"big \\" }","{ at: 3, del: 3, ins: \\"\\" }","{ at: 4, del: 0, ins: \\"\\" }","{ at: 1, del: 1, ins: \\"u\\" }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`freeName\`: A name that exists already gets a number: \`photo.jpg\` → \`photo (1).jpg\`, then \`photo (2).jpg\`; files without an ending as well.

\`freeName('photo.jpg', ['photo.jpg', 'photo (1).jpg'])\` gives \`"photo (0).jpg"\`. It should give \`"photo (2).jpg"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`freeName\`: Naam pehle se ho toh number: \`photo.jpg\` → \`photo (1).jpg\`, phir \`photo (2).jpg\`; bina ending wali files bhi.

\`freeName('photo.jpg', ['photo.jpg', 'photo (1).jpg'])\` \`"photo (0).jpg"\` deta hai. Hona chahiye \`"photo (2).jpg"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function freeName(name, taken) {
  if (!taken.includes(name)) return name;
  const dot = name.lastIndexOf('.');
  const [base, end] =
    dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, ''];
  for (let i = 0; ; i++)
    if (!taken.includes(\`\${base} (\${i})\${end}\`))
      return \`\${base} (\${i})\${end}\`;
}`, solution: `function freeName(name, taken) {
  if (!taken.includes(name)) return name;
  const dot = name.lastIndexOf('.');
  const [base, end] =
    dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, ''];
  for (let i = 1; ; i++)
    if (!taken.includes(\`\${base} (\${i})\${end}\`))
      return \`\${base} (\${i})\${end}\`;
}`, test: `return jsx({"f":"freeName","args":["'photo.jpg', ['photo.jpg', 'photo (1).jpg']","'notes', ['notes']","'a.txt', []"]},["\\"photo (2).jpg\\"","\\"notes (1)\\"","\\"a.txt\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`missingChunks\`: Big files go up in pieces of \`size\` bytes. \`got\` holds the numbers of the pieces that arrived (from 0) before the network broke. Give the ranges that are still missing: \`[[from, to], …]\` in bytes (\`to\` not included), neighbours joined.

\`missingChunks(900, 300, [])\` gives \`[[300, 900]]\`. It should give \`[[0, 900]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`missingChunks\`: Badi files \`size\` bytes ke tukdon mein jaati hain. \`got\` mein pahunche tukdon ke numbers (0 se), phir network toota. Baaki ranges do: \`[[from, to], …]\` bytes mein (\`to\` shaamil nahi), padosi jude.

\`missingChunks(900, 300, [])\` \`[[300, 900]]\` deta hai. Hona chahiye \`[[0, 900]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function missingChunks(length, size, got) {
  const out = [];
  for (let i = 1; i * size < length; i++) {
    if (got.includes(i)) continue;
    const [a, b] = [i * size, Math.min(length, (i + 1) * size)];
    if (out.length && out.at(-1)[1] === a) out.at(-1)[1] = b;
    else out.push([a, b]);
  }
  return out;
}`, solution: `function missingChunks(length, size, got) {
  const out = [];
  for (let i = 0; i * size < length; i++) {
    if (got.includes(i)) continue;
    const [a, b] = [i * size, Math.min(length, (i + 1) * size)];
    if (out.length && out.at(-1)[1] === a) out.at(-1)[1] = b;
    else out.push([a, b]);
  }
  return out;
}`, test: 'return jsx({"f":"missingChunks","args":["1000, 300, [0, 2]","900, 300, []","600, 300, [0, 1]"]},["[[300, 600], [900, 1000]]","[[0, 900]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`matchRoute\`: The heart of a router: pattern \`/product/:id\` and path \`/product/7\` give \`{ id: '7' }\`. No match: \`null\`.

\`matchRoute('/product/:id', '/product/7')\` gives \`{ ":id": "7" }\`. It should give \`{ id: "7" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`matchRoute\`: Router ka dil: pattern \`/product/:id\` aur path \`/product/7\` se \`{ id: '7' }\`. Match nahi: \`null\`.

\`matchRoute('/product/:id', '/product/7')\` \`{ ":id": "7" }\` deta hai. Hona chahiye \`{ id: "7" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function matchRoute(pattern, path) {
  const a = pattern.split('/');
  const b = path.split('/');
  if (a.length !== b.length) return null;
  const params = {};
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith(':'))
      params[a[i].slice(0)] = decodeURIComponent(b[i]);
    else if (a[i] !== b[i]) return null;
  }
  return params;
}`, solution: `function matchRoute(pattern, path) {
  const a = pattern.split('/');
  const b = path.split('/');
  if (a.length !== b.length) return null;
  const params = {};
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith(':'))
      params[a[i].slice(1)] = decodeURIComponent(b[i]);
    else if (a[i] !== b[i]) return null;
  }
  return params;
}`, test: `return jsx({"f":"matchRoute","args":["'/product/:id', '/product/7'","'/user/:name/post/:n', '/user/asha/post/3'","'/about', '/about'","'/product/:id', '/cart/7'","'/product/:id', '/product/7/edit'"]},["{ id: \\"7\\" }",["{ name: \\"asha\\", n: \\"3\\" }","{ n: \\"3\\", name: \\"asha\\" }"],"{}","null","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`visibleTrees\`: How many trees can be seen from the edge? A tree is visible if all trees in one direction to the edge are smaller.

\`visibleTrees([[3, 0, 3], [2, 5, 1], [6, 5, 3]])\` gives \`8\`. It should give \`9\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`visibleTrees\`: Kinare se kitne ped dikhte hain? Ped dikhta hai agar ek disha mein kinare tak saare chhote.

\`visibleTrees([[3, 0, 3], [2, 5, 1], [6, 5, 3]])\` \`8\` deta hai. Hona chahiye \`9\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function visibleTrees(g) {
  let n = 0;
  g.forEach((row, y) =>
    row.forEach((h, x) => {
      const col = g.map((r) => r[x]);
      if (
        [
          row.slice(0, x),
          row.slice(x + 1),
          col.slice(0, y - 1),
          col.slice(y + 1),
        ].some((l) => l.every((v) => v < h))
      )
        n++;
    }),
  );
  return n;
}`, solution: `function visibleTrees(g) {
  let n = 0;
  g.forEach((row, y) =>
    row.forEach((h, x) => {
      const col = g.map((r) => r[x]);
      if (
        [
          row.slice(0, x),
          row.slice(x + 1),
          col.slice(0, y),
          col.slice(y + 1),
        ].some((l) => l.every((v) => v < h))
      )
        n++;
    }),
  );
  return n;
}`, test: 'return jsx({"f":"visibleTrees","args":["[[3, 0, 3], [2, 5, 1], [6, 5, 3]]","[[1]]","[[5, 5, 5], [5, 1, 5], [5, 5, 5]]"]},["9","1","8"]);' } },
    { exercise: { task: { en: `**Bug report.** \`thread\`: A long text becomes a thread: pieces of at most \`max\` signs, only between words, each with \` (1/3)\` at its end (which counts, take 6 signs for it). If the text fits, leave it as it is.

\`thread('one two three four five', 16)\` gives \`["five (1/1)"]\`. It should give \`["one two (1/3)", "three four (2/3)", "five (3/3)"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`thread\`: Lamba text thread bane: max \`max\` signs ke tukde, sirf words ke beech, har ek ke ant mein \` (1/3)\` (ginta hai, 6 signs maano). Fit ho toh waisa hi.

\`thread('one two three four five', 16)\` \`["five (1/1)"]\` deta hai. Hona chahiye \`["one two (1/3)", "three four (2/3)", "five (3/3)"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function thread(text, max) {
  if (text.length <= max) return [text];
  const out = [''];
  for (const word of text.split(' ')) {
    const next = out.at(-2) ? \`\${out.at(-1)} \${word}\` : word;
    if (next.length <= max - 6 || !out.at(-1)) out[out.length - 1] = next;
    else out.push(word);
  }
  return out.map((t, i) => \`\${t} (\${i + 1}/\${out.length})\`);
}`, solution: `function thread(text, max) {
  if (text.length <= max) return [text];
  const out = [''];
  for (const word of text.split(' ')) {
    const next = out.at(-1) ? \`\${out.at(-1)} \${word}\` : word;
    if (next.length <= max - 6 || !out.at(-1)) out[out.length - 1] = next;
    else out.push(word);
  }
  return out.map((t, i) => \`\${t} (\${i + 1}/\${out.length})\`);
}`, test: `return jsx({"f":"thread","args":["'one two three four five', 16","'short', 16","'aaaa bbbb cccc', 12"]},["[\\"one two (1/3)\\", \\"three four (2/3)\\", \\"five (3/3)\\"]","[\\"short\\"]","[\\"aaaa (1/3)\\", \\"bbbb (2/3)\\", \\"cccc (3/3)\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`cheapFlight\`: Cheapest way with at most \`max\` changes: \`flights\` = \`[['PNQ', 'DEL', 4200], …]\`. Give the price from \`a\` to \`b\` or \`-1\`.

\`cheapFlight([['PNQ', 'DEL', 4200], ['PNQ', 'GOI', 1500], ['GOI', 'DEL', 2000]], 'PNQ', 'DEL', 1)\` gives \`4200\`. It should give \`3500\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cheapFlight\`: Sabse sasta raasta max \`max\` changes ke saath: \`flights\` = \`[['PNQ', 'DEL', 4200], …]\`. \`a\` se \`b\` ki price ya \`-1\`.

\`cheapFlight([['PNQ', 'DEL', 4200], ['PNQ', 'GOI', 1500], ['GOI', 'DEL', 2000]], 'PNQ', 'DEL', 1)\` \`4200\` deta hai. Hona chahiye \`3500\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cheapFlight(flights, a, b, max) {
  let cost = { [a]: 0 };
  for (let i = 1; i <= max; i++) {
    const next = { ...cost };
    for (const [from, to, price] of flights)
      if (
        cost[from] !== undefined &&
        cost[from] + price < (next[to] ?? Infinity)
      )
        next[to] = cost[from] + price;
    cost = next;
  }
  return cost[b] ?? -1;
}`, solution: `function cheapFlight(flights, a, b, max) {
  let cost = { [a]: 0 };
  for (let i = 0; i <= max; i++) {
    const next = { ...cost };
    for (const [from, to, price] of flights)
      if (
        cost[from] !== undefined &&
        cost[from] + price < (next[to] ?? Infinity)
      )
        next[to] = cost[from] + price;
    cost = next;
  }
  return cost[b] ?? -1;
}`, test: `return jsx({"f":"cheapFlight","args":["[['PNQ', 'DEL', 4200], ['PNQ', 'GOI', 1500], ['GOI', 'DEL', 2000]], 'PNQ', 'DEL', 1","[['PNQ', 'DEL', 4200], ['PNQ', 'GOI', 1500], ['GOI', 'DEL', 2000]], 'PNQ', 'DEL', 0","[], 'A', 'B', 3"]},["3500","4200","-1"]);` } },
    { exercise: { task: { en: `**Bug report.** \`editDistance\`: How many steps (insert, delete or replace a letter) turn \`a\` into \`b\`? Fill a table row by row.

\`editDistance('kitten', 'sitting')\` gives \`NaN\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`editDistance\`: \`a\` ko \`b\` banane mein kitne steps (akshar jodna, hatana, badalna)? Table row-by-row bharo.

\`editDistance('kitten', 'sitting')\` \`NaN\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function editDistance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 0; j <= b.length; j++) {
      next[j] =
        a[i - 1] === b[j - 1]
          ? row[j - 1]
          : 1 + Math.min(row[j - 1], row[j], next[j - 1]);
    }
    row = next;
  }
  return row[b.length];
}`, solution: `function editDistance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] =
        a[i - 1] === b[j - 1]
          ? row[j - 1]
          : 1 + Math.min(row[j - 1], row[j], next[j - 1]);
    }
    row = next;
  }
  return row[b.length];
}`, test: `return jsx({"f":"editDistance","args":["'kitten', 'sitting'","'a', 'a'","'', 'abc'"]},["3","0","3"]);` } },
    { exercise: { task: { en: `**Bug report.** \`htmlTree\`: A simple HTML text without attributes → \`{ tag, children }\`, texts as strings.

\`htmlTree('<ul><li>A</li><li>B<b>!</b></li></ul>')\` gives \`{ tag: "ul", children: [{ tag: "li", children: [] }, "A", { tag: "li", children: [{ tag: "b", children: [] }, "!"] }, "B"] }\`. It should give \`{ tag: "ul", children: [{ tag: "li", children: ["A"] }, { tag: "li", children: ["B", { tag: "b", children: ["!"] }] }] }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`htmlTree\`: Bina attributes ka simple HTML → \`{ tag, children }\`, texts strings.

\`htmlTree('<ul><li>A</li><li>B<b>!</b></li></ul>')\` \`{ tag: "ul", children: [{ tag: "li", children: [] }, "A", { tag: "li", children: [{ tag: "b", children: [] }, "!"] }, "B"] }\` deta hai. Hona chahiye \`{ tag: "ul", children: [{ tag: "li", children: ["A"] }, { tag: "li", children: ["B", { tag: "b", children: ["!"] }] }] }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function htmlTree(html) {
  const root = { children: [] };
  const stack = [root];
  for (const [t] of html.matchAll(/<\\/?\\w+>|[^<]+/g)) {
    if (t.startsWith('</')) stack.pop();
    else if (t[0] === '<') {
      const n = { tag: t.slice(1, -1), children: [] };
      stack.at(-1).children.push(n);
      stack.push(n);
    } else stack.at(-2).children.push(t);
  }
  return root.children[0];
}`, solution: `function htmlTree(html) {
  const root = { children: [] };
  const stack = [root];
  for (const [t] of html.matchAll(/<\\/?\\w+>|[^<]+/g)) {
    if (t.startsWith('</')) stack.pop();
    else if (t[0] === '<') {
      const n = { tag: t.slice(1, -1), children: [] };
      stack.at(-1).children.push(n);
      stack.push(n);
    } else stack.at(-1).children.push(t);
  }
  return root.children[0];
}`, test: `return jsx({"f":"htmlTree","args":["'<ul><li>A</li><li>B<b>!</b></li></ul>'","'<p></p>'"]},[["{ tag: \\"ul\\", children: [{ tag: \\"li\\", children: [\\"A\\"] }, { tag: \\"li\\", children: [\\"B\\", { tag: \\"b\\", children: [\\"!\\"] }] }] }","{ children: [{ children: [\\"A\\"], tag: \\"li\\" }, { children: [\\"B\\", { children: [\\"!\\"], tag: \\"b\\" }], tag: \\"li\\" }], tag: \\"ul\\" }"],["{ tag: \\"p\\", children: [] }","{ children: [], tag: \\"p\\" }"]]);` } },
    { exercise: { task: { en: `**Bug report.** \`cssParse\`: Simple CSS → \`{ selector: { property: value } }\`.

\`cssParse('a { color: red; margin: 0 }\\n.b{top:1px}')\` gives \`{ a: { colo: "red", margi: "0" }, ".b": { to: "1px" } }\`. It should give \`{ a: { color: "red", margin: "0" }, ".b": { top: "1px" } }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cssParse\`: Simple CSS → \`{ selector: { property: value } }\`.

\`cssParse('a { color: red; margin: 0 }\\n.b{top:1px}')\` \`{ a: { colo: "red", margi: "0" }, ".b": { to: "1px" } }\` deta hai. Hona chahiye \`{ a: { color: "red", margin: "0" }, ".b": { top: "1px" } }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cssParse(css) {
  return Object.fromEntries(
    [...css.matchAll(/([^{}]+)\\{([^}]*)\\}/g)].map(([, s, body]) => [
      s.trim(),
      Object.fromEntries(
        body
          .split(';')
          .filter((d) => d.trim())
          .map((d) => {
            const i = d.indexOf(':');
            return [d.slice(0, i - 1).trim(), d.slice(i + 1).trim()];
          }),
      ),
    ]),
  );
}`, solution: `function cssParse(css) {
  return Object.fromEntries(
    [...css.matchAll(/([^{}]+)\\{([^}]*)\\}/g)].map(([, s, body]) => [
      s.trim(),
      Object.fromEntries(
        body
          .split(';')
          .filter((d) => d.trim())
          .map((d) => {
            const i = d.indexOf(':');
            return [d.slice(0, i).trim(), d.slice(i + 1).trim()];
          }),
      ),
    ]),
  );
}`, test: `return jsx({"f":"cssParse","args":["'a { color: red; margin: 0 }\\\\n.b{top:1px}'","''"]},[["{ a: { color: \\"red\\", margin: \\"0\\" }, \\".b\\": { top: \\"1px\\" } }","{ \\".b\\": { top: \\"1px\\" }, a: { color: \\"red\\", margin: \\"0\\" } }"],"{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`smartShuffle\`: No artist twice in a row if possible: always take the artist with the most songs left who was not last (equal: alphabetically). Input \`{ artist: count }\`.

\`smartShuffle({ A: 3, B: 1, C: 1 })\` gives \`["A", "A", "B", "C", "A"]\`. It should give \`["A", "B", "A", "C", "A"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`smartShuffle\`: Ho sake toh ek artist lagataar nahi: hamesha sabse zyada bache gaane wala jo pichhla nahi (barabar: alphabetically). Input \`{ artist: count }\`.

\`smartShuffle({ A: 3, B: 1, C: 1 })\` \`["A", "A", "B", "C", "A"]\` deta hai. Hona chahiye \`["A", "B", "A", "C", "A"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function smartShuffle(songs) {
  const left = { ...songs };
  const out = [];
  for (;;) {
    const can = Object.keys(left).filter((a) => left[a] > 0);
    if (!can.length) return out;
    const other = can.filter((a) => a !== out.at(-2));
    const pick = (other.length ? other : can).sort(
      (a, b) => left[b] - left[a] || (a < b ? -1 : 1),
    )[0];
    left[pick]--;
    out.push(pick);
  }
}`, solution: `function smartShuffle(songs) {
  const left = { ...songs };
  const out = [];
  for (;;) {
    const can = Object.keys(left).filter((a) => left[a] > 0);
    if (!can.length) return out;
    const other = can.filter((a) => a !== out.at(-1));
    const pick = (other.length ? other : can).sort(
      (a, b) => left[b] - left[a] || (a < b ? -1 : 1),
    )[0];
    left[pick]--;
    out.push(pick);
  }
}`, test: 'return jsx({"f":"smartShuffle","args":["{ A: 3, B: 1, C: 1 }","{ A: 2 }"]},["[\\"A\\", \\"B\\", \\"A\\", \\"C\\", \\"A\\"]","[\\"A\\", \\"A\\"]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`nonogramRow\`: All ways to fill a row of \`n\` fields with these blocks (at least one gap between them), as texts of \`#\` and \`.\`.

\`nonogramRow(5, [2, 1])\` gives \`[]\`. It should give \`["##.#.", "##..#", ".##.#"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nonogramRow\`: \`n\` fields ki row in blocks se bharne ke saare tareeke (beech mein kam se kam ek gap), \`#\` aur \`.\` ke texts.

\`nonogramRow(5, [2, 1])\` \`[]\` deta hai. Hona chahiye \`["##.#.", "##..#", ".##.#"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nonogramRow(n, blocks) {
  if (!blocks.length) return ['.'.repeat(n)];
  const [b, ...rest] = blocks;
  const out = [];
  for (let i = 1; i + b <= n; i++) {
    const head = '.'.repeat(i) + '#'.repeat(b);
    if (!rest.length) out.push(head + '.'.repeat(n - i - b));
    else if (i + b < n)
      for (const r of nonogramRow(n - i - b - 1, rest))
        if (r.includes('#')) out.push(\`\${head}.\${r}\`);
  }
  return out;
}`, solution: `function nonogramRow(n, blocks) {
  if (!blocks.length) return ['.'.repeat(n)];
  const [b, ...rest] = blocks;
  const out = [];
  for (let i = 0; i + b <= n; i++) {
    const head = '.'.repeat(i) + '#'.repeat(b);
    if (!rest.length) out.push(head + '.'.repeat(n - i - b));
    else if (i + b < n)
      for (const r of nonogramRow(n - i - b - 1, rest))
        if (r.includes('#')) out.push(\`\${head}.\${r}\`);
  }
  return out;
}`, test: 'return jsx({"f":"nonogramRow","args":["5, [2, 1]","3, [3]","2, []"]},["[\\"##.#.\\", \\"##..#\\", \\".##.#\\"]","[\\"###\\"]","[\\"..\\"]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`newestFitting\`: From a list of versions the newest that fits the range (\`^\` only), or null.

\`newestFitting(['1.0.0', '1.4.2', '1.10.0', '2.0.0'], '^1.2.0')\` gives \`null\`. It should give \`"1.10.0"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`newestFitting\`: Versions ki list se range (\`^\` hi) mein fit sabse naya, ya null.

\`newestFitting(['1.0.0', '1.4.2', '1.10.0', '2.0.0'], '^1.2.0')\` \`null\` deta hai. Hona chahiye \`"1.10.0"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function newestFitting(versions, range) {
  const [M, m, p] = range.slice(0).split('.').map(Number);
  const key = (v) => v.split('.').map(Number);
  return (
    versions
      .filter((v) => {
        const [a, b, c] = key(v);
        return a === M && (b > m || (b === m && c >= p));
      })
      .sort((x, y) => {
        const a = key(x);
        const b = key(y);
        return b[1] - a[1] || b[2] - a[2];
      })[0] ?? null
  );
}`, solution: `function newestFitting(versions, range) {
  const [M, m, p] = range.slice(1).split('.').map(Number);
  const key = (v) => v.split('.').map(Number);
  return (
    versions
      .filter((v) => {
        const [a, b, c] = key(v);
        return a === M && (b > m || (b === m && c >= p));
      })
      .sort((x, y) => {
        const a = key(x);
        const b = key(y);
        return b[1] - a[1] || b[2] - a[2];
      })[0] ?? null
  );
}`, test: `return jsx({"f":"newestFitting","args":["['1.0.0', '1.4.2', '1.10.0', '2.0.0'], '^1.2.0'","['0.9.0'], '^1.0.0'"]},["\\"1.10.0\\"","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`matchFind\`: Three in a row: \`grid\` = texts of the same length. Give all fields \`y × width + x\` that belong to a row or column of at least three equal signs (ascending).

\`matchFind(['aab', 'bab', 'bbb'])\` gives \`[6, 7, 8]\`. It should give \`[2, 5, 6, 7, 8]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`matchFind\`: Teen in a row: \`grid\` = same length ke texts. Saare fields \`y × width + x\` jo kam se kam teen same signs ki row ya column mein (chhote se bade).

\`matchFind(['aab', 'bab', 'bbb'])\` \`[6, 7, 8]\` deta hai. Hona chahiye \`[2, 5, 6, 7, 8]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function matchFind(grid) {
  const w = grid[0].length;
  const hit = new Set();
  for (let y = 1; y < grid.length; y++)
    for (let x = 0; x < w; x++)
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
      ]) {
        const line = [0, 1, 2].map((k) => [x + dx * k, y + dy * k]);
        if (line.every(([a, b]) => grid[b]?.[a] === grid[y][x]))
          for (const [a, b] of line) hit.add(b * w + a);
      }
  return [...hit].sort((p, q) => p - q);
}`, solution: `function matchFind(grid) {
  const w = grid[0].length;
  const hit = new Set();
  for (let y = 0; y < grid.length; y++)
    for (let x = 0; x < w; x++)
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
      ]) {
        const line = [0, 1, 2].map((k) => [x + dx * k, y + dy * k]);
        if (line.every(([a, b]) => grid[b]?.[a] === grid[y][x]))
          for (const [a, b] of line) hit.add(b * w + a);
      }
  return [...hit].sort((p, q) => p - q);
}`, test: `return jsx({"f":"matchFind","args":["['aab', 'bab', 'bbb']","['abc', 'abc', 'abd']","['ab', 'ba']"]},["[2, 5, 6, 7, 8]","[0, 1, 3, 4, 6, 7]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`threeSum\`: All different triples (sorted) with the sum 0.

\`threeSum([0, 0, 0, 0])\` gives \`[]\`. It should give \`[[0, 0, 0]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`threeSum\`: Jod 0 wale saare alag triples (sorted).

\`threeSum([0, 0, 0, 0])\` \`[]\` deta hai. Hona chahiye \`[[0, 0, 0]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function threeSum(list) {
  const l = list.toSorted((a, b) => a - b);
  const out = [];
  for (let i = 1; i < l.length - 2; i++) {
    if (i && l[i] === l[i - 1]) continue;
    let a = i + 1;
    let b = l.length - 1;
    while (a < b) {
      const s = l[i] + l[a] + l[b];
      if (s === 0) {
        out.push([l[i], l[a], l[b]]);
        while (l[a] === l[a + 1]) a++;
        a++;
        b--;
      } else if (s < 0) a++;
      else b--;
    }
  }
  return out;
}`, solution: `function threeSum(list) {
  const l = list.toSorted((a, b) => a - b);
  const out = [];
  for (let i = 0; i < l.length - 2; i++) {
    if (i && l[i] === l[i - 1]) continue;
    let a = i + 1;
    let b = l.length - 1;
    while (a < b) {
      const s = l[i] + l[a] + l[b];
      if (s === 0) {
        out.push([l[i], l[a], l[b]]);
        while (l[a] === l[a + 1]) a++;
        a++;
        b--;
      } else if (s < 0) a++;
      else b--;
    }
  }
  return out;
}`, test: 'return jsx({"f":"threeSum","args":["[-1, 0, 1, 2, -1, -4]","[0, 0, 0, 0]","[1, 2]"]},["[[-1, -1, 2], [-1, 0, 1]]","[[0, 0, 0]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`lightsSolve\`: Find the shortest way to switch all lights off: each field is pressed at most once, so there are only 512 possibilities. Give the pressed fields (smallest number; equal: the first in counting order of the bits 0 … 8), otherwise \`null\`.

\`lightsSolve('.........')\` gives \`null\`. It should give \`[]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lightsSolve\`: Saari lights band karne ka sabse chhota tareeka: har field max ek baar, yaani sirf 512 options. Dabe fields do (sabse kam; barabar: bits 0 … 8 ki ginti mein pehla), warna \`null\`.

\`lightsSolve('.........')\` \`null\` deta hai. Hona chahiye \`[]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lightsSolve(field) {
  const press = (f, i) =>
    [...f]
      .map((c, k) =>
        k === i ||
        Math.abs(k - i) === 3 ||
        (Math.abs(k - i) === 1 && Math.floor(k / 3) === Math.floor(i / 3))
          ? c === '#'
            ? '.'
            : '#'
          : c,
      )
      .join('');
  let best = null;
  for (let m = 1; m < 512; m++) {
    const list = [...Array(9).keys()].filter((i) => m & (1 << i));
    if (best && list.length >= best.length) continue;
    if (!list.reduce(press, field).includes('#')) best = list;
  }
  return best;
}`, solution: `function lightsSolve(field) {
  const press = (f, i) =>
    [...f]
      .map((c, k) =>
        k === i ||
        Math.abs(k - i) === 3 ||
        (Math.abs(k - i) === 1 && Math.floor(k / 3) === Math.floor(i / 3))
          ? c === '#'
            ? '.'
            : '#'
          : c,
      )
      .join('');
  let best = null;
  for (let m = 0; m < 512; m++) {
    const list = [...Array(9).keys()].filter((i) => m & (1 << i));
    if (best && list.length >= best.length) continue;
    if (!list.reduce(press, field).includes('#')) best = list;
  }
  return best;
}`, test: `return jsx({"f":"lightsSolve","args":["'.#.###.#.'","'.........'","'#.#......'"]},["[4]","[]","[3, 5, 6, 8]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`cryptarithm\`: Solve \`A + B = C\` with letters for digits (different letters, different digits, no 0 in front): \`['TO', 'GO', 'OUT']\` gives the object with the smallest solution found in the order of digits, or null.

\`cryptarithm(['TO', 'GO', 'OUT'])\` gives \`null\`. It should give \`{ T: 2, O: 1, G: 8, U: 0 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cryptarithm\`: Letters wala \`A + B = C\` hal karo (alag letters, alag digits, aage 0 nahi): \`['TO', 'GO', 'OUT']\` object de, ya null.

\`cryptarithm(['TO', 'GO', 'OUT'])\` \`null\` deta hai. Hona chahiye \`{ T: 2, O: 1, G: 8, U: 0 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cryptarithm([a, b, c]) {
  const letters = [...new Set(a + b + c)];
  const val = (w, m) => [...w].reduce((n, l) => n * 10 + m[l], 0);
  const go = (i, m, used) => {
    if (i === letters.length)
      return val(a, m) + val(b, m) === val(c, m) ? m : null;
    for (let d = 1; d < 10; d++) {
      if (
        used.has(d) ||
        (d === 0 && [a, b, c].some((w) => w[0] === letters[i]))
      )
        continue;
      const r = go(i + 1, { ...m, [letters[i]]: d }, new Set(used).add(d));
      if (r) return r;
    }
    return null;
  };
  return go(0, {}, new Set());
}`, solution: `function cryptarithm([a, b, c]) {
  const letters = [...new Set(a + b + c)];
  const val = (w, m) => [...w].reduce((n, l) => n * 10 + m[l], 0);
  const go = (i, m, used) => {
    if (i === letters.length)
      return val(a, m) + val(b, m) === val(c, m) ? m : null;
    for (let d = 0; d < 10; d++) {
      if (
        used.has(d) ||
        (d === 0 && [a, b, c].some((w) => w[0] === letters[i]))
      )
        continue;
      const r = go(i + 1, { ...m, [letters[i]]: d }, new Set(used).add(d));
      if (r) return r;
    }
    return null;
  };
  return go(0, {}, new Set());
}`, test: `return jsx({"f":"cryptarithm","args":["['TO', 'GO', 'OUT']","['A', 'A', 'A']"]},[["{ T: 2, O: 1, G: 8, U: 0 }","{ G: 8, O: 1, T: 2, U: 0 }"],"null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`dayLines\`: Messages \`[{ at: '2026-03-02T10:00', text }]\` (sorted) get lines between the days: \`['— 2 Mar —', 'a', 'b', '— 3 Mar —', 'c']\`; \`today\` is a date \`'2026-03-03'\`: for it \`Today\`, for the day before \`Yesterday\`.

\`dayLines([{ at: '2026-03-01T10:00', text: 'a' }, { at: '2026-03-02T09:00', text: 'b' }, { at: '2026-03-02T11:00', text: 'c' }, { at: '2026-03-03T08:00', text: 'd' }], '2026-03-03')\` gives \`["— 1 Mar —", "a", "— 2 Mar —", "b", "c", "— Today —", "d"]\`. It should give \`["— 1 Mar —", "a", "— Yesterday —", "b", "c", "— Today —", "d"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`dayLines\`: Messages \`[{ at: '2026-03-02T10:00', text }]\` (sorted) ke beech dino ki lines: \`['— 2 Mar —', 'a', 'b', '— 3 Mar —', 'c']\`; \`today\` date \`'2026-03-03'\`: uske liye \`Today\`, pichle din \`Yesterday\`.

\`dayLines([{ at: '2026-03-01T10:00', text: 'a' }, { at: '2026-03-02T09:00', text: 'b' }, { at: '2026-03-02T11:00', text: 'c' }, { at: '2026-03-03T08:00', text: 'd' }], '2026-03-03')\` \`["— 1 Mar —", "a", "— 2 Mar —", "b", "c", "— Today —", "d"]\` deta hai. Hona chahiye \`["— 1 Mar —", "a", "— Yesterday —", "b", "c", "— Today —", "d"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function dayLines(messages, today) {
  const names = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const before = new Date(Date.parse(today) - 86400000)
    .toISOString()
    .slice(0, 10 - 1);
  const out = [];
  let day = '';
  for (const { at, text } of messages) {
    const d = at.slice(0, 10);
    if (d !== day) {
      day = d;
      out.push(
        \`— \${d === today ? 'Today' : d === before ? 'Yesterday' : \`\${Number(d.slice(8))} \${names[Number(d.slice(5, 7)) - 1]}\`} —\`,
      );
    }
    out.push(text);
  }
  return out;
}`, solution: `function dayLines(messages, today) {
  const names = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const before = new Date(Date.parse(today) - 86400000)
    .toISOString()
    .slice(0, 10);
  const out = [];
  let day = '';
  for (const { at, text } of messages) {
    const d = at.slice(0, 10);
    if (d !== day) {
      day = d;
      out.push(
        \`— \${d === today ? 'Today' : d === before ? 'Yesterday' : \`\${Number(d.slice(8))} \${names[Number(d.slice(5, 7)) - 1]}\`} —\`,
      );
    }
    out.push(text);
  }
  return out;
}`, test: `return jsx({"f":"dayLines","args":["[{ at: '2026-03-01T10:00', text: 'a' }, { at: '2026-03-02T09:00', text: 'b' }, { at: '2026-03-02T11:00', text: 'c' }, { at: '2026-03-03T08:00', text: 'd' }], '2026-03-03'","[], '2026-03-03'"]},["[\\"— 1 Mar —\\", \\"a\\", \\"— Yesterday —\\", \\"b\\", \\"c\\", \\"— Today —\\", \\"d\\"]","[]"]);` } },
  ],
};
