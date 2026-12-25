export default {
  id: 'utility-classes',
  title: { en: 'One class, one job: utilities', hi: 'Ek class, ek kaam: utilities' },
  blocks: [
    { en: 'The opposite idea: many tiny classes, each with one job, and you build in the HTML: `<div class="flex gap-4 p-6 rounded">`. Big frameworks work like this. Good: no names to invent, the CSS file stops growing. Bad: long HTML. Many teams mix: components for things, utilities for exceptions.', hi: 'Ulta vichaar: bahut chhoti classes, har ek ka ek kaam, HTML mein banate ho: `<div class="flex gap-4 p-6 rounded">`. Bade framework aise hi. Achha: naam nahi sochne, CSS file badhna band. Bura: HTML lamba. Bahut teams milati hain: cheezon ke components, exceptions ke utilities.' },
    { exercise: { task: { en: 'Write the utilities this HTML uses: `flex`; `gap-4` is `1rem`; `p-6` is `1.5rem` padding; `bg-sand` is `#f3e6d0`; `rounded` is `12px`; `text-lg` is `1.25rem`; `mt-auto`.', hi: 'Is HTML ki utilities likho: `flex`; `gap-4` yaani `1rem`; `p-6` `1.5rem` padding; `bg-sand` `#f3e6d0`; `rounded` `12px`; `text-lg` `1.25rem`; `mt-auto`.' }, html: '<div class="flex gap-4 p-6 bg-sand rounded"><b class="text-lg">Rain at four</b><span class="mt-auto md:hidden">Take the bus</span><a class="sr-only" href="#x">Skip</a></div>', starter: '', test: 'return sheet(".flex {\\n  display: flex;\\n}\\n.gap-4 {\\n  gap: 1rem;\\n}\\n.p-6 {\\n  padding: 1.5rem;\\n}\\n.bg-sand {\\n  background: #f3e6d0;\\n}\\n.rounded {\\n  border-radius: 12px;\\n}\\n.text-lg {\\n  font-size: 1.25rem;\\n}\\n.mt-auto {\\n  margin-top: auto;\\n}");', solution: `.flex {
  display: flex;
}
.gap-4 {
  gap: 1rem;
}
.p-6 {
  padding: 1.5rem;
}
.bg-sand {
  background: #f3e6d0;
}
.rounded {
  border-radius: 12px;
}
.text-lg {
  font-size: 1.25rem;
}
.mt-auto {
  margin-top: auto;
}` } },
    { exercise: { task: { en: '`md:hidden` hides from `768px` on. In CSS the colon needs a backslash: `.md\\:hidden`.', hi: '`md:hidden` `768px` se chhupata hai. CSS mein colon se pehle backslash: `.md\\:hidden`.' }, html: '<div class="flex gap-4 p-6 bg-sand rounded"><b class="text-lg">Rain at four</b><span class="mt-auto md:hidden">Take the bus</span><a class="sr-only" href="#x">Skip</a></div>', starter: '', test: 'return ck(["loose",["src:/@media[^{]*min-width:\\\\s*768px[\\\\s\\\\S]*\\\\.md\\\\\\\\:hidden\\\\s*\\\\{\\\\s*display:\\\\s*none/","Inside of @media (min-width: 768px): .md\\\\:hidden { display: none; }","@media (min-width: 768px) ke andar: .md\\\\:hidden { display: none; }"]]);', solution: `@media (min-width: 768px) {
  .md\\:hidden {
    display: none;
  }
}` } },
    { quiz: [{ q: { en: 'The HTML says `class="p-6 rounded"`. Where do you change the padding of this one box to a smaller one?', hi: 'HTML mein `class="p-6 rounded"`. Is ek box ki padding kam kahan karoge?' }, options: [{ en: 'In the CSS, `.p-6`', hi: 'CSS mein `.p-6`' }, { en: 'In the HTML: `p-4` instead of `p-6`', hi: 'HTML mein: `p-6` ki jagah `p-4`' }], answer: 1, why: { en: 'Changing `.p-6` would change every box on the site.', hi: '`.p-6` badalne se site ke saare box badlenge.' } }] },
  ],
};
