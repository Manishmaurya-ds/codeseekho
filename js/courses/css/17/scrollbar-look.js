export default {
  id: 'scrollbar-look',
  title: { en: 'Scrollbars and their manners', hi: 'Scrollbar aur unke tehzeeb' },
  blocks: [
    { en: 'A scrollbar may be thin, coloured or hidden, and it can be stopped from dragging the page along.', hi: 'Scrollbar patla, rangeen ya chhupa ho sakta hai, aur page ko saath kheenchne se roka ja sakta hai.' },
    { exercise: { task: { en: 'Thin, with a `#6638d6` bar on `#e2d8fa`: `scrollbar-width`, `scrollbar-color`.', hi: 'Patla, `#e2d8fa` par `#6638d6`: `scrollbar-width`, `scrollbar-color`.' }, html: `<style data-cs>
@layer base {
  .talk { height: 150px; overflow: auto; padding: 10px; background: #f3effc; }
}
</style>
<div class="talk"><p>Did you feed the cat?</p><p>Which cat?</p><p>The one on your laptop.</p><p>Ah. That cat.</p><p>She is typing.</p><p>What does she write?</p></div>`, starter: '', test: 'return sheet(".talk {\\n  scrollbar-width: thin;\\n  scrollbar-color: #6638d6 #e2d8fa;\\n}");', solution: `.talk {
  scrollbar-width: thin;
  scrollbar-color: #6638d6 #e2d8fa;
}` } },
    { exercise: { task: { en: 'No bar at all, scrolling still works.', hi: 'Bar bilkul nahi, scroll phir bhi.' }, html: `<style data-cs>
@layer base {
  .talk { height: 150px; overflow: auto; padding: 10px; background: #f3effc; }
}
</style>
<div class="talk"><p>Did you feed the cat?</p><p>Which cat?</p><p>The one on your laptop.</p><p>Ah. That cat.</p><p>She is typing.</p><p>What does she write?</p></div>`, starter: '', test: 'return sheet(".talk {\\n  scrollbar-width: none;\\n}");', solution: `.talk {
  scrollbar-width: none;
}` } },
    { exercise: { task: { en: 'At the end of the box the page behind should not begin to scroll: `overscroll-behavior: contain`.', hi: 'Box ke ant par peeche ka page scroll na ho: `overscroll-behavior: contain`.' }, html: `<style data-cs>
@layer base {
  .talk { height: 150px; overflow: auto; padding: 10px; background: #f3effc; }
}
</style>
<div class="talk"><p>Did you feed the cat?</p><p>Which cat?</p><p>The one on your laptop.</p><p>Ah. That cat.</p><p>She is typing.</p><p>What does she write?</p></div>`, starter: '', test: 'return sheet(".talk {\\n  overscroll-behavior: contain;\\n}");', solution: `.talk {
  overscroll-behavior: contain;
}` } },
    { exercise: { task: { en: 'Only one direction: no "back" gesture sideways (`overscroll-behavior-x: none`), upwards as always (`overscroll-behavior-y: auto`).', hi: 'Sirf ek disha: side mein "back" nahi (`overscroll-behavior-x: none`), upar-neeche normal (`overscroll-behavior-y: auto`).' }, html: `<style data-cs>
@layer base {
  .talk { height: 150px; overflow: auto; padding: 10px; background: #f3effc; }
}
</style>
<div class="talk"><p>Did you feed the cat?</p><p>Which cat?</p><p>The one on your laptop.</p><p>Ah. That cat.</p><p>She is typing.</p><p>What does she write?</p></div>`, starter: '', test: 'return sheet(".talk {\\n  overscroll-behavior-x: none;\\n  overscroll-behavior-y: auto;\\n}");', solution: `.talk {
  overscroll-behavior-x: none;
  overscroll-behavior-y: auto;
}` } },
    { exercise: { task: { en: 'In reading direction: `overscroll-behavior-block: contain`, `overscroll-behavior-inline: none`.', hi: 'Padhne ki disha: `overscroll-behavior-block: contain`, `overscroll-behavior-inline: none`.' }, html: `<style data-cs>
@layer base {
  .talk { height: 150px; overflow: auto; padding: 10px; background: #f3effc; }
}
</style>
<div class="talk"><p>Did you feed the cat?</p><p>Which cat?</p><p>The one on your laptop.</p><p>Ah. That cat.</p><p>She is typing.</p><p>What does she write?</p></div>`, starter: '', test: 'return sheet(".talk {\\n  overscroll-behavior-block: contain;\\n  overscroll-behavior-inline: none;\\n}");', solution: `.talk {
  overscroll-behavior-block: contain;
  overscroll-behavior-inline: none;
}` } },
    { exercise: { task: { en: 'The room for the bar is kept free on both sides, so that nothing jumps: `scrollbar-gutter: stable both-edges`.', hi: 'Bar ki jagah dono taraf khaali, taaki kuch na uchhle: `scrollbar-gutter: stable both-edges`.' }, html: `<style data-cs>
@layer base {
  .talk { height: 150px; overflow: auto; padding: 10px; background: #f3effc; }
}
</style>
<div class="talk"><p>Did you feed the cat?</p><p>Which cat?</p><p>The one on your laptop.</p><p>Ah. That cat.</p><p>She is typing.</p><p>What does she write?</p></div>`, starter: '', test: 'return sheet(".talk {\\n  scrollbar-gutter: stable both-edges;\\n}");', solution: `.talk {
  scrollbar-gutter: stable both-edges;
}` } },
    { exercise: { task: { en: 'The old way for Chrome and Safari: `.talk::-webkit-scrollbar` `8px` wide, `.talk::-webkit-scrollbar-thumb` with `background: #6638d6` and `border-radius: 4px`.', hi: 'Chrome aur Safari ka purana tareeka: `.talk::-webkit-scrollbar` `8px` chauda, `.talk::-webkit-scrollbar-thumb` `background: #6638d6`, `border-radius: 4px`.' }, html: `<style data-cs>
@layer base {
  .talk { height: 150px; overflow: auto; padding: 10px; background: #f3effc; }
}
</style>
<div class="talk"><p>Did you feed the cat?</p><p>Which cat?</p><p>The one on your laptop.</p><p>Ah. That cat.</p><p>She is typing.</p><p>What does she write?</p></div>`, starter: '', test: 'return sheet(".talk::-webkit-scrollbar {\\n  width: 8px;\\n}\\n.talk::-webkit-scrollbar-thumb {\\n  background: #6638d6;\\n  border-radius: 4px;\\n}");', solution: `.talk::-webkit-scrollbar {
  width: 8px;
}
.talk::-webkit-scrollbar-thumb {
  background: #6638d6;
  border-radius: 4px;
}` } },
  ],
};
