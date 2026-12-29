// English is the default; Hinglish is one tap away. Content blocks carry {en, hi}; a missing hi falls back to en.
const KEY = 'codeseekho:lang';
let lang = 'en';
try { lang = localStorage.getItem(KEY) === 'hi' ? 'hi' : 'en'; } catch { /* private mode */ }
const listeners = new Set();

export const getLang = () => lang;
export function setLang(l) {
  lang = l === 'hi' ? 'hi' : 'en';
  try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
  document.documentElement.lang = lang === 'hi' ? 'hi-Latn' : 'en';
  listeners.forEach((f) => f(lang));
}
export const onLang = (f) => listeners.add(f);

/** Pick the right language from a {en, hi} object or return a plain string as is. */
export const tr = (v) => (v && typeof v === 'object' ? (lang === 'hi' && v.hi) || v.en || '' : v ?? '');

const UI = {
  home: ['Home', 'Home'],
  learn: ['Learn', 'Seekho'],
  practice: ['Practice', 'Practice'],
  progress: ['Progress', 'Progress'],
  run: ['Run', 'Run'],
  running: ['Running…', 'Chal raha hai…'],
  stop: ['Stop', 'Roko'],
  reset: ['Reset code', 'Code reset karo'],
  copy: ['Copy code', 'Code copy karo'],
  copied: ['Copied', 'Copy ho gaya'],
  output: ['Output', 'Output'],
  preview: ['Preview', 'Preview'],
  untitled: ['Page without a title', 'Bina title ka page'],
  fullPage: ['Full page', 'Poora page'],
  printPdf: ['Print / PDF', 'Print / PDF'],
  newTab: ['New tab', 'Naya tab'],
  goal: ['The goal', 'Yeh banega'],
  goalPic: ['This is what you make', 'Tum ye banaoge'],
  goalText: ['You build this page, step by step. Try it out first.', 'Yahi page tum step by step banaoge. Pehle ise chala ke dekho.'],
  tooManyRows: ['Stopped: more than 20,000 rows. Does the recursive query have a WHERE that ends it?', 'Ruka: 20,000 se zyada rows. Kya recursive query mein use rokne wala WHERE hai?'],
  tooDeep: ['RecursionError: the calls went too deep for the browser. Does the recursion reach its base case? If yes, use a loop, or build the answers from small to big instead of with @lru_cache.', 'RecursionError: calls browser ki limit se zyada gehri chali gayi. Kya recursion apne base case tak pahunchta hai? Agar haan, toh loop lagao, ya @lru_cache ki jagah chhote se bade jawab banao.'],
  tooMuchOutput: ['Stopped: your program printed more than 10,000 lines. Is there an endless loop? Check what makes the loop end.', 'Ruka: program ne 10,000 se zyada lines print ki. Kya loop kabhi khatam nahi hota? Dekho loop kis cheez se rukega.'],
  input: ['Input for input()', 'input() ke liye input'],
  inputHint: ['One answer per line', 'Har line mein ek jawab'],
  check: ['Check my answer', 'Mera jawab check karo'],
  tryIt: ['Your turn', 'Ab aapki baari'],
  example: ['Example', 'Example'],
  exercise: ['Exercise', 'Exercise'],
  howItWorks: ['How it works, line by line', 'Ye kaise kaam karta hai, line by line'],
  quickCheck: ['Quick check', 'Jaldi check karo'],
  inThisLesson: ['In this lesson', 'Is lesson mein'],
  pageHtml: ['The HTML of this page', 'Is page ka HTML'],
  pageCss: ['Styles that are already there', 'Styles jo pehle se hain'],
  tablesUsed: ['Tables used (tap to see all rows)', 'Ye tables use hongi (saari rows dekhne ke liye tap karo)'],
  qRight: ['Correct!', 'Sahi jawab!'],
  qWrong: ['Not quite. Try again.', 'Thoda galat. Phir try karo.'],
  qShow: ['Show answer', 'Jawab dikhao'],
  qCheck: ['Check', 'Check karo'],
  qType: ['Type your answer', 'Apna jawab likho'],
  qPick: ['Select all that apply', 'Jitne sahi hain sab chuno'],
  examples: ['examples', 'examples'],
  questions: ['questions', 'questions'],
  hint: ['Show a hint', 'Hint dikhao'],
  solution: ['Show the answer', 'Jawab dikhao'],
  shape: ['Your table should look like this: {n}', 'Tumhari table aisi honi chahiye: {n}'],
  correct: ['Correct! +{xp} XP', 'Sahi jawab! +{xp} XP'],
  wrong: ['Not yet. Compare your output with what the task asks for.', 'Abhi nahi. Apna output task se milao.'],
  complete: ['Mark lesson as done', 'Lesson complete karo'],
  completed: ['Lesson done', 'Lesson ho gaya'],
  next: ['Next', 'Aage'],
  prev: ['Back', 'Peeche'],
  lessons: ['lessons', 'lessons'],
  continue: ['Continue', 'Jaari rakho'],
  start: ['Start', 'Shuru karo'],
  tracks: ['Choose what to learn', 'Kya seekhna hai, chuno'],
  streak: ['day streak', 'din ki streak'],
  xp: ['XP', 'XP'],
  level: ['Level', 'Level'],
  badges: ['Badges', 'Badges'],
  askDoubt: ['Ask a doubt', 'Doubt poochho'],
  chatSoon: ['Doubt chat is being set up. For now, re-read the lesson and try the example with small changes.', 'Doubt chat abhi set ho raha hai. Tab tak lesson dobara padho aur example mein chhote badlav karke chalao.'],
  chatPlaceholder: ['Type your doubt…', 'Apna doubt likho…'],
  loadingPython: ['Getting Python ready (first time takes ~10 seconds)…', 'Python taiyaar ho raha hai (pehli baar ~10 second)…'],
  loadingTs: ['Getting TypeScript ready… (first time only)', 'TypeScript taiyaar ho raha hai… (sirf pehli baar)'],
  loadingSql: ['Getting the database ready…', 'Database taiyaar ho raha hai…'],
  loadingPg: ['Getting PostgreSQL ready (first time takes ~10 seconds)…', 'PostgreSQL taiyaar ho raha hai (pehli baar ~10 second)…'],
  openPdf: ['Open the PDF', 'PDF kholo'],
  madeFiles: ['Files your program made', 'Aapke program ne ye files banayi'],
  saveFile: ['Download', 'Download'],
  noPreview: ['No preview for this kind of file. Download it to open it.', 'Is file ka preview nahi hai. Kholne ke liye download karo.'],
  filesHere: ['Files in the folder', 'Folder mein ye files hain'],
  startedWith: ['The program is started like this', 'Program aise start hota hai'],
  linesWord: ['lines', 'lines'],
  database: ['Database', 'Database'],
  allTables: ['All tables', 'Saari tables'],
  pressRun: ['Press Run to open it.', 'Kholne ke liye Run dabao.'],
  noOutput: ['The program ran but printed nothing.', 'Program chala, lekin kuch print nahi hua.'],
  search: ['Search lessons', 'Lesson dhoondho'],
  madeBy: ['Developed with', 'Developed with'],
  by: ['by', 'by'],
  badgeNew: ['badge unlocked', 'badge mila'],
};

export function t(key, vars = {}) {
  const pair = UI[key];
  let s = pair ? pair[lang === 'hi' ? 1 : 0] : key;
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
  return s;
}
