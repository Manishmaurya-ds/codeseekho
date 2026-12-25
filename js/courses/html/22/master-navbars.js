export default {
  id: 'master-navbars',
  title: { en: 'Master: Bars on top of a page', hi: 'Master: Page ke upar ki bar' },
  blocks: [
    { en: `One skill, twenty times: **Bars on top of a page**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`display: flex\` puts name and links in one line, \`justify-content: space-between\` pushes them to the ends, \`align-items: center\` sets them on the same height.`, hi: `Ek skill, bees baar: **Page ke upar ki bar**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`display: flex\` naam aur links ko ek line mein, \`justify-content: space-between\` dono kinaaron par, \`align-items: center\` ek height par.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  header { display: flex; justify-content: space-between; align-items: center; padding: 16px; background: #1b2a49; color: white; }
</style>
<header><b>Name</b><nav>Links</nav></header>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`header\` with \`<b>Lamp and Moth</b>\` and a \`nav\` with \`Lamps\` (to \`#lamps\`) and \`Repair\` (to \`#repair\`)
- name on the left, links on the right, both on one height (flex)
- padding \`16px 24px\`, ground \`#1b2a49\`, letters \`#f5efe0\`, the links in the same colour
- the \`nav\` is flex too, with \`18px\` between the links`, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`header\` mein \`<b>Lamp and Moth</b>\` aur \`nav\` mein \`Lamps\` (\`#lamps\` par) aur \`Repair\` (\`#repair\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`16px 24px\`, zameen \`#1b2a49\`, akshar \`#f5efe0\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`18px\`` }, starter: `<style>
  header {
    ___: flex;
    ___: space-between;
    ___: center;
    padding: 16px 24px;
    background: #1b2a49;
    color: #f5efe0;
  }
  header nav { display: flex; ___: 18px; }
  header a { color: ___; }
</style>
<header>
  <b>Lamp and Moth</b>
  <nav><a href="#lamps">Lamps</a> <a href="#repair">Repair</a></nav>
</header>`, test: 'return ck(["header b=Lamp and Moth","header nav a[href=\\"#lamps\\"]=Lamps","header nav a[href=\\"#repair\\"]=Repair","header{display: flex; justify-content: space-between; align-items: center; padding: 16px 24px; background-color: #1b2a49; color: #f5efe0}","header nav{display: flex; column-gap: 18px}","header a{color: #f5efe0}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 24px;
    background: #1b2a49;
    color: #f5efe0;
  }
  header nav { display: flex; gap: 18px; }
  header a { color: inherit; }
</style>
<header>
  <b>Lamp and Moth</b>
  <nav><a href="#lamps">Lamps</a> <a href="#repair">Repair</a></nav>
</header>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`header\` with \`<b>Tide School</b>\` and a \`nav\` with \`Boats\` (to \`#boats\`) and \`Dates\` (to \`#dates\`)
- name on the left, links on the right, both on one height (flex)
- padding \`20px 30px\`, ground \`#e6fbff\`, letters \`#08404a\`, the links in the same colour
- the \`nav\` is flex too, with \`24px\` between the links`, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`header\` mein \`<b>Tide School</b>\` aur \`nav\` mein \`Boats\` (\`#boats\` par) aur \`Dates\` (\`#dates\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`20px 30px\`, zameen \`#e6fbff\`, akshar \`#08404a\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`24px\`` }, starter: `<style>
  header {
    ___: flex;
    ___: space-between;
    ___: center;
    padding: 20px 30px;
    background: #e6fbff;
    color: #08404a;
  }
  header nav { display: flex; ___: 24px; }
  header a { color: ___; }
</style>
<header>
  <b>Tide School</b>
  <nav><a href="#boats">Boats</a> <a href="#dates">Dates</a></nav>
</header>`, test: 'return ck(["header b=Tide School","header nav a[href=\\"#boats\\"]=Boats","header nav a[href=\\"#dates\\"]=Dates","header{display: flex; justify-content: space-between; align-items: center; padding: 20px 30px; background-color: #e6fbff; color: #08404a}","header nav{display: flex; column-gap: 24px}","header a{color: #08404a}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 30px;
    background: #e6fbff;
    color: #08404a;
  }
  header nav { display: flex; gap: 24px; }
  header a { color: inherit; }
