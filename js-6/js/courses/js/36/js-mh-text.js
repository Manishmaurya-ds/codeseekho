export default {
  id: 'js-mh-text',
  title: { en: 'Text at master level', hi: 'Text master level par' },
  blocks: [
    { exercise: { task: { en: `Write the function \`kmpAll\`. All places where \`word\` occurs in \`text\` (also overlapping), without ever going back in the text: the **KMP** method with a table "how much of the beginning is still right".

- \`kmpAll('abababc', 'aba')\` → \`[0, 2]\`
- \`kmpAll('aaaa', 'aa')\` → \`[0, 1, 2]\``, hi: `Function \`kmpAll\` likho. \`text\` mein \`word\` ki saari jagah (overlapping bhi), text mein kabhi peeche jaaye bina: **KMP**, table "shuruaat ka kitna hissa abhi sahi".

- \`kmpAll('abababc', 'aba')\` → \`[0, 2]\`
- \`kmpAll('aaaa', 'aa')\` → \`[0, 1, 2]\`` }, starter: `function kmpAll(text, word) {
  
}`, solution: `function kmpAll(text, word) {
  const table = [0];
  for (let i = 1, k = 0; i < word.length; i++) {
    while (k && word[i] !== word[k]) k = table[k - 1];
    if (word[i] === word[k]) k++;
    table[i] = k;
  }
  const out = [];
  for (let i = 0, k = 0; i < text.length; i++) {
    while (k && text[i] !== word[k]) k = table[k - 1];
    if (text[i] === word[k]) k++;
    if (k === word.length) {
      out.push(i - k + 1);
      k = table[k - 1];
    }
  }
  return out;
}`, test: `return jsx({"f":"kmpAll","args":["'abababc', 'aba'","'aaaa', 'aa'","'tea', 'x'"]},["[0, 2]","[0, 1, 2]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`smallestPeriod\`. The shortest piece that gives the whole text when repeated (\`'abcabcabc'\` → \`'abc'\`).

- \`smallestPeriod('abcabcabc')\` → \`"abc"\`
- \`smallestPeriod('aaaa')\` → \`"a"\``, hi: `Function \`smallestPeriod\` likho. Sabse chhota tukda jo repeat hokar poora text de (\`'abcabcabc'\` → \`'abc'\`).

- \`smallestPeriod('abcabcabc')\` → \`"abc"\`
- \`smallestPeriod('aaaa')\` → \`"a"\`` }, starter: `function smallestPeriod(text) {
  
}`, solution: `function smallestPeriod(text) {
  const at = (text + text).indexOf(text, 1);
  return text.slice(0, at);
}`, test: `return jsx({"f":"smallestPeriod","args":["'abcabcabc'","'aaaa'","'abca'"]},["\\"abc\\"","\\"a\\"","\\"abca\\""]);` } },
    { exercise: { task: { en: `Write the function \`suffixOrder\`. The starting places of all endings of the text in alphabetical order (a **suffix array**; search engines and gene research use it).

- \`suffixOrder('banana')\` → \`[5, 3, 1, 0, 4, 2]\`
- \`suffixOrder('a')\` → \`[0]\``, hi: `Function \`suffixOrder\` likho. Text ke saare endings ki shuruaati jagah alphabetical order mein (**suffix array**; search engines aur gene research mein).

- \`suffixOrder('banana')\` → \`[5, 3, 1, 0, 4, 2]\`
- \`suffixOrder('a')\` → \`[0]\`` }, starter: `function suffixOrder(text) {
  
}`, solution: `function suffixOrder(text) {
  return Array.from(text, (_, i) => i).sort((a, b) =>
    text.slice(a) < text.slice(b) ? -1 : 1,
  );
}`, test: `return jsx({"f":"suffixOrder","args":["'banana'","'a'","'tea'"]},["[5, 3, 1, 0, 4, 2]","[0]","[2, 1, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`longestTwice\`. The longest part that occurs at least twice in the text (may overlap); equal length: the first in the alphabet.

- \`longestTwice('banana')\` → \`"ana"\`
- \`longestTwice('abcd')\` → \`""\``, hi: `Function \`longestTwice\` likho. Sabse lamba hissa jo text mein kam se kam do baar (overlap chalega); barabar: alphabet mein pehla.

- \`longestTwice('banana')\` → \`"ana"\`
- \`longestTwice('abcd')\` → \`""\`` }, starter: `function longestTwice(text) {
  
}`, solution: `function longestTwice(text) {
  const ends = Array.from(text, (_, i) => text.slice(i)).sort();
  let best = '';
  for (let i = 1; i < ends.length; i++) {
    let n = 0;
    while (n < ends[i].length && ends[i][n] === ends[i - 1][n]) n++;
    if (n > best.length) best = ends[i].slice(0, n);
  }
  return best;
}`, test: `return jsx({"f":"longestTwice","args":["'banana'","'abcd'","'to be or not to be'"]},["\\"ana\\"","\\"\\"","\\"to be\\""]);` } },
    { exercise: { task: { en: `Write the function \`smallestWindow\`. The shortest part of \`text\` that contains all signs of \`need\` (as often as there); equal: the first; none: \`''\`. In one pass with two pointers.

- \`smallestWindow('adobecodebanc', 'abc')\` → \`"banc"\`
- \`smallestWindow('aa', 'aaa')\` → \`""\``, hi: `Function \`smallestWindow\` likho. \`text\` ka sabse chhota hissa jisme \`need\` ke saare signs (utni hi baar); barabar: pehla; nahi: \`''\`. Do pointers, ek hi pass.

- \`smallestWindow('adobecodebanc', 'abc')\` → \`"banc"\`
- \`smallestWindow('aa', 'aaa')\` → \`""\`` }, starter: `function smallestWindow(text, need) {
  
}`, solution: `function smallestWindow(text, need) {
  const left = new Map();
  for (const c of need) left.set(c, (left.get(c) ?? 0) + 1);
  let missing = need.length;
  let best = '';
  for (let a = 0, b = 0; b < text.length; b++) {
    if (left.get(text[b]) > 0) missing--;
    if (left.has(text[b])) left.set(text[b], left.get(text[b]) - 1);
    while (!missing) {
      if (!best || b - a + 1 < best.length) best = text.slice(a, b + 1);
      if (left.has(text[a])) {
        left.set(text[a], left.get(text[a]) + 1);
        if (left.get(text[a]) > 0) missing++;
      }
      a++;
    }
  }
  return best;
}`, test: `return jsx({"f":"smallestWindow","args":["'adobecodebanc', 'abc'","'aa', 'aaa'","'tea', 't'"]},["\\"banc\\"","\\"\\"","\\"t\\""]);` } },
    { exercise: { task: { en: `Write the function \`countPalindromes\`. How many parts of the text are palindromes (each place counts, single signs too)? From each middle outwards.

- \`countPalindromes('aaa')\` → \`6\`
- \`countPalindromes('abc')\` → \`3\``, hi: `Function \`countPalindromes\` likho. Text ke kitne hisse palindrome hain (har jagah gine, akele signs bhi)? Har beech se bahar ki taraf.

- \`countPalindromes('aaa')\` → \`6\`
- \`countPalindromes('abc')\` → \`3\`` }, starter: `function countPalindromes(text) {
  
}`, solution: `function countPalindromes(text) {
  let count = 0;
  for (let middle = 0; middle < 2 * text.length - 1; middle++) {
    let a = Math.floor(middle / 2);
    let b = a + (middle % 2);
    while (a >= 0 && b < text.length && text[a] === text[b]) {
      count++;
      a--;
      b++;
    }
  }
  return count;
}`, test: `return jsx({"f":"countPalindromes","args":["'aaa'","'abc'","'abba'"]},["6","3","6"]);` } },
    { exercise: { task: { en: `Write the function \`fewestCuts\`. Cut the text into as few palindromes as possible: how many cuts?

- \`fewestCuts('aab')\` → \`1\`
- \`fewestCuts('abcba')\` → \`0\``, hi: `Function \`fewestCuts\` likho. Text ko kam se kam palindromes mein kaato: kitne cuts?

- \`fewestCuts('aab')\` → \`1\`
- \`fewestCuts('abcba')\` → \`0\`` }, starter: `function fewestCuts(text) {
  
}`, solution: `function fewestCuts(text) {
  const cuts = [-1];
  for (let end = 1; end <= text.length; end++) {
    cuts[end] = Infinity;
    for (let start = 0; start < end; start++) {
      const part = text.slice(start, end);
      if (part === [...part].reverse().join(''))
        cuts[end] = Math.min(cuts[end], cuts[start] + 1);
    }
  }
  return cuts[text.length];
}`, test: `return jsx({"f":"fewestCuts","args":["'aab'","'abcba'","'abc'"]},["1","0","2"]);` } },
    { exercise: { task: { en: `Write the function \`wildcard\`. Does the whole text fit the pattern? \`?\` is one sign, \`*\` any number of signs (also none). In O(text · pattern), without regular expressions.

- \`wildcard('teapot.jpg', '*pot.*')\` → \`true\`
- \`wildcard('tea', 't?')\` → \`false\``, hi: `Function \`wildcard\` likho. Kya poora text pattern mein fit? \`?\` ek sign, \`*\` kitne bhi signs (zero bhi). O(text · pattern), bina regular expressions.

- \`wildcard('teapot.jpg', '*pot.*')\` → \`true\`
- \`wildcard('tea', 't?')\` → \`false\`` }, starter: `function wildcard(text, pattern) {
  
}`, solution: `function wildcard(text, pattern) {
  let row = [true];
  for (let p = 0; p < pattern.length; p++)
    row[p + 1] = row[p] && pattern[p] === '*';
  for (const c of text) {
    const next = [false];
    for (let p = 0; p < pattern.length; p++) {
      next[p + 1] =
        pattern[p] === '*'
          ? next[p] || row[p + 1]
          : row[p] && (pattern[p] === '?' || pattern[p] === c);
    }
    row = next;
  }
  return row[pattern.length];
}`, test: `return jsx({"f":"wildcard","args":["'teapot.jpg', '*pot.*'","'tea', 't?'","'', '*'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`wordsFrom\`. Cut a text without spaces into words of the list: **all** ways, sorted.

- \`wordsFrom('catsanddog', ['cat', 'cats', 'and', 'sand', 'dog'])\` → \`["cat sand dog", "cats and dog"]\`
- \`wordsFrom('teax', ['tea'])\` → \`[]\``, hi: `Function \`wordsFrom\` likho. Bina spaces ka text list ke words mein kaato: **saare** tareeke, sorted.

- \`wordsFrom('catsanddog', ['cat', 'cats', 'and', 'sand', 'dog'])\` → \`["cat sand dog", "cats and dog"]\`
- \`wordsFrom('teax', ['tea'])\` → \`[]\`` }, starter: `function wordsFrom(text, words) {
  
}`, solution: `function wordsFrom(text, words) {
  const known = new Map([['', ['']]]);
  function ways(rest) {
    if (known.has(rest)) return known.get(rest);
    const out = words
      .filter((w) => rest.startsWith(w))
      .flatMap((w) =>
        ways(rest.slice(w.length)).map((more) =>
          more ? \`\${w} \${more}\` : w,
        ),
      );
    known.set(rest, out);
    return out;
  }
  return ways(text).sort();
}`, test: `return jsx({"f":"wordsFrom","args":["'catsanddog', ['cat', 'cats', 'and', 'sand', 'dog']","'teax', ['tea']"]},["[\\"cat sand dog\\", \\"cats and dog\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`alignPrices\`. A bill for a printer with a fixed width: \`name … price\`, dots between, name shortened to leave at least 2 dots. List of lines.

- \`alignPrices([['Tea', 20], ['Chocolate cake', 150]], 14)\` → \`["Tea.........20", "Chocolate..150"]\`
- \`alignPrices([], 10)\` → \`[]\``, hi: `Function \`alignPrices\` likho. Fixed width printer ka bill: \`name … price\`, beech mein dots, naam itna chhota ki kam se kam 2 dots. Lines ki list.

- \`alignPrices([['Tea', 20], ['Chocolate cake', 150]], 14)\` → \`["Tea.........20", "Chocolate..150"]\`
- \`alignPrices([], 10)\` → \`[]\`` }, starter: `function alignPrices(items, width) {
  
}`, solution: `function alignPrices(items, width) {
  return items.map(([name, price]) => {
    const right = String(price);
    const room = width - right.length - 2;
    const left = name.slice(0, room);
    return left + '.'.repeat(width - left.length - right.length) + right;
  });
}`, test: `return jsx({"f":"alignPrices","args":["[['Tea', 20], ['Chocolate cake', 150]], 14","[], 10"]},["[\\"Tea.........20\\", \\"Chocolate..150\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`burrowsWheeler\`. Before packing, a text is reordered so that equal signs stand together: all rotations of \`text + '$'\` sorted, then the last sign of each. Give this text.

- \`burrowsWheeler('banana')\` → \`"annb$aa"\`
- \`burrowsWheeler('aa')\` → \`"aa$"\``, hi: `Function \`burrowsWheeler\` likho. Pack karne se pehle text ko aise badalte hain ki same signs saath aayein: \`text + '$'\` ke saare rotations sort, phir har ek ka aakhri sign. Text do.

- \`burrowsWheeler('banana')\` → \`"annb$aa"\`
- \`burrowsWheeler('aa')\` → \`"aa$"\`` }, starter: `function burrowsWheeler(text) {
  
}`, solution: `function burrowsWheeler(text) {
  const t = \`\${text}$\`;
  return Array.from(t, (_, i) => t.slice(i) + t.slice(0, i))
    .sort()
    .map((r) => r.at(-1))
    .join('');
}`, test: `return jsx({"f":"burrowsWheeler","args":["'banana'","'aa'"]},["\\"annb$aa\\"","\\"aa$\\""]);` } },
    { exercise: { task: { en: `Write the function \`burrowsBack\`. The way back: only from this reordered text (with one \`$\`) the original without \`$\`.

- \`burrowsBack('annb$aa')\` → \`"banana"\`
- \`burrowsBack('aa$')\` → \`"aa"\``, hi: `Function \`burrowsBack\` likho. Wapas ka raasta: sirf badle text (ek \`$\` ke saath) se original, \`$\` ke bina.

- \`burrowsBack('annb$aa')\` → \`"banana"\`
- \`burrowsBack('aa$')\` → \`"aa"\`` }, starter: `function burrowsBack(last) {
  
}`, solution: `function burrowsBack(last) {
  // where does each sign of the last column stand in the sorted first column?
  const order = Array.from(last, (_, i) => i).sort((a, b) =>
    last[a] < last[b] ? -1 : last[a] > last[b] ? 1 : a - b,
  );
  let out = '';
  for (
    let i = order[last.indexOf('$')], n = 1;
    n < last.length;
    n++, i = order[i]
  )
    out += last[i];
  return out;
}`, test: `return jsx({"f":"burrowsBack","args":["'annb$aa'","'aa$'"]},["\\"banana\\"","\\"aa\\""]);` } },
  ],
};
