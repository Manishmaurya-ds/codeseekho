export default {
  id: 'practice-media',
  title: { en: 'Practice: media and embedding', hi: 'Practice: media aur embedding' },
  blocks: [
    { en: 'A solved task: "A silent film that starts by itself." Browsers allow `autoplay` only with `muted`, and iPhones want `playsinline`. Decoration needs no controls, but then it should also be hidden from the voice: `aria-hidden="true"`.', hi: 'Solve kiya task: "Bina awaaz film jo khud shuru ho." Browser `autoplay` sirf `muted` ke saath dete hain, iPhone `playsinline` chahta hai. Sajawat ko controls nahi chahiye, par awaaz se chhupao: `aria-hidden="true"`.' },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: '<video src="media/walk.mp4" width="320" autoplay muted loop playsinline aria-hidden="true"></video>' },
    { exercise: { task: { en: '`media/tune.ogg` with controls and preload only of the information (`metadata`).', hi: '`media/tune.ogg`, controls, sirf jaankari ka preload (`metadata`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003caudio src=\\"media/tune.ogg\\" controls preload=\\"metadata\\">\\u003c/audio>");', solution: '<audio src="media/tune.ogg" controls preload="metadata"></audio>' } },
    { exercise: { task: { en: 'Show only seconds 2 to 5 of the film: address `media/walk.mp4#t=2,5`, with controls.', hi: 'Film ke sirf 2 se 5 second: address `media/walk.mp4#t=2,5`, controls ke saath.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cvideo src=\\"media/walk.mp4#t=2,5\\" controls>\\u003c/video>");', solution: '<video src="media/walk.mp4#t=2,5" controls></video>' } },
    { exercise: { task: { en: 'Two subtitle languages: `media/walk-en.vtt` (`English`, on from the start) and `media/walk-hi.vtt` (`Hindi`) for `media/walk.mp4` with controls.', hi: 'Do subtitle bhashayein: `media/walk-en.vtt` (`English`, shuru se) aur `media/walk-hi.vtt` (`Hindi`), `media/walk.mp4`, controls.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cvideo src=\\"media/walk.mp4\\" controls>\\n  \\u003ctrack kind=\\"subtitles\\" src=\\"media/walk-en.vtt\\" srclang=\\"en\\" label=\\"English\\" default>\\n  \\u003ctrack kind=\\"subtitles\\" src=\\"media/walk-hi.vtt\\" srclang=\\"hi\\" label=\\"Hindi\\">\\n\\u003c/video>");', solution: `<video src="media/walk.mp4" controls>
  <track kind="subtitles" src="media/walk-en.vtt" srclang="en" label="English" default>
  <track kind="subtitles" src="media/walk-hi.vtt" srclang="hi" label="Hindi">
</video>` } },
    { exercise: { task: { en: 'A film with chapters: `track` of the kind `chapters`, `ch.vtt`, language `en`, in the video `media/walk.mp4` with controls.', hi: 'Chapters wali film: `chapters` kind ka `track`, `ch.vtt`, language `en`, video `media/walk.mp4`, controls.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cvideo src=\\"media/walk.mp4\\" controls>\\u003ctrack kind=\\"chapters\\" src=\\"ch.vtt\\" srclang=\\"en\\">\\u003c/video>");', solution: '<video src="media/walk.mp4" controls><track kind="chapters" src="ch.vtt" srclang="en"></video>' } },
    { exercise: { task: { en: 'Repair the player: no controls, the `source` tag is closed wrongly, the type is missing (`audio/mpeg`).', hi: 'Player theek karo: controls nahi, `source` galat band, type nahi (`audio/mpeg`).' }, starter: '<audio><source src="media/tune.mp3"></source></audio>', test: 'return same("\\u003caudio controls>\\u003csource src=\\"media/tune.mp3\\" type=\\"audio/mpeg\\">\\u003c/audio>");', solution: '<audio controls><source src="media/tune.mp3" type="audio/mpeg"></audio>' } },
    { exercise: { task: { en: 'Play and pause with one button: a click on `pp` plays `s` if it is paused, otherwise it pauses it.', hi: 'Ek button se play-pause: `pp` par click ruki `s` ko chalaye, warna roke.' }, starter: '<audio id="s" src="media/tune.mp3"></audio><button id="pp">Play / pause</button>', test: `return ck([["js:(() => { const e = $('#s'); let p = true; const log = []; Object.defineProperty(e, 'paused', { get: () => p, configurable: true }); e.play = () => { p = false; log.push('play'); return Promise.resolve(); }; e.pause = () => { p = true; log.push('pause'); }; $('#pp').click(); $('#pp').click(); $('#pp').click(); return log.join() === 'play,pause,play'; })()","Click, click, click: play, pause, play.","Click, click, click: play, pause, play."]]);`, solution: `<audio id="s" src="media/tune.mp3"></audio><button id="pp">Play / pause</button>
<script>
  pp.onclick = () => { if (s.paused) s.play(); else s.pause(); };
</script>` } },
    { exercise: { task: { en: 'Volume by slider: `v` from 0 to 1 in steps of 0.1 sets the `volume` of `s`.', hi: 'Slider se volume: `v` (0 se 1, step 0.1) `s` ka `volume` set kare.' }, starter: `<audio id="s" src="media/tune.mp3" controls></audio>
<input id="v" type="range" min="0" max="1" step="0.1" value="1" aria-label="Volume">`, test: `return ck([["js:($('#v').value = '0.3', $('#v').dispatchEvent(new Event('input', { bubbles: true })), Math.abs($('#s').volume - 0.3) \\u003c 0.01)","At 0.3 the volume should be 0.3.","0.3 par volume 0.3 ho."]]);`, solution: `<audio id="s" src="media/tune.mp3" controls></audio>
<input id="v" type="range" min="0" max="1" step="0.1" value="1" aria-label="Volume">
<script>
  v.oninput = () => { s.volume = v.value; };
</script>` } },
    { exercise: { task: { en: 'YouTube without cookies: video id `abc123xyz00` in `youtube-nocookie.com/embed/`, title `How to fly a kite`, full screen allowed, 560 × 315.', hi: 'Bina cookie YouTube: video id `abc123xyz00`, `youtube-nocookie.com/embed/`, title `How to fly a kite`, full screen, 560 × 315.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["iframe[title=\\"How to fly a kite\\"][width=\\"560\\"][height=\\"315\\"][allowfullscreen]",["js:/^https:\\\\/\\\\/www\\\\.youtube-nocookie\\\\.com\\\\/embed\\\\/abc123xyz00$/.test(doc.querySelector('iframe').getAttribute('src'))","The address: https://www.youtube-nocookie.com/embed/abc123xyz00","Address: https://www.youtube-nocookie.com/embed/abc123xyz00"]]);`, solution: '<iframe src="https://www.youtube-nocookie.com/embed/abc123xyz00" title="How to fly a kite" width="560" height="315" allowfullscreen></iframe>' } },
    { exercise: { task: { en: 'The same video repeats: add `loop=1` and `playlist` with the same id.', hi: 'Wahi video dohraye: `loop=1` aur `playlist` mein wahi id.' }, starter: '<iframe src="https://www.youtube.com/embed/abc123xyz00" title="Loop"></iframe>', test: 'return same("\\u003ciframe src=\\"https://www.youtube.com/embed/abc123xyz00?loop=1&amp;playlist=abc123xyz00\\" title=\\"Loop\\">\\u003c/iframe>");', solution: '<iframe src="https://www.youtube.com/embed/abc123xyz00?loop=1&amp;playlist=abc123xyz00" title="Loop"></iframe>' } },
    { exercise: { task: { en: 'A tiny page in a page: iframe `Note` with `srcdoc` `<p>Hello</p>`, 200 × 80.', hi: 'Page mein chhota page: iframe `Note`, `srcdoc` `<p>Hello</p>`, 200 × 80.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ciframe title=\\"Note\\" srcdoc=\\"\\u003cp>Hello\\u003c/p>\\" width=\\"200\\" height=\\"80\\">\\u003c/iframe>");', solution: '<iframe title="Note" srcdoc="<p>Hello</p>" width="200" height="80"></iframe>' } },
    { exercise: { task: { en: 'A film that keeps its shape: `video` 100% wide, `aspect-ratio: 16 / 9`, corners 16 pixels, background `black`.', hi: 'Aakaar rakhne wali film: `video` 100% chaudi, `aspect-ratio: 16 / 9`, kone 16 pixel, background `black`.' }, starter: `<style>

</style>
<video src="media/walk.mp4" controls></video>`, test: 'return same("\\u003cstyle>\\n  video { width: 100%; aspect-ratio: 16 / 9; border-radius: 16px; background: black; }\\n\\u003c/style>\\n\\u003cvideo src=\\"media/walk.mp4\\" controls>\\u003c/video>");', solution: `<style>
  video { width: 100%; aspect-ratio: 16 / 9; border-radius: 16px; background: black; }
</style>
<video src="media/walk.mp4" controls></video>` } },
    { exercise: { task: { en: 'Write the first two blocks of a subtitle file into a `pre`: first line `WEBVTT`, empty line, `00:00.000 --> 00:02.000`, `Hello`. Mind the `>`.', hi: 'Subtitle file ka shuru `pre` mein: pehli line `WEBVTT`, khaali line, `00:00.000 --> 00:02.000`, `Hello`. `>` ka dhyaan.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpre>WEBVTT\\n\\n00:00.000 --&gt; 00:02.000\\nHello\\u003c/pre>");', solution: `<pre>WEBVTT

00:00.000 --&gt; 00:02.000
Hello</pre>` } },
  ],
};
