"""tkinter for the browser. Pyodide has no tkinter, so this module has the same widgets and draws them as a web page.

mainloop() does not wait here: it hands the window to the page (js/apps.js). Every click, key and timer comes back
through event(), runs the function of the program, and the page gets the new picture of all windows.
"""
import contextlib
import html
import importlib.machinery
import io
import json
import os
import random
import re
import shutil
import sys
import types

_esc = html.escape
S = types.SimpleNamespace()  # the state: windows, timers, dialogs, answers


class TclError(Exception):
    pass


class _Ask(BaseException):
    """A question to the user (askyesno ...): the page shows it and sends the event once more together with the answer."""


def fresh():
    """Before every program: no windows, and `import tkinter` leads here."""
    S.__dict__.update(root=None, tops=[], n=0, timers={}, clock=0, order=0, dialogs=[], answers=[], focus=None, all={}, shown=False, live=False, last=None, vars=0, clip="", main=None)
    sys.modules.update({k: v for k, v in _modules().items()})


# ---------------------------------------------------------------- variables
class Variable:
    _zero = ""

    def __init__(self, master=None, value=None, name=None):
        S.vars += 1
        self._name = name or f"PY_VAR{S.vars}"
        self._v, self._traces = self._zero if value is None else value, []

    def set(self, value):
        self._v = value
        for kind, f in list(self._traces):
            if kind == "write":
                f(self._name, "", "write")

    initialize = set

    def get(self):
        return self._v

    def trace_add(self, mode, callback):
        for m in [mode] if isinstance(mode, str) else mode:
            self._traces.append((m, callback))
        return "trace"

    def trace(self, mode, callback):
        return self.trace_add({"w": "write", "r": "read", "u": "unset"}.get(mode, mode), callback)

    trace_variable = trace

    def trace_remove(self, mode, name):
        self._traces.clear()

    def __str__(self):
        return self._name


class StringVar(Variable):
    def get(self):
        return str(self._v)


class IntVar(Variable):
    _zero = 0

    def get(self):
        try:
            return int(self._v)
        except ValueError:
            try:
                return int(float(self._v))
            except ValueError:
                raise TclError(f'expected floating-point number but got "{self._v}"') from None


class DoubleVar(Variable):
    _zero = 0.0

    def get(self):
        try:
            return float(self._v)
        except ValueError:
            raise TclError(f'expected floating-point number but got "{self._v}"') from None


class BooleanVar(Variable):
    _zero = False

    def get(self):
        return self._v in (True, 1, "1", "true", "True", "yes", "on")


class Event:
    def __init__(self, widget, **kw):
        self.widget, self.x, self.y, self.x_root, self.y_root, self.keysym, self.char, self.num, self.delta, self.type, self.keycode, self.state = widget, 0, 0, 0, 0, "", "", 0, 0, "", 0, 0
        self.width = self.height = 0
        self.__dict__.update(kw)

    def __repr__(self):
        return f"<{self.type or 'Event'} event{' keysym=' + self.keysym if self.keysym else ''} x={self.x} y={self.y}>"


# ---------------------------------------------------------------- all widgets
SAME = {"background": "bg", "foreground": "fg", "borderwidth": "bd", "invcmd": "invalidcommand", "vcmd": "validatecommand"}
COMMON = set("bg fg bd font width height relief cursor state text textvariable padx pady padding anchor justify wraplength image compound highlightthickness highlightbackground highlightcolor activebackground activeforeground "
             "disabledforeground disabledbackground takefocus command style underline name class_ overrelief default bitmap repeatdelay repeatinterval".split())


class Font:
    def __init__(self, root=None, font=None, name=None, exists=False, **kw):
        self.o = {"family": "Segoe UI", "size": 9, "weight": "normal", "slant": "roman", "underline": 0, "overstrike": 0}
        if font is not None:
            self.o.update(_font_parts(font))
        self.o.update(kw)

    def configure(self, **kw):
        self.o.update(kw)

    config = configure

    def cget(self, k):
        return self.o[k]

    __getitem__ = cget

    def actual(self, k=None):
        return self.o[k] if k else dict(self.o)

    def measure(self, text):
        return round(len(text) * abs(self.o["size"]) * 0.75)

    def metrics(self, k=None):
        m = {"ascent": abs(self.o["size"]) * 1.1, "descent": abs(self.o["size"]) * 0.3, "linespace": round(abs(self.o["size"]) * 1.6)}
        return m[k] if k else m


def _font_parts(f):
    if isinstance(f, Font):
        return dict(f.o)
    if isinstance(f, str):
        m = re.match(r"\{([^}]+)\}\s*(.*)", f)
        parts = [m.group(1), *m.group(2).split()] if m else f.split()
        if not m and len(parts) > 1 and not any(re.fullmatch(r"-?\d+", p) for p in parts[1:2]):  # "Comic Sans MS 12"
            k = next((i for i, p in enumerate(parts) if re.fullmatch(r"-?\d+", p)), len(parts))
            parts = [" ".join(parts[:k]), *parts[k:]]
    else:
        parts = [y for x in f for y in (str(x).split() if x is not f[0] else [x])]
    out = {"family": str(parts[0])} if parts else {}
    for p in parts[1:]:
        p = str(p).lower()
        if re.fullmatch(r"-?\d+", p):
            out["size"] = int(p)
        elif p in ("bold", "normal"):
            out["weight"] = p
        elif p in ("italic", "roman"):
            out["slant"] = p
        elif p in ("underline", "overstrike"):
            out[p] = 1
    return out


def _font_css(f):
    if f is None or f == "" or isinstance(f, str) and f.startswith("Tk"):
        return "font-weight:700;" if isinstance(f, str) and "Heading" in f else ""
    p = {"size": 9, **_font_parts(f)}
    size = p["size"]
    css = f"font-size:{abs(size) if size < 0 else round(size * 1.45, 1)}px;"
    if p.get("family"):
        css += f"font-family:{json.dumps(p['family'])[1:-1]!r},'Segoe UI',system-ui,sans-serif;" if "mono" not in p["family"].lower() and "courier" not in p["family"].lower() and "consol" not in p["family"].lower() else "font-family:Consolas,'Courier New',monospace;"
    if p.get("weight") == "bold":
        css += "font-weight:700;"
    if p.get("slant") == "italic":
        css += "font-style:italic;"
    lines = [w for k, w in (("underline", "underline"), ("overstrike", "line-through")) if p.get(k)]
    return css + (f"text-decoration:{' '.join(lines)};" if lines else "")


def _px(v):
    if isinstance(v, str):
        m = re.fullmatch(r"(-?[\d.]+)([cimp]?)", v)
        if not m:
            raise TclError(f'bad screen distance "{v}"')
        return float(m.group(1)) * {"": 1, "c": 37.8, "i": 96, "m": 3.78, "p": 1.33}[m.group(2)]
    return v


def _pair(v):
    a, b = v if isinstance(v, (tuple, list)) else (v, v)
    return _px(a), _px(b)


class Misc:
    _box, _more, _kind = False, (), None

    def __init__(self, master=None, cnf=None, **kw):
        if master is None and not isinstance(self, Tk):
            master = S.root or Tk()
        S.n += 1
        self.master, self._id, self.children, self._binds = master, f"w{S.n}", {}, {}
        self._w = ("" if master is None or master._w == "." else master._w) + "." + (kw.pop("name", None) or f"!{type(self).__name__.lower()}{S.n}")
        self._o, self._geo, self._col, self._row, self._alive = {}, None, {}, {}, True
        self.tk = self
        S.all[self._id] = self
        if master is not None:
            master.children[self._w.rsplit(".", 1)[1]] = self
        self.configure(cnf or {}, **kw)

    # options
    def _names(self):
        return COMMON | set(self._more)

    def configure(self, cnf=None, **kw):
        if isinstance(cnf, str):
            return (cnf, cnf, cnf, "", self.cget(cnf))
        if not cnf and not kw and self._o is not None and cnf is None:
            return {k: (k, k, k, "", v) for k, v in self._o.items()}
        for k, v in {**(cnf or {}), **kw}.items():
            k = SAME.get(k.rstrip("_") if k != "class_" else k, k.rstrip("_") if k != "class_" else k)
            if k not in self._names():
                raise TclError(f'unknown option "-{k}"')
            if k in ("bg", "fg") and v:
                _colour(v)
            self._o[k] = v
        return None

    config = configure

    def cget(self, k):
        k = SAME.get(k, k)
        if k not in self._names():
            raise TclError(f'unknown option "-{k}"')
        return self._o.get(k, "")

    __getitem__ = cget

    def __setitem__(self, k, v):
        self.configure({k: v})

    def keys(self):
        return sorted(self._names())

    def __str__(self):
        return self._w

    # tree
    def winfo_children(self):
        return list(self.children.values())

    def destroy(self):
        for c in self.winfo_children():
            c.destroy()
        self._alive = False
        self._geo = None
        S.all.pop(self._id, None)
        if self.master is not None:
            self.master.children.pop(self._w.rsplit(".", 1)[1], None)
        if self in S.tops:
            S.tops.remove(self)
        if self is S.root:
            S.root = None
            S.timers.clear()

    def winfo_exists(self):
        return int(self._alive)

    def winfo_toplevel(self):
        w = self
        while not isinstance(w, Wm):
            w = w.master
        return w

    def winfo_class(self):
        return type(self).__name__

    def winfo_name(self):
        return self._w.rsplit(".", 1)[1]

    def winfo_width(self):
        return int(_px(self._size()[0]))

    def winfo_height(self):
        return int(_px(self._size()[1]))

    winfo_reqwidth, winfo_reqheight = winfo_width, winfo_height

    def _size(self):
        return self._o.get("width") or 200, self._o.get("height") or 200

    winfo_x = winfo_y = winfo_rootx = winfo_rooty = winfo_pointerx = winfo_pointery = lambda self: 0
    winfo_screenwidth, winfo_screenheight = (lambda self: 1366), (lambda self: 768)
    winfo_ismapped = winfo_viewable = lambda self: int(self._geo is not None or isinstance(self, Wm))

    def nametowidget(self, name):
        return next(w for w in S.all.values() if w._w == str(name))

    # time and events
    def after(self, ms, func=None, *args):
        if func is None:
            S.clock += ms
            return None
        S.order += 1
        key = f"after#{S.order}"
        S.timers[key] = (S.clock + max(0, int(ms)), S.order, func, args)
        return key

    def after_idle(self, func, *args):
        return self.after(0, func, *args)

    def after_cancel(self, key):
        S.timers.pop(key, None)

    def bind(self, sequence=None, func=None, add=None):
        if func is None:
            return list(self._binds)
        self._binds.setdefault(_seq(sequence), []).append(func) if add else self._binds.__setitem__(_seq(sequence), [func])
        return "bind"

    def unbind(self, sequence, funcid=None):
        self._binds.pop(_seq(sequence), None)

    def bind_all(self, sequence=None, func=None, add=None):
        return self.winfo_toplevel()._everywhere.setdefault(_seq(sequence), []).append(func)

    def event_generate(self, sequence, **kw):
        _fire(self, _seq(sequence), Event(self, type=sequence.strip("<>"), **kw))

    def focus_set(self):
        S.focus = self

    focus = focus_force = focus_set

    def focus_get(self):
        return S.focus

    focus_displayof = focus_get

    def update(self):
        pass

    update_idletasks = grab_set = grab_release = lift = tkraise = lower = wait_window = wait_visibility = bell = option_add = tk_focusNext = tk_setPalette = lambda self, *a, **k: None

    def clipboard_clear(self):
        S.clip = ""

    def clipboard_append(self, text):
        S.clip += text

    def clipboard_get(self):
        return S.clip

    def register(self, func, *a):
        return func

    def quit(self):
        S.live = False

    def mainloop(self, n=0):
        S.live = S.shown = True
        S.main = sys.modules.get("__main__")

    # places of the children
    def _tool(self, kind):
        for c in self.winfo_children():
            if c._geo and c._geo[0] != kind and {c._geo[0], kind} == {"pack", "grid"}:
                raise TclError(f"cannot use geometry manager {kind} inside {self._w} which already has slaves managed by {c._geo[0]}")

    def _place(self, kind, cnf, kw, names):
        o = {**(cnf or {}), **kw}
        o = {k.rstrip("_"): v for k, v in o.items()}
        for k in o:
            if k not in names:
                raise TclError(f'bad option "-{k}": must be {", ".join("-" + x for x in names)}')
        inside = o.pop("in", None) or self.master
        if kind != "place":
            inside._tool(kind)
        old = self._geo[1] if self._geo and self._geo[0] == kind else {}
        S.order += 0 if old else 1
        self._geo = (kind, {**old, **o}, self._geo[2] if old else S.order)

    def pack(self, cnf=None, **kw):
        self._place("pack", cnf, kw, ("after", "anchor", "before", "expand", "fill", "in", "ipadx", "ipady", "padx", "pady", "side"))

    pack_configure = pack

    def grid(self, cnf=None, **kw):
        if "row" not in kw and not (self._geo and self._geo[0] == "grid"):
            used = [c._geo[1].get("row", 0) + int(c._geo[1].get("rowspan", 1)) for c in self.master.winfo_children() if c._geo and c._geo[0] == "grid"]
            kw = {**kw, "row": max(used, default=0)}
        self._place("grid", cnf, kw, ("column", "columnspan", "in", "ipadx", "ipady", "padx", "pady", "row", "rowspan", "sticky"))

    grid_configure = grid

    def place(self, cnf=None, **kw):
        self._place("place", cnf, kw, ("anchor", "bordermode", "height", "in", "relheight", "relwidth", "relx", "rely", "width", "x", "y"))

    place_configure = place

    def _forget(self):
        self._geo = None

    pack_forget = grid_forget = grid_remove = place_forget = forget = _forget

    def pack_info(self):
        return dict(self._geo[1])

    grid_info = place_info = pack_info

    def pack_slaves(self):
        return [c for c in self.winfo_children() if c._geo and c._geo[0] == "pack"]

    def grid_slaves(self, row=None, column=None):
        return [c for c in reversed(self.winfo_children()) if c._geo and c._geo[0] == "grid" and row in (None, c._geo[1].get("row", 0)) and column in (None, c._geo[1].get("column", 0))]

    def pack_propagate(self, flag=None):
        self._o["_fixed"] = not flag

    grid_propagate = propagate = pack_propagate

    def grid_columnconfigure(self, index, cnf=None, **kw):
        for i in index if isinstance(index, (tuple, list)) else [index]:
            self._col.setdefault(i, {}).update(cnf or {}, **kw)

    def grid_rowconfigure(self, index, cnf=None, **kw):
        for i in index if isinstance(index, (tuple, list)) else [index]:
            self._row.setdefault(i, {}).update(cnf or {}, **kw)

    columnconfigure, rowconfigure = grid_columnconfigure, grid_rowconfigure

    def grid_size(self):
        g = [c._geo[1] for c in self.grid_slaves()]
        return max((x.get("column", 0) + 1 for x in g), default=0), max((x.get("row", 0) + 1 for x in g), default=0)

    # drawing
    def _text(self):
        v = self._o.get("textvariable")
        return str(v.get() if isinstance(v, Variable) else self._o.get("text", ""))

    def _css(self, width=None, height=None):
        o, css = self._o, ""
        if o.get("bg"):
            css += f"background:{_colour(o['bg'])};"
        if o.get("fg"):
            css += f"color:{_colour(o['fg'])};"
        css += _font_css(o.get("font"))
        relief = {"raised": "outset", "sunken": "inset", "flat": "none"}.get(o.get("relief"), o.get("relief"))
        if relief:
            css += "border:0;" if relief == "none" else f"border:{_px(o.get('bd') or 2)}px {relief} #bbb;"
        elif "bd" in o:
            css += f"border-width:{_px(o['bd'])}px;"
        if o.get("cursor") in ("hand1", "hand2"):
            css += "cursor:pointer;"
        if width and o.get("width"):
            css += f"width:{o['width']}{width};" if width == "px" else f"min-width:{o['width']}ch;"
        if height and o.get("height"):
            css += f"height:{o['height']}{height};" if height == "px" else f"min-height:{float(o['height']) * 1.45}em;"
        return css

    def _off(self):
        return " disabled" if str(self._o.get("state", "")) == "disabled" else ""

    def _draw(self):
        return ""

    def _see(self):
        return None


