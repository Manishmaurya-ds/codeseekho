// Checks for HTML exercises. They run inside the preview page and say in plain words what is still wrong.
//   same(html)  the learner's page must have the same elements, texts and attributes as the given page
//   css(html)   the styles of the given page: computed on the elements, or as rules for :hover, @media, @page …
//   ck([...])   a list of small checks, written as short texts (see `one` below)
//   sheet(text) the learner wrote only CSS: the whole page must look as with the given CSS, and mistakes in the
//               typing are explained in plain words (a missing colon, an unknown property, a value without a unit)
// The function below is turned into text and put into the preview, so it must not use anything from outside.
/* eslint-disable */
function install(SRC, HI) {
  const say = (en, hi) => { throw { say: HI ? hi : en }; };
  const VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
  const BLOCK = new Set('address article aside blockquote body br button caption dd details dialog div dl dt fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe legend li main menu nav ol optgroup option p pre search section select summary table tbody td template textarea tfoot th thead title tr ul video audio canvas svg script style link meta'.split(' '));
  const BOOL = new Set('allowfullscreen async autofocus autoplay checked controls default defer disabled formnovalidate hidden inert ismap loop multiple muted nomodule novalidate open playsinline readonly required reversed selected'.split(' '));
  const parse = (s) => new DOMParser().parseFromString(s, 'text/html');
  const doc = parse(SRC);
  const squash = (s) => s.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[ \t\r\n\f]+/g, ' ');
  const cut = (s, n) => (s.length > n ? s.slice(0, n) + '…' : s);
  const styleOf = (v) => { const e = document.createElement('i'); e.style.cssText = v; return e.style.cssText || v.trim(); };
  const attrsOf = (el) => {
    const o = {};
    for (const a of el.attributes) {
      let v = a.value;
      if (BOOL.has(a.name) && a.name !== 'hidden') v = '';
      else if (a.name === 'class') v = v.split(/\s+/).filter(Boolean).sort().join(' ');
      else if (a.name === 'style') v = styleOf(v);
      else v = squash(v.trim());
      o[a.name] = v;
    }
    return o;
  };
  const open = (el, only) => {
    const a = attrsOf(el);
    return '<' + el.localName + Object.keys(a).filter((k) => !only || only.includes(k)).slice(0, 3).map((k) => ' ' + k + (a[k] ? '="' + cut(a[k], 40) + '"' : '')).join('') + '>';
  };
  /** Children without empty text; texts with single spaces, trimmed next to blocks. */
  const kids = (el) => {
    const keep = el.closest && el.closest('pre,textarea');
    const list = [];
    const src = el.localName === 'template' ? el.content.childNodes : el.childNodes;
    for (const n of src) {
      if (n.nodeType === 1) { if (n.localName !== 'style' || n.namespaceURI !== 'http://www.w3.org/1999/xhtml') list.push(n); } // styles are compared by css()
      else if (n.nodeType === 3) { if (typeof list[list.length - 1] === 'string') list[list.length - 1] += n.data; else list.push(n.data); }
    }
    if (el.localName === 'script' || el.localName === 'style') return list.map((t) => t.replace(/\s+/g, '').replace(/;(?=\}|$)/g, ''));
    if (keep) return list.map((t) => (typeof t === 'string' ? t.replace(/\r/g, '').replace(/[ \t]+$/gm, '').replace(/^\n|\n$/g, '') : t)).filter((t) => t !== '');
    const blocky = (x) => x === undefined || (typeof x !== 'string' && BLOCK.has(x.localName));
    return list.map((t, i) => {
      if (typeof t !== 'string') return t;
      let s = squash(t);
      if (i === 0 || blocky(list[i - 1])) s = s.replace(/^ /, '');
      if (i === list.length - 1 || blocky(list[i + 1])) s = s.replace(/ $/, '');
      return s;
    }).filter((t) => typeof t !== 'string' || t.trim() !== ''); // a line break or space between two tags is a matter of taste
  };
  const where = (el) => (el.localName === 'body' ? (HI ? 'page mein' : 'on the page') : el.localName === 'head' ? (HI ? '<head> mein' : 'in <head>') : HI ? open(el, ['id', 'class']) + ' ke andar' : 'inside ' + open(el, ['id', 'class']));
  const what = (x) => (typeof x === 'string' ? (HI ? 'text "' : 'the text "') + cut(x.trim(), 60) + '"' : open(x) + (x.textContent.trim() && !/^(style|script)$/.test(x.localName) ? cut(squash(x.textContent.trim()), 40) + '</' + x.localName + '>' : ''));

  function compare(want, have) {
    const A = attrsOf(want), B = attrsOf(have), tag = '<' + want.localName + '>';
    for (const k of Object.keys(A)) {
      const full = k + (A[k] ? '="' + A[k] + '"' : '');
      if (!(k in B)) say(tag + ' still needs ' + full, tag + ' mein abhi ' + full + ' nahi hai');
      if (A[k] !== B[k]) say('In ' + tag + ', ' + k + ' should be "' + A[k] + '". You have "' + B[k] + '".', tag + ' mein ' + k + ' "' + A[k] + '" hona chahiye. Tumhare paas "' + B[k] + '" hai.');
    }
    for (const k of Object.keys(B)) if (!(k in A)) say(tag + ' has the attribute ' + k + ', which the task does not ask for.', tag + ' mein ' + k + ' attribute hai, jo task nahi maangta.');
    lists(kids(want), kids(have), want, have);
  }
  function lists(a, b, want, have) {
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const x = a[i], y = b[i];
      if (x === undefined) say('Something is too much ' + where(have) + ': ' + what(y), where(have) + ' ye zyada hai: ' + what(y));
      if (y === undefined) say('Missing ' + where(have) + ': ' + what(x), where(have) + ' ye nahi hai: ' + what(x));
      if (typeof x === 'string' && typeof y === 'string') {
        if (x !== y) {
          if (/^(script|style)$/.test(want.localName)) say('The code in <' + want.localName + '> is not the same yet.', '<' + want.localName + '> ka code abhi alag hai.');
          if (x.trim() === y.trim()) say((x.length > y.length ? 'A space is missing next to "' : 'There is a space too much next to "') + cut(x.trim(), 60) + '".', '"' + cut(x.trim(), 60) + (x.length > y.length ? '" ke paas ek space chahiye.' : '" ke paas ek space zyada hai.'));
          say('The text ' + where(have) + ' should be "' + cut(x.trim(), 80) + '". You have "' + cut(y.trim(), 80) + '".', where(have) + ' text "' + cut(x.trim(), 80) + '" hona chahiye. Tumhare paas "' + cut(y.trim(), 80) + '" hai.');
        }
      } else if (typeof x === 'string' || typeof y === 'string' || x.localName !== y.localName) say('Expected ' + where(have) + ' at place ' + (i + 1) + ': ' + what(x) + '. You have ' + what(y) + '.', where(have) + ' jagah ' + (i + 1) + ' par ' + what(x) + ' chahiye. Tumhare paas ' + what(y) + ' hai.');
      else compare(x, y);
    }
  }

  /** Every opened tag is closed, in the right order; quotes and ids are fine. */
  function tidy() {
    const s = SRC.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));
    if (s.includes('<!--')) say('A comment is not closed: --> is missing.', 'Comment band nahi hua: --> nahi hai.');
    // an attribute value whose closing quote is missing: the next quote comes too late or never
    const code = s.replace(/<(script|style)\b([^>]*)>[\s\S]*?<\/\1>/gi, (m) => m.replace(/[^\n]/g, ' '));
    for (let i = code.search(/<[a-zA-Z]/); i >= 0 && i < code.length;) {
      let j = i + 1;
      while (j < code.length && code[j] !== '>') {
        if ((code[j] === '"' || code[j] === "'") && /=\s*$/.test(code.slice(i, j))) {
          const e = code.indexOf(code[j], j + 1);
          if (e < 0 || !/[\s/>]/.test(code[e + 1] || '>')) { const n = code.slice(0, j).split('\n').length, t = cut(code.slice(i).match(/^[^>\n]*/)[0], 50); say('A quote is missing in line ' + n + ': ' + t, 'Line ' + n + ' mein ek quote nahi hai: ' + t); }
          j = e;
        }
        j++;
      }
      const k = code.slice(j).search(/<[a-zA-Z]/); i = k < 0 ? -1 : j + k;
    }
    const re = /<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
    const stack = [];
    const line = (i) => s.slice(0, i).split('\n').length;
    let m;
    while ((m = re.exec(s))) {
      const tag = m[2].toLowerCase();
      if (!m[1]) {
        if (VOID.has(tag) || /\/\s*$/.test(m[3])) continue;
        if (tag === 'option' && stack.length && stack[stack.length - 1][0] === 'option') stack.pop(); // </option> may be left out
        stack.push([tag, m.index]);
        if (/^(script|style|textarea|title)$/.test(tag)) {
          const e = s.toLowerCase().indexOf('</' + tag, re.lastIndex);
          if (e < 0) say('<' + tag + '> in line ' + line(m.index) + ' is not closed: </' + tag + '> is missing.', 'Line ' + line(m.index) + ' ka <' + tag + '> band nahi hua: </' + tag + '> nahi hai.');
          re.lastIndex = e;
        }
      } else {
        if (VOID.has(tag)) say('<' + tag + '> has no closing tag. Take </' + tag + '> away.', '<' + tag + '> ka closing tag nahi hota. </' + tag + '> hatao.');
        if (/^(datalist|select|optgroup)$/.test(tag) && stack.length && stack[stack.length - 1][0] === 'option') stack.pop();
        const top = stack[stack.length - 1];
        if (!top) say('</' + tag + '> in line ' + line(m.index) + ' closes nothing.', 'Line ' + line(m.index) + ' ka </' + tag + '> kisi ko band nahi karta.');
        if (top[0] !== tag) {
          if (stack.some((x) => x[0] === tag)) say('<' + top[0] + '> (line ' + line(top[1]) + ') must be closed before </' + tag + '>.', '</' + tag + '> se pehle <' + top[0] + '> (line ' + line(top[1]) + ') band karo.');
          say('</' + tag + '> in line ' + line(m.index) + ' has no opening tag.', 'Line ' + line(m.index) + ' ke </' + tag + '> ka opening tag nahi hai.');
        }
        stack.pop();
      }
    }
    if (stack.length) { const [tag, at] = stack[stack.length - 1]; say('<' + tag + '> in line ' + line(at) + ' is not closed: </' + tag + '> is missing.', 'Line ' + line(at) + ' ka <' + tag + '> band nahi hua: </' + tag + '> nahi hai.'); }
    const ids = {};
    for (const e of doc.querySelectorAll('[id]')) { if (ids[e.id]) say('The id "' + e.id + '" is used twice. An id may be used only once.', 'id "' + e.id + '" do baar hai. Ek id ek hi baar aa sakti hai.'); ids[e.id] = 1; }
  }

  function same(html) {
    const want = parse(html);
    if (/<!doctype/i.test(html) && !/^\s*<!doctype html>/i.test(SRC)) say('The first line should be <!DOCTYPE html>', 'Pehli line <!DOCTYPE html> honi chahiye');
    tidy();
    if (/<html/i.test(html)) {
      const a = attrsOf(want.documentElement), b = attrsOf(doc.documentElement);
      for (const k in a) if (a[k] !== b[k]) say('<html> needs ' + k + '="' + a[k] + '"', '<html> mein ' + k + '="' + a[k] + '" chahiye');
    }
    if (/<(html|head|body)\b/i.test(html)) { compare(want.head, doc.head); compare(want.body, doc.body); }
    else { compare(want.body.cloneNode(false), doc.body.cloneNode(false)); lists([...kids(want.head), ...kids(want.body)], [...kids(doc.head), ...kids(doc.body)], want.body, doc.body); }
    if (want.querySelector('style')) css(html);
    return true;
  }

  const flat = (x) => String(x || '').replace(/\s*([,>+~:(){};])\s*/g, '$1').replace(/\s+/g, ' ').trim().toLowerCase();
  /** Values as text; a colour name counts the same as its number (white = rgb(255,255,255)). */
  const inks = {};
  const pen = document.createElement('canvas').getContext('2d');
  const val = (x) => flat(flat(x).replace(/(^|[^\w#.-])([a-z]{3,})(?![\w(-])/g, (_, before, w) => {
    if (!(w in inks)) { pen.fillStyle = '#010203'; pen.fillStyle = w; const n = pen.fillStyle; inks[w] = /^#[0-9a-f]{6}$/.test(n) && n !== '#010203' ? 'rgb(' + [1, 3, 5].map((i) => parseInt(n.slice(i, i + 2), 16)).join(',') + ')' : w; }
    return before + inks[w];
  }));
  /** All rules of a list of sheets: { sel, group, rule, kind } */
  const flatRules = (sheets) => {
    const out = [];
    const walk = (list, group, up) => {
      for (const r of list) {
        const kind = r.constructor.name;
        if (kind === 'CSSStyleRule') {
          const sel = up ? r.selectorText.split(',').map((x) => (x.includes('&') ? x.replace(/&/g, up) : up + ' ' + x.trim())).join(', ') : r.selectorText;
          if (r.style.length) out.push({ sel, group, rule: r, kind });
          if (r.cssRules && r.cssRules.length) walk(r.cssRules, group, sel);
        } else if (kind === 'CSSMediaRule' && r.media.mediaText === 'screen') walk(r.cssRules, group, up);
        else if (kind === 'CSSNestedDeclarations') out.push({ sel: up, group, rule: r, kind: 'CSSStyleRule' });
        else if (r.conditionText !== undefined) walk(r.cssRules, (group ? group + ' and ' : '') + (kind === 'CSSMediaRule' ? '@media ' : kind === 'CSSContainerRule' ? '@container ' : '@supports ') + r.conditionText, up);
        else if (kind === 'CSSLayerBlockRule') walk(r.cssRules, group, up);
        else out.push({ sel: kind === 'CSSPageRule' ? ('@page ' + r.selectorText).trim() : kind === 'CSSKeyframesRule' ? '@keyframes ' + r.name : '', group, rule: r, kind });
      }
    };
    for (const s of sheets) { try { walk(s.cssRules, s.media && s.media.mediaText && !/^(all|screen)$/.test(s.media.mediaText) ? '@media ' + s.media.mediaText : ''); } catch (e) { /* other origin */ } }
    return out;
  };
  const ALL = 'color font-size font-weight font-style font-family display margin-top margin-bottom padding-top padding-left border-top-width border-top-style background-color text-align cursor text-decoration-line'.split(' '); // what `all` is checked by
  const longs = (n, v) => { const e = document.createElement('i').style; e.setProperty(n, v); return [...e]; };
  /** Compare the styles of the page with the styles in `html`. */
  /** The same film: every moment has the same values, whatever the writing ('from' or '0%', short form or single parts). */
  const sameFrames = (a, b) => {
    const read = (rule) => { const m = {}; for (const f of rule.cssRules) for (const k of f.keyText.split(',')) { const key = k.trim().replace('from', '0%').replace('to', '100%'); m[key] = m[key] || {}; for (const p of f.style) m[key][p] = f.style.getPropertyValue(p); } return m; };
    const x = read(a), y = read(b); const covers = (p, q) => Object.keys(p).every((k) => q[k] && Object.keys(p[k]).every((n) => (n in q[k] ? val(q[k][n]) === val(p[k][n]) : untouched(n, p[k][n]))));
    return covers(x, y) && covers(y, x);
  };
  /** The same paper: size, margins and the boxes in the margin, in any order. */
  const samePage = (a, b) => {
    const read = (rule) => { const m = { page: {} }; const put = (k, st) => { m[k] = m[k] || {}; for (const p of st) m[k][p] = st.getPropertyValue(p); }; if (rule.style) put('page', rule.style); for (const f of rule.cssRules || []) if (f.style) put(f.name || f.cssText.slice(0, f.cssText.indexOf('{')).trim(), f.style); return m; };
    const x = read(a), y = read(b); const covers = (p, q) => Object.keys(p).every((k) => q[k] && Object.keys(p[k]).every((n) => (n in q[k] ? val(q[k][n]) === val(p[k][n]) : untouched(n, p[k][n]))));
    return covers(x, y) && covers(y, x);
  };
  /** A part that a short form only sets back to normal, such as the picture in 'background: gold' or in 'border: 1px solid'. */
  const untouched = (p, v) => v === 'initial' || (/^border-image-/.test(p) && /^(none|100%|1|0|stretch)$/.test(v));
  const noImports = (t) => t.replace(/@import\s+(url\([^)]*\)|"[^"]*"|'[^']*')[^;]*;/g, '');
  /** Safari names transform-origin only by its parts, and gives no value for them. */
  const readable = (p) => p.replace(/^((?:transform|perspective)-origin)-[xyz]$/, '$1');
  /** The same sizes, apart from half a pixel of rounding: '195px 150px' and '195.2px 150px'. */
  const near = (a, b) => {
    const n = /-?\d*\.?\d+(?=px)/g, x = a.match(n), y = b.match(n);
    return !!x && !!y && x.length === y.length && a.replace(n, '') === b.replace(n, '') && x.every((v, i) => Math.abs(v - y[i]) < 0.6);
  };
  function css(html) {
    const text = [...parse(html).querySelectorAll('style')].map((s) => s.textContent).join('\n');
    const mine = [...document.styleSheets].filter((s) => !(s.ownerNode && s.ownerNode.hasAttribute('data-cs')));
    const add = (t) => { const e = document.createElement('style'); e.setAttribute('data-cs', ''); e.textContent = t; document.head.append(e); return e; };
    const calm = add('*,*::before,*::after{transition:none!important;animation:none!important}');
    const want = add(noImports(text)); // Safari holds back a whole sheet until its @import has arrived
    const rulesWant = flatRules([want.sheet]);
    want.sheet.disabled = true;
    const rulesHave = flatRules(mine);
    const jobs = [];
    const fail = [];
    const now = matchMedia ? (g) => /^@media /.test(g) && !/ and @/.test(g) && matchMedia(g.slice(7)).matches : () => false;
    for (const { sel, group, rule, kind } of rulesWant) {
      const at = (group ? group + ' { ' + sel + ' }' : sel);
      if (kind === 'CSSStyleRule') {
        const pseudo = (sel.match(/::?(before|after|marker|first-line|first-letter|placeholder|selection|backdrop|file-selector-button)\b/) || [])[0];
        const own = decl(rule.style.cssText);
        const label = (p) => own.find(([n, v]) => n === p) || own.find(([n, v]) => longs(n, v).includes(p)) || [p, ''];
        const dynamic = /:(hover|focus|focus-visible|focus-within|active|checked|target|invalid|valid|user-invalid|user-valid|visited|open|popover-open|playing|placeholder-shown|in-range|out-of-range|modal)\b/.test(sel) || (pseudo && !/before|after/.test(pseudo)) || (group && !now(group));
        const timed = [...rule.style].filter((p) => /^(transition|animation)/.test(p) || (/^margin/.test(p) && rule.style.getPropertyValue(p) === 'auto')); // an automatic margin may be 0 wide when there is no room
        const plain = [...rule.style].filter((p) => !/^(transition|animation)/.test(p)).flatMap((p) => (p === 'all' ? ALL : p));
        const seen = [...new Set(plain.map(readable))];
        const byRule = (props) => {
          const cut2 = (x) => x.split(/,(?![^(]*\))/); const inGroup = rulesHave.filter((r) => r.kind === kind && flat(r.group) === flat(group));
          const of = (one) => inGroup.filter((r) => flat(r.sel) === flat(one) || cut2(r.sel).some((x) => flat(x) === flat(one)));
          const whole = of(sel); const lists = whole.length ? [whole] : cut2(sel).map(of); // 'a, b { … }' may also be two rules
          if (lists.some((l) => !l.length)) { fail.push(() => say('Missing in the CSS: a rule for ' + at, 'CSS mein nahi hai: ' + at + ' ka rule')); return; }
          for (const p of props) {
            const w = rule.style.getPropertyValue(p);
            // 'background-color: gold' is as good as 'background: gold', which also names all the parts that stay as they are
            const ok = (l) => l.some((r) => val(r.rule.style.getPropertyValue(p)) === val(w)) || (untouched(p, w) && l.every((r) => !r.rule.style.getPropertyValue(p)));
            if (!lists.every(ok)) { const [n, v] = label(p); fail.push(() => say('In the CSS, ' + at + ' needs ' + n + ': ' + v, 'CSS mein ' + at + ' ko ' + n + ': ' + v + ' chahiye')); return; }
          }
        };
        if (dynamic) byRule([...rule.style]);
        else {
          let els = [];
          try { els = [...document.querySelectorAll(pseudo ? sel.replace(/::?(before|after)/g, '') || '*' : sel)].slice(0, 12); } catch (e) { /* odd selector */ }
          if (!els.length) byRule([...rule.style]);
          for (const e of els) for (const p of seen) jobs.push({ e, pseudo, p, label: label(p), sel, value: rule.style.getPropertyValue(p) });
          if (timed.length) {
            // transition and animation: any rule that reaches the element counts
            for (const p of timed) for (const e of els.slice(0, 1)) if (!rulesHave.some((r) => { try { return r.kind === kind && e.matches(r.sel.replace(/::?(before|after)/g, '')) && val(r.rule.style.getPropertyValue(p)) === val(rule.style.getPropertyValue(p)); } catch (x) { return false; } })) { const [n, v] = label(p); fail.push(() => say(sel + ' needs ' + n + ': ' + v, sel + ' ko ' + n + ': ' + v + ' chahiye')); }
          }
        }
      } else if (kind === 'CSSPageRule' || kind === 'CSSKeyframesRule') {
        const other = rulesHave.find((r) => r.kind === kind && flat(r.sel) === flat(sel));
        if (!other) fail.push(() => say('Missing in the CSS: ' + sel, 'CSS mein nahi hai: ' + sel));
        else if (val(other.rule.cssText) !== val(rule.cssText) && !(kind === 'CSSKeyframesRule' ? sameFrames(other.rule, rule) : samePage(other.rule, rule))) {
          const a = decl(rule.style ? rule.style.cssText : ''), b = decl(other.rule.style ? other.rule.style.cssText : '');
          const miss = a.find(([n, v]) => !b.some(([m, w]) => m === n && val(w) === val(v)));
          if (miss) fail.push(() => say(sel + ' needs ' + miss.join(': '), sel + ' ko ' + miss.join(': ') + ' chahiye'));
          else if (kind === 'CSSKeyframesRule' || [...(rule.cssRules || [])].some((x) => ![...(other.rule.cssRules || [])].some((y) => val(y.cssText) === val(x.cssText)))) fail.push(() => say(sel + ' is not the same yet.', sel + ' abhi alag hai.'));
        }
      }
    }
    const read = (j) => getComputedStyle(j.e, j.pseudo ? '::' + j.pseudo.replace(/:/g, '') : null).getPropertyValue(j.p).trim();
    void document.documentElement.offsetHeight; // let a pending change of the frame size happen first, or 100vh differs
    void innerHeight;
    for (const j of jobs) j.have = read(j);
    for (const s of mine) s.disabled = true;
    want.sheet.disabled = false;
    for (const j of jobs) j.want = read(j);
    for (const s of mine) s.disabled = false;
    want.remove(); calm.remove();
    // A value that the browser doesn't tell (Safari: page) is looked up in the rules.
    const silent = (j) => !j.have && !j.want && j.value && !j.p.startsWith('--') && !rulesHave.some((r) => { try { return r.kind === 'CSSStyleRule' && (flat(r.sel) === flat(j.sel) || j.e.matches(r.sel)) && val(r.rule.style.getPropertyValue(j.p)) === val(j.value); } catch (e) { return false; } });
    const bad = jobs.find((j) => (flat(j.have) !== flat(j.want) && !near(j.have, j.want)) || silent(j));
    if (bad) { const [n, v] = bad.label; say(bad.sel + ' needs ' + n + ': ' + (v || bad.want) + '. Now ' + bad.p + ' is ' + cut(bad.have || '(nothing)', 60) + '.', bad.sel + ' ko ' + n + ': ' + (v || bad.want) + ' chahiye. Abhi ' + bad.p + ' ' + cut(bad.have || '(kuch nahi)', 60) + ' hai.'); }
    if (fail.length) fail[0]();
    return true;
  }

  // ---------- CSS alone
  /** A small reader for CSS text: a list of rules { path, sel, decls: [{ name, value, line }], line }, also inside of other rules. */
  function read(css) {
    const out = [], faults = [];
    const src = css.replace(/\/\*[\s\S]*?(\*\/|$)/g, (m) => (/\*\/$/.test(m) ? '' : (faults.push([m, 'comment']), '')) + m.replace(/[^\n]/g, ' '));
    const line = (i) => src.slice(0, i).split('\n').length;
    let i = 0;
    const join = (up, sel) => (up ? sel.split(/,(?![^(]*\))/).map((x) => up.split(/,(?![^(]*\))/).map((u) => (x.includes('&') ? x.replace(/&/g, u.trim()) : u.trim() + ' ' + x.trim())).join(', ')).join(', ') : sel);
    const block = (path, up, at, level) => {
      const rule = { path, sel: up, decls: [], line: line(at) };
      let from = i, quote = '', deep = 0;
      const flush = (end) => { const t = src.slice(from, end); if (t.trim()) { const k = from + t.search(/\S/), c = t.indexOf(':'); rule.decls.push(c < 0 || t.trim()[0] === '@' ? { name: t.trim(), value: null, line: line(k) } : { name: t.slice(0, c).trim(), value: t.slice(c + 1).trim(), line: line(k) }); } from = end + 1; };
      for (; i < src.length; i++) {
        const c = src[i];
        if (quote) { if (c === '\\') i++; else if (c === quote) quote = ''; else if (c === '\n') { faults.push(['quote', line(i)]); quote = ''; } continue; }
        if (c === '"' || c === "'") quote = c;
        else if (c === '(') deep++;
        else if (c === ')') deep--;
        else if (deep > 0) continue;
        else if (c === ';') flush(i);
        else if (c === '{') {
          const head = src.slice(from, i).trim(), start = from + src.slice(from, i).search(/\S|$/);
          if (/^--[\w-]+\s*:/.test(head)) { let d = 1, j = i + 1; while (j < src.length && d) { if (src[j] === '{') d++; else if (src[j] === '}') d--; j++; } i = j - 1; continue; }
          i++;
          if (head[0] === '@') block(path.concat(head.replace(/\s+/g, ' ')), up, start, level + 1);
          else block(path, join(up, head.replace(/\s+/g, ' ')), start, level + 1);
          from = i + 1;
        } else if (c === '}') {
          flush(i);
          if (!level) { faults.push(['extra', line(i)]); continue; }
          out.push(rule);
          return;
        }
      }
      if (level) faults.push(['open', rule.line, rule.sel || path[path.length - 1]]); else flush(i);
      out.push(rule);
    };
    block([], '', 0, 0);
    return { rules: out, faults };
  }
  /** Something is not closed, or a gap is still empty: that is always wrong, even if the browser repairs it. */
  function broken(css) {
    const { faults } = read(css);
    for (const f of faults) {
      if (f[1] === 'comment') say('A comment is not closed: */ is missing.', 'Comment band nahi hua: */ nahi hai.');
      if (f[0] === 'quote') say('A quote is not closed in line ' + f[1] + '.', 'Line ' + f[1] + ' mein quote band nahi hua.');
      if (f[0] === 'extra') say('In line ' + f[1] + ' there is one } too many.', 'Line ' + f[1] + ' mein ek } zyada hai.');
      if (f[0] === 'open') say('The { of "' + f[2] + '" (line ' + f[1] + ') is never closed: } is missing.', '"' + f[2] + '" (line ' + f[1] + ') ka { band nahi hua: } nahi hai.');
    }
    const gap = css.split('\n').findIndex((l) => l.includes('___'));
    if (gap >= 0) say('Line ' + (gap + 1) + ' still has a gap: ___', 'Line ' + (gap + 1) + ' mein abhi khaali jagah hai: ___');
  }
  /** Explains the first typing mistake in the CSS, or does nothing. */
  function lint(css) {
    const { rules: list } = read(css);
    const known = []; for (const k in document.documentElement.style) if (/^[a-z]/.test(k) && typeof document.documentElement.style[k] === 'string') known.push(k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()).replace(/^webkit-/, '-webkit-'));
    const far = (a, b) => { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] !== b[j - 1])); p = t; } } return d[b.length]; };
    for (const r of list) {
      const special = r.path.length && !/^@(media|supports|container|layer|scope|starting-style)/.test(r.path[r.path.length - 1]);
      for (const d of r.decls) {
        const L = 'Line ' + d.line + ': ';
        if (d.value === null) {
          if (d.name[0] === '@') continue;
          if (!r.sel && !r.path.length) say(L + '"' + cut(d.name, 40) + '" stands alone. A rule needs { and }.', L + '"' + cut(d.name, 40) + '" akela hai. Rule ko { aur } chahiye.');
          say(L + '"' + cut(d.name, 40) + '" has no colon. Write property: value;', L + '"' + cut(d.name, 40) + '" mein colon nahi hai. property: value; likho.');
        }
        if (!r.sel && !r.path.length) say(L + '"' + d.name + '" stands outside of { }. Put it into a rule.', L + '"' + d.name + '" { } ke bahar hai. Use rule ke andar likho.');
        const run = d.value.match(/^[^"'(]*?\n\s*([a-z-]+)\s*:/);
        if (run) say(L + 'the ; at the end is missing.', L + 'ant mein ; nahi hai.');
        if (special || d.name.startsWith('--') || /^-(webkit|moz|ms)-/.test(d.name)) continue;
        const name = d.name.toLowerCase();
        if (!known.includes(name) && !CSS.supports(name, 'inherit')) {
          if (KNOWN_NEW.has(name)) continue;
          const near = known.map((k) => [far(name, k), k]).sort((a, b) => a[0] - b[0])[0];
          if (near && near[0] <= Math.max(2, name.length / 3)) say(L + '"' + d.name + '" is not a CSS property. Do you mean ' + near[1] + '?', L + '"' + d.name + '" CSS property nahi hai. Kya ' + near[1] + ' likhna tha?');
          say(L + 'this browser does not know "' + d.name + '". Is it spelled right?', L + 'ye browser "' + d.name + '" nahi jaanta. Spelling sahi hai?');
        }
        const v = d.value.replace(/\s*!important$/i, '');
        if (!v) say(L + d.name + ' has no value.', L + d.name + ' ki value nahi hai.');
        if (!/var\(|env\(|attr\(|if\(|--/.test(v) && !CSS.supports(name, v) && !KNOWN_NEW.has(name)) {
          if (/(^|\s)-?\d*\.?\d+(?=\s|$)/.test(v) && CSS.supports(name, v.replace(/(^|\s)(-?\d*\.?\d+)(?=\s|$)/g, '$1$2px'))) say(L + 'a unit is missing: ' + d.name + ': ' + v + '. Write px, for example.', L + 'unit nahi hai: ' + d.name + ': ' + v + '. Jaise px likho.');
          if (/\d\s+(px|em|rem|%|vh|vw|s|ms|deg|fr)\b/.test(v)) say(L + 'no space between the number and its unit: ' + v, L + 'number aur unit ke beech space nahi hota: ' + v);
          say(L + 'the browser does not understand ' + d.name + ': ' + cut(v, 50), L + 'browser ye nahi samajhta: ' + d.name + ': ' + cut(v, 50));
        }
      }
      if (r.sel && r.decls.length) for (const s of r.sel.split(/,(?![^(]*\))/)) {
        const w = s.trim(); let ok = true; try { document.querySelector(w.replace(/::[\w-]+(\([^)]*\))?/g, '') || '*'); } catch (e) { ok = false; }
        if (!ok && !/:/.test(w) && !/^(from|to|[\d.]+%)$/.test(w.trim())) say('Line ' + r.line + ': the selector "' + cut(w, 50) + '" is not right.', 'Line ' + r.line + ': selector "' + cut(w, 50) + '" sahi nahi hai.');
        const m = w.match(/(?:^|[\s>+~])([a-z][\w-]*)(?=$|[\s>+~:.[#])/);
        if (ok && m && !document.querySelector(m[1])) {
          if (document.querySelector('.' + m[1])) say('Line ' + r.line + ': ' + m[1] + ' is a class here. Write a dot before it: .' + m[1], 'Line ' + r.line + ': ' + m[1] + ' yahan class hai. Aage dot lagao: .' + m[1]);
          if (document.querySelector('#' + m[1])) say('Line ' + r.line + ': ' + m[1] + ' is an id here. Write # before it: #' + m[1], 'Line ' + r.line + ': ' + m[1] + ' yahan id hai. Aage # lagao: #' + m[1]);
        }
      }
    }
  }
  // Properties that this browser may not know yet although they exist.
  const KNOWN_NEW = new Set('caret font-synthesis-position font-width frame-sizing hanging-punctuation image-resolution ime-mode initial-letter-align line-clamp line-height-step link-parameters margin-trim mask-border mask-border-mode mask-border-outset mask-border-repeat mask-border-slice mask-border-source mask-border-width max-lines path-length ruby-merge scroll-snap-coordinate scroll-snap-destination scroll-snap-points-x scroll-snap-points-y scroll-snap-type-x scroll-snap-type-y speak-as stroke-color text-autospace-size text-decoration-inset text-decoration-skip text-decoration-skip-spaces'.split(' '));
  const knows = (sel) => { if (!sel) return true; try { return CSS.supports('selector(' + sel.split(/,(?![^(]*\))/)[0].trim() + ')'); } catch (e) { return true; } };
  const plainRule = (r) => knows(r.sel) && !r.path.some((p) => !/^@(media|supports|container)\b/.test(p));
  const flatSel = (x) => flat(x).replace(/::(before|after|first-line|first-letter)/g, ':$1').split(/,(?![^(]*\))/).sort().join(',');
  const same1 = (a, b) => val(a).replace(/"/g, "'").replace(/\s*([/*])\s*/g, '$1').replace(/(^|[^\d])0(px|em|rem|%)(?![\w])/g, '$10').replace(/(^|[\s,(])\./g, '$10.') === val(b).replace(/"/g, "'").replace(/\s*([/*])\s*/g, '$1').replace(/(^|[^\d])0(px|em|rem|%)(?![\w])/g, '$10').replace(/(^|[\s,(])\./g, '$10.');
  /** Has the learner said the same in single parts? 'border: 1px solid red' = width, style and colour. */
  function byParts(list, d) {
    if (d.name.startsWith('--') || !CSS.supports(d.name, d.value.replace(/\s*!important$/i, ''))) return false;
    const box = () => document.createElement('div').style; const want = box(), got = box();
    const put = (style, x) => style.setProperty(x.name, x.value.replace(/\s*!important$/i, ''), /!important$/i.test(x.value) ? 'important' : '');
    put(want, d); for (const r of list) for (const x of r.decls) if (x.value !== null) put(got, x);
    return want.length > 0 && [...want].every((p) => (want.getPropertyValue(p) === got.getPropertyValue(p) && want.getPropertyPriority(p) === got.getPropertyPriority(p)) || (untouched(p, want.getPropertyValue(p)) && !got.getPropertyValue(p)));
  }
  /** Sizes that follow the screen: at the width of this preview 'clamp(20px, 5vw, 60px)' may look like plain '20px'. */
  function follows(want, have) {
    const all = have.flatMap((x) => x.decls).filter((y) => y.value !== null).map((y) => ({ n: y.name, v: flat(y.value) }));
    const calls = (v) => { const o = []; for (const m of v.matchAll(/\b(clamp|min|max)\(/g)) { let i = m.index + m[0].length, d = 1; while (i < v.length && d) { if (v[i] === '(') d++; if (v[i] === ')') d--; i++; } o.push(v.slice(m.index, i)); } return o; };
    for (const r of want) for (const d of r.decls) {
      if (d.value === null || /^grid|^--/.test(d.name)) continue;
      const list = calls(d.value); let rest = d.value; for (const c of list) rest = rest.replace(c, '');
      const args = (c) => c.slice(c.indexOf('(') + 1, -1).split(',').map(flat);
      const ok = list.every((c) => all.some((y) => y.v.includes(flat(c))) || (c.startsWith('clamp') && all.some((y) => y.v.includes('min(')) && all.some((y) => y.v.includes('max('))) || (/^(min|max)\(/.test(c) && all.some((y) => y.n.startsWith(c.slice(0, 3) === 'min' ? 'max-' : 'min-') && args(c).includes(y.v))) || (/^(min|max)\(/.test(c) && all.some((y) => y.v.startsWith(c.slice(0, 3) + '(') && args(y.v).sort().join() === args(c).sort().join())))
        && (rest.match(/-?[\d.]+(vw|vh|vi|vb|vmin|vmax|[sld]v[whib]|cq\w+)\b/g) || []).every((u) => all.some((y) => y.v.includes(flat(u))));
      if (!ok) { const at = r.path.concat(r.sel || []).join(' { '); say('Here the size should follow the screen: ' + at + ' needs ' + d.name + ': ' + d.value, 'Yahan size screen ke saath badle: ' + at + ' ko ' + d.name + ': ' + d.value + ' chahiye'); }
    }
  }
  function sheet(text, loose) {
    broken(SRC);
    try {
      css('<style>' + text + '</style>');
      const want = read(text).rules, have = read(SRC).rules;
      // what the browser throws away or keeps to itself is compared as text
      for (const r of want) {
        const at = r.path.concat(r.sel || []).join(' { ') || '';
        const list = (sel) => sel.split(/,(?![^(]*\))/);
        const same = (sel) => have.filter((x) => flat(x.path.join('|')) === flat(r.path.join('|')) && (flatSel(x.sel) === flatSel(sel) || list(x.sel).some((q) => flatSel(q) === flatSel(sel))));
        const whole = same(r.sel);
        // 'a, b { … }' may also be written as two rules, one for a and one for b
        const each = whole.length || !r.sel ? [whole] : list(r.sel).map(same);
        const mine = each.find((x) => !x.length) || each[0];
        const todo = r.decls.filter((d) => (d.value === null ? true : !plainRule(r) || (!d.name.startsWith('--') && !CSS.supports(d.name, d.value.replace(/\s*!important$/i, '')))));
        if (!todo.length) { if (r.path.length && !plainRule(r) && !r.decls.length && !r.sel && !mine.length && !have.some((x) => flat(x.path.join('|')).startsWith(flat(r.path.join('|'))))) say('Missing in the CSS: ' + at, 'CSS mein nahi hai: ' + at); continue; }
        for (const d of todo) {
          if (d.value === null) { if (!have.some((x) => x.decls.some((y) => y.value === null && same1(y.name, d.name)))) say('Missing in the CSS: ' + d.name + ';', 'CSS mein nahi hai: ' + d.name + ';'); continue; }
          if (!mine.length) say('Missing in the CSS: a rule for ' + at, 'CSS mein nahi hai: ' + at + ' ka rule');
          if (!each.every((l) => byParts(l, d) || l.some((x) => x.decls.some((y) => y.value !== null && flat(y.name) === flat(d.name) && same1(y.value, d.value))))) say('In the CSS, ' + at + ' needs ' + d.name + ': ' + d.value, 'CSS mein ' + at + ' ko ' + d.name + ': ' + d.value + ' chahiye');
        }
      }
      follows(want, have);
      if (!loose) alone(text);
    } catch (e) {
      if (e && e.say) lint(SRC); // a typing mistake explains more than its consequences
      throw e;
    }
    return true;
  }
  /** Nothing else on the page may change: all elements are compared, for the properties of the task. */
  function alone(text) {
    const mine = [...document.styleSheets].filter((s) => !(s.ownerNode && s.ownerNode.hasAttribute('data-cs')));
    const put = (t) => { const e = document.createElement('style'); e.setAttribute('data-cs', ''); e.textContent = t; document.head.append(e); return e; };
    const calm = put('*,*::before,*::after{transition:none!important;animation:none!important}');
    const want = put(noImports(text));
    const props = new Set(); const walk = (l) => { for (const r of l) { if (r.style && r.selectorText) for (const p of [...r.style].flatMap((q) => (q === 'all' ? ALL : q))) if (!/^(transition|animation|--)/.test(p)) props.add(p); if (r.cssRules && r.type !== 7) walk(r.cssRules); } }; walk(want.sheet.cssRules);
    const els = [document.body, ...document.body.querySelectorAll('*')].filter((e) => !e.hasAttribute('data-cs') && !/^(script|style)$/.test(e.localName)).slice(0, 250);
    const list = [...props].filter((p) => !/^(width|height|inline-size|block-size|perspective-origin|transform-origin)$/.test(p)).slice(0, 40);
    const take = () => els.map((e) => { const c = getComputedStyle(e); return list.map((p) => c.getPropertyValue(p)); });
    want.sheet.disabled = true; const have = take();
    for (const s of mine) s.disabled = true; want.sheet.disabled = false; const good = take();
    for (const s of mine) s.disabled = false; want.remove(); calm.remove();
    els.forEach((e, i) => list.forEach((p, k) => {
      const a = have[i][k], b = good[i][k];
      if (a === b || flat(a) === flat(b) || near(a, b)) return;
      const n = open(e, ['id', 'class']) + (e.children.length ? '' : cut(squash(e.textContent.trim()), 30));
      say(n + ' has ' + p + ': ' + cut(a, 40) + ' now. It should have ' + cut(b, 40) + '.', n + ' ka ' + p + ' abhi ' + cut(a, 40) + ' hai. ' + cut(b, 40) + ' hona chahiye.');
    }));
  }

  // ---------- small checks
  const name = (sel) => {
    const part = (p) => {
      const m = p.match(/^([\w-]*|\*)((?:[#.][\w-]+|\[[^\]]+\])*)$/);
      if (!m) return p;
      let a = '';
      m[2].replace(/#([\w-]+)|\.([\w-]+)|\[([^\]]+)\]/g, (_, id, cl, at) => { a += id ? ' id="' + id + '"' : cl ? ' class="' + cl + '"' : ' ' + at.replace(/[\^$*]=/, '='); return ''; });
      return '<' + (m[1] && m[1] !== '*' ? m[1] : HI ? 'koi element' : 'an element') + a + '>';
    };
    const bits = sel.split(',')[0].trim().split(/\s*>\s*|\s+(?![^[]*\])/);
    const last = bits.pop();
    return part(last) + (bits.length ? (HI ? ' (' + part(bits.pop()) + ' ke andar)' : ' inside ' + part(bits.pop())) : '');
  };
  const probe = (prop, val) => { const e = document.createElement('div'); e.style.setProperty(prop, val); return e.style.getPropertyValue(prop); };
  const asSet = (prop, val) => probe(prop, val) || String(val).trim().toLowerCase();
  const computed = (el, prop, val) => {
    const e = document.createElement(/^(table|tr|td|th|thead|tbody|tfoot|col|colgroup)$/.test(el.localName) ? 'div' : el.localName);
    e.style.setProperty('position', 'absolute'); if (prop !== 'position') e.style.visibility = 'hidden';
    e.style.setProperty(prop, val, 'important');
    (el.parentElement || document.body).append(e);
    const v = getComputedStyle(e).getPropertyValue(prop); e.remove(); return v;
  };
  /** First place outside [] and () where one of the signs stands. */
  const split = (s) => {
    let d = 0;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '[' || s[i] === '(') d++; else if (s[i] === ']' || s[i] === ')') d--;
      else if (!d && (s[i] === '=' || s[i] === '~' || s[i] === '{' || (s[i] === '*' && /^\*\d+\+?$/.test(s.slice(i))))) return [s.slice(0, i).trim(), s[i], s.slice(i + 1)];
    }
    return [s.trim(), '', ''];
  };
  const textOf = (e) => squash((e.localName === 'template' ? e.innerHTML : e.textContent).trim());
  const rules = (media) => {
    const out = [];
    const walk = (list, m) => { for (const r of list) { if (r.cssRules && r.conditionText !== undefined) walk(r.cssRules, (m ? m + ' and ' : '') + r.conditionText); else out.push([r, m]); if (r.selectorText && r.cssRules && r.cssRules.length) walk(r.cssRules, m); } };
    for (const s of document.styleSheets) { if (s.ownerNode && s.ownerNode.hasAttribute('data-cs')) continue; try { walk(s.cssRules, s.media && s.media.mediaText && s.media.mediaText !== 'all' ? s.media.mediaText : ''); } catch (e) { /* other origin */ } }
    const n = (x) => x.replace(/\s+/g, '').toLowerCase();
    return out.filter(([, m]) => n(m) === n(media)).map(([r]) => r);
  };
  const decl = (s) => s.replace(/\}\s*$/, '').split(';').map((x) => x.trim()).filter(Boolean).map((x) => { const i = x.indexOf(':'); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; });
  /** 'border: 2px solid teal', written as width, style and colour. */
  const inParts = (style, p, v) => { const w = document.createElement('div').style; w.setProperty(p, v.replace(/\s*!important$/i, '')); return w.length > 1 && [...w].every((q) => style.getPropertyValue(q) === w.getPropertyValue(q) || (untouched(q, w.getPropertyValue(q)) && !style.getPropertyValue(q))); };
  function one(spec) {
    let en, hi;
    if (Array.isArray(spec)) [spec, en, hi] = spec;
    const no = (a, b) => say(en || a, hi || b);
    if (spec.startsWith('src:') || spec.startsWith('!src:')) {
      const neg = spec[0] === '!'; const m = spec.slice(neg ? 5 : 4).match(/^\/([\s\S]*)\/([a-z]*)$/);
      // CSS is also read without comments and with even spaces
      const calm = /<[a-z!/]/i.test(SRC) ? SRC : SRC.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\s+/g, ' ').replace(/ ([;,:}])(?= |$)/g, (x, c) => (c === '}' || c === ':' ? x : c)).replace(/\s*:\s+/g, ': ').trim();
      const hit = neg ? new RegExp(m[1], m[2]).test(calm) : new RegExp(m[1], m[2]).test(SRC) || new RegExp(m[1], m[2]).test(calm);
      if (hit === neg) no('Look at the code you typed once more.', 'Apna likha code ek baar aur dekho.');
      return;
    }
    if (spec.startsWith('js:')) { if (!Function('doc', 'SRC', '$', '$$', 'return (' + spec.slice(3) + ')')(doc, SRC, (s) => document.querySelector(s), (s) => [...document.querySelectorAll(s)])) no('Not everything works yet.', 'Abhi sab kuch kaam nahi karta.'); return; }
    if (spec === 'tidy') { tidy(); return; }
    if (spec[0] === '@' || spec.startsWith('rule:')) {
      const page = /^@page/.test(spec); const media = spec[0] === '@' && !page ? spec.slice(1, spec.indexOf('|')).trim() : '';
      const body = spec[0] === '@' ? (page ? spec.slice(1) : spec.slice(spec.indexOf('|') + 1)) : spec.slice(5);
      const [sel, , rest] = split(body.replace(/^page/, 'page'));
      const list = page ? rules('').concat(rules('print')).filter((r) => r.type === 6 && (r.selectorText || '').replace(/\s/g, '') === sel.replace(/^page\s*/, '')) : rules(media).filter((r) => r.selectorText && r.selectorText.split(',').some((x) => x.trim().replace(/\s+/g, ' ') === sel));
      const at = page ? '@' + sel : (media ? '@media ' + media + ' { ' + sel + ' }' : sel);
      // What this browser doesn't know yet, it throws away: then the text that was typed counts.
      const typed = page ? [] : read(SRC).rules.filter((r) => r.sel && r.sel.split(/,(?![^(]*\))/).some((x) => flatSel(x) === flatSel(sel)) && flat(r.path.join(' and ').replace(/@media\s*/g, '')) === flat(media));
      const unknown = (p, v) => !knows(sel) || (p && !p.startsWith('--') && !CSS.supports(p, v === '*' ? 'inherit' : v.replace(/\s*!important$/i, '')));
      const written = (p, v) => unknown(p, v) && typed.some((r) => r.decls.some((d) => d.value !== null && flat(d.name) === flat(p) && (v === '*' || same1(d.value, v))));
      if (!list.length && !(typed.length && !knows(sel))) no('Missing in the CSS: a rule for ' + at, 'CSS mein nahi hai: ' + at + ' ka rule');
      for (const [p, v] of decl(rest)) if (!written(p, v) && !list.some((r) => { const got = r.style.getPropertyValue(p); return v === '*' ? got : got && (got.trim().toLowerCase() === v.toLowerCase() || got === asSet(p, v)); }) && !(v !== '*' && list.some((r) => inParts(r.style, p, v)))) no('In the CSS, ' + at + ' needs ' + p + ': ' + v, 'CSS mein ' + at + ' ko ' + p + ': ' + v + ' chahiye');
      return;
    }
    const live = spec.startsWith('live:'); if (live) spec = spec.slice(5);
    if (spec[0] === '!') { const [s, op, t] = split(spec.slice(1)); if ([...(live ? document : doc).querySelectorAll(s)].some((e) => (op === '=' ? textOf(e) === squash(t) : op === '~' ? textOf(e).toLowerCase().includes(t.toLowerCase()) : true))) no('This should not be there: ' + name(s), 'Ye nahi hona chahiye: ' + name(s)); return; }
    const [sel, op, rest] = split(spec);
    const all = [...(live || op === '{' ? document : doc).querySelectorAll(sel)].filter((e) => !e.hasAttribute('data-cs'));
    if (!all.length) no('Missing: ' + name(sel), 'Ye nahi mila: ' + name(sel));
    if (op === '=') { if (!all.some((e) => textOf(e) === squash(rest))) no('The text of ' + name(sel) + ' should be "' + rest + '". You have "' + cut(textOf(all[0]), 80) + '".', name(sel) + ' ka text "' + rest + '" hona chahiye. Tumhare paas "' + cut(textOf(all[0]), 80) + '" hai.'); }
    if (op === '~') { if (!all.some((e) => textOf(e).toLowerCase().includes(rest.toLowerCase()))) no(name(sel) + ' should contain the text "' + rest + '".', name(sel) + ' mein "' + rest + '" text hona chahiye.'); }
    if (op === '*') { const n = parseInt(rest, 10), more = /\+$/.test(rest); if (more ? all.length < n : all.length !== n) no('There should be ' + (more ? 'at least ' : '') + n + ' × ' + name(sel) + '. You have ' + all.length + '.', name(sel) + (more ? ' kam se kam ' : ' ') + n + ' hone chahiye. Tumhare paas ' + all.length + ' hain.'); }
    if (op === '{') for (const [p, v] of decl(rest)) {
      if (!all.some((e) => { const got = getComputedStyle(e).getPropertyValue(p); return got === computed(e, p, v) || got === v; })) no(name(sel) + ' should have the style ' + p + ': ' + v + '. Now it is ' + cut(getComputedStyle(all[0]).getPropertyValue(p) || '(nothing)', 60) + '.', name(sel) + ' ka style ' + p + ': ' + v + ' hona chahiye. Abhi ' + cut(getComputedStyle(all[0]).getPropertyValue(p) || '(kuch nahi)', 60) + ' hai.');
    }
  }
  function ck(list) { if (!list.includes('loose')) tidy(); list.filter((x) => x !== 'loose').forEach(one); return true; }
  return { same, css, ck, sheet };
}

/** The script text for the preview page. */
export const checkLibrary = (code, hi) => `var __CK=(${install.toString().replace(/<!--/g, '<\\!--')})(${JSON.stringify(code).replace(/</g, '\\u003c')},${!!hi}),same=__CK.same,css=__CK.css,ck=__CK.ck,sheet=__CK.sheet;`;