</style>
<header>
  <b>Tide School</b>
  <nav><a href="#boats">Boats</a> <a href="#dates">Dates</a></nav>
</header>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`header\` with \`<b>Ink Room</b>\` and a \`nav\` with \`Prints\` (to \`#prints\`) and \`Visit\` (to \`#visit\`)
- name on the left, links on the right, both on one height (flex)
- padding \`14px 20px\`, ground \`#fff0ec\`, letters \`#4c1f15\`, the links in the same colour
- the \`nav\` is flex too, with \`12px\` between the links`, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`header\` mein \`<b>Ink Room</b>\` aur \`nav\` mein \`Prints\` (\`#prints\` par) aur \`Visit\` (\`#visit\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`14px 20px\`, zameen \`#fff0ec\`, akshar \`#4c1f15\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`12px\`` }, starter: `<style>
  header {
    ___: flex;
    ___: space-between;
    ___: center;
    padding: 14px 20px;
    background: #fff0ec;
    color: #4c1f15;
  }
  header nav { display: flex; ___: 12px; }
  header a { color: ___; }
</style>
<header>
  <b>Ink Room</b>
  <nav><a href="#prints">Prints</a> <a href="#visit">Visit</a></nav>
</header>`, test: 'return ck(["header b=Ink Room","header nav a[href=\\"#prints\\"]=Prints","header nav a[href=\\"#visit\\"]=Visit","header{display: flex; justify-content: space-between; align-items: center; padding: 14px 20px; background-color: #fff0ec; color: #4c1f15}","header nav{display: flex; column-gap: 12px}","header a{color: #4c1f15}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 20px;
    background: #fff0ec;
    color: #4c1f15;
  }
  header nav { display: flex; gap: 12px; }
  header a { color: inherit; }
</style>
<header>
  <b>Ink Room</b>
  <nav><a href="#prints">Prints</a> <a href="#visit">Visit</a></nav>
</header>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`header\` with \`<b>Dosa Lane</b>\` and a \`nav\` with \`Menu\` (to \`#menu\`) and \`Way\` (to \`#way\`)
- name on the left, links on the right, both on one height (flex)
- padding \`18px 22px\`, ground \`#3a0f0f\`, letters \`#ffe9d6\`, the links in the same colour
- the \`nav\` is flex too, with \`16px\` between the links`, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`header\` mein \`<b>Dosa Lane</b>\` aur \`nav\` mein \`Menu\` (\`#menu\` par) aur \`Way\` (\`#way\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`18px 22px\`, zameen \`#3a0f0f\`, akshar \`#ffe9d6\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`16px\`` }, starter: `<style>
  header {
    ___: flex;
    ___: space-between;
    ___: center;
    padding: 18px 22px;
    background: #3a0f0f;
    color: #ffe9d6;
  }
  header nav { display: flex; ___: 16px; }
  header a { color: ___; }
</style>
<header>
  <b>Dosa Lane</b>
  <nav><a href="#menu">Menu</a> <a href="#way">Way</a></nav>
</header>`, test: 'return ck(["header b=Dosa Lane","header nav a[href=\\"#menu\\"]=Menu","header nav a[href=\\"#way\\"]=Way","header{display: flex; justify-content: space-between; align-items: center; padding: 18px 22px; background-color: #3a0f0f; color: #ffe9d6}","header nav{display: flex; column-gap: 16px}","header a{color: #ffe9d6}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 22px;
    background: #3a0f0f;
    color: #ffe9d6;
  }
  header nav { display: flex; gap: 16px; }
  header a { color: inherit; }
</style>
<header>
  <b>Dosa Lane</b>
  <nav><a href="#menu">Menu</a> <a href="#way">Way</a></nav>
