export default {
  id: 'py-colours',
  title: { en: 'Python and colours: shades and contrast', hi: 'Python aur rang: shades aur contrast' },
  blocks: [
    { en: 'A hex colour is three numbers from 0 to 255 in base 16. `int("ff", 16)` is 255, `f"{255:02x}"` is `ff`. With this you can compute shades, and check whether a text can be read.', hi: 'Hex rang yaani 0 se 255 ke teen number, base 16 mein. `int("ff", 16)` 255 hai, `f"{255:02x}"` `ff` hai. Isse shades nikalo aur jaancho ki text padha jaayega ya nahi.' },
    { title: { en: 'Mix a colour with white', hi: 'Rang mein safed milao' }, code: `def parts(colour):
    return [int(colour[i:i + 2], 16) for i in (1, 3, 5)]

def mix(a, b, share):
    pairs = zip(parts(a), parts(b))
    return "#" + "".join(f"{round(x + (y - x) * share):02x}" for x, y in pairs)

for step in range(5):
    print(mix("#2952cc", "#ffffff", step / 5))`, lang: 'python' },
    { how: { en: '`parts` cuts `#2952cc` into 41, 82, 204. `mix` goes a share of the way from one number to the other.', hi: '`parts` `#2952cc` ko 41, 82, 204 mein kaat-ta hai. `mix` ek number se doosre ki taraf hissa bhar jaata hai.' } },
    { exercise: { task: { en: 'Write `parts(colour)` that also understands the short form: `#fc0` is `#ffcc00`.', hi: '`parts(colour)` likho jo chhota roop bhi samjhe: `#fc0` yaani `#ffcc00`.' }, lang: 'python', starter: `def parts(colour):
    pass`, test: `assert parts("#2952cc") == [41, 82, 204], "#2952cc is 41, 82, 204."
assert parts("#fc0") == [255, 204, 0], "#fc0 is #ffcc00: 255, 204, 0."
assert parts("#000") == [0, 0, 0]`, solution: `def parts(colour):
    digits = colour[1:]
    if len(digits) == 3:
        digits = "".join(d * 2 for d in digits)
    return [int(digits[i:i + 2], 16) for i in (0, 2, 4)]` } },
    { exercise: { task: { en: '**Contrast.** For each part `c = value / 255`; if `c <= 0.04045` take `c / 12.92`, otherwise `((c + 0.055) / 1.055) ** 2.4`. The light of a colour is `0.2126 r + 0.7152 g + 0.0722 b`. Contrast is `(lighter + 0.05) / (darker + 0.05)`. Write `contrast(a, b)`, rounded to 2 places.', hi: '**Contrast.** Har hisse ke liye `c = value / 255`; `c <= 0.04045` ho to `c / 12.92`, warna `((c + 0.055) / 1.055) ** 2.4`. Rang ki roshni `0.2126 r + 0.7152 g + 0.0722 b`. Contrast `(halka + 0.05) / (gehra + 0.05)`. `contrast(a, b)` likho, 2 ank tak round.' }, lang: 'python', starter: `def light(colour):
    pass

def contrast(a, b):
    pass`, test: `assert contrast("#000000", "#ffffff") == 21, "Black on white is 21."
assert contrast("#ffffff", "#000000") == 21, "The order does not matter."
assert contrast("#767676", "#ffffff") == 4.54, "#767676 on white is 4.54."
assert contrast("#aaaaaa", "#ffffff") == 2.32`, solution: `def light(colour):
    total = 0
    for i, weight in zip((1, 3, 5), (0.2126, 0.7152, 0.0722)):
        c = int(colour[i:i + 2], 16) / 255
        c = c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
        total += weight * c
    return total

def contrast(a, b):
    dark, bright = sorted([light(a), light(b)])
    return round((bright + 0.05) / (dark + 0.05), 2)` } },
    { exercise: { task: { en: 'Write `ink(ground)`: black or white letters, whichever is easier to read on this ground. Use `contrast` from above (it is given).', hi: '`ink(ground)` likho: kaale ya safed akshar, jo is zameen par behtar padhe jaayen. Upar ka `contrast` diya hai.' }, lang: 'python', starter: `def light(colour):
    total = 0
    for i, weight in zip((1, 3, 5), (0.2126, 0.7152, 0.0722)):
        c = int(colour[i:i + 2], 16) / 255
        c = c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
        total += weight * c
    return total

def contrast(a, b):
    dark, bright = sorted([light(a), light(b)])
    return (bright + 0.05) / (dark + 0.05)

def ink(ground):
    pass`, test: `assert ink("#ffd400") == "#000000", "Yellow needs black letters."
assert ink("#1b2440") == "#ffffff", "Dark blue needs white letters."
assert ink("#ffffff") == "#000000"`, solution: `def light(colour):
    total = 0
    for i, weight in zip((1, 3, 5), (0.2126, 0.7152, 0.0722)):
        c = int(colour[i:i + 2], 16) / 255
        c = c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
        total += weight * c
    return total

def contrast(a, b):
    dark, bright = sorted([light(a), light(b)])
    return (bright + 0.05) / (dark + 0.05)

def ink(ground):
    return max("#000000", "#ffffff", key=lambda c: contrast(c, ground))` } },
  ],
};
