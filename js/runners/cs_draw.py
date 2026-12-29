"""Compares two turtle drawings by what one sees: the way, the order and the direction of the drawing do not matter.

Both drawings are painted onto a small grid. Every painted field needs a field of the same colour close to it in the
other drawing. Colours count only when the model answer sets colours. A drawing that never names a place (goto, setx,
write ...) may also lie elsewhere, be turned or mirrored.
"""
import math
import re
import sys

import turtle

NEAR = 3  # fields


def _read(data):
    """The visible things of a drawing in painting order: (kind, ...) with colours as (r, g, b)."""
    items, open_fill = [], {}
    for op in data["ops"]:
        kind, who = op[0], op[1] if len(op) > 1 else None
        if kind == "line":
            if op[2:4] != op[4:6]:
                items.append(["line", who, op[2:6], turtle.rgb(op[6]), op[7]])
        elif kind == "dot":
            items.append(["dot", who, op[2], op[3], op[4] / 2, turtle.rgb(op[5])])
        elif kind == "bfill":
            items.append(None)
            open_fill[who] = len(items) - 1
        elif kind == "fill":
            items[open_fill.pop(who, 0) if who in open_fill else len(items) - 1] = ["fill", who, op[2], turtle.rgb(op[3])]
        elif kind == "stamp":
            a = math.radians(op[4] - 90)
            c, s = math.cos(a), math.sin(a)
            pts = [(op[2] + x * op[8] * c - y * op[9] * s, op[3] + x * op[8] * s + y * op[9] * c) for x, y in op[7]]
            items.append(["fill", who, pts, turtle.rgb(op[5]), op[11]])
        elif kind == "unstamp":
            items = [x if not (x and x[0] == "fill" and len(x) > 4 and x[4] == op[2]) else None for x in items]
        elif kind == "text":
            items.append(["text", who, op[2], op[3], str(op[4]).strip(), turtle.rgb(op[5]), op[7], op[6]])
        elif kind == "clear":
            items = [x if not (x and x[1] == who) else None for x in items]
    return [x for x in items if x]


def _moved(items, angle, mirror, dx, dy):
    a = math.radians(angle)
    c, s = math.cos(a), math.sin(a)

    def go(x, y):
        x = -x if mirror else x
        return x * c - y * s + dx, x * s + y * c + dy

    out = []
    for i in items:
        if i[0] == "line":
            out.append([*i[:2], [*go(*i[2][:2]), *go(*i[2][2:])], *i[3:]])
        elif i[0] == "fill":
            out.append([*i[:2], [go(*p) for p in i[2]], *i[3:]])
        else:
            out.append([*i[:2], *go(i[2], i[3]), *i[4:]])
    return out


def _box(items):
    xs, ys = [], []
    for i in items:
        if i[0] == "line":
            xs += i[2][0], i[2][2]
            ys += i[2][1], i[2][3]
        elif i[0] == "fill":
            xs += [p[0] for p in i[2]]
            ys += [p[1] for p in i[2]]
        elif i[0] == "dot":
            xs += i[2] - i[4], i[2] + i[4]
            ys += i[3] - i[4], i[3] + i[4]
    return (min(xs), min(ys), max(xs), max(ys)) if xs else (0, 0, 0, 0)


