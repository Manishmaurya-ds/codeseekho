export default {
  id: 'audio-video',
  title: { en: 'Audio and video', hi: 'Audio aur video' },
  blocks: [
    { en: `\`<audio>\` and \`<video>\` play files without any extra program.

| Attribute | Effect |
|---|---|
| \`controls\` | buttons to play and pause |
| \`src\` | the file. Or several \`<source>\` inside |
| \`autoplay\` | start at once. Browsers allow it only together with \`muted\` |
| \`muted\`, \`loop\` | without sound, again and again |
| \`poster\` | picture before the video starts |
| \`width\`, \`height\` | size of the video |
| \`preload="none"\` | load only when somebody presses play |
| \`playsinline\` | don't jump to full screen on an iPhone |

Formats that work everywhere: **MP4** (H.264) for video, **MP3** for audio.

\`<track>\` adds subtitles from a \`.vtt\` file. They help deaf people, learners and everybody without headphones.`, hi: `\`<audio>\` aur \`<video>\` bina extra program ke files chalate hain.

| Attribute | Asar |
|---|---|
| \`controls\` | play aur pause ke buttons |
| \`src\` | file. Ya andar kai \`<source>\` |
| \`autoplay\` | turant shuru. Browser sirf \`muted\` ke saath allow karte hain |
| \`muted\`, \`loop\` | bina awaaz, baar-baar |
| \`poster\` | video se pehle ki picture |
| \`width\`, \`height\` | video ka size |
| \`preload="none"\` | play dabane par hi load |
| \`playsinline\` | iPhone par full screen mein na kude |

Har jagah chalne wale formats: video ke liye **MP4** (H.264), audio ke liye **MP3**.

\`<track>\` \`.vtt\` file se subtitles jodta hai. Ye behre logon, seekhne walon aur bina headphone walon ki madad karte hain.` },
    { title: { en: 'Sound and film', hi: 'Awaaz aur film' }, code: `<style> video { width: 100%; border-radius: 14px; } </style>
<p>A small tune:</p>
<audio controls>
  <source src="media/tune.ogg" type="audio/ogg">
  <source src="media/tune.mp3" type="audio/mpeg">
  Your browser can't play sound.
</audio>
<video controls poster="pics/hill-800.jpg" width="640" height="360">
  <source src="media/walk.mp4" type="video/mp4">
  <track kind="subtitles" src="media/walk-en.vtt" srclang="en" label="English" default>
  <track kind="subtitles" src="media/walk-hi.vtt" srclang="hi" label="Hindi">
</video>` },
    { how: { en: `1. The browser takes the first \`source\` it can play.
2. The text inside is shown only by browsers that don't know the element.
3. \`default\` switches the English subtitles on. The visitor can change them in the menu of the video.`, hi: `1. Browser pehla \`source\` leta hai jo chala sake.
2. Andar ka text sirf wahi browser dikhate hain jo element nahi jaante.
3. \`default\` English subtitles chalu karta hai. Visitor video menu mein badal sakta hai.` } },
    { title: { en: 'A subtitle file: walk-en.vtt', hi: 'Subtitle file: walk-en.vtt' }, code: `WEBVTT

00:00.000 --> 00:03.000
Good morning from the hills.

00:03.000 --> 00:07.000
The sun is up and the air is cold.`, run: false, lang: 'text' },
    { how: { en: 'The first line is always `WEBVTT`. Then come blocks: from when to when, and the text. An empty line stands between two blocks.', hi: 'Pehli line hamesha `WEBVTT`. Phir blocks: kab se kab tak, aur text. Do blocks ke beech khaali line.' } },
    { title: { en: 'A silent film as background, as on hotel sites', hi: 'Bina awaaz film background mein, hotel sites jaisa' }, code: `<style>
  .hero { position: relative; height: 260px; overflow: hidden; border-radius: 18px; }
  .hero video { width: 100%; height: 100%; object-fit: cover; }
  .hero h1 { position: absolute; inset: auto 0 20px; text-align: center; color: white; text-shadow: 0 2px 20px black; }
</style>
<div class="hero">
  <video src="media/walk.mp4" autoplay muted loop playsinline aria-hidden="true"></video>
  <h1>Hills are calling</h1>
</div>` },
    { how: { en: `1. \`autoplay\` works only because of \`muted\`.
2. The film is only decoration, so it has no controls and is hidden from screen readers.
3. \`position: absolute\` lays the heading over the film.`, hi: `1. \`autoplay\` sirf \`muted\` ki wajah se chalta hai.
2. Film sirf sajawat hai, isliye controls nahi aur screen reader se chhupi.
3. \`position: absolute\` heading ko film ke upar rakhta hai.` } },
    { quiz: [{ q: { en: '? A video should start by itself. What else is needed?', hi: 'Video khud shuru ho. Aur kya chahiye?' }, options: ['`controls`', '`muted`', '`poster`', '`loop`'], answer: 1, why: { en: 'Browsers block films that start with sound.', hi: 'Browser awaaz wali film ko khud shuru nahi hone dete.' } }, { q: { en: '? What is `poster`?', hi: '`poster` kya hai?' }, options: [{ en: 'The title', hi: 'Title' }, { en: 'The picture before the start', hi: 'Shuru se pehle ki picture' }, { en: 'An advert', hi: 'Ad' }, { en: 'The subtitle', hi: 'Subtitle' }], answer: 1, why: { en: 'Without it you often see a black box.', hi: 'Iske bina aksar kaala box dikhta hai.' } }] },
    { exercise: { task: { en: 'Write an audio player with controls for `media/bell.mp3`.', hi: '`media/bell.mp3` ka controls wala audio player likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003caudio src=\\"media/bell.mp3\\" controls>\\u003c/audio>");', solution: '<audio src="media/bell.mp3" controls></audio>' } },
    { exercise: { task: { en: 'Nobody can start this sound. Add what is missing.', hi: 'Is awaaz ko koi shuru nahi kar sakta. Jo nahi hai jodo.' }, starter: '<audio src="media/tune.mp3"></audio>', test: 'return same("\\u003caudio src=\\"media/tune.mp3\\" controls>\\u003c/audio>");', solution: '<audio src="media/tune.mp3" controls></audio>' } },
    { exercise: { task: { en: 'Write a video player for `media/walk.mp4` with controls, the poster `pics/hill-800.jpg` and the width `480`.', hi: '`media/walk.mp4` ka video player likho: controls, poster `pics/hill-800.jpg`, width `480`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cvideo src=\\"media/walk.mp4\\" controls poster=\\"pics/hill-800.jpg\\" width=\\"480\\">\\u003c/video>");', solution: '<video src="media/walk.mp4" controls poster="pics/hill-800.jpg" width="480"></video>' } },
    { exercise: { task: { en: 'Offer two formats: first `media/tune.ogg` (`audio/ogg`), then `media/tune.mp3` (`audio/mpeg`), with controls.', hi: 'Do formats do: pehle `media/tune.ogg` (`audio/ogg`), phir `media/tune.mp3` (`audio/mpeg`), controls ke saath.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003caudio controls>\\n  \\u003csource src=\\"media/tune.ogg\\" type=\\"audio/ogg\\">\\n  \\u003csource src=\\"media/tune.mp3\\" type=\\"audio/mpeg\\">\\n\\u003c/audio>");', solution: `<audio controls>
  <source src="media/tune.ogg" type="audio/ogg">
  <source src="media/tune.mp3" type="audio/mpeg">
</audio>` } },
    { exercise: { task: { en: 'Add Hindi subtitles: `media/walk-hi.vtt`, language `hi`, label `Hindi`, switched on from the start.', hi: 'Hindi subtitles jodo: `media/walk-hi.vtt`, language `hi`, label `Hindi`, shuru se chalu.' }, starter: `<video controls src="media/walk.mp4">
</video>`, test: 'return same("\\u003cvideo controls src=\\"media/walk.mp4\\">\\n  \\u003ctrack kind=\\"subtitles\\" src=\\"media/walk-hi.vtt\\" srclang=\\"hi\\" label=\\"Hindi\\" default>\\n\\u003c/video>");', solution: `<video controls src="media/walk.mp4">
  <track kind="subtitles" src="media/walk-hi.vtt" srclang="hi" label="Hindi" default>
</video>` } },
    { exercise: { task: { en: 'The background film does not start. Make it start by itself, silent, again and again, and inside the page on iPhones.', hi: 'Background film shuru nahi hoti. Khud shuru ho, bina awaaz, baar-baar, aur iPhone par page ke andar.' }, starter: '<video src="media/walk.mp4" autoplay></video>', test: 'return same("\\u003cvideo src=\\"media/walk.mp4\\" autoplay muted loop playsinline>\\u003c/video>");', solution: '<video src="media/walk.mp4" autoplay muted loop playsinline></video>' } },
    { exercise: { task: { en: `Don't load this long recording until somebody presses play.`, hi: 'Lambi recording tab tak load na karo jab tak koi play na dabaye.' }, starter: '<audio controls src="media/tune.mp3"></audio>', test: 'return same("\\u003caudio controls src=\\"media/tune.mp3\\" preload=\\"none\\">\\u003c/audio>");', solution: '<audio controls src="media/tune.mp3" preload="none"></audio>' } },
    { exercise: { task: { en: 'Let the button `Ring` play the sound with the id `bell` (`bell.play()`). The player itself has no controls.', hi: 'Button `Ring` id `bell` wali awaaz bajaye (`bell.play()`). Player par controls nahi.' }, starter: '<audio id="bell" src="media/bell.mp3"></audio>', test: 'return same("\\u003caudio id=\\"bell\\" src=\\"media/bell.mp3\\">\\u003c/audio>\\n\\u003cbutton onclick=\\"bell.play()\\">Ring\\u003c/button>");', solution: `<audio id="bell" src="media/bell.mp3"></audio>
<button onclick="bell.play()">Ring</button>` } },
  ],
};
