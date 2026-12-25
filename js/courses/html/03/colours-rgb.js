export default {
  id: 'colours-rgb',
  title: { en: 'Colours: names and RGB', hi: 'Rang: naam aur RGB' },
  blocks: [
    { en: `HTML knows about 140 **colour names**: \`red\`, \`tomato\`, \`skyblue\`, \`gold\`, \`navy\` … Names are handy, but a design needs exact colours.

A screen makes every colour from three lamps: **red, green and blue**. Each lamp goes from 0 (off) to 255 (full).

\`rgb(255, 0, 0)\` is pure red. \`rgb(0, 0, 0)\` is black: all off. \`rgb(255, 255, 255)\` is white: all on.`, hi: `HTML ko lagbhag 140 **rangon ke naam** aate hain: \`red\`, \`tomato\`, \`skyblue\`, \`gold\`, \`navy\` … Naam aasaan hain, par design ko exact rang chahiye.

Screen har rang teen batti se banati hai: **red, green aur blue**. Har batti 0 (band) se 255 (poori) tak.

\`rgb(255, 0, 0)\` shuddh laal. \`rgb(0, 0, 0)\` kaala: sab band. \`rgb(255, 255, 255)\` safed: sab chalu.` },
    { title: { en: 'Mixing light', hi: 'Roshni milana' }, code: `<p style="background: rgb(255, 0, 0); color: white">rgb(255, 0, 0) red</p>
<p style="background: rgb(255, 255, 0)">rgb(255, 255, 0) red + green = yellow</p>
<p style="background: rgb(0, 255, 255)">rgb(0, 255, 255) green + blue = cyan</p>
<p style="background: rgb(255, 0, 255)">rgb(255, 0, 255) red + blue = magenta</p>
<p style="background: rgb(128, 128, 128)">rgb(128, 128, 128) all half = grey</p>
<p style="background: rgb(255, 153, 51)">rgb(255, 153, 51) saffron</p>` },
    { how: { en: `1. Red and green light together give yellow. This is different from paint!
2. Three equal numbers always give a grey: small numbers a dark one, big numbers a light one.
3. \`background\` is the short form for \`background-color\`.`, hi: `1. Laal aur hari roshni milkar peela banati hai. Paint se alag!
2. Teen barabar numbers hamesha grey dete hain: chhote number dark, bade light.
3. \`background\` \`background-color\` ka short form hai.` } },
    { title: { en: 'Colour mixer: move the sliders', hi: 'Colour mixer: sliders hilao' }, code: `<div id="box" style="height: 120px; border-radius: 12px"></div>
<p><b id="code"></b></p>
<label>Red <input type="range" id="r" max="255" value="240"></label><br>
<label>Green <input type="range" id="g" max="255" value="120"></label><br>
<label>Blue <input type="range" id="b" max="255" value="60"></label>
<script>
  function mix() {
    const color = \`rgb(\${r.value}, \${g.value}, \${b.value})\`;
    box.style.background = color;
    code.textContent = color;
  }
  r.oninput = g.oninput = b.oninput = mix;
  mix();
</script>` },
    { how: { en: `1. Three sliders give numbers from 0 to 255.
2. The script (you learn this later) puts them into \`rgb(…)\` and paints the box.
3. Try to make your favourite colour and note its numbers.`, hi: `1. Teen sliders 0 se 255 tak number dete hain.
2. Script (baad mein seekhoge) unhe \`rgb(…)\` mein daalkar box rangti hai.
3. Apna pasandida rang banao aur uske numbers likh lo.` } },
    { quiz: [{ q: { en: '? Which colour is `rgb(0, 0, 255)`?', hi: '`rgb(0, 0, 255)` kaunsa rang hai?' }, options: [{ en: 'Red', hi: 'Laal' }, { en: 'Green', hi: 'Hara' }, { en: 'Blue', hi: 'Neela' }, { en: 'Black', hi: 'Kaala' }], answer: 2, why: { en: 'Only the third lamp is on.', hi: 'Sirf teesri batti jali hai.' } }, { q: { en: '? Which one is a light grey?', hi: 'Halka grey kaunsa hai?' }, options: ['`rgb(20, 20, 20)`', '`rgb(220, 220, 220)`', '`rgb(220, 0, 0)`', '`rgb(0, 220, 220)`'], answer: 1, why: { en: 'Equal numbers give grey, big numbers give a light one.', hi: 'Barabar number grey dete hain, bade number halka.' } }, { q: { en: '? What is red + green light?', hi: 'Laal + hari roshni?' }, options: [{ en: 'Brown', hi: 'Bhoora' }, { en: 'Yellow', hi: 'Peela' }, { en: 'Purple', hi: 'Baingani' }, { en: 'White', hi: 'Safed' }], answer: 1, why: { en: '`rgb(255, 255, 0)` is yellow.', hi: '`rgb(255, 255, 0)` peela hai.' } }] },
    { exercise: { task: { en: 'Give the paragraph `Sky` the background `skyblue`.', hi: 'Paragraph `Sky` ko background `skyblue` do.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"background-color: skyblue\\">Sky\\u003c/p>");', solution: '<p style="background-color: skyblue">Sky</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Leaf` in pure green light: use `rgb` with only the second lamp full.', hi: 'Paragraph `Leaf` shuddh hari roshni mein likho: `rgb` mein sirf doosri batti poori.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"color: rgb(0, 255, 0)\\">Leaf\\u003c/p>");', solution: '<p style="color: rgb(0, 255, 0)">Leaf</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Coal` with a black background and white text. Use `rgb` for both.', hi: 'Paragraph `Coal` kaale background aur safed text ke saath likho. Dono `rgb` se.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"background-color: rgb(0, 0, 0); color: rgb(255, 255, 255)\\">Coal\\u003c/p>");', solution: '<p style="background-color: rgb(0, 0, 0); color: rgb(255, 255, 255)">Coal</p>' } },
    { exercise: { task: { en: 'Give the paragraph `Lemon` a yellow background by mixing red and green light at full power.', hi: 'Paragraph `Lemon` ko peela background do: laal aur hari roshni poori taakat se milao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"background-color: rgb(255, 255, 0)\\">Lemon\\u003c/p>");', solution: '<p style="background-color: rgb(255, 255, 0)">Lemon</p>' } },
    { exercise: { task: { en: 'Make three greys: paragraphs `Dark`, `Middle`, `Light` with backgrounds where all lamps have 50, 128 and 220. `Dark` also has white text.', hi: 'Teen grey banao: paragraph `Dark`, `Middle`, `Light` jinke background mein saari batti 50, 128 aur 220 hon. `Dark` ka text safed ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"background-color: rgb(50, 50, 50); color: white\\">Dark\\u003c/p>\\n\\u003cp style=\\"background-color: rgb(128, 128, 128)\\">Middle\\u003c/p>\\n\\u003cp style=\\"background-color: rgb(220, 220, 220)\\">Light\\u003c/p>");', solution: `<p style="background-color: rgb(50, 50, 50); color: white">Dark</p>
<p style="background-color: rgb(128, 128, 128)">Middle</p>
<p style="background-color: rgb(220, 220, 220)">Light</p>` } },
    { exercise: { task: { en: 'The colour does not work: a number is too big and a bracket is missing. It should be full red, 99 green, 71 blue.', hi: 'Rang nahi chalta: ek number bahut bada hai aur bracket nahi hai. Poora red, 99 green, 71 blue chahiye.' }, starter: '<h1 style="color: rgb(300, 99, 71">Tomato soup</h1>', test: 'return same("\\u003ch1 style=\\"color: rgb(255, 99, 71)\\">Tomato soup\\u003c/h1>") && ck([["!src:/300/","A lamp goes only up to 255.","Batti sirf 255 tak jaati hai."]]);', solution: '<h1 style="color: rgb(255, 99, 71)">Tomato soup</h1>' } },
    { exercise: { task: { en: 'Style the three classes with `rgb`: `.r` full red, `.g` full green, `.b` full blue text.', hi: 'Teeno classes ko `rgb` se style do: `.r` poora laal, `.g` poora hara, `.b` poora neela text.' }, starter: `<style>

</style>
<p class="r">Red</p>
<p class="g">Green</p>
<p class="b">Blue</p>`, test: 'return same("\\u003cstyle>\\n  .r { color: rgb(255, 0, 0); }\\n  .g { color: rgb(0, 255, 0); }\\n  .b { color: rgb(0, 0, 255); }\\n\\u003c/style>\\n\\u003cp class=\\"r\\">Red\\u003c/p>\\n\\u003cp class=\\"g\\">Green\\u003c/p>\\n\\u003cp class=\\"b\\">Blue\\u003c/p>");', solution: `<style>
  .r { color: rgb(255, 0, 0); }
  .g { color: rgb(0, 255, 0); }
  .b { color: rgb(0, 0, 255); }
</style>
<p class="r">Red</p>
<p class="g">Green</p>
<p class="b">Blue</p>` } },
    { exercise: { task: { en: 'Write a poster: `h1` `Mela` in `gold` on a background with 75 red, 0 green, 130 blue, centred.', hi: 'Poster likho: `h1` `Mela`, rang `gold`, background 75 red, 0 green, 130 blue, beech mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1 style=\\"color: gold; background-color: rgb(75, 0, 130); text-align: center\\">Mela\\u003c/h1>");', solution: '<h1 style="color: gold; background-color: rgb(75, 0, 130); text-align: center">Mela</h1>' } },
  ],
};
