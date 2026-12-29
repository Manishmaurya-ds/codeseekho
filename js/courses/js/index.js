// All sections of the JavaScript course. The lessons are in the parts p01.js ... p28.js.
import p01 from './p01.js';
import p02 from './p02.js';
import p03 from './p03.js';
import p04 from './p04.js';
import p05 from './p05.js';
import p06 from './p06.js';
import p07 from './p07.js';
import p08 from './p08.js';
import p09 from './p09.js';
import p10 from './p10.js';
import p11 from './p11.js';
import p12 from './p12.js';
import p13 from './p13.js';
import p14 from './p14.js';
import p15 from './p15.js';
import p16 from './p16.js';
import p17 from './p17.js';
import p18 from './p18.js';
import p19 from './p19.js';
import p20 from './p20.js';
import p21 from './p21.js';
import p22 from './p22.js';
import p23 from './p23.js';
import p24 from './p24.js';
import p25 from './p25.js';
import p26 from './p26.js';
import p27 from './p27.js';
import p28 from './p28.js';

const L = Object.fromEntries([...p01, ...p02, ...p03, ...p04, ...p05, ...p06, ...p07, ...p08, ...p09, ...p10, ...p11, ...p12, ...p13, ...p14, ...p15, ...p16, ...p17, ...p18, ...p19, ...p20, ...p21, ...p22, ...p23, ...p24, ...p25, ...p26, ...p27, ...p28].map((l) => [l.id, l]));

