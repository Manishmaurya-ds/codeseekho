export default {
  id: 'js-rare-gpu',
  title: { en: 'WebGL and WebGPU: the graphics card itself', hi: 'WebGL aur WebGPU: graphics card khud' },
  blocks: [
    { en: `A 2D canvas draws one thing after the other. The graphics card has thousands of small calculators and draws millions of points **at the same time**. You give it two small programs (*shaders*, in the language GLSL): the first calculates where each corner is, the second which colour each pixel gets. All 3D games in the browser, maps and data views with a million points work like this. Libraries such as three.js write the shaders for you; whoever has seen one shader understands what they do.

| | WebGL 2 | WebGPU |
|---|---|---|
| Runs in | every browser | new browsers |
| Language of the shaders | GLSL | WGSL |
| Good for | pictures, 3D | the same, and calculating (AI in the browser) |
| Start | \`canvas.getContext('webgl2')\` | \`await navigator.gpu.requestAdapter()\` |`, hi: `2D canvas ek ke baad ek cheez draw karta hai. Graphics card mein hazaaron chhote calculators, lakhon points **ek saath**. Tum use do chhote programs dete ho (*shaders*, language GLSL): pehla har kone ki jagah, doosra har pixel ka rang. Browser ke saare 3D games, maps, million points wale charts aise hi. three.js jaisi libraries shaders likh deti hain; ek shader dekh liya toh samajh aata hai woh kya karti hain.

| | WebGL 2 | WebGPU |
|---|---|---|
| Kahan | har browser | naye browsers |
| Shaders ki language | GLSL | WGSL |
| Kis liye | pictures, 3D | wahi, aur hisaab (browser mein AI) |
| Shuru | \`canvas.getContext('webgl2')\` | \`await navigator.gpu.requestAdapter()\` |` },
    { title: { en: 'The first triangle, complete', hi: 'Pehla triangle, poora' }, code: `const gl = document.querySelector('#gl').getContext('webgl2');
const note = document.querySelector('#note');

const corners = \`#version 300 es
in vec2 place;
in vec3 color;
out vec3 mix;
void main() {
  mix = color;
  gl_Position = vec4(place, 0.0, 1.0);
}\`;
const pixels = \`#version 300 es
precision mediump float;
in vec3 mix;
out vec4 result;
void main() { result = vec4(mix, 1.0); }\`;

function build(gl) {
  const program = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, corners], [gl.FRAGMENT_SHADER, pixels]]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  return program;
}

if (gl) {
  const program = build(gl);
  // x, y, red, green, blue for each corner; the middle of the picture is (0, 0)
  const data = new Float32Array([0, 0.8, 1, 0.4, 0.3, -0.8, -0.7, 0.2, 0.8, 0.6, 0.8, -0.7, 0.3, 0.5, 1]);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  for (const [name, count, start] of [['place', 2, 0], ['color', 3, 2]]) {
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, count, gl.FLOAT, false, 20, start * 4);
  }
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  note.textContent = 'Drawn by the graphics card';
} else note.textContent = 'This device has no WebGL 2';`, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #0c0f16; color: #dde5f0; font: 16px/1.5 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; border-radius: 16px; background: #161c29; display: block; }
}
</style>
<canvas id="gl" width="320" height="240"></canvas><p id="note"></p>` },
    { how: { en: 'You need this once per project, so nobody types it again and again: it goes into a function or comes from a library.', hi: 'Ye har project mein ek baar chahiye, isliye koi baar-baar nahi likhta: function mein ya library se.' } },
    { exercise: { task: { en: `Write the function \`toClip\`. The card measures from −1 to 1, with y upwards. Turn a point in pixels into this measure for a canvas of \`w × h\`.

- \`toClip(0, 0, 320, 240)\` → \`[-1, 1]\`
- \`toClip(160, 120, 320, 240)\` → \`[0, 0]\``, hi: `Function \`toClip\` likho. Card −1 se 1 naapta hai, y upar. Pixels ka point \`w × h\` canvas ke liye is naap mein.

- \`toClip(0, 0, 320, 240)\` → \`[-1, 1]\`
- \`toClip(160, 120, 320, 240)\` → \`[0, 0]\`` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #0c0f16; color: #dde5f0; font: 16px/1.5 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; border-radius: 16px; background: #161c29; display: block; }
}
</style>
<canvas id="gl" width="320" height="240"></canvas><p id="note"></p>`, starter: `function toClip(x, y, w, h) {
  
}`, solution: `function toClip(x, y, w, h) {
  return [(x / w) * 2 - 1, 1 - (y / h) * 2];
}`, test: 'return jsx({"f":"toClip","args":["0, 0, 320, 240","160, 120, 320, 240","320, 240, 320, 240","240, 60, 320, 240"]},["[-1, 1]","[0, 0]","[1, -1]","[0.5, 0.5]"]);' } },
    { exercise: { task: { en: `Write the function \`mat4Mul\`. 3D works with tables of 4 × 4 numbers, saved column by column in a list of 16. Multiply two of them: place (row r, column c) = the sum of \`a[k * 4 + r] * b[c * 4 + k]\`.

- \`mat4Mul([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 2, 3, 4, 1], [2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1])\` → \`[2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 2, 3, 4, 1]\`
- \`mat4Mul([2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1], [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 2, 3, 4, 1])\` → \`[2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 4, 6, 8, 1]\``, hi: `Function \`mat4Mul\` likho. 3D 4 × 4 numbers ki tables se chalta hai, column by column 16 ki list mein. Do ko guna karo: (row r, column c) = \`a[k * 4 + r] * b[c * 4 + k]\` ka jod.

- \`mat4Mul([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 2, 3, 4, 1], [2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1])\` → \`[2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 2, 3, 4, 1]\`
- \`mat4Mul([2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1], [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 2, 3, 4, 1])\` → \`[2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 4, 6, 8, 1]\`` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #0c0f16; color: #dde5f0; font: 16px/1.5 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; border-radius: 16px; background: #161c29; display: block; }
}
</style>
<canvas id="gl" width="320" height="240"></canvas><p id="note"></p>`, starter: `function mat4Mul(a, b) {
  
}`, solution: `function mat4Mul(a, b) {
  const out = [];
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      let sum = 0;
      for (let k = 0; k < 4; k++) sum += a[k * 4 + r] * b[c * 4 + k];
      out.push(sum);
    }
  }
  return out;
}`, test: 'return jsx({"f":"mat4Mul","args":["[1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 2, 3, 4, 1], [2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1]","[2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1], [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 2, 3, 4, 1]"]},["[2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 2, 3, 4, 1]","[2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 4, 6, 8, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`project3d\`. How a point (x, y, z) in space gets onto the screen: the eye stands at z = 0 and looks to the front (z > 0); the picture is \`d\` away: \`x · d / z\`, \`y · d / z\`; behind the eye: null.

- \`project3d(2, 1, 4, 2)\` → \`[1, 0.5]\`
- \`project3d(2, 1, 8, 2)\` → \`[0.5, 0.25]\``, hi: `Function \`project3d\` likho. Space ka point (x, y, z) screen par kaise: aankh z = 0 par, aage (z > 0) dekhe; picture \`d\` door: \`x · d / z\`, \`y · d / z\`; aankh ke peeche: null.

- \`project3d(2, 1, 4, 2)\` → \`[1, 0.5]\`
- \`project3d(2, 1, 8, 2)\` → \`[0.5, 0.25]\`` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #0c0f16; color: #dde5f0; font: 16px/1.5 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; border-radius: 16px; background: #161c29; display: block; }
}
</style>
<canvas id="gl" width="320" height="240"></canvas><p id="note"></p>`, starter: `function project3d(x, y, z, d) {
  
}`, solution: `function project3d(x, y, z, d) {
  return z > 0 ? [(x * d) / z, (y * d) / z] : null;
}`, test: 'return jsx({"f":"project3d","args":["2, 1, 4, 2","2, 1, 8, 2","1, 1, -1, 2"]},["[1, 0.5]","[0.5, 0.25]","null"]);' } },
    { exercise: { task: { en: `Write the function \`turnY\`. Turn a point around the y axis by \`deg\` degrees (three digits): \`x' = x · cos + z · sin\`, \`z' = z · cos − x · sin\`.

- \`turnY([1, 5, 0], 90)\` → \`[0, 5, -1]\`
- \`turnY([0, 0, 2], 90)\` → \`[2, 0, 0]\``, hi: `Function \`turnY\` likho. Point ko y axis ke gird \`deg\` degrees ghumao (teen digits): \`x' = x · cos + z · sin\`, \`z' = z · cos − x · sin\`.

- \`turnY([1, 5, 0], 90)\` → \`[0, 5, -1]\`
- \`turnY([0, 0, 2], 90)\` → \`[2, 0, 0]\`` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #0c0f16; color: #dde5f0; font: 16px/1.5 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; border-radius: 16px; background: #161c29; display: block; }
}
</style>
<canvas id="gl" width="320" height="240"></canvas><p id="note"></p>`, starter: `function turnY([x, y, z], deg) {
  
}`, solution: `function turnY([x, y, z], deg) {
  const a = (deg * Math.PI) / 180;
  const round = (n) => Math.round(n * 1000) / 1000 + 0;
  return [
    round(x * Math.cos(a) + z * Math.sin(a)),
    y,
    round(z * Math.cos(a) - x * Math.sin(a)),
  ];
}`, test: 'return jsx({"f":"turnY","args":["[1, 5, 0], 90","[0, 0, 2], 90","[1, 1, 1], 0"]},["[0, 5, -1]","[2, 0, 0]","[1, 1, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`lightOn\`. How bright is a face? The direction it looks in (\`normal\`) and the direction of the light, both of length 1: dot product, never below 0.1 (some light is everywhere), two digits.

- \`lightOn([0, 1, 0], [0, 1, 0])\` → \`1\`
- \`lightOn([0, 1, 0], [0, -1, 0])\` → \`0.1\``, hi: `Function \`lightOn\` likho. Face kitna roshan? Jis disha mein dekhta hai (\`normal\`) aur light ki disha, dono length 1: dot product, 0.1 se kam nahi (thodi roshni har jagah), do digits.

- \`lightOn([0, 1, 0], [0, 1, 0])\` → \`1\`
- \`lightOn([0, 1, 0], [0, -1, 0])\` → \`0.1\`` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #0c0f16; color: #dde5f0; font: 16px/1.5 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; border-radius: 16px; background: #161c29; display: block; }
}
</style>
<canvas id="gl" width="320" height="240"></canvas><p id="note"></p>`, starter: `function lightOn(normal, light) {
  
}`, solution: `function lightOn(normal, light) {
  return (
    Math.round(
      Math.max(
        0.1,
        normal.reduce((s, n, i) => s + n * light[i], 0),
      ) * 100,
    ) / 100
  );
}`, test: 'return jsx({"f":"lightOn","args":["[0, 1, 0], [0, 1, 0]","[0, 1, 0], [0, -1, 0]","[0, 1, 0], [0.6, 0.8, 0]"]},["1","0.1","0.8"]);' } },
    { exercise: { task: { en: 'A turning cube, without a library: use the three ideas above on a **2D** canvas. `cube(angle)` gives the 8 corners as screen points (corners ±1, turned by `angle` around y, moved 4 to the back, `d = 300`, middle (160, 120)); `draw(angle)` joins the 12 edges (corners that differ in exactly one coordinate). Draw it for 30 degrees.', hi: 'Ghoomta cube, bina library: upar ke teen ideas **2D** canvas par. `cube(angle)` 8 kone screen points mein (kone ±1, y ke gird `angle`, 4 peeche, `d = 300`, beech (160, 120)); `draw(angle)` 12 edges jode (kone jo theek ek coordinate mein alag). 30 degrees par draw.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #0c0f16; color: #dde5f0; font: 16px/1.5 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; border-radius: 16px; background: #161c29; display: block; }
}
</style>
<canvas id="gl" width="320" height="240"></canvas><p id="note"></p>`, starter: '', solution: `const c = document.querySelector('#gl').getContext('2d');
const CORNERS = Array.from({ length: 8 }, (_, i) => [
  i & 1 ? 1 : -1,
  i & 2 ? 1 : -1,
  i & 4 ? 1 : -1,
]);
const EDGES = CORNERS.flatMap((_, i) =>
  [1, 2, 4].filter((bit) => !(i & bit)).map((bit) => [i, i + bit]),
);
function cube(angle) {
  const a = (angle * Math.PI) / 180;
  return CORNERS.map(([x, y, z]) => {
    const tx = x * Math.cos(a) + z * Math.sin(a);
    const tz = z * Math.cos(a) - x * Math.sin(a) + 4;
    return [160 + (tx * 300) / tz, 120 - (y * 300) / tz].map(Math.round);
  });
}
function draw(angle) {
  const points = cube(angle);
  c.clearRect(0, 0, 320, 240);
  c.strokeStyle = '#7cc4ff';
  c.lineWidth = 3;
  c.lineCap = 'round';
  for (const [i, k] of EDGES) {
    c.beginPath();
    c.moveTo(...points[i]);
    c.lineTo(...points[k]);
    c.stroke();
  }
}
draw(30);`, test: `return jsx({"do":[["x","[cube(0), cube(90)[0], (() => { const [x, y] = cube(30)[0]; return document.querySelector('#gl').getContext('2d').getImageData(x, y, 1, 1).data[3] > 0; })()]"]]},["[[[60, 220], [260, 220], [60, 20], [260, 20], [100, 180], [220, 180], [100, 60], [220, 60]], [100, 180], true]"]);` } },
  ],
};
