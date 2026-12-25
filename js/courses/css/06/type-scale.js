export default {
  id: 'type-scale',
  title: { en: 'A scale for the whole page', hi: 'Poore page ka size-pattern' },
  blocks: [
    { en: 'Good pages do not have twenty letter sizes but five or six that belong together: each one is the last one times the same number (1.25 for quiet pages, 1.5 for loud ones). With variables you write the scale once.', hi: 'Achhe page mein bees akshar-size nahi, paanch-chhe hote hain jo saath jachte hain: har ek pichhla guna wahi number (shaant page 1.25, zor wale 1.5). Variable se pattern ek baar likho.' },
    { title: { en: 'Every step 1.4 times the one before', hi: 'Har kadam pichhle ka 1.4 guna' }, code: `:root {
  --s0: 1rem;
  --s1: calc(var(--s0) * 1.4);
  --s2: calc(var(--s1) * 1.4);
  --s3: calc(var(--s2) * 1.4);
}
h1 { font: 800 var(--s3)/1.05 system-ui; }
h2 { font: 400 var(--s1)/1.3 system-ui; }
p { font: var(--s0)/1.6 system-ui; }
small { font-size: calc(var(--s0) / 1.4); }`, html: '<article><h1>The night kitchen</h1><h2>Open until two</h2><p>Soup for nurses, drivers, students and other owls.</p><small>No music on Mondays.</small></article>' },
    { how: { en: 'Change 1.4 into 1.25 and run again: the whole page becomes quieter, and everything still fits together.', hi: '1.4 ko 1.25 karo aur chalao: poora page shaant, phir bhi sab saath jachta hai.' } },
    { exercise: { task: { en: 'Build a scale with 1.5: `--a: 18px` in `:root`, `--b` is `--a` times 1.5, `--c` is `--b` times 1.5. The paragraph is `--a` big, the `h2` `--b`, the `h1` `--c`.', hi: '1.5 ka pattern: `:root` mein `--a: 18px`, `--b` yaani `--a` guna 1.5, `--c` yaani `--b` guna 1.5. Paragraph `--a`, `h2` `--b`, `h1` `--c`.' }, html: '<article><h1>The night kitchen</h1><h2>Open until two</h2><p>Soup for nurses, drivers, students and other owls.</p><small>No music on Mondays.</small></article>', starter: '', test: 'return sheet(":root {\\n  --a: 18px;\\n  --b: calc(var(--a) * 1.5);\\n  --c: calc(var(--b) * 1.5);\\n}\\np {\\n  font-size: var(--a);\\n}\\nh2 {\\n  font-size: var(--b);\\n}\\nh1 {\\n  font-size: var(--c);\\n}") && ck(["loose",["src:/calc\\\\([^)]*var\\\\(\\\\s*--a\\\\s*\\\\)/","Calculate --b from --a with calc()","--b ko calc() se --a se nikaalo"]]);', solution: `:root {
  --a: 18px;
  --b: calc(var(--a) * 1.5);
  --c: calc(var(--b) * 1.5);
}
p {
  font-size: var(--a);
}
h2 {
  font-size: var(--b);
}
h1 {
  font-size: var(--c);
}` } },
    { exercise: { task: { en: 'Bigger titles need tighter lines and letters: `h1` with line height 1.05 and `letter-spacing: -0.02em`, `p` with 1.6.', hi: 'Bade title ko tang lines aur akshar chahiye: `h1` line height 1.05, `letter-spacing: -0.02em`, `p` 1.6.' }, html: '<article><h1>The night kitchen</h1><h2>Open until two</h2><p>Soup for nurses, drivers, students and other owls.</p><small>No music on Mondays.</small></article>', starter: '', test: 'return sheet("h1 {\\n  line-height: 1.05;\\n  letter-spacing: -0.02em;\\n}\\np {\\n  line-height: 1.6;\\n}");', solution: `h1 {
  line-height: 1.05;
  letter-spacing: -0.02em;
}
p {
  line-height: 1.6;
}` } },
  ],
};
