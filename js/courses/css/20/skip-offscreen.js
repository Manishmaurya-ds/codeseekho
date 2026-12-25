export default {
  id: 'skip-offscreen',
  title: { en: 'Do not paint what nobody sees: content-visibility', hi: 'Jo dikhta nahi use mat rango: content-visibility' },
  blocks: [
    { en: 'A long page with 200 chapters: the visitor sees one. `content-visibility: auto` skips the work for the others until they come near. The browser does not know their height then, so you give a guess: `contain-intrinsic-size: auto 600px`.', hi: '200 chapter ka lamba page: visitor ek dekhta hai. `content-visibility: auto` baaki ka kaam tab tak chhodta hai jab tak wo paas na aayen. Unki height browser ko pata nahi, isliye andaza do: `contain-intrinsic-size: auto 600px`.' },
    { exercise: { task: { en: 'Every `.ch` is only worked on when it is near; guess `auto 500px`.', hi: 'Har `.ch` paas aane par hi bane; andaza `auto 500px`.' }, html: '<article class="ch"><h2>Chapter 1</h2><p>The boat leaves at six.</p></article><article class="ch"><h2>Chapter 2</h2><p>Nobody is awake.</p></article><article class="ch"><h2>Chapter 3</h2><p>Except the cat.</p></article>', starter: '', test: 'return sheet(".ch {\\n  content-visibility: auto;\\n  contain-intrinsic-size: auto 500px;\\n}");', solution: `.ch {
  content-visibility: auto;
  contain-intrinsic-size: auto 500px;
}` } },
    { exercise: { task: { en: 'The guess in single parts: `contain-intrinsic-width: 300px`, `contain-intrinsic-height: auto 420px`.', hi: 'Andaza alag-alag: `contain-intrinsic-width: 300px`, `contain-intrinsic-height: auto 420px`.' }, html: '<article class="ch"><h2>Chapter 1</h2><p>The boat leaves at six.</p></article><article class="ch"><h2>Chapter 2</h2><p>Nobody is awake.</p></article><article class="ch"><h2>Chapter 3</h2><p>Except the cat.</p></article>', starter: '', test: 'return sheet(".ch {\\n  content-visibility: auto;\\n  contain-intrinsic-width: 300px;\\n  contain-intrinsic-height: auto 420px;\\n}");', solution: `.ch {
  content-visibility: auto;
  contain-intrinsic-width: 300px;
  contain-intrinsic-height: auto 420px;
}` } },
    { exercise: { task: { en: 'The same for every writing direction: `contain-intrinsic-inline-size: 320px`, `contain-intrinsic-block-size: auto 380px`.', hi: 'Har likhne ki disha ke liye: `contain-intrinsic-inline-size: 320px`, `contain-intrinsic-block-size: auto 380px`.' }, html: '<article class="ch"><h2>Chapter 1</h2><p>The boat leaves at six.</p></article><article class="ch"><h2>Chapter 2</h2><p>Nobody is awake.</p></article><article class="ch"><h2>Chapter 3</h2><p>Except the cat.</p></article>', starter: '', test: 'return sheet(".ch {\\n  content-visibility: auto;\\n  contain-intrinsic-inline-size: 320px;\\n  contain-intrinsic-block-size: auto 380px;\\n}");', solution: `.ch {
  content-visibility: auto;
  contain-intrinsic-inline-size: 320px;
  contain-intrinsic-block-size: auto 380px;
}` } },
    { exercise: { task: { en: 'The third chapter is completely switched off, but keeps its state: `content-visibility: hidden`.', hi: 'Teesra chapter poora band, par apni haalat yaad rakhe: `content-visibility: hidden`.' }, html: '<article class="ch"><h2>Chapter 1</h2><p>The boat leaves at six.</p></article><article class="ch"><h2>Chapter 2</h2><p>Nobody is awake.</p></article><article class="ch"><h2>Chapter 3</h2><p>Except the cat.</p></article>', starter: '', test: 'return sheet(".ch:nth-child(3) {\\n  content-visibility: hidden;\\n}");', solution: `.ch:nth-child(3) {
  content-visibility: hidden;
}` } },
    { quiz: [{ q: { en: 'Why give `contain-intrinsic-size`?', hi: '`contain-intrinsic-size` kyun?' }, options: [{ en: 'Otherwise skipped chapters count as 0 high and the scrollbar jumps', hi: 'Warna chhode chapter 0 oonche gine jaate aur scrollbar uchhalta' }, { en: 'To make the text bigger', hi: 'Text bada karne ke liye' }, { en: 'It is needed for printing', hi: 'Print ke liye zaroori' }], answer: 0, why: { en: 'The guess keeps the scrollbar calm. `auto` remembers the real height later.', hi: 'Andaza scrollbar ko shaant rakhta hai. `auto` baad mein asli height yaad rakhta hai.' } }] },
  ],
};
