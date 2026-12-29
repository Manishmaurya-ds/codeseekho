"""A browser-friendly `turtle` module.

The classic turtle module needs a desktop window (tkinter), which a browser doesn't have. This one keeps the same
commands and records every move; the website then animates the drawing. Coordinates match classic turtle: (0, 0) is
the centre, y goes up, heading 0 points east and angles turn counter-clockwise. Programs with keys, clicks or timers
(onkey, onclick, ontimer) stay alive: the website sends the events to _tick() and draws what comes back.
"""
import json
import math
import sys

MOST = 60000  # moves of one program
MOST_FRAMES = 1200
_ops = []
_turtles = []
_screen = {}
_events = {}
_default = None

SHAPES = {
    "arrow": ((-10, 0), (10, 0), (0, 10)), "classic": ((0, 0), (-5, -9), (0, -7), (5, -9)), "square": ((10, -10), (10, 10), (-10, 10), (-10, -10)),
    "triangle": ((10, -5.77), (0, 11.55), (-10, -5.77)), "blank": ((0, 0),),
    "circle": ((10, 0), (9.51, 3.09), (8.09, 5.88), (5.88, 8.09), (3.09, 9.51), (0, 10), (-3.09, 9.51), (-5.88, 8.09), (-8.09, 5.88), (-9.51, 3.09), (-10, 0),
               (-9.51, -3.09), (-8.09, -5.88), (-5.88, -8.09), (-3.09, -9.51), (0, -10), (3.09, -9.51), (5.88, -8.09), (8.09, -5.88), (9.51, -3.09)),
    "turtle": ((0, 16), (-2, 14), (-1, 10), (-4, 7), (-7, 9), (-9, 8), (-6, 5), (-7, 1), (-5, -3), (-8, -6), (-6, -8), (-4, -5), (0, -7), (4, -5), (6, -8),
               (8, -6), (5, -3), (7, 1), (6, 5), (9, 8), (7, 9), (4, 7), (1, 10), (2, 14)),
}
_NAMES = (
    "aliceblue f0f8ff antiquewhite faebd7 aqua 00ffff aquamarine 7fffd4 azure f0ffff beige f5f5dc bisque ffe4c4 black 000000 blanchedalmond ffebcd blue 0000ff blueviolet 8a2be2 "
    "brown a52a2a burlywood deb887 cadetblue 5f9ea0 chartreuse 7fff00 chocolate d2691e coral ff7f50 cornflowerblue 6495ed cornsilk fff8dc crimson dc143c cyan 00ffff darkblue 00008b "
    "darkcyan 008b8b darkgoldenrod b8860b darkgray a9a9a9 darkgreen 006400 darkgrey a9a9a9 darkkhaki bdb76b darkmagenta 8b008b darkolivegreen 556b2f darkorange ff8c00 darkorchid 9932cc "
    "darkred 8b0000 darksalmon e9967a darkseagreen 8fbc8f darkslateblue 483d8b darkslategray 2f4f4f darkslategrey 2f4f4f darkturquoise 00ced1 darkviolet 9400d3 deeppink ff1493 "
    "deepskyblue 00bfff dimgray 696969 dimgrey 696969 dodgerblue 1e90ff firebrick b22222 floralwhite fffaf0 forestgreen 228b22 fuchsia ff00ff gainsboro dcdcdc ghostwhite f8f8ff "
    "gold ffd700 goldenrod daa520 gray 808080 green 008000 greenyellow adff2f grey 808080 honeydew f0fff0 hotpink ff69b4 indianred cd5c5c indigo 4b0082 ivory fffff0 khaki f0e68c "
    "lavender e6e6fa lavenderblush fff0f5 lawngreen 7cfc00 lemonchiffon fffacd lightblue add8e6 lightcoral f08080 lightcyan e0ffff lightgoldenrodyellow fafad2 lightgray d3d3d3 "
    "lightgreen 90ee90 lightgrey d3d3d3 lightpink ffb6c1 lightsalmon ffa07a lightseagreen 20b2aa lightskyblue 87cefa lightslategray 778899 lightslategrey 778899 lightsteelblue b0c4de "
    "lightyellow ffffe0 lime 00ff00 limegreen 32cd32 linen faf0e6 magenta ff00ff maroon 800000 mediumaquamarine 66cdaa mediumblue 0000cd mediumorchid ba55d3 mediumpurple 9370db "
    "mediumseagreen 3cb371 mediumslateblue 7b68ee mediumspringgreen 00fa9a mediumturquoise 48d1cc mediumvioletred c71585 midnightblue 191970 mintcream f5fffa mistyrose ffe4e1 "
    "moccasin ffe4b5 navajowhite ffdead navy 000080 oldlace fdf5e6 olive 808000 olivedrab 6b8e23 orange ffa500 orangered ff4500 orchid da70d6 palegoldenrod eee8aa palegreen 98fb98 "
    "paleturquoise afeeee palevioletred db7093 papayawhip ffefd5 peachpuff ffdab9 peru cd853f pink ffc0cb plum dda0dd powderblue b0e0e6 purple 800080 rebeccapurple 663399 red ff0000 "
    "rosybrown bc8f8f royalblue 4169e1 saddlebrown 8b4513 salmon fa8072 sandybrown f4a460 seagreen 2e8b57 seashell fff5ee sienna a0522d silver c0c0c0 skyblue 87ceeb slateblue 6a5acd "
    "slategray 708090 slategrey 708090 snow fffafa springgreen 00ff7f steelblue 4682b4 tan d2b48c teal 008080 thistle d8bfd8 tomato ff6347 turquoise 40e0d0 violet ee82ee "
    "violetred d02090 wheat f5deb3 white ffffff whitesmoke f5f5f5 yellow ffff00 yellowgreen 9acd32 lightgoldenrod eedd82 navyblue 000080 lightslateblue 8470ff").split()