def _colour(c):
    c = str(c)
    if re.fullmatch(r"#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})", c):
        return c
    m = re.fullmatch(r"gr[ae]y(\d{1,3})", c, re.I)
    if m:
        v = round(int(m.group(1)) * 2.55)
        return f"rgb({v},{v},{v})"
    if re.fullmatch(r"#[0-9a-fA-F]{12}", c):
        return "#" + c[1:3] + c[5:7] + c[9:11]
    d = re.fullmatch(r"([A-Za-z ]+?)([1-4])", c)
    name = (d.group(1) if d else c).replace(" ", "").lower()
    if name in ("systembuttonface", "systemwindow"):
        return "#f0f0f0" if "button" in name else "#fff"
    if name not in COLOURS:
        raise TclError(f'unknown color name "{c}"')
    return name


COLOURS = set("aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray grey green greenyellow honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen".split())


def _seq(s):
    s = s.strip()
    if len(s) == 1:
        return s
    if not (s.startswith("<") and s.endswith(">")):
        raise TclError(f'bad event type or keysym "{s}"') if len(s) > 1 else ValueError(s)
    if s.startswith("<<"):
        return s
    p = s[1:-1].split("-")
    if len(p) == 1 and p[0].isdigit():
        p = ["Button", p[0]]
    if p[0] == "ButtonPress":
        p[0] = "Button"
    if p[0] in ("KeyPress", "Key") and len(p) == 2:
        return p[1] if len(p[1]) == 1 else f"<{p[1]}>"
    if p[0] == "KeyPress":
        p[0] = "Key"
    return "<" + "-".join(p) + ">"


# ---------------------------------------------------------------- windows
class Wm(Misc):
    _box, _more = True, ("menu", "class_", "colormap", "screen", "use", "visual")

    def __init__(self, *a, **k):
        self._title, self._geometry, self._close, self._everywhere, self._hidden = "tk", None, None, {}, False
        super().__init__(*a, **k)
        S.tops.append(self)

    def title(self, text=None):
        if text is None:
            return self._title
        self._title = str(text)
        return None

    wm_title = title

    def geometry(self, new=None):
        if new is None:
            return self._geometry or "200x200+0+0"
        if not re.fullmatch(r"(\d+x\d+)?([+-]-?\d+[+-]-?\d+)?", new):
            raise TclError(f'bad geometry specifier "{new}"')
        self._geometry = new
        return None

    wm_geometry = geometry

    def _size(self):
        m = re.match(r"(\d+)x(\d+)", self._geometry or "")
        return (int(m.group(1)), int(m.group(2))) if m else (self._o.get("width") or 400, self._o.get("height") or 300)

    def protocol(self, name=None, func=None):
        if name == "WM_DELETE_WINDOW":
            self._close = func

    def withdraw(self):
        self._hidden = True

    iconify = withdraw

    def deiconify(self):
        self._hidden = False

    def state(self, s=None):
        return "withdrawn" if self._hidden else "normal"

    resizable = minsize = maxsize = iconbitmap = iconphoto = attributes = wm_attributes = transient = overrideredirect = aspect = wm_iconbitmap = lambda self, *a, **k: None


class Tk(Wm):
    def __init__(self, screenName=None, baseName=None, className="Tk", useTk=True, sync=False, use=None):
        if S.root is None:
            S.root = self
        super().__init__(None)
        self._w = "."
        self._title = className.lower() if className == "Tk" else className

    def report_callback_exception(self, *a):
        pass


class Toplevel(Wm):
    def __init__(self, master=None, cnf=None, **kw):
        super().__init__(master, cnf, **kw)
        self._title = "tk"


class Frame(Misc):
    _box = True


class LabelFrame(Misc):
    _box, _more = True, ("labelanchor", "labelwidget")


class PanedWindow(Misc):
    _box, _more = True, ("orient", "sashrelief", "sashwidth", "showhandle", "opaqueresize")

    def add(self, w, **kw):
        w._geo = ("pack", {"side": "top" if self._o.get("orient") == "vertical" else "left", "fill": "both", "expand": True}, S.order)


# ---------------------------------------------------------------- simple widgets
class Label(Misc):
    def _draw(self):
        o = self._o
        css = self._css("ch", "em")
        if o.get("wraplength"):
            css += f"max-width:{_px(o['wraplength'])}px;white-space:pre-wrap;"
        side = {"w": "flex-start", "nw": "flex-start", "sw": "flex-start", "e": "flex-end", "ne": "flex-end", "se": "flex-end"}.get(o.get("anchor"))
        if side:
            css += f"justify-content:{side};"
        if o.get("justify"):
            css += f"text-align:{o['justify']};"
        if "padx" in o or "pady" in o:
            css += f"padding:{_px(o.get('pady', 1))}px {_px(o.get('padx', 1))}px;"
        img = o.get("image")
        return f'<span class="lb"{_at(self)} style="{_esc(css)}">{img._html() if isinstance(img, PhotoImage) else ""}{_esc(self._text())}</span>'

    def _see(self):
        return ("Label", self._text())


class Message(Label):
    _more = ("aspect",)


class Button(Misc):
    def invoke(self):
        f = self._o.get("command")
        if f and not self._off():
            return f()
        return None

    flash = lambda self: None

    def _draw(self):
        css = self._css("ch", "em")
        if "padx" in self._o or "pady" in self._o:
            css += f"padding:{_px(self._o.get('pady', 3))}px {_px(self._o.get('padx', 10))}px;"
        img = self._o.get("image")
        return f'<button type="button" class="bt{" own" if self._o.get("bg") else ""}"{_at(self)}{self._off()} style="{_esc(css)}">{img._html() if isinstance(img, PhotoImage) else ""}{_esc(self._text())}</button>'

    def _see(self):
        return ("Button", self._text() + (" (disabled)" if self._off() else ""))


class Entry(Misc):
    _more = ("show", "validate", "validatecommand", "invalidcommand", "insertwidth", "insertbackground", "selectbackground", "selectforeground", "exportselection", "readonlybackground", "xscrollcommand")

    def __init__(self, master=None, cnf=None, **kw):
        self._v = ""
        super().__init__(master, cnf, **kw)
        if isinstance(self._o.get("textvariable"), Variable):
            self._v = str(self._o["textvariable"].get())

    def get(self):
        v = self._o.get("textvariable")
        return str(v._v) if isinstance(v, Variable) else self._v

    def _set(self, text):
        v = self._o.get("textvariable")
        self._v = text
        if isinstance(v, Variable):
            v.set(text)

    def _user(self, text):
        """The user has typed: may the text stay like this?"""
        rule = self._o.get("validatecommand")
        if self._o.get("validate") in ("key", "all") and rule:
            f, *codes = rule if isinstance(rule, (tuple, list)) else (rule,)
            old = self.get()
            i = next((k for k, (a, b) in enumerate(zip(old, text)) if a != b), min(len(old), len(text)))
            more = text[i : i + len(text) - len(old)] if len(text) > len(old) else old[i : i + len(old) - len(text)]
            values = {"%P": text, "%s": old, "%S": more, "%d": "1" if len(text) > len(old) else "0", "%i": str(i), "%V": "key", "%v": "key", "%W": self._w}
            if not f(*[values.get(c, c) for c in codes]):
                return
        self._set(text)

    def _at_index(self, i):
        n = len(self.get())
        return n if i in ("end", "insert") else 0 if i == "anchor" else max(0, min(n, int(i)))

    def insert(self, index, text):
        if self._o.get("state") in ("disabled", "readonly"):
            return
        i, v = self._at_index(index), self.get()
        self._set(v[:i] + str(text) + v[i:])

    def delete(self, first, last=None):
        if self._o.get("state") in ("disabled", "readonly"):
            return
        v, a = self.get(), self._at_index(first)
        self._set(v[:a] + v[(a + 1 if last is None else self._at_index(last)) :])

    def index(self, i):
        return self._at_index(i)

    icursor = selection_range = select_range = selection_clear = xview = lambda self, *a: None

    def _draw(self):
        kind = "password" if self._o.get("show") else "text"
        ro = " readonly" if self._o.get("state") == "readonly" else ""
        css = self._css() + f"width:{int(self._o.get('width') or 20)}ch;" + (f"text-align:{self._o['justify']};" if self._o.get("justify") else "")
        return f'<input type="{kind}" class="en"{_at(self)}{self._off()}{ro} value="{_esc(self.get())}" autocomplete="off" spellcheck="false" style="{_esc(css)}">'

    def _see(self):
        v = self.get()
        return ("Entry", str(self._o["show"]) * len(v) if self._o.get("show") else v)


