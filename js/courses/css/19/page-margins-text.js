export default {
  id: 'page-margins-text',
  title: { en: 'Numbers and titles in the margin', hi: 'Margin mein number aur title' },
  blocks: [
    { en: 'The margin of a page has sixteen little boxes: `@top-left`, `@top-center`, `@bottom-right` … You can write into them, for example the page number: `counter(page)` and `counter(pages)`. Chrome does this since version 131, print programs for books have done it for long.', hi: 'Page ke margin mein solah chhote box: `@top-left`, `@top-center`, `@bottom-right` … Inme likh sakte ho, jaise page number: `counter(page)`, `counter(pages)`. Chrome version 131 se, kitaab ke print program kab se.' },
    { exercise: { task: { en: 'At the bottom in the middle: `Page 1 of 9`: `@bottom-center` with `content: "Page " counter(page) " of " counter(pages)`, margin `20mm`.', hi: 'Neeche beech mein `Page 1 of 9`: `@bottom-center`, `content: "Page " counter(page) " of " counter(pages)`, margin `20mm`.' }, html: '<h1>Chapter one</h1><p>Text.</p>', starter: '', test: 'return sheet("@page {\\n  margin: 20mm;\\n  @bottom-center {\\n    content: \\"Page \\" counter(page) \\" of \\" counter(pages);\\n  }\\n}");', solution: `@page {
  margin: 20mm;
  @bottom-center {
    content: "Page " counter(page) " of " counter(pages);
  }
}` } },
    { exercise: { task: { en: 'Top right the title `Tide School`, `9pt`, `gray`.', hi: 'Upar right title `Tide School`, `9pt`, `gray`.' }, html: '<h1>Chapter one</h1><p>Text.</p>', starter: '', test: 'return sheet("@page {\\n  @top-right {\\n    content: \\"Tide School\\";\\n    font-size: 9pt;\\n    color: gray;\\n  }\\n}");', solution: `@page {
  @top-right {
    content: "Tide School";
    font-size: 9pt;
    color: gray;
  }
}` } },
    { exercise: { task: { en: 'The first page has no number: general `@bottom-right { content: counter(page) }`, and `@page :first` with `@bottom-right { content: none }`.', hi: 'Pehle page par number nahi: aam `@bottom-right { content: counter(page) }`, `@page :first` mein `@bottom-right { content: none }`.' }, html: '<h1>Chapter one</h1><p>Text.</p>', starter: '', test: 'return ck(["loose",["src:/@page\\\\s*\\\\{\\\\s*@bottom-right\\\\s*\\\\{\\\\s*content:\\\\s*counter\\\\(\\\\s*page\\\\s*\\\\)/","Normal pages need @bottom-right { content: counter(page); }","Normal page par @bottom-right { content: counter(page); }"],["src:/@page\\\\s*:first\\\\s*\\\\{\\\\s*@bottom-right\\\\s*\\\\{\\\\s*content:\\\\s*(none|\\"\\")/","The first page needs @bottom-right { content: none; }","Pehle page par @bottom-right { content: none; }"]]);', solution: `@page {
  @bottom-right {
    content: counter(page);
  }
}
@page :first {
  @bottom-right {
    content: none;
  }
}` } },
  ],
};
