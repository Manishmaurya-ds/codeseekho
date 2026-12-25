export default {
  id: 'print-colours',
  title: { en: 'Colours on paper', hi: 'Kaagaz par rang' },
  blocks: [
    { en: 'Browsers save ink: backgrounds are not printed. `print-color-adjust: exact` says: please exactly like this. Write also `-webkit-print-color-adjust: exact` for older ones.', hi: 'Browser ink bachata hai: background print nahi hote. `print-color-adjust: exact` yaani bilkul aisa hi. Purane ke liye `-webkit-print-color-adjust: exact` bhi.' },
    { exercise: { task: { en: '`.cert`: ground `#1b2440`, letters `#ffe2a8`, and both should reach the paper (both names).', hi: '`.cert`: zameen `#1b2440`, akshar `#ffe2a8`, dono kaagaz tak pahunchen (dono naam).' }, html: '<section class="cert"><h1>Certificate</h1><p>for</p><h2>Asha Verma</h2><p>who swam one kilometre without complaining</p></section>', starter: '', test: 'return sheet(".cert {\\n  background: #1b2440;\\n  color: #ffe2a8;\\n  -webkit-print-color-adjust: exact;\\n  print-color-adjust: exact;\\n}");', solution: `.cert {
  background: #1b2440;
  color: #ffe2a8;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}` } },
    { exercise: { task: { en: 'A complete sheet: `@page` A4 landscape without margin; `.cert` is `297mm` by `209.8mm`, `border-box`, grid, everything in the middle (`place-content`, `text-align`), ground `linear-gradient(135deg, #0f3d33, #1f7a5c)`, letters `white`, printed exactly.', hi: 'Poori sheet: `@page` A4 landscape bina margin; `.cert` `297mm` × `209.8mm`, `border-box`, grid, sab beech (`place-content`, `text-align`), zameen `linear-gradient(135deg, #0f3d33, #1f7a5c)`, akshar `white`, bilkul waisa print.' }, html: '<section class="cert"><h1>Certificate</h1><p>for</p><h2>Asha Verma</h2><p>who swam one kilometre without complaining</p></section>', starter: '', test: 'return sheet("@page {\\n  size: A4 landscape;\\n  margin: 0;\\n}\\n.cert {\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  display: grid;\\n  place-content: center;\\n  text-align: center;\\n  background: linear-gradient(135deg, #0f3d33, #1f7a5c);\\n  color: white;\\n  print-color-adjust: exact;\\n}");', solution: `@page {
  size: A4 landscape;
  margin: 0;
}
.cert {
  width: 297mm;
  height: 209.8mm;
  box-sizing: border-box;
  display: grid;
  place-content: center;
  text-align: center;
  background: linear-gradient(135deg, #0f3d33, #1f7a5c);
  color: white;
  print-color-adjust: exact;
}` } },
    { exercise: { task: { en: 'On the screen this sheet is too large. Make it small only there: `@media screen` with `body { zoom: 0.4; }`.', hi: 'Screen par sheet bahut badi. Sirf wahan chhoti: `@media screen` mein `body { zoom: 0.4; }`.' }, html: '<section class="cert"><h1>Certificate</h1><p>for</p><h2>Asha Verma</h2><p>who swam one kilometre without complaining</p></section>', starter: '', test: 'return sheet("@media screen {\\n  body {\\n    zoom: 0.4;\\n  }\\n}");', solution: `@media screen {
  body {
    zoom: 0.4;
  }
}` } },
  ],
};