class Spinbox(Entry):
    _more = Entry._more + ("from", "to", "increment", "values", "format", "wrap")

    def __init__(self, master=None, cnf=None, **kw):
        super().__init__(master, cnf, **kw)
        if not self.get() and type(self).__name__ == "Spinbox":
            self._set(str((self._o.get("values") or [self._o.get("from", 0)])[0]))

    def _draw(self):
        o = self._o
        if o.get("values"):
            return f'<select class="en"{_at(self)}{self._off()} style="{_esc(self._css())}">' + "".join(f'<option{" selected" if str(v) == self.get() else ""}>{_esc(str(v))}</option>' for v in o["values"]) + "</select>"
        return f'<input type="number" class="en"{_at(self)}{self._off()} min="{o.get("from", "")}" max="{o.get("to", "")}" step="{o.get("increment", 1)}" value="{_esc(self.get())}" style="{_esc(self._css())}width:{int(o.get("width") or 20)}ch">'

    def _user(self, text):
        self._set(text)
        if self._o.get("command"):
            self._o["command"]()


class Combobox(Entry):
    _more = Entry._more + ("values", "postcommand")

    def current(self, i=None):
        vs = [str(v) for v in self._o.get("values") or []]
        if i is None:
            return vs.index(self.get()) if self.get() in vs else -1
        return self._set(vs[i])

    def set(self, v):
        self._set(str(v))

    def _draw(self):
        o, vs = self._o, [str(v) for v in self._o.get("values") or []]
        css = self._css() + f"width:{int(o.get('width') or 20) + 3}ch;"
        if o.get("state") == "readonly" or self._off():
            here = self.get()
            return f'<select class="en"{_at(self)}{self._off()} style="{_esc(css)}">' + ("" if here in vs else f"<option selected hidden>{_esc(here)}</option>") + "".join(f'<option{" selected" if v == here else ""}>{_esc(v)}</option>' for v in vs) + "</select>"
        return f'<input class="en" list="l{self._id}"{_at(self)} value="{_esc(self.get())}" autocomplete="off" style="{_esc(css)}"><datalist id="l{self._id}">{"".join(f"<option>{_esc(v)}</option>" for v in vs)}</datalist>'


class OptionMenu(Misc):
    def __init__(self, master, variable, value=None, *values, command=None, style=None):
        super().__init__(master)
        self._var, self._vs, self._cmd = variable, [value, *values], command
        if type(self).__module__ == "tkinter.ttk" and value is not None:
            variable.set(value)

    def _user(self, text):
        v = next((v for v in self._vs if str(v) == text), text)
        self._var.set(v)
        if self._cmd:
            self._cmd(v)

    def get(self):
        return str(self._var.get())

    def _draw(self):
        here = self.get()
        return f'<select class="en"{_at(self)}{self._off()} style="{_esc(self._css())}">' + ("" if here in map(str, self._vs) else f"<option selected hidden>{_esc(here)}</option>") + "".join(f'<option{" selected" if str(v) == here else ""}>{_esc(str(v))}</option>' for v in self._vs) + "</select>"

    def _see(self):
        return ("Entry", self.get())


class Checkbutton(Button):
    _more = ("variable", "onvalue", "offvalue", "indicatoron", "selectcolor")

    def __init__(self, master=None, cnf=None, **kw):
        super().__init__(master, cnf, **kw)
        if not isinstance(self._o.get("variable"), Variable):
            self._o["variable"] = IntVar()

    def _on(self):
        return self._o["variable"]._v == self._o.get("onvalue", 1) or self._o.get("onvalue", 1) == 1 and self._o["variable"]._v is True

    def select(self):
        self._o["variable"].set(self._o.get("onvalue", 1))

    def deselect(self):
        self._o["variable"].set(self._o.get("offvalue", 0))

    def toggle(self):
        self.deselect() if self._on() else self.select()

    def invoke(self):
        if self._off():
            return None
        self.toggle()
        f = self._o.get("command")
        return f() if f else None

    def instate(self, s):
        return self._on()

    def _draw(self):
        return f'<label class="ck" style="{_esc(self._css())}"><input type="checkbox"{_at(self)}{self._off()}{" checked" if self._on() else ""}>{_esc(self._text())}</label>'

    def _see(self):
        return ("Checkbutton", f"{self._text()} [{'x' if self._on() else ' '}]")


class Radiobutton(Checkbutton):
    _more = Checkbutton._more + ("value",)

    def _on(self):
        return str(self._o["variable"]._v) == str(self._o.get("value", ""))

    def select(self):
        self._o["variable"].set(self._o.get("value", ""))

    def deselect(self):
        self._o["variable"].set("")

    toggle = select

    def _draw(self):
        return super()._draw().replace('type="checkbox"', 'type="radio"')

    def _see(self):
        return ("Radiobutton", f"{self._text()} [{'x' if self._on() else ' '}]")


class Scale(Misc):
    _more = ("from", "to", "orient", "length", "resolution", "tickinterval", "showvalue", "variable", "label", "sliderlength", "troughcolor", "digits", "value")

    def __init__(self, master=None, cnf=None, **kw):
        super().__init__(master, cnf, **kw)
        if not isinstance(self._o.get("variable"), Variable):
            self._o["variable"] = DoubleVar(value=self._o.get("value", self._o.get("from", 0)))

    def get(self):
        v = float(self._o["variable"].get())
        return v if self._kind == "ttk" else int(v) if float(self._o.get("resolution", 1)).is_integer() and v.is_integer() else v

    def set(self, v):
        self._o["variable"].set(min(max(float(v), float(self._o.get("from", 0))), float(self._o.get("to", 100))))

    def _user(self, text):
        self.set(text)
        if self._o.get("command"):
            self._o["command"](str(self.get()))

    def _draw(self):
        o, up = self._o, str(self._o.get("orient", "horizontal" if self._kind == "ttk" else "vertical")) != "horizontal"
        n = int(o.get("length") or 100)
        val = "" if self._kind == "ttk" or not o.get("showvalue", 1) else f"<output>{self.get()}</output>"
        return f'<span class="sc{" up" if up else ""}" style="{_esc(self._css())}">{_esc(str(o.get("label", "")))}{val}<input type="range"{_at(self)}{self._off()} min="{o.get("from", 0)}" max="{o.get("to", 100)}" step="{"any" if self._kind == "ttk" else o.get("resolution", 1)}" value="{self.get()}" style="{"height" if up else "width"}:{n}px"></span>'

    def _see(self):
        return ("Scale", str(self.get()))


class Progressbar(Misc):
    _more = ("orient", "length", "mode", "maximum", "value", "variable", "phase")

    def __setitem__(self, k, v):
        super().__setitem__(k, v)
        if k == "value" and isinstance(self._o.get("variable"), Variable):
            self._o["variable"].set(v)

    def _val(self):
        v = self._o.get("variable")
        return float(v.get() if isinstance(v, Variable) else self._o.get("value", 0) or 0)

    def step(self, n=1.0):
        self["value"] = (self._val() + n) % float(self._o.get("maximum", 100))

    def start(self, ms=50):
        self._o["_run"] = True

    def stop(self):
        self._o["_run"] = False
        self["value"] = 0

    def _draw(self):
        o = self._o
        moving = o.get("_run") or o.get("mode") == "indeterminate" and o.get("_run")
        return f'<progress{_at(self)} max="{o.get("maximum", 100)}"{"" if moving else f" value={self._val()}"} style="width:{int(o.get("length") or 100)}px"></progress>'

    def _see(self):
        return ("Progressbar", f"{self._val():g}")


class Separator(Misc):
    _more = ("orient",)

    def _draw(self):
        return f'<hr{_at(self)} class="{"up" if self._o.get("orient") == "vertical" else ""}">'


class Scrollbar(Misc):
    _more = ("orient", "elementborderwidth", "jump")
    set = get = lambda self, *a: None

    def _draw(self):
        return ""


# ---------------------------------------------------------------- text, list, table
class Text(Misc):
    _more = Entry._more + ("wrap", "undo", "spacing1", "spacing2", "spacing3", "tabs", "yscrollcommand", "maxundo", "autoseparators", "blockcursor", "insertofftime", "insertontime")

    def __init__(self, master=None, cnf=None, **kw):
        self._v, self._tags, self._looks, self._sel = "", [], {}, None
        super().__init__(master, cnf, **kw)

    def _pos(self, i):
        i = str(i)
        if i == "insert":
            return len(self._v) if self._sel is None else self._sel[1]
        if i == "sel.first" or i == "sel.last":
            if not self._sel or self._sel[0] == self._sel[1]:
                raise TclError('text doesn\'t contain any characters tagged with "sel"')
            return self._sel[i == "sel.last"]
        m = re.fullmatch(r"(end|\d+\.(?:\d+|end))((?:\s*[+-]\s*\d+\s*\w+|\s+(?:linestart|lineend|wordstart|wordend))*)", i.strip())
        if not m:
            raise TclError(f'bad text index "{i}"')
        lines = self._v.split("\n")
        if m.group(1) == "end":
            p = len(self._v) + 1
        else:
            a, b = m.group(1).split(".")
            a = int(a)
            p = 0 if a < 1 else len(self._v) if a > len(lines) else sum(len(x) + 1 for x in lines[: a - 1]) + (len(lines[a - 1]) if b == "end" else min(int(b), len(lines[a - 1])))
        for sign, n, unit, word in re.findall(r"([+-])\s*(\d+)\s*(\w+)|(\w+start|\w+end)", m.group(2)):
            if word == "linestart":
                p = self._v.rfind("\n", 0, p) + 1
            elif word == "lineend":
                q = self._v.find("\n", p)
                p = len(self._v) if q < 0 else q
            elif unit.startswith("c"):
                p += int(sign + n)
        return max(0, p)

    def get(self, first, last=None):
        text, a = self._v + "\n", self._pos(first)
        return text[a : self._pos(last)] if last is not None else text[a : a + 1]

    def insert(self, index, text, *tags):
        if self._o.get("state") == "disabled":
            return
        p, text = min(self._pos(index), len(self._v)), str(text)
        self._v = self._v[:p] + text + self._v[p:]
        self._tags = [(n, a + len(text) if a >= p else a, b + len(text) if b > p else b) for n, a, b in self._tags]
        self._sel = None
        for t in tags:
            for name in t if isinstance(t, (tuple, list)) else [t]:
                self._tags.append((name, p, p + len(text)))

    def delete(self, first, last=None):
        if self._o.get("state") == "disabled":
            return
        a = self._pos(first)
        b = min(a + 1 if last is None else self._pos(last), len(self._v))
        self._v = self._v[:a] + self._v[b:]
        move = lambda p: p if p <= a else a if p <= b else p - (b - a)
        self._tags = [(n, move(x), move(y)) for n, x, y in self._tags if move(x) < move(y)]
        self._sel = None

    def replace(self, a, b, text):
        p = self._pos(a)
        self.delete(a, b)
        self._v = self._v[:p] + text + self._v[p:]

    def _user(self, text):
        self._v = text

    def index(self, i):
        p = min(self._pos(i), len(self._v) + 1)
        before = (self._v + "\n")[:p]
        return f"{before.count(chr(10)) + 1}.{len(before) - before.rfind(chr(10)) - 1}"

    def search(self, pattern, index, stopindex=None, nocase=False, regexp=False, **k):
        a, text = self._pos(index), self._v
        b = self._pos(stopindex) if stopindex else len(text)
        m = re.compile(pattern if regexp else re.escape(pattern), re.I if nocase else 0).search(text, a, min(b, len(text)))
        return self.index(f"1.0+{m.start()}c") if m else ""

    def tag_add(self, name, first, last=None, *more):
        a = self._pos(first)
        self._tags.append((name, a, a + 1 if last is None else min(self._pos(last), len(self._v))))

    def tag_remove(self, name, first, last=None):
        a, b = self._pos(first), self._pos(last if last is not None else first)
        self._tags = [t for t in self._tags if t[0] != name or t[2] <= a or t[1] >= b]

    def tag_configure(self, name, cnf=None, **kw):
        self._looks.setdefault(name, {}).update({SAME.get(k, k): v for k, v in kw.items()})

    tag_config = tag_configure

    def tag_delete(self, *names):
        self._tags = [t for t in self._tags if t[0] not in names]

    def tag_names(self, index=None):
        return tuple(self._looks)

    see = yview = xview = mark_set = edit_undo = edit_redo = edit_reset = edit_separator = lambda self, *a, **k: None

    def _draw(self):
        o = self._o
        css = self._css() + f"width:{int(o.get('width') or 80)}ch;height:{int(o.get('height') or 24) * 1.45}em;"
        if self._tags or self._off():
            cut = sorted({0, len(self._v), *(p for _, a, b in self._tags for p in (a, b))})
            out = ""
            for a, b in zip(cut, cut[1:]):
                look = {}
                for n, x, y in self._tags:
                    if x <= a and b <= y:
                        look.update(self._looks.get(n, {}))
                c = _font_css(look.get("font")) + (f"color:{_colour(look['fg'])};" if look.get("fg") else "") + (f"background:{_colour(look['bg'])};" if look.get("bg") else "") + ("text-decoration:underline;" if look.get("underline") else "")
                out += f'<span style="{_esc(c)}">{_esc(self._v[a:b])}</span>' if c else _esc(self._v[a:b])
            edit = "" if self._off() else ' contenteditable="plaintext-only"'
            return f'<div class="tx"{_at(self)}{edit} style="{_esc(css)}">{out}</div>'
        return f'<textarea class="tx"{_at(self)} spellcheck="false" style="{_esc(css)}">\n{_esc(self._v)}</textarea>'

    def _see(self):
        return ("Text", self._v)


