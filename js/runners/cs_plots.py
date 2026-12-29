"""Compares the charts of two programs piece by piece: titles, axes, lines, bars, points, areas, legends, notes.

Data, texts and scales always count. Looks (colours, line styles, markers, sizes ...) count only when the model answer
sets them itself, so a learner is free to choose everything that the task does not mention.
"""
import collections
import re
import sys
import warnings

import numpy as np


def _num(a):
    try:
        return np.asarray(a, dtype=float)
    except (TypeError, ValueError):
        return np.asarray([], dtype=float)


def _same(a, b, tol=1e-3):
    """Equal numbers with a small tolerance that follows the size of the values."""
    a, b = _num(a), _num(b)
    if a.shape != b.shape:
        return False
    if not a.size:
        return True
    ok = np.isfinite(b)
    if (np.isfinite(a) != ok).any():
        return False
    a, b = a[ok], b[ok]
    span = float(np.ptp(b)) if b.size else 0.0
    return bool(np.allclose(a, b, rtol=tol, atol=max(1e-9, span * tol)))


def _brief(a, n=6):
    vals = _num(a).ravel().tolist()
    return "[" + ", ".join(f"{v:g}" for v in vals[:n]) + (", ..." if len(vals) > n else "") + "]"


def _hex(c):
    from matplotlib import colors

    try:
        return colors.to_hex(c, keep_alpha=False)
    except (ValueError, TypeError):
        return str(c)


def _hexes(cs):
    try:
        return [_hex(c) for c in cs]
    except TypeError:
        return []


def _text(s):
    return re.sub(r"\s+", " ", str(s or "")).strip()


def _box(p):
    """The rectangle around a drawn shape, in data numbers."""
    try:
        b = p.get_path().get_extents(p.get_patch_transform())
        return [b.x0, b.y0, b.width, b.height]
    except Exception:  # noqa: BLE001
        return []


def _axis(ax, which):
    from matplotlib import ticker

    axis = getattr(ax, f"{which}axis")
    loc, fmt = axis.get_major_locator(), axis.get_major_formatter()
    labels = list(axis.get_ticklabels())
    fixed = isinstance(loc, (ticker.FixedLocator, ticker.NullLocator, ticker.MultipleLocator, ticker.IndexLocator)) or type(loc).__name__ == "StrCategoryLocator"
    lo, hi = sorted(axis.get_view_interval())
    ticks = [t for t in axis.get_majorticklocs() if lo - 1e-9 <= t <= hi + 1e-9] if fixed else None
    plain = type(fmt).__name__ in ("ScalarFormatter", "LogFormatterSciNotation", "LogFormatter", "NullFormatter")
    named = [_text(t.get_text()) for t in labels] if not plain or fixed else None
    if named is not None and ticks is not None and len(named) != len(ticks):
        named = [n for n, t in zip(named, axis.get_majorticklocs()) if lo - 1e-9 <= t <= hi + 1e-9]
    turned = {round(t.get_rotation()) % 360 for t in labels}
    return {
        "label": _text(axis.get_label_text()),
        "scale": getattr(ax, f"get_{which}scale")(),
        "limits": list(getattr(ax, f"get_{which}lim")()) if not getattr(ax, f"get_autoscale{which}_on")() else None,
        "ticks": ticks,
        "names": named if named and any(named) else ([] if fixed and not ticks else named),
        "turned": turned.pop() if len(turned) == 1 else 0,
        "grid": any(g.get_visible() for g in axis.get_gridlines()) if axis.get_gridlines() else False,
        "side": axis.get_ticks_position(),
        "back": bool(axis.get_inverted()) if hasattr(axis, "get_inverted") else False,
    }


def _legend(leg):
    if leg is None:
        return None
    return {"texts": [_text(t.get_text()) for t in leg.get_texts()], "title": _text(leg.get_title().get_text()) if leg.get_title() else "",
            "columns": getattr(leg, "_ncols", 1), "place": getattr(leg, "_loc_real", None), "frame": leg.get_frame_on()}


