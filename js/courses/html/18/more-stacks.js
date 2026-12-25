export default {
  id: 'more-stacks',
  title: { en: 'Ten full projects with a plan', hi: 'Plan ke saath das poore projects' },
  blocks: [
    { en: `Each of these is a whole weekend. The plan gives the tables and the pages, the rest you know now. Start with the first one and use the order from the lesson before: tables, functions, pages, rules, look.

| Project | Tables | Pages | The tricky rule |
|---|---|---|---|
| Visitors' book | \`wishes\` | list, form | escape, not more than 200 letters |
| Blog with comments | \`posts\`, \`comments\` | list, post, write | only the owner may write posts |
| Shop | \`products\`, \`orders\`, \`order_items\` | shelf, bag, thank you | stock never below 0 |
| Attendance | \`students\`, \`days\`, \`present\` | class today, one student | one mark a day for each student |
| Exam portal | \`questions\`, \`tries\`, \`answers\` | start, question, result | right answers never reach the browser |
| Hospital appointments | \`doctors\`, \`slots\`, \`bookings\` | doctors, free times, my booking | one patient for each slot |
| School fees | \`students\`, \`fees\`, \`payments\` | class list, receipt as PDF | the sum of the payments, not a typed total |
| Job board | \`jobs\`, \`applications\` | list with search, job, apply | show no mail addresses |
| Learning site with leaderboard | \`learners\`, \`results\` | days, quiz, board | only the first try counts |
| Expense book for a family | \`people\`, \`groups\`, \`spent\` | month, add, chart | who may see what |

Where to put it online: static pages on GitHub Pages; Flask with SQLite on a small Python host. Before real people use it: passwords only as a hash (\`werkzeug.security\`), \`https\`, and a copy of the database every day.`, hi: `Har ek poore weekend ka kaam hai. Plan tables aur pages deta hai, baaki ab tum jaante ho. Pehle se shuru karo aur pichhle lesson ka kram lo: tables, functions, pages, niyam, look.

| Project | Tables | Pages | Tedha niyam |
|---|---|---|---|
| Visitors' book | \`wishes\` | list, form | escape, 200 akshar se zyada nahi |
| Comments wala blog | \`posts\`, \`comments\` | list, post, likho | post sirf maalik likhe |
| Shop | \`products\`, \`orders\`, \`order_items\` | shelf, bag, thank you | stock kabhi 0 se kam nahi |
| Attendance | \`students\`, \`days\`, \`present\` | aaj ki class, ek student | ek student ka din mein ek nishaan |
| Exam portal | \`questions\`, \`tries\`, \`answers\` | shuru, sawaal, nateeja | sahi jawab browser tak kabhi nahi |
| Hospital appointment | \`doctors\`, \`slots\`, \`bookings\` | doctors, khaali samay, meri booking | har slot ka ek mareez |
| School fees | \`students\`, \`fees\`, \`payments\` | class list, PDF receipt | payments ka jod, haath ka total nahi |
| Job board | \`jobs\`, \`applications\` | search wali list, job, apply | mail address mat dikhao |
| Leaderboard wali learning site | \`learners\`, \`results\` | din, quiz, board | sirf pehli koshish |
| Parivaar ka kharcha | \`people\`, \`groups\`, \`spent\` | mahina, jodo, chart | kaun kya dekh sakta hai |

Online kahan: static pages GitHub Pages par; Flask + SQLite chhote Python host par. Asli logon se pehle: password sirf hash mein (\`werkzeug.security\`), \`https\`, aur roz database ki copy.` },
    { exercise: { task: { en: '**Shop: the rule.** `buy(stock, wanted)` gives the new stock, or `None` when there is not enough or when `wanted` is less than 1.', hi: '**Shop: niyam.** `buy(stock, wanted)` naya stock de, ya `None` jab kaafi na ho ya `wanted` 1 se kam ho.' }, lang: 'python', starter: `def buy(stock, wanted):
    pass`, test: `assert buy(5, 2) == 3 and buy(5, 5) == 0, 'buy(5, 2) is 3, buy(5, 5) is 0'
assert buy(5, 6) is None and buy(5, 0) is None and buy(5, -3) is None, 'Too many, none or a negative number give None'`, solution: `def buy(stock, wanted):
    if wanted < 1 or wanted > stock:
        return None
    return stock - wanted` } },
    { exercise: { task: { en: '**Fees: the receipt.** `left(fee, payments)` gives what is still to be paid, never less than 0.', hi: '**Fees: receipt.** `left(fee, payments)` bacha hua de, 0 se kam kabhi nahi.' }, lang: 'python', starter: `def left(fee, payments):
    pass`, test: `assert left(5000, [2000, 1000]) == 2000 and left(5000, []) == 5000, '5000 minus 3000 is 2000'
assert left(5000, [6000]) == 0, 'Never less than 0'`, solution: `def left(fee, payments):
    return max(0, fee - sum(payments))` } },
    { exercise: { task: { en: '**Appointments: free times.** `free(slots, booked)` gives the slots that are not booked, in the same order.', hi: '**Appointment: khaali samay.** `free(slots, booked)` woh slots de jo booked nahi, usi kram mein.' }, lang: 'python', starter: `def free(slots, booked):
    pass`, test: `assert free(['9:00', '9:30', '10:00'], ['9:30']) == ['9:00', '10:00'], '9:30 is taken'
assert free(['9:00'], ['9:00']) == []`, solution: `def free(slots, booked):
    return [s for s in slots if s not in booked]` } },
    { exercise: { task: { en: '**Exam: the marks.** **SQL:** for every `subject` in `exam_scores` the average `score` as `average`, sorted by subject.', hi: '**Exam: marks.** **SQL:** `exam_scores` ke har `subject` ka average `score`, naam `average`, subject se sorted.' }, lang: 'sql', expect: 'SELECT subject, AVG(score) AS average FROM exam_scores GROUP BY subject ORDER BY subject;', starter: '', solution: 'SELECT subject, AVG(score) AS average FROM exam_scores GROUP BY subject ORDER BY subject;' } },
  ],
};
