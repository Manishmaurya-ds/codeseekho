export default {
  id: 'page-rule',
  title: { en: 'The sheet: @page', hi: 'Kaagaz: @page' },
  blocks: [
    { en: '`@page` describes the paper: `size` and `margin`. Sizes have names (`A5`, `A4`, `A3`, `B5`, `letter`, `legal`) or numbers (`90mm 50mm`), and `landscape` turns it. `margin: 0` also removes the date and address that browsers print at the edges.', hi: '`@page` kaagaz batata hai: `size` aur `margin`. Size ke naam (`A5`, `A4`, `A3`, `B5`, `letter`, `legal`) ya number (`90mm 50mm`), `landscape` ghumata hai. `margin: 0` browser ki date aur address bhi hata deta hai.' },
    { exercise: { task: { en: 'A4 with `20mm` margin.', hi: 'A4, `20mm` margin.' }, html: '<h1>Report of the year</h1><p>Page one.</p><section><h2>Money</h2><p>Page two.</p></section>', starter: '', test: 'return sheet("@page {\\n  size: A4;\\n  margin: 20mm;\\n}");', solution: `@page {
  size: A4;
  margin: 20mm;
}` } },
    { exercise: { task: { en: 'A5 on its side, margin `12mm 18mm`.', hi: 'A5 leta hua, margin `12mm 18mm`.' }, html: '<h1>Report of the year</h1><p>Page one.</p><section><h2>Money</h2><p>Page two.</p></section>', starter: '', test: 'return sheet("@page {\\n  size: A5 landscape;\\n  margin: 12mm 18mm;\\n}");', solution: `@page {
  size: A5 landscape;
  margin: 12mm 18mm;
}` } },
    { exercise: { task: { en: 'A business card: `85mm 55mm`, no margin.', hi: 'Business card: `85mm 55mm`, bina margin.' }, html: '<h1>Report of the year</h1><p>Page one.</p><section><h2>Money</h2><p>Page two.</p></section>', starter: '', test: 'return sheet("@page {\\n  size: 85mm 55mm;\\n  margin: 0;\\n}");', solution: `@page {
  size: 85mm 55mm;
  margin: 0;
}` } },
    { exercise: { task: { en: 'The first page has more air above: `@page :first` with `margin-top: 60mm`.', hi: 'Pehle page par upar zyada hawa: `@page :first`, `margin-top: 60mm`.' }, html: '<h1>Report of the year</h1><p>Page one.</p><section><h2>Money</h2><p>Page two.</p></section>', starter: '', test: 'return ck(["loose",["src:/@page\\\\s*:first\\\\s*\\\\{\\\\s*margin-top:\\\\s*60mm;?\\\\s*\\\\}/","Write @page :first { margin-top: 60mm; }","@page :first { margin-top: 60mm; } likho"]]);', solution: `@page :first {
  margin-top: 60mm;
}` } },
    { exercise: { task: { en: 'A book needs room for the binding: left pages `margin-right: 25mm`, right pages `margin-left: 25mm`.', hi: 'Kitaab ko binding ki jagah: left page `margin-right: 25mm`, right page `margin-left: 25mm`.' }, html: '<h1>Report of the year</h1><p>Page one.</p><section><h2>Money</h2><p>Page two.</p></section>', starter: '', test: 'return ck(["loose",["src:/@page\\\\s*:left\\\\s*\\\\{\\\\s*margin-right:\\\\s*25mm/","@page :left needs margin-right: 25mm","@page :left par margin-right: 25mm"],["src:/@page\\\\s*:right\\\\s*\\\\{\\\\s*margin-left:\\\\s*25mm/","@page :right needs margin-left: 25mm","@page :right par margin-left: 25mm"]]);', solution: `@page :left {
  margin-right: 25mm;
}
@page :right {
  margin-left: 25mm;
}` } },
    { exercise: { task: { en: 'One section on a wide sheet, the rest stays: `@page wide` with `size: A4 landscape`, and `section` uses it: `page: wide`.', hi: 'Ek section chaude kaagaz par: `@page wide`, `size: A4 landscape`, `section` use kare: `page: wide`.' }, html: '<h1>Report of the year</h1><p>Page one.</p><section><h2>Money</h2><p>Page two.</p></section>', starter: '', test: 'return sheet("@page wide {\\n  size: A4 landscape;\\n}\\nsection {\\n  page: wide;\\n}");', solution: `@page wide {
  size: A4 landscape;
}
section {
  page: wide;
}` } },
  ],
};