class _Paper:
    """A small picture: one byte per field, 0 = nothing."""

    def __init__(self, box, scale, colours, use_colour):
        self.x0, self.y0, self.k = box[0] - 8 / scale, box[1] - 8 / scale, scale
        self.w, self.h = int((box[2] - box[0]) * scale) + 17, int((box[3] - box[1]) * scale) + 17
        self.rows = [bytearray(self.w) for _ in range(self.h)]
        self.colours, self.use = colours, use_colour

    def ink(self, c):
        if not self.use:
            return 1
        for i, d in enumerate(self.colours):
            if max(abs(a - b) for a, b in zip(c, d)) <= 12:
                return i
        if len(self.colours) < 255:
            self.colours.append(c)
            return len(self.colours) - 1
        return min(range(1, 255), key=lambda i: sum(abs(a - b) for a, b in zip(c, self.colours[i])))

    def poly(self, pts, ink):
        P = [((x - self.x0) * self.k, (y - self.y0) * self.k) for x, y in pts]
        n = len(P)
        lo, hi = max(0, math.floor(min(p[1] for p in P))), min(self.h - 1, math.ceil(max(p[1] for p in P)))
        edges = [(P[i], P[(i + 1) % n]) for i in range(n) if P[i][1] != P[(i + 1) % n][1]]
        for r in range(lo, hi + 1):
            y = r + 0.5
            cross = []
            for (x1, y1), (x2, y2) in edges:
                if (y1 <= y < y2) or (y2 <= y < y1):
                    cross.append((x1 + (y - y1) * (x2 - x1) / (y2 - y1), 1 if y2 > y1 else -1))
            cross.sort()
            wind, start, row = 0, 0.0, self.rows[r]
            for x, d in cross:
                if wind == 0:
                    start = x
                wind += d
                if wind == 0:
                    a, b = max(0, round(start)), min(self.w, round(x))
                    if b > a:
                        row[a:b] = bytes((ink,)) * (b - a)

    def disc(self, x, y, r, ink):
        cx, cy, r = (x - self.x0) * self.k, (y - self.y0) * self.k, max(r * self.k, 0.6)
        for q in range(max(0, math.floor(cy - r)), min(self.h - 1, math.ceil(cy + r)) + 1):
            d = r * r - (q + 0.5 - cy) ** 2
            if d > 0:
                a, b = max(0, round(cx - math.sqrt(d))), min(self.w, max(round(cx + math.sqrt(d)), round(cx - math.sqrt(d)) + 1))
                if b > a:
                    self.rows[q][a:b] = bytes((ink,)) * (b - a)

    def line(self, x1, y1, x2, y2, width, ink):
        wide = width * self.k
        if wide > 1.8:
            long = math.hypot(x2 - x1, y2 - y1) or 1
            nx, ny = -(y2 - y1) / long * width / 2, (x2 - x1) / long * width / 2
            self.poly([(x1 + nx, y1 + ny), (x2 + nx, y2 + ny), (x2 - nx, y2 - ny), (x1 - nx, y1 - ny)], ink)
            self.disc(x1, y1, width / 2, ink)
            self.disc(x2, y2, width / 2, ink)
            return
        ax, ay, bx, by = (x1 - self.x0) * self.k, (y1 - self.y0) * self.k, (x2 - self.x0) * self.k, (y2 - self.y0) * self.k
        n = max(1, math.ceil(max(abs(bx - ax), abs(by - ay))))
        rows, w, h = self.rows, self.w, self.h
        for i in range(n + 1):
            c, r = int(ax + (bx - ax) * i / n), int(ay + (by - ay) * i / n)
            if 0 <= r < h and 0 <= c < w:
                rows[r][c] = ink

    def paint(self, items, ground):
        for i in items:
            if i[0] == "line":
                self.line(*i[2], i[4], self.ink(i[3]) if self.use else 1)
            elif i[0] == "dot":
                self.disc(i[2], i[3], i[4], self.ink(i[5]) if self.use else 1)
            elif i[0] == "fill":
                self.poly(i[2], self.ink(i[3]) if self.use else 1)
        if self.use and ground is not None:  # painting in the colour of the paper is not to be seen
            g = self.ink(ground)
            table = bytes(0 if v == g else v for v in range(256))
            self.rows = [r.translate(table) for r in self.rows]
        return self


def _miss(a, b, alike):
    """Painted fields of a without a partner in b: how many are painted, and the fields that miss one."""
    ink, lost = 0, []
    rows, h, w = b.rows, b.h, b.w
    for r, row in enumerate(a.rows):
        if not any(row):
            continue
        same = rows[r]
        for c, v in enumerate(row):
            if v:
                ink += 1
                if same[c] == v:
                    continue
                ok = alike[v]
                for q in range(max(0, r - NEAR), min(h, r + NEAR + 1)):
                    if any(u in ok for u in rows[q][max(0, c - NEAR):c + NEAR + 1]):
                        break
                else:
                    lost.append((r, c, v))
    return ink, lost


