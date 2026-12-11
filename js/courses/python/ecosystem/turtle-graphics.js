// Python › Drawing with turtle: shapes, colours, fills, loops, functions, spirals, patterns and recursion. Original lesson for CodeSeekho.
const c = String.raw;

// Test helpers (used only by the checks): read the moves our browser turtle recorded.
const TT = c`import math
import turtle
def _lines():
    return [op for op in turtle._ops if op[0] == "line"]
def _length():
    return round(sum(math.dist(op[2:4], op[4:6]) for op in _lines()), 1)
def _ops(kind):
    return [op for op in turtle._ops if op[0] == kind]
`;

export default {
  id: 'turtle-graphics',
  title: { en: 'Turtle graphics: draw shapes, patterns, spirals and fractals with code', hi: 'Turtle graphics: code se shapes, patterns, spirals aur fractals banao' },
  blocks: [
    { en: `The \`turtle\` module gives you a **pen on a canvas**: you steer it with commands and it draws wherever it walks. It's the most visual way to practise **loops, functions, angles and recursion**, and many programmers made their first drawing this way. On this website your drawing is animated right below the code.

| Command | Does |
|---|---|
| \`t = turtle.Turtle()\` | create a turtle (a pen) at the centre (0, 0), facing right (east) |
| \`t.forward(100)\` / \`t.backward(50)\` | move (and draw) in pixels |
| \`t.left(90)\` / \`t.right(45)\` | turn on the spot, in degrees |
| \`t.penup()\` / \`t.pendown()\` | lift / lower the pen (move without drawing) |
| \`t.goto(x, y)\`, \`t.setheading(90)\`, \`t.home()\` | jump to a point, face a direction (0 east, 90 north), back to the start |
| \`t.color("red")\`, \`t.color("gold", "orange")\`, \`t.pensize(3)\` | pen colour, (pen, fill) colours, line width |
| \`t.begin_fill()\` … \`t.end_fill()\` | fill the shape drawn in between |
| \`t.circle(50)\`, \`t.circle(50, 180)\`, \`t.dot(20, "red")\` | circle, half-circle (arc), a filled dot |
| \`t.write("Hi", font=("Arial", 16, "bold"))\` | write text |
| \`t.position()\`, \`t.heading()\`, \`t.distance(x, y)\` | where the turtle is and which way it faces |
| \`turtle.bgcolor("black")\`, \`t.hideturtle()\`, \`t.speed(0)\` | background, hide the arrow, fastest drawing |

**The maths of shapes:** to draw a regular polygon with \`n\` sides, the turtle turns a total of 360° on the way round, so each turn is **360 / n** degrees (square 90°, hexagon 60°). A 5-pointed star turns **144°** each time (it goes round twice: 5 × 144 = 720).

Coordinates: (0, 0) is the centre, x grows to the right and **y grows upwards** (like maths, unlike Pillow images).`,
      hi: `\`turtle\` module aapko **canvas par ek pen** deta hai: aap commands se ise chalate ho aur ye jahan chalta hai wahan draw karta hai. Ye **loops, functions, angles aur recursion** practice karne ka sabse dikhne wala tareeka hai, aur kai programmers ne apni pehli drawing aise hi banayi. Is website par aapki drawing code ke theek neeche animate hoti hai.

| Command | Kya karta hai |
|---|---|
| \`t = turtle.Turtle()\` | beech (0, 0) mein daayein (east) dekhta turtle (pen) banao |
| \`t.forward(100)\` / \`t.backward(50)\` | pixels mein chalo (aur draw karo) |
| \`t.left(90)\` / \`t.right(45)\` | wahin ghoomo, degrees mein |
| \`t.penup()\` / \`t.pendown()\` | pen uthao / neeche karo (bina draw kiye chalo) |
| \`t.goto(x, y)\`, \`t.setheading(90)\`, \`t.home()\` | kisi point par koodo, disha mein dekho (0 east, 90 north), shuru par wapas |
| \`t.color("red")\`, \`t.color("gold", "orange")\`, \`t.pensize(3)\` | pen rang, (pen, fill) rang, line ki motaai |
| \`t.begin_fill()\` … \`t.end_fill()\` | beech mein bani shape bharo |
| \`t.circle(50)\`, \`t.circle(50, 180)\`, \`t.dot(20, "red")\` | circle, aadha circle (arc), bhara dot |
| \`t.write("Hi", font=("Arial", 16, "bold"))\` | text likho |
| \`t.position()\`, \`t.heading()\`, \`t.distance(x, y)\` | turtle kahan hai aur kis taraf dekh raha hai |
| \`turtle.bgcolor("black")\`, \`t.hideturtle()\`, \`t.speed(0)\` | background, teer chhupao, sabse tez drawing |

**Shapes ka maths:** \`n\` bhujaon wala regular polygon banaane mein turtle ghoom kar kul 360° mudta hai, isliye har mod **360 / n** degree (square 90°, hexagon 60°). 5-kone wala tara har baar **144°** mudta hai (do chakkar lagata hai: 5 × 144 = 720).

Coordinates: (0, 0) beech mein, x daayein badhta aur **y upar badhta** hai (maths jaisa, Pillow images se ulta).` },

    { h: { en: 'Shapes, colours and fills', hi: 'Shapes, rang aur fills' } },
    { title: { en: 'A house with a filled roof, a sun and a label', hi: 'Bhari chhat wala ghar, sooraj aur label' },
      code: c`import turtle

turtle.bgcolor("lightcyan")
t = turtle.Turtle()
t.pensize(3)

def polygon(sides, length, pen="black", fill=None):
    if fill:
        t.fillcolor(fill)
        t.begin_fill()
    t.pencolor(pen)
    for _ in range(sides):
        t.forward(length)
        t.left(360 / sides)
    if fill:
        t.end_fill()

t.penup(); t.goto(-60, -80); t.pendown()
polygon(4, 120, fill="wheat")                 # walls
t.left(90); t.forward(120); t.right(90)
polygon(3, 120, pen="brown", fill="firebrick")  # roof (a triangle on top)

t.penup(); t.goto(110, 90); t.pendown()
t.color("orange", "gold")
t.begin_fill()
t.circle(30)                                  # the sun
t.end_fill()

t.penup(); t.goto(-60, -120)
t.write("My house", font=("Arial", 16, "bold"))
t.hideturtle()
print(round(t.xcor()), round(t.ycor()), round(t.heading()))` },
    { how: { en: `- **Lines 7–16** one function draws **any** regular polygon: each turn is 360 / sides. Optional fill colour → \`begin_fill\`/\`end_fill\` around the drawing.
- **Lines 18–19** lift the pen, jump to the bottom-left corner, draw the square walls.
- **Line 20** climb to the top-left corner of the walls (turn to face north, go up, face east again).
- **Line 21** a triangle with the same side length sits exactly on top as the roof.
- **Lines 23–27** \`color(pen, fill)\` sets both at once; \`circle(30)\` draws a circle of radius 30 to the turtle's left, starting where it stands.
- **Lines 29–31** write a label and hide the arrow. The last line prints the turtle's final position and heading → -60 -120 0.`,
      hi: `- **Line 7–16** ek function **koi bhi** regular polygon banata hai: har mod 360 / sides. Optional fill rang → drawing ke aas-paas \`begin_fill\`/\`end_fill\`.
- **Line 18–19** pen uthao, neeche-baayein kone par koodo, square deewarein banao.
- **Line 20** deewaron ke upar-baayein kone par chadho (uttar ki taraf muddo, upar jaao, phir purab dekho).
- **Line 21** same lambai ki bhujaon wala triangle chhat ki tarah theek upar baithta hai.
- **Line 23–27** \`color(pen, fill)\` dono ek saath set karta hai; \`circle(30)\` turtle ke baayein taraf radius 30 ka circle banata hai, jahan khada hai wahin se shuru.
- **Line 29–31** label likho aur teer chhupao. Aakhri line turtle ki aakhri jagah aur disha print karti hai → -60 -120 0.` } },

    { h: { en: 'Loops make patterns: spirals, rosettes and rangoli', hi: 'Loops se patterns: spirals, rosettes aur rangoli' } },
    { title: { en: 'Spiral and rangoli', hi: 'Spiral aur rangoli' },
      code: c`import turtle

turtle.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
colors = ["red", "orange", "yellow", "lime", "cyan", "magenta"]

for i in range(90):                          # a square spiral that grows
    t.pencolor(colors[i % len(colors)])
    t.forward(i * 3)
    t.left(91)                               # 91, not 90: the spiral twists

t.penup(); t.goto(0, 0); t.setheading(0); t.pendown()
for i in range(36):                          # rangoli: 36 squares, each turned 10°
    t.pencolor(colors[i % len(colors)])
    for _ in range(4):
        t.forward(60)
        t.left(90)
    t.left(10)
t.hideturtle()
print(len([op for op in turtle._ops if op[0] == "line"]))` },
    { how: { en: `- **Lines 8–11** each step is 3 pixels longer than the last and the turn is 91°, so the square slowly rotates into a spiral. \`i % len(colors)\` cycles through the colours.
- **Lines 13–19** a **nested loop**: the inner loop draws one square, the outer loop rotates 10° between squares; 36 × 10° = 360°, so the pattern closes into a perfect circle of squares (a rangoli).
- **Line 21** counts the straight lines our browser turtle recorded: 90 spiral steps (the first is 0 pixels long but still counts) + 36 × 4 square sides → 234. The exercises use the same recording to check your drawings.`,
      hi: `- **Line 8–11** har kadam pichhle se 3 pixel lamba aur mod 91° hai, isliye square dheere-dheere ghoom kar spiral ban jaata hai. \`i % len(colors)\` rangon mein ghoomta hai.
- **Line 13–19** **nested loop**: andar ka loop ek square banata hai, bahar ka loop squares ke beech 10° ghumata hai; 36 × 10° = 360°, isliye pattern squares ka poora gol chakra (rangoli) ban jaata hai.
- **Line 21** hamare browser turtle ki record ki seedhi lines ginta hai: 90 spiral kadam (pehla 0 pixel lamba par phir bhi gina jaata hai) + 36 × 4 square bhujaayein → 234. Exercises aapki drawings jaanchne ke liye yahi recording use karti hain.` } },

    { h: { en: 'Recursion: a fractal tree', hi: 'Recursion: fractal ped' } },
    { title: { en: 'Each branch is a smaller tree', hi: 'Har shaakha ek chhota ped hai' },
      code: c`import turtle

t = turtle.Turtle()
t.speed(0)
t.left(90)                                   # face up
t.penup(); t.goto(0, -150); t.pendown()

def tree(length, depth):
    if depth == 0:
        t.dot(6, "deeppink")                  # a flower at each tip
        return
    t.pensize(depth)
    t.pencolor("saddlebrown" if depth > 2 else "forestgreen")
    t.forward(length)
    t.left(25)
    tree(length * 0.7, depth - 1)            # left branch
    t.right(50)
    tree(length * 0.7, depth - 1)            # right branch
    t.left(25)
    t.backward(length)                       # go back to where this branch started

tree(100, 6)
t.hideturtle()
print(len([op for op in turtle._ops if op[0] == "dot"]), [round(v) for v in t.position()], round(t.heading()))` },
    { how: { en: `- **Recursion** (Functions section): \`tree\` draws a trunk, then calls **itself** twice to draw two smaller trees on its tip, turned 25° left and right. The base case (depth 0) draws a flower and stops.
- **Line 20** after drawing both sub-trees the turtle walks back down the trunk, so every call finishes **where it started, facing the same way**; that's what makes the recursion fit together.
- With depth 6 there are 2⁶ = 64 tips. The last line → 64 [0, -150] 90: 64 flowers, and the turtle is back at its starting point and heading. Nature is full of such self-similar shapes (ferns, rivers, lungs), and the same idea draws snowflakes (Koch curve) and the Sierpinski triangle.`,
      hi: `- **Recursion** (Functions section): \`tree\` tana banata hai, phir apne sire par do chhote ped banaane ke liye **khud ko** do baar bulata hai, 25° baayein aur daayein mud kar. Base case (depth 0) phool bana kar ruk jaata hai.
- **Line 20** dono chhote ped banaane ke baad turtle tane se neeche wapas chalta hai, isliye har call **jahan shuru hui wahin, usi disha mein** khatam hoti hai; isi se recursion fit hota hai.
- Depth 6 ke saath 2⁶ = 64 sire hain. Aakhri line → 64 [0, -150] 90: 64 phool, aur turtle shuruaati jagah aur disha par wapas. Prakriti aisi khud-jaisi shapes se bhari hai (fern, nadiyaan, phephde), aur yahi vichaar snowflakes (Koch curve) aur Sierpinski triangle banata hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'How many degrees should the turtle turn at each corner of a regular hexagon?', hi: 'Regular hexagon ke har kone par turtle kitne degree mude?' }, options: ['60', '120', '90', '45'], answer: 0, why: { en: '360 / 6.', hi: '360 / 6.' } },
      { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'import turtle\nt = turtle.Turtle()\nt.forward(100)\nt.left(90)\nt.forward(50)\nprint([round(v) for v in t.position()], round(t.heading()))', answer: '[100, 50] 90', out: true, why: { en: 'East 100, then north 50.', hi: 'Purab 100, phir uttar 50.' } },
      { q: { en: 'Which pair of commands moves the turtle without drawing a line?', hi: 'Kaunsa jodaa bina line banaye turtle ko chalata hai?' }, options: ['penup() then goto()', 'pendown() then forward()', 'begin_fill() then circle()'], answer: 0, why: { en: 'Lift the pen first.', hi: 'Pehle pen uthao.' } },
      { q: { en: 'A 5-pointed star is drawn with forward(100) and right(…) five times. Which angle?', hi: '5-kone wala tara forward(100) aur right(…) paanch baar se banta hai. Kaunsa angle?' }, options: ['144', '72', '108', '36'], answer: 0, why: { en: '5 × 144 = 720 = two full turns.', hi: '5 × 144 = 720 = do poore chakkar.' } },
    ] },

    { h: { en: 'Practice: draw with code', hi: 'Practice: code se draw karo' } },
    { en: `Your drawing appears under the editor. The checks read what the turtle drew (number of lines, their lengths, colours, fills, dots and where the turtle ended up), so you can be creative with colours as long as the shape is right.`,
      hi: `Aapki drawing editor ke neeche dikhegi. Checks padhte hain ki turtle ne kya banaya (lines ki ginti, unki lambai, rang, fills, dots aur turtle kahan ruka), isliye shape sahi ho to rangon mein creative ho sakte ho.` },
    { exercise: { task: { en: 'Draw a square with sides of 100 using a `for` loop (4 lines), finishing where you started, facing the same way.', hi: '`for` loop se 100 ki bhujaon wala square banao (4 lines), jahan shuru kiya wahin, usi disha mein khatam.' }, starter: 'import turtle\n\nt = turtle.Turtle()\n',
      test: TT + c`import linecache
assert "for " in "".join(linecache.getlines("main.py"))
assert len(_lines()) == 4 and _length() == 400.0 and t.distance(0, 0) < 0.01 and round(t.heading()) % 360 == 0`, solution: 'import turtle\n\nt = turtle.Turtle()\nfor _ in range(4):\n    t.forward(100)\n    t.left(90)' } },
    { exercise: { task: { en: 'Write `polygon(t, sides, length)` that draws any regular polygon, then draw a triangle (60), a pentagon (50) and an octagon (30) one after another from the centre.', hi: '`polygon(t, sides, length)` likho jo koi bhi regular polygon banaye, phir beech se ek ke baad ek triangle (60), pentagon (50) aur octagon (30) banao.' }, starter: 'import turtle\n\nt = turtle.Turtle()\n\ndef polygon(t, sides, length):\n    pass\n',
      test: TT + c`assert len(_lines()) == 16 and _length() == 3 * 60 + 5 * 50 + 8 * 30 and t.distance(0, 0) < 0.01
turtle._ops.clear()
polygon(t, 6, 10)
assert len(_lines()) == 6 and _length() == 60.0`, solution: 'import turtle\n\nt = turtle.Turtle()\n\ndef polygon(t, sides, length):\n    for _ in range(sides):\n        t.forward(length)\n        t.left(360 / sides)\n\npolygon(t, 3, 60)\npolygon(t, 5, 50)\npolygon(t, 8, 30)' } },
    { exercise: { task: { en: 'Draw a 5-pointed star with sides of 150 (turn right 144° after each side) filled with "gold".', hi: '150 ki bhujaon wala 5-kone ka tara banao (har bhuja ke baad 144° daayein mudo), "gold" se bhara.' }, starter: 'import turtle\n\nt = turtle.Turtle()\n',
      test: TT + c`fills = _ops("fill")
assert len(_lines()) == 5 and _length() == 750.0 and len(fills) == 1 and fills[0][3] == "gold" and t.distance(0, 0) < 0.01`, solution: 'import turtle\n\nt = turtle.Turtle()\nt.color("orange", "gold")\nt.begin_fill()\nfor _ in range(5):\n    t.forward(150)\n    t.right(144)\nt.end_fill()' } },
    { exercise: { task: { en: 'Draw a hexagon (side 80) where each side has a different colour from the list `colors` (in order).', hi: 'Hexagon (bhuja 80) banao jiski har bhuja `colors` list ke alag rang mein ho (kram se).' }, starter: 'import turtle\n\nt = turtle.Turtle()\ncolors = ["red", "orange", "yellow", "green", "blue", "purple"]\n',
      test: TT + c`ls = _lines()
assert len(ls) == 6 and [op[6] for op in ls] == ["red", "orange", "yellow", "green", "blue", "purple"] and _length() == 480.0`, solution: 'import turtle\n\nt = turtle.Turtle()\ncolors = ["red", "orange", "yellow", "green", "blue", "purple"]\nfor c in colors:\n    t.pencolor(c)\n    t.forward(80)\n    t.left(60)' } },
    { exercise: { task: { en: 'Draw a dashed line 200 pixels long: 10 dashes of 10 pixels with 10-pixel gaps (use `penup`/`pendown`).', hi: '200 pixel lambi dashed line banao: 10-10 pixel ke 10 dash, beech mein 10 pixel khaali (`penup`/`pendown` use karo).' }, starter: 'import turtle\n\nt = turtle.Turtle()\n',
      test: TT + c`assert len(_lines()) == 10 and _length() == 100.0 and round(t.xcor()) == 200 and round(t.ycor()) == 0`, solution: 'import turtle\n\nt = turtle.Turtle()\nfor _ in range(10):\n    t.pendown()\n    t.forward(10)\n    t.penup()\n    t.forward(10)' } },
    { exercise: { task: { en: 'Draw a square spiral of 40 lines: the k-th line (k = 1…40) is 5 × k pixels long, turning left 90° after each.', hi: '40 lines ka square spiral banao: k-vi line (k = 1…40) 5 × k pixel lambi, har ek ke baad 90° baayein.' }, starter: 'import turtle\n\nt = turtle.Turtle()\n',
      test: TT + c`ls = _lines()
assert len(ls) == 40 and _length() == 5 * sum(range(1, 41)) and round(math.dist(ls[-1][2:4], ls[-1][4:6])) == 200`, solution: 'import turtle\n\nt = turtle.Turtle()\nfor k in range(1, 41):\n    t.forward(5 * k)\n    t.left(90)' } },
    { exercise: { task: { en: 'Draw a 3 × 3 grid of squares (side 40) whose bottom-left corners are at x, y in (-90, -30, 30) using nested loops, `penup` and `goto`.', hi: 'Nested loops, `penup` aur `goto` se 40 bhuja wale squares ka 3 × 3 grid banao jinke neeche-baayein kone x, y in (-90, -30, 30) par hon.' }, starter: 'import turtle\n\nt = turtle.Turtle()\n',
      test: TT + c`ls = _lines()
starts = {(round(op[2]), round(op[3])) for op in ls}
assert len(ls) == 36 and _length() == 1440.0 and {(x, y) for x in (-90, -30, 30) for y in (-90, -30, 30)} <= starts`, solution: 'import turtle\n\nt = turtle.Turtle()\nfor x in (-90, -30, 30):\n    for y in (-90, -30, 30):\n        t.penup()\n        t.goto(x, y)\n        t.setheading(0)\n        t.pendown()\n        for _ in range(4):\n            t.forward(40)\n            t.left(90)' } },
    { exercise: { task: { en: 'Rangoli: draw 24 squares of side 70 from the centre, turning 15° after each square, cycling through the colours in `colors`.', hi: 'Rangoli: beech se 70 bhuja ke 24 squares banao, har square ke baad 15° mud kar, `colors` ke rangon mein ghoomte hue.' }, starter: 'import turtle\n\nturtle.bgcolor("black")\nt = turtle.Turtle()\nt.speed(0)\ncolors = ["red", "gold", "cyan", "magenta"]\n',
      test: TT + c`ls = _lines()
assert len(ls) == 96 and abs(_length() - 96 * 70) < 1 and {op[6] for op in ls} == {"red", "gold", "cyan", "magenta"} and t.distance(0, 0) < 0.01 and round(t.heading()) % 360 == 0`, solution: 'import turtle\n\nturtle.bgcolor("black")\nt = turtle.Turtle()\nt.speed(0)\ncolors = ["red", "gold", "cyan", "magenta"]\nfor i in range(24):\n    t.pencolor(colors[i % len(colors)])\n    for _ in range(4):\n        t.forward(70)\n        t.left(90)\n    t.left(15)' } },
    { exercise: { task: { en: 'Draw a row of 6 dots (size 20) along the x-axis at x = 0, 40, …, 200 without drawing lines between them, each a colour from `colors`.', hi: 'x-axis par x = 0, 40, …, 200 par 6 dots (size 20) ki row banao, beech mein lines bina, har ek `colors` ke rang mein.' }, starter: 'import turtle\n\nt = turtle.Turtle()\ncolors = ["red", "orange", "yellow", "green", "blue", "purple"]\n',
      test: TT + c`ds = _ops("dot")
assert len(_lines()) == 0 and [(round(op[2]), round(op[3])) for op in ds] == [(x, 0) for x in range(0, 201, 40)] and [op[5] for op in ds] == ["red", "orange", "yellow", "green", "blue", "purple"] and all(op[4] == 20 for op in ds)`, solution: 'import turtle\n\nt = turtle.Turtle()\ncolors = ["red", "orange", "yellow", "green", "blue", "purple"]\nt.penup()\nfor i, c in enumerate(colors):\n    t.goto(i * 40, 0)\n    t.dot(20, c)' } },
    { exercise: { task: { en: 'Clock face: 12 tick marks. For each hour, go from the centre 100 pixels out with the pen up, draw a 15-pixel tick outwards, come back to the centre with the pen up, and turn 30°. Also write the number 12 at the top (0, 120).', hi: 'Ghadi ka chehra: 12 tick marks. Har ghante ke liye beech se pen upar rakh kar 100 pixel bahar jaao, bahar ki taraf 15 pixel ka tick banao, pen upar karke beech mein wapas aao, aur 30° mudo. Saath mein upar (0, 120) par 12 likho.' }, starter: 'import turtle\n\nt = turtle.Turtle()\n',
      test: TT + c`ls = _lines()
texts = _ops("text")
assert len(ls) == 12 and _length() == 180.0 and all(abs(math.dist((0, 0), op[2:4]) - 100) < 0.01 for op in ls)
assert any(op[4] == "12" and round(op[2]) == 0 and round(op[3]) == 120 for op in texts)`, solution: 'import turtle\n\nt = turtle.Turtle()\nfor _ in range(12):\n    t.penup()\n    t.forward(100)\n    t.pendown()\n    t.forward(15)\n    t.penup()\n    t.goto(0, 0)\n    t.left(30)\nt.goto(0, 120)\nt.write("12", align="center", font=("Arial", 14, "bold"))' } },
    { exercise: { task: { en: 'Staircase: starting at (0, 0) facing east, draw 5 steps, each 30 pixels across then 20 pixels up, so the turtle ends at (150, 100) facing east.', hi: 'Seedhiyaan: (0, 0) se purab dekhte hue 5 seedhiyaan banao, har ek 30 pixel aage phir 20 pixel upar, taaki turtle (150, 100) par purab dekhte hue ruke.' }, starter: 'import turtle\n\nt = turtle.Turtle()\n',
      test: TT + c`assert len(_lines()) == 10 and _length() == 250.0 and [round(v) for v in t.position()] == [150, 100] and round(t.heading()) % 360 == 0`, solution: 'import turtle\n\nt = turtle.Turtle()\nfor _ in range(5):\n    t.forward(30)\n    t.left(90)\n    t.forward(20)\n    t.right(90)' } },
    { exercise: { task: { en: 'Flower: draw 12 petals, each a filled half-circle pair: for each petal `circle(60, 60)`, `left(120)`, `circle(60, 60)`, `left(120)` (that brings the turtle back), then turn 30°. Fill every petal with "hotpink".', hi: 'Phool: 12 pankhudiyaan banao, har ek bhara joda: har pankhudi ke liye `circle(60, 60)`, `left(120)`, `circle(60, 60)`, `left(120)` (isse turtle wapas aata hai), phir 30° mudo. Har pankhudi "hotpink" se bharo.' }, starter: 'import turtle\n\nt = turtle.Turtle()\nt.speed(0)\n',
      test: TT + c`fills = _ops("fill")
assert len(fills) == 12 and all(f[3] == "hotpink" for f in fills) and t.distance(0, 0) < 0.5 and round(t.heading()) % 360 == 0`, solution: 'import turtle\n\nt = turtle.Turtle()\nt.speed(0)\nt.color("deeppink", "hotpink")\nfor _ in range(12):\n    t.begin_fill()\n    t.circle(60, 60)\n    t.left(120)\n    t.circle(60, 60)\n    t.left(120)\n    t.end_fill()\n    t.left(30)' } },
    { exercise: { task: { en: 'Write `star(t, points, size)` for any odd number of points: turn right by `180 - 180 / points` after each side. Draw a 7-pointed star of size 120; the turtle should end where it started.', hi: 'Kisi bhi odd sankhya ke konon ke liye `star(t, points, size)` likho: har bhuja ke baad `180 - 180 / points` daayein mudo. 120 size ka 7-kone wala tara banao; turtle jahan shuru hua wahin ruke.' }, starter: 'import turtle\n\nt = turtle.Turtle()\n\ndef star(t, points, size):\n    pass\n',
      test: TT + c`assert len(_lines()) == 7 and _length() == 840.0 and t.distance(0, 0) < 0.01
turtle._ops.clear()
star(t, 5, 100)
assert len(_lines()) == 5 and t.distance(0, 0) < 0.01`, solution: 'import turtle\n\nt = turtle.Turtle()\n\ndef star(t, points, size):\n    for _ in range(points):\n        t.forward(size)\n        t.right(180 - 180 / points)\n\nstar(t, 7, 120)' } },
    { exercise: { task: { en: 'Fractal tree: write `tree(t, length, depth)` like the example but without dots or colours: forward, left 30, recurse with 0.6 × length, right 60, recurse, left 30, backward. Call `tree(t, 80, 4)` facing up. It draws 2 × (2⁴ − 1) = 30 lines and returns to the start.', hi: 'Fractal ped: example jaisa `tree(t, length, depth)` likho par bina dots ya rangon ke: forward, left 30, 0.6 × length se recurse, right 60, recurse, left 30, backward. Upar dekhte hue `tree(t, 80, 4)` bulao. Ye 2 × (2⁴ − 1) = 30 lines banata hai aur shuru par lautta hai.' }, starter: 'import turtle\n\nt = turtle.Turtle()\nt.left(90)\n\ndef tree(t, length, depth):\n    pass\n',
      test: TT + c`assert len(_lines()) == 30 and t.distance(0, 0) < 0.01 and round(t.heading()) == 90
turtle._ops.clear()
tree(t, 50, 2)
assert len(_lines()) == 6`, solution: 'import turtle\n\nt = turtle.Turtle()\nt.left(90)\n\ndef tree(t, length, depth):\n    if depth == 0:\n        return\n    t.forward(length)\n    t.left(30)\n    tree(t, length * 0.6, depth - 1)\n    t.right(60)\n    tree(t, length * 0.6, depth - 1)\n    t.left(30)\n    t.backward(length)\n\ntree(t, 80, 4)' } },
    { exercise: { task: { en: 'Koch curve (a snowflake edge): `koch(t, length, depth)`: at depth 0 draw a straight line; otherwise draw four Koch curves of length / 3 with turns left 60, right 120, left 60 between them. Draw `koch(t, 270, 3)`: 4³ = 64 lines, ending 270 pixels to the right.', hi: 'Koch curve (snowflake ka kinaara): `koch(t, length, depth)`: depth 0 par seedhi line; warna length / 3 ke chaar Koch curves, beech mein left 60, right 120, left 60 mod. `koch(t, 270, 3)` banao: 4³ = 64 lines, 270 pixel daayein khatam.' }, starter: 'import turtle\n\nt = turtle.Turtle()\nt.speed(0)\n\ndef koch(t, length, depth):\n    pass\n',
      test: TT + c`assert len(_lines()) == 64 and round(t.xcor()) == 270 and round(t.ycor()) == 0 and _length() == round(270 * (4 / 3) ** 3, 1)`, solution: 'import turtle\n\nt = turtle.Turtle()\nt.speed(0)\n\ndef koch(t, length, depth):\n    if depth == 0:\n        t.forward(length)\n        return\n    for turn in (60, -120, 60, 0):\n        koch(t, length / 3, depth - 1)\n        t.left(turn)\n\nkoch(t, 270, 3)' } },
    { exercise: { task: { en: 'Bar chart with turtle: `bar_chart(t, values, width=30)` draws one filled rectangle per value (height = value) side by side starting at (0, 0), each `width` wide, and writes the value above each bar. Draw it for `marks = [45, 80, 62, 95]`.', hi: 'Turtle se bar chart: `bar_chart(t, values, width=30)` har value ka ek bhara rectangle (height = value) (0, 0) se saath-saath banaye, har ek `width` chauda, aur har bar ke upar value likhe. `marks = [45, 80, 62, 95]` ke liye banao.' }, starter: 'import turtle\n\nt = turtle.Turtle()\nmarks = [45, 80, 62, 95]\n\ndef bar_chart(t, values, width=30):\n    pass\n',
      test: TT + c`fills = _ops("fill")
texts = _ops("text")
assert len(fills) == 4 and [op[4] for op in texts] == ["45", "80", "62", "95"] and _length() == sum(2 * (v + 30) for v in [45, 80, 62, 95])
tops = sorted(max(y for _, y in f[2]) for f in fills)
assert [round(v) for v in tops] == [45, 62, 80, 95]`, solution: 'import turtle\n\nt = turtle.Turtle()\nmarks = [45, 80, 62, 95]\n\ndef bar_chart(t, values, width=30):\n    for i, v in enumerate(values):\n        t.penup()\n        t.goto(i * width, 0)\n        t.setheading(0)\n        t.pendown()\n        t.fillcolor("skyblue")\n        t.begin_fill()\n        for side in (width, v, width, v):\n            t.forward(side)\n            t.left(90)\n        t.end_fill()\n        t.penup()\n        t.goto(i * width + width / 2, v + 5)\n        t.write(str(v), align="center")\n\nbar_chart(t, marks)' } },
  ],
};