def describe_axes(ax):  # noqa: C901
    from matplotlib import collections as mc, image as mi, patches as mp

    a = {"name": ax.name, "label": ax.get_label(), "title": _text(ax.get_title() or ax.get_title("left") or ax.get_title("right")), "on": ax.axison,
         "x": _axis(ax, "x"), "y": _axis(ax, "y"), "legend": _legend(ax.get_legend()), "face": _hex(ax.get_facecolor()),
         "aspect": ax.get_aspect() if ax.name == "rectilinear" else "auto", "grid": None}
    if hasattr(ax, "zaxis"):
        a["z"] = {"label": _text(ax.get_zlabel())}
        a["view"] = [round(ax.elev), round(ax.azim)]
    spec = ax.get_subplotspec()
    if spec is not None:
        g = spec.get_gridspec()
        a["grid"] = [g.nrows, g.ncols, spec.rowspan.start, spec.rowspan.stop, spec.colspan.start, spec.colspan.stop]
    a["hidden"] = sorted(k for k, s in getattr(ax, "spines", {}).items() if not s.get_visible())
    for k in ("lines", "shapes", "points", "areas", "segments", "grids", "others"):
        a[k] = []
    for ln in ax.lines:
        xy = ln.get_xydata() if not hasattr(ln, "get_data_3d") else np.column_stack([_num(v) for v in ln.get_data_3d()])
        a["lines"].append({"xy": np.ma.filled(np.ma.asarray(xy, dtype=float), np.nan), "color": _hex(ln.get_color()), "width": ln.get_linewidth(), "style": str(ln.get_linestyle()),
                           "marker": str(ln.get_marker()), "size": ln.get_markersize(), "alpha": ln.get_alpha(), "label": _text(ln.get_label()), "steps": ln.get_drawstyle(),
                           "face": _hex(ln.get_markerfacecolor()), "order": ln.get_zorder()})
    for p in ax.patches:
        item = {"kind": type(p).__name__, "box": _box(p), "color": _hex(p.get_facecolor()), "edge": _hex(p.get_edgecolor()), "fill": p.get_fill(), "hatch": p.get_hatch(),
                "alpha": p.get_alpha(), "width": p.get_linewidth(), "label": _text(p.get_label())}
        if isinstance(p, mp.Wedge):
            item["box"] = [*p.center, p.r, p.theta1, p.theta2, p.width or 0]
        elif isinstance(p, mp.FancyArrowPatch):
            item["box"] = [v for q in (getattr(p, "_posA_posB", None) or []) for v in q]
        a["shapes"].append(item)
    for c in ax.collections:
        kind = type(c).__name__
        many = hasattr(c, "get_offsets") and len(np.atleast_2d(c.get_offsets())) > 1 and not isinstance(c, (mc.LineCollection, mc.QuadMesh))
        if isinstance(c, mc.PathCollection) or many:
            xy = np.ma.filled(np.ma.asarray(c.get_offsets(), dtype=float), np.nan)
            if hasattr(c, "_offsets3d"):
                xy = np.column_stack([_num(np.ma.filled(np.ma.asarray(v, dtype=float), np.nan)) for v in c._offsets3d])
            arr = c.get_array()
            a["points"].append({"xy": xy, "sizes": _num(c.get_sizes()) if hasattr(c, "get_sizes") else [], "values": None if arr is None else _num(arr), "map": c.get_cmap().name if arr is not None else None,
                                "color": _hexes(c.get_facecolor()), "edge": _hexes(c.get_edgecolor()), "alpha": c.get_alpha(), "label": _text(c.get_label()),
                                "marker": [len(p.vertices) for p in c.get_paths()][:3]})
        elif isinstance(c, mc.QuadMesh):
            a["grids"].append({"values": np.ma.filled(np.ma.asarray(c.get_array(), dtype=float), np.nan).ravel(), "map": c.get_cmap().name, "clim": list(c.get_clim())})
        elif isinstance(c, mc.LineCollection):
            a["segments"].append({"xy": [np.asarray(s, dtype=float) for s in c.get_segments()], "color": _hexes(c.get_color()), "width": list(np.atleast_1d(c.get_linewidth())), "label": _text(c.get_label())})
        elif isinstance(c, mc.PolyCollection) or kind == "FillBetweenPolyCollection":
            boxes = [[q[:, 0].min(), q[:, 1].min(), q[:, 0].max(), q[:, 1].max()] for q in (np.asarray(p.vertices, dtype=float) for p in c.get_paths()) if len(q)]
            a["areas"].append({"box": np.asarray(boxes, dtype=float), "color": _hexes(c.get_facecolor()), "alpha": c.get_alpha(), "label": _text(c.get_label()), "hatch": c.get_hatch()})
        else:
            arr = c.get_array()
            a["others"].append({"kind": kind, "paths": len(c.get_paths()), "values": None if arr is None else _num(arr), "map": c.get_cmap().name if arr is not None else None})
    for im in ax.images:
        if isinstance(im, mi.AxesImage):
            arr = np.ma.filled(np.ma.asarray(im.get_array(), dtype=float), np.nan)
            a["grids"].append({"values": arr.ravel(), "shape": arr.shape, "map": im.get_cmap().name if arr.ndim == 2 else None, "clim": list(im.get_clim()) if arr.ndim == 2 else None,
                               "origin": im.origin, "extent": [float(v) for v in im.get_extent()], "smooth": im.get_interpolation()})
    a["notes"] = [{"text": _text(t.get_text()), "xy": list(getattr(t, "xy", t.get_position())), "size": t.get_fontsize(), "color": _hex(t.get_color()), "arrow": getattr(t, "arrow_patch", None) is not None} for t in ax.texts if _text(t.get_text()) or getattr(t, "arrow_patch", None)]
    a["tables"] = [[_text(cell.get_text().get_text()) for _, cell in sorted(t.get_celld().items())] for t in ax.tables]
    a["bars"] = [type(c).__name__ for c in ax.containers]
    a["insets"] = len(ax.child_axes)
    return a


