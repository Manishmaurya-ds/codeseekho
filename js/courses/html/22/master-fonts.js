export default {
  id: 'master-fonts',
  title: { en: 'Master: Letters: size, weight, distance', hi: 'Master: Akshar: size, motai, doori' },
  blocks: [
    { en: `One skill, twenty times: **Letters: size, weight, distance**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`font-size\` how big, \`font-weight\` how fat (100 to 900), \`line-height\` the distance of the lines, \`letter-spacing\` the distance of the letters.`, hi: `Ek skill, bees baar: **Akshar: size, motai, doori**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`font-size\` kitna bada, \`font-weight\` kitna mota (100 se 900), \`line-height\` lines ki doori, \`letter-spacing\` aksharon ki doori.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  h1 { font-size: 48px; font-weight: 800; line-height: 1; letter-spacing: -1px; }
</style>
<h1>Big words sit close together</h1>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- the title \`Make it loud\` (h1)
- size \`64px\`, weight \`900\`, line height \`1\`
- distance of the letters \`-2px\`, text to the left`, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- title \`Make it loud\` (h1)
- size \`64px\`, weight \`900\`, line height \`1\`
- aksharon ki doori \`-2px\`, text left` }, starter: `<style>
  h1 {
    ___: 64px;
    ___: 900;
    line-height: ___;
    letter-spacing: -2px;
    ___: left;
  }
</style>
<h1>Make it loud</h1>`, test: 'return ck(["h1=Make it loud","h1{font-size: 64px; font-weight: 900; line-height: 1; letter-spacing: -2px; text-align: left}"]);', solution: `<style>
  h1 {
    font-size: 64px;
    font-weight: 900;
    line-height: 1;
    letter-spacing: -2px;
    text-align: left;
  }
</style>
<h1>Make it loud</h1>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- the title \`A quiet page for quiet people\` (h1)
- size \`40px\`, weight \`300\`, line height \`1.3\`
- distance of the letters \`0.5px\`, text to the center`, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- title \`A quiet page for quiet people\` (h1)
- size \`40px\`, weight \`300\`, line height \`1.3\`
- aksharon ki doori \`0.5px\`, text center` }, starter: `<style>
  h1 {
    ___: 40px;
    ___: 300;
    line-height: ___;
    letter-spacing: 0.5px;
    ___: center;
  }
</style>
<h1>A quiet page for quiet people</h1>`, test: 'return ck(["h1=A quiet page for quiet people","h1{font-size: 40px; font-weight: 300; line-height: 1.3; letter-spacing: 0.5px; text-align: center}"]);', solution: `<style>
  h1 {
    font-size: 40px;
    font-weight: 300;
    line-height: 1.3;
    letter-spacing: 0.5px;
    text-align: center;
  }
</style>
<h1>A quiet page for quiet people</h1>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- the title \`Vogelfrei, a book about birds\` (h1)
- size \`44px\`, weight \`500\`, line height \`1.2\`
- distance of the letters \`0px\`, text to the right`, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- title \`Vogelfrei, a book about birds\` (h1)
- size \`44px\`, weight \`500\`, line height \`1.2\`
- aksharon ki doori \`0px\`, text right` }, starter: `<style>
  h1 {
    ___: 44px;
    ___: 500;
    line-height: ___;
    letter-spacing: 0px;
    ___: right;
  }
</style>
<h1>Vogelfrei, a book about birds</h1>`, test: 'return ck(["h1=Vogelfrei, a book about birds","h1{font-size: 44px; font-weight: 500; line-height: 1.2; letter-spacing: 0px; text-align: right}"]);', solution: `<style>
  h1 {
    font-size: 44px;
    font-weight: 500;
    line-height: 1.2;
    letter-spacing: 0px;
    text-align: right;
  }
</style>
<h1>Vogelfrei, a book about birds</h1>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- the title \`SALE\` (h1)
- size \`90px\`, weight \`900\`, line height \`0.9\`
- distance of the letters \`4px\`, text to the center`, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- title \`SALE\` (h1)
- size \`90px\`, weight \`900\`, line height \`0.9\`
- aksharon ki doori \`4px\`, text center` }, starter: `<style>
  h1 {
    ___: 90px;
    ___: 900;
    line-height: ___;
    letter-spacing: 4px;
    ___: center;
  }
</style>
<h1>SALE</h1>`, test: 'return ck(["h1=SALE","h1{font-size: 90px; font-weight: 900; line-height: 0.9; letter-spacing: 4px; text-align: center}"]);', solution: `<style>
  h1 {
    font-size: 90px;
    font-weight: 900;
    line-height: 0.9;
    letter-spacing: 4px;
    text-align: center;
  }
</style>
<h1>SALE</h1>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the title \`We build boats\` (h1)
- size \`56px\`, weight \`700\`, line height \`1.1\`
- distance of the letters \`-1px\`, text to the left`, hi: `Jo nahi hai wo likho. Ant mein page par:

- title \`We build boats\` (h1)
- size \`56px\`, weight \`700\`, line height \`1.1\`
- aksharon ki doori \`-1px\`, text left` }, starter: `<style>

</style>
<h1>We build boats</h1>`, test: 'return ck(["h1=We build boats","h1{font-size: 56px; font-weight: 700; line-height: 1.1; letter-spacing: -1px; text-align: left}"]);', solution: `<style>
  h1 {
    font-size: 56px;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -1px;
    text-align: left;
  }
</style>
<h1>We build boats</h1>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the title \`Once there was a lift\` (h1)
- size \`38px\`, weight \`400\`, line height \`1.4\`
- distance of the letters \`0px\`, text to the center`, hi: `Jo nahi hai wo likho. Ant mein page par:

- title \`Once there was a lift\` (h1)
- size \`38px\`, weight \`400\`, line height \`1.4\`
- aksharon ki doori \`0px\`, text center` }, starter: `<style>

</style>
<h1>Once there was a lift</h1>`, test: 'return ck(["h1=Once there was a lift","h1{font-size: 38px; font-weight: 400; line-height: 1.4; letter-spacing: 0px; text-align: center}"]);', solution: `<style>
  h1 {
    font-size: 38px;
    font-weight: 400;
    line-height: 1.4;
    letter-spacing: 0px;
    text-align: center;
  }
</style>
<h1>Once there was a lift</h1>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the title \`THE LAST CINEMA\` (h1)
- size \`52px\`, weight \`800\`, line height \`1\`
- distance of the letters \`3px\`, text to the center`, hi: `Jo nahi hai wo likho. Ant mein page par:

- title \`THE LAST CINEMA\` (h1)
- size \`52px\`, weight \`800\`, line height \`1\`
- aksharon ki doori \`3px\`, text center` }, starter: `<style>

</style>
<h1>THE LAST CINEMA</h1>`, test: 'return ck(["h1=THE LAST CINEMA","h1{font-size: 52px; font-weight: 800; line-height: 1; letter-spacing: 3px; text-align: center}"]);', solution: `<style>
  h1 {
    font-size: 52px;
    font-weight: 800;
    line-height: 1;
    letter-spacing: 3px;
    text-align: center;
  }
</style>
<h1>THE LAST CINEMA</h1>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the title \`Letters from the north\` (h1)
- size \`46px\`, weight \`200\`, line height \`1.2\`
- distance of the letters \`1px\`, text to the left`, hi: `Jo nahi hai wo likho. Ant mein page par:

- title \`Letters from the north\` (h1)
- size \`46px\`, weight \`200\`, line height \`1.2\`
- aksharon ki doori \`1px\`, text left` }, starter: `<style>

</style>
<h1>Letters from the north</h1>`, test: 'return ck(["h1=Letters from the north","h1{font-size: 46px; font-weight: 200; line-height: 1.2; letter-spacing: 1px; text-align: left}"]);', solution: `<style>
  h1 {
    font-size: 46px;
    font-weight: 200;
    line-height: 1.2;
    letter-spacing: 1px;
    text-align: left;
  }
</style>
<h1>Letters from the north</h1>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the title \`Eat more mango\` (h1)
- size \`72px\`, weight \`900\`, line height \`0.95\`
- distance of the letters \`-3px\`, text to the left`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- title \`Eat more mango\` (h1)
- size \`72px\`, weight \`900\`, line height \`0.95\`
- aksharon ki doori \`-3px\`, text left` }, starter: `<style>
  h1 {
    text-size: 72;
    font-width: 900;
    line-height: 0.95;
    letter-spacing: -3px;
    text-align: left;
  }
</style>
<h1>Eat more mango</h1>`, test: 'return ck(["h1=Eat more mango","h1{font-size: 72px; font-weight: 900; line-height: 0.95; letter-spacing: -3px; text-align: left}"]);', solution: `<style>
  h1 {
    font-size: 72px;
    font-weight: 900;
    line-height: 0.95;
    letter-spacing: -3px;
    text-align: left;
  }
</style>
<h1>Eat more mango</h1>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the title \`Terms, in plain words\` (h1)
- size \`34px\`, weight \`600\`, line height \`1.3\`
- distance of the letters \`0px\`, text to the left`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- title \`Terms, in plain words\` (h1)
- size \`34px\`, weight \`600\`, line height \`1.3\`
- aksharon ki doori \`0px\`, text left` }, starter: `<style>
  h1 {
    font-size: 34px;
    font-width: 600;
    line-height; 1.3;
    letter-spacing: 0px;
    align: left;
  }
</style>
<h1>Terms, in plain words</h1>`, test: 'return ck(["h1=Terms, in plain words","h1{font-size: 34px; font-weight: 600; line-height: 1.3; letter-spacing: 0px; text-align: left}"]);', solution: `<style>
  h1 {
    font-size: 34px;
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: 0px;
    text-align: left;
  }
</style>
<h1>Terms, in plain words</h1>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the title \`Good night, Kochi\` (h1)
- size \`58px\`, weight \`300\`, line height \`1.1\`
- distance of the letters \`2px\`, text to the right`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- title \`Good night, Kochi\` (h1)
- size \`58px\`, weight \`300\`, line height \`1.1\`
- aksharon ki doori \`2px\`, text right` }, starter: `<style>
  h1 {
    text-size: 58;
    font-weight: 300;
    line-height; 1.1;
    letter-spacing: 2px;
    text-align: right;
  }
</style>
<h1>Good night, Kochi</h1>`, test: 'return ck(["h1=Good night, Kochi","h1{font-size: 58px; font-weight: 300; line-height: 1.1; letter-spacing: 2px; text-align: right}"]);', solution: `<style>
  h1 {
    font-size: 58px;
    font-weight: 300;
    line-height: 1.1;
    letter-spacing: 2px;
    text-align: right;
  }
</style>
<h1>Good night, Kochi</h1>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the title \`Seven things about rain\` (h1)
- size \`42px\`, weight \`800\`, line height \`1.2\`
- distance of the letters \`-0.5px\`, text to the center`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- title \`Seven things about rain\` (h1)
- size \`42px\`, weight \`800\`, line height \`1.2\`
- aksharon ki doori \`-0.5px\`, text center` }, starter: `<style>
  h1 {
    font-size: 42;
    font-width: 800;
    line-height: 1.2;
    letter-spacing: -0.5px;
    align: center;
  }
</style>
<h1>Seven things about rain</h1>`, test: 'return ck(["h1=Seven things about rain","h1{font-size: 42px; font-weight: 800; line-height: 1.2; letter-spacing: -0.5px; text-align: center}"]);', solution: `<style>
  h1 {
    font-size: 42px;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.5px;
    text-align: center;
  }
</style>
<h1>Seven things about rain</h1>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the title \`HELLO\` (h1)
- size \`110px\`, weight \`900\`, line height \`1\`
- distance of the letters \`-4px\`, text to the left`, hi: `Page khaali hai. Ye banao:

- title \`HELLO\` (h1)
- size \`110px\`, weight \`900\`, line height \`1\`
- aksharon ki doori \`-4px\`, text left` }, starter: '', test: 'return ck(["h1=HELLO","h1{font-size: 110px; font-weight: 900; line-height: 1; letter-spacing: -4px; text-align: left}"]);', solution: `<style>
  h1 {
    font-size: 110px;
    font-weight: 900;
    line-height: 1;
    letter-spacing: -4px;
    text-align: left;
  }
</style>
<h1>HELLO</h1>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the title \`Notes of a slow cook\` (h1)
- size \`36px\`, weight \`500\`, line height \`1.5\`
- distance of the letters \`0px\`, text to the left`, hi: `Page khaali hai. Ye banao:

- title \`Notes of a slow cook\` (h1)
- size \`36px\`, weight \`500\`, line height \`1.5\`
- aksharon ki doori \`0px\`, text left` }, starter: '', test: 'return ck(["h1=Notes of a slow cook","h1{font-size: 36px; font-weight: 500; line-height: 1.5; letter-spacing: 0px; text-align: left}"]);', solution: `<style>
  h1 {
    font-size: 36px;
    font-weight: 500;
    line-height: 1.5;
    letter-spacing: 0px;
    text-align: left;
  }
</style>
<h1>Notes of a slow cook</h1>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the title \`Dance, dance, dance\` (h1)
- size \`66px\`, weight \`800\`, line height \`0.9\`
- distance of the letters \`-2px\`, text to the center`, hi: `Page khaali hai. Ye banao:

- title \`Dance, dance, dance\` (h1)
- size \`66px\`, weight \`800\`, line height \`0.9\`
- aksharon ki doori \`-2px\`, text center` }, starter: '', test: 'return ck(["h1=Dance, dance, dance","h1{font-size: 66px; font-weight: 800; line-height: 0.9; letter-spacing: -2px; text-align: center}"]);', solution: `<style>
  h1 {
    font-size: 66px;
    font-weight: 800;
    line-height: 0.9;
    letter-spacing: -2px;
    text-align: center;
  }
</style>
<h1>Dance, dance, dance</h1>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the title \`An evening with the moon\` (h1)
- size \`48px\`, weight \`200\`, line height \`1.25\`
- distance of the letters \`1px\`, text to the center`, hi: `Page khaali hai. Ye banao:

- title \`An evening with the moon\` (h1)
- size \`48px\`, weight \`200\`, line height \`1.25\`
- aksharon ki doori \`1px\`, text center` }, starter: '', test: 'return ck(["h1=An evening with the moon","h1{font-size: 48px; font-weight: 200; line-height: 1.25; letter-spacing: 1px; text-align: center}"]);', solution: `<style>
  h1 {
    font-size: 48px;
    font-weight: 200;
    line-height: 1.25;
    letter-spacing: 1px;
    text-align: center;
  }
</style>
<h1>An evening with the moon</h1>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from your little brother):** The headline `Work, and then swim` (h1) should be `60px` big, weight `700`, lines at `1.05`, letters at `-1px`, and on the left.', hi: '**Message (Tumhara chhota bhai):** Headline `Work, and then swim` (h1) `60px` badi, motai `700`, lines `1.05`, akshar `-1px`, aur left mein.' }, starter: '', test: 'return ck(["h1=Work, and then swim","h1{font-size: 60px; font-weight: 700; line-height: 1.05; letter-spacing: -1px; text-align: left}"]);', solution: `<style>
  h1 {
    font-size: 60px;
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -1px;
    text-align: left;
  }
