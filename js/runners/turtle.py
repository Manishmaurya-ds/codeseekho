"""A browser-friendly `turtle` module.

The classic turtle module needs a desktop window (tkinter), which a browser doesn't have. This one keeps the same
commands and records every move; the website then animates the drawing. Coordinates match classic turtle: (0, 0) is
the centre, y goes up, heading 0 points east and angles turn counter-clockwise.
"""
import math

_ops = []
_screen = {"bg": "white", "w": 400, "h": 400, "title": ""}
_turtles = []


def _reset_all():
    _ops.clear()
    _turtles.clear()
    _screen.update(bg="white", title="")
    global _default
    _default = None


def _export():
    if not _ops and _screen["bg"] == "white":
        return None
    return {"ops": list(_ops), "bg": _screen["bg"], "w": _screen["w"], "h": _screen["h"]}


def _color(c):
    if isinstance(c, tuple):
        if len(c) == 3:
            r, g, b = c
            if all(isinstance(v, float) and v <= 1 for v in c):
                r, g, b = (round(v * 255) for v in c)
            return f"rgb({int(r)},{int(g)},{int(b)})"
        raise TurtleGraphicsError("A colour tuple needs three numbers, like (255, 0, 0).")
    if not isinstance(c, str):
        raise TurtleGraphicsError(f"{c!r} is not a colour. Use a name like 'red' or a code like '#ff0000'.")
    return c.strip()


class TurtleGraphicsError(Exception):
    pass


class Terminator(Exception):
    pass


class Turtle:
    def __init__(self, shape="classic", visible=True):
        self._x = 0.0
        self._y = 0.0
        self._h = 0.0
        self._down = True
        self._pen = "black"
        self._fill = "black"
        self._size = 1
        self._visible = visible
        self._shape = shape
        self._poly = None
        self._id = len(_turtles)
        _turtles.append(self)
        _ops.append(["new", self._id, shape, visible])

    # --- moving
    def forward(self, distance):
        rad = math.radians(self._h)
        self._move_to(self._x + distance * math.cos(rad), self._y + distance * math.sin(rad))

    def backward(self, distance):
        self.forward(-distance)

    def _move_to(self, x, y):
        x, y = float(x), float(y)
        if self._down:
            _ops.append(["line", self._id, round(self._x, 2), round(self._y, 2), round(x, 2), round(y, 2), self._pen, self._size])
        else:
            _ops.append(["move", self._id, round(x, 2), round(y, 2)])
        self._x, self._y = x, y
        if self._poly is not None:
            self._poly.append((round(x, 2), round(y, 2)))

    def goto(self, x, y=None):
        if y is None:
            x, y = x
        self._move_to(x, y)

    def setx(self, x):
        self._move_to(x, self._y)

    def sety(self, y):
        self._move_to(self._x, y)

    def home(self):
        self._move_to(0, 0)
        self.setheading(0)

    def left(self, angle):
        self.setheading(self._h + angle)

    def right(self, angle):
        self.setheading(self._h - angle)

    def setheading(self, angle):
        self._h = float(angle) % 360
        _ops.append(["turn", self._id, round(self._h, 2)])

    def circle(self, radius, extent=None, steps=None):
        extent = 360 if extent is None else extent
        steps = steps or max(12, min(120, int(abs(extent) / 6) + 1))
        step_angle = extent / steps
        step_len = 2 * radius * math.sin(math.radians(step_angle / 2))
        if radius < 0:
            step_len, step_angle = -step_len, -step_angle
        self.left(step_angle / 2)
        for _ in range(steps):
            self.forward(step_len)
            self.left(step_angle)
        self.right(step_angle / 2)

    def dot(self, size=None, *color):
        size = size or max(self._size + 4, self._size * 2)
        c = _color(color[0] if len(color) == 1 else tuple(color)) if color else self._pen
        _ops.append(["dot", self._id, round(self._x, 2), round(self._y, 2), size, c])

    def write(self, arg, move=False, align="left", font=("Arial", 8, "normal")):
        name, size, style = (list(font) + ["Arial", 8, "normal"])[:3]
        _ops.append(["text", self._id, round(self._x, 2), round(self._y, 2), str(arg), self._pen, align, size, style])

    def stamp(self):
        _ops.append(["stamp", self._id, round(self._x, 2), round(self._y, 2), round(self._h, 2), self._fill])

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
        _ops.append(["color", self._id, self._pen, self._fill])

    def fillcolor(self, *args):
        if not args:
            return self._fill
        self._fill = _color(args[0] if len(args) == 1 else tuple(args))
        _ops.append(["color", self._id, self._pen, self._fill])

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

    def begin_fill(self):
        self._poly = [(round(self._x, 2), round(self._y, 2))]
        _ops.append(["bfill", self._id])

    def end_fill(self):
        if self._poly and len(self._poly) > 2:
            _ops.append(["fill", self._id, self._poly, self._fill])
        self._poly = None

    def filling(self):
        return self._poly is not None

    # --- state
    def position(self):
        return (round(self._x, 2), round(self._y, 2))

    def xcor(self):
        return round(self._x, 2)

    def ycor(self):
        return round(self._y, 2)

    def heading(self):
        return self._h

    def distance(self, x, y=None):
        if y is None:
            x, y = x
        return math.hypot(x - self._x, y - self._y)

    def towards(self, x, y=None):
        if y is None:
            x, y = x
        return math.degrees(math.atan2(y - self._y, x - self._x)) % 360

    def hideturtle(self):
        self._visible = False
        _ops.append(["vis", self._id, False])

    def showturtle(self):
        self._visible = True
        _ops.append(["vis", self._id, True])

    def isvisible(self):
        return self._visible

    def shape(self, name=None):
        if name is None:
            return self._shape
        self._shape = name
        _ops.append(["shape", self._id, name])

    def speed(self, s=None):
        if s is None:
            return 0
        _ops.append(["speed", self._id, s])

    def clear(self):
        _ops.append(["clear", self._id])

    def reset(self):
        self.clear()
        self.penup()
        self.home()
        self.pendown()

    def width(self, w=None):
        return self.pensize(w)

    def getscreen(self):
        return Screen()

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


