export default {
  id: 'js-br-live',
  title: { en: 'Live: WebSocket, server-sent events, polling', hi: 'Live: WebSocket, server-sent events, polling' },
  blocks: [
    { en: `How does a chat get new messages?

| | Direction | For |
|---|---|---|
| **Polling** | ask every few seconds | simple, rarely changing things |
| **Server-sent events** (\`EventSource\`) | server → browser | live prices, news, progress; connects again by itself |
| **WebSocket** | both directions, always open | chat, games, working together |
| **WebRTC** | browser ↔ browser | video calls, sending files directly |

\`\`\`
const socket = new WebSocket('wss://practice/chat');
socket.addEventListener('open', () => socket.send('Hello'));
socket.addEventListener('message', (e) => console.log(e.data));
socket.addEventListener('close', () => { /* connect again after a while */ });
\`\`\`

You always send text (usually JSON) or binary data.`, hi: `Chat ko naye messages kaise milte hain?

| | Disha | Kiske liye |
|---|---|---|
| **Polling** | har kuch second poocho | simple, kam badalne wali cheezein |
| **Server-sent events** (\`EventSource\`) | server → browser | live prices, news, progress; khud dobara judta hai |
| **WebSocket** | dono disha, hamesha khula | chat, games, saath kaam |
| **WebRTC** | browser ↔ browser | video calls, seedhe files |

\`\`\`
const socket = new WebSocket('wss://practice/chat');
socket.addEventListener('open', () => socket.send('Hello'));
socket.addEventListener('message', (e) => console.log(e.data));
socket.addEventListener('close', () => { /* thodi der baad phir judo */ });
\`\`\`

Hamesha text (aksar JSON) ya binary data bheja jaata hai.` },
    { title: { en: 'A chat with the practice server', hi: 'Practice server ke saath chat' }, code: `const socket = new WebSocket('wss://practice/chat');
const add = (text, who) => {
  const p = document.createElement('p');
  p.textContent = text;
  p.className = who;
  document.querySelector('#chat').append(p);
};
socket.addEventListener('open', () => add('connected', ''));
socket.addEventListener('message', (e) => add(e.data, ''));
document.querySelector('#f').addEventListener('submit', (e) => {
  e.preventDefault();
  const m = document.querySelector('#m');
  add(m.value, 'me');
  socket.send(m.value);
  m.value = '';
});`, html: `<style data-cs>
@layer base {
  #chat { min-height: 90px; padding: 12px; border-radius: 14px; background: #ece5dd; } #chat p { width: fit-content; margin: 4px 0; padding: 6px 12px; border-radius: 12px; background: white; }
  #chat p.me { margin-left: auto; background: #d9fdd3; } form { display: flex; gap: 8px; margin-top: 8px; } input { flex: 1; padding: 10px; border: 1px solid #bbb; border-radius: 20px; font: inherit; }
}
</style>
<div id="chat"></div><form id="f"><input id="m" placeholder="Message"><button>Send</button></form><p id="price">–</p>` },
    { exercise: { task: { en: 'Write `ask(text)`: opens a WebSocket to `wss://practice/x`, sends the text, gives the first answer as a promise and closes the connection.', hi: '`ask(text)` likho: `wss://practice/x` par WebSocket, text bheje, pehla jawab promise mein de aur connection band kare.' }, html: `<style data-cs>
@layer base {
  #chat { min-height: 90px; padding: 12px; border-radius: 14px; background: #ece5dd; } #chat p { width: fit-content; margin: 4px 0; padding: 6px 12px; border-radius: 12px; background: white; }
  #chat p.me { margin-left: auto; background: #d9fdd3; } form { display: flex; gap: 8px; margin-top: 8px; } input { flex: 1; padding: 10px; border: 1px solid #bbb; border-radius: 20px; font: inherit; }
}
</style>
<div id="chat"></div><form id="f"><input id="m" placeholder="Message"><button>Send</button></form><p id="price">–</p>`, starter: '', solution: `function ask(text) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket('wss://practice/x');
    socket.addEventListener('open', () => socket.send(text));
    socket.addEventListener('message', (e) => {
      socket.close();
      resolve(e.data);
    });
    socket.addEventListener('error', reject);
  });
}`, test: `return jsx({"do":[["x","ask('hello')"],["x","ask('123')"]]},["\\"echo: hello\\"","\\"{\\\\\\"type\\\\\\":\\\\\\"echo\\\\\\",\\\\\\"data\\\\\\":123}\\""]);` } },
    { exercise: { task: { en: 'Show the live price: an `EventSource` on `/api/prices` sends JSON `{ n, price }`. `#price` shows `₹` and the price; after the third message close the source.', hi: 'Live price dikhao: `/api/prices` par `EventSource` JSON `{ n, price }` bhejta hai. `#price` mein `₹` aur price; teesre message ke baad band karo.' }, html: `<style data-cs>
@layer base {
  #chat { min-height: 90px; padding: 12px; border-radius: 14px; background: #ece5dd; } #chat p { width: fit-content; margin: 4px 0; padding: 6px 12px; border-radius: 12px; background: white; }
  #chat p.me { margin-left: auto; background: #d9fdd3; } form { display: flex; gap: 8px; margin-top: 8px; } input { flex: 1; padding: 10px; border: 1px solid #bbb; border-radius: 20px; font: inherit; }
}
</style>
<div id="chat"></div><form id="f"><input id="m" placeholder="Message"><button>Send</button></form><p id="price">–</p>`, starter: '', solution: `const source = new EventSource('/api/prices');
source.addEventListener('message', (e) => {
  const { n, price } = JSON.parse(e.data);
  document.querySelector('#price').textContent = \`₹\${price}\`;
  if (n === 3) source.close();
});`, test: `return jsx({"do":[["wait","900"],["x","/^₹\\\\d+/.test(document.querySelector('#price').textContent)"],["x","source.readyState"]]},["true","2"]);` } },
    { exercise: { task: { en: `Write the function \`backoff\`. How long to wait before the n-th new connection (0, 1, 2 …): 1, 2, 4, 8 … seconds, at most 30.

- \`backoff(0)\` → \`1\`
- \`backoff(3)\` → \`8\``, hi: `Function \`backoff\` likho. n-vi baar judne se pehle kitna ruke (0, 1, 2 …): 1, 2, 4, 8 … second, zyada se zyada 30.

- \`backoff(0)\` → \`1\`
- \`backoff(3)\` → \`8\`` }, html: `<style data-cs>
@layer base {
  #chat { min-height: 90px; padding: 12px; border-radius: 14px; background: #ece5dd; } #chat p { width: fit-content; margin: 4px 0; padding: 6px 12px; border-radius: 12px; background: white; }
  #chat p.me { margin-left: auto; background: #d9fdd3; } form { display: flex; gap: 8px; margin-top: 8px; } input { flex: 1; padding: 10px; border: 1px solid #bbb; border-radius: 20px; font: inherit; }
}
</style>
<div id="chat"></div><form id="f"><input id="m" placeholder="Message"><button>Send</button></form><p id="price">–</p>`, starter: `function backoff(n) {
  
}`, solution: `function backoff(n) {
  return Math.min(30, 2 ** n);
}`, test: 'return jsx({"f":"backoff","args":["0","3","10"]},["1","8","30"]);' } },
    { exercise: { task: { en: `Write the function \`mergeMessages\`. Put new chat messages into the known ones: no \`id\` twice, sorted by \`time\`.

- \`mergeMessages([{ id: 1, time: 5 }], [{ id: 2, time: 3 }, { id: 1, time: 5 }])\` → \`[{ id: 2, time: 3 }, { id: 1, time: 5 }]\`
- \`mergeMessages([], [{ id: 9, time: 1 }])\` → \`[{ id: 9, time: 1 }]\``, hi: `Function \`mergeMessages\` likho. Naye chat messages purane mein milao: koi \`id\` do baar nahi, \`time\` se sorted.

- \`mergeMessages([{ id: 1, time: 5 }], [{ id: 2, time: 3 }, { id: 1, time: 5 }])\` → \`[{ id: 2, time: 3 }, { id: 1, time: 5 }]\`
- \`mergeMessages([], [{ id: 9, time: 1 }])\` → \`[{ id: 9, time: 1 }]\`` }, html: `<style data-cs>
@layer base {
  #chat { min-height: 90px; padding: 12px; border-radius: 14px; background: #ece5dd; } #chat p { width: fit-content; margin: 4px 0; padding: 6px 12px; border-radius: 12px; background: white; }
  #chat p.me { margin-left: auto; background: #d9fdd3; } form { display: flex; gap: 8px; margin-top: 8px; } input { flex: 1; padding: 10px; border: 1px solid #bbb; border-radius: 20px; font: inherit; }
}
</style>
<div id="chat"></div><form id="f"><input id="m" placeholder="Message"><button>Send</button></form><p id="price">–</p>`, starter: `function mergeMessages(old, fresh) {
  
}`, solution: `function mergeMessages(old, fresh) {
  return [
    ...new Map([...old, ...fresh].map((m) => [m.id, m])).values(),
  ].sort((a, b) => a.time - b.time);
}`, test: 'return jsx({"f":"mergeMessages","args":["[{ id: 1, time: 5 }], [{ id: 2, time: 3 }, { id: 1, time: 5 }]","[], [{ id: 9, time: 1 }]"]},["[{ id: 2, time: 3 }, { id: 1, time: 5 }]","[{ id: 9, time: 1 }]"]);' } },
    { quiz: [{ q: { en: 'A page shows cricket scores and never sends anything. What fits best?', hi: 'Page sirf cricket score dikhata hai, kuch bhejta nahi. Kya sahi?' }, options: ['Server-sent events', 'WebRTC', { en: 'A page reload every second', hi: 'Har second reload' }], answer: 0, why: { en: 'One direction, connects again by itself, plain HTTP.', hi: 'Ek disha, khud dobara judta, seedha HTTP.' } }] },
  ],
};