</header>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`header\` with \`<b>Orbit One</b>\` and a \`nav\` with \`Seats\` (to \`#seats\`) and \`Launch\` (to \`#launch\`)
- name on the left, links on the right, both on one height (flex)
- padding \`22px 32px\`, ground \`#f2f0e6\`, letters \`#26331d\`, the links in the same colour
- the \`nav\` is flex too, with \`28px\` between the links`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`header\` mein \`<b>Orbit One</b>\` aur \`nav\` mein \`Seats\` (\`#seats\` par) aur \`Launch\` (\`#launch\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`22px 32px\`, zameen \`#f2f0e6\`, akshar \`#26331d\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`28px\`` }, starter: `<style>

</style>
<header>
  <b>Orbit One</b>
  <nav><a href="#seats">Seats</a> <a href="#launch">Launch</a></nav>
</header>`, test: 'return ck(["header b=Orbit One","header nav a[href=\\"#seats\\"]=Seats","header nav a[href=\\"#launch\\"]=Launch","header{display: flex; justify-content: space-between; align-items: center; padding: 22px 32px; background-color: #f2f0e6; color: #26331d}","header nav{display: flex; column-gap: 28px}","header a{color: #26331d}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 22px 32px;
    background: #f2f0e6;
    color: #26331d;
  }
  header nav { display: flex; gap: 28px; }
  header a { color: inherit; }
</style>
<header>
  <b>Orbit One</b>
  <nav><a href="#seats">Seats</a> <a href="#launch">Launch</a></nav>
</header>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`header\` with \`<b>Thread Count</b>\` and a \`nav\` with \`Sheets\` (to \`#sheets\`) and \`Towels\` (to \`#towels\`)
- name on the left, links on the right, both on one height (flex)
- padding \`12px 18px\`, ground \`#fff7e0\`, letters \`#423000\`, the links in the same colour
- the \`nav\` is flex too, with \`14px\` between the links`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`header\` mein \`<b>Thread Count</b>\` aur \`nav\` mein \`Sheets\` (\`#sheets\` par) aur \`Towels\` (\`#towels\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`12px 18px\`, zameen \`#fff7e0\`, akshar \`#423000\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`14px\`` }, starter: `<style>

</style>
<header>
  <b>Thread Count</b>
  <nav><a href="#sheets">Sheets</a> <a href="#towels">Towels</a></nav>
</header>`, test: 'return ck(["header b=Thread Count","header nav a[href=\\"#sheets\\"]=Sheets","header nav a[href=\\"#towels\\"]=Towels","header{display: flex; justify-content: space-between; align-items: center; padding: 12px 18px; background-color: #fff7e0; color: #423000}","header nav{display: flex; column-gap: 14px}","header a{color: #423000}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 18px;
    background: #fff7e0;
    color: #423000;
  }
  header nav { display: flex; gap: 14px; }
  header a { color: inherit; }
</style>
<header>
  <b>Thread Count</b>
  <nav><a href="#sheets">Sheets</a> <a href="#towels">Towels</a></nav>
</header>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`header\` with \`<b>Slow Trails</b>\` and a \`nav\` with \`Walks\` (to \`#walks\`) and \`Huts\` (to \`#huts\`)
- name on the left, links on the right, both on one height (flex)
- padding \`24px 28px\`, ground \`#eef1f4\`, letters \`#1e2a35\`, the links in the same colour
- the \`nav\` is flex too, with \`20px\` between the links`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`header\` mein \`<b>Slow Trails</b>\` aur \`nav\` mein \`Walks\` (\`#walks\` par) aur \`Huts\` (\`#huts\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`24px 28px\`, zameen \`#eef1f4\`, akshar \`#1e2a35\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`20px\`` }, starter: `<style>

</style>
<header>
  <b>Slow Trails</b>
  <nav><a href="#walks">Walks</a> <a href="#huts">Huts</a></nav>
</header>`, test: 'return ck(["header b=Slow Trails","header nav a[href=\\"#walks\\"]=Walks","header nav a[href=\\"#huts\\"]=Huts","header{display: flex; justify-content: space-between; align-items: center; padding: 24px 28px; background-color: #eef1f4; color: #1e2a35}","header nav{display: flex; column-gap: 20px}","header a{color: #1e2a35}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px 28px;
    background: #eef1f4;
    color: #1e2a35;
  }
  header nav { display: flex; gap: 20px; }
  header a { color: inherit; }