export const jsSections = [
  { ...{"title":{"en":"JavaScript from zero","hi":"JavaScript zero se"}}, lessons: ["js-what-is-it","js-statements","js-errors-first","js-variables-let","js-const","js-names","js-kinds-first","js-template","js-talk","js-into-page","js-console-more","js-function-first","js-start-test","js-start-more"] },
  { ...{"title":{"en":"Values and operators","hi":"Values aur operators"}}, lessons: ["js-numbers-calc","js-short-assign","js-point-numbers","js-special-numbers","js-to-number","js-compare","js-logic","js-truthy","js-ternary","js-null-undefined","js-typeof","js-coercion","js-precedence","js-bitwise","js-values-practice"] },
  { ...{"title":{"en":"Decisions and loops","hi":"Faisle aur loops"}}, lessons: ["js-if","js-early","js-switch","js-while","js-for","js-for-of","js-break-continue","js-nested","js-loop-choice","js-flow-practice","js-flow-more"] },
  { ...{"title":{"en":"Functions, from first steps to master level","hi":"Functions, pehle kadam se master level tak"}}, lessons: ["js-fn-parameters","js-fn-return","js-arrow","js-callback","js-scope","js-hoisting","js-closure","js-recursion","js-higher","js-memo","js-this","js-call-apply-bind","js-iife-strict","js-fn-practice"] },
  { ...{"title":{"en":"Strings: everything about text","hi":"Strings: text ke baare mein sab kuch"}}, lessons: ["js-str-index","js-str-case-trim","js-str-search","js-str-cut","js-str-replace","js-str-codes","js-str-compare","js-str-template","js-str-practice"] },
  { ...{"title":{"en":"Numbers, Math and random","hi":"Numbers, Math aur random"}}, lessons: ["js-num-round","js-num-math","js-num-random","js-num-object","js-num-bigint","js-num-trig","js-num-format","js-num-practice"] },
  { ...{"title":{"en":"Arrays: lists of everything","hi":"Arrays: har cheez ki list"}}, lessons: ["js-arr-basics","js-arr-ends","js-arr-copy","js-arr-map","js-arr-filter","js-arr-reduce","js-arr-sort","js-arr-make","js-arr-flat","js-arr-destructure","js-arr-chain","js-arr-practice"] },
  { ...{"title":{"en":"Objects: things with properties","hi":"Objects: properties wali cheezein"}}, lessons: ["js-obj-basics","js-obj-nested","js-obj-loop","js-obj-copy","js-obj-destructure","js-obj-methods","js-obj-protect","js-json","js-obj-practice"] },
  { ...{"title":{"en":"Map, Set, binary data","hi":"Map, Set, binary data"}}, lessons: ["js-map","js-set","js-weak","js-typed-arrays","js-collections-choice"] },
  { ...{"title":{"en":"Regular expressions: patterns in text","hi":"Regular expressions: text mein pattern"}}, lessons: ["js-re-first","js-re-signs","js-re-many","js-re-edges","js-re-groups","js-re-replace-fn","js-re-look","js-re-practice"] },
  { ...{"title":{"en":"Date, time and languages","hi":"Date, time aur languages"}}, lessons: ["js-date-make","js-date-calc","js-date-format","js-intl","js-temporal","js-date-practice"] },
  { ...{"title":{"en":"Classes and prototypes","hi":"Classes aur prototypes"}}, lessons: ["js-class-first","js-class-private","js-class-static","js-class-extends","js-prototypes-deep","js-class-mixins","js-class-practice","js-class-more","js-class-fix"] },
  { ...{"title":{"en":"Iterators, generators, symbols, Proxy","hi":"Iterators, generators, symbols, Proxy"}}, lessons: ["js-iterators","js-generators","js-iterator-helpers","js-symbols","js-proxy-first","js-reflect","js-meta-practice","js-it-more"] },
  { ...{"title":{"en":"Errors, debugging, tests","hi":"Errors, debugging, tests"}}, lessons: ["js-try-catch","js-error-kinds","js-using","js-debug","js-testing","js-errors-practice","js-errors-more"] },
  { ...{"title":{"en":"Async: things that take time","hi":"Async: jin cheezon mein time lagta hai"}}, lessons: ["js-event-loop","js-timers","js-callback-async","js-promise-first","js-async-await","js-promise-many","js-async-patterns","js-async-iter","js-async-practice","js-async-more"] },
  { ...{"title":{"en":"Modules, npm and tools","hi":"Modules, npm aur tools"}}, lessons: ["js-modules-first","js-modules-more","js-commonjs","js-npm","js-toolchain","js-git-tools"] },
  { ...{"title":{"en":"The page: DOM","hi":"Page: DOM"}}, lessons: ["js-dom-tree","js-dom-text","js-dom-classes","js-dom-attributes","js-dom-create","js-dom-walk","js-dom-template","js-dom-measure","js-dom-practice","js-dom-more"] },
  { ...{"title":{"en":"Events and forms","hi":"Events aur forms"}}, lessons: ["js-ev-first","js-ev-bubble","js-ev-default","js-ev-keyboard","js-ev-pointer","js-form-read","js-form-validate","js-ev-page","js-ev-practice","js-ev-more"] },
  { ...{"title":{"en":"Everything the browser can do","hi":"Browser jo kuch kar sakta hai"}}, lessons: ["js-br-storage","js-br-idb","js-br-url","js-br-fetch","js-br-fetch-real","js-br-live","js-br-files","js-br-observe","js-br-clip","js-br-worker","js-br-pwa","js-br-sound","js-br-dialog","js-br-component","js-br-time"] },
  { ...{"title":{"en":"Draw and animate: canvas, SVG, motion","hi":"Drawing aur animation: canvas, SVG, motion"}}, lessons: ["js-cv-shapes","js-cv-pixels","js-cv-loop","js-cv-svg","js-cv-waapi","js-cv-art","js-cv-more"] },
  { ...{"title":{"en":"JavaScript with HTML and CSS","hi":"JavaScript HTML aur CSS ke saath"}}, lessons: ["js-hc-who","js-hc-theme","js-hc-carousel","js-hc-dnd","js-hc-wizard","js-hc-a11y"] },
  { ...{"title":{"en":"JavaScript with Python and SQL","hi":"JavaScript Python aur SQL ke saath"}}, lessons: ["js-ps-map","js-ps-translate","js-ps-sql","js-ps-safe","js-ps-api"] },
  { ...{"title":{"en":"Node.js: JavaScript on the server","hi":"Node.js: server par JavaScript"}}, lessons: ["js-nd-start","js-nd-files","js-nd-events","js-nd-http","js-nd-express","js-nd-middleware","js-nd-auth","js-nd-test","js-nd-real","js-nd-more"] },
  { ...{"title":{"en":"TypeScript: JavaScript with types","hi":"TypeScript: types wala JavaScript"}}, lessons: ["js-ts-why","js-ts-objects","js-ts-unions","js-ts-generics","js-ts-utility","js-ts-guards","js-ts-advanced","js-ts-classes","js-ts-project","js-ts-practice","js-ts-more"] },
  { ...{"title":{"en":"React, Vue and other libraries","hi":"React, Vue aur doosri libraries"}}, lessons: ["js-re-start","js-re-props","js-re-state","js-re-effects","js-re-hooks","js-re-apps","js-re-real","js-vu-start","js-lib-more","js-re-more"] },
  { ...{"title":{"en":"Write like a professional: patterns, security, speed","hi":"Professional ki tarah likho: patterns, security, speed"}}, lessons: ["js-cr-functional","js-cr-patterns","js-cr-clean","js-cr-security","js-cr-speed","js-cr-tools"] },
  { ...{"title":{"en":"Algorithms and data structures in JavaScript","hi":"JavaScript mein algorithms aur data structures"}}, lessons: ["js-al-search","js-al-sort","js-al-pointers","js-al-stack","js-al-recursion","js-al-trees","js-al-graphs","js-al-dp","js-al-text"] },
  { ...{"title":{"en":"Practice: hundreds of mixed problems, easy to hard","hi":"Practice: sainkdon mixed problems, aasaan se mushkil"}}, lessons: ["js-pr-numbers","js-pr-money","js-pr-time","js-pr-words","js-pr-lists","js-pr-things","js-pr-objects","js-pr-sets","js-pr-regex","js-pr-geometry","js-pr-games","js-pr-codes","js-pr-format","js-pr-school","js-pr-sports","js-pr-functions","js-pr-sim","js-pr-hard","js-pr-india","js-pr-mind"] },
  { ...{"title":{"en":"Industry: what companies really program","hi":"Industry: companies sach mein kya program karti hain"}}, lessons: ["js-in-bank","js-in-shop","js-in-hospital","js-in-travel","js-in-food","js-in-logistics","js-in-factory","js-in-farm","js-in-energy","js-in-telecom","js-in-insurance","js-in-realestate","js-in-social","js-in-stream","js-in-news","js-in-gamedev","js-in-hr","js-in-gov","js-in-cyber","js-in-data","js-in-ride","js-in-stock","js-in-support","js-in-iot","js-in-learn"] },
  { ...{"title":{"en":"How the big websites are built","hi":"Badi websites kaise banti hain"}}, lessons: ["js-big-how","js-big-market","js-big-market2","js-big-auction","js-big-ads","js-big-photos","js-big-studio","js-big-friends","js-big-short","js-big-work","js-big-boards","js-big-forum","js-big-ask","js-big-swipe","js-big-video","js-big-stream","js-big-music","js-big-clips","js-big-live","js-big-chat","js-big-team","js-big-mail","js-big-kanban","js-big-doc","js-big-sheet","js-big-drive","js-big-calendar","js-big-meeting","js-big-design","js-big-rides","js-big-food","js-big-stay","js-big-tickets","js-big-trips","js-big-maps","js-big-weather","js-big-search","js-big-wiki","js-big-news","js-big-learn","js-big-language","js-big-ai","js-big-judge","js-big-blog","js-big-market-screen","js-big-stats","js-big-run","js-big-short-links","js-big-code","js-big-help","js-big-own"] },
  { ...{"title":{"en":"Projects: 422 apps, tools and websites","hi":"Projects: 422 apps, tools aur websites"}}, lessons: ["js-pj-calc-money","js-pj-calc-body","js-pj-calc-home","js-pj-calc-math","js-pj-calc-tech","js-pj-conv-1","js-pj-conv-2","js-pj-conv-3","js-pj-text-1","js-pj-text-2","js-pj-text-3","js-pj-text-4","js-pj-text-5","js-pj-list-1","js-pj-list-2","js-pj-list-3","js-pj-list-4","js-pj-list-5","js-pj-list-6","js-pj-quiz-1","js-pj-quiz-2","js-pj-timer","js-pj-chart-1","js-pj-chart-2","js-pj-art-1","js-pj-art-2","js-pj-ui-1","js-pj-ui-2","js-pj-ui-3","js-pj-ui-4","js-pj-ui-5","js-pj-css-1","js-pj-css-2","js-pj-css-3","js-pj-shop-1","js-pj-shop-2","js-pj-shop-3","js-pj-shop-4","js-pj-book-1","js-pj-book-2","js-pj-conf-1","js-pj-conf-2","js-pj-conf-3","js-pj-dash-1","js-pj-dash-2","js-pj-dash-3","js-pj-dash-4","js-pj-react-1","js-pj-react-2","js-pj-vue","js-pj-doc-1","js-pj-doc-2","js-pj-doc-3","js-pj-api-1","js-pj-api-2","js-pj-sound","js-pj-know"] },
  { ...{"title":{"en":"Games: 40 games from the first click to the enemy AI","hi":"Games: 40 games, pehle click se enemy AI tak"}}, lessons: ["js-gm-how","js-gm-ttt","js-gm-2048","js-gm-mines","js-gm-sudoku","js-gm-four","js-gm-word","js-gm-hang","js-gm-code","js-gm-slide","js-gm-lights","js-gm-chess","js-gm-reversi","js-gm-ships","js-gm-dice","js-gm-cards","js-gm-simon","js-gm-snake","js-gm-bricks","js-gm-jump","js-gm-space","js-gm-world","js-gm-match","js-gm-push","js-gm-paint","js-gm-strategy","js-gm-table","js-gm-reflex","js-gm-story"] },
  { ...{"title":{"en":"Master 1: the bug hunt","hi":"Master 1: bug hunt"}}, lessons: ["js-hunt-border1","js-hunt-border2","js-hunt-one1","js-hunt-one2","js-hunt-start1","js-hunt-start2","js-hunt-logic1","js-hunt-logic2","js-hunt-order1","js-hunt-order2","js-hunt-empty1","js-hunt-empty2","js-hunt-round1","js-hunt-round2","js-hunt-math1","js-hunt-math2","js-hunt-clean1","js-hunt-clean2","js-hunt-choose1","js-hunt-choose2","js-hunt-loop1","js-hunt-loop2","js-hunt-text1","js-hunt-text2"] },
  { ...{"title":{"en":"Master 2: build the tools of professionals yourself","hi":"Master 2: professionals ke tools khud banao"}}, lessons: ["js-ms-promise","js-ms-signals","js-ms-vdom","js-ms-json","js-ms-lang","js-ms-regex","js-ms-template","js-ms-store","js-ms-test"] },
  { ...{"title":{"en":"Rare corners: the parts of JavaScript hardly anybody knows","hi":"Rare corners: JavaScript ke woh hisse jo lagbhag koi nahi jaanta"}}, lessons: ["js-rare-math","js-rare-typed","js-rare-dates","js-rare-intl","js-rare-temporal","js-rare-collections","js-rare-symbols","js-rare-errors","js-rare-regex","js-rare-syntax","js-rare-old","js-rare-temporal2","js-rare-intl2","js-rare-memory2","js-rare-old2","js-rare-dom","js-rare-canvas","js-rare-gpu","js-rare-device","js-rare-stack"] },
  { ...{"title":{"en":"Master 3: hard problems for real programmers","hi":"Master 3: asli programmers ke liye mushkil problems"}}, lessons: ["js-mh-structures","js-mh-text","js-mh-dp","js-mh-graphs","js-mh-numbers","js-mh-parse","js-mh-async","js-mh-systems","js-mh-data"] },
  { ...{"title":{"en":"Job interview: everything that is asked","hi":"Job interview: jo bhi poocha jaata hai"}}, lessons: ["js-iv-own-arrays","js-iv-own-functions","js-iv-own-promises","js-iv-print-types","js-iv-print-numbers","js-iv-print-scope","js-iv-print-objects","js-iv-print-async","js-iv-questions"] },
  { ...{"title":{"en":"Final tests: show what you can do","hi":"Final tests: dikhao kya aata hai"}}, lessons: ["js-ft-1","js-ft-2","js-ft-3","js-ft-4","js-ft-5","js-ft-6","js-ft-7","js-ft-8","js-ft-9","js-ft-10","js-ft-11","js-ft-12","js-ft-13"] },
  { ...{"title":{"en":"Speed drills: every method once, in one line","hi":"Speed drills: har method ek baar, ek line mein"}}, lessons: ["js-dr-text","js-dr-list","js-dr-number","js-dr-object","js-dr-tools","js-dr-dom"] },
  { ...{"title":{"en":"A to Z: everything in JavaScript","hi":"A se Z: JavaScript mein sab kuch"}}, lessons: ["js-az-1","js-az-2","js-az-3","js-az-4","js-az-5","js-az-6"] },
].map((s) => ({ ...s, lessons: s.lessons.map((id) => L[id]) }));
