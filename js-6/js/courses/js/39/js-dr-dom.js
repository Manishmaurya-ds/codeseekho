export default {
  id: 'js-dr-dom',
  title: { en: 'Speed drills: the page', hi: 'Speed drills: page' },
  blocks: [
    { en: 'Every drill starts with the fresh page. One or two lines are enough each time.', hi: 'Har drill taaze page se. Har baar ek-do lines kaafi.' },
    { exercise: { task: { en: '`getElementById`: give the element `out` the text `ready`.', hi: '`getElementById`: element `out` ka text `ready`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.getElementById('out').textContent = 'ready';`, test: 'return jsx({"do":[["see","#out"]],"src":[["/getElementById/","Use `getElementById`","`getElementById` use karo"]]},["\\"ready\\""]);' } },
    { exercise: { task: { en: `\`querySelector\`: make the first link's text \`Start\`.`, hi: '`querySelector`: pehle link ka text `Start`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('nav a').textContent = 'Start';`, test: 'return jsx({"do":[["see","nav a"]]},["[\\"Start\\", \\"Blog\\"]"]);' } },
    { exercise: { task: { en: '`querySelectorAll` and `forEach`: put `!` behind every fruit in the list.', hi: '`querySelectorAll` aur `forEach`: list ke har fruit ke peeche `!`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelectorAll('#list li').forEach((li) => {
  li.textContent += '!';
});`, test: `return jsx({"do":[["x","[...document.querySelectorAll('#list li')].map((x) => x.textContent)"]]},["[\\"Mango!\\", \\"Guava!\\", \\"Papaya!\\"]"]);` } },
    { exercise: { task: { en: '`createElement` and `append`: add `<li>Kiwi</li>` at the end.', hi: '`createElement` aur `append`: ant mein `<li>Kiwi</li>`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const li = document.createElement('li');
li.textContent = 'Kiwi';
document.querySelector('#list').append(li);`, test: `return jsx({"do":[["x","document.querySelector('#list').lastElementChild.outerHTML"]]},["\\"<li>Kiwi</li>\\""]);` } },
    { exercise: { task: { en: '`prepend`: put `<li>Fig</li>` in front of all others.', hi: '`prepend`: sabse aage `<li>Fig</li>`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const li = document.createElement('li');
li.textContent = 'Fig';
document.querySelector('#list').prepend(li);`, test: `return jsx({"do":[["x","document.querySelector('#list').firstElementChild.textContent"]]},["\\"Fig\\""]);` } },
    { exercise: { task: { en: '`before` and `after`: put `<hr>` before the form and a `<hr>` after it.', hi: '`before` aur `after`: form se pehle aur baad `<hr>`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const form = document.querySelector('#f');
form.before(document.createElement('hr'));
form.after(document.createElement('hr'));`, test: `return jsx({"do":[["x","[document.querySelector('#f').previousElementSibling.tagName, document.querySelector('#f').nextElementSibling.tagName]"]]},["[\\"HR\\", \\"HR\\"]"]);` } },
    { exercise: { task: { en: '`remove`: delete the fruit on sale.', hi: '`remove`: sale wala fruit hatao.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('.sale').remove();`, test: `return jsx({"do":[["x","document.querySelectorAll('#list li').length"]]},["2"]);` } },
    { exercise: { task: { en: '`replaceWith`: replace the paragraph `#out` by `<strong id="out">new</strong>`.', hi: '`replaceWith`: paragraph `#out` ki jagah `<strong id="out">new</strong>`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const strong = document.createElement('strong');
strong.id = 'out';
strong.textContent = 'new';
document.querySelector('#out').replaceWith(strong);`, test: `return jsx({"do":[["x","document.querySelector('#out').outerHTML"]]},["\\"<strong id=\\\\\\"out\\\\\\">new</strong>\\""]);` } },
    { exercise: { task: { en: '`replaceChildren`: empty the list and put only one `<li>Sold out</li>` into it.', hi: '`replaceChildren`: list khaali karke sirf `<li>Sold out</li>`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const li = document.createElement('li');
li.textContent = 'Sold out';
document.querySelector('#list').replaceChildren(li);`, test: `return jsx({"do":[["x","document.querySelector('#list').innerHTML"]]},["\\"<li>Sold out</li>\\""]);` } },
    { exercise: { task: { en: '`insertAdjacentHTML`: put `<li>Lychee</li>` directly behind the first `li`.', hi: '`insertAdjacentHTML`: pehle `li` ke theek peeche `<li>Lychee</li>`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document
  .querySelector('#list li')
  .insertAdjacentHTML('afterend', '<li>Lychee</li>');`, test: `return jsx({"do":[["x","[...document.querySelectorAll('#list li')].map((x) => x.textContent)"]]},["[\\"Mango\\", \\"Lychee\\", \\"Guava\\", \\"Papaya\\"]"]);` } },
    { exercise: { task: { en: '`cloneNode`: append a copy of the first fruit to the list.', hi: '`cloneNode`: pehle fruit ki copy list ke ant mein.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const list = document.querySelector('#list');
list.append(list.firstElementChild.cloneNode(true));`, test: `return jsx({"do":[["x","[document.querySelectorAll('#list li').length, document.querySelector('#list').lastElementChild.dataset.id]"]]},["[4, \\"1\\"]"]);` } },
    { exercise: { task: { en: '`closest`: from the second link, find the surrounding `header` and give it the class `found`.', hi: '`closest`: doosre link se bahar wala `header` dhoondho, class `found` do.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document
  .querySelectorAll('nav a')[1]
  .closest('header')
  .classList.add('found');`, test: `return jsx({"do":[["x","document.querySelector('#top').className"]]},["\\"found\\""]);` } },
    { exercise: { task: { en: '`matches`: write into `#out` how many `li` match `.fruit:not(.sale)`.', hi: '`matches`: `#out` mein likho kitne `li` `.fruit:not(.sale)` se match karte hain.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const all = [...document.querySelectorAll('#list li')];
document.querySelector('#out').textContent = all.filter((li) =>
  li.matches('.fruit:not(.sale)'),
).length;`, test: 'return jsx({"do":[["see","#out"]]},["\\"1\\""]);' } },
    { exercise: { task: { en: '`classList.replace`: `sale` becomes `sold`.', hi: '`classList.replace`: `sale` ki jagah `sold`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('.sale').classList.replace('sale', 'sold');`, test: `return jsx({"do":[["x","document.querySelectorAll('#list li')[1].className"]]},["\\"fruit sold\\""]);` } },
    { exercise: { task: { en: '`setAttribute`: give the picture the `alt` text `A strawberry`.', hi: '`setAttribute`: picture ko `alt` text `A strawberry`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('#pic').setAttribute('alt', 'A strawberry');`, test: `return jsx({"do":[["x","document.querySelector('#pic').alt"]]},["\\"A strawberry\\""]);` } },
    { exercise: { task: { en: '`hasAttribute` and `removeAttribute`: no link may open a new window any more.', hi: '`hasAttribute`, `removeAttribute`: koi link nayi window na khole.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `for (const a of document.querySelectorAll('a'))
  if (a.hasAttribute('target')) a.removeAttribute('target');`, test: `return jsx({"do":[["x","document.querySelectorAll('[target]').length"]]},["0"]);` } },
    { exercise: { task: { en: '`toggleAttribute`: switch `hidden` of the box on.', hi: '`toggleAttribute`: box ka `hidden` on karo.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('#box').toggleAttribute('hidden');`, test: `return jsx({"do":[["x","document.querySelector('#box').hidden"]]},["true"]);` } },
    { exercise: { task: { en: '`dataset`: write the sum of all `data-id` into `#out`.', hi: '`dataset`: saare `data-id` ka jod `#out` mein.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `let sum = 0;
for (const li of document.querySelectorAll('[data-id]'))
  sum += Number(li.dataset.id);
document.querySelector('#out').textContent = sum;`, test: 'return jsx({"do":[["see","#out"]]},["\\"6\\""]);' } },
    { exercise: { task: { en: '`style.setProperty`: give the box the CSS variable `--glow` with the value `12px`.', hi: '`style.setProperty`: box ko CSS variable `--glow`, value `12px`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('#box').style.setProperty('--glow', '12px');`, test: `return jsx({"do":[["x","document.querySelector('#box').style.getPropertyValue('--glow')"]]},["\\"12px\\""]);` } },
    { exercise: { task: { en: '`getComputedStyle`: write the real `display` of the first `li` into `#out`.', hi: '`getComputedStyle`: pehle `li` ka asli `display` `#out` mein.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('#out').textContent = getComputedStyle(
  document.querySelector('#list li'),
).display;`, test: 'return jsx({"do":[["see","#out"]]},["\\"list-item\\""]);' } },
    { exercise: { task: { en: '`getBoundingClientRect`: write the size of the box as `120 x 60` into `#out`.', hi: '`getBoundingClientRect`: box ka size `120 x 60` `#out` mein.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const { width, height } = document
  .querySelector('#box')
  .getBoundingClientRect();
document.querySelector('#out').textContent = \`\${width} x \${height}\`;`, test: 'return jsx({"do":[["see","#out"]]},["\\"120 x 60\\""]);' } },
    { exercise: { task: { en: '`children` and `childNodes`: write `3 / …` into `#out`: the number of elements in the list and the number of all nodes.', hi: '`children` aur `childNodes`: `#out` mein list ke elements aur saare nodes ki ginti: `3 / …`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const list = document.querySelector('#list');
document.querySelector('#out').textContent =
  \`\${list.children.length} / \${list.childNodes.length}\`;`, test: 'return jsx({"do":[["see","#out"]]},["\\"3 / 3\\""]);' } },
    { exercise: { task: { en: '`contains`: is the button inside the form? Write `true` or `false` into `#out`.', hi: '`contains`: kya button form ke andar? `#out` mein `true` ya `false`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('#out').textContent = document
  .querySelector('#f')
  .contains(document.querySelector('button'));`, test: 'return jsx({"do":[["see","#out"]]},["\\"true\\""]);' } },
    { exercise: { task: { en: '`new FormData`: write all values of the form as JSON into `#out`.', hi: '`new FormData`: form ki saari values JSON mein `#out` mein.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('#out').textContent = JSON.stringify(
  Object.fromEntries(new FormData(document.querySelector('#f'))),
);`, test: 'return jsx({"do":[["see","#out"]]},["\\"{\\\\\\"name\\\\\\":\\\\\\"Mia\\\\\\",\\\\\\"size\\\\\\":\\\\\\"M\\\\\\"}\\""]);' } },
    { exercise: { task: { en: '`checked`: tick the box and write into `#out` whether it is ticked.', hi: '`checked`: checkbox tick karo, `#out` mein likho tick hai ya nahi.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const news = document.querySelector('#news');
news.checked = true;
document.querySelector('#out').textContent = news.checked;`, test: `return jsx({"do":[["x","[see('#out'), document.querySelector('#news').checked]"]]},["[\\"true\\", true]"]);` } },
    { exercise: { task: { en: '`new Option`: add `XL` to the sizes and choose it.', hi: '`new Option`: sizes mein `XL` jodo aur chuno.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const size = document.querySelector('#size');
size.add(new Option('XL', 'XL'));
size.value = 'XL';`, test: `return jsx({"do":[["x","[document.querySelector('#size').options.length, document.querySelector('#size').value]"]]},["[3, \\"XL\\"]"]);` } },
    { exercise: { task: { en: '`setCustomValidity`: the name field counts as wrong with the message `Too short`.', hi: '`setCustomValidity`: name field galat, message `Too short`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('#name').setCustomValidity('Too short');`, test: `return jsx({"do":[["x","[document.querySelector('#name').validity.valid, document.querySelector('#name').validationMessage]"]]},["[false, \\"Too short\\"]"]);` } },
    { exercise: { task: { en: '`focus` and `select`: put the cursor into the name field and mark its whole text.', hi: '`focus` aur `select`: cursor name field mein, poora text select.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const name = document.querySelector('#name');
name.focus();
name.select();`, test: `return jsx({"do":[["x","[document.activeElement.id, document.querySelector('#name').selectionEnd - document.querySelector('#name').selectionStart]"]]},["[\\"name\\", 3]"]);` } },
    { exercise: { task: { en: '`new CustomEvent` and `dispatchEvent`: `#list` sends an event `sale` with `detail: 20`; the listener writes `20 % off` into `#out`.', hi: '`new CustomEvent`, `dispatchEvent`: `#list` event `sale` bheje, `detail: 20`; listener `#out` mein `20 % off`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const list = document.querySelector('#list');
list.addEventListener('sale', (e) => {
  document.querySelector('#out').textContent = \`\${e.detail} % off\`;
});
list.dispatchEvent(new CustomEvent('sale', { detail: 20 }));`, test: 'return jsx({"do":[["see","#out"]]},["\\"20 % off\\""]);' } },
    { exercise: { task: { en: '`once`: the button counts only its very first click in `#out` (`clicked`), afterwards the listener is gone. Every click adds a dot by a second listener: `clicked`, then `clicked.` …', hi: '`once`: button sirf pehla click `#out` mein likhe (`clicked`), phir listener gayab. Doosra listener har baad ke click par dot jode: `clicked`, phir `clicked.` …' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const out = document.querySelector('#out');
const button = document.querySelector('button');
button.type = 'button';
button.addEventListener('click', () => {
  if (out.textContent.startsWith('clicked')) out.textContent += '.';
});
button.addEventListener(
  'click',
  () => {
    out.textContent = 'clicked';
  },
  { once: true },
);`, test: 'return jsx({"do":[["click","button"],["see","#out"],["click","button"],["see","#out"]]},["\\"clicked\\"","\\"clicked.\\""]);' } },
    { exercise: { task: { en: '`new DocumentFragment`: append 100 `li` (`1` … `100`) with one single change of the page.', hi: '`new DocumentFragment`: 100 `li` (`1` … `100`) page ke ek hi badlaav se jodo.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const part = new DocumentFragment();
for (let i = 1; i <= 100; i++) {
  const li = document.createElement('li');
  li.textContent = i;
  part.append(li);
}
document.querySelector('#list').append(part);`, test: `return jsx({"do":[["x","[document.querySelectorAll('#list li').length, document.querySelector('#list').lastElementChild.textContent]"]]},["[103, \\"100\\"]"]);` } },
    { exercise: { task: { en: '`document.title`: the tab shows the number of fruits: `(3) Fruit shop`.', hi: '`document.title`: tab fruits ki ginti dikhaye: `(3) Fruit shop`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.title = \`(\${document.querySelectorAll('#list li').length}) Fruit shop\`;`, test: 'return jsx({"do":[["x","document.title"]]},["\\"(3) Fruit shop\\""]);' } },
    { exercise: { task: { en: '`createTreeWalker`: collect all texts of the list in order and write them, joined with `+`, into `#out`.', hi: '`createTreeWalker`: list ke saare texts order mein, `+` se jude, `#out` mein.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const walker = document.createTreeWalker(
  document.querySelector('#list'),
  NodeFilter.SHOW_TEXT,
);
const texts = [];
while (walker.nextNode()) texts.push(walker.currentNode.data);
document.querySelector('#out').textContent = texts.join('+');`, test: 'return jsx({"do":[["see","#out"]]},["\\"Mango+Guava+Papaya\\""]);' } },
    { exercise: { task: { en: '`new Range`: mark only the letters `ang` of `Mango` with `<mark>` (`surroundContents`).', hi: '`new Range`: `Mango` ke sirf `ang` ko `<mark>` se mark karo (`surroundContents`).' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const text = document.querySelector('#list li').firstChild;
const range = new Range();
range.setStart(text, 1);
range.setEnd(text, 4);
range.surroundContents(document.createElement('mark'));`, test: `return jsx({"do":[["x","document.querySelector('#list li').innerHTML"]]},["\\"M<mark>ang</mark>o\\""]);` } },
    { exercise: { task: { en: `\`new DOMParser\`: read the text \`'<p>A</p><p>B</p>'\` as HTML without putting it into the page, and write the number of paragraphs into \`#out\`.`, hi: `\`new DOMParser\`: text \`'<p>A</p><p>B</p>'\` ko HTML ki tarah padho bina page mein daale, paragraphs ki ginti \`#out\` mein.` }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const page = new DOMParser().parseFromString(
  '<p>A</p><p>B</p>',
  'text/html',
);
document.querySelector('#out').textContent =
  page.querySelectorAll('p').length;`, test: 'return jsx({"do":[["see","#out"]]},["\\"2\\""]);' } },
    { exercise: { task: { en: `\`attachShadow\`: put a shadow root into the box and \`<b>inside</b>\` into it; \`document.querySelector('b')\` must not find it.`, hi: `\`attachShadow\`: box mein shadow root, usme \`<b>inside</b>\`; \`document.querySelector('b')\` ko na mile.` }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('#box').attachShadow({ mode: 'open' }).innerHTML =
  '<b>inside</b>';`, test: `return jsx({"do":[["x","[document.querySelector('b'), document.querySelector('#box').shadowRoot.textContent]"]]},["[null, \\"inside\\"]"]);` } },
    { exercise: { task: { en: `\`animate\`: move the box 100 px to the right in 40 ms and let it stay there (\`fill: 'forwards'\`); when it has finished, \`#out\` says \`done\`.`, hi: `\`animate\`: box 40 ms mein 100 px right, wahin rahe (\`fill: 'forwards'\`); khatam par \`#out\` mein \`done\`.` }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const move = document
  .querySelector('#box')
  .animate([{ transform: 'none' }, { transform: 'translateX(100px)' }], {
    duration: 40,
    fill: 'forwards',
  });
move.finished.then(() => {
  document.querySelector('#out').textContent = 'done';
});`, test: 'return jsx({"do":[["wait","200"],["see","#out"]]},["\\"done\\""]);' } },
    { exercise: { task: { en: '`window.matchMedia`: write `small` into `#out` if the page is narrower than 5000 px (which is always the case), otherwise `huge`.', hi: '`window.matchMedia`: page 5000 px se patla (hamesha) toh `#out` mein `small`, warna `huge`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `document.querySelector('#out').textContent = window.matchMedia(
  '(max-width: 5000px)',
).matches
  ? 'small'
  : 'huge';`, test: 'return jsx({"do":[["see","#out"]]},["\\"small\\""]);' } },
    { exercise: { task: { en: '`sessionStorage`: count in it how often the program ran and write the number into `#out` (first time: 1).', hi: '`sessionStorage`: program kitni baar chala, usme gino, `#out` mein likho (pehli baar 1).' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `const n = Number(sessionStorage.getItem('runs') ?? 0) + 1;
sessionStorage.setItem('runs', n);
document.querySelector('#out').textContent = n;`, test: `return jsx({"do":[["x","see('#out') === sessionStorage.getItem('runs')"]]},["true"]);` } },
    { exercise: { task: { en: `\`history.state\`: call \`history.replaceState({ page: 2 }, '')\` and write \`history.state.page\` into \`#out\`. If the browser forbids it here, write \`2\` anyway (use \`try\`).`, hi: `\`history.state\`: \`history.replaceState({ page: 2 }, '')\` bulao, \`history.state.page\` \`#out\` mein. Browser yahan mana kare toh bhi \`2\` likho (\`try\`).` }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 16px; color: #26332a; } h1 { font-size: 1.3rem; margin: 0; } nav a { color: #1f6b45; } ul { padding-left: 20px; } .sale { color: #b4532a; font-weight: 600; } #pic { border-radius: 12px; display: block; margin-top: 12px; } #box { border-radius: 12px; } input, select, button { font: inherit; padding: 6px 10px; }
}
</style>
<header id="top"><h1>Fruit shop</h1><nav><a href="#a">Home</a> <a href="#b" target="_blank">Blog</a></nav></header>
<ul id="list"><li class="fruit" data-id="1">Mango</li><li class="fruit sale" data-id="2">Guava</li><li data-id="3">Papaya</li></ul>
<form id="f"><input id="name" name="name" value="Mia"><input type="checkbox" id="news" name="news"><select id="size" name="size"><option>S</option><option selected>M</option></select><button>Send</button></form>
<img id="pic" src="photos/strawberry.jpg" alt="" width="120"><p id="out">text</p><div id="box" style="width:120px;height:60px;background:#f3d9c9"></div>`, starter: '', solution: `let page = 2;
try {
  history.replaceState({ page: 2 }, '');
  page = history.state.page;
} catch {
  page = 2;
}
document.querySelector('#out').textContent = page;`, test: 'return jsx({"do":[["see","#out"]]},["\\"2\\""]);' } },
  ],
};
