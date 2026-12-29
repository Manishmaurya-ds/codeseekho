// Python › Concurrency, the internet and packaging › 5. Desktop apps and games: tkinter, pygame and the logic behind them. Original lesson for CodeSeekho.
const c = String.raw;

export default {
  id: 'gui-games',
  title: { en: 'Desktop apps and games: tkinter, pygame and the logic behind them', hi: 'Desktop apps aur games: tkinter, pygame aur unke peeche ka logic' },
  blocks: [
    { en: `Python can build windows with buttons, 2D games, touch apps and terminal interfaces. On your computer they open real windows. **tkinter** programs also open their window right here on the page: the section "Apps for the desktop and automation" builds more than 60 of them, from the first button to games. pygame needs your computer (\`pip install pygame\`; tkinter comes with Python on Windows and macOS, and as \`python3-tk\` on Linux).

| Library | Builds | Notes |
|---|---|---|
| **tkinter** | simple desktop windows: labels, buttons, entries, lists, canvas drawing | built in; quick tools and school projects |
| **pygame** | 2D games: a loop that handles events, updates the world and draws ~60 times a second | the classic way to learn game programming |
| **PyQt / PySide** | professional desktop apps (Qt) | big, powerful, used in industry |
| **Kivy**, **BeeWare**, **Flet** | apps for desktop, Android and iOS | one codebase for phones and PCs |
| **curses**, **rich**, **textual** | terminal interfaces: colours, tables, full-screen text apps | great for developer tools |
| **pyautogui** | controls the mouse and keyboard | automating repetitive clicking (carefully!) |
| **Godot (GDScript)**, **Unity (C#)** | big 3D/2D games | not Python, but the same ideas |

**The big idea: keep the logic separate from the window.** A game or app has a **model** (positions, scores, rules: plain Python), a **view** (drawing it) and a **controller** (turning key presses and clicks into model changes). If the rules don't know about pygame or tkinter, you can test them easily, and even switch to a different UI later. So the exercises here build exactly that logic: movement, collisions, game rules, physics, events, saving high scores and a calculator, all runnable and testable.

**Every game has the same loop**
\`\`\`
while running:
    handle events   (keys, mouse, quit)
    update world    (move things by speed × time passed, check collisions, apply rules)
    draw            (clear the screen, draw everything, show it)
    wait            (keep ~60 frames per second)
\`\`\``,
      hi: `Python buttons wali windows, 2D games, touch apps aur terminal interfaces bana sakta hai. Aapke computer par ye asli windows kholte hain. **tkinter** programs apni window yahin page par bhi kholte hain: section "Desktop apps aur automation" mein aise 60 se zyada bante hain, pehle button se games tak. pygame ke liye aapka computer chahiye (\`pip install pygame\`; tkinter Windows aur macOS par Python ke saath aata hai, Linux par \`python3-tk\`).

| Library | Kya banati hai | Notes |
|---|---|---|
| **tkinter** | saadhi desktop windows: labels, buttons, entries, lists, canvas drawing | built in; jaldi ke tools aur school projects |
| **pygame** | 2D games: loop jo events sambhaalta, duniya update karta aur ~60 baar per second draw karta hai | game programming seekhne ka classic tareeka |
| **PyQt / PySide** | professional desktop apps (Qt) | badi, taaqatwar, industry mein use |
| **Kivy**, **BeeWare**, **Flet** | desktop, Android aur iOS ke liye apps | phones aur PCs ke liye ek codebase |
| **curses**, **rich**, **textual** | terminal interfaces: rang, tables, full-screen text apps | developer tools ke liye badhiya |
| **pyautogui** | mouse aur keyboard control | baar-baar clicking automate karna (dhyaan se!) |
| **Godot (GDScript)**, **Unity (C#)** | bade 3D/2D games | Python nahi, par vichaar wahi |

**Bada vichaar: logic ko window se alag rakho.** Game ya app mein **model** (positions, scores, niyam: saadha Python), **view** (use draw karna) aur **controller** (key presses aur clicks ko model badlaav mein badalna) hota hai. Niyam pygame ya tkinter ke baare mein na jaanein to unhe aasaani se test kar sakte ho, aur baad mein alag UI bhi laga sakte ho. Isliye yahan ki exercises bilkul wahi logic banati hain: movement, collisions, game ke niyam, physics, events, high scores save karna aur calculator, sab chalne aur test hone laayak.

**Har game ka ek hi loop**
\`\`\`
while running:
    events sambhalo   (keys, mouse, quit)
    duniya update     (cheezein speed × beeta samay se khisakao, collisions jaancho, niyam lagao)
    draw              (screen saaf, sab draw, dikhao)
    ruko              (~60 frames per second rakho)
\`\`\`` },

    { h: { en: 'Windows and games (on your computer)', hi: 'Windows aur games (apne computer par)' } },
    { run: false, title: { en: 'A tkinter app and a pygame game', hi: 'tkinter app aur pygame game' },
      code: c`# ---------- tkinter: a marks calculator window ----------
import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("Marks")
tk.Label(root, text="Enter marks separated by commas").pack(padx=20, pady=(15, 5))
entry = tk.Entry(root, width=30)
entry.pack(padx=20)
result = tk.StringVar(value="Average: -")
tk.Label(root, textvariable=result, font=("Arial", 16)).pack(pady=10)

def calculate():                                  # the "controller": runs when the button is clicked
    try:
        marks = [float(x) for x in entry.get().split(",")]
        result.set(f"Average: {sum(marks) / len(marks):.1f}")
    except ValueError:
        messagebox.showerror("Oops", "Please type numbers like 80, 72, 91")

tk.Button(root, text="Calculate", command=calculate).pack(pady=(0, 15))
root.mainloop()                                   # starts the event loop; the window stays open

# ---------- pygame: move a ball, collect coins ----------
import random
import pygame

pygame.init()
screen = pygame.display.set_mode((480, 320))
clock = pygame.time.Clock()
player = pygame.Rect(40, 140, 30, 30)
coin = pygame.Rect(300, 150, 16, 16)
score, speed = 0, 240                             # speed in pixels per second
font = pygame.font.SysFont(None, 32)

running = True
while running:
    dt = clock.tick(60) / 1000                    # seconds since the last frame (max 60 fps)
    for event in pygame.event.get():              # 1. events
        if event.type == pygame.QUIT:
            running = False
    keys = pygame.key.get_pressed()               # 2. update
    player.x += (keys[pygame.K_RIGHT] - keys[pygame.K_LEFT]) * speed * dt
    player.y += (keys[pygame.K_DOWN] - keys[pygame.K_UP]) * speed * dt
    player.clamp_ip(screen.get_rect())
    if player.colliderect(coin):
        score += 1
        coin.topleft = (random.randint(0, 464), random.randint(0, 304))
    screen.fill((18, 53, 91))                     # 3. draw
    pygame.draw.ellipse(screen, (255, 200, 0), coin)
    pygame.draw.rect(screen, (240, 240, 240), player, border_radius=8)
    screen.blit(font.render(f"Score: {score}", True, (255, 255, 255)), (10, 10))
    pygame.display.flip()
pygame.quit()` },
    { how: { en: `- **tkinter** builds the window from **widgets** (Label, Entry, Button) placed with \`pack\` (or \`grid\`/\`place\`). \`command=calculate\` registers a **callback**; \`mainloop()\` waits for clicks and calls it. \`StringVar\` updates the label automatically when set.
- **pygame** runs the game loop itself. \`clock.tick(60)\` limits the speed to 60 frames per second and returns the milliseconds since the last frame; multiplying speed by \`dt\` makes movement the same on fast and slow computers.
- \`Rect\` objects handle positions, \`clamp_ip\` keeps the player on screen and \`colliderect\` detects touching the coin, the same maths as the collision exercise below.
- Drawing happens on a hidden buffer; \`display.flip()\` shows the finished frame at once (no flicker).`,
      hi: `- **tkinter** window ko **widgets** (Label, Entry, Button) se banata hai jo \`pack\` (ya \`grid\`/\`place\`) se rakhe jaate hain. \`command=calculate\` ek **callback** register karta hai; \`mainloop()\` clicks ka intezaar karke use bulata hai. \`StringVar\` set hone par label apne aap update karta hai.
- **pygame** game loop khud chalata hai. \`clock.tick(60)\` speed ko 60 frames per second tak rokta hai aur pichhle frame se beete milliseconds lautata hai; speed ko \`dt\` se guna karne se movement tez aur dheeme computers par ek jaisa hota hai.
- \`Rect\` objects positions sambhalte hain, \`clamp_ip\` player ko screen par rakhta hai aur \`colliderect\` coin chhoona pakadta hai, neeche wali collision exercise jaisa hi maths.
- Drawing chhupe buffer par hoti hai; \`display.flip()\` poora frame ek saath dikhata hai (bina tim-timaahat).` } },

    { h: { en: 'Game logic you can test (runs here)', hi: 'Test ho sakne wala game logic (yahin chalta hai)' } },
    { title: { en: 'A text-mode coin game: model, controller and view', hi: 'Text-mode coin game: model, controller aur view' },
      code: c`GRID = 5
MOVES = {"up": (0, -1), "down": (0, 1), "left": (-1, 0), "right": (1, 0)}

def move(pos, key):                                    # controller: key → new position
    dx, dy = MOVES.get(key, (0, 0))
    x, y = pos
    return (min(max(x + dx, 0), GRID - 1), min(max(y + dy, 0), GRID - 1))

def render(pos, coins):                                # view: model → text
    return "\n".join(
        " ".join("P" if (x, y) == pos else "$" if (x, y) in coins else "." for x in range(GRID))
        for y in range(GRID))

pos, coins, score = (0, 0), {(2, 0), (2, 2), (4, 4)}, 0
for key in ["right", "right", "down", "down", "left", "up", "jump"]:
    pos = move(pos, key)
    if pos in coins:                                   # rule: collect a coin
        coins.remove(pos)
        score += 1
print("score", score, "at", pos)
print(render(pos, coins))` },
    { how: { en: `- **Lines 4–7 (controller)** a dictionary turns keys into direction vectors; unknown keys don't move; \`min/max\` keep the player inside the grid (like \`clamp_ip\`).
- **Lines 9–12 (view)** builds the picture from the model; a pygame version would draw rectangles instead of letters, and nothing else would change.
- **Lines 14–19 (model + rules)** right, right reaches (2, 0) and takes a coin, down, down reaches (2, 2) for another; "jump" is ignored → score 2 at (1, 1), and the grid shows only the last coin at the bottom-right.`,
      hi: `- **Line 4–7 (controller)** dictionary keys ko disha vectors mein badalta hai; anjaan keys nahi hilaati; \`min/max\` player ko grid ke andar rakhte hain (\`clamp_ip\` jaisa).
- **Line 9–12 (view)** model se tasveer banata hai; pygame version letters ki jagah rectangles draw karta, aur kuch nahi badalta.
- **Line 14–19 (model + niyam)** right, right (2, 0) par coin leta hai, down, down (2, 2) par ek aur; "jump" nazarandaaz → score 2 at (1, 1), aur grid mein sirf neeche-daayein aakhri coin dikhta hai.` } },

    { h: { en: 'Practice: quick check', hi: 'Practice: jaldi check' } },
    { quiz: [
      { q: { en: 'Why multiply speed by `dt` (seconds since last frame) in a game loop?', hi: 'Game loop mein speed ko `dt` (pichhle frame se seconds) se guna kyun?' }, options: [{ en: 'So movement is the same speed on fast and slow computers', hi: 'Taaki tez aur dheeme computers par movement ki speed ek jaisi ho' }, { en: 'To make the game use less memory', hi: 'Game kam memory le' }, { en: 'pygame requires it', hi: 'pygame iski maang karta hai' }], answer: 0, why: { en: 'Frame rates differ between machines.', hi: 'Machines ke frame rates alag hote hain.' } },
      { q: { en: 'In tkinter, what does `root.mainloop()` do?', hi: 'tkinter mein `root.mainloop()` kya karta hai?' }, options: [{ en: 'Runs the event loop: waits for clicks/keys and calls callbacks', hi: 'Event loop chalata hai: clicks/keys ka intezaar karke callbacks bulata hai' }, { en: 'Closes the window', hi: 'Window band karta hai' }, { en: 'Draws one frame', hi: 'Ek frame draw karta hai' }], answer: 0, why: { en: 'Code after it runs only when the window closes.', hi: 'Iske baad ka code window band hone par hi chalta hai.' } },
      { q: { en: 'Two rectangles (x, y, w, h): (0, 0, 10, 10) and (10, 0, 5, 5). Do they overlap (share area)?', hi: 'Do rectangles (x, y, w, h): (0, 0, 10, 10) aur (10, 0, 5, 5). Kya overlap karte hain (area share)?' }, options: [{ en: 'No, they only touch at an edge', hi: 'Nahi, sirf kinaare par chhoote hain' }, { en: 'Yes', hi: 'Haan' }], answer: 0, why: { en: 'The first ends where the second starts.', hi: 'Pehla wahan khatam jahan doosra shuru.' } },
      { q: { en: 'Why keep game rules separate from pygame/tkinter code?', hi: 'Game niyam pygame/tkinter code se alag kyun?' }, options: [{ en: 'They can be tested without a window and reused with another UI', hi: 'Bina window ke test aur doosre UI ke saath reuse ho sakte hain' }, { en: 'It makes graphics faster', hi: 'Graphics tez hote hain' }], answer: 0, why: { en: 'Model-view-controller.', hi: 'Model-view-controller.' } },
    ] },

    { h: { en: 'Practice: write the game and app logic', hi: 'Practice: game aur app ka logic likho' } },
    { exercise: { task: { en: 'Rectangle collision (used for every 2D game): `overlap(a, b)` for rectangles `(x, y, w, h)` returns True if they share any area (touching edges is not overlapping).', hi: 'Rectangle collision (har 2D game mein): rectangles `(x, y, w, h)` ke liye `overlap(a, b)` True lautaye agar wo koi area share karein (kinaare chhoona overlap nahi).' }, starter: 'def overlap(a, b):\n    pass\n',
      test: c`assert overlap((0, 0, 10, 10), (5, 5, 10, 10)) and not overlap((0, 0, 10, 10), (10, 0, 5, 5)) and not overlap((0, 0, 4, 4), (0, 5, 4, 4)) and overlap((0, 0, 10, 10), (2, 2, 2, 2))`, solution: 'def overlap(a, b):\n    ax, ay, aw, ah = a\n    bx, by, bw, bh = b\n    return ax < bx + bw and bx < ax + aw and ay < by + bh and by < ay + ah' } },
    { exercise: { task: { en: 'Circle collision: `circles_hit(c1, c2)` for circles `(x, y, r)` returns True when the distance between centres is less than the sum of the radii. Compare squared distances (no square root needed).', hi: 'Circle collision: circles `(x, y, r)` ke liye `circles_hit(c1, c2)` True lautaye jab centres ki doori radii ke jod se kam ho. Squared distances compare karo (square root nahi chahiye).' }, starter: 'def circles_hit(c1, c2):\n    pass\n',
      test: c`import linecache
assert "sqrt" not in "".join(linecache.getlines("main.py"))
assert circles_hit((0, 0, 5), (6, 0, 2)) and not circles_hit((0, 0, 5), (7, 0, 2)) and circles_hit((0, 0, 3), (3, 4, 2.5))`, solution: 'def circles_hit(c1, c2):\n    x1, y1, r1 = c1\n    x2, y2, r2 = c2\n    return (x1 - x2) ** 2 + (y1 - y2) ** 2 < (r1 + r2) ** 2' } },
    { exercise: { task: { en: 'Tic-tac-toe: `winner(board)` where board is a list of 3 strings like `["XO.", ".X.", "O.X"]` returns "X" or "O" if that player has 3 in a row (row, column or diagonal), "draw" if the board is full, else None.', hi: 'Tic-tac-toe: `winner(board)` jahan board `["XO.", ".X.", "O.X"]` jaisi 3 strings ki list hai, "X" ya "O" lautaye agar us player ke 3 ek line mein hon (row, column ya diagonal), board bhara ho to "draw", warna None.' }, starter: 'def winner(board):\n    pass\n',
      test: c`assert winner(["XO.", ".X.", "O.X"]) == "X" and winner(["OOO", "X.X", "X.."]) == "O" and winner(["XO.", "XO.", ".O."]) == "O"
assert winner(["XOX", "XOO", "OXX"]) == "draw" and winner(["X..", "...", "..."]) is None and winner(["..X", ".X.", "X.O"]) == "X"`, solution: 'def winner(board):\n    lines = list(board)\n    lines += ["".join(board[r][c] for r in range(3)) for c in range(3)]\n    lines.append("".join(board[i][i] for i in range(3)))\n    lines.append("".join(board[i][2 - i] for i in range(3)))\n    for p in "XO":\n        if p * 3 in lines:\n            return p\n    if all("." not in row for row in board):\n        return "draw"\n    return None' } },
    { exercise: { task: { en: 'Conway\'s Game of Life: `life_step(live)` takes a set of live cells `(x, y)` on an endless grid and returns the next generation: a live cell with 2 or 3 live neighbours survives; a dead cell with exactly 3 live neighbours is born.', hi: 'Conway ka Game of Life: `life_step(live)` anant grid par zinda cells `(x, y)` ka set leta hai aur agli peedhi lautata hai: 2 ya 3 zinda padosi wala zinda cell bachta hai; bilkul 3 zinda padosi wale mare cell mein janm hota hai.' }, starter: 'from collections import Counter\n\ndef life_step(live):\n    pass\n',
      test: c`blinker = {(0, 1), (1, 1), (2, 1)}
assert life_step(blinker) == {(1, 0), (1, 1), (1, 2)} and life_step(life_step(blinker)) == blinker
block = {(0, 0), (0, 1), (1, 0), (1, 1)}
assert life_step(block) == block and life_step({(5, 5)}) == set()`, solution: 'from collections import Counter\n\ndef life_step(live):\n    counts = Counter((x + dx, y + dy) for x, y in live for dx in (-1, 0, 1) for dy in (-1, 0, 1) if (dx, dy) != (0, 0))\n    return {cell for cell, n in counts.items() if n == 3 or (n == 2 and cell in live)}' } },
    { exercise: { task: { en: 'Snake: `snake_step(snake, direction, food, size)` where snake is a list of `(x, y)` from head to tail. Move the head one cell; if it hits a wall (outside 0..size-1) or its own body (the tail cell is safe, because the tail moves away) return `("dead", snake)`; if it eats the food the snake grows (tail stays) and returns `("ate", new_snake)`; otherwise the tail moves too: `("moved", new_snake)`.', hi: 'Snake: `snake_step(snake, direction, food, size)` jahan snake sir se poonchh tak `(x, y)` ki list hai. Sir ek cell khisakao; deewar (0..size-1 ke bahar) ya apne shareer se takraaye (poonchh wala cell surakshit, kyunki poonchh hat jaati hai) to `("dead", snake)`; khaana khaaye to snake badhe (poonchh rahe) aur `("ate", new_snake)`; warna poonchh bhi khiske: `("moved", new_snake)`.' }, starter: 'DIRS = {"up": (0, -1), "down": (0, 1), "left": (-1, 0), "right": (1, 0)}\n\ndef snake_step(snake, direction, food, size):\n    pass\n',
      test: c`s = [(2, 2), (1, 2), (0, 2)]
assert snake_step(s, "right", (9, 9), 5) == ("moved", [(3, 2), (2, 2), (1, 2)])
assert snake_step(s, "right", (3, 2), 5) == ("ate", [(3, 2), (2, 2), (1, 2), (0, 2)])
assert snake_step([(4, 0), (3, 0)], "right", (0, 0), 5)[0] == "dead" and snake_step([(1, 1), (1, 2), (2, 2), (2, 1), (3, 1)], "right", (0, 0), 5)[0] == "dead" and snake_step([(1, 1), (1, 2), (2, 2), (2, 1)], "right", (0, 0), 5)[0] == "moved"`, solution: 'DIRS = {"up": (0, -1), "down": (0, 1), "left": (-1, 0), "right": (1, 0)}\n\ndef snake_step(snake, direction, food, size):\n    dx, dy = DIRS[direction]\n    hx, hy = snake[0]\n    head = (hx + dx, hy + dy)\n    if not (0 <= head[0] < size and 0 <= head[1] < size) or head in snake[:-1]:\n        return "dead", snake\n    if head == food:\n        return "ate", [head] + snake\n    return "moved", [head] + snake[:-1]' } },
    { exercise: { task: { en: 'Physics: `step(ball, dt, gravity=980, floor=400, bounce=0.5)` where ball is a dict with "y" (pixels, down is positive) and "vy" (pixels/second). Apply gravity to vy, move y by vy × dt; if y goes below the floor, put it on the floor and reverse vy multiplied by `bounce`. Return a new dict with values rounded to 2.', hi: 'Physics: `step(ball, dt, gravity=980, floor=400, bounce=0.5)` jahan ball dict hai jisme "y" (pixels, neeche positive) aur "vy" (pixels/second). vy par gravity lagao, y ko vy × dt se khisakao; y floor se neeche jaaye to floor par rakho aur vy ko `bounce` se guna karke ulta karo. Values 2 round wala naya dict lautao.' }, starter: 'def step(ball, dt, gravity=980, floor=400, bounce=0.5):\n    pass\n',
      test: c`assert step({"y": 0, "vy": 0}, 0.1) == {"y": 9.8, "vy": 98.0}
assert step({"y": 395, "vy": 300}, 0.1) == {"y": 400, "vy": -199.0}
b = {"y": 0, "vy": 0}
for _ in range(200):
    b = step(b, 0.016)
assert b["y"] <= 400`, solution: 'def step(ball, dt, gravity=980, floor=400, bounce=0.5):\n    vy = ball["vy"] + gravity * dt\n    y = ball["y"] + vy * dt\n    if y > floor:\n        y = floor\n        vy = -vy * bounce\n    return {"y": round(y, 2), "vy": round(vy, 2)}' } },
    { exercise: { task: { en: 'Frame-rate independent movement: `position_after(start, speed, frame_times)` returns the x position (rounded to 1) after frames of the given durations in seconds, moving `speed` pixels per second. And `frames_needed(seconds, fps)` = whole frames for that time.', hi: 'Frame-rate se aazaad movement: `position_after(start, speed, frame_times)` diye seconds wale frames ke baad x position (1 round) lautaye, `speed` pixels per second se. Aur `frames_needed(seconds, fps)` = us samay ke poore frames.' }, starter: 'def position_after(start, speed, frame_times):\n    pass\n\ndef frames_needed(seconds, fps):\n    pass\n',
      test: c`fast = [1 / 60] * 60
slow = [1 / 20] * 20
assert position_after(0, 120, fast) == position_after(0, 120, slow) == 120.0 and position_after(10, 50, [0.5, 0.25]) == 47.5
assert frames_needed(2, 60) == 120 and frames_needed(0.5, 30) == 15`, solution: 'def position_after(start, speed, frame_times):\n    return round(start + sum(speed * dt for dt in frame_times), 1)\n\ndef frames_needed(seconds, fps):\n    return round(seconds * fps)' } },
    { exercise: { task: { en: 'Event handling like a GUI: `apply_events(state, events)` where state is a dict `{"x": 0, "paused": False, "score": 0}` and events are strings: "key:left"/"key:right" change x by ∓1 (ignored while paused), "key:p" toggles paused, "click:coin" adds 10 to score (ignored while paused), "quit" stops processing. Use a dict of handler functions. Return the final state.', hi: 'GUI jaisa event handling: `apply_events(state, events)` jahan state dict `{"x": 0, "paused": False, "score": 0}` aur events strings hain: "key:left"/"key:right" x ko ∓1 badlein (paused mein nazarandaaz), "key:p" paused palte, "click:coin" score mein 10 jode (paused mein nazarandaaz), "quit" process rok de. Handler functions ka dict use karo. Aakhri state lautao.' }, starter: 'def apply_events(state, events):\n    pass\n',
      test: c`s = apply_events({"x": 0, "paused": False, "score": 0}, ["key:right", "key:right", "click:coin", "key:p", "key:left", "click:coin", "key:p", "key:left", "quit", "key:right", "unknown"])
assert s == {"x": 1, "paused": False, "score": 10}`, solution: 'def apply_events(state, events):\n    state = dict(state)\n\n    def move(dx):\n        if not state["paused"]:\n            state["x"] += dx\n\n    def coin():\n        if not state["paused"]:\n            state["score"] += 10\n\n    def pause():\n        state["paused"] = not state["paused"]\n\n    handlers = {"key:left": lambda: move(-1), "key:right": lambda: move(1), "key:p": pause, "click:coin": coin}\n    for e in events:\n        if e == "quit":\n            break\n        handler = handlers.get(e)\n        if handler:\n            handler()\n    return state' } },
    { exercise: { task: { en: 'High scores: `add_score(path, name, score)` keeps the top 5 scores in a JSON file (a list of `[name, score]`, highest first, ties keep the earlier entry first) and returns the updated list; a missing file means no scores yet.', hi: 'High scores: `add_score(path, name, score)` JSON file mein top 5 scores rakhe (`[name, score]` ki list, sabse zyada pehle, barabari mein pehle wali entry pehle) aur updated list lautaye; file na ho matlab abhi koi score nahi.' }, starter: 'import json\nimport os\n\ndef add_score(path, name, score):\n    pass\n',
      test: c`import os
if os.path.exists("hs.json"): os.remove("hs.json")
for n, s in [("Asha", 50), ("Ravi", 80), ("Meena", 50), ("Kiran", 95), ("Arjun", 10), ("Dev", 60)]:
    top = add_score("hs.json", n, s)
assert top == [["Kiran", 95], ["Ravi", 80], ["Dev", 60], ["Asha", 50], ["Meena", 50]]
assert add_score("hs.json", "Zoya", 5) == top`, solution: 'import json\nimport os\n\ndef add_score(path, name, score):\n    scores = []\n    if os.path.exists(path):\n        with open(path) as f:\n            scores = json.load(f)\n    scores.append([name, score])\n    scores = sorted(scores, key=lambda s: -s[1])[:5]\n    with open(path, "w") as f:\n        json.dump(scores, f)\n    return scores' } },
    { exercise: { task: { en: 'Calculator app logic (what a tkinter calculator\'s buttons call): class `Calculator` with `press(key)` for digits "0"–"9", ".", "+", "-", "*", "/", "=", "C" and a `display` attribute (starts "0"). "=" evaluates left to right (no precedence, like a basic calculator); division by zero shows "Error"; results that are whole numbers show without ".0".', hi: 'Calculator app ka logic (tkinter calculator ke buttons jo bulaate hain): class `Calculator` jisme digits "0"–"9", ".", "+", "-", "*", "/", "=", "C" ke liye `press(key)` aur `display` attribute ("0" se shuru) ho. "=" baayein se daayein hisaab kare (precedence nahi, saadhe calculator jaisa); zero se bhaag par "Error"; poore number wale results ".0" ke bina dikhen.' }, starter: 'class Calculator:\n    def __init__(self):\n        self.display = "0"\n',
      test: c`def run(keys):
    c_ = Calculator()
    for k in keys: c_.press(k)
    return c_.display
assert run("12+3=") == "15" and run("2+3*4=") == "20" and run("7/2=") == "3.5" and run("5/0=") == "Error" and run("1.5+1.5=") == "3" and run("9C4=") == "4" and run("") == "0" and run("10-4-1=") == "5"`, solution: 'class Calculator:\n    def __init__(self):\n        self.display = "0"\n        self._total = None\n        self._op = None\n        self._typing = ""\n\n    def _apply(self, value):\n        if self._total is None or self._op is None:\n            return value\n        if self._op == "/" and value == 0:\n            raise ZeroDivisionError\n        return {"+": self._total + value, "-": self._total - value, "*": self._total * value, "/": self._total / value if value else 0}[self._op]\n\n    def _show(self, number):\n        self.display = str(int(number)) if float(number).is_integer() else str(number)\n\n    def press(self, key):\n        if key == "C":\n            self.__init__()\n        elif key.isdigit() or key == ".":\n            self._typing += key\n            self.display = self._typing\n        elif key in "+-*/=":\n            try:\n                value = float(self._typing) if self._typing else (self._total or 0)\n                self._total = self._apply(value)\n            except ZeroDivisionError:\n                self.__init__()\n                self.display = "Error"\n                return\n            self._typing = ""\n            self._op = None if key == "=" else key\n            self._show(self._total)' } },
    { exercise: { task: { en: 'Random level that is the same every time for a seed: `make_level(size, n_coins, walls, seed)` places `n_coins` coins at distinct random cells that are not walls, using `random.Random(seed)` (not the global random). Return the sorted list of coin cells.', hi: 'Seed ke liye har baar same random level: `make_level(size, n_coins, walls, seed)` `n_coins` coins ko alag random cells par rakhe jo deewar na hon, `random.Random(seed)` se (global random nahi). Coin cells ki sorted list lautao.' }, starter: 'import random\n\ndef make_level(size, n_coins, walls, seed):\n    pass\n',
      test: c`walls = {(0, 0), (1, 1), (2, 2)}
a = make_level(4, 5, walls, seed=7)
assert a == make_level(4, 5, walls, seed=7) and len(a) == 5 and len(set(a)) == 5 and not set(a) & walls and all(0 <= x < 4 and 0 <= y < 4 for x, y in a)
assert make_level(4, 13, walls, 1) == sorted({(x, y) for x in range(4) for y in range(4)} - walls)`, solution: 'import random\n\ndef make_level(size, n_coins, walls, seed):\n    rng = random.Random(seed)\n    free = [(x, y) for x in range(size) for y in range(size) if (x, y) not in walls]\n    return sorted(rng.sample(free, n_coins))' } },
    { exercise: { task: { en: 'Enemy AI: `steps_to_player(grid, start, goal)` returns the fewest moves (up/down/left/right) from start to goal on a grid of strings where "#" is a wall, using breadth-first search; -1 if unreachable.', hi: 'Dushman AI: `steps_to_player(grid, start, goal)` strings ke grid par jahan "#" deewar hai, start se goal tak sabse kam moves (up/down/left/right) breadth-first search se lautaye; na pahunch sake to -1.' }, starter: 'from collections import deque\n\ndef steps_to_player(grid, start, goal):\n    pass\n',
      test: c`g = ["....#", ".##.#", "...#.", "#...."]
assert steps_to_player(g, (0, 0), (4, 3)) == 7 and steps_to_player(g, (0, 0), (0, 0)) == 0 and steps_to_player(g, (0, 0), (4, 0)) == -1`, solution: 'from collections import deque\n\ndef steps_to_player(grid, start, goal):\n    h, w = len(grid), len(grid[0])\n    q = deque([(start, 0)])\n    seen = {start}\n    while q:\n        (x, y), d = q.popleft()\n        if (x, y) == goal:\n            return d\n        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n            nx, ny = x + dx, y + dy\n            if 0 <= nx < w and 0 <= ny < h and grid[ny][nx] != "#" and (nx, ny) not in seen:\n                seen.add((nx, ny))\n                q.append(((nx, ny), d + 1))\n    return -1' } },
    { exercise: { task: { en: 'MVC to-do app model: class `TodoModel` with `add(text)`, `toggle(i)` (done ↔ not done), `remove(i)` and `subscribe(callback)`; after every change it calls each callback with the list of `(text, done)` tuples. Then `render(items)` (the view) returns lines like "[x] text" / "[ ] text".', hi: 'MVC to-do app ka model: class `TodoModel` jisme `add(text)`, `toggle(i)` (done ↔ not done), `remove(i)` aur `subscribe(callback)`; har badlaav ke baad har callback ko `(text, done)` tuples ki list ke saath bulaye. Phir `render(items)` (view) "[x] text" / "[ ] text" jaisi lines lautaye.' }, starter: 'class TodoModel:\n    pass\n\ndef render(items):\n    pass\n',
      test: c`m = TodoModel()
screens = []
m.subscribe(lambda items: screens.append(render(items)))
m.add("buy milk"); m.add("revise loops"); m.toggle(1); m.remove(0)
assert screens == [["[ ] buy milk"], ["[ ] buy milk", "[ ] revise loops"], ["[ ] buy milk", "[x] revise loops"], ["[x] revise loops"]]`, solution: 'class TodoModel:\n    def __init__(self):\n        self._items = []\n        self._subscribers = []\n\n    def subscribe(self, callback):\n        self._subscribers.append(callback)\n\n    def _changed(self):\n        snapshot = [tuple(i) for i in self._items]\n        for cb in self._subscribers:\n            cb(snapshot)\n\n    def add(self, text):\n        self._items.append([text, False])\n        self._changed()\n\n    def toggle(self, i):\n        self._items[i][1] = not self._items[i][1]\n        self._changed()\n\n    def remove(self, i):\n        del self._items[i]\n        self._changed()\n\ndef render(items):\n    return [f"[{\'x\' if done else \' \'}] {text}" for text, done in items]' } },
    { exercise: { task: { en: 'Hangman: class `Hangman(word, lives=6)` with `guess(letter)` returning "repeat", "hit", "miss", "won" or "lost", and `masked()` showing the word with unknown letters as "_" ("p_th_n"). Letters are case-insensitive.', hi: 'Hangman: class `Hangman(word, lives=6)` jisme `guess(letter)` "repeat", "hit", "miss", "won" ya "lost" lautaye, aur `masked()` shabd ko anjaan letters "_" ke saath dikhaye ("p_th_n"). Letters case-insensitive.' }, starter: 'class Hangman:\n    pass\n',
      test: c`h = Hangman("Python", lives=2)
assert h.guess("p") == "hit" and h.masked() == "p_____" and h.guess("P") == "repeat" and h.guess("z") == "miss"
assert [h.guess(c_) for c_ in "ytho"] == ["hit", "hit", "hit", "hit"] and h.guess("n") == "won" and h.masked() == "python"
g = Hangman("go", lives=2)
assert g.guess("a") == "miss" and g.guess("b") == "lost"`, solution: 'class Hangman:\n    def __init__(self, word, lives=6):\n        self.word = word.lower()\n        self.lives = lives\n        self.guessed = set()\n\n    def masked(self):\n        return "".join(ch if ch in self.guessed else "_" for ch in self.word)\n\n    def guess(self, letter):\n        letter = letter.lower()\n        if letter in self.guessed:\n            return "repeat"\n        self.guessed.add(letter)\n        if letter in self.word:\n            return "won" if "_" not in self.masked() else "hit"\n        self.lives -= 1\n        return "lost" if self.lives <= 0 else "miss"' } },
    { exercise: { task: { en: 'Text-mode screen (like curses): `draw(width, height, sprites)` returns a list of strings filled with "." where `sprites` is a list of `(x, y, char)`; later sprites draw over earlier ones and anything outside the screen is skipped (clipping).', hi: 'Text-mode screen (curses jaisa): `draw(width, height, sprites)` "." se bhari strings ki list lautaye jahan `sprites` `(x, y, char)` ki list hai; baad wale sprites pehle walon ke upar draw hon aur screen ke bahar ka sab chhod do (clipping).' }, starter: 'def draw(width, height, sprites):\n    pass\n',
      test: c`assert draw(4, 3, [(0, 0, "P"), (3, 2, "$"), (9, 9, "X"), (0, 0, "@"), (-1, 1, "Z")]) == ["@...", "....", "...$"] and draw(2, 1, []) == [".."]`, solution: 'def draw(width, height, sprites):\n    screen = [["."] * width for _ in range(height)]\n    for x, y, ch in sprites:\n        if 0 <= x < width and 0 <= y < height:\n            screen[y][x] = ch\n    return ["".join(row) for row in screen]' } },
  ],
};
