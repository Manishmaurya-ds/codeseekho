// Python › Data science › 7. Statistics for data science with NumPy, pandas, statistics and SciPy. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'stats-for-data',
  title: { en: 'Statistics for data science: summaries, distributions, tests and correlation', hi: 'Data science ke liye statistics: saar, distributions, tests aur correlation' },
  blocks: [
    { en: `Statistics turns a pile of numbers into answers you can trust: "What's typical?", "How spread out is it?", "Is this difference real or just luck?", "Do these two things move together?". Every data analyst and ML engineer uses these ideas daily.

| Question | Tool | Python |
|---|---|---|
| What's typical? | mean, median, mode | \`np.mean\`, \`np.median\`, \`statistics.multimode\`, \`s.mode()\` |
| How spread out? | range, variance, standard deviation, IQR | \`np.ptp\`, \`np.var\`, \`np.std(ddof=1)\`, \`np.percentile\` |
| How unusual is one value? | z-score, percentile rank | \`(x - mean) / std\`, \`stats.percentileofscore\` |
| How likely is a range of values? | normal distribution | \`stats.norm.cdf\`, \`stats.norm.ppf\` |
| How sure are we about an average? | confidence interval | \`stats.t.ppf\` |
| Is a difference real? | hypothesis test, p-value | \`stats.ttest_ind\`, \`stats.chi2_contingency\` |
| Do two things move together? | correlation | \`np.corrcoef\`, \`df.corr()\`, \`stats.pearsonr\`, \`stats.spearmanr\` |

Python's built-in \`statistics\` module covers the basics; **SciPy** (\`from scipy import stats\`) adds distributions and tests.

**Two key words:** a **population** is everyone you care about (all Class 12 students in India); a **sample** is the part you actually measured (300 students). Statistics uses the sample to say something about the population, with a measured amount of uncertainty.`,
      hi: `Statistics numbers ke dher ko aise jawabon mein badalta hai jin par bharosa ho sake: "Aam taur par kitna?", "Kitna faila hua?", "Ye farak asli hai ya sirf kismat?", "Ye do cheezein saath chalti hain?". Har data analyst aur ML engineer ye vichaar roz use karta hai.

| Sawaal | Tool | Python |
|---|---|---|
| Aam value kya hai? | mean, median, mode | \`np.mean\`, \`np.median\`, \`statistics.multimode\`, \`s.mode()\` |
| Kitna faila hai? | range, variance, standard deviation, IQR | \`np.ptp\`, \`np.var\`, \`np.std(ddof=1)\`, \`np.percentile\` |
| Ek value kitni anokhi hai? | z-score, percentile rank | \`(x - mean) / std\`, \`stats.percentileofscore\` |
| Values ki range kitni sambhav hai? | normal distribution | \`stats.norm.cdf\`, \`stats.norm.ppf\` |
| Average par kitna bharosa? | confidence interval | \`stats.t.ppf\` |
| Farak asli hai? | hypothesis test, p-value | \`stats.ttest_ind\`, \`stats.chi2_contingency\` |
| Do cheezein saath chalti hain? | correlation | \`np.corrcoef\`, \`df.corr()\`, \`stats.pearsonr\`, \`stats.spearmanr\` |

Python ka built-in \`statistics\` module buniyaadi cheezein deta hai; **SciPy** (\`from scipy import stats\`) distributions aur tests jodta hai.

**Do zaroori shabd:** **population** wo sab hain jinki tumhe parwah hai (Bharat ke saare Class 12 students); **sample** wo hissa jo tumne sach mein naapa (300 students). Statistics sample se population ke baare mein kuch kehta hai, naapi hui anishchitata ke saath.` },

    { h: { en: 'Centre and spread', hi: 'Kendra aur failaav' } },
    { title: { en: 'Describing a class\'s marks', hi: 'Class ke marks ka varnan' },
      code: c`import statistics
import numpy as np

marks = np.array([45, 52, 58, 61, 64, 67, 70, 72, 75, 78, 81, 85, 98])
print(round(float(marks.mean()), 2), float(np.median(marks)))
print(statistics.multimode([3, 1, 3, 2, 1]))
print(int(np.ptp(marks)), np.percentile(marks, [25, 75]).tolist())
print(round(float(marks.std()), 2), round(float(marks.std(ddof=1)), 2))
print(round(float(marks.var(ddof=1)), 1), round(statistics.stdev(marks.tolist()), 2))

incomes = np.array([12, 15, 14, 18, 16, 13, 250])
print(round(float(incomes.mean()), 1), float(np.median(incomes)))` },
    { how: { en: `- **Line 5** the **mean** (sum ÷ count) and the **median** (middle value when sorted) → 69.69 70.0.
- **Line 6** the **mode** is the most common value; \`multimode\` returns all of them when there's a tie → [3, 1].
- **Line 7** **range** = max − min (\`ptp\` = "peak to peak"), and the 25th/75th **percentiles** (quartiles Q1 and Q3) → 53 [61.0, 78.0]. The **IQR** = Q3 − Q1 = 17 is the width of the middle half.
- **Line 8** the **standard deviation** is the typical distance from the mean. \`ddof=1\` divides by n − 1 instead of n: use it for a **sample** (the usual case); pandas' \`.std()\` already does this → 13.7 14.26.
- **Line 9** **variance** = std² (in squared units, so std is easier to read); \`statistics.stdev\` is the same sample std → 203.4 14.26.
- **Lines 11–12** one huge income (250) drags the mean to 48.3, while the median stays at 15.0 → 48.3 15.0. **For skewed data (incomes, house prices, app usage) report the median.**`,
      hi: `- **Line 5** **mean** (jod ÷ ginti) aur **median** (sort karne par beech ki value) → 69.69 70.0.
- **Line 6** **mode** sabse aam value hai; barabari mein \`multimode\` sab lautata hai → [3, 1].
- **Line 7** **range** = max − min (\`ptp\` = "peak to peak"), aur 25th/75th **percentiles** (quartiles Q1 aur Q3) → 53 [61.0, 78.0]. **IQR** = Q3 − Q1 = 17 beech ke aadhe hisse ki chaudai hai.
- **Line 8** **standard deviation** mean se aam doori hai. \`ddof=1\` n ki jagah n − 1 se bhaag deta hai: **sample** ke liye yahi use karo (aam case); pandas ka \`.std()\` pehle se yahi karta hai → 13.7 14.26.
- **Line 9** **variance** = std² (squared units mein, isliye std padhna aasaan); \`statistics.stdev\` wahi sample std hai → 203.4 14.26.
- **Line 11–12** ek bahut badi income (250) mean ko 48.3 tak kheench leti hai, jabki median 15.0 par rehta hai → 48.3 15.0. **Tedhe data (income, ghar ke daam, app usage) mein median batao.**` } },

    { h: { en: 'z-scores and the normal distribution', hi: 'z-scores aur normal distribution' } },
    { en: `Many measurements (heights, exam marks, measurement errors) form a **bell curve**, the **normal distribution**, described by its mean μ and standard deviation σ. The **68–95–99.7 rule**: about 68% of values lie within 1σ of the mean, 95% within 2σ, 99.7% within 3σ.

A **z-score** says how many standard deviations a value is from the mean: z = (x − mean) ÷ std. z = 2 means "2 std above average", which is unusual (top ~2.5%). Values with |z| > 3 are often treated as outliers. z-scores also put different scales on one footing (a 70 in a hard exam vs 80 in an easy one), which is exactly what ML "standardisation" does.`,
      hi: `Kai maap (lambai, exam marks, maapne ki galtiyaan) **ghanta-aakaar curve** banate hain, **normal distribution**, jise mean μ aur standard deviation σ batate hain. **68–95–99.7 niyam**: lagbhag 68% values mean ke 1σ ke andar, 95% 2σ ke andar, 99.7% 3σ ke andar hoti hain.

**z-score** batata hai value mean se kitne standard deviation door hai: z = (x − mean) ÷ std. z = 2 matlab "average se 2 std upar", jo anokha hai (top ~2.5%). |z| > 3 wali values ko aksar outliers maana jaata hai. z-scores alag scales ko ek dharatal par laate hain (mushkil exam mein 70 vs aasaan mein 80), aur ML ka "standardisation" bilkul yahi karta hai.` },
    { title: { en: 'Probabilities from the bell curve', hi: 'Ghanta curve se probabilities' },
      code: c`import numpy as np
from scipy import stats

marks = np.array([72, 75, 78, 80, 81, 83, 85, 88, 90, 95])
z = (marks - marks.mean()) / marks.std()
print(z.round(2))

mu, sigma = 70, 10
print(round(float(stats.norm.cdf(85, mu, sigma)), 4))
print(round(float(stats.norm.cdf(80, mu, sigma) - stats.norm.cdf(60, mu, sigma)), 4))
print(round(float(1 - stats.norm.cdf(90, mu, sigma)), 4))
print(round(float(stats.norm.ppf(0.90, mu, sigma)), 1))
print(round(float(stats.percentileofscore(marks, 85)), 1))` },
    { how: { en: `- **Line 5** z-scores for the whole array at once → [-1.61 -1.16 -0.71 -0.41 -0.26  0.05  0.35  0.8   1.1   1.85].
- **Line 8** suppose an exam's marks are normal with mean 70 and std 10.
- **Line 9** \`cdf(x)\` = probability of scoring **at most** x → 0.9332 (93% score 85 or less).
- **Line 10** probability **between** 60 and 80 (within 1σ) → 0.6827, the "68" of the 68–95–99.7 rule.
- **Line 11** probability of **more than** 90 (2σ above) = 1 − cdf → 0.0228.
- **Line 12** \`ppf\` is the reverse: the mark that 90% of students are below, i.e. the cut-off for the top 10% → 82.8.
- **Line 13** **percentile rank**: the percentage of the class at or below 85 → 70.0.`,
      hi: `- **Line 5** poore array ke z-scores ek saath → [-1.61 -1.16 -0.71 -0.41 -0.26  0.05  0.35  0.8   1.1   1.85].
- **Line 8** maan lo exam ke marks normal hain, mean 70 aur std 10.
- **Line 9** \`cdf(x)\` = **zyada se zyada** x laane ki probability → 0.9332 (93% ke 85 ya kam).
- **Line 10** 60 aur 80 ke **beech** (1σ ke andar) ki probability → 0.6827, 68–95–99.7 niyam ka "68".
- **Line 11** 90 se **zyada** (2σ upar) ki probability = 1 − cdf → 0.0228.
- **Line 12** \`ppf\` ulta hai: wo marks jisse 90% students neeche hain, yaani top 10% ka cut-off → 82.8.
- **Line 13** **percentile rank**: class ka kitna percent 85 ya usse kam par hai → 70.0.` } },

    { h: { en: 'Probability by simulation and the central limit theorem', hi: 'Simulation se probability aur central limit theorem' } },
    { title: { en: 'Let the computer roll the dice', hi: 'Computer ko pasa phenkne do' },
      code: c`import numpy as np

rng = np.random.default_rng(1)
rolls = rng.integers(1, 7, size=(100_000, 2)).sum(axis=1)
print(round(float((rolls == 7).mean()), 2), round(6 / 36, 2))
print(round(float((rolls >= 10).mean()), 2), round(6 / 36, 2))

waits = rng.exponential(scale=10, size=100_000)
print(round(float(waits.mean())), round(float(np.median(waits))))
means_5 = rng.exponential(10, size=(20_000, 5)).mean(axis=1)
means_50 = rng.exponential(10, size=(20_000, 50)).mean(axis=1)
print(round(float(means_5.std()), 1), round(float(means_50.std()), 1), round(10 / np.sqrt(50), 1))` },
    { how: { en: `- **Lines 3–5** roll two dice 100,000 times; the share of rolls that sum to 7 is close to the exact answer 6/36 → 0.17 0.17. **Simulation** is a practical way to estimate probabilities that are hard to work out on paper.
- **Line 6** P(sum ≥ 10): 3 + 2 + 1 = 6 ways out of 36 → 0.17 0.17.
- **Lines 8–9** waiting times (say, for a bus) are **skewed**, not bell-shaped: mean about 10 but median about 7 → 10 7.
- **Lines 10–12** the **central limit theorem**: averages of samples are close to normal, even when the data isn't, and their spread shrinks like σ ÷ √n. With 50 values per sample, the std of the averages is about 10 ÷ √50 → 4.5 1.4 1.4. That's why bigger samples give more trustworthy averages, and why the normal distribution appears everywhere in statistics.`,
      hi: `- **Line 3–5** do pase 100,000 baar phenko; 7 jod wale rolls ka hissa sahi jawab 6/36 ke paas hai → 0.17 0.17. **Simulation** un probabilities ka andaaza lagane ka vyavhaarik tareeka hai jo kaagaz par nikaalna mushkil ho.
- **Line 6** P(jod ≥ 10): 36 mein se 3 + 2 + 1 = 6 tareeke → 0.17 0.17.
- **Line 8–9** intezaar ka samay (jaise bus ka) **tedha** hota hai, ghanta-aakaar nahi: mean lagbhag 10 par median lagbhag 7 → 10 7.
- **Line 10–12** **central limit theorem**: samples ke averages lagbhag normal hote hain, chahe data na ho, aur unka failaav σ ÷ √n ki tarah ghatta hai. Har sample mein 50 values ke saath averages ka std lagbhag 10 ÷ √50 → 4.5 1.4 1.4. Isiliye bade samples zyada bharosemand averages dete hain, aur isiliye normal distribution statistics mein har jagah dikhta hai.` } },

    { h: { en: 'Confidence intervals and hypothesis tests', hi: 'Confidence intervals aur hypothesis tests' } },
    { en: `**Confidence interval (CI):** a range that probably contains the true population value. A 95% CI for a mean = sample mean ± t × (std ÷ √n), where t comes from the t-distribution (about 2 for moderate samples).

**Hypothesis test**, step by step:
1. **Null hypothesis H₀**: "there is no difference" (new teaching method = old one).
2. Collect data and compute a test statistic.
3. **p-value** = how likely a difference at least this big would be **if H₀ were true**.
4. If p < α (usually 0.05), **reject H₀**: the difference is "statistically significant". Otherwise, you **don't have enough evidence**, which is not the same as proving there's no difference.

A small p-value doesn't mean a **big** or **important** effect; always report the size of the difference too. Companies run these tests constantly as **A/B tests** (does the new button get more clicks?).`,
      hi: `**Confidence interval (CI):** aisi range jisme shayad asli population value hai. Mean ka 95% CI = sample mean ± t × (std ÷ √n), jahan t t-distribution se aata hai (madhyam samples ke liye lagbhag 2).

**Hypothesis test**, step by step:
1. **Null hypothesis H₀**: "koi farak nahi" (naya padhaane ka tareeka = purana).
2. Data ikattha karke test statistic nikaalo.
3. **p-value** = **agar H₀ sach ho** to kam se kam itna bada farak aane ki sambhavna.
4. Agar p < α (aam taur par 0.05), **H₀ reject karo**: farak "statistically significant" hai. Warna tumhare paas **kaafi saboot nahi**, jo ye saabit karne ke barabar nahi ki farak nahi hai.

Chhota p-value **bada** ya **zaroori** asar nahi batata; farak ka size bhi hamesha batao. Companies ye tests lagataar **A/B tests** ki tarah chalati hain (naya button zyada clicks laata hai?).` },
    { title: { en: 'Did the new method help? Did the new page convert better?', hi: 'Naye tareeke se fayda hua? Naya page zyada convert hua?' },
      code: c`import numpy as np
from scipy import stats

new_method = np.array([72, 75, 78, 80, 81, 83, 85, 88, 90, 95])
old_method = np.array([65, 70, 71, 74, 76, 77, 79, 80, 82, 86])

n = len(new_method)
mean = new_method.mean()
se = new_method.std(ddof=1) / np.sqrt(n)
t_crit = stats.t.ppf(0.975, df=n - 1)
print(round(float(mean - t_crit * se), 2), round(float(mean + t_crit * se), 2))

result = stats.ttest_ind(new_method, old_method)
print(round(float(result.statistic), 3), round(float(result.pvalue), 4))
print("significant" if result.pvalue < 0.05 else "not enough evidence", round(float(new_method.mean() - old_method.mean()), 1))

table = np.array([[120, 880],
                  [150, 850]])
chi2, p, dof, expected = stats.chi2_contingency(table)
print(round(float(p), 4), "significant" if p < 0.05 else "not enough evidence")` },
    { how: { en: `- **Lines 7–11** 95% CI for the new method's average: mean 82.7 ± 2.26 × standard error → 77.67 87.73. "We're 95% confident the true average is between about 77.7 and 87.7."
- **Line 13** \`ttest_ind\` compares the means of two independent groups.
- **Line 14** → 2.258 0.0366.
- **Line 15** p = 0.037 < 0.05, so the difference of 6.7 marks is statistically significant → significant 6.7.
- **Lines 17–18** an **A/B test**: page A got 120 sign-ups out of 1000 visitors, page B 150 out of 1000. Rows = page, columns = signed up / didn't.
- **Line 19** \`chi2_contingency\` tests whether the sign-up rate depends on the page.
- **Line 20** → 0.0577 not enough evidence: 15% vs 12% looks better, but with this many visitors it could still be chance. Collect more data before deciding.`,
      hi: `- **Line 7–11** naye tareeke ke average ka 95% CI: mean 82.7 ± 2.26 × standard error → 77.67 87.73. "Hum 95% vishwas se kehte hain ki asli average lagbhag 77.7 aur 87.7 ke beech hai."
- **Line 13** \`ttest_ind\` do alag groups ke means compare karta hai.
- **Line 14** → 2.258 0.0366.
- **Line 15** p = 0.037 < 0.05, isliye 6.7 marks ka farak statistically significant hai → significant 6.7.
- **Line 17–18** **A/B test**: page A par 1000 mein se 120 sign-ups, page B par 1000 mein se 150. Rows = page, columns = sign up kiya / nahi kiya.
- **Line 19** \`chi2_contingency\` test karta hai ki sign-up rate page par nirbhar hai ya nahi.
- **Line 20** → 0.0577 not enough evidence: 15% vs 12% behtar dikhta hai, par itne visitors ke saath ye ab bhi sanyog ho sakta hai. Faisle se pehle aur data ikattha karo.` } },

    { h: { en: 'Correlation', hi: 'Correlation' } },
    { title: { en: 'Pearson, Spearman and the correlation matrix', hi: 'Pearson, Spearman aur correlation matrix' },
      code: c`import pandas as pd
from scipy import stats

df = pd.DataFrame({
    "hours": [1, 2, 3, 4, 5, 6],
    "marks": [40, 50, 55, 65, 70, 85],
    "phone": [6, 5, 5, 3, 2, 1],
})
print(df.corr().round(2))
r, p = stats.pearsonr(df["hours"], df["marks"])
print(round(float(r), 3), p < 0.05)

x = [1, 2, 3, 4, 5]
y = [1, 4, 9, 16, 25]
print(round(float(stats.pearsonr(x, y)[0]), 3), round(float(stats.spearmanr(x, y)[0]), 3))` },
    { how: { en: `- **Line 9** \`df.corr()\` gives the **correlation matrix**: every pair of columns → hours–marks 0.99, hours–phone −0.98, marks–phone −0.98. Values near +1 = rise together, near −1 = one rises as the other falls, near 0 = no straight-line relationship. In ML you check this to find useful features and features that repeat each other.
- **Lines 10–11** \`pearsonr\` also gives a p-value → 0.989 True.
- **Lines 13–15** **Pearson** measures straight-line relationships; **Spearman** uses ranks, so it measures any always-increasing relationship (and is less hurt by outliers). Here y = x² rises steadily but not in a straight line → 0.981 1.0.

And again: correlation is not causation. Phone time and marks move together here, but the data alone can't say which causes which, or whether something else causes both.`,
      hi: `- **Line 9** \`df.corr()\` **correlation matrix** deta hai: har columns ka joda → hours–marks 0.99, hours–phone −0.98, marks–phone −0.98. +1 ke paas = saath badhte hain, −1 ke paas = ek badhe to doosra ghate, 0 ke paas = seedhi line ka sambandh nahi. ML mein isse kaam ke features aur ek doosre ko dohraane wale features dhoondhte hain.
- **Line 10–11** \`pearsonr\` p-value bhi deta hai → 0.989 True.
- **Line 13–15** **Pearson** seedhi line wale sambandh naapta hai; **Spearman** ranks use karta hai, isliye hamesha badhne wala koi bhi sambandh naapta hai (aur outliers se kam bigadta hai). Yahan y = x² lagataar badhta hai par seedhi line mein nahi → 0.981 1.0.

Aur phir se: correlation causation nahi hai. Yahan phone time aur marks saath chalte hain, par sirf data nahi bata sakta ki kaun kisko karta hai, ya koi teesri cheez dono ko.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nprint(np.median([3, 100, 5, 4, 2]))', answer: '4.0', out: true, why: { en: 'Sorted: 2 3 4 5 100.', hi: 'Sorted: 2 3 4 5 100.' } },
      { q: { en: 'For house prices with a few very expensive houses, which "typical" value is best?', hi: 'Kuch bahut mehenge gharon wale ghar ke daamon ke liye kaunsi "aam" value sabse achhi hai?' }, options: ['mean', 'median', 'max'], answer: 1, why: { en: 'The median is not pulled by extreme values.', hi: 'Median chhoti-badi values se nahi khinchta.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\na = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nprint(a.std())', answer: '2.0', out: true, why: { en: 'Population std (ddof=0) is exactly 2.', hi: 'Population std (ddof=0) bilkul 2 hai.' } },
      { q: { en: 'A value has z = −2. What does that mean?', hi: 'Ek value ka z = −2 hai. Matlab?' }, options: [{ en: '2 standard deviations below the mean', hi: 'Mean se 2 standard deviation neeche' }, { en: '2% below the mean', hi: 'Mean se 2% neeche' }, { en: 'It is an error', hi: 'Ye galti hai' }], answer: 0, why: { en: 'z counts standard deviations.', hi: 'z standard deviations ginta hai.' } },
      { q: { en: 'A test gives p = 0.20 with α = 0.05. What do you conclude?', hi: 'Test p = 0.20 deta hai, α = 0.05. Kya nishkarsh?' }, options: [{ en: 'There is definitely no difference', hi: 'Pakka koi farak nahi' }, { en: 'Not enough evidence of a difference', hi: 'Farak ka kaafi saboot nahi' }, { en: 'The difference is large', hi: 'Farak bada hai' }], answer: 1, why: { en: 'Failing to reject is not proof of no effect.', hi: 'Reject na kar paana asar na hone ka saboot nahi.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from scipy import stats\nprint(round(float(stats.norm.cdf(0)), 2))', answer: '0.5', out: true, why: { en: 'Half the bell curve lies below the mean.', hi: 'Aadha ghanta curve mean se neeche hai.' } },
      { q: { en: 'Which statements are true?', hi: 'Kaunsi baatein sahi hain?' }, options: [{ en: 'About 95% of normal data is within 2 std of the mean', hi: 'Normal data ka lagbhag 95% mean ke 2 std ke andar hai' }, { en: 'Correlation proves causation', hi: 'Correlation causation saabit karta hai' }, { en: 'Bigger samples give narrower confidence intervals', hi: 'Bade samples patle confidence intervals dete hain' }, { en: 'Use ddof=1 for a sample standard deviation', hi: 'Sample standard deviation ke liye ddof=1 use karo' }], answer: [0, 2, 3], why: { en: 'Correlation alone never proves cause.', hi: 'Akela correlation kabhi kaaran saabit nahi karta.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `describe(values)` returning a dict with keys `mean`, `median`, `std` (sample, ddof=1), `min`, `max`, `q1`, `q3`, `iqr`, all Python floats rounded to 2 decimals.', hi: '`describe(values)` likho jo `mean`, `median`, `std` (sample, ddof=1), `min`, `max`, `q1`, `q3`, `iqr` keys wali dict lautaye, sab Python floats 2 decimal round.' }, starter: 'import numpy as np\n\ndef describe(values):\n    pass\n',
      test: c`import numpy as np
d = describe([45, 52, 58, 61, 64, 67, 70, 72, 75, 78, 81, 85, 98])
assert d == {"mean": 69.69, "median": 70.0, "std": 14.26, "min": 45.0, "max": 98.0, "q1": 61.0, "q3": 78.0, "iqr": 17.0}, f"Got {d}"
assert all(type(v) is float for v in d.values())`, solution: 'import numpy as np\n\ndef describe(values):\n    a = np.array(values, dtype=float)\n    q1, q3 = np.percentile(a, [25, 75])\n    stats = {"mean": a.mean(), "median": np.median(a), "std": a.std(ddof=1), "min": a.min(), "max": a.max(), "q1": q1, "q3": q3, "iqr": q3 - q1}\n    return {k: round(float(v), 2) for k, v in stats.items()}' } },
    { exercise: { task: { en: 'Write `typical(values)` that returns the **median** if the data is skewed (mean and median differ by more than 10% of the median), otherwise the mean, rounded to 2 decimals.', hi: '`typical(values)` likho jo data tedha ho (mean aur median median ke 10% se zyada alag hon) to **median** lautaye, warna mean, 2 decimal round.' }, starter: 'import numpy as np\n\ndef typical(values):\n    pass\n',
      test: c`assert typical([12, 15, 14, 18, 16, 13, 250]) == 15.0 and typical([10, 11, 12, 13, 14]) == 12.0 and typical([1, 2, 3, 10]) == 2.5`, solution: 'import numpy as np\n\ndef typical(values):\n    mean, median = float(np.mean(values)), float(np.median(values))\n    if abs(mean - median) > 0.1 * abs(median):\n        return round(median, 2)\n    return round(mean, 2)' } },
    { exercise: { task: { en: 'Write `all_modes(values)` returning a sorted list of every most-common value (use `statistics.multimode`).', hi: '`statistics.multimode` se `all_modes(values)` likho jo har sabse aam value ki sorted list lautaye.' }, starter: 'import statistics\n\ndef all_modes(values):\n    pass\n',
      test: c`assert all_modes([3, 1, 3, 2, 1]) == [1, 3] and all_modes(["a", "b", "b"]) == ["b"] and all_modes([5]) == [5]`, solution: 'import statistics\n\ndef all_modes(values):\n    return sorted(statistics.multimode(values))' } },
    { exercise: { task: { en: 'Write `zscores(values)` returning a NumPy array of z-scores using the population std (`np.std`, ddof=0).', hi: 'Population std (`np.std`, ddof=0) se `zscores(values)` likho jo z-scores ka NumPy array lautaye.' }, starter: 'import numpy as np\n\ndef zscores(values):\n    pass\n',
      test: c`import numpy as np
z = zscores([2, 4, 4, 4, 5, 5, 7, 9])
assert np.allclose(z, [-1.5, -0.5, -0.5, -0.5, 0, 0, 1, 2]) and np.isclose(z.mean(), 0)`, solution: 'import numpy as np\n\ndef zscores(values):\n    a = np.asarray(values, dtype=float)\n    return (a - a.mean()) / a.std()' } },
    { exercise: { task: { en: 'Write `z_outliers(values, limit=2)` returning a list of the values whose |z| is greater than `limit` (population std), in their original order.', hi: '`z_outliers(values, limit=2)` likho jo un values ki list lautaye jinka |z| `limit` se zyada ho (population std), asli kram mein.' }, starter: 'import numpy as np\n\ndef z_outliers(values, limit=2):\n    pass\n',
      test: c`assert z_outliers([12, 15, 14, 18, 16, 13, 250]) == [250] and z_outliers([1, 2, 3]) == [] and z_outliers([0, 0, 0, 0, 10, -10], 1.5) == [10, -10]`, solution: 'import numpy as np\n\ndef z_outliers(values, limit=2):\n    a = np.asarray(values, dtype=float)\n    z = (a - a.mean()) / a.std()\n    return [v for v, zz in zip(values, z) if abs(zz) > limit]' } },
    { exercise: { task: { en: 'Marks in a board exam are normal with mean `mu` and std `sigma`. Write `share_between(lo, hi, mu, sigma)` returning the fraction of students scoring between lo and hi, rounded to 4 decimals (use `stats.norm.cdf`).', hi: 'Board exam ke marks normal hain, mean `mu` aur std `sigma`. `share_between(lo, hi, mu, sigma)` likho jo lo aur hi ke beech score karne wale students ka hissa 4 decimal round karke lautaye (`stats.norm.cdf` use karo).' }, starter: 'from scipy import stats\n\ndef share_between(lo, hi, mu, sigma):\n    pass\n',
      test: c`assert share_between(60, 80, 70, 10) == 0.6827 and share_between(50, 90, 70, 10) == 0.9545 and share_between(90, 200, 70, 10) == 0.0228`, solution: 'from scipy import stats\n\ndef share_between(lo, hi, mu, sigma):\n    return round(float(stats.norm.cdf(hi, mu, sigma) - stats.norm.cdf(lo, mu, sigma)), 4)' } },
    { exercise: { task: { en: 'Write `cutoff_for_top(fraction, mu, sigma)` returning the mark (rounded to 1 decimal) needed to be in the top `fraction` of a normal distribution (e.g. top 0.10 → `ppf(0.90)`).', hi: '`cutoff_for_top(fraction, mu, sigma)` likho jo normal distribution ke top `fraction` mein aane ke liye zaroori marks (1 decimal round) lautaye (jaise top 0.10 → `ppf(0.90)`).' }, starter: 'from scipy import stats\n\ndef cutoff_for_top(fraction, mu, sigma):\n    pass\n',
      test: c`assert cutoff_for_top(0.10, 70, 10) == 82.8 and cutoff_for_top(0.5, 60, 5) == 60.0 and cutoff_for_top(0.025, 100, 15) == 129.4`, solution: 'from scipy import stats\n\ndef cutoff_for_top(fraction, mu, sigma):\n    return round(float(stats.norm.ppf(1 - fraction, mu, sigma)), 1)' } },
    { exercise: { task: { en: 'Write `percentile_rank(values, x)` returning the percentage of values **less than or equal to** x, rounded to 1 decimal, without SciPy.', hi: 'SciPy ke bina `percentile_rank(values, x)` likho jo x se **kam ya barabar** values ka percentage 1 decimal round karke lautaye.' }, starter: 'import numpy as np\n\ndef percentile_rank(values, x):\n    pass\n',
      test: c`import linecache
assert "scipy" not in "".join(linecache.getlines("main.py"))
assert percentile_rank([72, 75, 78, 80, 81, 83, 85, 88, 90, 95], 85) == 70.0 and percentile_rank([1, 2, 3], 0) == 0.0 and percentile_rank([5, 5, 5], 5) == 100.0`, solution: 'import numpy as np\n\ndef percentile_rank(values, x):\n    a = np.asarray(values)\n    return round(float((a <= x).mean() * 100), 1)' } },
    { exercise: { task: { en: 'Estimate by **simulation** (200,000 rolls of `dice` fair dice with `np.random.default_rng(seed)`) the probability that their sum is at least `target`. Write `prob_sum_at_least(dice, target, seed=0)` returning it rounded to 2 decimals.', hi: '**Simulation** se andaaza lagao (`np.random.default_rng(seed)` se `dice` imaandaar paso ke 200,000 rolls) ki unka jod kam se kam `target` ho. `prob_sum_at_least(dice, target, seed=0)` likho jo ise 2 decimal round karke lautaye.' }, starter: 'import numpy as np\n\ndef prob_sum_at_least(dice, target, seed=0):\n    pass\n',
      test: c`import linecache
assert "for " not in "".join(linecache.getlines("main.py")), "Use NumPy arrays, not a loop"
assert prob_sum_at_least(2, 10) in (0.16, 0.17, 0.18) and prob_sum_at_least(1, 1) == 1.0 and prob_sum_at_least(3, 18) in (0.0, 0.01)`, solution: 'import numpy as np\n\ndef prob_sum_at_least(dice, target, seed=0):\n    rng = np.random.default_rng(seed)\n    sums = rng.integers(1, 7, size=(200_000, dice)).sum(axis=1)\n    return round(float((sums >= target).mean()), 2)' } },
    { exercise: { task: { en: 'Show the central limit theorem: write `sample_mean_std(n, samples=20000, seed=0)` that draws `samples` samples of size `n` from an exponential distribution with scale 10 and returns the standard deviation of their means, rounded to 1 decimal. It should be close to 10 / √n.', hi: 'Central limit theorem dikhao: `sample_mean_std(n, samples=20000, seed=0)` likho jo scale 10 wale exponential distribution se size `n` ke `samples` samples le aur unke means ka standard deviation 1 decimal round karke lautaye. Ye 10 / √n ke paas hona chahiye.' }, starter: 'import numpy as np\n\ndef sample_mean_std(n, samples=20000, seed=0):\n    pass\n',
      test: c`import numpy as np
for n in [4, 25, 100]:
    assert abs(sample_mean_std(n) - 10 / np.sqrt(n)) <= 0.2, f"n={n}: got {sample_mean_std(n)}, expected about {10 / np.sqrt(n):.1f}"`, solution: 'import numpy as np\n\ndef sample_mean_std(n, samples=20000, seed=0):\n    rng = np.random.default_rng(seed)\n    means = rng.exponential(10, size=(samples, n)).mean(axis=1)\n    return round(float(means.std()), 1)' } },
    { exercise: { task: { en: 'Write `mean_ci(values, confidence=0.95)` returning a tuple `(low, high)` for the confidence interval of the mean using the t-distribution, rounded to 2 decimals.', hi: '`mean_ci(values, confidence=0.95)` likho jo t-distribution se mean ke confidence interval ka tuple `(low, high)` 2 decimal round karke lautaye.' }, starter: 'import numpy as np\nfrom scipy import stats\n\ndef mean_ci(values, confidence=0.95):\n    pass\n',
      test: c`assert mean_ci([72, 75, 78, 80, 81, 83, 85, 88, 90, 95]) == (77.67, 87.73)
lo, hi = mean_ci([72, 75, 78, 80, 81, 83, 85, 88, 90, 95], 0.99)
assert lo < 77.67 and hi > 87.73, "A 99% interval must be wider"`, solution: 'import numpy as np\nfrom scipy import stats\n\ndef mean_ci(values, confidence=0.95):\n    a = np.asarray(values, dtype=float)\n    se = a.std(ddof=1) / np.sqrt(len(a))\n    t = stats.t.ppf((1 + confidence) / 2, df=len(a) - 1)\n    return round(float(a.mean() - t * se), 2), round(float(a.mean() + t * se), 2)' } },
    { exercise: { task: { en: 'Write `compare_groups(a, b, alpha=0.05)` that runs `stats.ttest_ind` and returns a dict: `diff` (mean of a − mean of b, rounded to 2), `p` (rounded to 4) and `significant` (True if p < alpha).', hi: '`compare_groups(a, b, alpha=0.05)` likho jo `stats.ttest_ind` chalaye aur dict lautaye: `diff` (a ka mean − b ka mean, 2 round), `p` (4 round) aur `significant` (p < alpha ho to True).' }, starter: 'import numpy as np\nfrom scipy import stats\n\ndef compare_groups(a, b, alpha=0.05):\n    pass\n',
      test: c`r = compare_groups([72, 75, 78, 80, 81, 83, 85, 88, 90, 95], [65, 70, 71, 74, 76, 77, 79, 80, 82, 86])
assert r == {"diff": 6.7, "p": 0.0366, "significant": True}, f"Got {r}"
assert compare_groups([1, 2, 3, 4], [2, 3, 1, 4])["significant"] is False`, solution: 'import numpy as np\nfrom scipy import stats\n\ndef compare_groups(a, b, alpha=0.05):\n    res = stats.ttest_ind(a, b)\n    p = float(res.pvalue)\n    return {"diff": round(float(np.mean(a) - np.mean(b)), 2), "p": round(p, 4), "significant": p < alpha}' } },
    { exercise: { task: { en: 'A/B test: write `ab_test(conv_a, n_a, conv_b, n_b, alpha=0.05)` where conv = number who converted out of n visitors. Build the 2×2 table (converted, not converted), run `stats.chi2_contingency`, and return `(rate_a, rate_b, p, winner)` with rates and p rounded to 4, and winner `"A"`, `"B"` or `"no clear winner"` (if p ≥ alpha).', hi: 'A/B test: `ab_test(conv_a, n_a, conv_b, n_b, alpha=0.05)` likho jahan conv = n visitors mein se convert hone walon ki ginti. 2×2 table (converted, not converted) banao, `stats.chi2_contingency` chalao, aur `(rate_a, rate_b, p, winner)` lautao, rates aur p 4 round, winner `"A"`, `"B"` ya `"no clear winner"` (agar p ≥ alpha).' }, starter: 'import numpy as np\nfrom scipy import stats\n\ndef ab_test(conv_a, n_a, conv_b, n_b, alpha=0.05):\n    pass\n',
      test: c`assert ab_test(120, 1000, 150, 1000) == (0.12, 0.15, 0.0577, "no clear winner")
ra, rb, p, w = ab_test(200, 2000, 300, 2000)
assert (ra, rb, w) == (0.1, 0.15, "B") and p < 0.05
assert ab_test(300, 2000, 200, 2000)[3] == "A"`, solution: 'import numpy as np\nfrom scipy import stats\n\ndef ab_test(conv_a, n_a, conv_b, n_b, alpha=0.05):\n    table = np.array([[conv_a, n_a - conv_a], [conv_b, n_b - conv_b]])\n    _, p, _, _ = stats.chi2_contingency(table)\n    ra, rb = conv_a / n_a, conv_b / n_b\n    if p >= alpha:\n        winner = "no clear winner"\n    else:\n        winner = "A" if ra > rb else "B"\n    return round(ra, 4), round(rb, 4), round(float(p), 4), winner' } },
    { exercise: { task: { en: 'Write `pearson(x, y)` **from the formula** (no SciPy, no `corrcoef`): r = Σ(dx·dy) / √(Σdx² · Σdy²), where dx = x − mean(x). Return it rounded to 3 decimals.', hi: '**Formula se** `pearson(x, y)` likho (SciPy nahi, `corrcoef` nahi): r = Σ(dx·dy) / √(Σdx² · Σdy²), jahan dx = x − mean(x). 3 decimal round karke lautao.' }, starter: 'import numpy as np\n\ndef pearson(x, y):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "corrcoef" not in src and "scipy" not in src
assert pearson([2, 4, 6, 8, 10, 12], [92, 88, 84, 80, 76, 72]) == -1.0 and pearson([1, 2, 3, 4, 5], [2, 4, 5, 4, 5]) == 0.775`, solution: 'import numpy as np\n\ndef pearson(x, y):\n    x, y = np.asarray(x, dtype=float), np.asarray(y, dtype=float)\n    dx, dy = x - x.mean(), y - y.mean()\n    return round(float((dx * dy).sum() / np.sqrt((dx ** 2).sum() * (dy ** 2).sum())), 3)' } },
    { exercise: { task: { en: 'Write `strongest_pair(df)` returning a tuple `(col1, col2, r)` for the two different numeric columns with the largest **absolute** correlation (`df.corr()`), with the column names in alphabetical order and r rounded to 2.', hi: '`strongest_pair(df)` likho jo un do alag numeric columns ka tuple `(col1, col2, r)` lautaye jinka **absolute** correlation (`df.corr()`) sabse bada ho, column names alphabetical kram mein aur r 2 round.' }, starter: 'import pandas as pd\n\ndef strongest_pair(df):\n    pass\n',
      test: c`import pandas as pd
df = pd.DataFrame({"sleep": [8, 7, 6, 5, 7, 6], "screen": [1, 3, 4, 6, 2, 5], "marks": [80, 74, 70, 60, 77, 72]})
assert strongest_pair(df) == ("screen", "sleep", -0.97), f"Got {strongest_pair(df)}"`, solution: 'import pandas as pd\n\ndef strongest_pair(df):\n    corr = df.corr()\n    best = None\n    cols = list(corr.columns)\n    for i in range(len(cols)):\n        for j in range(i + 1, len(cols)):\n            r = corr.iloc[i, j]\n            if best is None or abs(r) > abs(best[2]):\n                a, b = sorted([cols[i], cols[j]])\n                best = (a, b, r)\n    return best[0], best[1], round(float(best[2]), 2)' } },
    { exercise: { task: { en: 'Write `rank_corr(x, y)` returning the **Spearman** correlation (`stats.spearmanr`) rounded to 3, and `is_monotonic_strong(x, y)` returning True when it is above 0.9 in absolute value.', hi: '`rank_corr(x, y)` likho jo **Spearman** correlation (`stats.spearmanr`) 3 round karke lautaye, aur `is_monotonic_strong(x, y)` jo absolute value 0.9 se zyada hone par True lautaye.' }, starter: 'from scipy import stats\n\ndef rank_corr(x, y):\n    pass\n\ndef is_monotonic_strong(x, y):\n    pass\n',
      test: c`assert rank_corr([1, 2, 3, 4, 5], [1, 4, 9, 16, 25]) == 1.0 and rank_corr([1, 2, 3, 4], [4, 3, 2, 1]) == -1.0
assert is_monotonic_strong([1, 2, 3, 4, 5], [2, 8, 30, 40, 1000]) is True and is_monotonic_strong([1, 2, 3, 4], [2, 1, 4, 3]) is False`, solution: 'from scipy import stats\n\ndef rank_corr(x, y):\n    return round(float(stats.spearmanr(x, y)[0]), 3)\n\ndef is_monotonic_strong(x, y):\n    return abs(rank_corr(x, y)) > 0.9' } },
    { exercise: { task: { en: 'Write `weighted_mean(values, weights)` (e.g. CGPA from grade points and credits) and `coef_variation(values)` = sample std ÷ mean × 100 (how big the spread is compared with the average), both rounded to 2.', hi: '`weighted_mean(values, weights)` (jaise grade points aur credits se CGPA) aur `coef_variation(values)` = sample std ÷ mean × 100 (average ke mukable failaav kitna bada) likho, dono 2 round.' }, starter: 'import numpy as np\n\ndef weighted_mean(values, weights):\n    pass\n\ndef coef_variation(values):\n    pass\n',
      test: c`assert weighted_mean([9, 8, 10, 7], [4, 3, 2, 4]) == 8.31 and weighted_mean([5], [1]) == 5.0
assert coef_variation([45, 52, 58, 61, 64, 67, 70, 72, 75, 78, 81, 85, 98]) == 20.46 and coef_variation([5, 5, 5]) == 0.0`, solution: 'import numpy as np\n\ndef weighted_mean(values, weights):\n    return round(float(np.average(values, weights=weights)), 2)\n\ndef coef_variation(values):\n    a = np.asarray(values, dtype=float)\n    return round(float(a.std(ddof=1) / a.mean() * 100), 2)' } },
    { h: { en: 'Counting distributions: binomial and Poisson', hi: 'Ginti wale distributions: binomial aur Poisson' } },
    { title: { en: 'How likely are k successes, or k events?', hi: 'k safaltaon ya k ghatnaon ki sambhavna kitni?' },
      code: c`from scipy import stats

# Binomial: 10 independent tries, each succeeds with p = 0.2 (e.g. 10 customers, 20% buy)
print(round(float(stats.binom.pmf(3, 10, 0.2)), 4))     # exactly 3 buy
print(round(float(stats.binom.sf(4, 10, 0.2)), 4))      # more than 4 buy (P(X > 4))

# Poisson: events at an average rate (e.g. 2.5 support calls per hour)
print(round(float(stats.poisson.pmf(0, 2.5)), 4))       # no calls in an hour
print(round(float(stats.poisson.sf(5, 2.5)), 4))        # more than 5 calls (plan extra staff)` },
    { how: { en: `- The **binomial** distribution counts successes in a fixed number of independent yes/no tries with the same probability: buyers among visitors, defective items in a batch, correct guesses in a quiz → 0.2013 and 0.0328.
- The **Poisson** distribution counts events in a fixed time or space when they happen independently at an average rate λ: calls per hour, accidents per month, typos per page → 0.0821 and 0.042.
- \`pmf(k)\` = probability of exactly k; \`cdf(k)\` = at most k; \`sf(k)\` = 1 − cdf(k) = more than k.`,
      hi: `- **Binomial** distribution ek hi sambhavna wali, fixed sankhya ki aazaad haan/na koshishon mein safaltaayein ginta hai: visitors mein kharidaar, batch mein kharab items, quiz mein sahi andaaze → 0.2013 aur 0.0328.
- **Poisson** distribution fixed samay ya jagah mein ghatnaayein ginta hai jab wo average dar λ se aazaad roop se hoti hain: ghante mein calls, mahine mein durghatnaayein, page par typos → 0.0821 aur 0.042.
- \`pmf(k)\` = bilkul k ki sambhavna; \`cdf(k)\` = zyada se zyada k; \`sf(k)\` = 1 − cdf(k) = k se zyada.` } },
    { exercise: { task: { en: 'A shop converts 5% of visitors. For 40 visitors, write `buy_probs(n=40, p=0.05)` returning `(P(no one buys), P(at least 3 buy))`, both rounded to 4, with `scipy.stats.binom`.', hi: 'Ek dukaan 5% visitors ko kharidaar banati hai. 40 visitors ke liye `scipy.stats.binom` se `buy_probs(n=40, p=0.05)` likho jo `(P(koi na kharide), P(kam se kam 3 kharidein))` lautaye, dono 4 round.' }, starter: 'from scipy import stats\n\ndef buy_probs(n=40, p=0.05):\n    pass\n',
      test: c`from scipy import stats
a, b = buy_probs()
assert a == round(float(stats.binom.pmf(0, 40, 0.05)), 4) and b == round(float(stats.binom.sf(2, 40, 0.05)), 4) and a == 0.1285`, solution: 'from scipy import stats\n\ndef buy_probs(n=40, p=0.05):\n    return round(float(stats.binom.pmf(0, n, p)), 4), round(float(stats.binom.sf(2, n, p)), 4)' } },
    { exercise: { task: { en: 'A help desk gets 4 calls per hour on average. Write `staff_needed(rate, max_risk)` returning the smallest number of calls k the desk must be able to handle so that P(more than k calls in an hour) ≤ max_risk (use `stats.poisson.sf`).', hi: 'Help desk ko ghante mein average 4 calls aati hain. `staff_needed(rate, max_risk)` likho jo sabse chhoti calls ki sankhya k lautaye jise desk sambhal sake taaki P(ghante mein k se zyada calls) ≤ max_risk ho (`stats.poisson.sf` use karo).' }, starter: 'from scipy import stats\n\ndef staff_needed(rate, max_risk):\n    pass\n',
      test: c`assert staff_needed(4, 0.05) == 8 and staff_needed(4, 0.01) == 9 and staff_needed(0.5, 0.1) == 1`, solution: 'from scipy import stats\n\ndef staff_needed(rate, max_risk):\n    k = 0\n    while stats.poisson.sf(k, rate) > max_risk:\n        k += 1\n    return k' } },
  ],
};
