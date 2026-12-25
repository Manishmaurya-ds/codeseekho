export default {
  id: 'flex-recipes',
  title: { en: 'Eight things you build every day', hi: 'Aath cheezein jo roz banti hain' },
  blocks: [
    { en: 'Learn these by heart: they are in every website.', hi: 'Inhe yaad kar lo: har website mein hain.' },
    { exercise: { task: { en: '**Bar**: name left, menu right, same height (`.top`). The links in the `nav` have `16px` between them.', hi: '**Bar**: naam left, menu right, same height (`.top`). `nav` ke links ke beech `16px`.' }, html: `<style data-cs>
@layer base {
  .media p { margin: 4px 0; } .cards article { padding: 14px; background: #ffe08a; } .page { background: #eef4ff; } .page footer { background: #1b2a49; color: white; padding: 10px; }
}
</style>
<header class="top"><b>Kiln Street</b><nav><a href="#c">Cups</a><a href="#w">Way</a></nav></header>
<div class="media"><img src="pics/asha.svg" alt="" width="56"><div><b>Asha</b><p>Best cup of my life, and it is a bit crooked.</p></div></div>
<form class="search"><input aria-label="Search"><button>Go</button></form>
<div class="page"><main>Short text</main><footer>Pune</footer></div>
<div class="cards"><article>One</article><article>Two, with much more text in it than the first</article><article>Three</article></div>`, starter: '', test: 'return sheet(".top {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n}\\n.top nav {\\n  display: flex;\\n  gap: 16px;\\n}");', solution: `.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.top nav {
  display: flex;
  gap: 16px;
}` } },
    { exercise: { task: { en: '**Picture and text**: `.media` in a row, `14px` apart, all at the top; the picture never shrinks.', hi: '**Picture aur text**: `.media` line mein, `14px` doori, sab upar; picture kabhi na sikude.' }, html: `<style data-cs>
@layer base {
  .media p { margin: 4px 0; } .cards article { padding: 14px; background: #ffe08a; } .page { background: #eef4ff; } .page footer { background: #1b2a49; color: white; padding: 10px; }
}
</style>
<header class="top"><b>Kiln Street</b><nav><a href="#c">Cups</a><a href="#w">Way</a></nav></header>
<div class="media"><img src="pics/asha.svg" alt="" width="56"><div><b>Asha</b><p>Best cup of my life, and it is a bit crooked.</p></div></div>
<form class="search"><input aria-label="Search"><button>Go</button></form>
<div class="page"><main>Short text</main><footer>Pune</footer></div>
<div class="cards"><article>One</article><article>Two, with much more text in it than the first</article><article>Three</article></div>`, starter: '', test: 'return sheet(".media {\\n  display: flex;\\n  gap: 14px;\\n  align-items: flex-start;\\n}\\n.media img {\\n  flex: none;\\n}");', solution: `.media {
  display: flex;
  gap: 14px;
  align-items: flex-start;
}
.media img {
  flex: none;
}` } },
    { exercise: { task: { en: '**Search**: the field takes all the room, the button stays small, `8px` between them.', hi: '**Search**: field saari jagah le, button chhota, beech mein `8px`.' }, html: `<style data-cs>
@layer base {
  .media p { margin: 4px 0; } .cards article { padding: 14px; background: #ffe08a; } .page { background: #eef4ff; } .page footer { background: #1b2a49; color: white; padding: 10px; }
}
</style>
<header class="top"><b>Kiln Street</b><nav><a href="#c">Cups</a><a href="#w">Way</a></nav></header>
<div class="media"><img src="pics/asha.svg" alt="" width="56"><div><b>Asha</b><p>Best cup of my life, and it is a bit crooked.</p></div></div>
<form class="search"><input aria-label="Search"><button>Go</button></form>
<div class="page"><main>Short text</main><footer>Pune</footer></div>
<div class="cards"><article>One</article><article>Two, with much more text in it than the first</article><article>Three</article></div>`, starter: '', test: 'return sheet(".search {\\n  display: flex;\\n  gap: 8px;\\n}\\n.search input {\\n  flex: 1;\\n}");', solution: `.search {
  display: flex;
  gap: 8px;
}
.search input {
  flex: 1;
}` } },
    { exercise: { task: { en: '**Foot at the bottom**: `.page` is at least `220px` high, a column; `main` grows and pushes the footer down.', hi: '**Footer neeche**: `.page` kam se kam `220px`, column; `main` badhe aur footer ko neeche dhakele.' }, html: `<style data-cs>
@layer base {
  .media p { margin: 4px 0; } .cards article { padding: 14px; background: #ffe08a; } .page { background: #eef4ff; } .page footer { background: #1b2a49; color: white; padding: 10px; }
}
</style>
<header class="top"><b>Kiln Street</b><nav><a href="#c">Cups</a><a href="#w">Way</a></nav></header>
<div class="media"><img src="pics/asha.svg" alt="" width="56"><div><b>Asha</b><p>Best cup of my life, and it is a bit crooked.</p></div></div>
<form class="search"><input aria-label="Search"><button>Go</button></form>
<div class="page"><main>Short text</main><footer>Pune</footer></div>
<div class="cards"><article>One</article><article>Two, with much more text in it than the first</article><article>Three</article></div>`, starter: '', test: 'return sheet(".page {\\n  display: flex;\\n  flex-direction: column;\\n  min-height: 220px;\\n}\\n.page main {\\n  flex: 1;\\n}");', solution: `.page {
  display: flex;
  flex-direction: column;
  min-height: 220px;
}
.page main {
  flex: 1;
}` } },
    { exercise: { task: { en: '**Cards** that break into lines by themselves: each wants `140px` and grows (`flex: 1 1 140px`), `12px` apart.', hi: '**Cards** jo khud lines mein tooten: har ek `140px` chahe aur badhe (`flex: 1 1 140px`), `12px` doori.' }, html: `<style data-cs>
@layer base {
  .media p { margin: 4px 0; } .cards article { padding: 14px; background: #ffe08a; } .page { background: #eef4ff; } .page footer { background: #1b2a49; color: white; padding: 10px; }
}
</style>
<header class="top"><b>Kiln Street</b><nav><a href="#c">Cups</a><a href="#w">Way</a></nav></header>
<div class="media"><img src="pics/asha.svg" alt="" width="56"><div><b>Asha</b><p>Best cup of my life, and it is a bit crooked.</p></div></div>
<form class="search"><input aria-label="Search"><button>Go</button></form>
<div class="page"><main>Short text</main><footer>Pune</footer></div>
<div class="cards"><article>One</article><article>Two, with much more text in it than the first</article><article>Three</article></div>`, starter: '', test: 'return sheet(".cards {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 12px;\\n}\\n.cards article {\\n  flex: 1 1 140px;\\n}");', solution: `.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.cards article {
  flex: 1 1 140px;
}` } },
    { exercise: { task: { en: '**Cards that can be pushed** with the finger: one line, each exactly `200px`, `overflow-x: auto`, `12px` apart.', hi: '**Ungli se khiskane wale cards**: ek line, har ek bilkul `200px`, `overflow-x: auto`, `12px` doori.' }, html: `<style data-cs>
@layer base {
  .media p { margin: 4px 0; } .cards article { padding: 14px; background: #ffe08a; } .page { background: #eef4ff; } .page footer { background: #1b2a49; color: white; padding: 10px; }
}
</style>
<header class="top"><b>Kiln Street</b><nav><a href="#c">Cups</a><a href="#w">Way</a></nav></header>
<div class="media"><img src="pics/asha.svg" alt="" width="56"><div><b>Asha</b><p>Best cup of my life, and it is a bit crooked.</p></div></div>
<form class="search"><input aria-label="Search"><button>Go</button></form>
<div class="page"><main>Short text</main><footer>Pune</footer></div>
<div class="cards"><article>One</article><article>Two, with much more text in it than the first</article><article>Three</article></div>`, starter: '', test: 'return sheet(".cards {\\n  display: flex;\\n  gap: 12px;\\n  overflow-x: auto;\\n}\\n.cards article {\\n  flex: 0 0 200px;\\n}");', solution: `.cards {
  display: flex;
  gap: 12px;
  overflow-x: auto;
}
.cards article {
  flex: 0 0 200px;
}` } },
    { exercise: { task: { en: '**Inline**: a flex box that is only as wide as its content: `.top nav` with `inline-flex` and `10px`.', hi: '**Inline**: flex box jo sirf content jitna chauda: `.top nav` par `inline-flex`, `10px`.' }, html: `<style data-cs>
@layer base {
  .media p { margin: 4px 0; } .cards article { padding: 14px; background: #ffe08a; } .page { background: #eef4ff; } .page footer { background: #1b2a49; color: white; padding: 10px; }
}
</style>
<header class="top"><b>Kiln Street</b><nav><a href="#c">Cups</a><a href="#w">Way</a></nav></header>
<div class="media"><img src="pics/asha.svg" alt="" width="56"><div><b>Asha</b><p>Best cup of my life, and it is a bit crooked.</p></div></div>
<form class="search"><input aria-label="Search"><button>Go</button></form>
<div class="page"><main>Short text</main><footer>Pune</footer></div>
<div class="cards"><article>One</article><article>Two, with much more text in it than the first</article><article>Three</article></div>`, starter: '', test: 'return sheet(".top nav {\\n  display: inline-flex;\\n  gap: 10px;\\n}");', solution: `.top nav {
  display: inline-flex;
  gap: 10px;
}` } },
  ],
};
