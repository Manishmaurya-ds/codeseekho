export default {
  id: 'phone-details',
  title: { en: 'Details that only phones have', hi: 'Baatein jo sirf phone mein hain' },
  blocks: [
    { en: 'Notches, bars, fingers: five lines that make a page feel like an app.', hi: 'Notch, bar, ungliyan: paanch lines jo page ko app jaisa banati hain.' },
    { exercise: { task: { en: 'Nothing hides behind the bar of the iPhone: `.foot` with `padding-bottom: env(safe-area-inset-bottom, 0px)`.', hi: 'iPhone ki bar ke peeche kuch na chhupe: `.foot` par `padding-bottom: env(safe-area-inset-bottom, 0px)`.' }, html: `<style data-cs>
@layer base {
  .foot { background: #1b2a49; } .foot a { color: white; display: inline-block; padding: 14px; }
}
</style>
<main class="app"><h1>Tide</h1><p>Today high water at 5:40.</p><input value="Search"><button>Tell me</button></main><nav class="foot"><a href="#a">Home</a><a href="#b">Boats</a></nav>`, starter: '', test: 'return sheet(".foot {\\n  padding-bottom: env(safe-area-inset-bottom, 0px);\\n}") && ck(["loose",["src:/env\\\\(\\\\s*safe-area-inset-bottom/","Use env(safe-area-inset-bottom, 0px)","env(safe-area-inset-bottom, 0px) use karo"]]);', solution: `.foot {
  padding-bottom: env(safe-area-inset-bottom, 0px);
}` } },
    { exercise: { task: { en: 'iPhones zoom in when a field has letters below 16 pixels: `input` with `font-size: 16px`.', hi: '16 pixel se chhote akshar wali field par iPhone zoom karta hai: `input` par `font-size: 16px`.' }, html: `<style data-cs>
@layer base {
  .foot { background: #1b2a49; } .foot a { color: white; display: inline-block; padding: 14px; }
}
</style>
<main class="app"><h1>Tide</h1><p>Today high water at 5:40.</p><input value="Search"><button>Tell me</button></main><nav class="foot"><a href="#a">Home</a><a href="#b">Boats</a></nav>`, starter: '', test: 'return sheet("input {\\n  font-size: 16px;\\n}");', solution: `input {
  font-size: 16px;
}` } },
    { exercise: { task: { en: 'When the phone is turned, the letters should not grow by themselves: `:root` with `-webkit-text-size-adjust: 100%` and `text-size-adjust: 100%`.', hi: 'Phone ghoomne par akshar khud bade na hon: `:root` par `-webkit-text-size-adjust: 100%`, `text-size-adjust: 100%`.' }, html: `<style data-cs>
@layer base {
  .foot { background: #1b2a49; } .foot a { color: white; display: inline-block; padding: 14px; }
}
</style>
<main class="app"><h1>Tide</h1><p>Today high water at 5:40.</p><input value="Search"><button>Tell me</button></main><nav class="foot"><a href="#a">Home</a><a href="#b">Boats</a></nav>`, starter: '', test: 'return sheet(":root {\\n  -webkit-text-size-adjust: 100%;\\n  text-size-adjust: 100%;\\n}");', solution: `:root {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}` } },
    { exercise: { task: { en: 'No grey flash when somebody taps: `-webkit-tap-highlight-color: transparent` for `a` and `button`.', hi: 'Tap par grey chamak nahi: `a` aur `button` par `-webkit-tap-highlight-color: transparent`.' }, html: `<style data-cs>
@layer base {
  .foot { background: #1b2a49; } .foot a { color: white; display: inline-block; padding: 14px; }
}
</style>
<main class="app"><h1>Tide</h1><p>Today high water at 5:40.</p><input value="Search"><button>Tell me</button></main><nav class="foot"><a href="#a">Home</a><a href="#b">Boats</a></nav>`, starter: '', test: 'return sheet("a, button {\\n  -webkit-tap-highlight-color: transparent;\\n}");', solution: `a, button {
  -webkit-tap-highlight-color: transparent;
}` } },
    { exercise: { task: { en: 'No waiting for a second tap: `touch-action: manipulation` for `a` and `button`.', hi: 'Doosre tap ka intezaar nahi: `a` aur `button` par `touch-action: manipulation`.' }, html: `<style data-cs>
@layer base {
  .foot { background: #1b2a49; } .foot a { color: white; display: inline-block; padding: 14px; }
}
</style>
<main class="app"><h1>Tide</h1><p>Today high water at 5:40.</p><input value="Search"><button>Tell me</button></main><nav class="foot"><a href="#a">Home</a><a href="#b">Boats</a></nav>`, starter: '', test: 'return sheet("a, button {\\n  touch-action: manipulation;\\n}");', solution: `a, button {
  touch-action: manipulation;
}` } },
    { exercise: { task: { en: 'Things for fingers are at least `44px` high and have `8px` between them: `.foot` is flex with `8px` gap, its links have `min-height: 44px`.', hi: 'Ungli wali cheezein kam se kam `44px` oonchi, beech mein `8px`: `.foot` flex, `8px` gap, links `min-height: 44px`.' }, html: `<style data-cs>
@layer base {
  .foot { background: #1b2a49; } .foot a { color: white; display: inline-block; padding: 14px; }
}
</style>
<main class="app"><h1>Tide</h1><p>Today high water at 5:40.</p><input value="Search"><button>Tell me</button></main><nav class="foot"><a href="#a">Home</a><a href="#b">Boats</a></nav>`, starter: '', test: 'return sheet(".foot {\\n  display: flex;\\n  gap: 8px;\\n}\\n.foot a {\\n  min-height: 44px;\\n}");', solution: `.foot {
  display: flex;
  gap: 8px;
}
.foot a {
  min-height: 44px;
}` } },
  ],
};
