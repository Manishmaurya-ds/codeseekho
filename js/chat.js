// "Ask a doubt": a chat sheet that sends the question, the lesson and the learner's latest code to our small chat
// server (server/), which asks Gemini and keeps the API key secret.
import { CONFIG } from './config.js';
import { icon } from './icons.js';
import { getLang, t } from './i18n.js';
import { md } from './md.js';
import { $, h } from './ui.js';

let context = {};
const history = [];
let sheet = null;

export function setChatContext(ctx) { context = ctx || {}; }

function lastCode() {
  const ta = document.activeElement?.classList?.contains('ed-ta') ? document.activeElement : lastFocused;
  if (!ta) return null;
  const ed = ta.closest('.ed');
  return { lang: ed?.dataset.lang, code: ta.value.slice(0, 4000) };
}
let lastFocused = null;
document.addEventListener('focusin', (e) => { if (e.target.classList?.contains('ed-ta')) lastFocused = e.target; });

function addMsg(role, html) {
  const log = $('.chat-log', sheet);
  const m = h(`<div class="msg ${role}"><div class="bubble">${html}</div></div>`);
  log.append(m);
  log.scrollTop = log.scrollHeight;
  return m;
}

function open() {
  if (!sheet) build();
  sheet.hidden = false;
  requestAnimationFrame(() => sheet.classList.add('open'));
  $('.chat-in', sheet).focus();
}
function close() {
  sheet.classList.remove('open');
  setTimeout(() => { sheet.hidden = true; }, 220);
  $('#chatFab').focus();
}

function build() {
  sheet = h(`<div class="chat" role="dialog" aria-modal="true" aria-labelledby="chatTitle" hidden>
    <div class="chat-backdrop"></div>
    <div class="chat-panel">
      <header><h2 id="chatTitle">${icon('message-chatbot')}${t('askDoubt')}</h2>
        <button type="button" class="icon-btn chat-close" aria-label="Close">${icon('x')}</button></header>
      <div class="chat-log" aria-live="polite"></div>
      <form class="chat-form">
        <textarea class="chat-in" rows="1" placeholder="${t('chatPlaceholder')}" aria-label="${t('chatPlaceholder')}"></textarea>
        <button class="btn primary chat-send" aria-label="Send">${icon('send')}</button>
      </form>
      <p class="chat-note">${getLang() === 'hi' ? 'AI se jawab aata hai, galti ho sakti hai. Apni personal jaankari mat likho.' : 'Answers come from AI and can be wrong. Don’t share personal details.'}</p>
    </div></div>`);
  document.body.append(sheet);
  $('.chat-backdrop', sheet).addEventListener('click', close);
  $('.chat-close', sheet).addEventListener('click', close);
  sheet.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  const input = $('.chat-in', sheet);
  input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = `${Math.min(input.scrollHeight, 140)}px`; });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('.chat-form', sheet).requestSubmit(); } });
  addMsg('bot', md(getLang() === 'hi'
    ? 'Namaste! Code ya lesson se juda koi bhi doubt poochho. Agar aapne editor mein code likha hai, to main use bhi dekh lunga.'
    : 'Hi! Ask anything about the lesson or your code. If you have written code in an editor, I can see that too.'));
  if (!CONFIG.chatApi) addMsg('bot', md(t('chatSoon')));
  $('.chat-form', sheet).addEventListener('submit', async (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    input.style.height = 'auto';
    addMsg('me', md(q));
    if (!CONFIG.chatApi) { addMsg('bot', md(t('chatSoon'))); return; }
    const wait = addMsg('bot typing', '<span></span><span></span><span></span>');
    try {
      const res = await fetch(CONFIG.chatApi, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, ...context, code: lastCode(), lang: getLang(), history: history.slice(-6) }),
      });
      const data = await res.json().catch(() => ({}));
      wait.remove();
      if (!res.ok) { addMsg('bot err', md(data.message || 'The doubt chat is not answering right now. Please try again in a minute.')); return; }
      history.push({ q, a: data.answer });
      addMsg('bot', md(data.answer || ''));
    } catch {
      wait.remove();
      addMsg('bot err', md(getLang() === 'hi' ? 'Internet check karo aur dobara bhejo.' : 'Check your internet connection and send it again.'));
    }
  });
}

export function mountChat() {
  const fab = h(`<button type="button" id="chatFab" class="chat-fab" aria-haspopup="dialog">${icon('message-chatbot')}<span>${t('askDoubt')}</span></button>`);
  fab.addEventListener('click', open);
  document.body.append(fab);
}
