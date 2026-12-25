export default {
  id: 'master-tables',
  title: { en: 'Master: Tables', hi: 'Master: Tables' },
  blocks: [
    { en: `One skill, twenty times: **Tables**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`<tr>\` is a row. In \`<thead>\` stand the names of the columns as \`<th scope="col">\`, in \`<tbody>\` the data as \`<td>\`. \`<caption>\` is the title.`, hi: `Ek skill, bees baar: **Tables**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`<tr>\` row hai. \`<thead>\` mein column ke naam \`<th scope="col">\`, \`<tbody>\` mein data \`<td>\`. \`<caption>\` title hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<table>
  <caption>Tea</caption>
  <thead><tr><th scope="col">Kind</th><th scope="col">Price</th></tr></thead>
  <tbody><tr><td>Ginger</td><td>20</td></tr></tbody>
</table>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- the title \`Bus times\` as a \`caption\`
- the columns \`Stop\` and \`Time\`, in the head, with \`scope="col"\`
- two rows in the body: \`Market, 7:10\` and \`School, 7:25\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- title \`Bus times\`, \`caption\` mein
- columns \`Stop\` aur \`Time\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`Market, 7:10\` aur \`School, 7:25\`` }, starter: `<table>
  <___>Bus times</caption>
  <thead>
    <tr><___ scope="___">Stop</th><th scope="col">Time</th></tr>
  </thead>
  <tbody>
    <___><___>Market</td><td>7:10</td></tr>
    <tr><td>School</td><td>7:25</td></tr>
  </tbody>
</table>`, test: `return ck(["table caption=Bus times","thead th[scope=\\"col\\"]*2","thead th=Stop","thead th=Time","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Market|7:10'","Row 1 should be: Market, 7:10","Row 1 ye ho: Market, 7:10"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'School|7:25'","Row 2 should be: School, 7:25","Row 2 ye ho: School, 7:25"]]);`, solution: `<table>
  <caption>Bus times</caption>
  <thead>
    <tr><th scope="col">Stop</th><th scope="col">Time</th></tr>
  </thead>
  <tbody>
    <tr><td>Market</td><td>7:10</td></tr>
    <tr><td>School</td><td>7:25</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- the title \`Marks of the week\` as a \`caption\`
- the columns \`Name\` and \`Marks\`, in the head, with \`scope="col"\`
- two rows in the body: \`Asha, 82\` and \`Omar, 77\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- title \`Marks of the week\`, \`caption\` mein
- columns \`Name\` aur \`Marks\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`Asha, 82\` aur \`Omar, 77\`` }, starter: `<table>
  <___>Marks of the week</caption>
  <thead>
    <tr><___ scope="___">Name</th><th scope="col">Marks</th></tr>
  </thead>
  <tbody>
    <___><___>Asha</td><td>82</td></tr>
    <tr><td>Omar</td><td>77</td></tr>
  </tbody>
</table>`, test: `return ck(["table caption=Marks of the week","thead th[scope=\\"col\\"]*2","thead th=Name","thead th=Marks","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Asha|82'","Row 1 should be: Asha, 82","Row 1 ye ho: Asha, 82"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Omar|77'","Row 2 should be: Omar, 77","Row 2 ye ho: Omar, 77"]]);`, solution: `<table>
  <caption>Marks of the week</caption>
  <thead>
    <tr><th scope="col">Name</th><th scope="col">Marks</th></tr>
  </thead>
  <tbody>
    <tr><td>Asha</td><td>82</td></tr>
    <tr><td>Omar</td><td>77</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- the title \`Rooms\` as a \`caption\`
- the columns \`Room\` and \`Beds\`, in the head, with \`scope="col"\`
- two rows in the body: \`Lotus, 2\` and \`Rose, 4\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- title \`Rooms\`, \`caption\` mein
- columns \`Room\` aur \`Beds\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`Lotus, 2\` aur \`Rose, 4\`` }, starter: `<table>
  <___>Rooms</caption>
  <thead>
    <tr><___ scope="___">Room</th><th scope="col">Beds</th></tr>
  </thead>
  <tbody>
    <___><___>Lotus</td><td>2</td></tr>
    <tr><td>Rose</td><td>4</td></tr>
  </tbody>
</table>`, test: `return ck(["table caption=Rooms","thead th[scope=\\"col\\"]*2","thead th=Room","thead th=Beds","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Lotus|2'","Row 1 should be: Lotus, 2","Row 1 ye ho: Lotus, 2"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Rose|4'","Row 2 should be: Rose, 4","Row 2 ye ho: Rose, 4"]]);`, solution: `<table>
  <caption>Rooms</caption>
  <thead>
    <tr><th scope="col">Room</th><th scope="col">Beds</th></tr>
  </thead>
  <tbody>
    <tr><td>Lotus</td><td>2</td></tr>
    <tr><td>Rose</td><td>4</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- the title \`Rain in millimetres\` as a \`caption\`
- the columns \`Month\` and \`Rain\`, in the head, with \`scope="col"\`
- two rows in the body: \`June, 210\` and \`July, 480\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- title \`Rain in millimetres\`, \`caption\` mein
- columns \`Month\` aur \`Rain\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`June, 210\` aur \`July, 480\`` }, starter: `<table>
  <___>Rain in millimetres</caption>
  <thead>
    <tr><___ scope="___">Month</th><th scope="col">Rain</th></tr>
  </thead>
  <tbody>
    <___><___>June</td><td>210</td></tr>
    <tr><td>July</td><td>480</td></tr>
  </tbody>
</table>`, test: `return ck(["table caption=Rain in millimetres","thead th[scope=\\"col\\"]*2","thead th=Month","thead th=Rain","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'June|210'","Row 1 should be: June, 210","Row 1 ye ho: June, 210"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'July|480'","Row 2 should be: July, 480","Row 2 ye ho: July, 480"]]);`, solution: `<table>
  <caption>Rain in millimetres</caption>
  <thead>
    <tr><th scope="col">Month</th><th scope="col">Rain</th></tr>
  </thead>
  <tbody>
    <tr><td>June</td><td>210</td></tr>
    <tr><td>July</td><td>480</td></tr>
  </tbody>
</table>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the title \`Prices\` as a \`caption\`
- the columns \`Thing\` and \`Price\`, in the head, with \`scope="col"\`
- two rows in the body: \`Cup, 350\` and \`Bowl, 480\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- title \`Prices\`, \`caption\` mein
- columns \`Thing\` aur \`Price\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`Cup, 350\` aur \`Bowl, 480\`` }, starter: `<table>
  <caption>Prices</caption>
  <thead>
    <tr><th scope="col">Thing</th><th scope="col">Price</th></tr>
  </thead>
  <tbody>

  </tbody>
</table>`, test: `return ck(["table caption=Prices","thead th[scope=\\"col\\"]*2","thead th=Thing","thead th=Price","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Cup|350'","Row 1 should be: Cup, 350","Row 1 ye ho: Cup, 350"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Bowl|480'","Row 2 should be: Bowl, 480","Row 2 ye ho: Bowl, 480"]]);`, solution: `<table>
  <caption>Prices</caption>
  <thead>
    <tr><th scope="col">Thing</th><th scope="col">Price</th></tr>
  </thead>
  <tbody>
    <tr><td>Cup</td><td>350</td></tr>
    <tr><td>Bowl</td><td>480</td></tr>
  </tbody>
</table>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the title \`Who sits where\` as a \`caption\`
- the columns \`Seat\` and \`Guest\`, in the head, with \`scope="col"\`
- two rows in the body: \`A1, Ira\` and \`A2, Kabir\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- title \`Who sits where\`, \`caption\` mein
- columns \`Seat\` aur \`Guest\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`A1, Ira\` aur \`A2, Kabir\`` }, starter: `<table>
  <caption>Who sits where</caption>
  <thead>
    <tr><th scope="col">Seat</th><th scope="col">Guest</th></tr>
  </thead>
  <tbody>

  </tbody>
</table>`, test: `return ck(["table caption=Who sits where","thead th[scope=\\"col\\"]*2","thead th=Seat","thead th=Guest","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'A1|Ira'","Row 1 should be: A1, Ira","Row 1 ye ho: A1, Ira"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'A2|Kabir'","Row 2 should be: A2, Kabir","Row 2 ye ho: A2, Kabir"]]);`, solution: `<table>
  <caption>Who sits where</caption>
  <thead>
    <tr><th scope="col">Seat</th><th scope="col">Guest</th></tr>
  </thead>
  <tbody>
    <tr><td>A1</td><td>Ira</td></tr>
    <tr><td>A2</td><td>Kabir</td></tr>
  </tbody>
</table>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the title \`Tides\` as a \`caption\`
- the columns \`High\` and \`Low\`, in the head, with \`scope="col"\`
- two rows in the body: \`5:40, 11:50\` and \`18:02, 23:59\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- title \`Tides\`, \`caption\` mein
- columns \`High\` aur \`Low\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`5:40, 11:50\` aur \`18:02, 23:59\`` }, starter: `<table>
  <caption>Tides</caption>
  <thead>
    <tr><th scope="col">High</th><th scope="col">Low</th></tr>
  </thead>
  <tbody>

  </tbody>
</table>`, test: `return ck(["table caption=Tides","thead th[scope=\\"col\\"]*2","thead th=High","thead th=Low","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === '5:40|11:50'","Row 1 should be: 5:40, 11:50","Row 1 ye ho: 5:40, 11:50"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === '18:02|23:59'","Row 2 should be: 18:02, 23:59","Row 2 ye ho: 18:02, 23:59"]]);`, solution: `<table>
  <caption>Tides</caption>
  <thead>
    <tr><th scope="col">High</th><th scope="col">Low</th></tr>
  </thead>
  <tbody>
    <tr><td>5:40</td><td>11:50</td></tr>
    <tr><td>18:02</td><td>23:59</td></tr>
  </tbody>
</table>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the title \`Eggs per hen\` as a \`caption\`
- the columns \`Hen\` and \`Eggs\`, in the head, with \`scope="col"\`
- two rows in the body: \`Rani, 5\` and \`Bijli, 6\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- title \`Eggs per hen\`, \`caption\` mein
- columns \`Hen\` aur \`Eggs\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`Rani, 5\` aur \`Bijli, 6\`` }, starter: `<table>
  <caption>Eggs per hen</caption>
  <thead>
    <tr><th scope="col">Hen</th><th scope="col">Eggs</th></tr>
  </thead>
  <tbody>

  </tbody>
</table>`, test: `return ck(["table caption=Eggs per hen","thead th[scope=\\"col\\"]*2","thead th=Hen","thead th=Eggs","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Rani|5'","Row 1 should be: Rani, 5","Row 1 ye ho: Rani, 5"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Bijli|6'","Row 2 should be: Bijli, 6","Row 2 ye ho: Bijli, 6"]]);`, solution: `<table>
  <caption>Eggs per hen</caption>
  <thead>
    <tr><th scope="col">Hen</th><th scope="col">Eggs</th></tr>
  </thead>
  <tbody>
    <tr><td>Rani</td><td>5</td></tr>
    <tr><td>Bijli</td><td>6</td></tr>
  </tbody>
</table>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the title \`Languages\` as a \`caption\`
- the columns \`Word\` and \`French\`, in the head, with \`scope="col"\`
- two rows in the body: \`Tea, thé\` and \`Bread, pain\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- title \`Languages\`, \`caption\` mein
- columns \`Word\` aur \`French\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`Tea, thé\` aur \`Bread, pain\`` }, starter: `<table>
  <caption>Languages<caption>
  <thead>
    <tr><th scope="colum">Word</th><th scope="col">French</th></tr>
  </thead>
  <tbody>
    <tr><td>Tea</td><td>thé</td><td>Bread</td><td>pain</td></tr>
  </tbody>
</table>`, test: `return ck(["table caption=Languages","thead th[scope=\\"col\\"]*2","thead th=Word","thead th=French","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Tea|thé'","Row 1 should be: Tea, thé","Row 1 ye ho: Tea, thé"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Bread|pain'","Row 2 should be: Bread, pain","Row 2 ye ho: Bread, pain"]]);`, solution: `<table>
  <caption>Languages</caption>
  <thead>
    <tr><th scope="col">Word</th><th scope="col">French</th></tr>
  </thead>
  <tbody>
    <tr><td>Tea</td><td>thé</td></tr>
    <tr><td>Bread</td><td>pain</td></tr>
  </tbody>
</table>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the title \`Lift times\` as a \`caption\`
- the columns \`Floor\` and \`Seconds\`, in the head, with \`scope="col"\`
- two rows in the body: \`2, 9\` and \`11, 48\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- title \`Lift times\`, \`caption\` mein
- columns \`Floor\` aur \`Seconds\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`2, 9\` aur \`11, 48\`` }, starter: `<table>
  <caption>Lift times</caption>
  <thead>
    <tr><th scope="col">Floor</th><th scope="col">Seconds</th></tr>
  <thead>
  <tbody>
    <tr><dt>2</td><td>9</td><td>11</td><td>48</td></tr>
  </tbody>
</table>`, test: `return ck(["table caption=Lift times","thead th[scope=\\"col\\"]*2","thead th=Floor","thead th=Seconds","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === '2|9'","Row 1 should be: 2, 9","Row 1 ye ho: 2, 9"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === '11|48'","Row 2 should be: 11, 48","Row 2 ye ho: 11, 48"]]);`, solution: `<table>
  <caption>Lift times</caption>
  <thead>
    <tr><th scope="col">Floor</th><th scope="col">Seconds</th></tr>
  </thead>
  <tbody>
    <tr><td>2</td><td>9</td></tr>
    <tr><td>11</td><td>48</td></tr>
  </tbody>
</table>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the title \`Lost and found\` as a \`caption\`
- the columns \`Thing\` and \`Found in\`, in the head, with \`scope="col"\`
- two rows in the body: \`One shoe, Bus 4\` and \`Umbrella, Cinema\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- title \`Lost and found\`, \`caption\` mein
- columns \`Thing\` aur \`Found in\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`One shoe, Bus 4\` aur \`Umbrella, Cinema\`` }, starter: `<table>
  <caption>Lost and found<caption>
  <thead>
    <tr><th scope="colum">Thing</th><th scope="col">Found in</th></tr>
  <thead>
  <tbody>
    <tr><td>One shoe</td><td>Bus 4</td></tr>
    <tr><td>Umbrella</td><td>Cinema</td></tr>
  </tbody>
</table>`, test: `return ck(["table caption=Lost and found","thead th[scope=\\"col\\"]*2","thead th=Thing","thead th=Found in","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'One shoe|Bus 4'","Row 1 should be: One shoe, Bus 4","Row 1 ye ho: One shoe, Bus 4"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Umbrella|Cinema'","Row 2 should be: Umbrella, Cinema","Row 2 ye ho: Umbrella, Cinema"]]);`, solution: `<table>
  <caption>Lost and found</caption>
  <thead>
    <tr><th scope="col">Thing</th><th scope="col">Found in</th></tr>
  </thead>
  <tbody>
    <tr><td>One shoe</td><td>Bus 4</td></tr>
    <tr><td>Umbrella</td><td>Cinema</td></tr>
  </tbody>
</table>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the title \`Screens\` as a \`caption\`
- the columns \`Phone\` and \`Width\`, in the head, with \`scope="col"\`
- two rows in the body: \`Small, 360\` and \`Large, 430\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- title \`Screens\`, \`caption\` mein
- columns \`Phone\` aur \`Width\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`Small, 360\` aur \`Large, 430\`` }, starter: `<table>
  <caption>Screens</caption>
  <thead>
    <tr><th scope="colum">Phone</th><th scope="col">Width</th></tr>
  </thead>
  <tbody>
    <tr><dt>Small</td><td>360</td><td>Large</td><td>430</td></tr>
  </tbody>
</table>`, test: `return ck(["table caption=Screens","thead th[scope=\\"col\\"]*2","thead th=Phone","thead th=Width","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Small|360'","Row 1 should be: Small, 360","Row 1 ye ho: Small, 360"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Large|430'","Row 2 should be: Large, 430","Row 2 ye ho: Large, 430"]]);`, solution: `<table>
  <caption>Screens</caption>
  <thead>
    <tr><th scope="col">Phone</th><th scope="col">Width</th></tr>
  </thead>
  <tbody>
    <tr><td>Small</td><td>360</td></tr>
    <tr><td>Large</td><td>430</td></tr>
  </tbody>
</table>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the title \`Planets\` as a \`caption\`
- the columns \`Name\` and \`Moons\`, in the head, with \`scope="col"\`
- two rows in the body: \`Mars, 2\` and \`Neptune, 16\``, hi: `Page khaali hai. Ye banao:

- title \`Planets\`, \`caption\` mein
- columns \`Name\` aur \`Moons\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`Mars, 2\` aur \`Neptune, 16\`` }, starter: '', test: `return ck(["table caption=Planets","thead th[scope=\\"col\\"]*2","thead th=Name","thead th=Moons","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Mars|2'","Row 1 should be: Mars, 2","Row 1 ye ho: Mars, 2"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Neptune|16'","Row 2 should be: Neptune, 16","Row 2 ye ho: Neptune, 16"]]);`, solution: `<table>
  <caption>Planets</caption>
  <thead>
    <tr><th scope="col">Name</th><th scope="col">Moons</th></tr>
  </thead>
  <tbody>
    <tr><td>Mars</td><td>2</td></tr>
    <tr><td>Neptune</td><td>16</td></tr>
  </tbody>
</table>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the title \`Bread\` as a \`caption\`
- the columns \`Kind\` and \`Hours\`, in the head, with \`scope="col"\`
- two rows in the body: \`Rye, 30\` and \`White, 4\``, hi: `Page khaali hai. Ye banao:

- title \`Bread\`, \`caption\` mein
- columns \`Kind\` aur \`Hours\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`Rye, 30\` aur \`White, 4\`` }, starter: '', test: `return ck(["table caption=Bread","thead th[scope=\\"col\\"]*2","thead th=Kind","thead th=Hours","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Rye|30'","Row 1 should be: Rye, 30","Row 1 ye ho: Rye, 30"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'White|4'","Row 2 should be: White, 4","Row 2 ye ho: White, 4"]]);`, solution: `<table>
  <caption>Bread</caption>
  <thead>
    <tr><th scope="col">Kind</th><th scope="col">Hours</th></tr>
  </thead>
  <tbody>
    <tr><td>Rye</td><td>30</td></tr>
    <tr><td>White</td><td>4</td></tr>
  </tbody>
</table>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the title \`Library\` as a \`caption\`
- the columns \`Day\` and \`Closes\`, in the head, with \`scope="col"\`
- two rows in the body: \`Monday, 18:00\` and \`Friday, 21:00\``, hi: `Page khaali hai. Ye banao:

- title \`Library\`, \`caption\` mein
- columns \`Day\` aur \`Closes\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`Monday, 18:00\` aur \`Friday, 21:00\`` }, starter: '', test: `return ck(["table caption=Library","thead th[scope=\\"col\\"]*2","thead th=Day","thead th=Closes","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Monday|18:00'","Row 1 should be: Monday, 18:00","Row 1 ye ho: Monday, 18:00"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Friday|21:00'","Row 2 should be: Friday, 21:00","Row 2 ye ho: Friday, 21:00"]]);`, solution: `<table>
  <caption>Library</caption>
  <thead>
    <tr><th scope="col">Day</th><th scope="col">Closes</th></tr>
  </thead>
  <tbody>
    <tr><td>Monday</td><td>18:00</td></tr>
    <tr><td>Friday</td><td>21:00</td></tr>
  </tbody>
</table>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the title \`Team\` as a \`caption\`
- the columns \`Player\` and \`Goals\`, in the head, with \`scope="col"\`
- two rows in the body: \`Leela, 3\` and \`Farida, 5\``, hi: `Page khaali hai. Ye banao:

- title \`Team\`, \`caption\` mein
- columns \`Player\` aur \`Goals\`, head mein, \`scope="col"\` ke saath
- body mein do rows: \`Leela, 3\` aur \`Farida, 5\`` }, starter: '', test: `return ck(["table caption=Team","thead th[scope=\\"col\\"]*2","thead th=Player","thead th=Goals","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Leela|3'","Row 1 should be: Leela, 3","Row 1 ye ho: Leela, 3"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Farida|5'","Row 2 should be: Farida, 5","Row 2 ye ho: Farida, 5"]]);`, solution: `<table>
  <caption>Team</caption>
  <thead>
    <tr><th scope="col">Player</th><th scope="col">Goals</th></tr>
  </thead>
  <tbody>
    <tr><td>Leela</td><td>3</td></tr>
    <tr><td>Farida</td><td>5</td></tr>
  </tbody>
</table>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** I have this on paper: `Water level`. Columns `River`, `Metres`. Then `Ganga, 4.2` and `Yamuna, 3.1`. Please make a proper table with caption, head, body, and `scope="col"`.', hi: '**Message (raat ki naav ka captain):** Kaagaz par ye hai: `Water level`. Columns `River`, `Metres`. Phir `Ganga, 4.2` aur `Yamuna, 3.1`. Sahi table banao: caption, head, body, aur `scope="col"`.' }, starter: '', test: `return ck(["table caption=Water level","thead th[scope=\\"col\\"]*2","thead th=River","thead th=Metres","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Ganga|4.2'","Row 1 should be: Ganga, 4.2","Row 1 ye ho: Ganga, 4.2"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Yamuna|3.1'","Row 2 should be: Yamuna, 3.1","Row 2 ye ho: Yamuna, 3.1"]]);`, solution: `<table>
  <caption>Water level</caption>
  <thead>
    <tr><th scope="col">River</th><th scope="col">Metres</th></tr>
  </thead>
  <tbody>
    <tr><td>Ganga</td><td>4.2</td></tr>
    <tr><td>Yamuna</td><td>3.1</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** I have this on paper: `Savings`. Columns `Month`, `Rupees`. Then `May, 1200` and `June, 900`. Please make a proper table with caption, head, body, and `scope="col"`.', hi: '**Message (dukaan jo kal khul rahi hai):** Kaagaz par ye hai: `Savings`. Columns `Month`, `Rupees`. Phir `May, 1200` aur `June, 900`. Sahi table banao: caption, head, body, aur `scope="col"`.' }, starter: '', test: `return ck(["table caption=Savings","thead th[scope=\\"col\\"]*2","thead th=Month","thead th=Rupees","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'May|1200'","Row 1 should be: May, 1200","Row 1 ye ho: May, 1200"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'June|900'","Row 2 should be: June, 900","Row 2 ye ho: June, 900"]]);`, solution: `<table>
  <caption>Savings</caption>
  <thead>
    <tr><th scope="col">Month</th><th scope="col">Rupees</th></tr>
  </thead>
  <tbody>
    <tr><td>May</td><td>1200</td></tr>
    <tr><td>June</td><td>900</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** I have this on paper: `Trains`. Columns `To`, `Platform`. Then `Agra, 3` and `Kota, 8`. Please make a proper table with caption, head, body, and `scope="col"`.', hi: '**Message (Omar, aakhri minute par):** Kaagaz par ye hai: `Trains`. Columns `To`, `Platform`. Phir `Agra, 3` aur `Kota, 8`. Sahi table banao: caption, head, body, aur `scope="col"`.' }, starter: '', test: `return ck(["table caption=Trains","thead th[scope=\\"col\\"]*2","thead th=To","thead th=Platform","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Agra|3'","Row 1 should be: Agra, 3","Row 1 ye ho: Agra, 3"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'Kota|8'","Row 2 should be: Kota, 8","Row 2 ye ho: Kota, 8"]]);`, solution: `<table>
  <caption>Trains</caption>
  <thead>
    <tr><th scope="col">To</th><th scope="col">Platform</th></tr>
  </thead>
  <tbody>
    <tr><td>Agra</td><td>3</td></tr>
    <tr><td>Kota</td><td>8</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** I have this on paper: `Films`. Columns `Title`, `Minutes`. Then `Red Thread, 97` and `The Lift, 14`. Please make a proper table with caption, head, body, and `scope="col"`.', hi: '**Message (chaalis bachchon wali teacher):** Kaagaz par ye hai: `Films`. Columns `Title`, `Minutes`. Phir `Red Thread, 97` aur `The Lift, 14`. Sahi table banao: caption, head, body, aur `scope="col"`.' }, starter: '', test: `return ck(["table caption=Films","thead th[scope=\\"col\\"]*2","thead th=Title","thead th=Minutes","tbody tr*2",["js:$$('tbody tr')[0] && [...$$('tbody tr')[0].cells].map((c) => c.textContent.trim()).join('|') === 'Red Thread|97'","Row 1 should be: Red Thread, 97","Row 1 ye ho: Red Thread, 97"],["js:$$('tbody tr')[1] && [...$$('tbody tr')[1].cells].map((c) => c.textContent.trim()).join('|') === 'The Lift|14'","Row 2 should be: The Lift, 14","Row 2 ye ho: The Lift, 14"]]);`, solution: `<table>
  <caption>Films</caption>
  <thead>
    <tr><th scope="col">Title</th><th scope="col">Minutes</th></tr>
  </thead>
  <tbody>
    <tr><td>Red Thread</td><td>97</td></tr>
    <tr><td>The Lift</td><td>14</td></tr>
  </tbody>
</table>` } },
  ],
};