class ScrolledText(Text):
    pass


class Listbox(Misc):
    _more = ("selectmode", "listvariable", "exportselection", "selectbackground", "selectforeground", "activestyle", "yscrollcommand", "xscrollcommand")

    def __init__(self, master=None, cnf=None, **kw):
        self._v, self._sel, self._looks = [], set(), {}
        super().__init__(master, cnf, **kw)

    def _items(self):
        v = self._o.get("listvariable")
        return [str(x) for x in (v._v if not isinstance(v._v, str) else v._v.split())] if isinstance(v, Variable) else self._v

    def _i(self, i):
        n = len(self._items())
        return n if i == "end" else (min(self._sel) if self._sel else 0) if i in ("active", "anchor") else int(i)

    def insert(self, index, *items):
        i = self._i(index)
        self._v[i:i] = [str(x) for x in items]
        self._sel = {s + len(items) if s >= i else s for s in self._sel}

    def delete(self, first, last=None):
        a = self._i(first)
        b = min(a if last is None else self._i(last), len(self._v) - 1)
        del self._v[a : b + 1]
        self._sel = {s if s < a else s - (b - a + 1) for s in self._sel if s < a or s > b}

    def get(self, first, last=None):
        v, a = self._items(), self._i(first)
        if last is not None:
            return tuple(v[a : self._i(last) + 1])
        return v[min(a, len(v) - 1)] if v and a <= len(v) else ""

    def size(self):
        return len(self._items())

    def curselection(self):
        return tuple(sorted(s for s in self._sel if s < self.size()))

    def selection_set(self, first, last=None):
        self._sel |= set(range(self._i(first), (self._i(first) if last is None else self._i(last)) + 1))

    select_set = selection_set

    def selection_clear(self, first, last=None):
        self._sel -= set(range(self._i(first), (self._i(first) if last is None else self._i(last)) + 1))

    select_clear = selection_clear

    def selection_includes(self, i):
        return self._i(i) in self._sel

    def itemconfig(self, i, **kw):
        self._looks[self._i(i)] = {SAME.get(k, k): v for k, v in kw.items()}

    itemconfigure = itemconfig

    def index(self, i):
        return self._i(i)

    see = activate = yview = xview = nearest = lambda self, *a: 0

    def _draw(self):
        o = self._o
        css = self._css() + f"width:{int(o.get('width') or 20)}ch;height:{int(o.get('height') or 10) * 1.6}em;"
        many = str(o.get("selectmode", "browse")) in ("multiple", "extended")
        rows = ""
        for i, x in enumerate(self._items()):
            k = self._looks.get(i, {})
            c = (f"color:{_colour(k['fg'])};" if k.get("fg") else "") + (f"background:{_colour(k['bg'])};" if k.get("bg") else "")
            rows += f'<li data-i="{i}" class="{"on" if i in self._sel else ""}" style="{c}">{_esc(x) or "&nbsp;"}</li>'
        return f'<ul class="ls"{_at(self)} data-many="{int(many)}" style="{_esc(css)}">{rows}</ul>'

    def _see(self):
        return ("Listbox", " / ".join(("*" if i in self._sel else "") + x for i, x in enumerate(self._items())))


class Treeview(Misc):
    _more = ("columns", "show", "displaycolumns", "selectmode", "yscrollcommand", "xscrollcommand")

    def __init__(self, master=None, cnf=None, **kw):
        self._heads, self._cols, self._rows, self._kids, self._sel, self._k = {}, {}, {}, {"": []}, (), 0
        super().__init__(master, cnf, **kw)

    def _names_(self):
        c = self._o.get("columns") or ()
        return c.split() if isinstance(c, str) else list(c)

    def _col_(self, c):
        return self._names_()[int(c[1:]) - 1] if isinstance(c, str) and re.fullmatch(r"#[1-9]\d*", c) else self._names_()[c] if isinstance(c, int) else c

    def heading(self, column, option=None, **kw):
        self._heads.setdefault(self._col_(column), {}).update(kw)
        return self._heads[self._col_(column)]

    def column(self, column, option=None, **kw):
        self._cols.setdefault(self._col_(column), {}).update(kw)
        return self._cols[self._col_(column)]

    def insert(self, parent, index, iid=None, **kw):
        if iid is None:
            self._k += 1
            iid = f"I{self._k:03X}"
        iid = str(iid)
        if iid in self._rows:
            raise TclError(f"Item {iid} already exists")
        v = kw.get("values", ())
        self._rows[iid] = {"text": str(kw.get("text", "")), "values": [v] if isinstance(v, str) and " " not in v else v.split() if isinstance(v, str) else list(v), "tags": kw.get("tags", ()), "parent": parent, "open": kw.get("open", False)}
        self._kids[iid] = []
        k = self._kids[parent]
        k.insert(len(k) if index == "end" else int(index), iid)
        return iid

    def delete(self, *items):
        for i in items:
            self.delete(*self._kids.get(i, ()))
            if i in self._rows:
                self._kids[self._rows.pop(i)["parent"]].remove(i)
                self._kids.pop(i, None)
        self._sel = tuple(s for s in self._sel if s in self._rows)

    def get_children(self, item=None):
        return tuple(self._kids[item or ""])

    def item(self, item, option=None, **kw):
        r = self._rows[item]
        if "values" in kw:
            kw["values"] = list(kw["values"])
        r.update(kw)
        out = {"text": r["text"], "image": "", "values": r["values"], "open": r["open"], "tags": r["tags"]}
        return out[option] if option else out

    def set(self, item, column=None, value=None):
        r, c = self._rows[item], self._names_()
        if column is None:
            return dict(zip(c, r["values"]))
        i = c.index(self._col_(column))
        if value is None:
            return r["values"][i]
        r["values"][i] = value
        return None

    def move(self, item, parent, index):
        self._kids[self._rows[item]["parent"]].remove(item)
        k = self._kids[parent]
        k.insert(len(k) if index == "end" else int(index), item)
        self._rows[item]["parent"] = parent

    def selection(self):
        return self._sel

    def selection_set(self, *items):
        self._sel = tuple(items[0]) if len(items) == 1 and isinstance(items[0], (tuple, list)) else items

    def selection_remove(self, *items):
        self._sel = tuple(s for s in self._sel if s not in items)

    def focus(self, item=None):
        return self._sel[0] if self._sel else ""

    def exists(self, item):
        return item in self._rows

    def index(self, item):
        return self._kids[self._rows[item]["parent"]].index(item)

    def parent(self, item):
        return self._rows[item]["parent"]

    def tag_configure(self, name, **kw):
        self._o.setdefault("_tags", {}).setdefault(name, {}).update({SAME.get(k, k): v for k, v in kw.items()})

    see = yview = xview = lambda self, *a: None

    def _walk(self, item="", depth=0):
        for i in self._kids[item]:
            yield i, depth
            yield from self._walk(i, depth + 1)

    def _draw(self):
        cols, show = self._names_(), str(self._o.get("show", "tree headings"))
        tree = "tree" in show or not cols
        cell = lambda t, c, tag="td": f'<{tag} style="text-align:{ {"w": "left", "e": "right", "center": "center"}.get(str(self._cols.get(c, {}).get("anchor", "w")), "left") };min-width:{int(self._cols.get(c, {}).get("width", 100))}px"{" data-h=" + json.dumps(str(c)) if tag == "th" and self._heads.get(c, {}).get("command") else ""}>{t}</{tag}>'
        head = "" if "headings" not in show else "<thead><tr>" + (cell(_esc(str(self._heads.get("#0", {}).get("text", ""))), "#0", "th") if tree else "") + "".join(cell(_esc(str(self._heads.get(c, {}).get("text", ""))), c, "th") for c in cols) + "</tr></thead>"
        body = ""
        for i, depth in self._walk():
            r = self._rows[i]
            look = {}
            for t in (r["tags"] if not isinstance(r["tags"], str) else r["tags"].split()):
                look.update(self._o.get("_tags", {}).get(t, {}))
            css = (f"background:{_colour(look['bg'])};" if look.get("bg") else "") + (f"color:{_colour(look['fg'])};" if look.get("fg") else "")
            body += f'<tr data-i="{_esc(i)}" class="{"on" if i in self._sel else ""}" style="{css}">' + (cell("&emsp;" * depth + _esc(r["text"]), "#0") if tree else "") + "".join(cell(_esc(str(v)), c) for c, v in zip(cols, r["values"])) + "</tr>"
        return f'<div class="tv"{_at(self)} style="height:{int(self._o.get("height") or 10) * 1.75 + 1.8}em"><table>{head}<tbody>{body}</tbody></table></div>'

    def _see(self):
        return ("Treeview", " / ".join(("*" if i in self._sel else "") + ", ".join(([self._rows[i]["text"]] if self._rows[i]["text"] else []) + [str(v) for v in self._rows[i]["values"]]) for i, _ in self._walk()))


