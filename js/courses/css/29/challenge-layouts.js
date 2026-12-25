export default {
  id: 'challenge-layouts',
  title: { en: 'Eight layouts that every job needs', hi: 'Har kaam ke aath layout' },
  blocks: [
    { en: 'Only the wish of the designer and a few numbers. Which property you take is your decision; the check only looks at the result.', hi: 'Sirf designer ki ichchha aur kuch number. Kaunsi property loge, tum tay karo; check sirf nateeja dekhta hai.' },
    { exercise: { task: { en: '**Holy grail.** Head and foot over the full width; between them menu `80px`, text the rest, news `80px`, all three equally high and at least `200px`. No gaps.', hi: '**Holy grail.** Head aur foot poori chaudai; beech mein menu `80px`, text baaki, news `80px`, teeno barabar oonche, kam se kam `200px`. Bina gap.' }, html: `<style data-cs>
@layer base {
  .page > * { padding: 12px; background: #e6ebf8; } .page > main { background: #fff3d6; }
}
</style>
<div class="page"><header>Head</header><nav>Menu</nav><main>Text of the page</main><aside>News</aside><footer>Foot</footer></div>`, starter: '', test: `return ck(["loose",["js:(() => { const r = (s) => $(s).getBoundingClientRect(), p = r('.page'); return Math.abs(r('header').width - p.width) \\u003c 1 && Math.abs(r('footer').width - p.width) \\u003c 1; })()","Head and foot should be as wide as the page","Head aur foot page jitne chaude"],["js:(() => { const r = (s) => $(s).getBoundingClientRect(); return Math.round(r('nav').width) === 80 && Math.round(r('aside').width) === 80 && r('nav').right \\u003c= r('main').left + 1 && r('main').right \\u003c= r('aside').left + 1; })()","Menu 80px on the left, text in the middle, news 80px on the right","Menu 80px left, text beech, news 80px right"],["js:(() => { const h = ['nav', 'main', 'aside'].map((s) => Math.round($(s).getBoundingClientRect().height)); return h[0] >= 200 && h[0] === h[1] && h[1] === h[2]; })()","All three equally high, at least 200px","Teeno barabar oonche, kam se kam 200px"]]);`, solution: `.page {
  display: grid;
  grid-template-columns: 80px 1fr 80px;
  grid-template-rows: auto minmax(200px, auto) auto;
}
header, footer {
  grid-column: 1 / -1;
}` } },
    { exercise: { task: { en: '**Foot at the bottom.** The page is at least as high as the screen. If there is little text, the foot still sits at the very bottom, and the `main` takes the free room.', hi: '**Pair neeche.** Page kam se kam screen jitna. Text kam ho to bhi foot bilkul neeche, khaali jagah `main` le.' }, html: `<style data-cs>
@layer base {
  .page > * { padding: 12px; background: #e6ebf8; } .page > main { background: #fff3d6; }
}
</style>
<div class="page"><header>Head</header><nav>Menu</nav><main>Text of the page</main><aside>News</aside><footer>Foot</footer></div>`, starter: '', test: `return ck(["loose",["js:$('.page').getBoundingClientRect().height >= innerHeight - 1",".page should be at least as high as the screen",".page kam se kam screen jitna ho"],["js:Math.abs($('footer').getBoundingClientRect().bottom - $('.page').getBoundingClientRect().bottom) \\u003c 2","The foot should end where the page ends","Foot wahin khatam ho jahan page"],["js:(() => { const p = $('.page'), h = () => $('main').getBoundingClientRect().height, old = h(); p.style.minHeight = '1200px'; const now = h(); p.style.minHeight = ''; return now > 700 && now > old; })()","main takes the free room","Khaali jagah main le"]]);`, solution: `body {
  margin: 0;
}
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
main {
  flex: 1;
}` } },
    { exercise: { task: { en: '**Text in the middle, photo from edge to edge.** All children are at most `200px` wide and in the middle, only the `header` runs over the full width.', hi: '**Text beech, photo kinare se kinare.** Saare bachche zyada se zyada `200px`, beech mein; sirf `header` poori chaudai.' }, html: `<style data-cs>
@layer base {
  .page > * { padding: 12px; background: #e6ebf8; } .page > main { background: #fff3d6; }
}
</style>
<div class="page"><header>Head</header><nav>Menu</nav><main>Text of the page</main><aside>News</aside><footer>Foot</footer></div>`, starter: '', test: `return ck(["loose",["js:Math.abs($('header').getBoundingClientRect().width - $('.page').getBoundingClientRect().width) \\u003c 1","The header runs over the full width","header poori chaudai mein"],["js:['nav', 'main', 'aside', 'footer'].every((s) => { const r = $(s).getBoundingClientRect(), p = $('.page').getBoundingClientRect(); return r.width \\u003c= 200.5 && Math.abs((r.left + r.right) / 2 - (p.left + p.right) / 2) \\u003c 1.5; })","The others are at most 200px wide and in the middle","Baaki zyada se zyada 200px, beech mein"]]);`, solution: `.page {
  display: grid;
  grid-template-columns: 1fr min(200px, 100%) 1fr;
}
.page > * {
  grid-column: 2;
}
.page > header {
  grid-column: 1 / -1;
}` } },
    { exercise: { task: { en: '**Side bar that goes below.** Menu and text beside each other while there is room: the menu wants `140px`, the text at least `260px`; if both do not fit, the menu stands above the text. No media query!', hi: '**Neeche jaane wala sidebar.** Jagah ho to menu aur text saath: menu `140px`, text kam se kam `260px`; na aaye to menu text ke upar. Media query nahi!' }, html: `<style data-cs>
@layer base {
  .page > * { padding: 12px; background: #e6ebf8; } .page > main { background: #fff3d6; }
}
</style>
<div class="page"><header>Head</header><nav>Menu</nav><main>Text of the page</main><aside>News</aside><footer>Foot</footer></div>`, starter: '', test: `return ck(["loose",["!src:/@media/","Without a media query","Bina media query"],["js:(() => { const p = $('.page'); const at = (w) => { p.style.width = w + 'px'; const n = $('nav').getBoundingClientRect(), m = $('main').getBoundingClientRect(); p.style.width = ''; return [n, m]; }; const [n1, m1] = at(640), [n2, m2] = at(320); return Math.abs(n1.top - m1.top) \\u003c 2 && n1.right \\u003c= m1.left + 1 && n1.width \\u003c 200 && m2.top >= n2.bottom - 1; })()","At 640px beside each other (menu about 140px), at 320px below each other","640px par saath (menu lagbhag 140px), 320px par neeche"]]);`, solution: `.page {
  display: flex;
  flex-wrap: wrap;
}
header, footer, aside {
  flex: 1 1 100%;
}
nav {
  flex: 1 1 140px;
}
main {
  flex: 999 1 260px;
}` } },
    { exercise: { task: { en: '**Photo wall.** Two columns, `12px` between everything; short and long pieces close the gaps like bricks (columns, not grid). No piece is cut.', hi: '**Photo wall.** Do column, sabke beech `12px`; chhote-bade tukde eent jaise jagah bharen (columns, grid nahi). Koi tukda na kate.' }, html: `<style data-cs>
@layer base {
  .wall { margin: 0; padding: 0; list-style: none; } .wall li { height: var(--h); background: #cfe3dc; border-radius: 12px; }
}
</style>
<ul class="wall"><li style="--h: 90px">1</li><li style="--h: 150px">2</li><li style="--h: 70px">3</li><li style="--h: 120px">4</li><li style="--h: 100px">5</li><li style="--h: 60px">6</li></ul>`, starter: '', test: `return ck(["loose",["js:new Set($$('.wall li').map((l) => Math.round(l.getBoundingClientRect().left))).size === 2","There should be two columns","Do column hon"],["js:(() => { const l = $$('.wall li').map((x) => x.getBoundingClientRect()); return Math.abs(l[1].top - l[0].bottom - 12) \\u003c 1; })()","12px between the pieces","Tukdon ke beech 12px"],["js:$$('.wall li').every((x) => x.getClientRects().length === 1)","No piece may be cut","Koi tukda na kate"]]);`, solution: `.wall {
  columns: 2;
  column-gap: 12px;
}
.wall li {
  break-inside: avoid;
  margin-bottom: 12px;
}` } },
    { exercise: { task: { en: '**Everything in one line, scrollable.** The pieces stand side by side, each `160px` wide, `12px` apart; the list is scrolled sideways, the page is not; each piece snaps in at the left.', hi: '**Sab ek line mein, scroll ke saath.** Tukde saath-saath, har ek `160px`, `12px` doori; list side mein scroll ho, page nahi; har tukda left par ruke.' }, html: `<style data-cs>
@layer base {
  .wall { margin: 0; padding: 0; list-style: none; } .wall li { height: var(--h); background: #cfe3dc; border-radius: 12px; }
}
</style>
<ul class="wall"><li style="--h: 90px">1</li><li style="--h: 150px">2</li><li style="--h: 70px">3</li><li style="--h: 120px">4</li><li style="--h: 100px">5</li><li style="--h: 60px">6</li></ul>`, starter: '', test: `return ck(["loose",["js:$$('.wall li').every((l) => Math.round(l.getBoundingClientRect().width) === 160) && new Set($$('.wall li').map((l) => Math.round(l.getBoundingClientRect().top))).size === 1","All pieces in one line, 160px wide","Saare tukde ek line mein, 160px"],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 1 && /auto|scroll/.test(getComputedStyle($('.wall')).overflowX)","The list scrolls, not the page","List scroll ho, page nahi"],["js:/^x/.test(getComputedStyle($('.wall')).scrollSnapType) && getComputedStyle($('.wall li')).scrollSnapAlign.includes('start')","Snap: x on the list, start on the pieces","Snap: list par x, tukdon par start"]]);`, solution: `.wall {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}
.wall li {
  flex: 0 0 160px;
  scroll-snap-align: start;
}` } },
    { exercise: { task: { en: '**The first one is large.** Three equal columns, `10px` apart; the first piece covers two columns and two rows; all pieces fill their cells (`height: auto`), rows at least `80px`.', hi: '**Pehla bada.** Teen barabar column, `10px` doori; pehla do column aur do row le; sab apne cell bharen (`height: auto`), row kam se kam `80px`.' }, html: `<style data-cs>
@layer base {
  .wall { margin: 0; padding: 0; list-style: none; } .wall li { height: var(--h); background: #cfe3dc; border-radius: 12px; }
}
</style>
<ul class="wall"><li style="--h: 90px">1</li><li style="--h: 150px">2</li><li style="--h: 70px">3</li><li style="--h: 120px">4</li><li style="--h: 100px">5</li><li style="--h: 60px">6</li></ul>`, starter: '', test: `return ck(["loose",["js:(() => { const l = $$('.wall li').map((x) => x.getBoundingClientRect()); return Math.abs(l[0].width - (2 * l[1].width + 10)) \\u003c 1.5 && Math.abs(l[0].height - (l[1].height + l[2].height + 10)) \\u003c 1.5; })()","The first piece covers 2 columns and 2 rows","Pehla tukda 2 column aur 2 row le"],["js:$$('.wall li')[1].getBoundingClientRect().height >= 79.5 && getComputedStyle($('.wall')).columnGap === '10px'","Rows at least 80px, gap 10px","Row kam se kam 80px, gap 10px"]]);`, solution: `.wall {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: minmax(80px, auto);
  gap: 10px;
}
.wall li {
  height: auto;
}
.wall li:first-child {
  grid-area: span 2 / span 2;
}` } },
    { exercise: { task: { en: '**As many as fit.** Columns of at least `90px` that grow equally, `8px` apart, without a media query. In a list of 640px there are more columns than in one of 320px.', hi: '**Jitne aayen.** Kam se kam `90px` ke column jo barabar badhen, `8px` doori, bina media query. 640px ki list mein 320px se zyada column.' }, html: `<style data-cs>
@layer base {
  .wall { margin: 0; padding: 0; list-style: none; } .wall li { height: var(--h); background: #cfe3dc; border-radius: 12px; }
}
</style>
<ul class="wall"><li style="--h: 90px">1</li><li style="--h: 150px">2</li><li style="--h: 70px">3</li><li style="--h: 120px">4</li><li style="--h: 100px">5</li><li style="--h: 60px">6</li></ul>`, starter: '', test: `return ck(["loose",["!src:/@media/","Without a media query","Bina media query"],["js:(() => { const n = (w) => { $('.wall').style.width = w + 'px'; const s = new Set($$('.wall li').map((l) => Math.round(l.getBoundingClientRect().left))).size; const min = Math.min(...$$('.wall li').map((l) => l.getBoundingClientRect().width)); $('.wall').style.width = ''; return min > 89.5 ? s : 0; }; return n(320) === 3 && n(640) === 6; })()","3 columns at 320px, 6 at 640px","320px par 3 column, 640px par 6"]]);`, solution: `.wall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
  gap: 8px;
}` } },
  ],
};