def _same(mine, want, use, ground_a, ground_b):
    box = _box(want)
    m = _box(mine)
    box = min(box[0], m[0]), min(box[1], m[1]), max(box[2], m[2]), max(box[3], m[3])
    size = max(box[2] - box[0], box[3] - box[1], 1)
    scale = min(1.0, 260 / size)
    colours = [(-99, -99, -99)] if use else []
    a = _Paper(box, scale, colours, use).paint(mine, ground_a)
    b = _Paper(box, scale, colours, use).paint(want, ground_b)
    alike = {i: {j for j, d in enumerate(colours) if j and max(abs(p - q) for p, q in zip(c, d)) <= 40} for i, c in enumerate(colours)} if use else {1: {1}}
    ink_b, lost_b = _miss(b, a, alike)
    ink_a, lost_a = _miss(a, b, alike)
    limit = max(5, 0.012 * max(ink_b, 1))
    return (len(lost_b) <= limit and len(lost_a) <= limit), lost_b, lost_a, a, b


def _angles(items):
    lines = [(math.hypot(i[2][2] - i[2][0], i[2][3] - i[2][1]), math.degrees(math.atan2(i[2][3] - i[2][1], i[2][2] - i[2][0])) % 180) for i in items if i[0] == "line"]
    if not lines:
        return [0]
    top = max(n for n, _ in lines)
    out = []
    for n, a in lines:
        if n >= 0.93 * top and all(min(abs(a - b), 180 - abs(a - b)) > 1 for b in out):
            out.append(a)
        if len(out) >= 8:
            break
    return out


def _free(mine, want, use, ga, gb):
    """Is it the same picture at another place, turned or mirrored?"""
    w = _box(want)
    mid = (w[0] + w[2]) / 2, (w[1] + w[3]) / 2
    goal = _angles(want)[0]
    tried = set()
    for mirror in (False, True):
        for a in _angles(mine):
            for turn in (goal - (180 - a if mirror else a), goal - (180 - a if mirror else a) + 180):
                turn = round(turn, 1) % 360
                if (mirror, turn) in tried:
                    continue
                tried.add((mirror, turn))
                b = _box(_moved(mine, turn, mirror, 0, 0))
                if abs((b[2] - b[0]) - (w[2] - w[0])) > 5 or abs((b[3] - b[1]) - (w[3] - w[1])) > 5:
                    continue
                if _same(_moved(mine, turn, mirror, mid[0] - (b[0] + b[2]) / 2, mid[1] - (b[1] + b[3]) / 2), want, use, ga, gb)[0]:
                    return True
    return False


def _name(c):
    best = min(turtle.COLOURS, key=lambda n: sum((a - b) ** 2 for a, b in zip(turtle.rgb(n), c)))
    return best


def run_model(sol, rt):
    """The drawing of the model answer. The learner's drawing stays untouched."""
    import cs_checks

    keep = [list(turtle._ops), list(turtle._turtles), dict(turtle._screen), dict(turtle._events), turtle._default]
    main = sys.modules.get("__main__")
    try:
        turtle._reset_all()
        with cs_checks._Quiet():
            try:
                rt._exec_main(sol)
            except SystemExit:
                pass
        return turtle._export() or {"ops": [], "bg": turtle._screen["bg"], "w": 400, "h": 400}
    finally:
        turtle._reset_all()
        turtle._ops.extend(keep[0])
        turtle._turtles.extend(keep[1])
        turtle._screen.update(keep[2])
        turtle._events.update(keep[3])
        turtle._default = keep[4]
        sys.modules["__main__"] = main


COLOUR = r"\b(?:pen|fill|bg)?colou?r\s*\(|\.dot\([^()]*,|\bdot\([^()]*,|colou?r\s*="
PLACE = r"\b(?:goto|setpos|setposition|setx|sety|home|teleport|setheading|seth|write|stamp|distance|towards)\s*\("