COLOURS = dict(zip(_NAMES[::2], _NAMES[1::2]))


class TurtleGraphicsError(Exception):
    pass


class TurtleScreenError(Exception):
    pass


class Terminator(Exception):
    pass


class Vec2D(tuple):
    """A point or arrow (x, y) that can be added, subtracted, multiplied and turned."""

    def __new__(cls, x, y):
        return tuple.__new__(cls, (x, y))

    def __add__(self, o):
        return Vec2D(self[0] + o[0], self[1] + o[1])

    def __sub__(self, o):
        return Vec2D(self[0] - o[0], self[1] - o[1])

    def __mul__(self, o):
        return self[0] * o[0] + self[1] * o[1] if isinstance(o, Vec2D) else Vec2D(self[0] * o, self[1] * o)

    def __rmul__(self, o):
        return Vec2D(self[0] * o, self[1] * o)

    def __neg__(self):
        return Vec2D(-self[0], -self[1])

    def __abs__(self):
        return math.hypot(*self)

    def rotate(self, angle):
        a = math.radians(angle)
        return Vec2D(self[0] * math.cos(a) - self[1] * math.sin(a), self[0] * math.sin(a) + self[1] * math.cos(a))

    def __getnewargs__(self):
        return self[0], self[1]

    def __repr__(self):
        return "(%.2f,%.2f)" % self