def describe(fig):
    try:
        fig.draw_without_rendering()
    except Exception:  # noqa: BLE001 - texts of ticks exist only after drawing
        pass
    return {"title": _text(fig.get_suptitle()), "xlabel": _text(fig.get_supxlabel()), "ylabel": _text(fig.get_supylabel()), "size": [float(v) for v in fig.get_size_inches()],
            "face": _hex(fig.get_facecolor()), "axes": [describe_axes(ax) for ax in fig.axes], "legends": [_legend(x) for x in fig.legends],
            "notes": [_text(t.get_text()) for t in fig.texts if t is not getattr(fig, "_suptitle", None)]}


def all_figures():
    plt = sys.modules.get("matplotlib.pyplot")
    return [describe(plt.figure(n)) for n in plt.get_fignums()] if plt else []


def run_model(sol, rt):
    """The charts of the model answer, drawn with fresh settings and without touching the learner's charts."""
    import matplotlib as mpl
    import matplotlib.pyplot as plt
    from matplotlib import _pylab_helpers as helpers

    import cs_checks

    mine, helpers.Gcf.figs = helpers.Gcf.figs, collections.OrderedDict()
    old, main = dict(mpl.rcParams), sys.modules.get("__main__")
    try:
        mpl.rcdefaults()
        if "seaborn" in sol:
            np.random.seed(0)  # like at the start of the learner's program (scattered points of stripplot)
        with cs_checks._Quiet():
            rt._exec_main(sol)
        return all_figures()
    finally:
        plt.close("all")
        helpers.Gcf.figs = mine
        sys.modules["__main__"] = main
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            mpl.rcParams.update(old)