</style>
<header>
  <b>Slow Trails</b>
  <nav><a href="#walks">Walks</a> <a href="#huts">Huts</a></nav>
</header>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`header\` with \`<b>Moon Physics</b>\` and a \`nav\` with \`Films\` (to \`#films\`) and \`Quiz\` (to \`#quiz\`)
- name on the left, links on the right, both on one height (flex)
- padding \`16px 16px\`, ground \`#12121d\`, letters \`#eceaf6\`, the links in the same colour
- the \`nav\` is flex too, with \`10px\` between the links`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`header\` mein \`<b>Moon Physics</b>\` aur \`nav\` mein \`Films\` (\`#films\` par) aur \`Quiz\` (\`#quiz\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`16px 16px\`, zameen \`#12121d\`, akshar \`#eceaf6\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`10px\`` }, starter: `<style>

</style>
<header>
  <b>Moon Physics</b>
  <nav><a href="#films">Films</a> <a href="#quiz">Quiz</a></nav>
</header>`, test: 'return ck(["header b=Moon Physics","header nav a[href=\\"#films\\"]=Films","header nav a[href=\\"#quiz\\"]=Quiz","header{display: flex; justify-content: space-between; align-items: center; padding: 16px 16px; background-color: #12121d; color: #eceaf6}","header nav{display: flex; column-gap: 10px}","header a{color: #eceaf6}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 16px;
    background: #12121d;
    color: #eceaf6;
  }
  header nav { display: flex; gap: 10px; }
  header a { color: inherit; }
</style>
<header>
  <b>Moon Physics</b>
  <nav><a href="#films">Films</a> <a href="#quiz">Quiz</a></nav>
</header>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`header\` with \`<b>Kiln Street</b>\` and a \`nav\` with \`Cups\` (to \`#cups\`) and \`Course\` (to \`#course\`)
- name on the left, links on the right, both on one height (flex)
- padding \`20px 24px\`, ground \`#102a43\`, letters \`#d9e8f5\`, the links in the same colour
- the \`nav\` is flex too, with \`22px\` between the links`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`header\` mein \`<b>Kiln Street</b>\` aur \`nav\` mein \`Cups\` (\`#cups\` par) aur \`Course\` (\`#course\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`20px 24px\`, zameen \`#102a43\`, akshar \`#d9e8f5\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`22px\`` }, starter: `<style>
  .header {
    display: flexbox;
    justify-content: space between;
    align-items: center;
    padding: 20px 24px;
    background: #102a43;
    color: #d9e8f5;
  }
  header nav { display: flex; gap: 22px; }
  header a { color: inherit; }
</style>
<header>
  <b>Kiln Street</b>
  <nav><a href="#cups">Cups</a> <a href="#course">Course</a></nav>
</header>`, test: 'return ck(["header b=Kiln Street","header nav a[href=\\"#cups\\"]=Cups","header nav a[href=\\"#course\\"]=Course","header{display: flex; justify-content: space-between; align-items: center; padding: 20px 24px; background-color: #102a43; color: #d9e8f5}","header nav{display: flex; column-gap: 22px}","header a{color: #d9e8f5}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 24px;
    background: #102a43;
    color: #d9e8f5;
  }
  header nav { display: flex; gap: 22px; }
  header a { color: inherit; }
</style>
<header>
  <b>Kiln Street</b>
  <nav><a href="#cups">Cups</a> <a href="#course">Course</a></nav>