class Notebook(Misc):
    _box = True

    def __init__(self, master=None, cnf=None, **kw):
        self._pages, self._now = [], 0
        super().__init__(master, cnf, **kw)

    def add(self, child, **kw):
        self._pages.append((child, str(kw.get("text", ""))))
        child._geo = ("tab", {}, S.order)

    def select(self, tab=None):
        if tab is None:
            return str(self._pages[self._now][0]) if self._pages else ""
        self._now = tab if isinstance(tab, int) else next(i for i, (c, _) in enumerate(self._pages) if c is tab or c._w == str(tab))
        return None

    def index(self, tab):
        return len(self._pages) if tab == "end" else self._now if tab == "current" else next(i for i, (c, _) in enumerate(self._pages) if c is tab or c._w == str(tab))

    def tab(self, i, option=None, **kw):
        c, t = self._pages[i]
        if "text" in kw:
            self._pages[i] = (c, kw["text"])
        return t

    def tabs(self):
        return tuple(c._w for c, _ in self._pages)

    def _draw(self):
        tabs = "".join(f'<button type="button" data-tab="{i}" class="{"on" if i == self._now else ""}">{_esc(t)}</button>' for i, (_, t) in enumerate(self._pages))
        page = _box_html(self._pages[self._now][0]) if self._pages else ""
        return f'<div class="nb"{_at(self)}><div class="tabs">{tabs}</div><div class="tab">{page}</div></div>'


class Style:
    def __init__(self, master=None):
        pass

    def configure(self, name, **kw):
        STYLES.setdefault(name, {}).update({SAME.get(k, k): v for k, v in kw.items()})

    def theme_use(self, name=None):
        return "default" if name is None else None

    map = layout = lookup = element_create = lambda self, *a, **k: None

    def theme_names(self):
        return ("default", "clam", "alt", "classic")


STYLES = {}


# ---------------------------------------------------------------- pictures and canvas
class PhotoImage:
    def __init__(self, name=None, cnf=None, master=None, file=None, data=None, width=0, height=0, format=None):
        import base64

        self._w, self._h, self._px = int(width), int(height), {}
        self._src = None
        if file is not None:
            try:
                with open(file, "rb") as f:
                    raw = f.read()
            except OSError:
                raise TclError(f'couldn\'t open "{file}": no such file or directory') from None
            self._src = "data:image/png;base64," + base64.b64encode(raw).decode()
        elif data:
            self._src = "data:image/png;base64," + (data.decode() if isinstance(data, bytes) else data)

    width, height = (lambda self: self._w), (lambda self: self._h)

    def put(self, colour, to=(0, 0)):
        self._px[tuple(to[:2])] = colour

    def zoom(self, x, y=None):
        return self

    subsample = zoom
    copy = zoom

    def _html(self):
        return f'<img alt="" src="{self._src}">' if self._src else ""


class Canvas(Misc):
    _more = ("scrollregion", "xscrollcommand", "yscrollcommand", "closeenough", "confine", "selectbackground", "insertbackground")
    LOOKS = set("fill outline width dash tags tag state font text anchor smooth arrow capstyle joinstyle start extent style image window justify angle activefill activeoutline activewidth stipple splinesteps arrowshape height disabledfill offset".split())

    def __init__(self, master=None, cnf=None, **kw):
        self._items, self._i, self._tagbinds = {}, 0, {}
        super().__init__(master, cnf, **kw)

    def _size(self):
        return self._o.get("width") or 378, self._o.get("height") or 265

    def _new(self, kind, a, kw):
        flat = []
        for x in a:
            flat += [y for z in x for y in (z if isinstance(z, (tuple, list)) else [z])] if isinstance(x, (tuple, list)) else [x]
        for k in kw:
            if k not in self.LOOKS:
                raise TclError(f'unknown option "-{k}"')
        for k in ("fill", "outline"):
            if kw.get(k):
                _colour(kw[k])
        need = {"rectangle": 4, "oval": 4, "arc": 4, "text": 2, "image": 2, "window": 2}.get(kind)
        if need and len(flat) != need or not need and (len(flat) < 4 or len(flat) % 2):
            raise TclError(f"wrong # coordinates: expected {need or 'at least 4'}, got {len(flat)}")
        self._i += 1
        t = kw.pop("tags", kw.pop("tag", ()))
        self._items[self._i] = {"kind": kind, "at": [float(_px(x)) for x in flat], "o": kw, "tags": t.split() if isinstance(t, str) else list(t)}
        return self._i

    def __getattr__(self, name):
        if name.startswith("create_") and name[7:] in ("line", "rectangle", "oval", "arc", "polygon", "text", "image", "window", "bitmap"):
            return lambda *a, **kw: self._new(name[7:], a, kw)
        raise AttributeError(f"'Canvas' object has no attribute '{name}'")

    def _find(self, t):
        if t == "all":
            return list(self._items)
        if t == "current":
            return [self._o["_current"]] if self._o.get("_current") in self._items else []
        if isinstance(t, int) or isinstance(t, str) and t.isdigit():
            return [int(t)] if int(t) in self._items else []
        return [i for i, x in self._items.items() if t in x["tags"]]

    def coords(self, item, *new):
        ids = self._find(item)
        if not new:
            return list(self._items[ids[0]]["at"]) if ids else []
        flat = [y for x in new for y in (x if isinstance(x, (tuple, list)) else [x])]
        for i in ids[:1]:
            self._items[i]["at"] = [float(x) for x in flat]
        return None

    def move(self, item, dx, dy):
        for i in self._find(item):
            self._items[i]["at"] = [v + float(dy if k % 2 else dx) for k, v in enumerate(self._items[i]["at"])]

    def moveto(self, item, x="", y=""):
        for i in self._find(item)[:1]:
            a, b, *_ = self.bbox(i)
            self.move(item, x - a if x != "" else 0, y - b if y != "" else 0)

    def scale(self, item, x, y, sx, sy):
        for i in self._find(item):
            self._items[i]["at"] = [y + (v - y) * sy if k % 2 else x + (v - x) * sx for k, v in enumerate(self._items[i]["at"])]

    def itemconfigure(self, item, cnf=None, **kw):
        for i in self._find(item):
            if "tags" in kw:
                t = kw["tags"]
                self._items[i]["tags"] = t.split() if isinstance(t, str) else list(t)
            self._items[i]["o"].update({k: v for k, v in kw.items() if k != "tags"})

    itemconfig = itemconfigure

    def itemcget(self, item, option):
        ids = self._find(item)
        return str(self._items[ids[0]]["o"].get(option, "")) if ids else ""

    def delete(self, *items):
        for t in items:
            for i in self._find(t):
                self._items.pop(i)

    def find_all(self):
        return tuple(self._items)

    def find_withtag(self, t):
        return tuple(self._find(t))

    def gettags(self, item):
        ids = self._find(item)
        return tuple(self._items[ids[0]]["tags"]) if ids else ()

    def addtag_withtag(self, new, t):
        for i in self._find(t):
            self._items[i]["tags"].append(new)

    def type(self, item):
        ids = self._find(item)
        return self._items[ids[0]]["kind"] if ids else None

    def bbox(self, *items):
        boxes = []
        for t in items:
            for i in self._find(t):
                it = self._items[i]
                xs, ys = it["at"][::2], it["at"][1::2]
                if it["kind"] == "text":
                    size = abs({"size": 9, **(_font_parts(it["o"]["font"]) if it["o"].get("font") else {})}["size"])
                    w, h = len(str(it["o"].get("text", ""))) * size * 0.4, size * 0.8
                    boxes.append((xs[0] - w, ys[0] - h, xs[0] + w, ys[0] + h))
                else:
                    boxes.append((min(xs) - 1, min(ys) - 1, max(xs) + 1, max(ys) + 1))
        return tuple(int(f(b[k] for b in boxes)) for k, f in enumerate((min, min, max, max))) if boxes else None

    def find_overlapping(self, x1, y1, x2, y2):
        out = []
        for i in self._items:
            b = self.bbox(i)
            if b[0] <= x2 and b[2] >= x1 and b[1] <= y2 and b[3] >= y1:
                out.append(i)
        return tuple(out)

    def find_enclosed(self, x1, y1, x2, y2):
        return tuple(i for i in self._items if (b := self.bbox(i)) and x1 <= b[0] and y1 <= b[1] and b[2] <= x2 and b[3] <= y2)

    def find_closest(self, x, y, halo=0, start=None):
        def far(i):
            b = self.bbox(i)
            return max(b[0] - x, 0, x - b[2]) ** 2 + max(b[1] - y, 0, y - b[3]) ** 2, -i

        return (min(self._items, key=far),) if self._items else ()

    def tag_bind(self, t, sequence=None, func=None, add=None):
        self._tagbinds.setdefault((t, _seq(sequence)), []).append(func)

    def tag_raise(self, t, above=None):
        for i in self._find(t):
            self._items[i] = self._items.pop(i)

    lift = tkraise = tag_raise

    def tag_lower(self, t, below=None):
        ids = self._find(t)
        self._items = {**{i: self._items[i] for i in ids}, **{i: v for i, v in self._items.items() if i not in ids}}

    canvasx = canvasy = lambda self, v, g=None: float(v)
    xview = yview = postscript = focus_item = xview_scroll = yview_scroll = lambda self, *a, **k: None

    def _draw(self):
        w, h = (int(_px(v)) for v in self._size())
        out = "".join(self._svg(i, it) for i, it in self._items.items() if it["o"].get("state") != "hidden")
        return f'<svg class="cv"{_at(self)} width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="{_esc(self._css())}">{out}</svg>'

    def _svg(self, i, it):
        k, a, o = it["kind"], it["at"], it["o"]
        num = lambda v: f"{v:g}"
        line, fill = o.get("outline", "" if k == "polygon" else "black"), o.get("fill", "black" if k in ("line", "text", "polygon") else "")
        paint = lambda c: _colour(c) if c else "none"
        dash = f' stroke-dasharray="{" ".join(map(str, o["dash"] if isinstance(o["dash"], (tuple, list)) else [o["dash"]]))}"' if o.get("dash") else ""
        base = f' data-c="{i}" stroke-width="{num(float(o.get("width", 1)))}"{dash}'
        if k == "line":
            pts = list(zip(a[::2], a[1::2]))
            heads = {"last": [-1], "first": [0], "both": [0, -1]}.get(o.get("arrow"), [])
            tips = ""
            for e in heads:
                (x, y), (p, q) = (pts[-1], pts[-2]) if e else (pts[0], pts[1])
                n = ((x - p) ** 2 + (y - q) ** 2) ** 0.5 or 1
                u, v, s = (x - p) / n, (y - q) / n, 8 + float(o.get("width", 1)) * 1.5
                tips += f'<polygon data-c="{i}" fill="{paint(fill)}" points="{num(x)},{num(y)} {num(x - u * s - v * s * 0.4)},{num(y - v * s + u * s * 0.4)} {num(x - u * s + v * s * 0.4)},{num(y - v * s - u * s * 0.4)}"/>'
            cap = {"round": "round", "projecting": "square"}.get(o.get("capstyle"), "butt")
            if o.get("smooth") and len(pts) > 2:
                d = f"M{num(pts[0][0])} {num(pts[0][1])}"
                for (x, y), (p, q) in zip(pts[1:-1], pts[2:]):
                    m = ((x + p) / 2, (y + q) / 2) if (p, q) != pts[-1] else (p, q)
                    d += f"Q{num(x)} {num(y)} {num(m[0])} {num(m[1])}"
                return f'<path{base} fill="none" stroke="{paint(fill)}" stroke-linecap="{cap}" d="{d}"/>' + tips
            return f'<polyline{base} fill="none" stroke="{paint(fill)}" stroke-linecap="{cap}" stroke-linejoin="round" points="{" ".join(f"{num(x)},{num(y)}" for x, y in pts)}"/>' + tips
        if k == "polygon":
            return f'<polygon{base} fill="{paint(fill)}" stroke="{paint(line)}" points="{" ".join(f"{num(x)},{num(y)}" for x, y in zip(a[::2], a[1::2]))}"/>'
        if k in ("rectangle", "oval", "arc"):
            x1, x2, y1, y2 = min(a[0], a[2]), max(a[0], a[2]), min(a[1], a[3]), max(a[1], a[3])
            look = f'{base} fill="{paint(fill)}" stroke="{paint(line)}"'
            if k == "rectangle":
                return f'<rect{look} x="{num(x1)}" y="{num(y1)}" width="{num(x2 - x1)}" height="{num(y2 - y1)}"/>'
            cx, cy, rx, ry = (x1 + x2) / 2, (y1 + y2) / 2, (x2 - x1) / 2, (y2 - y1) / 2
            if k == "oval" or abs(float(o.get("extent", 90))) >= 360:
                return f'<ellipse{look} cx="{num(cx)}" cy="{num(cy)}" rx="{num(rx)}" ry="{num(ry)}"/>'
            import math

            s, e = math.radians(float(o.get("start", 0))), math.radians(float(o.get("start", 0)) + float(o.get("extent", 90)))
            p, q = (cx + rx * math.cos(s), cy - ry * math.sin(s)), (cx + rx * math.cos(e), cy - ry * math.sin(e))
            curve = f"A{num(rx)} {num(ry)} 0 {int(abs(e - s) > math.pi)} {int(e < s)} {num(round(q[0], 2))} {num(round(q[1], 2))}"
            start = f"{num(round(p[0], 2))} {num(round(p[1], 2))}"
            style = str(o.get("style", "pieslice"))
            d = f"M{start}{curve}" + ("Z" if style == "chord" else "") if style != "pieslice" else f"M{num(cx)} {num(cy)}L{start}{curve}Z"
            return f'<path{look.replace(paint(fill), "none", 1) if style == "arc" else look} d="{d}"/>'
        if k == "text":
            where = str(o.get("anchor", "center"))
            ax = "start" if "w" in where else "end" if where.endswith("e") and where != "center" else "middle"
            lines = str(o.get("text", "")).split("\n")
            size = {"size": 9, **(_font_parts(o["font"]) if o.get("font") else {})}["size"]
            px = abs(size) if size < 0 else size * 1.45
            y = a[1] + px * (0.8 if where.startswith("n") else -0.25 - 1.2 * (len(lines) - 1) if where.startswith("s") else 0.35 - 0.6 * (len(lines) - 1))
            spans = "".join(f'<tspan x="{num(a[0])}" y="{num(round(y + n * px * 1.2, 1))}">{_esc(t) or " "}</tspan>' for n, t in enumerate(lines))
            return f'<text data-c="{i}" fill="{paint(fill)}" text-anchor="{ax}" style="{_esc(f"font-size:{px:g}px;" + _font_css(o.get("font")))}">{spans}</text>'
        if k == "image" and isinstance(o.get("image"), PhotoImage) and o["image"]._src:
            return f'<image data-c="{i}" href="{o["image"]._src}" x="{num(a[0])}" y="{num(a[1])}"/>'
        if k == "window" and o.get("window") is not None:
            return f'<foreignObject x="{num(a[0])}" y="{num(a[1])}" width="300" height="300"><div xmlns="http://www.w3.org/1999/xhtml">{_one(o["window"])}</div></foreignObject>'
        return ""

    def _see(self):
        r = lambda v: f"{round(v, 1):g}"
        rows = [f"{x['kind']} ({', '.join(map(r, x['at']))})" + (f" {x['o']['text']}" if "text" in x["o"] else "") + (f" {x['o']['fill']}" if x["o"].get("fill") else "") for x in self._items.values() if x["o"].get("state") != "hidden"]
        return ("Canvas", " / ".join(rows))