LOOKS = {  # what the model answer has to mention before it is compared
    "color": r"\bcolors?\b|\bc\s*=|palette|\bhue\b|facecolor|edgecolor|mfc|mec|\bstyle\b|set_theme|set_color|set_facecolor|cycler|set_palette|boxprops|_kws|bg=|\bfc\s*=|\bec\s*=|['\"][rgbcmykw](?:[-o.:^sdDx*+]|--)*['\"]",
    "map": r"cmap|palette|set_cmap|colormaps",
    "width": r"linewidth|\blw\b|linewidths|boxprops|rcParams|set_context",
    "style": r"linestyle|\bls\b|dashes|\bstyle\s*=|['\"][rgbcmykwo^sdx*+.]*(?:--|:|-\.)[rgbcmykwo^sdx*+.]*['\"]|['\"][Nn]one['\"]",
    "marker": r"marker|\bstyle\s*=|\bfmt\b|['\"][rgbcmykw]?(?:-|--|:|-\.)?[o^sdDx*+.vP<>][-:.rgbcmykw]*['\"]|scatter|stem|join=|point",
    "size": r"markersize|\bms\b|\bs\s*=|\bsize\b|sizes",
    "alpha": r"alpha",
    "hatch": r"hatch",
    "edge": r"edgecolor|\bec\b|\bmec\b|markeredgecolor",
    "face": r"facecolor|\bmfc\b|markerfacecolor|\bfc\b",
    "figsize": r"figsize|set_size_inches|height\s*=|aspect\s*=|rcParams",
    "place": r"\bloc\s*=|bbox_to_anchor|move_legend|legend_out",
    "columns": r"\bncols?\s*=|ncol",
    "ground": r"set_facecolor|facecolor|set_theme|set_style|style\.use|axes_style",
    "rotation": r"rotation|autofmt_xdate|tick_params",
    "order": r"zorder",
    "smooth": r"interpolation",
    "clim": r"vmin|vmax|center|norm|set_clim|robust",
    "origin": r"origin",
    "extent": r"extent",
    "steps": r"drawstyle|step|where",
    "side": r"tick_right|tick_top|set_ticks_position|twin|tick_params|set_label_position",
    "spines": r"spines|despine|set_theme|set_style|style\.use|axes_style|frameon|axis\(['\"]off",
    "notesize": r"\bfontsize\b|\bsize\b|annot_kws",
    "aspect": r"aspect|axis\(['\"](?:equal|square|image|scaled)|square\s*=|imshow|heatmap|pie",
    "view": r"view_init|elev|azim",
    "frame": r"frameon",
}


def compare(sol, rt, say):
    mine = all_figures()
    if not mine:
        raise AssertionError(say("Your program draws no chart. (Did you call plt.close()?)", "Aapka program koi chart nahi banata. (plt.close() toh nahi likha?)"))
    want = run_model(sol, rt)
    plain = re.sub(r"(?m)^\s*#.*$", "", sol)
    looks = {k for k, pat in LOOKS.items() if re.search(pat, plain)}

    def stop(en, hi):
        raise AssertionError(say(en, hi))

    if len(mine) != len(want):
        stop(f"Your program makes {len(mine)} figure(s), expected {len(want)}.", f"Aapka program {len(mine)} figure banata hai, hone chahiye {len(want)}.")
    for i, (a, b) in enumerate(zip(mine, want)):
        _figure(a, b, looks, stop, f" (figure {i + 1})" if len(want) > 1 else "")


def _figure(a, b, looks, stop, where):
    def text(name_en, name_hi, got, need, spot=""):
        if need and got != need:
            if not got:
                stop(f"The {name_en} is missing{spot}. It should be: {need}", f"{name_hi} nahi hai{spot}. Hona chahiye: {need}")
            stop(f"The {name_en}{spot} is “{got}”. It should be “{need}”.", f"{name_hi}{spot} “{got}” hai. Hona chahiye “{need}”.")

    text("title of the whole figure (suptitle)", "Poore figure ka title (suptitle)", a["title"], b["title"], where)
    text("shared x label (supxlabel)", "Shared x label (supxlabel)", a["xlabel"], b["xlabel"], where)
    text("shared y label (supylabel)", "Shared y label (supylabel)", a["ylabel"], b["ylabel"], where)
    if len(a["axes"]) != len(b["axes"]):
        stop(f"There are {len(a['axes'])} plots (axes) in the figure, expected {len(b['axes'])}{where}.", f"Figure mein {len(a['axes'])} plots (axes) hain, hone chahiye {len(b['axes'])}{where}.")
    if "figsize" in looks and not _same(a["size"], b["size"], 0.02):
        stop(f"The size of the figure is {_brief(a['size'])} inches, expected {_brief(b['size'])}.", f"Figure ka size {_brief(a['size'])} inches hai, hona chahiye {_brief(b['size'])}.")
    if "ground" in looks and a["face"] != b["face"]:
        stop(f"The background of the figure is {a['face']}, expected {b['face']}.", f"Figure ka background {a['face']} hai, hona chahiye {b['face']}.")
    if len(b["legends"]) > len(a["legends"]):
        stop("The legend of the whole figure is missing (fig.legend).", "Poore figure ka legend nahi hai (fig.legend).")
    for t in b["notes"]:
        if t not in a["notes"]:
            stop(f"The text “{t}” is missing in the figure (fig.text).", f"Figure mein “{t}” text nahi hai (fig.text).")
    for n, (x, y) in enumerate(zip(a["axes"], b["axes"])):
        _one(x, y, looks, stop, text, where + (f" (plot {n + 1})" if len(b["axes"]) > 1 else ""))


