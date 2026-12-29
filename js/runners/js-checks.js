// Checks for JavaScript exercises. A check is a list of calls, expressions and actions on the page; the results of the
// model answer are stored with the exercise, and the learner's results are compared with them.
//
//   jsx({ f: 'clamp', args: ['5, 1, 10', …] }, want)         calls a function with each list of arguments
//   jsx({ do: [['click', '#add'], ['see', '#out'], ['x', 'cart.total()']] }, want)
//   src: [['/regex/', en, hi], …] looks at the code itself ('!/regex/' = must not be there)
//
// Without `want` the results are only collected (that is how the stored results are made).
/* eslint-disable no-new-func, no-eval */
function install(HI, SRC) {
  // The learner may have a class Node or Event of his own: take the ones of the browser.
  const { Node, Event, MouseEvent, PointerEvent, KeyboardEvent, InputEvent, FocusEvent, DragEvent, DataTransfer, Map, Set, Promise, Error, Date, Object, Array, JSON, Number, String, RegExp, Reflect, ArrayBuffer, Function } = window;
  const say = (en, hi) => { throw { say: HI ? hi : en }; };
  const cut = (s, n) => (s.length > n ? `${s.slice(0, n)}…` : s);
  const num = (v) => (Number.isFinite(v) ? String(Number(v.toPrecision(12)) + 0) : String(v));
  /** A value as text. sorted: keys in alphabetical order, so that the order of writing doesn't count. */
  function text(v, sorted, seen = []) {
    if (v === null) return 'null';
    const t = typeof v;
    if (t === 'string') return seen.length || sorted !== undefined ? JSON.stringify(v) : v;
    if (t === 'number') return num(v);
    if (t === 'bigint') return `${v}n`;
    if (t === 'function') return 'a function';
    if (t !== 'object') return String(v);
    if (seen.includes(v)) return '(itself)';
    const next = [...seen, v]; const go = (x) => text(x, sorted, next); const tag = Object.prototype.toString.call(v).slice(8, -1);
    if (Array.isArray(v)) return `[${Array.from(v, (x, i) => (i in v ? go(x) : 'empty')).join(', ')}]`;
    if (tag === 'Date') return `Date(${Number.isNaN(+v) ? 'invalid' : v.toISOString()})`;
    if (tag === 'RegExp') return String(v);
    if (v instanceof Error) return `${v.name}: ${v.message}`;
    if (tag === 'Map') return `Map {${[...v].map(([k, x]) => `${go(k)} => ${go(x)}`).join(', ')}}`;
    if (tag === 'Set') { const l = [...v].map(go); return `Set {${(sorted ? l.sort() : l).join(', ')}}`; }
    if (typeof v.then === 'function') return 'a Promise';
    if (typeof Node !== 'undefined' && v instanceof Node) return v.outerHTML || v.textContent;
    if (ArrayBuffer.isView(v) && tag !== 'DataView') return `${tag} [${[...v].map(go).join(', ')}]`;
    if (tag === 'ArrayBuffer') return `ArrayBuffer(${v.byteLength})`;
    if (/^Temporal\.|^URL$|^URLSearchParams$/.test(tag)) return `${tag} ${v}`;
    const proto = Object.getPrototypeOf(v); const name = proto && proto.constructor && proto.constructor.name; let keys = Reflect.ownKeys(v).filter((k) => Object.prototype.propertyIsEnumerable.call(v, k));
    if (sorted) keys = keys.sort((a, b) => (String(a) < String(b) ? -1 : 1));
    const body = keys.map((k) => { const d = Object.getOwnPropertyDescriptor(v, k); return `${typeof k === 'symbol' ? `[${String(k)}]` : /^[\w$]+$/.test(k) ? k : JSON.stringify(k)}: ${d.get && !d.set && sorted === undefined ? '(getter)' : go(v[k])}`; }).join(', ');
    return `${name && name !== 'Object' ? `${name} ` : ''}{${body ? ` ${body} ` : ''}}`;
  }
  const pack = (v) => { const a = text(v, false), b = text(v, true); return a === b ? a : [a, b]; };
  const canon = (w) => (Array.isArray(w) ? w[1] : w), shown = (w) => (Array.isArray(w) ? w[0] : w);
  const find = (name) => { try { return (0, eval)(name); } catch (e) { return undefined; } };
  const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
  const one = (s) => document.querySelector(s);
  const flat = (s) => String(s).replace(/\s+/g, ' ').trim();
  const look = (s) => { const l = [...document.querySelectorAll(s)]; const t = l.map((e) => (/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) ? (/^(checkbox|radio)$/.test(e.type) ? (e.checked ? 'on' : 'off') : e.value) : flat(e.innerText ?? e.textContent))); return l.length === 1 ? t[0] : l.length ? t : null; };
  const fire = (e, type, init = {}, C = Event) => e.dispatchEvent(new C(type, { bubbles: true, cancelable: true, composed: true, ...init }));
  const ptr = (e) => { const r = e.getBoundingClientRect(); return { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1, isPrimary: true, button: 0 }; };
  const need = (s) => one(s) || say(`There is no element ${s} on the page.`, `Page par ${s} element nahi hai.`);
  const setValue = (e, v) => { const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), 'value'); if (d?.set) d.set.call(e, v); else e.value = v; };
  const ACT = {
    click(s) { const e = need(s); const p = ptr(e); fire(e, 'pointerdown', p, PointerEvent); fire(e, 'mousedown', p, MouseEvent); if (e.focus) e.focus(); fire(e, 'pointerup', p, PointerEvent); fire(e, 'mouseup', p, MouseEvent); if (e.click) e.click(); else fire(e, 'click', p, MouseEvent); },
    // Through the setter of the page itself: libraries such as React watch the field's own `value`.
    type(s, v = '') { const e = need(s); if (e.focus) e.focus(); if ('value' in e) setValue(e, v); else e.textContent = v; fire(e, 'input', { data: v }, InputEvent); fire(e, 'change'); },
    input(s, v = '') { const e = need(s); if ('value' in e) setValue(e, v); else e.textContent = v; fire(e, 'input', { data: v }, InputEvent); },
    pick(s, v) { const e = need(s); setValue(e, v); fire(e, 'input'); fire(e, 'change'); },
    key(s, k) { const e = s === 'page' ? document.body : need(s); const p = k.split('+'); const key = p.pop() || '+'; const o = { key: key === 'Space' ? ' ' : key, code: key.length === 1 ? (/\d/.test(key) ? `Digit${key}` : `Key${key.toUpperCase()}`) : key, ctrlKey: p.includes('Ctrl'), shiftKey: p.includes('Shift'), altKey: p.includes('Alt'), metaKey: p.includes('Meta') }; const go = fire(e, 'keydown', o, KeyboardEvent); if (go && key === 'Enter' && e.form && e.tagName === 'INPUT') e.form.requestSubmit(); fire(e, 'keyup', o, KeyboardEvent); },
    submit(s) { need(s).requestSubmit(); },
    hover(s) { const e = need(s); const p = ptr(e); fire(e, 'pointerover', p, PointerEvent); fire(e, 'pointerenter', { ...p, bubbles: false }, PointerEvent); fire(e, 'mouseover', p, MouseEvent); fire(e, 'mouseenter', { ...p, bubbles: false }, MouseEvent); },
    leave(s) { const e = need(s); const p = ptr(e); fire(e, 'pointerout', p, PointerEvent); fire(e, 'pointerleave', { ...p, bubbles: false }, PointerEvent); fire(e, 'mouseout', p, MouseEvent); fire(e, 'mouseleave', { ...p, bubbles: false }, MouseEvent); },
    blur(s) { const e = need(s); e.focus(); e.blur(); fire(e, 'focusout', {}, FocusEvent); },
    focus(s) { need(s).focus(); },
    drag(s, to) { const e = need(s); const a = ptr(e); let b; if (/^-?\d+,-?\d+$/.test(to)) { const [x, y] = to.split(',').map(Number); b = { ...a, clientX: a.clientX + x, clientY: a.clientY + y }; } else b = ptr(need(to)); fire(e, 'pointerdown', a, PointerEvent); fire(e, 'mousedown', a, MouseEvent); for (let i = 1; i <= 4; i++) { const m = { ...a, clientX: a.clientX + ((b.clientX - a.clientX) * i) / 4, clientY: a.clientY + ((b.clientY - a.clientY) * i) / 4 }; const t = document.elementFromPoint(m.clientX, m.clientY) || e; fire(t, 'pointermove', m, PointerEvent); fire(t, 'mousemove', m, MouseEvent); } const t = document.elementFromPoint(b.clientX, b.clientY) || e; fire(t, 'pointerup', b, PointerEvent); fire(t, 'mouseup', b, MouseEvent); },
    drop(s, to) { const d = new DataTransfer(); const a = need(s), b = need(to); fire(a, 'dragstart', { dataTransfer: d }, DragEvent); fire(b, 'dragenter', { dataTransfer: d }, DragEvent); fire(b, 'dragover', { dataTransfer: d }, DragEvent); fire(b, 'drop', { dataTransfer: d }, DragEvent); fire(a, 'dragend', { dataTransfer: d }, DragEvent); },
    fire(s, type, json) { fire(s === 'window' ? window : s === 'document' ? document : need(s), type, json ? JSON.parse(json) : {}); },
    wait(s) { return wait(Number(s)); },
  };
  const DOES = { click: ['a click on', 'par click'], type: ['typing into', 'mein likhne'], input: ['typing into', 'mein likhne'], pick: ['choosing in', 'mein chunne'], key: ['a key in', 'mein key dabane'], submit: ['sending', 'bhejne'], hover: ['the pointer comes to', 'par pointer laane'], leave: ['the pointer leaves', 'se pointer hatne'], blur: ['leaving', 'chhodne'], focus: ['going into', 'mein jaane'], drag: ['dragging', 'kheenchne'], drop: ['dragging', 'kheenchne'], fire: ['an event on', 'par event'] };
  return async function jsx(spec, want) {
    const got = []; let now = null; const back = window.__csTap; let logs = []; window.__csTap = (level, line) => { logs.push(line); };
    try {
      const plain = (SRC || '').replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:'"`\\])\/\/[^\n]*/g, '$1');
      for (const [re, en, hi] of (want && spec.src) || []) { const no = re[0] === '!'; const m = re.slice(no ? 1 : 0).match(/^\/([\s\S]*)\/([a-z]*)$/); if (new RegExp(m[1], m[2]).test(plain) === no) say(en, hi); }
      if (want && window.__csErr && !spec.calm) say(`Your code stopped: ${window.__csErr}`, `Tumhara code ruk gaya: ${window.__csErr}`);
      if (spec.f) {
        const f = find(spec.f);
        if (typeof f !== 'function') say(`There is no function named ${spec.f} yet.`, `Abhi ${spec.f} naam ka function nahi hai.`);
        for (let i = 0; i < spec.args.length; i++) {
          const src = spec.args[i]; const call = `${spec.f}(${cut(src, 90)})`; const args = Function(`return [${src}\n]`)(); let r, thrown = null, soon = false;
          try { r = f(...args); if (r && typeof r.then === 'function') { soon = true; r = await Promise.race([r, wait(3000).then(() => { throw { say: HI ? `${call} ka Promise 3 second mein poora nahi hua.` : `The Promise of ${call} did not finish within 3 seconds.` }; })]); } } catch (e) { if (e && e.say) throw e; thrown = e; }
          const val = thrown ? `throws ${(thrown && thrown.name) || text(thrown)}` : pack(spec.mut !== undefined ? args[spec.mut] : r); const all = soon ? { soon: val } : val; got.push(all);
          if (!want) continue;
          const w = want[i]; const late = w && w.soon !== undefined; const goal = late ? w.soon : w;
          if (late && !soon && !thrown) say(`${call} has to give a Promise (write async, or return the Promise).`, `${call} ko Promise dena hai (async likho, ya Promise return karo).`);
          if (!late && soon) say(`${call} gives a Promise, but the value is needed at once.`, `${call} Promise deta hai, par value turant chahiye.`);
          if (canon(val) === canon(goal)) continue;
          const g = shown(goal);
          if (thrown) { if (/^throws /.test(g)) say(`${call} throws ${thrown.name || text(thrown)}. It should throw ${g.slice(7)}.`, `${call} ${thrown.name || text(thrown)} throw karta hai. ${g.slice(7)} throw karna chahiye.`); say(`${call} stopped with an error: ${cut(String(thrown), 140)}`, `${call} mein error aaya: ${cut(String(thrown), 140)}`); }
          if (/^throws /.test(g)) say(`${call} gives ${cut(shown(val), 90)}. It should throw a ${g.slice(7)}.`, `${call} ${cut(shown(val), 90)} deta hai. Yahan ${g.slice(7)} throw hona chahiye.`);
          if (spec.mut !== undefined) say(`After ${call} the value is ${cut(shown(val), 140)}. It should be ${cut(g, 140)}.`, `${call} ke baad value ${cut(shown(val), 140)} hai. Honi chahiye ${cut(g, 140)}.`);
          const nothing = val === 'undefined' ? [' Is a return missing?', ' Kya return likhna reh gaya?'] : val === 'NaN' ? [' NaN means: a calculation with something that is no number.', ' NaN matlab: aisi cheez se hisaab jo number nahi.'] : ['', ''];
          say(`${call} gives ${cut(shown(val), 140)}. It should give ${cut(g, 140)}.${nothing[0]}`, `${call} ${cut(shown(val), 140)} deta hai. Dena chahiye ${cut(g, 140)}.${nothing[1]}`);
        }
      }
      let k = got.length;
      const look1 = async (kind, a) => {
        if (kind === 'see') return look(a);
        if (kind === 'out') return (window.__csOut || []).join('\n');
        if (kind === 'log' && !a) { await wait(30); return (window.__csOut || []).join('\n'); }
        if (kind === 'log') { logs = []; const r = (0, eval)(`(async()=>{${a}\n})()`); await r; await wait(0); return logs.join('\n'); }
        const F = Function('$', '$$', 'see', 'wait', 'src', `return (async()=>(${a}\n))()`);
        return F(one, (s) => [...document.querySelectorAll(s)], look, wait, plain);
      };
      for (const [kind, a, b, c] of spec.do || []) {
        if (ACT[kind]) { await ACT[kind](a, b, c); if (DOES[kind]) now = [kind, a, b]; await wait(0); await wait(0); continue; }
        const run = async () => { try { return pack(await look1(kind, a)); } catch (e) { if (e && e.say) throw e; return `throws ${(e && e.name) || text(e)}${e && e.message && !want ? '' : ''}`; } };
        let val = await run(); got.push(val); const w = want && want[k]; k += 1;
        if (!want) continue;
        for (let i = 0; canon(val) !== canon(w) && kind !== 'log' && now && i < 12; i++) { await wait(40); val = await run(); }
        if (canon(val) === canon(w)) continue;
        const before = now ? [`After ${DOES[now[0]][0]} ${now[1]}${now[2] !== undefined && now[0] !== 'fire' ? ` (${cut(now[2], 30)})` : ''}: `, `${now[1]} ${DOES[now[0]][1]}${now[2] !== undefined && now[0] !== 'fire' ? ` (${cut(now[2], 30)})` : ''} ke baad: `] : ['', ''];
        const have = val === 'null' && kind === 'see' ? [`there is no ${a}`, `${a} nahi hai`] : null; const v = cut(shown(val), 160), g = cut(shown(w), 160);
        if (have) say(`${before[0]}${have[0]} on the page.`, `${before[1]}page par ${have[1]}.`);
        if (kind === 'see') say(`${before[0]}${a} shows ${v}. It should show ${g}.`, `${before[1]}${a} mein ${v} dikhta hai. Dikhna chahiye ${g}.`);
        if (kind === 'out') say(`Your program printed ${v === '""' ? 'nothing' : v}. It should print ${g}.`, `Tumhare program ne ${v === '""' ? 'kuch nahi' : v} print kiya. Print hona chahiye ${g}.`);
        if (kind === 'log' && !a) say(`Your program prints ${v || 'nothing'}. It should print ${g || 'nothing'}.`, `Tumhara program ${v || 'kuch nahi'} print karta hai. Print hona chahiye ${g || 'kuch nahi'}.`);
        else if (kind === 'log') say(`${before[0]}${cut(a, 100)} prints ${v || 'nothing'}. It should print ${g || 'nothing'}.`, `${before[1]}${cut(a, 100)} ${v || 'kuch nahi'} print karta hai. Print hona chahiye ${g || 'kuch nahi'}.`);
        const what = c ? null : cut(a, 130); const label = b && c ? [b, c] : null;
        if (label) say(before[0] + label[0], before[1] + label[1]);
        if (/^throws/.test(v)) say(`${before[0]}${what} ${v.replace('throws', 'stops with')}. It should be ${g}.`, `${before[1]}${what} mein ${v.slice(7)} aaya. Hona chahiye ${g}.`);
        say(`${before[0]}${what} is ${v}. It should be ${g}.`, `${before[1]}${what} abhi ${v} hai. Hona chahiye ${g}.`);
      }
      if (!want) throw { say: JSON.stringify(got) };
      return true;
    } finally { window.__csTap = back; }
  };
}

export const jsCheckLibrary = (code, hi) => `var jsx=(${install})(${hi},${JSON.stringify(code).replace(/</g, '\\u003c')});`;
