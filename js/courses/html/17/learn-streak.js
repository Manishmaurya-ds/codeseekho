export default {
  id: 'learn-streak',
  title: { en: 'Unlock by date, streaks and badges', hi: 'Tareekh se khulna, streak aur badges' },
  blocks: [
    { en: `Three things bring people back every day: something new at a fixed hour, a chain they do not want to break, and small signs of honour.

**Which day is open?** Count the days from the start date. The trap is the time zone: \`new Date('2027-01-04')\` is midnight in London, not in India. Write the zone into the text: \`2027-01-04T06:00:00+05:30\`.

**The streak** is the number of days in a row, counted backwards from today. If today is not done yet, the chain is not broken, it just waits: count from yesterday.`, hi: `Teen cheezein logon ko roz wapas laati hain: tay samay par kuch naya, chain jo todna nahi chahte, aur chhote sammaan.

**Kaunsa din khula hai?** Shuru ki tareekh se din gino. Jaal hai time zone: \`new Date('2027-01-04')\` London ki aadhi raat hai, India ki nahi. Zone text mein likho: \`2027-01-04T06:00:00+05:30\`.

**Streak** lagataar dino ki ginti hai, aaj se peeche. Aaj abhi nahi kiya to chain tooti nahi, bas intezaar mein hai: kal se gino.` },
    { title: { en: 'The board of a learner', hi: 'Learner ka board' }, code: `<style>
  body { margin: 0; padding: 20px; background: #fbf7ef; color: #2a2521; font: 17px/1.6 Lora, Georgia, serif; }
  .me { max-width: 520px; margin: auto; padding: 24px; border: 1px solid #e6dcc8; border-radius: 20px; background: linear-gradient(135deg, #fffdf8, #f8efd9); }
  .big { font-size: 60px; line-height: 1; color: #a3472f; }
  .track { display: grid; grid-template-columns: repeat(20, 1fr); gap: 4px; margin-top: 20px; }
  .track i { aspect-ratio: 1; border-radius: 4px; border: 1px solid #ddceb0; }
  .track i.on { background: #a3472f; border-color: #a3472f; }
  .track i.now { box-shadow: 0 0 0 2px #c9a24b; }
</style>
<div class="me">
  <div class="big" id="streak"></div><p id="badge"></p>
  <div class="track" id="track"></div>
</div>
<script>
  const today = 14, done = [1, 2, 3, 5, 6, 8, 9, 10, 11, 12, 13];
  function count(done, today) {
    let n = done.includes(today) ? today : today - 1, days = 0;
    while (done.includes(n)) { days++; n--; }
    return days;
  }
  const badgeFor = (n) => (n >= 100 ? '👑 a hundred' : n >= 30 ? '🥇 thirty' : n >= 7 ? '🥈 seven' : n >= 3 ? '🥉 three' : 'Three days for the first badge');
  const s = count(done, today);
  streak.textContent = \`🔥 \${s} days\`;
  badge.textContent = badgeFor(s);
  track.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${done.includes(i + 1) ? 'on' : ''} \${i + 1 === today ? 'now' : ''}"></i>\`).join('');
</script>` },
    { how: { en: `1. Day 14 is not done yet, so the count starts at 13 and runs back to 8: six days.
2. The gap at 7 ends the chain, whatever came before.
3. The track is a grid of 100 small boxes. The class \`on\` fills them, \`now\` gives a golden ring.`, hi: `1. Din 14 abhi nahi hua, isliye ginti 13 se 8 tak peeche: chhah din.
2. 7 ki khaali jagah chain khatam karti hai, pehle jo bhi ho.
3. Track 100 chhote box ka grid hai. Class \`on\` bharti hai, \`now\` sunehra gola deti hai.` } },
    { exercise: { task: { en: '`openDay(start, now, max)`: `start` and `now` are times in milliseconds. In the first 24 hours day 1 is open, then day 2 and so on, never more than `max`, and before the start 0.', hi: '`openDay(start, now, max)`: `start` aur `now` millisecond mein samay. Pehle 24 ghante din 1 khula, phir din 2, waise hi, `max` se zyada nahi, shuru se pehle 0.' }, starter: `<p>Which day?</p>
<script>
  function openDay(start, now, max) {

  }
</script>`, test: 'return ck([["js:openDay(0, 0, 100) === 1 && openDay(0, 86399999, 100) === 1 && openDay(0, 86400000, 100) === 2","The first 24 hours are day 1, then day 2 begins.","Pehle 24 ghante din 1, phir din 2."],["js:openDay(1000, 999, 100) === 0 && openDay(0, 86400000 * 500, 100) === 100","Before the start 0, at the end never more than max.","Shuru se pehle 0, ant mein max se zyada nahi."]]);', solution: `<p>Which day?</p>
<script>
  function openDay(start, now, max) {
    if (now < start) return 0;
    return Math.min(max, Math.floor((now - start) / 86400000) + 1);
  }
</script>` } },
    { exercise: { task: { en: '`streak(done, today)`: days in a row up to today. When today is missing, count from yesterday.', hi: '`streak(done, today)`: aaj tak lagataar din. Aaj na ho to kal se gino.' }, starter: `<p>Do not break the chain</p>
<script>
  function streak(done, today) {

  }
</script>`, test: 'return ck([["js:streak([1, 2, 3], 3) === 3 && streak([1, 2, 3], 4) === 3","Up to today, or up to yesterday when today is still open.","Aaj tak, ya aaj baaki ho to kal tak."],["js:streak([1, 2, 3], 5) === 0 && streak([5, 1, 4], 5) === 2 && streak([], 1) === 0","A whole missed day breaks the chain. The order of the list does not matter.","Poora din chhoota to chain tooti. List ka kram farak nahi daalta."]]);', solution: `<p>Do not break the chain</p>
<script>
  function streak(done, today) {
    let n = done.includes(today) ? today : today - 1, days = 0;
    while (done.includes(n)) {
      days++;
      n--;
    }
    return days;
  }
</script>` } },
    { exercise: { task: { en: '`badge(n)`: `Crown` from 100, `Gold` from 30, `Silver` from 7, `Bronze` from 3, otherwise an empty text.', hi: '`badge(n)`: 100 se `Crown`, 30 se `Gold`, 7 se `Silver`, 3 se `Bronze`, warna khaali text.' }, starter: `<p>Honour</p>
<script>
  function badge(n) {

  }
</script>`, test: `return ck([["js:[2, 3, 6, 7, 29, 30, 99, 100].map(badge).join() === ',Bronze,Bronze,Silver,Silver,Gold,Gold,Crown'","Check the borders 3, 7, 30 and 100.","Seema 3, 7, 30 aur 100 dekho."]]);`, solution: `<p>Honour</p>
<script>
  function badge(n) {
    if (n >= 100) return 'Crown';
    if (n >= 30) return 'Gold';
    if (n >= 7) return 'Silver';
    if (n >= 3) return 'Bronze';
    return '';
  }
</script>` } },
    { exercise: { task: { en: 'The track: fill `#track` with 100 `i`. Those up to `7` have the class `on`.', hi: 'Track: `#track` mein 100 `i` bharo. `7` tak wale class `on`.' }, starter: `<div id="track"></div>
<script>
  const done = 7;

</script>`, test: `return ck([["js:$$('#track i').length === 100 && $$('#track i.on').length === 7 && $$('#track i')[6].className.trim() === 'on' && $$('#track i')[7].className.trim() === ''","100 boxes, the first 7 with the class on.","100 box, pehle 7 par class on."]]);`, solution: `<div id="track"></div>
<script>
  const done = 7;
  track.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < done ? 'on' : ''}"></i>\`).join('');
</script>` } },
  ],
};