def _one(a, b, looks, stop, text, spot):  # noqa: C901
    if a["name"] != b["name"]:
        stop(f"The axes are of the kind {a['name']}, expected {b['name']}{spot}.", f"Axes ka type {a['name']} hai, hona chahiye {b['name']}{spot}.")
    if b["grid"] and a["grid"] and a["grid"] != b["grid"] and b["label"] != "<colorbar>":
        if a["grid"][:2] != b["grid"][:2]:
            stop(f"The plots are arranged in {a['grid'][0]} rows and {a['grid'][1]} columns, expected {b['grid'][0]} rows and {b['grid'][1]} columns.", f"Plots {a['grid'][0]} rows aur {a['grid'][1]} columns mein hain, hone chahiye {b['grid'][0]} rows aur {b['grid'][1]} columns.")
        stop(f"This plot sits in another place of the grid than expected{spot}.", f"Ye plot grid mein galat jagah par hai{spot}.")
    # ---- data
    _match("line", "line", a["lines"], b["lines"], "xy", stop, spot)
    _match("bar or shape", "bar ya shape", a["shapes"], b["shapes"], "box", stop, spot)
    _match("group of points", "points ka group", a["points"], b["points"], "xy", stop, spot)
    _match("filled area", "bhara hua area", a["areas"], b["areas"], "box", stop, spot)
    _match("grid of colours (heatmap or image)", "colour grid (heatmap ya image)", a["grids"], b["grids"], "values", stop, spot)
    if len(a["segments"]) != len(b["segments"]):
        stop(f"There are {len(a['segments'])} groups of straight lines, expected {len(b['segments'])}{spot}.", f"Seedhi lines ke {len(a['segments'])} groups hain, hone chahiye {len(b['segments'])}{spot}.")
    for p, q in zip(a["segments"], b["segments"]):
        if len(p["xy"]) != len(q["xy"]) or any(not _same(s, t) for s, t in zip(p["xy"], q["xy"])):
            stop(f"The straight lines (vlines, hlines, error bars, stems) are in other places than expected{spot}.", f"Seedhi lines (vlines, hlines, error bars, stems) galat jagah hain{spot}.")
    if len(a["others"]) != len(b["others"]) or any(p["kind"] != q["kind"] or not _same(p["values"] if p["values"] is not None else [], q["values"] if q["values"] is not None else []) for p, q in zip(a["others"], b["others"])):
        stop(f"The drawing (contours or surfaces) is different from the expected one{spot}.", f"Drawing (contours ya surfaces) alag hai{spot}.")
    # ---- texts and axes
    text("title", "Title", a["title"], b["title"], spot)
    for w in "xy":
        text(f"label of the {w} axis ({w}label)", f"{w} axis ka label ({w}label)", a[w]["label"], b[w]["label"], spot)
    if "z" in b:
        text("label of the z axis (zlabel)", "z axis ka label (zlabel)", a.get("z", {}).get("label"), b["z"]["label"], spot)
        if "view" in looks and a.get("view") != b.get("view"):
            stop(f"The camera looks from {a.get('view')}, expected {b.get('view')} (elev, azim).", f"Camera {a.get('view')} se dekh raha hai, hona chahiye {b.get('view')} (elev, azim).")
    if a["on"] != b["on"]:
        stop("The axes should be switched off (axis('off')).", "Axes band hone chahiye (axis('off')).") if not b["on"] else stop("The axes should be visible.", "Axes dikhne chahiye.")
    for w in "xy":
        p, q = a[w], b[w]
        if p["scale"] != q["scale"]:
            stop(f"The {w} axis has a {p['scale']} scale, expected {q['scale']}{spot}.", f"{w} axis ka scale {p['scale']} hai, hona chahiye {q['scale']}{spot}.")
        if q["back"] != p["back"]:
            stop(f"The direction of the {w} axis is the wrong way round{spot}.", f"{w} axis ki direction ulti hai{spot}.")
        if q["limits"] is not None and b["label"] != "<colorbar>" and (p["limits"] is None or not _same(p["limits"], q["limits"], 0.02)):
            stop(f"The {w} axis goes from {_brief(p['limits'] or [])}, expected {_brief(q['limits'])} ({w}lim){spot}.", f"{w} axis ki limits {_brief(p['limits'] or [])} hain, honi chahiye {_brief(q['limits'])} ({w}lim){spot}.")
        if q["names"] is not None and p["names"] != q["names"] and [n for n in p["names"] or [] if n] != [n for n in q["names"] if n]:
            stop(f"The texts at the ticks of the {w} axis are {(p['names'] or [])[:8]}, expected {q['names'][:8]}{spot}.", f"{w} axis ke ticks par {(p['names'] or [])[:8]} likha hai, hona chahiye {q['names'][:8]}{spot}.")
        if q["ticks"] is not None and not _same(p["ticks"] if p["ticks"] is not None else [], q["ticks"], 0.01):
            stop(f"The ticks of the {w} axis are at {_brief(p['ticks'] if p['ticks'] is not None else [])}, expected {_brief(q['ticks'], 10)}{spot}.", f"{w} axis ke ticks {_brief(p['ticks'] if p['ticks'] is not None else [])} par hain, hone chahiye {_brief(q['ticks'], 10)}{spot}.")
        if q["grid"] and not p["grid"]:
            stop(f"The grid lines of the {w} axis are missing (grid){spot}.", f"{w} axis ki grid lines nahi hain (grid){spot}.")
        if "rotation" in looks and p["turned"] != q["turned"]:
            stop(f"The texts at the {w} axis are turned by {p['turned']}°, expected {q['turned']}°{spot}.", f"{w} axis ke texts {p['turned']}° ghoome hain, hone chahiye {q['turned']}°{spot}.")
        if "side" in looks and p["side"] != q["side"]:
            stop(f"The ticks of the {w} axis are at: {p['side']}, expected: {q['side']}{spot}.", f"{w} axis ke ticks: {p['side']}, hone chahiye: {q['side']}{spot}.")
    if "aspect" in looks and str(a["aspect"]) != str(b["aspect"]):
        stop(f"The aspect of the axes is {a['aspect']}, expected {b['aspect']} (set_aspect){spot}.", f"Axes ka aspect {a['aspect']} hai, hona chahiye {b['aspect']} (set_aspect){spot}.")
    if "ground" in looks and a["face"] != b["face"]:
        stop(f"The background colour is {a['face']}, expected {b['face']}{spot}.", f"Background colour {a['face']} hai, hona chahiye {b['face']}{spot}.")
    if "spines" in looks and a["hidden"] != b["hidden"]:
        stop(f"Hidden border lines (spines): {a['hidden'] or 'none'}, expected {b['hidden'] or 'none'}{spot}.", f"Chhupi hui border lines (spines): {a['hidden'] or 'koi nahi'}, honi chahiye {b['hidden'] or 'koi nahi'}{spot}.")
    p, q = a["legend"], b["legend"]
    if q and not p:
        stop(f"The legend is missing{spot}. It should show: {', '.join(q['texts'])}", f"Legend nahi hai{spot}. Isme hona chahiye: {', '.join(q['texts'])}")
    if q:
        if p["texts"] != q["texts"] and sorted(p["texts"]) != sorted(q["texts"]):
            stop(f"The legend shows {p['texts']}, expected {q['texts']}{spot}.", f"Legend mein {p['texts']} hai, hona chahiye {q['texts']}{spot}.")
        text("title of the legend", "Legend ka title", p["title"], q["title"], spot)
        if "place" in looks and p["place"] != q["place"]:
            stop(f"The legend is in another place than asked (loc){spot}.", f"Legend galat jagah hai (loc){spot}.")
        if "columns" in looks and p["columns"] != q["columns"]:
            stop(f"The legend has {p['columns']} column(s), expected {q['columns']} (ncols){spot}.", f"Legend mein {p['columns']} column hain, hone chahiye {q['columns']} (ncols){spot}.")
        if "frame" in looks and p["frame"] != q["frame"]:
            stop(f"Look at the frame of the legend (frameon){spot}.", f"Legend ka frame dekho (frameon){spot}.")
    have = [t["text"] for t in a["notes"]]
    for t in b["notes"]:
        if t["text"] and t["text"] not in have:
            stop(f"The text “{t['text']}” is missing in the chart{spot}. Yours: {have[:8] or 'none'}", f"Chart mein “{t['text']}” likha hona chahiye{spot}. Abhi: {have[:8] or 'kuch nahi'}")
        near = [u for u in a["notes"] if u["text"] == t["text"]]
        if t["text"] and not any(_near(u["xy"], t["xy"]) for u in near):
            stop(f"The text “{t['text']}” is at {_brief(near[0]['xy'])}, expected {_brief(t['xy'])}{spot}.", f"“{t['text']}” text {_brief(near[0]['xy'])} par hai, hona chahiye {_brief(t['xy'])}{spot}.")
        if t["arrow"] and not any(u["arrow"] for u in near):
            stop(f"The note “{t['text']}” needs an arrow (arrowprops){spot}.", f"“{t['text']}” note ke saath arrow chahiye (arrowprops){spot}.")
        if "notesize" in looks and t["text"] and not any(abs(u["size"] - t["size"]) < 0.6 for u in near):
            stop(f"The text “{t['text']}” has the size {near[0]['size']:g}, expected {t['size']:g}{spot}.", f"“{t['text']}” ka size {near[0]['size']:g} hai, hona chahiye {t['size']:g}{spot}.")
    if b["tables"] and a["tables"] != b["tables"]:
        stop(f"The table in the chart is missing or has other texts{spot}.", f"Chart ki table nahi hai ya uske texts alag hain{spot}.")
    if "ErrorbarContainer" in b["bars"] and "ErrorbarContainer" not in a["bars"]:
        stop(f"The error bars are missing{spot}.", f"Error bars nahi hain{spot}.")
    if a["insets"] < b["insets"]:
        stop("The small chart inside the chart is missing (inset_axes).", "Chart ke andar wala chhota chart nahi hai (inset_axes).")
    _looks(a, b, looks, stop, spot)


