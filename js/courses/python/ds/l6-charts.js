// Python › Data science › 6. Charts with matplotlib (and pandas plotting). Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'charts-matplotlib',
  title: { en: 'Charts with matplotlib: line, bar, histogram, scatter and dashboards', hi: 'matplotlib se charts: line, bar, histogram, scatter aur dashboards' },
  blocks: [
    { en: `A good chart shows in two seconds what a table hides: a trend, a winner, an outlier. **matplotlib** is Python's main plotting library; pandas and seaborn are built on top of it. Charts you draw here appear below the code.

**Anatomy:** a **Figure** is the whole picture; it contains one or more **Axes** (individual charts), each with a title, x/y labels, ticks, and a legend.

The recommended way to start every chart:

\`fig, ax = plt.subplots()\` then call methods on \`ax\`: \`ax.plot\`, \`ax.bar\`, \`ax.set_title\`…

**Which chart?**

| Question | Chart | matplotlib |
|---|---|---|
| How does it change over time? | line | \`ax.plot(x, y)\` |
| Which category is bigger? | bar (sorted) | \`ax.bar\` / \`ax.barh\` |
| How are values spread out? | histogram, box plot | \`ax.hist\`, \`ax.boxplot\` |
| Are two numbers related? | scatter | \`ax.scatter(x, y)\` |
| What share of the whole? | stacked bar (pie only for 2–4 parts) | \`ax.bar(..., bottom=...)\`, \`ax.pie\` |

**Rules for honest, readable charts:** the title states the point ("Patna sold the most in March"), axes have labels **with units**, bar charts start at zero, bars are sorted, colours mean something, no 3-D effects.`,
      hi: `Achha chart do second mein wo dikhata hai jo table chhupa leti hai: trend, jeetne wala, anokhi value. **matplotlib** Python ki mukhya plotting library hai; pandas aur seaborn isi par bane hain. Yahan banaye charts code ke neeche dikhte hain.

**Banaavat:** **Figure** poori tasveer hai; usme ek ya zyada **Axes** (alag charts) hote hain, har ek mein title, x/y labels, ticks, aur legend.

Har chart shuru karne ka sujhaaya tareeka:

\`fig, ax = plt.subplots()\` phir \`ax\` par methods bulao: \`ax.plot\`, \`ax.bar\`, \`ax.set_title\`…

**Kaunsa chart?**

| Sawaal | Chart | matplotlib |
|---|---|---|
| Samay ke saath kaise badalta hai? | line | \`ax.plot(x, y)\` |
| Kaunsi category badi hai? | bar (sorted) | \`ax.bar\` / \`ax.barh\` |
| Values kaise faili hain? | histogram, box plot | \`ax.hist\`, \`ax.boxplot\` |
| Do numbers jude hain? | scatter | \`ax.scatter(x, y)\` |
| Poore mein hissa kitna? | stacked bar (pie sirf 2–4 hisson ke liye) | \`ax.bar(..., bottom=...)\`, \`ax.pie\` |

**Imaandaar, padhne laayak charts ke niyam:** title baat bataye ("March mein Patna ne sabse zyada becha"), axes par **units ke saath** labels, bar charts zero se shuru, bars sorted, rangon ka matlab ho, 3-D effects nahi.` },

    { h: { en: 'Line charts: trends over time', hi: 'Line charts: samay ke saath trends' } },
    { title: { en: 'Monthly sales of two shops', hi: 'Do dukaano ki mahine-war sales' },
      code: c`import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
varanasi = [42, 48, 51, 49, 60, 72]
patna = [35, 39, 47, 55, 58, 61]

fig, ax = plt.subplots(figsize=(7, 4))
ax.plot(months, varanasi, marker="o", label="Varanasi")
ax.plot(months, patna, marker="s", linestyle="--", label="Patna")
ax.set_title("Both shops grew; Varanasi jumped in June")
ax.set_xlabel("Month")
ax.set_ylabel("Sales (Rs thousand)")
ax.legend()
ax.grid(alpha=0.3)
plt.show()
print(len(ax.lines), ax.get_title())` },
    { how: { en: `- **Line 7** \`plt.subplots\` creates the Figure and one Axes; \`figsize\` is (width, height) in inches.
- **Lines 8–9** each \`ax.plot\` call adds a line. \`marker\` marks each point; \`linestyle="--"\` dashes the second line; \`label\` is the text for the legend.
- **Lines 10–12** a title that states the finding, and axis labels with units.
- **Line 13** \`legend()\` shows which line is which (using the labels).
- **Line 14** a faint grid helps read values.
- **Line 15** \`plt.show()\` displays the chart (here it appears below the code).
- **Line 16** charts are objects you can inspect → 2 Both shops grew; Varanasi jumped in June.`,
      hi: `- **Line 7** \`plt.subplots\` Figure aur ek Axes banata hai; \`figsize\` inches mein (width, height) hai.
- **Line 8–9** har \`ax.plot\` call ek line jodti hai. \`marker\` har point chinhit karta hai; \`linestyle="--"\` doosri line ko dash banata hai; \`label\` legend ka text hai.
- **Line 10–12** khoj batane wala title, aur units ke saath axis labels.
- **Line 13** \`legend()\` batata hai kaunsi line kaunsi hai (labels se).
- **Line 14** halki grid values padhne mein madad karti hai.
- **Line 15** \`plt.show()\` chart dikhata hai (yahan code ke neeche aata hai).
- **Line 16** charts objects hain jinhe dekh sakte ho → 2 Both shops grew; Varanasi jumped in June.` } },

    { h: { en: 'Bar charts: comparing categories', hi: 'Bar charts: categories ki tulna' } },
    { title: { en: 'Sorted horizontal bars with labels', hi: 'Labels ke saath sorted horizontal bars' },
      code: c`import matplotlib.pyplot as plt

cities = ["Lucknow", "Patna", "Varanasi", "Pune", "Delhi"]
revenue = [610, 2750, 1800, 950, 2100]

pairs = sorted(zip(revenue, cities))
values = [v for v, _ in pairs]
names = [n for _, n in pairs]

fig, ax = plt.subplots(figsize=(6, 3.5))
bars = ax.barh(names, values, color=["#bbb"] * 4 + ["#1f77b4"])
ax.bar_label(bars, padding=3)
ax.set_title("Patna earns the most")
ax.set_xlabel("Revenue (Rs)")
ax.set_xlim(0, 3200)
plt.show()
print([round(b.get_width()) for b in bars])` },
    { how: { en: `- **Lines 6–8** sort cities by revenue so the chart reads like a ranking.
- **Line 11** \`barh\` draws horizontal bars, easy to read when names are long. The first bar is at the bottom, so ascending data puts the biggest at the top. Only the winner gets a strong colour; the rest are grey, so the eye goes straight to the point.
- **Line 12** \`bar_label\` writes each value at the end of its bar.
- **Line 15** fix the axis range: bars must start at 0, and the extra room fits the labels.
- **Line 17** → [610, 950, 1800, 2100, 2750].

Use \`ax.bar(x, heights)\` for vertical bars (good for a few short labels or time periods).`,
      hi: `- **Line 6–8** cities ko revenue se sort karo taaki chart ranking ki tarah padha jaaye.
- **Line 11** \`barh\` horizontal bars banata hai, lambe naamon mein padhna aasaan. Pehla bar neeche hota hai, isliye badhte kram ka data sabse bade ko upar rakhta hai. Sirf jeetne wale ko gehra rang; baaki grey, taaki nazar seedhe baat par jaaye.
- **Line 12** \`bar_label\` har bar ke sire par value likhta hai.
- **Line 15** axis range tay karo: bars 0 se shuru hone chahiye, aur extra jagah mein labels aate hain.
- **Line 17** → [610, 950, 1800, 2100, 2750].

Vertical bars ke liye \`ax.bar(x, heights)\` use karo (kuch chhote labels ya samay ke liye achha).` } },

    { h: { en: 'Distributions: histograms and box plots', hi: 'Distributions: histograms aur box plots' } },
    { title: { en: 'How are the marks spread?', hi: 'Marks kaise faile hain?' },
      code: c`import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(7)
class_a = rng.normal(68, 10, 200).clip(0, 100)
class_b = rng.normal(74, 6, 200).clip(0, 100)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))
ax1.hist(class_a, bins=15, color="#1f77b4", edgecolor="white")
ax1.axvline(class_a.mean(), color="red", linestyle="--", label=f"mean {class_a.mean():.1f}")
ax1.set_title("Class A marks")
ax1.set_xlabel("Marks")
ax1.set_ylabel("Number of students")
ax1.legend()

ax2.boxplot([class_a, class_b])
ax2.set_xticks([1, 2], ["Class A", "Class B"])
ax2.set_title("B is higher and more consistent")
ax2.set_ylabel("Marks")
fig.tight_layout()
plt.show()
print(len(ax1.patches), class_b.std() < class_a.std())` },
    { how: { en: `- **Lines 4–6** 200 random marks per class, as if from a real exam (bell-shaped around 68 and 74).
- **Line 8** \`plt.subplots(1, 2)\` makes **two** Axes side by side; unpack them into \`ax1, ax2\`.
- **Line 9** a **histogram** splits the range into 15 **bins** and draws how many values fall in each. It shows the shape: where most students are, and how wide the spread is.
- **Line 10** \`axvline\` draws a vertical line, here at the mean.
- **Line 16** a **box plot** summarises a distribution: the box spans the middle 50% (25th to 75th percentile), the line inside is the median, whiskers show the range, and dots are outliers. Great for comparing groups.
- **Line 17** \`set_xticks(positions, labels)\` names the boxes.
- **Line 20** \`tight_layout\` stops titles and labels from overlapping.
- **Line 22** → 15 True: 15 bars, and class B's spread is smaller.`,
      hi: `- **Line 4–6** har class ke 200 random marks, jaise asli exam se (68 aur 74 ke aas-paas ghanta-aakaar).
- **Line 8** \`plt.subplots(1, 2)\` saath-saath **do** Axes banata hai; unhe \`ax1, ax2\` mein kholo.
- **Line 9** **histogram** range ko 15 **bins** mein todta hai aur har ek mein kitni values hain wo banata hai. Ye aakaar dikhata hai: zyaadatar students kahan hain, aur failaav kitna chauda hai.
- **Line 10** \`axvline\` khadi line banata hai, yahan mean par.
- **Line 16** **box plot** distribution ka saar deta hai: box beech ke 50% (25th se 75th percentile) ko gherta hai, andar ki line median hai, whiskers range dikhate hain, aur dots outliers hain. Groups ki tulna ke liye badhiya.
- **Line 17** \`set_xticks(positions, labels)\` boxes ko naam deta hai.
- **Line 20** \`tight_layout\` titles aur labels ko ek doosre par chadhne se rokta hai.
- **Line 22** → 15 True: 15 bars, aur class B ka failaav kam hai.` } },

    { h: { en: 'Scatter plots: relationships', hi: 'Scatter plots: sambandh' } },
    { title: { en: 'Study hours vs marks, with a trend line', hi: 'Padhai ke ghante vs marks, trend line ke saath' },
      code: c`import numpy as np
import matplotlib.pyplot as plt

hours = np.array([1, 2, 2.5, 3, 4, 4.5, 5, 6, 6.5, 7, 8, 9])
marks = np.array([35, 42, 48, 50, 58, 55, 66, 70, 72, 78, 85, 88])

slope, intercept = np.polyfit(hours, marks, 1)
r = np.corrcoef(hours, marks)[0, 1]

fig, ax = plt.subplots(figsize=(6, 4))
ax.scatter(hours, marks, s=60, alpha=0.8, label="students")
xs = np.linspace(0, 10, 50)
ax.plot(xs, slope * xs + intercept, color="red", label=f"trend: {slope:.1f} marks per hour")
ax.set_title(f"More study, higher marks (r = {r:.2f})")
ax.set_xlabel("Study hours per day")
ax.set_ylabel("Marks")
ax.legend()
plt.show()
print(round(float(slope), 2), round(float(intercept), 2), round(float(r), 3))` },
    { how: { en: `- **Line 7** \`np.polyfit(x, y, 1)\` fits the best straight line y = slope·x + intercept (this is **linear regression**, which you'll meet again in machine learning).
- **Line 8** the **correlation** r is between −1 and 1: near 1 = strong positive relationship.
- **Line 11** \`scatter\` draws one dot per student; \`s\` = dot size, \`alpha\` = transparency (helps when dots overlap).
- **Lines 12–13** draw the trend line over a smooth range of x values.
- **Line 19** → 6.75 29.34 0.992: about 7 more marks per extra hour, and a very strong correlation.

Remember: correlation is not causation. A scatter plot shows that two things move together, not *why*.`,
      hi: `- **Line 7** \`np.polyfit(x, y, 1)\` sabse achhi seedhi line y = slope·x + intercept fit karta hai (ye **linear regression** hai, jo machine learning mein phir milega).
- **Line 8** **correlation** r −1 aur 1 ke beech hota hai: 1 ke paas = mazboot positive sambandh.
- **Line 11** \`scatter\` har student ka ek dot banata hai; \`s\` = dot size, \`alpha\` = paardarshita (dots ek doosre par hon to madad).
- **Line 12–13** x values ki smooth range par trend line kheencho.
- **Line 19** → 6.75 29.34 0.992: har extra ghante ke lagbhag 7 marks zyada, aur bahut mazboot correlation.

Yaad rakho: correlation causation nahi hai. Scatter plot dikhata hai ki do cheezein saath chalti hain, *kyun* nahi.` } },

    { h: { en: 'Dashboards, pandas plotting and saving', hi: 'Dashboards, pandas plotting aur save karna' } },
    { title: { en: 'A 2×2 dashboard from a DataFrame', hi: 'DataFrame se 2×2 dashboard' },
      code: c`import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "month": ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    "orders": [120, 135, 160, 150, 190, 230],
    "revenue": [42, 48, 55, 51, 66, 80],
    "returns": [6, 5, 9, 4, 6, 7],
})

fig, axes = plt.subplots(2, 2, figsize=(9, 6))
df.plot(x="month", y="orders", ax=axes[0, 0], marker="o", legend=False, title="Orders")
df.plot(x="month", y="revenue", kind="bar", ax=axes[0, 1], legend=False, title="Revenue (Rs k)")
axes[1, 0].scatter(df["orders"], df["revenue"])
axes[1, 0].set_title("Revenue vs orders")
axes[1, 1].bar(df["month"], df["returns"] / df["orders"] * 100, color="orange")
axes[1, 1].set_title("Return rate (%)")
fig.suptitle("Shop dashboard, Jan–Jun", fontsize=14)
fig.tight_layout()
fig.savefig("dashboard.png", dpi=120)
plt.show()
print(len(fig.axes), [ax.get_title() for ax in fig.axes])` },
    { how: { en: `- **Line 11** a 2×2 grid; \`axes\` is a 2-D array, so \`axes[0, 1]\` is the top-right chart.
- **Lines 12–13** pandas' \`df.plot\` draws straight from columns; \`ax=\` tells it where; \`kind\` can be "line", "bar", "barh", "hist", "box", "scatter", "pie".
- **Lines 14–17** plain matplotlib on the other two Axes; the return rate is calculated on the fly.
- **Line 18** \`suptitle\` is a title for the whole figure.
- **Line 20** \`savefig\` writes a PNG (use \`.pdf\` or \`.svg\` for print-quality). Do it **before** \`plt.show()\`.
- **Line 22** → 4 ['Orders', 'Revenue (Rs k)', 'Revenue vs orders', 'Return rate (%)'].

For statistical charts with less code, **seaborn** (\`import seaborn as sns\`; \`sns.histplot\`, \`sns.boxplot\`, \`sns.scatterplot(..., hue="city")\`, \`sns.heatmap(df.corr())\`) is popular; for interactive web charts, **plotly**.`,
      hi: `- **Line 11** 2×2 grid; \`axes\` 2-D array hai, to \`axes[0, 1]\` upar-daayein chart hai.
- **Line 12–13** pandas ka \`df.plot\` columns se seedha banata hai; \`ax=\` batata hai kahan; \`kind\` "line", "bar", "barh", "hist", "box", "scatter", "pie" ho sakta hai.
- **Line 14–17** baaki do Axes par saada matplotlib; return rate wahin calculate hota hai.
- **Line 18** \`suptitle\` poori figure ka title hai.
- **Line 20** \`savefig\` PNG likhta hai (print quality ke liye \`.pdf\` ya \`.svg\`). Ise \`plt.show()\` se **pehle** karo.
- **Line 22** → 4 ['Orders', 'Revenue (Rs k)', 'Revenue vs orders', 'Return rate (%)'].

Kam code mein statistical charts ke liye **seaborn** (\`import seaborn as sns\`; \`sns.histplot\`, \`sns.boxplot\`, \`sns.scatterplot(..., hue="city")\`, \`sns.heatmap(df.corr())\`) lokpriya hai; interactive web charts ke liye **plotly**.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'Which chart shows how exam marks are spread out?', hi: 'Kaunsa chart dikhata hai exam marks kaise faile hain?' }, options: [{ en: 'Histogram', hi: 'Histogram' }, { en: 'Line chart', hi: 'Line chart' }, { en: 'Pie chart', hi: 'Pie chart' }], answer: 0, why: { en: 'Histograms show distributions.', hi: 'Histograms distribution dikhate hain.' } },
      { q: { en: 'Which chart fits "monthly revenue over two years"?', hi: '"Do saal ka mahine-war revenue" ke liye kaunsa chart?' }, options: [{ en: 'Line chart', hi: 'Line chart' }, { en: 'Scatter plot', hi: 'Scatter plot' }, { en: 'Box plot', hi: 'Box plot' }], answer: 0, why: { en: 'Change over time → line.', hi: 'Samay ke saath badlav → line.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.bar(["a", "b", "c"], [3, 5, 2])\nprint(len(ax.patches))', answer: '3', out: true, why: { en: 'One rectangle per bar.', hi: 'Har bar ka ek rectangle.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nfig, axes = plt.subplots(2, 3)\nprint(axes.shape, len(fig.axes))', answer: '(2, 3) 6', out: true, why: { en: 'A 2×3 grid of Axes.', hi: 'Axes ki 2×3 grid.' } },
      { q: { en: 'Why should bar charts start at zero?', hi: 'Bar charts zero se kyun shuru hon?' }, options: [{ en: 'Bar length is compared; cutting the axis exaggerates differences', hi: 'Bar ki lambai compare hoti hai; axis kaatne se farak badha-chadha dikhta hai' }, { en: 'matplotlib requires it', hi: 'matplotlib ki zaroorat hai' }, { en: 'It looks nicer', hi: 'Achha dikhta hai' }], answer: 0, why: { en: 'A truncated axis can mislead.', hi: 'Kata hua axis gumraah kar sakta hai.' } },
      { q: { en: 'Which call saves a chart to a file?', hi: 'Kaunsi call chart ko file mein save karti hai?' }, options: ['plt.show()', 'fig.savefig("chart.png")', 'ax.save("chart.png")'], answer: 1, why: { en: 'Figures are saved with savefig.', hi: 'Figures savefig se save hoti hain.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { en: `Each function should create its own figure with \`fig, ax = plt.subplots()\` and **return** what the task asks for; the checker inspects the chart objects (lines, bars, titles, labels).`,
      hi: `Har function \`fig, ax = plt.subplots()\` se apni figure banaye aur task jo maange wo **lautaye**; checker chart objects (lines, bars, titles, labels) dekhta hai.` },
    { exercise: { task: { en: 'Write `sales_line(months, sales)` that draws a line chart with markers, title `"Monthly sales"`, x label `"Month"` and y label `"Sales (Rs)"`, and returns `ax`.', hi: '`sales_line(months, sales)` likho jo markers wala line chart banaye, title `"Monthly sales"`, x label `"Month"` aur y label `"Sales (Rs)"` ke saath, aur `ax` lautaye.' }, starter: 'import matplotlib.pyplot as plt\n\ndef sales_line(months, sales):\n    pass\n',
      test: c`import matplotlib.pyplot as plt
ax = sales_line(["Jan", "Feb", "Mar"], [10, 14, 12])
assert len(ax.lines) == 1 and list(ax.lines[0].get_ydata()) == [10, 14, 12]
assert ax.get_title() == "Monthly sales" and ax.get_xlabel() == "Month" and ax.get_ylabel() == "Sales (Rs)"
assert ax.lines[0].get_marker() not in (None, "None", ""), "Add markers"
plt.close("all")`, solution: 'import matplotlib.pyplot as plt\n\ndef sales_line(months, sales):\n    fig, ax = plt.subplots()\n    ax.plot(months, sales, marker="o")\n    ax.set_title("Monthly sales")\n    ax.set_xlabel("Month")\n    ax.set_ylabel("Sales (Rs)")\n    return ax' } },
    { exercise: { task: { en: 'Write `compare(x, series)` where `series` is a dict name → list of y values: draw one line per entry with that name as its label, add a legend, and return `ax`.', hi: '`compare(x, series)` likho jahan `series` dict naam → y values ki list hai: har entry ki ek line banao jiska label wo naam ho, legend jodo, aur `ax` lautao.' }, starter: 'import matplotlib.pyplot as plt\n\ndef compare(x, series):\n    pass\n',
      test: c`import matplotlib.pyplot as plt
ax = compare([1, 2, 3], {"Varanasi": [4, 5, 7], "Patna": [3, 6, 6], "Pune": [1, 1, 2]})
assert len(ax.lines) == 3 and [l.get_label() for l in ax.lines] == ["Varanasi", "Patna", "Pune"]
assert ax.get_legend() is not None and [t.get_text() for t in ax.get_legend().get_texts()] == ["Varanasi", "Patna", "Pune"]
plt.close("all")`, solution: 'import matplotlib.pyplot as plt\n\ndef compare(x, series):\n    fig, ax = plt.subplots()\n    for name, ys in series.items():\n        ax.plot(x, ys, label=name)\n    ax.legend()\n    return ax' } },
    { exercise: { task: { en: 'Write `bar_chart(labels, values, title)` that draws vertical bars, sets the title, writes each value on its bar with `bar_label`, and returns `ax`.', hi: '`bar_chart(labels, values, title)` likho jo khade bars banaye, title set kare, `bar_label` se har bar par uski value likhe, aur `ax` lautaye.' }, starter: 'import matplotlib.pyplot as plt\n\ndef bar_chart(labels, values, title):\n    pass\n',
      test: c`import matplotlib.pyplot as plt
ax = bar_chart(["Books", "Toys", "Games"], [260, 1000, 700], "Revenue by category")
assert [p.get_height() for p in ax.patches] == [260, 1000, 700] and ax.get_title() == "Revenue by category"
assert sorted(t.get_text() for t in ax.texts) == ["1000", "260", "700"], "Use ax.bar_label"
plt.close("all")`, solution: 'import matplotlib.pyplot as plt\n\ndef bar_chart(labels, values, title):\n    fig, ax = plt.subplots()\n    bars = ax.bar(labels, values)\n    ax.bar_label(bars)\n    ax.set_title(title)\n    return ax' } },
    { exercise: { task: { en: 'Write `ranked_barh(labels, values)` that draws **horizontal** bars sorted so the **largest is at the top**, and returns `ax`. (The first bar drawn is at the bottom.)', hi: '`ranked_barh(labels, values)` likho jo **horizontal** bars aise sort karke banaye ki **sabse bada upar** ho, aur `ax` lautaye. (Pehla bana bar neeche hota hai.)' }, starter: 'import matplotlib.pyplot as plt\n\ndef ranked_barh(labels, values):\n    pass\n',
      test: c`import matplotlib.pyplot as plt
ax = ranked_barh(["Pune", "Delhi", "Jaipur"], [1080, 380, 500])
widths = [p.get_width() for p in sorted(ax.patches, key=lambda p: p.get_y())]
assert widths == [380, 500, 1080], f"From bottom to top the widths were {widths}"
plt.close("all")`, solution: 'import matplotlib.pyplot as plt\n\ndef ranked_barh(labels, values):\n    pairs = sorted(zip(values, labels))\n    fig, ax = plt.subplots()\n    ax.barh([n for _, n in pairs], [v for v, _ in pairs])\n    return ax' } },
    { exercise: { task: { en: 'Write `histogram(data, bins)` that draws a histogram with that many bins, labels the y axis `"Count"`, and returns `ax`.', hi: '`histogram(data, bins)` likho jo utne bins wala histogram banaye, y axis ko `"Count"` label de, aur `ax` lautaye.' }, starter: 'import matplotlib.pyplot as plt\n\ndef histogram(data, bins):\n    pass\n',
      test: c`import numpy as np, matplotlib.pyplot as plt
data = np.random.default_rng(1).normal(60, 10, 300)
ax = histogram(data, 12)
assert len(ax.patches) == 12 and sum(p.get_height() for p in ax.patches) == 300 and ax.get_ylabel() == "Count"
plt.close("all")`, solution: 'import matplotlib.pyplot as plt\n\ndef histogram(data, bins):\n    fig, ax = plt.subplots()\n    ax.hist(data, bins=bins)\n    ax.set_ylabel("Count")\n    return ax' } },
    { exercise: { task: { en: 'Write `hist_with_mean(data)`: a histogram plus a dashed vertical line at the mean (`axvline`). Return `(ax, mean)` with the mean as a Python float.', hi: '`hist_with_mean(data)` likho: histogram plus mean par dashed khadi line (`axvline`). `(ax, mean)` lautao, mean Python float ho.' }, starter: 'import numpy as np\nimport matplotlib.pyplot as plt\n\ndef hist_with_mean(data):\n    pass\n',
      test: c`import numpy as np, matplotlib.pyplot as plt
data = np.array([50, 55, 60, 65, 70, 90])
ax, m = hist_with_mean(data)
assert isinstance(m, float) and m == 65.0 and len(ax.lines) == 1 and ax.lines[0].get_xdata()[0] == 65.0
assert ax.lines[0].get_linestyle() == "--" and len(ax.patches) > 0
plt.close("all")`, solution: 'import numpy as np\nimport matplotlib.pyplot as plt\n\ndef hist_with_mean(data):\n    fig, ax = plt.subplots()\n    ax.hist(data)\n    mean = float(np.mean(data))\n    ax.axvline(mean, linestyle="--", color="red")\n    return ax, mean' } },
    { exercise: { task: { en: 'Write `scatter_plot(x, y, xlabel, ylabel)` that draws a scatter plot with those axis labels and returns `ax`.', hi: '`scatter_plot(x, y, xlabel, ylabel)` likho jo un axis labels ke saath scatter plot banaye aur `ax` lautaye.' }, starter: 'import matplotlib.pyplot as plt\n\ndef scatter_plot(x, y, xlabel, ylabel):\n    pass\n',
      test: c`import matplotlib.pyplot as plt
ax = scatter_plot([1, 2, 3, 4], [10, 20, 25, 40], "Hours", "Marks")
pts = ax.collections[0].get_offsets()
assert len(pts) == 4 and list(pts[2]) == [3, 25] and ax.get_xlabel() == "Hours" and ax.get_ylabel() == "Marks"
plt.close("all")`, solution: 'import matplotlib.pyplot as plt\n\ndef scatter_plot(x, y, xlabel, ylabel):\n    fig, ax = plt.subplots()\n    ax.scatter(x, y)\n    ax.set_xlabel(xlabel)\n    ax.set_ylabel(ylabel)\n    return ax' } },
    { exercise: { task: { en: 'Write `scatter_trend(x, y)`: scatter the points, fit a straight line with `np.polyfit(x, y, 1)`, draw it over the x range, and return `(ax, slope, intercept)` with slope and intercept rounded to 2 decimals.', hi: '`scatter_trend(x, y)` likho: points scatter karo, `np.polyfit(x, y, 1)` se seedhi line fit karo, x range par kheencho, aur `(ax, slope, intercept)` lautao, slope aur intercept 2 decimal round.' }, starter: 'import numpy as np\nimport matplotlib.pyplot as plt\n\ndef scatter_trend(x, y):\n    pass\n',
      test: c`import numpy as np, matplotlib.pyplot as plt
ax, m, b = scatter_trend(np.array([1, 2, 3, 4, 5]), np.array([3, 5, 7, 9, 11]))
assert (m, b) == (2.0, 1.0) and len(ax.collections) == 1 and len(ax.lines) == 1
plt.close("all")`, solution: 'import numpy as np\nimport matplotlib.pyplot as plt\n\ndef scatter_trend(x, y):\n    slope, intercept = np.polyfit(x, y, 1)\n    fig, ax = plt.subplots()\n    ax.scatter(x, y)\n    xs = np.linspace(x.min(), x.max(), 50)\n    ax.plot(xs, slope * xs + intercept, color="red")\n    return ax, round(float(slope), 2), round(float(intercept), 2)' } },
    { exercise: { task: { en: 'Write `stacked(months, online, offline)` drawing **stacked** bars: online at the bottom, offline on top of it (use `bottom=`), with a legend. Return `ax`.', hi: '`stacked(months, online, offline)` likho jo **stacked** bars banaye: neeche online, uske upar offline (`bottom=` use karo), legend ke saath. `ax` lautao.' }, starter: 'import matplotlib.pyplot as plt\n\ndef stacked(months, online, offline):\n    pass\n',
      test: c`import matplotlib.pyplot as plt
ax = stacked(["Jan", "Feb"], [30, 40], [20, 25])
ps = ax.patches
assert len(ps) == 4 and [p.get_height() for p in ps] == [30, 40, 20, 25]
assert [p.get_y() for p in ps] == [0, 0, 30, 40], "The offline bars must start on top of the online bars"
assert ax.get_legend() is not None
plt.close("all")`, solution: 'import matplotlib.pyplot as plt\n\ndef stacked(months, online, offline):\n    fig, ax = plt.subplots()\n    ax.bar(months, online, label="Online")\n    ax.bar(months, offline, bottom=online, label="Offline")\n    ax.legend()\n    return ax' } },
    { exercise: { task: { en: 'Write `compare_boxes(groups)` where `groups` is a dict name → list of numbers: draw one box per group with the names as x tick labels, and return the dict that `ax.boxplot` returns.', hi: '`compare_boxes(groups)` likho jahan `groups` dict naam → numbers ki list hai: har group ka ek box banao, naam x tick labels hon, aur `ax.boxplot` jo dict lautata hai wo lautao.' }, starter: 'import matplotlib.pyplot as plt\n\ndef compare_boxes(groups):\n    pass\n',
      test: c`import matplotlib.pyplot as plt
res = compare_boxes({"A": [60, 65, 70, 72, 90], "B": [70, 72, 74, 75, 76], "C": [50, 80]})
assert len(res["boxes"]) == 3 and len(res["medians"]) == 3
ax = plt.gca()
labels = [t.get_text() for t in ax.get_xticklabels()]
assert labels == ["A", "B", "C"], f"Tick labels were {labels}"
plt.close("all")`, solution: 'import matplotlib.pyplot as plt\n\ndef compare_boxes(groups):\n    fig, ax = plt.subplots()\n    res = ax.boxplot(list(groups.values()))\n    ax.set_xticks(range(1, len(groups) + 1), list(groups.keys()))\n    return res' } },
    { exercise: { task: { en: 'Write `share_pie(labels, values)` drawing a pie chart with percentages shown (`autopct="%1.0f%%"`) and equal axes (`ax.axis("equal")`). Return `ax`.', hi: '`share_pie(labels, values)` likho jo percentages dikhate hue pie chart banaye (`autopct="%1.0f%%"`) aur barabar axes (`ax.axis("equal")`). `ax` lautao.' }, starter: 'import matplotlib.pyplot as plt\n\ndef share_pie(labels, values):\n    pass\n',
      test: c`import matplotlib.pyplot as plt
ax = share_pie(["Rent", "Food", "Travel"], [50, 30, 20])
assert len(ax.patches) == 3
texts = [t.get_text() for t in ax.texts]
assert "50%" in texts and "30%" in texts and "20%" in texts and "Rent" in texts
plt.close("all")`, solution: 'import matplotlib.pyplot as plt\n\ndef share_pie(labels, values):\n    fig, ax = plt.subplots()\n    ax.pie(values, labels=labels, autopct="%1.0f%%")\n    ax.axis("equal")\n    return ax' } },
    { exercise: { task: { en: 'Write `styled_line(x, y)` drawing a **green dashed** line with **circle** markers (`color="green"`, `linestyle="--"`, `marker="o"`) and return the Line2D object that `ax.plot` returns (it returns a list; take the first).', hi: '`styled_line(x, y)` likho jo **hari dashed** line **gol** markers ke saath banaye (`color="green"`, `linestyle="--"`, `marker="o"`) aur `ax.plot` jo Line2D object lautata hai wo lautao (wo list lautata hai; pehla lo).' }, starter: 'import matplotlib.pyplot as plt\n\ndef styled_line(x, y):\n    pass\n',
      test: c`import matplotlib.pyplot as plt
line = styled_line([1, 2, 3], [2, 4, 3])
assert line.get_color() == "green" and line.get_linestyle() == "--" and line.get_marker() == "o"
plt.close("all")`, solution: 'import matplotlib.pyplot as plt\n\ndef styled_line(x, y):\n    fig, ax = plt.subplots()\n    (line,) = ax.plot(x, y, color="green", linestyle="--", marker="o")\n    return line' } },
    { exercise: { task: { en: 'Write `dashboard(df)` for a DataFrame with columns `month`, `orders`, `revenue`: make a 1×3 figure with a line chart of orders, a bar chart of revenue and a scatter of revenue vs orders, titled `"Orders"`, `"Revenue"`, `"Revenue vs orders"`. Return `fig`.', hi: '`month`, `orders`, `revenue` columns wale DataFrame ke liye `dashboard(df)` likho: 1×3 figure banao jisme orders ka line chart, revenue ka bar chart aur revenue vs orders ka scatter ho, titles `"Orders"`, `"Revenue"`, `"Revenue vs orders"`. `fig` lautao.' }, starter: 'import pandas as pd\nimport matplotlib.pyplot as plt\n\ndef dashboard(df):\n    pass\n',
      test: c`import pandas as pd, matplotlib.pyplot as plt
df = pd.DataFrame({"month": ["Jan", "Feb", "Mar"], "orders": [120, 135, 160], "revenue": [42, 48, 55]})
fig = dashboard(df)
axs = fig.axes
assert len(axs) == 3 and [a.get_title() for a in axs] == ["Orders", "Revenue", "Revenue vs orders"]
assert len(axs[0].lines) == 1 and len(axs[1].patches) == 3 and len(axs[2].collections) == 1
plt.close("all")`, solution: 'import pandas as pd\nimport matplotlib.pyplot as plt\n\ndef dashboard(df):\n    fig, axes = plt.subplots(1, 3, figsize=(12, 3.5))\n    axes[0].plot(df["month"], df["orders"], marker="o")\n    axes[0].set_title("Orders")\n    axes[1].bar(df["month"], df["revenue"])\n    axes[1].set_title("Revenue")\n    axes[2].scatter(df["orders"], df["revenue"])\n    axes[2].set_title("Revenue vs orders")\n    fig.tight_layout()\n    return fig' } },
    { exercise: { task: { en: 'Write `pandas_bars(df)` that uses **pandas plotting** (`df.plot(kind="bar", x="city", y="revenue", legend=False)`) and returns the Axes it gives back, with the title `"Revenue by city"`.', hi: '`pandas_bars(df)` likho jo **pandas plotting** (`df.plot(kind="bar", x="city", y="revenue", legend=False)`) use kare aur jo Axes wo lautata hai use title `"Revenue by city"` ke saath lautaye.' }, starter: 'import pandas as pd\nimport matplotlib.pyplot as plt\n\ndef pandas_bars(df):\n    pass\n',
      test: c`import pandas as pd, matplotlib.pyplot as plt
ax = pandas_bars(pd.DataFrame({"city": ["Pune", "Delhi"], "revenue": [1080, 380]}))
assert [p.get_height() for p in ax.patches] == [1080, 380] and ax.get_title() == "Revenue by city"
plt.close("all")`, solution: 'import pandas as pd\nimport matplotlib.pyplot as plt\n\ndef pandas_bars(df):\n    ax = df.plot(kind="bar", x="city", y="revenue", legend=False)\n    ax.set_title("Revenue by city")\n    return ax' } },
    { exercise: { task: { en: 'Write `save_chart(values, path)` that draws a simple line chart of `values` and saves it to `path` with `fig.savefig`, then closes the figure (`plt.close(fig)`). Return `path`.', hi: '`save_chart(values, path)` likho jo `values` ka saada line chart banaye aur `fig.savefig` se `path` par save kare, phir figure band kare (`plt.close(fig)`). `path` lautao.' }, starter: 'import matplotlib.pyplot as plt\n\ndef save_chart(values, path):\n    pass\n',
      test: c`import os, matplotlib.pyplot as plt
before = len(plt.get_fignums())
p = save_chart([3, 1, 4, 1, 5], "chart_test.png")
assert p == "chart_test.png" and os.path.getsize(p) > 1000 and open(p, "rb").read(4) == b"\x89PNG"
assert len(plt.get_fignums()) == before, "Close the figure after saving"`, solution: 'import matplotlib.pyplot as plt\n\ndef save_chart(values, path):\n    fig, ax = plt.subplots()\n    ax.plot(values)\n    fig.savefig(path)\n    plt.close(fig)\n    return path' } },
    { exercise: { task: { en: 'Write `annotate_peak(x, y)` that draws the line, finds the highest point, marks it with a red dot (`ax.scatter`) and writes `"peak: <value>"` next to it with `ax.annotate`. Return `ax`.', hi: '`annotate_peak(x, y)` likho jo line banaye, sabse ooncha point dhoondhe, use laal dot (`ax.scatter`) se chinhit kare aur uske paas `ax.annotate` se `"peak: <value>"` likhe. `ax` lautao.' }, starter: 'import matplotlib.pyplot as plt\n\ndef annotate_peak(x, y):\n    pass\n',
      test: c`import matplotlib.pyplot as plt
ax = annotate_peak(["Jan", "Feb", "Mar", "Apr"], [40, 72, 55, 61])
assert len(ax.lines) == 1 and len(ax.collections) == 1
assert any(t.get_text() == "peak: 72" for t in ax.texts), f"Texts: {[t.get_text() for t in ax.texts]}"
plt.close("all")`, solution: 'import matplotlib.pyplot as plt\n\ndef annotate_peak(x, y):\n    fig, ax = plt.subplots()\n    ax.plot(x, y)\n    i = max(range(len(y)), key=lambda k: y[k])\n    ax.scatter([i], [y[i]], color="red", zorder=3)\n    ax.annotate(f"peak: {y[i]}", (i, y[i]), textcoords="offset points", xytext=(5, 5))\n    return ax' } },
  ],
};
