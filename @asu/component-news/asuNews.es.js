import te, { forwardRef as ye, createContext as qu, useState as Vt, useRef as go, useId as Kl, useCallback as ga, useEffect as Ot, Children as Xl, isValidElement as Zl, createElement as Jl, useContext as Ua } from "react";
import { createRoot as Vu } from "react-dom/client";
function Gu(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Ai = { exports: {} }, Rr = {};
var ss;
function Yu() {
  if (ss) return Rr;
  ss = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function n(r, o, i) {
    var c = null;
    if (i !== void 0 && (c = "" + i), o.key !== void 0 && (c = "" + o.key), "key" in o) {
      i = {};
      for (var d in o)
        d !== "key" && (i[d] = o[d]);
    } else i = o;
    return o = i.ref, {
      $$typeof: e,
      type: r,
      key: c,
      ref: o !== void 0 ? o : null,
      props: i
    };
  }
  return Rr.Fragment = t, Rr.jsx = n, Rr.jsxs = n, Rr;
}
var ls;
function Ku() {
  return ls || (ls = 1, Ai.exports = Yu()), Ai.exports;
}
var Te = Ku();
function Ha(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var cs = { exports: {} }, Lr = {}, us;
function Xu() {
  if (us) return Lr;
  us = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function n(r, o, i) {
    var c = null;
    if (i !== void 0 && (c = "" + i), o.key !== void 0 && (c = "" + o.key), "key" in o) {
      i = {};
      for (var d in o)
        d !== "key" && (i[d] = o[d]);
    } else i = o;
    return o = i.ref, {
      $$typeof: e,
      type: r,
      key: c,
      ref: o !== void 0 ? o : null,
      props: i
    };
  }
  return Lr.Fragment = t, Lr.jsx = n, Lr.jsxs = n, Lr;
}
var ds;
function Zu() {
  return ds || (ds = 1, cs.exports = Xu()), cs.exports;
}
var b = Zu(), fs = { exports: {} }, Oi, ps;
function Ju() {
  if (ps) return Oi;
  ps = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Oi = e, Oi;
}
var Ci, ms;
function Qu() {
  if (ms) return Ci;
  ms = 1;
  var e = /* @__PURE__ */ Ju();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, Ci = function() {
    function r(c, d, u, p, m, h) {
      if (h !== e) {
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
  }, Ci;
}
var hs;
function ed() {
  return hs || (hs = 1, fs.exports = /* @__PURE__ */ Qu()()), fs.exports;
}
var td = /* @__PURE__ */ ed();
const l = /* @__PURE__ */ Ha(td), nd = () => {
  const [e, t] = Vt(null), [n, r] = Vt(!1), [o, i] = Vt(null), [c, d] = Vt("");
  return Ot(() => {
    c && (() => {
      i(null), r(!0);
      try {
        fetch(c).then((u) => u.json()).then((u) => {
          t(u), r(!1);
        }).catch((u) => {
          i(u), r(!1);
        });
      } catch (u) {
        i(u);
      }
    })();
  }, [c]), [{ data: e, loading: n, error: o }, d];
}, rd = (e) => (e || []).join(" ");
function gs(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function od(e) {
  if (Array.isArray(e)) return e;
}
function id(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, o, i, c, d = [], u = !0, p = !1;
    try {
      if (i = (n = n.call(e)).next, t !== 0) for (; !(u = (r = i.call(n)).done) && (d.push(r.value), d.length !== t); u = !0) ;
    } catch (m) {
      p = !0, o = m;
    } finally {
      try {
        if (!u && n.return != null && (c = n.return(), Object(c) !== c)) return;
      } finally {
        if (p) throw o;
      }
    }
    return d;
  }
}
function ad() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function sd(e, t) {
  return od(e) || id(e, t) || ld(e, t) || ad();
}
function ld(e, t) {
  if (e) {
    if (typeof e == "string") return gs(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? gs(e, t) : void 0;
  }
}
const Ql = Object.entries, ys = Object.setPrototypeOf, cd = Object.isFrozen, ec = Object.getPrototypeOf, tc = Object.getOwnPropertyDescriptor;
let Ue = Object.freeze, Ye = Object.seal, Wn = Object.create, nc = typeof Reflect < "u" && Reflect, ya = nc.apply, ba = nc.construct;
Ue || (Ue = function(e) {
  return e;
});
Ye || (Ye = function(e) {
  return e;
});
ya || (ya = function(e, t) {
  for (var n = arguments.length, r = new Array(n > 2 ? n - 2 : 0), o = 2; o < n; o++) r[o - 2] = arguments[o];
  return e.apply(t, r);
});
ba || (ba = function(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
  return new e(...n);
});
const $t = ve(Array.prototype.forEach), ud = ve(Array.prototype.lastIndexOf), bs = ve(Array.prototype.pop), Ir = ve(Array.prototype.push), dd = ve(Array.prototype.slice), fd = ve(Array.prototype.splice), Gn = Array.isArray, Ei = rc(Set), Ni = ve(Set.prototype.add), jr = ve(Set.prototype.has), Tn = ve(String.prototype.toLowerCase), Ri = ve(String.prototype.toString), ws = ve(String.prototype.match), Dr = ve(String.prototype.replace), vs = ve(String.prototype.indexOf), pd = ve(String.prototype.trim), md = ve(Number.prototype.toString), hd = ve(Boolean.prototype.toString), xs = typeof BigInt > "u" ? null : ve(BigInt.prototype.toString), ks = typeof Symbol > "u" ? null : ve(Symbol.prototype.toString), nt = ve(Object.prototype.hasOwnProperty), Pr = ve(Object.prototype.toString), Ve = ve(RegExp.prototype.test), Ft = rc(TypeError);
function ve(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
    return ya(e, t, r);
  };
}
function rc(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return ba(e, n);
  };
}
function K(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Tn;
  if (ys && ys(e, null), !Gn(t)) return e;
  let r = t.length;
  for (; r--; ) {
    let o = t[r];
    if (typeof o == "string") {
      const i = n(o);
      i !== o && (cd(t) || (t[r] = i), o = i);
    }
    e[o] = !0;
  }
  return e;
}
function gd(e) {
  for (let t = 0; t < e.length; t++) nt(e, t) || (e[t] = null);
  return e;
}
function dt(e) {
  const t = Wn(null);
  for (const r of Ql(e)) {
    var n = sd(r, 2);
    const o = n[0], i = n[1];
    nt(e, o) && (Gn(i) ? t[o] = gd(i) : i && typeof i == "object" && i.constructor === Object ? t[o] = dt(i) : t[o] = i);
  }
  return t;
}
function yd(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return md(e);
    case "boolean":
      return hd(e);
    case "bigint":
      return xs ? xs(e) : "0";
    case "symbol":
      return ks ? ks(e) : "Symbol()";
    case "undefined":
      return Pr(e);
    case "function":
    case "object": {
      if (e === null) return Pr(e);
      const t = e, n = pt(t, "toString");
      if (typeof n == "function") {
        const r = n(t);
        return typeof r == "string" ? r : Pr(r);
      }
      return Pr(e);
    }
    default:
      return Pr(e);
  }
}
function pt(e, t) {
  for (; e !== null; ) {
    const r = tc(e, t);
    if (r) {
      if (r.get) return ve(r.get);
      if (typeof r.value == "function") return ve(r.value);
    }
    e = ec(e);
  }
  function n() {
    return null;
  }
  return n;
}
function bd(e, t) {
  for (; e !== null; ) {
    const n = tc(e, t);
    if (n) return n.get ? ve(n.get) : null;
    e = ec(e);
  }
  return null;
}
function wd(e) {
  try {
    return Ve(e, ""), !0;
  } catch {
    return !1;
  }
}
const Ss = Ue([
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
]), Li = Ue([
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
]), Ii = Ue([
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
]), vd = Ue([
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
]), ji = Ue([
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
]), xd = Ue([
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
]), _s = Ue(["#text"]), Ts = Ue([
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
]), Di = Ue([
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
]), As = Ue([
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
]), oo = Ue([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), kd = Ye(/{{[\w\W]*|^[\w\W]*}}/g), Sd = Ye(/<%[\w\W]*|^[\w\W]*%>/g), _d = Ye(/\${[\w\W]*/g), Td = Ye(/^data-[\-\w.\u00B7-\uFFFF]+$/), Ad = Ye(/^aria-[\-\w]+$/), Os = Ye(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Od = Ye(/^(?:\w+script|data):/i), Cd = Ye(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Ed = Ye(/^html$/i), Nd = Ye(/^[a-z][.\w]*(-[.\w]+)+$/i), Pi = Ye(/<[/\w!]/g), Cs = Ye(/<[/\w]/g), Rd = Ye(/<\/no(script|embed|frames)/i), Es = Ye(/\/>/i), Re = {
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
}, Ld = Ue(K({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Id = function() {
  return typeof window > "u" ? null : window;
}, jd = function(e, t) {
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
}, Ns = function() {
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
}, Kt = function(e, t, n, r) {
  return nt(e, t) && Gn(e[t]) ? K(r.base ? dt(r.base) : {}, e[t], r.transform) : n;
}, Mi = function(e, t, n) {
  const r = nt(e, t) ? e[t] : void 0;
  return r && typeof r == "object" ? dt(r) : n();
};
function oc() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Id();
  const t = (s) => oc(s);
  if (t.version = "3.4.17", t.removed = [], !e || !e.document || e.document.nodeType !== Re.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const r = n, o = r.currentScript;
  e.DocumentFragment;
  const i = e.HTMLTemplateElement, c = e.Node, d = e.Element, u = e.NodeFilter;
  e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
  const p = e.DOMParser, m = e.trustedTypes, h = d.prototype, x = pt(h, "cloneNode"), _ = pt(h, "remove"), v = pt(h, "removeAttributeNode"), k = pt(h, "nextSibling"), A = pt(h, "childNodes"), T = pt(h, "parentNode"), w = pt(h, "shadowRoot"), j = pt(h, "attributes"), L = c && c.prototype ? pt(c.prototype, "nodeType") : null, R = c && c.prototype ? pt(c.prototype, "nodeName") : null, C = c && c.prototype ? pt(c.prototype, "ownerDocument") : null, S = function(s) {
    return L ? L(s) : s.nodeType;
  }, E = function(s) {
    return R ? R(s) : s.nodeName;
  }, V = bd(h, "namespaceURI"), ne = function(s) {
    return V ? V(s) : s.namespaceURI;
  };
  if (typeof i == "function") {
    const s = n.createElement("template");
    s.content && s.content.ownerDocument && (n = s.content.ownerDocument);
  }
  let P, re = "", $, fe = !1, oe = 0;
  const Fe = function() {
    if (oe > 0) throw Ft('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, de = function(s) {
    Fe(), oe++;
    try {
      return P.createHTML(s);
    } finally {
      oe--;
    }
  }, yt = function(s) {
    Fe(), oe++;
    try {
      return P.createScriptURL(s);
    } finally {
      oe--;
    }
  }, Ae = function() {
    return fe || ($ = jd(m, o), fe = !0), $;
  }, W = n, Oe = W.implementation, G = W.createNodeIterator, Y = W.createDocumentFragment, U = W.getElementsByTagName, q = r.importNode;
  let I = Ns();
  t.isSupported = typeof Ql == "function" && typeof T == "function" && Oe && Oe.createHTMLDocument !== void 0;
  const De = kd, bt = Sd, ot = _d, Ce = Td, ri = Ad, oi = Od, rr = Cd, ii = Nd;
  let or = Os, M = null;
  const nn = K({}, [
    ...Ss,
    ...Li,
    ...Ii,
    ...ji,
    ..._s
  ]);
  let z = null;
  const rn = K({}, [
    ...Ts,
    ...Di,
    ...As,
    ...oo
  ]);
  let Ee = Object.seal(Wn(null, {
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
  })), wt = null, ir = null;
  const Be = Object.seal(Wn(null, {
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
  let ar = !0, on = !0, sr = !1, an = !0, Pe = !1, Je = !0, Qe = !1, sn = !1, Nt = null, Rt = null, ln = !1, it = !1, Lt = !1, It = !1, lr = !0, cr = !1;
  const ur = "user-content-";
  let cn = !0, un = !1, et = null, at = {}, tt = null;
  const dr = K({}, [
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
  let fr = null;
  const pr = K({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let mr = null;
  const hr = K({}, [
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
  ]), jt = "http://www.w3.org/1998/Math/MathML", Dt = "http://www.w3.org/2000/svg", Ne = "http://www.w3.org/1999/xhtml";
  let st = Ne, dn = !1, fn = null;
  const ai = K({}, [
    jt,
    Dt,
    Ne
  ], Ri), gr = Ue([
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]);
  let pn = K({}, gr);
  const yr = Ue(["annotation-xml"]);
  let mn = K({}, yr);
  const si = K({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let vt = null;
  const li = ["application/xhtml+xml", "text/html"], ci = "text/html";
  let F = null, lt = null;
  const ui = n.createElement("form"), br = function(s) {
    return s instanceof RegExp || s instanceof Function;
  }, hn = function() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (lt && lt === s) return;
    (!s || typeof s != "object") && (s = {}), s = dt(s), vt = li.indexOf(s.PARSER_MEDIA_TYPE) === -1 ? ci : s.PARSER_MEDIA_TYPE, F = vt === "application/xhtml+xml" ? Ri : Tn, M = Kt(s, "ALLOWED_TAGS", nn, { transform: F }), z = Kt(s, "ALLOWED_ATTR", rn, { transform: F }), fn = Kt(s, "ALLOWED_NAMESPACES", ai, { transform: Ri }), mr = Kt(s, "ADD_URI_SAFE_ATTR", hr, {
      transform: F,
      base: hr
    }), fr = Kt(s, "ADD_DATA_URI_TAGS", pr, {
      transform: F,
      base: pr
    }), tt = Kt(s, "FORBID_CONTENTS", dr, { transform: F }), wt = Kt(s, "FORBID_TAGS", dt({}), { transform: F }), ir = Kt(s, "FORBID_ATTR", dt({}), { transform: F }), at = nt(s, "USE_PROFILES") ? s.USE_PROFILES && typeof s.USE_PROFILES == "object" ? dt(s.USE_PROFILES) : s.USE_PROFILES : !1, ar = s.ALLOW_ARIA_ATTR !== !1, on = s.ALLOW_DATA_ATTR !== !1, sr = s.ALLOW_UNKNOWN_PROTOCOLS || !1, an = s.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Pe = s.SAFE_FOR_TEMPLATES || !1, Je = s.SAFE_FOR_XML !== !1, Qe = s.WHOLE_DOCUMENT || !1, it = s.RETURN_DOM || !1, Lt = s.RETURN_DOM_FRAGMENT || !1, It = s.RETURN_TRUSTED_TYPE || !1, ln = s.FORCE_BODY || !1, lr = s.SANITIZE_DOM !== !1, cr = s.SANITIZE_NAMED_PROPS || !1, cn = s.KEEP_CONTENT !== !1, un = s.IN_PLACE || !1, or = wd(s.ALLOWED_URI_REGEXP) ? s.ALLOWED_URI_REGEXP : Os, st = typeof s.NAMESPACE == "string" ? s.NAMESPACE : Ne, pn = Mi(s, "MATHML_TEXT_INTEGRATION_POINTS", () => K({}, gr)), mn = Mi(s, "HTML_INTEGRATION_POINTS", () => K({}, yr));
    const a = Mi(s, "CUSTOM_ELEMENT_HANDLING", () => Wn(null));
    if (Ee = Wn(null), nt(a, "tagNameCheck") && br(a.tagNameCheck) && (Ee.tagNameCheck = a.tagNameCheck), nt(a, "attributeNameCheck") && br(a.attributeNameCheck) && (Ee.attributeNameCheck = a.attributeNameCheck), nt(a, "allowCustomizedBuiltInElements") && typeof a.allowCustomizedBuiltInElements == "boolean" && (Ee.allowCustomizedBuiltInElements = a.allowCustomizedBuiltInElements), Ye(Ee), Pe && (on = !1), Lt && (it = !0), at && (M = K({}, _s), z = Wn(null), at.html === !0 && (K(M, Ss), K(z, Ts)), at.svg === !0 && (K(M, Li), K(z, Di), K(z, oo)), at.svgFilters === !0 && (K(M, Ii), K(z, Di), K(z, oo)), at.mathMl === !0 && (K(M, ji), K(z, As), K(z, oo))), Be.tagCheck = null, Be.attributeCheck = null, nt(s, "ADD_TAGS") && (typeof s.ADD_TAGS == "function" ? Be.tagCheck = s.ADD_TAGS : Gn(s.ADD_TAGS) && (M === nn && (M = dt(M)), K(M, s.ADD_TAGS, F))), nt(s, "ADD_ATTR") && (typeof s.ADD_ATTR == "function" ? Be.attributeCheck = s.ADD_ATTR : Gn(s.ADD_ATTR) && (z === rn && (z = dt(z)), K(z, s.ADD_ATTR, F))), nt(s, "ADD_FORBID_CONTENTS") && Gn(s.ADD_FORBID_CONTENTS) && (tt === dr && (tt = dt(tt)), K(tt, s.ADD_FORBID_CONTENTS, F)), cn && (M["#text"] = !0), Qe && K(M, [
      "html",
      "head",
      "body"
    ]), M.table && (K(M, ["tbody"]), delete wt.tbody), s.TRUSTED_TYPES_POLICY) {
      if (typeof s.TRUSTED_TYPES_POLICY.createHTML != "function") throw Ft('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof s.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Ft('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const f = P;
      P = s.TRUSTED_TYPES_POLICY;
      try {
        re = de("");
      } catch (g) {
        throw P = f, g;
      }
    } else s.TRUSTED_TYPES_POLICY === null ? (P = void 0, re = "") : (P === void 0 && (P = Ae()), P && typeof re == "string" && (re = de("")));
    Ue && Ue(s), lt = s;
  }, wr = K({}, [
    ...Li,
    ...Ii,
    ...vd
  ]), vr = K({}, [...ji, ...xd]), di = function(s, a, f) {
    return a.namespaceURI === Ne ? s === "svg" : a.namespaceURI === jt ? s === "svg" && (f === "annotation-xml" || pn[f]) : !!wr[s];
  }, fi = function(s, a, f) {
    return a.namespaceURI === Ne ? s === "math" : a.namespaceURI === Dt ? s === "math" && mn[f] : !!vr[s];
  }, pi = function(s, a, f) {
    return a.namespaceURI === Dt && !mn[f] || a.namespaceURI === jt && !pn[f] ? !1 : !vr[s] && (si[s] || !wr[s]);
  }, mi = function(s) {
    const a = ne(s), f = Tn(E(s)), g = T(s);
    let y, O;
    return g && S(g) === Re.element ? (y = { namespaceURI: ne(g) }, O = Tn(E(g))) : (y = { namespaceURI: st }, O = "template"), fn[a] ? a === Dt ? di(f, y, O) : a === jt ? fi(f, y, O) : a === Ne ? pi(f, y, O) : !!(vt === "application/xhtml+xml" && fn[a]) : !1;
  }, Xe = function(s) {
    Ir(t.removed, { element: s });
    try {
      T(s).removeChild(s);
    } catch {
      if (_(s), !T(s)) throw Ft("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, xr = function(s, a, f) {
    try {
      v(s, a);
    } catch {
      try {
        s.removeAttribute(f);
      } catch {
      }
    }
  }, gn = function(s) {
    bn(s);
    const a = A(s);
    a && $t(dd(a), (g) => {
      try {
        _(g);
      } catch {
      }
    });
    const f = S(s) === Re.element ? j(s) : null;
    if (f) for (let g = f.length - 1; g >= 0; --g) {
      const y = f[g], O = y && y.name;
      typeof O == "string" && xr(s, y, O);
    }
  }, ct = function(s, a, f) {
    if (!f) try {
      f = a.getAttributeNode(s);
    } catch {
      f = null;
    }
    Ir(t.removed, {
      attribute: f || null,
      from: a
    });
    try {
      f ? v(a, f) : a.removeAttribute(s);
    } catch {
      try {
        a.removeAttribute(s);
      } catch {
      }
    }
    if (s === "is")
      if (it || Lt) try {
        Xe(a);
      } catch {
      }
      else try {
        a.setAttribute(s, "");
      } catch {
      }
  }, kr = function(s) {
    const a = j(s);
    if (a)
      for (let f = a.length - 1; f >= 0; --f) {
        const g = a[f], y = g && g.name;
        typeof y != "string" || z[F(y)] || xr(s, g, y);
      }
  }, yn = function(s, a) {
    let f = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const g = [s];
    for (; g.length > 0; ) {
      const y = g.pop();
      if (a(y) === !1) continue;
      if (f && S(y) === Re.element) {
        const N = w(y);
        We(N) && g.push(N);
      }
      const O = A(y);
      if (O) for (let N = O.length - 1; N >= 0; --N) g.push(O[N]);
    }
  }, bn = function(s) {
    yn(s, (a) => {
      S(a) === Re.element && kr(a);
    });
  }, wn = function(s) {
    const a = [];
    return yn(s, (f) => {
      a.push(f);
    }, !0), a;
  }, hi = function(s, a) {
    const f = Ei();
    $t(wn(s), (g) => {
      S(g) === Re.element && Ni(f, g);
    }), $t(a, (g) => {
      S(g) === Re.element && !jr(f, g) && kr(g);
    });
  }, Sr = function(s, a) {
    let f = !1;
    return $t(t.removed, (g) => {
      g.element && (f = f || g.element === s, bn(g.element));
    }), hi(s, a), f;
  }, gi = 8, yi = function(s, a) {
    const f = et;
    let g = null;
    const y = () => (g || (g = Ei(), $t(a, (O) => {
      Ni(g, O);
    })), g);
    for (let O = 0; ; O++) {
      const N = wn(s), D = [s];
      let ie = !1;
      if ($t(N, (_e) => {
        S(_e) === Re.documentFragment ? Ir(D, _e) : !ie && !jr(f, _e) && (ie = jr(y(), _e));
      }), !ie) return;
      if (O >= gi) throw Ft("the tree kept changing during in-place sanitization; refusing to return it");
      $t(D, (_e, ee) => {
        bi(_e, ee > 0, s, y());
      });
    }
  }, bi = function(s, a, f, g) {
    const y = vn(s);
    let O;
    for (; O = y.nextNode(); )
      !jr(g, O) || jr(et, O) || (a && Se(I.uponSanitizeShadowNode, O, null), kn(O, f), Sn(O, f), We(O.content) && kt(O.content));
  }, wi = function(s) {
    et && Ni(et, s);
  }, _r = function(s, a) {
    return Je ? s === "patchsrc" ? !0 : s === "for" && a !== "label" && a !== "output" : !1;
  }, vi = function(s) {
    Je && yn(s, (a) => {
      const f = S(a);
      if (f === Re.processingInstruction || f === Re.comment && Ve(Cs, a.data)) {
        try {
          _(a);
        } catch {
        }
        return !1;
      }
      if (f === Re.element) {
        const g = a, y = F(E(a));
        try {
          g.hasAttribute && g.hasAttribute("patchsrc") && g.removeAttribute("patchsrc"), g.hasAttribute && g.hasAttribute("for") && _r("for", y) && g.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, Tr = function(s) {
    let a = null, f = null;
    if (ln) s = "<remove></remove>" + s;
    else {
      const O = ws(s, /^[\r\n\t ]+/);
      f = O && O[0];
    }
    vt === "application/xhtml+xml" && st === Ne && (s = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + s + "</body></html>");
    const g = P ? de(s) : s;
    if (st === Ne) try {
      a = new p().parseFromString(g, vt);
    } catch {
    }
    if (!a || !a.documentElement) {
      a = Oe.createDocument(st, "template", null);
      try {
        a.documentElement.innerHTML = dn ? re : g;
      } catch {
      }
    }
    const y = a.body || a.documentElement;
    return s && f && y.insertBefore(n.createTextNode(f), y.childNodes[0] || null), st === Ne ? U.call(a, Qe ? "html" : "body")[0] : Qe ? a.documentElement : y;
  }, vn = function(s) {
    const a = C ? C(s) : s.ownerDocument;
    return G.call(a || s, s, u.SHOW_ELEMENT | u.SHOW_COMMENT | u.SHOW_TEXT | u.SHOW_PROCESSING_INSTRUCTION | u.SHOW_CDATA_SECTION, null);
  }, Pt = function(s) {
    return s = Dr(s, De, " "), s = Dr(s, bt, " "), s = Dr(s, ot, " "), s;
  }, xn = function(s) {
    var a;
    Ar(s);
    const f = (a = s.querySelectorAll) === null || a === void 0 ? void 0 : a.call(s, "template");
    f && $t(f, (g) => {
      We(g.content) && xn(g.content);
    });
  }, Ar = function(s) {
    s.normalize();
    const a = C ? C(s) : s.ownerDocument, f = G.call(a || s, s, u.SHOW_TEXT | u.SHOW_COMMENT | u.SHOW_CDATA_SECTION | u.SHOW_PROCESSING_INSTRUCTION, null);
    let g = f.nextNode();
    for (; g; )
      g.data = Pt(g.data), g = f.nextNode();
  }, Mt = function(s) {
    const a = R ? R(s) : null;
    return typeof a != "string" || F(a) !== "form" ? !1 : typeof s.nodeName != "string" || typeof s.textContent != "string" || typeof s.removeChild != "function" || s.attributes !== j(s) || typeof s.removeAttribute != "function" || typeof s.removeAttributeNode != "function" || typeof s.getAttributeNode != "function" || typeof s.setAttribute != "function" || typeof s.namespaceURI != "string" || typeof s.insertBefore != "function" || typeof s.hasChildNodes != "function" || s.nodeType !== L(s) || s.childNodes !== A(s);
  }, We = function(s) {
    if (!L || typeof s != "object" || s === null) return !1;
    try {
      return L(s) === Re.documentFragment;
    } catch {
      return !1;
    }
  }, xt = function(s) {
    if (!L || typeof s != "object" || s === null) return !1;
    try {
      return typeof L(s) == "number";
    } catch {
      return !1;
    }
  };
  function Se(s, a, f) {
    s.length !== 0 && $t(s, (g) => {
      g.call(t, a, f, lt);
    });
  }
  const xi = function(s, a) {
    return !!(Je && s.hasChildNodes() && !xt(s.firstElementChild) && Ve(Pi, s.textContent) && Ve(Pi, s.innerHTML) || Je && Ld[a] && S(s) === Re.element && ne(s) === Ne && (xt(s.firstElementChild) || typeof s.textContent == "string" && Ve(Pi, s.textContent)) || s.nodeType === Re.processingInstruction || Je && s.nodeType === Re.comment && Ve(Cs, s.data));
  }, zt = function(s, a) {
    if (s instanceof RegExp) return Ve(s, a);
    if (s instanceof Function) {
      for (var f = arguments.length, g = new Array(f > 2 ? f - 2 : 0), y = 2; y < f; y++) g[y - 2] = arguments[y];
      return !!s(a, ...g);
    }
    return !1;
  }, ki = function(s, a, f) {
    if (!wt[a] && Er(a) && zt(Ee.tagNameCheck, a)) return !1;
    if (cn && !tt[a] && !tt[Tn(a)]) {
      const g = T(s), y = A(s);
      if (y && g) {
        const O = y.length;
        for (let N = O - 1; N >= 0; --N) {
          const D = s === f ? x(y[N], !0) : y[N];
          g.insertBefore(D, k(s));
        }
      }
    }
    return Xe(s), !0;
  }, Or = function(s, a, f, g) {
    return s.length === 0 ? a : a === f || a === g ? dt(a) : a;
  }, ut = function(s, a) {
    return s === a || T(s) !== null ? !1 : (un && bn(s), !0);
  }, kn = function(s, a) {
    if (wi(s), Se(I.beforeSanitizeElements, s, null), ut(s, a)) return !0;
    if (Mt(s))
      return Xe(s), !0;
    const f = F(E(s));
    if (M = Or(I.uponSanitizeElement, M, nn, Nt), Se(I.uponSanitizeElement, s, {
      tagName: f,
      allowedTags: M
    }), ut(s, a)) return !0;
    if (xi(s, f))
      return Xe(s), !0;
    if (wt[f] || !(Be.tagCheck instanceof Function && Be.tagCheck(f)) && !M[f]) {
      const g = ki(s, f, a);
      return g === !1 && (Se(I.afterSanitizeElements, s, null), ut(s, a)) ? !0 : g;
    }
    if (S(s) === Re.element && !mi(s) || (f === "noscript" || f === "noembed" || f === "noframes") && Ve(Rd, s.innerHTML))
      return Xe(s), !0;
    if (Pe && s.nodeType === Re.text) {
      const g = Pt(s.textContent);
      s.textContent !== g && (Ir(t.removed, { element: s.cloneNode() }), s.textContent = g);
    }
    return Se(I.afterSanitizeElements, s, null), ut(s, a);
  }, Cr = function(s, a, f) {
    if (ir[a] || _r(a, s) || lr && (a === "id" || a === "name") && (f in n || f in ui)) return !1;
    const g = z[a] || Be.attributeCheck instanceof Function && Be.attributeCheck(a, s);
    return on && Ve(Ce, a) || ar && Ve(ri, a) ? !0 : g ? mr[a] || Ve(or, Dr(f, rr, "")) || (a === "src" || a === "xlink:href" || a === "href") && s !== "script" && vs(f, "data:") === 0 && fr[s] || sr && !Ve(oi, Dr(f, rr, "")) ? !0 : !f : Er(s) && zt(Ee.tagNameCheck, s) && zt(Ee.attributeNameCheck, a, s) || a === "is" && Ee.allowCustomizedBuiltInElements && zt(Ee.tagNameCheck, f);
  }, Si = K({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Er = function(s) {
    return !Si[Tn(s)] && Ve(ii, s);
  }, _i = function(s, a, f, g) {
    if (P && typeof m == "object" && typeof m.getAttributeType == "function" && !f) switch (m.getAttributeType(s, a)) {
      case "TrustedHTML":
        return de(g);
      case "TrustedScriptURL":
        return yt(g);
    }
    return g;
  }, Ti = function(s, a, f, g) {
    try {
      return f ? s.setAttributeNS(f, a, g) : s.setAttribute(a, g), Mt(s) ? (Xe(s), !1) : !0;
    } catch {
      return ct(a, s), !1;
    }
  }, Nr = function(s, a) {
    return Je && Ve(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, a) ? !0 : Tn(s) === "attributename" && ws(a, "href") !== null;
  }, Sn = function(s, a) {
    if (Se(I.beforeSanitizeAttributes, s, null), ut(s, a)) return;
    const f = s.attributes;
    if (!f || Mt(s)) return;
    z = Or(I.uponSanitizeAttribute, z, rn, Rt);
    const g = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: z,
      forceKeepAttr: void 0
    };
    let y = f.length;
    const O = F(s.nodeName);
    for (; y--; ) {
      const N = f[y], D = N.name, ie = N.namespaceURI, _e = N.value, ee = F(D), pe = _e;
      let be = D === "value" ? pe : pd(pe), qe = !1;
      if (g.attrName = ee, g.attrValue = be, g.keepAttr = !0, g.forceKeepAttr = void 0, Se(I.uponSanitizeAttribute, s, g), be = g.attrValue, cr && (ee === "id" || ee === "name") && vs(be, ur) !== 0 && (ct(D, s, N), be = ur + be, qe = !0), Nr(D, be)) {
        ct(D, s, N);
        continue;
      }
      if (!g.forceKeepAttr) {
        if (!g.keepAttr) {
          ct(D, s, N);
          continue;
        }
        if (!an && Ve(Es, be)) {
          ct(D, s, N);
          continue;
        }
        if (Pe && (be = Pt(be)), !Cr(O, ee, be)) {
          ct(D, s, N);
          continue;
        }
        be = _i(O, ee, ie, be), be !== pe && Ti(s, D, ie, be) && qe && bs(t.removed);
      }
    }
    Se(I.afterSanitizeAttributes, s, null), ut(s, a);
  }, kt = function(s) {
    let a = null;
    const f = vn(s);
    for (Se(I.beforeSanitizeShadowDOM, s, null); a = f.nextNode(); )
      if (Se(I.uponSanitizeShadowNode, a, null), kn(a, s), Sn(a, s), We(a.content) && kt(a.content), S(a) === Re.element) {
        const g = w(a);
        We(g) && (_n(g), kt(g));
      }
    Pe && Ar(s), Se(I.afterSanitizeShadowDOM, s, null);
  }, _n = function(s) {
    const a = [{
      node: s,
      shadow: null
    }];
    for (; a.length > 0; ) {
      const f = a.pop();
      if (f.shadow) {
        kt(f.shadow);
        continue;
      }
      const g = f.node, y = S(g) === Re.element, O = A(g);
      if (O) for (let N = O.length - 1; N >= 0; --N) a.push({
        node: O[N],
        shadow: null
      });
      if (y) {
        const N = R ? R(g) : null;
        if (typeof N == "string" && F(N) === "template") {
          const D = g.content;
          We(D) && a.push({
            node: D,
            shadow: null
          });
        }
      }
      if (y) {
        const N = w(g);
        We(N) && a.push({
          node: null,
          shadow: N
        }, {
          node: N,
          shadow: null
        });
      }
    }
  };
  return t.sanitize = function(s) {
    let a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, f = null, g = null, y = null, O = null;
    if (dn = !s, dn && (s = "<!-->"), typeof s != "string" && !xt(s) && (s = yd(s), typeof s != "string"))
      throw Ft("dirty is not a string, aborting");
    if (!t.isSupported) return s;
    sn ? (M = Nt, z = Rt) : hn(a), (I.uponSanitizeElement.length > 0 || I.uponSanitizeAttribute.length > 0) && (M = dt(M)), I.uponSanitizeAttribute.length > 0 && (z = dt(z)), t.removed = [];
    const N = un && typeof s != "string" && xt(s);
    let D = [];
    const ie = et;
    if (N) {
      vi(s);
      const pe = E(s);
      if (typeof pe == "string") {
        const be = F(pe);
        if (!M[be] || wt[be])
          throw gn(s), Ft("root node is forbidden and cannot be sanitized in-place");
      }
      if (Mt(s))
        throw gn(s), Ft("root node is clobbered and cannot be sanitized in-place");
      D = wn(s), et = Ei();
    } else if (xt(s))
      f = Tr("<!---->"), g = f.ownerDocument.importNode(s, !0), g.nodeType === Re.element && g.nodeName === "BODY" || g.nodeName === "HTML" ? f = g : f.appendChild(g), _n(f);
    else {
      if (!it && !Pe && !Qe && s.indexOf("<") === -1) return P && It ? de(s) : s;
      if (f = Tr(s), !f) return it ? null : It ? re : "";
    }
    f && ln && Xe(f.firstChild);
    const _e = N ? s : f;
    try {
      N && _n(s);
      const pe = vn(_e);
      for (; y = pe.nextNode(); )
        kn(y, _e), Sn(y, _e), We(y.content) && kt(y.content);
      N && yi(s, D);
    } catch (pe) {
      throw N && (gn(s), Sr(s, D)), pe;
    } finally {
      et = ie;
    }
    if (N) {
      if (Sr(s, D)) throw Ft("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Pe && xn(s), s;
    }
    if (it) {
      if (Pe && xn(f), Lt)
        for (O = Y.call(f.ownerDocument); f.firstChild; ) O.appendChild(f.firstChild);
      else O = f;
      return (z.shadowroot || z.shadowrootmode) && (O = q.call(r, O, !0)), O;
    }
    let ee = Qe ? f.outerHTML : f.innerHTML;
    return Qe && M["!doctype"] && f.ownerDocument && f.ownerDocument.doctype && f.ownerDocument.doctype.name && Ve(Ed, f.ownerDocument.doctype.name) && (ee = "<!DOCTYPE " + f.ownerDocument.doctype.name + `>
` + ee), Pe && (ee = Pt(ee)), P && It ? de(ee) : ee;
  }, t.setConfig = function() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    hn(s), sn = !0, Nt = M, Rt = z;
  }, t.clearConfig = function() {
    lt = null, sn = !1, Nt = null, Rt = null, P = $, re = "";
  }, t.isValidAttribute = function(s, a, f) {
    lt || hn({});
    const g = F(s), y = F(a);
    return typeof f == "string" && (Nr(a, f) || !an && Ve(Es, f)) ? !1 : Cr(g, y, f);
  }, t.addHook = function(s, a) {
    typeof a == "function" && nt(I, s) && Ir(I[s], a);
  }, t.removeHook = function(s, a) {
    if (nt(I, s)) {
      if (a !== void 0) {
        const f = ud(I[s], a);
        return f === -1 ? void 0 : fd(I[s], f, 1)[0];
      }
      return bs(I[s]);
    }
  }, t.removeHooks = function(s) {
    nt(I, s) && (I[s] = []);
  }, t.removeAllHooks = function() {
    I = Ns();
  }, t;
}
var Rs = oc();
let io = null;
function Dd() {
  return io || (typeof window < "u" ? io = Rs(window) : io = Rs), io;
}
const Vn = (e) => ({ __html: Dd().sanitize(e) });
l.shape({
  event: l.string,
  action: l.string,
  name: l.string,
  region: l.string,
  section: l.string,
  component: l.string,
  type: l.string,
  text: l.string
});
const Pd = ({
  event: e = "",
  action: t = "",
  name: n = "",
  type: r = "",
  section: o = "",
  text: i = "",
  region: c = "",
  component: d = "",
  eventCallback: u,
  eventTimeout: p
}) => {
  const { dataLayer: m } = window, h = {
    event: e.toLowerCase(),
    action: t.toLowerCase(),
    name: n.toLowerCase(),
    type: r.toLowerCase(),
    region: c.toLowerCase(),
    section: o.toLowerCase(),
    text: i.toLowerCase(),
    component: d.toLowerCase()
  };
  u && (h.eventCallback = u), p && (h.eventTimeout = p), m ? m.push(h) : u && u();
}, eo = ({ children: e }) => /* @__PURE__ */ b.jsx(b.Fragment, { children: e });
eo.propTypes = {
  children: l.oneOfType([
    l.arrayOf(l.node),
    l.node,
    l.string
  ])
};
var Ls = { exports: {} }, Is;
function Md() {
  return Is || (Is = 1, (function(e) {
    (function() {
      var t = {}.hasOwnProperty;
      function n() {
        for (var i = "", c = 0; c < arguments.length; c++) {
          var d = arguments[c];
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
        var c = "";
        for (var d in i)
          t.call(i, d) && i[d] && (c = o(c, d));
        return c;
      }
      function o(i, c) {
        return c ? i ? i + " " + c : i + c : i;
      }
      e.exports ? (n.default = n, e.exports = n) : window.classNames = n;
    })();
  })(Ls)), Ls.exports;
}
var zd = Md();
const Gt = /* @__PURE__ */ Ha(zd);
({
  ...eo.propTypes
});
const ic = ({ children: e, className: t = "container", ...n }) => /* @__PURE__ */ b.jsx("div", { className: t, ...n, children: /* @__PURE__ */ b.jsx("div", { className: "row", children: e }) });
ic.propTypes = {
  children: eo.propTypes.children
};
({
  ...ic.propTypes
});
eo.propTypes.children, l.oneOf(["0", "3", "4", "6", "8", "9", "12"]);
eo.propTypes.children;
const $d = l.shape({
  url: l.string,
  altText: l.string,
  cssClass: l.arrayOf(l.string),
  size: l.oneOf(["small", "medium", "large"])
}), zi = l.shape({
  text: l.string,
  maxWidth: l.string,
  cssClass: l.arrayOf(l.string),
  highlightColor: l.oneOf(["gold", "black"])
}), ac = l.shape({
  color: l.oneOf(["gold", "maroon", "gray", "dark"]),
  content: l.shape({
    icon: l.arrayOf(l.string),
    header: l.string,
    body: l.string
  })
}), Ba = l.shape({
  text: l.string,
  name: l.string,
  event: l.string,
  action: l.string,
  type: l.string,
  region: l.string,
  section: l.string,
  component: l.string
}), Fd = "staticMarkup";
function Ud() {
  const e = Kl().indexOf(Fd) > -1 ? !0 : void 0;
  return {
    isBootstrap: e,
    isReact: e ? void 0 : !0
  };
}
const Ct = ({ gaData: e, prefix: t = "", children: n }) => {
  const { isReact: r } = Ud(), { onClick: o, ...i } = n.props;
  if (r)
    return te.cloneElement(n, {
      ...i,
      onClick: (u) => (e && e.event && e.action && Pd(e), o ? o(u) : !0)
    });
  let c = "";
  ["input", "header", "header-input"].includes(t) && (c = `-${t}`);
  const d = {
    [`data-ga${c}`]: e.text,
    [`data-ga${c}-name`]: e.name,
    [`data-ga${c}-event`]: e.event,
    [`data-ga${c}-action`]: e.action,
    [`data-ga${c}-type`]: e.type,
    [`data-ga${c}-region`]: e.region,
    [`data-ga${c}-section`]: e.section,
    [`data-ga${c}-component`]: e.component
  };
  return te.cloneElement(n, {
    ...i,
    onClick: o,
    ...d
  });
};
l.number, l.string, l.number, l.func, l.object;
l.arrayOf(ac).isRequired, l.number;
const js = {
  name: "onclick",
  event: "link",
  action: "click",
  type: "internal link",
  region: "main content"
}, Wa = ({
  label: e = "",
  cardTitle: t = "",
  gaData: n,
  ariaLabel: r,
  block: o,
  color: i = "gray",
  disabled: c,
  element: d = "button",
  href: u,
  icon: p,
  innerRef: m,
  onClick: h,
  size: x = "default",
  variant: _,
  classes: v,
  target: k = "_self",
  ...A
}) => {
  if (_) {
    const j = {
      borderless: "borderless",
      outline: "outline",
      filled: "filled"
    }, L = Gt("btn", j[_], {
      [`btn-${j[_]}-${i}`]: !0,
      "btn-medium": x === "medium",
      "btn-small": x === "small",
      "btn-large": x === "large" || x === "default",
      disabled: c
    });
    let R = d;
    return u && d === "button" && (R = "a"), /* @__PURE__ */ b.jsx(
      Ct,
      {
        gaData: {
          ...js,
          section: t,
          ...n,
          text: e
        },
        children: /* @__PURE__ */ b.jsxs(
          R,
          {
            type: R === "button" && h ? "button" : void 0,
            ...A,
            className: Gt(v) || L,
            href: u,
            ref: m,
            onClick: h,
            "aria-label": r,
            target: R === "a" ? k : null,
            disabled: c,
            children: [
              p && /* @__PURE__ */ b.jsx("i", { className: `${p == null ? void 0 : p[0]} fa-${p == null ? void 0 : p[1]} me-1` }),
              e
            ]
          }
        )
      }
    );
  }
  const T = Gt("btn", {
    [`btn-${i}`]: !0,
    "btn-md": x === "small",
    "btn-sm": x === "xsmall",
    "btn-block": o,
    disabled: c
  });
  let w = d;
  return u && d === "button" && (w = "a"), /* @__PURE__ */ b.jsx(
    Ct,
    {
      gaData: {
        ...js,
        section: t,
        // @deprecated - remove at some point
        ...n,
        text: e
      },
      children: /* @__PURE__ */ b.jsxs(
        w,
        {
          type: w === "button" && h ? "button" : void 0,
          ...A,
          className: Gt(v) || T,
          href: u,
          ref: m,
          onClick: h,
          "aria-label": r,
          target: w === "a" ? k : null,
          children: [
            p && /* @__PURE__ */ b.jsx("i", { className: `${p == null ? void 0 : p[0]} fa-${p == null ? void 0 : p[1]} me-1` }),
            e
          ]
        }
      )
    }
  );
};
Wa.propTypes = {
  /**
   * Button label
   */
  label: l.string,
  /**
   * @deprecated
   * Card title, use `gaData.section` instead
   */
  cardTitle: l.string,
  /**
   * Google Analytics event data
   */
  gaData: Ba,
  /**
    ARIA label for accessibility
  */
  ariaLabel: l.string,
  /**
    Render button as a block-button?
  */
  block: l.bool,
  /**
    Button background color
  */
  color: l.oneOf(["gold", "maroon", "gray", "dark"]),
  /**
    Disable the button?
  */
  disabled: l.bool,
  /**
    Pass in a Component to override default button element.
    For example: react-router Link
  */
  element: l.oneOfType([
    l.func,
    l.string,
    l.shape({ $$typeof: l.symbol, render: l.func }),
    l.arrayOf(
      l.oneOfType([
        l.func,
        l.string,
        l.shape({ $$typeof: l.symbol, render: l.func })
      ])
    )
  ]),
  /**
    Link target url; will cause button to be rendered as `<a>` link
  */
  href: l.string,
  /**
    React Font Awesome icon prefix and name string to be rendered in button label. Ex: ['fab', 'drupal']
  */
  icon: l.arrayOf(l.string),
  /**
   * ref will only get you a reference to the Button component, use innerRef to
   * get a reference to the DOM element (for things like focus management).
   */
  innerRef: l.oneOfType([
    l.object,
    l.func,
    l.string
  ]),
  /**
    Event handler function for `<button>`
  */
  onClick: l.func,
  /**
    Button size. Legacy sizes (default, small, xsmall) or new sizes (large, medium, small) when used with variant prop.
  */
  size: l.oneOf(["default", "small", "xsmall", "large", "medium"]),
  /**
    Button style variant (borderless, outline, filled). When provided, uses new UDS button styles.
  */
  variant: l.oneOf(["borderless", "outline", "filled"]),
  /**
    Classes to add to button
  */
  classes: l.arrayOf(l.string),
  /**
   Link target type
   */
  target: l.oneOf(["_blank", "_self", "_top", "_parent"])
};
function Hd(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return function(n) {
    return t[n] === void 0 && (t[n] = e(n)), t[n];
  };
}
var Bd = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, Wd = /* @__PURE__ */ Hd(
  function(e) {
    return Bd.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  }
  /* Z+1 */
), me = "-ms-", Gr = "-moz-", J = "-webkit-", sc = "comm", zo = "rule", qa = "decl", qd = "@import", Vd = "@namespace", lc = "@keyframes", Gd = "@layer", cc = Math.abs, Va = String.fromCharCode, wa = Object.assign;
function Yd(e, t) {
  return ze(e, 0) ^ 45 ? (((t << 2 ^ ze(e, 0)) << 2 ^ ze(e, 1)) << 2 ^ ze(e, 2)) << 2 ^ ze(e, 3) : 0;
}
function uc(e) {
  return e.trim();
}
function Bt(e, t) {
  return (e = t.exec(e)) ? e[0] : e;
}
function H(e, t, n) {
  return e.replace(t, n);
}
function yo(e, t, n) {
  return e.indexOf(t, n);
}
function ze(e, t) {
  return e.charCodeAt(t) | 0;
}
function In(e, t, n) {
  return e.slice(t, n);
}
function St(e) {
  return e.length;
}
function dc(e) {
  return e.length;
}
function Br(e, t) {
  return t.push(e), e;
}
function Kd(e, t) {
  return e.map(t).join("");
}
function Ds(e, t) {
  return e.filter(function(n) {
    return !Bt(n, t);
  });
}
var $o = 1, Kn = 1, fc = 0, ht = 0, Ie = 0, tr = "";
function Fo(e, t, n, r, o, i, c, d) {
  return { value: e, root: t, parent: n, type: r, props: o, children: i, line: $o, column: Kn, length: c, return: "", siblings: d };
}
function Zt(e, t) {
  return wa(Fo("", null, null, "", null, null, 0, e.siblings), e, { length: -e.length }, t);
}
function Hn(e) {
  for (; e.root; )
    e = Zt(e.root, { children: [e] });
  Br(e, e.siblings);
}
function Xd() {
  return Ie;
}
function Zd() {
  return Ie = ht > 0 ? ze(tr, --ht) : 0, Kn--, Ie === 10 && (Kn = 1, $o--), Ie;
}
function Tt() {
  return Ie = ht < fc ? ze(tr, ht++) : 0, Kn++, Ie === 10 && (Kn = 1, $o++), Ie;
}
function Qt() {
  return ze(tr, ht);
}
function bo() {
  return ht;
}
function Uo(e, t) {
  return In(tr, e, t);
}
function Zr(e) {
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
function Jd(e) {
  return $o = Kn = 1, fc = St(tr = e), ht = 0, [];
}
function Qd(e) {
  return tr = "", e;
}
function $i(e) {
  return uc(Uo(ht - 1, va(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function ef(e) {
  for (; (Ie = Qt()) && Ie < 33; )
    Tt();
  return Zr(e) > 2 || Zr(Ie) > 3 ? "" : " ";
}
function tf(e, t) {
  for (; --t && Tt() && !(Ie < 48 || Ie > 102 || Ie > 57 && Ie < 65 || Ie > 70 && Ie < 97); )
    ;
  return Uo(e, bo() + (t < 6 && Qt() == 32 && Tt() == 32));
}
function va(e) {
  for (; Tt(); )
    switch (Ie) {
      // ] ) " '
      case e:
        return ht;
      // " '
      case 34:
      case 39:
        e !== 34 && e !== 39 && va(Ie);
        break;
      // (
      case 40:
        e === 41 && va(e);
        break;
      // \
      case 92:
        Tt();
        break;
    }
  return ht;
}
function nf(e, t) {
  for (; Tt() && e + Ie !== 57 && !(e + Ie === 84 && Qt() === 47); )
    ;
  return "/*" + Uo(t, ht - 1) + "*" + Va(e === 47 ? e : Tt());
}
function rf(e) {
  for (; !Zr(Qt()); )
    Tt();
  return Uo(e, ht);
}
function of(e) {
  return Qd(wo("", null, null, null, [""], e = Jd(e), 0, [0], e));
}
function wo(e, t, n, r, o, i, c, d, u) {
  for (var p = 0, m = 0, h = c, x = 0, _ = 0, v = 0, k = 1, A = 1, T = 1, w = 0, j = "", L = o, R = i, C = r, S = j; A; )
    switch (v = w, w = Tt()) {
      // (
      case 40:
        if (v != 108 && ze(S, h - 1) == 58) {
          yo(S += H($i(w), "&", "&\f"), "&\f", cc(p ? d[p - 1] : 0)) != -1 && (T = -1);
          break;
        }
      // " ' [
      case 34:
      case 39:
      case 91:
        S += $i(w);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        S += ef(v);
        break;
      // \
      case 92:
        S += tf(bo() - 1, 7);
        continue;
      // /
      case 47:
        switch (Qt()) {
          case 42:
          case 47:
            Br(af(nf(Tt(), bo()), t, n, u), u), (Zr(v || 1) == 5 || Zr(Qt() || 1) == 5) && St(S) && In(S, -1, void 0) !== " " && (S += " ");
            break;
          default:
            S += "/";
        }
        break;
      // {
      case 123 * k:
        d[p++] = St(S) * T;
      // } ; \0
      case 125 * k:
      case 59:
      case 0:
        switch (w) {
          // \0 }
          case 0:
          case 125:
            A = 0;
          // ;
          case 59 + m:
            T == -1 && (S = H(S, /\f/g, "")), _ > 0 && (St(S) - h || k === 0 && v === 47) && Br(_ > 32 ? Ms(S + ";", r, n, h - 1, u) : Ms(H(S, " ", "") + ";", r, n, h - 2, u), u);
            break;
          // @ ;
          case 59:
            S += ";";
          // { rule/at-rule
          default:
            if (Br(C = Ps(S, t, n, p, m, o, d, j, L = [], R = [], h, i), i), w === 123)
              if (m === 0)
                wo(S, t, C, C, L, i, h, d, R);
              else {
                switch (x) {
                  // c(ontainer)
                  case 99:
                    if (ze(S, 3) === 110) break;
                  // l(ayer)
                  case 108:
                    if (ze(S, 2) === 97) break;
                  default:
                    m = 0;
                  // d(ocument) m(edia) s(upports)
                  case 100:
                  case 109:
                  case 115:
                }
                m ? wo(e, C, C, r && Br(Ps(e, C, C, 0, 0, o, d, j, o, L = [], h, R), R), o, R, h, d, r ? L : R) : wo(S, C, C, C, [""], R, 0, d, R);
              }
        }
        p = m = _ = 0, k = T = 1, j = S = "", h = c;
        break;
      // :
      case 58:
        h = 1 + St(S), _ = v;
      default:
        if (k < 1) {
          if (w == 123)
            --k;
          else if (w == 125 && k++ == 0 && Zd() == 125)
            continue;
        }
        switch (S += Va(w), w * k) {
          // &
          case 38:
            T = m > 0 ? 1 : (S += "\f", -1);
            break;
          // ,
          case 44:
            d[p++] = (St(S) - 1) * T, T = 1;
            break;
          // @
          case 64:
            Qt() === 45 && (S += $i(Tt())), x = Qt(), m = h = St(j = S += rf(bo())), w++;
            break;
          // -
          case 45:
            v === 45 && St(S) == 2 && (k = 0);
        }
    }
  return i;
}
function Ps(e, t, n, r, o, i, c, d, u, p, m, h) {
  for (var x = o - 1, _ = o === 0 ? i : [""], v = dc(_), k = 0, A = 0, T = 0; k < r; ++k)
    for (var w = 0, j = In(e, x + 1, x = cc(A = c[k])), L = e; w < v; ++w)
      (L = uc(A > 0 ? _[w] + " " + j : H(j, /&\f/g, _[w]))) && (u[T++] = L);
  return Fo(e, t, n, o === 0 ? zo : d, u, p, m, h);
}
function af(e, t, n, r) {
  return Fo(e, t, n, sc, Va(Xd()), In(e, 2, -2), 0, r);
}
function Ms(e, t, n, r, o) {
  return Fo(e, t, n, qa, In(e, 0, r), In(e, r + 1, -1), r, o);
}
function pc(e, t, n) {
  switch (Yd(e, t)) {
    // color-adjust
    case 5103:
      return J + "print-" + e + e;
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
      return J + e + e;
    // mask-composite
    case 4855:
      return J + e.replace("add", "source-over").replace("substract", "source-out").replace("intersect", "source-in").replace("exclude", "xor") + e;
    // tab-size
    case 4789:
      return Gr + e + e;
    // appearance, user-select, transform, hyphens, text-size-adjust
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return J + e + Gr + e + me + e + e;
    // writing-mode
    case 5936:
      switch (ze(e, t + 11)) {
        // vertical-l(r)
        case 114:
          return J + e + me + H(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
        // vertical-r(l)
        case 108:
          return J + e + me + H(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
        // horizontal(-)tb
        case 45:
          return J + e + me + H(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
      }
    // flex, flex-direction, scroll-snap-type, writing-mode
    case 6828:
    case 4268:
    case 2903:
      return J + e + me + e + e;
    // order
    case 6165:
      return J + e + me + "flex-" + e + e;
    // align-items
    case 5187:
      return J + e + H(e, /(\w+).+(:[^]+)/, J + "box-$1$2" + me + "flex-$1$2") + e;
    // align-self
    case 5443:
      return J + e + me + "flex-item-" + H(e, /flex-|-self/g, "") + (Bt(e, /flex-|baseline/) ? "" : me + "grid-row-" + H(e, /flex-|-self/g, "")) + e;
    // align-content
    case 4675:
      return J + e + me + "flex-line-pack" + H(e, /align-content|flex-|-self/g, "") + e;
    // flex-shrink
    case 5548:
      return J + e + me + H(e, "shrink", "negative") + e;
    // flex-basis
    case 5292:
      return J + e + me + H(e, "basis", "preferred-size") + e;
    // flex-grow
    case 6060:
      return J + "box-" + H(e, "-grow", "") + J + e + me + H(e, "grow", "positive") + e;
    // transition
    case 4554:
      return J + H(e, /([^-])(transform)/g, "$1" + J + "$2") + e;
    // cursor
    case 6187:
      return H(H(H(e, /(zoom-|grab)/, J + "$1"), /(image-set)/, J + "$1"), e, "") + e;
    // background, background-image
    case 5495:
    case 3959:
      return H(e, /(image-set\([^]*)/, J + "$1$`$1");
    // justify-content
    case 4968:
      return H(H(e, /(.+:)(flex-)?(.*)/, J + "box-pack:$3" + me + "flex-pack:$3"), /space-between/, "justify") + J + e + e;
    // justify-self
    case 4200:
      if (!Bt(e, /flex-|baseline/)) return me + "grid-column-align" + In(e, t) + e;
      break;
    // grid-template-(columns|rows)
    case 2592:
    case 3360:
      return me + H(e, "template-", "") + e;
    // grid-(row|column)-start
    case 4384:
    case 3616:
      return n && n.some(function(r, o) {
        return t = o, Bt(r.props, /grid-\w+-end/);
      }) ? ~yo(e + (n = n[t].value), "span", 0) ? e : me + H(e, "-start", "") + e + me + "grid-row-span:" + (~yo(n, "span", 0) ? Bt(n, /\d+/) : +Bt(n, /\d+/) - +Bt(e, /\d+/)) + ";" : me + H(e, "-start", "") + e;
    // grid-(row|column)-end
    case 4896:
    case 4128:
      return n && n.some(function(r) {
        return Bt(r.props, /grid-\w+-start/);
      }) ? e : me + H(H(e, "-end", "-span"), "span ", "") + e;
    // (margin|padding)-inline-(start|end)
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return H(e, /(.+)-inline(.+)/, J + "$1$2") + e;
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
      if (St(e) - 1 - t > 6)
        switch (ze(e, t + 1)) {
          // (m)ax-content, (m)in-content
          case 109:
            if (ze(e, t + 4) !== 45)
              break;
          // (f)ill-available, (f)it-content
          case 102:
            return H(e, /(.+:)(.+)-([^]+)/, "$1" + J + "$2-$3$1" + Gr + (ze(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
          // (s)tretch
          case 115:
            return ~yo(e, "stretch", 0) ? pc(H(e, "stretch", "fill-available"), t, n) + e : e;
        }
      break;
    // grid-(column|row)
    case 5152:
    case 5920:
      return H(e, /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/, function(r, o, i, c, d, u, p) {
        return me + o + ":" + i + p + (c ? me + o + "-span:" + (d ? u : +u - +i) + p : "") + e;
      });
    // position: sticky
    case 4949:
      if (ze(e, t + 6) === 121)
        return H(e, ":", ":" + J) + e;
      break;
    // display: (flex|inline-flex|grid|inline-grid)
    case 6444:
      switch (ze(e, ze(e, 14) === 45 ? 18 : 11)) {
        // (inline-)?fle(x)
        case 120:
          return H(e, /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/, "$1" + J + (ze(e, 14) === 45 ? "inline-" : "") + "box$3$1" + J + "$2$3$1" + me + "$2box$3") + e;
        // (inline-)?gri(d)
        case 100:
          return H(e, ":", ":" + me) + e;
      }
      break;
    // scroll-margin, scroll-margin-(top|right|bottom|left)
    case 5719:
    case 2647:
    case 2135:
    case 3927:
    case 2391:
      return H(e, "scroll-", "scroll-snap-") + e;
  }
  return e;
}
function Ro(e, t) {
  for (var n = "", r = 0; r < e.length; r++)
    n += t(e[r], r, e, t) || "";
  return n;
}
function sf(e, t, n, r) {
  switch (e.type) {
    case Gd:
      if (e.children.length) break;
    case qd:
    case Vd:
    case qa:
      return e.return = e.return || e.value;
    case sc:
      return "";
    case lc:
      return e.return = e.value + "{" + Ro(e.children, r) + "}";
    case zo:
      if (!St(e.value = e.props.join(","))) return "";
  }
  return St(n = Ro(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
function lf(e) {
  var t = dc(e);
  return function(n, r, o, i) {
    for (var c = "", d = 0; d < t; d++)
      c += e[d](n, r, o, i) || "";
    return c;
  };
}
function cf(e) {
  return function(t) {
    t.root || (t = t.return) && e(t);
  };
}
function uf(e, t, n, r) {
  if (e.length > -1 && !e.return)
    switch (e.type) {
      case qa:
        e.return = pc(e.value, e.length, n);
        return;
      case lc:
        return Ro([Zt(e, { value: H(e.value, "@", "@" + J) })], r);
      case zo:
        if (e.length)
          return Kd(n = e.props, function(o) {
            switch (Bt(o, r = /(::plac\w+|:read-\w+)/)) {
              // :read-(only|write)
              case ":read-only":
              case ":read-write":
                Hn(Zt(e, { props: [H(o, /:(read-\w+)/, ":" + Gr + "$1")] })), Hn(Zt(e, { props: [o] })), wa(e, { props: Ds(n, r) });
                break;
              // :placeholder
              case "::placeholder":
                Hn(Zt(e, { props: [H(o, /:(plac\w+)/, ":" + J + "input-$1")] })), Hn(Zt(e, { props: [H(o, /:(plac\w+)/, ":" + Gr + "$1")] })), Hn(Zt(e, { props: [H(o, /:(plac\w+)/, me + "input-$1")] })), Hn(Zt(e, { props: [o] })), wa(e, { props: Ds(n, r) });
                break;
            }
            return "";
          });
    }
}
var ae = { env: { NODE_ENV: "production" } }, Fi, Ui;
const jn = typeof ae < "u" && ae.env !== void 0 && (ae.env.REACT_APP_SC_ATTR || ae.env.SC_ATTR) || "data-styled", mc = "active", hc = "data-styled-version", Ho = "6.4.2", Ga = `/*!sc*/
`, Yr = typeof window < "u" && typeof document < "u";
function zs(e) {
  if (typeof ae < "u" && ae.env !== void 0) {
    const t = ae.env[e];
    if (t !== void 0 && t !== "") return t !== "false";
  }
}
const df = !!(typeof SC_DISABLE_SPEEDY == "boolean" ? SC_DISABLE_SPEEDY : (Ui = (Fi = zs("REACT_APP_SC_DISABLE_SPEEDY")) !== null && Fi !== void 0 ? Fi : zs("SC_DISABLE_SPEEDY")) !== null && Ui !== void 0 ? Ui : typeof ae < "u" && ae.env !== void 0 && ae.env.NODE_ENV !== "production"), ff = "sc-keyframes-", pf = ae.env.NODE_ENV !== "production" ? { 1: `Cannot create styled-component for component: %s.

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
function to(e, ...t) {
  return ae.env.NODE_ENV === "production" ? new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length > 0 ? ` Args: ${t.join(", ")}` : ""}`) : new Error((function(...n) {
    let r = n[0];
    const o = [];
    for (let i = 1, c = n.length; i < c; i += 1) o.push(n[i]);
    return o.forEach((i) => {
      r = r.replace(/%[a-z]/, i);
    }), r;
  })(pf[e], ...t).trim());
}
const mf = 1 << 30;
let vo = /* @__PURE__ */ new Map(), Lo = /* @__PURE__ */ new Map(), xo = 1;
const ao = (e) => {
  if (vo.has(e)) return vo.get(e);
  for (; Lo.has(xo); ) xo++;
  const t = xo++;
  if (ae.env.NODE_ENV !== "production" && ((0 | t) < 0 || t > mf)) throw to(16, `${t}`);
  return vo.set(e, t), Lo.set(t, e), t;
}, hf = (e) => Lo.get(e), gf = (e, t) => {
  xo = t + 1, vo.set(e, t), Lo.set(t, e);
}, $s = /invalid hook call/i, so = /* @__PURE__ */ new Set(), yf = (e, t) => {
  if (ae.env.NODE_ENV !== "production") {
    const n = `The component ${e}${t ? ` with the id of "${t}"` : ""} has been created dynamically.
You may see this warning because you've called styled inside another component.
To resolve this only create new StyledComponents outside of any render method and function component.
See https://styled-components.com/docs/basics#define-styled-components-outside-of-the-render-method for more info.
`, r = console.error;
    try {
      let o = !0;
      console.error = (i, ...c) => {
        $s.test(i) ? (o = !1, so.delete(n)) : r(i, ...c);
      }, typeof te.useState == "function" && te.useState(null), o && !so.has(n) && (console.warn(n), so.add(n));
    } catch (o) {
      $s.test(o.message) && so.delete(n);
    } finally {
      console.error = r;
    }
  }
}, Ya = Object.freeze([]), Xn = Object.freeze({});
function bf(e, t, n = Xn) {
  return e.theme !== n.theme && e.theme || t || n.theme;
}
const wf = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g, vf = /(^-|-$)/g;
function gc(e) {
  return e.replace(wf, "-").replace(vf, "");
}
const xf = /(a)(d)/gi, Fs = (e) => String.fromCharCode(e + (e > 25 ? 39 : 97));
function yc(e) {
  let t, n = "";
  for (t = Math.abs(e); t > 52; t = t / 52 | 0) n = Fs(t % 52) + n;
  return (Fs(t % 52) + n).replace(xf, "$1-$2");
}
const xa = 5381, En = (e, t) => {
  let n = t.length;
  for (; n; ) e = 33 * e ^ t.charCodeAt(--n);
  return e;
}, bc = (e) => En(xa, e);
function kf(e) {
  return yc(bc(e) >>> 0);
}
function Ka(e) {
  return ae.env.NODE_ENV !== "production" && typeof e == "string" && e || e.displayName || e.name || "Component";
}
function ko(e) {
  return typeof e == "string" && (ae.env.NODE_ENV === "production" || e.charAt(0) === e.charAt(0).toLowerCase());
}
function Sf(e) {
  return ko(e) ? `styled.${e}` : `Styled(${Ka(e)})`;
}
const wc = Symbol.for("react.memo"), _f = Symbol.for("react.forward_ref"), Tf = { contextType: !0, defaultProps: !0, displayName: !0, getDerivedStateFromError: !0, getDerivedStateFromProps: !0, propTypes: !0, type: !0 }, Af = { name: !0, length: !0, prototype: !0, caller: !0, callee: !0, arguments: !0, arity: !0 }, vc = { $$typeof: !0, compare: !0, defaultProps: !0, displayName: !0, propTypes: !0, type: !0 }, Of = { [_f]: { $$typeof: !0, render: !0, defaultProps: !0, displayName: !0, propTypes: !0 }, [wc]: vc };
function Us(e) {
  return ("type" in (t = e) && t.type.$$typeof) === wc ? vc : "$$typeof" in e ? Of[e.$$typeof] : Tf;
  var t;
}
const Cf = Object.defineProperty, Ef = Object.getOwnPropertyNames, Nf = Object.getOwnPropertySymbols, Rf = Object.getOwnPropertyDescriptor, Lf = Object.getPrototypeOf, If = Object.prototype;
function xc(e, t, n) {
  if (typeof t != "string") {
    const r = Lf(t);
    r && r !== If && xc(e, r, n);
    const o = Ef(t).concat(Nf(t)), i = Us(e), c = Us(t);
    for (let d = 0; d < o.length; ++d) {
      const u = o[d];
      if (!(u in Af || n && n[u] || c && u in c || i && u in i)) {
        const p = Rf(t, u);
        try {
          Cf(e, u, p);
        } catch {
        }
      }
    }
  }
  return e;
}
function Bo(e) {
  return typeof e == "function";
}
const jf = Symbol.for("react.forward_ref");
function kc(e) {
  return e != null && (typeof e == "object" || typeof e == "function") && e.$$typeof === jf && "styledComponentId" in e;
}
function Wr(e, t) {
  return e && t ? e + " " + t : e || t || "";
}
function Hs(e, t) {
  return e.join("");
}
function Dn(e) {
  return e !== null && typeof e == "object" && e.constructor.name === Object.name && !("props" in e && e.$$typeof);
}
function ka(e, t, n = !1) {
  if (!n && !Dn(e) && !Array.isArray(e)) return t;
  if (Array.isArray(t)) for (let r = 0; r < t.length; r++) e[r] = ka(e[r], t[r]);
  else if (Dn(t)) for (const r in t) e[r] = ka(e[r], t[r]);
  return e;
}
function Sc(e, t) {
  Object.defineProperty(e, "toString", { value: t });
}
const Df = class {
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
      let c = i;
      for (; e >= c; ) if (c <<= 1, c < 0) throw to(16, `${e}`);
      this.groupSizes = new Uint32Array(c), this.groupSizes.set(o), this.length = c;
      for (let d = i; d < c; d++) this.groupSizes[d] = 0;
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
    for (let i = r; i < o; i++) t += this.tag.getRule(i) + Ga;
    return t;
  }
}, Pf = `style[${jn}][${hc}="${Ho}"]`, Mf = new RegExp(`^${jn}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`), Bs = (e) => typeof ShadowRoot < "u" && e instanceof ShadowRoot || "host" in e && e.nodeType === 11, Sa = (e) => {
  if (!e) return document;
  if (Bs(e)) return e;
  if ("getRootNode" in e) {
    const t = e.getRootNode();
    if (Bs(t)) return t;
  }
  return document;
}, zf = (e, t, n) => {
  const r = n.split(",");
  let o;
  for (let i = 0, c = r.length; i < c; i++) (o = r[i]) && e.registerName(t, o);
}, $f = (e, t) => {
  var n;
  const r = ((n = t.textContent) !== null && n !== void 0 ? n : "").split(Ga), o = [];
  for (let i = 0, c = r.length; i < c; i++) {
    const d = r[i].trim();
    if (!d) continue;
    const u = d.match(Mf);
    if (u) {
      const p = 0 | parseInt(u[1], 10), m = u[2];
      p !== 0 && (gf(m, p), zf(e, m, u[3]), e.getTag().insertRules(p, o)), o.length = 0;
    } else o.push(d);
  }
}, Hi = (e) => {
  const t = Sa(e.options.target).querySelectorAll(Pf);
  for (let n = 0, r = t.length; n < r; n++) {
    const o = t[n];
    o && o.getAttribute(jn) !== mc && ($f(e, o), o.parentNode && o.parentNode.removeChild(o));
  }
};
let Mr = !1;
function Ff() {
  if (Mr !== !1) return Mr;
  if (typeof document < "u") {
    const e = document.head.querySelector('meta[property="csp-nonce"]');
    if (e) return Mr = e.nonce || e.getAttribute("content") || void 0;
    const t = document.head.querySelector('meta[name="sc-nonce"]');
    if (t) return Mr = t.getAttribute("content") || void 0;
  }
  return Mr = typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
const _c = (e, t) => {
  const n = document.head, r = e || n, o = document.createElement("style"), i = ((u) => {
    const p = Array.from(u.querySelectorAll(`style[${jn}]`));
    return p[p.length - 1];
  })(r), c = i !== void 0 ? i.nextSibling : null;
  o.setAttribute(jn, mc), o.setAttribute(hc, Ho);
  const d = t || Ff();
  return d && o.setAttribute("nonce", d), r.insertBefore(o, c), o;
}, Uf = class {
  constructor(e, t) {
    this.element = _c(e, t), this.element.appendChild(document.createTextNode("")), this.sheet = ((n) => {
      var r;
      if (n.sheet) return n.sheet;
      const o = (r = n.getRootNode().styleSheets) !== null && r !== void 0 ? r : document.styleSheets;
      for (let i = 0, c = o.length; i < c; i++) {
        const d = o[i];
        if (d.ownerNode === n) return d;
      }
      throw to(17);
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
}, Hf = class {
  constructor(e, t) {
    this.element = _c(e, t), this.nodes = this.element.childNodes, this.length = 0;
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
let Ws = Yr;
const Bf = { isServer: !Yr, useCSSOMInjection: !df };
class Wo {
  static registerId(t) {
    return ao(t);
  }
  constructor(t = Xn, n = {}, r) {
    this.options = Object.assign(Object.assign({}, Bf), t), this.gs = n, this.keyframeIds = /* @__PURE__ */ new Set(), this.names = new Map(r), this.server = !!t.isServer, !this.server && Yr && Ws && (Ws = !1, Hi(this)), Sc(this, () => ((o) => {
      const i = o.getTag(), { length: c } = i;
      let d = "";
      for (let u = 0; u < c; u++) {
        const p = hf(u);
        if (p === void 0) continue;
        const m = o.names.get(p);
        if (m === void 0 || !m.size) continue;
        const h = i.getGroup(u);
        if (h.length === 0) continue;
        const x = jn + ".g" + u + '[id="' + p + '"]';
        let _ = "";
        for (const v of m) v.length > 0 && (_ += v + ",");
        d += h + x + '{content:"' + _ + '"}' + Ga;
      }
      return d;
    })(this));
  }
  rehydrate() {
    !this.server && Yr && Hi(this);
  }
  reconstructWithOptions(t, n = !0) {
    const r = new Wo(Object.assign(Object.assign({}, this.options), t), this.gs, n && this.names || void 0);
    return r.keyframeIds = new Set(this.keyframeIds), !this.server && Yr && t.target !== this.options.target && Sa(this.options.target) !== Sa(t.target) && Hi(r), r;
  }
  allocateGSInstance(t) {
    return this.gs[t] = (this.gs[t] || 0) + 1;
  }
  getTag() {
    return this.tag || (this.tag = (t = (({ useCSSOMInjection: n, target: r, nonce: o }) => n ? new Uf(r, o) : new Hf(r, o))(this.options), new Df(t)));
    var t;
  }
  hasNameForId(t, n) {
    var r, o;
    return (o = (r = this.names.get(t)) === null || r === void 0 ? void 0 : r.has(n)) !== null && o !== void 0 && o;
  }
  registerName(t, n) {
    ao(t), t.startsWith(ff) && this.keyframeIds.add(t);
    const r = this.names.get(t);
    r ? r.add(n) : this.names.set(t, /* @__PURE__ */ new Set([n]));
  }
  insertRules(t, n, r) {
    this.registerName(t, n), this.getTag().insertRules(ao(t), r);
  }
  clearNames(t) {
    this.names.has(t) && this.names.get(t).clear();
  }
  clearRules(t) {
    this.getTag().clearGroup(ao(t)), this.clearNames(t);
  }
  clearTag() {
    this.tag = void 0;
  }
}
const Tc = /* @__PURE__ */ new WeakSet(), Wf = { animationIterationCount: 1, aspectRatio: 1, borderImageOutset: 1, borderImageSlice: 1, borderImageWidth: 1, columnCount: 1, columns: 1, flex: 1, flexGrow: 1, flexShrink: 1, gridRow: 1, gridRowEnd: 1, gridRowSpan: 1, gridRowStart: 1, gridColumn: 1, gridColumnEnd: 1, gridColumnSpan: 1, gridColumnStart: 1, fontWeight: 1, lineHeight: 1, opacity: 1, order: 1, orphans: 1, scale: 1, tabSize: 1, widows: 1, zIndex: 1, zoom: 1, WebkitLineClamp: 1, fillOpacity: 1, floodOpacity: 1, stopOpacity: 1, strokeDasharray: 1, strokeDashoffset: 1, strokeMiterlimit: 1, strokeOpacity: 1, strokeWidth: 1 };
function qf(e, t) {
  return t == null || typeof t == "boolean" || t === "" ? "" : typeof t != "number" || t === 0 || e in Wf || e.startsWith("--") ? String(t).trim() : t + "px";
}
const On = 47;
function qs(e) {
  if (e.charCodeAt(0) === 45 && e.charCodeAt(1) === 45) return e;
  let t = "";
  for (let n = 0; n < e.length; n++) {
    const r = e.charCodeAt(n);
    t += r >= 65 && r <= 90 ? "-" + String.fromCharCode(r + 32) : e[n];
  }
  return t.startsWith("ms-") ? "-" + t : t;
}
const Vf = Symbol.for("sc-keyframes");
function _a(e) {
  return typeof e == "object" && e !== null && Vf in e;
}
function Ac(e) {
  return Bo(e) && !(e.prototype && e.prototype.isReactComponent);
}
const Oc = (e) => e == null || e === !1 || e === "", Gf = Symbol.for("react.client.reference");
function Vs(e) {
  return e.$$typeof === Gf;
}
function Gs(e) {
  const t = e.$$id, n = (t && t.includes("#") ? t.split("#").pop() : t) || e.name || "unknown";
  console.warn(`Interpolating a client component (${n}) as a selector is not supported in server components. The component selector pattern requires access to the component's internal class name, which is not available across the server/client boundary. Use a plain CSS class selector instead.`);
}
function Cc(e, t) {
  for (const n in e) {
    const r = e[n];
    e.hasOwnProperty(n) && !Oc(r) && (Array.isArray(r) && Tc.has(r) || Bo(r) ? t.push(qs(n) + ":", r, ";") : Dn(r) ? (t.push(n + " {"), Cc(r, t), t.push("}")) : t.push(qs(n) + ": " + qf(n, r) + ";"));
  }
}
function Nn(e, t, n, r, o = []) {
  if (Oc(e)) return o;
  const i = typeof e;
  if (i === "string") return o.push(e), o;
  if (i === "function") {
    if (Vs(e)) return ae.env.NODE_ENV !== "production" && Gs(e), o;
    if (Ac(e) && t) {
      const c = e(t);
      return ae.env.NODE_ENV === "production" || typeof c != "object" || Array.isArray(c) || _a(c) || Dn(c) || c === null || console.error(`${Ka(e)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), Nn(c, t, n, r, o);
    }
    return o.push(e), o;
  }
  if (Array.isArray(e)) {
    for (let c = 0; c < e.length; c++) Nn(e[c], t, n, r, o);
    return o;
  }
  return kc(e) ? (o.push(`.${e.styledComponentId}`), o) : _a(e) ? (n ? (e.inject(n, r), o.push(e.getName(r))) : o.push(e), o) : Vs(e) ? (ae.env.NODE_ENV !== "production" && Gs(e), o) : Dn(e) ? e.toString !== Object.prototype.toString ? (o.push(e.toString()), o) : (Cc(e, o), o) : (o.push(e.toString()), o);
}
const Yf = bc(Ho);
class Kf {
  constructor(t, n, r) {
    this.rules = t, this.componentId = n, this.baseHash = En(Yf, n), this.baseStyle = r, Wo.registerId(n);
  }
  generateAndInjectStyles(t, n, r) {
    let o = this.baseStyle ? this.baseStyle.generateAndInjectStyles(t, n, r) : "";
    {
      let i = "";
      for (let c = 0; c < this.rules.length; c++) {
        const d = this.rules[c];
        if (typeof d == "string") i += d;
        else if (d) if (Ac(d)) {
          const u = d(t);
          typeof u == "string" ? i += u : u != null && u !== !1 && (ae.env.NODE_ENV === "production" || typeof u != "object" || Array.isArray(u) || _a(u) || Dn(u) || console.error(`${Ka(d)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), i += Hs(Nn(u, t, n, r)));
        } else i += Hs(Nn(d, t, n, r));
      }
      if (i) {
        this.dynamicNameCache || (this.dynamicNameCache = /* @__PURE__ */ new Map());
        const c = r.hash ? r.hash + i : i;
        let d = this.dynamicNameCache.get(c);
        if (!d) {
          if (d = yc(En(En(this.baseHash, r.hash), i) >>> 0), this.dynamicNameCache.size >= 200) {
            const u = this.dynamicNameCache.keys().next().value;
            u !== void 0 && this.dynamicNameCache.delete(u);
          }
          this.dynamicNameCache.set(c, d);
        }
        if (!n.hasNameForId(this.componentId, d)) {
          const u = r(i, "." + d, void 0, this.componentId);
          n.insertRules(this.componentId, d, u);
        }
        o = Wr(o, d);
      }
    }
    return o;
  }
}
const Xf = /&/g;
function Ec(e, t) {
  let n = 0;
  for (; --t >= 0 && e.charCodeAt(t) === 92; ) n++;
  return !(1 & ~n);
}
function Bi(e) {
  const t = e.length;
  let n = "", r = 0, o = 0, i = 0, c = !1, d = !1;
  for (let u = 0; u < t; u++) {
    const p = e.charCodeAt(u);
    if (i !== 0 || c || p !== On || e.charCodeAt(u + 1) !== 42) if (c) p === 42 && e.charCodeAt(u + 1) === On && (c = !1, u++);
    else if (p !== 34 && p !== 39 || Ec(e, u)) {
      if (i === 0) if (p === 123) o++;
      else if (p === 125) {
        if (o--, o < 0) {
          d = !0;
          let m = u + 1;
          for (; m < t; ) {
            const h = e.charCodeAt(m);
            if (h === 59 || h === 10) break;
            m++;
          }
          m < t && e.charCodeAt(m) === 59 && m++, o = 0, u = m - 1, r = m;
          continue;
        }
        o === 0 && (n += e.substring(r, u + 1), r = u + 1);
      } else p === 59 && o === 0 && (n += e.substring(r, u + 1), r = u + 1);
    } else i === 0 ? i = p : i === p && (i = 0);
    else c = !0, u++;
  }
  return d || o !== 0 || i !== 0 ? (r < t && o === 0 && i === 0 && (n += e.substring(r)), n) : e;
}
function Nc(e, t) {
  const n = t + " ", r = "," + n;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    if (i.type === "rule") {
      i.value = (n + i.value).replaceAll(",", r);
      const c = i.props, d = [];
      for (let u = 0; u < c.length; u++) d[u] = n + c[u];
      i.props = d;
    }
    Array.isArray(i.children) && i.type !== "@keyframes" && Nc(i.children, t);
  }
  return e;
}
function Zf({ options: e = Xn, plugins: t = Ya } = Xn) {
  let n, r, o;
  const i = (x, _, v) => v.startsWith(r) && v.endsWith(r) && v.replaceAll(r, "").length > 0 ? `.${n}` : x, c = t.slice();
  c.push((x) => {
    x.type === zo && x.value.includes("&") && (o || (o = new RegExp(`\\${r}\\b`, "g")), x.props[0] = x.props[0].replace(Xf, r).replace(o, i));
  }), e.prefix && c.push(uf), c.push(sf);
  let d = [];
  const u = lf(c.concat(cf((x) => d.push(x)))), p = (x, _ = "", v = "", k = "&") => {
    n = k, r = _, o = void 0;
    const A = (function(w) {
      const j = w.indexOf("//") !== -1, L = w.indexOf("}") !== -1;
      if (!j && !L) return w;
      if (!j) return Bi(w);
      const R = w.length;
      let C = "", S = 0, E = 0, V = 0, ne = 0, P = 0, re = !1;
      for (; E < R; ) {
        const $ = w.charCodeAt(E);
        if ($ !== 34 && $ !== 39 || Ec(w, E)) if (V === 0) if ($ === On && E + 1 < R && w.charCodeAt(E + 1) === 42) {
          for (E += 2; E + 1 < R && (w.charCodeAt(E) !== 42 || w.charCodeAt(E + 1) !== On); ) E++;
          E += 2;
        } else if ($ !== 40) if ($ !== 41) if (ne > 0) E++;
        else if ($ === 42 && E + 1 < R && w.charCodeAt(E + 1) === On) C += w.substring(S, E), E += 2, S = E, re = !0;
        else if ($ === On && E + 1 < R && w.charCodeAt(E + 1) === On) {
          for (C += w.substring(S, E); E < R && w.charCodeAt(E) !== 10; ) E++;
          S = E, re = !0;
        } else $ === 123 ? P++ : $ === 125 && P--, E++;
        else ne > 0 && ne--, E++;
        else ne++, E++;
        else E++;
        else V === 0 ? V = $ : V === $ && (V = 0), E++;
      }
      return re ? (S < R && (C += w.substring(S)), P === 0 ? C : Bi(C)) : P === 0 ? w : Bi(w);
    })(x);
    let T = of(v || _ ? v + " " + _ + " { " + A + " }" : A);
    return e.namespace && (T = Nc(T, e.namespace)), d = [], Ro(T, u), d;
  }, m = e;
  let h = xa;
  for (let x = 0; x < t.length; x++) t[x].name || to(15), h = En(h, t[x].name);
  return m != null && m.namespace && (h = En(h, m.namespace)), m != null && m.prefix && (h = En(h, "p")), p.hash = h !== xa ? h.toString() : "", p;
}
const Jf = new Wo(), Qf = Zf(), Rc = te.createContext({ shouldForwardProp: void 0, styleSheet: Jf, stylis: Qf, stylisPlugins: void 0 });
Rc.Consumer;
function ep() {
  return te.useContext(Rc);
}
const Lc = te.createContext(void 0);
Lc.Consumer;
const Ys = Object.prototype.hasOwnProperty, Wi = {};
function tp(e, t) {
  const n = typeof e != "string" ? "sc" : gc(e);
  Wi[n] = (Wi[n] || 0) + 1;
  const r = n + "-" + kf(Ho + n + Wi[n]);
  return t ? t + "-" + r : r;
}
let qi;
function np(e, t, n) {
  const r = kc(e), o = e, i = !ko(e), { attrs: c = Ya, componentId: d = tp(t.displayName, t.parentComponentId), displayName: u = Sf(e) } = t, p = t.displayName && t.componentId ? gc(t.displayName) + "-" + t.componentId : t.componentId || d, m = r && o.attrs ? o.attrs.concat(c).filter(Boolean) : c;
  let { shouldForwardProp: h } = t;
  if (r && o.shouldForwardProp) {
    const k = o.shouldForwardProp;
    if (t.shouldForwardProp) {
      const A = t.shouldForwardProp;
      h = (T, w) => k(T, w) && A(T, w);
    } else h = k;
  }
  const x = new Kf(n, p, r ? o.componentStyle : void 0);
  function _(k, A) {
    return (function(T, w, j) {
      const { attrs: L, componentStyle: R, defaultProps: C, foldedComponentIds: S, styledComponentId: E, target: V } = T, ne = te.useContext(Lc), P = ep(), re = T.shouldForwardProp || P.shouldForwardProp;
      ae.env.NODE_ENV !== "production" && te.useDebugValue && te.useDebugValue(E);
      const $ = bf(w, ne, C) || Xn;
      let fe, oe;
      {
        const Ae = te.useRef(null), W = Ae.current;
        if (W !== null && W[1] === $ && W[2] === P.styleSheet && W[3] === P.stylis && W[7] === R && (function(Oe, G, Y) {
          const U = Oe, q = G;
          let I = 0;
          for (const De in q) if (Ys.call(q, De) && (I++, U[De] !== q[De])) return !1;
          return I === Y;
        })(W[0], w, W[4])) fe = W[5], oe = W[6];
        else {
          fe = (function(G, Y, U) {
            const q = Object.assign(Object.assign({}, Y), { className: void 0, theme: U }), I = G.length > 1;
            for (let De = 0; De < G.length; De++) {
              const bt = G[De], ot = Bo(bt) ? bt(I ? Object.assign({}, q) : q) : bt;
              for (const Ce in ot) Ce === "className" ? q.className = Wr(q.className, ot[Ce]) : Ce === "style" ? q.style = Object.assign(Object.assign({}, q.style), ot[Ce]) : Ce in Y && Y[Ce] === void 0 || (q[Ce] = ot[Ce]);
            }
            return "className" in Y && typeof Y.className == "string" && (q.className = Wr(q.className, Y.className)), q;
          })(L, w, $), oe = (function(G, Y, U, q) {
            const I = G.generateAndInjectStyles(Y, U, q);
            return ae.env.NODE_ENV !== "production" && te.useDebugValue && te.useDebugValue(I), I;
          })(R, fe, P.styleSheet, P.stylis);
          let Oe = 0;
          for (const G in w) Ys.call(w, G) && Oe++;
          Ae.current = [w, $, P.styleSheet, P.stylis, Oe, fe, oe, R];
        }
      }
      ae.env.NODE_ENV !== "production" && T.warnTooManyClasses && T.warnTooManyClasses(oe);
      const Fe = fe.as || V, de = (function(Ae, W, Oe, G) {
        const Y = {};
        for (const U in Ae) Ae[U] === void 0 || U[0] === "$" || U === "as" || U === "theme" && Ae.theme === Oe || (U === "forwardedAs" ? Y.as = Ae.forwardedAs : G && !G(U, W) || (Y[U] = Ae[U], G || ae.env.NODE_ENV !== "development" || Wd(U) || (qi || (qi = /* @__PURE__ */ new Set())).has(U) || !ko(W) || W.includes("-") || (qi.add(U), console.warn(`styled-components: it looks like an unknown prop "${U}" is being sent through to the DOM, which will likely trigger a React console error. If you would like automatic filtering of unknown props, you can opt-into that behavior via \`<StyleSheetManager shouldForwardProp={...}>\` (connect an API like \`@emotion/is-prop-valid\`) or consider using transient props (\`$\` prefix for automatic filtering.)`))));
        return Y;
      })(fe, Fe, $, re);
      let yt = Wr(S, E);
      return oe && (yt += " " + oe), fe.className && (yt += " " + fe.className), de[ko(Fe) && Fe.includes("-") ? "class" : "className"] = yt, j && (de.ref = j), Jl(Fe, de);
    })(v, k, A);
  }
  _.displayName = u;
  let v = te.forwardRef(_);
  return v.attrs = m, v.componentStyle = x, v.displayName = u, v.shouldForwardProp = h, v.foldedComponentIds = r ? Wr(o.foldedComponentIds, o.styledComponentId) : "", v.styledComponentId = p, v.target = r ? o.target : e, Object.defineProperty(v, "defaultProps", { get() {
    return this._foldedDefaultProps;
  }, set(k) {
    this._foldedDefaultProps = r ? (function(A, ...T) {
      for (const w of T) ka(A, w, !0);
      return A;
    })({}, o.defaultProps, k) : k;
  } }), ae.env.NODE_ENV !== "production" && (yf(u, p), v.warnTooManyClasses = /* @__PURE__ */ ((k, A) => {
    let T = {}, w = !1;
    return (j) => {
      !w && (T[j] = !0, Object.keys(T).length >= 200) && (console.warn(`Over 200 classes were generated for component ${k}${A ? ` with the id of "${A}"` : ""}.
Consider using the attrs method, together with a style object for frequently changed styles.
Example:
  const Component = styled.div.attrs(props => ({
    style: {
      background: props.background,
    },
  }))\`width: 100%;\`

  <Component />`), w = !0, T = {});
    };
  })(u, p)), Sc(v, () => `.${v.styledComponentId}`), i && xc(v, e, { attrs: !0, componentStyle: !0, displayName: !0, foldedComponentIds: !0, shouldForwardProp: !0, styledComponentId: !0, target: !0 }), v;
}
var rp = /* @__PURE__ */ new Set(["a", "abbr", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "blockquote", "body", "button", "br", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "menu", "meter", "nav", "object", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "slot", "small", "span", "strong", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "foreignObject", "g", "image", "line", "linearGradient", "marker", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "switch", "symbol", "text", "textPath", "tspan", "use"]);
function Ks(e, t) {
  const n = [e[0]];
  for (let r = 0, o = t.length; r < o; r += 1) n.push(t[r], e[r + 1]);
  return n;
}
const Xs = (e) => (Tc.add(e), e);
function op(e, ...t) {
  if (Bo(e) || Dn(e)) return Xs(Nn(Ks(Ya, [e, ...t])));
  const n = e;
  return t.length === 0 && n.length === 1 && typeof n[0] == "string" ? Nn(n) : Xs(Nn(Ks(n, t)));
}
function Ta(e, t, n = Xn) {
  if (!t) throw to(1, t);
  const r = (o, ...i) => e(t, n, op(o, ...i));
  return r.attrs = (o) => Ta(e, t, Object.assign(Object.assign({}, n), { attrs: Array.prototype.concat(n.attrs, o).filter(Boolean) })), r.withConfig = (o) => Ta(e, t, Object.assign(Object.assign({}, n), o)), r;
}
const Ic = (e) => Ta(np, e), Et = Ic;
rp.forEach((e) => {
  Et[e] = Ic(e);
});
ae.env.NODE_ENV !== "production" && typeof navigator < "u" && navigator.product === "ReactNative" && console.warn(`It looks like you've imported 'styled-components' on React Native.
Perhaps you're looking to import 'styled-components/native'?
Read more about this at https://styled-components.com/docs/basics#react-native`);
const lo = `__sc-${jn}__`;
ae.env.NODE_ENV !== "production" && ae.env.NODE_ENV !== "test" && typeof window < "u" && (window[lo] || (window[lo] = 0), window[lo] === 1 && console.warn(`It looks like there are several instances of 'styled-components' initialized in this application. This may cause dynamic styles to not render properly, errors during the rehydration process, a missing theme prop, and makes your application bigger without good reason.

See https://styled-components.com/docs/faqs#why-am-i-getting-a-warning-about-several-instances-of-module-on-the-page for more info.`), window[lo] += 1);
Et.div`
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
`;
l.arrayOf(
  l.shape({
    text: l.string.isRequired,
    targetIdName: l.string.isRequired,
    icon: l.arrayOf(l.string)
  })
).isRequired, l.string.isRequired, l.bool;
var Vi = { exports: {} }, Gi = { exports: {} }, Yi, Zs;
function ip() {
  if (Zs) return Yi;
  Zs = 1;
  var e = 1e3, t = e * 60, n = t * 60, r = n * 24, o = r * 365.25;
  Yi = function(p, m) {
    m = m || {};
    var h = typeof p;
    if (h === "string" && p.length > 0)
      return i(p);
    if (h === "number" && isNaN(p) === !1)
      return m.long ? d(p) : c(p);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(p)
    );
  };
  function i(p) {
    if (p = String(p), !(p.length > 100)) {
      var m = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
        p
      );
      if (m) {
        var h = parseFloat(m[1]), x = (m[2] || "ms").toLowerCase();
        switch (x) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return h * o;
          case "days":
          case "day":
          case "d":
            return h * r;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return h * n;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return h * t;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return h * e;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return h;
          default:
            return;
        }
      }
    }
  }
  function c(p) {
    return p >= r ? Math.round(p / r) + "d" : p >= n ? Math.round(p / n) + "h" : p >= t ? Math.round(p / t) + "m" : p >= e ? Math.round(p / e) + "s" : p + "ms";
  }
  function d(p) {
    return u(p, r, "day") || u(p, n, "hour") || u(p, t, "minute") || u(p, e, "second") || p + " ms";
  }
  function u(p, m, h) {
    if (!(p < m))
      return p < m * 1.5 ? Math.floor(p / m) + " " + h : Math.ceil(p / m) + " " + h + "s";
  }
  return Yi;
}
var Js;
function ap() {
  return Js || (Js = 1, (function(e, t) {
    t = e.exports = o.debug = o.default = o, t.coerce = u, t.disable = c, t.enable = i, t.enabled = d, t.humanize = ip(), t.names = [], t.skips = [], t.formatters = {};
    var n;
    function r(p) {
      var m = 0, h;
      for (h in p)
        m = (m << 5) - m + p.charCodeAt(h), m |= 0;
      return t.colors[Math.abs(m) % t.colors.length];
    }
    function o(p) {
      function m() {
        if (m.enabled) {
          var h = m, x = +/* @__PURE__ */ new Date(), _ = x - (n || x);
          h.diff = _, h.prev = n, h.curr = x, n = x;
          for (var v = new Array(arguments.length), k = 0; k < v.length; k++)
            v[k] = arguments[k];
          v[0] = t.coerce(v[0]), typeof v[0] != "string" && v.unshift("%O");
          var A = 0;
          v[0] = v[0].replace(/%([a-zA-Z%])/g, function(w, j) {
            if (w === "%%") return w;
            A++;
            var L = t.formatters[j];
            if (typeof L == "function") {
              var R = v[A];
              w = L.call(h, R), v.splice(A, 1), A--;
            }
            return w;
          }), t.formatArgs.call(h, v);
          var T = m.log || t.log || console.log.bind(console);
          T.apply(h, v);
        }
      }
      return m.namespace = p, m.enabled = t.enabled(p), m.useColors = t.useColors(), m.color = r(p), typeof t.init == "function" && t.init(m), m;
    }
    function i(p) {
      t.save(p), t.names = [], t.skips = [];
      for (var m = (typeof p == "string" ? p : "").split(/[\s,]+/), h = m.length, x = 0; x < h; x++)
        m[x] && (p = m[x].replace(/\*/g, ".*?"), p[0] === "-" ? t.skips.push(new RegExp("^" + p.substr(1) + "$")) : t.names.push(new RegExp("^" + p + "$")));
    }
    function c() {
      t.enable("");
    }
    function d(p) {
      var m, h;
      for (m = 0, h = t.skips.length; m < h; m++)
        if (t.skips[m].test(p))
          return !1;
      for (m = 0, h = t.names.length; m < h; m++)
        if (t.names[m].test(p))
          return !0;
      return !1;
    }
    function u(p) {
      return p instanceof Error ? p.stack || p.message : p;
    }
  })(Gi, Gi.exports)), Gi.exports;
}
var Qs;
function sp() {
  return Qs || (Qs = 1, (function(e, t) {
    var n = { env: { NODE_ENV: "production" } };
    t = e.exports = ap(), t.log = i, t.formatArgs = o, t.save = c, t.load = d, t.useColors = r, t.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : u(), t.colors = [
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
    t.formatters.j = function(p) {
      try {
        return JSON.stringify(p);
      } catch (m) {
        return "[UnexpectedJSONParseError]: " + m.message;
      }
    };
    function o(p) {
      var m = this.useColors;
      if (p[0] = (m ? "%c" : "") + this.namespace + (m ? " %c" : " ") + p[0] + (m ? "%c " : " ") + "+" + t.humanize(this.diff), !!m) {
        var h = "color: " + this.color;
        p.splice(1, 0, h, "color: inherit");
        var x = 0, _ = 0;
        p[0].replace(/%[a-zA-Z%]/g, function(v) {
          v !== "%%" && (x++, v === "%c" && (_ = x));
        }), p.splice(_, 0, h);
      }
    }
    function i() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function c(p) {
      try {
        p == null ? t.storage.removeItem("debug") : t.storage.debug = p;
      } catch {
      }
    }
    function d() {
      var p;
      try {
        p = t.storage.debug;
      } catch {
      }
      return !p && typeof n < "u" && "env" in n && (p = n.env.DEBUG), p;
    }
    t.enable(d());
    function u() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(Vi, Vi.exports)), Vi.exports;
}
var Ki, el;
function lp() {
  if (el) return Ki;
  el = 1;
  var e = sp()("jsonp");
  Ki = r;
  var t = 0;
  function n() {
  }
  function r(o, i, c) {
    typeof i == "function" && (c = i, i = {}), i || (i = {});
    var d = i.prefix || "__jp", u = i.name || d + t++, p = i.param || "callback", m = i.timeout != null ? i.timeout : 6e4, h = encodeURIComponent, x = document.getElementsByTagName("script")[0] || document.head, _, v;
    m && (v = setTimeout(function() {
      k(), c && c(new Error("Timeout"));
    }, m));
    function k() {
      _.parentNode && _.parentNode.removeChild(_), window[u] = n, v && clearTimeout(v);
    }
    function A() {
      window[u] && k();
    }
    return window[u] = function(T) {
      e("jsonp got", T), k(), c && c(null, T);
    }, o += (~o.indexOf("?") ? "&" : "?") + p + "=" + h(u), o = o.replace("?&", "?"), e('jsonp req "%s"', o), _ = document.createElement("script"), _.src = o, x.parentNode.insertBefore(_, x), A;
  }
  return Ki;
}
var cp = lp();
const $n = /* @__PURE__ */ Ha(cp);
var up = Object.defineProperty, dp = Object.defineProperties, fp = Object.getOwnPropertyDescriptors, Io = Object.getOwnPropertySymbols, jc = Object.prototype.hasOwnProperty, Dc = Object.prototype.propertyIsEnumerable, tl = (e, t, n) => t in e ? up(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Z = (e, t) => {
  for (var n in t || (t = {}))
    jc.call(t, n) && tl(e, n, t[n]);
  if (Io)
    for (var n of Io(t))
      Dc.call(t, n) && tl(e, n, t[n]);
  return e;
}, ce = (e, t) => dp(e, fp(t)), ue = (e, t) => {
  var n = {};
  for (var r in e)
    jc.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Io)
    for (var r of Io(e))
      t.indexOf(r) < 0 && Dc.call(e, r) && (n[r] = e[r]);
  return n;
};
class pp extends Error {
  constructor(t) {
    super(t), this.name = "AssertionError";
  }
}
function ge(e, t) {
  if (!e)
    throw new pp(t);
}
function le(e) {
  const t = Object.entries(e).filter(([, n]) => n != null).map(([n, r]) => `${encodeURIComponent(n)}=${encodeURIComponent(String(r))}`);
  return t.length > 0 ? `?${t.join("&")}` : "";
}
const mp = {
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
}, hp = (e) => !!e && (typeof e == "object" || typeof e == "function") && "then" in e && typeof e.then == "function", gp = (e, t) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - e / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - t / 2
}), yp = (e, t) => ({
  top: (window.screen.height - t) / 2,
  left: (window.screen.width - e) / 2
});
function bp(e) {
  var t;
  const n = Xl.toArray(e);
  if (n.length !== 1)
    return;
  const [r] = n;
  if (Zl(r))
    return r.props.round ? "50%" : (t = r.props.borderRadius) != null ? t : 0;
}
function Pc(e) {
  return Xl.toArray(e).some((t) => typeof t == "string" ? t.trim().length > 0 : typeof t == "number" ? !0 : Zl(t) ? Pc(t.props.children) : !1);
}
function wp(e, t, n) {
  var r = t, { height: o, width: i } = r, c = ue(r, ["height", "width"]);
  const d = Z({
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
  }, c), u = window.open(
    e,
    "",
    Object.keys(d).map((p) => `${p}=${d[p]}`).join(", ")
  );
  if (n) {
    const p = window.setInterval(() => {
      try {
        (u === null || u.closed) && (window.clearInterval(p), n(u));
      } catch (m) {
        console.error(m);
      }
    }, 1e3);
  }
  return u;
}
function ke(e) {
  var t = e, {
    "aria-label": n,
    "aria-labelledby": r,
    beforeOnClick: o,
    children: i,
    className: c,
    disabled: d,
    disabledStyle: u = { opacity: 0.6 },
    forwardedRef: p,
    htmlTitle: m,
    networkLink: h,
    networkName: x,
    onClick: _,
    onShareWindowClose: v,
    openShareDialogOnClick: k = !0,
    opts: A,
    resetButtonStyle: T = !0,
    style: w,
    title: j,
    type: L = "button",
    url: R,
    windowHeight: C = 400,
    windowPosition: S = "windowCenter",
    windowWidth: E = 550
  } = t, V = ue(t, [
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
  const ne = bp(i), P = !n && !r && !Pc(i) ? mp[x] : void 0, re = async (oe) => {
    if (d)
      return;
    const Fe = h(R, A);
    if (oe.preventDefault(), o) {
      const de = o();
      hp(de) && await de;
    }
    if (k) {
      const de = Z({
        height: C,
        width: E
      }, S === "windowCenter" ? gp(E, C) : yp(E, C));
      wp(Fe, de, v);
    }
    _ && _(oe, Fe);
  }, $ = Gt(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!d,
      disabled: !!d
    },
    c
  ), fe = Z(Z(T ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: ne,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, w), d && u);
  return /* @__PURE__ */ b.jsx(
    "button",
    ce(Z({}, V), {
      "aria-label": n || P,
      "aria-labelledby": r,
      className: $,
      disabled: d,
      onClick: re,
      ref: p,
      style: fe,
      title: m,
      type: L,
      children: i
    })
  );
}
function vp(e, { title: t, separator: n }) {
  return ge(e, "bluesky.url"), "https://bsky.app/intent/compose" + le({
    text: t ? t + n + e : e
  });
}
const xp = ye(
  (e, t) => {
    var n = e, { separator: r, title: o } = n, i = ue(n, ["separator", "title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, i), {
        forwardedRef: t,
        networkName: "bluesky",
        networkLink: vp,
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
xp.displayName = "BlueskyShareButton";
function kp(e, { subject: t, body: n, separator: r }) {
  return "mailto:" + le({ subject: t, body: n ? n + r + e : e });
}
const Sp = ye(
  (e, t) => {
    var n = e, { body: r, separator: o, subject: i } = n, c = ue(n, ["body", "separator", "subject"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, c), {
        forwardedRef: t,
        networkName: "email",
        networkLink: kp,
        onClick: (d, u) => {
          window.location.href = u;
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
Sp.displayName = "EmailShareButton";
function _p(e, { appId: t, redirectUri: n, to: r }) {
  return "https://www.facebook.com/dialog/send" + le({
    link: e,
    redirect_uri: n || e,
    app_id: t,
    to: r
  });
}
const Tp = ye((e, t) => {
  var n = e, { appId: r, redirectUri: o, to: i } = n, c = ue(n, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ b.jsx(
    ke,
    ce(Z({}, c), {
      forwardedRef: t,
      networkName: "facebookmessenger",
      networkLink: _p,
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
Tp.displayName = "FacebookMessengerShareButton";
function Ap(e, { hashtag: t }) {
  return ge(e, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + le({ u: e, hashtag: t });
}
const Op = ye(
  (e, t) => {
    var n = e, { hashtag: r } = n, o = ue(n, ["hashtag"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, o), {
        forwardedRef: t,
        networkName: "facebook",
        networkLink: Ap,
        opts: { hashtag: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Op.displayName = "FacebookShareButton";
function Cp() {
  const e = go(!1);
  return Ot(() => (e.current = !0, () => {
    e.current = !1;
  }), []), ga(() => e.current, []);
}
function Ep(e) {
  var t = e, {
    children: n = (x) => x,
    className: r,
    getCount: o,
    url: i
  } = t, c = ue(t, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const d = Cp(), [u, p] = Vt(void 0), [m, h] = Vt(!1);
  return Ot(() => {
    h(!0), o(i, (x) => {
      d() && (p(x), h(!1));
    });
  }, [i]), /* @__PURE__ */ b.jsx("span", ce(Z({ className: Gt("react-share__ShareCount", r) }, c), { children: !m && u !== void 0 && n(u) }));
}
function Fn(e) {
  const t = (n) => /* @__PURE__ */ b.jsx(Ep, Z({ getCount: e }, n));
  return t.displayName = `ShareCount(${e.name})`, t;
}
function Np(e, t) {
  const n = `https://graph.facebook.com/?id=${e}&fields=og_object{engagement}`;
  $n(n, (r, o) => {
    t(
      !r && o && o.og_object && o.og_object.engagement ? o.og_object.engagement.count : void 0
    );
  });
}
Fn(Np);
function Rp(e, { title: t }) {
  return ge(e, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${e}&title=${t}`;
}
const Lp = ye(
  (e, t) => {
    var n = e, { title: r } = n, o = ue(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, o), {
        forwardedRef: t,
        networkName: "hatena",
        networkLink: Rp,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Lp.displayName = "HatenaShareButton";
function Ip(e, t) {
  $n(
    "https://bookmark.hatenaapis.com/count/entry" + le({
      url: e
    }),
    (n, r) => {
      t(r ?? void 0);
    }
  );
}
Fn(Ip);
function jp(e, { title: t, description: n }) {
  return ge(e, "instapaper.url"), "http://www.instapaper.com/hello2" + le({
    url: e,
    title: t,
    description: n
  });
}
const Dp = ye(
  (e, t) => {
    var n = e, { description: r, title: o } = n, i = ue(n, ["description", "title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, i), {
        forwardedRef: t,
        networkName: "instapaper",
        networkLink: jp,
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
Dp.displayName = "InstapaperShareButton";
function Pp(e, { title: t }) {
  return ge(e, "line.url"), "https://social-plugins.line.me/lineit/share" + le({
    url: e,
    text: t
  });
}
const Mp = ye(
  (e, t) => {
    var n = e, { title: r } = n, o = ue(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, o), {
        forwardedRef: t,
        networkName: "line",
        networkLink: Pp,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
Mp.displayName = "LineShareButton";
function zp(e, { title: t, summary: n, source: r }) {
  return ge(e, "linkedin.url"), "https://linkedin.com/shareArticle" + le({ url: e, mini: "true", title: t, summary: n, source: r });
}
const $p = ye(
  (e, t) => {
    var n = e, { source: r, summary: o, title: i } = n, c = ue(n, ["source", "summary", "title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, c), {
        forwardedRef: t,
        networkName: "linkedin",
        networkLink: zp,
        opts: { title: i, summary: o, source: r },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
$p.displayName = "LinkedinShareButton";
function Fp(e, { title: t, description: n }) {
  return ge(e, "livejournal.url"), "https://www.livejournal.com/update.bml" + le({
    subject: t,
    event: n
  });
}
const Up = ye(
  (e, t) => {
    var n = e, { description: r, title: o } = n, i = ue(n, ["description", "title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, i), {
        forwardedRef: t,
        networkName: "livejournal",
        networkLink: Fp,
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
Up.displayName = "LivejournalShareButton";
function Hp(e, { title: t, description: n, imageUrl: r }) {
  return ge(e, "mailru.url"), "https://connect.mail.ru/share" + le({
    url: e,
    title: t,
    description: n,
    image_url: r
  });
}
const Bp = ye(
  (e, t) => {
    var n = e, { description: r, imageUrl: o, title: i } = n, c = ue(n, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, c), {
        forwardedRef: t,
        networkName: "mailru",
        networkLink: Hp,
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
Bp.displayName = "MailruShareButton";
function Wp(e, { title: t, description: n, image: r }) {
  return ge(e, "ok.url"), "https://connect.ok.ru/offer" + le({
    url: e,
    title: t,
    description: n,
    imageUrl: r
  });
}
const qp = ye(
  (e, t) => {
    var n = e, { description: r, image: o, title: i } = n, c = ue(n, ["description", "image", "title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, c), {
        forwardedRef: t,
        networkName: "ok",
        networkLink: Wp,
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
qp.displayName = "OKShareButton";
function Vp(e, t) {
  window.OK || (window.OK = {
    Share: {
      count: function(o, i) {
        var c, d;
        (d = (c = window.OK.callbacks)[o]) == null || d.call(c, i);
      }
    },
    callbacks: []
  });
  const n = "https://connect.ok.ru/dk", r = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(o, i) {
      var c, d;
      const u = o === "" ? 0 : parseInt(o.replace("react-share-", ""), 10);
      (d = (c = window.OK.callbacks)[u]) == null || d.call(c, i === "" ? void 0 : parseInt(i, 10));
    }
  }, window.OK.callbacks.push(t), $n(
    n + le({
      "st.cmd": "extLike",
      uid: `react-share-${r}`,
      ref: e
    })
  );
}
Fn(Vp);
function Gp(e, { media: t, description: n, pinId: r }) {
  return r ? `https://pinterest.com/pin/${r}/repin/x/` : (ge(e, "pinterest.url"), ge(t, "pinterest.media"), "https://pinterest.com/pin/create/button/" + le({
    url: e,
    media: t,
    description: n
  }));
}
const Yp = ye(
  (e, t) => {
    var n = e, { description: r, media: o, pinId: i } = n, c = ue(n, ["description", "media", "pinId"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, c), {
        forwardedRef: t,
        networkName: "pinterest",
        networkLink: Gp,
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
Yp.displayName = "PinterestShareButton";
function Kp(e, t) {
  $n(
    "https://api.pinterest.com/v1/urls/count.json" + le({
      url: e
    }),
    (n, r) => {
      t(r ? r.count : void 0);
    }
  );
}
Fn(Kp);
function Xp(e, { title: t }) {
  return ge(e, "pocket.url"), "https://getpocket.com/save" + le({
    url: e,
    title: t
  });
}
const Zp = ye(
  (e, t) => {
    var n = e, { title: r } = n, o = ue(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, o), {
        forwardedRef: t,
        networkName: "pocket",
        networkLink: Xp,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
Zp.displayName = "PocketShareButton";
function Jp(e, { title: t }) {
  return ge(e, "reddit.url"), "https://www.reddit.com/submit" + le({
    url: e,
    title: t
  });
}
const Qp = ye(
  (e, t) => {
    var n = e, { title: r } = n, o = ue(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, o), {
        forwardedRef: t,
        networkName: "reddit",
        networkLink: Jp,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Qp.displayName = "RedditShareButton";
function em(e, { title: t }) {
  return ge(e, "gab.url"), "https://gab.com/compose" + le({
    url: e,
    text: t
  });
}
const tm = ye(
  (e, t) => {
    var n = e, { title: r } = n, o = ue(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, o), {
        forwardedRef: t,
        networkName: "gab",
        networkLink: em,
        opts: { title: r },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
tm.displayName = "GabShareButton";
function nm(e, t) {
  const n = `https://www.reddit.com/api/info.json?limit=1&url=${e}`;
  $n(n, { param: "jsonp" }, (r, o) => {
    t(
      !r && o && o.data && o.data.children.length > 0 && o.data.children[0].data.score ? o.data.children[0].data.score : void 0
    );
  });
}
Fn(nm);
function rm(e, { title: t }) {
  return ge(e, "telegram.url"), "https://telegram.me/share/url" + le({
    url: e,
    text: t
  });
}
const om = ye(
  (e, t) => {
    var n = e, { title: r } = n, o = ue(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, o), {
        forwardedRef: t,
        networkName: "telegram",
        networkLink: rm,
        opts: { title: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
om.displayName = "TelegramShareButton";
function im(e, { title: t }) {
  return ge(e, "threads.url"), "https://threads.net/intent/post" + le({
    url: e,
    text: t
  });
}
const am = ye(
  (e, t) => {
    var n = e, { hashtags: r, related: o, title: i, via: c } = n, d = ue(n, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, d), {
        forwardedRef: t,
        networkName: "threads",
        networkLink: im,
        opts: { title: i },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
am.displayName = "ThreadsShareButton";
function sm(e, {
  title: t,
  caption: n,
  tags: r,
  posttype: o
}) {
  return ge(e, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + le({
    canonicalUrl: e,
    title: t,
    caption: n,
    tags: r,
    posttype: o
  });
}
const lm = ye(
  (e, t) => {
    var n = e, { caption: r, posttype: o, tags: i, title: c } = n, d = ue(n, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, d), {
        forwardedRef: t,
        networkName: "tumblr",
        networkLink: sm,
        opts: {
          title: c,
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
lm.displayName = "TumblrShareButton";
function cm(e, t) {
  return $n(
    "https://api.tumblr.com/v2/share/stats" + le({
      url: e
    }),
    (n, r) => {
      t(!n && r && r.response ? r.response.note_count : void 0);
    }
  );
}
Fn(cm);
function um(e, {
  title: t,
  via: n,
  hashtags: r = [],
  related: o = []
}) {
  return ge(e, "x.url"), ge(Array.isArray(r), "x.hashtags is not an array"), ge(Array.isArray(o), "x.related is not an array"), "https://twitter.com/intent/tweet" + le({
    url: e,
    text: t,
    via: n,
    hashtags: r.length > 0 ? r.join(",") : void 0,
    related: o.length > 0 ? o.join(",") : void 0
  });
}
const Mc = ye(
  (e, t) => {
    var n = e, { hashtags: r, related: o, title: i, via: c } = n, d = ue(n, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, d), {
        forwardedRef: t,
        networkName: "twitter",
        networkLink: um,
        opts: {
          hashtags: r,
          title: i,
          via: c,
          related: o
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Mc.displayName = "XShareButton";
const dm = ye((e, t) => /* @__PURE__ */ b.jsx(Mc, ce(Z({}, e), { ref: t })));
dm.displayName = "TwitterShareButton";
function fm(e, { title: t, separator: n }) {
  return ge(e, "viber.url"), "viber://forward" + le({
    text: t ? t + n + e : e
  });
}
const pm = ye(
  (e, t) => {
    var n = e, { separator: r, title: o } = n, i = ue(n, ["separator", "title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, i), {
        forwardedRef: t,
        networkName: "viber",
        networkLink: fm,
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
pm.displayName = "ViberShareButton";
function mm(e, { title: t, image: n, noParse: r, noVkLinks: o }) {
  return ge(e, "vk.url"), "https://vk.com/share.php" + le({
    url: e,
    title: t,
    image: n,
    noparse: r ? 1 : 0,
    no_vk_links: o ? 1 : 0
  });
}
const hm = ye(
  (e, t) => {
    var n = e, { image: r, noParse: o, noVkLinks: i, title: c } = n, d = ue(n, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, d), {
        forwardedRef: t,
        networkName: "vk",
        networkLink: mm,
        opts: {
          title: c,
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
hm.displayName = "VKShareButton";
function gm(e, t) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (o, i) => {
      var c, d;
      return (d = (c = window.VK.callbacks) == null ? void 0 : c[o]) == null ? void 0 : d.call(c, i);
    }
  }, window.VK.callbacks = [];
  const n = "https://vk.com/share.php", r = window.VK.callbacks.length;
  return window.VK.callbacks.push(t), $n(
    n + le({
      act: "count",
      index: r,
      url: e
    })
  );
}
Fn(gm);
function ym(e, { title: t, image: n }) {
  return ge(e, "weibo.url"), "http://service.weibo.com/share/share.php" + le({
    url: e,
    title: t,
    pic: n
  });
}
const bm = ye(
  (e, t) => {
    var n = e, { image: r, title: o } = n, i = ue(n, ["image", "title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, i), {
        forwardedRef: t,
        networkName: "weibo",
        networkLink: ym,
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
bm.displayName = "WeiboShareButton";
function wm(e, { title: t, separator: n }) {
  return ge(e, "whatsapp.url"), "https://api.whatsapp.com/send" + le({
    text: t ? t + n + e : e
  });
}
const vm = ye(
  (e, t) => {
    var n = e, { separator: r, title: o } = n, i = ue(n, ["separator", "title"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, i), {
        forwardedRef: t,
        networkName: "whatsapp",
        networkLink: wm,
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
vm.displayName = "WhatsappShareButton";
function xm(e, { quote: t, hashtag: n }) {
  return ge(e, "workplace.url"), "https://work.facebook.com/sharer.php" + le({
    u: e,
    quote: t,
    hashtag: n
  });
}
const km = ye(
  (e, t) => {
    var n = e, { hashtag: r, quote: o } = n, i = ue(n, ["hashtag", "quote"]);
    return /* @__PURE__ */ b.jsx(
      ke,
      ce(Z({}, i), {
        forwardedRef: t,
        networkName: "workplace",
        networkLink: xm,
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
km.displayName = "WorkplaceShareButton";
Et.div`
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
Et.div`
  border-top: 1px solid black;
  h4 {
    margin-top: 0;
  }
  .react-share__ShareButton {
    margin-right: 24px;
  }
`;
l.oneOf(["event", "news"]), l.string.isRequired, l.string.isRequired, l.string.isRequired, l.string.isRequired, l.string, l.string.isRequired, l.string, l.string, l.arrayOf(
  l.shape({
    title: l.string,
    url: l.string,
    active: l.bool
  })
), l.string, l.string, l.string, l.string, l.string, l.string;
l.oneOf(["white", "gray", "black"]), l.arrayOf(l.string), l.oneOfType([
  l.object,
  l.func,
  l.string
]), l.func, l.string, l.oneOf(["large", "small"]), l.string;
const Sm = {
  name: "onclick",
  event: "link",
  action: "click",
  type: "internal link",
  region: "main content"
}, zc = ({
  label: e = "",
  cardTitle: t = "",
  gaData: n,
  ariaLabel: r,
  color: o = "gray",
  disabled: i,
  element: c = "button",
  innerRef: d,
  href: u,
  onClick: p,
  ...m
}) => {
  const h = Gt("btn", "btn-tag", {
    "btn-tag-alt-white": o === "white",
    "btn-tag-alt-gray": o === "gray",
    "btn-tag-alt-dark": o === "dark",
    disabled: i
  });
  let x = c;
  return u && c === "button" && (x = "a"), /* @__PURE__ */ b.jsx(
    Ct,
    {
      gaData: {
        ...Sm,
        section: t,
        // @deprecated - remove at some point
        ...n,
        text: e
      },
      children: /* @__PURE__ */ b.jsx(
        x,
        {
          type: x === "button" && p ? "button" : void 0,
          ...m,
          className: h,
          href: u,
          ref: d,
          onClick: p,
          "aria-label": r,
          children: e
        }
      )
    }
  );
};
zc.propTypes = {
  /**
    Button tag label
  */
  label: l.string,
  /**
   * @deprecated
   * Card title, use `gaData.section` instead
   */
  cardTitle: l.string,
  /**
   * Google Analytics event data
   */
  gaData: Ba,
  /**
    ARIA label for accessibility
  */
  ariaLabel: l.string,
  /**
    Button background color
  */
  color: l.oneOf(["white", "gray", "dark"]),
  /**
    Disable the button?
  */
  disabled: l.bool,
  /**
    Pass in a Component to override default button element.
    For example: react-router Link
  */
  element: l.oneOfType([
    l.func,
    l.string,
    l.shape({ $$typeof: l.symbol, render: l.func }),
    l.arrayOf(
      l.oneOfType([
        l.func,
        l.string,
        l.shape({ $$typeof: l.symbol, render: l.func })
      ])
    )
  ]),
  /**
    Link target url; will cause button to be rendered as `<a>` link
  */
  href: l.string,
  /**
   * ref will only get you a reference to the Button component, use innerRef to
   * get a reference to the DOM element (for things like focus management).
   */
  innerRef: l.oneOfType([
    l.object,
    l.func,
    l.string
  ]),
  /**
    Event handler function for `<button>`
  */
  onClick: l.func
};
const $c = ({
  src: e,
  alt: t,
  cssClasses: n,
  loading: r = "lazy",
  decoding: o = "async",
  dataTestId: i,
  fetchPriority: c = "auto",
  width: d,
  height: u,
  cardLink: p,
  title: m,
  caption: h,
  captionTitle: x,
  buttons: _,
  border: v,
  dropShadow: k
}) => {
  const A = {
    src: e,
    alt: t,
    loading: r,
    decoding: o,
    fetchpriority: c,
    // React attribute bug workaround
    ...(n == null ? void 0 : n.length) > 0 && { className: rd(n) },
    ...i && { "data-testid": i },
    ...d && { width: d },
    ...u && { height: u }
  }, T = Gt("uds-img", {
    borderless: !v,
    "uds-img-drop-shadow": k
  }), w = (L) => {
    const R = L ? `${A.className} ${L}` : A.className;
    return p ? /* @__PURE__ */ b.jsxs("a", { href: p, children: [
      /* @__PURE__ */ b.jsx("img", { ...A, className: R }),
      /* @__PURE__ */ b.jsx("span", { className: "visually-hidden", children: m })
    ] }) : /* @__PURE__ */ b.jsx("img", { ...A, className: R });
  }, j = () => /* @__PURE__ */ b.jsx(b.Fragment, { children: _ && /* @__PURE__ */ b.jsx("div", { className: "card-buttons", style: { marginTop: h ? 20 : 0 }, children: _.map((L) => /* @__PURE__ */ b.jsx(
    "div",
    {
      className: "card-button",
      "data-testid": "card-button",
      children: /* @__PURE__ */ b.jsx(
        Wa,
        {
          ariaLabel: L.ariaLabel,
          color: L.color,
          icon: L.icon,
          href: L.href,
          label: L.label,
          onClick: L.onClick,
          size: L.size,
          target: L.target,
          cardTitle: m
        }
      )
    },
    `${L.label}-${L.href}`
  )) }) });
  return _ || h ? /* @__PURE__ */ b.jsx("div", { className: T, children: /* @__PURE__ */ b.jsxs("figure", { className: "figure uds-figure", children: [
    w(),
    /* @__PURE__ */ b.jsxs("figcaption", { className: "figure-caption uds-figure-caption", children: [
      x && /* @__PURE__ */ b.jsx("h3", { children: x }),
      h && /* @__PURE__ */ b.jsx(
        "span",
        {
          className: "uds-caption-text",
          dangerouslySetInnerHTML: Vn(h)
        }
      ),
      j()
    ] })
  ] }) }) : w(T);
};
$c.propTypes = {
  /**
   * Image source (We keep the same name as in the whole project)
   */
  src: l.string.isRequired,
  /**
   * Image alt text
   */
  alt: l.string.isRequired,
  /**
   * Array classes for the image
   */
  cssClasses: l.arrayOf(l.string),
  /**
   * Image loading mode
   */
  loading: l.oneOf(["lazy", "eager"]),
  /**
   * Image decoding mode
   */
  decoding: l.oneOf(["sync", "async", "auto"]),
  /**
   * Image fetch priority mode
   */
  fetchPriority: l.oneOf(["auto", "high", "low"]),
  /**
   * Width of the image
   */
  width: l.string,
  /**
   * Height of the image
   */
  height: l.string,
  dataTestId: l.string,
  cardLink: l.string,
  title: l.string,
  caption: l.string,
  captionTitle: l.string,
  border: l.bool,
  dropShadow: l.bool
};
const _m = Et.div`
  &.cards-components a + &.cards-components a {
    margin-left: 5px;
  }
  .card-button {
    column-gap: 1rem;
  }
  .card-button .btn {
    margin: 0;
  }
`, Tm = (e) => /^[A-Z0-9._+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(e), Am = (e) => !e.startsWith("https://") && !e.startsWith("http://") && Tm(e) ? `mailto:${e}` : e, nl = {
  name: "onclick",
  event: "link",
  action: "click",
  type: "internal link",
  region: "main content"
}, Fc = (e) => e === "event" || e === "news", qt = ({
  type: e = "default",
  width: t = "100%",
  horizontal: n = !1,
  image: r,
  imageAltText: o,
  title: i,
  icon: c,
  body: d,
  eventFormat: u = "stack",
  eventLocation: p,
  eventTime: m,
  buttons: h,
  linkLabel: x,
  linkUrl: _,
  tags: v,
  showBorders: k = !0,
  cardLink: A
}) => /* @__PURE__ */ b.jsx(
  Uc,
  {
    type: e,
    width: t,
    horizontal: n,
    image: r,
    imageAltText: o,
    title: i,
    icon: c,
    body: d,
    eventFormat: u,
    eventLocation: p,
    eventTime: m,
    buttons: h,
    linkLabel: x,
    linkUrl: _,
    tags: v,
    showBorders: k,
    cardLink: A
  }
);
qt.propTypes = {
  /**
   * Type of card
   */
  type: l.oneOf(["default", "degree", "event", "news", "story"]),
  /**
   * Width of card
   */
  width: l.oneOf(["25%", "50%", "75%", "100%"]),
  /**
   * Enable horizontal mode
   */
  horizontal: l.bool,
  /**
   * Card title
   */
  title: l.string.isRequired,
  /**
    React Font Awesome icon prefix and name string to be rendered in button label. Ex: ['fab', 'drupal']
  */
  icon: l.arrayOf(l.string),
  /**
   * Card body content
   */
  body: l.string,
  /**
   * Event info format
   */
  eventFormat: l.oneOf(["stack", "inline"]),
  /**
   * Location
   */
  eventLocation: l.string,
  /**
   * Event start time
   */
  eventTime: l.string,
  /**
   * Card header image
   */
  image: l.string,
  /**
   * Card header image alt text
   */
  imageAltText: l.string,
  /**
   * Buttons
   */
  buttons: l.arrayOf(
    l.shape({
      ariaLabel: l.string,
      color: l.oneOf(["gold", "maroon", "gray", "dark"]),
      icon: l.arrayOf(l.string),
      href: l.string,
      label: l.string,
      onClick: l.func,
      size: l.oneOf(["default", "small", "xsmall"]),
      target: l.oneOf(["_blank", "_self", "_top", "_parent"])
    })
  ),
  linkLabel: l.string,
  linkUrl: l.string,
  /**
   * Tags
   */
  tags: l.arrayOf(
    l.shape({
      ariaLabel: l.string,
      color: l.oneOf(["white", "gray", "dark"]),
      href: l.string,
      label: l.string,
      onClick: l.func
    })
  ),
  /**
   * Remove card borders
   */
  showBorders: l.bool,
  /**
   * Card link
   */
  cardLink: l.string
};
const Uc = ({
  type: e = "default",
  width: t = "100%",
  horizontal: n = !1,
  image: r = "",
  imageAltText: o = "",
  title: i,
  icon: c = void 0,
  body: d = "",
  eventFormat: u = "stack",
  eventLocation: p = "",
  eventTime: m = "",
  buttons: h = void 0,
  linkLabel: x = void 0,
  linkUrl: _ = void 0,
  tags: v = void 0,
  showBorders: k = !0,
  cardLink: A
}) => {
  const T = Gt("card", "cards-components", {
    "card-degree": e === "degree",
    "card-event": e === "event",
    "card-story": e === "story",
    "card-news": e === "news",
    [`w-${t.replace("%", "")}`]: t !== "100%",
    "card-horizontal": n,
    borderless: !k
  }), w = typeof r == "string" && r.length > 0, j = !Fc(e);
  return /* @__PURE__ */ b.jsxs(_m, { className: T, "data-testid": "card-container", children: [
    w && /* @__PURE__ */ b.jsx(
      $c,
      {
        src: r,
        alt: o,
        dataTestId: "card-image",
        cssClasses: ["card-img-top"],
        title: i,
        cardLink: j ? A : void 0
      }
    ),
    !r && c && /* @__PURE__ */ b.jsx(
      "i",
      {
        className: `${c == null ? void 0 : c[0]} fa-${c == null ? void 0 : c[1]} fa-2x card-icon-top`,
        "data-testid": "card-icon"
      }
    ),
    /* @__PURE__ */ b.jsx("div", { className: n ? "card-content-wrapper" : void 0, children: /* @__PURE__ */ b.jsx(
      Hc,
      {
        type: e,
        body: d,
        eventFormat: u,
        eventLocation: p,
        eventTime: m,
        title: i,
        buttons: h,
        linkLabel: x,
        linkUrl: _,
        tags: v,
        cardLink: A
      }
    ) })
  ] });
};
Uc.propTypes = {
  type: l.oneOf(["default", "degree", "event", "news", "story"]),
  width: l.oneOf(["25%", "50%", "75%", "100%"]),
  horizontal: l.bool,
  title: l.string.isRequired,
  icon: l.arrayOf(l.string),
  // React Font Awesome icon prefix and name string to be rendered in button label. Ex: ['fab', 'drupal']
  body: l.string,
  eventFormat: l.oneOf(["stack", "inline"]),
  eventLocation: l.string,
  eventTime: l.string,
  image: l.string,
  imageAltText: l.string,
  buttons: l.arrayOf(
    l.shape({
      ariaLabel: l.string,
      color: l.oneOf(["gold", "maroon", "gray", "dark"]),
      icon: l.arrayOf(l.string),
      href: l.string,
      label: l.string,
      onClick: l.func,
      size: l.oneOf(["default", "small", "xsmall"]),
      target: l.oneOf(["_blank", "_self", "_top", "_parent"])
    })
  ),
  linkLabel: l.string,
  linkUrl: l.string,
  tags: l.arrayOf(
    l.shape({
      ariaLabel: l.string,
      color: l.oneOf(["white", "gray", "dark"]),
      href: l.string,
      label: l.string,
      onClick: l.func
    })
  ),
  showBorders: l.bool,
  cardLink: l.string
};
const Hc = ({
  type: e = "default",
  body: t = "",
  eventFormat: n = "stack",
  eventLocation: r = "",
  eventTime: o = "",
  title: i,
  buttons: c = void 0,
  linkLabel: d = void 0,
  linkUrl: u = void 0,
  tags: p = void 0,
  cardLink: m
}) => {
  const h = Fc(e), x = m && !h, _ = h && m, v = e === "event" && (o || r);
  return /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
    i && /* @__PURE__ */ b.jsx("div", { className: "card-header", "data-testid": "card-title", children: /* @__PURE__ */ b.jsx("h3", { className: "card-title", children: x ? /* @__PURE__ */ b.jsx("a", { href: m, children: i }) : i }) }),
    t && /* @__PURE__ */ b.jsx("div", { className: "card-body", "data-testid": "card-body", children: /* @__PURE__ */ b.jsx("div", { dangerouslySetInnerHTML: Vn(t) }) }),
    v && /* @__PURE__ */ b.jsx(
      Bc,
      {
        eventFormat: n,
        eventTime: o,
        eventLocation: r
      }
    ),
    _ ? /* @__PURE__ */ b.jsx("div", { className: "card-link", "data-testid": "card-link", children: /* @__PURE__ */ b.jsx(
      Ct,
      {
        gaData: {
          ...nl,
          text: i
        },
        children: /* @__PURE__ */ b.jsx("a", { href: m, className: "card-arrow-link", "aria-label": i, children: /* @__PURE__ */ b.jsx("i", { className: "fas fa-arrow-right", "aria-hidden": "true" }) })
      }
    ) }) : /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      !i && !t && !v && /* @__PURE__ */ b.jsx("br", {}),
      c && /* @__PURE__ */ b.jsx("div", { className: "card-buttons", children: c.map((k) => /* @__PURE__ */ b.jsx(
        "div",
        {
          className: "card-button",
          "data-testid": "card-button",
          children: /* @__PURE__ */ b.jsx(
            Wa,
            {
              ariaLabel: k.ariaLabel,
              color: k.color,
              icon: k.icon,
              href: k.href,
              label: k.label,
              onClick: k.onClick,
              size: k.size,
              target: k.target,
              cardTitle: i
            }
          )
        },
        `${k.label}-${k.href}`
      )) }),
      u && d && /* @__PURE__ */ b.jsx("div", { className: "card-link", "data-testid": "card-link", children: /* @__PURE__ */ b.jsx(
        Ct,
        {
          gaData: {
            ...nl,
            section: i,
            text: d
          },
          children: /* @__PURE__ */ b.jsx("a", { href: Am(u), children: d })
        }
      ) })
    ] }),
    p && /* @__PURE__ */ b.jsx("div", { className: "card-tags", "data-testid": "card-tags", children: p.map((k) => (
      // @ts-ignore
      /* @__PURE__ */ b.jsx(
        zc,
        {
          ariaLabel: k.ariaLabel,
          color: k.color,
          href: k.href,
          label: k.label,
          onClick: k.onClick,
          cardTitle: i
        },
        `${k.label}-${k.href}`
      )
    )) })
  ] });
};
Hc.propTypes = {
  type: l.oneOf(["default", "degree", "event", "news", "story"]),
  body: l.string,
  eventFormat: l.oneOf(["stack", "inline"]),
  eventLocation: l.string,
  eventTime: l.string,
  title: l.string.isRequired,
  buttons: l.arrayOf(
    l.shape({
      ariaLabel: l.string,
      color: l.oneOf(["gold", "maroon", "gray", "dark"]),
      icon: l.arrayOf(l.string),
      href: l.string,
      label: l.string,
      onClick: l.func,
      size: l.oneOf(["default", "small", "xsmall"]),
      target: l.oneOf(["_blank", "_self", "_top", "_parent"])
    })
  ),
  linkLabel: l.string,
  linkUrl: l.string,
  tags: l.arrayOf(
    l.shape({
      ariaLabel: l.string,
      color: l.oneOf(["white", "gray", "dark"]),
      href: l.string,
      label: l.string,
      onClick: l.func
    })
  ),
  cardLink: l.string
};
const Bc = ({
  eventFormat: e = "stack",
  eventLocation: t = "",
  eventTime: n = ""
}) => e === "inline" ? /* @__PURE__ */ b.jsxs("div", { className: "card-event-details", children: [
  n && /* @__PURE__ */ b.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ b.jsx("div", { children: /* @__PURE__ */ b.jsx("i", { className: "far fa-calendar" }) }),
    /* @__PURE__ */ b.jsx("div", { dangerouslySetInnerHTML: Vn(n) })
  ] }),
  t && /* @__PURE__ */ b.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ b.jsx("div", { children: /* @__PURE__ */ b.jsx("i", { className: "fas fa-map-marker-alt" }) }),
    /* @__PURE__ */ b.jsx(
      "div",
      {
        dangerouslySetInnerHTML: Vn(t)
      }
    )
  ] })
] }) : /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
  n && /* @__PURE__ */ b.jsx("div", { className: "card-event-details", children: /* @__PURE__ */ b.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ b.jsx("div", { children: /* @__PURE__ */ b.jsx("i", { className: "far fa-calendar" }) }),
    /* @__PURE__ */ b.jsx("div", { dangerouslySetInnerHTML: Vn(n) })
  ] }) }),
  t && /* @__PURE__ */ b.jsx("div", { className: "card-event-details", children: /* @__PURE__ */ b.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ b.jsx("div", { children: /* @__PURE__ */ b.jsx("i", { className: "fas fa-map-marker-alt" }) }),
    /* @__PURE__ */ b.jsx("span", { children: /* @__PURE__ */ b.jsx(
      "div",
      {
        dangerouslySetInnerHTML: Vn(t)
      }
    ) })
  ] }) })
] });
Bc.propTypes = {
  eventFormat: l.oneOf(["stack", "inline"]),
  eventLocation: l.string,
  eventTime: l.string
};
l.oneOf(["small", "large"]), l.string.isRequired, l.string.isRequired, l.string;
l.oneOf(["small", "large"]).isRequired, l.string.isRequired, l.string.isRequired, l.string.isRequired, l.string.isRequired, l.string, l.string;
l.arrayOf(l.object).isRequired, l.oneOf(["card", "ranking", "image"]), l.oneOf([1, 2, 3, 4, "1", "2", "3", "4"]);
l.string.isRequired, l.oneOfType([
  l.string,
  l.arrayOf(l.string)
]), l.node.isRequired, l.string, l.string, l.shape({
  label: l.string.isRequired,
  href: l.string.isRequired,
  color: l.string
});
const Om = Et.div`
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
`, Cm = () => /* @__PURE__ */ b.jsxs(Om, { children: [
  /* @__PURE__ */ b.jsx("div", {}),
  /* @__PURE__ */ b.jsx("div", {}),
  /* @__PURE__ */ b.jsx("div", {}),
  /* @__PURE__ */ b.jsx("div", {})
] }), Em = Et.section``, qo = qu(null), Wc = ({
  defaultProps: e,
  dataSource: t,
  noFeedText: n,
  renderHeader: r,
  renderBody: o,
  dataTransformer: i,
  dataFilter: c,
  maxItems: d
}) => {
  const [{ data: u, loading: p, error: m }, h] = nd(), [x, _] = Vt([]), v = { ...e.dataSource, ...t };
  return Ot(() => {
    h(v == null ? void 0 : v.url);
  }, [v == null ? void 0 : v.url]), Ot(() => {
    const k = u == null ? void 0 : u.nodes.map(i), A = k == null ? void 0 : k.filter(
      (T) => c(T, t == null ? void 0 : t.filters)
    );
    _(d ? A == null ? void 0 : A.slice(0, d) : A);
  }, [u]), // Init the context to be used on its childrens
  /* @__PURE__ */ b.jsx(qo.Provider, { value: { feeds: x }, children: /* @__PURE__ */ b.jsxs(Em, { children: [
    r,
    m ? /* @__PURE__ */ b.jsx("span", { children: "Error, try again!" }) : /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      p && !(x != null && x.length) && /* @__PURE__ */ b.jsx("div", { className: "text-center mt-4", children: /* @__PURE__ */ b.jsx(Cm, {}) }),
      x != null && x.length ? o : !p && /* @__PURE__ */ b.jsx("p", { className: "text-center", children: n })
    ] })
  ] }) });
};
Wc.propTypes = {
  renderHeader: l.element,
  renderBody: l.element,
  maxItems: l.number,
  dataTransformer: l.func,
  dataFilter: l.func,
  noFeedText: l.string
};
const Xa = l.shape({
  color: l.oneOf(["white", "dark"]),
  text: l.string
}), Za = l.shape({
  color: l.oneOf(["gold", "maroon", "gray", "dark"]),
  text: l.string
}), qc = l.shape({
  color: l.oneOf(["gold", "maroon", "gray", "dark"]),
  text: l.string,
  size: l.string
}), Vc = l.shape({
  url: l.string,
  filters: l.string
}), Nm = l.shape({
  header: Xa,
  ctaButton: Za,
  dataSource: Vc,
  maxItems: l.number
}), Rm = Et.div`
  @media screen and (min-width: 768px) {
    & {
      display: inline-flex;
      justify-content: flex-end;
    }
  }
`, Gc = ({
  defaultProps: e,
  header: t,
  ctaButton: n
}) => {
  const r = { ...e.header, ...t }, o = { ...e.ctaButton, ...n }, i = r.tag || "h2", c = i !== "h2", d = `text-${r.color} ${c ? "h2" : ""}`.trim();
  return /* @__PURE__ */ b.jsxs(
    "div",
    {
      className: "row justify-content-between align-items-center pb-6",
      "data-testid": "feed-header",
      children: [
        /* @__PURE__ */ b.jsx("div", { className: "col-sm-12 col-md-9", children: /* @__PURE__ */ b.jsx(i, { className: d, children: r.text }) }),
        /* @__PURE__ */ b.jsx(Rm, { className: "col-sm-12 col-md-3", children: /* @__PURE__ */ b.jsx(
          Ct,
          {
            gaData: {
              event: "link",
              action: "click",
              name: "onclick",
              type: "internal link",
              region: "main content",
              section: r.text,
              text: o.text
            },
            children: /* @__PURE__ */ b.jsx("a", { className: `btn btn-${o.color}`, href: o.url, children: o.text })
          }
        ) })
      ]
    }
  );
};
Gc.propTypes = {
  defaultProps: Nm,
  header: Xa,
  ctaButton: Za
};
const Yc = ({ children: e }) => /* @__PURE__ */ b.jsx("div", { className: "row", "data-testid": "feed-body", children: /* @__PURE__ */ b.jsx("div", { className: "col", children: e }) });
Yc.propTypes = {
  children: l.element
};
Et.img`
  width: 100%;
`;
l.oneOf(["heading-hero", "story-hero"]), l.arrayOf(zi), l.string;
l.bool, l.bool, l.bool, l.bool, l.string, l.func, l.node, l.bool, l.string, l.bool;
l.oneOf(["default", "bordered"]).isRequired, l.oneOf(["white", "gray1", "gray2", "gray7"]).isRequired, l.number, l.number, l.func.isRequired;
Et.div`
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
l.object, l.bool, l.bool, l.func.isRequired;
const Lm = te.forwardRef(({
  overflowTabs: e,
  idToChild: t,
  activeTabID: n,
  selectTab: r,
  gaData: o,
  openRight: i = !1
}, c) => {
  const [d, u] = Vt(!1), p = go(null), m = go(null), h = go([]), x = Array.isArray(e) ? e : [], _ = Kl(), v = x.includes(n ?? ""), k = x.map((C) => {
    const S = t == null ? void 0 : t[C];
    return S ? {
      id: C,
      title: S.props.title,
      icon: S.props.icon ?? null
    } : { id: C, title: C, icon: null };
  }), A = ga((C = !0) => {
    var S;
    u(!1), C && ((S = m.current) == null || S.focus());
  }, []), T = (C) => {
    C.preventDefault(), u((S) => !S);
  };
  Ot(() => {
    function C(S) {
      var E;
      (E = p.current) != null && E.contains(S.target) || u(!1);
    }
    return document.addEventListener("mousedown", C), () => document.removeEventListener("mousedown", C);
  }, []);
  const w = ga(
    (C, S) => {
      var E, V;
      switch (C.key) {
        case "ArrowDown": {
          C.preventDefault();
          const ne = h.current[S + 1] ?? h.current[0];
          ne == null || ne.focus();
          break;
        }
        case "ArrowUp": {
          C.preventDefault();
          const ne = h.current[S - 1] ?? h.current[k.length - 1];
          ne == null || ne.focus();
          break;
        }
        case "Home":
          C.preventDefault(), (E = h.current[0]) == null || E.focus();
          break;
        case "End":
          C.preventDefault(), (V = h.current[k.length - 1]) == null || V.focus();
          break;
        case "Escape":
          C.preventDefault(), A();
          break;
        case "Tab":
          u(!1);
          break;
      }
    },
    [k.length, A]
  ), j = (C, S, E) => {
    C.preventDefault(), A(!1), r == null || r(C, S, E);
  }, L = k.length === 0, R = (C) => {
    p.current = C, typeof c == "function" ? c(C) : c && (c.current = C);
  };
  return /* @__PURE__ */ b.jsxs(
    "div",
    {
      ref: R,
      className: `uds-more-dropdown${i ? " dropdown-open-right" : ""}${L ? " uds-more-dropdown-hidden" : ""}`,
      "aria-hidden": L || void 0,
      children: [
        /* @__PURE__ */ b.jsx(Ct, { gaData: o ?? {}, children: /* @__PURE__ */ b.jsxs(
          "button",
          {
            ref: m,
            type: "button",
            onClick: T,
            onKeyDown: (C) => {
              var S, E;
              C.key === "Enter" || C.key === " " ? (C.preventDefault(), d ? A() : (u(!0), requestAnimationFrame(() => {
                var V;
                return (V = h.current[0]) == null ? void 0 : V.focus();
              }))) : d && C.key === "ArrowDown" ? (C.preventDefault(), (S = h.current[0]) == null || S.focus()) : d && C.key === "ArrowUp" ? (C.preventDefault(), (E = h.current[k.length - 1]) == null || E.focus()) : d && C.key === "Escape" && (C.preventDefault(), A());
            },
            "aria-haspopup": "true",
            "aria-expanded": d,
            "aria-controls": _,
            "aria-label": `More, ${k.length} additional tab${k.length !== 1 ? "s" : ""}`,
            className: `uds-tab more-dropdown-button${v ? " active" : ""}`,
            children: [
              /* @__PURE__ */ b.jsxs("span", { className: "more-dropdown-button-inner", children: [
                /* @__PURE__ */ b.jsx("span", { "aria-hidden": "true", children: "More" }),
                /* @__PURE__ */ b.jsx(
                  "i",
                  {
                    "aria-hidden": "true",
                    className: "fas fa-chevron-down more-dropdown-icon"
                  }
                )
              ] }),
              /* @__PURE__ */ b.jsx("span", { className: "more-dropdown-button-indicator", "aria-hidden": "true" })
            ]
          }
        ) }),
        /* @__PURE__ */ b.jsx(
          "ul",
          {
            id: _,
            role: "menu",
            "aria-label": "More tabs",
            "aria-hidden": !d,
            className: `more-dropdown-menu uds-more-dropdown-list${d ? " open" : ""}`,
            children: k.map((C, S) => {
              const E = C.id === n;
              return /* @__PURE__ */ b.jsx("li", { role: "none", children: /* @__PURE__ */ b.jsxs(
                "button",
                {
                  ref: (V) => {
                    V && (h.current[S] = V);
                  },
                  type: "button",
                  role: "menuitem",
                  tabIndex: -1,
                  onClick: (V) => j(V, C.id, C.title),
                  onKeyDown: (V) => w(V, S),
                  className: "more-dropdown-item",
                  "aria-current": E || void 0,
                  children: [
                    C.icon && /* @__PURE__ */ b.jsx(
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
Lm.displayName = "MoreDropdown";
l.shape({
  title: l.string,
  content: l.string,
  cite: l.shape({
    name: l.string,
    description: l.string
  })
}).isRequired, l.string, l.string, l.shape({
  containerCssClass: l.arrayOf(l.string),
  titleCssClass: l.arrayOf(l.string),
  contentCssClass: l.arrayOf(l.string)
});
l.oneOf(["video", "youtube"]), l.string, l.string, l.string, l.string, l.string, l.bool;
const Im = {
  event: "select",
  action: "click",
  name: "onclick",
  region: "main content",
  type: "pagination",
  text: "owl dot"
}, Kc = ({ children: e }) => /* @__PURE__ */ b.jsx(
  "div",
  {
    role: "group",
    className: "glide__bullets",
    "data-glide-el": "controls[nav]",
    "data-testid": "bullets-container",
    onClick: (t) => t.stopPropagation(),
    onKeyDown: (t) => t.stopPropagation(),
    children: e
  }
);
Kc.propTypes = {
  children: l.oneOfType([
    l.element,
    l.arrayOf(l.element)
  ]).isRequired
};
const Xc = ({ buttonCount: e }) => {
  const t = [];
  for (let n = 0; n < e; n += 1)
    t.push(
      /* @__PURE__ */ b.jsx(Ct, { gaData: Im, children: /* @__PURE__ */ b.jsx(
        "button",
        {
          type: "button",
          className: "glide__bullet",
          "data-glide-dir": `=${n}`,
          "aria-label": `Slide view ${n + 1}`
        }
      ) }, `bullet-${n}`)
    );
  return /* @__PURE__ */ b.jsx(Kc, { children: t });
};
Xc.propTypes = {
  buttonCount: l.number.isRequired
};
l.arrayOf(l.string).isRequired, l.func;
const Zc = ({ onClick: e = () => null }) => /* @__PURE__ */ b.jsx(
  "button",
  {
    type: "button",
    className: "glide__arrow glide__arrow--next",
    "data-glide-dir": ">",
    "aria-label": "Next slide",
    onClick: e,
    children: /* @__PURE__ */ b.jsx("i", { className: "fas fa-chevron-right arrow-icon" })
  }
);
Zc.propTypes = {
  onClick: l.func
};
const Jc = ({ onClick: e = () => null }) => /* @__PURE__ */ b.jsx(
  "button",
  {
    type: "button",
    className: "glide__arrow glide__arrow--prev",
    "data-glide-dir": "<",
    "aria-label": "Previous slide",
    onClick: e,
    children: /* @__PURE__ */ b.jsx("span", { className: "fas fa-chevron-left arrow-icon" })
  }
);
Jc.propTypes = {
  onClick: l.func
};
const rl = {
  event: "select",
  action: "click",
  name: "onclick",
  region: "main content",
  type: "carousel"
}, Qc = ({ children: e = null }) => /* @__PURE__ */ b.jsx(
  "div",
  {
    className: "glide__arrows",
    "data-glide-el": "controls",
    "data-testid": "arrows-container",
    children: e
  }
);
Qc.propTypes = {
  children: l.arrayOf(l.element)
};
const eu = ({ onClick: e = () => null, children: t = void 0 }) => (
  // @ts-ignore
  /* @__PURE__ */ b.jsxs(Qc, { children: [
    /* @__PURE__ */ b.jsx(Ct, { gaData: { ...rl, text: "left chevron" }, children: /* @__PURE__ */ b.jsx(Jc, { onClick: e }) }),
    t,
    /* @__PURE__ */ b.jsx(Ct, { gaData: { ...rl, text: "right chevron" }, children: /* @__PURE__ */ b.jsx(Zc, { onClick: e }) })
  ] })
);
eu.propTypes = {
  children: l.element,
  onClick: l.func
};
const tu = ({ carouselItems: e }) => {
  const t = e.map((n) => /* @__PURE__ */ b.jsx("li", { className: "glide__slide slider", children: n.item }, n.id.toString()));
  return /* @__PURE__ */ b.jsx("ul", { className: "glide__slides", children: t });
};
tu.propTypes = {
  carouselItems: l.arrayOf(l.object)
};
function ol(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(o) {
      return Object.getOwnPropertyDescriptor(e, o).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function il(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ol(Object(n), !0).forEach(function(r) {
      Dm(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ol(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function So(e) {
  "@babel/helpers - typeof";
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? So = function(t) {
    return typeof t;
  } : So = function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, So(e);
}
function Vo(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function jm(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
  }
}
function Go(e, t, n) {
  return t && jm(e.prototype, t), e;
}
function Dm(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function Pm(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: !0,
      configurable: !0
    }
  }), t && Aa(e, t);
}
function Zn(e) {
  return Zn = Object.setPrototypeOf ? Object.getPrototypeOf : function(t) {
    return t.__proto__ || Object.getPrototypeOf(t);
  }, Zn(e);
}
function Aa(e, t) {
  return Aa = Object.setPrototypeOf || function(n, r) {
    return n.__proto__ = r, n;
  }, Aa(e, t);
}
function Mm() {
  if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return !1;
  if (typeof Proxy == "function") return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    })), !0;
  } catch {
    return !1;
  }
}
function zm(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function $m(e, t) {
  if (t && (typeof t == "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return zm(e);
}
function Fm(e) {
  var t = Mm();
  return function() {
    var n = Zn(e), r;
    if (t) {
      var o = Zn(this).constructor;
      r = Reflect.construct(n, arguments, o);
    } else
      r = n.apply(this, arguments);
    return $m(this, r);
  };
}
function Um(e, t) {
  for (; !Object.prototype.hasOwnProperty.call(e, t) && (e = Zn(e), e !== null); )
    ;
  return e;
}
function _o() {
  return typeof Reflect < "u" && Reflect.get ? _o = Reflect.get : _o = function(e, t, n) {
    var r = Um(e, t);
    if (r) {
      var o = Object.getOwnPropertyDescriptor(r, t);
      return o.get ? o.get.call(arguments.length < 3 ? e : n) : o.value;
    }
  }, _o.apply(this, arguments);
}
var Hm = {
  /**
   * Type of the movement.
   *
   * Available types:
   * `slider` - Rewinds slider to the start/end when it reaches the first or last slide.
   * `carousel` - Changes slides without starting over when it reaches the first or last slide.
   *
   * @type {String}
   */
  type: "slider",
  /**
   * Start at specific slide number defined with zero-based index.
   *
   * @type {Number}
   */
  startAt: 0,
  /**
   * A number of slides visible on the single viewport.
   *
   * @type {Number}
   */
  perView: 1,
  /**
   * Focus currently active slide at a specified position in the track.
   *
   * Available inputs:
   * `center` - Current slide will be always focused at the center of a track.
   * `0,1,2,3...` - Current slide will be focused on the specified zero-based index.
   *
   * @type {String|Number}
   */
  focusAt: 0,
  /**
   * A size of the gap added between slides.
   *
   * @type {Number}
   */
  gap: 10,
  /**
   * Change slides after a specified interval. Use `false` for turning off autoplay.
   *
   * @type {Number|Boolean}
   */
  autoplay: !1,
  /**
   * Stop autoplay on mouseover event.
   *
   * @type {Boolean}
   */
  hoverpause: !0,
  /**
   * Allow for changing slides with left and right keyboard arrows.
   *
   * @type {Boolean}
   */
  keyboard: !0,
  /**
   * Stop running `perView` number of slides from the end. Use this
   * option if you don't want to have an empty space after
   * a slider. Works only with `slider` type and a
   * non-centered `focusAt` setting.
   *
   * @type {Boolean}
   */
  bound: !1,
  /**
   * Minimal swipe distance needed to change the slide. Use `false` for turning off a swiping.
   *
   * @type {Number|Boolean}
   */
  swipeThreshold: 80,
  /**
   * Minimal mouse drag distance needed to change the slide. Use `false` for turning off a dragging.
   *
   * @type {Number|Boolean}
   */
  dragThreshold: 120,
  /**
   * A number of slides moved on single swipe.
   *
   * Available types:
   * `` - Moves slider by one slide per swipe
   * `|` - Moves slider between views per swipe (number of slides defined in `perView` options)
   *
   * @type {String}
   */
  perSwipe: "",
  /**
   * Moving distance ratio of the slides on a swiping and dragging.
   *
   * @type {Number}
   */
  touchRatio: 0.5,
  /**
   * Angle required to activate slides moving on swiping or dragging.
   *
   * @type {Number}
   */
  touchAngle: 45,
  /**
   * Duration of the animation in milliseconds.
   *
   * @type {Number}
   */
  animationDuration: 400,
  /**
   * Allows looping the `slider` type. Slider will rewind to the first/last slide when it's at the start/end.
   *
   * @type {Boolean}
   */
  rewind: !0,
  /**
   * Duration of the rewinding animation of the `slider` type in milliseconds.
   *
   * @type {Number}
   */
  rewindDuration: 800,
  /**
   * Easing function for the animation.
   *
   * @type {String}
   */
  animationTimingFunc: "cubic-bezier(.165, .840, .440, 1)",
  /**
   * Wait for the animation to finish until the next user input can be processed
   *
   * @type {boolean}
   */
  waitForTransition: !0,
  /**
   * Throttle costly events at most once per every wait milliseconds.
   *
   * @type {Number}
   */
  throttle: 10,
  /**
   * Moving direction mode.
   *
   * Available inputs:
   * - 'ltr' - left to right movement,
   * - 'rtl' - right to left movement.
   *
   * @type {String}
   */
  direction: "ltr",
  /**
   * The distance value of the next and previous viewports which
   * have to peek in the current view. Accepts number and
   * pixels as a string. Left and right peeking can be
   * set up separately with a directions object.
   *
   * For example:
   * `100` - Peek 100px on the both sides.
   * { before: 100, after: 50 }` - Peek 100px on the left side and 50px on the right side.
   *
   * @type {Number|String|Object}
   */
  peek: 0,
  /**
   * Defines how many clones of current viewport will be generated.
   *
   * @type {Number}
   */
  cloningRatio: 1,
  /**
   * Collection of options applied at specified media breakpoints.
   * For example: display two slides per view under 800px.
   * `{
   *   '800px': {
   *     perView: 2
   *   }
   * }`
   */
  breakpoints: {},
  /**
   * Collection of internally used HTML classes.
   *
   * @todo Refactor `slider` and `carousel` properties to single `type: { slider: '', carousel: '' }` object
   * @type {Object}
   */
  classes: {
    swipeable: "glide--swipeable",
    dragging: "glide--dragging",
    direction: {
      ltr: "glide--ltr",
      rtl: "glide--rtl"
    },
    type: {
      slider: "glide--slider",
      carousel: "glide--carousel"
    },
    slide: {
      clone: "glide__slide--clone",
      active: "glide__slide--active"
    },
    arrow: {
      disabled: "glide__arrow--disabled"
    },
    nav: {
      active: "glide__bullet--active"
    }
  }
};
function Yt(e) {
  console.error("[Glide warn]: ".concat(e));
}
function Ze(e) {
  return parseInt(e);
}
function Bm(e) {
  return parseFloat(e);
}
function Oa(e) {
  return typeof e == "string";
}
function Jn(e) {
  var t = So(e);
  return t === "function" || t === "object" && !!e;
}
function jo(e) {
  return typeof e == "function";
}
function nu(e) {
  return typeof e > "u";
}
function Ca(e) {
  return e.constructor === Array;
}
function Wm(e, t, n) {
  var r = {};
  for (var o in t)
    jo(t[o]) ? r[o] = t[o](e, r, n) : Yt("Extension must be a function");
  for (var i in r)
    jo(r[i].mount) && r[i].mount();
  return r;
}
function we(e, t, n) {
  Object.defineProperty(e, t, n);
}
function qm(e) {
  return Object.keys(e).sort().reduce(function(t, n) {
    return t[n] = e[n], t[n], t;
  }, {});
}
function Ea(e, t) {
  var n = Object.assign({}, e, t);
  if (t.hasOwnProperty("classes")) {
    n.classes = Object.assign({}, e.classes, t.classes);
    var r = ["direction", "type", "slide", "arrow", "nav"];
    r.forEach(function(o) {
      t.classes.hasOwnProperty(o) && (n.classes[o] = il(il({}, e.classes[o]), t.classes[o]));
    });
  }
  return t.hasOwnProperty("breakpoints") && (n.breakpoints = Object.assign({}, e.breakpoints, t.breakpoints)), n;
}
var Vm = /* @__PURE__ */ (function() {
  function e() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    Vo(this, e), this.events = t, this.hop = t.hasOwnProperty;
  }
  return Go(e, [{
    key: "on",
    value: function(t, n) {
      if (Ca(t)) {
        for (var r = 0; r < t.length; r++)
          this.on(t[r], n);
        return;
      }
      this.hop.call(this.events, t) || (this.events[t] = []);
      var o = this.events[t].push(n) - 1;
      return {
        remove: function() {
          delete this.events[t][o];
        }
      };
    }
    /**
     * Runs registered handlers for specified event.
     *
     * @param {String|Array} event
     * @param {Object=} context
     */
  }, {
    key: "emit",
    value: function(t, n) {
      if (Ca(t)) {
        for (var r = 0; r < t.length; r++)
          this.emit(t[r], n);
        return;
      }
      this.hop.call(this.events, t) && this.events[t].forEach(function(o) {
        o(n || {});
      });
    }
  }]), e;
})(), Gm = /* @__PURE__ */ (function() {
  function e(t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    Vo(this, e), this._c = {}, this._t = [], this._e = new Vm(), this.disabled = !1, this.selector = t, this.settings = Ea(Hm, n), this.index = this.settings.startAt;
  }
  return Go(e, [{
    key: "mount",
    value: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      return this._e.emit("mount.before"), Jn(t) ? this._c = Wm(this, t, this._e) : Yt("You need to provide a object on `mount()`"), this._e.emit("mount.after"), this;
    }
    /**
     * Collects an instance `translate` transformers.
     *
     * @param  {Array} transformers Collection of transformers.
     * @return {Void}
     */
  }, {
    key: "mutate",
    value: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
      return Ca(t) ? this._t = t : Yt("You need to provide a array on `mutate()`"), this;
    }
    /**
     * Updates glide with specified settings.
     *
     * @param {Object} settings
     * @return {Glide}
     */
  }, {
    key: "update",
    value: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      return this.settings = Ea(this.settings, t), t.hasOwnProperty("startAt") && (this.index = t.startAt), this._e.emit("update"), this;
    }
    /**
     * Change slide with specified pattern. A pattern must be in the special format:
     * `>` - Move one forward
     * `<` - Move one backward
     * `={i}` - Go to {i} zero-based slide (eq. '=1', will go to second slide)
     * `>>` - Rewinds to end (last slide)
     * `<<` - Rewinds to start (first slide)
     * `|>` - Move one viewport forward
     * `|<` - Move one viewport backward
     *
     * @param {String} pattern
     * @return {Glide}
     */
  }, {
    key: "go",
    value: function(t) {
      return this._c.Run.make(t), this;
    }
    /**
     * Move track by specified distance.
     *
     * @param {String} distance
     * @return {Glide}
     */
  }, {
    key: "move",
    value: function(t) {
      return this._c.Transition.disable(), this._c.Move.make(t), this;
    }
    /**
     * Destroy instance and revert all changes done by this._c.
     *
     * @return {Glide}
     */
  }, {
    key: "destroy",
    value: function() {
      return this._e.emit("destroy"), this;
    }
    /**
     * Start instance autoplaying.
     *
     * @param {Boolean|Number} interval Run autoplaying with passed interval regardless of `autoplay` settings
     * @return {Glide}
     */
  }, {
    key: "play",
    value: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
      return t && (this.settings.autoplay = t), this._e.emit("play"), this;
    }
    /**
     * Stop instance autoplaying.
     *
     * @return {Glide}
     */
  }, {
    key: "pause",
    value: function() {
      return this._e.emit("pause"), this;
    }
    /**
     * Sets glide into a idle status.
     *
     * @return {Glide}
     */
  }, {
    key: "disable",
    value: function() {
      return this.disabled = !0, this;
    }
    /**
     * Sets glide into a active status.
     *
     * @return {Glide}
     */
  }, {
    key: "enable",
    value: function() {
      return this.disabled = !1, this;
    }
    /**
     * Adds cuutom event listener with handler.
     *
     * @param  {String|Array} event
     * @param  {Function} handler
     * @return {Glide}
     */
  }, {
    key: "on",
    value: function(t, n) {
      return this._e.on(t, n), this;
    }
    /**
     * Checks if glide is a precised type.
     *
     * @param  {String} name
     * @return {Boolean}
     */
  }, {
    key: "isType",
    value: function(t) {
      return this.settings.type === t;
    }
    /**
     * Gets value of the core options.
     *
     * @return {Object}
     */
  }, {
    key: "settings",
    get: function() {
      return this._o;
    },
    set: function(t) {
      Jn(t) ? this._o = t : Yt("Options must be an `object` instance.");
    }
    /**
     * Gets current index of the slider.
     *
     * @return {Object}
     */
  }, {
    key: "index",
    get: function() {
      return this._i;
    },
    set: function(t) {
      this._i = Ze(t);
    }
    /**
     * Gets type name of the slider.
     *
     * @return {String}
     */
  }, {
    key: "type",
    get: function() {
      return this.settings.type;
    }
    /**
     * Gets value of the idle status.
     *
     * @return {Boolean}
     */
  }, {
    key: "disabled",
    get: function() {
      return this._d;
    },
    set: function(t) {
      this._d = !!t;
    }
  }]), e;
})();
function Ym(e, t, n) {
  var r = {
    /**
     * Initializes autorunning of the glide.
     *
     * @return {Void}
     */
    mount: function() {
      this._o = !1;
    },
    /**
     * Makes glides running based on the passed moving schema.
     *
     * @param {String} move
     */
    make: function(u) {
      var p = this;
      e.disabled || (!e.settings.waitForTransition || e.disable(), this.move = u, n.emit("run.before", this.move), this.calculate(), n.emit("run", this.move), t.Transition.after(function() {
        p.isStart() && n.emit("run.start", p.move), p.isEnd() && n.emit("run.end", p.move), p.isOffset() && (p._o = !1, n.emit("run.offset", p.move)), n.emit("run.after", p.move), e.enable();
      }));
    },
    /**
     * Calculates current index based on defined move.
     *
     * @return {Number|Undefined}
     */
    calculate: function() {
      var u = this.move, p = this.length, m = u.steps, h = u.direction, x = 1;
      if (h === "=") {
        if (e.settings.bound && Ze(m) > p) {
          e.index = p;
          return;
        }
        e.index = m;
        return;
      }
      if (h === ">" && m === ">") {
        e.index = p;
        return;
      }
      if (h === "<" && m === "<") {
        e.index = 0;
        return;
      }
      if (h === "|" && (x = e.settings.perView || 1), h === ">" || h === "|" && m === ">") {
        var _ = o(x);
        _ > p && (this._o = !0), e.index = i(_, x);
        return;
      }
      if (h === "<" || h === "|" && m === "<") {
        var v = c(x);
        v < 0 && (this._o = !0), e.index = d(v, x);
        return;
      }
      Yt("Invalid direction pattern [".concat(h).concat(m, "] has been used"));
    },
    /**
     * Checks if we are on the first slide.
     *
     * @return {Boolean}
     */
    isStart: function() {
      return e.index <= 0;
    },
    /**
     * Checks if we are on the last slide.
     *
     * @return {Boolean}
     */
    isEnd: function() {
      return e.index >= this.length;
    },
    /**
     * Checks if we are making a offset run.
     *
     * @param {String} direction
     * @return {Boolean}
     */
    isOffset: function() {
      var u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : void 0;
      return u ? this._o ? u === "|>" ? this.move.direction === "|" && this.move.steps === ">" : u === "|<" ? this.move.direction === "|" && this.move.steps === "<" : this.move.direction === u : !1 : this._o;
    },
    /**
     * Checks if bound mode is active
     *
     * @return {Boolean}
     */
    isBound: function() {
      return e.isType("slider") && e.settings.focusAt !== "center" && e.settings.bound;
    }
  };
  function o(u) {
    var p = e.index;
    return e.isType("carousel") ? p + u : p + (u - p % u);
  }
  function i(u, p) {
    var m = r.length;
    return u <= m ? u : e.isType("carousel") ? u - (m + 1) : e.settings.rewind ? r.isBound() && !r.isEnd() ? m : 0 : r.isBound() ? m : Math.floor(m / p) * p;
  }
  function c(u) {
    var p = e.index;
    if (e.isType("carousel"))
      return p - u;
    var m = Math.ceil(p / u);
    return (m - 1) * u;
  }
  function d(u, p) {
    var m = r.length;
    return u >= 0 ? u : e.isType("carousel") ? u + (m + 1) : e.settings.rewind ? r.isBound() && r.isStart() ? m : Math.floor(m / p) * p : 0;
  }
  return we(r, "move", {
    /**
     * Gets value of the move schema.
     *
     * @returns {Object}
     */
    get: function() {
      return this._m;
    },
    /**
     * Sets value of the move schema.
     *
     * @returns {Object}
     */
    set: function(u) {
      var p = u.substr(1);
      this._m = {
        direction: u.substr(0, 1),
        steps: p ? Ze(p) ? Ze(p) : p : 0
      };
    }
  }), we(r, "length", {
    /**
     * Gets value of the running distance based
     * on zero-indexing number of slides.
     *
     * @return {Number}
     */
    get: function() {
      var u = e.settings, p = t.Html.slides.length;
      return this.isBound() ? p - 1 - (Ze(u.perView) - 1) + Ze(u.focusAt) : p - 1;
    }
  }), we(r, "offset", {
    /**
     * Gets status of the offsetting flag.
     *
     * @return {Boolean}
     */
    get: function() {
      return this._o;
    }
  }), r;
}
function al() {
  return (/* @__PURE__ */ new Date()).getTime();
}
function Yo(e, t) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r, o, i, c, d = 0, u = function() {
    d = n.leading === !1 ? 0 : al(), r = null, c = e.apply(o, i), r || (o = i = null);
  }, p = function() {
    var m = al();
    !d && n.leading === !1 && (d = m);
    var h = t - (m - d);
    return o = this, i = arguments, h <= 0 || h > t ? (r && (clearTimeout(r), r = null), d = m, c = e.apply(o, i), r || (o = i = null)) : !r && n.trailing !== !1 && (r = setTimeout(u, h)), c;
  };
  return p.cancel = function() {
    clearTimeout(r), d = 0, r = o = i = null;
  }, p;
}
var co = {
  ltr: ["marginLeft", "marginRight"],
  rtl: ["marginRight", "marginLeft"]
};
function Km(e, t, n) {
  var r = {
    /**
     * Applies gaps between slides. First and last
     * slides do not receive it's edge margins.
     *
     * @param {HTMLCollection} slides
     * @return {Void}
     */
    apply: function(o) {
      for (var i = 0, c = o.length; i < c; i++) {
        var d = o[i].style, u = t.Direction.value;
        i !== 0 ? d[co[u][0]] = "".concat(this.value / 2, "px") : d[co[u][0]] = "", i !== o.length - 1 ? d[co[u][1]] = "".concat(this.value / 2, "px") : d[co[u][1]] = "";
      }
    },
    /**
     * Removes gaps from the slides.
     *
     * @param {HTMLCollection} slides
     * @returns {Void}
    */
    remove: function(o) {
      for (var i = 0, c = o.length; i < c; i++) {
        var d = o[i].style;
        d.marginLeft = "", d.marginRight = "";
      }
    }
  };
  return we(r, "value", {
    /**
     * Gets value of the gap.
     *
     * @returns {Number}
     */
    get: function() {
      return Ze(e.settings.gap);
    }
  }), we(r, "grow", {
    /**
     * Gets additional dimensions value caused by gaps.
     * Used to increase width of the slides wrapper.
     *
     * @returns {Number}
     */
    get: function() {
      return r.value * t.Sizes.length;
    }
  }), we(r, "reductor", {
    /**
     * Gets reduction value caused by gaps.
     * Used to subtract width of the slides.
     *
     * @returns {Number}
     */
    get: function() {
      var o = e.settings.perView;
      return r.value * (o - 1) / o;
    }
  }), n.on(["build.after", "update"], Yo(function() {
    r.apply(t.Html.wrapper.children);
  }, 30)), n.on("destroy", function() {
    r.remove(t.Html.wrapper.children);
  }), r;
}
function ru(e) {
  if (e && e.parentNode) {
    for (var t = e.parentNode.firstChild, n = []; t; t = t.nextSibling)
      t.nodeType === 1 && t !== e && n.push(t);
    return n;
  }
  return [];
}
function Na(e) {
  return Array.prototype.slice.call(e);
}
var Xm = '[data-glide-el="track"]';
function Zm(e, t, n) {
  var r = {
    /**
     * Setup slider HTML nodes.
     *
     * @param {Glide} glide
     */
    mount: function() {
      this.root = e.selector, this.track = this.root.querySelector(Xm), this.collectSlides();
    },
    /**
     * Collect slides
     */
    collectSlides: function() {
      this.slides = Na(this.wrapper.children).filter(function(o) {
        return !o.classList.contains(e.settings.classes.slide.clone);
      });
    }
  };
  return we(r, "root", {
    /**
     * Gets node of the glide main element.
     *
     * @return {Object}
     */
    get: function() {
      return r._r;
    },
    /**
     * Sets node of the glide main element.
     *
     * @return {Object}
     */
    set: function(o) {
      Oa(o) && (o = document.querySelector(o)), o !== null ? r._r = o : Yt("Root element must be a existing Html node");
    }
  }), we(r, "track", {
    /**
     * Gets node of the glide track with slides.
     *
     * @return {Object}
     */
    get: function() {
      return r._t;
    },
    /**
     * Sets node of the glide track with slides.
     *
     * @return {Object}
     */
    set: function(o) {
      r._t = o;
    }
  }), we(r, "wrapper", {
    /**
     * Gets node of the slides wrapper.
     *
     * @return {Object}
     */
    get: function() {
      return r.track.children[0];
    }
  }), n.on("update", function() {
    r.collectSlides();
  }), r;
}
function Jm(e, t, n) {
  var r = {
    /**
     * Setups how much to peek based on settings.
     *
     * @return {Void}
     */
    mount: function() {
      this.value = e.settings.peek;
    }
  };
  return we(r, "value", {
    /**
     * Gets value of the peek.
     *
     * @returns {Number|Object}
     */
    get: function() {
      return r._v;
    },
    /**
     * Sets value of the peek.
     *
     * @param {Number|Object} value
     * @return {Void}
     */
    set: function(o) {
      Jn(o) ? (o.before = Ze(o.before), o.after = Ze(o.after)) : o = Ze(o), r._v = o;
    }
  }), we(r, "reductor", {
    /**
     * Gets reduction value caused by peek.
     *
     * @returns {Number}
     */
    get: function() {
      var o = r.value, i = e.settings.perView;
      return Jn(o) ? o.before / i + o.after / i : o * 2 / i;
    }
  }), n.on(["resize", "update"], function() {
    r.mount();
  }), r;
}
function Qm(e, t, n) {
  var r = {
    /**
     * Constructs move component.
     *
     * @returns {Void}
     */
    mount: function() {
      this._o = 0;
    },
    /**
     * Calculates a movement value based on passed offset and currently active index.
     *
     * @param  {Number} offset
     * @return {Void}
     */
    make: function() {
      var o = this, i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0;
      this.offset = i, n.emit("move", {
        movement: this.value
      }), t.Transition.after(function() {
        n.emit("move.after", {
          movement: o.value
        });
      });
    }
  };
  return we(r, "offset", {
    /**
     * Gets an offset value used to modify current translate.
     *
     * @return {Object}
     */
    get: function() {
      return r._o;
    },
    /**
     * Sets an offset value used to modify current translate.
     *
     * @return {Object}
     */
    set: function(o) {
      r._o = nu(o) ? 0 : Ze(o);
    }
  }), we(r, "translate", {
    /**
     * Gets a raw movement value.
     *
     * @return {Number}
     */
    get: function() {
      return t.Sizes.slideWidth * e.index;
    }
  }), we(r, "value", {
    /**
     * Gets an actual movement value corrected by offset.
     *
     * @return {Number}
     */
    get: function() {
      var o = this.offset, i = this.translate;
      return t.Direction.is("rtl") ? i + o : i - o;
    }
  }), n.on(["build.before", "run"], function() {
    r.make();
  }), r;
}
function eh(e, t, n) {
  var r = {
    /**
     * Setups dimensions of slides.
     *
     * @return {Void}
     */
    setupSlides: function() {
      for (var o = "".concat(this.slideWidth, "px"), i = t.Html.slides, c = 0; c < i.length; c++)
        i[c].style.width = o;
    },
    /**
     * Setups dimensions of slides wrapper.
     *
     * @return {Void}
     */
    setupWrapper: function() {
      t.Html.wrapper.style.width = "".concat(this.wrapperSize, "px");
    },
    /**
     * Removes applied styles from HTML elements.
     *
     * @returns {Void}
     */
    remove: function() {
      for (var o = t.Html.slides, i = 0; i < o.length; i++)
        o[i].style.width = "";
      t.Html.wrapper.style.width = "";
    }
  };
  return we(r, "length", {
    /**
     * Gets count number of the slides.
     *
     * @return {Number}
     */
    get: function() {
      return t.Html.slides.length;
    }
  }), we(r, "width", {
    /**
     * Gets width value of the slider (visible area).
     *
     * @return {Number}
     */
    get: function() {
      return t.Html.track.offsetWidth;
    }
  }), we(r, "wrapperSize", {
    /**
     * Gets size of the slides wrapper.
     *
     * @return {Number}
     */
    get: function() {
      return r.slideWidth * r.length + t.Gaps.grow + t.Clones.grow;
    }
  }), we(r, "slideWidth", {
    /**
     * Gets width value of a single slide.
     *
     * @return {Number}
     */
    get: function() {
      return r.width / e.settings.perView - t.Peek.reductor - t.Gaps.reductor;
    }
  }), n.on(["build.before", "resize", "update"], function() {
    r.setupSlides(), r.setupWrapper();
  }), n.on("destroy", function() {
    r.remove();
  }), r;
}
function th(e, t, n) {
  var r = {
    /**
     * Init glide building. Adds classes, sets
     * dimensions and setups initial state.
     *
     * @return {Void}
     */
    mount: function() {
      n.emit("build.before"), this.typeClass(), this.activeClass(), n.emit("build.after");
    },
    /**
     * Adds `type` class to the glide element.
     *
     * @return {Void}
     */
    typeClass: function() {
      t.Html.root.classList.add(e.settings.classes.type[e.settings.type]);
    },
    /**
     * Sets active class to current slide.
     *
     * @return {Void}
     */
    activeClass: function() {
      var o = e.settings.classes, i = t.Html.slides[e.index];
      i && (i.classList.add(o.slide.active), ru(i).forEach(function(c) {
        c.classList.remove(o.slide.active);
      }));
    },
    /**
     * Removes HTML classes applied at building.
     *
     * @return {Void}
     */
    removeClasses: function() {
      var o = e.settings.classes, i = o.type, c = o.slide;
      t.Html.root.classList.remove(i[e.settings.type]), t.Html.slides.forEach(function(d) {
        d.classList.remove(c.active);
      });
    }
  };
  return n.on(["destroy", "update"], function() {
    r.removeClasses();
  }), n.on(["resize", "update"], function() {
    r.mount();
  }), n.on("move.after", function() {
    r.activeClass();
  }), r;
}
function nh(e, t, n) {
  var r = {
    /**
     * Create pattern map and collect slides to be cloned.
     */
    mount: function() {
      this.items = [], e.isType("carousel") && (this.items = this.collect());
    },
    /**
     * Collect clones with pattern.
     *
     * @return {[]}
     */
    collect: function() {
      var o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], i = t.Html.slides, c = e.settings, d = c.perView, u = c.classes, p = c.cloningRatio;
      if (i.length > 0)
        for (var m = +!!e.settings.peek, h = d + m + Math.round(d / 2), x = i.slice(0, h).reverse(), _ = i.slice(h * -1), v = 0; v < Math.max(p, Math.floor(d / i.length)); v++) {
          for (var k = 0; k < x.length; k++) {
            var A = x[k].cloneNode(!0);
            A.classList.add(u.slide.clone), o.push(A);
          }
          for (var T = 0; T < _.length; T++) {
            var w = _[T].cloneNode(!0);
            w.classList.add(u.slide.clone), o.unshift(w);
          }
        }
      return o;
    },
    /**
     * Append cloned slides with generated pattern.
     *
     * @return {Void}
     */
    append: function() {
      for (var o = this.items, i = t.Html, c = i.wrapper, d = i.slides, u = Math.floor(o.length / 2), p = o.slice(0, u).reverse(), m = o.slice(u * -1).reverse(), h = "".concat(t.Sizes.slideWidth, "px"), x = 0; x < m.length; x++)
        c.appendChild(m[x]);
      for (var _ = 0; _ < p.length; _++)
        c.insertBefore(p[_], d[0]);
      for (var v = 0; v < o.length; v++)
        o[v].style.width = h;
    },
    /**
     * Remove all cloned slides.
     *
     * @return {Void}
     */
    remove: function() {
      for (var o = this.items, i = 0; i < o.length; i++)
        t.Html.wrapper.removeChild(o[i]);
    }
  };
  return we(r, "grow", {
    /**
     * Gets additional dimensions value caused by clones.
     *
     * @return {Number}
     */
    get: function() {
      return (t.Sizes.slideWidth + t.Gaps.value) * r.items.length;
    }
  }), n.on("update", function() {
    r.remove(), r.mount(), r.append();
  }), n.on("build.before", function() {
    e.isType("carousel") && r.append();
  }), n.on("destroy", function() {
    r.remove();
  }), r;
}
var tn = /* @__PURE__ */ (function() {
  function e() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    Vo(this, e), this.listeners = t;
  }
  return Go(e, [{
    key: "on",
    value: function(t, n, r) {
      var o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
      Oa(t) && (t = [t]);
      for (var i = 0; i < t.length; i++)
        this.listeners[t[i]] = r, n.addEventListener(t[i], this.listeners[t[i]], o);
    }
    /**
     * Removes event listeners from arrows HTML elements.
     *
     * @param  {String|Array} events
     * @param  {Element|Window|Document} el
     * @param  {Boolean|Object} capture
     * @return {Void}
     */
  }, {
    key: "off",
    value: function(t, n) {
      var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
      Oa(t) && (t = [t]);
      for (var o = 0; o < t.length; o++)
        n.removeEventListener(t[o], this.listeners[t[o]], r);
    }
    /**
     * Destroy collected listeners.
     *
     * @returns {Void}
     */
  }, {
    key: "destroy",
    value: function() {
      delete this.listeners;
    }
  }]), e;
})();
function rh(e, t, n) {
  var r = new tn(), o = {
    /**
     * Initializes window bindings.
     */
    mount: function() {
      this.bind();
    },
    /**
     * Binds `rezsize` listener to the window.
     * It's a costly event, so we are debouncing it.
     *
     * @return {Void}
     */
    bind: function() {
      r.on("resize", window, Yo(function() {
        n.emit("resize");
      }, e.settings.throttle));
    },
    /**
     * Unbinds listeners from the window.
     *
     * @return {Void}
     */
    unbind: function() {
      r.off("resize", window);
    }
  };
  return n.on("destroy", function() {
    o.unbind(), r.destroy();
  }), o;
}
var oh = ["ltr", "rtl"], ih = {
  ">": "<",
  "<": ">",
  "=": "="
};
function ah(e, t, n) {
  var r = {
    /**
     * Setups gap value based on settings.
     *
     * @return {Void}
     */
    mount: function() {
      this.value = e.settings.direction;
    },
    /**
     * Resolves pattern based on direction value
     *
     * @param {String} pattern
     * @returns {String}
     */
    resolve: function(o) {
      var i = o.slice(0, 1);
      return this.is("rtl") ? o.split(i).join(ih[i]) : o;
    },
    /**
     * Checks value of direction mode.
     *
     * @param {String} direction
     * @returns {Boolean}
     */
    is: function(o) {
      return this.value === o;
    },
    /**
     * Applies direction class to the root HTML element.
     *
     * @return {Void}
     */
    addClass: function() {
      t.Html.root.classList.add(e.settings.classes.direction[this.value]);
    },
    /**
     * Removes direction class from the root HTML element.
     *
     * @return {Void}
     */
    removeClass: function() {
      t.Html.root.classList.remove(e.settings.classes.direction[this.value]);
    }
  };
  return we(r, "value", {
    /**
     * Gets value of the direction.
     *
     * @returns {Number}
     */
    get: function() {
      return r._v;
    },
    /**
     * Sets value of the direction.
     *
     * @param {String} value
     * @return {Void}
     */
    set: function(o) {
      oh.indexOf(o) > -1 ? r._v = o : Yt("Direction value must be `ltr` or `rtl`");
    }
  }), n.on(["destroy", "update"], function() {
    r.removeClass();
  }), n.on("update", function() {
    r.mount();
  }), n.on(["build.before", "update"], function() {
    r.addClass();
  }), r;
}
function sh(e, t) {
  return {
    /**
     * Negates the passed translate if glide is in RTL option.
     *
     * @param  {Number} translate
     * @return {Number}
     */
    modify: function(n) {
      return t.Direction.is("rtl") ? -n : n;
    }
  };
}
function lh(e, t) {
  return {
    /**
     * Modifies passed translate value with number in the `gap` settings.
     *
     * @param  {Number} translate
     * @return {Number}
     */
    modify: function(n) {
      var r = Math.floor(n / t.Sizes.slideWidth);
      return n + t.Gaps.value * r;
    }
  };
}
function ch(e, t) {
  return {
    /**
     * Adds to the passed translate width of the half of clones.
     *
     * @param  {Number} translate
     * @return {Number}
     */
    modify: function(n) {
      return n + t.Clones.grow / 2;
    }
  };
}
function uh(e, t) {
  return {
    /**
     * Modifies passed translate value with a `peek` setting.
     *
     * @param  {Number} translate
     * @return {Number}
     */
    modify: function(n) {
      if (e.settings.focusAt >= 0) {
        var r = t.Peek.value;
        return Jn(r) ? n - r.before : n - r;
      }
      return n;
    }
  };
}
function dh(e, t) {
  return {
    /**
     * Modifies passed translate value with index in the `focusAt` setting.
     *
     * @param  {Number} translate
     * @return {Number}
     */
    modify: function(n) {
      var r = t.Gaps.value, o = t.Sizes.width, i = e.settings.focusAt, c = t.Sizes.slideWidth;
      return i === "center" ? n - (o / 2 - c / 2) : n - c * i - r * i;
    }
  };
}
function fh(e, t, n) {
  var r = [lh, ch, uh, dh].concat(e._t, [sh]);
  return {
    /**
     * Piplines translate value with registered transformers.
     *
     * @param  {Number} translate
     * @return {Number}
     */
    mutate: function(o) {
      for (var i = 0; i < r.length; i++) {
        var c = r[i];
        jo(c) && jo(c().modify) ? o = c(e, t, n).modify(o) : Yt("Transformer should be a function that returns an object with `modify()` method");
      }
      return o;
    }
  };
}
function ph(e, t, n) {
  var r = {
    /**
     * Sets value of translate on HTML element.
     *
     * @param {Number} value
     * @return {Void}
     */
    set: function(o) {
      var i = fh(e, t).mutate(o), c = "translate3d(".concat(-1 * i, "px, 0px, 0px)");
      t.Html.wrapper.style.mozTransform = c, t.Html.wrapper.style.webkitTransform = c, t.Html.wrapper.style.transform = c;
    },
    /**
     * Removes value of translate from HTML element.
     *
     * @return {Void}
     */
    remove: function() {
      t.Html.wrapper.style.transform = "";
    },
    /**
     * @return {number}
     */
    getStartIndex: function() {
      var o = t.Sizes.length, i = e.index, c = e.settings.perView;
      return t.Run.isOffset(">") || t.Run.isOffset("|>") ? o + (i - c) : (i + c) % o;
    },
    /**
     * @return {number}
     */
    getTravelDistance: function() {
      var o = t.Sizes.slideWidth * e.settings.perView;
      return t.Run.isOffset(">") || t.Run.isOffset("|>") ? o * -1 : o;
    }
  };
  return n.on("move", function(o) {
    if (!e.isType("carousel") || !t.Run.isOffset())
      return r.set(o.movement);
    t.Transition.after(function() {
      n.emit("translate.jump"), r.set(t.Sizes.slideWidth * e.index);
    });
    var i = t.Sizes.slideWidth * t.Translate.getStartIndex();
    return r.set(i - t.Translate.getTravelDistance());
  }), n.on("destroy", function() {
    r.remove();
  }), r;
}
function mh(e, t, n) {
  var r = !1, o = {
    /**
     * Composes string of the CSS transition.
     *
     * @param {String} property
     * @return {String}
     */
    compose: function(i) {
      var c = e.settings;
      return r ? "".concat(i, " 0ms ").concat(c.animationTimingFunc) : "".concat(i, " ").concat(this.duration, "ms ").concat(c.animationTimingFunc);
    },
    /**
     * Sets value of transition on HTML element.
     *
     * @param {String=} property
     * @return {Void}
     */
    set: function() {
      var i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "transform";
      t.Html.wrapper.style.transition = this.compose(i);
    },
    /**
     * Removes value of transition from HTML element.
     *
     * @return {Void}
     */
    remove: function() {
      t.Html.wrapper.style.transition = "";
    },
    /**
     * Runs callback after animation.
     *
     * @param  {Function} callback
     * @return {Void}
     */
    after: function(i) {
      setTimeout(function() {
        i();
      }, this.duration);
    },
    /**
     * Enable transition.
     *
     * @return {Void}
     */
    enable: function() {
      r = !1, this.set();
    },
    /**
     * Disable transition.
     *
     * @return {Void}
     */
    disable: function() {
      r = !0, this.set();
    }
  };
  return we(o, "duration", {
    /**
     * Gets duration of the transition based
     * on currently running animation type.
     *
     * @return {Number}
     */
    get: function() {
      var i = e.settings;
      return e.isType("slider") && t.Run.offset ? i.rewindDuration : i.animationDuration;
    }
  }), n.on("move", function() {
    o.set();
  }), n.on(["build.before", "resize", "translate.jump"], function() {
    o.disable();
  }), n.on("run", function() {
    o.enable();
  }), n.on("destroy", function() {
    o.remove();
  }), o;
}
var ou = !1;
try {
  var sl = Object.defineProperty({}, "passive", {
    get: function() {
      ou = !0;
    }
  });
  window.addEventListener("testPassive", null, sl), window.removeEventListener("testPassive", null, sl);
} catch {
}
var Ra = ou, uo = ["touchstart", "mousedown"], ll = ["touchmove", "mousemove"], cl = ["touchend", "touchcancel", "mouseup", "mouseleave"], ul = ["mousedown", "mousemove", "mouseup", "mouseleave"];
function hh(e, t, n) {
  var r = new tn(), o = 0, i = 0, c = 0, d = !1, u = Ra ? {
    passive: !0
  } : !1, p = {
    /**
     * Initializes swipe bindings.
     *
     * @return {Void}
     */
    mount: function() {
      this.bindSwipeStart();
    },
    /**
     * Handler for `swipestart` event. Calculates entry points of the user's tap.
     *
     * @param {Object} event
     * @return {Void}
     */
    start: function(m) {
      if (!d && !e.disabled) {
        this.disable();
        var h = this.touches(m);
        o = null, i = Ze(h.pageX), c = Ze(h.pageY), this.bindSwipeMove(), this.bindSwipeEnd(), n.emit("swipe.start");
      }
    },
    /**
     * Handler for `swipemove` event. Calculates user's tap angle and distance.
     *
     * @param {Object} event
     */
    move: function(m) {
      if (!e.disabled) {
        var h = e.settings, x = h.touchAngle, _ = h.touchRatio, v = h.classes, k = this.touches(m), A = Ze(k.pageX) - i, T = Ze(k.pageY) - c, w = Math.abs(A << 2), j = Math.abs(T << 2), L = Math.sqrt(w + j), R = Math.sqrt(j);
        if (o = Math.asin(R / L), o * 180 / Math.PI < x)
          m.stopPropagation(), t.Move.make(A * Bm(_)), t.Html.root.classList.add(v.dragging), n.emit("swipe.move");
        else
          return !1;
      }
    },
    /**
     * Handler for `swipeend` event. Finitializes user's tap and decides about glide move.
     *
     * @param {Object} event
     * @return {Void}
     */
    end: function(m) {
      if (!e.disabled) {
        var h = e.settings, x = h.perSwipe, _ = h.touchAngle, v = h.classes, k = this.touches(m), A = this.threshold(m), T = k.pageX - i, w = o * 180 / Math.PI;
        this.enable(), T > A && w < _ ? t.Run.make(t.Direction.resolve("".concat(x, "<"))) : T < -A && w < _ ? t.Run.make(t.Direction.resolve("".concat(x, ">"))) : t.Move.make(), t.Html.root.classList.remove(v.dragging), this.unbindSwipeMove(), this.unbindSwipeEnd(), n.emit("swipe.end");
      }
    },
    /**
     * Binds swipe's starting event.
     *
     * @return {Void}
     */
    bindSwipeStart: function() {
      var m = this, h = e.settings, x = h.swipeThreshold, _ = h.dragThreshold;
      x && r.on(uo[0], t.Html.wrapper, function(v) {
        m.start(v);
      }, u), _ && r.on(uo[1], t.Html.wrapper, function(v) {
        m.start(v);
      }, u);
    },
    /**
     * Unbinds swipe's starting event.
     *
     * @return {Void}
     */
    unbindSwipeStart: function() {
      r.off(uo[0], t.Html.wrapper, u), r.off(uo[1], t.Html.wrapper, u);
    },
    /**
     * Binds swipe's moving event.
     *
     * @return {Void}
     */
    bindSwipeMove: function() {
      var m = this;
      r.on(ll, t.Html.wrapper, Yo(function(h) {
        m.move(h);
      }, e.settings.throttle), u);
    },
    /**
     * Unbinds swipe's moving event.
     *
     * @return {Void}
     */
    unbindSwipeMove: function() {
      r.off(ll, t.Html.wrapper, u);
    },
    /**
     * Binds swipe's ending event.
     *
     * @return {Void}
     */
    bindSwipeEnd: function() {
      var m = this;
      r.on(cl, t.Html.wrapper, function(h) {
        m.end(h);
      });
    },
    /**
     * Unbinds swipe's ending event.
     *
     * @return {Void}
     */
    unbindSwipeEnd: function() {
      r.off(cl, t.Html.wrapper);
    },
    /**
     * Normalizes event touches points accorting to different types.
     *
     * @param {Object} event
     */
    touches: function(m) {
      return ul.indexOf(m.type) > -1 ? m : m.touches[0] || m.changedTouches[0];
    },
    /**
     * Gets value of minimum swipe distance settings based on event type.
     *
     * @return {Number}
     */
    threshold: function(m) {
      var h = e.settings;
      return ul.indexOf(m.type) > -1 ? h.dragThreshold : h.swipeThreshold;
    },
    /**
     * Enables swipe event.
     *
     * @return {self}
     */
    enable: function() {
      return d = !1, t.Transition.enable(), this;
    },
    /**
     * Disables swipe event.
     *
     * @return {self}
     */
    disable: function() {
      return d = !0, t.Transition.disable(), this;
    }
  };
  return n.on("build.after", function() {
    t.Html.root.classList.add(e.settings.classes.swipeable);
  }), n.on("destroy", function() {
    p.unbindSwipeStart(), p.unbindSwipeMove(), p.unbindSwipeEnd(), r.destroy();
  }), p;
}
function gh(e, t, n) {
  var r = new tn(), o = {
    /**
     * Binds listener to glide wrapper.
     *
     * @return {Void}
     */
    mount: function() {
      this.bind();
    },
    /**
     * Binds `dragstart` event on wrapper to prevent dragging images.
     *
     * @return {Void}
     */
    bind: function() {
      r.on("dragstart", t.Html.wrapper, this.dragstart);
    },
    /**
     * Unbinds `dragstart` event on wrapper.
     *
     * @return {Void}
     */
    unbind: function() {
      r.off("dragstart", t.Html.wrapper);
    },
    /**
     * Event handler. Prevents dragging.
     *
     * @return {Void}
     */
    dragstart: function(i) {
      i.preventDefault();
    }
  };
  return n.on("destroy", function() {
    o.unbind(), r.destroy();
  }), o;
}
function yh(e, t, n) {
  var r = new tn(), o = !1, i = !1, c = {
    /**
     * Setups a initial state of anchors component.
     *
     * @returns {Void}
     */
    mount: function() {
      this._a = t.Html.wrapper.querySelectorAll("a"), this.bind();
    },
    /**
     * Binds events to anchors inside a track.
     *
     * @return {Void}
     */
    bind: function() {
      r.on("click", t.Html.wrapper, this.click);
    },
    /**
     * Unbinds events attached to anchors inside a track.
     *
     * @return {Void}
     */
    unbind: function() {
      r.off("click", t.Html.wrapper);
    },
    /**
     * Handler for click event. Prevents clicks when glide is in `prevent` status.
     *
     * @param  {Object} event
     * @return {Void}
     */
    click: function(d) {
      i && (d.stopPropagation(), d.preventDefault());
    },
    /**
     * Detaches anchors click event inside glide.
     *
     * @return {self}
     */
    detach: function() {
      if (i = !0, !o) {
        for (var d = 0; d < this.items.length; d++)
          this.items[d].draggable = !1;
        o = !0;
      }
      return this;
    },
    /**
     * Attaches anchors click events inside glide.
     *
     * @return {self}
     */
    attach: function() {
      if (i = !1, o) {
        for (var d = 0; d < this.items.length; d++)
          this.items[d].draggable = !0;
        o = !1;
      }
      return this;
    }
  };
  return we(c, "items", {
    /**
     * Gets collection of the arrows HTML elements.
     *
     * @return {HTMLElement[]}
     */
    get: function() {
      return c._a;
    }
  }), n.on("swipe.move", function() {
    c.detach();
  }), n.on("swipe.end", function() {
    t.Transition.after(function() {
      c.attach();
    });
  }), n.on("destroy", function() {
    c.attach(), c.unbind(), r.destroy();
  }), c;
}
var bh = '[data-glide-el="controls[nav]"]', Ja = '[data-glide-el^="controls"]', wh = "".concat(Ja, ' [data-glide-dir*="<"]'), vh = "".concat(Ja, ' [data-glide-dir*=">"]');
function xh(e, t, n) {
  var r = new tn(), o = Ra ? {
    passive: !0
  } : !1, i = {
    /**
     * Inits arrows. Binds events listeners
     * to the arrows HTML elements.
     *
     * @return {Void}
     */
    mount: function() {
      this._n = t.Html.root.querySelectorAll(bh), this._c = t.Html.root.querySelectorAll(Ja), this._arrowControls = {
        previous: t.Html.root.querySelectorAll(wh),
        next: t.Html.root.querySelectorAll(vh)
      }, this.addBindings();
    },
    /**
     * Sets active class to current slide.
     *
     * @return {Void}
     */
    setActive: function() {
      for (var c = 0; c < this._n.length; c++)
        this.addClass(this._n[c].children);
    },
    /**
     * Removes active class to current slide.
     *
     * @return {Void}
     */
    removeActive: function() {
      for (var c = 0; c < this._n.length; c++)
        this.removeClass(this._n[c].children);
    },
    /**
     * Toggles active class on items inside navigation.
     *
     * @param  {HTMLElement} controls
     * @return {Void}
     */
    addClass: function(c) {
      var d = e.settings, u = c[e.index];
      u && (u.classList.add(d.classes.nav.active), ru(u).forEach(function(p) {
        p.classList.remove(d.classes.nav.active);
      }));
    },
    /**
     * Removes active class from active control.
     *
     * @param  {HTMLElement} controls
     * @return {Void}
     */
    removeClass: function(c) {
      var d = c[e.index];
      d == null || d.classList.remove(e.settings.classes.nav.active);
    },
    /**
     * Calculates, removes or adds `Glide.settings.classes.disabledArrow` class on the control arrows
     */
    setArrowState: function() {
      if (!e.settings.rewind) {
        var c = i._arrowControls.next, d = i._arrowControls.previous;
        this.resetArrowState(c, d), e.index === 0 && this.disableArrow(d), e.index === t.Run.length && this.disableArrow(c);
      }
    },
    /**
     * Removes `Glide.settings.classes.disabledArrow` from given NodeList elements
     *
     * @param {NodeList[]} lists
     */
    resetArrowState: function() {
      for (var c = e.settings, d = arguments.length, u = new Array(d), p = 0; p < d; p++)
        u[p] = arguments[p];
      u.forEach(function(m) {
        Na(m).forEach(function(h) {
          h.classList.remove(c.classes.arrow.disabled);
        });
      });
    },
    /**
     * Adds `Glide.settings.classes.disabledArrow` to given NodeList elements
     *
     * @param {NodeList[]} lists
     */
    disableArrow: function() {
      for (var c = e.settings, d = arguments.length, u = new Array(d), p = 0; p < d; p++)
        u[p] = arguments[p];
      u.forEach(function(m) {
        Na(m).forEach(function(h) {
          h.classList.add(c.classes.arrow.disabled);
        });
      });
    },
    /**
     * Adds handles to the each group of controls.
     *
     * @return {Void}
     */
    addBindings: function() {
      for (var c = 0; c < this._c.length; c++)
        this.bind(this._c[c].children);
    },
    /**
     * Removes handles from the each group of controls.
     *
     * @return {Void}
     */
    removeBindings: function() {
      for (var c = 0; c < this._c.length; c++)
        this.unbind(this._c[c].children);
    },
    /**
     * Binds events to arrows HTML elements.
     *
     * @param {HTMLCollection} elements
     * @return {Void}
     */
    bind: function(c) {
      for (var d = 0; d < c.length; d++)
        r.on("click", c[d], this.click), r.on("touchstart", c[d], this.click, o);
    },
    /**
     * Unbinds events binded to the arrows HTML elements.
     *
     * @param {HTMLCollection} elements
     * @return {Void}
     */
    unbind: function(c) {
      for (var d = 0; d < c.length; d++)
        r.off(["click", "touchstart"], c[d]);
    },
    /**
     * Handles `click` event on the arrows HTML elements.
     * Moves slider in direction given via the
     * `data-glide-dir` attribute.
     *
     * @param {Object} event
     * @return {void}
     */
    click: function(c) {
      !Ra && c.type === "touchstart" && c.preventDefault();
      var d = c.currentTarget.getAttribute("data-glide-dir");
      t.Run.make(t.Direction.resolve(d));
    }
  };
  return we(i, "items", {
    /**
     * Gets collection of the controls HTML elements.
     *
     * @return {HTMLElement[]}
     */
    get: function() {
      return i._c;
    }
  }), n.on(["mount.after", "move.after"], function() {
    i.setActive();
  }), n.on(["mount.after", "run"], function() {
    i.setArrowState();
  }), n.on("destroy", function() {
    i.removeBindings(), i.removeActive(), r.destroy();
  }), i;
}
function kh(e, t, n) {
  var r = new tn(), o = {
    /**
     * Binds keyboard events on component mount.
     *
     * @return {Void}
     */
    mount: function() {
      e.settings.keyboard && this.bind();
    },
    /**
     * Adds keyboard press events.
     *
     * @return {Void}
     */
    bind: function() {
      r.on("keyup", document, this.press);
    },
    /**
     * Removes keyboard press events.
     *
     * @return {Void}
     */
    unbind: function() {
      r.off("keyup", document);
    },
    /**
     * Handles keyboard's arrows press and moving glide foward and backward.
     *
     * @param  {Object} event
     * @return {Void}
     */
    press: function(i) {
      var c = e.settings.perSwipe, d = {
        ArrowRight: ">",
        ArrowLeft: "<"
      };
      ["ArrowRight", "ArrowLeft"].includes(i.code) && t.Run.make(t.Direction.resolve("".concat(c).concat(d[i.code])));
    }
  };
  return n.on(["destroy", "update"], function() {
    o.unbind();
  }), n.on("update", function() {
    o.mount();
  }), n.on("destroy", function() {
    r.destroy();
  }), o;
}
function Sh(e, t, n) {
  var r = new tn(), o = {
    /**
     * Initializes autoplaying and events.
     *
     * @return {Void}
     */
    mount: function() {
      this.enable(), this.start(), e.settings.hoverpause && this.bind();
    },
    /**
     * Enables autoplaying
     *
     * @returns {Void}
     */
    enable: function() {
      this._e = !0;
    },
    /**
     * Disables autoplaying.
     *
     * @returns {Void}
     */
    disable: function() {
      this._e = !1;
    },
    /**
     * Starts autoplaying in configured interval.
     *
     * @param {Boolean|Number} force Run autoplaying with passed interval regardless of `autoplay` settings
     * @return {Void}
     */
    start: function() {
      var i = this;
      this._e && (this.enable(), e.settings.autoplay && nu(this._i) && (this._i = setInterval(function() {
        i.stop(), t.Run.make(">"), i.start(), n.emit("autoplay");
      }, this.time)));
    },
    /**
     * Stops autorunning of the glide.
     *
     * @return {Void}
     */
    stop: function() {
      this._i = clearInterval(this._i);
    },
    /**
     * Stops autoplaying while mouse is over glide's area.
     *
     * @return {Void}
     */
    bind: function() {
      var i = this;
      r.on("mouseover", t.Html.root, function() {
        i._e && i.stop();
      }), r.on("mouseout", t.Html.root, function() {
        i._e && i.start();
      });
    },
    /**
     * Unbind mouseover events.
     *
     * @returns {Void}
     */
    unbind: function() {
      r.off(["mouseover", "mouseout"], t.Html.root);
    }
  };
  return we(o, "time", {
    /**
     * Gets time period value for the autoplay interval. Prioritizes
     * times in `data-glide-autoplay` attrubutes over options.
     *
     * @return {Number}
     */
    get: function() {
      var i = t.Html.slides[e.index].getAttribute("data-glide-autoplay");
      return Ze(i || e.settings.autoplay);
    }
  }), n.on(["destroy", "update"], function() {
    o.unbind();
  }), n.on(["run.before", "swipe.start", "update"], function() {
    o.stop();
  }), n.on(["pause", "destroy"], function() {
    o.disable(), o.stop();
  }), n.on(["run.after", "swipe.end"], function() {
    o.start();
  }), n.on(["play"], function() {
    o.enable(), o.start();
  }), n.on("update", function() {
    o.mount();
  }), n.on("destroy", function() {
    r.destroy();
  }), o;
}
function dl(e) {
  return Jn(e) ? qm(e) : (Yt("Breakpoints option must be an object"), {});
}
function _h(e, t, n) {
  var r = new tn(), o = e.settings, i = dl(o.breakpoints), c = Object.assign({}, o), d = {
    /**
     * Matches settings for currectly matching media breakpoint.
     *
     * @param {Object} points
     * @returns {Object}
     */
    match: function(u) {
      if (typeof window.matchMedia < "u") {
        for (var p in u)
          if (u.hasOwnProperty(p) && window.matchMedia("(max-width: ".concat(p, "px)")).matches)
            return u[p];
      }
      return c;
    }
  };
  return Object.assign(o, d.match(i)), r.on("resize", window, Yo(function() {
    e.settings = Ea(o, d.match(i));
  }, e.settings.throttle)), n.on("update", function() {
    i = dl(i), c = Object.assign({}, o);
  }), n.on("destroy", function() {
    r.off("resize", window);
  }), d;
}
var Th = {
  // Required
  Html: Zm,
  Translate: ph,
  Transition: mh,
  Direction: ah,
  Peek: Jm,
  Sizes: eh,
  Gaps: Km,
  Move: Qm,
  Clones: nh,
  Resize: rh,
  Build: th,
  Run: Ym,
  // Optional
  Swipe: hh,
  Images: gh,
  Anchors: yh,
  Controls: xh,
  Keyboard: kh,
  Autoplay: Sh,
  Breakpoints: _h
}, Ah = /* @__PURE__ */ (function(e) {
  Pm(n, e);
  var t = Fm(n);
  function n() {
    return Vo(this, n), t.apply(this, arguments);
  }
  return Go(n, [{
    key: "mount",
    value: function() {
      var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      return _o(Zn(n.prototype), "mount", this).call(this, Object.assign({}, Th, r));
    }
  }]), n;
})(Gm);
function Oh(e) {
  let t, n, r;
  switch (e) {
    case 3:
      t = 1, n = 2, r = 3;
      break;
    case 2:
      t = 1, n = 2, r = 2;
      break;
    case 1:
    default:
      t = 1, n = 1, r = 1;
  }
  return {
    perViewSm: t,
    perViewMd: n,
    perViewLg: r
  };
}
function Ch(e = 1, t, n = !0, r) {
  const { perViewSm: o, perViewMd: i, perViewLg: c } = Oh(e), d = n ? 24 : 0, u = n ? { before: 48, after: 48 } : 0, p = n ? { before: 124, after: 124 } : 0;
  return {
    type: "slider",
    // No wrap-around.
    focusAt: 0,
    bound: !0,
    // Only if type slider with focusAt 0
    rewind: !1,
    // Only if type slider
    gap: d,
    // Space between slides... may be impacted by viewport size.
    // `keyboard` Left/Right arrow key support for slides - true is default.
    // Is not fully Accessible, on keydown allcarousels move simultaneously
    // A custome keyboard handler is implemented
    keyboard: !1,
    startAt: 0,
    swipeThreshold: 80,
    // Distance required for swipe to change slide.
    dragThreshold: r ? 120 : !1,
    // Distance for mouse drag to change slide.
    perTouch: 1,
    // Number of slides that can be moved per each swipe/drag.
    perView: c,
    // Can be overwritten at breakpoints
    peek: p,
    // Can be overwritten at breakpoints
    // if isFullWidth = true, then we have only 1 image per view which takes the full width.
    // no need for breakpoints
    breakpoints: t ? null : {
      576: {
        // BS4 sm
        perView: o,
        peek: u
      },
      768: {
        // BS4 md
        perView: i,
        peek: u
      },
      992: {
        // BS4 lg
        perView: c,
        peek: u
      },
      1260: {
        // BS4 xl
        perView: c,
        peek: u
      },
      1400: {
        perView: c,
        peek: p
      },
      1920: {
        perView: c,
        peek: p
      }
    }
  };
}
function Eh(e, t, n) {
  const r = e.querySelector(".glide__arrow--prev"), o = e.querySelector(".glide__arrow--next"), i = e.querySelector(".glide__track"), c = e.querySelector(
    ".image-navigator-images"
  );
  if (!(r || o)) return;
  const d = ["slider-start", "slider-mid", "slider-end"], u = "glide__arrow--disabled";
  i == null || i.classList.remove(...d), c == null || c.classList.remove(...d), t === 0 ? (i == null || i.classList.add("slider-start"), c == null || c.classList.add("slider-start"), r == null || r.classList.add(u), r == null || r.setAttribute("aria-disabled", "true"), o == null || o.classList.remove(u), o == null || o.setAttribute("aria-disabled", "false")) : t >= n - 1 ? (i == null || i.classList.add("slider-end"), c == null || c.classList.add("slider-end"), r == null || r.classList.remove(u), r == null || r.setAttribute("aria-disabled", "false"), o == null || o.classList.add(u), o == null || o.setAttribute("aria-disabled", "true")) : (i == null || i.classList.add("slider-mid"), c == null || c.classList.add("slider-mid"), r == null || r.classList.remove(u), o == null || o.classList.remove(u), r == null || r.setAttribute("aria-disabled", "false"), o == null || o.setAttribute("aria-disabled", "false"));
}
function Nh(e, t, n) {
  const r = e.querySelectorAll(".glide__slide"), o = t, i = Math.min(
    r.length - 1,
    t + n - 1
  );
  r.forEach((c, d) => {
    d < o || d > i ? (c.setAttribute("aria-hidden", "true"), c.setAttribute("tabindex", "-1"), c.setAttribute("inert", "")) : (c.setAttribute("aria-hidden", "false"), c.removeAttribute("tabindex"), c.removeAttribute("inert"));
  });
}
function Rh({
  instanceName: e,
  perView: t,
  buttonCount: n,
  isFullWidth: r = !1,
  onItemClick: o,
  hasPeek: i = !0,
  isDraggable: c
}) {
  const d = Ch(t, r, i, c), u = new Ah(`#${e}`, d);
  let p = document.querySelector(`#${e}`);
  return p.addEventListener("keyup", (m) => {
    const h = m;
    h.keyCode === 39 ? u.go(">") : h.keyCode === 37 ? u.go("<") : h.keyCode === 13 && u.go(document.activeElement.dataset.glideDir);
  }), u.on("build.before", () => {
    p = document.querySelector(`#${e}`), p && p.classList.add("slider-start");
  }), u.on("move", () => {
    if (p = document.querySelector(`#${e}`), !p) return;
    const m = u.index;
    Nh(p, m, t);
    const h = p.querySelector(".navigation-slider"), x = p.querySelector(".image-navigator-images");
    if (h && x) {
      const _ = h.querySelectorAll(
        ".bullet-image-container"
      ), v = h.clientWidth, k = 82, A = _[m], T = x.getBoundingClientRect().x, w = h.getBoundingClientRect().x - T, j = A.getBoundingClientRect().x - T, L = A.getBoundingClientRect().x + A.getBoundingClientRect().width - T;
      if (m === 0 || j <= 0 + k)
        h.style.left = `${w - j + k}px`;
      else if (L >= v - k) {
        const R = L - v;
        h.style.left = `${w - R - k}px`;
      }
    }
    Eh(p, m, n), p.setAttribute("data-current-index", m), o && o(m);
  }), u.mount(), u;
}
function Lh(e, t) {
  let n;
  const r = Math.max(
    document.documentElement.clientWidth || 0,
    window.innerWidth || 0
  );
  return n = e, r >= 992 && (t >= 2 && (n = e - 1), t >= 3 && (n = e - 2)), n;
}
const iu = ({
  perView: e = 1,
  width: t = "",
  maxWidth: n = "",
  // @ts-ignore
  carouselItems: r,
  cssClass: o = "",
  CustomNavComponent: i = void 0,
  role: c = "",
  ariaLabelledBy: d = "",
  isFullWidth: u = !1,
  removeSideBackground: p = !1,
  hasNavButtons: m = !0,
  hasPositionIndicators: h = !0,
  imageAutoSize: x = !0,
  onItemClick: _ = () => null,
  hasPeek: v = !0,
  isDraggable: k = !0,
  hasShadow: A = !0,
  bgColor: T = ""
}) => {
  const w = `glide-${Math.ceil(Math.random() * 1e4)}`, j = Lh(r.length, e);
  return Ot(() => {
    Rh({
      instanceName: w,
      perView: e,
      buttonCount: j,
      isFullWidth: u,
      onItemClick: _,
      hasPeek: v,
      isDraggable: k
    });
  }, [
    w,
    e,
    j,
    u,
    _,
    v,
    k
  ]), /* @__PURE__ */ b.jsxs(
    "div",
    {
      role: c,
      "aria-labelledby": d,
      className: `glide ${o} ${T}`,
      id: w,
      style: { width: t, maxWidth: n },
      "data-remove-side-background": p,
      "data-image-auto-size": x,
      "data-has-shadow": A,
      children: [
        /* @__PURE__ */ b.jsx("div", { className: "glide__track", "data-glide-el": "track", children: /* @__PURE__ */ b.jsx(tu, { carouselItems: r }) }),
        i ? (
          // @ts-ignore
          /* @__PURE__ */ b.jsx(i, { instanceName: w })
        ) : /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
          h && /* @__PURE__ */ b.jsx(Xc, { buttonCount: j }),
          m && /* @__PURE__ */ b.jsx(eu, {})
        ] })
      ]
    }
  );
};
iu.propTypes = {
  perView: l.number,
  width: l.string,
  maxWidth: l.string,
  carouselItems: l.arrayOf(l.object).isRequired,
  cssClass: l.string,
  CustomNavComponent: l.func,
  role: l.string,
  ariaLabelledBy: l.string,
  onItemClick: l.func,
  isFullWidth: l.bool,
  removeSideBackground: l.bool,
  hasNavButtons: l.bool,
  hasPositionIndicators: l.bool,
  imageAutoSize: l.bool,
  bgColor: l.string,
  hasPeek: l.bool,
  isDraggable: l.bool,
  hasShadow: l.bool
};
const Ih = ({
  id: e,
  imageSource: t,
  imageAltText: n,
  title: r,
  content: o,
  eventLocation: i,
  eventTime: c,
  buttons: d,
  linkLabel: u,
  linkUrl: p,
  tags: m
}, h, x, _) => {
  var v, k;
  return {
    // @ts-ignore
    id: e,
    item: /* @__PURE__ */ b.jsx(
      qt,
      {
        type: h,
        horizontal: x,
        image: t,
        imageAltText: n,
        title: r,
        body: o,
        eventFormat: _,
        eventLocation: i,
        eventTime: c,
        buttons: d,
        linkLabel: u,
        linkUrl: p || ((v = d == null ? void 0 : d[0]) == null ? void 0 : v.href),
        tags: m,
        cardLink: p || ((k = d == null ? void 0 : d[0]) == null ? void 0 : k.href)
      }
    )
  };
}, au = ({
  perView: e = 0,
  cardItems: t = [],
  cardType: n = "default",
  cardEventFormat: r = "stack",
  cardHorizontal: o = !1,
  width: i = void 0,
  maxWidth: c = void 0,
  imageAutoSize: d = !0,
  bgColor: u = ""
}) => {
  const p = parseInt(`${e}`, 10), [m, h] = Vt(p), x = 1024, _ = 768;
  Ot(() => {
    const A = () => {
      const T = window.innerWidth;
      let w;
      switch (p) {
        case 3:
          T > x ? w = 3 : T > _ ? w = 2 : w = 1;
          break;
        case 2:
          w = T < _ ? 1 : 2;
          break;
        default:
          w = 1;
          break;
      }
      h(w);
    };
    return A(), window.addEventListener("resize", A), () => window.removeEventListener("resize", A);
  }, [p]);
  const v = t.map(
    (A) => Ih(A, n, o, r)
  ), k = t.length > m;
  return /* @__PURE__ */ b.jsx(
    iu,
    {
      perView: +m,
      maxWidth: c,
      width: i,
      carouselItems: v,
      cssClass: "aligned-carousel",
      imageAutoSize: d,
      removeSideBackground: t.length <= m,
      hasPositionIndicators: k,
      hasNavButtons: k,
      isDraggable: k,
      hasShadow: !0,
      bgColor: u,
      CustomNavComponent: void 0,
      role: void 0,
      ariaLabelledBy: void 0,
      isFullWidth: void 0
    }
  );
};
au.propTypes = {
  perView: l.string.isRequired,
  cardItems: l.arrayOf(
    l.shape({
      title: l.string.isRequired,
      content: l.string,
      eventLocation: l.string,
      eventTime: l.string,
      image: l.string,
      imageAltText: l.string,
      buttons: qt.propTypes.buttons,
      linkLabel: l.string,
      linkUrl: l.string,
      tags: qt.propTypes.tags
    })
  ).isRequired,
  cardType: qt.propTypes.type,
  cardEventFormat: qt.propTypes.eventFormat,
  cardHorizontal: qt.propTypes.horizontal,
  width: l.string,
  maxWidth: l.string,
  imageAutoSize: l.bool,
  bgColor: l.string
};
l.number.isRequired, l.arrayOf(l.object).isRequired, l.string, l.string, l.bool, l.string;
const Do = {
  imageItems: l.arrayOf(
    l.shape({
      id: l.number,
      imageSource: l.string,
      thumbnailSource: l.string,
      imageAltText: l.string,
      content: l.oneOfType([l.string, l.element])
    })
  ),
  hasContent: l.bool
};
l.string, Do.imageItems, Do.hasContent;
Do.imageItems.isRequired, Do.hasContent, l.string, l.string, l.bool;
l.arrayOf(
  l.shape({
    title: l.string,
    content: l.string,
    cite: l.shape({
      name: l.string,
      description: l.string
    })
  })
).isRequired, l.shape({
  containerCssClass: l.arrayOf(l.string),
  titleCssClass: l.arrayOf(l.string),
  contentCssClass: l.arrayOf(l.string)
}), l.string, l.string, l.bool, l.bool, l.bool;
(function() {
  var e = `@charset "UTF-8";.glide{position:relative;width:100%;box-sizing:border-box}.glide *{box-sizing:inherit}.glide__track{overflow:hidden}.glide__slides{position:relative;width:100%;list-style:none;backface-visibility:hidden;transform-style:preserve-3d;touch-action:pan-Y;overflow:hidden;margin:0;padding:0;white-space:nowrap;display:flex;flex-wrap:nowrap;will-change:transform}.glide__slides--dragging{-webkit-user-select:none;user-select:none}.glide__slide{width:100%;height:100%;flex-shrink:0;white-space:normal;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}.glide__slide a{-webkit-user-select:none;user-select:none;-webkit-user-drag:none;-moz-user-select:none;-ms-user-select:none}.glide__arrows,.glide__bullets{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}.glide--rtl{direction:rtl}@media only screen and (min-width:1260px){.container .aligned-carousel{margin-left:-124px!important}}.glide{display:flex;flex-direction:column;gap:32px;position:relative}[data-image-auto-size=true] .glide__slides .glide__slide{height:auto;position:relative;display:inline-flex;justify-content:center}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img{display:flex;width:100%;max-width:100%}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img img{flex-grow:1;object-fit:cover}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img img.uds-img{max-width:100%}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img figure.uds-figure{display:flex;justify-content:space-between;flex-direction:column}.glide .glide__track{position:relative}.glide .glide__track .glide__slides{margin-bottom:0;touch-action:auto}.glide .glide__track .glide__slides .glide__slide .card{width:100%}@media only screen and (min-width:576px){.glide[data-has-shadow=true] .glide__track.slider-start:after{background:linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide[data-has-shadow=true] .glide__track.slider-mid:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px),linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide[data-has-shadow=true] .glide__track.slider-end:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}}.glide__arrows{z-index:2;align-self:center}.glide__arrows .glide__arrow{color:#191919;width:4rem;height:4rem;margin:0 .5rem;background-color:#e8e8e8;border:1px solid #d0d0d0;border-radius:50%;font-size:1.3rem;text-shadow:0 .25em .5em rgba(0,0,0,.1);opacity:1;cursor:pointer;transition:opacity .15s ease,border .3s ease-in-out;line-height:1}.glide__arrows .glide__arrow.glide__arrow--disabled{color:#e8e8e8;background-color:#fafafa;border:1px solid #e8e8e8;opacity:1}.glide__arrows .glide__arrow:focus{outline:none}.glide__arrows .glide__arrow:hover{border-color:#fff}.glide__arrows .glide__arrow--left{left:2em}.glide__arrows .glide__arrow--right{right:2em}.glide__arrows .glide__arrow--disabled{opacity:.33}.glide__bullets{z-index:2;list-style:none;max-width:100%;display:flex;justify-content:center}.glide__bullet{transition:all .3s ease-in-out;background-color:#d0d0d0;width:1rem;height:1rem;padding:0;border-radius:50%;border:2px solid transparent;cursor:pointer;line-height:0;margin:.375rem}.glide__bullet:focus{outline:none}.glide__bullet:hover{border:1px solid #d0d0d0;background-color:#191919}.glide__bullet--active{background-color:#191919}.glide.gray-dark-bg .glide__bullet:focus{background-color:#ffc627}.glide.gray-dark-bg .glide__bullet:hover{border:1px solid #ffc627;background-color:#333}.glide.gray-dark-bg .glide__bullet--active{background-color:#ffc627}.glide.aligned-carousel{width:1448px;margin:auto}.glide.image-gallery{gap:0;overflow:hidden}.glide.image-gallery .glide__track{border:1px solid #d0d0d0}.glide.image-gallery .glide__track:after{content:none}.glide.image-gallery .glide__track .glide__slides li.glide__slide{display:list-item}.glide.image-gallery .glide__track .glide__slides{margin-bottom:0;height:100%}.glide.image-gallery .glide__track .glide__slides .glide__slide>div.uds-img{height:100%}.glide.image-gallery .glide__track .glide__slides .glide__slide>div.uds-img img{object-fit:cover;border:none}.glide.image-gallery .image-gallery-action-area{border:1px solid #d0d0d0;border-top:0}.glide.image-gallery .image-gallery-action-area[data-has-content=true] .image-navigator{border-bottom:1px solid #d0d0d0}.glide.image-gallery .image-gallery-action-area[data-has-content=true] .uds-caption-text{padding:1rem 0;display:inline-block}.glide.image-gallery .image-gallery-action-area[data-has-content=true] .uds-caption-text>div{height:auto!important}.glide.image-gallery figcaption{padding:0 .75rem;font-size:.75rem}.glide.image-gallery figcaption h2{font-size:1.5rem;line-height:1.75rem;letter-spacing:-.0525rem}.glide.image-gallery .image-navigator{position:relative}.glide.image-gallery .image-navigator .image-navigator-images{min-height:64px;padding-top:1rem;padding-bottom:1rem;width:100%;margin:auto;overflow:hidden}.glide.image-gallery .image-navigator .image-navigator-images.slider-start:after{background:linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide.image-gallery .image-navigator .image-navigator-images.slider-mid:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px),linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide.image-gallery .image-navigator .image-navigator-images.slider-end:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider{position:relative;left:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets{position:relative}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container{position:relative;margin:0 .5rem;height:48px;border:0;padding:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container:first-child{margin-left:16rem}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container .bullet-image{flex-basis:auto;width:88px;height:100%;border-radius:0;border:0;z-index:2;object-fit:cover;margin:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container:focus{box-shadow:0 0 0 2px #fff,0 0 0 4px #191919!important}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .glide__bullet--active{background-color:transparent;border:5px solid #ffc627}.glide.image-gallery .image-navigator .glide__arrows{width:100%;display:flex;justify-content:space-between;align-items:center}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow{width:2.5rem;height:2.5rem;display:flex;align-items:center;justify-content:center;z-index:3;position:absolute;background-color:#fff}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow:hover{border-color:#d0d0d0}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow .arrow-icon{font-size:1rem}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow.glide__arrow--prev{left:0}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow.glide__arrow--next{right:0}@media only screen and (max-width:576px){.glide{gap:21px}.glide:not(.glide.image-gallery) .glide__bullets{display:none}.glide.image-gallery{width:100%;margin:auto!important}.glide.image-gallery .image-navigator .image-navigator-images .glide__arrows .glide__arrow{display:none}}@media only screen and (max-width:1260px){.glide.aligned-carousel{width:100%}}.glide--swipeable{cursor:grab;cursor:-moz-grab;cursor:-webkit-grab}.glide--dragging{cursor:grabbing;cursor:-moz-grabbing;cursor:-webkit-grabbing}.glide[data-remove-side-background=true]:after,.glide[data-remove-side-background=true]:before{content:none}.glide button:focus,.glide a:focus,.glide input:focus,.glide textarea:focus,.glide select:focus{outline:none!important;box-shadow:0 0 0 2px #fff,0 0 0 4px #191919!important}.glide.gray-dark-bg button:focus,.glide.gray-dark-bg a:focus,.glide.gray-dark-bg input:focus,.glide.gray-dark-bg textarea:focus,.glide.gray-dark-bg select:focus{box-shadow:0 0 0 3px #333,0 0 0 5px #ffc627!important}.glide.image-gallery,.glide.image-carousel{margin:auto}.glide.image-gallery[role=figure],.glide.image-gallery figure.uds-figure,.glide.image-carousel[role=figure],.glide.image-carousel figure.uds-figure{margin:0}.glide.image-gallery[role=figure] figcaption *,.glide.image-gallery[role=figure] .uds-caption-text,.glide.image-gallery figure.uds-figure figcaption *,.glide.image-gallery figure.uds-figure .uds-caption-text,.glide.image-carousel[role=figure] figcaption *,.glide.image-carousel[role=figure] .uds-caption-text,.glide.image-carousel figure.uds-figure figcaption *,.glide.image-carousel figure.uds-figure .uds-caption-text{color:#191919;max-width:100%}
`, t = document.createElement("style");
  t.type = "text/css", t.styleSheet ? t.styleSheet.cssText = e : t.appendChild(document.createTextNode(e)), document.head.appendChild(t);
})();
function fl(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function jh(e) {
  if (Array.isArray(e)) return e;
}
function Dh(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, o, i, c, d = [], u = !0, p = !1;
    try {
      if (i = (n = n.call(e)).next, t !== 0) for (; !(u = (r = i.call(n)).done) && (d.push(r.value), d.length !== t); u = !0) ;
    } catch (m) {
      p = !0, o = m;
    } finally {
      try {
        if (!u && n.return != null && (c = n.return(), Object(c) !== c)) return;
      } finally {
        if (p) throw o;
      }
    }
    return d;
  }
}
function Ph() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Mh(e, t) {
  return jh(e) || Dh(e, t) || zh(e, t) || Ph();
}
function zh(e, t) {
  if (e) {
    if (typeof e == "string") return fl(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fl(e, t) : void 0;
  }
}
const su = Object.entries, pl = Object.setPrototypeOf, $h = Object.isFrozen, lu = Object.getPrototypeOf, cu = Object.getOwnPropertyDescriptor;
let He = Object.freeze, Ke = Object.seal, qn = Object.create, uu = typeof Reflect < "u" && Reflect, La = uu.apply, Ia = uu.construct;
He || (He = function(t) {
  return t;
});
Ke || (Ke = function(t) {
  return t;
});
La || (La = function(t, n) {
  for (var r = arguments.length, o = new Array(r > 2 ? r - 2 : 0), i = 2; i < r; i++) o[i - 2] = arguments[i];
  return t.apply(n, o);
});
Ia || (Ia = function(t) {
  for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
  return new t(...r);
});
const Ut = xe(Array.prototype.forEach), Fh = xe(Array.prototype.lastIndexOf), ml = xe(Array.prototype.pop), zr = xe(Array.prototype.push), Uh = xe(Array.prototype.slice), Hh = xe(Array.prototype.splice), Yn = Array.isArray, Xi = du(Set), Zi = xe(Set.prototype.add), $r = xe(Set.prototype.has), An = xe(String.prototype.toLowerCase), Ji = xe(String.prototype.toString), hl = xe(String.prototype.match), Fr = xe(String.prototype.replace), gl = xe(String.prototype.indexOf), Bh = xe(String.prototype.trim), Wh = xe(Number.prototype.toString), qh = xe(Boolean.prototype.toString), yl = typeof BigInt > "u" ? null : xe(BigInt.prototype.toString), bl = typeof Symbol > "u" ? null : xe(Symbol.prototype.toString), rt = xe(Object.prototype.hasOwnProperty), Ur = xe(Object.prototype.toString), Ge = xe(RegExp.prototype.test), Ht = du(TypeError);
function xe(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
    return La(e, t, r);
  };
}
function du(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return Ia(e, n);
  };
}
function X(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : An;
  if (pl && pl(e, null), !Yn(t)) return e;
  let r = t.length;
  for (; r--; ) {
    let o = t[r];
    if (typeof o == "string") {
      const i = n(o);
      i !== o && ($h(t) || (t[r] = i), o = i);
    }
    e[o] = !0;
  }
  return e;
}
function Vh(e) {
  for (let t = 0; t < e.length; t++) rt(e, t) || (e[t] = null);
  return e;
}
function ft(e) {
  const t = qn(null);
  for (const r of su(e)) {
    var n = Mh(r, 2);
    const o = n[0], i = n[1];
    rt(e, o) && (Yn(i) ? t[o] = Vh(i) : i && typeof i == "object" && i.constructor === Object ? t[o] = ft(i) : t[o] = i);
  }
  return t;
}
function Gh(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return Wh(e);
    case "boolean":
      return qh(e);
    case "bigint":
      return yl ? yl(e) : "0";
    case "symbol":
      return bl ? bl(e) : "Symbol()";
    case "undefined":
      return Ur(e);
    case "function":
    case "object": {
      if (e === null) return Ur(e);
      const t = e, n = mt(t, "toString");
      if (typeof n == "function") {
        const r = n(t);
        return typeof r == "string" ? r : Ur(r);
      }
      return Ur(e);
    }
    default:
      return Ur(e);
  }
}
function mt(e, t) {
  for (; e !== null; ) {
    const r = cu(e, t);
    if (r) {
      if (r.get) return xe(r.get);
      if (typeof r.value == "function") return xe(r.value);
    }
    e = lu(e);
  }
  function n() {
    return null;
  }
  return n;
}
function Yh(e, t) {
  for (; e !== null; ) {
    const n = cu(e, t);
    if (n) return n.get ? xe(n.get) : null;
    e = lu(e);
  }
  return null;
}
function Kh(e) {
  try {
    return Ge(e, ""), !0;
  } catch {
    return !1;
  }
}
const wl = He([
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
]), Qi = He([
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
]), ea = He([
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
]), Xh = He([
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
]), ta = He([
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
]), Zh = He([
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
]), vl = He(["#text"]), xl = He([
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
]), na = He([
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
]), kl = He([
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
]), fo = He([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), Jh = Ke(/{{[\w\W]*|^[\w\W]*}}/g), Qh = Ke(/<%[\w\W]*|^[\w\W]*%>/g), eg = Ke(/\${[\w\W]*/g), tg = Ke(/^data-[\-\w.\u00B7-\uFFFF]+$/), ng = Ke(/^aria-[\-\w]+$/), Sl = Ke(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), rg = Ke(/^(?:\w+script|data):/i), og = Ke(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), ig = Ke(/^html$/i), ag = Ke(/^[a-z][.\w]*(-[.\w]+)+$/i), ra = Ke(/<[/\w!]/g), _l = Ke(/<[/\w]/g), sg = Ke(/<\/no(script|embed|frames)/i), Tl = Ke(/\/>/i), Le = {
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
}, lg = He(X({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), cg = function() {
  return typeof window > "u" ? null : window;
}, ug = function(t, n) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let r = null;
  const o = "data-tt-policy-suffix";
  n && n.hasAttribute(o) && (r = n.getAttribute(o));
  const i = "dompurify" + (r ? "#" + r : "");
  try {
    return t.createPolicy(i, {
      createHTML(c) {
        return c;
      },
      createScriptURL(c) {
        return c;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + i + " could not be created."), null;
  }
}, Al = function() {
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
}, Xt = function(t, n, r, o) {
  return rt(t, n) && Yn(t[n]) ? X(o.base ? ft(o.base) : {}, t[n], o.transform) : r;
}, oa = function(t, n, r) {
  const o = rt(t, n) ? t[n] : void 0;
  return o && typeof o == "object" ? ft(o) : r();
};
function fu() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : cg();
  const t = (s) => fu(s);
  if (t.version = "3.4.17", t.removed = [], !e || !e.document || e.document.nodeType !== Le.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const r = n, o = r.currentScript;
  e.DocumentFragment;
  const i = e.HTMLTemplateElement, c = e.Node, d = e.Element, u = e.NodeFilter;
  e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
  const p = e.DOMParser, m = e.trustedTypes, h = d.prototype, x = mt(h, "cloneNode"), _ = mt(h, "remove"), v = mt(h, "removeAttributeNode"), k = mt(h, "nextSibling"), A = mt(h, "childNodes"), T = mt(h, "parentNode"), w = mt(h, "shadowRoot"), j = mt(h, "attributes"), L = c && c.prototype ? mt(c.prototype, "nodeType") : null, R = c && c.prototype ? mt(c.prototype, "nodeName") : null, C = c && c.prototype ? mt(c.prototype, "ownerDocument") : null, S = function(a) {
    return L ? L(a) : a.nodeType;
  }, E = function(a) {
    return R ? R(a) : a.nodeName;
  }, V = Yh(h, "namespaceURI"), ne = function(a) {
    return V ? V(a) : a.namespaceURI;
  };
  if (typeof i == "function") {
    const s = n.createElement("template");
    s.content && s.content.ownerDocument && (n = s.content.ownerDocument);
  }
  let P, re = "", $, fe = !1, oe = 0;
  const Fe = function() {
    if (oe > 0) throw Ht('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, de = function(a) {
    Fe(), oe++;
    try {
      return P.createHTML(a);
    } finally {
      oe--;
    }
  }, yt = function(a) {
    Fe(), oe++;
    try {
      return P.createScriptURL(a);
    } finally {
      oe--;
    }
  }, Ae = function() {
    return fe || ($ = ug(m, o), fe = !0), $;
  }, W = n, Oe = W.implementation, G = W.createNodeIterator, Y = W.createDocumentFragment, U = W.getElementsByTagName, q = r.importNode;
  let I = Al();
  t.isSupported = typeof su == "function" && typeof T == "function" && Oe && Oe.createHTMLDocument !== void 0;
  const De = Jh, bt = Qh, ot = eg, Ce = tg, ri = ng, oi = rg, rr = og, ii = ag;
  let or = Sl, M = null;
  const nn = X({}, [
    ...wl,
    ...Qi,
    ...ea,
    ...ta,
    ...vl
  ]);
  let z = null;
  const rn = X({}, [
    ...xl,
    ...na,
    ...kl,
    ...fo
  ]);
  let Ee = Object.seal(qn(null, {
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
  })), wt = null, ir = null;
  const Be = Object.seal(qn(null, {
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
  let ar = !0, on = !0, sr = !1, an = !0, Pe = !1, Je = !0, Qe = !1, sn = !1, Nt = null, Rt = null, ln = !1, it = !1, Lt = !1, It = !1, lr = !0, cr = !1;
  const ur = "user-content-";
  let cn = !0, un = !1, et = null, at = {}, tt = null;
  const dr = X({}, [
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
  let fr = null;
  const pr = X({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let mr = null;
  const hr = X({}, [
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
  ]), jt = "http://www.w3.org/1998/Math/MathML", Dt = "http://www.w3.org/2000/svg", Ne = "http://www.w3.org/1999/xhtml";
  let st = Ne, dn = !1, fn = null;
  const ai = X({}, [
    jt,
    Dt,
    Ne
  ], Ji), gr = He([
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]);
  let pn = X({}, gr);
  const yr = He(["annotation-xml"]);
  let mn = X({}, yr);
  const si = X({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let vt = null;
  const li = ["application/xhtml+xml", "text/html"], ci = "text/html";
  let F = null, lt = null;
  const ui = n.createElement("form"), br = function(a) {
    return a instanceof RegExp || a instanceof Function;
  }, hn = function() {
    let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (lt && lt === a) return;
    (!a || typeof a != "object") && (a = {}), a = ft(a), vt = li.indexOf(a.PARSER_MEDIA_TYPE) === -1 ? ci : a.PARSER_MEDIA_TYPE, F = vt === "application/xhtml+xml" ? Ji : An, M = Xt(a, "ALLOWED_TAGS", nn, { transform: F }), z = Xt(a, "ALLOWED_ATTR", rn, { transform: F }), fn = Xt(a, "ALLOWED_NAMESPACES", ai, { transform: Ji }), mr = Xt(a, "ADD_URI_SAFE_ATTR", hr, {
      transform: F,
      base: hr
    }), fr = Xt(a, "ADD_DATA_URI_TAGS", pr, {
      transform: F,
      base: pr
    }), tt = Xt(a, "FORBID_CONTENTS", dr, { transform: F }), wt = Xt(a, "FORBID_TAGS", ft({}), { transform: F }), ir = Xt(a, "FORBID_ATTR", ft({}), { transform: F }), at = rt(a, "USE_PROFILES") ? a.USE_PROFILES && typeof a.USE_PROFILES == "object" ? ft(a.USE_PROFILES) : a.USE_PROFILES : !1, ar = a.ALLOW_ARIA_ATTR !== !1, on = a.ALLOW_DATA_ATTR !== !1, sr = a.ALLOW_UNKNOWN_PROTOCOLS || !1, an = a.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Pe = a.SAFE_FOR_TEMPLATES || !1, Je = a.SAFE_FOR_XML !== !1, Qe = a.WHOLE_DOCUMENT || !1, it = a.RETURN_DOM || !1, Lt = a.RETURN_DOM_FRAGMENT || !1, It = a.RETURN_TRUSTED_TYPE || !1, ln = a.FORCE_BODY || !1, lr = a.SANITIZE_DOM !== !1, cr = a.SANITIZE_NAMED_PROPS || !1, cn = a.KEEP_CONTENT !== !1, un = a.IN_PLACE || !1, or = Kh(a.ALLOWED_URI_REGEXP) ? a.ALLOWED_URI_REGEXP : Sl, st = typeof a.NAMESPACE == "string" ? a.NAMESPACE : Ne, pn = oa(a, "MATHML_TEXT_INTEGRATION_POINTS", () => X({}, gr)), mn = oa(a, "HTML_INTEGRATION_POINTS", () => X({}, yr));
    const f = oa(a, "CUSTOM_ELEMENT_HANDLING", () => qn(null));
    if (Ee = qn(null), rt(f, "tagNameCheck") && br(f.tagNameCheck) && (Ee.tagNameCheck = f.tagNameCheck), rt(f, "attributeNameCheck") && br(f.attributeNameCheck) && (Ee.attributeNameCheck = f.attributeNameCheck), rt(f, "allowCustomizedBuiltInElements") && typeof f.allowCustomizedBuiltInElements == "boolean" && (Ee.allowCustomizedBuiltInElements = f.allowCustomizedBuiltInElements), Ke(Ee), Pe && (on = !1), Lt && (it = !0), at && (M = X({}, vl), z = qn(null), at.html === !0 && (X(M, wl), X(z, xl)), at.svg === !0 && (X(M, Qi), X(z, na), X(z, fo)), at.svgFilters === !0 && (X(M, ea), X(z, na), X(z, fo)), at.mathMl === !0 && (X(M, ta), X(z, kl), X(z, fo))), Be.tagCheck = null, Be.attributeCheck = null, rt(a, "ADD_TAGS") && (typeof a.ADD_TAGS == "function" ? Be.tagCheck = a.ADD_TAGS : Yn(a.ADD_TAGS) && (M === nn && (M = ft(M)), X(M, a.ADD_TAGS, F))), rt(a, "ADD_ATTR") && (typeof a.ADD_ATTR == "function" ? Be.attributeCheck = a.ADD_ATTR : Yn(a.ADD_ATTR) && (z === rn && (z = ft(z)), X(z, a.ADD_ATTR, F))), rt(a, "ADD_FORBID_CONTENTS") && Yn(a.ADD_FORBID_CONTENTS) && (tt === dr && (tt = ft(tt)), X(tt, a.ADD_FORBID_CONTENTS, F)), cn && (M["#text"] = !0), Qe && X(M, [
      "html",
      "head",
      "body"
    ]), M.table && (X(M, ["tbody"]), delete wt.tbody), a.TRUSTED_TYPES_POLICY) {
      if (typeof a.TRUSTED_TYPES_POLICY.createHTML != "function") throw Ht('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof a.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Ht('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const g = P;
      P = a.TRUSTED_TYPES_POLICY;
      try {
        re = de("");
      } catch (y) {
        throw P = g, y;
      }
    } else a.TRUSTED_TYPES_POLICY === null ? (P = void 0, re = "") : (P === void 0 && (P = Ae()), P && typeof re == "string" && (re = de("")));
    He && He(a), lt = a;
  }, wr = X({}, [
    ...Qi,
    ...ea,
    ...Xh
  ]), vr = X({}, [...ta, ...Zh]), di = function(a, f, g) {
    return f.namespaceURI === Ne ? a === "svg" : f.namespaceURI === jt ? a === "svg" && (g === "annotation-xml" || pn[g]) : !!wr[a];
  }, fi = function(a, f, g) {
    return f.namespaceURI === Ne ? a === "math" : f.namespaceURI === Dt ? a === "math" && mn[g] : !!vr[a];
  }, pi = function(a, f, g) {
    return f.namespaceURI === Dt && !mn[g] || f.namespaceURI === jt && !pn[g] ? !1 : !vr[a] && (si[a] || !wr[a]);
  }, mi = function(a) {
    const f = ne(a), g = An(E(a)), y = T(a);
    let O, N;
    return y && S(y) === Le.element ? (O = { namespaceURI: ne(y) }, N = An(E(y))) : (O = { namespaceURI: st }, N = "template"), fn[f] ? f === Dt ? di(g, O, N) : f === jt ? fi(g, O, N) : f === Ne ? pi(g, O, N) : !!(vt === "application/xhtml+xml" && fn[f]) : !1;
  }, Xe = function(a) {
    zr(t.removed, { element: a });
    try {
      T(a).removeChild(a);
    } catch {
      if (_(a), !T(a)) throw Ht("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, xr = function(a, f, g) {
    try {
      v(a, f);
    } catch {
      try {
        a.removeAttribute(g);
      } catch {
      }
    }
  }, gn = function(a) {
    bn(a);
    const f = A(a);
    f && Ut(Uh(f), (y) => {
      try {
        _(y);
      } catch {
      }
    });
    const g = S(a) === Le.element ? j(a) : null;
    if (g) for (let y = g.length - 1; y >= 0; --y) {
      const O = g[y], N = O && O.name;
      typeof N == "string" && xr(a, O, N);
    }
  }, ct = function(a, f, g) {
    if (!g) try {
      g = f.getAttributeNode(a);
    } catch {
      g = null;
    }
    zr(t.removed, {
      attribute: g || null,
      from: f
    });
    try {
      g ? v(f, g) : f.removeAttribute(a);
    } catch {
      try {
        f.removeAttribute(a);
      } catch {
      }
    }
    if (a === "is")
      if (it || Lt) try {
        Xe(f);
      } catch {
      }
      else try {
        f.setAttribute(a, "");
      } catch {
      }
  }, kr = function(a) {
    const f = j(a);
    if (f)
      for (let g = f.length - 1; g >= 0; --g) {
        const y = f[g], O = y && y.name;
        typeof O != "string" || z[F(O)] || xr(a, y, O);
      }
  }, yn = function(a, f) {
    let g = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const y = [a];
    for (; y.length > 0; ) {
      const O = y.pop();
      if (f(O) === !1) continue;
      if (g && S(O) === Le.element) {
        const D = w(O);
        We(D) && y.push(D);
      }
      const N = A(O);
      if (N) for (let D = N.length - 1; D >= 0; --D) y.push(N[D]);
    }
  }, bn = function(a) {
    yn(a, (f) => {
      S(f) === Le.element && kr(f);
    });
  }, wn = function(a) {
    const f = [];
    return yn(a, (g) => {
      f.push(g);
    }, !0), f;
  }, hi = function(a, f) {
    const g = Xi();
    Ut(wn(a), (y) => {
      S(y) === Le.element && Zi(g, y);
    }), Ut(f, (y) => {
      S(y) === Le.element && !$r(g, y) && kr(y);
    });
  }, Sr = function(a, f) {
    let g = !1;
    return Ut(t.removed, (y) => {
      y.element && (g = g || y.element === a, bn(y.element));
    }), hi(a, f), g;
  }, gi = 8, yi = function(a, f) {
    const g = et;
    let y = null;
    const O = () => (y || (y = Xi(), Ut(f, (N) => {
      Zi(y, N);
    })), y);
    for (let N = 0; ; N++) {
      const D = wn(a), ie = [a];
      let _e = !1;
      if (Ut(D, (ee) => {
        S(ee) === Le.documentFragment ? zr(ie, ee) : !_e && !$r(g, ee) && (_e = $r(O(), ee));
      }), !_e) return;
      if (N >= gi) throw Ht("the tree kept changing during in-place sanitization; refusing to return it");
      Ut(ie, (ee, pe) => {
        bi(ee, pe > 0, a, O());
      });
    }
  }, bi = function(a, f, g, y) {
    const O = vn(a);
    let N;
    for (; N = O.nextNode(); )
      !$r(y, N) || $r(et, N) || (f && Se(I.uponSanitizeShadowNode, N, null), kn(N, g), Sn(N, g), We(N.content) && kt(N.content));
  }, wi = function(a) {
    et && Zi(et, a);
  }, _r = function(a, f) {
    return Je ? a === "patchsrc" ? !0 : a === "for" && f !== "label" && f !== "output" : !1;
  }, vi = function(a) {
    Je && yn(a, (f) => {
      const g = S(f);
      if (g === Le.processingInstruction || g === Le.comment && Ge(_l, f.data)) {
        try {
          _(f);
        } catch {
        }
        return !1;
      }
      if (g === Le.element) {
        const y = f, O = F(E(f));
        try {
          y.hasAttribute && y.hasAttribute("patchsrc") && y.removeAttribute("patchsrc"), y.hasAttribute && y.hasAttribute("for") && _r("for", O) && y.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, Tr = function(a) {
    let f = null, g = null;
    if (ln) a = "<remove></remove>" + a;
    else {
      const N = hl(a, /^[\r\n\t ]+/);
      g = N && N[0];
    }
    vt === "application/xhtml+xml" && st === Ne && (a = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + a + "</body></html>");
    const y = P ? de(a) : a;
    if (st === Ne) try {
      f = new p().parseFromString(y, vt);
    } catch {
    }
    if (!f || !f.documentElement) {
      f = Oe.createDocument(st, "template", null);
      try {
        f.documentElement.innerHTML = dn ? re : y;
      } catch {
      }
    }
    const O = f.body || f.documentElement;
    return a && g && O.insertBefore(n.createTextNode(g), O.childNodes[0] || null), st === Ne ? U.call(f, Qe ? "html" : "body")[0] : Qe ? f.documentElement : O;
  }, vn = function(a) {
    const f = C ? C(a) : a.ownerDocument;
    return G.call(f || a, a, u.SHOW_ELEMENT | u.SHOW_COMMENT | u.SHOW_TEXT | u.SHOW_PROCESSING_INSTRUCTION | u.SHOW_CDATA_SECTION, null);
  }, Pt = function(a) {
    return a = Fr(a, De, " "), a = Fr(a, bt, " "), a = Fr(a, ot, " "), a;
  }, xn = function(a) {
    var f;
    Ar(a);
    const g = (f = a.querySelectorAll) === null || f === void 0 ? void 0 : f.call(a, "template");
    g && Ut(g, (y) => {
      We(y.content) && xn(y.content);
    });
  }, Ar = function(a) {
    a.normalize();
    const f = C ? C(a) : a.ownerDocument, g = G.call(f || a, a, u.SHOW_TEXT | u.SHOW_COMMENT | u.SHOW_CDATA_SECTION | u.SHOW_PROCESSING_INSTRUCTION, null);
    let y = g.nextNode();
    for (; y; )
      y.data = Pt(y.data), y = g.nextNode();
  }, Mt = function(a) {
    const f = R ? R(a) : null;
    return typeof f != "string" || F(f) !== "form" ? !1 : typeof a.nodeName != "string" || typeof a.textContent != "string" || typeof a.removeChild != "function" || a.attributes !== j(a) || typeof a.removeAttribute != "function" || typeof a.removeAttributeNode != "function" || typeof a.getAttributeNode != "function" || typeof a.setAttribute != "function" || typeof a.namespaceURI != "string" || typeof a.insertBefore != "function" || typeof a.hasChildNodes != "function" || a.nodeType !== L(a) || a.childNodes !== A(a);
  }, We = function(a) {
    if (!L || typeof a != "object" || a === null) return !1;
    try {
      return L(a) === Le.documentFragment;
    } catch {
      return !1;
    }
  }, xt = function(a) {
    if (!L || typeof a != "object" || a === null) return !1;
    try {
      return typeof L(a) == "number";
    } catch {
      return !1;
    }
  };
  function Se(s, a, f) {
    s.length !== 0 && Ut(s, (g) => {
      g.call(t, a, f, lt);
    });
  }
  const xi = function(a, f) {
    return !!(Je && a.hasChildNodes() && !xt(a.firstElementChild) && Ge(ra, a.textContent) && Ge(ra, a.innerHTML) || Je && lg[f] && S(a) === Le.element && ne(a) === Ne && (xt(a.firstElementChild) || typeof a.textContent == "string" && Ge(ra, a.textContent)) || a.nodeType === Le.processingInstruction || Je && a.nodeType === Le.comment && Ge(_l, a.data));
  }, zt = function(a, f) {
    if (a instanceof RegExp) return Ge(a, f);
    if (a instanceof Function) {
      for (var g = arguments.length, y = new Array(g > 2 ? g - 2 : 0), O = 2; O < g; O++) y[O - 2] = arguments[O];
      return !!a(f, ...y);
    }
    return !1;
  }, ki = function(a, f, g) {
    if (!wt[f] && Er(f) && zt(Ee.tagNameCheck, f)) return !1;
    if (cn && !tt[f] && !tt[An(f)]) {
      const y = T(a), O = A(a);
      if (O && y) {
        const N = O.length;
        for (let D = N - 1; D >= 0; --D) {
          const ie = a === g ? x(O[D], !0) : O[D];
          y.insertBefore(ie, k(a));
        }
      }
    }
    return Xe(a), !0;
  }, Or = function(a, f, g, y) {
    return a.length === 0 ? f : f === g || f === y ? ft(f) : f;
  }, ut = function(a, f) {
    return a === f || T(a) !== null ? !1 : (un && bn(a), !0);
  }, kn = function(a, f) {
    if (wi(a), Se(I.beforeSanitizeElements, a, null), ut(a, f)) return !0;
    if (Mt(a))
      return Xe(a), !0;
    const g = F(E(a));
    if (M = Or(I.uponSanitizeElement, M, nn, Nt), Se(I.uponSanitizeElement, a, {
      tagName: g,
      allowedTags: M
    }), ut(a, f)) return !0;
    if (xi(a, g))
      return Xe(a), !0;
    if (wt[g] || !(Be.tagCheck instanceof Function && Be.tagCheck(g)) && !M[g]) {
      const y = ki(a, g, f);
      return y === !1 && (Se(I.afterSanitizeElements, a, null), ut(a, f)) ? !0 : y;
    }
    if (S(a) === Le.element && !mi(a) || (g === "noscript" || g === "noembed" || g === "noframes") && Ge(sg, a.innerHTML))
      return Xe(a), !0;
    if (Pe && a.nodeType === Le.text) {
      const y = Pt(a.textContent);
      a.textContent !== y && (zr(t.removed, { element: a.cloneNode() }), a.textContent = y);
    }
    return Se(I.afterSanitizeElements, a, null), ut(a, f);
  }, Cr = function(a, f, g) {
    if (ir[f] || _r(f, a) || lr && (f === "id" || f === "name") && (g in n || g in ui)) return !1;
    const y = z[f] || Be.attributeCheck instanceof Function && Be.attributeCheck(f, a);
    return on && Ge(Ce, f) || ar && Ge(ri, f) ? !0 : y ? mr[f] || Ge(or, Fr(g, rr, "")) || (f === "src" || f === "xlink:href" || f === "href") && a !== "script" && gl(g, "data:") === 0 && fr[a] || sr && !Ge(oi, Fr(g, rr, "")) ? !0 : !g : Er(a) && zt(Ee.tagNameCheck, a) && zt(Ee.attributeNameCheck, f, a) || f === "is" && Ee.allowCustomizedBuiltInElements && zt(Ee.tagNameCheck, g);
  }, Si = X({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Er = function(a) {
    return !Si[An(a)] && Ge(ii, a);
  }, _i = function(a, f, g, y) {
    if (P && typeof m == "object" && typeof m.getAttributeType == "function" && !g) switch (m.getAttributeType(a, f)) {
      case "TrustedHTML":
        return de(y);
      case "TrustedScriptURL":
        return yt(y);
    }
    return y;
  }, Ti = function(a, f, g, y) {
    try {
      return g ? a.setAttributeNS(g, f, y) : a.setAttribute(f, y), Mt(a) ? (Xe(a), !1) : !0;
    } catch {
      return ct(f, a), !1;
    }
  }, Nr = function(a, f) {
    return Je && Ge(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, f) ? !0 : An(a) === "attributename" && hl(f, "href") !== null;
  }, Sn = function(a, f) {
    if (Se(I.beforeSanitizeAttributes, a, null), ut(a, f)) return;
    const g = a.attributes;
    if (!g || Mt(a)) return;
    z = Or(I.uponSanitizeAttribute, z, rn, Rt);
    const y = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: z,
      forceKeepAttr: void 0
    };
    let O = g.length;
    const N = F(a.nodeName);
    for (; O--; ) {
      const D = g[O], ie = D.name, _e = D.namespaceURI, ee = D.value, pe = F(ie), be = ee;
      let qe = ie === "value" ? be : Bh(be), as = !1;
      if (y.attrName = pe, y.attrValue = qe, y.keepAttr = !0, y.forceKeepAttr = void 0, Se(I.uponSanitizeAttribute, a, y), qe = y.attrValue, cr && (pe === "id" || pe === "name") && gl(qe, ur) !== 0 && (ct(ie, a, D), qe = ur + qe, as = !0), Nr(ie, qe)) {
        ct(ie, a, D);
        continue;
      }
      if (!y.forceKeepAttr) {
        if (!y.keepAttr) {
          ct(ie, a, D);
          continue;
        }
        if (!an && Ge(Tl, qe)) {
          ct(ie, a, D);
          continue;
        }
        if (Pe && (qe = Pt(qe)), !Cr(N, pe, qe)) {
          ct(ie, a, D);
          continue;
        }
        qe = _i(N, pe, _e, qe), qe !== be && Ti(a, ie, _e, qe) && as && ml(t.removed);
      }
    }
    Se(I.afterSanitizeAttributes, a, null), ut(a, f);
  }, kt = function(a) {
    let f = null;
    const g = vn(a);
    for (Se(I.beforeSanitizeShadowDOM, a, null); f = g.nextNode(); )
      if (Se(I.uponSanitizeShadowNode, f, null), kn(f, a), Sn(f, a), We(f.content) && kt(f.content), S(f) === Le.element) {
        const y = w(f);
        We(y) && (_n(y), kt(y));
      }
    Pe && Ar(a), Se(I.afterSanitizeShadowDOM, a, null);
  }, _n = function(a) {
    const f = [{
      node: a,
      shadow: null
    }];
    for (; f.length > 0; ) {
      const g = f.pop();
      if (g.shadow) {
        kt(g.shadow);
        continue;
      }
      const y = g.node, O = S(y) === Le.element, N = A(y);
      if (N) for (let D = N.length - 1; D >= 0; --D) f.push({
        node: N[D],
        shadow: null
      });
      if (O) {
        const D = R ? R(y) : null;
        if (typeof D == "string" && F(D) === "template") {
          const ie = y.content;
          We(ie) && f.push({
            node: ie,
            shadow: null
          });
        }
      }
      if (O) {
        const D = w(y);
        We(D) && f.push({
          node: null,
          shadow: D
        }, {
          node: D,
          shadow: null
        });
      }
    }
  };
  return t.sanitize = function(s) {
    let a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, f = null, g = null, y = null, O = null;
    if (dn = !s, dn && (s = "<!-->"), typeof s != "string" && !xt(s) && (s = Gh(s), typeof s != "string"))
      throw Ht("dirty is not a string, aborting");
    if (!t.isSupported) return s;
    sn ? (M = Nt, z = Rt) : hn(a), (I.uponSanitizeElement.length > 0 || I.uponSanitizeAttribute.length > 0) && (M = ft(M)), I.uponSanitizeAttribute.length > 0 && (z = ft(z)), t.removed = [];
    const N = un && typeof s != "string" && xt(s);
    let D = [];
    const ie = et;
    if (N) {
      vi(s);
      const pe = E(s);
      if (typeof pe == "string") {
        const be = F(pe);
        if (!M[be] || wt[be])
          throw gn(s), Ht("root node is forbidden and cannot be sanitized in-place");
      }
      if (Mt(s))
        throw gn(s), Ht("root node is clobbered and cannot be sanitized in-place");
      D = wn(s), et = Xi();
    } else if (xt(s))
      f = Tr("<!---->"), g = f.ownerDocument.importNode(s, !0), g.nodeType === Le.element && g.nodeName === "BODY" || g.nodeName === "HTML" ? f = g : f.appendChild(g), _n(f);
    else {
      if (!it && !Pe && !Qe && s.indexOf("<") === -1) return P && It ? de(s) : s;
      if (f = Tr(s), !f) return it ? null : It ? re : "";
    }
    f && ln && Xe(f.firstChild);
    const _e = N ? s : f;
    try {
      N && _n(s);
      const pe = vn(_e);
      for (; y = pe.nextNode(); )
        kn(y, _e), Sn(y, _e), We(y.content) && kt(y.content);
      N && yi(s, D);
    } catch (pe) {
      throw N && (gn(s), Sr(s, D)), pe;
    } finally {
      et = ie;
    }
    if (N) {
      if (Sr(s, D)) throw Ht("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Pe && xn(s), s;
    }
    if (it) {
      if (Pe && xn(f), Lt)
        for (O = Y.call(f.ownerDocument); f.firstChild; ) O.appendChild(f.firstChild);
      else O = f;
      return (z.shadowroot || z.shadowrootmode) && (O = q.call(r, O, !0)), O;
    }
    let ee = Qe ? f.outerHTML : f.innerHTML;
    return Qe && M["!doctype"] && f.ownerDocument && f.ownerDocument.doctype && f.ownerDocument.doctype.name && Ge(ig, f.ownerDocument.doctype.name) && (ee = "<!DOCTYPE " + f.ownerDocument.doctype.name + `>
` + ee), Pe && (ee = Pt(ee)), P && It ? de(ee) : ee;
  }, t.setConfig = function() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    hn(s), sn = !0, Nt = M, Rt = z;
  }, t.clearConfig = function() {
    lt = null, sn = !1, Nt = null, Rt = null, P = $, re = "";
  }, t.isValidAttribute = function(s, a, f) {
    lt || hn({});
    const g = F(s), y = F(a);
    return typeof f == "string" && (Nr(a, f) || !an && Ge(Tl, f)) ? !1 : Cr(g, y, f);
  }, t.addHook = function(s, a) {
    typeof a == "function" && rt(I, s) && zr(I[s], a);
  }, t.removeHook = function(s, a) {
    if (rt(I, s)) {
      if (a !== void 0) {
        const f = Fh(I[s], a);
        return f === -1 ? void 0 : Hh(I[s], f, 1)[0];
      }
      return ml(I[s]);
    }
  }, t.removeHooks = function(s) {
    rt(I, s) && (I[s] = []);
  }, t.removeAllHooks = function() {
    I = Al();
  }, t;
}
fu();
var ia = { exports: {} }, aa, Ol;
function dg() {
  if (Ol) return aa;
  Ol = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return aa = e, aa;
}
var sa, Cl;
function fg() {
  if (Cl) return sa;
  Cl = 1;
  var e = /* @__PURE__ */ dg();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, sa = function() {
    function r(c, d, u, p, m, h) {
      if (h !== e) {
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
  }, sa;
}
var El;
function pg() {
  return El || (El = 1, ia.exports = /* @__PURE__ */ fg()()), ia.exports;
}
var mg = /* @__PURE__ */ pg();
const Me = /* @__PURE__ */ Gu(mg);
Me.shape({
  event: Me.string,
  action: Me.string,
  name: Me.string,
  region: Me.string,
  section: Me.string,
  component: Me.string,
  type: Me.string,
  text: Me.string
});
const no = ({ children: e }) => /* @__PURE__ */ Te.jsx(Te.Fragment, { children: e });
no.propTypes = {
  children: Me.oneOfType([
    Me.arrayOf(Me.node),
    Me.node,
    Me.string
  ])
};
var la = { exports: {} };
var Nl;
function hg() {
  return Nl || (Nl = 1, (function(e) {
    (function() {
      var t = {}.hasOwnProperty;
      function n() {
        for (var i = "", c = 0; c < arguments.length; c++) {
          var d = arguments[c];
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
        var c = "";
        for (var d in i)
          t.call(i, d) && i[d] && (c = o(c, d));
        return c;
      }
      function o(i, c) {
        return c ? i ? i + " " + c : i + c : i;
      }
      e.exports ? (n.default = n, e.exports = n) : window.classNames = n;
    })();
  })(la)), la.exports;
}
hg();
({
  ...no.propTypes
});
const pu = ({ children: e, className: t = "container", ...n }) => /* @__PURE__ */ Te.jsx("div", { className: t, ...n, children: /* @__PURE__ */ Te.jsx("div", { className: "row", children: e }) });
pu.propTypes = {
  children: no.propTypes.children
};
({
  ...pu.propTypes
});
no.propTypes.children, Me.oneOf(["0", "3", "4", "6", "8", "9", "12"]);
no.propTypes.children;
function Qa({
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
const Jr = {
  header: {
    color: "dark",
    text: ""
  },
  ctaButton: {
    color: "gold",
    text: "More stories and videos",
    url: "https://news.asu.edu"
  },
  cardButton: {
    color: "maroon",
    text: "Read at ASU News",
    size: "default"
  },
  dataSource: {
    url: "https://asunow.asu.edu/feeds-json"
  }
}, Rl = ["newsUnits", "interests", "audiences", "eventTypes"], gg = (e, t = "") => {
  if (!t) return !0;
  const n = t.split(",");
  for (let r = 0; r < Rl.length; r += 1) {
    const o = Rl[r];
    for (let i = 0; i < n.length; i += 1) {
      const c = n[i], u = (e[o] || "").match(new RegExp(c, "gi"));
      if ((u == null ? void 0 : u.length) > 0) return !0;
    }
  }
  return !1;
}, Ll = (e, t) => {
  let n = e;
  return n.length > t && (n = n.substr(0, n.lastIndexOf(" ", t)), n += "..."), n;
}, yg = ({ node: e }, t) => ({
  index: t,
  id: e.nid,
  imageUrl: e.image_url,
  imageAltText: e.image_alt,
  title: Ll(e.title, 80),
  content: Ll(e == null ? void 0 : e.clas_teaser, 140),
  buttonLink: e.path,
  interests: e.interests,
  newsUnits: e.news_units,
  eventTypes: e.event_types,
  alias: e.path
  // Used for card link in title, matches component-events data transformer
}), Un = ({
  children: e,
  header: t,
  ctaButton: n,
  dataSource: r,
  maxItems: o
}) => {
  var d;
  const i = (d = r == null ? void 0 : r.filters) == null ? void 0 : d.replace(/_/g, " "), c = { ...r, filters: i };
  return /* @__PURE__ */ Te.jsx(
    Wc,
    {
      renderHeader: t && n ? /* @__PURE__ */ Te.jsx(
        Gc,
        {
          header: t,
          ctaButton: n,
          defaultProps: Jr
        }
      ) : null,
      renderBody: /* @__PURE__ */ Te.jsx(Yc, { children: e }),
      dataTransformer: yg,
      dataFilter: gg,
      dataSource: c,
      defaultProps: Jr,
      noFeedText: "No news to show.",
      maxItems: o
    }
  );
};
Un.propTypes = {
  header: Xa,
  ctaButton: Za,
  dataSource: Vc,
  maxItems: Me.number,
  children: Me.element
};
function bg(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return function(n) {
    return t[n] === void 0 && (t[n] = e(n)), t[n];
  };
}
var wg = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, vg = /* @__PURE__ */ bg(
  function(e) {
    return wg.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  }
  /* Z+1 */
), he = "-ms-", Kr = "-moz-", Q = "-webkit-", mu = "comm", Ko = "rule", es = "decl", xg = "@import", kg = "@namespace", hu = "@keyframes", Sg = "@layer", gu = Math.abs, ts = String.fromCharCode, ja = Object.assign;
function _g(e, t) {
  return $e(e, 0) ^ 45 ? (((t << 2 ^ $e(e, 0)) << 2 ^ $e(e, 1)) << 2 ^ $e(e, 2)) << 2 ^ $e(e, 3) : 0;
}
function yu(e) {
  return e.trim();
}
function Wt(e, t) {
  return (e = t.exec(e)) ? e[0] : e;
}
function B(e, t, n) {
  return e.replace(t, n);
}
function To(e, t, n) {
  return e.indexOf(t, n);
}
function $e(e, t) {
  return e.charCodeAt(t) | 0;
}
function Pn(e, t, n) {
  return e.slice(t, n);
}
function _t(e) {
  return e.length;
}
function bu(e) {
  return e.length;
}
function qr(e, t) {
  return t.push(e), e;
}
function Tg(e, t) {
  return e.map(t).join("");
}
function Il(e, t) {
  return e.filter(function(n) {
    return !Wt(n, t);
  });
}
var Xo = 1, Qn = 1, wu = 0, gt = 0, je = 0, nr = "";
function Zo(e, t, n, r, o, i, c, d) {
  return { value: e, root: t, parent: n, type: r, props: o, children: i, line: Xo, column: Qn, length: c, return: "", siblings: d };
}
function Jt(e, t) {
  return ja(Zo("", null, null, "", null, null, 0, e.siblings), e, { length: -e.length }, t);
}
function Bn(e) {
  for (; e.root; )
    e = Jt(e.root, { children: [e] });
  qr(e, e.siblings);
}
function Ag() {
  return je;
}
function Og() {
  return je = gt > 0 ? $e(nr, --gt) : 0, Qn--, je === 10 && (Qn = 1, Xo--), je;
}
function At() {
  return je = gt < wu ? $e(nr, gt++) : 0, Qn++, je === 10 && (Qn = 1, Xo++), je;
}
function en() {
  return $e(nr, gt);
}
function Ao() {
  return gt;
}
function Jo(e, t) {
  return Pn(nr, e, t);
}
function Qr(e) {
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
function Cg(e) {
  return Xo = Qn = 1, wu = _t(nr = e), gt = 0, [];
}
function Eg(e) {
  return nr = "", e;
}
function ca(e) {
  return yu(Jo(gt - 1, Da(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function Ng(e) {
  for (; (je = en()) && je < 33; )
    At();
  return Qr(e) > 2 || Qr(je) > 3 ? "" : " ";
}
function Rg(e, t) {
  for (; --t && At() && !(je < 48 || je > 102 || je > 57 && je < 65 || je > 70 && je < 97); )
    ;
  return Jo(e, Ao() + (t < 6 && en() == 32 && At() == 32));
}
function Da(e) {
  for (; At(); )
    switch (je) {
      // ] ) " '
      case e:
        return gt;
      // " '
      case 34:
      case 39:
        e !== 34 && e !== 39 && Da(je);
        break;
      // (
      case 40:
        e === 41 && Da(e);
        break;
      // \
      case 92:
        At();
        break;
    }
  return gt;
}
function Lg(e, t) {
  for (; At() && e + je !== 57; )
    if (e + je === 84 && en() === 47)
      break;
  return "/*" + Jo(t, gt - 1) + "*" + ts(e === 47 ? e : At());
}
function Ig(e) {
  for (; !Qr(en()); )
    At();
  return Jo(e, gt);
}
function jg(e) {
  return Eg(Oo("", null, null, null, [""], e = Cg(e), 0, [0], e));
}
function Oo(e, t, n, r, o, i, c, d, u) {
  for (var p = 0, m = 0, h = c, x = 0, _ = 0, v = 0, k = 1, A = 1, T = 1, w = 0, j = "", L = o, R = i, C = r, S = j; A; )
    switch (v = w, w = At()) {
      // (
      case 40:
        if (v != 108 && $e(S, h - 1) == 58) {
          To(S += B(ca(w), "&", "&\f"), "&\f", gu(p ? d[p - 1] : 0)) != -1 && (T = -1);
          break;
        }
      // " ' [
      case 34:
      case 39:
      case 91:
        S += ca(w);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        S += Ng(v);
        break;
      // \
      case 92:
        S += Rg(Ao() - 1, 7);
        continue;
      // /
      case 47:
        switch (en()) {
          case 42:
          case 47:
            qr(Dg(Lg(At(), Ao()), t, n, u), u), (Qr(v || 1) == 5 || Qr(en() || 1) == 5) && _t(S) && Pn(S, -1, void 0) !== " " && (S += " ");
            break;
          default:
            S += "/";
        }
        break;
      // {
      case 123 * k:
        d[p++] = _t(S) * T;
      // } ; \0
      case 125 * k:
      case 59:
      case 0:
        switch (w) {
          // \0 }
          case 0:
          case 125:
            A = 0;
          // ;
          case 59 + m:
            T == -1 && (S = B(S, /\f/g, "")), _ > 0 && (_t(S) - h || k === 0 && v === 47) && qr(_ > 32 ? Dl(S + ";", r, n, h - 1, u) : Dl(B(S, " ", "") + ";", r, n, h - 2, u), u);
            break;
          // @ ;
          case 59:
            S += ";";
          // { rule/at-rule
          default:
            if (qr(C = jl(S, t, n, p, m, o, d, j, L = [], R = [], h, i), i), w === 123)
              if (m === 0)
                Oo(S, t, C, C, L, i, h, d, R);
              else {
                switch (x) {
                  // c(ontainer)
                  case 99:
                    if ($e(S, 3) === 110) break;
                  // l(ayer)
                  case 108:
                    if ($e(S, 2) === 97) break;
                  default:
                    m = 0;
                  // d(ocument) m(edia) s(upports)
                  case 100:
                  case 109:
                  case 115:
                }
                m ? Oo(e, C, C, r && qr(jl(e, C, C, 0, 0, o, d, j, o, L = [], h, R), R), o, R, h, d, r ? L : R) : Oo(S, C, C, C, [""], R, 0, d, R);
              }
        }
        p = m = _ = 0, k = T = 1, j = S = "", h = c;
        break;
      // :
      case 58:
        h = 1 + _t(S), _ = v;
      default:
        if (k < 1) {
          if (w == 123)
            --k;
          else if (w == 125 && k++ == 0 && Og() == 125)
            continue;
        }
        switch (S += ts(w), w * k) {
          // &
          case 38:
            T = m > 0 ? 1 : (S += "\f", -1);
            break;
          // ,
          case 44:
            d[p++] = (_t(S) - 1) * T, T = 1;
            break;
          // @
          case 64:
            en() === 45 && (S += ca(At())), x = en(), m = h = _t(j = S += Ig(Ao())), w++;
            break;
          // -
          case 45:
            v === 45 && _t(S) == 2 && (k = 0);
        }
    }
  return i;
}
function jl(e, t, n, r, o, i, c, d, u, p, m, h) {
  for (var x = o - 1, _ = o === 0 ? i : [""], v = bu(_), k = 0, A = 0, T = 0; k < r; ++k)
    for (var w = 0, j = Pn(e, x + 1, x = gu(A = c[k])), L = e; w < v; ++w)
      (L = yu(A > 0 ? _[w] + " " + j : B(j, /&\f/g, _[w]))) && (u[T++] = L);
  return Zo(e, t, n, o === 0 ? Ko : d, u, p, m, h);
}
function Dg(e, t, n, r) {
  return Zo(e, t, n, mu, ts(Ag()), Pn(e, 2, -2), 0, r);
}
function Dl(e, t, n, r, o) {
  return Zo(e, t, n, es, Pn(e, 0, r), Pn(e, r + 1, -1), r, o);
}
function vu(e, t, n) {
  switch (_g(e, t)) {
    // color-adjust
    case 5103:
      return Q + "print-" + e + e;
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
      return Q + e + e;
    // mask-composite
    case 4855:
      return Q + e.replace("add", "source-over").replace("substract", "source-out").replace("intersect", "source-in").replace("exclude", "xor") + e;
    // tab-size
    case 4789:
      return Kr + e + e;
    // appearance, user-select, transform, hyphens, text-size-adjust
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return Q + e + Kr + e + he + e + e;
    // writing-mode
    case 5936:
      switch ($e(e, t + 11)) {
        // vertical-l(r)
        case 114:
          return Q + e + he + B(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
        // vertical-r(l)
        case 108:
          return Q + e + he + B(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
        // horizontal(-)tb
        case 45:
          return Q + e + he + B(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
      }
    // flex, flex-direction, scroll-snap-type, writing-mode
    case 6828:
    case 4268:
    case 2903:
      return Q + e + he + e + e;
    // order
    case 6165:
      return Q + e + he + "flex-" + e + e;
    // align-items
    case 5187:
      return Q + e + B(e, /(\w+).+(:[^]+)/, Q + "box-$1$2" + he + "flex-$1$2") + e;
    // align-self
    case 5443:
      return Q + e + he + "flex-item-" + B(e, /flex-|-self/g, "") + (Wt(e, /flex-|baseline/) ? "" : he + "grid-row-" + B(e, /flex-|-self/g, "")) + e;
    // align-content
    case 4675:
      return Q + e + he + "flex-line-pack" + B(e, /align-content|flex-|-self/g, "") + e;
    // flex-shrink
    case 5548:
      return Q + e + he + B(e, "shrink", "negative") + e;
    // flex-basis
    case 5292:
      return Q + e + he + B(e, "basis", "preferred-size") + e;
    // flex-grow
    case 6060:
      return Q + "box-" + B(e, "-grow", "") + Q + e + he + B(e, "grow", "positive") + e;
    // transition
    case 4554:
      return Q + B(e, /([^-])(transform)/g, "$1" + Q + "$2") + e;
    // cursor
    case 6187:
      return B(B(B(e, /(zoom-|grab)/, Q + "$1"), /(image-set)/, Q + "$1"), e, "") + e;
    // background, background-image
    case 5495:
    case 3959:
      return B(e, /(image-set\([^]*)/, Q + "$1$`$1");
    // justify-content
    case 4968:
      return B(B(e, /(.+:)(flex-)?(.*)/, Q + "box-pack:$3" + he + "flex-pack:$3"), /space-between/, "justify") + Q + e + e;
    // justify-self
    case 4200:
      if (!Wt(e, /flex-|baseline/)) return he + "grid-column-align" + Pn(e, t) + e;
      break;
    // grid-template-(columns|rows)
    case 2592:
    case 3360:
      return he + B(e, "template-", "") + e;
    // grid-(row|column)-start
    case 4384:
    case 3616:
      return n && n.some(function(r, o) {
        return t = o, Wt(r.props, /grid-\w+-end/);
      }) ? ~To(e + (n = n[t].value), "span", 0) ? e : he + B(e, "-start", "") + e + he + "grid-row-span:" + (~To(n, "span", 0) ? Wt(n, /\d+/) : +Wt(n, /\d+/) - +Wt(e, /\d+/)) + ";" : he + B(e, "-start", "") + e;
    // grid-(row|column)-end
    case 4896:
    case 4128:
      return n && n.some(function(r) {
        return Wt(r.props, /grid-\w+-start/);
      }) ? e : he + B(B(e, "-end", "-span"), "span ", "") + e;
    // (margin|padding)-inline-(start|end)
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return B(e, /(.+)-inline(.+)/, Q + "$1$2") + e;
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
        switch ($e(e, t + 1)) {
          // (m)ax-content, (m)in-content
          case 109:
            if ($e(e, t + 4) !== 45)
              break;
          // (f)ill-available, (f)it-content
          case 102:
            return B(e, /(.+:)(.+)-([^]+)/, "$1" + Q + "$2-$3$1" + Kr + ($e(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
          // (s)tretch
          case 115:
            return ~To(e, "stretch", 0) ? vu(B(e, "stretch", "fill-available"), t, n) + e : e;
        }
      break;
    // grid-(column|row)
    case 5152:
    case 5920:
      return B(e, /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/, function(r, o, i, c, d, u, p) {
        return he + o + ":" + i + p + (c ? he + o + "-span:" + (d ? u : +u - +i) + p : "") + e;
      });
    // position: sticky
    case 4949:
      if ($e(e, t + 6) === 121)
        return B(e, ":", ":" + Q) + e;
      break;
    // display: (flex|inline-flex|grid|inline-grid)
    case 6444:
      switch ($e(e, $e(e, 14) === 45 ? 18 : 11)) {
        // (inline-)?fle(x)
        case 120:
          return B(e, /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/, "$1" + Q + ($e(e, 14) === 45 ? "inline-" : "") + "box$3$1" + Q + "$2$3$1" + he + "$2box$3") + e;
        // (inline-)?gri(d)
        case 100:
          return B(e, ":", ":" + he) + e;
      }
      break;
    // scroll-margin, scroll-margin-(top|right|bottom|left)
    case 5719:
    case 2647:
    case 2135:
    case 3927:
    case 2391:
      return B(e, "scroll-", "scroll-snap-") + e;
  }
  return e;
}
function Po(e, t) {
  for (var n = "", r = 0; r < e.length; r++)
    n += t(e[r], r, e, t) || "";
  return n;
}
function Pg(e, t, n, r) {
  switch (e.type) {
    case Sg:
      if (e.children.length) break;
    case xg:
    case kg:
    case es:
      return e.return = e.return || e.value;
    case mu:
      return "";
    case hu:
      return e.return = e.value + "{" + Po(e.children, r) + "}";
    case Ko:
      if (!_t(e.value = e.props.join(","))) return "";
  }
  return _t(n = Po(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
function Mg(e) {
  var t = bu(e);
  return function(n, r, o, i) {
    for (var c = "", d = 0; d < t; d++)
      c += e[d](n, r, o, i) || "";
    return c;
  };
}
function zg(e) {
  return function(t) {
    t.root || (t = t.return) && e(t);
  };
}
function $g(e, t, n, r) {
  if (e.length > -1 && !e.return)
    switch (e.type) {
      case es:
        e.return = vu(e.value, e.length, n);
        return;
      case hu:
        return Po([Jt(e, { value: B(e.value, "@", "@" + Q) })], r);
      case Ko:
        if (e.length)
          return Tg(n = e.props, function(o) {
            switch (Wt(o, r = /(::plac\w+|:read-\w+)/)) {
              // :read-(only|write)
              case ":read-only":
              case ":read-write":
                Bn(Jt(e, { props: [B(o, /:(read-\w+)/, ":" + Kr + "$1")] })), Bn(Jt(e, { props: [o] })), ja(e, { props: Il(n, r) });
                break;
              // :placeholder
              case "::placeholder":
                Bn(Jt(e, { props: [B(o, /:(plac\w+)/, ":" + Q + "input-$1")] })), Bn(Jt(e, { props: [B(o, /:(plac\w+)/, ":" + Kr + "$1")] })), Bn(Jt(e, { props: [B(o, /:(plac\w+)/, he + "input-$1")] })), Bn(Jt(e, { props: [o] })), ja(e, { props: Il(n, r) });
                break;
            }
            return "";
          });
    }
}
var se = { env: { NODE_ENV: "production" } }, ua, da;
const Mn = typeof se < "u" && se.env !== void 0 && (se.env.REACT_APP_SC_ATTR || se.env.SC_ATTR) || "data-styled", xu = "active", ku = "data-styled-version", Qo = "6.4.2", ns = `/*!sc*/
`, Xr = typeof window < "u" && typeof document < "u";
function Pl(e) {
  if (typeof se < "u" && se.env !== void 0) {
    const t = se.env[e];
    if (t !== void 0 && t !== "") return t !== "false";
  }
}
const Fg = !!(typeof SC_DISABLE_SPEEDY == "boolean" ? SC_DISABLE_SPEEDY : (da = (ua = Pl("REACT_APP_SC_DISABLE_SPEEDY")) !== null && ua !== void 0 ? ua : Pl("SC_DISABLE_SPEEDY")) !== null && da !== void 0 ? da : typeof se < "u" && se.env !== void 0 && se.env.NODE_ENV !== "production"), Ug = "sc-keyframes-", Hg = se.env.NODE_ENV !== "production" ? { 1: `Cannot create styled-component for component: %s.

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
function ro(e, ...t) {
  return se.env.NODE_ENV === "production" ? new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length > 0 ? ` Args: ${t.join(", ")}` : ""}`) : new Error((function(...n) {
    let r = n[0];
    const o = [];
    for (let i = 1, c = n.length; i < c; i += 1) o.push(n[i]);
    return o.forEach((i) => {
      r = r.replace(/%[a-z]/, i);
    }), r;
  })(Hg[e], ...t).trim());
}
const Bg = 1 << 30;
let Co = /* @__PURE__ */ new Map(), Mo = /* @__PURE__ */ new Map(), Eo = 1;
const po = (e) => {
  if (Co.has(e)) return Co.get(e);
  for (; Mo.has(Eo); ) Eo++;
  const t = Eo++;
  if (se.env.NODE_ENV !== "production" && ((0 | t) < 0 || t > Bg)) throw ro(16, `${t}`);
  return Co.set(e, t), Mo.set(t, e), t;
}, Wg = (e) => Mo.get(e), qg = (e, t) => {
  Eo = t + 1, Co.set(e, t), Mo.set(t, e);
}, Ml = /invalid hook call/i, mo = /* @__PURE__ */ new Set(), Vg = (e, t) => {
  if (se.env.NODE_ENV !== "production") {
    const n = `The component ${e}${t ? ` with the id of "${t}"` : ""} has been created dynamically.
You may see this warning because you've called styled inside another component.
To resolve this only create new StyledComponents outside of any render method and function component.
See https://styled-components.com/docs/basics#define-styled-components-outside-of-the-render-method for more info.
`, r = console.error;
    try {
      let o = !0;
      console.error = (i, ...c) => {
        Ml.test(i) ? (o = !1, mo.delete(n)) : r(i, ...c);
      }, typeof te.useState == "function" && te.useState(null), o && !mo.has(n) && (console.warn(n), mo.add(n));
    } catch (o) {
      Ml.test(o.message) && mo.delete(n);
    } finally {
      console.error = r;
    }
  }
}, rs = Object.freeze([]), er = Object.freeze({});
function Gg(e, t, n = er) {
  return e.theme !== n.theme && e.theme || t || n.theme;
}
const Yg = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g, Kg = /(^-|-$)/g;
function Su(e) {
  return e.replace(Yg, "-").replace(Kg, "");
}
const Xg = /(a)(d)/gi, zl = (e) => String.fromCharCode(e + (e > 25 ? 39 : 97));
function _u(e) {
  let t, n = "";
  for (t = Math.abs(e); t > 52; t = t / 52 | 0) n = zl(t % 52) + n;
  return (zl(t % 52) + n).replace(Xg, "$1-$2");
}
const Pa = 5381, Rn = (e, t) => {
  let n = t.length;
  for (; n; ) e = 33 * e ^ t.charCodeAt(--n);
  return e;
}, Tu = (e) => Rn(Pa, e);
function Zg(e) {
  return _u(Tu(e) >>> 0);
}
function os(e) {
  return se.env.NODE_ENV !== "production" && typeof e == "string" && e || e.displayName || e.name || "Component";
}
function No(e) {
  return typeof e == "string" && (se.env.NODE_ENV === "production" || e.charAt(0) === e.charAt(0).toLowerCase());
}
function Jg(e) {
  return No(e) ? `styled.${e}` : `Styled(${os(e)})`;
}
const Au = Symbol.for("react.memo"), Qg = Symbol.for("react.forward_ref"), ey = { contextType: !0, defaultProps: !0, displayName: !0, getDerivedStateFromError: !0, getDerivedStateFromProps: !0, propTypes: !0, type: !0 }, ty = { name: !0, length: !0, prototype: !0, caller: !0, callee: !0, arguments: !0, arity: !0 }, Ou = { $$typeof: !0, compare: !0, defaultProps: !0, displayName: !0, propTypes: !0, type: !0 }, ny = { [Qg]: { $$typeof: !0, render: !0, defaultProps: !0, displayName: !0, propTypes: !0 }, [Au]: Ou };
function $l(e) {
  return ("type" in (t = e) && t.type.$$typeof) === Au ? Ou : "$$typeof" in e ? ny[e.$$typeof] : ey;
  var t;
}
const ry = Object.defineProperty, oy = Object.getOwnPropertyNames, iy = Object.getOwnPropertySymbols, ay = Object.getOwnPropertyDescriptor, sy = Object.getPrototypeOf, ly = Object.prototype;
function Cu(e, t, n) {
  if (typeof t != "string") {
    const r = sy(t);
    r && r !== ly && Cu(e, r, n);
    const o = oy(t).concat(iy(t)), i = $l(e), c = $l(t);
    for (let d = 0; d < o.length; ++d) {
      const u = o[d];
      if (!(u in ty || n && n[u] || c && u in c || i && u in i)) {
        const p = ay(t, u);
        try {
          ry(e, u, p);
        } catch {
        }
      }
    }
  }
  return e;
}
function ei(e) {
  return typeof e == "function";
}
const cy = Symbol.for("react.forward_ref");
function Eu(e) {
  return e != null && (typeof e == "object" || typeof e == "function") && e.$$typeof === cy && "styledComponentId" in e;
}
function Vr(e, t) {
  return e && t ? e + " " + t : e || t || "";
}
function Fl(e, t) {
  return e.join("");
}
function zn(e) {
  return e !== null && typeof e == "object" && e.constructor.name === Object.name && !("props" in e && e.$$typeof);
}
function Ma(e, t, n = !1) {
  if (!n && !zn(e) && !Array.isArray(e)) return t;
  if (Array.isArray(t)) for (let r = 0; r < t.length; r++) e[r] = Ma(e[r], t[r]);
  else if (zn(t)) for (const r in t) e[r] = Ma(e[r], t[r]);
  return e;
}
function Nu(e, t) {
  Object.defineProperty(e, "toString", { value: t });
}
const uy = class {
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
      let c = i;
      for (; e >= c; ) if (c <<= 1, c < 0) throw ro(16, `${e}`);
      this.groupSizes = new Uint32Array(c), this.groupSizes.set(o), this.length = c;
      for (let d = i; d < c; d++) this.groupSizes[d] = 0;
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
    for (let i = r; i < o; i++) t += this.tag.getRule(i) + ns;
    return t;
  }
}, dy = `style[${Mn}][${ku}="${Qo}"]`, fy = new RegExp(`^${Mn}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`), Ul = (e) => typeof ShadowRoot < "u" && e instanceof ShadowRoot || "host" in e && e.nodeType === 11, za = (e) => {
  if (!e) return document;
  if (Ul(e)) return e;
  if ("getRootNode" in e) {
    const t = e.getRootNode();
    if (Ul(t)) return t;
  }
  return document;
}, py = (e, t, n) => {
  const r = n.split(",");
  let o;
  for (let i = 0, c = r.length; i < c; i++) (o = r[i]) && e.registerName(t, o);
}, my = (e, t) => {
  var n;
  const r = ((n = t.textContent) !== null && n !== void 0 ? n : "").split(ns), o = [];
  for (let i = 0, c = r.length; i < c; i++) {
    const d = r[i].trim();
    if (!d) continue;
    const u = d.match(fy);
    if (u) {
      const p = 0 | parseInt(u[1], 10), m = u[2];
      p !== 0 && (qg(m, p), py(e, m, u[3]), e.getTag().insertRules(p, o)), o.length = 0;
    } else o.push(d);
  }
}, fa = (e) => {
  const t = za(e.options.target).querySelectorAll(dy);
  for (let n = 0, r = t.length; n < r; n++) {
    const o = t[n];
    o && o.getAttribute(Mn) !== xu && (my(e, o), o.parentNode && o.parentNode.removeChild(o));
  }
};
let Hr = !1;
function hy() {
  if (Hr !== !1) return Hr;
  if (typeof document < "u") {
    const e = document.head.querySelector('meta[property="csp-nonce"]');
    if (e) return Hr = e.nonce || e.getAttribute("content") || void 0;
    const t = document.head.querySelector('meta[name="sc-nonce"]');
    if (t) return Hr = t.getAttribute("content") || void 0;
  }
  return Hr = typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
const Ru = (e, t) => {
  const n = document.head, r = e || n, o = document.createElement("style"), i = ((u) => {
    const p = Array.from(u.querySelectorAll(`style[${Mn}]`));
    return p[p.length - 1];
  })(r), c = i !== void 0 ? i.nextSibling : null;
  o.setAttribute(Mn, xu), o.setAttribute(ku, Qo);
  const d = t || hy();
  return d && o.setAttribute("nonce", d), r.insertBefore(o, c), o;
}, gy = class {
  constructor(e, t) {
    this.element = Ru(e, t), this.element.appendChild(document.createTextNode("")), this.sheet = ((n) => {
      var r;
      if (n.sheet) return n.sheet;
      const o = (r = n.getRootNode().styleSheets) !== null && r !== void 0 ? r : document.styleSheets;
      for (let i = 0, c = o.length; i < c; i++) {
        const d = o[i];
        if (d.ownerNode === n) return d;
      }
      throw ro(17);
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
}, yy = class {
  constructor(e, t) {
    this.element = Ru(e, t), this.nodes = this.element.childNodes, this.length = 0;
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
let Hl = Xr;
const by = { isServer: !Xr, useCSSOMInjection: !Fg };
class ti {
  static registerId(t) {
    return po(t);
  }
  constructor(t = er, n = {}, r) {
    this.options = Object.assign(Object.assign({}, by), t), this.gs = n, this.keyframeIds = /* @__PURE__ */ new Set(), this.names = new Map(r), this.server = !!t.isServer, !this.server && Xr && Hl && (Hl = !1, fa(this)), Nu(this, () => ((o) => {
      const i = o.getTag(), { length: c } = i;
      let d = "";
      for (let u = 0; u < c; u++) {
        const p = Wg(u);
        if (p === void 0) continue;
        const m = o.names.get(p);
        if (m === void 0 || !m.size) continue;
        const h = i.getGroup(u);
        if (h.length === 0) continue;
        const x = Mn + ".g" + u + '[id="' + p + '"]';
        let _ = "";
        for (const v of m) v.length > 0 && (_ += v + ",");
        d += h + x + '{content:"' + _ + '"}' + ns;
      }
      return d;
    })(this));
  }
  rehydrate() {
    !this.server && Xr && fa(this);
  }
  reconstructWithOptions(t, n = !0) {
    const r = new ti(Object.assign(Object.assign({}, this.options), t), this.gs, n && this.names || void 0);
    return r.keyframeIds = new Set(this.keyframeIds), !this.server && Xr && t.target !== this.options.target && za(this.options.target) !== za(t.target) && fa(r), r;
  }
  allocateGSInstance(t) {
    return this.gs[t] = (this.gs[t] || 0) + 1;
  }
  getTag() {
    return this.tag || (this.tag = (t = (({ useCSSOMInjection: n, target: r, nonce: o }) => n ? new gy(r, o) : new yy(r, o))(this.options), new uy(t)));
    var t;
  }
  hasNameForId(t, n) {
    var r, o;
    return (o = (r = this.names.get(t)) === null || r === void 0 ? void 0 : r.has(n)) !== null && o !== void 0 && o;
  }
  registerName(t, n) {
    po(t), t.startsWith(Ug) && this.keyframeIds.add(t);
    const r = this.names.get(t);
    r ? r.add(n) : this.names.set(t, /* @__PURE__ */ new Set([n]));
  }
  insertRules(t, n, r) {
    this.registerName(t, n), this.getTag().insertRules(po(t), r);
  }
  clearNames(t) {
    this.names.has(t) && this.names.get(t).clear();
  }
  clearRules(t) {
    this.getTag().clearGroup(po(t)), this.clearNames(t);
  }
  clearTag() {
    this.tag = void 0;
  }
}
const Lu = /* @__PURE__ */ new WeakSet(), wy = { animationIterationCount: 1, aspectRatio: 1, borderImageOutset: 1, borderImageSlice: 1, borderImageWidth: 1, columnCount: 1, columns: 1, flex: 1, flexGrow: 1, flexShrink: 1, gridRow: 1, gridRowEnd: 1, gridRowSpan: 1, gridRowStart: 1, gridColumn: 1, gridColumnEnd: 1, gridColumnSpan: 1, gridColumnStart: 1, fontWeight: 1, lineHeight: 1, opacity: 1, order: 1, orphans: 1, scale: 1, tabSize: 1, widows: 1, zIndex: 1, zoom: 1, WebkitLineClamp: 1, fillOpacity: 1, floodOpacity: 1, stopOpacity: 1, strokeDasharray: 1, strokeDashoffset: 1, strokeMiterlimit: 1, strokeOpacity: 1, strokeWidth: 1 };
function vy(e, t) {
  return t == null || typeof t == "boolean" || t === "" ? "" : typeof t != "number" || t === 0 || e in wy || e.startsWith("--") ? String(t).trim() : t + "px";
}
const Cn = 47;
function Bl(e) {
  if (e.charCodeAt(0) === 45 && e.charCodeAt(1) === 45) return e;
  let t = "";
  for (let n = 0; n < e.length; n++) {
    const r = e.charCodeAt(n);
    t += r >= 65 && r <= 90 ? "-" + String.fromCharCode(r + 32) : e[n];
  }
  return t.startsWith("ms-") ? "-" + t : t;
}
const xy = Symbol.for("sc-keyframes");
function $a(e) {
  return typeof e == "object" && e !== null && xy in e;
}
function Iu(e) {
  return ei(e) && !(e.prototype && e.prototype.isReactComponent);
}
const ju = (e) => e == null || e === !1 || e === "", ky = Symbol.for("react.client.reference");
function Wl(e) {
  return e.$$typeof === ky;
}
function ql(e) {
  const t = e.$$id, n = (t && t.includes("#") ? t.split("#").pop() : t) || e.name || "unknown";
  console.warn(`Interpolating a client component (${n}) as a selector is not supported in server components. The component selector pattern requires access to the component's internal class name, which is not available across the server/client boundary. Use a plain CSS class selector instead.`);
}
function Du(e, t) {
  for (const n in e) {
    const r = e[n];
    e.hasOwnProperty(n) && !ju(r) && (Array.isArray(r) && Lu.has(r) || ei(r) ? t.push(Bl(n) + ":", r, ";") : zn(r) ? (t.push(n + " {"), Du(r, t), t.push("}")) : t.push(Bl(n) + ": " + vy(n, r) + ";"));
  }
}
function Ln(e, t, n, r, o = []) {
  if (ju(e)) return o;
  const i = typeof e;
  if (i === "string") return o.push(e), o;
  if (i === "function") {
    if (Wl(e)) return se.env.NODE_ENV !== "production" && ql(e), o;
    if (Iu(e) && t) {
      const c = e(t);
      return se.env.NODE_ENV === "production" || typeof c != "object" || Array.isArray(c) || $a(c) || zn(c) || c === null || console.error(`${os(e)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), Ln(c, t, n, r, o);
    }
    return o.push(e), o;
  }
  if (Array.isArray(e)) {
    for (let c = 0; c < e.length; c++) Ln(e[c], t, n, r, o);
    return o;
  }
  return Eu(e) ? (o.push(`.${e.styledComponentId}`), o) : $a(e) ? (n ? (e.inject(n, r), o.push(e.getName(r))) : o.push(e), o) : Wl(e) ? (se.env.NODE_ENV !== "production" && ql(e), o) : zn(e) ? e.toString !== Object.prototype.toString ? (o.push(e.toString()), o) : (Du(e, o), o) : (o.push(e.toString()), o);
}
const Sy = Tu(Qo);
class _y {
  constructor(t, n, r) {
    this.rules = t, this.componentId = n, this.baseHash = Rn(Sy, n), this.baseStyle = r, ti.registerId(n);
  }
  generateAndInjectStyles(t, n, r) {
    let o = this.baseStyle ? this.baseStyle.generateAndInjectStyles(t, n, r) : "";
    {
      let i = "";
      for (let c = 0; c < this.rules.length; c++) {
        const d = this.rules[c];
        if (typeof d == "string") i += d;
        else if (d) if (Iu(d)) {
          const u = d(t);
          typeof u == "string" ? i += u : u != null && u !== !1 && (se.env.NODE_ENV === "production" || typeof u != "object" || Array.isArray(u) || $a(u) || zn(u) || console.error(`${os(d)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), i += Fl(Ln(u, t, n, r)));
        } else i += Fl(Ln(d, t, n, r));
      }
      if (i) {
        this.dynamicNameCache || (this.dynamicNameCache = /* @__PURE__ */ new Map());
        const c = r.hash ? r.hash + i : i;
        let d = this.dynamicNameCache.get(c);
        if (!d) {
          if (d = _u(Rn(Rn(this.baseHash, r.hash), i) >>> 0), this.dynamicNameCache.size >= 200) {
            const u = this.dynamicNameCache.keys().next().value;
            u !== void 0 && this.dynamicNameCache.delete(u);
          }
          this.dynamicNameCache.set(c, d);
        }
        if (!n.hasNameForId(this.componentId, d)) {
          const u = r(i, "." + d, void 0, this.componentId);
          n.insertRules(this.componentId, d, u);
        }
        o = Vr(o, d);
      }
    }
    return o;
  }
}
const Ty = /&/g;
function Pu(e, t) {
  let n = 0;
  for (; --t >= 0 && e.charCodeAt(t) === 92; ) n++;
  return !(1 & ~n);
}
function pa(e) {
  const t = e.length;
  let n = "", r = 0, o = 0, i = 0, c = !1, d = !1;
  for (let u = 0; u < t; u++) {
    const p = e.charCodeAt(u);
    if (i !== 0 || c || p !== Cn || e.charCodeAt(u + 1) !== 42) if (c) p === 42 && e.charCodeAt(u + 1) === Cn && (c = !1, u++);
    else if (p !== 34 && p !== 39 || Pu(e, u)) {
      if (i === 0) if (p === 123) o++;
      else if (p === 125) {
        if (o--, o < 0) {
          d = !0;
          let m = u + 1;
          for (; m < t; ) {
            const h = e.charCodeAt(m);
            if (h === 59 || h === 10) break;
            m++;
          }
          m < t && e.charCodeAt(m) === 59 && m++, o = 0, u = m - 1, r = m;
          continue;
        }
        o === 0 && (n += e.substring(r, u + 1), r = u + 1);
      } else p === 59 && o === 0 && (n += e.substring(r, u + 1), r = u + 1);
    } else i === 0 ? i = p : i === p && (i = 0);
    else c = !0, u++;
  }
  return d || o !== 0 || i !== 0 ? (r < t && o === 0 && i === 0 && (n += e.substring(r)), n) : e;
}
function Mu(e, t) {
  const n = t + " ", r = "," + n;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    if (i.type === "rule") {
      i.value = (n + i.value).replaceAll(",", r);
      const c = i.props, d = [];
      for (let u = 0; u < c.length; u++) d[u] = n + c[u];
      i.props = d;
    }
    Array.isArray(i.children) && i.type !== "@keyframes" && Mu(i.children, t);
  }
  return e;
}
function Ay({ options: e = er, plugins: t = rs } = er) {
  let n, r, o;
  const i = (x, _, v) => v.startsWith(r) && v.endsWith(r) && v.replaceAll(r, "").length > 0 ? `.${n}` : x, c = t.slice();
  c.push((x) => {
    x.type === Ko && x.value.includes("&") && (o || (o = new RegExp(`\\${r}\\b`, "g")), x.props[0] = x.props[0].replace(Ty, r).replace(o, i));
  }), e.prefix && c.push($g), c.push(Pg);
  let d = [];
  const u = Mg(c.concat(zg((x) => d.push(x)))), p = (x, _ = "", v = "", k = "&") => {
    n = k, r = _, o = void 0;
    const A = (function(w) {
      const j = w.indexOf("//") !== -1, L = w.indexOf("}") !== -1;
      if (!j && !L) return w;
      if (!j) return pa(w);
      const R = w.length;
      let C = "", S = 0, E = 0, V = 0, ne = 0, P = 0, re = !1;
      for (; E < R; ) {
        const $ = w.charCodeAt(E);
        if ($ !== 34 && $ !== 39 || Pu(w, E)) if (V === 0) if ($ === Cn && E + 1 < R && w.charCodeAt(E + 1) === 42) {
          for (E += 2; E + 1 < R && (w.charCodeAt(E) !== 42 || w.charCodeAt(E + 1) !== Cn); ) E++;
          E += 2;
        } else if ($ !== 40) if ($ !== 41) if (ne > 0) E++;
        else if ($ === 42 && E + 1 < R && w.charCodeAt(E + 1) === Cn) C += w.substring(S, E), E += 2, S = E, re = !0;
        else if ($ === Cn && E + 1 < R && w.charCodeAt(E + 1) === Cn) {
          for (C += w.substring(S, E); E < R && w.charCodeAt(E) !== 10; ) E++;
          S = E, re = !0;
        } else $ === 123 ? P++ : $ === 125 && P--, E++;
        else ne > 0 && ne--, E++;
        else ne++, E++;
        else E++;
        else V === 0 ? V = $ : V === $ && (V = 0), E++;
      }
      return re ? (S < R && (C += w.substring(S)), P === 0 ? C : pa(C)) : P === 0 ? w : pa(w);
    })(x);
    let T = jg(v || _ ? v + " " + _ + " { " + A + " }" : A);
    return e.namespace && (T = Mu(T, e.namespace)), d = [], Po(T, u), d;
  }, m = e;
  let h = Pa;
  for (let x = 0; x < t.length; x++) t[x].name || ro(15), h = Rn(h, t[x].name);
  return m != null && m.namespace && (h = Rn(h, m.namespace)), m != null && m.prefix && (h = Rn(h, "p")), p.hash = h !== Pa ? h.toString() : "", p;
}
const Oy = new ti(), Cy = Ay(), zu = te.createContext({ shouldForwardProp: void 0, styleSheet: Oy, stylis: Cy, stylisPlugins: void 0 });
zu.Consumer;
function Ey() {
  return te.useContext(zu);
}
const $u = te.createContext(void 0);
$u.Consumer;
const Vl = Object.prototype.hasOwnProperty, ma = {};
function Ny(e, t) {
  const n = typeof e != "string" ? "sc" : Su(e);
  ma[n] = (ma[n] || 0) + 1;
  const r = n + "-" + Zg(Qo + n + ma[n]);
  return t ? t + "-" + r : r;
}
let ha;
function Ry(e, t, n) {
  const r = Eu(e), o = e, i = !No(e), { attrs: c = rs, componentId: d = Ny(t.displayName, t.parentComponentId), displayName: u = Jg(e) } = t, p = t.displayName && t.componentId ? Su(t.displayName) + "-" + t.componentId : t.componentId || d, m = r && o.attrs ? o.attrs.concat(c).filter(Boolean) : c;
  let { shouldForwardProp: h } = t;
  if (r && o.shouldForwardProp) {
    const k = o.shouldForwardProp;
    if (t.shouldForwardProp) {
      const A = t.shouldForwardProp;
      h = (T, w) => k(T, w) && A(T, w);
    } else h = k;
  }
  const x = new _y(n, p, r ? o.componentStyle : void 0);
  function _(k, A) {
    return (function(T, w, j) {
      const { attrs: L, componentStyle: R, defaultProps: C, foldedComponentIds: S, styledComponentId: E, target: V } = T, ne = te.useContext($u), P = Ey(), re = T.shouldForwardProp || P.shouldForwardProp;
      se.env.NODE_ENV !== "production" && te.useDebugValue && te.useDebugValue(E);
      const $ = Gg(w, ne, C) || er;
      let fe, oe;
      {
        const Ae = te.useRef(null), W = Ae.current;
        if (W !== null && W[1] === $ && W[2] === P.styleSheet && W[3] === P.stylis && W[7] === R && (function(Oe, G, Y) {
          const U = Oe, q = G;
          let I = 0;
          for (const De in q) if (Vl.call(q, De) && (I++, U[De] !== q[De])) return !1;
          return I === Y;
        })(W[0], w, W[4])) fe = W[5], oe = W[6];
        else {
          fe = (function(G, Y, U) {
            const q = Object.assign(Object.assign({}, Y), { className: void 0, theme: U }), I = G.length > 1;
            for (let De = 0; De < G.length; De++) {
              const bt = G[De], ot = ei(bt) ? bt(I ? Object.assign({}, q) : q) : bt;
              for (const Ce in ot) Ce === "className" ? q.className = Vr(q.className, ot[Ce]) : Ce === "style" ? q.style = Object.assign(Object.assign({}, q.style), ot[Ce]) : Ce in Y && Y[Ce] === void 0 || (q[Ce] = ot[Ce]);
            }
            return "className" in Y && typeof Y.className == "string" && (q.className = Vr(q.className, Y.className)), q;
          })(L, w, $), oe = (function(G, Y, U, q) {
            const I = G.generateAndInjectStyles(Y, U, q);
            return se.env.NODE_ENV !== "production" && te.useDebugValue && te.useDebugValue(I), I;
          })(R, fe, P.styleSheet, P.stylis);
          let Oe = 0;
          for (const G in w) Vl.call(w, G) && Oe++;
          Ae.current = [w, $, P.styleSheet, P.stylis, Oe, fe, oe, R];
        }
      }
      se.env.NODE_ENV !== "production" && T.warnTooManyClasses && T.warnTooManyClasses(oe);
      const Fe = fe.as || V, de = (function(Ae, W, Oe, G) {
        const Y = {};
        for (const U in Ae) Ae[U] === void 0 || U[0] === "$" || U === "as" || U === "theme" && Ae.theme === Oe || (U === "forwardedAs" ? Y.as = Ae.forwardedAs : G && !G(U, W) || (Y[U] = Ae[U], G || se.env.NODE_ENV !== "development" || vg(U) || (ha || (ha = /* @__PURE__ */ new Set())).has(U) || !No(W) || W.includes("-") || (ha.add(U), console.warn(`styled-components: it looks like an unknown prop "${U}" is being sent through to the DOM, which will likely trigger a React console error. If you would like automatic filtering of unknown props, you can opt-into that behavior via \`<StyleSheetManager shouldForwardProp={...}>\` (connect an API like \`@emotion/is-prop-valid\`) or consider using transient props (\`$\` prefix for automatic filtering.)`))));
        return Y;
      })(fe, Fe, $, re);
      let yt = Vr(S, E);
      return oe && (yt += " " + oe), fe.className && (yt += " " + fe.className), de[No(Fe) && Fe.includes("-") ? "class" : "className"] = yt, j && (de.ref = j), Jl(Fe, de);
    })(v, k, A);
  }
  _.displayName = u;
  let v = te.forwardRef(_);
  return v.attrs = m, v.componentStyle = x, v.displayName = u, v.shouldForwardProp = h, v.foldedComponentIds = r ? Vr(o.foldedComponentIds, o.styledComponentId) : "", v.styledComponentId = p, v.target = r ? o.target : e, Object.defineProperty(v, "defaultProps", { get() {
    return this._foldedDefaultProps;
  }, set(k) {
    this._foldedDefaultProps = r ? (function(A, ...T) {
      for (const w of T) Ma(A, w, !0);
      return A;
    })({}, o.defaultProps, k) : k;
  } }), se.env.NODE_ENV !== "production" && (Vg(u, p), v.warnTooManyClasses = /* @__PURE__ */ ((k, A) => {
    let T = {}, w = !1;
    return (j) => {
      !w && (T[j] = !0, Object.keys(T).length >= 200) && (console.warn(`Over 200 classes were generated for component ${k}${A ? ` with the id of "${A}"` : ""}.
Consider using the attrs method, together with a style object for frequently changed styles.
Example:
  const Component = styled.div.attrs(props => ({
    style: {
      background: props.background,
    },
  }))\`width: 100%;\`

  <Component />`), w = !0, T = {});
    };
  })(u, p)), Nu(v, () => `.${v.styledComponentId}`), i && Cu(v, e, { attrs: !0, componentStyle: !0, displayName: !0, foldedComponentIds: !0, shouldForwardProp: !0, styledComponentId: !0, target: !0 }), v;
}
var Ly = /* @__PURE__ */ new Set(["a", "abbr", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "blockquote", "body", "button", "br", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "menu", "meter", "nav", "object", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "slot", "small", "span", "strong", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "foreignObject", "g", "image", "line", "linearGradient", "marker", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "switch", "symbol", "text", "textPath", "tspan", "use"]);
function Gl(e, t) {
  const n = [e[0]];
  for (let r = 0, o = t.length; r < o; r += 1) n.push(t[r], e[r + 1]);
  return n;
}
const Yl = (e) => (Lu.add(e), e);
function Iy(e, ...t) {
  if (ei(e) || zn(e)) return Yl(Ln(Gl(rs, [e, ...t])));
  const n = e;
  return t.length === 0 && n.length === 1 && typeof n[0] == "string" ? Ln(n) : Yl(Ln(Gl(n, t)));
}
function Fa(e, t, n = er) {
  if (!t) throw ro(1, t);
  const r = (o, ...i) => e(t, n, Iy(o, ...i));
  return r.attrs = (o) => Fa(e, t, Object.assign(Object.assign({}, n), { attrs: Array.prototype.concat(n.attrs, o).filter(Boolean) })), r.withConfig = (o) => Fa(e, t, Object.assign(Object.assign({}, n), o)), r;
}
const Fu = (e) => Fa(Ry, e), ni = Fu;
Ly.forEach((e) => {
  ni[e] = Fu(e);
});
se.env.NODE_ENV !== "production" && typeof navigator < "u" && navigator.product === "ReactNative" && console.warn(`It looks like you've imported 'styled-components' on React Native.
Perhaps you're looking to import 'styled-components/native'?
Read more about this at https://styled-components.com/docs/basics#react-native`);
const ho = `__sc-${Mn}__`;
se.env.NODE_ENV !== "production" && se.env.NODE_ENV !== "test" && typeof window < "u" && (window[ho] || (window[ho] = 0), window[ho] === 1 && console.warn(`It looks like there are several instances of 'styled-components' initialized in this application. This may cause dynamic styles to not render properly, errors during the rehydration process, a missing theme prop, and makes your application bigger without good reason.

See https://styled-components.com/docs/faqs#why-am-i-getting-a-warning-about-several-instances-of-module-on-the-page for more info.`), window[ho] += 1);
const jy = ni.section``, Dy = (e, t, n) => ({
  id: t,
  imageSource: e.imageUrl,
  imageAltText: e.imageAltText,
  title: e.title,
  content: e.content,
  buttons: [
    {
      ariaLabel: n.text,
      color: n.color,
      label: n.text,
      size: n.size,
      href: e.buttonLink
    }
  ],
  cardLink: e.eventButtonUrl || (e == null ? void 0 : e.buttonLink)
}), Py = ({ cardButton: e }) => {
  const { feeds: t } = Ua(qo), n = t == null ? void 0 : t.map(
    (r, o) => Dy(r, o, e)
  );
  return /* @__PURE__ */ Te.jsx(jy, { children: /* @__PURE__ */ Te.jsx(
    au,
    {
      width: "auto",
      cardType: "news",
      perView: "3",
      cardItems: n || []
    }
  ) });
}, Uu = ({ cardButton: e, ...t }) => (Ot(() => {
  typeof window < "u" && Qa({
    packageName: "component-news",
    component: "CardCarouselNews",
    type: "NA",
    configuration: {
      cardButton: e,
      props: t
    }
  });
}, []), // Calling the high order component that fetches the data
/* @__PURE__ */ Te.jsx(Un, { ...t, children: /* @__PURE__ */ Te.jsx(
  Py,
  {
    cardButton: { ...Jr.cardButton, ...e }
  }
) }));
Uu.propTypes = Un.propTypes;
const Hu = (e = "") => (e == null ? void 0 : e.length) === 0 ? [] : e.split("|").map((n) => ({
  label: n
})).filter((n) => n), My = ni.section`
  .c-card {
    height: 100%;
  }
`, zy = (e, t, n) => /* @__PURE__ */ Te.jsx(
  "div",
  {
    className: "col col-12 col-md-6 col-lg-4 cards-items-container",
    children: /* @__PURE__ */ Te.jsx(
      qt,
      {
        type: "news",
        eventFormat: "inline",
        eventLocation: e.location,
        clickable: !!e.buttonLink,
        title: e.title,
        body: `<p class="card-text text-dark">${e.content}</p>`,
        image: e.imageUrl,
        imageAltText: e.imageAltText,
        linkLabel: e.eventButtonText,
        linkUrl: e.eventButtonUrl || e.buttonLink,
        buttons: [
          {
            ariaLabel: t.text,
            color: t.color,
            label: t.text,
            size: t.size,
            href: e.buttonLink
          }
        ],
        tags: n ? [] : Hu(e == null ? void 0 : e.interests),
        cardLink: e.eventButtonUrl || (e == null ? void 0 : e.buttonLink)
      }
    )
  },
  e.id
), $y = ({ cardButton: e, hideTags: t }) => {
  const { feeds: n } = Ua(qo), r = t === !0 || t === "true";
  return /* @__PURE__ */ Te.jsx(My, { className: "row row-spaced", "data-testid": "grid-view-container", children: n == null ? void 0 : n.map((o, i) => /* @__PURE__ */ Te.jsx(te.Fragment, { children: zy(o, e, r) }, i)) });
}, Bu = ({ cardButton: e, hideTags: t = !0, ...n }) => (Ot(() => {
  typeof window < "u" && Qa({
    packageName: "component-news",
    component: "CardGridNews",
    type: "NA",
    configuration: {
      cardButton: e,
      ...n
    }
  });
}, []), // Calling the high order component that fetch the data
/* @__PURE__ */ Te.jsx(Un, { ...n, children: /* @__PURE__ */ Te.jsx(
  $y,
  {
    cardButton: { ...Jr.cardButton, ...e },
    hideTags: t
  }
) }));
Bu.propTypes = {
  ...Un.propTypes,
  cardButton: qc,
  hideTags: Me.oneOf(["true", "false", !0, !1])
};
const Fy = ni.section``, Uy = (e, t, n) => /* @__PURE__ */ Te.jsx("div", { className: "card card-hover cards-items-container", children: /* @__PURE__ */ Te.jsx(
  qt,
  {
    type: "news",
    horizontal: !0,
    eventFormat: "inline",
    eventLocation: e.location,
    clickable: !!e.buttonLink,
    title: e.title,
    body: `<p class="card-text text-dark">${e.content}</p>`,
    image: e.imageUrl,
    imageAltText: e.imageAltText,
    linkLabel: e.eventButtonText,
    linkUrl: e.eventButtonUrl || (e == null ? void 0 : e.buttonLink),
    buttons: [
      {
        ariaLabel: t.text,
        color: t.color,
        label: t.text,
        size: t.size,
        href: e.buttonLink
      }
    ],
    tags: n ? [] : Hu(e == null ? void 0 : e.interests),
    cardLink: e.eventButtonUrl || (e == null ? void 0 : e.buttonLink)
  }
) }, e.id), Hy = ({ cardButton: e, hideTags: t }) => {
  const { feeds: n } = Ua(qo), r = t === !0 || t === "true";
  return /* @__PURE__ */ Te.jsx(Fy, { className: "row-spaced", "data-testid": "list-view-container", children: n == null ? void 0 : n.map((o, i) => /* @__PURE__ */ Te.jsx(te.Fragment, { children: Uy(o, e, r) }, i)) });
}, Wu = ({ cardButton: e, hideTags: t = !0, ...n }) => (Ot(() => {
  typeof window < "u" && Qa({
    packageName: "component-news",
    component: "CardListlNews",
    type: "NA",
    configuration: {
      cardButton: e,
      ...n
    }
  });
}, []), // Calling the high order component that fetch the data
/* @__PURE__ */ Te.jsx(Un, { ...n, children: /* @__PURE__ */ Te.jsx(
  Hy,
  {
    cardButton: { ...Jr.cardButton, ...e },
    hideTags: t
  }
) }));
Wu.propTypes = {
  ...Un.propTypes,
  feedCardButtonShape: qc,
  hideTags: Me.oneOf(["true", "false", !0, !1])
};
const is = (e, t, n) => {
  Vu(n).render(te.createElement(e, t));
}, qy = ({ targetSelector: e, props: t }) => {
  is(Bu, t, document.querySelector(e));
}, Vy = ({ targetSelector: e, props: t }) => {
  is(Wu, t, document.querySelector(e));
}, Gy = ({ targetSelector: e, props: t }) => {
  is(Uu, t, document.querySelector(e));
};
export {
  Uu as CardCarouselNews,
  Bu as CardGridNews,
  Wu as CardListlNews,
  Gy as initCardCarouselNewsComponent,
  qy as initCardGridNewsComponent,
  Vy as initCardListNewsComponent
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
