export default {
  id: 'camera',
  title: { en: 'Camera, microphone and screen: photo booth and recorder', hi: 'Camera, microphone aur screen: photo booth aur recorder' },
  blocks: [
    { en: `One line asks for the camera: \`const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })\`. The visitor must agree, and the page must come over \`https\`.

What to do with the stream:

| Goal | Way |
|---|---|
| show it | \`video.srcObject = stream\` |
| take a photo | draw the \`video\` on a \`canvas\` |
| record | \`new MediaRecorder(stream)\` |
| record the screen | \`getDisplayMedia()\` instead of \`getUserMedia()\` (computers) |
| switch it off | \`stream.getTracks().forEach((t) => t.stop())\` |

**Press "New tab" above the preview** to try these pages: browsers give no camera to a page inside another page.`, hi: `Ek line camera maangti hai: \`const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })\`. Visitor ko haan karna hota hai, aur page \`https\` par ho.

Stream ke saath kya karein:

| Lakshya | Tarika |
|---|---|
| dikhao | \`video.srcObject = stream\` |
| photo lo | \`video\` ko \`canvas\` par banao |
| record karo | \`new MediaRecorder(stream)\` |
| screen record | \`getUserMedia()\` ki jagah \`getDisplayMedia()\` (computer) |
| band karo | \`stream.getTracks().forEach((t) => t.stop())\` |

Ye pages try karne ke liye **preview ke upar "Naya tab" dabao**: browser ek page ke andar ke page ko camera nahi dete.` },
    { title: { en: 'A photo booth with filters', hi: 'Filters wala photo booth' }, code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Photo booth</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; background: #16131f; color: white; text-align: center; }
    video { width: min(100%, 480px); aspect-ratio: 4 / 3; object-fit: cover; border-radius: 20px; background: #2a2536; transform: scaleX(-1); }
    button, select { font: inherit; padding: 14px 22px; margin: 8px 4px; border: 0; border-radius: 999px; }
    #shots { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; padding: 16px; }
    #shots img { width: 130px; border: 6px solid white; border-bottom-width: 24px; }
  </style>
</head>
<body>
  <h1>Smile</h1>
  <video id="view" autoplay playsinline muted></video>
  <p>
    <button id="start">Camera on</button>
    <select id="look" aria-label="Filter"><option value="none">Normal</option><option value="grayscale(1)">Black and white</option><option value="sepia(1)">Old photo</option><option value="hue-rotate(180deg)">Alien</option><option value="contrast(1.8) saturate(2)">Pop</option></select>
    <button id="snap">Photo</button>
  </p>
  <p id="note"></p>
  <div id="shots"></div>
  <script>
    start.onclick = async () => {
      try {
        view.srcObject = await navigator.mediaDevices.getUserMedia({ video: true });
      } catch (e) {
        note.textContent = 'No camera: ' + e.name;
      }
    };
    look.onchange = () => { view.style.filter = look.value; };
    snap.onclick = () => {
      const c = document.createElement('canvas');
      c.width = view.videoWidth;
      c.height = view.videoHeight;
      const pen = c.getContext('2d');
      pen.filter = look.value;
      pen.translate(c.width, 0);
      pen.scale(-1, 1);
      pen.drawImage(view, 0, 0);
      const img = new Image();
      img.src = c.toDataURL('image/jpeg');
      shots.prepend(img);
    };
  </script>
</body>
</html>` },
    { how: { en: `1. \`start\` asks for the camera. \`try … catch\` matters: the visitor may say no, or there is no camera.
2. The picture is turned with \`scaleX(-1)\`, so it behaves like a mirror.
3. \`snap\` makes a canvas as big as the film, sets the same filter, turns it the same way and draws one frame.
4. \`toDataURL\` changes the canvas into a picture address. Hold it on the phone to save it.`, hi: `1. \`start\` camera maangta hai. \`try … catch\` zaroori: visitor mana kar sakta hai, ya camera hi na ho.
2. Picture \`scaleX(-1)\` se ulti hai, taaki sheeshe jaisi lage.
3. \`snap\` film jitna bada canvas banata hai, wahi filter lagata hai, wahi ulta karta hai aur ek frame banata hai.
4. \`toDataURL\` canvas ko picture address bana deta hai. Phone par daba ke rakho to save ho jaati hai.` } },
    { title: { en: 'Record voice or film', hi: 'Awaaz ya film record karo' }, code: `<button id="rec">Record</button> <button id="end">Stop</button>
<audio id="play" controls></audio>
<script>
  let recorder, parts = [];
  rec.onclick = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recorder = new MediaRecorder(stream);
    parts = [];
    recorder.ondataavailable = (e) => parts.push(e.data);
    recorder.onstop = () => {
      play.src = URL.createObjectURL(new Blob(parts, { type: recorder.mimeType }));
      stream.getTracks().forEach((t) => t.stop());
    };
    recorder.start();
  };
  end.onclick = () => recorder.stop();
</script>`, run: false },
    { warn: { en: 'Show clearly when camera or microphone are on, and switch them off when they are not needed. Never record people without asking.', hi: 'Saaf dikhao ki camera ya microphone chalu hai, aur zaroorat na ho to band karo. Bina poochhe kisi ko record mat karo.' } },
    { quiz: [{ q: { en: '? The camera light stays on after the photo. What is missing?', hi: 'Photo ke baad bhi camera ki light jal rahi hai. Kya chhoota?' }, options: ['`video.pause()`', '`video.srcObject = stream`', '`stream.getTracks().forEach((t) => t.stop())`', '`canvas.toDataURL()`'], answer: 2, why: { en: 'Only stopping the tracks gives the camera back.', hi: 'Sirf tracks band karne se camera chhoot-ta hai.' } }] },
    { exercise: { task: { en: 'Show the camera: a click on `on` asks for video only and shows the stream in `v`.', hi: 'Camera dikhao: `on` par click sirf video maange aur stream `v` mein dikhaye.' }, starter: `<button id="on">Camera on</button>
<video id="v" autoplay playsinline></video>
<script>

</script>`, test: 'return ck([["src:/await\\\\s+navigator\\\\.mediaDevices\\\\.getUserMedia\\\\(\\\\s*\\\\{\\\\s*video:\\\\s*true\\\\s*\\\\}\\\\s*\\\\)|getUserMedia\\\\(\\\\s*\\\\{\\\\s*video:\\\\s*true\\\\s*\\\\}\\\\s*\\\\)\\\\s*\\\\.then/","Ask with await navigator.mediaDevices.getUserMedia({ video: true })","await navigator.mediaDevices.getUserMedia({ video: true }) se maango"],["src:/\\\\.srcObject\\\\s*=/","Put the stream into v.srcObject","Stream ko v.srcObject mein daalo"]]);', solution: `<button id="on">Camera on</button>
<video id="v" autoplay playsinline></video>
<script>
  on.onclick = async () => {
    v.srcObject = await navigator.mediaDevices.getUserMedia({ video: true });
  };
</script>` } },
    { exercise: { task: { en: 'Switch it off: `off(stream)` stops every track of the stream.', hi: 'Band karo: `off(stream)` stream ke har track ko stop kare.' }, starter: `<p>Camera off</p>
<script>
  function off(stream) {

  }
</script>`, test: 'return ck([["js:(() => { let n = 0; const t = { stop: () => n++ }; off({ getTracks: () => [t, t] }); return n === 2; })()","Every track needs stop().","Har track par stop() chalna chahiye."]]);', solution: `<p>Camera off</p>
<script>
  function off(stream) {
    stream.getTracks().forEach((track) => track.stop());
  }
</script>` } },
    { exercise: { task: { en: 'A photo from a film works without a camera too: a click on `snap` draws the current frame of `film` on the canvas `c`, 160 × 90 pixels.', hi: 'Film se photo bina camera bhi: `snap` par click `film` ka abhi ka frame canvas `c` par banaye, 160 × 90 pixel.' }, starter: `<video id="film" src="media/walk.mp4" muted controls width="300"></video>
<button id="snap">Photo</button>
<canvas id="c" width="160" height="90"></canvas>
<script>

</script>`, test: `return ck([["js:(() => { const pen = $('#c').getContext('2d'), old = pen.drawImage; let a; pen.drawImage = (...x) => { a = x; }; $('#snap').click(); delete pen.drawImage; return a && a[0] === $('#film') && a.slice(1).join() === '0,0,160,90'; })()","A click should call drawImage(film, 0, 0, 160, 90) on the canvas.","Click par canvas par drawImage(film, 0, 0, 160, 90) chale."]]);`, solution: `<video id="film" src="media/walk.mp4" muted controls width="300"></video>
<button id="snap">Photo</button>
<canvas id="c" width="160" height="90"></canvas>
<script>
  snap.onclick = () => {
    c.getContext('2d').drawImage(film, 0, 0, 160, 90);
  };
</script>` } },
  ],
};