def _near(p, q):
    if not all(isinstance(v, (int, float, np.number)) for v in (*p[:2], *q[:2])):
        return True
    return abs(float(p[0]) - float(q[0])) <= 0.02 * max(1.0, abs(float(q[0]))) and abs(float(p[1]) - float(q[1])) <= 0.03 * max(1.0, abs(float(q[1])))


def _match(en, hi, got, want, key, stop, spot):
    """Every wanted item needs a drawn item with the same data (the order does not matter)."""
    if len(got) != len(want):
        stop(f"The chart has {len(got)} × {en}, expected {len(want)}{spot}.", f"Chart mein {en} ki ginti {len(got)} hai, honi chahiye {len(want)}{spot}.")
    free = list(range(len(got)))
    order = []
    for w in want:
        hit = next((i for i in free if _same(got[i][key], w[key]) and (not w.get("label") or w["label"].startswith("_") or got[i].get("label") == w["label"])), None)
        if hit is None:
            hit = next((i for i in free if _same(got[i][key], w[key])), None)
        if hit is None:
            near = got[free[0]][key]
            n, m = _num(near).shape, _num(w[key]).shape
            if key == "xy" and len(m) == 2 and len(n) == 2 and m[1] == n[1] and m[1] >= 2:
                a, b = _num(near), _num(w[key])
                k = 0 if not _same(a[:, 0], b[:, 0]) else 1
                side = "xy"[k]
                stop(f"The {side} values of a {en} are {_brief(a[:, k])}, expected {_brief(b[:, k])}{spot}.", f"Ek {en} ki {side} values {_brief(a[:, k])} hain, honi chahiye {_brief(b[:, k])}{spot}.")
            stop(f"The data of a {en} is {_brief(near)}, expected {_brief(w[key])}{spot}.", f"Ek {en} ka data {_brief(near)} hai, hona chahiye {_brief(w[key])}{spot}.")
        free.remove(hit)
        order.append(hit)
    got[:] = [got[i] for i in order]