def rgb(c):
    """(red, green, blue) of a colour that _color() made."""
    if c.startswith("rgb("):
        return tuple(int(v) for v in c[4:-1].split(","))
    h = c[1:] if c.startswith("#") else COLOURS.get(c.replace(" ", "").lower(), "000000")
    if len(h) == 3:
        h = "".join(v + v for v in h)
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def _color(c):
    if isinstance(c, (tuple, list)):
        if len(c) == 3 and all(isinstance(v, (int, float)) or hasattr(v, "__float__") for v in c):
            r, g, b = (float(v) for v in c)
            if _screen["mode"] == 1.0 and max(r, g, b) <= 1:
                r, g, b = (round(v * 255) for v in (r, g, b))
            if not all(0 <= v <= 255 for v in (r, g, b)):
                raise TurtleGraphicsError(f"bad color sequence: {c}")
            return f"rgb({int(r)},{int(g)},{int(b)})"
        raise TurtleGraphicsError("A colour tuple needs three numbers, like (255, 0, 0).")
    if not isinstance(c, str):
        raise TurtleGraphicsError(f"{c!r} is not a colour. Use a name like 'red' or a code like '#ff0000'.")
    c = c.strip()
    if c.startswith("#"):
        if len(c) in (4, 7) and all(v in "0123456789abcdefABCDEF" for v in c[1:]):
            return c
        raise TurtleGraphicsError(f"bad color string: {c}")
    name = c.replace(" ", "").lower()
    if name in COLOURS:
        return c if name == c.lower() else name
    base, digits = name.rstrip("0123456789"), name[len(name.rstrip("0123456789")):]
    if digits and base in ("gray", "grey") and int(digits) <= 100:
        v = round(int(digits) * 2.55)
        return f"rgb({v},{v},{v})"
    if digits in ("1", "2", "3", "4") and base in COLOURS:
        f = (1, 0.932, 0.804, 0.548)[int(digits) - 1]
        return "rgb(%d,%d,%d)" % tuple(round(v * f) for v in rgb(base))
    raise TurtleGraphicsError(f"bad color string: {c}")


def _put(op):
    _ops.append(op)
    if len(_ops) > MOST:
        _ops.pop()
        sys.exit(f"The drawing was stopped after {MOST} moves.")
    return op


def _reset_all():
    global _default
    _ops.clear()
    _turtles.clear()
    _screen.clear()
    _screen.update(bg="white", w=400, h=400, title="", mode=1.0, world=None, frames=0, tracer=1, clock=0.0, stamps=0, shapes={}, sleep=False)
    _events.clear()
    _events.update(keys={}, up={}, click=[], timers=[], n=0, on=False)
    _default = None


def _export():
    if not _ops and _screen["bg"] == "white":
        return None
    r = {"ops": list(_ops), "bg": _screen["bg"], "w": _screen["w"], "h": _screen["h"]}
    if _screen["world"]:
        r["world"] = _screen["world"]
    return r


def _undoable(f):
    """The whole action can be taken back with undo()."""
    def g(self, *a, **k):
        if self._busy:
            return f(self, *a, **k)
        self._busy, state, start = True, self._state(), len(_ops)
        try:
            return f(self, *a, **k)
        finally:
            self._busy = False
            self._past.append((state, _ops[start:]))
            if len(self._past) > 1000:
                del self._past[0]
    g.__name__, g.__doc__ = f.__name__, f.__doc__
    return g