</style>
<h1>Work, and then swim</h1>` } },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** The headline `OPEN` (h1) should be `96px` big, weight `300`, lines at `1`, letters at `12px`, and in the middle.', hi: '**Message (raat ki naav ka captain):** Headline `OPEN` (h1) `96px` badi, motai `300`, lines `1`, akshar `12px`, aur beech mein.' }, starter: '', test: 'return ck(["h1=OPEN","h1{font-size: 96px; font-weight: 300; line-height: 1; letter-spacing: 12px; text-align: center}"]);', solution: `<style>
  h1 {
    font-size: 96px;
    font-weight: 300;
    line-height: 1;
    letter-spacing: 12px;
    text-align: center;
  }
</style>
<h1>OPEN</h1>` } },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** The headline `Small print, big promise` (h1) should be `40px` big, weight `800`, lines at `1.15`, letters at `-0.5px`, and on the right.', hi: '**Message (dukaan jo kal khul rahi hai):** Headline `Small print, big promise` (h1) `40px` badi, motai `800`, lines `1.15`, akshar `-0.5px`, aur right mein.' }, starter: '', test: 'return ck(["h1=Small print, big promise","h1{font-size: 40px; font-weight: 800; line-height: 1.15; letter-spacing: -0.5px; text-align: right}"]);', solution: `<style>
  h1 {
    font-size: 40px;
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.5px;
    text-align: right;
  }
</style>
<h1>Small print, big promise</h1>` } },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** The headline `The end of the road` (h1) should be `54px` big, weight `400`, lines at `1.2`, letters at `0px`, and in the middle.', hi: '**Message (Omar, aakhri minute par):** Headline `The end of the road` (h1) `54px` badi, motai `400`, lines `1.2`, akshar `0px`, aur beech mein.' }, starter: '', test: 'return ck(["h1=The end of the road","h1{font-size: 54px; font-weight: 400; line-height: 1.2; letter-spacing: 0px; text-align: center}"]);', solution: `<style>
  h1 {
    font-size: 54px;
    font-weight: 400;
    line-height: 1.2;
    letter-spacing: 0px;
    text-align: center;
  }
</style>
<h1>The end of the road</h1>` } },
  ],
};