def compare(sol, rt, say, how=1):
    data = turtle._export()
    if not data or not any(op[0] in ("line", "dot", "text", "stamp", "fill") for op in data["ops"]):
        raise AssertionError(say("Your turtle has not drawn anything yet.", "Aapke turtle ne abhi kuch nahi banaya."))
    want = run_model(sol, rt)
    plain = re.sub(r"(?m)#[^\n\"']*$", "", sol)
    use = bool(re.search(COLOUR, plain))
    fixed = bool(re.search(PLACE, plain)) and how != "free"
    a, b = _read(data), _read(want)

    def stop(en, hi):
        raise AssertionError(say(en, hi))

    if re.search(r"\bbgcolor\s*\(", plain) and turtle.rgb(data["bg"]) != turtle.rgb(want["bg"]):
        stop(f"The background is {_name(turtle.rgb(data['bg']))}, it should be {want['bg']} (bgcolor).", f"Background {_name(turtle.rgb(data['bg']))} hai, hona chahiye {want['bg']} (bgcolor).")
    for t in [i for i in b if i[0] == "text"]:
        near = [i for i in a if i[0] == "text" and i[4] == t[4]]
        if not near:
            stop(f"The text “{t[4]}” is missing (write).", f"Text “{t[4]}” nahi hai (write).")
        if fixed and not any(abs(i[2] - t[2]) <= 25 + (0 if i[7] == t[7] else 60) and abs(i[3] - t[3]) <= 20 for i in near):
            stop(f"The text “{t[4]}” is at ({near[0][2]:g}, {near[0][3]:g}), it should be at ({t[2]:g}, {t[3]:g}).", f"Text “{t[4]}” ({near[0][2]:g}, {near[0][3]:g}) par hai, hona chahiye ({t[2]:g}, {t[3]:g}) par.")
    a, b = [i for i in a if i[0] != "text"], [i for i in b if i[0] != "text"]
    if not b:
        return
    if not a:
        stop("Only the text is there. The drawing is missing.", "Sirf text hai. Drawing nahi hai.")
    ga, gb = turtle.rgb(data["bg"]), turtle.rgb(want["bg"])
    ok, lost, extra, pa, pb = _same(a, b, use, ga, gb)
    if ok or (not fixed and _free(a, b, use, ga, gb)):
        return
    A, B = _box(a), _box(b)
    size = lambda q: f"{q[2] - q[0]:.0f} × {q[3] - q[1]:.0f}"  # noqa: E731
    if use and _same(a, b, False, ga, gb)[0]:
        r, c, v = (lost or extra)[len(lost or extra) // 2]
        paper = pb if lost else pa
        x, y = paper.x0 + (c + 0.5) / paper.k, paper.y0 + (r + 0.5) / paper.k
        other = (pa if lost else pb).rows[r][c]
        other = _name(paper.colours[other]) if other else say("nothing", "kuch nahi")
        mine, goal = (other, _name(paper.colours[v])) if lost else (_name(paper.colours[v]), other)
        stop(f"The shapes are right, but a colour is not: near ({x:.0f}, {y:.0f}) you have {mine}, the goal has {goal}.", f"Shapes sahi hain, par ek colour nahi: ({x:.0f}, {y:.0f}) ke paas aapka {mine}, goal mein {goal}.")
    if abs((A[2] - A[0]) - (B[2] - B[0])) > 5 or abs((A[3] - A[1]) - (B[3] - B[1])) > 5:
        stop(f"Your drawing is {size(A)} big (wide × high), the goal is {size(B)}.", f"Aapki drawing {size(A)} badi hai (chaudi × oonchi), goal {size(B)}.")
    if fixed and (abs(A[0] - B[0]) > 5 or abs(A[1] - B[1]) > 5):
        stop(f"The drawing is at the wrong place: its lower left corner is at ({A[0]:.0f}, {A[1]:.0f}), it should be at ({B[0]:.0f}, {B[1]:.0f}).", f"Drawing galat jagah hai: neeche left kona ({A[0]:.0f}, {A[1]:.0f}) par hai, hona chahiye ({B[0]:.0f}, {B[1]:.0f}) par.")
    part, paper = (lost, pb) if len(lost) >= len(extra) else (extra, pa)
    r, c, v = part[len(part) // 2]
    x, y = paper.x0 + (c + 0.5) / paper.k, paper.y0 + (r + 0.5) / paper.k
    if part is lost:
        stop(f"Something is missing near ({x:.0f}, {y:.0f})" + (f": it should be {_name(paper.colours[v])} there" if use else "") + ". Compare your drawing with the goal picture.",
             f"({x:.0f}, {y:.0f}) ke paas kuch missing hai" + (f": wahan {_name(paper.colours[v])} hona chahiye" if use else "") + ". Apni drawing goal picture se milao.")
    stop(f"Near ({x:.0f}, {y:.0f}) your drawing has something that is not in the goal picture.", f"({x:.0f}, {y:.0f}) ke paas aapki drawing mein kuch hai jo goal picture mein nahi.")
