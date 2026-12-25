// Checks for HTML exercises. They run inside the preview page and say in plain words what is still wrong.
//   same(html)  the learner's page must have the same elements, texts and attributes as the given page
//   css(html)   the styles of the given page: computed on the elements, or as rules for :hover, @media, @page …
//   ck([...])   a list of small checks, written as short texts (see `one` below)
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
  const longs = (n, v) => { const e = document.createElement('i').style; e.setProperty(n, v); return [...e]; };
  /** Compare the styles of the page with the styles in `html`. */
  function css(html) {
    const text = [...parse(html).querySelectorAll('style')].map((s) => s.textContent).join('\n');
    const mine = [...document.styleSheets].filter((s) => !(s.ownerNode && s.ownerNode.hasAttribute('data-cs')));
    const add = (t) => { const e = document.createElement('style'); e.setAttribute('data-cs', ''); e.textContent = t; document.head.append(e); return e; };
    const calm = add('*,*::before,*::after{transition:none!important;animation:none!important}');
    const want = add(text);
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
        const timed = [...rule.style].filter((p) => /^(transition|animation)/.test(p));
        const plain = [...rule.style].filter((p) => !/^(transition|animation)/.test(p));
        const byRule = (props) => {
          const list = rulesHave.filter((r) => r.kind === kind && flat(r.group) === flat(group) && (flat(r.sel) === flat(sel) || r.sel.split(',').some((x) => flat(x) === flat(sel)) || sel.split(',').every((x) => rulesHave.some((q) => flat(q.group) === flat(group) && q.sel.split(',').some((y) => flat(y) === flat(x))))));
          if (!list.length) { fail.push(() => say('Missing in the CSS: a rule for ' + at, 'CSS mein nahi hai: ' + at + ' ka rule')); return; }
          for (const p of props) if (!list.some((r) => val(r.rule.style.getPropertyValue(p)) === val(rule.style.getPropertyValue(p)))) { const [n, v] = label(p); fail.push(() => say('In the CSS, ' + at + ' needs ' + n + ': ' + v, 'CSS mein ' + at + ' ko ' + n + ': ' + v + ' chahiye')); return; }
        };
        if (dynamic) byRule([...rule.style]);
        else {
          let els = [];
          try { els = [...document.querySelectorAll(pseudo ? sel.replace(/::?(before|after)/g, '') || '*' : sel)].slice(0, 12); } catch (e) { /* odd selector */ }
          if (!els.length) byRule([...rule.style]);
          for (const e of els) for (const p of plain) jobs.push({ e, pseudo, p, label: label(p), sel });
          if (timed.length) {
            // transition and animation: any rule that reaches the element counts
            for (const p of timed) for (const e of els.slice(0, 1)) if (!rulesHave.some((r) => { try { return r.kind === kind && e.matches(r.sel.replace(/::?(before|after)/g, '')) && val(r.rule.style.getPropertyValue(p)) === val(rule.style.getPropertyValue(p)); } catch (x) { return false; } })) { const [n, v] = label(p); fail.push(() => say(sel + ' needs ' + n + ': ' + v, sel + ' ko ' + n + ': ' + v + ' chahiye')); }
          }
        }
      } else if (kind === 'CSSPageRule' || kind === 'CSSKeyframesRule') {
        const other = rulesHave.find((r) => r.kind === kind && flat(r.sel) === flat(sel));
        if (!other) fail.push(() => say('Missing in the CSS: ' + sel, 'CSS mein nahi hai: ' + sel));
        else if (val(other.rule.cssText) !== val(rule.cssText)) {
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
    const bad = jobs.find((j) => flat(j.have) !== flat(j.want) && !(j.have.endsWith('px') && j.want.endsWith('px') && Math.abs(parseFloat(j.have) - parseFloat(j.want)) < 0.6));
    if (bad) { const [n, v] = bad.label; say(bad.sel + ' needs ' + n + ': ' + (v || bad.want) + '. Now ' + bad.p + ' is ' + cut(bad.have || '(nothing)', 60) + '.', bad.sel + ' ko ' + n + ': ' + (v || bad.want) + ' chahiye. Abhi ' + bad.p + ' ' + cut(bad.have || '(kuch nahi)', 60) + ' hai.'); }
    if (fail.length) fail[0]();
    return true;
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
  function one(spec) {
    let en, hi;
    if (Array.isArray(spec)) [spec, en, hi] = spec;
    const no = (a, b) => say(en || a, hi || b);
    if (spec.startsWith('src:') || spec.startsWith('!src:')) {
      const neg = spec[0] === '!'; const m = spec.slice(neg ? 5 : 4).match(/^\/([\s\S]*)\/([a-z]*)$/);
      if (new RegExp(m[1], m[2]).test(SRC) === neg) no('Look at the code you typed once more.', 'Apna likha code ek baar aur dekho.');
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
      if (!list.length) no('Missing in the CSS: a rule for ' + at, 'CSS mein nahi hai: ' + at + ' ka rule');
      for (const [p, v] of decl(rest)) if (!list.some((r) => { const got = r.style.getPropertyValue(p); return v === '*' ? got : got && (got.trim().toLowerCase() === v.toLowerCase() || got === asSet(p, v)); })) no('In the CSS, ' + at + ' needs ' + p + ': ' + v, 'CSS mein ' + at + ' ko ' + p + ': ' + v + ' chahiye');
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
  return { same, css, ck };
}

/** The script text for the preview page. */
export const checkLibrary = (code, hi) => `var __CK=(${install.toString().replace(/<!--/g, '<\\!--')})(${JSON.stringify(code).replace(/</g, '\\u003c')},${!!hi}),same=__CK.same,css=__CK.css,ck=__CK.ck;`;
