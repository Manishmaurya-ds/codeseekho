export default {
  id: 'practice-centre',
  title: { en: 'Ten ways to the middle', hi: 'Beech mein aane ke das raaste' },
  blocks: [
    { en: '"How do I centre a div?" is the most famous question of CSS. Here are all the answers, each for its own case.', hi: '"Div ko beech mein kaise laayen?" CSS ka sabse mashhoor sawaal. Yahan saare jawab, har ek apni jagah ke liye.' },
    { exercise: { task: { en: '**Text** in the middle of the line: `.stage`.', hi: '**Text** line ke beech: `.stage`.' }, html: `<style data-cs>
@layer base {
  .stage { height: 220px; background: #e8ecf8; } .box { background: #3a49d8; color: white; padding: 14px 20px; }
}
</style>
<div class="stage"><div class="box">Middle</div></div>`, starter: '', test: 'return sheet(".stage {\\n  text-align: center;\\n}");', solution: `.stage {
  text-align: center;
}` } },
    { exercise: { task: { en: '**A block with a width** (`200px`): automatic margins left and right.', hi: '**Chaudai wala block** (`200px`): left-right automatic margin.' }, html: `<style data-cs>
@layer base {
  .stage { height: 220px; background: #e8ecf8; } .box { background: #3a49d8; color: white; padding: 14px 20px; }
}
</style>
<div class="stage"><div class="box">Middle</div></div>`, starter: '', test: 'return sheet(".box {\\n  width: 200px;\\n  margin: 0 auto;\\n}");', solution: `.box {
  width: 200px;
  margin: 0 auto;
}` } },
    { exercise: { task: { en: '**Both ways, the short way**: grid and `place-items`.', hi: '**Dono taraf, chhota raasta**: grid aur `place-items`.' }, html: `<style data-cs>
@layer base {
  .stage { height: 220px; background: #e8ecf8; } .box { background: #3a49d8; color: white; padding: 14px 20px; }
}
</style>
<div class="stage"><div class="box">Middle</div></div>`, starter: '', test: 'return sheet(".stage {\\n  display: grid;\\n  place-items: center;\\n}");', solution: `.stage {
  display: grid;
  place-items: center;
}` } },
    { exercise: { task: { en: '**Both ways with flex**: `justify-content` and `align-items`.', hi: '**Dono taraf flex se**: `justify-content` aur `align-items`.' }, html: `<style data-cs>
@layer base {
  .stage { height: 220px; background: #e8ecf8; } .box { background: #3a49d8; color: white; padding: 14px 20px; }
}
</style>
<div class="stage"><div class="box">Middle</div></div>`, starter: '', test: 'return sheet(".stage {\\n  display: flex;\\n  justify-content: center;\\n  align-items: center;\\n}");', solution: `.stage {
  display: flex;
  justify-content: center;
  align-items: center;
}` } },
    { exercise: { task: { en: '**Flex on the parent, margin on the child**: `margin: auto` eats the free room on all sides.', hi: '**Parent par flex, bachche par margin**: `margin: auto` charon taraf ki jagah kha leta hai.' }, html: `<style data-cs>
@layer base {
  .stage { height: 220px; background: #e8ecf8; } .box { background: #3a49d8; color: white; padding: 14px 20px; }
}
</style>
<div class="stage"><div class="box">Middle</div></div>`, starter: '', test: 'return sheet(".stage {\\n  display: flex;\\n}\\n.box {\\n  margin: auto;\\n}");', solution: `.stage {
  display: flex;
}
.box {
  margin: auto;
}` } },
    { exercise: { task: { en: '**On top of others**: absolute, `inset: 0`, `margin: auto`, and as large as the content (`width` and `height` `fit-content`).', hi: '**Doosron ke upar**: absolute, `inset: 0`, `margin: auto`, content jitna (`width` aur `height` `fit-content`).' }, html: `<style data-cs>
@layer base {
  .stage { height: 220px; background: #e8ecf8; } .box { background: #3a49d8; color: white; padding: 14px 20px; }
}
</style>
<div class="stage"><div class="box">Middle</div></div>`, starter: '', test: 'return sheet(".stage {\\n  position: relative;\\n}\\n.box {\\n  position: absolute;\\n  inset: 0;\\n  margin: auto;\\n  width: fit-content;\\n  height: fit-content;\\n}");', solution: `.stage {
  position: relative;
}
.box {
  position: absolute;
  inset: 0;
  margin: auto;
  width: fit-content;
  height: fit-content;
}` } },
    { exercise: { task: { en: '**The old trick**: absolute, `top: 50%`, `left: 50%`, back by half of itself: `translate: -50% -50%`.', hi: '**Purani trick**: absolute, `top: 50%`, `left: 50%`, apne aadhe se wapas: `translate: -50% -50%`.' }, html: `<style data-cs>
@layer base {
  .stage { height: 220px; background: #e8ecf8; } .box { background: #3a49d8; color: white; padding: 14px 20px; }
}
</style>
<div class="stage"><div class="box">Middle</div></div>`, starter: '', test: 'return sheet(".stage {\\n  position: relative;\\n}\\n.box {\\n  position: absolute;\\n  top: 50%;\\n  left: 50%;\\n  translate: -50% -50%;\\n}");', solution: `.stage {
  position: relative;
}
.box {
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
}` } },
    { exercise: { task: { en: '**Without flex and grid** (new): `align-content: center` on a normal block moves the content to the middle from top to bottom.', hi: '**Bina flex aur grid** (naya): aam block par `align-content: center` content ko upar-neeche se beech laata hai.' }, html: `<style data-cs>
@layer base {
  .stage { height: 220px; background: #e8ecf8; } .box { background: #3a49d8; color: white; padding: 14px 20px; }
}
</style>
<div class="stage"><div class="box">Middle</div></div>`, starter: '', test: 'return sheet(".stage {\\n  align-content: center;\\n}");', solution: `.stage {
  align-content: center;
}` } },
    { exercise: { task: { en: '**One line in a button**: line height as large as the height (`60px`) and `text-align: center` for `.box`.', hi: '**Button ki ek line**: `.box` par line height height jitni (`60px`) aur `text-align: center`.' }, html: `<style data-cs>
@layer base {
  .stage { height: 220px; background: #e8ecf8; } .box { background: #3a49d8; color: white; padding: 14px 20px; }
}
</style>
<div class="stage"><div class="box">Middle</div></div>`, starter: '', test: 'return sheet(".box {\\n  height: 60px;\\n  padding: 0;\\n  line-height: 60px;\\n  text-align: center;\\n}");', solution: `.box {
  height: 60px;
  padding: 0;
  line-height: 60px;
  text-align: center;
}` } },
    { exercise: { task: { en: '**As wide as its text, in the middle**: `width: fit-content` and automatic margins (`margin-inline: auto`).', hi: '**Text jitna chauda, beech mein**: `width: fit-content`, automatic margin (`margin-inline: auto`).' }, html: `<style data-cs>
@layer base {
  .stage { height: 220px; background: #e8ecf8; } .box { background: #3a49d8; color: white; padding: 14px 20px; }
}
</style>
<div class="stage"><div class="box">Middle</div></div>`, starter: '', test: 'return sheet(".box {\\n  width: fit-content;\\n  margin-inline: auto;\\n}");', solution: `.box {
  width: fit-content;
  margin-inline: auto;
}` } },
  ],
};
