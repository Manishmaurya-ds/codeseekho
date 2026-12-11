// Python › AI › 1. Neural networks from scratch with NumPy, then scikit-learn and PyTorch. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'neural-networks-scratch',
  title: { en: 'Neural networks from scratch: neurons, layers, backpropagation', hi: 'Shuru se neural networks: neurons, layers, backpropagation' },
  blocks: [
    { en: `**Deep learning** powers image recognition, speech-to-text, translation, and large language models like the one in chatbots. Underneath, it is a stack of the NumPy maths you already know.

**A neuron** takes inputs, multiplies each by a **weight**, adds a **bias**, and passes the sum through an **activation function**: output = activation(w·x + b).

**A layer** is many neurons side by side: \`activation(X @ W + b)\`. **A neural network** is layers stacked: inputs → hidden layers → output. "Deep" just means many hidden layers.

**Training** repeats four steps:
1. **Forward pass**: compute predictions.
2. **Loss**: measure how wrong they are (MSE for numbers, **cross-entropy** for classes).
3. **Backpropagation**: use the chain rule to work out how much each weight contributed to the loss (the **gradients**).
4. **Update**: move each weight a little against its gradient (gradient descent; in practice the **Adam** optimiser). One pass over the data is an **epoch**; data is fed in **mini-batches**.

| Piece | Common choices |
|---|---|
| activation | ReLU (hidden layers), sigmoid (yes/no output), softmax (many classes) |
| loss | MSE (regression), binary cross-entropy, categorical cross-entropy |
| optimiser | SGD, Adam |
| stop overfitting | more data, dropout, weight decay, early stopping |
| architectures | dense/MLP (tables), CNN (images), RNN/LSTM (sequences), **Transformer** (language, and now almost everything) |
| libraries | **PyTorch** (most research and industry), TensorFlow/Keras, JAX |

In this lesson you'll build a network that learns XOR **from scratch**, then train a real one on handwritten digits, and see the same thing in PyTorch.`,
      hi: `**Deep learning** image pehchaan, speech-to-text, anuvaad, aur chatbots wale large language models chalata hai. Andar se ye wahi NumPy ganit ka dher hai jo tum jaante ho.

**Neuron** inputs leta hai, har ek ko **weight** se guna karta hai, **bias** jodta hai, aur jod ko **activation function** se guzaarta hai: output = activation(w·x + b).

**Layer** saath-saath kai neurons hai: \`activation(X @ W + b)\`. **Neural network** layers ka dher hai: inputs → hidden layers → output. "Deep" ka matlab bas kai hidden layers.

**Training** chaar kadam dohraati hai:
1. **Forward pass**: predictions nikaalo.
2. **Loss**: naapo kitne galat hain (numbers ke liye MSE, classes ke liye **cross-entropy**).
3. **Backpropagation**: chain rule se nikaalo ki har weight ne loss mein kitna yogdaan diya (**gradients**).
4. **Update**: har weight ko uske gradient ke ulat thoda hilao (gradient descent; asal mein **Adam** optimiser). Data par ek chakkar **epoch** hai; data **mini-batches** mein diya jaata hai.

| Hissa | Aam chunaav |
|---|---|
| activation | ReLU (hidden layers), sigmoid (haan/na output), softmax (kai classes) |
| loss | MSE (regression), binary cross-entropy, categorical cross-entropy |
| optimiser | SGD, Adam |
| overfitting rokna | zyada data, dropout, weight decay, early stopping |
| architectures | dense/MLP (tables), CNN (images), RNN/LSTM (sequences), **Transformer** (bhasha, aur ab lagbhag sab kuch) |
| libraries | **PyTorch** (zyaadatar research aur industry), TensorFlow/Keras, JAX |

Is lesson mein tum XOR seekhne wala network **shuru se** banaoge, phir haath se likhe digits par asli network train karoge, aur wahi cheez PyTorch mein dekhoge.` },

    { h: { en: 'One neuron: the perceptron', hi: 'Ek neuron: perceptron' } },
    { title: { en: 'Learning the AND gate', hi: 'AND gate seekhna' },
      code: c`import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y_and = np.array([0, 0, 0, 1])

w = np.zeros(2)
b = 0.0
for epoch in range(10):
    for xi, target in zip(X, y_and):
        pred = int(xi @ w + b > 0)
        w += 0.1 * (target - pred) * xi
        b += 0.1 * (target - pred)

print(w, round(b, 2), [int(xi @ w + b > 0) for xi in X])` },
    { how: { en: `- **Line 10** the perceptron (from 1958!) outputs 1 if the weighted sum is above 0, else 0: a **step** activation.
- **Lines 11–12** the learning rule: if the prediction is wrong, nudge the weights towards the right answer; if it's right, (target − pred) = 0 and nothing changes.
- **Line 14** → [0.2 0.1] -0.2 [0, 0, 0, 1]: it learned AND, which is 1 only when both inputs are 1.

A single neuron can only draw **one straight line** between classes. **XOR** (1 when exactly one input is 1) can't be separated by one line, which is why we need **hidden layers**.`,
      hi: `- **Line 10** perceptron (1958 ka!) weighted jod 0 se upar ho to 1, warna 0 deta hai: **step** activation.
- **Line 11–12** seekhne ka niyam: prediction galat ho to weights ko sahi jawab ki taraf khiskao; sahi ho to (target − pred) = 0 aur kuch nahi badalta.
- **Line 14** → [0.2 0.1] -0.2 [0, 0, 0, 1]: isne AND seekh liya, jo tabhi 1 hai jab dono inputs 1 hon.

Ek neuron classes ke beech sirf **ek seedhi line** kheench sakta hai. **XOR** (bilkul ek input 1 ho tab 1) ek line se alag nahi hota, isiliye **hidden layers** chahiye.` } },

    { h: { en: 'A two-layer network with backpropagation', hi: 'Backpropagation ke saath do-layer network' } },
    { title: { en: 'Learning XOR from scratch', hi: 'Shuru se XOR seekhna' },
      code: c`import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y = np.array([[0], [1], [1], [0]], dtype=float)

rng = np.random.default_rng(42)
W1, b1 = rng.normal(0, 1, (2, 4)), np.zeros(4)
W2, b2 = rng.normal(0, 1, (4, 1)), np.zeros(1)
sigmoid = lambda z: 1 / (1 + np.exp(-z))
lr = 1.0

for epoch in range(5001):
    h = sigmoid(X @ W1 + b1)
    out = sigmoid(h @ W2 + b2)
    loss = ((out - y) ** 2).mean()

    d_out = 2 * (out - y) / len(X) * out * (1 - out)
    dW2, db2 = h.T @ d_out, d_out.sum(axis=0)
    d_h = d_out @ W2.T * h * (1 - h)
    dW1, db1 = X.T @ d_h, d_h.sum(axis=0)

    W2 -= lr * dW2
    b2 -= lr * db2
    W1 -= lr * dW1
    b1 -= lr * db1
    if epoch % 1000 == 0:
        print(epoch, round(float(loss), 4))

print(out.ravel().round(2), (out.ravel() > 0.5).astype(int))` },
    { how: { en: `- **Lines 6–8** a 2 → 4 → 1 network: 2 inputs, a hidden layer of 4 neurons, 1 output. Weights start **random** (if they all started equal, every hidden neuron would learn the same thing).
- **Lines 13–15** **forward pass** and **loss** (mean squared error).
- **Lines 17–20** **backpropagation**, the chain rule applied layer by layer from the output back to the input:
  - how the loss changes with the output: \`2(out − y)/n\`, times the sigmoid's slope \`out(1 − out)\`;
  - the gradient for W2 is the hidden activations times that (\`h.T @ d_out\`);
  - pass the error back through W2 to the hidden layer and multiply by its sigmoid slope; then the gradient for W1.
- **Lines 22–25** gradient descent update for all four parameter arrays.
- **Line 27** loss falls → 0 0.2775 / 1000 0.0149 / 2000 0.0025 / … / 5000 0.0006.
- **Line 29** → [0.01 0.98 0.98 0.03] [0 1 1 0]: XOR learned.

Every deep-learning framework does exactly this, except it computes the gradients **automatically** (autograd), so you only write the forward pass.`,
      hi: `- **Line 6–8** 2 → 4 → 1 network: 2 inputs, 4 neurons ki hidden layer, 1 output. Weights **random** se shuru (sab barabar se shuru hote to har hidden neuron ek hi cheez seekhta).
- **Line 13–15** **forward pass** aur **loss** (mean squared error).
- **Line 17–20** **backpropagation**, output se input ki taraf layer-by-layer chain rule:
  - output ke saath loss kaise badalta hai: \`2(out − y)/n\`, guna sigmoid ki dhalaan \`out(1 − out)\`;
  - W2 ka gradient hidden activations guna wo (\`h.T @ d_out\`);
  - error ko W2 se hidden layer tak wapas bhejo aur uski sigmoid dhalaan se guna karo; phir W1 ka gradient.
- **Line 22–25** chaaron parameter arrays ka gradient descent update.
- **Line 27** loss girta hai → 0 0.2775 / 1000 0.0149 / 2000 0.0025 / … / 5000 0.0006.
- **Line 29** → [0.01 0.98 0.98 0.03] [0 1 1 0]: XOR seekh liya.

Har deep-learning framework bilkul yahi karta hai, bas gradients **apne aap** (autograd) nikaalta hai, isliye tum sirf forward pass likhte ho.` } },

    { h: { en: 'A real network on real data', hi: 'Asli data par asli network' } },
    { title: { en: 'Handwritten digits with MLPClassifier', hi: 'MLPClassifier se haath se likhe digits' },
      code: c`from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

X, y = load_digits(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)

net = make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=500, random_state=0))
net.fit(X_train, y_train)
print(round(net.score(X_test, y_test), 3))

mlp = net.named_steps["mlpclassifier"]
print([w.shape for w in mlp.coefs_], sum(w.size for w in mlp.coefs_) + sum(b.size for b in mlp.intercepts_))
print(net.predict(X_test[:10]).tolist(), y_test[:10].tolist())` },
    { how: { en: `- **Line 10** an **MLP** (multi-layer perceptron): 64 inputs (pixels) → 64 ReLU neurons → 32 ReLU neurons → 10 outputs (one per digit, softmax). It trains with the Adam optimiser and stops when it stops improving.
- **Line 12** test accuracy → 0.969.
- **Line 15** weight matrix shapes per layer and the total number of learned numbers (**parameters**) → [(64, 64), (64, 32), (32, 10)] 6570. GPT-style language models have billions.
- **Line 16** predictions vs true labels for 10 test images: all correct here.`,
      hi: `- **Line 10** ek **MLP** (multi-layer perceptron): 64 inputs (pixels) → 64 ReLU neurons → 32 ReLU neurons → 10 outputs (har digit ka ek, softmax). Ye Adam optimiser se train hota hai aur sudhaar rukne par ruk jaata hai.
- **Line 12** test accuracy → 0.969.
- **Line 15** har layer ke weight matrix ke shapes aur seekhe gaye numbers (**parameters**) ki kul ginti → [(64, 64), (64, 32), (32, 10)] 6570. GPT jaise language models mein arabon hote hain.
- **Line 16** 10 test images ke predictions vs asli labels: yahan sab sahi.` } },
    { run: false, title: { en: 'The same idea in PyTorch (on your computer or Google Colab)', hi: 'Wahi vichaar PyTorch mein (apne computer ya Google Colab par)' },
      code: c`import torch
from torch import nn

model = nn.Sequential(
    nn.Linear(64, 64), nn.ReLU(),
    nn.Linear(64, 32), nn.ReLU(),
    nn.Linear(32, 10),
)
loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)

X = torch.tensor(X_train, dtype=torch.float32)
y = torch.tensor(y_train)
for epoch in range(50):
    for i in range(0, len(X), 32):              # mini-batches of 32
        xb, yb = X[i:i + 32], y[i:i + 32]
        loss = loss_fn(model(xb), yb)           # forward pass + loss
        optimizer.zero_grad()
        loss.backward()                         # backpropagation (automatic!)
        optimizer.step()                        # update the weights

with torch.no_grad():
    preds = model(torch.tensor(X_test, dtype=torch.float32)).argmax(dim=1)` },
    { how: { en: `The same four steps as our NumPy code: forward pass (\`model(xb)\`), loss, \`loss.backward()\` (PyTorch's **autograd** computes every gradient for you), \`optimizer.step()\` (update). Tensors work like NumPy arrays but can run on a GPU (\`.to("cuda")\`). Swap \`nn.Linear\` layers for \`nn.Conv2d\` and you have a CNN for images; for language you'd use a Transformer, often a pre-trained one from the Hugging Face library.`,
      hi: `Hamare NumPy code wale wahi chaar kadam: forward pass (\`model(xb)\`), loss, \`loss.backward()\` (PyTorch ka **autograd** har gradient tumhare liye nikaalta hai), \`optimizer.step()\` (update). Tensors NumPy arrays jaise chalte hain par GPU par chal sakte hain (\`.to("cuda")\`). \`nn.Linear\` layers ko \`nn.Conv2d\` se badlo to images ke liye CNN ban jaata hai; bhasha ke liye Transformer use karte ho, aksar Hugging Face library ka pehle se train hua.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does a neuron compute?', hi: 'Neuron kya nikaalta hai?' }, options: [{ en: 'activation(weighted sum of inputs + bias)', hi: 'activation(inputs ka weighted jod + bias)' }, { en: 'the average of the inputs', hi: 'inputs ka average' }, { en: 'the largest input', hi: 'sabse bada input' }], answer: 0, why: { en: 'w·x + b, then an activation.', hi: 'w·x + b, phir activation.' } },
      { q: { en: 'Why can\'t a single neuron learn XOR?', hi: 'Ek neuron XOR kyun nahi seekh sakta?' }, options: [{ en: 'XOR classes cannot be separated by one straight line', hi: 'XOR classes ek seedhi line se alag nahi hoti' }, { en: 'It needs more epochs', hi: 'Zyada epochs chahiye' }, { en: 'The learning rate is wrong', hi: 'Learning rate galat hai' }], answer: 0, why: { en: 'A hidden layer is needed.', hi: 'Hidden layer chahiye.' } },
      { q: { en: 'What does backpropagation compute?', hi: 'Backpropagation kya nikaalta hai?' }, options: [{ en: 'The gradient of the loss for every weight', hi: 'Har weight ke liye loss ka gradient' }, { en: 'The predictions', hi: 'Predictions' }, { en: 'The accuracy', hi: 'Accuracy' }], answer: 0, why: { en: 'Using the chain rule, from output back to input.', hi: 'Chain rule se, output se input ki taraf.' } },
      { q: { en: 'How many parameters does a dense layer from 10 inputs to 5 neurons have?', hi: '10 inputs se 5 neurons wali dense layer mein kitne parameters?' }, options: ['50', '55', '15'], answer: 1, why: { en: '10 × 5 weights + 5 biases.', hi: '10 × 5 weights + 5 biases.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import numpy as np\nz = np.array([-1.0, 0.0, 2.0])\nprint(np.maximum(z, 0))', answer: '[0. 0. 2.]', out: true, why: { en: 'ReLU keeps positives, zeroes negatives.', hi: 'ReLU positive rakhta hai, negative zero.' } },
      { q: { en: 'Training loss keeps falling but validation loss starts rising. You should…', hi: 'Training loss girta rahe par validation loss badhne lage. Tumhe…' }, options: [{ en: 'stop early (early stopping) or regularise', hi: 'jaldi rukna (early stopping) ya regularise karna' }, { en: 'train much longer', hi: 'bahut lamba train karna' }, { en: 'raise the learning rate', hi: 'learning rate badhana' }], answer: 0, why: { en: 'The model has started to overfit.', hi: 'Model overfit hone laga hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `neuron(x, w, b, activation="sigmoid")` returning the output of one neuron as a Python float; `activation` can be `"sigmoid"`, `"relu"` or `"linear"`.', hi: '`neuron(x, w, b, activation="sigmoid")` likho jo ek neuron ka output Python float mein lautaye; `activation` `"sigmoid"`, `"relu"` ya `"linear"` ho sakta hai.' }, starter: 'import numpy as np\n\ndef neuron(x, w, b, activation="sigmoid"):\n    pass\n',
      test: c`import numpy as np
x, w = [1.0, 2.0], [0.5, -1.0]
assert np.isclose(neuron(x, w, 0.5, "linear"), -1.0) and neuron(x, w, 0.5, "relu") == 0.0
assert np.isclose(neuron(x, w, 0.5), 1 / (1 + np.e)) and isinstance(neuron(x, w, 0.0), float)`, solution: 'import numpy as np\n\ndef neuron(x, w, b, activation="sigmoid"):\n    z = float(np.dot(x, w) + b)\n    if activation == "sigmoid":\n        return float(1 / (1 + np.exp(-z)))\n    if activation == "relu":\n        return max(0.0, z)\n    return z' } },
    { exercise: { task: { en: 'Write `train_perceptron(X, y, lr=0.1, epochs=20)` using the perceptron rule (step activation: 1 if w·x + b > 0) and returning `(w, b)`. Then write `predict(X, w, b)` returning a list of 0/1. It must learn the OR gate.', hi: 'Perceptron niyam se `train_perceptron(X, y, lr=0.1, epochs=20)` likho (step activation: w·x + b > 0 ho to 1) jo `(w, b)` lautaye. Phir `predict(X, w, b)` likho jo 0/1 ki list lautaye. Ise OR gate seekhna chahiye.' }, starter: 'import numpy as np\n\ndef train_perceptron(X, y, lr=0.1, epochs=20):\n    pass\n\ndef predict(X, w, b):\n    pass\n',
      test: c`import numpy as np
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
for target in [[0, 1, 1, 1], [0, 0, 0, 1], [1, 1, 1, 0]]:
    w, b = train_perceptron(X, np.array(target))
    assert predict(X, w, b) == target, f"Could not learn {target}"`, solution: 'import numpy as np\n\ndef train_perceptron(X, y, lr=0.1, epochs=20):\n    w = np.zeros(X.shape[1])\n    b = 0.0\n    for _ in range(epochs):\n        for xi, target in zip(X, y):\n            pred = int(xi @ w + b > 0)\n            w = w + lr * (target - pred) * xi\n            b += lr * (target - pred)\n    return w, b\n\ndef predict(X, w, b):\n    return [int(xi @ w + b > 0) for xi in X]' } },
    { exercise: { task: { en: 'Write `forward(X, W1, b1, W2, b2)` for a 2-layer network: ReLU hidden layer, **sigmoid** output. Return the output array.', hi: '2-layer network ke liye `forward(X, W1, b1, W2, b2)` likho: ReLU hidden layer, **sigmoid** output. Output array lautao.' }, starter: 'import numpy as np\n\ndef forward(X, W1, b1, W2, b2):\n    pass\n',
      test: c`import numpy as np
X = np.array([[1.0, 2.0]])
W1 = np.array([[1.0, -1.0], [0.5, 0.5]]); b1 = np.array([0.0, 0.0])
W2 = np.array([[1.0], [1.0]]); b2 = np.array([-2.0])
assert np.allclose(forward(X, W1, b1, W2, b2), [[0.5]])
assert forward(np.zeros((3, 2)), W1, b1, W2, b2).shape == (3, 1)`, solution: 'import numpy as np\n\ndef forward(X, W1, b1, W2, b2):\n    h = np.maximum(X @ W1 + b1, 0)\n    return 1 / (1 + np.exp(-(h @ W2 + b2)))' } },
    { exercise: { task: { en: 'Write `binary_cross_entropy(y, p)`: −mean(y·log p + (1 − y)·log(1 − p)), clipping p to [1e-7, 1 − 1e-7] so log(0) never happens. Return a Python float.', hi: '`binary_cross_entropy(y, p)` likho: −mean(y·log p + (1 − y)·log(1 − p)), p ko [1e-7, 1 − 1e-7] mein clip karke taaki log(0) kabhi na ho. Python float lautao.' }, starter: 'import numpy as np\n\ndef binary_cross_entropy(y, p):\n    pass\n',
      test: c`import numpy as np
from sklearn.metrics import log_loss
y = np.array([1, 0, 1, 1]); p = np.array([0.9, 0.2, 0.6, 0.99])
assert isinstance(binary_cross_entropy(y, p), float) and np.isclose(binary_cross_entropy(y, p), log_loss(y, p))
assert np.isfinite(binary_cross_entropy(np.array([1, 0]), np.array([0.0, 1.0])))`, solution: 'import numpy as np\n\ndef binary_cross_entropy(y, p):\n    p = np.clip(np.asarray(p, dtype=float), 1e-7, 1 - 1e-7)\n    y = np.asarray(y, dtype=float)\n    return float(-(y * np.log(p) + (1 - y) * np.log(1 - p)).mean())' } },
    { exercise: { task: { en: 'Write `cross_entropy(logits, label)` for one example with many classes: apply a stable softmax to the raw scores (`logits`) and return −log(probability of the correct `label`) as a Python float.', hi: 'Kai classes wale ek example ke liye `cross_entropy(logits, label)` likho: raw scores (`logits`) par stable softmax lagao aur −log(sahi `label` ki probability) Python float mein lautao.' }, starter: 'import numpy as np\n\ndef cross_entropy(logits, label):\n    pass\n',
      test: c`import numpy as np
assert np.isclose(cross_entropy(np.array([2.0, 1.0, 0.1]), 0), 0.4170300162778335)
assert cross_entropy(np.array([10.0, 0.0]), 0) < cross_entropy(np.array([10.0, 0.0]), 1)
assert np.isfinite(cross_entropy(np.array([1000.0, 0.0]), 1))`, solution: 'import numpy as np\n\ndef cross_entropy(logits, label):\n    z = np.asarray(logits, dtype=float)\n    log_probs = z - z.max() - np.log(np.exp(z - z.max()).sum())\n    return float(-log_probs[label])' } },
    { exercise: { task: { en: 'Write the derivatives used in backpropagation: `sigmoid_grad(z)` = s(z)·(1 − s(z)) and `relu_grad(z)` = 1 where z > 0, else 0 (as floats).', hi: 'Backpropagation mein use hone wale derivatives likho: `sigmoid_grad(z)` = s(z)·(1 − s(z)) aur `relu_grad(z)` = jahan z > 0 wahan 1, warna 0 (floats ki tarah).' }, starter: 'import numpy as np\n\ndef sigmoid_grad(z):\n    pass\n\ndef relu_grad(z):\n    pass\n',
      test: c`import numpy as np
z = np.array([-2.0, 0.0, 3.0])
assert np.allclose(sigmoid_grad(z), [0.10499359, 0.25, 0.04517666]) and relu_grad(z).tolist() == [0.0, 0.0, 1.0]`, solution: 'import numpy as np\n\ndef sigmoid_grad(z):\n    s = 1 / (1 + np.exp(-z))\n    return s * (1 - s)\n\ndef relu_grad(z):\n    return (z > 0).astype(float)' } },
    { exercise: { task: { en: 'Write `numerical_gradient(f, x, h=1e-5)` that estimates the gradient of a function f at a NumPy array x using (f(x + h) − f(x − h)) / 2h for each element. This is how people **check** that backpropagation code is correct.', hi: '`numerical_gradient(f, x, h=1e-5)` likho jo NumPy array x par function f ka gradient har element ke liye (f(x + h) − f(x − h)) / 2h se andaaza lagaye. Log isi se **check** karte hain ki backpropagation code sahi hai.' }, starter: 'import numpy as np\n\ndef numerical_gradient(f, x, h=1e-5):\n    pass\n',
      test: c`import numpy as np
g = numerical_gradient(lambda v: (v ** 2).sum(), np.array([1.0, -2.0, 3.0]))
assert np.allclose(g, [2, -4, 6], atol=1e-4)
g2 = numerical_gradient(lambda v: v[0] * v[1], np.array([3.0, 5.0]))
assert np.allclose(g2, [5, 3], atol=1e-4)`, solution: 'import numpy as np\n\ndef numerical_gradient(f, x, h=1e-5):\n    x = np.asarray(x, dtype=float)\n    grad = np.zeros_like(x)\n    for i in range(len(x)):\n        up, down = x.copy(), x.copy()\n        up[i] += h\n        down[i] -= h\n        grad[i] = (f(up) - f(down)) / (2 * h)\n    return grad' } },
    { exercise: { task: { en: 'Write `train_xor(epochs=5000, lr=1.0, seed=42)` that trains the 2 → 4 → 1 sigmoid network from the lesson on XOR with backpropagation and returns the predictions as a list of 0/1.', hi: '`train_xor(epochs=5000, lr=1.0, seed=42)` likho jo lesson wala 2 → 4 → 1 sigmoid network XOR par backpropagation se train kare aur predictions 0/1 ki list mein lautaye.' }, starter: 'import numpy as np\n\ndef train_xor(epochs=5000, lr=1.0, seed=42):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "sklearn" not in src and "torch" not in src, "Build it with NumPy"
assert train_xor() == [0, 1, 1, 0] and train_xor(seed=7) == [0, 1, 1, 0]`, solution: 'import numpy as np\n\ndef train_xor(epochs=5000, lr=1.0, seed=42):\n    X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)\n    y = np.array([[0], [1], [1], [0]], dtype=float)\n    rng = np.random.default_rng(seed)\n    W1, b1 = rng.normal(0, 1, (2, 4)), np.zeros(4)\n    W2, b2 = rng.normal(0, 1, (4, 1)), np.zeros(1)\n    sig = lambda z: 1 / (1 + np.exp(-z))\n    for _ in range(epochs):\n        h = sig(X @ W1 + b1)\n        out = sig(h @ W2 + b2)\n        d_out = 2 * (out - y) / len(X) * out * (1 - out)\n        d_h = d_out @ W2.T * h * (1 - h)\n        W2 -= lr * h.T @ d_out\n        b2 -= lr * d_out.sum(axis=0)\n        W1 -= lr * X.T @ d_h\n        b1 -= lr * d_h.sum(axis=0)\n    return (out.ravel() > 0.5).astype(int).tolist()' } },
    { exercise: { task: { en: 'Write `count_parameters(sizes)` for a dense network with layer sizes like `[64, 64, 32, 10]` (inputs first): the total number of weights and biases.', hi: '`[64, 64, 32, 10]` (pehle inputs) jaise layer sizes wale dense network ke liye `count_parameters(sizes)` likho: weights aur biases ki kul ginti.' }, starter: 'def count_parameters(sizes):\n    pass\n',
      test: c`assert count_parameters([64, 64, 32, 10]) == 6570 and count_parameters([2, 4, 1]) == 17 and count_parameters([784, 128, 10]) == 101770`, solution: 'def count_parameters(sizes):\n    return sum(a * b + b for a, b in zip(sizes, sizes[1:]))' } },
    { exercise: { task: { en: 'Write `digits_mlp(hidden)` that trains `make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=hidden, max_iter=500, random_state=0))` on `load_digits` (25% test, `random_state=0`) and returns the test accuracy rounded to 3.', hi: '`digits_mlp(hidden)` likho jo `load_digits` par (25% test, `random_state=0`) `make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=hidden, max_iter=500, random_state=0))` train kare aur test accuracy 3 round karke lautaye.' }, starter: 'from sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\ndef digits_mlp(hidden):\n    pass\n',
      test: c`import warnings
warnings.filterwarnings("ignore")
assert digits_mlp((64, 32)) >= 0.95 and digits_mlp((2,)) < 0.9, "A 2-neuron hidden layer is too small"`, solution: 'from sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\ndef digits_mlp(hidden):\n    X, y = load_digits(return_X_y=True)\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    net = make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=hidden, max_iter=500, random_state=0))\n    return round(net.fit(X_train, y_train).score(X_test, y_test), 3)' } },
    { exercise: { task: { en: 'Learning rate experiment: minimise f(w) = (w − 3)² starting at w = 0 with gradient descent (gradient 2(w − 3)). Write `descend(lr, steps)` returning the final w rounded to 3. Notice: lr 0.1 converges to 3, lr 1.0 bounces forever, lr 1.1 explodes.', hi: 'Learning rate prayog: w = 0 se shuru karke gradient descent (gradient 2(w − 3)) se f(w) = (w − 3)² ko kam karo. `descend(lr, steps)` likho jo aakhri w 3 round karke lautaye. Dekho: lr 0.1 3 par pahunchta hai, lr 1.0 hamesha uchhalta hai, lr 1.1 phat jaata hai.' }, starter: 'def descend(lr, steps):\n    pass\n',
      test: c`assert descend(0.1, 100) == 3.0 and descend(1.0, 10) == 0.0 and descend(1.0, 11) == 6.0 and abs(descend(1.1, 50)) > 1000 and descend(0.01, 10) < 1`, solution: 'def descend(lr, steps):\n    w = 0.0\n    for _ in range(steps):\n        w -= lr * 2 * (w - 3)\n    return round(w, 3)' } },
    { exercise: { task: { en: 'Write `mini_batches(X, y, batch_size, seed=0)` that shuffles the rows with `np.random.default_rng(seed).permutation` and returns a list of `(X_batch, y_batch)` pairs; the last batch may be smaller.', hi: '`mini_batches(X, y, batch_size, seed=0)` likho jo `np.random.default_rng(seed).permutation` se rows milaaye aur `(X_batch, y_batch)` jodon ki list lautaye; aakhri batch chhota ho sakta hai.' }, starter: 'import numpy as np\n\ndef mini_batches(X, y, batch_size, seed=0):\n    pass\n',
      test: c`import numpy as np
X = np.arange(20).reshape(10, 2); y = np.arange(10)
b = mini_batches(X, y, 4)
assert [len(yb) for _, yb in b] == [4, 4, 2]
assert sorted(np.concatenate([yb for _, yb in b]).tolist()) == list(range(10))
assert all((xb[:, 0] // 2 == yb).all() for xb, yb in b), "Keep each row's X and y together"
assert np.concatenate([yb for _, yb in b]).tolist() != list(range(10)), "Shuffle the rows"`, solution: 'import numpy as np\n\ndef mini_batches(X, y, batch_size, seed=0):\n    order = np.random.default_rng(seed).permutation(len(X))\n    X, y = X[order], y[order]\n    return [(X[i:i + batch_size], y[i:i + batch_size]) for i in range(0, len(X), batch_size)]' } },
    { exercise: { task: { en: 'Write `early_stop_epoch(val_losses, patience)`: return the epoch (index) with the best (lowest) validation loss, stopping as soon as the loss hasn\'t improved for `patience` epochs in a row.', hi: '`early_stop_epoch(val_losses, patience)` likho: sabse achhe (sabse kam) validation loss wala epoch (index) lautao, jaise hi loss lagataar `patience` epochs tak na sudhre ruk jao.' }, starter: 'def early_stop_epoch(val_losses, patience):\n    pass\n',
      test: c`assert early_stop_epoch([0.9, 0.7, 0.6, 0.62, 0.61, 0.65, 0.4], 3) == 2
assert early_stop_epoch([0.9, 0.7, 0.6, 0.62, 0.61, 0.65, 0.4], 5) == 6 and early_stop_epoch([1.0], 2) == 0`, solution: 'def early_stop_epoch(val_losses, patience):\n    best, best_epoch, waited = float("inf"), 0, 0\n    for epoch, loss in enumerate(val_losses):\n        if loss < best:\n            best, best_epoch, waited = loss, epoch, 0\n        else:\n            waited += 1\n            if waited >= patience:\n                break\n    return best_epoch' } },
    { exercise: { task: { en: 'Write `dropout(a, rate, seed=0)` (training-time "inverted dropout"): keep each value with probability 1 − rate (mask from `np.random.default_rng(seed).random(a.shape) >= rate`) and divide the kept values by (1 − rate), so the average stays about the same.', hi: '`dropout(a, rate, seed=0)` likho (training ke waqt "inverted dropout"): har value ko 1 − rate probability se rakho (mask `np.random.default_rng(seed).random(a.shape) >= rate` se) aur rakhi values ko (1 − rate) se bhaag do, taaki average lagbhag wahi rahe.' }, starter: 'import numpy as np\n\ndef dropout(a, rate, seed=0):\n    pass\n',
      test: c`import numpy as np
a = np.ones((200, 50))
out = dropout(a, 0.5)
assert set(np.unique(out).tolist()) == {0.0, 2.0} and abs(out.mean() - 1) < 0.05
assert np.array_equal(dropout(a, 0.0), a)`, solution: 'import numpy as np\n\ndef dropout(a, rate, seed=0):\n    keep = np.random.default_rng(seed).random(a.shape) >= rate\n    return a * keep / (1 - rate)' } },
    { exercise: { task: { en: 'Write `predict_classes(probs)` returning the index of the highest probability in each row (a list of ints), and `top2(probs, names)` returning, for each row, the two most likely class names, most likely first.', hi: '`predict_classes(probs)` likho jo har row mein sabse oonchi probability ka index lautaye (ints ki list), aur `top2(probs, names)` jo har row ke liye do sabse sambhav class naam lautaye, sabse sambhav pehle.' }, starter: 'import numpy as np\n\ndef predict_classes(probs):\n    pass\n\ndef top2(probs, names):\n    pass\n',
      test: c`import numpy as np
p = np.array([[0.1, 0.7, 0.2], [0.5, 0.1, 0.4]])
assert predict_classes(p) == [1, 0] and top2(p, ["cat", "dog", "bird"]) == [["dog", "bird"], ["cat", "bird"]]`, solution: 'import numpy as np\n\ndef predict_classes(probs):\n    return np.asarray(probs).argmax(axis=1).tolist()\n\ndef top2(probs, names):\n    order = np.argsort(-np.asarray(probs), axis=1)[:, :2]\n    return [[names[i] for i in row] for row in order]' } },
    { exercise: { task: { en: 'Write `train_logistic_gd(X, y, lr=0.1, epochs=2000)`: logistic regression **as a one-neuron network** trained with gradient descent on binary cross-entropy (gradient: Xᵀ(p − y)/n for w, mean(p − y) for b). Return `(w, b)`; it should reach high accuracy on separable data.', hi: '`train_logistic_gd(X, y, lr=0.1, epochs=2000)` likho: logistic regression **ek-neuron network ki tarah**, binary cross-entropy par gradient descent se train (gradient: w ke liye Xᵀ(p − y)/n, b ke liye mean(p − y)). `(w, b)` lautao; alag hone wale data par oonchi accuracy honi chahiye.' }, starter: 'import numpy as np\n\ndef train_logistic_gd(X, y, lr=0.1, epochs=2000):\n    pass\n',
      test: c`import numpy as np, linecache
assert "sklearn" not in "".join(linecache.getlines("main.py"))
rng = np.random.default_rng(0)
X = rng.normal(size=(300, 2)); y = (X[:, 0] - 2 * X[:, 1] > 0).astype(float)
w, b = train_logistic_gd(X, y)
acc = ((1 / (1 + np.exp(-(X @ w + b))) > 0.5) == y).mean()
assert acc > 0.97 and w[0] > 0 and w[1] < 0, f"accuracy {acc}"`, solution: 'import numpy as np\n\ndef train_logistic_gd(X, y, lr=0.1, epochs=2000):\n    w = np.zeros(X.shape[1])\n    b = 0.0\n    for _ in range(epochs):\n        p = 1 / (1 + np.exp(-(X @ w + b)))\n        w -= lr * X.T @ (p - y) / len(y)\n        b -= lr * (p - y).mean()\n    return w, b' } },
  ],
};
