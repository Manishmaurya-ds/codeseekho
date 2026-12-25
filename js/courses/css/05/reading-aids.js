export default {
  id: 'reading-aids',
  title: { en: 'Small signs above foreign words: ruby', hi: 'Videshi shabdon ke upar chhote akshar: ruby' },
  blocks: [
    { en: '`<ruby>` puts a small reading help above a word, `<rt>` holds the help. CSS says where it stands and how it is spread.', hi: '`<ruby>` shabd ke upar padhne ki chhoti madad rakhta hai, `<rt>` mein madad. CSS batata hai kahan aur kaise phaila.' },
    { exercise: { task: { en: 'The help for `.word` stands below the word.', hi: '`.word` ki madad shabd ke neeche.' }, html: `<style data-cs>
@layer base {
  p { font-size: 26px; }
}
</style>
<p>We eat <ruby class="word">बिरयानी<rt>bir-yaa-nee</rt></ruby> in <ruby class="city">東京<rt>to-kyo</rt></ruby>.</p>`, starter: '', test: 'return sheet(".word {\\n  ruby-position: under;\\n}");', solution: `.word {
  ruby-position: under;
}` } },
    { exercise: { task: { en: 'The help for `.word` stands above, the help for `.city` stands in the middle of its word (`ruby-align: center`).', hi: '`.word` ki madad upar, `.city` ki madad shabd ke beech mein (`ruby-align: center`).' }, html: `<style data-cs>
@layer base {
  p { font-size: 26px; }
}
</style>
<p>We eat <ruby class="word">बिरयानी<rt>bir-yaa-nee</rt></ruby> in <ruby class="city">東京<rt>to-kyo</rt></ruby>.</p>`, starter: '', test: 'return sheet(".word {\\n  ruby-position: over;\\n}\\n.city {\\n  ruby-align: center;\\n}");', solution: `.word {
  ruby-position: over;
}
.city {
  ruby-align: center;
}` } },
    { exercise: { task: { en: 'The help for `.city` is spread from the first to the last sign (`space-between`), and it may not hang over the neighbours (`ruby-overhang: none`).', hi: '`.city` ki madad pehle se aakhri nishaan tak phaili (`space-between`), aur padosiyon ke upar na latke (`ruby-overhang: none`).' }, html: `<style data-cs>
@layer base {
  p { font-size: 26px; }
}
</style>
<p>We eat <ruby class="word">बिरयानी<rt>bir-yaa-nee</rt></ruby> in <ruby class="city">東京<rt>to-kyo</rt></ruby>.</p>`, starter: '', test: 'return sheet(".city {\\n  ruby-align: space-between;\\n  ruby-overhang: none;\\n}");', solution: `.city {
  ruby-align: space-between;
  ruby-overhang: none;
}` } },
  ],
};