class Turtle:
    def __init__(self, shape="classic", undobuffersize=1000, visible=True):
        if isinstance(undobuffersize, bool):  # Turtle(shape, visible)
            visible = undobuffersize
        self._x = self._y = self._h = 0.0
        self._down, self._pen, self._fill, self._size, self._speed = True, "black", "black", 1, 3
        self._visible, self._shape, self._stretch, self._tilt = visible, shape, (1, 1, 1), 0.0
        self._full, self._poly, self._own, self._busy, self._past, self._mine = 360.0, None, None, False, [], {}
        _points(shape)
        self._id = len(_turtles)
        _turtles.append(self)
        _put(["new", self._id, shape, visible])
        if shape in _screen["shapes"]:
            _put(["shape", self._id, shape, _points(shape)])

    def _state(self):
        return self._x, self._y, self._h, self._down, self._pen, self._fill, self._size, self._visible, self._shape, self._stretch, self._tilt, None if self._poly is None else list(self._poly)

    # --- moving
    @_undoable
    def forward(self, distance):
        rad = math.radians(self._h)
        self._move_to(self._x + distance * math.cos(rad), self._y + distance * math.sin(rad))

    def backward(self, distance):
        self.forward(-distance)

    def _move_to(self, x, y):
        x, y = float(x), float(y)
        if self._down:
            _put(["line", self._id, round(self._x, 2), round(self._y, 2), round(x, 2), round(y, 2), self._pen, self._size])
        else:
            _put(["move", self._id, round(x, 2), round(y, 2)])
        self._x, self._y = x, y
        if self._poly is not None:
            self._poly.append((round(x, 2), round(y, 2)))
        if self._own is not None:
            self._own.append((round(x, 2), round(y, 2)))

    @_undoable
    def goto(self, x, y=None):
        if y is None:
            x, y = _xy(x)
        self._move_to(x, y)

    @_undoable
    def teleport(self, x=None, y=None, *, fill_gap=False):
        down, poly = self._down, self._poly
        if poly is not None and not fill_gap:
            self.end_fill()
        self._down = False
        self._move_to(self._x if x is None else x, self._y if y is None else y)
        self._down = down
        if poly is not None and not fill_gap:
            self.begin_fill()

    @_undoable
    def setx(self, x):
        self._move_to(x, self._y)

    @_undoable
    def sety(self, y):
        self._move_to(self._x, y)

    @_undoable
    def home(self):
        self._move_to(0, 0)
        self._turn_to(0)

    @_undoable
    def left(self, angle):
        self._turn_to(self._h + angle * 360 / self._full)

    @_undoable
    def right(self, angle):
        self._turn_to(self._h - angle * 360 / self._full)

    @_undoable
    def setheading(self, angle):
        self._turn_to(angle * 360 / self._full)

    def _turn_to(self, angle):
        self._h = float(angle) % 360
        _put(["turn", self._id, round(self._h, 2)])

    @_undoable
    def circle(self, radius, extent=None, steps=None):
        extent = 360 if extent is None else extent * 360 / self._full
        steps = steps or max(12, min(120, int(abs(extent) / 6) + 1))
        step_angle = extent / steps
        step_len = 2 * radius * math.sin(math.radians(step_angle / 2))
        if radius < 0:
            step_len, step_angle = -step_len, -step_angle
        self._turn_to(self._h + step_angle / 2)
        for _ in range(steps):
            self.forward(step_len)
            self._turn_to(self._h + step_angle)
        self._turn_to(self._h - step_angle / 2)

    @_undoable
    def dot(self, size=None, *color):
        if not color and isinstance(size, (str, tuple)):
            size, color = None, (size,)
        size = size or max(self._size + 4, self._size * 2)
        c = _color(color[0] if len(color) == 1 else tuple(color)) if color else self._pen
        _put(["dot", self._id, round(self._x, 2), round(self._y, 2), size, c])

    @_undoable
    def write(self, arg, move=False, align="left", font=("Arial", 8, "normal")):
        if align.lower() not in ("left", "center", "right"):
            raise TurtleGraphicsError(f"align must be 'left', 'center' or 'right', not {align!r}")
        name, size, style = (list(font) + ["Arial", 8, "normal"][len(font):])[:3]
        _put(["text", self._id, round(self._x, 2), round(self._y, 2), str(arg), self._pen, align.lower(), size, style, name])
        if move:
            wide = len(str(arg)) * size * 0.75
            self.goto(self._x + {"left": wide, "center": wide / 2, "right": 0}[align.lower()], self._y)

    @_undoable
    def stamp(self):
        _screen["stamps"] += 1
        _put(["stamp", self._id, round(self._x, 2), round(self._y, 2), round(self._h + self._tilt, 2), self._fill, self._pen, _points(self._shape), *self._stretch, _screen["stamps"]])
        return _screen["stamps"]

    def clearstamp(self, stampid):
        _put(["unstamp", self._id, stampid])

    def clearstamps(self, n=None):
        ids = [op[-1] for op in _ops if op[0] == "stamp" and op[1] == self._id and ["unstamp", self._id, op[-1]] not in _ops]
        for i in ids if n is None else ids[:n] if n >= 0 else ids[n:]:
            self.clearstamp(i)

    def undo(self):
        """Take back the last action."""
        if not self._past:
            return
        state, ops = self._past.pop()
        for op in reversed(ops):
            for i in range(len(_ops) - 1, -1, -1):
                if _ops[i] is op:
                    del _ops[i]
                    break
        self._x, self._y, self._h, self._down, self._pen, self._fill, self._size, self._visible, self._shape, self._stretch, self._tilt, self._poly = state
        _put(["move", self._id, round(self._x, 2), round(self._y, 2)])
        _put(["turn", self._id, round(self._h, 2)])

    def undobufferentries(self):
        return len(self._past)

    def setundobuffer(self, size):
        self._past.clear()

    # --- measuring
    def degrees(self, fullcircle=360.0):
        self._full = float(fullcircle)

    def radians(self):
        self._full = 2 * math.pi

    def position(self):
        return Vec2D(round(self._x, 2), round(self._y, 2))

    def xcor(self):
        return round(self._x, 2)

    def ycor(self):
        return round(self._y, 2)

    def heading(self):
        return self._h * self._full / 360

    def distance(self, x, y=None):
        x, y = _xy(x) if y is None else (x, y)
        return math.hypot(x - self._x, y - self._y)

    def towards(self, x, y=None):
        x, y = _xy(x) if y is None else (x, y)
        return math.degrees(math.atan2(y - self._y, x - self._x)) % 360 * self._full / 360

    # --- pen
    def penup(self):
        self._down = False

    def pendown(self):
        self._down = True

    def isdown(self):
        return self._down

    def pensize(self, width=None):
        if width is None:
            return self._size
        self._size = width

    def pencolor(self, *args):
        if not args:
            return self._pen
        self._pen = _color(args[0] if len(args) == 1 else tuple(args))
        _put(["color", self._id, self._pen, self._fill])

    def fillcolor(self, *args):
        if not args:
            return self._fill
        self._fill = _color(args[0] if len(args) == 1 else tuple(args))
        _put(["color", self._id, self._pen, self._fill])

    def color(self, *args):
        if not args:
            return self._pen, self._fill
        if len(args) == 1:
            self.pencolor(args[0])
            self.fillcolor(args[0])
        elif len(args) == 2:
            self.pencolor(args[0])
            self.fillcolor(args[1])
        else:
            self.pencolor(tuple(args))
            self.fillcolor(tuple(args))

    def pen(self, pen=None, **values):
        if pen is None and not values:
            return {"shown": self._visible, "pendown": self._down, "pencolor": self._pen, "fillcolor": self._fill, "pensize": self._size, "speed": self._speed}
        for k, v in {**(pen or {}), **values}.items():
            {"shown": lambda: self.showturtle() if v else self.hideturtle(), "pendown": lambda: setattr(self, "_down", v), "pencolor": lambda: self.pencolor(v),
             "fillcolor": lambda: self.fillcolor(v), "pensize": lambda: self.pensize(v), "speed": lambda: self.speed(v)}.get(k, lambda: None)()

    def begin_fill(self):
        self._poly = [(round(self._x, 2), round(self._y, 2))]
        _put(["bfill", self._id])

    def end_fill(self):
        if self._poly and len(self._poly) > 2:
            _put(["fill", self._id, self._poly, self._fill])
        self._poly = None

    def filling(self):
        return self._poly is not None

    def begin_poly(self):
        self._own = [(round(self._x, 2), round(self._y, 2))]

    def end_poly(self):
        self._shot, self._own = tuple(self._own or ()), None

    def get_poly(self):
        return getattr(self, "_shot", None)

    # --- the turtle itself
    def hideturtle(self):
        self._visible = False
        _put(["vis", self._id, False])

    def showturtle(self):
        self._visible = True
        _put(["vis", self._id, True])

    def isvisible(self):
        return self._visible

    def shape(self, name=None):
        if name is None:
            return self._shape
        points = _points(name)
        self._shape = name
        _put(["shape", self._id, name, points])

    def shapesize(self, stretch_wid=None, stretch_len=None, outline=None):
        if stretch_wid is stretch_len is outline is None:
            return self._stretch
        w = self._stretch[0] if stretch_wid is None else stretch_wid
        long = (w if stretch_wid is not None else self._stretch[1]) if stretch_len is None else stretch_len
        self._stretch = (w, long, self._stretch[2] if outline is None else outline)
        _put(["size", self._id, *self._stretch])

    def resizemode(self, rmode=None):
        return "user"

    def tilt(self, angle):
        self.tiltangle(self._tilt + angle)

    def tiltangle(self, angle=None):
        if angle is None:
            return self._tilt
        self._tilt = float(angle) % 360
        _put(["tilt", self._id, self._tilt])

    settiltangle = tiltangle

    def speed(self, speed=None):
        if speed is None:
            return self._speed
        speed = {"fastest": 0, "fast": 10, "normal": 6, "slow": 3, "slowest": 1}.get(speed, speed)
        self._speed = speed if isinstance(speed, (int, float)) and 0.5 < speed < 10.5 else 0
        _put(["speed", self._id, self._speed])

    def clear(self):
        _put(["clear", self._id])
        self._past.clear()

    def reset(self):
        self.clear()
        self._down = False
        self._move_to(0, 0)
        self._turn_to(0)
        self._down, self._size = True, 1
        self._pen = self._fill = "black"
        _put(["color", self._id, "black", "black"])
        self._stretch, self._tilt = (1, 1, 1), 0.0
        _put(["size", self._id, 1, 1, 1])

    def clone(self):
        t = Turtle(self._shape, visible=self._visible)
        t._x, t._y, t._h, t._down, t._pen, t._fill, t._size, t._visible, t._shape, t._stretch, t._tilt, _ = self._state()
        t._speed, t._full = self._speed, self._full
        for op in (["move", t._id, round(t._x, 2), round(t._y, 2)], ["turn", t._id, round(t._h, 2)], ["color", t._id, t._pen, t._fill], ["size", t._id, *t._stretch]):
            _put(op)
        return t

    def width(self, w=None):
        return self.pensize(w)

    def getscreen(self):
        return Screen()

    def getturtle(self):
        return self

    getpen = getturtle

    # --- events
    def onclick(self, fun, btn=1, add=None):
        _on(self._mine, "click", fun, add)

    def onrelease(self, fun, btn=1, add=None):
        _on(self._mine, "release", fun, add)

    def ondrag(self, fun, btn=1, add=None):
        _on(self._mine, "drag", fun, add)

    # common aliases
    fd = forward
    bk = back = backward
    lt = left
    rt = right
    pu = up = penup
    pd = down = pendown
    seth = setheading
    pos = position
    ht = hideturtle
    st = showturtle
    setpos = setposition = goto
    turtlesize = shapesize