class Menu(Misc):
    _more = ("tearoff", "postcommand", "title", "type")

    def __init__(self, master=None, cnf=None, **kw):
        self._items = []
        super().__init__(master, cnf, **kw)

    def add_command(self, label="", command=None, **kw):
        self._items.append(["command", label, command, kw])

    def add_cascade(self, label="", menu=None, **kw):
        self._items.append(["cascade", label, menu, kw])

    def add_separator(self, **kw):
        self._items.append(["separator", "", None, kw])

    def add_checkbutton(self, label="", variable=None, command=None, **kw):
        v = variable or BooleanVar()
        self._items.append(["command", label, lambda: (v.set(not v.get()), command and command()), {**kw, "check": v}])

    def add_radiobutton(self, label="", variable=None, value=None, command=None, **kw):
        self._items.append(["command", label, lambda: (variable.set(label if value is None else value), command and command()), kw])

    def entryconfig(self, i, **kw):
        k = len(self._items) - 1 if i == "end" else i if isinstance(i, int) else next(n for n, x in enumerate(self._items) if x[1] == i)
        x = self._items[k]
        x[1], x[2] = kw.pop("label", x[1]), kw.pop("command", x[2])
        x[3].update(kw)

    entryconfigure = entryconfig

    def delete(self, a, b=None):
        n = len(self._items)
        i = n - 1 if a == "end" else int(a)
        del self._items[i : (n if b == "end" else i + 1 if b is None else int(b) + 1)]

    def post(self, x, y):
        S.dialogs.append({"kind": "menu", "menu": self._html()})

    tk_popup = post

    def invoke(self, i):
        f = self._items[i][2]
        return f() if f else None

    def _html(self):
        out = ""
        for i, (k, label, x, kw) in enumerate(self._items):
            off = " disabled" if kw.get("state") == "disabled" else ""
            if k == "separator":
                out += "<hr>"
            elif k == "cascade":
                out += f'<details class="mn"><summary>{_esc(label)}</summary><div>{x._html() if x else ""}</div></details>'
            else:
                mark = ("✓ " if kw["check"].get() else "") if "check" in kw else ""
                out += f'<button type="button" data-m="{self._id}:{i}"{off}>{mark}{_esc(label)}<kbd>{_esc(str(kw.get("accelerator", "")))}</kbd></button>'
        return out


# ---------------------------------------------------------------- the picture of all windows
def _at(w):
    live = "1" if isinstance(w._o.get("textvariable"), Variable) and w._o["textvariable"]._traces or w._o.get("validatecommand") or any(k.startswith(("<Key", "<<Mod")) for k in w._binds) or isinstance(w, (Spinbox, Combobox, OptionMenu, Scale)) else ""
    top = w.winfo_toplevel()
    seqs = set(w._binds) | set(top._everywhere) | ({s for _, s in w._tagbinds} if isinstance(w, Canvas) else set())
    mouse = " ".join(sorted({s for s in seqs if re.match(r"<(Button|Motion|B\d-Motion|Double|Enter|Leave|MouseWheel)", s)}))
    return f' data-w="{w._id}"' + (' data-live="1"' if live else "") + (f' data-ev="{_esc(mouse)}"' if mouse else "") + (' data-focus="1"' if S.focus is w else "")


def _edge(o, kind):
    px, py = _pair(o.get("padx", 0)), _pair(o.get("pady", 0))
    css = f"margin:{py[0]:g}px {px[1]:g}px {py[1]:g}px {px[0]:g}px;" if any(px + py) else ""
    if o.get("ipadx") or o.get("ipady"):
        css += f"padding:{_px(o.get('ipady', 0))}px {_px(o.get('ipadx', 0))}px;"
    return css


def _one(w, css=""):
    """One widget with its place."""
    inner = _box_html(w) if w._box and not isinstance(w, Notebook) else w._draw()
    return f'<div class="at" style="{_esc(css)}">{inner}</div>' if inner else ""


def _pack_html(kids):
    """pack(): the first child takes its side of the free place, the others share the rest."""
    if not kids:
        return ""
    w, o = kids[0], kids[0]._geo[1]
    side, fill, grow = str(o.get("side", "top")), str(o.get("fill", "none")), str(o.get("expand", 0)) in ("1", "True", "yes")
    same = [k for k in kids if str(k._geo[1].get("side", "top")) == side]
    run = kids[: next((i for i, k in enumerate(kids) if str(k._geo[1].get("side", "top")) != side), len(kids))]
    column = side in ("top", "bottom")
    parts = []
    for k in run:
        q = k._geo[1]
        f, g, a = str(q.get("fill", "none")), str(q.get("expand", 0)) in ("1", "True", "yes"), str(q.get("anchor", "center"))
        along, across = ("y", "x") if column else ("x", "y")
        css = _edge(q, "pack") + (f"flex:1 1 auto;" if g else "flex:0 0 auto;")
        place = {"x": "flex-start" if "w" in a else "flex-end" if a in ("e", "ne", "se") else "center", "y": "flex-start" if a.startswith("n") else "flex-end" if a.startswith("s") else "center"}
        css += "align-self:stretch;" if f in (across, "both") else f"align-self:{place[across]};"
        if g and f not in (along, "both"):
            css += f"display:flex;{'flex-direction:column;' if column else ''}justify-content:{place[along]};{'align-items:stretch;' if f == across else ''}"
        parts.append((_one(k, css), g))
    rest = kids[len(run) :]
    html_run = "".join(p for p, _ in parts)
    if side in ("bottom", "right"):
        html_run = "".join(p for p, _ in reversed(parts))
    inner = f'<div class="rest">{_pack_html(rest)}</div>' if rest else ""
    order = html_run + inner if side in ("top", "left") else inner + html_run
    return f'<div class="{"col" if column else "row"}">{order}</div>' if rest or not column or True else order


def _box_html(w):
    """The inside of a window or frame."""
    kids = [c for c in w.winfo_children() if c._geo and not isinstance(c, Wm)]
    kids.sort(key=lambda c: c._geo[2])
    pack, grid, place = ([c for c in kids if c._geo[0] == k] for k in ("pack", "grid", "place"))
    out, css = "", ""
    if pack:
        out += _pack_html(pack)
    if grid:
        cols = max(c._geo[1].get("column", 0) + int(c._geo[1].get("columnspan", 1)) for c in grid)
        rows = max(c._geo[1].get("row", 0) + int(c._geo[1].get("rowspan", 1)) for c in grid)
        size = lambda conf, n: " ".join(f"minmax({_px(conf.get(i, {}).get('minsize', 0))}px,{conf[i]['weight']}fr)" if conf.get(i, {}).get("weight") else f"minmax({_px(conf.get(i, {}).get('minsize', 0))}px,auto)" for i in range(n))
        cells = ""
        for c in grid:
            q = c._geo[1]
            s = str(q.get("sticky", "")).lower()
            j = "stretch" if "e" in s and "w" in s else "start" if "w" in s else "end" if "e" in s else "center"
            i = "stretch" if "n" in s and "s" in s else "start" if "n" in s else "end" if "s" in s else "center"
            cells += _one(c, f"grid-area:{q.get('row', 0) + 1}/{q.get('column', 0) + 1}/span {q.get('rowspan', 1)}/span {q.get('columnspan', 1)};justify-self:{j};align-self:{i};" + _edge(q, "grid"))
        wide = any(x.get("weight") for x in w._col.values()) or w._grown
        tall = any(x.get("weight") for x in w._row.values())
        out += f'<div class="gr" style="grid-template-columns:{size(w._col, cols)};grid-template-rows:{size(w._row, rows)};{"" if wide else "justify-content:start;"}{"flex:1;" if tall else ""}">{cells}</div>'
    for c in place:
        q = c._geo[1]
        x, y = (f"calc({float(q.get('rel' + k, 0)) * 100:g}% + {_px(q.get(k, 0))}px)" for k in "xy")
        a = str(q.get("anchor", "nw"))
        move = {"center": "-50%,-50%", "n": "-50%,0", "s": "-50%,-100%", "e": "-100%,-50%", "w": "0,-50%", "ne": "-100%,0", "sw": "0,-100%", "se": "-100%,-100%"}.get(a, "0,0")
        box = "".join(f"{n}:{float(q['rel' + n]) * 100:g}%;" if "rel" + n in q else f"{n}:{_px(q[n])}px;" if n in q else "" for n in ("width", "height"))
        out += _one(c, f"position:absolute;left:{x};top:{y};transform:translate({move});{box}")
    o = w._o
    css += w._css()
    if isinstance(w, Wm):
        a, b = w._size() if w._geometry and "x" in w._geometry or "width" in o else (0, 0)
        css += f"min-width:{a}px;min-height:{b}px;" if a else ""
        if "padx" in o or "pady" in o:
            css += f"padding:{_px(o.get('pady', 0))}px {_px(o.get('padx', 0))}px;"
    else:
        if place or o.get("_fixed") or not kids:
            css += "".join(f"min-{k}:{_px(o[k])}px;" for k in ("width", "height") if o.get(k))
        pad = o.get("padding", None)
        if pad is not None:
            p = [_px(x) for x in (pad if isinstance(pad, (tuple, list)) else str(pad).split() if isinstance(pad, str) else [pad])]
            p = {1: p * 4, 2: [p[0], p[1], p[0], p[1]]}.get(len(p), p)
            css += f"padding:{p[1]:g}px {p[2 % len(p)]:g}px {p[-1]:g}px {p[0]:g}px;"
        elif "padx" in o or "pady" in o:
            css += f"padding:{_px(o.get('pady', 0))}px {_px(o.get('padx', 0))}px;"
    if isinstance(w, LabelFrame):
        return f'<fieldset class="bx"{_at(w)} style="{_esc(css)}"><legend>{_esc(w._text())}</legend>{out}</fieldset>'
    return f'<div class="bx"{_at(w)} style="{_esc(css)}">{out}</div>'


