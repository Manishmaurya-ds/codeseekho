// Python › Standard library modules › 6. Security basics: hashlib, hmac, secrets, password storage and safe coding. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'security-hashing',
  title: { en: 'Security basics: hashing, HMAC signatures, secrets and storing passwords', hi: 'Security ki buniyaad: hashing, HMAC signatures, secrets aur passwords rakhna' },
  blocks: [
    { en: `Every app that has logins, payments or personal data must get a few things right. Python's standard library has the building blocks:

| Module | Gives you | Used for |
|---|---|---|
| \`hashlib\` | **hash functions** (SHA-256, BLAKE2, SHA-3…): any data → fixed-size fingerprint, one-way | file checksums, detecting changes, cache keys, Git commit IDs, blockchain |
| \`hmac\` | **keyed hashes** (signatures) and \`compare_digest\` | verifying webhooks from payment gateways, signed cookies and tokens (JWT "HS256"), API request signing |
| \`secrets\` | **unpredictable** random tokens and choices | OTPs, password-reset links, session IDs, API keys, generated passwords |
| \`hashlib.pbkdf2_hmac\` / \`scrypt\` | **slow, salted** password hashes | storing user passwords |

**Key ideas**
- A **hash** is one-way: you can't get the input back, and a tiny change in input changes the whole hash. Same input → same hash, always.
- **MD5 and SHA-1 are broken** for security (collisions can be made). Use SHA-256 or BLAKE2 for integrity; they're fine as plain checksums.
- **Never store passwords**, not even encrypted: store a **salted, slow** hash. A salt (random bytes per user) stops attackers from using precomputed tables; slowness (many iterations) makes guessing billions of passwords impractical.
- \`random\` is **predictable** (it's for games and simulations). For anything secret, use \`secrets\`.
- Compare secrets with **\`hmac.compare_digest\`**, which takes the same time whether the first or last character differs (a normal \`==\` can leak information through timing).

**And the rules of safe coding** (each has its own lesson): placeholders in SQL, \`html.escape\` for user text in pages, never \`eval\`/\`exec\` or \`pickle.load\` untrusted input, \`subprocess.run([...])\` without \`shell=True\`, \`yaml.safe_load\`, keep secrets in environment variables, and keep packages updated (\`pip list --outdated\`, \`pip-audit\`).`,
      hi: `Login, payments ya personal data wali har app ko kuch cheezein sahi karni hoti hain. Python ki standard library mein buniyaadi tukde hain:

| Module | Kya deta hai | Kis kaam ka |
|---|---|---|
| \`hashlib\` | **hash functions** (SHA-256, BLAKE2, SHA-3…): koi bhi data → fixed-size fingerprint, ek-taraf | file checksums, badlaav pakadna, cache keys, Git commit IDs, blockchain |
| \`hmac\` | **chaabi wale hashes** (signatures) aur \`compare_digest\` | payment gateways ke webhooks jaanchna, signed cookies aur tokens (JWT "HS256"), API request signing |
| \`secrets\` | **anumaan na lagne wale** random tokens aur chunaav | OTPs, password-reset links, session IDs, API keys, generated passwords |
| \`hashlib.pbkdf2_hmac\` / \`scrypt\` | **dheeme, salted** password hashes | users ke passwords rakhna |

**Mukhya vichaar**
- **Hash** ek-taraf hai: input wapas nahi milta, aur input mein chhota badlaav poora hash badal deta hai. Same input → hamesha same hash.
- **MD5 aur SHA-1 security ke liye toote hue hain** (collisions banaye ja sakte hain). Integrity ke liye SHA-256 ya BLAKE2 use karo; saadhe checksums ke liye wo theek hain.
- **Passwords kabhi mat rakho**, encrypted bhi nahi: **salted, dheema** hash rakho. Salt (har user ke random bytes) hamlavaron ko pehle se bani tables use karne se rokta hai; dheemapan (bahut iterations) arabon passwords guess karna namumkin banata hai.
- \`random\` **anumaan laayak** hai (games aur simulations ke liye). Kisi bhi secret cheez ke liye \`secrets\` use karo.
- Secrets ko **\`hmac.compare_digest\`** se compare karo, jo pehla ya aakhri character alag ho, barabar samay leta hai (saadha \`==\` samay ke zariye jaankari leak kar sakta hai).

**Aur surakshit coding ke niyam** (har ek ka apna lesson): SQL mein placeholders, pages mein user text ke liye \`html.escape\`, anjaan input par kabhi \`eval\`/\`exec\` ya \`pickle.load\` nahi, \`shell=True\` ke bina \`subprocess.run([...])\`, \`yaml.safe_load\`, secrets environment variables mein, aur packages updated rakho (\`pip list --outdated\`, \`pip-audit\`).` },

    { h: { en: 'Hashes and file checksums', hi: 'Hashes aur file checksums' } },
    { title: { en: 'Fingerprints of data', hi: 'Data ke fingerprints' },
      code: c`import hashlib
from pathlib import Path

print(hashlib.sha256(b"hello").hexdigest()[:16], hashlib.sha256(b"hello!").hexdigest()[:16])
print(len(hashlib.sha256(b"x").digest()), len(hashlib.sha256(b"x").hexdigest()))

h = hashlib.sha256()
h.update(b"hel")
h.update(b"lo")
print(h.hexdigest() == hashlib.sha256(b"hello").hexdigest())
print(hashlib.blake2b(b"CodeSeekho", digest_size=8).hexdigest(), hashlib.md5(b"hello").hexdigest()[:12])

Path("big.bin").write_bytes(b"data" * 100000)

def file_sha256(path, chunk=65536):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        while block := f.read(chunk):
            h.update(block)
    return h.hexdigest()

print(file_sha256("big.bin") == hashlib.sha256(b"data" * 100000).hexdigest())` },
    { how: { en: `- **Line 4** hashes work on **bytes** (encode text first). One extra "!" changes everything → 2cf24dba5fb0a30e ce06092fb948d9ff.
- **Line 5** SHA-256 is always **32 bytes** = **64 hex characters**, whether the input is one letter or a 4 GB movie.
- **Lines 7–10** \`update\` can be called many times; feeding the data in pieces gives the same hash as all at once → True.
- **Line 11** BLAKE2 is fast and lets you choose the size → 90229d0c4a53911b; MD5 still appears in old systems as a checksum → 5d41402abc4b.
- **Lines 15–20** hashing a big file **in chunks** (64 KB at a time, with the walrus loop) so it never needs to fit in memory. Download pages publish such SHA-256 values so you can check a file wasn't corrupted or tampered with → True.`,
      hi: `- **Line 4** hashes **bytes** par kaam karte hain (pehle text encode karo). Ek extra "!" sab badal deta hai → 2cf24dba5fb0a30e ce06092fb948d9ff.
- **Line 5** SHA-256 hamesha **32 bytes** = **64 hex characters**, input ek akshar ho ya 4 GB ki movie.
- **Line 7–10** \`update\` kai baar bula sakte ho; data tukdon mein dene se wahi hash jo ek saath → True.
- **Line 11** BLAKE2 tez hai aur size chunne deta hai → 90229d0c4a53911b; MD5 purane systems mein checksum ki tarah abhi bhi dikhta hai → 5d41402abc4b.
- **Line 15–20** badi file ko **tukdon mein** (ek baar mein 64 KB, walrus loop se) hash karna taaki use memory mein na aana pade. Download pages aise SHA-256 values chhaapte hain taaki aap jaanch sako ki file kharab ya chhedi nahi gayi → True.` } },

    { h: { en: 'HMAC: proving a message is genuine', hi: 'HMAC: message asli hai ye saabit karna' } },
    { title: { en: 'Verifying a payment webhook', hi: 'Payment webhook jaanchna' },
      code: c`import hashlib
import hmac

secret = b"webhook-secret"                     # shared only by you and the payment gateway
body = b'{"order_id": "A12", "amount": 499}'
signature = hmac.new(secret, body, hashlib.sha256).hexdigest()
print(signature[:16])

def is_genuine(body, received_signature):
    expected = hmac.new(secret, body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, received_signature)

print(is_genuine(body, signature))
print(is_genuine(body.replace(b"499", b"1"), signature))
print(is_genuine(body, "0" * 64))` },
    { how: { en: `- A plain hash proves nothing about **who** made it: anyone can hash a changed message. An **HMAC** mixes in a **secret key**, so only someone with the key can produce the right signature.
- **Line 6** the gateway (Razorpay, Stripe, PayPal and others work this way) sends the body plus this signature in a header → f7cc8309701b4731.
- **Lines 9–11** your server recomputes the signature with the same secret and compares safely.
- **Lines 13–15** the real message → True; an attacker who changed the amount to 1 → False; a made-up signature → False. Without this check, anyone could send your server a fake "payment successful" message.
- JWT tokens with "HS256" are exactly base64 parts + an HMAC-SHA256 signature.`,
      hi: `- Saadha hash ye kuch saabit nahi karta ki **kisne** banaya: koi bhi badle message ka hash bana sakta hai. **HMAC** ek **secret key** milaata hai, isliye sirf key wala hi sahi signature bana sakta hai.
- **Line 6** gateway (Razorpay, Stripe, PayPal wagairah aise kaam karte hain) body aur header mein ye signature bhejta hai → f7cc8309701b4731.
- **Line 9–11** aapka server usi secret se signature dobara banata hai aur surakshit tareeke se compare karta hai.
- **Line 13–15** asli message → True; amount 1 karne wala hamlavar → False; mann-gadhant signature → False. Is check ke bina koi bhi aapke server ko nakli "payment successful" message bhej sakta tha.
- "HS256" wale JWT tokens bilkul base64 hisse + HMAC-SHA256 signature hain.` } },

    { h: { en: 'secrets and password storage', hi: 'secrets aur password rakhna' } },
    { title: { en: 'Tokens, OTPs and salted password hashes', hi: 'Tokens, OTPs aur salted password hashes' },
      code: c`import hashlib
import hmac
import os
import secrets
import string

print(len(secrets.token_hex(16)), len(secrets.token_urlsafe(32)) >= 43, 0 <= secrets.randbelow(10) < 10)
otp = "".join(secrets.choice(string.digits) for _ in range(6))
print(len(otp), otp.isdigit())

ITERATIONS = 100_000            # real systems use 600_000+ for PBKDF2-SHA256

def hash_password(password, salt=None):
    salt = salt or os.urandom(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ITERATIONS)
    return salt.hex() + "$" + digest.hex()

def check_password(password, stored):
    salt_hex, digest_hex = stored.split("$")
    again = hash_password(password, bytes.fromhex(salt_hex))
    return hmac.compare_digest(again, stored)

stored = hash_password("Chai@2026")
print(len(stored), stored.count("$"))
print(check_password("Chai@2026", stored), check_password("chai@2026", stored))
print(hash_password("same") != hash_password("same"))` },
    { how: { en: `- **Line 7** \`token_hex(16)\` = 16 random bytes as 32 hex characters (session IDs, API keys); \`token_urlsafe(32)\` is safe inside URLs (password-reset links); \`randbelow(n)\` is a secure random int → 32 True True.
- **Lines 8–9** a 6-digit OTP made with \`secrets.choice\` (never \`random\`) → 6 True.
- **Lines 13–16** for each password: a fresh 16-byte **salt**, then PBKDF2 runs SHA-256 100,000 times. We store "salt$hash" in the database, never the password.
- **Lines 18–21** to log in, take the salt from the stored value, hash the typed password the same way, and compare safely.
- **Line 24** → 97 1 (32 hex for the salt + "$" + 64 hex for the hash).
- **Line 25** right password → True, wrong case → False.
- **Line 26** the same password hashed twice looks different because the salts differ → True. So two users with "123456" don't reveal each other.
- In real projects use a library that handles all this: Django and Flask (Werkzeug) have password helpers; \`argon2-cffi\` and \`bcrypt\` are the recommended algorithms.`,
      hi: `- **Line 7** \`token_hex(16)\` = 16 random bytes 32 hex characters mein (session IDs, API keys); \`token_urlsafe(32)\` URLs ke andar surakshit (password-reset links); \`randbelow(n)\` surakshit random int → 32 True True.
- **Line 8–9** \`secrets.choice\` se (kabhi \`random\` nahi) bana 6-digit OTP → 6 True.
- **Line 13–16** har password ke liye: naya 16-byte **salt**, phir PBKDF2 SHA-256 ko 100,000 baar chalata hai. Database mein "salt$hash" rakhte hain, password kabhi nahi.
- **Line 18–21** login ke liye, rakhi value se salt lo, type kiye password ko usi tarah hash karo, aur surakshit compare karo.
- **Line 24** → 97 1 (salt ke 32 hex + "$" + hash ke 64 hex).
- **Line 25** sahi password → True, galat case → False.
- **Line 26** ek hi password do baar hash karne par alag dikhta hai kyunki salts alag hain → True. Isliye "123456" wale do users ek doosre ka raaz nahi kholte.
- Asli projects mein ye sab sambhaalne wali library use karo: Django aur Flask (Werkzeug) mein password helpers hain; \`argon2-cffi\` aur \`bcrypt\` sujhaaye gaye algorithms hain.` } },
    { run: false, title: { en: 'Encryption and other safety rules (on your computer)', hi: 'Encryption aur doosre suraksha niyam (apne computer par)' },
      code: c`# Encryption (reversible, unlike hashing) with the "cryptography" package
from cryptography.fernet import Fernet
key = Fernet.generate_key()                 # store safely (environment variable / secrets manager)
box = Fernet(key)
token = box.encrypt(b"Aadhaar: 1234 5678 9012")
print(box.decrypt(token))                   # b'Aadhaar: 1234 5678 9012'

# Secrets come from the environment, never from code pushed to GitHub
import os
api_key = os.environ["PAYMENT_API_KEY"]

# Dangerous  →  safe
eval(user_text)                             # ✗ runs any code   →  int(user_text), json.loads(user_text), ast.literal_eval
subprocess.run(f"ls {folder}", shell=True)  # ✗ shell injection →  subprocess.run(["ls", folder])
open(base_dir + "/" + filename)             # ✗ "../../etc/passwd" →  check Path(base_dir, filename).resolve() stays inside base_dir
yaml.load(text)                             # ✗ can build objects →  yaml.safe_load(text)` },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import hashlib\nprint(len(hashlib.sha256(b"any length input").hexdigest()))', answer: '64', out: true, why: { en: '32 bytes = 64 hex characters.', hi: '32 bytes = 64 hex characters.' } },
      { q: { en: 'Which module should generate a password-reset token?', hi: 'Password-reset token kaunsa module banaye?' }, options: ['secrets', 'random', 'hashlib', 'uuid1 from uuid'], answer: 0, why: { en: 'random is predictable.', hi: 'random anumaan laayak hai.' } },
      { q: { en: 'How should a website store user passwords?', hi: 'Website users ke passwords kaise rakhe?' }, options: [{ en: 'A salted, slow hash (PBKDF2, scrypt, bcrypt, Argon2)', hi: 'Salted, dheema hash (PBKDF2, scrypt, bcrypt, Argon2)' }, { en: 'Plain SHA-256 of the password', hi: 'Password ka saadha SHA-256' }, { en: 'Encrypted with a key in the code', hi: 'Code mein rakhi key se encrypted' }, { en: 'As typed', hi: 'Jaise type kiya' }], answer: 0, why: { en: 'Plain hashes are too fast to guess against.', hi: 'Saadhe hashes guess karne ke liye bahut tez.' } },
      { q: { en: 'Why use HMAC instead of a plain hash for a webhook signature?', hi: 'Webhook signature ke liye saadhe hash ki jagah HMAC kyun?' }, options: [{ en: 'Only someone with the secret key can make a valid signature', hi: 'Sirf secret key wala sahi signature bana sakta hai' }, { en: 'It is shorter', hi: 'Ye chhota hai' }, { en: 'It can be decrypted', hi: 'Ise decrypt kar sakte hain' }], answer: 0, why: { en: 'Anyone can compute a plain hash.', hi: 'Saadha hash koi bhi bana sakta hai.' } },
      { q: { en: 'Which comparison is right for secrets?', hi: 'Secrets ke liye sahi comparison?' }, options: ['hmac.compare_digest(a, b)', 'a == b', 'a is b'], answer: 0, why: { en: 'Constant time comparison.', hi: 'Barabar samay wali tulna.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `sha256_text(text)` returning the hex SHA-256 of the UTF-8 encoded text.', hi: '`sha256_text(text)` likho jo UTF-8 encoded text ka hex SHA-256 lautaye.' }, starter: 'import hashlib\n\ndef sha256_text(text):\n    pass\n',
      test: c`assert sha256_text("hello") == "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824" and len(sha256_text("नमस्ते")) == 64 and sha256_text("a") != sha256_text("A")`, solution: 'import hashlib\n\ndef sha256_text(text):\n    return hashlib.sha256(text.encode("utf-8")).hexdigest()' } },
    { exercise: { task: { en: 'Write `file_checksum(path, algorithm="sha256")` that hashes a file in 4096-byte chunks with `hashlib.new(algorithm)` and returns the hex digest, and `verify_download(path, expected)` returning True if it matches (case-insensitive).', hi: '`file_checksum(path, algorithm="sha256")` likho jo `hashlib.new(algorithm)` se file ko 4096-byte tukdon mein hash karke hex digest lautaye, aur `verify_download(path, expected)` jo match ho to True lautaye (case-insensitive).' }, starter: 'import hashlib\n\ndef file_checksum(path, algorithm="sha256"):\n    pass\n\ndef verify_download(path, expected):\n    pass\n',
      test: c`import hashlib
from pathlib import Path
data = bytes(range(256)) * 50
Path("dl.bin").write_bytes(data)
assert file_checksum("dl.bin") == hashlib.sha256(data).hexdigest() and file_checksum("dl.bin", "md5") == hashlib.md5(data).hexdigest()
assert verify_download("dl.bin", hashlib.sha256(data).hexdigest().upper()) and not verify_download("dl.bin", "0" * 64)`, solution: 'import hashlib\n\ndef file_checksum(path, algorithm="sha256"):\n    h = hashlib.new(algorithm)\n    with open(path, "rb") as f:\n        while chunk := f.read(4096):\n            h.update(chunk)\n    return h.hexdigest()\n\ndef verify_download(path, expected):\n    return file_checksum(path) == expected.lower()' } },
    { exercise: { task: { en: 'Find duplicate files: `duplicates(paths)` returns a list of groups (lists of paths, each group sorted, groups sorted) of files with identical content, using their SHA-256 as a dict key. Only groups with 2+ files.', hi: 'Duplicate files dhoondho: `duplicates(paths)` same content wali files ke groups ki list lautaye (paths ki lists, har group sorted, groups sorted), unke SHA-256 ko dict key bana kar. Sirf 2+ files wale groups.' }, starter: 'import hashlib\nfrom collections import defaultdict\n\ndef duplicates(paths):\n    pass\n',
      test: c`from pathlib import Path
for name, text in [("a.txt", "same"), ("b.txt", "other"), ("c.txt", "same"), ("d.txt", "other"), ("e.txt", "unique")]:
    Path(name).write_text(text)
assert duplicates(["a.txt", "b.txt", "c.txt", "d.txt", "e.txt"]) == [["a.txt", "c.txt"], ["b.txt", "d.txt"]] and duplicates(["e.txt"]) == []`, solution: 'import hashlib\nfrom collections import defaultdict\n\ndef duplicates(paths):\n    groups = defaultdict(list)\n    for p in paths:\n        with open(p, "rb") as f:\n            groups[hashlib.sha256(f.read()).hexdigest()].append(p)\n    return sorted(sorted(g) for g in groups.values() if len(g) > 1)' } },
    { exercise: { task: { en: 'Short IDs: `short_id(text, length=8)` returns the first `length` hex characters of the BLAKE2b hash of the text (`digest_size=16`). Same text → same ID (useful for cache keys and URL shorteners).', hi: 'Chhote IDs: `short_id(text, length=8)` text ke BLAKE2b hash (`digest_size=16`) ke pehle `length` hex characters lautaye. Same text → same ID (cache keys aur URL shorteners ke kaam ka).' }, starter: 'import hashlib\n\ndef short_id(text, length=8):\n    pass\n',
      test: c`import hashlib
assert short_id("https://codeseekho.in/python") == hashlib.blake2b(b"https://codeseekho.in/python", digest_size=16).hexdigest()[:8]
assert len(short_id("x", 12)) == 12 and short_id("a") == short_id("a") and short_id("a") != short_id("b")`, solution: 'import hashlib\n\ndef short_id(text, length=8):\n    return hashlib.blake2b(text.encode(), digest_size=16).hexdigest()[:length]' } },
    { exercise: { task: { en: 'Write `sign(secret, message)` returning the hex HMAC-SHA256 of the message (both are strings; encode them), and `verify(secret, message, signature)` using `hmac.compare_digest`.', hi: '`sign(secret, message)` likho jo message ka hex HMAC-SHA256 lautaye (dono strings; encode karo), aur `hmac.compare_digest` se `verify(secret, message, signature)`.' }, starter: 'import hashlib\nimport hmac\n\ndef sign(secret, message):\n    pass\n\ndef verify(secret, message, signature):\n    pass\n',
      test: c`import linecache
assert "compare_digest" in "".join(linecache.getlines("main.py"))
s = sign("k3y", "amount=499")
assert len(s) == 64 and verify("k3y", "amount=499", s) and not verify("k3y", "amount=1", s) and not verify("other", "amount=499", s)`, solution: 'import hashlib\nimport hmac\n\ndef sign(secret, message):\n    return hmac.new(secret.encode(), message.encode(), hashlib.sha256).hexdigest()\n\ndef verify(secret, message, signature):\n    return hmac.compare_digest(sign(secret, message), signature)' } },
    { exercise: { task: { en: 'Payment gateways sign `order_id + "|" + payment_id` with your secret. Write `payment_ok(order_id, payment_id, signature, secret)` that recomputes HMAC-SHA256 hex of that string and compares safely.', hi: 'Payment gateways `order_id + "|" + payment_id` ko aapke secret se sign karte hain. `payment_ok(order_id, payment_id, signature, secret)` likho jo us string ka HMAC-SHA256 hex dobara banaye aur surakshit compare kare.' }, starter: 'import hashlib\nimport hmac\n\ndef payment_ok(order_id, payment_id, signature, secret):\n    pass\n',
      test: c`import hmac, hashlib
good = hmac.new(b"s3cret", b"order_A1|pay_Z9", hashlib.sha256).hexdigest()
assert payment_ok("order_A1", "pay_Z9", good, "s3cret") and not payment_ok("order_A1", "pay_X1", good, "s3cret") and not payment_ok("order_A1", "pay_Z9", good, "wrong")`, solution: 'import hashlib\nimport hmac\n\ndef payment_ok(order_id, payment_id, signature, secret):\n    expected = hmac.new(secret.encode(), f"{order_id}|{payment_id}".encode(), hashlib.sha256).hexdigest()\n    return hmac.compare_digest(expected, signature)' } },
    { exercise: { task: { en: 'Signed cookies: `make_cookie(value, secret)` returns `"value.signature"` where signature is the first 16 hex characters of HMAC-SHA256(value). `read_cookie(cookie, secret)` returns the value if the signature is valid, else None.', hi: 'Signed cookies: `make_cookie(value, secret)` `"value.signature"` lautaye jahan signature HMAC-SHA256(value) ke pehle 16 hex characters ho. `read_cookie(cookie, secret)` signature sahi ho to value, warna None lautaye.' }, starter: 'import hashlib\nimport hmac\n\ndef make_cookie(value, secret):\n    pass\n\ndef read_cookie(cookie, secret):\n    pass\n',
      test: c`c1 = make_cookie("user=asha", "k")
assert c1.startswith("user=asha.") and len(c1.split(".")[-1]) == 16
assert read_cookie(c1, "k") == "user=asha" and read_cookie(c1.replace("asha", "admin"), "k") is None and read_cookie(c1, "x") is None and read_cookie("nodot", "k") is None`, solution: 'import hashlib\nimport hmac\n\ndef _sig(value, secret):\n    return hmac.new(secret.encode(), value.encode(), hashlib.sha256).hexdigest()[:16]\n\ndef make_cookie(value, secret):\n    return f"{value}.{_sig(value, secret)}"\n\ndef read_cookie(cookie, secret):\n    value, dot, sig = cookie.rpartition(".")\n    if not dot:\n        return None\n    return value if hmac.compare_digest(_sig(value, secret), sig) else None' } },
    { exercise: { task: { en: 'Write `make_otp(digits=6)` using `secrets` returning a string of digits (leading zeros allowed), and `reset_link(base_url)` returning `base_url + "?token=" + secrets.token_urlsafe(24)`.', hi: '`secrets` se `make_otp(digits=6)` likho jo digits ki string lautaye (aage ke zero chalte hain), aur `reset_link(base_url)` jo `base_url + "?token=" + secrets.token_urlsafe(24)` lautaye.' }, starter: 'import secrets\n\ndef make_otp(digits=6):\n    pass\n\ndef reset_link(base_url):\n    pass\n',
      test: c`import linecache
src = "".join(linecache.getlines("main.py"))
assert "import random" not in src
otps = {make_otp() for _ in range(50)}
assert all(len(o) == 6 and o.isdigit() for o in otps) and len(otps) > 40 and len(make_otp(4)) == 4
link = reset_link("https://site.in/reset")
assert link.startswith("https://site.in/reset?token=") and len(link.split("=")[1]) >= 32 and reset_link("x") != reset_link("x")`, solution: 'import secrets\n\ndef make_otp(digits=6):\n    return "".join(secrets.choice("0123456789") for _ in range(digits))\n\ndef reset_link(base_url):\n    return f"{base_url}?token={secrets.token_urlsafe(24)}"' } },
    { exercise: { task: { en: 'Strong password generator: `make_password(length=12)` using `secrets.choice` that **guarantees** at least one lowercase, one uppercase, one digit and one symbol from "!@#$%&*" (generate until the rule holds). Raise ValueError if length < 4.', hi: 'Mazboot password generator: `secrets.choice` se `make_password(length=12)` likho jo kam se kam ek lowercase, ek uppercase, ek digit aur "!@#$%&*" se ek symbol ki **guarantee** de (niyam poora hone tak banao). length < 4 ho to ValueError.' }, starter: 'import secrets\nimport string\n\nSYMBOLS = "!@#$%&*"\n\ndef make_password(length=12):\n    pass\n',
      test: c`import string
for n in [4, 8, 12, 20]:
    for _ in range(20):
        p = make_password(n)
        assert len(p) == n and any(ch.islower() for ch in p) and any(ch.isupper() for ch in p) and any(ch.isdigit() for ch in p) and any(ch in "!@#$%&*" for ch in p)
try:
    make_password(3); ok = False
except ValueError:
    ok = True
assert ok and make_password() != make_password()`, solution: 'import secrets\nimport string\n\nSYMBOLS = "!@#$%&*"\n\ndef make_password(length=12):\n    if length < 4:\n        raise ValueError("length must be at least 4")\n    alphabet = string.ascii_letters + string.digits + SYMBOLS\n    while True:\n        p = "".join(secrets.choice(alphabet) for _ in range(length))\n        if (any(c.islower() for c in p) and any(c.isupper() for c in p)\n                and any(c.isdigit() for c in p) and any(c in SYMBOLS for c in p)):\n            return p' } },
    { exercise: { task: { en: 'Password strength checker: `strength(password)` returns a score 0–5: +1 for length ≥ 8, +1 for length ≥ 12, +1 for mixing lower and upper case, +1 for a digit, +1 for a non-alphanumeric character; but return 0 if the lower-cased password is in the given `COMMON` set.', hi: 'Password strength checker: `strength(password)` 0–5 score lautaye: length ≥ 8 par +1, length ≥ 12 par +1, lower aur upper dono par +1, digit par +1, non-alphanumeric character par +1; par lowercase password diye `COMMON` set mein ho to 0.' }, starter: 'COMMON = {"password", "123456", "qwerty", "india@123", "admin"}\n\ndef strength(password):\n    pass\n',
      test: c`assert strength("Password") == 0 and strength("abc") == 0 and strength("abcdefgh") == 1 and strength("Abcdefgh1") == 3 and strength("Chai@2026Patna") == 5 and strength("India@123") == 0`, solution: 'COMMON = {"password", "123456", "qwerty", "india@123", "admin"}\n\ndef strength(password):\n    if password.lower() in COMMON:\n        return 0\n    score = 0\n    score += len(password) >= 8\n    score += len(password) >= 12\n    score += any(c.islower() for c in password) and any(c.isupper() for c in password)\n    score += any(c.isdigit() for c in password)\n    score += any(not c.isalnum() for c in password)\n    return int(score)' } },
    { exercise: { task: { en: 'Write `hash_password(password, salt=None, iterations=1000)` returning `"pbkdf2_sha256$<iterations>$<salt hex>$<hash hex>"` (16-byte random salt if none given, `hashlib.pbkdf2_hmac`), and `check_password(password, stored)` that reads the iterations and salt from the stored string and compares with `hmac.compare_digest`. (We use 1000 iterations so the exercise runs fast; real systems use 600,000+.)', hi: '`hash_password(password, salt=None, iterations=1000)` likho jo `"pbkdf2_sha256$<iterations>$<salt hex>$<hash hex>"` lautaye (salt na ho to 16-byte random, `hashlib.pbkdf2_hmac`), aur `check_password(password, stored)` jo rakhi string se iterations aur salt padh kar `hmac.compare_digest` se compare kare. (Exercise tez chale isliye 1000 iterations; asli systems 600,000+.)' }, starter: 'import hashlib\nimport hmac\nimport os\n\ndef hash_password(password, salt=None, iterations=1000):\n    pass\n\ndef check_password(password, stored):\n    pass\n',
      test: c`import hashlib
s = hash_password("Chai@2026")
algo, it, salt_hex, h = s.split("$")
assert algo == "pbkdf2_sha256" and it == "1000" and len(salt_hex) == 32 and h == hashlib.pbkdf2_hmac("sha256", b"Chai@2026", bytes.fromhex(salt_hex), 1000).hex()
assert check_password("Chai@2026", s) and not check_password("chai@2026", s) and hash_password("x") != hash_password("x")
s2 = hash_password("pw", iterations=2000)
assert s2.split("$")[1] == "2000" and check_password("pw", s2)`, solution: 'import hashlib\nimport hmac\nimport os\n\ndef hash_password(password, salt=None, iterations=1000):\n    salt = salt or os.urandom(16)\n    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, iterations)\n    return f"pbkdf2_sha256${iterations}${salt.hex()}${digest.hex()}"\n\ndef check_password(password, stored):\n    _, iterations, salt_hex, _ = stored.split("$")\n    again = hash_password(password, bytes.fromhex(salt_hex), int(iterations))\n    return hmac.compare_digest(again, stored)' } },
    { exercise: { task: { en: 'Login with lockout: write class `Auth` with `register(user, password)` (store only a salted hash using `hashlib.pbkdf2_hmac` with 1000 iterations) and `login(user, password)` returning "ok", "wrong password", "no such user" or "locked" (after 3 wrong attempts in a row the account is locked; a correct login resets the counter).', hi: 'Lockout ke saath login: class `Auth` likho jisme `register(user, password)` (sirf salted hash rakho, `hashlib.pbkdf2_hmac` 1000 iterations) aur `login(user, password)` "ok", "wrong password", "no such user" ya "locked" lautaye (lagaatar 3 galat koshishon ke baad account locked; sahi login counter reset karta hai).' }, starter: 'import hashlib\nimport hmac\nimport os\n\nclass Auth:\n    def __init__(self):\n        pass\n',
      test: c`a = Auth()
a.register("asha", "Chai@2026")
assert "Chai@2026" not in repr(vars(a))
assert a.login("ravi", "x") == "no such user" and a.login("asha", "Chai@2026") == "ok"
assert [a.login("asha", "bad") for _ in range(2)] == ["wrong password", "wrong password"] and a.login("asha", "Chai@2026") == "ok"
assert [a.login("asha", "bad") for _ in range(3)] == ["wrong password"] * 3 and a.login("asha", "Chai@2026") == "locked"`, solution: 'import hashlib\nimport hmac\nimport os\n\nclass Auth:\n    def __init__(self):\n        self.users = {}\n        self.failures = {}\n\n    def _hash(self, password, salt):\n        return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 1000)\n\n    def register(self, user, password):\n        salt = os.urandom(16)\n        self.users[user] = (salt, self._hash(password, salt))\n        self.failures[user] = 0\n\n    def login(self, user, password):\n        if user not in self.users:\n            return "no such user"\n        if self.failures[user] >= 3:\n            return "locked"\n        salt, stored = self.users[user]\n        if hmac.compare_digest(self._hash(password, salt), stored):\n            self.failures[user] = 0\n            return "ok"\n        self.failures[user] += 1\n        return "wrong password"' } },
    { exercise: { task: { en: 'Safe file access: `safe_path(base_dir, filename)` returns the resolved `Path` if it stays inside `base_dir`, otherwise raises `PermissionError` (protects against "../../" path traversal). Use `Path.resolve()` and `is_relative_to`.', hi: 'Surakshit file access: `safe_path(base_dir, filename)` resolved `Path` lautaye agar wo `base_dir` ke andar rahe, warna `PermissionError` raise kare ("../../" path traversal se bachav). `Path.resolve()` aur `is_relative_to` use karo.' }, starter: 'from pathlib import Path\n\ndef safe_path(base_dir, filename):\n    pass\n',
      test: c`from pathlib import Path
Path("uploads").mkdir(exist_ok=True)
assert safe_path("uploads", "photo.jpg") == (Path("uploads") / "photo.jpg").resolve() and safe_path("uploads", "a/b.txt").name == "b.txt"
for bad in ["../secret.txt", "../../etc/passwd", "/etc/passwd"]:
    try:
        safe_path("uploads", bad); ok = False
    except PermissionError:
        ok = True
    assert ok, bad`, solution: 'from pathlib import Path\n\ndef safe_path(base_dir, filename):\n    base = Path(base_dir).resolve()\n    target = (base / filename).resolve()\n    if not target.is_relative_to(base):\n        raise PermissionError(f"{filename} is outside {base_dir}")\n    return target' } },
    { exercise: { task: { en: 'Replace `eval`: `parse_value(text)` must turn user text like "42", "3.5", "[1, 2]", "{\'a\': 1}", "True" into Python values **safely** with `ast.literal_eval`, and raise ValueError for anything else (like `__import__("os")`).', hi: '`eval` hatao: `parse_value(text)` "42", "3.5", "[1, 2]", "{\'a\': 1}", "True" jaise user text ko `ast.literal_eval` se **surakshit** Python values banaye, aur baaki sab (jaise `__import__("os")`) par ValueError raise kare.' }, starter: 'import ast\n\ndef parse_value(text):\n    return eval(text)\n',
      test: c`import linecache
assert "eval(text)" not in "".join(l for l in linecache.getlines("main.py") if "literal_eval" not in l)
assert parse_value("42") == 42 and parse_value("3.5") == 3.5 and parse_value("[1, 2]") == [1, 2] and parse_value("{'a': 1}") == {"a": 1} and parse_value("True") is True
for bad in ['__import__("os")', "open('x')", "1 +", "name"]:
    try:
        parse_value(bad); ok = False
    except ValueError:
        ok = True
    assert ok, bad`, solution: 'import ast\n\ndef parse_value(text):\n    try:\n        return ast.literal_eval(text)\n    except (ValueError, SyntaxError) as e:\n        raise ValueError(f"not a plain value: {text!r}") from e' } },
    { exercise: { task: { en: 'Mask sensitive data before logging: `mask(text)` hides all but the last 4 digits of any 12-digit Aadhaar-style number (written as 12 digits or 3 groups of 4 separated by spaces) and of any 10-digit phone number, using `re.sub`. Example: "Aadhaar 1234 5678 9012, phone 9876543210" → "Aadhaar XXXX XXXX 9012, phone XXXXXX3210".', hi: 'Log karne se pehle sensitive data chhupao: `mask(text)` `re.sub` se kisi bhi 12-digit Aadhaar jaise number (12 digits ya space se alag 4-4 ke 3 group) aur kisi bhi 10-digit phone number ke aakhri 4 digits chhod kar sab chhupaye. Example: "Aadhaar 1234 5678 9012, phone 9876543210" → "Aadhaar XXXX XXXX 9012, phone XXXXXX3210".' }, starter: 'import re\n\ndef mask(text):\n    pass\n',
      test: c`assert mask("Aadhaar 1234 5678 9012, phone 9876543210") == "Aadhaar XXXX XXXX 9012, phone XXXXXX3210"
assert mask("id 123456789012") == "id XXXXXXXX9012" and mask("order 12345") == "order 12345"`, solution: 'import re\n\ndef mask(text):\n    text = re.sub(r"\\b\\d{4} \\d{4} (\\d{4})\\b", r"XXXX XXXX \\1", text)\n    text = re.sub(r"\\b\\d{8}(\\d{4})\\b", r"XXXXXXXX\\1", text)\n    text = re.sub(r"\\b\\d{6}(\\d{4})\\b", r"XXXXXX\\1", text)\n    return text' } },
  ],
};