Pen = RawTurtle = RawPen = Turtle


def _on(where, kind, fun, add):
    if fun is None:
        where.pop(kind, None)
    else:
        where[kind] = (where.get(kind, []) if add else []) + [fun]


def _xy(p):
    return (p._x, p._y) if isinstance(p, Turtle) else p


def _points(name):
    points = SHAPES.get(name) or _screen["shapes"].get(name)
    if points is None:
        raise TurtleGraphicsError(f"There is no shape named {name}")
    return points


class _Screen:
    def bgcolor(self, *args):
        if not args:
            return _screen["bg"]
        _screen["bg"] = _color(args[0] if len(args) == 1 else tuple(args))
        _put(["bg", _screen["bg"]])

    def setup(self, width=400, height=400, startx=None, starty=None):
        width = width * 800 if isinstance(width, float) and width <= 1 else width
        height = height * 800 if isinstance(height, float) and height <= 1 else height
        _screen["w"], _screen["h"] = int(max(100, min(width, 1600))), int(max(100, min(height, 1600)))

    def screensize(self, canvwidth=None, canvheight=None, bg=None):
        if canvwidth is canvheight is bg is None:
            return _screen["w"], _screen["h"]
        if bg is not None:
            self.bgcolor(bg)

    def setworldcoordinates(self, llx, lly, urx, ury):
        _screen["world"] = [llx, lly, urx, ury]

    def title(self, text):
        _screen["title"] = str(text)

    def tracer(self, n=None, delay=None):
        if n is None:
            return _screen["tracer"]
        _screen["tracer"] = n

    def delay(self, delay=None):
        return 10 if delay is None else None

    def update(self):
        _screen["frames"] += 1
        _put(["frame"])
        if _screen["frames"] > MOST_FRAMES and not _events["on"]:  # an animation without end: the site shows this part of it
            if _events["keys"] or _events["up"] or _events["click"]:
                print("Keys and clicks cannot arrive inside 'while True'. Use screen.ontimer(function, 30) for the game loop.", file=sys.stderr)
            sys.exit(0)

    def mode(self, mode=None):
        return "standard" if mode is None else None

    def exitonclick(self):
        return None

    def mainloop(self):
        return None

    done = mainloop

    def bye(self):
        _events["timers"].clear()
        _events["keys"].clear()
        _events["click"].clear()

    def colormode(self, cmode=None):
        if cmode is None:
            return _screen["mode"]
        _screen["mode"] = 1.0 if cmode == 1 else 255

    def register_shape(self, name, shape=None):
        if shape is None:
            raise TurtleGraphicsError("Pictures from files are not possible here. Give a list of points.")
        _screen["shapes"][name] = tuple((float(x), float(y)) for x, y in shape)

    addshape = register_shape

    def getshapes(self):
        return sorted([*SHAPES, *_screen["shapes"]])

    def getcanvas(self):
        raise TurtleGraphicsError("There is no tkinter canvas in the browser.")

    def bgpic(self, picname=None):
        return "nopic"

    def textinput(self, title, prompt):
        return input(f"{prompt} ")

    def numinput(self, title, prompt, default=None, minval=None, maxval=None):
        text = input(f"{prompt} ")
        value = float(text) if text.strip() else default
        if value is not None and (minval is not None and value < minval or maxval is not None and value > maxval):
            return None
        return value

    def listen(self, xdummy=None, ydummy=None):
        return None

    def onkeyrelease(self, fun, key):
        _key(_events["up"], fun, key)

    onkey = onkeyrelease

    def onkeypress(self, fun, key=None):
        _key(_events["keys"], fun, key or "")

    def onclick(self, fun, btn=1, add=None):
        _events["click"] = ([*_events["click"], fun] if add else [fun]) if fun else []

    onscreenclick = onclick

    def ontimer(self, fun, t=0):
        if fun is not None:
            _events["n"] += 1
            _events["timers"].append((_screen["clock"] + max(t, 1), _events["n"], fun))

    def window_width(self):
        return _screen["w"]

    def window_height(self):
        return _screen["h"]

    def turtles(self):
        return list(_turtles)

    def clear(self):
        for t in _turtles:
            t.clear()
        _screen["bg"] = "white"
        _put(["bg", "white"])

    clearscreen = clear

    def reset(self):
        for t in _turtles:
            t.reset()

    resetscreen = reset


