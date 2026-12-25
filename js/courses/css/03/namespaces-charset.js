export default {
  id: 'namespaces-charset',
  title: { en: 'Two old rules at the top of a file', hi: 'File ke upar ke do purane rules' },
  blocks: [
    { en: 'You will meet them in old files: `@charset "utf-8";` tells in which code the file is saved. It must be the very first thing. `@namespace` tells apart elements with the same name, for example the `<a>` of HTML and the `<a>` of SVG.', hi: 'Purani files mein milenge: `@charset "utf-8";` batata hai file kis code mein save hai. Sabse pehli cheez honi chahiye. `@namespace` same naam wale elements alag karta hai, jaise HTML ka `<a>` aur SVG ka `<a>`.' },
    { exercise: { task: { en: 'First line `@charset "utf-8";`, then `p` in `teal`.', hi: 'Pehli line `@charset "utf-8";`, phir `p` `teal`.' }, html: `<p><a href="#a">A link in the text</a></p>
<svg width="160" height="50"><a href="#b"><text x="10" y="30">A link in SVG</text></a></svg>`, starter: '', test: 'return sheet("@charset \\"utf-8\\";\\np {\\n  color: teal;\\n}");', solution: `@charset "utf-8";
p {
  color: teal;
}` } },
    { exercise: { task: { en: '`@namespace svg url(http://www.w3.org/2000/svg);` at the top, then only links in SVG (`svg|a`) are `fill: crimson`.', hi: 'Upar `@namespace svg url(http://www.w3.org/2000/svg);`, phir sirf SVG ke links (`svg|a`) `fill: crimson`.' }, html: `<p><a href="#a">A link in the text</a></p>
<svg width="160" height="50"><a href="#b"><text x="10" y="30">A link in SVG</text></a></svg>`, starter: '', test: 'return sheet("@namespace svg url(http://www.w3.org/2000/svg);\\nsvg|a {\\n  fill: crimson;\\n}");', solution: `@namespace svg url(http://www.w3.org/2000/svg);
svg|a {
  fill: crimson;
}` } },
  ],
};
