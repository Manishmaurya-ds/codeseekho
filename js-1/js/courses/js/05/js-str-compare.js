export default {
  id: 'js-str-compare',
  title: { en: 'Compare and sort texts the right way', hi: 'Texts ko sahi tareeke se compare aur sort karo' },
  blocks: [
    { en: `\`<\` compares numbers of signs. So \`'Zebra' < 'apple'\`, and \`'é'\` comes after \`'z'\`. For people that is wrong. \`a.localeCompare(b)\` knows the rules of languages. It gives a negative number (a first), 0 (equal) or a positive number (b first), exactly what \`sort\` wants.

With options it can do more: \`{ numeric: true }\` sorts \`file2\` before \`file10\`, \`{ sensitivity: 'base' }\` ignores big/small and accents.`, hi: `\`<\` signs ke numbers compare karta hai. Isliye \`'Zebra' < 'apple'\`, aur \`'é'\` \`'z'\` ke baad. Logon ke liye ye galat hai. \`a.localeCompare(b)\` languages ke niyam jaanta hai. Negative number (a pehle), 0 (barabar) ya positive (b pehle) deta hai, bilkul jo \`sort\` ko chahiye.

Options se aur: \`{ numeric: true }\` \`file2\` ko \`file10\` se pehle, \`{ sensitivity: 'base' }\` bada-chhota aur accent chhode.` },
    { title: { en: 'Three ways to sort', hi: 'Sort ke teen tareeke' }, code: `const names = ['Zoya', 'anil', 'Émile', 'Bina'];
console.log([...names].sort());
console.log([...names].sort((a, b) => a.localeCompare(b)));

const files = ['file10', 'file2', 'file1'];
console.log([...files].sort());
console.log(files.toSorted((a, b) => a.localeCompare(b, undefined, { numeric: true })));` },
    { exercise: { task: { en: `Write the function \`sortNames\`. It sorts names like in a phone book and does not change the list.

- \`sortNames(['Zoya', 'anil', 'Bina'])\` → \`["anil", "Bina", "Zoya"]\`
- \`sortNames(['b', 'A'])\` → \`["A", "b"]\``, hi: `Function \`sortNames\` likho. Naam phone book ki tarah sort kare, list na badle.

- \`sortNames(['Zoya', 'anil', 'Bina'])\` → \`["anil", "Bina", "Zoya"]\`
- \`sortNames(['b', 'A'])\` → \`["A", "b"]\`` }, starter: `function sortNames(names) {
  
}`, solution: `function sortNames(names) {
  return [...names].sort((a, b) => a.localeCompare(b));
}`, test: `return jsx({"f":"sortNames","args":["['Zoya', 'anil', 'Bina']","['b', 'A']"]},["[\\"anil\\", \\"Bina\\", \\"Zoya\\"]","[\\"A\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`sortFiles\`. Sorts names with numbers in them naturally: page2 before page10.

- \`sortFiles(['page10', 'page2', 'page1'])\` → \`["page1", "page2", "page10"]\`
- \`sortFiles(['a2', 'a11', 'a3'])\` → \`["a2", "a3", "a11"]\``, hi: `Function \`sortFiles\` likho. Numbers wale naam natural sort: page2 page10 se pehle.

- \`sortFiles(['page10', 'page2', 'page1'])\` → \`["page1", "page2", "page10"]\`
- \`sortFiles(['a2', 'a11', 'a3'])\` → \`["a2", "a3", "a11"]\`` }, starter: `function sortFiles(files) {
  
}`, solution: `function sortFiles(files) {
  return [...files].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true }),
  );
}`, test: `return jsx({"f":"sortFiles","args":["['page10', 'page2', 'page1']","['a2', 'a11', 'a3']"]},["[\\"page1\\", \\"page2\\", \\"page10\\"]","[\\"a2\\", \\"a3\\", \\"a11\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`byLength\`. Shortest word first; equal length: alphabet.

- \`byLength(['kiwi', 'fig', 'apple', 'date'])\` → \`["fig", "date", "kiwi", "apple"]\`
- \`byLength(['b', 'a'])\` → \`["a", "b"]\``, hi: `Function \`byLength\` likho. Sabse chhota word pehle; length barabar: alphabet.

- \`byLength(['kiwi', 'fig', 'apple', 'date'])\` → \`["fig", "date", "kiwi", "apple"]\`
- \`byLength(['b', 'a'])\` → \`["a", "b"]\`` }, starter: `function byLength(words) {
  
}`, solution: `function byLength(words) {
  return [...words].sort(
    (a, b) => a.length - b.length || a.localeCompare(b),
  );
}`, test: `return jsx({"f":"byLength","args":["['kiwi', 'fig', 'apple', 'date']","['b', 'a']"]},["[\\"fig\\", \\"date\\", \\"kiwi\\", \\"apple\\"]","[\\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`equalIgnoringCase\`. It compares with \`localeCompare\` and \`sensitivity: 'base'\`, so that \`'É'\` equals \`'e'\`.

- \`equalIgnoringCase('É', 'e')\` → \`true\`
- \`equalIgnoringCase('A', 'a')\` → \`true\``, hi: `Function \`equalIgnoringCase\` likho. \`localeCompare\` aur \`sensitivity: 'base'\` se compare, taaki \`'É'\` \`'e'\` ke barabar ho.

- \`equalIgnoringCase('É', 'e')\` → \`true\`
- \`equalIgnoringCase('A', 'a')\` → \`true\`` }, starter: `function equalIgnoringCase(a, b) {
  
}`, solution: `function equalIgnoringCase(a, b) {
  return a.localeCompare(b, undefined, { sensitivity: 'base' }) === 0;
}`, test: `return jsx({"f":"equalIgnoringCase","args":["'É', 'e'","'A', 'a'","'a', 'b'"]},["true","true","false"]);` } },
  ],
};
