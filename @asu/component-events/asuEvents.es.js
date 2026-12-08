import ae, { forwardRef as be, createContext as lu, useState as Vt, useRef as io, useId as Sl, useCallback as Qi, useEffect as Xt, Children as kl, isValidElement as _l, createElement as Tl, useContext as Al } from "react";
import { createRoot as cu } from "react-dom/client";
function uu(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var ci = { exports: {} }, _r = {};
var $a;
function du() {
  if ($a) return _r;
  $a = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function n(r, o, l) {
    var u = null;
    if (l !== void 0 && (u = "" + l), o.key !== void 0 && (u = "" + o.key), "key" in o) {
      l = {};
      for (var p in o)
        p !== "key" && (l[p] = o[p]);
    } else l = o;
    return o = l.ref, {
      $$typeof: e,
      type: r,
      key: u,
      ref: o !== void 0 ? o : null,
      props: l
    };
  }
  return _r.Fragment = t, _r.jsx = n, _r.jsxs = n, _r;
}
var za;
function pu() {
  return za || (za = 1, ci.exports = du()), ci.exports;
}
var Ge = pu();
function Fa(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function fu(e) {
  if (Array.isArray(e)) return e;
}
function mu(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, o, l, u, p = [], d = !0, m = !1;
    try {
      if (l = (n = n.call(e)).next, t !== 0) for (; !(d = (r = l.call(n)).done) && (p.push(r.value), p.length !== t); d = !0) ;
    } catch (g) {
      m = !0, o = g;
    } finally {
      try {
        if (!d && n.return != null && (u = n.return(), Object(u) !== u)) return;
      } finally {
        if (m) throw o;
      }
    }
    return p;
  }
}
function gu() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hu(e, t) {
  return fu(e) || mu(e, t) || yu(e, t) || gu();
}
function yu(e, t) {
  if (e) {
    if (typeof e == "string") return Fa(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Fa(e, t) : void 0;
  }
}
const El = Object.entries, Ua = Object.setPrototypeOf, bu = Object.isFrozen, Ol = Object.getPrototypeOf, Cl = Object.getOwnPropertyDescriptor;
let ze = Object.freeze, Ve = Object.seal, zn = Object.create, Nl = typeof Reflect < "u" && Reflect, ea = Nl.apply, ta = Nl.construct;
ze || (ze = function(t) {
  return t;
});
Ve || (Ve = function(t) {
  return t;
});
ea || (ea = function(t, n) {
  for (var r = arguments.length, o = new Array(r > 2 ? r - 2 : 0), l = 2; l < r; l++) o[l - 2] = arguments[l];
  return t.apply(n, o);
});
ta || (ta = function(t) {
  for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
  return new t(...r);
});
const Pt = ve(Array.prototype.forEach), wu = ve(Array.prototype.lastIndexOf), Ba = ve(Array.prototype.pop), Tr = ve(Array.prototype.push), vu = ve(Array.prototype.slice), xu = ve(Array.prototype.splice), Bn = Array.isArray, ui = Rl(Set), di = ve(Set.prototype.add), Ar = ve(Set.prototype.has), vn = ve(String.prototype.toLowerCase), pi = ve(String.prototype.toString), Ha = ve(String.prototype.match), Er = ve(String.prototype.replace), Wa = ve(String.prototype.indexOf), Su = ve(String.prototype.trim), ku = ve(Number.prototype.toString), _u = ve(Boolean.prototype.toString), qa = typeof BigInt > "u" ? null : ve(BigInt.prototype.toString), Ga = typeof Symbol > "u" ? null : ve(Symbol.prototype.toString), et = ve(Object.prototype.hasOwnProperty), Or = ve(Object.prototype.toString), We = ve(RegExp.prototype.test), jt = Rl(TypeError);
function ve(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
    return ea(e, t, r);
  };
}
function Rl(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return ta(e, n);
  };
}
function K(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : vn;
  if (Ua && Ua(e, null), !Bn(t)) return e;
  let r = t.length;
  for (; r--; ) {
    let o = t[r];
    if (typeof o == "string") {
      const l = n(o);
      l !== o && (bu(t) || (t[r] = l), o = l);
    }
    e[o] = !0;
  }
  return e;
}
function Tu(e) {
  for (let t = 0; t < e.length; t++) et(e, t) || (e[t] = null);
  return e;
}
function ct(e) {
  const t = zn(null);
  for (const r of El(e)) {
    var n = hu(r, 2);
    const o = n[0], l = n[1];
    et(e, o) && (Bn(l) ? t[o] = Tu(l) : l && typeof l == "object" && l.constructor === Object ? t[o] = ct(l) : t[o] = l);
  }
  return t;
}
function Au(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return ku(e);
    case "boolean":
      return _u(e);
    case "bigint":
      return qa ? qa(e) : "0";
    case "symbol":
      return Ga ? Ga(e) : "Symbol()";
    case "undefined":
      return Or(e);
    case "function":
    case "object": {
      if (e === null) return Or(e);
      const t = e, n = dt(t, "toString");
      if (typeof n == "function") {
        const r = n(t);
        return typeof r == "string" ? r : Or(r);
      }
      return Or(e);
    }
    default:
      return Or(e);
  }
}
function dt(e, t) {
  for (; e !== null; ) {
    const r = Cl(e, t);
    if (r) {
      if (r.get) return ve(r.get);
      if (typeof r.value == "function") return ve(r.value);
    }
    e = Ol(e);
  }
  function n() {
    return null;
  }
  return n;
}
function Eu(e, t) {
  for (; e !== null; ) {
    const n = Cl(e, t);
    if (n) return n.get ? ve(n.get) : null;
    e = Ol(e);
  }
  return null;
}
function Ou(e) {
  try {
    return We(e, ""), !0;
  } catch {
    return !1;
  }
}
const Va = ze([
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
]), fi = ze([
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
]), mi = ze([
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
]), Cu = ze([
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
]), gi = ze([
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
]), Nu = ze([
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
]), Ya = ze(["#text"]), Ka = ze([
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
]), hi = ze([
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
]), Xa = ze([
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
]), Xr = ze([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), Ru = Ve(/{{[\w\W]*|^[\w\W]*}}/g), Du = Ve(/<%[\w\W]*|^[\w\W]*%>/g), Iu = Ve(/\${[\w\W]*/g), Lu = Ve(/^data-[\-\w.\u00B7-\uFFFF]+$/), Pu = Ve(/^aria-[\-\w]+$/), Za = Ve(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), ju = Ve(/^(?:\w+script|data):/i), Mu = Ve(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), $u = Ve(/^html$/i), zu = Ve(/^[a-z][.\w]*(-[.\w]+)+$/i), yi = Ve(/<[/\w!]/g), Ja = Ve(/<[/\w]/g), Fu = Ve(/<\/no(script|embed|frames)/i), Qa = Ve(/\/>/i), Ne = {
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
}, Uu = ze(K({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Bu = function() {
  return typeof window > "u" ? null : window;
}, Hu = function(t, n) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let r = null;
  const o = "data-tt-policy-suffix";
  n && n.hasAttribute(o) && (r = n.getAttribute(o));
  const l = "dompurify" + (r ? "#" + r : "");
  try {
    return t.createPolicy(l, {
      createHTML(u) {
        return u;
      },
      createScriptURL(u) {
        return u;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + l + " could not be created."), null;
  }
}, es = function() {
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
}, Bt = function(t, n, r, o) {
  return et(t, n) && Bn(t[n]) ? K(o.base ? ct(o.base) : {}, t[n], o.transform) : r;
}, bi = function(t, n, r) {
  const o = et(t, n) ? t[n] : void 0;
  return o && typeof o == "object" ? ct(o) : r();
};
function Dl() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Bu();
  const t = (a) => Dl(a);
  if (t.version = "3.4.17", t.removed = [], !e || !e.document || e.document.nodeType !== Ne.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const r = n, o = r.currentScript;
  e.DocumentFragment;
  const l = e.HTMLTemplateElement, u = e.Node, p = e.Element, d = e.NodeFilter;
  e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
  const m = e.DOMParser, g = e.trustedTypes, y = p.prototype, S = dt(y, "cloneNode"), C = dt(y, "remove"), x = dt(y, "removeAttributeNode"), k = dt(y, "nextSibling"), N = dt(y, "childNodes"), O = dt(y, "parentNode"), w = dt(y, "shadowRoot"), j = dt(y, "attributes"), I = u && u.prototype ? dt(u.prototype, "nodeType") : null, R = u && u.prototype ? dt(u.prototype, "nodeName") : null, T = u && u.prototype ? dt(u.prototype, "ownerDocument") : null, v = function(i) {
    return I ? I(i) : i.nodeType;
  }, A = function(i) {
    return R ? R(i) : i.nodeName;
  }, G = Eu(y, "namespaceURI"), ne = function(i) {
    return G ? G(i) : i.namespaceURI;
  };
  if (typeof l == "function") {
    const a = n.createElement("template");
    a.content && a.content.ownerDocument && (n = a.content.ownerDocument);
  }
  let P, re = "", z, fe = !1, oe = 0;
  const $e = function() {
    if (oe > 0) throw jt('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, pe = function(i) {
    $e(), oe++;
    try {
      return P.createHTML(i);
    } finally {
      oe--;
    }
  }, gt = function(i) {
    $e(), oe++;
    try {
      return P.createScriptURL(i);
    } finally {
      oe--;
    }
  }, Te = function() {
    return fe || (z = Hu(g, o), fe = !0), z;
  }, W = n, Ae = W.implementation, V = W.createNodeIterator, Y = W.createDocumentFragment, U = W.getElementsByTagName, q = r.importNode;
  let D = es();
  t.isSupported = typeof El == "function" && typeof O == "function" && Ae && Ae.createHTMLDocument !== void 0;
  const Le = Ru, ht = Du, nt = Iu, Ee = Lu, Fo = Pu, Uo = ju, Xn = Mu, Bo = zu;
  let Zn = Za, M = null;
  const Zt = K({}, [
    ...Va,
    ...fi,
    ...mi,
    ...gi,
    ...Ya
  ]);
  let $ = null;
  const Jt = K({}, [
    ...Ka,
    ...hi,
    ...Xa,
    ...Xr
  ]);
  let Oe = Object.seal(zn(null, {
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
  })), yt = null, Jn = null;
  const Ue = Object.seal(zn(null, {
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
  let Qn = !0, Qt = !0, er = !1, en = !0, Pe = !1, Xe = !0, Ze = !1, tn = !1, At = null, Et = null, nn = !1, rt = !1, Ot = !1, Ct = !1, tr = !0, nr = !1;
  const rr = "user-content-";
  let rn = !0, on = !1, Je = null, ot = {}, Qe = null;
  const or = K({}, [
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
  let ir = null;
  const ar = K({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let sr = null;
  const lr = K({}, [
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
  ]), Nt = "http://www.w3.org/1998/Math/MathML", Rt = "http://www.w3.org/2000/svg", Ce = "http://www.w3.org/1999/xhtml";
  let it = Ce, an = !1, sn = null;
  const Ho = K({}, [
    Nt,
    Rt,
    Ce
  ], pi), cr = ze([
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]);
  let ln = K({}, cr);
  const ur = ze(["annotation-xml"]);
  let cn = K({}, ur);
  const Wo = K({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let bt = null;
  const qo = ["application/xhtml+xml", "text/html"], Go = "text/html";
  let F = null, at = null;
  const Vo = n.createElement("form"), dr = function(i) {
    return i instanceof RegExp || i instanceof Function;
  }, un = function() {
    let i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (at && at === i) return;
    (!i || typeof i != "object") && (i = {}), i = ct(i), bt = qo.indexOf(i.PARSER_MEDIA_TYPE) === -1 ? Go : i.PARSER_MEDIA_TYPE, F = bt === "application/xhtml+xml" ? pi : vn, M = Bt(i, "ALLOWED_TAGS", Zt, { transform: F }), $ = Bt(i, "ALLOWED_ATTR", Jt, { transform: F }), sn = Bt(i, "ALLOWED_NAMESPACES", Ho, { transform: pi }), sr = Bt(i, "ADD_URI_SAFE_ATTR", lr, {
      transform: F,
      base: lr
    }), ir = Bt(i, "ADD_DATA_URI_TAGS", ar, {
      transform: F,
      base: ar
    }), Qe = Bt(i, "FORBID_CONTENTS", or, { transform: F }), yt = Bt(i, "FORBID_TAGS", ct({}), { transform: F }), Jn = Bt(i, "FORBID_ATTR", ct({}), { transform: F }), ot = et(i, "USE_PROFILES") ? i.USE_PROFILES && typeof i.USE_PROFILES == "object" ? ct(i.USE_PROFILES) : i.USE_PROFILES : !1, Qn = i.ALLOW_ARIA_ATTR !== !1, Qt = i.ALLOW_DATA_ATTR !== !1, er = i.ALLOW_UNKNOWN_PROTOCOLS || !1, en = i.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Pe = i.SAFE_FOR_TEMPLATES || !1, Xe = i.SAFE_FOR_XML !== !1, Ze = i.WHOLE_DOCUMENT || !1, rt = i.RETURN_DOM || !1, Ot = i.RETURN_DOM_FRAGMENT || !1, Ct = i.RETURN_TRUSTED_TYPE || !1, nn = i.FORCE_BODY || !1, tr = i.SANITIZE_DOM !== !1, nr = i.SANITIZE_NAMED_PROPS || !1, rn = i.KEEP_CONTENT !== !1, on = i.IN_PLACE || !1, Zn = Ou(i.ALLOWED_URI_REGEXP) ? i.ALLOWED_URI_REGEXP : Za, it = typeof i.NAMESPACE == "string" ? i.NAMESPACE : Ce, ln = bi(i, "MATHML_TEXT_INTEGRATION_POINTS", () => K({}, cr)), cn = bi(i, "HTML_INTEGRATION_POINTS", () => K({}, ur));
    const c = bi(i, "CUSTOM_ELEMENT_HANDLING", () => zn(null));
    if (Oe = zn(null), et(c, "tagNameCheck") && dr(c.tagNameCheck) && (Oe.tagNameCheck = c.tagNameCheck), et(c, "attributeNameCheck") && dr(c.attributeNameCheck) && (Oe.attributeNameCheck = c.attributeNameCheck), et(c, "allowCustomizedBuiltInElements") && typeof c.allowCustomizedBuiltInElements == "boolean" && (Oe.allowCustomizedBuiltInElements = c.allowCustomizedBuiltInElements), Ve(Oe), Pe && (Qt = !1), Ot && (rt = !0), ot && (M = K({}, Ya), $ = zn(null), ot.html === !0 && (K(M, Va), K($, Ka)), ot.svg === !0 && (K(M, fi), K($, hi), K($, Xr)), ot.svgFilters === !0 && (K(M, mi), K($, hi), K($, Xr)), ot.mathMl === !0 && (K(M, gi), K($, Xa), K($, Xr))), Ue.tagCheck = null, Ue.attributeCheck = null, et(i, "ADD_TAGS") && (typeof i.ADD_TAGS == "function" ? Ue.tagCheck = i.ADD_TAGS : Bn(i.ADD_TAGS) && (M === Zt && (M = ct(M)), K(M, i.ADD_TAGS, F))), et(i, "ADD_ATTR") && (typeof i.ADD_ATTR == "function" ? Ue.attributeCheck = i.ADD_ATTR : Bn(i.ADD_ATTR) && ($ === Jt && ($ = ct($)), K($, i.ADD_ATTR, F))), et(i, "ADD_FORBID_CONTENTS") && Bn(i.ADD_FORBID_CONTENTS) && (Qe === or && (Qe = ct(Qe)), K(Qe, i.ADD_FORBID_CONTENTS, F)), rn && (M["#text"] = !0), Ze && K(M, [
      "html",
      "head",
      "body"
    ]), M.table && (K(M, ["tbody"]), delete yt.tbody), i.TRUSTED_TYPES_POLICY) {
      if (typeof i.TRUSTED_TYPES_POLICY.createHTML != "function") throw jt('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof i.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw jt('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const f = P;
      P = i.TRUSTED_TYPES_POLICY;
      try {
        re = pe("");
      } catch (h) {
        throw P = f, h;
      }
    } else i.TRUSTED_TYPES_POLICY === null ? (P = void 0, re = "") : (P === void 0 && (P = Te()), P && typeof re == "string" && (re = pe("")));
    ze && ze(i), at = i;
  }, pr = K({}, [
    ...fi,
    ...mi,
    ...Cu
  ]), fr = K({}, [...gi, ...Nu]), Yo = function(i, c, f) {
    return c.namespaceURI === Ce ? i === "svg" : c.namespaceURI === Nt ? i === "svg" && (f === "annotation-xml" || ln[f]) : !!pr[i];
  }, Ko = function(i, c, f) {
    return c.namespaceURI === Ce ? i === "math" : c.namespaceURI === Rt ? i === "math" && cn[f] : !!fr[i];
  }, Xo = function(i, c, f) {
    return c.namespaceURI === Rt && !cn[f] || c.namespaceURI === Nt && !ln[f] ? !1 : !fr[i] && (Wo[i] || !pr[i]);
  }, Zo = function(i) {
    const c = ne(i), f = vn(A(i)), h = O(i);
    let _, E;
    return h && v(h) === Ne.element ? (_ = { namespaceURI: ne(h) }, E = vn(A(h))) : (_ = { namespaceURI: it }, E = "template"), sn[c] ? c === Rt ? Yo(f, _, E) : c === Nt ? Ko(f, _, E) : c === Ce ? Xo(f, _, E) : !!(bt === "application/xhtml+xml" && sn[c]) : !1;
  }, Ke = function(i) {
    Tr(t.removed, { element: i });
    try {
      O(i).removeChild(i);
    } catch {
      if (C(i), !O(i)) throw jt("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, mr = function(i, c, f) {
    try {
      x(i, c);
    } catch {
      try {
        i.removeAttribute(f);
      } catch {
      }
    }
  }, dn = function(i) {
    fn(i);
    const c = N(i);
    c && Pt(vu(c), (h) => {
      try {
        C(h);
      } catch {
      }
    });
    const f = v(i) === Ne.element ? j(i) : null;
    if (f) for (let h = f.length - 1; h >= 0; --h) {
      const _ = f[h], E = _ && _.name;
      typeof E == "string" && mr(i, _, E);
    }
  }, st = function(i, c, f) {
    if (!f) try {
      f = c.getAttributeNode(i);
    } catch {
      f = null;
    }
    Tr(t.removed, {
      attribute: f || null,
      from: c
    });
    try {
      f ? x(c, f) : c.removeAttribute(i);
    } catch {
      try {
        c.removeAttribute(i);
      } catch {
      }
    }
    if (i === "is")
      if (rt || Ot) try {
        Ke(c);
      } catch {
      }
      else try {
        c.setAttribute(i, "");
      } catch {
      }
  }, gr = function(i) {
    const c = j(i);
    if (c)
      for (let f = c.length - 1; f >= 0; --f) {
        const h = c[f], _ = h && h.name;
        typeof _ != "string" || $[F(_)] || mr(i, h, _);
      }
  }, pn = function(i, c) {
    let f = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const h = [i];
    for (; h.length > 0; ) {
      const _ = h.pop();
      if (c(_) === !1) continue;
      if (f && v(_) === Ne.element) {
        const L = w(_);
        Be(L) && h.push(L);
      }
      const E = N(_);
      if (E) for (let L = E.length - 1; L >= 0; --L) h.push(E[L]);
    }
  }, fn = function(i) {
    pn(i, (c) => {
      v(c) === Ne.element && gr(c);
    });
  }, mn = function(i) {
    const c = [];
    return pn(i, (f) => {
      c.push(f);
    }, !0), c;
  }, Jo = function(i, c) {
    const f = ui();
    Pt(mn(i), (h) => {
      v(h) === Ne.element && di(f, h);
    }), Pt(c, (h) => {
      v(h) === Ne.element && !Ar(f, h) && gr(h);
    });
  }, hr = function(i, c) {
    let f = !1;
    return Pt(t.removed, (h) => {
      h.element && (f = f || h.element === i, fn(h.element));
    }), Jo(i, c), f;
  }, Qo = 8, ei = function(i, c) {
    const f = Je;
    let h = null;
    const _ = () => (h || (h = ui(), Pt(c, (E) => {
      di(h, E);
    })), h);
    for (let E = 0; ; E++) {
      const L = mn(i), ie = [i];
      let _e = !1;
      if (Pt(L, (ee) => {
        v(ee) === Ne.documentFragment ? Tr(ie, ee) : !_e && !Ar(f, ee) && (_e = Ar(_(), ee));
      }), !_e) return;
      if (E >= Qo) throw jt("the tree kept changing during in-place sanitization; refusing to return it");
      Pt(ie, (ee, me) => {
        ti(ee, me > 0, i, _());
      });
    }
  }, ti = function(i, c, f, h) {
    const _ = gn(i);
    let E;
    for (; E = _.nextNode(); )
      !Ar(h, E) || Ar(Je, E) || (c && ke(D.uponSanitizeShadowNode, E, null), yn(E, f), bn(E, f), Be(E.content) && vt(E.content));
  }, ni = function(i) {
    Je && di(Je, i);
  }, yr = function(i, c) {
    return Xe ? i === "patchsrc" ? !0 : i === "for" && c !== "label" && c !== "output" : !1;
  }, ri = function(i) {
    Xe && pn(i, (c) => {
      const f = v(c);
      if (f === Ne.processingInstruction || f === Ne.comment && We(Ja, c.data)) {
        try {
          C(c);
        } catch {
        }
        return !1;
      }
      if (f === Ne.element) {
        const h = c, _ = F(A(c));
        try {
          h.hasAttribute && h.hasAttribute("patchsrc") && h.removeAttribute("patchsrc"), h.hasAttribute && h.hasAttribute("for") && yr("for", _) && h.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, br = function(i) {
    let c = null, f = null;
    if (nn) i = "<remove></remove>" + i;
    else {
      const E = Ha(i, /^[\r\n\t ]+/);
      f = E && E[0];
    }
    bt === "application/xhtml+xml" && it === Ce && (i = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + i + "</body></html>");
    const h = P ? pe(i) : i;
    if (it === Ce) try {
      c = new m().parseFromString(h, bt);
    } catch {
    }
    if (!c || !c.documentElement) {
      c = Ae.createDocument(it, "template", null);
      try {
        c.documentElement.innerHTML = an ? re : h;
      } catch {
      }
    }
    const _ = c.body || c.documentElement;
    return i && f && _.insertBefore(n.createTextNode(f), _.childNodes[0] || null), it === Ce ? U.call(c, Ze ? "html" : "body")[0] : Ze ? c.documentElement : _;
  }, gn = function(i) {
    const c = T ? T(i) : i.ownerDocument;
    return V.call(c || i, i, d.SHOW_ELEMENT | d.SHOW_COMMENT | d.SHOW_TEXT | d.SHOW_PROCESSING_INSTRUCTION | d.SHOW_CDATA_SECTION, null);
  }, Dt = function(i) {
    return i = Er(i, Le, " "), i = Er(i, ht, " "), i = Er(i, nt, " "), i;
  }, hn = function(i) {
    var c;
    wr(i);
    const f = (c = i.querySelectorAll) === null || c === void 0 ? void 0 : c.call(i, "template");
    f && Pt(f, (h) => {
      Be(h.content) && hn(h.content);
    });
  }, wr = function(i) {
    i.normalize();
    const c = T ? T(i) : i.ownerDocument, f = V.call(c || i, i, d.SHOW_TEXT | d.SHOW_COMMENT | d.SHOW_CDATA_SECTION | d.SHOW_PROCESSING_INSTRUCTION, null);
    let h = f.nextNode();
    for (; h; )
      h.data = Dt(h.data), h = f.nextNode();
  }, It = function(i) {
    const c = R ? R(i) : null;
    return typeof c != "string" || F(c) !== "form" ? !1 : typeof i.nodeName != "string" || typeof i.textContent != "string" || typeof i.removeChild != "function" || i.attributes !== j(i) || typeof i.removeAttribute != "function" || typeof i.removeAttributeNode != "function" || typeof i.getAttributeNode != "function" || typeof i.setAttribute != "function" || typeof i.namespaceURI != "string" || typeof i.insertBefore != "function" || typeof i.hasChildNodes != "function" || i.nodeType !== I(i) || i.childNodes !== N(i);
  }, Be = function(i) {
    if (!I || typeof i != "object" || i === null) return !1;
    try {
      return I(i) === Ne.documentFragment;
    } catch {
      return !1;
    }
  }, wt = function(i) {
    if (!I || typeof i != "object" || i === null) return !1;
    try {
      return typeof I(i) == "number";
    } catch {
      return !1;
    }
  };
  function ke(a, i, c) {
    a.length !== 0 && Pt(a, (f) => {
      f.call(t, i, c, at);
    });
  }
  const oi = function(i, c) {
    return !!(Xe && i.hasChildNodes() && !wt(i.firstElementChild) && We(yi, i.textContent) && We(yi, i.innerHTML) || Xe && Uu[c] && v(i) === Ne.element && ne(i) === Ce && (wt(i.firstElementChild) || typeof i.textContent == "string" && We(yi, i.textContent)) || i.nodeType === Ne.processingInstruction || Xe && i.nodeType === Ne.comment && We(Ja, i.data));
  }, Lt = function(i, c) {
    if (i instanceof RegExp) return We(i, c);
    if (i instanceof Function) {
      for (var f = arguments.length, h = new Array(f > 2 ? f - 2 : 0), _ = 2; _ < f; _++) h[_ - 2] = arguments[_];
      return !!i(c, ...h);
    }
    return !1;
  }, ii = function(i, c, f) {
    if (!yt[c] && Sr(c) && Lt(Oe.tagNameCheck, c)) return !1;
    if (rn && !Qe[c] && !Qe[vn(c)]) {
      const h = O(i), _ = N(i);
      if (_ && h) {
        const E = _.length;
        for (let L = E - 1; L >= 0; --L) {
          const ie = i === f ? S(_[L], !0) : _[L];
          h.insertBefore(ie, k(i));
        }
      }
    }
    return Ke(i), !0;
  }, vr = function(i, c, f, h) {
    return i.length === 0 ? c : c === f || c === h ? ct(c) : c;
  }, lt = function(i, c) {
    return i === c || O(i) !== null ? !1 : (on && fn(i), !0);
  }, yn = function(i, c) {
    if (ni(i), ke(D.beforeSanitizeElements, i, null), lt(i, c)) return !0;
    if (It(i))
      return Ke(i), !0;
    const f = F(A(i));
    if (M = vr(D.uponSanitizeElement, M, Zt, At), ke(D.uponSanitizeElement, i, {
      tagName: f,
      allowedTags: M
    }), lt(i, c)) return !0;
    if (oi(i, f))
      return Ke(i), !0;
    if (yt[f] || !(Ue.tagCheck instanceof Function && Ue.tagCheck(f)) && !M[f]) {
      const h = ii(i, f, c);
      return h === !1 && (ke(D.afterSanitizeElements, i, null), lt(i, c)) ? !0 : h;
    }
    if (v(i) === Ne.element && !Zo(i) || (f === "noscript" || f === "noembed" || f === "noframes") && We(Fu, i.innerHTML))
      return Ke(i), !0;
    if (Pe && i.nodeType === Ne.text) {
      const h = Dt(i.textContent);
      i.textContent !== h && (Tr(t.removed, { element: i.cloneNode() }), i.textContent = h);
    }
    return ke(D.afterSanitizeElements, i, null), lt(i, c);
  }, xr = function(i, c, f) {
    if (Jn[c] || yr(c, i) || tr && (c === "id" || c === "name") && (f in n || f in Vo)) return !1;
    const h = $[c] || Ue.attributeCheck instanceof Function && Ue.attributeCheck(c, i);
    return Qt && We(Ee, c) || Qn && We(Fo, c) ? !0 : h ? sr[c] || We(Zn, Er(f, Xn, "")) || (c === "src" || c === "xlink:href" || c === "href") && i !== "script" && Wa(f, "data:") === 0 && ir[i] || er && !We(Uo, Er(f, Xn, "")) ? !0 : !f : Sr(i) && Lt(Oe.tagNameCheck, i) && Lt(Oe.attributeNameCheck, c, i) || c === "is" && Oe.allowCustomizedBuiltInElements && Lt(Oe.tagNameCheck, f);
  }, ai = K({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Sr = function(i) {
    return !ai[vn(i)] && We(Bo, i);
  }, si = function(i, c, f, h) {
    if (P && typeof g == "object" && typeof g.getAttributeType == "function" && !f) switch (g.getAttributeType(i, c)) {
      case "TrustedHTML":
        return pe(h);
      case "TrustedScriptURL":
        return gt(h);
    }
    return h;
  }, li = function(i, c, f, h) {
    try {
      return f ? i.setAttributeNS(f, c, h) : i.setAttribute(c, h), It(i) ? (Ke(i), !1) : !0;
    } catch {
      return st(c, i), !1;
    }
  }, kr = function(i, c) {
    return Xe && We(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, c) ? !0 : vn(i) === "attributename" && Ha(c, "href") !== null;
  }, bn = function(i, c) {
    if (ke(D.beforeSanitizeAttributes, i, null), lt(i, c)) return;
    const f = i.attributes;
    if (!f || It(i)) return;
    $ = vr(D.uponSanitizeAttribute, $, Jt, Et);
    const h = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: $,
      forceKeepAttr: void 0
    };
    let _ = f.length;
    const E = F(i.nodeName);
    for (; _--; ) {
      const L = f[_], ie = L.name, _e = L.namespaceURI, ee = L.value, me = F(ie), we = ee;
      let He = ie === "value" ? we : Su(we), Ma = !1;
      if (h.attrName = me, h.attrValue = He, h.keepAttr = !0, h.forceKeepAttr = void 0, ke(D.uponSanitizeAttribute, i, h), He = h.attrValue, nr && (me === "id" || me === "name") && Wa(He, rr) !== 0 && (st(ie, i, L), He = rr + He, Ma = !0), kr(ie, He)) {
        st(ie, i, L);
        continue;
      }
      if (!h.forceKeepAttr) {
        if (!h.keepAttr) {
          st(ie, i, L);
          continue;
        }
        if (!en && We(Qa, He)) {
          st(ie, i, L);
          continue;
        }
        if (Pe && (He = Dt(He)), !xr(E, me, He)) {
          st(ie, i, L);
          continue;
        }
        He = si(E, me, _e, He), He !== we && li(i, ie, _e, He) && Ma && Ba(t.removed);
      }
    }
    ke(D.afterSanitizeAttributes, i, null), lt(i, c);
  }, vt = function(i) {
    let c = null;
    const f = gn(i);
    for (ke(D.beforeSanitizeShadowDOM, i, null); c = f.nextNode(); )
      if (ke(D.uponSanitizeShadowNode, c, null), yn(c, i), bn(c, i), Be(c.content) && vt(c.content), v(c) === Ne.element) {
        const h = w(c);
        Be(h) && (wn(h), vt(h));
      }
    Pe && wr(i), ke(D.afterSanitizeShadowDOM, i, null);
  }, wn = function(i) {
    const c = [{
      node: i,
      shadow: null
    }];
    for (; c.length > 0; ) {
      const f = c.pop();
      if (f.shadow) {
        vt(f.shadow);
        continue;
      }
      const h = f.node, _ = v(h) === Ne.element, E = N(h);
      if (E) for (let L = E.length - 1; L >= 0; --L) c.push({
        node: E[L],
        shadow: null
      });
      if (_) {
        const L = R ? R(h) : null;
        if (typeof L == "string" && F(L) === "template") {
          const ie = h.content;
          Be(ie) && c.push({
            node: ie,
            shadow: null
          });
        }
      }
      if (_) {
        const L = w(h);
        Be(L) && c.push({
          node: null,
          shadow: L
        }, {
          node: L,
          shadow: null
        });
      }
    }
  };
  return t.sanitize = function(a) {
    let i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, c = null, f = null, h = null, _ = null;
    if (an = !a, an && (a = "<!-->"), typeof a != "string" && !wt(a) && (a = Au(a), typeof a != "string"))
      throw jt("dirty is not a string, aborting");
    if (!t.isSupported) return a;
    tn ? (M = At, $ = Et) : un(i), (D.uponSanitizeElement.length > 0 || D.uponSanitizeAttribute.length > 0) && (M = ct(M)), D.uponSanitizeAttribute.length > 0 && ($ = ct($)), t.removed = [];
    const E = on && typeof a != "string" && wt(a);
    let L = [];
    const ie = Je;
    if (E) {
      ri(a);
      const me = A(a);
      if (typeof me == "string") {
        const we = F(me);
        if (!M[we] || yt[we])
          throw dn(a), jt("root node is forbidden and cannot be sanitized in-place");
      }
      if (It(a))
        throw dn(a), jt("root node is clobbered and cannot be sanitized in-place");
      L = mn(a), Je = ui();
    } else if (wt(a))
      c = br("<!---->"), f = c.ownerDocument.importNode(a, !0), f.nodeType === Ne.element && f.nodeName === "BODY" || f.nodeName === "HTML" ? c = f : c.appendChild(f), wn(c);
    else {
      if (!rt && !Pe && !Ze && a.indexOf("<") === -1) return P && Ct ? pe(a) : a;
      if (c = br(a), !c) return rt ? null : Ct ? re : "";
    }
    c && nn && Ke(c.firstChild);
    const _e = E ? a : c;
    try {
      E && wn(a);
      const me = gn(_e);
      for (; h = me.nextNode(); )
        yn(h, _e), bn(h, _e), Be(h.content) && vt(h.content);
      E && ei(a, L);
    } catch (me) {
      throw E && (dn(a), hr(a, L)), me;
    } finally {
      Je = ie;
    }
    if (E) {
      if (hr(a, L)) throw jt("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Pe && hn(a), a;
    }
    if (rt) {
      if (Pe && hn(c), Ot)
        for (_ = Y.call(c.ownerDocument); c.firstChild; ) _.appendChild(c.firstChild);
      else _ = c;
      return ($.shadowroot || $.shadowrootmode) && (_ = q.call(r, _, !0)), _;
    }
    let ee = Ze ? c.outerHTML : c.innerHTML;
    return Ze && M["!doctype"] && c.ownerDocument && c.ownerDocument.doctype && c.ownerDocument.doctype.name && We($u, c.ownerDocument.doctype.name) && (ee = "<!DOCTYPE " + c.ownerDocument.doctype.name + `>
` + ee), Pe && (ee = Dt(ee)), P && Ct ? pe(ee) : ee;
  }, t.setConfig = function() {
    let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    un(a), tn = !0, At = M, Et = $;
  }, t.clearConfig = function() {
    at = null, tn = !1, At = null, Et = null, P = z, re = "";
  }, t.isValidAttribute = function(a, i, c) {
    at || un({});
    const f = F(a), h = F(i);
    return typeof c == "string" && (kr(i, c) || !en && We(Qa, c)) ? !1 : xr(f, h, c);
  }, t.addHook = function(a, i) {
    typeof i == "function" && et(D, a) && Tr(D[a], i);
  }, t.removeHook = function(a, i) {
    if (et(D, a)) {
      if (i !== void 0) {
        const c = wu(D[a], i);
        return c === -1 ? void 0 : xu(D[a], c, 1)[0];
      }
      return Ba(D[a]);
    }
  }, t.removeHooks = function(a) {
    et(D, a) && (D[a] = []);
  }, t.removeAllHooks = function() {
    D = es();
  }, t;
}
Dl();
var wi = { exports: {} }, vi, ts;
function Wu() {
  if (ts) return vi;
  ts = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return vi = e, vi;
}
var xi, ns;
function qu() {
  if (ns) return xi;
  ns = 1;
  var e = /* @__PURE__ */ Wu();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, xi = function() {
    function r(u, p, d, m, g, y) {
      if (y !== e) {
        var S = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw S.name = "Invariant Violation", S;
      }
    }
    r.isRequired = r;
    function o() {
      return r;
    }
    var l = {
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
    return l.PropTypes = l, l;
  }, xi;
}
var rs;
function Gu() {
  return rs || (rs = 1, wi.exports = /* @__PURE__ */ qu()()), wi.exports;
}
var Vu = /* @__PURE__ */ Gu();
const te = /* @__PURE__ */ uu(Vu);
te.shape({
  event: te.string,
  action: te.string,
  name: te.string,
  region: te.string,
  section: te.string,
  component: te.string,
  type: te.string,
  text: te.string
});
const Gr = ({ children: e }) => /* @__PURE__ */ Ge.jsx(Ge.Fragment, { children: e });
Gr.propTypes = {
  children: te.oneOfType([
    te.arrayOf(te.node),
    te.node,
    te.string
  ])
};
var Si = { exports: {} };
var os;
function Yu() {
  return os || (os = 1, (function(e) {
    (function() {
      var t = {}.hasOwnProperty;
      function n() {
        for (var l = "", u = 0; u < arguments.length; u++) {
          var p = arguments[u];
          p && (l = o(l, r(p)));
        }
        return l;
      }
      function r(l) {
        if (typeof l == "string" || typeof l == "number")
          return l;
        if (typeof l != "object")
          return "";
        if (Array.isArray(l))
          return n.apply(null, l);
        if (l.toString !== Object.prototype.toString && !l.toString.toString().includes("[native code]"))
          return l.toString();
        var u = "";
        for (var p in l)
          t.call(l, p) && l[p] && (u = o(u, p));
        return u;
      }
      function o(l, u) {
        return u ? l ? l + " " + u : l + u : l;
      }
      e.exports ? (n.default = n, e.exports = n) : window.classNames = n;
    })();
  })(Si)), Si.exports;
}
Yu();
({
  ...Gr.propTypes
});
const Il = ({ children: e, className: t = "container", ...n }) => /* @__PURE__ */ Ge.jsx("div", { className: t, ...n, children: /* @__PURE__ */ Ge.jsx("div", { className: "row", children: e }) });
Il.propTypes = {
  children: Gr.propTypes.children
};
({
  ...Il.propTypes
});
Gr.propTypes.children, te.oneOf(["0", "3", "4", "6", "8", "9", "12"]);
Gr.propTypes.children;
function Ll({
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
function wa(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var is = { exports: {} }, Cr = {}, as;
function Ku() {
  if (as) return Cr;
  as = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function n(r, o, l) {
    var u = null;
    if (l !== void 0 && (u = "" + l), o.key !== void 0 && (u = "" + o.key), "key" in o) {
      l = {};
      for (var p in o)
        p !== "key" && (l[p] = o[p]);
    } else l = o;
    return o = l.ref, {
      $$typeof: e,
      type: r,
      key: u,
      ref: o !== void 0 ? o : null,
      props: l
    };
  }
  return Cr.Fragment = t, Cr.jsx = n, Cr.jsxs = n, Cr;
}
var ss;
function Xu() {
  return ss || (ss = 1, is.exports = Ku()), is.exports;
}
var b = Xu(), ls = { exports: {} }, ki, cs;
function Zu() {
  if (cs) return ki;
  cs = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return ki = e, ki;
}
var _i, us;
function Ju() {
  if (us) return _i;
  us = 1;
  var e = /* @__PURE__ */ Zu();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, _i = function() {
    function r(u, p, d, m, g, y) {
      if (y !== e) {
        var S = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw S.name = "Invariant Violation", S;
      }
    }
    r.isRequired = r;
    function o() {
      return r;
    }
    var l = {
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
    return l.PropTypes = l, l;
  }, _i;
}
var ds;
function Qu() {
  return ds || (ds = 1, ls.exports = /* @__PURE__ */ Ju()()), ls.exports;
}
var ed = /* @__PURE__ */ Qu();
const s = /* @__PURE__ */ wa(ed), td = () => {
  const [e, t] = Vt(null), [n, r] = Vt(!1), [o, l] = Vt(null), [u, p] = Vt("");
  return Xt(() => {
    u && (() => {
      l(null), r(!0);
      try {
        fetch(u).then((d) => d.json()).then((d) => {
          t(d), r(!1);
        }).catch((d) => {
          l(d), r(!1);
        });
      } catch (d) {
        l(d);
      }
    })();
  }, [u]), [{ data: e, loading: n, error: o }, p];
}, nd = (e) => (e || []).join(" ");
function ps(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function rd(e) {
  if (Array.isArray(e)) return e;
}
function od(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, o, l, u, p = [], d = !0, m = !1;
    try {
      if (l = (n = n.call(e)).next, t !== 0) for (; !(d = (r = l.call(n)).done) && (p.push(r.value), p.length !== t); d = !0) ;
    } catch (g) {
      m = !0, o = g;
    } finally {
      try {
        if (!d && n.return != null && (u = n.return(), Object(u) !== u)) return;
      } finally {
        if (m) throw o;
      }
    }
    return p;
  }
}
function id() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ad(e, t) {
  return rd(e) || od(e, t) || sd(e, t) || id();
}
function sd(e, t) {
  if (e) {
    if (typeof e == "string") return ps(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ps(e, t) : void 0;
  }
}
const Pl = Object.entries, fs = Object.setPrototypeOf, ld = Object.isFrozen, jl = Object.getPrototypeOf, Ml = Object.getOwnPropertyDescriptor;
let Fe = Object.freeze, Ye = Object.seal, Fn = Object.create, $l = typeof Reflect < "u" && Reflect, na = $l.apply, ra = $l.construct;
Fe || (Fe = function(e) {
  return e;
});
Ye || (Ye = function(e) {
  return e;
});
na || (na = function(e, t) {
  for (var n = arguments.length, r = new Array(n > 2 ? n - 2 : 0), o = 2; o < n; o++) r[o - 2] = arguments[o];
  return e.apply(t, r);
});
ra || (ra = function(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
  return new e(...n);
});
const Mt = xe(Array.prototype.forEach), cd = xe(Array.prototype.lastIndexOf), ms = xe(Array.prototype.pop), Nr = xe(Array.prototype.push), ud = xe(Array.prototype.slice), dd = xe(Array.prototype.splice), Hn = Array.isArray, Ti = zl(Set), Ai = xe(Set.prototype.add), Rr = xe(Set.prototype.has), xn = xe(String.prototype.toLowerCase), Ei = xe(String.prototype.toString), gs = xe(String.prototype.match), Dr = xe(String.prototype.replace), hs = xe(String.prototype.indexOf), pd = xe(String.prototype.trim), fd = xe(Number.prototype.toString), md = xe(Boolean.prototype.toString), ys = typeof BigInt > "u" ? null : xe(BigInt.prototype.toString), bs = typeof Symbol > "u" ? null : xe(Symbol.prototype.toString), tt = xe(Object.prototype.hasOwnProperty), Ir = xe(Object.prototype.toString), qe = xe(RegExp.prototype.test), $t = zl(TypeError);
function xe(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
    return na(e, t, r);
  };
}
function zl(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return ra(e, n);
  };
}
function X(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : xn;
  if (fs && fs(e, null), !Hn(t)) return e;
  let r = t.length;
  for (; r--; ) {
    let o = t[r];
    if (typeof o == "string") {
      const l = n(o);
      l !== o && (ld(t) || (t[r] = l), o = l);
    }
    e[o] = !0;
  }
  return e;
}
function gd(e) {
  for (let t = 0; t < e.length; t++) tt(e, t) || (e[t] = null);
  return e;
}
function ut(e) {
  const t = Fn(null);
  for (const r of Pl(e)) {
    var n = ad(r, 2);
    const o = n[0], l = n[1];
    tt(e, o) && (Hn(l) ? t[o] = gd(l) : l && typeof l == "object" && l.constructor === Object ? t[o] = ut(l) : t[o] = l);
  }
  return t;
}
function hd(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return fd(e);
    case "boolean":
      return md(e);
    case "bigint":
      return ys ? ys(e) : "0";
    case "symbol":
      return bs ? bs(e) : "Symbol()";
    case "undefined":
      return Ir(e);
    case "function":
    case "object": {
      if (e === null) return Ir(e);
      const t = e, n = pt(t, "toString");
      if (typeof n == "function") {
        const r = n(t);
        return typeof r == "string" ? r : Ir(r);
      }
      return Ir(e);
    }
    default:
      return Ir(e);
  }
}
function pt(e, t) {
  for (; e !== null; ) {
    const r = Ml(e, t);
    if (r) {
      if (r.get) return xe(r.get);
      if (typeof r.value == "function") return xe(r.value);
    }
    e = jl(e);
  }
  function n() {
    return null;
  }
  return n;
}
function yd(e, t) {
  for (; e !== null; ) {
    const n = Ml(e, t);
    if (n) return n.get ? xe(n.get) : null;
    e = jl(e);
  }
  return null;
}
function bd(e) {
  try {
    return qe(e, ""), !0;
  } catch {
    return !1;
  }
}
const ws = Fe([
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
]), Oi = Fe([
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
]), Ci = Fe([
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
]), wd = Fe([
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
]), Ni = Fe([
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
]), vd = Fe([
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
]), vs = Fe(["#text"]), xs = Fe([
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
]), Ri = Fe([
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
]), Ss = Fe([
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
]), Zr = Fe([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), xd = Ye(/{{[\w\W]*|^[\w\W]*}}/g), Sd = Ye(/<%[\w\W]*|^[\w\W]*%>/g), kd = Ye(/\${[\w\W]*/g), _d = Ye(/^data-[\-\w.\u00B7-\uFFFF]+$/), Td = Ye(/^aria-[\-\w]+$/), ks = Ye(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Ad = Ye(/^(?:\w+script|data):/i), Ed = Ye(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Od = Ye(/^html$/i), Cd = Ye(/^[a-z][.\w]*(-[.\w]+)+$/i), Di = Ye(/<[/\w!]/g), _s = Ye(/<[/\w]/g), Nd = Ye(/<\/no(script|embed|frames)/i), Ts = Ye(/\/>/i), Re = {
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
}, Rd = Fe(X({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Dd = function() {
  return typeof window > "u" ? null : window;
}, Id = function(e, t) {
  if (typeof e != "object" || typeof e.createPolicy != "function") return null;
  let n = null;
  const r = "data-tt-policy-suffix";
  t && t.hasAttribute(r) && (n = t.getAttribute(r));
  const o = "dompurify" + (n ? "#" + n : "");
  try {
    return e.createPolicy(o, {
      createHTML(l) {
        return l;
      },
      createScriptURL(l) {
        return l;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + o + " could not be created."), null;
  }
}, As = function() {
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
}, Ht = function(e, t, n, r) {
  return tt(e, t) && Hn(e[t]) ? X(r.base ? ut(r.base) : {}, e[t], r.transform) : n;
}, Ii = function(e, t, n) {
  const r = tt(e, t) ? e[t] : void 0;
  return r && typeof r == "object" ? ut(r) : n();
};
function Fl() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Dd();
  const t = (a) => Fl(a);
  if (t.version = "3.4.17", t.removed = [], !e || !e.document || e.document.nodeType !== Re.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const r = n, o = r.currentScript;
  e.DocumentFragment;
  const l = e.HTMLTemplateElement, u = e.Node, p = e.Element, d = e.NodeFilter;
  e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
  const m = e.DOMParser, g = e.trustedTypes, y = p.prototype, S = pt(y, "cloneNode"), C = pt(y, "remove"), x = pt(y, "removeAttributeNode"), k = pt(y, "nextSibling"), N = pt(y, "childNodes"), O = pt(y, "parentNode"), w = pt(y, "shadowRoot"), j = pt(y, "attributes"), I = u && u.prototype ? pt(u.prototype, "nodeType") : null, R = u && u.prototype ? pt(u.prototype, "nodeName") : null, T = u && u.prototype ? pt(u.prototype, "ownerDocument") : null, v = function(a) {
    return I ? I(a) : a.nodeType;
  }, A = function(a) {
    return R ? R(a) : a.nodeName;
  }, G = yd(y, "namespaceURI"), ne = function(a) {
    return G ? G(a) : a.namespaceURI;
  };
  if (typeof l == "function") {
    const a = n.createElement("template");
    a.content && a.content.ownerDocument && (n = a.content.ownerDocument);
  }
  let P, re = "", z, fe = !1, oe = 0;
  const $e = function() {
    if (oe > 0) throw $t('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, pe = function(a) {
    $e(), oe++;
    try {
      return P.createHTML(a);
    } finally {
      oe--;
    }
  }, gt = function(a) {
    $e(), oe++;
    try {
      return P.createScriptURL(a);
    } finally {
      oe--;
    }
  }, Te = function() {
    return fe || (z = Id(g, o), fe = !0), z;
  }, W = n, Ae = W.implementation, V = W.createNodeIterator, Y = W.createDocumentFragment, U = W.getElementsByTagName, q = r.importNode;
  let D = As();
  t.isSupported = typeof Pl == "function" && typeof O == "function" && Ae && Ae.createHTMLDocument !== void 0;
  const Le = xd, ht = Sd, nt = kd, Ee = _d, Fo = Td, Uo = Ad, Xn = Ed, Bo = Cd;
  let Zn = ks, M = null;
  const Zt = X({}, [
    ...ws,
    ...Oi,
    ...Ci,
    ...Ni,
    ...vs
  ]);
  let $ = null;
  const Jt = X({}, [
    ...xs,
    ...Ri,
    ...Ss,
    ...Zr
  ]);
  let Oe = Object.seal(Fn(null, {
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
  })), yt = null, Jn = null;
  const Ue = Object.seal(Fn(null, {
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
  let Qn = !0, Qt = !0, er = !1, en = !0, Pe = !1, Xe = !0, Ze = !1, tn = !1, At = null, Et = null, nn = !1, rt = !1, Ot = !1, Ct = !1, tr = !0, nr = !1;
  const rr = "user-content-";
  let rn = !0, on = !1, Je = null, ot = {}, Qe = null;
  const or = X({}, [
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
  let ir = null;
  const ar = X({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let sr = null;
  const lr = X({}, [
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
  ]), Nt = "http://www.w3.org/1998/Math/MathML", Rt = "http://www.w3.org/2000/svg", Ce = "http://www.w3.org/1999/xhtml";
  let it = Ce, an = !1, sn = null;
  const Ho = X({}, [
    Nt,
    Rt,
    Ce
  ], Ei), cr = Fe([
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]);
  let ln = X({}, cr);
  const ur = Fe(["annotation-xml"]);
  let cn = X({}, ur);
  const Wo = X({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let bt = null;
  const qo = ["application/xhtml+xml", "text/html"], Go = "text/html";
  let F = null, at = null;
  const Vo = n.createElement("form"), dr = function(a) {
    return a instanceof RegExp || a instanceof Function;
  }, un = function() {
    let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (at && at === a) return;
    (!a || typeof a != "object") && (a = {}), a = ut(a), bt = qo.indexOf(a.PARSER_MEDIA_TYPE) === -1 ? Go : a.PARSER_MEDIA_TYPE, F = bt === "application/xhtml+xml" ? Ei : xn, M = Ht(a, "ALLOWED_TAGS", Zt, { transform: F }), $ = Ht(a, "ALLOWED_ATTR", Jt, { transform: F }), sn = Ht(a, "ALLOWED_NAMESPACES", Ho, { transform: Ei }), sr = Ht(a, "ADD_URI_SAFE_ATTR", lr, {
      transform: F,
      base: lr
    }), ir = Ht(a, "ADD_DATA_URI_TAGS", ar, {
      transform: F,
      base: ar
    }), Qe = Ht(a, "FORBID_CONTENTS", or, { transform: F }), yt = Ht(a, "FORBID_TAGS", ut({}), { transform: F }), Jn = Ht(a, "FORBID_ATTR", ut({}), { transform: F }), ot = tt(a, "USE_PROFILES") ? a.USE_PROFILES && typeof a.USE_PROFILES == "object" ? ut(a.USE_PROFILES) : a.USE_PROFILES : !1, Qn = a.ALLOW_ARIA_ATTR !== !1, Qt = a.ALLOW_DATA_ATTR !== !1, er = a.ALLOW_UNKNOWN_PROTOCOLS || !1, en = a.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Pe = a.SAFE_FOR_TEMPLATES || !1, Xe = a.SAFE_FOR_XML !== !1, Ze = a.WHOLE_DOCUMENT || !1, rt = a.RETURN_DOM || !1, Ot = a.RETURN_DOM_FRAGMENT || !1, Ct = a.RETURN_TRUSTED_TYPE || !1, nn = a.FORCE_BODY || !1, tr = a.SANITIZE_DOM !== !1, nr = a.SANITIZE_NAMED_PROPS || !1, rn = a.KEEP_CONTENT !== !1, on = a.IN_PLACE || !1, Zn = bd(a.ALLOWED_URI_REGEXP) ? a.ALLOWED_URI_REGEXP : ks, it = typeof a.NAMESPACE == "string" ? a.NAMESPACE : Ce, ln = Ii(a, "MATHML_TEXT_INTEGRATION_POINTS", () => X({}, cr)), cn = Ii(a, "HTML_INTEGRATION_POINTS", () => X({}, ur));
    const i = Ii(a, "CUSTOM_ELEMENT_HANDLING", () => Fn(null));
    if (Oe = Fn(null), tt(i, "tagNameCheck") && dr(i.tagNameCheck) && (Oe.tagNameCheck = i.tagNameCheck), tt(i, "attributeNameCheck") && dr(i.attributeNameCheck) && (Oe.attributeNameCheck = i.attributeNameCheck), tt(i, "allowCustomizedBuiltInElements") && typeof i.allowCustomizedBuiltInElements == "boolean" && (Oe.allowCustomizedBuiltInElements = i.allowCustomizedBuiltInElements), Ye(Oe), Pe && (Qt = !1), Ot && (rt = !0), ot && (M = X({}, vs), $ = Fn(null), ot.html === !0 && (X(M, ws), X($, xs)), ot.svg === !0 && (X(M, Oi), X($, Ri), X($, Zr)), ot.svgFilters === !0 && (X(M, Ci), X($, Ri), X($, Zr)), ot.mathMl === !0 && (X(M, Ni), X($, Ss), X($, Zr))), Ue.tagCheck = null, Ue.attributeCheck = null, tt(a, "ADD_TAGS") && (typeof a.ADD_TAGS == "function" ? Ue.tagCheck = a.ADD_TAGS : Hn(a.ADD_TAGS) && (M === Zt && (M = ut(M)), X(M, a.ADD_TAGS, F))), tt(a, "ADD_ATTR") && (typeof a.ADD_ATTR == "function" ? Ue.attributeCheck = a.ADD_ATTR : Hn(a.ADD_ATTR) && ($ === Jt && ($ = ut($)), X($, a.ADD_ATTR, F))), tt(a, "ADD_FORBID_CONTENTS") && Hn(a.ADD_FORBID_CONTENTS) && (Qe === or && (Qe = ut(Qe)), X(Qe, a.ADD_FORBID_CONTENTS, F)), rn && (M["#text"] = !0), Ze && X(M, [
      "html",
      "head",
      "body"
    ]), M.table && (X(M, ["tbody"]), delete yt.tbody), a.TRUSTED_TYPES_POLICY) {
      if (typeof a.TRUSTED_TYPES_POLICY.createHTML != "function") throw $t('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof a.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw $t('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const c = P;
      P = a.TRUSTED_TYPES_POLICY;
      try {
        re = pe("");
      } catch (f) {
        throw P = c, f;
      }
    } else a.TRUSTED_TYPES_POLICY === null ? (P = void 0, re = "") : (P === void 0 && (P = Te()), P && typeof re == "string" && (re = pe("")));
    Fe && Fe(a), at = a;
  }, pr = X({}, [
    ...Oi,
    ...Ci,
    ...wd
  ]), fr = X({}, [...Ni, ...vd]), Yo = function(a, i, c) {
    return i.namespaceURI === Ce ? a === "svg" : i.namespaceURI === Nt ? a === "svg" && (c === "annotation-xml" || ln[c]) : !!pr[a];
  }, Ko = function(a, i, c) {
    return i.namespaceURI === Ce ? a === "math" : i.namespaceURI === Rt ? a === "math" && cn[c] : !!fr[a];
  }, Xo = function(a, i, c) {
    return i.namespaceURI === Rt && !cn[c] || i.namespaceURI === Nt && !ln[c] ? !1 : !fr[a] && (Wo[a] || !pr[a]);
  }, Zo = function(a) {
    const i = ne(a), c = xn(A(a)), f = O(a);
    let h, _;
    return f && v(f) === Re.element ? (h = { namespaceURI: ne(f) }, _ = xn(A(f))) : (h = { namespaceURI: it }, _ = "template"), sn[i] ? i === Rt ? Yo(c, h, _) : i === Nt ? Ko(c, h, _) : i === Ce ? Xo(c, h, _) : !!(bt === "application/xhtml+xml" && sn[i]) : !1;
  }, Ke = function(a) {
    Nr(t.removed, { element: a });
    try {
      O(a).removeChild(a);
    } catch {
      if (C(a), !O(a)) throw $t("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, mr = function(a, i, c) {
    try {
      x(a, i);
    } catch {
      try {
        a.removeAttribute(c);
      } catch {
      }
    }
  }, dn = function(a) {
    fn(a);
    const i = N(a);
    i && Mt(ud(i), (f) => {
      try {
        C(f);
      } catch {
      }
    });
    const c = v(a) === Re.element ? j(a) : null;
    if (c) for (let f = c.length - 1; f >= 0; --f) {
      const h = c[f], _ = h && h.name;
      typeof _ == "string" && mr(a, h, _);
    }
  }, st = function(a, i, c) {
    if (!c) try {
      c = i.getAttributeNode(a);
    } catch {
      c = null;
    }
    Nr(t.removed, {
      attribute: c || null,
      from: i
    });
    try {
      c ? x(i, c) : i.removeAttribute(a);
    } catch {
      try {
        i.removeAttribute(a);
      } catch {
      }
    }
    if (a === "is")
      if (rt || Ot) try {
        Ke(i);
      } catch {
      }
      else try {
        i.setAttribute(a, "");
      } catch {
      }
  }, gr = function(a) {
    const i = j(a);
    if (i)
      for (let c = i.length - 1; c >= 0; --c) {
        const f = i[c], h = f && f.name;
        typeof h != "string" || $[F(h)] || mr(a, f, h);
      }
  }, pn = function(a, i) {
    let c = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const f = [a];
    for (; f.length > 0; ) {
      const h = f.pop();
      if (i(h) === !1) continue;
      if (c && v(h) === Re.element) {
        const E = w(h);
        Be(E) && f.push(E);
      }
      const _ = N(h);
      if (_) for (let E = _.length - 1; E >= 0; --E) f.push(_[E]);
    }
  }, fn = function(a) {
    pn(a, (i) => {
      v(i) === Re.element && gr(i);
    });
  }, mn = function(a) {
    const i = [];
    return pn(a, (c) => {
      i.push(c);
    }, !0), i;
  }, Jo = function(a, i) {
    const c = Ti();
    Mt(mn(a), (f) => {
      v(f) === Re.element && Ai(c, f);
    }), Mt(i, (f) => {
      v(f) === Re.element && !Rr(c, f) && gr(f);
    });
  }, hr = function(a, i) {
    let c = !1;
    return Mt(t.removed, (f) => {
      f.element && (c = c || f.element === a, fn(f.element));
    }), Jo(a, i), c;
  }, Qo = 8, ei = function(a, i) {
    const c = Je;
    let f = null;
    const h = () => (f || (f = Ti(), Mt(i, (_) => {
      Ai(f, _);
    })), f);
    for (let _ = 0; ; _++) {
      const E = mn(a), L = [a];
      let ie = !1;
      if (Mt(E, (_e) => {
        v(_e) === Re.documentFragment ? Nr(L, _e) : !ie && !Rr(c, _e) && (ie = Rr(h(), _e));
      }), !ie) return;
      if (_ >= Qo) throw $t("the tree kept changing during in-place sanitization; refusing to return it");
      Mt(L, (_e, ee) => {
        ti(_e, ee > 0, a, h());
      });
    }
  }, ti = function(a, i, c, f) {
    const h = gn(a);
    let _;
    for (; _ = h.nextNode(); )
      !Rr(f, _) || Rr(Je, _) || (i && ke(D.uponSanitizeShadowNode, _, null), yn(_, c), bn(_, c), Be(_.content) && vt(_.content));
  }, ni = function(a) {
    Je && Ai(Je, a);
  }, yr = function(a, i) {
    return Xe ? a === "patchsrc" ? !0 : a === "for" && i !== "label" && i !== "output" : !1;
  }, ri = function(a) {
    Xe && pn(a, (i) => {
      const c = v(i);
      if (c === Re.processingInstruction || c === Re.comment && qe(_s, i.data)) {
        try {
          C(i);
        } catch {
        }
        return !1;
      }
      if (c === Re.element) {
        const f = i, h = F(A(i));
        try {
          f.hasAttribute && f.hasAttribute("patchsrc") && f.removeAttribute("patchsrc"), f.hasAttribute && f.hasAttribute("for") && yr("for", h) && f.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, br = function(a) {
    let i = null, c = null;
    if (nn) a = "<remove></remove>" + a;
    else {
      const _ = gs(a, /^[\r\n\t ]+/);
      c = _ && _[0];
    }
    bt === "application/xhtml+xml" && it === Ce && (a = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + a + "</body></html>");
    const f = P ? pe(a) : a;
    if (it === Ce) try {
      i = new m().parseFromString(f, bt);
    } catch {
    }
    if (!i || !i.documentElement) {
      i = Ae.createDocument(it, "template", null);
      try {
        i.documentElement.innerHTML = an ? re : f;
      } catch {
      }
    }
    const h = i.body || i.documentElement;
    return a && c && h.insertBefore(n.createTextNode(c), h.childNodes[0] || null), it === Ce ? U.call(i, Ze ? "html" : "body")[0] : Ze ? i.documentElement : h;
  }, gn = function(a) {
    const i = T ? T(a) : a.ownerDocument;
    return V.call(i || a, a, d.SHOW_ELEMENT | d.SHOW_COMMENT | d.SHOW_TEXT | d.SHOW_PROCESSING_INSTRUCTION | d.SHOW_CDATA_SECTION, null);
  }, Dt = function(a) {
    return a = Dr(a, Le, " "), a = Dr(a, ht, " "), a = Dr(a, nt, " "), a;
  }, hn = function(a) {
    var i;
    wr(a);
    const c = (i = a.querySelectorAll) === null || i === void 0 ? void 0 : i.call(a, "template");
    c && Mt(c, (f) => {
      Be(f.content) && hn(f.content);
    });
  }, wr = function(a) {
    a.normalize();
    const i = T ? T(a) : a.ownerDocument, c = V.call(i || a, a, d.SHOW_TEXT | d.SHOW_COMMENT | d.SHOW_CDATA_SECTION | d.SHOW_PROCESSING_INSTRUCTION, null);
    let f = c.nextNode();
    for (; f; )
      f.data = Dt(f.data), f = c.nextNode();
  }, It = function(a) {
    const i = R ? R(a) : null;
    return typeof i != "string" || F(i) !== "form" ? !1 : typeof a.nodeName != "string" || typeof a.textContent != "string" || typeof a.removeChild != "function" || a.attributes !== j(a) || typeof a.removeAttribute != "function" || typeof a.removeAttributeNode != "function" || typeof a.getAttributeNode != "function" || typeof a.setAttribute != "function" || typeof a.namespaceURI != "string" || typeof a.insertBefore != "function" || typeof a.hasChildNodes != "function" || a.nodeType !== I(a) || a.childNodes !== N(a);
  }, Be = function(a) {
    if (!I || typeof a != "object" || a === null) return !1;
    try {
      return I(a) === Re.documentFragment;
    } catch {
      return !1;
    }
  }, wt = function(a) {
    if (!I || typeof a != "object" || a === null) return !1;
    try {
      return typeof I(a) == "number";
    } catch {
      return !1;
    }
  };
  function ke(a, i, c) {
    a.length !== 0 && Mt(a, (f) => {
      f.call(t, i, c, at);
    });
  }
  const oi = function(a, i) {
    return !!(Xe && a.hasChildNodes() && !wt(a.firstElementChild) && qe(Di, a.textContent) && qe(Di, a.innerHTML) || Xe && Rd[i] && v(a) === Re.element && ne(a) === Ce && (wt(a.firstElementChild) || typeof a.textContent == "string" && qe(Di, a.textContent)) || a.nodeType === Re.processingInstruction || Xe && a.nodeType === Re.comment && qe(_s, a.data));
  }, Lt = function(a, i) {
    if (a instanceof RegExp) return qe(a, i);
    if (a instanceof Function) {
      for (var c = arguments.length, f = new Array(c > 2 ? c - 2 : 0), h = 2; h < c; h++) f[h - 2] = arguments[h];
      return !!a(i, ...f);
    }
    return !1;
  }, ii = function(a, i, c) {
    if (!yt[i] && Sr(i) && Lt(Oe.tagNameCheck, i)) return !1;
    if (rn && !Qe[i] && !Qe[xn(i)]) {
      const f = O(a), h = N(a);
      if (h && f) {
        const _ = h.length;
        for (let E = _ - 1; E >= 0; --E) {
          const L = a === c ? S(h[E], !0) : h[E];
          f.insertBefore(L, k(a));
        }
      }
    }
    return Ke(a), !0;
  }, vr = function(a, i, c, f) {
    return a.length === 0 ? i : i === c || i === f ? ut(i) : i;
  }, lt = function(a, i) {
    return a === i || O(a) !== null ? !1 : (on && fn(a), !0);
  }, yn = function(a, i) {
    if (ni(a), ke(D.beforeSanitizeElements, a, null), lt(a, i)) return !0;
    if (It(a))
      return Ke(a), !0;
    const c = F(A(a));
    if (M = vr(D.uponSanitizeElement, M, Zt, At), ke(D.uponSanitizeElement, a, {
      tagName: c,
      allowedTags: M
    }), lt(a, i)) return !0;
    if (oi(a, c))
      return Ke(a), !0;
    if (yt[c] || !(Ue.tagCheck instanceof Function && Ue.tagCheck(c)) && !M[c]) {
      const f = ii(a, c, i);
      return f === !1 && (ke(D.afterSanitizeElements, a, null), lt(a, i)) ? !0 : f;
    }
    if (v(a) === Re.element && !Zo(a) || (c === "noscript" || c === "noembed" || c === "noframes") && qe(Nd, a.innerHTML))
      return Ke(a), !0;
    if (Pe && a.nodeType === Re.text) {
      const f = Dt(a.textContent);
      a.textContent !== f && (Nr(t.removed, { element: a.cloneNode() }), a.textContent = f);
    }
    return ke(D.afterSanitizeElements, a, null), lt(a, i);
  }, xr = function(a, i, c) {
    if (Jn[i] || yr(i, a) || tr && (i === "id" || i === "name") && (c in n || c in Vo)) return !1;
    const f = $[i] || Ue.attributeCheck instanceof Function && Ue.attributeCheck(i, a);
    return Qt && qe(Ee, i) || Qn && qe(Fo, i) ? !0 : f ? sr[i] || qe(Zn, Dr(c, Xn, "")) || (i === "src" || i === "xlink:href" || i === "href") && a !== "script" && hs(c, "data:") === 0 && ir[a] || er && !qe(Uo, Dr(c, Xn, "")) ? !0 : !c : Sr(a) && Lt(Oe.tagNameCheck, a) && Lt(Oe.attributeNameCheck, i, a) || i === "is" && Oe.allowCustomizedBuiltInElements && Lt(Oe.tagNameCheck, c);
  }, ai = X({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Sr = function(a) {
    return !ai[xn(a)] && qe(Bo, a);
  }, si = function(a, i, c, f) {
    if (P && typeof g == "object" && typeof g.getAttributeType == "function" && !c) switch (g.getAttributeType(a, i)) {
      case "TrustedHTML":
        return pe(f);
      case "TrustedScriptURL":
        return gt(f);
    }
    return f;
  }, li = function(a, i, c, f) {
    try {
      return c ? a.setAttributeNS(c, i, f) : a.setAttribute(i, f), It(a) ? (Ke(a), !1) : !0;
    } catch {
      return st(i, a), !1;
    }
  }, kr = function(a, i) {
    return Xe && qe(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, i) ? !0 : xn(a) === "attributename" && gs(i, "href") !== null;
  }, bn = function(a, i) {
    if (ke(D.beforeSanitizeAttributes, a, null), lt(a, i)) return;
    const c = a.attributes;
    if (!c || It(a)) return;
    $ = vr(D.uponSanitizeAttribute, $, Jt, Et);
    const f = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: $,
      forceKeepAttr: void 0
    };
    let h = c.length;
    const _ = F(a.nodeName);
    for (; h--; ) {
      const E = c[h], L = E.name, ie = E.namespaceURI, _e = E.value, ee = F(L), me = _e;
      let we = L === "value" ? me : pd(me), He = !1;
      if (f.attrName = ee, f.attrValue = we, f.keepAttr = !0, f.forceKeepAttr = void 0, ke(D.uponSanitizeAttribute, a, f), we = f.attrValue, nr && (ee === "id" || ee === "name") && hs(we, rr) !== 0 && (st(L, a, E), we = rr + we, He = !0), kr(L, we)) {
        st(L, a, E);
        continue;
      }
      if (!f.forceKeepAttr) {
        if (!f.keepAttr) {
          st(L, a, E);
          continue;
        }
        if (!en && qe(Ts, we)) {
          st(L, a, E);
          continue;
        }
        if (Pe && (we = Dt(we)), !xr(_, ee, we)) {
          st(L, a, E);
          continue;
        }
        we = si(_, ee, ie, we), we !== me && li(a, L, ie, we) && He && ms(t.removed);
      }
    }
    ke(D.afterSanitizeAttributes, a, null), lt(a, i);
  }, vt = function(a) {
    let i = null;
    const c = gn(a);
    for (ke(D.beforeSanitizeShadowDOM, a, null); i = c.nextNode(); )
      if (ke(D.uponSanitizeShadowNode, i, null), yn(i, a), bn(i, a), Be(i.content) && vt(i.content), v(i) === Re.element) {
        const f = w(i);
        Be(f) && (wn(f), vt(f));
      }
    Pe && wr(a), ke(D.afterSanitizeShadowDOM, a, null);
  }, wn = function(a) {
    const i = [{
      node: a,
      shadow: null
    }];
    for (; i.length > 0; ) {
      const c = i.pop();
      if (c.shadow) {
        vt(c.shadow);
        continue;
      }
      const f = c.node, h = v(f) === Re.element, _ = N(f);
      if (_) for (let E = _.length - 1; E >= 0; --E) i.push({
        node: _[E],
        shadow: null
      });
      if (h) {
        const E = R ? R(f) : null;
        if (typeof E == "string" && F(E) === "template") {
          const L = f.content;
          Be(L) && i.push({
            node: L,
            shadow: null
          });
        }
      }
      if (h) {
        const E = w(f);
        Be(E) && i.push({
          node: null,
          shadow: E
        }, {
          node: E,
          shadow: null
        });
      }
    }
  };
  return t.sanitize = function(a) {
    let i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, c = null, f = null, h = null, _ = null;
    if (an = !a, an && (a = "<!-->"), typeof a != "string" && !wt(a) && (a = hd(a), typeof a != "string"))
      throw $t("dirty is not a string, aborting");
    if (!t.isSupported) return a;
    tn ? (M = At, $ = Et) : un(i), (D.uponSanitizeElement.length > 0 || D.uponSanitizeAttribute.length > 0) && (M = ut(M)), D.uponSanitizeAttribute.length > 0 && ($ = ut($)), t.removed = [];
    const E = on && typeof a != "string" && wt(a);
    let L = [];
    const ie = Je;
    if (E) {
      ri(a);
      const me = A(a);
      if (typeof me == "string") {
        const we = F(me);
        if (!M[we] || yt[we])
          throw dn(a), $t("root node is forbidden and cannot be sanitized in-place");
      }
      if (It(a))
        throw dn(a), $t("root node is clobbered and cannot be sanitized in-place");
      L = mn(a), Je = Ti();
    } else if (wt(a))
      c = br("<!---->"), f = c.ownerDocument.importNode(a, !0), f.nodeType === Re.element && f.nodeName === "BODY" || f.nodeName === "HTML" ? c = f : c.appendChild(f), wn(c);
    else {
      if (!rt && !Pe && !Ze && a.indexOf("<") === -1) return P && Ct ? pe(a) : a;
      if (c = br(a), !c) return rt ? null : Ct ? re : "";
    }
    c && nn && Ke(c.firstChild);
    const _e = E ? a : c;
    try {
      E && wn(a);
      const me = gn(_e);
      for (; h = me.nextNode(); )
        yn(h, _e), bn(h, _e), Be(h.content) && vt(h.content);
      E && ei(a, L);
    } catch (me) {
      throw E && (dn(a), hr(a, L)), me;
    } finally {
      Je = ie;
    }
    if (E) {
      if (hr(a, L)) throw $t("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Pe && hn(a), a;
    }
    if (rt) {
      if (Pe && hn(c), Ot)
        for (_ = Y.call(c.ownerDocument); c.firstChild; ) _.appendChild(c.firstChild);
      else _ = c;
      return ($.shadowroot || $.shadowrootmode) && (_ = q.call(r, _, !0)), _;
    }
    let ee = Ze ? c.outerHTML : c.innerHTML;
    return Ze && M["!doctype"] && c.ownerDocument && c.ownerDocument.doctype && c.ownerDocument.doctype.name && qe(Od, c.ownerDocument.doctype.name) && (ee = "<!DOCTYPE " + c.ownerDocument.doctype.name + `>
` + ee), Pe && (ee = Dt(ee)), P && Ct ? pe(ee) : ee;
  }, t.setConfig = function() {
    let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    un(a), tn = !0, At = M, Et = $;
  }, t.clearConfig = function() {
    at = null, tn = !1, At = null, Et = null, P = z, re = "";
  }, t.isValidAttribute = function(a, i, c) {
    at || un({});
    const f = F(a), h = F(i);
    return typeof c == "string" && (kr(i, c) || !en && qe(Ts, c)) ? !1 : xr(f, h, c);
  }, t.addHook = function(a, i) {
    typeof i == "function" && tt(D, a) && Nr(D[a], i);
  }, t.removeHook = function(a, i) {
    if (tt(D, a)) {
      if (i !== void 0) {
        const c = cd(D[a], i);
        return c === -1 ? void 0 : dd(D[a], c, 1)[0];
      }
      return ms(D[a]);
    }
  }, t.removeHooks = function(a) {
    tt(D, a) && (D[a] = []);
  }, t.removeAllHooks = function() {
    D = As();
  }, t;
}
var Es = Fl();
let Jr = null;
function Ld() {
  return Jr || (typeof window < "u" ? Jr = Es(window) : Jr = Es), Jr;
}
const Un = (e) => ({ __html: Ld().sanitize(e) });
s.shape({
  event: s.string,
  action: s.string,
  name: s.string,
  region: s.string,
  section: s.string,
  component: s.string,
  type: s.string,
  text: s.string
});
const Pd = ({
  event: e = "",
  action: t = "",
  name: n = "",
  type: r = "",
  section: o = "",
  text: l = "",
  region: u = "",
  component: p = "",
  eventCallback: d,
  eventTimeout: m
}) => {
  const { dataLayer: g } = window, y = {
    event: e.toLowerCase(),
    action: t.toLowerCase(),
    name: n.toLowerCase(),
    type: r.toLowerCase(),
    region: u.toLowerCase(),
    section: o.toLowerCase(),
    text: l.toLowerCase(),
    component: p.toLowerCase()
  };
  d && (y.eventCallback = d), m && (y.eventTimeout = m), g ? g.push(y) : d && d();
}, Vr = ({ children: e }) => /* @__PURE__ */ b.jsx(b.Fragment, { children: e });
Vr.propTypes = {
  children: s.oneOfType([
    s.arrayOf(s.node),
    s.node,
    s.string
  ])
};
var Os = { exports: {} }, Cs;
function jd() {
  return Cs || (Cs = 1, (function(e) {
    (function() {
      var t = {}.hasOwnProperty;
      function n() {
        for (var l = "", u = 0; u < arguments.length; u++) {
          var p = arguments[u];
          p && (l = o(l, r(p)));
        }
        return l;
      }
      function r(l) {
        if (typeof l == "string" || typeof l == "number")
          return l;
        if (typeof l != "object")
          return "";
        if (Array.isArray(l))
          return n.apply(null, l);
        if (l.toString !== Object.prototype.toString && !l.toString.toString().includes("[native code]"))
          return l.toString();
        var u = "";
        for (var p in l)
          t.call(l, p) && l[p] && (u = o(u, p));
        return u;
      }
      function o(l, u) {
        return u ? l ? l + " " + u : l + u : l;
      }
      e.exports ? (n.default = n, e.exports = n) : window.classNames = n;
    })();
  })(Os)), Os.exports;
}
var Md = jd();
const Ut = /* @__PURE__ */ wa(Md);
({
  ...Vr.propTypes
});
const Ul = ({ children: e, className: t = "container", ...n }) => /* @__PURE__ */ b.jsx("div", { className: t, ...n, children: /* @__PURE__ */ b.jsx("div", { className: "row", children: e }) });
Ul.propTypes = {
  children: Vr.propTypes.children
};
({
  ...Ul.propTypes
});
Vr.propTypes.children, s.oneOf(["0", "3", "4", "6", "8", "9", "12"]);
Vr.propTypes.children;
const $d = s.shape({
  url: s.string,
  altText: s.string,
  cssClass: s.arrayOf(s.string),
  size: s.oneOf(["small", "medium", "large"])
}), Li = s.shape({
  text: s.string,
  maxWidth: s.string,
  cssClass: s.arrayOf(s.string),
  highlightColor: s.oneOf(["gold", "black"])
}), Bl = s.shape({
  color: s.oneOf(["gold", "maroon", "gray", "dark"]),
  content: s.shape({
    icon: s.arrayOf(s.string),
    header: s.string,
    body: s.string
  })
}), va = s.shape({
  text: s.string,
  name: s.string,
  event: s.string,
  action: s.string,
  type: s.string,
  region: s.string,
  section: s.string,
  component: s.string
}), zd = "staticMarkup";
function Fd() {
  const e = Sl().indexOf(zd) > -1 ? !0 : void 0;
  return {
    isBootstrap: e,
    isReact: e ? void 0 : !0
  };
}
const On = ({ gaData: e, prefix: t = "", children: n }) => {
  const { isReact: r } = Fd(), { onClick: o, ...l } = n.props;
  if (r)
    return ae.cloneElement(n, {
      ...l,
      onClick: (d) => (e && e.event && e.action && Pd(e), o ? o(d) : !0)
    });
  let u = "";
  ["input", "header", "header-input"].includes(t) && (u = `-${t}`);
  const p = {
    [`data-ga${u}`]: e.text,
    [`data-ga${u}-name`]: e.name,
    [`data-ga${u}-event`]: e.event,
    [`data-ga${u}-action`]: e.action,
    [`data-ga${u}-type`]: e.type,
    [`data-ga${u}-region`]: e.region,
    [`data-ga${u}-section`]: e.section,
    [`data-ga${u}-component`]: e.component
  };
  return ae.cloneElement(n, {
    ...l,
    onClick: o,
    ...p
  });
};
s.number, s.string, s.number, s.func, s.object;
s.arrayOf(Bl).isRequired, s.number;
const Ns = {
  name: "onclick",
  event: "link",
  action: "click",
  type: "internal link",
  region: "main content"
}, xa = ({
  label: e = "",
  cardTitle: t = "",
  gaData: n,
  ariaLabel: r,
  block: o,
  color: l = "gray",
  disabled: u,
  element: p = "button",
  href: d,
  icon: m,
  innerRef: g,
  onClick: y,
  size: S = "default",
  variant: C,
  classes: x,
  target: k = "_self",
  ...N
}) => {
  if (C) {
    const j = {
      borderless: "borderless",
      outline: "outline",
      filled: "filled"
    }, I = Ut("btn", j[C], {
      [`btn-${j[C]}-${l}`]: !0,
      "btn-medium": S === "medium",
      "btn-small": S === "small",
      "btn-large": S === "large" || S === "default",
      disabled: u
    });
    let R = p;
    return d && p === "button" && (R = "a"), /* @__PURE__ */ b.jsx(
      On,
      {
        gaData: {
          ...Ns,
          section: t,
          ...n,
          text: e
        },
        children: /* @__PURE__ */ b.jsxs(
          R,
          {
            type: R === "button" && y ? "button" : void 0,
            ...N,
            className: Ut(x) || I,
            href: d,
            ref: g,
            onClick: y,
            "aria-label": r,
            target: R === "a" ? k : null,
            disabled: u,
            children: [
              m && /* @__PURE__ */ b.jsx("i", { className: `${m == null ? void 0 : m[0]} fa-${m == null ? void 0 : m[1]} me-1` }),
              e
            ]
          }
        )
      }
    );
  }
  const O = Ut("btn", {
    [`btn-${l}`]: !0,
    "btn-md": S === "small",
    "btn-sm": S === "xsmall",
    "btn-block": o,
    disabled: u
  });
  let w = p;
  return d && p === "button" && (w = "a"), /* @__PURE__ */ b.jsx(
    On,
    {
      gaData: {
        ...Ns,
        section: t,
        // @deprecated - remove at some point
        ...n,
        text: e
      },
      children: /* @__PURE__ */ b.jsxs(
        w,
        {
          type: w === "button" && y ? "button" : void 0,
          ...N,
          className: Ut(x) || O,
          href: d,
          ref: g,
          onClick: y,
          "aria-label": r,
          target: w === "a" ? k : null,
          children: [
            m && /* @__PURE__ */ b.jsx("i", { className: `${m == null ? void 0 : m[0]} fa-${m == null ? void 0 : m[1]} me-1` }),
            e
          ]
        }
      )
    }
  );
};
xa.propTypes = {
  /**
   * Button label
   */
  label: s.string,
  /**
   * @deprecated
   * Card title, use `gaData.section` instead
   */
  cardTitle: s.string,
  /**
   * Google Analytics event data
   */
  gaData: va,
  /**
    ARIA label for accessibility
  */
  ariaLabel: s.string,
  /**
    Render button as a block-button?
  */
  block: s.bool,
  /**
    Button background color
  */
  color: s.oneOf(["gold", "maroon", "gray", "dark"]),
  /**
    Disable the button?
  */
  disabled: s.bool,
  /**
    Pass in a Component to override default button element.
    For example: react-router Link
  */
  element: s.oneOfType([
    s.func,
    s.string,
    s.shape({ $$typeof: s.symbol, render: s.func }),
    s.arrayOf(
      s.oneOfType([
        s.func,
        s.string,
        s.shape({ $$typeof: s.symbol, render: s.func })
      ])
    )
  ]),
  /**
    Link target url; will cause button to be rendered as `<a>` link
  */
  href: s.string,
  /**
    React Font Awesome icon prefix and name string to be rendered in button label. Ex: ['fab', 'drupal']
  */
  icon: s.arrayOf(s.string),
  /**
   * ref will only get you a reference to the Button component, use innerRef to
   * get a reference to the DOM element (for things like focus management).
   */
  innerRef: s.oneOfType([
    s.object,
    s.func,
    s.string
  ]),
  /**
    Event handler function for `<button>`
  */
  onClick: s.func,
  /**
    Button size. Legacy sizes (default, small, xsmall) or new sizes (large, medium, small) when used with variant prop.
  */
  size: s.oneOf(["default", "small", "xsmall", "large", "medium"]),
  /**
    Button style variant (borderless, outline, filled). When provided, uses new UDS button styles.
  */
  variant: s.oneOf(["borderless", "outline", "filled"]),
  /**
    Classes to add to button
  */
  classes: s.arrayOf(s.string),
  /**
   Link target type
   */
  target: s.oneOf(["_blank", "_self", "_top", "_parent"])
};
function Ud(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return function(n) {
    return t[n] === void 0 && (t[n] = e(n)), t[n];
  };
}
var Bd = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, Hd = /* @__PURE__ */ Ud(
  function(e) {
    return Bd.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  }
  /* Z+1 */
), ge = "-ms-", Fr = "-moz-", J = "-webkit-", Hl = "comm", Ao = "rule", Sa = "decl", Wd = "@import", qd = "@namespace", Wl = "@keyframes", Gd = "@layer", ql = Math.abs, ka = String.fromCharCode, oa = Object.assign;
function Vd(e, t) {
  return je(e, 0) ^ 45 ? (((t << 2 ^ je(e, 0)) << 2 ^ je(e, 1)) << 2 ^ je(e, 2)) << 2 ^ je(e, 3) : 0;
}
function Gl(e) {
  return e.trim();
}
function zt(e, t) {
  return (e = t.exec(e)) ? e[0] : e;
}
function B(e, t, n) {
  return e.replace(t, n);
}
function ao(e, t, n) {
  return e.indexOf(t, n);
}
function je(e, t) {
  return e.charCodeAt(t) | 0;
}
function Cn(e, t, n) {
  return e.slice(t, n);
}
function xt(e) {
  return e.length;
}
function Vl(e) {
  return e.length;
}
function jr(e, t) {
  return t.push(e), e;
}
function Yd(e, t) {
  return e.map(t).join("");
}
function Rs(e, t) {
  return e.filter(function(n) {
    return !zt(n, t);
  });
}
var Eo = 1, Wn = 1, Yl = 0, ft = 0, De = 0, Yn = "";
function Oo(e, t, n, r, o, l, u, p) {
  return { value: e, root: t, parent: n, type: r, props: o, children: l, line: Eo, column: Wn, length: u, return: "", siblings: p };
}
function Wt(e, t) {
  return oa(Oo("", null, null, "", null, null, 0, e.siblings), e, { length: -e.length }, t);
}
function Mn(e) {
  for (; e.root; )
    e = Wt(e.root, { children: [e] });
  jr(e, e.siblings);
}
function Kd() {
  return De;
}
function Xd() {
  return De = ft > 0 ? je(Yn, --ft) : 0, Wn--, De === 10 && (Wn = 1, Eo--), De;
}
function kt() {
  return De = ft < Yl ? je(Yn, ft++) : 0, Wn++, De === 10 && (Wn = 1, Eo++), De;
}
function Yt() {
  return je(Yn, ft);
}
function so() {
  return ft;
}
function Co(e, t) {
  return Cn(Yn, e, t);
}
function Wr(e) {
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
function Zd(e) {
  return Eo = Wn = 1, Yl = xt(Yn = e), ft = 0, [];
}
function Jd(e) {
  return Yn = "", e;
}
function Pi(e) {
  return Gl(Co(ft - 1, ia(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function Qd(e) {
  for (; (De = Yt()) && De < 33; )
    kt();
  return Wr(e) > 2 || Wr(De) > 3 ? "" : " ";
}
function ep(e, t) {
  for (; --t && kt() && !(De < 48 || De > 102 || De > 57 && De < 65 || De > 70 && De < 97); )
    ;
  return Co(e, so() + (t < 6 && Yt() == 32 && kt() == 32));
}
function ia(e) {
  for (; kt(); )
    switch (De) {
      // ] ) " '
      case e:
        return ft;
      // " '
      case 34:
      case 39:
        e !== 34 && e !== 39 && ia(De);
        break;
      // (
      case 40:
        e === 41 && ia(e);
        break;
      // \
      case 92:
        kt();
        break;
    }
  return ft;
}
function tp(e, t) {
  for (; kt() && e + De !== 57 && !(e + De === 84 && Yt() === 47); )
    ;
  return "/*" + Co(t, ft - 1) + "*" + ka(e === 47 ? e : kt());
}
function np(e) {
  for (; !Wr(Yt()); )
    kt();
  return Co(e, ft);
}
function rp(e) {
  return Jd(lo("", null, null, null, [""], e = Zd(e), 0, [0], e));
}
function lo(e, t, n, r, o, l, u, p, d) {
  for (var m = 0, g = 0, y = u, S = 0, C = 0, x = 0, k = 1, N = 1, O = 1, w = 0, j = "", I = o, R = l, T = r, v = j; N; )
    switch (x = w, w = kt()) {
      // (
      case 40:
        if (x != 108 && je(v, y - 1) == 58) {
          ao(v += B(Pi(w), "&", "&\f"), "&\f", ql(m ? p[m - 1] : 0)) != -1 && (O = -1);
          break;
        }
      // " ' [
      case 34:
      case 39:
      case 91:
        v += Pi(w);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        v += Qd(x);
        break;
      // \
      case 92:
        v += ep(so() - 1, 7);
        continue;
      // /
      case 47:
        switch (Yt()) {
          case 42:
          case 47:
            jr(op(tp(kt(), so()), t, n, d), d), (Wr(x || 1) == 5 || Wr(Yt() || 1) == 5) && xt(v) && Cn(v, -1, void 0) !== " " && (v += " ");
            break;
          default:
            v += "/";
        }
        break;
      // {
      case 123 * k:
        p[m++] = xt(v) * O;
      // } ; \0
      case 125 * k:
      case 59:
      case 0:
        switch (w) {
          // \0 }
          case 0:
          case 125:
            N = 0;
          // ;
          case 59 + g:
            O == -1 && (v = B(v, /\f/g, "")), C > 0 && (xt(v) - y || k === 0 && x === 47) && jr(C > 32 ? Is(v + ";", r, n, y - 1, d) : Is(B(v, " ", "") + ";", r, n, y - 2, d), d);
            break;
          // @ ;
          case 59:
            v += ";";
          // { rule/at-rule
          default:
            if (jr(T = Ds(v, t, n, m, g, o, p, j, I = [], R = [], y, l), l), w === 123)
              if (g === 0)
                lo(v, t, T, T, I, l, y, p, R);
              else {
                switch (S) {
                  // c(ontainer)
                  case 99:
                    if (je(v, 3) === 110) break;
                  // l(ayer)
                  case 108:
                    if (je(v, 2) === 97) break;
                  default:
                    g = 0;
                  // d(ocument) m(edia) s(upports)
                  case 100:
                  case 109:
                  case 115:
                }
                g ? lo(e, T, T, r && jr(Ds(e, T, T, 0, 0, o, p, j, o, I = [], y, R), R), o, R, y, p, r ? I : R) : lo(v, T, T, T, [""], R, 0, p, R);
              }
        }
        m = g = C = 0, k = O = 1, j = v = "", y = u;
        break;
      // :
      case 58:
        y = 1 + xt(v), C = x;
      default:
        if (k < 1) {
          if (w == 123)
            --k;
          else if (w == 125 && k++ == 0 && Xd() == 125)
            continue;
        }
        switch (v += ka(w), w * k) {
          // &
          case 38:
            O = g > 0 ? 1 : (v += "\f", -1);
            break;
          // ,
          case 44:
            p[m++] = (xt(v) - 1) * O, O = 1;
            break;
          // @
          case 64:
            Yt() === 45 && (v += Pi(kt())), S = Yt(), g = y = xt(j = v += np(so())), w++;
            break;
          // -
          case 45:
            x === 45 && xt(v) == 2 && (k = 0);
        }
    }
  return l;
}
function Ds(e, t, n, r, o, l, u, p, d, m, g, y) {
  for (var S = o - 1, C = o === 0 ? l : [""], x = Vl(C), k = 0, N = 0, O = 0; k < r; ++k)
    for (var w = 0, j = Cn(e, S + 1, S = ql(N = u[k])), I = e; w < x; ++w)
      (I = Gl(N > 0 ? C[w] + " " + j : B(j, /&\f/g, C[w]))) && (d[O++] = I);
  return Oo(e, t, n, o === 0 ? Ao : p, d, m, g, y);
}
function op(e, t, n, r) {
  return Oo(e, t, n, Hl, ka(Kd()), Cn(e, 2, -2), 0, r);
}
function Is(e, t, n, r, o) {
  return Oo(e, t, n, Sa, Cn(e, 0, r), Cn(e, r + 1, -1), r, o);
}
function Kl(e, t, n) {
  switch (Vd(e, t)) {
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
      return Fr + e + e;
    // appearance, user-select, transform, hyphens, text-size-adjust
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return J + e + Fr + e + ge + e + e;
    // writing-mode
    case 5936:
      switch (je(e, t + 11)) {
        // vertical-l(r)
        case 114:
          return J + e + ge + B(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
        // vertical-r(l)
        case 108:
          return J + e + ge + B(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
        // horizontal(-)tb
        case 45:
          return J + e + ge + B(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
      }
    // flex, flex-direction, scroll-snap-type, writing-mode
    case 6828:
    case 4268:
    case 2903:
      return J + e + ge + e + e;
    // order
    case 6165:
      return J + e + ge + "flex-" + e + e;
    // align-items
    case 5187:
      return J + e + B(e, /(\w+).+(:[^]+)/, J + "box-$1$2" + ge + "flex-$1$2") + e;
    // align-self
    case 5443:
      return J + e + ge + "flex-item-" + B(e, /flex-|-self/g, "") + (zt(e, /flex-|baseline/) ? "" : ge + "grid-row-" + B(e, /flex-|-self/g, "")) + e;
    // align-content
    case 4675:
      return J + e + ge + "flex-line-pack" + B(e, /align-content|flex-|-self/g, "") + e;
    // flex-shrink
    case 5548:
      return J + e + ge + B(e, "shrink", "negative") + e;
    // flex-basis
    case 5292:
      return J + e + ge + B(e, "basis", "preferred-size") + e;
    // flex-grow
    case 6060:
      return J + "box-" + B(e, "-grow", "") + J + e + ge + B(e, "grow", "positive") + e;
    // transition
    case 4554:
      return J + B(e, /([^-])(transform)/g, "$1" + J + "$2") + e;
    // cursor
    case 6187:
      return B(B(B(e, /(zoom-|grab)/, J + "$1"), /(image-set)/, J + "$1"), e, "") + e;
    // background, background-image
    case 5495:
    case 3959:
      return B(e, /(image-set\([^]*)/, J + "$1$`$1");
    // justify-content
    case 4968:
      return B(B(e, /(.+:)(flex-)?(.*)/, J + "box-pack:$3" + ge + "flex-pack:$3"), /space-between/, "justify") + J + e + e;
    // justify-self
    case 4200:
      if (!zt(e, /flex-|baseline/)) return ge + "grid-column-align" + Cn(e, t) + e;
      break;
    // grid-template-(columns|rows)
    case 2592:
    case 3360:
      return ge + B(e, "template-", "") + e;
    // grid-(row|column)-start
    case 4384:
    case 3616:
      return n && n.some(function(r, o) {
        return t = o, zt(r.props, /grid-\w+-end/);
      }) ? ~ao(e + (n = n[t].value), "span", 0) ? e : ge + B(e, "-start", "") + e + ge + "grid-row-span:" + (~ao(n, "span", 0) ? zt(n, /\d+/) : +zt(n, /\d+/) - +zt(e, /\d+/)) + ";" : ge + B(e, "-start", "") + e;
    // grid-(row|column)-end
    case 4896:
    case 4128:
      return n && n.some(function(r) {
        return zt(r.props, /grid-\w+-start/);
      }) ? e : ge + B(B(e, "-end", "-span"), "span ", "") + e;
    // (margin|padding)-inline-(start|end)
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return B(e, /(.+)-inline(.+)/, J + "$1$2") + e;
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
      if (xt(e) - 1 - t > 6)
        switch (je(e, t + 1)) {
          // (m)ax-content, (m)in-content
          case 109:
            if (je(e, t + 4) !== 45)
              break;
          // (f)ill-available, (f)it-content
          case 102:
            return B(e, /(.+:)(.+)-([^]+)/, "$1" + J + "$2-$3$1" + Fr + (je(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
          // (s)tretch
          case 115:
            return ~ao(e, "stretch", 0) ? Kl(B(e, "stretch", "fill-available"), t, n) + e : e;
        }
      break;
    // grid-(column|row)
    case 5152:
    case 5920:
      return B(e, /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/, function(r, o, l, u, p, d, m) {
        return ge + o + ":" + l + m + (u ? ge + o + "-span:" + (p ? d : +d - +l) + m : "") + e;
      });
    // position: sticky
    case 4949:
      if (je(e, t + 6) === 121)
        return B(e, ":", ":" + J) + e;
      break;
    // display: (flex|inline-flex|grid|inline-grid)
    case 6444:
      switch (je(e, je(e, 14) === 45 ? 18 : 11)) {
        // (inline-)?fle(x)
        case 120:
          return B(e, /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/, "$1" + J + (je(e, 14) === 45 ? "inline-" : "") + "box$3$1" + J + "$2$3$1" + ge + "$2box$3") + e;
        // (inline-)?gri(d)
        case 100:
          return B(e, ":", ":" + ge) + e;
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
function wo(e, t) {
  for (var n = "", r = 0; r < e.length; r++)
    n += t(e[r], r, e, t) || "";
  return n;
}
function ip(e, t, n, r) {
  switch (e.type) {
    case Gd:
      if (e.children.length) break;
    case Wd:
    case qd:
    case Sa:
      return e.return = e.return || e.value;
    case Hl:
      return "";
    case Wl:
      return e.return = e.value + "{" + wo(e.children, r) + "}";
    case Ao:
      if (!xt(e.value = e.props.join(","))) return "";
  }
  return xt(n = wo(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
function ap(e) {
  var t = Vl(e);
  return function(n, r, o, l) {
    for (var u = "", p = 0; p < t; p++)
      u += e[p](n, r, o, l) || "";
    return u;
  };
}
function sp(e) {
  return function(t) {
    t.root || (t = t.return) && e(t);
  };
}
function lp(e, t, n, r) {
  if (e.length > -1 && !e.return)
    switch (e.type) {
      case Sa:
        e.return = Kl(e.value, e.length, n);
        return;
      case Wl:
        return wo([Wt(e, { value: B(e.value, "@", "@" + J) })], r);
      case Ao:
        if (e.length)
          return Yd(n = e.props, function(o) {
            switch (zt(o, r = /(::plac\w+|:read-\w+)/)) {
              // :read-(only|write)
              case ":read-only":
              case ":read-write":
                Mn(Wt(e, { props: [B(o, /:(read-\w+)/, ":" + Fr + "$1")] })), Mn(Wt(e, { props: [o] })), oa(e, { props: Rs(n, r) });
                break;
              // :placeholder
              case "::placeholder":
                Mn(Wt(e, { props: [B(o, /:(plac\w+)/, ":" + J + "input-$1")] })), Mn(Wt(e, { props: [B(o, /:(plac\w+)/, ":" + Fr + "$1")] })), Mn(Wt(e, { props: [B(o, /:(plac\w+)/, ge + "input-$1")] })), Mn(Wt(e, { props: [o] })), oa(e, { props: Rs(n, r) });
                break;
            }
            return "";
          });
    }
}
var se = { env: { NODE_ENV: "production" } }, ji, Mi;
const Nn = typeof se < "u" && se.env !== void 0 && (se.env.REACT_APP_SC_ATTR || se.env.SC_ATTR) || "data-styled", Xl = "active", Zl = "data-styled-version", No = "6.4.2", _a = `/*!sc*/
`, Ur = typeof window < "u" && typeof document < "u";
function Ls(e) {
  if (typeof se < "u" && se.env !== void 0) {
    const t = se.env[e];
    if (t !== void 0 && t !== "") return t !== "false";
  }
}
const cp = !!(typeof SC_DISABLE_SPEEDY == "boolean" ? SC_DISABLE_SPEEDY : (Mi = (ji = Ls("REACT_APP_SC_DISABLE_SPEEDY")) !== null && ji !== void 0 ? ji : Ls("SC_DISABLE_SPEEDY")) !== null && Mi !== void 0 ? Mi : typeof se < "u" && se.env !== void 0 && se.env.NODE_ENV !== "production"), up = "sc-keyframes-", dp = se.env.NODE_ENV !== "production" ? { 1: `Cannot create styled-component for component: %s.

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
function Yr(e, ...t) {
  return se.env.NODE_ENV === "production" ? new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length > 0 ? ` Args: ${t.join(", ")}` : ""}`) : new Error((function(...n) {
    let r = n[0];
    const o = [];
    for (let l = 1, u = n.length; l < u; l += 1) o.push(n[l]);
    return o.forEach((l) => {
      r = r.replace(/%[a-z]/, l);
    }), r;
  })(dp[e], ...t).trim());
}
const pp = 1 << 30;
let co = /* @__PURE__ */ new Map(), vo = /* @__PURE__ */ new Map(), uo = 1;
const Qr = (e) => {
  if (co.has(e)) return co.get(e);
  for (; vo.has(uo); ) uo++;
  const t = uo++;
  if (se.env.NODE_ENV !== "production" && ((0 | t) < 0 || t > pp)) throw Yr(16, `${t}`);
  return co.set(e, t), vo.set(t, e), t;
}, fp = (e) => vo.get(e), mp = (e, t) => {
  uo = t + 1, co.set(e, t), vo.set(t, e);
}, Ps = /invalid hook call/i, eo = /* @__PURE__ */ new Set(), gp = (e, t) => {
  if (se.env.NODE_ENV !== "production") {
    const n = `The component ${e}${t ? ` with the id of "${t}"` : ""} has been created dynamically.
You may see this warning because you've called styled inside another component.
To resolve this only create new StyledComponents outside of any render method and function component.
See https://styled-components.com/docs/basics#define-styled-components-outside-of-the-render-method for more info.
`, r = console.error;
    try {
      let o = !0;
      console.error = (l, ...u) => {
        Ps.test(l) ? (o = !1, eo.delete(n)) : r(l, ...u);
      }, typeof ae.useState == "function" && ae.useState(null), o && !eo.has(n) && (console.warn(n), eo.add(n));
    } catch (o) {
      Ps.test(o.message) && eo.delete(n);
    } finally {
      console.error = r;
    }
  }
}, Ta = Object.freeze([]), qn = Object.freeze({});
function hp(e, t, n = qn) {
  return e.theme !== n.theme && e.theme || t || n.theme;
}
const yp = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g, bp = /(^-|-$)/g;
function Jl(e) {
  return e.replace(yp, "-").replace(bp, "");
}
const wp = /(a)(d)/gi, js = (e) => String.fromCharCode(e + (e > 25 ? 39 : 97));
function Ql(e) {
  let t, n = "";
  for (t = Math.abs(e); t > 52; t = t / 52 | 0) n = js(t % 52) + n;
  return (js(t % 52) + n).replace(wp, "$1-$2");
}
const aa = 5381, _n = (e, t) => {
  let n = t.length;
  for (; n; ) e = 33 * e ^ t.charCodeAt(--n);
  return e;
}, ec = (e) => _n(aa, e);
function vp(e) {
  return Ql(ec(e) >>> 0);
}
function Aa(e) {
  return se.env.NODE_ENV !== "production" && typeof e == "string" && e || e.displayName || e.name || "Component";
}
function po(e) {
  return typeof e == "string" && (se.env.NODE_ENV === "production" || e.charAt(0) === e.charAt(0).toLowerCase());
}
function xp(e) {
  return po(e) ? `styled.${e}` : `Styled(${Aa(e)})`;
}
const tc = Symbol.for("react.memo"), Sp = Symbol.for("react.forward_ref"), kp = { contextType: !0, defaultProps: !0, displayName: !0, getDerivedStateFromError: !0, getDerivedStateFromProps: !0, propTypes: !0, type: !0 }, _p = { name: !0, length: !0, prototype: !0, caller: !0, callee: !0, arguments: !0, arity: !0 }, nc = { $$typeof: !0, compare: !0, defaultProps: !0, displayName: !0, propTypes: !0, type: !0 }, Tp = { [Sp]: { $$typeof: !0, render: !0, defaultProps: !0, displayName: !0, propTypes: !0 }, [tc]: nc };
function Ms(e) {
  return ("type" in (t = e) && t.type.$$typeof) === tc ? nc : "$$typeof" in e ? Tp[e.$$typeof] : kp;
  var t;
}
const Ap = Object.defineProperty, Ep = Object.getOwnPropertyNames, Op = Object.getOwnPropertySymbols, Cp = Object.getOwnPropertyDescriptor, Np = Object.getPrototypeOf, Rp = Object.prototype;
function rc(e, t, n) {
  if (typeof t != "string") {
    const r = Np(t);
    r && r !== Rp && rc(e, r, n);
    const o = Ep(t).concat(Op(t)), l = Ms(e), u = Ms(t);
    for (let p = 0; p < o.length; ++p) {
      const d = o[p];
      if (!(d in _p || n && n[d] || u && d in u || l && d in l)) {
        const m = Cp(t, d);
        try {
          Ap(e, d, m);
        } catch {
        }
      }
    }
  }
  return e;
}
function Ro(e) {
  return typeof e == "function";
}
const Dp = Symbol.for("react.forward_ref");
function oc(e) {
  return e != null && (typeof e == "object" || typeof e == "function") && e.$$typeof === Dp && "styledComponentId" in e;
}
function Mr(e, t) {
  return e && t ? e + " " + t : e || t || "";
}
function $s(e, t) {
  return e.join("");
}
function Rn(e) {
  return e !== null && typeof e == "object" && e.constructor.name === Object.name && !("props" in e && e.$$typeof);
}
function sa(e, t, n = !1) {
  if (!n && !Rn(e) && !Array.isArray(e)) return t;
  if (Array.isArray(t)) for (let r = 0; r < t.length; r++) e[r] = sa(e[r], t[r]);
  else if (Rn(t)) for (const r in t) e[r] = sa(e[r], t[r]);
  return e;
}
function ic(e, t) {
  Object.defineProperty(e, "toString", { value: t });
}
const Ip = class {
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
      const o = this.groupSizes, l = o.length;
      let u = l;
      for (; e >= u; ) if (u <<= 1, u < 0) throw Yr(16, `${e}`);
      this.groupSizes = new Uint32Array(u), this.groupSizes.set(o), this.length = u;
      for (let p = l; p < u; p++) this.groupSizes[p] = 0;
    }
    let n = this.indexOfGroup(e + 1), r = 0;
    for (let o = 0, l = t.length; o < l; o++) this.tag.insertRule(n, t[o]) && (this.groupSizes[e]++, n++, r++);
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
    for (let l = r; l < o; l++) t += this.tag.getRule(l) + _a;
    return t;
  }
}, Lp = `style[${Nn}][${Zl}="${No}"]`, Pp = new RegExp(`^${Nn}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`), zs = (e) => typeof ShadowRoot < "u" && e instanceof ShadowRoot || "host" in e && e.nodeType === 11, la = (e) => {
  if (!e) return document;
  if (zs(e)) return e;
  if ("getRootNode" in e) {
    const t = e.getRootNode();
    if (zs(t)) return t;
  }
  return document;
}, jp = (e, t, n) => {
  const r = n.split(",");
  let o;
  for (let l = 0, u = r.length; l < u; l++) (o = r[l]) && e.registerName(t, o);
}, Mp = (e, t) => {
  var n;
  const r = ((n = t.textContent) !== null && n !== void 0 ? n : "").split(_a), o = [];
  for (let l = 0, u = r.length; l < u; l++) {
    const p = r[l].trim();
    if (!p) continue;
    const d = p.match(Pp);
    if (d) {
      const m = 0 | parseInt(d[1], 10), g = d[2];
      m !== 0 && (mp(g, m), jp(e, g, d[3]), e.getTag().insertRules(m, o)), o.length = 0;
    } else o.push(p);
  }
}, $i = (e) => {
  const t = la(e.options.target).querySelectorAll(Lp);
  for (let n = 0, r = t.length; n < r; n++) {
    const o = t[n];
    o && o.getAttribute(Nn) !== Xl && (Mp(e, o), o.parentNode && o.parentNode.removeChild(o));
  }
};
let Lr = !1;
function $p() {
  if (Lr !== !1) return Lr;
  if (typeof document < "u") {
    const e = document.head.querySelector('meta[property="csp-nonce"]');
    if (e) return Lr = e.nonce || e.getAttribute("content") || void 0;
    const t = document.head.querySelector('meta[name="sc-nonce"]');
    if (t) return Lr = t.getAttribute("content") || void 0;
  }
  return Lr = typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
const ac = (e, t) => {
  const n = document.head, r = e || n, o = document.createElement("style"), l = ((d) => {
    const m = Array.from(d.querySelectorAll(`style[${Nn}]`));
    return m[m.length - 1];
  })(r), u = l !== void 0 ? l.nextSibling : null;
  o.setAttribute(Nn, Xl), o.setAttribute(Zl, No);
  const p = t || $p();
  return p && o.setAttribute("nonce", p), r.insertBefore(o, u), o;
}, zp = class {
  constructor(e, t) {
    this.element = ac(e, t), this.element.appendChild(document.createTextNode("")), this.sheet = ((n) => {
      var r;
      if (n.sheet) return n.sheet;
      const o = (r = n.getRootNode().styleSheets) !== null && r !== void 0 ? r : document.styleSheets;
      for (let l = 0, u = o.length; l < u; l++) {
        const p = o[l];
        if (p.ownerNode === n) return p;
      }
      throw Yr(17);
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
}, Fp = class {
  constructor(e, t) {
    this.element = ac(e, t), this.nodes = this.element.childNodes, this.length = 0;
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
let Fs = Ur;
const Up = { isServer: !Ur, useCSSOMInjection: !cp };
class Do {
  static registerId(t) {
    return Qr(t);
  }
  constructor(t = qn, n = {}, r) {
    this.options = Object.assign(Object.assign({}, Up), t), this.gs = n, this.keyframeIds = /* @__PURE__ */ new Set(), this.names = new Map(r), this.server = !!t.isServer, !this.server && Ur && Fs && (Fs = !1, $i(this)), ic(this, () => ((o) => {
      const l = o.getTag(), { length: u } = l;
      let p = "";
      for (let d = 0; d < u; d++) {
        const m = fp(d);
        if (m === void 0) continue;
        const g = o.names.get(m);
        if (g === void 0 || !g.size) continue;
        const y = l.getGroup(d);
        if (y.length === 0) continue;
        const S = Nn + ".g" + d + '[id="' + m + '"]';
        let C = "";
        for (const x of g) x.length > 0 && (C += x + ",");
        p += y + S + '{content:"' + C + '"}' + _a;
      }
      return p;
    })(this));
  }
  rehydrate() {
    !this.server && Ur && $i(this);
  }
  reconstructWithOptions(t, n = !0) {
    const r = new Do(Object.assign(Object.assign({}, this.options), t), this.gs, n && this.names || void 0);
    return r.keyframeIds = new Set(this.keyframeIds), !this.server && Ur && t.target !== this.options.target && la(this.options.target) !== la(t.target) && $i(r), r;
  }
  allocateGSInstance(t) {
    return this.gs[t] = (this.gs[t] || 0) + 1;
  }
  getTag() {
    return this.tag || (this.tag = (t = (({ useCSSOMInjection: n, target: r, nonce: o }) => n ? new zp(r, o) : new Fp(r, o))(this.options), new Ip(t)));
    var t;
  }
  hasNameForId(t, n) {
    var r, o;
    return (o = (r = this.names.get(t)) === null || r === void 0 ? void 0 : r.has(n)) !== null && o !== void 0 && o;
  }
  registerName(t, n) {
    Qr(t), t.startsWith(up) && this.keyframeIds.add(t);
    const r = this.names.get(t);
    r ? r.add(n) : this.names.set(t, /* @__PURE__ */ new Set([n]));
  }
  insertRules(t, n, r) {
    this.registerName(t, n), this.getTag().insertRules(Qr(t), r);
  }
  clearNames(t) {
    this.names.has(t) && this.names.get(t).clear();
  }
  clearRules(t) {
    this.getTag().clearGroup(Qr(t)), this.clearNames(t);
  }
  clearTag() {
    this.tag = void 0;
  }
}
const sc = /* @__PURE__ */ new WeakSet(), Bp = { animationIterationCount: 1, aspectRatio: 1, borderImageOutset: 1, borderImageSlice: 1, borderImageWidth: 1, columnCount: 1, columns: 1, flex: 1, flexGrow: 1, flexShrink: 1, gridRow: 1, gridRowEnd: 1, gridRowSpan: 1, gridRowStart: 1, gridColumn: 1, gridColumnEnd: 1, gridColumnSpan: 1, gridColumnStart: 1, fontWeight: 1, lineHeight: 1, opacity: 1, order: 1, orphans: 1, scale: 1, tabSize: 1, widows: 1, zIndex: 1, zoom: 1, WebkitLineClamp: 1, fillOpacity: 1, floodOpacity: 1, stopOpacity: 1, strokeDasharray: 1, strokeDashoffset: 1, strokeMiterlimit: 1, strokeOpacity: 1, strokeWidth: 1 };
function Hp(e, t) {
  return t == null || typeof t == "boolean" || t === "" ? "" : typeof t != "number" || t === 0 || e in Bp || e.startsWith("--") ? String(t).trim() : t + "px";
}
const Sn = 47;
function Us(e) {
  if (e.charCodeAt(0) === 45 && e.charCodeAt(1) === 45) return e;
  let t = "";
  for (let n = 0; n < e.length; n++) {
    const r = e.charCodeAt(n);
    t += r >= 65 && r <= 90 ? "-" + String.fromCharCode(r + 32) : e[n];
  }
  return t.startsWith("ms-") ? "-" + t : t;
}
const Wp = Symbol.for("sc-keyframes");
function ca(e) {
  return typeof e == "object" && e !== null && Wp in e;
}
function lc(e) {
  return Ro(e) && !(e.prototype && e.prototype.isReactComponent);
}
const cc = (e) => e == null || e === !1 || e === "", qp = Symbol.for("react.client.reference");
function Bs(e) {
  return e.$$typeof === qp;
}
function Hs(e) {
  const t = e.$$id, n = (t && t.includes("#") ? t.split("#").pop() : t) || e.name || "unknown";
  console.warn(`Interpolating a client component (${n}) as a selector is not supported in server components. The component selector pattern requires access to the component's internal class name, which is not available across the server/client boundary. Use a plain CSS class selector instead.`);
}
function uc(e, t) {
  for (const n in e) {
    const r = e[n];
    e.hasOwnProperty(n) && !cc(r) && (Array.isArray(r) && sc.has(r) || Ro(r) ? t.push(Us(n) + ":", r, ";") : Rn(r) ? (t.push(n + " {"), uc(r, t), t.push("}")) : t.push(Us(n) + ": " + Hp(n, r) + ";"));
  }
}
function Tn(e, t, n, r, o = []) {
  if (cc(e)) return o;
  const l = typeof e;
  if (l === "string") return o.push(e), o;
  if (l === "function") {
    if (Bs(e)) return se.env.NODE_ENV !== "production" && Hs(e), o;
    if (lc(e) && t) {
      const u = e(t);
      return se.env.NODE_ENV === "production" || typeof u != "object" || Array.isArray(u) || ca(u) || Rn(u) || u === null || console.error(`${Aa(e)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), Tn(u, t, n, r, o);
    }
    return o.push(e), o;
  }
  if (Array.isArray(e)) {
    for (let u = 0; u < e.length; u++) Tn(e[u], t, n, r, o);
    return o;
  }
  return oc(e) ? (o.push(`.${e.styledComponentId}`), o) : ca(e) ? (n ? (e.inject(n, r), o.push(e.getName(r))) : o.push(e), o) : Bs(e) ? (se.env.NODE_ENV !== "production" && Hs(e), o) : Rn(e) ? e.toString !== Object.prototype.toString ? (o.push(e.toString()), o) : (uc(e, o), o) : (o.push(e.toString()), o);
}
const Gp = ec(No);
class Vp {
  constructor(t, n, r) {
    this.rules = t, this.componentId = n, this.baseHash = _n(Gp, n), this.baseStyle = r, Do.registerId(n);
  }
  generateAndInjectStyles(t, n, r) {
    let o = this.baseStyle ? this.baseStyle.generateAndInjectStyles(t, n, r) : "";
    {
      let l = "";
      for (let u = 0; u < this.rules.length; u++) {
        const p = this.rules[u];
        if (typeof p == "string") l += p;
        else if (p) if (lc(p)) {
          const d = p(t);
          typeof d == "string" ? l += d : d != null && d !== !1 && (se.env.NODE_ENV === "production" || typeof d != "object" || Array.isArray(d) || ca(d) || Rn(d) || console.error(`${Aa(p)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), l += $s(Tn(d, t, n, r)));
        } else l += $s(Tn(p, t, n, r));
      }
      if (l) {
        this.dynamicNameCache || (this.dynamicNameCache = /* @__PURE__ */ new Map());
        const u = r.hash ? r.hash + l : l;
        let p = this.dynamicNameCache.get(u);
        if (!p) {
          if (p = Ql(_n(_n(this.baseHash, r.hash), l) >>> 0), this.dynamicNameCache.size >= 200) {
            const d = this.dynamicNameCache.keys().next().value;
            d !== void 0 && this.dynamicNameCache.delete(d);
          }
          this.dynamicNameCache.set(u, p);
        }
        if (!n.hasNameForId(this.componentId, p)) {
          const d = r(l, "." + p, void 0, this.componentId);
          n.insertRules(this.componentId, p, d);
        }
        o = Mr(o, p);
      }
    }
    return o;
  }
}
const Yp = /&/g;
function dc(e, t) {
  let n = 0;
  for (; --t >= 0 && e.charCodeAt(t) === 92; ) n++;
  return !(1 & ~n);
}
function zi(e) {
  const t = e.length;
  let n = "", r = 0, o = 0, l = 0, u = !1, p = !1;
  for (let d = 0; d < t; d++) {
    const m = e.charCodeAt(d);
    if (l !== 0 || u || m !== Sn || e.charCodeAt(d + 1) !== 42) if (u) m === 42 && e.charCodeAt(d + 1) === Sn && (u = !1, d++);
    else if (m !== 34 && m !== 39 || dc(e, d)) {
      if (l === 0) if (m === 123) o++;
      else if (m === 125) {
        if (o--, o < 0) {
          p = !0;
          let g = d + 1;
          for (; g < t; ) {
            const y = e.charCodeAt(g);
            if (y === 59 || y === 10) break;
            g++;
          }
          g < t && e.charCodeAt(g) === 59 && g++, o = 0, d = g - 1, r = g;
          continue;
        }
        o === 0 && (n += e.substring(r, d + 1), r = d + 1);
      } else m === 59 && o === 0 && (n += e.substring(r, d + 1), r = d + 1);
    } else l === 0 ? l = m : l === m && (l = 0);
    else u = !0, d++;
  }
  return p || o !== 0 || l !== 0 ? (r < t && o === 0 && l === 0 && (n += e.substring(r)), n) : e;
}
function pc(e, t) {
  const n = t + " ", r = "," + n;
  for (let o = 0; o < e.length; o++) {
    const l = e[o];
    if (l.type === "rule") {
      l.value = (n + l.value).replaceAll(",", r);
      const u = l.props, p = [];
      for (let d = 0; d < u.length; d++) p[d] = n + u[d];
      l.props = p;
    }
    Array.isArray(l.children) && l.type !== "@keyframes" && pc(l.children, t);
  }
  return e;
}
function Kp({ options: e = qn, plugins: t = Ta } = qn) {
  let n, r, o;
  const l = (S, C, x) => x.startsWith(r) && x.endsWith(r) && x.replaceAll(r, "").length > 0 ? `.${n}` : S, u = t.slice();
  u.push((S) => {
    S.type === Ao && S.value.includes("&") && (o || (o = new RegExp(`\\${r}\\b`, "g")), S.props[0] = S.props[0].replace(Yp, r).replace(o, l));
  }), e.prefix && u.push(lp), u.push(ip);
  let p = [];
  const d = ap(u.concat(sp((S) => p.push(S)))), m = (S, C = "", x = "", k = "&") => {
    n = k, r = C, o = void 0;
    const N = (function(w) {
      const j = w.indexOf("//") !== -1, I = w.indexOf("}") !== -1;
      if (!j && !I) return w;
      if (!j) return zi(w);
      const R = w.length;
      let T = "", v = 0, A = 0, G = 0, ne = 0, P = 0, re = !1;
      for (; A < R; ) {
        const z = w.charCodeAt(A);
        if (z !== 34 && z !== 39 || dc(w, A)) if (G === 0) if (z === Sn && A + 1 < R && w.charCodeAt(A + 1) === 42) {
          for (A += 2; A + 1 < R && (w.charCodeAt(A) !== 42 || w.charCodeAt(A + 1) !== Sn); ) A++;
          A += 2;
        } else if (z !== 40) if (z !== 41) if (ne > 0) A++;
        else if (z === 42 && A + 1 < R && w.charCodeAt(A + 1) === Sn) T += w.substring(v, A), A += 2, v = A, re = !0;
        else if (z === Sn && A + 1 < R && w.charCodeAt(A + 1) === Sn) {
          for (T += w.substring(v, A); A < R && w.charCodeAt(A) !== 10; ) A++;
          v = A, re = !0;
        } else z === 123 ? P++ : z === 125 && P--, A++;
        else ne > 0 && ne--, A++;
        else ne++, A++;
        else A++;
        else G === 0 ? G = z : G === z && (G = 0), A++;
      }
      return re ? (v < R && (T += w.substring(v)), P === 0 ? T : zi(T)) : P === 0 ? w : zi(w);
    })(S);
    let O = rp(x || C ? x + " " + C + " { " + N + " }" : N);
    return e.namespace && (O = pc(O, e.namespace)), p = [], wo(O, d), p;
  }, g = e;
  let y = aa;
  for (let S = 0; S < t.length; S++) t[S].name || Yr(15), y = _n(y, t[S].name);
  return g != null && g.namespace && (y = _n(y, g.namespace)), g != null && g.prefix && (y = _n(y, "p")), m.hash = y !== aa ? y.toString() : "", m;
}
const Xp = new Do(), Zp = Kp(), fc = ae.createContext({ shouldForwardProp: void 0, styleSheet: Xp, stylis: Zp, stylisPlugins: void 0 });
fc.Consumer;
function Jp() {
  return ae.useContext(fc);
}
const mc = ae.createContext(void 0);
mc.Consumer;
const Ws = Object.prototype.hasOwnProperty, Fi = {};
function Qp(e, t) {
  const n = typeof e != "string" ? "sc" : Jl(e);
  Fi[n] = (Fi[n] || 0) + 1;
  const r = n + "-" + vp(No + n + Fi[n]);
  return t ? t + "-" + r : r;
}
let Ui;
function ef(e, t, n) {
  const r = oc(e), o = e, l = !po(e), { attrs: u = Ta, componentId: p = Qp(t.displayName, t.parentComponentId), displayName: d = xp(e) } = t, m = t.displayName && t.componentId ? Jl(t.displayName) + "-" + t.componentId : t.componentId || p, g = r && o.attrs ? o.attrs.concat(u).filter(Boolean) : u;
  let { shouldForwardProp: y } = t;
  if (r && o.shouldForwardProp) {
    const k = o.shouldForwardProp;
    if (t.shouldForwardProp) {
      const N = t.shouldForwardProp;
      y = (O, w) => k(O, w) && N(O, w);
    } else y = k;
  }
  const S = new Vp(n, m, r ? o.componentStyle : void 0);
  function C(k, N) {
    return (function(O, w, j) {
      const { attrs: I, componentStyle: R, defaultProps: T, foldedComponentIds: v, styledComponentId: A, target: G } = O, ne = ae.useContext(mc), P = Jp(), re = O.shouldForwardProp || P.shouldForwardProp;
      se.env.NODE_ENV !== "production" && ae.useDebugValue && ae.useDebugValue(A);
      const z = hp(w, ne, T) || qn;
      let fe, oe;
      {
        const Te = ae.useRef(null), W = Te.current;
        if (W !== null && W[1] === z && W[2] === P.styleSheet && W[3] === P.stylis && W[7] === R && (function(Ae, V, Y) {
          const U = Ae, q = V;
          let D = 0;
          for (const Le in q) if (Ws.call(q, Le) && (D++, U[Le] !== q[Le])) return !1;
          return D === Y;
        })(W[0], w, W[4])) fe = W[5], oe = W[6];
        else {
          fe = (function(V, Y, U) {
            const q = Object.assign(Object.assign({}, Y), { className: void 0, theme: U }), D = V.length > 1;
            for (let Le = 0; Le < V.length; Le++) {
              const ht = V[Le], nt = Ro(ht) ? ht(D ? Object.assign({}, q) : q) : ht;
              for (const Ee in nt) Ee === "className" ? q.className = Mr(q.className, nt[Ee]) : Ee === "style" ? q.style = Object.assign(Object.assign({}, q.style), nt[Ee]) : Ee in Y && Y[Ee] === void 0 || (q[Ee] = nt[Ee]);
            }
            return "className" in Y && typeof Y.className == "string" && (q.className = Mr(q.className, Y.className)), q;
          })(I, w, z), oe = (function(V, Y, U, q) {
            const D = V.generateAndInjectStyles(Y, U, q);
            return se.env.NODE_ENV !== "production" && ae.useDebugValue && ae.useDebugValue(D), D;
          })(R, fe, P.styleSheet, P.stylis);
          let Ae = 0;
          for (const V in w) Ws.call(w, V) && Ae++;
          Te.current = [w, z, P.styleSheet, P.stylis, Ae, fe, oe, R];
        }
      }
      se.env.NODE_ENV !== "production" && O.warnTooManyClasses && O.warnTooManyClasses(oe);
      const $e = fe.as || G, pe = (function(Te, W, Ae, V) {
        const Y = {};
        for (const U in Te) Te[U] === void 0 || U[0] === "$" || U === "as" || U === "theme" && Te.theme === Ae || (U === "forwardedAs" ? Y.as = Te.forwardedAs : V && !V(U, W) || (Y[U] = Te[U], V || se.env.NODE_ENV !== "development" || Hd(U) || (Ui || (Ui = /* @__PURE__ */ new Set())).has(U) || !po(W) || W.includes("-") || (Ui.add(U), console.warn(`styled-components: it looks like an unknown prop "${U}" is being sent through to the DOM, which will likely trigger a React console error. If you would like automatic filtering of unknown props, you can opt-into that behavior via \`<StyleSheetManager shouldForwardProp={...}>\` (connect an API like \`@emotion/is-prop-valid\`) or consider using transient props (\`$\` prefix for automatic filtering.)`))));
        return Y;
      })(fe, $e, z, re);
      let gt = Mr(v, A);
      return oe && (gt += " " + oe), fe.className && (gt += " " + fe.className), pe[po($e) && $e.includes("-") ? "class" : "className"] = gt, j && (pe.ref = j), Tl($e, pe);
    })(x, k, N);
  }
  C.displayName = d;
  let x = ae.forwardRef(C);
  return x.attrs = g, x.componentStyle = S, x.displayName = d, x.shouldForwardProp = y, x.foldedComponentIds = r ? Mr(o.foldedComponentIds, o.styledComponentId) : "", x.styledComponentId = m, x.target = r ? o.target : e, Object.defineProperty(x, "defaultProps", { get() {
    return this._foldedDefaultProps;
  }, set(k) {
    this._foldedDefaultProps = r ? (function(N, ...O) {
      for (const w of O) sa(N, w, !0);
      return N;
    })({}, o.defaultProps, k) : k;
  } }), se.env.NODE_ENV !== "production" && (gp(d, m), x.warnTooManyClasses = /* @__PURE__ */ ((k, N) => {
    let O = {}, w = !1;
    return (j) => {
      !w && (O[j] = !0, Object.keys(O).length >= 200) && (console.warn(`Over 200 classes were generated for component ${k}${N ? ` with the id of "${N}"` : ""}.
Consider using the attrs method, together with a style object for frequently changed styles.
Example:
  const Component = styled.div.attrs(props => ({
    style: {
      background: props.background,
    },
  }))\`width: 100%;\`

  <Component />`), w = !0, O = {});
    };
  })(d, m)), ic(x, () => `.${x.styledComponentId}`), l && rc(x, e, { attrs: !0, componentStyle: !0, displayName: !0, foldedComponentIds: !0, shouldForwardProp: !0, styledComponentId: !0, target: !0 }), x;
}
var tf = /* @__PURE__ */ new Set(["a", "abbr", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "blockquote", "body", "button", "br", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "menu", "meter", "nav", "object", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "slot", "small", "span", "strong", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "foreignObject", "g", "image", "line", "linearGradient", "marker", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "switch", "symbol", "text", "textPath", "tspan", "use"]);
function qs(e, t) {
  const n = [e[0]];
  for (let r = 0, o = t.length; r < o; r += 1) n.push(t[r], e[r + 1]);
  return n;
}
const Gs = (e) => (sc.add(e), e);
function nf(e, ...t) {
  if (Ro(e) || Rn(e)) return Gs(Tn(qs(Ta, [e, ...t])));
  const n = e;
  return t.length === 0 && n.length === 1 && typeof n[0] == "string" ? Tn(n) : Gs(Tn(qs(n, t)));
}
function ua(e, t, n = qn) {
  if (!t) throw Yr(1, t);
  const r = (o, ...l) => e(t, n, nf(o, ...l));
  return r.attrs = (o) => ua(e, t, Object.assign(Object.assign({}, n), { attrs: Array.prototype.concat(n.attrs, o).filter(Boolean) })), r.withConfig = (o) => ua(e, t, Object.assign(Object.assign({}, n), o)), r;
}
const gc = (e) => ua(ef, e), Tt = gc;
tf.forEach((e) => {
  Tt[e] = gc(e);
});
se.env.NODE_ENV !== "production" && typeof navigator < "u" && navigator.product === "ReactNative" && console.warn(`It looks like you've imported 'styled-components' on React Native.
Perhaps you're looking to import 'styled-components/native'?
Read more about this at https://styled-components.com/docs/basics#react-native`);
const to = `__sc-${Nn}__`;
se.env.NODE_ENV !== "production" && se.env.NODE_ENV !== "test" && typeof window < "u" && (window[to] || (window[to] = 0), window[to] === 1 && console.warn(`It looks like there are several instances of 'styled-components' initialized in this application. This may cause dynamic styles to not render properly, errors during the rehydration process, a missing theme prop, and makes your application bigger without good reason.

See https://styled-components.com/docs/faqs#why-am-i-getting-a-warning-about-several-instances-of-module-on-the-page for more info.`), window[to] += 1);
Tt.div`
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
s.arrayOf(
  s.shape({
    text: s.string.isRequired,
    targetIdName: s.string.isRequired,
    icon: s.arrayOf(s.string)
  })
).isRequired, s.string.isRequired, s.bool;
var Bi = { exports: {} }, Hi = { exports: {} }, Wi, Vs;
function rf() {
  if (Vs) return Wi;
  Vs = 1;
  var e = 1e3, t = e * 60, n = t * 60, r = n * 24, o = r * 365.25;
  Wi = function(m, g) {
    g = g || {};
    var y = typeof m;
    if (y === "string" && m.length > 0)
      return l(m);
    if (y === "number" && isNaN(m) === !1)
      return g.long ? p(m) : u(m);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(m)
    );
  };
  function l(m) {
    if (m = String(m), !(m.length > 100)) {
      var g = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
        m
      );
      if (g) {
        var y = parseFloat(g[1]), S = (g[2] || "ms").toLowerCase();
        switch (S) {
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
  function u(m) {
    return m >= r ? Math.round(m / r) + "d" : m >= n ? Math.round(m / n) + "h" : m >= t ? Math.round(m / t) + "m" : m >= e ? Math.round(m / e) + "s" : m + "ms";
  }
  function p(m) {
    return d(m, r, "day") || d(m, n, "hour") || d(m, t, "minute") || d(m, e, "second") || m + " ms";
  }
  function d(m, g, y) {
    if (!(m < g))
      return m < g * 1.5 ? Math.floor(m / g) + " " + y : Math.ceil(m / g) + " " + y + "s";
  }
  return Wi;
}
var Ys;
function of() {
  return Ys || (Ys = 1, (function(e, t) {
    t = e.exports = o.debug = o.default = o, t.coerce = d, t.disable = u, t.enable = l, t.enabled = p, t.humanize = rf(), t.names = [], t.skips = [], t.formatters = {};
    var n;
    function r(m) {
      var g = 0, y;
      for (y in m)
        g = (g << 5) - g + m.charCodeAt(y), g |= 0;
      return t.colors[Math.abs(g) % t.colors.length];
    }
    function o(m) {
      function g() {
        if (g.enabled) {
          var y = g, S = +/* @__PURE__ */ new Date(), C = S - (n || S);
          y.diff = C, y.prev = n, y.curr = S, n = S;
          for (var x = new Array(arguments.length), k = 0; k < x.length; k++)
            x[k] = arguments[k];
          x[0] = t.coerce(x[0]), typeof x[0] != "string" && x.unshift("%O");
          var N = 0;
          x[0] = x[0].replace(/%([a-zA-Z%])/g, function(w, j) {
            if (w === "%%") return w;
            N++;
            var I = t.formatters[j];
            if (typeof I == "function") {
              var R = x[N];
              w = I.call(y, R), x.splice(N, 1), N--;
            }
            return w;
          }), t.formatArgs.call(y, x);
          var O = g.log || t.log || console.log.bind(console);
          O.apply(y, x);
        }
      }
      return g.namespace = m, g.enabled = t.enabled(m), g.useColors = t.useColors(), g.color = r(m), typeof t.init == "function" && t.init(g), g;
    }
    function l(m) {
      t.save(m), t.names = [], t.skips = [];
      for (var g = (typeof m == "string" ? m : "").split(/[\s,]+/), y = g.length, S = 0; S < y; S++)
        g[S] && (m = g[S].replace(/\*/g, ".*?"), m[0] === "-" ? t.skips.push(new RegExp("^" + m.substr(1) + "$")) : t.names.push(new RegExp("^" + m + "$")));
    }
    function u() {
      t.enable("");
    }
    function p(m) {
      var g, y;
      for (g = 0, y = t.skips.length; g < y; g++)
        if (t.skips[g].test(m))
          return !1;
      for (g = 0, y = t.names.length; g < y; g++)
        if (t.names[g].test(m))
          return !0;
      return !1;
    }
    function d(m) {
      return m instanceof Error ? m.stack || m.message : m;
    }
  })(Hi, Hi.exports)), Hi.exports;
}
var Ks;
function af() {
  return Ks || (Ks = 1, (function(e, t) {
    var n = { env: { NODE_ENV: "production" } };
    t = e.exports = of(), t.log = l, t.formatArgs = o, t.save = u, t.load = p, t.useColors = r, t.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : d(), t.colors = [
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
    t.formatters.j = function(m) {
      try {
        return JSON.stringify(m);
      } catch (g) {
        return "[UnexpectedJSONParseError]: " + g.message;
      }
    };
    function o(m) {
      var g = this.useColors;
      if (m[0] = (g ? "%c" : "") + this.namespace + (g ? " %c" : " ") + m[0] + (g ? "%c " : " ") + "+" + t.humanize(this.diff), !!g) {
        var y = "color: " + this.color;
        m.splice(1, 0, y, "color: inherit");
        var S = 0, C = 0;
        m[0].replace(/%[a-zA-Z%]/g, function(x) {
          x !== "%%" && (S++, x === "%c" && (C = S));
        }), m.splice(C, 0, y);
      }
    }
    function l() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function u(m) {
      try {
        m == null ? t.storage.removeItem("debug") : t.storage.debug = m;
      } catch {
      }
    }
    function p() {
      var m;
      try {
        m = t.storage.debug;
      } catch {
      }
      return !m && typeof n < "u" && "env" in n && (m = n.env.DEBUG), m;
    }
    t.enable(p());
    function d() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(Bi, Bi.exports)), Bi.exports;
}
var qi, Xs;
function sf() {
  if (Xs) return qi;
  Xs = 1;
  var e = af()("jsonp");
  qi = r;
  var t = 0;
  function n() {
  }
  function r(o, l, u) {
    typeof l == "function" && (u = l, l = {}), l || (l = {});
    var p = l.prefix || "__jp", d = l.name || p + t++, m = l.param || "callback", g = l.timeout != null ? l.timeout : 6e4, y = encodeURIComponent, S = document.getElementsByTagName("script")[0] || document.head, C, x;
    g && (x = setTimeout(function() {
      k(), u && u(new Error("Timeout"));
    }, g));
    function k() {
      C.parentNode && C.parentNode.removeChild(C), window[d] = n, x && clearTimeout(x);
    }
    function N() {
      window[d] && k();
    }
    return window[d] = function(O) {
      e("jsonp got", O), k(), u && u(null, O);
    }, o += (~o.indexOf("?") ? "&" : "?") + m + "=" + y(d), o = o.replace("?&", "?"), e('jsonp req "%s"', o), C = document.createElement("script"), C.src = o, S.parentNode.insertBefore(C, S), N;
  }
  return qi;
}
var lf = sf();
const Pn = /* @__PURE__ */ wa(lf);
var cf = Object.defineProperty, uf = Object.defineProperties, df = Object.getOwnPropertyDescriptors, xo = Object.getOwnPropertySymbols, hc = Object.prototype.hasOwnProperty, yc = Object.prototype.propertyIsEnumerable, Zs = (e, t, n) => t in e ? cf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Z = (e, t) => {
  for (var n in t || (t = {}))
    hc.call(t, n) && Zs(e, n, t[n]);
  if (xo)
    for (var n of xo(t))
      yc.call(t, n) && Zs(e, n, t[n]);
  return e;
}, ue = (e, t) => uf(e, df(t)), de = (e, t) => {
  var n = {};
  for (var r in e)
    hc.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && xo)
    for (var r of xo(e))
      t.indexOf(r) < 0 && yc.call(e, r) && (n[r] = e[r]);
  return n;
};
class pf extends Error {
  constructor(t) {
    super(t), this.name = "AssertionError";
  }
}
function ye(e, t) {
  if (!e)
    throw new pf(t);
}
function ce(e) {
  const t = Object.entries(e).filter(([, n]) => n != null).map(([n, r]) => `${encodeURIComponent(n)}=${encodeURIComponent(String(r))}`);
  return t.length > 0 ? `?${t.join("&")}` : "";
}
const ff = {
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
}, mf = (e) => !!e && (typeof e == "object" || typeof e == "function") && "then" in e && typeof e.then == "function", gf = (e, t) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - e / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - t / 2
}), hf = (e, t) => ({
  top: (window.screen.height - t) / 2,
  left: (window.screen.width - e) / 2
});
function yf(e) {
  var t;
  const n = kl.toArray(e);
  if (n.length !== 1)
    return;
  const [r] = n;
  if (_l(r))
    return r.props.round ? "50%" : (t = r.props.borderRadius) != null ? t : 0;
}
function bc(e) {
  return kl.toArray(e).some((t) => typeof t == "string" ? t.trim().length > 0 : typeof t == "number" ? !0 : _l(t) ? bc(t.props.children) : !1);
}
function bf(e, t, n) {
  var r = t, { height: o, width: l } = r, u = de(r, ["height", "width"]);
  const p = Z({
    height: o,
    width: l,
    location: "no",
    toolbar: "no",
    status: "no",
    directories: "no",
    menubar: "no",
    scrollbars: "yes",
    resizable: "no",
    centerscreen: "yes",
    chrome: "yes"
  }, u), d = window.open(
    e,
    "",
    Object.keys(p).map((m) => `${m}=${p[m]}`).join(", ")
  );
  if (n) {
    const m = window.setInterval(() => {
      try {
        (d === null || d.closed) && (window.clearInterval(m), n(d));
      } catch (g) {
        console.error(g);
      }
    }, 1e3);
  }
  return d;
}
function Se(e) {
  var t = e, {
    "aria-label": n,
    "aria-labelledby": r,
    beforeOnClick: o,
    children: l,
    className: u,
    disabled: p,
    disabledStyle: d = { opacity: 0.6 },
    forwardedRef: m,
    htmlTitle: g,
    networkLink: y,
    networkName: S,
    onClick: C,
    onShareWindowClose: x,
    openShareDialogOnClick: k = !0,
    opts: N,
    resetButtonStyle: O = !0,
    style: w,
    title: j,
    type: I = "button",
    url: R,
    windowHeight: T = 400,
    windowPosition: v = "windowCenter",
    windowWidth: A = 550
  } = t, G = de(t, [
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
  const ne = yf(l), P = !n && !r && !bc(l) ? ff[S] : void 0, re = async (oe) => {
    if (p)
      return;
    const $e = y(R, N);
    if (oe.preventDefault(), o) {
      const pe = o();
      mf(pe) && await pe;
    }
    if (k) {
      const pe = Z({
        height: T,
        width: A
      }, v === "windowCenter" ? gf(A, T) : hf(A, T));
      bf($e, pe, x);
    }
    C && C(oe, $e);
  }, z = Ut(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!p,
      disabled: !!p
    },
    u
  ), fe = Z(Z(O ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: ne,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, w), p && d);
  return /* @__PURE__ */ b.jsx(
    "button",
    ue(Z({}, G), {
      "aria-label": n || P,
      "aria-labelledby": r,
      className: z,
      disabled: p,
      onClick: re,
      ref: m,
      style: fe,
      title: g,
      type: I,
      children: l
    })
  );
}
function wf(e, { title: t, separator: n }) {
  return ye(e, "bluesky.url"), "https://bsky.app/intent/compose" + ce({
    text: t ? t + n + e : e
  });
}
const vf = be(
  (e, t) => {
    var n = e, { separator: r, title: o } = n, l = de(n, ["separator", "title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, l), {
        forwardedRef: t,
        networkName: "bluesky",
        networkLink: wf,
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
vf.displayName = "BlueskyShareButton";
function xf(e, { subject: t, body: n, separator: r }) {
  return "mailto:" + ce({ subject: t, body: n ? n + r + e : e });
}
const Sf = be(
  (e, t) => {
    var n = e, { body: r, separator: o, subject: l } = n, u = de(n, ["body", "separator", "subject"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, u), {
        forwardedRef: t,
        networkName: "email",
        networkLink: xf,
        onClick: (p, d) => {
          window.location.href = d;
        },
        openShareDialogOnClick: !1,
        opts: {
          subject: l,
          body: r,
          separator: o || " "
        }
      })
    );
  }
);
Sf.displayName = "EmailShareButton";
function kf(e, { appId: t, redirectUri: n, to: r }) {
  return "https://www.facebook.com/dialog/send" + ce({
    link: e,
    redirect_uri: n || e,
    app_id: t,
    to: r
  });
}
const _f = be((e, t) => {
  var n = e, { appId: r, redirectUri: o, to: l } = n, u = de(n, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ b.jsx(
    Se,
    ue(Z({}, u), {
      forwardedRef: t,
      networkName: "facebookmessenger",
      networkLink: kf,
      opts: {
        appId: r,
        redirectUri: o,
        to: l
      },
      windowHeight: 820,
      windowWidth: 1e3
    })
  );
});
_f.displayName = "FacebookMessengerShareButton";
function Tf(e, { hashtag: t }) {
  return ye(e, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + ce({ u: e, hashtag: t });
}
const Af = be(
  (e, t) => {
    var n = e, { hashtag: r } = n, o = de(n, ["hashtag"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, o), {
        forwardedRef: t,
        networkName: "facebook",
        networkLink: Tf,
        opts: { hashtag: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Af.displayName = "FacebookShareButton";
function Ef() {
  const e = io(!1);
  return Xt(() => (e.current = !0, () => {
    e.current = !1;
  }), []), Qi(() => e.current, []);
}
function Of(e) {
  var t = e, {
    children: n = (S) => S,
    className: r,
    getCount: o,
    url: l
  } = t, u = de(t, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const p = Ef(), [d, m] = Vt(void 0), [g, y] = Vt(!1);
  return Xt(() => {
    y(!0), o(l, (S) => {
      p() && (m(S), y(!1));
    });
  }, [l]), /* @__PURE__ */ b.jsx("span", ue(Z({ className: Ut("react-share__ShareCount", r) }, u), { children: !g && d !== void 0 && n(d) }));
}
function jn(e) {
  const t = (n) => /* @__PURE__ */ b.jsx(Of, Z({ getCount: e }, n));
  return t.displayName = `ShareCount(${e.name})`, t;
}
function Cf(e, t) {
  const n = `https://graph.facebook.com/?id=${e}&fields=og_object{engagement}`;
  Pn(n, (r, o) => {
    t(
      !r && o && o.og_object && o.og_object.engagement ? o.og_object.engagement.count : void 0
    );
  });
}
jn(Cf);
function Nf(e, { title: t }) {
  return ye(e, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${e}&title=${t}`;
}
const Rf = be(
  (e, t) => {
    var n = e, { title: r } = n, o = de(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, o), {
        forwardedRef: t,
        networkName: "hatena",
        networkLink: Nf,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Rf.displayName = "HatenaShareButton";
function Df(e, t) {
  Pn(
    "https://bookmark.hatenaapis.com/count/entry" + ce({
      url: e
    }),
    (n, r) => {
      t(r ?? void 0);
    }
  );
}
jn(Df);
function If(e, { title: t, description: n }) {
  return ye(e, "instapaper.url"), "http://www.instapaper.com/hello2" + ce({
    url: e,
    title: t,
    description: n
  });
}
const Lf = be(
  (e, t) => {
    var n = e, { description: r, title: o } = n, l = de(n, ["description", "title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, l), {
        forwardedRef: t,
        networkName: "instapaper",
        networkLink: If,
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
Lf.displayName = "InstapaperShareButton";
function Pf(e, { title: t }) {
  return ye(e, "line.url"), "https://social-plugins.line.me/lineit/share" + ce({
    url: e,
    text: t
  });
}
const jf = be(
  (e, t) => {
    var n = e, { title: r } = n, o = de(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, o), {
        forwardedRef: t,
        networkName: "line",
        networkLink: Pf,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
jf.displayName = "LineShareButton";
function Mf(e, { title: t, summary: n, source: r }) {
  return ye(e, "linkedin.url"), "https://linkedin.com/shareArticle" + ce({ url: e, mini: "true", title: t, summary: n, source: r });
}
const $f = be(
  (e, t) => {
    var n = e, { source: r, summary: o, title: l } = n, u = de(n, ["source", "summary", "title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, u), {
        forwardedRef: t,
        networkName: "linkedin",
        networkLink: Mf,
        opts: { title: l, summary: o, source: r },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
$f.displayName = "LinkedinShareButton";
function zf(e, { title: t, description: n }) {
  return ye(e, "livejournal.url"), "https://www.livejournal.com/update.bml" + ce({
    subject: t,
    event: n
  });
}
const Ff = be(
  (e, t) => {
    var n = e, { description: r, title: o } = n, l = de(n, ["description", "title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, l), {
        forwardedRef: t,
        networkName: "livejournal",
        networkLink: zf,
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
Ff.displayName = "LivejournalShareButton";
function Uf(e, { title: t, description: n, imageUrl: r }) {
  return ye(e, "mailru.url"), "https://connect.mail.ru/share" + ce({
    url: e,
    title: t,
    description: n,
    image_url: r
  });
}
const Bf = be(
  (e, t) => {
    var n = e, { description: r, imageUrl: o, title: l } = n, u = de(n, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, u), {
        forwardedRef: t,
        networkName: "mailru",
        networkLink: Uf,
        opts: {
          title: l,
          description: r,
          imageUrl: o
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Bf.displayName = "MailruShareButton";
function Hf(e, { title: t, description: n, image: r }) {
  return ye(e, "ok.url"), "https://connect.ok.ru/offer" + ce({
    url: e,
    title: t,
    description: n,
    imageUrl: r
  });
}
const Wf = be(
  (e, t) => {
    var n = e, { description: r, image: o, title: l } = n, u = de(n, ["description", "image", "title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, u), {
        forwardedRef: t,
        networkName: "ok",
        networkLink: Hf,
        opts: {
          title: l,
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
Wf.displayName = "OKShareButton";
function qf(e, t) {
  window.OK || (window.OK = {
    Share: {
      count: function(o, l) {
        var u, p;
        (p = (u = window.OK.callbacks)[o]) == null || p.call(u, l);
      }
    },
    callbacks: []
  });
  const n = "https://connect.ok.ru/dk", r = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(o, l) {
      var u, p;
      const d = o === "" ? 0 : parseInt(o.replace("react-share-", ""), 10);
      (p = (u = window.OK.callbacks)[d]) == null || p.call(u, l === "" ? void 0 : parseInt(l, 10));
    }
  }, window.OK.callbacks.push(t), Pn(
    n + ce({
      "st.cmd": "extLike",
      uid: `react-share-${r}`,
      ref: e
    })
  );
}
jn(qf);
function Gf(e, { media: t, description: n, pinId: r }) {
  return r ? `https://pinterest.com/pin/${r}/repin/x/` : (ye(e, "pinterest.url"), ye(t, "pinterest.media"), "https://pinterest.com/pin/create/button/" + ce({
    url: e,
    media: t,
    description: n
  }));
}
const Vf = be(
  (e, t) => {
    var n = e, { description: r, media: o, pinId: l } = n, u = de(n, ["description", "media", "pinId"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, u), {
        forwardedRef: t,
        networkName: "pinterest",
        networkLink: Gf,
        opts: {
          media: o,
          description: r,
          pinId: l
        },
        windowHeight: 730,
        windowWidth: 1e3
      })
    );
  }
);
Vf.displayName = "PinterestShareButton";
function Yf(e, t) {
  Pn(
    "https://api.pinterest.com/v1/urls/count.json" + ce({
      url: e
    }),
    (n, r) => {
      t(r ? r.count : void 0);
    }
  );
}
jn(Yf);
function Kf(e, { title: t }) {
  return ye(e, "pocket.url"), "https://getpocket.com/save" + ce({
    url: e,
    title: t
  });
}
const Xf = be(
  (e, t) => {
    var n = e, { title: r } = n, o = de(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, o), {
        forwardedRef: t,
        networkName: "pocket",
        networkLink: Kf,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
Xf.displayName = "PocketShareButton";
function Zf(e, { title: t }) {
  return ye(e, "reddit.url"), "https://www.reddit.com/submit" + ce({
    url: e,
    title: t
  });
}
const Jf = be(
  (e, t) => {
    var n = e, { title: r } = n, o = de(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, o), {
        forwardedRef: t,
        networkName: "reddit",
        networkLink: Zf,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Jf.displayName = "RedditShareButton";
function Qf(e, { title: t }) {
  return ye(e, "gab.url"), "https://gab.com/compose" + ce({
    url: e,
    text: t
  });
}
const em = be(
  (e, t) => {
    var n = e, { title: r } = n, o = de(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, o), {
        forwardedRef: t,
        networkName: "gab",
        networkLink: Qf,
        opts: { title: r },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
em.displayName = "GabShareButton";
function tm(e, t) {
  const n = `https://www.reddit.com/api/info.json?limit=1&url=${e}`;
  Pn(n, { param: "jsonp" }, (r, o) => {
    t(
      !r && o && o.data && o.data.children.length > 0 && o.data.children[0].data.score ? o.data.children[0].data.score : void 0
    );
  });
}
jn(tm);
function nm(e, { title: t }) {
  return ye(e, "telegram.url"), "https://telegram.me/share/url" + ce({
    url: e,
    text: t
  });
}
const rm = be(
  (e, t) => {
    var n = e, { title: r } = n, o = de(n, ["title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, o), {
        forwardedRef: t,
        networkName: "telegram",
        networkLink: nm,
        opts: { title: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
rm.displayName = "TelegramShareButton";
function om(e, { title: t }) {
  return ye(e, "threads.url"), "https://threads.net/intent/post" + ce({
    url: e,
    text: t
  });
}
const im = be(
  (e, t) => {
    var n = e, { hashtags: r, related: o, title: l, via: u } = n, p = de(n, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, p), {
        forwardedRef: t,
        networkName: "threads",
        networkLink: om,
        opts: { title: l },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
im.displayName = "ThreadsShareButton";
function am(e, {
  title: t,
  caption: n,
  tags: r,
  posttype: o
}) {
  return ye(e, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + ce({
    canonicalUrl: e,
    title: t,
    caption: n,
    tags: r,
    posttype: o
  });
}
const sm = be(
  (e, t) => {
    var n = e, { caption: r, posttype: o, tags: l, title: u } = n, p = de(n, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, p), {
        forwardedRef: t,
        networkName: "tumblr",
        networkLink: am,
        opts: {
          title: u,
          tags: (l || []).join(","),
          caption: r,
          posttype: o || "link"
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
sm.displayName = "TumblrShareButton";
function lm(e, t) {
  return Pn(
    "https://api.tumblr.com/v2/share/stats" + ce({
      url: e
    }),
    (n, r) => {
      t(!n && r && r.response ? r.response.note_count : void 0);
    }
  );
}
jn(lm);
function cm(e, {
  title: t,
  via: n,
  hashtags: r = [],
  related: o = []
}) {
  return ye(e, "x.url"), ye(Array.isArray(r), "x.hashtags is not an array"), ye(Array.isArray(o), "x.related is not an array"), "https://twitter.com/intent/tweet" + ce({
    url: e,
    text: t,
    via: n,
    hashtags: r.length > 0 ? r.join(",") : void 0,
    related: o.length > 0 ? o.join(",") : void 0
  });
}
const wc = be(
  (e, t) => {
    var n = e, { hashtags: r, related: o, title: l, via: u } = n, p = de(n, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, p), {
        forwardedRef: t,
        networkName: "twitter",
        networkLink: cm,
        opts: {
          hashtags: r,
          title: l,
          via: u,
          related: o
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
wc.displayName = "XShareButton";
const um = be((e, t) => /* @__PURE__ */ b.jsx(wc, ue(Z({}, e), { ref: t })));
um.displayName = "TwitterShareButton";
function dm(e, { title: t, separator: n }) {
  return ye(e, "viber.url"), "viber://forward" + ce({
    text: t ? t + n + e : e
  });
}
const pm = be(
  (e, t) => {
    var n = e, { separator: r, title: o } = n, l = de(n, ["separator", "title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, l), {
        forwardedRef: t,
        networkName: "viber",
        networkLink: dm,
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
function fm(e, { title: t, image: n, noParse: r, noVkLinks: o }) {
  return ye(e, "vk.url"), "https://vk.com/share.php" + ce({
    url: e,
    title: t,
    image: n,
    noparse: r ? 1 : 0,
    no_vk_links: o ? 1 : 0
  });
}
const mm = be(
  (e, t) => {
    var n = e, { image: r, noParse: o, noVkLinks: l, title: u } = n, p = de(n, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, p), {
        forwardedRef: t,
        networkName: "vk",
        networkLink: fm,
        opts: {
          title: u,
          image: r,
          noParse: o,
          noVkLinks: l
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
mm.displayName = "VKShareButton";
function gm(e, t) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (o, l) => {
      var u, p;
      return (p = (u = window.VK.callbacks) == null ? void 0 : u[o]) == null ? void 0 : p.call(u, l);
    }
  }, window.VK.callbacks = [];
  const n = "https://vk.com/share.php", r = window.VK.callbacks.length;
  return window.VK.callbacks.push(t), Pn(
    n + ce({
      act: "count",
      index: r,
      url: e
    })
  );
}
jn(gm);
function hm(e, { title: t, image: n }) {
  return ye(e, "weibo.url"), "http://service.weibo.com/share/share.php" + ce({
    url: e,
    title: t,
    pic: n
  });
}
const ym = be(
  (e, t) => {
    var n = e, { image: r, title: o } = n, l = de(n, ["image", "title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, l), {
        forwardedRef: t,
        networkName: "weibo",
        networkLink: hm,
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
ym.displayName = "WeiboShareButton";
function bm(e, { title: t, separator: n }) {
  return ye(e, "whatsapp.url"), "https://api.whatsapp.com/send" + ce({
    text: t ? t + n + e : e
  });
}
const wm = be(
  (e, t) => {
    var n = e, { separator: r, title: o } = n, l = de(n, ["separator", "title"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, l), {
        forwardedRef: t,
        networkName: "whatsapp",
        networkLink: bm,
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
wm.displayName = "WhatsappShareButton";
function vm(e, { quote: t, hashtag: n }) {
  return ye(e, "workplace.url"), "https://work.facebook.com/sharer.php" + ce({
    u: e,
    quote: t,
    hashtag: n
  });
}
const xm = be(
  (e, t) => {
    var n = e, { hashtag: r, quote: o } = n, l = de(n, ["hashtag", "quote"]);
    return /* @__PURE__ */ b.jsx(
      Se,
      ue(Z({}, l), {
        forwardedRef: t,
        networkName: "workplace",
        networkLink: vm,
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
xm.displayName = "WorkplaceShareButton";
Tt.div`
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
Tt.div`
  border-top: 1px solid black;
  h4 {
    margin-top: 0;
  }
  .react-share__ShareButton {
    margin-right: 24px;
  }
`;
s.oneOf(["event", "news"]), s.string.isRequired, s.string.isRequired, s.string.isRequired, s.string.isRequired, s.string, s.string.isRequired, s.string, s.string, s.arrayOf(
  s.shape({
    title: s.string,
    url: s.string,
    active: s.bool
  })
), s.string, s.string, s.string, s.string, s.string, s.string;
s.oneOf(["white", "gray", "black"]), s.arrayOf(s.string), s.oneOfType([
  s.object,
  s.func,
  s.string
]), s.func, s.string, s.oneOf(["large", "small"]), s.string;
const Sm = {
  name: "onclick",
  event: "link",
  action: "click",
  type: "internal link",
  region: "main content"
}, vc = ({
  label: e = "",
  cardTitle: t = "",
  gaData: n,
  ariaLabel: r,
  color: o = "gray",
  disabled: l,
  element: u = "button",
  innerRef: p,
  href: d,
  onClick: m,
  ...g
}) => {
  const y = Ut("btn", "btn-tag", {
    "btn-tag-alt-white": o === "white",
    "btn-tag-alt-gray": o === "gray",
    "btn-tag-alt-dark": o === "dark",
    disabled: l
  });
  let S = u;
  return d && u === "button" && (S = "a"), /* @__PURE__ */ b.jsx(
    On,
    {
      gaData: {
        ...Sm,
        section: t,
        // @deprecated - remove at some point
        ...n,
        text: e
      },
      children: /* @__PURE__ */ b.jsx(
        S,
        {
          type: S === "button" && m ? "button" : void 0,
          ...g,
          className: y,
          href: d,
          ref: p,
          onClick: m,
          "aria-label": r,
          children: e
        }
      )
    }
  );
};
vc.propTypes = {
  /**
    Button tag label
  */
  label: s.string,
  /**
   * @deprecated
   * Card title, use `gaData.section` instead
   */
  cardTitle: s.string,
  /**
   * Google Analytics event data
   */
  gaData: va,
  /**
    ARIA label for accessibility
  */
  ariaLabel: s.string,
  /**
    Button background color
  */
  color: s.oneOf(["white", "gray", "dark"]),
  /**
    Disable the button?
  */
  disabled: s.bool,
  /**
    Pass in a Component to override default button element.
    For example: react-router Link
  */
  element: s.oneOfType([
    s.func,
    s.string,
    s.shape({ $$typeof: s.symbol, render: s.func }),
    s.arrayOf(
      s.oneOfType([
        s.func,
        s.string,
        s.shape({ $$typeof: s.symbol, render: s.func })
      ])
    )
  ]),
  /**
    Link target url; will cause button to be rendered as `<a>` link
  */
  href: s.string,
  /**
   * ref will only get you a reference to the Button component, use innerRef to
   * get a reference to the DOM element (for things like focus management).
   */
  innerRef: s.oneOfType([
    s.object,
    s.func,
    s.string
  ]),
  /**
    Event handler function for `<button>`
  */
  onClick: s.func
};
const xc = ({
  src: e,
  alt: t,
  cssClasses: n,
  loading: r = "lazy",
  decoding: o = "async",
  dataTestId: l,
  fetchPriority: u = "auto",
  width: p,
  height: d,
  cardLink: m,
  title: g,
  caption: y,
  captionTitle: S,
  buttons: C,
  border: x,
  dropShadow: k
}) => {
  const N = {
    src: e,
    alt: t,
    loading: r,
    decoding: o,
    fetchpriority: u,
    // React attribute bug workaround
    ...(n == null ? void 0 : n.length) > 0 && { className: nd(n) },
    ...l && { "data-testid": l },
    ...p && { width: p },
    ...d && { height: d }
  }, O = Ut("uds-img", {
    borderless: !x,
    "uds-img-drop-shadow": k
  }), w = (I) => {
    const R = I ? `${N.className} ${I}` : N.className;
    return m ? /* @__PURE__ */ b.jsxs("a", { href: m, children: [
      /* @__PURE__ */ b.jsx("img", { ...N, className: R }),
      /* @__PURE__ */ b.jsx("span", { className: "visually-hidden", children: g })
    ] }) : /* @__PURE__ */ b.jsx("img", { ...N, className: R });
  }, j = () => /* @__PURE__ */ b.jsx(b.Fragment, { children: C && /* @__PURE__ */ b.jsx("div", { className: "card-buttons", style: { marginTop: y ? 20 : 0 }, children: C.map((I) => /* @__PURE__ */ b.jsx(
    "div",
    {
      className: "card-button",
      "data-testid": "card-button",
      children: /* @__PURE__ */ b.jsx(
        xa,
        {
          ariaLabel: I.ariaLabel,
          color: I.color,
          icon: I.icon,
          href: I.href,
          label: I.label,
          onClick: I.onClick,
          size: I.size,
          target: I.target,
          cardTitle: g
        }
      )
    },
    `${I.label}-${I.href}`
  )) }) });
  return C || y ? /* @__PURE__ */ b.jsx("div", { className: O, children: /* @__PURE__ */ b.jsxs("figure", { className: "figure uds-figure", children: [
    w(),
    /* @__PURE__ */ b.jsxs("figcaption", { className: "figure-caption uds-figure-caption", children: [
      S && /* @__PURE__ */ b.jsx("h3", { children: S }),
      y && /* @__PURE__ */ b.jsx(
        "span",
        {
          className: "uds-caption-text",
          dangerouslySetInnerHTML: Un(y)
        }
      ),
      j()
    ] })
  ] }) }) : w(O);
};
xc.propTypes = {
  /**
   * Image source (We keep the same name as in the whole project)
   */
  src: s.string.isRequired,
  /**
   * Image alt text
   */
  alt: s.string.isRequired,
  /**
   * Array classes for the image
   */
  cssClasses: s.arrayOf(s.string),
  /**
   * Image loading mode
   */
  loading: s.oneOf(["lazy", "eager"]),
  /**
   * Image decoding mode
   */
  decoding: s.oneOf(["sync", "async", "auto"]),
  /**
   * Image fetch priority mode
   */
  fetchPriority: s.oneOf(["auto", "high", "low"]),
  /**
   * Width of the image
   */
  width: s.string,
  /**
   * Height of the image
   */
  height: s.string,
  dataTestId: s.string,
  cardLink: s.string,
  title: s.string,
  caption: s.string,
  captionTitle: s.string,
  border: s.bool,
  dropShadow: s.bool
};
const km = Tt.div`
  &.cards-components a + &.cards-components a {
    margin-left: 5px;
  }
  .card-button {
    column-gap: 1rem;
  }
  .card-button .btn {
    margin: 0;
  }
`, _m = (e) => /^[A-Z0-9._+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(e), Tm = (e) => !e.startsWith("https://") && !e.startsWith("http://") && _m(e) ? `mailto:${e}` : e, Js = {
  name: "onclick",
  event: "link",
  action: "click",
  type: "internal link",
  region: "main content"
}, Sc = (e) => e === "event" || e === "news", Gt = ({
  type: e = "default",
  width: t = "100%",
  horizontal: n = !1,
  image: r,
  imageAltText: o,
  title: l,
  icon: u,
  body: p,
  eventFormat: d = "stack",
  eventLocation: m,
  eventTime: g,
  buttons: y,
  linkLabel: S,
  linkUrl: C,
  tags: x,
  showBorders: k = !0,
  cardLink: N
}) => /* @__PURE__ */ b.jsx(
  kc,
  {
    type: e,
    width: t,
    horizontal: n,
    image: r,
    imageAltText: o,
    title: l,
    icon: u,
    body: p,
    eventFormat: d,
    eventLocation: m,
    eventTime: g,
    buttons: y,
    linkLabel: S,
    linkUrl: C,
    tags: x,
    showBorders: k,
    cardLink: N
  }
);
Gt.propTypes = {
  /**
   * Type of card
   */
  type: s.oneOf(["default", "degree", "event", "news", "story"]),
  /**
   * Width of card
   */
  width: s.oneOf(["25%", "50%", "75%", "100%"]),
  /**
   * Enable horizontal mode
   */
  horizontal: s.bool,
  /**
   * Card title
   */
  title: s.string.isRequired,
  /**
    React Font Awesome icon prefix and name string to be rendered in button label. Ex: ['fab', 'drupal']
  */
  icon: s.arrayOf(s.string),
  /**
   * Card body content
   */
  body: s.string,
  /**
   * Event info format
   */
  eventFormat: s.oneOf(["stack", "inline"]),
  /**
   * Location
   */
  eventLocation: s.string,
  /**
   * Event start time
   */
  eventTime: s.string,
  /**
   * Card header image
   */
  image: s.string,
  /**
   * Card header image alt text
   */
  imageAltText: s.string,
  /**
   * Buttons
   */
  buttons: s.arrayOf(
    s.shape({
      ariaLabel: s.string,
      color: s.oneOf(["gold", "maroon", "gray", "dark"]),
      icon: s.arrayOf(s.string),
      href: s.string,
      label: s.string,
      onClick: s.func,
      size: s.oneOf(["default", "small", "xsmall"]),
      target: s.oneOf(["_blank", "_self", "_top", "_parent"])
    })
  ),
  linkLabel: s.string,
  linkUrl: s.string,
  /**
   * Tags
   */
  tags: s.arrayOf(
    s.shape({
      ariaLabel: s.string,
      color: s.oneOf(["white", "gray", "dark"]),
      href: s.string,
      label: s.string,
      onClick: s.func
    })
  ),
  /**
   * Remove card borders
   */
  showBorders: s.bool,
  /**
   * Card link
   */
  cardLink: s.string
};
const kc = ({
  type: e = "default",
  width: t = "100%",
  horizontal: n = !1,
  image: r = "",
  imageAltText: o = "",
  title: l,
  icon: u = void 0,
  body: p = "",
  eventFormat: d = "stack",
  eventLocation: m = "",
  eventTime: g = "",
  buttons: y = void 0,
  linkLabel: S = void 0,
  linkUrl: C = void 0,
  tags: x = void 0,
  showBorders: k = !0,
  cardLink: N
}) => {
  const O = Ut("card", "cards-components", {
    "card-degree": e === "degree",
    "card-event": e === "event",
    "card-story": e === "story",
    "card-news": e === "news",
    [`w-${t.replace("%", "")}`]: t !== "100%",
    "card-horizontal": n,
    borderless: !k
  }), w = typeof r == "string" && r.length > 0, j = !Sc(e);
  return /* @__PURE__ */ b.jsxs(km, { className: O, "data-testid": "card-container", children: [
    w && /* @__PURE__ */ b.jsx(
      xc,
      {
        src: r,
        alt: o,
        dataTestId: "card-image",
        cssClasses: ["card-img-top"],
        title: l,
        cardLink: j ? N : void 0
      }
    ),
    !r && u && /* @__PURE__ */ b.jsx(
      "i",
      {
        className: `${u == null ? void 0 : u[0]} fa-${u == null ? void 0 : u[1]} fa-2x card-icon-top`,
        "data-testid": "card-icon"
      }
    ),
    /* @__PURE__ */ b.jsx("div", { className: n ? "card-content-wrapper" : void 0, children: /* @__PURE__ */ b.jsx(
      _c,
      {
        type: e,
        body: p,
        eventFormat: d,
        eventLocation: m,
        eventTime: g,
        title: l,
        buttons: y,
        linkLabel: S,
        linkUrl: C,
        tags: x,
        cardLink: N
      }
    ) })
  ] });
};
kc.propTypes = {
  type: s.oneOf(["default", "degree", "event", "news", "story"]),
  width: s.oneOf(["25%", "50%", "75%", "100%"]),
  horizontal: s.bool,
  title: s.string.isRequired,
  icon: s.arrayOf(s.string),
  // React Font Awesome icon prefix and name string to be rendered in button label. Ex: ['fab', 'drupal']
  body: s.string,
  eventFormat: s.oneOf(["stack", "inline"]),
  eventLocation: s.string,
  eventTime: s.string,
  image: s.string,
  imageAltText: s.string,
  buttons: s.arrayOf(
    s.shape({
      ariaLabel: s.string,
      color: s.oneOf(["gold", "maroon", "gray", "dark"]),
      icon: s.arrayOf(s.string),
      href: s.string,
      label: s.string,
      onClick: s.func,
      size: s.oneOf(["default", "small", "xsmall"]),
      target: s.oneOf(["_blank", "_self", "_top", "_parent"])
    })
  ),
  linkLabel: s.string,
  linkUrl: s.string,
  tags: s.arrayOf(
    s.shape({
      ariaLabel: s.string,
      color: s.oneOf(["white", "gray", "dark"]),
      href: s.string,
      label: s.string,
      onClick: s.func
    })
  ),
  showBorders: s.bool,
  cardLink: s.string
};
const _c = ({
  type: e = "default",
  body: t = "",
  eventFormat: n = "stack",
  eventLocation: r = "",
  eventTime: o = "",
  title: l,
  buttons: u = void 0,
  linkLabel: p = void 0,
  linkUrl: d = void 0,
  tags: m = void 0,
  cardLink: g
}) => {
  const y = Sc(e), S = g && !y, C = y && g, x = e === "event" && (o || r);
  return /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
    l && /* @__PURE__ */ b.jsx("div", { className: "card-header", "data-testid": "card-title", children: /* @__PURE__ */ b.jsx("h3", { className: "card-title", children: S ? /* @__PURE__ */ b.jsx("a", { href: g, children: l }) : l }) }),
    t && /* @__PURE__ */ b.jsx("div", { className: "card-body", "data-testid": "card-body", children: /* @__PURE__ */ b.jsx("div", { dangerouslySetInnerHTML: Un(t) }) }),
    x && /* @__PURE__ */ b.jsx(
      Tc,
      {
        eventFormat: n,
        eventTime: o,
        eventLocation: r
      }
    ),
    C ? /* @__PURE__ */ b.jsx("div", { className: "card-link", "data-testid": "card-link", children: /* @__PURE__ */ b.jsx(
      On,
      {
        gaData: {
          ...Js,
          text: l
        },
        children: /* @__PURE__ */ b.jsx("a", { href: g, className: "card-arrow-link", "aria-label": l, children: /* @__PURE__ */ b.jsx("i", { className: "fas fa-arrow-right", "aria-hidden": "true" }) })
      }
    ) }) : /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      !l && !t && !x && /* @__PURE__ */ b.jsx("br", {}),
      u && /* @__PURE__ */ b.jsx("div", { className: "card-buttons", children: u.map((k) => /* @__PURE__ */ b.jsx(
        "div",
        {
          className: "card-button",
          "data-testid": "card-button",
          children: /* @__PURE__ */ b.jsx(
            xa,
            {
              ariaLabel: k.ariaLabel,
              color: k.color,
              icon: k.icon,
              href: k.href,
              label: k.label,
              onClick: k.onClick,
              size: k.size,
              target: k.target,
              cardTitle: l
            }
          )
        },
        `${k.label}-${k.href}`
      )) }),
      d && p && /* @__PURE__ */ b.jsx("div", { className: "card-link", "data-testid": "card-link", children: /* @__PURE__ */ b.jsx(
        On,
        {
          gaData: {
            ...Js,
            section: l,
            text: p
          },
          children: /* @__PURE__ */ b.jsx("a", { href: Tm(d), children: p })
        }
      ) })
    ] }),
    m && /* @__PURE__ */ b.jsx("div", { className: "card-tags", "data-testid": "card-tags", children: m.map((k) => (
      // @ts-ignore
      /* @__PURE__ */ b.jsx(
        vc,
        {
          ariaLabel: k.ariaLabel,
          color: k.color,
          href: k.href,
          label: k.label,
          onClick: k.onClick,
          cardTitle: l
        },
        `${k.label}-${k.href}`
      )
    )) })
  ] });
};
_c.propTypes = {
  type: s.oneOf(["default", "degree", "event", "news", "story"]),
  body: s.string,
  eventFormat: s.oneOf(["stack", "inline"]),
  eventLocation: s.string,
  eventTime: s.string,
  title: s.string.isRequired,
  buttons: s.arrayOf(
    s.shape({
      ariaLabel: s.string,
      color: s.oneOf(["gold", "maroon", "gray", "dark"]),
      icon: s.arrayOf(s.string),
      href: s.string,
      label: s.string,
      onClick: s.func,
      size: s.oneOf(["default", "small", "xsmall"]),
      target: s.oneOf(["_blank", "_self", "_top", "_parent"])
    })
  ),
  linkLabel: s.string,
  linkUrl: s.string,
  tags: s.arrayOf(
    s.shape({
      ariaLabel: s.string,
      color: s.oneOf(["white", "gray", "dark"]),
      href: s.string,
      label: s.string,
      onClick: s.func
    })
  ),
  cardLink: s.string
};
const Tc = ({
  eventFormat: e = "stack",
  eventLocation: t = "",
  eventTime: n = ""
}) => e === "inline" ? /* @__PURE__ */ b.jsxs("div", { className: "card-event-details", children: [
  n && /* @__PURE__ */ b.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ b.jsx("div", { children: /* @__PURE__ */ b.jsx("i", { className: "far fa-calendar" }) }),
    /* @__PURE__ */ b.jsx("div", { dangerouslySetInnerHTML: Un(n) })
  ] }),
  t && /* @__PURE__ */ b.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ b.jsx("div", { children: /* @__PURE__ */ b.jsx("i", { className: "fas fa-map-marker-alt" }) }),
    /* @__PURE__ */ b.jsx(
      "div",
      {
        dangerouslySetInnerHTML: Un(t)
      }
    )
  ] })
] }) : /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
  n && /* @__PURE__ */ b.jsx("div", { className: "card-event-details", children: /* @__PURE__ */ b.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ b.jsx("div", { children: /* @__PURE__ */ b.jsx("i", { className: "far fa-calendar" }) }),
    /* @__PURE__ */ b.jsx("div", { dangerouslySetInnerHTML: Un(n) })
  ] }) }),
  t && /* @__PURE__ */ b.jsx("div", { className: "card-event-details", children: /* @__PURE__ */ b.jsxs("div", { className: "card-event-icons", children: [
    /* @__PURE__ */ b.jsx("div", { children: /* @__PURE__ */ b.jsx("i", { className: "fas fa-map-marker-alt" }) }),
    /* @__PURE__ */ b.jsx("span", { children: /* @__PURE__ */ b.jsx(
      "div",
      {
        dangerouslySetInnerHTML: Un(t)
      }
    ) })
  ] }) })
] });
Tc.propTypes = {
  eventFormat: s.oneOf(["stack", "inline"]),
  eventLocation: s.string,
  eventTime: s.string
};
s.oneOf(["small", "large"]), s.string.isRequired, s.string.isRequired, s.string;
s.oneOf(["small", "large"]).isRequired, s.string.isRequired, s.string.isRequired, s.string.isRequired, s.string.isRequired, s.string, s.string;
s.arrayOf(s.object).isRequired, s.oneOf(["card", "ranking", "image"]), s.oneOf([1, 2, 3, 4, "1", "2", "3", "4"]);
s.string.isRequired, s.oneOfType([
  s.string,
  s.arrayOf(s.string)
]), s.node.isRequired, s.string, s.string, s.shape({
  label: s.string.isRequired,
  href: s.string.isRequired,
  color: s.string
});
const Am = Tt.div`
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
`, Em = () => /* @__PURE__ */ b.jsxs(Am, { children: [
  /* @__PURE__ */ b.jsx("div", {}),
  /* @__PURE__ */ b.jsx("div", {}),
  /* @__PURE__ */ b.jsx("div", {}),
  /* @__PURE__ */ b.jsx("div", {})
] }), Om = Tt.section``, Ea = lu(null), Ac = ({
  defaultProps: e,
  dataSource: t,
  noFeedText: n,
  renderHeader: r,
  renderBody: o,
  dataTransformer: l,
  dataFilter: u,
  maxItems: p
}) => {
  const [{ data: d, loading: m, error: g }, y] = td(), [S, C] = Vt([]), x = { ...e.dataSource, ...t };
  return Xt(() => {
    y(x == null ? void 0 : x.url);
  }, [x == null ? void 0 : x.url]), Xt(() => {
    const k = d == null ? void 0 : d.nodes.map(l), N = k == null ? void 0 : k.filter(
      (O) => u(O, t == null ? void 0 : t.filters)
    );
    C(p ? N == null ? void 0 : N.slice(0, p) : N);
  }, [d]), // Init the context to be used on its childrens
  /* @__PURE__ */ b.jsx(Ea.Provider, { value: { feeds: S }, children: /* @__PURE__ */ b.jsxs(Om, { children: [
    r,
    g ? /* @__PURE__ */ b.jsx("span", { children: "Error, try again!" }) : /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      m && !(S != null && S.length) && /* @__PURE__ */ b.jsx("div", { className: "text-center mt-4", children: /* @__PURE__ */ b.jsx(Em, {}) }),
      S != null && S.length ? o : !m && /* @__PURE__ */ b.jsx("p", { className: "text-center", children: n })
    ] })
  ] }) });
};
Ac.propTypes = {
  renderHeader: s.element,
  renderBody: s.element,
  maxItems: s.number,
  dataTransformer: s.func,
  dataFilter: s.func,
  noFeedText: s.string
};
const Oa = s.shape({
  color: s.oneOf(["white", "dark"]),
  text: s.string
}), Ca = s.shape({
  color: s.oneOf(["gold", "maroon", "gray", "dark"]),
  text: s.string
});
s.shape({
  color: s.oneOf(["gold", "maroon", "gray", "dark"]),
  text: s.string,
  size: s.string
});
const Ec = s.shape({
  url: s.string,
  filters: s.string
}), Cm = s.shape({
  header: Oa,
  ctaButton: Ca,
  dataSource: Ec,
  maxItems: s.number
}), Nm = Tt.div`
  @media screen and (min-width: 768px) {
    & {
      display: inline-flex;
      justify-content: flex-end;
    }
  }
`, Oc = ({
  defaultProps: e,
  header: t,
  ctaButton: n
}) => {
  const r = { ...e.header, ...t }, o = { ...e.ctaButton, ...n }, l = r.tag || "h2", u = l !== "h2", p = `text-${r.color} ${u ? "h2" : ""}`.trim();
  return /* @__PURE__ */ b.jsxs(
    "div",
    {
      className: "row justify-content-between align-items-center pb-6",
      "data-testid": "feed-header",
      children: [
        /* @__PURE__ */ b.jsx("div", { className: "col-sm-12 col-md-9", children: /* @__PURE__ */ b.jsx(l, { className: p, children: r.text }) }),
        /* @__PURE__ */ b.jsx(Nm, { className: "col-sm-12 col-md-3", children: /* @__PURE__ */ b.jsx(
          On,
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
Oc.propTypes = {
  defaultProps: Cm,
  header: Oa,
  ctaButton: Ca
};
const Cc = ({ children: e }) => /* @__PURE__ */ b.jsx("div", { className: "row", "data-testid": "feed-body", children: /* @__PURE__ */ b.jsx("div", { className: "col", children: e }) });
Cc.propTypes = {
  children: s.element
};
Tt.img`
  width: 100%;
`;
s.oneOf(["heading-hero", "story-hero"]), s.arrayOf(Li), s.string;
s.bool, s.bool, s.bool, s.bool, s.string, s.func, s.node, s.bool, s.string, s.bool;
s.oneOf(["default", "bordered"]).isRequired, s.oneOf(["white", "gray1", "gray2", "gray7"]).isRequired, s.number, s.number, s.func.isRequired;
Tt.div`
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
s.object, s.bool, s.bool, s.func.isRequired;
const Rm = ae.forwardRef(({
  overflowTabs: e,
  idToChild: t,
  activeTabID: n,
  selectTab: r,
  gaData: o,
  openRight: l = !1
}, u) => {
  const [p, d] = Vt(!1), m = io(null), g = io(null), y = io([]), S = Array.isArray(e) ? e : [], C = Sl(), x = S.includes(n ?? ""), k = S.map((T) => {
    const v = t == null ? void 0 : t[T];
    return v ? {
      id: T,
      title: v.props.title,
      icon: v.props.icon ?? null
    } : { id: T, title: T, icon: null };
  }), N = Qi((T = !0) => {
    var v;
    d(!1), T && ((v = g.current) == null || v.focus());
  }, []), O = (T) => {
    T.preventDefault(), d((v) => !v);
  };
  Xt(() => {
    function T(v) {
      var A;
      (A = m.current) != null && A.contains(v.target) || d(!1);
    }
    return document.addEventListener("mousedown", T), () => document.removeEventListener("mousedown", T);
  }, []);
  const w = Qi(
    (T, v) => {
      var A, G;
      switch (T.key) {
        case "ArrowDown": {
          T.preventDefault();
          const ne = y.current[v + 1] ?? y.current[0];
          ne == null || ne.focus();
          break;
        }
        case "ArrowUp": {
          T.preventDefault();
          const ne = y.current[v - 1] ?? y.current[k.length - 1];
          ne == null || ne.focus();
          break;
        }
        case "Home":
          T.preventDefault(), (A = y.current[0]) == null || A.focus();
          break;
        case "End":
          T.preventDefault(), (G = y.current[k.length - 1]) == null || G.focus();
          break;
        case "Escape":
          T.preventDefault(), N();
          break;
        case "Tab":
          d(!1);
          break;
      }
    },
    [k.length, N]
  ), j = (T, v, A) => {
    T.preventDefault(), N(!1), r == null || r(T, v, A);
  }, I = k.length === 0, R = (T) => {
    m.current = T, typeof u == "function" ? u(T) : u && (u.current = T);
  };
  return /* @__PURE__ */ b.jsxs(
    "div",
    {
      ref: R,
      className: `uds-more-dropdown${l ? " dropdown-open-right" : ""}${I ? " uds-more-dropdown-hidden" : ""}`,
      "aria-hidden": I || void 0,
      children: [
        /* @__PURE__ */ b.jsx(On, { gaData: o ?? {}, children: /* @__PURE__ */ b.jsxs(
          "button",
          {
            ref: g,
            type: "button",
            onClick: O,
            onKeyDown: (T) => {
              var v, A;
              T.key === "Enter" || T.key === " " ? (T.preventDefault(), p ? N() : (d(!0), requestAnimationFrame(() => {
                var G;
                return (G = y.current[0]) == null ? void 0 : G.focus();
              }))) : p && T.key === "ArrowDown" ? (T.preventDefault(), (v = y.current[0]) == null || v.focus()) : p && T.key === "ArrowUp" ? (T.preventDefault(), (A = y.current[k.length - 1]) == null || A.focus()) : p && T.key === "Escape" && (T.preventDefault(), N());
            },
            "aria-haspopup": "true",
            "aria-expanded": p,
            "aria-controls": C,
            "aria-label": `More, ${k.length} additional tab${k.length !== 1 ? "s" : ""}`,
            className: `uds-tab more-dropdown-button${x ? " active" : ""}`,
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
            id: C,
            role: "menu",
            "aria-label": "More tabs",
            "aria-hidden": !p,
            className: `more-dropdown-menu uds-more-dropdown-list${p ? " open" : ""}`,
            children: k.map((T, v) => {
              const A = T.id === n;
              return /* @__PURE__ */ b.jsx("li", { role: "none", children: /* @__PURE__ */ b.jsxs(
                "button",
                {
                  ref: (G) => {
                    G && (y.current[v] = G);
                  },
                  type: "button",
                  role: "menuitem",
                  tabIndex: -1,
                  onClick: (G) => j(G, T.id, T.title),
                  onKeyDown: (G) => w(G, v),
                  className: "more-dropdown-item",
                  "aria-current": A || void 0,
                  children: [
                    T.icon && /* @__PURE__ */ b.jsx(
                      "i",
                      {
                        "aria-hidden": "true",
                        className: `${T.icon[0]} fa-${T.icon[1]} me-1`
                      }
                    ),
                    T.title
                  ]
                }
              ) }, T.id);
            })
          }
        )
      ]
    }
  );
});
Rm.displayName = "MoreDropdown";
s.shape({
  title: s.string,
  content: s.string,
  cite: s.shape({
    name: s.string,
    description: s.string
  })
}).isRequired, s.string, s.string, s.shape({
  containerCssClass: s.arrayOf(s.string),
  titleCssClass: s.arrayOf(s.string),
  contentCssClass: s.arrayOf(s.string)
});
s.oneOf(["video", "youtube"]), s.string, s.string, s.string, s.string, s.string, s.bool;
s.oneOfType([
  s.element,
  s.arrayOf(s.element)
]).isRequired;
s.number.isRequired;
s.arrayOf(s.string).isRequired, s.func;
s.func;
s.func;
s.arrayOf(s.element);
s.element, s.func;
s.arrayOf(s.object);
var Dm = !1;
try {
  var Qs = Object.defineProperty({}, "passive", {
    get: function() {
      Dm = !0;
    }
  });
  window.addEventListener("testPassive", null, Qs), window.removeEventListener("testPassive", null, Qs);
} catch {
}
s.number, s.string, s.string, s.arrayOf(s.object).isRequired, s.string, s.func, s.string, s.string, s.func, s.bool, s.bool, s.bool, s.bool, s.bool, s.string, s.bool, s.bool, s.bool;
s.string.isRequired, s.arrayOf(
  s.shape({
    title: s.string.isRequired,
    content: s.string,
    eventLocation: s.string,
    eventTime: s.string,
    image: s.string,
    imageAltText: s.string,
    buttons: Gt.propTypes.buttons,
    linkLabel: s.string,
    linkUrl: s.string,
    tags: Gt.propTypes.tags
  })
).isRequired, Gt.propTypes.type, Gt.propTypes.eventFormat, Gt.propTypes.horizontal, s.string, s.string, s.bool, s.string;
s.number.isRequired, s.arrayOf(s.object).isRequired, s.string, s.string, s.bool, s.string;
const So = {
  imageItems: s.arrayOf(
    s.shape({
      id: s.number,
      imageSource: s.string,
      thumbnailSource: s.string,
      imageAltText: s.string,
      content: s.oneOfType([s.string, s.element])
    })
  ),
  hasContent: s.bool
};
s.string, So.imageItems, So.hasContent;
So.imageItems.isRequired, So.hasContent, s.string, s.string, s.bool;
s.arrayOf(
  s.shape({
    title: s.string,
    content: s.string,
    cite: s.shape({
      name: s.string,
      description: s.string
    })
  })
).isRequired, s.shape({
  containerCssClass: s.arrayOf(s.string),
  titleCssClass: s.arrayOf(s.string),
  contentCssClass: s.arrayOf(s.string)
}), s.string, s.string, s.bool, s.bool, s.bool;
(function() {
  var e = `@charset "UTF-8";.glide{position:relative;width:100%;box-sizing:border-box}.glide *{box-sizing:inherit}.glide__track{overflow:hidden}.glide__slides{position:relative;width:100%;list-style:none;backface-visibility:hidden;transform-style:preserve-3d;touch-action:pan-Y;overflow:hidden;margin:0;padding:0;white-space:nowrap;display:flex;flex-wrap:nowrap;will-change:transform}.glide__slides--dragging{-webkit-user-select:none;user-select:none}.glide__slide{width:100%;height:100%;flex-shrink:0;white-space:normal;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}.glide__slide a{-webkit-user-select:none;user-select:none;-webkit-user-drag:none;-moz-user-select:none;-ms-user-select:none}.glide__arrows,.glide__bullets{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}.glide--rtl{direction:rtl}@media only screen and (min-width:1260px){.container .aligned-carousel{margin-left:-124px!important}}.glide{display:flex;flex-direction:column;gap:32px;position:relative}[data-image-auto-size=true] .glide__slides .glide__slide{height:auto;position:relative;display:inline-flex;justify-content:center}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img{display:flex;width:100%;max-width:100%}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img img{flex-grow:1;object-fit:cover}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img img.uds-img{max-width:100%}[data-image-auto-size=true] .glide__slides .glide__slide>div.uds-img figure.uds-figure{display:flex;justify-content:space-between;flex-direction:column}.glide .glide__track{position:relative}.glide .glide__track .glide__slides{margin-bottom:0;touch-action:auto}.glide .glide__track .glide__slides .glide__slide .card{width:100%}@media only screen and (min-width:576px){.glide[data-has-shadow=true] .glide__track.slider-start:after{background:linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide[data-has-shadow=true] .glide__track.slider-mid:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px),linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide[data-has-shadow=true] .glide__track.slider-end:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}}.glide__arrows{z-index:2;align-self:center}.glide__arrows .glide__arrow{color:#191919;width:4rem;height:4rem;margin:0 .5rem;background-color:#e8e8e8;border:1px solid #d0d0d0;border-radius:50%;font-size:1.3rem;text-shadow:0 .25em .5em rgba(0,0,0,.1);opacity:1;cursor:pointer;transition:opacity .15s ease,border .3s ease-in-out;line-height:1}.glide__arrows .glide__arrow.glide__arrow--disabled{color:#e8e8e8;background-color:#fafafa;border:1px solid #e8e8e8;opacity:1}.glide__arrows .glide__arrow:focus{outline:none}.glide__arrows .glide__arrow:hover{border-color:#fff}.glide__arrows .glide__arrow--left{left:2em}.glide__arrows .glide__arrow--right{right:2em}.glide__arrows .glide__arrow--disabled{opacity:.33}.glide__bullets{z-index:2;list-style:none;max-width:100%;display:flex;justify-content:center}.glide__bullet{transition:all .3s ease-in-out;background-color:#d0d0d0;width:1rem;height:1rem;padding:0;border-radius:50%;border:2px solid transparent;cursor:pointer;line-height:0;margin:.375rem}.glide__bullet:focus{outline:none}.glide__bullet:hover{border:1px solid #d0d0d0;background-color:#191919}.glide__bullet--active{background-color:#191919}.glide.gray-dark-bg .glide__bullet:focus{background-color:#ffc627}.glide.gray-dark-bg .glide__bullet:hover{border:1px solid #ffc627;background-color:#333}.glide.gray-dark-bg .glide__bullet--active{background-color:#ffc627}.glide.aligned-carousel{width:1448px;margin:auto}.glide.image-gallery{gap:0;overflow:hidden}.glide.image-gallery .glide__track{border:1px solid #d0d0d0}.glide.image-gallery .glide__track:after{content:none}.glide.image-gallery .glide__track .glide__slides li.glide__slide{display:list-item}.glide.image-gallery .glide__track .glide__slides{margin-bottom:0;height:100%}.glide.image-gallery .glide__track .glide__slides .glide__slide>div.uds-img{height:100%}.glide.image-gallery .glide__track .glide__slides .glide__slide>div.uds-img img{object-fit:cover;border:none}.glide.image-gallery .image-gallery-action-area{border:1px solid #d0d0d0;border-top:0}.glide.image-gallery .image-gallery-action-area[data-has-content=true] .image-navigator{border-bottom:1px solid #d0d0d0}.glide.image-gallery .image-gallery-action-area[data-has-content=true] .uds-caption-text{padding:1rem 0;display:inline-block}.glide.image-gallery .image-gallery-action-area[data-has-content=true] .uds-caption-text>div{height:auto!important}.glide.image-gallery figcaption{padding:0 .75rem;font-size:.75rem}.glide.image-gallery figcaption h2{font-size:1.5rem;line-height:1.75rem;letter-spacing:-.0525rem}.glide.image-gallery .image-navigator{position:relative}.glide.image-gallery .image-navigator .image-navigator-images{min-height:64px;padding-top:1rem;padding-bottom:1rem;width:100%;margin:auto;overflow:hidden}.glide.image-gallery .image-navigator .image-navigator-images.slider-start:after{background:linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide.image-gallery .image-navigator .image-navigator-images.slider-mid:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px),linear-gradient(to left,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide.image-gallery .image-navigator .image-navigator-images.slider-end:after{background:linear-gradient(to right,#19191933,48px,#fff0 96px);content:" ";height:100%;position:absolute;pointer-events:none;width:100%;top:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider{position:relative;left:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets{position:relative}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container{position:relative;margin:0 .5rem;height:48px;border:0;padding:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container:first-child{margin-left:16rem}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container .bullet-image{flex-basis:auto;width:88px;height:100%;border-radius:0;border:0;z-index:2;object-fit:cover;margin:0}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .bullet-image-container:focus{box-shadow:0 0 0 2px #fff,0 0 0 4px #191919!important}.glide.image-gallery .image-navigator .image-navigator-images .navigation-slider .glide__bullets .glide__bullet--active{background-color:transparent;border:5px solid #ffc627}.glide.image-gallery .image-navigator .glide__arrows{width:100%;display:flex;justify-content:space-between;align-items:center}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow{width:2.5rem;height:2.5rem;display:flex;align-items:center;justify-content:center;z-index:3;position:absolute;background-color:#fff}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow:hover{border-color:#d0d0d0}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow .arrow-icon{font-size:1rem}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow.glide__arrow--prev{left:0}.glide.image-gallery .image-navigator .glide__arrows .glide__arrow.glide__arrow--next{right:0}@media only screen and (max-width:576px){.glide{gap:21px}.glide:not(.glide.image-gallery) .glide__bullets{display:none}.glide.image-gallery{width:100%;margin:auto!important}.glide.image-gallery .image-navigator .image-navigator-images .glide__arrows .glide__arrow{display:none}}@media only screen and (max-width:1260px){.glide.aligned-carousel{width:100%}}.glide--swipeable{cursor:grab;cursor:-moz-grab;cursor:-webkit-grab}.glide--dragging{cursor:grabbing;cursor:-moz-grabbing;cursor:-webkit-grabbing}.glide[data-remove-side-background=true]:after,.glide[data-remove-side-background=true]:before{content:none}.glide button:focus,.glide a:focus,.glide input:focus,.glide textarea:focus,.glide select:focus{outline:none!important;box-shadow:0 0 0 2px #fff,0 0 0 4px #191919!important}.glide.gray-dark-bg button:focus,.glide.gray-dark-bg a:focus,.glide.gray-dark-bg input:focus,.glide.gray-dark-bg textarea:focus,.glide.gray-dark-bg select:focus{box-shadow:0 0 0 3px #333,0 0 0 5px #ffc627!important}.glide.image-gallery,.glide.image-carousel{margin:auto}.glide.image-gallery[role=figure],.glide.image-gallery figure.uds-figure,.glide.image-carousel[role=figure],.glide.image-carousel figure.uds-figure{margin:0}.glide.image-gallery[role=figure] figcaption *,.glide.image-gallery[role=figure] .uds-caption-text,.glide.image-gallery figure.uds-figure figcaption *,.glide.image-gallery figure.uds-figure .uds-caption-text,.glide.image-carousel[role=figure] figcaption *,.glide.image-carousel[role=figure] .uds-caption-text,.glide.image-carousel figure.uds-figure figcaption *,.glide.image-carousel figure.uds-figure .uds-caption-text{color:#191919;max-width:100%}
`, t = document.createElement("style");
  t.type = "text/css", t.styleSheet ? t.styleSheet.cssText = e : t.appendChild(document.createTextNode(e)), document.head.appendChild(t);
})();
const el = {
  header: {
    color: "dark",
    text: "Events list"
  },
  ctaButton: {
    color: "gold",
    text: "Click to see more events",
    url: "https://asuevents.asu.edu/"
  },
  dataSource: {
    url: "https://asuevents.asu.edu/feed-json/"
  }
}, tl = [
  "eventTopics",
  "eventUnits",
  "interests",
  "audiences",
  "eventTypes",
  "collegeUnit"
], nl = (e) => e.toLowerCase().split(" ").join("_"), Im = (e, t) => {
  if (!t) return !0;
  const n = t.split(",");
  for (let r = 0; r < n.length; r += 1) {
    const o = nl(n[r]);
    for (let l = 0; l < tl.length; l += 1) {
      const u = tl[l];
      if (nl(e[u] || "").includes(o)) return !0;
    }
  }
  return !1;
}, Lm = (e) => ({
  id: e.node.nid,
  title: e.node.title,
  imageUrl: e.node.image_url,
  location: (e.node.campus || "").trim(),
  interests: e.node.interests,
  startDate: e.node.very_start_date,
  endDate: e.node.very_end_date,
  alias: e.node.alias,
  // Also used for card link in title of card
  audiences: e.node.audiences,
  eventUnits: e.node.event_units,
  eventTopics: e.node.event_topics,
  eventTypes: e.node.event_types,
  collegeUnit: e.node.college_unit,
  eventButtonUrl: e.node.ticketing_rsvp_url,
  eventButtonText: e.node.ticketing_rsvp_txt
}), rl = "No events to show.", Na = ({
  children: e,
  header: t,
  ctaButton: n,
  dataSource: r,
  maxItems: o,
  noFeedText: l = rl
}) => (
  // Calling the unity-react-core component to fetch the data, transform it and filter it
  // We provide in the renderBody the view specified before in the parent component, recieved as "children" in this component.
  // We provide in the renderHeader the unity-react-core header, if it is desired to be shown
  // We provide the maxItems prop to limit the items rendered
  // We provide the dataSource to read the url to fetch the data
  // We provide the defaultProps to use some needed default values in case they are not provided
  /* @__PURE__ */ Ge.jsx(
    Ac,
    {
      renderHeader: t && n ? /* @__PURE__ */ Ge.jsx(
        Oc,
        {
          header: t,
          ctaButton: n,
          defaultProps: el
        }
      ) : null,
      renderBody: /* @__PURE__ */ Ge.jsx(Cc, { children: e }),
      dataTransformer: Lm,
      dataFilter: Im,
      dataSource: r,
      defaultProps: el,
      noFeedText: l.trim() ? l : rl,
      maxItems: o
    }
  )
);
Na.propTypes = {
  header: Oa,
  ctaButton: Ca,
  dataSource: Ec,
  maxItems: te.number,
  noFeedText: te.string,
  children: te.element
};
const Pm = te.shape({
  color: te.oneOf(["white", "dark"]),
  text: te.string
}), jm = te.shape({
  color: te.oneOf(["gold", "maroon", "gray", "dark"]),
  text: te.string,
  url: te.string
}), Mm = te.shape({
  url: te.string.isRequired,
  filters: te.string
}).isRequired, Nc = {
  header: Pm,
  ctaButton: jm,
  dataSource: Mm,
  maxItems: te.number,
  noFeedText: te.string
}, $m = (e) => e.toLocaleDateString("en-US", {
  timeZone: "UTC",
  weekday: "long",
  month: "long",
  day: "numeric"
}), ol = (e) => e.toLocaleString("en-US", {
  timeZone: "UTC"
}), da = (e) => {
  let t = e.split("T");
  return t = t.length > 1 ? t.join("T") : `${t[0].split(":")[0]}T00:00:00Z`, t;
}, il = (e) => {
  let t = e.getHours(), n = e.getMinutes();
  const r = t >= 12 ? "p.m." : "a.m.";
  return t %= 12, t = t || 12, n = n < 10 ? `0${n}` : n, `${t}:${n} ${r}`;
}, Rc = (e, t) => {
  const n = da(e);
  let r = ol(new Date(n));
  if (r = il(new Date(r)), !t || e === t)
    return r;
  const o = da(t);
  let l = ol(new Date(o));
  return l = il(new Date(l)), `${r} to ${l}`;
}, ko = (e, t) => {
  const n = da(e);
  return {
    ISO: n.split("T")[0],
    COMPLETE: $m(new Date(n))
  }[t];
};
function zm(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return function(n) {
    return t[n] === void 0 && (t[n] = e(n)), t[n];
  };
}
var Fm = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, Um = /* @__PURE__ */ zm(
  function(e) {
    return Fm.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  }
  /* Z+1 */
), he = "-ms-", Br = "-moz-", Q = "-webkit-", Dc = "comm", Io = "rule", Ra = "decl", Bm = "@import", Hm = "@namespace", Ic = "@keyframes", Wm = "@layer", Lc = Math.abs, Da = String.fromCharCode, pa = Object.assign;
function qm(e, t) {
  return Me(e, 0) ^ 45 ? (((t << 2 ^ Me(e, 0)) << 2 ^ Me(e, 1)) << 2 ^ Me(e, 2)) << 2 ^ Me(e, 3) : 0;
}
function Pc(e) {
  return e.trim();
}
function Ft(e, t) {
  return (e = t.exec(e)) ? e[0] : e;
}
function H(e, t, n) {
  return e.replace(t, n);
}
function fo(e, t, n) {
  return e.indexOf(t, n);
}
function Me(e, t) {
  return e.charCodeAt(t) | 0;
}
function Dn(e, t, n) {
  return e.slice(t, n);
}
function St(e) {
  return e.length;
}
function jc(e) {
  return e.length;
}
function $r(e, t) {
  return t.push(e), e;
}
function Gm(e, t) {
  return e.map(t).join("");
}
function al(e, t) {
  return e.filter(function(n) {
    return !Ft(n, t);
  });
}
var Lo = 1, Gn = 1, Mc = 0, mt = 0, Ie = 0, Kn = "";
function Po(e, t, n, r, o, l, u, p) {
  return { value: e, root: t, parent: n, type: r, props: o, children: l, line: Lo, column: Gn, length: u, return: "", siblings: p };
}
function qt(e, t) {
  return pa(Po("", null, null, "", null, null, 0, e.siblings), e, { length: -e.length }, t);
}
function $n(e) {
  for (; e.root; )
    e = qt(e.root, { children: [e] });
  $r(e, e.siblings);
}
function Vm() {
  return Ie;
}
function Ym() {
  return Ie = mt > 0 ? Me(Kn, --mt) : 0, Gn--, Ie === 10 && (Gn = 1, Lo--), Ie;
}
function _t() {
  return Ie = mt < Mc ? Me(Kn, mt++) : 0, Gn++, Ie === 10 && (Gn = 1, Lo++), Ie;
}
function Kt() {
  return Me(Kn, mt);
}
function mo() {
  return mt;
}
function jo(e, t) {
  return Dn(Kn, e, t);
}
function qr(e) {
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
function Km(e) {
  return Lo = Gn = 1, Mc = St(Kn = e), mt = 0, [];
}
function Xm(e) {
  return Kn = "", e;
}
function Gi(e) {
  return Pc(jo(mt - 1, fa(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function Zm(e) {
  for (; (Ie = Kt()) && Ie < 33; )
    _t();
  return qr(e) > 2 || qr(Ie) > 3 ? "" : " ";
}
function Jm(e, t) {
  for (; --t && _t() && !(Ie < 48 || Ie > 102 || Ie > 57 && Ie < 65 || Ie > 70 && Ie < 97); )
    ;
  return jo(e, mo() + (t < 6 && Kt() == 32 && _t() == 32));
}
function fa(e) {
  for (; _t(); )
    switch (Ie) {
      // ] ) " '
      case e:
        return mt;
      // " '
      case 34:
      case 39:
        e !== 34 && e !== 39 && fa(Ie);
        break;
      // (
      case 40:
        e === 41 && fa(e);
        break;
      // \
      case 92:
        _t();
        break;
    }
  return mt;
}
function Qm(e, t) {
  for (; _t() && e + Ie !== 57; )
    if (e + Ie === 84 && Kt() === 47)
      break;
  return "/*" + jo(t, mt - 1) + "*" + Da(e === 47 ? e : _t());
}
function eg(e) {
  for (; !qr(Kt()); )
    _t();
  return jo(e, mt);
}
function tg(e) {
  return Xm(go("", null, null, null, [""], e = Km(e), 0, [0], e));
}
function go(e, t, n, r, o, l, u, p, d) {
  for (var m = 0, g = 0, y = u, S = 0, C = 0, x = 0, k = 1, N = 1, O = 1, w = 0, j = "", I = o, R = l, T = r, v = j; N; )
    switch (x = w, w = _t()) {
      // (
      case 40:
        if (x != 108 && Me(v, y - 1) == 58) {
          fo(v += H(Gi(w), "&", "&\f"), "&\f", Lc(m ? p[m - 1] : 0)) != -1 && (O = -1);
          break;
        }
      // " ' [
      case 34:
      case 39:
      case 91:
        v += Gi(w);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        v += Zm(x);
        break;
      // \
      case 92:
        v += Jm(mo() - 1, 7);
        continue;
      // /
      case 47:
        switch (Kt()) {
          case 42:
          case 47:
            $r(ng(Qm(_t(), mo()), t, n, d), d), (qr(x || 1) == 5 || qr(Kt() || 1) == 5) && St(v) && Dn(v, -1, void 0) !== " " && (v += " ");
            break;
          default:
            v += "/";
        }
        break;
      // {
      case 123 * k:
        p[m++] = St(v) * O;
      // } ; \0
      case 125 * k:
      case 59:
      case 0:
        switch (w) {
          // \0 }
          case 0:
          case 125:
            N = 0;
          // ;
          case 59 + g:
            O == -1 && (v = H(v, /\f/g, "")), C > 0 && (St(v) - y || k === 0 && x === 47) && $r(C > 32 ? ll(v + ";", r, n, y - 1, d) : ll(H(v, " ", "") + ";", r, n, y - 2, d), d);
            break;
          // @ ;
          case 59:
            v += ";";
          // { rule/at-rule
          default:
            if ($r(T = sl(v, t, n, m, g, o, p, j, I = [], R = [], y, l), l), w === 123)
              if (g === 0)
                go(v, t, T, T, I, l, y, p, R);
              else {
                switch (S) {
                  // c(ontainer)
                  case 99:
                    if (Me(v, 3) === 110) break;
                  // l(ayer)
                  case 108:
                    if (Me(v, 2) === 97) break;
                  default:
                    g = 0;
                  // d(ocument) m(edia) s(upports)
                  case 100:
                  case 109:
                  case 115:
                }
                g ? go(e, T, T, r && $r(sl(e, T, T, 0, 0, o, p, j, o, I = [], y, R), R), o, R, y, p, r ? I : R) : go(v, T, T, T, [""], R, 0, p, R);
              }
        }
        m = g = C = 0, k = O = 1, j = v = "", y = u;
        break;
      // :
      case 58:
        y = 1 + St(v), C = x;
      default:
        if (k < 1) {
          if (w == 123)
            --k;
          else if (w == 125 && k++ == 0 && Ym() == 125)
            continue;
        }
        switch (v += Da(w), w * k) {
          // &
          case 38:
            O = g > 0 ? 1 : (v += "\f", -1);
            break;
          // ,
          case 44:
            p[m++] = (St(v) - 1) * O, O = 1;
            break;
          // @
          case 64:
            Kt() === 45 && (v += Gi(_t())), S = Kt(), g = y = St(j = v += eg(mo())), w++;
            break;
          // -
          case 45:
            x === 45 && St(v) == 2 && (k = 0);
        }
    }
  return l;
}
function sl(e, t, n, r, o, l, u, p, d, m, g, y) {
  for (var S = o - 1, C = o === 0 ? l : [""], x = jc(C), k = 0, N = 0, O = 0; k < r; ++k)
    for (var w = 0, j = Dn(e, S + 1, S = Lc(N = u[k])), I = e; w < x; ++w)
      (I = Pc(N > 0 ? C[w] + " " + j : H(j, /&\f/g, C[w]))) && (d[O++] = I);
  return Po(e, t, n, o === 0 ? Io : p, d, m, g, y);
}
function ng(e, t, n, r) {
  return Po(e, t, n, Dc, Da(Vm()), Dn(e, 2, -2), 0, r);
}
function ll(e, t, n, r, o) {
  return Po(e, t, n, Ra, Dn(e, 0, r), Dn(e, r + 1, -1), r, o);
}
function $c(e, t, n) {
  switch (qm(e, t)) {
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
      return Br + e + e;
    // appearance, user-select, transform, hyphens, text-size-adjust
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return Q + e + Br + e + he + e + e;
    // writing-mode
    case 5936:
      switch (Me(e, t + 11)) {
        // vertical-l(r)
        case 114:
          return Q + e + he + H(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
        // vertical-r(l)
        case 108:
          return Q + e + he + H(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
        // horizontal(-)tb
        case 45:
          return Q + e + he + H(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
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
      return Q + e + H(e, /(\w+).+(:[^]+)/, Q + "box-$1$2" + he + "flex-$1$2") + e;
    // align-self
    case 5443:
      return Q + e + he + "flex-item-" + H(e, /flex-|-self/g, "") + (Ft(e, /flex-|baseline/) ? "" : he + "grid-row-" + H(e, /flex-|-self/g, "")) + e;
    // align-content
    case 4675:
      return Q + e + he + "flex-line-pack" + H(e, /align-content|flex-|-self/g, "") + e;
    // flex-shrink
    case 5548:
      return Q + e + he + H(e, "shrink", "negative") + e;
    // flex-basis
    case 5292:
      return Q + e + he + H(e, "basis", "preferred-size") + e;
    // flex-grow
    case 6060:
      return Q + "box-" + H(e, "-grow", "") + Q + e + he + H(e, "grow", "positive") + e;
    // transition
    case 4554:
      return Q + H(e, /([^-])(transform)/g, "$1" + Q + "$2") + e;
    // cursor
    case 6187:
      return H(H(H(e, /(zoom-|grab)/, Q + "$1"), /(image-set)/, Q + "$1"), e, "") + e;
    // background, background-image
    case 5495:
    case 3959:
      return H(e, /(image-set\([^]*)/, Q + "$1$`$1");
    // justify-content
    case 4968:
      return H(H(e, /(.+:)(flex-)?(.*)/, Q + "box-pack:$3" + he + "flex-pack:$3"), /space-between/, "justify") + Q + e + e;
    // justify-self
    case 4200:
      if (!Ft(e, /flex-|baseline/)) return he + "grid-column-align" + Dn(e, t) + e;
      break;
    // grid-template-(columns|rows)
    case 2592:
    case 3360:
      return he + H(e, "template-", "") + e;
    // grid-(row|column)-start
    case 4384:
    case 3616:
      return n && n.some(function(r, o) {
        return t = o, Ft(r.props, /grid-\w+-end/);
      }) ? ~fo(e + (n = n[t].value), "span", 0) ? e : he + H(e, "-start", "") + e + he + "grid-row-span:" + (~fo(n, "span", 0) ? Ft(n, /\d+/) : +Ft(n, /\d+/) - +Ft(e, /\d+/)) + ";" : he + H(e, "-start", "") + e;
    // grid-(row|column)-end
    case 4896:
    case 4128:
      return n && n.some(function(r) {
        return Ft(r.props, /grid-\w+-start/);
      }) ? e : he + H(H(e, "-end", "-span"), "span ", "") + e;
    // (margin|padding)-inline-(start|end)
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return H(e, /(.+)-inline(.+)/, Q + "$1$2") + e;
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
        switch (Me(e, t + 1)) {
          // (m)ax-content, (m)in-content
          case 109:
            if (Me(e, t + 4) !== 45)
              break;
          // (f)ill-available, (f)it-content
          case 102:
            return H(e, /(.+:)(.+)-([^]+)/, "$1" + Q + "$2-$3$1" + Br + (Me(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
          // (s)tretch
          case 115:
            return ~fo(e, "stretch", 0) ? $c(H(e, "stretch", "fill-available"), t, n) + e : e;
        }
      break;
    // grid-(column|row)
    case 5152:
    case 5920:
      return H(e, /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/, function(r, o, l, u, p, d, m) {
        return he + o + ":" + l + m + (u ? he + o + "-span:" + (p ? d : +d - +l) + m : "") + e;
      });
    // position: sticky
    case 4949:
      if (Me(e, t + 6) === 121)
        return H(e, ":", ":" + Q) + e;
      break;
    // display: (flex|inline-flex|grid|inline-grid)
    case 6444:
      switch (Me(e, Me(e, 14) === 45 ? 18 : 11)) {
        // (inline-)?fle(x)
        case 120:
          return H(e, /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/, "$1" + Q + (Me(e, 14) === 45 ? "inline-" : "") + "box$3$1" + Q + "$2$3$1" + he + "$2box$3") + e;
        // (inline-)?gri(d)
        case 100:
          return H(e, ":", ":" + he) + e;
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
function _o(e, t) {
  for (var n = "", r = 0; r < e.length; r++)
    n += t(e[r], r, e, t) || "";
  return n;
}
function rg(e, t, n, r) {
  switch (e.type) {
    case Wm:
      if (e.children.length) break;
    case Bm:
    case Hm:
    case Ra:
      return e.return = e.return || e.value;
    case Dc:
      return "";
    case Ic:
      return e.return = e.value + "{" + _o(e.children, r) + "}";
    case Io:
      if (!St(e.value = e.props.join(","))) return "";
  }
  return St(n = _o(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
function og(e) {
  var t = jc(e);
  return function(n, r, o, l) {
    for (var u = "", p = 0; p < t; p++)
      u += e[p](n, r, o, l) || "";
    return u;
  };
}
function ig(e) {
  return function(t) {
    t.root || (t = t.return) && e(t);
  };
}
function ag(e, t, n, r) {
  if (e.length > -1 && !e.return)
    switch (e.type) {
      case Ra:
        e.return = $c(e.value, e.length, n);
        return;
      case Ic:
        return _o([qt(e, { value: H(e.value, "@", "@" + Q) })], r);
      case Io:
        if (e.length)
          return Gm(n = e.props, function(o) {
            switch (Ft(o, r = /(::plac\w+|:read-\w+)/)) {
              // :read-(only|write)
              case ":read-only":
              case ":read-write":
                $n(qt(e, { props: [H(o, /:(read-\w+)/, ":" + Br + "$1")] })), $n(qt(e, { props: [o] })), pa(e, { props: al(n, r) });
                break;
              // :placeholder
              case "::placeholder":
                $n(qt(e, { props: [H(o, /:(plac\w+)/, ":" + Q + "input-$1")] })), $n(qt(e, { props: [H(o, /:(plac\w+)/, ":" + Br + "$1")] })), $n(qt(e, { props: [H(o, /:(plac\w+)/, he + "input-$1")] })), $n(qt(e, { props: [o] })), pa(e, { props: al(n, r) });
                break;
            }
            return "";
          });
    }
}
var le = { env: { NODE_ENV: "production" } }, Vi, Yi;
const In = typeof le < "u" && le.env !== void 0 && (le.env.REACT_APP_SC_ATTR || le.env.SC_ATTR) || "data-styled", zc = "active", Fc = "data-styled-version", Mo = "6.4.2", Ia = `/*!sc*/
`, Hr = typeof window < "u" && typeof document < "u";
function cl(e) {
  if (typeof le < "u" && le.env !== void 0) {
    const t = le.env[e];
    if (t !== void 0 && t !== "") return t !== "false";
  }
}
const sg = !!(typeof SC_DISABLE_SPEEDY == "boolean" ? SC_DISABLE_SPEEDY : (Yi = (Vi = cl("REACT_APP_SC_DISABLE_SPEEDY")) !== null && Vi !== void 0 ? Vi : cl("SC_DISABLE_SPEEDY")) !== null && Yi !== void 0 ? Yi : typeof le < "u" && le.env !== void 0 && le.env.NODE_ENV !== "production"), lg = "sc-keyframes-", cg = le.env.NODE_ENV !== "production" ? { 1: `Cannot create styled-component for component: %s.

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
function Kr(e, ...t) {
  return le.env.NODE_ENV === "production" ? new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length > 0 ? ` Args: ${t.join(", ")}` : ""}`) : new Error((function(...n) {
    let r = n[0];
    const o = [];
    for (let l = 1, u = n.length; l < u; l += 1) o.push(n[l]);
    return o.forEach((l) => {
      r = r.replace(/%[a-z]/, l);
    }), r;
  })(cg[e], ...t).trim());
}
const ug = 1 << 30;
let ho = /* @__PURE__ */ new Map(), To = /* @__PURE__ */ new Map(), yo = 1;
const no = (e) => {
  if (ho.has(e)) return ho.get(e);
  for (; To.has(yo); ) yo++;
  const t = yo++;
  if (le.env.NODE_ENV !== "production" && ((0 | t) < 0 || t > ug)) throw Kr(16, `${t}`);
  return ho.set(e, t), To.set(t, e), t;
}, dg = (e) => To.get(e), pg = (e, t) => {
  yo = t + 1, ho.set(e, t), To.set(t, e);
}, ul = /invalid hook call/i, ro = /* @__PURE__ */ new Set(), fg = (e, t) => {
  if (le.env.NODE_ENV !== "production") {
    const n = `The component ${e}${t ? ` with the id of "${t}"` : ""} has been created dynamically.
You may see this warning because you've called styled inside another component.
To resolve this only create new StyledComponents outside of any render method and function component.
See https://styled-components.com/docs/basics#define-styled-components-outside-of-the-render-method for more info.
`, r = console.error;
    try {
      let o = !0;
      console.error = (l, ...u) => {
        ul.test(l) ? (o = !1, ro.delete(n)) : r(l, ...u);
      }, typeof ae.useState == "function" && ae.useState(null), o && !ro.has(n) && (console.warn(n), ro.add(n));
    } catch (o) {
      ul.test(o.message) && ro.delete(n);
    } finally {
      console.error = r;
    }
  }
}, La = Object.freeze([]), Vn = Object.freeze({});
function mg(e, t, n = Vn) {
  return e.theme !== n.theme && e.theme || t || n.theme;
}
const gg = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g, hg = /(^-|-$)/g;
function Uc(e) {
  return e.replace(gg, "-").replace(hg, "");
}
const yg = /(a)(d)/gi, dl = (e) => String.fromCharCode(e + (e > 25 ? 39 : 97));
function Bc(e) {
  let t, n = "";
  for (t = Math.abs(e); t > 52; t = t / 52 | 0) n = dl(t % 52) + n;
  return (dl(t % 52) + n).replace(yg, "$1-$2");
}
const ma = 5381, An = (e, t) => {
  let n = t.length;
  for (; n; ) e = 33 * e ^ t.charCodeAt(--n);
  return e;
}, Hc = (e) => An(ma, e);
function bg(e) {
  return Bc(Hc(e) >>> 0);
}
function Pa(e) {
  return le.env.NODE_ENV !== "production" && typeof e == "string" && e || e.displayName || e.name || "Component";
}
function bo(e) {
  return typeof e == "string" && (le.env.NODE_ENV === "production" || e.charAt(0) === e.charAt(0).toLowerCase());
}
function wg(e) {
  return bo(e) ? `styled.${e}` : `Styled(${Pa(e)})`;
}
const Wc = Symbol.for("react.memo"), vg = Symbol.for("react.forward_ref"), xg = { contextType: !0, defaultProps: !0, displayName: !0, getDerivedStateFromError: !0, getDerivedStateFromProps: !0, propTypes: !0, type: !0 }, Sg = { name: !0, length: !0, prototype: !0, caller: !0, callee: !0, arguments: !0, arity: !0 }, qc = { $$typeof: !0, compare: !0, defaultProps: !0, displayName: !0, propTypes: !0, type: !0 }, kg = { [vg]: { $$typeof: !0, render: !0, defaultProps: !0, displayName: !0, propTypes: !0 }, [Wc]: qc };
function pl(e) {
  return ("type" in (t = e) && t.type.$$typeof) === Wc ? qc : "$$typeof" in e ? kg[e.$$typeof] : xg;
  var t;
}
const _g = Object.defineProperty, Tg = Object.getOwnPropertyNames, Ag = Object.getOwnPropertySymbols, Eg = Object.getOwnPropertyDescriptor, Og = Object.getPrototypeOf, Cg = Object.prototype;
function Gc(e, t, n) {
  if (typeof t != "string") {
    const r = Og(t);
    r && r !== Cg && Gc(e, r, n);
    const o = Tg(t).concat(Ag(t)), l = pl(e), u = pl(t);
    for (let p = 0; p < o.length; ++p) {
      const d = o[p];
      if (!(d in Sg || n && n[d] || u && d in u || l && d in l)) {
        const m = Eg(t, d);
        try {
          _g(e, d, m);
        } catch {
        }
      }
    }
  }
  return e;
}
function $o(e) {
  return typeof e == "function";
}
const Ng = Symbol.for("react.forward_ref");
function Vc(e) {
  return e != null && (typeof e == "object" || typeof e == "function") && e.$$typeof === Ng && "styledComponentId" in e;
}
function zr(e, t) {
  return e && t ? e + " " + t : e || t || "";
}
function fl(e, t) {
  return e.join("");
}
function Ln(e) {
  return e !== null && typeof e == "object" && e.constructor.name === Object.name && !("props" in e && e.$$typeof);
}
function ga(e, t, n = !1) {
  if (!n && !Ln(e) && !Array.isArray(e)) return t;
  if (Array.isArray(t)) for (let r = 0; r < t.length; r++) e[r] = ga(e[r], t[r]);
  else if (Ln(t)) for (const r in t) e[r] = ga(e[r], t[r]);
  return e;
}
function Yc(e, t) {
  Object.defineProperty(e, "toString", { value: t });
}
const Rg = class {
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
      const o = this.groupSizes, l = o.length;
      let u = l;
      for (; e >= u; ) if (u <<= 1, u < 0) throw Kr(16, `${e}`);
      this.groupSizes = new Uint32Array(u), this.groupSizes.set(o), this.length = u;
      for (let p = l; p < u; p++) this.groupSizes[p] = 0;
    }
    let n = this.indexOfGroup(e + 1), r = 0;
    for (let o = 0, l = t.length; o < l; o++) this.tag.insertRule(n, t[o]) && (this.groupSizes[e]++, n++, r++);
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
    for (let l = r; l < o; l++) t += this.tag.getRule(l) + Ia;
    return t;
  }
}, Dg = `style[${In}][${Fc}="${Mo}"]`, Ig = new RegExp(`^${In}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`), ml = (e) => typeof ShadowRoot < "u" && e instanceof ShadowRoot || "host" in e && e.nodeType === 11, ha = (e) => {
  if (!e) return document;
  if (ml(e)) return e;
  if ("getRootNode" in e) {
    const t = e.getRootNode();
    if (ml(t)) return t;
  }
  return document;
}, Lg = (e, t, n) => {
  const r = n.split(",");
  let o;
  for (let l = 0, u = r.length; l < u; l++) (o = r[l]) && e.registerName(t, o);
}, Pg = (e, t) => {
  var n;
  const r = ((n = t.textContent) !== null && n !== void 0 ? n : "").split(Ia), o = [];
  for (let l = 0, u = r.length; l < u; l++) {
    const p = r[l].trim();
    if (!p) continue;
    const d = p.match(Ig);
    if (d) {
      const m = 0 | parseInt(d[1], 10), g = d[2];
      m !== 0 && (pg(g, m), Lg(e, g, d[3]), e.getTag().insertRules(m, o)), o.length = 0;
    } else o.push(p);
  }
}, Ki = (e) => {
  const t = ha(e.options.target).querySelectorAll(Dg);
  for (let n = 0, r = t.length; n < r; n++) {
    const o = t[n];
    o && o.getAttribute(In) !== zc && (Pg(e, o), o.parentNode && o.parentNode.removeChild(o));
  }
};
let Pr = !1;
function jg() {
  if (Pr !== !1) return Pr;
  if (typeof document < "u") {
    const e = document.head.querySelector('meta[property="csp-nonce"]');
    if (e) return Pr = e.nonce || e.getAttribute("content") || void 0;
    const t = document.head.querySelector('meta[name="sc-nonce"]');
    if (t) return Pr = t.getAttribute("content") || void 0;
  }
  return Pr = typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
const Kc = (e, t) => {
  const n = document.head, r = e || n, o = document.createElement("style"), l = ((d) => {
    const m = Array.from(d.querySelectorAll(`style[${In}]`));
    return m[m.length - 1];
  })(r), u = l !== void 0 ? l.nextSibling : null;
  o.setAttribute(In, zc), o.setAttribute(Fc, Mo);
  const p = t || jg();
  return p && o.setAttribute("nonce", p), r.insertBefore(o, u), o;
}, Mg = class {
  constructor(e, t) {
    this.element = Kc(e, t), this.element.appendChild(document.createTextNode("")), this.sheet = ((n) => {
      var r;
      if (n.sheet) return n.sheet;
      const o = (r = n.getRootNode().styleSheets) !== null && r !== void 0 ? r : document.styleSheets;
      for (let l = 0, u = o.length; l < u; l++) {
        const p = o[l];
        if (p.ownerNode === n) return p;
      }
      throw Kr(17);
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
}, $g = class {
  constructor(e, t) {
    this.element = Kc(e, t), this.nodes = this.element.childNodes, this.length = 0;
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
let gl = Hr;
const zg = { isServer: !Hr, useCSSOMInjection: !sg };
class zo {
  static registerId(t) {
    return no(t);
  }
  constructor(t = Vn, n = {}, r) {
    this.options = Object.assign(Object.assign({}, zg), t), this.gs = n, this.keyframeIds = /* @__PURE__ */ new Set(), this.names = new Map(r), this.server = !!t.isServer, !this.server && Hr && gl && (gl = !1, Ki(this)), Yc(this, () => ((o) => {
      const l = o.getTag(), { length: u } = l;
      let p = "";
      for (let d = 0; d < u; d++) {
        const m = dg(d);
        if (m === void 0) continue;
        const g = o.names.get(m);
        if (g === void 0 || !g.size) continue;
        const y = l.getGroup(d);
        if (y.length === 0) continue;
        const S = In + ".g" + d + '[id="' + m + '"]';
        let C = "";
        for (const x of g) x.length > 0 && (C += x + ",");
        p += y + S + '{content:"' + C + '"}' + Ia;
      }
      return p;
    })(this));
  }
  rehydrate() {
    !this.server && Hr && Ki(this);
  }
  reconstructWithOptions(t, n = !0) {
    const r = new zo(Object.assign(Object.assign({}, this.options), t), this.gs, n && this.names || void 0);
    return r.keyframeIds = new Set(this.keyframeIds), !this.server && Hr && t.target !== this.options.target && ha(this.options.target) !== ha(t.target) && Ki(r), r;
  }
  allocateGSInstance(t) {
    return this.gs[t] = (this.gs[t] || 0) + 1;
  }
  getTag() {
    return this.tag || (this.tag = (t = (({ useCSSOMInjection: n, target: r, nonce: o }) => n ? new Mg(r, o) : new $g(r, o))(this.options), new Rg(t)));
    var t;
  }
  hasNameForId(t, n) {
    var r, o;
    return (o = (r = this.names.get(t)) === null || r === void 0 ? void 0 : r.has(n)) !== null && o !== void 0 && o;
  }
  registerName(t, n) {
    no(t), t.startsWith(lg) && this.keyframeIds.add(t);
    const r = this.names.get(t);
    r ? r.add(n) : this.names.set(t, /* @__PURE__ */ new Set([n]));
  }
  insertRules(t, n, r) {
    this.registerName(t, n), this.getTag().insertRules(no(t), r);
  }
  clearNames(t) {
    this.names.has(t) && this.names.get(t).clear();
  }
  clearRules(t) {
    this.getTag().clearGroup(no(t)), this.clearNames(t);
  }
  clearTag() {
    this.tag = void 0;
  }
}
const Xc = /* @__PURE__ */ new WeakSet(), Fg = { animationIterationCount: 1, aspectRatio: 1, borderImageOutset: 1, borderImageSlice: 1, borderImageWidth: 1, columnCount: 1, columns: 1, flex: 1, flexGrow: 1, flexShrink: 1, gridRow: 1, gridRowEnd: 1, gridRowSpan: 1, gridRowStart: 1, gridColumn: 1, gridColumnEnd: 1, gridColumnSpan: 1, gridColumnStart: 1, fontWeight: 1, lineHeight: 1, opacity: 1, order: 1, orphans: 1, scale: 1, tabSize: 1, widows: 1, zIndex: 1, zoom: 1, WebkitLineClamp: 1, fillOpacity: 1, floodOpacity: 1, stopOpacity: 1, strokeDasharray: 1, strokeDashoffset: 1, strokeMiterlimit: 1, strokeOpacity: 1, strokeWidth: 1 };
function Ug(e, t) {
  return t == null || typeof t == "boolean" || t === "" ? "" : typeof t != "number" || t === 0 || e in Fg || e.startsWith("--") ? String(t).trim() : t + "px";
}
const kn = 47;
function hl(e) {
  if (e.charCodeAt(0) === 45 && e.charCodeAt(1) === 45) return e;
  let t = "";
  for (let n = 0; n < e.length; n++) {
    const r = e.charCodeAt(n);
    t += r >= 65 && r <= 90 ? "-" + String.fromCharCode(r + 32) : e[n];
  }
  return t.startsWith("ms-") ? "-" + t : t;
}
const Bg = Symbol.for("sc-keyframes");
function ya(e) {
  return typeof e == "object" && e !== null && Bg in e;
}
function Zc(e) {
  return $o(e) && !(e.prototype && e.prototype.isReactComponent);
}
const Jc = (e) => e == null || e === !1 || e === "", Hg = Symbol.for("react.client.reference");
function yl(e) {
  return e.$$typeof === Hg;
}
function bl(e) {
  const t = e.$$id, n = (t && t.includes("#") ? t.split("#").pop() : t) || e.name || "unknown";
  console.warn(`Interpolating a client component (${n}) as a selector is not supported in server components. The component selector pattern requires access to the component's internal class name, which is not available across the server/client boundary. Use a plain CSS class selector instead.`);
}
function Qc(e, t) {
  for (const n in e) {
    const r = e[n];
    e.hasOwnProperty(n) && !Jc(r) && (Array.isArray(r) && Xc.has(r) || $o(r) ? t.push(hl(n) + ":", r, ";") : Ln(r) ? (t.push(n + " {"), Qc(r, t), t.push("}")) : t.push(hl(n) + ": " + Ug(n, r) + ";"));
  }
}
function En(e, t, n, r, o = []) {
  if (Jc(e)) return o;
  const l = typeof e;
  if (l === "string") return o.push(e), o;
  if (l === "function") {
    if (yl(e)) return le.env.NODE_ENV !== "production" && bl(e), o;
    if (Zc(e) && t) {
      const u = e(t);
      return le.env.NODE_ENV === "production" || typeof u != "object" || Array.isArray(u) || ya(u) || Ln(u) || u === null || console.error(`${Pa(e)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), En(u, t, n, r, o);
    }
    return o.push(e), o;
  }
  if (Array.isArray(e)) {
    for (let u = 0; u < e.length; u++) En(e[u], t, n, r, o);
    return o;
  }
  return Vc(e) ? (o.push(`.${e.styledComponentId}`), o) : ya(e) ? (n ? (e.inject(n, r), o.push(e.getName(r))) : o.push(e), o) : yl(e) ? (le.env.NODE_ENV !== "production" && bl(e), o) : Ln(e) ? e.toString !== Object.prototype.toString ? (o.push(e.toString()), o) : (Qc(e, o), o) : (o.push(e.toString()), o);
}
const Wg = Hc(Mo);
class qg {
  constructor(t, n, r) {
    this.rules = t, this.componentId = n, this.baseHash = An(Wg, n), this.baseStyle = r, zo.registerId(n);
  }
  generateAndInjectStyles(t, n, r) {
    let o = this.baseStyle ? this.baseStyle.generateAndInjectStyles(t, n, r) : "";
    {
      let l = "";
      for (let u = 0; u < this.rules.length; u++) {
        const p = this.rules[u];
        if (typeof p == "string") l += p;
        else if (p) if (Zc(p)) {
          const d = p(t);
          typeof d == "string" ? l += d : d != null && d !== !1 && (le.env.NODE_ENV === "production" || typeof d != "object" || Array.isArray(d) || ya(d) || Ln(d) || console.error(`${Pa(p)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), l += fl(En(d, t, n, r)));
        } else l += fl(En(p, t, n, r));
      }
      if (l) {
        this.dynamicNameCache || (this.dynamicNameCache = /* @__PURE__ */ new Map());
        const u = r.hash ? r.hash + l : l;
        let p = this.dynamicNameCache.get(u);
        if (!p) {
          if (p = Bc(An(An(this.baseHash, r.hash), l) >>> 0), this.dynamicNameCache.size >= 200) {
            const d = this.dynamicNameCache.keys().next().value;
            d !== void 0 && this.dynamicNameCache.delete(d);
          }
          this.dynamicNameCache.set(u, p);
        }
        if (!n.hasNameForId(this.componentId, p)) {
          const d = r(l, "." + p, void 0, this.componentId);
          n.insertRules(this.componentId, p, d);
        }
        o = zr(o, p);
      }
    }
    return o;
  }
}
const Gg = /&/g;
function eu(e, t) {
  let n = 0;
  for (; --t >= 0 && e.charCodeAt(t) === 92; ) n++;
  return !(1 & ~n);
}
function Xi(e) {
  const t = e.length;
  let n = "", r = 0, o = 0, l = 0, u = !1, p = !1;
  for (let d = 0; d < t; d++) {
    const m = e.charCodeAt(d);
    if (l !== 0 || u || m !== kn || e.charCodeAt(d + 1) !== 42) if (u) m === 42 && e.charCodeAt(d + 1) === kn && (u = !1, d++);
    else if (m !== 34 && m !== 39 || eu(e, d)) {
      if (l === 0) if (m === 123) o++;
      else if (m === 125) {
        if (o--, o < 0) {
          p = !0;
          let g = d + 1;
          for (; g < t; ) {
            const y = e.charCodeAt(g);
            if (y === 59 || y === 10) break;
            g++;
          }
          g < t && e.charCodeAt(g) === 59 && g++, o = 0, d = g - 1, r = g;
          continue;
        }
        o === 0 && (n += e.substring(r, d + 1), r = d + 1);
      } else m === 59 && o === 0 && (n += e.substring(r, d + 1), r = d + 1);
    } else l === 0 ? l = m : l === m && (l = 0);
    else u = !0, d++;
  }
  return p || o !== 0 || l !== 0 ? (r < t && o === 0 && l === 0 && (n += e.substring(r)), n) : e;
}
function tu(e, t) {
  const n = t + " ", r = "," + n;
  for (let o = 0; o < e.length; o++) {
    const l = e[o];
    if (l.type === "rule") {
      l.value = (n + l.value).replaceAll(",", r);
      const u = l.props, p = [];
      for (let d = 0; d < u.length; d++) p[d] = n + u[d];
      l.props = p;
    }
    Array.isArray(l.children) && l.type !== "@keyframes" && tu(l.children, t);
  }
  return e;
}
function Vg({ options: e = Vn, plugins: t = La } = Vn) {
  let n, r, o;
  const l = (S, C, x) => x.startsWith(r) && x.endsWith(r) && x.replaceAll(r, "").length > 0 ? `.${n}` : S, u = t.slice();
  u.push((S) => {
    S.type === Io && S.value.includes("&") && (o || (o = new RegExp(`\\${r}\\b`, "g")), S.props[0] = S.props[0].replace(Gg, r).replace(o, l));
  }), e.prefix && u.push(ag), u.push(rg);
  let p = [];
  const d = og(u.concat(ig((S) => p.push(S)))), m = (S, C = "", x = "", k = "&") => {
    n = k, r = C, o = void 0;
    const N = (function(w) {
      const j = w.indexOf("//") !== -1, I = w.indexOf("}") !== -1;
      if (!j && !I) return w;
      if (!j) return Xi(w);
      const R = w.length;
      let T = "", v = 0, A = 0, G = 0, ne = 0, P = 0, re = !1;
      for (; A < R; ) {
        const z = w.charCodeAt(A);
        if (z !== 34 && z !== 39 || eu(w, A)) if (G === 0) if (z === kn && A + 1 < R && w.charCodeAt(A + 1) === 42) {
          for (A += 2; A + 1 < R && (w.charCodeAt(A) !== 42 || w.charCodeAt(A + 1) !== kn); ) A++;
          A += 2;
        } else if (z !== 40) if (z !== 41) if (ne > 0) A++;
        else if (z === 42 && A + 1 < R && w.charCodeAt(A + 1) === kn) T += w.substring(v, A), A += 2, v = A, re = !0;
        else if (z === kn && A + 1 < R && w.charCodeAt(A + 1) === kn) {
          for (T += w.substring(v, A); A < R && w.charCodeAt(A) !== 10; ) A++;
          v = A, re = !0;
        } else z === 123 ? P++ : z === 125 && P--, A++;
        else ne > 0 && ne--, A++;
        else ne++, A++;
        else A++;
        else G === 0 ? G = z : G === z && (G = 0), A++;
      }
      return re ? (v < R && (T += w.substring(v)), P === 0 ? T : Xi(T)) : P === 0 ? w : Xi(w);
    })(S);
    let O = tg(x || C ? x + " " + C + " { " + N + " }" : N);
    return e.namespace && (O = tu(O, e.namespace)), p = [], _o(O, d), p;
  }, g = e;
  let y = ma;
  for (let S = 0; S < t.length; S++) t[S].name || Kr(15), y = An(y, t[S].name);
  return g != null && g.namespace && (y = An(y, g.namespace)), g != null && g.prefix && (y = An(y, "p")), m.hash = y !== ma ? y.toString() : "", m;
}
const Yg = new zo(), Kg = Vg(), nu = ae.createContext({ shouldForwardProp: void 0, styleSheet: Yg, stylis: Kg, stylisPlugins: void 0 });
nu.Consumer;
function Xg() {
  return ae.useContext(nu);
}
const ru = ae.createContext(void 0);
ru.Consumer;
const wl = Object.prototype.hasOwnProperty, Zi = {};
function Zg(e, t) {
  const n = typeof e != "string" ? "sc" : Uc(e);
  Zi[n] = (Zi[n] || 0) + 1;
  const r = n + "-" + bg(Mo + n + Zi[n]);
  return t ? t + "-" + r : r;
}
let Ji;
function Jg(e, t, n) {
  const r = Vc(e), o = e, l = !bo(e), { attrs: u = La, componentId: p = Zg(t.displayName, t.parentComponentId), displayName: d = wg(e) } = t, m = t.displayName && t.componentId ? Uc(t.displayName) + "-" + t.componentId : t.componentId || p, g = r && o.attrs ? o.attrs.concat(u).filter(Boolean) : u;
  let { shouldForwardProp: y } = t;
  if (r && o.shouldForwardProp) {
    const k = o.shouldForwardProp;
    if (t.shouldForwardProp) {
      const N = t.shouldForwardProp;
      y = (O, w) => k(O, w) && N(O, w);
    } else y = k;
  }
  const S = new qg(n, m, r ? o.componentStyle : void 0);
  function C(k, N) {
    return (function(O, w, j) {
      const { attrs: I, componentStyle: R, defaultProps: T, foldedComponentIds: v, styledComponentId: A, target: G } = O, ne = ae.useContext(ru), P = Xg(), re = O.shouldForwardProp || P.shouldForwardProp;
      le.env.NODE_ENV !== "production" && ae.useDebugValue && ae.useDebugValue(A);
      const z = mg(w, ne, T) || Vn;
      let fe, oe;
      {
        const Te = ae.useRef(null), W = Te.current;
        if (W !== null && W[1] === z && W[2] === P.styleSheet && W[3] === P.stylis && W[7] === R && (function(Ae, V, Y) {
          const U = Ae, q = V;
          let D = 0;
          for (const Le in q) if (wl.call(q, Le) && (D++, U[Le] !== q[Le])) return !1;
          return D === Y;
        })(W[0], w, W[4])) fe = W[5], oe = W[6];
        else {
          fe = (function(V, Y, U) {
            const q = Object.assign(Object.assign({}, Y), { className: void 0, theme: U }), D = V.length > 1;
            for (let Le = 0; Le < V.length; Le++) {
              const ht = V[Le], nt = $o(ht) ? ht(D ? Object.assign({}, q) : q) : ht;
              for (const Ee in nt) Ee === "className" ? q.className = zr(q.className, nt[Ee]) : Ee === "style" ? q.style = Object.assign(Object.assign({}, q.style), nt[Ee]) : Ee in Y && Y[Ee] === void 0 || (q[Ee] = nt[Ee]);
            }
            return "className" in Y && typeof Y.className == "string" && (q.className = zr(q.className, Y.className)), q;
          })(I, w, z), oe = (function(V, Y, U, q) {
            const D = V.generateAndInjectStyles(Y, U, q);
            return le.env.NODE_ENV !== "production" && ae.useDebugValue && ae.useDebugValue(D), D;
          })(R, fe, P.styleSheet, P.stylis);
          let Ae = 0;
          for (const V in w) wl.call(w, V) && Ae++;
          Te.current = [w, z, P.styleSheet, P.stylis, Ae, fe, oe, R];
        }
      }
      le.env.NODE_ENV !== "production" && O.warnTooManyClasses && O.warnTooManyClasses(oe);
      const $e = fe.as || G, pe = (function(Te, W, Ae, V) {
        const Y = {};
        for (const U in Te) Te[U] === void 0 || U[0] === "$" || U === "as" || U === "theme" && Te.theme === Ae || (U === "forwardedAs" ? Y.as = Te.forwardedAs : V && !V(U, W) || (Y[U] = Te[U], V || le.env.NODE_ENV !== "development" || Um(U) || (Ji || (Ji = /* @__PURE__ */ new Set())).has(U) || !bo(W) || W.includes("-") || (Ji.add(U), console.warn(`styled-components: it looks like an unknown prop "${U}" is being sent through to the DOM, which will likely trigger a React console error. If you would like automatic filtering of unknown props, you can opt-into that behavior via \`<StyleSheetManager shouldForwardProp={...}>\` (connect an API like \`@emotion/is-prop-valid\`) or consider using transient props (\`$\` prefix for automatic filtering.)`))));
        return Y;
      })(fe, $e, z, re);
      let gt = zr(v, A);
      return oe && (gt += " " + oe), fe.className && (gt += " " + fe.className), pe[bo($e) && $e.includes("-") ? "class" : "className"] = gt, j && (pe.ref = j), Tl($e, pe);
    })(x, k, N);
  }
  C.displayName = d;
  let x = ae.forwardRef(C);
  return x.attrs = g, x.componentStyle = S, x.displayName = d, x.shouldForwardProp = y, x.foldedComponentIds = r ? zr(o.foldedComponentIds, o.styledComponentId) : "", x.styledComponentId = m, x.target = r ? o.target : e, Object.defineProperty(x, "defaultProps", { get() {
    return this._foldedDefaultProps;
  }, set(k) {
    this._foldedDefaultProps = r ? (function(N, ...O) {
      for (const w of O) ga(N, w, !0);
      return N;
    })({}, o.defaultProps, k) : k;
  } }), le.env.NODE_ENV !== "production" && (fg(d, m), x.warnTooManyClasses = /* @__PURE__ */ ((k, N) => {
    let O = {}, w = !1;
    return (j) => {
      !w && (O[j] = !0, Object.keys(O).length >= 200) && (console.warn(`Over 200 classes were generated for component ${k}${N ? ` with the id of "${N}"` : ""}.
Consider using the attrs method, together with a style object for frequently changed styles.
Example:
  const Component = styled.div.attrs(props => ({
    style: {
      background: props.background,
    },
  }))\`width: 100%;\`

  <Component />`), w = !0, O = {});
    };
  })(d, m)), Yc(x, () => `.${x.styledComponentId}`), l && Gc(x, e, { attrs: !0, componentStyle: !0, displayName: !0, foldedComponentIds: !0, shouldForwardProp: !0, styledComponentId: !0, target: !0 }), x;
}
var Qg = /* @__PURE__ */ new Set(["a", "abbr", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "blockquote", "body", "button", "br", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "menu", "meter", "nav", "object", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "slot", "small", "span", "strong", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "foreignObject", "g", "image", "line", "linearGradient", "marker", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "switch", "symbol", "text", "textPath", "tspan", "use"]);
function vl(e, t) {
  const n = [e[0]];
  for (let r = 0, o = t.length; r < o; r += 1) n.push(t[r], e[r + 1]);
  return n;
}
const xl = (e) => (Xc.add(e), e);
function eh(e, ...t) {
  if ($o(e) || Ln(e)) return xl(En(vl(La, [e, ...t])));
  const n = e;
  return t.length === 0 && n.length === 1 && typeof n[0] == "string" ? En(n) : xl(En(vl(n, t)));
}
function ba(e, t, n = Vn) {
  if (!t) throw Kr(1, t);
  const r = (o, ...l) => e(t, n, eh(o, ...l));
  return r.attrs = (o) => ba(e, t, Object.assign(Object.assign({}, n), { attrs: Array.prototype.concat(n.attrs, o).filter(Boolean) })), r.withConfig = (o) => ba(e, t, Object.assign(Object.assign({}, n), o)), r;
}
const ou = (e) => ba(Jg, e), ja = ou;
Qg.forEach((e) => {
  ja[e] = ou(e);
});
le.env.NODE_ENV !== "production" && typeof navigator < "u" && navigator.product === "ReactNative" && console.warn(`It looks like you've imported 'styled-components' on React Native.
Perhaps you're looking to import 'styled-components/native'?
Read more about this at https://styled-components.com/docs/basics#react-native`);
const oo = `__sc-${In}__`;
le.env.NODE_ENV !== "production" && le.env.NODE_ENV !== "test" && typeof window < "u" && (window[oo] || (window[oo] = 0), window[oo] === 1 && console.warn(`It looks like there are several instances of 'styled-components' initialized in this application. This may cause dynamic styles to not render properly, errors during the rehydration process, a missing theme prop, and makes your application bigger without good reason.

See https://styled-components.com/docs/faqs#why-am-i-getting-a-warning-about-several-instances-of-module-on-the-page for more info.`), window[oo] += 1);
const th = ja.ul`
  padding: 0;
  margin: 0;
  list-style-type: none;
  display: grid;
  column-gap: 24px;
  row-gap: 24px;
  grid-template-columns: repeat(3, 1fr);
  li {
    .card-img-top {
      border-radius: 0 !important;
    }
  }
  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    .card-event-details {
      flex-direction: column;
      .card-event-icons {
        width: 100%;
        &:nth-child(1) {
          margin-bottom: 24px;
        }
      }
    }
  }
`, nh = () => {
  const { feeds: e } = Al(Ea);
  return /* @__PURE__ */ Ge.jsx(th, { "data-testid": "grid-view-container", children: e == null ? void 0 : e.map((t) => /* @__PURE__ */ Ge.jsx("li", { children: /* @__PURE__ */ Ge.jsx(
    Gt,
    {
      type: "event",
      eventFormat: "inline",
      eventTime: `<span>
                ${ko(t.startDate, "COMPLETE")} <br /> ${Rc(
        t.startDate,
        t.endDate
      )}
              </span>`,
      eventLocation: t.location,
      clickable: !!t.alias,
      cardLink: `${t.alias}/?eventDate=${ko(
        t.startDate,
        "ISO"
      )}`,
      title: t.title,
      image: t.imageUrl,
      imageAltText: t.title,
      linkLabel: t.eventButtonText,
      linkUrl: t.eventButtonUrl
    }
  ) }, t.id)) });
}, iu = ({
  header: e,
  ctaButton: t,
  dataSource: n,
  maxItems: r,
  noFeedText: o = "No events to show."
}) => (Xt(() => {
  typeof window < "u" && Ll({
    packageName: "component-events",
    component: "CardsGridEvents",
    type: "NA",
    configuration: {
      header: e,
      ctaButton: t,
      dataSource: n,
      maxItems: r
    }
  });
}, []), // Calling the high order component that fetch the data
/* @__PURE__ */ Ge.jsx(Na, { header: e, ctaButton: t, dataSource: n, maxItems: r, noFeedText: o, children: /* @__PURE__ */ Ge.jsx(nh, {}) }));
iu.propTypes = Nc;
const rh = ja.ul`
  padding: 0;
  margin: 0;
  list-style-type: none;
  display: flex;
  flex-direction: column;
  row-gap: 24px;
  li {
    max-width: 100%;
    width: 100%;
  }
  .card {
    height: 235px;
    .card-img-top {
      width: 235px;
      height: auto;
      border-radius: 0 !important;
    }
    .card-event-icons {
      &:nth-child(1) {
        width: 58%;
      }
      &:nth-child(2) {
        width: 42%;
      }
    }
  }
  @media (max-width: 992px) {
    .card {
      height: 100%;
      .card-event-details {
        flex-direction: column;
        .card-event-icons {
          width: 100%;
          &:nth-child(1) {
            margin-bottom: 24px;
          }
        }
      }
      .card-img-top {
        height: auto;
        width: auto;
      }
    }
  }
`, oh = () => {
  const { feeds: e } = Al(Ea);
  return /* @__PURE__ */ Ge.jsx(rh, { "data-testid": "list-view-container", children: e == null ? void 0 : e.map((t) => /* @__PURE__ */ Ge.jsx("li", { children: /* @__PURE__ */ Ge.jsx(
    Gt,
    {
      type: "event",
      eventFormat: "inline",
      horizontal: !0,
      eventTime: `<span>
                ${ko(t.startDate, "COMPLETE")} <br /> ${Rc(
        t.startDate,
        t.endDate
      )}
              </span>`,
      eventLocation: t.location,
      clickable: !!t.alias,
      cardLink: `${t.alias}/?eventDate=${ko(
        t.startDate,
        "ISO"
      )}`,
      title: t.title,
      image: t.imageUrl,
      imageAltText: t.title,
      linkLabel: t.eventButtonText,
      linkUrl: t.eventButtonUrl
    }
  ) }, t.id)) });
}, au = ({
  header: e,
  ctaButton: t,
  dataSource: n,
  maxItems: r,
  noFeedText: o = "No events to show."
}) => (Xt(() => {
  typeof window < "u" && Ll({
    packageName: "component-events",
    component: "CardsListEvents",
    type: "NA",
    configuration: {
      header: e,
      ctaButton: t,
      dataSource: n,
      maxItems: r
    }
  });
}, []), // Calling the high order component that fetch the data
/* @__PURE__ */ Ge.jsx(Na, { header: e, ctaButton: t, dataSource: n, maxItems: r, noFeedText: o, children: /* @__PURE__ */ Ge.jsx(oh, {}) }));
au.propTypes = Nc;
const su = (e, t, n) => {
  cu(n).render(ae.createElement(e, t));
}, sh = ({ targetSelector: e, props: t }) => {
  su(iu, t, document.querySelector(e));
}, lh = ({ targetSelector: e, props: t }) => {
  su(au, t, document.querySelector(e));
};
export {
  iu as CardsGridEvents,
  au as CardsListEvents,
  sh as initCardsGridEventsComponent,
  lh as initCardsListEventsComponent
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
