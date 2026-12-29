// The practice sections and where they stand in the course: [section, id of a lesson in the section before it].
import p01 from './more/p01.js';
import p02 from './more/p02.js';
import p03 from './more/p03.js';
import p04 from './more/p04.js';
import p05 from './more/p05.js';
import p06 from './more/p06.js';
import p07 from './more/p07.js';
import p08 from './more/p08.js';
import p09 from './more/p09.js';
import p10 from './more/p10.js';
import p11 from './more/p11.js';
import p12 from './more/p12.js';
import p13 from './more/p13.js';
import p14 from './more/p14.js';
import p15 from './more/p15.js';
import p16 from './more/p16.js';
import p17 from './more/p17.js';
import p18 from './more/p18.js';
import p19 from './more/p19.js';
import p20 from './more/p20.js';
import p21 from './more/p21.js';
import p22 from './more/p22.js';
import p23 from './more/p23.js';
import p24 from './more/p24.js';
import p25 from './more/p25.js';
import p26 from './more/p26.js';
import p27 from './more/p27.js';
import p28 from './more/p28.js';
import p29 from './more/p29.js';

const L = Object.fromEntries([...p01, ...p02, ...p03, ...p04, ...p05, ...p06, ...p07, ...p08, ...p09, ...p10, ...p11, ...p12, ...p13, ...p14, ...p15, ...p16, ...p17, ...p18, ...p19, ...p20, ...p21, ...p22, ...p23, ...p24, ...p25, ...p26, ...p27, ...p28, ...p29].map((l) => [l.id, l]));
const section = (title, ids) => ({ title, lessons: ids.map((id) => L[id]) });

