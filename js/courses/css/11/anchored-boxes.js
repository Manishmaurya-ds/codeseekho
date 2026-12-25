export default {
  id: 'anchored-boxes',
  title: { en: 'A bubble at its button: anchor positioning', hi: 'Button ke paas bubble: anchor positioning' },
  blocks: [
    { en: 'Menus, hints and bubbles should stand **next to a certain element**, wherever it is. New in CSS: give the element a name with `anchor-name: --button`, and tie the bubble to it with `position-anchor: --button`. `position-area` says where: `top`, `bottom right`, `span-all`. If there is no room, `position-try-fallbacks` turns the bubble to the other side.', hi: 'Menu, hint, bubble **kisi element ke paas** khade hon, wo kahin bhi ho. CSS mein naya: element ko naam `anchor-name: --button`, bubble ko `position-anchor: --button` se baandho. `position-area` batata hai kahan: `top`, `bottom right`, `span-all`. Jagah na ho to `position-try-fallbacks` bubble doosri taraf palat-ta hai.' },
    { title: { en: 'Below the button, 8 pixels away', hi: 'Button ke neeche, 8 pixel door' }, code: `.ask { anchor-name: --ask; }

.bubble {
  position-anchor: --ask;
  position-area: bottom;
  margin-top: 8px;
}`, html: `<style data-cs>
@layer base {
  .stage { position: relative; height: 230px; display: grid; place-items: center; background: #f3effc; }
  .ask { padding: 12px 20px; }
  .bubble { position: absolute; width: 160px; padding: 10px 14px; background: #2f1b5c; color: white; border-radius: 12px; }
}
</style>
<div class="stage"><button class="ask">What is this?</button><div class="bubble">A clay cup from Kiln Street.</div></div>` },
    { how: { en: `1. The button gets a name with two dashes.
2. The bubble is tied to this name.
3. \`bottom\` is the field below the button, in the middle.`, hi: `1. Button ko do dash wala naam.
2. Bubble us naam se bandha.
3. \`bottom\` button ke neeche ka hissa, beech mein.` } },
    { exercise: { task: { en: 'The bubble stands **above** the button, with `margin-bottom: 10px`. Name: `--ask`.', hi: 'Bubble button ke **upar**, `margin-bottom: 10px`. Naam: `--ask`.' }, html: `<style data-cs>
@layer base {
  .stage { position: relative; height: 230px; display: grid; place-items: center; background: #f3effc; }
  .ask { padding: 12px 20px; }
  .bubble { position: absolute; width: 160px; padding: 10px 14px; background: #2f1b5c; color: white; border-radius: 12px; }
}
</style>
<div class="stage"><button class="ask">What is this?</button><div class="bubble">A clay cup from Kiln Street.</div></div>`, starter: '', test: 'return sheet(".ask {\\n  anchor-name: --ask;\\n}\\n.bubble {\\n  position-anchor: --ask;\\n  position-area: top;\\n  margin-bottom: 10px;\\n}");', solution: `.ask {
  anchor-name: --ask;
}
.bubble {
  position-anchor: --ask;
  position-area: top;
  margin-bottom: 10px;
}` } },
    { exercise: { task: { en: 'To the right of the button: `position-area: right`; if there is no room, turn over from left to right: `position-try-fallbacks: flip-inline`.', hi: 'Button ke right: `position-area: right`; jagah na ho to left-right palto: `position-try-fallbacks: flip-inline`.' }, html: `<style data-cs>
@layer base {
  .stage { position: relative; height: 230px; display: grid; place-items: center; background: #f3effc; }
  .ask { padding: 12px 20px; }
  .bubble { position: absolute; width: 160px; padding: 10px 14px; background: #2f1b5c; color: white; border-radius: 12px; }
}
</style>
<div class="stage"><button class="ask">What is this?</button><div class="bubble">A clay cup from Kiln Street.</div></div>`, starter: '', test: 'return sheet(".ask {\\n  anchor-name: --ask;\\n}\\n.bubble {\\n  position-anchor: --ask;\\n  position-area: right;\\n  position-try-fallbacks: flip-inline;\\n}");', solution: `.ask {
  anchor-name: --ask;
}
.bubble {
  position-anchor: --ask;
  position-area: right;
  position-try-fallbacks: flip-inline;
}` } },
    { exercise: { task: { en: 'By hand: the upper edge of the bubble is the lower edge of the button (`top: anchor(--ask bottom)`), its left edge the left one (`left: anchor(--ask left)`).', hi: 'Haath se: bubble ka upar ka kinara button ka neeche wala (`top: anchor(--ask bottom)`), left kinara left wala (`left: anchor(--ask left)`).' }, html: `<style data-cs>
@layer base {
  .stage { position: relative; height: 230px; display: grid; place-items: center; background: #f3effc; }
  .ask { padding: 12px 20px; }
  .bubble { position: absolute; width: 160px; padding: 10px 14px; background: #2f1b5c; color: white; border-radius: 12px; }
}
</style>
<div class="stage"><button class="ask">What is this?</button><div class="bubble">A clay cup from Kiln Street.</div></div>`, starter: '', test: 'return sheet(".ask {\\n  anchor-name: --ask;\\n}\\n.bubble {\\n  top: anchor(--ask bottom);\\n  left: anchor(--ask left);\\n}");', solution: `.ask {
  anchor-name: --ask;
}
.bubble {
  top: anchor(--ask bottom);
  left: anchor(--ask left);
}` } },
    { exercise: { task: { en: 'The bubble is exactly as wide as the button: `width: anchor-size(--ask width)`, below it.', hi: 'Bubble button jitna chauda: `width: anchor-size(--ask width)`, uske neeche.' }, html: `<style data-cs>
@layer base {
  .stage { position: relative; height: 230px; display: grid; place-items: center; background: #f3effc; }
  .ask { padding: 12px 20px; }
  .bubble { position: absolute; width: 160px; padding: 10px 14px; background: #2f1b5c; color: white; border-radius: 12px; }
}
</style>
<div class="stage"><button class="ask">What is this?</button><div class="bubble">A clay cup from Kiln Street.</div></div>`, starter: '', test: 'return sheet(".ask {\\n  anchor-name: --ask;\\n}\\n.bubble {\\n  position-anchor: --ask;\\n  position-area: bottom;\\n  width: anchor-size(--ask width);\\n}");', solution: `.ask {
  anchor-name: --ask;
}
.bubble {
  position-anchor: --ask;
  position-area: bottom;
  width: anchor-size(--ask width);
}` } },
    { exercise: { task: { en: 'An own way out if there is no room: `@position-try --side` with `position-area: left` and `width: 100px`. The bubble stands on top and knows this way: `position-try-fallbacks: --side`.', hi: 'Jagah na ho to apna raasta: `@position-try --side` mein `position-area: left`, `width: 100px`. Bubble upar khada aur ye raasta jaanta hai: `position-try-fallbacks: --side`.' }, html: `<style data-cs>
@layer base {
  .stage { position: relative; height: 230px; display: grid; place-items: center; background: #f3effc; }
  .ask { padding: 12px 20px; }
  .bubble { position: absolute; width: 160px; padding: 10px 14px; background: #2f1b5c; color: white; border-radius: 12px; }
}
</style>
<div class="stage"><button class="ask">What is this?</button><div class="bubble">A clay cup from Kiln Street.</div></div>`, starter: '', test: 'return sheet(".ask {\\n  anchor-name: --ask;\\n}\\n@position-try --side {\\n  position-area: left;\\n  width: 100px;\\n}\\n.bubble {\\n  position-anchor: --ask;\\n  position-area: top;\\n  position-try-fallbacks: --side;\\n}");', solution: `.ask {
  anchor-name: --ask;
}
@position-try --side {
  position-area: left;
  width: 100px;
}
.bubble {
  position-anchor: --ask;
  position-area: top;
  position-try-fallbacks: --side;
}` } },
    { exercise: { task: { en: 'Take the place with the most room first (`position-try-order: most-height`), and hide the bubble when the button is scrolled away (`position-visibility: anchors-visible`). Tie it to `--ask`, below.', hi: 'Sabse zyada oonchi jagah pehle (`position-try-order: most-height`), aur button scroll ho kar jaaye to bubble chhupao (`position-visibility: anchors-visible`). `--ask` se baandho, neeche.' }, html: `<style data-cs>
@layer base {
  .stage { position: relative; height: 230px; display: grid; place-items: center; background: #f3effc; }
  .ask { padding: 12px 20px; }
  .bubble { position: absolute; width: 160px; padding: 10px 14px; background: #2f1b5c; color: white; border-radius: 12px; }
}
</style>
<div class="stage"><button class="ask">What is this?</button><div class="bubble">A clay cup from Kiln Street.</div></div>`, starter: '', test: 'return sheet(".ask {\\n  anchor-name: --ask;\\n}\\n.bubble {\\n  position-anchor: --ask;\\n  position-area: bottom;\\n  position-try-order: most-height;\\n  position-visibility: anchors-visible;\\n}");', solution: `.ask {
  anchor-name: --ask;
}
.bubble {
  position-anchor: --ask;
  position-area: bottom;
  position-try-order: most-height;
  position-visibility: anchors-visible;
}` } },
    { exercise: { task: { en: 'Both in one: `position-try: most-width flip-block`, with `--ask`, on the left.', hi: 'Dono ek saath: `position-try: most-width flip-block`, `--ask`, left mein.' }, html: `<style data-cs>
@layer base {
  .stage { position: relative; height: 230px; display: grid; place-items: center; background: #f3effc; }
  .ask { padding: 12px 20px; }
  .bubble { position: absolute; width: 160px; padding: 10px 14px; background: #2f1b5c; color: white; border-radius: 12px; }
}
</style>
<div class="stage"><button class="ask">What is this?</button><div class="bubble">A clay cup from Kiln Street.</div></div>`, starter: '', test: 'return sheet(".ask {\\n  anchor-name: --ask;\\n}\\n.bubble {\\n  position-anchor: --ask;\\n  position-area: left;\\n  position-try: most-width flip-block;\\n}");', solution: `.ask {
  anchor-name: --ask;
}
.bubble {
  position-anchor: --ask;
  position-area: left;
  position-try: most-width flip-block;
}` } },
    { exercise: { task: { en: 'In a list every card has its own button with the same name. Keep the names inside of the card: `anchor-scope: --ask` for `.stage`.', hi: 'List mein har card ka apna button, same naam. Naam card ke andar rakho: `.stage` par `anchor-scope: --ask`.' }, html: `<style data-cs>
@layer base {
  .stage { position: relative; height: 230px; display: grid; place-items: center; background: #f3effc; }
  .ask { padding: 12px 20px; }
  .bubble { position: absolute; width: 160px; padding: 10px 14px; background: #2f1b5c; color: white; border-radius: 12px; }
}
</style>
<div class="stage"><button class="ask">What is this?</button><div class="bubble">A clay cup from Kiln Street.</div></div>`, starter: '', test: 'return sheet(".stage {\\n  anchor-scope: --ask;\\n}");', solution: `.stage {
  anchor-scope: --ask;
}` } },
  ],
};