</header>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`header\` with \`<b>Neon Raga</b>\` and a \`nav\` with \`Songs\` (to \`#songs\`) and \`Tour\` (to \`#tour\`)
- name on the left, links on the right, both on one height (flex)
- padding \`18px 36px\`, ground \`#ffeff4\`, letters \`#551631\`, the links in the same colour
- the \`nav\` is flex too, with \`30px\` between the links`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`header\` mein \`<b>Neon Raga</b>\` aur \`nav\` mein \`Songs\` (\`#songs\` par) aur \`Tour\` (\`#tour\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`18px 36px\`, zameen \`#ffeff4\`, akshar \`#551631\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`30px\`` }, starter: `<style>
  .header {
    display: flex;
    justify-content: space-between;
    align-item: center;
    padding: 18px 36px;
    background: #ffeff4;
    color: #551631;
  }
  header nav { display: flex; gab: 30px; }
  header a { color: inherit; }
</style>
<header>
  <b>Neon Raga</b>
  <nav><a href="#songs">Songs</a> <a href="#tour">Tour</a></nav>
</header>`, test: 'return ck(["header b=Neon Raga","header nav a[href=\\"#songs\\"]=Songs","header nav a[href=\\"#tour\\"]=Tour","header{display: flex; justify-content: space-between; align-items: center; padding: 18px 36px; background-color: #ffeff4; color: #551631}","header nav{display: flex; column-gap: 30px}","header a{color: #551631}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 36px;
    background: #ffeff4;
    color: #551631;
  }
  header nav { display: flex; gap: 30px; }
  header a { color: inherit; }
</style>
<header>
  <b>Neon Raga</b>
  <nav><a href="#songs">Songs</a> <a href="#tour">Tour</a></nav>
</header>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`header\` with \`<b>Paper Zoo</b>\` and a \`nav\` with \`Animals\` (to \`#animals\`) and \`Shop\` (to \`#shop\`)
- name on the left, links on the right, both on one height (flex)
- padding \`15px 25px\`, ground \`#2d132c\`, letters \`#ffe8f0\`, the links in the same colour
- the \`nav\` is flex too, with \`15px\` between the links`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`header\` mein \`<b>Paper Zoo</b>\` aur \`nav\` mein \`Animals\` (\`#animals\` par) aur \`Shop\` (\`#shop\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`15px 25px\`, zameen \`#2d132c\`, akshar \`#ffe8f0\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`15px\`` }, starter: `<style>
  header {
    display: flexbox;
    justify-content: space between;
    align-item: center;
    padding: 15px 25px;
    background: #2d132c;
    color: #ffe8f0;
  }
  header nav { display: flex; gap: 15px; }
  header a { color: inherit; }
</style>
<header>
  <b>Paper Zoo</b>
  <nav><a href="#animals">Animals</a> <a href="#shop">Shop</a></nav>
</header>`, test: 'return ck(["header b=Paper Zoo","header nav a[href=\\"#animals\\"]=Animals","header nav a[href=\\"#shop\\"]=Shop","header{display: flex; justify-content: space-between; align-items: center; padding: 15px 25px; background-color: #2d132c; color: #ffe8f0}","header nav{display: flex; column-gap: 15px}","header a{color: #ffe8f0}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 25px;
    background: #2d132c;
    color: #ffe8f0;
  }
  header nav { display: flex; gap: 15px; }
  header a { color: inherit; }
</style>
<header>
  <b>Paper Zoo</b>
  <nav><a href="#animals">Animals</a> <a href="#shop">Shop</a></nav>
</header>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`header\` with \`<b>Volt Share</b>\` and a \`nav\` with \`Map\` (to \`#map\`) and \`Price\` (to \`#price\`)
- name on the left, links on the right, both on one height (flex)
- padding \`17px 21px\`, ground \`#f4effe\`, letters \`#2f1b5c\`, the links in the same colour
- the \`nav\` is flex too, with \`19px\` between the links`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`header\` mein \`<b>Volt Share</b>\` aur \`nav\` mein \`Map\` (\`#map\` par) aur \`Price\` (\`#price\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`17px 21px\`, zameen \`#f4effe\`, akshar \`#2f1b5c\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`19px\`` }, starter: `<style>
  .header {
    display: flex;
    justify-content: space between;
    align-items: center;
    padding: 17px 21px;
    background: #f4effe;
    color: #2f1b5c;
  }
  header nav { display: flex; gab: 19px; }
  header a { color: inherit; }
</style>
<header>
  <b>Volt Share</b>
  <nav><a href="#map">Map</a> <a href="#price">Price</a></nav>
</header>`, test: 'return ck(["header b=Volt Share","header nav a[href=\\"#map\\"]=Map","header nav a[href=\\"#price\\"]=Price","header{display: flex; justify-content: space-between; align-items: center; padding: 17px 21px; background-color: #f4effe; color: #2f1b5c}","header nav{display: flex; column-gap: 19px}","header a{color: #2f1b5c}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 17px 21px;
    background: #f4effe;
    color: #2f1b5c;
  }
  header nav { display: flex; gap: 19px; }
  header a { color: inherit; }
