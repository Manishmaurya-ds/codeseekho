// Python › AI › 2. Working with text: tokens, bag of words, TF-IDF, sentiment, search, embeddings and LLM apps. Original lesson for CodeSeekho.
const c = String.raw;

const REVIEWS = c`reviews = [
    ("great product, works perfectly", 1), ("excellent quality and fast delivery", 1),
    ("loved it, value for money", 1), ("very good battery life", 1),
    ("awesome phone, superb camera", 1), ("happy with the purchase, recommended", 1),
    ("nice design and good sound", 1), ("best purchase this year", 1),
    ("terrible, stopped working in a week", 0), ("worst product, waste of money", 0),
    ("poor quality and late delivery", 0), ("battery drains fast, very bad", 0),
    ("broken on arrival, disappointed", 0), ("not worth it, cheap plastic", 0),
    ("awful sound and bad camera", 0), ("returned it, very poor", 0),
]
`;

export default {
  id: 'nlp-text-ml',
  title: { en: 'Text and language AI: from word counts to embeddings and LLM apps', hi: 'Text aur bhasha AI: shabdon ki ginti se embeddings aur LLM apps tak' },
  blocks: [
    { en: `**Natural language processing (NLP)** teaches computers to work with human language: spam filters, review sentiment, search, translation, chatbots. Models only understand numbers, so the central question of NLP is: **how do we turn text into numbers that keep its meaning?**

| Step | Idea | Tools |
|---|---|---|
| **Clean & tokenise** | lowercase, split into words (**tokens**), drop very common **stop words** ("is", "the") | \`re\`, \`str\` methods, NLTK, spaCy |
| **Bag of words** | count each word; word order is lost | \`CountVectorizer\` |
| **TF-IDF** | count, but down-weight words that appear in almost every document | \`TfidfVectorizer\` |
| **n-grams** | also count word pairs ("not good"), which keeps a little order | \`ngram_range=(1, 2)\` |
| **Classic ML on top** | logistic regression / naive Bayes on those vectors | scikit-learn |
| **Embeddings** | a neural network maps each sentence to a vector so that similar **meanings** are close, even with different words | sentence-transformers, embedding APIs |
| **Large language models (LLMs)** | Transformers trained on huge text to predict the next token; can answer, summarise, translate, write code | Claude, GPT, Gemini, Llama via APIs or Hugging Face |

Modern AI applications combine these: **RAG** (retrieval-augmented generation) uses embeddings to **find** the relevant documents, then an LLM **writes** an answer from them.`,
      hi: `**Natural language processing (NLP)** computers ko insaani bhasha ke saath kaam karna sikhata hai: spam filters, review sentiment, search, anuvaad, chatbots. Models sirf numbers samajhte hain, isliye NLP ka mukhya sawaal hai: **text ko aise numbers mein kaise badlein jo uska matlab bachayein?**

| Kadam | Vichaar | Tools |
|---|---|---|
| **Saaf karna aur tokenise** | lowercase, shabdon (**tokens**) mein todna, bahut aam **stop words** ("is", "the") hataana | \`re\`, \`str\` methods, NLTK, spaCy |
| **Bag of words** | har shabd gino; shabdon ka kram kho jaata hai | \`CountVectorizer\` |
| **TF-IDF** | gino, par lagbhag har document mein aane wale shabdon ka wazan ghatao | \`TfidfVectorizer\` |
| **n-grams** | shabdon ke jode bhi gino ("not good"), thoda kram bachta hai | \`ngram_range=(1, 2)\` |
| **Upar classic ML** | un vectors par logistic regression / naive Bayes | scikit-learn |
| **Embeddings** | neural network har sentence ko aise vector mein badalta hai ki milte-julte **matlab** paas hon, alag shabdon ke saath bhi | sentence-transformers, embedding APIs |
| **Large language models (LLMs)** | bahut saare text par agla token predict karne ke liye train hue Transformers; jawab, saar, anuvaad, code likh sakte hain | Claude, GPT, Gemini, Llama, APIs ya Hugging Face se |

Aadhunik AI applications inhe jodti hain: **RAG** (retrieval-augmented generation) embeddings se relevant documents **dhoondhta** hai, phir LLM unse jawab **likhta** hai.` },

    { h: { en: 'From text to tokens to counts', hi: 'Text se tokens se ginti tak' } },
    { title: { en: 'Tokens, stop words, bigrams, bag of words, TF-IDF', hi: 'Tokens, stop words, bigrams, bag of words, TF-IDF' },
      code: c`import re
from collections import Counter
from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer

text = "Python is GREAT! Python makes data science easy, and data is everywhere."
tokens = re.findall(r"[a-z]+", text.lower())
stop = {"is", "and", "the", "a"}
words = [t for t in tokens if t not in stop]
print(tokens[:6], len(tokens))
print(Counter(words).most_common(3))
print(list(zip(words, words[1:]))[:3])

docs = ["I love Python", "Python loves data", "I love data science"]
cv = CountVectorizer()
X = cv.fit_transform(docs)
print(cv.get_feature_names_out().tolist())
print(X.toarray())

tf = TfidfVectorizer()
T = tf.fit_transform(docs)
print(T.toarray().round(2)[0], tf.idf_.round(2).tolist())` },
    { how: { en: `- **Line 6** lowercase, then a regex keeps runs of letters: punctuation disappears → the first six tokens ['python', 'is', 'great', 'python', 'makes', 'data'], 12 in total.
- **Lines 7–10** drop stop words and count → [('python', 2), ('data', 2), ('great', 1)].
- **Line 11** **bigrams** (pairs of neighbours) → [('python', 'great'), ('great', 'python'), ('python', 'makes')].
- **Lines 13–17** \`CountVectorizer\` learns a **vocabulary** (sorted) and turns each document into a row of counts: one column per word → ['data', 'love', 'loves', 'python', 'science'] and the 3×5 matrix [[0 1 0 1 0] / [1 0 1 1 0] / [1 1 0 0 1]]. Note: "I" vanished (the default only keeps words of 2+ letters), and "love"/"loves" are different columns (stemming or lemmatisation would merge them).
- **Lines 19–21** **TF-IDF** weights each count by how **rare** the word is across documents (\`idf_\`): rare words like "loves" and "science" get 1.69, common ones 1.29. Each row is then scaled to length 1 → the first document is [0. 0.71 0. 0.71 0.].

The result is a **sparse matrix**: real vocabularies have tens of thousands of columns, mostly zeros, so scikit-learn stores only the non-zero values.`,
      hi: `- **Line 6** lowercase, phir regex sirf letters ke silsile rakhta hai: punctuation gayab → pehle chhah tokens ['python', 'is', 'great', 'python', 'makes', 'data'], kul 12.
- **Line 7–10** stop words hatao aur gino → [('python', 2), ('data', 2), ('great', 1)].
- **Line 11** **bigrams** (padosiyon ke jode) → [('python', 'great'), ('great', 'python'), ('python', 'makes')].
- **Line 13–17** \`CountVectorizer\` **vocabulary** (sorted) seekhta hai aur har document ko ginti ki row banata hai: har shabd ka ek column → ['data', 'love', 'loves', 'python', 'science'] aur 3×5 matrix [[0 1 0 1 0] / [1 0 1 1 0] / [1 1 0 0 1]]. Dhyaan do: "I" gayab hua (default sirf 2+ letter ke shabd rakhta hai), aur "love"/"loves" alag columns hain (stemming ya lemmatisation unhe milaata).
- **Line 19–21** **TF-IDF** har ginti ko is hisaab se wazan deta hai ki shabd documents mein kitna **durlabh** hai (\`idf_\`): "loves" aur "science" jaise durlabh shabdon ko 1.69, aam ko 1.29. Phir har row ki lambai 1 ki jaati hai → pehla document [0. 0.71 0. 0.71 0.].

Result ek **sparse matrix** hai: asli vocabularies mein dasiyon hazaar columns hote hain, zyaadatar zero, isliye scikit-learn sirf non-zero values rakhta hai.` } },

    { h: { en: 'A sentiment classifier', hi: 'Sentiment classifier' } },
    { title: { en: 'Positive or negative review?', hi: 'Review positive hai ya negative?' },
      code: REVIEWS + c`
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

texts = [t for t, _ in reviews]
labels = [label for _, label in reviews]
model = make_pipeline(TfidfVectorizer(ngram_range=(1, 2)), LogisticRegression())
model.fit(texts, labels)

new = ["good camera and great battery", "very bad quality, waste", "not good"]
print(model.predict(new).tolist(), model.predict_proba(new)[:, 1].round(2).tolist())

vec = model.named_steps["tfidfvectorizer"]
clf = model.named_steps["logisticregression"]
names = vec.get_feature_names_out()
order = clf.coef_[0].argsort()
print(names[order[:4]].tolist(), names[order[-4:]].tolist())` },
    { how: { en: `- **\`reviews\`** 16 short product reviews labelled 1 (positive) or 0 (negative). Real projects use thousands.
- **The pipeline** turns raw text into TF-IDF vectors (words **and** word pairs), then logistic regression learns a weight per word: positive words push towards 1, negative towards 0.
- **Predictions** → [1, 0, 1] with P(positive) [0.56, 0.43, 0.52]. The probabilities are close to 0.5 because 16 examples is very little data.
- **"not good" was called positive**: the model has seen "good" in positive reviews but never "not good". This is the classic weakness of bag-of-words; more data with negations, n-grams, or embedding models fix it.
- **The learned weights** are readable: most negative words → ['poor', 'bad', 'returned', 'it very'], most positive → ['very good', 'battery life', 'purchase', 'good'] (another library version can order near-ties differently). Some are sensible, some are accidents of tiny data ("it very" says nothing about quality). Always inspect what a text model learned.

For text, \`MultinomialNB\` (naive Bayes) is another fast, classic choice.`,
      hi: `- **\`reviews\`** 16 chhote product reviews jinka label 1 (positive) ya 0 (negative) hai. Asli projects hazaaron use karte hain.
- **Pipeline** kachche text ko TF-IDF vectors (shabd **aur** shabdon ke jode) mein badalti hai, phir logistic regression har shabd ka weight seekhta hai: positive shabd 1 ki taraf, negative 0 ki taraf dhakelte hain.
- **Predictions** → [1, 0, 1] aur P(positive) [0.56, 0.43, 0.52]. Probabilities 0.5 ke paas hain kyunki 16 examples bahut kam data hai.
- **"not good" ko positive kaha**: model ne "good" positive reviews mein dekha par "not good" kabhi nahi. Ye bag-of-words ki mashhoor kamzori hai; negation wala zyada data, n-grams, ya embedding models ise theek karte hain.
- **Seekhe weights** padhe ja sakte hain: sabse negative shabd → ['poor', 'bad', 'returned', 'it very'], sabse positive → ['very good', 'battery life', 'purchase', 'good'] (library ka doosra version lagbhag barabar walon ko alag kram de sakta hai). Kuch samajhdaar, kuch chhote data ki durghatna ("it very" quality ke baare mein kuch nahi batata). Text model ne kya seekha hamesha dekho.

Text ke liye \`MultinomialNB\` (naive Bayes) ek aur tez, classic chunaav hai.` } },

    { h: { en: 'Search: finding the most similar text', hi: 'Search: sabse milta-julta text dhoondhna' } },
    { title: { en: 'A tiny FAQ search engine', hi: 'Chhota FAQ search engine' },
      code: c`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

faq = [
    "How do I reset my password?",
    "How can I change my registered email address?",
    "What is the fee for the data science course?",
    "When does the next batch of the Python course start?",
    "How do I download my certificate?",
]
vec = TfidfVectorizer(stop_words="english")
M = vec.fit_transform(faq)

for query in ["forgot password", "python batch start date", "course fees"]:
    sims = cosine_similarity(vec.transform([query]), M).ravel()
    best = int(sims.argmax())
    print(query, "->", best, round(float(sims[best]), 2))` },
    { how: { en: `- **Lines 11–12** turn every FAQ into a TF-IDF vector (English stop words removed).
- **Lines 15–16** turn the **query** into a vector with the **same** vocabulary (\`transform\`, not \`fit_transform\`), then compute **cosine similarity** with every FAQ (from the NumPy maths lesson) and pick the best.
- **Line 17** → forgot password -> 0 0.71 / python batch start date -> 3 0.8 / course fees -> 2 0.42.
- "course fees" only matched on "course" ("fees" ≠ "fee"), so the score is low; it happened to pick the right FAQ, but a question like "how much does it cost?" would fail completely: no shared words.

**Embeddings** solve exactly this: they place "fee", "fees", "cost" and "price" close together. The same code works with embedding vectors instead of TF-IDF, and that's the **retrieval** part of RAG chatbots.`,
      hi: `- **Line 11–12** har FAQ ko TF-IDF vector banao (English stop words hata kar).
- **Line 15–16** **query** ko **usi** vocabulary se vector banao (\`transform\`, \`fit_transform\` nahi), phir har FAQ ke saath **cosine similarity** nikaalo (NumPy maths lesson se) aur sabse achha chuno.
- **Line 17** → forgot password -> 0 0.71 / python batch start date -> 3 0.8 / course fees -> 2 0.42.
- "course fees" sirf "course" par match hua ("fees" ≠ "fee"), isliye score kam hai; sahi FAQ sanyog se mila, par "how much does it cost?" jaisa sawaal poori tarah fail hota: koi saanjha shabd nahi.

**Embeddings** bilkul yahi hal karte hain: wo "fee", "fees", "cost" aur "price" ko paas rakhte hain. Wahi code TF-IDF ki jagah embedding vectors ke saath chalta hai, aur yahi RAG chatbots ka **retrieval** hissa hai.` } },

    { h: { en: 'Embeddings and LLMs in real applications', hi: 'Asli applications mein embeddings aur LLMs' } },
    { run: false, title: { en: 'Semantic search and asking an LLM (on your computer)', hi: 'Semantic search aur LLM se poochhna (apne computer par)' },
      code: c`# pip install sentence-transformers anthropic
from sentence_transformers import SentenceTransformer
import numpy as np

embedder = SentenceTransformer("all-MiniLM-L6-v2")        # a small free embedding model
faq_vectors = embedder.encode(faq, normalize_embeddings=True)
query_vector = embedder.encode(["how much does it cost?"], normalize_embeddings=True)
best = int((faq_vectors @ query_vector.T).argmax())       # cosine similarity
print(faq[best])     # "What is the fee for the data science course?"  (no shared words needed)

# RAG: give the best matches to an LLM and ask it to answer from them
import os
import anthropic

client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])   # never hard-code keys
context = "\n".join(faq[i] for i in np.argsort(-(faq_vectors @ query_vector.T).ravel())[:3])
reply = client.messages.create(
    model=MODEL_NAME,                       # take the current model name from the provider's docs
    max_tokens=300,
    messages=[{"role": "user", "content": f"Answer using only this FAQ:\n{context}\n\nQuestion: how much does it cost?"}],
)
print(reply.content[0].text)` },
    { how: { en: `- An **embedding model** turns each sentence into a vector (here 384 numbers) so that sentences with similar meaning point in similar directions. Searching by meaning instead of exact words is called **semantic search**.
- **RAG** in three steps: (1) embed your documents once and store the vectors (a "vector database" for large collections), (2) for each question, retrieve the most similar chunks, (3) send them to the LLM with instructions to answer only from them. This keeps answers grounded in **your** data and reduces made-up answers (**hallucinations**).
- LLM APIs all look similar: a model name, a list of messages, a token limit; settings like \`temperature\` control randomness. Keep API keys in environment variables.
- **Responsible use**: LLMs can be confidently wrong, can repeat biases in their training data, and shouldn't be sent private data you're not allowed to share. Check important answers, and test your app with tricky questions.`,
      hi: `- **Embedding model** har sentence ko vector (yahan 384 numbers) banata hai taaki milte-julte matlab wale sentences milti-julti dishaon mein hon. Bilkul shabdon ki jagah matlab se dhoondhna **semantic search** kehlata hai.
- **RAG** teen kadmon mein: (1) apne documents ek baar embed karke vectors rakho (badi collections ke liye "vector database"), (2) har sawaal ke liye sabse milte hisse nikaalo, (3) unhe LLM ko is nirdesh ke saath bhejo ki sirf unhi se jawab de. Isse jawab **tumhare** data par tike rehte hain aur mann-gadhant jawab (**hallucinations**) kam hote hain.
- LLM APIs sab milti-julti hain: model naam, messages ki list, token seema; \`temperature\` jaisi settings randomness control karti hain. API keys environment variables mein rakho.
- **Zimmedaar use**: LLMs aatmavishwas se galat ho sakte hain, training data ke bias dohra sakte hain, aur unhe wo private data nahi bhejna chahiye jise share karne ki ijaazat nahi. Zaroori jawab jaancho, aur app ko mushkil sawaalon se test karo.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import re\nprint(re.findall(r"[a-z]+", "Hello, World! 2025 AI".lower()))', answer: "['hello', 'world', 'ai']", out: true, why: { en: 'Only runs of letters are kept.', hi: 'Sirf letters ke silsile bachte hain.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'from sklearn.feature_extraction.text import CountVectorizer\ncv = CountVectorizer()\nX = cv.fit_transform(["red apple", "green apple apple"])\nprint(X.toarray()[1].tolist(), cv.get_feature_names_out().tolist())', answer: "[2, 1, 0] ['apple', 'green', 'red']", out: true, why: { en: 'Counts per sorted vocabulary word.', hi: 'Sorted vocabulary ke har shabd ki ginti.' } },
      { q: { en: 'TF-IDF gives a low weight to a word that…', hi: 'TF-IDF kis shabd ko kam wazan deta hai jo…' }, options: [{ en: 'appears in almost every document', hi: 'lagbhag har document mein aata hai' }, { en: 'appears in only one document', hi: 'sirf ek document mein aata hai' }, { en: 'is long', hi: 'lamba hai' }], answer: 0, why: { en: 'Common words carry little information.', hi: 'Aam shabd kam jaankari dete hain.' } },
      { q: { en: 'Why might a bag-of-words model think "not good" is positive?', hi: 'Bag-of-words model "not good" ko positive kyun samajh sakta hai?' }, options: [{ en: 'It ignores word order and has learned that "good" is positive', hi: 'Ye shabdon ka kram nazarandaaz karta hai aur seekh chuka hai ki "good" positive hai' }, { en: 'It cannot read English', hi: 'Ye English nahi padh sakta' }, { en: 'Logistic regression only predicts 1', hi: 'Logistic regression sirf 1 predict karta hai' }], answer: 0, why: { en: 'Bigrams or embeddings help.', hi: 'Bigrams ya embeddings madad karte hain.' } },
      { q: { en: 'In RAG, what are embeddings used for?', hi: 'RAG mein embeddings kis kaam aate hain?' }, options: [{ en: 'Finding the documents most similar in meaning to the question', hi: 'Sawaal se matlab mein sabse milte documents dhoondhna' }, { en: 'Generating the final answer', hi: 'Aakhri jawab likhna' }, { en: 'Storing passwords', hi: 'Passwords rakhna' }], answer: 0, why: { en: 'Retrieval; the LLM then writes the answer.', hi: 'Retrieval; phir LLM jawab likhta hai.' } },
      { q: { en: 'For a new query, which call should you use on a fitted vectorizer?', hi: 'Nayi query ke liye fit hue vectorizer par kaunsi call?' }, options: ['fit_transform', 'transform', 'fit'], answer: 1, why: { en: 'Re-fitting would change the vocabulary.', hi: 'Dobara fit karne se vocabulary badal jaati.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `tokenize(text, stop_words=())` returning the lowercase words (runs of letters a–z, using `re.findall`) without the stop words.', hi: '`tokenize(text, stop_words=())` likho jo stop words ke bina lowercase shabd (a–z letters ke silsile, `re.findall` se) lautaye.' }, starter: 'import re\n\ndef tokenize(text, stop_words=()):\n    pass\n',
      test: c`assert tokenize("Python is GREAT, isn't it?") == ["python", "is", "great", "isn", "t", "it"]
assert tokenize("The cat and the hat", {"the", "and"}) == ["cat", "hat"] and tokenize("123 !!") == []`, solution: 'import re\n\ndef tokenize(text, stop_words=()):\n    return [w for w in re.findall(r"[a-z]+", text.lower()) if w not in stop_words]' } },
    { exercise: { task: { en: 'Write `top_words(texts, n, stop_words)` returning the `n` most common words across all the texts as `(word, count)` pairs (highest first, ties alphabetical), using your tokenizer idea and `Counter`.', hi: '`top_words(texts, n, stop_words)` likho jo saare texts mein `n` sabse aam shabd `(word, count)` jodon mein lautaye (sabse zyada pehle, barabari alphabetical), tokenizer vichaar aur `Counter` se.' }, starter: 'import re\nfrom collections import Counter\n\ndef top_words(texts, n, stop_words):\n    pass\n',
      test: c`texts = ["Great phone, great camera", "Camera is bad", "Great battery and camera"]
assert top_words(texts, 2, {"is", "and"}) == [("camera", 3), ("great", 3)]
assert top_words(texts, 3, set())[2] == ("and", 1)`, solution: 'import re\nfrom collections import Counter\n\ndef top_words(texts, n, stop_words):\n    counts = Counter(w for t in texts for w in re.findall(r"[a-z]+", t.lower()) if w not in stop_words)\n    return sorted(counts.items(), key=lambda p: (-p[1], p[0]))[:n]' } },
    { exercise: { task: { en: 'Write `ngrams(tokens, n)` returning a list of n-word tuples (`["a", "b", "c"]`, 2 → `[("a", "b"), ("b", "c")]`).', hi: '`ngrams(tokens, n)` likho jo n-shabd tuples ki list lautaye (`["a", "b", "c"]`, 2 → `[("a", "b"), ("b", "c")]`).' }, starter: 'def ngrams(tokens, n):\n    pass\n',
      test: c`assert ngrams(["not", "very", "good"], 2) == [("not", "very"), ("very", "good")]
assert ngrams(["a", "b", "c", "d"], 3) == [("a", "b", "c"), ("b", "c", "d")] and ngrams(["x"], 2) == []`, solution: 'def ngrams(tokens, n):\n    return [tuple(tokens[i:i + n]) for i in range(len(tokens) - n + 1)]' } },
    { exercise: { task: { en: 'Build a bag of words **yourself**: `bag_of_words(docs)` returns `(vocab, matrix)` where `vocab` is the sorted list of all lowercase words (regex `[a-z]+`) and `matrix` is a list of count lists, one per document.', hi: 'Bag of words **khud** banao: `bag_of_words(docs)` `(vocab, matrix)` lautaye jahan `vocab` saare lowercase shabdon (regex `[a-z]+`) ki sorted list ho aur `matrix` har document ki ek count list ho.' }, starter: 'import re\n\ndef bag_of_words(docs):\n    pass\n',
      test: c`import linecache
assert "sklearn" not in "".join(linecache.getlines("main.py"))
v, m = bag_of_words(["I love Python", "Python loves data", "I love data science"])
assert v == ["data", "i", "love", "loves", "python", "science"]
assert m == [[0, 1, 1, 0, 1, 0], [1, 0, 0, 1, 1, 0], [1, 1, 1, 0, 0, 1]]`, solution: 'import re\n\ndef bag_of_words(docs):\n    tokens = [re.findall(r"[a-z]+", d.lower()) for d in docs]\n    vocab = sorted({w for t in tokens for w in t})\n    matrix = [[t.count(w) for w in vocab] for t in tokens]\n    return vocab, matrix' } },
    { exercise: { task: { en: 'Write `count_matrix(docs)` using `CountVectorizer` and returning `(vocabulary list, dense count matrix as a list of lists)`.', hi: '`CountVectorizer` se `count_matrix(docs)` likho jo `(vocabulary list, dense count matrix lists ki list ki tarah)` lautaye.' }, starter: 'from sklearn.feature_extraction.text import CountVectorizer\n\ndef count_matrix(docs):\n    pass\n',
      test: c`v, m = count_matrix(["red apple", "green apple apple"])
assert v == ["apple", "green", "red"] and m == [[1, 0, 1], [2, 1, 0]]`, solution: 'from sklearn.feature_extraction.text import CountVectorizer\n\ndef count_matrix(docs):\n    cv = CountVectorizer()\n    X = cv.fit_transform(docs)\n    return cv.get_feature_names_out().tolist(), X.toarray().tolist()' } },
    { exercise: { task: { en: 'Write `idf(docs)` computing inverse document frequency **yourself** with scikit-learn\'s smooth formula: idf(w) = ln((1 + N) / (1 + df(w))) + 1, where N = number of documents and df(w) = number of documents containing w. Return a dict word → idf rounded to 2 (lowercase words, regex `[a-z]+`).', hi: 'scikit-learn ke smooth formula se inverse document frequency **khud** nikaalo: idf(w) = ln((1 + N) / (1 + df(w))) + 1, jahan N = documents ki ginti aur df(w) = w wale documents ki ginti. `idf(docs)` dict word → idf 2 round karke lautaye (lowercase shabd, regex `[a-z]+`).' }, starter: 'import math\nimport re\n\ndef idf(docs):\n    pass\n',
      test: c`r = idf(["I love Python", "Python loves data", "I love data science"])
assert r["python"] == 1.29 and r["science"] == 1.69 and r["i"] == 1.29 and len(r) == 6`, solution: 'import math\nimport re\n\ndef idf(docs):\n    sets = [set(re.findall(r"[a-z]+", d.lower())) for d in docs]\n    vocab = set().union(*sets)\n    n = len(docs)\n    return {w: round(math.log((1 + n) / (1 + sum(w in s for s in sets))) + 1, 2) for w in vocab}' } },
    { exercise: { task: { en: 'Write `sentiment_model(texts, labels)` returning a fitted `make_pipeline(TfidfVectorizer(ngram_range=(1, 2)), LogisticRegression())`. Then use it on the given `reviews` and print predictions for `new_reviews` as a list.', hi: '`sentiment_model(texts, labels)` likho jo fit hua `make_pipeline(TfidfVectorizer(ngram_range=(1, 2)), LogisticRegression())` lautaye. Phir diye `reviews` par use karke `new_reviews` ke predictions list ki tarah print karo.' }, starter: 'from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\n\n' + REVIEWS + 'new_reviews = ["superb quality, recommended", "worst camera, very poor"]\n',
      test: c`m = sentiment_model([t for t, _ in reviews], [l for _, l in reviews])
assert m.predict(["excellent value"]).tolist() == [1] and m.predict(["poor and bad"]).tolist() == [0]
assert rerun() == "[1, 0]"`, solution: 'from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\n\n' + REVIEWS + 'new_reviews = ["superb quality, recommended", "worst camera, very poor"]\n\n\ndef sentiment_model(texts, labels):\n    model = make_pipeline(TfidfVectorizer(ngram_range=(1, 2)), LogisticRegression())\n    return model.fit(texts, labels)\n\n\nmodel = sentiment_model([t for t, _ in reviews], [l for _, l in reviews])\nprint(model.predict(new_reviews).tolist())' } },
    { exercise: { task: { en: 'Write `naive_bayes_spam(texts, labels, new)` that trains `make_pipeline(CountVectorizer(), MultinomialNB())` and returns predictions for `new` as a list.', hi: '`naive_bayes_spam(texts, labels, new)` likho jo `make_pipeline(CountVectorizer(), MultinomialNB())` train kare aur `new` ke predictions list mein lautaye.' }, starter: 'from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.pipeline import make_pipeline\n\ndef naive_bayes_spam(texts, labels, new):\n    pass\n',
      test: c`texts = ["win a free prize now", "free money click here", "claim your prize today", "lunch at 1 pm?", "see you in class tomorrow", "please send the notes", "free free win win", "meeting moved to monday"]
labels = ["spam", "spam", "spam", "ham", "ham", "ham", "spam", "ham"]
assert naive_bayes_spam(texts, labels, ["free prize click", "class notes for monday"]) == ["spam", "ham"]`, solution: 'from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.pipeline import make_pipeline\n\ndef naive_bayes_spam(texts, labels, new):\n    model = make_pipeline(CountVectorizer(), MultinomialNB()).fit(texts, labels)\n    return model.predict(new).tolist()' } },
    { exercise: { task: { en: 'Write `strongest_words(model, k)` for a fitted `make_pipeline(TfidfVectorizer(...), LogisticRegression())`: return `(most_negative, most_positive)`, two lists of the `k` feature names with the lowest and highest coefficients (lowest first in the first list, highest first in the second).', hi: 'Fit hue `make_pipeline(TfidfVectorizer(...), LogisticRegression())` ke liye `strongest_words(model, k)` likho: `(most_negative, most_positive)` lautao, sabse kam aur sabse zyada coefficients wale `k` feature names ki do lists (pehli list mein sabse kam pehle, doosri mein sabse zyada pehle).' }, starter: 'import numpy as np\n\ndef strongest_words(model, k):\n    pass\n',
      test: REVIEWS + c`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
m = make_pipeline(TfidfVectorizer(), LogisticRegression()).fit([t for t, _ in reviews], [l for _, l in reviews])
neg, pos = strongest_words(m, 3)
assert len(neg) == 3 and len(pos) == 3 and "bad" in neg and "good" in pos`, solution: 'import numpy as np\n\ndef strongest_words(model, k):\n    vec, clf = model.steps[0][1], model.steps[-1][1]\n    names = vec.get_feature_names_out()\n    order = np.argsort(clf.coef_[0])\n    return names[order[:k]].tolist(), names[order[::-1][:k]].tolist()' } },
    { exercise: { task: { en: 'Write `best_match(docs, query)` returning `(index, score)` of the document most similar to `query` by TF-IDF cosine similarity (fit the vectorizer on `docs` only, `stop_words="english"`; score rounded to 2).', hi: '`best_match(docs, query)` likho jo TF-IDF cosine similarity se `query` ke sabse milte document ka `(index, score)` lautaye (vectorizer sirf `docs` par fit, `stop_words="english"`; score 2 round).' }, starter: 'from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\ndef best_match(docs, query):\n    pass\n',
      test: c`faq = ["How do I reset my password?", "How can I change my registered email address?", "What is the fee for the data science course?", "When does the next batch of the Python course start?", "How do I download my certificate?"]
assert best_match(faq, "forgot password") == (0, 0.71) and best_match(faq, "download certificate pdf")[0] == 4 and best_match(faq, "python batch")[0] == 3`, solution: 'from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\ndef best_match(docs, query):\n    vec = TfidfVectorizer(stop_words="english")\n    M = vec.fit_transform(docs)\n    sims = cosine_similarity(vec.transform([query]), M).ravel()\n    i = int(sims.argmax())\n    return i, round(float(sims[i]), 2)' } },
    { exercise: { task: { en: 'Write `top_k_docs(doc_vectors, query_vector, k)` for embeddings that are already normalised (length 1): return the indices of the `k` most similar documents, best first, using a dot product (no loops). This is the retrieval step of RAG.', hi: 'Pehle se normalised (lambai 1) embeddings ke liye `top_k_docs(doc_vectors, query_vector, k)` likho: dot product se (bina loops) `k` sabse milte documents ke indices, sabse achhe pehle, lautao. Ye RAG ka retrieval kadam hai.' }, starter: 'import numpy as np\n\ndef top_k_docs(doc_vectors, query_vector, k):\n    pass\n',
      test: c`import numpy as np, linecache
assert "for " not in "".join(linecache.getlines("main.py"))
D = np.array([[1, 0, 0], [0.6, 0.8, 0], [0, 0, 1], [0.8, 0.6, 0]])
q = np.array([0.8, 0.6, 0])
assert top_k_docs(D, q, 2) == [3, 1] and top_k_docs(D, np.array([0, 0, 1.0]), 1) == [2]`, solution: 'import numpy as np\n\ndef top_k_docs(doc_vectors, query_vector, k):\n    scores = doc_vectors @ query_vector\n    return np.argsort(-scores, kind="stable")[:k].tolist()' } },
    { exercise: { task: { en: 'Write `chunk_text(text, size, overlap)` that splits a long text into word chunks of `size` words where each chunk starts `size − overlap` words after the previous one (RAG systems split documents like this before embedding). Return a list of strings; stop when a chunk reaches the end.', hi: '`chunk_text(text, size, overlap)` likho jo lambe text ko `size` shabdon ke chunks mein tode jahan har chunk pichhle se `size − overlap` shabd baad shuru ho (RAG systems embed karne se pehle documents aise todte hain). Strings ki list lautao; jab chunk ant tak pahunch jaaye tab ruko.' }, starter: 'def chunk_text(text, size, overlap):\n    pass\n',
      test: c`t = "one two three four five six seven eight nine ten"
assert chunk_text(t, 4, 1) == ["one two three four", "four five six seven", "seven eight nine ten"]
assert chunk_text(t, 4, 0) == ["one two three four", "five six seven eight", "nine ten"]
assert chunk_text("a b", 5, 2) == ["a b"]`, solution: 'def chunk_text(text, size, overlap):\n    words = text.split()\n    step = size - overlap\n    chunks = []\n    for start in range(0, len(words), step):\n        chunks.append(" ".join(words[start:start + size]))\n        if start + size >= len(words):\n            break\n    return chunks' } },
    { exercise: { task: { en: 'Write `build_prompt(question, contexts)` that returns the RAG prompt text exactly like this:\n```\nAnswer the question using only the context below. If the answer is not in the context, say "I don\'t know".\n\nContext:\n1. <first context>\n2. <second context>\n\nQuestion: <question>\n```', hi: '`build_prompt(question, contexts)` likho jo RAG prompt text bilkul aise lautaye:\n```\nAnswer the question using only the context below. If the answer is not in the context, say "I don\'t know".\n\nContext:\n1. <first context>\n2. <second context>\n\nQuestion: <question>\n```' }, starter: 'def build_prompt(question, contexts):\n    pass\n',
      test: c`p = build_prompt("What is the fee?", ["The fee is Rs 500.", "Classes start Monday."])
assert p == 'Answer the question using only the context below. If the answer is not in the context, say "I don\'t know".\n\nContext:\n1. The fee is Rs 500.\n2. Classes start Monday.\n\nQuestion: What is the fee?', repr(p)`, solution: 'def build_prompt(question, contexts):\n    lines = "\\n".join(f"{i}. {c}" for i, c in enumerate(contexts, 1))\n    return (\n        \'Answer the question using only the context below. If the answer is not in the context, say "I don\\\'t know".\\n\\n\'\n        f"Context:\\n{lines}\\n\\nQuestion: {question}"\n    )' } },
    { exercise: { task: { en: 'LLMs read text as **tokens**. Write `estimate_tokens(text)` using the rough rule "about 4 characters per token" (round up with `math.ceil`) and `fits_budget(texts, max_tokens)` returning how many of the texts, taken in order, fit within the token budget.', hi: 'LLMs text ko **tokens** ki tarah padhte hain. Mote niyam "lagbhag 4 characters per token" se `estimate_tokens(text)` likho (`math.ceil` se upar round) aur `fits_budget(texts, max_tokens)` jo lautaye ki kram se liye kitne texts token budget mein aate hain.' }, starter: 'import math\n\ndef estimate_tokens(text):\n    pass\n\ndef fits_budget(texts, max_tokens):\n    pass\n',
      test: c`assert estimate_tokens("hello") == 2 and estimate_tokens("") == 0 and estimate_tokens("a" * 400) == 100
assert fits_budget(["a" * 40, "b" * 40, "c" * 40], 25) == 2 and fits_budget(["x" * 100], 10) == 0`, solution: 'import math\n\ndef estimate_tokens(text):\n    return math.ceil(len(text) / 4)\n\ndef fits_budget(texts, max_tokens):\n    used = count = 0\n    for t in texts:\n        used += estimate_tokens(t)\n        if used > max_tokens:\n            break\n        count += 1\n    return count' } },
    { exercise: { task: { en: 'Write `evaluate_text_model(texts, labels)` that runs 4-fold cross-validation (`cross_val_score`, cv=4) on `make_pipeline(TfidfVectorizer(), LogisticRegression())` and returns the mean accuracy rounded to 2. Small text datasets give noisy scores, so cross-validation is important.', hi: '`evaluate_text_model(texts, labels)` likho jo `make_pipeline(TfidfVectorizer(), LogisticRegression())` par 4-fold cross-validation (`cross_val_score`, cv=4) chalaye aur mean accuracy 2 round karke lautaye. Chhote text datasets shor wale scores dete hain, isliye cross-validation zaroori hai.' }, starter: 'from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.model_selection import cross_val_score\n\ndef evaluate_text_model(texts, labels):\n    pass\n',
      test: REVIEWS + c`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.model_selection import cross_val_score
t, l = [x for x, _ in reviews], [y for _, y in reviews]
assert evaluate_text_model(t, l) == round(float(cross_val_score(make_pipeline(TfidfVectorizer(), LogisticRegression()), t, l, cv=4).mean()), 2)`, solution: 'from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.model_selection import cross_val_score\n\ndef evaluate_text_model(texts, labels):\n    model = make_pipeline(TfidfVectorizer(), LogisticRegression())\n    return round(float(cross_val_score(model, texts, labels, cv=4).mean()), 2)' } },
  ],
};
