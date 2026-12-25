export default {
  id: 'appear-disappear',
  title: { en: 'Come in and go out: @starting-style', hi: 'Aana aur jaana: @starting-style' },
  blocks: [
    { en: `Two things could never be animated: something that appears from \`display: none\`, and something that goes there. Now both work:

1. \`@starting-style { … }\` says how the element looks **before** its first moment.
2. \`transition-behavior: allow-discrete\` lets \`display\` wait until the end.`, hi: `Do cheezein kabhi animate nahi hoti thin: \`display: none\` se aana, aur wahan jaana. Ab dono:

1. \`@starting-style { … }\` batata hai element apne **pehle** pal se pehle kaisa.
2. \`transition-behavior: allow-discrete\` \`display\` ko ant tak rokta hai.` },
    { title: { en: 'A popover that floats in and out', hi: 'Popover jo tairta aaye aur jaaye' }, code: `#hello {
  opacity: 0;
  translate: 0 30px;
  transition: opacity 0.4s, translate 0.4s, display 0.4s allow-discrete, overlay 0.4s allow-discrete;
}
#hello:popover-open {
  opacity: 1;
  translate: 0 0;
}
@starting-style {
  #hello:popover-open {
    opacity: 0;
    translate: 0 30px;
  }
}`, html: `<style data-cs>
@layer base {
  #hello { padding: 20px 30px; border: 0; border-radius: 16px; background: #2f1b5c; color: white; }
}
</style>
<button popovertarget="hello">Say hello</button>
<div id="hello" popover>Good evening!</div>` },
    { how: { en: `1. The closed state: invisible and 30 pixels lower. That is where it goes when it closes.
2. The open state.
3. The starting state: from here it comes in.
4. \`display\` and \`overlay\` wait 0.4 seconds, so that we can see the way out.`, hi: `1. Band haalat: gayab aur 30 pixel neeche. Band hone par yahin jaata hai.
2. Khuli haalat.
3. Shuru ki haalat: yahan se aata hai.
4. \`display\` aur \`overlay\` 0.4 second rukte hain, taaki jaana dikhe.` } },
    { exercise: { task: { en: 'The popover grows in: closed `scale: 0.6`, open `scale: 1`, `transition: scale 0.3s`, and in `@starting-style` the open one begins with `scale: 0.6`.', hi: 'Popover badhte hue aaye: band `scale: 0.6`, khula `scale: 1`, `transition: scale 0.3s`, `@starting-style` mein khula `scale: 0.6` se shuru.' }, html: `<style data-cs>
@layer base {
  #hello { padding: 20px 30px; border: 0; border-radius: 16px; background: #2f1b5c; color: white; }
}
</style>
<button popovertarget="hello">Say hello</button>
<div id="hello" popover>Good evening!</div>`, starter: '', test: 'return sheet("#hello {\\n  scale: 0.6;\\n  transition: scale 0.3s;\\n}\\n#hello:popover-open {\\n  scale: 1;\\n}\\n@starting-style {\\n  #hello:popover-open {\\n    scale: 0.6;\\n  }\\n}");', solution: `#hello {
  scale: 0.6;
  transition: scale 0.3s;
}
#hello:popover-open {
  scale: 1;
}
@starting-style {
  #hello:popover-open {
    scale: 0.6;
  }
}` } },
    { exercise: { task: { en: 'Fade out completely before it is gone: `transition: opacity 0.5s, display 0.5s allow-discrete`, closed `opacity: 0`, open `opacity: 1`.', hi: 'Jaane se pehle poora feeka ho: `transition: opacity 0.5s, display 0.5s allow-discrete`, band `opacity: 0`, khula `opacity: 1`.' }, html: `<style data-cs>
@layer base {
  #hello { padding: 20px 30px; border: 0; border-radius: 16px; background: #2f1b5c; color: white; }
}
</style>
<button popovertarget="hello">Say hello</button>
<div id="hello" popover>Good evening!</div>`, starter: '', test: 'return sheet("#hello {\\n  opacity: 0;\\n  transition: opacity 0.5s, display 0.5s allow-discrete;\\n}\\n#hello:popover-open {\\n  opacity: 1;\\n}");', solution: `#hello {
  opacity: 0;
  transition: opacity 0.5s, display 0.5s allow-discrete;
}
#hello:popover-open {
  opacity: 1;
}` } },
    { exercise: { task: { en: 'As single lines: `transition-property: display, overlay`, `transition-duration: 0.4s`, `transition-behavior: allow-discrete`.', hi: 'Alag lines: `transition-property: display, overlay`, `transition-duration: 0.4s`, `transition-behavior: allow-discrete`.' }, html: `<style data-cs>
@layer base {
  #hello { padding: 20px 30px; border: 0; border-radius: 16px; background: #2f1b5c; color: white; }
}
</style>
<button popovertarget="hello">Say hello</button>
<div id="hello" popover>Good evening!</div>`, starter: '', test: 'return sheet("#hello {\\n  transition-property: display, overlay;\\n  transition-duration: 0.4s;\\n  transition-behavior: allow-discrete;\\n}");', solution: `#hello {
  transition-property: display, overlay;
  transition-duration: 0.4s;
  transition-behavior: allow-discrete;
}` } },
  ],
};
