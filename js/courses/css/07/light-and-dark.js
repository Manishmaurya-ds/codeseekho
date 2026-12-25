export default {
  id: 'light-and-dark',
  title: { en: 'Light and dark pages', hi: 'Halke aur gehre page' },
  blocks: [
    { en: `Many people read at night with dark screens. The device tells the page. You need two things:

1. \`color-scheme: light dark\` says: this page can do both. Fields, scrollbars and the ground change by themselves.
2. \`light-dark(black, white)\` gives the first colour on light pages, the second on dark ones.

The older way is the question \`@media (prefers-color-scheme: dark) { … }\`.`, hi: `Kai log raat ko gehri screen par padhte hain. Device page ko batata hai. Do cheezein chahiye:

1. \`color-scheme: light dark\`: ye page dono kar sakta hai. Fields, scrollbar, zameen khud badalti hain.
2. \`light-dark(black, white)\` halke page par pehla rang, gehre par doosra.

Purana tareeka: \`@media (prefers-color-scheme: dark) { … }\`.` },
    { title: { en: 'A page for day and night', hi: 'Din aur raat ka page' }, code: `:root {
  color-scheme: light dark;
  --paper: light-dark(#fff8ec, #14121f);
  --ink: light-dark(#2b2118, #f1e9ff);
  --hot: light-dark(#c4401a, #ff9d6c);
}
body { background: var(--paper); color: var(--ink); }
h1 { color: var(--hot); }`, html: '<main><h1>Night market</h1><p>Open until the food is gone.</p><input value="Your name"> <button>Tell me</button></main>' },
    { how: { en: 'Change `light dark` to `dark` and run: now you see the night version.', hi: '`light dark` ko `dark` karo aur chalao: raat wala version dikhega.' } },
    { exercise: { task: { en: 'Force the dark version for the whole page: `color-scheme: dark` in `:root`. The fields should become dark by themselves.', hi: 'Poore page par gehra version: `:root` mein `color-scheme: dark`. Fields khud gehri ho jaayen.' }, html: '<main><h1>Night market</h1><p>Open until the food is gone.</p><input value="Your name"> <button>Tell me</button></main>', starter: '', test: 'return sheet(":root {\\n  color-scheme: dark;\\n}");', solution: `:root {
  color-scheme: dark;
}` } },
    { exercise: { task: { en: '`:root` can do both; `body` has the background `light-dark(white, black)` and letters `light-dark(black, white)`.', hi: '`:root` dono kar sake; `body` ka background `light-dark(white, black)`, akshar `light-dark(black, white)`.' }, html: '<main><h1>Night market</h1><p>Open until the food is gone.</p><input value="Your name"> <button>Tell me</button></main>', starter: '', test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\nbody {\\n  background: light-dark(white, black);\\n  color: light-dark(black, white);\\n}");', solution: `:root {
  color-scheme: light dark;
}
body {
  background: light-dark(white, black);
  color: light-dark(black, white);
}` } },
    { exercise: { task: { en: 'The old way: on dark devices `body` is `#111827` with `#e5e7eb` letters.', hi: 'Purana tareeka: gehre device par `body` `#111827`, akshar `#e5e7eb`.' }, html: '<main><h1>Night market</h1><p>Open until the food is gone.</p><input value="Your name"> <button>Tell me</button></main>', starter: '', test: 'return sheet("@media (prefers-color-scheme: dark) {\\n  body {\\n    background: #111827;\\n    color: #e5e7eb;\\n  }\\n}");', solution: `@media (prefers-color-scheme: dark) {
  body {
    background: #111827;
    color: #e5e7eb;
  }
}` } },
    { exercise: { task: { en: 'Ticks, radio buttons and sliders take the colour of your brand: `accent-color: crimson` for `:root`.', hi: 'Tick, radio aur slider tumhare brand ke rang mein: `:root` par `accent-color: crimson`.' }, html: '<main><h1>Night market</h1><p>Open until the food is gone.</p><input value="Your name"> <button>Tell me</button></main>', starter: '', test: 'return sheet(":root {\\n  accent-color: crimson;\\n}");', solution: `:root {
  accent-color: crimson;
}` } },
    { tip: { en: 'Dark is not black and white turned around. Take a very dark blue or brown instead of `#000`, and soft letters instead of `#fff`: less glare.', hi: 'Dark yaani kaala-safed palatna nahi. `#000` ki jagah bahut gehra neela ya bhoora, `#fff` ki jagah naram akshar: kam chamak.' } },
  ],
};