Pen = RawTurtle = Turtle


class _Screen:
    def bgcolor(self, *args):
        if not args:
            return _screen["bg"]
        _screen["bg"] = _color(args[0] if len(args) == 1 else tuple(args))
        _ops.append(["bg", _screen["bg"]])

    def setup(self, width=400, height=400, startx=None, starty=None):
        if isinstance(width, int) and isinstance(height, int):
            _screen["w"], _screen["h"] = max(100, min(width, 1200)), max(100, min(height, 1200))

    def title(self, text):
        _screen["title"] = str(text)

    def tracer(self, *a, **k):
        return None

    def update(self):
        return None

    def exitonclick(self):
        return None

    def mainloop(self):
        return None

    done = mainloop

    def bye(self):
        return None

    def colormode(self, mode=None):
        return 255

    def listen(self, *a, **k):
        return None

    def onkey(self, *a, **k):
        return None

    onkeypress = onkey

    def onclick(self, *a, **k):
        return None

    def ontimer(self, fun, t=0):
        return None

    def window_width(self):
        return _screen["w"]

    def window_height(self):
        return _screen["h"]

    def turtles(self):
        return list(_turtles)


_screen_obj = _Screen()


def Screen():
    return _screen_obj


_default = None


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


for _name in ["forward", "fd", "backward", "back", "bk", "left", "lt", "right", "rt", "goto", "setpos", "setposition",
              "setx", "sety", "home", "setheading", "seth", "circle", "dot", "write", "stamp", "penup", "pu", "up",
              "pendown", "pd", "down", "isdown", "pensize", "width", "pencolor", "fillcolor", "color", "begin_fill",
              "end_fill", "filling", "position", "pos", "xcor", "ycor", "heading", "distance", "towards", "hideturtle",
              "ht", "showturtle", "st", "isvisible", "shape", "speed", "clear", "reset"]:
    globals()[_name] = _forward_to_default(_name)

for _name in ["bgcolor", "setup", "title", "tracer", "update", "exitonclick", "mainloop", "done", "bye", "colormode",
              "listen", "onkey", "onkeypress", "onclick", "ontimer", "window_width", "window_height", "turtles"]:
    globals()[_name] = getattr(_screen_obj, _name)
