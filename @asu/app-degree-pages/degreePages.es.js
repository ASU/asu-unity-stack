import te, { forwardRef as Ne, createContext as jc, useState as Oe, useRef as Zt, useId as ss, useCallback as Pa, useEffect as Ke, Children as Nc, isValidElement as Cc, createElement as Oc, useMemo as _c, useContext as fo, Fragment as Ec, createRef as mp } from "react";
import { createRoot as fp } from "react-dom/client";
function Rc(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Mi = { exports: {} }, Hr = {};
var Ls;
function gp() {
  if (Ls) return Hr;
  Ls = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function n(r, o, i) {
    var u = null;
    if (i !== void 0 && (u = "" + i), o.key !== void 0 && (u = "" + o.key), "key" in o) {
      i = {};
      for (var d in o)
        d !== "key" && (i[d] = o[d]);
    } else i = o;
    return o = i.ref, {
      $$typeof: e,
      type: r,
      key: u,
      ref: o !== void 0 ? o : null,
      props: i
    };
  }
  return Hr.Fragment = t, Hr.jsx = n, Hr.jsxs = n, Hr;
}
var Ms;
function hp() {
  return Ms || (Ms = 1, Mi.exports = gp()), Mi.exports;
}
var l = hp();
function ls(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var $s = { exports: {} }, Br = {}, Us;
function yp() {
  if (Us) return Br;
  Us = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function n(r, o, i) {
    var u = null;
    if (i !== void 0 && (u = "" + i), o.key !== void 0 && (u = "" + o.key), "key" in o) {
      i = {};
      for (var d in o)
        d !== "key" && (i[d] = o[d]);
    } else i = o;
    return o = i.ref, {
      $$typeof: e,
      type: r,
      key: u,
      ref: o !== void 0 ? o : null,
      props: i
    };
  }
  return Br.Fragment = t, Br.jsx = n, Br.jsxs = n, Br;
}
var zs;
function bp() {
  return zs || (zs = 1, $s.exports = yp()), $s.exports;
}
var w = bp(), Fs = { exports: {} }, $i, qs;
function xp() {
  if (qs) return $i;
  qs = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return $i = e, $i;
}
var Ui, Hs;
function wp() {
  if (Hs) return Ui;
  Hs = 1;
  var e = /* @__PURE__ */ xp();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, Ui = function() {
    function r(u, d, p, f, g, y) {
      if (y !== e) {
        var x = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw x.name = "Invariant Violation", x;
      }
    }
    r.isRequired = r;
    function o() {
      return r;
    }
    var i = {
      array: r,
      bigint: r,
      bool: r,
      func: r,
      number: r,
      object: r,
      string: r,
      symbol: r,
      any: r,
      arrayOf: o,
      element: r,
      elementType: r,
      instanceOf: o,
      node: r,
      objectOf: o,
      oneOf: o,
      oneOfType: o,
      shape: o,
      exact: o,
      checkPropTypes: n,
      resetWarningCache: t
    };
    return i.PropTypes = i, i;
  }, Ui;
}
var Bs;
function vp() {
  return Bs || (Bs = 1, Fs.exports = /* @__PURE__ */ wp()()), Fs.exports;
}
var Sp = /* @__PURE__ */ vp();
const c = /* @__PURE__ */ ls(Sp);
function Tp(e) {
  const [t, n] = Oe(!1);
  return Ke(() => {
    const r = window.matchMedia(e);
    r.matches !== t && n(r.matches);
    const o = () => {
      n(r.matches);
    };
    return r.addEventListener("change", o), () => r.removeEventListener("change", o);
  }, [t, e]), t;
}
const Ws = (e, t, n) => e ? t : n, kp = (e) => (e || []).join(" ");
function Gs(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Ap(e) {
  if (Array.isArray(e)) return e;
}
function jp(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, o, i, u, d = [], p = !0, f = !1;
    try {
      if (i = (n = n.call(e)).next, t !== 0) for (; !(p = (r = i.call(n)).done) && (d.push(r.value), d.length !== t); p = !0) ;
    } catch (g) {
      f = !0, o = g;
    } finally {
      try {
        if (!p && n.return != null && (u = n.return(), Object(u) !== u)) return;
      } finally {
        if (f) throw o;
      }
    }
    return d;
  }
}
function Np() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Cp(e, t) {
  return Ap(e) || jp(e, t) || Op(e, t) || Np();
}
function Op(e, t) {
  if (e) {
    if (typeof e == "string") return Gs(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Gs(e, t) : void 0;
  }
}
const Dc = Object.entries, Vs = Object.setPrototypeOf, _p = Object.isFrozen, Pc = Object.getPrototypeOf, Ic = Object.getOwnPropertyDescriptor;
let Ve = Object.freeze, nt = Object.seal, rr = Object.create, Lc = typeof Reflect < "u" && Reflect, Ia = Lc.apply, La = Lc.construct;
Ve || (Ve = function(e) {
  return e;
});
nt || (nt = function(e) {
  return e;
});
Ia || (Ia = function(e, t) {
  for (var n = arguments.length, r = new Array(n > 2 ? n - 2 : 0), o = 2; o < n; o++) r[o - 2] = arguments[o];
  return e.apply(t, r);
});
La || (La = function(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
  return new e(...n);
});
const Wt = _e(Array.prototype.forEach), Ep = _e(Array.prototype.lastIndexOf), Ys = _e(Array.prototype.pop), Wr = _e(Array.prototype.push), Rp = _e(Array.prototype.slice), Dp = _e(Array.prototype.splice), ir = Array.isArray, zi = Mc(Set), Fi = _e(Set.prototype.add), Gr = _e(Set.prototype.has), In = _e(String.prototype.toLowerCase), qi = _e(String.prototype.toString), Ks = _e(String.prototype.match), Vr = _e(String.prototype.replace), Xs = _e(String.prototype.indexOf), Pp = _e(String.prototype.trim), Ip = _e(Number.prototype.toString), Lp = _e(Boolean.prototype.toString), Js = typeof BigInt > "u" ? null : _e(BigInt.prototype.toString), Zs = typeof Symbol > "u" ? null : _e(Symbol.prototype.toString), ct = _e(Object.prototype.hasOwnProperty), Yr = _e(Object.prototype.toString), et = _e(RegExp.prototype.test), Gt = Mc(TypeError);
function _e(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
    return Ia(e, t, r);
  };
}
function Mc(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return La(e, n);
  };
}
function oe(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : In;
  if (Vs && Vs(e, null), !ir(t)) return e;
  let r = t.length;
  for (; r--; ) {
    let o = t[r];
    if (typeof o == "string") {
      const i = n(o);
      i !== o && (_p(t) || (t[r] = i), o = i);
    }
    e[o] = !0;
  }
  return e;
}
function Mp(e) {
  for (let t = 0; t < e.length; t++) ct(e, t) || (e[t] = null);
  return e;
}
function yt(e) {
  const t = rr(null);
  for (const r of Dc(e)) {
    var n = Cp(r, 2);
    const o = n[0], i = n[1];
    ct(e, o) && (ir(i) ? t[o] = Mp(i) : i && typeof i == "object" && i.constructor === Object ? t[o] = yt(i) : t[o] = i);
  }
  return t;
}
function $p(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return Ip(e);
    case "boolean":
      return Lp(e);
    case "bigint":
      return Js ? Js(e) : "0";
    case "symbol":
      return Zs ? Zs(e) : "Symbol()";
    case "undefined":
      return Yr(e);
    case "function":
    case "object": {
      if (e === null) return Yr(e);
      const t = e, n = xt(t, "toString");
      if (typeof n == "function") {
        const r = n(t);
        return typeof r == "string" ? r : Yr(r);
      }
      return Yr(e);
    }
    default:
      return Yr(e);
  }
}
function xt(e, t) {
  for (; e !== null; ) {
    const r = Ic(e, t);
    if (r) {
      if (r.get) return _e(r.get);
      if (typeof r.value == "function") return _e(r.value);
    }
    e = Pc(e);
  }
  function n() {
    return null;
  }
  return n;
}
function Up(e, t) {
  for (; e !== null; ) {
    const n = Ic(e, t);
    if (n) return n.get ? _e(n.get) : null;
    e = Pc(e);
  }
  return null;
}
function zp(e) {
  try {
    return et(e, ""), !0;
  } catch {
    return !1;
  }
}
const Qs = Ve([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), Hi = Ve([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "enterkeyhint",
  "exportparts",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "inputmode",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "part",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Bi = Ve([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), Fp = Ve([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), Wi = Ve([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), qp = Ve([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), el = Ve(["#text"]), tl = Ve([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), Gi = Ve([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), nl = Ve([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), ko = Ve([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), Hp = nt(/{{[\w\W]*|^[\w\W]*}}/g), Bp = nt(/<%[\w\W]*|^[\w\W]*%>/g), Wp = nt(/\${[\w\W]*/g), Gp = nt(/^data-[\-\w.\u00B7-\uFFFF]+$/), Vp = nt(/^aria-[\-\w]+$/), rl = nt(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Yp = nt(/^(?:\w+script|data):/i), Kp = nt(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Xp = nt(/^html$/i), Jp = nt(/^[a-z][.\w]*(-[.\w]+)+$/i), Vi = nt(/<[/\w!]/g), ol = nt(/<[/\w]/g), Zp = nt(/<\/no(script|embed|frames)/i), il = nt(/\/>/i), $e = {
  element: 1,
  attribute: 2,
  text: 3,
  cdataSection: 4,
  entityReference: 5,
  entityNode: 6,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentType: 10,
  documentFragment: 11,
  notation: 12
}, Qp = Ve(oe({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), em = function() {
  return typeof window > "u" ? null : window;
}, tm = function(e, t) {
  if (typeof e != "object" || typeof e.createPolicy != "function") return null;
  let n = null;
  const r = "data-tt-policy-suffix";
  t && t.hasAttribute(r) && (n = t.getAttribute(r));
  const o = "dompurify" + (n ? "#" + n : "");
  try {
    return e.createPolicy(o, {
      createHTML(i) {
        return i;
      },
      createScriptURL(i) {
        return i;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + o + " could not be created."), null;
  }
}, al = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, en = function(e, t, n, r) {
  return ct(e, t) && ir(e[t]) ? oe(r.base ? yt(r.base) : {}, e[t], r.transform) : n;
}, Yi = function(e, t, n) {
  const r = ct(e, t) ? e[t] : void 0;
  return r && typeof r == "object" ? yt(r) : n();
};
function $c() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : em();
  const t = (s) => $c(s);
  if (t.version = "3.4.17", t.removed = [], !e || !e.document || e.document.nodeType !== $e.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const r = n, o = r.currentScript;
  e.DocumentFragment;
  const i = e.HTMLTemplateElement, u = e.Node, d = e.Element, p = e.NodeFilter;
  e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
  const f = e.DOMParser, g = e.trustedTypes, y = d.prototype, x = xt(y, "cloneNode"), N = xt(y, "remove"), T = xt(y, "removeAttributeNode"), j = xt(y, "nextSibling"), O = xt(y, "childNodes"), _ = xt(y, "parentNode"), k = xt(y, "shadowRoot"), M = xt(y, "attributes"), D = u && u.prototype ? xt(u.prototype, "nodeType") : null, v = u && u.prototype ? xt(u.prototype, "nodeName") : null, C = u && u.prototype ? xt(u.prototype, "ownerDocument") : null, A = function(s) {
    return D ? D(s) : s.nodeType;
  }, E = function(s) {
    return v ? v(s) : s.nodeName;
  }, q = Up(y, "namespaceURI"), V = function(s) {
    return q ? q(s) : s.namespaceURI;
  };
  if (typeof i == "function") {
    const s = n.createElement("template");
    s.content && s.content.ownerDocument && (n = s.content.ownerDocument);
  }
  let I, B = "", U, ne = !1, J = 0;
  const xe = function() {
    if (J > 0) throw Gt('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, ee = function(s) {
    xe(), J++;
    try {
      return I.createHTML(s);
    } finally {
      J--;
    }
  }, Ge = function(s) {
    xe(), J++;
    try {
      return I.createScriptURL(s);
    } finally {
      J--;
    }
  }, de = function() {
    return ne || (U = tm(g, o), ne = !0), U;
  }, W = n, pe = W.implementation, Z = W.createNodeIterator, Q = W.createDocumentFragment, H = W.getElementsByTagName, Y = r.importNode;
  let L = al();
  t.isSupported = typeof Dc == "function" && typeof _ == "function" && pe && pe.createHTMLDocument !== void 0;
  const ve = Hp, re = Bp, Xe = Wp, we = Gp, un = Vp, dn = Yp, pn = Kp, hi = Jp;
  let hr = rl, z = null;
  const mn = oe({}, [
    ...Qs,
    ...Hi,
    ...Bi,
    ...Wi,
    ...el
  ]);
  let F = null;
  const fn = oe({}, [
    ...tl,
    ...Gi,
    ...nl,
    ...ko
  ]);
  let Ie = Object.seal(rr(null, {
    tagNameCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeNameCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    allowCustomizedBuiltInElements: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: !1
    }
  })), kt = null, yr = null;
  const Je = Object.seal(rr(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let br = !0, gn = !0, xr = !1, hn = !0, qe = !1, it = !0, at = !1, yn = !1, Lt = null, Mt = null, bn = !1, dt = !1, $t = !1, Ut = !1, wr = !0, vr = !1;
  const Sr = "user-content-";
  let xn = !0, wn = !1, st = null, pt = {}, lt = null;
  const Tr = oe({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let kr = null;
  const Ar = oe({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let jr = null;
  const Nr = oe({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), zt = "http://www.w3.org/1998/Math/MathML", Ft = "http://www.w3.org/2000/svg", Le = "http://www.w3.org/1999/xhtml";
  let mt = Le, vn = !1, Sn = null;
  const yi = oe({}, [
    zt,
    Ft,
    Le
  ], qi), Cr = Ve([
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]);
  let Tn = oe({}, Cr);
  const Or = Ve(["annotation-xml"]);
  let kn = oe({}, Or);
  const bi = oe({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let At = null;
  const xi = ["application/xhtml+xml", "text/html"], wi = "text/html";
  let G = null, ft = null;
  const vi = n.createElement("form"), _r = function(s) {
    return s instanceof RegExp || s instanceof Function;
  }, An = function() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (ft && ft === s) return;
    (!s || typeof s != "object") && (s = {}), s = yt(s), At = xi.indexOf(s.PARSER_MEDIA_TYPE) === -1 ? wi : s.PARSER_MEDIA_TYPE, G = At === "application/xhtml+xml" ? qi : In, z = en(s, "ALLOWED_TAGS", mn, { transform: G }), F = en(s, "ALLOWED_ATTR", fn, { transform: G }), Sn = en(s, "ALLOWED_NAMESPACES", yi, { transform: qi }), jr = en(s, "ADD_URI_SAFE_ATTR", Nr, {
      transform: G,
      base: Nr
    }), kr = en(s, "ADD_DATA_URI_TAGS", Ar, {
      transform: G,
      base: Ar
    }), lt = en(s, "FORBID_CONTENTS", Tr, { transform: G }), kt = en(s, "FORBID_TAGS", yt({}), { transform: G }), yr = en(s, "FORBID_ATTR", yt({}), { transform: G }), pt = ct(s, "USE_PROFILES") ? s.USE_PROFILES && typeof s.USE_PROFILES == "object" ? yt(s.USE_PROFILES) : s.USE_PROFILES : !1, br = s.ALLOW_ARIA_ATTR !== !1, gn = s.ALLOW_DATA_ATTR !== !1, xr = s.ALLOW_UNKNOWN_PROTOCOLS || !1, hn = s.ALLOW_SELF_CLOSE_IN_ATTR !== !1, qe = s.SAFE_FOR_TEMPLATES || !1, it = s.SAFE_FOR_XML !== !1, at = s.WHOLE_DOCUMENT || !1, dt = s.RETURN_DOM || !1, $t = s.RETURN_DOM_FRAGMENT || !1, Ut = s.RETURN_TRUSTED_TYPE || !1, bn = s.FORCE_BODY || !1, wr = s.SANITIZE_DOM !== !1, vr = s.SANITIZE_NAMED_PROPS || !1, xn = s.KEEP_CONTENT !== !1, wn = s.IN_PLACE || !1, hr = zp(s.ALLOWED_URI_REGEXP) ? s.ALLOWED_URI_REGEXP : rl, mt = typeof s.NAMESPACE == "string" ? s.NAMESPACE : Le, Tn = Yi(s, "MATHML_TEXT_INTEGRATION_POINTS", () => oe({}, Cr)), kn = Yi(s, "HTML_INTEGRATION_POINTS", () => oe({}, Or));
    const a = Yi(s, "CUSTOM_ELEMENT_HANDLING", () => rr(null));
    if (Ie = rr(null), ct(a, "tagNameCheck") && _r(a.tagNameCheck) && (Ie.tagNameCheck = a.tagNameCheck), ct(a, "attributeNameCheck") && _r(a.attributeNameCheck) && (Ie.attributeNameCheck = a.attributeNameCheck), ct(a, "allowCustomizedBuiltInElements") && typeof a.allowCustomizedBuiltInElements == "boolean" && (Ie.allowCustomizedBuiltInElements = a.allowCustomizedBuiltInElements), nt(Ie), qe && (gn = !1), $t && (dt = !0), pt && (z = oe({}, el), F = rr(null), pt.html === !0 && (oe(z, Qs), oe(F, tl)), pt.svg === !0 && (oe(z, Hi), oe(F, Gi), oe(F, ko)), pt.svgFilters === !0 && (oe(z, Bi), oe(F, Gi), oe(F, ko)), pt.mathMl === !0 && (oe(z, Wi), oe(F, nl), oe(F, ko))), Je.tagCheck = null, Je.attributeCheck = null, ct(s, "ADD_TAGS") && (typeof s.ADD_TAGS == "function" ? Je.tagCheck = s.ADD_TAGS : ir(s.ADD_TAGS) && (z === mn && (z = yt(z)), oe(z, s.ADD_TAGS, G))), ct(s, "ADD_ATTR") && (typeof s.ADD_ATTR == "function" ? Je.attributeCheck = s.ADD_ATTR : ir(s.ADD_ATTR) && (F === fn && (F = yt(F)), oe(F, s.ADD_ATTR, G))), ct(s, "ADD_FORBID_CONTENTS") && ir(s.ADD_FORBID_CONTENTS) && (lt === Tr && (lt = yt(lt)), oe(lt, s.ADD_FORBID_CONTENTS, G)), xn && (z["#text"] = !0), at && oe(z, [
      "html",
      "head",
      "body"
    ]), z.table && (oe(z, ["tbody"]), delete kt.tbody), s.TRUSTED_TYPES_POLICY) {
      if (typeof s.TRUSTED_TYPES_POLICY.createHTML != "function") throw Gt('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof s.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Gt('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const m = I;
      I = s.TRUSTED_TYPES_POLICY;
      try {
        B = ee("");
      } catch (b) {
        throw I = m, b;
      }
    } else s.TRUSTED_TYPES_POLICY === null ? (I = void 0, B = "") : (I === void 0 && (I = de()), I && typeof B == "string" && (B = ee("")));
    Ve && Ve(s), ft = s;
  }, Er = oe({}, [
    ...Hi,
    ...Bi,
    ...Fp
  ]), Rr = oe({}, [...Wi, ...qp]), Si = function(s, a, m) {
    return a.namespaceURI === Le ? s === "svg" : a.namespaceURI === zt ? s === "svg" && (m === "annotation-xml" || Tn[m]) : !!Er[s];
  }, Ti = function(s, a, m) {
    return a.namespaceURI === Le ? s === "math" : a.namespaceURI === Ft ? s === "math" && kn[m] : !!Rr[s];
  }, ki = function(s, a, m) {
    return a.namespaceURI === Ft && !kn[m] || a.namespaceURI === zt && !Tn[m] ? !1 : !Rr[s] && (bi[s] || !Er[s]);
  }, Ai = function(s) {
    const a = V(s), m = In(E(s)), b = _(s);
    let S, R;
    return b && A(b) === $e.element ? (S = { namespaceURI: V(b) }, R = In(E(b))) : (S = { namespaceURI: mt }, R = "template"), Sn[a] ? a === Ft ? Si(m, S, R) : a === zt ? Ti(m, S, R) : a === Le ? ki(m, S, R) : !!(At === "application/xhtml+xml" && Sn[a]) : !1;
  }, ot = function(s) {
    Wr(t.removed, { element: s });
    try {
      _(s).removeChild(s);
    } catch {
      if (N(s), !_(s)) throw Gt("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, Dr = function(s, a, m) {
    try {
      T(s, a);
    } catch {
      try {
        s.removeAttribute(m);
      } catch {
      }
    }
  }, jn = function(s) {
    Cn(s);
    const a = O(s);
    a && Wt(Rp(a), (b) => {
      try {
        N(b);
      } catch {
      }
    });
    const m = A(s) === $e.element ? M(s) : null;
    if (m) for (let b = m.length - 1; b >= 0; --b) {
      const S = m[b], R = S && S.name;
      typeof R == "string" && Dr(s, S, R);
    }
  }, gt = function(s, a, m) {
    if (!m) try {
      m = a.getAttributeNode(s);
    } catch {
      m = null;
    }
    Wr(t.removed, {
      attribute: m || null,
      from: a
    });
    try {
      m ? T(a, m) : a.removeAttribute(s);
    } catch {
      try {
        a.removeAttribute(s);
      } catch {
      }
    }
    if (s === "is")
      if (dt || $t) try {
        ot(a);
      } catch {
      }
      else try {
        a.setAttribute(s, "");
      } catch {
      }
  }, Pr = function(s) {
    const a = M(s);
    if (a)
      for (let m = a.length - 1; m >= 0; --m) {
        const b = a[m], S = b && b.name;
        typeof S != "string" || F[G(S)] || Dr(s, b, S);
      }
  }, Nn = function(s, a) {
    let m = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const b = [s];
    for (; b.length > 0; ) {
      const S = b.pop();
      if (a(S) === !1) continue;
      if (m && A(S) === $e.element) {
        const P = k(S);
        Ze(P) && b.push(P);
      }
      const R = O(S);
      if (R) for (let P = R.length - 1; P >= 0; --P) b.push(R[P]);
    }
  }, Cn = function(s) {
    Nn(s, (a) => {
      A(a) === $e.element && Pr(a);
    });
  }, On = function(s) {
    const a = [];
    return Nn(s, (m) => {
      a.push(m);
    }, !0), a;
  }, ji = function(s, a) {
    const m = zi();
    Wt(On(s), (b) => {
      A(b) === $e.element && Fi(m, b);
    }), Wt(a, (b) => {
      A(b) === $e.element && !Gr(m, b) && Pr(b);
    });
  }, Ir = function(s, a) {
    let m = !1;
    return Wt(t.removed, (b) => {
      b.element && (m = m || b.element === s, Cn(b.element));
    }), ji(s, a), m;
  }, Ni = 8, Ci = function(s, a) {
    const m = st;
    let b = null;
    const S = () => (b || (b = zi(), Wt(a, (R) => {
      Fi(b, R);
    })), b);
    for (let R = 0; ; R++) {
      const P = On(s), $ = [s];
      let me = !1;
      if (Wt(P, (Pe) => {
        A(Pe) === $e.documentFragment ? Wr($, Pe) : !me && !Gr(m, Pe) && (me = Gr(S(), Pe));
      }), !me) return;
      if (R >= Ni) throw Gt("the tree kept changing during in-place sanitization; refusing to return it");
      Wt($, (Pe, ue) => {
        Oi(Pe, ue > 0, s, S());
      });
    }
  }, Oi = function(s, a, m, b) {
    const S = _n(s);
    let R;
    for (; R = S.nextNode(); )
      !Gr(b, R) || Gr(st, R) || (a && De(L.uponSanitizeShadowNode, R, null), Rn(R, m), Dn(R, m), Ze(R.content) && Nt(R.content));
  }, _i = function(s) {
    st && Fi(st, s);
  }, Lr = function(s, a) {
    return it ? s === "patchsrc" ? !0 : s === "for" && a !== "label" && a !== "output" : !1;
  }, Ei = function(s) {
    it && Nn(s, (a) => {
      const m = A(a);
      if (m === $e.processingInstruction || m === $e.comment && et(ol, a.data)) {
        try {
          N(a);
        } catch {
        }
        return !1;
      }
      if (m === $e.element) {
        const b = a, S = G(E(a));
        try {
          b.hasAttribute && b.hasAttribute("patchsrc") && b.removeAttribute("patchsrc"), b.hasAttribute && b.hasAttribute("for") && Lr("for", S) && b.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, Mr = function(s) {
    let a = null, m = null;
    if (bn) s = "<remove></remove>" + s;
    else {
      const R = Ks(s, /^[\r\n\t ]+/);
      m = R && R[0];
    }
    At === "application/xhtml+xml" && mt === Le && (s = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + s + "</body></html>");
    const b = I ? ee(s) : s;
    if (mt === Le) try {
      a = new f().parseFromString(b, At);
    } catch {
    }
    if (!a || !a.documentElement) {
      a = pe.createDocument(mt, "template", null);
      try {
        a.documentElement.innerHTML = vn ? B : b;
      } catch {
      }
    }
    const S = a.body || a.documentElement;
    return s && m && S.insertBefore(n.createTextNode(m), S.childNodes[0] || null), mt === Le ? H.call(a, at ? "html" : "body")[0] : at ? a.documentElement : S;
  }, _n = function(s) {
    const a = C ? C(s) : s.ownerDocument;
    return Z.call(a || s, s, p.SHOW_ELEMENT | p.SHOW_COMMENT | p.SHOW_TEXT | p.SHOW_PROCESSING_INSTRUCTION | p.SHOW_CDATA_SECTION, null);
  }, qt = function(s) {
    return s = Vr(s, ve, " "), s = Vr(s, re, " "), s = Vr(s, Xe, " "), s;
  }, En = function(s) {
    var a;
    $r(s);
    const m = (a = s.querySelectorAll) === null || a === void 0 ? void 0 : a.call(s, "template");
    m && Wt(m, (b) => {
      Ze(b.content) && En(b.content);
    });
  }, $r = function(s) {
    s.normalize();
    const a = C ? C(s) : s.ownerDocument, m = Z.call(a || s, s, p.SHOW_TEXT | p.SHOW_COMMENT | p.SHOW_CDATA_SECTION | p.SHOW_PROCESSING_INSTRUCTION, null);
    let b = m.nextNode();
    for (; b; )
      b.data = qt(b.data), b = m.nextNode();
  }, Ht = function(s) {
    const a = v ? v(s) : null;
    return typeof a != "string" || G(a) !== "form" ? !1 : typeof s.nodeName != "string" || typeof s.textContent != "string" || typeof s.removeChild != "function" || s.attributes !== M(s) || typeof s.removeAttribute != "function" || typeof s.removeAttributeNode != "function" || typeof s.getAttributeNode != "function" || typeof s.setAttribute != "function" || typeof s.namespaceURI != "string" || typeof s.insertBefore != "function" || typeof s.hasChildNodes != "function" || s.nodeType !== D(s) || s.childNodes !== O(s);
  }, Ze = function(s) {
    if (!D || typeof s != "object" || s === null) return !1;
    try {
      return D(s) === $e.documentFragment;
    } catch {
      return !1;
    }
  }, jt = function(s) {
    if (!D || typeof s != "object" || s === null) return !1;
    try {
      return typeof D(s) == "number";
    } catch {
      return !1;
    }
  };
  function De(s, a, m) {
    s.length !== 0 && Wt(s, (b) => {
      b.call(t, a, m, ft);
    });
  }
  const Ri = function(s, a) {
    return !!(it && s.hasChildNodes() && !jt(s.firstElementChild) && et(Vi, s.textContent) && et(Vi, s.innerHTML) || it && Qp[a] && A(s) === $e.element && V(s) === Le && (jt(s.firstElementChild) || typeof s.textContent == "string" && et(Vi, s.textContent)) || s.nodeType === $e.processingInstruction || it && s.nodeType === $e.comment && et(ol, s.data));
  }, Bt = function(s, a) {
    if (s instanceof RegExp) return et(s, a);
    if (s instanceof Function) {
      for (var m = arguments.length, b = new Array(m > 2 ? m - 2 : 0), S = 2; S < m; S++) b[S - 2] = arguments[S];
      return !!s(a, ...b);
    }
    return !1;
  }, Di = function(s, a, m) {
    if (!kt[a] && Fr(a) && Bt(Ie.tagNameCheck, a)) return !1;
    if (xn && !lt[a] && !lt[In(a)]) {
      const b = _(s), S = O(s);
      if (S && b) {
        const R = S.length;
        for (let P = R - 1; P >= 0; --P) {
          const $ = s === m ? x(S[P], !0) : S[P];
          b.insertBefore($, j(s));
        }
      }
    }
    return ot(s), !0;
  }, Ur = function(s, a, m, b) {
    return s.length === 0 ? a : a === m || a === b ? yt(a) : a;
  }, ht = function(s, a) {
    return s === a || _(s) !== null ? !1 : (wn && Cn(s), !0);
  }, Rn = function(s, a) {
    if (_i(s), De(L.beforeSanitizeElements, s, null), ht(s, a)) return !0;
    if (Ht(s))
      return ot(s), !0;
    const m = G(E(s));
    if (z = Ur(L.uponSanitizeElement, z, mn, Lt), De(L.uponSanitizeElement, s, {
      tagName: m,
      allowedTags: z
    }), ht(s, a)) return !0;
    if (Ri(s, m))
      return ot(s), !0;
    if (kt[m] || !(Je.tagCheck instanceof Function && Je.tagCheck(m)) && !z[m]) {
      const b = Di(s, m, a);
      return b === !1 && (De(L.afterSanitizeElements, s, null), ht(s, a)) ? !0 : b;
    }
    if (A(s) === $e.element && !Ai(s) || (m === "noscript" || m === "noembed" || m === "noframes") && et(Zp, s.innerHTML))
      return ot(s), !0;
    if (qe && s.nodeType === $e.text) {
      const b = qt(s.textContent);
      s.textContent !== b && (Wr(t.removed, { element: s.cloneNode() }), s.textContent = b);
    }
    return De(L.afterSanitizeElements, s, null), ht(s, a);
  }, zr = function(s, a, m) {
    if (yr[a] || Lr(a, s) || wr && (a === "id" || a === "name") && (m in n || m in vi)) return !1;
    const b = F[a] || Je.attributeCheck instanceof Function && Je.attributeCheck(a, s);
    return gn && et(we, a) || br && et(un, a) ? !0 : b ? jr[a] || et(hr, Vr(m, pn, "")) || (a === "src" || a === "xlink:href" || a === "href") && s !== "script" && Xs(m, "data:") === 0 && kr[s] || xr && !et(dn, Vr(m, pn, "")) ? !0 : !m : Fr(s) && Bt(Ie.tagNameCheck, s) && Bt(Ie.attributeNameCheck, a, s) || a === "is" && Ie.allowCustomizedBuiltInElements && Bt(Ie.tagNameCheck, m);
  }, Pi = oe({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Fr = function(s) {
    return !Pi[In(s)] && et(hi, s);
  }, Ii = function(s, a, m, b) {
    if (I && typeof g == "object" && typeof g.getAttributeType == "function" && !m) switch (g.getAttributeType(s, a)) {
      case "TrustedHTML":
        return ee(b);
      case "TrustedScriptURL":
        return Ge(b);
    }
    return b;
  }, Li = function(s, a, m, b) {
    try {
      return m ? s.setAttributeNS(m, a, b) : s.setAttribute(a, b), Ht(s) ? (ot(s), !1) : !0;
    } catch {
      return gt(a, s), !1;
    }
  }, qr = function(s, a) {
    return it && et(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, a) ? !0 : In(s) === "attributename" && Ks(a, "href") !== null;
  }, Dn = function(s, a) {
    if (De(L.beforeSanitizeAttributes, s, null), ht(s, a)) return;
    const m = s.attributes;
    if (!m || Ht(s)) return;
    F = Ur(L.uponSanitizeAttribute, F, fn, Mt);
    const b = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: F,
      forceKeepAttr: void 0
    };
    let S = m.length;
    const R = G(s.nodeName);
    for (; S--; ) {
      const P = m[S], $ = P.name, me = P.namespaceURI, Pe = P.value, ue = G($), Se = Pe;
      let Ce = $ === "value" ? Se : Pp(Se), Qe = !1;
      if (b.attrName = ue, b.attrValue = Ce, b.keepAttr = !0, b.forceKeepAttr = void 0, De(L.uponSanitizeAttribute, s, b), Ce = b.attrValue, vr && (ue === "id" || ue === "name") && Xs(Ce, Sr) !== 0 && (gt($, s, P), Ce = Sr + Ce, Qe = !0), qr($, Ce)) {
        gt($, s, P);
        continue;
      }
      if (!b.forceKeepAttr) {
        if (!b.keepAttr) {
          gt($, s, P);
          continue;
        }
        if (!hn && et(il, Ce)) {
          gt($, s, P);
          continue;
        }
        if (qe && (Ce = qt(Ce)), !zr(R, ue, Ce)) {
          gt($, s, P);
          continue;
        }
        Ce = Ii(R, ue, me, Ce), Ce !== Se && Li(s, $, me, Ce) && Qe && Ys(t.removed);
      }
    }
    De(L.afterSanitizeAttributes, s, null), ht(s, a);
  }, Nt = function(s) {
    let a = null;
    const m = _n(s);
    for (De(L.beforeSanitizeShadowDOM, s, null); a = m.nextNode(); )
      if (De(L.uponSanitizeShadowNode, a, null), Rn(a, s), Dn(a, s), Ze(a.content) && Nt(a.content), A(a) === $e.element) {
        const b = k(a);
        Ze(b) && (Pn(b), Nt(b));
      }
    qe && $r(s), De(L.afterSanitizeShadowDOM, s, null);
  }, Pn = function(s) {
    const a = [{
      node: s,
      shadow: null
    }];
    for (; a.length > 0; ) {
      const m = a.pop();
      if (m.shadow) {
        Nt(m.shadow);
        continue;
      }
      const b = m.node, S = A(b) === $e.element, R = O(b);
      if (R) for (let P = R.length - 1; P >= 0; --P) a.push({
        node: R[P],
        shadow: null
      });
      if (S) {
        const P = v ? v(b) : null;
        if (typeof P == "string" && G(P) === "template") {
          const $ = b.content;
          Ze($) && a.push({
            node: $,
            shadow: null
          });
        }
      }
      if (S) {
        const P = k(b);
        Ze(P) && a.push({
          node: null,
          shadow: P
        }, {
          node: P,
          shadow: null
        });
      }
    }
  };
  return t.sanitize = function(s) {
    let a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, m = null, b = null, S = null, R = null;
    if (vn = !s, vn && (s = "<!-->"), typeof s != "string" && !jt(s) && (s = $p(s), typeof s != "string"))
      throw Gt("dirty is not a string, aborting");
    if (!t.isSupported) return s;
    yn ? (z = Lt, F = Mt) : An(a), (L.uponSanitizeElement.length > 0 || L.uponSanitizeAttribute.length > 0) && (z = yt(z)), L.uponSanitizeAttribute.length > 0 && (F = yt(F)), t.removed = [];
    const P = wn && typeof s != "string" && jt(s);
    let $ = [];
    const me = st;
    if (P) {
      Ei(s);
      const Se = E(s);
      if (typeof Se == "string") {
        const Ce = G(Se);
        if (!z[Ce] || kt[Ce])
          throw jn(s), Gt("root node is forbidden and cannot be sanitized in-place");
      }
      if (Ht(s))
        throw jn(s), Gt("root node is clobbered and cannot be sanitized in-place");
      $ = On(s), st = zi();
    } else if (jt(s))
      m = Mr("<!---->"), b = m.ownerDocument.importNode(s, !0), b.nodeType === $e.element && b.nodeName === "BODY" || b.nodeName === "HTML" ? m = b : m.appendChild(b), Pn(m);
    else {
      if (!dt && !qe && !at && s.indexOf("<") === -1) return I && Ut ? ee(s) : s;
      if (m = Mr(s), !m) return dt ? null : Ut ? B : "";
    }
    m && bn && ot(m.firstChild);
    const Pe = P ? s : m;
    try {
      P && Pn(s);
      const Se = _n(Pe);
      for (; S = Se.nextNode(); )
        Rn(S, Pe), Dn(S, Pe), Ze(S.content) && Nt(S.content);
      P && Ci(s, $);
    } catch (Se) {
      throw P && (jn(s), Ir(s, $)), Se;
    } finally {
      st = me;
    }
    if (P) {
      if (Ir(s, $)) throw Gt("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return qe && En(s), s;
    }
    if (dt) {
      if (qe && En(m), $t)
        for (R = Q.call(m.ownerDocument); m.firstChild; ) R.appendChild(m.firstChild);
      else R = m;
      return (F.shadowroot || F.shadowrootmode) && (R = Y.call(r, R, !0)), R;
    }
    let ue = at ? m.outerHTML : m.innerHTML;
    return at && z["!doctype"] && m.ownerDocument && m.ownerDocument.doctype && m.ownerDocument.doctype.name && et(Xp, m.ownerDocument.doctype.name) && (ue = "<!DOCTYPE " + m.ownerDocument.doctype.name + `>
` + ue), qe && (ue = qt(ue)), I && Ut ? ee(ue) : ue;
  }, t.setConfig = function() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    An(s), yn = !0, Lt = z, Mt = F;
  }, t.clearConfig = function() {
    ft = null, yn = !1, Lt = null, Mt = null, I = U, B = "";
  }, t.isValidAttribute = function(s, a, m) {
    ft || An({});
    const b = G(s), S = G(a);
    return typeof m == "string" && (qr(a, m) || !hn && et(il, m)) ? !1 : zr(b, S, m);
  }, t.addHook = function(s, a) {
    typeof a == "function" && ct(L, s) && Wr(L[s], a);
  }, t.removeHook = function(s, a) {
    if (ct(L, s)) {
      if (a !== void 0) {
        const m = Ep(L[s], a);
        return m === -1 ? void 0 : Dp(L[s], m, 1)[0];
      }
      return Ys(L[s]);
    }
  }, t.removeHooks = function(s) {
    ct(L, s) && (L[s] = []);
  }, t.removeAllHooks = function() {
    L = al();
  }, t;
}
var sl = $c();
let Ao = null;
function nm() {
  return Ao || (typeof window < "u" ? Ao = sl(window) : Ao = sl), Ao;
}
function rm(e) {
  const t = e ? document.querySelector(e) : document;
  return t ? t.querySelector(
    'button, [href], input, select, textarea, [tabIndex]:not([tabIndex="-1"])'
  ) : null;
}
const Fn = (e) => ({ __html: nm().sanitize(e) }), ll = (e, t, n) => {
  let r = e;
  const o = [];
  for (; r < t; )
    r > 0 && r <= n && o.push(r), r += 1;
  return o;
};
let Ki = !1;
const om = (e, t) => {
  Ki || (Ki = !0, setTimeout(() => {
    e(), Ki = !1;
  }, t));
};
let cl;
const im = (e, t) => {
  window.clearTimeout(cl), cl = window.setTimeout(e, t);
};
function am(e) {
  if (e && typeof e.getBoundingClientRect == "function") {
    const { bottom: t, top: n } = e.getBoundingClientRect(), { offsetTop: r } = e;
    if (n < 0 && t > 0) {
      const o = e.style;
      e.style = `${o};transition: height 0s !important; overflow:hidden; height:${t}px!important;max-height:${t}px!important`, window.scrollTo({ behavior: "instant", top: r }), setTimeout(() => {
        e.style = o, window.scrollTo({
          behavior: "smooth",
          top: e.offsetTop - t / 2
        });
      }, 50);
    }
  }
}
c.shape({
  event: c.string,
  action: c.string,
  name: c.string,
  region: c.string,
  section: c.string,
  component: c.string,
  type: c.string,
  text: c.string
});
const Uc = ({
  event: e = "",
  action: t = "",
  name: n = "",
  type: r = "",
  section: o = "",
  text: i = "",
  region: u = "",
  component: d = "",
  eventCallback: p,
  eventTimeout: f
}) => {
  const { dataLayer: g } = window, y = {
    event: e.toLowerCase(),
    action: t.toLowerCase(),
    name: n.toLowerCase(),
    type: r.toLowerCase(),
    region: u.toLowerCase(),
    section: o.toLowerCase(),
    text: i.toLowerCase(),
    component: d.toLowerCase()
  };
  p && (y.eventCallback = p), f && (y.eventTimeout = f), g ? g.push(y) : p && p();
}, go = ({ children: e }) => /* @__PURE__ */ w.jsx(w.Fragment, { children: e });
go.propTypes = {
  children: c.oneOfType([
    c.arrayOf(c.node),
    c.node,
    c.string
  ])
};
var ul = { exports: {} }, dl;
function sm() {
  return dl || (dl = 1, (function(e) {
    (function() {
      var t = {}.hasOwnProperty;
      function n() {
        for (var i = "", u = 0; u < arguments.length; u++) {
          var d = arguments[u];
          d && (i = o(i, r(d)));
        }
        return i;
      }
      function r(i) {
        if (typeof i == "string" || typeof i == "number")
          return i;
        if (typeof i != "object")
          return "";
        if (Array.isArray(i))
          return n.apply(null, i);
        if (i.toString !== Object.prototype.toString && !i.toString.toString().includes("[native code]"))
          return i.toString();
        var u = "";
        for (var d in i)
          t.call(i, d) && i[d] && (u = o(u, d));
        return u;
      }
      function o(i, u) {
        return u ? i ? i + " " + u : i + u : i;
      }
      e.exports ? (n.default = n, e.exports = n) : window.classNames = n;
    })();
  })(ul)), ul.exports;
}
var lm = sm();
const Ae = /* @__PURE__ */ ls(lm);
({
  ...go.propTypes
});
const zc = ({ children: e, className: t = "container", ...n }) => /* @__PURE__ */ w.jsx("div", { className: t, ...n, children: /* @__PURE__ */ w.jsx("div", { className: "row", children: e }) });
zc.propTypes = {
  children: go.propTypes.children
};
({
  ...zc.propTypes
});
go.propTypes.children, c.oneOf(["0", "3", "4", "6", "8", "9", "12"]);
go.propTypes.children;
const cm = c.shape({
  url: c.string,
  altText: c.string,
  cssClass: c.arrayOf(c.string),
  size: c.oneOf(["small", "medium", "large"])
}), Xi = c.shape({
  text: c.string,
  maxWidth: c.string,
  cssClass: c.arrayOf(c.string),
  highlightColor: c.oneOf(["gold", "black"])
}), Fc = c.shape({
  color: c.oneOf(["gold", "maroon", "gray", "dark"]),
  content: c.shape({
    icon: c.arrayOf(c.string),
    header: c.string,
    body: c.string
  })
}), cs = c.shape({
  text: c.string,
  name: c.string,
  event: c.string,
  action: c.string,
  type: c.string,
  region: c.string,
  section: c.string,
  component: c.string
}), um = "staticMarkup";
function qc() {
  const e = ss().indexOf(um) > -1 ? !0 : void 0;
  return {
    isBootstrap: e,
    isReact: e ? void 0 : !0
  };
}
const Qt = ({ gaData: e, prefix: t = "", children: n }) => {
  const { isReact: r } = qc(), { onClick: o, ...i } = n.props;
  if (r)
    return te.cloneElement(n, {
      ...i,
      onClick: (p) => (e && e.event && e.action && Uc(e), o ? o(p) : !0)
    });
  let u = "";
  ["input", "header", "header-input"].includes(t) && (u = `-${t}`);
  const d = {
    [`data-ga${u}`]: e.text,
    [`data-ga${u}-name`]: e.name,
    [`data-ga${u}-event`]: e.event,
    [`data-ga${u}-action`]: e.action,
    [`data-ga${u}-type`]: e.type,
    [`data-ga${u}-region`]: e.region,
    [`data-ga${u}-section`]: e.section,
    [`data-ga${u}-component`]: e.component
  };
  return te.cloneElement(n, {
    ...i,
    onClick: o,
    ...d
  });
}, Hc = ({
  id: e,
  parentId: t,
  /** @type {AccordionCard} */
  item: n,
  openCard: r,
  onClick: o,
  gaData: i,
  ref: u
}) => {
  var d, p, f, g, y, x;
  const N = e === r, T = N ? "open" : "close";
  return /* @__PURE__ */ w.jsxs(
    "div",
    {
      ref: u,
      className: Ae("accordion-item", "mt-3", {
        [`accordion-item-${n.color}`]: n.color,
        "accordion-header-icon": (d = n.content) == null ? void 0 : d.icon
      }),
      children: [
        /* @__PURE__ */ w.jsx("div", { className: "accordion-header", children: /* @__PURE__ */ w.jsx("h4", { children: /* @__PURE__ */ w.jsx(
          Qt,
          {
            gaData: {
              ...i,
              action: T,
              text: n.content.header
            },
            children: /* @__PURE__ */ w.jsxs(
              "button",
              {
                "data-testid": "accordion-opener",
                className: Ae({ collapsed: !N }),
                "data-bs-toggle": "collapse",
                href: `#card-body-${e}`,
                type: "button",
                "aria-expanded": N,
                "aria-controls": `card-body-${e}`,
                onClick: (j) => o(j, e),
                children: [
                  (p = n.content) != null && p.icon ? /* @__PURE__ */ w.jsxs("span", { className: "accordion-icon", children: [
                    /* @__PURE__ */ w.jsx(
                      "i",
                      {
                        className: `${(f = n.content.icon) == null ? void 0 : f[0]} fa-${(g = n.content.icon) == null ? void 0 : g[1]} me-2`
                      }
                    ),
                    n.content.header
                  ] }) : (y = n.content) == null ? void 0 : y.header,
                  /* @__PURE__ */ w.jsx("i", { className: "fas fa-chevron-up" })
                ]
              }
            )
          }
        ) }) }),
        ((x = n.content) == null ? void 0 : x.body) && /* @__PURE__ */ w.jsx(
          "div",
          {
            "data-bs-parent": `#${t}`,
            id: `card-body-${e}`,
            className: Ae("collapse", { show: N }),
            children: /* @__PURE__ */ w.jsx(
              "div",
              {
                className: "accordion-body",
                dangerouslySetInnerHTML: Fn(n.content.body)
              }
            )
          }
        )
      ]
    }
  );
};
Hc.propTypes = {
  id: c.number,
  // @ts-ignore a technical type mismatch between PropTypes definition and your TypeScript
  item: Fc,
  parentId: c.string,
  openCard: c.number,
  onClick: c.func,
  gaData: c.object
};
const dm = {
  event: "collapse",
  name: "onclick",
  type: "click",
  region: "main content"
}, us = ({ cards: e, openedCard: t }) => {
  const [n, r] = Oe(t), o = `accordion-${ss()}`, i = Zt(
    /** @type { HTMLDivElement[]} */
    []
  ), u = (d, p) => {
    if (d.preventDefault(), n !== p) {
      const f = i.current[n - 1], g = f == null ? void 0 : f.lastElementChild;
      am(g), r(p);
    } else
      r(null);
  };
  return /* @__PURE__ */ w.jsx("div", { className: "accordion", id: o, children: e == null ? void 0 : e.map(
    (d, p) => d.content.body && d.content.header && /* @__PURE__ */ w.jsx(
      Hc,
      {
        ref: (f) => {
          i.current[p] = f;
        },
        id: p + 1,
        parentId: o,
        item: d,
        openCard: n,
        onClick: u,
        gaData: dm
      },
      p + 1
    )
  ) });
};
us.propTypes = {
  /**
   * Cards to show in the accordion component
   */
  cards: c.arrayOf(Fc).isRequired,
  /**
   * Opened card based on rendered card position
   */
  openedCard: c.number
};
const pl = {
  name: "onclick",
  event: "link",
  action: "click",
  type: "internal link",
  region: "main content"
}, Pt = ({
  label: e = "",
  cardTitle: t = "",
  gaData: n,
  ariaLabel: r,
  block: o,
  color: i = "gray",
  disabled: u,
  element: d = "button",
  href: p,
  icon: f,
  innerRef: g,
  onClick: y,
  size: x = "default",
  variant: N,
  classes: T,
  target: j = "_self",
  ...O
}) => {
  if (N) {
    const M = {
      borderless: "borderless",
      outline: "outline",
      filled: "filled"
    }, D = Ae("btn", M[N], {
      [`btn-${M[N]}-${i}`]: !0,
      "btn-medium": x === "medium",
      "btn-small": x === "small",
      "btn-large": x === "large" || x === "default",
      disabled: u
    });
    let v = d;
    return p && d === "button" && (v = "a"), /* @__PURE__ */ w.jsx(
      Qt,
      {
        gaData: {
          ...pl,
          section: t,
          ...n,
          text: e
        },
        children: /* @__PURE__ */ w.jsxs(
          v,
          {
            type: v === "button" && y ? "button" : void 0,
            ...O,
            className: Ae(T) || D,
            href: p,
            ref: g,
            onClick: y,
            "aria-label": r,
            target: v === "a" ? j : null,
            disabled: u,
            children: [
              f && /* @__PURE__ */ w.jsx("i", { className: `${f == null ? void 0 : f[0]} fa-${f == null ? void 0 : f[1]} me-1` }),
              e
            ]
          }
        )
      }
    );
  }
  const _ = Ae("btn", {
    [`btn-${i}`]: !0,
    "btn-md": x === "small",
    "btn-sm": x === "xsmall",
    "btn-block": o,
    disabled: u
  });
  let k = d;
  return p && d === "button" && (k = "a"), /* @__PURE__ */ w.jsx(
    Qt,
    {
      gaData: {
        ...pl,
        section: t,
        // @deprecated - remove at some point
        ...n,
        text: e
      },
      children: /* @__PURE__ */ w.jsxs(
        k,
        {
          type: k === "button" && y ? "button" : void 0,
          ...O,
          className: Ae(T) || _,
          href: p,
          ref: g,
          onClick: y,
          "aria-label": r,
          target: k === "a" ? j : null,
          children: [
            f && /* @__PURE__ */ w.jsx("i", { className: `${f == null ? void 0 : f[0]} fa-${f == null ? void 0 : f[1]} me-1` }),
            e
          ]
        }
      )
    }
  );
};
Pt.propTypes = {
  /**
   * Button label
   */
  label: c.string,
  /**
   * @deprecated
   * Card title, use `gaData.section` instead
   */
  cardTitle: c.string,
  /**
   * Google Analytics event data
   */
  gaData: cs,
  /**
    ARIA label for accessibility
  */
  ariaLabel: c.string,
  /**
    Render button as a block-button?
  */
  block: c.bool,
  /**
    Button background color
  */
  color: c.oneOf(["gold", "maroon", "gray", "dark"]),
  /**
    Disable the button?
  */
  disabled: c.bool,
  /**
    Pass in a Component to override default button element.
    For example: react-router Link
  */
  element: c.oneOfType([
    c.func,
    c.string,
    c.shape({ $$typeof: c.symbol, render: c.func }),
    c.arrayOf(
      c.oneOfType([
        c.func,
        c.string,
        c.shape({ $$typeof: c.symbol, render: c.func })
      ])
    )
  ]),
  /**
    Link target url; will cause button to be rendered as `<a>` link
  */
  href: c.string,
  /**
    React Font Awesome icon prefix and name string to be rendered in button label. Ex: ['fab', 'drupal']
  */
  icon: c.arrayOf(c.string),
  /**
   * ref will only get you a reference to the Button component, use innerRef to
   * get a reference to the DOM element (for things like focus management).
   */
  innerRef: c.oneOfType([
    c.object,
    c.func,
    c.string
  ]),
  /**
    Event handler function for `<button>`
  */
  onClick: c.func,
  /**
    Button size. Legacy sizes (default, small, xsmall) or new sizes (large, medium, small) when used with variant prop.
  */
  size: c.oneOf(["default", "small", "xsmall", "large", "medium"]),
  /**
    Button style variant (borderless, outline, filled). When provided, uses new UDS button styles.
  */
  variant: c.oneOf(["borderless", "outline", "filled"]),
  /**
    Classes to add to button
  */
  classes: c.arrayOf(c.string),
  /**
   Link target type
   */
  target: c.oneOf(["_blank", "_self", "_top", "_parent"])
};
function pm(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return function(n) {
    return t[n] === void 0 && (t[n] = e(n)), t[n];
  };
}
var mm = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, fm = /* @__PURE__ */ pm(
  function(e) {
    return mm.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  }
  /* Z+1 */
), Te = "-ms-", so = "-moz-", se = "-webkit-", Bc = "comm", ti = "rule", ds = "decl", gm = "@import", hm = "@namespace", Wc = "@keyframes", ym = "@layer", Gc = Math.abs, ps = String.fromCharCode, Ma = Object.assign;
function bm(e, t) {
  return He(e, 0) ^ 45 ? (((t << 2 ^ He(e, 0)) << 2 ^ He(e, 1)) << 2 ^ He(e, 2)) << 2 ^ He(e, 3) : 0;
}
function Vc(e) {
  return e.trim();
}
function Kt(e, t) {
  return (e = t.exec(e)) ? e[0] : e;
}
function K(e, t, n) {
  return e.replace(t, n);
}
function Po(e, t, n) {
  return e.indexOf(t, n);
}
function He(e, t) {
  return e.charCodeAt(t) | 0;
}
function Wn(e, t, n) {
  return e.slice(t, n);
}
function Ot(e) {
  return e.length;
}
function Yc(e) {
  return e.length;
}
function no(e, t) {
  return t.push(e), e;
}
function xm(e, t) {
  return e.map(t).join("");
}
function ml(e, t) {
  return e.filter(function(n) {
    return !Kt(n, t);
  });
}
var ni = 1, sr = 1, Kc = 0, vt = 0, ze = 0, pr = "";
function ri(e, t, n, r, o, i, u, d) {
  return { value: e, root: t, parent: n, type: r, props: o, children: i, line: ni, column: sr, length: u, return: "", siblings: d };
}
function nn(e, t) {
  return Ma(ri("", null, null, "", null, null, 0, e.siblings), e, { length: -e.length }, t);
}
function er(e) {
  for (; e.root; )
    e = nn(e.root, { children: [e] });
  no(e, e.siblings);
}
function wm() {
  return ze;
}
function vm() {
  return ze = vt > 0 ? He(pr, --vt) : 0, sr--, ze === 10 && (sr = 1, ni--), ze;
}
function Et() {
  return ze = vt < Kc ? He(pr, vt++) : 0, sr++, ze === 10 && (sr = 1, ni++), ze;
}
function on() {
  return He(pr, vt);
}
function Io() {
  return vt;
}
function oi(e, t) {
  return Wn(pr, e, t);
}
function po(e) {
  switch (e) {
    // \0 \t \n \r \s whitespace token
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    // ! + , / > @ ~ isolate token
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    // ; { } breakpoint token
    case 59:
    case 123:
    case 125:
      return 4;
    // : accompanied token
    case 58:
      return 3;
    // " ' ( [ opening delimit token
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    // ) ] closing delimit token
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function Sm(e) {
  return ni = sr = 1, Kc = Ot(pr = e), vt = 0, [];
}
function Tm(e) {
  return pr = "", e;
}
function Ji(e) {
  return Vc(oi(vt - 1, $a(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function km(e) {
  for (; (ze = on()) && ze < 33; )
    Et();
  return po(e) > 2 || po(ze) > 3 ? "" : " ";
}
function Am(e, t) {
  for (; --t && Et() && !(ze < 48 || ze > 102 || ze > 57 && ze < 65 || ze > 70 && ze < 97); )
    ;
  return oi(e, Io() + (t < 6 && on() == 32 && Et() == 32));
}
function $a(e) {
  for (; Et(); )
    switch (ze) {
      // ] ) " '
      case e:
        return vt;
      // " '
      case 34:
      case 39:
        e !== 34 && e !== 39 && $a(ze);
        break;
      // (
      case 40:
        e === 41 && $a(e);
        break;
      // \
      case 92:
        Et();
        break;
    }
  return vt;
}
function jm(e, t) {
  for (; Et() && e + ze !== 57 && !(e + ze === 84 && on() === 47); )
    ;
  return "/*" + oi(t, vt - 1) + "*" + ps(e === 47 ? e : Et());
}
function Nm(e) {
  for (; !po(on()); )
    Et();
  return oi(e, vt);
}
function Cm(e) {
  return Tm(Lo("", null, null, null, [""], e = Sm(e), 0, [0], e));
}
function Lo(e, t, n, r, o, i, u, d, p) {
  for (var f = 0, g = 0, y = u, x = 0, N = 0, T = 0, j = 1, O = 1, _ = 1, k = 0, M = "", D = o, v = i, C = r, A = M; O; )
    switch (T = k, k = Et()) {
      // (
      case 40:
        if (T != 108 && He(A, y - 1) == 58) {
          Po(A += K(Ji(k), "&", "&\f"), "&\f", Gc(f ? d[f - 1] : 0)) != -1 && (_ = -1);
          break;
        }
      // " ' [
      case 34:
      case 39:
      case 91:
        A += Ji(k);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        A += km(T);
        break;
      // \
      case 92:
        A += Am(Io() - 1, 7);
        continue;
      // /
      case 47:
        switch (on()) {
          case 42:
          case 47:
            no(Om(jm(Et(), Io()), t, n, p), p), (po(T || 1) == 5 || po(on() || 1) == 5) && Ot(A) && Wn(A, -1, void 0) !== " " && (A += " ");
            break;
          default:
            A += "/";
        }
        break;
      // {
      case 123 * j:
        d[f++] = Ot(A) * _;
      // } ; \0
      case 125 * j:
      case 59:
      case 0:
        switch (k) {
          // \0 }
          case 0:
          case 125:
            O = 0;
          // ;
          case 59 + g:
            _ == -1 && (A = K(A, /\f/g, "")), N > 0 && (Ot(A) - y || j === 0 && T === 47) && no(N > 32 ? gl(A + ";", r, n, y - 1, p) : gl(K(A, " ", "") + ";", r, n, y - 2, p), p);
            break;
          // @ ;
          case 59:
            A += ";";
          // { rule/at-rule
          default:
            if (no(C = fl(A, t, n, f, g, o, d, M, D = [], v = [], y, i), i), k === 123)
              if (g === 0)
                Lo(A, t, C, C, D, i, y, d, v);
              else {
                switch (x) {
                  // c(ontainer)
                  case 99:
                    if (He(A, 3) === 110) break;
                  // l(ayer)
                  case 108:
                    if (He(A, 2) === 97) break;
                  default:
                    g = 0;
                  // d(ocument) m(edia) s(upports)
                  case 100:
                  case 109:
                  case 115:
                }
                g ? Lo(e, C, C, r && no(fl(e, C, C, 0, 0, o, d, M, o, D = [], y, v), v), o, v, y, d, r ? D : v) : Lo(A, C, C, C, [""], v, 0, d, v);
              }
        }
        f = g = N = 0, j = _ = 1, M = A = "", y = u;
        break;
      // :
      case 58:
        y = 1 + Ot(A), N = T;
      default:
        if (j < 1) {
          if (k == 123)
            --j;
          else if (k == 125 && j++ == 0 && vm() == 125)
            continue;
        }
        switch (A += ps(k), k * j) {
          // &
          case 38:
            _ = g > 0 ? 1 : (A += "\f", -1);
            break;
          // ,
          case 44:
            d[f++] = (Ot(A) - 1) * _, _ = 1;
            break;
          // @
          case 64:
            on() === 45 && (A += Ji(Et())), x = on(), g = y = Ot(M = A += Nm(Io())), k++;
            break;
          // -
          case 45:
            T === 45 && Ot(A) == 2 && (j = 0);
        }
    }
  return i;
}
function fl(e, t, n, r, o, i, u, d, p, f, g, y) {
  for (var x = o - 1, N = o === 0 ? i : [""], T = Yc(N), j = 0, O = 0, _ = 0; j < r; ++j)
    for (var k = 0, M = Wn(e, x + 1, x = Gc(O = u[j])), D = e; k < T; ++k)
      (D = Vc(O > 0 ? N[k] + " " + M : K(M, /&\f/g, N[k]))) && (p[_++] = D);
  return ri(e, t, n, o === 0 ? ti : d, p, f, g, y);
}
function Om(e, t, n, r) {
  return ri(e, t, n, Bc, ps(wm()), Wn(e, 2, -2), 0, r);
}
function gl(e, t, n, r, o) {
  return ri(e, t, n, ds, Wn(e, 0, r), Wn(e, r + 1, -1), r, o);
}
function Xc(e, t, n) {
  switch (bm(e, t)) {
    // color-adjust
    case 5103:
      return se + "print-" + e + e;
    // animation, animation-(delay|direction|duration|fill-mode|iteration-count|name|play-state|timing-function)
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    // text-decoration, filter, clip-path, backface-visibility, column, box-decoration-break
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    // background-clip, columns, column-(count|fill|gap|rule|rule-color|rule-style|rule-width|span|width)
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
    // mask, mask-image, mask-(mode|clip|size), mask-(repeat|origin), mask-position
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
      return se + e + e;
    // mask-composite
    case 4855:
      return se + e.replace("add", "source-over").replace("substract", "source-out").replace("intersect", "source-in").replace("exclude", "xor") + e;
    // tab-size
    case 4789:
      return so + e + e;
    // appearance, user-select, transform, hyphens, text-size-adjust
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return se + e + so + e + Te + e + e;
    // writing-mode
    case 5936:
      switch (He(e, t + 11)) {
        // vertical-l(r)
        case 114:
          return se + e + Te + K(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
        // vertical-r(l)
        case 108:
          return se + e + Te + K(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
        // horizontal(-)tb
        case 45:
          return se + e + Te + K(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
      }
    // flex, flex-direction, scroll-snap-type, writing-mode
    case 6828:
    case 4268:
    case 2903:
      return se + e + Te + e + e;
    // order
    case 6165:
      return se + e + Te + "flex-" + e + e;
    // align-items
    case 5187:
      return se + e + K(e, /(\w+).+(:[^]+)/, se + "box-$1$2" + Te + "flex-$1$2") + e;
    // align-self
    case 5443:
      return se + e + Te + "flex-item-" + K(e, /flex-|-self/g, "") + (Kt(e, /flex-|baseline/) ? "" : Te + "grid-row-" + K(e, /flex-|-self/g, "")) + e;
    // align-content
    case 4675:
      return se + e + Te + "flex-line-pack" + K(e, /align-content|flex-|-self/g, "") + e;
    // flex-shrink
    case 5548:
      return se + e + Te + K(e, "shrink", "negative") + e;
    // flex-basis
    case 5292:
      return se + e + Te + K(e, "basis", "preferred-size") + e;
    // flex-grow
    case 6060:
      return se + "box-" + K(e, "-grow", "") + se + e + Te + K(e, "grow", "positive") + e;
    // transition
    case 4554:
      return se + K(e, /([^-])(transform)/g, "$1" + se + "$2") + e;
    // cursor
    case 6187:
      return K(K(K(e, /(zoom-|grab)/, se + "$1"), /(image-set)/, se + "$1"), e, "") + e;
    // background, background-image
    case 5495:
    case 3959:
      return K(e, /(image-set\([^]*)/, se + "$1$`$1");
    // justify-content
    case 4968:
      return K(K(e, /(.+:)(flex-)?(.*)/, se + "box-pack:$3" + Te + "flex-pack:$3"), /space-between/, "justify") + se + e + e;
    // justify-self
    case 4200:
      if (!Kt(e, /flex-|baseline/)) return Te + "grid-column-align" + Wn(e, t) + e;
      break;
    // grid-template-(columns|rows)
    case 2592:
    case 3360:
      return Te + K(e, "template-", "") + e;
    // grid-(row|column)-start
    case 4384:
    case 3616:
      return n && n.some(function(r, o) {
        return t = o, Kt(r.props, /grid-\w+-end/);
      }) ? ~Po(e + (n = n[t].value), "span", 0) ? e : Te + K(e, "-start", "") + e + Te + "grid-row-span:" + (~Po(n, "span", 0) ? Kt(n, /\d+/) : +Kt(n, /\d+/) - +Kt(e, /\d+/)) + ";" : Te + K(e, "-start", "") + e;
    // grid-(row|column)-end
    case 4896:
    case 4128:
      return n && n.some(function(r) {
        return Kt(r.props, /grid-\w+-start/);
      }) ? e : Te + K(K(e, "-end", "-span"), "span ", "") + e;
    // (margin|padding)-inline-(start|end)
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return K(e, /(.+)-inline(.+)/, se + "$1$2") + e;
    // (min|max)?(width|height|inline-size|block-size)
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (Ot(e) - 1 - t > 6)
        switch (He(e, t + 1)) {
          // (m)ax-content, (m)in-content
          case 109:
            if (He(e, t + 4) !== 45)
              break;
          // (f)ill-available, (f)it-content
          case 102:
            return K(e, /(.+:)(.+)-([^]+)/, "$1" + se + "$2-$3$1" + so + (He(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
          // (s)tretch
          case 115:
            return ~Po(e, "stretch", 0) ? Xc(K(e, "stretch", "fill-available"), t, n) + e : e;
        }
      break;
    // grid-(column|row)
    case 5152:
    case 5920:
      return K(e, /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/, function(r, o, i, u, d, p, f) {
        return Te + o + ":" + i + f + (u ? Te + o + "-span:" + (d ? p : +p - +i) + f : "") + e;
      });
    // position: sticky
    case 4949:
      if (He(e, t + 6) === 121)
        return K(e, ":", ":" + se) + e;
      break;
    // display: (flex|inline-flex|grid|inline-grid)
    case 6444:
      switch (He(e, He(e, 14) === 45 ? 18 : 11)) {
        // (inline-)?fle(x)
        case 120:
          return K(e, /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/, "$1" + se + (He(e, 14) === 45 ? "inline-" : "") + "box$3$1" + se + "$2$3$1" + Te + "$2box$3") + e;
        // (inline-)?gri(d)
        case 100:
          return K(e, ":", ":" + Te) + e;
      }
      break;
    // scroll-margin, scroll-margin-(top|right|bottom|left)
    case 5719:
    case 2647:
    case 2135:
    case 3927:
    case 2391:
      return K(e, "scroll-", "scroll-snap-") + e;
  }
  return e;
}
function Yo(e, t) {
  for (var n = "", r = 0; r < e.length; r++)
    n += t(e[r], r, e, t) || "";
  return n;
}
function _m(e, t, n, r) {
  switch (e.type) {
    case ym:
      if (e.children.length) break;
    case gm:
    case hm:
    case ds:
      return e.return = e.return || e.value;
    case Bc:
      return "";
    case Wc:
      return e.return = e.value + "{" + Yo(e.children, r) + "}";
    case ti:
      if (!Ot(e.value = e.props.join(","))) return "";
  }
  return Ot(n = Yo(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
function Em(e) {
  var t = Yc(e);
  return function(n, r, o, i) {
    for (var u = "", d = 0; d < t; d++)
      u += e[d](n, r, o, i) || "";
    return u;
  };
}
function Rm(e) {
  return function(t) {
    t.root || (t = t.return) && e(t);
  };
}
function Dm(e, t, n, r) {
  if (e.length > -1 && !e.return)
    switch (e.type) {
      case ds:
        e.return = Xc(e.value, e.length, n);
        return;
      case Wc:
        return Yo([nn(e, { value: K(e.value, "@", "@" + se) })], r);
      case ti:
        if (e.length)
          return xm(n = e.props, function(o) {
            switch (Kt(o, r = /(::plac\w+|:read-\w+)/)) {
              // :read-(only|write)
              case ":read-only":
              case ":read-write":
                er(nn(e, { props: [K(o, /:(read-\w+)/, ":" + so + "$1")] })), er(nn(e, { props: [o] })), Ma(e, { props: ml(n, r) });
                break;
              // :placeholder
              case "::placeholder":
                er(nn(e, { props: [K(o, /:(plac\w+)/, ":" + se + "input-$1")] })), er(nn(e, { props: [K(o, /:(plac\w+)/, ":" + so + "$1")] })), er(nn(e, { props: [K(o, /:(plac\w+)/, Te + "input-$1")] })), er(nn(e, { props: [o] })), Ma(e, { props: ml(n, r) });
                break;
            }
            return "";
          });
    }
}
var fe = { env: { NODE_ENV: "production" } }, Zi, Qi;
const Gn = typeof fe < "u" && fe.env !== void 0 && (fe.env.REACT_APP_SC_ATTR || fe.env.SC_ATTR) || "data-styled", Jc = "active", Zc = "data-styled-version", ii = "6.4.2", ms = `/*!sc*/
`, lo = typeof window < "u" && typeof document < "u";
function hl(e) {
  if (typeof fe < "u" && fe.env !== void 0) {
    const t = fe.env[e];
    if (t !== void 0 && t !== "") return t !== "false";
  }
}
const Pm = !!(typeof SC_DISABLE_SPEEDY == "boolean" ? SC_DISABLE_SPEEDY : (Qi = (Zi = hl("REACT_APP_SC_DISABLE_SPEEDY")) !== null && Zi !== void 0 ? Zi : hl("SC_DISABLE_SPEEDY")) !== null && Qi !== void 0 ? Qi : typeof fe < "u" && fe.env !== void 0 && fe.env.NODE_ENV !== "production"), Im = "sc-keyframes-", Lm = fe.env.NODE_ENV !== "production" ? { 1: `Cannot create styled-component for component: %s.

`, 2: `Can't collect styles once you've consumed a \`ServerStyleSheet\`'s styles! \`ServerStyleSheet\` is a one off instance for each server-side render cycle.

- Are you trying to reuse it across renders?
- Are you accidentally calling collectStyles twice?

`, 3: `Streaming SSR is only supported in a Node.js environment; Please do not try to call this method in the browser.

`, 4: `The \`StyleSheetManager\` expects a valid target or sheet prop!

- Does this error occur on the client and is your target falsy?
- Does this error occur on the server and is the sheet falsy?

`, 5: `The clone method cannot be used on the client!

- Are you running in a client-like environment on the server?
- Are you trying to run SSR on the client?

`, 6: `Trying to insert a new style tag, but the given Node is unmounted!

- Are you using a custom target that isn't mounted?
- Does your document not have a valid head element?
- Have you accidentally removed a style tag manually?

`, 7: 'ThemeProvider: Please return an object from your "theme" prop function, e.g.\n\n```js\ntheme={() => ({})}\n```\n\n', 8: `ThemeProvider: Please make your "theme" prop an object.

`, 9: "Missing document `<head>`\n\n", 10: `Cannot find a StyleSheet instance. Usually this happens if there are multiple copies of styled-components loaded at once. Check out this issue for how to troubleshoot and fix the common cases where this situation can happen: https://github.com/styled-components/styled-components/issues/1941#issuecomment-417862021

`, 11: `_This error was replaced with a dev-time warning, it will be deleted for v4 final._ [createGlobalStyle] received children which will not be rendered. Please use the component without passing children elements.

`, 12: "It seems you are interpolating a keyframe declaration (%s) into an untagged string. Please wrap your string in the css\\`\\` helper which ensures the styles are injected correctly. See https://styled-components.com/docs/api#css\n\n", 13: `%s is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.

`, 14: `ThemeProvider: "theme" prop is required.

`, 15: "A stylis plugin has been supplied that is not named. We need a name for each plugin to be able to prevent styling collisions between different stylis configurations within the same app. Before you pass your plugin to `<StyleSheetManager stylisPlugins={[]}>`, please make sure each plugin is uniquely-named, e.g.\n\n```js\nObject.defineProperty(importedPlugin, 'name', { value: 'some-unique-name' });\n```\n\n", 16: `Reached the limit of how many styled components may be created at group %s.
You may only create up to 1,073,741,824 components. If you're creating components dynamically,
as for instance in your render method then you may be running into this limitation.

`, 17: `CSSStyleSheet could not be found on HTMLStyleElement.
Has styled-components' style tag been unmounted or altered by another script?

`, 18: `Accessing \`useTheme\` hook outside of a \`<ThemeProvider>\` element.

\`\`\`jsx
import { useTheme } from 'styled-components';
export function StyledCompoent({ children }) {
  const theme = useTheme();
  return <div style={{ width: theme.sizes.full }}>{children}</div>;
}

import { StyledComponent } from './StyledComponent';
import { theme } from './theme';
export function App() {
  return (
    <ThemeProvider theme={theme}>
      <StyledComponent />
    </ThemeProvider>
  );
}
\`\`\`

If you need access to the theme in an uncertain composition scenario, \`React.useContext(ThemeContext)\` will not emit an error if there is no \`ThemeProvider\` ancestor.
` } : {};
function ho(e, ...t) {
  return fe.env.NODE_ENV === "production" ? new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length > 0 ? ` Args: ${t.join(", ")}` : ""}`) : new Error((function(...n) {
    let r = n[0];
    const o = [];
    for (let i = 1, u = n.length; i < u; i += 1) o.push(n[i]);
    return o.forEach((i) => {
      r = r.replace(/%[a-z]/, i);
    }), r;
  })(Lm[e], ...t).trim());
}
const Mm = 1 << 30;
let Mo = /* @__PURE__ */ new Map(), Ko = /* @__PURE__ */ new Map(), $o = 1;
const jo = (e) => {
  if (Mo.has(e)) return Mo.get(e);
  for (; Ko.has($o); ) $o++;
  const t = $o++;
  if (fe.env.NODE_ENV !== "production" && ((0 | t) < 0 || t > Mm)) throw ho(16, `${t}`);
  return Mo.set(e, t), Ko.set(t, e), t;
}, $m = (e) => Ko.get(e), Um = (e, t) => {
  $o = t + 1, Mo.set(e, t), Ko.set(t, e);
}, yl = /invalid hook call/i, No = /* @__PURE__ */ new Set(), zm = (e, t) => {
  if (fe.env.NODE_ENV !== "production") {
    const n = `The component ${e}${t ? ` with the id of "${t}"` : ""} has been created dynamically.
You may see this warning because you've called styled inside another component.
To resolve this only create new StyledComponents outside of any render method and function component.
See https://styled-components.com/docs/basics#define-styled-components-outside-of-the-render-method for more info.
`, r = console.error;
    try {
      let o = !0;
      console.error = (i, ...u) => {
        yl.test(i) ? (o = !1, No.delete(n)) : r(i, ...u);
      }, typeof te.useState == "function" && te.useState(null), o && !No.has(n) && (console.warn(n), No.add(n));
    } catch (o) {
      yl.test(o.message) && No.delete(n);
    } finally {
      console.error = r;
    }
  }
}, fs = Object.freeze([]), lr = Object.freeze({});
function Fm(e, t, n = lr) {
  return e.theme !== n.theme && e.theme || t || n.theme;
}
const qm = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g, Hm = /(^-|-$)/g;
function Qc(e) {
  return e.replace(qm, "-").replace(Hm, "");
}
const Bm = /(a)(d)/gi, bl = (e) => String.fromCharCode(e + (e > 25 ? 39 : 97));
function eu(e) {
  let t, n = "";
  for (t = Math.abs(e); t > 52; t = t / 52 | 0) n = bl(t % 52) + n;
  return (bl(t % 52) + n).replace(Bm, "$1-$2");
}
const Ua = 5381, qn = (e, t) => {
  let n = t.length;
  for (; n; ) e = 33 * e ^ t.charCodeAt(--n);
  return e;
}, tu = (e) => qn(Ua, e);
function Wm(e) {
  return eu(tu(e) >>> 0);
}
function gs(e) {
  return fe.env.NODE_ENV !== "production" && typeof e == "string" && e || e.displayName || e.name || "Component";
}
function Uo(e) {
  return typeof e == "string" && (fe.env.NODE_ENV === "production" || e.charAt(0) === e.charAt(0).toLowerCase());
}
function Gm(e) {
  return Uo(e) ? `styled.${e}` : `Styled(${gs(e)})`;
}
const nu = Symbol.for("react.memo"), Vm = Symbol.for("react.forward_ref"), Ym = { contextType: !0, defaultProps: !0, displayName: !0, getDerivedStateFromError: !0, getDerivedStateFromProps: !0, propTypes: !0, type: !0 }, Km = { name: !0, length: !0, prototype: !0, caller: !0, callee: !0, arguments: !0, arity: !0 }, ru = { $$typeof: !0, compare: !0, defaultProps: !0, displayName: !0, propTypes: !0, type: !0 }, Xm = { [Vm]: { $$typeof: !0, render: !0, defaultProps: !0, displayName: !0, propTypes: !0 }, [nu]: ru };
function xl(e) {
  return ("type" in (t = e) && t.type.$$typeof) === nu ? ru : "$$typeof" in e ? Xm[e.$$typeof] : Ym;
  var t;
}
const Jm = Object.defineProperty, Zm = Object.getOwnPropertyNames, Qm = Object.getOwnPropertySymbols, ef = Object.getOwnPropertyDescriptor, tf = Object.getPrototypeOf, nf = Object.prototype;
function ou(e, t, n) {
  if (typeof t != "string") {
    const r = tf(t);
    r && r !== nf && ou(e, r, n);
    const o = Zm(t).concat(Qm(t)), i = xl(e), u = xl(t);
    for (let d = 0; d < o.length; ++d) {
      const p = o[d];
      if (!(p in Km || n && n[p] || u && p in u || i && p in i)) {
        const f = ef(t, p);
        try {
          Jm(e, p, f);
        } catch {
        }
      }
    }
  }
  return e;
}
function ai(e) {
  return typeof e == "function";
}
const rf = Symbol.for("react.forward_ref");
function iu(e) {
  return e != null && (typeof e == "object" || typeof e == "function") && e.$$typeof === rf && "styledComponentId" in e;
}
function ro(e, t) {
  return e && t ? e + " " + t : e || t || "";
}
function wl(e, t) {
  return e.join("");
}
function Vn(e) {
  return e !== null && typeof e == "object" && e.constructor.name === Object.name && !("props" in e && e.$$typeof);
}
function za(e, t, n = !1) {
  if (!n && !Vn(e) && !Array.isArray(e)) return t;
  if (Array.isArray(t)) for (let r = 0; r < t.length; r++) e[r] = za(e[r], t[r]);
  else if (Vn(t)) for (const r in t) e[r] = za(e[r], t[r]);
  return e;
}
function au(e, t) {
  Object.defineProperty(e, "toString", { value: t });
}
const of = class {
  constructor(e) {
    this.groupSizes = new Uint32Array(512), this.length = 512, this.tag = e, this._cGroup = 0, this._cIndex = 0;
  }
  indexOfGroup(e) {
    if (e === this._cGroup) return this._cIndex;
    let t = this._cIndex;
    if (e > this._cGroup) for (let n = this._cGroup; n < e; n++) t += this.groupSizes[n];
    else for (let n = this._cGroup - 1; n >= e; n--) t -= this.groupSizes[n];
    return this._cGroup = e, this._cIndex = t, t;
  }
  insertRules(e, t) {
    if (e >= this.groupSizes.length) {
      const o = this.groupSizes, i = o.length;
      let u = i;
      for (; e >= u; ) if (u <<= 1, u < 0) throw ho(16, `${e}`);
      this.groupSizes = new Uint32Array(u), this.groupSizes.set(o), this.length = u;
      for (let d = i; d < u; d++) this.groupSizes[d] = 0;
    }
    let n = this.indexOfGroup(e + 1), r = 0;
    for (let o = 0, i = t.length; o < i; o++) this.tag.insertRule(n, t[o]) && (this.groupSizes[e]++, n++, r++);
    r > 0 && this._cGroup > e && (this._cIndex += r);
  }
  clearGroup(e) {
    if (e < this.length) {
      const t = this.groupSizes[e], n = this.indexOfGroup(e), r = n + t;
      this.groupSizes[e] = 0;
      for (let o = n; o < r; o++) this.tag.deleteRule(n);
      t > 0 && this._cGroup > e && (this._cIndex -= t);
    }
  }
  getGroup(e) {
    let t = "";
    if (e >= this.length || this.groupSizes[e] === 0) return t;
    const n = this.groupSizes[e], r = this.indexOfGroup(e), o = r + n;
    for (let i = r; i < o; i++) t += this.tag.getRule(i) + ms;
    return t;
  }
}, af = `style[${Gn}][${Zc}="${ii}"]`, sf = new RegExp(`^${Gn}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`), vl = (e) => typeof ShadowRoot < "u" && e instanceof ShadowRoot || "host" in e && e.nodeType === 11, Fa = (e) => {
  if (!e) return document;
  if (vl(e)) return e;
  if ("getRootNode" in e) {
    const t = e.getRootNode();
    if (vl(t)) return t;
  }
  return document;
}, lf = (e, t, n) => {
  const r = n.split(",");
  let o;
  for (let i = 0, u = r.length; i < u; i++) (o = r[i]) && e.registerName(t, o);
}, cf = (e, t) => {
  var n;
  const r = ((n = t.textContent) !== null && n !== void 0 ? n : "").split(ms), o = [];
  for (let i = 0, u = r.length; i < u; i++) {
    const d = r[i].trim();
    if (!d) continue;
    const p = d.match(sf);
    if (p) {
      const f = 0 | parseInt(p[1], 10), g = p[2];
      f !== 0 && (Um(g, f), lf(e, g, p[3]), e.getTag().insertRules(f, o)), o.length = 0;
    } else o.push(d);
  }
}, ea = (e) => {
  const t = Fa(e.options.target).querySelectorAll(af);
  for (let n = 0, r = t.length; n < r; n++) {
    const o = t[n];
    o && o.getAttribute(Gn) !== Jc && (cf(e, o), o.parentNode && o.parentNode.removeChild(o));
  }
};
let Kr = !1;
function uf() {
  if (Kr !== !1) return Kr;
  if (typeof document < "u") {
    const e = document.head.querySelector('meta[property="csp-nonce"]');
    if (e) return Kr = e.nonce || e.getAttribute("content") || void 0;
    const t = document.head.querySelector('meta[name="sc-nonce"]');
    if (t) return Kr = t.getAttribute("content") || void 0;
  }
  return Kr = typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
const su = (e, t) => {
  const n = document.head, r = e || n, o = document.createElement("style"), i = ((p) => {
    const f = Array.from(p.querySelectorAll(`style[${Gn}]`));
    return f[f.length - 1];
  })(r), u = i !== void 0 ? i.nextSibling : null;
  o.setAttribute(Gn, Jc), o.setAttribute(Zc, ii);
  const d = t || uf();
  return d && o.setAttribute("nonce", d), r.insertBefore(o, u), o;
}, df = class {
  constructor(e, t) {
    this.element = su(e, t), this.element.appendChild(document.createTextNode("")), this.sheet = ((n) => {
      var r;
      if (n.sheet) return n.sheet;
      const o = (r = n.getRootNode().styleSheets) !== null && r !== void 0 ? r : document.styleSheets;
      for (let i = 0, u = o.length; i < u; i++) {
        const d = o[i];
        if (d.ownerNode === n) return d;
      }
      throw ho(17);
    })(this.element), this.length = 0;
  }
  insertRule(e, t) {
    try {
      return this.sheet.insertRule(t, e), this.length++, !0;
    } catch {
      return !1;
    }
  }
  deleteRule(e) {
    this.sheet.deleteRule(e), this.length--;
  }
  getRule(e) {
    const t = this.sheet.cssRules[e];
    return t && t.cssText ? t.cssText : "";
  }
}, pf = class {
  constructor(e, t) {
    this.element = su(e, t), this.nodes = this.element.childNodes, this.length = 0;
  }
  insertRule(e, t) {
    if (e <= this.length && e >= 0) {
      const n = document.createTextNode(t);
      return this.element.insertBefore(n, this.nodes[e] || null), this.length++, !0;
    }
    return !1;
  }
  deleteRule(e) {
    this.element.removeChild(this.nodes[e]), this.length--;
  }
  getRule(e) {
    return e < this.length ? this.nodes[e].textContent : "";
  }
};
let Sl = lo;
const mf = { isServer: !lo, useCSSOMInjection: !Pm };
class si {
  static registerId(t) {
    return jo(t);
  }
  constructor(t = lr, n = {}, r) {
    this.options = Object.assign(Object.assign({}, mf), t), this.gs = n, this.keyframeIds = /* @__PURE__ */ new Set(), this.names = new Map(r), this.server = !!t.isServer, !this.server && lo && Sl && (Sl = !1, ea(this)), au(this, () => ((o) => {
      const i = o.getTag(), { length: u } = i;
      let d = "";
      for (let p = 0; p < u; p++) {
        const f = $m(p);
        if (f === void 0) continue;
        const g = o.names.get(f);
        if (g === void 0 || !g.size) continue;
        const y = i.getGroup(p);
        if (y.length === 0) continue;
        const x = Gn + ".g" + p + '[id="' + f + '"]';
        let N = "";
        for (const T of g) T.length > 0 && (N += T + ",");
        d += y + x + '{content:"' + N + '"}' + ms;
      }
      return d;
    })(this));
  }
  rehydrate() {
    !this.server && lo && ea(this);
  }
  reconstructWithOptions(t, n = !0) {
    const r = new si(Object.assign(Object.assign({}, this.options), t), this.gs, n && this.names || void 0);
    return r.keyframeIds = new Set(this.keyframeIds), !this.server && lo && t.target !== this.options.target && Fa(this.options.target) !== Fa(t.target) && ea(r), r;
  }
  allocateGSInstance(t) {
    return this.gs[t] = (this.gs[t] || 0) + 1;
  }
  getTag() {
    return this.tag || (this.tag = (t = (({ useCSSOMInjection: n, target: r, nonce: o }) => n ? new df(r, o) : new pf(r, o))(this.options), new of(t)));
    var t;
  }
  hasNameForId(t, n) {
    var r, o;
    return (o = (r = this.names.get(t)) === null || r === void 0 ? void 0 : r.has(n)) !== null && o !== void 0 && o;
  }
  registerName(t, n) {
    jo(t), t.startsWith(Im) && this.keyframeIds.add(t);
    const r = this.names.get(t);
    r ? r.add(n) : this.names.set(t, /* @__PURE__ */ new Set([n]));
  }
  insertRules(t, n, r) {
    this.registerName(t, n), this.getTag().insertRules(jo(t), r);
  }
  clearNames(t) {
    this.names.has(t) && this.names.get(t).clear();
  }
  clearRules(t) {
    this.getTag().clearGroup(jo(t)), this.clearNames(t);
  }
  clearTag() {
    this.tag = void 0;
  }
}
const lu = /* @__PURE__ */ new WeakSet(), ff = { animationIterationCount: 1, aspectRatio: 1, borderImageOutset: 1, borderImageSlice: 1, borderImageWidth: 1, columnCount: 1, columns: 1, flex: 1, flexGrow: 1, flexShrink: 1, gridRow: 1, gridRowEnd: 1, gridRowSpan: 1, gridRowStart: 1, gridColumn: 1, gridColumnEnd: 1, gridColumnSpan: 1, gridColumnStart: 1, fontWeight: 1, lineHeight: 1, opacity: 1, order: 1, orphans: 1, scale: 1, tabSize: 1, widows: 1, zIndex: 1, zoom: 1, WebkitLineClamp: 1, fillOpacity: 1, floodOpacity: 1, stopOpacity: 1, strokeDasharray: 1, strokeDashoffset: 1, strokeMiterlimit: 1, strokeOpacity: 1, strokeWidth: 1 };
function gf(e, t) {
  return t == null || typeof t == "boolean" || t === "" ? "" : typeof t != "number" || t === 0 || e in ff || e.startsWith("--") ? String(t).trim() : t + "px";
}
const Un = 47;
function Tl(e) {
  if (e.charCodeAt(0) === 45 && e.charCodeAt(1) === 45) return e;
  let t = "";
  for (let n = 0; n < e.length; n++) {
    const r = e.charCodeAt(n);
    t += r >= 65 && r <= 90 ? "-" + String.fromCharCode(r + 32) : e[n];
  }
  return t.startsWith("ms-") ? "-" + t : t;
}
const hf = Symbol.for("sc-keyframes");
function qa(e) {
  return typeof e == "object" && e !== null && hf in e;
}
function cu(e) {
  return ai(e) && !(e.prototype && e.prototype.isReactComponent);
}
const uu = (e) => e == null || e === !1 || e === "", yf = Symbol.for("react.client.reference");
function kl(e) {
  return e.$$typeof === yf;
}
function Al(e) {
  const t = e.$$id, n = (t && t.includes("#") ? t.split("#").pop() : t) || e.name || "unknown";
  console.warn(`Interpolating a client component (${n}) as a selector is not supported in server components. The component selector pattern requires access to the component's internal class name, which is not available across the server/client boundary. Use a plain CSS class selector instead.`);
}
function du(e, t) {
  for (const n in e) {
    const r = e[n];
    e.hasOwnProperty(n) && !uu(r) && (Array.isArray(r) && lu.has(r) || ai(r) ? t.push(Tl(n) + ":", r, ";") : Vn(r) ? (t.push(n + " {"), du(r, t), t.push("}")) : t.push(Tl(n) + ": " + gf(n, r) + ";"));
  }
}
function Hn(e, t, n, r, o = []) {
  if (uu(e)) return o;
  const i = typeof e;
  if (i === "string") return o.push(e), o;
  if (i === "function") {
    if (kl(e)) return fe.env.NODE_ENV !== "production" && Al(e), o;
    if (cu(e) && t) {
      const u = e(t);
      return fe.env.NODE_ENV === "production" || typeof u != "object" || Array.isArray(u) || qa(u) || Vn(u) || u === null || console.error(`${gs(e)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), Hn(u, t, n, r, o);
    }
    return o.push(e), o;
  }
  if (Array.isArray(e)) {
    for (let u = 0; u < e.length; u++) Hn(e[u], t, n, r, o);
    return o;
  }
  return iu(e) ? (o.push(`.${e.styledComponentId}`), o) : qa(e) ? (n ? (e.inject(n, r), o.push(e.getName(r))) : o.push(e), o) : kl(e) ? (fe.env.NODE_ENV !== "production" && Al(e), o) : Vn(e) ? e.toString !== Object.prototype.toString ? (o.push(e.toString()), o) : (du(e, o), o) : (o.push(e.toString()), o);
}
const bf = tu(ii);
class xf {
  constructor(t, n, r) {
    this.rules = t, this.componentId = n, this.baseHash = qn(bf, n), this.baseStyle = r, si.registerId(n);
  }
  generateAndInjectStyles(t, n, r) {
    let o = this.baseStyle ? this.baseStyle.generateAndInjectStyles(t, n, r) : "";
    {
      let i = "";
      for (let u = 0; u < this.rules.length; u++) {
        const d = this.rules[u];
        if (typeof d == "string") i += d;
        else if (d) if (cu(d)) {
          const p = d(t);
          typeof p == "string" ? i += p : p != null && p !== !1 && (fe.env.NODE_ENV === "production" || typeof p != "object" || Array.isArray(p) || qa(p) || Vn(p) || console.error(`${gs(d)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), i += wl(Hn(p, t, n, r)));
        } else i += wl(Hn(d, t, n, r));
      }
      if (i) {
        this.dynamicNameCache || (this.dynamicNameCache = /* @__PURE__ */ new Map());
        const u = r.hash ? r.hash + i : i;
        let d = this.dynamicNameCache.get(u);
        if (!d) {
          if (d = eu(qn(qn(this.baseHash, r.hash), i) >>> 0), this.dynamicNameCache.size >= 200) {
            const p = this.dynamicNameCache.keys().next().value;
            p !== void 0 && this.dynamicNameCache.delete(p);
          }
          this.dynamicNameCache.set(u, d);
        }
        if (!n.hasNameForId(this.componentId, d)) {
          const p = r(i, "." + d, void 0, this.componentId);
          n.insertRules(this.componentId, d, p);
        }
        o = ro(o, d);
      }
    }
    return o;
  }
}
const wf = /&/g;
function pu(e, t) {
  let n = 0;
  for (; --t >= 0 && e.charCodeAt(t) === 92; ) n++;
  return !(1 & ~n);
}
function ta(e) {
  const t = e.length;
  let n = "", r = 0, o = 0, i = 0, u = !1, d = !1;
  for (let p = 0; p < t; p++) {
    const f = e.charCodeAt(p);
    if (i !== 0 || u || f !== Un || e.charCodeAt(p + 1) !== 42) if (u) f === 42 && e.charCodeAt(p + 1) === Un && (u = !1, p++);
    else if (f !== 34 && f !== 39 || pu(e, p)) {
      if (i === 0) if (f === 123) o++;
      else if (f === 125) {
        if (o--, o < 0) {
          d = !0;
          let g = p + 1;
          for (; g < t; ) {
            const y = e.charCodeAt(g);
            if (y === 59 || y === 10) break;
            g++;
          }
          g < t && e.charCodeAt(g) === 59 && g++, o = 0, p = g - 1, r = g;
          continue;
        }
        o === 0 && (n += e.substring(r, p + 1), r = p + 1);
      } else f === 59 && o === 0 && (n += e.substring(r, p + 1), r = p + 1);
    } else i === 0 ? i = f : i === f && (i = 0);
    else u = !0, p++;
  }
  return d || o !== 0 || i !== 0 ? (r < t && o === 0 && i === 0 && (n += e.substring(r)), n) : e;
}
function mu(e, t) {
  const n = t + " ", r = "," + n;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    if (i.type === "rule") {
      i.value = (n + i.value).replaceAll(",", r);
      const u = i.props, d = [];
      for (let p = 0; p < u.length; p++) d[p] = n + u[p];
      i.props = d;
    }
    Array.isArray(i.children) && i.type !== "@keyframes" && mu(i.children, t);
  }
  return e;
}
function vf({ options: e = lr, plugins: t = fs } = lr) {
  let n, r, o;
  const i = (x, N, T) => T.startsWith(r) && T.endsWith(r) && T.replaceAll(r, "").length > 0 ? `.${n}` : x, u = t.slice();
  u.push((x) => {
    x.type === ti && x.value.includes("&") && (o || (o = new RegExp(`\\${r}\\b`, "g")), x.props[0] = x.props[0].replace(wf, r).replace(o, i));
  }), e.prefix && u.push(Dm), u.push(_m);
  let d = [];
  const p = Em(u.concat(Rm((x) => d.push(x)))), f = (x, N = "", T = "", j = "&") => {
    n = j, r = N, o = void 0;
    const O = (function(k) {
      const M = k.indexOf("//") !== -1, D = k.indexOf("}") !== -1;
      if (!M && !D) return k;
      if (!M) return ta(k);
      const v = k.length;
      let C = "", A = 0, E = 0, q = 0, V = 0, I = 0, B = !1;
      for (; E < v; ) {
        const U = k.charCodeAt(E);
        if (U !== 34 && U !== 39 || pu(k, E)) if (q === 0) if (U === Un && E + 1 < v && k.charCodeAt(E + 1) === 42) {
          for (E += 2; E + 1 < v && (k.charCodeAt(E) !== 42 || k.charCodeAt(E + 1) !== Un); ) E++;
          E += 2;
        } else if (U !== 40) if (U !== 41) if (V > 0) E++;
        else if (U === 42 && E + 1 < v && k.charCodeAt(E + 1) === Un) C += k.substring(A, E), E += 2, A = E, B = !0;
        else if (U === Un && E + 1 < v && k.charCodeAt(E + 1) === Un) {
          for (C += k.substring(A, E); E < v && k.charCodeAt(E) !== 10; ) E++;
          A = E, B = !0;
        } else U === 123 ? I++ : U === 125 && I--, E++;
        else V > 0 && V--, E++;
        else V++, E++;
        else E++;
        else q === 0 ? q = U : q === U && (q = 0), E++;
      }
      return B ? (A < v && (C += k.substring(A)), I === 0 ? C : ta(C)) : I === 0 ? k : ta(k);
    })(x);
    let _ = Cm(T || N ? T + " " + N + " { " + O + " }" : O);
    return e.namespace && (_ = mu(_, e.namespace)), d = [], Yo(_, p), d;
  }, g = e;
  let y = Ua;
  for (let x = 0; x < t.length; x++) t[x].name || ho(15), y = qn(y, t[x].name);
  return g != null && g.namespace && (y = qn(y, g.namespace)), g != null && g.prefix && (y = qn(y, "p")), f.hash = y !== Ua ? y.toString() : "", f;
}
const Sf = new si(), Tf = vf(), fu = te.createContext({ shouldForwardProp: void 0, styleSheet: Sf, stylis: Tf, stylisPlugins: void 0 });
fu.Consumer;
function kf() {
  return te.useContext(fu);
}
const gu = te.createContext(void 0);
gu.Consumer;
const jl = Object.prototype.hasOwnProperty, na = {};
function Af(e, t) {
  const n = typeof e != "string" ? "sc" : Qc(e);
  na[n] = (na[n] || 0) + 1;
  const r = n + "-" + Wm(ii + n + na[n]);
  return t ? t + "-" + r : r;
}
let ra;
function jf(e, t, n) {
  const r = iu(e), o = e, i = !Uo(e), { attrs: u = fs, componentId: d = Af(t.displayName, t.parentComponentId), displayName: p = Gm(e) } = t, f = t.displayName && t.componentId ? Qc(t.displayName) + "-" + t.componentId : t.componentId || d, g = r && o.attrs ? o.attrs.concat(u).filter(Boolean) : u;
  let { shouldForwardProp: y } = t;
  if (r && o.shouldForwardProp) {
    const j = o.shouldForwardProp;
    if (t.shouldForwardProp) {
      const O = t.shouldForwardProp;
      y = (_, k) => j(_, k) && O(_, k);
    } else y = j;
  }
  const x = new xf(n, f, r ? o.componentStyle : void 0);
  function N(j, O) {
    return (function(_, k, M) {
      const { attrs: D, componentStyle: v, defaultProps: C, foldedComponentIds: A, styledComponentId: E, target: q } = _, V = te.useContext(gu), I = kf(), B = _.shouldForwardProp || I.shouldForwardProp;
      fe.env.NODE_ENV !== "production" && te.useDebugValue && te.useDebugValue(E);
      const U = Fm(k, V, C) || lr;
      let ne, J;
      {
        const de = te.useRef(null), W = de.current;
        if (W !== null && W[1] === U && W[2] === I.styleSheet && W[3] === I.stylis && W[7] === v && (function(pe, Z, Q) {
          const H = pe, Y = Z;
          let L = 0;
          for (const ve in Y) if (jl.call(Y, ve) && (L++, H[ve] !== Y[ve])) return !1;
          return L === Q;
        })(W[0], k, W[4])) ne = W[5], J = W[6];
        else {
          ne = (function(Z, Q, H) {
            const Y = Object.assign(Object.assign({}, Q), { className: void 0, theme: H }), L = Z.length > 1;
            for (let ve = 0; ve < Z.length; ve++) {
              const re = Z[ve], Xe = ai(re) ? re(L ? Object.assign({}, Y) : Y) : re;
              for (const we in Xe) we === "className" ? Y.className = ro(Y.className, Xe[we]) : we === "style" ? Y.style = Object.assign(Object.assign({}, Y.style), Xe[we]) : we in Q && Q[we] === void 0 || (Y[we] = Xe[we]);
            }
            return "className" in Q && typeof Q.className == "string" && (Y.className = ro(Y.className, Q.className)), Y;
          })(D, k, U), J = (function(Z, Q, H, Y) {
            const L = Z.generateAndInjectStyles(Q, H, Y);
            return fe.env.NODE_ENV !== "production" && te.useDebugValue && te.useDebugValue(L), L;
          })(v, ne, I.styleSheet, I.stylis);
          let pe = 0;
          for (const Z in k) jl.call(k, Z) && pe++;
          de.current = [k, U, I.styleSheet, I.stylis, pe, ne, J, v];
        }
      }
      fe.env.NODE_ENV !== "production" && _.warnTooManyClasses && _.warnTooManyClasses(J);
      const xe = ne.as || q, ee = (function(de, W, pe, Z) {
        const Q = {};
        for (const H in de) de[H] === void 0 || H[0] === "$" || H === "as" || H === "theme" && de.theme === pe || (H === "forwardedAs" ? Q.as = de.forwardedAs : Z && !Z(H, W) || (Q[H] = de[H], Z || fe.env.NODE_ENV !== "development" || fm(H) || (ra || (ra = /* @__PURE__ */ new Set())).has(H) || !Uo(W) || W.includes("-") || (ra.add(H), console.warn(`styled-components: it looks like an unknown prop "${H}" is being sent through to the DOM, which will likely trigger a React console error. If you would like automatic filtering of unknown props, you can opt-into that behavior via \`<StyleSheetManager shouldForwardProp={...}>\` (connect an API like \`@emotion/is-prop-valid\`) or consider using transient props (\`$\` prefix for automatic filtering.)`))));
        return Q;
      })(ne, xe, U, B);
      let Ge = ro(A, E);
      return J && (Ge += " " + J), ne.className && (Ge += " " + ne.className), ee[Uo(xe) && xe.includes("-") ? "class" : "className"] = Ge, M && (ee.ref = M), Oc(xe, ee);
    })(T, j, O);
  }
  N.displayName = p;
  let T = te.forwardRef(N);
  return T.attrs = g, T.componentStyle = x, T.displayName = p, T.shouldForwardProp = y, T.foldedComponentIds = r ? ro(o.foldedComponentIds, o.styledComponentId) : "", T.styledComponentId = f, T.target = r ? o.target : e, Object.defineProperty(T, "defaultProps", { get() {
    return this._foldedDefaultProps;
  }, set(j) {
    this._foldedDefaultProps = r ? (function(O, ..._) {
      for (const k of _) za(O, k, !0);
      return O;
    })({}, o.defaultProps, j) : j;
  } }), fe.env.NODE_ENV !== "production" && (zm(p, f), T.warnTooManyClasses = /* @__PURE__ */ ((j, O) => {
    let _ = {}, k = !1;
    return (M) => {
      !k && (_[M] = !0, Object.keys(_).length >= 200) && (console.warn(`Over 200 classes were generated for component ${j}${O ? ` with the id of "${O}"` : ""}.
Consider using the attrs method, together with a style object for frequently changed styles.
Example:
  const Component = styled.div.attrs(props => ({
    style: {
      background: props.background,
    },
  }))\`width: 100%;\`

  <Component />`), k = !0, _ = {});
    };
  })(p, f)), au(T, () => `.${T.styledComponentId}`), i && ou(T, e, { attrs: !0, componentStyle: !0, displayName: !0, foldedComponentIds: !0, shouldForwardProp: !0, styledComponentId: !0, target: !0 }), T;
}
var Nf = /* @__PURE__ */ new Set(["a", "abbr", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "blockquote", "body", "button", "br", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "menu", "meter", "nav", "object", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "slot", "small", "span", "strong", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "foreignObject", "g", "image", "line", "linearGradient", "marker", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "switch", "symbol", "text", "textPath", "tspan", "use"]);
function Nl(e, t) {
  const n = [e[0]];
  for (let r = 0, o = t.length; r < o; r += 1) n.push(t[r], e[r + 1]);
  return n;
}
const Cl = (e) => (lu.add(e), e);
function Cf(e, ...t) {
  if (ai(e) || Vn(e)) return Cl(Hn(Nl(fs, [e, ...t])));
  const n = e;
  return t.length === 0 && n.length === 1 && typeof n[0] == "string" ? Hn(n) : Cl(Hn(Nl(n, t)));
}
function Ha(e, t, n = lr) {
  if (!t) throw ho(1, t);
  const r = (o, ...i) => e(t, n, Cf(o, ...i));
  return r.attrs = (o) => Ha(e, t, Object.assign(Object.assign({}, n), { attrs: Array.prototype.concat(n.attrs, o).filter(Boolean) })), r.withConfig = (o) => Ha(e, t, Object.assign(Object.assign({}, n), o)), r;
}
const hu = (e) => Ha(jf, e), It = hu;
Nf.forEach((e) => {
  It[e] = hu(e);
});
fe.env.NODE_ENV !== "production" && typeof navigator < "u" && navigator.product === "ReactNative" && console.warn(`It looks like you've imported 'styled-components' on React Native.
Perhaps you're looking to import 'styled-components/native'?
Read more about this at https://styled-components.com/docs/basics#react-native`);
const Co = `__sc-${Gn}__`;
fe.env.NODE_ENV !== "production" && fe.env.NODE_ENV !== "test" && typeof window < "u" && (window[Co] || (window[Co] = 0), window[Co] === 1 && console.warn(`It looks like there are several instances of 'styled-components' initialized in this application. This may cause dynamic styles to not render properly, errors during the rehydration process, a missing theme prop, and makes your application bigger without good reason.

See https://styled-components.com/docs/faqs#why-am-i-getting-a-warning-about-several-instances-of-module-on-the-page for more info.`), window[Co] += 1);
const Of = It.div`
  &.sticky {
    position: fixed;
    top: var(--uds-anchor-menu-top, 0px);
    left: 0;
    width: 100%;
  }
  .mobile-menu-toggler {
    background-color: transparent;
    border: none;
    padding: 0;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    text-align: inherit;
    i {
      transition: all 0.3s;
    }
  }
  .show-menu i {
    transform: rotate(-180deg);
  }
  .nav-link {
    border: none;
    background-color: #ffffff;
    i {
      width: 2rem !important;
      text-align: center !important;
    }
  }
`, zo = "On This Page", _f = {
  event: "collapse",
  name: "onclick",
  type: "click",
  text: zo
}, yu = ({
  items: e,
  firstElementId: t,
  focusFirstFocusableElement: n = !1
}) => {
  const { isReact: r, isBootstrap: o } = qc(), i = Zt(null), u = Tp("(max-width: 991px)"), [d, p] = Oe({
    hasHeader: !1,
    hasAltMenuSpacing: !1,
    containerClass: "container-xl",
    activeContainer: "",
    showMenu: !1,
    sticky: !1
  }), f = () => document.getElementById("asu-header") || document.getElementById("headerContainer") || document.getElementById("asuHeader"), g = () => {
    const v = f();
    return Math.max((v == null ? void 0 : v.getBoundingClientRect().bottom) || 0, 0);
  }, y = () => {
    var v;
    const C = {}, A = window.scrollY, E = g(), q = (v = document.getElementById(t)) == null ? void 0 : v.getBoundingClientRect().top, V = 103;
    q >= 0 && (C.sticky = !1, C.activeContainer = ""), A > i.current.getBoundingClientRect().top && (C.sticky = !0);
    const I = d.hasHeader ? E + V : V;
    e == null || e.forEach(({ targetIdName: B }) => {
      const U = document.getElementById(B), ne = (U == null ? void 0 : U.getBoundingClientRect().top) - I, J = (U == null ? void 0 : U.getBoundingClientRect().bottom) - I;
      ne < 0 && J > 0 && (C.activeContainer = B);
    }), p((B) => ({
      ...B,
      ...C
    }));
  }, x = () => {
    om(y, 150), im(y, 150);
  }, N = () => !!f(), T = () => !!document.getElementById(
    "degreeDetailPageContainer"
  );
  function j(v = null) {
    if (v === null) return d.containerClass;
    const C = Object.values(v.classList).filter(
      (A) => [
        "container-sm",
        "container-md",
        "container",
        "container-lg",
        "container-xl",
        "container-fluid"
      ].includes(A)
    );
    return C.length > 0 ? C.join(" ") : j(v.parentElement);
  }
  Ke(() => {
    const v = document.getElementById(t) || null, C = {
      hasHeader: N(),
      hasAltMenuSpacing: T(),
      containerClass: j(v)
    };
    p((A) => ({
      ...A,
      ...C
    }));
  }, []), Ke(() => (window == null || window.addEventListener("scroll", x), () => window.removeEventListener("scroll", x)), [d.hasHeader]);
  const O = (v) => {
    var C, A;
    const E = g(), q = window.scrollY - (d.hasHeader ? E + 100 : 100), V = u ? 410 : 90;
    let I = ((C = document.getElementById(v)) == null ? void 0 : C.getBoundingClientRect().top) + q;
    i.current.classList.contains("sticky") || (I -= V), n && ((A = rm(`#${v}`)) == null || A.focus()), window.scrollTo({ top: I, behavior: "smooth" });
  }, _ = () => {
    p((v) => ({
      ...v,
      showMenu: !v.showMenu
    }));
  }, k = d.hasHeader ? g() : 0, M = o ? "div" : Of, D = o ? {} : {
    // @ts-ignore
    requiresAltMenuSpacing: d.hasAltMenuSpacing
  };
  return (e == null ? void 0 : e.length) > 0 && /* @__PURE__ */ w.jsx(
    M,
    {
      ...D,
      ref: i,
      id: "uds-anchor-menu",
      className: Ae(
        "uds-anchor-menu",
        "uds-anchor-menu-expanded-lg",
        "mb-4",
        {
          sticky: d.sticky,
          "with-header": d.hasHeader
        }
      ),
      style: (
        /** @type {React.CSSProperties} */
        {
          ...d.showMenu ? { borderBottom: 0 } : {},
          "--uds-anchor-menu-top": `${k}px`
        }
      ),
      children: /* @__PURE__ */ w.jsxs("div", { className: `${d.containerClass} uds-anchor-menu-wrapper`, children: [
        /* @__PURE__ */ w.jsx("h2", { children: u ? /* @__PURE__ */ w.jsx(
          Qt,
          {
            gaData: {
              ..._f,
              action: d.showMenu ? "close" : "open"
            },
            children: /* @__PURE__ */ w.jsxs(
              "button",
              {
                className: Ae("mobile-menu-toggler", {
                  "show-menu": d.showMenu
                }),
                type: "button",
                onClick: _,
                "data-bs-toggle": "collapse",
                "data-bs-target": "#collapseAnchorMenu",
                "aria-controls": "collapseAnchorMenu",
                "aria-expanded": d.showMenu,
                children: [
                  zo,
                  ":",
                  /* @__PURE__ */ w.jsx("i", { className: "fas fa-chevron-down" })
                ]
              }
            )
          }
        ) : /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
          zo,
          ":"
        ] }) }),
        /* @__PURE__ */ w.jsx(
          "div",
          {
            "data-testid": "anchor-menu-container",
            id: "collapseAnchorMenu",
            className: Ae("card", "card-body", "collapse", {
              show: d.showMenu
            }),
            children: /* @__PURE__ */ w.jsx(
              "nav",
              {
                "data-testid": "anchor-menu",
                className: "nav",
                "aria-label": zo,
                children: e == null ? void 0 : e.map((v) => (
                  // Use this package button
                  // @ts-ignore
                  /* @__PURE__ */ w.jsx(
                    Pt,
                    {
                      "data-testid": `anchor-item-${v.targetIdName}`,
                      classes: Ae("nav-link", {
                        active: d.activeContainer === v.targetIdName
                      }).split(" "),
                      ariaLabel: v.text,
                      label: v.text,
                      icon: v.icon,
                      onClick: r && (() => O(v.targetIdName)),
                      href: o && `#${v.targetIdName}`
                    },
                    v.targetIdName
                  )
                ))
              }
            )
          }
        )
      ] })
    }
  );
};
yu.propTypes = {
  /**
   * Anchor menu items
   */
  items: c.arrayOf(
    c.shape({
      text: c.string.isRequired,
      targetIdName: c.string.isRequired,
      icon: c.arrayOf(c.string)
    })
  ).isRequired,
  /**
   * First next sibling element of the anchor menu
   */
  firstElementId: c.string.isRequired,
  /**
   * If true it focus the first focusable element into the section
   * If false it focus the next menu item into the nav bar
   */
  focusFirstFocusableElement: c.bool
};
var oa = { exports: {} }, ia = { exports: {} }, aa, Ol;
function Ef() {
  if (Ol) return aa;
  Ol = 1;
  var e = 1e3, t = e * 60, n = t * 60, r = n * 24, o = r * 365.25;
  aa = function(f, g) {
    g = g || {};
    var y = typeof f;
    if (y === "string" && f.length > 0)
      return i(f);
    if (y === "number" && isNaN(f) === !1)
      return g.long ? d(f) : u(f);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(f)
    );
  };
  function i(f) {
    if (f = String(f), !(f.length > 100)) {
      var g = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
        f
      );
      if (g) {
        var y = parseFloat(g[1]), x = (g[2] || "ms").toLowerCase();
        switch (x) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return y * o;
          case "days":
          case "day":
          case "d":
            return y * r;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return y * n;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return y * t;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return y * e;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return y;
          default:
            return;
        }
      }
    }
  }
  function u(f) {
    return f >= r ? Math.round(f / r) + "d" : f >= n ? Math.round(f / n) + "h" : f >= t ? Math.round(f / t) + "m" : f >= e ? Math.round(f / e) + "s" : f + "ms";
  }
  function d(f) {
    return p(f, r, "day") || p(f, n, "hour") || p(f, t, "minute") || p(f, e, "second") || f + " ms";
  }
  function p(f, g, y) {
    if (!(f < g))
      return f < g * 1.5 ? Math.floor(f / g) + " " + y : Math.ceil(f / g) + " " + y + "s";
  }
  return aa;
}
var _l;
function Rf() {
  return _l || (_l = 1, (function(e, t) {
    t = e.exports = o.debug = o.default = o, t.coerce = p, t.disable = u, t.enable = i, t.enabled = d, t.humanize = Ef(), t.names = [], t.skips = [], t.formatters = {};
    var n;
    function r(f) {
      var g = 0, y;
      for (y in f)
        g = (g << 5) - g + f.charCodeAt(y), g |= 0;
      return t.colors[Math.abs(g) % t.colors.length];
    }
    function o(f) {
      function g() {
        if (g.enabled) {
          var y = g, x = +/* @__PURE__ */ new Date(), N = x - (n || x);
          y.diff = N, y.prev = n, y.curr = x, n = x;
          for (var T = new Array(arguments.length), j = 0; j < T.length; j++)
            T[j] = arguments[j];
          T[0] = t.coerce(T[0]), typeof T[0] != "string" && T.unshift("%O");
          var O = 0;
          T[0] = T[0].replace(/%([a-zA-Z%])/g, function(k, M) {
            if (k === "%%") return k;
            O++;
            var D = t.formatters[M];
            if (typeof D == "function") {
              var v = T[O];
              k = D.call(y, v), T.splice(O, 1), O--;
            }
            return k;
          }), t.formatArgs.call(y, T);
          var _ = g.log || t.log || console.log.bind(console);
          _.apply(y, T);
        }
      }
      return g.namespace = f, g.enabled = t.enabled(f), g.useColors = t.useColors(), g.color = r(f), typeof t.init == "function" && t.init(g), g;
    }
    function i(f) {
      t.save(f), t.names = [], t.skips = [];
      for (var g = (typeof f == "string" ? f : "").split(/[\s,]+/), y = g.length, x = 0; x < y; x++)
        g[x] && (f = g[x].replace(/\*/g, ".*?"), f[0] === "-" ? t.skips.push(new RegExp("^" + f.substr(1) + "$")) : t.names.push(new RegExp("^" + f + "$")));
    }
    function u() {
      t.enable("");
    }
    function d(f) {
      var g, y;
      for (g = 0, y = t.skips.length; g < y; g++)
        if (t.skips[g].test(f))
          return !1;
      for (g = 0, y = t.names.length; g < y; g++)
        if (t.names[g].test(f))
          return !0;
      return !1;
    }
    function p(f) {
      return f instanceof Error ? f.stack || f.message : f;
    }
  })(ia, ia.exports)), ia.exports;
}
var El;
function Df() {
  return El || (El = 1, (function(e, t) {
    var n = { env: { NODE_ENV: "production" } };
    t = e.exports = Rf(), t.log = i, t.formatArgs = o, t.save = u, t.load = d, t.useColors = r, t.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : p(), t.colors = [
      "lightseagreen",
      "forestgreen",
      "goldenrod",
      "dodgerblue",
      "darkorchid",
      "crimson"
    ];
    function r() {
      return typeof window < "u" && window.process && window.process.type === "renderer" ? !0 : typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || // double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    t.formatters.j = function(f) {
      try {
        return JSON.stringify(f);
      } catch (g) {
        return "[UnexpectedJSONParseError]: " + g.message;
      }
    };
    function o(f) {
      var g = this.useColors;
      if (f[0] = (g ? "%c" : "") + this.namespace + (g ? " %c" : " ") + f[0] + (g ? "%c " : " ") + "+" + t.humanize(this.diff), !!g) {
        var y = "color: " + this.color;
        f.splice(1, 0, y, "color: inherit");
        var x = 0, N = 0;
        f[0].replace(/%[a-zA-Z%]/g, function(T) {
          T !== "%%" && (x++, T === "%c" && (N = x));
        }), f.splice(N, 0, y);
      }
    }
    function i() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function u(f) {
      try {
        f == null ? t.storage.removeItem("debug") : t.storage.debug = f;
      } catch {
      }
    }
    function d() {
      var f;
      try {
        f = t.storage.debug;
      } catch {
      }
      return !f && typeof n < "u" && "env" in n && (f = n.env.DEBUG), f;
    }
    t.enable(d());
    function p() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(oa, oa.exports)), oa.exports;
}
var sa, Rl;
function Pf() {
  if (Rl) return sa;
  Rl = 1;
  var e = Df()("jsonp");
  sa = r;
  var t = 0;
  function n() {
  }
  function r(o, i, u) {
    typeof i == "function" && (u = i, i = {}), i || (i = {});
    var d = i.prefix || "__jp", p = i.name || d + t++, f = i.param || "callback", g = i.timeout != null ? i.timeout : 6e4, y = encodeURIComponent, x = document.getElementsByTagName("script")[0] || document.head, N, T;
    g && (T = setTimeout(function() {
      j(), u && u(new Error("Timeout"));
    }, g));
    function j() {
      N.parentNode && N.parentNode.removeChild(N), window[p] = n, T && clearTimeout(T);
    }
    function O() {
      window[p] && j();
    }
    return window[p] = function(_) {
      e("jsonp got", _), j(), u && u(null, _);
    }, o += (~o.indexOf("?") ? "&" : "?") + f + "=" + y(p), o = o.replace("?&", "?"), e('jsonp req "%s"', o), N = document.createElement("script"), N.src = o, x.parentNode.insertBefore(N, x), O;
  }
  return sa;
}
var If = Pf();
const Zn = /* @__PURE__ */ ls(If);
var Lf = Object.defineProperty, Mf = Object.defineProperties, $f = Object.getOwnPropertyDescriptors, Xo = Object.getOwnPropertySymbols, bu = Object.prototype.hasOwnProperty, xu = Object.prototype.propertyIsEnumerable, Dl = (e, t, n) => t in e ? Lf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, ae = (e, t) => {
  for (var n in t || (t = {}))
    bu.call(t, n) && Dl(e, n, t[n]);
  if (Xo)
    for (var n of Xo(t))
      xu.call(t, n) && Dl(e, n, t[n]);
  return e;
}, he = (e, t) => Mf(e, $f(t)), ye = (e, t) => {
  var n = {};
  for (var r in e)
    bu.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Xo)
    for (var r of Xo(e))
      t.indexOf(r) < 0 && xu.call(e, r) && (n[r] = e[r]);
  return n;
};
class Uf extends Error {
  constructor(t) {
    super(t), this.name = "AssertionError";
  }
}
function je(e, t) {
  if (!e)
    throw new Uf(t);
}
function ge(e) {
  const t = Object.entries(e).filter(([, n]) => n != null).map(([n, r]) => `${encodeURIComponent(n)}=${encodeURIComponent(String(r))}`);
  return t.length > 0 ? `?${t.join("&")}` : "";
}
const zf = {
  bluesky: "Share on Bluesky",
  email: "Share by email",
  facebook: "Share on Facebook",
  facebookmessenger: "Share in Messenger",
  gab: "Share on Gab",
  hatena: "Share on Hatena",
  instapaper: "Save to Instapaper",
  line: "Share on Line",
  linkedin: "Share on LinkedIn",
  livejournal: "Share on LiveJournal",
  mailru: "Share on Mail.ru",
  ok: "Share on OK",
  pinterest: "Pin on Pinterest",
  pocket: "Save to Pocket",
  reddit: "Share on Reddit",
  telegram: "Share on Telegram",
  threads: "Share on Threads",
  tumblr: "Share on Tumblr",
  twitter: "Share on X",
  viber: "Share on Viber",
  vk: "Share on VK",
  weibo: "Share on Weibo",
  whatsapp: "Share on WhatsApp",
  workplace: "Share on Workplace"
}, Ff = (e) => !!e && (typeof e == "object" || typeof e == "function") && "then" in e && typeof e.then == "function", qf = (e, t) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - e / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - t / 2
}), Hf = (e, t) => ({
  top: (window.screen.height - t) / 2,
  left: (window.screen.width - e) / 2
});
function Bf(e) {
  var t;
  const n = Nc.toArray(e);
  if (n.length !== 1)
    return;
  const [r] = n;
  if (Cc(r))
    return r.props.round ? "50%" : (t = r.props.borderRadius) != null ? t : 0;
}
function wu(e) {
  return Nc.toArray(e).some((t) => typeof t == "string" ? t.trim().length > 0 : typeof t == "number" ? !0 : Cc(t) ? wu(t.props.children) : !1);
}
function Wf(e, t, n) {
  var r = t, { height: o, width: i } = r, u = ye(r, ["height", "width"]);
  const d = ae({
    height: o,
    width: i,
    location: "no",
    toolbar: "no",
    status: "no",
    directories: "no",
    menubar: "no",
    scrollbars: "yes",
    resizable: "no",
    centerscreen: "yes",
    chrome: "yes"
  }, u), p = window.open(
    e,
    "",
    Object.keys(d).map((f) => `${f}=${d[f]}`).join(", ")
  );
  if (n) {
    const f = window.setInterval(() => {
      try {
        (p === null || p.closed) && (window.clearInterval(f), n(p));
      } catch (g) {
        console.error(g);
      }
    }, 1e3);
  }
  return p;
}
function Re(e) {
  var t = e, {
    "aria-label": n,
    "aria-labelledby": r,
    beforeOnClick: o,
    children: i,
    className: u,
    disabled: d,
    disabledStyle: p = { opacity: 0.6 },
    forwardedRef: f,
    htmlTitle: g,
    networkLink: y,
    networkName: x,
    onClick: N,
    onShareWindowClose: T,
    openShareDialogOnClick: j = !0,
    opts: O,
    resetButtonStyle: _ = !0,
    style: k,
    title: M,
    type: D = "button",
    url: v,
    windowHeight: C = 400,
    windowPosition: A = "windowCenter",
    windowWidth: E = 550
  } = t, q = ye(t, [
    "aria-label",
    "aria-labelledby",
    "beforeOnClick",
    "children",
    "className",
    "disabled",
    "disabledStyle",
    "forwardedRef",
    "htmlTitle",
    "networkLink",
    "networkName",
    // deconstructed from ...rest to prevent passing it to the button element
    "onClick",
    "onShareWindowClose",
    "openShareDialogOnClick",
    "opts",
    "resetButtonStyle",
    "style",
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    "title",
    // deconstructed from ...rest to prevent passing it to the button element
    "type",
    "url",
    "windowHeight",
    "windowPosition",
    "windowWidth"
  ]);
  const V = Bf(i), I = !n && !r && !wu(i) ? zf[x] : void 0, B = async (J) => {
    if (d)
      return;
    const xe = y(v, O);
    if (J.preventDefault(), o) {
      const ee = o();
      Ff(ee) && await ee;
    }
    if (j) {
      const ee = ae({
        height: C,
        width: E
      }, A === "windowCenter" ? qf(E, C) : Hf(E, C));
      Wf(xe, ee, T);
    }
    N && N(J, xe);
  }, U = Ae(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!d,
      disabled: !!d
    },
    u
  ), ne = ae(ae(_ ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: V,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, k), d && p);
  return /* @__PURE__ */ w.jsx(
    "button",
    he(ae({}, q), {
      "aria-label": n || I,
      "aria-labelledby": r,
      className: U,
      disabled: d,
      onClick: B,
      ref: f,
      style: ne,
      title: g,
      type: D,
      children: i
    })
  );
}
function Gf(e, { title: t, separator: n }) {
  return je(e, "bluesky.url"), "https://bsky.app/intent/compose" + ge({
    text: t ? t + n + e : e
  });
}
const Vf = Ne(
  (e, t) => {
    var n = e, { separator: r, title: o } = n, i = ye(n, ["separator", "title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, i), {
        forwardedRef: t,
        networkName: "bluesky",
        networkLink: Gf,
        opts: {
          title: o,
          separator: r || " "
        },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Vf.displayName = "BlueskyShareButton";
function Yf(e, { subject: t, body: n, separator: r }) {
  return "mailto:" + ge({ subject: t, body: n ? n + r + e : e });
}
const Kf = Ne(
  (e, t) => {
    var n = e, { body: r, separator: o, subject: i } = n, u = ye(n, ["body", "separator", "subject"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, u), {
        forwardedRef: t,
        networkName: "email",
        networkLink: Yf,
        onClick: (d, p) => {
          window.location.href = p;
        },
        openShareDialogOnClick: !1,
        opts: {
          subject: i,
          body: r,
          separator: o || " "
        }
      })
    );
  }
);
Kf.displayName = "EmailShareButton";
function Xf(e, { appId: t, redirectUri: n, to: r }) {
  return "https://www.facebook.com/dialog/send" + ge({
    link: e,
    redirect_uri: n || e,
    app_id: t,
    to: r
  });
}
const Jf = Ne((e, t) => {
  var n = e, { appId: r, redirectUri: o, to: i } = n, u = ye(n, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ w.jsx(
    Re,
    he(ae({}, u), {
      forwardedRef: t,
      networkName: "facebookmessenger",
      networkLink: Xf,
      opts: {
        appId: r,
        redirectUri: o,
        to: i
      },
      windowHeight: 820,
      windowWidth: 1e3
    })
  );
});
Jf.displayName = "FacebookMessengerShareButton";
function Zf(e, { hashtag: t }) {
  return je(e, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + ge({ u: e, hashtag: t });
}
const Qf = Ne(
  (e, t) => {
    var n = e, { hashtag: r } = n, o = ye(n, ["hashtag"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, o), {
        forwardedRef: t,
        networkName: "facebook",
        networkLink: Zf,
        opts: { hashtag: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Qf.displayName = "FacebookShareButton";
function eg() {
  const e = Zt(!1);
  return Ke(() => (e.current = !0, () => {
    e.current = !1;
  }), []), Pa(() => e.current, []);
}
function tg(e) {
  var t = e, {
    children: n = (x) => x,
    className: r,
    getCount: o,
    url: i
  } = t, u = ye(t, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const d = eg(), [p, f] = Oe(void 0), [g, y] = Oe(!1);
  return Ke(() => {
    y(!0), o(i, (x) => {
      d() && (f(x), y(!1));
    });
  }, [i]), /* @__PURE__ */ w.jsx("span", he(ae({ className: Ae("react-share__ShareCount", r) }, u), { children: !g && p !== void 0 && n(p) }));
}
function Qn(e) {
  const t = (n) => /* @__PURE__ */ w.jsx(tg, ae({ getCount: e }, n));
  return t.displayName = `ShareCount(${e.name})`, t;
}
function ng(e, t) {
  const n = `https://graph.facebook.com/?id=${e}&fields=og_object{engagement}`;
  Zn(n, (r, o) => {
    t(
      !r && o && o.og_object && o.og_object.engagement ? o.og_object.engagement.count : void 0
    );
  });
}
Qn(ng);
function rg(e, { title: t }) {
  return je(e, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${e}&title=${t}`;
}
const og = Ne(
  (e, t) => {
    var n = e, { title: r } = n, o = ye(n, ["title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, o), {
        forwardedRef: t,
        networkName: "hatena",
        networkLink: rg,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
og.displayName = "HatenaShareButton";
function ig(e, t) {
  Zn(
    "https://bookmark.hatenaapis.com/count/entry" + ge({
      url: e
    }),
    (n, r) => {
      t(r ?? void 0);
    }
  );
}
Qn(ig);
function ag(e, { title: t, description: n }) {
  return je(e, "instapaper.url"), "http://www.instapaper.com/hello2" + ge({
    url: e,
    title: t,
    description: n
  });
}
const sg = Ne(
  (e, t) => {
    var n = e, { description: r, title: o } = n, i = ye(n, ["description", "title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, i), {
        forwardedRef: t,
        networkName: "instapaper",
        networkLink: ag,
        opts: {
          title: o,
          description: r
        },
        windowHeight: 500,
        windowPosition: "windowCenter",
        windowWidth: 500
      })
    );
  }
);
sg.displayName = "InstapaperShareButton";
function lg(e, { title: t }) {
  return je(e, "line.url"), "https://social-plugins.line.me/lineit/share" + ge({
    url: e,
    text: t
  });
}
const cg = Ne(
  (e, t) => {
    var n = e, { title: r } = n, o = ye(n, ["title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, o), {
        forwardedRef: t,
        networkName: "line",
        networkLink: lg,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
cg.displayName = "LineShareButton";
function ug(e, { title: t, summary: n, source: r }) {
  return je(e, "linkedin.url"), "https://linkedin.com/shareArticle" + ge({ url: e, mini: "true", title: t, summary: n, source: r });
}
const dg = Ne(
  (e, t) => {
    var n = e, { source: r, summary: o, title: i } = n, u = ye(n, ["source", "summary", "title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, u), {
        forwardedRef: t,
        networkName: "linkedin",
        networkLink: ug,
        opts: { title: i, summary: o, source: r },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
dg.displayName = "LinkedinShareButton";
function pg(e, { title: t, description: n }) {
  return je(e, "livejournal.url"), "https://www.livejournal.com/update.bml" + ge({
    subject: t,
    event: n
  });
}
const mg = Ne(
  (e, t) => {
    var n = e, { description: r, title: o } = n, i = ye(n, ["description", "title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, i), {
        forwardedRef: t,
        networkName: "livejournal",
        networkLink: pg,
        opts: {
          title: o,
          description: r
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
mg.displayName = "LivejournalShareButton";
function fg(e, { title: t, description: n, imageUrl: r }) {
  return je(e, "mailru.url"), "https://connect.mail.ru/share" + ge({
    url: e,
    title: t,
    description: n,
    image_url: r
  });
}
const gg = Ne(
  (e, t) => {
    var n = e, { description: r, imageUrl: o, title: i } = n, u = ye(n, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, u), {
        forwardedRef: t,
        networkName: "mailru",
        networkLink: fg,
        opts: {
          title: i,
          description: r,
          imageUrl: o
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
gg.displayName = "MailruShareButton";
function hg(e, { title: t, description: n, image: r }) {
  return je(e, "ok.url"), "https://connect.ok.ru/offer" + ge({
    url: e,
    title: t,
    description: n,
    imageUrl: r
  });
}
const yg = Ne(
  (e, t) => {
    var n = e, { description: r, image: o, title: i } = n, u = ye(n, ["description", "image", "title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, u), {
        forwardedRef: t,
        networkName: "ok",
        networkLink: hg,
        opts: {
          title: i,
          description: r,
          image: o
        },
        windowHeight: 480,
        windowPosition: "screenCenter",
        windowWidth: 588
      })
    );
  }
);
yg.displayName = "OKShareButton";
function bg(e, t) {
  window.OK || (window.OK = {
    Share: {
      count: function(o, i) {
        var u, d;
        (d = (u = window.OK.callbacks)[o]) == null || d.call(u, i);
      }
    },
    callbacks: []
  });
  const n = "https://connect.ok.ru/dk", r = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(o, i) {
      var u, d;
      const p = o === "" ? 0 : parseInt(o.replace("react-share-", ""), 10);
      (d = (u = window.OK.callbacks)[p]) == null || d.call(u, i === "" ? void 0 : parseInt(i, 10));
    }
  }, window.OK.callbacks.push(t), Zn(
    n + ge({
      "st.cmd": "extLike",
      uid: `react-share-${r}`,
      ref: e
    })
  );
}
Qn(bg);
function xg(e, { media: t, description: n, pinId: r }) {
  return r ? `https://pinterest.com/pin/${r}/repin/x/` : (je(e, "pinterest.url"), je(t, "pinterest.media"), "https://pinterest.com/pin/create/button/" + ge({
    url: e,
    media: t,
    description: n
  }));
}
const wg = Ne(
  (e, t) => {
    var n = e, { description: r, media: o, pinId: i } = n, u = ye(n, ["description", "media", "pinId"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, u), {
        forwardedRef: t,
        networkName: "pinterest",
        networkLink: xg,
        opts: {
          media: o,
          description: r,
          pinId: i
        },
        windowHeight: 730,
        windowWidth: 1e3
      })
    );
  }
);
wg.displayName = "PinterestShareButton";
function vg(e, t) {
  Zn(
    "https://api.pinterest.com/v1/urls/count.json" + ge({
      url: e
    }),
    (n, r) => {
      t(r ? r.count : void 0);
    }
  );
}
Qn(vg);
function Sg(e, { title: t }) {
  return je(e, "pocket.url"), "https://getpocket.com/save" + ge({
    url: e,
    title: t
  });
}
const Tg = Ne(
  (e, t) => {
    var n = e, { title: r } = n, o = ye(n, ["title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, o), {
        forwardedRef: t,
        networkName: "pocket",
        networkLink: Sg,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
Tg.displayName = "PocketShareButton";
function kg(e, { title: t }) {
  return je(e, "reddit.url"), "https://www.reddit.com/submit" + ge({
    url: e,
    title: t
  });
}
const Ag = Ne(
  (e, t) => {
    var n = e, { title: r } = n, o = ye(n, ["title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, o), {
        forwardedRef: t,
        networkName: "reddit",
        networkLink: kg,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Ag.displayName = "RedditShareButton";
function jg(e, { title: t }) {
  return je(e, "gab.url"), "https://gab.com/compose" + ge({
    url: e,
    text: t
  });
}
const Ng = Ne(
  (e, t) => {
    var n = e, { title: r } = n, o = ye(n, ["title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, o), {
        forwardedRef: t,
        networkName: "gab",
        networkLink: jg,
        opts: { title: r },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Ng.displayName = "GabShareButton";
function Cg(e, t) {
  const n = `https://www.reddit.com/api/info.json?limit=1&url=${e}`;
  Zn(n, { param: "jsonp" }, (r, o) => {
    t(
      !r && o && o.data && o.data.children.length > 0 && o.data.children[0].data.score ? o.data.children[0].data.score : void 0
    );
  });
}
Qn(Cg);
function Og(e, { title: t }) {
  return je(e, "telegram.url"), "https://telegram.me/share/url" + ge({
    url: e,
    text: t
  });
}
const _g = Ne(
  (e, t) => {
    var n = e, { title: r } = n, o = ye(n, ["title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, o), {
        forwardedRef: t,
        networkName: "telegram",
        networkLink: Og,
        opts: { title: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
_g.displayName = "TelegramShareButton";
function Eg(e, { title: t }) {
  return je(e, "threads.url"), "https://threads.net/intent/post" + ge({
    url: e,
    text: t
  });
}
const Rg = Ne(
  (e, t) => {
    var n = e, { hashtags: r, related: o, title: i, via: u } = n, d = ye(n, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, d), {
        forwardedRef: t,
        networkName: "threads",
        networkLink: Eg,
        opts: { title: i },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
Rg.displayName = "ThreadsShareButton";
function Dg(e, {
  title: t,
  caption: n,
  tags: r,
  posttype: o
}) {
  return je(e, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + ge({
    canonicalUrl: e,
    title: t,
    caption: n,
    tags: r,
    posttype: o
  });
}
const Pg = Ne(
  (e, t) => {
    var n = e, { caption: r, posttype: o, tags: i, title: u } = n, d = ye(n, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, d), {
        forwardedRef: t,
        networkName: "tumblr",
        networkLink: Dg,
        opts: {
          title: u,
          tags: (i || []).join(","),
          caption: r,
          posttype: o || "link"
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Pg.displayName = "TumblrShareButton";
function Ig(e, t) {
  return Zn(
    "https://api.tumblr.com/v2/share/stats" + ge({
      url: e
    }),
    (n, r) => {
      t(!n && r && r.response ? r.response.note_count : void 0);
    }
  );
}
Qn(Ig);
function Lg(e, {
  title: t,
  via: n,
  hashtags: r = [],
  related: o = []
}) {
  return je(e, "x.url"), je(Array.isArray(r), "x.hashtags is not an array"), je(Array.isArray(o), "x.related is not an array"), "https://twitter.com/intent/tweet" + ge({
    url: e,
    text: t,
    via: n,
    hashtags: r.length > 0 ? r.join(",") : void 0,
    related: o.length > 0 ? o.join(",") : void 0
  });
}
const vu = Ne(
  (e, t) => {
    var n = e, { hashtags: r, related: o, title: i, via: u } = n, d = ye(n, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, d), {
        forwardedRef: t,
        networkName: "twitter",
        networkLink: Lg,
        opts: {
          hashtags: r,
          title: i,
          via: u,
          related: o
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
vu.displayName = "XShareButton";
const Mg = Ne((e, t) => /* @__PURE__ */ w.jsx(vu, he(ae({}, e), { ref: t })));
Mg.displayName = "TwitterShareButton";
function $g(e, { title: t, separator: n }) {
  return je(e, "viber.url"), "viber://forward" + ge({
    text: t ? t + n + e : e
  });
}
const Ug = Ne(
  (e, t) => {
    var n = e, { separator: r, title: o } = n, i = ye(n, ["separator", "title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, i), {
        forwardedRef: t,
        networkName: "viber",
        networkLink: $g,
        opts: {
          title: o,
          separator: r || " "
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Ug.displayName = "ViberShareButton";
function zg(e, { title: t, image: n, noParse: r, noVkLinks: o }) {
  return je(e, "vk.url"), "https://vk.com/share.php" + ge({
    url: e,
    title: t,
    image: n,
    noparse: r ? 1 : 0,
    no_vk_links: o ? 1 : 0
  });
}
const Fg = Ne(
  (e, t) => {
    var n = e, { image: r, noParse: o, noVkLinks: i, title: u } = n, d = ye(n, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, d), {
        forwardedRef: t,
        networkName: "vk",
        networkLink: zg,
        opts: {
          title: u,
          image: r,
          noParse: o,
          noVkLinks: i
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Fg.displayName = "VKShareButton";
function qg(e, t) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (o, i) => {
      var u, d;
      return (d = (u = window.VK.callbacks) == null ? void 0 : u[o]) == null ? void 0 : d.call(u, i);
    }
  }, window.VK.callbacks = [];
  const n = "https://vk.com/share.php", r = window.VK.callbacks.length;
  return window.VK.callbacks.push(t), Zn(
    n + ge({
      act: "count",
      index: r,
      url: e
    })
  );
}
Qn(qg);
function Hg(e, { title: t, image: n }) {
  return je(e, "weibo.url"), "http://service.weibo.com/share/share.php" + ge({
    url: e,
    title: t,
    pic: n
  });
}
const Bg = Ne(
  (e, t) => {
    var n = e, { image: r, title: o } = n, i = ye(n, ["image", "title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, i), {
        forwardedRef: t,
        networkName: "weibo",
        networkLink: Hg,
        opts: {
          title: o,
          image: r
        },
        windowHeight: 550,
        windowPosition: "screenCenter",
        windowWidth: 660
      })
    );
  }
);
Bg.displayName = "WeiboShareButton";
function Wg(e, { title: t, separator: n }) {
  return je(e, "whatsapp.url"), "https://api.whatsapp.com/send" + ge({
    text: t ? t + n + e : e
  });
}
const Gg = Ne(
  (e, t) => {
    var n = e, { separator: r, title: o } = n, i = ye(n, ["separator", "title"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, i), {
        forwardedRef: t,
        networkName: "whatsapp",
        networkLink: Wg,
        opts: {
          title: o,
          separator: r || " "
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Gg.displayName = "WhatsappShareButton";
function Vg(e, { quote: t, hashtag: n }) {
  return je(e, "workplace.url"), "https://work.facebook.com/sharer.php" + ge({
    u: e,
    quote: t,
    hashtag: n
  });
}
const Yg = Ne(
  (e, t) => {
    var n = e, { hashtag: r, quote: o } = n, i = ye(n, ["hashtag", "quote"]);
    return /* @__PURE__ */ w.jsx(
      Re,
      he(ae({}, i), {
        forwardedRef: t,
        networkName: "workplace",
        networkLink: Vg,
        opts: {
          quote: o,
          hashtag: r
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Yg.displayName = "WorkplaceShareButton";
It.div`
  &.news-container h2 {
    font-size: 48px;
  }

  &.event-container h2 {
    font-size: 40px;
  }

  &.news-container img,
  &.event-container img {
    width: 100%;
    max-width: fit-content;
  }

  &.wrapper-container h4 {
    margin-top: 0;
  }

  &.wrapper-container {
    max-width: 1300px;
    margin: 0 auto;
    padding: 0 10%;
  }

  &.event-container.wrapper-container {
    max-width: 1500px;
  }

  &.news-container {
    background: #fff;
  }

  ol.breadcrumb {
    padding: 0;
    margin: 0;
  }

  ol.breadcrumb > li {
    margin-bottom: 0;
  }

  .article-social-media {
    margin-bottom: 24px;
  }

  .react-share__ShareButton {
    margin-right: 12px;
  }

  i.news-date {
    display: inline-block;
    margin-bottom: 24px;
  }

  .highlight-gold {
    box-shadow:
      -0.15em 0 0 #ffc627,
      0.15em 0 0 #ffc627;
    background: #ffc627;
  }

  .author {
    display: inline-block;
    margin-top: 30px;
    margin-left: -7px;
    padding: 0 6px;
    font-size: 16px;
    font-weight: 600;
    line-height: 16px;
  }

  .icon-bg {
    display: inline-block;
    position: relative;
    padding: 1px 3.5px;
    background-color: maroon;
    margin-right: 4px;
    border-radius: 4px;
    color: white;
    font-size: 0.65rem;
  }

  .uds-button {
    margin-top: 17px;
    padding: 0;
  }

  .author-title {
    max-width: 250px;
    margin-top: 10px;
    margin-bottom: 11px;
    font-size: 16px;
  }

  .author-contact {
    margin-top: 4px;
    font-size: 14px;
    font-weight: 500;
  }

  ol.breadcrumb a {
    text-decoration: none;
  }

  i.fa-calendar,
  i.fa-map-marker-alt {
    font-size: 1.17rem;
    margin-right: 8px;
  }

  .event-author {
    font-size: 16px;
    font-weight: 600;
    line-height: 16px;
  }

  .event-author-title {
    margin-top: 4px;
  }

  .event-author-info {
    margin-top: 24px;
  }
`;
It.div`
  border-top: 1px solid black;
  h4 {
    margin-top: 0;
  }
  .react-share__ShareButton {
    margin-right: 24px;
  }
`;
c.oneOf(["event", "news"]), c.string.isRequired, c.string.isRequired, c.string.isRequired, c.string.isRequired, c.string, c.string.isRequired, c.string, c.string, c.arrayOf(
  c.shape({
    title: c.string,
    url: c.string,
    active: c.bool
  })
), c.string, c.string, c.string, c.string, c.string, c.string;
c.oneOf(["white", "gray", "black"]), c.arrayOf(c.string), c.oneOfType([
  c.object,
  c.func,
  c.string
]), c.func, c.string, c.oneOf(["large", "small"]), c.string;
const Kg = {
  name: "onclick",
  event: "link",
  action: "click",
  type: "internal link",
  region: "main content"
}, Su = ({
  label: e = "",
  cardTitle: t = "",
  gaData: n,
  ariaLabel: r,
  color: o = "gray",
  disabled: i,
  element: u = "button",
  innerRef: d,
  href: p,
  onClick: f,
  ...g
}) => {
  const y = Ae("btn", "btn-tag", {
    "btn-tag-alt-white": o === "white",
    "btn-tag-alt-gray": o === "gray",
    "btn-tag-alt-dark": o === "dark",
    disabled: i
  });
  let x = u;
  return p && u === "button" && (x = "a"), /* @__PURE__ */ w.jsx(
    Qt,
    {
      gaData: {
        ...Kg,
        section: t,
        // @deprecated - remove at some point
        ...n,
        text: e
      },
      children: /* @__PURE__ */ w.jsx(
        x,
        {
          type: x === "button" && f ? "button" : void 0,
          ...g,
          className: y,
          href: p,
          ref: d,
          onClick: f,
          "aria-label": r,
          children: e
        }
      )
    }
  );
};
Su.propTypes = {
  /**
    Button tag label
  */
  label: c.string,
  /**
   * @deprecated
   * Card title, use `gaData.section` instead
   */
  cardTitle: c.string,
  /**
   * Google Analytics event data
   */
  gaData: cs,
  /**
    ARIA label for accessibility
  */
  ariaLabel: c.string,
  /**
    Button background color
  */
  color: c.oneOf(["white", "gray", "dark"]),
  /**
    Disable the button?
  */
  disabled: c.bool,
  /**
    Pass in a Component to override default button element.
    For example: react-router Link
  */
  element: c.oneOfType([
    c.func,
    c.string,
    c.shape({ $$typeof: c.symbol, render: c.func }),
    c.arrayOf(
      c.oneOfType([
        c.func,
        c.string,
        c.shape({ $$typeof: c.symbol, render: c.func })
      ])
    )
  ]),
  /**
    Link target url; will cause button to be rendered as `<a>` link
  */
  href: c.string,
  /**
   * ref will only get you a reference to the Button component, use innerRef to
   * get a reference to the DOM element (for things like focus management).
   */
  innerRef: c.oneOfType([
    c.object,
    c.func,
    c.string
  ]),
  /**
    Event handler function for `<button>`
  */
  onClick: c.func
};
const Tu = ({
  src: e,
  alt: t,
  cssClasses: n,
  loading: r = "lazy",
  decoding: o = "async",
  dataTestId: i,
  fetchPriority: u = "auto",
  width: d,
  height: p,
  cardLink: f,
  title: g,
  caption: y,
  captionTitle: x,
  buttons: N,
  border: T,
  dropShadow: j
}) => {
  const O = {
    src: e,
    alt: t,
    loading: r,
    decoding: o,
    fetchpriority: u,
    // React attribute bug workaround
    ...(n == null ? void 0 : n.length) > 0 && { className: kp(n) },
    ...i && { "data-testid": i },
    ...d && { width: d },
    ...p && { height: p }
  }, _ = Ae("uds-img", {
    borderless: !T,
    "uds-img-drop-shadow": j
  }), k = (D) => {
    const v = D ? `${O.className} ${D}` : O.className;
    return f ? /* @__PURE__ */ w.jsxs("a", { href: f, children: [
      /* @__PURE__ */ w.jsx("img", { ...O, className: v }),
      /* @__PURE__ */ w.jsx("span", { className: "visually-hidden", children: g })
    ] }) : /* @__PURE__ */ w.jsx("img", { ...O, className: v });
  }, M = () => /* @__PURE__ */ w.jsx(w.Fragment, { children: N && /* @__PURE__ */ w.jsx("div", { className: "card-buttons", style: { marginTop: y ? 20 : 0 }, children: N.map((D) => /* @__PURE__ */ w.jsx(
    "div",
    {
      className: "card-button",
      "data-testid": "card-button",
      children: /* @__PURE__ */ w.jsx(
        Pt,
        {
          ariaLabel: D.ariaLabel,
          color: D.color,
          icon: D.icon,
          href: D.href,
          label: D.label,
          onClick: D.onClick,
          size: D.size,
          target: D.target,
          cardTitle: g
        }
      )
    },
    `${D.label}-${D.href}`
  )) }) });
  return N || y ? /* @__PURE__ */ w.jsx("div", { className: _, children: /* @__PURE__ */ w.jsxs("figure", { className: "figure uds-figure", children: [
    k(),
    /* @__PURE__ */ w.jsxs("figcaption", { className: "figure-caption uds-figure-caption", children: [
      x && /* @__PURE__ */ w.jsx("h3", { children: x }),
      y && /* @__PURE__ */ w.jsx(
        "span",
        {
          className: "uds-caption-text",
          dangerouslySetInnerHTML: Fn(y)
        }
      ),
      M()
    ] })
  ] }) }) : k(_);
};
Tu.propTypes = {
  /**
   * Image source (We keep the same name as in the whole project)
   */
  src: c.string.isRequired,
  /**
   * Image alt text
   */
  alt: c.string.isRequired,
  /**
   * Array classes for the image
   */
  cssClasses: c.arrayOf(c.string),
  /**
   * Image loading mode
   */
  loading: c.oneOf(["lazy", "eager"]),
  /**
   * Image decoding mode
   */
  decoding: c.oneOf(["sync", "async", "auto"]),
  /**
   * Image fetch priority mode
   */
  fetchPriority: c.oneOf(["auto", "high", "low"]),
  /**
   * Width of the image
   */
  width: c.string,
  /**
   * Height of the image
   */
  height: c.string,
  dataTestId: c.string,
  cardLink: c.string,
  title: c.string,
  caption: c.string,
  captionTitle: c.string,
  border: c.bool,
  dropShadow: c.bool
};
const Xg = It.div`
  &.cards-components a + &.cards-components a {
    margin-left: 5px;
  }
  .card-button {
    column-gap: 1rem;
  }
  .card-button .btn {
    margin: 0;
  }
`, Jg = (e) => /^[A-Z0-9._+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(e), Zg = (e) => !e.startsWith("https://") && !e.startsWith("http://") && Jg(e) ? `mailto:${e}` : e, Pl = {
  name: "onclick",
  event: "link",
  action: "click",
  type: "internal link",
  region: "main content"
}, ku = (e) => e === "event" || e === "news", We = ({
  type: e = "default",
  width: t = "100%",
  horizontal: n = !1,
  image: r,
  imageAltText: o,
  title: i,
  icon: u,
  body: d,
  eventFormat: p = "stack",
  eventLocation: f,
  eventTime: g,
  buttons: y,
  linkLabel: x,
  linkUrl: N,
  tags: T,
  showBorders: j = !0,
  cardLink: O
}) => /* @__PURE__ */ w.jsx(
  Au,
  {
    type: e,
    width: t,
    horizontal: n,
    image: r,
    imageAltText: o,
    title: i,
    icon: u,
    body: d,
    eventFormat: p,
    eventLocation: f,
    eventTime: g,
    buttons: y,
    linkLabel: x,
    linkUrl: N,
    tags: T,
    showBorders: j,
    cardLink: O
  }
);
We.propTypes = {
  /**
   * Type of card
   */
  type: c.oneOf(["default", "degree", "event", "news", "story"]),
  /**
   * Width of card
   */
  width: c.oneOf(["25%", "50%", "75%", "100%"]),
  /**
   * Enable horizontal mode
   */
  horizontal: c.bool,
  /**
   * Card title
   */
  title: c.string.isRequired,
  /**
    React Font Awesome icon prefix and name string to be rendered in button label. Ex: ['fab', 'drupal']
  */
  icon: c.arrayOf(c.string),
  /**
   * Card body content
   */
  body: c.string,
  /**
   * Event info format
   */
  eventFormat: c.oneOf(["stack", "inline"]),
  /**
   * Location
   */
  eventLocation: c.string,
  /**
   * Event start time
   */
  eventTime: c.string,
  /**
   * Card header image
   */
  image: c.string,
  /**
   * Card header image alt text
   */
  imageAltText: c.string,
  /**
   * Buttons
   */
  buttons: c.arrayOf(
    c.shape({
      ariaLabel: c.string,
      color: c.oneOf(["gold", "maroon", "gray", "dark"]),
      icon: c.arrayOf(c.string),
      href: c.string,
      label: c.string,
      onClick: c.func,
      size: c.oneOf(["default", "small", "xsmall"]),
      target: c.oneOf(["_blank", "_self", "_top", "_parent"])
    })
  ),
  linkLabel: c.string,
  linkUrl: c.string,
  /**
   * Tags
   */
  tags: c.arrayOf(
    c.shape({
      ariaLabel: c.string,
      color: c.oneOf(["white", "gray", "dark"]),
      href: c.string,
      label: c.string,
      onClick: c.func
    })
  ),
  /**
   * Remove card borders
   */
  showBorders: c.bool,
  /**
   * Card link
   */
  cardLink: c.string
};
const Au = ({
  type: e = "default",
  width: t = "100%",
  horizontal: n = !1,
  image: r = "",
  imageAltText: o = "",
  title: i,
  icon: u = void 0,
  body: d = "",
  eventFormat: p = "stack",
  eventLocation: f = "",
  eventTime: g = "",
  buttons: y = void 0,
  linkLabel: x = void 0,
  linkUrl: N = void 0,
  tags: T = void 0,
  showBorders: j = !0,
  cardLink: O
}) => {
  const _ = Ae("card", "cards-components", {
    "card-degree": e === "degree",
    "card-event": e === "event",
    "card-story": e === "story",
    "card-news": e === "news",
    [`w-${t.replace("%", "")}`]: t !== "100%",
    "card-horizontal": n,
    borderless: !j
  }), k = typeof r == "string" && r.length > 0, M = !ku(e);
  return /* @__PURE__ */ w.jsxs(Xg, { className: _, "data-testid": "card-container", children: [
    k && /* @__PURE__ */ w.jsx(
      Tu,
      {
        src: r,
        alt: o,
        dataTestId: "card-image",
        cssClasses: ["card-img-top"],
        title: i,
        cardLink: M ? O : void 0
      }
    ),
    !r && u && /* @__PURE__ */ w.jsx(
      "i",
      {
        className: `${u == null ? void 0 : u[0]} fa-${u == null ? void 0 : u[1]} fa-2x card-icon-top`,
        "data-testid": "card-icon"
      }
    ),
    /* @__PURE__ */ w.jsx("div", { className: n ? "card-content-wrapper" : void 0, children: /* @__PURE__ */ w.jsx(
      ju,
      {
        type: e,
        body: d,
        eventFormat: p,
        eventLocation: f,
        eventTime: g,
        title: i,
        buttons: y,
        linkLabel: x,
        linkUrl: N,
        tags: T,
        cardLink: O
      }
    ) })
  ] });
};
Au.propTypes = {
  type: c.oneOf(["default", "degree", "event", "news", "story"]),
  width: c.oneOf(["25%", "50%", "75%", "100%"]),
  horizontal: c.bool,
  title: c.string.isRequired,
  icon: c.arrayOf(c.string),
  // React Font Awesome icon prefix and name string to be rendered in button label. Ex: ['fab', 'drupal']
  body: c.string,
  eventFormat: c.oneOf(["stack", "inline"]),
  eventLocation: c.string,
  eventTime: c.string,
  image: c.string,
  imageAltText: c.string,
  buttons: c.arrayOf(
    c.shape({
      ariaLabel: c.string,
      color: c.oneOf(["gold", "maroon", "gray", "dark"]),
      icon: c.arrayOf(c.string),
      href: c.string,
      label: c.string,
      onClick: c.func,
      size: c.oneOf(["default", "small", "xsmall"]),
      target: c.oneOf(["_blank", "_self", "_top", "_parent"])
    })
  ),
  linkLabel: c.string,
  linkUrl: c.string,
  tags: c.arrayOf(
    c.shape({
      ariaLabel: c.string,
      color: c.oneOf(["white", "gray", "dark"]),
      href: c.string,
      label: c.string,
      onClick: c.func
    })
  ),
  showBorders: c.bool,
  cardLink: c.string
};
const ju = ({
  type: e = "default",
  body: t = "",
  eventFormat: n = "stack",
  eventLocation: r = "",
  eventTime: o = "",
  title: i,
  buttons: u = void 0,
  linkLabel: d = void 0,
  linkUrl: p = void 0,
  tags: f = void 0,
  cardLink: g
}) => {
  const y = ku(e), x = g && !y, N = y && g, T = e === "event" && (o || r);
  return /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
    i && /* @__PURE__ */ w.jsx("div", { className: "card-header", "data-testid": "card-title", children: /* @__PURE__ */ w.jsx("h3", { className: "card-title", children: x ? /* @__PURE__ */ w.jsx("a", { href: g, children: i }) : i }) }),
    t && /* @__PURE__ */ w.jsx("div", { className: "card-body", "data-testid": "card-body", children: /* @__PURE__ */ w.jsx("div", { dangerouslySetInnerHTML: Fn(t) }) }),
    T && /* @__PURE__ */ w.jsx(
      Nu,
      {
        eventFormat: n,
        eventTime: o,
        eventLocation: r
      }
    ),
    N ? /* @__PURE__ */ w.jsx("div", { className: "card-link", "data-testid": "card-link", children: /* @__PURE__ */ w.jsx(
      Qt,
      {
        gaData: {
          ...Pl,
          text: i
        },
        children: /* @__PURE__ */ w.jsx("a", { href: g, className: "card-arrow-link", "aria-label": i, children: /* @__PURE__ */ w.jsx("i", { className: "fas fa-arrow-right", "aria-hidden": "true" }) })
      }
    ) }) : /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
      !i && !t && !T && /* @__PURE__ */ w.jsx("br", {}),
      u && /* @__PURE__ */ w.jsx("div", { className: "card-buttons", children: u.map((j) => /* @__PURE__ */ w.jsx(
        "div",
        {
          className: "card-button",
          "data-testid": "card-button",
          children: /* @__PURE__ */ w.jsx(
            Pt,
            {
              ariaLabel: j.ariaLabel,
              color: j.color,
              icon: j.icon,
              href: j.href,
              label: j.label,
              onClick: j.onClick,
              size: j.size,
              target: j.target,
              cardTitle: i
            }
          )
        },
        `${j.label}-${j.href}`
      )) }),
      p && d && /* @__PURE__ */ w.jsx("div", { className: "card-link", "data-testid": "card-link", children: /* @__PURE__ */ w.jsx(
        Qt,
        {
          gaData: {
            ...Pl,
            section: i,
            text: d
          },
          children: /* @__PURE__ */ w.jsx("a", { href: Zg(p), children: d })
        }
      ) })
    ] }),
    f && /* @__PURE__ */ w.jsx("div", { className: "card-tags", "data-testid": "card-tags", children: f.map((j) => (
      // @ts-ignore
      /* @__PURE__ */ w.jsx(
        Su,
        {
          ariaLabel: j.ariaLabel,
          color: j.color,
          href: j.href,
          label: j.label,
          onClick: j.onClick,
          cardTitle: i
        },
        `${j.label}-${j.href}`
      )
    )) })
  ] });
};
ju.propTypes = {
  type: c.oneOf(["default", "degree", "event", "news", "story"]),
  body: c.string,
  eventFormat: c.oneOf(["stack", "inline"]),
  eventLocation: c.string,
  eventTime: c.string,
  title: c.string.isRequired,
  buttons: c.arrayOf(
    c.shape({
      ariaLabel: c.string,
      color: c.oneOf(["gold", "maroon", "gray", "dark"]),
      icon: c.arrayOf(c.string),
      href: c.string,
      label: c.string,
      onClick: c.func,
      size: c.oneOf(["default", "small", "xsmall"]),
      target: c.oneOf(["_blank", "_self", "_top", "_parent"])
    })
  ),
  linkLabel: c.string,
  linkUrl: c.string,
  tags: c.arrayOf(
    c.shape({
      ariaLabel: c.string,
      color: c.oneOf(["white", "gray", "dark"]),
      href: c.string,
      label: c.string,
      onClick: c.func
    })
  ),
  cardLink: c.string
};
const Nu = ({
  eventFormat: e = "stack",
  eventLocation: t = "",
  eventTime: n = ""
}) => e === "inline" ? /* @__PURE__ */ w.jsxs("div", { className: "card-event-details", children: [
  n && /* @__PURE__ */ w.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ w.jsx("div", { children: /* @__PURE__ */ w.jsx("i", { className: "far fa-calendar" }) }),
    /* @__PURE__ */ w.jsx("div", { dangerouslySetInnerHTML: Fn(n) })
  ] }),
  t && /* @__PURE__ */ w.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ w.jsx("div", { children: /* @__PURE__ */ w.jsx("i", { className: "fas fa-map-marker-alt" }) }),
    /* @__PURE__ */ w.jsx(
      "div",
      {
        dangerouslySetInnerHTML: Fn(t)
      }
    )
  ] })
] }) : /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
  n && /* @__PURE__ */ w.jsx("div", { className: "card-event-details", children: /* @__PURE__ */ w.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ w.jsx("div", { children: /* @__PURE__ */ w.jsx("i", { className: "far fa-calendar" }) }),
    /* @__PURE__ */ w.jsx("div", { dangerouslySetInnerHTML: Fn(n) })
  ] }) }),
  t && /* @__PURE__ */ w.jsx("div", { className: "card-event-details", children: /* @__PURE__ */ w.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ w.jsx("div", { children: /* @__PURE__ */ w.jsx("i", { className: "fas fa-map-marker-alt" }) }),
    /* @__PURE__ */ w.jsx("span", { children: /* @__PURE__ */ w.jsx(
      "div",
      {
        dangerouslySetInnerHTML: Fn(t)
      }
    ) })
  ] }) })
] });
Nu.propTypes = {
  eventFormat: c.oneOf(["stack", "inline"]),
  eventLocation: c.string,
  eventTime: c.string
};
c.oneOf(["small", "large"]), c.string.isRequired, c.string.isRequired, c.string;
c.oneOf(["small", "large"]).isRequired, c.string.isRequired, c.string.isRequired, c.string.isRequired, c.string.isRequired, c.string, c.string;
c.arrayOf(c.object).isRequired, c.oneOf(["card", "ranking", "image"]), c.oneOf([1, 2, 3, 4, "1", "2", "3", "4"]);
c.string.isRequired, c.oneOfType([
  c.string,
  c.arrayOf(c.string)
]), c.node.isRequired, c.string, c.string, c.shape({
  label: c.string.isRequired,
  href: c.string.isRequired,
  color: c.string
});
It.div`
  display: inline-block;
  position: relative;
  width: 80px;
  height: 80px;
  div {
    box-sizing: border-box;
    display: block;
    position: absolute;
    width: 30px;
    height: 30px;
    margin: 3px;
    border: 3px solid #1b1b1b;
    border-radius: 50%;
    animation: lds-ring 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
    border-color: #1b1b1b transparent transparent transparent;
  }
  div:nth-child(1) {
    animation-delay: -0.45s;
  }
  div:nth-child(2) {
    animation-delay: -0.3s;
  }
  div:nth-child(3) {
    animation-delay: -0.15s;
  }
  @keyframes lds-ring {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;
It.section``;
jc(null);
c.element, c.element, c.number, c.func, c.func, c.string;
const Qg = c.shape({
  color: c.oneOf(["white", "dark"]),
  text: c.string
}), eh = c.shape({
  color: c.oneOf(["gold", "maroon", "gray", "dark"]),
  text: c.string
});
c.shape({
  color: c.oneOf(["gold", "maroon", "gray", "dark"]),
  text: c.string,
  size: c.string
});
const th = c.shape({
  url: c.string,
  filters: c.string
});
c.shape({
  header: Qg,
  ctaButton: eh,
  dataSource: th,
  maxItems: c.number
});
It.div`
  @media screen and (min-width: 768px) {
    & {
      display: inline-flex;
      justify-content: flex-end;
    }
  }
`;
c.element;
const nh = It.img`
  width: 100%;
`;
function rh({ image: e, title: t, contents: n }) {
  return console.log({ image: e, title: t, contents: n }), /* @__PURE__ */ w.jsx("div", { children: "TODO: to be implemented" });
}
function oh({
  image: e,
  subTitle: t,
  title: n,
  contents: r,
  contentsColor: o
}) {
  const i = {
    small: "uds-hero-sm",
    medium: "uds-hero-md",
    large: "uds-hero-lg",
    undefined: ""
  }, u = {
    gold: "highlight-gold",
    black: "highlight-black",
    white: "highlight-white",
    none: "text-white",
    undefined: ""
  }, d = {
    black: "text-dark",
    white: "text-white",
    undefined: ""
  };
  return /* @__PURE__ */ w.jsxs(
    "div",
    {
      className: Ae("uds-hero", {
        [i[e == null ? void 0 : e.size]]: e == null ? void 0 : e.size
      }),
      children: [
        /* @__PURE__ */ w.jsx("div", { className: "hero-overlay" }),
        /* @__PURE__ */ w.jsx(
          nh,
          {
            className: "hero",
            src: e == null ? void 0 : e.url,
            alt: e == null ? void 0 : e.altText,
            "data-testid": "hero-image"
          }
        ),
        t && /* @__PURE__ */ w.jsx("div", { role: "doc-subtitle", "data-testid": "hero-subtitle", children: /* @__PURE__ */ w.jsx(
          "span",
          {
            className: Ae({
              [d[t.color ? t.color : "undefined"]]: t.color,
              [u[t.highlightColor ? t.highlightColor : "undefined"]]: t.highlightColor
            }),
            children: t.text
          }
        ) }),
        n && /* @__PURE__ */ w.jsx("h1", { style: { maxWidth: n.maxWidth || "" }, "data-testid": "hero-title", children: /* @__PURE__ */ w.jsx(
          "span",
          {
            className: Ae({
              [d[n.color]]: n.color,
              [u[n.highlightColor]]: n.highlightColor
            }),
            children: n.text
          }
        ) }),
        r && /* @__PURE__ */ w.jsx(
          "div",
          {
            "data-testid": "hero-content",
            className: Ae("content", {
              [d[o]]: o
            }),
            children: r.map((p, f) => /* @__PURE__ */ w.jsx("p", { children: p.text }, `content-${f}`))
          }
        )
      ]
    }
  );
}
const yo = (e) => {
  const t = e.type || "heading-hero";
  return {
    "heading-hero": () => oh(e),
    "story-hero": () => rh(e),
    undefined: () => (console.error(
      `the type '${t}' is not supported by the 'Hero' component.`
    ), null)
  }[t]();
};
yo.propTypes = {
  type: c.oneOf(["heading-hero", "story-hero"]),
  image: cm,
  title: Xi,
  subTitle: Xi,
  contents: c.arrayOf(Xi),
  contentsColor: c.string
};
const Ct = ({
  dataId: e,
  isClickeable: t = !1,
  disabled: n = !1,
  pageLinkIcon: r = !1,
  selectedPage: o = !1,
  onClick: i = () => {
  },
  ellipses: u,
  ariaLabel: d,
  children: p,
  ariaDisabled: f
}) => /* @__PURE__ */ w.jsx(
  "li",
  {
    className: Ae("page-item", {
      disabled: n,
      active: o,
      elipses: u
    }),
    children: t ? /* @__PURE__ */ w.jsxs(
      "button",
      {
        type: "button",
        "aria-label": d,
        className: Ae("page-link", {
          "page-link-icon": r
        }),
        onClick: i,
        "data-testid": e ? `pagination-${e}` : "page-link",
        "data-id": e,
        "aria-current": o ? "page" : null,
        "aria-disabled": f,
        children: [
          p,
          o && /* @__PURE__ */ w.jsx("span", { className: "visually-hidden", children: "(current)" })
        ]
      }
    ) : /* @__PURE__ */ w.jsx("span", { className: "page-link", "data-testid": "page-link", children: p })
  }
);
Ct.propTypes = {
  isClickeable: c.bool,
  disabled: c.bool,
  pageLinkIcon: c.bool,
  selectedPage: c.bool,
  dataId: c.string,
  onClick: c.func,
  children: c.node,
  ellipses: c.bool,
  ariaLabel: c.string,
  ariaDisabled: c.bool
};
const ih = {
  event: "select",
  action: "click",
  name: "onclick",
  type: "pagination",
  region: "main content"
}, Cu = ({
  type: e,
  background: t,
  currentPage: n = 1,
  totalPages: r = 10,
  onChange: o
}) => {
  const [i, u] = Oe(null);
  Ke(() => {
    u(n);
  }, [n]);
  const d = (g) => {
    Uc({ ...ih, text: `page ${g}` });
  }, p = (g, y) => {
    const x = {
      first: 1,
      prev: i === 1 ? 1 : i - 1,
      next: i === r ? r : i + 1,
      last: r
    }[y] ?? y;
    u(x), d(x), o == null || o(g, x);
  }, f = () => {
    if (r < 5)
      return /* @__PURE__ */ w.jsx(w.Fragment, { children: Array.from({ length: r }, (O, _) => {
        const k = _ + 1;
        return /* @__PURE__ */ w.jsx(
          Ct,
          {
            ariaLabel: `Page ${k} of ${r}`,
            isClickeable: !0,
            selectedPage: i === k,
            onClick: (M) => p(M, k),
            children: k
          },
          k
        );
      }) });
    const g = 2, y = Ws(
      i === r - 1,
      1,
      i === r ? 2 : 1
    ), x = Ws(
      i === 1,
      2,
      1
    ), N = ll(
      i - y,
      i,
      r
    ), T = ll(
      i,
      i + 1 + x,
      r
    ), j = [...N, ...T];
    return /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
      j[0] !== 1 && /* @__PURE__ */ w.jsx(
        Ct,
        {
          ariaLabel: `Page 1 of ${r}`,
          isClickeable: !0,
          selectedPage: i === 1,
          onClick: (O) => p(O, "first"),
          children: "1"
        }
      ),
      i > r - g && /* @__PURE__ */ w.jsx(
        Ct,
        {
          isClickeable: !0,
          ariaLabel: `Page 2 of ${r}`,
          selectedPage: i === 2,
          onClick: (O) => p(O, 2),
          children: "2"
        }
      ),
      j[0] > 2 && /* @__PURE__ */ w.jsx(Ct, { ellipses: !0, children: "..." }),
      j.map((O) => /* @__PURE__ */ w.jsx(
        Ct,
        {
          ariaLabel: `Page ${O} of ${r}`,
          isClickeable: !0,
          selectedPage: i === O,
          onClick: (_) => p(_, O),
          children: O
        },
        O
      )),
      j[j.length - 1] < r - 1 && /* @__PURE__ */ w.jsx(Ct, { ellipses: !0, children: "..." }),
      i < g + 1 && /* @__PURE__ */ w.jsx(
        Ct,
        {
          isClickeable: !0,
          ariaLabel: `Page ${r - 1} of ${r}`,
          selectedPage: i === r - 1,
          onClick: (O) => p(O, r - 1),
          children: r - 1
        }
      ),
      j[j.length - 1] !== r && /* @__PURE__ */ w.jsx(
        Ct,
        {
          isClickeable: !0,
          ariaLabel: `Page ${r} of ${r}`,
          selectedPage: i === r,
          onClick: (O) => p(O, "last"),
          children: r
        }
      )
    ] });
  };
  return /* @__PURE__ */ w.jsx("nav", { "aria-label": "Pagination", "data-testid": "pagination", children: /* @__PURE__ */ w.jsxs(
    "ul",
    {
      className: Ae(
        "pagination",
        "justify-content-center",
        "pt-2",
        "pb-2",
        {
          border: e === "bordered",
          "uds-bg-gray1": t === "gray1",
          "uds-bg-gray": t === "gray2",
          "uds-bg-dark": t === "gray7"
        }
      ),
      children: [
        /* @__PURE__ */ w.jsx(
          Ct,
          {
            dataId: "prev",
            isClickeable: !0,
            disabled: i === 1,
            pageLinkIcon: !0,
            onClick: (g) => p(g, "prev"),
            ariaDisabled: i === 1,
            ariaLabel: "Previous Page"
          }
        ),
        f(),
        /* @__PURE__ */ w.jsx(
          Ct,
          {
            dataId: "next",
            isClickeable: !0,
            ariaDisabled: i === r,
            disabled: i === r,
            pageLinkIcon: !0,
            onClick: (g) => p(g, "next"),
            ariaLabel: "Next Page"
          }
        )
      ]
    }
  ) });
};
Cu.propTypes = {
  /**
   * Type of pagination
   */
  type: c.oneOf(["default", "bordered"]).isRequired,
  /**
   * Background of pagination
   */
  background: c.oneOf(["white", "gray1", "gray2", "gray7"]).isRequired,
  /**
   * Current page
   */
  currentPage: c.number,
  /**
   * Total number of pages
   */
  totalPages: c.number,
  /**
   * Callback fired when the page is changed
   */
  onChange: c.func.isRequired
};
It.div`
  button {
    padding: 16px 0;
    border: none;
    outline: none;
  }

  .scroll-control-prev,
  .scroll-control-next {
    outline: none;
    border: none;
    width: 80px;
    position: absolute;
    height: 100%;
    top: 0;
  }

  .scroll-control-prev {
    background: linear-gradient(
      90deg,
      rgba(25, 25, 25, 0.25) 0%,
      rgba(25, 25, 25, 0) 100%
    );
    left: 0;
  }

  .scroll-control-next {
    right: 0;
    background: linear-gradient(
      90deg,
      rgba(25, 25, 25, 0) 0%,
      rgba(25, 25, 25, 0.25) 100%
    );

    .carousel-control-next-icon {
      margin: 0 12px 0 42px;
    }
  }

  .scroll-control-prev .carousel-control-prev-icon,
  .scroll-control-next .carousel-control-next-icon {
    background-size: 60% 60%;
    display: block;
    opacity: 1;
    padding: 12px;
    position: relative;
    top: 50%;
    left: 0;
    transform: translate(0, -50%);
    background-color: #fafafa; // $asu-gray-7
    border: solid 1px #d0d0d0; // $asu-gray-5
    border-radius: 100%;
    color: #000;
  }

  .carousel-control-next-icon {
    background-image: url("data:image/svg+xml; utf8, <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512' data-fa-i2svg=''><path fill='currentColor' d='M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z'></path></svg>");
    background-position: 80% 50%;
  }

  .carousel-control-prev-icon {
    background-image: url("data:image/svg+xml; utf8, <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512' data-fa-i2svg=''><path fill='currentColor' d='M34.52 239.03L228.87 44.69c9.37-9.37 24.57-9.37 33.94 0l22.67 22.67c9.36 9.36 9.37 24.52.04 33.9L131.49 256l154.02 154.75c9.34 9.38 9.32 24.54-.04 33.9l-22.67 22.67c-9.37 9.37-24.57 9.37-33.94 0L34.52 272.97c-9.37-9.37-9.37-24.57 0-33.94z'></path></svg>");
    background-position: 60% 50%;
  }

  @media screen and (max-width: 768px) {
    // $uds-breakpoint-md
    .scroll-control-prev,
    .scroll-control-next {
      width: 48px;
    }

    .scroll-control-next .carousel-control-next-icon,
    .scroll-control-prev .carousel-control-prev-icon {
      margin: 0px 12px 0px 8px;
    }

    .scroll-control-prev .carousel-control-prev-icon {
      margin-left: 0px;
    }
  }
`;
c.object, c.bool, c.bool, c.func.isRequired;
const ah = te.forwardRef(({
  overflowTabs: e,
  idToChild: t,
  activeTabID: n,
  selectTab: r,
  gaData: o,
  openRight: i = !1
}, u) => {
  const [d, p] = Oe(!1), f = Zt(null), g = Zt(null), y = Zt([]), x = Array.isArray(e) ? e : [], N = ss(), T = x.includes(n ?? ""), j = x.map((C) => {
    const A = t == null ? void 0 : t[C];
    return A ? {
      id: C,
      title: A.props.title,
      icon: A.props.icon ?? null
    } : { id: C, title: C, icon: null };
  }), O = Pa((C = !0) => {
    var A;
    p(!1), C && ((A = g.current) == null || A.focus());
  }, []), _ = (C) => {
    C.preventDefault(), p((A) => !A);
  };
  Ke(() => {
    function C(A) {
      var E;
      (E = f.current) != null && E.contains(A.target) || p(!1);
    }
    return document.addEventListener("mousedown", C), () => document.removeEventListener("mousedown", C);
  }, []);
  const k = Pa(
    (C, A) => {
      var E, q;
      switch (C.key) {
        case "ArrowDown": {
          C.preventDefault();
          const V = y.current[A + 1] ?? y.current[0];
          V == null || V.focus();
          break;
        }
        case "ArrowUp": {
          C.preventDefault();
          const V = y.current[A - 1] ?? y.current[j.length - 1];
          V == null || V.focus();
          break;
        }
        case "Home":
          C.preventDefault(), (E = y.current[0]) == null || E.focus();
          break;
        case "End":
          C.preventDefault(), (q = y.current[j.length - 1]) == null || q.focus();
          break;
        case "Escape":
          C.preventDefault(), O();
          break;
        case "Tab":
          p(!1);
          break;
      }
    },
    [j.length, O]
  ), M = (C, A, E) => {
    C.preventDefault(), O(!1), r == null || r(C, A, E);
  }, D = j.length === 0, v = (C) => {
    f.current = C, typeof u == "function" ? u(C) : u && (u.current = C);
  };
  return /* @__PURE__ */ w.jsxs(
    "div",
    {
      ref: v,
      className: `uds-more-dropdown${i ? " dropdown-open-right" : ""}${D ? " uds-more-dropdown-hidden" : ""}`,
      "aria-hidden": D || void 0,
      children: [
        /* @__PURE__ */ w.jsx(Qt, { gaData: o ?? {}, children: /* @__PURE__ */ w.jsxs(
          "button",
          {
            ref: g,
            type: "button",
            onClick: _,
            onKeyDown: (C) => {
              var A, E;
              C.key === "Enter" || C.key === " " ? (C.preventDefault(), d ? O() : (p(!0), requestAnimationFrame(() => {
                var q;
                return (q = y.current[0]) == null ? void 0 : q.focus();
              }))) : d && C.key === "ArrowDown" ? (C.preventDefault(), (A = y.current[0]) == null || A.focus()) : d && C.key === "ArrowUp" ? (C.preventDefault(), (E = y.current[j.length - 1]) == null || E.focus()) : d && C.key === "Escape" && (C.preventDefault(), O());
            },
            "aria-haspopup": "true",
            "aria-expanded": d,
            "aria-controls": N,
            "aria-label": `More, ${j.length} additional tab${j.length !== 1 ? "s" : ""}`,
            className: `uds-tab more-dropdown-button${T ? " active" : ""}`,
            children: [
              /* @__PURE__ */ w.jsxs("span", { className: "more-dropdown-button-inner", children: [
                /* @__PURE__ */ w.jsx("span", { "aria-hidden": "true", children: "More" }),
                /* @__PURE__ */ w.jsx(
                  "i",
                  {
                    "aria-hidden": "true",
                    className: "fas fa-chevron-down more-dropdown-icon"
                  }
                )
              ] }),
              /* @__PURE__ */ w.jsx("span", { className: "more-dropdown-button-indicator", "aria-hidden": "true" })
            ]
          }
        ) }),
        /* @__PURE__ */ w.jsx(
          "ul",
          {
            id: N,
            role: "menu",
            "aria-label": "More tabs",
            "aria-hidden": !d,
            className: `more-dropdown-menu uds-more-dropdown-list${d ? " open" : ""}`,
            children: j.map((C, A) => {
              const E = C.id === n;
              return /* @__PURE__ */ w.jsx("li", { role: "none", children: /* @__PURE__ */ w.jsxs(
                "button",
                {
                  ref: (q) => {
                    q && (y.current[A] = q);
                  },
                  type: "button",
                  role: "menuitem",
                  tabIndex: -1,
                  onClick: (q) => M(q, C.id, C.title),
                  onKeyDown: (q) => k(q, A),
                  className: "more-dropdown-item",
                  "aria-current": E || void 0,
                  children: [
                    C.icon && /* @__PURE__ */ w.jsx(
                      "i",
                      {
                        "aria-hidden": "true",
                        className: `${C.icon[0]} fa-${C.icon[1]} me-1`
                      }
                    ),
                    C.title
                  ]
                }
              ) }, C.id);
            })
          }
        )
      ]
    }
  );
});
ah.displayName = "MoreDropdown";
c.shape({
  title: c.string,
  content: c.string,
  cite: c.shape({
    name: c.string,
    description: c.string
  })
}).isRequired, c.string, c.string, c.shape({
  containerCssClass: c.arrayOf(c.string),
  titleCssClass: c.arrayOf(c.string),
  contentCssClass: c.arrayOf(c.string)
});
const sh = {
  name: "onclick",
  event: "link",
  action: "click",
  type: "internal link",
  region: "main content",
  text: "play button"
}, lh = ({
  url: e = "",
  vttUrl: t,
  caption: n,
  title: r = "",
  className: o,
  controls: i = !0
}) => {
  const u = Zt(null);
  return /* @__PURE__ */ w.jsxs(
    "div",
    {
      className: Ae(`uds-video-container ${o}`, {
        "uds-video-with-caption": n
      }),
      children: [
        /* @__PURE__ */ w.jsx("div", { className: "uds-video-player", children: /* @__PURE__ */ w.jsx(Qt, { gaData: { ...sh, section: r }, children: /* @__PURE__ */ w.jsxs(
          "video",
          {
            ref: u,
            title: r,
            playsInline: !0,
            controls: i || !0,
            children: [
              /* @__PURE__ */ w.jsx("source", { src: e }),
              /* @__PURE__ */ w.jsx(
                "track",
                {
                  src: t,
                  kind: "captions",
                  srcLang: "en",
                  label: "english_captions"
                }
              )
            ]
          }
        ) }) }),
        n && /* @__PURE__ */ w.jsx("figure", { "data-testid": "video-caption", children: /* @__PURE__ */ w.jsx("figcaption", { children: n }) })
      ]
    }
  );
}, ch = ({ title: e = "", caption: t, url: n = "", className: r }) => /* @__PURE__ */ w.jsxs(
  "div",
  {
    className: Ae(`uds-video-container ${r}`, {
      "uds-video-with-caption": t
    }),
    children: [
      /* @__PURE__ */ w.jsx("div", { className: "uds-video-player youtube-video", children: /* @__PURE__ */ w.jsx("iframe", { title: e, src: n }) }),
      t && /* @__PURE__ */ w.jsx("figure", { "data-testid": "video-caption", children: /* @__PURE__ */ w.jsx("figcaption", { children: t }) })
    ]
  }
), hs = (e) => {
  const {
    type: t = "video",
    url: n = "",
    vttUrl: r,
    title: o = "",
    caption: i,
    className: u,
    controls: d = !0
  } = e;
  return t === "youtube" ? ch({ url: n, title: o, caption: i, className: u }) : lh({
    url: n,
    vttUrl: r,
    title: o,
    caption: i,
    className: u,
    controls: d
  });
};
hs.propTypes = {
  type: c.oneOf(["video", "youtube"]),
  url: c.string,
  vttUrl: c.string,
  title: c.string,
  className: c.string,
  caption: c.string,
  controls: c.bool
};
c.oneOfType([
  c.element,
  c.arrayOf(c.element)
]).isRequired;
c.number.isRequired;
c.arrayOf(c.string).isRequired, c.func;
c.func;
c.func;
c.arrayOf(c.element);
c.element, c.func;
c.arrayOf(c.object);
var uh = !1;
try {
  var Il = Object.defineProperty({}, "passive", {
    get: function() {
      uh = !0;
    }
  });
  window.addEventListener("testPassive", null, Il), window.removeEventListener("testPassive", null, Il);
} catch {
}
c.number, c.string, c.string, c.arrayOf(c.object).isRequired, c.string, c.func, c.string, c.string, c.func, c.bool, c.bool, c.bool, c.bool, c.bool, c.string, c.bool, c.bool, c.bool;
c.string.isRequired, c.arrayOf(
  c.shape({
    title: c.string.isRequired,
    content: c.string,
    eventLocation: c.string,
    eventTime: c.string,
    image: c.string,
    imageAltText: c.string,
    buttons: We.propTypes.buttons,
    linkLabel: c.string,
    linkUrl: c.string,
    tags: We.propTypes.tags
  })
).isRequired, We.propTypes.type, We.propTypes.eventFormat, We.propTypes.horizontal, c.string, c.string, c.bool, c.string;
c.number.isRequired, c.arrayOf(c.object).isRequired, c.string, c.string, c.bool, c.string;
const Jo = {
  imageItems: c.arrayOf(
    c.shape({
      id: c.number,
      imageSource: c.string,
      thumbnailSource: c.string,
      imageAltText: c.string,
      content: c.oneOfType([c.string, c.element])
    })
  ),
  hasContent: c.bool
};
c.string, Jo.imageItems, Jo.hasContent;
Jo.imageItems.isRequired, Jo.hasContent, c.string, c.string, c.bool;
c.arrayOf(
  c.shape({
    title: c.string,
    content: c.string,
    cite: c.shape({
      name: c.string,
      description: c.string
    })
  })
).isRequired, c.shape({
  containerCssClass: c.arrayOf(c.string),
  titleCssClass: c.arrayOf(c.string),
  contentCssClass: c.arrayOf(c.string)
}), c.string, c.string, c.bool, c.bool, c.bool;
(function() {
  var e = `@charset "UTF-8";.glide{position:relative;width:100%;box-sizing:border-box}.glide *{box-sizing:inherit}.glide__track{overflow:hidden}.glide__slides{position:relative;width:100%;list-style:none;backface-visibility:hidden;transform-style:preserve-3d;touch-action:pan-Y;overflow:hidden;margin:0;padding:0;white-space:nowrap;display:flex;flex-wrap:nowrap;will-change:transform}.glide__slides--dragging{-webkit-user-select:none;user-select:none}.glide__slide{width:100%;height:100%;flex-shrink:0;white-space:normal;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}.glide__slide a{-webkit-user-select:none;user-select:none;-webkit-user-drag:none;-moz-user-select:none;-ms-user-select:none}.glide__arrows,.glide__bullets{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}.glide--rtl{direction:rtl}@media only screen and (min-width:1260px){.container .aligned-carousel{margin-left:-124px!important}}.glide{display:flex;flex-direction:column;gap:32px;position:relative}[data-image-auto-size=true] .glide__slides .glide__slide{height:auto;position:relative;display:inline-flex;justify-content:center}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img{display:flex;width:100%;max-width:100%}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img img{flex-grow:1;object-fit:cover}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img img.uds-img{max-width:100%}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img figure.uds-figure{display:flex;justify-content:space-between;flex-direction:column}.glide .glide__track{position:relative}.glide .glide__track .glide__slides{margin-bottom:0;touch-action:auto}.glide .glide__track .glide__slides .glide__slide .card{width:100%}@media only screen and (min-width:576px){.glide[data-has-shadow=true] .glide__track.slider-start:after{background:linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide[data-has-shadow=true] .glide__track.slider-mid:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px),linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide[data-has-shadow=true] .glide__track.slider-end:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}}.glide__arrows{z-index:2;align-self:center}.glide__arrows .glide__arrow{color:#191919;width:4rem;height:4rem;margin:0 .5rem;background-color:#e8e8e8;border:1px solid #d0d0d0;border-radius:50%;font-size:1.3rem;text-shadow:0 .25em .5em rgba(0,0,0,.1);opacity:1;cursor:pointer;transition:opacity .15s ease,border .3s ease-in-out;line-height:1}.glide__arrows .glide__arrow.glide__arrow--disabled{color:#e8e8e8;background-color:#fafafa;border:1px solid #e8e8e8;opacity:1}.glide__arrows .glide__arrow:focus{outline:none}.glide__arrows .glide__arrow:hover{border-color:#fff}.glide__arrows .glide__arrow--left{left:2em}.glide__arrows .glide__arrow--right{right:2em}.glide__arrows .glide__arrow--disabled{opacity:.33}.glide__bullets{z-index:2;list-style:none;max-width:100%;display:flex;justify-content:center}.glide__bullet{transition:all .3s ease-in-out;background-color:#d0d0d0;width:1rem;height:1rem;padding:0;border-radius:50%;border:2px solid transparent;cursor:pointer;line-height:0;margin:.375rem}.glide__bullet:focus{outline:none}.glide__bullet:hover{border:1px solid #d0d0d0;background-color:#191919}.glide__bullet--active{background-color:#191919}.glide.gray-dark-bg .glide__bullet:focus{background-color:#ffc627}.glide.gray-dark-bg .glide__bullet:hover{border:1px solid #ffc627;background-color:#333}.glide.gray-dark-bg .glide__bullet--active{background-color:#ffc627}.glide.aligned-carousel{width:1448px;margin:auto}.glide.image-gallery{gap:0;overflow:hidden}.glide.image-gallery .glide__track{border:1px solid #d0d0d0}.glide.image-gallery .glide__track:after{content:none}.glide.image-gallery .glide__track .glide__slides li.glide__slide{display:list-item}.glide.image-gallery .glide__track .glide__slides{margin-bottom:0;height:100%}.glide.image-gallery .glide__track .glide__slides .glide__slide>div.uds-img{height:100%}.glide.image-gallery .glide__track .glide__slides .glide__slide>div.uds-img img{object-fit:cover;border:none}.glide.image-gallery .image-gallery-action-area{border:1px solid #d0d0d0;border-top:0}.glide.image-gallery .image-gallery-action-area[data-has-content=true] .image-navigator{border-bottom:1px solid #d0d0d0}.glide.image-gallery .image-gallery-action-area[data-has-content=true] .uds-caption-text{padding:1rem 0;display:inline-block}.glide.image-gallery .image-gallery-action-area[data-has-content=true] .uds-caption-text>div{height:auto!important}.glide.image-gallery figcaption{padding:0 .75rem;font-size:.75rem}.glide.image-gallery figcaption h2{font-size:1.5rem;line-height:1.75rem;letter-spacing:-.0525rem}.glide.image-gallery .image-navigator{position:relative}.glide.image-gallery .image-navigator .image-navigator-images{min-height:64px;padding-top:1rem;padding-bottom:1rem;width:100%;margin:auto;overflow:hidden}.glide.image-gallery .image-navigator .image-navigator-images.slider-start:after{background:linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide.image-gallery .image-navigator .image-navigator-images.slider-mid:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px),linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide.image-gallery .image-navigator .image-navigator-images.slider-end:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider{position:relative;left:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets{position:relative}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container{position:relative;margin:0 .5rem;height:48px;border:0;padding:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container:first-child{margin-left:16rem}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container .bullet-image{flex-basis:auto;width:88px;height:100%;border-radius:0;border:0;z-index:2;object-fit:cover;margin:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container:focus{box-shadow:0 0 0 2px #fff,0 0 0 4px #191919!important}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .glide__bullet--active{background-color:transparent;border:5px solid #ffc627}.glide.image-gallery .image-navigator .glide__arrows{width:100%;display:flex;justify-content:space-between;align-items:center}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow{width:2.5rem;height:2.5rem;display:flex;align-items:center;justify-content:center;z-index:3;position:absolute;background-color:#fff}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow:hover{border-color:#d0d0d0}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow .arrow-icon{font-size:1rem}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow.glide__arrow--prev{left:0}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow.glide__arrow--next{right:0}@media only screen and (max-width:576px){.glide{gap:21px}.glide:not(.glide.image-gallery) .glide__bullets{display:none}.glide.image-gallery{width:100%;margin:auto!important}.glide.image-gallery .image-navigator .image-navigator-images .glide__arrows .glide__arrow{display:none}}@media only screen and (max-width:1260px){.glide.aligned-carousel{width:100%}}.glide--swipeable{cursor:grab;cursor:-moz-grab;cursor:-webkit-grab}.glide--dragging{cursor:grabbing;cursor:-moz-grabbing;cursor:-webkit-grabbing}.glide[data-remove-side-background=true]:after,.glide[data-remove-side-background=true]:before{content:none}.glide button:focus,.glide a:focus,.glide input:focus,.glide textarea:focus,.glide select:focus{outline:none!important;box-shadow:0 0 0 2px #fff,0 0 0 4px #191919!important}.glide.gray-dark-bg button:focus,.glide.gray-dark-bg a:focus,.glide.gray-dark-bg input:focus,.glide.gray-dark-bg textarea:focus,.glide.gray-dark-bg select:focus{box-shadow:0 0 0 3px #333,0 0 0 5px #ffc627!important}.glide.image-gallery,.glide.image-carousel{margin:auto}.glide.image-gallery[role=figure],.glide.image-gallery figure.uds-figure,.glide.image-carousel[role=figure],.glide.image-carousel figure.uds-figure{margin:0}.glide.image-gallery[role=figure] figcaption *,.glide.image-gallery[role=figure] .uds-caption-text,.glide.image-gallery figure.uds-figure figcaption *,.glide.image-gallery figure.uds-figure .uds-caption-text,.glide.image-carousel[role=figure] figcaption *,.glide.image-carousel[role=figure] .uds-caption-text,.glide.image-carousel figure.uds-figure figcaption *,.glide.image-carousel figure.uds-figure .uds-caption-text{color:#191919;max-width:100%}
`, t = document.createElement("style");
  t.type = "text/css", t.styleSheet ? t.styleSheet.cssText = e : t.appendChild(document.createTextNode(e)), document.head.appendChild(t);
})();
const Ou = () => {
  const [e, t] = Oe(null), [n, r] = Oe(!1), [o, i] = Oe(null), [u, d] = Oe("");
  return Ke(() => {
    if (!u) return;
    (() => {
      i(null), r(!0);
      try {
        fetch(u).then((f) => f.json()).then((f) => {
          t(f), r(!1);
        }).catch((f) => {
          i(f), r(!1);
        });
      } catch (f) {
        i(f);
      }
    })();
  }, [u]), [{ data: e, loading: n, error: o }, d];
}, cr = (e) => (e || []).join(" ");
function Ll(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function dh(e) {
  if (Array.isArray(e)) return e;
}
function ph(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, o, i, u, d = [], p = !0, f = !1;
    try {
      if (i = (n = n.call(e)).next, t !== 0) for (; !(p = (r = i.call(n)).done) && (d.push(r.value), d.length !== t); p = !0) ;
    } catch (g) {
      f = !0, o = g;
    } finally {
      try {
        if (!p && n.return != null && (u = n.return(), Object(u) !== u)) return;
      } finally {
        if (f) throw o;
      }
    }
    return d;
  }
}
function mh() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fh(e, t) {
  return dh(e) || ph(e, t) || gh(e, t) || mh();
}
function gh(e, t) {
  if (e) {
    if (typeof e == "string") return Ll(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ll(e, t) : void 0;
  }
}
const _u = Object.entries, Ml = Object.setPrototypeOf, hh = Object.isFrozen, Eu = Object.getPrototypeOf, Ru = Object.getOwnPropertyDescriptor;
let Ye = Object.freeze, rt = Object.seal, or = Object.create, Du = typeof Reflect < "u" && Reflect, Ba = Du.apply, Wa = Du.construct;
Ye || (Ye = function(t) {
  return t;
});
rt || (rt = function(t) {
  return t;
});
Ba || (Ba = function(t, n) {
  for (var r = arguments.length, o = new Array(r > 2 ? r - 2 : 0), i = 2; i < r; i++) o[i - 2] = arguments[i];
  return t.apply(n, o);
});
Wa || (Wa = function(t) {
  for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
  return new t(...r);
});
const Vt = Ee(Array.prototype.forEach), yh = Ee(Array.prototype.lastIndexOf), $l = Ee(Array.prototype.pop), Xr = Ee(Array.prototype.push), bh = Ee(Array.prototype.slice), xh = Ee(Array.prototype.splice), ar = Array.isArray, la = Pu(Set), ca = Ee(Set.prototype.add), Jr = Ee(Set.prototype.has), Ln = Ee(String.prototype.toLowerCase), ua = Ee(String.prototype.toString), Ul = Ee(String.prototype.match), Zr = Ee(String.prototype.replace), zl = Ee(String.prototype.indexOf), wh = Ee(String.prototype.trim), vh = Ee(Number.prototype.toString), Sh = Ee(Boolean.prototype.toString), Fl = typeof BigInt > "u" ? null : Ee(BigInt.prototype.toString), ql = typeof Symbol > "u" ? null : Ee(Symbol.prototype.toString), ut = Ee(Object.prototype.hasOwnProperty), Qr = Ee(Object.prototype.toString), tt = Ee(RegExp.prototype.test), Yt = Pu(TypeError);
function Ee(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
    return Ba(e, t, r);
  };
}
function Pu(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return Wa(e, n);
  };
}
function ie(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Ln;
  if (Ml && Ml(e, null), !ar(t)) return e;
  let r = t.length;
  for (; r--; ) {
    let o = t[r];
    if (typeof o == "string") {
      const i = n(o);
      i !== o && (hh(t) || (t[r] = i), o = i);
    }
    e[o] = !0;
  }
  return e;
}
function Th(e) {
  for (let t = 0; t < e.length; t++) ut(e, t) || (e[t] = null);
  return e;
}
function bt(e) {
  const t = or(null);
  for (const r of _u(e)) {
    var n = fh(r, 2);
    const o = n[0], i = n[1];
    ut(e, o) && (ar(i) ? t[o] = Th(i) : i && typeof i == "object" && i.constructor === Object ? t[o] = bt(i) : t[o] = i);
  }
  return t;
}
function kh(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return vh(e);
    case "boolean":
      return Sh(e);
    case "bigint":
      return Fl ? Fl(e) : "0";
    case "symbol":
      return ql ? ql(e) : "Symbol()";
    case "undefined":
      return Qr(e);
    case "function":
    case "object": {
      if (e === null) return Qr(e);
      const t = e, n = wt(t, "toString");
      if (typeof n == "function") {
        const r = n(t);
        return typeof r == "string" ? r : Qr(r);
      }
      return Qr(e);
    }
    default:
      return Qr(e);
  }
}
function wt(e, t) {
  for (; e !== null; ) {
    const r = Ru(e, t);
    if (r) {
      if (r.get) return Ee(r.get);
      if (typeof r.value == "function") return Ee(r.value);
    }
    e = Eu(e);
  }
  function n() {
    return null;
  }
  return n;
}
function Ah(e, t) {
  for (; e !== null; ) {
    const n = Ru(e, t);
    if (n) return n.get ? Ee(n.get) : null;
    e = Eu(e);
  }
  return null;
}
function jh(e) {
  try {
    return tt(e, ""), !0;
  } catch {
    return !1;
  }
}
const Hl = Ye([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), da = Ye([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "enterkeyhint",
  "exportparts",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "inputmode",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "part",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), pa = Ye([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), Nh = Ye([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), ma = Ye([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), Ch = Ye([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), Bl = Ye(["#text"]), Wl = Ye([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), fa = Ye([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), Gl = Ye([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), Oo = Ye([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), Oh = rt(/{{[\w\W]*|^[\w\W]*}}/g), _h = rt(/<%[\w\W]*|^[\w\W]*%>/g), Eh = rt(/\${[\w\W]*/g), Rh = rt(/^data-[\-\w.\u00B7-\uFFFF]+$/), Dh = rt(/^aria-[\-\w]+$/), Vl = rt(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Ph = rt(/^(?:\w+script|data):/i), Ih = rt(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Lh = rt(/^html$/i), Mh = rt(/^[a-z][.\w]*(-[.\w]+)+$/i), ga = rt(/<[/\w!]/g), Yl = rt(/<[/\w]/g), $h = rt(/<\/no(script|embed|frames)/i), Kl = rt(/\/>/i), Ue = {
  element: 1,
  attribute: 2,
  text: 3,
  cdataSection: 4,
  entityReference: 5,
  entityNode: 6,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentType: 10,
  documentFragment: 11,
  notation: 12
}, Uh = Ye(ie({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), zh = function() {
  return typeof window > "u" ? null : window;
}, Fh = function(t, n) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let r = null;
  const o = "data-tt-policy-suffix";
  n && n.hasAttribute(o) && (r = n.getAttribute(o));
  const i = "dompurify" + (r ? "#" + r : "");
  try {
    return t.createPolicy(i, {
      createHTML(u) {
        return u;
      },
      createScriptURL(u) {
        return u;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + i + " could not be created."), null;
  }
}, Xl = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, tn = function(t, n, r, o) {
  return ut(t, n) && ar(t[n]) ? ie(o.base ? bt(o.base) : {}, t[n], o.transform) : r;
}, ha = function(t, n, r) {
  const o = ut(t, n) ? t[n] : void 0;
  return o && typeof o == "object" ? bt(o) : r();
};
function Iu() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : zh();
  const t = (s) => Iu(s);
  if (t.version = "3.4.17", t.removed = [], !e || !e.document || e.document.nodeType !== Ue.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const r = n, o = r.currentScript;
  e.DocumentFragment;
  const i = e.HTMLTemplateElement, u = e.Node, d = e.Element, p = e.NodeFilter;
  e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
  const f = e.DOMParser, g = e.trustedTypes, y = d.prototype, x = wt(y, "cloneNode"), N = wt(y, "remove"), T = wt(y, "removeAttributeNode"), j = wt(y, "nextSibling"), O = wt(y, "childNodes"), _ = wt(y, "parentNode"), k = wt(y, "shadowRoot"), M = wt(y, "attributes"), D = u && u.prototype ? wt(u.prototype, "nodeType") : null, v = u && u.prototype ? wt(u.prototype, "nodeName") : null, C = u && u.prototype ? wt(u.prototype, "ownerDocument") : null, A = function(a) {
    return D ? D(a) : a.nodeType;
  }, E = function(a) {
    return v ? v(a) : a.nodeName;
  }, q = Ah(y, "namespaceURI"), V = function(a) {
    return q ? q(a) : a.namespaceURI;
  };
  if (typeof i == "function") {
    const s = n.createElement("template");
    s.content && s.content.ownerDocument && (n = s.content.ownerDocument);
  }
  let I, B = "", U, ne = !1, J = 0;
  const xe = function() {
    if (J > 0) throw Yt('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, ee = function(a) {
    xe(), J++;
    try {
      return I.createHTML(a);
    } finally {
      J--;
    }
  }, Ge = function(a) {
    xe(), J++;
    try {
      return I.createScriptURL(a);
    } finally {
      J--;
    }
  }, de = function() {
    return ne || (U = Fh(g, o), ne = !0), U;
  }, W = n, pe = W.implementation, Z = W.createNodeIterator, Q = W.createDocumentFragment, H = W.getElementsByTagName, Y = r.importNode;
  let L = Xl();
  t.isSupported = typeof _u == "function" && typeof _ == "function" && pe && pe.createHTMLDocument !== void 0;
  const ve = Oh, re = _h, Xe = Eh, we = Rh, un = Dh, dn = Ph, pn = Ih, hi = Mh;
  let hr = Vl, z = null;
  const mn = ie({}, [
    ...Hl,
    ...da,
    ...pa,
    ...ma,
    ...Bl
  ]);
  let F = null;
  const fn = ie({}, [
    ...Wl,
    ...fa,
    ...Gl,
    ...Oo
  ]);
  let Ie = Object.seal(or(null, {
    tagNameCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeNameCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    allowCustomizedBuiltInElements: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: !1
    }
  })), kt = null, yr = null;
  const Je = Object.seal(or(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let br = !0, gn = !0, xr = !1, hn = !0, qe = !1, it = !0, at = !1, yn = !1, Lt = null, Mt = null, bn = !1, dt = !1, $t = !1, Ut = !1, wr = !0, vr = !1;
  const Sr = "user-content-";
  let xn = !0, wn = !1, st = null, pt = {}, lt = null;
  const Tr = ie({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let kr = null;
  const Ar = ie({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let jr = null;
  const Nr = ie({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), zt = "http://www.w3.org/1998/Math/MathML", Ft = "http://www.w3.org/2000/svg", Le = "http://www.w3.org/1999/xhtml";
  let mt = Le, vn = !1, Sn = null;
  const yi = ie({}, [
    zt,
    Ft,
    Le
  ], ua), Cr = Ye([
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]);
  let Tn = ie({}, Cr);
  const Or = Ye(["annotation-xml"]);
  let kn = ie({}, Or);
  const bi = ie({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let At = null;
  const xi = ["application/xhtml+xml", "text/html"], wi = "text/html";
  let G = null, ft = null;
  const vi = n.createElement("form"), _r = function(a) {
    return a instanceof RegExp || a instanceof Function;
  }, An = function() {
    let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (ft && ft === a) return;
    (!a || typeof a != "object") && (a = {}), a = bt(a), At = xi.indexOf(a.PARSER_MEDIA_TYPE) === -1 ? wi : a.PARSER_MEDIA_TYPE, G = At === "application/xhtml+xml" ? ua : Ln, z = tn(a, "ALLOWED_TAGS", mn, { transform: G }), F = tn(a, "ALLOWED_ATTR", fn, { transform: G }), Sn = tn(a, "ALLOWED_NAMESPACES", yi, { transform: ua }), jr = tn(a, "ADD_URI_SAFE_ATTR", Nr, {
      transform: G,
      base: Nr
    }), kr = tn(a, "ADD_DATA_URI_TAGS", Ar, {
      transform: G,
      base: Ar
    }), lt = tn(a, "FORBID_CONTENTS", Tr, { transform: G }), kt = tn(a, "FORBID_TAGS", bt({}), { transform: G }), yr = tn(a, "FORBID_ATTR", bt({}), { transform: G }), pt = ut(a, "USE_PROFILES") ? a.USE_PROFILES && typeof a.USE_PROFILES == "object" ? bt(a.USE_PROFILES) : a.USE_PROFILES : !1, br = a.ALLOW_ARIA_ATTR !== !1, gn = a.ALLOW_DATA_ATTR !== !1, xr = a.ALLOW_UNKNOWN_PROTOCOLS || !1, hn = a.ALLOW_SELF_CLOSE_IN_ATTR !== !1, qe = a.SAFE_FOR_TEMPLATES || !1, it = a.SAFE_FOR_XML !== !1, at = a.WHOLE_DOCUMENT || !1, dt = a.RETURN_DOM || !1, $t = a.RETURN_DOM_FRAGMENT || !1, Ut = a.RETURN_TRUSTED_TYPE || !1, bn = a.FORCE_BODY || !1, wr = a.SANITIZE_DOM !== !1, vr = a.SANITIZE_NAMED_PROPS || !1, xn = a.KEEP_CONTENT !== !1, wn = a.IN_PLACE || !1, hr = jh(a.ALLOWED_URI_REGEXP) ? a.ALLOWED_URI_REGEXP : Vl, mt = typeof a.NAMESPACE == "string" ? a.NAMESPACE : Le, Tn = ha(a, "MATHML_TEXT_INTEGRATION_POINTS", () => ie({}, Cr)), kn = ha(a, "HTML_INTEGRATION_POINTS", () => ie({}, Or));
    const m = ha(a, "CUSTOM_ELEMENT_HANDLING", () => or(null));
    if (Ie = or(null), ut(m, "tagNameCheck") && _r(m.tagNameCheck) && (Ie.tagNameCheck = m.tagNameCheck), ut(m, "attributeNameCheck") && _r(m.attributeNameCheck) && (Ie.attributeNameCheck = m.attributeNameCheck), ut(m, "allowCustomizedBuiltInElements") && typeof m.allowCustomizedBuiltInElements == "boolean" && (Ie.allowCustomizedBuiltInElements = m.allowCustomizedBuiltInElements), rt(Ie), qe && (gn = !1), $t && (dt = !0), pt && (z = ie({}, Bl), F = or(null), pt.html === !0 && (ie(z, Hl), ie(F, Wl)), pt.svg === !0 && (ie(z, da), ie(F, fa), ie(F, Oo)), pt.svgFilters === !0 && (ie(z, pa), ie(F, fa), ie(F, Oo)), pt.mathMl === !0 && (ie(z, ma), ie(F, Gl), ie(F, Oo))), Je.tagCheck = null, Je.attributeCheck = null, ut(a, "ADD_TAGS") && (typeof a.ADD_TAGS == "function" ? Je.tagCheck = a.ADD_TAGS : ar(a.ADD_TAGS) && (z === mn && (z = bt(z)), ie(z, a.ADD_TAGS, G))), ut(a, "ADD_ATTR") && (typeof a.ADD_ATTR == "function" ? Je.attributeCheck = a.ADD_ATTR : ar(a.ADD_ATTR) && (F === fn && (F = bt(F)), ie(F, a.ADD_ATTR, G))), ut(a, "ADD_FORBID_CONTENTS") && ar(a.ADD_FORBID_CONTENTS) && (lt === Tr && (lt = bt(lt)), ie(lt, a.ADD_FORBID_CONTENTS, G)), xn && (z["#text"] = !0), at && ie(z, [
      "html",
      "head",
      "body"
    ]), z.table && (ie(z, ["tbody"]), delete kt.tbody), a.TRUSTED_TYPES_POLICY) {
      if (typeof a.TRUSTED_TYPES_POLICY.createHTML != "function") throw Yt('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof a.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Yt('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const b = I;
      I = a.TRUSTED_TYPES_POLICY;
      try {
        B = ee("");
      } catch (S) {
        throw I = b, S;
      }
    } else a.TRUSTED_TYPES_POLICY === null ? (I = void 0, B = "") : (I === void 0 && (I = de()), I && typeof B == "string" && (B = ee("")));
    Ye && Ye(a), ft = a;
  }, Er = ie({}, [
    ...da,
    ...pa,
    ...Nh
  ]), Rr = ie({}, [...ma, ...Ch]), Si = function(a, m, b) {
    return m.namespaceURI === Le ? a === "svg" : m.namespaceURI === zt ? a === "svg" && (b === "annotation-xml" || Tn[b]) : !!Er[a];
  }, Ti = function(a, m, b) {
    return m.namespaceURI === Le ? a === "math" : m.namespaceURI === Ft ? a === "math" && kn[b] : !!Rr[a];
  }, ki = function(a, m, b) {
    return m.namespaceURI === Ft && !kn[b] || m.namespaceURI === zt && !Tn[b] ? !1 : !Rr[a] && (bi[a] || !Er[a]);
  }, Ai = function(a) {
    const m = V(a), b = Ln(E(a)), S = _(a);
    let R, P;
    return S && A(S) === Ue.element ? (R = { namespaceURI: V(S) }, P = Ln(E(S))) : (R = { namespaceURI: mt }, P = "template"), Sn[m] ? m === Ft ? Si(b, R, P) : m === zt ? Ti(b, R, P) : m === Le ? ki(b, R, P) : !!(At === "application/xhtml+xml" && Sn[m]) : !1;
  }, ot = function(a) {
    Xr(t.removed, { element: a });
    try {
      _(a).removeChild(a);
    } catch {
      if (N(a), !_(a)) throw Yt("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, Dr = function(a, m, b) {
    try {
      T(a, m);
    } catch {
      try {
        a.removeAttribute(b);
      } catch {
      }
    }
  }, jn = function(a) {
    Cn(a);
    const m = O(a);
    m && Vt(bh(m), (S) => {
      try {
        N(S);
      } catch {
      }
    });
    const b = A(a) === Ue.element ? M(a) : null;
    if (b) for (let S = b.length - 1; S >= 0; --S) {
      const R = b[S], P = R && R.name;
      typeof P == "string" && Dr(a, R, P);
    }
  }, gt = function(a, m, b) {
    if (!b) try {
      b = m.getAttributeNode(a);
    } catch {
      b = null;
    }
    Xr(t.removed, {
      attribute: b || null,
      from: m
    });
    try {
      b ? T(m, b) : m.removeAttribute(a);
    } catch {
      try {
        m.removeAttribute(a);
      } catch {
      }
    }
    if (a === "is")
      if (dt || $t) try {
        ot(m);
      } catch {
      }
      else try {
        m.setAttribute(a, "");
      } catch {
      }
  }, Pr = function(a) {
    const m = M(a);
    if (m)
      for (let b = m.length - 1; b >= 0; --b) {
        const S = m[b], R = S && S.name;
        typeof R != "string" || F[G(R)] || Dr(a, S, R);
      }
  }, Nn = function(a, m) {
    let b = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const S = [a];
    for (; S.length > 0; ) {
      const R = S.pop();
      if (m(R) === !1) continue;
      if (b && A(R) === Ue.element) {
        const $ = k(R);
        Ze($) && S.push($);
      }
      const P = O(R);
      if (P) for (let $ = P.length - 1; $ >= 0; --$) S.push(P[$]);
    }
  }, Cn = function(a) {
    Nn(a, (m) => {
      A(m) === Ue.element && Pr(m);
    });
  }, On = function(a) {
    const m = [];
    return Nn(a, (b) => {
      m.push(b);
    }, !0), m;
  }, ji = function(a, m) {
    const b = la();
    Vt(On(a), (S) => {
      A(S) === Ue.element && ca(b, S);
    }), Vt(m, (S) => {
      A(S) === Ue.element && !Jr(b, S) && Pr(S);
    });
  }, Ir = function(a, m) {
    let b = !1;
    return Vt(t.removed, (S) => {
      S.element && (b = b || S.element === a, Cn(S.element));
    }), ji(a, m), b;
  }, Ni = 8, Ci = function(a, m) {
    const b = st;
    let S = null;
    const R = () => (S || (S = la(), Vt(m, (P) => {
      ca(S, P);
    })), S);
    for (let P = 0; ; P++) {
      const $ = On(a), me = [a];
      let Pe = !1;
      if (Vt($, (ue) => {
        A(ue) === Ue.documentFragment ? Xr(me, ue) : !Pe && !Jr(b, ue) && (Pe = Jr(R(), ue));
      }), !Pe) return;
      if (P >= Ni) throw Yt("the tree kept changing during in-place sanitization; refusing to return it");
      Vt(me, (ue, Se) => {
        Oi(ue, Se > 0, a, R());
      });
    }
  }, Oi = function(a, m, b, S) {
    const R = _n(a);
    let P;
    for (; P = R.nextNode(); )
      !Jr(S, P) || Jr(st, P) || (m && De(L.uponSanitizeShadowNode, P, null), Rn(P, b), Dn(P, b), Ze(P.content) && Nt(P.content));
  }, _i = function(a) {
    st && ca(st, a);
  }, Lr = function(a, m) {
    return it ? a === "patchsrc" ? !0 : a === "for" && m !== "label" && m !== "output" : !1;
  }, Ei = function(a) {
    it && Nn(a, (m) => {
      const b = A(m);
      if (b === Ue.processingInstruction || b === Ue.comment && tt(Yl, m.data)) {
        try {
          N(m);
        } catch {
        }
        return !1;
      }
      if (b === Ue.element) {
        const S = m, R = G(E(m));
        try {
          S.hasAttribute && S.hasAttribute("patchsrc") && S.removeAttribute("patchsrc"), S.hasAttribute && S.hasAttribute("for") && Lr("for", R) && S.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, Mr = function(a) {
    let m = null, b = null;
    if (bn) a = "<remove></remove>" + a;
    else {
      const P = Ul(a, /^[\r\n\t ]+/);
      b = P && P[0];
    }
    At === "application/xhtml+xml" && mt === Le && (a = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + a + "</body></html>");
    const S = I ? ee(a) : a;
    if (mt === Le) try {
      m = new f().parseFromString(S, At);
    } catch {
    }
    if (!m || !m.documentElement) {
      m = pe.createDocument(mt, "template", null);
      try {
        m.documentElement.innerHTML = vn ? B : S;
      } catch {
      }
    }
    const R = m.body || m.documentElement;
    return a && b && R.insertBefore(n.createTextNode(b), R.childNodes[0] || null), mt === Le ? H.call(m, at ? "html" : "body")[0] : at ? m.documentElement : R;
  }, _n = function(a) {
    const m = C ? C(a) : a.ownerDocument;
    return Z.call(m || a, a, p.SHOW_ELEMENT | p.SHOW_COMMENT | p.SHOW_TEXT | p.SHOW_PROCESSING_INSTRUCTION | p.SHOW_CDATA_SECTION, null);
  }, qt = function(a) {
    return a = Zr(a, ve, " "), a = Zr(a, re, " "), a = Zr(a, Xe, " "), a;
  }, En = function(a) {
    var m;
    $r(a);
    const b = (m = a.querySelectorAll) === null || m === void 0 ? void 0 : m.call(a, "template");
    b && Vt(b, (S) => {
      Ze(S.content) && En(S.content);
    });
  }, $r = function(a) {
    a.normalize();
    const m = C ? C(a) : a.ownerDocument, b = Z.call(m || a, a, p.SHOW_TEXT | p.SHOW_COMMENT | p.SHOW_CDATA_SECTION | p.SHOW_PROCESSING_INSTRUCTION, null);
    let S = b.nextNode();
    for (; S; )
      S.data = qt(S.data), S = b.nextNode();
  }, Ht = function(a) {
    const m = v ? v(a) : null;
    return typeof m != "string" || G(m) !== "form" ? !1 : typeof a.nodeName != "string" || typeof a.textContent != "string" || typeof a.removeChild != "function" || a.attributes !== M(a) || typeof a.removeAttribute != "function" || typeof a.removeAttributeNode != "function" || typeof a.getAttributeNode != "function" || typeof a.setAttribute != "function" || typeof a.namespaceURI != "string" || typeof a.insertBefore != "function" || typeof a.hasChildNodes != "function" || a.nodeType !== D(a) || a.childNodes !== O(a);
  }, Ze = function(a) {
    if (!D || typeof a != "object" || a === null) return !1;
    try {
      return D(a) === Ue.documentFragment;
    } catch {
      return !1;
    }
  }, jt = function(a) {
    if (!D || typeof a != "object" || a === null) return !1;
    try {
      return typeof D(a) == "number";
    } catch {
      return !1;
    }
  };
  function De(s, a, m) {
    s.length !== 0 && Vt(s, (b) => {
      b.call(t, a, m, ft);
    });
  }
  const Ri = function(a, m) {
    return !!(it && a.hasChildNodes() && !jt(a.firstElementChild) && tt(ga, a.textContent) && tt(ga, a.innerHTML) || it && Uh[m] && A(a) === Ue.element && V(a) === Le && (jt(a.firstElementChild) || typeof a.textContent == "string" && tt(ga, a.textContent)) || a.nodeType === Ue.processingInstruction || it && a.nodeType === Ue.comment && tt(Yl, a.data));
  }, Bt = function(a, m) {
    if (a instanceof RegExp) return tt(a, m);
    if (a instanceof Function) {
      for (var b = arguments.length, S = new Array(b > 2 ? b - 2 : 0), R = 2; R < b; R++) S[R - 2] = arguments[R];
      return !!a(m, ...S);
    }
    return !1;
  }, Di = function(a, m, b) {
    if (!kt[m] && Fr(m) && Bt(Ie.tagNameCheck, m)) return !1;
    if (xn && !lt[m] && !lt[Ln(m)]) {
      const S = _(a), R = O(a);
      if (R && S) {
        const P = R.length;
        for (let $ = P - 1; $ >= 0; --$) {
          const me = a === b ? x(R[$], !0) : R[$];
          S.insertBefore(me, j(a));
        }
      }
    }
    return ot(a), !0;
  }, Ur = function(a, m, b, S) {
    return a.length === 0 ? m : m === b || m === S ? bt(m) : m;
  }, ht = function(a, m) {
    return a === m || _(a) !== null ? !1 : (wn && Cn(a), !0);
  }, Rn = function(a, m) {
    if (_i(a), De(L.beforeSanitizeElements, a, null), ht(a, m)) return !0;
    if (Ht(a))
      return ot(a), !0;
    const b = G(E(a));
    if (z = Ur(L.uponSanitizeElement, z, mn, Lt), De(L.uponSanitizeElement, a, {
      tagName: b,
      allowedTags: z
    }), ht(a, m)) return !0;
    if (Ri(a, b))
      return ot(a), !0;
    if (kt[b] || !(Je.tagCheck instanceof Function && Je.tagCheck(b)) && !z[b]) {
      const S = Di(a, b, m);
      return S === !1 && (De(L.afterSanitizeElements, a, null), ht(a, m)) ? !0 : S;
    }
    if (A(a) === Ue.element && !Ai(a) || (b === "noscript" || b === "noembed" || b === "noframes") && tt($h, a.innerHTML))
      return ot(a), !0;
    if (qe && a.nodeType === Ue.text) {
      const S = qt(a.textContent);
      a.textContent !== S && (Xr(t.removed, { element: a.cloneNode() }), a.textContent = S);
    }
    return De(L.afterSanitizeElements, a, null), ht(a, m);
  }, zr = function(a, m, b) {
    if (yr[m] || Lr(m, a) || wr && (m === "id" || m === "name") && (b in n || b in vi)) return !1;
    const S = F[m] || Je.attributeCheck instanceof Function && Je.attributeCheck(m, a);
    return gn && tt(we, m) || br && tt(un, m) ? !0 : S ? jr[m] || tt(hr, Zr(b, pn, "")) || (m === "src" || m === "xlink:href" || m === "href") && a !== "script" && zl(b, "data:") === 0 && kr[a] || xr && !tt(dn, Zr(b, pn, "")) ? !0 : !b : Fr(a) && Bt(Ie.tagNameCheck, a) && Bt(Ie.attributeNameCheck, m, a) || m === "is" && Ie.allowCustomizedBuiltInElements && Bt(Ie.tagNameCheck, b);
  }, Pi = ie({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Fr = function(a) {
    return !Pi[Ln(a)] && tt(hi, a);
  }, Ii = function(a, m, b, S) {
    if (I && typeof g == "object" && typeof g.getAttributeType == "function" && !b) switch (g.getAttributeType(a, m)) {
      case "TrustedHTML":
        return ee(S);
      case "TrustedScriptURL":
        return Ge(S);
    }
    return S;
  }, Li = function(a, m, b, S) {
    try {
      return b ? a.setAttributeNS(b, m, S) : a.setAttribute(m, S), Ht(a) ? (ot(a), !1) : !0;
    } catch {
      return gt(m, a), !1;
    }
  }, qr = function(a, m) {
    return it && tt(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, m) ? !0 : Ln(a) === "attributename" && Ul(m, "href") !== null;
  }, Dn = function(a, m) {
    if (De(L.beforeSanitizeAttributes, a, null), ht(a, m)) return;
    const b = a.attributes;
    if (!b || Ht(a)) return;
    F = Ur(L.uponSanitizeAttribute, F, fn, Mt);
    const S = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: F,
      forceKeepAttr: void 0
    };
    let R = b.length;
    const P = G(a.nodeName);
    for (; R--; ) {
      const $ = b[R], me = $.name, Pe = $.namespaceURI, ue = $.value, Se = G(me), Ce = ue;
      let Qe = me === "value" ? Ce : wh(Ce), Is = !1;
      if (S.attrName = Se, S.attrValue = Qe, S.keepAttr = !0, S.forceKeepAttr = void 0, De(L.uponSanitizeAttribute, a, S), Qe = S.attrValue, vr && (Se === "id" || Se === "name") && zl(Qe, Sr) !== 0 && (gt(me, a, $), Qe = Sr + Qe, Is = !0), qr(me, Qe)) {
        gt(me, a, $);
        continue;
      }
      if (!S.forceKeepAttr) {
        if (!S.keepAttr) {
          gt(me, a, $);
          continue;
        }
        if (!hn && tt(Kl, Qe)) {
          gt(me, a, $);
          continue;
        }
        if (qe && (Qe = qt(Qe)), !zr(P, Se, Qe)) {
          gt(me, a, $);
          continue;
        }
        Qe = Ii(P, Se, Pe, Qe), Qe !== Ce && Li(a, me, Pe, Qe) && Is && $l(t.removed);
      }
    }
    De(L.afterSanitizeAttributes, a, null), ht(a, m);
  }, Nt = function(a) {
    let m = null;
    const b = _n(a);
    for (De(L.beforeSanitizeShadowDOM, a, null); m = b.nextNode(); )
      if (De(L.uponSanitizeShadowNode, m, null), Rn(m, a), Dn(m, a), Ze(m.content) && Nt(m.content), A(m) === Ue.element) {
        const S = k(m);
        Ze(S) && (Pn(S), Nt(S));
      }
    qe && $r(a), De(L.afterSanitizeShadowDOM, a, null);
  }, Pn = function(a) {
    const m = [{
      node: a,
      shadow: null
    }];
    for (; m.length > 0; ) {
      const b = m.pop();
      if (b.shadow) {
        Nt(b.shadow);
        continue;
      }
      const S = b.node, R = A(S) === Ue.element, P = O(S);
      if (P) for (let $ = P.length - 1; $ >= 0; --$) m.push({
        node: P[$],
        shadow: null
      });
      if (R) {
        const $ = v ? v(S) : null;
        if (typeof $ == "string" && G($) === "template") {
          const me = S.content;
          Ze(me) && m.push({
            node: me,
            shadow: null
          });
        }
      }
      if (R) {
        const $ = k(S);
        Ze($) && m.push({
          node: null,
          shadow: $
        }, {
          node: $,
          shadow: null
        });
      }
    }
  };
  return t.sanitize = function(s) {
    let a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, m = null, b = null, S = null, R = null;
    if (vn = !s, vn && (s = "<!-->"), typeof s != "string" && !jt(s) && (s = kh(s), typeof s != "string"))
      throw Yt("dirty is not a string, aborting");
    if (!t.isSupported) return s;
    yn ? (z = Lt, F = Mt) : An(a), (L.uponSanitizeElement.length > 0 || L.uponSanitizeAttribute.length > 0) && (z = bt(z)), L.uponSanitizeAttribute.length > 0 && (F = bt(F)), t.removed = [];
    const P = wn && typeof s != "string" && jt(s);
    let $ = [];
    const me = st;
    if (P) {
      Ei(s);
      const Se = E(s);
      if (typeof Se == "string") {
        const Ce = G(Se);
        if (!z[Ce] || kt[Ce])
          throw jn(s), Yt("root node is forbidden and cannot be sanitized in-place");
      }
      if (Ht(s))
        throw jn(s), Yt("root node is clobbered and cannot be sanitized in-place");
      $ = On(s), st = la();
    } else if (jt(s))
      m = Mr("<!---->"), b = m.ownerDocument.importNode(s, !0), b.nodeType === Ue.element && b.nodeName === "BODY" || b.nodeName === "HTML" ? m = b : m.appendChild(b), Pn(m);
    else {
      if (!dt && !qe && !at && s.indexOf("<") === -1) return I && Ut ? ee(s) : s;
      if (m = Mr(s), !m) return dt ? null : Ut ? B : "";
    }
    m && bn && ot(m.firstChild);
    const Pe = P ? s : m;
    try {
      P && Pn(s);
      const Se = _n(Pe);
      for (; S = Se.nextNode(); )
        Rn(S, Pe), Dn(S, Pe), Ze(S.content) && Nt(S.content);
      P && Ci(s, $);
    } catch (Se) {
      throw P && (jn(s), Ir(s, $)), Se;
    } finally {
      st = me;
    }
    if (P) {
      if (Ir(s, $)) throw Yt("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return qe && En(s), s;
    }
    if (dt) {
      if (qe && En(m), $t)
        for (R = Q.call(m.ownerDocument); m.firstChild; ) R.appendChild(m.firstChild);
      else R = m;
      return (F.shadowroot || F.shadowrootmode) && (R = Y.call(r, R, !0)), R;
    }
    let ue = at ? m.outerHTML : m.innerHTML;
    return at && z["!doctype"] && m.ownerDocument && m.ownerDocument.doctype && m.ownerDocument.doctype.name && tt(Lh, m.ownerDocument.doctype.name) && (ue = "<!DOCTYPE " + m.ownerDocument.doctype.name + `>
` + ue), qe && (ue = qt(ue)), I && Ut ? ee(ue) : ue;
  }, t.setConfig = function() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    An(s), yn = !0, Lt = z, Mt = F;
  }, t.clearConfig = function() {
    ft = null, yn = !1, Lt = null, Mt = null, I = U, B = "";
  }, t.isValidAttribute = function(s, a, m) {
    ft || An({});
    const b = G(s), S = G(a);
    return typeof m == "string" && (qr(a, m) || !hn && tt(Kl, m)) ? !1 : zr(b, S, m);
  }, t.addHook = function(s, a) {
    typeof a == "function" && ut(L, s) && Xr(L[s], a);
  }, t.removeHook = function(s, a) {
    if (ut(L, s)) {
      if (a !== void 0) {
        const m = yh(L[s], a);
        return m === -1 ? void 0 : xh(L[s], m, 1)[0];
      }
      return $l(L[s]);
    }
  }, t.removeHooks = function(s) {
    ut(L, s) && (L[s] = []);
  }, t.removeAllHooks = function() {
    L = Xl();
  }, t;
}
var Jl = Iu();
let _o = null;
function qh() {
  return _o || (typeof window < "u" ? _o = Jl(window) : _o = Jl), _o;
}
const St = (e) => ({ __html: qh().sanitize(e) });
function* cn(e = "id-", t = 0) {
  let n = t;
  for (; ; )
    n += 1, yield e + n;
}
function Hh() {
  const e = (
    // @ts-ignore
    (document.currentScript && document.currentScript.src || "").match(
      /(.*\/)/
    )
  );
  return e && e.length > 0 ? e[0].substr(0, e[0].length - 1) : "/";
}
var ya = { exports: {} }, ba, Zl;
function Bh() {
  if (Zl) return ba;
  Zl = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return ba = e, ba;
}
var xa, Ql;
function Wh() {
  if (Ql) return xa;
  Ql = 1;
  var e = /* @__PURE__ */ Bh();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, xa = function() {
    function r(u, d, p, f, g, y) {
      if (y !== e) {
        var x = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw x.name = "Invariant Violation", x;
      }
    }
    r.isRequired = r;
    function o() {
      return r;
    }
    var i = {
      array: r,
      bigint: r,
      bool: r,
      func: r,
      number: r,
      object: r,
      string: r,
      symbol: r,
      any: r,
      arrayOf: o,
      element: r,
      elementType: r,
      instanceOf: o,
      node: r,
      objectOf: o,
      oneOf: o,
      oneOfType: o,
      shape: o,
      exact: o,
      checkPropTypes: n,
      resetWarningCache: t
    };
    return i.PropTypes = i, i;
  }, xa;
}
var ec;
function Gh() {
  return ec || (ec = 1, ya.exports = /* @__PURE__ */ Wh()()), ya.exports;
}
var Fo = /* @__PURE__ */ Gh();
const h = /* @__PURE__ */ Rc(Fo);
h.shape({
  event: h.string,
  action: h.string,
  name: h.string,
  region: h.string,
  section: h.string,
  component: h.string,
  type: h.string,
  text: h.string
});
const bo = ({ children: e }) => /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
bo.propTypes = {
  children: h.oneOfType([
    h.arrayOf(h.node),
    h.node,
    h.string
  ])
};
var wa = { exports: {} };
var tc;
function Vh() {
  return tc || (tc = 1, (function(e) {
    (function() {
      var t = {}.hasOwnProperty;
      function n() {
        for (var i = "", u = 0; u < arguments.length; u++) {
          var d = arguments[u];
          d && (i = o(i, r(d)));
        }
        return i;
      }
      function r(i) {
        if (typeof i == "string" || typeof i == "number")
          return i;
        if (typeof i != "object")
          return "";
        if (Array.isArray(i))
          return n.apply(null, i);
        if (i.toString !== Object.prototype.toString && !i.toString.toString().includes("[native code]"))
          return i.toString();
        var u = "";
        for (var d in i)
          t.call(i, d) && i[d] && (u = o(u, d));
        return u;
      }
      function o(i, u) {
        return u ? i ? i + " " + u : i + u : i;
      }
      e.exports ? (n.default = n, e.exports = n) : window.classNames = n;
    })();
  })(wa)), wa.exports;
}
var Yh = Vh();
const Kh = /* @__PURE__ */ Rc(Yh);
({
  ...bo.propTypes
});
const Lu = ({ children: e, className: t = "container", ...n }) => /* @__PURE__ */ l.jsx("div", { className: t, ...n, children: /* @__PURE__ */ l.jsx("div", { className: "row", children: e }) });
Lu.propTypes = {
  children: bo.propTypes.children
};
({
  ...Lu.propTypes
});
bo.propTypes.children, h.oneOf(["0", "3", "4", "6", "8", "9", "12"]);
bo.propTypes.children;
function Mu({
  packageName: e = "",
  component: t = "",
  type: n = "",
  configuration: r = {}
}) {
  if (!e || !t) {
    console.error("trackReactComponent: Missing required arguments.");
    return;
  }
  window.uds = window.uds || {}, window.uds.package = window.uds.package || {}, window.uds.package[e] = {
    component: t,
    type: n,
    configuration: r
  };
}
function Xh(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return function(n) {
    return t[n] === void 0 && (t[n] = e(n)), t[n];
  };
}
var Jh = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, Zh = /* @__PURE__ */ Xh(
  function(e) {
    return Jh.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  }
  /* Z+1 */
), ke = "-ms-", co = "-moz-", le = "-webkit-", $u = "comm", li = "rule", ys = "decl", Qh = "@import", ey = "@namespace", Uu = "@keyframes", ty = "@layer", zu = Math.abs, bs = String.fromCharCode, Ga = Object.assign;
function ny(e, t) {
  return Be(e, 0) ^ 45 ? (((t << 2 ^ Be(e, 0)) << 2 ^ Be(e, 1)) << 2 ^ Be(e, 2)) << 2 ^ Be(e, 3) : 0;
}
function Fu(e) {
  return e.trim();
}
function Xt(e, t) {
  return (e = t.exec(e)) ? e[0] : e;
}
function X(e, t, n) {
  return e.replace(t, n);
}
function qo(e, t, n) {
  return e.indexOf(t, n);
}
function Be(e, t) {
  return e.charCodeAt(t) | 0;
}
function Yn(e, t, n) {
  return e.slice(t, n);
}
function _t(e) {
  return e.length;
}
function qu(e) {
  return e.length;
}
function oo(e, t) {
  return t.push(e), e;
}
function ry(e, t) {
  return e.map(t).join("");
}
function nc(e, t) {
  return e.filter(function(n) {
    return !Xt(n, t);
  });
}
var ci = 1, ur = 1, Hu = 0, Tt = 0, Fe = 0, mr = "";
function ui(e, t, n, r, o, i, u, d) {
  return { value: e, root: t, parent: n, type: r, props: o, children: i, line: ci, column: ur, length: u, return: "", siblings: d };
}
function rn(e, t) {
  return Ga(ui("", null, null, "", null, null, 0, e.siblings), e, { length: -e.length }, t);
}
function tr(e) {
  for (; e.root; )
    e = rn(e.root, { children: [e] });
  oo(e, e.siblings);
}
function oy() {
  return Fe;
}
function iy() {
  return Fe = Tt > 0 ? Be(mr, --Tt) : 0, ur--, Fe === 10 && (ur = 1, ci--), Fe;
}
function Rt() {
  return Fe = Tt < Hu ? Be(mr, Tt++) : 0, ur++, Fe === 10 && (ur = 1, ci++), Fe;
}
function an() {
  return Be(mr, Tt);
}
function Ho() {
  return Tt;
}
function di(e, t) {
  return Yn(mr, e, t);
}
function mo(e) {
  switch (e) {
    // \0 \t \n \r \s whitespace token
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    // ! + , / > @ ~ isolate token
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    // ; { } breakpoint token
    case 59:
    case 123:
    case 125:
      return 4;
    // : accompanied token
    case 58:
      return 3;
    // " ' ( [ opening delimit token
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    // ) ] closing delimit token
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function ay(e) {
  return ci = ur = 1, Hu = _t(mr = e), Tt = 0, [];
}
function sy(e) {
  return mr = "", e;
}
function va(e) {
  return Fu(di(Tt - 1, Va(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function ly(e) {
  for (; (Fe = an()) && Fe < 33; )
    Rt();
  return mo(e) > 2 || mo(Fe) > 3 ? "" : " ";
}
function cy(e, t) {
  for (; --t && Rt() && !(Fe < 48 || Fe > 102 || Fe > 57 && Fe < 65 || Fe > 70 && Fe < 97); )
    ;
  return di(e, Ho() + (t < 6 && an() == 32 && Rt() == 32));
}
function Va(e) {
  for (; Rt(); )
    switch (Fe) {
      // ] ) " '
      case e:
        return Tt;
      // " '
      case 34:
      case 39:
        e !== 34 && e !== 39 && Va(Fe);
        break;
      // (
      case 40:
        e === 41 && Va(e);
        break;
      // \
      case 92:
        Rt();
        break;
    }
  return Tt;
}
function uy(e, t) {
  for (; Rt() && e + Fe !== 57; )
    if (e + Fe === 84 && an() === 47)
      break;
  return "/*" + di(t, Tt - 1) + "*" + bs(e === 47 ? e : Rt());
}
function dy(e) {
  for (; !mo(an()); )
    Rt();
  return di(e, Tt);
}
function py(e) {
  return sy(Bo("", null, null, null, [""], e = ay(e), 0, [0], e));
}
function Bo(e, t, n, r, o, i, u, d, p) {
  for (var f = 0, g = 0, y = u, x = 0, N = 0, T = 0, j = 1, O = 1, _ = 1, k = 0, M = "", D = o, v = i, C = r, A = M; O; )
    switch (T = k, k = Rt()) {
      // (
      case 40:
        if (T != 108 && Be(A, y - 1) == 58) {
          qo(A += X(va(k), "&", "&\f"), "&\f", zu(f ? d[f - 1] : 0)) != -1 && (_ = -1);
          break;
        }
      // " ' [
      case 34:
      case 39:
      case 91:
        A += va(k);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        A += ly(T);
        break;
      // \
      case 92:
        A += cy(Ho() - 1, 7);
        continue;
      // /
      case 47:
        switch (an()) {
          case 42:
          case 47:
            oo(my(uy(Rt(), Ho()), t, n, p), p), (mo(T || 1) == 5 || mo(an() || 1) == 5) && _t(A) && Yn(A, -1, void 0) !== " " && (A += " ");
            break;
          default:
            A += "/";
        }
        break;
      // {
      case 123 * j:
        d[f++] = _t(A) * _;
      // } ; \0
      case 125 * j:
      case 59:
      case 0:
        switch (k) {
          // \0 }
          case 0:
          case 125:
            O = 0;
          // ;
          case 59 + g:
            _ == -1 && (A = X(A, /\f/g, "")), N > 0 && (_t(A) - y || j === 0 && T === 47) && oo(N > 32 ? oc(A + ";", r, n, y - 1, p) : oc(X(A, " ", "") + ";", r, n, y - 2, p), p);
            break;
          // @ ;
          case 59:
            A += ";";
          // { rule/at-rule
          default:
            if (oo(C = rc(A, t, n, f, g, o, d, M, D = [], v = [], y, i), i), k === 123)
              if (g === 0)
                Bo(A, t, C, C, D, i, y, d, v);
              else {
                switch (x) {
                  // c(ontainer)
                  case 99:
                    if (Be(A, 3) === 110) break;
                  // l(ayer)
                  case 108:
                    if (Be(A, 2) === 97) break;
                  default:
                    g = 0;
                  // d(ocument) m(edia) s(upports)
                  case 100:
                  case 109:
                  case 115:
                }
                g ? Bo(e, C, C, r && oo(rc(e, C, C, 0, 0, o, d, M, o, D = [], y, v), v), o, v, y, d, r ? D : v) : Bo(A, C, C, C, [""], v, 0, d, v);
              }
        }
        f = g = N = 0, j = _ = 1, M = A = "", y = u;
        break;
      // :
      case 58:
        y = 1 + _t(A), N = T;
      default:
        if (j < 1) {
          if (k == 123)
            --j;
          else if (k == 125 && j++ == 0 && iy() == 125)
            continue;
        }
        switch (A += bs(k), k * j) {
          // &
          case 38:
            _ = g > 0 ? 1 : (A += "\f", -1);
            break;
          // ,
          case 44:
            d[f++] = (_t(A) - 1) * _, _ = 1;
            break;
          // @
          case 64:
            an() === 45 && (A += va(Rt())), x = an(), g = y = _t(M = A += dy(Ho())), k++;
            break;
          // -
          case 45:
            T === 45 && _t(A) == 2 && (j = 0);
        }
    }
  return i;
}
function rc(e, t, n, r, o, i, u, d, p, f, g, y) {
  for (var x = o - 1, N = o === 0 ? i : [""], T = qu(N), j = 0, O = 0, _ = 0; j < r; ++j)
    for (var k = 0, M = Yn(e, x + 1, x = zu(O = u[j])), D = e; k < T; ++k)
      (D = Fu(O > 0 ? N[k] + " " + M : X(M, /&\f/g, N[k]))) && (p[_++] = D);
  return ui(e, t, n, o === 0 ? li : d, p, f, g, y);
}
function my(e, t, n, r) {
  return ui(e, t, n, $u, bs(oy()), Yn(e, 2, -2), 0, r);
}
function oc(e, t, n, r, o) {
  return ui(e, t, n, ys, Yn(e, 0, r), Yn(e, r + 1, -1), r, o);
}
function Bu(e, t, n) {
  switch (ny(e, t)) {
    // color-adjust
    case 5103:
      return le + "print-" + e + e;
    // animation, animation-(delay|direction|duration|fill-mode|iteration-count|name|play-state|timing-function)
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    // text-decoration, filter, clip-path, backface-visibility, column, box-decoration-break
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    // background-clip, columns, column-(count|fill|gap|rule|rule-color|rule-style|rule-width|span|width)
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
    // mask, mask-image, mask-(mode|clip|size), mask-(repeat|origin), mask-position
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
      return le + e + e;
    // mask-composite
    case 4855:
      return le + e.replace("add", "source-over").replace("substract", "source-out").replace("intersect", "source-in").replace("exclude", "xor") + e;
    // tab-size
    case 4789:
      return co + e + e;
    // appearance, user-select, transform, hyphens, text-size-adjust
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return le + e + co + e + ke + e + e;
    // writing-mode
    case 5936:
      switch (Be(e, t + 11)) {
        // vertical-l(r)
        case 114:
          return le + e + ke + X(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
        // vertical-r(l)
        case 108:
          return le + e + ke + X(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
        // horizontal(-)tb
        case 45:
          return le + e + ke + X(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
      }
    // flex, flex-direction, scroll-snap-type, writing-mode
    case 6828:
    case 4268:
    case 2903:
      return le + e + ke + e + e;
    // order
    case 6165:
      return le + e + ke + "flex-" + e + e;
    // align-items
    case 5187:
      return le + e + X(e, /(\w+).+(:[^]+)/, le + "box-$1$2" + ke + "flex-$1$2") + e;
    // align-self
    case 5443:
      return le + e + ke + "flex-item-" + X(e, /flex-|-self/g, "") + (Xt(e, /flex-|baseline/) ? "" : ke + "grid-row-" + X(e, /flex-|-self/g, "")) + e;
    // align-content
    case 4675:
      return le + e + ke + "flex-line-pack" + X(e, /align-content|flex-|-self/g, "") + e;
    // flex-shrink
    case 5548:
      return le + e + ke + X(e, "shrink", "negative") + e;
    // flex-basis
    case 5292:
      return le + e + ke + X(e, "basis", "preferred-size") + e;
    // flex-grow
    case 6060:
      return le + "box-" + X(e, "-grow", "") + le + e + ke + X(e, "grow", "positive") + e;
    // transition
    case 4554:
      return le + X(e, /([^-])(transform)/g, "$1" + le + "$2") + e;
    // cursor
    case 6187:
      return X(X(X(e, /(zoom-|grab)/, le + "$1"), /(image-set)/, le + "$1"), e, "") + e;
    // background, background-image
    case 5495:
    case 3959:
      return X(e, /(image-set\([^]*)/, le + "$1$`$1");
    // justify-content
    case 4968:
      return X(X(e, /(.+:)(flex-)?(.*)/, le + "box-pack:$3" + ke + "flex-pack:$3"), /space-between/, "justify") + le + e + e;
    // justify-self
    case 4200:
      if (!Xt(e, /flex-|baseline/)) return ke + "grid-column-align" + Yn(e, t) + e;
      break;
    // grid-template-(columns|rows)
    case 2592:
    case 3360:
      return ke + X(e, "template-", "") + e;
    // grid-(row|column)-start
    case 4384:
    case 3616:
      return n && n.some(function(r, o) {
        return t = o, Xt(r.props, /grid-\w+-end/);
      }) ? ~qo(e + (n = n[t].value), "span", 0) ? e : ke + X(e, "-start", "") + e + ke + "grid-row-span:" + (~qo(n, "span", 0) ? Xt(n, /\d+/) : +Xt(n, /\d+/) - +Xt(e, /\d+/)) + ";" : ke + X(e, "-start", "") + e;
    // grid-(row|column)-end
    case 4896:
    case 4128:
      return n && n.some(function(r) {
        return Xt(r.props, /grid-\w+-start/);
      }) ? e : ke + X(X(e, "-end", "-span"), "span ", "") + e;
    // (margin|padding)-inline-(start|end)
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return X(e, /(.+)-inline(.+)/, le + "$1$2") + e;
    // (min|max)?(width|height|inline-size|block-size)
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (_t(e) - 1 - t > 6)
        switch (Be(e, t + 1)) {
          // (m)ax-content, (m)in-content
          case 109:
            if (Be(e, t + 4) !== 45)
              break;
          // (f)ill-available, (f)it-content
          case 102:
            return X(e, /(.+:)(.+)-([^]+)/, "$1" + le + "$2-$3$1" + co + (Be(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
          // (s)tretch
          case 115:
            return ~qo(e, "stretch", 0) ? Bu(X(e, "stretch", "fill-available"), t, n) + e : e;
        }
      break;
    // grid-(column|row)
    case 5152:
    case 5920:
      return X(e, /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/, function(r, o, i, u, d, p, f) {
        return ke + o + ":" + i + f + (u ? ke + o + "-span:" + (d ? p : +p - +i) + f : "") + e;
      });
    // position: sticky
    case 4949:
      if (Be(e, t + 6) === 121)
        return X(e, ":", ":" + le) + e;
      break;
    // display: (flex|inline-flex|grid|inline-grid)
    case 6444:
      switch (Be(e, Be(e, 14) === 45 ? 18 : 11)) {
        // (inline-)?fle(x)
        case 120:
          return X(e, /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/, "$1" + le + (Be(e, 14) === 45 ? "inline-" : "") + "box$3$1" + le + "$2$3$1" + ke + "$2box$3") + e;
        // (inline-)?gri(d)
        case 100:
          return X(e, ":", ":" + ke) + e;
      }
      break;
    // scroll-margin, scroll-margin-(top|right|bottom|left)
    case 5719:
    case 2647:
    case 2135:
    case 3927:
    case 2391:
      return X(e, "scroll-", "scroll-snap-") + e;
  }
  return e;
}
function Zo(e, t) {
  for (var n = "", r = 0; r < e.length; r++)
    n += t(e[r], r, e, t) || "";
  return n;
}
function fy(e, t, n, r) {
  switch (e.type) {
    case ty:
      if (e.children.length) break;
    case Qh:
    case ey:
    case ys:
      return e.return = e.return || e.value;
    case $u:
      return "";
    case Uu:
      return e.return = e.value + "{" + Zo(e.children, r) + "}";
    case li:
      if (!_t(e.value = e.props.join(","))) return "";
  }
  return _t(n = Zo(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
function gy(e) {
  var t = qu(e);
  return function(n, r, o, i) {
    for (var u = "", d = 0; d < t; d++)
      u += e[d](n, r, o, i) || "";
    return u;
  };
}
function hy(e) {
  return function(t) {
    t.root || (t = t.return) && e(t);
  };
}
function yy(e, t, n, r) {
  if (e.length > -1 && !e.return)
    switch (e.type) {
      case ys:
        e.return = Bu(e.value, e.length, n);
        return;
      case Uu:
        return Zo([rn(e, { value: X(e.value, "@", "@" + le) })], r);
      case li:
        if (e.length)
          return ry(n = e.props, function(o) {
            switch (Xt(o, r = /(::plac\w+|:read-\w+)/)) {
              // :read-(only|write)
              case ":read-only":
              case ":read-write":
                tr(rn(e, { props: [X(o, /:(read-\w+)/, ":" + co + "$1")] })), tr(rn(e, { props: [o] })), Ga(e, { props: nc(n, r) });
                break;
              // :placeholder
              case "::placeholder":
                tr(rn(e, { props: [X(o, /:(plac\w+)/, ":" + le + "input-$1")] })), tr(rn(e, { props: [X(o, /:(plac\w+)/, ":" + co + "$1")] })), tr(rn(e, { props: [X(o, /:(plac\w+)/, ke + "input-$1")] })), tr(rn(e, { props: [o] })), Ga(e, { props: nc(n, r) });
                break;
            }
            return "";
          });
    }
}
var ce = { env: { NODE_ENV: "production" } }, Sa, Ta;
const Kn = typeof ce < "u" && ce.env !== void 0 && (ce.env.REACT_APP_SC_ATTR || ce.env.SC_ATTR) || "data-styled", Wu = "active", Gu = "data-styled-version", pi = "6.4.2", xs = `/*!sc*/
`, uo = typeof window < "u" && typeof document < "u";
function ic(e) {
  if (typeof ce < "u" && ce.env !== void 0) {
    const t = ce.env[e];
    if (t !== void 0 && t !== "") return t !== "false";
  }
}
const by = !!(typeof SC_DISABLE_SPEEDY == "boolean" ? SC_DISABLE_SPEEDY : (Ta = (Sa = ic("REACT_APP_SC_DISABLE_SPEEDY")) !== null && Sa !== void 0 ? Sa : ic("SC_DISABLE_SPEEDY")) !== null && Ta !== void 0 ? Ta : typeof ce < "u" && ce.env !== void 0 && ce.env.NODE_ENV !== "production"), xy = "sc-keyframes-", wy = {}, vy = ce.env.NODE_ENV !== "production" ? { 1: `Cannot create styled-component for component: %s.

`, 2: `Can't collect styles once you've consumed a \`ServerStyleSheet\`'s styles! \`ServerStyleSheet\` is a one off instance for each server-side render cycle.

- Are you trying to reuse it across renders?
- Are you accidentally calling collectStyles twice?

`, 3: `Streaming SSR is only supported in a Node.js environment; Please do not try to call this method in the browser.

`, 4: `The \`StyleSheetManager\` expects a valid target or sheet prop!

- Does this error occur on the client and is your target falsy?
- Does this error occur on the server and is the sheet falsy?

`, 5: `The clone method cannot be used on the client!

- Are you running in a client-like environment on the server?
- Are you trying to run SSR on the client?

`, 6: `Trying to insert a new style tag, but the given Node is unmounted!

- Are you using a custom target that isn't mounted?
- Does your document not have a valid head element?
- Have you accidentally removed a style tag manually?

`, 7: 'ThemeProvider: Please return an object from your "theme" prop function, e.g.\n\n```js\ntheme={() => ({})}\n```\n\n', 8: `ThemeProvider: Please make your "theme" prop an object.

`, 9: "Missing document `<head>`\n\n", 10: `Cannot find a StyleSheet instance. Usually this happens if there are multiple copies of styled-components loaded at once. Check out this issue for how to troubleshoot and fix the common cases where this situation can happen: https://github.com/styled-components/styled-components/issues/1941#issuecomment-417862021

`, 11: `_This error was replaced with a dev-time warning, it will be deleted for v4 final._ [createGlobalStyle] received children which will not be rendered. Please use the component without passing children elements.

`, 12: "It seems you are interpolating a keyframe declaration (%s) into an untagged string. Please wrap your string in the css\\`\\` helper which ensures the styles are injected correctly. See https://styled-components.com/docs/api#css\n\n", 13: `%s is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.

`, 14: `ThemeProvider: "theme" prop is required.

`, 15: "A stylis plugin has been supplied that is not named. We need a name for each plugin to be able to prevent styling collisions between different stylis configurations within the same app. Before you pass your plugin to `<StyleSheetManager stylisPlugins={[]}>`, please make sure each plugin is uniquely-named, e.g.\n\n```js\nObject.defineProperty(importedPlugin, 'name', { value: 'some-unique-name' });\n```\n\n", 16: `Reached the limit of how many styled components may be created at group %s.
You may only create up to 1,073,741,824 components. If you're creating components dynamically,
as for instance in your render method then you may be running into this limitation.

`, 17: `CSSStyleSheet could not be found on HTMLStyleElement.
Has styled-components' style tag been unmounted or altered by another script?

`, 18: `Accessing \`useTheme\` hook outside of a \`<ThemeProvider>\` element.

\`\`\`jsx
import { useTheme } from 'styled-components';
export function StyledCompoent({ children }) {
  const theme = useTheme();
  return <div style={{ width: theme.sizes.full }}>{children}</div>;
}

import { StyledComponent } from './StyledComponent';
import { theme } from './theme';
export function App() {
  return (
    <ThemeProvider theme={theme}>
      <StyledComponent />
    </ThemeProvider>
  );
}
\`\`\`

If you need access to the theme in an uncertain composition scenario, \`React.useContext(ThemeContext)\` will not emit an error if there is no \`ThemeProvider\` ancestor.
` } : {};
function xo(e, ...t) {
  return ce.env.NODE_ENV === "production" ? new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length > 0 ? ` Args: ${t.join(", ")}` : ""}`) : new Error((function(...n) {
    let r = n[0];
    const o = [];
    for (let i = 1, u = n.length; i < u; i += 1) o.push(n[i]);
    return o.forEach((i) => {
      r = r.replace(/%[a-z]/, i);
    }), r;
  })(vy[e], ...t).trim());
}
const Sy = 1 << 30;
let Wo = /* @__PURE__ */ new Map(), Qo = /* @__PURE__ */ new Map(), Go = 1;
const Eo = (e) => {
  if (Wo.has(e)) return Wo.get(e);
  for (; Qo.has(Go); ) Go++;
  const t = Go++;
  if (ce.env.NODE_ENV !== "production" && ((0 | t) < 0 || t > Sy)) throw xo(16, `${t}`);
  return Wo.set(e, t), Qo.set(t, e), t;
}, Ty = (e) => Qo.get(e), ky = (e, t) => {
  Go = t + 1, Wo.set(e, t), Qo.set(t, e);
}, ac = /invalid hook call/i, Ro = /* @__PURE__ */ new Set(), Vu = (e, t) => {
  if (ce.env.NODE_ENV !== "production") {
    const n = `The component ${e}${t ? ` with the id of "${t}"` : ""} has been created dynamically.
You may see this warning because you've called styled inside another component.
To resolve this only create new StyledComponents outside of any render method and function component.
See https://styled-components.com/docs/basics#define-styled-components-outside-of-the-render-method for more info.
`, r = console.error;
    try {
      let o = !0;
      console.error = (i, ...u) => {
        ac.test(i) ? (o = !1, Ro.delete(n)) : r(i, ...u);
      }, typeof te.useState == "function" && te.useState(null), o && !Ro.has(n) && (console.warn(n), Ro.add(n));
    } catch (o) {
      ac.test(o.message) && Ro.delete(n);
    } finally {
      console.error = r;
    }
  }
}, ws = Object.freeze([]), dr = Object.freeze({});
function Yu(e, t, n = dr) {
  return e.theme !== n.theme && e.theme || t || n.theme;
}
const Ay = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g, jy = /(^-|-$)/g;
function Ku(e) {
  return e.replace(Ay, "-").replace(jy, "");
}
const Ny = /(a)(d)/gi, sc = (e) => String.fromCharCode(e + (e > 25 ? 39 : 97));
function Xu(e) {
  let t, n = "";
  for (t = Math.abs(e); t > 52; t = t / 52 | 0) n = sc(t % 52) + n;
  return (sc(t % 52) + n).replace(Ny, "$1-$2");
}
const Ya = 5381, Bn = (e, t) => {
  let n = t.length;
  for (; n; ) e = 33 * e ^ t.charCodeAt(--n);
  return e;
}, Ju = (e) => Bn(Ya, e);
function Zu(e) {
  return Xu(Ju(e) >>> 0);
}
function vs(e) {
  return ce.env.NODE_ENV !== "production" && typeof e == "string" && e || e.displayName || e.name || "Component";
}
function Vo(e) {
  return typeof e == "string" && (ce.env.NODE_ENV === "production" || e.charAt(0) === e.charAt(0).toLowerCase());
}
function Cy(e) {
  return Vo(e) ? `styled.${e}` : `Styled(${vs(e)})`;
}
const Qu = Symbol.for("react.memo"), Oy = Symbol.for("react.forward_ref"), _y = { contextType: !0, defaultProps: !0, displayName: !0, getDerivedStateFromError: !0, getDerivedStateFromProps: !0, propTypes: !0, type: !0 }, Ey = { name: !0, length: !0, prototype: !0, caller: !0, callee: !0, arguments: !0, arity: !0 }, ed = { $$typeof: !0, compare: !0, defaultProps: !0, displayName: !0, propTypes: !0, type: !0 }, Ry = { [Oy]: { $$typeof: !0, render: !0, defaultProps: !0, displayName: !0, propTypes: !0 }, [Qu]: ed };
function lc(e) {
  return ("type" in (t = e) && t.type.$$typeof) === Qu ? ed : "$$typeof" in e ? Ry[e.$$typeof] : _y;
  var t;
}
const Dy = Object.defineProperty, Py = Object.getOwnPropertyNames, Iy = Object.getOwnPropertySymbols, Ly = Object.getOwnPropertyDescriptor, My = Object.getPrototypeOf, $y = Object.prototype;
function td(e, t, n) {
  if (typeof t != "string") {
    const r = My(t);
    r && r !== $y && td(e, r, n);
    const o = Py(t).concat(Iy(t)), i = lc(e), u = lc(t);
    for (let d = 0; d < o.length; ++d) {
      const p = o[d];
      if (!(p in Ey || n && n[p] || u && p in u || i && p in i)) {
        const f = Ly(t, p);
        try {
          Dy(e, p, f);
        } catch {
        }
      }
    }
  }
  return e;
}
function wo(e) {
  return typeof e == "function";
}
const Uy = Symbol.for("react.forward_ref");
function Ss(e) {
  return e != null && (typeof e == "object" || typeof e == "function") && e.$$typeof === Uy && "styledComponentId" in e;
}
function io(e, t) {
  return e && t ? e + " " + t : e || t || "";
}
function Ka(e, t) {
  return e.join("");
}
function Xn(e) {
  return e !== null && typeof e == "object" && e.constructor.name === Object.name && !("props" in e && e.$$typeof);
}
function Xa(e, t, n = !1) {
  if (!n && !Xn(e) && !Array.isArray(e)) return t;
  if (Array.isArray(t)) for (let r = 0; r < t.length; r++) e[r] = Xa(e[r], t[r]);
  else if (Xn(t)) for (const r in t) e[r] = Xa(e[r], t[r]);
  return e;
}
function nd(e, t) {
  Object.defineProperty(e, "toString", { value: t });
}
const zy = class {
  constructor(e) {
    this.groupSizes = new Uint32Array(512), this.length = 512, this.tag = e, this._cGroup = 0, this._cIndex = 0;
  }
  indexOfGroup(e) {
    if (e === this._cGroup) return this._cIndex;
    let t = this._cIndex;
    if (e > this._cGroup) for (let n = this._cGroup; n < e; n++) t += this.groupSizes[n];
    else for (let n = this._cGroup - 1; n >= e; n--) t -= this.groupSizes[n];
    return this._cGroup = e, this._cIndex = t, t;
  }
  insertRules(e, t) {
    if (e >= this.groupSizes.length) {
      const o = this.groupSizes, i = o.length;
      let u = i;
      for (; e >= u; ) if (u <<= 1, u < 0) throw xo(16, `${e}`);
      this.groupSizes = new Uint32Array(u), this.groupSizes.set(o), this.length = u;
      for (let d = i; d < u; d++) this.groupSizes[d] = 0;
    }
    let n = this.indexOfGroup(e + 1), r = 0;
    for (let o = 0, i = t.length; o < i; o++) this.tag.insertRule(n, t[o]) && (this.groupSizes[e]++, n++, r++);
    r > 0 && this._cGroup > e && (this._cIndex += r);
  }
  clearGroup(e) {
    if (e < this.length) {
      const t = this.groupSizes[e], n = this.indexOfGroup(e), r = n + t;
      this.groupSizes[e] = 0;
      for (let o = n; o < r; o++) this.tag.deleteRule(n);
      t > 0 && this._cGroup > e && (this._cIndex -= t);
    }
  }
  getGroup(e) {
    let t = "";
    if (e >= this.length || this.groupSizes[e] === 0) return t;
    const n = this.groupSizes[e], r = this.indexOfGroup(e), o = r + n;
    for (let i = r; i < o; i++) t += this.tag.getRule(i) + xs;
    return t;
  }
}, Fy = `style[${Kn}][${Gu}="${pi}"]`, qy = new RegExp(`^${Kn}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`), cc = (e) => typeof ShadowRoot < "u" && e instanceof ShadowRoot || "host" in e && e.nodeType === 11, Ja = (e) => {
  if (!e) return document;
  if (cc(e)) return e;
  if ("getRootNode" in e) {
    const t = e.getRootNode();
    if (cc(t)) return t;
  }
  return document;
}, Hy = (e, t, n) => {
  const r = n.split(",");
  let o;
  for (let i = 0, u = r.length; i < u; i++) (o = r[i]) && e.registerName(t, o);
}, By = (e, t) => {
  var n;
  const r = ((n = t.textContent) !== null && n !== void 0 ? n : "").split(xs), o = [];
  for (let i = 0, u = r.length; i < u; i++) {
    const d = r[i].trim();
    if (!d) continue;
    const p = d.match(qy);
    if (p) {
      const f = 0 | parseInt(p[1], 10), g = p[2];
      f !== 0 && (ky(g, f), Hy(e, g, p[3]), e.getTag().insertRules(f, o)), o.length = 0;
    } else o.push(d);
  }
}, ka = (e) => {
  const t = Ja(e.options.target).querySelectorAll(Fy);
  for (let n = 0, r = t.length; n < r; n++) {
    const o = t[n];
    o && o.getAttribute(Kn) !== Wu && (By(e, o), o.parentNode && o.parentNode.removeChild(o));
  }
};
let eo = !1;
function Wy() {
  if (eo !== !1) return eo;
  if (typeof document < "u") {
    const e = document.head.querySelector('meta[property="csp-nonce"]');
    if (e) return eo = e.nonce || e.getAttribute("content") || void 0;
    const t = document.head.querySelector('meta[name="sc-nonce"]');
    if (t) return eo = t.getAttribute("content") || void 0;
  }
  return eo = typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
const rd = (e, t) => {
  const n = document.head, r = e || n, o = document.createElement("style"), i = ((p) => {
    const f = Array.from(p.querySelectorAll(`style[${Kn}]`));
    return f[f.length - 1];
  })(r), u = i !== void 0 ? i.nextSibling : null;
  o.setAttribute(Kn, Wu), o.setAttribute(Gu, pi);
  const d = t || Wy();
  return d && o.setAttribute("nonce", d), r.insertBefore(o, u), o;
}, Gy = class {
  constructor(e, t) {
    this.element = rd(e, t), this.element.appendChild(document.createTextNode("")), this.sheet = ((n) => {
      var r;
      if (n.sheet) return n.sheet;
      const o = (r = n.getRootNode().styleSheets) !== null && r !== void 0 ? r : document.styleSheets;
      for (let i = 0, u = o.length; i < u; i++) {
        const d = o[i];
        if (d.ownerNode === n) return d;
      }
      throw xo(17);
    })(this.element), this.length = 0;
  }
  insertRule(e, t) {
    try {
      return this.sheet.insertRule(t, e), this.length++, !0;
    } catch {
      return !1;
    }
  }
  deleteRule(e) {
    this.sheet.deleteRule(e), this.length--;
  }
  getRule(e) {
    const t = this.sheet.cssRules[e];
    return t && t.cssText ? t.cssText : "";
  }
}, Vy = class {
  constructor(e, t) {
    this.element = rd(e, t), this.nodes = this.element.childNodes, this.length = 0;
  }
  insertRule(e, t) {
    if (e <= this.length && e >= 0) {
      const n = document.createTextNode(t);
      return this.element.insertBefore(n, this.nodes[e] || null), this.length++, !0;
    }
    return !1;
  }
  deleteRule(e) {
    this.element.removeChild(this.nodes[e]), this.length--;
  }
  getRule(e) {
    return e < this.length ? this.nodes[e].textContent : "";
  }
};
let uc = uo;
const Yy = { isServer: !uo, useCSSOMInjection: !by };
class vo {
  static registerId(t) {
    return Eo(t);
  }
  constructor(t = dr, n = {}, r) {
    this.options = Object.assign(Object.assign({}, Yy), t), this.gs = n, this.keyframeIds = /* @__PURE__ */ new Set(), this.names = new Map(r), this.server = !!t.isServer, !this.server && uo && uc && (uc = !1, ka(this)), nd(this, () => ((o) => {
      const i = o.getTag(), { length: u } = i;
      let d = "";
      for (let p = 0; p < u; p++) {
        const f = Ty(p);
        if (f === void 0) continue;
        const g = o.names.get(f);
        if (g === void 0 || !g.size) continue;
        const y = i.getGroup(p);
        if (y.length === 0) continue;
        const x = Kn + ".g" + p + '[id="' + f + '"]';
        let N = "";
        for (const T of g) T.length > 0 && (N += T + ",");
        d += y + x + '{content:"' + N + '"}' + xs;
      }
      return d;
    })(this));
  }
  rehydrate() {
    !this.server && uo && ka(this);
  }
  reconstructWithOptions(t, n = !0) {
    const r = new vo(Object.assign(Object.assign({}, this.options), t), this.gs, n && this.names || void 0);
    return r.keyframeIds = new Set(this.keyframeIds), !this.server && uo && t.target !== this.options.target && Ja(this.options.target) !== Ja(t.target) && ka(r), r;
  }
  allocateGSInstance(t) {
    return this.gs[t] = (this.gs[t] || 0) + 1;
  }
  getTag() {
    return this.tag || (this.tag = (t = (({ useCSSOMInjection: n, target: r, nonce: o }) => n ? new Gy(r, o) : new Vy(r, o))(this.options), new zy(t)));
    var t;
  }
  hasNameForId(t, n) {
    var r, o;
    return (o = (r = this.names.get(t)) === null || r === void 0 ? void 0 : r.has(n)) !== null && o !== void 0 && o;
  }
  registerName(t, n) {
    Eo(t), t.startsWith(xy) && this.keyframeIds.add(t);
    const r = this.names.get(t);
    r ? r.add(n) : this.names.set(t, /* @__PURE__ */ new Set([n]));
  }
  insertRules(t, n, r) {
    this.registerName(t, n), this.getTag().insertRules(Eo(t), r);
  }
  clearNames(t) {
    this.names.has(t) && this.names.get(t).clear();
  }
  clearRules(t) {
    this.getTag().clearGroup(Eo(t)), this.clearNames(t);
  }
  clearTag() {
    this.tag = void 0;
  }
}
const od = /* @__PURE__ */ new WeakSet(), Ky = { animationIterationCount: 1, aspectRatio: 1, borderImageOutset: 1, borderImageSlice: 1, borderImageWidth: 1, columnCount: 1, columns: 1, flex: 1, flexGrow: 1, flexShrink: 1, gridRow: 1, gridRowEnd: 1, gridRowSpan: 1, gridRowStart: 1, gridColumn: 1, gridColumnEnd: 1, gridColumnSpan: 1, gridColumnStart: 1, fontWeight: 1, lineHeight: 1, opacity: 1, order: 1, orphans: 1, scale: 1, tabSize: 1, widows: 1, zIndex: 1, zoom: 1, WebkitLineClamp: 1, fillOpacity: 1, floodOpacity: 1, stopOpacity: 1, strokeDasharray: 1, strokeDashoffset: 1, strokeMiterlimit: 1, strokeOpacity: 1, strokeWidth: 1 };
function Xy(e, t) {
  return t == null || typeof t == "boolean" || t === "" ? "" : typeof t != "number" || t === 0 || e in Ky || e.startsWith("--") ? String(t).trim() : t + "px";
}
const zn = 47;
function dc(e) {
  if (e.charCodeAt(0) === 45 && e.charCodeAt(1) === 45) return e;
  let t = "";
  for (let n = 0; n < e.length; n++) {
    const r = e.charCodeAt(n);
    t += r >= 65 && r <= 90 ? "-" + String.fromCharCode(r + 32) : e[n];
  }
  return t.startsWith("ms-") ? "-" + t : t;
}
const Jy = Symbol.for("sc-keyframes");
function Za(e) {
  return typeof e == "object" && e !== null && Jy in e;
}
function id(e) {
  return wo(e) && !(e.prototype && e.prototype.isReactComponent);
}
const ad = (e) => e == null || e === !1 || e === "", Zy = Symbol.for("react.client.reference");
function pc(e) {
  return e.$$typeof === Zy;
}
function mc(e) {
  const t = e.$$id, n = (t && t.includes("#") ? t.split("#").pop() : t) || e.name || "unknown";
  console.warn(`Interpolating a client component (${n}) as a selector is not supported in server components. The component selector pattern requires access to the component's internal class name, which is not available across the server/client boundary. Use a plain CSS class selector instead.`);
}
function sd(e, t) {
  for (const n in e) {
    const r = e[n];
    e.hasOwnProperty(n) && !ad(r) && (Array.isArray(r) && od.has(r) || wo(r) ? t.push(dc(n) + ":", r, ";") : Xn(r) ? (t.push(n + " {"), sd(r, t), t.push("}")) : t.push(dc(n) + ": " + Xy(n, r) + ";"));
  }
}
function sn(e, t, n, r, o = []) {
  if (ad(e)) return o;
  const i = typeof e;
  if (i === "string") return o.push(e), o;
  if (i === "function") {
    if (pc(e)) return ce.env.NODE_ENV !== "production" && mc(e), o;
    if (id(e) && t) {
      const u = e(t);
      return ce.env.NODE_ENV === "production" || typeof u != "object" || Array.isArray(u) || Za(u) || Xn(u) || u === null || console.error(`${vs(e)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), sn(u, t, n, r, o);
    }
    return o.push(e), o;
  }
  if (Array.isArray(e)) {
    for (let u = 0; u < e.length; u++) sn(e[u], t, n, r, o);
    return o;
  }
  return Ss(e) ? (o.push(`.${e.styledComponentId}`), o) : Za(e) ? (n ? (e.inject(n, r), o.push(e.getName(r))) : o.push(e), o) : pc(e) ? (ce.env.NODE_ENV !== "production" && mc(e), o) : Xn(e) ? e.toString !== Object.prototype.toString ? (o.push(e.toString()), o) : (sd(e, o), o) : (o.push(e.toString()), o);
}
const Qy = Ju(pi);
class eb {
  constructor(t, n, r) {
    this.rules = t, this.componentId = n, this.baseHash = Bn(Qy, n), this.baseStyle = r, vo.registerId(n);
  }
  generateAndInjectStyles(t, n, r) {
    let o = this.baseStyle ? this.baseStyle.generateAndInjectStyles(t, n, r) : "";
    {
      let i = "";
      for (let u = 0; u < this.rules.length; u++) {
        const d = this.rules[u];
        if (typeof d == "string") i += d;
        else if (d) if (id(d)) {
          const p = d(t);
          typeof p == "string" ? i += p : p != null && p !== !1 && (ce.env.NODE_ENV === "production" || typeof p != "object" || Array.isArray(p) || Za(p) || Xn(p) || console.error(`${vs(d)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), i += Ka(sn(p, t, n, r)));
        } else i += Ka(sn(d, t, n, r));
      }
      if (i) {
        this.dynamicNameCache || (this.dynamicNameCache = /* @__PURE__ */ new Map());
        const u = r.hash ? r.hash + i : i;
        let d = this.dynamicNameCache.get(u);
        if (!d) {
          if (d = Xu(Bn(Bn(this.baseHash, r.hash), i) >>> 0), this.dynamicNameCache.size >= 200) {
            const p = this.dynamicNameCache.keys().next().value;
            p !== void 0 && this.dynamicNameCache.delete(p);
          }
          this.dynamicNameCache.set(u, d);
        }
        if (!n.hasNameForId(this.componentId, d)) {
          const p = r(i, "." + d, void 0, this.componentId);
          n.insertRules(this.componentId, d, p);
        }
        o = io(o, d);
      }
    }
    return o;
  }
}
const tb = /&/g;
function ld(e, t) {
  let n = 0;
  for (; --t >= 0 && e.charCodeAt(t) === 92; ) n++;
  return !(1 & ~n);
}
function Aa(e) {
  const t = e.length;
  let n = "", r = 0, o = 0, i = 0, u = !1, d = !1;
  for (let p = 0; p < t; p++) {
    const f = e.charCodeAt(p);
    if (i !== 0 || u || f !== zn || e.charCodeAt(p + 1) !== 42) if (u) f === 42 && e.charCodeAt(p + 1) === zn && (u = !1, p++);
    else if (f !== 34 && f !== 39 || ld(e, p)) {
      if (i === 0) if (f === 123) o++;
      else if (f === 125) {
        if (o--, o < 0) {
          d = !0;
          let g = p + 1;
          for (; g < t; ) {
            const y = e.charCodeAt(g);
            if (y === 59 || y === 10) break;
            g++;
          }
          g < t && e.charCodeAt(g) === 59 && g++, o = 0, p = g - 1, r = g;
          continue;
        }
        o === 0 && (n += e.substring(r, p + 1), r = p + 1);
      } else f === 59 && o === 0 && (n += e.substring(r, p + 1), r = p + 1);
    } else i === 0 ? i = f : i === f && (i = 0);
    else u = !0, p++;
  }
  return d || o !== 0 || i !== 0 ? (r < t && o === 0 && i === 0 && (n += e.substring(r)), n) : e;
}
function cd(e, t) {
  const n = t + " ", r = "," + n;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    if (i.type === "rule") {
      i.value = (n + i.value).replaceAll(",", r);
      const u = i.props, d = [];
      for (let p = 0; p < u.length; p++) d[p] = n + u[p];
      i.props = d;
    }
    Array.isArray(i.children) && i.type !== "@keyframes" && cd(i.children, t);
  }
  return e;
}
function nb({ options: e = dr, plugins: t = ws } = dr) {
  let n, r, o;
  const i = (x, N, T) => T.startsWith(r) && T.endsWith(r) && T.replaceAll(r, "").length > 0 ? `.${n}` : x, u = t.slice();
  u.push((x) => {
    x.type === li && x.value.includes("&") && (o || (o = new RegExp(`\\${r}\\b`, "g")), x.props[0] = x.props[0].replace(tb, r).replace(o, i));
  }), e.prefix && u.push(yy), u.push(fy);
  let d = [];
  const p = gy(u.concat(hy((x) => d.push(x)))), f = (x, N = "", T = "", j = "&") => {
    n = j, r = N, o = void 0;
    const O = (function(k) {
      const M = k.indexOf("//") !== -1, D = k.indexOf("}") !== -1;
      if (!M && !D) return k;
      if (!M) return Aa(k);
      const v = k.length;
      let C = "", A = 0, E = 0, q = 0, V = 0, I = 0, B = !1;
      for (; E < v; ) {
        const U = k.charCodeAt(E);
        if (U !== 34 && U !== 39 || ld(k, E)) if (q === 0) if (U === zn && E + 1 < v && k.charCodeAt(E + 1) === 42) {
          for (E += 2; E + 1 < v && (k.charCodeAt(E) !== 42 || k.charCodeAt(E + 1) !== zn); ) E++;
          E += 2;
        } else if (U !== 40) if (U !== 41) if (V > 0) E++;
        else if (U === 42 && E + 1 < v && k.charCodeAt(E + 1) === zn) C += k.substring(A, E), E += 2, A = E, B = !0;
        else if (U === zn && E + 1 < v && k.charCodeAt(E + 1) === zn) {
          for (C += k.substring(A, E); E < v && k.charCodeAt(E) !== 10; ) E++;
          A = E, B = !0;
        } else U === 123 ? I++ : U === 125 && I--, E++;
        else V > 0 && V--, E++;
        else V++, E++;
        else E++;
        else q === 0 ? q = U : q === U && (q = 0), E++;
      }
      return B ? (A < v && (C += k.substring(A)), I === 0 ? C : Aa(C)) : I === 0 ? k : Aa(k);
    })(x);
    let _ = py(T || N ? T + " " + N + " { " + O + " }" : O);
    return e.namespace && (_ = cd(_, e.namespace)), d = [], Zo(_, p), d;
  }, g = e;
  let y = Ya;
  for (let x = 0; x < t.length; x++) t[x].name || xo(15), y = Bn(y, t[x].name);
  return g != null && g.namespace && (y = Bn(y, g.namespace)), g != null && g.prefix && (y = Bn(y, "p")), f.hash = y !== Ya ? y.toString() : "", f;
}
const rb = new vo(), ob = nb(), ud = te.createContext({ shouldForwardProp: void 0, styleSheet: rb, stylis: ob, stylisPlugins: void 0 });
ud.Consumer;
function dd() {
  return te.useContext(ud);
}
const Ts = te.createContext(void 0);
Ts.Consumer;
const fc = Object.prototype.hasOwnProperty, ja = {};
function ib(e, t) {
  const n = typeof e != "string" ? "sc" : Ku(e);
  ja[n] = (ja[n] || 0) + 1;
  const r = n + "-" + Zu(pi + n + ja[n]);
  return t ? t + "-" + r : r;
}
let Na;
function ab(e, t, n) {
  const r = Ss(e), o = e, i = !Vo(e), { attrs: u = ws, componentId: d = ib(t.displayName, t.parentComponentId), displayName: p = Cy(e) } = t, f = t.displayName && t.componentId ? Ku(t.displayName) + "-" + t.componentId : t.componentId || d, g = r && o.attrs ? o.attrs.concat(u).filter(Boolean) : u;
  let { shouldForwardProp: y } = t;
  if (r && o.shouldForwardProp) {
    const j = o.shouldForwardProp;
    if (t.shouldForwardProp) {
      const O = t.shouldForwardProp;
      y = (_, k) => j(_, k) && O(_, k);
    } else y = j;
  }
  const x = new eb(n, f, r ? o.componentStyle : void 0);
  function N(j, O) {
    return (function(_, k, M) {
      const { attrs: D, componentStyle: v, defaultProps: C, foldedComponentIds: A, styledComponentId: E, target: q } = _, V = te.useContext(Ts), I = dd(), B = _.shouldForwardProp || I.shouldForwardProp;
      ce.env.NODE_ENV !== "production" && te.useDebugValue && te.useDebugValue(E);
      const U = Yu(k, V, C) || dr;
      let ne, J;
      {
        const de = te.useRef(null), W = de.current;
        if (W !== null && W[1] === U && W[2] === I.styleSheet && W[3] === I.stylis && W[7] === v && (function(pe, Z, Q) {
          const H = pe, Y = Z;
          let L = 0;
          for (const ve in Y) if (fc.call(Y, ve) && (L++, H[ve] !== Y[ve])) return !1;
          return L === Q;
        })(W[0], k, W[4])) ne = W[5], J = W[6];
        else {
          ne = (function(Z, Q, H) {
            const Y = Object.assign(Object.assign({}, Q), { className: void 0, theme: H }), L = Z.length > 1;
            for (let ve = 0; ve < Z.length; ve++) {
              const re = Z[ve], Xe = wo(re) ? re(L ? Object.assign({}, Y) : Y) : re;
              for (const we in Xe) we === "className" ? Y.className = io(Y.className, Xe[we]) : we === "style" ? Y.style = Object.assign(Object.assign({}, Y.style), Xe[we]) : we in Q && Q[we] === void 0 || (Y[we] = Xe[we]);
            }
            return "className" in Q && typeof Q.className == "string" && (Y.className = io(Y.className, Q.className)), Y;
          })(D, k, U), J = (function(Z, Q, H, Y) {
            const L = Z.generateAndInjectStyles(Q, H, Y);
            return ce.env.NODE_ENV !== "production" && te.useDebugValue && te.useDebugValue(L), L;
          })(v, ne, I.styleSheet, I.stylis);
          let pe = 0;
          for (const Z in k) fc.call(k, Z) && pe++;
          de.current = [k, U, I.styleSheet, I.stylis, pe, ne, J, v];
        }
      }
      ce.env.NODE_ENV !== "production" && _.warnTooManyClasses && _.warnTooManyClasses(J);
      const xe = ne.as || q, ee = (function(de, W, pe, Z) {
        const Q = {};
        for (const H in de) de[H] === void 0 || H[0] === "$" || H === "as" || H === "theme" && de.theme === pe || (H === "forwardedAs" ? Q.as = de.forwardedAs : Z && !Z(H, W) || (Q[H] = de[H], Z || ce.env.NODE_ENV !== "development" || Zh(H) || (Na || (Na = /* @__PURE__ */ new Set())).has(H) || !Vo(W) || W.includes("-") || (Na.add(H), console.warn(`styled-components: it looks like an unknown prop "${H}" is being sent through to the DOM, which will likely trigger a React console error. If you would like automatic filtering of unknown props, you can opt-into that behavior via \`<StyleSheetManager shouldForwardProp={...}>\` (connect an API like \`@emotion/is-prop-valid\`) or consider using transient props (\`$\` prefix for automatic filtering.)`))));
        return Q;
      })(ne, xe, U, B);
      let Ge = io(A, E);
      return J && (Ge += " " + J), ne.className && (Ge += " " + ne.className), ee[Vo(xe) && xe.includes("-") ? "class" : "className"] = Ge, M && (ee.ref = M), Oc(xe, ee);
    })(T, j, O);
  }
  N.displayName = p;
  let T = te.forwardRef(N);
  return T.attrs = g, T.componentStyle = x, T.displayName = p, T.shouldForwardProp = y, T.foldedComponentIds = r ? io(o.foldedComponentIds, o.styledComponentId) : "", T.styledComponentId = f, T.target = r ? o.target : e, Object.defineProperty(T, "defaultProps", { get() {
    return this._foldedDefaultProps;
  }, set(j) {
    this._foldedDefaultProps = r ? (function(O, ..._) {
      for (const k of _) Xa(O, k, !0);
      return O;
    })({}, o.defaultProps, j) : j;
  } }), ce.env.NODE_ENV !== "production" && (Vu(p, f), T.warnTooManyClasses = /* @__PURE__ */ ((j, O) => {
    let _ = {}, k = !1;
    return (M) => {
      !k && (_[M] = !0, Object.keys(_).length >= 200) && (console.warn(`Over 200 classes were generated for component ${j}${O ? ` with the id of "${O}"` : ""}.
Consider using the attrs method, together with a style object for frequently changed styles.
Example:
  const Component = styled.div.attrs(props => ({
    style: {
      background: props.background,
    },
  }))\`width: 100%;\`

  <Component />`), k = !0, _ = {});
    };
  })(p, f)), nd(T, () => `.${T.styledComponentId}`), i && td(T, e, { attrs: !0, componentStyle: !0, displayName: !0, foldedComponentIds: !0, shouldForwardProp: !0, styledComponentId: !0, target: !0 }), T;
}
var sb = /* @__PURE__ */ new Set(["a", "abbr", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "blockquote", "body", "button", "br", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "menu", "meter", "nav", "object", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "slot", "small", "span", "strong", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "foreignObject", "g", "image", "line", "linearGradient", "marker", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "switch", "symbol", "text", "textPath", "tspan", "use"]);
function gc(e, t) {
  const n = [e[0]];
  for (let r = 0, o = t.length; r < o; r += 1) n.push(t[r], e[r + 1]);
  return n;
}
const hc = (e) => (od.add(e), e);
function ks(e, ...t) {
  if (wo(e) || Xn(e)) return hc(sn(gc(ws, [e, ...t])));
  const n = e;
  return t.length === 0 && n.length === 1 && typeof n[0] == "string" ? sn(n) : hc(sn(gc(n, t)));
}
function Qa(e, t, n = dr) {
  if (!t) throw xo(1, t);
  const r = (o, ...i) => e(t, n, ks(o, ...i));
  return r.attrs = (o) => Qa(e, t, Object.assign(Object.assign({}, n), { attrs: Array.prototype.concat(n.attrs, o).filter(Boolean) })), r.withConfig = (o) => Qa(e, t, Object.assign(Object.assign({}, n), o)), r;
}
const pd = (e) => Qa(ab, e), be = pd;
sb.forEach((e) => {
  be[e] = pd(e);
});
class lb {
  constructor(t, n) {
    this.instanceRules = /* @__PURE__ */ new Map(), this.rules = t, this.componentId = n, this.isStatic = (function(r) {
      for (let o = 0; o < r.length; o += 1) {
        const i = r[o];
        if (wo(i) && !Ss(i)) return !1;
      }
      return !0;
    })(t), vo.registerId(this.componentId);
  }
  removeStyles(t, n) {
    this.instanceRules.delete(t), this.rebuildGroup(n);
  }
  renderStyles(t, n, r, o) {
    const i = this.componentId;
    if (this.isStatic) {
      if (r.hasNameForId(i, i + t)) this.instanceRules.has(t) || this.computeRules(t, n, r, o);
      else {
        const d = this.computeRules(t, n, r, o);
        r.insertRules(i, d.name, d.rules);
      }
      return;
    }
    const u = this.instanceRules.get(t);
    if (this.computeRules(t, n, r, o), !r.server && u) {
      const d = u.rules, p = this.instanceRules.get(t).rules;
      if (d.length === p.length) {
        let f = !0;
        for (let g = 0; g < d.length; g++) if (d[g] !== p[g]) {
          f = !1;
          break;
        }
        if (f) return;
      }
    }
    this.rebuildGroup(r);
  }
  computeRules(t, n, r, o) {
    const i = Ka(sn(this.rules, n, r, o)), u = { name: this.componentId + t, rules: o(i, "") };
    return this.instanceRules.set(t, u), u;
  }
  rebuildGroup(t) {
    const n = this.componentId;
    t.clearRules(n);
    for (const r of this.instanceRules.values()) t.insertRules(n, r.name, r.rules);
  }
}
function mi(e, ...t) {
  const n = ks(e, ...t), r = `sc-global-${Zu(JSON.stringify(n))}`, o = new lb(n, r);
  ce.env.NODE_ENV !== "production" && Vu(r);
  const i = (d) => {
    const p = dd(), f = te.useContext(Ts);
    let g;
    {
      const y = te.useRef(null);
      y.current === null && (y.current = p.styleSheet.allocateGSInstance(r)), g = y.current;
    }
    ce.env.NODE_ENV !== "production" && te.Children.count(d.children) && console.warn(`The global style component ${r} was given child JSX. createGlobalStyle does not render children.`), ce.env.NODE_ENV !== "production" && n.some((y) => typeof y == "string" && y.indexOf("@import") !== -1) && console.warn("Please do not use @import CSS syntax in createGlobalStyle at this time, as the CSSOM APIs we use in production do not handle it well. Instead, we recommend using a library such as react-helmet to inject a typical <link> meta tag to the stylesheet, or simply embedding it manually in your index.html <head> section for a simpler app."), p.styleSheet.server && u(g, d, p.styleSheet, f, p.stylis);
    {
      const y = o.isStatic ? [g, p.styleSheet, o] : [g, d, p.styleSheet, f, p.stylis, o], x = te.useRef(o);
      te.useLayoutEffect(() => {
        p.styleSheet.server || (x.current !== o && (p.styleSheet.clearRules(r), x.current = o), u(g, d, p.styleSheet, f, p.stylis));
      }, y), te.useLayoutEffect(() => () => {
        p.styleSheet.server || o.removeStyles(g, p.styleSheet);
      }, [g, p.styleSheet, o]);
    }
    return p.styleSheet.server && o.instanceRules.delete(g), null;
  };
  function u(d, p, f, g, y) {
    if (o.isStatic) o.renderStyles(d, wy, f, y);
    else {
      const x = Object.assign(Object.assign({}, p), { theme: Yu(p, g, i.defaultProps) });
      o.renderStyles(d, x, f, y);
    }
  }
  return te.memo(i);
}
ce.env.NODE_ENV !== "production" && typeof navigator < "u" && navigator.product === "ReactNative" && console.warn(`It looks like you've imported 'styled-components' on React Native.
Perhaps you're looking to import 'styled-components/native'?
Read more about this at https://styled-components.com/docs/basics#react-native`);
const Do = `__sc-${Kn}__`;
ce.env.NODE_ENV !== "production" && ce.env.NODE_ENV !== "test" && typeof window < "u" && (window[Do] || (window[Do] = 0), window[Do] === 1 && console.warn(`It looks like there are several instances of 'styled-components' initialized in this application. This may cause dynamic styles to not render properly, errors during the rehydration process, a missing theme prop, and makes your application bigger without good reason.

See https://styled-components.com/docs/faqs#why-am-i-getting-a-warning-about-several-instances-of-module-on-the-page for more info.`), window[Do] += 1);
const So = ({ href: e = null }) => (
  // @ts-ignore
  /* @__PURE__ */ l.jsx(Pt, { label: "Apply now", ariaLabel: "Apply now", href: e, color: "gold" })
);
So.propTypes = {
  href: h.string
};
h.string;
function As({ message: e, type: t }) {
  const [n, r] = Oe(""), i = {
    error: {
      className: "alert-danger",
      icon: "fa-exclamation-triangle",
      ariaLabel: "Error"
    },
    info: {
      className: "alert-info",
      icon: "fa-info-circle",
      ariaLabel: "Information"
    }
  }[t];
  return /* @__PURE__ */ l.jsxs(
    "div",
    {
      "data-testid": "message-alert",
      className: `alert ${i.className}`,
      role: "alert",
      style: {
        display: n,
        position: "sticky",
        top: 0,
        zIndex: 100
      },
      children: [
        /* @__PURE__ */ l.jsx("div", { className: "alert-icon", children: /* @__PURE__ */ l.jsx(
          "span",
          {
            "aria-label": i.ariaLabel,
            className: `fa fa-icon ${i.icon}`
          }
        ) }),
        /* @__PURE__ */ l.jsx("div", { className: "alert-content", children: e }),
        /* @__PURE__ */ l.jsx("div", { className: "alert-close", children: /* @__PURE__ */ l.jsx(
          "button",
          {
            type: "button",
            className: "btn btn-circle btn-circle-alt-black close",
            "aria-label": "Close",
            onClick: () => r("none"),
            children: /* @__PURE__ */ l.jsx("i", { className: "fas fa-times" })
          }
        ) })
      ]
    }
  );
}
As.propTypes = {
  type: h.oneOf(["error", "info"]).isRequired,
  message: h.string.isRequired
};
function md({ message: e }) {
  return /* @__PURE__ */ l.jsx(As, { message: e, type: "error" });
}
function cb({ message: e }) {
  return /* @__PURE__ */ l.jsx(As, { message: e, type: "info" });
}
const ub = be.div`
  --width: 100px;
  --color: red;

  width: calc(var(--width) + 0px);
  height: calc((var(--width) / 3) - 10px);
  // position: absolute;
  // top: 50%;
  // left: 50%;
  transform: translateX(-50%) translateY(-50%);

  .ball-loader-ball {
    will-change: transform;

    height: calc((var(--width) / 3) - 10px);
    width: calc((var(--width) / 3) - 10px);

    border-radius: 50%;
    background-color: lightBlue;
    position: absolute;
    -webkit-animation: grow 1s ease-in-out infinite alternate;
    animation: grow 1s ease-in-out infinite alternate;

    &.ball1 {
      left: 0;
      transform-origin: 100% 50%;
    }
    &.ball2 {
      left: 50%;
      transform: translateX(-50%) scale(1);
      animation-delay: 0.33s;
    }
    &.ball3 {
      right: 0;
      animation-delay: 0.66s;
    }
  }

  @keyframes grow {
    to {
      transform: translateX(-50%) scale(0);
    }
  }
`;
function fd() {
  return /* @__PURE__ */ l.jsxs(ub, { "data-testid": "loader", className: "container ball-loader mt-4", children: [
    /* @__PURE__ */ l.jsx("div", { className: "ball-loader-ball ball1" }),
    /* @__PURE__ */ l.jsx("div", { className: "ball-loader-ball ball2" }),
    /* @__PURE__ */ l.jsx("div", { className: "ball-loader-ball ball3" })
  ] });
}
h.shape({
  color: h.oneOf(["gold", "maroon", "gray", "dark"]),
  content: h.shape({
    icon: h.string,
    header: h.string,
    body: h.string
  })
});
const gd = h.shape({
  ariaLabel: h.string,
  color: h.oneOf(["gold", "maroon", "gray", "dark"]),
  icon: h.string,
  href: h.string,
  label: h.string,
  onClick: h.func,
  size: h.oneOf(["default", "small", "xsmall"])
}), js = {
  url: h.string,
  altText: h.string,
  cssClass: h.arrayOf(h.string)
}, hd = {
  text: h.string,
  cssClass: h.arrayOf(h.string)
}, Ns = {
  type: h.oneOf(["video", "youtube"]),
  url: h.string,
  altText: h.string,
  vttUrl: h.string,
  title: h.string
}, db = {
  url: h.string,
  text: h.string,
  isActive: h.bool
}, Jt = h.shape({
  ...js
}), ei = h.shape({
  ...hd
}), pb = h.shape({
  ...Ns
}), ln = h.shape({
  ...db
}), yd = h.shape({
  id: h.string,
  sourceType: h.oneOf(["api", "shared-data-source", "static-json"]),
  // default `api`
  sharedDataSourceId: h.string,
  // only if `dataSourceType == "shared-data-source"``
  data: h.arrayOf(h.object),
  // only if `dataSourceType == "static-json"``
  apiUrl: h.string
  // only if `dataSourceType == "api"``
}), es = h.shape({
  text: h.string,
  url: h.string
}), Mn = h.shape({
  icon: h.arrayOf(h.string),
  title: h.string,
  content: h.string,
  buttonLink: gd
}), ts = h.arrayOf(
  h.shape({
    title: h.string,
    url: h.string
  })
), bd = h.shape({
  career: ln,
  growth: h.oneOfType([h.number, h.string]),
  medianSalary: h.string,
  brightOutlook: h.bool,
  greenOccupation: h.bool
}), mb = {
  hideCollegeSchool: h.bool,
  defaultView: h.oneOf(["list-view", "grid-view"]),
  cardDefaultImage: Jt
}, fb = h.shape({
  ...mb
}), Cs = {
  atAGlance: h.bool,
  applicationRequirements: h.bool,
  changeMajorRequirements: h.bool,
  nextSteps: h.bool,
  affordingCollege: h.bool,
  flexibleDegreeOptions: h.bool,
  careerOutlook: h.bool,
  exampleCareers: h.bool,
  customizeYourCollegeExperience: h.bool,
  globalOpportunity: h.bool,
  attendOnline: h.bool,
  whyChooseAsu: h.bool,
  programContactInfo: h.bool,
  externalAnchors: h.arrayOf(
    h.shape({
      targetIdName: h.string,
      text: h.string
    })
  )
}, nr = h.shape({
  image: Jt,
  title: h.string,
  text: h.string,
  button: gd
}), yc = h.shape({
  faculty: nr,
  programs: nr,
  research: nr,
  inclusion: nr,
  mentors: nr,
  honors: nr
}), xd = {
  hide: h.bool,
  sectionIntroText: h.string,
  cards: yc,
  defaultCards: yc
};
h.shape({
  ...Cs
});
const Ca = h.shape({
  id: h.oneOfType([h.string, h.number]),
  value: h.string
}), wd = h.shape({
  locations: h.arrayOf(Ca),
  asuLocals: h.arrayOf(Ca),
  acceleratedConcurrent: Ca
}), gb = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6"
}, vd = Object.values(gb), bc = {
  offeredBy: { icon: "university", title: "Offered by" },
  locations: { icon: "map-marker-alt", title: "Location" },
  firstRequirementMathCourse: {
    icon: "pencil-alt",
    title: "First Required math Course"
  },
  mathIntensity: { icon: "calculator", title: "Math intensity" },
  timeCommitment: { icon: "calendar-alt", title: "Time commitment" },
  stemOptText: { icon: "star", title: "STEM-OPT extension eligible" }
}, Sd = "grid-view", ns = "list-view", Td = "degree-list-programs", kd = "Sorry, Something went wrong.", hb = "STEM-OPT for international students on F-1 visas", yb = `This degree is not found.
  This may be a temporary issue. Please try again in 5 minutes.
  If the issue persists, the degree may no longer be available.`, bb = Hh(), xb = (e) => {
  const t = e || bb, n = `${t}/assets/img/detail-page`, r = `${t}/assets/img/listing-page`, o = {
    dataSource: void 0,
    introContent: {
      image: {
        url: `${n}/intro.jpg`,
        altText: "Detail Page Degree"
      }
    },
    hero: {
      image: {
        url: `${n}/hero.jpg`,
        altText: "Detail Page Degree",
        size: "medium"
      },
      title: {
        text: "Detail Page Degree",
        color: "black",
        highlightColor: "gold",
        maxWidth: "100%"
      }
    },
    nextSteps: {
      cards: {
        learnMore: {
          icon: ["fas", "info-circle"],
          title: "Learn more about our programs",
          content: "Tell us what type of student you are and we'll get you the information you need.",
          buttonLink: {
            label: "Request information",
            ariaLabel: "Request information",
            color: "maroon",
            href: "https://admission.asu.edu/contact/request-info"
          }
        },
        apply: {
          icon: ["fas", "file-alt"],
          title: "Apply to program",
          content: "Arizona State University invites first-year, transfer, international, graduate and online students to apply for admission using our online application.",
          buttonLink: {
            label: "Apply now",
            ariaLabel: "Apply now",
            color: "maroon",
            href: "https://admission.asu.edu/apply"
          }
        },
        visit: {
          icon: ["fas", "map-marker-alt"],
          title: "Visit our campus",
          content: "An Experience ASU visit includes a presentation on admissions, scholarships and financial aid, student housing, getting involved on campus and much more.You will also go on a student-led walking tour of campus.",
          buttonLink: {
            label: "Schedule a visit",
            ariaLabel: "Schedule a visit",
            color: "maroon",
            href: "https://visit.asu.edu/"
          }
        }
      }
    },
    whyChooseAsu: {
      sectionIntroText: "ASU offers students excellent academics and unique opportunities to customize your college experience and give you an edge, including undergraduate research, internships, access to state-of-the-art facilities, and opportunities to work with world-class faculty and scientists.",
      cards: {
        faculty: {
          image: {
            url: `${n}/customize-faculty-600.jpg`,
            altText: "World-class faculty"
          },
          title: "World-class faculty",
          text: "The ASU faculty is at the forefront nationally in advancing research and discovery. Our faculty members inspire new ways of thinking, innovating and solving problems socially, culturally and economically in our region and in the international community.",
          button: {
            label: "Faculty excellence",
            color: "maroon",
            href: "https://www.asu.edu/academics/faculty-excellence"
          }
        },
        programs: {
          image: {
            url: `${n}/customize-programs-600.jpg`,
            altText: "Highly ranked programs"
          },
          title: "Highly ranked programs",
          text: "A leading service ranking the excellence and innovation of the nation’s top universities, U.S. News & World Report rates many ASU programs among the top 25 in the country, including more than thirty programs ranked in the nation's top 10.",
          button: {
            label: "ASU rankings",
            color: "maroon",
            href: "https://www.asu.edu/rankings"
          }
        },
        research: {
          image: {
            url: `${n}/customize-research-600.jpg`,
            altText: "Research opportunities"
          },
          title: "Research opportunities",
          text: "Students have the opportunity to work with mentors who are experts in their fields and establish professional connections that may last a lifetime. Engage in meaningful research and gain experience that may make you more competitive in the job market.",
          button: {
            label: "Research opportunities",
            color: "maroon",
            href: "https://provost.asu.edu/uresearch"
          }
        },
        inclusion: {
          image: {
            url: `${n}/customize-inclusion-600.jpg`,
            altText: "An inclusive environment"
          },
          title: "An inclusive environment",
          text: "ASU defines our success not by whom we exclude, but by whom we include and how our students succeed. Our educational programs are designed to broaden access to a quality education and support our students’ success.",
          button: {
            label: "ASU Charter",
            color: "maroon",
            href: "https://www.asu.edu/about/charter-mission"
          }
        },
        mentors: {
          image: {
            url: `${n}/customize-mentor-600.jpg`,
            altText: "Career Services"
          },
          title: "Career Services",
          text: "All students have access to ASU’s full-service career resources center. Get help writing your cover letter and building your resume, learn job interview skills, land an internship, and connect with hundreds of employers who are actively recruiting ASU graduates.",
          button: {
            label: "ASU Career Services",
            color: "maroon",
            href: "https://career.eoss.asu.edu/"
          }
        },
        honors: {
          image: {
            url: `${n}/customize-honors-600.jpg`,
            altText: "Global education"
          },
          title: "Global education",
          text: "ASU offers more than 300 Global Education programs in over 65 different countries. Whether you are interested in studying abroad, internships, research or service learning, there's a program for you!",
          button: {
            label: "Explore",
            color: "maroon",
            href: "https://goglobal.asu.edu"
          }
        }
      }
    },
    globalOpportunity: {
      image: {
        url: `${n}/global-opportunity.jpg`,
        altText: "Global opportunity"
      }
    },
    careerOutlook: {
      image: {
        url: `${n}/career-outlook.jpg`,
        altText: "Career Outlook"
      }
    },
    attendOnline: {
      image: {
        url: `${n}/attend-online.jpg`,
        altText: "Attend online"
      }
    }
  }, i = {
    actionUrls: {
      applyNowUrl: "https://admission.asu.edu/apply"
    },
    hero: {
      image: {
        url: `${r}/hero.jpg`,
        altText: "Listing Page Degree",
        size: "medium"
      }
    },
    programList: void 0
  };
  return {
    detailPageDefault: o,
    listingPageDefault: i
  };
}, wb = (e) => {
  if (typeof e == "string") return "Degrees";
  const { program: t, cert: n } = e;
  return t === "undergrad" && n === "true" ? "Undergraduate Minors and Certificates" : t === "undergrad" ? "Undergraduate Degrees" : t === "graduate" && n === "true" ? "Graduate Certificates" : t === "graduate" ? "Graduate Degrees" : "Degrees";
}, Os = [
  { id: 0, value: "DTPHX", text: "Downtown Phoenix campus" },
  { id: 1, value: "POLY", text: "Polytechnic campus" },
  { id: 2, value: "TEMPE", text: "Tempe campus" },
  { id: 3, value: "WEST", text: "West Valley campus" },
  { id: 4, value: "ONLNE", text: "ASU Online" }
], vb = Os[4], Ad = [
  { id: 0, value: "COCHS", text: "ASU at Cochise" },
  { id: 1, value: "LOSAN", text: "ASU at Los Angeles" },
  { id: 2, value: "NEAZ", text: "ASU at Northeastern Arizona" },
  { id: 3, value: "PIMA", text: "ASU at Pima" },
  { id: 4, value: "CAC", text: "ASU at Pinal" },
  { id: 5, value: "EAC", text: "ASU at TheGilaValley" },
  { id: 6, value: "TUCSN", text: "ASU at Tucson" },
  { id: 7, value: "YAVAP", text: "ASU at Yavapai" },
  { id: 8, value: "AWC", text: "ASU at Yuma" },
  { id: 9, value: "MESACITYCR", text: "ASU at Mesa City Center" },
  { id: 10, value: "CALHC", text: "Colleges at Lake Havasu City" }
], _s = [
  {
    id: 0,
    value: "all",
    text: "All"
  },
  {
    id: 1,
    value: "acceleratedAcadPlanCodes",
    text: "Accelerated"
  },
  {
    id: 2,
    value: "concurrentAcadPlanCodes",
    text: "Concurrent"
  }
], Sb = _s[0], rs = (e) => (e == null ? void 0 : e.value) && (e == null ? void 0 : e.value) !== "all", Tb = (e) => {
  var t;
  return ((t = [
    ...Os,
    ...Ad,
    ..._s
  ].find(({ value: n }) => n === e)) == null ? void 0 : t.text) || e;
}, Me = {
  atAGlance: {
    targetIdName: "at-a-glange",
    text: "At a glance"
  },
  applicationRequirements: {
    targetIdName: "application-requirements",
    text: "App. Requirements"
  },
  degreeRequirements: {
    targetIdName: "degree-requirements",
    text: "Degree Requirements"
  },
  changeMajorRequirements: {
    targetIdName: "change-major-requirements",
    text: "Change Major Requirement"
  },
  nextSteps: {
    targetIdName: "next-steps",
    text: "Next Steps"
  },
  affordingCollege: {
    targetIdName: "affording-college",
    text: "Affording College"
  },
  flexibleDegreeOptions: {
    targetIdName: "flexible-degree-options",
    text: "Flexible Degree Options",
    acceleratedId: "flexible-accelerated-options",
    concurrentId: "flexible-concurrent-options"
  },
  careerOutlook: {
    targetIdName: "career-outlook",
    text: "Career outlook"
  },
  exampleCareers: {
    targetIdName: "example-careers",
    text: "Example Careers"
  },
  // TODO: To be implemented
  // customizeYourCollegeExperience?: CustomizeYourCollegeExperienceProps
  globalOpportunity: {
    targetIdName: "global-opportunity",
    text: "Global opportunities"
  },
  attendOnline: {
    targetIdName: "attend-online",
    text: "Attend Online"
  },
  whyChooseAsu: {
    targetIdName: "why-choose-asu",
    text: "Why Choose ASU"
  },
  programContactInfo: {
    targetIdName: "program-contact-info",
    text: "Program Contact Information"
  }
}, kb = {
  TEMPE: {
    text: "Tempe campus",
    url: "https://campus.asu.edu/tempe"
  },
  POLY: {
    text: "Polytechnic campus",
    url: "https://campus.asu.edu/polytechnic"
  },
  WEST: {
    text: "West Valley campus",
    url: "https://campus.asu.edu/west"
  },
  DTPHX: {
    text: "Downtown Phoenix campus",
    url: "https://campus.asu.edu/downtown-phoenix"
  },
  EAC: {
    text: "ASU at The Gila Valley",
    url: "https://admission.asu.edu/transfer/thegilavalley"
  },
  CAC: {
    text: "ASU at Pinal",
    url: "https://admission.asu.edu/transfer/pinal"
  },
  ONLNE: {
    text: "Online",
    url: "https://asuonline.asu.edu"
  },
  CALHC: {
    text: "ASU at Lake Havasu",
    url: "https://havasu.asu.edu"
  },
  COCHS: {
    text: "ASU at Cochise",
    url: "https://admission.asu.edu/transfer/asu-cochise"
  },
  WASHD: {
    text: "ASU at Washington D.C.>",
    url: "https://washingtondc.asu.edu"
  },
  YAVAP: {
    text: "ASU at Yavapai",
    url: "https://admission.asu.edu/transfer/asuyavapai"
  },
  PIMA: {
    text: "ASU at Pima",
    url: "https://admission.asu.edu/transfer/pima"
  },
  NEAZ: {
    text: "ASU at Northeastern Arizona",
    url: "https://admission.asu.edu/transfer/asu-northeastern-arizona"
  },
  LOSAN: {
    text: "ASU at Los Angeles",
    url: "https://california.asu.edu"
  },
  "TUCSN-undergrad": {
    text: "ASU at Tucson",
    url: "https://transfer.asu.edu/tucson"
  },
  "TUCSN-graduate": {
    text: "ASU at Tucson",
    url: "https://admission.asu.edu/contact/graduate"
  },
  MXCTY: {
    text: "ASU at Mexico City",
    url: "https://admission.asu.edu/contact/graduate"
  },
  "AWC-undergrad": {
    text: "ASU at Yuma",
    url: "https://admission.asu.edu/transfer/asu-yuma"
  },
  "AWC-graduate": {
    text: "ASU at Yuma",
    url: "https://admission.asu.edu/contact/graduate"
  }
}, xc = (e, t) => {
  const n = ["TUCSN", "AWC"], r = e.toUpperCase(), o = n.includes(r) ? `${r}-${t}` : r;
  return kb[o];
};
function jd({ anchorMenu: e }) {
  var r, o;
  const t = (r = e == null ? void 0 : e.externalAnchors) == null ? void 0 : r.map((i) => {
    const { targetIdName: u, text: d } = i;
    return {
      targetIdName: u.startsWith("#") ? u.substring(1) : u,
      text: d,
      icon: null
    };
  }), n = Object.keys(Me).filter((i) => e[i]).map((i) => Me[i]).concat(t || []);
  return /* @__PURE__ */ l.jsx(
    yu,
    {
      items: n,
      firstElementId: (o = n[0]) == null ? void 0 : o.targetIdName,
      focusFirstFocusableElement: !1
    }
  );
}
jd.propTypes = {
  anchorMenu: h.shape(Cs)
};
function Ab(e, t) {
  const n = Math.floor(e / t), r = e % t;
  return n + (r > 0 ? 1 : 0);
}
const Nd = "https://degrees.apps.asu.edu", jb = "https://api.myasuplat-dpl.asu.edu/api/codeset/acad-plan/", Nb = {
  endpoint: "https://api.myasuplat-dpl.asu.edu/api/codeset/acad-plans",
  filter: "activeInDegreeSearch",
  include: `applicationDeadlines,owners,acadPlanMarketingDescription,
    acadPlanCode,degreeDescriptionShort,acadPlanDescription,
    degreeDescriptionText,majorMapSubplans,majorMapOnline,majorMapGeneral,
    acceleratedAcadPlanCodes,concurrentAcadPlanCodes,academicOfficeUrl,
    academicOfficeLocation,marketingText,fullDescription,customText,
    mathIntensityCode,mathIntensityDescription,firstMathCourseRequired,
    mathRequired,emailAddr,campusesOffered,changeMajorRequirementsText,
    additionalFee,firstMathCourseRequiredSupplementalText,degreeType`,
  degreeType: "UG"
}, Cb = {
  acadPlan: null,
  endpoint: "https://api.myasuplat-dpl.asu.edu/api/codeset/acad-plan",
  include: `applicationDeadlines,owners,acadPlanMarketingDescription,
  acadPlanCode,degreeDescriptionShort,acadPlanDescription,
  degreeDescriptionText,majorMapSubplans,majorMapOnline,majorMapGeneral,
  acceleratedAcadPlanCodes,concurrentAcadPlanCodes,academicOfficeUrl,
  academicOfficeLocation,marketingText,fullDescription,customText,
  mathIntensityCode,mathIntensityDescription,firstMathCourseRequired,
  mathRequired,emailAddr,campusesOffered,changeMajorRequirementsText,
  careerData,careerOpportunities,globalExperienceText,
  firstMathCourseRequiredSupplementalText,stemOptText,
  admissionsRequirementsText,transferAdmissionRequirementsText,
  asuOnlineAcadPlanUrl,degreeType,degreeRequirements,
  graduateDegreeAdditionalRequirements,minorCourseRequirements,subplans,
  professionalLicensureAdditionalText,professionalLicensureStandardText`
}, wc = (e) => e.map((t) => ({
  title: t.acadPlanDescription,
  url: t.academicOfficeUrl
})).sort((t, n) => t.title.localeCompare(n.title)), Ob = (e) => e == null ? void 0 : e.map((t) => ({
  career: {
    text: t.alternateTitle,
    url: `${Nd}/career-details/${t.onetCode}`
  },
  growth: t.growth,
  medianSalary: t.salary.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }),
  brightOutlook: !!t.brightOutlook,
  greenOccupation: !!t.green
}));
function Cd(e, t) {
  const n = { ...t, ...e };
  if (n.collegeAcadOrg && (n.collegeOrg = n.collegeAcadOrg, delete n.collegeAcadOrg), n.program) {
    const { program: d } = n;
    n.cert === "true" && d === "all" ? n.degreeType = "GR,UGCM" : d === "all" ? n.degreeType = "GR,UG" : n.cert === "true" && d === "undergrad" ? n.degreeType = "UGCM" : d === "graduate" ? n.degreeType = "GR" : n.degreeType = "UG", delete n.program;
  }
  n.acadPlan && (n.endpoint += `/${n.acadPlan}`, delete n.acadPlan);
  const { endpoint: r, ...o } = n, i = (d, p) => !p || d === void 0 ? "" : Array.isArray(p) ? `${d}=${p}` : p.split(",").map((f) => `${d}=${f.trim()}`).join("&"), u = Object.keys(o).reduce(
    (d, p) => `${d}&${i(
      p,
      n[p]
    )}`,
    ""
  );
  return `${r}?${u}`;
}
function fi(e, t = "h2") {
  return (
    /** @type {keyof JSX.IntrinsicElements} */
    vd.includes(e.component) ? e.component : t
  );
}
function os(e) {
  return typeof e != "string" ? console.error("Invalid string", e) : e == null ? void 0 : e.replace(
    /\w\S*/g,
    (t) => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase()
  );
}
function _b(e) {
  return /<\/?[a-z][\s\S]*>/i.test(e);
}
const Od = "AsuDevTools", Eb = {
  isDebug: !1
};
function Rb() {
  const e = JSON.parse(localStorage.getItem(Od));
  return e == null ? void 0 : e.isDebug;
}
window.__AsuDevTools = {
  enableDebug(e) {
    const t = JSON.stringify({
      ...Eb,
      isDebug: e
    });
    localStorage.setItem(Od, t);
  }
};
async function Oa(e) {
  return e != null && e.length ? (await Promise.all(
    e.map(async (n) => {
      try {
        return await (await Promise.race([
          fetch(
            `${jb}${n}?include=academicOfficeUrl&include=acadPlanDescription`
          ),
          // Timeout after 5 seconds
          new Promise(
            (i, u) => setTimeout(() => u(new Error("timeout")), 1e4)
          )
        ])).json();
      } catch (r) {
        return console.error(
          `Error fetching academic plan for code ${n}:`,
          r
        ), null;
      }
    })
  )).filter((n) => n !== null) : [];
}
function Db(e, t) {
  Promise.all(e).then((n) => {
    const r = n[0], o = n[1];
    t({ accelerateData: r, concurrentData: o });
  }).catch(() => {
    t({ accelerateData: [], concurrentData: [] });
  });
}
function To({ contents: e = [] }) {
  const t = cn("paragrap-");
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e.map(
    (n) => _b(n.text) ? /* @__PURE__ */ l.jsx(
      "div",
      {
        dangerouslySetInnerHTML: St(n.text)
      },
      t.next().value
    ) : /* @__PURE__ */ l.jsx(
      "p",
      {
        className: `${cr(n.cssClass)}`,
        children: n.text
      },
      t.next().value
    )
  ) });
}
To.propTypes = {
  contents: h.arrayOf(ei)
};
const Pb = mi`
  .uds-image-overlap {
    padding-top: 0;
    width: auto;
    align-items: center;

    &:after{
      height: 100%;
    }
    @media (max-width: 768px) {
      padding-top: 1.5rem !important;
    }
  }
`, Ib = be.div`
  .uds-image-overlap.content-right &.content-wrapper,
  .uds-image-overlap.content-left &.content-wrapper {
    height: fit-content;
  }

  @media (max-width: 768px) {
    & {
      font-size: 0.9rem;
    }
  }

  @media (min-width: 992px) {
    .uds-image-overlap.content-left &.content-wrapper {
      padding-left: 0;
    }

    .uds-image-overlap.content-right &.content-wrapper {
      padding: 2.5rem;

      h2 {
        margin-top: 0;
      }
    }
  }
`, Lb = be.img`
  .uds-image-overlap & {
    width: 100%;
    height: 100%;
    grid-row: 2/5;
    object-fit: cover;
  }

  .uds-image-overlap.content-right & {
    grid-row: 1 / span 3;
  }
`;
function fr({
  title: e,
  image: t,
  contentDirection: n = "left",
  contents: r = [],
  contentChildren: o = null,
  headingTag: i = "H3"
}) {
  const u = Zt(), d = Zt(), p = fi(i);
  function f() {
    const y = u.current.offsetHeight;
    d.current.style.height = `${y * 1.2}px`;
  }
  return Ke(() => {
    f();
    let g;
    const y = () => {
      clearTimeout(g), g = setTimeout(() => f(), 150);
    };
    return window.addEventListener("resize", y), () => window.removeEventListener("resize", y);
  }, [d, u]), /* @__PURE__ */ l.jsxs("div", { className: `uds-image-overlap content-${n}`, children: [
    /* @__PURE__ */ l.jsx(Pb, {}),
    /* @__PURE__ */ l.jsx(
      Lb,
      {
        ref: d,
        className: "img-fluid",
        src: t == null ? void 0 : t.url,
        alt: t == null ? void 0 : t.altText,
        onError: (g) => {
          g.currentTarget.style.display = "none";
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(Ib, { ref: u, className: "content-wrapper", children: [
      /* @__PURE__ */ l.jsx(p, { children: /* @__PURE__ */ l.jsx("span", { className: "highlight-gold", children: e }) }),
      /* @__PURE__ */ l.jsx(To, { contents: r }),
      o
    ] })
  ] });
}
fr.propTypes = {
  headingTag: h.string,
  title: h.string,
  contentDirection: h.oneOf(["left", "right"]),
  contents: h.arrayOf(
    h.shape({
      text: h.string
    })
  ),
  image: Jt,
  contentChildren: h.element
};
const _d = mi`
  :root {
    --uds-dp-section-margin: 96px;
  }

  @media (max-width: 768px) {
    :root {
      --uds-dp-section-margin: 48px;
    }
  }

  .element-focus:focus {
    outline: none;
    box-shadow: 0px 0px 0px 2px #fff, 0px 0px 0px 4px #191919 !important;
  }

  div[class^=uds-hero] h1 {
    margin-left: 0.15em;

    span {
      margin-left: 0;
    }
  }

  h1 span.highlight-gold,
  h2 span.highlight-gold{
    margin-left: 0.15em;
  }

  .card > .card-buttons {
    padding-bottom: 8px !important;
  }
`, Ed = be.main`
  &.dg-margin-top {
    margin-top: var(--uds-dp-section-margin);
  }

  &.main-section > section:not(.no-space),
  & > section section:not(.no-space) {
    margin-bottom: var(--uds-dp-section-margin);

    & > * {
      margin-top: 0;
      padding-top: 0;
    }

    & h2 {
      line-height: 1;
    }
  }
`;
function Mb({
  baseIconClassName1: e,
  baseIconAriaLabel1: t,
  baseIconStyle1: n,
  baseIconAriaLabel2: r,
  baseIconClassName2: o,
  baseIconStyle2: i,
  ariaLabel: u,
  ariaControls: d,
  dataId: p,
  onClick: f = () => null
}) {
  const [g, y] = Oe(!1), x = (j, O, _, k) => /* @__PURE__ */ l.jsx(
    "span",
    {
      style: {
        cursor: "pointer",
        display: O
      },
      children: /* @__PURE__ */ l.jsx(
        "i",
        {
          className: `${j}`,
          "aria-label": _,
          title: _,
          style: k
        }
      )
    }
  ), N = () => {
    y(!g), f(!g);
  }, T = /* @__PURE__ */ l.jsxs(
    "span",
    {
      "data-testid": p,
      role: "button",
      className: "element-focus",
      tabIndex: 0,
      onKeyDown: (j) => j.key === "Enter" && N(),
      onClick: N,
      "aria-label": u,
      "aria-expanded": g,
      "aria-controls": d,
      children: [
        x(
          e,
          g ? "" : "none",
          t,
          n
        ),
        x(
          o,
          g ? "none" : "",
          r,
          i
        )
      ]
    }
  );
  return _c(() => T, [g]);
}
be.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1070;
  display: block;
  max-width: 276px;
  background-color: #fff;
  background-clip: padding-box;
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: 0.3rem;
  display: none;

  &[data-width-auto="true"] {
    max-width: none;
  }

  &[data-show="true"] {
    display: block;
  }

  & .popover-header {
    padding: 0.5rem 1rem;
    margin-bottom: 0;
    font-size: 1rem;
    background-color: #f0f0f0;
    border-bottom: 1px solid #d8d8d8;
    border-top-left-radius: calc(0.3rem - 1px);
    border-top-right-radius: calc(0.3rem - 1px);
  }

  & .popover-body {
    padding: 1rem 1rem;
    color: #212529;
  }

  #arrow,
  #arrow::before {
    position: absolute;
    width: 8px;
    height: 8px;
    background: inherit;
  }

  #arrow {
    visibility: hidden;
  }

  #arrow::before {
    visibility: visible;
    content: "";
    transform: rotate(45deg);
  }

  &[data-popper-placement^="top"] > #arrow {
    bottom: -4px;
  }

  &[data-popper-placement^="bottom"] > #arrow {
    top: -4px;
  }

  &[data-popper-placement^="left"] > #arrow {
    right: -4px;
  }

  &[data-popper-placement^="right"] > #arrow {
    left: -4px;
  }
`;
const _a = (e) => /* @__PURE__ */ l.jsx("span", {}), $b = ({
  onClick: e = () => null,
  ariaLabel: t,
  ariaControls: n,
  dataId: r
}) => Mb({
  dataId: r,
  baseIconClassName1: "fas fa-chevron-up",
  baseIconClassName2: "fas fa-chevron-down",
  onClick: e,
  ariaLabel: t,
  ariaControls: n
}), Dt = ({
  event: e = "",
  action: t = "",
  name: n = "",
  type: r = "",
  section: o = "",
  text: i = "",
  region: u = "",
  component: d = ""
}) => {
  const { dataLayer: p } = window, f = {
    event: e.toLowerCase(),
    action: t.toLowerCase(),
    name: n.toLowerCase(),
    type: r.toLowerCase(),
    region: u.toLowerCase(),
    section: o.toLowerCase(),
    text: i.toLowerCase(),
    component: d.toLowerCase()
  };
  p && p.push(f);
};
function Rd({ breadcrumbs: e, section: t }) {
  const n = cn("breadcrumb-");
  return e && /* @__PURE__ */ l.jsx("nav", { "aria-label": "breadcrumbs", "data-testid": "breadcrumbs", children: /* @__PURE__ */ l.jsx("ol", { className: "breadcrumb bg-white", children: e.map(
    (r) => r != null && r.isActive ? /* @__PURE__ */ l.jsx(
      "li",
      {
        className: "breadcrumb-item active",
        "aria-current": "page",
        children: /* @__PURE__ */ l.jsx(
          "a",
          {
            href: r == null ? void 0 : r.url,
            onClick: () => Dt({
              event: "link",
              action: "click",
              name: "onclick",
              type: "internal link",
              region: "main content",
              section: t,
              text: r.text
            }),
            children: r.text
          }
        )
      },
      n.next().value
    ) : /* @__PURE__ */ l.jsx("li", { className: "breadcrumb-item", children: /* @__PURE__ */ l.jsx(
      "a",
      {
        href: r == null ? void 0 : r.url,
        onClick: () => Dt({
          event: "link",
          action: "click",
          name: "onclick",
          type: "internal link",
          region: "main content",
          section: t,
          text: r.text
        }),
        children: r.text
      }
    ) }, n.next().value)
  ) }) });
}
Rd.propTypes = {
  breadcrumbs: h.arrayOf(ln),
  section: h.string
};
const gr = jc(null), Es = ({ listPageProps: e, detailPageProps: t, children: n }) => {
  const { detailPageDefault: r, listingPageDefault: o } = _c(
    () => xb((e || t).appPathFolder),
    []
  ), i = {
    detailPageDefault: r,
    listingPageDefault: o
  }, u = {
    listPageProps: e,
    detailPageProps: t
  };
  return /* @__PURE__ */ l.jsx(
    gr.Provider,
    {
      value: {
        state: u,
        defaultState: i
      },
      children: n
    }
  );
};
Es.propTypes = {
  children: h.oneOfType([
    h.arrayOf(h.element),
    h.element
  ]),
  listPageProps: h.shape({}),
  detailPageProps: h.shape({})
};
const Ub = ({
  dataSource: e,
  tableView: t = [],
  programs: n,
  stateFilters: r
}) => {
  const { collegeAcadOrg: o, departmentCode: i } = e;
  Ke(() => {
    if (!n || !Rb()) return;
    const u = "background:#eee; -webkit-text-stroke: 1px black; color: tomato; padding-left: 0.5rem;", d = "font-size:30px;", p = "font-size:24px;", f = "font-size: 18px; margin-left: 0.5rem;";
    console.group("<< ASU Degree Page >>"), console.log("%c🏫 Listing Page Programs 📚", u + d), console.log(
      `%cTotal programs found: ${n.length}`,
      u + f
    ), console.log("%cPrograms found", u + f), console.log(n), console.log(
      `%cTotal programs loaded: ${t.length}`,
      u + f
    ), console.log("%cPrograms loaded", u + f), console.log(t), console.log("%cPage Filters", u + p), console.log(
      `%c- collegeAcadOrg:${o}`,
      u + f
    ), console.log(
      `%c- departmentCode:${i}`,
      u + f
    ), console.log("%cSearch Filters", u + p), console.log(r), console.groupEnd();
  });
}, vc = (e) => e.degreeType === "UG", Dd = (e) => {
  var t;
  return ((t = e.applicationDeadlines) == null ? void 0 : t.length) > 0;
}, Pd = (e) => {
  var t;
  return ((t = e.applicationDeadlines) == null ? void 0 : t.length) > 0;
}, zb = (e) => Object.keys(e).length > 0 ? Pd(e) || Dd(e) : !0, to = (e) => {
  const { owners: t } = e;
  return t ? t.reduce(
    (r, o) => r.percentOwned > o.percentOwned ? r : o
  ) : null;
};
function Jn(e = {}) {
  return {
    getMajorDesc: () => e.acadPlanMarketingDescription,
    getInstitution: () => "ASU00",
    getAcadPlan: () => e.acadPlanCode,
    /** @returns {string} */
    getDegreeSearchUrl: () => {
      const t = e.degreeType, n = e.acadPlanCode;
      if (!n || !t) return "";
      const o = {
        UG: "bachelors",
        GR: "masters-phd",
        UGCM: "minors"
      }[t];
      return o ? `${Nd}/${o}/major/ASU00/${n}` : "";
    },
    getDegree: () => {
      let t = e.degreeDescriptionShort || e.acadPlanTypeDescription;
      return t === "CERT" && (t = "Certificate"), t;
    },
    /** @returns {string} */
    getGeneralDegreeMajorMap: () => {
      const { majorMapGeneral: t } = e, n = t == null ? void 0 : t.find(
        (r) => r.defaultFlag === !0
      );
      return (n == null ? void 0 : n.url) || "";
    },
    isUndergradProgram: () => vc(e),
    isPhdOrMasters: () => e.degreeDescriptionShort !== "CERT",
    // Only called in functions that already checked if its a grad program
    isGradProgram: () => e.degreeType === "GR",
    // GR is present for grad degrees and grad certificates
    isMinorOrCertificate: () => e.degreeType === "UGCM" || e.degreeType === "GR" && e.acadPlanTypeDescription === "Certificate",
    /** @returns {"undergrad" |  "graduate"} */
    getProgramType: () => vc(e) ? "undergrad" : "graduate",
    getDegreeDesc: () => e.degreeDescriptionLong,
    getDegreeDescLong: () => e.degreeDescriptionText,
    getFullDescription: () => e.fullDescription,
    getCurriculumUrl: () => {
      var t;
      return (t = e.asuOnlineAcadPlanUrl) == null ? void 0 : t.trim();
    },
    getAdmissionsRequirementsText: () => e.admissionsRequirementsText,
    getMinorCourseRequirements: () => e.minorCourseRequirements,
    getTransferAdmission: () => e.transferAdmissionRequirementsText,
    getGraduateRequirements: () => {
      const t = e.graduateDegreeAdditionalRequirements;
      let n = "";
      if ((t == null ? void 0 : t.length) > 0) {
        const o = t.join(", or<br />");
        n = o ? `<p>${o}</p>` : "";
      } else
        n = e.degreeMajorMap || "";
      const r = e.degreeRequirements || "";
      return `${n}${r}`;
    },
    isOnline: () => e.asuOnlineAcadPlanUrl,
    // Returns null if online url is not available
    // See getGeneralDegreeMajorMap for more info
    getOnlineMajorMapURL: () => {
      var r;
      const t = e.majorMapOnline, n = t == null ? void 0 : t.find(
        (o) => o.defaultFlag === !0
      );
      return n ? (n == null ? void 0 : n.url) || "" : (r = t == null ? void 0 : t[t.length - 1]) == null ? void 0 : r.url;
    },
    hasCareerData: () => {
      var t;
      return (t = e.careerData) == null ? void 0 : t.length;
    },
    getCareerData: () => e.careerData || [],
    /** @return {Object[]} */
    getCampusList: () => e.campusesOffered || [],
    hasConcurrentOrAccelerateDegrees: () => {
      var t, n;
      return ((t = e.acceleratedAcadPlanCodes) == null ? void 0 : t.length) || ((n = e.concurrentAcadPlanCodes) == null ? void 0 : n.length);
    },
    hasAccelerateDegrees: () => {
      var t;
      return (t = e.acceleratedAcadPlanCodes) == null ? void 0 : t.length;
    },
    hasConcurrentDegrees: () => {
      var t;
      return (t = e.concurrentAcadPlanCodes) == null ? void 0 : t.length;
    },
    getAccelerateDegrees: async () => e.acceleratedAcadPlanCodes ? Oa(e.acceleratedAcadPlanCodes) : [],
    getConcurrentDegrees: async () => e.concurrentAcadPlanCodes ? Oa(e.concurrentAcadPlanCodes) : [],
    getCollegeDesc: () => {
      var t;
      return (t = to(e)) == null ? void 0 : t.collegeDescription;
    },
    getCollegeUrl: () => {
      var t;
      return ((t = to(e)) == null ? void 0 : t.collegeUrl) || "";
    },
    /** @return {string} */
    getEmailAddress: () => e.emailAddr,
    /** @return {string} */
    getPhone: () => {
      var t;
      return (t = e.phoneNumber) == null ? void 0 : t.replace("/", "-");
    },
    /** @return {string} */
    getProfessionalLicensureText() {
      const t = e.professionalLicensureStandardText || "", n = e.professionalLicensureAdditionalText || "", r = `${t}${n}`;
      try {
        if (new DOMParser().parseFromString(r, "text/html").querySelector("parsererror"))
          return "";
      } catch (o) {
        return console.error("Error parsing HTML: ", o.message), "";
      }
      return r;
    },
    /** @return {string} */
    getDepartmentName: () => {
      var t;
      return (t = to(e)) == null ? void 0 : t.departmentDescription;
    },
    /** @return {string} */
    getPlanUrl: () => e.academicOfficeUrl,
    // AsuProgramFee
    hasAsuProgramFee: () => e.additionalFee,
    // AsuLangReqFlag
    getAsuLangReqFlag: () => e.languageRequired,
    hasAsuLangReqFlag: () => e.languageRequired,
    // asuMathReqFlag
    hasMathReqFlag: () => e.mathRequired,
    getOtherMathReqCourse: () => e.firstMathCourseRequiredSupplementalText,
    getMathIntensity: () => e.mathIntensityDescription,
    /** @return {string} */
    getMinMathReq: () => {
      const t = e.firstMathCourseRequired;
      if (!t) return "";
      const { subject: n, catalogNumber: r, description: o } = t;
      return `${n} ${r} - ${o}`;
    },
    /** @return {string} */
    getMarketText: () => {
      var t;
      return (t = e.marketingText) == null ? void 0 : t.trim();
    },
    /** @return {string} */
    getAsuOfficeLoc: () => e.academicOfficeLocation || "",
    /** @return {string} */
    getCampusWue: () => {
      var n;
      const t = e.campusesOffered;
      return t ? (n = t == null ? void 0 : t.find((r) => r.wue === !0)) == null ? void 0 : n.campusCode : null;
    },
    getConcurrentDegreeMajorMaps: () => Oa(e.concurrentAcadPlanCodes),
    getChangeMajor: () => e.changeMajorRequirementsText,
    getAsuCareerOpportunity: () => e.careerOpportunities,
    getGlobalExp: () => {
      var t;
      return (t = e.globalExperienceText) == null ? void 0 : t.trim();
    },
    /** @return {string} */
    getCollegeAcadOrg: () => {
      var t;
      return (t = to(e)) == null ? void 0 : t.collegeAcadOrg;
    },
    /** @return {Array} */
    getCollegeAcadOrgJoint: () => {
      const { owners: t } = e;
      return t ? t.map((r) => r.collegeAcadOrg) : [];
    },
    /** @return {string} */
    getDepartmentCode: () => {
      var t;
      return (t = to(e)) == null ? void 0 : t.departmentAcadOrg;
    },
    /** @return {Object.<string, string>} */
    getGraduateApplyDates: () => e.applicationDeadlines,
    hasGraduateApplyDates: () => Dd(e),
    /** @return {Object.<string, string>} */
    getPlanDeadlines: () => e.applicationDeadlines,
    hasPlanDeadlines: () => Pd(e),
    isValidActiveProgram: () => zb(e),
    /** @return {boolean} */
    getAsuDegSrchFlg: () => e.activeInDegreeSearch,
    getAsuCustomText: () => e.customText,
    getRequiredCoursesLabel: () => e.acadPlanTypeDescription === "Minor" ? "Minor" : e.acadPlanTypeDescription === "Certificate" ? "Certificate" : "Major",
    getStemOptText: () => e.stemOptText,
    hasStemOptText: () => {
      const t = e.stemOptText;
      return t && t !== "" ? "Yes" : "No";
    },
    getSubPlnMajorMaps: () => {
      if (!e.subplans || !e.majorMapSubplans) return [];
      let t = [...e.subplans].filter(
        (g) => g.campusesOffered
      );
      const n = [...e.majorMapSubplans], r = (g) => {
        if (!g || g.length !== 4) return !1;
        const y = (/* @__PURE__ */ new Date()).getFullYear();
        return parseInt(`20${g.substring(0, 2)}`, 10) >= y;
      }, o = (g, y) => g.filter((x) => x.acadSubPlanCode !== y), i = (g, y) => g.some((x) => x.acadSubPlanCode === y), u = (g, y) => y.some(
        (x) => x.acadSubPlanCode === g.acadSubPlanCode
      ), d = t.filter(
        (g) => g.timePeriod && r(g.timePeriod)
      ), p = n.some(
        (g) => g.defaultFlag || i(t, g.acadSubPlanCode)
      ), f = [];
      for (const g of n)
        g.timePeriod && r(g.timePeriod) && !u(g, f) && (f.push(g), t = o(t, g.acadSubPlanCode));
      if (!p) {
        for (const g of n)
          !u(g, f) && i(d, g.acadSubPlanCode) && f.push(g);
        return f;
      }
      for (let g = n.length - 1; g >= 0 && t.length !== 0; g -= 1) {
        const y = n[g];
        if (u(y, f)) continue;
        const x = y.defaultFlag, N = i(
          t,
          y.acadSubPlanCode
        );
        (x || N) && (t = o(t, y.acadSubPlanCode), f.push(y));
      }
      return f;
    },
    getSubPln: () => e.subplans
  };
}
function Fb(e) {
  const t = e.getProgramType(), n = [], r = (d) => ({
    text: d,
    url: ""
  }), o = (d) => ({
    text: "Online",
    url: d
  }), i = e.getCampusList().map((d) => d.campusCode);
  i.length > 0 && n.push(
    ...i.map(
      (d) => d === "ONLNE" && o(e.getCurriculumUrl()) || xc(d, t) || r(d)
    )
  );
  const u = e.getCampusWue();
  return u && n.push(
    xc(u, t) || r(u)
  ), n;
}
const qb = (e, t) => {
  const n = { ...e };
  return n.globalOpportunity && !t.getGlobalExp() && (n.globalOpportunity = !1), n.careerOutlook && !t.getAsuCareerOpportunity() && (n.careerOutlook = !1), n.attendOnline && !t.getCurriculumUrl() && (n.attendOnline = !1), n;
}, Hb = (e) => {
  var o;
  const t = Object.values(e).filter(
    (i) => i === !0
  );
  return ((o = e == null ? void 0 : e.externalAnchors) == null ? void 0 : o.length) > 0 || t.length > 0;
};
function Bb(e) {
  return "";
}
function Wb(e) {
  return "";
}
function Gb() {
  return "";
}
function Vb(e, t) {
  let n = t || "";
  return n = n.replaceAll("{INSTITUTION_CODE}", e.getInstitution()).replaceAll("{ACAD_PLAN_CODE}", e.getAcadPlan()), n;
}
function Id(e, t) {
  return `${Vb(e, t)}#${Me.flexibleDegreeOptions.acceleratedId}`;
}
function Sc({
  programs: e = [],
  filters: {
    collegeAcadOrg: t,
    departmentCode: n,
    acceleratedConcurrent: r,
    locations: o = [],
    keyword: i,
    blacklistAcadPlans: u,
    program: d,
    showCerts: p
  }
}) {
  const f = (D) => !t || D.getCollegeAcadOrgJoint().includes(t), g = (D) => !n || D.getDepartmentCode().includes(n), y = (D) => {
    var v;
    return !o.length || ((v = D.getCampusList()) == null ? void 0 : v.some((C) => o.some((A) => A.value === C.campusCode)));
  }, x = (D = {}) => {
    var v;
    return !rs(r) || ((v = D[r.value]) == null ? void 0 : v.length) > 0;
  }, N = (D, v) => !!(!v || new RegExp(v, "i").test(D.getMajorDesc())), T = (D, v) => !!(!v || new RegExp(v, "i").test(D.getFullDescription())), j = (D) => !(u != null && u.includes(D.getAcadPlan())), O = (D) => d === "undergrad" ? !0 : p === "true" ? D.isMinorOrCertificate() : D.isPhdOrMasters(), _ = (D) => {
    const v = Jn(D);
    return f(v) && g(v) && y(v) && x(D) && j(v) && O(v);
  }, k = [], M = [];
  return e.filter((D) => {
    const v = Jn(D), C = N(v, i), A = T(
      v,
      i
    );
    return (C || A) && _(D) ? (C ? k.push(D) : M.push(D), !0) : !1;
  }), k.concat(M);
}
const Yb = (e) => e.sort(
  (n, r) => n.acadPlanMarketingDescription.localeCompare(
    r.acadPlanMarketingDescription
  )
), Kb = () => /* @__PURE__ */ l.jsx("div", { className: "container", "data-testid": "browse-title", children: /* @__PURE__ */ l.jsx("h2", { children: /* @__PURE__ */ l.jsx("span", { className: "highlight-gold", children: "Browse degrees" }) }) }), Ea = ({
  id: e,
  label: t,
  selected: n,
  multiple: r,
  options: o,
  onChange: i
}) => /* @__PURE__ */ l.jsxs("div", { className: "form-group", children: [
  /* @__PURE__ */ l.jsx("label", { htmlFor: e, children: t }),
  /* @__PURE__ */ l.jsx(
    "select",
    {
      className: "form-select",
      id: e,
      "data-testid": e,
      multiple: r,
      onChange: (u) => i(e, u),
      value: n,
      children: o == null ? void 0 : o.map((u) => /* @__PURE__ */ l.jsx(
        "option",
        {
          id: `${u.value}-${u.id}`,
          value: u.value,
          children: u.text
        },
        u.id
      ))
    }
  )
] }), Xb = be.div`
  .hint-container {
    margin-top: -1.25rem;
    margin-bottom: 2rem;
  }

  @media (max-width: 768px) {
    .hint-container {
      display: none;
    }
    .filter-action-buttons {
      & {
        * {
          margin: 0;
        }
        .btn-link {
          padding: 1rem;
        }
      }
    }
  }
`, Jb = be.button`
  font-weight: 400;
  text-decoration: underline;
`, Zb = {
  event: "select",
  action: "click",
  name: "onclick"
}, Qb = {
  event: "link",
  action: "click",
  name: "onclick",
  type: "internal link"
}, ao = {
  isActive: !1,
  locations: [],
  asuLocals: [],
  acceleratedConcurrent: { value: "all", text: "" },
  keyword: null,
  blacklistAcadPlans: []
}, Ra = (e) => ({
  id: e.id,
  value: e.value,
  text: e.text
}), ex = (e) => e.map((t) => t.text).join(", "), Tc = (e, t) => {
  Dt({ ...Zb, type: e, text: t });
}, kc = (e) => {
  Dt({ ...Qb, text: e });
}, Ld = ({ value: e, onChange: t, onApply: n, onClean: r }) => {
  const o = (
    /**
    * @param {string} targetId
    * @param {{ target: HTMLSelectElement}} event
    */
    ((p, { target: { selectedOptions: f } }) => {
      let g = [], y = [];
      const x = Array.from(f, Ra), { locations: N, asuLocals: T } = e;
      ({
        locationsRender: () => {
          g = x, y = T;
        },
        asuLocalsRender: () => {
          y = x, g = N;
        }
      })[`${p}Render`](), t({
        ...e,
        locations: g,
        asuLocals: y
      }), Tc({
        locations: "location or online",
        asuLocals: "as local"
      }[p], ex(x));
    })
  ), i = (
    /**
    * @param {string} targetId
    * @param {{ target: HTMLSelectElement}} event
    */
    ((p, { target: { selectedOptions: f } }) => {
      t({ ...e, [p]: Ra(f[0]) }), Tc(
        "accelerated/concurrent",
        Ra(f[0]).text
      );
    })
  ), u = () => {
    n == null || n({
      ...e,
      isActive: !0
    });
  }, d = () => {
    t(ao), r == null || r();
  };
  return /* @__PURE__ */ l.jsxs(Xb, { className: "container", "data-testid": "filters", children: [
    /* @__PURE__ */ l.jsx("h4", { children: "Filter your results" }),
    /* @__PURE__ */ l.jsxs("form", { className: "mt-3 uds-form row", children: [
      /* @__PURE__ */ l.jsx("div", { className: "col-lg-4 col-md-12", children: /* @__PURE__ */ l.jsx(
        Ea,
        {
          multiple: !0,
          id: "locations",
          label: "Campuses or online",
          selected: e.locations.map((p) => p.value),
          options: Os,
          onChange: o
        }
      ) }),
      /* @__PURE__ */ l.jsx("div", { className: "col-lg-4 col-md-12", children: /* @__PURE__ */ l.jsx(
        Ea,
        {
          multiple: !0,
          id: "asuLocals",
          label: "ASU location, ASU Local",
          selected: e.asuLocals.map((p) => p.value),
          options: Ad,
          onChange: o
        }
      ) }),
      /* @__PURE__ */ l.jsx("div", { className: "col-lg-4 col-md-12", children: /* @__PURE__ */ l.jsx(
        Ea,
        {
          id: "acceleratedConcurrent",
          label: "Accelerated, Concurrent",
          selected: e.acceleratedConcurrent.value,
          options: _s,
          onChange: i
        }
      ) })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "hint-container", children: /* @__PURE__ */ l.jsx("p", { children: /* @__PURE__ */ l.jsx("small", { children: "*CTRL + Click to select multiple" }) }) }),
    /* @__PURE__ */ l.jsxs("div", { className: "filter-action-buttons", children: [
      /* @__PURE__ */ l.jsx(
        Pt,
        {
          "data-testid": "btn-apply-filter",
          color: "maroon",
          label: "Apply filters",
          ariaLabel: "Apply filters",
          size: "default",
          onClick: () => {
            u(), kc("apply filters");
          }
        }
      ),
      /* @__PURE__ */ l.jsx(
        Jb,
        {
          "data-testid": "btn-clear-filters",
          className: "btn btn-link",
          onClick: () => {
            d(), kc("clean filters");
          },
          children: "Clear filters"
        }
      )
    ] })
  ] });
};
Ld.propTypes = {
  value: wd,
  onChange: h.func,
  onApply: h.func,
  onClean: h.func
};
function Md({
  value: { isActive: e, locations: t, asuLocals: n, acceleratedConcurrent: r } = {},
  onRemove: o
}) {
  const i = cn("filter-"), u = (t == null ? void 0 : t.length) + (n == null ? void 0 : n.length) + (rs(r) ? 1 : 0), d = (p, f) => {
    const { text: g } = f;
    return /* @__PURE__ */ l.jsxs(
      "span",
      {
        tabIndex: -1,
        role: "button",
        "aria-label": `Remove filter ${g}`,
        "data-filter-id": p,
        onKeyDown: () => o(p, f),
        onClick: () => o(p, f),
        className: "btn btn-tag btn-tag-alt-white d-inline-flex align-items-center me-2",
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "pe-1", children: g }),
          /* @__PURE__ */ l.jsx("i", { className: "fas fa-times" })
        ]
      },
      i.next().value
    );
  };
  return /* @__PURE__ */ l.jsxs("div", { "data-testid": "filters-summary", children: [
    /* @__PURE__ */ l.jsx("header", { children: /* @__PURE__ */ l.jsx("strong", { children: "Applied filters" }) }),
    /* @__PURE__ */ l.jsx("div", { "data-testid": "summary-filter-tags", children: !e || u === 0 ? /* @__PURE__ */ l.jsx("span", { children: "No filters applied" }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      t.map((p) => d("locations", p)),
      n.map((p) => d("asuLocals", p)),
      (rs(r) ? [r] : []).map((p) => d("acceleratedConcurrent", p))
    ] }) })
  ] });
}
Md.propTypes = {
  value: wd,
  onRemove: h.func
};
const tx = be.div`
  .photo-item {
    padding-bottom: 1.25rem;
  }
`, nx = be.section`
  @media (max-width: 480px) {
    .uds-img,
    .uds-video-container {
      margin: 0;
    }
  }
`;
function rx({
  applyNowUrl: e,
  title: t,
  contents: n,
  photoGrid: r
}) {
  const o = fi(t);
  return /* @__PURE__ */ l.jsx(
    "section",
    {
      className: "container",
      "data-type": "text-photo-grid",
      "data-testid": "intro-content",
      children: /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "col-sm-12 col-md-5", children: [
          /* @__PURE__ */ l.jsx(o, { className: "mt-0", children: /* @__PURE__ */ l.jsx("span", { className: `${cr(t.cssClass)}`, children: t.text }) }),
          /* @__PURE__ */ l.jsx(To, { contents: n }),
          /* @__PURE__ */ l.jsx(So, { href: e })
        ] }),
        /* @__PURE__ */ l.jsx("div", { className: "col-sm-12 col-md-7 d-none d-sm-none d-md-block", children: /* @__PURE__ */ l.jsx(tx, { className: "row", children: r.images.map((i, u) => /* @__PURE__ */ l.jsx(
          "div",
          {
            className: "photo-item col-sm-12 col-md-6 col-lg-6",
            children: /* @__PURE__ */ l.jsx(
              "img",
              {
                className: `mg-fluid ${cr(i.cssClass)}`,
                src: i.url,
                alt: i.altText,
                style: { maxWidth: "100%" }
              }
            )
          },
          `img-${u + 1}`
        )) }) })
      ] })
    }
  );
}
function ox({
  applyNowUrl: e,
  title: t,
  contents: n,
  image: r,
  video: o
}) {
  const i = fi(t);
  return /* @__PURE__ */ l.jsx(
    nx,
    {
      className: "container",
      "data-type": "text-media",
      "data-testid": "intro-content",
      children: /* @__PURE__ */ l.jsxs("div", { className: "row gy-3", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "col-sm-12 col-md-5", children: [
          /* @__PURE__ */ l.jsx(i, { className: "mt-0", children: /* @__PURE__ */ l.jsx("span", { className: `${cr(t.cssClass)}`, children: t.text }) }),
          /* @__PURE__ */ l.jsx(To, { contents: n }),
          /* @__PURE__ */ l.jsx(So, { href: e })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "col-sm-12 col-md-7 mt-2 mt-sm-0", children: [
          o && /* @__PURE__ */ l.jsx(
            hs,
            {
              type: o.type,
              url: o.url,
              vttUrl: o.vttUrl,
              title: o.title,
              className: "mt-0"
            }
          ),
          r && /* @__PURE__ */ l.jsx("div", { className: "uds-img", children: /* @__PURE__ */ l.jsx("img", { src: r.url, className: "img-fluid", alt: r.altText }) })
        ] })
      ] })
    }
  );
}
function ix({
  applyNowUrl: e,
  title: t,
  contents: n,
  image: r
}) {
  return /* @__PURE__ */ l.jsx(
    "section",
    {
      className: "container",
      "data-type": "text-image-overlay",
      "data-testid": "intro-content",
      children: /* @__PURE__ */ l.jsx("div", { className: "row", children: /* @__PURE__ */ l.jsx("div", { className: "col-md-12", children: /* @__PURE__ */ l.jsx(
        fr,
        {
          title: t.text,
          contents: n,
          image: r,
          contentDirection: "right",
          contentChildren: /* @__PURE__ */ l.jsx("div", { className: "mt-2", children: /* @__PURE__ */ l.jsx(So, { href: e }) })
        }
      ) }) })
    }
  );
}
const ax = ({ applyNowUrl: e, title: t, contents: n }) => {
  const r = fi(t);
  return /* @__PURE__ */ l.jsx("section", { className: "container", "data-type": "text", "data-testid": "intro-content", children: /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
    /* @__PURE__ */ l.jsx("div", { className: "col-sm-12 col-md-5", children: /* @__PURE__ */ l.jsx(r, { className: "mt-0", children: /* @__PURE__ */ l.jsx("span", { className: `${cr(t.cssClass)}`, children: t.text }) }) }),
    /* @__PURE__ */ l.jsxs("div", { className: "col-sm-12 col-md-7", children: [
      /* @__PURE__ */ l.jsx(To, { contents: n }),
      /* @__PURE__ */ l.jsx(So, { href: e })
    ] })
  ] }) });
}, Rs = ({
  applyNowUrl: e,
  type: t,
  title: n,
  contents: r,
  image: o,
  video: i,
  photoGrid: u
}) => ({
  text: () => ax({ applyNowUrl: e, title: n, contents: r }),
  "text-media": () => ox({
    applyNowUrl: e,
    title: n,
    contents: r,
    image: o,
    video: i
  }),
  "text-image-overlay": () => ix({ applyNowUrl: e, title: n, contents: r, image: o }),
  "text-photo-grid": () => rx({
    applyNowUrl: e,
    title: n,
    contents: r,
    photoGrid: u
  }),
  undefined: () => (console.error(
    `the type '${t}' is not supported by the 'IntroContent' component.`
  ), null)
})[t]();
Rs.propTypes = {
  applyNowUrl: h.string,
  type: h.oneOf([
    "text",
    "text-media",
    "text-image-overlay",
    "text-photo-grid"
  ]).isRequired,
  video: h.shape({ ...Ns }),
  image: h.shape({ ...js }),
  header: ei,
  title: h.shape({
    ...hd,
    component: h.oneOf(vd)
  }),
  contents: h.arrayOf(ei),
  photoGrid: h.shape({
    images: h.arrayOf(Jt)
  })
};
const gi = {
  programs: h.arrayOf(h.object),
  totalRows: h.number,
  loading: h.bool,
  actionUrls: h.shape({
    applyNowUrl: h.string,
    majorInfoUrl: h.string,
    majorInfoOnlineUrl: h.string
  }),
  degreesPerPage: h.number
}, sx = be.div`
  & {
    ul {
      margin-top: 1.5rem;
      margin-bottom: 0;
      list-style: none;
      padding: 0;

      li:not(:last-child) {
        margin-bottom: 1rem;
      }
    }
  }
  .accordion .card.card-foldable {
    border-bottom: 1px solid #d0d0d0;
  }
`, $d = ({ programs: e, actionUrls: t }) => {
  var u, d, p, f, g;
  const { state: n } = fo(gr), r = (d = (u = n == null ? void 0 : n.listPageProps) == null ? void 0 : u.programList) == null ? void 0 : d.settings, o = ((g = (f = (p = n == null ? void 0 : n.listPageProps) == null ? void 0 : p.programList) == null ? void 0 : f.dataSource) == null ? void 0 : g.program) === "graduate", i = e.map((y) => {
    const x = Jn(y), N = x.getDegreeSearchUrl(), T = N ? `<a href=${N}>${x.getMajorDesc()}</a>` : `<span>${x.getMajorDesc()}</span>`, j = () => {
      var D;
      const k = x.isOnline() ? x.getOnlineMajorMapURL() : x.getGeneralDegreeMajorMap();
      let M;
      try {
        M = `<a href=${(D = new URL(k)) == null ? void 0 : D.toString()}>${x.getRequiredCoursesLabel()} Map</a>`;
      } catch {
        return "";
      }
      return M;
    }, O = () => `<div>
        ${x.hasConcurrentDegrees() ? "<div className='cell-container'>concurrent</div>" : ""}
        ${x.hasAccelerateDegrees() ? `<div className="cell-container">
                <a href=${Id(
      x,
      t.majorInfoUrl
    )}>
                  4+1 years
                </a>
              </div>` : ""}
    </div>`;
    return {
      content: {
        header: x.getMajorDesc(),
        body: `<ul>
          <li>
            <strong>Major:</strong>
            <br />
              ${T}
          </li>
        <li>
          <strong>Degree:</strong>
          <br />${x.getDegree()}
        </li>
        ${o ? "" : `<li>
              <strong>Required Courses:</strong>
              <br />${j()}
            </li>`}
        <li>
          <strong>Campus or location:</strong>
          <br />${x.getCampusList().map((_) => os(_.campusCode)).join(", ")}
        </li>
        <li>
          <strong>Accelerated/Concurrent:</strong>
          <br />${O() || "-"}
        </li>
        ${r != null && r.hideCollegeSchool ? "" : ` <li>
                  <strong>College/School:</strong>
                  <br />
                  <a href=${x.getCollegeUrl()}>
                    ${x.getCollegeDesc()}
                  </a>
                </li>`}
      </ul>`
      }
    };
  });
  return /* @__PURE__ */ l.jsx(sx, { "data-testid": "accordion-view", children: /* @__PURE__ */ l.jsx(us, { cards: i }) });
};
$d.propTypes = {
  ...gi
};
const lx = be.section`
  margin: auto;

  .card-buttons {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    flex-wrap: wrap;
    gap: 1rem;
    order: 3;
    margin: 0 1rem 1rem;

    .card-button {
      column-gap: 0;
      padding: 0;
      width: fit-content;
    }
    .card-button .btn {
      margin: 0;
    }
  }
`;
function Ud({ programs: e, loading: t, actionUrls: n }) {
  var p, f, g, y;
  const { defaultState: r, state: o } = fo(gr), i = (y = (g = (f = (p = o == null ? void 0 : o.listPageProps) == null ? void 0 : p.programList) == null ? void 0 : f.settings) == null ? void 0 : g.cardDefaultImage) == null ? void 0 : y.url, u = r.detailPageDefault.hero.image.url, d = i || u;
  return /* @__PURE__ */ l.jsx(
    lx,
    {
      id: Td,
      className: "container row",
      "data-loading": t,
      "data-testid": "grid-view",
      children: e.map((x) => {
        const N = Jn(x), T = N.getDegreeSearchUrl();
        return /* @__PURE__ */ l.jsx("div", { className: "col col-sm-12 col-md-4 col-lg-3 mb-2", children: /* @__PURE__ */ l.jsx(
          We,
          {
            type: "degree",
            horizontal: !1,
            clickable: !1,
            image: d,
            imageAltText: "An example image",
            title: N.getMajorDesc(),
            linkLabel: T ? "View Program Details" : void 0,
            linkUrl: T || void 0,
            buttons: [
              {
                color: "maroon",
                size: "small",
                label: "Reqeuest Info",
                href: Gb()
              },
              {
                color: "gold",
                size: "small",
                label: "Apply",
                href: n.applyNowUrl
              }
            ]
          }
        ) });
      })
    }
  );
}
Ud.propTypes = {
  ...gi
};
const cx = [
  {
    dataKey: "Major",
    label: "Major",
    className: "major",
    sortable: !0,
    contentTemplate: ({ resolver: e, rowIndex: t, actionUrls: n, onClick: r }) => {
      const o = e.getDegreeSearchUrl();
      return /* @__PURE__ */ l.jsxs("div", { className: "cell-container", children: [
        o ? /* @__PURE__ */ l.jsx("a", { href: o, children: e.getMajorDesc() }) : /* @__PURE__ */ l.jsx("span", { children: e.getMajorDesc() }),
        /* @__PURE__ */ l.jsx(
          $b,
          {
            dataId: "show-row-detail",
            ariaLabel: `${e.getMajorDesc()} arrow`,
            ariaControls: `row-info-${t}`,
            onClick: (i) => r(t, i)
          }
        )
      ] });
    }
  },
  {
    dataKey: "Degree",
    label: "Degree",
    className: "degree",
    contentTemplate: ({ resolver: e }) => /* @__PURE__ */ l.jsxs("div", { className: "cell-container", children: [
      /* @__PURE__ */ l.jsx("span", { children: e.getDegree() }),
      /* @__PURE__ */ l.jsx(
        _a,
        {
          popover: {
            title: e.getDegreeDesc(),
            body: e.getDegreeDescLong(),
            withAuto: !1
          }
        }
      )
    ] })
  },
  {
    dataKey: "RequiredCourses",
    label: "Required Courses",
    className: "required-course",
    contentTemplate: ({ resolver: e }) => {
      var o;
      const n = e.isOnline() ? e.getOnlineMajorMapURL() : e.getGeneralDegreeMajorMap();
      let r;
      try {
        const i = (o = new URL(n)) == null ? void 0 : o.toString();
        r = /* @__PURE__ */ l.jsxs("a", { href: i, children: [
          e.getRequiredCoursesLabel(),
          " Map"
        ] });
      } catch {
        return "";
      }
      return r;
    }
  },
  {
    dataKey: "Location",
    label: "Campus or location",
    className: "campus-location",
    sortable: !0,
    contentTemplate: ({ resolver: e }) => {
      const t = cn("campus-");
      return /* @__PURE__ */ l.jsx("div", { children: e.getCampusList().map((n, r, o) => /* @__PURE__ */ l.jsxs("div", { className: "cell-container", children: [
        /* @__PURE__ */ l.jsx("span", { children: `${os(
          Tb(n.campusCode)
        )}${r < o.length - 1 ? ", " : ""}` }, n.campusCode),
        /* @__PURE__ */ l.jsx("span", { children: /* @__PURE__ */ l.jsx(
          _a,
          {
            popover: {
              title: os(n.campusCode),
              body: () => fetch(Bb(n.campusCode)),
              withAuto: !0
            }
          }
        ) })
      ] }, t.next().value)) });
    }
  },
  // TODO: THIS COMPONENT IS CURRENTLY DEFERRED
  {
    dataKey: "AcceleratedConcurrent",
    label: "Accelerated/ Concurrent",
    className: "accelerated-concurrent",
    sortable: !0,
    contentTemplate: ({ resolver: e, actionUrls: t }) => /* @__PURE__ */ l.jsxs("div", { children: [
      e.getConcurrentDegrees().then((n) => n).length > 0 && /* @__PURE__ */ l.jsx("div", { className: "cell-container", children: "concurrent" }),
      e.hasConcurrentOrAccelerateDegrees() && /* @__PURE__ */ l.jsxs("div", { className: "cell-container", children: [
        /* @__PURE__ */ l.jsx("a", { href: Id(e, t.majorInfoUrl), children: "4+1 years" }),
        /* @__PURE__ */ l.jsx(
          _a,
          {
            popover: {
              title: "4+1 years",
              body: () => fetch(Wb(e.getAcadPlan())),
              withAuto: !1
            }
          }
        )
      ] })
    ] })
  },
  {
    dataKey: "CollegeSchool",
    label: "College/School",
    className: "college",
    sortable: !0,
    contentTemplate: ({ resolver: e }) => /* @__PURE__ */ l.jsx("a", { href: e.getCollegeUrl(), children: e.getCollegeDesc() })
  }
  // TODO: THIS COMPONENT IS CURRENTLY DEFERRED
  // {
  //   dataKey: "compare-fav",
  //   label: "Compare and favorite",
  //   className: "compare-fav",
  //   // todo: refactor this solution
  //   headerTemplate: () => (
  //     <div>
  //       <InfoButtonIcon
  //         onMouseOver={null}
  //         onClick={() => alert("Compare and favorite: info....")}
  //       />
  //     </div>
  //   ),
  //   contentTemplate: ({ row, rowIndex }) => (
  //     <form className="uds-form cell-container">
  //       <div className="form-check m-0">
  //         <input
  //           className="form-check-input"
  //           type="checkbox"
  //           id={`fav-button-${rowIndex}`}
  //           value="option1"
  //         />
  //         <label
  //           className="form-check-label"
  //           htmlFor={`fav-button-${rowIndex}`}
  //         >
  //           &nbsp;
  //         </label>
  //       </div>
  //       <FavButton onClick={() => saveFav(row["AcadPlan"])} />
  //     </form>
  //   ),
  // },
  // TODO: THIS COMPONENT IS CURRENTLY DEFERRED
  // {
  //   dataKey: "compare-apply-info",
  //   label: "",
  //   hasInfo: true,
  //   ariaLabel: "Apply Now or Request Info",
  //   className: "apply-info",
  //   contentTemplate: ({ resolver }) => (
  //     <div className="row flex-column  align-items-end p-1">
  //       <ApplyNow
  //         onClick={() =>
  //           // todo: refactor this solution
  //           alert("APPLY NOW: TODO...")
  //         }
  //       />
  //       <RequestInfo
  //         href={requestInfoLink(
  //           resolver.getAcadPlan(),
  //           resolver.getMajorDesc(),
  //           resolver.getEmailAddress()
  //         )}
  //       />
  //     </div>
  //   ),
  // },
], ux = ks`
  @keyframes loading {
    40% {
      background-position: 100% 0;
    }
    100% {
      background-position: 100% 0;
    }
  }

  &[data-loading="true"] {
    td {
      position: relative;

      .bar {
        background-color: #e7e7e7;
        height: 14px;
        border-radius: 7px;
        width: 80%;
      }

      &:after {
        position: absolute;
        transform: translateY(-50%);
        top: 50%;
        left: 0;
        content: "";
        display: block;
        width: 100%;
        height: 24px;
        background-image: linear-gradient(
          100deg,
          rgba(255, 255, 255, 0),
          rgba(255, 255, 255, 0.5) 60%,
          rgba(255, 255, 255, 0) 80%
        );
        background-size: 200px 24px;
        background-position: -100px 0;
        background-repeat: no-repeat;
        animation: loading 1s infinite;
      }
    }
  }
`, dx = be.table`
  ${ux}
  --table-border-color: #e5e5e5;

  background-color: #fafafa;
  border: 1px solid var(--table-border-color);
  border-collapse: collapse;
  padding: 5px;

  width: 100%;
  margin: 0 auto;
  clear: both;
  border-spacing: 0;

  a {
    text-decoration: none;
  }

  thead {
    background: #d0d0d0;
    th {
      outline: none;
      :focus {
        box-shadow:
          0px 0px 0px 2px #fff,
          0px 0px 0px 4px #191919 !important;
      }
    }
  }

  th,
  td {
    padding: 8px 12px;
    // display: inline-block;
  }

  tr {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;

    td {
      vertical-align: top;
    }

    .major {
      width: 250px;
      a {
        font-weight: 700;
      }
    }

    .degree {
      width: 75px;
    }

    .required-course {
      width: 100px;
    }

    .campus-location {
      width: 90px;
      & > div {
        width: fit-content;
      }
    }

    .accelerated-concurrent {
      width: 120px;
    }

    .college {
      width: 210px;
    }

    .compare-fav {
      // width: 180px;
    }

    .apply-info {
      width: 168px;
      & .btn {
        width: fit-content;
        :first-child {
          margin-bottom: 0.5rem;
        }
      }
    }
  }

  tbody {
    tr {
      border: 1px solid var(--table-border-color);
      border-top: 0;

      &:not(.row-info):hover {
        background-color: #e8e8e8;
      }

      .info-apply .cell-container {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 0.5rem;
      }

      td .cell-container {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        gap: 0.5rem;
      }
    }

    tr.row-info {
      td > div {
        position: relative;
      }

      input.togle-more-text {
        opacity: 0;
        position: absolute;
        pointer-events: none;

        &:checked + .desc-long {
          max-height: fit-content;
          overflow: auto;
        }

        &:not(:checked) + .desc-long::after {
          content: " ";
          height: 1rem;
          background: rgba(250, 250, 250, 0.9);
          box-shadow: -1px -2px 20px 15px #fafafa;
          width: 100%;
          position: absolute;
          bottom: 0;
        }

        &:checked + .desc-long + .label-more-less {
          .label-more {
            display: none;
          }
          .label-less {
            display: inline;
          }
        }

        &:not(:checked) + .desc-long + .label-more-less {
          .label-more {
            display: inline;
          }
          .label-less {
            display: none;
          }
        }
      }

      .desc-long {
        max-height: 200px;
        overflow: hidden;
        transform: max-width 0.6;
        p:last-child {
          margin-bottom: 0;
        }
      }

      label.label-more-less {
        cursor: pointer;
        line-height: normal;
        color: #8c1d40;
        text-align: right;
        border: 0;
        margin: 0;
        font-weight: 400;
        display: inline;
        position: absolute;
        bottom: 0.2rem;
        right: -2.5rem;
      }
    }

    tr.row-info {
      td:first-child {
        flex-basis: 55%;
      }

      td:last-child {
      }
    }

    tr:not([data-is-open="true"]) + tr.row-info {
      overflow: hidden;
      height: 0;
    }

    tr[data-is-open="true"] + tr.row-info {
      height: auto;
    }
  }
`, px = ({ resolver: e, id: t }) => {
  const n = mp(), r = (o) => {
    o.key === "Enter" && (n == null || n.current.click());
  };
  return /* @__PURE__ */ l.jsxs("div", { children: [
    /* @__PURE__ */ l.jsx("header", { children: /* @__PURE__ */ l.jsx("strong", { children: "Program Description:" }) }),
    /* @__PURE__ */ l.jsx("input", { className: "togle-more-text", type: "checkbox", id: `#${t}` }),
    /* @__PURE__ */ l.jsx(
      "div",
      {
        className: "desc-long",
        id: t,
        dangerouslySetInnerHTML: St(
          e.getFullDescription()
        )
      }
    ),
    /* @__PURE__ */ l.jsxs(
      "label",
      {
        ref: n,
        className: "label-more-less element-focus",
        htmlFor: `#${t}`,
        role: "button",
        tabIndex: 0,
        onKeyDown: r,
        children: [
          /* @__PURE__ */ l.jsx("span", { "data-testid": "more-text", className: "label-more", children: "[...more]" }),
          /* @__PURE__ */ l.jsx("span", { "data-testid": "less-text", className: "label-less", children: "[...less]" })
        ]
      }
    )
  ] });
}, mx = ({ resolver: e }) => /* @__PURE__ */ l.jsxs("div", { children: [
  /* @__PURE__ */ l.jsxs("div", { children: [
    /* @__PURE__ */ l.jsx("strong", { children: "Additional Program Fee: " }),
    e.hasAsuProgramFee() ? "Yes" : "No"
  ] }),
  /* @__PURE__ */ l.jsxs("div", { children: [
    /* @__PURE__ */ l.jsx("strong", { children: "Second Language Requirement: " }),
    e.hasAsuLangReqFlag() ? "Yes" : "No"
  ] }),
  e.hasMathReqFlag() && /* @__PURE__ */ l.jsx("div", { children: /* @__PURE__ */ l.jsxs("div", { children: [
    /* @__PURE__ */ l.jsx("strong", { children: "First Required Math Course: " }),
    /* @__PURE__ */ l.jsx("span", { children: e.getMinMathReq() }),
    e.getOtherMathReqCourse() && /* @__PURE__ */ l.jsx(
      "span",
      {
        dangerouslySetInnerHTML: St(
          e.getOtherMathReqCourse()
        )
      }
    )
  ] }) }),
  e.getMathIntensity() && /* @__PURE__ */ l.jsxs("div", { children: [
    /* @__PURE__ */ l.jsx("strong", { children: "Math Intensity: " }),
    e.getMathIntensity()
  ] }),
  e.hasStemOptText() && /* @__PURE__ */ l.jsxs("div", { children: [
    /* @__PURE__ */ l.jsx("strong", { children: "STEM OPT: " }),
    e.hasStemOptText()
  ] })
] }), fx = cn("row-"), zd = ({ programs: e, totalRows: t, loading: n, actionUrls: r }) => {
  var g, y;
  const o = te.useRef(null), i = te.useRef(null), { state: u } = fo(gr), d = (y = (g = u == null ? void 0 : u.listPageProps) == null ? void 0 : g.programList) == null ? void 0 : y.settings;
  let p = cx;
  u.listPageProps.programList.dataSource.program === "graduate" && (p = p.filter((x) => x.dataKey !== "RequiredCourses")), d != null && d.hideCollegeSchool && (p = p.filter((x) => x.dataKey !== "CollegeSchool"));
  const f = (x, N) => {
    const T = i.current.children;
    Array.prototype.forEach.call(
      T,
      (O, _) => _ !== x && O.setAttribute("data-is-open", "false")
    ), i.current.children[x].setAttribute("data-is-open", String(N));
  };
  return /* @__PURE__ */ l.jsx("section", { className: "container mb-4", "data-testid": "list-view", children: /* @__PURE__ */ l.jsxs(
    dx,
    {
      id: Td,
      ref: o,
      "data-loading": n,
      title: `${t} program found`,
      children: [
        /* @__PURE__ */ l.jsx("thead", { children: /* @__PURE__ */ l.jsx("tr", { role: "row", children: p.map((x) => {
          var N;
          return /* @__PURE__ */ l.jsx(
            "th",
            {
              tabIndex: 0,
              className: `${x.className}`,
              scope: "col",
              "aria-label": x.ariaLabel,
              children: ((N = x.headerTemplate) == null ? void 0 : N.call(x)) || /* @__PURE__ */ l.jsx("span", { children: x.label })
            },
            x.dataKey
          );
        }) }) }),
        /* @__PURE__ */ l.jsxs("tbody", { ref: i, "data-testid": "program-rows", children: [
          e.length === 0 ? /* @__PURE__ */ l.jsx("tr", { role: "presentation", children: /* @__PURE__ */ l.jsx(
            "td",
            {
              colSpan: p.length,
              "aria-label": "No result found for the filters applied",
              children: " "
            }
          ) }) : null,
          // programs
          e.map((x, N) => {
            const T = fx.next().value, j = N * 2, O = Jn(x);
            return /* @__PURE__ */ l.jsxs(Ec, { children: [
              /* @__PURE__ */ l.jsx("tr", { role: "row", children: p.map((_) => {
                var k;
                return /* @__PURE__ */ l.jsx(
                  "td",
                  {
                    className: `${_.className}`,
                    children: (k = _.contentTemplate) == null ? void 0 : k.call(_, {
                      resolver: O,
                      col: _,
                      row: x,
                      rowIndex: j,
                      onClick: f,
                      actionUrls: r
                    })
                  },
                  `${T}-${_.dataKey}`
                );
              }) }, T),
              /* @__PURE__ */ l.jsxs(
                "tr",
                {
                  id: `row-info-${j}`,
                  className: "row-info",
                  children: [
                    /* @__PURE__ */ l.jsx("td", { colSpan: 3, children: px({ resolver: O, id: `${T}-more-text` }) }, `${T}-info`),
                    /* @__PURE__ */ l.jsx("td", { colSpan: 2, children: mx({ resolver: O }) }, `${T}-extra-info`)
                  ]
                },
                `${T}-row-info`
              )
            ] }, T);
          })
        ] })
      ]
    }
  ) });
};
zd.propTypes = {
  ...gi
};
const gx = mi`

  .mobile-view {
    display: none;
  }
  [data-view-type="list-view"] {
    @media (max-width: 768px) {
      .desktop-view {
        display: none;
      }
      .mobile-view {
        display: block;
        .card-foldable .card-header h4 a {
          color: #8c1d40;
        }
      }
    }
  }
`, hx = {
  [Sd]: Ud,
  [ns]: zd
};
function Fd({
  dataViewComponent: e,
  loading: t,
  programs: n,
  actionUrls: r,
  degreesPerPage: o
}) {
  let i;
  o ? typeof o != "number" && (i = parseInt(o, 10)) : i = 8;
  const u = o || i, d = Ab(n.length, u), p = hx[e], [f, g] = Oe([]), y = (x, N) => {
    const T = (N - 1) * u, j = T + u;
    g(n.slice(T, j));
  };
  return Ke(() => {
    g(n.slice(0, u));
  }, [n]), /* @__PURE__ */ l.jsxs("section", { "data-testid": "program-list", "data-view-type": e, children: [
    /* @__PURE__ */ l.jsx(gx, {}),
    /* @__PURE__ */ l.jsx("div", { className: "desktop-view", children: /* @__PURE__ */ l.jsx(
      p,
      {
        loading: t,
        programs: f,
        totalRows: n == null ? void 0 : n.length,
        actionUrls: r,
        degreesPerPage: o || i
      }
    ) }),
    /* @__PURE__ */ l.jsx("div", { className: "mobile-view mb-2", children: /* @__PURE__ */ l.jsx(
      $d,
      {
        loading: t,
        programs: f,
        totalRows: n == null ? void 0 : n.length,
        actionUrls: r,
        degreesPerPage: o || i
      }
    ) }),
    n.length > 0 ? /* @__PURE__ */ l.jsx(
      Cu,
      {
        totalNumbers: 7,
        type: "default",
        background: "white",
        totalPages: d,
        onChange: y,
        showFirstButton: !0,
        showLastButton: !0
      }
    ) : /* @__PURE__ */ l.jsx("section", { className: "container no-space", children: /* @__PURE__ */ l.jsx(cb, { message: "No result found for the filters applied" }) })
  ] });
}
Fd.propTypes = {
  dataViewComponent: h.string,
  ...gi,
  degreesPerPage: h.number
};
const yx = be.div`
  label[for="search-field"] {
    margin-bottom: 0;
  }

  &[data-searching="true"] button {
    transform: scale(1.05);
    box-shadow:
      0px 0px 0px 2px #ffffff,
      0px 0px 0px 4px #191919 !important;
  }
`, qd = ({ value: e, onChange: t, onSearch: n }) => {
  const [r, o] = Oe(!1);
  let i;
  Ke(() => () => clearTimeout(i), []);
  const u = (d) => {
    Dt({
      event: "search",
      action: "type",
      name: "onenter",
      type: "search degree programs",
      text: d
    });
  };
  return /* @__PURE__ */ l.jsx(
    yx,
    {
      className: "container mt-5",
      "data-searching": r,
      "data-testid": "search-bar",
      children: /* @__PURE__ */ l.jsx("search", { children: /* @__PURE__ */ l.jsx(
        "form",
        {
          "data-testid": "search-bar-form",
          className: "uds-form p-0 col-md-6 col-sm-12",
          onSubmit: (d) => {
            d.preventDefault(), n(), o(!0), i = setTimeout(() => o(!1), 500), clearTimeout(i);
          },
          children: /* @__PURE__ */ l.jsxs("div", { className: "form-group mb-0 me-2", children: [
            /* @__PURE__ */ l.jsx("label", { htmlFor: "search-field", children: "Search" }),
            /* @__PURE__ */ l.jsxs("div", { className: "d-flex row align-items-baseline g-3", children: [
              /* @__PURE__ */ l.jsx("div", { className: "col-sm-12 col-md-6 align-self-end", children: /* @__PURE__ */ l.jsx(
                "input",
                {
                  "data-testid": "search-field",
                  id: "search-field",
                  value: e,
                  type: "text",
                  className: "form-control",
                  placeholder: "Search degree programs",
                  onChange: (d) => {
                    t(d.target.value), u(d.target.value);
                  }
                }
              ) }),
              /* @__PURE__ */ l.jsx("div", { className: "col-sm-12 col-md-6 mt-2 mt-sm-0", children: /* @__PURE__ */ l.jsx(
                Pt,
                {
                  "data-testid": "search-button",
                  color: "maroon",
                  label: "Search now",
                  ariaLabel: "Search now",
                  size: "default",
                  onClick: n
                }
              ) })
            ] })
          ] })
        }
      ) })
    }
  );
};
qd.propTypes = {
  value: h.string,
  onChange: h.func,
  onSearch: h.func
};
const bx = be(Ed)`
  .filter-switch-container {
    gap: 1rem;
  }
  @media (max-width: 768px) {
    & {
      font-size: 0.9rem;
    }
  }
`, xx = mi`
  @media (max-width: 480px) {
      div[class^=uds-hero] {
        grid-template-rows: 1fr auto auto 1.5rem auto;
    }
  }
`, wx = be.div.attrs(() => ({ className: "container" }))`
  border-bottom: 1px solid #d0d0d0;
  margin-bottom: calc(var(--uds-dp-section-margin) / 2);
  padding-bottom: calc(var(--uds-dp-section-margin) / 2);
`, Ds = ({
  appPathFolder: e,
  actionUrls: t,
  hasSearchBar: n = !0,
  hasFilters: r = !0,
  hero: o,
  introContent: i,
  programList: u,
  degreesPerPage: d
}) => {
  var ve;
  const [{ data: p, loading: f, error: g }, y] = Ou(), [x, N] = Oe(!1), [T, j] = Oe([]), [O, _] = Oe([]), [k, M] = Oe(""), D = (ve = u == null ? void 0 : u.settings) == null ? void 0 : ve.defaultView, v = [ns, Sd].includes(D) ? D : ns, [C, A] = Oe(v), E = Cd(u.dataSource, Nb), { defaultState: q } = fo(gr), { listingPageDefault: V } = q, {
    collegeAcadOrg: I,
    departmentCode: B,
    showInactivePrograms: U,
    blacklistAcadPlans: ne,
    program: J,
    cert: xe
  } = u.dataSource, [ee, Ge] = Oe({
    ...ao
  }), [de, W] = Oe({
    ...ao
  });
  Ub({
    dataSource: u.dataSource,
    tableView: T,
    programs: p,
    stateFilters: ee
  }), Ke(() => {
    typeof window < "u" && Mu({
      packageName: "app-degree-pages",
      component: "ListingPage",
      type: "NA",
      configuration: {
        programList: u,
        degreesPerPage: d
      }
    });
  }, []), Ke(() => {
    y(E);
  }, [E]), Ke(() => {
    let re = Yb(p || []);
    re = Sc({
      programs: re,
      filters: {
        collegeAcadOrg: I,
        departmentCode: B,
        blacklistAcadPlans: ne,
        program: J,
        showCerts: xe
      }
    }), _(re), j(re);
  }, [p, d]);
  const pe = async (re) => {
    const { acceleratedConcurrent: Xe, locations: we, asuLocals: un, keyword: dn } = re;
    N(!0), y(E);
    const pn = Sc({
      programs: O,
      filters: {
        collegeAcadOrg: I,
        departmentCode: B,
        acceleratedConcurrent: Xe,
        locations: un.length > 0 ? we.concat(vb) : we,
        keyword: dn,
        blacklistAcadPlans: ne,
        program: J
      }
    });
    Ge({ ...re }), W({ ...re }), j(pn), N(!1);
  }, Z = async () => {
    const re = {
      ...de,
      keyword: k
    };
    pe(re);
  }, Q = (re) => {
    f || x || pe(re);
  }, H = async (re) => {
    Ge(re);
  }, Y = () => {
    Ge(ao), W(ao), j(O), M("");
  }, L = (re, { value: Xe }) => {
    const we = re === "acceleratedConcurrent" ? Sb : de[re].filter((dn) => dn.value !== Xe), un = {
      ...de,
      [re]: we
    };
    pe(un);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(_d, {}),
    /* @__PURE__ */ l.jsx(xx, {}),
    g && /* @__PURE__ */ l.jsx(md, { message: kd }),
    o != null && o.hide ? null : /* @__PURE__ */ l.jsx("section", { "data-testid": "hero", children: /* @__PURE__ */ l.jsx(
      yo,
      {
        image: (o == null ? void 0 : o.image) || V.hero.image,
        title: {
          text: wb(u.dataSource),
          highlightColor: "gold",
          ...o == null ? void 0 : o.title,
          maxWidth: "100%"
        },
        contents: o == null ? void 0 : o.contents
      }
    ) }),
    /* @__PURE__ */ l.jsxs(bx, { "data-is-loading": f, className: "main-section dg-margin-top", children: [
      (i == null ? void 0 : i.breadcrumbs) && /* @__PURE__ */ l.jsx("div", { className: "container mt-4 mb-0", children: /* @__PURE__ */ l.jsx(
        Rd,
        {
          breadcrumbs: i.breadcrumbs,
          section: o ? o.title.text : ""
        }
      ) }),
      i ? /* @__PURE__ */ l.jsx(
        Rs,
        {
          applyNowUrl: (t == null ? void 0 : t.applyNowUrl) || V.actionUrls.applyNowUrl,
          type: i.type,
          header: i.header,
          title: i.title,
          contents: i.contents,
          image: i.image,
          video: i.video,
          photoGrid: i.photoGrid
        }
      ) : null,
      n || r ? /* @__PURE__ */ l.jsxs("section", { className: "no-space", children: [
        /* @__PURE__ */ l.jsx(Kb, {}),
        n ? /* @__PURE__ */ l.jsx(
          qd,
          {
            value: k,
            onChange: M,
            onSearch: Z
          }
        ) : null,
        r ? /* @__PURE__ */ l.jsx(
          Ld,
          {
            value: ee,
            onChange: H,
            onApply: Q,
            onClean: Y
          }
        ) : null,
        /* @__PURE__ */ l.jsx(wx, {})
      ] }) : null,
      /* @__PURE__ */ l.jsx("section", { className: "container", children: /* @__PURE__ */ l.jsx("div", { className: "d-flex justify-content-between filter-switch-container", children: r ? /* @__PURE__ */ l.jsx(
        Md,
        {
          value: de,
          onRemove: L
        }
      ) : null }) }),
      f || x ? /* @__PURE__ */ l.jsx(fd, {}) : /* @__PURE__ */ l.jsx(
        Fd,
        {
          dataViewComponent: C,
          loading: f || x,
          programs: T,
          actionUrls: t,
          degreesPerPage: d
        }
      )
    ] })
  ] });
};
Ds.propTypes = {
  appPathFolder: h.string,
  actionUrls: h.shape({
    applyNowUrl: h.string
  }),
  hasSearchBar: h.bool,
  hasFilters: h.bool,
  hero: h.shape(yo.propTypes),
  introContent: h.shape(Rs.propTypes),
  programList: h.shape({
    dataSource: yd,
    settings: fb
  }),
  degreesPerPage: h.number
};
const Hd = (e) => /* @__PURE__ */ l.jsx(Es, { listPageProps: e, children: /* @__PURE__ */ l.jsx(Ds, { ...e }) });
Hd.propTypes = Ds.propTypes;
const vx = be.section`
  position: relative;
  padding-top: var(--uds-dp-section-margin);
  padding-bottom: var(--uds-dp-section-margin);
`, Sx = be.div`
  background-image: url("https://asu.github.io/asu-unity-stack/@asu/unity-bootstrap-theme/static/media/TopoPatternWhite.529b0b3d.png");
  background-position: center;
  background-size: contain;
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100vw;
  max-width: 1920px;
  height: 100%;
  z-index: -1;
`;
function Tx() {
  return /* @__PURE__ */ l.jsxs(
    vx,
    {
      className: "container",
      id: Me.affordingCollege.targetIdName,
      "data-testid": "affording-college",
      children: [
        /* @__PURE__ */ l.jsx(Sx, {}),
        /* @__PURE__ */ l.jsx("h2", { children: /* @__PURE__ */ l.jsx("span", { className: "highlight-gold", children: "Affording college" }) }),
        /* @__PURE__ */ l.jsxs("div", { className: "mt-2 row", children: [
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              icon: ["fas", "calculator"],
              title: "Tuition estimator",
              body: "The tuition estimator shows the tuition and fee breakdown for your particular major, campus and residency status without financial aid.",
              buttons: [
                {
                  label: "Estimate tuition and fees",
                  ariaLabel: "Estimate tuition and fees",
                  color: "maroon",
                  href: "https://tuition.asu.edu/cost-calculator/tuition"
                }
              ]
            }
          ) }),
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              icon: ["fas", "award"],
              title: "Scholarships",
              body: "Scholarships are a type of aid that does not need to be paid back. Some you apply for and some are automatic.",
              buttons: [
                {
                  label: "Learn about scholarships",
                  ariaLabel: "Learn about scholarships",
                  color: "maroon",
                  href: "https://scholarships.asu.edu/"
                }
              ]
            }
          ) }),
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              icon: ["fas", "hand-holding-usd"],
              title: "Financial aid",
              body: "There are many financial aid options available for students. In fact, more than 80 percent of all ASU students receive some form of financial assistance every year.",
              buttons: [
                {
                  label: "Explore financial aid",
                  ariaLabel: "Explore financial aid",
                  color: "maroon",
                  href: "https://tuition.asu.edu/financial-aid"
                }
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
const Bd = be.ul`
  display: inline-flex;
  list-style: none;
  padding: 0;
  gap: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
    .btn {
      width: max-content;
      margin-left: 0;
      &:not(:first-child) {
        margin-top: 1rem;
      }
    }
  }
`, kx = ({
  transferRequirements: e = "",
  additionalRequirements: t = ""
}) => {
  const n = [
    {
      label: "Freshman",
      href: "https://admission.asu.edu/freshman/apply"
    },
    { label: "Transfer", href: "https://admission.asu.edu/transfer/apply" },
    {
      label: "International",
      href: "https://admission.asu.edu/international/undergrad-apply"
    },
    {
      label: "Readmission",
      href: "https://admission.asu.edu/undergrad/readmission"
    }
  ], r = [];
  return t != null && t.trim() && r.push({
    content: {
      header: "Additional Requirements",
      body: t
    }
  }), e != null && e.trim() && r.push({
    content: {
      header: "Transfer Admission Requirements",
      body: e
    }
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("p", { children: "All students are required to meet general university admission requirements" }),
    /* @__PURE__ */ l.jsx(
      Bd,
      {
        className: Kh("", {
          "mb-0": r.length === 0
        }),
        children: n.map(({ label: o, href: i }) => /* @__PURE__ */ l.jsx("li", { children: /* @__PURE__ */ l.jsx(
          Pt,
          {
            ariaLabel: o,
            color: "maroon",
            href: i,
            label: o,
            size: "small"
          }
        ) }, o))
      }
    ),
    r.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "mt-2 mb-4", children: /* @__PURE__ */ l.jsx(us, { cards: r, openedCard: 1 }) })
  ] });
}, Ax = (e) => {
  const t = "View Curriculum";
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("p", { children: "View curriculum below for a detailed list of courses and other requirements." }),
    /* @__PURE__ */ l.jsx(Bd, { children: /* @__PURE__ */ l.jsx("li", { children: /* @__PURE__ */ l.jsx(
      Pt,
      {
        ariaLabel: t,
        color: "maroon",
        href: e,
        label: t,
        size: "small"
      }
    ) }) })
  ] });
};
function Wd({
  graduateRequirements: e,
  transferRequirements: t,
  isMinorOrCertificate: n,
  additionalRequirements: r,
  minorRequirements: o,
  majorMapURL: i
}) {
  if (!e && !n)
    return /* @__PURE__ */ l.jsxs(
      "section",
      {
        id: Me.applicationRequirements.targetIdName,
        "data-testid": "application-requirements",
        children: [
          /* @__PURE__ */ l.jsx("h2", { children: /* @__PURE__ */ l.jsx("span", { className: "highlight-gold", children: "Admission requirements" }) }),
          kx({
            transferRequirements: t,
            additionalRequirements: r
          })
        ]
      }
    );
  const u = n ? "Program requirements" : "Degree requirements", d = e || o;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      "section",
      {
        id: Me.applicationRequirements.targetIdName,
        "data-testid": "application-requirements",
        children: [
          /* @__PURE__ */ l.jsx("h2", { children: /* @__PURE__ */ l.jsx("span", { className: "highlight-gold", children: u }) }),
          d ? /* @__PURE__ */ l.jsx(
            "div",
            {
              dangerouslySetInnerHTML: St(d)
            }
          ) : Ax(i)
        ]
      }
    ),
    /* @__PURE__ */ l.jsxs(
      "section",
      {
        id: Me.degreeRequirements.targetIdName,
        "data-testid": "degree-requirements",
        children: [
          /* @__PURE__ */ l.jsx("h2", { children: /* @__PURE__ */ l.jsx("span", { className: "highlight-gold", children: "Admission requirements" }) }),
          /* @__PURE__ */ l.jsx(
            "div",
            {
              dangerouslySetInnerHTML: St(
                r
              )
            }
          )
        ]
      }
    )
  ] });
}
Wd.propTypes = {
  graduateRequirements: h.string,
  transferRequirements: h.string,
  isMinorOrCertificate: h.bool,
  additionalRequirements: h.string,
  minorRequirements: h.string,
  majorMapURL: h.string
};
const $n = ({ item: e, type: t }) => {
  const n = cn("glance-"), r = () => typeof e == "object" ? e.map((o, i) => {
    const u = ["", "#"].includes(o.url) ? null : o.url;
    let d = "";
    return i > 0 && i < e.length - 1 && (d = ", "), i === e.length - 1 && e.length > 1 && (d = " or "), /* @__PURE__ */ l.jsxs(Ec, { children: [
      d,
      /* @__PURE__ */ l.jsx("a", { href: u, rel: "noreferrer", target: "_blank", children: o.text })
    ] }, n.next().value);
  }) : e;
  return /* @__PURE__ */ l.jsxs("li", { children: [
    /* @__PURE__ */ l.jsx("i", { className: `fas fa-${bc[t].icon} fa-li` }),
    /* @__PURE__ */ l.jsxs("strong", { children: [
      bc[t].title,
      ": "
    ] }),
    r()
  ] });
};
$n.propTypes = {
  item: h.oneOfType([
    h.arrayOf(es),
    h.string
  ]),
  type: h.string
};
const Gd = ({
  offeredBy: e,
  locations: t,
  firstRequirementMathCourse: n,
  mathIntensity: r,
  timeCommitment: o,
  stemOptText: i
}) => /* @__PURE__ */ l.jsxs(
  "section",
  {
    id: Me.atAGlance.targetIdName,
    "data-testid": "at-aglance",
    children: [
      /* @__PURE__ */ l.jsx("h2", { children: /* @__PURE__ */ l.jsx("span", { className: "highlight-gold", children: "At a glance: program details" }) }),
      /* @__PURE__ */ l.jsxs("ul", { className: "uds-list fa-ul maroon pt-2 pb-0 pe-0", children: [
        e && /* @__PURE__ */ l.jsx($n, { item: [e], type: "offeredBy" }),
        t && /* @__PURE__ */ l.jsx($n, { item: t, type: "locations" }),
        n && /* @__PURE__ */ l.jsx(
          $n,
          {
            item: n,
            type: "firstRequirementMathCourse"
          }
        ),
        r && /* @__PURE__ */ l.jsx($n, { item: r, type: "mathIntensity" }),
        o && /* @__PURE__ */ l.jsx($n, { item: o, type: "timeCommitment" }),
        i && /* @__PURE__ */ l.jsx($n, { item: i, type: "stemOptText" })
      ] })
    ]
  }
);
Gd.propTypes = {
  offeredBy: es.isRequired,
  locations: h.arrayOf(es).isRequired,
  firstRequirementMathCourse: h.string.isRequired,
  mathIntensity: h.string,
  timeCommitment: h.string,
  stemOptText: h.string
};
const jx = `
ASU offers this program in an online format
 with multiple enrollment sessions throughout
  the year. Applicants may view the program
   description and request more information.`;
function Vd({ image: e, learnMoreLink: t, contents: n }) {
  const r = `linear-gradient(180deg, #19191900 0%, #191919c9 100%),url('${e.url}')`, o = cn("attend-online-");
  return /* @__PURE__ */ l.jsx(
    "section",
    {
      id: Me.attendOnline.targetIdName,
      className: "uds-card-and-image",
      style: {
        backgroundImage: r
      },
      "data-testid": "attend-online",
      children: /* @__PURE__ */ l.jsx("div", { className: "uds-card-and-image-container", children: /* @__PURE__ */ l.jsxs("div", { className: "card card-centered", children: [
        /* @__PURE__ */ l.jsx("i", { className: "fas fa-wifi fa-2x card-icon-top" }),
        /* @__PURE__ */ l.jsx("div", { className: "card-header", children: /* @__PURE__ */ l.jsx("h3", { className: "card-title", children: "Attend online" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "card-body", children: n ? n.map((i) => /* @__PURE__ */ l.jsx("p", { children: i }, o.next().value)) : /* @__PURE__ */ l.jsx("p", { children: jx }) }),
        /* @__PURE__ */ l.jsx("div", { className: "card-button", children: /* @__PURE__ */ l.jsx(
          Pt,
          {
            label: "Learn about online options",
            ariaLabel: "Learn about online options",
            href: t,
            color: "maroon",
            size: "small"
          }
        ) })
      ] }) })
    }
  );
}
Vd.propTypes = {
  learnMoreLink: h.string,
  image: Jt,
  contents: h.arrayOf(
    h.shape({
      text: h.string
    })
  )
};
function Yd({ breadcrumbs: e, section: t }) {
  const n = cn("breadcrumb-");
  return e && /* @__PURE__ */ l.jsx("nav", { "aria-label": "breadcrumbs", "data-testid": "breadcrumbs", children: /* @__PURE__ */ l.jsx("ol", { className: "breadcrumb bg-white", children: e.map(
    (r) => r != null && r.isActive ? /* @__PURE__ */ l.jsx(
      "li",
      {
        className: "breadcrumb-item active",
        "aria-current": "page",
        children: /* @__PURE__ */ l.jsx(
          "a",
          {
            href: r == null ? void 0 : r.url,
            onClick: () => Dt({
              event: "link",
              action: "click",
              name: "onclick",
              type: "internal link",
              region: "main content",
              section: t,
              text: r.text
            }),
            children: r.text
          }
        )
      },
      n.next().value
    ) : /* @__PURE__ */ l.jsx("li", { className: "breadcrumb-item", children: /* @__PURE__ */ l.jsx(
      "a",
      {
        href: r == null ? void 0 : r.url,
        onClick: () => Dt({
          event: "link",
          action: "click",
          name: "onclick",
          type: "internal link",
          region: "main content",
          section: t,
          text: r.text
        }),
        children: r.text
      }
    ) }, n.next().value)
  ) }) });
}
Yd.propTypes = {
  breadcrumbs: h.arrayOf(ln),
  section: h.string
};
const Nx = be.section`
  width: 100%;
  & a {
    word-break: break-word;
  }
`, Kd = ({ contents: e, image: t }) => /* @__PURE__ */ l.jsx(
  Nx,
  {
    id: Me.careerOutlook.targetIdName,
    "data-testid": "career-outlook",
    children: /* @__PURE__ */ l.jsx(
      fr,
      {
        headingTag: "H2",
        title: Me.careerOutlook.text,
        contents: e,
        image: t
      }
    )
  }
);
Kd.propTypes = fr.propTypes;
const Cx = be.div`
  & p:last-of-type {
    margin-bottom: 0;
  }

  & a {
    word-break: break-word;
  }
`;
function Xd({ content: e }) {
  return /* @__PURE__ */ l.jsxs(
    "section",
    {
      id: Me.changeMajorRequirements.targetIdName,
      className: "change-your-major",
      "data-testid": "change-your-major",
      children: [
        /* @__PURE__ */ l.jsx("h2", { children: /* @__PURE__ */ l.jsx("span", { className: "highlight-gold", children: "Change your major requirements for current students" }) }),
        /* @__PURE__ */ l.jsx(
          Cx,
          {
            dangerouslySetInnerHTML: St(e)
          }
        )
      ]
    }
  );
}
Xd.propTypes = {
  content: h.string
};
function Jd({ content: e = "" }) {
  return /* @__PURE__ */ l.jsx(
    "div",
    {
      "data-testid": "custom-text",
      className: "mt-3",
      dangerouslySetInnerHTML: St(e)
    }
  );
}
Jd.propTypes = {
  content: h.string
};
const Zd = `
  width: unset !important;
  min-width: unset !important;
`, Qd = be.i`
  color: #fecc41;
  font-size: 1.2rem;
  ${Zd}
`, ep = be.i`
  color: #78be21;
  ${Zd}
`;
function tp({ data: e }) {
  return /* @__PURE__ */ l.jsx("div", { className: "uds-table mb-1", children: /* @__PURE__ */ l.jsxs("table", { children: [
    /* @__PURE__ */ l.jsx("thead", { children: /* @__PURE__ */ l.jsxs("tr", { children: [
      /* @__PURE__ */ l.jsx("th", { scope: "col", children: "Career" }),
      /* @__PURE__ */ l.jsx("th", { scope: "col", className: "text-end", children: "Growth*" }),
      /* @__PURE__ */ l.jsx("th", { scope: "col", className: "text-end", children: "Median Salary*" })
    ] }) }),
    /* @__PURE__ */ l.jsx("tbody", { children: e == null ? void 0 : e.map((t) => /* @__PURE__ */ l.jsxs("tr", { children: [
      /* @__PURE__ */ l.jsxs("th", { scope: "row", style: { fontWeight: "normal" }, children: [
        /* @__PURE__ */ l.jsx("a", { href: t.career.url, target: "_blank", rel: "noreferrer", children: t.career.text }),
        t.greenOccupation && /* @__PURE__ */ l.jsx(ep, { className: "fas fa-leaf ms-1" }),
        t.brightOutlook && /* @__PURE__ */ l.jsx(Qd, { className: "fas fa-sun ms-1" })
      ] }),
      /* @__PURE__ */ l.jsxs("td", { className: "text-end", children: [
        +t.growth,
        "%"
      ] }),
      /* @__PURE__ */ l.jsx("td", { className: "text-end", children: t.medianSalary || 0 })
    ] }, t.career.url)) })
  ] }) });
}
tp.propTypes = {
  data: h.arrayOf(bd)
};
function np({ tableData: e }) {
  return /* @__PURE__ */ l.jsxs(
    "section",
    {
      id: Me.exampleCareers.targetIdName,
      className: "container",
      "data-testid": "example-careers",
      children: [
        /* @__PURE__ */ l.jsx("h3", { children: "Example careers" }),
        /* @__PURE__ */ l.jsx("p", { children: "Example job titles and salaries listed below are not necessarily entry level, and students should take into consideration how years of experience and geographical location may affect pay scales. Some jobs also may require advanced degrees, certifications or state-specific licensure." }),
        /* @__PURE__ */ l.jsxs("div", { className: "mt-4 mb-4", children: [
          /* @__PURE__ */ l.jsx(tp, { data: e }),
          /* @__PURE__ */ l.jsx("p", { children: /* @__PURE__ */ l.jsx("small", { children: "* Data obtained from the Occupational Information Network (O*NET) under sponsorship of the U.S. Department of Labor/Employment and Training Administration (USDOL/ETA)." }) })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "d-flex", children: [
          /* @__PURE__ */ l.jsxs("p", { className: "me-3", children: [
            /* @__PURE__ */ l.jsx(Qd, { className: "fas fa-sun me-1" }),
            "Bright outlook"
          ] }),
          /* @__PURE__ */ l.jsxs("p", { children: [
            /* @__PURE__ */ l.jsx(ep, { className: "fas fa-leaf me-1" }),
            "Green occupation"
          ] })
        ] })
      ]
    }
  );
}
np.propTypes = {
  tableData: h.arrayOf(bd)
};
const Ox = be.ul`
  list-style-type: none;
  padding-left: 0px;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  max-height: 320px;
  li:not(:last-child) {
    margin-bottom: 1rem;
  }
  @media (max-width: 767px) {
    max-height: 100%;
  }
`, is = ({ id: e, title: t, links: n }) => /* @__PURE__ */ l.jsxs("div", { id: e, className: "mt-4", children: [
  /* @__PURE__ */ l.jsx("h3", { children: t }),
  /* @__PURE__ */ l.jsx("p", { children: "This program allows students to obtain both a bachelor's and master's degree in as little as five years. It is offered as an accelerated bachelor's and master's degree with:" }),
  /* @__PURE__ */ l.jsx(Ox, { className: "mt-3 mb-3", children: n.map((r, o) => /* @__PURE__ */ l.jsx("li", { children: /* @__PURE__ */ l.jsx("a", { href: r.url, target: "_blank", rel: "noreferrer", children: r.title }) }, `${r.title}-${o}`)) }),
  /* @__PURE__ */ l.jsx("p", { className: "mb-0", children: "Acceptance to the graduate program requires a separate application. During their junior year, eligible students will be advised by their academic departments to apply." })
] });
is.propTypes = {
  id: h.string,
  title: h.string,
  links: ts
};
function rp({ acceleratedLinks: e, concurrentLinks: t }) {
  return /* @__PURE__ */ l.jsxs(
    "section",
    {
      id: Me.flexibleDegreeOptions.targetIdName,
      className: "container",
      "data-testid": "flexible-degree-options",
      children: [
        /* @__PURE__ */ l.jsx("h2", { children: /* @__PURE__ */ l.jsx("span", { className: "highlight-gold", children: "Flexible degree options" }) }),
        !!e.length && /* @__PURE__ */ l.jsx(
          is,
          {
            id: Me.flexibleDegreeOptions.acceleratedId,
            title: "Accelerated program options",
            links: e
          }
        ),
        !!t.length && /* @__PURE__ */ l.jsx(
          is,
          {
            id: Me.flexibleDegreeOptions.concurrentId,
            title: "Concurrent degree program",
            links: t
          }
        )
      ]
    }
  );
}
rp.propTypes = {
  acceleratedLinks: ts,
  concurrentLinks: ts
};
const _x = be.section`
  width: 100%;
  & a {
    word-break: break-word;
  }
`, op = ({ contents: e, image: t }) => /* @__PURE__ */ l.jsx(
  _x,
  {
    id: Me.globalOpportunity.targetIdName,
    "data-testid": "global-opportunity",
    children: /* @__PURE__ */ l.jsx(
      fr,
      {
        headingTag: "H2",
        title: Me.globalOpportunity.text,
        contents: e,
        image: t
      }
    )
  }
);
op.propTypes = fr.propTypes;
const ip = ({ url: e, altText: t }) => /* @__PURE__ */ l.jsx("div", { className: "uds-img pt-3 pb-3", "data-testid": "intro-image", children: /* @__PURE__ */ l.jsx("img", { src: e, className: "img-fluid", alt: t }) });
ip.propTypes = { ...js };
const Ex = (e, t) => {
  if (e !== "youtube")
    return t;
  const n = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/, r = t.match(n);
  return r && r[7].length === 11 ? `https://www.youtube.com/embed/${r[7]}` : t;
}, Rx = be.div`
  .uds-video-container {
    margin: 0;
    margin-top: 1.5rem;
    margin-bottom: 1.5rem;
  }
`, ap = ({ type: e, url: t, vttUrl: n, title: r }) => /* @__PURE__ */ l.jsx(Rx, { "data-testid": "intro-video", children: /* @__PURE__ */ l.jsx(
  hs,
  {
    type: e,
    url: Ex(e, t),
    vttUrl: n,
    title: r,
    controls: !0
  }
) });
ap.propTypes = { ...Ns };
function sp({ contents: e = [] }) {
  return /* @__PURE__ */ l.jsx("div", { "data-testid": "market-text", children: e.map((t, n) => /* @__PURE__ */ l.jsx(
    "div",
    {
      className: `mt-3 ${cr(t.cssClass)}`,
      dangerouslySetInnerHTML: St(t.text)
    },
    `content-${n + 1}`
  )) });
}
sp.propTypes = {
  contents: h.arrayOf(ei)
};
function lp({ cards: e, defaultCards: t }) {
  var n, r, o, i, u, d, p, f, g, y, x, N;
  return /* @__PURE__ */ l.jsxs(
    "section",
    {
      className: "container",
      id: Me.nextSteps.targetIdName,
      "data-testid": "next-steps",
      children: [
        /* @__PURE__ */ l.jsx("h2", { children: "Next steps to attend ASU" }),
        /* @__PURE__ */ l.jsxs("div", { className: "mt-2 row", children: [
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              icon: ((n = e == null ? void 0 : e.learnMore) == null ? void 0 : n.icon) ?? t.learnMore.icon,
              title: ((r = e == null ? void 0 : e.learnMore) == null ? void 0 : r.title) ?? t.learnMore.title,
              body: ((o = e == null ? void 0 : e.learnMore) == null ? void 0 : o.content) ?? t.learnMore.content,
              buttons: [
                ((i = e == null ? void 0 : e.learnMore) == null ? void 0 : i.buttonLink) ?? t.learnMore.buttonLink
              ]
            }
          ) }),
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              icon: ((u = e == null ? void 0 : e.apply) == null ? void 0 : u.icon) ?? t.apply.icon,
              title: ((d = e == null ? void 0 : e.apply) == null ? void 0 : d.title) ?? t.apply.title,
              body: ((p = e == null ? void 0 : e.apply) == null ? void 0 : p.content) ?? t.apply.content,
              buttons: [
                ((f = e == null ? void 0 : e.apply) == null ? void 0 : f.buttonLink) ?? t.apply.buttonLink
              ]
            }
          ) }),
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              icon: ((g = e == null ? void 0 : e.visit) == null ? void 0 : g.icon) ?? t.visit.icon,
              title: ((y = e == null ? void 0 : e.visit) == null ? void 0 : y.title) ?? t.visit.title,
              body: ((x = e == null ? void 0 : e.visit) == null ? void 0 : x.content) ?? t.visit.content,
              buttons: [
                ((N = e == null ? void 0 : e.visit) == null ? void 0 : N.buttonLink) ?? t.visit.buttonLink
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
lp.propTypes = {
  cards: h.shape({
    learnMore: Mn,
    apply: Mn,
    visit: Mn
  }),
  defaultCards: h.shape({
    learnMore: Mn,
    apply: Mn,
    visit: Mn
  })
};
function cp({ content: e = "" }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "container", "data-testid": "professional-licensure", children: [
    /* @__PURE__ */ l.jsx("h3", { children: "Professional licensure" }),
    /* @__PURE__ */ l.jsx("p", { dangerouslySetInnerHTML: St(e) })
  ] });
}
cp.propTypes = {
  content: h.node
};
const Da = {
  event: "link",
  action: "click",
  name: "onclick",
  type: "internal link",
  region: "main content",
  section: "Program contact information"
}, Dx = be.ul`
  list-style: none;
  margin-left: 0rem;
  padding-left: 0rem;

  & li {
    display: flex;
    align-items: center;
    :not(:first-child) {
      display: flex;
      padding-bottom: 0.5rem;
    }

    :first-child div {
      display: flex;
    }

    :nth-of-type(2) {
      padding-bottom: 2rem;
    }

    > div {
      display: flex;
      align-items: center;
    }

    .c-icon,
    i {
      font-size: 1rem;
      margin-right: 0.5rem;
    }

    .office-loc {
      margin-left: 1.5rem;
    }
  }
`;
function up({ department: e, asuOfficeLoc: t, email: n, phone: r }) {
  return /* @__PURE__ */ l.jsxs(
    "section",
    {
      id: Me.programContactInfo.targetIdName,
      "data-testid": "program-contact-info",
      children: [
        /* @__PURE__ */ l.jsx("h2", { children: /* @__PURE__ */ l.jsx("span", { className: "highlight-gold", children: "Program contact information" }) }),
        /* @__PURE__ */ l.jsx("p", { children: "If you have questions related to admission, please fill out the request information form above and an admission specialist will contact you directly. For questions regarding faculty or courses, please use the contact information below." }),
        /* @__PURE__ */ l.jsxs(Dx, { className: "text-maroon", children: [
          /* @__PURE__ */ l.jsx("li", { children: /* @__PURE__ */ l.jsxs("div", { children: [
            /* @__PURE__ */ l.jsx(
              "i",
              {
                className: "c-icon fas icon-small fa-map-marker-alt",
                title: "Department  Address"
              }
            ),
            /* @__PURE__ */ l.jsx(
              "a",
              {
                href: e.url,
                onClick: () => Dt({ ...Da, text: e.text }),
                children: e.text
              }
            )
          ] }) }),
          /* @__PURE__ */ l.jsx("li", { children: /* @__PURE__ */ l.jsx("div", { className: "c-icon text-dark office-loc", children: t }) }),
          /* @__PURE__ */ l.jsxs("li", { children: [
            /* @__PURE__ */ l.jsx("i", { className: "c-icon fas icon-small fa-envelope", title: "Email" }),
            /* @__PURE__ */ l.jsx(
              "a",
              {
                href: `mailto:${n.url || n.text}`,
                onClick: () => Dt({ ...Da, text: n.text }),
                children: n.text
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs("li", { children: [
            /* @__PURE__ */ l.jsx("i", { className: "c-icon fas icon-small fa-phone", title: "Phone" }),
            /* @__PURE__ */ l.jsx(
              "a",
              {
                href: `tel:${r}`,
                onClick: () => Dt({ ...Da, text: r }),
                children: r
              }
            )
          ] })
        ] })
      ]
    }
  );
}
up.propTypes = {
  department: ln,
  asuOfficeLoc: h.string,
  email: ln,
  phone: h.string
};
function as({ content: e, stemOptText: t, programNotFound: n }) {
  return /* @__PURE__ */ l.jsxs("div", { "data-testid": "program-description", children: [
    /* @__PURE__ */ l.jsx("h2", { children: n ? "Program not found" : "Program description" }),
    /* @__PURE__ */ l.jsx(
      "div",
      {
        "data-testid": "program-description-body",
        dangerouslySetInnerHTML: St(e)
      }
    ),
    t && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx("p", { children: /* @__PURE__ */ l.jsx("strong", { children: hb }) }),
      /* @__PURE__ */ l.jsx(
        "div",
        {
          "data-testid": "stem-opt-text",
          dangerouslySetInnerHTML: St(t)
        }
      )
    ] })
  ] });
}
as.propTypes = {
  content: h.string,
  stemOptText: h.string,
  programNotFound: h.bool
};
const Px = "https://changemajor.apps.asu.edu/", Ix = "On-campus students", Lx = "Online students", Mx = "View major map -", Ac = "View major map";
function dp({
  onlineMajorMapURL: e = "",
  majorMapOnCampusURL: t = "",
  subPlnMajorMaps: n = [],
  subPlns: r = []
}) {
  const o = (g) => {
    const y = r.find(
      (x) => x.acadSubPlanCode === g
    );
    return y ? y.description : "";
  }, i = (g, y, x) => {
    g && x.push({
      href: g,
      text: y
    });
  }, u = [], d = [];
  n.forEach((g) => {
    const y = o(g.acadSubPlanCode), x = `${Mx} ${y}`;
    i(g.url, x, u);
  }), t && i(t, Ac, u), e && i(e, Ac, d);
  const p = (g, y) => /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("h5", { children: g }),
    /* @__PURE__ */ l.jsx("ul", { className: "mb-3", children: y.map((x) => /* @__PURE__ */ l.jsx("li", { children: /* @__PURE__ */ l.jsx("a", { href: x.href, children: x.text }) }, x.href)) })
  ] }), f = () => /* @__PURE__ */ l.jsxs("section", { className: "container ps-0", "data-testid": "required-course", children: [
    /* @__PURE__ */ l.jsx("h4", { children: "Required courses (major map)" }),
    u.length > 0 && p(Ix, u),
    d.length > 0 && p(Lx, d),
    /* @__PURE__ */ l.jsxs("div", { className: "mt-3", children: [
      /* @__PURE__ */ l.jsx("strong", { children: "What if:" }),
      " See how your courses can be applied to another major and find out how to ",
      /* @__PURE__ */ l.jsx("a", { href: Px, children: "change your major" })
    ] })
  ] });
  return !(n != null && n.length) && !e && !t ? /* @__PURE__ */ l.jsx("div", {}) : f();
}
dp.propTypes = {
  onlineMajorMapURL: h.string,
  majorMapOnCampusURL: h.string,
  subPlnMajorMaps: h.arrayOf(
    h.shape({
      campus: h.string,
      acadSubPlanCode: h.string,
      defaultFlag: h.bool,
      url: h.string
    })
  ),
  subPlns: h.arrayOf(
    h.shape({
      acadSubPlanCode: h.string,
      description: h.string
    })
  )
};
const pp = ({ sectionIntroText: e, cards: t, defaultCards: n }) => {
  var r, o, i, u, d, p, f, g, y, x, N, T, j, O, _, k, M, D, v, C, A, E, q, V, I, B, U, ne, J, xe, ee, Ge, de, W, pe, Z, Q, H, Y, L, ve, re;
  return /* @__PURE__ */ l.jsxs(
    "section",
    {
      id: Me.whyChooseAsu.targetIdName,
      className: "container",
      "data-testid": "why-choose-asu",
      children: [
        /* @__PURE__ */ l.jsx("h2", { children: "Why choose ASU" }),
        /* @__PURE__ */ l.jsx(
          "div",
          {
            dangerouslySetInnerHTML: St(e)
          }
        ),
        /* @__PURE__ */ l.jsxs("div", { className: "mt-2 row", children: [
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              image: ((o = (r = t == null ? void 0 : t.faculty) == null ? void 0 : r.image) == null ? void 0 : o.url) ?? n.faculty.image.url,
              imageAltText: ((u = (i = t == null ? void 0 : t.faculty) == null ? void 0 : i.image) == null ? void 0 : u.altText) ?? n.faculty.image.altText,
              title: ((d = t == null ? void 0 : t.faculty) == null ? void 0 : d.title) ?? n.faculty.title,
              body: ((p = t == null ? void 0 : t.faculty) == null ? void 0 : p.text) ?? n.faculty.text,
              buttons: [((f = t == null ? void 0 : t.faculty) == null ? void 0 : f.button) ?? n.faculty.button]
            }
          ) }),
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              image: ((y = (g = t == null ? void 0 : t.programs) == null ? void 0 : g.image) == null ? void 0 : y.url) ?? n.programs.image.url,
              imageAltText: ((N = (x = t == null ? void 0 : t.programs) == null ? void 0 : x.image) == null ? void 0 : N.altText) ?? n.programs.image.altText,
              title: ((T = t == null ? void 0 : t.programs) == null ? void 0 : T.title) ?? n.programs.title,
              body: ((j = t == null ? void 0 : t.programs) == null ? void 0 : j.text) ?? n.programs.text,
              buttons: [((O = t == null ? void 0 : t.programs) == null ? void 0 : O.button) ?? n.programs.button]
            }
          ) }),
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              image: ((k = (_ = t == null ? void 0 : t.research) == null ? void 0 : _.image) == null ? void 0 : k.url) ?? n.research.image.url,
              imageAltText: ((D = (M = t == null ? void 0 : t.research) == null ? void 0 : M.image) == null ? void 0 : D.altText) ?? n.research.image.altText,
              title: ((v = t == null ? void 0 : t.research) == null ? void 0 : v.title) ?? n.research.title,
              body: ((C = t == null ? void 0 : t.research) == null ? void 0 : C.text) ?? n.research.text,
              buttons: [((A = t == null ? void 0 : t.research) == null ? void 0 : A.button) ?? n.research.button]
            }
          ) }),
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              image: ((q = (E = t == null ? void 0 : t.inclusion) == null ? void 0 : E.image) == null ? void 0 : q.url) ?? n.inclusion.image.url,
              imageAltText: ((I = (V = t == null ? void 0 : t.inclusion) == null ? void 0 : V.image) == null ? void 0 : I.altText) ?? n.inclusion.image.altText,
              title: ((B = t == null ? void 0 : t.inclusion) == null ? void 0 : B.title) ?? n.inclusion.title,
              body: ((U = t == null ? void 0 : t.inclusion) == null ? void 0 : U.text) ?? n.inclusion.text,
              buttons: [
                ((ne = t == null ? void 0 : t.inclusion) == null ? void 0 : ne.button) ?? n.inclusion.button
              ]
            }
          ) }),
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              image: ((xe = (J = t == null ? void 0 : t.mentors) == null ? void 0 : J.image) == null ? void 0 : xe.url) ?? n.mentors.image.url,
              imageAltText: ((Ge = (ee = t == null ? void 0 : t.mentors) == null ? void 0 : ee.image) == null ? void 0 : Ge.altText) ?? n.mentors.image.altText,
              title: ((de = t == null ? void 0 : t.mentors) == null ? void 0 : de.title) ?? n.mentors.title,
              body: ((W = t == null ? void 0 : t.mentors) == null ? void 0 : W.text) ?? n.mentors.text,
              buttons: [((pe = t == null ? void 0 : t.mentors) == null ? void 0 : pe.button) ?? n.mentors.button]
            }
          ) }),
          /* @__PURE__ */ l.jsx("div", { className: "mt-2 col-12 col-md-6 col-lg-4", children: /* @__PURE__ */ l.jsx(
            We,
            {
              image: ((Q = (Z = t == null ? void 0 : t.honors) == null ? void 0 : Z.image) == null ? void 0 : Q.url) ?? n.honors.image.url,
              imageAltText: ((Y = (H = t == null ? void 0 : t.honors) == null ? void 0 : H.image) == null ? void 0 : Y.altText) ?? n.honors.image.altText,
              title: ((L = t == null ? void 0 : t.honors) == null ? void 0 : L.title) ?? n.honors.title,
              body: ((ve = t == null ? void 0 : t.honors) == null ? void 0 : ve.text) ?? n.honors.text,
              buttons: [((re = t == null ? void 0 : t.honors) == null ? void 0 : re.button) ?? n.honors.button]
            }
          ) })
        ] })
      ]
    }
  );
};
pp.propTypes = xd;
const Ps = ({
  appPathFolder: e,
  dataSource: t,
  anchorMenu: n,
  hero: r,
  introContent: o,
  atAGlance: i,
  applicationRequirements: u,
  changeMajorRequirements: d,
  affordingCollege: p,
  flexibleDegreeOptions: f,
  careerOutlook: g,
  exampleCareers: y,
  globalOpportunity: x,
  attendOnline: N,
  programContactInfo: T,
  nextSteps: j,
  whyChooseAsu: O
}) => {
  var U, ne, J, xe;
  const [{ data: _, loading: k, error: M }, D] = Ou(), [v, C] = Oe(Jn({})), [A, E] = Oe({ accelerateData: [], concurrentData: [] }), q = Cd(t, Cb), { defaultState: V } = fo(gr), { detailPageDefault: I } = V;
  Ke(() => {
    typeof window < "u" && Mu({
      packageName: "app-degree-pages",
      component: "DetailPage",
      type: "NA",
      configuration: {
        dataSource: t
      }
    });
  }, []), Ke(() => {
    D(q);
  }, [q]), Ke(() => {
    if (_) {
      const ee = Jn(_);
      C(ee), ee.hasConcurrentOrAccelerateDegrees() && Db(
        [
          ee.getAccelerateDegrees(),
          ee.getConcurrentDegrees()
        ],
        E
      );
    }
  }, [_]);
  const B = n ? qb(n, v) : null;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(_d, {}),
    M && /* @__PURE__ */ l.jsx(md, { message: kd }),
    !(r != null && r.hide) && /* @__PURE__ */ l.jsx("section", { children: /* @__PURE__ */ l.jsx(
      yo,
      {
        image: (r == null ? void 0 : r.image) || I.hero.image,
        title: {
          ...I.hero.title,
          text: v.getMajorDesc(),
          ...r == null ? void 0 : r.title
        },
        contents: r == null ? void 0 : r.contents
      }
    ) }),
    /* @__PURE__ */ l.jsxs(Ed, { as: "div", "data-is-loading": k, className: "main-section", children: [
      !k && B && Hb(B) && /* @__PURE__ */ l.jsx(jd, { anchorMenu: B }),
      k && /* @__PURE__ */ l.jsx(fd, {}),
      !k && (_ != null && _.error ? /* @__PURE__ */ l.jsx("section", { className: "container mt-4 mb-0", children: /* @__PURE__ */ l.jsx(
        as,
        {
          content: yb,
          programNotFound: !0
        }
      ) }) : /* @__PURE__ */ l.jsxs("section", { className: "container mt-4 mb-0", children: [
        (o == null ? void 0 : o.breadcrumbs) && /* @__PURE__ */ l.jsx("div", { className: "row col-12", children: /* @__PURE__ */ l.jsx(
          Yd,
          {
            breadcrumbs: o.breadcrumbs,
            section: r ? r.title.text : v.getMajorDesc()
          }
        ) }),
        /* @__PURE__ */ l.jsxs("div", { className: "row flex-column-reverse flex-sm-row", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "col col-sm-12 col-md-7 col-lg-7", children: [
            /* @__PURE__ */ l.jsxs("section", { className: "intro", children: [
              !v.isValidActiveProgram() && /* @__PURE__ */ l.jsx(Jd, { content: v.getAsuCustomText() }),
              !(o != null && o.hideMarketText) && ((o == null ? void 0 : o.contents) || v.getMarketText()) && /* @__PURE__ */ l.jsx(
                sp,
                {
                  contents: (o == null ? void 0 : o.contents) || [
                    { text: v.getMarketText() }
                  ]
                }
              ),
              !(o != null && o.hideProgramDesc) && /* @__PURE__ */ l.jsx(
                as,
                {
                  content: v.getFullDescription(),
                  stemOptText: v.getStemOptText()
                }
              )
            ] }),
            !(i != null && i.hide) && /* @__PURE__ */ l.jsx(
              Gd,
              {
                offeredBy: (i == null ? void 0 : i.offeredBy) || {
                  text: v.getCollegeDesc(),
                  url: v.getCollegeUrl()
                },
                locations: (i == null ? void 0 : i.locations) || Fb(v),
                firstRequirementMathCourse: (i == null ? void 0 : i.firstRequirementMathCourse) || v.getMinMathReq(),
                mathIntensity: (i == null ? void 0 : i.mathIntensity) || v.getMathIntensity(),
                stemOptText: v.hasStemOptText()
              }
            ),
            !(o != null && o.hideRequiredCourses) && !v.isMinorOrCertificate() && /* @__PURE__ */ l.jsx(
              dp,
              {
                onlineMajorMapURL: v.getOnlineMajorMapURL(),
                majorMapOnCampusURL: v.getGeneralDegreeMajorMap(),
                subPlnMajorMaps: v.getSubPlnMajorMaps(),
                subPlns: v.getSubPln()
              }
            ),
            !(u != null && u.hide) && /* @__PURE__ */ l.jsx(
              Wd,
              {
                graduateRequirements: v.isGradProgram() ? v.getGraduateRequirements() : null,
                isMinorOrCertificate: v.isMinorOrCertificate(),
                minorRequirements: v.getMinorCourseRequirements(),
                additionalRequirements: v.getAdmissionsRequirementsText(),
                transferRequirements: v.getTransferAdmission(),
                majorMapURL: v.getGeneralDegreeMajorMap()
              }
            ),
            !(d != null && d.hide) && !v.isMinorOrCertificate() && !v.isGradProgram() && /* @__PURE__ */ l.jsx(Xd, { content: v.getChangeMajor() })
          ] }),
          /* @__PURE__ */ l.jsxs("div", { className: "col col-sm-12 col-md-5 col-lg-5", children: [
            (o == null ? void 0 : o.video) && /* @__PURE__ */ l.jsx(
              ap,
              {
                type: o.video.type,
                url: o.video.url,
                vttUrl: o.video.vttUrl,
                title: o.video.title
              }
            ),
            !(o != null && o.video) && /* @__PURE__ */ l.jsx(
              ip,
              {
                url: ((U = o == null ? void 0 : o.image) == null ? void 0 : U.url) || I.introContent.image.url,
                altText: ((ne = o == null ? void 0 : o.image) == null ? void 0 : ne.altText) || I.introContent.image.altText
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
          !(j != null && j.hide) && !v.isMinorOrCertificate() && /* @__PURE__ */ l.jsx(
            lp,
            {
              cards: j == null ? void 0 : j.cards,
              defaultCards: I.nextSteps.cards
            }
          ),
          !(p != null && p.hide) && /* @__PURE__ */ l.jsx(Tx, {}),
          !(f != null && f.hide) && v.hasConcurrentOrAccelerateDegrees() && /* @__PURE__ */ l.jsx(
            rp,
            {
              acceleratedLinks: wc(
                A.accelerateData
              ),
              concurrentLinks: wc(
                A.concurrentData
              )
            }
          ),
          !(g != null && g.hide) && v.getAsuCareerOpportunity() && /* @__PURE__ */ l.jsx(
            Kd,
            {
              image: (g == null ? void 0 : g.image) || I.careerOutlook.image,
              contents: [{ text: v.getAsuCareerOpportunity() }]
            }
          ),
          !(y != null && y.hide) && v.hasCareerData() && /* @__PURE__ */ l.jsx(
            np,
            {
              tableData: Ob(v.getCareerData())
            }
          ),
          v.getProfessionalLicensureText() && /* @__PURE__ */ l.jsx(
            cp,
            {
              content: v.getProfessionalLicensureText()
            }
          ),
          !(x != null && x.hide) && v.getGlobalExp() && /* @__PURE__ */ l.jsx(
            op,
            {
              contents: [{ text: v.getGlobalExp() }],
              image: (x == null ? void 0 : x.image) || I.globalOpportunity.image
            }
          ),
          !(O != null && O.hide) && /* @__PURE__ */ l.jsx(
            pp,
            {
              sectionIntroText: (O == null ? void 0 : O.sectionIntroText) || I.whyChooseAsu.sectionIntroText,
              cards: O == null ? void 0 : O.cards,
              defaultCards: I.whyChooseAsu.cards
            }
          ),
          !(N != null && N.hide) && v.isOnline() && /* @__PURE__ */ l.jsx(
            Vd,
            {
              learnMoreLink: v.getCurriculumUrl(),
              image: (N == null ? void 0 : N.image) || I.attendOnline.image
            }
          )
        ] }),
        !(T != null && T.hide) && /* @__PURE__ */ l.jsx("div", { className: "row", children: /* @__PURE__ */ l.jsx("div", { className: "col col-sm-12 col-md-6 col-lg-6 ", children: /* @__PURE__ */ l.jsx(
          up,
          {
            department: {
              text: v.getDepartmentName(),
              url: ((J = T == null ? void 0 : T.department) == null ? void 0 : J.url) || v.getPlanUrl()
            },
            email: {
              text: v.getEmailAddress(),
              url: ((xe = T == null ? void 0 : T.email) == null ? void 0 : xe.url) || v.getEmailAddress()
            },
            asuOfficeLoc: v.getAsuOfficeLoc(),
            phone: v.getPhone()
          }
        ) }) })
      ] }))
    ] })
  ] });
};
Ps.propTypes = {
  appPathFolder: h.string,
  dataSource: yd,
  anchorMenu: h.shape(Cs),
  hero: h.shape(yo.propTypes),
  introContent: h.shape({
    hideMarketText: h.bool,
    hideProgramDesc: h.bool,
    hideRequiredCourses: h.bool,
    breadcrumbs: Fo.arrayOf(ln),
    contents: Fo.arrayOf(h.object),
    video: pb,
    image: Jt
  }),
  atAGlance: h.shape({
    hide: h.bool,
    offeredBy: ln,
    locations: Fo.arrayOf(ln),
    firstRequirementMathCourse: h.string,
    mathIntensity: h.string,
    timeCommitment: h.string
  }),
  applicationRequirements: h.shape({ hide: h.bool }),
  changeMajorRequirements: h.shape({ hide: h.bool }),
  affordingCollege: h.shape({ hide: h.bool }),
  flexibleDegreeOptions: h.shape({ hide: h.bool }),
  careerOutlook: h.shape({
    hide: h.bool,
    image: Jt
  }),
  exampleCareers: h.shape({ hide: h.bool }),
  globalOpportunity: h.shape({
    hide: h.bool,
    image: Jt
  }),
  attendOnline: h.shape({
    hide: h.bool,
    image: Jt
  }),
  programContactInfo: h.shape({
    hide: h.bool,
    department: h.string,
    email: h.string
  }),
  nextSteps: h.shape({
    hide: h.bool,
    cards: h.arrayOf(Mn)
  }),
  whyChooseAsu: h.shape(xd)
};
const $x = (e) => /* @__PURE__ */ l.jsx(Es, { detailPageProps: e, children: /* @__PURE__ */ l.jsx(Ps, { ...e }) });
$x.propTypes = Ps.propTypes;
const Ux = (e, t, n) => {
  const r = document.querySelector(n);
  fp(r).render(te.createElement(e, t));
}, qx = ({ targetSelector: e, props: t }) => {
  Ux(Hd, t, e);
};
export {
  $x as DetailPage,
  Hd as ListingPage,
  qx as initListingPage
};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
/*! @license DOMPurify 3.4.17 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.4.17/LICENSE */
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
/*!
 * Glide.js v3.7.1
 * (c) 2013-2024 Jędrzej Chałubek (https://github.com/jedrzejchalubek/)
 * Released under the MIT License.
 */