Misc._grown = False


def picture():
    """The HTML of all windows."""
    out = ""
    for w in S.tops:
        if w._hidden:
            continue
        menu = w._o.get("menu")
        bar = f'<div class="bar">{menu._html()}</div>' if isinstance(menu, Menu) else ""
        keys = " ".join(sorted({s for x in S.all.values() if x is w or x.winfo_toplevel() is w for s in x._binds} | set(w._everywhere)))
        out += f'<section class="win" data-top="{w._id}" data-keys="{_esc(keys)}"><header><span>{_esc(w._title)}</span><i>–</i><i>□</i><button type="button" data-close="{w._id}" aria-label="Close">✕</button></header>{bar}{_box_html(w)}</section>'
    return out


# ---------------------------------------------------------------- what the page sends
def _fire(w, seq, ev, tags=True):
    """All functions that are bound to this event: first the widget, then its window, then bind_all."""
    done = False
    top = w.winfo_toplevel()
    for place in ([w._binds] if w is top else [w._binds, top._binds]) + [top._everywhere]:
        for f in list(place.get(seq, ())):
            done = True
            if f(ev) == "break":
                return True
    return done


def _key(w, sym, char, phase="both"):
    if phase != "up":
        ev = Event(w, keysym=sym, char=char, type="KeyPress", keycode=ord(char) if len(char) == 1 else 0)
        for n in [f"<{sym}>", char, "<Key>"]:
            if n and _fire(w, n, ev):
                break
        if isinstance(w, Button) and sym == "space":
            w.invoke()
    if phase != "down" and w._alive:
        for n in (f"<KeyRelease-{sym}>", "<KeyRelease>"):
            if _fire(w, n, Event(w, keysym=sym, char=char, type="KeyRelease")):
                break


def _do(m):
    """Runs one event of the page."""
    for k, v in (m.get("values") or {}).items():
        w = S.all.get(k)
        if w is None:
            continue
        if isinstance(w, Listbox):
            w._sel = set(v)
        elif isinstance(w, Treeview):
            w._sel = tuple(v)
        elif isinstance(w, Text):
            w._v, w._sel = v["text"], tuple(v["sel"])
        elif hasattr(w, "_user") and not isinstance(w, (Scale, OptionMenu, Spinbox)) and w.get() != v:
            w._user(v)
    kind, w = m["type"], S.all.get(m.get("id"))
    if m.get("focus") in S.all:
        S.focus = S.all[m["focus"]]
    if kind == "after":
        S.clock = max(S.clock, m.get("clock", 0))
        for key in sorted((k for k in m["ids"] if k in S.timers), key=lambda k: S.timers[k][:2]):
            if key in S.timers:
                t, _, f, a = S.timers.pop(key)
                S.clock = max(S.clock, t)
                f(*a)
    elif kind == "menu":
        menu, i = m["id"].split(":")
        S.all[menu].invoke(int(i))
    elif w is None:
        return
    elif kind == "close":
        if w._close:
            w._close()
        else:
            w.destroy()
            S.live = S.live and S.root is not None
    elif kind == "command":
        ev = Event(w, type="ButtonPress", num=1)
        _fire(w, "<Button-1>", ev) if "<Button-1>" in w._binds else None
        if isinstance(w, Button):
            w.invoke()
        if w._alive:
            _fire(w, "<ButtonRelease-1>", ev)
    elif kind == "value":
        if hasattr(w, "_user") and "value" in m:
            w._user(m["value"])
        if isinstance(w, Combobox):
            _fire(w, "<<ComboboxSelected>>", Event(w, type="VirtualEvent"))
        if m.get("key") and w._alive:
            for n in ("<Key>", "<KeyRelease>"):
                _fire(w, n, Event(w, keysym=m["key"], char=m["key"] if len(m["key"]) == 1 else "", type=n.strip("<>")))
        _fire(w, "<<Modified>>", Event(w))
    elif kind == "select":
        if isinstance(w, Listbox):
            w._sel = set(m["value"])
            _fire(w, "<<ListboxSelect>>", Event(w, type="VirtualEvent"))
        elif isinstance(w, Treeview):
            w._sel = tuple(m["value"])
            _fire(w, "<<TreeviewSelect>>", Event(w, type="VirtualEvent"))
        if m.get("double") and w._alive:
            _fire(w, "<Double-Button-1>", Event(w, type="ButtonPress", num=1)) or _fire(w, "<Double-1>", Event(w, type="ButtonPress", num=1))
    elif kind == "heading":
        w._heads[m["value"]]["command"]()
    elif kind == "tab":
        w._now = m["value"]
        _fire(w, "<<NotebookTabChanged>>", Event(w))
    elif kind == "key":
        _key(w, m["key"], m.get("char", ""), m.get("phase", "both"))
    elif kind == "mouse":
        seq = m["seq"]
        ev = Event(w, x=round(m.get("x", 0)), y=round(m.get("y", 0)), x_root=round(m.get("x", 0)), y_root=round(m.get("y", 0)), num=int(re.sub(r"\D", "", seq) or 0), type=seq.strip("<>"), delta=m.get("delta", 0))
        if isinstance(w, Canvas):
            w._o["_current"] = m.get("item")
            it = w._items.get(m.get("item"))
            for (t, s), funcs in list(w._tagbinds.items()):
                if s == seq and it and (t == "all" or t == m.get("item") or t in it["tags"]):
                    for f in funcs:
                        f(ev)
        _fire(w, seq, ev)


def event(args):
    """Called by the page with one event as JSON; gives the new picture, the timers and the dialogs back."""
    import traceback

    m = json.loads(args)
    out, old = {}, sys.modules.get("__main__")
    S.answers = list(m.get("answers", ()))
    if m["type"] != "show":
        try:
            sys.modules["__main__"] = S.main or old
            _do(m)
        except _Ask as q:
            out["ask"] = q.args[0]
        except SystemExit:
            S.live = False
        except Exception as exc:  # noqa: BLE001 - like tkinter: show the mistake, the window stays
            tb = exc.__traceback__
            while tb and tb.tb_frame.f_code.co_filename.endswith("cs_gui.py"):
                tb = tb.tb_next
            print("Exception in Tkinter callback\n" + "".join(traceback.format_exception(type(exc), exc, tb)), file=sys.stderr)
        finally:
            sys.modules["__main__"] = old
    if S.root is None or not S.live:
        out["closed"] = True
        S.timers.clear()
    page = "" if S.root is None else picture()
    if page != S.last or m["type"] == "show":
        out["html"] = S.last = page
    out["timers"] = [[k, max(0, t - S.clock)] for k, (t, *_r) in S.timers.items()]
    out["clock"] = S.clock
    out["dialogs"], S.dialogs = S.dialogs, []
    return json.dumps(out)


def found(ns):
    """Did the program open a window and start mainloop()? Then the page shows it."""
    return {"kind": "gui", "title": S.root._title if S.root else ""} if S.shown and S.root is not None else None


# ---------------------------------------------------------------- dialogs
def _tell(kind, value):
    def f(title=None, message=None, **k):
        S.dialogs.append({"kind": kind, "title": str(title or ""), "message": str(message or "")})
        return value

    return f


def _question(kind, buttons, values):
    def f(title=None, message=None, **k):
        if S.answers:
            a = S.answers.pop(0)
            S.dialogs.append({"kind": "asked", "title": str(title or ""), "message": str(message or "")})
            return values.get(a, a)
        raise _Ask({"kind": kind, "title": str(title or ""), "message": str(message or ""), "buttons": buttons})

    return f


def _input(kind):
    def f(title=None, prompt="", **k):
        if S.answers:
            a = S.answers.pop(0)
            if a is None:
                return None
            try:
                return {"integer": int, "float": float}.get(kind, str)(a)
            except ValueError:
                S.dialogs.append({"kind": "error", "title": "Illegal value", "message": f"Not a{'n' if kind[0] == 'i' else ''} {kind}. Please try again."})
                return None
        raise _Ask({"kind": "input", "title": str(title or ""), "message": str(prompt or ""), "value": str(k.get("initialvalue") or k.get("initialfile") or "")})

    return f


# ---------------------------------------------------------------- the modules
CONSTANTS = {k: k.lower() for k in "LEFT RIGHT TOP BOTTOM CENTER BOTH X Y NONE HORIZONTAL VERTICAL RAISED SUNKEN FLAT RIDGE GROOVE SOLID NORMAL DISABLED ACTIVE HIDDEN END INSERT WORD CHAR SINGLE BROWSE MULTIPLE EXTENDED FIRST LAST ROUND ANCHOR ALL BUTT PROJECTING BEVEL MITER ARC PIESLICE CHORD".split()}
CONSTANTS |= {"N": "n", "S": "s", "E": "e", "W": "w", "NE": "ne", "NW": "nw", "SE": "se", "SW": "sw", "NS": "ns", "EW": "ew", "NSEW": "nsew", "NO": 0, "YES": 1, "FALSE": 0, "OFF": 0, "TRUE": 1, "ON": 1, "SEL": "sel", "SEL_FIRST": "sel.first", "SEL_LAST": "sel.last", "CURRENT": "current", "TkVersion": 8.6, "TclVersion": 8.6}
CLASSES = [Tk, Toplevel, Frame, LabelFrame, PanedWindow, Label, Message, Button, Entry, Spinbox, OptionMenu, Checkbutton, Radiobutton, Scale, Scrollbar, Text, Listbox, Canvas, Menu, Variable, StringVar, IntVar, DoubleVar, BooleanVar, PhotoImage, Event, TclError, Misc, Wm]
TTK_ONLY = {"Combobox": Combobox, "Progressbar": Progressbar, "Separator": Separator, "Treeview": Treeview, "Notebook": Notebook, "Style": Style}


def _themed(base):
    """The ttk version of a widget: takes style=..., has state([...]), refuses bg and fg like the real one."""
    def names(self):
        return base._names(self) - {"bg", "fg", "relief", "bd", "activebackground"} if base in (Button, Entry, Checkbutton, Radiobutton, Combobox) else base._names(self)

    def css(self, *a):
        look = {**STYLES.get("T" + base.__name__, {}), **STYLES.get(str(self._o.get("style", "")), {})}
        keep = self._o
        self._o = {**{k: v for k, v in look.items() if k in COMMON}, **keep}
        try:
            return base._css(self, *a)
        finally:
            self._o = keep

    def state(self, spec=None):
        for s in spec or ():
            self._o["state"] = "normal" if s.startswith("!") else s

    return type(base.__name__, (base,), {"_names": names, "_css": css, "_kind": "ttk", "state": state, "instate": lambda self, s: self._o.get("state") in s if base not in (Checkbutton, Radiobutton) else self._on()})


