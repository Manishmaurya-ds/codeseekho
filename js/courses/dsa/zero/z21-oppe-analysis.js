// DSA › Chapter 0 › Python OPPE pattern, section 3: long data analysis tasks.
// All problems and data are original, written for CodeSeekho.
import { c, p, h, tip, warn, ex, quiz, mcq, out, fn, prog, lesson } from '../kit.js';

export default lesson('zero-oppe-analysis', '0.21 Python OPPE practice 3: data analysis tasks', '0.21 Python OPPE practice 3: data analysis kaam',
  p(`The long task usually gives you a **list of records** (dictionaries or tuples) and asks **four or five questions** about it, for example "how many?", "who is best?", "average per group", "all names with …". Often one function receives the data and the name of the question.

It looks frightening because the text is long. But each question alone is only 2–4 lines, and you already know the patterns:

| Question | Pattern |
|---|---|
| how many … ? | \`sum(1 for r in data if …)\` |
| total / average … ? | \`sum(r["x"] for r in data)\`, then divide; **think about "no records"** |
| who has the most … ? | \`max(data, key=…)\`; **think about ties** |
| list of all … | comprehension, then \`sorted\` |
| per group … | dict: group → total or list |

**Order of work:** first write the skeleton with all questions and empty answers, then fill them one after the other and test each.`,
    `Lambe kaam mein aam taur par **records ki list** (dictionaries ya tuples) milti hai aur uspar **chaar-paanch sawaal**, jaise "kitne?", "sabse accha kaun?", "har group ka ausat", "sab naam jinme …". Aksar ek function ko data aur sawaal ka naam milta hai.

Text lamba hai isliye dar lagta hai. Par har sawaal akela sirf 2–4 lines ka hai, aur patterns tum jaante ho:

| Sawaal | Pattern |
|---|---|
| kitne … ? | \`sum(1 for r in data if …)\` |
| kul / ausat … ? | \`sum(r["x"] for r in data)\`, phir divide; **"koi record nahi" socho** |
| sabse zyada … kaun? | \`max(data, key=…)\`; **barabari socho** |
| sab … ki list | comprehension, phir \`sorted\` |
| har group … | dict: group → total ya list |

**Kaam ka kram:** pehle sab sawaalon ka dhaancha khaali jawabon ke saath likho, phir ek-ek bharo aur har ek test karo.`),
  h('A complete solved task', 'Ek poora hal kiya kaam'),
  p(`**Task.** \`trips\` is a list of dictionaries with the keys \`driver\`, \`km\`, \`rupees\`. Write \`taxi_report(trips, question)\`:

- \`"count"\` → number of trips
- \`"long"\` → sorted list of the different drivers who had a trip of more than 20 km
- \`"best"\` → the driver with the highest total income (ties: alphabetically first), or \`None\` without trips
- \`"rate"\` → dict driver → rupees per km, rounded to 2 digits`,
    `**Kaam.** \`trips\` dictionaries ki list hai, keys \`driver\`, \`km\`, \`rupees\`. \`taxi_report(trips, question)\` likho:

- \`"count"\` → trips ki ginti
- \`"long"\` → un alag drivers ki sorted list jinki koi trip 20 km se zyada thi
- \`"best"\` → sabse zyada kul kamaai wala driver (barabar ho to alphabetical pehla), trips na hon to \`None\`
- \`"rate"\` → dict driver → rupaye per km, 2 digits tak round`),
  ex('The solution, built in blocks', 'Solution, blocks mein', c`def taxi_report(trips, question):
    if question == "count":
        return len(trips)

    if question == "long":
        return sorted({t["driver"] for t in trips if t["km"] > 20})

    # the other two questions need totals per driver
    km, rupees = {}, {}
    for t in trips:
        d = t["driver"]
        km[d] = km.get(d, 0) + t["km"]
        rupees[d] = rupees.get(d, 0) + t["rupees"]

    if question == "best":
        if not trips:
            return None
        return min(rupees, key=lambda d: (-rupees[d], d))

    if question == "rate":
        return {d: round(rupees[d] / km[d], 2) for d in km}

trips = [
    {"driver": "Ravi", "km": 12, "rupees": 240},
    {"driver": "Asha", "km": 25, "rupees": 400},
    {"driver": "Ravi", "km": 8, "rupees": 160},
]
for q in ["count", "long", "best", "rate"]:
    print(q, taxi_report(trips, q))
print(taxi_report([], "best"))`,
    `- Each question is a separate block that ends with \`return\`. A mistake in one block doesn't destroy the others.
- \`{t["driver"] for …}\` is a **set comprehension**: every driver only once.
- Totals per group are calculated once and used for two questions.
- Ties: \`min\` with the key \`(-total, name)\` takes the highest total and, for equal totals, the alphabetically first name. \`max\` could not do that so easily.
- Ravi: 400 rupees for 20 km = 20.0 per km. Asha: 400 for 25 km = 16.0. Both earned 400, so "Asha" is the best by name.
- The last line tests the empty case.`,
    `- Har sawaal alag block hai jo \`return\` par khatam hota hai. Ek block ki galti doosron ko nahi bigaadti.
- \`{t["driver"] for …}\` **set comprehension** hai: har driver ek hi baar.
- Har group ka total ek baar nikaalte hain aur do sawaalon mein use karte hain.
- Barabari: key \`(-total, name)\` ke saath \`min\` sabse bada total leta hai, aur barabar ho to alphabetical pehla naam. \`max\` se ye itna aasaan nahi.
- Ravi: 20 km ke 400 rupaye = 20.0 per km. Asha: 25 km ke 400 = 16.0. Dono ne 400 kamaye, isliye naam se "Asha" best.
- Aakhri line khaali case test karti hai.`),
  quiz(
    mcq('`max(people, key=lambda p: p["age"])` returns…', '`max(people, key=lambda p: p["age"])` kya deta hai?', [['the whole record of the oldest person', 'sabse bade insaan ka poora record'], ['the age', 'age'], ['the position', 'position']], 0, 'Add ["name"] at the end to get the name.', 'Naam ke liye ant mein ["name"] lagao.'),
    out('data = [("a", 3), ("b", 5), ("c", 5)]\nprint(max(data, key=lambda t: t[1])[0])', 'b', 'With equal keys max takes the first one it meets.', 'Key barabar ho to max pehla milne wala leta hai.'),
    mcq('What must you ask before writing `sum(x) / len(x)`?', '`sum(x) / len(x)` likhne se pehle kya poochna hai?', [['Can x be empty?', 'Kya x khaali ho sakta hai?'], ['Is x sorted?', 'Kya x sorted hai?'], ['Is x a set?', 'Kya x set hai?']], 0, 'Otherwise: ZeroDivisionError.', 'Warna: ZeroDivisionError.'),
  ),

  h('Practice: one function, many questions', 'Practice: ek function, kai sawaal'),
  fn({ en: '**Library.** `loans` is a list of dicts with `member`, `book`, `days`. Write `library_report(loans, question)`:\n\n- `"late"` → sorted list of the different members with a loan of more than 14 days\n- `"fine"` → total fine: 2 rupees for each day above 14\n- `"popular"` → the book that was borrowed most often (ties: alphabetically first), `None` without loans\n- `"average"` → average days as a float, 0 without loans', hi: '**Library.** `loans` dicts ki list hai: `member`, `book`, `days`. `library_report(loans, question)` likho:\n\n- `"late"` → 14 din se zyada loan wale alag members ki sorted list\n- `"fine"` → kul fine: 14 se upar har din ke 2 rupaye\n- `"popular"` → sabse zyada baar li gayi book (barabar: alphabetical pehli), loans na hon to `None`\n- `"average"` → ausat days float mein, loans na hon to 0', sig: 'library_report(loans, question)', sol: c`def library_report(loans, question):
    if question == "late":
        return sorted({x["member"] for x in loans if x["days"] > 14})
    if question == "fine":
        return sum(2 * (x["days"] - 14) for x in loans if x["days"] > 14)
    if question == "popular":
        count = {}
        for x in loans:
            count[x["book"]] = count.get(x["book"], 0) + 1
        return min(count, key=lambda b: (-count[b], b)) if count else None
    if question == "average":
        return sum(x["days"] for x in loans) / len(loans) if loans else 0`, gen: '([{"member": R.choice(["asha", "ravi", "bina"]), "book": R.choice(["Heaps", "Graphs", "Trees"]), "days": R.randint(1, 30)} for _ in range(R.randint(0, 6))], R.choice(["late", "fine", "popular", "average"]))', n: 60, ex: ['library_report([{"member": "asha", "book": "Heaps", "days": 20}, {"member": "ravi", "book": "Trees", "days": 3}], "fine") == 12', 'library_report([], "popular") is None'] }),
  fn({ en: '**Cricket.** `innings` is a list of tuples `(player, runs, balls, out)`; `out` is True or False. Write `batting_report(innings, question)`:\n\n- `"total"` → dict player → total runs\n- `"fifties"` → sorted list of the different players with an innings of 50 or more\n- `"average"` → dict player → runs per dismissal (`out` True) as a float; players who were never out get `None`\n- `"fastest"` → the player of the innings with the best runs/balls (balls ≥ 1; ties: the first in the list), `None` for no innings', hi: '**Cricket.** `innings` tuples `(player, runs, balls, out)` ki list hai; `out` True ya False. `batting_report(innings, question)` likho:\n\n- `"total"` → dict player → kul runs\n- `"fifties"` → 50 ya zyada ki innings wale alag players ki sorted list\n- `"average"` → dict player → runs per out (`out` True) float mein; jo kabhi out nahi hue unke liye `None`\n- `"fastest"` → sabse acche runs/balls wali innings ka player (balls ≥ 1; barabar: list mein pehla), innings na hon to `None`', sig: 'batting_report(innings, question)', sol: c`def batting_report(innings, question):
    if question == "fifties":
        return sorted({p for p, runs, balls, was_out in innings if runs >= 50})
    if question == "fastest":
        if not innings:
            return None
        return max(innings, key=lambda t: t[1] / t[2])[0]
    total, outs = {}, {}
    for p, runs, balls, was_out in innings:
        total[p] = total.get(p, 0) + runs
        outs[p] = outs.get(p, 0) + (1 if was_out else 0)
    if question == "total":
        return total
    if question == "average":
        return {p: total[p] / outs[p] if outs[p] else None for p in total}`, gen: '([(R.choice(["Rohan", "Virat", "Smriti"]), R.randint(0, 90), R.randint(1, 60), R.choice([True, True, False])) for _ in range(R.randint(0, 6))], R.choice(["total", "fifties", "average", "fastest"]))', n: 60, ex: ['batting_report([("Smriti", 60, 40, True), ("Smriti", 20, 30, False)], "average") == {"Smriti": 80.0}'] }),
  fn({ en: '**Hostel mess.** `meals` is a dict day → list of `(student, dish, rating)` with ratings 1–5. Write `mess_report(meals, question)`:\n\n- `"busiest"` → the day with the most entries (ties: first in the dict), `None` for an empty dict\n- `"dishes"` → dict dish → average rating rounded to 1 digit\n- `"loyal"` → sorted list of the students who ate on **every** day\n- `"bad"` → sorted list of `(day, dish)` pairs without repeats for ratings of 1', hi: '**Hostel mess.** `meals` dict hai: day → `(student, dish, rating)` ki list, rating 1–5. `mess_report(meals, question)` likho:\n\n- `"busiest"` → sabse zyada entries wala day (barabar: dict mein pehla), khaali dict par `None`\n- `"dishes"` → dict dish → ausat rating 1 digit tak round\n- `"loyal"` → jin students ne **har** din khaya unki sorted list\n- `"bad"` → rating 1 wali `(day, dish)` jodiyon ki sorted list bina dohraaye', sig: 'mess_report(meals, question)', sol: c`def mess_report(meals, question):
    if question == "busiest":
        return max(meals, key=lambda d: len(meals[d])) if meals else None
    if question == "dishes":
        ratings = {}
        for entries in meals.values():
            for student, dish, rating in entries:
                ratings.setdefault(dish, []).append(rating)
        return {d: round(sum(r) / len(r), 1) for d, r in ratings.items()}
    if question == "loyal":
        if not meals:
            return []
        days = [{s for s, dish, rating in entries} for entries in meals.values()]
        common = days[0]
        for d in days[1:]:
            common = common & d
        return sorted(common)
    if question == "bad":
        return sorted({(day, dish) for day, entries in meals.items() for s, dish, rating in entries if rating == 1})`, gen: '({d: [(R.choice(["asha", "ravi", "bina"]), R.choice(["dal", "rice", "roti"]), R.randint(1, 5)) for _ in range(R.randint(0, 5))] for d in ["Mon", "Tue", "Wed"][:R.randint(0, 3)]}, R.choice(["busiest", "dishes", "loyal", "bad"]))', n: 60, ex: ['mess_report({"Mon": [("asha", "dal", 1)], "Tue": [("asha", "rice", 4), ("ravi", "dal", 4)]}, "loyal") == ["asha"]'] }),
  fn({ en: '**Weather station.** `temps` is a list with one temperature per day. Write `weather_report(temps, question)`:\n\n- `"swing"` → the largest change between two following days (absolute value), 0 with fewer than 2 days\n- `"hot spell"` → the length of the longest run of days with 35 or more\n- `"above"` → number of days warmer than the average of all days (0 without days)\n- `"records"` → list of the positions with a temperature higher than on all days before (day 0 counts)', hi: '**Mausam station.** `temps` mein har din ka ek temperature hai. `weather_report(temps, question)` likho:\n\n- `"swing"` → lagataar do dinon ke beech sabse bada badlaav (absolute), 2 se kam din hon to 0\n- `"hot spell"` → 35 ya zyada wale dinon ki sabse lambi lagataar line\n- `"above"` → sab dinon ke ausat se garam dinon ki ginti (din na hon to 0)\n- `"records"` → un positions ki list jahan temperature pehle ke sab dinon se zyada hai (din 0 bhi)', sig: 'weather_report(temps, question)', sol: c`def weather_report(temps, question):
    if question == "swing":
        return max((abs(b - a) for a, b in zip(temps, temps[1:])), default=0)
    if question == "hot spell":
        best = run = 0
        for t in temps:
            run = run + 1 if t >= 35 else 0
            best = max(best, run)
        return best
    if question == "above":
        if not temps:
            return 0
        average = sum(temps) / len(temps)
        return sum(1 for t in temps if t > average)
    if question == "records":
        out = []
        high = None
        for i, t in enumerate(temps):
            if high is None or t > high:
                high = t
                out.append(i)
        return out`, gen: '(rand_list(R, lo=30, hi=40), R.choice(["swing", "hot spell", "above", "records"]))', n: 60, ex: ['weather_report([34, 36, 37, 30, 38], "hot spell") == 2', 'weather_report([34, 36, 37, 30, 38], "swing") == 8'], hint: ['`max(..., default=0)` gives 0 when there is nothing to compare.', '`max(..., default=0)` milane ko kuch na ho to 0 deta hai.'] }),
  fn({ en: '**Video channel.** `videos` is a list of dicts with `title`, `views`, `likes`, `minutes`. Write `channel_report(videos, question)`:\n\n- `"minutes"` → total watched minutes: views × minutes, added up\n- `"loved"` → sorted titles of the videos whose likes are at least 10% of the views (views ≥ 1)\n- `"top3"` → the titles of the three videos with the most views, most first (ties: by title)\n- `"short vs long"` → tuple (average views of videos up to 5 minutes, average views of longer ones); an empty group gives 0', hi: '**Video channel.** `videos` dicts ki list: `title`, `views`, `likes`, `minutes`. `channel_report(videos, question)` likho:\n\n- `"minutes"` → kul dekhe gaye minutes: views × minutes ka jod\n- `"loved"` → jin videos ke likes views ke kam se kam 10% hon unke titles sorted (views ≥ 1)\n- `"top3"` → sabse zyada views wali teen videos ke titles, zyada pehle (barabar: title se)\n- `"short vs long"` → tuple (5 minute tak ki videos ke ausat views, lambi walon ke ausat views); khaali group par 0', sig: 'channel_report(videos, question)', sol: c`def channel_report(videos, question):
    if question == "minutes":
        return sum(v["views"] * v["minutes"] for v in videos)
    if question == "loved":
        return sorted(v["title"] for v in videos if v["likes"] * 10 >= v["views"])
    if question == "top3":
        ranked = sorted(videos, key=lambda v: (-v["views"], v["title"]))
        return [v["title"] for v in ranked[:3]]
    if question == "short vs long":
        short = [v["views"] for v in videos if v["minutes"] <= 5]
        long = [v["views"] for v in videos if v["minutes"] > 5]
        return (sum(short) / len(short) if short else 0, sum(long) / len(long) if long else 0)`, gen: '([{"title": t, "views": R.randint(1, 6) * 100, "likes": R.randint(0, 80), "minutes": R.randint(1, 10)} for t in R.sample(["bfs", "dfs", "heap", "trie", "sort"], R.randint(0, 5))], R.choice(["minutes", "loved", "top3", "short vs long"]))', n: 60, ex: ['channel_report([{"title": "bfs", "views": 200, "likes": 20, "minutes": 4}], "loved") == ["bfs"]'] }),
  fn({ en: '**Web server log.** `log` is a list of texts `"minute user page status"`, e.g. `"12 asha /home 200"`. Write `log_report(log, question)`:\n\n- `"errors"` → number of lines with a status of 400 or more\n- `"pages"` → dict page → number of **different** users\n- `"first"` → dict user → the first page they opened (the log is in time order)\n- `"rush"` → the 10-minute block (`minute // 10`) with the most lines, ties: the earliest; `None` for an empty log', hi: '**Web server log.** `log` `"minute user page status"` texts ki list hai, jaise `"12 asha /home 200"`. `log_report(log, question)` likho:\n\n- `"errors"` → 400 ya zyada status wali lines ki ginti\n- `"pages"` → dict page → **alag** users ki ginti\n- `"first"` → dict user → jo page unhone pehle khola (log samay ke kram mein)\n- `"rush"` → sabse zyada lines wala 10-minute block (`minute // 10`), barabar: sabse pehla; khaali log par `None`', sig: 'log_report(log, question)', sol: c`def log_report(log, question):
    rows = [line.split() for line in log]
    if question == "errors":
        return sum(1 for minute, user, page, status in rows if int(status) >= 400)
    if question == "pages":
        users = {}
        for minute, user, page, status in rows:
            users.setdefault(page, set()).add(user)
        return {page: len(u) for page, u in users.items()}
    if question == "first":
        first = {}
        for minute, user, page, status in rows:
            if user not in first:
                first[user] = page
        return first
    if question == "rush":
        blocks = {}
        for minute, user, page, status in rows:
            b = int(minute) // 10
            blocks[b] = blocks.get(b, 0) + 1
        return min(blocks, key=lambda b: (-blocks[b], b)) if blocks else None`, gen: '([f"{m} {R.choice([\'asha\', \'ravi\', \'bina\'])} {R.choice([\'/home\', \'/dsa\', \'/sql\'])} {R.choice([200, 200, 301, 404, 500])}" for m in sorted(R.randint(0, 59) for _ in range(R.randint(0, 8)))], R.choice(["errors", "pages", "first", "rush"]))', n: 60, ex: ['log_report(["3 asha /home 200", "12 asha /dsa 404", "14 ravi /home 200"], "rush") == 1', 'log_report(["3 asha /home 200", "12 asha /dsa 404", "14 ravi /home 200"], "pages") == {"/home": 2, "/dsa": 1}'] }),
  fn({ en: '**Railway bookings.** `bookings` is a list of dicts with `pnr`, `train`, `seats`, `price` (for one seat), `cancelled` (True/False). Write `railway_report(bookings, question)`:\n\n- `"income"` → seats × price of all bookings that are not cancelled, plus 20% of it for cancelled ones\n- `"full"` → sorted list of the trains with 100 or more seats booked (cancelled ones don\'t count)\n- `"rate"` → percentage of cancelled bookings rounded to 1 digit (0.0 without bookings)\n- `"biggest"` → the `pnr` of the booking with the most seats, cancelled or not (ties: the smaller pnr), `None` without bookings', hi: '**Railway bookings.** `bookings` dicts ki list: `pnr`, `train`, `seats`, `price` (ek seat ka), `cancelled` (True/False). `railway_report(bookings, question)` likho:\n\n- `"income"` → jo cancel nahi hue unka seats × price, aur cancelled walon ka uska 20%\n- `"full"` → 100 ya zyada booked seats wali trains ki sorted list (cancelled nahi ginte)\n- `"rate"` → cancelled bookings ka percent 1 digit tak round (bookings na hon to 0.0)\n- `"biggest"` → sabse zyada seats wali booking ka `pnr`, cancelled ho ya nahi (barabar: chhota pnr), bookings na hon to `None`', sig: 'railway_report(bookings, question)', sol: c`def railway_report(bookings, question):
    if question == "income":
        total = 0
        for b in bookings:
            amount = b["seats"] * b["price"]
            total += amount * 0.2 if b["cancelled"] else amount
        return total
    if question == "full":
        seats = {}
        for b in bookings:
            if not b["cancelled"]:
                seats[b["train"]] = seats.get(b["train"], 0) + b["seats"]
        return sorted(t for t, n in seats.items() if n >= 100)
    if question == "rate":
        if not bookings:
            return 0.0
        return round(100 * sum(1 for b in bookings if b["cancelled"]) / len(bookings), 1)
    if question == "biggest":
        if not bookings:
            return None
        return min(bookings, key=lambda b: (-b["seats"], b["pnr"]))["pnr"]`, gen: '([{"pnr": p, "train": R.choice(["Rajdhani", "Duronto", "Tejas"]), "seats": R.randint(1, 8) * 10, "price": R.randint(1, 9) * 100, "cancelled": R.random() < 0.3} for p in R.sample(range(1000, 1050), R.randint(0, 7))], R.choice(["income", "full", "rate", "biggest"]))', n: 60, ex: ['railway_report([{"pnr": 1001, "train": "Tejas", "seats": 2, "price": 500, "cancelled": True}], "income") == 200.0', 'railway_report([], "rate") == 0.0'] }),
  fn({ en: '**Points on a map.** `points` is a dict name → `(x, y)`. Write `map_report(points, question)`:\n\n- `"box"` → `(smallest x, smallest y, largest x, largest y)`; `None` without points\n- `"quadrants"` → dict 1–4 → sorted list of names (1: x > 0, y > 0; 2: x < 0, y > 0; 3: both < 0; 4: x > 0, y < 0); points on an axis are left out, only quadrants that occur\n- `"centre"` → `(average x, average y)` rounded to 2 digits, `None` without points\n- `"twins"` → sorted list of the names that share their place with another name', hi: '**Map par points.** `points` dict hai: naam → `(x, y)`. `map_report(points, question)` likho:\n\n- `"box"` → `(sabse chhota x, sabse chhota y, sabse bada x, sabse bada y)`; points na hon to `None`\n- `"quadrants"` → dict 1–4 → naamon ki sorted list (1: x > 0, y > 0; 2: x < 0, y > 0; 3: dono < 0; 4: x > 0, y < 0); axis wale points chhod do, sirf jo quadrants aate hain\n- `"centre"` → `(ausat x, ausat y)` 2 digits tak round, points na hon to `None`\n- `"twins"` → un naamon ki sorted list jo kisi aur ke saath ek hi jagah par hain', sig: 'map_report(points, question)', sol: c`def map_report(points, question):
    xs = [x for x, y in points.values()]
    ys = [y for x, y in points.values()]
    if question == "box":
        return (min(xs), min(ys), max(xs), max(ys)) if points else None
    if question == "centre":
        if not points:
            return None
        return round(sum(xs) / len(xs), 2), round(sum(ys) / len(ys), 2)
    if question == "quadrants":
        groups = {}
        for name in sorted(points):
            x, y = points[name]
            if x == 0 or y == 0:
                continue
            if y > 0:
                q = 1 if x > 0 else 2
            else:
                q = 3 if x < 0 else 4
            groups.setdefault(q, []).append(name)
        return groups
    if question == "twins":
        places = list(points.values())
        return sorted(name for name, place in points.items() if places.count(place) > 1)`, gen: '({n: (R.randint(-2, 2), R.randint(-2, 2)) for n in R.sample("ABCDEFG", R.randint(0, 7))}, R.choice(["box", "quadrants", "centre", "twins"]))', n: 60, ex: ['map_report({"A": (1, 2), "B": (-1, 4), "C": (1, 2)}, "twins") == ["A", "C"]'] }),
  fn({ en: '**Task board.** `commands` is a list of texts: `"add TITLE"`, `"done N"`, `"remove N"`, `"rename N TITLE"`. N is the number of the task in the current list, starting at 1; commands with a wrong N are ignored. Tasks start as not done. Return the final list of texts `"[x] TITLE"` (done) or `"[ ] TITLE"`. Titles may contain spaces.', hi: '**Task board.** `commands` texts ki list hai: `"add TITLE"`, `"done N"`, `"remove N"`, `"rename N TITLE"`. N abhi ki list mein task ka number hai, 1 se; galat N wale commands chhod do. Tasks shuru mein done nahi. Aakhri list return karo: `"[x] TITLE"` (done) ya `"[ ] TITLE"`. Title mein spaces ho sakte hain.', sig: 'task_board(commands)', one: true, sol: c`def task_board(commands):
    tasks = []                           # each task: [title, done]
    for line in commands:
        word, rest = line.split(" ", 1)  # cut only at the first space
        if word == "add":
            tasks.append([rest, False])
            continue
        parts = rest.split(" ", 1)
        i = int(parts[0]) - 1
        if not 0 <= i < len(tasks):
            continue
        if word == "done":
            tasks[i][1] = True
        elif word == "remove":
            tasks.pop(i)
        else:
            tasks[i][0] = parts[1]
    return [f"[{'x' if done else ' '}] {title}" for title, done in tasks]`, gen: '[R.choice([f"add {R.choice([\'learn heaps\', \'eat\', \'call home now\'])}", f"add {R.choice([\'sleep\', \'write code\'])}", f"done {R.randint(1, 4)}", f"remove {R.randint(1, 4)}", f"rename {R.randint(1, 4)} new title"]) for _ in range(R.randint(1, 9))]', n: 50, ex: ['task_board(["add learn heaps", "add eat", "done 1", "rename 2 eat dal", "done 9"]) == ["[x] learn heaps", "[ ] eat dal"]'], hint: ['`line.split(" ", 1)` cuts only once, so a title with spaces stays in one piece.', '`line.split(" ", 1)` sirf ek baar kaat-ta hai, isliye spaces wala title ek tukda rehta hai.'] }),
  prog({ en: '**Report from input.** Read `n`, then `n` lines `name,subject,marks`. Print one line per student in alphabetical order: `name total best_subject` (ties: the alphabetically first subject). Then print `topper: name` for the highest total (ties: alphabetically first) and `failed: a, b` with the students who have **any** mark below 35, alphabetically, or `failed: -`.', hi: '**Input se report.** `n` padho, phir `n` lines `name,subject,marks`. Har student ki ek line alphabetical print karo: `name total best_subject` (barabar: alphabetical pehla subject). Phir sabse bade total ke liye `topper: name` (barabar: alphabetical pehla) aur `failed: a, b` jinka **koi bhi** mark 35 se kam ho, alphabetical, ya `failed: -`.', inputs: ['4\nravi,sql,30\nasha,dsa,90\nravi,dsa,95\nasha,sql,80'], gen: '(lambda rows: f"{len(rows)}\\n" + "\\n".join(rows))([f"{a},{b},{R.randint(20, 99)}" for a, b in R.sample([(a, b) for a in ["asha", "ravi", "bina"] for b in ["dsa", "sql", "web"]], R.randint(1, 9))])', sol: c`n = int(input())
marks = {}
for _ in range(n):
    name, subject, m = input().split(",")
    marks.setdefault(name, {})[subject] = int(m)
for name in sorted(marks):
    subjects = marks[name]
    best = min(subjects, key=lambda s: (-subjects[s], s))
    print(name, sum(subjects.values()), best)
topper = min(marks, key=lambda x: (-sum(marks[x].values()), x))
print("topper:", topper)
failed = sorted(x for x in marks if min(marks[x].values()) < 35)
print("failed:", ", ".join(failed) if failed else "-")` }),
);
