export default {
  id: 'project-first-card',
  title: { en: 'Project: your first beautiful card', hi: 'Project: tumhara pehla sundar card' },
  blocks: [
    { en: 'You know enough to build something people like to look at. Every step is explained; words you do not know yet get their own chapter later. Look at the goal first.', hi: 'Itna aata hai ki kuch sundar bana sako. Har step samjhaya hai; jo shabd abhi nahi pata unka apna chapter baad mein. Pehle goal dekho.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** The card: `320px` wide, background `#fdf6ec`, letters `#3a2a1a`, and nothing may look out at the corners: `overflow: hidden`. The corners are round by `24px` (`border-radius`).', hi: '**Step 1.** Card: `320px` chauda, background `#fdf6ec`, akshar `#3a2a1a`, konon se kuch bahar na jhaanke: `overflow: hidden`. Kone `24px` gol (`border-radius`).' }, html: `<article class="card">
  <img src="photos/room.jpg" alt="Room with a view of the sea">
  <h2>Lighthouse Nine</h2>
  <p>One room, one hundred and four steps, and the best breakfast of the coast.</p>
  <button>Book a night</button>
</article>`, starter: '/* Step 1: write here */', test: 'return sheet(".card {\\n  width: 320px;\\n  background: #fdf6ec;\\n  color: #3a2a1a;\\n  border-radius: 24px;\\n  overflow: hidden;\\n}");', solution: `.card {
  width: 320px;
  background: #fdf6ec;
  color: #3a2a1a;
  border-radius: 24px;
  overflow: hidden;
}` } },
    { exercise: { task: { en: '**Step 2.** The picture: as wide as the card (`width: 100%`), `200px` high, cut and not pressed (`object-fit: cover`), without the small gap below it (`display: block`).', hi: '**Step 2.** Picture: card jitni chaudi (`width: 100%`), `200px` oonchi, kati hui, dabi hui nahi (`object-fit: cover`), neeche ki chhoti jagah ke bina (`display: block`).' }, html: `<article class="card">
  <img src="photos/room.jpg" alt="Room with a view of the sea">
  <h2>Lighthouse Nine</h2>
  <p>One room, one hundred and four steps, and the best breakfast of the coast.</p>
  <button>Book a night</button>
</article>`, starter: `.card {
  width: 320px;
  background: #fdf6ec;
  color: #3a2a1a;
  border-radius: 24px;
  overflow: hidden;
}
/* Step 2: write here */`, test: 'return sheet(".card {\\n  width: 320px;\\n  background: #fdf6ec;\\n  color: #3a2a1a;\\n  border-radius: 24px;\\n  overflow: hidden;\\n}\\n.card img {\\n  width: 100%;\\n  height: 200px;\\n  object-fit: cover;\\n  display: block;\\n}");', solution: `.card {
  width: 320px;
  background: #fdf6ec;
  color: #3a2a1a;
  border-radius: 24px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}` } },
    { exercise: { task: { en: '**Step 3.** Title and text get `24px` of air on the left and right: `margin-inline: 24px`.', hi: '**Step 3.** Title aur text ko left-right `24px` hawa: `margin-inline: 24px`.' }, html: `<article class="card">
  <img src="photos/room.jpg" alt="Room with a view of the sea">
  <h2>Lighthouse Nine</h2>
  <p>One room, one hundred and four steps, and the best breakfast of the coast.</p>
  <button>Book a night</button>
</article>`, starter: `.card {
  width: 320px;
  background: #fdf6ec;
  color: #3a2a1a;
  border-radius: 24px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}
/* Step 3: write here */`, test: 'return sheet(".card {\\n  width: 320px;\\n  background: #fdf6ec;\\n  color: #3a2a1a;\\n  border-radius: 24px;\\n  overflow: hidden;\\n}\\n.card img {\\n  width: 100%;\\n  height: 200px;\\n  object-fit: cover;\\n  display: block;\\n}\\n.card h2, .card p {\\n  margin-inline: 24px;\\n}");', solution: `.card {
  width: 320px;
  background: #fdf6ec;
  color: #3a2a1a;
  border-radius: 24px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}
.card h2, .card p {
  margin-inline: 24px;
}` } },
    { exercise: { task: { en: '**Step 4.** The button: margin `8px 24px 28px` (above, sides, below), padding `14px 28px`, no border (`border: 0`), corners `99px`, background `#b5542a`, letters `white`, font `inherit`.', hi: '**Step 4.** Button: margin `8px 24px 28px` (upar, side, neeche), padding `14px 28px`, bina border (`border: 0`), kone `99px`, background `#b5542a`, akshar `white`, font `inherit`.' }, html: `<article class="card">
  <img src="photos/room.jpg" alt="Room with a view of the sea">
  <h2>Lighthouse Nine</h2>
  <p>One room, one hundred and four steps, and the best breakfast of the coast.</p>
  <button>Book a night</button>
</article>`, starter: `.card {
  width: 320px;
  background: #fdf6ec;
  color: #3a2a1a;
  border-radius: 24px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}
.card h2, .card p {
  margin-inline: 24px;
}
/* Step 4: write here */`, test: 'return sheet(".card {\\n  width: 320px;\\n  background: #fdf6ec;\\n  color: #3a2a1a;\\n  border-radius: 24px;\\n  overflow: hidden;\\n}\\n.card img {\\n  width: 100%;\\n  height: 200px;\\n  object-fit: cover;\\n  display: block;\\n}\\n.card h2, .card p {\\n  margin-inline: 24px;\\n}\\n.card button {\\n  margin: 8px 24px 28px;\\n  padding: 14px 28px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #b5542a;\\n  color: white;\\n  font: inherit;\\n}");', solution: `.card {
  width: 320px;
  background: #fdf6ec;
  color: #3a2a1a;
  border-radius: 24px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}
.card h2, .card p {
  margin-inline: 24px;
}
.card button {
  margin: 8px 24px 28px;
  padding: 14px 28px;
  border: 0;
  border-radius: 99px;
  background: #b5542a;
  color: white;
  font: inherit;
}` } },
    { exercise: { task: { en: '**Step 5.** Under the mouse the button gets the background `#7c3516`.', hi: '**Step 5.** Mouse ke neeche button ka background `#7c3516`.' }, html: `<article class="card">
  <img src="photos/room.jpg" alt="Room with a view of the sea">
  <h2>Lighthouse Nine</h2>
  <p>One room, one hundred and four steps, and the best breakfast of the coast.</p>
  <button>Book a night</button>
</article>`, starter: `.card {
  width: 320px;
  background: #fdf6ec;
  color: #3a2a1a;
  border-radius: 24px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}
.card h2, .card p {
  margin-inline: 24px;
}
.card button {
  margin: 8px 24px 28px;
  padding: 14px 28px;
  border: 0;
  border-radius: 99px;
  background: #b5542a;
  color: white;
  font: inherit;
}
/* Step 5: write here */`, test: 'return sheet(".card {\\n  width: 320px;\\n  background: #fdf6ec;\\n  color: #3a2a1a;\\n  border-radius: 24px;\\n  overflow: hidden;\\n}\\n.card img {\\n  width: 100%;\\n  height: 200px;\\n  object-fit: cover;\\n  display: block;\\n}\\n.card h2, .card p {\\n  margin-inline: 24px;\\n}\\n.card button {\\n  margin: 8px 24px 28px;\\n  padding: 14px 28px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #b5542a;\\n  color: white;\\n  font: inherit;\\n}\\n.card button:hover {\\n  background: #7c3516;\\n}");', solution: `.card {
  width: 320px;
  background: #fdf6ec;
  color: #3a2a1a;
  border-radius: 24px;
  overflow: hidden;
}
.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}
.card h2, .card p {
  margin-inline: 24px;
}
.card button {
  margin: 8px 24px 28px;
  padding: 14px 28px;
  border: 0;
  border-radius: 99px;
  background: #b5542a;
  color: white;
  font: inherit;
}
.card button:hover {
  background: #7c3516;
}` } },
  ],
};