</style>
<header>
  <b>Volt Share</b>
  <nav><a href="#map">Map</a> <a href="#price">Price</a></nav>
</header>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`header\` with \`<b>Warm Hands</b>\` and a \`nav\` with \`Give\` (to \`#give\`) and \`Help\` (to \`#help\`)
- name on the left, links on the right, both on one height (flex)
- padding \`19px 23px\`, ground \`#fafafa\`, letters \`#111111\`, the links in the same colour
- the \`nav\` is flex too, with \`21px\` between the links`, hi: `Page khaali hai. Ye banao:

- \`header\` mein \`<b>Warm Hands</b>\` aur \`nav\` mein \`Give\` (\`#give\` par) aur \`Help\` (\`#help\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`19px 23px\`, zameen \`#fafafa\`, akshar \`#111111\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`21px\`` }, starter: '', test: 'return ck(["header b=Warm Hands","header nav a[href=\\"#give\\"]=Give","header nav a[href=\\"#help\\"]=Help","header{display: flex; justify-content: space-between; align-items: center; padding: 19px 23px; background-color: #fafafa; color: #111111}","header nav{display: flex; column-gap: 21px}","header a{color: #111111}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 19px 23px;
    background: #fafafa;
    color: #111111;
  }
  header nav { display: flex; gap: 21px; }
  header a { color: inherit; }
</style>
<header>
  <b>Warm Hands</b>
  <nav><a href="#give">Give</a> <a href="#help">Help</a></nav>
</header>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`header\` with \`<b>Glow Counter</b>\` and a \`nav\` with \`Skin\` (to \`#skin\`) and \`Hair\` (to \`#hair\`)
- name on the left, links on the right, both on one height (flex)
- padding \`13px 27px\`, ground \`#0d3b3e\`, letters \`#e6f5f2\`, the links in the same colour
- the \`nav\` is flex too, with \`17px\` between the links`, hi: `Page khaali hai. Ye banao:

- \`header\` mein \`<b>Glow Counter</b>\` aur \`nav\` mein \`Skin\` (\`#skin\` par) aur \`Hair\` (\`#hair\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`13px 27px\`, zameen \`#0d3b3e\`, akshar \`#e6f5f2\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`17px\`` }, starter: '', test: 'return ck(["header b=Glow Counter","header nav a[href=\\"#skin\\"]=Skin","header nav a[href=\\"#hair\\"]=Hair","header{display: flex; justify-content: space-between; align-items: center; padding: 13px 27px; background-color: #0d3b3e; color: #e6f5f2}","header nav{display: flex; column-gap: 17px}","header a{color: #e6f5f2}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 13px 27px;
    background: #0d3b3e;
    color: #e6f5f2;
  }
  header nav { display: flex; gap: 17px; }
  header a { color: inherit; }
</style>
<header>
  <b>Glow Counter</b>
  <nav><a href="#skin">Skin</a> <a href="#hair">Hair</a></nav>
