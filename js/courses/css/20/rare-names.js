export default {
  id: 'rare-names',
  title: { en: 'Names from the museum, and from tomorrow', hi: 'Museum ke naam, aur kal ke' },
  blocks: [
    { en: 'You need not learn these. But when you meet one, look here.', hi: 'Ye yaad nahi karne. Par koi mil jaaye to yahan dekho.' },
    { en: `| Name | What it was | Today |
|---|---|---|
| \`-ms-grid-columns\`, \`-ms-grid-rows\`, \`-ms-flow-into\`, \`-ms-wrap-flow\` | layouts of Internet Explorer | grid, \`shape-outside\` |
| \`-ms-filter\`, \`-ms-accelerator\`, \`-ms-ime-align\`, \`-ms-block-progression\` | extras of Internet Explorer | gone |
| \`-ms-scroll-snap-x\`, \`-ms-scroll-chaining\`, \`-ms-overflow-style\`, \`-ms-content-zooming\`, \`-ms-touch-select\` | touching in old Edge | \`scroll-snap-type\`, \`overscroll-behavior\`, \`scrollbar-width\`, \`touch-action\` |
| \`-ms-scrollbar-face-color\` and its family | coloured scrollbars of IE | \`scrollbar-color\` |
| \`-ms-high-contrast-adjust\` | high contrast | \`forced-color-adjust\` |
| \`-ms-text-autospace\`, \`-ms-hyphenate-limit-chars\` | fine typography | \`text-autospace\`, \`hyphenate-limit-chars\` |
| \`-moz-outline-radius\`, \`-moz-border-top-colors\`, \`-moz-binding\`, \`-moz-float-edge\`, \`-moz-stack-sizing\` | extras of old Firefox | mostly gone, outlines follow the corners now |
| \`-moz-user-focus\`, \`-moz-user-input\`, \`-moz-user-modify\`, \`-webkit-user-modify\` | who may click and write | \`inert\`, \`contenteditable\` |
| \`-moz-context-properties\`, \`-moz-window-shadow\`, \`-moz-window-dragging\` | only inside of Firefox itself | not for websites |
| \`-webkit-border-before\`, \`-webkit-border-start\` and family | sides that follow the language | \`border-block-start\`, \`border-inline-start\` |
| \`-webkit-logical-width\`, \`-webkit-min-logical-height\` … | the same for sizes | \`inline-size\`, \`min-block-size\` |
| \`-webkit-column-break-before\` | breaks in columns | \`break-before: column\` |
| \`-webkit-overflow-scrolling: touch\` | soft scrolling on old iPhones | happens by itself |
| \`box-align\`, \`box-pack\`, \`box-flex\`, \`box-orient\`, \`box-direction\`, \`box-lines\` | flexbox of 2009 | \`align-items\`, \`justify-content\`, \`flex\`, \`flex-direction\` |
| \`scroll-snap-points-x\`, \`scroll-snap-coordinate\`, \`scroll-snap-destination\` | first try of snapping | \`scroll-snap-align\` |
| \`ime-mode\`, \`font-smooth\`, \`box-ordinal-group\`, \`overflow-clip-box\` | never a standard, or taken back | \`order\`, \`overflow-clip-margin\` |
| \`align-tracks\`, \`justify-tracks\`, \`masonry-auto-flow\` | the first tries of masonry | columns, or the new masonry of grid |
| \`box-flex-group\`, \`flex-line-count\`, \`scroll-snap-type-x\`, \`scroll-snap-type-y\`, \`scroll-snap-points-y\` | single parts of old flex and snapping | \`order\`, \`scroll-snap-type\` |
| \`user-modify\`, \`initial-letter-align\` | who may write; the place of a drop cap | \`contenteditable\`, \`initial-letter\` |
| \`::cue-region\`, \`:xr-overlay\` | regions of subtitles; web pages in glasses | rare, but alive |
| \`frame-sizing\`, \`window-drag\`, \`::overscroll-closed\`, \`::overscroll-open\` | very new: sizes of embedded pages, windows of apps, menus that are pulled in | wait and see |
| \`glyph-orientation-vertical\`, \`speak\`, \`color-adjust\` | old names | \`text-orientation\`, –, \`print-color-adjust\` |
| \`@document\`, \`@viewport\`, \`@apply\` | taken back | –, \`<meta name="viewport">\`, \`@mixin\` (planned) |`, hi: `| Naam | Kya tha | Aaj |
|---|---|---|
| \`-ms-grid-columns\`, \`-ms-grid-rows\`, \`-ms-flow-into\`, \`-ms-wrap-flow\` | Internet Explorer ke layout | grid, \`shape-outside\` |
| \`-ms-filter\`, \`-ms-accelerator\`, \`-ms-ime-align\`, \`-ms-block-progression\` | Internet Explorer ke extra | khatam |
| \`-ms-scroll-snap-x\`, \`-ms-scroll-chaining\`, \`-ms-overflow-style\`, \`-ms-content-zooming\`, \`-ms-touch-select\` | purane Edge mein touch | \`scroll-snap-type\`, \`overscroll-behavior\`, \`scrollbar-width\`, \`touch-action\` |
| \`-ms-scrollbar-face-color\` aur parivaar | IE ke rangeen scrollbar | \`scrollbar-color\` |
| \`-ms-high-contrast-adjust\` | high contrast | \`forced-color-adjust\` |
| \`-ms-text-autospace\`, \`-ms-hyphenate-limit-chars\` | baareek typography | \`text-autospace\`, \`hyphenate-limit-chars\` |
| \`-moz-outline-radius\`, \`-moz-border-top-colors\`, \`-moz-binding\`, \`-moz-float-edge\`, \`-moz-stack-sizing\` | purane Firefox ke extra | zyada khatam, outline ab kone ke saath |
| \`-moz-user-focus\`, \`-moz-user-input\`, \`-moz-user-modify\`, \`-webkit-user-modify\` | kaun click ya likh sakta | \`inert\`, \`contenteditable\` |
| \`-moz-context-properties\`, \`-moz-window-shadow\`, \`-moz-window-dragging\` | sirf Firefox ke andar | website ke liye nahi |
| \`-webkit-border-before\`, \`-webkit-border-start\` aur parivaar | bhasha ke saath side | \`border-block-start\`, \`border-inline-start\` |
| \`-webkit-logical-width\`, \`-webkit-min-logical-height\` … | wahi size ke liye | \`inline-size\`, \`min-block-size\` |
| \`-webkit-column-break-before\` | column mein break | \`break-before: column\` |
| \`-webkit-overflow-scrolling: touch\` | purane iPhone par naram scroll | ab apne aap |
| \`box-align\`, \`box-pack\`, \`box-flex\`, \`box-orient\`, \`box-direction\`, \`box-lines\` | 2009 ka flexbox | \`align-items\`, \`justify-content\`, \`flex\`, \`flex-direction\` |
| \`scroll-snap-points-x\`, \`scroll-snap-coordinate\`, \`scroll-snap-destination\` | snapping ki pehli koshish | \`scroll-snap-align\` |
| \`ime-mode\`, \`font-smooth\`, \`box-ordinal-group\`, \`overflow-clip-box\` | kabhi standard nahi, ya wapas liye | \`order\`, \`overflow-clip-margin\` |
| \`align-tracks\`, \`justify-tracks\`, \`masonry-auto-flow\` | masonry ki pehli koshish | columns, ya grid ka naya masonry |
| \`box-flex-group\`, \`flex-line-count\`, \`scroll-snap-type-x\`, \`scroll-snap-type-y\`, \`scroll-snap-points-y\` | purane flex aur snap ke tukde | \`order\`, \`scroll-snap-type\` |
| \`user-modify\`, \`initial-letter-align\` | kaun likhe; bade pehle akshar ki jagah | \`contenteditable\`, \`initial-letter\` |
| \`::cue-region\`, \`:xr-overlay\` | subtitle ke region; chashme mein web page | rare, par zinda |
| \`frame-sizing\`, \`window-drag\`, \`::overscroll-closed\`, \`::overscroll-open\` | bilkul naye: embedded page ke size, app ki window, kheenche jaane wale menu | ruko aur dekho |
| \`glyph-orientation-vertical\`, \`speak\`, \`color-adjust\` | purane naam | \`text-orientation\`, –, \`print-color-adjust\` |
| \`@document\`, \`@viewport\`, \`@apply\` | wapas liye | –, \`<meta name="viewport">\`, \`@mixin\` (plan mein) |` },
    { en: 'And from tomorrow: names that stand in the drafts of the standard, but in hardly any browser yet.', hi: 'Aur kal ke: naam jo standard ke draft mein hain, par abhi mushkil se kisi browser mein.' },
    { en: `| Name | What it will do |
|---|---|
| \`max-lines\`, \`continue\`, \`block-ellipsis\` | cut a text after some lines, the official way |
| \`line-height-step\` | all lines snap to one rhythm |
| \`text-fit\` | letters grow until the line is full |
| \`border-top-radius\`, \`border-inline-start-radius\` | two corners in one word |
| \`corner-top-shape\`, \`corner\` | shape and radius of corners together |
| \`rule-inset\`, \`rule-overlap\`, \`rule-visibility-items\` | details of the lines in gaps |
| \`image-resolution\` | how many pixels of a picture fit into one centimetre |
| \`scroll-axis-lock\` | may the finger scroll diagonally? |
| \`ruby-merge\` | how the small Japanese reading signs are joined |
| \`link-parameters\`, \`param()\` | send colours into an SVG file |
| \`leader()\`, \`target-counter()\`, \`target-text()\` | dots and page numbers for tables of contents in books |
| \`random-item()\` | choose one from a list by chance |
| \`@custom-media\` | a name for a media question |
| \`@mixin\`, \`@apply\` | reusable groups of rules |`, hi: `| Naam | Kya karega |
|---|---|
| \`max-lines\`, \`continue\`, \`block-ellipsis\` | kuch lines ke baad text kaatna, official tareeka |
| \`line-height-step\` | saari lines ek taal par |
| \`text-fit\` | akshar tab tak badhen jab tak line bhare |
| \`border-top-radius\`, \`border-inline-start-radius\` | do kone ek shabd mein |
| \`corner-top-shape\`, \`corner\` | kone ki shape aur golai saath |
| \`rule-inset\`, \`rule-overlap\`, \`rule-visibility-items\` | gap ki lines ki baareekiyan |
| \`image-resolution\` | picture ke kitne pixel ek centimetre mein |
| \`scroll-axis-lock\` | ungli tirchhi scroll kare? |
| \`ruby-merge\` | chhote Japanese nishaan kaise juden |
| \`link-parameters\`, \`param()\` | SVG file mein rang bhejna |
| \`leader()\`, \`target-counter()\`, \`target-text()\` | kitaab ki suchi mein dots aur page number |
| \`random-item()\` | list mein se kismat se ek |
| \`@custom-media\` | media sawaal ka naam |
| \`@mixin\`, \`@apply\` | rules ke group dobara use |` },
    { exercise: { task: { en: 'A table of contents in a print program for books: `.toc a::after` with `content: leader(".") target-counter(attr(href), page)`.', hi: 'Kitaab ke print program mein suchi: `.toc a::after`, `content: leader(".") target-counter(attr(href), page)`.' }, html: '<ul class="toc"><li><a href="#one">The boat</a></li></ul><p class="long">Long text.</p><div class="box">Box</div>', starter: '', test: 'return ck(["loose",["src:/\\\\.toc a::after\\\\s*\\\\{\\\\s*content:\\\\s*leader\\\\(\\\\s*\\"\\\\.\\"\\\\s*\\\\)\\\\s+target-counter\\\\(\\\\s*attr\\\\(\\\\s*href\\\\s*\\\\)\\\\s*,\\\\s*page\\\\s*\\\\)/","content: leader(\\".\\") target-counter(attr(href), page)","content: leader(\\".\\") target-counter(attr(href), page)"]]);', solution: `.toc a::after {
  content: leader(".") target-counter(attr(href), page);
}` } },
    { exercise: { task: { en: 'Today a tool must translate it: `@custom-media --wide (min-width: 60rem);` and then `@media (--wide)` with `.box` `padding: 40px`.', hi: 'Aaj tool ko anuvaad karna padta hai: `@custom-media --wide (min-width: 60rem);`, phir `@media (--wide)` mein `.box` `padding: 40px`.' }, html: '<ul class="toc"><li><a href="#one">The boat</a></li></ul><p class="long">Long text.</p><div class="box">Box</div>', starter: '', test: 'return ck(["loose",["src:/@custom-media\\\\s+--wide\\\\s+\\\\(\\\\s*min-width:\\\\s*60rem\\\\s*\\\\)\\\\s*;/","First: @custom-media --wide (min-width: 60rem);","Pehle: @custom-media --wide (min-width: 60rem);"],["src:/@media\\\\s*\\\\(\\\\s*--wide\\\\s*\\\\)\\\\s*\\\\{\\\\s*\\\\.box\\\\s*\\\\{\\\\s*padding:\\\\s*40px/","Then: @media (--wide) { .box { padding: 40px; } }","Phir: @media (--wide) { .box { padding: 40px; } }"]]);', solution: `@custom-media --wide (min-width: 60rem);
@media (--wide) {
  .box {
    padding: 40px;
  }
}` } },
  ],
};
