export default {
  id: 'js-animate',
  title: { en: 'Animate from JavaScript', hi: 'JavaScript se animate karo' },
  blocks: [
    { en: '`element.animate(keyframes, options)` is a CSS animation written in JavaScript. Good when the numbers are only known while running. You can stop it, turn it round, wait for its end.', hi: '`element.animate(keyframes, options)` JavaScript mein likhi CSS animation hai. Tab achhi jab number chalte waqt hi pata chalen. Rok sakte ho, ulta sakte ho, ant ka intezaar kar sakte ho.' },
    { title: { en: 'Jump on click', hi: 'Click par kood' }, code: `const ball = document.querySelector('.ball');
document.querySelector('#go').addEventListener('click', async () => {
  const jump = ball.animate(
    [{ translate: '0 0' }, { translate: '0 -40px', offset: 0.4 }, { translate: '0 0' }],
    { duration: 600, easing: 'ease-in-out' },
  );
  await jump.finished;
  console.log('landed');
});`, lang: 'js', html: `<style data-cs>
@layer base {
  .ball { width: 60px; height: 60px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #ffd9a0, #e0562b); } .toast { width: fit-content; padding: 10px 18px; background: #101828; color: white; border-radius: 12px; transition: opacity 0.2s; } .toast.gone { opacity: 0; }
}
</style>
<div class="ball"></div><button id="go">Go</button><p class="toast">Saved</p>` },
    { how: { en: '`offset: 0.4` is `40%` in CSS. `finished` is a promise: after `await` the ball is down again.', hi: '`offset: 0.4` CSS ka `40%`. `finished` promise hai: `await` ke baad ball neeche hai.' } },
    { exercise: { task: { en: `A click on \`#go\` rolls the ball: from \`translate: '0 0'\` to \`translate: '200px 0'\`, \`duration: 800\`, and it stays there (\`fill: 'forwards'\`).`, hi: `\`#go\` par click ball ludhkaye: \`translate: '0 0'\` se \`translate: '200px 0'\`, \`duration: 800\`, wahin ruke (\`fill: 'forwards'\`).` }, lang: 'js', html: `<style data-cs>
@layer base {
  .ball { width: 60px; height: 60px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #ffd9a0, #e0562b); } .toast { width: fit-content; padding: 10px 18px; background: #101828; color: white; border-radius: 12px; transition: opacity 0.2s; } .toast.gone { opacity: 0; }
}
</style>
<div class="ball"></div><button id="go">Go</button><p class="toast">Saved</p>`, starter: '', test: `return ck(["loose",["js:($('#go').click(), $('.ball').getAnimations().length === 1)","A click should start one animation on .ball","Click .ball par ek animation shuru kare"],["js:$('.ball').getAnimations()[0].effect.getTiming().duration === 800","It takes 800","800 lage"],["js:($('.ball').getAnimations()[0].finish(), getComputedStyle($('.ball')).translate.startsWith('200px'))","At the end the ball stays at 200px","Ant mein ball 200px par rahe"]]);`, solution: `document.querySelector('#go').addEventListener('click', () => {
  document.querySelector('.ball').animate(
    [{ translate: '0 0' }, { translate: '200px 0' }],
    { duration: 800, fill: 'forwards' },
  );
});` } },
    { exercise: { task: { en: 'The message leaves softly: a click on `#go` gives `.toast` the class `gone`; when the transition is over (`transitionend`), the element is removed.', hi: 'Message naram jaaye: `#go` par click `.toast` ko class `gone` de; transition khatam (`transitionend`) to element hat jaaye.' }, lang: 'js', html: `<style data-cs>
@layer base {
  .ball { width: 60px; height: 60px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #ffd9a0, #e0562b); } .toast { width: fit-content; padding: 10px 18px; background: #101828; color: white; border-radius: 12px; transition: opacity 0.2s; } .toast.gone { opacity: 0; }
}
</style>
<div class="ball"></div><button id="go">Go</button><p class="toast">Saved</p>`, starter: '', test: `return ck(["loose",["js:(window.t = $('.toast'), $('#go').click(), window.t.matches('.gone') && window.t.isConnected)","After the click: class gone, but still there","Click ke baad: class gone, par abhi maujood"],["js:(window.t.dispatchEvent(new Event('transitionend')), !window.t.isConnected)","After transitionend it is removed","transitionend ke baad hat jaaye"]]);`, solution: `const toast = document.querySelector('.toast');
document.querySelector('#go').addEventListener('click', () => {
  toast.classList.add('gone');
  toast.addEventListener('transitionend', () => toast.remove());
});` } },
    { exercise: { task: { en: `Who dislikes movement gets none: start the animation only if \`matchMedia('(prefers-reduced-motion: reduce)').matches\` is not true. Write the function \`mayMove()\` that returns \`true\` or \`false\`, and print it.`, hi: `Jise hilna pasand nahi use nahi: animation tabhi jab \`matchMedia('(prefers-reduced-motion: reduce)').matches\` true na ho. Function \`mayMove()\` likho jo \`true\` ya \`false\` de, aur print karo.` }, lang: 'js', html: `<style data-cs>
@layer base {
  .ball { width: 60px; height: 60px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #ffd9a0, #e0562b); } .toast { width: fit-content; padding: 10px 18px; background: #101828; color: white; border-radius: 12px; transition: opacity 0.2s; } .toast.gone { opacity: 0; }
}
</style>
<div class="ball"></div><button id="go">Go</button><p class="toast">Saved</p>`, starter: '', test: `return ck(["loose",["js:typeof mayMove === 'function' && mayMove() === !matchMedia('(prefers-reduced-motion: reduce)').matches","mayMove() is false when less movement is wished","Kam harkat chahiye ho to mayMove() false"]]);`, solution: `function mayMove() {
  return !matchMedia('(prefers-reduced-motion: reduce)').matches;
}
console.log(mayMove());` } },
  ],
};