def _looks(a, b, looks, stop, spot):  # noqa: C901
    def need(what, got, want, en, hi):
        if what in looks and want is not None and got != want:
            if isinstance(want, (int, float)) and isinstance(got, (int, float)) and abs(got - want) < 0.02:
                return
            stop(f"{en} is {got}, expected {want}{spot}.", f"{hi} {got} hai, hona chahiye {want}{spot}.")

    for p, q in zip(a["lines"], b["lines"]):
        if len(_num(q["xy"])) == 0:
            continue
        need("color", p["color"], q["color"], "The colour of a line", "Ek line ka colour")
        need("width", p["width"], q["width"], "The width of a line", "Ek line ki width")
        need("style", p["style"], q["style"], "The style of a line (linestyle)", "Ek line ka style (linestyle)")
        need("marker", p["marker"], q["marker"], "The marker of a line", "Ek line ka marker")
        need("size", p["size"], q["size"], "The size of the markers", "Markers ka size")
        need("alpha", p["alpha"], q["alpha"], "The transparency (alpha) of a line", "Ek line ka alpha")
        need("face", p["face"], q["face"], "The fill colour of the markers", "Markers ka fill colour")
        need("steps", p["steps"], q["steps"], "The way the points are connected (drawstyle)", "Points jodne ka tareeka (drawstyle)")
        need("order", p["order"], q["order"], "The zorder of a line", "Ek line ka zorder")
    for p, q in zip(a["shapes"], b["shapes"]):
        if q["fill"]:
            need("color", p["color"], q["color"], "The colour of a bar or shape", "Ek bar ya shape ka colour")
        need("edge", p["edge"], q["edge"], "The edge colour of a bar or shape", "Ek bar ya shape ka edge colour")
        need("alpha", p["alpha"], q["alpha"], "The transparency (alpha) of a bar or shape", "Ek bar ya shape ka alpha")
        need("hatch", p["hatch"], q["hatch"], "The pattern (hatch) of a bar", "Ek bar ka pattern (hatch)")
        if "edge" in looks:
            need("width", p["width"], q["width"], "The edge width of a bar or shape", "Ek bar ya shape ki edge width")
    for p, q in zip(a["points"], b["points"]):
        if q["values"] is not None:
            if p["values"] is None or not _same(p["values"], q["values"]):
                stop(f"The numbers behind the colours of the points (c=) are different{spot}.", f"Points ke colours ke peeche ke numbers (c=) alag hain{spot}.")
            need("map", p["map"], q["map"], "The colour map (cmap) of the points", "Points ka colour map (cmap)")
        else:
            need("color", p["color"][:40], q["color"][:40], "The colour of the points", "Points ka colour")
        need("edge", p["edge"][:40], q["edge"][:40], "The edge colour of the points", "Points ka edge colour")
        if "size" in looks and not _same(p["sizes"], q["sizes"], 0.02):
            stop(f"The sizes of the points are {_brief(p['sizes'])}, expected {_brief(q['sizes'])}{spot}.", f"Points ke sizes {_brief(p['sizes'])} hain, hone chahiye {_brief(q['sizes'])}{spot}.")
        need("alpha", p["alpha"], q["alpha"], "The transparency (alpha) of the points", "Points ka alpha")
        if "marker" in looks and p["marker"] != q["marker"]:
            stop(f"The points have another shape than asked (marker){spot}.", f"Points ka shape alag hai (marker){spot}.")
    for p, q in zip(a["areas"], b["areas"]):
        need("color", p["color"][:40], q["color"][:40], "The colour of an area", "Ek area ka colour")
        need("alpha", p["alpha"], q["alpha"], "The transparency (alpha) of an area", "Ek area ka alpha")
        need("hatch", p["hatch"], q["hatch"], "The pattern (hatch) of an area", "Ek area ka pattern (hatch)")
    for p, q in zip(a["segments"], b["segments"]):
        need("color", p["color"][:20], q["color"][:20], "The colour of the straight lines", "Seedhi lines ka colour")
    for p, q in zip(a["grids"], b["grids"]):
        need("map", p["map"], q["map"], "The colour map (cmap)", "Colour map (cmap)")
        if "clim" in looks and q["clim"] and not _same(p["clim"], q["clim"], 0.02):
            stop(f"The colours go from {_brief(p['clim'])}, expected {_brief(q['clim'])} (vmin, vmax){spot}.", f"Colours {_brief(p['clim'])} tak hain, hone chahiye {_brief(q['clim'])} (vmin, vmax){spot}.")
        need("origin", p.get("origin"), q.get("origin"), "The origin of the image", "Image ka origin")
        need("smooth", p.get("smooth"), q.get("smooth"), "The interpolation of the image", "Image ka interpolation")
        if "extent" in looks and q.get("extent") and not _same(p.get("extent"), q["extent"], 0.02):
            stop(f"The extent of the image is {_brief(p.get('extent'))}, expected {_brief(q['extent'])}{spot}.", f"Image ka extent {_brief(p.get('extent'))} hai, hona chahiye {_brief(q['extent'])}{spot}.")
