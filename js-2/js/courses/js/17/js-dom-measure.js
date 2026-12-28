export default {
  id: 'js-dom-measure',
  title: { en: 'Sizes and positions', hi: 'Size aur position' },
  blocks: [
    { en: `Where is an element, and how big?

- \`element.getBoundingClientRect()\` → \`{ left, top, width, height, right, bottom }\`, measured from the visible window
- \`offsetWidth\`, \`offsetHeight\`: size with padding and border, whole pixels; \`clientWidth\` without border; \`scrollHeight\`: the whole content, also what is hidden
- \`innerWidth\`, \`innerHeight\`: the window; \`scrollY\`: how far it was scrolled
- \`element.scrollIntoView({ behavior: 'smooth' })\`, \`scrollTo({ top: 0 })\`
- \`document.elementFromPoint(x, y)\`: what lies there?

Measuring forces the browser to calculate the layout. In a loop: first read **all** values, then write all. Mixing (read, write, read, write …) is called layout thrashing and makes pages jerk.`, hi: `Element kahan hai, kitna bada?

- \`element.getBoundingClientRect()\` → \`{ left, top, width, height, right, bottom }\`, dikhne wali window se naapa
- \`offsetWidth\`, \`offsetHeight\`: padding aur border ke saath, poore pixel; \`clientWidth\` bina border; \`scrollHeight\`: poora content, chhupa bhi
- \`innerWidth\`, \`innerHeight\`: window; \`scrollY\`: kitna scroll hua
- \`element.scrollIntoView({ behavior: 'smooth' })\`, \`scrollTo({ top: 0 })\`
- \`document.elementFromPoint(x, y)\`: wahan kya hai?

Naapne par browser ko layout calculate karna padta hai. Loop mein: pehle **saari** values padho, phir sab likho. Mix (padho, likho, padho, likho …) layout thrashing hai aur page jhatke khaata hai.` },
    { title: { en: 'Numbers of a box', hi: 'Box ke numbers' }, code: `const box = document.querySelector('#box');
const r = box.getBoundingClientRect();
console.log(r.width, r.height, box.clientWidth, box.offsetWidth);

const s = document.querySelector('#scroller');
console.log(s.clientHeight, s.scrollHeight);
s.scrollTop = 120;
console.log(s.scrollTop);`, html: `<style data-cs>
@layer base {
  #box { width: 200px; height: 80px; padding: 10px; border: 5px solid #334; background: #cfe3ff; }
  #scroller { height: 100px; width: 200px; margin-top: 12px; overflow-y: auto; background: #eee; }
  #scroller p { height: 60px; margin: 0; padding: 0 10px; }
}
</style>
<div id="box">Box</div>
<div id="scroller"><p>1</p><p>2</p><p>3</p><p>4</p><p>5</p></div>` },
    { exercise: { task: { en: 'Write `sizeOf(element)`: `{ width, height }` as whole numbers, with border.', hi: '`sizeOf(element)` likho: `{ width, height }` poore numbers, border ke saath.' }, html: `<style data-cs>
@layer base {
  #box { width: 200px; height: 80px; padding: 10px; border: 5px solid #334; background: #cfe3ff; }
  #scroller { height: 100px; width: 200px; margin-top: 12px; overflow-y: auto; background: #eee; }
  #scroller p { height: 60px; margin: 0; padding: 0 10px; }
}
</style>
<div id="box">Box</div>
<div id="scroller"><p>1</p><p>2</p><p>3</p><p>4</p><p>5</p></div>`, starter: '', solution: `function sizeOf(element) {
  return { width: element.offsetWidth, height: element.offsetHeight };
}`, test: `return jsx({"do":[["x","sizeOf(document.querySelector('#box'))"]]},[["{ width: 230, height: 110 }","{ height: 110, width: 230 }"]]);` } },
    { exercise: { task: { en: 'Write `isAtEnd(element)`: has this scroll area been scrolled to the bottom? (Allow 2 pixels of rounding.)', hi: '`isAtEnd(element)` likho: kya scroll area neeche tak scroll hua? (2 pixel rounding chalega.)' }, html: `<style data-cs>
@layer base {
  #box { width: 200px; height: 80px; padding: 10px; border: 5px solid #334; background: #cfe3ff; }
  #scroller { height: 100px; width: 200px; margin-top: 12px; overflow-y: auto; background: #eee; }
  #scroller p { height: 60px; margin: 0; padding: 0 10px; }
}
</style>
<div id="box">Box</div>
<div id="scroller"><p>1</p><p>2</p><p>3</p><p>4</p><p>5</p></div>`, starter: '', solution: `function isAtEnd(element) {
  return (
    element.scrollTop + element.clientHeight >= element.scrollHeight - 2
  );
}`, test: `return jsx({"do":[["x","(() => { const s = document.querySelector('#scroller'); const a = isAtEnd(s); s.scrollTop = 9999; return [a, isAtEnd(s)]; })()"]]},["[false, true]"]);` } },
    { exercise: { task: { en: 'Write `centerOf(element)`: `[x, y]` of its middle, as whole numbers relative to its own top left corner of the page box `#box`… that means half of width and height.', hi: '`centerOf(element)` likho: beech ka `[x, y]`, element ke apne upar-left kone se, yaani width aur height ka aadha, poore numbers.' }, html: `<style data-cs>
@layer base {
  #box { width: 200px; height: 80px; padding: 10px; border: 5px solid #334; background: #cfe3ff; }
  #scroller { height: 100px; width: 200px; margin-top: 12px; overflow-y: auto; background: #eee; }
  #scroller p { height: 60px; margin: 0; padding: 0 10px; }
}
</style>
<div id="box">Box</div>
<div id="scroller"><p>1</p><p>2</p><p>3</p><p>4</p><p>5</p></div>`, starter: '', solution: `function centerOf(element) {
  const r = element.getBoundingClientRect();
  return [Math.round(r.width / 2), Math.round(r.height / 2)];
}`, test: `return jsx({"do":[["x","centerOf(document.querySelector('#box'))"],["x","centerOf(document.querySelector('#scroller'))"]]},["[115, 55]","[100, 50]"]);` } },
    { quiz: [{ q: { en: 'Which value tells how tall the content is, including the hidden part?', hi: 'Chhupe hisse ke saath content ki height kaunsi value?' }, options: ['`clientHeight`', '`offsetHeight`', '`scrollHeight`'], answer: 2, why: { en: 'client = visible, scroll = everything.', hi: 'client = dikhne wala, scroll = sab.' } }] },
  ],
};
