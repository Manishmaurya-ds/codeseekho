export default {
  id: 'centring',
  title: { en: 'Put it in the middle: all ways', hi: 'Beech mein lao: saare tareeke' },
  blocks: [
    { en: 'The most famous question about CSS. Here is the answer for every case.', hi: 'CSS ka sabse mashhoor sawaal. Har case ka jawab yahan.' },
    { title: { en: 'The shortest way in both directions', hi: 'Dono taraf ka sabse chhota raasta' }, code: `.room {
  display: grid;
  place-items: center;
}`, html: `<style data-cs>
@layer base {
  .room { height: 180px; background: #eef4ff; }
  .thing { padding: 14px 20px; background: #ffcf5c; }
}
</style>
<div class="room"><div class="thing">Middle?</div></div>` },
    { how: { en: 'Two lines, and it works for texts, pictures and boxes of any size.', hi: 'Do lines, aur text, picture, kisi bhi size ke box ke liye.' } },
    { exercise: { task: { en: 'With Flex: `justify-content` and `align-items`.', hi: 'Flex se: `justify-content` aur `align-items`.' }, html: `<style data-cs>
@layer base {
  .room { height: 180px; background: #eef4ff; }
  .thing { padding: 14px 20px; background: #ffcf5c; }
}
</style>
<div class="room"><div class="thing">Middle?</div></div>`, starter: '', test: 'return sheet(".room {\\n  display: flex;\\n  justify-content: center;\\n  align-items: center;\\n}");', solution: `.room {
  display: flex;
  justify-content: center;
  align-items: center;
}` } },
    { exercise: { task: { en: 'With Flex on the parent and only `margin: auto` on the thing.', hi: 'Parent par Flex, aur cheez par sirf `margin: auto`.' }, html: `<style data-cs>
@layer base {
  .room { height: 180px; background: #eef4ff; }
  .thing { padding: 14px 20px; background: #ffcf5c; }
}
</style>
<div class="room"><div class="thing">Middle?</div></div>`, starter: '', test: 'return sheet(".room {\\n  display: flex;\\n}\\n.thing {\\n  margin: auto;\\n}");', solution: `.room {
  display: flex;
}
.thing {
  margin: auto;
}` } },
    { exercise: { task: { en: 'Only from left to right, without Flex and Grid: as wide as its text, automatic margins at the sides.', hi: 'Sirf left-right, bina Flex-Grid: text jitna chauda, side mein auto margin.' }, html: `<style data-cs>
@layer base {
  .room { height: 180px; background: #eef4ff; }
  .thing { padding: 14px 20px; background: #ffcf5c; }
}
</style>
<div class="room"><div class="thing">Middle?</div></div>`, starter: '', test: 'return sheet(".thing {\\n  width: fit-content;\\n  margin-inline: auto;\\n}");', solution: `.thing {
  width: fit-content;
  margin-inline: auto;
}` } },
    { exercise: { task: { en: 'Only upwards and downwards, in a normal block: `align-content: center` for the room (new and simple).', hi: 'Sirf upar-neeche, normal block mein: room par `align-content: center` (naya aur aasaan).' }, html: `<style data-cs>
@layer base {
  .room { height: 180px; background: #eef4ff; }
  .thing { padding: 14px 20px; background: #ffcf5c; }
}
</style>
<div class="room"><div class="thing">Middle?</div></div>`, starter: '', test: 'return sheet(".room {\\n  align-content: center;\\n}");', solution: `.room {
  align-content: center;
}` } },
    { exercise: { task: { en: 'Grid, but the thing decides itself: `display: grid` for the room, `place-self: center` for the thing.', hi: 'Grid, par cheez khud tay kare: room par `display: grid`, cheez par `place-self: center`.' }, html: `<style data-cs>
@layer base {
  .room { height: 180px; background: #eef4ff; }
  .thing { padding: 14px 20px; background: #ffcf5c; }
}
</style>
<div class="room"><div class="thing">Middle?</div></div>`, starter: '', test: 'return sheet(".room {\\n  display: grid;\\n}\\n.thing {\\n  place-self: center;\\n}");', solution: `.room {
  display: grid;
}
.thing {
  place-self: center;
}` } },
    { exercise: { task: { en: 'The text inside of the thing: `text-align: center`, and the thing is `200px` wide.', hi: 'Cheez ke andar ka text: `text-align: center`, cheez `200px` chaudi.' }, html: `<style data-cs>
@layer base {
  .room { height: 180px; background: #eef4ff; }
  .thing { padding: 14px 20px; background: #ffcf5c; }
}
</style>
<div class="room"><div class="thing">Middle?</div></div>`, starter: '', test: 'return sheet(".thing {\\n  width: 200px;\\n  text-align: center;\\n}");', solution: `.thing {
  width: 200px;
  text-align: center;
}` } },
    { quiz: [{ q: { en: 'You need text in the middle of a button that is 60 pixels high. Shortest way?', hi: '60 pixel oonche button mein text beech mein. Sabse chhota raasta?' }, options: ['`vertical-align: middle`', '`display: grid; place-items: center`', '`margin: 50%`'], answer: 1, why: { en: 'Works for one line and for five.', hi: 'Ek line ho ya paanch, chalta hai.' } }] },
  ],
};
