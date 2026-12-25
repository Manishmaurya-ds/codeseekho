export default {
  id: 'bugs-four',
  title: { en: 'Bug clinic 4: my rule does nothing', hi: 'Bug clinic 4: mera rule kuch nahi karta' },
  blocks: [
    { en: 'Five questions, always in this order: Is the file loaded? Is the selector right? Is there a typing mistake? Is a stronger rule winning? Does the property work for this kind of box? The panel **Styles** of the browser (F12, or right click → Inspect) answers them: lost rules are crossed out, wrong ones have a yellow sign.', hi: 'Paanch sawaal, hamesha isi order mein: File load hui? Selector sahi? Typing galti? Koi taakatwar rule jeet raha? Property is tarah ke box par chalti hai? Browser ka **Styles** panel (F12, ya right click → Inspect) jawab deta hai: haare rule kate hue, galat par peela nishaan.' },
    { exercise: { task: { en: 'The width does nothing: `span` is inline.', hi: 'Width kuch nahi karti: `span` inline hai.' }, html: `<style data-cs>
@layer base {
  #shop p { color: gray; }
}
</style>
<div id="shop"><p class="price new">₹350</p><span class="chip">New</span><a class="link" href="#x">More</a></div>`, starter: `.chip {
  width: 120px;
  height: 40px;
  background: gold;
}`, test: 'return sheet(".chip {\\n  display: inline-block;\\n  width: 120px;\\n  height: 40px;\\n  background: gold;\\n}");', solution: `.chip {
  display: inline-block;
  width: 120px;
  height: 40px;
  background: gold;
}` } },
    { exercise: { task: { en: 'One dot is missing, one is too much: the price should be `crimson`.', hi: 'Ek dot kam, ek zyada: price `crimson` hona chahiye.' }, html: `<style data-cs>
@layer base {
  #shop p { color: gray; }
}
</style>
<div id="shop"><p class="price new">₹350</p><span class="chip">New</span><a class="link" href="#x">More</a></div>`, starter: `price {
  color: .crimson;
}`, test: 'return sheet(".price {\\n  color: crimson;\\n}");', solution: `.price {
  color: crimson;
}` } },
    { exercise: { task: { en: '`.price .new` looks for a `.new` **inside** of `.price`. Both classes are on one element.', hi: '`.price .new` `.price` ke **andar** `.new` dhoondhta hai. Dono class ek element par hain.' }, html: `<style data-cs>
@layer base {
  #shop p { color: gray; }
}
</style>
<div id="shop"><p class="price new">₹350</p><span class="chip">New</span><a class="link" href="#x">More</a></div>`, starter: `.price .new {
  font-weight: 800;
}`, test: 'return sheet(".price.new {\\n  font-weight: 800;\\n}");', solution: `.price.new {
  font-weight: 800;
}` } },
    { exercise: { task: { en: 'The forgotten bracket swallows the next rule.', hi: 'Bhoola hua bracket agla rule nigal gaya.' }, html: `<style data-cs>
@layer base {
  #shop p { color: gray; }
}
</style>
<div id="shop"><p class="price new">₹350</p><span class="chip">New</span><a class="link" href="#x">More</a></div>`, starter: `.chip {
  background: lightgreen;

.link {
  color: seagreen;
}`, test: 'return sheet(".chip {\\n  background: lightgreen;\\n}\\n.link {\\n  color: seagreen;\\n}");', solution: `.chip {
  background: lightgreen;
}
.link {
  color: seagreen;
}` } },
    { exercise: { task: { en: '`justify-content: center` does nothing without flex or grid.', hi: 'Flex ya grid ke bina `justify-content: center` kuch nahi karta.' }, html: `<style data-cs>
@layer base {
  #shop p { color: gray; }
}
</style>
<div id="shop"><p class="price new">₹350</p><span class="chip">New</span><a class="link" href="#x">More</a></div>`, starter: `#shop {
  justify-content: center;
  gap: 12px;
}`, test: 'return sheet("#shop {\\n  display: flex;\\n  justify-content: center;\\n  gap: 12px;\\n}");', solution: `#shop {
  display: flex;
  justify-content: center;
  gap: 12px;
}` } },
    { exercise: { task: { en: 'The order of the link states is wrong: `:hover` never wins against `:link`. Keep the order link, visited, hover, active.', hi: 'Link states ka order galat: `:hover` kabhi `:link` se nahi jeet-ta. Order: link, visited, hover, active.' }, html: `<style data-cs>
@layer base {
  #shop p { color: gray; }
}
</style>
<div id="shop"><p class="price new">₹350</p><span class="chip">New</span><a class="link" href="#x">More</a></div>`, starter: `.link:hover {
  color: crimson;
}
.link:link {
  color: navy;
}`, test: 'return sheet(".link:link {\\n  color: navy;\\n}\\n.link:hover {\\n  color: crimson;\\n}") && ck(["loose",["src:/:link[\\\\s\\\\S]*:hover/","First :link, then :hover","Pehle :link, phir :hover"]]);', solution: `.link:link {
  color: navy;
}
.link:hover {
  color: crimson;
}` } },
  ],
};