</header>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`header\` with \`<b>Deep Blue</b>\` and a \`nav\` with \`Lessons\` (to \`#lessons\`) and \`Pool\` (to \`#pool\`)
- name on the left, links on the right, both on one height (flex)
- padding \`21px 29px\`, ground \`#dff5d8\`, letters \`#1f3d1a\`, the links in the same colour
- the \`nav\` is flex too, with \`23px\` between the links`, hi: `Page khaali hai. Ye banao:

- \`header\` mein \`<b>Deep Blue</b>\` aur \`nav\` mein \`Lessons\` (\`#lessons\` par) aur \`Pool\` (\`#pool\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`21px 29px\`, zameen \`#dff5d8\`, akshar \`#1f3d1a\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`23px\`` }, starter: '', test: 'return ck(["header b=Deep Blue","header nav a[href=\\"#lessons\\"]=Lessons","header nav a[href=\\"#pool\\"]=Pool","header{display: flex; justify-content: space-between; align-items: center; padding: 21px 29px; background-color: #dff5d8; color: #1f3d1a}","header nav{display: flex; column-gap: 23px}","header a{color: #1f3d1a}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 21px 29px;
    background: #dff5d8;
    color: #1f3d1a;
  }
  header nav { display: flex; gap: 23px; }
  header a { color: inherit; }
</style>
<header>
  <b>Deep Blue</b>
  <nav><a href="#lessons">Lessons</a> <a href="#pool">Pool</a></nav>
</header>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`header\` with \`<b>Bench Seven</b>\` and a \`nav\` with \`Chairs\` (to \`#chairs\`) and \`Wood\` (to \`#wood\`)
- name on the left, links on the right, both on one height (flex)
- padding \`16px 30px\`, ground \`#231815\`, letters \`#f8e9d8\`, the links in the same colour
- the \`nav\` is flex too, with \`26px\` between the links`, hi: `Page khaali hai. Ye banao:

- \`header\` mein \`<b>Bench Seven</b>\` aur \`nav\` mein \`Chairs\` (\`#chairs\` par) aur \`Wood\` (\`#wood\` par)
- naam left mein, links right mein, dono ek height par (flex)
- padding \`16px 30px\`, zameen \`#231815\`, akshar \`#f8e9d8\`, links bhi isi rang mein
- \`nav\` bhi flex, links ke beech \`26px\`` }, starter: '', test: 'return ck(["header b=Bench Seven","header nav a[href=\\"#chairs\\"]=Chairs","header nav a[href=\\"#wood\\"]=Wood","header{display: flex; justify-content: space-between; align-items: center; padding: 16px 30px; background-color: #231815; color: #f8e9d8}","header nav{display: flex; column-gap: 26px}","header a{color: #f8e9d8}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 30px;
    background: #231815;
    color: #f8e9d8;
  }
  header nav { display: flex; gap: 26px; }
  header a { color: inherit; }
</style>
<header>
  <b>Bench Seven</b>
  <nav><a href="#chairs">Chairs</a> <a href="#wood">Wood</a></nav>
</header>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Farida, football coach):** The bar for `Pine Cabin`: a `header`, the name (in `b`) on the left, the links `Stay` (to `#stay`) and `Food` (to `#food`) in a `nav` on the right, `13px` between them, everything on one height. Padding `23px 19px`, ground `#eaf3fd`, all letters `#10304f`, links too.', hi: '**Message (Farida, football coach):** `Pine Cabin` ki bar: `header`, naam (`b` mein) left, links `Stay` (`#stay` par) aur `Food` (`#food` par) `nav` mein right, beech mein `13px`, sab ek height par. Padding `23px 19px`, zameen `#eaf3fd`, saare akshar `#10304f`, links bhi.' }, starter: '', test: 'return ck(["header b=Pine Cabin","header nav a[href=\\"#stay\\"]=Stay","header nav a[href=\\"#food\\"]=Food","header{display: flex; justify-content: space-between; align-items: center; padding: 23px 19px; background-color: #eaf3fd; color: #10304f}","header nav{display: flex; column-gap: 13px}","header a{color: #10304f}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 23px 19px;
    background: #eaf3fd;
    color: #10304f;
  }
  header nav { display: flex; gap: 13px; }
  header a { color: inherit; }
</style>
<header>
  <b>Pine Cabin</b>
  <nav><a href="#stay">Stay</a> <a href="#food">Food</a></nav>
</header>` } },
    { exercise: { task: { en: '**Message (from your little brother):** The bar for `Chai Point`: a `header`, the name (in `b`) on the left, the links `Tea` (to `#tea`) and `Open` (to `#open`) in a `nav` on the right, `25px` between them, everything on one height. Padding `14px 26px`, ground `#ffe3d3`, all letters `#40203b`, links too.', hi: '**Message (Tumhara chhota bhai):** `Chai Point` ki bar: `header`, naam (`b` mein) left, links `Tea` (`#tea` par) aur `Open` (`#open` par) `nav` mein right, beech mein `25px`, sab ek height par. Padding `14px 26px`, zameen `#ffe3d3`, saare akshar `#40203b`, links bhi.' }, starter: '', test: 'return ck(["header b=Chai Point","header nav a[href=\\"#tea\\"]=Tea","header nav a[href=\\"#open\\"]=Open","header{display: flex; justify-content: space-between; align-items: center; padding: 14px 26px; background-color: #ffe3d3; color: #40203b}","header nav{display: flex; column-gap: 25px}","header a{color: #40203b}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 26px;
    background: #ffe3d3;
    color: #40203b;
  }
  header nav { display: flex; gap: 25px; }
  header a { color: inherit; }