def _key(where, fun, key):
    if fun is None:
        where.pop(key, None)
    else:
        where[key] = fun


# --- a program with events stays alive after its last line
def _live():
    """What the window has to send: None when the program needs no events."""
    keys = sorted({*_events["keys"], *_events["up"]})
    mine = {k for t in _turtles for k in t._mine}
    if not (keys or mine or _events["click"] or _events["timers"]):
        return None
    _screen["frames"] = 0
    _events["on"] = True
    return {"kind": "turtle", "keys": keys, "mouse": bool(mine or _events["click"]), "title": _screen["title"], "w": _screen["w"], "h": _screen["h"]}


def _hit(x, y):
    for t in reversed(_turtles):
        far = 14 * max(t._stretch[:2])
        if t._visible and math.hypot(x - t._x, y - t._y) <= far:
            return t
    return None


def _tick(m):
    """One step of the window: m = {'ms': time since the last step, 'events': [...]} as JSON. Gives back the new moves."""
    m = json.loads(m) if isinstance(m, str) else m
    _ops.clear()
    error = None
    try:
        _step(m)
    except SystemExit:
        _screen_obj.bye()
    except BaseException as exc:  # noqa: BLE001 - a mistake in a function of the learner is shown, not swallowed
        rt = sys.modules.get("cs_runtime")
        error = rt._short_traceback(exc) if rt else f"{type(exc).__name__}: {exc}"
        _screen_obj.bye()
    return json.dumps({"ops": _ops, "bg": _screen["bg"], "live": error is None and bool(_live()), "error": error})


