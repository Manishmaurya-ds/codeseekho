// Python › Standard library modules › 2. Dates and times with datetime. Original lesson written for CodeSeekho.
const c = String.raw;

export default {
  id: 'datetime-in-depth',
  title: { en: 'Dates and times: datetime, timedelta, strftime, strptime', hi: 'Dates aur time: datetime, timedelta, strftime, strptime' },
  blocks: [
    { en: `Dates are everywhere: birthdays and ages, due dates and late fees, train schedules, order timestamps, monthly sales reports, time-series data in ML. Doing date maths by hand is error-prone (month lengths, leap years), so use the \`datetime\` module:

| Class | Holds | Example |
|---|---|---|
| \`date\` | year, month, day | \`date(2025, 8, 15)\` |
| \`time\` | hour, minute, second | \`time(9, 30)\` |
| \`datetime\` | date + time | \`datetime(2025, 8, 15, 9, 30)\` |
| \`timedelta\` | a duration | \`timedelta(days=7, hours=3)\` |

- **Maths:** date ± timedelta → date; date − date → timedelta (\`.days\`). Dates compare with \`<\`, \`==\`.
- **Formatting (date → text):** \`d.strftime("%d-%m-%Y")\`. **Parsing (text → date):** \`datetime.strptime("15-08-2025", "%d-%m-%Y")\`.
- **Now:** \`date.today()\`, \`datetime.now()\`. ISO text: \`d.isoformat()\` → "2025-08-15", \`date.fromisoformat("2025-08-15")\`.

| Code | Meaning | Example |
|---|---|---|
| \`%d\` / \`%m\` / \`%Y\` / \`%y\` | day / month / 4-digit year / 2-digit year | 15 / 08 / 2025 / 25 |
| \`%H\` / \`%I\` / \`%M\` / \`%S\` / \`%p\` | hour 24h / hour 12h / minute / second / AM-PM | 21 / 09 / 30 / 05 / PM |
| \`%A\` / \`%a\` | weekday name / short | Friday / Fri |
| \`%B\` / \`%b\` | month name / short | August / Aug |
| \`%j\` | day of the year | 227 |`,
      hi: `Dates har jagah hain: janamdin aur umar, due dates aur late fees, train schedules, order timestamps, mahine ki sales reports, ML mein time-series data. Date ka ganit haath se karne mein galti hoti hai (mahinon ki lambai, leap years), isliye \`datetime\` module use karo:

| Class | Rakhta hai | Example |
|---|---|---|
| \`date\` | saal, mahina, din | \`date(2025, 8, 15)\` |
| \`time\` | ghanta, minute, second | \`time(9, 30)\` |
| \`datetime\` | date + time | \`datetime(2025, 8, 15, 9, 30)\` |
| \`timedelta\` | ek avadhi | \`timedelta(days=7, hours=3)\` |

- **Ganit:** date ± timedelta → date; date − date → timedelta (\`.days\`). Dates \`<\`, \`==\` se compare hoti hain.
- **Formatting (date → text):** \`d.strftime("%d-%m-%Y")\`. **Parsing (text → date):** \`datetime.strptime("15-08-2025", "%d-%m-%Y")\`.
- **Abhi:** \`date.today()\`, \`datetime.now()\`. ISO text: \`d.isoformat()\` → "2025-08-15", \`date.fromisoformat("2025-08-15")\`.

| Code | Matlab | Example |
|---|---|---|
| \`%d\` / \`%m\` / \`%Y\` / \`%y\` | din / mahina / 4-digit saal / 2-digit saal | 15 / 08 / 2025 / 25 |
| \`%H\` / \`%I\` / \`%M\` / \`%S\` / \`%p\` | ghanta 24h / ghanta 12h / minute / second / AM-PM | 21 / 09 / 30 / 05 / PM |
| \`%A\` / \`%a\` | din ka naam / chhota | Friday / Fri |
| \`%B\` / \`%b\` | mahine ka naam / chhota | August / Aug |
| \`%j\` | saal ka din | 227 |` },

    { h: { en: 'Creating dates and reading their parts', hi: 'Dates banana aur unke hisse padhna' } },
    { title: { en: 'Independence Day', hi: 'Swatantrata Diwas' },
      code: c`from datetime import date, datetime, time

d = date(2025, 8, 15)
print(d, d.year, d.month, d.day)
print(d.weekday(), d.isoweekday(), d.strftime("%A"))
print(d.strftime("%d/%m/%Y"), d.strftime("%d %B %Y"), d.strftime("%a, %d %b %y"))
print(d.isoformat(), d.strftime("Day %j of the year"))

dt = datetime(2025, 8, 15, 21, 30, 5)
print(dt, dt.date(), dt.time())
print(dt.strftime("%I:%M %p"), dt.strftime("%H:%M:%S"))
print(time(9, 5) < time(17, 0))` },
    { how: { en: `- **Line 4** printing a date gives ISO format 2025-08-15, then its parts.
- **Line 5** \`weekday()\` counts Monday = 0 (so Friday = 4); \`isoweekday()\` counts Monday = 1 (Friday = 5); \`%A\` gives the name.
- **Line 6** three common Indian/English formats: 15/08/2025, 15 August 2025, Fri, 15 Aug 25.
- **Line 7** ISO text and the day of the year (227).
- **Lines 9–11** a datetime splits into date and time; 12-hour format → 09:30 PM.
- **Line 12** times compare too → True.`,
      hi: `- **Line 4** date print karne par ISO format 2025-08-15, phir uske hisse.
- **Line 5** \`weekday()\` Monday = 0 se ginta hai (isliye Friday = 4); \`isoweekday()\` Monday = 1 se (Friday = 5); \`%A\` naam deta hai.
- **Line 6** teen aam Indian/English formats: 15/08/2025, 15 August 2025, Fri, 15 Aug 25.
- **Line 7** ISO text aur saal ka din (227).
- **Line 9–11** datetime date aur time mein bant jaata hai; 12-ghante format → 09:30 PM.
- **Line 12** time bhi compare hote hain → True.` } },

    { h: { en: 'Date maths with timedelta', hi: 'timedelta se date ka ganit' } },
    { title: { en: 'Due dates, ages and countdowns', hi: 'Due dates, umar aur countdown' },
      code: c`from datetime import date, timedelta

issued = date(2025, 1, 25)
due = issued + timedelta(days=14)
print("Due:", due, due.strftime("%A"))

returned = date(2025, 2, 20)
late_days = (returned - due).days
print("Late by", late_days, "days, fine Rs", max(0, late_days) * 5)

birth = date(2004, 10, 2)
today = date(2025, 8, 15)
age = today.year - birth.year - ((today.month, today.day) < (birth.month, birth.day))
print("Age:", age)

exam = date(2026, 3, 1)
print("Days to exam:", (exam - today).days)
print("Leap day test:", date(2024, 2, 28) + timedelta(days=1), date(2025, 2, 28) + timedelta(days=1))` },
    { how: { en: `- **Line 4** add a duration to a date → 2025-02-08, a Saturday.
- **Lines 7–9** subtracting two dates gives a timedelta; \`.days\` is the number of days → 12 late, fine Rs 60.
- **Line 13** the classic age formula: subtract years, then subtract 1 more if this year's birthday hasn't come yet. The comparison of (month, day) **tuples** gives True/False, which counts as 1/0 → 20.
- **Line 16** a countdown in days → 198.
- **Line 17** timedelta handles leap years: 2024-02-29 vs 2025-03-01.`,
      hi: `- **Line 4** date mein avadhi jodo → 2025-02-08, Saturday.
- **Line 7–9** do dates ghatane se timedelta milta hai; \`.days\` dino ki ginti → 12 din late, fine Rs 60.
- **Line 13** umar ka classic formula: saal ghatao, phir agar is saal ka janamdin abhi nahi aaya to 1 aur ghatao. (month, day) **tuples** ka comparison True/False deta hai, jo 1/0 gina jaata hai → 20.
- **Line 16** dino mein countdown → 198.
- **Line 17** timedelta leap years sambhalta hai: 2024-02-29 vs 2025-03-01.` } },

    { h: { en: 'Parsing text into dates', hi: 'Text ko dates mein padhna' } },
    { title: { en: 'strptime and fromisoformat', hi: 'strptime aur fromisoformat' },
      code: c`from datetime import datetime, date

d1 = datetime.strptime("15-08-2025", "%d-%m-%Y").date()
d2 = datetime.strptime("Aug 15 2025 9:30PM", "%b %d %Y %I:%M%p")
d3 = date.fromisoformat("2025-12-25")
print(d1, d2, d3)
print((d3 - d1).days, "days between")

orders = ["2025-03-10", "2025-01-05", "2025-02-20"]
dates = sorted(date.fromisoformat(s) for s in orders)
print([d.strftime("%d %b") for d in dates])

try:
    datetime.strptime("31-02-2025", "%d-%m-%Y")
except ValueError as e:
    print("Invalid date:", e)` },
    { how: { en: `- **Line 3** \`strptime\` ("string parse time") reads text using the same % codes; \`.date()\` drops the time part.
- **Line 4** month names and 12-hour times can be parsed too → 2025-08-15 21:30:00.
- **Line 5** ISO text (YYYY-MM-DD) has a quick dedicated parser.
- **Line 7** 132 days between Independence Day and Christmas.
- **Lines 9–11** parse, then sort real dates (not text) → ['05 Jan', '20 Feb', '10 Mar'].
- **Lines 13–16** impossible dates raise ValueError ("day is out of range for month"), a free validity check.`,
      hi: `- **Line 3** \`strptime\` ("string parse time") wahi % codes se text padhta hai; \`.date()\` time wala hissa hata deta hai.
- **Line 4** mahine ke naam aur 12-ghante time bhi padhe ja sakte hain → 2025-08-15 21:30:00.
- **Line 5** ISO text (YYYY-MM-DD) ka alag tez parser hai.
- **Line 7** Swatantrata Diwas aur Christmas ke beech 132 din.
- **Line 9–11** padho, phir asli dates (text nahi) sort karo → ['05 Jan', '20 Feb', '10 Mar'].
- **Line 13–16** asambhav dates ValueError dete hain ("day is out of range for month"), muft validity check.` } },
    { tip: { en: `Store and exchange dates as ISO text (\`2025-08-15\`, \`2025-08-15T21:30:00\`): it sorts correctly as text and every system understands it. Convert to friendly formats like "15 Aug 2025" only for display. For time zones, Python has \`datetime.timezone\` and the \`zoneinfo\` module (e.g. "Asia/Kolkata").`,
      hi: `Dates ko ISO text (\`2025-08-15\`, \`2025-08-15T21:30:00\`) ki tarah rakho aur bhejo: text ki tarah sahi sort hota hai aur har system samajhta hai. "15 Aug 2025" jaise friendly formats sirf dikhane ke liye. Time zones ke liye Python mein \`datetime.timezone\` aur \`zoneinfo\` module hai (jaise "Asia/Kolkata").` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from datetime import date, timedelta\nprint(date(2025, 12, 30) + timedelta(days=3))', answer: '2026-01-02', out: true, why: { en: 'Crosses into the next year correctly.', hi: 'Agle saal mein sahi pahunchta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from datetime import date\nprint((date(2025, 3, 1) - date(2025, 2, 1)).days)', answer: '28', out: true, why: { en: 'February 2025 has 28 days.', hi: 'February 2025 mein 28 din.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from datetime import date\nprint(date(2025, 8, 15).strftime("%d-%m-%Y"))', answer: '15-08-2025', out: true, why: { en: 'Day, month, 4-digit year.', hi: 'Din, mahina, 4-digit saal.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from datetime import date\nprint(date(2025, 8, 18).weekday())', answer: '0', out: true, why: { en: '18 Aug 2025 is a Monday, and Monday is 0.', hi: '18 Aug 2025 Monday hai, aur Monday 0.' } },
      { q: { en: 'Which turns the text "25/12/2025" into a date?', hi: 'Kaunsa text "25/12/2025" ko date banata hai?' }, options: ['date.strftime("25/12/2025")', 'datetime.strptime("25/12/2025", "%d/%m/%Y")', 'date("25/12/2025")'], answer: 1, why: { en: 'strptime parses; strftime formats.', hi: 'strptime padhta hai; strftime format karta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from datetime import datetime\nprint(datetime(2025, 1, 1, 18, 5).strftime("%I:%M %p"))', answer: '06:05 PM', out: true, why: { en: '12-hour clock.', hi: '12-ghante ki ghadi.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Print the date `d` in the formats `15/08/2025`, `15 August 2025` and `Friday` on three lines.', hi: 'Date `d` ko `15/08/2025`, `15 August 2025` aur `Friday` formats mein teen lines mein print karo.' }, starter: 'from datetime import date\nd = date(2025, 8, 15)\n',
      test: c`assert rerun() == "15/08/2025\n15 August 2025\nFriday"`, solution: 'from datetime import date\nd = date(2025, 8, 15)\nprint(d.strftime("%d/%m/%Y"))\nprint(d.strftime("%d %B %Y"))\nprint(d.strftime("%A"))' } },
    { exercise: { task: { en: 'A library book is issued on `issued` for 14 days. Print the due date (ISO format) and the weekday name of the due date.', hi: 'Library ki kitaab `issued` par 14 din ke liye di gayi. Due date (ISO format) aur due date ke din ka naam print karo.' }, starter: 'from datetime import date, timedelta\nissued = date(2025, 1, 25)\n',
      test: c`from datetime import date, timedelta
for d in [date(2025, 1, 25), date(2024, 2, 20)]:
    due = d + timedelta(days=14)
    assert rerun(issued=d) == f"{due} {due.strftime('%A')}"`, solution: 'from datetime import date, timedelta\nissued = date(2025, 1, 25)\ndue = issued + timedelta(days=14)\nprint(due, due.strftime("%A"))' } },
    { exercise: { task: { en: 'Print the number of days between `start` and `end`.', hi: '`start` aur `end` ke beech dino ki ginti print karo.' }, starter: 'from datetime import date\nstart = date(2025, 8, 15)\nend = date(2025, 12, 25)\n',
      test: c`from datetime import date
for a, b in [(date(2025, 8, 15), date(2025, 12, 25)), (date(2024, 1, 1), date(2025, 1, 1))]:
    assert rerun(start=a, end=b) == str((b - a).days)`, solution: 'from datetime import date\nstart = date(2025, 8, 15)\nend = date(2025, 12, 25)\nprint((end - start).days)' } },
    { exercise: { task: { en: 'Write `age_on(birth, on_date)` that returns the age in whole years on a given date (birthday not yet reached → one year less).', hi: '`age_on(birth, on_date)` likho jo di gayi date par poore saalon mein umar return kare (janamdin abhi nahi aaya → ek saal kam).' }, starter: 'from datetime import date\n\ndef age_on(birth, on_date):\n    pass\n',
      test: c`from datetime import date
b = date(2004, 10, 2)
assert age_on(b, date(2025, 8, 15)) == 20
assert age_on(b, date(2025, 10, 2)) == 21
assert age_on(b, date(2025, 10, 1)) == 20
assert age_on(date(2000, 2, 29), date(2025, 3, 1)) == 25`, solution: 'from datetime import date\n\ndef age_on(birth, on_date):\n    before_birthday = (on_date.month, on_date.day) < (birth.month, birth.day)\n    return on_date.year - birth.year - before_birthday' } },
    { exercise: { task: { en: 'Late fee: due on `due`, returned on `returned`; the fine is Rs 5 per late day (0 if not late). Print the fine.', hi: 'Late fee: `due` par lautani thi, `returned` par lautayi; har late din ka Rs 5 fine (late nahi to 0). Fine print karo.' }, starter: 'from datetime import date\ndue = date(2025, 2, 8)\nreturned = date(2025, 2, 20)\n',
      test: c`from datetime import date
for d, r in [(date(2025, 2, 8), date(2025, 2, 20)), (date(2025, 2, 8), date(2025, 2, 1)), (date(2025, 2, 8), date(2025, 2, 8))]:
    assert rerun(due=d, returned=r) == str(max(0, (r - d).days) * 5)`, solution: 'from datetime import date\ndue = date(2025, 2, 8)\nreturned = date(2025, 2, 20)\nlate = (returned - due).days\nprint(max(0, late) * 5)' } },
    { exercise: { task: { en: 'Parse the text date `text` written as `DD-MM-YYYY` with `strptime` and print it in ISO format.', hi: '`DD-MM-YYYY` mein likhi text date `text` ko `strptime` se padho aur ISO format mein print karo.' }, starter: 'from datetime import datetime\ntext = "15-08-2025"\n',
      test: c`for t, w in [("15-08-2025", "2025-08-15"), ("01-01-2000", "2000-01-01")]:
    assert rerun(text=t) == w`, solution: 'from datetime import datetime\ntext = "15-08-2025"\nprint(datetime.strptime(text, "%d-%m-%Y").date())' } },
    { exercise: { task: { en: 'Write `is_valid_date(text)` that returns `True` if `text` is a real date in `DD/MM/YYYY` format, otherwise `False` (catch ValueError from strptime).', hi: '`is_valid_date(text)` likho jo `text` `DD/MM/YYYY` format mein asli date ho to `True`, warna `False` return kare (strptime ka ValueError pakdo).' }, starter: 'from datetime import datetime\n\ndef is_valid_date(text):\n    pass\n',
      test: c`cases = {"15/08/2025": True, "29/02/2024": True, "29/02/2025": False, "31/04/2025": False, "2025-08-15": False, "abc": False}
for t, w in cases.items():
    assert is_valid_date(t) == w, f"is_valid_date({t!r}) should be {w}"`, solution: 'from datetime import datetime\n\ndef is_valid_date(text):\n    try:\n        datetime.strptime(text, "%d/%m/%Y")\n        return True\n    except ValueError:\n        return False' } },
    { exercise: { task: { en: 'Sort the ISO date strings in `orders` by date and print them as `DD Mon YYYY` (e.g. `05 Jan 2025`), one per line.', hi: '`orders` ki ISO date strings ko date se sort karo aur `DD Mon YYYY` (jaise `05 Jan 2025`) ki tarah, har line mein ek, print karo.' }, starter: 'from datetime import date\norders = ["2025-03-10", "2024-12-31", "2025-01-05"]\n',
      test: c`assert rerun() == "31 Dec 2024\n05 Jan 2025\n10 Mar 2025"`, solution: 'from datetime import date\norders = ["2025-03-10", "2024-12-31", "2025-01-05"]\nfor d in sorted(date.fromisoformat(s) for s in orders):\n    print(d.strftime("%d %b %Y"))' } },
    { exercise: { task: { en: 'Print the dates of the next 7 days starting from `start` (including it), each as `Mon 18-08`, one per line.', hi: '`start` se shuru karke (use milakar) agle 7 dino ki dates, har ek `Mon 18-08` ki tarah, har line mein ek print karo.' }, starter: 'from datetime import date, timedelta\nstart = date(2025, 8, 18)\n',
      test: c`from datetime import date, timedelta
s = date(2025, 8, 18)
assert rerun() == "\n".join((s + timedelta(days=i)).strftime("%a %d-%m") for i in range(7))`, solution: 'from datetime import date, timedelta\nstart = date(2025, 8, 18)\nfor i in range(7):\n    d = start + timedelta(days=i)\n    print(d.strftime("%a %d-%m"))' } },
    { exercise: { task: { en: 'Count how many Sundays there are in the month of `year`/`month` (use a loop over days and `weekday() == 6`). Print the count.', hi: '`year`/`month` mahine mein kitne Sunday hain gino (dino par loop aur `weekday() == 6`). Ginti print karo.' }, starter: 'from datetime import date, timedelta\nyear = 2025\nmonth = 8\n',
      test: c`import calendar
for y, m in [(2025, 8), (2024, 2), (2025, 6)]:
    want = sum(1 for d in range(1, calendar.monthrange(y, m)[1] + 1) if calendar.weekday(y, m, d) == 6)
    assert rerun(year=y, month=m) == str(want)`, solution: 'from datetime import date, timedelta\nyear = 2025\nmonth = 8\nd = date(year, month, 1)\ncount = 0\nwhile d.month == month:\n    if d.weekday() == 6:\n        count += 1\n    d += timedelta(days=1)\nprint(count)' } },
    { exercise: { task: { en: 'A movie starts at `start` (a datetime) and lasts `minutes`. Print the end time as `HH:MM` (24-hour) and as `hh:mm AM/PM` on two lines.', hi: 'Movie `start` (datetime) par shuru hoti hai aur `minutes` chalti hai. End time `HH:MM` (24-ghante) aur `hh:mm AM/PM` ki tarah do lines mein print karo.' }, starter: 'from datetime import datetime, timedelta\nstart = datetime(2025, 8, 15, 21, 15)\nminutes = 165\n',
      test: c`from datetime import datetime, timedelta
for s, m in [(datetime(2025, 8, 15, 21, 15), 165), (datetime(2025, 1, 1, 9, 0), 30)]:
    e = s + timedelta(minutes=m)
    assert rerun(start=s, minutes=m) == f"{e.strftime('%H:%M')}\n{e.strftime('%I:%M %p')}"`, solution: 'from datetime import datetime, timedelta\nstart = datetime(2025, 8, 15, 21, 15)\nminutes = 165\nend = start + timedelta(minutes=minutes)\nprint(end.strftime("%H:%M"))\nprint(end.strftime("%I:%M %p"))' } },
    { exercise: { task: { en: 'Print how many hours and minutes passed between `login` and `logout` (datetimes), as `H h M m`.', hi: '`login` aur `logout` (datetimes) ke beech kitne ghante aur minute beete, `H h M m` ki tarah print karo.' }, starter: 'from datetime import datetime\nlogin = datetime(2025, 8, 15, 9, 40)\nlogout = datetime(2025, 8, 15, 18, 5)\n',
      test: c`from datetime import datetime
for a, b in [(datetime(2025, 8, 15, 9, 40), datetime(2025, 8, 15, 18, 5)), (datetime(2025, 8, 15, 23, 0), datetime(2025, 8, 16, 1, 30))]:
    mins = int((b - a).total_seconds() // 60)
    assert rerun(login=a, logout=b) == f"{mins // 60} h {mins % 60} m"`, solution: 'from datetime import datetime\nlogin = datetime(2025, 8, 15, 9, 40)\nlogout = datetime(2025, 8, 15, 18, 5)\nminutes = int((logout - login).total_seconds() // 60)\nh, m = divmod(minutes, 60)\nprint(h, "h", m, "m")' } },
    { exercise: { task: { en: 'Group the order dates in `orders` (ISO strings) by month name and print a dict `month → number of orders` in the order the months first appear.', hi: '`orders` (ISO strings) ki order dates ko mahine ke naam se group karo aur dict `month → orders ki ginti` print karo, mahine pehli baar aane ke kram mein.' }, starter: 'from datetime import date\norders = ["2025-01-05", "2025-01-20", "2025-02-03", "2025-03-15", "2025-02-28"]\n',
      test: c`assert rerun() == "{'January': 2, 'February': 2, 'March': 1}"`, solution: 'from datetime import date\norders = ["2025-01-05", "2025-01-20", "2025-02-03", "2025-03-15", "2025-02-28"]\ncounts = {}\nfor s in orders:\n    m = date.fromisoformat(s).strftime("%B")\n    counts[m] = counts.get(m, 0) + 1\nprint(counts)' } },
    { exercise: { task: { en: 'Write `is_leap(year)` (divisible by 4, except centuries unless divisible by 400) and check it against `calendar.isleap` for 1900, 2000, 2024 and 2025 by printing both results on each line.', hi: '`is_leap(year)` likho (4 se divisible, centuries chhod kar jab tak 400 se divisible na hon) aur 1900, 2000, 2024 aur 2025 ke liye har line mein dono results print karke `calendar.isleap` se milao.' }, starter: 'import calendar\n\ndef is_leap(year):\n    pass\n',
      test: c`import calendar
for y in [1900, 2000, 2024, 2025, 2100, 2400]:
    assert is_leap(y) == calendar.isleap(y), f"is_leap({y})"`, solution: 'import calendar\n\ndef is_leap(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n\nfor y in [1900, 2000, 2024, 2025]:\n    print(y, is_leap(y), calendar.isleap(y))' } },
    { exercise: { task: { en: 'Read a birth date `DD-MM-YYYY` with `input()` and print the weekday the person was born on.', hi: '`input()` se janam date `DD-MM-YYYY` padho aur print karo ki wo insaan kis din (weekday) paida hua.' }, starter: '', stdin: '02-10-2004',
      test: c`from datetime import datetime
for t in ["02-10-2004", "15-08-1947"]:
    assert rerun(_input=[t]) == datetime.strptime(t, "%d-%m-%Y").strftime("%A")`, solution: 'from datetime import datetime\nborn = datetime.strptime(input(), "%d-%m-%Y")\nprint(born.strftime("%A"))' } },
  ],
};
