// Python › Machine learning › 4. Unsupervised learning: clustering, PCA, anomaly detection. Original lesson for CodeSeekho.
const c = String.raw;

const SEG = c`import numpy as np
import pandas as pd

def customers(seed=0):
    rng = np.random.default_rng(seed)
    parts = [np.column_stack([rng.normal(s, 6, 40), rng.normal(v, 4, 40)]) for s, v in [(25, 20), (80, 15), (55, 70)]]
    return pd.DataFrame(np.vstack(parts), columns=["monthly_spend", "visits"])
`;

export default {
  id: 'ml-unsupervised',
  title: { en: 'Unsupervised learning: clustering, PCA and anomaly detection', hi: 'Unsupervised learning: clustering, PCA aur anomaly detection' },
  blocks: [
    { en: `In **unsupervised learning** there is no answer column \`y\`. The model looks for structure on its own:

| Task | Question | scikit-learn |
|---|---|---|
| **Clustering** | which items naturally form groups? (customer segments, similar news articles) | \`KMeans\`, \`DBSCAN\`, \`AgglomerativeClustering\` |
| **Dimensionality reduction** | can 64 columns be summarised by 2–10 new ones? (visualisation, compression, speed) | \`PCA\`, \`TSNE\` |
| **Anomaly detection** | which items are unusual? (fraud, faulty machines) | \`IsolationForest\`, \`LocalOutlierFactor\` |

**k-means** in one paragraph: choose k; place k centres; assign every point to its nearest centre; move each centre to the average of its points; repeat until nothing changes. Because it uses distances, **scale the features first**. You choose k with the **elbow** method (where inertia stops dropping fast) and the **silhouette score** (−1 to 1; higher means tighter, better-separated clusters), plus common sense about what the groups mean.

**PCA** finds new axes (principal components) along which the data varies the most; keeping the first few keeps most of the information in fewer columns.

Unsupervised results need **interpretation**: the algorithm says "these 40 customers are similar", and you work out that they are "high spenders who rarely visit".`,
      hi: `**Unsupervised learning** mein jawab wala column \`y\` nahi hota. Model khud banaavat dhoondhta hai:

| Kaam | Sawaal | scikit-learn |
|---|---|---|
| **Clustering** | kaunsi cheezein apne aap groups banati hain? (customer segments, milti-julti khabrein) | \`KMeans\`, \`DBSCAN\`, \`AgglomerativeClustering\` |
| **Dimensionality reduction** | kya 64 columns ko 2–10 naye columns mein samjhaya ja sakta hai? (visualisation, compression, speed) | \`PCA\`, \`TSNE\` |
| **Anomaly detection** | kaunsi cheezein anokhi hain? (fraud, kharab machines) | \`IsolationForest\`, \`LocalOutlierFactor\` |

**k-means** ek paragraph mein: k chuno; k kendra rakho; har point ko sabse paas ke kendra ko do; har kendra ko uske points ke average par le jao; tab tak dohrao jab tak kuch na badle. Ye dooriyan use karta hai, isliye **pehle features scale karo**. k ko **elbow** tareeke (jahan inertia tezi se girna band kare) aur **silhouette score** (−1 se 1; zyada matlab kase hue, achhe se alag clusters) se chuno, aur groups ke matlab par samajh se.

**PCA** naye axes (principal components) dhoondhta hai jin par data sabse zyada badalta hai; pehle kuch rakhne se kam columns mein zyaadatar jaankari bach jaati hai.

Unsupervised results ko **samjhana** padta hai: algorithm kehta hai "ye 40 customers milte-julte hain", aur tum samajhte ho ki wo "zyada kharch karne wale jo kam aate hain" hain.` },

    { h: { en: 'Customer segments with k-means', hi: 'k-means se customer segments' } },
    { title: { en: 'Find the groups, then name them', hi: 'Groups dhoondho, phir unhe naam do' },
      code: SEG + c`
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score

df = customers()
X = StandardScaler().fit_transform(df)
km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)
df["segment"] = km.labels_

profile = df.groupby("segment")[["monthly_spend", "visits"]].mean().round(1)
print(profile.sort_values("monthly_spend").reset_index(drop=True))
print(sorted(np.bincount(km.labels_).tolist()), round(silhouette_score(X, km.labels_), 2))

for k in [2, 3, 4, 5, 6]:
    model = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    print(k, round(model.inertia_, 1), round(silhouette_score(X, model.labels_), 2))` },
    { how: { en: `- **\`customers\`** makes 120 shoppers with two features: monthly spend (Rs hundreds) and visits per month, secretly in three groups.
- **Scaling** first, so spend and visits count equally in the distances.
- **\`KMeans(n_clusters=3, n_init=10)\`** tries 10 different random starts and keeps the best (k-means can get stuck in a poor solution). \`labels_\` = the cluster of each row. The numbers 0/1/2 are just names with no order.
- **Profile** each segment by averaging its features → spend 24.6, visits 21.2 / spend 55.0, visits 69.2 / spend 80.0, visits 14.3. Now name them: "budget regulars", "very frequent mid-spenders", "big spenders who rarely come". Marketing would treat each group differently.
- Sizes and silhouette → [40, 40, 40] 0.84 (very clear clusters).
- **Choosing k**: inertia (sum of squared distances to centres) always falls as k grows (k=2: 119.1, k=3: 10.1, k=4: 8.1…), so look for the **elbow**: the big drop stops at k=3. The silhouette is also highest at k=3 (0.84 vs 0.57, 0.7, 0.56, 0.41).`,
      hi: `- **\`customers\`** do features wale 120 kharidaar banata hai: mahine ka kharch (Rs saikdon mein) aur mahine mein visits, chupke se teen groups mein.
- Pehle **scaling**, taaki dooriyon mein kharch aur visits barabar ginein.
- **\`KMeans(n_clusters=3, n_init=10)\`** 10 alag random shuruaat try karke sabse achhi rakhta hai (k-means kharab hal mein atak sakta hai). \`labels_\` = har row ka cluster. Numbers 0/1/2 bas naam hain, koi kram nahi.
- Har segment ka **profile**: features ka average → kharch 24.6, visits 21.2 / kharch 55.0, visits 69.2 / kharch 80.0, visits 14.3. Ab naam do: "kam budget wale niyamit", "bahut baar aane wale madhyam kharch", "bade kharch wale jo kam aate hain". Marketing har group se alag tarah pesh aayegi.
- Sizes aur silhouette → [40, 40, 40] 0.84 (bahut saaf clusters).
- **k chunna**: inertia (kendron tak squared dooriyon ka jod) k badhne par hamesha girta hai (k=2: 119.1, k=3: 10.1, k=4: 8.1…), isliye **elbow** dekho: bada giraav k=3 par ruk jaata hai. Silhouette bhi k=3 par sabse zyada hai (0.84 vs 0.57, 0.7, 0.56, 0.41).` } },

    { h: { en: 'PCA and anomaly detection', hi: 'PCA aur anomaly detection' } },
    { title: { en: '64 pixels → 2 numbers, and spotting strange transactions', hi: '64 pixels → 2 numbers, aur ajeeb transactions pehchanna' },
      code: c`import numpy as np
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.ensemble import IsolationForest

X, y = load_digits(return_X_y=True)
print(X.shape)
pca = PCA(n_components=2).fit(X)
X2 = pca.transform(X)
print(X2.shape, pca.explained_variance_ratio_.round(3), round(float(pca.explained_variance_ratio_.sum()), 3))
cumulative = np.cumsum(PCA().fit(X).explained_variance_ratio_)
print(int(np.argmax(cumulative >= 0.9)) + 1)

rng = np.random.default_rng(1)
amounts = np.vstack([rng.normal(500, 80, (200, 1)), [[2500], [3100], [-50]]])
iso = IsolationForest(contamination=0.02, random_state=0).fit(amounts)
flags = iso.predict(amounts)
print(int((flags == -1).sum()), sorted(amounts[flags == -1].ravel().round(0).tolist()))` },
    { how: { en: `- **Lines 6–7** each digit image is 8×8 = **64 features** → (1797, 64).
- **Lines 8–10** PCA squeezes them into **2 components**; \`explained_variance_ratio_\` says how much of the variation each keeps → (1797, 2) [0.149 0.136] 0.285. Two numbers keep 28.5% of the information: enough to **plot** all digits on a scatter chart and see them group by digit.
- **Lines 11–12** how many components keep 90% of the variation → 21: a 3× smaller dataset with little loss, which speeds up other models.
- **Lines 14–15** 200 normal transaction amounts around Rs 500, plus three strange ones (2500, 3100, −50).
- **Lines 16–18** \`IsolationForest\` isolates points with random splits; unusual points get isolated quickly. \`contamination\` = the share of anomalies we expect. \`predict\` gives −1 for anomalies → 5 [-50.0, 704.0, 730.0, 2500.0, 3100.0]: all three planted ones, plus two borderline large normal amounts. A human then reviews the flagged cases.`,
      hi: `- **Line 6–7** har digit image 8×8 = **64 features** hai → (1797, 64).
- **Line 8–10** PCA unhe **2 components** mein dabaata hai; \`explained_variance_ratio_\` batata hai har ek kitna badlaav rakhta hai → (1797, 2) [0.149 0.136] 0.285. Do numbers 28.5% jaankari rakhte hain: saare digits ko scatter chart par **plot** karke digit ke hisaab se group hote dekhne ke liye kaafi.
- **Line 11–12** kitne components 90% badlaav rakhte hain → 21: kam nuksaan ke saath 3× chhota dataset, jo doosre models tez karta hai.
- **Line 14–15** Rs 500 ke aas-paas 200 normal transaction amounts, plus teen ajeeb (2500, 3100, −50).
- **Line 16–18** \`IsolationForest\` random splits se points alag karta hai; anokhe points jaldi alag ho jaate hain. \`contamination\` = anomalies ka ummeed kiya hissa. \`predict\` anomalies ke liye −1 deta hai → 5 [-50.0, 704.0, 730.0, 2500.0, 3100.0]: teeno daale gaye, plus do seema par wale bade normal amounts. Phir insaan chinhit cases dekhta hai.` } },
    { tip: { en: `Other clustering tools: **DBSCAN** finds clusters of any shape and labels noise points as -1 (no k needed, but you set a distance \`eps\`); **AgglomerativeClustering** builds a tree of merges (a dendrogram). For text, documents are first turned into vectors (TF-IDF or embeddings, see the NLP lesson) and then clustered the same way.`,
      hi: `Clustering ke aur tools: **DBSCAN** kisi bhi aakaar ke clusters dhoondhta hai aur shor wale points ko -1 label deta hai (k nahi chahiye, par doori \`eps\` set karte ho); **AgglomerativeClustering** jodne ka ek ped (dendrogram) banata hai. Text ke liye documents pehle vectors (TF-IDF ya embeddings, NLP lesson dekho) mein badalte hain aur phir waise hi cluster hote hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'Grouping customers without any labels is…', hi: 'Bina labels ke customers ko group karna…' }, options: [{ en: 'clustering', hi: 'clustering' }, { en: 'classification', hi: 'classification' }, { en: 'regression', hi: 'regression' }], answer: 0, why: { en: 'No answer column: unsupervised.', hi: 'Jawab column nahi: unsupervised.' } },
      { q: { en: 'Why scale features before k-means?', hi: 'k-means se pehle features scale kyun karein?' }, options: [{ en: 'It uses distances; big-unit features would dominate', hi: 'Ye dooriyan use karta hai; badi unit wale features haavi ho jaate' }, { en: 'k-means needs integers', hi: 'k-means ko integers chahiye' }, { en: 'To make it supervised', hi: 'Supervised banane ke liye' }], answer: 0, why: { en: 'Rs 50,000 vs 3 visits would ignore visits.', hi: 'Rs 50,000 vs 3 visits mein visits nazarandaaz ho jaate.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nfrom sklearn.cluster import KMeans\nX = np.array([[0], [1], [10], [11]])\nm = KMeans(n_clusters=2, n_init=10, random_state=0).fit(X)\nprint(sorted(m.cluster_centers_.ravel().tolist()))', answer: '[0.5, 10.5]', out: true, why: { en: 'Each centre is the mean of its points.', hi: 'Har kendra apne points ka mean hai.' } },
      { q: { en: 'Inertia always goes down as k increases. How do you choose k?', hi: 'k badhne par inertia hamesha ghatta hai. k kaise chunein?' }, options: [{ en: 'Pick the largest k', hi: 'Sabse bada k' }, { en: 'Look for the elbow and the best silhouette, and check the groups make sense', hi: 'Elbow aur sabse achha silhouette dekho, aur check karo groups ka matlab bane' }, { en: 'Always k = 3', hi: 'Hamesha k = 3' }], answer: 1, why: { en: 'More clusters always fit tighter but stop being useful.', hi: 'Zyada clusters hamesha kase hote hain par kaam ke nahi rehte.' } },
      { q: { en: 'PCA with explained_variance_ratio_ [0.6, 0.25, …] keeps how much information in 2 components?', hi: 'explained_variance_ratio_ [0.6, 0.25, …] wala PCA 2 components mein kitni jaankari rakhta hai?' }, options: ['60%', '85%', '25%'], answer: 1, why: { en: '0.6 + 0.25.', hi: '0.6 + 0.25.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `segment(df, k)` that scales the columns with `StandardScaler`, runs `KMeans(n_clusters=k, n_init=10, random_state=0)`, and returns a copy of `df` with a `segment` column.', hi: '`segment(df, k)` likho jo columns ko `StandardScaler` se scale kare, `KMeans(n_clusters=k, n_init=10, random_state=0)` chalaye, aur `segment` column ke saath `df` ki copy lautaye.' }, starter: 'import pandas as pd\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\n\ndef segment(df, k):\n    pass\n',
      test: SEG + c`d = customers()
out = segment(d, 3)
assert "segment" in out.columns and "segment" not in d.columns
assert sorted(out["segment"].value_counts().tolist()) == [40, 40, 40]`, solution: 'import pandas as pd\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\n\ndef segment(df, k):\n    X = StandardScaler().fit_transform(df)\n    out = df.copy()\n    out["segment"] = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)\n    return out' } },
    { exercise: { task: { en: 'Write `profile(df)` for a DataFrame with a `segment` column: return the mean of every other column per segment, rounded to 1, sorted by the first feature column, with the index reset.', hi: '`segment` column wale DataFrame ke liye `profile(df)` likho: har segment ke liye baaki har column ka mean, 1 round, pehle feature column se sorted, index reset karke lautao.' }, starter: 'import pandas as pd\n\ndef profile(df):\n    pass\n',
      test: c`import pandas as pd
d = pd.DataFrame({"spend": [10, 12, 50, 52, 30], "visits": [5, 7, 1, 3, 9], "segment": [2, 2, 0, 0, 1]})
p = profile(d)
assert p.columns.tolist() == ["spend", "visits"] and p.values.tolist() == [[11.0, 6.0], [30.0, 9.0], [51.0, 2.0]]`, solution: 'import pandas as pd\n\ndef profile(df):\n    features = [col for col in df.columns if col != "segment"]\n    means = df.groupby("segment")[features].mean().round(1)\n    return means.sort_values(features[0]).reset_index(drop=True)' } },
    { exercise: { task: { en: 'Write `elbow(X, ks)` returning a dict k → inertia (rounded to 1) for `KMeans(n_clusters=k, n_init=10, random_state=0)` and `best_silhouette(X, ks)` returning the k with the highest silhouette score.', hi: '`KMeans(n_clusters=k, n_init=10, random_state=0)` ke liye `elbow(X, ks)` likho jo dict k → inertia (1 round) lautaye, aur `best_silhouette(X, ks)` jo sabse zyada silhouette score wala k lautaye.' }, starter: 'from sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\ndef elbow(X, ks):\n    pass\n\ndef best_silhouette(X, ks):\n    pass\n',
      test: SEG + c`from sklearn.preprocessing import StandardScaler
X = StandardScaler().fit_transform(customers())
e = elbow(X, [2, 3, 4])
assert list(e) == [2, 3, 4] and e[2] > e[3] > e[4]
assert best_silhouette(X, [2, 3, 4, 5]) == 3`, solution: 'from sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\ndef elbow(X, ks):\n    return {k: round(float(KMeans(n_clusters=k, n_init=10, random_state=0).fit(X).inertia_), 1) for k in ks}\n\ndef best_silhouette(X, ks):\n    scores = {k: silhouette_score(X, KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)) for k in ks}\n    return max(scores, key=scores.get)' } },
    { exercise: { task: { en: 'Write k-means **from scratch** for one step: `assign(X, centres)` returns the index of the nearest centre for every row; `update(X, labels, k)` returns the new centres as the mean of each cluster\'s rows. Use NumPy broadcasting.', hi: 'k-means ka ek kadam **shuru se** likho: `assign(X, centres)` har row ke sabse paas wale kendra ka index lautaye; `update(X, labels, k)` har cluster ki rows ke mean ko naye kendra ki tarah lautaye. NumPy broadcasting use karo.' }, starter: 'import numpy as np\n\ndef assign(X, centres):\n    pass\n\ndef update(X, labels, k):\n    pass\n',
      test: c`import numpy as np, linecache
assert "sklearn" not in "".join(linecache.getlines("main.py"))
X = np.array([[0, 0], [1, 0], [10, 10], [11, 10], [0, 1]], dtype=float)
lab = assign(X, np.array([[0, 0], [10, 10]], dtype=float))
assert lab.tolist() == [0, 0, 1, 1, 0]
assert np.allclose(update(X, lab, 2), [[1 / 3, 1 / 3], [10.5, 10]])`, solution: 'import numpy as np\n\ndef assign(X, centres):\n    distances = np.linalg.norm(X[:, np.newaxis, :] - centres[np.newaxis, :, :], axis=2)\n    return distances.argmin(axis=1)\n\ndef update(X, labels, k):\n    return np.array([X[labels == j].mean(axis=0) for j in range(k)])' } },
    { exercise: { task: { en: 'Write `pca_2d(X)` returning `(X2, kept)`: the data projected onto 2 principal components (after `StandardScaler`) and the fraction of variance kept, rounded to 3.', hi: '`pca_2d(X)` likho jo `(X2, kept)` lautaye: 2 principal components par project hua data (`StandardScaler` ke baad) aur rakha gaya variance ka hissa, 3 round.' }, starter: 'from sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\n\ndef pca_2d(X):\n    pass\n',
      test: c`from sklearn.datasets import load_wine
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
X, _ = load_wine(return_X_y=True)
X2, kept = pca_2d(X)
assert X2.shape == (178, 2) and kept == round(float(PCA(2).fit(StandardScaler().fit_transform(X)).explained_variance_ratio_.sum()), 3)`, solution: 'from sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\n\ndef pca_2d(X):\n    Xs = StandardScaler().fit_transform(X)\n    pca = PCA(n_components=2).fit(Xs)\n    return pca.transform(Xs), round(float(pca.explained_variance_ratio_.sum()), 3)' } },
    { exercise: { task: { en: 'Write `components_for(X, share)` returning how many PCA components are needed to keep at least `share` (e.g. 0.9) of the variance (use `np.cumsum` of `explained_variance_ratio_`).', hi: '`components_for(X, share)` likho jo lautaye ki kam se kam `share` (jaise 0.9) variance rakhne ke liye kitne PCA components chahiye (`explained_variance_ratio_` ka `np.cumsum` use karo).' }, starter: 'import numpy as np\nfrom sklearn.decomposition import PCA\n\ndef components_for(X, share):\n    pass\n',
      test: c`from sklearn.datasets import load_digits
X, _ = load_digits(return_X_y=True)
assert components_for(X, 0.9) == 21 and components_for(X, 0.5) < components_for(X, 0.95)`, solution: 'import numpy as np\nfrom sklearn.decomposition import PCA\n\ndef components_for(X, share):\n    cumulative = np.cumsum(PCA().fit(X).explained_variance_ratio_)\n    return int(np.argmax(cumulative >= share)) + 1' } },
    { exercise: { task: { en: 'Write `flag_anomalies(values, share)` that fits `IsolationForest(contamination=share, random_state=0)` on a 1-D list of numbers and returns the sorted list of values it flags as anomalies (prediction −1).', hi: '`flag_anomalies(values, share)` likho jo numbers ki 1-D list par `IsolationForest(contamination=share, random_state=0)` fit kare aur jinhe anomaly (prediction −1) maane un values ki sorted list lautaye.' }, starter: 'import numpy as np\nfrom sklearn.ensemble import IsolationForest\n\ndef flag_anomalies(values, share):\n    pass\n',
      test: c`import numpy as np
rng = np.random.default_rng(3)
vals = rng.normal(100, 5, 300).round(1).tolist() + [400.0, -200.0]
out = flag_anomalies(vals, 0.01)
assert 400.0 in out and -200.0 in out and len(out) <= 4`, solution: 'import numpy as np\nfrom sklearn.ensemble import IsolationForest\n\ndef flag_anomalies(values, share):\n    X = np.asarray(values, dtype=float).reshape(-1, 1)\n    flags = IsolationForest(contamination=share, random_state=0).fit_predict(X)\n    return sorted(X[flags == -1].ravel().tolist())' } },
    { exercise: { task: { en: 'Clusters can be checked against known labels: write `cluster_purity(labels_true, labels_pred)` = for each cluster, count its most common true label; add these counts and divide by the total. Round to 3.', hi: 'Clusters ko jaane-pehchaane labels se jaancha ja sakta hai: `cluster_purity(labels_true, labels_pred)` likho = har cluster ke liye uska sabse aam asli label gino; ye counts jodo aur kul se bhaag do. 3 round.' }, starter: 'from collections import Counter\n\ndef cluster_purity(labels_true, labels_pred):\n    pass\n',
      test: c`assert cluster_purity(["a", "a", "b", "b", "b", "c"], [0, 0, 1, 1, 0, 2]) == 0.833 and cluster_purity([1, 2], [5, 5]) == 0.5`, solution: 'from collections import Counter\n\ndef cluster_purity(labels_true, labels_pred):\n    groups = {}\n    for t, p in zip(labels_true, labels_pred):\n        groups.setdefault(p, []).append(t)\n    best = sum(Counter(g).most_common(1)[0][1] for g in groups.values())\n    return round(best / len(labels_true), 3)' } },
    { exercise: { task: { en: 'Write `iris_clusters()` that clusters the iris measurements (scaled) into 3 groups with `KMeans(n_clusters=3, n_init=10, random_state=0)` **without** using the species labels, then returns the purity against the true species (rounded to 2), using your own purity logic or `Counter`.', hi: '`iris_clusters()` likho jo iris maapon (scaled) ko prajati labels use **kiye bina** `KMeans(n_clusters=3, n_init=10, random_state=0)` se 3 groups mein baante, phir asli prajati ke mukable purity (2 round) lautaye, apne purity logic ya `Counter` se.' }, starter: 'from collections import Counter\nfrom sklearn.datasets import load_iris\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\n\ndef iris_clusters():\n    pass\n',
      test: c`r = iris_clusters()
assert isinstance(r, float) and 0.75 <= r <= 0.95, f"Got {r}"`, solution: 'from collections import Counter\nfrom sklearn.datasets import load_iris\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\n\ndef iris_clusters():\n    X, y = load_iris(return_X_y=True)\n    labels = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(StandardScaler().fit_transform(X))\n    total = 0\n    for c in set(labels.tolist()):\n        total += Counter(y[labels == c].tolist()).most_common(1)[0][1]\n    return round(total / len(y), 2)' } },
    { exercise: { task: { en: 'Write `assign_new(scaler, model, rows)` that returns the segment (cluster index) of new customers as a list of ints. Use the fitted KMeans model **and** the scaler it was trained with, because new rows must be scaled exactly like the training rows.', hi: '`assign_new(scaler, model, rows)` likho jo naye customers ka segment (cluster index) ints ki list mein lautaye. Fit hua KMeans model **aur** jis scaler ke saath wo train hua wo dono use karo, kyunki nayi rows bilkul training rows ki tarah scale honi chahiye.' }, starter: 'def assign_new(scaler, model, rows):\n    pass\n',
      test: SEG + c`from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
d = customers()
sc = StandardScaler().fit(d)
km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(sc.transform(d))
new = pd.DataFrame({"monthly_spend": [24, 81, 54], "visits": [22, 13, 71]})
out = assign_new(sc, km, new)
assert len(set(out)) == 3 and all(type(v) is int for v in out)
assert out[0] == int(km.predict(sc.transform(d.iloc[[0]]))[0]), "The first new customer belongs with the budget group"`, solution: 'def assign_new(scaler, model, rows):\n    return [int(v) for v in model.predict(scaler.transform(rows))]' } },
    { exercise: { task: { en: 'Write `dbscan_groups(X, eps, min_samples)` that runs `DBSCAN` and returns `(number_of_clusters, number_of_noise_points)` (noise points have label −1).', hi: '`dbscan_groups(X, eps, min_samples)` likho jo `DBSCAN` chalaye aur `(clusters ki ginti, noise points ki ginti)` lautaye (noise points ka label −1).' }, starter: 'import numpy as np\nfrom sklearn.cluster import DBSCAN\n\ndef dbscan_groups(X, eps, min_samples):\n    pass\n',
      test: c`import numpy as np
X = np.array([[0, 0], [0, 0.5], [0.5, 0], [10, 10], [10, 10.5], [10.5, 10], [50, 50]])
assert dbscan_groups(X, 1.0, 2) == (2, 1)
assert dbscan_groups(X, 100, 2) == (1, 0)`, solution: 'import numpy as np\nfrom sklearn.cluster import DBSCAN\n\ndef dbscan_groups(X, eps, min_samples):\n    labels = DBSCAN(eps=eps, min_samples=min_samples).fit_predict(X)\n    clusters = len(set(labels.tolist()) - {-1})\n    return clusters, int((labels == -1).sum())' } },
    { exercise: { task: { en: 'Write `compress_image(img, k)`: treat each pixel value of a grayscale image (2-D array) as a point, cluster them into `k` shades with `KMeans(n_clusters=k, n_init=4, random_state=0)`, and return an image of the same shape where each pixel is replaced by its cluster centre (rounded to int). This is colour quantisation.', hi: '`compress_image(img, k)` likho: grayscale image (2-D array) ki har pixel value ko point maano, `KMeans(n_clusters=k, n_init=4, random_state=0)` se `k` shades mein cluster karo, aur same shape ki image lautao jisme har pixel uske cluster kendra (int round) se badla ho. Ise colour quantisation kehte hain.' }, starter: 'import numpy as np\nfrom sklearn.cluster import KMeans\n\ndef compress_image(img, k):\n    pass\n',
      test: c`import numpy as np
img = np.array([[0, 2, 250], [255, 1, 128], [130, 252, 3]])
out = compress_image(img, 3)
assert out.shape == (3, 3) and len(np.unique(out)) == 3
assert out[0, 0] == out[1, 1] == out[2, 2] and out[0, 2] == out[1, 0] and abs(int(out[1, 2]) - 129) <= 1`, solution: 'import numpy as np\nfrom sklearn.cluster import KMeans\n\ndef compress_image(img, k):\n    pixels = img.reshape(-1, 1).astype(float)\n    km = KMeans(n_clusters=k, n_init=4, random_state=0).fit(pixels)\n    shades = km.cluster_centers_.ravel().round().astype(int)\n    return shades[km.labels_].reshape(img.shape)' } },
    { exercise: { task: { en: 'Write `similar_items(X, i, n)` that returns the indices of the `n` rows most similar to row `i` (Euclidean distance on **scaled** data, excluding row i itself), closest first. This is how "customers also bought" recommendations start.', hi: '`similar_items(X, i, n)` likho jo row `i` se sabse milti `n` rows ke indices lautaye (**scaled** data par Euclidean doori, row i khud chhod kar), sabse paas pehle. "Customers ne ye bhi khareeda" recommendations aise shuru hoti hain.' }, starter: 'import numpy as np\nfrom sklearn.preprocessing import StandardScaler\n\ndef similar_items(X, i, n):\n    pass\n',
      test: c`import numpy as np
X = np.array([[1, 100], [1.1, 110], [5, 500], [0.9, 95], [5.2, 520]])
assert similar_items(X, 0, 2) == [3, 1] and similar_items(X, 2, 1) == [4]`, solution: 'import numpy as np\nfrom sklearn.preprocessing import StandardScaler\n\ndef similar_items(X, i, n):\n    Xs = StandardScaler().fit_transform(X)\n    d = np.linalg.norm(Xs - Xs[i], axis=1)\n    order = [j for j in np.argsort(d, kind="stable").tolist() if j != i]\n    return order[:n]' } },
    { exercise: { task: { en: 'Write `hierarchical_labels(X, k)` using `AgglomerativeClustering(n_clusters=k)` and returning the cluster sizes sorted from largest to smallest.', hi: '`AgglomerativeClustering(n_clusters=k)` se `hierarchical_labels(X, k)` likho jo cluster sizes sabse bade se sabse chhote tak sorted lautaye.' }, starter: 'import numpy as np\nfrom sklearn.cluster import AgglomerativeClustering\n\ndef hierarchical_labels(X, k):\n    pass\n',
      test: SEG + c`from sklearn.preprocessing import StandardScaler
X = StandardScaler().fit_transform(customers())
assert hierarchical_labels(X, 3) == [40, 40, 40] and sum(hierarchical_labels(X, 5)) == 120`, solution: 'import numpy as np\nfrom sklearn.cluster import AgglomerativeClustering\n\ndef hierarchical_labels(X, k):\n    labels = AgglomerativeClustering(n_clusters=k).fit_predict(X)\n    return sorted(np.bincount(labels).tolist(), reverse=True)' } },
    { exercise: { task: { en: 'Write `pca_then_classify(X_train, X_test, y_train, y_test, n)` that builds `make_pipeline(StandardScaler(), PCA(n_components=n), LogisticRegression(max_iter=2000))` and returns its test accuracy rounded to 3. Compare n = 2 and n = 20 on the digits data in your head: more components, more accuracy.', hi: '`pca_then_classify(X_train, X_test, y_train, y_test, n)` likho jo `make_pipeline(StandardScaler(), PCA(n_components=n), LogisticRegression(max_iter=2000))` banaye aur test accuracy 3 round karke lautaye. Digits data par n = 2 aur n = 20 ki tulna socho: zyada components, zyada accuracy.' }, starter: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nfrom sklearn.linear_model import LogisticRegression\n\ndef pca_then_classify(X_train, X_test, y_train, y_test, n):\n    pass\n',
      test: c`from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
X, y = load_digits(return_X_y=True)
a, b, c_, d = train_test_split(X, y, test_size=0.25, random_state=0)
low, high = pca_then_classify(a, b, c_, d, 2), pca_then_classify(a, b, c_, d, 20)
assert 0.4 < low < 0.8 and high > 0.9, f"Got {low} and {high}"`, solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nfrom sklearn.linear_model import LogisticRegression\n\ndef pca_then_classify(X_train, X_test, y_train, y_test, n):\n    model = make_pipeline(StandardScaler(), PCA(n_components=n), LogisticRegression(max_iter=2000))\n    return round(model.fit(X_train, y_train).score(X_test, y_test), 3)' } },
  ],
};