def _step(m):
    for e in m.get("events") or []:
        kind = e[0]
        if kind in ("keydown", "keyup"):
            for name in (e[1], ""):
                f = _events["keys" if kind == "keydown" else "up"].get(name)
                if f:
                    f()
                    break
        else:
            x, y = e[1], e[2]
            if kind == "press":
                _events["held"] = t = _hit(x, y)
                calls = (t._mine.get("click", []) if t else []) + _events["click"]
            else:
                t = _events.get("held")
                calls = t._mine.get(kind, []) if t else []
                if kind == "release":
                    _events["held"] = None
            for f in calls:
                f(x, y)
    _screen["clock"] += m.get("ms", 0)
    for _ in range(50):
        due = [e for e in _events["timers"] if e[0] <= _screen["clock"]]
        if not due:
            break
        one = min(due)
        _events["timers"].remove(one)
        one[2]()


_screen_obj = _Screen()


def Screen():
    return _screen_obj


getscreen = Screen


def _t():
    global _default
    if _default is None:
        _default = Turtle()
    return _default


def _forward_to_default(name):
    def f(*args, **kwargs):
        return getattr(_t(), name)(*args, **kwargs)
    f.__name__ = name
    return f


_reset_all()
for _name in ["forward", "fd", "backward", "back", "bk", "left", "lt", "right", "rt", "goto", "setpos", "setposition", "teleport", "setx", "sety", "home", "setheading", "seth",
              "circle", "dot", "write", "stamp", "clearstamp", "clearstamps", "undo", "undobufferentries", "setundobuffer", "penup", "pu", "up", "pendown", "pd", "down", "isdown", "pensize",
              "width", "pencolor", "fillcolor", "color", "pen", "begin_fill", "end_fill", "filling", "begin_poly", "end_poly", "get_poly", "position", "pos", "xcor", "ycor", "heading",
              "distance", "towards", "degrees", "radians", "hideturtle", "ht", "showturtle", "st", "isvisible", "shape", "shapesize", "turtlesize", "resizemode", "tilt", "tiltangle",
              "speed", "clear", "reset", "clone", "getturtle", "getpen", "onrelease", "ondrag"]:
    globals()[_name] = _forward_to_default(_name)

for _name in ["bgcolor", "setup", "screensize", "setworldcoordinates", "title", "tracer", "delay", "update", "mode", "exitonclick", "mainloop", "done", "bye", "colormode", "register_shape",
              "addshape", "getshapes", "getcanvas", "bgpic", "textinput", "numinput", "listen", "onkey", "onkeyrelease", "onkeypress", "onclick", "onscreenclick", "ontimer", "window_width",
              "window_height", "turtles", "clearscreen", "resetscreen"]:
    globals()[_name] = getattr(_screen_obj, _name)