const PLACES = [
  [section({"en":"Turtle: learn to draw with 1000 pictures","hi":"Turtle: 1000 pictures se drawing seekho"}, ["tu-first","tu-loop","tu-stars","tu-pen","tu-fill","tu-goto","tu-circle","tu-functions","tu-grids","tu-spirals","tu-rosettes","tu-flowers","tu-toolbox","tu-houses","tu-nature","tu-vehicles","tu-faces","tu-animals","tu-food","tu-things","tu-space","tu-signs","tu-sport","tu-flags","tu-letters","tu-rangoli","tu-patterns","tu-snow","tu-fractals","tu-lsystem","tu-curves","tu-strings","tu-random","tu-clocks","tu-charts","tu-stamps","tu-quick","tu-films","tu-games","tu-bugs","tu-mandalas","tu-final"]), "turtle-graphics"],
  [section({"en":"The standard library, module by module","hi":"Standard library, module by module"}, ["lib-text","lib-coll","lib-iter","lib-func","lib-heap","lib-time","lib-number","lib-files","lib-code","lib-net","lib-log","lib-test"]), "modules-random-statistics"],
  [section({"en":"Bug hunt: find and repair mistakes","hi":"Bug hunt: galtiyan dhundho aur theek karo"}, ["bh-read","bh-stop","bh-wrong","bg-texts","bg-decide","bg-loops","bg-lists","bg-dicts","bg-functions","bg-files","bg-classes","bg-advanced"]), "classes"],
  [section({"en":"Python exam practice: 12 papers in the style of an online programming exam (OPPE)","hi":"Python exam practice: 12 papers, online programming exam (OPPE) ke style mein"}, ["ex-plan","ex-01","ex-02","ex-03","ex-04","ex-05","ex-06","ex-07","ex-08","ex-09","ex-10","ex-11","ex-12"]), "iterators-generators"],
  [section({"en":"Websites with Python: Flask, FastAPI, Django","hi":"Python se websites: Flask, FastAPI, Django"}, ["wb-first","wb-jinja","wb-forms","wb-login","wb-db","wb-api","wb-fastapi","wb-django","wb-shop","wb-social","wb-chat","wb-more","wb-secure","wb-live"]), "concurrency"],
  [section({"en":"Apps for the desktop and automation","hi":"Desktop apps aur automation"}, ["gu-first","gu-entry","gu-layout","gu-choice","gu-dialogs","gu-text","gu-canvas","gu-time","gu-ttk","gu-tools","gu-games","cl-args","cl-menu","cl-rich","au-files","au-text","au-mail","au-web","au-bot","au-time"]), "wb-first"],
  [section({"en":"NumPy from zero to master","hi":"NumPy: zero se master tak"}, ["np-first","np-create","np-look","np-maths","np-index","np-table","np-mask","np-change","np-stats","np-ufunc","np-shape","np-join","np-broadcast","np-sort","np-count","np-random","np-cumulate","np-linalg","np-nan","np-text-dates","np-poly","np-fast","np-files","np-images","np-data","np-ml","np-games","np-quick","np-bugs","np-test"]), "numpy-arrays"],
  [section({"en":"pandas from zero to master","hi":"pandas zero se master tak"}, ["pd-first","pd-series","pd-columns","pd-rows","pd-filter","pd-sort","pd-change","pd-missing","pd-text","pd-dates","pd-stats","pd-group","pd-merge","pd-pivot","pd-window","pd-clean","pd-files","pd-types","pd-multi","pd-chain","pd-plot","pd-sql","pd-titanic","pd-shop","pd-students","pd-people","pd-weather","pd-league","pd-dirty","pd-quick","pd-bugs","pd-test"]), "pandas-dataframes"],
  [section({"en":"Matplotlib: charts from zero to master","hi":"Matplotlib: charts zero se master tak"}, ["mp-first","mp-line","mp-bar","mp-scatter","mp-hist","mp-pie","mp-colour","mp-box","mp-axes","mp-text","mp-many","mp-area","mp-twin","mp-dates","mp-heat","mp-polar","mp-3d","mp-shapes","mp-style","mp-save","mp-maths","mp-tips","mp-shop","mp-people","mp-weather","mp-facts","mp-time","mp-special","mp-story","mp-steps","mp-remake","mp-fix","mp-quick","mp-dash","mp-test"]), "charts-matplotlib"],
  [section({"en":"Seaborn: beautiful charts from tables","hi":"Seaborn: tables se sundar charts"}, ["sb-first","sb-dist","sb-count","sb-cat","sb-rel","sb-reg","sb-matrix","sb-grid","sb-style","sb-mix","sb-objects","sb-own","sb-do-tips","sb-do-penguins","sb-do-iris","sb-do-mpg","sb-do-titanic","sb-do-exercise","sb-do-geyser","sb-do-healthexp","sb-do-planets","sb-do-students","sb-do-employees","sb-do-orders","sb-do-weather","sb-fix","sb-quick","sb-story","sb-test"]), "mp-first"],
  [section({"en":"Statistics and probability: from the average to the A/B test","hi":"Statistics aur probability: average se A/B test tak"}, ["st-centre","st-spread","st-prob","st-bayes","st-dist","st-sample","st-test","st-corr","st-ab","st-scipy","st-models","st-real"]), "sb-first"],
  [section({"en":"Machine learning from zero to master","hi":"Machine learning zero se master tak"}, ["mlx-first","mlx-line","mlx-reg","mlx-logit","mlx-measure","mlx-knn","mlx-tree","mlx-forest","mlx-bayes-svm","mlx-prep","mlx-tune","mlx-cluster","mlx-pca","mlx-text","mlx-recommend","mlx-time","mlx-images","mlx-use"]), "ml-regression"],
  [section({"en":"Deep learning and AI, built by hand","hi":"Deep learning aur AI, haath se banaya"}, ["ai-neuron","ai-net","ai-backprop","ai-autograd","ai-train","ai-conv","ai-rnn","ai-embed","ai-token","ai-attention","ai-lm","ai-rag","ai-agent","ai-torch"]), "neural-networks-scratch"],
  [section({"en":"The whole toolbox: Polars, DuckDB, networks, pictures, Excel, PDF, Word, web pages","hi":"Poora toolbox: Polars, DuckDB, networks, pictures, Excel, PDF, Word, web pages"}, ["to-polars","to-duckdb","to-network","to-sympy","to-image","to-scrape","to-excel","to-formats","to-pydantic","to-nltk","to-altair","to-pdf","to-word","to-cv"]), "ai-neuron"],
  [section({"en":"Projects: real programs, step by step","hi":"Projects: asli programs, step by step"}, ["pj-search","pj-spell","pj-zip","pj-sheet","pj-lang","pj-git","pj-sudoku","pj-route","pj-vault","pj-db","pj-site","pj-four","pj-chain","pj-cards","pj-logs","pj-music","pj-picture","pj-library"]), "to-polars"],
  [section({"en":"Work like a professional: clean, safe, fast, robust","hi":"Professional ki tarah kaam: clean, safe, fast, robust"}, ["in-clean","in-safe","in-fast","in-robust","in-team","in-review"]), "pj-search"],
  [section({"en":"Python interview: questions that are really asked","hi":"Python interview: jo sawaal sach mein poochhe jaate hain"}, ["iv-print","iv-ask","iv-code"]), "in-clean"],
  [section({"en":"Final tests: can you do it alone?","hi":"Final tests: akele kar sakte ho?"}, ["ft-basic","ft-middle","ft-master"]), "iv-print"],
];

export function withPractice(sections) {
  const all = [...sections];
  for (const [sec, after] of PLACES) {
    const i = all.findIndex((s) => s.lessons.some((l) => l.id === after));
    if (i < 0) throw new Error(`No section with the lesson ${after}`);
    all.splice(i + 1, 0, sec);
  }
  return all;
}