</style>
<header>
  <b>Chai Point</b>
  <nav><a href="#tea">Tea</a> <a href="#open">Open</a></nav>
</header>` } },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** The bar for `Stone and Shade`: a `header`, the name (in `b`) on the left, the links `Houses` (to `#houses`) and `Plans` (to `#plans`) in a `nav` on the right, `27px` between them, everything on one height. Padding `25px 25px`, ground `#e9f7f1`, all letters `#0f3d33`, links too.', hi: '**Message (raat ki naav ka captain):** `Stone and Shade` ki bar: `header`, naam (`b` mein) left, links `Houses` (`#houses` par) aur `Plans` (`#plans` par) `nav` mein right, beech mein `27px`, sab ek height par. Padding `25px 25px`, zameen `#e9f7f1`, saare akshar `#0f3d33`, links bhi.' }, starter: '', test: 'return ck(["header b=Stone and Shade","header nav a[href=\\"#houses\\"]=Houses","header nav a[href=\\"#plans\\"]=Plans","header{display: flex; justify-content: space-between; align-items: center; padding: 25px 25px; background-color: #e9f7f1; color: #0f3d33}","header nav{display: flex; column-gap: 27px}","header a{color: #0f3d33}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 25px 25px;
    background: #e9f7f1;
    color: #0f3d33;
  }
  header nav { display: flex; gap: 27px; }
  header a { color: inherit; }
</style>
<header>
  <b>Stone and Shade</b>
  <nav><a href="#houses">Houses</a> <a href="#plans">Plans</a></nav>
</header>` } },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** The bar for `River Watch`: a `header`, the name (in `b`) on the left, the links `Fish` (to `#fish`) and `Water` (to `#water`) in a `nav` on the right, `11px` between them, everything on one height. Padding `11px 17px`, ground `#fdf6b2`, all letters `#3d3a00`, links too.', hi: '**Message (dukaan jo kal khul rahi hai):** `River Watch` ki bar: `header`, naam (`b` mein) left, links `Fish` (`#fish` par) aur `Water` (`#water` par) `nav` mein right, beech mein `11px`, sab ek height par. Padding `11px 17px`, zameen `#fdf6b2`, saare akshar `#3d3a00`, links bhi.' }, starter: '', test: 'return ck(["header b=River Watch","header nav a[href=\\"#fish\\"]=Fish","header nav a[href=\\"#water\\"]=Water","header{display: flex; justify-content: space-between; align-items: center; padding: 11px 17px; background-color: #fdf6b2; color: #3d3a00}","header nav{display: flex; column-gap: 11px}","header a{color: #3d3a00}"]);', solution: `<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 11px 17px;
    background: #fdf6b2;
    color: #3d3a00;
  }
  header nav { display: flex; gap: 11px; }
  header a { color: inherit; }
</style>
<header>
  <b>River Watch</b>
  <nav><a href="#fish">Fish</a> <a href="#water">Water</a></nav>
</header>` } },
  ],
};
