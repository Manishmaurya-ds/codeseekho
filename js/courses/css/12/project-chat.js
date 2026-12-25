export default {
  id: 'project-chat',
  title: { en: 'Project: a chat', hi: 'Project: chat' },
  blocks: [
    { en: 'Bubbles left and right, a bar on top, a field at the foot. Only Flex.', hi: 'Bubble left aur right, upar bar, neeche field. Sirf Flex.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `.chat`: a column, at most `380px` wide, `540px` high, ground `#ece7df`, corners `24px`, nothing sticks out, font `16px/1.4 system-ui`.', hi: '**Step 1.** `.chat`: column, zyada se zyada `380px`, `540px` ooncha, zameen `#ece7df`, kone `24px`, kuch bahar nahi, font `16px/1.4 system-ui`.' }, html: `<section class="chat">
  <header><img src="pics/ravi.svg" alt=""><b>Omar</b><small>is typing</small></header>
  <div class="talk">
    <p>Did you feed the cat?</p>
    <p class="me">Which cat?</p>
    <p>The one on your laptop.</p>
    <p class="me">Ah. That cat.</p>
  </div>
  <form><input aria-label="Message" placeholder="Message"><button>Send</button></form>
</section>`, starter: '/* Step 1: write here */', test: 'return sheet(".chat {\\n  display: flex;\\n  flex-direction: column;\\n  max-width: 380px;\\n  height: 540px;\\n  background: #ece7df;\\n  border-radius: 24px;\\n  overflow: hidden;\\n  font: 16px/1.4 system-ui;\\n}");', solution: `.chat {
  display: flex;
  flex-direction: column;
  max-width: 380px;
  height: 540px;
  background: #ece7df;
  border-radius: 24px;
  overflow: hidden;
  font: 16px/1.4 system-ui;
}` } },
    { exercise: { task: { en: '**Step 2.** The bar: a row, middle, `12px` apart, padding `12px 16px`, ground `#1f4d3f`, letters `white`; its picture `42px` wide and round.', hi: '**Step 2.** Bar: line, beech, `12px` doori, padding `12px 16px`, zameen `#1f4d3f`, akshar `white`; picture `42px`, gol.' }, html: `<section class="chat">
  <header><img src="pics/ravi.svg" alt=""><b>Omar</b><small>is typing</small></header>
  <div class="talk">
    <p>Did you feed the cat?</p>
    <p class="me">Which cat?</p>
    <p>The one on your laptop.</p>
    <p class="me">Ah. That cat.</p>
  </div>
  <form><input aria-label="Message" placeholder="Message"><button>Send</button></form>
</section>`, starter: `.chat {
  display: flex;
  flex-direction: column;
  max-width: 380px;
  height: 540px;
  background: #ece7df;
  border-radius: 24px;
  overflow: hidden;
  font: 16px/1.4 system-ui;
}
/* Step 2: write here */`, test: 'return sheet(".chat {\\n  display: flex;\\n  flex-direction: column;\\n  max-width: 380px;\\n  height: 540px;\\n  background: #ece7df;\\n  border-radius: 24px;\\n  overflow: hidden;\\n  font: 16px/1.4 system-ui;\\n}\\nheader {\\n  display: flex;\\n  align-items: center;\\n  gap: 12px;\\n  padding: 12px 16px;\\n  background: #1f4d3f;\\n  color: white;\\n}\\nheader img {\\n  width: 42px;\\n  border-radius: 50%;\\n}");', solution: `.chat {
  display: flex;
  flex-direction: column;
  max-width: 380px;
  height: 540px;
  background: #ece7df;
  border-radius: 24px;
  overflow: hidden;
  font: 16px/1.4 system-ui;
}
header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #1f4d3f;
  color: white;
}
header img {
  width: 42px;
  border-radius: 50%;
}` } },
    { exercise: { task: { en: '**Step 3.** `.talk` takes all the room that is left, is a column itself, `8px` apart, padding `16px`, and scrolls if needed.', hi: '**Step 3.** `.talk` bachi saari jagah, khud column, `8px` doori, padding `16px`, zaroorat par scroll.' }, html: `<section class="chat">
  <header><img src="pics/ravi.svg" alt=""><b>Omar</b><small>is typing</small></header>
  <div class="talk">
    <p>Did you feed the cat?</p>
    <p class="me">Which cat?</p>
    <p>The one on your laptop.</p>
    <p class="me">Ah. That cat.</p>
  </div>
  <form><input aria-label="Message" placeholder="Message"><button>Send</button></form>
</section>`, starter: `.chat {
  display: flex;
  flex-direction: column;
  max-width: 380px;
  height: 540px;
  background: #ece7df;
  border-radius: 24px;
  overflow: hidden;
  font: 16px/1.4 system-ui;
}
header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #1f4d3f;
  color: white;
}
header img {
  width: 42px;
  border-radius: 50%;
}
/* Step 3: write here */`, test: 'return sheet(".chat {\\n  display: flex;\\n  flex-direction: column;\\n  max-width: 380px;\\n  height: 540px;\\n  background: #ece7df;\\n  border-radius: 24px;\\n  overflow: hidden;\\n  font: 16px/1.4 system-ui;\\n}\\nheader {\\n  display: flex;\\n  align-items: center;\\n  gap: 12px;\\n  padding: 12px 16px;\\n  background: #1f4d3f;\\n  color: white;\\n}\\nheader img {\\n  width: 42px;\\n  border-radius: 50%;\\n}\\n.talk {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 8px;\\n  padding: 16px;\\n  overflow: auto;\\n}");', solution: `.chat {
  display: flex;
  flex-direction: column;
  max-width: 380px;
  height: 540px;
  background: #ece7df;
  border-radius: 24px;
  overflow: hidden;
  font: 16px/1.4 system-ui;
}
header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #1f4d3f;
  color: white;
}
header img {
  width: 42px;
  border-radius: 50%;
}
.talk {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  overflow: auto;
}` } },
    { exercise: { task: { en: '**Step 4.** The bubbles: no margin, padding `10px 16px`, at most `75%`, `white`, corners `18px`, at the left (`align-self: flex-start`). `.me`: at the right, ground `#cdeccd`.', hi: '**Step 4.** Bubble: bina margin, padding `10px 16px`, zyada se zyada `75%`, `white`, kone `18px`, left mein (`align-self: flex-start`). `.me`: right mein, zameen `#cdeccd`.' }, html: `<section class="chat">
  <header><img src="pics/ravi.svg" alt=""><b>Omar</b><small>is typing</small></header>
  <div class="talk">
    <p>Did you feed the cat?</p>
    <p class="me">Which cat?</p>
    <p>The one on your laptop.</p>
    <p class="me">Ah. That cat.</p>
  </div>
  <form><input aria-label="Message" placeholder="Message"><button>Send</button></form>
</section>`, starter: `.chat {
  display: flex;
  flex-direction: column;
  max-width: 380px;
  height: 540px;
  background: #ece7df;
  border-radius: 24px;
  overflow: hidden;
  font: 16px/1.4 system-ui;
}
header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #1f4d3f;
  color: white;
}
header img {
  width: 42px;
  border-radius: 50%;
}
.talk {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  overflow: auto;
}
/* Step 4: write here */`, test: 'return sheet(".chat {\\n  display: flex;\\n  flex-direction: column;\\n  max-width: 380px;\\n  height: 540px;\\n  background: #ece7df;\\n  border-radius: 24px;\\n  overflow: hidden;\\n  font: 16px/1.4 system-ui;\\n}\\nheader {\\n  display: flex;\\n  align-items: center;\\n  gap: 12px;\\n  padding: 12px 16px;\\n  background: #1f4d3f;\\n  color: white;\\n}\\nheader img {\\n  width: 42px;\\n  border-radius: 50%;\\n}\\n.talk {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 8px;\\n  padding: 16px;\\n  overflow: auto;\\n}\\n.talk p {\\n  margin: 0;\\n  padding: 10px 16px;\\n  max-width: 75%;\\n  background: white;\\n  border-radius: 18px;\\n  align-self: flex-start;\\n}\\n.talk .me {\\n  align-self: flex-end;\\n  background: #cdeccd;\\n}");', solution: `.chat {
  display: flex;
  flex-direction: column;
  max-width: 380px;
  height: 540px;
  background: #ece7df;
  border-radius: 24px;
  overflow: hidden;
  font: 16px/1.4 system-ui;
}
header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #1f4d3f;
  color: white;
}
header img {
  width: 42px;
  border-radius: 50%;
}
.talk {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  overflow: auto;
}
.talk p {
  margin: 0;
  padding: 10px 16px;
  max-width: 75%;
  background: white;
  border-radius: 18px;
  align-self: flex-start;
}
.talk .me {
  align-self: flex-end;
  background: #cdeccd;
}` } },
    { exercise: { task: { en: '**Step 5.** The form: a row, `8px` apart, padding `12px`; the field grows (`flex: 1`, `min-width: 0`), both have padding `12px 16px`, no border, corners `99px`, font `inherit`; the button is `#1f4d3f` with `white` letters.', hi: '**Step 5.** Form: line, `8px` doori, padding `12px`; field badhe (`flex: 1`, `min-width: 0`), dono par padding `12px 16px`, bina border, kone `99px`, font `inherit`; button `#1f4d3f`, akshar `white`.' }, html: `<section class="chat">
  <header><img src="pics/ravi.svg" alt=""><b>Omar</b><small>is typing</small></header>
  <div class="talk">
    <p>Did you feed the cat?</p>
    <p class="me">Which cat?</p>
    <p>The one on your laptop.</p>
    <p class="me">Ah. That cat.</p>
  </div>
  <form><input aria-label="Message" placeholder="Message"><button>Send</button></form>
</section>`, starter: `.chat {
  display: flex;
  flex-direction: column;
  max-width: 380px;
  height: 540px;
  background: #ece7df;
  border-radius: 24px;
  overflow: hidden;
  font: 16px/1.4 system-ui;
}
header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #1f4d3f;
  color: white;
}
header img {
  width: 42px;
  border-radius: 50%;
}
.talk {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  overflow: auto;
}
.talk p {
  margin: 0;
  padding: 10px 16px;
  max-width: 75%;
  background: white;
  border-radius: 18px;
  align-self: flex-start;
}
.talk .me {
  align-self: flex-end;
  background: #cdeccd;
}
/* Step 5: write here */`, test: 'return sheet(".chat {\\n  display: flex;\\n  flex-direction: column;\\n  max-width: 380px;\\n  height: 540px;\\n  background: #ece7df;\\n  border-radius: 24px;\\n  overflow: hidden;\\n  font: 16px/1.4 system-ui;\\n}\\nheader {\\n  display: flex;\\n  align-items: center;\\n  gap: 12px;\\n  padding: 12px 16px;\\n  background: #1f4d3f;\\n  color: white;\\n}\\nheader img {\\n  width: 42px;\\n  border-radius: 50%;\\n}\\n.talk {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 8px;\\n  padding: 16px;\\n  overflow: auto;\\n}\\n.talk p {\\n  margin: 0;\\n  padding: 10px 16px;\\n  max-width: 75%;\\n  background: white;\\n  border-radius: 18px;\\n  align-self: flex-start;\\n}\\n.talk .me {\\n  align-self: flex-end;\\n  background: #cdeccd;\\n}\\nform {\\n  display: flex;\\n  gap: 8px;\\n  padding: 12px;\\n}\\ninput {\\n  flex: 1;\\n  min-width: 0;\\n}\\ninput, button {\\n  padding: 12px 16px;\\n  border: 0;\\n  border-radius: 99px;\\n  font: inherit;\\n}\\nbutton {\\n  background: #1f4d3f;\\n  color: white;\\n}");', solution: `.chat {
  display: flex;
  flex-direction: column;
  max-width: 380px;
  height: 540px;
  background: #ece7df;
  border-radius: 24px;
  overflow: hidden;
  font: 16px/1.4 system-ui;
}
header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #1f4d3f;
  color: white;
}
header img {
  width: 42px;
  border-radius: 50%;
}
.talk {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  overflow: auto;
}
.talk p {
  margin: 0;
  padding: 10px 16px;
  max-width: 75%;
  background: white;
  border-radius: 18px;
  align-self: flex-start;
}
.talk .me {
  align-self: flex-end;
  background: #cdeccd;
}
form {
  display: flex;
  gap: 8px;
  padding: 12px;
}
input {
  flex: 1;
  min-width: 0;
}
input, button {
  padding: 12px 16px;
  border: 0;
  border-radius: 99px;
  font: inherit;
}
button {
  background: #1f4d3f;
  color: white;
}` } },
  ],
};
