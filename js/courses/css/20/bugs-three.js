export default {
  id: 'bugs-three',
  title: { en: 'Bug clinic 3: above, below, stuck', hi: 'Bug clinic 3: upar, neeche, chipka' },
  blocks: [
    { exercise: { task: { en: '`z-index: 99` does not work: it needs a position.', hi: '`z-index: 99` kaam nahi karta: use position chahiye.' }, html: `<style data-cs>
@layer base {
  .shop { height: 200px; overflow: auto; background: #f3efe6; } .product { margin: 20px; padding: 40px; background: white; } .menu { background: #101828; color: white; padding: 20px; } .bar { background: gold; }
}
</style>
<div class="shop"><header class="bar">Shop</header><div class="product"><b class="tag">-20%</b><img src="photos/lamp.jpg" alt="" hidden>Lamp</div><div class="menu">Menu</div></div><button class="go">Send</button>`, starter: `.menu {
  z-index: 99;
}`, test: 'return sheet(".menu {\\n  position: relative;\\n  z-index: 99;\\n}");', solution: `.menu {
  position: relative;
  z-index: 99;
}` } },
    { exercise: { task: { en: 'The tag should sit in the corner of its product, but it flies to the corner of the page. The parent must be the reference.', hi: 'Tag apne product ke kone mein hona chahiye, par page ke kone mein udta hai. Parent ko sandarbh banao.' }, html: `<style data-cs>
@layer base {
  .shop { height: 200px; overflow: auto; background: #f3efe6; } .product { margin: 20px; padding: 40px; background: white; } .menu { background: #101828; color: white; padding: 20px; } .bar { background: gold; }
}
</style>
<div class="shop"><header class="bar">Shop</header><div class="product"><b class="tag">-20%</b><img src="photos/lamp.jpg" alt="" hidden>Lamp</div><div class="menu">Menu</div></div><button class="go">Send</button>`, starter: `.tag {
  position: absolute;
  top: 0;
  right: 0;
}`, test: 'return sheet(".product {\\n  position: relative;\\n}\\n.tag {\\n  position: absolute;\\n  top: 0;\\n  right: 0;\\n}");', solution: `.product {
  position: relative;
}
.tag {
  position: absolute;
  top: 0;
  right: 0;
}` } },
    { exercise: { task: { en: 'Sticky does not stick: it does not know where. Say `top: 0`.', hi: 'Sticky nahi chipakta: use pata nahi kahan. `top: 0` bolo.' }, html: `<style data-cs>
@layer base {
  .shop { height: 200px; overflow: auto; background: #f3efe6; } .product { margin: 20px; padding: 40px; background: white; } .menu { background: #101828; color: white; padding: 20px; } .bar { background: gold; }
}
</style>
<div class="shop"><header class="bar">Shop</header><div class="product"><b class="tag">-20%</b><img src="photos/lamp.jpg" alt="" hidden>Lamp</div><div class="menu">Menu</div></div><button class="go">Send</button>`, starter: `.bar {
  position: sticky;
}`, test: 'return sheet(".bar {\\n  position: sticky;\\n  top: 0;\\n}");', solution: `.bar {
  position: sticky;
  top: 0;
}` } },
    { exercise: { task: { en: '`.product` got `opacity: 0.99` for a trick, and now the menu inside can never come above the header. Make a new layer on purpose, and only there: remove the opacity, write `isolation: isolate` for `.shop`.', hi: '`.product` par trick ke liye `opacity: 0.99` tha, ab andar ka menu header ke upar nahi aata. Nayi layer jaan-boojh kar, sirf wahan: opacity hatao, `.shop` par `isolation: isolate`.' }, html: `<style data-cs>
@layer base {
  .shop { height: 200px; overflow: auto; background: #f3efe6; } .product { margin: 20px; padding: 40px; background: white; } .menu { background: #101828; color: white; padding: 20px; } .bar { background: gold; }
}
</style>
<div class="shop"><header class="bar">Shop</header><div class="product"><b class="tag">-20%</b><img src="photos/lamp.jpg" alt="" hidden>Lamp</div><div class="menu">Menu</div></div><button class="go">Send</button>`, starter: `.product {
  opacity: 0.99;
}`, test: 'return sheet(".shop {\\n  isolation: isolate;\\n}");', solution: `.shop {
  isolation: isolate;
}` } },
    { exercise: { task: { en: 'Something invisible lies over the button and eats the clicks: `.shop::after` covers everything. Clicks should go through it.', hi: 'Kuch adrishya button ke upar clicks khaata hai: `.shop::after` sab dhakta hai. Click uske paar jaaye.' }, html: `<style data-cs>
@layer base {
  .shop { height: 200px; overflow: auto; background: #f3efe6; } .product { margin: 20px; padding: 40px; background: white; } .menu { background: #101828; color: white; padding: 20px; } .bar { background: gold; }
}
</style>
<div class="shop"><header class="bar">Shop</header><div class="product"><b class="tag">-20%</b><img src="photos/lamp.jpg" alt="" hidden>Lamp</div><div class="menu">Menu</div></div><button class="go">Send</button>`, starter: `.shop::after {
  content: "";
  position: fixed;
  inset: 0;
}`, test: 'return sheet(".shop::after {\\n  content: \\"\\";\\n  position: fixed;\\n  inset: 0;\\n  pointer-events: none;\\n}");', solution: `.shop::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
}` } },
    { quiz: [{ q: { en: '`position: fixed` suddenly scrolls away with the page. Which line of a parent can be the reason?', hi: '`position: fixed` achanak page ke saath scroll ho raha. Parent ki kaunsi line wajah?' }, options: ['`color: red`', '`transform: scale(1)`', '`text-align: center`'], answer: 1, why: { en: 'A parent with `transform`, `filter` or `perspective` becomes the frame for fixed children.', hi: '`transform`, `filter` ya `perspective` wala parent fixed bachchon ka frame ban jaata hai.' } }] },
  ],
};
