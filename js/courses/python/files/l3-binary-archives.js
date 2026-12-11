// Python › Files › 3. Bytes, pickle, shelve, base64, struct, array, zip and gzip. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'binary-data-archives',
  title: { en: 'Bytes and saving Python objects: pickle, base64, struct, array, zip and gzip', hi: 'Bytes aur Python objects save karna: pickle, base64, struct, array, zip aur gzip' },
  blocks: [
    { en: `Text files and CSV/JSON (previous lessons) cover most needs. This lesson is about everything else: **raw bytes**, saving **any Python object**, packing numbers into compact **binary** formats, and **compressing** files.

| Tool | What it does | Typical use |
|---|---|---|
| \`bytes\` / \`bytearray\` | immutable / mutable sequences of numbers 0–255 | network data, images, encryption, file headers |
| \`str.encode\` / \`bytes.decode\` | text ↔ bytes using an encoding (UTF-8) | sending text over a network, writing binary files |
| \`pickle\` | turns (almost) any Python object into bytes and back | caching results, saving ML models, sending objects between processes |
| \`shelve\` | a dict saved on disk (keys are strings, values are pickled) | simple persistent caches |
| \`base64\` | bytes → safe ASCII text and back | images in HTML/JSON, email attachments, HTTP Basic auth, tokens |
| \`struct\` | numbers ↔ fixed-size bytes (C layout) | binary file formats, sensors, network protocols |
| \`array\` | compact list of one numeric type | big lists of numbers with less memory (NumPy is the bigger version) |
| \`zipfile\` | create and read .zip archives | backups, downloads, Office files (.docx/.xlsx are zips!) |
| \`gzip\` | compress a single stream (.gz) | logs, datasets, web responses |
| \`os.stat\`, \`tempfile\` | file size and dates; temporary files | checking files, safe scratch files |

**Security warning:** \`pickle.load\` can run code hidden in the file. **Never unpickle data from someone you don't trust** (downloads, user uploads). For data exchange use JSON.`,
      hi: `Text files aur CSV/JSON (pichhle lessons) zyaadatar zarooratein poori karte hain. Ye lesson baaki sab ke baare mein hai: **kachche bytes**, **koi bhi Python object** save karna, numbers ko chhote **binary** formats mein pack karna, aur files **compress** karna.

| Tool | Kya karta hai | Aam use |
|---|---|---|
| \`bytes\` / \`bytearray\` | 0–255 numbers ke na-badalne / badalne wale sequences | network data, images, encryption, file headers |
| \`str.encode\` / \`bytes.decode\` | encoding (UTF-8) se text ↔ bytes | network par text bhejna, binary files likhna |
| \`pickle\` | (lagbhag) koi bhi Python object bytes mein aur wapas | results cache karna, ML models save karna, processes ke beech objects bhejna |
| \`shelve\` | disk par save hua dict (keys strings, values pickled) | saadhe permanent caches |
| \`base64\` | bytes → surakshit ASCII text aur wapas | HTML/JSON mein images, email attachments, HTTP Basic auth, tokens |
| \`struct\` | numbers ↔ fixed-size bytes (C layout) | binary file formats, sensors, network protocols |
| \`array\` | ek numeric type ki chhoti (compact) list | kam memory mein numbers ki badi lists (NumPy bada roop hai) |
| \`zipfile\` | .zip archives banana aur padhna | backups, downloads, Office files (.docx/.xlsx zip hi hain!) |
| \`gzip\` | ek stream compress (.gz) | logs, datasets, web responses |
| \`os.stat\`, \`tempfile\` | file size aur dates; temporary files | files jaanchna, surakshit scratch files |

**Security chetaavni:** \`pickle.load\` file mein chhupa code chala sakta hai. **Jis par bharosa nahi uska data kabhi unpickle mat karo** (downloads, user uploads). Data aadan-pradaan ke liye JSON use karo.` },

    { h: { en: 'bytes, bytearray and encodings', hi: 'bytes, bytearray aur encodings' } },
    { title: { en: 'Text is not bytes', hi: 'Text bytes nahi hai' },
      code: c`data = "नमस्ते Hi"
b = data.encode("utf-8")
print(len(data), len(b), b[:6], b.decode("utf-8"))

raw = bytes([72, 105, 33])
print(raw, raw[0], list(raw), raw.hex(), bytes.fromhex("48 69 21"))

buf = bytearray(b"hello")
buf[0] = ord("H")
buf.extend(b"!!")
print(buf, bytes(buf), b"ab" * 2, b"a,b".split(b","))

print("€".encode("utf-8"), "café".encode("ascii", errors="replace"))

with open("hello.bin", "wb") as f:
    f.write(b)
with open("hello.bin", "rb") as f:
    print(f.read() == b)` },
    { how: { en: `- **Lines 1–3** the string has 9 characters, but UTF-8 needs **3 bytes** for each Devanagari letter → 9 21; the first 6 bytes are \`b'\\xe0\\xa4\\xa8\\xe0\\xa4\\xae'\` (two letters); decoding gives the text back.
- **Line 5** \`bytes\` from numbers 0–255; printed bytes show ASCII letters where possible → b'Hi!'; indexing gives an **int** → 72; \`.hex()\` → 486921 and \`fromhex\` reverses it.
- **Lines 8–11** \`bytes\` can't change, \`bytearray\` can: set a byte, extend → bytearray(b'Hello!!'). bytes support most string methods (\`split\`, \`replace\`, \`*\`), but only with other bytes.
- **Line 13** the euro sign is 3 bytes in UTF-8; ASCII can't encode é, so \`errors="replace"\` puts ? → b'caf?'. (Other options: "ignore", "strict" which raises UnicodeEncodeError.)
- **Lines 15–18** open with **\`"wb"\`/\`"rb"\`** for binary files: no encoding, no newline translation → True.`,
      hi: `- **Line 1–3** string mein 9 characters, par UTF-8 ko har Devanagari akshar ke liye **3 bytes** chahiye → 9 21; pehle 6 bytes \`b'\\xe0\\xa4\\xa8\\xe0\\xa4\\xae'\` (do akshar); decode se text wapas.
- **Line 5** 0–255 numbers se \`bytes\`; print hone par jahan ho sake ASCII letters → b'Hi!'; indexing **int** deta hai → 72; \`.hex()\` → 486921 aur \`fromhex\` ulta.
- **Line 8–11** \`bytes\` badal nahi sakte, \`bytearray\` badal sakta hai: byte set karo, extend → bytearray(b'Hello!!'). bytes zyaadatar string methods (\`split\`, \`replace\`, \`*\`) support karte hain, par sirf doosre bytes ke saath.
- **Line 13** euro sign UTF-8 mein 3 bytes; ASCII é encode nahi kar sakta, isliye \`errors="replace"\` ? lagata hai → b'caf?'. (Aur options: "ignore", "strict" jo UnicodeEncodeError deta hai.)
- **Line 15–18** binary files ke liye **\`"wb"\`/\`"rb"\`** se kholo: na encoding, na newline badlaav → True.` } },

    { h: { en: 'pickle and shelve: saving Python objects', hi: 'pickle aur shelve: Python objects save karna' } },
    { title: { en: 'Save any object and load it back', hi: 'Koi bhi object save karke wapas load karo' },
      code: c`import pickle

scores = {"Asha": [88, 92], "Ravi": [75], "meta": {"term": 2, "tags": {"science", "maths"}}}
with open("scores.pkl", "wb") as f:
    pickle.dump(scores, f)
with open("scores.pkl", "rb") as f:
    back = pickle.load(f)
print(back == scores, type(back["meta"]["tags"]).__name__)

blob = pickle.dumps([1, 2, 3])
print(type(blob).__name__, pickle.loads(blob))

from datetime import date
from fractions import Fraction

things = [date(2025, 8, 15), Fraction(2, 3), (1, "a"), None, b"raw"]
print(pickle.loads(pickle.dumps(things)) == things, len(pickle.dumps(things)) > 0)` },
    { how: { en: `- **Lines 3–8** \`dump\` writes the object to a binary file, \`load\` rebuilds it, including types JSON can't store (sets, tuples, your own classes) → True set.
- **Lines 10–11** \`dumps\`/\`loads\` (with s) work with bytes in memory instead of files → bytes [1, 2, 3].
- **Lines 13–17** dates, fractions, tuples, None, bytes all survive the round trip → True True. Objects of **your own classes** pickle too: Python saves the attributes plus the class's module and **name**, so the class must be importable (defined in a .py module) when loading.
- Real uses: scikit-learn models are saved with pickle or \`joblib\` (the end-to-end project lesson did this), multiprocessing sends work to other processes by pickling it, and caching expensive results between runs.
- Limits: not every object pickles (open files, sockets, lambdas); files are Python-only and can break between library versions; and the **security** warning above.`,
      hi: `- **Line 3–8** \`dump\` object ko binary file mein likhta hai, \`load\` use dobara banata hai, wo types bhi jo JSON nahi rakh sakta (sets, tuples, aapki classes) → True set.
- **Line 10–11** \`dumps\`/\`loads\` (s ke saath) files ki jagah memory mein bytes se kaam karte hain → bytes [1, 2, 3].
- **Line 13–17** dates, fractions, tuples, None, bytes sab round trip mein bach jaate hain → True True. **Aapki apni classes** ke objects bhi pickle hote hain: Python attributes ke saath class ka module aur **naam** save karta hai, isliye load karte waqt class import laayak (.py module mein bani) honi chahiye.
- Asli use: scikit-learn models pickle ya \`joblib\` se save hote hain (end-to-end project lesson ne yahi kiya), multiprocessing kaam ko pickle karke doosre processes ko bhejta hai, aur runs ke beech mehnga result cache karna.
- Seemayein: har object pickle nahi hota (khuli files, sockets, lambdas); files sirf Python ki aur library versions ke beech toot sakti hain; aur upar wali **security** chetaavni.` } },
    { run: false, title: { en: 'shelve: a dictionary that lives on disk (on your computer)', hi: 'shelve: disk par rehne wala dictionary (apne computer par)' },
      code: c`import shelve

with shelve.open("cache") as db:            # creates cache.db (or cache.dat/.dir) files
    db["user:1"] = {"name": "Asha", "visits": 3}
    db["user:2"] = {"name": "Ravi", "visits": 1}

with shelve.open("cache") as db:            # later, even after restarting Python
    print(sorted(db.keys()), db["user:1"]["visits"])    # ['user:1', 'user:2'] 3
    user = db["user:2"]
    user["visits"] += 1
    db["user:2"] = user                     # write back: changing the copy alone isn't saved` },
    { how: { en: `\`shelve\` gives you a dict whose keys are strings and whose values are pickled into a small database file. It's handy for scripts that need to remember things between runs (a download cache, a bot's settings). Note line 11: you get a **copy** when you read a value, so assign it back after changing it (or open with \`writeback=True\`). For anything bigger or shared between programs, use **SQLite** (next lesson).`,
      hi: `\`shelve\` aisa dict deta hai jiski keys strings hain aur values chhoti database file mein pickle hoti hain. Un scripts ke liye kaam ka jinhe runs ke beech cheezein yaad rakhni hain (download cache, bot settings). Line 11 dekho: value padhne par **copy** milti hai, isliye badalne ke baad wapas assign karo (ya \`writeback=True\` se kholo). Badi ya programs ke beech share hone wali cheezon ke liye **SQLite** (agla lesson) use karo.` } },

    { h: { en: 'base64, struct and array', hi: 'base64, struct aur array' } },
    { title: { en: 'Bytes as text, numbers as bytes', hi: 'Bytes text ki tarah, numbers bytes ki tarah' },
      code: c`import base64
import struct
import array

token = base64.b64encode(b"manish:secret123")
print(token, base64.b64decode(token))
print(base64.urlsafe_b64encode(b"\xfb\xff").decode(), len(base64.b64encode(bytes(30))))

packed = struct.pack("<iHf", 70000, 65535, 1.5)
print(len(packed), packed.hex(), struct.unpack("<iHf", packed), struct.calcsize("<iHf"))

a = array.array("i", [1, 2, 3])
a.append(4)
print(a, a.itemsize, len(a.tobytes()), sum(a))` },
    { how: { en: `- **Line 5** base64 turns any bytes into 64 safe characters (A–Z a–z 0–9 + /) → b'bWFuaXNoOnNlY3JldDEyMw=='. This is exactly what an HTTP "Basic" login header contains, which shows that **base64 is encoding, not encryption**: anyone can decode it (line 6).
- **Line 7** the URL-safe variant uses - and _ instead of + and / → -_8=. Output is about 4/3 the size: 30 bytes → 40 characters.
- **Line 9** \`struct.pack\` with a **format**: \`<\` little-endian, \`i\` 4-byte int, \`H\` 2-byte unsigned int, \`f\` 4-byte float → 10 bytes 70110100ffff0000c03f; \`unpack\` reads them back → (70000, 65535, 1.5). Binary formats like BMP/WAV headers, sensor packets and network protocols are read like this.
- **Lines 12–14** \`array("i", ...)\` stores ints as 4-byte C values (\`itemsize\`) instead of full Python objects: much less memory for millions of numbers → array('i', [1, 2, 3, 4]) 4 16 10. For maths on big arrays, NumPy is the better choice.`,
      hi: `- **Line 5** base64 kisi bhi bytes ko 64 surakshit characters (A–Z a–z 0–9 + /) mein badalta hai → b'bWFuaXNoOnNlY3JldDEyMw=='. HTTP "Basic" login header mein bilkul yahi hota hai, jo dikhata hai ki **base64 encoding hai, encryption nahi**: koi bhi decode kar sakta hai (line 6).
- **Line 7** URL-safe roop + aur / ki jagah - aur _ use karta hai → -_8=. Output lagbhag 4/3 size: 30 bytes → 40 characters.
- **Line 9** **format** ke saath \`struct.pack\`: \`<\` little-endian, \`i\` 4-byte int, \`H\` 2-byte unsigned int, \`f\` 4-byte float → 10 bytes 70110100ffff0000c03f; \`unpack\` wapas padhta hai → (70000, 65535, 1.5). BMP/WAV headers, sensor packets aur network protocols jaise binary formats aise padhe jaate hain.
- **Line 12–14** \`array("i", ...)\` ints ko poore Python objects ki jagah 4-byte C values (\`itemsize\`) mein rakhta hai: laakhon numbers ke liye bahut kam memory → array('i', [1, 2, 3, 4]) 4 16 10. Bade arrays par maths ke liye NumPy behtar.` } },

    { h: { en: 'zip and gzip archives', hi: 'zip aur gzip archives' } },
    { title: { en: 'Back up files into a zip, compress a log with gzip', hi: 'Files ka zip backup, gzip se log compress' },
      code: c`import gzip
import os
import zipfile
from pathlib import Path

Path("report.txt").write_text("sales,100\n" * 1000)
Path("notes.txt").write_text("hello zip\n")

with zipfile.ZipFile("backup.zip", "w", compression=zipfile.ZIP_DEFLATED) as z:
    z.write("report.txt")
    z.write("notes.txt", arcname="docs/notes.txt")
    z.writestr("readme.md", "# Backup\n")

with zipfile.ZipFile("backup.zip") as z:
    print(z.namelist())
    info = z.getinfo("report.txt")
    print(info.file_size, info.compress_size < info.file_size)
    print(z.read("docs/notes.txt").decode().strip())
    z.extractall("restored")
print(sorted(p.as_posix() for p in Path("restored").rglob("*") if p.is_file()))

with gzip.open("log.txt.gz", "wt", encoding="utf-8") as g:
    g.write("line\n" * 5000)
with gzip.open("log.txt.gz", "rt", encoding="utf-8") as g:
    print(sum(1 for _ in g), os.stat("log.txt.gz").st_size < 1000, os.access("log.txt.gz", os.R_OK))` },
    { how: { en: `- **Lines 9–12** open a zip for writing (\`"w"\`; \`"a"\` appends). \`ZIP_DEFLATED\` actually compresses (the default only stores). \`write\` adds a file; \`arcname\` sets its path **inside** the zip; \`writestr\` adds text without a file on disk.
- **Line 15** → ['report.txt', 'docs/notes.txt', 'readme.md'].
- **Lines 16–17** \`getinfo\` gives sizes: 10000 bytes of repeated text shrink a lot → 10000 True.
- **Line 18** read one member as bytes without extracting → hello zip.
- **Lines 19–20** \`extractall\` recreates the folders → ['restored/docs/notes.txt', 'restored/readme.md', 'restored/report.txt']. (Only extract zips you trust: a crafted zip can try to write outside the folder.)
- **Lines 22–25** \`gzip.open\` works like \`open\` but compresses: \`"wt"\`/\`"rt"\` for text, \`"wb"\`/\`"rb"\` for bytes. pandas reads \`.csv.gz\` directly. \`os.stat\` gives the size (and times like \`st_mtime\`); \`os.access\` checks permissions → 5000 True True.`,
      hi: `- **Line 9–12** zip likhne ke liye kholo (\`"w"\`; \`"a"\` jodta hai). \`ZIP_DEFLATED\` sach mein compress karta hai (default sirf rakhta hai). \`write\` file jodta hai; \`arcname\` zip ke **andar** uska path; \`writestr\` disk ki file ke bina text jodta hai.
- **Line 15** → ['report.txt', 'docs/notes.txt', 'readme.md'].
- **Line 16–17** \`getinfo\` sizes deta hai: dohraaye text ke 10000 bytes bahut chhote hote hain → 10000 True.
- **Line 18** bina nikaale ek member bytes mein padho → hello zip.
- **Line 19–20** \`extractall\` folders dobara banata hai → ['restored/docs/notes.txt', 'restored/readme.md', 'restored/report.txt']. (Sirf bharose wale zips nikaalo: bana-bana zip folder ke bahar likhne ki koshish kar sakta hai.)
- **Line 22–25** \`gzip.open\` \`open\` jaisa par compress karta hai: text ke liye \`"wt"\`/\`"rt"\`, bytes ke liye \`"wb"\`/\`"rb"\`. pandas \`.csv.gz\` seedha padhta hai. \`os.stat\` size deta hai (aur \`st_mtime\` jaise samay); \`os.access\` permissions jaanchta hai → 5000 True True.` } },
    { tip: { en: `**Temporary files:** \`tempfile.NamedTemporaryFile("w+", suffix=".csv", delete=False)\` gives a real file with a unique name in the system's temp folder (\`tmp.name\`), perfect for tests and intermediate results; \`tempfile.TemporaryDirectory()\` gives a whole folder that disappears after the \`with\`. Never invent your own "temp.txt" names: two programs could clash.`,
      hi: `**Temporary files:** \`tempfile.NamedTemporaryFile("w+", suffix=".csv", delete=False)\` system ke temp folder mein anokhe naam ki asli file deta hai (\`tmp.name\`), tests aur beech ke results ke liye badhiya; \`tempfile.TemporaryDirectory()\` poora folder deta hai jo \`with\` ke baad gayab. Khud "temp.txt" jaise naam mat banao: do programs takra sakte hain.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'print(len("é"), len("é".encode("utf-8")), b"AB"[1])', answer: '1 2 66', out: true, why: { en: 'é is 2 UTF-8 bytes; indexing bytes gives an int.', hi: 'é UTF-8 mein 2 bytes; bytes ki indexing int deti hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import base64\nprint(base64.b64decode("SGk=").decode())', answer: 'Hi', out: true, why: { en: 'Anyone can decode base64.', hi: 'Base64 koi bhi decode kar sakta hai.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import struct\nprint(struct.calcsize("<hhI"), struct.unpack("<h", b"\\x01\\x00")[0])', answer: '8 1', out: true, why: { en: 'h = 2 bytes, I = 4; little-endian 01 00 is 1.', hi: 'h = 2 bytes, I = 4; little-endian 01 00 = 1.' } },
      { q: { en: 'A website lets users upload a .pkl file that your server loads with pickle. Is that safe?', hi: 'Website users ko .pkl file upload karne deti hai jise server pickle se load karta hai. Kya ye surakshit hai?' }, options: [{ en: 'No, unpickling can run attacker code', hi: 'Nahi, unpickle karne se hamlavar ka code chal sakta hai' }, { en: 'Yes, pickle only stores data', hi: 'Haan, pickle sirf data rakhta hai' }], answer: 0, why: { en: 'Use JSON for untrusted data.', hi: 'Anjaan data ke liye JSON.' } },
      { q: { en: 'Which mode writes compressed text with gzip.open?', hi: 'gzip.open mein compressed text likhne ka mode?' }, options: ['"wt"', '"w"', '"wb"', '"a"'], answer: 0, why: { en: 'Plain "w" means binary for gzip.open.', hi: 'gzip.open ke liye saadha "w" binary hai.' } },
    ] },

    { h: { en: 'Practice: write the code', hi: 'Practice: code likho' } },
    { exercise: { task: { en: 'Write `byte_report(text)` returning `(characters, utf8_bytes, ascii_only)` where ascii_only is True if every character fits in one byte (use `.isascii()` or compare the lengths).', hi: '`byte_report(text)` likho jo `(characters, utf8_bytes, ascii_only)` lautaye jahan ascii_only True ho agar har character ek byte mein aaye (`.isascii()` ya lambaiyon ki tulna).' }, starter: 'def byte_report(text):\n    pass\n',
      test: c`assert byte_report("Hello") == (5, 5, True) and byte_report("नमस्ते") == (6, 18, False) and byte_report("₹100") == (4, 6, False) and byte_report("") == (0, 0, True)`, solution: 'def byte_report(text):\n    data = text.encode("utf-8")\n    return len(text), len(data), len(data) == len(text)' } },
    { exercise: { task: { en: 'Write `safe_decode(data)` that decodes bytes as UTF-8, and if that fails, decodes as "latin-1" instead (which never fails). Return the text.', hi: '`safe_decode(data)` likho jo bytes ko UTF-8 se decode kare, aur fail ho to "latin-1" se (jo kabhi fail nahi hota). Text lautao.' }, starter: 'def safe_decode(data):\n    pass\n',
      test: c`assert safe_decode("café".encode("utf-8")) == "café" and safe_decode(b"caf\xe9") == "café" and safe_decode(b"ok") == "ok"`, solution: 'def safe_decode(data):\n    try:\n        return data.decode("utf-8")\n    except UnicodeDecodeError:\n        return data.decode("latin-1")' } },
    { exercise: { task: { en: 'A tiny XOR "cipher" (just to practise bytes, not real security): write `xor_bytes(data, key)` returning `bytes` where each byte is XOR-ed with the key bytes repeated. Applying it twice gives the original.', hi: 'Chhota XOR "cipher" (sirf bytes practice ke liye, asli security nahi): `xor_bytes(data, key)` likho jo `bytes` lautaye jahan har byte dohraaye key bytes se XOR ho. Do baar lagane par asli wapas.' }, starter: 'def xor_bytes(data, key):\n    pass\n',
      test: c`enc = xor_bytes(b"hello world", b"key")
assert isinstance(enc, bytes) and enc != b"hello world" and xor_bytes(enc, b"key") == b"hello world"
assert xor_bytes(b"\x00\x01", b"\xff") == b"\xff\xfe"`, solution: 'def xor_bytes(data, key):\n    return bytes(b ^ key[i % len(key)] for i, b in enumerate(data))' } },
    { exercise: { task: { en: 'Write `to_hex_dump(data)` returning the bytes as two-digit lowercase hex values separated by spaces (b"Hi!" → "48 69 21"), and `from_hex_dump(text)` doing the reverse.', hi: '`to_hex_dump(data)` likho jo bytes ko spaces se alag do-digit lowercase hex values mein lautaye (b"Hi!" → "48 69 21"), aur `from_hex_dump(text)` jo ulta kare.' }, starter: 'def to_hex_dump(data):\n    pass\n\ndef from_hex_dump(text):\n    pass\n',
      test: c`assert to_hex_dump(b"Hi!") == "48 69 21" and to_hex_dump(bytes([0, 255, 16])) == "00 ff 10" and from_hex_dump("48 69 21") == b"Hi!" and from_hex_dump("") == b""`, solution: 'def to_hex_dump(data):\n    return " ".join(f"{b:02x}" for b in data)\n\ndef from_hex_dump(text):\n    return bytes.fromhex(text)' } },
    { exercise: { task: { en: 'Write `save_obj(obj, path)` and `load_obj(path)` using pickle with binary files and `with`.', hi: 'Binary files aur `with` ke saath pickle se `save_obj(obj, path)` aur `load_obj(path)` likho.' }, starter: 'import pickle\n\ndef save_obj(obj, path):\n    pass\n\ndef load_obj(path):\n    pass\n',
      test: c`import os
data = {"marks": (90, 85), "tags": {"a", "b"}, "nested": [1, [2, 3]]}
save_obj(data, "t.pkl")
assert os.path.getsize("t.pkl") > 0 and load_obj("t.pkl") == data and type(load_obj("t.pkl")["marks"]) is tuple`, solution: 'import pickle\n\ndef save_obj(obj, path):\n    with open(path, "wb") as f:\n        pickle.dump(obj, f)\n\ndef load_obj(path):\n    with open(path, "rb") as f:\n        return pickle.load(f)' } },
    { exercise: { task: { en: 'Disk cache decorator: write `cached(path)` returning a decorator. The decorated function stores results in a dict saved with pickle at `path`, keyed by the arguments tuple; on each call it loads the dict (if the file exists), returns a stored result if present, otherwise computes, saves and returns it.', hi: 'Disk cache decorator: `cached(path)` likho jo decorator lautaye. Decorated function results ko `path` par pickle se save hue dict mein arguments tuple ki key se rakhe; har call par dict load kare (file ho to), rakha result ho to lautaye, warna nikaal kar, save karke lautaye.' }, starter: 'import os\nimport pickle\n\ndef cached(path):\n    pass\n',
      test: c`import os
if os.path.exists("c.pkl"): os.remove("c.pkl")
calls = []
@cached("c.pkl")
def slow_square(n):
    calls.append(n); return n * n
assert slow_square(4) == 16 and slow_square(4) == 16 and slow_square(5) == 25 and calls == [4, 5]
@cached("c.pkl")
def slow_square2(n):
    calls.append(-n); return n * n
assert slow_square2(4) == 16 and calls == [4, 5]`, solution: 'import os\nimport pickle\n\ndef cached(path):\n    def decorator(func):\n        def wrapper(*args):\n            store = {}\n            if os.path.exists(path):\n                with open(path, "rb") as f:\n                    store = pickle.load(f)\n            if args not in store:\n                store[args] = func(*args)\n                with open(path, "wb") as f:\n                    pickle.dump(store, f)\n            return store[args]\n        return wrapper\n    return decorator' } },
    { exercise: { task: { en: 'Write `basic_auth_header(user, password)` returning the HTTP header value `"Basic <base64 of user:password>"`, and `parse_basic_auth(value)` returning `(user, password)`.', hi: '`basic_auth_header(user, password)` likho jo HTTP header value `"Basic <user:password ka base64>"` lautaye, aur `parse_basic_auth(value)` jo `(user, password)` lautaye.' }, starter: 'import base64\n\ndef basic_auth_header(user, password):\n    pass\n\ndef parse_basic_auth(value):\n    pass\n',
      test: c`assert basic_auth_header("manish", "secret123") == "Basic bWFuaXNoOnNlY3JldDEyMw=="
assert parse_basic_auth("Basic bWFuaXNoOnNlY3JldDEyMw==") == ("manish", "secret123") and parse_basic_auth(basic_auth_header("a", "b:c")) == ("a", "b:c")`, solution: 'import base64\n\ndef basic_auth_header(user, password):\n    token = base64.b64encode(f"{user}:{password}".encode()).decode()\n    return f"Basic {token}"\n\ndef parse_basic_auth(value):\n    text = base64.b64decode(value.split(" ", 1)[1]).decode()\n    user, password = text.split(":", 1)\n    return user, password' } },
    { exercise: { task: { en: 'Images in HTML: write `data_url(data, mime)` returning `"data:<mime>;base64,<base64 text>"` for some bytes (e.g. `data_url(b"GIF89a", "image/gif")`).', hi: 'HTML mein images: kuch bytes ke liye `data_url(data, mime)` likho jo `"data:<mime>;base64,<base64 text>"` lautaye (jaise `data_url(b"GIF89a", "image/gif")`).' }, starter: 'import base64\n\ndef data_url(data, mime):\n    pass\n',
      test: c`assert data_url(b"GIF89a", "image/gif") == "data:image/gif;base64,R0lGODlh" and data_url(b"", "text/plain") == "data:text/plain;base64,"`, solution: 'import base64\n\ndef data_url(data, mime):\n    return f"data:{mime};base64,{base64.b64encode(data).decode()}"' } },
    { exercise: { task: { en: 'A sensor sends packets of 7 bytes, little-endian: 2-byte unsigned sensor id, 4-byte float temperature, 1-byte unsigned battery %. Write `make_packet(sid, temp, battery)` and `read_packet(data)` → `(sid, round(temp, 2), battery)` with `struct`.', hi: 'Sensor 7 bytes ke packets bhejta hai, little-endian: 2-byte unsigned sensor id, 4-byte float temperature, 1-byte unsigned battery %. `struct` se `make_packet(sid, temp, battery)` aur `read_packet(data)` → `(sid, round(temp, 2), battery)` likho.' }, starter: 'import struct\n\nFMT = "<HfB"\n\ndef make_packet(sid, temp, battery):\n    pass\n\ndef read_packet(data):\n    pass\n',
      test: c`p = make_packet(513, 23.75, 87)
assert len(p) == 7 and p[:2] == b"\x01\x02" and read_packet(p) == (513, 23.75, 87) and read_packet(make_packet(1, -4.1, 0)) == (1, -4.1, 0)`, solution: 'import struct\n\nFMT = "<HfB"\n\ndef make_packet(sid, temp, battery):\n    return struct.pack(FMT, sid, temp, battery)\n\ndef read_packet(data):\n    sid, temp, battery = struct.unpack(FMT, data)\n    return sid, round(temp, 2), battery' } },
    { exercise: { task: { en: 'Read a binary file header: a PNG image starts with 8 signature bytes `b"\\x89PNG\\r\\n\\x1a\\n"`, then 4 bytes (length), 4 bytes `b"IHDR"`, then width and height as **big-endian** 4-byte unsigned ints. Write `png_size(data)` returning `(width, height)` or None if the signature is wrong.', hi: 'Binary file header padho: PNG image 8 signature bytes `b"\\x89PNG\\r\\n\\x1a\\n"` se shuru hoti hai, phir 4 bytes (length), 4 bytes `b"IHDR"`, phir width aur height **big-endian** 4-byte unsigned ints. `png_size(data)` likho jo `(width, height)` lautaye ya signature galat ho to None.' }, starter: 'import struct\n\ndef png_size(data):\n    pass\n',
      test: c`import struct
header = b"\x89PNG\r\n\x1a\n" + struct.pack(">I", 13) + b"IHDR" + struct.pack(">II", 640, 480) + b"\x08\x02\x00\x00\x00"
assert png_size(header) == (640, 480) and png_size(b"GIF89a" + bytes(30)) is None`, solution: 'import struct\n\nSIGNATURE = b"\\x89PNG\\r\\n\\x1a\\n"\n\ndef png_size(data):\n    if data[:8] != SIGNATURE:\n        return None\n    return struct.unpack(">II", data[16:24])' } },
    { exercise: { task: { en: 'Write `int_array_bytes(numbers)` returning `(array_bytes, list_estimate)` where array_bytes is the size of `array("i", numbers).tobytes()` and list_estimate is `len(numbers) * 28` (the approximate size of a small Python int object). It shows how much memory compact arrays save.', hi: '`int_array_bytes(numbers)` likho jo `(array_bytes, list_estimate)` lautaye jahan array_bytes `array("i", numbers).tobytes()` ka size ho aur list_estimate `len(numbers) * 28` (chhote Python int object ka lagbhag size). Ye dikhata hai compact arrays kitni memory bachate hain.' }, starter: 'import array\n\ndef int_array_bytes(numbers):\n    pass\n',
      test: c`assert int_array_bytes(list(range(1000))) == (4000, 28000) and int_array_bytes([]) == (0, 0)`, solution: 'import array\n\ndef int_array_bytes(numbers):\n    return len(array.array("i", numbers).tobytes()), len(numbers) * 28' } },
    { exercise: { task: { en: 'Write `backup(files, zip_path)` that creates a compressed zip (ZIP_DEFLATED) containing the given file paths, each stored under `"backup/<file name>"`, and returns the sorted list of names inside the zip.', hi: '`backup(files, zip_path)` likho jo diye file paths wala compressed zip (ZIP_DEFLATED) banaye, har file `"backup/<file name>"` ke neeche, aur zip ke andar ke naamon ki sorted list lautaye.' }, starter: 'import zipfile\nfrom pathlib import Path\n\ndef backup(files, zip_path):\n    pass\n',
      test: c`import zipfile
from pathlib import Path
Path("a.txt").write_text("A" * 500); Path("b.csv").write_text("x,y\n1,2\n")
assert backup(["a.txt", "b.csv"], "bk.zip") == ["backup/a.txt", "backup/b.csv"]
with zipfile.ZipFile("bk.zip") as z:
    assert z.read("backup/a.txt") == b"A" * 500 and z.getinfo("backup/a.txt").compress_type == zipfile.ZIP_DEFLATED`, solution: 'import zipfile\nfrom pathlib import Path\n\ndef backup(files, zip_path):\n    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as z:\n        for f in files:\n            z.write(f, arcname=f"backup/{Path(f).name}")\n    with zipfile.ZipFile(zip_path) as z:\n        return sorted(z.namelist())' } },
    { exercise: { task: { en: 'Write `zip_summary(zip_path)` returning a dict name → `(file_size, compress_size)` for every member, and `biggest(zip_path)` returning the name of the largest uncompressed member.', hi: '`zip_summary(zip_path)` likho jo har member ke liye dict name → `(file_size, compress_size)` lautaye, aur `biggest(zip_path)` jo sabse bade uncompressed member ka naam lautaye.' }, starter: 'import zipfile\n\ndef zip_summary(zip_path):\n    pass\n\ndef biggest(zip_path):\n    pass\n',
      test: c`import zipfile
with zipfile.ZipFile("s.zip", "w", compression=zipfile.ZIP_DEFLATED) as z:
    z.writestr("small.txt", "hi"); z.writestr("big.txt", "x" * 5000); z.writestr("mid.txt", "abc" * 100)
s = zip_summary("s.zip")
assert set(s) == {"small.txt", "big.txt", "mid.txt"} and s["big.txt"][0] == 5000 and s["big.txt"][1] < 5000 and s["small.txt"][0] == 2
assert biggest("s.zip") == "big.txt"`, solution: 'import zipfile\n\ndef zip_summary(zip_path):\n    with zipfile.ZipFile(zip_path) as z:\n        return {i.filename: (i.file_size, i.compress_size) for i in z.infolist()}\n\ndef biggest(zip_path):\n    summary = zip_summary(zip_path)\n    return max(summary, key=lambda name: summary[name][0])' } },
    { exercise: { task: { en: 'Logs: write `compress_file(src)` that writes `src + ".gz"` with gzip (binary copy) and returns the ratio compressed size / original size rounded to 3, and `count_errors(gz_path)` counting lines containing "ERROR" by reading the gzip file as text.', hi: 'Logs: `compress_file(src)` likho jo gzip se `src + ".gz"` likhe (binary copy) aur compressed size / original size ratio 3 round karke lautaye, aur `count_errors(gz_path)` jo gzip file ko text ki tarah padh kar "ERROR" wali lines gine.' }, starter: 'import gzip\nimport os\n\ndef compress_file(src):\n    pass\n\ndef count_errors(gz_path):\n    pass\n',
      test: c`import os
from pathlib import Path
Path("app.log").write_text(("INFO ok\n" * 9 + "ERROR fail\n") * 300)
r = compress_file("app.log")
assert os.path.exists("app.log.gz") and 0 < r < 0.1 and r == round(os.path.getsize("app.log.gz") / os.path.getsize("app.log"), 3)
assert count_errors("app.log.gz") == 300`, solution: 'import gzip\nimport os\n\ndef compress_file(src):\n    with open(src, "rb") as f_in, gzip.open(src + ".gz", "wb") as f_out:\n        f_out.write(f_in.read())\n    return round(os.path.getsize(src + ".gz") / os.path.getsize(src), 3)\n\ndef count_errors(gz_path):\n    with gzip.open(gz_path, "rt", encoding="utf-8") as f:\n        return sum("ERROR" in line for line in f)' } },
    { exercise: { task: { en: 'Write `file_info(path)` returning a dict with `"size"` (bytes, from `os.stat`), `"readable"` (`os.access` with `os.R_OK`), `"suffix"` (from pathlib, e.g. ".txt") and `"exists"`. For a missing file return `{"exists": False}`.', hi: '`file_info(path)` likho jo dict lautaye jisme `"size"` (bytes, `os.stat` se), `"readable"` (`os.R_OK` ke saath `os.access`), `"suffix"` (pathlib se, jaise ".txt") aur `"exists"` ho. Gayab file ke liye `{"exists": False}`.' }, starter: 'import os\nfrom pathlib import Path\n\ndef file_info(path):\n    pass\n',
      test: c`from pathlib import Path
Path("info.txt").write_text("12345")
assert file_info("info.txt") == {"exists": True, "size": 5, "readable": True, "suffix": ".txt"} and file_info("nope.csv") == {"exists": False}`, solution: 'import os\nfrom pathlib import Path\n\ndef file_info(path):\n    if not os.path.exists(path):\n        return {"exists": False}\n    return {"exists": True, "size": os.stat(path).st_size, "readable": os.access(path, os.R_OK), "suffix": Path(path).suffix}' } },
    { exercise: { task: { en: 'Write `roundtrip_temp(rows)` that writes the list of rows (lists of values) as CSV into a `tempfile.NamedTemporaryFile` (mode "w+", suffix ".csv", newline=""), seeks back to the start, reads it with `csv.reader`, and returns the rows read (as lists of strings).', hi: '`roundtrip_temp(rows)` likho jo rows ki list (values ki lists) ko `tempfile.NamedTemporaryFile` (mode "w+", suffix ".csv", newline="") mein CSV ki tarah likhe, shuru par wapas seek kare, `csv.reader` se padhe, aur padhi rows (strings ki lists) lautaye.' }, starter: 'import csv\nimport tempfile\n\ndef roundtrip_temp(rows):\n    pass\n',
      test: c`import linecache
assert "NamedTemporaryFile" in "".join(linecache.getlines("main.py"))
assert roundtrip_temp([["name", "marks"], ["Asha", 91], ["Ravi", 78]]) == [["name", "marks"], ["Asha", "91"], ["Ravi", "78"]]`, solution: 'import csv\nimport tempfile\n\ndef roundtrip_temp(rows):\n    with tempfile.NamedTemporaryFile("w+", suffix=".csv", newline="") as tmp:\n        csv.writer(tmp).writerows(rows)\n        tmp.seek(0)\n        return list(csv.reader(tmp))' } },
    { exercise: { task: { en: 'Compress in memory (e.g. before sending over a network): `pack(text)` returns `gzip.compress` of the UTF-8 bytes, and `unpack(data)` returns the text again with `gzip.decompress`. Also return from `ratio(text)` the compressed size / original size rounded to 3. (For sound files, the standard `wave` module reads and writes .wav the same way: frames of bytes.)', hi: 'Memory mein compress (jaise network par bhejne se pehle): `pack(text)` UTF-8 bytes ka `gzip.compress` lautaye, aur `unpack(data)` `gzip.decompress` se text wapas de. `ratio(text)` se compressed size / original size 3 round bhi lautao. (Sound files ke liye standard `wave` module .wav aise hi padhta-likhta hai: bytes ke frames.)' }, starter: 'import gzip\n\ndef pack(text):\n    pass\n\ndef unpack(data):\n    pass\n\ndef ratio(text):\n    pass\n',
      test: c`t = "नमस्ते Python " * 200
d = pack(t)
assert isinstance(d, bytes) and d[:2] == b"\x1f\x8b" and unpack(d) == t and ratio(t) < 0.05 and ratio(t) == round(len(d) / len(t.encode()), 3)`, solution: 'import gzip\n\ndef pack(text):\n    return gzip.compress(text.encode("utf-8"))\n\ndef unpack(data):\n    return gzip.decompress(data).decode("utf-8")\n\ndef ratio(text):\n    return round(len(pack(text)) / len(text.encode("utf-8")), 3)' } },
  ],
};