def _modules():
    STYLES.clear()
    tk = types.ModuleType("tkinter")
    tk.__path__ = []
    tk.__spec__ = importlib.machinery.ModuleSpec("tkinter", None, is_package=True)
    tk.__doc__ = "Stand-in for tkinter in the browser."
    tk.__dict__.update({c.__name__: c for c in CLASSES}, **CONSTANTS)
    tk.mainloop = lambda n=0: S.root.mainloop() if S.root else None
    tk.getint, tk.getdouble, tk.NoDefaultRoot = int, float, lambda: None
    parts = {"tkinter": tk}

    def part(name, **what):
        m = types.ModuleType(f"tkinter.{name}")
        m.__spec__ = importlib.machinery.ModuleSpec(f"tkinter.{name}", None)
        m.__dict__.update(what)
        parts[f"tkinter.{name}"] = m
        setattr(tk, name, m)

    ttk = {c.__name__: _themed(c) for c in (Frame, Label, Button, Entry, Spinbox, Checkbutton, Radiobutton, Scale, Scrollbar, PanedWindow, OptionMenu)}
    ttk |= {"LabelFrame": _themed(LabelFrame), "Labelframe": _themed(LabelFrame), "PanedWindow": _themed(PanedWindow), "Panedwindow": _themed(PanedWindow)}
    ttk |= {k: _themed(v) if isinstance(v, type) and issubclass(v, Misc) else v for k, v in TTK_ONLY.items()}
    part("ttk", **ttk)
    part("constants", **{k: v for k, v in CONSTANTS.items() if not k.startswith("T") or k == "TOP" or k == "TRUE"})
    yes = {"yes": True, "no": False, "ok": True, "cancel": False, "retry": True}
    part("messagebox", showinfo=_tell("info", "ok"), showwarning=_tell("warning", "ok"), showerror=_tell("error", "ok"), askyesno=_question("question", ["yes", "no"], yes), askokcancel=_question("question", ["ok", "cancel"], yes),
         askretrycancel=_question("warning", ["retry", "cancel"], yes), askyesnocancel=_question("question", ["yes", "no", "cancel"], {"yes": True, "no": False, "cancel": None}), askquestion=_question("question", ["yes", "no"], {}), INFO="info", WARNING="warning", ERROR="error")
    part("simpledialog", askstring=_input("string"), askinteger=_input("integer"), askfloat=_input("float"))
    part("filedialog", askopenfilename=_input("string"), asksaveasfilename=_input("string"), askdirectory=_input("string"), askopenfile=lambda mode="r", **k: (lambda n: open(n, mode) if n else None)(_input("string")("Open", "Name of the file")),
         asksaveasfile=lambda mode="w", **k: (lambda n: open(n, mode) if n else None)(_input("string")("Save as", "Name of the file")))
    part("colorchooser", askcolor=lambda *a, **k: (lambda c: (tuple(int(c[i : i + 2], 16) for i in (1, 3, 5)), c) if c else (None, None))(_ask_colour(k.get("title") or "Colour")))
    part("font", Font=Font, families=lambda *a: ("Arial", "Courier New", "Georgia", "Segoe UI", "Times New Roman", "Verdana"), nametofont=lambda name, *a: Font(), NORMAL="normal", BOLD="bold", ITALIC="italic", ROMAN="roman")
    part("scrolledtext", ScrolledText=ScrolledText)
    exported = [n for n in tk.__dict__ if not n.startswith("_") and n not in ("ttk", "messagebox", "simpledialog", "filedialog", "colorchooser", "font", "scrolledtext")]
    tk.__all__ = exported
    parts["tkinter.ttk"].__all__ = sorted(ttk)
    return parts


def _ask_colour(title):
    if S.answers:
        return S.answers.pop(0)
    raise _Ask({"kind": "colour", "title": title, "message": "", "value": "#3366cc"})


# ---------------------------------------------------------------- checks
def _widgets(w):
    for c in w.winfo_children():
        if isinstance(c, Wm):
            continue
        if c._geo or isinstance(c, Menu):
            yield c
            if isinstance(c, Notebook):
                for p, _ in c._pages:
                    yield from _widgets(p)
            else:
                yield from _widgets(c)
    if isinstance(w, Canvas):
        for it in w._items.values():
            if it["kind"] == "window":
                yield it["o"]["window"]


def look():
    """What a user sees: titles and contents, without the arrangement."""
    seen = [("Window", w._title) for w in S.tops if not w._hidden]
    for t in S.tops:
        seen += [s for w in _widgets(t) if (s := w._see())]
    seen += [("Message box" if d["kind"] != "asked" else "Question", f"{d['title']}: {d['message']}") for d in S.dialogs if d["kind"] != "menu"]
    return seen


def _all(*kinds):
    return [w for t in S.tops for w in _widgets(t) if isinstance(w, kinds)]


def act(step):
    """One step of a check: ["click", "Add"], ["type", 0, "text"], ["key", "Return"], ["wait", 1000] ..."""
    S.dialogs = []
    what, *a = step
    if what == "answer":
        S.answers = list(a)
        return
    if what == "click":
        for w in _all(Button, Label):
            if w._text() == a[0]:
                if isinstance(w, Button):
                    _do({"type": "command", "id": w._id})
                else:
                    _do({"type": "mouse", "id": w._id, "seq": "<Button-1>", "x": 1, "y": 1})
                return
        for w in list(S.all.values()):
            if isinstance(w, Menu):
                for i, x in enumerate(w._items):
                    if x[0] == "command" and x[1] == a[0]:
                        _do({"type": "menu", "id": f"{w._id}:{i}"})
                        return
        for w in list(S.all.values()):
            if isinstance(w, Notebook) and w._alive:
                for i, (_, text) in enumerate(w._pages):
                    if text == a[0]:
                        _do({"type": "tab", "id": w._id, "value": i})
                        return
        raise _Missing(f"There is no button “{a[0]}” in the window.")
    if what == "press":  # the k-th button of all windows, in the order they were made
        ws = sorted((w for w in S.all.values() if isinstance(w, Button) and w._alive), key=lambda w: int(re.sub(r"\D", "", w._id)))
        if a[0] >= len(ws):
            raise _Missing(f"The window has {len(ws)} buttons, number {a[0] + 1} is needed.")
        _do({"type": "command", "id": ws[a[0]]._id})
        return
    if what in ("type", "write", "choose", "set", "select"):
        kinds = {"type": (Entry,), "write": (Text,), "choose": (Combobox, OptionMenu, Spinbox), "set": (Scale,), "select": (Listbox, Treeview)}[what]
        ws = [w for w in _all(*kinds) if what != "type" or not isinstance(w, (Combobox, Spinbox))]
        if a[0] >= len(ws):
            raise _Missing(f"The window has {len(ws)} fields of this kind ({kinds[0].__name__}), number {a[0] + 1} is needed.")
        w = ws[a[0]]
        S.focus = w
        if what == "type":
            text = str(a[1])
            now = ""
            w._user("")
            for c in text:
                now += c
                _do({"type": "value", "id": w._id, "value": now if w.get() == now[:-1] else w.get() + c, "key": c})
        elif what == "write":
            w._user(a[1])
            _do({"type": "value", "id": w._id, "key": a[1][-1:] or "BackSpace"})
        elif what == "select":
            v = a[1] if isinstance(a[1], list) else [a[1]]
            _do({"type": "select", "id": w._id, "value": [w.get_children()[i] for i in v] if isinstance(w, Treeview) else v, "double": len(a) > 2})
        else:
            _do({"type": "value", "id": w._id, "value": str(a[1])})
        return
    if what == "key":
        w = S.focus if S.focus is not None and S.focus._alive else S.tops[0]
        _do({"type": "key", "id": w._id, "key": a[0], "char": a[0] if len(a[0]) == 1 else ""})
        return
    if what == "mouse":
        w = _all(Canvas)[0] if _all(Canvas) else S.tops[0]
        item = next((i for i in reversed(w.find_overlapping(a[1], a[2], a[1], a[2]))), None) if isinstance(w, Canvas) else None
        _do({"type": "mouse", "id": w._id, "seq": a[0], "x": a[1], "y": a[2], "item": item})
        return
    if what == "close":
        _do({"type": "close", "id": S.tops[-1]._id})
        return
    if what == "wait":
        until = S.clock + a[0]
        for _ in range(5000):
            due = [k for k, (t, *_r) in S.timers.items() if t <= until]
            if not due:
                break
            _do({"type": "after", "ids": [min(due, key=lambda k: S.timers[k][:2])]})
        S.clock = until
        return
    raise ValueError(what)


class _Missing(Exception):
    """A step needs a button or field that the window does not have."""


def play(source, steps, rt, say=None):
    """Runs a program from the start and does the steps; gives what the user sees after each one."""
    home = getattr(rt, "_HOME", None)
    if home:  # both programs start with the same files
        os.chdir(home)
        for name in os.listdir(home):
            shutil.rmtree(name, ignore_errors=True) if os.path.isdir(name) else os.remove(name)
        rt._write_files(getattr(rt, "_given", None))
    fresh()
    random.seed(7)
    out, step = [], None
    with contextlib.redirect_stdout(io.StringIO()):
        try:
            rt._exec_main(source)
            out.append(look())
            S.main = sys.modules["__main__"]
            for step in steps:
                try:
                    act(step)
                except _Ask as q:
                    S.dialogs.append({"kind": "question", "title": q.args[0]["title"], "message": q.args[0]["message"]})
                except SystemExit:
                    pass
                out.append(look())
        except _Missing:
            raise
        except Exception as exc:  # noqa: BLE001
            if say is None:
                raise
            raise AssertionError(f"{_words(step, say)}: {type(exc).__name__}: {exc}") from None
    return out


def _words(step, say):
    if step is None:
        return say("At the start", "Shuru mein")
    k, *a = step
    if k == "click":
        return say(f"After a click on “{a[0]}”", f"“{a[0]}” par click ke baad")
    if k in ("type", "write"):
        return say(f"After typing “{a[1]}”", f"“{a[1]}” likhne ke baad")
    if k == "press":
        return say(f"After a click on button number {a[0] + 1}", f"Button number {a[0] + 1} par click ke baad")
    if k == "key":
        return say(f"After the key {a[0]}", f"Key {a[0]} ke baad")
    if k == "wait":
        return say(f"After {a[0] / 1000:g} seconds", f"{a[0] / 1000:g} second baad")
    return say(f"After the step {step}", f"Step {step} ke baad")


def check(ns, code, sol, steps, say, rt):
    if not S.shown:
        raise AssertionError(say("No window is open. Did you call mainloop() at the end?", "Koi window nahi khuli. Kya aakhir mein mainloop() likha hai?"))
    want = play(sol, steps, rt)
    try:
        got = play(code, steps, rt, say)
    except _Missing as exc:
        raise AssertionError(str(exc)) from None
    for step, a, b in zip([None, *steps], got, want):
        if sorted(a) == sorted(b):
            continue
        lost, more = list(b), list(a)
        for x in a:
            if x in lost:
                lost.remove(x)
                more.remove(x)
        name = lambda x: f"{x[0]} “{x[1]}”"
        en = f"{_words(step, say)}: " if step else f"{_words(None, say)}: "
        if lost and more and more[0][0] == lost[0][0]:
            raise AssertionError(en + say(f"there is {name(more[0])}, expected {name(lost[0])}.", f"{name(more[0])} hai, hona chahiye {name(lost[0])}."))
        if lost:
            raise AssertionError(en + say(f"{name(lost[0])} is missing.", f"{name(lost[0])} nahi hai."))
        raise AssertionError(en + say(f"{name(more[0])} should not be there.", f"{name(more[0])} nahi hona chahiye."))


class _Now(dict):
    """cs_runtime sets _now["app"] = None before every program: the windows of the earlier one are closed."""

    def __setitem__(self, key, value):
        fresh()


_now = _Now()
fresh()
