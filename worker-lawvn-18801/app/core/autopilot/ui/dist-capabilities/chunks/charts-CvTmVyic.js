var _m = Object.defineProperty;
var Mm = (e, t, r) => t in e ? _m(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var oa = (e, t, r) => Mm(e, typeof t != "symbol" ? t + "" : t, r);
import { r as h, a as ne, W as g3, X as Tm, Y as Dm, Z as $m, j as N } from "./capabilities-Bzo_5_2m.js";
import { f as Ni } from "./format-fvDJybve.js";
var Nm = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"];
function $s(e) {
  if (typeof e != "string")
    return !1;
  var t = Nm;
  return t.includes(e);
}
var Rm = [
  "aria-activedescendant",
  "aria-atomic",
  "aria-autocomplete",
  "aria-busy",
  "aria-checked",
  "aria-colcount",
  "aria-colindex",
  "aria-colspan",
  "aria-controls",
  "aria-current",
  "aria-describedby",
  "aria-details",
  "aria-disabled",
  "aria-errormessage",
  "aria-expanded",
  "aria-flowto",
  "aria-haspopup",
  "aria-hidden",
  "aria-invalid",
  "aria-keyshortcuts",
  "aria-label",
  "aria-labelledby",
  "aria-level",
  "aria-live",
  "aria-modal",
  "aria-multiline",
  "aria-multiselectable",
  "aria-orientation",
  "aria-owns",
  "aria-placeholder",
  "aria-posinset",
  "aria-pressed",
  "aria-readonly",
  "aria-relevant",
  "aria-required",
  "aria-roledescription",
  "aria-rowcount",
  "aria-rowindex",
  "aria-rowspan",
  "aria-selected",
  "aria-setsize",
  "aria-sort",
  "aria-valuemax",
  "aria-valuemin",
  "aria-valuenow",
  "aria-valuetext",
  "className",
  "color",
  "height",
  "id",
  "lang",
  "max",
  "media",
  "method",
  "min",
  "name",
  "style",
  /*
   * removed 'type' SVGElementPropKey because we do not currently use any SVG elements
   * that can use it, and it conflicts with the recharts prop 'type'
   * https://github.com/recharts/recharts/pull/3327
   * https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/type
   */
  // 'type',
  "target",
  "width",
  "role",
  "tabIndex",
  "accentHeight",
  "accumulate",
  "additive",
  "alignmentBaseline",
  "allowReorder",
  "alphabetic",
  "amplitude",
  "arabicForm",
  "ascent",
  "attributeName",
  "attributeType",
  "autoReverse",
  "azimuth",
  "baseFrequency",
  "baselineShift",
  "baseProfile",
  "bbox",
  "begin",
  "bias",
  "by",
  "calcMode",
  "capHeight",
  "clip",
  "clipPath",
  "clipPathUnits",
  "clipRule",
  "colorInterpolation",
  "colorInterpolationFilters",
  "colorProfile",
  "colorRendering",
  "contentScriptType",
  "contentStyleType",
  "cursor",
  "cx",
  "cy",
  "d",
  "decelerate",
  "descent",
  "diffuseConstant",
  "direction",
  "display",
  "divisor",
  "dominantBaseline",
  "dur",
  "dx",
  "dy",
  "edgeMode",
  "elevation",
  "enableBackground",
  "end",
  "exponent",
  "externalResourcesRequired",
  "fill",
  "fillOpacity",
  "fillRule",
  "filter",
  "filterRes",
  "filterUnits",
  "floodColor",
  "floodOpacity",
  "focusable",
  "fontFamily",
  "fontSize",
  "fontSizeAdjust",
  "fontStretch",
  "fontStyle",
  "fontVariant",
  "fontWeight",
  "format",
  "from",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyphName",
  "glyphOrientationHorizontal",
  "glyphOrientationVertical",
  "glyphRef",
  "gradientTransform",
  "gradientUnits",
  "hanging",
  "horizAdvX",
  "horizOriginX",
  "href",
  "ideographic",
  "imageRendering",
  "in2",
  "in",
  "intercept",
  "k1",
  "k2",
  "k3",
  "k4",
  "k",
  "kernelMatrix",
  "kernelUnitLength",
  "kerning",
  "keyPoints",
  "keySplines",
  "keyTimes",
  "lengthAdjust",
  "letterSpacing",
  "lightingColor",
  "limitingConeAngle",
  "local",
  "markerEnd",
  "markerHeight",
  "markerMid",
  "markerStart",
  "markerUnits",
  "markerWidth",
  "mask",
  "maskContentUnits",
  "maskUnits",
  "mathematical",
  "mode",
  "numOctaves",
  "offset",
  "opacity",
  "operator",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "overlinePosition",
  "overlineThickness",
  "paintOrder",
  "panose1",
  "pathLength",
  "patternContentUnits",
  "patternTransform",
  "patternUnits",
  "pointerEvents",
  "pointsAtX",
  "pointsAtY",
  "pointsAtZ",
  "preserveAlpha",
  "preserveAspectRatio",
  "primitiveUnits",
  "r",
  "radius",
  "refX",
  "refY",
  "renderingIntent",
  "repeatCount",
  "repeatDur",
  "requiredExtensions",
  "requiredFeatures",
  "restart",
  "result",
  "rotate",
  "rx",
  "ry",
  "seed",
  "shapeRendering",
  "slope",
  "spacing",
  "specularConstant",
  "specularExponent",
  "speed",
  "spreadMethod",
  "startOffset",
  "stdDeviation",
  "stemh",
  "stemv",
  "stitchTiles",
  "stopColor",
  "stopOpacity",
  "strikethroughPosition",
  "strikethroughThickness",
  "string",
  "stroke",
  "strokeDasharray",
  "strokeDashoffset",
  "strokeLinecap",
  "strokeLinejoin",
  "strokeMiterlimit",
  "strokeOpacity",
  "strokeWidth",
  "surfaceScale",
  "systemLanguage",
  "tableValues",
  "targetX",
  "targetY",
  "textAnchor",
  "textDecoration",
  "textLength",
  "textRendering",
  "to",
  "transform",
  "u1",
  "u2",
  "underlinePosition",
  "underlineThickness",
  "unicode",
  "unicodeBidi",
  "unicodeRange",
  "unitsPerEm",
  "vAlphabetic",
  "values",
  "vectorEffect",
  "version",
  "vertAdvY",
  "vertOriginX",
  "vertOriginY",
  "vHanging",
  "vIdeographic",
  "viewTarget",
  "visibility",
  "vMathematical",
  "widths",
  "wordSpacing",
  "writingMode",
  "x1",
  "x2",
  "x",
  "xChannelSelector",
  "xHeight",
  "xlinkActuate",
  "xlinkArcrole",
  "xlinkHref",
  "xlinkRole",
  "xlinkShow",
  "xlinkTitle",
  "xlinkType",
  "xmlBase",
  "xmlLang",
  "xmlns",
  "xmlnsXlink",
  "xmlSpace",
  "y1",
  "y2",
  "y",
  "yChannelSelector",
  "z",
  "zoomAndPan",
  "ref",
  "key",
  "angle"
], Lm = new Set(Rm);
function b3(e) {
  return typeof e != "string" ? !1 : Lm.has(e);
}
function x3(e) {
  return typeof e == "string" && e.startsWith("data-");
}
function Qe(e) {
  if (typeof e != "object" || e === null)
    return {};
  var t = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && (b3(r) || x3(r)) && (t[r] = e[r]);
  return t;
}
function Gr(e) {
  if (e == null)
    return null;
  if (/* @__PURE__ */ h.isValidElement(e) && typeof e.props == "object" && e.props !== null) {
    var t = e.props;
    return Qe(t);
  }
  return typeof e == "object" && !Array.isArray(e) ? Qe(e) : null;
}
function lt(e) {
  var t = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && (b3(r) || x3(r) || $s(r)) && (t[r] = e[r]);
  return t;
}
function zm(e) {
  return e == null ? null : /* @__PURE__ */ h.isValidElement(e) ? lt(e.props) : typeof e == "object" && !Array.isArray(e) ? lt(e) : null;
}
var Bm = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];
function Iu() {
  return Iu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Iu.apply(null, arguments);
}
function Wm(e, t) {
  if (e == null) return {};
  var r, n, i = Fm(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function Fm(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var w3 = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = e.children, n = e.width, i = e.height, a = e.viewBox, o = e.className, l = e.style, u = e.title, s = e.desc, c = Wm(e, Bm), f = a || {
    width: n,
    height: i,
    x: 0,
    y: 0
  }, d = ne("recharts-surface", o);
  return /* @__PURE__ */ h.createElement("svg", Iu({}, lt(c), {
    className: d,
    width: n,
    height: i,
    style: l,
    viewBox: "".concat(f.x, " ").concat(f.y, " ").concat(f.width, " ").concat(f.height),
    ref: t
  }), /* @__PURE__ */ h.createElement("title", null, u), /* @__PURE__ */ h.createElement("desc", null, s), r);
}), Km = ["children", "className"];
function ku() {
  return ku = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ku.apply(null, arguments);
}
function Um(e, t) {
  if (e == null) return {};
  var r, n, i = Hm(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function Hm(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var be = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = e.children, n = e.className, i = Um(e, Km), a = ne("recharts-layer", n);
  return /* @__PURE__ */ h.createElement("g", ku({
    className: a
  }, lt(i), {
    ref: t
  }), r);
});
function Cu(e) {
  return e === "__proto__";
}
const Gm = /\.|(\[(?:[^[\]]*|(["'])(?:(?!\2)[^\\]|\\.)*?\2)\])/;
function A3(e) {
  switch (typeof e) {
    case "number":
    case "symbol":
      return !1;
    case "string":
      return e === "" || e.startsWith(".") || e.endsWith(".") ? !1 : Gm.test(e);
    default:
      return !1;
  }
}
function Lo(e) {
  var t;
  return typeof e == "string" || typeof e == "symbol" ? e : Object.is((t = e == null ? void 0 : e.valueOf) == null ? void 0 : t.call(e), -0) ? "-0" : String(e);
}
function Ns(e) {
  return typeof e == "symbol" || e instanceof Symbol;
}
function Vm(e) {
  return e == null ? "" : P3(e);
}
function P3(e) {
  if (typeof e == "string") return e;
  if (Array.isArray(e)) return e.map(P3).join(",");
  if (Ns(e)) return e.toString();
  const t = e + "";
  return t === "0" && Object.is(Number(e), -0) ? "-0" : t;
}
function Rs(e) {
  if (Array.isArray(e)) return e.map(Lo);
  if (typeof e == "symbol") return [e];
  e = Vm(e);
  const t = [], r = e.length;
  if (r === 0) return t;
  let n = 0, i = "", a = "", o = !1, l = !1;
  const u = /^-?\d+(?:\.\d+)?$/;
  for (e.charCodeAt(0) === 46 && t.push(""); n < r; ) {
    const s = e[n];
    if (a) s === "\\" && n + 1 < r ? (n++, i += e[n]) : s === a ? a = "" : i += s;
    else if (o) if (s === '"' || s === "'")
      a = s, l = !0;
    else if (s === "]") {
      if (o = !1, !l && i.includes(".") && !u.test(i)) {
        const c = i.split(".");
        for (let f = 0; f < c.length; f++) c[f] !== "" && t.push(c[f]);
      } else t.push(i);
      i = "";
    } else i += s;
    else if (s === "[")
      o = !0, l = !1, i && (t.push(i), i = "");
    else if (s === ".") {
      i && (t.push(i), i = "");
      const c = e[n + 1];
      (c === void 0 || c === ".") && t.push("");
    } else i += s;
    n++;
  }
  return i && t.push(i), t;
}
function Wt(e, t, r) {
  if (e == null) return r;
  switch (typeof t) {
    case "string": {
      if (Cu(t)) return r;
      const n = e[t];
      return n === void 0 ? A3(t) && !Object.hasOwn(e, t) ? Wt(e, Rs(t), r) : r : n;
    }
    case "number":
    case "symbol": {
      typeof t == "number" && (t = Lo(t));
      const n = e[t];
      return n === void 0 ? r : n;
    }
    default: {
      if (Array.isArray(t)) return Ym(e, t, r);
      if (Object.is(t == null ? void 0 : t.valueOf(), -0) ? t = "-0" : t = String(t), Cu(t)) return r;
      const n = e[t];
      return n === void 0 ? r : n;
    }
  }
}
function Ym(e, t, r) {
  if (t.length === 0) return r;
  let n = e;
  for (let i = 0; i < t.length; i++) {
    if (n == null || Cu(t[i])) return r;
    n = n[t[i]];
  }
  return n === void 0 ? r : n;
}
var qm = 4;
function Jt(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : qm, r = 10 ** t, n = Math.round(e * r) / r;
  return Object.is(n, -0) ? 0 : n;
}
function Fe(e) {
  for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++)
    r[n - 1] = arguments[n];
  return e.reduce((i, a, o) => {
    var l = r[o - 1];
    return typeof l == "string" ? i + l + a : l !== void 0 ? i + Jt(l) + a : i + a;
  }, "");
}
var Ne = (e) => e === 0 ? 0 : e > 0 ? 1 : -1, Et = (e) => typeof e == "number" && e != +e, Vr = (e) => typeof e == "string" && e.length > 1 && e.indexOf("%") === e.length - 1, R = (e) => (typeof e == "number" || e instanceof Number) && !Et(e), Ft = (e) => R(e) || typeof e == "string", Xm = 0, wi = (e) => {
  var t = ++Xm;
  return "".concat(e || "").concat(t);
}, Ve = function(t, r) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
  if (!R(t) && typeof t != "string")
    return n;
  var a;
  if (Vr(t)) {
    if (r == null)
      return n;
    var o = t.indexOf("%");
    a = r * parseFloat(t.slice(0, o)) / 100;
  } else
    a = +t;
  return Et(a) && (a = n), i && r != null && a > r && (a = r), a;
}, O3 = (e) => {
  if (!Array.isArray(e))
    return !1;
  for (var t = e.length, r = {}, n = 0; n < t; n++)
    if (!r[String(e[n])])
      r[String(e[n])] = !0;
    else
      return !0;
  return !1;
};
function se(e, t, r) {
  return R(e) && R(t) ? Jt(e + r * (t - e)) : t;
}
function S3(e, t, r) {
  if (!(!e || !e.length))
    return e.find((n) => n && (typeof t == "function" ? t(n) : Wt(n, t)) === r);
}
var ve = (e) => e === null || typeof e > "u", Ls = (e) => ve(e) ? e : "".concat(e.charAt(0).toUpperCase()).concat(e.slice(1));
function Xe(e) {
  return e != null;
}
function Pr() {
}
function zs(e) {
  if (e)
    return {
      x: e.x,
      y: e.y,
      upperWidth: "upperWidth" in e ? e.upperWidth : e.width,
      lowerWidth: "lowerWidth" in e ? e.lowerWidth : e.width,
      width: e.width,
      height: e.height
    };
}
function q1(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function _t(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? q1(Object(r), !0).forEach(function(n) {
      Zm(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : q1(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Zm(e, t, r) {
  return (t = Qm(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Qm(e) {
  var t = Jm(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Jm(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ey = (e) => {
  var t = e.viewBox, r = e.position, n = e.offset, i = n === void 0 ? 0 : n, a = e.parentViewBox, o = zs(t), l = o.x, u = o.y, s = o.height, c = o.upperWidth, f = o.lowerWidth, d = l, v = l + (c - f) / 2, p = (d + v) / 2, y = (c + f) / 2, m = d + c / 2, g = s >= 0 ? 1 : -1, x = g * i, A = g > 0 ? "end" : "start", b = g > 0 ? "start" : "end", P = c >= 0 ? 1 : -1, w = P * i, O = P > 0 ? "end" : "start", E = P > 0 ? "start" : "end", I = a;
  if (r === "top") {
    var _ = {
      x: d + c / 2,
      y: u - x,
      horizontalAnchor: "middle",
      verticalAnchor: A
    };
    return I && (_.height = Math.max(u - I.y, 0), _.width = c), _;
  }
  if (r === "bottom") {
    var k = {
      x: v + f / 2,
      y: u + s + x,
      horizontalAnchor: "middle",
      verticalAnchor: b
    };
    return I && (k.height = Math.max(I.y + I.height - (u + s), 0), k.width = f), k;
  }
  if (r === "left") {
    var C = {
      x: p - w,
      y: u + s / 2,
      horizontalAnchor: O,
      verticalAnchor: "middle"
    };
    return I && (C.width = Math.max(C.x - I.x, 0), C.height = s), C;
  }
  if (r === "right") {
    var $ = {
      x: p + y + w,
      y: u + s / 2,
      horizontalAnchor: E,
      verticalAnchor: "middle"
    };
    return I && ($.width = Math.max(I.x + I.width - $.x, 0), $.height = s), $;
  }
  var M = I ? {
    width: y,
    height: s
  } : {};
  return r === "insideLeft" ? _t({
    x: p + w,
    y: u + s / 2,
    horizontalAnchor: E,
    verticalAnchor: "middle"
  }, M) : r === "insideRight" ? _t({
    x: p + y - w,
    y: u + s / 2,
    horizontalAnchor: O,
    verticalAnchor: "middle"
  }, M) : r === "insideTop" ? _t({
    x: d + c / 2,
    y: u + x,
    horizontalAnchor: "middle",
    verticalAnchor: b
  }, M) : r === "insideBottom" ? _t({
    x: v + f / 2,
    y: u + s - x,
    horizontalAnchor: "middle",
    verticalAnchor: A
  }, M) : r === "insideTopLeft" ? _t({
    x: d + w,
    y: u + x,
    horizontalAnchor: E,
    verticalAnchor: b
  }, M) : r === "insideTopRight" ? _t({
    x: d + c - w,
    y: u + x,
    horizontalAnchor: O,
    verticalAnchor: b
  }, M) : r === "insideBottomLeft" ? _t({
    x: v + w,
    y: u + s - x,
    horizontalAnchor: E,
    verticalAnchor: A
  }, M) : r === "insideBottomRight" ? _t({
    x: v + f - w,
    y: u + s - x,
    horizontalAnchor: O,
    verticalAnchor: A
  }, M) : r && typeof r == "object" && (R(r.x) || Vr(r.x)) && (R(r.y) || Vr(r.y)) ? _t({
    x: l + Ve(r.x, y),
    y: u + Ve(r.y, s),
    horizontalAnchor: "end",
    verticalAnchor: "end"
  }, M) : _t({
    x: m,
    y: u + s / 2,
    horizontalAnchor: "middle",
    verticalAnchor: "middle"
  }, M);
}, ty = ["top", "left", "right", "bottom"];
function ry(e) {
  return e == null ? !1 : typeof e == "object" ? !0 : ty.includes(e);
}
var ny = /* @__PURE__ */ h.createContext(null);
function Ae(e) {
  return function() {
    return e;
  };
}
const ju = Math.PI, _u = 2 * ju, $r = 1e-6, iy = _u - $r;
function E3(e) {
  this._ += e[0];
  for (let t = 1, r = e.length; t < r; ++t)
    this._ += arguments[t] + e[t];
}
function ay(e) {
  let t = Math.floor(e);
  if (!(t >= 0)) throw new Error(`invalid digits: ${e}`);
  if (t > 15) return E3;
  const r = 10 ** t;
  return function(n) {
    this._ += n[0];
    for (let i = 1, a = n.length; i < a; ++i)
      this._ += Math.round(arguments[i] * r) / r + n[i];
  };
}
class oy {
  constructor(t) {
    this._x0 = this._y0 = // start of current subpath
    this._x1 = this._y1 = null, this._ = "", this._append = t == null ? E3 : ay(t);
  }
  moveTo(t, r) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}`;
  }
  closePath() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
  }
  lineTo(t, r) {
    this._append`L${this._x1 = +t},${this._y1 = +r}`;
  }
  quadraticCurveTo(t, r, n, i) {
    this._append`Q${+t},${+r},${this._x1 = +n},${this._y1 = +i}`;
  }
  bezierCurveTo(t, r, n, i, a, o) {
    this._append`C${+t},${+r},${+n},${+i},${this._x1 = +a},${this._y1 = +o}`;
  }
  arcTo(t, r, n, i, a) {
    if (t = +t, r = +r, n = +n, i = +i, a = +a, a < 0) throw new Error(`negative radius: ${a}`);
    let o = this._x1, l = this._y1, u = n - t, s = i - r, c = o - t, f = l - r, d = c * c + f * f;
    if (this._x1 === null)
      this._append`M${this._x1 = t},${this._y1 = r}`;
    else if (d > $r) if (!(Math.abs(f * u - s * c) > $r) || !a)
      this._append`L${this._x1 = t},${this._y1 = r}`;
    else {
      let v = n - o, p = i - l, y = u * u + s * s, m = v * v + p * p, g = Math.sqrt(y), x = Math.sqrt(d), A = a * Math.tan((ju - Math.acos((y + d - m) / (2 * g * x))) / 2), b = A / x, P = A / g;
      Math.abs(b - 1) > $r && this._append`L${t + b * c},${r + b * f}`, this._append`A${a},${a},0,0,${+(f * v > c * p)},${this._x1 = t + P * u},${this._y1 = r + P * s}`;
    }
  }
  arc(t, r, n, i, a, o) {
    if (t = +t, r = +r, n = +n, o = !!o, n < 0) throw new Error(`negative radius: ${n}`);
    let l = n * Math.cos(i), u = n * Math.sin(i), s = t + l, c = r + u, f = 1 ^ o, d = o ? i - a : a - i;
    this._x1 === null ? this._append`M${s},${c}` : (Math.abs(this._x1 - s) > $r || Math.abs(this._y1 - c) > $r) && this._append`L${s},${c}`, n && (d < 0 && (d = d % _u + _u), d > iy ? this._append`A${n},${n},0,1,${f},${t - l},${r - u}A${n},${n},0,1,${f},${this._x1 = s},${this._y1 = c}` : d > $r && this._append`A${n},${n},0,${+(d >= ju)},${f},${this._x1 = t + n * Math.cos(a)},${this._y1 = r + n * Math.sin(a)}`);
  }
  rect(t, r, n, i) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}h${n = +n}v${+i}h${-n}Z`;
  }
  toString() {
    return this._;
  }
}
function I3(e) {
  let t = 3;
  return e.digits = function(r) {
    if (!arguments.length) return t;
    if (r == null)
      t = null;
    else {
      const n = Math.floor(r);
      if (!(n >= 0)) throw new RangeError(`invalid digits: ${r}`);
      t = n;
    }
    return e;
  }, () => new oy(t);
}
function Bs(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function k3(e) {
  this._context = e;
}
k3.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      default:
        this._context.lineTo(e, t);
        break;
    }
  }
};
function zo(e) {
  return new k3(e);
}
function C3(e) {
  return e[0];
}
function j3(e) {
  return e[1];
}
function _3(e, t) {
  var r = Ae(!0), n = null, i = zo, a = null, o = I3(l);
  e = typeof e == "function" ? e : e === void 0 ? C3 : Ae(e), t = typeof t == "function" ? t : t === void 0 ? j3 : Ae(t);
  function l(u) {
    var s, c = (u = Bs(u)).length, f, d = !1, v;
    for (n == null && (a = i(v = o())), s = 0; s <= c; ++s)
      !(s < c && r(f = u[s], s, u)) === d && ((d = !d) ? a.lineStart() : a.lineEnd()), d && a.point(+e(f, s, u), +t(f, s, u));
    if (v) return a = null, v + "" || null;
  }
  return l.x = function(u) {
    return arguments.length ? (e = typeof u == "function" ? u : Ae(+u), l) : e;
  }, l.y = function(u) {
    return arguments.length ? (t = typeof u == "function" ? u : Ae(+u), l) : t;
  }, l.defined = function(u) {
    return arguments.length ? (r = typeof u == "function" ? u : Ae(!!u), l) : r;
  }, l.curve = function(u) {
    return arguments.length ? (i = u, n != null && (a = i(n)), l) : i;
  }, l.context = function(u) {
    return arguments.length ? (u == null ? n = a = null : a = i(n = u), l) : n;
  }, l;
}
function la(e, t, r) {
  var n = null, i = Ae(!0), a = null, o = zo, l = null, u = I3(s);
  e = typeof e == "function" ? e : e === void 0 ? C3 : Ae(+e), t = typeof t == "function" ? t : Ae(t === void 0 ? 0 : +t), r = typeof r == "function" ? r : r === void 0 ? j3 : Ae(+r);
  function s(f) {
    var d, v, p, y = (f = Bs(f)).length, m, g = !1, x, A = new Array(y), b = new Array(y);
    for (a == null && (l = o(x = u())), d = 0; d <= y; ++d) {
      if (!(d < y && i(m = f[d], d, f)) === g)
        if (g = !g)
          v = d, l.areaStart(), l.lineStart();
        else {
          for (l.lineEnd(), l.lineStart(), p = d - 1; p >= v; --p)
            l.point(A[p], b[p]);
          l.lineEnd(), l.areaEnd();
        }
      g && (A[d] = +e(m, d, f), b[d] = +t(m, d, f), l.point(n ? +n(m, d, f) : A[d], r ? +r(m, d, f) : b[d]));
    }
    if (x) return l = null, x + "" || null;
  }
  function c() {
    return _3().defined(i).curve(o).context(a);
  }
  return s.x = function(f) {
    return arguments.length ? (e = typeof f == "function" ? f : Ae(+f), n = null, s) : e;
  }, s.x0 = function(f) {
    return arguments.length ? (e = typeof f == "function" ? f : Ae(+f), s) : e;
  }, s.x1 = function(f) {
    return arguments.length ? (n = f == null ? null : typeof f == "function" ? f : Ae(+f), s) : n;
  }, s.y = function(f) {
    return arguments.length ? (t = typeof f == "function" ? f : Ae(+f), r = null, s) : t;
  }, s.y0 = function(f) {
    return arguments.length ? (t = typeof f == "function" ? f : Ae(+f), s) : t;
  }, s.y1 = function(f) {
    return arguments.length ? (r = f == null ? null : typeof f == "function" ? f : Ae(+f), s) : r;
  }, s.lineX0 = s.lineY0 = function() {
    return c().x(e).y(t);
  }, s.lineY1 = function() {
    return c().x(e).y(r);
  }, s.lineX1 = function() {
    return c().x(n).y(t);
  }, s.defined = function(f) {
    return arguments.length ? (i = typeof f == "function" ? f : Ae(!!f), s) : i;
  }, s.curve = function(f) {
    return arguments.length ? (o = f, a != null && (l = o(a)), s) : o;
  }, s.context = function(f) {
    return arguments.length ? (f == null ? a = l = null : l = o(a = f), s) : a;
  }, s;
}
class M3 {
  constructor(t, r) {
    this._context = t, this._x = r;
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }
  point(t, r) {
    switch (t = +t, r = +r, this._point) {
      case 0: {
        this._point = 1, this._line ? this._context.lineTo(t, r) : this._context.moveTo(t, r);
        break;
      }
      case 1:
        this._point = 2;
      default: {
        this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + t) / 2, this._y0, this._x0, r, t, r) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + r) / 2, t, this._y0, t, r);
        break;
      }
    }
    this._x0 = t, this._y0 = r;
  }
}
function ly(e) {
  return new M3(e, !0);
}
function uy(e) {
  return new M3(e, !1);
}
function Da() {
}
function $a(e, t, r) {
  e._context.bezierCurveTo(
    (2 * e._x0 + e._x1) / 3,
    (2 * e._y0 + e._y1) / 3,
    (e._x0 + 2 * e._x1) / 3,
    (e._y0 + 2 * e._y1) / 3,
    (e._x0 + 4 * e._x1 + t) / 6,
    (e._y0 + 4 * e._y1 + r) / 6
  );
}
function T3(e) {
  this._context = e;
}
T3.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 3:
        $a(this, this._x1, this._y1);
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
      default:
        $a(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function sy(e) {
  return new T3(e);
}
function D3(e) {
  this._context = e;
}
D3.prototype = {
  areaStart: Da,
  areaEnd: Da,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x2, this._y2), this._context.closePath();
        break;
      }
      case 2: {
        this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
        break;
      }
    }
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._x2 = e, this._y2 = t;
        break;
      case 1:
        this._point = 2, this._x3 = e, this._y3 = t;
        break;
      case 2:
        this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
        break;
      default:
        $a(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function cy(e) {
  return new D3(e);
}
function $3(e) {
  this._context = e;
}
$3.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var r = (this._x0 + 4 * this._x1 + e) / 6, n = (this._y0 + 4 * this._y1 + t) / 6;
        this._line ? this._context.lineTo(r, n) : this._context.moveTo(r, n);
        break;
      case 3:
        this._point = 4;
      default:
        $a(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function fy(e) {
  return new $3(e);
}
function N3(e) {
  this._context = e;
}
N3.prototype = {
  areaStart: Da,
  areaEnd: Da,
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    this._point && this._context.closePath();
  },
  point: function(e, t) {
    e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t));
  }
};
function dy(e) {
  return new N3(e);
}
function X1(e) {
  return e < 0 ? -1 : 1;
}
function Z1(e, t, r) {
  var n = e._x1 - e._x0, i = t - e._x1, a = (e._y1 - e._y0) / (n || i < 0 && -0), o = (r - e._y1) / (i || n < 0 && -0), l = (a * i + o * n) / (n + i);
  return (X1(a) + X1(o)) * Math.min(Math.abs(a), Math.abs(o), 0.5 * Math.abs(l)) || 0;
}
function Q1(e, t) {
  var r = e._x1 - e._x0;
  return r ? (3 * (e._y1 - e._y0) / r - t) / 2 : t;
}
function Yl(e, t, r) {
  var n = e._x0, i = e._y0, a = e._x1, o = e._y1, l = (a - n) / 3;
  e._context.bezierCurveTo(n + l, i + l * t, a - l, o - l * r, a, o);
}
function Na(e) {
  this._context = e;
}
Na.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        Yl(this, this._t0, Q1(this, this._t0));
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    var r = NaN;
    if (e = +e, t = +t, !(e === this._x1 && t === this._y1)) {
      switch (this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3, Yl(this, Q1(this, r = Z1(this, e, t)), r);
          break;
        default:
          Yl(this, this._t0, r = Z1(this, e, t));
          break;
      }
      this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = r;
    }
  }
};
function R3(e) {
  this._context = new L3(e);
}
(R3.prototype = Object.create(Na.prototype)).point = function(e, t) {
  Na.prototype.point.call(this, t, e);
};
function L3(e) {
  this._context = e;
}
L3.prototype = {
  moveTo: function(e, t) {
    this._context.moveTo(t, e);
  },
  closePath: function() {
    this._context.closePath();
  },
  lineTo: function(e, t) {
    this._context.lineTo(t, e);
  },
  bezierCurveTo: function(e, t, r, n, i, a) {
    this._context.bezierCurveTo(t, e, n, r, a, i);
  }
};
function vy(e) {
  return new Na(e);
}
function hy(e) {
  return new R3(e);
}
function z3(e) {
  this._context = e;
}
z3.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = [], this._y = [];
  },
  lineEnd: function() {
    var e = this._x, t = this._y, r = e.length;
    if (r)
      if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), r === 2)
        this._context.lineTo(e[1], t[1]);
      else
        for (var n = J1(e), i = J1(t), a = 0, o = 1; o < r; ++a, ++o)
          this._context.bezierCurveTo(n[0][a], i[0][a], n[1][a], i[1][a], e[o], t[o]);
    (this._line || this._line !== 0 && r === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
  },
  point: function(e, t) {
    this._x.push(+e), this._y.push(+t);
  }
};
function J1(e) {
  var t, r = e.length - 1, n, i = new Array(r), a = new Array(r), o = new Array(r);
  for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < r - 1; ++t) i[t] = 1, a[t] = 4, o[t] = 4 * e[t] + 2 * e[t + 1];
  for (i[r - 1] = 2, a[r - 1] = 7, o[r - 1] = 8 * e[r - 1] + e[r], t = 1; t < r; ++t) n = i[t] / a[t - 1], a[t] -= n, o[t] -= n * o[t - 1];
  for (i[r - 1] = o[r - 1] / a[r - 1], t = r - 2; t >= 0; --t) i[t] = (o[t] - i[t + 1]) / a[t];
  for (a[r - 1] = (e[r] + i[r - 1]) / 2, t = 0; t < r - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1];
  return [i, a];
}
function py(e) {
  return new z3(e);
}
function Bo(e, t) {
  this._context = e, this._t = t;
}
Bo.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = this._y = NaN, this._point = 0;
  },
  lineEnd: function() {
    0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      default: {
        if (this._t <= 0)
          this._context.lineTo(this._x, t), this._context.lineTo(e, t);
        else {
          var r = this._x * (1 - this._t) + e * this._t;
          this._context.lineTo(r, this._y), this._context.lineTo(r, t);
        }
        break;
      }
    }
    this._x = e, this._y = t;
  }
};
function my(e) {
  return new Bo(e, 0.5);
}
function yy(e) {
  return new Bo(e, 0);
}
function gy(e) {
  return new Bo(e, 1);
}
function Yr(e, t) {
  if ((o = e.length) > 1)
    for (var r = 1, n, i, a = e[t[0]], o, l = a.length; r < o; ++r)
      for (i = a, a = e[t[r]], n = 0; n < l; ++n)
        a[n][1] += a[n][0] = isNaN(i[n][1]) ? i[n][0] : i[n][1];
}
function Mu(e) {
  for (var t = e.length, r = new Array(t); --t >= 0; ) r[t] = t;
  return r;
}
function by(e, t) {
  return e[t];
}
function xy(e) {
  const t = [];
  return t.key = e, t;
}
function wy() {
  var e = Ae([]), t = Mu, r = Yr, n = by;
  function i(a) {
    var o = Array.from(e.apply(this, arguments), xy), l, u = o.length, s = -1, c;
    for (const f of a)
      for (l = 0, ++s; l < u; ++l)
        (o[l][s] = [0, +n(f, o[l].key, s, a)]).data = f;
    for (l = 0, c = Bs(t(o)); l < u; ++l)
      o[c[l]].index = l;
    return r(o, c), o;
  }
  return i.keys = function(a) {
    return arguments.length ? (e = typeof a == "function" ? a : Ae(Array.from(a)), i) : e;
  }, i.value = function(a) {
    return arguments.length ? (n = typeof a == "function" ? a : Ae(+a), i) : n;
  }, i.order = function(a) {
    return arguments.length ? (t = a == null ? Mu : typeof a == "function" ? a : Ae(Array.from(a)), i) : t;
  }, i.offset = function(a) {
    return arguments.length ? (r = a ?? Yr, i) : r;
  }, i;
}
function Ay(e, t) {
  if ((n = e.length) > 0) {
    for (var r, n, i = 0, a = e[0].length, o; i < a; ++i) {
      for (o = r = 0; r < n; ++r) o += e[r][i][1] || 0;
      if (o) for (r = 0; r < n; ++r) e[r][i][1] /= o;
    }
    Yr(e, t);
  }
}
function Py(e, t) {
  if ((i = e.length) > 0) {
    for (var r = 0, n = e[t[0]], i, a = n.length; r < a; ++r) {
      for (var o = 0, l = 0; o < i; ++o) l += e[o][r][1] || 0;
      n[r][1] += n[r][0] = -l / 2;
    }
    Yr(e, t);
  }
}
function Oy(e, t) {
  if (!(!((o = e.length) > 0) || !((a = (i = e[t[0]]).length) > 0))) {
    for (var r = 0, n = 1, i, a, o; n < a; ++n) {
      for (var l = 0, u = 0, s = 0; l < o; ++l) {
        for (var c = e[t[l]], f = c[n][1] || 0, d = c[n - 1][1] || 0, v = (f - d) / 2, p = 0; p < l; ++p) {
          var y = e[t[p]], m = y[n][1] || 0, g = y[n - 1][1] || 0;
          v += m - g;
        }
        u += f, s += v * f;
      }
      i[n - 1][1] += i[n - 1][0] = r, u && (r -= s / u);
    }
    i[n - 1][1] += i[n - 1][0] = r, Yr(e, t);
  }
}
var B3 = (e) => "radius" in e && "startAngle" in e && "endAngle" in e, Ws = (e, t) => {
  if (!e || typeof e == "function" || typeof e == "boolean")
    return null;
  var r = e;
  if (/* @__PURE__ */ h.isValidElement(e) && (r = e.props), typeof r != "object" && typeof r != "function")
    return null;
  var n = {};
  return Object.keys(r).forEach((i) => {
    $s(i) && typeof r[i] == "function" && (n[i] = (a) => r[i](r, a));
  }), n;
}, Sy = (e, t, r) => (n) => (e(t, r, n), null), Wo = (e, t, r) => {
  if (e === null || typeof e != "object" && typeof e != "function")
    return null;
  var n = null;
  return Object.keys(e).forEach((i) => {
    var a = e[i];
    $s(i) && typeof a == "function" && (n || (n = {}), n[i] = Sy(a, t, r));
  }), n;
};
function ef(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ey(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ef(Object(r), !0).forEach(function(n) {
      Iy(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ef(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Iy(e, t, r) {
  return (t = ky(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function ky(e) {
  var t = Cy(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Cy(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Re(e, t) {
  var r = Ey({}, e), n = t, i = Object.keys(t), a = i.reduce((o, l) => (o[l] === void 0 && n[l] !== void 0 && (o[l] = n[l]), o), r);
  return a;
}
function jy(e, t) {
  const r = /* @__PURE__ */ new Map();
  for (let n = 0; n < e.length; n++) {
    const i = e[n], a = t(i, n, e);
    r.has(a) || r.set(a, i);
  }
  return Array.from(r.values());
}
function _y(e, t) {
  return function(...r) {
    return e.apply(this, r.slice(0, t));
  };
}
function W3(e) {
  return e;
}
function My(e) {
  return Number.isSafeInteger(e) && e >= 0;
}
function Fs(e) {
  return e != null && typeof e != "function" && My(e.length);
}
function Ty(e) {
  return function(t) {
    return Wt(t, e);
  };
}
function F3(e) {
  return e == null || typeof e != "object" && typeof e != "function";
}
function Dy(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Tu(e) {
  return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
function Pn(e) {
  return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
const K3 = "[object RegExp]", Ks = "[object String]", Us = "[object Number]", Hs = "[object Boolean]", U3 = "[object Arguments]", H3 = "[object Symbol]", G3 = "[object Date]", V3 = "[object Map]", Y3 = "[object Set]", q3 = "[object Array]", $y = "[object Function]", X3 = "[object ArrayBuffer]", ka = "[object Object]", Ny = "[object Error]", Z3 = "[object DataView]", Q3 = "[object Uint8Array]", J3 = "[object Uint8ClampedArray]", ev = "[object Uint16Array]", tv = "[object Uint32Array]", Ry = "[object BigUint64Array]", rv = "[object Int8Array]", nv = "[object Int16Array]", iv = "[object Int32Array]", Ly = "[object BigInt64Array]", av = "[object Float32Array]", ov = "[object Float64Array]", tf = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || /* @__PURE__ */ function() {
  return this;
}();
function Du(e) {
  return typeof tf.Buffer < "u" && tf.Buffer.isBuffer(e);
}
function zy(e, t) {
  return Lr(e, void 0, e, /* @__PURE__ */ new Map(), t);
}
function Lr(e, t, r, n = /* @__PURE__ */ new Map(), i = void 0) {
  const a = i == null ? void 0 : i(e, t, r, n);
  if (a !== void 0) return a;
  if (F3(e)) return e;
  if (n.has(e)) return n.get(e);
  if (Array.isArray(e)) {
    const o = new Array(e.length);
    n.set(e, o);
    for (let l = 0; l < e.length; l++) o[l] = Lr(e[l], l, r, n, i);
    return Object.hasOwn(e, "index") && (o.index = e.index), Object.hasOwn(e, "input") && (o.input = e.input), o;
  }
  if (e instanceof Date) return new Date(e.getTime());
  if (e instanceof RegExp) {
    const o = new RegExp(e.source, e.flags);
    return o.lastIndex = e.lastIndex, o;
  }
  if (e instanceof Map) {
    const o = /* @__PURE__ */ new Map();
    n.set(e, o);
    for (const [l, u] of e) o.set(l, Lr(u, l, r, n, i));
    return o;
  }
  if (e instanceof Set) {
    const o = /* @__PURE__ */ new Set();
    n.set(e, o);
    for (const l of e) o.add(Lr(l, void 0, r, n, i));
    return o;
  }
  if (Du(e)) return e.subarray();
  if (Dy(e)) {
    const o = new (Object.getPrototypeOf(e)).constructor(e.length);
    n.set(e, o);
    for (let l = 0; l < e.length; l++) o[l] = Lr(e[l], l, r, n, i);
    return o;
  }
  if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
  if (e instanceof DataView) {
    const o = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
    return n.set(e, o), Pt(o, e, r, n, i), o;
  }
  if (typeof File < "u" && e instanceof File) {
    const o = new File([e], e.name, { type: e.type });
    return n.set(e, o), Pt(o, e, r, n, i), o;
  }
  if (typeof Blob < "u" && e instanceof Blob) {
    const o = new Blob([e], { type: e.type });
    return n.set(e, o), Pt(o, e, r, n, i), o;
  }
  if (e instanceof Error) {
    const o = structuredClone(e);
    return n.set(e, o), o.message = e.message, o.name = e.name, o.stack = e.stack, o.cause = e.cause, o.constructor = e.constructor, Pt(o, e, r, n, i), o;
  }
  if (e instanceof Boolean) {
    const o = new Boolean(e.valueOf());
    return n.set(e, o), Pt(o, e, r, n, i), o;
  }
  if (e instanceof Number) {
    const o = new Number(e.valueOf());
    return n.set(e, o), Pt(o, e, r, n, i), o;
  }
  if (e instanceof String) {
    const o = new String(e.valueOf());
    return n.set(e, o), Pt(o, e, r, n, i), o;
  }
  if (typeof e == "object" && By(e)) {
    const o = Object.create(Object.getPrototypeOf(e));
    return n.set(e, o), Pt(o, e, r, n, i), o;
  }
  return e;
}
function Pt(e, t, r = e, n, i) {
  const a = [...Object.keys(t), ...Tu(t)];
  for (let o = 0; o < a.length; o++) {
    const l = a[o], u = Object.getOwnPropertyDescriptor(e, l);
    (u == null || u.writable) && (e[l] = Lr(t[l], l, r, n, i));
  }
}
function By(e) {
  switch (Pn(e)) {
    case U3:
    case q3:
    case X3:
    case Z3:
    case Hs:
    case G3:
    case av:
    case ov:
    case rv:
    case nv:
    case iv:
    case V3:
    case Us:
    case ka:
    case K3:
    case Y3:
    case Ks:
    case H3:
    case Q3:
    case J3:
    case ev:
    case tv:
      return !0;
    default:
      return !1;
  }
}
function Wy(e) {
  return Lr(e, void 0, e, /* @__PURE__ */ new Map(), void 0);
}
function ci(e, t) {
  return e === t || Number.isNaN(e) && Number.isNaN(t);
}
function lv(e) {
  return e !== null && (typeof e == "object" || typeof e == "function");
}
function uv(e, t, r) {
  return typeof r != "function" ? uv(e, t, () => {
  }) : $u(e, t, function n(i, a, o, l, u, s) {
    const c = r(i, a, o, l, u, s);
    return c !== void 0 ? !!c : $u(i, a, n, s, !1);
  }, /* @__PURE__ */ new Map(), !0);
}
function $u(e, t, r, n, i = !1) {
  if (t === e) return !0;
  switch (typeof t) {
    case "object":
      return Fy(e, t, r, n, i);
    case "function":
      return Object.keys(t).length > 0 ? $u(e, { ...t }, r, n, i) : ci(e, t);
    default:
      return lv(e) && i ? typeof t == "string" ? t === "" : !0 : ci(e, t);
  }
}
function Fy(e, t, r, n, i = !1) {
  if (t == null) return !0;
  if (Array.isArray(t)) return sv(e, t, r, n);
  if (t instanceof Map) return Ky(e, t, r, n);
  if (t instanceof Set) return Uy(e, t, r, n);
  const a = Object.keys(t);
  if (e == null) return i && a.length === 0;
  if (i)
    F3(e) && (e = Object(e));
  else {
    const o = Pn(e);
    if (o !== "[object Object]" && o !== "[object Arguments]") return !1;
  }
  if (a.length === 0) return !0;
  if (n != null && n.has(t)) return n.get(t) === e;
  n == null || n.set(t, e);
  try {
    for (let o = 0; o < a.length; o++) {
      const l = a[o];
      if (!(l in e) || t[l] === void 0 && e[l] !== void 0 || t[l] === null && e[l] !== null || !r(e[l], t[l], l, e, t, n)) return !1;
    }
    return !0;
  } finally {
    n == null || n.delete(t);
  }
}
function Ky(e, t, r, n) {
  if (t.size === 0) return !0;
  if (!(e instanceof Map)) return !1;
  for (const [i, a] of t.entries()) if (r(e.get(i), a, i, e, t, n) === !1) return !1;
  return !0;
}
function sv(e, t, r, n) {
  if (t.length === 0) return !0;
  if (!Array.isArray(e)) return !1;
  const i = /* @__PURE__ */ new Set();
  for (let a = 0; a < t.length; a++) {
    const o = t[a];
    let l = !1;
    for (let u = 0; u < e.length; u++) {
      if (i.has(u)) continue;
      const s = e[u];
      let c = !1;
      if (r(s, o, a, e, t, n) && (c = !0), c) {
        i.add(u), l = !0;
        break;
      }
    }
    if (!l) return !1;
  }
  return !0;
}
function Uy(e, t, r, n) {
  return t.size === 0 ? !0 : e instanceof Set ? sv([...e], [...t], r, n) : !1;
}
function cv(e, t) {
  return uv(e, t, () => {
  });
}
function Hy(e) {
  return e = Wy(e), (t) => cv(t, e);
}
function Gy(e, t) {
  return zy(e, (r, n, i, a) => {
    if (typeof e == "object") {
      if (Pn(e) === "[object Object]" && typeof e.constructor != "function") {
        const o = {};
        return a.set(e, o), Pt(o, e, i, a), o;
      }
      switch (Object.prototype.toString.call(e)) {
        case Us:
        case Ks:
        case Hs: {
          const o = new e.constructor(e == null ? void 0 : e.valueOf());
          return Pt(o, e), o;
        }
        case U3: {
          const o = {};
          return Pt(o, e), o.length = e.length, o[Symbol.iterator] = e[Symbol.iterator], o;
        }
        default:
          return;
      }
    }
  });
}
function Vy(e) {
  return Gy(e);
}
const Yy = /^(?:0|[1-9]\d*)$/;
function fv(e, t = Number.MAX_SAFE_INTEGER) {
  switch (typeof e) {
    case "number":
      return Number.isInteger(e) && e >= 0 && e < t;
    case "symbol":
      return !1;
    case "string":
      return Yy.test(e);
  }
}
function qy(e) {
  return e !== null && typeof e == "object" && Pn(e) === "[object Arguments]";
}
function Xy(e, t) {
  let r;
  if (Array.isArray(t) ? r = t : typeof t == "string" && A3(t) && !(t in Object(e)) ? r = Rs(t) : r = [t], r.length === 0) return !1;
  let n = e;
  for (let i = 0; i < r.length; i++) {
    const a = Lo(r[i]);
    if ((n == null || !Object.hasOwn(n, a)) && !((Array.isArray(n) || qy(n)) && fv(a) && Number(a) < n.length))
      return !1;
    n = n[a];
  }
  return !0;
}
function Zy(e, t) {
  switch (typeof e) {
    case "object":
      Object.is(e == null ? void 0 : e.valueOf(), -0) && (e = "-0");
      break;
    case "number":
      e = Lo(e);
      break;
  }
  return t = Vy(t), function(r) {
    const n = Wt(r, e);
    return n === void 0 ? Xy(r, e) : t === void 0 ? n === void 0 : cv(n, t);
  };
}
function Qy(e) {
  if (e == null) return W3;
  switch (typeof e) {
    case "function":
      return e;
    case "object":
      return Array.isArray(e) && e.length === 2 ? Zy(e[0], e[1]) : Hy(e);
    default:
      return Ty(e);
  }
}
function Jy(e) {
  return e === 0 ? 0 : e;
}
function rf(e, t = W3) {
  return Fs(e) ? jy(Array.from(e), _y(Qy(t), 1)).map(Jy) : [];
}
function eg(e, t, r) {
  return t === !0 ? rf(e, r) : typeof t == "function" ? rf(e, t) : e;
}
var dv = { exports: {} }, vv = {}, hv = { exports: {} }, pv = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var On = h;
function tg(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var rg = typeof Object.is == "function" ? Object.is : tg, ng = On.useState, ig = On.useEffect, ag = On.useLayoutEffect, og = On.useDebugValue;
function lg(e, t) {
  var r = t(), n = ng({ inst: { value: r, getSnapshot: t } }), i = n[0].inst, a = n[1];
  return ag(
    function() {
      i.value = r, i.getSnapshot = t, ql(i) && a({ inst: i });
    },
    [e, r, t]
  ), ig(
    function() {
      return ql(i) && a({ inst: i }), e(function() {
        ql(i) && a({ inst: i });
      });
    },
    [e]
  ), og(r), r;
}
function ql(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var r = t();
    return !rg(e, r);
  } catch {
    return !0;
  }
}
function ug(e, t) {
  return t();
}
var sg = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? ug : lg;
pv.useSyncExternalStore = On.useSyncExternalStore !== void 0 ? On.useSyncExternalStore : sg;
hv.exports = pv;
var cg = hv.exports;
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fo = h, fg = cg;
function dg(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var vg = typeof Object.is == "function" ? Object.is : dg, hg = fg.useSyncExternalStore, pg = Fo.useRef, mg = Fo.useEffect, yg = Fo.useMemo, gg = Fo.useDebugValue;
vv.useSyncExternalStoreWithSelector = function(e, t, r, n, i) {
  var a = pg(null);
  if (a.current === null) {
    var o = { hasValue: !1, value: null };
    a.current = o;
  } else o = a.current;
  a = yg(
    function() {
      function u(v) {
        if (!s) {
          if (s = !0, c = v, v = n(v), i !== void 0 && o.hasValue) {
            var p = o.value;
            if (i(p, v))
              return f = p;
          }
          return f = v;
        }
        if (p = f, vg(c, v)) return p;
        var y = n(v);
        return i !== void 0 && i(p, y) ? (c = v, p) : (c = v, f = y);
      }
      var s = !1, c, f, d = r === void 0 ? null : r;
      return [
        function() {
          return u(t());
        },
        d === null ? void 0 : function() {
          return u(d());
        }
      ];
    },
    [t, r, n, i]
  );
  var l = hg(e, a[0], a[1]);
  return mg(
    function() {
      o.hasValue = !0, o.value = l;
    },
    [l]
  ), gg(l), l;
};
dv.exports = vv;
var bg = dv.exports, Gs = /* @__PURE__ */ h.createContext(null), xg = (e) => e, le = () => {
  var e = h.useContext(Gs);
  return e ? e.store.dispatch : xg;
}, Ca = () => {
}, wg = () => Ca, Ag = (e, t) => e === t;
function B(e) {
  var t = h.useContext(Gs), r = h.useMemo(() => t ? (n) => {
    if (n != null)
      return e(n);
  } : Ca, [t, e]);
  return bg.useSyncExternalStoreWithSelector(t ? t.subscription.addNestedSub : wg, t ? t.store.getState : Ca, t ? t.store.getState : Ca, r, Ag);
}
function Pg(e, t = `expected a function, instead received ${typeof e}`) {
  if (typeof e != "function")
    throw new TypeError(t);
}
function Og(e, t = "expected all items to be functions, instead received the following types: ") {
  if (!e.every((r) => typeof r == "function")) {
    const r = e.map(
      (n) => typeof n == "function" ? `function ${n.name || "unnamed"}()` : typeof n
    ).join(", ");
    throw new TypeError(`${t}[${r}]`);
  }
}
var nf = (e) => Array.isArray(e) ? e : [e];
function Sg(e) {
  const t = Array.isArray(e[0]) ? e[0] : e;
  return Og(
    t,
    "createSelector expects all input-selectors to be functions, but received the following types: "
  ), t;
}
function Eg(e, t) {
  const r = [], { length: n } = e;
  for (let i = 0; i < n; i++)
    r.push(e[i].apply(null, t));
  return r;
}
var Ig = class {
  constructor(e) {
    this.value = e;
  }
  deref() {
    return this.value;
  }
}, kg = () => typeof WeakRef > "u" ? Ig : WeakRef, mv = /* @__PURE__ */ kg(), Cg = 0, af = 1;
function ua() {
  return {
    s: Cg,
    v: void 0,
    o: null,
    p: null
  };
}
function jg(e) {
  return e instanceof mv ? e.deref() : e;
}
function yv(e, t = {}) {
  let r = ua();
  const { resultEqualityCheck: n } = t;
  let i, a = 0;
  function o() {
    let l = r;
    const { length: u } = arguments;
    for (let f = 0, d = u; f < d; f++) {
      const v = arguments[f];
      if (typeof v == "function" || typeof v == "object" && v !== null) {
        let p = l.o;
        p === null && (l.o = p = /* @__PURE__ */ new WeakMap());
        const y = p.get(v);
        y === void 0 ? (l = ua(), p.set(v, l)) : l = y;
      } else {
        let p = l.p;
        p === null && (l.p = p = /* @__PURE__ */ new Map());
        const y = p.get(v);
        y === void 0 ? (l = ua(), p.set(v, l)) : l = y;
      }
    }
    const s = l;
    let c;
    if (l.s === af)
      c = l.v;
    else if (c = e.apply(null, arguments), a++, n) {
      const f = jg(i);
      f != null && n(f, c) && (c = f, a !== 0 && a--), i = typeof c == "object" && c !== null || typeof c == "function" ? /* @__PURE__ */ new mv(c) : c;
    }
    return s.s = af, s.v = c, c;
  }
  return o.clearCache = () => {
    r = ua(), o.resetResultsCount();
  }, o.resultsCount = () => a, o.resetResultsCount = () => {
    a = 0;
  }, o;
}
function _g(e, ...t) {
  const r = typeof e == "function" ? {
    memoize: e,
    memoizeOptions: t
  } : e, n = (...i) => {
    let a = 0, o = 0, l, u = {}, s = i.pop();
    typeof s == "object" && (u = s, s = i.pop()), Pg(
      s,
      `createSelector expects an output function after the inputs, but received: [${typeof s}]`
    );
    const c = {
      ...r,
      ...u
    }, {
      memoize: f,
      memoizeOptions: d = [],
      argsMemoize: v = yv,
      argsMemoizeOptions: p = []
    } = c, y = nf(d), m = nf(p), g = Sg(i), x = f(function() {
      return a++, s.apply(
        null,
        arguments
      );
    }, ...y), A = v(function() {
      o++;
      const P = Eg(
        g,
        arguments
      );
      return l = x.apply(null, P), l;
    }, ...m);
    return Object.assign(A, {
      resultFunc: s,
      memoizedResultFunc: x,
      dependencies: g,
      dependencyRecomputations: () => o,
      resetDependencyRecomputations: () => {
        o = 0;
      },
      lastResult: () => l,
      recomputations: () => a,
      resetRecomputations: () => {
        a = 0;
      },
      memoize: f,
      argsMemoize: v
    });
  };
  return Object.assign(n, {
    withTypes: () => n
  }), n;
}
var S = /* @__PURE__ */ _g(yv);
function Mg(e, t = 1) {
  const r = [], n = Math.floor(t), i = (a, o) => {
    for (let l = 0; l < a.length; l++) {
      const u = a[l];
      Array.isArray(u) && o < n ? i(u, o + 1) : r.push(u);
    }
  };
  return i(e, 0), r;
}
function Nu(e, t, r) {
  return lv(r) && (typeof t == "number" && Fs(r) && fv(t) && t < r.length || typeof t == "string" && t in r) ? ci(r[t], e) : !1;
}
function of(e) {
  return typeof e == "symbol" ? 1 : e === null ? 2 : e === void 0 ? 3 : e !== e ? 4 : 0;
}
const Tg = (e, t, r) => {
  if (e !== t) {
    const n = of(e), i = of(t);
    if (n === i && n === 0) {
      if (e < t) return r === "desc" ? 1 : -1;
      if (e > t) return r === "desc" ? -1 : 1;
    }
    return r === "desc" ? i - n : n - i;
  }
  return 0;
}, Dg = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, $g = /^\w*$/;
function Ng(e, t) {
  return Array.isArray(e) ? !1 : typeof e == "number" || typeof e == "boolean" || e == null || Ns(e) ? !0 : typeof e == "string" && ($g.test(e) || !Dg.test(e)) || t != null;
}
function Rg(e, t, r, n) {
  if (e == null) return [];
  r = r, Array.isArray(e) || (e = Fs(e) ? Array.from(e) : Object.values(e)), Array.isArray(t) || (t = t == null ? [null] : [t]), t.length === 0 && (t = [null]), Array.isArray(r) || (r = r == null ? [] : [r]), r = r.map((l) => String(l));
  const i = (l, u) => {
    let s = l, c = 0;
    for (; c < u.length && s != null; ++c) s = s[u[c]];
    return c > 0 && c === u.length ? s : void 0;
  }, a = (l, u) => {
    if (l == null) return u;
    if (u != null)
      return typeof l == "object" && "key" in l ? Object.hasOwn(u, l.key) ? u[l.key] : i(u, l.path) : typeof l == "function" ? l(u) : Array.isArray(l) ? i(u, l) : u[l];
  }, o = t.map((l) => (Array.isArray(l) && l.length === 1 && (l = l[0]), l == null || typeof l == "function" || Array.isArray(l) || Ng(l) ? l : {
    key: l,
    path: Rs(l)
  }));
  return e.map((l) => ({
    original: l,
    criteria: o.map((u) => a(u, l))
  })).slice().sort((l, u) => {
    for (let s = 0; s < o.length; s++) {
      const c = Tg(l.criteria[s], u.criteria[s], r[s]);
      if (c !== 0) return c;
    }
    return 0;
  }).map((l) => l.original);
}
function Ko(e, ...t) {
  const r = t.length;
  return r > 1 && Nu(e, t[0], t[1]) ? t = [] : r > 2 && Nu(t[0], t[1], t[2]) && (t = [t[0]]), Rg(e, Mg(t), ["asc"]);
}
var gv = (e) => e.legend.settings, Lg = (e) => e.legend.size, zg = (e) => e.legend.payload;
S([zg, gv], (e, t) => {
  var r = t.itemSorter, n = e.flat(1);
  return r ? Ko(n, r) : n;
});
function Bg(e, t) {
  return Ug(e) || Kg(e, t) || Fg(e, t) || Wg();
}
function Wg() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Fg(e, t) {
  if (e) {
    if (typeof e == "string") return lf(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? lf(e, t) : void 0;
  }
}
function lf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Kg(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function Ug(e) {
  if (Array.isArray(e)) return e;
}
var sa = 1;
function uf(e, t) {
  return Math.abs(e.height - t.height) > sa || Math.abs(e.left - t.left) > sa || Math.abs(e.top - t.top) > sa || Math.abs(e.width - t.width) > sa;
}
function sf(e) {
  var t = e.getBoundingClientRect();
  return {
    height: t.height,
    left: t.left,
    top: t.top,
    width: t.width
  };
}
function Hg() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], t = h.useState({
    height: 0,
    left: 0,
    top: 0,
    width: 0
  }), r = Bg(t, 2), n = r[0], i = r[1], a = h.useRef(null), o = h.useRef(n);
  o.current = n;
  var l = h.useCallback(
    (u) => {
      if (a.current != null && (a.current.disconnect(), a.current = null), u != null) {
        var s = sf(u);
        if (uf(s, o.current) && i(s), typeof ResizeObserver < "u") {
          var c = new ResizeObserver(() => {
            var f = sf(u);
            uf(f, o.current) && i(f);
          });
          c.observe(u), a.current = c;
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [...e]
  );
  return h.useEffect(() => () => {
    var u;
    (u = a.current) === null || u === void 0 || u.disconnect();
  }, []), [n, l];
}
function We(e) {
  return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var Gg = typeof Symbol == "function" && Symbol.observable || "@@observable", cf = Gg, Xl = () => Math.random().toString(36).substring(7).split("").join("."), Vg = {
  INIT: `@@redux/INIT${/* @__PURE__ */ Xl()}`,
  REPLACE: `@@redux/REPLACE${/* @__PURE__ */ Xl()}`,
  PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${Xl()}`
}, Ra = Vg;
function Vs(e) {
  if (typeof e != "object" || e === null)
    return !1;
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; )
    t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function bv(e, t, r) {
  if (typeof e != "function")
    throw new Error(We(2));
  if (typeof t == "function" && typeof r == "function" || typeof r == "function" && typeof arguments[3] == "function")
    throw new Error(We(0));
  if (typeof t == "function" && typeof r > "u" && (r = t, t = void 0), typeof r < "u") {
    if (typeof r != "function")
      throw new Error(We(1));
    return r(bv)(e, t);
  }
  let n = e, i = t, a = /* @__PURE__ */ new Map(), o = a, l = 0, u = !1;
  function s() {
    o === a && (o = /* @__PURE__ */ new Map(), a.forEach((m, g) => {
      o.set(g, m);
    }));
  }
  function c() {
    if (u)
      throw new Error(We(3));
    return i;
  }
  function f(m) {
    if (typeof m != "function")
      throw new Error(We(4));
    if (u)
      throw new Error(We(5));
    let g = !0;
    s();
    const x = l++;
    return o.set(x, m), function() {
      if (g) {
        if (u)
          throw new Error(We(6));
        g = !1, s(), o.delete(x), a = null;
      }
    };
  }
  function d(m) {
    if (!Vs(m))
      throw new Error(We(7));
    if (typeof m.type > "u")
      throw new Error(We(8));
    if (typeof m.type != "string")
      throw new Error(We(17));
    if (u)
      throw new Error(We(9));
    try {
      u = !0, i = n(i, m);
    } finally {
      u = !1;
    }
    return (a = o).forEach((x) => {
      x();
    }), m;
  }
  function v(m) {
    if (typeof m != "function")
      throw new Error(We(10));
    n = m, d({
      type: Ra.REPLACE
    });
  }
  function p() {
    const m = f;
    return {
      /**
       * The minimal observable subscription method.
       * @param observer Any object that can be used as an observer.
       * The observer object should have a `next` method.
       * @returns An object with an `unsubscribe` method that can
       * be used to unsubscribe the observable from the store, and prevent further
       * emission of values from the observable.
       */
      subscribe(g) {
        if (typeof g != "object" || g === null)
          throw new Error(We(11));
        function x() {
          const b = g;
          b.next && b.next(c());
        }
        return x(), {
          unsubscribe: m(x)
        };
      },
      [cf]() {
        return this;
      }
    };
  }
  return d({
    type: Ra.INIT
  }), {
    dispatch: d,
    subscribe: f,
    getState: c,
    replaceReducer: v,
    [cf]: p
  };
}
function Yg(e) {
  Object.keys(e).forEach((t) => {
    const r = e[t];
    if (typeof r(void 0, {
      type: Ra.INIT
    }) > "u")
      throw new Error(We(12));
    if (typeof r(void 0, {
      type: Ra.PROBE_UNKNOWN_ACTION()
    }) > "u")
      throw new Error(We(13));
  });
}
function xv(e) {
  const t = Object.keys(e), r = {};
  for (let a = 0; a < t.length; a++) {
    const o = t[a];
    typeof e[o] == "function" && (r[o] = e[o]);
  }
  const n = Object.keys(r);
  let i;
  try {
    Yg(r);
  } catch (a) {
    i = a;
  }
  return function(o = {}, l) {
    if (i)
      throw i;
    let u = !1;
    const s = {};
    for (let c = 0; c < n.length; c++) {
      const f = n[c], d = r[f], v = o[f], p = d(v, l);
      if (typeof p > "u")
        throw l && l.type, new Error(We(14));
      s[f] = p, u = u || p !== v;
    }
    return u = u || n.length !== Object.keys(o).length, u ? s : o;
  };
}
function La(...e) {
  return e.length === 0 ? (t) => t : e.length === 1 ? e[0] : e.reduce((t, r) => (...n) => t(r(...n)));
}
function qg(...e) {
  return (t) => (r, n) => {
    const i = t(r, n);
    let a = () => {
      throw new Error(We(15));
    };
    const o = {
      getState: i.getState,
      dispatch: (u, ...s) => a(u, ...s)
    }, l = e.map((u) => u(o));
    return a = La(...l)(i.dispatch), {
      ...i,
      dispatch: a
    };
  };
}
function wv(e) {
  return Vs(e) && "type" in e && typeof e.type == "string";
}
var Av = Symbol.for("immer-nothing"), ff = Symbol.for("immer-draftable"), Ye = Symbol.for("immer-state");
function Ot(e, ...t) {
  throw new Error(
    `[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`
  );
}
var at = Object, Sn = at.getPrototypeOf, za = "constructor", Uo = "prototype", Ru = "configurable", Ba = "enumerable", ja = "writable", Ai = "value", ir = (e) => !!e && !!e[Ye];
function pt(e) {
  var t;
  return e ? Pv(e) || Go(e) || !!e[ff] || !!((t = e[za]) != null && t[ff]) || Vo(e) || Yo(e) : !1;
}
var Xg = at[Uo][za].toString(), df = /* @__PURE__ */ new WeakMap();
function Pv(e) {
  if (!e || !Ys(e))
    return !1;
  const t = Sn(e);
  if (t === null || t === at[Uo])
    return !0;
  const r = at.hasOwnProperty.call(t, za) && t[za];
  if (r === Object)
    return !0;
  if (!hn(r))
    return !1;
  let n = df.get(r);
  return n === void 0 && (n = Function.toString.call(r), df.set(r, n)), n === Xg;
}
function Ho(e, t, r = !0) {
  Ri(e) === 0 ? (r ? Reflect.ownKeys(e) : at.keys(e)).forEach((i) => {
    t(i, e[i], e);
  }) : e.forEach((n, i) => t(i, n, e));
}
function Ri(e) {
  const t = e[Ye];
  return t ? t.type_ : Go(e) ? 1 : Vo(e) ? 2 : Yo(e) ? 3 : 0;
}
var Zl = (e, t, r = Ri(e)) => r === 2 ? e.has(t) : at[Uo].hasOwnProperty.call(e, t), Lu = (e, t, r = Ri(e)) => (
  // @ts-ignore
  r === 2 ? e.get(t) : e[t]
), Wa = (e, t, r, n = Ri(e)) => {
  n === 2 ? e.set(t, r) : n === 3 ? e.add(r) : e[t] = r;
};
function Zg(e, t) {
  return e === t ? e !== 0 || 1 / e === 1 / t : e !== e && t !== t;
}
var Go = Array.isArray, Vo = (e) => e instanceof Map, Yo = (e) => e instanceof Set, Ys = (e) => typeof e == "object", hn = (e) => typeof e == "function", Ql = (e) => typeof e == "boolean";
function Qg(e) {
  const t = +e;
  return Number.isInteger(t) && String(t) === e;
}
var Xt = (e) => e.copy_ || e.base_, qs = (e) => e.modified_ ? e.copy_ : e.base_;
function zu(e, t) {
  if (Vo(e))
    return new Map(e);
  if (Yo(e))
    return new Set(e);
  if (Go(e))
    return Array[Uo].slice.call(e);
  const r = Pv(e);
  if (t === !0 || t === "class_only" && !r) {
    const n = at.getOwnPropertyDescriptors(e);
    delete n[Ye];
    let i = Reflect.ownKeys(n);
    for (let a = 0; a < i.length; a++) {
      const o = i[a], l = n[o];
      l[ja] === !1 && (l[ja] = !0, l[Ru] = !0), (l.get || l.set) && (n[o] = {
        [Ru]: !0,
        [ja]: !0,
        // could live with !!desc.set as well here...
        [Ba]: l[Ba],
        [Ai]: e[o]
      });
    }
    return at.create(Sn(e), n);
  } else {
    const n = Sn(e);
    if (n !== null && r)
      return { ...e };
    const i = at.create(n);
    return at.assign(i, e);
  }
}
function Xs(e, t = !1) {
  return qo(e) || ir(e) || !pt(e) || (Ri(e) > 1 && at.defineProperties(e, {
    set: ca,
    add: ca,
    clear: ca,
    delete: ca
  }), at.freeze(e), t && Ho(
    e,
    (r, n) => {
      Xs(n, !0);
    },
    !1
  )), e;
}
function Jg() {
  Ot(2);
}
var ca = {
  [Ai]: Jg
};
function qo(e) {
  return e === null || !Ys(e) ? !0 : at.isFrozen(e);
}
var Fa = "MapSet", Bu = "Patches", vf = "ArrayMethods", Ov = {};
function qr(e) {
  const t = Ov[e];
  return t || Ot(0, e), t;
}
var hf = (e) => !!Ov[e], Pi, Sv = () => Pi, e6 = (e, t) => ({
  drafts_: [],
  parent_: e,
  immer_: t,
  // Whenever the modified draft contains a draft from another scope, we
  // need to prevent auto-freezing so the unowned draft can be finalized.
  canAutoFreeze_: !0,
  unfinalizedDrafts_: 0,
  handledSet_: /* @__PURE__ */ new Set(),
  processedForPatches_: /* @__PURE__ */ new Set(),
  mapSetPlugin_: hf(Fa) ? qr(Fa) : void 0,
  arrayMethodsPlugin_: hf(vf) ? qr(vf) : void 0
});
function pf(e, t) {
  t && (e.patchPlugin_ = qr(Bu), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
}
function Wu(e) {
  Fu(e), e.drafts_.forEach(t6), e.drafts_ = null;
}
function Fu(e) {
  e === Pi && (Pi = e.parent_);
}
var mf = (e) => Pi = e6(Pi, e);
function t6(e) {
  const t = e[Ye];
  t.type_ === 0 || t.type_ === 1 ? t.revoke_() : t.revoked_ = !0;
}
function yf(e, t) {
  t.unfinalizedDrafts_ = t.drafts_.length;
  const r = t.drafts_[0];
  if (e !== void 0 && e !== r) {
    r[Ye].modified_ && (Wu(t), Ot(4)), pt(e) && (e = gf(t, e));
    const { patchPlugin_: i } = t;
    i && i.generateReplacementPatches_(
      r[Ye].base_,
      e,
      t
    );
  } else
    e = gf(t, r);
  return r6(t, e, !0), Wu(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e !== Av ? e : void 0;
}
function gf(e, t) {
  if (qo(t))
    return t;
  const r = t[Ye];
  if (!r)
    return Ka(t, e.handledSet_, e);
  if (!Xo(r, e))
    return t;
  if (!r.modified_)
    return r.base_;
  if (!r.finalized_) {
    const { callbacks_: n } = r;
    if (n)
      for (; n.length > 0; )
        n.pop()(e);
    kv(r, e);
  }
  return r.copy_;
}
function r6(e, t, r = !1) {
  !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && Xs(t, r);
}
function Ev(e) {
  e.finalized_ = !0, e.scope_.unfinalizedDrafts_--;
}
var Xo = (e, t) => e.scope_ === t, n6 = [];
function Iv(e, t, r, n) {
  const i = Xt(e), a = e.type_;
  if (n !== void 0 && Lu(i, n, a) === t) {
    Wa(i, n, r, a);
    return;
  }
  if (!e.draftLocations_) {
    const l = e.draftLocations_ = /* @__PURE__ */ new Map();
    Ho(i, (u, s) => {
      if (ir(s)) {
        const c = l.get(s) || [];
        c.push(u), l.set(s, c);
      }
    });
  }
  const o = e.draftLocations_.get(t) ?? n6;
  for (const l of o)
    Wa(i, l, r, a);
}
function i6(e, t, r) {
  e.callbacks_.push(function(i) {
    var l;
    const a = t;
    if (!a || !Xo(a, i))
      return;
    (l = i.mapSetPlugin_) == null || l.fixSetContents(a);
    const o = qs(a);
    Iv(e, a.draft_ ?? a, o, r), kv(a, i);
  });
}
function kv(e, t) {
  var n;
  if (e.modified_ && !e.finalized_ && (e.type_ === 3 || e.type_ === 1 && e.allIndicesReassigned_ || (((n = e.assigned_) == null ? void 0 : n.size) ?? 0) > 0)) {
    const { patchPlugin_: i } = t;
    if (i) {
      const a = i.getPath(e);
      a && i.generatePatches_(e, a, t);
    }
    Ev(e);
  }
}
function a6(e, t, r) {
  const { scope_: n } = e;
  if (ir(r)) {
    const i = r[Ye];
    Xo(i, n) && i.callbacks_.push(function() {
      _a(e);
      const o = qs(i);
      Iv(e, r, o, t);
    });
  } else pt(r) && e.callbacks_.push(function() {
    const a = Xt(e);
    e.type_ === 3 ? a.has(r) && Ka(r, n.handledSet_, n) : Lu(a, t, e.type_) === r && n.drafts_.length > 1 && (e.assigned_.get(t) ?? !1) === !0 && e.copy_ && Ka(
      Lu(e.copy_, t, e.type_),
      n.handledSet_,
      n
    );
  });
}
function Ka(e, t, r) {
  return !r.immer_.autoFreeze_ && r.unfinalizedDrafts_ < 1 || ir(e) || t.has(e) || !pt(e) || qo(e) || (t.add(e), Ho(e, (n, i) => {
    if (ir(i)) {
      const a = i[Ye];
      if (Xo(a, r)) {
        const o = qs(a);
        Wa(e, n, o, e.type_), Ev(a);
      }
    } else pt(i) && Ka(i, t, r);
  })), e;
}
function o6(e, t) {
  const r = Go(e), n = {
    type_: r ? 1 : 0,
    // Track which produce call this is associated with.
    scope_: t ? t.scope_ : Sv(),
    // True for both shallow and deep changes.
    modified_: !1,
    // Used during finalization.
    finalized_: !1,
    // Track which properties have been assigned (true) or deleted (false).
    // actually instantiated in `prepareCopy()`
    assigned_: void 0,
    // The parent draft state.
    parent_: t,
    // The base state.
    base_: e,
    // The base proxy.
    draft_: null,
    // set below
    // The base copy with any updated values.
    copy_: null,
    // Called by the `produce` function.
    revoke_: null,
    isManual_: !1,
    // `callbacks` actually gets assigned in `createProxy`
    callbacks_: void 0
  };
  let i = n, a = Ua;
  r && (i = [n], a = Oi);
  const { revoke: o, proxy: l } = Proxy.revocable(i, a);
  return n.draft_ = l, n.revoke_ = o, [l, n];
}
var Ua = {
  get(e, t) {
    if (t === Ye)
      return e;
    let r = e.scope_.arrayMethodsPlugin_;
    const n = e.type_ === 1 && typeof t == "string";
    if (n && r != null && r.isArrayOperationMethod(t))
      return r.createMethodInterceptor(e, t);
    const i = Xt(e);
    if (!Zl(i, t, e.type_))
      return u6(e, i, t);
    const a = i[t];
    if (e.finalized_ || !pt(a) || n && e.operationMethod && (r != null && r.isMutatingArrayMethod(
      e.operationMethod
    )) && Qg(t))
      return a;
    if (a === Jl(e.base_, t) || l6(e, t, a)) {
      _a(e);
      const o = e.type_ === 1 ? +t : t, l = Uu(e.scope_, a, e, o);
      return e.copy_[o] = l;
    }
    return a;
  },
  has(e, t) {
    return t in Xt(e);
  },
  ownKeys(e) {
    return Reflect.ownKeys(Xt(e));
  },
  set(e, t, r) {
    const n = Cv(Xt(e), t);
    if (n != null && n.set)
      return n.set.call(e.draft_, r), !0;
    if (!e.modified_) {
      const i = Jl(Xt(e), t), a = i == null ? void 0 : i[Ye];
      if (a && a.base_ === r)
        return e.copy_[t] = r, e.assigned_.set(t, !1), !0;
      if (Zg(r, i) && (r !== void 0 || Zl(e.base_, t, e.type_)))
        return !0;
      _a(e), Ku(e);
    }
    return e.copy_[t] === r && // special case: handle new props with value 'undefined'
    (r !== void 0 || Zl(e.copy_, t, e.type_)) || // special case: NaN
    Number.isNaN(r) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = r, e.assigned_.set(t, !0), a6(e, t, r)), !0;
  },
  deleteProperty(e, t) {
    return _a(e), Jl(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_.set(t, !1), Ku(e)) : e.assigned_.delete(t), e.copy_ && delete e.copy_[t], !0;
  },
  // Note: We never coerce `desc.value` into an Immer draft, because we can't make
  // the same guarantee in ES5 mode.
  getOwnPropertyDescriptor(e, t) {
    const r = Xt(e), n = Reflect.getOwnPropertyDescriptor(r, t);
    return n && {
      [ja]: !0,
      [Ru]: e.type_ !== 1 || t !== "length",
      [Ba]: n[Ba],
      [Ai]: r[t]
    };
  },
  defineProperty() {
    Ot(11);
  },
  getPrototypeOf(e) {
    return Sn(e.base_);
  },
  setPrototypeOf() {
    Ot(12);
  }
}, Oi = {};
for (let e in Ua) {
  let t = Ua[e];
  Oi[e] = function() {
    const r = arguments;
    return r[0] = r[0][0], t.apply(this, r);
  };
}
Oi.deleteProperty = function(e, t) {
  return Oi.set.call(this, e, t, void 0);
};
Oi.set = function(e, t, r) {
  return Ua.set.call(this, e[0], t, r, e[0]);
};
function Jl(e, t) {
  const r = e[Ye];
  return (r ? Xt(r) : e)[t];
}
function l6(e, t, r) {
  var n;
  return e.type_ !== 1 || !e.allIndicesReassigned_ || (n = e.assigned_) != null && n.get(t) || !pt(r) || r[Ye] ? !1 : e.baseRefs_.has(r);
}
function u6(e, t, r) {
  var i;
  const n = Cv(t, r);
  return n ? Ai in n ? n[Ai] : (
    // This is a very special case, if the prop is a getter defined by the
    // prototype, we should invoke it with the draft as context!
    (i = n.get) == null ? void 0 : i.call(e.draft_)
  ) : void 0;
}
function Cv(e, t) {
  if (!(t in e))
    return;
  let r = Sn(e);
  for (; r; ) {
    const n = Object.getOwnPropertyDescriptor(r, t);
    if (n)
      return n;
    r = Sn(r);
  }
}
function Ku(e) {
  e.modified_ || (e.modified_ = !0, e.parent_ && Ku(e.parent_));
}
function _a(e) {
  e.copy_ || (e.assigned_ = /* @__PURE__ */ new Map(), e.copy_ = zu(
    e.base_,
    e.scope_.immer_.useStrictShallowCopy_
  ));
}
var s6 = class {
  constructor(e) {
    this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !1, this.produce = (t, r, n) => {
      if (hn(t) && !hn(r)) {
        const a = r;
        r = t;
        const o = this;
        return function(u = a, ...s) {
          return o.produce(u, (c) => r.call(this, c, ...s));
        };
      }
      hn(r) || Ot(6), n !== void 0 && !hn(n) && Ot(7);
      let i;
      if (pt(t)) {
        const a = mf(this), o = Uu(a, t, void 0);
        let l = !0;
        try {
          i = r(o), l = !1;
        } finally {
          l ? Wu(a) : Fu(a);
        }
        return pf(a, n), yf(i, a);
      } else if (!t || !Ys(t)) {
        if (i = r(t), i === void 0 && (i = t), i === Av && (i = void 0), this.autoFreeze_ && Xs(i, !0), n) {
          const a = [], o = [];
          qr(Bu).generateReplacementPatches_(t, i, {
            patches_: a,
            inversePatches_: o
          }), n(a, o);
        }
        return i;
      } else
        Ot(1, t);
    }, this.produceWithPatches = (t, r) => {
      if (hn(t))
        return (o, ...l) => this.produceWithPatches(o, (u) => t(u, ...l));
      let n, i;
      return [this.produce(t, r, (o, l) => {
        n = o, i = l;
      }), n, i];
    }, Ql(e == null ? void 0 : e.autoFreeze) && this.setAutoFreeze(e.autoFreeze), Ql(e == null ? void 0 : e.useStrictShallowCopy) && this.setUseStrictShallowCopy(e.useStrictShallowCopy), Ql(e == null ? void 0 : e.useStrictIteration) && this.setUseStrictIteration(e.useStrictIteration);
  }
  createDraft(e) {
    pt(e) || Ot(8), ir(e) && (e = ft(e));
    const t = mf(this), r = Uu(t, e, void 0);
    return r[Ye].isManual_ = !0, Fu(t), r;
  }
  finishDraft(e, t) {
    const r = e && e[Ye];
    (!r || !r.isManual_) && Ot(9);
    const { scope_: n } = r;
    return pf(n, t), yf(void 0, n);
  }
  /**
   * Pass true to automatically freeze all copies created by Immer.
   *
   * By default, auto-freezing is enabled.
   */
  setAutoFreeze(e) {
    this.autoFreeze_ = e;
  }
  /**
   * Pass true to enable strict shallow copy.
   *
   * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
   */
  setUseStrictShallowCopy(e) {
    this.useStrictShallowCopy_ = e;
  }
  /**
   * Pass false to use faster iteration that skips non-enumerable properties
   * but still handles symbols for compatibility.
   *
   * By default, strict iteration is enabled (includes all own properties).
   */
  setUseStrictIteration(e) {
    this.useStrictIteration_ = e;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(e, t) {
    let r;
    for (r = t.length - 1; r >= 0; r--) {
      const i = t[r];
      if (i.path.length === 0 && i.op === "replace") {
        e = i.value;
        break;
      }
    }
    r > -1 && (t = t.slice(r + 1));
    const n = qr(Bu).applyPatches_;
    return ir(e) ? n(e, t) : this.produce(
      e,
      (i) => n(i, t)
    );
  }
};
function Uu(e, t, r, n) {
  const [i, a] = Vo(t) ? qr(Fa).proxyMap_(t, r) : Yo(t) ? qr(Fa).proxySet_(t, r) : o6(t, r);
  return ((r == null ? void 0 : r.scope_) ?? Sv()).drafts_.push(i), a.callbacks_ = (r == null ? void 0 : r.callbacks_) ?? [], a.key_ = n, r && n !== void 0 ? i6(r, a, n) : a.callbacks_.push(function(u) {
    var c;
    (c = u.mapSetPlugin_) == null || c.fixSetContents(a);
    const { patchPlugin_: s } = u;
    a.modified_ && s && s.generatePatches_(a, [], u);
  }), i;
}
function ft(e) {
  return ir(e) || Ot(10, e), jv(e);
}
function jv(e) {
  if (!pt(e) || qo(e))
    return e;
  const t = e[Ye];
  let r, n = !0;
  if (t) {
    if (!t.modified_)
      return t.base_;
    t.finalized_ = !0, r = zu(e, t.scope_.immer_.useStrictShallowCopy_), n = t.scope_.immer_.shouldUseStrictIteration();
  } else
    r = zu(e, !0);
  return Ho(
    r,
    (i, a) => {
      Wa(r, i, jv(a));
    },
    n
  ), t && (t.finalized_ = !1), r;
}
var eu = globalThis.Iterator;
eu == null || eu.from;
var c6 = new s6(), _v = c6.produce, te = (e) => e;
function Mv(e) {
  return ({ dispatch: r, getState: n }) => (i) => (a) => typeof a == "function" ? a(r, n, e) : i(a);
}
var f6 = Mv(), d6 = Mv, v6 = typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
  if (arguments.length !== 0)
    return typeof arguments[0] == "object" ? La : La.apply(null, arguments);
};
function ut(e, t) {
  function r(...n) {
    if (t) {
      let i = t(...n);
      if (!i)
        throw new Error(ot(0));
      return {
        type: e,
        payload: i.payload,
        ..."meta" in i && {
          meta: i.meta
        },
        ..."error" in i && {
          error: i.error
        }
      };
    }
    return {
      type: e,
      payload: n[0]
    };
  }
  return r.toString = () => `${e}`, r.type = e, r.match = (n) => wv(n) && n.type === e, r;
}
var Tv = class ri extends Array {
  constructor(...t) {
    super(...t), Object.setPrototypeOf(this, ri.prototype);
  }
  static get [Symbol.species]() {
    return ri;
  }
  concat(...t) {
    return super.concat.apply(this, t);
  }
  prepend(...t) {
    return t.length === 1 && Array.isArray(t[0]) ? new ri(...t[0].concat(this)) : new ri(...t.concat(this));
  }
};
function bf(e) {
  return pt(e) ? _v(e, () => {
  }) : e;
}
function fa(e, t, r) {
  return e.has(t) ? e.get(t) : e.set(t, r(t)).get(t);
}
function h6(e) {
  return typeof e == "boolean";
}
var p6 = () => function(t) {
  const {
    thunk: r = !0,
    immutableCheck: n = !0,
    serializableCheck: i = !0,
    actionCreatorCheck: a = !0
  } = t ?? {};
  let o = new Tv();
  return r && (h6(r) ? o.push(f6) : o.push(d6(r.extraArgument))), o;
}, Dv = "RTK_autoBatch", fe = () => (e) => ({
  payload: e,
  meta: {
    [Dv]: !0
  }
}), xf = (e) => (t) => {
  setTimeout(t, e);
}, m6 = (e, t) => (r) => {
  let n = !1;
  const i = () => {
    n || (n = !0, cancelAnimationFrame(a), clearTimeout(o), r());
  }, a = e(i), o = setTimeout(i, t);
}, $v = (e = {
  type: "raf"
}) => (t) => (...r) => {
  const n = t(...r);
  let i = !0, a = !1, o = !1;
  const l = /* @__PURE__ */ new Set(), u = e.type === "tick" ? queueMicrotask : e.type === "raf" ? (
    // requestAnimationFrame won't exist in SSR environments. Fall back to a vague approximation just to keep from erroring.
    typeof window < "u" && window.requestAnimationFrame ? m6(window.requestAnimationFrame, 100) : xf(10)
  ) : e.type === "callback" ? e.queueNotification : xf(e.timeout), s = () => {
    o = !1, a && (a = !1, l.forEach((c) => c()));
  };
  return Object.assign({}, n, {
    // Override the base `store.subscribe` method to keep original listeners
    // from running if we're delaying notifications
    subscribe(c) {
      const f = () => i && c(), d = n.subscribe(f);
      return l.add(c), () => {
        d(), l.delete(c);
      };
    },
    // Override the base `store.dispatch` method so that we can check actions
    // for the `shouldAutoBatch` flag and determine if batching is active
    dispatch(c) {
      var f;
      try {
        return i = !((f = c == null ? void 0 : c.meta) != null && f[Dv]), a = !i, a && (o || (o = !0, u(s))), n.dispatch(c);
      } finally {
        i = !0;
      }
    }
  });
}, y6 = (e) => function(r) {
  const {
    autoBatch: n = !0
  } = r ?? {};
  let i = new Tv(e);
  return n && i.push($v(typeof n == "object" ? n : void 0)), i;
};
function g6(e) {
  const t = p6(), {
    reducer: r = void 0,
    middleware: n,
    devTools: i = !0,
    preloadedState: a = void 0,
    enhancers: o = void 0
  } = e || {};
  let l;
  if (typeof r == "function")
    l = r;
  else if (Vs(r))
    l = xv(r);
  else
    throw new Error(ot(1));
  let u;
  typeof n == "function" ? u = n(t) : u = t();
  let s = La;
  i && (s = v6({
    // Enable capture of stack traces for dispatched Redux actions
    trace: !1,
    ...typeof i == "object" && i
  }));
  const c = qg(...u), f = y6(c);
  let d = typeof o == "function" ? o(f) : f();
  const v = s(...d);
  return bv(l, a, v);
}
function Nv(e) {
  const t = {}, r = [];
  let n;
  const i = {
    addCase(a, o) {
      const l = typeof a == "string" ? a : a.type;
      if (!l)
        throw new Error(ot(28));
      if (l in t)
        throw new Error(ot(29));
      return t[l] = o, i;
    },
    addAsyncThunk(a, o) {
      return o.pending && (t[a.pending.type] = o.pending), o.rejected && (t[a.rejected.type] = o.rejected), o.fulfilled && (t[a.fulfilled.type] = o.fulfilled), o.settled && r.push({
        matcher: a.settled,
        reducer: o.settled
      }), i;
    },
    addMatcher(a, o) {
      return r.push({
        matcher: a,
        reducer: o
      }), i;
    },
    addDefaultCase(a) {
      return n = a, i;
    }
  };
  return e(i), [t, r, n];
}
function b6(e) {
  return typeof e == "function";
}
function x6(e, t) {
  let [r, n, i] = Nv(t), a;
  if (b6(e))
    a = () => bf(e());
  else {
    const l = bf(e);
    a = () => l;
  }
  function o(l = a(), u) {
    let s = [r[u.type], ...n.filter(({
      matcher: c
    }) => c(u)).map(({
      reducer: c
    }) => c)];
    return s.filter((c) => !!c).length === 0 && (s = [i]), s.reduce((c, f) => {
      if (f)
        if (ir(c)) {
          const v = f(c, u);
          return v === void 0 ? c : v;
        } else {
          if (pt(c))
            return _v(c, (d) => f(d, u));
          {
            const d = f(c, u);
            if (d === void 0) {
              if (c === null)
                return c;
              throw Error("A case reducer on a non-draftable value must not return undefined");
            }
            return d;
          }
        }
      return c;
    }, l);
  }
  return o.getInitialState = a, o;
}
var w6 = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW", A6 = (e = 21) => {
  let t = "", r = e;
  for (; r--; )
    t += w6[Math.random() * 64 | 0];
  return t;
}, P6 = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
function O6(e, t) {
  return `${e}/${t}`;
}
function S6({
  creators: e
} = {}) {
  var r;
  const t = (r = e == null ? void 0 : e.asyncThunk) == null ? void 0 : r[P6];
  return function(i) {
    const {
      name: a,
      reducerPath: o = a
    } = i;
    if (!a)
      throw new Error(ot(11));
    const l = (typeof i.reducers == "function" ? i.reducers(I6()) : i.reducers) || {}, u = Object.keys(l), s = {
      sliceCaseReducersByName: {},
      sliceCaseReducersByType: {},
      actionCreators: {},
      sliceMatchers: []
    }, c = {
      addCase(b, P) {
        const w = typeof b == "string" ? b : b.type;
        if (!w)
          throw new Error(ot(12));
        if (w in s.sliceCaseReducersByType)
          throw new Error(ot(13));
        return s.sliceCaseReducersByType[w] = P, c;
      },
      addMatcher(b, P) {
        return s.sliceMatchers.push({
          matcher: b,
          reducer: P
        }), c;
      },
      exposeAction(b, P) {
        return s.actionCreators[b] = P, c;
      },
      exposeCaseReducer(b, P) {
        return s.sliceCaseReducersByName[b] = P, c;
      }
    };
    u.forEach((b) => {
      const P = l[b], w = {
        reducerName: b,
        type: O6(a, b),
        createNotation: typeof i.reducers == "function"
      };
      C6(P) ? _6(w, P, c, t) : k6(w, P, c);
    });
    function f() {
      const [b = {}, P = [], w = void 0] = typeof i.extraReducers == "function" ? Nv(i.extraReducers) : [i.extraReducers], O = {
        ...b,
        ...s.sliceCaseReducersByType
      };
      return x6(i.initialState, (E) => {
        for (let I in O)
          E.addCase(I, O[I]);
        for (let I of s.sliceMatchers)
          E.addMatcher(I.matcher, I.reducer);
        for (let I of P)
          E.addMatcher(I.matcher, I.reducer);
        w && E.addDefaultCase(w);
      });
    }
    const d = (b) => b, v = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new WeakMap();
    let y;
    function m(b, P) {
      return y || (y = f()), y(b, P);
    }
    function g() {
      return y || (y = f()), y.getInitialState();
    }
    function x(b, P = !1) {
      function w(E) {
        let I = E[b];
        return typeof I > "u" && P && (I = fa(p, w, g)), I;
      }
      function O(E = d) {
        const I = fa(v, P, () => /* @__PURE__ */ new WeakMap());
        return fa(I, E, () => {
          const _ = {};
          for (const [k, C] of Object.entries(i.selectors ?? {}))
            _[k] = E6(C, E, () => fa(p, E, g), P);
          return _;
        });
      }
      return {
        reducerPath: b,
        getSelectors: O,
        get selectors() {
          return O(w);
        },
        selectSlice: w
      };
    }
    const A = {
      name: a,
      reducer: m,
      actions: s.actionCreators,
      caseReducers: s.sliceCaseReducersByName,
      getInitialState: g,
      ...x(o),
      injectInto(b, {
        reducerPath: P,
        ...w
      } = {}) {
        const O = P ?? o;
        return b.inject({
          reducerPath: O,
          reducer: m
        }, w), {
          ...A,
          ...x(O, !0)
        };
      }
    };
    return A;
  };
}
function E6(e, t, r, n) {
  function i(a, ...o) {
    let l = t(a);
    return typeof l > "u" && n && (l = r()), e(l, ...o);
  }
  return i.unwrapped = e, i;
}
var qe = /* @__PURE__ */ S6();
function I6() {
  function e(t, r) {
    return {
      _reducerDefinitionType: "asyncThunk",
      payloadCreator: t,
      ...r
    };
  }
  return e.withTypes = () => e, {
    reducer(t) {
      return Object.assign({
        // hack so the wrapping function has the same name as the original
        // we need to create a wrapper so the `reducerDefinitionType` is not assigned to the original
        [t.name](...r) {
          return t(...r);
        }
      }[t.name], {
        _reducerDefinitionType: "reducer"
        /* reducer */
      });
    },
    preparedReducer(t, r) {
      return {
        _reducerDefinitionType: "reducerWithPrepare",
        prepare: t,
        reducer: r
      };
    },
    asyncThunk: e
  };
}
function k6({
  type: e,
  reducerName: t,
  createNotation: r
}, n, i) {
  let a, o;
  if ("reducer" in n) {
    if (r && !j6(n))
      throw new Error(ot(17));
    a = n.reducer, o = n.prepare;
  } else
    a = n;
  i.addCase(e, a).exposeCaseReducer(t, a).exposeAction(t, o ? ut(e, o) : ut(e));
}
function C6(e) {
  return e._reducerDefinitionType === "asyncThunk";
}
function j6(e) {
  return e._reducerDefinitionType === "reducerWithPrepare";
}
function _6({
  type: e,
  reducerName: t
}, r, n, i) {
  if (!i)
    throw new Error(ot(18));
  const {
    payloadCreator: a,
    fulfilled: o,
    pending: l,
    rejected: u,
    settled: s,
    options: c
  } = r, f = i(e, a, c);
  n.exposeAction(t, f), o && n.addCase(f.fulfilled, o), l && n.addCase(f.pending, l), u && n.addCase(f.rejected, u), s && n.addMatcher(f.settled, s), n.exposeCaseReducer(t, {
    fulfilled: o || da,
    pending: l || da,
    rejected: u || da,
    settled: s || da
  });
}
function da() {
}
var M6 = "task", Rv = "listener", Lv = "completed", Zs = "cancelled", T6 = `task-${Zs}`, D6 = `task-${Lv}`, Hu = `${Rv}-${Zs}`, $6 = `${Rv}-${Lv}`, Zo = class {
  constructor(e) {
    oa(this, "code");
    oa(this, "name", "TaskAbortError");
    oa(this, "message");
    this.code = e, this.message = `${M6} ${Zs} (reason: ${e})`;
  }
}, Qs = (e, t) => {
  if (typeof e != "function")
    throw new TypeError(ot(32));
}, Ha = () => {
}, zv = (e, t = Ha) => (e.catch(t), e), Bv = (e, t) => (e.addEventListener("abort", t, {
  once: !0
}), () => e.removeEventListener("abort", t)), Kr = (e) => {
  if (e.aborted)
    throw new Zo(e.reason);
};
function Wv(e, t) {
  let r = Ha;
  return new Promise((n, i) => {
    const a = () => i(new Zo(e.reason));
    if (e.aborted) {
      a();
      return;
    }
    r = Bv(e, a), t.finally(() => r()).then(n, i);
  }).finally(() => {
    r = Ha;
  });
}
var N6 = async (e, t) => {
  try {
    return await Promise.resolve(), {
      status: "ok",
      value: await e()
    };
  } catch (r) {
    return {
      status: r instanceof Zo ? "cancelled" : "rejected",
      error: r
    };
  } finally {
    t == null || t();
  }
}, Ga = (e) => (t) => zv(Wv(e, t).then((r) => (Kr(e), r))), Fv = (e) => {
  const t = Ga(e);
  return (r) => t(new Promise((n) => setTimeout(n, r)));
}, {
  assign: bn
} = Object, wf = {}, Qo = "listenerMiddleware", R6 = (e, t) => {
  const r = (n) => Bv(e, () => n.abort(e.reason));
  return (n, i) => {
    Qs(n);
    const a = new AbortController();
    r(a);
    const o = N6(async () => {
      Kr(e), Kr(a.signal);
      const l = await n({
        pause: Ga(a.signal),
        delay: Fv(a.signal),
        signal: a.signal
      });
      return Kr(a.signal), l;
    }, () => a.abort(D6));
    return i != null && i.autoJoin && t.push(o.catch(Ha)), {
      result: Ga(e)(o),
      cancel() {
        a.abort(T6);
      }
    };
  };
}, L6 = (e, t) => {
  const r = async (n, i) => {
    Kr(t);
    let a = () => {
    };
    const l = [new Promise((u, s) => {
      let c = e({
        predicate: n,
        effect: (f, d) => {
          d.unsubscribe(), u([f, d.getState(), d.getOriginalState()]);
        }
      });
      a = () => {
        c(), s();
      };
    })];
    i != null && l.push(new Promise((u) => setTimeout(u, i, null)));
    try {
      const u = await Wv(t, Promise.race(l));
      return Kr(t), u;
    } finally {
      a();
    }
  };
  return (n, i) => zv(r(n, i));
}, Kv = (e) => {
  let {
    type: t,
    actionCreator: r,
    matcher: n,
    predicate: i,
    effect: a
  } = e;
  if (t)
    i = ut(t).match;
  else if (r)
    t = r.type, i = r.match;
  else if (n)
    i = n;
  else if (!i) throw new Error(ot(21));
  return Qs(a), {
    predicate: i,
    type: t,
    effect: a
  };
}, Uv = /* @__PURE__ */ bn((e) => {
  const {
    type: t,
    predicate: r,
    effect: n
  } = Kv(e);
  return {
    id: A6(),
    effect: n,
    type: t,
    predicate: r,
    pending: /* @__PURE__ */ new Set(),
    unsubscribe: () => {
      throw new Error(ot(22));
    }
  };
}, {
  withTypes: () => Uv
}), Af = (e, t) => {
  const {
    type: r,
    effect: n,
    predicate: i
  } = Kv(t);
  return Array.from(e.values()).find((a) => (typeof r == "string" ? a.type === r : a.predicate === i) && a.effect === n);
}, Gu = (e) => {
  e.pending.forEach((t) => {
    t.abort(Hu);
  });
}, z6 = (e, t) => () => {
  for (const r of t.keys())
    Gu(r);
  e.clear();
}, Pf = (e, t, r) => {
  try {
    e(t, r);
  } catch (n) {
    setTimeout(() => {
      throw n;
    }, 0);
  }
}, Hv = /* @__PURE__ */ bn(/* @__PURE__ */ ut(`${Qo}/add`), {
  withTypes: () => Hv
}), B6 = /* @__PURE__ */ ut(`${Qo}/removeAll`), Gv = /* @__PURE__ */ bn(/* @__PURE__ */ ut(`${Qo}/remove`), {
  withTypes: () => Gv
}), W6 = (...e) => {
  console.error(`${Qo}/error`, ...e);
}, Li = (e = {}) => {
  const t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), n = (v) => {
    const p = r.get(v) ?? 0;
    r.set(v, p + 1);
  }, i = (v) => {
    const p = r.get(v) ?? 1;
    p === 1 ? r.delete(v) : r.set(v, p - 1);
  }, {
    extra: a,
    onError: o = W6
  } = e;
  Qs(o);
  const l = (v) => (v.unsubscribe = () => t.delete(v.id), t.set(v.id, v), (p) => {
    v.unsubscribe(), p != null && p.cancelActive && Gu(v);
  }), u = (v) => {
    const p = Af(t, v) ?? Uv(v);
    return l(p);
  };
  bn(u, {
    withTypes: () => u
  });
  const s = (v) => {
    const p = Af(t, v);
    return p && (p.unsubscribe(), v.cancelActive && Gu(p)), !!p;
  };
  bn(s, {
    withTypes: () => s
  });
  const c = async (v, p, y, m) => {
    const g = new AbortController(), x = L6(u, g.signal), A = [];
    try {
      v.pending.add(g), n(v), await Promise.resolve(v.effect(
        p,
        // Use assign() rather than ... to avoid extra helper functions added to bundle
        bn({}, y, {
          getOriginalState: m,
          condition: (b, P) => x(b, P).then(Boolean),
          take: x,
          delay: Fv(g.signal),
          pause: Ga(g.signal),
          extra: a,
          signal: g.signal,
          fork: R6(g.signal, A),
          unsubscribe: v.unsubscribe,
          subscribe: () => {
            t.set(v.id, v);
          },
          cancelActiveListeners: () => {
            v.pending.forEach((b, P, w) => {
              b !== g && (b.abort(Hu), w.delete(b));
            });
          },
          cancel: () => {
            g.abort(Hu), v.pending.delete(g);
          },
          throwIfCancelled: () => {
            Kr(g.signal);
          }
        })
      ));
    } catch (b) {
      b instanceof Zo || Pf(o, b, {
        raisedBy: "effect"
      });
    } finally {
      await Promise.all(A), g.abort($6), i(v), v.pending.delete(g);
    }
  }, f = z6(t, r);
  return {
    middleware: (v) => (p) => (y) => {
      if (!wv(y))
        return p(y);
      if (Hv.match(y))
        return u(y.payload);
      if (B6.match(y)) {
        f();
        return;
      }
      if (Gv.match(y))
        return s(y.payload);
      let m = v.getState();
      const g = () => {
        if (m === wf)
          throw new Error(ot(23));
        return m;
      };
      let x;
      try {
        if (x = p(y), t.size > 0) {
          const A = v.getState(), b = Array.from(t.values());
          for (const P of b) {
            let w = !1;
            try {
              w = P.predicate(y, A, m);
            } catch (O) {
              w = !1, Pf(o, O, {
                raisedBy: "predicate"
              });
            }
            w && c(P, y, v, g);
          }
        }
      } finally {
        m = wf;
      }
      return x;
    },
    startListening: u,
    stopListening: s,
    clearListeners: f
  };
};
function ot(e) {
  return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var F6 = {
  layoutType: "horizontal",
  width: 0,
  height: 0,
  margin: {
    top: 5,
    right: 5,
    bottom: 5,
    left: 5
  },
  scale: 1
}, Vv = qe({
  name: "chartLayout",
  initialState: F6,
  reducers: {
    setLayout(e, t) {
      e.layoutType = t.payload;
    },
    setChartSize(e, t) {
      e.width = t.payload.width, e.height = t.payload.height;
    },
    setMargin(e, t) {
      var r, n, i, a;
      e.margin.top = (r = t.payload.top) !== null && r !== void 0 ? r : 0, e.margin.right = (n = t.payload.right) !== null && n !== void 0 ? n : 0, e.margin.bottom = (i = t.payload.bottom) !== null && i !== void 0 ? i : 0, e.margin.left = (a = t.payload.left) !== null && a !== void 0 ? a : 0;
    },
    setScale(e, t) {
      e.scale = t.payload;
    }
  }
}), Jo = Vv.actions, K6 = Jo.setMargin, U6 = Jo.setLayout, H6 = Jo.setChartSize, G6 = Jo.setScale, V6 = Vv.reducer;
function Yv(e, t, r) {
  return Array.isArray(e) && e && t + r !== 0 ? e.slice(t, r + 1) : e;
}
function Y(e) {
  return Number.isFinite(e);
}
function Kt(e) {
  return typeof e == "number" && e > 0 && Number.isFinite(e);
}
function Of(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function et(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Of(Object(r), !0).forEach(function(n) {
      Y6(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Of(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Y6(e, t, r) {
  return (t = q6(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function q6(e) {
  var t = X6(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function X6(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function J(e, t, r) {
  return ve(e) || ve(t) ? r : Ft(t) ? Wt(e, t, r) : typeof t == "function" ? t(e) : r;
}
var Z6 = (e, t, r) => {
  if (t && r) {
    var n = r.width, i = r.height, a = t.align, o = t.verticalAlign, l = t.layout, u = t.position, s = t.offset, c = s === void 0 ? 0 : s;
    if (u != null) {
      if (ry(u)) {
        if (u === "top" && R(e.top))
          return et(et({}, e), {}, {
            top: e.top + (i || 0) + c
          });
        if (u === "bottom" && R(e.bottom))
          return et(et({}, e), {}, {
            bottom: e.bottom + (i || 0) + c
          });
        if (u === "left" && R(e.left))
          return et(et({}, e), {}, {
            left: e.left + (n || 0) + c
          });
        if (u === "right" && R(e.right))
          return et(et({}, e), {}, {
            right: e.right + (n || 0) + c
          });
      }
      return e;
    }
    if ((l === "vertical" || l === "horizontal" && o === "middle") && a !== "center" && R(e[a]))
      return et(et({}, e), {}, {
        [a]: e[a] + (n || 0)
      });
    if ((l === "horizontal" || l === "vertical" && a === "center") && o !== "middle" && R(e[o]))
      return et(et({}, e), {}, {
        [o]: e[o] + (i || 0)
      });
  }
  return e;
}, kt = (e, t) => e === "horizontal" && t === "xAxis" || e === "vertical" && t === "yAxis" || e === "centric" && t === "angleAxis" || e === "radial" && t === "radiusAxis", qv = (e, t, r, n) => {
  if (n)
    return e.map((l) => l.coordinate);
  var i, a, o = e.map((l) => (l.coordinate === t && (i = !0), l.coordinate === r && (a = !0), l.coordinate));
  return i || o.push(t), a || o.push(r), o;
}, Xv = (e, t, r) => {
  if (!e)
    return null;
  var n = e.duplicateDomain, i = e.type, a = e.range, o = e.scale, l = e.realScaleType, u = e.isCategorical, s = e.categoricalDomain, c = e.tickCount, f = e.ticks, d = e.niceTicks, v = e.axisType;
  if (!o)
    return null;
  var p = l === "scaleBand" && o.bandwidth ? o.bandwidth() / 2 : 2, y = i === "category" && o.bandwidth ? o.bandwidth() / p : 0;
  if (y = v === "angleAxis" && a && a.length >= 2 ? Ne(a[0] - a[1]) * 2 * y : y, f || d) {
    var m = (f || d || []).map((g, x) => {
      var A = n ? n.indexOf(g) : g, b = o.map(A);
      return Y(b) ? {
        // If the scaleContent is not a number, the coordinate will be NaN.
        // That could be the case for example with a PointScale and a string as domain.
        coordinate: b + y,
        value: g,
        offset: y,
        index: x
      } : null;
    }).filter(Xe);
    return m;
  }
  return u && s ? s.map((g, x) => {
    var A = o.map(g);
    return Y(A) ? {
      coordinate: A + y,
      value: g,
      index: x,
      offset: y
    } : null;
  }).filter(Xe) : o.ticks && c != null ? o.ticks(c).map((g, x) => {
    var A = o.map(g);
    return Y(A) ? {
      coordinate: A + y,
      value: g,
      index: x,
      offset: y
    } : null;
  }).filter(Xe) : o.domain().map((g, x) => {
    var A = o.map(g);
    return Y(A) ? {
      coordinate: A + y,
      // @ts-expect-error can't use Date as an index
      value: n ? n[g] : g,
      index: x,
      offset: y
    } : null;
  }).filter(Xe);
}, Q6 = (e, t) => {
  if (!t || t.length !== 2 || !R(t[0]) || !R(t[1]))
    return e;
  var r = Math.min(t[0], t[1]), n = Math.max(t[0], t[1]), i = [e[0], e[1]];
  return (!R(e[0]) || e[0] < r) && (i[0] = r), (!R(e[1]) || e[1] > n) && (i[1] = n), i[0] > n && (i[0] = n), i[1] < r && (i[1] = r), i;
}, J6 = (e) => {
  var t, r = e.length;
  if (!(r <= 0)) {
    var n = (t = e[0]) === null || t === void 0 ? void 0 : t.length;
    if (!(n == null || n <= 0))
      for (var i = 0; i < n; ++i)
        for (var a = 0, o = 0, l = 0; l < r; ++l) {
          var u = e[l], s = u == null ? void 0 : u[i];
          if (s != null) {
            var c = s[1], f = s[0], d = Et(c) ? f : c;
            d >= 0 ? (s[0] = a, a += d, s[1] = a) : (s[0] = o, o += d, s[1] = o);
          }
        }
  }
}, e7 = (e) => {
  var t, r = e.length;
  if (!(r <= 0)) {
    var n = (t = e[0]) === null || t === void 0 ? void 0 : t.length;
    if (!(n == null || n <= 0))
      for (var i = 0; i < n; ++i)
        for (var a = 0, o = 0; o < r; ++o) {
          var l = e[o], u = l == null ? void 0 : l[i];
          if (u != null) {
            var s = Et(u[1]) ? u[0] : u[1];
            s >= 0 ? (u[0] = a, a += s, u[1] = a) : (u[0] = 0, u[1] = 0);
          }
        }
  }
}, t7 = {
  sign: J6,
  // @ts-expect-error definitelytyped types are incorrect
  expand: Ay,
  // @ts-expect-error definitelytyped types are incorrect
  none: Yr,
  // @ts-expect-error definitelytyped types are incorrect
  silhouette: Py,
  // @ts-expect-error definitelytyped types are incorrect
  wiggle: Oy,
  positive: e7
}, r7 = (e, t, r) => {
  var n, i = (n = t7[r]) !== null && n !== void 0 ? n : Yr, a = wy().keys(t).value((l, u) => Number(J(l, u, 0))).order(Mu).offset(i), o = a(e);
  return o.forEach((l, u) => {
    l.forEach((s, c) => {
      var f = J(e[c], t[u], 0);
      Array.isArray(f) && f.length === 2 && R(f[0]) && R(f[1]) && (s[0] = f[0], s[1] = f[1]);
    });
  }), o;
};
function Zv(e) {
  return e == null ? void 0 : String(e);
}
function Va(e) {
  var t = e.axis, r = e.ticks, n = e.bandSize, i = e.entry, a = e.index, o = e.dataKey;
  if (t.type === "category") {
    if (!t.allowDuplicatedCategory && t.dataKey && !ve(i[t.dataKey])) {
      var l = S3(r, "value", i[t.dataKey]);
      if (l)
        return l.coordinate + n / 2;
    }
    return r != null && r[a] ? r[a].coordinate + n / 2 : null;
  }
  var u = J(i, ve(o) ? t.dataKey : o), s = t.scale.map(u);
  return R(s) ? s : null;
}
var Sf = (e) => {
  var t = e.axis, r = e.ticks, n = e.offset, i = e.bandSize, a = e.entry, o = e.index;
  if (t.type === "category")
    return r[o] ? r[o].coordinate + n : null;
  var l = J(a, t.dataKey, t.scale.domain()[o]);
  if (ve(l))
    return null;
  var u = t.scale.map(l);
  return R(u) ? u - i / 2 + n : null;
}, n7 = (e) => {
  var t = e.numericAxis, r = t.scale.domain();
  if (t.type === "number") {
    var n = Math.min(r[0], r[1]), i = Math.max(r[0], r[1]);
    return n <= 0 && i >= 0 ? 0 : i < 0 ? i : n;
  }
  return r[0];
}, i7 = (e) => {
  var t = e.flat(2).filter(R);
  return [Math.min(...t), Math.max(...t)];
}, a7 = (e) => [e[0] === 1 / 0 ? 0 : e[0], e[1] === -1 / 0 ? 0 : e[1]], o7 = (e, t, r) => {
  if (!(e == null || Object.keys(e).length === 0))
    return a7(Object.keys(e).reduce((n, i) => {
      var a = e[i];
      if (!a)
        return n;
      var o = a.stackedData, l = o.reduce((u, s) => {
        var c = Yv(s, t, r), f = i7(c);
        return !Y(f[0]) || !Y(f[1]) ? u : [Math.min(u[0], f[0]), Math.max(u[1], f[1])];
      }, [1 / 0, -1 / 0]);
      return [Math.min(l[0], n[0]), Math.max(l[1], n[1])];
    }, [1 / 0, -1 / 0]));
}, Ef = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, If = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, xr = (e, t, r) => {
  if (e && e.scale && e.scale.bandwidth) {
    var n = e.scale.bandwidth();
    if (!r || n > 0)
      return n;
  }
  if (e && t && t.length >= 2) {
    for (var i = Ko(t, (y) => y.coordinate), a = [], o = 0, l = 1, u = i.length; l < u; l++) {
      var s, c, f = (((s = i[l]) === null || s === void 0 ? void 0 : s.coordinate) || 0) - (((c = i[l - 1]) === null || c === void 0 ? void 0 : c.coordinate) || 0);
      a.push(f), o = Math.max(f, o);
    }
    var d = o * 1e-4, v = 1 / 0;
    for (var p of a)
      p > d && (v = Math.min(p, v));
    return v === 1 / 0 ? 0 : v;
  }
  return r ? void 0 : 0;
};
function kf(e) {
  var t = e.tooltipEntrySettings, r = e.dataKey, n = e.payload, i = e.value, a = e.name;
  return et(et({}, t), {}, {
    dataKey: r,
    payload: n,
    value: i,
    name: a
  });
}
function Or(e, t) {
  if (e != null)
    return String(e);
  if (typeof t == "string")
    return t;
}
var l7 = (e, t) => {
  if (t === "horizontal")
    return e.relativeX;
  if (t === "vertical")
    return e.relativeY;
}, u7 = (e, t) => t === "centric" ? e.angle : e.radius, ur = (e) => e.layout.width, sr = (e) => e.layout.height, s7 = (e) => e.layout.scale, Qv = (e) => e.layout.margin, el = S((e) => e.cartesianAxis.xAxis, (e) => Object.values(e)), tl = S((e) => e.cartesianAxis.yAxis, (e) => Object.values(e)), Jv = "data-recharts-item-index", eh = "data-recharts-item-id", zi = 60, Js = 30;
function Cf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function va(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Cf(Object(r), !0).forEach(function(n) {
      c7(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Cf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function c7(e, t, r) {
  return (t = f7(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function f7(e) {
  var t = d7(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function d7(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var v7 = (e) => e.brush.height;
function h7(e) {
  var t = tl(e);
  return t.reduce((r, n) => {
    if (n.orientation === "left" && !n.mirror && !n.hide) {
      var i = typeof n.width == "number" ? n.width : zi;
      return r + i;
    }
    return r;
  }, 0);
}
function p7(e) {
  var t = tl(e);
  return t.reduce((r, n) => {
    if (n.orientation === "right" && !n.mirror && !n.hide) {
      var i = typeof n.width == "number" ? n.width : zi;
      return r + i;
    }
    return r;
  }, 0);
}
function m7(e) {
  var t = el(e);
  return t.reduce((r, n) => {
    if (n.orientation === "top" && !n.mirror && !n.hide) {
      var i = typeof n.height == "number" ? n.height : Js;
      return r + i;
    }
    return r;
  }, 0);
}
function y7(e) {
  var t = el(e);
  return t.reduce((r, n) => {
    if (n.orientation === "bottom" && !n.mirror && !n.hide) {
      var i = typeof n.height == "number" ? n.height : Js;
      return r + i;
    }
    return r;
  }, 0);
}
var Me = S([ur, sr, Qv, v7, h7, p7, m7, y7, gv, Lg], (e, t, r, n, i, a, o, l, u, s) => {
  var c = {
    left: (r.left || 0) + i,
    right: (r.right || 0) + a
  }, f = {
    top: (r.top || 0) + o,
    bottom: (r.bottom || 0) + l
  }, d = va(va({}, f), c), v = d.bottom;
  d.bottom += n, d = Z6(d, u, s);
  var p = e - d.left - d.right, y = t - d.top - d.bottom;
  return va(va({
    brushBottom: v
  }, d), {}, {
    // never return negative values for height and width
    width: Math.max(p, 0),
    height: Math.max(y, 0)
  });
}), g7 = S(Me, (e) => ({
  x: e.left,
  y: e.top,
  width: e.width,
  height: e.height
})), ec = S(ur, sr, (e, t) => ({
  x: 0,
  y: 0,
  width: e,
  height: t
})), b7 = /* @__PURE__ */ h.createContext(null), Le = () => h.useContext(b7) != null, rl = (e) => e.brush, nl = S([rl, Me, Qv], (e, t, r) => ({
  height: e.height,
  x: R(e.x) ? e.x : t.left,
  y: R(e.y) ? e.y : t.top + t.height + t.brushBottom - ((r == null ? void 0 : r.bottom) || 0),
  width: R(e.width) ? e.width : t.width
}));
function x7(e, t, { signal: r, edges: n } = {}) {
  let i, a = null;
  const o = n != null && n.includes("leading"), l = n == null || n.includes("trailing"), u = () => {
    a !== null && (e.apply(i, a), i = void 0, a = null);
  }, s = () => {
    l && u(), v();
  };
  let c = null;
  const f = () => {
    c != null && clearTimeout(c), c = setTimeout(() => {
      c = null, s();
    }, t);
  }, d = () => {
    c !== null && (clearTimeout(c), c = null);
  }, v = () => {
    d(), i = void 0, a = null;
  }, p = () => {
    u();
  }, y = function(...m) {
    if (r != null && r.aborted) return;
    i = this, a = m;
    const g = c == null;
    f(), o && g && u();
  };
  return y.schedule = f, y.cancel = v, y.flush = p, r == null || r.addEventListener("abort", v, { once: !0 }), y;
}
function w7(e, t = 0, r = {}) {
  typeof r != "object" && (r = {});
  const { leading: n = !1, trailing: i = !0, maxWait: a } = r, o = Array(2);
  n && (o[0] = "leading"), i && (o[1] = "trailing");
  let l, u = null;
  const s = x7(function(...d) {
    l = e.apply(this, d), u = null;
  }, t, { edges: o }), c = function(...d) {
    return a != null && (u === null && (u = Date.now()), Date.now() - u >= a) ? ((n || i) && (l = e.apply(this, d)), u = Date.now(), s.cancel(), s.schedule(), l) : (s.apply(this, d), l);
  }, f = () => (s.flush(), l);
  return c.cancel = s.cancel, c.flush = f, c;
}
function A7(e, t = 0, r = {}) {
  const { leading: n = !0, trailing: i = !0 } = r;
  return w7(e, t, {
    leading: n,
    maxWait: t,
    trailing: i
  });
}
var Ya = function(t, r) {
  for (var n = arguments.length, i = new Array(n > 2 ? n - 2 : 0), a = 2; a < n; a++)
    i[a - 2] = arguments[a];
  if (typeof console < "u" && console.warn && (r === void 0 && console.warn("LogUtils requires an error message argument"), !t))
    if (r === void 0)
      console.warn("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
    else {
      var o = 0;
      console.warn(r.replace(/%s/g, () => i[o++]));
    }
}, Rt = {
  width: "100%",
  height: "100%",
  debounce: 0,
  minWidth: 0,
  initialDimension: {
    width: -1,
    height: -1
  }
}, th = (e, t, r) => {
  var n = r.width, i = n === void 0 ? Rt.width : n, a = r.height, o = a === void 0 ? Rt.height : a, l = r.aspect, u = r.maxHeight, s = Vr(i) ? e : Number(i), c = Vr(o) ? t : Number(o);
  return l && l > 0 && (s ? c = s / l : c && (s = c * l), u && c != null && c > u && (c = u)), {
    calculatedWidth: s,
    calculatedHeight: c
  };
}, P7 = {
  width: 0,
  height: 0,
  overflow: "visible"
}, O7 = {
  width: 0,
  overflowX: "visible"
}, S7 = {
  height: 0,
  overflowY: "visible"
}, E7 = {}, I7 = (e) => {
  var t = e.width, r = e.height, n = Vr(t), i = Vr(r);
  return n && i ? P7 : n ? O7 : i ? S7 : E7;
};
function k7(e) {
  var t = e.width, r = e.height, n = e.aspect, i = t, a = r;
  return i === void 0 && a === void 0 ? (i = Rt.width, a = Rt.height) : i === void 0 ? i = n && n > 0 ? void 0 : Rt.width : a === void 0 && (a = n && n > 0 ? void 0 : Rt.height), {
    width: i,
    height: a
  };
}
var C7 = ["aspect", "initialDimension", "width", "height", "minWidth", "minHeight", "maxHeight", "children", "debounce", "id", "className", "onResize", "style"];
function qa() {
  return qa = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, qa.apply(null, arguments);
}
function jf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function _f(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? jf(Object(r), !0).forEach(function(n) {
      j7(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : jf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function j7(e, t, r) {
  return (t = _7(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function _7(e) {
  var t = M7(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function M7(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function T7(e, t) {
  return R7(e) || N7(e, t) || $7(e, t) || D7();
}
function D7() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function $7(e, t) {
  if (e) {
    if (typeof e == "string") return Mf(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Mf(e, t) : void 0;
  }
}
function Mf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function N7(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function R7(e) {
  if (Array.isArray(e)) return e;
}
function L7(e, t) {
  if (e == null) return {};
  var r, n, i = z7(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function z7(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var rh = /* @__PURE__ */ h.createContext(Rt.initialDimension);
function B7(e) {
  return Kt(e.width) && Kt(e.height);
}
function nh(e) {
  var t = e.children, r = e.width, n = e.height, i = h.useMemo(() => ({
    width: r,
    height: n
  }), [r, n]);
  return B7(i) ? /* @__PURE__ */ h.createElement(rh.Provider, {
    value: i
  }, t) : null;
}
var tc = () => h.useContext(rh), W7 = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = e.aspect, n = e.initialDimension, i = n === void 0 ? Rt.initialDimension : n, a = e.width, o = e.height, l = e.minWidth, u = l === void 0 ? Rt.minWidth : l, s = e.minHeight, c = e.maxHeight, f = e.children, d = e.debounce, v = d === void 0 ? Rt.debounce : d, p = e.id, y = e.className, m = e.onResize, g = e.style, x = g === void 0 ? {} : g, A = L7(e, C7), b = h.useRef(null), P = h.useRef();
  P.current = m, h.useImperativeHandle(t, () => b.current);
  var w = h.useState({
    containerWidth: i.width,
    containerHeight: i.height
  }), O = T7(w, 2), E = O[0], I = O[1], _ = h.useCallback((D, z) => {
    I((L) => {
      var K = Math.round(D), U = Math.round(z);
      return L.containerWidth === K && L.containerHeight === U ? L : {
        containerWidth: K,
        containerHeight: U
      };
    });
  }, []);
  h.useEffect(() => {
    if (b.current == null || typeof ResizeObserver > "u")
      return Pr;
    var D = (ee) => {
      var ie, Z = ee[0];
      if (Z != null) {
        var Se = Z.contentRect, Ee = Se.width, wt = Se.height;
        _(Ee, wt), (ie = P.current) === null || ie === void 0 || ie.call(P, Ee, wt);
      }
    };
    v > 0 && (D = A7(D, v, {
      trailing: !0,
      leading: !1
    }));
    var z = new ResizeObserver(D), L = b.current.getBoundingClientRect(), K = L.width, U = L.height;
    return _(K, U), z.observe(b.current), () => {
      z.disconnect();
    };
  }, [_, v]);
  var k = E.containerWidth, C = E.containerHeight;
  Ya(!r || r > 0, "The aspect(%s) must be greater than zero.", r);
  var $ = th(k, C, {
    width: a,
    height: o,
    aspect: r,
    maxHeight: c
  }), M = $.calculatedWidth, j = $.calculatedHeight;
  return Ya(k < 0 || C < 0 || M != null && M > 0 || j != null && j > 0, `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`, M, j, a, o, u, s, r), /* @__PURE__ */ h.createElement("div", qa({
    id: p ? "".concat(p) : void 0,
    className: ne("recharts-responsive-container", y),
    style: _f(_f({}, x), {}, {
      width: a,
      height: o,
      minWidth: u,
      minHeight: s,
      maxHeight: c
    }),
    ref: b
  }, A), /* @__PURE__ */ h.createElement("div", {
    style: I7({
      width: a,
      height: o
    })
  }, /* @__PURE__ */ h.createElement(nh, {
    width: M,
    height: j
  }, f)));
}), rc = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = tc();
  if (Kt(r.width) && Kt(r.height))
    return e.children;
  var n = k7({
    width: e.width,
    height: e.height,
    aspect: e.aspect
  }), i = n.width, a = n.height, o = th(void 0, void 0, {
    width: i,
    height: a,
    aspect: e.aspect,
    maxHeight: e.maxHeight
  }), l = o.calculatedWidth, u = o.calculatedHeight;
  return R(l) && R(u) ? /* @__PURE__ */ h.createElement(nh, {
    width: l,
    height: u
  }, e.children) : /* @__PURE__ */ h.createElement(W7, qa({}, e, {
    width: i,
    height: a,
    ref: t
  }));
}), il = () => {
  var e, t = Le(), r = B(g7), n = B(nl), i = (e = B(rl)) === null || e === void 0 ? void 0 : e.padding;
  return !t || !n || !i ? r : {
    width: n.width - i.left - i.right,
    height: n.height - i.top - i.bottom,
    x: i.left,
    y: i.top
  };
}, F7 = {
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  width: 0,
  height: 0,
  brushBottom: 0
}, ih = () => {
  var e;
  return (e = B(Me)) !== null && e !== void 0 ? e : F7;
}, ah = () => B(ur), oh = () => B(sr), X = (e) => e.layout.layoutType, Sr = () => B(X), nc = () => {
  var e = Sr();
  if (e === "horizontal" || e === "vertical")
    return e;
}, ic = (e) => {
  var t = e.layout.layoutType;
  if (t === "centric" || t === "radial")
    return t;
}, K7 = () => B(ic), U7 = () => {
  var e = Sr();
  return e !== void 0;
}, Bi = (e) => {
  var t = le(), r = Le(), n = e.width, i = e.height, a = tc(), o = n, l = i;
  return a && (o = a.width > 0 ? a.width : n, l = a.height > 0 ? a.height : i), h.useEffect(() => {
    !r && Kt(o) && Kt(l) && t(H6({
      width: o,
      height: l
    }));
  }, [t, r, o, l]), null;
}, H7 = {
  settings: {
    layout: "horizontal",
    align: "center",
    verticalAlign: "bottom",
    itemSorter: "value",
    position: void 0,
    offset: 0
  },
  size: {
    width: 0,
    height: 0
  },
  payload: []
}, lh = qe({
  name: "legend",
  initialState: H7,
  reducers: {
    setLegendSize(e, t) {
      e.size.width = t.payload.width, e.size.height = t.payload.height;
    },
    setLegendSettings(e, t) {
      e.settings.align = t.payload.align, e.settings.layout = t.payload.layout, e.settings.verticalAlign = t.payload.verticalAlign, e.settings.itemSorter = t.payload.itemSorter, e.settings.position = t.payload.position, e.settings.offset = t.payload.offset;
    },
    addLegendPayload: {
      reducer(e, t) {
        e.payload.push(te(t.payload));
      },
      prepare: fe()
    },
    replaceLegendPayload: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, i = r.next, a = ft(e).payload.indexOf(te(n));
        a > -1 && (e.payload[a] = te(i));
      },
      prepare: fe()
    },
    removeLegendPayload: {
      reducer(e, t) {
        var r = ft(e).payload.indexOf(te(t.payload));
        r > -1 && e.payload.splice(r, 1);
      },
      prepare: fe()
    }
  }
}), Wi = lh.actions;
Wi.setLegendSize;
Wi.setLegendSettings;
var uh = Wi.addLegendPayload, sh = Wi.replaceLegendPayload, ch = Wi.removeLegendPayload, G7 = lh.reducer, V7 = {};
/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fi = h;
function Y7(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var q7 = typeof Object.is == "function" ? Object.is : Y7, X7 = Fi.useSyncExternalStore, Z7 = Fi.useRef, Q7 = Fi.useEffect, J7 = Fi.useMemo, e8 = Fi.useDebugValue;
V7.useSyncExternalStoreWithSelector = function(e, t, r, n, i) {
  var a = Z7(null);
  if (a.current === null) {
    var o = { hasValue: !1, value: null };
    a.current = o;
  } else o = a.current;
  a = J7(
    function() {
      function u(v) {
        if (!s) {
          if (s = !0, c = v, v = n(v), i !== void 0 && o.hasValue) {
            var p = o.value;
            if (i(p, v))
              return f = p;
          }
          return f = v;
        }
        if (p = f, q7(c, v)) return p;
        var y = n(v);
        return i !== void 0 && i(p, y) ? (c = v, p) : (c = v, f = y);
      }
      var s = !1, c, f, d = r === void 0 ? null : r;
      return [
        function() {
          return u(t());
        },
        d === null ? void 0 : function() {
          return u(d());
        }
      ];
    },
    [t, r, n, i]
  );
  var l = X7(e, a[0], a[1]);
  return Q7(
    function() {
      o.hasValue = !0, o.value = l;
    },
    [l]
  ), e8(l), l;
};
function t8(e) {
  e();
}
function r8() {
  let e = null, t = null;
  return {
    clear() {
      e = null, t = null;
    },
    notify() {
      t8(() => {
        let r = e;
        for (; r; )
          r.callback(), r = r.next;
      });
    },
    get() {
      const r = [];
      let n = e;
      for (; n; )
        r.push(n), n = n.next;
      return r;
    },
    subscribe(r) {
      let n = !0;
      const i = t = {
        callback: r,
        next: null,
        prev: t
      };
      return i.prev ? i.prev.next = i : e = i, function() {
        !n || e === null || (n = !1, i.next ? i.next.prev = i.prev : t = i.prev, i.prev ? i.prev.next = i.next : e = i.next);
      };
    }
  };
}
var Tf = {
  notify() {
  },
  get: () => []
};
function n8(e, t) {
  let r, n = Tf, i = 0, a = !1;
  function o(y) {
    c();
    const m = n.subscribe(y);
    let g = !1;
    return () => {
      g || (g = !0, m(), f());
    };
  }
  function l() {
    n.notify();
  }
  function u() {
    p.onStateChange && p.onStateChange();
  }
  function s() {
    return a;
  }
  function c() {
    i++, r || (r = e.subscribe(u), n = r8());
  }
  function f() {
    i--, r && i === 0 && (r(), r = void 0, n.clear(), n = Tf);
  }
  function d() {
    a || (a = !0, c());
  }
  function v() {
    a && (a = !1, f());
  }
  const p = {
    addNestedSub: o,
    notifyNestedSubs: l,
    handleChangeWrapper: u,
    isSubscribed: s,
    trySubscribe: d,
    tryUnsubscribe: v,
    getListeners: () => n
  };
  return p;
}
var i8 = () => typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", a8 = /* @__PURE__ */ i8(), o8 = () => typeof navigator < "u" && navigator.product === "ReactNative", l8 = /* @__PURE__ */ o8(), u8 = () => a8 || l8 ? h.useLayoutEffect : h.useEffect, s8 = /* @__PURE__ */ u8();
function Df(e, t) {
  return e === t ? e !== 0 || t !== 0 || 1 / e === 1 / t : e !== e && t !== t;
}
function c8(e, t) {
  if (Df(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  const r = Object.keys(e), n = Object.keys(t);
  if (r.length !== n.length) return !1;
  for (let i = 0; i < r.length; i++)
    if (!Object.prototype.hasOwnProperty.call(t, r[i]) || !Df(e[r[i]], t[r[i]]))
      return !1;
  return !0;
}
var tu = /* @__PURE__ */ Symbol.for("react-redux-context"), ru = typeof globalThis < "u" ? globalThis : (
  /* fall back to a per-module scope (pre-8.1 behaviour) if `globalThis` is not available */
  {}
);
function f8() {
  if (!h.createContext) return {};
  const e = ru[tu] ?? (ru[tu] = /* @__PURE__ */ new Map());
  let t = e.get(h.createContext);
  return t || (t = h.createContext(
    null
  ), e.set(h.createContext, t)), t;
}
var d8 = /* @__PURE__ */ f8();
function v8(e) {
  const { children: t, context: r, serverState: n, store: i } = e, a = h.useMemo(() => {
    const u = n8(i);
    return {
      store: i,
      subscription: u,
      getServerState: n ? () => n : void 0
    };
  }, [i, n]), o = h.useMemo(() => i.getState(), [i]);
  s8(() => {
    const { subscription: u } = a;
    return u.onStateChange = u.notifyNestedSubs, u.trySubscribe(), o !== i.getState() && u.notifyNestedSubs(), () => {
      u.tryUnsubscribe(), u.onStateChange = void 0;
    };
  }, [a, o]);
  const l = r || d8;
  return /* @__PURE__ */ h.createElement(l.Provider, { value: a }, t);
}
var h8 = v8, p8 = /* @__PURE__ */ new Set([
  "axisLine",
  "tickLine",
  "activeBar",
  "activeDot",
  "activeLabel",
  "activeShape",
  "allowEscapeViewBox",
  "background",
  "cursor",
  "dot",
  "label",
  "line",
  "margin",
  "padding",
  "position",
  "shape",
  "style",
  "tick",
  "wrapperStyle",
  // radius can be an array of 4 numbers, easy to compare shallowly
  "radius",
  "throttledEvents"
]);
function m8(e, t) {
  return e == null && t == null ? !0 : typeof e == "number" && typeof t == "number" ? e === t || e !== e && t !== t : e === t;
}
function Dn(e, t) {
  var r = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)]);
  for (var n of r)
    if (p8.has(n)) {
      if (e[n] == null && t[n] == null)
        continue;
      if (!c8(e[n], t[n]))
        return !1;
    } else if (!m8(e[n], t[n]))
      return !1;
  return !0;
}
function Vu() {
  return Vu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Vu.apply(null, arguments);
}
function $f(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Gn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? $f(Object(r), !0).forEach(function(n) {
      y8(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : $f(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function y8(e, t, r) {
  return (t = g8(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function g8(e) {
  var t = b8(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function b8(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function x8(e, t) {
  return O8(e) || P8(e, t) || A8(e, t) || w8();
}
function w8() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function A8(e, t) {
  if (e) {
    if (typeof e == "string") return Nf(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Nf(e, t) : void 0;
  }
}
function Nf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function P8(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function O8(e) {
  if (Array.isArray(e)) return e;
}
function S8(e) {
  return Array.isArray(e) && Ft(e[0]) && Ft(e[1]) ? e.join(" ~ ") : e;
}
var ln = {
  separator: " : ",
  contentStyle: {
    margin: 0,
    padding: 10,
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    whiteSpace: "nowrap"
  },
  itemStyle: {
    display: "block",
    paddingTop: 4,
    paddingBottom: 4,
    color: "#000"
  },
  labelStyle: {},
  accessibilityLayer: !1
};
function E8(e, t) {
  return t == null ? e : Ko(e, t);
}
var I8 = (e) => {
  var t = e.separator, r = t === void 0 ? ln.separator : t, n = e.contentStyle, i = e.itemStyle, a = e.labelStyle, o = a === void 0 ? ln.labelStyle : a, l = e.payload, u = e.formatter, s = e.itemSorter, c = e.wrapperClassName, f = e.labelClassName, d = e.label, v = e.labelFormatter, p = e.accessibilityLayer, y = p === void 0 ? ln.accessibilityLayer : p, m = () => {
    if (l && l.length) {
      var E = {
        padding: 0,
        margin: 0
      }, I = E8(l, s), _ = I.map((k, C) => {
        if (!k || k.type === "none")
          return null;
        var $ = k.formatter || u || S8, M = k.value, j = k.name, D = M, z = j;
        if ($) {
          var L = $(M, j, k, C, l);
          if (Array.isArray(L)) {
            var K = x8(L, 2);
            D = K[0], z = K[1];
          } else if (L != null)
            D = L;
          else
            return null;
        }
        var U = Gn(Gn({}, ln.itemStyle), {}, {
          color: k.color || ln.itemStyle.color
        }, i);
        return /* @__PURE__ */ h.createElement("li", {
          className: "recharts-tooltip-item",
          key: "tooltip-item-".concat(C),
          style: U
        }, Ft(z) ? /* @__PURE__ */ h.createElement("span", {
          className: "recharts-tooltip-item-name"
        }, z) : null, Ft(z) ? /* @__PURE__ */ h.createElement("span", {
          className: "recharts-tooltip-item-separator"
        }, r) : null, /* @__PURE__ */ h.createElement("span", {
          className: "recharts-tooltip-item-value"
        }, D), /* @__PURE__ */ h.createElement("span", {
          className: "recharts-tooltip-item-unit"
        }, k.unit || ""));
      });
      return /* @__PURE__ */ h.createElement("ul", {
        className: "recharts-tooltip-item-list",
        style: E
      }, _);
    }
    return null;
  }, g = Gn(Gn({}, ln.contentStyle), n), x = Gn({
    margin: 0
  }, o), A = !ve(d), b = A ? d : "", P = ne("recharts-default-tooltip", c), w = ne("recharts-tooltip-label", f);
  A && v && l !== void 0 && l !== null && (b = v(d, l));
  var O = y ? {
    role: "status",
    "aria-live": "assertive"
  } : {};
  return /* @__PURE__ */ h.createElement("div", Vu({
    className: P,
    style: g
  }, O), /* @__PURE__ */ h.createElement("p", {
    className: w,
    style: x
  }, /* @__PURE__ */ h.isValidElement(b) ? b : "".concat(b)), m());
}, Vn = "recharts-tooltip-wrapper", k8 = {
  visibility: "hidden"
};
function C8(e) {
  var t = e.coordinate, r = e.translateX, n = e.translateY;
  return ne(Vn, {
    ["".concat(Vn, "-right")]: R(r) && t && R(t.x) && r >= t.x,
    ["".concat(Vn, "-left")]: R(r) && t && R(t.x) && r < t.x,
    ["".concat(Vn, "-bottom")]: R(n) && t && R(t.y) && n >= t.y,
    ["".concat(Vn, "-top")]: R(n) && t && R(t.y) && n < t.y
  });
}
function Rf(e) {
  var t = e.allowEscapeViewBox, r = e.coordinate, n = e.key, i = e.offset, a = e.position, o = e.reverseDirection, l = e.tooltipDimension, u = e.viewBox, s = e.viewBoxDimension;
  if (a && R(a[n]))
    return a[n];
  var c = r[n] - l - (i > 0 ? i : 0), f = r[n] + i;
  if (t[n])
    return o[n] ? c : f;
  var d = u[n];
  if (d == null)
    return 0;
  if (o[n]) {
    var v = c, p = d;
    return v < p ? Math.max(f, d) : Math.max(c, d);
  }
  if (s == null)
    return 0;
  var y = f + l, m = d + s;
  return y > m ? Math.max(c, d) : Math.max(f, d);
}
function j8(e) {
  var t = e.translateX, r = e.translateY, n = e.useTranslate3d;
  return {
    transform: n ? "translate3d(".concat(t, "px, ").concat(r, "px, 0)") : "translate(".concat(t, "px, ").concat(r, "px)")
  };
}
function _8(e) {
  var t = e.allowEscapeViewBox, r = e.coordinate, n = e.offsetTop, i = e.offsetLeft, a = e.position, o = e.reverseDirection, l = e.tooltipBox, u = e.useTranslate3d, s = e.viewBox, c, f, d;
  return l && l.height > 0 && l.width > 0 && r ? (f = Rf({
    allowEscapeViewBox: t,
    coordinate: r,
    key: "x",
    offset: i,
    position: a,
    reverseDirection: o,
    tooltipDimension: l.width,
    viewBox: s,
    viewBoxDimension: s.width
  }), d = Rf({
    allowEscapeViewBox: t,
    coordinate: r,
    key: "y",
    offset: n,
    position: a,
    reverseDirection: o,
    tooltipDimension: l.height,
    viewBox: s,
    viewBoxDimension: s.height
  }), c = j8({
    translateX: f,
    translateY: d,
    useTranslate3d: u
  })) : c = k8, {
    cssProperties: c,
    cssClasses: C8({
      translateX: f,
      translateY: d,
      coordinate: r
    })
  };
}
var M8 = () => !(typeof window < "u" && window.document && window.document.createElement && window.setTimeout), Ki = {
  isSsr: M8()
};
function T8(e, t) {
  return R8(e) || N8(e, t) || $8(e, t) || D8();
}
function D8() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function $8(e, t) {
  if (e) {
    if (typeof e == "string") return Lf(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Lf(e, t) : void 0;
  }
}
function Lf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function N8(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function R8(e) {
  if (Array.isArray(e)) return e;
}
function fh() {
  var e = h.useState(() => Ki.isSsr || !window.matchMedia ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches), t = T8(e, 2), r = t[0], n = t[1];
  return h.useEffect(() => {
    if (window.matchMedia) {
      var i = window.matchMedia("(prefers-reduced-motion: reduce)"), a = () => {
        n(i.matches);
      };
      return i.addEventListener("change", a), () => {
        i.removeEventListener("change", a);
      };
    }
  }, []), r;
}
function zf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function un(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? zf(Object(r), !0).forEach(function(n) {
      L8(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : zf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function L8(e, t, r) {
  return (t = z8(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function z8(e) {
  var t = B8(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function B8(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function W8(e, t) {
  return H8(e) || U8(e, t) || K8(e, t) || F8();
}
function F8() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function K8(e, t) {
  if (e) {
    if (typeof e == "string") return Bf(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Bf(e, t) : void 0;
  }
}
function Bf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function U8(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function H8(e) {
  if (Array.isArray(e)) return e;
}
function G8(e) {
  if (!(e.prefersReducedMotion && e.isAnimationActive === "auto") && e.isAnimationActive && e.active) {
    var t = typeof e.animationEasing == "string" ? e.animationEasing : "ease";
    return "transform ".concat(e.animationDuration, "ms ").concat(t);
  }
}
function V8(e) {
  var t, r, n, i, a, o, l = fh(), u = h.useState(() => ({
    dismissed: !1,
    dismissedAtCoordinate: {
      x: 0,
      y: 0
    }
  })), s = W8(u, 2), c = s[0], f = s[1];
  h.useEffect(() => {
    var g = (x) => {
      if (x.key === "Escape") {
        var A, b, P, w;
        f({
          dismissed: !0,
          dismissedAtCoordinate: {
            x: (A = (b = e.coordinate) === null || b === void 0 ? void 0 : b.x) !== null && A !== void 0 ? A : 0,
            y: (P = (w = e.coordinate) === null || w === void 0 ? void 0 : w.y) !== null && P !== void 0 ? P : 0
          }
        });
      }
    };
    return document.addEventListener("keydown", g), () => {
      document.removeEventListener("keydown", g);
    };
  }, [(t = e.coordinate) === null || t === void 0 ? void 0 : t.x, (r = e.coordinate) === null || r === void 0 ? void 0 : r.y]), c.dismissed && (((n = (i = e.coordinate) === null || i === void 0 ? void 0 : i.x) !== null && n !== void 0 ? n : 0) !== c.dismissedAtCoordinate.x || ((a = (o = e.coordinate) === null || o === void 0 ? void 0 : o.y) !== null && a !== void 0 ? a : 0) !== c.dismissedAtCoordinate.y) && f(un(un({}, c), {}, {
    dismissed: !1
  }));
  var d = _8({
    allowEscapeViewBox: e.allowEscapeViewBox,
    coordinate: e.coordinate,
    offsetLeft: typeof e.offset == "number" ? e.offset : e.offset.x,
    offsetTop: typeof e.offset == "number" ? e.offset : e.offset.y,
    position: e.position,
    reverseDirection: e.reverseDirection,
    tooltipBox: e.lastBoundingBox,
    useTranslate3d: e.useTranslate3d,
    viewBox: e.viewBox
  }), v = d.cssClasses, p = d.cssProperties, y = e.hasPortalFromProps ? {} : un(un({
    transition: G8({
      prefersReducedMotion: l,
      isAnimationActive: e.isAnimationActive,
      active: e.active,
      animationDuration: e.animationDuration,
      animationEasing: e.animationEasing
    })
  }, p), {}, {
    pointerEvents: "none",
    position: "absolute",
    top: 0,
    left: 0
  }), m = un(un({}, y), {}, {
    visibility: !c.dismissed && e.active && e.hasPayload ? "visible" : "hidden"
  }, e.wrapperStyle);
  return /* @__PURE__ */ h.createElement("div", {
    // @ts-expect-error TypeScript library does not recognize xmlns attribute, but it's required for an HTML chunk inside SVG.
    xmlns: "http://www.w3.org/1999/xhtml",
    tabIndex: -1,
    className: v,
    style: m,
    ref: e.innerRef
  }, e.children);
}
var Y8 = /* @__PURE__ */ h.memo(V8), dh = () => {
  var e;
  return (e = B((t) => t.rootProps.accessibilityLayer)) !== null && e !== void 0 ? e : !0;
};
function Yu() {
  return Yu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Yu.apply(null, arguments);
}
function Wf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ff(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Wf(Object(r), !0).forEach(function(n) {
      q8(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Wf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function q8(e, t, r) {
  return (t = X8(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function X8(e) {
  var t = Z8(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Z8(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Kf = {
  curveBasisClosed: cy,
  curveBasisOpen: fy,
  curveBasis: sy,
  curveBumpX: ly,
  curveBumpY: uy,
  curveLinearClosed: dy,
  curveLinear: zo,
  curveMonotoneX: vy,
  curveMonotoneY: hy,
  curveNatural: py,
  curveStep: my,
  curveStepAfter: gy,
  curveStepBefore: yy
}, Xa = (e) => Y(e.x) && Y(e.y), Uf = (e) => e.base != null && Xa(e.base) && Xa(e), Yn = (e) => e.x, qn = (e) => e.y, Q8 = (e, t) => {
  if (typeof e == "function")
    return e;
  var r = "curve".concat(Ls(e));
  if ((r === "curveMonotone" || r === "curveBump") && t) {
    var n = Kf["".concat(r).concat(t === "vertical" ? "Y" : "X")];
    if (n)
      return n;
  }
  return Kf[r] || zo;
}, Hf = {
  connectNulls: !1,
  type: "linear"
}, J8 = (e) => {
  var t = e.type, r = t === void 0 ? Hf.type : t, n = e.points, i = n === void 0 ? [] : n, a = e.baseLine, o = e.layout, l = e.connectNulls, u = l === void 0 ? Hf.connectNulls : l, s = Q8(r, o), c = u ? i.filter(Xa) : i;
  if (Array.isArray(a)) {
    var f, d = i.map((g, x) => Ff(Ff({}, g), {}, {
      base: a[x]
    }));
    o === "vertical" ? f = la().y(qn).x1(Yn).x0((g) => g.base.x) : f = la().x(Yn).y1(qn).y0((g) => g.base.y);
    var v = f.defined(Uf).curve(s), p = u ? d.filter(Uf) : d;
    return v(p);
  }
  var y;
  o === "vertical" && R(a) ? y = la().y(qn).x1(Yn).x0(a) : R(a) ? y = la().x(Yn).y1(qn).y0(a) : y = _3().x(Yn).y(qn);
  var m = y.defined(Xa).curve(s);
  return m(c);
}, xn = (e) => {
  var t = e.className, r = e.points, n = e.path, i = e.pathRef, a = Sr();
  if ((!r || !r.length) && !n)
    return null;
  var o = {
    type: e.type,
    points: e.points,
    baseLine: e.baseLine,
    layout: e.layout || a,
    connectNulls: e.connectNulls
  }, l = r && r.length ? J8(o) : n;
  return /* @__PURE__ */ h.createElement("path", Yu({}, Qe(e), Ws(e), {
    className: ne("recharts-curve", t),
    d: l === null ? void 0 : l,
    ref: i
  }));
}, e9 = ["x", "y", "top", "left", "width", "height", "className"];
function qu() {
  return qu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, qu.apply(null, arguments);
}
function Gf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function t9(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Gf(Object(r), !0).forEach(function(n) {
      r9(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Gf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function r9(e, t, r) {
  return (t = n9(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function n9(e) {
  var t = i9(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function i9(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function a9(e, t) {
  if (e == null) return {};
  var r, n, i = o9(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function o9(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var l9 = (e, t, r, n, i, a) => "M".concat(e, ",").concat(i, "v").concat(n, "M").concat(a, ",").concat(t, "h").concat(r), u9 = (e) => {
  var t = e.x, r = t === void 0 ? 0 : t, n = e.y, i = n === void 0 ? 0 : n, a = e.top, o = a === void 0 ? 0 : a, l = e.left, u = l === void 0 ? 0 : l, s = e.width, c = s === void 0 ? 0 : s, f = e.height, d = f === void 0 ? 0 : f, v = e.className, p = a9(e, e9), y = t9({
    x: r,
    y: i,
    top: o,
    left: u,
    width: c,
    height: d
  }, p);
  return !R(r) || !R(i) || !R(c) || !R(d) || !R(o) || !R(u) ? null : /* @__PURE__ */ h.createElement("path", qu({}, lt(y), {
    className: ne("recharts-cross", v),
    d: l9(r, i, c, d, o, u)
  }));
};
function s9(e, t, r, n) {
  var i = n / 2;
  return {
    stroke: "none",
    fill: "#ccc",
    x: e === "horizontal" ? t.x - i : r.left + 0.5,
    y: e === "horizontal" ? r.top + 0.5 : t.y - i,
    width: e === "horizontal" ? n : r.width - 1,
    height: e === "horizontal" ? r.height - 1 : n
  };
}
var Za = 1e-4, vh = (e, t) => [0, 3 * e, 3 * t - 6 * e, 3 * e - 3 * t + 1], hh = (e, t) => e.map((r, n) => r * t ** n).reduce((r, n) => r + n), Vf = (e, t) => (r) => {
  var n = vh(e, t);
  return hh(n, r);
}, c9 = (e, t) => (r) => {
  var n = vh(e, t), i = [...n.map((a, o) => a * o).slice(1), 0];
  return hh(i, r);
}, f9 = (e) => {
  var t, r = e.split("(");
  if (r.length !== 2 || r[0] !== "cubic-bezier")
    return null;
  var n = (t = r[1]) === null || t === void 0 || (t = t.split(")")[0]) === null || t === void 0 ? void 0 : t.split(",");
  if (n == null || n.length !== 4)
    return null;
  var i = n.map((a) => parseFloat(a));
  return [i[0], i[1], i[2], i[3]];
}, d9 = function() {
  for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
    r[n] = arguments[n];
  if (r.length === 1)
    switch (r[0]) {
      case "linear":
        return [0, 0, 1, 1];
      case "ease":
        return [0.25, 0.1, 0.25, 1];
      case "ease-in":
        return [0.42, 0, 1, 1];
      case "ease-out":
        return [0.42, 0, 0.58, 1];
      case "ease-in-out":
        return [0, 0, 0.58, 1];
      default: {
        var i = f9(r[0]);
        if (i)
          return i;
      }
    }
  return r.length === 4 ? r : [0, 0, 1, 1];
}, v9 = (e, t, r, n) => {
  var i = Vf(e, r), a = Vf(t, n), o = c9(e, r), l = (s) => s > 1 ? 1 : s < 0 ? 0 : s, u = (s) => {
    for (var c = s > 1 ? 1 : s, f = c, d = 0; d < 8; ++d) {
      var v = i(f) - c, p = o(f);
      if (Math.abs(v - c) < Za || p < Za)
        return a(f);
      f = l(f - v / p);
    }
    return a(f);
  };
  return u.isStepper = !1, u;
}, Yf = function() {
  return v9(...d9(...arguments));
}, h9 = function() {
  for (var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, r = t.stiff, n = r === void 0 ? 100 : r, i = t.damping, a = i === void 0 ? 8 : i, o = t.dt, l = o === void 0 ? 16.67 : o, u = 1, s = [0], c = 0, f = 0, d = 1e4, v = 0; v < d; ) {
    var p = -(c - u) * n, y = f * a;
    if (f += (p - y) * l / 1e3, c += f * l / 1e3, s.push(c), Math.abs(c - u) < Za && Math.abs(f) < Za)
      break;
    v++;
  }
  s[s.length - 1] = u;
  var m = s.length - 1;
  return (g) => {
    var x, A, b;
    if (g <= 0) return 0;
    if (g >= 1) return u;
    var P = g * m, w = Math.floor(P), O = P - w;
    return ((x = s[w]) !== null && x !== void 0 ? x : 0) + (((A = s[w + 1]) !== null && A !== void 0 ? A : 0) - ((b = s[w]) !== null && b !== void 0 ? b : 0)) * O;
  };
}, p9 = (e) => {
  if (typeof e == "string")
    switch (e) {
      case "ease":
      case "ease-in-out":
      case "ease-out":
      case "ease-in":
      case "linear":
        return Yf(e);
      case "spring":
        return h9();
      default:
        if (e.split("(")[0] === "cubic-bezier")
          return Yf(e);
    }
  return typeof e == "function" ? e : null;
}, m9 = (e, t, r) => {
  var n, i = (a) => {
    var o = t.tick(a);
    if (t.getState() === "active") {
      if (r(t.getInterpolated()), t.getProgress() === 1) {
        t.complete(), n = void 0;
        return;
      }
      n = e.setTimeout(i, o);
      return;
    }
    n = e.setTimeout(i, o);
  };
  return n = e.setTimeout(i, 0), () => {
    var a;
    return (a = n) === null || a === void 0 ? void 0 : a();
  };
}, ph = /* @__PURE__ */ h.createContext(m9);
ph.Provider;
function y9(e) {
  var t = h.useContext(ph);
  return h.useMemo(() => e ?? t, [e, t]);
}
function g9(e, t, r) {
  return (t = b9(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function b9(e) {
  var t = x9(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function x9(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var qf = "init", Xf = "pending", Zf = "active", w9 = "completed";
function nu(e) {
  return Math.max(0, e);
}
class A9 {
  /**
   * Returns the absolute time after the animationBegin delay has been completed,
   * and when the animationDuration started ticking.
   */
  getAnimationStartedTime() {
    return this.animationStartedTime;
  }
  /**
   * Returns the absolute time of when the animation began - now it will wait for {animationBegin} ms before the transition starts
   */
  getBeginStartedTime() {
    return this.beginStartedTime;
  }
  constructor(t) {
    var r;
    g9(this, "state", qf), this.animationId = t.animationId, this.onAnimationEnd = t.onAnimationEnd, this.animationDuration = nu(t.animationDuration), this.animationBegin = nu(t.animationBegin), this.progress = 0, this.from = t.from, this.to = t.to, this.easing = t.easing, (r = t.onAnimationStart) === null || r === void 0 || r.call(t);
  }
  /**
   * Returns the state machine current state
   * - `init`:       animation had just been created. It immediately calls `onAnimationStart`
   * - `pending`:    animation is now paused for `animationBegin` milliseconds until the transition begins
   * - `active`:     animation is transitioning items on screen
   * - `completed`:  animation has completed its transition and executed `onAnimationEnd`.
   *                 This state is final and the animation is no longer allowed to transition to other states.
   */
  getState() {
    return this.state;
  }
  /**
   * Returns the easing input or function
   */
  getEasing() {
    return this.easing;
  }
  /**
   * Returns the configuration - the duration of the transition.
   * Does not change in time, does not change when state changes, this is a static value.
   */
  getAnimationDuration() {
    return this.animationDuration;
  }
  /**
   * Sets the current time of the animation. The animation sets its internal state and progress accordingly.
   * This is current, absolute time; not additive!
   * This allows you to essentially "travel back in time" based on the value you pass in here.
   *
   * Returns the (relative) time remaining until the current activity is over.
   * Meaning: if the state is in a middle of a delay, returns the time left until the delay is finished.
   * If the state is in the middle of a transition, returns time left until that transition is complete.
   * This is useful because it's the same number you can take and put into setTimeout(fn, X)
   * as that's how much time we need to wait until the next state transition happens.
   */
  tick(t) {
    if (this.getState() === qf)
      return this.state = Xf, this.beginStartedTime = t, this.animationBegin;
    if (this.getState() === Xf) {
      if (this.beginStartedTime == null)
        throw new Error();
      var r = t - this.beginStartedTime;
      return r >= this.animationBegin ? (this.state = Zf, this.animationStartedTime = t, this.nextAnimationUpdate(0)) : nu(this.animationBegin - r);
    }
    if (this.getState() === Zf) {
      if (this.animationStartedTime == null)
        throw new Error();
      var n = t - this.animationStartedTime;
      return this.setProgress(n / this.animationDuration), this.nextAnimationUpdate(n);
    }
    return 0;
  }
  setProgress(t) {
    this.progress = Math.min(1, Math.max(0, t));
  }
  /**
   * Returns an abstract "progress" which is number between 0 and 1 which shows the distance of transition.
   * This progress depends on the animation state:
   * - `init`: 0
   * - `pending`: 0
   * - `active`: transitioning between [0, 1] based on the time elapsed
   * - `completed`: 1
   *
   * The progress is hard-capped to be between 0 and 1 (inclusive) to avoid overshooting caused by coarse timers.
   * For this reason, the easing function must be applied _after_ this animation state,
   * so that one has a chance to construct dynamic "overshoot" animations.
   *
   * The progress is linear with time.
   * If you wish for easing, use `getInterpolated()` instead.
   */
  getProgress() {
    return this.progress;
  }
  /**
   * Completes the animation. Completed animation:
   * - cannot be manipulated anymore
   * - its progress is set to 1
   * - tick function doesn't do anything
   * - getState() always returns 'completed'
   */
  complete() {
    if (this.progress = 1, this.state === "active") {
      var t;
      (t = this.onAnimationEnd) === null || t === void 0 || t.call(this);
    }
    this.state = w9;
  }
  /**
   * Returns the starting value of the animation.
   * Does not include progress, easing, interpolation, none of that - just the static starting value
   */
  getFrom() {
    return this.from;
  }
  /**
   * Returns the end value of the animation.
   * Does not include progress, easing, interpolation, none of that - just the static end value
   */
  getTo() {
    return this.to;
  }
  /**
   * Unique identifier of an animation
   */
  getAnimationId() {
    return this.animationId;
  }
  /**
   * Returns the configuration - the duration of delay in between animation initialization, and transition.
   * Does not change in time, does not change when state changes, this is a static value.
   */
  getAnimationBegin() {
    return this.animationBegin;
  }
  /**
   * Returns value of the transition at the current time.
   * The exact details differ based on the animation type
   */
  /**
   * Returns the duration of time of when the controller should ask for the next update
   */
}
class P9 extends A9 {
  // eslint-disable-next-line class-methods-use-this
  nextAnimationUpdate() {
    return 0;
  }
  /**
   * Returns value of the animation after its easing function had been applied.
   * This value, unlike getProgress(), can escape the [0..1] range
   * because this is entirely within the easing function control. Spring typically does this.
   */
  getInterpolated() {
    return this.easing(se(this.getFrom(), this.getTo(), this.getProgress()));
  }
}
class O9 {
  setTimeout(t) {
    var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = performance.now(), i = null, a = (o) => {
      o - n >= r ? t(o) : i = requestAnimationFrame(a);
    };
    return i = requestAnimationFrame(a), () => {
      i != null && cancelAnimationFrame(i);
    };
  }
}
function S9(e, t) {
  return C9(e) || k9(e, t) || I9(e, t) || E9();
}
function E9() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function I9(e, t) {
  if (e) {
    if (typeof e == "string") return Qf(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Qf(e, t) : void 0;
  }
}
function Qf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function k9(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function C9(e) {
  if (Array.isArray(e)) return e;
}
var j9 = {
  begin: 0,
  duration: 1e3,
  easing: "ease",
  isActive: !0,
  canBegin: !0,
  onAnimationEnd: () => {
  },
  onAnimationStart: () => {
  }
}, Jf = 0, iu = 1;
function mh(e) {
  var t = Re(e, j9), r = t.animationId, n = t.isActive, i = t.canBegin, a = t.duration, o = t.easing, l = t.begin, u = t.onAnimationEnd, s = t.onAnimationStart, c = t.children, f = fh(), d = n === "auto" ? !Ki.isSsr && !f : n, v = y9(t.animationController), p = h.useState(d ? Jf : iu), y = S9(p, 2), m = y[0], g = y[1];
  return h.useEffect(() => {
    d || g(iu);
  }, [d]), h.useEffect(() => {
    var x = p9(o);
    if (!d || !i || x == null)
      return Pr;
    var A = new O9(), b = new P9({
      animationId: r,
      easing: x,
      animationDuration: a,
      animationBegin: l,
      onAnimationStart: s,
      onAnimationEnd: u,
      from: Jf,
      to: iu
    });
    return v(A, b, g);
  }, [v, r, d, i, a, o, l, s, u]), c(Number(m));
}
function yh(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "animation-", r = h.useRef(wi(t)), n = h.useRef(e);
  return n.current !== e && (r.current = wi(t), n.current = e), r.current;
}
var _9 = (e) => e.replace(/([A-Z])/g, (t) => "-".concat(t.toLowerCase())), M9 = (e, t, r) => e.map((n) => "".concat(_9(n), " ").concat(t, "ms ").concat(r)).join(","), T9 = ["radius"], D9 = ["radius"], e2, t2, r2, n2, i2, a2, o2, l2, u2, s2;
function c2(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function f2(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? c2(Object(r), !0).forEach(function(n) {
      $9(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : c2(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function $9(e, t, r) {
  return (t = N9(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function N9(e) {
  var t = R9(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function R9(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Qa() {
  return Qa = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Qa.apply(null, arguments);
}
function d2(e, t) {
  if (e == null) return {};
  var r, n, i = L9(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function L9(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function z9(e, t) {
  return K9(e) || F9(e, t) || W9(e, t) || B9();
}
function B9() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function W9(e, t) {
  if (e) {
    if (typeof e == "string") return v2(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? v2(e, t) : void 0;
  }
}
function v2(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function F9(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function K9(e) {
  if (Array.isArray(e)) return e;
}
function Mt(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var h2 = (e, t, r, n, i) => {
  var a = Jt(r), o = Jt(n), l = Math.min(Math.abs(a) / 2, Math.abs(o) / 2), u = o >= 0 ? 1 : -1, s = a >= 0 ? 1 : -1, c = o >= 0 && a >= 0 || o < 0 && a < 0 ? 1 : 0, f;
  if (l > 0 && Array.isArray(i)) {
    for (var d = [0, 0, 0, 0], v = 0, p = 4; v < p; v++) {
      var y, m = (y = i[v]) !== null && y !== void 0 ? y : 0;
      d[v] = m > l ? l : m;
    }
    f = Fe(e2 || (e2 = Mt(["M", ",", ""])), e, t + u * d[0]), d[0] > 0 && (f += Fe(t2 || (t2 = Mt(["A ", ",", ",0,0,", ",", ",", ""])), d[0], d[0], c, e + s * d[0], t)), f += Fe(r2 || (r2 = Mt(["L ", ",", ""])), e + r - s * d[1], t), d[1] > 0 && (f += Fe(n2 || (n2 = Mt(["A ", ",", ",0,0,", `,
        `, ",", ""])), d[1], d[1], c, e + r, t + u * d[1])), f += Fe(i2 || (i2 = Mt(["L ", ",", ""])), e + r, t + n - u * d[2]), d[2] > 0 && (f += Fe(a2 || (a2 = Mt(["A ", ",", ",0,0,", `,
        `, ",", ""])), d[2], d[2], c, e + r - s * d[2], t + n)), f += Fe(o2 || (o2 = Mt(["L ", ",", ""])), e + s * d[3], t + n), d[3] > 0 && (f += Fe(l2 || (l2 = Mt(["A ", ",", ",0,0,", `,
        `, ",", ""])), d[3], d[3], c, e, t + n - u * d[3])), f += "Z";
  } else if (l > 0 && i === +i && i > 0) {
    var g = Math.min(l, i);
    f = Fe(u2 || (u2 = Mt(["M ", ",", `
            A `, ",", ",0,0,", ",", ",", `
            L `, ",", `
            A `, ",", ",0,0,", ",", ",", `
            L `, ",", `
            A `, ",", ",0,0,", ",", ",", `
            L `, ",", `
            A `, ",", ",0,0,", ",", ",", " Z"])), e, t + u * g, g, g, c, e + s * g, t, e + r - s * g, t, g, g, c, e + r, t + u * g, e + r, t + n - u * g, g, g, c, e + r - s * g, t + n, e + s * g, t + n, g, g, c, e, t + n - u * g);
  } else
    f = Fe(s2 || (s2 = Mt(["M ", ",", " h ", " v ", " h ", " Z"])), e, t, r, n, -r);
  return f;
}, p2 = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  radius: 0,
  isAnimationActive: !1,
  isUpdateAnimationActive: !1,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
}, gh = (e) => {
  var t = Re(e, p2), r = h.useRef(null), n = h.useState(-1), i = z9(n, 2), a = i[0], o = i[1];
  h.useEffect(() => {
    if (r.current && r.current.getTotalLength)
      try {
        var L = r.current.getTotalLength();
        L && o(L);
      } catch {
      }
  }, []);
  var l = t.x, u = t.y, s = t.width, c = t.height, f = t.radius, d = t.className, v = t.animationEasing, p = t.animationDuration, y = t.animationBegin, m = t.isAnimationActive, g = t.isUpdateAnimationActive, x = h.useRef(s), A = h.useRef(c), b = h.useRef(l), P = h.useRef(u), w = h.useMemo(() => ({
    x: l,
    y: u,
    width: s,
    height: c,
    radius: f
  }), [l, u, s, c, f]), O = yh(w, "rectangle-");
  if (l !== +l || u !== +u || s !== +s || c !== +c || s === 0 || c === 0)
    return null;
  var E = ne("recharts-rectangle", d);
  if (!g) {
    var I = lt(t);
    I.radius;
    var _ = d2(I, T9);
    return /* @__PURE__ */ h.createElement("path", Qa({}, _, {
      x: Jt(l),
      y: Jt(u),
      width: Jt(s),
      height: Jt(c),
      radius: typeof f == "number" ? f : void 0,
      className: E,
      d: h2(l, u, s, c, f)
    }));
  }
  var k = x.current, C = A.current, $ = b.current, M = P.current, j = "0px ".concat(a === -1 ? 1 : a, "px"), D = "".concat(a, "px ").concat(a, "px"), z = M9(["strokeDasharray"], p, typeof v == "string" ? v : p2.animationEasing);
  return /* @__PURE__ */ h.createElement(mh, {
    animationId: O,
    key: O,
    canBegin: a > 0,
    duration: p,
    easing: v,
    isActive: g,
    begin: y
  }, (L) => {
    var K = se(k, s, L), U = se(C, c, L), ee = se($, l, L), ie = se(M, u, L);
    r.current && (x.current = K, A.current = U, b.current = ee, P.current = ie);
    var Z;
    m ? L > 0 ? Z = {
      transition: z,
      strokeDasharray: D
    } : Z = {
      strokeDasharray: j
    } : Z = {
      strokeDasharray: D
    };
    var Se = lt(t);
    Se.radius;
    var Ee = d2(Se, D9);
    return /* @__PURE__ */ h.createElement("path", Qa({}, Ee, {
      radius: typeof f == "number" ? f : void 0,
      className: E,
      d: h2(ee, ie, K, U, f),
      ref: r,
      style: f2(f2({}, Z), t.style)
    }));
  });
};
function m2(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function y2(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? m2(Object(r), !0).forEach(function(n) {
      U9(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : m2(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function U9(e, t, r) {
  return (t = H9(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function H9(e) {
  var t = G9(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function G9(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ja = Math.PI / 180, V9 = (e) => e * 180 / Math.PI, Ie = (e, t, r, n) => ({
  x: e + Math.cos(-Ja * n) * r,
  y: t + Math.sin(-Ja * n) * r
}), bh = function(t, r) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
  return Math.min(Math.abs(t - (n.left || 0) - (n.right || 0)), Math.abs(r - (n.top || 0) - (n.bottom || 0))) / 2;
}, Y9 = (e, t) => {
  var r = e.x, n = e.y, i = t.x, a = t.y;
  return Math.sqrt((r - i) ** 2 + (n - a) ** 2);
}, q9 = (e, t) => {
  var r = e.x, n = e.y, i = t.cx, a = t.cy, o = Y9({
    x: r,
    y: n
  }, {
    x: i,
    y: a
  });
  if (o <= 0)
    return {
      radius: o,
      angle: 0
    };
  var l = (r - i) / o, u = Math.acos(l);
  return n > a && (u = 2 * Math.PI - u), {
    radius: o,
    angle: V9(u),
    angleInRadian: u
  };
}, X9 = (e) => {
  var t = e.startAngle, r = e.endAngle, n = Math.floor(t / 360), i = Math.floor(r / 360), a = Math.min(n, i);
  return {
    startAngle: t - a * 360,
    endAngle: r - a * 360
  };
}, Z9 = (e, t) => {
  var r = t.startAngle, n = t.endAngle, i = Math.floor(r / 360), a = Math.floor(n / 360), o = Math.min(i, a);
  return e + o * 360;
}, Q9 = (e, t) => {
  var r = e.relativeX, n = e.relativeY, i = q9({
    x: r,
    y: n
  }, t), a = i.radius, o = i.angle, l = t.innerRadius, u = t.outerRadius;
  if (a < l || a > u || a === 0)
    return null;
  var s = X9(t), c = s.startAngle, f = s.endAngle, d = o, v;
  if (c <= f) {
    for (; d > f; )
      d -= 360;
    for (; d < c; )
      d += 360;
    v = d >= c && d <= f;
  } else {
    for (; d > c; )
      d -= 360;
    for (; d < f; )
      d += 360;
    v = d >= f && d <= c;
  }
  return v ? y2(y2({}, t), {}, {
    radius: a,
    angle: Z9(d, t)
  }) : null;
};
function xh(e) {
  var t = e.cx, r = e.cy, n = e.radius, i = e.startAngle, a = e.endAngle, o = Ie(t, r, n, i), l = Ie(t, r, n, a);
  return {
    points: [o, l],
    cx: t,
    cy: r,
    radius: n,
    startAngle: i,
    endAngle: a
  };
}
var g2, b2, x2, w2, A2, P2, O2;
function Xu() {
  return Xu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Xu.apply(null, arguments);
}
function zr(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var J9 = (e, t) => {
  var r = Ne(t - e), n = Math.min(Math.abs(t - e), 359.999);
  return r * n;
}, ha = (e) => {
  var t = e.cx, r = e.cy, n = e.radius, i = e.angle, a = e.sign, o = e.isExternal, l = e.cornerRadius, u = e.cornerIsExternal, s = l * (o ? 1 : -1) + n, c = Math.asin(l / s) / Ja, f = u ? i : i + a * c, d = Ie(t, r, s, f), v = Ie(t, r, n, f), p = u ? i - a * c : i, y = Ie(t, r, s * Math.cos(c * Ja), p);
  return {
    center: d,
    circleTangency: v,
    lineTangency: y,
    theta: c
  };
}, wh = (e) => {
  var t = e.cx, r = e.cy, n = e.innerRadius, i = e.outerRadius, a = e.startAngle, o = e.endAngle, l = J9(a, o), u = a + l, s = Ie(t, r, i, a), c = Ie(t, r, i, u), f = Fe(g2 || (g2 = zr(["M ", ",", `
    A `, ",", `,0,
    `, ",", `,
    `, ",", `
  `])), s.x, s.y, i, i, +(Math.abs(l) > 180), +(a > u), c.x, c.y);
  if (n > 0) {
    var d = Ie(t, r, n, a), v = Ie(t, r, n, u);
    f += Fe(b2 || (b2 = zr(["L ", ",", `
            A `, ",", `,0,
            `, ",", `,
            `, ",", " Z"])), v.x, v.y, n, n, +(Math.abs(l) > 180), +(a <= u), d.x, d.y);
  } else
    f += Fe(x2 || (x2 = zr(["L ", ",", " Z"])), t, r);
  return f;
}, eb = (e) => {
  var t = e.cx, r = e.cy, n = e.innerRadius, i = e.outerRadius, a = e.cornerRadius, o = e.forceCornerRadius, l = e.cornerIsExternal, u = e.startAngle, s = e.endAngle, c = Ne(s - u), f = ha({
    cx: t,
    cy: r,
    radius: i,
    angle: u,
    sign: c,
    cornerRadius: a,
    cornerIsExternal: l
  }), d = f.circleTangency, v = f.lineTangency, p = f.theta, y = ha({
    cx: t,
    cy: r,
    radius: i,
    angle: s,
    sign: -c,
    cornerRadius: a,
    cornerIsExternal: l
  }), m = y.circleTangency, g = y.lineTangency, x = y.theta, A = l ? Math.abs(u - s) : Math.abs(u - s) - p - x;
  if (A < 0)
    return o ? Fe(w2 || (w2 = zr(["M ", ",", `
        a`, ",", ",0,0,1,", `,0
        a`, ",", ",0,0,1,", `,0
      `])), v.x, v.y, a, a, a * 2, a, a, -a * 2) : wh({
      cx: t,
      cy: r,
      innerRadius: n,
      outerRadius: i,
      startAngle: u,
      endAngle: s
    });
  var b = Fe(A2 || (A2 = zr(["M ", ",", `
    A`, ",", ",0,0,", ",", ",", `
    A`, ",", ",0,", ",", ",", ",", `
    A`, ",", ",0,0,", ",", ",", `
  `])), v.x, v.y, a, a, +(c < 0), d.x, d.y, i, i, +(A > 180), +(c < 0), m.x, m.y, a, a, +(c < 0), g.x, g.y);
  if (n > 0) {
    var P = ha({
      cx: t,
      cy: r,
      radius: n,
      angle: u,
      sign: c,
      isExternal: !0,
      cornerRadius: a,
      cornerIsExternal: l
    }), w = P.circleTangency, O = P.lineTangency, E = P.theta, I = ha({
      cx: t,
      cy: r,
      radius: n,
      angle: s,
      sign: -c,
      isExternal: !0,
      cornerRadius: a,
      cornerIsExternal: l
    }), _ = I.circleTangency, k = I.lineTangency, C = I.theta, $ = l ? Math.abs(u - s) : Math.abs(u - s) - E - C;
    if ($ < 0 && a === 0)
      return "".concat(b, "L").concat(t, ",").concat(r, "Z");
    b += Fe(P2 || (P2 = zr(["L", ",", `
      A`, ",", ",0,0,", ",", ",", `
      A`, ",", ",0,", ",", ",", ",", `
      A`, ",", ",0,0,", ",", ",", "Z"])), k.x, k.y, a, a, +(c < 0), _.x, _.y, n, n, +($ > 180), +(c > 0), w.x, w.y, a, a, +(c < 0), O.x, O.y);
  } else
    b += Fe(O2 || (O2 = zr(["L", ",", "Z"])), t, r);
  return b;
}, tb = {
  cx: 0,
  cy: 0,
  innerRadius: 0,
  outerRadius: 0,
  startAngle: 0,
  endAngle: 0,
  cornerRadius: 0,
  forceCornerRadius: !1,
  cornerIsExternal: !1
}, Ah = (e) => {
  var t = Re(e, tb), r = t.cx, n = t.cy, i = t.innerRadius, a = t.outerRadius, o = t.cornerRadius, l = t.forceCornerRadius, u = t.cornerIsExternal, s = t.startAngle, c = t.endAngle, f = t.className;
  if (a < i || s === c)
    return null;
  var d = ne("recharts-sector", f), v = a - i, p = Ve(o, v, 0, !0), y;
  return p > 0 && Math.abs(s - c) < 360 ? y = eb({
    cx: r,
    cy: n,
    innerRadius: i,
    outerRadius: a,
    cornerRadius: Math.min(p, v / 2),
    forceCornerRadius: l,
    cornerIsExternal: u,
    startAngle: s,
    endAngle: c
  }) : y = wh({
    cx: r,
    cy: n,
    innerRadius: i,
    outerRadius: a,
    startAngle: s,
    endAngle: c
  }), /* @__PURE__ */ h.createElement("path", Xu({}, lt(t), {
    className: d,
    d: y
  }));
};
function rb(e, t, r) {
  if (e === "horizontal")
    return [{
      x: t.x,
      y: r.top
    }, {
      x: t.x,
      y: r.top + r.height
    }];
  if (e === "vertical")
    return [{
      x: r.left,
      y: t.y
    }, {
      x: r.left + r.width,
      y: t.y
    }];
  if (B3(t)) {
    if (e === "centric") {
      var n = t.cx, i = t.cy, a = t.innerRadius, o = t.outerRadius, l = t.angle, u = Ie(n, i, a, l), s = Ie(n, i, o, l);
      return [{
        x: u.x,
        y: u.y
      }, {
        x: s.x,
        y: s.y
      }];
    }
    return xh(t);
  }
}
function nb(e) {
  return Ns(e) ? NaN : Number(e);
}
function au(e) {
  return e ? (e = nb(e), e === 1 / 0 || e === -1 / 0 ? (e < 0 ? -1 : 1) * Number.MAX_VALUE : e === e ? e : 0) : e === 0 ? e : 0;
}
function Ph(e, t, r) {
  r && typeof r != "number" && Nu(e, t, r) && (t = r = void 0), e = au(e), t === void 0 ? (t = e, e = 0) : t = au(t), r = r === void 0 ? e < t ? 1 : -1 : au(r);
  const n = Math.max(Math.ceil((t - e) / (r || 1)), 0), i = new Array(n);
  for (let a = 0; a < n; a++)
    i[a] = e, e += r;
  return i;
}
var Ct = (e) => e.chartData, Ui = S([Ct], (e) => {
  var t = e.chartData != null ? e.chartData.length - 1 : 0;
  return {
    chartData: e.chartData,
    computedData: e.computedData,
    dataEndIndex: t,
    dataStartIndex: 0
  };
}), Hi = (e, t, r, n) => n ? Ui(e) : Ct(e), Oh = (e, t, r) => r ? Ui(e) : Ct(e), ib = S([Hi], (e) => {
  var t = e.chartData, r = e.dataStartIndex, n = e.dataEndIndex;
  return t != null ? t.slice(r, n + 1) : [];
}), ab = S([Ui], (e) => {
  var t = e.chartData, r = e.dataStartIndex, n = e.dataEndIndex;
  return t != null ? t.slice(r, n + 1) : [];
}), ob = S([Ct], (e) => {
  var t = e.chartData, r = e.dataStartIndex, n = e.dataEndIndex;
  return t != null ? t.slice(r, n + 1) : [];
});
function ac(e, t) {
  return cb(e) || sb(e, t) || ub(e, t) || lb();
}
function lb() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ub(e, t) {
  if (e) {
    if (typeof e == "string") return S2(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? S2(e, t) : void 0;
  }
}
function S2(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function sb(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function cb(e) {
  if (Array.isArray(e)) return e;
}
function zt(e) {
  if (Array.isArray(e) && e.length === 2) {
    var t = ac(e, 2), r = t[0], n = t[1];
    if (Y(r) && Y(n))
      return !0;
  }
  return !1;
}
function E2(e, t, r) {
  return r ? e : [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
}
function Sh(e, t) {
  if (t && typeof e != "function" && Array.isArray(e) && e.length === 2) {
    var r = ac(e, 2), n = r[0], i = r[1], a, o;
    if (Y(n))
      a = n;
    else if (typeof n == "function")
      return;
    if (Y(i))
      o = i;
    else if (typeof i == "function")
      return;
    var l = [a, o];
    if (zt(l))
      return l;
  }
}
function fb(e, t, r) {
  if (!(!r && t == null)) {
    if (typeof e == "function" && t != null)
      try {
        var n = e(t, r);
        if (zt(n))
          return E2(n, t, r);
      } catch {
      }
    if (Array.isArray(e) && e.length === 2) {
      var i = ac(e, 2), a = i[0], o = i[1], l, u;
      if (a === "auto")
        t != null && (l = Math.min(...t));
      else if (R(a))
        l = a;
      else if (typeof a == "function")
        try {
          t != null && (l = a(t == null ? void 0 : t[0]));
        } catch {
        }
      else if (typeof a == "string" && Ef.test(a)) {
        var s = Ef.exec(a);
        if (s == null || s[1] == null || t == null)
          l = void 0;
        else {
          var c = +s[1];
          l = t[0] - c;
        }
      } else
        l = t == null ? void 0 : t[0];
      if (o === "auto")
        t != null && (u = Math.max(...t));
      else if (R(o))
        u = o;
      else if (typeof o == "function")
        try {
          t != null && (u = o(t == null ? void 0 : t[1]));
        } catch {
        }
      else if (typeof o == "string" && If.test(o)) {
        var f = If.exec(o);
        if (f == null || f[1] == null || t == null)
          u = void 0;
        else {
          var d = +f[1];
          u = t[1] + d;
        }
      } else
        u = t == null ? void 0 : t[1];
      var v = [l, u];
      if (zt(v))
        return t == null ? v : E2(v, t, r);
    }
  }
}
var $n = 1e9, db = {
  // These values must be integers within the stated ranges (inclusive).
  // Most of these values can be changed during run-time using `Decimal.config`.
  // The maximum number of significant digits of the result of a calculation or base conversion.
  // E.g. `Decimal.config({ precision: 20 });`
  precision: 20,
  // 1 to MAX_DIGITS
  // The rounding mode used by default by `toInteger`, `toDecimalPlaces`, `toExponential`,
  // `toFixed`, `toPrecision` and `toSignificantDigits`.
  //
  // ROUND_UP         0 Away from zero.
  // ROUND_DOWN       1 Towards zero.
  // ROUND_CEIL       2 Towards +Infinity.
  // ROUND_FLOOR      3 Towards -Infinity.
  // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
  // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
  // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
  // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
  // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
  //
  // E.g.
  // `Decimal.rounding = 4;`
  // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
  rounding: 4,
  // 0 to 8
  // The exponent value at and beneath which `toString` returns exponential notation.
  // JavaScript numbers: -7
  toExpNeg: -7,
  // 0 to -MAX_E
  // The exponent value at and above which `toString` returns exponential notation.
  // JavaScript numbers: 21
  toExpPos: 21,
  // 0 to MAX_E
  // The natural logarithm of 10.
  // 115 digits
  LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
}, lc, pe = !0, mt = "[DecimalError] ", Ur = mt + "Invalid argument: ", oc = mt + "Exponent out of range: ", Nn = Math.floor, Nr = Math.pow, vb = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, it, $e = 1e7, de = 7, Eh = 9007199254740991, eo = Nn(Eh / de), F = {};
F.absoluteValue = F.abs = function() {
  var e = new this.constructor(this);
  return e.s && (e.s = 1), e;
};
F.comparedTo = F.cmp = function(e) {
  var t, r, n, i, a = this;
  if (e = new a.constructor(e), a.s !== e.s) return a.s || -e.s;
  if (a.e !== e.e) return a.e > e.e ^ a.s < 0 ? 1 : -1;
  for (n = a.d.length, i = e.d.length, t = 0, r = n < i ? n : i; t < r; ++t)
    if (a.d[t] !== e.d[t]) return a.d[t] > e.d[t] ^ a.s < 0 ? 1 : -1;
  return n === i ? 0 : n > i ^ a.s < 0 ? 1 : -1;
};
F.decimalPlaces = F.dp = function() {
  var e = this, t = e.d.length - 1, r = (t - e.e) * de;
  if (t = e.d[t], t) for (; t % 10 == 0; t /= 10) r--;
  return r < 0 ? 0 : r;
};
F.dividedBy = F.div = function(e) {
  return rr(this, new this.constructor(e));
};
F.dividedToIntegerBy = F.idiv = function(e) {
  var t = this, r = t.constructor;
  return oe(rr(t, new r(e), 0, 1), r.precision);
};
F.equals = F.eq = function(e) {
  return !this.cmp(e);
};
F.exponent = function() {
  return ke(this);
};
F.greaterThan = F.gt = function(e) {
  return this.cmp(e) > 0;
};
F.greaterThanOrEqualTo = F.gte = function(e) {
  return this.cmp(e) >= 0;
};
F.isInteger = F.isint = function() {
  return this.e > this.d.length - 2;
};
F.isNegative = F.isneg = function() {
  return this.s < 0;
};
F.isPositive = F.ispos = function() {
  return this.s > 0;
};
F.isZero = function() {
  return this.s === 0;
};
F.lessThan = F.lt = function(e) {
  return this.cmp(e) < 0;
};
F.lessThanOrEqualTo = F.lte = function(e) {
  return this.cmp(e) < 1;
};
F.logarithm = F.log = function(e) {
  var t, r = this, n = r.constructor, i = n.precision, a = i + 5;
  if (e === void 0)
    e = new n(10);
  else if (e = new n(e), e.s < 1 || e.eq(it)) throw Error(mt + "NaN");
  if (r.s < 1) throw Error(mt + (r.s ? "NaN" : "-Infinity"));
  return r.eq(it) ? new n(0) : (pe = !1, t = rr(Si(r, a), Si(e, a), a), pe = !0, oe(t, i));
};
F.minus = F.sub = function(e) {
  var t = this;
  return e = new t.constructor(e), t.s == e.s ? Ch(t, e) : Ih(t, (e.s = -e.s, e));
};
F.modulo = F.mod = function(e) {
  var t, r = this, n = r.constructor, i = n.precision;
  if (e = new n(e), !e.s) throw Error(mt + "NaN");
  return r.s ? (pe = !1, t = rr(r, e, 0, 1).times(e), pe = !0, r.minus(t)) : oe(new n(r), i);
};
F.naturalExponential = F.exp = function() {
  return kh(this);
};
F.naturalLogarithm = F.ln = function() {
  return Si(this);
};
F.negated = F.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s || 0, e;
};
F.plus = F.add = function(e) {
  var t = this;
  return e = new t.constructor(e), t.s == e.s ? Ih(t, e) : Ch(t, (e.s = -e.s, e));
};
F.precision = F.sd = function(e) {
  var t, r, n, i = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ur + e);
  if (t = ke(i) + 1, n = i.d.length - 1, r = n * de + 1, n = i.d[n], n) {
    for (; n % 10 == 0; n /= 10) r--;
    for (n = i.d[0]; n >= 10; n /= 10) r++;
  }
  return e && t > r ? t : r;
};
F.squareRoot = F.sqrt = function() {
  var e, t, r, n, i, a, o, l = this, u = l.constructor;
  if (l.s < 1) {
    if (!l.s) return new u(0);
    throw Error(mt + "NaN");
  }
  for (e = ke(l), pe = !1, i = Math.sqrt(+l), i == 0 || i == 1 / 0 ? (t = Lt(l.d), (t.length + e) % 2 == 0 && (t += "0"), i = Math.sqrt(t), e = Nn((e + 1) / 2) - (e < 0 || e % 2), i == 1 / 0 ? t = "5e" + e : (t = i.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + e), n = new u(t)) : n = new u(i.toString()), r = u.precision, i = o = r + 3; ; )
    if (a = n, n = a.plus(rr(l, a, o + 2)).times(0.5), Lt(a.d).slice(0, o) === (t = Lt(n.d)).slice(0, o)) {
      if (t = t.slice(o - 3, o + 1), i == o && t == "4999") {
        if (oe(a, r + 1, 0), a.times(a).eq(l)) {
          n = a;
          break;
        }
      } else if (t != "9999")
        break;
      o += 4;
    }
  return pe = !0, oe(n, r);
};
F.times = F.mul = function(e) {
  var t, r, n, i, a, o, l, u, s, c = this, f = c.constructor, d = c.d, v = (e = new f(e)).d;
  if (!c.s || !e.s) return new f(0);
  for (e.s *= c.s, r = c.e + e.e, u = d.length, s = v.length, u < s && (a = d, d = v, v = a, o = u, u = s, s = o), a = [], o = u + s, n = o; n--; ) a.push(0);
  for (n = s; --n >= 0; ) {
    for (t = 0, i = u + n; i > n; )
      l = a[i] + v[n] * d[i - n - 1] + t, a[i--] = l % $e | 0, t = l / $e | 0;
    a[i] = (a[i] + t) % $e | 0;
  }
  for (; !a[--o]; ) a.pop();
  return t ? ++r : a.shift(), e.d = a, e.e = r, pe ? oe(e, f.precision) : e;
};
F.toDecimalPlaces = F.todp = function(e, t) {
  var r = this, n = r.constructor;
  return r = new n(r), e === void 0 ? r : (Ut(e, 0, $n), t === void 0 ? t = n.rounding : Ut(t, 0, 8), oe(r, e + ke(r) + 1, t));
};
F.toExponential = function(e, t) {
  var r, n = this, i = n.constructor;
  return e === void 0 ? r = Xr(n, !0) : (Ut(e, 0, $n), t === void 0 ? t = i.rounding : Ut(t, 0, 8), n = oe(new i(n), e + 1, t), r = Xr(n, !0, e + 1)), r;
};
F.toFixed = function(e, t) {
  var r, n, i = this, a = i.constructor;
  return e === void 0 ? Xr(i) : (Ut(e, 0, $n), t === void 0 ? t = a.rounding : Ut(t, 0, 8), n = oe(new a(i), e + ke(i) + 1, t), r = Xr(n.abs(), !1, e + ke(n) + 1), i.isneg() && !i.isZero() ? "-" + r : r);
};
F.toInteger = F.toint = function() {
  var e = this, t = e.constructor;
  return oe(new t(e), ke(e) + 1, t.rounding);
};
F.toNumber = function() {
  return +this;
};
F.toPower = F.pow = function(e) {
  var t, r, n, i, a, o, l = this, u = l.constructor, s = 12, c = +(e = new u(e));
  if (!e.s) return new u(it);
  if (l = new u(l), !l.s) {
    if (e.s < 1) throw Error(mt + "Infinity");
    return l;
  }
  if (l.eq(it)) return l;
  if (n = u.precision, e.eq(it)) return oe(l, n);
  if (t = e.e, r = e.d.length - 1, o = t >= r, a = l.s, o) {
    if ((r = c < 0 ? -c : c) <= Eh) {
      for (i = new u(it), t = Math.ceil(n / de + 4), pe = !1; r % 2 && (i = i.times(l), k2(i.d, t)), r = Nn(r / 2), r !== 0; )
        l = l.times(l), k2(l.d, t);
      return pe = !0, e.s < 0 ? new u(it).div(i) : oe(i, n);
    }
  } else if (a < 0) throw Error(mt + "NaN");
  return a = a < 0 && e.d[Math.max(t, r)] & 1 ? -1 : 1, l.s = 1, pe = !1, i = e.times(Si(l, n + s)), pe = !0, i = kh(i), i.s = a, i;
};
F.toPrecision = function(e, t) {
  var r, n, i = this, a = i.constructor;
  return e === void 0 ? (r = ke(i), n = Xr(i, r <= a.toExpNeg || r >= a.toExpPos)) : (Ut(e, 1, $n), t === void 0 ? t = a.rounding : Ut(t, 0, 8), i = oe(new a(i), e, t), r = ke(i), n = Xr(i, e <= r || r <= a.toExpNeg, e)), n;
};
F.toSignificantDigits = F.tosd = function(e, t) {
  var r = this, n = r.constructor;
  return e === void 0 ? (e = n.precision, t = n.rounding) : (Ut(e, 1, $n), t === void 0 ? t = n.rounding : Ut(t, 0, 8)), oe(new n(r), e, t);
};
F.toString = F.valueOf = F.val = F.toJSON = F[Symbol.for("nodejs.util.inspect.custom")] = function() {
  var e = this, t = ke(e), r = e.constructor;
  return Xr(e, t <= r.toExpNeg || t >= r.toExpPos);
};
function Ih(e, t) {
  var r, n, i, a, o, l, u, s, c = e.constructor, f = c.precision;
  if (!e.s || !t.s)
    return t.s || (t = new c(e)), pe ? oe(t, f) : t;
  if (u = e.d, s = t.d, o = e.e, i = t.e, u = u.slice(), a = o - i, a) {
    for (a < 0 ? (n = u, a = -a, l = s.length) : (n = s, i = o, l = u.length), o = Math.ceil(f / de), l = o > l ? o + 1 : l + 1, a > l && (a = l, n.length = 1), n.reverse(); a--; ) n.push(0);
    n.reverse();
  }
  for (l = u.length, a = s.length, l - a < 0 && (a = l, n = s, s = u, u = n), r = 0; a; )
    r = (u[--a] = u[a] + s[a] + r) / $e | 0, u[a] %= $e;
  for (r && (u.unshift(r), ++i), l = u.length; u[--l] == 0; ) u.pop();
  return t.d = u, t.e = i, pe ? oe(t, f) : t;
}
function Ut(e, t, r) {
  if (e !== ~~e || e < t || e > r)
    throw Error(Ur + e);
}
function Lt(e) {
  var t, r, n, i = e.length - 1, a = "", o = e[0];
  if (i > 0) {
    for (a += o, t = 1; t < i; t++)
      n = e[t] + "", r = de - n.length, r && (a += pr(r)), a += n;
    o = e[t], n = o + "", r = de - n.length, r && (a += pr(r));
  } else if (o === 0)
    return "0";
  for (; o % 10 === 0; ) o /= 10;
  return a + o;
}
var rr = /* @__PURE__ */ function() {
  function e(n, i) {
    var a, o = 0, l = n.length;
    for (n = n.slice(); l--; )
      a = n[l] * i + o, n[l] = a % $e | 0, o = a / $e | 0;
    return o && n.unshift(o), n;
  }
  function t(n, i, a, o) {
    var l, u;
    if (a != o)
      u = a > o ? 1 : -1;
    else
      for (l = u = 0; l < a; l++)
        if (n[l] != i[l]) {
          u = n[l] > i[l] ? 1 : -1;
          break;
        }
    return u;
  }
  function r(n, i, a) {
    for (var o = 0; a--; )
      n[a] -= o, o = n[a] < i[a] ? 1 : 0, n[a] = o * $e + n[a] - i[a];
    for (; !n[0] && n.length > 1; ) n.shift();
  }
  return function(n, i, a, o) {
    var l, u, s, c, f, d, v, p, y, m, g, x, A, b, P, w, O, E, I = n.constructor, _ = n.s == i.s ? 1 : -1, k = n.d, C = i.d;
    if (!n.s) return new I(n);
    if (!i.s) throw Error(mt + "Division by zero");
    for (u = n.e - i.e, O = C.length, P = k.length, v = new I(_), p = v.d = [], s = 0; C[s] == (k[s] || 0); ) ++s;
    if (C[s] > (k[s] || 0) && --u, a == null ? x = a = I.precision : o ? x = a + (ke(n) - ke(i)) + 1 : x = a, x < 0) return new I(0);
    if (x = x / de + 2 | 0, s = 0, O == 1)
      for (c = 0, C = C[0], x++; (s < P || c) && x--; s++)
        A = c * $e + (k[s] || 0), p[s] = A / C | 0, c = A % C | 0;
    else {
      for (c = $e / (C[0] + 1) | 0, c > 1 && (C = e(C, c), k = e(k, c), O = C.length, P = k.length), b = O, y = k.slice(0, O), m = y.length; m < O; ) y[m++] = 0;
      E = C.slice(), E.unshift(0), w = C[0], C[1] >= $e / 2 && ++w;
      do
        c = 0, l = t(C, y, O, m), l < 0 ? (g = y[0], O != m && (g = g * $e + (y[1] || 0)), c = g / w | 0, c > 1 ? (c >= $e && (c = $e - 1), f = e(C, c), d = f.length, m = y.length, l = t(f, y, d, m), l == 1 && (c--, r(f, O < d ? E : C, d))) : (c == 0 && (l = c = 1), f = C.slice()), d = f.length, d < m && f.unshift(0), r(y, f, m), l == -1 && (m = y.length, l = t(C, y, O, m), l < 1 && (c++, r(y, O < m ? E : C, m))), m = y.length) : l === 0 && (c++, y = [0]), p[s++] = c, l && y[0] ? y[m++] = k[b] || 0 : (y = [k[b]], m = 1);
      while ((b++ < P || y[0] !== void 0) && x--);
    }
    return p[0] || p.shift(), v.e = u, oe(v, o ? a + ke(v) + 1 : a);
  };
}();
function kh(e, t) {
  var r, n, i, a, o, l, u = 0, s = 0, c = e.constructor, f = c.precision;
  if (ke(e) > 16) throw Error(oc + ke(e));
  if (!e.s) return new c(it);
  for (pe = !1, l = f, o = new c(0.03125); e.abs().gte(0.1); )
    e = e.times(o), s += 5;
  for (n = Math.log(Nr(2, s)) / Math.LN10 * 2 + 5 | 0, l += n, r = i = a = new c(it), c.precision = l; ; ) {
    if (i = oe(i.times(e), l), r = r.times(++u), o = a.plus(rr(i, r, l)), Lt(o.d).slice(0, l) === Lt(a.d).slice(0, l)) {
      for (; s--; ) a = oe(a.times(a), l);
      return c.precision = f, t == null ? (pe = !0, oe(a, f)) : a;
    }
    a = o;
  }
}
function ke(e) {
  for (var t = e.e * de, r = e.d[0]; r >= 10; r /= 10) t++;
  return t;
}
function ou(e, t, r) {
  if (t > e.LN10.sd())
    throw pe = !0, r && (e.precision = r), Error(mt + "LN10 precision limit exceeded");
  return oe(new e(e.LN10), t);
}
function pr(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function Si(e, t) {
  var r, n, i, a, o, l, u, s, c, f = 1, d = 10, v = e, p = v.d, y = v.constructor, m = y.precision;
  if (v.s < 1) throw Error(mt + (v.s ? "NaN" : "-Infinity"));
  if (v.eq(it)) return new y(0);
  if (t == null ? (pe = !1, s = m) : s = t, v.eq(10))
    return t == null && (pe = !0), ou(y, s);
  if (s += d, y.precision = s, r = Lt(p), n = r.charAt(0), a = ke(v), Math.abs(a) < 15e14) {
    for (; n < 7 && n != 1 || n == 1 && r.charAt(1) > 3; )
      v = v.times(e), r = Lt(v.d), n = r.charAt(0), f++;
    a = ke(v), n > 1 ? (v = new y("0." + r), a++) : v = new y(n + "." + r.slice(1));
  } else
    return u = ou(y, s + 2, m).times(a + ""), v = Si(new y(n + "." + r.slice(1)), s - d).plus(u), y.precision = m, t == null ? (pe = !0, oe(v, m)) : v;
  for (l = o = v = rr(v.minus(it), v.plus(it), s), c = oe(v.times(v), s), i = 3; ; ) {
    if (o = oe(o.times(c), s), u = l.plus(rr(o, new y(i), s)), Lt(u.d).slice(0, s) === Lt(l.d).slice(0, s))
      return l = l.times(2), a !== 0 && (l = l.plus(ou(y, s + 2, m).times(a + ""))), l = rr(l, new y(f), s), y.precision = m, t == null ? (pe = !0, oe(l, m)) : l;
    l = u, i += 2;
  }
}
function I2(e, t) {
  var r, n, i;
  for ((r = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (n = t.search(/e/i)) > 0 ? (r < 0 && (r = n), r += +t.slice(n + 1), t = t.substring(0, n)) : r < 0 && (r = t.length), n = 0; t.charCodeAt(n) === 48; ) ++n;
  for (i = t.length; t.charCodeAt(i - 1) === 48; ) --i;
  if (t = t.slice(n, i), t) {
    if (i -= n, r = r - n - 1, e.e = Nn(r / de), e.d = [], n = (r + 1) % de, r < 0 && (n += de), n < i) {
      for (n && e.d.push(+t.slice(0, n)), i -= de; n < i; ) e.d.push(+t.slice(n, n += de));
      t = t.slice(n), n = de - t.length;
    } else
      n -= i;
    for (; n--; ) t += "0";
    if (e.d.push(+t), pe && (e.e > eo || e.e < -eo)) throw Error(oc + r);
  } else
    e.s = 0, e.e = 0, e.d = [0];
  return e;
}
function oe(e, t, r) {
  var n, i, a, o, l, u, s, c, f = e.d;
  for (o = 1, a = f[0]; a >= 10; a /= 10) o++;
  if (n = t - o, n < 0)
    n += de, i = t, s = f[c = 0];
  else {
    if (c = Math.ceil((n + 1) / de), a = f.length, c >= a) return e;
    for (s = a = f[c], o = 1; a >= 10; a /= 10) o++;
    n %= de, i = n - de + o;
  }
  if (r !== void 0 && (a = Nr(10, o - i - 1), l = s / a % 10 | 0, u = t < 0 || f[c + 1] !== void 0 || s % a, u = r < 4 ? (l || u) && (r == 0 || r == (e.s < 0 ? 3 : 2)) : l > 5 || l == 5 && (r == 4 || u || r == 6 && // Check whether the digit to the left of the rounding digit is odd.
  (n > 0 ? i > 0 ? s / Nr(10, o - i) : 0 : f[c - 1]) % 10 & 1 || r == (e.s < 0 ? 8 : 7))), t < 1 || !f[0])
    return u ? (a = ke(e), f.length = 1, t = t - a - 1, f[0] = Nr(10, (de - t % de) % de), e.e = Nn(-t / de) || 0) : (f.length = 1, f[0] = e.e = e.s = 0), e;
  if (n == 0 ? (f.length = c, a = 1, c--) : (f.length = c + 1, a = Nr(10, de - n), f[c] = i > 0 ? (s / Nr(10, o - i) % Nr(10, i) | 0) * a : 0), u)
    for (; ; )
      if (c == 0) {
        (f[0] += a) == $e && (f[0] = 1, ++e.e);
        break;
      } else {
        if (f[c] += a, f[c] != $e) break;
        f[c--] = 0, a = 1;
      }
  for (n = f.length; f[--n] === 0; ) f.pop();
  if (pe && (e.e > eo || e.e < -eo))
    throw Error(oc + ke(e));
  return e;
}
function Ch(e, t) {
  var r, n, i, a, o, l, u, s, c, f, d = e.constructor, v = d.precision;
  if (!e.s || !t.s)
    return t.s ? t.s = -t.s : t = new d(e), pe ? oe(t, v) : t;
  if (u = e.d, f = t.d, n = t.e, s = e.e, u = u.slice(), o = s - n, o) {
    for (c = o < 0, c ? (r = u, o = -o, l = f.length) : (r = f, n = s, l = u.length), i = Math.max(Math.ceil(v / de), l) + 2, o > i && (o = i, r.length = 1), r.reverse(), i = o; i--; ) r.push(0);
    r.reverse();
  } else {
    for (i = u.length, l = f.length, c = i < l, c && (l = i), i = 0; i < l; i++)
      if (u[i] != f[i]) {
        c = u[i] < f[i];
        break;
      }
    o = 0;
  }
  for (c && (r = u, u = f, f = r, t.s = -t.s), l = u.length, i = f.length - l; i > 0; --i) u[l++] = 0;
  for (i = f.length; i > o; ) {
    if (u[--i] < f[i]) {
      for (a = i; a && u[--a] === 0; ) u[a] = $e - 1;
      --u[a], u[i] += $e;
    }
    u[i] -= f[i];
  }
  for (; u[--l] === 0; ) u.pop();
  for (; u[0] === 0; u.shift()) --n;
  return u[0] ? (t.d = u, t.e = n, pe ? oe(t, v) : t) : new d(0);
}
function Xr(e, t, r) {
  var n, i = ke(e), a = Lt(e.d), o = a.length;
  return t ? (r && (n = r - o) > 0 ? a = a.charAt(0) + "." + a.slice(1) + pr(n) : o > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (i < 0 ? "e" : "e+") + i) : i < 0 ? (a = "0." + pr(-i - 1) + a, r && (n = r - o) > 0 && (a += pr(n))) : i >= o ? (a += pr(i + 1 - o), r && (n = r - i - 1) > 0 && (a = a + "." + pr(n))) : ((n = i + 1) < o && (a = a.slice(0, n) + "." + a.slice(n)), r && (n = r - o) > 0 && (i + 1 === o && (a += "."), a += pr(n))), e.s < 0 ? "-" + a : a;
}
function k2(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function jh(e) {
  var t, r, n;
  function i(a) {
    var o = this;
    if (!(o instanceof i)) return new i(a);
    if (o.constructor = i, a instanceof i) {
      o.s = a.s, o.e = a.e, o.d = (a = a.d) ? a.slice() : a;
      return;
    }
    if (typeof a == "number") {
      if (a * 0 !== 0)
        throw Error(Ur + a);
      if (a > 0)
        o.s = 1;
      else if (a < 0)
        a = -a, o.s = -1;
      else {
        o.s = 0, o.e = 0, o.d = [0];
        return;
      }
      if (a === ~~a && a < 1e7) {
        o.e = 0, o.d = [a];
        return;
      }
      return I2(o, a.toString());
    } else if (typeof a != "string")
      throw Error(Ur + a);
    if (a.charCodeAt(0) === 45 ? (a = a.slice(1), o.s = -1) : o.s = 1, vb.test(a)) I2(o, a);
    else throw Error(Ur + a);
  }
  if (i.prototype = F, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.clone = jh, i.config = i.set = hb, e === void 0 && (e = {}), e)
    for (n = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], t = 0; t < n.length; ) e.hasOwnProperty(r = n[t++]) || (e[r] = this[r]);
  return i.config(e), i;
}
function hb(e) {
  if (!e || typeof e != "object")
    throw Error(mt + "Object expected");
  var t, r, n, i = [
    "precision",
    1,
    $n,
    "rounding",
    0,
    8,
    "toExpNeg",
    -1 / 0,
    0,
    "toExpPos",
    0,
    1 / 0
  ];
  for (t = 0; t < i.length; t += 3)
    if ((n = e[r = i[t]]) !== void 0)
      if (Nn(n) === n && n >= i[t + 1] && n <= i[t + 2]) this[r] = n;
      else throw Error(Ur + r + ": " + n);
  if ((n = e[r = "LN10"]) !== void 0)
    if (n == Math.LN10) this[r] = new this(n);
    else throw Error(Ur + r + ": " + n);
  return this;
}
var lc = jh(db);
it = new lc(1);
const q = lc;
function _h(e) {
  var t;
  return e === 0 ? t = 1 : t = Math.floor(new q(e).abs().log(10).toNumber()) + 1, t;
}
function Mh(e, t, r) {
  for (var n = new q(e), i = 0, a = []; n.lt(t) && i < 1e5; )
    a.push(n.toNumber()), n = n.add(r), i++;
  return a;
}
function Ei(e, t) {
  return gb(e) || yb(e, t) || mb(e, t) || pb();
}
function pb() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function mb(e, t) {
  if (e) {
    if (typeof e == "string") return C2(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? C2(e, t) : void 0;
  }
}
function C2(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function yb(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function gb(e) {
  if (Array.isArray(e)) return e;
}
var Th = (e) => {
  var t = Ei(e, 2), r = t[0], n = t[1], i = r, a = n;
  return r > n && (i = n, a = r), [i, a];
}, uc = (e, t, r) => {
  if (e.lte(0))
    return new q(0);
  var n = _h(e.toNumber()), i = new q(10).pow(n), a = e.div(i), o = n !== 1 ? 0.05 : 0.1, l = new q(Math.ceil(a.div(o).toNumber())).add(r).mul(o), u = l.mul(i);
  return t ? new q(u.toNumber()) : new q(Math.ceil(u.toNumber()));
}, Dh = (e, t, r) => {
  var n;
  if (e.lte(0))
    return new q(0);
  var i = [1, 2, 2.5, 5], a = e.toNumber(), o = Math.floor(new q(a).abs().log(10).toNumber()), l = new q(10).pow(o), u = e.div(l).toNumber(), s = i.findIndex((v) => v >= u - 1e-10);
  if (s === -1 && (l = l.mul(10), s = 0), s += r, s >= i.length) {
    var c = Math.floor(s / i.length);
    s %= i.length, l = l.mul(new q(10).pow(c));
  }
  var f = (n = i[s]) !== null && n !== void 0 ? n : 1, d = new q(f).mul(l);
  return t ? d : new q(Math.ceil(d.toNumber()));
}, bb = (e, t, r) => {
  var n = new q(1), i = new q(e);
  if (!i.isint() && r) {
    var a = Math.abs(e);
    a < 1 ? (n = new q(10).pow(_h(e) - 1), i = new q(Math.floor(i.div(n).toNumber())).mul(n)) : a > 1 && (i = new q(Math.floor(e)));
  } else e === 0 ? i = new q(Math.floor((t - 1) / 2)) : r || (i = new q(Math.floor(e)));
  for (var o = Math.floor((t - 1) / 2), l = [], u = 0; u < t; u++)
    l.push(i.add(new q(u - o).mul(n)).toNumber());
  return l;
}, $h = function(t, r, n, i) {
  var a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0, o = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : uc;
  if (!Number.isFinite((r - t) / (n - 1)))
    return {
      step: new q(0),
      tickMin: new q(0),
      tickMax: new q(0)
    };
  var l = o(new q(r).sub(t).div(n - 1), i, a), u;
  t <= 0 && r >= 0 ? u = new q(0) : (u = new q(t).add(r).div(2), u = u.sub(new q(u).mod(l)));
  var s = Math.ceil(u.sub(t).div(l).toNumber()), c = Math.ceil(new q(r).sub(u).div(l).toNumber()), f = s + c + 1;
  return f > n ? $h(t, r, n, i, a + 1, o) : (f < n && (c = r > 0 ? c + (n - f) : c, s = r > 0 ? s : s + (n - f)), {
    step: l,
    tickMin: u.sub(new q(s).mul(l)),
    tickMax: u.add(new q(c).mul(l))
  });
}, j2 = function(t) {
  var r = Ei(t, 2), n = r[0], i = r[1], a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6, o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, l = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "auto", u = Math.max(a, 2), s = Th([n, i]), c = Ei(s, 2), f = c[0], d = c[1];
  if (f === -1 / 0 || d === 1 / 0) {
    var v = d === 1 / 0 ? [f, ...Array(a - 1).fill(1 / 0)] : [...Array(a - 1).fill(-1 / 0), d];
    return n > i ? v.reverse() : v;
  }
  if (f === d)
    return bb(f, a, o);
  var p = l === "snap125" ? Dh : uc, y = $h(f, d, u, o, 0, p), m = y.step, g = y.tickMin, x = y.tickMax, A = Mh(g, x.add(new q(0.1).mul(m)), m);
  return n > i ? A.reverse() : A;
}, _2 = function(t, r) {
  var n = Ei(t, 2), i = n[0], a = n[1], o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, l = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "auto", u = Th([i, a]), s = Ei(u, 2), c = s[0], f = s[1];
  if (c === -1 / 0 || f === 1 / 0)
    return [i, a];
  if (c === f)
    return [c];
  var d = l === "snap125" ? Dh : uc, v = Math.max(r, 2), p = d(new q(f).sub(c).div(v - 1), o, 0), y = [...Mh(new q(c), new q(f), p), f];
  if (o === !1) {
    y = y.map((g) => Math.round(g));
    var m = y.length - 1;
    m > 0 && y[m] === y[m - 1] && (y = y.slice(0, m));
  }
  return i > a ? y.reverse() : y;
}, Nh = (e) => e.rootProps.maxBarSize, xb = (e) => e.rootProps.barGap, Rh = (e) => e.rootProps.barCategoryGap, wb = (e) => e.rootProps.barSize, Gi = (e) => e.rootProps.stackOffset, Lh = (e) => e.rootProps.reverseStackOrder, sc = (e) => e.options.chartName, cc = (e) => e.rootProps.syncId, zh = (e) => e.rootProps.syncMethod, fc = (e) => e.options.eventEmitter, Ab = (e) => e.rootProps.baseValue, Oe = {
  /**
   * CartesianGrid and PolarGrid
   */
  grid: -100,
  /**
   * Background of Bar and RadialBar.
   * This is not visible by default but can be enabled by setting background={true} on Bar or RadialBar.
   */
  barBackground: -50,
  /*
   * other chart elements or custom elements without specific zIndex
   * render in here, at zIndex 0
   */
  /**
   * Area, Pie, Radar, and ReferenceArea
   */
  area: 100,
  /**
   * Cursor is embedded inside Tooltip and controlled by it.
   * The Tooltip itself has a separate portal and is not included in the zIndex system;
   * Cursor is the decoration inside the chart area. CursorRectangle is a rectangle box.
   * It renders below bar so that in a stacked bar chart the cursor rectangle does not hide the other bars.
   */
  cursorRectangle: 200,
  /**
   * Bar and RadialBar
   */
  bar: 300,
  /**
   * Line and ReferenceLine, and ErrorBor
   */
  line: 400,
  /**
   * XAxis and YAxis and PolarAngleAxis and PolarRadiusAxis ticks and lines and children
   */
  axis: 500,
  /**
   * Scatter and ReferenceDot,
   * and Dots of Line and Area and Radar if they have dot=true
   */
  scatter: 600,
  /**
   * Hovering over a Bar or RadialBar renders a highlight rectangle
   */
  activeBar: 1e3,
  /**
   * Cursor is embedded inside Tooltip and controlled by it.
   * The Tooltip itself has a separate portal and is not included in the zIndex system;
   * Cursor is the decoration inside the chart area, usually a cross or a box.
   * CursorLine is a line cursor rendered in Line, Area, Scatter, Radar charts.
   * It renders above the Line and Scatter so that it is always visible.
   * It renders below active dot so that the dot is always visible and shows the current point.
   * We're also assuming that the active dot is small enough that it does not fully cover the cursor line.
   *
   * This also applies to the radial cursor in RadialBarChart.
   */
  cursorLine: 1100,
  /**
   * Hovering over a Point in Line, Area, Scatter, Radar renders a highlight dot
   */
  activeDot: 1200,
  /**
   * LabelList and Label, including Axis labels
   */
  label: 2e3
}, _r = {
  allowDecimals: !1,
  // if I set this to false then Tooltip synchronisation stops working in Radar, wtf
  allowDataOverflow: !1,
  angleAxisId: 0,
  reversed: !1,
  scale: "auto",
  tick: !0,
  type: "auto"
}, Tt = {
  allowDataOverflow: !1,
  allowDecimals: !1,
  allowDuplicatedCategory: !0,
  includeHidden: !1,
  radiusAxisId: 0,
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  type: "auto"
}, al = (e, t) => {
  if (!(!e || !t))
    return e != null && e.reversed ? [t[1], t[0]] : t;
};
function ol(e, t, r) {
  if (r !== "auto")
    return r;
  if (e != null)
    return kt(e, t) ? "category" : "number";
}
function M2(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function to(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? M2(Object(r), !0).forEach(function(n) {
      Pb(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : M2(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Pb(e, t, r) {
  return (t = Ob(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Ob(e) {
  var t = Sb(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Sb(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var T2 = {
  allowDataOverflow: _r.allowDataOverflow,
  allowDecimals: _r.allowDecimals,
  allowDuplicatedCategory: !1,
  // defaultPolarAngleAxisProps.allowDuplicatedCategory has it set to true but the actual axis rendering ignores the prop because reasons,
  dataKey: void 0,
  domain: void 0,
  id: _r.angleAxisId,
  includeHidden: !1,
  name: void 0,
  reversed: _r.reversed,
  scale: _r.scale,
  tick: _r.tick,
  tickCount: void 0,
  ticks: void 0,
  type: _r.type,
  unit: void 0,
  niceTicks: "auto"
}, D2 = {
  allowDataOverflow: Tt.allowDataOverflow,
  allowDecimals: Tt.allowDecimals,
  allowDuplicatedCategory: Tt.allowDuplicatedCategory,
  dataKey: void 0,
  domain: void 0,
  id: Tt.radiusAxisId,
  includeHidden: Tt.includeHidden,
  name: void 0,
  reversed: Tt.reversed,
  scale: Tt.scale,
  tick: Tt.tick,
  tickCount: Tt.tickCount,
  ticks: void 0,
  type: Tt.type,
  unit: void 0,
  niceTicks: "auto"
}, Eb = (e, t) => {
  if (t != null)
    return e.polarAxis.angleAxis[t];
}, dc = S([Eb, ic], (e, t) => {
  var r;
  if (e != null)
    return e;
  var n = (r = ol(t, "angleAxis", T2.type)) !== null && r !== void 0 ? r : "category";
  return to(to({}, T2), {}, {
    type: n
  });
}), Ib = (e, t) => e.polarAxis.radiusAxis[t], vc = S([Ib, ic], (e, t) => {
  var r;
  if (e != null)
    return e;
  var n = (r = ol(t, "radiusAxis", D2.type)) !== null && r !== void 0 ? r : "category";
  return to(to({}, D2), {}, {
    type: n
  });
}), ll = (e) => e.polarOptions, hc = S([ur, sr, Me], bh), Bh = S([ll, hc], (e, t) => {
  if (e != null)
    return Ve(e.innerRadius, t, 0);
}), Wh = S([ll, hc], (e, t) => {
  if (e != null)
    return Ve(e.outerRadius, t, t * 0.8);
}), kb = (e) => {
  if (e == null)
    return [0, 0];
  var t = e.startAngle, r = e.endAngle;
  return [t, r];
}, Fh = S([ll], kb);
S([dc, Fh], al);
var Kh = S([hc, Bh, Wh], (e, t, r) => {
  if (!(e == null || t == null || r == null))
    return [t, r];
});
S([vc, Kh], al);
var Uh = S([X, ll, Bh, Wh, ur, sr], (e, t, r, n, i, a) => {
  if (!(e !== "centric" && e !== "radial" || t == null || r == null || n == null)) {
    var o = t.cx, l = t.cy, u = t.startAngle, s = t.endAngle;
    return {
      cx: Ve(o, i, i / 2),
      cy: Ve(l, a, a / 2),
      innerRadius: r,
      outerRadius: n,
      startAngle: u,
      endAngle: s,
      clockWise: !1
      // this property look useful, why not use it?
    };
  }
}), xe = (e, t) => t, Vi = (e, t, r) => r;
function ul(e) {
  return e == null ? void 0 : e.id;
}
function Hh(e, t, r) {
  var n = t.chartData, i = n === void 0 ? [] : n, a = r.allowDuplicatedCategory, o = r.dataKey, l = /* @__PURE__ */ new Map();
  return e.forEach((u) => {
    var s, c = (s = u.data) !== null && s !== void 0 ? s : i;
    if (!(c == null || c.length === 0)) {
      var f = ul(u);
      c.forEach((d, v) => {
        var p = o == null || a ? v : String(J(d, o, null)), y = J(d, u.dataKey, 0), m;
        l.has(p) ? m = l.get(p) : m = {}, Object.assign(m, {
          [f]: y
        }), l.set(p, m);
      });
    }
  }), Array.from(l.values());
}
function sl(e) {
  return "stackId" in e && e.stackId != null && e.dataKey != null;
}
var Yi = (e, t) => e === t ? !0 : e == null || t == null ? !1 : e[0] === t[0] && e[1] === t[1];
function cl(e, t) {
  return Array.isArray(e) && Array.isArray(t) && e.length === 0 && t.length === 0 ? !0 : e === t;
}
function Cb(e, t) {
  if (e.length === t.length) {
    for (var r = 0; r < e.length; r++)
      if (e[r] !== t[r])
        return !1;
    return !0;
  }
  return !1;
}
var ze = (e) => {
  var t = X(e);
  return t === "horizontal" ? "xAxis" : t === "vertical" ? "yAxis" : t === "centric" ? "angleAxis" : "radiusAxis";
}, Rn = (e) => e.tooltip.settings.axisId;
function pc(e) {
  if (e != null) {
    var t = e.ticks, r = e.bandwidth, n = e.range(), i = [Math.min(...n), Math.max(...n)];
    return {
      domain: () => e.domain(),
      range: function(a) {
        function o() {
          return a.apply(this, arguments);
        }
        return o.toString = function() {
          return a.toString();
        }, o;
      }(() => i),
      rangeMin: () => i[0],
      rangeMax: () => i[1],
      isInRange(a) {
        var o = i[0], l = i[1];
        return o <= l ? a >= o && a <= l : a >= l && a <= o;
      },
      bandwidth: r ? () => r.call(e) : void 0,
      ticks: t ? (a) => t.call(e, a) : void 0,
      map: (a, o) => {
        var l = e(a);
        if (l != null) {
          if (e.bandwidth && o !== null && o !== void 0 && o.position) {
            var u = e.bandwidth();
            switch (o.position) {
              case "middle":
                l += u / 2;
                break;
              case "end":
                l += u;
                break;
            }
          }
          return l;
        }
      }
    };
  }
}
var Gh = (e, t) => {
  if (t != null)
    switch (e) {
      case "linear": {
        if (!zt(t)) {
          for (var r, n, i = 0; i < t.length; i++) {
            var a = t[i];
            Y(a) && ((r === void 0 || a < r) && (r = a), (n === void 0 || a > n) && (n = a));
          }
          return r !== void 0 && n !== void 0 ? [r, n] : void 0;
        }
        return t;
      }
      default:
        return t;
    }
};
function gr(e, t) {
  return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function jb(e, t) {
  return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function mc(e) {
  let t, r, n;
  e.length !== 2 ? (t = gr, r = (l, u) => gr(e(l), u), n = (l, u) => e(l) - u) : (t = e === gr || e === jb ? e : _b, r = e, n = e);
  function i(l, u, s = 0, c = l.length) {
    if (s < c) {
      if (t(u, u) !== 0) return c;
      do {
        const f = s + c >>> 1;
        r(l[f], u) < 0 ? s = f + 1 : c = f;
      } while (s < c);
    }
    return s;
  }
  function a(l, u, s = 0, c = l.length) {
    if (s < c) {
      if (t(u, u) !== 0) return c;
      do {
        const f = s + c >>> 1;
        r(l[f], u) <= 0 ? s = f + 1 : c = f;
      } while (s < c);
    }
    return s;
  }
  function o(l, u, s = 0, c = l.length) {
    const f = i(l, u, s, c - 1);
    return f > s && n(l[f - 1], u) > -n(l[f], u) ? f - 1 : f;
  }
  return { left: i, center: o, right: a };
}
function _b() {
  return 0;
}
function Vh(e) {
  return e === null ? NaN : +e;
}
function* Mb(e, t) {
  for (let r of e)
    r != null && (r = +r) >= r && (yield r);
}
const Tb = mc(gr), qi = Tb.right;
mc(Vh).center;
class Zr {
  constructor() {
    this._partials = new Float64Array(32), this._n = 0;
  }
  add(t) {
    const r = this._partials;
    let n = 0;
    for (let i = 0; i < this._n && i < 32; i++) {
      const a = r[i], o = t + a, l = Math.abs(t) < Math.abs(a) ? t - (o - a) : a - (o - t);
      l && (r[n++] = l), t = o;
    }
    return r[n] = t, this._n = n + 1, this;
  }
  valueOf() {
    const t = this._partials;
    let r = this._n, n, i, a, o = 0;
    if (r > 0) {
      for (o = t[--r]; r > 0 && (n = o, i = t[--r], o = n + i, a = i - (o - n), !a); )
        ;
      r > 0 && (a < 0 && t[r - 1] < 0 || a > 0 && t[r - 1] > 0) && (i = a * 2, n = o + i, i == n - o && (o = n));
    }
    return o;
  }
}
class $2 extends Map {
  constructor(t, r = Nb) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: r } }), t != null) for (const [n, i] of t) this.set(n, i);
  }
  get(t) {
    return super.get(N2(this, t));
  }
  has(t) {
    return super.has(N2(this, t));
  }
  set(t, r) {
    return super.set(Db(this, t), r);
  }
  delete(t) {
    return super.delete($b(this, t));
  }
}
function N2({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : r;
}
function Db({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : (e.set(n, r), r);
}
function $b({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) && (r = e.get(n), e.delete(n)), r;
}
function Nb(e) {
  return e !== null && typeof e == "object" ? e.valueOf() : e;
}
function Rb(e = gr) {
  if (e === gr) return Yh;
  if (typeof e != "function") throw new TypeError("compare is not a function");
  return (t, r) => {
    const n = e(t, r);
    return n || n === 0 ? n : (e(r, r) === 0) - (e(t, t) === 0);
  };
}
function Yh(e, t) {
  return (e == null || !(e >= e)) - (t == null || !(t >= t)) || (e < t ? -1 : e > t ? 1 : 0);
}
const Lb = Math.sqrt(50), zb = Math.sqrt(10), Bb = Math.sqrt(2);
function ro(e, t, r) {
  const n = (t - e) / Math.max(0, r), i = Math.floor(Math.log10(n)), a = n / Math.pow(10, i), o = a >= Lb ? 10 : a >= zb ? 5 : a >= Bb ? 2 : 1;
  let l, u, s;
  return i < 0 ? (s = Math.pow(10, -i) / o, l = Math.round(e * s), u = Math.round(t * s), l / s < e && ++l, u / s > t && --u, s = -s) : (s = Math.pow(10, i) * o, l = Math.round(e / s), u = Math.round(t / s), l * s < e && ++l, u * s > t && --u), u < l && 0.5 <= r && r < 2 ? ro(e, t, r * 2) : [l, u, s];
}
function Zu(e, t, r) {
  if (t = +t, e = +e, r = +r, !(r > 0)) return [];
  if (e === t) return [e];
  const n = t < e, [i, a, o] = n ? ro(t, e, r) : ro(e, t, r);
  if (!(a >= i)) return [];
  const l = a - i + 1, u = new Array(l);
  if (n)
    if (o < 0) for (let s = 0; s < l; ++s) u[s] = (a - s) / -o;
    else for (let s = 0; s < l; ++s) u[s] = (a - s) * o;
  else if (o < 0) for (let s = 0; s < l; ++s) u[s] = (i + s) / -o;
  else for (let s = 0; s < l; ++s) u[s] = (i + s) * o;
  return u;
}
function Qu(e, t, r) {
  return t = +t, e = +e, r = +r, ro(e, t, r)[2];
}
function Ju(e, t, r) {
  t = +t, e = +e, r = +r;
  const n = t < e, i = n ? Qu(t, e, r) : Qu(e, t, r);
  return (n ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function R2(e, t) {
  let r;
  for (const n of e)
    n != null && (r < n || r === void 0 && n >= n) && (r = n);
  return r;
}
function L2(e, t) {
  let r;
  for (const n of e)
    n != null && (r > n || r === void 0 && n >= n) && (r = n);
  return r;
}
function qh(e, t, r = 0, n = 1 / 0, i) {
  if (t = Math.floor(t), r = Math.floor(Math.max(0, r)), n = Math.floor(Math.min(e.length - 1, n)), !(r <= t && t <= n)) return e;
  for (i = i === void 0 ? Yh : Rb(i); n > r; ) {
    if (n - r > 600) {
      const u = n - r + 1, s = t - r + 1, c = Math.log(u), f = 0.5 * Math.exp(2 * c / 3), d = 0.5 * Math.sqrt(c * f * (u - f) / u) * (s - u / 2 < 0 ? -1 : 1), v = Math.max(r, Math.floor(t - s * f / u + d)), p = Math.min(n, Math.floor(t + (u - s) * f / u + d));
      qh(e, t, v, p, i);
    }
    const a = e[t];
    let o = r, l = n;
    for (Xn(e, r, t), i(e[n], a) > 0 && Xn(e, r, n); o < l; ) {
      for (Xn(e, o, l), ++o, --l; i(e[o], a) < 0; ) ++o;
      for (; i(e[l], a) > 0; ) --l;
    }
    i(e[r], a) === 0 ? Xn(e, r, l) : (++l, Xn(e, l, n)), l <= t && (r = l + 1), t <= l && (n = l - 1);
  }
  return e;
}
function Xn(e, t, r) {
  const n = e[t];
  e[t] = e[r], e[r] = n;
}
function Wb(e, t, r) {
  if (e = Float64Array.from(Mb(e)), !(!(n = e.length) || isNaN(t = +t))) {
    if (t <= 0 || n < 2) return L2(e);
    if (t >= 1) return R2(e);
    var n, i = (n - 1) * t, a = Math.floor(i), o = R2(qh(e, a).subarray(0, a + 1)), l = L2(e.subarray(a + 1));
    return o + (l - o) * (i - a);
  }
}
function Fb(e, t, r = Vh) {
  if (!(!(n = e.length) || isNaN(t = +t))) {
    if (t <= 0 || n < 2) return +r(e[0], 0, e);
    if (t >= 1) return +r(e[n - 1], n - 1, e);
    var n, i = (n - 1) * t, a = Math.floor(i), o = +r(e[a], a, e), l = +r(e[a + 1], a + 1, e);
    return o + (l - o) * (i - a);
  }
}
function* Kb(e) {
  for (const t of e)
    yield* t;
}
function Xh(e) {
  return Array.from(Kb(e));
}
function Ub(e, t, r) {
  e = +e, t = +t, r = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +r;
  for (var n = -1, i = Math.max(0, Math.ceil((t - e) / r)) | 0, a = new Array(i); ++n < i; )
    a[n] = e + n * r;
  return a;
}
function gt(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e);
      break;
    default:
      this.range(t).domain(e);
      break;
  }
  return this;
}
function cr(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1: {
      typeof e == "function" ? this.interpolator(e) : this.range(e);
      break;
    }
    default: {
      this.domain(e), typeof t == "function" ? this.interpolator(t) : this.range(t);
      break;
    }
  }
  return this;
}
const es = Symbol("implicit");
function yc() {
  var e = new $2(), t = [], r = [], n = es;
  function i(a) {
    let o = e.get(a);
    if (o === void 0) {
      if (n !== es) return n;
      e.set(a, o = t.push(a) - 1);
    }
    return r[o % r.length];
  }
  return i.domain = function(a) {
    if (!arguments.length) return t.slice();
    t = [], e = new $2();
    for (const o of a)
      e.has(o) || e.set(o, t.push(o) - 1);
    return i;
  }, i.range = function(a) {
    return arguments.length ? (r = Array.from(a), i) : r.slice();
  }, i.unknown = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, i.copy = function() {
    return yc(t, r).unknown(n);
  }, gt.apply(i, arguments), i;
}
function gc() {
  var e = yc().unknown(void 0), t = e.domain, r = e.range, n = 0, i = 1, a, o, l = !1, u = 0, s = 0, c = 0.5;
  delete e.unknown;
  function f() {
    var d = t().length, v = i < n, p = v ? i : n, y = v ? n : i;
    a = (y - p) / Math.max(1, d - u + s * 2), l && (a = Math.floor(a)), p += (y - p - a * (d - u)) * c, o = a * (1 - u), l && (p = Math.round(p), o = Math.round(o));
    var m = Ub(d).map(function(g) {
      return p + a * g;
    });
    return r(v ? m.reverse() : m);
  }
  return e.domain = function(d) {
    return arguments.length ? (t(d), f()) : t();
  }, e.range = function(d) {
    return arguments.length ? ([n, i] = d, n = +n, i = +i, f()) : [n, i];
  }, e.rangeRound = function(d) {
    return [n, i] = d, n = +n, i = +i, l = !0, f();
  }, e.bandwidth = function() {
    return o;
  }, e.step = function() {
    return a;
  }, e.round = function(d) {
    return arguments.length ? (l = !!d, f()) : l;
  }, e.padding = function(d) {
    return arguments.length ? (u = Math.min(1, s = +d), f()) : u;
  }, e.paddingInner = function(d) {
    return arguments.length ? (u = Math.min(1, d), f()) : u;
  }, e.paddingOuter = function(d) {
    return arguments.length ? (s = +d, f()) : s;
  }, e.align = function(d) {
    return arguments.length ? (c = Math.max(0, Math.min(1, d)), f()) : c;
  }, e.copy = function() {
    return gc(t(), [n, i]).round(l).paddingInner(u).paddingOuter(s).align(c);
  }, gt.apply(f(), arguments);
}
function Zh(e) {
  var t = e.copy;
  return e.padding = e.paddingOuter, delete e.paddingInner, delete e.paddingOuter, e.copy = function() {
    return Zh(t());
  }, e;
}
function Hb() {
  return Zh(gc.apply(null, arguments).paddingInner(1));
}
function bc(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function Qh(e, t) {
  var r = Object.create(e.prototype);
  for (var n in t) r[n] = t[n];
  return r;
}
function Xi() {
}
var Ii = 0.7, no = 1 / Ii, wn = "\\s*([+-]?\\d+)\\s*", ki = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Bt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Gb = /^#([0-9a-f]{3,8})$/, Vb = new RegExp(`^rgb\\(${wn},${wn},${wn}\\)$`), Yb = new RegExp(`^rgb\\(${Bt},${Bt},${Bt}\\)$`), qb = new RegExp(`^rgba\\(${wn},${wn},${wn},${ki}\\)$`), Xb = new RegExp(`^rgba\\(${Bt},${Bt},${Bt},${ki}\\)$`), Zb = new RegExp(`^hsl\\(${ki},${Bt},${Bt}\\)$`), Qb = new RegExp(`^hsla\\(${ki},${Bt},${Bt},${ki}\\)$`), z2 = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
bc(Xi, Ci, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: B2,
  // Deprecated! Use color.formatHex.
  formatHex: B2,
  formatHex8: Jb,
  formatHsl: ex,
  formatRgb: W2,
  toString: W2
});
function B2() {
  return this.rgb().formatHex();
}
function Jb() {
  return this.rgb().formatHex8();
}
function ex() {
  return Jh(this).formatHsl();
}
function W2() {
  return this.rgb().formatRgb();
}
function Ci(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = Gb.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? F2(t) : r === 3 ? new tt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? pa(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? pa(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Vb.exec(e)) ? new tt(t[1], t[2], t[3], 1) : (t = Yb.exec(e)) ? new tt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = qb.exec(e)) ? pa(t[1], t[2], t[3], t[4]) : (t = Xb.exec(e)) ? pa(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Zb.exec(e)) ? H2(t[1], t[2] / 100, t[3] / 100, 1) : (t = Qb.exec(e)) ? H2(t[1], t[2] / 100, t[3] / 100, t[4]) : z2.hasOwnProperty(e) ? F2(z2[e]) : e === "transparent" ? new tt(NaN, NaN, NaN, 0) : null;
}
function F2(e) {
  return new tt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function pa(e, t, r, n) {
  return n <= 0 && (e = t = r = NaN), new tt(e, t, r, n);
}
function tx(e) {
  return e instanceof Xi || (e = Ci(e)), e ? (e = e.rgb(), new tt(e.r, e.g, e.b, e.opacity)) : new tt();
}
function ts(e, t, r, n) {
  return arguments.length === 1 ? tx(e) : new tt(e, t, r, n ?? 1);
}
function tt(e, t, r, n) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +n;
}
bc(tt, ts, Qh(Xi, {
  brighter(e) {
    return e = e == null ? no : Math.pow(no, e), new tt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Ii : Math.pow(Ii, e), new tt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new tt(Hr(this.r), Hr(this.g), Hr(this.b), io(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: K2,
  // Deprecated! Use color.formatHex.
  formatHex: K2,
  formatHex8: rx,
  formatRgb: U2,
  toString: U2
}));
function K2() {
  return `#${Br(this.r)}${Br(this.g)}${Br(this.b)}`;
}
function rx() {
  return `#${Br(this.r)}${Br(this.g)}${Br(this.b)}${Br((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function U2() {
  const e = io(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Hr(this.r)}, ${Hr(this.g)}, ${Hr(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function io(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Hr(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Br(e) {
  return e = Hr(e), (e < 16 ? "0" : "") + e.toString(16);
}
function H2(e, t, r, n) {
  return n <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new St(e, t, r, n);
}
function Jh(e) {
  if (e instanceof St) return new St(e.h, e.s, e.l, e.opacity);
  if (e instanceof Xi || (e = Ci(e)), !e) return new St();
  if (e instanceof St) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, n = e.b / 255, i = Math.min(t, r, n), a = Math.max(t, r, n), o = NaN, l = a - i, u = (a + i) / 2;
  return l ? (t === a ? o = (r - n) / l + (r < n) * 6 : r === a ? o = (n - t) / l + 2 : o = (t - r) / l + 4, l /= u < 0.5 ? a + i : 2 - a - i, o *= 60) : l = u > 0 && u < 1 ? 0 : o, new St(o, l, u, e.opacity);
}
function nx(e, t, r, n) {
  return arguments.length === 1 ? Jh(e) : new St(e, t, r, n ?? 1);
}
function St(e, t, r, n) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +n;
}
bc(St, nx, Qh(Xi, {
  brighter(e) {
    return e = e == null ? no : Math.pow(no, e), new St(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Ii : Math.pow(Ii, e), new St(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, n = r + (r < 0.5 ? r : 1 - r) * t, i = 2 * r - n;
    return new tt(
      lu(e >= 240 ? e - 240 : e + 120, i, n),
      lu(e, i, n),
      lu(e < 120 ? e + 240 : e - 120, i, n),
      this.opacity
    );
  },
  clamp() {
    return new St(G2(this.h), ma(this.s), ma(this.l), io(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = io(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${G2(this.h)}, ${ma(this.s) * 100}%, ${ma(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function G2(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function ma(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function lu(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const xc = (e) => () => e;
function ix(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function ax(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(n) {
    return Math.pow(e + n * t, r);
  };
}
function ox(e) {
  return (e = +e) == 1 ? ep : function(t, r) {
    return r - t ? ax(t, r, e) : xc(isNaN(t) ? r : t);
  };
}
function ep(e, t) {
  var r = t - e;
  return r ? ix(e, r) : xc(isNaN(e) ? t : e);
}
const V2 = function e(t) {
  var r = ox(t);
  function n(i, a) {
    var o = r((i = ts(i)).r, (a = ts(a)).r), l = r(i.g, a.g), u = r(i.b, a.b), s = ep(i.opacity, a.opacity);
    return function(c) {
      return i.r = o(c), i.g = l(c), i.b = u(c), i.opacity = s(c), i + "";
    };
  }
  return n.gamma = e, n;
}(1);
function lx(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, n = t.slice(), i;
  return function(a) {
    for (i = 0; i < r; ++i) n[i] = e[i] * (1 - a) + t[i] * a;
    return n;
  };
}
function ux(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function sx(e, t) {
  var r = t ? t.length : 0, n = e ? Math.min(r, e.length) : 0, i = new Array(n), a = new Array(r), o;
  for (o = 0; o < n; ++o) i[o] = Ln(e[o], t[o]);
  for (; o < r; ++o) a[o] = t[o];
  return function(l) {
    for (o = 0; o < n; ++o) a[o] = i[o](l);
    return a;
  };
}
function cx(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(n) {
    return r.setTime(e * (1 - n) + t * n), r;
  };
}
function ao(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function fx(e, t) {
  var r = {}, n = {}, i;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (i in t)
    i in e ? r[i] = Ln(e[i], t[i]) : n[i] = t[i];
  return function(a) {
    for (i in r) n[i] = r[i](a);
    return n;
  };
}
var rs = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, uu = new RegExp(rs.source, "g");
function dx(e) {
  return function() {
    return e;
  };
}
function vx(e) {
  return function(t) {
    return e(t) + "";
  };
}
function hx(e, t) {
  var r = rs.lastIndex = uu.lastIndex = 0, n, i, a, o = -1, l = [], u = [];
  for (e = e + "", t = t + ""; (n = rs.exec(e)) && (i = uu.exec(t)); )
    (a = i.index) > r && (a = t.slice(r, a), l[o] ? l[o] += a : l[++o] = a), (n = n[0]) === (i = i[0]) ? l[o] ? l[o] += i : l[++o] = i : (l[++o] = null, u.push({ i: o, x: ao(n, i) })), r = uu.lastIndex;
  return r < t.length && (a = t.slice(r), l[o] ? l[o] += a : l[++o] = a), l.length < 2 ? u[0] ? vx(u[0].x) : dx(t) : (t = u.length, function(s) {
    for (var c = 0, f; c < t; ++c) l[(f = u[c]).i] = f.x(s);
    return l.join("");
  });
}
function Ln(e, t) {
  var r = typeof t, n;
  return t == null || r === "boolean" ? xc(t) : (r === "number" ? ao : r === "string" ? (n = Ci(t)) ? (t = n, V2) : hx : t instanceof Ci ? V2 : t instanceof Date ? cx : ux(t) ? lx : Array.isArray(t) ? sx : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? fx : ao)(e, t);
}
function wc(e, t) {
  return e = +e, t = +t, function(r) {
    return Math.round(e * (1 - r) + t * r);
  };
}
function px(e, t) {
  t === void 0 && (t = e, e = Ln);
  for (var r = 0, n = t.length - 1, i = t[0], a = new Array(n < 0 ? 0 : n); r < n; ) a[r] = e(i, i = t[++r]);
  return function(o) {
    var l = Math.max(0, Math.min(n - 1, Math.floor(o *= n)));
    return a[l](o - l);
  };
}
function mx(e) {
  return function() {
    return e;
  };
}
function oo(e) {
  return +e;
}
var Y2 = [0, 1];
function Ze(e) {
  return e;
}
function ns(e, t) {
  return (t -= e = +e) ? function(r) {
    return (r - e) / t;
  } : mx(isNaN(t) ? NaN : 0.5);
}
function yx(e, t) {
  var r;
  return e > t && (r = e, e = t, t = r), function(n) {
    return Math.max(e, Math.min(t, n));
  };
}
function gx(e, t, r) {
  var n = e[0], i = e[1], a = t[0], o = t[1];
  return i < n ? (n = ns(i, n), a = r(o, a)) : (n = ns(n, i), a = r(a, o)), function(l) {
    return a(n(l));
  };
}
function bx(e, t, r) {
  var n = Math.min(e.length, t.length) - 1, i = new Array(n), a = new Array(n), o = -1;
  for (e[n] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++o < n; )
    i[o] = ns(e[o], e[o + 1]), a[o] = r(t[o], t[o + 1]);
  return function(l) {
    var u = qi(e, l, 1, n) - 1;
    return a[u](i[u](l));
  };
}
function Zi(e, t) {
  return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function fl() {
  var e = Y2, t = Y2, r = Ln, n, i, a, o = Ze, l, u, s;
  function c() {
    var d = Math.min(e.length, t.length);
    return o !== Ze && (o = yx(e[0], e[d - 1])), l = d > 2 ? bx : gx, u = s = null, f;
  }
  function f(d) {
    return d == null || isNaN(d = +d) ? a : (u || (u = l(e.map(n), t, r)))(n(o(d)));
  }
  return f.invert = function(d) {
    return o(i((s || (s = l(t, e.map(n), ao)))(d)));
  }, f.domain = function(d) {
    return arguments.length ? (e = Array.from(d, oo), c()) : e.slice();
  }, f.range = function(d) {
    return arguments.length ? (t = Array.from(d), c()) : t.slice();
  }, f.rangeRound = function(d) {
    return t = Array.from(d), r = wc, c();
  }, f.clamp = function(d) {
    return arguments.length ? (o = d ? !0 : Ze, c()) : o !== Ze;
  }, f.interpolate = function(d) {
    return arguments.length ? (r = d, c()) : r;
  }, f.unknown = function(d) {
    return arguments.length ? (a = d, f) : a;
  }, function(d, v) {
    return n = d, i = v, c();
  };
}
function Ac() {
  return fl()(Ze, Ze);
}
function xx(e) {
  return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
}
function lo(e, t) {
  if (!isFinite(e) || e === 0) return null;
  var r = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e"), n = e.slice(0, r);
  return [
    n.length > 1 ? n[0] + n.slice(2) : n,
    +e.slice(r + 1)
  ];
}
function En(e) {
  return e = lo(Math.abs(e)), e ? e[1] : NaN;
}
function wx(e, t) {
  return function(r, n) {
    for (var i = r.length, a = [], o = 0, l = e[0], u = 0; i > 0 && l > 0 && (u + l + 1 > n && (l = Math.max(1, n - u)), a.push(r.substring(i -= l, i + l)), !((u += l + 1) > n)); )
      l = e[o = (o + 1) % e.length];
    return a.reverse().join(t);
  };
}
function Ax(e) {
  return function(t) {
    return t.replace(/[0-9]/g, function(r) {
      return e[+r];
    });
  };
}
var Px = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function ji(e) {
  if (!(t = Px.exec(e))) throw new Error("invalid format: " + e);
  var t;
  return new Pc({
    fill: t[1],
    align: t[2],
    sign: t[3],
    symbol: t[4],
    zero: t[5],
    width: t[6],
    comma: t[7],
    precision: t[8] && t[8].slice(1),
    trim: t[9],
    type: t[10]
  });
}
ji.prototype = Pc.prototype;
function Pc(e) {
  this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
Pc.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function Ox(e) {
  e: for (var t = e.length, r = 1, n = -1, i; r < t; ++r)
    switch (e[r]) {
      case ".":
        n = i = r;
        break;
      case "0":
        n === 0 && (n = r), i = r;
        break;
      default:
        if (!+e[r]) break e;
        n > 0 && (n = 0);
        break;
    }
  return n > 0 ? e.slice(0, n) + e.slice(i + 1) : e;
}
var uo;
function Sx(e, t) {
  var r = lo(e, t);
  if (!r) return uo = void 0, e.toPrecision(t);
  var n = r[0], i = r[1], a = i - (uo = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, o = n.length;
  return a === o ? n : a > o ? n + new Array(a - o + 1).join("0") : a > 0 ? n.slice(0, a) + "." + n.slice(a) : "0." + new Array(1 - a).join("0") + lo(e, Math.max(0, t + a - 1))[0];
}
function q2(e, t) {
  var r = lo(e, t);
  if (!r) return e + "";
  var n = r[0], i = r[1];
  return i < 0 ? "0." + new Array(-i).join("0") + n : n.length > i + 1 ? n.slice(0, i + 1) + "." + n.slice(i + 1) : n + new Array(i - n.length + 2).join("0");
}
const X2 = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: (e) => Math.round(e).toString(2),
  c: (e) => e + "",
  d: xx,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: (e) => Math.round(e).toString(8),
  p: (e, t) => q2(e * 100, t),
  r: q2,
  s: Sx,
  X: (e) => Math.round(e).toString(16).toUpperCase(),
  x: (e) => Math.round(e).toString(16)
};
function Z2(e) {
  return e;
}
var Q2 = Array.prototype.map, J2 = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function Ex(e) {
  var t = e.grouping === void 0 || e.thousands === void 0 ? Z2 : wx(Q2.call(e.grouping, Number), e.thousands + ""), r = e.currency === void 0 ? "" : e.currency[0] + "", n = e.currency === void 0 ? "" : e.currency[1] + "", i = e.decimal === void 0 ? "." : e.decimal + "", a = e.numerals === void 0 ? Z2 : Ax(Q2.call(e.numerals, String)), o = e.percent === void 0 ? "%" : e.percent + "", l = e.minus === void 0 ? "−" : e.minus + "", u = e.nan === void 0 ? "NaN" : e.nan + "";
  function s(f, d) {
    f = ji(f);
    var v = f.fill, p = f.align, y = f.sign, m = f.symbol, g = f.zero, x = f.width, A = f.comma, b = f.precision, P = f.trim, w = f.type;
    w === "n" ? (A = !0, w = "g") : X2[w] || (b === void 0 && (b = 12), P = !0, w = "g"), (g || v === "0" && p === "=") && (g = !0, v = "0", p = "=");
    var O = (d && d.prefix !== void 0 ? d.prefix : "") + (m === "$" ? r : m === "#" && /[boxX]/.test(w) ? "0" + w.toLowerCase() : ""), E = (m === "$" ? n : /[%p]/.test(w) ? o : "") + (d && d.suffix !== void 0 ? d.suffix : ""), I = X2[w], _ = /[defgprs%]/.test(w);
    b = b === void 0 ? 6 : /[gprs]/.test(w) ? Math.max(1, Math.min(21, b)) : Math.max(0, Math.min(20, b));
    function k(C) {
      var $ = O, M = E, j, D, z;
      if (w === "c")
        M = I(C) + M, C = "";
      else {
        C = +C;
        var L = C < 0 || 1 / C < 0;
        if (C = isNaN(C) ? u : I(Math.abs(C), b), P && (C = Ox(C)), L && +C == 0 && y !== "+" && (L = !1), $ = (L ? y === "(" ? y : l : y === "-" || y === "(" ? "" : y) + $, M = (w === "s" && !isNaN(C) && uo !== void 0 ? J2[8 + uo / 3] : "") + M + (L && y === "(" ? ")" : ""), _) {
          for (j = -1, D = C.length; ++j < D; )
            if (z = C.charCodeAt(j), 48 > z || z > 57) {
              M = (z === 46 ? i + C.slice(j + 1) : C.slice(j)) + M, C = C.slice(0, j);
              break;
            }
        }
      }
      A && !g && (C = t(C, 1 / 0));
      var K = $.length + C.length + M.length, U = K < x ? new Array(x - K + 1).join(v) : "";
      switch (A && g && (C = t(U + C, U.length ? x - M.length : 1 / 0), U = ""), p) {
        case "<":
          C = $ + C + M + U;
          break;
        case "=":
          C = $ + U + C + M;
          break;
        case "^":
          C = U.slice(0, K = U.length >> 1) + $ + C + M + U.slice(K);
          break;
        default:
          C = U + $ + C + M;
          break;
      }
      return a(C);
    }
    return k.toString = function() {
      return f + "";
    }, k;
  }
  function c(f, d) {
    var v = Math.max(-8, Math.min(8, Math.floor(En(d) / 3))) * 3, p = Math.pow(10, -v), y = s((f = ji(f), f.type = "f", f), { suffix: J2[8 + v / 3] });
    return function(m) {
      return y(p * m);
    };
  }
  return {
    format: s,
    formatPrefix: c
  };
}
var ya, Oc, tp;
Ix({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function Ix(e) {
  return ya = Ex(e), Oc = ya.format, tp = ya.formatPrefix, ya;
}
function kx(e) {
  return Math.max(0, -En(Math.abs(e)));
}
function Cx(e, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(En(t) / 3))) * 3 - En(Math.abs(e)));
}
function jx(e, t) {
  return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, En(t) - En(e)) + 1;
}
function rp(e, t, r, n) {
  var i = Ju(e, t, r), a;
  switch (n = ji(n ?? ",f"), n.type) {
    case "s": {
      var o = Math.max(Math.abs(e), Math.abs(t));
      return n.precision == null && !isNaN(a = Cx(i, o)) && (n.precision = a), tp(n, o);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      n.precision == null && !isNaN(a = jx(i, Math.max(Math.abs(e), Math.abs(t)))) && (n.precision = a - (n.type === "e"));
      break;
    }
    case "f":
    case "%": {
      n.precision == null && !isNaN(a = kx(i)) && (n.precision = a - (n.type === "%") * 2);
      break;
    }
  }
  return Oc(n);
}
function Er(e) {
  var t = e.domain;
  return e.ticks = function(r) {
    var n = t();
    return Zu(n[0], n[n.length - 1], r ?? 10);
  }, e.tickFormat = function(r, n) {
    var i = t();
    return rp(i[0], i[i.length - 1], r ?? 10, n);
  }, e.nice = function(r) {
    r == null && (r = 10);
    var n = t(), i = 0, a = n.length - 1, o = n[i], l = n[a], u, s, c = 10;
    for (l < o && (s = o, o = l, l = s, s = i, i = a, a = s); c-- > 0; ) {
      if (s = Qu(o, l, r), s === u)
        return n[i] = o, n[a] = l, t(n);
      if (s > 0)
        o = Math.floor(o / s) * s, l = Math.ceil(l / s) * s;
      else if (s < 0)
        o = Math.ceil(o * s) / s, l = Math.floor(l * s) / s;
      else
        break;
      u = s;
    }
    return e;
  }, e;
}
function np() {
  var e = Ac();
  return e.copy = function() {
    return Zi(e, np());
  }, gt.apply(e, arguments), Er(e);
}
function ip(e) {
  var t;
  function r(n) {
    return n == null || isNaN(n = +n) ? t : n;
  }
  return r.invert = r, r.domain = r.range = function(n) {
    return arguments.length ? (e = Array.from(n, oo), r) : e.slice();
  }, r.unknown = function(n) {
    return arguments.length ? (t = n, r) : t;
  }, r.copy = function() {
    return ip(e).unknown(t);
  }, e = arguments.length ? Array.from(e, oo) : [0, 1], Er(r);
}
function ap(e, t) {
  e = e.slice();
  var r = 0, n = e.length - 1, i = e[r], a = e[n], o;
  return a < i && (o = r, r = n, n = o, o = i, i = a, a = o), e[r] = t.floor(i), e[n] = t.ceil(a), e;
}
function ed(e) {
  return Math.log(e);
}
function td(e) {
  return Math.exp(e);
}
function _x(e) {
  return -Math.log(-e);
}
function Mx(e) {
  return -Math.exp(-e);
}
function Tx(e) {
  return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
}
function Dx(e) {
  return e === 10 ? Tx : e === Math.E ? Math.exp : (t) => Math.pow(e, t);
}
function $x(e) {
  return e === Math.E ? Math.log : e === 10 && Math.log10 || e === 2 && Math.log2 || (e = Math.log(e), (t) => Math.log(t) / e);
}
function rd(e) {
  return (t, r) => -e(-t, r);
}
function Sc(e) {
  const t = e(ed, td), r = t.domain;
  let n = 10, i, a;
  function o() {
    return i = $x(n), a = Dx(n), r()[0] < 0 ? (i = rd(i), a = rd(a), e(_x, Mx)) : e(ed, td), t;
  }
  return t.base = function(l) {
    return arguments.length ? (n = +l, o()) : n;
  }, t.domain = function(l) {
    return arguments.length ? (r(l), o()) : r();
  }, t.ticks = (l) => {
    const u = r();
    let s = u[0], c = u[u.length - 1];
    const f = c < s;
    f && ([s, c] = [c, s]);
    let d = i(s), v = i(c), p, y;
    const m = l == null ? 10 : +l;
    let g = [];
    if (!(n % 1) && v - d < m) {
      if (d = Math.floor(d), v = Math.ceil(v), s > 0) {
        for (; d <= v; ++d)
          for (p = 1; p < n; ++p)
            if (y = d < 0 ? p / a(-d) : p * a(d), !(y < s)) {
              if (y > c) break;
              g.push(y);
            }
      } else for (; d <= v; ++d)
        for (p = n - 1; p >= 1; --p)
          if (y = d > 0 ? p / a(-d) : p * a(d), !(y < s)) {
            if (y > c) break;
            g.push(y);
          }
      g.length * 2 < m && (g = Zu(s, c, m));
    } else
      g = Zu(d, v, Math.min(v - d, m)).map(a);
    return f ? g.reverse() : g;
  }, t.tickFormat = (l, u) => {
    if (l == null && (l = 10), u == null && (u = n === 10 ? "s" : ","), typeof u != "function" && (!(n % 1) && (u = ji(u)).precision == null && (u.trim = !0), u = Oc(u)), l === 1 / 0) return u;
    const s = Math.max(1, n * l / t.ticks().length);
    return (c) => {
      let f = c / a(Math.round(i(c)));
      return f * n < n - 0.5 && (f *= n), f <= s ? u(c) : "";
    };
  }, t.nice = () => r(ap(r(), {
    floor: (l) => a(Math.floor(i(l))),
    ceil: (l) => a(Math.ceil(i(l)))
  })), t;
}
function op() {
  const e = Sc(fl()).domain([1, 10]);
  return e.copy = () => Zi(e, op()).base(e.base()), gt.apply(e, arguments), e;
}
function nd(e) {
  return function(t) {
    return Math.sign(t) * Math.log1p(Math.abs(t / e));
  };
}
function id(e) {
  return function(t) {
    return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
  };
}
function Ec(e) {
  var t = 1, r = e(nd(t), id(t));
  return r.constant = function(n) {
    return arguments.length ? e(nd(t = +n), id(t)) : t;
  }, Er(r);
}
function lp() {
  var e = Ec(fl());
  return e.copy = function() {
    return Zi(e, lp()).constant(e.constant());
  }, gt.apply(e, arguments);
}
function ad(e) {
  return function(t) {
    return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
  };
}
function Nx(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function Rx(e) {
  return e < 0 ? -e * e : e * e;
}
function Ic(e) {
  var t = e(Ze, Ze), r = 1;
  function n() {
    return r === 1 ? e(Ze, Ze) : r === 0.5 ? e(Nx, Rx) : e(ad(r), ad(1 / r));
  }
  return t.exponent = function(i) {
    return arguments.length ? (r = +i, n()) : r;
  }, Er(t);
}
function kc() {
  var e = Ic(fl());
  return e.copy = function() {
    return Zi(e, kc()).exponent(e.exponent());
  }, gt.apply(e, arguments), e;
}
function Lx() {
  return kc.apply(null, arguments).exponent(0.5);
}
function od(e) {
  return Math.sign(e) * e * e;
}
function zx(e) {
  return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function up() {
  var e = Ac(), t = [0, 1], r = !1, n;
  function i(a) {
    var o = zx(e(a));
    return isNaN(o) ? n : r ? Math.round(o) : o;
  }
  return i.invert = function(a) {
    return e.invert(od(a));
  }, i.domain = function(a) {
    return arguments.length ? (e.domain(a), i) : e.domain();
  }, i.range = function(a) {
    return arguments.length ? (e.range((t = Array.from(a, oo)).map(od)), i) : t.slice();
  }, i.rangeRound = function(a) {
    return i.range(a).round(!0);
  }, i.round = function(a) {
    return arguments.length ? (r = !!a, i) : r;
  }, i.clamp = function(a) {
    return arguments.length ? (e.clamp(a), i) : e.clamp();
  }, i.unknown = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, i.copy = function() {
    return up(e.domain(), t).round(r).clamp(e.clamp()).unknown(n);
  }, gt.apply(i, arguments), Er(i);
}
function sp() {
  var e = [], t = [], r = [], n;
  function i() {
    var o = 0, l = Math.max(1, t.length);
    for (r = new Array(l - 1); ++o < l; ) r[o - 1] = Fb(e, o / l);
    return a;
  }
  function a(o) {
    return o == null || isNaN(o = +o) ? n : t[qi(r, o)];
  }
  return a.invertExtent = function(o) {
    var l = t.indexOf(o);
    return l < 0 ? [NaN, NaN] : [
      l > 0 ? r[l - 1] : e[0],
      l < r.length ? r[l] : e[e.length - 1]
    ];
  }, a.domain = function(o) {
    if (!arguments.length) return e.slice();
    e = [];
    for (let l of o) l != null && !isNaN(l = +l) && e.push(l);
    return e.sort(gr), i();
  }, a.range = function(o) {
    return arguments.length ? (t = Array.from(o), i()) : t.slice();
  }, a.unknown = function(o) {
    return arguments.length ? (n = o, a) : n;
  }, a.quantiles = function() {
    return r.slice();
  }, a.copy = function() {
    return sp().domain(e).range(t).unknown(n);
  }, gt.apply(a, arguments);
}
function cp() {
  var e = 0, t = 1, r = 1, n = [0.5], i = [0, 1], a;
  function o(u) {
    return u != null && u <= u ? i[qi(n, u, 0, r)] : a;
  }
  function l() {
    var u = -1;
    for (n = new Array(r); ++u < r; ) n[u] = ((u + 1) * t - (u - r) * e) / (r + 1);
    return o;
  }
  return o.domain = function(u) {
    return arguments.length ? ([e, t] = u, e = +e, t = +t, l()) : [e, t];
  }, o.range = function(u) {
    return arguments.length ? (r = (i = Array.from(u)).length - 1, l()) : i.slice();
  }, o.invertExtent = function(u) {
    var s = i.indexOf(u);
    return s < 0 ? [NaN, NaN] : s < 1 ? [e, n[0]] : s >= r ? [n[r - 1], t] : [n[s - 1], n[s]];
  }, o.unknown = function(u) {
    return arguments.length && (a = u), o;
  }, o.thresholds = function() {
    return n.slice();
  }, o.copy = function() {
    return cp().domain([e, t]).range(i).unknown(a);
  }, gt.apply(Er(o), arguments);
}
function fp() {
  var e = [0.5], t = [0, 1], r, n = 1;
  function i(a) {
    return a != null && a <= a ? t[qi(e, a, 0, n)] : r;
  }
  return i.domain = function(a) {
    return arguments.length ? (e = Array.from(a), n = Math.min(e.length, t.length - 1), i) : e.slice();
  }, i.range = function(a) {
    return arguments.length ? (t = Array.from(a), n = Math.min(e.length, t.length - 1), i) : t.slice();
  }, i.invertExtent = function(a) {
    var o = t.indexOf(a);
    return [e[o - 1], e[o]];
  }, i.unknown = function(a) {
    return arguments.length ? (r = a, i) : r;
  }, i.copy = function() {
    return fp().domain(e).range(t).unknown(r);
  }, gt.apply(i, arguments);
}
const su = /* @__PURE__ */ new Date(), cu = /* @__PURE__ */ new Date();
function Te(e, t, r, n) {
  function i(a) {
    return e(a = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+a)), a;
  }
  return i.floor = (a) => (e(a = /* @__PURE__ */ new Date(+a)), a), i.ceil = (a) => (e(a = new Date(a - 1)), t(a, 1), e(a), a), i.round = (a) => {
    const o = i(a), l = i.ceil(a);
    return a - o < l - a ? o : l;
  }, i.offset = (a, o) => (t(a = /* @__PURE__ */ new Date(+a), o == null ? 1 : Math.floor(o)), a), i.range = (a, o, l) => {
    const u = [];
    if (a = i.ceil(a), l = l == null ? 1 : Math.floor(l), !(a < o) || !(l > 0)) return u;
    let s;
    do
      u.push(s = /* @__PURE__ */ new Date(+a)), t(a, l), e(a);
    while (s < a && a < o);
    return u;
  }, i.filter = (a) => Te((o) => {
    if (o >= o) for (; e(o), !a(o); ) o.setTime(o - 1);
  }, (o, l) => {
    if (o >= o)
      if (l < 0) for (; ++l <= 0; )
        for (; t(o, -1), !a(o); )
          ;
      else for (; --l >= 0; )
        for (; t(o, 1), !a(o); )
          ;
  }), r && (i.count = (a, o) => (su.setTime(+a), cu.setTime(+o), e(su), e(cu), Math.floor(r(su, cu))), i.every = (a) => (a = Math.floor(a), !isFinite(a) || !(a > 0) ? null : a > 1 ? i.filter(n ? (o) => n(o) % a === 0 : (o) => i.count(0, o) % a === 0) : i)), i;
}
const so = Te(() => {
}, (e, t) => {
  e.setTime(+e + t);
}, (e, t) => t - e);
so.every = (e) => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? Te((t) => {
  t.setTime(Math.floor(t / e) * e);
}, (t, r) => {
  t.setTime(+t + r * e);
}, (t, r) => (r - t) / e) : so);
so.range;
const er = 1e3, dt = er * 60, tr = dt * 60, ar = tr * 24, Cc = ar * 7, ld = ar * 30, fu = ar * 365, Wr = Te((e) => {
  e.setTime(e - e.getMilliseconds());
}, (e, t) => {
  e.setTime(+e + t * er);
}, (e, t) => (t - e) / er, (e) => e.getUTCSeconds());
Wr.range;
const jc = Te((e) => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * er);
}, (e, t) => {
  e.setTime(+e + t * dt);
}, (e, t) => (t - e) / dt, (e) => e.getMinutes());
jc.range;
const _c = Te((e) => {
  e.setUTCSeconds(0, 0);
}, (e, t) => {
  e.setTime(+e + t * dt);
}, (e, t) => (t - e) / dt, (e) => e.getUTCMinutes());
_c.range;
const Mc = Te((e) => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * er - e.getMinutes() * dt);
}, (e, t) => {
  e.setTime(+e + t * tr);
}, (e, t) => (t - e) / tr, (e) => e.getHours());
Mc.range;
const Tc = Te((e) => {
  e.setUTCMinutes(0, 0, 0);
}, (e, t) => {
  e.setTime(+e + t * tr);
}, (e, t) => (t - e) / tr, (e) => e.getUTCHours());
Tc.range;
const Qi = Te(
  (e) => e.setHours(0, 0, 0, 0),
  (e, t) => e.setDate(e.getDate() + t),
  (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * dt) / ar,
  (e) => e.getDate() - 1
);
Qi.range;
const dl = Te((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / ar, (e) => e.getUTCDate() - 1);
dl.range;
const dp = Te((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / ar, (e) => Math.floor(e / ar));
dp.range;
function nn(e) {
  return Te((t) => {
    t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setDate(t.getDate() + r * 7);
  }, (t, r) => (r - t - (r.getTimezoneOffset() - t.getTimezoneOffset()) * dt) / Cc);
}
const vl = nn(0), co = nn(1), Bx = nn(2), Wx = nn(3), In = nn(4), Fx = nn(5), Kx = nn(6);
vl.range;
co.range;
Bx.range;
Wx.range;
In.range;
Fx.range;
Kx.range;
function an(e) {
  return Te((t) => {
    t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setUTCDate(t.getUTCDate() + r * 7);
  }, (t, r) => (r - t) / Cc);
}
const hl = an(0), fo = an(1), Ux = an(2), Hx = an(3), kn = an(4), Gx = an(5), Vx = an(6);
hl.range;
fo.range;
Ux.range;
Hx.range;
kn.range;
Gx.range;
Vx.range;
const Dc = Te((e) => {
  e.setDate(1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setMonth(e.getMonth() + t);
}, (e, t) => t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12, (e) => e.getMonth());
Dc.range;
const $c = Te((e) => {
  e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCMonth(e.getUTCMonth() + t);
}, (e, t) => t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12, (e) => e.getUTCMonth());
$c.range;
const or = Te((e) => {
  e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setFullYear(e.getFullYear() + t);
}, (e, t) => t.getFullYear() - e.getFullYear(), (e) => e.getFullYear());
or.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : Te((t) => {
  t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, r) => {
  t.setFullYear(t.getFullYear() + r * e);
});
or.range;
const lr = Te((e) => {
  e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), (e) => e.getUTCFullYear());
lr.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : Te((t) => {
  t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, r) => {
  t.setUTCFullYear(t.getUTCFullYear() + r * e);
});
lr.range;
function vp(e, t, r, n, i, a) {
  const o = [
    [Wr, 1, er],
    [Wr, 5, 5 * er],
    [Wr, 15, 15 * er],
    [Wr, 30, 30 * er],
    [a, 1, dt],
    [a, 5, 5 * dt],
    [a, 15, 15 * dt],
    [a, 30, 30 * dt],
    [i, 1, tr],
    [i, 3, 3 * tr],
    [i, 6, 6 * tr],
    [i, 12, 12 * tr],
    [n, 1, ar],
    [n, 2, 2 * ar],
    [r, 1, Cc],
    [t, 1, ld],
    [t, 3, 3 * ld],
    [e, 1, fu]
  ];
  function l(s, c, f) {
    const d = c < s;
    d && ([s, c] = [c, s]);
    const v = f && typeof f.range == "function" ? f : u(s, c, f), p = v ? v.range(s, +c + 1) : [];
    return d ? p.reverse() : p;
  }
  function u(s, c, f) {
    const d = Math.abs(c - s) / f, v = mc(([, , m]) => m).right(o, d);
    if (v === o.length) return e.every(Ju(s / fu, c / fu, f));
    if (v === 0) return so.every(Math.max(Ju(s, c, f), 1));
    const [p, y] = o[d / o[v - 1][2] < o[v][2] / d ? v - 1 : v];
    return p.every(y);
  }
  return [l, u];
}
const [Yx, qx] = vp(lr, $c, hl, dp, Tc, _c), [Xx, Zx] = vp(or, Dc, vl, Qi, Mc, jc);
function du(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return t.setFullYear(e.y), t;
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function vu(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return t.setUTCFullYear(e.y), t;
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function Zn(e, t, r) {
  return { y: e, m: t, d: r, H: 0, M: 0, S: 0, L: 0 };
}
function Qx(e) {
  var t = e.dateTime, r = e.date, n = e.time, i = e.periods, a = e.days, o = e.shortDays, l = e.months, u = e.shortMonths, s = Qn(i), c = Jn(i), f = Qn(a), d = Jn(a), v = Qn(o), p = Jn(o), y = Qn(l), m = Jn(l), g = Qn(u), x = Jn(u), A = {
    a: z,
    A: L,
    b: K,
    B: U,
    c: null,
    d: vd,
    e: vd,
    f: ww,
    g: _w,
    G: Tw,
    H: gw,
    I: bw,
    j: xw,
    L: hp,
    m: Aw,
    M: Pw,
    p: ee,
    q: ie,
    Q: md,
    s: yd,
    S: Ow,
    u: Sw,
    U: Ew,
    V: Iw,
    w: kw,
    W: Cw,
    x: null,
    X: null,
    y: jw,
    Y: Mw,
    Z: Dw,
    "%": pd
  }, b = {
    a: Z,
    A: Se,
    b: Ee,
    B: wt,
    c: null,
    d: hd,
    e: hd,
    f: Lw,
    g: Yw,
    G: Xw,
    H: $w,
    I: Nw,
    j: Rw,
    L: mp,
    m: zw,
    M: Bw,
    p: At,
    q: Hn,
    Q: md,
    s: yd,
    S: Ww,
    u: Fw,
    U: Kw,
    V: Uw,
    w: Hw,
    W: Gw,
    x: null,
    X: null,
    y: Vw,
    Y: qw,
    Z: Zw,
    "%": pd
  }, P = {
    a: _,
    A: k,
    b: C,
    B: $,
    c: M,
    d: fd,
    e: fd,
    f: hw,
    g: cd,
    G: sd,
    H: dd,
    I: dd,
    j: cw,
    L: vw,
    m: sw,
    M: fw,
    p: I,
    q: uw,
    Q: mw,
    s: yw,
    S: dw,
    u: nw,
    U: iw,
    V: aw,
    w: rw,
    W: ow,
    x: j,
    X: D,
    y: cd,
    Y: sd,
    Z: lw,
    "%": pw
  };
  A.x = w(r, A), A.X = w(n, A), A.c = w(t, A), b.x = w(r, b), b.X = w(n, b), b.c = w(t, b);
  function w(W, V) {
    return function(G) {
      var T = [], Ue = -1, ae = 0, H = W.length, rt, jr, Y1;
      for (G instanceof Date || (G = /* @__PURE__ */ new Date(+G)); ++Ue < H; )
        W.charCodeAt(Ue) === 37 && (T.push(W.slice(ae, Ue)), (jr = ud[rt = W.charAt(++Ue)]) != null ? rt = W.charAt(++Ue) : jr = rt === "e" ? " " : "0", (Y1 = V[rt]) && (rt = Y1(G, jr)), T.push(rt), ae = Ue + 1);
      return T.push(W.slice(ae, Ue)), T.join("");
    };
  }
  function O(W, V) {
    return function(G) {
      var T = Zn(1900, void 0, 1), Ue = E(T, W, G += "", 0), ae, H;
      if (Ue != G.length) return null;
      if ("Q" in T) return new Date(T.Q);
      if ("s" in T) return new Date(T.s * 1e3 + ("L" in T ? T.L : 0));
      if (V && !("Z" in T) && (T.Z = 0), "p" in T && (T.H = T.H % 12 + T.p * 12), T.m === void 0 && (T.m = "q" in T ? T.q : 0), "V" in T) {
        if (T.V < 1 || T.V > 53) return null;
        "w" in T || (T.w = 1), "Z" in T ? (ae = vu(Zn(T.y, 0, 1)), H = ae.getUTCDay(), ae = H > 4 || H === 0 ? fo.ceil(ae) : fo(ae), ae = dl.offset(ae, (T.V - 1) * 7), T.y = ae.getUTCFullYear(), T.m = ae.getUTCMonth(), T.d = ae.getUTCDate() + (T.w + 6) % 7) : (ae = du(Zn(T.y, 0, 1)), H = ae.getDay(), ae = H > 4 || H === 0 ? co.ceil(ae) : co(ae), ae = Qi.offset(ae, (T.V - 1) * 7), T.y = ae.getFullYear(), T.m = ae.getMonth(), T.d = ae.getDate() + (T.w + 6) % 7);
      } else ("W" in T || "U" in T) && ("w" in T || (T.w = "u" in T ? T.u % 7 : "W" in T ? 1 : 0), H = "Z" in T ? vu(Zn(T.y, 0, 1)).getUTCDay() : du(Zn(T.y, 0, 1)).getDay(), T.m = 0, T.d = "W" in T ? (T.w + 6) % 7 + T.W * 7 - (H + 5) % 7 : T.w + T.U * 7 - (H + 6) % 7);
      return "Z" in T ? (T.H += T.Z / 100 | 0, T.M += T.Z % 100, vu(T)) : du(T);
    };
  }
  function E(W, V, G, T) {
    for (var Ue = 0, ae = V.length, H = G.length, rt, jr; Ue < ae; ) {
      if (T >= H) return -1;
      if (rt = V.charCodeAt(Ue++), rt === 37) {
        if (rt = V.charAt(Ue++), jr = P[rt in ud ? V.charAt(Ue++) : rt], !jr || (T = jr(W, G, T)) < 0) return -1;
      } else if (rt != G.charCodeAt(T++))
        return -1;
    }
    return T;
  }
  function I(W, V, G) {
    var T = s.exec(V.slice(G));
    return T ? (W.p = c.get(T[0].toLowerCase()), G + T[0].length) : -1;
  }
  function _(W, V, G) {
    var T = v.exec(V.slice(G));
    return T ? (W.w = p.get(T[0].toLowerCase()), G + T[0].length) : -1;
  }
  function k(W, V, G) {
    var T = f.exec(V.slice(G));
    return T ? (W.w = d.get(T[0].toLowerCase()), G + T[0].length) : -1;
  }
  function C(W, V, G) {
    var T = g.exec(V.slice(G));
    return T ? (W.m = x.get(T[0].toLowerCase()), G + T[0].length) : -1;
  }
  function $(W, V, G) {
    var T = y.exec(V.slice(G));
    return T ? (W.m = m.get(T[0].toLowerCase()), G + T[0].length) : -1;
  }
  function M(W, V, G) {
    return E(W, t, V, G);
  }
  function j(W, V, G) {
    return E(W, r, V, G);
  }
  function D(W, V, G) {
    return E(W, n, V, G);
  }
  function z(W) {
    return o[W.getDay()];
  }
  function L(W) {
    return a[W.getDay()];
  }
  function K(W) {
    return u[W.getMonth()];
  }
  function U(W) {
    return l[W.getMonth()];
  }
  function ee(W) {
    return i[+(W.getHours() >= 12)];
  }
  function ie(W) {
    return 1 + ~~(W.getMonth() / 3);
  }
  function Z(W) {
    return o[W.getUTCDay()];
  }
  function Se(W) {
    return a[W.getUTCDay()];
  }
  function Ee(W) {
    return u[W.getUTCMonth()];
  }
  function wt(W) {
    return l[W.getUTCMonth()];
  }
  function At(W) {
    return i[+(W.getUTCHours() >= 12)];
  }
  function Hn(W) {
    return 1 + ~~(W.getUTCMonth() / 3);
  }
  return {
    format: function(W) {
      var V = w(W += "", A);
      return V.toString = function() {
        return W;
      }, V;
    },
    parse: function(W) {
      var V = O(W += "", !1);
      return V.toString = function() {
        return W;
      }, V;
    },
    utcFormat: function(W) {
      var V = w(W += "", b);
      return V.toString = function() {
        return W;
      }, V;
    },
    utcParse: function(W) {
      var V = O(W += "", !0);
      return V.toString = function() {
        return W;
      }, V;
    }
  };
}
var ud = { "-": "", _: " ", 0: "0" }, Be = /^\s*\d+/, Jx = /^%/, ew = /[\\^$*+?|[\]().{}]/g;
function re(e, t, r) {
  var n = e < 0 ? "-" : "", i = (n ? -e : e) + "", a = i.length;
  return n + (a < r ? new Array(r - a + 1).join(t) + i : i);
}
function tw(e) {
  return e.replace(ew, "\\$&");
}
function Qn(e) {
  return new RegExp("^(?:" + e.map(tw).join("|") + ")", "i");
}
function Jn(e) {
  return new Map(e.map((t, r) => [t.toLowerCase(), r]));
}
function rw(e, t, r) {
  var n = Be.exec(t.slice(r, r + 1));
  return n ? (e.w = +n[0], r + n[0].length) : -1;
}
function nw(e, t, r) {
  var n = Be.exec(t.slice(r, r + 1));
  return n ? (e.u = +n[0], r + n[0].length) : -1;
}
function iw(e, t, r) {
  var n = Be.exec(t.slice(r, r + 2));
  return n ? (e.U = +n[0], r + n[0].length) : -1;
}
function aw(e, t, r) {
  var n = Be.exec(t.slice(r, r + 2));
  return n ? (e.V = +n[0], r + n[0].length) : -1;
}
function ow(e, t, r) {
  var n = Be.exec(t.slice(r, r + 2));
  return n ? (e.W = +n[0], r + n[0].length) : -1;
}
function sd(e, t, r) {
  var n = Be.exec(t.slice(r, r + 4));
  return n ? (e.y = +n[0], r + n[0].length) : -1;
}
function cd(e, t, r) {
  var n = Be.exec(t.slice(r, r + 2));
  return n ? (e.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3), r + n[0].length) : -1;
}
function lw(e, t, r) {
  var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(r, r + 6));
  return n ? (e.Z = n[1] ? 0 : -(n[2] + (n[3] || "00")), r + n[0].length) : -1;
}
function uw(e, t, r) {
  var n = Be.exec(t.slice(r, r + 1));
  return n ? (e.q = n[0] * 3 - 3, r + n[0].length) : -1;
}
function sw(e, t, r) {
  var n = Be.exec(t.slice(r, r + 2));
  return n ? (e.m = n[0] - 1, r + n[0].length) : -1;
}
function fd(e, t, r) {
  var n = Be.exec(t.slice(r, r + 2));
  return n ? (e.d = +n[0], r + n[0].length) : -1;
}
function cw(e, t, r) {
  var n = Be.exec(t.slice(r, r + 3));
  return n ? (e.m = 0, e.d = +n[0], r + n[0].length) : -1;
}
function dd(e, t, r) {
  var n = Be.exec(t.slice(r, r + 2));
  return n ? (e.H = +n[0], r + n[0].length) : -1;
}
function fw(e, t, r) {
  var n = Be.exec(t.slice(r, r + 2));
  return n ? (e.M = +n[0], r + n[0].length) : -1;
}
function dw(e, t, r) {
  var n = Be.exec(t.slice(r, r + 2));
  return n ? (e.S = +n[0], r + n[0].length) : -1;
}
function vw(e, t, r) {
  var n = Be.exec(t.slice(r, r + 3));
  return n ? (e.L = +n[0], r + n[0].length) : -1;
}
function hw(e, t, r) {
  var n = Be.exec(t.slice(r, r + 6));
  return n ? (e.L = Math.floor(n[0] / 1e3), r + n[0].length) : -1;
}
function pw(e, t, r) {
  var n = Jx.exec(t.slice(r, r + 1));
  return n ? r + n[0].length : -1;
}
function mw(e, t, r) {
  var n = Be.exec(t.slice(r));
  return n ? (e.Q = +n[0], r + n[0].length) : -1;
}
function yw(e, t, r) {
  var n = Be.exec(t.slice(r));
  return n ? (e.s = +n[0], r + n[0].length) : -1;
}
function vd(e, t) {
  return re(e.getDate(), t, 2);
}
function gw(e, t) {
  return re(e.getHours(), t, 2);
}
function bw(e, t) {
  return re(e.getHours() % 12 || 12, t, 2);
}
function xw(e, t) {
  return re(1 + Qi.count(or(e), e), t, 3);
}
function hp(e, t) {
  return re(e.getMilliseconds(), t, 3);
}
function ww(e, t) {
  return hp(e, t) + "000";
}
function Aw(e, t) {
  return re(e.getMonth() + 1, t, 2);
}
function Pw(e, t) {
  return re(e.getMinutes(), t, 2);
}
function Ow(e, t) {
  return re(e.getSeconds(), t, 2);
}
function Sw(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function Ew(e, t) {
  return re(vl.count(or(e) - 1, e), t, 2);
}
function pp(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? In(e) : In.ceil(e);
}
function Iw(e, t) {
  return e = pp(e), re(In.count(or(e), e) + (or(e).getDay() === 4), t, 2);
}
function kw(e) {
  return e.getDay();
}
function Cw(e, t) {
  return re(co.count(or(e) - 1, e), t, 2);
}
function jw(e, t) {
  return re(e.getFullYear() % 100, t, 2);
}
function _w(e, t) {
  return e = pp(e), re(e.getFullYear() % 100, t, 2);
}
function Mw(e, t) {
  return re(e.getFullYear() % 1e4, t, 4);
}
function Tw(e, t) {
  var r = e.getDay();
  return e = r >= 4 || r === 0 ? In(e) : In.ceil(e), re(e.getFullYear() % 1e4, t, 4);
}
function Dw(e) {
  var t = e.getTimezoneOffset();
  return (t > 0 ? "-" : (t *= -1, "+")) + re(t / 60 | 0, "0", 2) + re(t % 60, "0", 2);
}
function hd(e, t) {
  return re(e.getUTCDate(), t, 2);
}
function $w(e, t) {
  return re(e.getUTCHours(), t, 2);
}
function Nw(e, t) {
  return re(e.getUTCHours() % 12 || 12, t, 2);
}
function Rw(e, t) {
  return re(1 + dl.count(lr(e), e), t, 3);
}
function mp(e, t) {
  return re(e.getUTCMilliseconds(), t, 3);
}
function Lw(e, t) {
  return mp(e, t) + "000";
}
function zw(e, t) {
  return re(e.getUTCMonth() + 1, t, 2);
}
function Bw(e, t) {
  return re(e.getUTCMinutes(), t, 2);
}
function Ww(e, t) {
  return re(e.getUTCSeconds(), t, 2);
}
function Fw(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function Kw(e, t) {
  return re(hl.count(lr(e) - 1, e), t, 2);
}
function yp(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? kn(e) : kn.ceil(e);
}
function Uw(e, t) {
  return e = yp(e), re(kn.count(lr(e), e) + (lr(e).getUTCDay() === 4), t, 2);
}
function Hw(e) {
  return e.getUTCDay();
}
function Gw(e, t) {
  return re(fo.count(lr(e) - 1, e), t, 2);
}
function Vw(e, t) {
  return re(e.getUTCFullYear() % 100, t, 2);
}
function Yw(e, t) {
  return e = yp(e), re(e.getUTCFullYear() % 100, t, 2);
}
function qw(e, t) {
  return re(e.getUTCFullYear() % 1e4, t, 4);
}
function Xw(e, t) {
  var r = e.getUTCDay();
  return e = r >= 4 || r === 0 ? kn(e) : kn.ceil(e), re(e.getUTCFullYear() % 1e4, t, 4);
}
function Zw() {
  return "+0000";
}
function pd() {
  return "%";
}
function md(e) {
  return +e;
}
function yd(e) {
  return Math.floor(+e / 1e3);
}
var sn, gp, bp;
Qw({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});
function Qw(e) {
  return sn = Qx(e), gp = sn.format, sn.parse, bp = sn.utcFormat, sn.utcParse, sn;
}
function Jw(e) {
  return new Date(e);
}
function eA(e) {
  return e instanceof Date ? +e : +/* @__PURE__ */ new Date(+e);
}
function Nc(e, t, r, n, i, a, o, l, u, s) {
  var c = Ac(), f = c.invert, d = c.domain, v = s(".%L"), p = s(":%S"), y = s("%I:%M"), m = s("%I %p"), g = s("%a %d"), x = s("%b %d"), A = s("%B"), b = s("%Y");
  function P(w) {
    return (u(w) < w ? v : l(w) < w ? p : o(w) < w ? y : a(w) < w ? m : n(w) < w ? i(w) < w ? g : x : r(w) < w ? A : b)(w);
  }
  return c.invert = function(w) {
    return new Date(f(w));
  }, c.domain = function(w) {
    return arguments.length ? d(Array.from(w, eA)) : d().map(Jw);
  }, c.ticks = function(w) {
    var O = d();
    return e(O[0], O[O.length - 1], w ?? 10);
  }, c.tickFormat = function(w, O) {
    return O == null ? P : s(O);
  }, c.nice = function(w) {
    var O = d();
    return (!w || typeof w.range != "function") && (w = t(O[0], O[O.length - 1], w ?? 10)), w ? d(ap(O, w)) : c;
  }, c.copy = function() {
    return Zi(c, Nc(e, t, r, n, i, a, o, l, u, s));
  }, c;
}
function tA() {
  return gt.apply(Nc(Xx, Zx, or, Dc, vl, Qi, Mc, jc, Wr, gp).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
}
function rA() {
  return gt.apply(Nc(Yx, qx, lr, $c, hl, dl, Tc, _c, Wr, bp).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
}
function pl() {
  var e = 0, t = 1, r, n, i, a, o = Ze, l = !1, u;
  function s(f) {
    return f == null || isNaN(f = +f) ? u : o(i === 0 ? 0.5 : (f = (a(f) - r) * i, l ? Math.max(0, Math.min(1, f)) : f));
  }
  s.domain = function(f) {
    return arguments.length ? ([e, t] = f, r = a(e = +e), n = a(t = +t), i = r === n ? 0 : 1 / (n - r), s) : [e, t];
  }, s.clamp = function(f) {
    return arguments.length ? (l = !!f, s) : l;
  }, s.interpolator = function(f) {
    return arguments.length ? (o = f, s) : o;
  };
  function c(f) {
    return function(d) {
      var v, p;
      return arguments.length ? ([v, p] = d, o = f(v, p), s) : [o(0), o(1)];
    };
  }
  return s.range = c(Ln), s.rangeRound = c(wc), s.unknown = function(f) {
    return arguments.length ? (u = f, s) : u;
  }, function(f) {
    return a = f, r = f(e), n = f(t), i = r === n ? 0 : 1 / (n - r), s;
  };
}
function Ir(e, t) {
  return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown());
}
function xp() {
  var e = Er(pl()(Ze));
  return e.copy = function() {
    return Ir(e, xp());
  }, cr.apply(e, arguments);
}
function wp() {
  var e = Sc(pl()).domain([1, 10]);
  return e.copy = function() {
    return Ir(e, wp()).base(e.base());
  }, cr.apply(e, arguments);
}
function Ap() {
  var e = Ec(pl());
  return e.copy = function() {
    return Ir(e, Ap()).constant(e.constant());
  }, cr.apply(e, arguments);
}
function Rc() {
  var e = Ic(pl());
  return e.copy = function() {
    return Ir(e, Rc()).exponent(e.exponent());
  }, cr.apply(e, arguments);
}
function nA() {
  return Rc.apply(null, arguments).exponent(0.5);
}
function Pp() {
  var e = [], t = Ze;
  function r(n) {
    if (n != null && !isNaN(n = +n)) return t((qi(e, n, 1) - 1) / (e.length - 1));
  }
  return r.domain = function(n) {
    if (!arguments.length) return e.slice();
    e = [];
    for (let i of n) i != null && !isNaN(i = +i) && e.push(i);
    return e.sort(gr), r;
  }, r.interpolator = function(n) {
    return arguments.length ? (t = n, r) : t;
  }, r.range = function() {
    return e.map((n, i) => t(i / (e.length - 1)));
  }, r.quantiles = function(n) {
    return Array.from({ length: n + 1 }, (i, a) => Wb(e, a / n));
  }, r.copy = function() {
    return Pp(t).domain(e);
  }, cr.apply(r, arguments);
}
function ml() {
  var e = 0, t = 0.5, r = 1, n = 1, i, a, o, l, u, s = Ze, c, f = !1, d;
  function v(y) {
    return isNaN(y = +y) ? d : (y = 0.5 + ((y = +c(y)) - a) * (n * y < n * a ? l : u), s(f ? Math.max(0, Math.min(1, y)) : y));
  }
  v.domain = function(y) {
    return arguments.length ? ([e, t, r] = y, i = c(e = +e), a = c(t = +t), o = c(r = +r), l = i === a ? 0 : 0.5 / (a - i), u = a === o ? 0 : 0.5 / (o - a), n = a < i ? -1 : 1, v) : [e, t, r];
  }, v.clamp = function(y) {
    return arguments.length ? (f = !!y, v) : f;
  }, v.interpolator = function(y) {
    return arguments.length ? (s = y, v) : s;
  };
  function p(y) {
    return function(m) {
      var g, x, A;
      return arguments.length ? ([g, x, A] = m, s = px(y, [g, x, A]), v) : [s(0), s(0.5), s(1)];
    };
  }
  return v.range = p(Ln), v.rangeRound = p(wc), v.unknown = function(y) {
    return arguments.length ? (d = y, v) : d;
  }, function(y) {
    return c = y, i = y(e), a = y(t), o = y(r), l = i === a ? 0 : 0.5 / (a - i), u = a === o ? 0 : 0.5 / (o - a), n = a < i ? -1 : 1, v;
  };
}
function Op() {
  var e = Er(ml()(Ze));
  return e.copy = function() {
    return Ir(e, Op());
  }, cr.apply(e, arguments);
}
function Sp() {
  var e = Sc(ml()).domain([0.1, 1, 10]);
  return e.copy = function() {
    return Ir(e, Sp()).base(e.base());
  }, cr.apply(e, arguments);
}
function Ep() {
  var e = Ec(ml());
  return e.copy = function() {
    return Ir(e, Ep()).constant(e.constant());
  }, cr.apply(e, arguments);
}
function Lc() {
  var e = Ic(ml());
  return e.copy = function() {
    return Ir(e, Lc()).exponent(e.exponent());
  }, cr.apply(e, arguments);
}
function iA() {
  return Lc.apply(null, arguments).exponent(0.5);
}
const Ip = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  scaleBand: gc,
  scaleDiverging: Op,
  scaleDivergingLog: Sp,
  scaleDivergingPow: Lc,
  scaleDivergingSqrt: iA,
  scaleDivergingSymlog: Ep,
  scaleIdentity: ip,
  scaleImplicit: es,
  scaleLinear: np,
  scaleLog: op,
  scaleOrdinal: yc,
  scalePoint: Hb,
  scalePow: kc,
  scaleQuantile: sp,
  scaleQuantize: cp,
  scaleRadial: up,
  scaleSequential: xp,
  scaleSequentialLog: wp,
  scaleSequentialPow: Rc,
  scaleSequentialQuantile: Pp,
  scaleSequentialSqrt: nA,
  scaleSequentialSymlog: Ap,
  scaleSqrt: Lx,
  scaleSymlog: lp,
  scaleThreshold: fp,
  scaleTime: tA,
  scaleUtc: rA,
  tickFormat: rp
}, Symbol.toStringTag, { value: "Module" }));
function aA(e) {
  var t = Ip;
  if (e in t && typeof t[e] == "function")
    return t[e]();
  var r = "scale".concat(Ls(e));
  if (r in t && typeof t[r] == "function")
    return t[r]();
}
function gd(e, t, r) {
  if (typeof e == "function")
    return e.copy().domain(t).range(r);
  if (e != null) {
    var n = aA(e);
    if (n != null)
      return n.domain(t).range(r), n;
  }
}
function zc(e, t, r, n) {
  if (!(r == null || n == null))
    return typeof e.scale == "function" ? gd(e.scale, r, n) : gd(t, r, n);
}
function oA(e) {
  return "scale".concat(Ls(e));
}
function lA(e) {
  return oA(e) in Ip;
}
var kp = (e, t, r) => {
  if (e != null) {
    var n = e.scale, i = e.type;
    if (n === "auto")
      return i === "category" && r && (r.indexOf("LineChart") >= 0 || r.indexOf("AreaChart") >= 0 || r.indexOf("ComposedChart") >= 0 && !t) ? "point" : i === "category" ? "band" : "linear";
    if (typeof n == "string")
      return lA(n) ? n : "point";
  }
};
function uA(e, t) {
  for (var r = 0, n = e.length, i = e[0] < e[e.length - 1]; r < n; ) {
    var a = Math.floor((r + n) / 2);
    (i ? e[a] < t : e[a] > t) ? r = a + 1 : n = a;
  }
  return r;
}
function Cp(e, t) {
  if (e) {
    var r = t ?? e.domain(), n = r.map((a) => {
      var o;
      return (o = e(a)) !== null && o !== void 0 ? o : 0;
    }), i = e.range();
    if (!(r.length === 0 || i.length < 2))
      return (a) => {
        var o, l, u = uA(n, a);
        if (u <= 0)
          return r[0];
        if (u >= r.length)
          return r[r.length - 1];
        var s = (o = n[u - 1]) !== null && o !== void 0 ? o : 0, c = (l = n[u]) !== null && l !== void 0 ? l : 0;
        return Math.abs(a - s) <= Math.abs(a - c) ? r[u - 1] : r[u];
      };
  }
}
function sA(e) {
  if (e != null)
    return "invert" in e && typeof e.invert == "function" ? e.invert.bind(e) : Cp(e, void 0);
}
function bd(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function vo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? bd(Object(r), !0).forEach(function(n) {
      cA(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : bd(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function cA(e, t, r) {
  return (t = fA(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function fA(e) {
  var t = dA(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function dA(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function jp(e, t) {
  return mA(e) || pA(e, t) || hA(e, t) || vA();
}
function vA() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hA(e, t) {
  if (e) {
    if (typeof e == "string") return xd(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? xd(e, t) : void 0;
  }
}
function xd(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function pA(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function mA(e) {
  if (Array.isArray(e)) return e;
}
var is = [0, "auto"], Ce = {
  allowDataOverflow: !1,
  allowDecimals: !0,
  allowDuplicatedCategory: !0,
  angle: 0,
  dataKey: void 0,
  domain: void 0,
  height: 30,
  hide: !0,
  id: 0,
  includeHidden: !1,
  interval: "preserveEnd",
  minTickGap: 5,
  mirror: !1,
  name: void 0,
  orientation: "bottom",
  padding: {
    left: 0,
    right: 0
  },
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  tickFormatter: void 0,
  ticks: void 0,
  type: "category",
  unit: void 0,
  niceTicks: "auto"
}, _p = (e, t) => e.cartesianAxis.xAxis[t], fr = (e, t) => {
  var r = _p(e, t);
  return r ?? Ce;
}, je = {
  allowDataOverflow: !1,
  allowDecimals: !0,
  allowDuplicatedCategory: !0,
  angle: 0,
  dataKey: void 0,
  domain: is,
  hide: !0,
  id: 0,
  includeHidden: !1,
  interval: "preserveEnd",
  minTickGap: 5,
  mirror: !1,
  name: void 0,
  orientation: "left",
  padding: {
    top: 0,
    bottom: 0
  },
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  tickFormatter: void 0,
  ticks: void 0,
  type: "number",
  unit: void 0,
  niceTicks: "auto",
  width: zi
}, Mp = (e, t) => e.cartesianAxis.yAxis[t], dr = (e, t) => {
  var r = Mp(e, t);
  return r ?? je;
}, yA = {
  domain: [0, "auto"],
  includeHidden: !1,
  reversed: !1,
  allowDataOverflow: !1,
  allowDuplicatedCategory: !1,
  dataKey: void 0,
  id: 0,
  name: "",
  range: [64, 64],
  scale: "auto",
  type: "number",
  unit: ""
}, Bc = (e, t) => {
  var r = e.cartesianAxis.zAxis[t];
  return r ?? yA;
}, we = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return fr(e, r);
    case "yAxis":
      return dr(e, r);
    case "zAxis":
      return Bc(e, r);
    case "angleAxis":
      return dc(e, r);
    case "radiusAxis":
      return vc(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, gA = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return fr(e, r);
    case "yAxis":
      return dr(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, zn = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return fr(e, r);
    case "yAxis":
      return dr(e, r);
    case "angleAxis":
      return dc(e, r);
    case "radiusAxis":
      return vc(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, Tp = (e) => e.graphicalItems.cartesianItems.some((t) => t.type === "bar") || e.graphicalItems.polarItems.some((t) => t.type === "radialBar");
function Wc(e, t) {
  return (r) => {
    switch (e) {
      case "xAxis":
        return "xAxisId" in r && r.xAxisId === t;
      case "yAxis":
        return "yAxisId" in r && r.yAxisId === t;
      case "zAxis":
        return "zAxisId" in r && r.zAxisId === t;
      case "angleAxis":
        return "angleAxisId" in r && r.angleAxisId === t;
      case "radiusAxis":
        return "radiusAxisId" in r && r.radiusAxisId === t;
      default:
        return !1;
    }
  };
}
var Ji = (e) => e.graphicalItems.cartesianItems, bA = S([xe, Vi], Wc), Fc = (e, t, r) => e.filter(r).filter((n) => (t == null ? void 0 : t.includeHidden) === !0 ? !0 : !n.hide), Bn = S([Ji, we, bA], Fc, {
  memoizeOptions: {
    resultEqualityCheck: cl
  }
}), Dp = S([Bn], (e) => e.filter((t) => t.type === "area" || t.type === "bar").filter(sl)), $p = (e) => e.filter((t) => !("stackId" in t) || t.stackId === void 0), xA = S([Bn], $p), Kc = (e) => e.map((t) => t.data).filter(Boolean).flat(1), wA = S([Bn], (e) => e.some((t) => !t.data)), Np = S([Bn], Kc, {
  memoizeOptions: {
    resultEqualityCheck: cl
  }
}), Uc = (e, t) => {
  var r = t.chartData, n = r === void 0 ? [] : r, i = t.dataStartIndex, a = t.dataEndIndex;
  return e.length > 0 ? e : n.slice(i, a + 1);
}, Hc = S([Np, Hi], Uc), Rp = (e, t, r) => (t == null ? void 0 : t.dataKey) != null ? e.map((n) => ({
  value: J(n, t.dataKey)
})) : r.length > 0 ? r.map((n) => n.dataKey).flatMap((n) => e.map((i) => ({
  value: J(i, n)
}))) : e.map((n) => ({
  value: n
})), Lp = (e, t, r, n, i, a) => {
  var o = n.chartData, l = o === void 0 ? [] : o, u = n.dataStartIndex, s = n.dataEndIndex, c = Rp(e, t, r);
  if (i && (t == null ? void 0 : t.dataKey) != null && a.length > 0) {
    var f = l.slice(u, s + 1), d = f.map((v) => ({
      value: J(v, t.dataKey)
    })).filter((v) => v.value != null);
    return [...d, ...c];
  }
  return c;
}, ea = S([Hc, we, Bn, Hi, wA, Np], Lp);
function An(e) {
  if (Ft(e) || e instanceof Date) {
    var t = Number(e);
    if (Y(t))
      return t;
  }
}
function wd(e) {
  if (Array.isArray(e)) {
    var t = [An(e[0]), An(e[1])];
    return zt(t) ? t : void 0;
  }
  var r = An(e);
  if (r != null)
    return [r, r];
}
function It(e) {
  return e.map(An).filter(Xe);
}
function AA(e, t) {
  var r = An(e), n = An(t);
  return r == null && n == null ? 0 : r == null ? -1 : n == null ? 1 : r - n;
}
var PA = S([ea], (e) => e == null ? void 0 : e.map((t) => t.value).sort(AA));
function zp(e, t) {
  switch (e) {
    case "xAxis":
      return t.direction === "x";
    case "yAxis":
      return t.direction === "y";
    default:
      return !1;
  }
}
function OA(e, t, r) {
  if (!r)
    return [];
  if (!r.length)
    return [];
  var n;
  if (typeof t == "number" && !Et(t))
    n = t;
  else if (Array.isArray(t)) {
    var i = It(t);
    i.length > 0 && (n = Math.max(...i));
  }
  return n == null ? [] : It(r.flatMap((a) => {
    var o = J(e, a.dataKey), l, u;
    if (Array.isArray(o)) {
      var s = jp(o, 2);
      l = s[0], u = s[1];
    } else
      l = u = o;
    if (!(!Y(l) || !Y(u)))
      return [n - l, n + u];
  }));
}
var De = (e) => {
  var t = ze(e), r = Rn(e);
  return zn(e, t, r);
}, Cn = S([De], (e) => e == null ? void 0 : e.dataKey), SA = S([Dp, Hi, De], Hh), Bp = (e, t, r, n) => {
  var i = {}, a = t.reduce((o, l) => {
    if (l.stackId == null)
      return o;
    var u = o[l.stackId];
    return u == null && (u = []), u.push(l), o[l.stackId] = u, o;
  }, i);
  return Object.fromEntries(Object.entries(a).map((o) => {
    var l = jp(o, 2), u = l[0], s = l[1], c = n ? [...s].reverse() : s, f = c.map(ul);
    return [u, {
      // @ts-expect-error getStackedData requires that the input is array of objects, Recharts does not test for that
      stackedData: r7(e, f, r),
      graphicalItems: c
    }];
  }));
}, ho = S([SA, Dp, Gi, Lh], Bp), Wp = (e, t, r, n) => {
  var i = t.dataStartIndex, a = t.dataEndIndex;
  if (n == null && r !== "zAxis")
    return o7(e, i, a);
}, EA = S([we], (e) => e.allowDataOverflow), Gc = (e) => {
  var t;
  if (e == null || !("domain" in e))
    return is;
  if (e.domain != null)
    return e.domain;
  if ("ticks" in e && e.ticks != null) {
    if (e.type === "number") {
      var r = It(e.ticks);
      return [Math.min(...r), Math.max(...r)];
    }
    if (e.type === "category")
      return e.ticks.map(String);
  }
  return (t = e == null ? void 0 : e.domain) !== null && t !== void 0 ? t : is;
}, Vc = S([we], Gc), Yc = S([Vc, EA], Sh), IA = S([ho, Ct, xe, Yc], Wp, {
  memoizeOptions: {
    resultEqualityCheck: Yi
  }
}), yl = (e) => e.errorBars, kA = (e, t, r) => e.flatMap((n) => t[n.id]).filter(Boolean).filter((n) => zp(r, n)), po = function() {
  for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
    r[n] = arguments[n];
  var i = r.filter(Boolean);
  if (i.length !== 0) {
    var a = i.flat(), o = Math.min(...a), l = Math.max(...a);
    return [o, l];
  }
}, qc = function(t, r, n, i, a) {
  var o = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : [], l, u;
  if (n.length > 0 && n.forEach((s) => {
    var c, f = s.data != null ? [...s.data] : o, d = (c = i[s.id]) === null || c === void 0 ? void 0 : c.filter((v) => zp(a, v));
    f.forEach((v) => {
      var p, y = J(v, (p = r.dataKey) !== null && p !== void 0 ? p : s.dataKey), m = OA(v, y, d);
      if (m.length >= 2) {
        var g = Math.min(...m), x = Math.max(...m);
        (l == null || g < l) && (l = g), (u == null || x > u) && (u = x);
      }
      var A = wd(y);
      A != null && (l = l == null ? A[0] : Math.min(l, A[0]), u = u == null ? A[1] : Math.max(u, A[1]));
    });
  }), (r == null ? void 0 : r.dataKey) != null && n.length === 0 && t.forEach((s) => {
    var c = wd(J(s, r.dataKey));
    c != null && (l = l == null ? c[0] : Math.min(l, c[0]), u = u == null ? c[1] : Math.max(u, c[1]));
  }), Y(l) && Y(u))
    return [l, u];
}, CA = S([Hc, we, xA, yl, xe, ib], qc, {
  memoizeOptions: {
    resultEqualityCheck: Yi
  }
});
function jA(e) {
  var t = e.value;
  if (Ft(t) || t instanceof Date)
    return t;
}
var _A = (e, t, r) => {
  var n = e.map(jA).filter((i) => i != null);
  return r && (t.dataKey == null || t.allowDuplicatedCategory && O3(n)) ? Ph(0, e.length) : t.allowDuplicatedCategory ? n : Array.from(new Set(n));
}, Fp = (e) => e.referenceElements.dots, Wn = (e, t, r) => e.filter((n) => n.ifOverflow === "extendDomain").filter((n) => t === "xAxis" ? n.xAxisId === r : n.yAxisId === r), MA = S([Fp, xe, Vi], Wn), Kp = (e) => e.referenceElements.areas, TA = S([Kp, xe, Vi], Wn), Up = (e) => e.referenceElements.lines, DA = S([Up, xe, Vi], Wn), Hp = (e, t) => {
  if (e != null) {
    var r = It(e.map((n) => t === "xAxis" ? n.x : n.y));
    if (r.length !== 0)
      return [Math.min(...r), Math.max(...r)];
  }
}, $A = S(MA, xe, Hp), Gp = (e, t) => {
  if (e != null) {
    var r = It(e.flatMap((n) => [t === "xAxis" ? n.x1 : n.y1, t === "xAxis" ? n.x2 : n.y2]));
    if (r.length !== 0)
      return [Math.min(...r), Math.max(...r)];
  }
}, NA = S([TA, xe], Gp);
function RA(e) {
  var t;
  if (e.x != null)
    return It([e.x]);
  var r = (t = e.segment) === null || t === void 0 ? void 0 : t.map((n) => n.x);
  return r == null || r.length === 0 ? [] : It(r);
}
function LA(e) {
  var t;
  if (e.y != null)
    return It([e.y]);
  var r = (t = e.segment) === null || t === void 0 ? void 0 : t.map((n) => n.y);
  return r == null || r.length === 0 ? [] : It(r);
}
var Vp = (e, t) => {
  if (e != null) {
    var r = e.flatMap((n) => t === "xAxis" ? RA(n) : LA(n));
    if (r.length !== 0)
      return [Math.min(...r), Math.max(...r)];
  }
}, zA = S([DA, xe], Vp), BA = S($A, zA, NA, (e, t, r) => po(e, r, t)), Xc = (e, t, r, n, i, a, o, l, u) => {
  if (r != null)
    return r;
  var s = o === "vertical" && l === "xAxis" || o === "horizontal" && l === "yAxis", c = s ? po(n, a, i) : po(a, i), f = fb(t, c, e.allowDataOverflow);
  return f ?? (e.allowDataOverflow && c == null && u != null ? u : f);
}, WA = (e) => {
  if (!(e == null || e.type !== "number" || !("ticks" in e) || e.ticks == null)) {
    var t = It(e.ticks);
    if (t.length !== 0)
      return [Math.min(...t), Math.max(...t)];
  }
}, FA = S([we], WA, {
  memoizeOptions: {
    resultEqualityCheck: Yi
  }
}), KA = S([we, Vc, Yc, IA, CA, BA, X, xe, FA], Xc, {
  memoizeOptions: {
    resultEqualityCheck: Yi
  }
}), UA = [0, 1], Zc = (e, t, r, n, i, a, o) => {
  if (!((e == null || r == null || r.length === 0) && o === void 0)) {
    var l = e.dataKey, u = e.type, s = kt(t, a);
    if (s && l == null) {
      var c;
      return Ph(0, (c = r == null ? void 0 : r.length) !== null && c !== void 0 ? c : 0);
    }
    return u === "category" ? _A(n, e, s) : i === "expand" && !s ? UA : o;
  }
}, Qc = S([we, X, Hc, ea, Gi, xe, KA], Zc), kr = S([we, Tp, sc], kp), Jc = (e, t, r) => {
  var n = t.niceTicks;
  if (n !== "none") {
    var i = Gc(t), a = Array.isArray(i) && (i[0] === "auto" || i[1] === "auto");
    if ((n === "snap125" || n === "adaptive") && t != null && t.tickCount && zt(e)) {
      if (a)
        return j2(e, t.tickCount, t.allowDecimals, n);
      if (t.type === "number")
        return _2(e, t.tickCount, t.allowDecimals, n);
    }
    if (n === "auto" && r === "linear" && t != null && t.tickCount) {
      if (a && zt(e))
        return j2(e, t.tickCount, t.allowDecimals, "adaptive");
      if (t.type === "number" && zt(e))
        return _2(e, t.tickCount, t.allowDecimals, "adaptive");
    }
  }
}, e1 = S([Qc, zn, kr], Jc), t1 = (e, t, r, n) => {
  if (
    /*
     * Angle axis for some reason uses nice ticks when rendering axis tick labels,
     * but doesn't use nice ticks for extending domain like all the other axes do.
     * Not really sure why? Is there a good reason,
     * or is it just because someone added support for nice ticks to the other axes and forgot this one?
     */
    n !== "angleAxis" && (e == null ? void 0 : e.type) === "number" && zt(t) && Array.isArray(r) && r.length > 0
  ) {
    var i, a, o = t[0], l = (i = r[0]) !== null && i !== void 0 ? i : 0, u = t[1], s = (a = r[r.length - 1]) !== null && a !== void 0 ? a : 0;
    return [Math.min(o, l), Math.max(u, s)];
  }
  return t;
}, HA = S([we, Qc, e1, xe], t1), GA = S(ea, we, (e, t) => {
  if (!(!t || t.type !== "number")) {
    var r = 1 / 0, n = Array.from(It(e.map((f) => f.value))).sort((f, d) => f - d), i = n[0], a = n[n.length - 1];
    if (i == null || a == null)
      return 1 / 0;
    var o = a - i;
    if (o === 0)
      return 1 / 0;
    for (var l = 0; l < n.length - 1; l++) {
      var u = n[l], s = n[l + 1];
      if (!(u == null || s == null)) {
        var c = s - u;
        r = Math.min(r, c);
      }
    }
    return r / o;
  }
}), Yp = S(GA, X, Rh, Me, (e, t, r, n, i) => i, (e, t, r, n, i) => {
  if (!Y(e))
    return 0;
  var a = t === "vertical" ? n.height : n.width;
  if (i === "gap")
    return e * a / 2;
  if (i === "no-gap") {
    var o = Ve(r, e * a), l = e * a / 2;
    return l - o - (l - o) / a * o;
  }
  return 0;
}), VA = (e, t, r) => {
  var n = fr(e, t);
  return n == null || typeof n.padding != "string" ? 0 : Yp(e, "xAxis", t, r, n.padding);
}, YA = (e, t, r) => {
  var n = dr(e, t);
  return n == null || typeof n.padding != "string" ? 0 : Yp(e, "yAxis", t, r, n.padding);
}, qA = S(fr, VA, (e, t) => {
  var r, n;
  if (e == null)
    return {
      left: 0,
      right: 0
    };
  var i = e.padding;
  return typeof i == "string" ? {
    left: t,
    right: t
  } : {
    left: ((r = i.left) !== null && r !== void 0 ? r : 0) + t,
    right: ((n = i.right) !== null && n !== void 0 ? n : 0) + t
  };
}), XA = S(dr, YA, (e, t) => {
  var r, n;
  if (e == null)
    return {
      top: 0,
      bottom: 0
    };
  var i = e.padding;
  return typeof i == "string" ? {
    top: t,
    bottom: t
  } : {
    top: ((r = i.top) !== null && r !== void 0 ? r : 0) + t,
    bottom: ((n = i.bottom) !== null && n !== void 0 ? n : 0) + t
  };
}), qp = S([Me, qA, nl, rl, (e, t, r) => r], (e, t, r, n, i) => {
  var a = n.padding;
  return i ? [a.left, r.width - a.right] : [e.left + t.left, e.left + e.width - t.right];
}), Xp = S([Me, X, XA, nl, rl, (e, t, r) => r], (e, t, r, n, i, a) => {
  var o = i.padding;
  return a ? [n.height - o.bottom, o.top] : t === "horizontal" ? [e.top + e.height - r.bottom, e.top + r.top] : [e.top + r.top, e.top + e.height - r.bottom];
}), ta = (e, t, r, n) => {
  var i;
  switch (t) {
    case "xAxis":
      return qp(e, r, n);
    case "yAxis":
      return Xp(e, r, n);
    case "zAxis":
      return (i = Bc(e, r)) === null || i === void 0 ? void 0 : i.range;
    case "angleAxis":
      return Fh(e);
    case "radiusAxis":
      return Kh(e, r);
    default:
      return;
  }
}, Zp = S([we, ta], al), ZA = S([kr, HA], Gh), r1 = S([we, kr, ZA, Zp], zc), Qp = (e, t, r, n) => {
  if (!(r == null || r.dataKey == null)) {
    var i = r.type, a = r.scale, o = kt(e, n);
    if (o && (i === "number" || a !== "auto"))
      return t.map((l) => l.value);
  }
}, n1 = S([X, ea, zn, xe], Qp), gl = S([r1], pc);
S([r1], sA);
S([r1, PA], Cp);
S([Bn, yl, xe], kA);
function Jp(e, t) {
  return e.id < t.id ? -1 : e.id > t.id ? 1 : 0;
}
var bl = (e, t) => t, xl = (e, t, r) => r, QA = S(el, bl, xl, (e, t, r) => e.filter((n) => n.orientation === t).filter((n) => n.mirror === r).sort(Jp)), JA = S(tl, bl, xl, (e, t, r) => e.filter((n) => n.orientation === t).filter((n) => n.mirror === r).sort(Jp)), e4 = (e, t) => {
  var r = typeof t.height == "number" ? t.height : Js;
  return {
    width: e.width,
    height: r
  };
}, eP = (e, t) => {
  var r = typeof t.width == "number" ? t.width : zi;
  return {
    width: r,
    height: e.height
  };
}, t4 = S(Me, fr, e4), tP = (e, t, r) => {
  switch (t) {
    case "top":
      return e.top;
    case "bottom":
      return r - e.bottom;
    default:
      return 0;
  }
}, rP = (e, t, r) => {
  switch (t) {
    case "left":
      return e.left;
    case "right":
      return r - e.right;
    default:
      return 0;
  }
}, nP = S(sr, Me, QA, bl, xl, (e, t, r, n, i) => {
  var a = {}, o;
  return r.forEach((l) => {
    var u = e4(t, l);
    o == null && (o = tP(t, n, e));
    var s = n === "top" && !i || n === "bottom" && i;
    a[l.id] = o - Number(s) * u.height, o += (s ? -1 : 1) * u.height;
  }), a;
}), iP = S(ur, Me, JA, bl, xl, (e, t, r, n, i) => {
  var a = {}, o;
  return r.forEach((l) => {
    var u = eP(t, l);
    o == null && (o = rP(t, n, e));
    var s = n === "left" && !i || n === "right" && i;
    a[l.id] = o - Number(s) * u.width, o += (s ? -1 : 1) * u.width;
  }), a;
}), aP = (e, t) => {
  var r = fr(e, t);
  if (r != null)
    return nP(e, r.orientation, r.mirror);
}, oP = S([Me, fr, aP, (e, t) => t], (e, t, r, n) => {
  if (t != null) {
    var i = r == null ? void 0 : r[n];
    return i == null ? {
      x: e.left,
      y: 0
    } : {
      x: e.left,
      y: i
    };
  }
}), lP = (e, t) => {
  var r = dr(e, t);
  if (r != null)
    return iP(e, r.orientation, r.mirror);
}, uP = S([Me, dr, lP, (e, t) => t], (e, t, r, n) => {
  if (t != null) {
    var i = r == null ? void 0 : r[n];
    return i == null ? {
      x: 0,
      y: e.top
    } : {
      x: i,
      y: e.top
    };
  }
}), r4 = S(Me, dr, (e, t) => {
  var r = typeof t.width == "number" ? t.width : zi;
  return {
    width: r,
    height: e.height
  };
}), Ad = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return t4(e, r).width;
    case "yAxis":
      return r4(e, r).height;
    default:
      return;
  }
}, n4 = (e, t, r, n) => {
  if (r != null) {
    var i = r.allowDuplicatedCategory, a = r.type, o = r.dataKey, l = kt(e, n), u = t.map((c) => c.value), s = u.filter((c) => c != null);
    if (o && l && a === "category" && i && O3(s))
      return u;
  }
}, i1 = S([X, ea, we, xe], n4), Pd = S([X, gA, kr, gl, i1, n1, ta, e1, xe], (e, t, r, n, i, a, o, l, u) => {
  if (t != null) {
    var s = kt(e, u);
    return {
      angle: t.angle,
      interval: t.interval,
      minTickGap: t.minTickGap,
      orientation: t.orientation,
      tick: t.tick,
      tickCount: t.tickCount,
      tickFormatter: t.tickFormatter,
      ticks: t.ticks,
      type: t.type,
      unit: t.unit,
      axisType: u,
      categoricalDomain: a,
      duplicateDomain: i,
      isCategorical: s,
      niceTicks: l,
      range: o,
      realScaleType: r,
      scale: n
    };
  }
}), sP = (e, t, r, n, i, a, o, l, u) => {
  if (!(t == null || n == null)) {
    var s = kt(e, u), c = t.type, f = t.ticks, d = t.tickCount, v = (
      // @ts-expect-error This is testing for `scaleBand` but for band axis the type is reported as `band` so this looks like a dead code with a workaround elsewhere?
      r === "scaleBand" && typeof n.bandwidth == "function" ? n.bandwidth() / 2 : 2
    ), p = c === "category" && n.bandwidth ? n.bandwidth() / v : 0;
    p = u === "angleAxis" && a != null && a.length >= 2 ? Ne(a[0] - a[1]) * 2 * p : p;
    var y = f || i;
    return y ? y.map((m, g) => {
      var x = o ? o.indexOf(m) : m, A = n.map(x);
      return Y(A) ? {
        index: g,
        coordinate: A + p,
        value: m,
        offset: p
      } : null;
    }).filter(Xe) : s && l ? l.map((m, g) => {
      var x = n.map(m);
      return Y(x) ? {
        coordinate: x + p,
        value: m,
        index: g,
        offset: p
      } : null;
    }).filter(Xe) : n.ticks ? n.ticks(d).map((m, g) => {
      var x = n.map(m);
      return Y(x) ? {
        coordinate: x + p,
        value: m,
        index: g,
        offset: p
      } : null;
    }).filter(Xe) : n.domain().map((m, g) => {
      var x = n.map(m);
      return Y(x) ? {
        coordinate: x + p,
        // @ts-expect-error can't use Date as index
        value: o ? o[m] : m,
        index: g,
        offset: p
      } : null;
    }).filter(Xe);
  }
}, i4 = S([X, zn, kr, gl, e1, ta, i1, n1, xe], sP), cP = (e, t, r, n, i, a, o) => {
  if (!(t == null || r == null || n == null || n[0] === n[1])) {
    var l = kt(e, o), u = t.tickCount, s = 0;
    return s = o === "angleAxis" && (n == null ? void 0 : n.length) >= 2 ? Ne(n[0] - n[1]) * 2 * s : s, l && a ? a.map((c, f) => {
      var d = r.map(c);
      return Y(d) ? {
        coordinate: d + s,
        value: c,
        index: f,
        offset: s
      } : null;
    }).filter(Xe) : r.ticks ? r.ticks(u).map((c, f) => {
      var d = r.map(c);
      return Y(d) ? {
        coordinate: d + s,
        value: c,
        index: f,
        offset: s
      } : null;
    }).filter(Xe) : r.domain().map((c, f) => {
      var d = r.map(c);
      return Y(d) ? {
        coordinate: d + s,
        // @ts-expect-error can't use unknown as index
        value: i ? i[c] : c,
        index: f,
        offset: s
      } : null;
    }).filter(Xe);
  }
}, Ht = S([X, zn, gl, ta, i1, n1, xe], cP), Gt = S(we, gl, (e, t) => {
  if (!(e == null || t == null))
    return vo(vo({}, e), {}, {
      scale: t
    });
}), fP = S([we, kr, Qc, Zp], zc), dP = S([fP], pc);
S((e, t, r) => Bc(e, r), dP, (e, t) => {
  if (!(e == null || t == null))
    return vo(vo({}, e), {}, {
      scale: t
    });
});
var vP = S([X, el, tl], (e, t, r) => {
  switch (e) {
    case "horizontal":
      return t.some((n) => n.reversed) ? "right-to-left" : "left-to-right";
    case "vertical":
      return r.some((n) => n.reversed) ? "bottom-to-top" : "top-to-bottom";
    case "centric":
    case "radial":
      return "left-to-right";
    default:
      return;
  }
}), hP = (e, t, r) => {
  var n;
  return (n = e.renderedTicks[t]) === null || n === void 0 ? void 0 : n[r];
};
S([hP], (e) => {
  if (!(!e || e.length === 0))
    return (t) => {
      var r, n = 1 / 0, i = e[0];
      for (var a of e) {
        var o = Math.abs(a.coordinate - t);
        o < n && (n = o, i = a);
      }
      return (r = i) === null || r === void 0 ? void 0 : r.value;
    };
});
var a4 = (e) => e.options.defaultTooltipEventType, o4 = (e) => e.options.validateTooltipEventTypes;
function l4(e, t, r) {
  if (e == null)
    return t;
  var n = e ? "axis" : "item";
  return r == null ? t : r.includes(n) ? n : t;
}
function ra(e, t) {
  var r = a4(e), n = o4(e);
  return l4(t, r, n);
}
function pP(e) {
  return B((t) => ra(t, e));
}
var u4 = (e, t) => {
  var r, n = Number(t);
  if (!(Et(n) || t == null))
    return n >= 0 ? e == null || (r = e[n]) === null || r === void 0 ? void 0 : r.value : void 0;
}, mP = (e) => e.tooltip.settings, yr = {
  active: !1,
  index: null,
  dataKey: void 0,
  graphicalItemId: void 0,
  coordinate: void 0
}, yP = {
  itemInteraction: {
    click: yr,
    hover: yr
  },
  axisInteraction: {
    click: yr,
    hover: yr
  },
  keyboardInteraction: yr,
  syncInteraction: {
    active: !1,
    index: null,
    dataKey: void 0,
    label: void 0,
    coordinate: void 0,
    sourceViewBox: void 0,
    graphicalItemId: void 0
  },
  tooltipItemPayloads: [],
  settings: {
    shared: void 0,
    trigger: "hover",
    axisId: 0,
    active: !1,
    defaultIndex: void 0
  }
}, s4 = qe({
  name: "tooltip",
  initialState: yP,
  reducers: {
    addTooltipEntrySettings: {
      reducer(e, t) {
        e.tooltipItemPayloads.push(te(t.payload));
      },
      prepare: fe()
    },
    replaceTooltipEntrySettings: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, i = r.next, a = ft(e).tooltipItemPayloads.indexOf(te(n));
        a > -1 && (e.tooltipItemPayloads[a] = te(i));
      },
      prepare: fe()
    },
    removeTooltipEntrySettings: {
      reducer(e, t) {
        var r = ft(e).tooltipItemPayloads.indexOf(te(t.payload));
        r > -1 && e.tooltipItemPayloads.splice(r, 1);
      },
      prepare: fe()
    },
    setTooltipSettingsState(e, t) {
      e.settings = t.payload;
    },
    setActiveMouseOverItemIndex(e, t) {
      e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.keyboardInteraction.active = !1, e.itemInteraction.hover.active = !0, e.itemInteraction.hover.index = t.payload.activeIndex, e.itemInteraction.hover.dataKey = t.payload.activeDataKey, e.itemInteraction.hover.graphicalItemId = t.payload.activeGraphicalItemId, e.itemInteraction.hover.coordinate = t.payload.activeCoordinate;
    },
    mouseLeaveChart(e) {
      e.itemInteraction.hover.active = !1, e.axisInteraction.hover.active = !1;
    },
    mouseLeaveItem(e) {
      e.itemInteraction.hover.active = !1;
    },
    setActiveClickItemIndex(e, t) {
      e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.itemInteraction.click.active = !0, e.keyboardInteraction.active = !1, e.itemInteraction.click.index = t.payload.activeIndex, e.itemInteraction.click.dataKey = t.payload.activeDataKey, e.itemInteraction.click.graphicalItemId = t.payload.activeGraphicalItemId, e.itemInteraction.click.coordinate = t.payload.activeCoordinate;
    },
    setMouseOverAxisIndex(e, t) {
      e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.axisInteraction.hover.active = !0, e.keyboardInteraction.active = !1, e.axisInteraction.hover.index = t.payload.activeIndex, e.axisInteraction.hover.dataKey = t.payload.activeDataKey, e.axisInteraction.hover.coordinate = t.payload.activeCoordinate;
    },
    setMouseClickAxisIndex(e, t) {
      e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.keyboardInteraction.active = !1, e.axisInteraction.click.active = !0, e.axisInteraction.click.index = t.payload.activeIndex, e.axisInteraction.click.dataKey = t.payload.activeDataKey, e.axisInteraction.click.coordinate = t.payload.activeCoordinate;
    },
    setSyncInteraction(e, t) {
      e.syncInteraction = t.payload;
    },
    setKeyboardInteraction(e, t) {
      e.keyboardInteraction.active = t.payload.active, e.keyboardInteraction.index = t.payload.activeIndex, e.keyboardInteraction.coordinate = t.payload.activeCoordinate;
    }
  }
}), bt = s4.actions, gP = bt.addTooltipEntrySettings, bP = bt.replaceTooltipEntrySettings, xP = bt.removeTooltipEntrySettings, wP = bt.setTooltipSettingsState, c4 = bt.setActiveMouseOverItemIndex, AP = bt.mouseLeaveItem, f4 = bt.mouseLeaveChart, PP = bt.setActiveClickItemIndex, d4 = bt.setMouseOverAxisIndex, OP = bt.setMouseClickAxisIndex, ni = bt.setSyncInteraction, mo = bt.setKeyboardInteraction, SP = s4.reducer;
function Od(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ga(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Od(Object(r), !0).forEach(function(n) {
      EP(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Od(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function EP(e, t, r) {
  return (t = IP(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function IP(e) {
  var t = kP(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function kP(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function CP(e, t, r) {
  return t === "axis" ? r === "click" ? e.axisInteraction.click : e.axisInteraction.hover : r === "click" ? e.itemInteraction.click : e.itemInteraction.hover;
}
function jP(e) {
  return e.index != null;
}
var v4 = (e, t, r, n) => {
  if (t == null)
    return yr;
  var i = CP(e, t, r);
  if (i == null)
    return yr;
  if (i.active)
    return i;
  if (e.keyboardInteraction.active)
    return e.keyboardInteraction;
  if (e.syncInteraction.active && e.syncInteraction.index != null)
    return e.syncInteraction;
  var a = e.settings.active === !0;
  if (jP(i)) {
    if (a)
      return ga(ga({}, i), {}, {
        active: !0
      });
  } else if (n != null)
    return {
      active: !0,
      coordinate: void 0,
      dataKey: void 0,
      index: n,
      graphicalItemId: void 0
    };
  return ga(ga({}, yr), {}, {
    coordinate: i.coordinate
  });
};
function _P(e) {
  if (typeof e == "number")
    return Number.isFinite(e) ? e : void 0;
  if (e instanceof Date) {
    var t = e.valueOf();
    return Number.isFinite(t) ? t : void 0;
  }
  var r = Number(e);
  return Number.isFinite(r) ? r : void 0;
}
function MP(e, t) {
  var r = _P(e), n = t[0], i = t[1];
  if (r === void 0)
    return !1;
  var a = Math.min(n, i), o = Math.max(n, i);
  return r >= a && r <= o;
}
function TP(e, t, r) {
  if (r == null || t == null)
    return !0;
  var n = J(e, t);
  return n == null || !zt(r) ? !0 : MP(n, r);
}
var fi = (e, t, r, n) => {
  var i = e == null ? void 0 : e.index;
  if (i == null)
    return null;
  var a = Number(i);
  if (!Y(a))
    return i;
  var o = 0, l = 1 / 0;
  t.length > 0 && (l = t.length - 1);
  var u = Math.max(o, Math.min(a, l)), s = t[u];
  return s == null || TP(s, r, n) ? String(u) : null;
}, h4 = (e, t, r, n, i, a, o) => {
  if (a != null) {
    var l = o[0], u = l == null ? void 0 : l.getPosition(a);
    if (u != null)
      return u;
    var s = i == null ? void 0 : i[Number(a)];
    if (s)
      switch (r) {
        case "horizontal":
          return {
            x: s.coordinate,
            y: (n.top + t) / 2
          };
        default:
          return {
            x: (n.left + e) / 2,
            y: s.coordinate
          };
      }
  }
}, p4 = (e, t, r, n) => {
  if (t === "axis")
    return e.tooltipItemPayloads;
  if (e.tooltipItemPayloads.length === 0)
    return [];
  var i;
  if (r === "hover" ? i = e.itemInteraction.hover.graphicalItemId : i = e.itemInteraction.click.graphicalItemId, e.syncInteraction.active && i == null)
    return e.tooltipItemPayloads;
  if (i == null && (n != null || e.keyboardInteraction.active)) {
    var a = e.tooltipItemPayloads[0];
    return a != null ? [a] : [];
  }
  return e.tooltipItemPayloads.filter((o) => {
    var l;
    return ((l = o.settings) === null || l === void 0 ? void 0 : l.graphicalItemId) === i;
  });
}, m4 = (e) => e.options.tooltipPayloadSearcher, Fn = (e) => e.tooltip;
function Sd(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ed(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Sd(Object(r), !0).forEach(function(n) {
      DP(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Sd(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function DP(e, t, r) {
  return (t = $P(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function $P(e) {
  var t = NP(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function NP(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function RP(e) {
  if (typeof e == "string" || typeof e == "number")
    return e;
}
function LP(e) {
  if (typeof e == "string" || typeof e == "number" || typeof e == "boolean")
    return e;
}
function zP(e) {
  if (typeof e == "string" || typeof e == "number")
    return e;
  if (typeof e == "function")
    return (t) => e(t);
}
function Id(e) {
  if (typeof e == "string")
    return e;
}
function BP(e) {
  if (!(e == null || typeof e != "object")) {
    var t = "name" in e ? RP(e.name) : void 0, r = "unit" in e ? LP(e.unit) : void 0, n = "dataKey" in e ? zP(e.dataKey) : void 0, i = "payload" in e ? e.payload : void 0, a = "color" in e ? Id(e.color) : void 0, o = "fill" in e ? Id(e.fill) : void 0;
    return {
      name: t,
      unit: r,
      dataKey: n,
      payload: i,
      color: a,
      fill: o
    };
  }
}
function WP(e, t) {
  return e ?? t;
}
var y4 = (e, t, r, n, i, a, o) => {
  if (!(t == null || a == null)) {
    var l = r.chartData, u = r.computedData, s = r.dataStartIndex, c = r.dataEndIndex, f = [];
    return e.reduce((d, v) => {
      var p, y = v.dataDefinedOnItem, m = v.settings, g = WP(y, l), x = Array.isArray(g) ? Yv(g, s, c) : g, A = (p = m == null ? void 0 : m.dataKey) !== null && p !== void 0 ? p : n, b = m == null ? void 0 : m.nameKey, P;
      if (n && Array.isArray(x) && /*
       * findEntryInArray won't work for Scatter because Scatter provides an array of arrays
       * as tooltip payloads and findEntryInArray is not prepared to handle that.
       * Sad but also ScatterChart only allows 'item' tooltipEventType
       * and also this is only a problem if there are multiple Scatters and each has its own data array
       * so let's fix that some other time.
       */
      !Array.isArray(x[0]) && /*
       * If the tooltipEventType is 'axis', we should search for the dataKey in the sliced data
       * because thanks to allowDuplicatedCategory=false, the order of elements in the array
       * no longer matches the order of elements in the original data
       * and so we need to search by the active dataKey + label rather than by index.
       *
       * The same happens if multiple graphical items are present in the chart
       * and each of them has its own data array. Those arrays get concatenated
       * and again the tooltip index no longer matches the original data.
       *
       * On the other hand the tooltipEventType 'item' should always search by index
       * because we get the index from interacting over the individual elements
       * which is always accurate, irrespective of the allowDuplicatedCategory setting.
       */
      o === "axis" ? (P = S3(x, n, i), P == null && (P = a(x, t, u, b))) : P = a(x, t, u, b), Array.isArray(P))
        P.forEach((O) => {
          var E, I, _ = BP(O), k = _ == null ? void 0 : _.name, C = _ == null ? void 0 : _.dataKey, $ = _ == null ? void 0 : _.payload, M = Ed(Ed({}, m), {}, {
            name: k,
            unit: _ == null ? void 0 : _.unit,
            // Preserve item-level color/fill from graphical items.
            color: (E = _ == null ? void 0 : _.color) !== null && E !== void 0 ? E : m == null ? void 0 : m.color,
            fill: (I = _ == null ? void 0 : _.fill) !== null && I !== void 0 ? I : m == null ? void 0 : m.fill
          });
          d.push(kf({
            tooltipEntrySettings: M,
            dataKey: C,
            payload: $,
            value: J($, C),
            name: k == null ? void 0 : String(k)
          }));
        });
      else {
        var w;
        d.push(kf({
          tooltipEntrySettings: m,
          dataKey: A,
          payload: P,
          // getValueByDataKey does not validate the output type
          value: J(P, A),
          // getValueByDataKey does not validate the output type
          name: (w = J(P, b)) !== null && w !== void 0 ? w : m == null ? void 0 : m.name
        }));
      }
      return d;
    }, f);
  }
}, a1 = S([De, Tp, sc], kp), FP = S([(e) => e.graphicalItems.cartesianItems, (e) => e.graphicalItems.polarItems], (e, t) => [...e, ...t]), KP = S([ze, Rn], Wc), on = S([FP, De, KP], Fc, {
  memoizeOptions: {
    resultEqualityCheck: cl
  }
}), UP = S([on], (e) => e.filter(sl)), g4 = S([on], Kc, {
  memoizeOptions: {
    resultEqualityCheck: cl
  }
}), HP = S([on], (e) => e.some((t) => !t.data)), Qr = S([g4, Ct], Uc), GP = S([UP, Ct, De], Hh), o1 = S([Qr, De, on, Ct, HP, g4], Lp), b4 = S([De], Gc), VP = S([De], (e) => e.allowDataOverflow), x4 = S([b4, VP], Sh), YP = S([on], (e) => e.filter(sl)), qP = S([GP, YP, Gi, Lh], Bp), XP = S([qP, Ct, ze, x4], Wp), ZP = S([on], $p), QP = S([Qr, De, ZP, yl, ze, ob], qc, {
  memoizeOptions: {
    resultEqualityCheck: Yi
  }
}), JP = S([Fp, ze, Rn], Wn), eO = S([JP, ze], Hp), tO = S([Kp, ze, Rn], Wn), rO = S([tO, ze], Gp), nO = S([Up, ze, Rn], Wn), iO = S([nO, ze], Vp), aO = S([eO, iO, rO], po), oO = S([De, b4, x4, XP, QP, aO, X, ze], Xc), jn = S([De, X, Qr, o1, Gi, ze, oO], Zc), lO = S([jn, De, a1], Jc), uO = S([De, jn, lO, ze], t1), w4 = (e) => {
  var t = ze(e), r = Rn(e), n = !1;
  return ta(e, t, r, n);
}, A4 = S([De, w4], al), sO = S([De, a1, uO, A4], zc), P4 = S([sO], pc), cO = S([X, o1, De, ze], n4), fO = S([X, o1, De, ze], Qp), dO = (e, t, r, n, i, a, o, l) => {
  if (t) {
    var u = t.type, s = kt(e, l);
    if (n) {
      var c = r === "scaleBand" && n.bandwidth ? n.bandwidth() / 2 : 2, f = u === "category" && n.bandwidth ? n.bandwidth() / c : 0;
      return f = l === "angleAxis" && i != null && (i == null ? void 0 : i.length) >= 2 ? Ne(i[0] - i[1]) * 2 * f : f, s && o ? o.map((d, v) => {
        var p = n.map(d);
        return Y(p) ? {
          coordinate: p + f,
          value: d,
          index: v,
          offset: f
        } : null;
      }).filter(Xe) : n.domain().map((d, v) => {
        var p = n.map(d);
        return Y(p) ? {
          coordinate: p + f,
          // @ts-expect-error can't use Date as an index
          value: a ? a[d] : d,
          index: v,
          offset: f
        } : null;
      }).filter(Xe);
    }
  }
}, vr = S([X, De, a1, P4, w4, cO, fO, ze], dO), l1 = S([a4, o4, mP], (e, t, r) => l4(r.shared, e, t)), O4 = (e) => e.tooltip.settings.trigger, u1 = (e) => e.tooltip.settings.defaultIndex, na = S([Fn, l1, O4, u1], v4), wr = S([na, Qr, Cn, jn], fi), S4 = S([vr, wr], u4), s1 = S([na], (e) => {
  if (e)
    return e.dataKey;
}), E4 = S([na], (e) => {
  if (e)
    return e.graphicalItemId;
}), I4 = S([Fn, l1, O4, u1], p4), vO = S([ur, sr, X, Me, vr, u1, I4], h4), hO = S([na, vO], (e, t) => e != null && e.coordinate ? e.coordinate : t), pO = S([na], (e) => {
  var t;
  return (t = e == null ? void 0 : e.active) !== null && t !== void 0 ? t : !1;
}), mO = S([I4, wr, Ct, Cn, S4, m4, l1], y4), yO = S([mO], (e) => {
  if (e != null) {
    var t = e.map((r) => r.payload).filter((r) => r != null);
    return Array.from(new Set(t));
  }
});
function kd(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Cd(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? kd(Object(r), !0).forEach(function(n) {
      gO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : kd(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function gO(e, t, r) {
  return (t = bO(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function bO(e) {
  var t = xO(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function xO(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var wO = () => B(De), AO = () => {
  var e = wO(), t = B(vr), r = B(P4);
  return xr(!e || !r ? void 0 : Cd(Cd({}, e), {}, {
    scale: r
  }), t);
};
function jd(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function cn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? jd(Object(r), !0).forEach(function(n) {
      PO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : jd(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function PO(e, t, r) {
  return (t = OO(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function OO(e) {
  var t = SO(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function SO(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var EO = (e, t, r, n) => {
  var i = t.find((a) => a && a.index === r);
  if (i) {
    if (e === "horizontal")
      return {
        x: i.coordinate,
        y: n.relativeY
      };
    if (e === "vertical")
      return {
        x: n.relativeX,
        y: i.coordinate
      };
  }
  return {
    x: 0,
    y: 0
  };
}, IO = (e, t, r, n) => {
  var i = t.find((s) => s && s.index === r);
  if (i) {
    if (e === "centric") {
      var a = i.coordinate, o = n.radius;
      return cn(cn(cn({}, n), Ie(n.cx, n.cy, o, a)), {}, {
        angle: a,
        radius: o
      });
    }
    var l = i.coordinate, u = n.angle;
    return cn(cn(cn({}, n), Ie(n.cx, n.cy, l, u)), {}, {
      angle: u,
      radius: l
    });
  }
  return {
    angle: 0,
    clockWise: !1,
    cx: 0,
    cy: 0,
    endAngle: 0,
    innerRadius: 0,
    outerRadius: 0,
    radius: 0,
    startAngle: 0,
    x: 0,
    y: 0
  };
};
function kO(e, t) {
  var r = e.relativeX, n = e.relativeY;
  return r >= t.left && r <= t.left + t.width && n >= t.top && n <= t.top + t.height;
}
var k4 = (e, t, r, n, i) => {
  var a, o = (a = t == null ? void 0 : t.length) !== null && a !== void 0 ? a : 0;
  if (o <= 1 || e == null)
    return 0;
  if (n === "angleAxis" && i != null && Math.abs(Math.abs(i[1] - i[0]) - 360) <= 1e-6)
    for (var l = i[1] - i[0], u = (j, D, z) => [e, e + l, e - l].some((L) => (z ? L >= j : L > j) && L <= D), s = 0; s < o; s++) {
      var c, f, d, v, p, y = s > 0 ? (c = r[s - 1]) === null || c === void 0 ? void 0 : c.coordinate : (f = r[o - 1]) === null || f === void 0 ? void 0 : f.coordinate, m = (d = r[s]) === null || d === void 0 ? void 0 : d.coordinate, g = s >= o - 1 ? (v = r[0]) === null || v === void 0 ? void 0 : v.coordinate : (p = r[s + 1]) === null || p === void 0 ? void 0 : p.coordinate, x = void 0;
      if (!(y == null || m == null || g == null))
        if (Ne(m - y) !== Ne(g - m)) {
          var A = [];
          if (Ne(g - m) === Ne(i[1] - i[0])) {
            x = g;
            var b = m + i[1] - i[0];
            A[0] = Math.min(b, (b + y) / 2), A[1] = Math.max(b, (b + y) / 2);
          } else {
            x = y;
            var P = g + i[1] - i[0];
            A[0] = Math.min(m, (P + m) / 2), A[1] = Math.max(m, (P + m) / 2);
          }
          var w = [Math.min(m, (x + m) / 2), Math.max(m, (x + m) / 2)];
          if (u(w[0], w[1], !1) || u(A[0], A[1], !0)) {
            var O;
            return (O = r[s]) === null || O === void 0 ? void 0 : O.index;
          }
        } else {
          var E = Math.min(y, g), I = Math.max(y, g);
          if (u((E + m) / 2, (I + m) / 2, !1)) {
            var _;
            return (_ = r[s]) === null || _ === void 0 ? void 0 : _.index;
          }
        }
    }
  else if (t)
    for (var k = 0; k < o; k++) {
      var C = t[k];
      if (C != null) {
        var $ = t[k + 1], M = t[k - 1];
        if (k === 0 && $ != null && e <= (C.coordinate + $.coordinate) / 2 || k === o - 1 && M != null && e > (C.coordinate + M.coordinate) / 2 || k > 0 && k < o - 1 && M != null && $ != null && e > (C.coordinate + M.coordinate) / 2 && e <= (C.coordinate + $.coordinate) / 2)
          return C.index;
      }
    }
  return -1;
}, C4 = () => B(sc), c1 = (e, t) => t, j4 = (e, t, r) => r, f1 = (e, t, r, n) => n, CO = S(vr, (e) => Ko(e, (t) => t.coordinate)), d1 = S([Fn, c1, j4, f1], v4), v1 = S([d1, Qr, Cn, jn], fi), jO = (e, t, r) => {
  if (t != null) {
    var n = Fn(e);
    return t === "axis" ? r === "hover" ? n.axisInteraction.hover.dataKey : n.axisInteraction.click.dataKey : r === "hover" ? n.itemInteraction.hover.dataKey : n.itemInteraction.click.dataKey;
  }
}, _4 = S([Fn, c1, j4, f1], p4), yo = S([ur, sr, X, Me, vr, f1, _4], h4), _O = S([d1, yo], (e, t) => {
  var r;
  return (r = e.coordinate) !== null && r !== void 0 ? r : t;
}), M4 = S([vr, v1], u4), MO = S([_4, v1, Ct, Cn, M4, m4, c1], y4), TO = S([d1, v1], (e, t) => ({
  isActive: e.active && t != null,
  activeIndex: t
})), DO = (e, t, r, n, i, a, o) => {
  if (!(!e || !r || !n || !i) && kO(e, o)) {
    var l = l7(e, t), u = k4(l, a, i, r, n), s = EO(t, i, u, e);
    return {
      activeIndex: String(u),
      activeCoordinate: s
    };
  }
}, $O = (e, t, r, n, i, a, o) => {
  if (!(!e || !n || !i || !a || !r)) {
    var l = Q9(e, r);
    if (l) {
      var u = u7(l, t), s = k4(u, o, a, n, i), c = IO(t, a, s, l);
      return {
        activeIndex: String(s),
        activeCoordinate: c
      };
    }
  }
}, NO = (e, t, r, n, i, a, o, l) => {
  if (!(!e || !t || !n || !i || !a))
    return t === "horizontal" || t === "vertical" ? DO(e, t, n, i, a, o, l) : $O(e, t, r, n, i, a, o);
}, RO = S((e) => e.zIndex.zIndexMap, (e, t) => t, (e, t, r) => r, (e, t, r) => {
  if (t != null) {
    var n = e[t];
    if (n != null)
      return r ? n.panoramaElement : n.element;
  }
}), LO = S((e) => e.zIndex.zIndexMap, (e) => {
  var t = Object.keys(e).map((n) => parseInt(n, 10)).concat(Object.values(Oe)), r = Array.from(new Set(t));
  return r.sort((n, i) => n - i);
}, {
  memoizeOptions: {
    resultEqualityCheck: Cb
  }
});
function _d(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Md(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? _d(Object(r), !0).forEach(function(n) {
      zO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : _d(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function zO(e, t, r) {
  return (t = BO(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function BO(e) {
  var t = WO(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function WO(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var FO = {}, KO = {
  zIndexMap: Object.values(Oe).reduce((e, t) => Md(Md({}, e), {}, {
    [t]: {
      element: void 0,
      panoramaElement: void 0,
      consumers: 0
    }
  }), FO)
}, UO = new Set(Object.values(Oe));
function HO(e) {
  return UO.has(e);
}
var T4 = qe({
  name: "zIndex",
  initialState: KO,
  reducers: {
    registerZIndexPortal: {
      reducer: (e, t) => {
        var r = t.payload.zIndex;
        e.zIndexMap[r] ? e.zIndexMap[r].consumers += 1 : e.zIndexMap[r] = {
          consumers: 1,
          element: void 0,
          panoramaElement: void 0
        };
      },
      prepare: fe()
    },
    unregisterZIndexPortal: {
      reducer: (e, t) => {
        var r = t.payload.zIndex;
        e.zIndexMap[r] && (e.zIndexMap[r].consumers -= 1, e.zIndexMap[r].consumers <= 0 && !HO(r) && delete e.zIndexMap[r]);
      },
      prepare: fe()
    },
    registerZIndexPortalElement: {
      reducer: (e, t) => {
        var r = t.payload, n = r.zIndex, i = r.element, a = r.isPanorama;
        e.zIndexMap[n] ? a ? e.zIndexMap[n].panoramaElement = te(i) : e.zIndexMap[n].element = te(i) : e.zIndexMap[n] = {
          consumers: 0,
          element: a ? void 0 : te(i),
          panoramaElement: a ? te(i) : void 0
        };
      },
      prepare: fe()
    },
    unregisterZIndexPortalElement: {
      reducer: (e, t) => {
        var r = t.payload.zIndex;
        e.zIndexMap[r] && (t.payload.isPanorama ? e.zIndexMap[r].panoramaElement = void 0 : e.zIndexMap[r].element = void 0);
      },
      prepare: fe()
    }
  }
}), wl = T4.actions, GO = wl.registerZIndexPortal, hu = wl.unregisterZIndexPortal, VO = wl.registerZIndexPortalElement, YO = wl.unregisterZIndexPortalElement, qO = T4.reducer;
function Je(e) {
  var t = e.zIndex, r = e.children, n = U7(), i = n && t !== void 0 && t !== 0, a = Le(), o = h.useRef(void 0), l = h.useRef(/* @__PURE__ */ new Set()), u = le(), s = B((f) => RO(f, t, a));
  if (h.useLayoutEffect(() => {
    if (!i) {
      var f = l.current;
      f.forEach((v) => {
        u(hu({
          zIndex: v
        }));
      }), f.clear(), o.current = void 0;
      return;
    }
    if (l.current.has(t) || (u(GO({
      zIndex: t
    })), l.current.add(t)), s) {
      o.current = s;
      var d = l.current;
      d.forEach((v) => {
        v !== t && (u(hu({
          zIndex: v
        })), d.delete(v));
      });
    }
  }, [u, t, i, s]), h.useLayoutEffect(() => {
    var f = l.current;
    return () => {
      f.forEach((d) => {
        u(hu({
          zIndex: d
        }));
      }), f.clear();
    };
  }, [u]), !i)
    return r;
  var c = s ?? o.current;
  return c ? /* @__PURE__ */ g3.createPortal(r, c) : null;
}
function as() {
  return as = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, as.apply(null, arguments);
}
function Td(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ba(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Td(Object(r), !0).forEach(function(n) {
      XO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Td(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function XO(e, t, r) {
  return (t = ZO(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function ZO(e) {
  var t = QO(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function QO(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function JO(e) {
  var t = e.cursor, r = e.cursorComp, n = e.cursorProps;
  return /* @__PURE__ */ h.isValidElement(t) ? /* @__PURE__ */ h.cloneElement(t, n) : /* @__PURE__ */ h.createElement(r, n);
}
function eS(e) {
  var t, r = e.coordinate, n = e.payload, i = e.index, a = e.offset, o = e.tooltipAxisBandSize, l = e.layout, u = e.cursor, s = e.tooltipEventType, c = e.chartName, f = r, d = n, v = i;
  if (!u || !f || c !== "ScatterChart" && s !== "axis")
    return null;
  var p, y, m;
  if (c === "ScatterChart")
    p = f, y = u9, m = Oe.cursorLine;
  else if (c === "BarChart")
    p = s9(l, f, a, o), y = gh, m = Oe.cursorRectangle;
  else if (l === "radial" && B3(f)) {
    var g = xh(f), x = g.cx, A = g.cy, b = g.radius, P = g.startAngle, w = g.endAngle;
    p = {
      cx: x,
      cy: A,
      startAngle: P,
      endAngle: w,
      innerRadius: b,
      outerRadius: b
    }, y = Ah, m = Oe.cursorLine;
  } else
    p = {
      points: rb(l, f, a)
    }, y = xn, m = Oe.cursorLine;
  var O = typeof u == "object" && "className" in u ? u.className : void 0, E = ba(ba(ba(ba({
    stroke: "#ccc",
    pointerEvents: "none"
  }, a), p), Gr(u)), {}, {
    payload: d,
    payloadIndex: v,
    className: ne("recharts-tooltip-cursor", O)
  });
  return /* @__PURE__ */ h.createElement(Je, {
    zIndex: (t = e.zIndex) !== null && t !== void 0 ? t : m
  }, /* @__PURE__ */ h.createElement(JO, {
    cursor: u,
    cursorComp: y,
    cursorProps: E
  }));
}
function tS(e) {
  var t = AO(), r = ih(), n = Sr(), i = C4();
  return t == null || r == null || n == null || i == null ? null : /* @__PURE__ */ h.createElement(eS, as({}, e, {
    offset: r,
    layout: n,
    tooltipAxisBandSize: t,
    chartName: i
  }));
}
var D4 = /* @__PURE__ */ h.createContext(null), rS = () => h.useContext(D4), $4 = { exports: {} };
(function(e) {
  var t = Object.prototype.hasOwnProperty, r = "~";
  function n() {
  }
  Object.create && (n.prototype = /* @__PURE__ */ Object.create(null), new n().__proto__ || (r = !1));
  function i(u, s, c) {
    this.fn = u, this.context = s, this.once = c || !1;
  }
  function a(u, s, c, f, d) {
    if (typeof c != "function")
      throw new TypeError("The listener must be a function");
    var v = new i(c, f || u, d), p = r ? r + s : s;
    return u._events[p] ? u._events[p].fn ? u._events[p] = [u._events[p], v] : u._events[p].push(v) : (u._events[p] = v, u._eventsCount++), u;
  }
  function o(u, s) {
    --u._eventsCount === 0 ? u._events = new n() : delete u._events[s];
  }
  function l() {
    this._events = new n(), this._eventsCount = 0;
  }
  l.prototype.eventNames = function() {
    var s = [], c, f;
    if (this._eventsCount === 0) return s;
    for (f in c = this._events)
      t.call(c, f) && s.push(r ? f.slice(1) : f);
    return Object.getOwnPropertySymbols ? s.concat(Object.getOwnPropertySymbols(c)) : s;
  }, l.prototype.listeners = function(s) {
    var c = r ? r + s : s, f = this._events[c];
    if (!f) return [];
    if (f.fn) return [f.fn];
    for (var d = 0, v = f.length, p = new Array(v); d < v; d++)
      p[d] = f[d].fn;
    return p;
  }, l.prototype.listenerCount = function(s) {
    var c = r ? r + s : s, f = this._events[c];
    return f ? f.fn ? 1 : f.length : 0;
  }, l.prototype.emit = function(s, c, f, d, v, p) {
    var y = r ? r + s : s;
    if (!this._events[y]) return !1;
    var m = this._events[y], g = arguments.length, x, A;
    if (m.fn) {
      switch (m.once && this.removeListener(s, m.fn, void 0, !0), g) {
        case 1:
          return m.fn.call(m.context), !0;
        case 2:
          return m.fn.call(m.context, c), !0;
        case 3:
          return m.fn.call(m.context, c, f), !0;
        case 4:
          return m.fn.call(m.context, c, f, d), !0;
        case 5:
          return m.fn.call(m.context, c, f, d, v), !0;
        case 6:
          return m.fn.call(m.context, c, f, d, v, p), !0;
      }
      for (A = 1, x = new Array(g - 1); A < g; A++)
        x[A - 1] = arguments[A];
      m.fn.apply(m.context, x);
    } else {
      var b = m.length, P;
      for (A = 0; A < b; A++)
        switch (m[A].once && this.removeListener(s, m[A].fn, void 0, !0), g) {
          case 1:
            m[A].fn.call(m[A].context);
            break;
          case 2:
            m[A].fn.call(m[A].context, c);
            break;
          case 3:
            m[A].fn.call(m[A].context, c, f);
            break;
          case 4:
            m[A].fn.call(m[A].context, c, f, d);
            break;
          default:
            if (!x) for (P = 1, x = new Array(g - 1); P < g; P++)
              x[P - 1] = arguments[P];
            m[A].fn.apply(m[A].context, x);
        }
    }
    return !0;
  }, l.prototype.on = function(s, c, f) {
    return a(this, s, c, f, !1);
  }, l.prototype.once = function(s, c, f) {
    return a(this, s, c, f, !0);
  }, l.prototype.removeListener = function(s, c, f, d) {
    var v = r ? r + s : s;
    if (!this._events[v]) return this;
    if (!c)
      return o(this, v), this;
    var p = this._events[v];
    if (p.fn)
      p.fn === c && (!d || p.once) && (!f || p.context === f) && o(this, v);
    else {
      for (var y = 0, m = [], g = p.length; y < g; y++)
        (p[y].fn !== c || d && !p[y].once || f && p[y].context !== f) && m.push(p[y]);
      m.length ? this._events[v] = m.length === 1 ? m[0] : m : o(this, v);
    }
    return this;
  }, l.prototype.removeAllListeners = function(s) {
    var c;
    return s ? (c = r ? r + s : s, this._events[c] && o(this, c)) : (this._events = new n(), this._eventsCount = 0), this;
  }, l.prototype.off = l.prototype.removeListener, l.prototype.addListener = l.prototype.on, l.prefixed = r, l.EventEmitter = l, e.exports = l;
})($4);
var nS = $4.exports;
const iS = /* @__PURE__ */ Tm(nS);
var _i = new iS(), os = "recharts.syncEvent.tooltip", Dd = "recharts.syncEvent.brush", N4 = (e, t) => {
  if (t && Array.isArray(e)) {
    var r = Number.parseInt(t, 10);
    if (!Et(r))
      return e[r];
  }
}, aS = {
  chartName: "",
  tooltipPayloadSearcher: () => {
  },
  eventEmitter: void 0,
  defaultTooltipEventType: "axis"
}, R4 = qe({
  name: "options",
  initialState: aS,
  reducers: {
    createEventEmitter: (e) => {
      e.eventEmitter == null && (e.eventEmitter = Symbol("rechartsEventEmitter"));
    }
  }
}), oS = R4.reducer, lS = R4.actions.createEventEmitter;
function uS(e) {
  return e.tooltip.syncInteraction;
}
var sS = {
  chartData: void 0,
  computedData: void 0,
  dataStartIndex: 0,
  dataEndIndex: 0
}, L4 = qe({
  name: "chartData",
  initialState: sS,
  reducers: {
    setChartData(e, t) {
      if (e.chartData = te(t.payload), t.payload == null) {
        e.dataStartIndex = 0, e.dataEndIndex = 0;
        return;
      }
      t.payload.length > 0 && e.dataEndIndex !== t.payload.length - 1 && (e.dataEndIndex = t.payload.length - 1);
    },
    setComputedData(e, t) {
      e.computedData = t.payload;
    },
    setDataStartEndIndexes(e, t) {
      var r = t.payload, n = r.startIndex, i = r.endIndex;
      n != null && (e.dataStartIndex = n), i != null && (e.dataEndIndex = i);
    }
  }
}), h1 = L4.actions, $d = h1.setChartData, cS = h1.setDataStartEndIndexes;
h1.setComputedData;
var fS = L4.reducer, dS = ["x", "y"];
function Nd(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function fn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Nd(Object(r), !0).forEach(function(n) {
      vS(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Nd(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function vS(e, t, r) {
  return (t = hS(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function hS(e) {
  var t = pS(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function pS(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function mS(e, t) {
  if (e == null) return {};
  var r, n, i = yS(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function yS(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function gS() {
  var e = B(cc), t = B(fc), r = le(), n = B(zh), i = B(vr), a = Sr(), o = il(), l = B((u) => u.rootProps.className);
  h.useEffect(() => {
    if (e == null)
      return Pr;
    var u = (s, c, f) => {
      if (t !== f && e === s) {
        if (c.payload.active === !1) {
          r(ni({
            active: !1,
            coordinate: void 0,
            dataKey: void 0,
            index: null,
            label: void 0,
            sourceViewBox: void 0,
            graphicalItemId: void 0
          }));
          return;
        }
        if (n === "index") {
          var d;
          if (o && c !== null && c !== void 0 && (d = c.payload) !== null && d !== void 0 && d.coordinate && c.payload.sourceViewBox) {
            var v = c.payload.coordinate, p = v.x, y = v.y, m = mS(v, dS), g = c.payload.sourceViewBox, x = g.x, A = g.y, b = g.width, P = g.height, w = fn(fn({}, m), {}, {
              x: o.x + (b ? (p - x) / b : 0) * o.width,
              y: o.y + (P ? (y - A) / P : 0) * o.height
            });
            r(fn(fn({}, c), {}, {
              payload: fn(fn({}, c.payload), {}, {
                coordinate: w
              })
            }));
          } else
            r(c);
          return;
        }
        if (i != null) {
          var O;
          if (typeof n == "function") {
            var E = {
              activeTooltipIndex: c.payload.index == null ? void 0 : Number(c.payload.index),
              isTooltipActive: c.payload.active,
              activeIndex: c.payload.index == null ? void 0 : Number(c.payload.index),
              activeLabel: c.payload.label,
              activeDataKey: c.payload.dataKey,
              activeCoordinate: c.payload.coordinate
            }, I = n(i, E);
            O = i[I];
          } else n === "value" && (O = i.find((z) => String(z.value) === c.payload.label));
          var _ = c.payload.coordinate;
          if (_ == null || o == null) {
            r(ni({
              active: !1,
              coordinate: void 0,
              dataKey: void 0,
              index: null,
              label: void 0,
              sourceViewBox: void 0,
              graphicalItemId: void 0
            }));
            return;
          }
          if (O == null) {
            r(ni({
              active: !1,
              coordinate: void 0,
              dataKey: void 0,
              index: null,
              label: void 0,
              sourceViewBox: c.payload.sourceViewBox,
              graphicalItemId: void 0
            }));
            return;
          }
          var k = _.x, C = _.y, $ = Math.min(k, o.x + o.width), M = Math.min(C, o.y + o.height), j = {
            x: a === "horizontal" ? O.coordinate : $,
            y: a === "horizontal" ? M : O.coordinate
          }, D = ni({
            active: c.payload.active,
            coordinate: j,
            dataKey: c.payload.dataKey,
            index: String(O.index),
            label: c.payload.label,
            sourceViewBox: c.payload.sourceViewBox,
            graphicalItemId: c.payload.graphicalItemId
          });
          r(D);
        }
      }
    };
    return _i.on(os, u), () => {
      _i.off(os, u);
    };
  }, [l, r, t, e, n, i, a, o]);
}
function bS() {
  var e = B(cc), t = B(fc), r = le();
  h.useEffect(() => {
    if (e == null)
      return Pr;
    var n = (i, a, o) => {
      t !== o && e === i && r(cS(a));
    };
    return _i.on(Dd, n), () => {
      _i.off(Dd, n);
    };
  }, [r, t, e]);
}
function xS() {
  var e = le();
  h.useEffect(() => {
    e(lS());
  }, [e]), gS(), bS();
}
function wS(e, t, r, n, i, a) {
  var o = B((p) => jO(p, e, t)), l = B(E4), u = B(fc), s = B(cc), c = B(zh), f = B(uS), d = (f == null ? void 0 : f.sourceViewBox) != null, v = il();
  h.useEffect(() => {
    if (!d && s != null && u != null) {
      var p = ni({
        active: a,
        coordinate: r,
        dataKey: o,
        index: i,
        label: typeof n == "number" ? String(n) : n,
        sourceViewBox: v,
        graphicalItemId: l
      });
      _i.emit(os, s, p, u);
    }
  }, [d, r, o, l, i, n, u, s, c, a, v]);
}
function Rd(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ld(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Rd(Object(r), !0).forEach(function(n) {
      AS(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Rd(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function AS(e, t, r) {
  return (t = PS(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function PS(e) {
  var t = OS(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function OS(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function SS(e, t) {
  return CS(e) || kS(e, t) || IS(e, t) || ES();
}
function ES() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function IS(e, t) {
  if (e) {
    if (typeof e == "string") return zd(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? zd(e, t) : void 0;
  }
}
function zd(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function kS(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function CS(e) {
  if (Array.isArray(e)) return e;
}
function jS(e) {
  return e.dataKey;
}
function _S(e, t) {
  return /* @__PURE__ */ h.isValidElement(e) ? /* @__PURE__ */ h.cloneElement(e, t) : typeof e == "function" ? /* @__PURE__ */ h.createElement(e, t) : /* @__PURE__ */ h.createElement(I8, t);
}
var Bd = [], MS = {
  allowEscapeViewBox: {
    x: !1,
    y: !1
  },
  animationDuration: 400,
  animationEasing: "ease",
  axisId: 0,
  contentStyle: {},
  cursor: !0,
  filterNull: !0,
  includeHidden: !1,
  isAnimationActive: "auto",
  itemSorter: "name",
  itemStyle: {},
  labelStyle: {},
  offset: 10,
  reverseDirection: {
    x: !1,
    y: !1
  },
  separator: " : ",
  trigger: "hover",
  useTranslate3d: !1,
  wrapperStyle: {}
};
function p1(e) {
  var t, r, n = Re(e, MS), i = n.active, a = n.allowEscapeViewBox, o = n.animationDuration, l = n.animationEasing, u = n.content, s = n.filterNull, c = n.isAnimationActive, f = n.offset, d = n.payloadUniqBy, v = n.position, p = n.reverseDirection, y = n.useTranslate3d, m = n.wrapperStyle, g = n.cursor, x = n.shared, A = n.trigger, b = n.defaultIndex, P = n.portal, w = n.axisId, O = le(), E = typeof b == "number" ? String(b) : b;
  h.useEffect(() => {
    O(wP({
      shared: x,
      trigger: A,
      axisId: w,
      active: i,
      defaultIndex: E
    }));
  }, [O, x, A, w, i, E]);
  var I = il(), _ = dh(), k = pP(x), C = (t = B((G) => TO(G, k, A, E))) !== null && t !== void 0 ? t : {}, $ = C.activeIndex, M = C.isActive, j = B((G) => MO(G, k, A, E)), D = B((G) => M4(G, k, A, E)), z = B((G) => _O(G, k, A, E)), L = j, K = rS(), U = (r = i ?? M) !== null && r !== void 0 ? r : !1, ee = Hg([L, U]), ie = SS(ee, 2), Z = ie[0], Se = ie[1], Ee = k === "axis" ? D : void 0;
  wS(k, A, z, Ee, $, U);
  var wt = P ?? K;
  if (wt == null || I == null || k == null)
    return null;
  var At = L ?? Bd;
  U || (At = Bd), s && At.length && (At = eg(At.filter((G) => G.value != null && (G.hide !== !0 || n.includeHidden)), d, jS));
  var Hn = At.length > 0, W = Ld(Ld({}, n), {}, {
    payload: At,
    label: Ee,
    active: U,
    activeIndex: $,
    coordinate: z,
    accessibilityLayer: _
  }), V = /* @__PURE__ */ h.createElement(Y8, {
    allowEscapeViewBox: a,
    animationDuration: o,
    animationEasing: l,
    isAnimationActive: c,
    active: U,
    coordinate: z,
    hasPayload: Hn,
    offset: f,
    position: v,
    reverseDirection: p,
    useTranslate3d: y,
    viewBox: I,
    wrapperStyle: m,
    lastBoundingBox: Z,
    innerRef: Se,
    hasPortalFromProps: !!P
  }, _S(u, W));
  return /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ g3.createPortal(V, wt), U && /* @__PURE__ */ h.createElement(tS, {
    cursor: g,
    tooltipEventType: k,
    coordinate: z,
    payload: At,
    index: $
  }));
}
var ia = (e) => null;
ia.displayName = "Cell";
function TS(e, t, r) {
  return (t = DS(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function DS(e) {
  var t = $S(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function $S(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
class NS {
  constructor(t) {
    TS(this, "cache", /* @__PURE__ */ new Map()), this.maxSize = t;
  }
  get(t) {
    var r = this.cache.get(t);
    return r !== void 0 && (this.cache.delete(t), this.cache.set(t, r)), r;
  }
  set(t, r) {
    if (this.cache.has(t))
      this.cache.delete(t);
    else if (this.cache.size >= this.maxSize) {
      var n = this.cache.keys().next().value;
      n != null && this.cache.delete(n);
    }
    this.cache.set(t, r);
  }
  clear() {
    this.cache.clear();
  }
  size() {
    return this.cache.size;
  }
}
function Wd(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function RS(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Wd(Object(r), !0).forEach(function(n) {
      LS(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Wd(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function LS(e, t, r) {
  return (t = zS(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function zS(e) {
  var t = BS(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function BS(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var WS = {
  cacheSize: 2e3,
  enableCache: !0
}, z4 = RS({}, WS), Fd = new NS(z4.cacheSize), FS = {
  position: "absolute",
  top: "-20000px",
  left: 0,
  padding: 0,
  margin: 0,
  border: "none",
  whiteSpace: "pre"
}, Kd = "recharts_measurement_span";
function KS(e, t) {
  var r = t.fontSize || "", n = t.fontFamily || "", i = t.fontWeight || "", a = t.fontStyle || "", o = t.letterSpacing || "", l = t.textTransform || "";
  return "".concat(e, "|").concat(r, "|").concat(n, "|").concat(i, "|").concat(a, "|").concat(o, "|").concat(l);
}
var Ud = (e, t) => {
  try {
    var r = document.getElementById(Kd);
    r || (r = document.createElement("span"), r.setAttribute("id", Kd), r.setAttribute("aria-hidden", "true"), document.body.appendChild(r)), Object.assign(r.style, FS, t), r.textContent = "".concat(e);
    var n = r.getBoundingClientRect();
    return {
      width: n.width,
      height: n.height
    };
  } catch {
    return {
      width: 0,
      height: 0
    };
  }
}, di = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (t == null || Ki.isSsr)
    return {
      width: 0,
      height: 0
    };
  if (!z4.enableCache)
    return Ud(t, r);
  var n = KS(t, r), i = Fd.get(n);
  if (i)
    return i;
  var a = Ud(t, r);
  return Fd.set(n, a), a;
}, B4;
function go(e, t) {
  return VS(e) || GS(e, t) || HS(e, t) || US();
}
function US() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function HS(e, t) {
  if (e) {
    if (typeof e == "string") return Hd(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Hd(e, t) : void 0;
  }
}
function Hd(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function GS(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t === 0) {
        if (Object(r) !== r) return;
        u = !1;
      } else for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function VS(e) {
  if (Array.isArray(e)) return e;
}
function YS(e, t, r) {
  return (t = qS(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function qS(e) {
  var t = XS(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function XS(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Gd = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, Vd = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, ZS = /^(px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q)$/, QS = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/, JS = {
  cm: 96 / 2.54,
  mm: 96 / 25.4,
  pt: 96 / 72,
  pc: 96 / 6,
  in: 96,
  Q: 96 / (2.54 * 40),
  px: 1
}, eE = ["cm", "mm", "pt", "pc", "in", "Q", "px"];
function tE(e) {
  return eE.includes(e);
}
var yn = "NaN";
function rE(e, t) {
  return e * JS[t];
}
class Ke {
  static parse(t) {
    var r, n = (r = QS.exec(t)) !== null && r !== void 0 ? r : [], i = go(n, 3), a = i[1], o = i[2];
    return a == null ? Ke.NaN : new Ke(parseFloat(a), o ?? "");
  }
  constructor(t, r) {
    this.num = t, this.unit = r, this.num = t, this.unit = r, Et(t) && (this.unit = ""), r !== "" && !ZS.test(r) && (this.num = NaN, this.unit = ""), tE(r) && (this.num = rE(t, r), this.unit = "px");
  }
  add(t) {
    return this.unit !== t.unit ? new Ke(NaN, "") : new Ke(this.num + t.num, this.unit);
  }
  subtract(t) {
    return this.unit !== t.unit ? new Ke(NaN, "") : new Ke(this.num - t.num, this.unit);
  }
  multiply(t) {
    return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new Ke(NaN, "") : new Ke(this.num * t.num, this.unit || t.unit);
  }
  divide(t) {
    return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new Ke(NaN, "") : new Ke(this.num / t.num, this.unit || t.unit);
  }
  toString() {
    return "".concat(this.num).concat(this.unit);
  }
  isNaN() {
    return Et(this.num);
  }
}
B4 = Ke;
YS(Ke, "NaN", new B4(NaN, ""));
function W4(e) {
  if (e == null || e.includes(yn))
    return yn;
  for (var t = e; t.includes("*") || t.includes("/"); ) {
    var r, n = (r = Gd.exec(t)) !== null && r !== void 0 ? r : [], i = go(n, 4), a = i[1], o = i[2], l = i[3], u = Ke.parse(a ?? ""), s = Ke.parse(l ?? ""), c = o === "*" ? u.multiply(s) : u.divide(s);
    if (c.isNaN())
      return yn;
    t = t.replace(Gd, c.toString());
  }
  for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t); ) {
    var f, d = (f = Vd.exec(t)) !== null && f !== void 0 ? f : [], v = go(d, 4), p = v[1], y = v[2], m = v[3], g = Ke.parse(p ?? ""), x = Ke.parse(m ?? ""), A = y === "+" ? g.add(x) : g.subtract(x);
    if (A.isNaN())
      return yn;
    t = t.replace(Vd, A.toString());
  }
  return t;
}
var Yd = /\(([^()]*)\)/;
function nE(e) {
  for (var t = e, r; (r = Yd.exec(t)) != null; ) {
    var n = r, i = go(n, 2), a = i[1];
    t = t.replace(Yd, W4(a));
  }
  return t;
}
function iE(e) {
  var t = e.replace(/\s+/g, "");
  return t = nE(t), t = W4(t), t;
}
function aE(e) {
  try {
    return iE(e);
  } catch {
    return yn;
  }
}
function pu(e) {
  var t = aE(e.slice(5, -1));
  return t === yn ? "" : t;
}
var oE = ["x", "y", "lineHeight", "capHeight", "fill", "scaleToFit", "textAnchor", "verticalAnchor"], lE = ["dx", "dy", "angle", "className", "breakAll"];
function ls() {
  return ls = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ls.apply(null, arguments);
}
function qd(e, t) {
  if (e == null) return {};
  var r, n, i = uE(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function uE(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Xd(e, t) {
  return dE(e) || fE(e, t) || cE(e, t) || sE();
}
function sE() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function cE(e, t) {
  if (e) {
    if (typeof e == "string") return Zd(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Zd(e, t) : void 0;
  }
}
function Zd(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function fE(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t === 0) {
        if (Object(r) !== r) return;
        u = !1;
      } else for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function dE(e) {
  if (Array.isArray(e)) return e;
}
var F4 = /[ \f\n\r\t\v\u2028\u2029]+/, K4 = (e) => {
  var t = e.children, r = e.breakAll, n = e.style;
  try {
    var i = [];
    ve(t) || (r ? i = t.toString().split("") : i = t.toString().split(F4));
    var a = i.map((l) => ({
      word: l,
      width: di(l, n).width
    })), o = r ? 0 : di(" ", n).width;
    return {
      wordsWithComputedWidth: a,
      spaceWidth: o
    };
  } catch {
    return null;
  }
};
function U4(e) {
  return e === "start" || e === "middle" || e === "end" || e === "inherit";
}
function vE(e) {
  return ve(e) || typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
var H4 = (e, t, r, n) => e.reduce((i, a) => {
  var o = a.word, l = a.width, u = i[i.length - 1];
  if (u && l != null && (t == null || n || u.width + l + r < Number(t)))
    u.words.push(o), u.width += l + r;
  else {
    var s = {
      words: [o],
      width: l
    };
    i.push(s);
  }
  return i;
}, []), G4 = (e) => e.reduce((t, r) => t.width > r.width ? t : r), hE = "…", Qd = (e, t, r, n, i, a, o, l) => {
  var u = e.slice(0, t), s = K4({
    breakAll: r,
    style: n,
    children: u + hE
  });
  if (!s)
    return [!1, []];
  var c = H4(s.wordsWithComputedWidth, a, o, l), f = c.length > i || G4(c).width > Number(a);
  return [f, c];
}, pE = (e, t, r, n, i) => {
  var a = e.maxLines, o = e.children, l = e.style, u = e.breakAll, s = R(a), c = String(o), f = H4(t, n, r, i);
  if (!s || i)
    return f;
  var d = f.length > a || G4(f).width > Number(n);
  if (!d)
    return f;
  for (var v = 0, p = c.length - 1, y = 0, m; v <= p && y <= c.length - 1; ) {
    var g = Math.floor((v + p) / 2), x = g - 1, A = Qd(c, x, u, l, a, n, r, i), b = Xd(A, 2), P = b[0], w = b[1], O = Qd(c, g, u, l, a, n, r, i), E = Xd(O, 1), I = E[0];
    if (!P && !I && (v = g + 1), P && I && (p = g - 1), !P && I) {
      m = w;
      break;
    }
    y++;
  }
  return m || f;
}, Jd = (e) => {
  var t = ve(e) ? [] : e.toString().split(F4);
  return [{
    words: t,
    width: void 0
  }];
}, mE = (e) => {
  var t = e.width, r = e.scaleToFit, n = e.children, i = e.style, a = e.breakAll, o = e.maxLines;
  if ((t || r) && !Ki.isSsr) {
    var l, u, s = K4({
      breakAll: a,
      children: n,
      style: i
    });
    if (s) {
      var c = s.wordsWithComputedWidth, f = s.spaceWidth;
      l = c, u = f;
    } else
      return Jd(n);
    return pE({
      breakAll: a,
      children: n,
      maxLines: o,
      style: i
    }, l, u, t, !!r);
  }
  return Jd(n);
}, V4 = "#808080", yE = {
  angle: 0,
  breakAll: !1,
  // Magic number from d3
  capHeight: "0.71em",
  fill: V4,
  lineHeight: "1em",
  scaleToFit: !1,
  textAnchor: "start",
  // Maintain compat with existing charts / default SVG behavior
  verticalAnchor: "end",
  x: 0,
  y: 0
}, Al = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = Re(e, yE), n = r.x, i = r.y, a = r.lineHeight, o = r.capHeight, l = r.fill, u = r.scaleToFit, s = r.textAnchor, c = r.verticalAnchor, f = qd(r, oE), d = h.useMemo(() => mE({
    breakAll: f.breakAll,
    children: f.children,
    maxLines: f.maxLines,
    scaleToFit: u,
    style: f.style,
    width: f.width
  }), [f.breakAll, f.children, f.maxLines, u, f.style, f.width]), v = f.dx, p = f.dy, y = f.angle, m = f.className, g = f.breakAll, x = qd(f, lE);
  if (!Ft(n) || !Ft(i) || d.length === 0)
    return null;
  var A = Number(n) + (R(v) ? v : 0), b = Number(i) + (R(p) ? p : 0);
  if (!Y(A) || !Y(b))
    return null;
  var P;
  switch (c) {
    case "start":
      P = pu("calc(".concat(o, ")"));
      break;
    case "middle":
      P = pu("calc(".concat((d.length - 1) / 2, " * -").concat(a, " + (").concat(o, " / 2))"));
      break;
    default:
      P = pu("calc(".concat(d.length - 1, " * -").concat(a, ")"));
      break;
  }
  var w = [], O = d[0];
  if (u && O != null) {
    var E = O.width, I = f.width;
    w.push("scale(".concat(R(I) && R(E) ? I / E : 1, ")"));
  }
  return y && w.push("rotate(".concat(y, ", ").concat(A, ", ").concat(b, ")")), w.length && (x.transform = w.join(" ")), /* @__PURE__ */ h.createElement("text", ls({}, lt(x), {
    ref: t,
    x: A,
    y: b,
    className: ne("recharts-text", m),
    textAnchor: s,
    fill: l.includes("url") ? V4 : l
  }), d.map((_, k) => {
    var C = _.words.join(g ? "" : " ");
    return (
      // duplicate words will cause duplicate keys which is why we add the array index here
      /* @__PURE__ */ h.createElement("tspan", {
        x: A,
        dy: k === 0 ? P : a,
        key: "".concat(C, "-").concat(k)
      }, C)
    );
  }));
});
Al.displayName = "Text";
var gE = ["labelRef"], bE = ["content"];
function e0(e, t) {
  if (e == null) return {};
  var r, n, i = xE(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function xE(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function t0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Rr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? t0(Object(r), !0).forEach(function(n) {
      wE(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : t0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function wE(e, t, r) {
  return (t = AE(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function AE(e) {
  var t = PE(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function PE(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Zt() {
  return Zt = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Zt.apply(null, arguments);
}
var Y4 = /* @__PURE__ */ h.createContext(null), OE = (e) => {
  var t = e.x, r = e.y, n = e.upperWidth, i = e.lowerWidth, a = e.width, o = e.height, l = e.children, u = h.useMemo(() => ({
    x: t,
    y: r,
    upperWidth: n,
    lowerWidth: i,
    width: a,
    height: o
  }), [t, r, n, i, a, o]);
  return /* @__PURE__ */ h.createElement(Y4.Provider, {
    value: u
  }, l);
}, q4 = () => {
  var e = h.useContext(Y4), t = il();
  return e || (t ? zs(t) : void 0);
}, X4 = /* @__PURE__ */ h.createContext(null), SE = (e) => {
  var t = e.cx, r = e.cy, n = e.innerRadius, i = e.outerRadius, a = e.startAngle, o = e.endAngle, l = e.clockWise, u = e.children, s = h.useMemo(() => ({
    cx: t,
    cy: r,
    innerRadius: n,
    outerRadius: i,
    startAngle: a,
    endAngle: o,
    clockWise: l
  }), [t, r, n, i, a, o, l]);
  return /* @__PURE__ */ h.createElement(X4.Provider, {
    value: s
  }, u);
}, EE = () => {
  var e = h.useContext(X4), t = B(Uh);
  return e || t;
}, IE = (e) => {
  var t = e.value, r = e.formatter, n = ve(e.children) ? t : e.children;
  return typeof r == "function" ? r(n) : n;
}, Pl = (e) => e != null && typeof e == "function", kE = (e, t) => {
  var r = Ne(t - e), n = Math.min(Math.abs(t - e), 360);
  return r * n;
}, CE = (e, t, r, n, i) => {
  var a = e.offset, o = e.className, l = i.cx, u = i.cy, s = i.innerRadius, c = i.outerRadius, f = i.startAngle, d = i.endAngle, v = i.clockWise, p = (s + c) / 2, y = kE(f, d), m = y >= 0 ? 1 : -1, g, x;
  switch (t) {
    case "insideStart":
      g = f + m * a, x = v;
      break;
    case "insideEnd":
      g = d - m * a, x = !v;
      break;
    case "end":
      g = d + m * a, x = v;
      break;
    default:
      throw new Error("Unsupported position ".concat(t));
  }
  x = y <= 0 ? x : !x;
  var A = Ie(l, u, p, g), b = Ie(l, u, p, g + (x ? 1 : -1) * 359), P = "M".concat(A.x, ",").concat(A.y, `
    A`).concat(p, ",").concat(p, ",0,1,").concat(x ? 0 : 1, `,
    `).concat(b.x, ",").concat(b.y), w = ve(e.id) ? wi("recharts-radial-line-") : e.id;
  return /* @__PURE__ */ h.createElement("text", Zt({}, n, {
    dominantBaseline: "central",
    className: ne("recharts-radial-bar-label", o)
  }), /* @__PURE__ */ h.createElement("defs", null, /* @__PURE__ */ h.createElement("path", {
    id: w,
    d: P
  })), /* @__PURE__ */ h.createElement("textPath", {
    xlinkHref: "#".concat(w)
  }, r));
}, jE = (e, t, r) => {
  var n = e.cx, i = e.cy, a = e.innerRadius, o = e.outerRadius, l = e.startAngle, u = e.endAngle, s = (l + u) / 2;
  if (r === "outside") {
    var c = Ie(n, i, o + t, s), f = c.x, d = c.y;
    return {
      x: f,
      y: d,
      textAnchor: f >= n ? "start" : "end",
      verticalAnchor: "middle"
    };
  }
  if (r === "center")
    return {
      x: n,
      y: i,
      textAnchor: "middle",
      verticalAnchor: "middle"
    };
  if (r === "centerTop")
    return {
      x: n,
      y: i,
      textAnchor: "middle",
      verticalAnchor: "start"
    };
  if (r === "centerBottom")
    return {
      x: n,
      y: i,
      textAnchor: "middle",
      verticalAnchor: "end"
    };
  var v = (a + o) / 2, p = Ie(n, i, v, s), y = p.x, m = p.y;
  return {
    x: y,
    y: m,
    textAnchor: "middle",
    verticalAnchor: "middle"
  };
}, pn = (e) => e != null && "cx" in e && R(e.cx), _E = {
  angle: 0,
  offset: 5,
  zIndex: Oe.label,
  position: "middle",
  textBreakAll: !1
};
function ME(e) {
  if (!pn(e))
    return e;
  var t = e.cx, r = e.cy, n = e.outerRadius, i = n * 2;
  return {
    x: t - n,
    y: r - n,
    width: i,
    upperWidth: i,
    lowerWidth: i,
    height: i
  };
}
function mr(e) {
  var t, r, n = Re(e, _E), i = n.viewBox, a = n.parentViewBox, o = n.position, l = n.value, u = n.children, s = n.content, c = n.className, f = c === void 0 ? "" : c, d = n.textBreakAll, v = n.labelRef, p = EE(), y = q4(), m = o === "center" ? y : p ?? y, g, x, A;
  i == null ? g = m : pn(i) ? g = i : g = zs(i);
  var b = ME(g);
  if (!g || ve(l) && ve(u) && !/* @__PURE__ */ h.isValidElement(s) && typeof s != "function")
    return null;
  var P = pn(g) && (o === "insideStart" || o === "insideEnd" || o === "end");
  if (pn(g))
    P || (A = jE(g, n.offset, n.position));
  else if (b) {
    var w = ey({
      viewBox: b,
      position: o,
      offset: n.offset,
      parentViewBox: pn(a) ? void 0 : a
    });
    A = Rr(Rr({
      x: w.x,
      y: w.y,
      textAnchor: w.horizontalAnchor,
      verticalAnchor: w.verticalAnchor
    }, w.width !== void 0 ? {
      width: w.width
    } : {}), w.height !== void 0 ? {
      height: w.height
    } : {});
  }
  var O = Rr(Rr(Rr(Rr({}, ((t = A) === null || t === void 0 ? void 0 : t.x) !== void 0 ? {
    x: A.x
  } : {}), ((r = A) === null || r === void 0 ? void 0 : r.y) !== void 0 ? {
    y: A.y
  } : {}), n), {}, {
    viewBox: g
  });
  if (/* @__PURE__ */ h.isValidElement(s)) {
    O.labelRef;
    var E = e0(O, gE);
    return /* @__PURE__ */ h.cloneElement(s, E);
  }
  if (typeof s == "function") {
    O.content;
    var I = e0(O, bE);
    if (x = /* @__PURE__ */ h.createElement(s, I), /* @__PURE__ */ h.isValidElement(x))
      return x;
  } else
    x = IE(n);
  var _ = lt(n);
  return P && pn(g) ? CE(n, o, x, _, g) : A == null ? null : /* @__PURE__ */ h.createElement(Je, {
    zIndex: n.zIndex
  }, /* @__PURE__ */ h.createElement(Al, Zt({
    ref: v,
    className: ne("recharts-label", f)
  }, _, A, {
    /*
     * textAnchor is decided by default based on the `position`
     * but we allow overriding via props for precise control.
     */
    textAnchor: U4(_.textAnchor) ? _.textAnchor : A.textAnchor,
    breakAll: d
  }), x));
}
mr.displayName = "Label";
var TE = (e, t, r) => {
  if (!e)
    return null;
  var n = {
    viewBox: t,
    labelRef: r
  };
  return e === !0 ? /* @__PURE__ */ h.createElement(mr, Zt({
    key: "label-implicit"
  }, n)) : Ft(e) ? /* @__PURE__ */ h.createElement(mr, Zt({
    key: "label-implicit",
    value: e
  }, n)) : /* @__PURE__ */ h.isValidElement(e) ? e.type === mr ? /* @__PURE__ */ h.cloneElement(e, Rr({
    key: "label-implicit"
  }, n)) : /* @__PURE__ */ h.createElement(mr, Zt({
    key: "label-implicit",
    content: e
  }, n)) : Pl(e) ? /* @__PURE__ */ h.createElement(mr, Zt({
    key: "label-implicit",
    content: e
  }, n)) : e && typeof e == "object" ? /* @__PURE__ */ h.createElement(mr, Zt({}, e, {
    key: "label-implicit"
  }, n)) : null;
};
function DE(e) {
  var t = e.label, r = e.labelRef, n = q4();
  return TE(t, n, r) || null;
}
var $E = ["valueAccessor"], NE = ["dataKey", "clockWise", "id", "textBreakAll", "zIndex"];
function bo() {
  return bo = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, bo.apply(null, arguments);
}
function r0(e, t) {
  if (e == null) return {};
  var r, n, i = RE(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function RE(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var LE = (e) => {
  var t = Array.isArray(e.value) ? e.value[e.value.length - 1] : e.value;
  if (vE(t))
    return t;
}, Z4 = /* @__PURE__ */ h.createContext(void 0), m1 = Z4.Provider, Q4 = /* @__PURE__ */ h.createContext(void 0), zE = Q4.Provider;
function BE() {
  return h.useContext(Z4);
}
function WE() {
  return h.useContext(Q4);
}
function Ma(e) {
  var t = e.valueAccessor, r = t === void 0 ? LE : t, n = r0(e, $E), i = n.dataKey;
  n.clockWise;
  var a = n.id, o = n.textBreakAll, l = n.zIndex, u = r0(n, NE), s = BE(), c = WE(), f = s || c;
  return !f || !f.length ? null : /* @__PURE__ */ h.createElement(Je, {
    zIndex: l ?? Oe.label
  }, /* @__PURE__ */ h.createElement(be, {
    className: "recharts-label-list"
  }, f.map((d, v) => {
    var p, y = ve(i) ? r(d, v) : J(d.payload, i), m = ve(a) ? {} : {
      id: "".concat(a, "-").concat(v)
    };
    return /* @__PURE__ */ h.createElement(mr, bo({
      key: "label-".concat(v)
    }, lt(d), u, m, {
      /*
       * Prefer to use the explicit fill from LabelList props.
       * Only in an absence of that, fall back to the fill of the entry.
       * The entry fill can be quite difficult to see especially in Bar, Pie, RadialBar in inside positions.
       * On the other hand it's quite convenient in Scatter, Line, or when the position is outside the Bar, Pie filled shapes.
       */
      fill: (p = n.fill) !== null && p !== void 0 ? p : d.fill,
      parentViewBox: d.parentViewBox,
      value: y,
      textBreakAll: o,
      viewBox: d.viewBox,
      index: v,
      zIndex: 0
    }));
  })));
}
Ma.displayName = "LabelList";
function Ol(e) {
  var t = e.label;
  return t ? t === !0 ? /* @__PURE__ */ h.createElement(Ma, {
    key: "labelList-implicit"
  }) : /* @__PURE__ */ h.isValidElement(t) || Pl(t) ? /* @__PURE__ */ h.createElement(Ma, {
    key: "labelList-implicit",
    content: t
  }) : typeof t == "object" ? /* @__PURE__ */ h.createElement(Ma, bo({
    key: "labelList-implicit"
  }, t, {
    type: String(t.type)
  })) : null : null;
}
function us() {
  return us = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, us.apply(null, arguments);
}
var J4 = (e) => {
  var t = e.cx, r = e.cy, n = e.r, i = e.className, a = ne("recharts-dot", i);
  return R(t) && R(r) && R(n) ? /* @__PURE__ */ h.createElement("circle", us({}, Qe(e), Ws(e), {
    className: a,
    cx: t,
    cy: r,
    r: n
  })) : null;
}, e5 = (e) => e.graphicalItems.polarItems, FE = S([xe, Vi], Wc), Sl = S([e5, we, FE], Fc), KE = S([Sl], Kc), El = S([KE, Ui], Uc), UE = S([El, we, Sl], Rp);
S([El, we, Sl], (e, t, r) => r.length > 0 ? e.flatMap((n) => r.flatMap((i) => {
  var a, o = J(n, (a = t.dataKey) !== null && a !== void 0 ? a : i.dataKey);
  return {
    value: o,
    errorDomain: []
    // polar charts do not have error bars
  };
})).filter(Boolean) : (t == null ? void 0 : t.dataKey) != null ? e.map((n) => ({
  value: J(n, t.dataKey),
  errorDomain: []
})) : e.map((n) => ({
  value: n,
  errorDomain: []
})));
var n0 = () => {
}, HE = S([El, we, Sl, yl, xe, ab], qc), GE = S([we, Vc, Yc, n0, HE, n0, X, xe], Xc), t5 = S([we, X, El, UE, Gi, xe, GE], Zc), VE = S([t5, zn, kr], Jc), YE = S([we, t5, VE, xe], t1);
S([kr, YE], Gh);
var qE = {
  radiusAxis: {},
  angleAxis: {}
}, r5 = qe({
  name: "polarAxis",
  initialState: qE,
  reducers: {
    addRadiusAxis(e, t) {
      e.radiusAxis[t.payload.id] = te(t.payload);
    },
    removeRadiusAxis(e, t) {
      delete e.radiusAxis[t.payload.id];
    },
    addAngleAxis(e, t) {
      e.angleAxis[t.payload.id] = te(t.payload);
    },
    removeAngleAxis(e, t) {
      delete e.angleAxis[t.payload.id];
    }
  }
}), Il = r5.actions;
Il.addRadiusAxis;
Il.removeRadiusAxis;
Il.addAngleAxis;
Il.removeAngleAxis;
var XE = r5.reducer;
function n5(e) {
  return e && typeof e == "object" && "className" in e && typeof e.className == "string" ? e.className : "";
}
function i0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function a0(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? i0(Object(r), !0).forEach(function(n) {
      ZE(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : i0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function ZE(e, t, r) {
  return (t = QE(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function QE(e) {
  var t = JE(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function JE(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var eI = (e, t) => t, y1 = S([e5, eI], (e, t) => e.filter((r) => r.type === "pie").find((r) => r.id === t)), tI = [], g1 = (e, t, r) => (r == null ? void 0 : r.length) === 0 ? tI : r, i5 = S([Ui, y1, g1], (e, t, r) => {
  var n = e.chartData;
  if (t != null) {
    var i;
    if ((t == null ? void 0 : t.data) != null && t.data.length > 0 ? i = t.data : i = n, (!i || !i.length) && r != null && (i = r.map((a) => a0(a0({}, t.presentationProps), a.props))), i != null)
      return i;
  }
}), rI = S([i5, y1, g1], (e, t, r) => {
  if (!(e == null || t == null))
    return e.map((n, i) => {
      var a, o = J(n, t.nameKey, t.name), l;
      return r != null && (a = r[i]) !== null && a !== void 0 && (a = a.props) !== null && a !== void 0 && a.fill ? l = r[i].props.fill : typeof n == "object" && n != null && "fill" in n ? l = n.fill : l = t.fill, {
        value: Or(o, t.dataKey),
        dataKey: t.dataKey,
        color: l,
        // @ts-expect-error Legend payload.payload says it wants objects but our data can be unknown
        payload: n,
        type: t.legendType
      };
    });
}), nI = S([i5, y1, g1, Me], (e, t, r, n) => {
  if (!(t == null || e == null))
    return vk({
      offset: n,
      pieSettings: t,
      displayedData: e,
      cells: r
    });
}), a5 = { exports: {} }, ue = {};
/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var b1 = Symbol.for("react.transitional.element"), x1 = Symbol.for("react.portal"), kl = Symbol.for("react.fragment"), Cl = Symbol.for("react.strict_mode"), jl = Symbol.for("react.profiler"), _l = Symbol.for("react.consumer"), Ml = Symbol.for("react.context"), Tl = Symbol.for("react.forward_ref"), Dl = Symbol.for("react.suspense"), $l = Symbol.for("react.suspense_list"), Nl = Symbol.for("react.memo"), Rl = Symbol.for("react.lazy"), o5 = Symbol.for("react.view_transition"), iI = Symbol.for("react.client.reference");
function xt(e) {
  if (typeof e == "object" && e !== null) {
    var t = e.$$typeof;
    switch (t) {
      case b1:
        switch (e = e.type, e) {
          case kl:
          case jl:
          case Cl:
          case Dl:
          case $l:
          case o5:
            return e;
          default:
            switch (e = e && e.$$typeof, e) {
              case Ml:
              case Tl:
              case Rl:
              case Nl:
                return e;
              case _l:
                return e;
              default:
                return t;
            }
        }
      case x1:
        return t;
    }
  }
}
ue.ContextConsumer = _l;
ue.ContextProvider = Ml;
ue.Element = b1;
ue.ForwardRef = Tl;
ue.Fragment = kl;
ue.Lazy = Rl;
ue.Memo = Nl;
ue.Portal = x1;
ue.Profiler = jl;
ue.StrictMode = Cl;
ue.Suspense = Dl;
ue.SuspenseList = $l;
ue.isContextConsumer = function(e) {
  return xt(e) === _l;
};
ue.isContextProvider = function(e) {
  return xt(e) === Ml;
};
ue.isElement = function(e) {
  return typeof e == "object" && e !== null && e.$$typeof === b1;
};
ue.isForwardRef = function(e) {
  return xt(e) === Tl;
};
ue.isFragment = function(e) {
  return xt(e) === kl;
};
ue.isLazy = function(e) {
  return xt(e) === Rl;
};
ue.isMemo = function(e) {
  return xt(e) === Nl;
};
ue.isPortal = function(e) {
  return xt(e) === x1;
};
ue.isProfiler = function(e) {
  return xt(e) === jl;
};
ue.isStrictMode = function(e) {
  return xt(e) === Cl;
};
ue.isSuspense = function(e) {
  return xt(e) === Dl;
};
ue.isSuspenseList = function(e) {
  return xt(e) === $l;
};
ue.isValidElementType = function(e) {
  return typeof e == "string" || typeof e == "function" || e === kl || e === jl || e === Cl || e === Dl || e === $l || e === o5 || typeof e == "object" && e !== null && (e.$$typeof === Rl || e.$$typeof === Nl || e.$$typeof === Ml || e.$$typeof === _l || e.$$typeof === Tl || e.$$typeof === iI || e.getModuleId !== void 0);
};
ue.typeOf = xt;
a5.exports = ue;
var aI = a5.exports, o0 = (e) => typeof e == "string" ? e : e ? e.displayName || e.name || "Component" : "", l0 = null, mu = null, l5 = (e) => {
  if (e === l0 && Array.isArray(mu))
    return mu;
  var t = [];
  return h.Children.forEach(e, (r) => {
    ve(r) || (aI.isFragment(r) ? t = t.concat(l5(r.props.children)) : t.push(r));
  }), mu = t, l0 = e, t;
};
function w1(e, t) {
  var r = [], n = [];
  return Array.isArray(t) ? n = t.map((i) => o0(i)) : n = [o0(t)], l5(e).forEach((i) => {
    var a = Wt(i, "type.displayName") || Wt(i, "type.name");
    a && n.indexOf(a) !== -1 && r.push(i);
  }), r;
}
var A1 = (e) => e && typeof e == "object" && "clipDot" in e ? !!e.clipDot : !0;
function u0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function s0(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? u0(Object(r), !0).forEach(function(n) {
      oI(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : u0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function oI(e, t, r) {
  return (t = lI(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function lI(e) {
  var t = uI(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function uI(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function u5(e, t) {
  return s0(s0({}, t), e);
}
function sI(e) {
  return /* @__PURE__ */ h.isValidElement(e) ? e.props : e;
}
function cI(e, t) {
  return /* @__PURE__ */ h.cloneElement(e, u5(sI(e), t));
}
function fI(e) {
  if ("index" in e) {
    var t = e.index;
    return typeof t == "number" || typeof t == "string" ? t : void 0;
  }
}
function dI(e) {
  return "isActive" in e && e.isActive === !0;
}
function Ll(e) {
  var t = e.option, r = e.DefaultShape, n = e.shapeProps, i = e.activeClassName, a = i === void 0 ? "recharts-active-shape" : i, o = e.inActiveClassName, l = o === void 0 ? "recharts-shape" : o, u = fI(n), s;
  return /* @__PURE__ */ h.isValidElement(t) ? s = cI(t, n) : t === r ? s = /* @__PURE__ */ h.createElement(r, n) : typeof t == "function" ? s = t(n, u) : typeof t == "object" ? s = /* @__PURE__ */ h.createElement(r, u5(t, n)) : s = /* @__PURE__ */ h.createElement(r, n), dI(n) ? /* @__PURE__ */ h.createElement(be, {
    className: a
  }, s) : /* @__PURE__ */ h.createElement(be, {
    className: l
  }, s);
}
var P1 = (e, t, r) => {
  var n = le();
  return (i, a) => (o) => {
    e == null || e(i, a, o), n(c4({
      activeIndex: String(a),
      activeDataKey: t,
      activeCoordinate: i.tooltipPosition,
      activeGraphicalItemId: r
    }));
  };
}, O1 = (e) => {
  var t = le();
  return (r, n) => (i) => {
    e == null || e(r, n, i), t(AP());
  };
}, S1 = (e, t, r) => {
  var n = le();
  return (i, a) => (o) => {
    e == null || e(i, a, o), n(PP({
      activeIndex: String(a),
      activeDataKey: t,
      activeCoordinate: i.tooltipPosition,
      activeGraphicalItemId: r
    }));
  };
};
function zl(e) {
  var t = e.tooltipEntrySettings, r = le(), n = Le(), i = h.useRef(null);
  return h.useLayoutEffect(() => {
    n || (i.current === null ? r(gP(t)) : i.current !== t && r(bP({
      prev: i.current,
      next: t
    })), i.current = t);
  }, [t, r, n]), h.useLayoutEffect(() => () => {
    i.current && (r(xP(i.current)), i.current = null);
  }, [r]), null;
}
function E1(e) {
  var t = e.legendPayload, r = le(), n = Le(), i = h.useRef(null);
  return h.useLayoutEffect(() => {
    n || (i.current === null ? r(uh(t)) : i.current !== t && r(sh({
      prev: i.current,
      next: t
    })), i.current = t);
  }, [r, n, t]), h.useLayoutEffect(() => () => {
    i.current && (r(ch(i.current)), i.current = null);
  }, [r]), null;
}
function vI(e) {
  var t = e.legendPayload, r = le(), n = B(X), i = h.useRef(null);
  return h.useLayoutEffect(() => {
    n !== "centric" && n !== "radial" || (i.current === null ? r(uh(t)) : i.current !== t && r(sh({
      prev: i.current,
      next: t
    })), i.current = t);
  }, [r, n, t]), h.useLayoutEffect(() => () => {
    i.current && (r(ch(i.current)), i.current = null);
  }, [r]), null;
}
function hI(e, t) {
  return gI(e) || yI(e, t) || mI(e, t) || pI();
}
function pI() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function mI(e, t) {
  if (e) {
    if (typeof e == "string") return c0(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? c0(e, t) : void 0;
  }
}
function c0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function yI(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function gI(e) {
  if (Array.isArray(e)) return e;
}
var Bl = "index", I1 = "append";
function k1(e, t) {
  var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [], n = [];
  for (var i of r)
    n.push({
      status: "removed",
      prev: i
    });
  for (var a = 0; a < t.length; a++) {
    var o = e[a], l = t[a];
    o != null ? n.push({
      status: "matched",
      prev: o,
      next: l
    }) : n.push({
      status: "added",
      next: l
    });
  }
  return n;
}
function bI(e, t) {
  var r = e.length / t.length, n = t.map((i, a) => e[Math.floor(a * r)]);
  return k1(n, t);
}
function xI(e, t) {
  var r = t.map((n, i) => e[i]);
  return k1(r, t);
}
function wI(e, t) {
  for (var r = /* @__PURE__ */ new Map(), n = 0; n < e.length; n++) {
    var i = e[n];
    if (i != null) {
      var a = t(i, n);
      a != null && !r.has(a) && r.set(a, i);
    }
  }
  return r;
}
function AI(e, t, r) {
  var n = wI(e, r), i = /* @__PURE__ */ new Set(), a = t.map((f, d) => {
    var v = r(f, d);
    if (v != null) {
      var p = n.get(v);
      if (p !== void 0)
        return i.add(v), p;
    }
  }), o = [];
  for (var l of n) {
    var u = hI(l, 2), s = u[0], c = u[1];
    i.has(s) || o.push(c);
  }
  return k1(a, t, o);
}
function ss(e, t, r) {
  return t == null ? null : e == null ? t.map((n) => ({
    status: "added",
    next: n
  })) : r === Bl ? bI(e, t) : r === I1 ? xI(e, t) : AI(e, t, r);
}
function s5(e, t) {
  var r = h.useRef(e), n = h.useRef(t.current), i = h.useRef(!0);
  r.current !== e && (r.current = e, n.current = t.current, i.current = !1);
  var a = h.useCallback(function(o, l) {
    var u = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
    if (l === 0) {
      i.current = !0;
      return;
    }
    l === 1 && (n.current = o), l > 0 && i.current && u && (t.current = o);
  }, [t]);
  return {
    startValue: n.current,
    syncStepValue: a
  };
}
function PI(e, t) {
  return II(e) || EI(e, t) || SI(e, t) || OI();
}
function OI() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function SI(e, t) {
  if (e) {
    if (typeof e == "string") return f0(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? f0(e, t) : void 0;
  }
}
function f0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function EI(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function II(e) {
  if (Array.isArray(e)) return e;
}
function Wl(e, t) {
  var r = h.useState(!1), n = PI(r, 2), i = n[0], a = n[1], o = h.useCallback(() => {
    typeof e == "function" && e(), a(!0);
  }, [e]), l = h.useCallback(() => {
    typeof t == "function" && t(), a(!1);
  }, [t]);
  return {
    isAnimating: i,
    handleAnimationStart: o,
    handleAnimationEnd: l
  };
}
function Fl(e) {
  var t, r = e.animationInput, n = e.animationIdPrefix, i = e.items, a = e.previousItemsRef, o = e.isAnimationActive, l = e.animationBegin, u = e.animationDuration, s = e.animationEasing, c = e.onAnimationStart, f = e.onAnimationEnd, d = e.animationInterpolateFn, v = e.animationMatchBy, p = e.shouldUpdatePreviousRef, y = e.children, m = e.layout, g = yh(r, n), x = s5(g, a), A = (t = x.startValue) !== null && t !== void 0 ? t : null, b = ss(A, i, v ?? Bl);
  return /* @__PURE__ */ h.createElement(mh, {
    animationId: g,
    begin: l,
    duration: u,
    isActive: o,
    easing: s,
    onAnimationEnd: f,
    onAnimationStart: c,
    key: g
  }, (P) => {
    var w = A == null, O = i == null ? i : d(b, P, m), E = p ? p(P) : P > 0;
    return x.syncStepValue(O, P, E), O == null ? null : y(O, P, w);
  });
}
var yu;
function kI(e, t) {
  return MI(e) || _I(e, t) || jI(e, t) || CI();
}
function CI() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function jI(e, t) {
  if (e) {
    if (typeof e == "string") return d0(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? d0(e, t) : void 0;
  }
}
function d0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function _I(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function MI(e) {
  if (Array.isArray(e)) return e;
}
var TI = () => {
  var e = h.useState(() => wi("uid-")), t = kI(e, 1), r = t[0];
  return r;
}, c5 = (yu = Dm.useId) !== null && yu !== void 0 ? yu : TI;
function DI(e, t) {
  var r = c5();
  return t || (e ? "".concat(e, "-").concat(r) : r);
}
var $I = /* @__PURE__ */ h.createContext(void 0), Kl = (e) => {
  var t = e.id, r = e.type, n = e.children, i = DI("recharts-".concat(r), t);
  return /* @__PURE__ */ h.createElement($I.Provider, {
    value: i
  }, n(i));
}, NI = {
  cartesianItems: [],
  polarItems: []
}, f5 = qe({
  name: "graphicalItems",
  initialState: NI,
  reducers: {
    addCartesianGraphicalItem: {
      reducer(e, t) {
        e.cartesianItems.push(te(t.payload));
      },
      prepare: fe()
    },
    replaceCartesianGraphicalItem: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, i = r.next, a = ft(e).cartesianItems.indexOf(te(n));
        a > -1 && (e.cartesianItems[a] = te(i));
      },
      prepare: fe()
    },
    removeCartesianGraphicalItem: {
      reducer(e, t) {
        var r = ft(e).cartesianItems.indexOf(te(t.payload));
        r > -1 && e.cartesianItems.splice(r, 1);
      },
      prepare: fe()
    },
    addPolarGraphicalItem: {
      reducer(e, t) {
        e.polarItems.push(te(t.payload));
      },
      prepare: fe()
    },
    removePolarGraphicalItem: {
      reducer(e, t) {
        var r = ft(e).polarItems.indexOf(te(t.payload));
        r > -1 && e.polarItems.splice(r, 1);
      },
      prepare: fe()
    },
    replacePolarGraphicalItem: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, i = r.next, a = ft(e).polarItems.indexOf(te(n));
        a > -1 && (e.polarItems[a] = te(i));
      },
      prepare: fe()
    }
  }
}), Kn = f5.actions, RI = Kn.addCartesianGraphicalItem, LI = Kn.replaceCartesianGraphicalItem, zI = Kn.removeCartesianGraphicalItem, BI = Kn.addPolarGraphicalItem, WI = Kn.removePolarGraphicalItem, FI = Kn.replacePolarGraphicalItem, KI = f5.reducer, UI = (e) => {
  var t = le(), r = h.useRef(null);
  return h.useLayoutEffect(() => {
    r.current === null ? t(RI(e)) : r.current !== e && t(LI({
      prev: r.current,
      next: e
    })), r.current = e;
  }, [t, e]), h.useLayoutEffect(() => () => {
    r.current && (t(zI(r.current)), r.current = null);
  }, [t]), null;
}, C1 = /* @__PURE__ */ h.memo(UI), HI = (e) => {
  var t = le(), r = h.useRef(null);
  return h.useLayoutEffect(() => {
    r.current === null ? t(BI(e)) : r.current !== e && t(FI({
      prev: r.current,
      next: e
    })), r.current = e;
  }, [t, e]), h.useLayoutEffect(() => () => {
    r.current && (t(WI(r.current)), r.current = null);
  }, [t]), null;
}, GI = /* @__PURE__ */ h.memo(HI), VI = ["key"], YI = ["onMouseEnter", "onClick", "onMouseLeave"], qI = ["id"], XI = ["id"];
function Jr() {
  return Jr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Jr.apply(null, arguments);
}
function Ul(e, t) {
  if (e == null) return {};
  var r, n, i = ZI(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function ZI(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function v0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function he(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? v0(Object(r), !0).forEach(function(n) {
      QI(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : v0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function QI(e, t, r) {
  return (t = JI(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function JI(e) {
  var t = ek(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function ek(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var d5 = Ah;
function tk(e) {
  var t = h.useMemo(() => w1(e.children, ia), [e.children]), r = B((n) => rI(n, e.id, t));
  return r == null ? null : /* @__PURE__ */ h.createElement(vI, {
    legendPayload: r
  });
}
function rk(e) {
  if (!(e == null || typeof e == "boolean" || typeof e == "function")) {
    if (/* @__PURE__ */ h.isValidElement(e)) {
      var t, r = (t = e.props) === null || t === void 0 ? void 0 : t.fill;
      return typeof r == "string" ? r : void 0;
    }
    var n = e.fill;
    return typeof n == "string" ? n : void 0;
  }
}
var nk = /* @__PURE__ */ h.memo((e) => {
  var t = e.dataKey, r = e.nameKey, n = e.sectors, i = e.stroke, a = e.strokeWidth, o = e.fill, l = e.name, u = e.hide, s = e.tooltipType, c = e.formatter, f = e.id, d = e.activeShape, v = rk(d), p = n.map((m) => {
    var g = m.tooltipPayload;
    return v == null || g == null ? g : g.map((x) => he(he({}, x), {}, {
      color: v,
      fill: v
    }));
  }), y = {
    dataDefinedOnItem: p,
    getPosition: (m) => {
      var g;
      return (g = n[Number(m)]) === null || g === void 0 ? void 0 : g.tooltipPosition;
    },
    settings: {
      stroke: i,
      strokeWidth: a,
      fill: o,
      dataKey: t,
      nameKey: r,
      name: Or(l, t),
      hide: u,
      type: s,
      color: o,
      unit: "",
      // why doesn't Pie support unit?
      formatter: c,
      graphicalItemId: f
    }
  };
  return /* @__PURE__ */ h.createElement(zl, {
    tooltipEntrySettings: y
  });
}), ik = (e, t) => e > t ? "start" : e < t ? "end" : "middle", ak = (e, t, r) => Ve(typeof t == "function" ? t(e) : t, r, r * 0.8), ok = (e, t, r) => {
  var n = t.top, i = t.left, a = t.width, o = t.height, l = bh(a, o), u = i + Ve(e.cx, a, a / 2), s = n + Ve(e.cy, o, o / 2), c = Ve(e.innerRadius, l, 0), f = ak(r, e.outerRadius, l), d = e.maxRadius || Math.sqrt(a * a + o * o) / 2;
  return {
    cx: u,
    cy: s,
    innerRadius: c,
    outerRadius: f,
    maxRadius: d
  };
}, lk = (e, t) => {
  var r = Ne(t - e), n = Math.min(Math.abs(t - e), 360);
  return r * n;
}, uk = (e, t) => {
  if (/* @__PURE__ */ h.isValidElement(e))
    return /* @__PURE__ */ h.cloneElement(e, t);
  if (typeof e == "function")
    return e(t);
  var r = ne("recharts-pie-label-line", typeof e != "boolean" ? e.className : "");
  t.key;
  var n = Ul(t, VI);
  return /* @__PURE__ */ h.createElement(xn, Jr({}, n, {
    type: "linear",
    className: r
  }));
}, sk = (e, t, r) => {
  if (/* @__PURE__ */ h.isValidElement(e))
    return /* @__PURE__ */ h.cloneElement(e, t);
  var n = r;
  if (typeof e == "function" && (n = e(t), /* @__PURE__ */ h.isValidElement(n)))
    return n;
  var i = ne("recharts-pie-label-text", n5(e));
  return /* @__PURE__ */ h.createElement(Al, Jr({}, t, {
    alignmentBaseline: "middle",
    className: i
  }), n);
};
function ck(e) {
  var t = e.sectors, r = e.props, n = e.showLabels, i = r.label, a = r.labelLine, o = r.dataKey;
  if (!n || !i || !t)
    return null;
  var l = Qe(r), u = Gr(i), s = Gr(a), c = typeof i == "object" && "offsetRadius" in i && typeof i.offsetRadius == "number" && i.offsetRadius || 20, f = t.map((d, v) => {
    var p = (d.startAngle + d.endAngle) / 2, y = Ie(d.cx, d.cy, d.outerRadius + c, p), m = he(he(he(he({}, l), d), {}, {
      // @ts-expect-error customLabelProps is contributing unknown props
      stroke: "none"
    }, u), {}, {
      index: v,
      textAnchor: ik(y.x, d.cx)
    }, y), g = he(he(he(he({}, l), d), {}, {
      // @ts-expect-error customLabelLineProps is contributing unknown props
      fill: "none",
      // @ts-expect-error customLabelLineProps is contributing unknown props
      stroke: d.fill
    }, s), {}, {
      index: v,
      points: [Ie(d.cx, d.cy, d.outerRadius, p), y],
      key: "line"
    });
    return /* @__PURE__ */ h.createElement(Je, {
      zIndex: Oe.label,
      key: "label-".concat(d.startAngle, "-").concat(d.endAngle, "-").concat(d.midAngle, "-").concat(v)
    }, /* @__PURE__ */ h.createElement(be, null, a && uk(a, g), sk(i, m, J(d, o))));
  });
  return /* @__PURE__ */ h.createElement(be, {
    className: "recharts-pie-labels"
  }, f);
}
function fk(e) {
  var t = e.sectors, r = e.props, n = e.showLabels, i = r.label;
  return typeof i == "object" && i != null && "position" in i ? /* @__PURE__ */ h.createElement(Ol, {
    label: i
  }) : /* @__PURE__ */ h.createElement(ck, {
    sectors: t,
    props: r,
    showLabels: n
  });
}
function dk(e) {
  var t = e.sectors, r = e.activeShape, n = e.inactiveShape, i = e.allOtherPieProps, a = e.shape, o = e.id, l = e.animationElapsedTime, u = e.isAnimating, s = e.isEntrance, c = B(wr), f = B(s1), d = B(E4), v = i.onMouseEnter, p = i.onClick, y = i.onMouseLeave, m = Ul(i, YI), g = P1(v, i.dataKey, o), x = O1(y), A = S1(p, i.dataKey, o);
  return t == null || t.length === 0 ? null : /* @__PURE__ */ h.createElement(h.Fragment, null, t.map((b, P) => {
    if ((b == null ? void 0 : b.startAngle) === 0 && (b == null ? void 0 : b.endAngle) === 0 && t.length !== 1) return null;
    var w = d == null || d === o, O = String(P) === c && (f == null || i.dataKey === f) && w, E = c ? n : null, I = r && O ? r : E, _ = he(he({}, b), {}, {
      stroke: b.stroke,
      tabIndex: -1,
      index: P,
      isActive: O,
      animationElapsedTime: l,
      isAnimating: u,
      isEntrance: s,
      [Jv]: P,
      [eh]: o
    });
    return /* @__PURE__ */ h.createElement(be, Jr({
      key: "sector-".concat(b == null ? void 0 : b.startAngle, "-").concat(b == null ? void 0 : b.endAngle, "-").concat(b.midAngle, "-").concat(P),
      tabIndex: -1,
      className: "recharts-pie-sector"
    }, Wo(m, b, P), {
      onMouseEnter: g(b, P),
      onMouseLeave: x(b, P),
      onClick: A(b, P)
    }), /* @__PURE__ */ h.createElement(Ll, {
      option: I ?? a,
      DefaultShape: d5,
      shapeProps: _
    }));
  }));
}
function vk(e) {
  var t, r = e.pieSettings, n = e.displayedData, i = e.cells, a = e.offset, o = r.cornerRadius, l = r.startAngle, u = r.endAngle, s = r.dataKey, c = r.nameKey, f = r.tooltipType, d = Math.abs(r.minAngle), v = lk(l, u), p = Math.abs(v), y = n.length <= 1 ? 0 : (t = r.paddingAngle) !== null && t !== void 0 ? t : 0, m = n.filter((E) => J(E, s, 0) !== 0).length, g = (p >= 360 ? m : m - 1) * y, x = n.reduce((E, I) => {
    var _ = J(I, s, 0);
    return E + (R(_) ? _ : 0);
  }, 0), A = d > 0 && x > 0 && n.some((E) => {
    var I = J(E, s, 0), _ = (R(I) ? I : 0) / x;
    return I !== 0 && _ * p < d;
  }), b = A ? d : 0, P = p - m * b - g, w;
  if (x > 0) {
    var O;
    w = n.map((E, I) => {
      var _ = J(E, s, 0), k = J(E, c, I), C = ok(r, a, E), $ = (R(_) ? _ : 0) / x, M, j = he(he({}, E), i && i[I] && i[I].props), D = j != null && "fill" in j && typeof j.fill == "string" ? j.fill : r.fill;
      I ? M = O.endAngle + Ne(v) * y * (_ !== 0 ? 1 : 0) : M = l;
      var z = M + Ne(v) * ((_ !== 0 ? b : 0) + $ * P), L = (M + z) / 2, K = (C.innerRadius + C.outerRadius) / 2, U = [{
        name: k,
        value: _,
        payload: j,
        dataKey: s,
        type: f,
        color: D,
        fill: D,
        graphicalItemId: r.id
      }], ee = Ie(C.cx, C.cy, K, L);
      return O = he(he(he(he({}, r.presentationProps), {}, {
        percent: $,
        cornerRadius: typeof o == "string" ? parseFloat(o) : o,
        name: k,
        tooltipPayload: U,
        midAngle: L,
        middleRadius: K,
        tooltipPosition: ee
      }, j), C), {}, {
        value: _,
        dataKey: s,
        startAngle: M,
        endAngle: z,
        payload: j,
        paddingAngle: _ !== 0 ? Ne(v) * y : 0
      }), O;
    });
  }
  return w;
}
function hk(e) {
  var t = e.showLabels, r = e.sectors, n = e.children, i = h.useMemo(() => !t || !r ? [] : r.map((a) => ({
    value: a.value,
    payload: a.payload,
    clockWise: !1,
    parentViewBox: void 0,
    viewBox: {
      cx: a.cx,
      cy: a.cy,
      innerRadius: a.innerRadius,
      outerRadius: a.outerRadius,
      startAngle: a.startAngle,
      endAngle: a.endAngle,
      clockWise: !1
    },
    fill: a.fill
  })), [r, t]);
  return /* @__PURE__ */ h.createElement(zE, {
    value: t ? i : void 0
  }, n);
}
var pk = (e, t) => {
  if (e == null) return [];
  var r = [], n = e.find((a) => a.status !== "removed"), i = n ? n.next.startAngle : 0;
  return e.forEach((a, o) => {
    if (a.status !== "removed") {
      var l = o > 0 ? Wt(a.next, "paddingAngle", 0) : 0;
      if (a.status === "matched") {
        var u = se(a.prev.endAngle - a.prev.startAngle, a.next.endAngle - a.next.startAngle, t), s = he(he({}, a.next), {}, {
          startAngle: i + l,
          endAngle: i + u + l
        });
        r.push(s), i = s.endAngle;
      } else {
        var c = se(0, a.next.endAngle - a.next.startAngle, t), f = he(he({}, a.next), {}, {
          startAngle: i + l,
          endAngle: i + c + l
        });
        r.push(f), i = f.endAngle;
      }
    }
  }), r;
};
function mk(e) {
  var t, r, n, i, a = e.props, o = e.previousSectorsRef, l = e.id, u = a.sectors, s = a.activeShape, c = a.inactiveShape, f = a.animationInterpolateFn, d = Wl(a.onAnimationStart, a.onAnimationEnd), v = d.isAnimating, p = d.handleAnimationStart, y = d.handleAnimationEnd, m = K7();
  if (m == null) return null;
  var g = u[0];
  return /* @__PURE__ */ h.createElement(hk, {
    showLabels: !v,
    sectors: u
  }, /* @__PURE__ */ h.createElement(Fl, {
    animationInput: a,
    animationIdPrefix: "recharts-pie-",
    items: u,
    previousItemsRef: o,
    isAnimationActive: a.isAnimationActive,
    animationBegin: a.animationBegin,
    animationDuration: a.animationDuration,
    animationEasing: a.animationEasing,
    onAnimationStart: p,
    onAnimationEnd: y,
    animationInterpolateFn: f,
    animationMatchBy: a.animationMatchBy,
    layout: m
  }, (x, A, b) => /* @__PURE__ */ h.createElement(be, null, /* @__PURE__ */ h.createElement(dk, {
    sectors: x,
    activeShape: s,
    inactiveShape: c,
    allOtherPieProps: a,
    shape: a.shape,
    id: l,
    animationElapsedTime: A,
    isAnimating: v || A < 1,
    isEntrance: b
  }))), /* @__PURE__ */ h.createElement(fk, {
    showLabels: !v,
    sectors: u,
    props: a
  }), /* @__PURE__ */ h.createElement(SE, {
    cx: (t = g == null ? void 0 : g.cx) !== null && t !== void 0 ? t : 0,
    cy: (r = g == null ? void 0 : g.cy) !== null && r !== void 0 ? r : 0,
    innerRadius: (n = g == null ? void 0 : g.innerRadius) !== null && n !== void 0 ? n : 0,
    outerRadius: (i = g == null ? void 0 : g.outerRadius) !== null && i !== void 0 ? i : 0,
    startAngle: a.startAngle,
    endAngle: a.endAngle,
    clockWise: !1
  }, a.children));
}
var yk = {
  animationBegin: 400,
  animationDuration: 1500,
  animationEasing: "ease",
  animationInterpolateFn: pk,
  animationMatchBy: I1,
  cx: "50%",
  cy: "50%",
  dataKey: "value",
  endAngle: 360,
  fill: "#808080",
  hide: !1,
  innerRadius: 0,
  isAnimationActive: "auto",
  label: !1,
  labelLine: !0,
  legendType: "rect",
  minAngle: 0,
  nameKey: "name",
  outerRadius: "80%",
  paddingAngle: 0,
  rootTabIndex: 0,
  shape: d5,
  startAngle: 0,
  stroke: "#fff",
  zIndex: Oe.area
};
function gk(e) {
  var t = e.id, r = Ul(e, qI), n = e.hide, i = e.className, a = e.rootTabIndex, o = h.useMemo(() => w1(e.children, ia), [e.children]), l = B((c) => nI(c, t, o)), u = h.useRef(null), s = ne("recharts-pie", i);
  return n || l == null ? (u.current = null, /* @__PURE__ */ h.createElement(be, {
    tabIndex: a,
    className: s
  })) : /* @__PURE__ */ h.createElement(Je, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ h.createElement(nk, {
    dataKey: e.dataKey,
    nameKey: e.nameKey,
    sectors: l,
    stroke: e.stroke,
    strokeWidth: e.strokeWidth,
    fill: e.fill,
    name: e.name,
    hide: e.hide,
    tooltipType: e.tooltipType,
    formatter: e.formatter,
    id: t,
    activeShape: e.activeShape
  }), /* @__PURE__ */ h.createElement(be, {
    tabIndex: a,
    className: s
  }, /* @__PURE__ */ h.createElement(mk, {
    props: he(he({}, r), {}, {
      sectors: l
    }),
    previousSectorsRef: u,
    id: t
  })));
}
function bk(e) {
  var t = Re(e, yk), r = t.id, n = Ul(t, XI), i = Qe(n);
  return /* @__PURE__ */ h.createElement(Kl, {
    id: r,
    type: "pie"
  }, (a) => /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(GI, {
    type: "pie",
    id: a,
    data: n.data,
    dataKey: n.dataKey,
    hide: n.hide,
    angleAxisId: 0,
    radiusAxisId: 0,
    name: n.name,
    nameKey: n.nameKey,
    tooltipType: n.tooltipType,
    legendType: n.legendType,
    fill: n.fill,
    cx: n.cx,
    cy: n.cy,
    startAngle: n.startAngle,
    endAngle: n.endAngle,
    paddingAngle: n.paddingAngle,
    minAngle: n.minAngle,
    innerRadius: n.innerRadius,
    outerRadius: n.outerRadius,
    cornerRadius: n.cornerRadius,
    presentationProps: i,
    maxRadius: t.maxRadius
  }), /* @__PURE__ */ h.createElement(tk, Jr({}, n, {
    id: a
  })), /* @__PURE__ */ h.createElement(gk, Jr({}, n, {
    id: a
  }))));
}
var v5 = bk;
v5.displayName = "Pie";
var xk = ["points"];
function h0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function gu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? h0(Object(r), !0).forEach(function(n) {
      wk(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : h0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function wk(e, t, r) {
  return (t = Ak(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Ak(e) {
  var t = Pk(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Pk(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function xo() {
  return xo = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, xo.apply(null, arguments);
}
function Ok(e, t) {
  if (e == null) return {};
  var r, n, i = Sk(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function Sk(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Ek(e) {
  var t = e.option, r = e.dotProps, n = e.className;
  if (/* @__PURE__ */ h.isValidElement(t))
    return /* @__PURE__ */ h.cloneElement(t, r);
  if (typeof t == "function")
    return t(r);
  var i = ne(n, typeof t != "boolean" ? t.className : ""), a = r ?? {};
  a.points;
  var o = Ok(a, xk);
  return /* @__PURE__ */ h.createElement(J4, xo({}, o, {
    className: i
  }));
}
function Ik(e, t) {
  return e == null ? !1 : t ? !0 : e.length === 1;
}
function h5(e) {
  var t = e.points, r = e.dot, n = e.className, i = e.dotClassName, a = e.dataKey, o = e.baseProps, l = e.needClip, u = e.clipPathId, s = e.zIndex, c = s === void 0 ? Oe.scatter : s;
  if (!Ik(t, r))
    return null;
  var f = A1(r), d = zm(r), v = t.map((y, m) => {
    var g, x, A = gu(gu(gu({
      r: 3
    }, o), d), {}, {
      index: m,
      cx: (g = y.x) !== null && g !== void 0 ? g : void 0,
      cy: (x = y.y) !== null && x !== void 0 ? x : void 0,
      dataKey: a,
      value: y.value,
      payload: y.payload,
      points: t
    });
    return /* @__PURE__ */ h.createElement(Ek, {
      key: "dot-".concat(m),
      option: r,
      dotProps: A,
      className: i
    });
  }), p = {};
  return l && u != null && (p.clipPath = "url(#clipPath-".concat(f ? "" : "dots-").concat(u, ")")), /* @__PURE__ */ h.createElement(Je, {
    zIndex: c
  }, /* @__PURE__ */ h.createElement(be, xo({
    className: n
  }, p), v));
}
function p0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function xa(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? p0(Object(r), !0).forEach(function(n) {
      kk(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : p0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function kk(e, t, r) {
  return (t = Ck(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Ck(e) {
  var t = jk(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function jk(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var p5 = 0, _k = {
  xAxis: {},
  yAxis: {},
  zAxis: {}
}, m5 = qe({
  name: "cartesianAxis",
  initialState: _k,
  reducers: {
    addXAxis: {
      reducer(e, t) {
        e.xAxis[t.payload.id] = te(t.payload);
      },
      prepare: fe()
    },
    replaceXAxis: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, i = r.next;
        e.xAxis[n.id] !== void 0 && (n.id !== i.id && delete e.xAxis[n.id], e.xAxis[i.id] = te(i));
      },
      prepare: fe()
    },
    removeXAxis: {
      reducer(e, t) {
        delete e.xAxis[t.payload.id];
      },
      prepare: fe()
    },
    addYAxis: {
      reducer(e, t) {
        e.yAxis[t.payload.id] = te(t.payload);
      },
      prepare: fe()
    },
    replaceYAxis: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, i = r.next;
        e.yAxis[n.id] !== void 0 && (n.id !== i.id && delete e.yAxis[n.id], e.yAxis[i.id] = te(i));
      },
      prepare: fe()
    },
    removeYAxis: {
      reducer(e, t) {
        delete e.yAxis[t.payload.id];
      },
      prepare: fe()
    },
    addZAxis: {
      reducer(e, t) {
        e.zAxis[t.payload.id] = te(t.payload);
      },
      prepare: fe()
    },
    replaceZAxis: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, i = r.next;
        e.zAxis[n.id] !== void 0 && (n.id !== i.id && delete e.zAxis[n.id], e.zAxis[i.id] = te(i));
      },
      prepare: fe()
    },
    removeZAxis: {
      reducer(e, t) {
        delete e.zAxis[t.payload.id];
      },
      prepare: fe()
    },
    updateYAxisWidth(e, t) {
      var r = t.payload, n = r.id, i = r.width, a = e.yAxis[n];
      if (a) {
        var o, l = a.widthHistory || [];
        if (l.length === 3 && l[0] === l[2] && i === l[1] && i !== a.width && Math.abs(i - ((o = l[0]) !== null && o !== void 0 ? o : 0)) <= 1)
          return;
        var u = [...l, i].slice(-3);
        e.yAxis[n] = xa(xa({}, a), {}, {
          width: i,
          widthHistory: u
        });
      }
    },
    updateXAxisHeight(e, t) {
      var r = t.payload, n = r.id, i = r.height, a = e.xAxis[n];
      if (a) {
        var o, l = a.heightHistory || [];
        if (l.length === 3 && l[0] === l[2] && i === l[1] && i !== a.height && Math.abs(i - ((o = l[0]) !== null && o !== void 0 ? o : 0)) <= 1)
          return;
        var u = [...l, i].slice(-3);
        e.xAxis[n] = xa(xa({}, a), {}, {
          height: i,
          heightHistory: u
        });
      }
    }
  }
}), jt = m5.actions, Mk = jt.addXAxis, Tk = jt.replaceXAxis, Dk = jt.removeXAxis, $k = jt.addYAxis, Nk = jt.replaceYAxis, Rk = jt.removeYAxis;
jt.addZAxis;
jt.replaceZAxis;
jt.removeZAxis;
var Lk = jt.updateYAxisWidth, zk = jt.updateXAxisHeight, Bk = m5.reducer, Wk = S([Me], (e) => ({
  top: e.top,
  bottom: e.bottom,
  left: e.left,
  right: e.right
})), Fk = S([Wk, ur, sr], (e, t, r) => {
  if (!(!e || t == null || r == null))
    return {
      x: e.left,
      y: e.top,
      width: Math.max(0, t - e.left - e.right),
      height: Math.max(0, r - e.top - e.bottom)
    };
}), Hl = () => B(Fk), Kk = () => B(yO);
function m0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function bu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? m0(Object(r), !0).forEach(function(n) {
      Uk(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : m0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Uk(e, t, r) {
  return (t = Hk(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Hk(e) {
  var t = Gk(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Gk(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Vk = (e) => {
  var t = e.point, r = e.childIndex, n = e.mainColor, i = e.activeDot, a = e.dataKey, o = e.clipPath;
  if (i === !1 || t.x == null || t.y == null)
    return null;
  var l = {
    index: r,
    dataKey: a,
    cx: t.x,
    cy: t.y,
    r: 4,
    fill: n ?? "none",
    strokeWidth: 2,
    stroke: "#fff",
    payload: t.payload,
    value: t.value
  }, u = bu(bu(bu({}, l), Gr(i)), Ws(i)), s;
  return /* @__PURE__ */ h.isValidElement(i) ? s = /* @__PURE__ */ h.cloneElement(i, u) : typeof i == "function" ? s = i(u) : s = /* @__PURE__ */ h.createElement(J4, u), /* @__PURE__ */ h.createElement(be, {
    className: "recharts-active-dot",
    clipPath: o
  }, s);
};
function cs(e) {
  var t = e.points, r = e.mainColor, n = e.activeDot, i = e.itemDataKey, a = e.clipPath, o = e.zIndex, l = o === void 0 ? Oe.activeDot : o, u = B(wr), s = Kk();
  if (t == null || s == null)
    return null;
  var c = t.find((f) => s.includes(f.payload));
  return ve(c) ? null : /* @__PURE__ */ h.createElement(Je, {
    zIndex: l
  }, /* @__PURE__ */ h.createElement(Vk, {
    point: c,
    childIndex: Number(u),
    mainColor: r,
    dataKey: i,
    activeDot: n,
    clipPath: a
  }));
}
function Yk(e, t) {
  return Qk(e) || Zk(e, t) || Xk(e, t) || qk();
}
function qk() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Xk(e, t) {
  if (e) {
    if (typeof e == "string") return y0(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? y0(e, t) : void 0;
  }
}
function y0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Zk(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function Qk(e) {
  if (Array.isArray(e)) return e;
}
var g0 = (e, t, r) => {
  var n = r ?? e;
  if (!ve(n))
    return Ve(n, t, 0);
}, Jk = (e, t, r) => {
  var n = {}, i = e.filter(sl), a = e.filter((s) => s.stackId == null), o = i.reduce((s, c) => {
    var f = s[c.stackId];
    return f == null && (f = []), f.push(c), s[c.stackId] = f, s;
  }, n), l = Object.entries(o).map((s) => {
    var c, f = Yk(s, 2), d = f[0], v = f[1], p = v.map((m) => m.dataKey), y = g0(t, r, (c = v[0]) === null || c === void 0 ? void 0 : c.barSize);
    return {
      stackId: d,
      dataKeys: p,
      barSize: y
    };
  }), u = a.map((s) => {
    var c = [s.dataKey].filter((d) => d != null), f = g0(t, r, s.barSize);
    return {
      stackId: void 0,
      dataKeys: c,
      barSize: f
    };
  });
  return [...l, ...u];
};
function b0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function wa(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? b0(Object(r), !0).forEach(function(n) {
      eC(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : b0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function eC(e, t, r) {
  return (t = tC(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function tC(e) {
  var t = rC(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function rC(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function nC(e, t, r, n, i) {
  var a, o = n.length;
  if (!(o < 1)) {
    var l = Ve(e, r, 0, !0), u, s = [];
    if (Y((a = n[0]) === null || a === void 0 ? void 0 : a.barSize)) {
      var c = !1, f = r / o, d = n.reduce((x, A) => x + (A.barSize || 0), 0);
      d += (o - 1) * l, d >= r && (d -= (o - 1) * l, l = 0), d >= r && f > 0 && (c = !0, f *= 0.9, d = o * f);
      var v = Math.round((r - d) / 2), p = {
        offset: v - l,
        size: 0
      };
      u = n.reduce((x, A) => {
        var b, P = {
          stackId: A.stackId,
          dataKeys: A.dataKeys,
          position: {
            offset: p.offset + p.size + l,
            size: c ? f : (b = A.barSize) !== null && b !== void 0 ? b : 0
          }
        }, w = [...x, P];
        return p = P.position, w;
      }, s);
    } else {
      var y = Ve(t, r, 0, !0);
      r - 2 * y - (o - 1) * l <= 0 && (l = 0);
      var m = (r - 2 * y - (o - 1) * l) / o;
      m > 1 && (m = Math.round(m));
      var g = Y(i) ? Math.min(m, i) : m;
      u = n.reduce((x, A, b) => [...x, {
        stackId: A.stackId,
        dataKeys: A.dataKeys,
        position: {
          offset: y + o * (m - g) / 2 + (g + l) * b,
          size: g
        }
      }], s);
    }
    return u;
  }
}
var iC = (e, t, r, n, i, a, o) => {
  var l = ve(o) ? t : o, u = nC(r, n, i !== a ? i : a, e, l);
  return i !== a && u != null && (u = u.map((s) => wa(wa({}, s), {}, {
    position: wa(wa({}, s.position), {}, {
      offset: s.position.offset - i / 2
    })
  }))), u;
}, aC = (e, t) => {
  var r = ul(t);
  if (!(!e || r == null || t == null)) {
    var n = t.stackId;
    if (n != null) {
      var i = e[n];
      if (i) {
        var a = i.stackedData;
        if (a)
          return a.find((o) => o.key === r);
      }
    }
  }
}, oC = (e, t) => {
  if (!(e == null || t == null)) {
    var r = e.find((n) => n.stackId === t.stackId && t.dataKey != null && n.dataKeys.includes(t.dataKey));
    if (r != null)
      return r.position;
  }
};
function lC(e, t) {
  return e && typeof e == "object" && "zIndex" in e && typeof e.zIndex == "number" && Y(e.zIndex) ? e.zIndex : t;
}
var y5 = (e) => {
  var t = e.chartData, r = le(), n = Le();
  return h.useEffect(() => n ? () => {
  } : (r($d(t)), () => {
    r($d(void 0));
  }), [t, r, n]), null;
}, x0 = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  padding: {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  }
}, g5 = qe({
  name: "brush",
  initialState: x0,
  reducers: {
    setBrushSettings(e, t) {
      return t.payload == null ? x0 : t.payload;
    }
  }
});
g5.actions.setBrushSettings;
var uC = g5.reducer;
function sC(e) {
  return (e % 180 + 180) % 180;
}
var cC = function(t) {
  var r = t.width, n = t.height, i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, a = sC(i), o = a * Math.PI / 180, l = Math.atan(n / r), u = o > l && o < Math.PI - l ? n / Math.sin(o) : r / Math.cos(o);
  return Math.abs(u);
}, fC = {
  dots: [],
  areas: [],
  lines: []
}, b5 = qe({
  name: "referenceElements",
  initialState: fC,
  reducers: {
    addDot: (e, t) => {
      e.dots.push(t.payload);
    },
    removeDot: (e, t) => {
      var r = ft(e).dots.findIndex((n) => n === t.payload);
      r !== -1 && e.dots.splice(r, 1);
    },
    addArea: (e, t) => {
      e.areas.push(t.payload);
    },
    removeArea: (e, t) => {
      var r = ft(e).areas.findIndex((n) => n === t.payload);
      r !== -1 && e.areas.splice(r, 1);
    },
    addLine: (e, t) => {
      e.lines.push(te(t.payload));
    },
    removeLine: (e, t) => {
      var r = ft(e).lines.findIndex((n) => n === t.payload);
      r !== -1 && e.lines.splice(r, 1);
    }
  }
}), Un = b5.actions;
Un.addDot;
Un.removeDot;
Un.addArea;
Un.removeArea;
Un.addLine;
Un.removeLine;
var dC = b5.reducer;
function vC(e, t) {
  return yC(e) || mC(e, t) || pC(e, t) || hC();
}
function hC() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function pC(e, t) {
  if (e) {
    if (typeof e == "string") return w0(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? w0(e, t) : void 0;
  }
}
function w0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function mC(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function yC(e) {
  if (Array.isArray(e)) return e;
}
var gC = /* @__PURE__ */ h.createContext(void 0), bC = (e) => {
  var t = e.children, r = h.useState("".concat(wi("recharts"), "-clip")), n = vC(r, 1), i = n[0], a = Hl();
  if (a == null)
    return null;
  var o = a.x, l = a.y, u = a.width, s = a.height;
  return /* @__PURE__ */ h.createElement(gC.Provider, {
    value: i
  }, /* @__PURE__ */ h.createElement("defs", null, /* @__PURE__ */ h.createElement("clipPath", {
    id: i
  }, /* @__PURE__ */ h.createElement("rect", {
    x: o,
    y: l,
    height: s,
    width: u
  }))), t);
};
function xC() {
}
function A0(e) {
  if (!e || typeof e != "object") return !1;
  const t = Object.getPrototypeOf(e);
  return t === null || t === Object.prototype || Object.getPrototypeOf(t) === null ? Object.prototype.toString.call(e) === "[object Object]" : !1;
}
function wC(e, t, r) {
  return ii(e, t, void 0, void 0, void 0, void 0, r);
}
function ii(e, t, r, n, i, a, o) {
  const l = o(e, t, r, n, i, a);
  if (l !== void 0) return l;
  if (typeof e == typeof t) switch (typeof e) {
    case "bigint":
    case "string":
    case "boolean":
    case "symbol":
    case "undefined":
      return e === t;
    case "number":
      return e === t || Object.is(e, t);
    case "function":
      return e === t;
    case "object":
      return vi(e, t, a, o);
  }
  return vi(e, t, a, o);
}
function vi(e, t, r, n) {
  if (Object.is(e, t)) return !0;
  let i = Pn(e), a = Pn(t);
  if (i === "[object Arguments]" && (i = ka), a === "[object Arguments]" && (a = ka), i !== a) return !1;
  switch (i) {
    case Ks:
      return e.toString() === t.toString();
    case Us:
      return ci(e.valueOf(), t.valueOf());
    case Hs:
    case G3:
    case H3:
      return Object.is(e.valueOf(), t.valueOf());
    case K3:
      return e.source === t.source && e.flags === t.flags;
    case $y:
      return e === t;
  }
  r = r ?? /* @__PURE__ */ new Map();
  const o = r.get(e), l = r.get(t);
  if (o != null && l != null) return o === t;
  r.set(e, t), r.set(t, e);
  try {
    switch (i) {
      case V3:
        if (e.size !== t.size) return !1;
        for (const [u, s] of e.entries()) if (!t.has(u) || !ii(s, t.get(u), u, e, t, r, n)) return !1;
        return !0;
      case Y3: {
        if (e.size !== t.size) return !1;
        const u = Array.from(e.values()), s = Array.from(t.values());
        for (let c = 0; c < u.length; c++) {
          const f = u[c], d = s.findIndex((v) => ii(f, v, void 0, e, t, r, n));
          if (d === -1) return !1;
          s.splice(d, 1);
        }
        return !0;
      }
      case q3:
      case Q3:
      case J3:
      case ev:
      case tv:
      case Ry:
      case rv:
      case nv:
      case iv:
      case Ly:
      case av:
      case ov:
        if (Du(e) !== Du(t) || e.length !== t.length) return !1;
        for (let u = 0; u < e.length; u++) if (!ii(e[u], t[u], u, e, t, r, n)) return !1;
        return !0;
      case X3:
        return e.byteLength !== t.byteLength ? !1 : vi(new Uint8Array(e), new Uint8Array(t), r, n);
      case Z3:
        return e.byteLength !== t.byteLength || e.byteOffset !== t.byteOffset ? !1 : vi(new Uint8Array(e), new Uint8Array(t), r, n);
      case Ny:
        return e.name === t.name && e.message === t.message;
      case ka: {
        if (!(vi(e.constructor, t.constructor, r, n) || A0(e) && A0(t))) return !1;
        const u = [...Object.keys(e), ...Tu(e)], s = [...Object.keys(t), ...Tu(t)];
        if (u.length !== s.length) return !1;
        for (let c = 0; c < u.length; c++) {
          const f = u[c], d = e[f];
          if (!Object.hasOwn(t, f)) return !1;
          const v = t[f];
          if (!ii(d, v, f, e, t, r, n)) return !1;
        }
        return !0;
      }
      default:
        return !1;
    }
  } finally {
    r.delete(e), r.delete(t);
  }
}
function AC(e, t) {
  return wC(e, t, xC);
}
function x5(e, t) {
  if (t < 1)
    return [];
  if (t === 1)
    return e;
  for (var r = [], n = 0; n < e.length; n += t) {
    var i = e[n];
    i !== void 0 && r.push(i);
  }
  return r;
}
function PC(e, t, r) {
  var n = {
    width: e.width + t.width,
    height: e.height + t.height
  };
  return cC(n, r);
}
function OC(e, t, r) {
  var n = r === "width", i = e.x, a = e.y, o = e.width, l = e.height;
  return t === 1 ? {
    start: n ? i : a,
    end: n ? i + o : a + l
  } : {
    start: n ? i + o : a + l,
    end: n ? i : a
  };
}
function Mi(e, t, r, n, i) {
  if (e * t < e * n || e * t > e * i)
    return !1;
  var a = r();
  return e * (t - e * a / 2 - n) >= 0 && e * (t + e * a / 2 - i) <= 0;
}
function SC(e, t) {
  return x5(e, t + 1);
}
function EC(e, t, r, n, i) {
  for (var a = (n || []).slice(), o = t.start, l = t.end, u = 0, s = 1, c = o, f = function() {
    var p = n == null ? void 0 : n[u];
    if (p === void 0)
      return {
        v: x5(n, s)
      };
    var y = u, m, g = () => (m === void 0 && (m = r(p, y)), m), x = p.coordinate, A = u === 0 || Mi(e, x, g, c, l);
    A || (u = 0, c = o, s += 1), A && (c = x + e * (g() / 2 + i), u += s);
  }, d; s <= a.length; )
    if (d = f(), d) return d.v;
  return [];
}
function IC(e, t, r, n, i) {
  var a = (n || []).slice(), o = a.length;
  if (o === 0)
    return [];
  for (var l = t.start, u = t.end, s = 1; s <= o; s++) {
    for (var c = (o - 1) % s, f = l, d = !0, v = function() {
      var b = n[y];
      if (b == null)
        return 0;
      var P = y, w, O = () => (w === void 0 && (w = r(b, P)), w), E = b.coordinate, I = y === c || Mi(e, E, O, f, u);
      if (!I)
        return d = !1, 1;
      I && (f = E + e * (O() / 2 + i));
    }, p, y = c; y < o && (p = v(), !(p !== 0 && p === 1)); y += s)
      ;
    if (d) {
      for (var m = [], g = c; g < o; g += s) {
        var x = n[g];
        x != null && m.push(x);
      }
      return m;
    }
  }
  return [];
}
function P0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function He(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? P0(Object(r), !0).forEach(function(n) {
      kC(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : P0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function kC(e, t, r) {
  return (t = CC(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function CC(e) {
  var t = jC(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function jC(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function _C(e, t, r, n, i) {
  for (var a = (n || []).slice(), o = a.length, l = t.start, u = t.end, s = function(d) {
    var v = a[d];
    if (v == null)
      return 1;
    var p = v, y, m = () => (y === void 0 && (y = r(v, d)), y);
    if (d === o - 1) {
      var g = e * (p.coordinate + e * m() / 2 - u);
      a[d] = p = He(He({}, p), {}, {
        tickCoord: g > 0 ? p.coordinate - g * e : p.coordinate
      });
    } else
      a[d] = p = He(He({}, p), {}, {
        tickCoord: p.coordinate
      });
    if (p.tickCoord != null) {
      var x = Mi(e, p.tickCoord, m, l, u);
      x && (u = p.tickCoord - e * (m() / 2 + i), a[d] = He(He({}, p), {}, {
        isShow: !0
      }));
    }
  }, c = o - 1; c >= 0; c--)
    s(c);
  return a;
}
function MC(e, t, r, n, i, a) {
  var o = (n || []).slice(), l = o.length, u = t.start, s = t.end;
  if (a) {
    var c = n[l - 1];
    if (c != null) {
      var f = r(c, l - 1), d = e * (c.coordinate + e * f / 2 - s);
      if (o[l - 1] = c = He(He({}, c), {}, {
        tickCoord: d > 0 ? c.coordinate - d * e : c.coordinate
      }), c.tickCoord != null) {
        var v = Mi(e, c.tickCoord, () => f, u, s);
        v && (s = c.tickCoord - e * (f / 2 + i), o[l - 1] = He(He({}, c), {}, {
          isShow: !0
        }));
      }
    }
  }
  for (var p = a ? l - 1 : l, y = function(x) {
    var A = o[x];
    if (A == null)
      return 1;
    var b = A, P, w = () => (P === void 0 && (P = r(A, x)), P);
    if (x === 0) {
      var O = e * (b.coordinate - e * w() / 2 - u);
      o[x] = b = He(He({}, b), {}, {
        tickCoord: O < 0 ? b.coordinate - O * e : b.coordinate
      });
    } else
      o[x] = b = He(He({}, b), {}, {
        tickCoord: b.coordinate
      });
    if (b.tickCoord != null) {
      var E = Mi(e, b.tickCoord, w, u, s);
      E && (u = b.tickCoord + e * (w() / 2 + i), o[x] = He(He({}, b), {}, {
        isShow: !0
      }));
    }
  }, m = 0; m < p; m++)
    y(m);
  return o;
}
function j1(e, t, r) {
  var n = e.tick, i = e.ticks, a = e.viewBox, o = e.minTickGap, l = e.orientation, u = e.interval, s = e.tickFormatter, c = e.unit, f = e.angle;
  if (!i || !i.length || !n)
    return [];
  if (R(u) || Ki.isSsr) {
    var d;
    return (d = SC(i, R(u) ? u : 0)) !== null && d !== void 0 ? d : [];
  }
  var v = [], p = l === "top" || l === "bottom" ? "width" : "height", y = c && p === "width" ? di(c, {
    fontSize: t,
    letterSpacing: r
  }) : {
    width: 0,
    height: 0
  }, m = (P, w) => {
    var O = typeof s == "function" ? s(P.value, w) : P.value;
    return p === "width" ? PC(di(O, {
      fontSize: t,
      letterSpacing: r
    }), y, f) : di(O, {
      fontSize: t,
      letterSpacing: r
    })[p];
  }, g = i[0], x = i[1], A = i.length >= 2 && g != null && x != null ? Ne(x.coordinate - g.coordinate) : 1, b = OC(a, A, p);
  return u === "equidistantPreserveStart" ? EC(A, b, m, i, o) : u === "equidistantPreserveEnd" ? IC(A, b, m, i, o) : (u === "preserveStart" || u === "preserveStartEnd" ? v = MC(A, b, m, i, o, u === "preserveStartEnd") : v = _C(A, b, m, i, o), v.filter((P) => P.isShow));
}
var TC = (e) => {
  var t = e.ticks, r = e.label, n = e.labelGapWithTick, i = n, a = e.tickSize, o = a === void 0 ? 0 : a, l = e.tickMargin, u = l === void 0 ? 0 : l, s = 0;
  if (t) {
    Array.from(t).forEach((v) => {
      if (v) {
        var p = v.getBoundingClientRect();
        p.width > s && (s = p.width);
      }
    });
    var c = r ? r.getBoundingClientRect().width : 0, f = o + u, d = s + f + c + (r ? i : 0);
    return Math.round(d);
  }
  return 0;
}, DC = (e) => {
  var t = e.ticks, r = e.label, n = e.labelGapWithTick, i = n, a = e.tickSize, o = a === void 0 ? 0 : a, l = e.tickMargin, u = l === void 0 ? 0 : l, s = 0;
  if (t) {
    Array.from(t).forEach((v) => {
      if (v) {
        var p = v.getBoundingClientRect();
        p.height > s && (s = p.height);
      }
    });
    var c = r ? r.getBoundingClientRect().height : 0, f = o + u, d = s + f + c + (r ? i : 0);
    return Math.round(d);
  }
  return 0;
}, $C = {
  xAxis: {},
  yAxis: {}
}, w5 = qe({
  name: "renderedTicks",
  initialState: $C,
  reducers: {
    setRenderedTicks: (e, t) => {
      var r = t.payload, n = r.axisType, i = r.axisId, a = r.ticks;
      e[n][i] = te(a);
    },
    removeRenderedTicks: (e, t) => {
      var r = t.payload, n = r.axisType, i = r.axisId;
      delete e[n][i];
    }
  }
}), A5 = w5.actions, NC = A5.setRenderedTicks, RC = A5.removeRenderedTicks, LC = w5.reducer, zC = ["axisLine", "width", "height", "className", "hide", "ticks", "axisType", "axisId"];
function O0(e, t) {
  return KC(e) || FC(e, t) || WC(e, t) || BC();
}
function BC() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function WC(e, t) {
  if (e) {
    if (typeof e == "string") return S0(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? S0(e, t) : void 0;
  }
}
function S0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function FC(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function KC(e) {
  if (Array.isArray(e)) return e;
}
function UC(e, t) {
  if (e == null) return {};
  var r, n, i = HC(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function HC(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function en() {
  return en = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, en.apply(null, arguments);
}
function E0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Pe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? E0(Object(r), !0).forEach(function(n) {
      GC(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : E0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function GC(e, t, r) {
  return (t = VC(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function VC(e) {
  var t = YC(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function YC(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var nr = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  viewBox: {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  // The orientation of axis
  orientation: "bottom",
  // The ticks
  ticks: [],
  stroke: "#666",
  tickLine: !0,
  axisLine: !0,
  tick: !0,
  mirror: !1,
  minTickGap: 5,
  // The width or height of tick
  tickSize: 6,
  tickMargin: 2,
  interval: "preserveEnd",
  zIndex: Oe.axis
};
function qC(e) {
  var t = e.x, r = e.y, n = e.width, i = e.height, a = e.orientation, o = e.mirror, l = e.axisLine, u = e.otherSvgProps;
  if (!l)
    return null;
  var s = Pe(Pe(Pe({}, u), Qe(l)), {}, {
    fill: "none"
  });
  if (a === "top" || a === "bottom") {
    var c = +(a === "top" && !o || a === "bottom" && o);
    s = Pe(Pe({}, s), {}, {
      x1: t,
      y1: r + c * i,
      x2: t + n,
      y2: r + c * i
    });
  } else {
    var f = +(a === "left" && !o || a === "right" && o);
    s = Pe(Pe({}, s), {}, {
      x1: t + f * n,
      y1: r,
      x2: t + f * n,
      y2: r + i
    });
  }
  return /* @__PURE__ */ h.createElement("line", en({}, s, {
    className: ne("recharts-cartesian-axis-line", Wt(l, "className"))
  }));
}
function XC(e, t, r, n, i, a, o, l, u) {
  var s, c, f, d, v, p, y = l ? -1 : 1, m = e.tickSize || o, g = R(e.tickCoord) ? e.tickCoord : e.coordinate;
  switch (a) {
    case "top":
      s = c = e.coordinate, d = r + +!l * i, f = d - y * m, p = f - y * u, v = g;
      break;
    case "left":
      f = d = e.coordinate, c = t + +!l * n, s = c - y * m, v = s - y * u, p = g;
      break;
    case "right":
      f = d = e.coordinate, c = t + +l * n, s = c + y * m, v = s + y * u, p = g;
      break;
    default:
      s = c = e.coordinate, d = r + +l * i, f = d + y * m, p = f + y * u, v = g;
      break;
  }
  return {
    line: {
      x1: s,
      y1: f,
      x2: c,
      y2: d
    },
    tick: {
      x: v,
      y: p
    }
  };
}
function ZC(e, t) {
  switch (e) {
    case "left":
      return t ? "start" : "end";
    case "right":
      return t ? "end" : "start";
    default:
      return "middle";
  }
}
function QC(e, t) {
  switch (e) {
    case "left":
    case "right":
      return "middle";
    case "top":
      return t ? "start" : "end";
    default:
      return t ? "end" : "start";
  }
}
function JC(e) {
  var t = e.option, r = e.tickProps, n = e.value, i, a = ne(r.className, "recharts-cartesian-axis-tick-value");
  if (/* @__PURE__ */ h.isValidElement(t))
    i = /* @__PURE__ */ h.cloneElement(t, Pe(Pe({}, r), {}, {
      className: a
    }));
  else if (typeof t == "function")
    i = t(Pe(Pe({}, r), {}, {
      className: a
    }));
  else {
    var o = "recharts-cartesian-axis-tick-value";
    typeof t != "boolean" && (o = ne(o, n5(t))), i = /* @__PURE__ */ h.createElement(Al, en({}, r, {
      className: o
    }), n);
  }
  return i;
}
function ej(e) {
  var t = e.ticks, r = e.axisType, n = e.axisId, i = le(), a = h.useRef(null);
  return h.useEffect(() => {
    if (!(n == null || r == null)) {
      var o = t.map((u) => ({
        value: u.value,
        coordinate: u.coordinate,
        offset: u.offset,
        index: u.index
      })), l = a.current;
      l != null && l.axisId === n && l.axisType === r && AC(l.ticks, o) || (a.current = {
        ticks: o,
        axisId: n,
        axisType: r
      }, i(NC({
        ticks: o,
        axisId: n,
        axisType: r
      })));
    }
  }, [i, t, n, r]), h.useEffect(() => n == null || r == null ? Pr : () => {
    i(RC({
      axisId: n,
      axisType: r
    }));
  }, [i, n, r]), null;
}
var tj = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = e.ticks, n = r === void 0 ? [] : r, i = e.tick, a = e.tickLine, o = e.stroke, l = e.tickFormatter, u = e.unit, s = e.padding, c = e.tickTextProps, f = e.orientation, d = e.mirror, v = e.x, p = e.y, y = e.width, m = e.height, g = e.tickSize, x = e.tickMargin, A = e.fontSize, b = e.letterSpacing, P = e.getTicksConfig, w = e.events, O = e.axisType, E = e.axisId, I = j1(Pe(Pe({}, P), {}, {
    ticks: n
  }), A, b), _ = Qe(P), k = Gr(i), C = U4(_.textAnchor) ? _.textAnchor : ZC(f, d), $ = QC(f, d), M = {};
  typeof a == "object" && (M = a);
  var j = Pe(Pe({}, _), {}, {
    fill: "none"
  }, M), D = I.map((K) => Pe({
    entry: K
  }, XC(K, v, p, y, m, f, g, d, x))), z = D.map((K) => {
    var U = K.entry, ee = K.line;
    return /* @__PURE__ */ h.createElement(be, {
      className: "recharts-cartesian-axis-tick",
      key: "tick-".concat(U.value, "-").concat(U.coordinate, "-").concat(U.tickCoord)
    }, a && /* @__PURE__ */ h.createElement("line", en({}, j, ee, {
      className: ne("recharts-cartesian-axis-tick-line", Wt(a, "className"))
    })));
  }), L = D.map((K, U) => {
    var ee, ie, Z = K.entry, Se = K.tick, Ee = Pe(Pe(Pe(Pe({
      verticalAnchor: $
    }, _), {}, {
      textAnchor: C,
      stroke: "none",
      fill: o
    }, Se), {}, {
      index: U,
      payload: Z,
      visibleTicksCount: I.length,
      tickFormatter: l,
      padding: s
    }, c), {}, {
      angle: (ee = (ie = c == null ? void 0 : c.angle) !== null && ie !== void 0 ? ie : _.angle) !== null && ee !== void 0 ? ee : 0
    }), wt = Pe(Pe({}, Ee), k);
    return /* @__PURE__ */ h.createElement(be, en({
      className: "recharts-cartesian-axis-tick-label",
      key: "tick-label-".concat(Z.value, "-").concat(Z.coordinate, "-").concat(Z.tickCoord)
    }, Wo(w, Z, U)), i && /* @__PURE__ */ h.createElement(JC, {
      option: i,
      tickProps: wt,
      value: "".concat(typeof l == "function" ? l(Z.value, U) : Z.value).concat(u || "")
    }));
  });
  return /* @__PURE__ */ h.createElement("g", {
    className: "recharts-cartesian-axis-ticks recharts-".concat(O, "-ticks")
  }, /* @__PURE__ */ h.createElement(ej, {
    ticks: I,
    axisId: E,
    axisType: O
  }), L.length > 0 && /* @__PURE__ */ h.createElement(Je, {
    zIndex: Oe.label
  }, /* @__PURE__ */ h.createElement("g", {
    className: "recharts-cartesian-axis-tick-labels recharts-".concat(O, "-tick-labels"),
    ref: t
  }, L)), z.length > 0 && /* @__PURE__ */ h.createElement("g", {
    className: "recharts-cartesian-axis-tick-lines recharts-".concat(O, "-tick-lines")
  }, z));
}), rj = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = e.axisLine, n = e.width, i = e.height, a = e.className, o = e.hide, l = e.ticks, u = e.axisType, s = e.axisId, c = UC(e, zC), f = h.useState(""), d = O0(f, 2), v = d[0], p = d[1], y = h.useState(""), m = O0(y, 2), g = m[0], x = m[1], A = h.useRef(null);
  h.useImperativeHandle(t, () => ({
    getCalculatedWidth: () => {
      var P;
      return TC({
        ticks: A.current,
        label: (P = e.labelRef) === null || P === void 0 ? void 0 : P.current,
        labelGapWithTick: 5,
        tickSize: e.tickSize,
        tickMargin: e.tickMargin
      });
    },
    getCalculatedHeight: () => {
      var P;
      return DC({
        ticks: A.current,
        label: (P = e.labelRef) === null || P === void 0 ? void 0 : P.current,
        labelGapWithTick: 5,
        tickSize: e.tickSize,
        tickMargin: e.tickMargin
      });
    }
  }));
  var b = h.useCallback((P) => {
    if (P) {
      var w = P.getElementsByClassName("recharts-cartesian-axis-tick-value");
      A.current = w;
      var O = w[0];
      if (O) {
        var E = window.getComputedStyle(O), I = E.fontSize, _ = E.letterSpacing;
        (I !== v || _ !== g) && (p(I), x(_));
      }
    }
  }, [v, g]);
  return o || n != null && n <= 0 || i != null && i <= 0 ? null : /* @__PURE__ */ h.createElement(Je, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ h.createElement(be, {
    className: ne("recharts-cartesian-axis", a)
  }, /* @__PURE__ */ h.createElement(qC, {
    x: e.x,
    y: e.y,
    width: n,
    height: i,
    orientation: e.orientation,
    mirror: e.mirror,
    axisLine: r,
    otherSvgProps: Qe(e)
  }), /* @__PURE__ */ h.createElement(tj, {
    ref: b,
    axisType: u,
    events: c,
    fontSize: v,
    getTicksConfig: e,
    height: e.height,
    letterSpacing: g,
    mirror: e.mirror,
    orientation: e.orientation,
    padding: e.padding,
    stroke: e.stroke,
    tick: e.tick,
    tickFormatter: e.tickFormatter,
    tickLine: e.tickLine,
    tickMargin: e.tickMargin,
    tickSize: e.tickSize,
    tickTextProps: e.tickTextProps,
    ticks: l,
    unit: e.unit,
    width: e.width,
    x: e.x,
    y: e.y,
    axisId: s
  }), /* @__PURE__ */ h.createElement(OE, {
    x: e.x,
    y: e.y,
    width: e.width,
    height: e.height,
    lowerWidth: e.width,
    upperWidth: e.width
  }, /* @__PURE__ */ h.createElement(DE, {
    label: e.label,
    labelRef: e.labelRef
  }), e.children)));
}), _1 = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = Re(e, nr);
  return /* @__PURE__ */ h.createElement(rj, en({}, r, {
    ref: t
  }));
});
_1.displayName = "CartesianAxis";
var nj = {
  grid: {
    stroke: "#ccc",
    fill: "none"
  }
}, P5 = /* @__PURE__ */ h.createContext(nj);
P5.Provider;
var ij = () => h.useContext(P5), aj = ["x1", "y1", "x2", "y2", "key"], oj = ["offset"], lj = ["xAxisId", "yAxisId"], uj = ["xAxisId", "yAxisId"];
function I0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ge(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? I0(Object(r), !0).forEach(function(n) {
      sj(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : I0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function sj(e, t, r) {
  return (t = cj(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function cj(e) {
  var t = fj(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function fj(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Fr() {
  return Fr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Fr.apply(null, arguments);
}
function wo(e, t) {
  if (e == null) return {};
  var r, n, i = dj(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function dj(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var vj = (e) => {
  var t = e.fill;
  if (!t || t === "none")
    return null;
  var r = e.fillOpacity, n = e.x, i = e.y, a = e.width, o = e.height, l = e.ry;
  return /* @__PURE__ */ h.createElement("rect", {
    x: n,
    y: i,
    ry: l,
    width: a,
    height: o,
    stroke: "none",
    fill: t,
    fillOpacity: r,
    className: "recharts-cartesian-grid-bg"
  });
};
function O5(e) {
  var t = e.option, r = e.lineItemProps, n;
  if (/* @__PURE__ */ h.isValidElement(t))
    n = /* @__PURE__ */ h.cloneElement(t, r);
  else if (typeof t == "function")
    n = t(r);
  else {
    var i, a = r.x1, o = r.y1, l = r.x2, u = r.y2, s = r.key, c = wo(r, aj), f = (i = Qe(c)) !== null && i !== void 0 ? i : {};
    f.offset;
    var d = wo(f, oj), v = Array.isArray(d.strokeDasharray) ? d.strokeDasharray.join(",") : d.strokeDasharray;
    n = /* @__PURE__ */ h.createElement("line", Fr({}, d, {
      strokeDasharray: v,
      x1: a,
      y1: o,
      x2: l,
      y2: u,
      fill: "none",
      key: s
    }));
  }
  return n;
}
function hj(e) {
  var t = e.x, r = e.width, n = e.horizontal, i = n === void 0 ? !0 : n, a = e.horizontalPoints;
  if (!i || !a || !a.length)
    return null;
  e.xAxisId, e.yAxisId;
  var o = wo(e, lj), l = a.map((u, s) => {
    var c = Ge(Ge({}, o), {}, {
      x1: t,
      y1: u,
      x2: t + r,
      y2: u,
      key: "line-".concat(s),
      index: s
    });
    return /* @__PURE__ */ h.createElement(O5, {
      key: "line-".concat(s),
      option: i,
      lineItemProps: c
    });
  });
  return /* @__PURE__ */ h.createElement("g", {
    className: "recharts-cartesian-grid-horizontal"
  }, l);
}
function pj(e) {
  var t = e.y, r = e.height, n = e.vertical, i = n === void 0 ? !0 : n, a = e.verticalPoints;
  if (!i || !a || !a.length)
    return null;
  e.xAxisId, e.yAxisId;
  var o = wo(e, uj), l = a.map((u, s) => {
    var c = Ge(Ge({}, o), {}, {
      x1: u,
      y1: t,
      x2: u,
      y2: t + r,
      key: "line-".concat(s),
      index: s
    });
    return /* @__PURE__ */ h.createElement(O5, {
      option: i,
      lineItemProps: c,
      key: "line-".concat(s)
    });
  });
  return /* @__PURE__ */ h.createElement("g", {
    className: "recharts-cartesian-grid-vertical"
  }, l);
}
function mj(e) {
  var t = e.horizontalFill, r = e.fillOpacity, n = e.x, i = e.y, a = e.width, o = e.height, l = e.horizontalPoints, u = e.horizontal, s = u === void 0 ? !0 : u;
  if (!s || !t || !t.length || l == null)
    return null;
  var c = l.map((d) => Math.round(d + i - i)).sort((d, v) => d - v);
  i !== c[0] && c.unshift(0);
  var f = c.map((d, v) => {
    var p = c[v + 1], y = p == null, m = y ? i + o - d : p - d;
    if (m <= 0)
      return null;
    var g = v % t.length;
    return /* @__PURE__ */ h.createElement("rect", {
      key: "react-".concat(v),
      y: d,
      x: n,
      height: m,
      width: a,
      stroke: "none",
      fill: t[g],
      fillOpacity: r,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ h.createElement("g", {
    className: "recharts-cartesian-gridstripes-horizontal"
  }, f);
}
function yj(e) {
  var t = e.vertical, r = t === void 0 ? !0 : t, n = e.verticalFill, i = e.fillOpacity, a = e.x, o = e.y, l = e.width, u = e.height, s = e.verticalPoints;
  if (!r || !n || !n.length)
    return null;
  var c = s.map((d) => Math.round(d + a - a)).sort((d, v) => d - v);
  a !== c[0] && c.unshift(0);
  var f = c.map((d, v) => {
    var p = c[v + 1], y = p == null, m = y ? a + l - d : p - d;
    if (m <= 0)
      return null;
    var g = v % n.length;
    return /* @__PURE__ */ h.createElement("rect", {
      key: "react-".concat(v),
      x: d,
      y: o,
      width: m,
      height: u,
      stroke: "none",
      fill: n[g],
      fillOpacity: i,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ h.createElement("g", {
    className: "recharts-cartesian-gridstripes-vertical"
  }, f);
}
var gj = (e, t) => {
  var r = e.xAxis, n = e.width, i = e.height, a = e.offset;
  return qv(j1(Ge(Ge(Ge({}, nr), r), {}, {
    ticks: Xv(r),
    viewBox: {
      x: 0,
      y: 0,
      width: n,
      height: i
    }
  })), a.left, a.left + a.width, t);
}, bj = (e, t) => {
  var r = e.yAxis, n = e.width, i = e.height, a = e.offset;
  return qv(j1(Ge(Ge(Ge({}, nr), r), {}, {
    ticks: Xv(r),
    viewBox: {
      x: 0,
      y: 0,
      width: n,
      height: i
    }
  })), a.top, a.top + a.height, t);
}, xj = {
  horizontal: !0,
  vertical: !0,
  // The ordinates of horizontal grid lines
  horizontalPoints: [],
  // The abscissas of vertical grid lines
  verticalPoints: [],
  // The fill of colors of grid lines
  verticalFill: [],
  horizontalFill: [],
  xAxisId: 0,
  yAxisId: 0,
  syncWithTicks: !1,
  zIndex: Oe.grid
};
function M1(e) {
  var t, r, n, i, a, o, l = ah(), u = oh(), s = ih(), c = Ge(Ge({}, Re(e, xj)), {}, {
    x: R(e.x) ? e.x : s.left,
    y: R(e.y) ? e.y : s.top,
    width: R(e.width) ? e.width : s.width,
    height: R(e.height) ? e.height : s.height
  }), f = c.xAxisId, d = c.yAxisId, v = c.x, p = c.y, y = c.width, m = c.height, g = c.syncWithTicks, x = c.horizontalValues, A = c.verticalValues, b = Le(), P = B((z) => Pd(z, "xAxis", f, b)), w = B((z) => Pd(z, "yAxis", d, b)), O = ij(), E = {
    stroke: (t = c.stroke) !== null && t !== void 0 ? t : O.grid.stroke,
    strokeWidth: (r = c.strokeWidth) !== null && r !== void 0 ? r : O.grid.strokeWidth,
    strokeOpacity: (n = c.strokeOpacity) !== null && n !== void 0 ? n : O.grid.strokeOpacity,
    strokeDasharray: (i = c.strokeDasharray) !== null && i !== void 0 ? i : O.grid.strokeDasharray
  };
  if (!Kt(y) || !Kt(m) || !R(v) || !R(p))
    return null;
  var I = c.verticalCoordinatesGenerator || gj, _ = c.horizontalCoordinatesGenerator || bj, k = c.horizontalPoints, C = c.verticalPoints;
  if ((!k || !k.length) && typeof _ == "function") {
    var $ = x && x.length, M = _({
      yAxis: w ? Ge(Ge({}, w), {}, {
        ticks: $ ? x : w.ticks
      }) : void 0,
      width: l ?? y,
      height: u ?? m,
      offset: s
    }, $ ? !0 : g);
    Ya(Array.isArray(M), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof M, "]")), Array.isArray(M) && (k = M);
  }
  if ((!C || !C.length) && typeof I == "function") {
    var j = A && A.length, D = I({
      xAxis: P ? Ge(Ge({}, P), {}, {
        ticks: j ? A : P.ticks
      }) : void 0,
      width: l ?? y,
      height: u ?? m,
      offset: s
    }, j ? !0 : g);
    Ya(Array.isArray(D), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof D, "]")), Array.isArray(D) && (C = D);
  }
  return /* @__PURE__ */ h.createElement(Je, {
    zIndex: c.zIndex
  }, /* @__PURE__ */ h.createElement("g", {
    className: "recharts-cartesian-grid"
  }, /* @__PURE__ */ h.createElement(vj, {
    fill: (a = c.fill) !== null && a !== void 0 ? a : O.grid.fill,
    fillOpacity: (o = c.fillOpacity) !== null && o !== void 0 ? o : O.grid.fillOpacity,
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    ry: c.ry
  }), /* @__PURE__ */ h.createElement(mj, Fr({}, c, {
    horizontalPoints: k
  })), /* @__PURE__ */ h.createElement(yj, Fr({}, c, {
    verticalPoints: C
  })), /* @__PURE__ */ h.createElement(hj, Fr({}, c, E, {
    offset: s,
    horizontalPoints: k,
    xAxis: P,
    yAxis: w
  })), /* @__PURE__ */ h.createElement(pj, Fr({}, c, E, {
    offset: s,
    verticalPoints: C,
    xAxis: P,
    yAxis: w
  }))));
}
M1.displayName = "CartesianGrid";
var wj = ["animationElapsedTime", "isAnimating", "isEntrance", "visibleLength", "strokeDasharray", "connectNulls"];
function fs() {
  return fs = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, fs.apply(null, arguments);
}
function Aj(e, t) {
  if (e == null) return {};
  var r, n, i = Pj(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function Pj(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Oj(e) {
  try {
    return e && e.getTotalLength && e.getTotalLength() || 0;
  } catch {
    return 0;
  }
}
function S5(e, t) {
  return "".concat(t, "px ").concat(e, "px");
}
function Sj(e) {
  return e.length % 2 !== 0 ? [...e, ...e] : e;
}
function Ej(e, t) {
  for (var r = [], n = 0; n < t; ++n)
    r.push(...e);
  return r;
}
function Ij(e, t, r) {
  var n = Sj(r), i = n.reduce((v, p) => v + p, 0);
  if (!i)
    return S5(t, e);
  for (var a = Math.floor(e / i), o = e % i, l = [], u = 0, s = 0; u < n.length; s += (c = n[u]) !== null && c !== void 0 ? c : 0, ++u) {
    var c, f = n[u];
    if (f != null && s + f > o) {
      l = [...n.slice(0, u), o - s];
      break;
    }
  }
  var d = l.length % 2 === 0 ? [0, t] : [t];
  return [...Ej(n, a), ...l, ...d].map((v) => "".concat(v, "px")).join(", ");
}
function kj(e, t, r) {
  if (e) {
    var n = "".concat(e).split(/[,\s]+/gim).map((i) => parseFloat(i));
    return Ij(r, t, n);
  }
  return S5(t, r);
}
function Cj(e) {
  e.animationElapsedTime, e.isAnimating, e.isEntrance;
  var t = e.visibleLength, r = e.strokeDasharray, n = e.connectNulls, i = Aj(e, wj), a = n ?? !1, o;
  if (t != null) {
    var l, u = i.pathRef, s = Oj((l = u == null ? void 0 : u.current) !== null && l !== void 0 ? l : null);
    o = kj(r, s, t);
  } else r != null && (o = String(r));
  return /* @__PURE__ */ h.createElement(xn, fs({}, i, {
    connectNulls: a,
    strokeDasharray: o
  }));
}
function jj(e) {
  var t = h.useRef(0), r = h.useRef(0), n = h.useRef(!1), i = h.useRef(e);
  return i.current !== e && (t.current = r.current, i.current = e), h.useCallback((a, o) => {
    if (n.current)
      return null;
    var l = Math.min(Jt(t.current + a * o), o);
    return a > 0 && o > 0 && (r.current = Math.max(r.current, l), l >= o) ? (n.current = !0, null) : l;
  }, []);
}
var _j = {}, E5 = qe({
  name: "errorBars",
  initialState: _j,
  reducers: {
    addErrorBar: (e, t) => {
      var r = t.payload, n = r.itemId, i = r.errorBar;
      e[n] || (e[n] = []), e[n].push(i);
    },
    replaceErrorBar: (e, t) => {
      var r = t.payload, n = r.itemId, i = r.prev, a = r.next;
      e[n] && (e[n] = e[n].map((o) => o.dataKey === i.dataKey && o.direction === i.direction ? a : o));
    },
    removeErrorBar: (e, t) => {
      var r = t.payload, n = r.itemId, i = r.errorBar;
      e[n] && (e[n] = e[n].filter((a) => a.dataKey !== i.dataKey || a.direction !== i.direction));
    }
  }
}), T1 = E5.actions;
T1.addErrorBar;
T1.replaceErrorBar;
T1.removeErrorBar;
var Mj = E5.reducer, Tj = ["children"];
function Dj(e, t) {
  if (e == null) return {};
  var r, n, i = $j(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function $j(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var Nj = {
  data: [],
  xAxisId: "xAxis-0",
  yAxisId: "yAxis-0",
  dataPointFormatter: () => ({
    x: 0,
    y: 0,
    value: 0
  }),
  errorBarOffset: 0
}, Rj = /* @__PURE__ */ h.createContext(Nj);
function I5(e) {
  var t = e.children, r = Dj(e, Tj);
  return /* @__PURE__ */ h.createElement(Rj.Provider, {
    value: r
  }, t);
}
function Gl(e, t) {
  var r, n, i = B((s) => fr(s, e)), a = B((s) => dr(s, t)), o = (r = i == null ? void 0 : i.allowDataOverflow) !== null && r !== void 0 ? r : Ce.allowDataOverflow, l = (n = a == null ? void 0 : a.allowDataOverflow) !== null && n !== void 0 ? n : je.allowDataOverflow, u = o || l;
  return {
    needClip: u,
    needClipX: o,
    needClipY: l
  };
}
function D1(e) {
  var t = e.xAxisId, r = e.yAxisId, n = e.clipPathId, i = Hl(), a = Gl(t, r), o = a.needClipX, l = a.needClipY, u = a.needClip, s = B((A) => qp(A, t, !1)), c = B((A) => Xp(A, r, !1));
  if (!u || !i)
    return null;
  var f = i.x, d = i.y, v = i.width, p = i.height, y = o && s ? Math.min(s[0], s[1]) : f - v / 2, m = l && c ? Math.min(c[0], c[1]) : d - p / 2, g = o && s ? Math.abs(s[1] - s[0]) : v * 2, x = l && c ? Math.abs(c[1] - c[0]) : p * 2;
  return /* @__PURE__ */ h.createElement("clipPath", {
    id: "clipPath-".concat(n)
  }, /* @__PURE__ */ h.createElement("rect", {
    x: y,
    y: m,
    width: g,
    height: x
  }));
}
var k5 = (e, t, r, n) => Gt(e, "xAxis", t, n), C5 = (e, t, r, n) => Ht(e, "xAxis", t, n), j5 = (e, t, r, n) => Gt(e, "yAxis", r, n), _5 = (e, t, r, n) => Ht(e, "yAxis", r, n), Lj = S([X, k5, j5, C5, _5], (e, t, r, n, i) => kt(e, "xAxis") ? xr(t, n, !1) : xr(r, i, !1)), zj = (e, t, r, n, i) => i;
function Bj(e) {
  return e.type === "line";
}
var Wj = S([Ji, zj], (e, t) => e.filter(Bj).find((r) => r.id === t)), Fj = S([X, k5, j5, C5, _5, Wj, Lj, Hi], (e, t, r, n, i, a, o, l) => {
  var u = l.chartData, s = l.dataStartIndex, c = l.dataEndIndex;
  if (!(a == null || t == null || r == null || n == null || i == null || n.length === 0 || i.length === 0 || o == null || e !== "horizontal" && e !== "vertical")) {
    var f = a.dataKey, d = a.data, v;
    if (d != null && d.length > 0 ? v = d : v = u == null ? void 0 : u.slice(s, c + 1), v != null)
      return s_({
        layout: e,
        xAxis: t,
        yAxis: r,
        xAxisTicks: n,
        yAxisTicks: i,
        dataKey: f,
        bandSize: o,
        displayedData: v
      });
  }
});
function M5(e) {
  var t = Gr(e), r = 3, n = 2;
  if (t != null) {
    var i = t.r, a = t.strokeWidth, o = Number(i), l = Number(a);
    return (Number.isNaN(o) || o < 0) && (o = r), (Number.isNaN(l) || l < 0) && (l = n), {
      r: o,
      strokeWidth: l
    };
  }
  return {
    r,
    strokeWidth: n
  };
}
var Kj = ["id"], Uj = ["type", "layout", "connectNulls", "needClip", "shape", "strokeDasharray"], Hj = ["activeDot", "animateNewValues", "animationBegin", "animationDuration", "animationEasing", "connectNulls", "dot", "hide", "isAnimationActive", "label", "legendType", "xAxisId", "yAxisId", "id"];
function Ao() {
  return Ao = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Ao.apply(null, arguments);
}
function $1(e, t) {
  if (e == null) return {};
  var r, n, i = Gj(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function Gj(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function k0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Dt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? k0(Object(r), !0).forEach(function(n) {
      Vj(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : k0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Vj(e, t, r) {
  return (t = Yj(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Yj(e) {
  var t = qj(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function qj(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Xj(e) {
  try {
    return e && e.getTotalLength && e.getTotalLength() || 0;
  } catch {
    return 0;
  }
}
function Zj(e) {
  var t = 0, r = 0;
  for (var n of e)
    n.status === "matched" && n.prev.x != null && n.next.x != null && (t += n.next.x - n.prev.x, r++);
  return r > 0 ? t / r : 0;
}
var Qj = (e, t) => {
  if (e == null)
    return [];
  if (t === 1) return e.flatMap((l) => l.status === "removed" ? [] : [l.next]);
  var r = Zj(e), n = [];
  for (var i of e)
    if (i.status === "matched")
      n.push(Dt(Dt({}, i.next), {}, {
        x: se(i.prev.x, i.next.x, t),
        y: se(i.prev.y, i.next.y, t)
      }));
    else if (i.status === "added")
      if (i.next.x != null) {
        var a = i.next.x - r;
        n.push(Dt(Dt({}, i.next), {}, {
          x: se(a, i.next.x, t),
          y: i.next.y
        }));
      } else
        n.push(i.next);
    else if (i.status === "removed" && i.prev.x != null) {
      var o = i.prev.x + r;
      n.push(Dt(Dt({}, i.prev), {}, {
        x: se(i.prev.x, o, t),
        y: i.prev.y
      }));
    }
  return n;
}, N1 = {
  activeDot: !0,
  animateNewValues: !0,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  animationInterpolateFn: Qj,
  animationMatchBy: Bl,
  connectNulls: !1,
  dot: !0,
  fill: "#fff",
  hide: !1,
  isAnimationActive: "auto",
  label: !1,
  legendType: "line",
  shape: Cj,
  stroke: "#3182bd",
  strokeWidth: 1,
  xAxisId: 0,
  yAxisId: 0,
  zIndex: Oe.line,
  type: "linear"
}, Jj = (e) => {
  var t = e.dataKey, r = e.name, n = e.stroke, i = e.legendType, a = e.hide;
  return [{
    inactive: a,
    dataKey: t,
    type: i,
    color: n,
    value: Or(r, t),
    payload: e
  }];
}, e_ = /* @__PURE__ */ h.memo((e) => {
  var t = e.dataKey, r = e.data, n = e.stroke, i = e.strokeWidth, a = e.fill, o = e.name, l = e.hide, u = e.unit, s = e.formatter, c = e.tooltipType, f = e.id, d = {
    dataDefinedOnItem: r,
    getPosition: Pr,
    settings: {
      stroke: n,
      strokeWidth: i,
      fill: a,
      dataKey: t,
      nameKey: void 0,
      name: Or(o, t),
      hide: l,
      type: c,
      color: n,
      unit: u,
      formatter: s,
      graphicalItemId: f
    }
  };
  return /* @__PURE__ */ h.createElement(zl, {
    tooltipEntrySettings: d
  });
});
function t_(e) {
  var t = e.clipPathId, r = e.points, n = e.props, i = n.dot, a = n.dataKey, o = n.needClip;
  n.id;
  var l = $1(n, Kj), u = Qe(l);
  return /* @__PURE__ */ h.createElement(h5, {
    points: r,
    dot: i,
    className: "recharts-line-dots",
    dotClassName: "recharts-line-dot",
    dataKey: a,
    baseProps: u,
    needClip: o,
    clipPathId: t
  });
}
function r_(e) {
  var t = e.showLabels, r = e.children, n = e.points, i = h.useMemo(() => n == null ? void 0 : n.map((a) => {
    var o, l, u = {
      x: (o = a.x) !== null && o !== void 0 ? o : 0,
      y: (l = a.y) !== null && l !== void 0 ? l : 0,
      width: 0,
      lowerWidth: 0,
      upperWidth: 0,
      height: 0
    };
    return Dt(Dt({}, u), {}, {
      value: a.value,
      payload: a.payload,
      viewBox: u,
      /*
       * Line is not passing parentViewBox to the LabelList so the labels can escape - looks like a bug, should we pass parentViewBox?
       * Or should this just be the root chart viewBox?
       */
      parentViewBox: void 0,
      fill: void 0
    });
  }), [n]);
  return /* @__PURE__ */ h.createElement(m1, {
    value: t ? i : void 0
  }, r);
}
function n_(e) {
  var t = e.clipPathId, r = e.pathRef, n = e.points, i = e.props, a = e.animationElapsedTime, o = e.isAnimating, l = e.isEntrance, u = e.visibleLength, s = i.type, c = i.layout, f = i.connectNulls, d = i.needClip, v = i.shape, p = i.strokeDasharray, y = $1(i, Uj), m = Dt(Dt({}, lt(y)), {}, {
    fill: "none",
    className: "recharts-line-curve",
    clipPath: d ? "url(#clipPath-".concat(t, ")") : void 0,
    points: n,
    type: s,
    layout: c,
    connectNulls: f,
    strokeDasharray: p ?? i.strokeDasharray,
    pathRef: r,
    animationElapsedTime: a,
    isAnimating: o,
    isEntrance: i.animateNewValues ? l : !1,
    visibleLength: u
  });
  return /* @__PURE__ */ h.createElement(h.Fragment, null, (n == null ? void 0 : n.length) > 1 && /* @__PURE__ */ h.createElement(Ll, {
    option: v,
    DefaultShape: N1.shape,
    shapeProps: m
  }), /* @__PURE__ */ h.createElement(t_, {
    points: n,
    clipPathId: t,
    props: i
  }));
}
function i_(e) {
  var t = e.clipPathId, r = e.props, n = e.pathRef, i = e.previousPointsRef, a = r.points, o = r.isAnimationActive, l = r.animationBegin, u = r.animationDuration, s = r.animationEasing, c = r.animationMatchBy, f = r.animationInterpolateFn, d = r.layout, v = Xj(n.current), p = Wl(r.onAnimationStart, r.onAnimationEnd), y = p.isAnimating, m = p.handleAnimationStart, g = p.handleAnimationEnd, x = !y, A = jj(a), b = h.useCallback((P) => P > 0 && v > 0, [v]);
  return /* @__PURE__ */ h.createElement(r_, {
    points: a,
    showLabels: x
  }, r.children, /* @__PURE__ */ h.createElement(Fl, {
    animationInput: a,
    animationIdPrefix: "recharts-line-",
    items: a,
    previousItemsRef: i,
    isAnimationActive: o,
    animationBegin: l,
    animationDuration: u,
    animationEasing: s,
    onAnimationStart: m,
    onAnimationEnd: g,
    animationInterpolateFn: f,
    animationMatchBy: c,
    shouldUpdatePreviousRef: b,
    layout: d
  }, (P, w, O) => {
    var E = y || w < 1, I = E ? A(w, v) : null;
    return /* @__PURE__ */ h.createElement(n_, {
      props: r,
      points: P,
      clipPathId: t,
      pathRef: n,
      animationElapsedTime: w,
      isAnimating: E,
      isEntrance: O,
      visibleLength: I
    });
  }), /* @__PURE__ */ h.createElement(Ol, {
    label: r.label
  }));
}
function a_(e) {
  var t = e.clipPathId, r = e.props, n = h.useRef(null), i = h.useRef(null);
  return /* @__PURE__ */ h.createElement(i_, {
    props: r,
    clipPathId: t,
    previousPointsRef: n,
    pathRef: i
  });
}
var o_ = (e, t) => {
  var r, n;
  return {
    x: (r = e.x) !== null && r !== void 0 ? r : void 0,
    y: (n = e.y) !== null && n !== void 0 ? n : void 0,
    value: e.value,
    // getValueByDataKey does not validate the output type
    errorVal: J(e.payload, t)
  };
};
class l_ extends h.Component {
  render() {
    var t = this.props, r = t.hide, n = t.dot, i = t.points, a = t.className, o = t.xAxisId, l = t.yAxisId, u = t.top, s = t.left, c = t.width, f = t.height, d = t.id, v = t.needClip, p = t.zIndex;
    if (r)
      return null;
    var y = ne("recharts-line", a), m = d, g = M5(n), x = g.r, A = g.strokeWidth, b = A1(n), P = x * 2 + A, w = v ? "url(#clipPath-".concat(b ? "" : "dots-").concat(m, ")") : void 0;
    return /* @__PURE__ */ h.createElement(Je, {
      zIndex: p
    }, /* @__PURE__ */ h.createElement(be, {
      className: y
    }, v && /* @__PURE__ */ h.createElement("defs", null, /* @__PURE__ */ h.createElement(D1, {
      clipPathId: m,
      xAxisId: o,
      yAxisId: l
    }), !b && /* @__PURE__ */ h.createElement("clipPath", {
      id: "clipPath-dots-".concat(m)
    }, /* @__PURE__ */ h.createElement("rect", {
      x: s - P / 2,
      y: u - P / 2,
      width: c + P,
      height: f + P
    }))), /* @__PURE__ */ h.createElement(I5, {
      xAxisId: o,
      yAxisId: l,
      data: i,
      dataPointFormatter: o_,
      errorBarOffset: 0
    }, /* @__PURE__ */ h.createElement(a_, {
      props: this.props,
      clipPathId: m
    }))), /* @__PURE__ */ h.createElement(cs, {
      activeDot: this.props.activeDot,
      points: i,
      mainColor: this.props.stroke,
      itemDataKey: this.props.dataKey,
      clipPath: w
    }));
  }
}
function u_(e) {
  var t = Re(e, N1), r = t.activeDot, n = t.animateNewValues, i = t.animationBegin, a = t.animationDuration, o = t.animationEasing, l = t.connectNulls, u = t.dot, s = t.hide, c = t.isAnimationActive, f = t.label, d = t.legendType, v = t.xAxisId, p = t.yAxisId, y = t.id, m = $1(t, Hj), g = Gl(v, p), x = g.needClip, A = Hl(), b = Sr(), P = Le(), w = B((k) => Fj(k, v, p, P, y));
  if (b !== "horizontal" && b !== "vertical" || w == null || A == null)
    return null;
  var O = A.height, E = A.width, I = A.x, _ = A.y;
  return /* @__PURE__ */ h.createElement(l_, Ao({}, m, {
    id: y,
    connectNulls: l,
    dot: u,
    activeDot: r,
    animateNewValues: n,
    animationBegin: i,
    animationDuration: a,
    animationEasing: o,
    isAnimationActive: c,
    hide: s,
    label: f,
    legendType: d,
    xAxisId: v,
    yAxisId: p,
    points: w,
    layout: b,
    height: O,
    width: E,
    left: I,
    top: _,
    needClip: x
  }));
}
function s_(e) {
  var t = e.layout, r = e.xAxis, n = e.yAxis, i = e.xAxisTicks, a = e.yAxisTicks, o = e.dataKey, l = e.bandSize, u = e.displayedData;
  return u.map((s, c) => {
    var f = J(s, o);
    if (t === "horizontal") {
      var d = Va({
        axis: r,
        ticks: i,
        bandSize: l,
        entry: s,
        index: c
      }), v = ve(f) ? null : n.scale.map(f);
      return {
        x: d,
        y: v ?? null,
        value: f,
        payload: s
      };
    }
    var p = ve(f) ? null : r.scale.map(f), y = Va({
      axis: n,
      ticks: a,
      bandSize: l,
      entry: s,
      index: c
    });
    return p == null || y == null ? null : {
      x: p,
      y,
      value: f,
      payload: s
    };
  }).filter(Boolean);
}
function c_(e) {
  var t = Re(e, N1), r = Le();
  return /* @__PURE__ */ h.createElement(Kl, {
    id: t.id,
    type: "line"
  }, (n) => /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(E1, {
    legendPayload: Jj(t)
  }), /* @__PURE__ */ h.createElement(e_, {
    dataKey: t.dataKey,
    data: t.data,
    stroke: t.stroke,
    strokeWidth: t.strokeWidth,
    fill: t.fill,
    name: t.name,
    hide: t.hide,
    unit: t.unit,
    formatter: t.formatter,
    tooltipType: t.tooltipType,
    id: n
  }), /* @__PURE__ */ h.createElement(C1, {
    type: "line",
    id: n,
    data: t.data,
    xAxisId: t.xAxisId,
    yAxisId: t.yAxisId,
    zAxisId: 0,
    dataKey: t.dataKey,
    hide: t.hide,
    isPanorama: r
  }), /* @__PURE__ */ h.createElement(u_, Ao({}, t, {
    id: n
  }))));
}
var hi = /* @__PURE__ */ h.memo(c_, Dn);
hi.displayName = "Line";
function Vt(e, t) {
  var r, n;
  return (r = (n = e.graphicalItems.cartesianItems.find((i) => i.id === t)) === null || n === void 0 ? void 0 : n.xAxisId) !== null && r !== void 0 ? r : p5;
}
function Yt(e, t) {
  var r, n;
  return (r = (n = e.graphicalItems.cartesianItems.find((i) => i.id === t)) === null || n === void 0 ? void 0 : n.yAxisId) !== null && r !== void 0 ? r : p5;
}
var T5 = (e, t, r) => Gt(e, "xAxis", Vt(e, t), r), D5 = (e, t, r) => Ht(e, "xAxis", Vt(e, t), r), $5 = (e, t, r) => Gt(e, "yAxis", Yt(e, t), r), N5 = (e, t, r) => Ht(e, "yAxis", Yt(e, t), r), f_ = S([X, T5, $5, D5, N5], (e, t, r, n, i) => kt(e, "xAxis") ? xr(t, n, !1) : xr(r, i, !1)), d_ = (e, t) => t, R1 = S([Ji, d_], (e, t) => e.filter((r) => r.type === "area").find((r) => r.id === t)), R5 = (e) => {
  var t = X(e), r = kt(t, "xAxis");
  return r ? "yAxis" : "xAxis";
}, v_ = (e, t) => {
  var r = R5(e);
  return r === "yAxis" ? Yt(e, t) : Vt(e, t);
}, L5 = (e, t, r) => ho(e, R5(e), v_(e, t), r), h_ = S([R1, L5], (e, t) => {
  var r;
  if (!(e == null || t == null)) {
    var n = e.stackId, i = ul(e);
    if (!(n == null || i == null)) {
      var a = (r = t[n]) === null || r === void 0 ? void 0 : r.stackedData, o = a == null ? void 0 : a.find((l) => l.key === i);
      if (o != null)
        return o.map((l) => [l[0], l[1]]);
    }
  }
}), p_ = S([R1, L5], (e, t) => {
  if (!(e == null || e.stackId == null || t == null)) {
    var r = t[e.stackId];
    if (r != null)
      return r.graphicalItems.map((n) => n.dataKey).filter(Xe);
  }
}), m_ = S([X, T5, $5, D5, N5, h_, Oh, f_, R1, Ab, p_], (e, t, r, n, i, a, o, l, u, s, c) => {
  var f = o.chartData, d = o.dataStartIndex, v = o.dataEndIndex;
  if (!(u == null || e !== "horizontal" && e !== "vertical" || t == null || r == null || n == null || i == null || n.length === 0 || i.length === 0 || l == null)) {
    var p = u.data, y;
    if (p && p.length > 0 ? y = p : y = f == null ? void 0 : f.slice(d, v + 1), y != null)
      return F_({
        layout: e,
        xAxis: t,
        yAxis: r,
        xAxisTicks: n,
        yAxisTicks: i,
        dataStartIndex: d,
        areaSettings: u,
        stackedData: a,
        displayedData: y,
        chartBaseValue: s,
        bandSize: l,
        stackDataKeys: c
      });
  }
}), y_ = ["animationElapsedTime", "isAnimating", "isEntrance", "layout", "isRange", "stroke", "connectNulls"], g_ = ["id", "baseLine"];
function pi() {
  return pi = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, pi.apply(null, arguments);
}
function C0(e, t) {
  if (e == null) return {};
  var r, n, i = b_(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function b_(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function x_(e) {
  var t, r, n = e.alpha, i = e.baseLine, a = e.points, o = e.strokeWidth, l = (t = a[0]) === null || t === void 0 ? void 0 : t.x, u = (r = a[a.length - 1]) === null || r === void 0 ? void 0 : r.x;
  if (!Y(l) || !Y(u))
    return null;
  var s = n * Math.abs(l - u), c = Math.max(...a.map((f) => f.y || 0));
  return R(i) ? c = Math.max(i, c) : i && Array.isArray(i) && i.length && (c = Math.max(...i.map((f) => f.y || 0), c)), R(c) ? /* @__PURE__ */ h.createElement("rect", {
    x: l < u ? l : l - s,
    y: 0,
    width: s,
    height: Math.floor(c + (o ? parseInt("".concat(o), 10) : 1))
  }) : null;
}
function w_(e) {
  var t, r, n = e.alpha, i = e.baseLine, a = e.points, o = e.strokeWidth, l = (t = a[0]) === null || t === void 0 ? void 0 : t.y, u = (r = a[a.length - 1]) === null || r === void 0 ? void 0 : r.y;
  if (!Y(l) || !Y(u))
    return null;
  var s = n * Math.abs(l - u), c = Math.max(...a.map((f) => f.x || 0));
  return R(i) ? c = Math.max(i, c) : i && Array.isArray(i) && i.length && (c = Math.max(...i.map((f) => f.x || 0), c)), R(c) ? /* @__PURE__ */ h.createElement("rect", {
    x: 0,
    y: l < u ? l : l - s,
    width: c + (o ? parseInt("".concat(o), 10) : 1),
    height: Math.floor(s)
  }) : null;
}
function A_(e) {
  var t = e.alpha, r = e.layout, n = e.points, i = e.baseLine, a = e.strokeWidth;
  return r === "vertical" ? /* @__PURE__ */ h.createElement(w_, {
    alpha: t,
    points: n,
    baseLine: i,
    strokeWidth: a
  }) : /* @__PURE__ */ h.createElement(x_, {
    alpha: t,
    points: n,
    baseLine: i,
    strokeWidth: a
  });
}
function P_(e) {
  var t = e.animationElapsedTime, r = t === void 0 ? 1 : t, n = e.isAnimating, i = n === void 0 ? !1 : n, a = e.isEntrance, o = a === void 0 ? !1 : a, l = e.layout, u = e.isRange, s = e.stroke, c = e.connectNulls, f = C0(e, y_), d = l === "vertical" ? "vertical" : "horizontal", v = c ?? !1, p = c5(), y = f.id, m = f.baseLine, g = C0(f, g_), x = Qe(g), A = /* @__PURE__ */ h.createElement(xn, pi({}, f, {
    id: y,
    baseLine: m,
    connectNulls: v,
    stroke: "none",
    className: "recharts-area-area",
    layout: d
  })), b = s !== "none" && /* @__PURE__ */ h.createElement(xn, pi({}, x, {
    className: "recharts-area-curve",
    layout: d,
    type: f.type,
    connectNulls: v,
    fill: "none",
    stroke: s,
    points: f.points
  })), P = s !== "none" && u && Array.isArray(m) && /* @__PURE__ */ h.createElement(xn, pi({}, x, {
    className: "recharts-area-curve",
    layout: d,
    type: f.type,
    connectNulls: v,
    fill: "none",
    stroke: s,
    points: m
  }));
  if (o && (i || r < 1)) {
    var w;
    return /* @__PURE__ */ h.createElement(be, null, /* @__PURE__ */ h.createElement("defs", null, /* @__PURE__ */ h.createElement("clipPath", {
      id: p
    }, /* @__PURE__ */ h.createElement(A_, {
      alpha: r,
      points: (w = f.points) !== null && w !== void 0 ? w : [],
      baseLine: m,
      layout: d,
      strokeWidth: f.strokeWidth
    }))), /* @__PURE__ */ h.createElement(be, {
      clipPath: "url(#".concat(p, ")")
    }, A, b, P));
  }
  return /* @__PURE__ */ h.createElement(h.Fragment, null, A, b, P);
}
var O_ = ["id"], S_ = ["activeDot", "animationBegin", "animationDuration", "animationEasing", "connectNulls", "dot", "fill", "fillOpacity", "hide", "isAnimationActive", "legendType", "stroke", "xAxisId", "yAxisId"];
function Po() {
  return Po = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Po.apply(null, arguments);
}
function z5(e, t) {
  if (e == null) return {};
  var r, n, i = E_(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function E_(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function j0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function _n(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? j0(Object(r), !0).forEach(function(n) {
      I_(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : j0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function I_(e, t, r) {
  return (t = k_(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function k_(e) {
  var t = C_(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function C_(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var j_ = (e, t) => e == null ? [] : t === 1 ? e.flatMap((r) => r.status === "removed" ? [] : [r.next]) : e.flatMap((r) => r.status === "matched" ? [_n(_n({}, r.next), {}, {
  x: se(r.prev.x, r.next.x, t),
  y: se(r.prev.y, r.next.y, t)
})] : r.status === "added" ? [r.next] : []), B5 = {
  activeDot: !0,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  animationMatchBy: Bl,
  animationInterpolateFn: j_,
  connectNulls: !1,
  dot: !1,
  fill: "#3182bd",
  fillOpacity: 0.6,
  hide: !1,
  isAnimationActive: "auto",
  legendType: "line",
  stroke: "#3182bd",
  strokeWidth: 1,
  type: "linear",
  label: !1,
  shape: P_,
  xAxisId: 0,
  yAxisId: 0,
  zIndex: Oe.area
};
function Oo(e, t) {
  return e && e !== "none" ? e : t;
}
var __ = (e) => {
  var t = e.dataKey, r = e.name, n = e.stroke, i = e.fill, a = e.legendType, o = e.hide;
  return [{
    inactive: o,
    dataKey: t,
    type: a,
    color: Oo(n, i),
    value: Or(r, t),
    payload: e
  }];
}, M_ = /* @__PURE__ */ h.memo((e) => {
  var t = e.dataKey, r = e.data, n = e.stroke, i = e.strokeWidth, a = e.fill, o = e.name, l = e.hide, u = e.unit, s = e.formatter, c = e.tooltipType, f = e.id, d = {
    dataDefinedOnItem: r,
    getPosition: Pr,
    settings: {
      stroke: n,
      strokeWidth: i,
      fill: a,
      dataKey: t,
      nameKey: void 0,
      name: Or(o, t),
      hide: l,
      type: c,
      color: Oo(n, a),
      unit: u,
      formatter: s,
      graphicalItemId: f
    }
  };
  return /* @__PURE__ */ h.createElement(zl, {
    tooltipEntrySettings: d
  });
});
function T_(e) {
  var t = e.clipPathId, r = e.points, n = e.props, i = n.needClip, a = n.dot, o = n.dataKey, l = Qe(n);
  return /* @__PURE__ */ h.createElement(h5, {
    points: r,
    dot: a,
    className: "recharts-area-dots",
    dotClassName: "recharts-area-dot",
    dataKey: o,
    baseProps: l,
    needClip: i,
    clipPathId: t
  });
}
function D_(e) {
  var t = e.showLabels, r = e.children, n = e.points, i = n.map((a) => {
    var o, l, u = {
      x: (o = a.x) !== null && o !== void 0 ? o : 0,
      y: (l = a.y) !== null && l !== void 0 ? l : 0,
      width: 0,
      lowerWidth: 0,
      upperWidth: 0,
      height: 0
    };
    return _n(_n({}, u), {}, {
      value: a.value,
      payload: a.payload,
      parentViewBox: void 0,
      viewBox: u,
      fill: void 0
    });
  });
  return /* @__PURE__ */ h.createElement(m1, {
    value: t ? i : void 0
  }, r);
}
function $_(e) {
  var t = e.points, r = e.baseLine, n = e.needClip, i = e.clipPathId, a = e.props, o = e.animationElapsedTime, l = e.isAnimating, u = e.isEntrance, s = a.layout, c = a.type, f = a.stroke, d = a.connectNulls, v = a.isRange, p = a.shape, y = a.id, m = z5(a, O_), g = lt(m), x = _n(_n({}, g), {}, {
    id: y,
    points: t,
    connectNulls: d,
    type: c,
    baseLine: r,
    layout: s,
    stroke: f,
    isRange: v,
    animationElapsedTime: o,
    isAnimating: l,
    isEntrance: u
  });
  return /* @__PURE__ */ h.createElement(h.Fragment, null, (t == null ? void 0 : t.length) > 1 && /* @__PURE__ */ h.createElement(be, {
    clipPath: n ? "url(#clipPath-".concat(i, ")") : void 0
  }, /* @__PURE__ */ h.createElement(Ll, {
    option: p,
    DefaultShape: B5.shape,
    shapeProps: x
  })), /* @__PURE__ */ h.createElement(T_, {
    points: t,
    props: m,
    clipPathId: i
  }));
}
function N_(e, t, r) {
  if (R(e)) {
    var n = R(t) ? t : void 0;
    return se(n, e, r);
  }
  if (ve(e) || Et(e)) {
    var i = R(t) ? t : void 0;
    return se(i, 0, r);
  }
  return e;
}
function R_(e) {
  var t = e.needClip, r = e.clipPathId, n = e.props, i = e.previousPointsRef, a = e.previousBaselineRef, o = n.points, l = n.baseLine, u = n.isAnimationActive, s = n.animationBegin, c = n.animationDuration, f = n.animationEasing, d = n.animationMatchBy, v = n.animationInterpolateFn, p = h.useMemo(() => ({
    points: o,
    baseLine: l
  }), [o, l]), y = s5(p, a), m = nc(), g = Wl(n.onAnimationStart, n.onAnimationEnd), x = g.isAnimating, A = g.handleAnimationStart, b = g.handleAnimationEnd, P = y.startValue;
  if (m == null)
    return null;
  var w;
  return Array.isArray(l) && Array.isArray(P) ? w = ss(P, l, d) : Array.isArray(l) ? w = ss(null, l, d) : w = null, /* @__PURE__ */ h.createElement(Fl, {
    animationInput: p,
    animationIdPrefix: "recharts-area-",
    items: o,
    previousItemsRef: i,
    isAnimationActive: u,
    animationBegin: s,
    animationDuration: c,
    animationEasing: f,
    onAnimationStart: A,
    onAnimationEnd: b,
    animationInterpolateFn: v,
    animationMatchBy: d,
    layout: m
  }, (O, E, I) => {
    var _;
    return E === 1 ? _ = l : Array.isArray(l) ? _ = v(w, E, m) : _ = I ? l : N_(l, P, E), y.syncStepValue(_, E), /* @__PURE__ */ h.createElement(D_, {
      showLabels: !x,
      points: o
    }, n.children, /* @__PURE__ */ h.createElement($_, {
      points: O,
      baseLine: _,
      needClip: t,
      clipPathId: r,
      props: n,
      animationElapsedTime: E,
      isAnimating: x || E < 1,
      isEntrance: I
    }), /* @__PURE__ */ h.createElement(Ol, {
      label: n.label
    }));
  });
}
function L_(e) {
  var t = e.needClip, r = e.clipPathId, n = e.props, i = h.useRef(null), a = h.useRef();
  return /* @__PURE__ */ h.createElement(R_, {
    needClip: t,
    clipPathId: r,
    props: n,
    previousPointsRef: i,
    previousBaselineRef: a
  });
}
class z_ extends h.PureComponent {
  render() {
    var t = this.props, r = t.hide, n = t.dot, i = t.points, a = t.className, o = t.top, l = t.left, u = t.needClip, s = t.xAxisId, c = t.yAxisId, f = t.width, d = t.height, v = t.id, p = t.baseLine, y = t.zIndex;
    if (r)
      return null;
    var m = ne("recharts-area", a), g = v, x = M5(n), A = x.r, b = x.strokeWidth, P = A1(n), w = A * 2 + b, O = u ? "url(#clipPath-".concat(P ? "" : "dots-").concat(g, ")") : void 0;
    return /* @__PURE__ */ h.createElement(Je, {
      zIndex: y
    }, /* @__PURE__ */ h.createElement(be, {
      className: m
    }, u && /* @__PURE__ */ h.createElement("defs", null, /* @__PURE__ */ h.createElement(D1, {
      clipPathId: g,
      xAxisId: s,
      yAxisId: c
    }), !P && /* @__PURE__ */ h.createElement("clipPath", {
      id: "clipPath-dots-".concat(g)
    }, /* @__PURE__ */ h.createElement("rect", {
      x: l - w / 2,
      y: o - w / 2,
      width: f + w,
      height: d + w
    }))), /* @__PURE__ */ h.createElement(L_, {
      needClip: u,
      clipPathId: g,
      props: this.props
    })), /* @__PURE__ */ h.createElement(cs, {
      points: i,
      mainColor: Oo(this.props.stroke, this.props.fill),
      itemDataKey: this.props.dataKey,
      activeDot: this.props.activeDot,
      clipPath: O
    }), this.props.isRange && Array.isArray(p) && /* @__PURE__ */ h.createElement(cs, {
      points: p,
      mainColor: Oo(this.props.stroke, this.props.fill),
      itemDataKey: this.props.dataKey,
      activeDot: this.props.activeDot,
      clipPath: O
    }));
  }
}
function B_(e) {
  var t, r = e.activeDot, n = e.animationBegin, i = e.animationDuration, a = e.animationEasing, o = e.connectNulls, l = e.dot, u = e.fill, s = e.fillOpacity, c = e.hide, f = e.isAnimationActive, d = e.legendType, v = e.stroke, p = e.xAxisId, y = e.yAxisId, m = z5(e, S_), g = Sr(), x = C4(), A = Gl(p, y), b = A.needClip, P = Le(), w = (t = B((j) => m_(j, e.id, P))) !== null && t !== void 0 ? t : {}, O = w.points, E = w.isRange, I = w.baseLine, _ = Hl();
  if (g !== "horizontal" && g !== "vertical" || _ == null || x !== "AreaChart" && x !== "ComposedChart")
    return null;
  var k = _.height, C = _.width, $ = _.x, M = _.y;
  return !O || !O.length ? null : /* @__PURE__ */ h.createElement(z_, Po({}, m, {
    activeDot: r,
    animationBegin: n,
    animationDuration: i,
    animationEasing: a,
    baseLine: I,
    connectNulls: o,
    dot: l,
    fill: u,
    fillOpacity: s,
    height: k,
    hide: c,
    layout: g,
    isAnimationActive: f,
    isRange: E,
    legendType: d,
    needClip: b,
    points: O,
    stroke: v,
    width: C,
    left: $,
    top: M,
    xAxisId: p,
    yAxisId: y
  }));
}
var W_ = (e, t, r, n, i) => {
  var a = r ?? t;
  if (R(a))
    return a;
  var o = e === "horizontal" ? i : n, l = o.scale.domain();
  if (o.type === "number") {
    var u = Math.max(l[0], l[1]), s = Math.min(l[0], l[1]);
    return a === "dataMin" ? s : a === "dataMax" || u < 0 ? u : Math.max(Math.min(l[0], l[1]), 0);
  }
  return a === "dataMin" ? l[0] : a === "dataMax" ? l[1] : l[0];
};
function F_(e) {
  var t = e.areaSettings, r = t.connectNulls, n = t.baseValue, i = t.dataKey, a = e.stackedData, o = e.layout, l = e.chartBaseValue, u = e.xAxis, s = e.yAxis, c = e.displayedData, f = e.dataStartIndex, d = e.xAxisTicks, v = e.yAxisTicks, p = e.bandSize, y = e.stackDataKeys, m = a && a.length, g = W_(o, l, n, u, s), x = o === "horizontal", A = !1, b = c.map((w, O) => {
    var E, I, _, k;
    if (m)
      k = a[f + O];
    else {
      var C = J(w, i);
      Array.isArray(C) ? (k = C, A = !0) : k = [g, C];
    }
    var $ = (E = (I = k) === null || I === void 0 ? void 0 : I[1]) !== null && E !== void 0 ? E : null, M = J(w, i), j = m && M == null && y != null && y.length > 0 && y.every((L) => J(w, L) == null), D = $ == null || m && !r && M == null || j;
    if (x) {
      var z;
      return {
        x: Va({
          axis: u,
          ticks: d,
          bandSize: p,
          entry: w,
          index: O
        }),
        y: D ? null : (z = s.scale.map($)) !== null && z !== void 0 ? z : null,
        value: k,
        payload: w
      };
    }
    return {
      x: D ? null : (_ = u.scale.map($)) !== null && _ !== void 0 ? _ : null,
      y: Va({
        axis: s,
        ticks: v,
        bandSize: p,
        entry: w,
        index: O
      }),
      value: k,
      payload: w
    };
  }), P;
  return m || A ? P = b.map((w) => {
    var O, E = Array.isArray(w.value) ? w.value[0] : null;
    if (x) {
      var I;
      return {
        x: w.x,
        y: E != null && w.y != null && (I = s.scale.map(E)) !== null && I !== void 0 ? I : null,
        payload: w.payload
      };
    }
    return {
      x: E != null && (O = u.scale.map(E)) !== null && O !== void 0 ? O : null,
      y: w.y,
      payload: w.payload
    };
  }) : P = x ? s.scale.map(g) : u.scale.map(g), {
    points: b,
    baseLine: P ?? 0,
    isRange: A
  };
}
function K_(e) {
  var t = Re(e, B5), r = Le();
  return /* @__PURE__ */ h.createElement(Kl, {
    id: t.id,
    type: "area"
  }, (n) => /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(E1, {
    legendPayload: __(t)
  }), /* @__PURE__ */ h.createElement(M_, {
    dataKey: t.dataKey,
    data: t.data,
    stroke: t.stroke,
    strokeWidth: t.strokeWidth,
    fill: t.fill,
    name: t.name,
    hide: t.hide,
    unit: t.unit,
    formatter: t.formatter,
    tooltipType: t.tooltipType,
    id: n
  }), /* @__PURE__ */ h.createElement(C1, {
    type: "area",
    id: n,
    data: t.data,
    dataKey: t.dataKey,
    xAxisId: t.xAxisId,
    yAxisId: t.yAxisId,
    zAxisId: 0,
    stackId: Zv(t.stackId),
    hide: t.hide,
    barSize: void 0,
    baseValue: t.baseValue,
    isPanorama: r,
    connectNulls: t.connectNulls
  }), /* @__PURE__ */ h.createElement(B_, Po({}, t, {
    id: n
  }))));
}
var L1 = /* @__PURE__ */ h.memo(K_, Dn);
L1.displayName = "Area";
var U_ = "Invariant failed";
function H_(e, t) {
  throw new Error(U_);
}
var G_ = ["option"];
function V_(e, t) {
  if (e == null) return {};
  var r, n, i = Y_(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function Y_(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var z1 = gh;
function B1(e) {
  var t = e.option, r = V_(e, G_);
  return /* @__PURE__ */ h.createElement(Ll, {
    option: t,
    DefaultShape: z1,
    shapeProps: r,
    activeClassName: "recharts-active-bar",
    inActiveClassName: "recharts-inactive-bar"
  });
}
var q_ = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return (n, i) => {
    if (R(t)) return t;
    var a = R(n) || ve(n);
    return a ? t(n, i) : (a || H_(), r);
  };
}, X_ = (e, t, r) => r, Z_ = (e, t) => t, aa = S([Ji, Z_], (e, t) => e.filter((r) => r.type === "bar").find((r) => r.id === t)), Q_ = S([aa], (e) => e == null ? void 0 : e.maxBarSize), J_ = (e, t, r, n) => n, eM = S([X, Ji, Vt, Yt, X_], (e, t, r, n, i) => t.filter((a) => e === "horizontal" ? a.xAxisId === r : a.yAxisId === n).filter((a) => a.isPanorama === i).filter((a) => a.hide === !1).filter((a) => a.type === "bar")), tM = (e, t, r) => {
  var n = X(e), i = Vt(e, t), a = Yt(e, t);
  if (!(i == null || a == null))
    return n === "horizontal" ? ho(e, "yAxis", a, r) : ho(e, "xAxis", i, r);
}, rM = (e, t) => {
  var r = X(e), n = Vt(e, t), i = Yt(e, t);
  if (!(n == null || i == null))
    return r === "horizontal" ? Ad(e, "xAxis", n) : Ad(e, "yAxis", i);
}, nM = S([eM, wb, rM], Jk), iM = (e, t, r) => {
  var n, i, a = aa(e, t);
  if (a == null)
    return 0;
  var o = Vt(e, t), l = Yt(e, t);
  if (o == null || l == null)
    return 0;
  var u = X(e), s = Nh(e), c = a.maxBarSize, f = ve(c) ? s : c, d, v;
  return u === "horizontal" ? (d = Gt(e, "xAxis", o, r), v = Ht(e, "xAxis", o, r)) : (d = Gt(e, "yAxis", l, r), v = Ht(e, "yAxis", l, r)), (n = (i = xr(d, v, !0)) !== null && i !== void 0 ? i : f) !== null && n !== void 0 ? n : 0;
}, W5 = (e, t, r) => {
  var n = X(e), i = Vt(e, t), a = Yt(e, t);
  if (!(i == null || a == null)) {
    var o, l;
    return n === "horizontal" ? (o = Gt(e, "xAxis", i, r), l = Ht(e, "xAxis", i, r)) : (o = Gt(e, "yAxis", a, r), l = Ht(e, "yAxis", a, r)), xr(o, l);
  }
}, aM = S([nM, Nh, xb, Rh, iM, W5, Q_], iC), oM = (e, t, r) => {
  var n = Vt(e, t);
  if (n != null)
    return Gt(e, "xAxis", n, r);
}, lM = (e, t, r) => {
  var n = Yt(e, t);
  if (n != null)
    return Gt(e, "yAxis", n, r);
}, uM = (e, t, r) => {
  var n = Vt(e, t);
  if (n != null)
    return Ht(e, "xAxis", n, r);
}, sM = (e, t, r) => {
  var n = Yt(e, t);
  if (n != null)
    return Ht(e, "yAxis", n, r);
}, cM = S([aM, aa], oC), fM = S([tM, aa], aC), dM = S([Me, ec, oM, lM, uM, sM, cM, X, Oh, W5, fM, aa, J_], (e, t, r, n, i, a, o, l, u, s, c, f, d) => {
  var v = u.chartData, p = u.dataStartIndex, y = u.dataEndIndex;
  if (!(f == null || o == null || t == null || l !== "horizontal" && l !== "vertical" || r == null || n == null || i == null || a == null || s == null)) {
    var m = f.data, g;
    if (m != null && m.length > 0 ? g = m : g = v == null ? void 0 : v.slice(p, y + 1), g != null)
      return HM({
        layout: l,
        barSettings: f,
        pos: o,
        parentViewBox: t,
        bandSize: s,
        xAxis: r,
        yAxis: n,
        xAxisTicks: i,
        yAxisTicks: a,
        stackedData: c,
        displayedData: g,
        offset: e,
        cells: d,
        dataStartIndex: p
      });
  }
}), vM = ["index"];
function ds() {
  return ds = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ds.apply(null, arguments);
}
function hM(e, t) {
  if (e == null) return {};
  var r, n, i = pM(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function pM(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var F5 = /* @__PURE__ */ h.createContext(void 0), mM = (e) => {
  var t = h.useContext(F5);
  if (t != null)
    return t.stackId;
  if (e != null)
    return Zv(e);
}, yM = (e, t) => "recharts-bar-stack-clip-path-".concat(e, "-").concat(t), gM = (e) => {
  var t = h.useContext(F5);
  if (t != null) {
    var r = t.stackId;
    return "url(#".concat(yM(r, e), ")");
  }
}, K5 = (e) => {
  var t = e.index, r = hM(e, vM), n = gM(t);
  return /* @__PURE__ */ h.createElement(be, ds({
    className: "recharts-bar-stack-layer",
    clipPath: n
  }, r));
}, bM = ["onMouseEnter", "onMouseLeave", "onClick"], xM = ["value", "background", "tooltipPosition"], wM = ["id"], AM = ["onMouseEnter", "onClick", "onMouseLeave"];
function _0(e, t) {
  return EM(e) || SM(e, t) || OM(e, t) || PM();
}
function PM() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function OM(e, t) {
  if (e) {
    if (typeof e == "string") return M0(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? M0(e, t) : void 0;
  }
}
function M0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function SM(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function EM(e) {
  if (Array.isArray(e)) return e;
}
function Ar() {
  return Ar = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Ar.apply(null, arguments);
}
function T0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function _e(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? T0(Object(r), !0).forEach(function(n) {
      IM(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : T0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function IM(e, t, r) {
  return (t = kM(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function kM(e) {
  var t = CM(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function CM(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function So(e, t) {
  if (e == null) return {};
  var r, n, i = jM(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function jM(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var _M = (e) => {
  var t = e.dataKey, r = e.name, n = e.fill, i = e.legendType, a = e.hide;
  return [{
    inactive: a,
    dataKey: t,
    type: i,
    color: n,
    value: Or(r, t),
    payload: e
  }];
}, MM = /* @__PURE__ */ h.memo((e) => {
  var t = e.dataKey, r = e.stroke, n = e.strokeWidth, i = e.fill, a = e.name, o = e.hide, l = e.unit, u = e.formatter, s = e.tooltipType, c = e.id, f = {
    dataDefinedOnItem: void 0,
    getPosition: Pr,
    settings: {
      stroke: r,
      strokeWidth: n,
      fill: i,
      dataKey: t,
      nameKey: void 0,
      name: Or(a, t),
      hide: o,
      type: s,
      color: i,
      unit: l,
      formatter: u,
      graphicalItemId: c
    }
  };
  return /* @__PURE__ */ h.createElement(zl, {
    tooltipEntrySettings: f
  });
});
function TM(e) {
  var t = B(wr), r = e.data, n = e.dataKey, i = e.background, a = e.allOtherBarProps, o = a.onMouseEnter, l = a.onMouseLeave, u = a.onClick, s = So(a, bM), c = P1(o, n, a.id), f = O1(l), d = S1(u, n, a.id);
  if (!i || r == null)
    return null;
  var v = Gr(i);
  return /* @__PURE__ */ h.createElement(Je, {
    zIndex: lC(i, Oe.barBackground)
  }, r.map((p, y) => {
    p.value;
    var m = p.background;
    p.tooltipPosition;
    var g = So(p, xM);
    if (!m)
      return null;
    var x = c(p, p.originalDataIndex), A = f(p, p.originalDataIndex), b = d(p, p.originalDataIndex), P = _e(_e(_e(_e(_e({
      option: i,
      isActive: String(p.originalDataIndex) === t
    }, g), {}, {
      // @ts-expect-error backgroundProps is contributing unknown props
      fill: "#eee"
    }, m), v), Wo(s, p, y)), {}, {
      onMouseEnter: x,
      onMouseLeave: A,
      onClick: b,
      dataKey: n,
      index: y,
      className: "recharts-bar-background-rectangle"
    });
    return /* @__PURE__ */ h.createElement(B1, Ar({
      key: "background-bar-".concat(y)
    }, P));
  }));
}
function DM(e) {
  var t = e.showLabels, r = e.children, n = e.rects, i = n == null ? void 0 : n.map((a) => {
    var o = {
      x: a.x,
      y: a.y,
      width: a.width,
      lowerWidth: a.width,
      upperWidth: a.width,
      height: a.height
    };
    return _e(_e({}, o), {}, {
      value: a.value,
      payload: a.payload,
      parentViewBox: a.parentViewBox,
      viewBox: o,
      fill: a.fill
    });
  });
  return /* @__PURE__ */ h.createElement(m1, {
    value: t ? i : void 0
  }, r);
}
function $M(e) {
  var t = e.shape, r = e.activeBar, n = e.baseProps, i = e.entry, a = e.index, o = e.dataKey, l = B(wr), u = B(s1), s = r && String(i.originalDataIndex) === l && (u == null || o === u), c = l != null && (String(i.originalDataIndex) !== l || u != null && o !== u), f = h.useState(!1), d = _0(f, 2), v = d[0], p = d[1], y = h.useState(!1), m = _0(y, 2), g = m[0], x = m[1];
  h.useEffect(() => {
    var E;
    return s ? (p(!0), E = requestAnimationFrame(() => {
      x(!0);
    })) : (x(!1), c && p(!1)), () => {
      cancelAnimationFrame(E);
    };
  }, [s, c]);
  var A = h.useCallback(() => {
    s || p(!1);
  }, [s]), b = s && g, P = s || v, w;
  s ? r === !0 ? w = t : w = r : w = t;
  var O = /* @__PURE__ */ h.createElement(B1, Ar({}, n, {
    name: String(n.name)
  }, i, {
    isActive: b,
    option: w,
    index: a,
    dataKey: o,
    animationElapsedTime: e.animationElapsedTime,
    isAnimating: e.isAnimating,
    isEntrance: e.isEntrance,
    onTransitionEnd: A
  }));
  return P ? /* @__PURE__ */ h.createElement(Je, {
    zIndex: Oe.activeBar
  }, /* @__PURE__ */ h.createElement(K5, {
    index: i.originalDataIndex
  }, O)) : O;
}
function NM(e) {
  var t = e.shape, r = e.baseProps, n = e.entry, i = e.index, a = e.dataKey;
  return /* @__PURE__ */ h.createElement(B1, Ar({}, r, {
    name: String(r.name)
  }, n, {
    isActive: !1,
    option: t,
    index: i,
    dataKey: a,
    animationElapsedTime: e.animationElapsedTime,
    isAnimating: e.isAnimating,
    isEntrance: e.isEntrance
  }));
}
function RM(e) {
  var t, r = e.data, n = e.props, i = e.animationElapsedTime, a = e.isAnimating, o = e.isEntrance, l = (t = Qe(n)) !== null && t !== void 0 ? t : {}, u = l.id, s = So(l, wM), c = n.shape, f = n.dataKey, d = n.activeBar, v = n.onMouseEnter, p = n.onClick, y = n.onMouseLeave, m = So(n, AM), g = P1(v, f, u), x = O1(y), A = S1(p, f, u);
  return r ? /* @__PURE__ */ h.createElement(h.Fragment, null, r.map((b, P) => /* @__PURE__ */ h.createElement(K5, Ar({
    index: b.originalDataIndex,
    key: "rectangle-".concat(b == null ? void 0 : b.x, "-").concat(b == null ? void 0 : b.y, "-").concat(b == null ? void 0 : b.value, "-").concat(P),
    className: "recharts-bar-rectangle"
  }, Wo(m, b, P), {
    onMouseEnter: g(b, b.originalDataIndex),
    onMouseLeave: x(b, b.originalDataIndex),
    onClick: A(b, b.originalDataIndex)
  }), d ? /* @__PURE__ */ h.createElement($M, {
    shape: c,
    activeBar: d,
    baseProps: s,
    entry: b,
    index: P,
    dataKey: f,
    animationElapsedTime: i,
    isAnimating: a,
    isEntrance: o
  }) : (
    /*
     * If the `activeBar` prop is falsy, then let's call the variant without hooks.
     * Using the `selectActiveTooltipIndex` selector is usually fast
     * but in charts with large-ish amount of data even the few nanoseconds add up to a noticeable jank.
     * If the activeBar is false then we don't need to know which index is active - because we won't use it anyway.
     * So let's just skip the hooks altogether. That way, React can skip rendering the component,
     * and can skip the tree reconciliation for its children too.
     * Because we can't call hooks conditionally, we need to have a separate component for that.
     */
    /* @__PURE__ */ h.createElement(NM, {
      shape: c,
      baseProps: s,
      entry: b,
      index: P,
      dataKey: f,
      animationElapsedTime: i,
      isAnimating: a,
      isEntrance: o
    })
  )))) : null;
}
var LM = (e, t, r) => e == null ? [] : t === 1 ? e.flatMap((n) => n.status === "removed" ? [] : [n.next]) : e.flatMap((n) => {
  if (n.status === "removed")
    return r === "horizontal" ? [_e(_e({}, n.prev), {}, {
      height: se(n.prev.height, 0, t),
      y: se(n.prev.y, n.prev.y + n.prev.height, t)
    })] : [_e(_e({}, n.prev), {}, {
      width: se(n.prev.width, 0, t)
    })];
  if (n.status === "matched")
    return [_e(_e({}, n.next), {}, {
      x: se(n.prev.x, n.next.x, t),
      y: se(n.prev.y, n.next.y, t),
      width: se(n.prev.width, n.next.width, t),
      height: se(n.prev.height, n.next.height, t)
    })];
  var i = n.next;
  return r === "horizontal" ? [_e(_e({}, i), {}, {
    height: se(0, i.height, t),
    y: se(i.stackedBarStart, i.y, t)
  })] : [_e(_e({}, i), {}, {
    width: se(0, i.width, t),
    x: se(i.stackedBarStart, i.x, t)
  })];
});
function zM(e) {
  var t = e.props, r = e.previousRectanglesRef, n = t.data, i = t.isAnimationActive, a = t.animationBegin, o = t.animationDuration, l = t.animationEasing, u = t.animationInterpolateFn, s = t.layout, c = Wl(t.onAnimationStart, t.onAnimationEnd), f = c.isAnimating, d = c.handleAnimationStart, v = c.handleAnimationEnd;
  return /* @__PURE__ */ h.createElement(DM, {
    showLabels: !f,
    rects: n
  }, /* @__PURE__ */ h.createElement(Fl, {
    animationInput: n,
    animationIdPrefix: "recharts-bar-",
    items: n,
    previousItemsRef: r,
    isAnimationActive: i,
    animationBegin: a,
    animationDuration: o,
    animationEasing: l,
    onAnimationStart: d,
    onAnimationEnd: v,
    animationInterpolateFn: u,
    animationMatchBy: t.animationMatchBy,
    layout: s
  }, (p, y, m) => /* @__PURE__ */ h.createElement(be, null, /* @__PURE__ */ h.createElement(RM, {
    props: t,
    data: p,
    animationElapsedTime: y,
    isAnimating: f || y < 1,
    isEntrance: m
  }))), /* @__PURE__ */ h.createElement(Ol, {
    label: t.label
  }), t.children);
}
function BM(e) {
  var t = h.useRef(null);
  return /* @__PURE__ */ h.createElement(zM, {
    previousRectanglesRef: t,
    props: e
  });
}
var U5 = 0, WM = (e, t) => {
  var r = Array.isArray(e.value) ? e.value[1] : e.value;
  return {
    x: e.x,
    y: e.y,
    value: r,
    // getValueByDataKey does not validate the output type
    errorVal: J(e, t)
  };
};
class FM extends h.PureComponent {
  render() {
    var t = this.props, r = t.hide, n = t.data, i = t.dataKey, a = t.className, o = t.xAxisId, l = t.yAxisId, u = t.needClip, s = t.background, c = t.id;
    if (r || n == null)
      return null;
    var f = ne("recharts-bar", a), d = c;
    return /* @__PURE__ */ h.createElement(be, {
      className: f,
      id: c
    }, u && /* @__PURE__ */ h.createElement("defs", null, /* @__PURE__ */ h.createElement(D1, {
      clipPathId: d,
      xAxisId: o,
      yAxisId: l
    })), /* @__PURE__ */ h.createElement(be, {
      className: "recharts-bar-rectangles",
      clipPath: u ? "url(#clipPath-".concat(d, ")") : void 0
    }, /* @__PURE__ */ h.createElement(TM, {
      data: n,
      dataKey: i,
      background: s,
      allOtherBarProps: this.props
    }), /* @__PURE__ */ h.createElement(BM, this.props)));
  }
}
var KM = {
  activeBar: !1,
  animationBegin: 0,
  animationDuration: 400,
  animationEasing: "ease",
  animationInterpolateFn: LM,
  animationMatchBy: I1,
  background: !1,
  hide: !1,
  isAnimationActive: "auto",
  label: !1,
  legendType: "rect",
  minPointSize: U5,
  shape: z1,
  xAxisId: 0,
  yAxisId: 0,
  zIndex: Oe.bar
};
function UM(e) {
  var t = e.xAxisId, r = e.yAxisId, n = e.hide, i = e.legendType, a = e.minPointSize, o = e.activeBar, l = e.animationBegin, u = e.animationDuration, s = e.animationEasing, c = e.isAnimationActive, f = Gl(t, r), d = f.needClip, v = Sr(), p = Le(), y = w1(e.children, ia), m = B((A) => dM(A, e.id, p, y));
  if (v !== "vertical" && v !== "horizontal")
    return null;
  var g, x = m == null ? void 0 : m[0];
  return x == null || x.height == null || x.width == null ? g = 0 : g = v === "vertical" ? x.height / 2 : x.width / 2, /* @__PURE__ */ h.createElement(I5, {
    xAxisId: t,
    yAxisId: r,
    data: m,
    dataPointFormatter: WM,
    errorBarOffset: g
  }, /* @__PURE__ */ h.createElement(FM, Ar({}, e, {
    layout: v,
    needClip: d,
    data: m,
    xAxisId: t,
    yAxisId: r,
    hide: n,
    legendType: i,
    minPointSize: a,
    activeBar: o,
    animationBegin: l,
    animationDuration: u,
    animationEasing: s,
    isAnimationActive: c
  })));
}
function HM(e) {
  var t = e.layout, r = e.barSettings, n = r.dataKey, i = r.minPointSize, a = r.hasCustomShape, o = e.pos, l = e.bandSize, u = e.xAxis, s = e.yAxis, c = e.xAxisTicks, f = e.yAxisTicks, d = e.stackedData, v = e.displayedData, p = e.offset, y = e.cells, m = e.parentViewBox, g = e.dataStartIndex, x = t === "horizontal" ? s : u, A = d ? x.scale.domain() : null, b = n7({
    numericAxis: x
  }), P = x.scale.map(b);
  return v.map((w, O) => {
    var E, I, _, k, C, $;
    if (d) {
      var M = d[O + g];
      if (M == null)
        return null;
      E = Q6(M, A);
    } else
      E = J(w, n), Array.isArray(E) || (E = [b, E]);
    var j = q_(i, U5)(E[1], O);
    if (t === "horizontal") {
      var D, z = s.scale.map(E[0]), L = s.scale.map(E[1]);
      if (z == null || L == null)
        return null;
      I = Sf({
        axis: u,
        ticks: c,
        bandSize: l,
        offset: o.offset,
        entry: w,
        index: O
      }), _ = (D = L ?? z) !== null && D !== void 0 ? D : void 0, k = o.size;
      var K = z - L;
      if (C = Et(K) ? 0 : K, $ = {
        x: I,
        y: p.top,
        width: k,
        height: p.height
      }, Math.abs(j) > 0 && Math.abs(C) < Math.abs(j)) {
        var U = Ne(C || j) * (Math.abs(j) - Math.abs(C));
        _ -= U, C += U;
      }
    } else {
      var ee = u.scale.map(E[0]), ie = u.scale.map(E[1]);
      if (ee == null || ie == null)
        return null;
      if (I = ee, _ = Sf({
        axis: s,
        ticks: f,
        bandSize: l,
        offset: o.offset,
        entry: w,
        index: O
      }), k = ie - ee, C = o.size, $ = {
        x: p.left,
        y: _,
        width: p.width,
        height: C
      }, Math.abs(j) > 0 && Math.abs(k) < Math.abs(j)) {
        var Z = Ne(k || j) * (Math.abs(j) - Math.abs(k));
        k += Z;
      }
    }
    if (I == null || _ == null || k == null || C == null || !a && (k === 0 || C === 0))
      return null;
    var Se = _e(_e({}, w), {}, {
      stackedBarStart: P,
      x: I,
      y: _,
      width: k,
      height: C,
      value: d ? E : E[1],
      payload: w,
      background: $,
      tooltipPosition: {
        x: I + k / 2,
        y: _ + C / 2
      },
      parentViewBox: m,
      originalDataIndex: O
    }, y && y[O] && y[O].props);
    return Se;
  }).filter(Boolean);
}
function GM(e) {
  var t = Re(e, KM), r = mM(t.stackId), n = Le();
  return /* @__PURE__ */ h.createElement(Kl, {
    id: t.id,
    type: "bar"
  }, (i) => /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(E1, {
    legendPayload: _M(t)
  }), /* @__PURE__ */ h.createElement(MM, {
    dataKey: t.dataKey,
    stroke: t.stroke,
    strokeWidth: t.strokeWidth,
    fill: t.fill,
    name: t.name,
    hide: t.hide,
    unit: t.unit,
    formatter: t.formatter,
    tooltipType: t.tooltipType,
    id: i
  }), /* @__PURE__ */ h.createElement(C1, {
    type: "bar",
    id: i,
    data: void 0,
    xAxisId: t.xAxisId,
    yAxisId: t.yAxisId,
    zAxisId: 0,
    dataKey: t.dataKey,
    stackId: r,
    hide: t.hide,
    barSize: t.barSize,
    minPointSize: t.minPointSize,
    maxBarSize: t.maxBarSize,
    isPanorama: n,
    hasCustomShape: t.shape != null && t.shape !== z1
  }), /* @__PURE__ */ h.createElement(Je, {
    zIndex: t.zIndex
  }, /* @__PURE__ */ h.createElement(UM, Ar({}, t, {
    id: i
  })))));
}
var H5 = /* @__PURE__ */ h.memo(GM, Dn);
H5.displayName = "Bar";
var VM = ["domain", "range"], YM = ["domain", "range"];
function D0(e, t) {
  if (e == null) return {};
  var r, n, i = qM(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function qM(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function $0(e, t) {
  return e === t ? !0 : Array.isArray(e) && e.length === 2 && Array.isArray(t) && t.length === 2 ? e[0] === t[0] && e[1] === t[1] : !1;
}
function G5(e, t) {
  if (e === t)
    return !0;
  var r = e.domain, n = e.range, i = D0(e, VM), a = t.domain, o = t.range, l = D0(t, YM);
  return !$0(r, a) || !$0(n, o) ? !1 : Dn(i, l);
}
var XM = ["type"], ZM = ["dangerouslySetInnerHTML", "ticks", "scale"], QM = ["id", "scale"];
function vs() {
  return vs = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, vs.apply(null, arguments);
}
function N0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function R0(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? N0(Object(r), !0).forEach(function(n) {
      JM(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : N0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function JM(e, t, r) {
  return (t = eT(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function eT(e) {
  var t = tT(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function tT(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function hs(e, t) {
  if (e == null) return {};
  var r, n, i = rT(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function rT(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function nT(e) {
  var t = le(), r = h.useRef(null), n = nc(), i = e.type, a = hs(e, XM), o = ol(n, "xAxis", i), l = h.useMemo(() => {
    if (o != null)
      return R0(R0({}, a), {}, {
        type: o
      });
  }, [a, o]);
  return h.useLayoutEffect(() => {
    l != null && (r.current === null ? t(Mk(l)) : r.current !== l && t(Tk({
      prev: r.current,
      next: l
    })), r.current = l);
  }, [l, t]), h.useLayoutEffect(() => () => {
    r.current && (t(Dk(r.current)), r.current = null);
  }, [t]), null;
}
var iT = (e) => {
  var t = e.xAxisId, r = e.className, n = e.height, i = e.label, a = h.useRef(null), o = h.useRef(null), l = B(ec), u = Le(), s = le(), c = "xAxis", f = B((g) => i4(g, c, t, u)), d = B((g) => t4(g, t)), v = B((g) => oP(g, t)), p = B((g) => _p(g, t));
  if (h.useLayoutEffect(() => {
    if (!(n !== "auto" || !d || Pl(i) || /* @__PURE__ */ h.isValidElement(i) || p == null)) {
      var g = a.current;
      if (g) {
        var x = g.getCalculatedHeight();
        Math.round(d.height) !== Math.round(x) && s(zk({
          id: t,
          height: x
        }));
      }
    }
  }, [
    // The dependency on cartesianAxisRef.current is not needed because useLayoutEffect will run after every render.
    // The ref will be populated by then.
    // To re-run this effect when ticks change, we can depend on the ticks array from the store.
    f,
    d,
    s,
    i,
    t,
    n,
    p
  ]), d == null || v == null || p == null)
    return null;
  e.dangerouslySetInnerHTML, e.ticks, e.scale;
  var y = hs(e, ZM);
  p.id, p.scale;
  var m = hs(p, QM);
  return /* @__PURE__ */ h.createElement(_1, vs({}, y, m, {
    ref: a,
    labelRef: o,
    x: v.x,
    y: v.y,
    width: d.width,
    height: d.height,
    className: ne("recharts-".concat(c, " ").concat(c), r),
    viewBox: l,
    ticks: f,
    axisType: c,
    axisId: t
  }));
}, aT = {
  allowDataOverflow: Ce.allowDataOverflow,
  allowDecimals: Ce.allowDecimals,
  allowDuplicatedCategory: Ce.allowDuplicatedCategory,
  angle: Ce.angle,
  axisLine: nr.axisLine,
  height: Ce.height,
  hide: !1,
  includeHidden: Ce.includeHidden,
  interval: Ce.interval,
  label: !1,
  minTickGap: Ce.minTickGap,
  mirror: Ce.mirror,
  orientation: Ce.orientation,
  padding: Ce.padding,
  reversed: Ce.reversed,
  scale: Ce.scale,
  tick: Ce.tick,
  tickCount: Ce.tickCount,
  tickLine: nr.tickLine,
  tickSize: nr.tickSize,
  type: Ce.type,
  niceTicks: Ce.niceTicks,
  xAxisId: 0
}, oT = (e) => {
  var t = Re(e, aT);
  return /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(nT, {
    allowDataOverflow: t.allowDataOverflow,
    allowDecimals: t.allowDecimals,
    allowDuplicatedCategory: t.allowDuplicatedCategory,
    angle: t.angle,
    dataKey: t.dataKey,
    domain: t.domain,
    height: t.height,
    hide: t.hide,
    id: t.xAxisId,
    includeHidden: t.includeHidden,
    interval: t.interval,
    minTickGap: t.minTickGap,
    mirror: t.mirror,
    name: t.name,
    orientation: t.orientation,
    padding: t.padding,
    reversed: t.reversed,
    scale: t.scale,
    tick: t.tick,
    tickCount: t.tickCount,
    tickFormatter: t.tickFormatter,
    ticks: t.ticks,
    type: t.type,
    unit: t.unit,
    niceTicks: t.niceTicks
  }), /* @__PURE__ */ h.createElement(iT, t));
}, W1 = /* @__PURE__ */ h.memo(oT, G5);
W1.displayName = "XAxis";
var lT = ["type"], uT = ["dangerouslySetInnerHTML", "ticks", "scale"], sT = ["id", "scale"];
function ps() {
  return ps = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ps.apply(null, arguments);
}
function L0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function z0(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? L0(Object(r), !0).forEach(function(n) {
      cT(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : L0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function cT(e, t, r) {
  return (t = fT(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function fT(e) {
  var t = dT(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function dT(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ms(e, t) {
  if (e == null) return {};
  var r, n, i = vT(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function vT(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function hT(e) {
  var t = le(), r = h.useRef(null), n = nc(), i = e.type, a = ms(e, lT), o = ol(n, "yAxis", i), l = h.useMemo(() => {
    if (o != null)
      return z0(z0({}, a), {}, {
        type: o
      });
  }, [o, a]);
  return h.useLayoutEffect(() => {
    l != null && (r.current === null ? t($k(l)) : r.current !== l && t(Nk({
      prev: r.current,
      next: l
    })), r.current = l);
  }, [l, t]), h.useLayoutEffect(() => () => {
    r.current && (t(Rk(r.current)), r.current = null);
  }, [t]), null;
}
function pT(e) {
  var t = e.yAxisId, r = e.className, n = e.width, i = e.label, a = h.useRef(null), o = h.useRef(null), l = B(ec), u = Le(), s = le(), c = "yAxis", f = B((g) => r4(g, t)), d = B((g) => uP(g, t)), v = B((g) => i4(g, c, t, u)), p = B((g) => Mp(g, t));
  if (h.useLayoutEffect(() => {
    if (!(n !== "auto" || !f || Pl(i) || /* @__PURE__ */ h.isValidElement(i) || p == null)) {
      var g = a.current;
      if (g) {
        var x = g.getCalculatedWidth();
        Math.round(f.width) !== Math.round(x) && s(Lk({
          id: t,
          width: x
        }));
      }
    }
  }, [
    // The dependency on cartesianAxisRef.current is not needed because useLayoutEffect will run after every render.
    // The ref will be populated by then.
    // To re-run this effect when ticks change, we can depend on the ticks array from the store.
    v,
    f,
    s,
    i,
    t,
    n,
    p
  ]), f == null || d == null || p == null)
    return null;
  e.dangerouslySetInnerHTML, e.ticks, e.scale;
  var y = ms(e, uT);
  p.id, p.scale;
  var m = ms(p, sT);
  return /* @__PURE__ */ h.createElement(_1, ps({}, y, m, {
    ref: a,
    labelRef: o,
    x: d.x,
    y: d.y,
    tickTextProps: n === "auto" ? {
      width: void 0
    } : {
      width: n
    },
    width: f.width,
    height: f.height,
    className: ne("recharts-".concat(c, " ").concat(c), r),
    viewBox: l,
    ticks: v,
    axisType: c,
    axisId: t
  }));
}
var mT = {
  allowDataOverflow: je.allowDataOverflow,
  allowDecimals: je.allowDecimals,
  allowDuplicatedCategory: je.allowDuplicatedCategory,
  angle: je.angle,
  axisLine: nr.axisLine,
  hide: !1,
  includeHidden: je.includeHidden,
  interval: je.interval,
  label: !1,
  minTickGap: je.minTickGap,
  mirror: je.mirror,
  orientation: je.orientation,
  padding: je.padding,
  reversed: je.reversed,
  scale: je.scale,
  tick: je.tick,
  tickCount: je.tickCount,
  tickLine: nr.tickLine,
  tickSize: nr.tickSize,
  type: je.type,
  niceTicks: je.niceTicks,
  width: je.width,
  yAxisId: 0
}, yT = (e) => {
  var t = Re(e, mT);
  return /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(hT, {
    interval: t.interval,
    id: t.yAxisId,
    scale: t.scale,
    type: t.type,
    domain: t.domain,
    allowDataOverflow: t.allowDataOverflow,
    dataKey: t.dataKey,
    allowDuplicatedCategory: t.allowDuplicatedCategory,
    allowDecimals: t.allowDecimals,
    tickCount: t.tickCount,
    padding: t.padding,
    includeHidden: t.includeHidden,
    reversed: t.reversed,
    ticks: t.ticks,
    width: t.width,
    orientation: t.orientation,
    mirror: t.mirror,
    hide: t.hide,
    unit: t.unit,
    name: t.name,
    angle: t.angle,
    minTickGap: t.minTickGap,
    tick: t.tick,
    tickFormatter: t.tickFormatter,
    niceTicks: t.niceTicks
  }), /* @__PURE__ */ h.createElement(pT, t));
}, mi = /* @__PURE__ */ h.memo(yT, G5);
mi.displayName = "YAxis";
var gT = (e, t) => t, F1 = S([gT, X, Uh, ze, A4, vr, CO, Me], NO);
function bT(e) {
  return "getBBox" in e.currentTarget && typeof e.currentTarget.getBBox == "function";
}
function K1(e) {
  var t = e.currentTarget.getBoundingClientRect(), r, n;
  if (bT(e)) {
    var i = e.currentTarget.getBBox();
    r = i.width > 0 ? t.width / i.width : 1, n = i.height > 0 ? t.height / i.height : 1;
  } else {
    var a = e.currentTarget;
    r = a.offsetWidth > 0 ? t.width / a.offsetWidth : 1, n = a.offsetHeight > 0 ? t.height / a.offsetHeight : 1;
  }
  var o = (l, u) => ({
    /*
     * Here it's important to use:
     * - event.clientX and event.clientY to get the mouse position relative to the viewport, including scroll.
     * - pageX and pageY are not used because they are relative to the whole document, and ignore scroll.
     * - rect.left and rect.top are used to get the position of the chart relative to the viewport.
     * - offsetX and offsetY are not used because they are relative to the offset parent
     *  which may or may not be the same as the clientX and clientY, depending on the position of the chart in the DOM
     *  and surrounding element styles. CSS position: relative, absolute, fixed, will change the offset parent.
     * - scaleX and scaleY are necessary for when the chart element is scaled using CSS `transform: scale(N)`.
     */
    relativeX: Math.round((l - t.left) / r),
    relativeY: Math.round((u - t.top) / n)
  });
  return "touches" in e ? Array.from(e.touches).map((l) => o(l.clientX, l.clientY)) : o(e.clientX, e.clientY);
}
var V5 = ut("mouseClick"), Y5 = Li();
Y5.startListening({
  actionCreator: V5,
  effect: (e, t) => {
    var r = e.payload, n = F1(t.getState(), K1(r));
    (n == null ? void 0 : n.activeIndex) != null && t.dispatch(OP({
      activeIndex: n.activeIndex,
      activeDataKey: void 0,
      activeCoordinate: n.activeCoordinate
    }));
  }
});
var ys = ut("mouseMove"), q5 = Li(), dn = null, Mr = null, xu = null;
q5.startListening({
  actionCreator: ys,
  effect: (e, t) => {
    var r = e.payload, n = t.getState(), i = n.eventSettings, a = i.throttleDelay, o = i.throttledEvents, l = o === "all" || (o == null ? void 0 : o.includes("mousemove"));
    dn !== null && (cancelAnimationFrame(dn), dn = null), Mr !== null && (typeof a != "number" || !l) && (clearTimeout(Mr), Mr = null), xu = K1(r);
    var u = () => {
      var s = t.getState(), c = ra(s, s.tooltip.settings.shared);
      if (!xu) {
        dn = null, Mr = null;
        return;
      }
      if (c === "axis") {
        var f = F1(s, xu);
        (f == null ? void 0 : f.activeIndex) != null ? t.dispatch(d4({
          activeIndex: f.activeIndex,
          activeDataKey: void 0,
          activeCoordinate: f.activeCoordinate
        })) : t.dispatch(f4());
      }
      dn = null, Mr = null;
    };
    if (!l) {
      u();
      return;
    }
    a === "raf" ? dn = requestAnimationFrame(u) : typeof a == "number" && Mr === null && (Mr = setTimeout(u, a));
  }
});
function xT(e, t) {
  return t instanceof HTMLElement ? "HTMLElement <".concat(t.tagName, ' class="').concat(t.className, '">') : t === window ? "global.window" : e === "children" && typeof t == "object" && t !== null ? "<<CHILDREN>>" : t;
}
var B0 = {
  accessibilityLayer: !0,
  barCategoryGap: "10%",
  barGap: 4,
  barSize: void 0,
  className: void 0,
  maxBarSize: void 0,
  stackOffset: "none",
  syncId: void 0,
  syncMethod: "index",
  baseValue: void 0,
  reverseStackOrder: !1
}, X5 = qe({
  name: "rootProps",
  initialState: B0,
  reducers: {
    updateOptions: (e, t) => {
      var r;
      e.accessibilityLayer = t.payload.accessibilityLayer, e.barCategoryGap = t.payload.barCategoryGap, e.barGap = (r = t.payload.barGap) !== null && r !== void 0 ? r : B0.barGap, e.barSize = t.payload.barSize, e.maxBarSize = t.payload.maxBarSize, e.stackOffset = t.payload.stackOffset, e.syncId = t.payload.syncId, e.syncMethod = t.payload.syncMethod, e.className = t.payload.className, e.baseValue = t.payload.baseValue, e.reverseStackOrder = t.payload.reverseStackOrder;
    }
  }
}), wT = X5.reducer, AT = X5.actions.updateOptions, PT = null, OT = {
  updatePolarOptions: (e, t) => e === null ? t.payload : (e.startAngle = t.payload.startAngle, e.endAngle = t.payload.endAngle, e.cx = t.payload.cx, e.cy = t.payload.cy, e.innerRadius = t.payload.innerRadius, e.outerRadius = t.payload.outerRadius, e)
}, Z5 = qe({
  name: "polarOptions",
  initialState: PT,
  reducers: OT
}), ST = Z5.actions.updatePolarOptions, ET = Z5.reducer, Q5 = ut("keyDown"), J5 = ut("focus"), em = ut("blur"), Vl = Li(), vn = null, Tr = null, Aa = null;
Vl.startListening({
  actionCreator: Q5,
  effect: (e, t) => {
    Aa = e.payload, vn !== null && (cancelAnimationFrame(vn), vn = null);
    var r = t.getState(), n = r.eventSettings, i = n.throttleDelay, a = n.throttledEvents, o = a === "all" || a.includes("keydown");
    Tr !== null && (typeof i != "number" || !o) && (clearTimeout(Tr), Tr = null);
    var l = () => {
      try {
        var u = t.getState(), s = u.rootProps.accessibilityLayer !== !1;
        if (!s)
          return;
        var c = u.tooltip.keyboardInteraction, f = Aa;
        if (f !== "ArrowRight" && f !== "ArrowLeft" && f !== "Enter")
          return;
        var d = fi(c, Qr(u), Cn(u), jn(u)), v = d == null ? -1 : Number(d), p = !Number.isFinite(v) || v < 0, y = vr(u), m = Qr(u), g = ra(u, u.tooltip.settings.shared);
        if (f === "Enter") {
          if (p)
            return;
          var x = yo(u, g, "hover", String(c.index));
          t.dispatch(mo({
            active: !c.active,
            activeIndex: c.index,
            activeCoordinate: x
          }));
          return;
        }
        var A = vP(u), b = A === "left-to-right" ? 1 : -1, P = f === "ArrowRight" ? 1 : -1, w;
        if (p) {
          var O = Cn(u), E = jn(u), I = P * b, _ = (j) => ({
            active: !1,
            index: String(j),
            dataKey: void 0,
            graphicalItemId: void 0,
            coordinate: void 0
          });
          if (w = -1, I > 0) {
            for (var k = 0; k < m.length; k++)
              if (fi(_(k), m, O, E) != null) {
                w = k;
                break;
              }
          } else
            for (var C = m.length - 1; C >= 0; C--)
              if (fi(_(C), m, O, E) != null) {
                w = C;
                break;
              }
          if (w < 0)
            return;
        } else {
          w = v + P * b;
          var $ = (y == null ? void 0 : y.length) || m.length;
          if ($ === 0 || w >= $ || w < 0)
            return;
        }
        var M = yo(u, g, "hover", String(w));
        t.dispatch(mo({
          active: !0,
          activeIndex: w.toString(),
          activeCoordinate: M
        }));
      } finally {
        vn = null, Tr = null;
      }
    };
    if (!o) {
      l();
      return;
    }
    i === "raf" ? vn = requestAnimationFrame(l) : typeof i == "number" && Tr === null && (l(), Aa = null, Tr = setTimeout(() => {
      Aa ? l() : (Tr = null, vn = null);
    }, i));
  }
});
Vl.startListening({
  actionCreator: J5,
  effect: (e, t) => {
    var r = t.getState(), n = r.rootProps.accessibilityLayer !== !1;
    if (n) {
      var i = r.tooltip.keyboardInteraction;
      if (!i.active && i.index == null) {
        var a = "0", o = ra(r, r.tooltip.settings.shared), l = yo(r, o, "hover", String(a));
        t.dispatch(mo({
          active: !0,
          activeIndex: a,
          activeCoordinate: l
        }));
      }
    }
  }
});
Vl.startListening({
  actionCreator: em,
  effect: (e, t) => {
    var r = t.getState(), n = r.rootProps.accessibilityLayer !== !1;
    if (n) {
      var i = r.tooltip.keyboardInteraction;
      i.active && t.dispatch(mo({
        active: !1,
        activeIndex: i.index,
        activeCoordinate: i.coordinate
      }));
    }
  }
});
function tm(e) {
  e.persist();
  var t = e.currentTarget;
  return new Proxy(e, {
    get: (r, n) => {
      if (n === "currentTarget")
        return t;
      var i = Reflect.get(r, n);
      return typeof i == "function" ? i.bind(r) : i;
    }
  });
}
var st = ut("externalEvent"), rm = Li(), Pa = /* @__PURE__ */ new Map(), ei = /* @__PURE__ */ new Map(), wu = /* @__PURE__ */ new Map();
rm.startListening({
  actionCreator: st,
  effect: (e, t) => {
    var r = e.payload, n = r.handler, i = r.reactEvent;
    if (n != null) {
      var a = i.type, o = tm(i);
      wu.set(a, {
        handler: n,
        reactEvent: o
      });
      var l = Pa.get(a);
      l !== void 0 && (cancelAnimationFrame(l), Pa.delete(a));
      var u = t.getState(), s = u.eventSettings, c = s.throttleDelay, f = s.throttledEvents, d = f, v = d === "all" || (d == null ? void 0 : d.includes(a)), p = ei.get(a);
      p !== void 0 && (typeof c != "number" || !v) && (clearTimeout(p), ei.delete(a));
      var y = () => {
        var x = wu.get(a);
        try {
          if (!x)
            return;
          var A = x.handler, b = x.reactEvent, P = t.getState(), w = {
            activeCoordinate: hO(P),
            activeDataKey: s1(P),
            activeIndex: wr(P),
            activeLabel: S4(P),
            activeTooltipIndex: wr(P),
            isTooltipActive: pO(P)
          };
          A && A(w, b);
        } finally {
          Pa.delete(a), ei.delete(a), wu.delete(a);
        }
      };
      if (!v) {
        y();
        return;
      }
      if (c === "raf") {
        var m = requestAnimationFrame(y);
        Pa.set(a, m);
      } else if (typeof c == "number") {
        if (!ei.has(a)) {
          y();
          var g = setTimeout(y, c);
          ei.set(a, g);
        }
      } else
        y();
    }
  }
});
var IT = S([Fn], (e) => e.tooltipItemPayloads), kT = S([IT, (e, t) => t, (e, t, r) => r], (e, t, r) => {
  if (t != null) {
    var n = e.find((a) => a.settings.graphicalItemId === r);
    if (n != null) {
      var i = n.getPosition;
      if (i != null)
        return i(t);
    }
  }
}), nm = ut("touchMove"), im = Li(), Dr = null, hr = null, W0 = null, ti = null;
im.startListening({
  actionCreator: nm,
  effect: (e, t) => {
    var r = e.payload;
    if (!(r.touches == null || r.touches.length === 0)) {
      ti = tm(r);
      var n = t.getState(), i = n.eventSettings, a = i.throttleDelay, o = i.throttledEvents, l = o === "all" || o.includes("touchmove");
      Dr !== null && (cancelAnimationFrame(Dr), Dr = null), hr !== null && (typeof a != "number" || !l) && (clearTimeout(hr), hr = null), W0 = Array.from(r.touches).map((s) => K1({
        clientX: s.clientX,
        clientY: s.clientY,
        currentTarget: r.currentTarget
      }));
      var u = () => {
        if (ti != null) {
          var s = t.getState(), c = ra(s, s.tooltip.settings.shared);
          if (c === "axis") {
            var f, d = (f = W0) === null || f === void 0 ? void 0 : f[0];
            if (d == null) {
              Dr = null, hr = null;
              return;
            }
            var v = F1(s, d);
            (v == null ? void 0 : v.activeIndex) != null && t.dispatch(d4({
              activeIndex: v.activeIndex,
              activeDataKey: void 0,
              activeCoordinate: v.activeCoordinate
            }));
          } else if (c === "item") {
            var p, y = ti.touches[0];
            if (document.elementFromPoint == null || y == null)
              return;
            var m = document.elementFromPoint(y.clientX, y.clientY);
            if (!m || !m.getAttribute)
              return;
            var g = m.getAttribute(Jv), x = (p = m.getAttribute(eh)) !== null && p !== void 0 ? p : void 0, A = on(s).find((w) => w.id === x);
            if (g == null || A == null || x == null)
              return;
            var b = A.dataKey, P = kT(s, g, x);
            t.dispatch(c4({
              activeDataKey: b,
              activeIndex: g,
              activeCoordinate: P,
              activeGraphicalItemId: x
            }));
          }
          Dr = null, hr = null;
        }
      };
      if (!l) {
        u();
        return;
      }
      a === "raf" ? Dr = requestAnimationFrame(u) : typeof a == "number" && hr === null && (u(), ti = null, hr = setTimeout(() => {
        ti ? u() : (hr = null, Dr = null);
      }, a));
    }
  }
});
var U1 = {
  throttleDelay: "raf",
  throttledEvents: ["mousemove", "touchmove", "pointermove", "scroll", "wheel"]
}, am = qe({
  name: "eventSettings",
  initialState: U1,
  reducers: {
    setEventSettings: (e, t) => {
      t.payload.throttleDelay != null && (e.throttleDelay = t.payload.throttleDelay), t.payload.throttledEvents != null && (e.throttledEvents = te(t.payload.throttledEvents));
    }
  }
}), CT = am.actions.setEventSettings, jT = am.reducer, _T = xv({
  brush: uC,
  cartesianAxis: Bk,
  chartData: fS,
  errorBars: Mj,
  eventSettings: jT,
  graphicalItems: KI,
  layout: V6,
  legend: G7,
  options: oS,
  polarAxis: XE,
  polarOptions: ET,
  referenceElements: dC,
  renderedTicks: LC,
  rootProps: wT,
  tooltip: SP,
  zIndex: qO
}), MT = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Chart";
  return g6({
    reducer: _T,
    // redux-toolkit v1 types are unhappy with the preloadedState type. Remove the `as any` when bumping to v2
    preloadedState: t,
    // @ts-expect-error redux-toolkit v1 types are unhappy with the middleware array. Remove this comment when bumping to v2
    middleware: (n) => {
      var i;
      return n({
        serializableCheck: !1,
        immutableCheck: !["commonjs", "es6", "production"].includes((i = "es6") !== null && i !== void 0 ? i : "")
      }).concat([Y5.middleware, q5.middleware, Vl.middleware, rm.middleware, im.middleware]);
    },
    /*
     * I can't find out how to satisfy typescript here.
     * We return `EnhancerArray<[StoreEnhancer<{}, {}>, StoreEnhancer]>` from this function,
     * but the types say we should return `EnhancerArray<StoreEnhancer<{}, {}>`.
     * Looks like it's badly inferred generics, but it won't allow me to provide the correct type manually either.
     * So let's just ignore the error for now.
     */
    // @ts-expect-error mismatched generics
    enhancers: (n) => {
      var i = n;
      return typeof n == "function" && (i = n()), i.concat($v({
        type: "raf"
      }));
    },
    devTools: {
      serialize: {
        replacer: xT
      },
      name: "recharts-".concat(r)
    }
  });
};
function om(e) {
  var t = e.preloadedState, r = e.children, n = e.reduxStoreName, i = Le(), a = h.useRef(null);
  if (i)
    return r;
  a.current == null && (a.current = MT(t, n));
  var o = Gs;
  return /* @__PURE__ */ h.createElement(h8, {
    context: o,
    store: a.current
  }, r);
}
function TT(e) {
  var t = e.layout, r = e.margin, n = le(), i = Le();
  return h.useEffect(() => {
    i || (n(U6(t)), n(K6(r)));
  }, [n, i, t, r]), null;
}
var lm = /* @__PURE__ */ h.memo(TT, Dn);
function um(e) {
  var t = le();
  return h.useEffect(() => {
    t(AT(e));
  }, [t, e]), null;
}
var DT = (e) => {
  var t = le();
  return h.useEffect(() => {
    t(CT(e));
  }, [t, e]), null;
}, sm = /* @__PURE__ */ h.memo(DT, Dn);
function F0(e) {
  var t = e.zIndex, r = e.isPanorama, n = h.useRef(null), i = le();
  return h.useLayoutEffect(() => (n.current && i(VO({
    zIndex: t,
    element: n.current,
    isPanorama: r
  })), () => {
    i(YO({
      zIndex: t,
      isPanorama: r
    }));
  }), [i, t, r]), /* @__PURE__ */ h.createElement("g", {
    tabIndex: -1,
    ref: n,
    className: "recharts-zIndex-layer_".concat(t)
  });
}
function K0(e) {
  var t = e.children, r = e.isPanorama, n = B(LO);
  if (!n || n.length === 0)
    return t;
  var i = n.filter((o) => o < 0), a = n.filter((o) => o > 0);
  return /* @__PURE__ */ h.createElement(h.Fragment, null, i.map((o) => /* @__PURE__ */ h.createElement(F0, {
    key: o,
    zIndex: o,
    isPanorama: r
  })), t, a.map((o) => /* @__PURE__ */ h.createElement(F0, {
    key: o,
    zIndex: o,
    isPanorama: r
  })));
}
var $T = ["children"];
function NT(e, t) {
  if (e == null) return {};
  var r, n, i = RT(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function RT(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Eo() {
  return Eo = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Eo.apply(null, arguments);
}
var LT = {
  width: "100%",
  height: "100%",
  /*
   * display: block is necessary here because the default for an SVG is display: inline,
   * which in some browsers (Chrome) adds a little bit of extra space above and below the SVG
   * to make space for the descender of letters like "g" and "y". This throws off the height calculation
   * and causes the container to grow indefinitely on each render with responsive=true.
   * Display: block removes that extra space.
   *
   * Interestingly, Firefox does not have this problem, but it doesn't hurt to add the style anyway.
   */
  display: "block"
}, zT = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = ah(), n = oh(), i = dh();
  if (!Kt(r) || !Kt(n))
    return null;
  var a = e.children, o = e.otherAttributes, l = e.title, u = e.desc, s, c;
  return o != null && (typeof o.tabIndex == "number" ? s = o.tabIndex : s = i ? 0 : void 0, typeof o.role == "string" ? c = o.role : c = i ? "application" : void 0), /* @__PURE__ */ h.createElement(w3, Eo({}, o, {
    title: l,
    desc: u,
    role: c,
    tabIndex: s,
    width: r,
    height: n,
    style: LT,
    ref: t
  }), a);
}), BT = (e) => {
  var t = e.children, r = B(nl);
  if (!r)
    return null;
  var n = r.width, i = r.height, a = r.y, o = r.x;
  return /* @__PURE__ */ h.createElement(w3, {
    width: n,
    height: i,
    x: o,
    y: a
  }, t);
}, U0 = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = e.children, n = NT(e, $T), i = Le();
  return i ? /* @__PURE__ */ h.createElement(BT, null, /* @__PURE__ */ h.createElement(K0, {
    isPanorama: !0
  }, r)) : /* @__PURE__ */ h.createElement(zT, Eo({
    ref: t
  }, n), /* @__PURE__ */ h.createElement(K0, {
    isPanorama: !1
  }, r));
});
function WT(e, t) {
  return HT(e) || UT(e, t) || KT(e, t) || FT();
}
function FT() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function KT(e, t) {
  if (e) {
    if (typeof e == "string") return H0(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? H0(e, t) : void 0;
  }
}
function H0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function UT(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function HT(e) {
  if (Array.isArray(e)) return e;
}
function GT() {
  var e = le(), t = h.useState(null), r = WT(t, 2), n = r[0], i = r[1], a = B(s7);
  return h.useEffect(() => {
    if (n != null) {
      var o = n.getBoundingClientRect(), l = o.width / n.offsetWidth;
      Y(l) && l !== a && e(G6(l));
    }
  }, [n, e, a]), i;
}
function G0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function VT(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? G0(Object(r), !0).forEach(function(n) {
      YT(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : G0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function YT(e, t, r) {
  return (t = qT(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function qT(e) {
  var t = XT(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function XT(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function br() {
  return br = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, br.apply(null, arguments);
}
function Io(e, t) {
  return eD(e) || JT(e, t) || QT(e, t) || ZT();
}
function ZT() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function QT(e, t) {
  if (e) {
    if (typeof e == "string") return V0(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? V0(e, t) : void 0;
  }
}
function V0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function JT(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, i, a, o, l = [], u = !0, s = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (c) {
      s = !0, i = c;
    } finally {
      try {
        if (!u && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (s) throw i;
      }
    }
    return l;
  }
}
function eD(e) {
  if (Array.isArray(e)) return e;
}
var tD = () => (xS(), null);
function ko(e) {
  if (typeof e == "number")
    return e;
  if (typeof e == "string") {
    var t = parseFloat(e);
    if (!Number.isNaN(t))
      return t;
  }
  return 0;
}
var rD = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r, n, i = h.useRef(null), a = h.useState({
    containerWidth: ko((r = e.style) === null || r === void 0 ? void 0 : r.width),
    containerHeight: ko((n = e.style) === null || n === void 0 ? void 0 : n.height)
  }), o = Io(a, 2), l = o[0], u = o[1], s = h.useCallback((f, d) => {
    u((v) => {
      var p = Math.round(f), y = Math.round(d);
      return v.containerWidth === p && v.containerHeight === y ? v : {
        containerWidth: p,
        containerHeight: y
      };
    });
  }, []), c = h.useCallback((f) => {
    if (typeof t == "function" && t(f), i.current != null && (i.current.disconnect(), i.current = null), f != null && typeof ResizeObserver < "u") {
      var d = f.getBoundingClientRect(), v = d.width, p = d.height;
      s(v, p);
      var y = (g) => {
        var x = g[0];
        if (x != null) {
          var A = x.contentRect, b = A.width, P = A.height;
          s(b, P);
        }
      }, m = new ResizeObserver(y);
      m.observe(f), i.current = m;
    }
  }, [t, s]);
  return h.useEffect(() => () => {
    var f = i.current;
    f != null && f.disconnect();
  }, [s]), /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(Bi, {
    width: l.containerWidth,
    height: l.containerHeight
  }), /* @__PURE__ */ h.createElement("div", br({
    ref: c
  }, e)));
}), nD = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = e.width, n = e.height, i = h.useState({
    containerWidth: ko(r),
    containerHeight: ko(n)
  }), a = Io(i, 2), o = a[0], l = a[1], u = h.useCallback((c, f) => {
    l((d) => {
      var v = Math.round(c), p = Math.round(f);
      return d.containerWidth === v && d.containerHeight === p ? d : {
        containerWidth: v,
        containerHeight: p
      };
    });
  }, []), s = h.useCallback((c) => {
    if (typeof t == "function" && t(c), c != null) {
      var f = c.getBoundingClientRect(), d = f.width, v = f.height;
      u(d, v);
    }
  }, [t, u]);
  return /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(Bi, {
    width: o.containerWidth,
    height: o.containerHeight
  }), /* @__PURE__ */ h.createElement("div", br({
    ref: s
  }, e)));
}), iD = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = e.width, n = e.height;
  return /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(Bi, {
    width: r,
    height: n
  }), /* @__PURE__ */ h.createElement("div", br({
    ref: t
  }, e)));
}), aD = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = e.width, n = e.height;
  return typeof r == "string" || typeof n == "string" ? /* @__PURE__ */ h.createElement(nD, br({}, e, {
    ref: t
  })) : typeof r == "number" && typeof n == "number" ? /* @__PURE__ */ h.createElement(iD, br({}, e, {
    width: r,
    height: n,
    ref: t
  })) : /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(Bi, {
    width: r,
    height: n
  }), /* @__PURE__ */ h.createElement("div", br({
    ref: t
  }, e)));
});
function oD(e) {
  return e ? rD : aD;
}
var lD = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = e.children, n = e.className, i = e.height, a = e.onClick, o = e.onContextMenu, l = e.onDoubleClick, u = e.onMouseDown, s = e.onMouseEnter, c = e.onMouseLeave, f = e.onMouseMove, d = e.onMouseUp, v = e.onTouchEnd, p = e.onTouchMove, y = e.onTouchStart, m = e.style, g = e.width, x = e.responsive, A = e.dispatchTouchEvents, b = A === void 0 ? !0 : A, P = h.useRef(null), w = le(), O = h.useState(null), E = Io(O, 2), I = E[0], _ = E[1], k = h.useState(null), C = Io(k, 2), $ = C[0], M = C[1], j = GT(), D = tc(), z = (D == null ? void 0 : D.width) > 0 ? D.width : g, L = (D == null ? void 0 : D.height) > 0 ? D.height : i, K = h.useCallback((H) => {
    j(H), typeof t == "function" && t(H), _(H), M(H), H != null && (P.current = H);
  }, [j, t, _, M]), U = h.useCallback((H) => {
    w(V5(H)), w(st({
      handler: a,
      reactEvent: H
    }));
  }, [w, a]), ee = h.useCallback((H) => {
    w(ys(H)), w(st({
      handler: s,
      reactEvent: H
    }));
  }, [w, s]), ie = h.useCallback((H) => {
    w(f4()), w(st({
      handler: c,
      reactEvent: H
    }));
  }, [w, c]), Z = h.useCallback((H) => {
    w(ys(H)), w(st({
      handler: f,
      reactEvent: H
    }));
  }, [w, f]), Se = h.useCallback(() => {
    w(J5());
  }, [w]), Ee = h.useCallback(() => {
    w(em());
  }, [w]), wt = h.useCallback((H) => {
    w(Q5(H.key));
  }, [w]), At = h.useCallback((H) => {
    w(st({
      handler: o,
      reactEvent: H
    }));
  }, [w, o]), Hn = h.useCallback((H) => {
    w(st({
      handler: l,
      reactEvent: H
    }));
  }, [w, l]), W = h.useCallback((H) => {
    w(st({
      handler: u,
      reactEvent: H
    }));
  }, [w, u]), V = h.useCallback((H) => {
    w(st({
      handler: d,
      reactEvent: H
    }));
  }, [w, d]), G = h.useCallback((H) => {
    w(st({
      handler: y,
      reactEvent: H
    }));
  }, [w, y]), T = h.useCallback((H) => {
    b && w(nm(H)), w(st({
      handler: p,
      reactEvent: H
    }));
  }, [w, b, p]), Ue = h.useCallback((H) => {
    w(st({
      handler: v,
      reactEvent: H
    }));
  }, [w, v]), ae = oD(x);
  return /* @__PURE__ */ h.createElement(D4.Provider, {
    value: I
  }, /* @__PURE__ */ h.createElement(ny.Provider, {
    value: $
  }, /* @__PURE__ */ h.createElement(ae, {
    width: z ?? (m == null ? void 0 : m.width),
    height: L ?? (m == null ? void 0 : m.height),
    className: ne("recharts-wrapper", n),
    style: VT({
      position: "relative",
      cursor: "default",
      width: z,
      height: L
    }, m),
    onClick: U,
    onContextMenu: At,
    onDoubleClick: Hn,
    onFocus: Se,
    onBlur: Ee,
    onKeyDown: wt,
    onMouseDown: W,
    onMouseEnter: ee,
    onMouseLeave: ie,
    onMouseMove: Z,
    onMouseUp: V,
    onTouchEnd: Ue,
    onTouchMove: T,
    onTouchStart: G,
    ref: K
  }, /* @__PURE__ */ h.createElement(tD, null), r)));
}), uD = ["width", "height", "responsive", "children", "className", "style", "compact", "title", "desc"];
function sD(e, t) {
  if (e == null) return {};
  var r, n, i = cD(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function cD(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var cm = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = e.width, n = e.height, i = e.responsive, a = e.children, o = e.className, l = e.style, u = e.compact, s = e.title, c = e.desc, f = sD(e, uD), d = Qe(f);
  return u ? /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(Bi, {
    width: r,
    height: n
  }), /* @__PURE__ */ h.createElement(U0, {
    otherAttributes: d,
    title: s,
    desc: c
  }, a)) : /* @__PURE__ */ h.createElement(lD, {
    className: o,
    style: l,
    width: r,
    height: n,
    responsive: i ?? !1,
    onClick: e.onClick,
    onMouseLeave: e.onMouseLeave,
    onMouseEnter: e.onMouseEnter,
    onMouseMove: e.onMouseMove,
    onMouseDown: e.onMouseDown,
    onMouseUp: e.onMouseUp,
    onContextMenu: e.onContextMenu,
    onDoubleClick: e.onDoubleClick,
    onTouchStart: e.onTouchStart,
    onTouchMove: e.onTouchMove,
    onTouchEnd: e.onTouchEnd
  }, /* @__PURE__ */ h.createElement(U0, {
    otherAttributes: d,
    title: s,
    desc: c,
    ref: t
  }, /* @__PURE__ */ h.createElement(bC, null, a)));
});
function gs() {
  return gs = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, gs.apply(null, arguments);
}
function Y0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function fD(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Y0(Object(r), !0).forEach(function(n) {
      dD(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Y0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function dD(e, t, r) {
  return (t = vD(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function vD(e) {
  var t = hD(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function hD(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var pD = {
  top: 5,
  right: 5,
  bottom: 5,
  left: 5
}, mD = fD({
  accessibilityLayer: !0,
  barCategoryGap: "10%",
  barGap: 4,
  layout: "horizontal",
  margin: pD,
  responsive: !1,
  reverseStackOrder: !1,
  stackOffset: "none",
  syncMethod: "index"
}, U1), yD = /* @__PURE__ */ h.forwardRef(function(t, r) {
  var n, i = Re(t.categoricalChartProps, mD), a = t.chartName, o = t.defaultTooltipEventType, l = t.validateTooltipEventTypes, u = t.tooltipPayloadSearcher, s = t.categoricalChartProps, c = {
    chartName: a,
    defaultTooltipEventType: o,
    validateTooltipEventTypes: l,
    tooltipPayloadSearcher: u,
    eventEmitter: void 0
  };
  return /* @__PURE__ */ h.createElement(om, {
    preloadedState: {
      options: c
    },
    reduxStoreName: (n = s.id) !== null && n !== void 0 ? n : a
  }, /* @__PURE__ */ h.createElement(y5, {
    chartData: s.data
  }), /* @__PURE__ */ h.createElement(lm, {
    layout: i.layout,
    margin: i.margin
  }), /* @__PURE__ */ h.createElement(sm, {
    throttleDelay: i.throttleDelay,
    throttledEvents: i.throttledEvents
  }), /* @__PURE__ */ h.createElement(um, {
    baseValue: i.baseValue,
    accessibilityLayer: i.accessibilityLayer,
    barCategoryGap: i.barCategoryGap,
    maxBarSize: i.maxBarSize,
    stackOffset: i.stackOffset,
    barGap: i.barGap,
    barSize: i.barSize,
    syncId: i.syncId,
    syncMethod: i.syncMethod,
    className: i.className,
    reverseStackOrder: i.reverseStackOrder
  }), /* @__PURE__ */ h.createElement(cm, gs({}, i, {
    ref: r
  })));
});
function gD(e) {
  var t = le();
  return h.useEffect(() => {
    t(ST(e));
  }, [t, e]), null;
}
var bD = ["layout"];
function bs() {
  return bs = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, bs.apply(null, arguments);
}
function xD(e, t) {
  if (e == null) return {};
  var r, n, i = wD(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function wD(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function q0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function AD(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? q0(Object(r), !0).forEach(function(n) {
      PD(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : q0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function PD(e, t, r) {
  return (t = OD(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function OD(e) {
  var t = SD(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function SD(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ED = {
  top: 5,
  right: 5,
  bottom: 5,
  left: 5
}, fm = AD({
  accessibilityLayer: !0,
  stackOffset: "none",
  barCategoryGap: "10%",
  barGap: 4,
  margin: ED,
  reverseStackOrder: !1,
  syncMethod: "index",
  layout: "radial",
  responsive: !1,
  cx: "50%",
  cy: "50%",
  innerRadius: 0,
  outerRadius: "80%"
}, U1), ID = /* @__PURE__ */ h.forwardRef(function(t, r) {
  var n, i = Re(t.categoricalChartProps, fm), a = i.layout, o = xD(i, bD), l = t.chartName, u = t.defaultTooltipEventType, s = t.validateTooltipEventTypes, c = t.tooltipPayloadSearcher, f = {
    chartName: l,
    defaultTooltipEventType: u,
    validateTooltipEventTypes: s,
    tooltipPayloadSearcher: c,
    eventEmitter: void 0
  };
  return /* @__PURE__ */ h.createElement(om, {
    preloadedState: {
      options: f
    },
    reduxStoreName: (n = i.id) !== null && n !== void 0 ? n : l
  }, /* @__PURE__ */ h.createElement(y5, {
    chartData: i.data
  }), /* @__PURE__ */ h.createElement(lm, {
    layout: a,
    margin: i.margin
  }), /* @__PURE__ */ h.createElement(sm, {
    throttleDelay: i.throttleDelay,
    throttledEvents: i.throttledEvents
  }), /* @__PURE__ */ h.createElement(um, {
    baseValue: void 0,
    accessibilityLayer: i.accessibilityLayer,
    barCategoryGap: i.barCategoryGap,
    maxBarSize: i.maxBarSize,
    stackOffset: i.stackOffset,
    barGap: i.barGap,
    barSize: i.barSize,
    syncId: i.syncId,
    syncMethod: i.syncMethod,
    className: i.className,
    reverseStackOrder: i.reverseStackOrder
  }), /* @__PURE__ */ h.createElement(gD, {
    cx: i.cx,
    cy: i.cy,
    startAngle: i.startAngle,
    endAngle: i.endAngle,
    innerRadius: i.innerRadius,
    outerRadius: i.outerRadius
  }), /* @__PURE__ */ h.createElement(cm, bs({}, o, {
    ref: r
  })));
});
function X0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Z0(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? X0(Object(r), !0).forEach(function(n) {
      kD(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : X0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function kD(e, t, r) {
  return (t = CD(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function CD(e) {
  var t = jD(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function jD(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var _D = ["item"], MD = Z0(Z0({}, fm), {}, {
  layout: "centric",
  startAngle: 0,
  endAngle: 360
}), TD = /* @__PURE__ */ h.forwardRef((e, t) => {
  var r = Re(e, MD);
  return /* @__PURE__ */ h.createElement(ID, {
    chartName: "PieChart",
    defaultTooltipEventType: "item",
    validateTooltipEventTypes: _D,
    tooltipPayloadSearcher: N4,
    categoricalChartProps: r,
    ref: t
  });
}), DD = ["axis"], dm = /* @__PURE__ */ h.forwardRef((e, t) => /* @__PURE__ */ h.createElement(yD, {
  chartName: "ComposedChart",
  defaultTooltipEventType: "axis",
  validateTooltipEventTypes: DD,
  tooltipPayloadSearcher: N4,
  categoricalChartProps: e,
  ref: t
})), ce = 1e-6, vm = 1e-12, Q = Math.PI, vt = Q / 2, Q0 = Q / 4, yt = Q * 2, qt = 180 / Q, nt = Q / 180, me = Math.abs, $D = Math.atan, Ti = Math.atan2, ye = Math.cos, ge = Math.sin, ND = Math.sign || function(e) {
  return e > 0 ? 1 : e < 0 ? -1 : 0;
}, Cr = Math.sqrt;
function RD(e) {
  return e > 1 ? 0 : e < -1 ? Q : Math.acos(e);
}
function tn(e) {
  return e > 1 ? vt : e < -1 ? -vt : Math.asin(e);
}
function ht() {
}
function Co(e, t) {
  e && e3.hasOwnProperty(e.type) && e3[e.type](e, t);
}
var J0 = {
  Feature: function(e, t) {
    Co(e.geometry, t);
  },
  FeatureCollection: function(e, t) {
    for (var r = e.features, n = -1, i = r.length; ++n < i; ) Co(r[n].geometry, t);
  }
}, e3 = {
  Sphere: function(e, t) {
    t.sphere();
  },
  Point: function(e, t) {
    e = e.coordinates, t.point(e[0], e[1], e[2]);
  },
  MultiPoint: function(e, t) {
    for (var r = e.coordinates, n = -1, i = r.length; ++n < i; ) e = r[n], t.point(e[0], e[1], e[2]);
  },
  LineString: function(e, t) {
    xs(e.coordinates, t, 0);
  },
  MultiLineString: function(e, t) {
    for (var r = e.coordinates, n = -1, i = r.length; ++n < i; ) xs(r[n], t, 0);
  },
  Polygon: function(e, t) {
    t3(e.coordinates, t);
  },
  MultiPolygon: function(e, t) {
    for (var r = e.coordinates, n = -1, i = r.length; ++n < i; ) t3(r[n], t);
  },
  GeometryCollection: function(e, t) {
    for (var r = e.geometries, n = -1, i = r.length; ++n < i; ) Co(r[n], t);
  }
};
function xs(e, t, r) {
  var n = -1, i = e.length - r, a;
  for (t.lineStart(); ++n < i; ) a = e[n], t.point(a[0], a[1], a[2]);
  t.lineEnd();
}
function t3(e, t) {
  var r = -1, n = e.length;
  for (t.polygonStart(); ++r < n; ) xs(e[r], t, 1);
  t.polygonEnd();
}
function mn(e, t) {
  e && J0.hasOwnProperty(e.type) ? J0[e.type](e, t) : Co(e, t);
}
function ws(e) {
  return [Ti(e[1], e[0]), tn(e[2])];
}
function Mn(e) {
  var t = e[0], r = e[1], n = ye(r);
  return [n * ye(t), n * ge(t), ge(r)];
}
function Oa(e, t) {
  return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function jo(e, t) {
  return [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
}
function Au(e, t) {
  e[0] += t[0], e[1] += t[1], e[2] += t[2];
}
function Sa(e, t) {
  return [e[0] * t, e[1] * t, e[2] * t];
}
function As(e) {
  var t = Cr(e[0] * e[0] + e[1] * e[1] + e[2] * e[2]);
  e[0] /= t, e[1] /= t, e[2] /= t;
}
function Ps(e, t) {
  function r(n, i) {
    return n = e(n, i), t(n[0], n[1]);
  }
  return e.invert && t.invert && (r.invert = function(n, i) {
    return n = t.invert(n, i), n && e.invert(n[0], n[1]);
  }), r;
}
function Os(e, t) {
  return me(e) > Q && (e -= Math.round(e / yt) * yt), [e, t];
}
Os.invert = Os;
function LD(e, t, r) {
  return (e %= yt) ? t || r ? Ps(n3(e), i3(t, r)) : n3(e) : t || r ? i3(t, r) : Os;
}
function r3(e) {
  return function(t, r) {
    return t += e, me(t) > Q && (t -= Math.round(t / yt) * yt), [t, r];
  };
}
function n3(e) {
  var t = r3(e);
  return t.invert = r3(-e), t;
}
function i3(e, t) {
  var r = ye(e), n = ge(e), i = ye(t), a = ge(t);
  function o(l, u) {
    var s = ye(u), c = ye(l) * s, f = ge(l) * s, d = ge(u), v = d * r + c * n;
    return [
      Ti(f * i - v * a, c * r - d * n),
      tn(v * i + f * a)
    ];
  }
  return o.invert = function(l, u) {
    var s = ye(u), c = ye(l) * s, f = ge(l) * s, d = ge(u), v = d * i - f * a;
    return [
      Ti(f * i + d * a, c * r + v * n),
      tn(v * r - c * n)
    ];
  }, o;
}
function zD(e, t, r, n, i, a) {
  if (r) {
    var o = ye(t), l = ge(t), u = n * r;
    i == null ? (i = t + n * yt, a = t - u / 2) : (i = a3(o, i), a = a3(o, a), (n > 0 ? i < a : i > a) && (i += n * yt));
    for (var s, c = i; n > 0 ? c > a : c < a; c -= u)
      s = ws([o, -l * ye(c), -l * ge(c)]), e.point(s[0], s[1]);
  }
}
function a3(e, t) {
  t = Mn(t), t[0] -= e, As(t);
  var r = RD(-t[1]);
  return ((-t[2] < 0 ? -r : r) + yt - ce) % yt;
}
function hm() {
  var e = [], t;
  return {
    point: function(r, n, i) {
      t.push([r, n, i]);
    },
    lineStart: function() {
      e.push(t = []);
    },
    lineEnd: ht,
    rejoin: function() {
      e.length > 1 && e.push(e.pop().concat(e.shift()));
    },
    result: function() {
      var r = e;
      return e = [], t = null, r;
    }
  };
}
function Ta(e, t) {
  return me(e[0] - t[0]) < ce && me(e[1] - t[1]) < ce;
}
function Ea(e, t, r, n) {
  this.x = e, this.z = t, this.o = r, this.e = n, this.v = !1, this.n = this.p = null;
}
function pm(e, t, r, n, i) {
  var a = [], o = [], l, u;
  if (e.forEach(function(p) {
    if (!((y = p.length - 1) <= 0)) {
      var y, m = p[0], g = p[y], x;
      if (Ta(m, g)) {
        if (!m[2] && !g[2]) {
          for (i.lineStart(), l = 0; l < y; ++l) i.point((m = p[l])[0], m[1]);
          i.lineEnd();
          return;
        }
        g[0] += 2 * ce;
      }
      a.push(x = new Ea(m, p, null, !0)), o.push(x.o = new Ea(m, null, x, !1)), a.push(x = new Ea(g, p, null, !1)), o.push(x.o = new Ea(g, null, x, !0));
    }
  }), !!a.length) {
    for (o.sort(t), o3(a), o3(o), l = 0, u = o.length; l < u; ++l)
      o[l].e = r = !r;
    for (var s = a[0], c, f; ; ) {
      for (var d = s, v = !0; d.v; ) if ((d = d.n) === s) return;
      c = d.z, i.lineStart();
      do {
        if (d.v = d.o.v = !0, d.e) {
          if (v)
            for (l = 0, u = c.length; l < u; ++l) i.point((f = c[l])[0], f[1]);
          else
            n(d.x, d.n.x, 1, i);
          d = d.n;
        } else {
          if (v)
            for (c = d.p.z, l = c.length - 1; l >= 0; --l) i.point((f = c[l])[0], f[1]);
          else
            n(d.x, d.p.x, -1, i);
          d = d.p;
        }
        d = d.o, c = d.z, v = !v;
      } while (!d.v);
      i.lineEnd();
    }
  }
}
function o3(e) {
  if (t = e.length) {
    for (var t, r = 0, n = e[0], i; ++r < t; )
      n.n = i = e[r], i.p = n, n = i;
    n.n = i = e[0], i.p = n;
  }
}
function Pu(e) {
  return me(e[0]) <= Q ? e[0] : ND(e[0]) * ((me(e[0]) + Q) % yt - Q);
}
function BD(e, t) {
  var r = Pu(t), n = t[1], i = ge(n), a = [ge(r), -ye(r), 0], o = 0, l = 0, u = new Zr();
  i === 1 ? n = vt + ce : i === -1 && (n = -vt - ce);
  for (var s = 0, c = e.length; s < c; ++s)
    if (d = (f = e[s]).length)
      for (var f, d, v = f[d - 1], p = Pu(v), y = v[1] / 2 + Q0, m = ge(y), g = ye(y), x = 0; x < d; ++x, p = b, m = w, g = O, v = A) {
        var A = f[x], b = Pu(A), P = A[1] / 2 + Q0, w = ge(P), O = ye(P), E = b - p, I = E >= 0 ? 1 : -1, _ = I * E, k = _ > Q, C = m * w;
        if (u.add(Ti(C * I * ge(_), g * O + C * ye(_))), o += k ? E + I * yt : E, k ^ p >= r ^ b >= r) {
          var $ = jo(Mn(v), Mn(A));
          As($);
          var M = jo(a, $);
          As(M);
          var j = (k ^ E >= 0 ? -1 : 1) * tn(M[2]);
          (n > j || n === j && ($[0] || $[1])) && (l += k ^ E >= 0 ? 1 : -1);
        }
      }
  return (o < -ce || o < ce && u < -vm) ^ l & 1;
}
function mm(e, t, r, n) {
  return function(i) {
    var a = t(i), o = hm(), l = t(o), u = !1, s, c, f, d = {
      point: v,
      lineStart: y,
      lineEnd: m,
      polygonStart: function() {
        d.point = g, d.lineStart = x, d.lineEnd = A, c = [], s = [];
      },
      polygonEnd: function() {
        d.point = v, d.lineStart = y, d.lineEnd = m, c = Xh(c);
        var b = BD(s, n);
        c.length ? (u || (i.polygonStart(), u = !0), pm(c, FD, b, r, i)) : b && (u || (i.polygonStart(), u = !0), i.lineStart(), r(null, null, 1, i), i.lineEnd()), u && (i.polygonEnd(), u = !1), c = s = null;
      },
      sphere: function() {
        i.polygonStart(), i.lineStart(), r(null, null, 1, i), i.lineEnd(), i.polygonEnd();
      }
    };
    function v(b, P) {
      e(b, P) && i.point(b, P);
    }
    function p(b, P) {
      a.point(b, P);
    }
    function y() {
      d.point = p, a.lineStart();
    }
    function m() {
      d.point = v, a.lineEnd();
    }
    function g(b, P) {
      f.push([b, P]), l.point(b, P);
    }
    function x() {
      l.lineStart(), f = [];
    }
    function A() {
      g(f[0][0], f[0][1]), l.lineEnd();
      var b = l.clean(), P = o.result(), w, O = P.length, E, I, _;
      if (f.pop(), s.push(f), f = null, !!O) {
        if (b & 1) {
          if (I = P[0], (E = I.length - 1) > 0) {
            for (u || (i.polygonStart(), u = !0), i.lineStart(), w = 0; w < E; ++w) i.point((_ = I[w])[0], _[1]);
            i.lineEnd();
          }
          return;
        }
        O > 1 && b & 2 && P.push(P.pop().concat(P.shift())), c.push(P.filter(WD));
      }
    }
    return d;
  };
}
function WD(e) {
  return e.length > 1;
}
function FD(e, t) {
  return ((e = e.x)[0] < 0 ? e[1] - vt - ce : vt - e[1]) - ((t = t.x)[0] < 0 ? t[1] - vt - ce : vt - t[1]);
}
const l3 = mm(
  function() {
    return !0;
  },
  KD,
  HD,
  [-Q, -vt]
);
function KD(e) {
  var t = NaN, r = NaN, n = NaN, i;
  return {
    lineStart: function() {
      e.lineStart(), i = 1;
    },
    point: function(a, o) {
      var l = a > 0 ? Q : -Q, u = me(a - t);
      me(u - Q) < ce ? (e.point(t, r = (r + o) / 2 > 0 ? vt : -vt), e.point(n, r), e.lineEnd(), e.lineStart(), e.point(l, r), e.point(a, r), i = 0) : n !== l && u >= Q && (me(t - n) < ce && (t -= n * ce), me(a - l) < ce && (a -= l * ce), r = UD(t, r, a, o), e.point(n, r), e.lineEnd(), e.lineStart(), e.point(l, r), i = 0), e.point(t = a, r = o), n = l;
    },
    lineEnd: function() {
      e.lineEnd(), t = r = NaN;
    },
    clean: function() {
      return 2 - i;
    }
  };
}
function UD(e, t, r, n) {
  var i, a, o = ge(e - r);
  return me(o) > ce ? $D((ge(t) * (a = ye(n)) * ge(r) - ge(n) * (i = ye(t)) * ge(e)) / (i * a * o)) : (t + n) / 2;
}
function HD(e, t, r, n) {
  var i;
  if (e == null)
    i = r * vt, n.point(-Q, i), n.point(0, i), n.point(Q, i), n.point(Q, 0), n.point(Q, -i), n.point(0, -i), n.point(-Q, -i), n.point(-Q, 0), n.point(-Q, i);
  else if (me(e[0] - t[0]) > ce) {
    var a = e[0] < t[0] ? Q : -Q;
    i = r * a / 2, n.point(-a, i), n.point(0, i), n.point(a, i);
  } else
    n.point(t[0], t[1]);
}
function GD(e) {
  var t = ye(e), r = 2 * nt, n = t > 0, i = me(t) > ce;
  function a(c, f, d, v) {
    zD(v, e, r, d, c, f);
  }
  function o(c, f) {
    return ye(c) * ye(f) > t;
  }
  function l(c) {
    var f, d, v, p, y;
    return {
      lineStart: function() {
        p = v = !1, y = 1;
      },
      point: function(m, g) {
        var x = [m, g], A, b = o(m, g), P = n ? b ? 0 : s(m, g) : b ? s(m + (m < 0 ? Q : -Q), g) : 0;
        if (!f && (p = v = b) && c.lineStart(), b !== v && (A = u(f, x), (!A || Ta(f, A) || Ta(x, A)) && (x[2] = 1)), b !== v)
          y = 0, b ? (c.lineStart(), A = u(x, f), c.point(A[0], A[1])) : (A = u(f, x), c.point(A[0], A[1], 2), c.lineEnd()), f = A;
        else if (i && f && n ^ b) {
          var w;
          !(P & d) && (w = u(x, f, !0)) && (y = 0, n ? (c.lineStart(), c.point(w[0][0], w[0][1]), c.point(w[1][0], w[1][1]), c.lineEnd()) : (c.point(w[1][0], w[1][1]), c.lineEnd(), c.lineStart(), c.point(w[0][0], w[0][1], 3)));
        }
        b && (!f || !Ta(f, x)) && c.point(x[0], x[1]), f = x, v = b, d = P;
      },
      lineEnd: function() {
        v && c.lineEnd(), f = null;
      },
      // Rejoin first and last segments if there were intersections and the first
      // and last points were visible.
      clean: function() {
        return y | (p && v) << 1;
      }
    };
  }
  function u(c, f, d) {
    var v = Mn(c), p = Mn(f), y = [1, 0, 0], m = jo(v, p), g = Oa(m, m), x = m[0], A = g - x * x;
    if (!A) return !d && c;
    var b = t * g / A, P = -t * x / A, w = jo(y, m), O = Sa(y, b), E = Sa(m, P);
    Au(O, E);
    var I = w, _ = Oa(O, I), k = Oa(I, I), C = _ * _ - k * (Oa(O, O) - 1);
    if (!(C < 0)) {
      var $ = Cr(C), M = Sa(I, (-_ - $) / k);
      if (Au(M, O), M = ws(M), !d) return M;
      var j = c[0], D = f[0], z = c[1], L = f[1], K;
      D < j && (K = j, j = D, D = K);
      var U = D - j, ee = me(U - Q) < ce, ie = ee || U < ce;
      if (!ee && L < z && (K = z, z = L, L = K), ie ? ee ? z + L > 0 ^ M[1] < (me(M[0] - j) < ce ? z : L) : z <= M[1] && M[1] <= L : U > Q ^ (j <= M[0] && M[0] <= D)) {
        var Z = Sa(I, (-_ + $) / k);
        return Au(Z, O), [M, ws(Z)];
      }
    }
  }
  function s(c, f) {
    var d = n ? e : Q - e, v = 0;
    return c < -d ? v |= 1 : c > d && (v |= 2), f < -d ? v |= 4 : f > d && (v |= 8), v;
  }
  return mm(o, l, a, n ? [0, -e] : [-Q, e - Q]);
}
function VD(e, t, r, n, i, a) {
  var o = e[0], l = e[1], u = t[0], s = t[1], c = 0, f = 1, d = u - o, v = s - l, p;
  if (p = r - o, !(!d && p > 0)) {
    if (p /= d, d < 0) {
      if (p < c) return;
      p < f && (f = p);
    } else if (d > 0) {
      if (p > f) return;
      p > c && (c = p);
    }
    if (p = i - o, !(!d && p < 0)) {
      if (p /= d, d < 0) {
        if (p > f) return;
        p > c && (c = p);
      } else if (d > 0) {
        if (p < c) return;
        p < f && (f = p);
      }
      if (p = n - l, !(!v && p > 0)) {
        if (p /= v, v < 0) {
          if (p < c) return;
          p < f && (f = p);
        } else if (v > 0) {
          if (p > f) return;
          p > c && (c = p);
        }
        if (p = a - l, !(!v && p < 0)) {
          if (p /= v, v < 0) {
            if (p > f) return;
            p > c && (c = p);
          } else if (v > 0) {
            if (p < c) return;
            p < f && (f = p);
          }
          return c > 0 && (e[0] = o + c * d, e[1] = l + c * v), f < 1 && (t[0] = o + f * d, t[1] = l + f * v), !0;
        }
      }
    }
  }
}
var ai = 1e9, Ia = -ai;
function YD(e, t, r, n) {
  function i(s, c) {
    return e <= s && s <= r && t <= c && c <= n;
  }
  function a(s, c, f, d) {
    var v = 0, p = 0;
    if (s == null || (v = o(s, f)) !== (p = o(c, f)) || u(s, c) < 0 ^ f > 0)
      do
        d.point(v === 0 || v === 3 ? e : r, v > 1 ? n : t);
      while ((v = (v + f + 4) % 4) !== p);
    else
      d.point(c[0], c[1]);
  }
  function o(s, c) {
    return me(s[0] - e) < ce ? c > 0 ? 0 : 3 : me(s[0] - r) < ce ? c > 0 ? 2 : 1 : me(s[1] - t) < ce ? c > 0 ? 1 : 0 : c > 0 ? 3 : 2;
  }
  function l(s, c) {
    return u(s.x, c.x);
  }
  function u(s, c) {
    var f = o(s, 1), d = o(c, 1);
    return f !== d ? f - d : f === 0 ? c[1] - s[1] : f === 1 ? s[0] - c[0] : f === 2 ? s[1] - c[1] : c[0] - s[0];
  }
  return function(s) {
    var c = s, f = hm(), d, v, p, y, m, g, x, A, b, P, w, O = {
      point: E,
      lineStart: C,
      lineEnd: $,
      polygonStart: _,
      polygonEnd: k
    };
    function E(j, D) {
      i(j, D) && c.point(j, D);
    }
    function I() {
      for (var j = 0, D = 0, z = v.length; D < z; ++D)
        for (var L = v[D], K = 1, U = L.length, ee = L[0], ie, Z, Se = ee[0], Ee = ee[1]; K < U; ++K)
          ie = Se, Z = Ee, ee = L[K], Se = ee[0], Ee = ee[1], Z <= n ? Ee > n && (Se - ie) * (n - Z) > (Ee - Z) * (e - ie) && ++j : Ee <= n && (Se - ie) * (n - Z) < (Ee - Z) * (e - ie) && --j;
      return j;
    }
    function _() {
      c = f, d = [], v = [], w = !0;
    }
    function k() {
      var j = I(), D = w && j, z = (d = Xh(d)).length;
      (D || z) && (s.polygonStart(), D && (s.lineStart(), a(null, null, 1, s), s.lineEnd()), z && pm(d, l, j, a, s), s.polygonEnd()), c = s, d = v = p = null;
    }
    function C() {
      O.point = M, v && v.push(p = []), P = !0, b = !1, x = A = NaN;
    }
    function $() {
      d && (M(y, m), g && b && f.rejoin(), d.push(f.result())), O.point = E, b && c.lineEnd();
    }
    function M(j, D) {
      var z = i(j, D);
      if (v && p.push([j, D]), P)
        y = j, m = D, g = z, P = !1, z && (c.lineStart(), c.point(j, D));
      else if (z && b) c.point(j, D);
      else {
        var L = [x = Math.max(Ia, Math.min(ai, x)), A = Math.max(Ia, Math.min(ai, A))], K = [j = Math.max(Ia, Math.min(ai, j)), D = Math.max(Ia, Math.min(ai, D))];
        VD(L, K, e, t, r, n) ? (b || (c.lineStart(), c.point(L[0], L[1])), c.point(K[0], K[1]), z || c.lineEnd(), w = !1) : z && (c.lineStart(), c.point(j, D), w = !1);
      }
      x = j, A = D, b = z;
    }
    return O;
  };
}
const Ss = (e) => e;
var Ou = new Zr(), Es = new Zr(), ym, gm, Is, ks, Qt = {
  point: ht,
  lineStart: ht,
  lineEnd: ht,
  polygonStart: function() {
    Qt.lineStart = qD, Qt.lineEnd = ZD;
  },
  polygonEnd: function() {
    Qt.lineStart = Qt.lineEnd = Qt.point = ht, Ou.add(me(Es)), Es = new Zr();
  },
  result: function() {
    var e = Ou / 2;
    return Ou = new Zr(), e;
  }
};
function qD() {
  Qt.point = XD;
}
function XD(e, t) {
  Qt.point = bm, ym = Is = e, gm = ks = t;
}
function bm(e, t) {
  Es.add(ks * e - Is * t), Is = e, ks = t;
}
function ZD() {
  bm(ym, gm);
}
var Tn = 1 / 0, _o = Tn, Di = -Tn, Mo = Di, To = {
  point: QD,
  lineStart: ht,
  lineEnd: ht,
  polygonStart: ht,
  polygonEnd: ht,
  result: function() {
    var e = [[Tn, _o], [Di, Mo]];
    return Di = Mo = -(_o = Tn = 1 / 0), e;
  }
};
function QD(e, t) {
  e < Tn && (Tn = e), e > Di && (Di = e), t < _o && (_o = t), t > Mo && (Mo = t);
}
var Cs = 0, js = 0, oi = 0, Do = 0, $o = 0, gn = 0, _s = 0, Ms = 0, li = 0, xm, wm, $t, Nt, ct = {
  point: rn,
  lineStart: u3,
  lineEnd: s3,
  polygonStart: function() {
    ct.lineStart = t$, ct.lineEnd = r$;
  },
  polygonEnd: function() {
    ct.point = rn, ct.lineStart = u3, ct.lineEnd = s3;
  },
  result: function() {
    var e = li ? [_s / li, Ms / li] : gn ? [Do / gn, $o / gn] : oi ? [Cs / oi, js / oi] : [NaN, NaN];
    return Cs = js = oi = Do = $o = gn = _s = Ms = li = 0, e;
  }
};
function rn(e, t) {
  Cs += e, js += t, ++oi;
}
function u3() {
  ct.point = JD;
}
function JD(e, t) {
  ct.point = e$, rn($t = e, Nt = t);
}
function e$(e, t) {
  var r = e - $t, n = t - Nt, i = Cr(r * r + n * n);
  Do += i * ($t + e) / 2, $o += i * (Nt + t) / 2, gn += i, rn($t = e, Nt = t);
}
function s3() {
  ct.point = rn;
}
function t$() {
  ct.point = n$;
}
function r$() {
  Am(xm, wm);
}
function n$(e, t) {
  ct.point = Am, rn(xm = $t = e, wm = Nt = t);
}
function Am(e, t) {
  var r = e - $t, n = t - Nt, i = Cr(r * r + n * n);
  Do += i * ($t + e) / 2, $o += i * (Nt + t) / 2, gn += i, i = Nt * e - $t * t, _s += i * ($t + e), Ms += i * (Nt + t), li += i * 3, rn($t = e, Nt = t);
}
function Pm(e) {
  this._context = e;
}
Pm.prototype = {
  _radius: 4.5,
  pointRadius: function(e) {
    return this._radius = e, this;
  },
  polygonStart: function() {
    this._line = 0;
  },
  polygonEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    this._line === 0 && this._context.closePath(), this._point = NaN;
  },
  point: function(e, t) {
    switch (this._point) {
      case 0: {
        this._context.moveTo(e, t), this._point = 1;
        break;
      }
      case 1: {
        this._context.lineTo(e, t);
        break;
      }
      default: {
        this._context.moveTo(e + this._radius, t), this._context.arc(e, t, this._radius, 0, yt);
        break;
      }
    }
  },
  result: ht
};
var Ts = new Zr(), Su, Om, Sm, ui, si, $i = {
  point: ht,
  lineStart: function() {
    $i.point = i$;
  },
  lineEnd: function() {
    Su && Em(Om, Sm), $i.point = ht;
  },
  polygonStart: function() {
    Su = !0;
  },
  polygonEnd: function() {
    Su = null;
  },
  result: function() {
    var e = +Ts;
    return Ts = new Zr(), e;
  }
};
function i$(e, t) {
  $i.point = Em, Om = ui = e, Sm = si = t;
}
function Em(e, t) {
  ui -= e, si -= t, Ts.add(Cr(ui * ui + si * si)), ui = e, si = t;
}
let c3, No, f3, d3;
class v3 {
  constructor(t) {
    this._append = t == null ? Im : a$(t), this._radius = 4.5, this._ = "";
  }
  pointRadius(t) {
    return this._radius = +t, this;
  }
  polygonStart() {
    this._line = 0;
  }
  polygonEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    this._line === 0 && (this._ += "Z"), this._point = NaN;
  }
  point(t, r) {
    switch (this._point) {
      case 0: {
        this._append`M${t},${r}`, this._point = 1;
        break;
      }
      case 1: {
        this._append`L${t},${r}`;
        break;
      }
      default: {
        if (this._append`M${t},${r}`, this._radius !== f3 || this._append !== No) {
          const n = this._radius, i = this._;
          this._ = "", this._append`m0,${n}a${n},${n} 0 1,1 0,${-2 * n}a${n},${n} 0 1,1 0,${2 * n}z`, f3 = n, No = this._append, d3 = this._, this._ = i;
        }
        this._ += d3;
        break;
      }
    }
  }
  result() {
    const t = this._;
    return this._ = "", t.length ? t : null;
  }
}
function Im(e) {
  let t = 1;
  this._ += e[0];
  for (const r = e.length; t < r; ++t)
    this._ += arguments[t] + e[t];
}
function a$(e) {
  const t = Math.floor(e);
  if (!(t >= 0)) throw new RangeError(`invalid digits: ${e}`);
  if (t > 15) return Im;
  if (t !== c3) {
    const r = 10 ** t;
    c3 = t, No = function(i) {
      let a = 1;
      this._ += i[0];
      for (const o = i.length; a < o; ++a)
        this._ += Math.round(arguments[a] * r) / r + i[a];
    };
  }
  return No;
}
function o$(e, t) {
  let r = 3, n = 4.5, i, a;
  function o(l) {
    return l && (typeof n == "function" && a.pointRadius(+n.apply(this, arguments)), mn(l, i(a))), a.result();
  }
  return o.area = function(l) {
    return mn(l, i(Qt)), Qt.result();
  }, o.measure = function(l) {
    return mn(l, i($i)), $i.result();
  }, o.bounds = function(l) {
    return mn(l, i(To)), To.result();
  }, o.centroid = function(l) {
    return mn(l, i(ct)), ct.result();
  }, o.projection = function(l) {
    return arguments.length ? (i = l == null ? (e = null, Ss) : (e = l).stream, o) : e;
  }, o.context = function(l) {
    return arguments.length ? (a = l == null ? (t = null, new v3(r)) : new Pm(t = l), typeof n != "function" && a.pointRadius(n), o) : t;
  }, o.pointRadius = function(l) {
    return arguments.length ? (n = typeof l == "function" ? l : (a.pointRadius(+l), +l), o) : n;
  }, o.digits = function(l) {
    if (!arguments.length) return r;
    if (l == null) r = null;
    else {
      const u = Math.floor(l);
      if (!(u >= 0)) throw new RangeError(`invalid digits: ${l}`);
      r = u;
    }
    return t === null && (a = new v3(r)), o;
  }, o.projection(e).digits(r).context(t);
}
function H1(e) {
  return function(t) {
    var r = new Ds();
    for (var n in e) r[n] = e[n];
    return r.stream = t, r;
  };
}
function Ds() {
}
Ds.prototype = {
  constructor: Ds,
  point: function(e, t) {
    this.stream.point(e, t);
  },
  sphere: function() {
    this.stream.sphere();
  },
  lineStart: function() {
    this.stream.lineStart();
  },
  lineEnd: function() {
    this.stream.lineEnd();
  },
  polygonStart: function() {
    this.stream.polygonStart();
  },
  polygonEnd: function() {
    this.stream.polygonEnd();
  }
};
function G1(e, t, r) {
  var n = e.clipExtent && e.clipExtent();
  return e.scale(150).translate([0, 0]), n != null && e.clipExtent(null), mn(r, e.stream(To)), t(To.result()), n != null && e.clipExtent(n), e;
}
function km(e, t, r) {
  return G1(e, function(n) {
    var i = t[1][0] - t[0][0], a = t[1][1] - t[0][1], o = Math.min(i / (n[1][0] - n[0][0]), a / (n[1][1] - n[0][1])), l = +t[0][0] + (i - o * (n[1][0] + n[0][0])) / 2, u = +t[0][1] + (a - o * (n[1][1] + n[0][1])) / 2;
    e.scale(150 * o).translate([l, u]);
  }, r);
}
function l$(e, t, r) {
  return km(e, [[0, 0], t], r);
}
function u$(e, t, r) {
  return G1(e, function(n) {
    var i = +t, a = i / (n[1][0] - n[0][0]), o = (i - a * (n[1][0] + n[0][0])) / 2, l = -a * n[0][1];
    e.scale(150 * a).translate([o, l]);
  }, r);
}
function s$(e, t, r) {
  return G1(e, function(n) {
    var i = +t, a = i / (n[1][1] - n[0][1]), o = -a * n[0][0], l = (i - a * (n[1][1] + n[0][1])) / 2;
    e.scale(150 * a).translate([o, l]);
  }, r);
}
var h3 = 16, c$ = ye(30 * nt);
function p3(e, t) {
  return +t ? d$(e, t) : f$(e);
}
function f$(e) {
  return H1({
    point: function(t, r) {
      t = e(t, r), this.stream.point(t[0], t[1]);
    }
  });
}
function d$(e, t) {
  function r(n, i, a, o, l, u, s, c, f, d, v, p, y, m) {
    var g = s - n, x = c - i, A = g * g + x * x;
    if (A > 4 * t && y--) {
      var b = o + d, P = l + v, w = u + p, O = Cr(b * b + P * P + w * w), E = tn(w /= O), I = me(me(w) - 1) < ce || me(a - f) < ce ? (a + f) / 2 : Ti(P, b), _ = e(I, E), k = _[0], C = _[1], $ = k - n, M = C - i, j = x * $ - g * M;
      (j * j / A > t || me((g * $ + x * M) / A - 0.5) > 0.3 || o * d + l * v + u * p < c$) && (r(n, i, a, o, l, u, k, C, I, b /= O, P /= O, w, y, m), m.point(k, C), r(k, C, I, b, P, w, s, c, f, d, v, p, y, m));
    }
  }
  return function(n) {
    var i, a, o, l, u, s, c, f, d, v, p, y, m = {
      point: g,
      lineStart: x,
      lineEnd: b,
      polygonStart: function() {
        n.polygonStart(), m.lineStart = P;
      },
      polygonEnd: function() {
        n.polygonEnd(), m.lineStart = x;
      }
    };
    function g(E, I) {
      E = e(E, I), n.point(E[0], E[1]);
    }
    function x() {
      f = NaN, m.point = A, n.lineStart();
    }
    function A(E, I) {
      var _ = Mn([E, I]), k = e(E, I);
      r(f, d, c, v, p, y, f = k[0], d = k[1], c = E, v = _[0], p = _[1], y = _[2], h3, n), n.point(f, d);
    }
    function b() {
      m.point = g, n.lineEnd();
    }
    function P() {
      x(), m.point = w, m.lineEnd = O;
    }
    function w(E, I) {
      A(i = E, I), a = f, o = d, l = v, u = p, s = y, m.point = A;
    }
    function O() {
      r(f, d, c, v, p, y, a, o, i, l, u, s, h3, n), m.lineEnd = b, b();
    }
    return m;
  };
}
var v$ = H1({
  point: function(e, t) {
    this.stream.point(e * nt, t * nt);
  }
});
function h$(e) {
  return H1({
    point: function(t, r) {
      var n = e(t, r);
      return this.stream.point(n[0], n[1]);
    }
  });
}
function p$(e, t, r, n, i) {
  function a(o, l) {
    return o *= n, l *= i, [t + e * o, r - e * l];
  }
  return a.invert = function(o, l) {
    return [(o - t) / e * n, (r - l) / e * i];
  }, a;
}
function m3(e, t, r, n, i, a) {
  if (!a) return p$(e, t, r, n, i);
  var o = ye(a), l = ge(a), u = o * e, s = l * e, c = o / e, f = l / e, d = (l * r - o * t) / e, v = (l * t + o * r) / e;
  function p(y, m) {
    return y *= n, m *= i, [u * y - s * m + t, r - s * y - u * m];
  }
  return p.invert = function(y, m) {
    return [n * (c * y - f * m + d), i * (v - f * y - c * m)];
  }, p;
}
function m$(e) {
  return y$(function() {
    return e;
  })();
}
function y$(e) {
  var t, r = 150, n = 480, i = 250, a = 0, o = 0, l = 0, u = 0, s = 0, c, f = 0, d = 1, v = 1, p = null, y = l3, m = null, g, x, A, b = Ss, P = 0.5, w, O, E, I, _;
  function k(j) {
    return E(j[0] * nt, j[1] * nt);
  }
  function C(j) {
    return j = E.invert(j[0], j[1]), j && [j[0] * qt, j[1] * qt];
  }
  k.stream = function(j) {
    return I && _ === j ? I : I = v$(h$(c)(y(w(b(_ = j)))));
  }, k.preclip = function(j) {
    return arguments.length ? (y = j, p = void 0, M()) : y;
  }, k.postclip = function(j) {
    return arguments.length ? (b = j, m = g = x = A = null, M()) : b;
  }, k.clipAngle = function(j) {
    return arguments.length ? (y = +j ? GD(p = j * nt) : (p = null, l3), M()) : p * qt;
  }, k.clipExtent = function(j) {
    return arguments.length ? (b = j == null ? (m = g = x = A = null, Ss) : YD(m = +j[0][0], g = +j[0][1], x = +j[1][0], A = +j[1][1]), M()) : m == null ? null : [[m, g], [x, A]];
  }, k.scale = function(j) {
    return arguments.length ? (r = +j, $()) : r;
  }, k.translate = function(j) {
    return arguments.length ? (n = +j[0], i = +j[1], $()) : [n, i];
  }, k.center = function(j) {
    return arguments.length ? (a = j[0] % 360 * nt, o = j[1] % 360 * nt, $()) : [a * qt, o * qt];
  }, k.rotate = function(j) {
    return arguments.length ? (l = j[0] % 360 * nt, u = j[1] % 360 * nt, s = j.length > 2 ? j[2] % 360 * nt : 0, $()) : [l * qt, u * qt, s * qt];
  }, k.angle = function(j) {
    return arguments.length ? (f = j % 360 * nt, $()) : f * qt;
  }, k.reflectX = function(j) {
    return arguments.length ? (d = j ? -1 : 1, $()) : d < 0;
  }, k.reflectY = function(j) {
    return arguments.length ? (v = j ? -1 : 1, $()) : v < 0;
  }, k.precision = function(j) {
    return arguments.length ? (w = p3(O, P = j * j), M()) : Cr(P);
  }, k.fitExtent = function(j, D) {
    return km(k, j, D);
  }, k.fitSize = function(j, D) {
    return l$(k, j, D);
  }, k.fitWidth = function(j, D) {
    return u$(k, j, D);
  }, k.fitHeight = function(j, D) {
    return s$(k, j, D);
  };
  function $() {
    var j = m3(r, 0, 0, d, v, f).apply(null, t(a, o)), D = m3(r, n - j[0], i - j[1], d, v, f);
    return c = LD(l, u, s), O = Ps(t, D), E = Ps(c, O), w = p3(O, P), M();
  }
  function M() {
    return I = _ = null, k;
  }
  return function() {
    return t = e.apply(this, arguments), k.invert = t.invert && C, $();
  };
}
var yi = 1.340264, gi = -0.081106, bi = 893e-6, xi = 3796e-6, Ro = Cr(3) / 2, g$ = 12;
function Cm(e, t) {
  var r = tn(Ro * ge(t)), n = r * r, i = n * n * n;
  return [
    e * ye(r) / (Ro * (yi + 3 * gi * n + i * (7 * bi + 9 * xi * n))),
    r * (yi + gi * n + i * (bi + xi * n))
  ];
}
Cm.invert = function(e, t) {
  for (var r = t, n = r * r, i = n * n * n, a = 0, o, l, u; a < g$ && (l = r * (yi + gi * n + i * (bi + xi * n)) - t, u = yi + 3 * gi * n + i * (7 * bi + 9 * xi * n), r -= o = l / u, n = r * r, i = n * n * n, !(me(o) < vm)); ++a)
    ;
  return [
    Ro * e * (yi + 3 * gi * n + i * (7 * bi + 9 * xi * n)) / ye(r),
    tn(ge(r) / Ro)
  ];
};
function b$() {
  return m$(Cm).scale(177.158);
}
function x$(e) {
  return e;
}
function w$(e) {
  if (e == null) return x$;
  var t, r, n = e.scale[0], i = e.scale[1], a = e.translate[0], o = e.translate[1];
  return function(l, u) {
    u || (t = r = 0);
    var s = 2, c = l.length, f = new Array(c);
    for (f[0] = (t += l[0]) * n + a, f[1] = (r += l[1]) * i + o; s < c; ) f[s] = l[s], ++s;
    return f;
  };
}
function A$(e, t) {
  for (var r, n = e.length, i = n - t; i < --n; ) r = e[i], e[i++] = e[n], e[n] = r;
}
function P$(e, t) {
  return typeof t == "string" && (t = e.objects[t]), t.type === "GeometryCollection" ? { type: "FeatureCollection", features: t.geometries.map(function(r) {
    return y3(e, r);
  }) } : y3(e, t);
}
function y3(e, t) {
  var r = t.id, n = t.bbox, i = t.properties == null ? {} : t.properties, a = O$(e, t);
  return r == null && n == null ? { type: "Feature", properties: i, geometry: a } : n == null ? { type: "Feature", id: r, properties: i, geometry: a } : { type: "Feature", id: r, bbox: n, properties: i, geometry: a };
}
function O$(e, t) {
  var r = w$(e.transform), n = e.arcs;
  function i(c, f) {
    f.length && f.pop();
    for (var d = n[c < 0 ? ~c : c], v = 0, p = d.length; v < p; ++v)
      f.push(r(d[v], v));
    c < 0 && A$(f, p);
  }
  function a(c) {
    return r(c);
  }
  function o(c) {
    for (var f = [], d = 0, v = c.length; d < v; ++d) i(c[d], f);
    return f.length < 2 && f.push(f[0]), f;
  }
  function l(c) {
    for (var f = o(c); f.length < 4; ) f.push(f[0]);
    return f;
  }
  function u(c) {
    return c.map(l);
  }
  function s(c) {
    var f = c.type, d;
    switch (f) {
      case "GeometryCollection":
        return { type: f, geometries: c.geometries.map(s) };
      case "Point":
        d = a(c.coordinates);
        break;
      case "MultiPoint":
        d = c.coordinates.map(a);
        break;
      case "LineString":
        d = o(c.arcs);
        break;
      case "MultiLineString":
        d = c.arcs.map(o);
        break;
      case "Polygon":
        d = u(c.arcs);
        break;
      case "MultiPolygon":
        d = c.arcs.map(u);
        break;
      default:
        return null;
    }
    return { type: f, coordinates: d };
  }
  return s(t);
}
const S$ = {
  countries: {
    type: "GeometryCollection",
    geometries: [
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              0
            ]
          ],
          [
            [
              1
            ]
          ]
        ],
        id: "242",
        properties: {
          name: "Fiji"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10
          ]
        ],
        id: "834",
        properties: {
          name: "Tanzania"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            11,
            12,
            13,
            14
          ]
        ],
        id: "732",
        properties: {
          name: "W. Sahara"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              15,
              16,
              17,
              18
            ]
          ],
          [
            [
              19
            ]
          ],
          [
            [
              20
            ]
          ],
          [
            [
              21
            ]
          ],
          [
            [
              22
            ]
          ],
          [
            [
              23
            ]
          ],
          [
            [
              24
            ]
          ],
          [
            [
              25
            ]
          ],
          [
            [
              26
            ]
          ],
          [
            [
              27
            ]
          ],
          [
            [
              28
            ]
          ],
          [
            [
              29
            ]
          ],
          [
            [
              30
            ]
          ],
          [
            [
              31
            ]
          ],
          [
            [
              32
            ]
          ],
          [
            [
              33
            ]
          ],
          [
            [
              34
            ]
          ],
          [
            [
              35
            ]
          ],
          [
            [
              36
            ]
          ],
          [
            [
              37
            ]
          ],
          [
            [
              38
            ]
          ],
          [
            [
              39
            ]
          ],
          [
            [
              40
            ]
          ],
          [
            [
              41
            ]
          ],
          [
            [
              42
            ]
          ],
          [
            [
              43
            ]
          ],
          [
            [
              44
            ]
          ],
          [
            [
              45
            ]
          ],
          [
            [
              46
            ]
          ],
          [
            [
              47
            ]
          ]
        ],
        id: "124",
        properties: {
          name: "Canada"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -19,
              48,
              49,
              50
            ]
          ],
          [
            [
              51
            ]
          ],
          [
            [
              52
            ]
          ],
          [
            [
              53
            ]
          ],
          [
            [
              54
            ]
          ],
          [
            [
              55
            ]
          ],
          [
            [
              56
            ]
          ],
          [
            [
              57
            ]
          ],
          [
            [
              -17,
              58
            ]
          ],
          [
            [
              59
            ]
          ]
        ],
        id: "840",
        properties: {
          name: "United States of America"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            60,
            61,
            62,
            63,
            64,
            65
          ]
        ],
        id: "398",
        properties: {
          name: "Kazakhstan"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -63,
            66,
            67,
            68,
            69
          ]
        ],
        id: "860",
        properties: {
          name: "Uzbekistan"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              70,
              71
            ]
          ],
          [
            [
              72
            ]
          ],
          [
            [
              73
            ]
          ],
          [
            [
              74
            ]
          ]
        ],
        id: "598",
        properties: {
          name: "Papua New Guinea"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -72,
              75
            ]
          ],
          [
            [
              76,
              77
            ]
          ],
          [
            [
              78
            ]
          ],
          [
            [
              79,
              80
            ]
          ],
          [
            [
              81
            ]
          ],
          [
            [
              82
            ]
          ],
          [
            [
              83
            ]
          ],
          [
            [
              84
            ]
          ],
          [
            [
              85
            ]
          ],
          [
            [
              86
            ]
          ],
          [
            [
              87
            ]
          ],
          [
            [
              88
            ]
          ],
          [
            [
              89
            ]
          ]
        ],
        id: "360",
        properties: {
          name: "Indonesia"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              90,
              91
            ]
          ],
          [
            [
              92,
              93,
              94,
              95,
              96,
              97
            ]
          ]
        ],
        id: "032",
        properties: {
          name: "Argentina"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -92,
              98
            ]
          ],
          [
            [
              99,
              -95,
              100,
              101
            ]
          ]
        ],
        id: "152",
        properties: {
          name: "Chile"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -8,
            102,
            103,
            104,
            105,
            106,
            107,
            108,
            109,
            110,
            111
          ]
        ],
        id: "180",
        properties: {
          name: "Dem. Rep. Congo"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            112,
            113,
            114,
            115
          ]
        ],
        id: "706",
        properties: {
          name: "Somalia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -3,
            116,
            117,
            118,
            -113,
            119
          ]
        ],
        id: "404",
        properties: {
          name: "Kenya"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            120,
            121,
            122,
            123,
            124,
            125,
            126,
            127
          ]
        ],
        id: "729",
        properties: {
          name: "Sudan"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -122,
            128,
            129,
            130,
            131
          ]
        ],
        id: "148",
        properties: {
          name: "Chad"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            132,
            133
          ]
        ],
        id: "332",
        properties: {
          name: "Haiti"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -133,
            134
          ]
        ],
        id: "214",
        properties: {
          name: "Dominican Rep."
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              135
            ]
          ],
          [
            [
              136
            ]
          ],
          [
            [
              137
            ]
          ],
          [
            [
              138
            ]
          ],
          [
            [
              139
            ]
          ],
          [
            [
              140
            ]
          ],
          [
            [
              141,
              142,
              143
            ]
          ],
          [
            [
              144
            ]
          ],
          [
            [
              145
            ]
          ],
          [
            [
              146,
              147,
              148,
              149,
              -66,
              150,
              151,
              152,
              153,
              154,
              155,
              156,
              157,
              158,
              159,
              160,
              161
            ]
          ],
          [
            [
              162
            ]
          ],
          [
            [
              163,
              164
            ]
          ]
        ],
        id: "643",
        properties: {
          name: "Russia"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              165
            ]
          ],
          [
            [
              166
            ]
          ],
          [
            [
              167
            ]
          ]
        ],
        id: "044",
        properties: {
          name: "Bahamas"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            168
          ]
        ],
        id: "238",
        properties: {
          name: "Falkland Is."
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              169
            ]
          ],
          [
            [
              -161,
              170,
              171,
              172
            ]
          ],
          [
            [
              173
            ]
          ],
          [
            [
              174
            ]
          ]
        ],
        id: "578",
        properties: {
          name: "Norway"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            175
          ]
        ],
        id: "304",
        properties: {
          name: "Greenland"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            176
          ]
        ],
        id: "260",
        properties: {
          name: "Fr. S. Antarctic Lands"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            177,
            -77
          ]
        ],
        id: "626",
        properties: {
          name: "Timor-Leste"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            178,
            179,
            180,
            181,
            182,
            183,
            184
          ],
          [
            185
          ]
        ],
        id: "710",
        properties: {
          name: "South Africa"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -186
          ]
        ],
        id: "426",
        properties: {
          name: "Lesotho"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -50,
            186,
            187,
            188,
            189
          ]
        ],
        id: "484",
        properties: {
          name: "Mexico"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            190,
            191,
            -93
          ]
        ],
        id: "858",
        properties: {
          name: "Uruguay"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -191,
            -98,
            192,
            193,
            194,
            195,
            196,
            197,
            198,
            199,
            200
          ]
        ],
        id: "076",
        properties: {
          name: "Brazil"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -194,
            201,
            -96,
            -100,
            202
          ]
        ],
        id: "068",
        properties: {
          name: "Bolivia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -195,
            -203,
            -102,
            203,
            204,
            205
          ]
        ],
        id: "604",
        properties: {
          name: "Peru"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -196,
            -206,
            206,
            207,
            208,
            209,
            210
          ]
        ],
        id: "170",
        properties: {
          name: "Colombia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -209,
            211,
            212,
            213
          ]
        ],
        id: "591",
        properties: {
          name: "Panama"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -213,
            214,
            215,
            216
          ]
        ],
        id: "188",
        properties: {
          name: "Costa Rica"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -216,
            217,
            218,
            219
          ]
        ],
        id: "558",
        properties: {
          name: "Nicaragua"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -219,
            220,
            221,
            222,
            223
          ]
        ],
        id: "340",
        properties: {
          name: "Honduras"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -222,
            224,
            225
          ]
        ],
        id: "222",
        properties: {
          name: "El Salvador"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -189,
            226,
            227,
            -223,
            -226,
            228
          ]
        ],
        id: "320",
        properties: {
          name: "Guatemala"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -188,
            229,
            -227
          ]
        ],
        id: "084",
        properties: {
          name: "Belize"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -197,
            -211,
            230,
            231
          ]
        ],
        id: "862",
        properties: {
          name: "Venezuela"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -198,
            -232,
            232,
            233
          ]
        ],
        id: "328",
        properties: {
          name: "Guyana"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -199,
            -234,
            234,
            235
          ]
        ],
        id: "740",
        properties: {
          name: "Suriname"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -200,
              -236,
              236
            ]
          ],
          [
            [
              237,
              238,
              239,
              240,
              241,
              242,
              243,
              244
            ]
          ],
          [
            [
              245
            ]
          ]
        ],
        id: "250",
        properties: {
          name: "France"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -205,
            246,
            -207
          ]
        ],
        id: "218",
        properties: {
          name: "Ecuador"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            247
          ]
        ],
        id: "630",
        properties: {
          name: "Puerto Rico"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            248
          ]
        ],
        id: "388",
        properties: {
          name: "Jamaica"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            249
          ]
        ],
        id: "192",
        properties: {
          name: "Cuba"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -181,
            250,
            251,
            252
          ]
        ],
        id: "716",
        properties: {
          name: "Zimbabwe"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -180,
            253,
            254,
            -251
          ]
        ],
        id: "072",
        properties: {
          name: "Botswana"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -179,
            255,
            256,
            257,
            -254
          ]
        ],
        id: "516",
        properties: {
          name: "Namibia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            258,
            259,
            260,
            261,
            262,
            263,
            264
          ]
        ],
        id: "686",
        properties: {
          name: "Senegal"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -261,
            265,
            266,
            267,
            268,
            269,
            270
          ]
        ],
        id: "466",
        properties: {
          name: "Mali"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -13,
            271,
            -266,
            -260,
            272
          ]
        ],
        id: "478",
        properties: {
          name: "Mauritania"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            273,
            274,
            275,
            276,
            277
          ]
        ],
        id: "204",
        properties: {
          name: "Benin"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -131,
            278,
            279,
            -277,
            280,
            -268,
            281,
            282
          ]
        ],
        id: "562",
        properties: {
          name: "Niger"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -278,
            -280,
            283,
            284
          ]
        ],
        id: "566",
        properties: {
          name: "Nigeria"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -130,
            285,
            286,
            287,
            288,
            289,
            -284,
            -279
          ]
        ],
        id: "120",
        properties: {
          name: "Cameroon"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -275,
            290,
            291,
            292
          ]
        ],
        id: "768",
        properties: {
          name: "Togo"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -292,
            293,
            294,
            295
          ]
        ],
        id: "288",
        properties: {
          name: "Ghana"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -270,
            296,
            -295,
            297,
            298,
            299
          ]
        ],
        id: "384",
        properties: {
          name: "Côte d'Ivoire"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -262,
            -271,
            -300,
            300,
            301,
            302,
            303
          ]
        ],
        id: "324",
        properties: {
          name: "Guinea"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -263,
            -304,
            304
          ]
        ],
        id: "624",
        properties: {
          name: "Guinea-Bissau"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -299,
            305,
            306,
            -301
          ]
        ],
        id: "430",
        properties: {
          name: "Liberia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -302,
            -307,
            307
          ]
        ],
        id: "694",
        properties: {
          name: "Sierra Leone"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -269,
            -281,
            -276,
            -293,
            -296,
            -297
          ]
        ],
        id: "854",
        properties: {
          name: "Burkina Faso"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -108,
            308,
            -286,
            -129,
            -121,
            309
          ]
        ],
        id: "140",
        properties: {
          name: "Central African Rep."
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -107,
            310,
            311,
            312,
            -287,
            -309
          ]
        ],
        id: "178",
        properties: {
          name: "Congo"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -288,
            -313,
            313,
            314
          ]
        ],
        id: "266",
        properties: {
          name: "Gabon"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -289,
            -315,
            315
          ]
        ],
        id: "226",
        properties: {
          name: "Eq. Guinea"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -7,
            316,
            317,
            -252,
            -255,
            -258,
            318,
            -103
          ]
        ],
        id: "894",
        properties: {
          name: "Zambia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -6,
            319,
            -317
          ]
        ],
        id: "454",
        properties: {
          name: "Malawi"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -5,
            320,
            -184,
            321,
            -182,
            -253,
            -318,
            -320
          ]
        ],
        id: "508",
        properties: {
          name: "Mozambique"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -183,
            -322
          ]
        ],
        id: "748",
        properties: {
          name: "eSwatini"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -106,
              322,
              -311
            ]
          ],
          [
            [
              -104,
              -319,
              -257,
              323
            ]
          ]
        ],
        id: "024",
        properties: {
          name: "Angola"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -9,
            -112,
            324
          ]
        ],
        id: "108",
        properties: {
          name: "Burundi"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            325,
            326,
            327,
            328,
            329,
            330,
            331
          ]
        ],
        id: "376",
        properties: {
          name: "Israel"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -331,
            332,
            333
          ]
        ],
        id: "422",
        properties: {
          name: "Lebanon"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            334
          ]
        ],
        id: "450",
        properties: {
          name: "Madagascar"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -327,
            335
          ]
        ],
        id: "275",
        properties: {
          name: "Palestine"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -265,
            336
          ]
        ],
        id: "270",
        properties: {
          name: "Gambia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            337,
            338,
            339
          ]
        ],
        id: "788",
        properties: {
          name: "Tunisia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -12,
            340,
            341,
            -338,
            342,
            -282,
            -267,
            -272
          ]
        ],
        id: "012",
        properties: {
          name: "Algeria"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -326,
            343,
            344,
            345,
            346,
            -328,
            -336
          ]
        ],
        id: "400",
        properties: {
          name: "Jordan"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            347,
            348,
            349,
            350,
            351
          ]
        ],
        id: "784",
        properties: {
          name: "United Arab Emirates"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            352,
            353
          ]
        ],
        id: "634",
        properties: {
          name: "Qatar"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            354,
            355,
            356
          ]
        ],
        id: "414",
        properties: {
          name: "Kuwait"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -345,
            357,
            358,
            359,
            360,
            -357,
            361
          ]
        ],
        id: "368",
        properties: {
          name: "Iraq"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -351,
              362,
              363,
              364
            ]
          ],
          [
            [
              -349,
              365
            ]
          ]
        ],
        id: "512",
        properties: {
          name: "Oman"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              366
            ]
          ],
          [
            [
              367
            ]
          ]
        ],
        id: "548",
        properties: {
          name: "Vanuatu"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            368,
            369,
            370,
            371
          ]
        ],
        id: "116",
        properties: {
          name: "Cambodia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -369,
            372,
            373,
            374,
            375,
            376
          ]
        ],
        id: "764",
        properties: {
          name: "Thailand"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -370,
            -377,
            377,
            378,
            379
          ]
        ],
        id: "418",
        properties: {
          name: "Laos"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -376,
            380,
            381,
            382,
            383,
            -378
          ]
        ],
        id: "104",
        properties: {
          name: "Myanmar"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -371,
            -380,
            384,
            385
          ]
        ],
        id: "704",
        properties: {
          name: "Vietnam"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              386,
              386,
              386
            ]
          ],
          [
            [
              -147,
              387,
              388,
              389,
              390
            ]
          ]
        ],
        id: "408",
        properties: {
          name: "North Korea"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -389,
            391
          ]
        ],
        id: "410",
        properties: {
          name: "South Korea"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -149,
            392
          ]
        ],
        id: "496",
        properties: {
          name: "Mongolia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -383,
            393,
            394,
            395,
            396,
            397,
            398,
            399,
            400
          ]
        ],
        id: "356",
        properties: {
          name: "India"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -382,
            401,
            -394
          ]
        ],
        id: "050",
        properties: {
          name: "Bangladesh"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -400,
            402
          ]
        ],
        id: "064",
        properties: {
          name: "Bhutan"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -398,
            403
          ]
        ],
        id: "524",
        properties: {
          name: "Nepal"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -396,
            404,
            405,
            406,
            407
          ]
        ],
        id: "586",
        properties: {
          name: "Pakistan"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -69,
            408,
            409,
            -407,
            410,
            411
          ]
        ],
        id: "004",
        properties: {
          name: "Afghanistan"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -68,
            412,
            413,
            -409
          ]
        ],
        id: "762",
        properties: {
          name: "Tajikistan"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -62,
            414,
            -413,
            -67
          ]
        ],
        id: "417",
        properties: {
          name: "Kyrgyzstan"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -64,
            -70,
            -412,
            415,
            416
          ]
        ],
        id: "795",
        properties: {
          name: "Turkmenistan"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -360,
            417,
            418,
            419,
            420,
            421,
            -416,
            -411,
            -406,
            422
          ]
        ],
        id: "364",
        properties: {
          name: "Iran"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -332,
            -334,
            423,
            424,
            -358,
            -344
          ]
        ],
        id: "760",
        properties: {
          name: "Syria"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -420,
            425,
            426,
            427,
            428
          ]
        ],
        id: "051",
        properties: {
          name: "Armenia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -172,
            429,
            430
          ]
        ],
        id: "752",
        properties: {
          name: "Sweden"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -156,
            431,
            432,
            433,
            434
          ]
        ],
        id: "112",
        properties: {
          name: "Belarus"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -155,
            435,
            -164,
            436,
            437,
            438,
            439,
            440,
            441,
            442,
            -432
          ]
        ],
        id: "804",
        properties: {
          name: "Ukraine"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -433,
            -443,
            443,
            444,
            445,
            446,
            -142,
            447
          ]
        ],
        id: "616",
        properties: {
          name: "Poland"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            448,
            449,
            450,
            451,
            452,
            453,
            454
          ]
        ],
        id: "040",
        properties: {
          name: "Austria"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -441,
            455,
            456,
            457,
            458,
            -449,
            459
          ]
        ],
        id: "348",
        properties: {
          name: "Hungary"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -439,
            460
          ]
        ],
        id: "498",
        properties: {
          name: "Moldova"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -438,
            461,
            462,
            463,
            -456,
            -440,
            -461
          ]
        ],
        id: "642",
        properties: {
          name: "Romania"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -434,
            -448,
            -144,
            464,
            465
          ]
        ],
        id: "440",
        properties: {
          name: "Lithuania"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -157,
            -435,
            -466,
            466,
            467
          ]
        ],
        id: "428",
        properties: {
          name: "Latvia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -158,
            -468,
            468
          ]
        ],
        id: "233",
        properties: {
          name: "Estonia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -446,
            469,
            -453,
            470,
            -238,
            471,
            472,
            473,
            474,
            475,
            476
          ]
        ],
        id: "276",
        properties: {
          name: "Germany"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -463,
            477,
            478,
            479,
            480,
            481
          ]
        ],
        id: "100",
        properties: {
          name: "Bulgaria"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              482
            ]
          ],
          [
            [
              -480,
              483,
              484,
              485,
              486
            ]
          ]
        ],
        id: "300",
        properties: {
          name: "Greece"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -359,
              -425,
              487,
              488,
              -427,
              -418
            ]
          ],
          [
            [
              -479,
              489,
              -484
            ]
          ]
        ],
        id: "792",
        properties: {
          name: "Turkey"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -486,
            490,
            491,
            492,
            493
          ]
        ],
        id: "008",
        properties: {
          name: "Albania"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -458,
            494,
            495,
            496,
            497,
            498
          ]
        ],
        id: "191",
        properties: {
          name: "Croatia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -452,
            499,
            -239,
            -471
          ]
        ],
        id: "756",
        properties: {
          name: "Switzerland"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -472,
            -245,
            500
          ]
        ],
        id: "442",
        properties: {
          name: "Luxembourg"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -473,
            -501,
            -244,
            501,
            502
          ]
        ],
        id: "056",
        properties: {
          name: "Belgium"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -474,
            -503,
            503
          ]
        ],
        id: "528",
        properties: {
          name: "Netherlands"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            504,
            505
          ]
        ],
        id: "620",
        properties: {
          name: "Portugal"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -505,
            506,
            -242,
            507
          ]
        ],
        id: "724",
        properties: {
          name: "Spain"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            508,
            509
          ]
        ],
        id: "372",
        properties: {
          name: "Ireland"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            510
          ]
        ],
        id: "540",
        properties: {
          name: "New Caledonia"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              511
            ]
          ],
          [
            [
              512
            ]
          ],
          [
            [
              513
            ]
          ],
          [
            [
              514
            ]
          ],
          [
            [
              515
            ]
          ]
        ],
        id: "090",
        properties: {
          name: "Solomon Is."
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              516
            ]
          ],
          [
            [
              517
            ]
          ]
        ],
        id: "554",
        properties: {
          name: "New Zealand"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              518
            ]
          ],
          [
            [
              519
            ]
          ]
        ],
        id: "036",
        properties: {
          name: "Australia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            520
          ]
        ],
        id: "144",
        properties: {
          name: "Sri Lanka"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              521
            ]
          ],
          [
            [
              -61,
              -150,
              -393,
              -148,
              -391,
              522,
              -385,
              -379,
              -384,
              -401,
              -403,
              -399,
              -404,
              -397,
              -408,
              -410,
              -414,
              -415
            ]
          ]
        ],
        id: "156",
        properties: {
          name: "China"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            523
          ]
        ],
        id: "158",
        properties: {
          name: "Taiwan"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -451,
              524,
              525,
              -240,
              -500
            ]
          ],
          [
            [
              526
            ]
          ],
          [
            [
              527
            ]
          ]
        ],
        id: "380",
        properties: {
          name: "Italy"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -476,
              528
            ]
          ],
          [
            [
              529
            ]
          ]
        ],
        id: "208",
        properties: {
          name: "Denmark"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -510,
              530
            ]
          ],
          [
            [
              531
            ]
          ]
        ],
        id: "826",
        properties: {
          name: "United Kingdom"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            532
          ]
        ],
        id: "352",
        properties: {
          name: "Iceland"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -152,
              533,
              -421,
              -429,
              534
            ]
          ],
          [
            [
              -419,
              -426
            ]
          ]
        ],
        id: "031",
        properties: {
          name: "Azerbaijan"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -153,
            -535,
            -428,
            -489,
            535
          ]
        ],
        id: "268",
        properties: {
          name: "Georgia"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              536
            ]
          ],
          [
            [
              537
            ]
          ],
          [
            [
              538
            ]
          ],
          [
            [
              539
            ]
          ],
          [
            [
              540
            ]
          ],
          [
            [
              541
            ]
          ],
          [
            [
              542
            ]
          ]
        ],
        id: "608",
        properties: {
          name: "Philippines"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              -374,
              543
            ]
          ],
          [
            [
              -81,
              544,
              545,
              546
            ]
          ]
        ],
        id: "458",
        properties: {
          name: "Malaysia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -546,
            547
          ]
        ],
        id: "096",
        properties: {
          name: "Brunei"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -450,
            -459,
            -499,
            548,
            -525
          ]
        ],
        id: "705",
        properties: {
          name: "Slovenia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -160,
            549,
            -430,
            -171
          ]
        ],
        id: "246",
        properties: {
          name: "Finland"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -442,
            -460,
            -455,
            550,
            -444
          ]
        ],
        id: "703",
        properties: {
          name: "Slovakia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -445,
            -551,
            -454,
            -470
          ]
        ],
        id: "203",
        properties: {
          name: "Czechia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -126,
            551,
            552,
            553
          ]
        ],
        id: "232",
        properties: {
          name: "Eritrea"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              554
            ]
          ],
          [
            [
              555
            ]
          ],
          [
            [
              556
            ]
          ]
        ],
        id: "392",
        properties: {
          name: "Japan"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -193,
            -97,
            -202
          ]
        ],
        id: "600",
        properties: {
          name: "Paraguay"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -364,
            557,
            558
          ]
        ],
        id: "887",
        properties: {
          name: "Yemen"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -346,
            -362,
            -356,
            559,
            -354,
            560,
            -352,
            -365,
            -559,
            561
          ]
        ],
        id: "682",
        properties: {
          name: "Saudi Arabia"
        }
      },
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              562
            ]
          ],
          [
            [
              563
            ]
          ],
          [
            [
              564
            ]
          ],
          [
            [
              565
            ]
          ],
          [
            [
              566
            ]
          ],
          [
            [
              567
            ]
          ],
          [
            [
              568
            ]
          ],
          [
            [
              569
            ]
          ]
        ],
        id: "010",
        properties: {
          name: "Antarctica"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            570,
            571
          ]
        ],
        properties: {
          name: "N. Cyprus"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -572,
            572
          ]
        ],
        id: "196",
        properties: {
          name: "Cyprus"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -341,
            -15,
            573
          ]
        ],
        id: "504",
        properties: {
          name: "Morocco"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -124,
            574,
            575,
            -329,
            576
          ]
        ],
        id: "818",
        properties: {
          name: "Egypt"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -123,
            -132,
            -283,
            -343,
            -340,
            577,
            -575
          ]
        ],
        id: "434",
        properties: {
          name: "Libya"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -114,
            -119,
            578,
            -127,
            -554,
            579,
            580
          ]
        ],
        id: "231",
        properties: {
          name: "Ethiopia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -553,
            581,
            582,
            -580
          ]
        ],
        id: "262",
        properties: {
          name: "Djibouti"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -115,
            -581,
            -583,
            583
          ]
        ],
        properties: {
          name: "Somaliland"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -11,
            584,
            -110,
            585,
            -117
          ]
        ],
        id: "800",
        properties: {
          name: "Uganda"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -10,
            -325,
            -111,
            -585
          ]
        ],
        id: "646",
        properties: {
          name: "Rwanda"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -496,
            586,
            587
          ]
        ],
        id: "070",
        properties: {
          name: "Bosnia and Herz."
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -481,
            -487,
            -494,
            588,
            589
          ]
        ],
        id: "807",
        properties: {
          name: "Macedonia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -457,
            -464,
            -482,
            -590,
            590,
            591,
            -587,
            -495
          ]
        ],
        id: "688",
        properties: {
          name: "Serbia"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -492,
            592,
            -497,
            -588,
            -592,
            593
          ]
        ],
        id: "499",
        properties: {
          name: "Montenegro"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -493,
            -594,
            -591,
            -589
          ]
        ],
        properties: {
          name: "Kosovo"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            594
          ]
        ],
        id: "780",
        properties: {
          name: "Trinidad and Tobago"
        }
      },
      {
        type: "Polygon",
        arcs: [
          [
            -109,
            -310,
            -128,
            -579,
            -118,
            -586
          ]
        ],
        id: "728",
        properties: {
          name: "S. Sudan"
        }
      }
    ]
  },
  land: {
    type: "GeometryCollection",
    geometries: [
      {
        type: "MultiPolygon",
        arcs: [
          [
            [
              0
            ]
          ],
          [
            [
              1
            ]
          ],
          [
            [
              3,
              320,
              184,
              255,
              323,
              104,
              322,
              311,
              313,
              315,
              289,
              284,
              273,
              290,
              293,
              297,
              305,
              307,
              302,
              304,
              263,
              336,
              258,
              272,
              13,
              573,
              341,
              338,
              577,
              575,
              329,
              332,
              423,
              487,
              535,
              153,
              435,
              164,
              436,
              461,
              477,
              489,
              484,
              490,
              592,
              497,
              548,
              525,
              240,
              507,
              505,
              506,
              242,
              501,
              503,
              474,
              528,
              476,
              446,
              142,
              464,
              466,
              468,
              158,
              549,
              430,
              172,
              161,
              387,
              391,
              389,
              522,
              385,
              371,
              372,
              543,
              374,
              380,
              401,
              394,
              404,
              422,
              360,
              354,
              559,
              352,
              560,
              347,
              365,
              349,
              362,
              557,
              561,
              346,
              576,
              124,
              551,
              581,
              583,
              115,
              119
            ],
            [
              421,
              416,
              64,
              150,
              533
            ]
          ],
          [
            [
              17,
              48,
              186,
              229,
              227,
              223,
              219,
              216,
              213,
              209,
              230,
              232,
              234,
              236,
              200,
              191,
              93,
              100,
              203,
              246,
              207,
              211,
              214,
              217,
              220,
              224,
              228,
              189,
              50,
              15,
              58
            ]
          ],
          [
            [
              19
            ]
          ],
          [
            [
              20
            ]
          ],
          [
            [
              21
            ]
          ],
          [
            [
              22
            ]
          ],
          [
            [
              23
            ]
          ],
          [
            [
              24
            ]
          ],
          [
            [
              25
            ]
          ],
          [
            [
              26
            ]
          ],
          [
            [
              27
            ]
          ],
          [
            [
              28
            ]
          ],
          [
            [
              29
            ]
          ],
          [
            [
              30
            ]
          ],
          [
            [
              31
            ]
          ],
          [
            [
              32
            ]
          ],
          [
            [
              33
            ]
          ],
          [
            [
              34
            ]
          ],
          [
            [
              35
            ]
          ],
          [
            [
              36
            ]
          ],
          [
            [
              37
            ]
          ],
          [
            [
              38
            ]
          ],
          [
            [
              39
            ]
          ],
          [
            [
              40
            ]
          ],
          [
            [
              41
            ]
          ],
          [
            [
              42
            ]
          ],
          [
            [
              43
            ]
          ],
          [
            [
              44
            ]
          ],
          [
            [
              45
            ]
          ],
          [
            [
              46
            ]
          ],
          [
            [
              47
            ]
          ],
          [
            [
              51
            ]
          ],
          [
            [
              52
            ]
          ],
          [
            [
              53
            ]
          ],
          [
            [
              54
            ]
          ],
          [
            [
              55
            ]
          ],
          [
            [
              56
            ]
          ],
          [
            [
              57
            ]
          ],
          [
            [
              59
            ]
          ],
          [
            [
              70,
              75
            ]
          ],
          [
            [
              72
            ]
          ],
          [
            [
              73
            ]
          ],
          [
            [
              74
            ]
          ],
          [
            [
              77,
              177
            ]
          ],
          [
            [
              78
            ]
          ],
          [
            [
              546,
              79,
              544,
              547
            ]
          ],
          [
            [
              81
            ]
          ],
          [
            [
              82
            ]
          ],
          [
            [
              83
            ]
          ],
          [
            [
              84
            ]
          ],
          [
            [
              85
            ]
          ],
          [
            [
              86
            ]
          ],
          [
            [
              87
            ]
          ],
          [
            [
              88
            ]
          ],
          [
            [
              89
            ]
          ],
          [
            [
              90,
              98
            ]
          ],
          [
            [
              133,
              134
            ]
          ],
          [
            [
              135
            ]
          ],
          [
            [
              136
            ]
          ],
          [
            [
              137
            ]
          ],
          [
            [
              138
            ]
          ],
          [
            [
              139
            ]
          ],
          [
            [
              140
            ]
          ],
          [
            [
              144
            ]
          ],
          [
            [
              145
            ]
          ],
          [
            [
              162
            ]
          ],
          [
            [
              165
            ]
          ],
          [
            [
              166
            ]
          ],
          [
            [
              167
            ]
          ],
          [
            [
              168
            ]
          ],
          [
            [
              169
            ]
          ],
          [
            [
              173
            ]
          ],
          [
            [
              174
            ]
          ],
          [
            [
              175
            ]
          ],
          [
            [
              176
            ]
          ],
          [
            [
              245
            ]
          ],
          [
            [
              247
            ]
          ],
          [
            [
              248
            ]
          ],
          [
            [
              249
            ]
          ],
          [
            [
              334
            ]
          ],
          [
            [
              366
            ]
          ],
          [
            [
              367
            ]
          ],
          [
            [
              482
            ]
          ],
          [
            [
              508,
              530
            ]
          ],
          [
            [
              510
            ]
          ],
          [
            [
              511
            ]
          ],
          [
            [
              512
            ]
          ],
          [
            [
              513
            ]
          ],
          [
            [
              514
            ]
          ],
          [
            [
              515
            ]
          ],
          [
            [
              516
            ]
          ],
          [
            [
              517
            ]
          ],
          [
            [
              518
            ]
          ],
          [
            [
              519
            ]
          ],
          [
            [
              520
            ]
          ],
          [
            [
              521
            ]
          ],
          [
            [
              523
            ]
          ],
          [
            [
              526
            ]
          ],
          [
            [
              527
            ]
          ],
          [
            [
              529
            ]
          ],
          [
            [
              531
            ]
          ],
          [
            [
              532
            ]
          ],
          [
            [
              536
            ]
          ],
          [
            [
              537
            ]
          ],
          [
            [
              538
            ]
          ],
          [
            [
              539
            ]
          ],
          [
            [
              540
            ]
          ],
          [
            [
              541
            ]
          ],
          [
            [
              542
            ]
          ],
          [
            [
              554
            ]
          ],
          [
            [
              555
            ]
          ],
          [
            [
              556
            ]
          ],
          [
            [
              562
            ]
          ],
          [
            [
              563
            ]
          ],
          [
            [
              564
            ]
          ],
          [
            [
              565
            ]
          ],
          [
            [
              566
            ]
          ],
          [
            [
              567
            ]
          ],
          [
            [
              568
            ]
          ],
          [
            [
              569
            ]
          ],
          [
            [
              570,
              572
            ]
          ],
          [
            [
              594
            ]
          ]
        ]
      }
    ]
  }
}, E$ = [
  [
    [
      99478,
      40237
    ],
    [
      69,
      98
    ],
    [
      96,
      -171
    ],
    [
      -46,
      -308
    ],
    [
      -172,
      -81
    ],
    [
      -153,
      73
    ],
    [
      -27,
      260
    ],
    [
      107,
      203
    ],
    [
      126,
      -74
    ]
  ],
  [
    [
      0,
      41087
    ],
    [
      57,
      27
    ],
    [
      -34,
      -284
    ],
    [
      -23,
      -32
    ],
    [
      99822,
      -145
    ],
    [
      -177,
      -124
    ],
    [
      -36,
      220
    ],
    [
      139,
      121
    ],
    [
      88,
      33
    ],
    [
      163,
      184
    ],
    [
      -99999,
      0
    ]
  ],
  [
    [
      59417,
      50018
    ],
    [
      47,
      -65
    ],
    [
      1007,
      -1203
    ],
    [
      19,
      -343
    ],
    [
      399,
      -590
    ]
  ],
  [
    [
      60889,
      47817
    ],
    [
      -128,
      -728
    ],
    [
      16,
      -335
    ],
    [
      178,
      -216
    ],
    [
      8,
      -153
    ],
    [
      -76,
      -357
    ],
    [
      16,
      -180
    ],
    [
      -18,
      -282
    ],
    [
      97,
      -370
    ],
    [
      115,
      -583
    ],
    [
      101,
      -129
    ]
  ],
  [
    [
      61198,
      44484
    ],
    [
      -221,
      -342
    ],
    [
      -303,
      -230
    ],
    [
      -167,
      10
    ],
    [
      -99,
      -177
    ],
    [
      -193,
      -16
    ],
    [
      -73,
      -74
    ],
    [
      -334,
      166
    ],
    [
      -209,
      -48
    ]
  ],
  [
    [
      59599,
      43773
    ],
    [
      -77,
      804
    ],
    [
      -95,
      275
    ],
    [
      -55,
      164
    ],
    [
      -273,
      110
    ]
  ],
  [
    [
      59099,
      45126
    ],
    [
      -157,
      177
    ],
    [
      -177,
      100
    ],
    [
      -111,
      99
    ],
    [
      -116,
      150
    ]
  ],
  [
    [
      58538,
      45652
    ],
    [
      -150,
      745
    ],
    [
      -161,
      330
    ],
    [
      -55,
      343
    ],
    [
      27,
      307
    ],
    [
      -50,
      544
    ]
  ],
  [
    [
      58149,
      47921
    ],
    [
      115,
      28
    ],
    [
      101,
      214
    ],
    [
      108,
      308
    ],
    [
      69,
      124
    ],
    [
      -3,
      192
    ],
    [
      -60,
      134
    ],
    [
      -16,
      233
    ]
  ],
  [
    [
      58463,
      49154
    ],
    [
      80,
      74
    ],
    [
      16,
      348
    ],
    [
      -110,
      333
    ]
  ],
  [
    [
      58449,
      49909
    ],
    [
      98,
      71
    ],
    [
      304,
      -7
    ],
    [
      566,
      45
    ]
  ],
  [
    [
      47592,
      66920
    ],
    [
      1,
      -40
    ],
    [
      -6,
      -114
    ]
  ],
  [
    [
      47587,
      66766
    ],
    [
      -1,
      -895
    ],
    [
      -911,
      31
    ],
    [
      9,
      -1512
    ],
    [
      -261,
      -53
    ],
    [
      -68,
      -304
    ],
    [
      53,
      -853
    ],
    [
      -1088,
      4
    ],
    [
      -60,
      -197
    ]
  ],
  [
    [
      45260,
      62987
    ],
    [
      12,
      249
    ]
  ],
  [
    [
      45272,
      63236
    ],
    [
      5,
      -1
    ],
    [
      625,
      48
    ],
    [
      33,
      213
    ],
    [
      114,
      265
    ],
    [
      92,
      816
    ],
    [
      386,
      637
    ],
    [
      131,
      745
    ],
    [
      86,
      44
    ],
    [
      91,
      460
    ],
    [
      234,
      63
    ],
    [
      100,
      -76
    ],
    [
      126,
      0
    ],
    [
      90,
      134
    ],
    [
      172,
      19
    ],
    [
      -7,
      317
    ],
    [
      42,
      0
    ]
  ],
  [
    [
      15878,
      79530
    ],
    [
      -38,
      1
    ],
    [
      -537,
      581
    ],
    [
      -199,
      255
    ],
    [
      -503,
      244
    ],
    [
      -155,
      523
    ],
    [
      40,
      363
    ],
    [
      -356,
      252
    ],
    [
      -48,
      476
    ],
    [
      -336,
      429
    ],
    [
      -6,
      304
    ]
  ],
  [
    [
      13740,
      82958
    ],
    [
      154,
      285
    ],
    [
      -7,
      373
    ],
    [
      -473,
      376
    ],
    [
      -284,
      674
    ],
    [
      -173,
      424
    ],
    [
      -255,
      266
    ],
    [
      -187,
      242
    ],
    [
      -147,
      306
    ],
    [
      -279,
      -192
    ],
    [
      -270,
      -330
    ],
    [
      -247,
      388
    ],
    [
      -194,
      259
    ],
    [
      -271,
      164
    ],
    [
      -273,
      17
    ],
    [
      1,
      3364
    ],
    [
      2,
      2193
    ]
  ],
  [
    [
      10837,
      91767
    ],
    [
      518,
      -142
    ],
    [
      438,
      -285
    ],
    [
      289,
      -54
    ],
    [
      244,
      247
    ],
    [
      336,
      184
    ],
    [
      413,
      -72
    ],
    [
      416,
      259
    ],
    [
      455,
      148
    ],
    [
      191,
      -245
    ],
    [
      207,
      138
    ],
    [
      62,
      278
    ],
    [
      192,
      -63
    ],
    [
      470,
      -530
    ],
    [
      369,
      401
    ],
    [
      38,
      -449
    ],
    [
      341,
      97
    ],
    [
      105,
      173
    ],
    [
      337,
      -34
    ],
    [
      424,
      -248
    ],
    [
      650,
      -217
    ],
    [
      383,
      -100
    ],
    [
      272,
      38
    ],
    [
      374,
      -300
    ],
    [
      -390,
      -293
    ],
    [
      502,
      -127
    ],
    [
      750,
      70
    ],
    [
      236,
      103
    ],
    [
      296,
      -354
    ],
    [
      302,
      299
    ],
    [
      -283,
      251
    ],
    [
      179,
      202
    ],
    [
      338,
      27
    ],
    [
      223,
      59
    ],
    [
      224,
      -141
    ],
    [
      279,
      -321
    ],
    [
      310,
      47
    ],
    [
      491,
      -266
    ],
    [
      431,
      94
    ],
    [
      405,
      -14
    ],
    [
      -32,
      367
    ],
    [
      247,
      103
    ],
    [
      431,
      -200
    ],
    [
      -2,
      -559
    ],
    [
      177,
      471
    ],
    [
      223,
      -16
    ],
    [
      126,
      594
    ],
    [
      -298,
      364
    ],
    [
      -324,
      239
    ],
    [
      22,
      653
    ],
    [
      329,
      429
    ],
    [
      366,
      -95
    ],
    [
      281,
      -261
    ],
    [
      378,
      -666
    ],
    [
      -247,
      -290
    ],
    [
      517,
      -120
    ],
    [
      -1,
      -604
    ],
    [
      371,
      463
    ],
    [
      332,
      -380
    ],
    [
      -83,
      -438
    ],
    [
      269,
      -399
    ],
    [
      290,
      427
    ],
    [
      202,
      510
    ],
    [
      16,
      649
    ],
    [
      394,
      -46
    ],
    [
      411,
      -87
    ],
    [
      373,
      -293
    ],
    [
      17,
      -293
    ],
    [
      -207,
      -315
    ],
    [
      196,
      -316
    ],
    [
      -36,
      -288
    ],
    [
      -544,
      -413
    ],
    [
      -386,
      -91
    ],
    [
      -287,
      178
    ],
    [
      -83,
      -297
    ],
    [
      -268,
      -498
    ],
    [
      -81,
      -259
    ],
    [
      -322,
      -399
    ],
    [
      -397,
      -39
    ],
    [
      -220,
      -250
    ],
    [
      -18,
      -384
    ],
    [
      -323,
      -74
    ],
    [
      -340,
      -479
    ],
    [
      -301,
      -665
    ],
    [
      -108,
      -466
    ],
    [
      -16,
      -686
    ],
    [
      409,
      -99
    ],
    [
      125,
      -553
    ],
    [
      130,
      -448
    ],
    [
      388,
      117
    ],
    [
      517,
      -256
    ],
    [
      277,
      -225
    ],
    [
      199,
      -279
    ],
    [
      348,
      -163
    ],
    [
      294,
      -248
    ],
    [
      459,
      -34
    ],
    [
      302,
      -58
    ],
    [
      -45,
      -511
    ],
    [
      86,
      -594
    ],
    [
      201,
      -661
    ],
    [
      414,
      -561
    ],
    [
      214,
      192
    ],
    [
      150,
      607
    ],
    [
      -145,
      934
    ],
    [
      -196,
      311
    ],
    [
      445,
      276
    ],
    [
      314,
      415
    ],
    [
      154,
      411
    ],
    [
      -23,
      395
    ],
    [
      -188,
      502
    ],
    [
      -338,
      445
    ],
    [
      328,
      619
    ],
    [
      -121,
      535
    ],
    [
      -93,
      922
    ],
    [
      194,
      137
    ],
    [
      476,
      -161
    ],
    [
      286,
      -57
    ],
    [
      230,
      155
    ],
    [
      258,
      -200
    ],
    [
      342,
      -343
    ],
    [
      85,
      -229
    ],
    [
      495,
      -45
    ],
    [
      -8,
      -496
    ],
    [
      92,
      -747
    ],
    [
      254,
      -92
    ],
    [
      201,
      -348
    ],
    [
      402,
      328
    ],
    [
      266,
      652
    ],
    [
      184,
      274
    ],
    [
      216,
      -527
    ],
    [
      362,
      -754
    ],
    [
      307,
      -709
    ],
    [
      -112,
      -371
    ],
    [
      370,
      -333
    ],
    [
      250,
      -338
    ],
    [
      442,
      -152
    ],
    [
      179,
      -189
    ],
    [
      110,
      -500
    ],
    [
      216,
      -78
    ],
    [
      112,
      -223
    ],
    [
      20,
      -664
    ],
    [
      -202,
      -222
    ],
    [
      -199,
      -207
    ],
    [
      -458,
      -210
    ],
    [
      -349,
      -486
    ],
    [
      -470,
      -96
    ],
    [
      -594,
      125
    ],
    [
      -417,
      4
    ],
    [
      -287,
      -41
    ],
    [
      -233,
      -424
    ],
    [
      -354,
      -262
    ],
    [
      -401,
      -782
    ],
    [
      -320,
      -545
    ],
    [
      236,
      97
    ],
    [
      446,
      776
    ],
    [
      583,
      493
    ],
    [
      415,
      58
    ],
    [
      246,
      -289
    ],
    [
      -262,
      -397
    ],
    [
      88,
      -637
    ],
    [
      91,
      -446
    ],
    [
      361,
      -295
    ],
    [
      459,
      86
    ],
    [
      278,
      664
    ],
    [
      19,
      -429
    ],
    [
      180,
      -214
    ],
    [
      -344,
      -387
    ],
    [
      -615,
      -351
    ],
    [
      -276,
      -239
    ],
    [
      -310,
      -426
    ],
    [
      -211,
      44
    ],
    [
      -11,
      500
    ],
    [
      483,
      488
    ],
    [
      -445,
      -19
    ],
    [
      -309,
      -72
    ]
  ],
  [
    [
      31350,
      77248
    ],
    [
      -181,
      334
    ],
    [
      0,
      805
    ],
    [
      -123,
      171
    ],
    [
      -187,
      -100
    ],
    [
      -92,
      155
    ],
    [
      -212,
      -446
    ],
    [
      -84,
      -460
    ],
    [
      -99,
      -269
    ],
    [
      -118,
      -91
    ],
    [
      -89,
      -30
    ],
    [
      -28,
      -146
    ],
    [
      -512,
      0
    ],
    [
      -422,
      -4
    ],
    [
      -125,
      -109
    ],
    [
      -294,
      -425
    ],
    [
      -34,
      -46
    ],
    [
      -89,
      -231
    ],
    [
      -255,
      1
    ],
    [
      -273,
      -3
    ],
    [
      -125,
      -93
    ],
    [
      44,
      -116
    ],
    [
      25,
      -181
    ],
    [
      -5,
      -60
    ],
    [
      -363,
      -293
    ],
    [
      -286,
      -93
    ],
    [
      -323,
      -316
    ],
    [
      -70,
      0
    ],
    [
      -94,
      93
    ],
    [
      -31,
      85
    ],
    [
      6,
      61
    ],
    [
      61,
      207
    ],
    [
      131,
      325
    ],
    [
      81,
      349
    ],
    [
      -56,
      514
    ],
    [
      -59,
      536
    ],
    [
      -290,
      277
    ],
    [
      35,
      105
    ],
    [
      -41,
      73
    ],
    [
      -76,
      0
    ],
    [
      -56,
      93
    ],
    [
      -14,
      140
    ],
    [
      -54,
      -61
    ],
    [
      -75,
      18
    ],
    [
      17,
      59
    ],
    [
      -65,
      58
    ],
    [
      -27,
      155
    ],
    [
      -216,
      189
    ],
    [
      -224,
      197
    ],
    [
      -272,
      229
    ],
    [
      -261,
      214
    ],
    [
      -248,
      -167
    ],
    [
      -91,
      -6
    ],
    [
      -342,
      154
    ],
    [
      -225,
      -77
    ],
    [
      -269,
      183
    ],
    [
      -284,
      94
    ],
    [
      -194,
      36
    ],
    [
      -86,
      100
    ],
    [
      -49,
      325
    ],
    [
      -94,
      -3
    ],
    [
      -1,
      -227
    ],
    [
      -575,
      0
    ],
    [
      -951,
      0
    ],
    [
      -944,
      0
    ],
    [
      -833,
      0
    ],
    [
      -834,
      0
    ],
    [
      -819,
      0
    ],
    [
      -847,
      0
    ],
    [
      -273,
      0
    ],
    [
      -824,
      0
    ],
    [
      -789,
      0
    ]
  ],
  [
    [
      26668,
      87478
    ],
    [
      207,
      273
    ],
    [
      381,
      -6
    ],
    [
      -6,
      -114
    ],
    [
      -325,
      -326
    ],
    [
      -196,
      13
    ],
    [
      -61,
      160
    ]
  ],
  [
    [
      27840,
      93593
    ],
    [
      -306,
      313
    ],
    [
      12,
      213
    ],
    [
      133,
      39
    ],
    [
      636,
      -63
    ],
    [
      479,
      -325
    ],
    [
      25,
      -163
    ],
    [
      -296,
      17
    ],
    [
      -299,
      13
    ],
    [
      -304,
      -80
    ],
    [
      -80,
      36
    ]
  ],
  [
    [
      27690,
      87261
    ],
    [
      107,
      177
    ],
    [
      114,
      -13
    ],
    [
      70,
      -121
    ],
    [
      -108,
      -310
    ],
    [
      -123,
      50
    ],
    [
      -73,
      176
    ],
    [
      13,
      41
    ]
  ],
  [
    [
      23996,
      94879
    ],
    [
      -151,
      -229
    ],
    [
      -403,
      44
    ],
    [
      -337,
      155
    ],
    [
      148,
      266
    ],
    [
      399,
      159
    ],
    [
      243,
      -208
    ],
    [
      101,
      -187
    ]
  ],
  [
    [
      23933,
      96380
    ],
    [
      -126,
      -17
    ],
    [
      -521,
      38
    ],
    [
      -74,
      165
    ],
    [
      559,
      -9
    ],
    [
      195,
      -109
    ],
    [
      -33,
      -68
    ]
  ],
  [
    [
      23124,
      97116
    ],
    [
      332,
      -205
    ],
    [
      -76,
      -214
    ],
    [
      -411,
      -122
    ],
    [
      -226,
      138
    ],
    [
      -119,
      221
    ],
    [
      -22,
      245
    ],
    [
      360,
      -24
    ],
    [
      162,
      -39
    ]
  ],
  [
    [
      25514,
      94532
    ],
    [
      -449,
      73
    ],
    [
      -738,
      190
    ],
    [
      -96,
      325
    ],
    [
      -34,
      293
    ],
    [
      -279,
      258
    ],
    [
      -574,
      72
    ],
    [
      -322,
      183
    ],
    [
      104,
      242
    ],
    [
      573,
      -37
    ],
    [
      308,
      -190
    ],
    [
      547,
      1
    ],
    [
      240,
      -194
    ],
    [
      -64,
      -222
    ],
    [
      319,
      -134
    ],
    [
      177,
      -140
    ],
    [
      374,
      -26
    ],
    [
      406,
      -50
    ],
    [
      441,
      128
    ],
    [
      566,
      51
    ],
    [
      451,
      -42
    ],
    [
      298,
      -223
    ],
    [
      62,
      -244
    ],
    [
      -174,
      -157
    ],
    [
      -414,
      -127
    ],
    [
      -355,
      72
    ],
    [
      -797,
      -91
    ],
    [
      -570,
      -11
    ]
  ],
  [
    [
      19093,
      96754
    ],
    [
      392,
      -92
    ],
    [
      -93,
      -177
    ],
    [
      -518,
      -170
    ],
    [
      -411,
      191
    ],
    [
      224,
      188
    ],
    [
      406,
      60
    ]
  ],
  [
    [
      19177,
      97139
    ],
    [
      361,
      -120
    ],
    [
      -339,
      -115
    ],
    [
      -461,
      1
    ],
    [
      5,
      84
    ],
    [
      285,
      177
    ],
    [
      149,
      -27
    ]
  ],
  [
    [
      34555,
      80899
    ],
    [
      -148,
      -372
    ],
    [
      -184,
      -517
    ],
    [
      181,
      199
    ],
    [
      187,
      -126
    ],
    [
      -98,
      -206
    ],
    [
      247,
      -162
    ],
    [
      128,
      144
    ],
    [
      277,
      -182
    ],
    [
      -86,
      -433
    ],
    [
      194,
      101
    ],
    [
      36,
      -313
    ],
    [
      86,
      -367
    ],
    [
      -117,
      -520
    ],
    [
      -125,
      -22
    ],
    [
      -183,
      111
    ],
    [
      60,
      484
    ],
    [
      -77,
      75
    ],
    [
      -322,
      -513
    ],
    [
      -166,
      21
    ],
    [
      196,
      277
    ],
    [
      -267,
      144
    ],
    [
      -298,
      -35
    ],
    [
      -539,
      18
    ],
    [
      -43,
      175
    ],
    [
      173,
      208
    ],
    [
      -121,
      160
    ],
    [
      234,
      356
    ],
    [
      287,
      941
    ],
    [
      172,
      336
    ],
    [
      241,
      204
    ],
    [
      129,
      -26
    ],
    [
      -54,
      -160
    ]
  ],
  [
    [
      26699,
      89048
    ],
    [
      304,
      -203
    ],
    [
      318,
      -184
    ],
    [
      25,
      -281
    ],
    [
      204,
      46
    ],
    [
      199,
      -196
    ],
    [
      -247,
      -186
    ],
    [
      -432,
      142
    ],
    [
      -156,
      266
    ],
    [
      -275,
      -314
    ],
    [
      -396,
      -306
    ],
    [
      -95,
      346
    ],
    [
      -377,
      -57
    ],
    [
      242,
      292
    ],
    [
      35,
      465
    ],
    [
      95,
      542
    ],
    [
      201,
      -49
    ],
    [
      51,
      -259
    ],
    [
      143,
      91
    ],
    [
      161,
      -155
    ]
  ],
  [
    [
      28119,
      93327
    ],
    [
      263,
      235
    ],
    [
      616,
      -299
    ],
    [
      383,
      -282
    ],
    [
      36,
      -258
    ],
    [
      515,
      134
    ],
    [
      290,
      -376
    ],
    [
      670,
      -234
    ],
    [
      242,
      -238
    ],
    [
      263,
      -553
    ],
    [
      -510,
      -275
    ],
    [
      654,
      -386
    ],
    [
      441,
      -130
    ],
    [
      400,
      -543
    ],
    [
      437,
      -39
    ],
    [
      -87,
      -414
    ],
    [
      -487,
      -687
    ],
    [
      -342,
      253
    ],
    [
      -437,
      568
    ],
    [
      -359,
      -74
    ],
    [
      -35,
      -338
    ],
    [
      292,
      -344
    ],
    [
      377,
      -272
    ],
    [
      114,
      -157
    ],
    [
      181,
      -584
    ],
    [
      -96,
      -425
    ],
    [
      -350,
      160
    ],
    [
      -697,
      473
    ],
    [
      393,
      -509
    ],
    [
      289,
      -357
    ],
    [
      45,
      -206
    ],
    [
      -753,
      236
    ],
    [
      -596,
      343
    ],
    [
      -337,
      287
    ],
    [
      97,
      167
    ],
    [
      -414,
      304
    ],
    [
      -405,
      286
    ],
    [
      5,
      -171
    ],
    [
      -803,
      -94
    ],
    [
      -235,
      203
    ],
    [
      183,
      435
    ],
    [
      522,
      10
    ],
    [
      571,
      76
    ],
    [
      -92,
      211
    ],
    [
      96,
      294
    ],
    [
      360,
      576
    ],
    [
      -77,
      261
    ],
    [
      -107,
      203
    ],
    [
      -425,
      286
    ],
    [
      -563,
      201
    ],
    [
      178,
      150
    ],
    [
      -294,
      367
    ],
    [
      -245,
      34
    ],
    [
      -219,
      201
    ],
    [
      -149,
      -175
    ],
    [
      -503,
      -76
    ],
    [
      -1011,
      132
    ],
    [
      -588,
      174
    ],
    [
      -450,
      89
    ],
    [
      -231,
      207
    ],
    [
      290,
      270
    ],
    [
      -394,
      2
    ],
    [
      -88,
      599
    ],
    [
      213,
      528
    ],
    [
      286,
      241
    ],
    [
      717,
      158
    ],
    [
      -204,
      -382
    ],
    [
      219,
      -369
    ],
    [
      256,
      477
    ],
    [
      704,
      242
    ],
    [
      477,
      -611
    ],
    [
      -42,
      -387
    ],
    [
      550,
      172
    ]
  ],
  [
    [
      23749,
      94380
    ],
    [
      579,
      -20
    ],
    [
      530,
      -144
    ],
    [
      -415,
      -526
    ],
    [
      -331,
      -115
    ],
    [
      -298,
      -442
    ],
    [
      -317,
      22
    ],
    [
      -173,
      519
    ],
    [
      4,
      294
    ],
    [
      145,
      251
    ],
    [
      276,
      161
    ]
  ],
  [
    [
      15873,
      95551
    ],
    [
      472,
      442
    ],
    [
      570,
      383
    ],
    [
      426,
      -9
    ],
    [
      381,
      87
    ],
    [
      -38,
      -454
    ],
    [
      -214,
      -205
    ],
    [
      -259,
      -29
    ],
    [
      -517,
      -252
    ],
    [
      -444,
      -91
    ],
    [
      -377,
      128
    ]
  ],
  [
    [
      13136,
      82508
    ],
    [
      267,
      47
    ],
    [
      -84,
      -671
    ],
    [
      242,
      -475
    ],
    [
      -111,
      1
    ],
    [
      -167,
      270
    ],
    [
      -103,
      272
    ],
    [
      -140,
      184
    ],
    [
      -51,
      260
    ],
    [
      16,
      188
    ],
    [
      131,
      -76
    ]
  ],
  [
    [
      20696,
      97433
    ],
    [
      546,
      -81
    ],
    [
      751,
      -215
    ],
    [
      212,
      -281
    ],
    [
      108,
      -247
    ],
    [
      -453,
      66
    ],
    [
      -457,
      192
    ],
    [
      -619,
      21
    ],
    [
      268,
      176
    ],
    [
      -335,
      142
    ],
    [
      -21,
      227
    ]
  ],
  [
    [
      15692,
      79240
    ],
    [
      -140,
      -82
    ],
    [
      -456,
      269
    ],
    [
      -84,
      209
    ],
    [
      -248,
      207
    ],
    [
      -50,
      168
    ],
    [
      -286,
      107
    ],
    [
      -107,
      321
    ],
    [
      24,
      137
    ],
    [
      291,
      -129
    ],
    [
      171,
      -89
    ],
    [
      261,
      -63
    ],
    [
      94,
      -204
    ],
    [
      138,
      -280
    ],
    [
      277,
      -244
    ],
    [
      115,
      -327
    ]
  ],
  [
    [
      16239,
      94566
    ],
    [
      397,
      -123
    ],
    [
      709,
      -33
    ],
    [
      270,
      -171
    ],
    [
      298,
      -249
    ],
    [
      -349,
      -149
    ],
    [
      -681,
      -415
    ],
    [
      -344,
      -414
    ],
    [
      0,
      -257
    ],
    [
      -731,
      -285
    ],
    [
      -147,
      259
    ],
    [
      -641,
      312
    ],
    [
      119,
      250
    ],
    [
      192,
      432
    ],
    [
      241,
      388
    ],
    [
      -272,
      362
    ],
    [
      939,
      93
    ]
  ],
  [
    [
      20050,
      95391
    ],
    [
      247,
      99
    ],
    [
      291,
      -26
    ],
    [
      49,
      -289
    ],
    [
      -169,
      -281
    ],
    [
      -940,
      -91
    ],
    [
      -701,
      -256
    ],
    [
      -423,
      -14
    ],
    [
      -35,
      193
    ],
    [
      577,
      261
    ],
    [
      -1255,
      -70
    ],
    [
      -389,
      106
    ],
    [
      379,
      577
    ],
    [
      262,
      165
    ],
    [
      782,
      -199
    ],
    [
      493,
      -350
    ],
    [
      485,
      -45
    ],
    [
      -397,
      565
    ],
    [
      255,
      215
    ],
    [
      286,
      -68
    ],
    [
      94,
      -282
    ],
    [
      109,
      -210
    ]
  ],
  [
    [
      20410,
      93755
    ],
    [
      311,
      -239
    ],
    [
      175,
      -575
    ],
    [
      86,
      -417
    ],
    [
      466,
      -293
    ],
    [
      502,
      -279
    ],
    [
      -31,
      -260
    ],
    [
      -456,
      -48
    ],
    [
      178,
      -227
    ],
    [
      -94,
      -217
    ],
    [
      -503,
      93
    ],
    [
      -478,
      160
    ],
    [
      -322,
      -36
    ],
    [
      -522,
      -201
    ],
    [
      -704,
      -88
    ],
    [
      -494,
      -56
    ],
    [
      -151,
      279
    ],
    [
      -379,
      161
    ],
    [
      -246,
      -66
    ],
    [
      -343,
      468
    ],
    [
      185,
      62
    ],
    [
      429,
      101
    ],
    [
      392,
      -26
    ],
    [
      362,
      103
    ],
    [
      -537,
      138
    ],
    [
      -594,
      -47
    ],
    [
      -394,
      12
    ],
    [
      -146,
      217
    ],
    [
      644,
      237
    ],
    [
      -428,
      -9
    ],
    [
      -485,
      156
    ],
    [
      233,
      443
    ],
    [
      193,
      235
    ],
    [
      744,
      359
    ],
    [
      284,
      -114
    ],
    [
      -139,
      -277
    ],
    [
      618,
      179
    ],
    [
      386,
      -298
    ],
    [
      314,
      302
    ],
    [
      254,
      -194
    ],
    [
      227,
      -580
    ],
    [
      140,
      244
    ],
    [
      -197,
      606
    ],
    [
      244,
      86
    ],
    [
      276,
      -94
    ]
  ],
  [
    [
      22100,
      93536
    ],
    [
      -306,
      386
    ],
    [
      329,
      286
    ],
    [
      331,
      -124
    ],
    [
      496,
      75
    ],
    [
      72,
      -172
    ],
    [
      -259,
      -283
    ],
    [
      420,
      -254
    ],
    [
      -50,
      -532
    ],
    [
      -455,
      -229
    ],
    [
      -268,
      50
    ],
    [
      -192,
      225
    ],
    [
      -690,
      456
    ],
    [
      5,
      189
    ],
    [
      567,
      -73
    ]
  ],
  [
    [
      20389,
      94064
    ],
    [
      372,
      24
    ],
    [
      211,
      -130
    ],
    [
      -244,
      -390
    ],
    [
      -434,
      413
    ],
    [
      95,
      83
    ]
  ],
  [
    [
      22639,
      95907
    ],
    [
      212,
      -273
    ],
    [
      9,
      -303
    ],
    [
      -127,
      -440
    ],
    [
      -458,
      -60
    ],
    [
      -298,
      94
    ],
    [
      5,
      345
    ],
    [
      -455,
      -46
    ],
    [
      -18,
      457
    ],
    [
      299,
      -18
    ],
    [
      419,
      201
    ],
    [
      390,
      -34
    ],
    [
      22,
      77
    ]
  ],
  [
    [
      23329,
      98201
    ],
    [
      192,
      180
    ],
    [
      285,
      42
    ],
    [
      -122,
      135
    ],
    [
      646,
      30
    ],
    [
      355,
      -315
    ],
    [
      468,
      -127
    ],
    [
      455,
      -112
    ],
    [
      220,
      -390
    ],
    [
      334,
      -190
    ],
    [
      -381,
      -176
    ],
    [
      -513,
      -445
    ],
    [
      -492,
      -42
    ],
    [
      -575,
      76
    ],
    [
      -299,
      240
    ],
    [
      4,
      215
    ],
    [
      220,
      157
    ],
    [
      -508,
      -4
    ],
    [
      -306,
      196
    ],
    [
      -176,
      268
    ],
    [
      193,
      262
    ]
  ],
  [
    [
      24559,
      98965
    ],
    [
      413,
      112
    ],
    [
      324,
      19
    ],
    [
      545,
      96
    ],
    [
      409,
      220
    ],
    [
      344,
      -30
    ],
    [
      300,
      -166
    ],
    [
      211,
      319
    ],
    [
      367,
      95
    ],
    [
      498,
      65
    ],
    [
      849,
      24
    ],
    [
      148,
      -63
    ],
    [
      802,
      100
    ],
    [
      601,
      -38
    ],
    [
      602,
      -37
    ],
    [
      742,
      -47
    ],
    [
      597,
      -75
    ],
    [
      508,
      -161
    ],
    [
      -12,
      -157
    ],
    [
      -678,
      -257
    ],
    [
      -672,
      -119
    ],
    [
      -251,
      -133
    ],
    [
      605,
      3
    ],
    [
      -656,
      -358
    ],
    [
      -452,
      -167
    ],
    [
      -476,
      -483
    ],
    [
      -573,
      -98
    ],
    [
      -177,
      -120
    ],
    [
      -841,
      -64
    ],
    [
      383,
      -74
    ],
    [
      -192,
      -105
    ],
    [
      230,
      -292
    ],
    [
      -264,
      -202
    ],
    [
      -429,
      -167
    ],
    [
      -132,
      -232
    ],
    [
      -388,
      -176
    ],
    [
      39,
      -134
    ],
    [
      475,
      23
    ],
    [
      6,
      -144
    ],
    [
      -742,
      -355
    ],
    [
      -726,
      163
    ],
    [
      -816,
      -91
    ],
    [
      -414,
      71
    ],
    [
      -525,
      31
    ],
    [
      -35,
      284
    ],
    [
      514,
      133
    ],
    [
      -137,
      427
    ],
    [
      170,
      41
    ],
    [
      742,
      -255
    ],
    [
      -379,
      379
    ],
    [
      -450,
      113
    ],
    [
      225,
      229
    ],
    [
      492,
      141
    ],
    [
      79,
      206
    ],
    [
      -392,
      231
    ],
    [
      -118,
      304
    ],
    [
      759,
      -26
    ],
    [
      220,
      -64
    ],
    [
      433,
      216
    ],
    [
      -625,
      68
    ],
    [
      -972,
      -38
    ],
    [
      -491,
      201
    ],
    [
      -232,
      239
    ],
    [
      -324,
      173
    ],
    [
      -61,
      202
    ]
  ],
  [
    [
      29106,
      90427
    ],
    [
      -180,
      -174
    ],
    [
      -312,
      -30
    ],
    [
      -69,
      289
    ],
    [
      118,
      331
    ],
    [
      255,
      82
    ],
    [
      217,
      -163
    ],
    [
      3,
      -253
    ],
    [
      -32,
      -82
    ]
  ],
  [
    [
      23262,
      91636
    ],
    [
      169,
      -226
    ],
    [
      -173,
      -207
    ],
    [
      -374,
      179
    ],
    [
      -226,
      -65
    ],
    [
      -380,
      266
    ],
    [
      245,
      183
    ],
    [
      194,
      256
    ],
    [
      295,
      -168
    ],
    [
      166,
      -106
    ],
    [
      84,
      -112
    ]
  ],
  [
    [
      32078,
      80046
    ],
    [
      96,
      49
    ],
    [
      365,
      -148
    ],
    [
      284,
      -247
    ],
    [
      8,
      -108
    ],
    [
      -135,
      -11
    ],
    [
      -360,
      186
    ],
    [
      -258,
      279
    ]
  ],
  [
    [
      32218,
      78370
    ],
    [
      97,
      -288
    ],
    [
      202,
      -79
    ],
    [
      257,
      16
    ],
    [
      -137,
      -242
    ],
    [
      -102,
      -38
    ],
    [
      -353,
      250
    ],
    [
      -69,
      198
    ],
    [
      105,
      183
    ]
  ],
  [
    [
      31350,
      77248
    ],
    [
      48,
      -194
    ],
    [
      -296,
      -286
    ],
    [
      -286,
      -204
    ],
    [
      -293,
      -175
    ],
    [
      -147,
      -351
    ],
    [
      -47,
      -133
    ],
    [
      -3,
      -313
    ],
    [
      92,
      -313
    ],
    [
      115,
      -15
    ],
    [
      -29,
      216
    ],
    [
      83,
      -131
    ],
    [
      -22,
      -169
    ],
    [
      -188,
      -96
    ],
    [
      -133,
      11
    ],
    [
      -205,
      -103
    ],
    [
      -121,
      -29
    ],
    [
      -162,
      -29
    ],
    [
      -231,
      -171
    ],
    [
      408,
      111
    ],
    [
      82,
      -112
    ],
    [
      -389,
      -177
    ],
    [
      -177,
      -1
    ],
    [
      8,
      72
    ],
    [
      -84,
      -164
    ],
    [
      82,
      -27
    ],
    [
      -60,
      -424
    ],
    [
      -203,
      -455
    ],
    [
      -20,
      152
    ],
    [
      -61,
      30
    ],
    [
      -91,
      148
    ],
    [
      57,
      -318
    ],
    [
      69,
      -105
    ],
    [
      5,
      -223
    ],
    [
      -89,
      -230
    ],
    [
      -157,
      -472
    ],
    [
      -25,
      24
    ],
    [
      86,
      402
    ],
    [
      -142,
      225
    ],
    [
      -33,
      491
    ],
    [
      -53,
      -255
    ],
    [
      59,
      -375
    ],
    [
      -183,
      93
    ],
    [
      191,
      -191
    ],
    [
      12,
      -562
    ],
    [
      79,
      -41
    ],
    [
      29,
      -204
    ],
    [
      39,
      -591
    ],
    [
      -176,
      -439
    ],
    [
      -288,
      -175
    ],
    [
      -182,
      -346
    ],
    [
      -139,
      -38
    ],
    [
      -141,
      -217
    ],
    [
      -39,
      -199
    ],
    [
      -305,
      -383
    ],
    [
      -157,
      -281
    ],
    [
      -131,
      -351
    ],
    [
      -43,
      -419
    ],
    [
      50,
      -411
    ],
    [
      92,
      -505
    ],
    [
      124,
      -418
    ],
    [
      1,
      -256
    ],
    [
      132,
      -685
    ],
    [
      -9,
      -398
    ],
    [
      -12,
      -230
    ],
    [
      -69,
      -361
    ],
    [
      -83,
      -75
    ],
    [
      -137,
      72
    ],
    [
      -44,
      259
    ],
    [
      -105,
      136
    ],
    [
      -148,
      508
    ],
    [
      -129,
      452
    ],
    [
      -42,
      231
    ],
    [
      57,
      393
    ],
    [
      -77,
      325
    ],
    [
      -217,
      494
    ],
    [
      -108,
      90
    ],
    [
      -281,
      -268
    ],
    [
      -49,
      30
    ],
    [
      -135,
      275
    ],
    [
      -174,
      147
    ],
    [
      -314,
      -75
    ],
    [
      -247,
      66
    ],
    [
      -212,
      -41
    ],
    [
      -114,
      -92
    ],
    [
      50,
      -157
    ],
    [
      -5,
      -240
    ],
    [
      59,
      -117
    ],
    [
      -53,
      -77
    ],
    [
      -103,
      87
    ],
    [
      -104,
      -112
    ],
    [
      -202,
      18
    ],
    [
      -207,
      312
    ],
    [
      -242,
      -73
    ],
    [
      -202,
      137
    ],
    [
      -173,
      -42
    ],
    [
      -234,
      -138
    ],
    [
      -253,
      -438
    ],
    [
      -276,
      -255
    ],
    [
      -152,
      -282
    ],
    [
      -63,
      -266
    ],
    [
      -3,
      -407
    ],
    [
      14,
      -284
    ],
    [
      52,
      -201
    ]
  ],
  [
    [
      23016,
      65864
    ],
    [
      -108,
      -18
    ],
    [
      -197,
      130
    ],
    [
      -217,
      184
    ],
    [
      -78,
      277
    ],
    [
      -61,
      414
    ],
    [
      -164,
      337
    ],
    [
      -96,
      346
    ],
    [
      -139,
      404
    ],
    [
      -196,
      236
    ],
    [
      -227,
      -11
    ],
    [
      -175,
      -467
    ],
    [
      -230,
      177
    ],
    [
      -144,
      178
    ],
    [
      -69,
      325
    ],
    [
      -92,
      309
    ],
    [
      -165,
      260
    ],
    [
      -142,
      186
    ],
    [
      -102,
      210
    ],
    [
      -481,
      0
    ],
    [
      0,
      -244
    ],
    [
      -221,
      0
    ],
    [
      -552,
      -4
    ],
    [
      -634,
      416
    ],
    [
      -419,
      287
    ],
    [
      26,
      116
    ],
    [
      -353,
      -64
    ],
    [
      -316,
      -46
    ]
  ],
  [
    [
      17464,
      69802
    ],
    [
      -46,
      302
    ],
    [
      -180,
      340
    ],
    [
      -130,
      71
    ],
    [
      -30,
      169
    ],
    [
      -156,
      30
    ],
    [
      -100,
      159
    ],
    [
      -258,
      59
    ],
    [
      -71,
      95
    ],
    [
      -33,
      324
    ],
    [
      -270,
      594
    ],
    [
      -231,
      821
    ],
    [
      10,
      137
    ],
    [
      -123,
      195
    ],
    [
      -215,
      495
    ],
    [
      -38,
      482
    ],
    [
      -148,
      323
    ],
    [
      61,
      489
    ],
    [
      -10,
      507
    ],
    [
      -89,
      453
    ],
    [
      109,
      557
    ],
    [
      34,
      536
    ],
    [
      33,
      536
    ],
    [
      -50,
      792
    ],
    [
      -88,
      506
    ],
    [
      -80,
      274
    ],
    [
      33,
      115
    ],
    [
      402,
      -200
    ],
    [
      148,
      -558
    ],
    [
      69,
      156
    ],
    [
      -45,
      484
    ],
    [
      -94,
      485
    ]
  ],
  [
    [
      6833,
      62443
    ],
    [
      49,
      -51
    ],
    [
      45,
      -79
    ],
    [
      71,
      -207
    ],
    [
      -7,
      -33
    ],
    [
      -108,
      -126
    ],
    [
      -89,
      -92
    ],
    [
      -41,
      -99
    ],
    [
      -69,
      84
    ],
    [
      8,
      165
    ],
    [
      -46,
      216
    ],
    [
      14,
      65
    ],
    [
      48,
      97
    ],
    [
      -19,
      116
    ],
    [
      16,
      55
    ],
    [
      21,
      -11
    ],
    [
      107,
      -100
    ]
  ],
  [
    [
      6668,
      62848
    ],
    [
      -23,
      -71
    ],
    [
      -94,
      -43
    ],
    [
      -47,
      125
    ],
    [
      -32,
      48
    ],
    [
      -3,
      37
    ],
    [
      27,
      50
    ],
    [
      99,
      -56
    ],
    [
      73,
      -90
    ]
  ],
  [
    [
      6456,
      63091
    ],
    [
      -9,
      -63
    ],
    [
      -149,
      17
    ],
    [
      21,
      72
    ],
    [
      137,
      -26
    ]
  ],
  [
    [
      6104,
      63411
    ],
    [
      23,
      -38
    ],
    [
      80,
      -196
    ],
    [
      -15,
      -34
    ],
    [
      -19,
      8
    ],
    [
      -97,
      21
    ],
    [
      -35,
      133
    ],
    [
      -11,
      24
    ],
    [
      74,
      82
    ]
  ],
  [
    [
      5732,
      63705
    ],
    [
      5,
      -138
    ],
    [
      -33,
      -58
    ],
    [
      -93,
      107
    ],
    [
      14,
      43
    ],
    [
      43,
      58
    ],
    [
      64,
      -12
    ]
  ],
  [
    [
      3759,
      86256
    ],
    [
      220,
      -54
    ],
    [
      27,
      -226
    ],
    [
      -171,
      -92
    ],
    [
      -182,
      110
    ],
    [
      -168,
      161
    ],
    [
      274,
      101
    ]
  ],
  [
    [
      7436,
      84829
    ],
    [
      185,
      -40
    ],
    [
      117,
      -183
    ],
    [
      -240,
      -281
    ],
    [
      -277,
      -225
    ],
    [
      -142,
      152
    ],
    [
      -43,
      277
    ],
    [
      252,
      210
    ],
    [
      148,
      90
    ]
  ],
  [
    [
      13740,
      82958
    ],
    [
      -153,
      223
    ],
    [
      -245,
      188
    ],
    [
      -78,
      515
    ],
    [
      -358,
      478
    ],
    [
      -150,
      558
    ],
    [
      -267,
      38
    ],
    [
      -441,
      15
    ],
    [
      -326,
      170
    ],
    [
      -574,
      613
    ],
    [
      -266,
      112
    ],
    [
      -486,
      211
    ],
    [
      -385,
      -51
    ],
    [
      -546,
      272
    ],
    [
      -330,
      252
    ],
    [
      -309,
      -125
    ],
    [
      58,
      -411
    ],
    [
      -154,
      -38
    ],
    [
      -321,
      -123
    ],
    [
      -245,
      -199
    ],
    [
      -308,
      -126
    ],
    [
      -39,
      348
    ],
    [
      125,
      580
    ],
    [
      295,
      182
    ],
    [
      -76,
      148
    ],
    [
      -354,
      -329
    ],
    [
      -190,
      -394
    ],
    [
      -400,
      -420
    ],
    [
      203,
      -287
    ],
    [
      -262,
      -424
    ],
    [
      -299,
      -248
    ],
    [
      -278,
      -180
    ],
    [
      -69,
      -261
    ],
    [
      -434,
      -305
    ],
    [
      -87,
      -278
    ],
    [
      -325,
      -252
    ],
    [
      -191,
      45
    ],
    [
      -259,
      -165
    ],
    [
      -282,
      -201
    ],
    [
      -231,
      -197
    ],
    [
      -477,
      -169
    ],
    [
      -43,
      99
    ],
    [
      304,
      276
    ],
    [
      271,
      182
    ],
    [
      296,
      324
    ],
    [
      345,
      66
    ],
    [
      137,
      243
    ],
    [
      385,
      353
    ],
    [
      62,
      119
    ],
    [
      205,
      208
    ],
    [
      48,
      448
    ],
    [
      141,
      349
    ],
    [
      -320,
      -179
    ],
    [
      -90,
      102
    ],
    [
      -150,
      -215
    ],
    [
      -181,
      300
    ],
    [
      -75,
      -212
    ],
    [
      -104,
      294
    ],
    [
      -278,
      -236
    ],
    [
      -170,
      0
    ],
    [
      -24,
      352
    ],
    [
      50,
      216
    ],
    [
      -179,
      211
    ],
    [
      -361,
      -113
    ],
    [
      -235,
      277
    ],
    [
      -190,
      142
    ],
    [
      -1,
      334
    ],
    [
      -214,
      252
    ],
    [
      108,
      340
    ],
    [
      226,
      330
    ],
    [
      99,
      303
    ],
    [
      225,
      43
    ],
    [
      191,
      -94
    ],
    [
      224,
      285
    ],
    [
      201,
      -51
    ],
    [
      212,
      183
    ],
    [
      -52,
      270
    ],
    [
      -155,
      106
    ],
    [
      205,
      228
    ],
    [
      -170,
      -7
    ],
    [
      -295,
      -128
    ],
    [
      -85,
      -131
    ],
    [
      -219,
      131
    ],
    [
      -392,
      -67
    ],
    [
      -407,
      142
    ],
    [
      -117,
      238
    ],
    [
      -351,
      343
    ],
    [
      390,
      247
    ],
    [
      620,
      289
    ],
    [
      228,
      0
    ],
    [
      -38,
      -296
    ],
    [
      586,
      23
    ],
    [
      -225,
      366
    ],
    [
      -342,
      225
    ],
    [
      -197,
      296
    ],
    [
      -267,
      252
    ],
    [
      -381,
      187
    ],
    [
      155,
      309
    ],
    [
      493,
      19
    ],
    [
      350,
      270
    ],
    [
      66,
      287
    ],
    [
      284,
      281
    ],
    [
      271,
      68
    ],
    [
      526,
      262
    ],
    [
      256,
      -40
    ],
    [
      427,
      315
    ],
    [
      421,
      -124
    ],
    [
      201,
      -266
    ],
    [
      123,
      114
    ],
    [
      469,
      -35
    ],
    [
      -16,
      -136
    ],
    [
      425,
      -101
    ],
    [
      283,
      59
    ],
    [
      585,
      -186
    ],
    [
      534,
      -56
    ],
    [
      214,
      -77
    ],
    [
      370,
      96
    ],
    [
      421,
      -177
    ],
    [
      302,
      -83
    ]
  ],
  [
    [
      2297,
      88264
    ],
    [
      171,
      -113
    ],
    [
      173,
      61
    ],
    [
      225,
      -156
    ],
    [
      276,
      -79
    ],
    [
      -23,
      -64
    ],
    [
      -211,
      -125
    ],
    [
      -211,
      128
    ],
    [
      -106,
      107
    ],
    [
      -245,
      -34
    ],
    [
      -66,
      52
    ],
    [
      17,
      223
    ]
  ],
  [
    [
      74266,
      79657
    ],
    [
      -212,
      -393
    ],
    [
      -230,
      -56
    ],
    [
      -13,
      -592
    ],
    [
      -155,
      -267
    ],
    [
      -551,
      194
    ],
    [
      -200,
      -1058
    ],
    [
      -143,
      -131
    ],
    [
      -550,
      -236
    ],
    [
      250,
      -1026
    ],
    [
      -190,
      -154
    ],
    [
      22,
      -337
    ]
  ],
  [
    [
      72294,
      75601
    ],
    [
      -171,
      87
    ],
    [
      -140,
      212
    ],
    [
      -412,
      62
    ],
    [
      -461,
      16
    ],
    [
      -100,
      -65
    ],
    [
      -396,
      248
    ],
    [
      -158,
      -122
    ],
    [
      -43,
      -349
    ],
    [
      -457,
      204
    ],
    [
      -183,
      -84
    ],
    [
      -62,
      -259
    ]
  ],
  [
    [
      69711,
      75551
    ],
    [
      -159,
      -109
    ],
    [
      -367,
      -412
    ],
    [
      -121,
      -422
    ],
    [
      -104,
      -4
    ],
    [
      -76,
      280
    ],
    [
      -353,
      19
    ],
    [
      -57,
      484
    ],
    [
      -135,
      4
    ],
    [
      21,
      593
    ],
    [
      -333,
      431
    ],
    [
      -476,
      -46
    ],
    [
      -326,
      -86
    ],
    [
      -265,
      533
    ],
    [
      -227,
      223
    ],
    [
      -431,
      423
    ],
    [
      -52,
      51
    ],
    [
      -715,
      -349
    ],
    [
      11,
      -2178
    ]
  ],
  [
    [
      65546,
      74986
    ],
    [
      -142,
      -29
    ],
    [
      -195,
      463
    ],
    [
      -188,
      166
    ],
    [
      -315,
      -123
    ],
    [
      -123,
      -197
    ]
  ],
  [
    [
      64583,
      75266
    ],
    [
      -15,
      144
    ],
    [
      68,
      246
    ],
    [
      -53,
      206
    ],
    [
      -322,
      202
    ],
    [
      -125,
      530
    ],
    [
      -154,
      150
    ],
    [
      -9,
      192
    ],
    [
      270,
      -56
    ],
    [
      11,
      432
    ],
    [
      236,
      96
    ],
    [
      243,
      -88
    ],
    [
      50,
      576
    ],
    [
      -50,
      365
    ],
    [
      -278,
      -28
    ],
    [
      -236,
      144
    ],
    [
      -321,
      -260
    ],
    [
      -259,
      -124
    ]
  ],
  [
    [
      63639,
      77993
    ],
    [
      -142,
      96
    ],
    [
      29,
      304
    ],
    [
      -177,
      395
    ],
    [
      -207,
      -17
    ],
    [
      -235,
      401
    ],
    [
      160,
      448
    ],
    [
      -81,
      120
    ],
    [
      222,
      649
    ],
    [
      285,
      -342
    ],
    [
      35,
      431
    ],
    [
      573,
      643
    ],
    [
      434,
      15
    ],
    [
      612,
      -409
    ],
    [
      329,
      -239
    ],
    [
      295,
      249
    ],
    [
      440,
      12
    ],
    [
      356,
      -306
    ],
    [
      80,
      175
    ],
    [
      391,
      -25
    ],
    [
      69,
      280
    ],
    [
      -450,
      406
    ],
    [
      267,
      288
    ],
    [
      -52,
      161
    ],
    [
      266,
      153
    ],
    [
      -200,
      405
    ],
    [
      127,
      202
    ],
    [
      1039,
      205
    ],
    [
      136,
      146
    ],
    [
      695,
      218
    ],
    [
      250,
      245
    ],
    [
      499,
      -127
    ],
    [
      88,
      -612
    ],
    [
      290,
      144
    ],
    [
      356,
      -202
    ],
    [
      -23,
      -322
    ],
    [
      267,
      33
    ],
    [
      696,
      558
    ],
    [
      -102,
      -185
    ],
    [
      355,
      -457
    ],
    [
      620,
      -1500
    ],
    [
      148,
      309
    ],
    [
      383,
      -340
    ],
    [
      399,
      151
    ],
    [
      154,
      -106
    ],
    [
      133,
      -341
    ],
    [
      194,
      -115
    ],
    [
      119,
      -251
    ],
    [
      358,
      79
    ],
    [
      147,
      -361
    ]
  ],
  [
    [
      69711,
      75551
    ],
    [
      83,
      -58
    ],
    [
      -234,
      -382
    ],
    [
      205,
      -223
    ],
    [
      198,
      147
    ],
    [
      329,
      -311
    ],
    [
      -355,
      -425
    ],
    [
      -212,
      58
    ]
  ],
  [
    [
      69725,
      74357
    ],
    [
      -114,
      -15
    ],
    [
      -40,
      164
    ],
    [
      58,
      274
    ],
    [
      -371,
      -137
    ],
    [
      -89,
      -380
    ],
    [
      -132,
      -326
    ],
    [
      -232,
      28
    ],
    [
      -72,
      -261
    ],
    [
      204,
      -140
    ],
    [
      60,
      -440
    ],
    [
      -156,
      -598
    ]
  ],
  [
    [
      68841,
      72526
    ],
    [
      -210,
      124
    ],
    [
      -154,
      4
    ]
  ],
  [
    [
      68477,
      72654
    ],
    [
      7,
      362
    ],
    [
      -369,
      253
    ],
    [
      -291,
      289
    ],
    [
      -181,
      278
    ],
    [
      -317,
      408
    ],
    [
      -137,
      609
    ],
    [
      -93,
      108
    ],
    [
      -301,
      -27
    ],
    [
      -106,
      121
    ],
    [
      -30,
      471
    ],
    [
      -374,
      312
    ],
    [
      -234,
      -343
    ],
    [
      -237,
      -204
    ],
    [
      45,
      -297
    ],
    [
      -313,
      -8
    ]
  ],
  [
    [
      89166,
      49043
    ],
    [
      482,
      -407
    ],
    [
      513,
      -338
    ],
    [
      192,
      -302
    ],
    [
      154,
      -297
    ],
    [
      43,
      -349
    ],
    [
      462,
      -365
    ],
    [
      68,
      -313
    ],
    [
      -256,
      -64
    ],
    [
      62,
      -393
    ],
    [
      248,
      -388
    ],
    [
      180,
      -627
    ],
    [
      159,
      20
    ],
    [
      -11,
      -262
    ],
    [
      215,
      -100
    ],
    [
      -84,
      -111
    ],
    [
      295,
      -249
    ],
    [
      -30,
      -171
    ],
    [
      -184,
      -41
    ],
    [
      -69,
      153
    ],
    [
      -238,
      66
    ],
    [
      -281,
      89
    ],
    [
      -216,
      377
    ],
    [
      -158,
      325
    ],
    [
      -144,
      517
    ],
    [
      -362,
      259
    ],
    [
      -235,
      -169
    ],
    [
      -170,
      -195
    ],
    [
      35,
      -436
    ],
    [
      -218,
      -203
    ],
    [
      -155,
      99
    ],
    [
      -288,
      25
    ]
  ],
  [
    [
      89175,
      45193
    ],
    [
      -4,
      1925
    ],
    [
      -5,
      1925
    ]
  ],
  [
    [
      92399,
      48417
    ],
    [
      106,
      -189
    ],
    [
      33,
      -307
    ],
    [
      -87,
      -157
    ],
    [
      -52,
      348
    ],
    [
      -65,
      229
    ],
    [
      -126,
      193
    ],
    [
      -158,
      252
    ],
    [
      -200,
      174
    ],
    [
      77,
      143
    ],
    [
      150,
      -166
    ],
    [
      94,
      -130
    ],
    [
      117,
      -142
    ],
    [
      111,
      -248
    ]
  ],
  [
    [
      92027,
      47129
    ],
    [
      -152,
      -144
    ],
    [
      -142,
      -138
    ],
    [
      -148,
      1
    ],
    [
      -228,
      171
    ],
    [
      -158,
      165
    ],
    [
      23,
      183
    ],
    [
      249,
      -86
    ],
    [
      152,
      46
    ],
    [
      42,
      283
    ],
    [
      40,
      15
    ],
    [
      27,
      -314
    ],
    [
      158,
      45
    ],
    [
      78,
      202
    ],
    [
      155,
      211
    ],
    [
      -30,
      348
    ],
    [
      166,
      11
    ],
    [
      56,
      -97
    ],
    [
      -5,
      -327
    ],
    [
      -93,
      -361
    ],
    [
      -146,
      -48
    ],
    [
      -44,
      -166
    ]
  ],
  [
    [
      92988,
      47425
    ],
    [
      84,
      -134
    ],
    [
      135,
      -375
    ],
    [
      131,
      -200
    ],
    [
      -39,
      -166
    ],
    [
      -78,
      -59
    ],
    [
      -120,
      227
    ],
    [
      -122,
      375
    ],
    [
      -59,
      450
    ],
    [
      38,
      57
    ],
    [
      30,
      -175
    ]
  ],
  [
    [
      89175,
      45193
    ],
    [
      -247,
      485
    ],
    [
      -282,
      118
    ],
    [
      -69,
      -168
    ],
    [
      -352,
      -18
    ],
    [
      118,
      481
    ],
    [
      175,
      164
    ],
    [
      -72,
      642
    ],
    [
      -134,
      496
    ],
    [
      -538,
      500
    ],
    [
      -229,
      50
    ],
    [
      -417,
      546
    ],
    [
      -82,
      -287
    ],
    [
      -107,
      -52
    ],
    [
      -63,
      216
    ],
    [
      -1,
      257
    ],
    [
      -212,
      290
    ],
    [
      299,
      213
    ],
    [
      198,
      -11
    ],
    [
      -23,
      156
    ],
    [
      -407,
      1
    ],
    [
      -110,
      352
    ],
    [
      -248,
      109
    ],
    [
      -117,
      293
    ],
    [
      374,
      143
    ],
    [
      142,
      192
    ],
    [
      446,
      -242
    ],
    [
      44,
      -220
    ],
    [
      78,
      -955
    ],
    [
      287,
      -354
    ],
    [
      232,
      627
    ],
    [
      319,
      356
    ],
    [
      247,
      1
    ],
    [
      238,
      -206
    ],
    [
      206,
      -212
    ],
    [
      298,
      -113
    ]
  ],
  [
    [
      84713,
      45326
    ],
    [
      28,
      -117
    ],
    [
      5,
      -179
    ]
  ],
  [
    [
      84746,
      45030
    ],
    [
      -181,
      -441
    ],
    [
      -238,
      -130
    ],
    [
      -33,
      71
    ],
    [
      25,
      201
    ],
    [
      119,
      360
    ],
    [
      275,
      235
    ]
  ],
  [
    [
      87280,
      46506
    ],
    [
      -27,
      445
    ],
    [
      49,
      212
    ],
    [
      58,
      200
    ],
    [
      63,
      -173
    ],
    [
      0,
      -282
    ],
    [
      -143,
      -402
    ]
  ],
  [
    [
      82744,
      53024
    ],
    [
      -158,
      -533
    ],
    [
      204,
      -560
    ],
    [
      -48,
      -272
    ],
    [
      312,
      -546
    ],
    [
      -329,
      -70
    ],
    [
      -93,
      -403
    ],
    [
      12,
      -535
    ],
    [
      -267,
      -404
    ],
    [
      -7,
      -589
    ],
    [
      -107,
      -903
    ],
    [
      -41,
      210
    ],
    [
      -316,
      -266
    ],
    [
      -110,
      361
    ],
    [
      -198,
      34
    ],
    [
      -139,
      189
    ],
    [
      -330,
      -212
    ],
    [
      -101,
      285
    ],
    [
      -182,
      -32
    ],
    [
      -229,
      68
    ],
    [
      -43,
      793
    ],
    [
      -138,
      164
    ],
    [
      -134,
      505
    ],
    [
      -38,
      517
    ],
    [
      32,
      548
    ],
    [
      165,
      392
    ]
  ],
  [
    [
      80461,
      51765
    ],
    [
      47,
      -395
    ],
    [
      190,
      -334
    ],
    [
      179,
      121
    ],
    [
      177,
      -43
    ],
    [
      162,
      299
    ],
    [
      133,
      52
    ],
    [
      263,
      -166
    ],
    [
      226,
      126
    ],
    [
      143,
      822
    ],
    [
      107,
      205
    ],
    [
      96,
      672
    ],
    [
      319,
      0
    ],
    [
      241,
      -100
    ]
  ],
  [
    [
      85936,
      48924
    ],
    [
      305,
      -172
    ],
    [
      101,
      -452
    ],
    [
      -234,
      244
    ],
    [
      -232,
      49
    ],
    [
      -157,
      -39
    ],
    [
      -192,
      21
    ],
    [
      65,
      325
    ],
    [
      344,
      24
    ]
  ],
  [
    [
      85242,
      48340
    ],
    [
      -192,
      108
    ],
    [
      -54,
      254
    ],
    [
      281,
      29
    ],
    [
      69,
      -195
    ],
    [
      -104,
      -196
    ]
  ],
  [
    [
      85536,
      51864
    ],
    [
      20,
      -322
    ],
    [
      164,
      -52
    ],
    [
      26,
      -241
    ],
    [
      -15,
      -517
    ],
    [
      -143,
      58
    ],
    [
      -42,
      -359
    ],
    [
      114,
      -312
    ],
    [
      -78,
      -71
    ],
    [
      -112,
      374
    ],
    [
      -82,
      755
    ],
    [
      56,
      472
    ],
    [
      92,
      215
    ]
  ],
  [
    [
      84146,
      51097
    ],
    [
      319,
      25
    ],
    [
      275,
      429
    ],
    [
      48,
      -132
    ],
    [
      -223,
      -587
    ],
    [
      -209,
      -113
    ],
    [
      -267,
      115
    ],
    [
      -463,
      -29
    ],
    [
      -243,
      -85
    ],
    [
      -39,
      -447
    ],
    [
      248,
      -526
    ],
    [
      150,
      268
    ],
    [
      518,
      201
    ],
    [
      -22,
      -272
    ],
    [
      -121,
      86
    ],
    [
      -121,
      -347
    ],
    [
      -245,
      -229
    ],
    [
      263,
      -757
    ],
    [
      -50,
      -203
    ],
    [
      249,
      -682
    ],
    [
      -2,
      -388
    ],
    [
      -148,
      -173
    ],
    [
      -109,
      207
    ],
    [
      134,
      484
    ],
    [
      -273,
      -229
    ],
    [
      -69,
      164
    ],
    [
      36,
      228
    ],
    [
      -200,
      346
    ],
    [
      21,
      576
    ],
    [
      -186,
      -179
    ],
    [
      24,
      -689
    ],
    [
      11,
      -846
    ],
    [
      -176,
      -85
    ],
    [
      -119,
      173
    ],
    [
      79,
      544
    ],
    [
      -43,
      570
    ],
    [
      -117,
      4
    ],
    [
      -86,
      405
    ],
    [
      115,
      387
    ],
    [
      40,
      469
    ],
    [
      139,
      891
    ],
    [
      58,
      243
    ],
    [
      237,
      439
    ],
    [
      217,
      -174
    ],
    [
      350,
      -82
    ]
  ],
  [
    [
      83414,
      44519
    ],
    [
      -368,
      414
    ],
    [
      259,
      116
    ],
    [
      146,
      -180
    ],
    [
      97,
      -180
    ],
    [
      -17,
      -159
    ],
    [
      -117,
      -11
    ]
  ],
  [
    [
      83705,
      45536
    ],
    [
      185,
      45
    ],
    [
      249,
      216
    ],
    [
      -41,
      -328
    ],
    [
      -417,
      -168
    ],
    [
      -370,
      73
    ],
    [
      0,
      216
    ],
    [
      220,
      123
    ],
    [
      174,
      -177
    ]
  ],
  [
    [
      82849,
      45639
    ],
    [
      172,
      48
    ],
    [
      69,
      -251
    ],
    [
      -321,
      -119
    ],
    [
      -193,
      -79
    ],
    [
      -149,
      5
    ],
    [
      95,
      340
    ],
    [
      153,
      5
    ],
    [
      74,
      209
    ],
    [
      100,
      -158
    ]
  ],
  [
    [
      80134,
      46785
    ],
    [
      38,
      -210
    ],
    [
      533,
      -59
    ],
    [
      61,
      244
    ],
    [
      515,
      -284
    ],
    [
      101,
      -383
    ],
    [
      417,
      -108
    ],
    [
      341,
      -351
    ],
    [
      -317,
      -225
    ],
    [
      -306,
      238
    ],
    [
      -251,
      -16
    ],
    [
      -288,
      44
    ],
    [
      -260,
      106
    ],
    [
      -322,
      225
    ],
    [
      -204,
      59
    ],
    [
      -116,
      -74
    ],
    [
      -506,
      243
    ],
    [
      -48,
      254
    ],
    [
      -255,
      44
    ],
    [
      191,
      564
    ],
    [
      337,
      -35
    ],
    [
      224,
      -231
    ],
    [
      115,
      -45
    ]
  ],
  [
    [
      78991,
      49939
    ],
    [
      47,
      -412
    ],
    [
      97,
      -330
    ],
    [
      204,
      -52
    ],
    [
      135,
      -374
    ],
    [
      -70,
      -735
    ],
    [
      -11,
      -914
    ],
    [
      -308,
      -12
    ],
    [
      -234,
      494
    ],
    [
      -356,
      482
    ],
    [
      -119,
      358
    ],
    [
      -210,
      481
    ],
    [
      -138,
      443
    ],
    [
      -212,
      827
    ],
    [
      -244,
      493
    ],
    [
      -81,
      508
    ],
    [
      -103,
      461
    ],
    [
      -250,
      372
    ],
    [
      -145,
      506
    ],
    [
      -209,
      330
    ],
    [
      -290,
      652
    ],
    [
      -24,
      300
    ],
    [
      178,
      -24
    ],
    [
      430,
      -114
    ],
    [
      246,
      -577
    ],
    [
      215,
      -401
    ],
    [
      153,
      -246
    ],
    [
      263,
      -635
    ],
    [
      283,
      -9
    ],
    [
      233,
      -405
    ],
    [
      161,
      -495
    ],
    [
      211,
      -270
    ],
    [
      -111,
      -482
    ],
    [
      159,
      -205
    ],
    [
      100,
      -15
    ]
  ],
  [
    [
      30935,
      19481
    ],
    [
      106,
      -274
    ],
    [
      139,
      -443
    ],
    [
      361,
      -355
    ],
    [
      389,
      -147
    ],
    [
      -125,
      -296
    ],
    [
      -264,
      -29
    ],
    [
      -141,
      208
    ]
  ],
  [
    [
      31400,
      18145
    ],
    [
      -168,
      16
    ],
    [
      -297,
      1
    ],
    [
      0,
      1319
    ]
  ],
  [
    [
      33993,
      32727
    ],
    [
      -70,
      -473
    ],
    [
      -74,
      -607
    ],
    [
      3,
      -588
    ],
    [
      -61,
      -132
    ],
    [
      -21,
      -382
    ]
  ],
  [
    [
      33770,
      30545
    ],
    [
      -19,
      -308
    ],
    [
      353,
      -506
    ],
    [
      -38,
      -408
    ],
    [
      173,
      -257
    ],
    [
      -14,
      -289
    ],
    [
      -267,
      -757
    ],
    [
      -412,
      -317
    ],
    [
      -557,
      -123
    ],
    [
      -305,
      59
    ],
    [
      59,
      -352
    ],
    [
      -57,
      -442
    ],
    [
      51,
      -298
    ],
    [
      -167,
      -208
    ],
    [
      -284,
      -82
    ],
    [
      -267,
      216
    ],
    [
      -108,
      -155
    ],
    [
      39,
      -587
    ],
    [
      188,
      -178
    ],
    [
      152,
      186
    ],
    [
      82,
      -307
    ],
    [
      -255,
      -183
    ],
    [
      -223,
      -367
    ],
    [
      -41,
      -595
    ],
    [
      -66,
      -316
    ],
    [
      -262,
      -2
    ],
    [
      -218,
      -302
    ],
    [
      -80,
      -443
    ],
    [
      273,
      -433
    ],
    [
      266,
      -119
    ],
    [
      -96,
      -531
    ],
    [
      -328,
      -333
    ],
    [
      -180,
      -692
    ],
    [
      -254,
      -234
    ],
    [
      -113,
      -276
    ],
    [
      89,
      -614
    ],
    [
      185,
      -342
    ],
    [
      -117,
      30
    ]
  ],
  [
    [
      30952,
      19680
    ],
    [
      -257,
      93
    ],
    [
      -672,
      79
    ],
    [
      -115,
      344
    ],
    [
      6,
      443
    ],
    [
      -185,
      -38
    ],
    [
      -98,
      214
    ],
    [
      -24,
      626
    ],
    [
      213,
      260
    ],
    [
      88,
      375
    ],
    [
      -33,
      299
    ],
    [
      148,
      504
    ],
    [
      101,
      782
    ],
    [
      -30,
      347
    ],
    [
      122,
      112
    ],
    [
      -30,
      223
    ],
    [
      -129,
      118
    ],
    [
      92,
      248
    ],
    [
      -126,
      224
    ],
    [
      -65,
      682
    ],
    [
      112,
      120
    ],
    [
      -47,
      720
    ],
    [
      65,
      605
    ],
    [
      75,
      527
    ],
    [
      166,
      215
    ],
    [
      -84,
      576
    ],
    [
      -1,
      543
    ],
    [
      210,
      386
    ],
    [
      -7,
      494
    ],
    [
      159,
      576
    ],
    [
      1,
      544
    ],
    [
      -72,
      108
    ],
    [
      -128,
      1020
    ],
    [
      171,
      607
    ],
    [
      -27,
      572
    ],
    [
      100,
      537
    ],
    [
      182,
      555
    ],
    [
      196,
      367
    ],
    [
      -83,
      232
    ],
    [
      58,
      190
    ],
    [
      -9,
      985
    ],
    [
      302,
      291
    ],
    [
      96,
      614
    ],
    [
      -34,
      148
    ]
  ],
  [
    [
      31359,
      37147
    ],
    [
      231,
      534
    ],
    [
      364,
      -144
    ],
    [
      163,
      -427
    ],
    [
      109,
      475
    ],
    [
      316,
      -24
    ],
    [
      45,
      -127
    ]
  ],
  [
    [
      32587,
      37434
    ],
    [
      511,
      -964
    ],
    [
      227,
      -89
    ],
    [
      339,
      -437
    ],
    [
      286,
      -231
    ],
    [
      40,
      -261
    ],
    [
      -273,
      -898
    ],
    [
      280,
      -160
    ],
    [
      312,
      -91
    ],
    [
      220,
      95
    ],
    [
      252,
      453
    ],
    [
      45,
      521
    ]
  ],
  [
    [
      34826,
      35372
    ],
    [
      138,
      114
    ],
    [
      139,
      -341
    ],
    [
      -6,
      -472
    ],
    [
      -234,
      -326
    ],
    [
      -186,
      -241
    ],
    [
      -314,
      -573
    ],
    [
      -370,
      -806
    ]
  ],
  [
    [
      31400,
      18145
    ],
    [
      -92,
      -239
    ],
    [
      -238,
      -183
    ],
    [
      -137,
      19
    ],
    [
      -164,
      48
    ],
    [
      -202,
      177
    ],
    [
      -291,
      86
    ],
    [
      -350,
      330
    ],
    [
      -283,
      317
    ],
    [
      -383,
      662
    ],
    [
      229,
      -124
    ],
    [
      390,
      -395
    ],
    [
      369,
      -212
    ],
    [
      143,
      271
    ],
    [
      90,
      405
    ],
    [
      256,
      244
    ],
    [
      198,
      -70
    ]
  ],
  [
    [
      30669,
      40193
    ],
    [
      136,
      -402
    ],
    [
      37,
      -426
    ],
    [
      146,
      -250
    ],
    [
      -88,
      -572
    ],
    [
      150,
      -663
    ],
    [
      109,
      -814
    ],
    [
      200,
      81
    ]
  ],
  [
    [
      30952,
      19680
    ],
    [
      -247,
      4
    ],
    [
      -134,
      -145
    ],
    [
      -250,
      -213
    ],
    [
      -45,
      -552
    ],
    [
      -118,
      -14
    ],
    [
      -313,
      192
    ],
    [
      -318,
      412
    ],
    [
      -346,
      338
    ],
    [
      -87,
      374
    ],
    [
      79,
      346
    ],
    [
      -140,
      393
    ],
    [
      -36,
      1007
    ],
    [
      119,
      568
    ],
    [
      293,
      457
    ],
    [
      -422,
      172
    ],
    [
      265,
      522
    ],
    [
      94,
      982
    ],
    [
      309,
      -208
    ],
    [
      145,
      1224
    ],
    [
      -186,
      157
    ],
    [
      -87,
      -738
    ],
    [
      -175,
      83
    ],
    [
      87,
      845
    ],
    [
      95,
      1095
    ],
    [
      127,
      404
    ],
    [
      -80,
      576
    ],
    [
      -22,
      666
    ],
    [
      117,
      19
    ],
    [
      170,
      954
    ],
    [
      192,
      945
    ],
    [
      118,
      881
    ],
    [
      -64,
      885
    ],
    [
      83,
      487
    ],
    [
      -34,
      730
    ],
    [
      163,
      721
    ],
    [
      50,
      1143
    ],
    [
      89,
      1227
    ],
    [
      87,
      1321
    ],
    [
      -20,
      967
    ],
    [
      -58,
      832
    ]
  ],
  [
    [
      30452,
      39739
    ],
    [
      143,
      151
    ],
    [
      74,
      303
    ]
  ],
  [
    [
      58538,
      45652
    ],
    [
      -109,
      60
    ],
    [
      -373,
      -99
    ],
    [
      -75,
      -71
    ],
    [
      -79,
      -377
    ],
    [
      62,
      -261
    ],
    [
      -49,
      -699
    ],
    [
      -34,
      -593
    ],
    [
      75,
      -105
    ],
    [
      194,
      -230
    ],
    [
      76,
      107
    ],
    [
      23,
      -637
    ],
    [
      -212,
      5
    ],
    [
      -114,
      325
    ],
    [
      -103,
      252
    ],
    [
      -213,
      82
    ],
    [
      -62,
      310
    ],
    [
      -170,
      -187
    ],
    [
      -222,
      83
    ],
    [
      -93,
      268
    ],
    [
      -176,
      55
    ],
    [
      -131,
      -15
    ],
    [
      -15,
      184
    ],
    [
      -96,
      15
    ]
  ],
  [
    [
      56642,
      44124
    ],
    [
      -127,
      35
    ],
    [
      -172,
      -89
    ],
    [
      -121,
      15
    ],
    [
      -68,
      -54
    ],
    [
      15,
      703
    ],
    [
      -93,
      219
    ],
    [
      -21,
      363
    ],
    [
      41,
      356
    ],
    [
      -56,
      228
    ],
    [
      -5,
      372
    ],
    [
      -337,
      -5
    ],
    [
      24,
      213
    ],
    [
      -142,
      -2
    ],
    [
      -15,
      -103
    ],
    [
      -172,
      -23
    ],
    [
      -69,
      -344
    ],
    [
      -42,
      -148
    ],
    [
      -154,
      83
    ],
    [
      -91,
      -83
    ],
    [
      -184,
      -47
    ],
    [
      -106,
      309
    ],
    [
      -64,
      191
    ],
    [
      -80,
      354
    ],
    [
      -68,
      440
    ],
    [
      -820,
      8
    ],
    [
      -98,
      -71
    ],
    [
      -80,
      11
    ],
    [
      -115,
      -79
    ]
  ],
  [
    [
      53422,
      46976
    ],
    [
      -39,
      183
    ]
  ],
  [
    [
      53383,
      47159
    ],
    [
      71,
      62
    ],
    [
      9,
      258
    ],
    [
      45,
      152
    ],
    [
      101,
      124
    ]
  ],
  [
    [
      53609,
      47755
    ],
    [
      73,
      -60
    ],
    [
      95,
      226
    ],
    [
      152,
      -6
    ],
    [
      17,
      -167
    ],
    [
      104,
      -105
    ],
    [
      164,
      370
    ],
    [
      161,
      289
    ],
    [
      71,
      189
    ],
    [
      -10,
      486
    ],
    [
      121,
      574
    ],
    [
      127,
      304
    ],
    [
      183,
      285
    ],
    [
      32,
      189
    ],
    [
      7,
      216
    ],
    [
      45,
      205
    ],
    [
      -14,
      335
    ],
    [
      34,
      524
    ],
    [
      55,
      368
    ],
    [
      83,
      316
    ],
    [
      16,
      357
    ]
  ],
  [
    [
      55125,
      52650
    ],
    [
      25,
      412
    ],
    [
      108,
      300
    ],
    [
      149,
      190
    ],
    [
      229,
      -200
    ],
    [
      177,
      -218
    ],
    [
      203,
      -59
    ],
    [
      207,
      -115
    ],
    [
      83,
      357
    ],
    [
      38,
      46
    ],
    [
      127,
      -60
    ],
    [
      309,
      295
    ],
    [
      110,
      -125
    ],
    [
      90,
      18
    ],
    [
      41,
      143
    ],
    [
      104,
      51
    ],
    [
      209,
      -62
    ],
    [
      178,
      -14
    ],
    [
      91,
      63
    ]
  ],
  [
    [
      57603,
      53672
    ],
    [
      169,
      -488
    ],
    [
      124,
      -71
    ],
    [
      75,
      99
    ],
    [
      128,
      -39
    ],
    [
      155,
      125
    ],
    [
      66,
      -252
    ],
    [
      244,
      -393
    ]
  ],
  [
    [
      58564,
      52653
    ],
    [
      -16,
      -691
    ],
    [
      111,
      -80
    ],
    [
      -89,
      -210
    ],
    [
      -107,
      -157
    ],
    [
      -106,
      -308
    ],
    [
      -59,
      -274
    ],
    [
      -15,
      -475
    ],
    [
      -65,
      -225
    ],
    [
      -2,
      -446
    ]
  ],
  [
    [
      58216,
      49787
    ],
    [
      -80,
      -165
    ],
    [
      -10,
      -351
    ],
    [
      -38,
      -46
    ],
    [
      -26,
      -323
    ]
  ],
  [
    [
      58062,
      48902
    ],
    [
      70,
      -268
    ],
    [
      17,
      -713
    ]
  ],
  [
    [
      61551,
      49585
    ],
    [
      -165,
      488
    ],
    [
      -3,
      2152
    ],
    [
      243,
      670
    ]
  ],
  [
    [
      61626,
      52895
    ],
    [
      76,
      186
    ],
    [
      178,
      11
    ],
    [
      247,
      417
    ],
    [
      362,
      26
    ],
    [
      785,
      1773
    ]
  ],
  [
    [
      63274,
      55308
    ],
    [
      194,
      493
    ],
    [
      125,
      363
    ],
    [
      0,
      308
    ],
    [
      0,
      596
    ],
    [
      1,
      244
    ],
    [
      2,
      9
    ]
  ],
  [
    [
      63596,
      57321
    ],
    [
      89,
      12
    ],
    [
      128,
      88
    ],
    [
      147,
      59
    ],
    [
      132,
      202
    ],
    [
      105,
      2
    ],
    [
      6,
      -163
    ],
    [
      -25,
      -344
    ],
    [
      1,
      -310
    ],
    [
      -59,
      -214
    ],
    [
      -78,
      -639
    ],
    [
      -134,
      -659
    ],
    [
      -172,
      -755
    ],
    [
      -238,
      -866
    ],
    [
      -237,
      -661
    ],
    [
      -327,
      -806
    ],
    [
      -278,
      -479
    ],
    [
      -415,
      -586
    ],
    [
      -259,
      -450
    ],
    [
      -304,
      -715
    ],
    [
      -64,
      -312
    ],
    [
      -63,
      -140
    ]
  ],
  [
    [
      59417,
      50018
    ],
    [
      -3,
      627
    ],
    [
      80,
      239
    ],
    [
      137,
      391
    ],
    [
      101,
      431
    ],
    [
      -123,
      678
    ],
    [
      -32,
      296
    ],
    [
      -132,
      411
    ]
  ],
  [
    [
      59445,
      53091
    ],
    [
      171,
      352
    ],
    [
      188,
      390
    ]
  ],
  [
    [
      59804,
      53833
    ],
    [
      145,
      -99
    ],
    [
      0,
      -332
    ],
    [
      95,
      -194
    ],
    [
      193,
      0
    ],
    [
      352,
      -502
    ],
    [
      87,
      -6
    ],
    [
      65,
      16
    ],
    [
      62,
      -68
    ],
    [
      185,
      -47
    ],
    [
      82,
      247
    ],
    [
      254,
      247
    ],
    [
      112,
      -200
    ],
    [
      190,
      0
    ]
  ],
  [
    [
      61551,
      49585
    ],
    [
      -195,
      -236
    ],
    [
      -68,
      -246
    ],
    [
      -104,
      -44
    ],
    [
      -40,
      -416
    ],
    [
      -89,
      -238
    ],
    [
      -54,
      -393
    ],
    [
      -112,
      -195
    ]
  ],
  [
    [
      56824,
      55442
    ],
    [
      -212,
      258
    ],
    [
      -96,
      170
    ],
    [
      -18,
      184
    ],
    [
      45,
      246
    ],
    [
      -1,
      241
    ],
    [
      -160,
      369
    ],
    [
      -31,
      253
    ]
  ],
  [
    [
      56351,
      57163
    ],
    [
      3,
      143
    ],
    [
      -102,
      174
    ],
    [
      -3,
      343
    ],
    [
      -58,
      228
    ],
    [
      -98,
      -34
    ],
    [
      28,
      217
    ],
    [
      72,
      246
    ],
    [
      -32,
      245
    ],
    [
      92,
      181
    ],
    [
      -58,
      138
    ],
    [
      73,
      365
    ],
    [
      127,
      435
    ],
    [
      240,
      -41
    ],
    [
      -14,
      2345
    ]
  ],
  [
    [
      56621,
      62148
    ],
    [
      3,
      248
    ],
    [
      320,
      2
    ],
    [
      0,
      1180
    ]
  ],
  [
    [
      56944,
      63578
    ],
    [
      1117,
      0
    ],
    [
      1077,
      0
    ],
    [
      1102,
      0
    ]
  ],
  [
    [
      60240,
      63578
    ],
    [
      90,
      -580
    ],
    [
      -61,
      -107
    ],
    [
      40,
      -608
    ],
    [
      102,
      -706
    ],
    [
      106,
      -145
    ],
    [
      152,
      -219
    ]
  ],
  [
    [
      60669,
      61213
    ],
    [
      -141,
      -337
    ],
    [
      -204,
      -97
    ],
    [
      -88,
      -181
    ],
    [
      -27,
      -393
    ],
    [
      -120,
      -868
    ],
    [
      30,
      -236
    ]
  ],
  [
    [
      60119,
      59101
    ],
    [
      -45,
      -508
    ],
    [
      -112,
      -582
    ],
    [
      -168,
      -293
    ],
    [
      -119,
      -451
    ],
    [
      -28,
      -241
    ],
    [
      -132,
      -166
    ],
    [
      -82,
      -618
    ],
    [
      4,
      -531
    ]
  ],
  [
    [
      59437,
      55711
    ],
    [
      -3,
      460
    ],
    [
      -39,
      12
    ],
    [
      5,
      294
    ],
    [
      -33,
      203
    ],
    [
      -143,
      233
    ],
    [
      -34,
      426
    ],
    [
      34,
      436
    ],
    [
      -129,
      41
    ],
    [
      -19,
      -132
    ],
    [
      -167,
      -30
    ],
    [
      67,
      -173
    ],
    [
      23,
      -355
    ],
    [
      -152,
      -324
    ],
    [
      -138,
      -426
    ],
    [
      -144,
      -61
    ],
    [
      -233,
      345
    ],
    [
      -105,
      -122
    ],
    [
      -29,
      -172
    ],
    [
      -143,
      -112
    ],
    [
      -9,
      -122
    ],
    [
      -277,
      0
    ],
    [
      -38,
      122
    ],
    [
      -200,
      20
    ],
    [
      -100,
      -101
    ],
    [
      -77,
      51
    ],
    [
      -143,
      344
    ],
    [
      -48,
      163
    ],
    [
      -200,
      -81
    ],
    [
      -76,
      -274
    ],
    [
      -72,
      -528
    ],
    [
      -95,
      -111
    ],
    [
      -85,
      -65
    ],
    [
      189,
      -230
    ]
  ],
  [
    [
      56351,
      57163
    ],
    [
      -176,
      -101
    ],
    [
      -141,
      -239
    ],
    [
      -201,
      -645
    ],
    [
      -261,
      -273
    ],
    [
      -269,
      36
    ],
    [
      -78,
      -54
    ],
    [
      28,
      -208
    ],
    [
      -145,
      -207
    ],
    [
      -118,
      -230
    ],
    [
      -350,
      -226
    ],
    [
      -69,
      134
    ],
    [
      -46,
      11
    ],
    [
      -52,
      -152
    ],
    [
      -229,
      -44
    ]
  ],
  [
    [
      54244,
      54965
    ],
    [
      43,
      160
    ],
    [
      -87,
      407
    ],
    [
      -39,
      245
    ],
    [
      -121,
      100
    ],
    [
      -164,
      345
    ],
    [
      60,
      279
    ],
    [
      127,
      -60
    ],
    [
      78,
      42
    ],
    [
      155,
      -6
    ],
    [
      -151,
      537
    ],
    [
      10,
      393
    ],
    [
      -18,
      392
    ],
    [
      -111,
      378
    ]
  ],
  [
    [
      54026,
      58177
    ],
    [
      28,
      279
    ],
    [
      -178,
      13
    ],
    [
      0,
      380
    ],
    [
      -115,
      219
    ],
    [
      120,
      778
    ],
    [
      354,
      557
    ],
    [
      15,
      769
    ],
    [
      107,
      1199
    ],
    [
      60,
      254
    ],
    [
      -116,
      203
    ],
    [
      -4,
      188
    ],
    [
      -104,
      153
    ],
    [
      -68,
      919
    ]
  ],
  [
    [
      54125,
      64088
    ],
    [
      280,
      323
    ],
    [
      1108,
      -1132
    ],
    [
      1108,
      -1131
    ]
  ],
  [
    [
      30080,
      62227
    ],
    [
      24,
      -321
    ],
    [
      -21,
      -228
    ],
    [
      -68,
      -99
    ],
    [
      71,
      -177
    ],
    [
      -5,
      -161
    ]
  ],
  [
    [
      30081,
      61241
    ],
    [
      -185,
      100
    ],
    [
      -131,
      -41
    ],
    [
      -169,
      43
    ],
    [
      -130,
      -110
    ],
    [
      -149,
      184
    ],
    [
      24,
      190
    ],
    [
      256,
      -82
    ],
    [
      210,
      -47
    ],
    [
      100,
      131
    ],
    [
      -127,
      256
    ],
    [
      2,
      226
    ],
    [
      -175,
      92
    ],
    [
      62,
      163
    ],
    [
      170,
      -26
    ],
    [
      241,
      -93
    ]
  ],
  [
    [
      30080,
      62227
    ],
    [
      34,
      101
    ],
    [
      217,
      -3
    ],
    [
      165,
      -152
    ],
    [
      73,
      15
    ],
    [
      50,
      -209
    ],
    [
      152,
      11
    ],
    [
      -9,
      -176
    ],
    [
      124,
      -21
    ],
    [
      136,
      -217
    ],
    [
      -103,
      -240
    ],
    [
      -132,
      128
    ],
    [
      -127,
      -25
    ],
    [
      -92,
      28
    ],
    [
      -50,
      -107
    ],
    [
      -106,
      -37
    ],
    [
      -43,
      144
    ],
    [
      -92,
      -85
    ],
    [
      -111,
      -405
    ],
    [
      -71,
      94
    ],
    [
      -14,
      170
    ]
  ],
  [
    [
      76049,
      98451
    ],
    [
      600,
      133
    ],
    [
      540,
      -297
    ],
    [
      640,
      -572
    ],
    [
      -69,
      -531
    ],
    [
      -606,
      -73
    ],
    [
      -773,
      170
    ],
    [
      -462,
      226
    ],
    [
      -213,
      423
    ],
    [
      -379,
      117
    ],
    [
      722,
      404
    ]
  ],
  [
    [
      78565,
      97421
    ],
    [
      704,
      -336
    ],
    [
      -82,
      -240
    ],
    [
      -1566,
      -228
    ],
    [
      507,
      776
    ],
    [
      229,
      66
    ],
    [
      208,
      -38
    ]
  ],
  [
    [
      88563,
      95563
    ],
    [
      734,
      -26
    ],
    [
      1004,
      -313
    ],
    [
      -219,
      -439
    ],
    [
      -1023,
      16
    ],
    [
      -461,
      -139
    ],
    [
      -550,
      384
    ],
    [
      149,
      406
    ],
    [
      366,
      111
    ]
  ],
  [
    [
      91172,
      95096
    ],
    [
      697,
      -155
    ],
    [
      -321,
      -234
    ],
    [
      -444,
      53
    ],
    [
      -516,
      233
    ],
    [
      66,
      192
    ],
    [
      518,
      -89
    ]
  ],
  [
    [
      88850,
      93928
    ],
    [
      263,
      234
    ],
    [
      348,
      54
    ],
    [
      394,
      -226
    ],
    [
      34,
      -155
    ],
    [
      -421,
      -4
    ],
    [
      -569,
      66
    ],
    [
      -49,
      31
    ]
  ],
  [
    [
      62457,
      98194
    ],
    [
      542,
      107
    ],
    [
      422,
      8
    ],
    [
      57,
      -160
    ],
    [
      159,
      142
    ],
    [
      262,
      97
    ],
    [
      412,
      -129
    ],
    [
      -107,
      -90
    ],
    [
      -373,
      -78
    ],
    [
      -250,
      -45
    ],
    [
      -39,
      -97
    ],
    [
      -324,
      -98
    ],
    [
      -301,
      140
    ],
    [
      158,
      185
    ],
    [
      -618,
      18
    ]
  ],
  [
    [
      56314,
      82678
    ],
    [
      -511,
      -9
    ],
    [
      -342,
      67
    ]
  ],
  [
    [
      55461,
      82736
    ],
    [
      63,
      260
    ],
    [
      383,
      191
    ]
  ],
  [
    [
      55907,
      83187
    ],
    [
      291,
      -103
    ],
    [
      123,
      -94
    ],
    [
      -30,
      -162
    ],
    [
      23,
      -150
    ]
  ],
  [
    [
      64863,
      94153
    ],
    [
      665,
      518
    ],
    [
      -75,
      268
    ],
    [
      621,
      312
    ],
    [
      917,
      380
    ],
    [
      925,
      110
    ],
    [
      475,
      220
    ],
    [
      541,
      76
    ],
    [
      193,
      -233
    ],
    [
      -187,
      -184
    ],
    [
      -984,
      -293
    ],
    [
      -848,
      -282
    ],
    [
      -863,
      -562
    ],
    [
      -414,
      -577
    ],
    [
      -435,
      -568
    ],
    [
      56,
      -491
    ],
    [
      531,
      -484
    ],
    [
      -164,
      -52
    ],
    [
      -907,
      77
    ],
    [
      -74,
      262
    ],
    [
      -503,
      158
    ],
    [
      -40,
      320
    ],
    [
      284,
      126
    ],
    [
      -10,
      323
    ],
    [
      551,
      503
    ],
    [
      -255,
      73
    ]
  ],
  [
    [
      89698,
      82309
    ],
    [
      96,
      -569
    ],
    [
      -7,
      -581
    ],
    [
      114,
      -597
    ],
    [
      280,
      -1046
    ],
    [
      -411,
      195
    ],
    [
      -171,
      -854
    ],
    [
      271,
      -605
    ],
    [
      -8,
      -413
    ],
    [
      -211,
      356
    ],
    [
      -182,
      -457
    ],
    [
      -51,
      496
    ],
    [
      31,
      575
    ],
    [
      -32,
      638
    ],
    [
      64,
      446
    ],
    [
      13,
      790
    ],
    [
      -163,
      581
    ],
    [
      24,
      808
    ],
    [
      257,
      271
    ],
    [
      -110,
      274
    ],
    [
      123,
      83
    ],
    [
      73,
      -391
    ]
  ],
  [
    [
      86327,
      75524
    ],
    [
      -39,
      104
    ]
  ],
  [
    [
      86288,
      75628
    ],
    [
      -2,
      300
    ],
    [
      142,
      16
    ],
    [
      40,
      698
    ],
    [
      -73,
      506
    ],
    [
      238,
      208
    ],
    [
      338,
      -104
    ],
    [
      186,
      575
    ],
    [
      96,
      647
    ],
    [
      107,
      216
    ],
    [
      146,
      532
    ],
    [
      -459,
      -175
    ],
    [
      -240,
      -233
    ],
    [
      -423,
      1
    ],
    [
      -112,
      555
    ],
    [
      -329,
      420
    ],
    [
      -483,
      189
    ],
    [
      -103,
      579
    ],
    [
      -97,
      363
    ],
    [
      -104,
      254
    ],
    [
      -172,
      596
    ],
    [
      -244,
      217
    ],
    [
      -415,
      176
    ],
    [
      -369,
      -16
    ],
    [
      -345,
      -106
    ],
    [
      -229,
      -294
    ],
    [
      152,
      -141
    ],
    [
      4,
      -326
    ],
    [
      -155,
      -189
    ],
    [
      -251,
      -627
    ],
    [
      3,
      -260
    ],
    [
      -392,
      -373
    ],
    [
      -333,
      223
    ]
  ],
  [
    [
      82410,
      80055
    ],
    [
      -331,
      -49
    ],
    [
      -146,
      198
    ],
    [
      -166,
      63
    ],
    [
      -407,
      -416
    ],
    [
      -366,
      -98
    ],
    [
      -255,
      -146
    ],
    [
      -350,
      96
    ],
    [
      -258,
      -6
    ],
    [
      -168,
      302
    ],
    [
      -272,
      284
    ],
    [
      -279,
      78
    ],
    [
      -351,
      -78
    ],
    [
      -263,
      -109
    ],
    [
      -394,
      248
    ],
    [
      -53,
      443
    ],
    [
      -327,
      152
    ],
    [
      -252,
      69
    ],
    [
      -311,
      244
    ],
    [
      -288,
      -612
    ],
    [
      113,
      -348
    ],
    [
      -270,
      -411
    ],
    [
      -402,
      148
    ],
    [
      -277,
      22
    ],
    [
      -186,
      276
    ],
    [
      -289,
      8
    ],
    [
      -242,
      182
    ],
    [
      -423,
      -278
    ],
    [
      -530,
      -509
    ],
    [
      -292,
      -102
    ]
  ],
  [
    [
      74375,
      79706
    ],
    [
      -109,
      -49
    ]
  ],
  [
    [
      63639,
      77993
    ],
    [
      -127,
      -350
    ],
    [
      -269,
      -97
    ],
    [
      -276,
      -610
    ],
    [
      252,
      -561
    ],
    [
      -27,
      -398
    ],
    [
      303,
      -696
    ]
  ],
  [
    [
      63495,
      75281
    ],
    [
      -166,
      -238
    ],
    [
      -48,
      -150
    ],
    [
      -122,
      40
    ],
    [
      -191,
      359
    ],
    [
      -78,
      20
    ]
  ],
  [
    [
      62890,
      75312
    ],
    [
      -175,
      137
    ],
    [
      -85,
      242
    ],
    [
      -259,
      124
    ],
    [
      -169,
      -93
    ],
    [
      -48,
      110
    ],
    [
      -378,
      283
    ],
    [
      -409,
      96
    ],
    [
      -235,
      101
    ],
    [
      -34,
      -70
    ]
  ],
  [
    [
      61098,
      76242
    ],
    [
      -354,
      499
    ],
    [
      -317,
      223
    ],
    [
      -240,
      347
    ],
    [
      202,
      95
    ],
    [
      231,
      494
    ],
    [
      -156,
      234
    ],
    [
      410,
      241
    ],
    [
      -8,
      129
    ],
    [
      -249,
      -95
    ]
  ],
  [
    [
      60617,
      78409
    ],
    [
      9,
      262
    ],
    [
      143,
      165
    ],
    [
      269,
      43
    ],
    [
      44,
      197
    ],
    [
      -62,
      326
    ],
    [
      113,
      310
    ],
    [
      -3,
      173
    ],
    [
      -410,
      192
    ],
    [
      -162,
      -6
    ],
    [
      -172,
      277
    ],
    [
      -213,
      -94
    ],
    [
      -352,
      208
    ],
    [
      6,
      116
    ],
    [
      -99,
      256
    ],
    [
      -222,
      29
    ],
    [
      -23,
      183
    ],
    [
      70,
      120
    ],
    [
      -178,
      334
    ],
    [
      -288,
      -57
    ],
    [
      -84,
      30
    ],
    [
      -70,
      -134
    ],
    [
      -104,
      23
    ]
  ],
  [
    [
      58829,
      81362
    ],
    [
      -68,
      379
    ],
    [
      -66,
      196
    ],
    [
      54,
      55
    ],
    [
      224,
      -20
    ],
    [
      108,
      129
    ],
    [
      -80,
      157
    ],
    [
      -187,
      104
    ],
    [
      16,
      107
    ],
    [
      -113,
      108
    ],
    [
      -174,
      387
    ],
    [
      60,
      159
    ],
    [
      -27,
      277
    ],
    [
      -272,
      141
    ],
    [
      -146,
      -70
    ],
    [
      -39,
      146
    ],
    [
      -293,
      149
    ]
  ],
  [
    [
      57826,
      83766
    ],
    [
      -89,
      348
    ],
    [
      -24,
      287
    ],
    [
      -134,
      136
    ]
  ],
  [
    [
      57579,
      84537
    ],
    [
      120,
      187
    ],
    [
      -83,
      551
    ],
    [
      198,
      341
    ],
    [
      -42,
      103
    ]
  ],
  [
    [
      57772,
      85719
    ],
    [
      316,
      327
    ],
    [
      -291,
      280
    ]
  ],
  [
    [
      57797,
      86326
    ],
    [
      594,
      755
    ],
    [
      258,
      341
    ],
    [
      105,
      301
    ],
    [
      -411,
      405
    ],
    [
      113,
      385
    ],
    [
      -250,
      440
    ],
    [
      187,
      506
    ],
    [
      -323,
      673
    ],
    [
      256,
      445
    ],
    [
      -425,
      394
    ],
    [
      41,
      414
    ]
  ],
  [
    [
      57942,
      91385
    ],
    [
      224,
      54
    ],
    [
      473,
      237
    ]
  ],
  [
    [
      58639,
      91676
    ],
    [
      286,
      206
    ],
    [
      456,
      -358
    ],
    [
      761,
      -140
    ],
    [
      1050,
      -668
    ],
    [
      213,
      -281
    ],
    [
      18,
      -393
    ],
    [
      -308,
      -311
    ],
    [
      -454,
      -157
    ],
    [
      -1240,
      449
    ],
    [
      -204,
      -75
    ],
    [
      453,
      -433
    ],
    [
      18,
      -274
    ],
    [
      18,
      -604
    ],
    [
      358,
      -180
    ],
    [
      217,
      -153
    ],
    [
      36,
      286
    ],
    [
      -168,
      254
    ],
    [
      177,
      224
    ],
    [
      672,
      -368
    ],
    [
      233,
      144
    ],
    [
      -186,
      433
    ],
    [
      647,
      578
    ],
    [
      256,
      -34
    ],
    [
      260,
      -206
    ],
    [
      161,
      406
    ],
    [
      -231,
      352
    ],
    [
      136,
      353
    ],
    [
      -204,
      367
    ],
    [
      777,
      -190
    ],
    [
      158,
      -331
    ],
    [
      -351,
      -73
    ],
    [
      1,
      -328
    ],
    [
      219,
      -203
    ],
    [
      429,
      128
    ],
    [
      68,
      377
    ],
    [
      580,
      282
    ],
    [
      970,
      507
    ],
    [
      209,
      -29
    ],
    [
      -273,
      -359
    ],
    [
      344,
      -61
    ],
    [
      199,
      202
    ],
    [
      521,
      16
    ],
    [
      412,
      245
    ],
    [
      317,
      -356
    ],
    [
      315,
      391
    ],
    [
      -291,
      343
    ],
    [
      145,
      195
    ],
    [
      820,
      -179
    ],
    [
      385,
      -185
    ],
    [
      1006,
      -675
    ],
    [
      186,
      309
    ],
    [
      -282,
      313
    ],
    [
      -8,
      125
    ],
    [
      -335,
      58
    ],
    [
      92,
      280
    ],
    [
      -149,
      461
    ],
    [
      -8,
      189
    ],
    [
      512,
      535
    ],
    [
      183,
      537
    ],
    [
      206,
      116
    ],
    [
      736,
      -156
    ],
    [
      57,
      -328
    ],
    [
      -263,
      -479
    ],
    [
      173,
      -189
    ],
    [
      89,
      -413
    ],
    [
      -63,
      -809
    ],
    [
      307,
      -362
    ],
    [
      -120,
      -395
    ],
    [
      -544,
      -839
    ],
    [
      318,
      -87
    ],
    [
      110,
      213
    ],
    [
      306,
      151
    ],
    [
      74,
      293
    ],
    [
      240,
      281
    ],
    [
      -162,
      336
    ],
    [
      130,
      390
    ],
    [
      -304,
      49
    ],
    [
      -67,
      328
    ],
    [
      222,
      593
    ],
    [
      -361,
      482
    ],
    [
      497,
      398
    ],
    [
      -64,
      421
    ],
    [
      139,
      13
    ],
    [
      145,
      -328
    ],
    [
      -109,
      -570
    ],
    [
      297,
      -108
    ],
    [
      -127,
      426
    ],
    [
      465,
      233
    ],
    [
      577,
      31
    ],
    [
      513,
      -337
    ],
    [
      -247,
      492
    ],
    [
      -28,
      630
    ],
    [
      483,
      119
    ],
    [
      669,
      -26
    ],
    [
      602,
      77
    ],
    [
      -226,
      309
    ],
    [
      321,
      388
    ],
    [
      319,
      16
    ],
    [
      540,
      293
    ],
    [
      734,
      79
    ],
    [
      93,
      162
    ],
    [
      729,
      55
    ],
    [
      227,
      -133
    ],
    [
      624,
      314
    ],
    [
      510,
      -10
    ],
    [
      77,
      255
    ],
    [
      265,
      252
    ],
    [
      656,
      242
    ],
    [
      476,
      -191
    ],
    [
      -378,
      -146
    ],
    [
      629,
      -90
    ],
    [
      75,
      -292
    ],
    [
      254,
      143
    ],
    [
      812,
      -7
    ],
    [
      626,
      -289
    ],
    [
      223,
      -221
    ],
    [
      -69,
      -307
    ],
    [
      -307,
      -175
    ],
    [
      -730,
      -328
    ],
    [
      -209,
      -175
    ],
    [
      345,
      -83
    ],
    [
      410,
      -149
    ],
    [
      251,
      112
    ],
    [
      141,
      -379
    ],
    [
      122,
      153
    ],
    [
      444,
      93
    ],
    [
      892,
      -97
    ],
    [
      67,
      -276
    ],
    [
      1162,
      -88
    ],
    [
      15,
      451
    ],
    [
      590,
      -104
    ],
    [
      443,
      4
    ],
    [
      449,
      -312
    ],
    [
      128,
      -378
    ],
    [
      -165,
      -247
    ],
    [
      349,
      -465
    ],
    [
      437,
      -240
    ],
    [
      268,
      620
    ],
    [
      446,
      -266
    ],
    [
      473,
      159
    ],
    [
      538,
      -182
    ],
    [
      204,
      166
    ],
    [
      455,
      -83
    ],
    [
      -201,
      549
    ],
    [
      367,
      256
    ],
    [
      2509,
      -384
    ],
    [
      236,
      -351
    ],
    [
      727,
      -451
    ],
    [
      1122,
      112
    ],
    [
      553,
      -98
    ],
    [
      231,
      -244
    ],
    [
      -33,
      -432
    ],
    [
      342,
      -168
    ],
    [
      372,
      121
    ],
    [
      492,
      15
    ],
    [
      525,
      -116
    ],
    [
      526,
      66
    ],
    [
      484,
      -526
    ],
    [
      344,
      189
    ],
    [
      -224,
      378
    ],
    [
      123,
      262
    ],
    [
      886,
      -165
    ],
    [
      578,
      36
    ],
    [
      799,
      -282
    ],
    [
      -99610,
      -258
    ],
    [
      681,
      -451
    ],
    [
      728,
      -588
    ],
    [
      -24,
      -367
    ],
    [
      187,
      -147
    ],
    [
      -64,
      429
    ],
    [
      754,
      -88
    ],
    [
      544,
      -553
    ],
    [
      -276,
      -257
    ],
    [
      -455,
      -61
    ],
    [
      -7,
      -578
    ],
    [
      -111,
      -122
    ],
    [
      -260,
      17
    ],
    [
      -212,
      206
    ],
    [
      -369,
      172
    ],
    [
      -62,
      257
    ],
    [
      -283,
      96
    ],
    [
      -315,
      -76
    ],
    [
      -151,
      207
    ],
    [
      60,
      219
    ],
    [
      -333,
      -140
    ],
    [
      126,
      -278
    ],
    [
      -158,
      -251
    ],
    [
      99997,
      -3
    ],
    [
      -357,
      -260
    ],
    [
      -360,
      44
    ],
    [
      250,
      -315
    ],
    [
      166,
      -487
    ],
    [
      128,
      -159
    ],
    [
      32,
      -244
    ],
    [
      -71,
      -157
    ],
    [
      -518,
      129
    ],
    [
      -777,
      -445
    ],
    [
      -247,
      -69
    ],
    [
      -425,
      -415
    ],
    [
      -403,
      -362
    ],
    [
      -102,
      -269
    ],
    [
      -397,
      409
    ],
    [
      -724,
      -464
    ],
    [
      -126,
      219
    ],
    [
      -268,
      -253
    ],
    [
      -371,
      81
    ],
    [
      -90,
      -388
    ],
    [
      -333,
      -572
    ],
    [
      10,
      -239
    ],
    [
      316,
      -132
    ],
    [
      -37,
      -860
    ],
    [
      -258,
      -22
    ],
    [
      -119,
      -494
    ],
    [
      116,
      -255
    ],
    [
      -486,
      -302
    ],
    [
      -96,
      -674
    ],
    [
      -415,
      -144
    ],
    [
      -83,
      -600
    ],
    [
      -400,
      -551
    ],
    [
      -103,
      407
    ],
    [
      -119,
      862
    ],
    [
      -155,
      1313
    ],
    [
      134,
      819
    ],
    [
      234,
      353
    ],
    [
      14,
      276
    ],
    [
      432,
      132
    ],
    [
      496,
      744
    ],
    [
      479,
      608
    ],
    [
      499,
      471
    ],
    [
      223,
      833
    ],
    [
      -337,
      -50
    ],
    [
      -167,
      -487
    ],
    [
      -705,
      -649
    ],
    [
      -227,
      727
    ],
    [
      -717,
      -201
    ],
    [
      -696,
      -990
    ],
    [
      230,
      -362
    ],
    [
      -620,
      -154
    ],
    [
      -430,
      -61
    ],
    [
      20,
      427
    ],
    [
      -431,
      90
    ],
    [
      -344,
      -291
    ],
    [
      -850,
      102
    ],
    [
      -914,
      -175
    ],
    [
      -899,
      -1153
    ],
    [
      -1065,
      -1394
    ],
    [
      438,
      -74
    ],
    [
      136,
      -370
    ],
    [
      270,
      -132
    ],
    [
      178,
      295
    ],
    [
      305,
      -38
    ],
    [
      401,
      -650
    ],
    [
      9,
      -503
    ],
    [
      -217,
      -590
    ],
    [
      -23,
      -705
    ],
    [
      -126,
      -945
    ],
    [
      -418,
      -855
    ],
    [
      -94,
      -409
    ],
    [
      -377,
      -688
    ],
    [
      -374,
      -682
    ],
    [
      -179,
      -349
    ],
    [
      -370,
      -346
    ],
    [
      -175,
      -8
    ],
    [
      -175,
      287
    ],
    [
      -373,
      -432
    ],
    [
      -43,
      -197
    ]
  ],
  [
    [
      0,
      92833
    ],
    [
      36,
      24
    ],
    [
      235,
      -1
    ],
    [
      402,
      -169
    ],
    [
      -24,
      -81
    ],
    [
      -286,
      -141
    ],
    [
      -363,
      -36
    ],
    [
      99694,
      -30
    ],
    [
      -49,
      187
    ],
    [
      -99645,
      247
    ]
  ],
  [
    [
      59287,
      77741
    ],
    [
      73,
      146
    ],
    [
      198,
      -127
    ],
    [
      89,
      -23
    ],
    [
      36,
      -117
    ],
    [
      42,
      -18
    ]
  ],
  [
    [
      59725,
      77602
    ],
    [
      2,
      -51
    ],
    [
      136,
      -142
    ],
    [
      284,
      35
    ],
    [
      -55,
      -210
    ],
    [
      -304,
      -103
    ],
    [
      -377,
      -342
    ],
    [
      -154,
      121
    ],
    [
      61,
      277
    ],
    [
      -304,
      173
    ],
    [
      50,
      113
    ],
    [
      265,
      197
    ],
    [
      -42,
      71
    ]
  ],
  [
    [
      28061,
      66408
    ],
    [
      130,
      47
    ],
    [
      184,
      -18
    ],
    [
      8,
      -153
    ],
    [
      -303,
      -95
    ],
    [
      -19,
      219
    ]
  ],
  [
    [
      28391,
      66555
    ],
    [
      220,
      -265
    ],
    [
      -48,
      -420
    ],
    [
      -51,
      75
    ],
    [
      4,
      309
    ],
    [
      -124,
      234
    ],
    [
      -1,
      67
    ]
  ],
  [
    [
      28280,
      65474
    ],
    [
      84,
      -23
    ],
    [
      97,
      -491
    ],
    [
      1,
      -343
    ],
    [
      -68,
      -29
    ],
    [
      -70,
      340
    ],
    [
      -104,
      171
    ],
    [
      60,
      375
    ]
  ],
  [
    [
      33e3,
      19946
    ],
    [
      333,
      354
    ],
    [
      236,
      -148
    ],
    [
      167,
      237
    ],
    [
      222,
      -266
    ],
    [
      -83,
      -207
    ],
    [
      -375,
      -177
    ],
    [
      -125,
      207
    ],
    [
      -236,
      -266
    ],
    [
      -139,
      266
    ]
  ],
  [
    [
      54206,
      97653
    ],
    [
      105,
      202
    ],
    [
      408,
      20
    ],
    [
      350,
      -206
    ],
    [
      915,
      -440
    ],
    [
      -699,
      -233
    ],
    [
      -155,
      -435
    ],
    [
      -243,
      -111
    ],
    [
      -132,
      -490
    ],
    [
      -335,
      -23
    ],
    [
      -598,
      361
    ],
    [
      252,
      210
    ],
    [
      -416,
      170
    ],
    [
      -541,
      499
    ],
    [
      -216,
      463
    ],
    [
      757,
      212
    ],
    [
      152,
      -207
    ],
    [
      396,
      8
    ]
  ],
  [
    [
      57942,
      91385
    ],
    [
      117,
      414
    ],
    [
      -356,
      235
    ],
    [
      -431,
      -200
    ],
    [
      -137,
      -433
    ],
    [
      -265,
      -262
    ],
    [
      -298,
      143
    ],
    [
      -362,
      -29
    ],
    [
      -309,
      312
    ],
    [
      -167,
      -156
    ]
  ],
  [
    [
      55734,
      91409
    ],
    [
      -172,
      -24
    ],
    [
      -41,
      -389
    ],
    [
      -523,
      95
    ],
    [
      -74,
      -329
    ],
    [
      -267,
      2
    ],
    [
      -183,
      -421
    ],
    [
      -278,
      -655
    ],
    [
      -431,
      -831
    ],
    [
      101,
      -202
    ],
    [
      -97,
      -234
    ],
    [
      -275,
      10
    ],
    [
      -180,
      -554
    ],
    [
      17,
      -784
    ],
    [
      177,
      -300
    ],
    [
      -92,
      -694
    ],
    [
      -231,
      -405
    ],
    [
      -122,
      -341
    ]
  ],
  [
    [
      53063,
      85353
    ],
    [
      -187,
      363
    ],
    [
      -548,
      -684
    ],
    [
      -371,
      -138
    ],
    [
      -384,
      301
    ],
    [
      -99,
      635
    ],
    [
      -88,
      1363
    ],
    [
      256,
      381
    ],
    [
      733,
      496
    ],
    [
      549,
      609
    ],
    [
      508,
      824
    ],
    [
      668,
      1141
    ],
    [
      465,
      444
    ],
    [
      763,
      741
    ],
    [
      610,
      259
    ],
    [
      457,
      -31
    ],
    [
      423,
      489
    ],
    [
      506,
      -26
    ],
    [
      499,
      118
    ],
    [
      869,
      -433
    ],
    [
      -358,
      -158
    ],
    [
      305,
      -371
    ]
  ],
  [
    [
      57613,
      97879
    ],
    [
      -412,
      -318
    ],
    [
      -806,
      -70
    ],
    [
      -819,
      98
    ],
    [
      -50,
      163
    ],
    [
      -398,
      11
    ],
    [
      -304,
      271
    ],
    [
      858,
      165
    ],
    [
      403,
      -142
    ],
    [
      281,
      177
    ],
    [
      702,
      -148
    ],
    [
      545,
      -207
    ]
  ],
  [
    [
      56867,
      96577
    ],
    [
      -620,
      -241
    ],
    [
      -490,
      137
    ],
    [
      191,
      152
    ],
    [
      -167,
      189
    ],
    [
      575,
      119
    ],
    [
      110,
      -222
    ],
    [
      401,
      -134
    ]
  ],
  [
    [
      37010,
      99398
    ],
    [
      932,
      353
    ],
    [
      975,
      -27
    ],
    [
      354,
      218
    ],
    [
      982,
      57
    ],
    [
      2219,
      -74
    ],
    [
      1737,
      -469
    ],
    [
      -513,
      -227
    ],
    [
      -1062,
      -26
    ],
    [
      -1496,
      -58
    ],
    [
      140,
      -105
    ],
    [
      984,
      65
    ],
    [
      836,
      -204
    ],
    [
      540,
      181
    ],
    [
      231,
      -212
    ],
    [
      -305,
      -344
    ],
    [
      707,
      220
    ],
    [
      1348,
      229
    ],
    [
      833,
      -114
    ],
    [
      156,
      -253
    ],
    [
      -1132,
      -420
    ],
    [
      -157,
      -136
    ],
    [
      -888,
      -102
    ],
    [
      643,
      -28
    ],
    [
      -324,
      -431
    ],
    [
      -224,
      -383
    ],
    [
      9,
      -658
    ],
    [
      333,
      -386
    ],
    [
      -434,
      -24
    ],
    [
      -457,
      -187
    ],
    [
      513,
      -313
    ],
    [
      65,
      -502
    ],
    [
      -297,
      -55
    ],
    [
      360,
      -508
    ],
    [
      -617,
      -42
    ],
    [
      322,
      -241
    ],
    [
      -91,
      -208
    ],
    [
      -391,
      -91
    ],
    [
      -388,
      -2
    ],
    [
      348,
      -400
    ],
    [
      4,
      -263
    ],
    [
      -549,
      244
    ],
    [
      -143,
      -158
    ],
    [
      375,
      -148
    ],
    [
      364,
      -361
    ],
    [
      105,
      -476
    ],
    [
      -495,
      -114
    ],
    [
      -214,
      228
    ],
    [
      -344,
      340
    ],
    [
      95,
      -401
    ],
    [
      -322,
      -311
    ],
    [
      732,
      -25
    ],
    [
      383,
      -32
    ],
    [
      -745,
      -515
    ],
    [
      -755,
      -466
    ],
    [
      -813,
      -204
    ],
    [
      -306,
      -2
    ],
    [
      -288,
      -228
    ],
    [
      -386,
      -624
    ],
    [
      -597,
      -414
    ],
    [
      -192,
      -24
    ],
    [
      -370,
      -145
    ],
    [
      -399,
      -138
    ],
    [
      -238,
      -365
    ],
    [
      -4,
      -415
    ],
    [
      -141,
      -388
    ],
    [
      -453,
      -472
    ],
    [
      112,
      -462
    ],
    [
      -125,
      -488
    ],
    [
      -142,
      -577
    ],
    [
      -391,
      -36
    ],
    [
      -410,
      482
    ],
    [
      -556,
      3
    ],
    [
      -269,
      324
    ],
    [
      -186,
      577
    ],
    [
      -481,
      735
    ],
    [
      -141,
      385
    ],
    [
      -38,
      530
    ],
    [
      -384,
      546
    ],
    [
      100,
      435
    ],
    [
      -186,
      208
    ],
    [
      275,
      691
    ],
    [
      418,
      220
    ],
    [
      110,
      247
    ],
    [
      58,
      461
    ],
    [
      -318,
      -209
    ],
    [
      -151,
      -88
    ],
    [
      -249,
      -84
    ],
    [
      -341,
      193
    ],
    [
      -19,
      401
    ],
    [
      109,
      314
    ],
    [
      258,
      9
    ],
    [
      567,
      -157
    ],
    [
      -478,
      375
    ],
    [
      -249,
      202
    ],
    [
      -276,
      -83
    ],
    [
      -232,
      147
    ],
    [
      310,
      550
    ],
    [
      -169,
      220
    ],
    [
      -220,
      409
    ],
    [
      -335,
      626
    ],
    [
      -353,
      230
    ],
    [
      3,
      247
    ],
    [
      -745,
      346
    ],
    [
      -590,
      43
    ],
    [
      -743,
      -24
    ],
    [
      -677,
      -44
    ],
    [
      -323,
      188
    ],
    [
      -482,
      372
    ],
    [
      729,
      186
    ],
    [
      559,
      31
    ],
    [
      -1188,
      154
    ],
    [
      -627,
      241
    ],
    [
      39,
      229
    ],
    [
      1051,
      285
    ],
    [
      1018,
      284
    ],
    [
      107,
      214
    ],
    [
      -750,
      213
    ],
    [
      243,
      235
    ],
    [
      961,
      413
    ],
    [
      404,
      63
    ],
    [
      -115,
      265
    ],
    [
      658,
      156
    ],
    [
      854,
      93
    ],
    [
      853,
      5
    ],
    [
      303,
      -184
    ],
    [
      737,
      325
    ],
    [
      663,
      -221
    ],
    [
      390,
      -46
    ],
    [
      577,
      -192
    ],
    [
      -660,
      318
    ],
    [
      38,
      253
    ]
  ],
  [
    [
      69148,
      21851
    ],
    [
      179,
      -186
    ],
    [
      263,
      -74
    ],
    [
      9,
      -112
    ],
    [
      -77,
      -269
    ],
    [
      -427,
      -38
    ],
    [
      -7,
      314
    ],
    [
      41,
      244
    ],
    [
      19,
      121
    ]
  ],
  [
    [
      84713,
      45326
    ],
    [
      32,
      139
    ],
    [
      239,
      133
    ],
    [
      194,
      20
    ],
    [
      87,
      74
    ],
    [
      105,
      -74
    ],
    [
      -102,
      -160
    ],
    [
      -289,
      -258
    ],
    [
      -233,
      -170
    ]
  ],
  [
    [
      54540,
      33696
    ],
    [
      133,
      292
    ],
    [
      109,
      -162
    ],
    [
      47,
      -252
    ],
    [
      125,
      -43
    ],
    [
      175,
      -112
    ],
    [
      149,
      43
    ],
    [
      248,
      302
    ],
    [
      0,
      2182
    ]
  ],
  [
    [
      55526,
      35946
    ],
    [
      75,
      -88
    ],
    [
      165,
      -562
    ],
    [
      -26,
      -360
    ],
    [
      62,
      -207
    ],
    [
      199,
      60
    ],
    [
      139,
      264
    ],
    [
      132,
      177
    ],
    [
      68,
      283
    ],
    [
      135,
      137
    ],
    [
      117,
      -71
    ],
    [
      133,
      -166
    ],
    [
      226,
      -29
    ],
    [
      178,
      138
    ],
    [
      28,
      184
    ],
    [
      48,
      283
    ],
    [
      152,
      47
    ],
    [
      83,
      222
    ],
    [
      93,
      393
    ],
    [
      249,
      442
    ],
    [
      393,
      435
    ]
  ],
  [
    [
      58175,
      37528
    ],
    [
      113,
      -7
    ],
    [
      134,
      -100
    ],
    [
      94,
      71
    ],
    [
      148,
      -59
    ]
  ],
  [
    [
      58664,
      37433
    ],
    [
      133,
      -832
    ],
    [
      72,
      -419
    ],
    [
      -49,
      -659
    ],
    [
      23,
      -212
    ]
  ],
  [
    [
      58843,
      35311
    ],
    [
      -140,
      108
    ],
    [
      -80,
      -42
    ],
    [
      -26,
      -172
    ],
    [
      -76,
      -222
    ],
    [
      2,
      -204
    ],
    [
      166,
      -320
    ],
    [
      163,
      63
    ],
    [
      56,
      263
    ]
  ],
  [
    [
      58908,
      34785
    ],
    [
      211,
      -5
    ]
  ],
  [
    [
      59119,
      34780
    ],
    [
      -70,
      -430
    ],
    [
      -32,
      -491
    ],
    [
      -72,
      -267
    ],
    [
      -190,
      -298
    ],
    [
      -54,
      -86
    ],
    [
      -118,
      -300
    ],
    [
      -77,
      -303
    ],
    [
      -158,
      -424
    ],
    [
      -314,
      -609
    ],
    [
      -196,
      -355
    ],
    [
      -210,
      -269
    ],
    [
      -290,
      -229
    ],
    [
      -141,
      -31
    ],
    [
      -36,
      -164
    ],
    [
      -169,
      88
    ],
    [
      -138,
      -113
    ],
    [
      -301,
      114
    ],
    [
      -168,
      -72
    ],
    [
      -115,
      31
    ],
    [
      -286,
      -233
    ],
    [
      -238,
      -94
    ],
    [
      -171,
      -223
    ],
    [
      -127,
      -14
    ],
    [
      -117,
      210
    ],
    [
      -94,
      11
    ],
    [
      -120,
      264
    ],
    [
      -13,
      -82
    ],
    [
      -37,
      159
    ],
    [
      2,
      346
    ],
    [
      -90,
      396
    ],
    [
      89,
      108
    ],
    [
      -7,
      453
    ],
    [
      -182,
      553
    ],
    [
      -139,
      501
    ],
    [
      -1,
      1
    ],
    [
      -199,
      768
    ]
  ],
  [
    [
      58049,
      33472
    ],
    [
      -121,
      182
    ],
    [
      -130,
      -120
    ],
    [
      -151,
      -232
    ],
    [
      -148,
      -374
    ],
    [
      209,
      -454
    ],
    [
      99,
      59
    ],
    [
      51,
      188
    ],
    [
      155,
      93
    ],
    [
      47,
      192
    ],
    [
      85,
      288
    ],
    [
      -96,
      178
    ]
  ],
  [
    [
      23016,
      65864
    ],
    [
      -107,
      -518
    ],
    [
      -49,
      -426
    ],
    [
      -20,
      -791
    ],
    [
      -27,
      -289
    ],
    [
      48,
      -322
    ],
    [
      86,
      -288
    ],
    [
      56,
      -458
    ],
    [
      184,
      -440
    ],
    [
      65,
      -337
    ],
    [
      109,
      -291
    ],
    [
      295,
      -157
    ],
    [
      114,
      -247
    ],
    [
      244,
      165
    ],
    [
      212,
      60
    ],
    [
      208,
      106
    ],
    [
      175,
      101
    ],
    [
      176,
      241
    ],
    [
      67,
      345
    ],
    [
      22,
      496
    ],
    [
      48,
      173
    ],
    [
      188,
      155
    ],
    [
      294,
      137
    ],
    [
      246,
      -21
    ],
    [
      169,
      50
    ],
    [
      66,
      -125
    ],
    [
      -9,
      -285
    ],
    [
      -149,
      -351
    ],
    [
      -66,
      -360
    ],
    [
      51,
      -103
    ],
    [
      -42,
      -255
    ],
    [
      -69,
      -461
    ],
    [
      -71,
      152
    ],
    [
      -58,
      -10
    ]
  ],
  [
    [
      25472,
      61510
    ],
    [
      -53,
      -8
    ],
    [
      -99,
      -357
    ],
    [
      -51,
      70
    ],
    [
      -33,
      -27
    ],
    [
      2,
      -87
    ]
  ],
  [
    [
      25238,
      61101
    ],
    [
      -257,
      7
    ],
    [
      -259,
      -1
    ],
    [
      -1,
      -333
    ],
    [
      -125,
      -1
    ],
    [
      103,
      -198
    ],
    [
      103,
      -136
    ],
    [
      31,
      -128
    ],
    [
      45,
      -36
    ],
    [
      -7,
      -201
    ],
    [
      -357,
      -2
    ],
    [
      -133,
      -481
    ],
    [
      39,
      -111
    ],
    [
      -32,
      -138
    ],
    [
      -7,
      -172
    ]
  ],
  [
    [
      24381,
      59170
    ],
    [
      -314,
      636
    ],
    [
      -144,
      191
    ],
    [
      -226,
      155
    ],
    [
      -156,
      -43
    ],
    [
      -223,
      -223
    ],
    [
      -140,
      -58
    ],
    [
      -196,
      156
    ],
    [
      -208,
      112
    ],
    [
      -260,
      271
    ],
    [
      -208,
      83
    ],
    [
      -314,
      275
    ],
    [
      -233,
      282
    ],
    [
      -70,
      158
    ],
    [
      -155,
      35
    ],
    [
      -284,
      187
    ],
    [
      -116,
      270
    ],
    [
      -299,
      335
    ],
    [
      -139,
      373
    ],
    [
      -66,
      288
    ],
    [
      93,
      57
    ],
    [
      -29,
      169
    ],
    [
      64,
      153
    ],
    [
      1,
      204
    ],
    [
      -93,
      266
    ],
    [
      -25,
      235
    ],
    [
      -94,
      298
    ],
    [
      -244,
      587
    ],
    [
      -280,
      462
    ],
    [
      -135,
      368
    ],
    [
      -238,
      241
    ],
    [
      -51,
      145
    ],
    [
      42,
      365
    ],
    [
      -142,
      138
    ],
    [
      -164,
      287
    ],
    [
      -69,
      412
    ],
    [
      -149,
      48
    ],
    [
      -162,
      311
    ],
    [
      -130,
      288
    ],
    [
      -12,
      184
    ],
    [
      -149,
      446
    ],
    [
      -99,
      452
    ],
    [
      5,
      227
    ],
    [
      -201,
      234
    ],
    [
      -93,
      -25
    ],
    [
      -159,
      163
    ],
    [
      -44,
      -240
    ],
    [
      46,
      -284
    ],
    [
      27,
      -444
    ],
    [
      95,
      -243
    ],
    [
      206,
      -407
    ],
    [
      46,
      -139
    ],
    [
      42,
      -42
    ],
    [
      37,
      -203
    ],
    [
      49,
      8
    ],
    [
      56,
      -381
    ],
    [
      85,
      -150
    ],
    [
      59,
      -210
    ],
    [
      174,
      -300
    ],
    [
      92,
      -550
    ],
    [
      83,
      -259
    ],
    [
      77,
      -277
    ],
    [
      15,
      -311
    ],
    [
      134,
      -20
    ],
    [
      112,
      -268
    ],
    [
      100,
      -264
    ],
    [
      -6,
      -106
    ],
    [
      -117,
      -217
    ],
    [
      -49,
      3
    ],
    [
      -74,
      359
    ],
    [
      -181,
      337
    ],
    [
      -201,
      286
    ],
    [
      -142,
      150
    ],
    [
      9,
      432
    ],
    [
      -42,
      320
    ],
    [
      -132,
      183
    ],
    [
      -191,
      264
    ],
    [
      -37,
      -76
    ],
    [
      -70,
      154
    ],
    [
      -171,
      143
    ],
    [
      -164,
      343
    ],
    [
      20,
      44
    ],
    [
      115,
      -33
    ],
    [
      103,
      221
    ],
    [
      10,
      266
    ],
    [
      -214,
      422
    ],
    [
      -163,
      163
    ],
    [
      -102,
      369
    ],
    [
      -103,
      388
    ],
    [
      -129,
      472
    ],
    [
      -113,
      531
    ]
  ],
  [
    [
      33993,
      32727
    ],
    [
      180,
      63
    ],
    [
      279,
      -457
    ],
    [
      103,
      18
    ],
    [
      286,
      -379
    ],
    [
      218,
      -327
    ],
    [
      160,
      -402
    ],
    [
      -122,
      -280
    ],
    [
      77,
      -334
    ]
  ],
  [
    [
      35174,
      30629
    ],
    [
      -121,
      -372
    ],
    [
      -313,
      -328
    ],
    [
      -205,
      118
    ],
    [
      -151,
      -63
    ],
    [
      -256,
      253
    ],
    [
      -189,
      -19
    ],
    [
      -169,
      327
    ]
  ],
  [
    [
      34826,
      35372
    ],
    [
      54,
      341
    ],
    [
      38,
      350
    ],
    [
      0,
      325
    ],
    [
      -100,
      107
    ],
    [
      -104,
      -96
    ],
    [
      -103,
      26
    ],
    [
      -33,
      228
    ],
    [
      -26,
      541
    ],
    [
      -52,
      177
    ],
    [
      -187,
      160
    ],
    [
      -114,
      -116
    ],
    [
      -293,
      113
    ],
    [
      18,
      802
    ],
    [
      -82,
      329
    ]
  ],
  [
    [
      33842,
      38659
    ],
    [
      87,
      122
    ],
    [
      -27,
      337
    ],
    [
      77,
      259
    ],
    [
      49,
      465
    ],
    [
      -66,
      367
    ],
    [
      -151,
      166
    ],
    [
      -30,
      233
    ],
    [
      41,
      342
    ],
    [
      -533,
      24
    ],
    [
      -107,
      688
    ],
    [
      81,
      10
    ],
    [
      -3,
      255
    ],
    [
      -55,
      172
    ],
    [
      -12,
      342
    ],
    [
      -161,
      175
    ],
    [
      -175,
      -6
    ],
    [
      -115,
      172
    ],
    [
      -188,
      117
    ],
    [
      -109,
      220
    ],
    [
      -311,
      98
    ],
    [
      -302,
      529
    ],
    [
      23,
      396
    ],
    [
      -34,
      227
    ],
    [
      29,
      443
    ],
    [
      -363,
      -100
    ],
    [
      -147,
      -222
    ],
    [
      -243,
      -239
    ],
    [
      -62,
      -179
    ],
    [
      -143,
      -13
    ],
    [
      -206,
      50
    ]
  ],
  [
    [
      30686,
      44109
    ],
    [
      -157,
      -102
    ],
    [
      -126,
      68
    ],
    [
      18,
      898
    ],
    [
      -228,
      -348
    ],
    [
      -245,
      15
    ],
    [
      -105,
      315
    ],
    [
      -184,
      34
    ],
    [
      59,
      254
    ],
    [
      -155,
      359
    ],
    [
      -115,
      532
    ],
    [
      73,
      108
    ],
    [
      0,
      250
    ],
    [
      168,
      171
    ],
    [
      -28,
      319
    ],
    [
      71,
      206
    ],
    [
      20,
      275
    ],
    [
      318,
      402
    ],
    [
      227,
      114
    ],
    [
      37,
      89
    ],
    [
      251,
      -28
    ]
  ],
  [
    [
      30585,
      48040
    ],
    [
      125,
      1620
    ],
    [
      6,
      256
    ],
    [
      -43,
      339
    ],
    [
      -123,
      215
    ],
    [
      1,
      430
    ],
    [
      156,
      97
    ],
    [
      56,
      -61
    ],
    [
      9,
      226
    ],
    [
      -162,
      61
    ],
    [
      -4,
      370
    ],
    [
      541,
      -13
    ],
    [
      92,
      203
    ],
    [
      77,
      -187
    ],
    [
      55,
      -349
    ],
    [
      52,
      73
    ]
  ],
  [
    [
      31423,
      51320
    ],
    [
      153,
      -312
    ],
    [
      216,
      38
    ],
    [
      54,
      181
    ],
    [
      206,
      138
    ],
    [
      115,
      97
    ],
    [
      32,
      250
    ],
    [
      198,
      168
    ],
    [
      -15,
      124
    ],
    [
      -235,
      51
    ],
    [
      -39,
      372
    ],
    [
      12,
      396
    ],
    [
      -125,
      153
    ],
    [
      52,
      55
    ],
    [
      206,
      -76
    ],
    [
      221,
      -148
    ],
    [
      80,
      140
    ],
    [
      200,
      92
    ],
    [
      310,
      221
    ],
    [
      102,
      225
    ],
    [
      -37,
      167
    ]
  ],
  [
    [
      33129,
      53652
    ],
    [
      145,
      26
    ],
    [
      64,
      -136
    ],
    [
      -36,
      -259
    ],
    [
      96,
      -90
    ],
    [
      63,
      -274
    ],
    [
      -77,
      -209
    ],
    [
      -44,
      -502
    ],
    [
      71,
      -299
    ],
    [
      20,
      -274
    ],
    [
      171,
      -277
    ],
    [
      137,
      -29
    ],
    [
      30,
      116
    ],
    [
      88,
      25
    ],
    [
      126,
      104
    ],
    [
      90,
      157
    ],
    [
      154,
      -50
    ],
    [
      67,
      21
    ]
  ],
  [
    [
      34294,
      51702
    ],
    [
      151,
      -48
    ],
    [
      25,
      120
    ],
    [
      -46,
      118
    ],
    [
      28,
      171
    ],
    [
      112,
      -53
    ],
    [
      131,
      61
    ],
    [
      159,
      -125
    ]
  ],
  [
    [
      34854,
      51946
    ],
    [
      121,
      -122
    ],
    [
      86,
      160
    ],
    [
      62,
      -25
    ],
    [
      38,
      -166
    ],
    [
      133,
      42
    ],
    [
      107,
      224
    ],
    [
      85,
      436
    ],
    [
      164,
      540
    ]
  ],
  [
    [
      35650,
      53035
    ],
    [
      95,
      28
    ],
    [
      69,
      -327
    ],
    [
      155,
      -1033
    ],
    [
      149,
      -97
    ],
    [
      7,
      -408
    ],
    [
      -208,
      -487
    ],
    [
      86,
      -178
    ],
    [
      491,
      -92
    ],
    [
      10,
      -593
    ],
    [
      211,
      388
    ],
    [
      349,
      -212
    ],
    [
      462,
      -361
    ],
    [
      135,
      -346
    ],
    [
      -45,
      -327
    ],
    [
      323,
      182
    ],
    [
      540,
      -313
    ],
    [
      415,
      23
    ],
    [
      411,
      -489
    ],
    [
      355,
      -662
    ],
    [
      214,
      -170
    ],
    [
      237,
      -24
    ],
    [
      101,
      -186
    ],
    [
      94,
      -752
    ],
    [
      46,
      -358
    ],
    [
      -110,
      -977
    ],
    [
      -142,
      -385
    ],
    [
      -391,
      -822
    ],
    [
      -177,
      -668
    ],
    [
      -206,
      -513
    ],
    [
      -69,
      -11
    ],
    [
      -78,
      -435
    ],
    [
      20,
      -1107
    ],
    [
      -77,
      -910
    ],
    [
      -30,
      -390
    ],
    [
      -88,
      -233
    ],
    [
      -49,
      -790
    ],
    [
      -282,
      -771
    ],
    [
      -47,
      -610
    ],
    [
      -225,
      -256
    ],
    [
      -65,
      -355
    ],
    [
      -302,
      2
    ],
    [
      -437,
      -227
    ],
    [
      -195,
      -263
    ],
    [
      -311,
      -173
    ],
    [
      -327,
      -470
    ],
    [
      -235,
      -586
    ],
    [
      -41,
      -441
    ],
    [
      46,
      -326
    ],
    [
      -51,
      -597
    ],
    [
      -63,
      -289
    ],
    [
      -195,
      -325
    ],
    [
      -308,
      -1040
    ],
    [
      -244,
      -468
    ],
    [
      -189,
      -277
    ],
    [
      -127,
      -562
    ],
    [
      -183,
      -337
    ]
  ],
  [
    [
      33842,
      38659
    ],
    [
      -4,
      182
    ],
    [
      -259,
      302
    ],
    [
      -258,
      9
    ],
    [
      -484,
      -172
    ],
    [
      -133,
      -520
    ],
    [
      -7,
      -318
    ],
    [
      -110,
      -708
    ]
  ],
  [
    [
      30669,
      40193
    ],
    [
      175,
      638
    ],
    [
      -119,
      496
    ],
    [
      63,
      199
    ],
    [
      -49,
      219
    ],
    [
      108,
      295
    ],
    [
      6,
      503
    ],
    [
      13,
      415
    ],
    [
      60,
      200
    ],
    [
      -240,
      951
    ]
  ],
  [
    [
      30452,
      39739
    ],
    [
      -279,
      340
    ],
    [
      -24,
      242
    ],
    [
      -551,
      593
    ],
    [
      -498,
      646
    ],
    [
      -214,
      365
    ],
    [
      -115,
      488
    ],
    [
      46,
      170
    ],
    [
      -236,
      775
    ],
    [
      -274,
      1090
    ],
    [
      -262,
      1177
    ],
    [
      -114,
      269
    ],
    [
      -87,
      435
    ],
    [
      -216,
      386
    ],
    [
      -198,
      239
    ],
    [
      90,
      264
    ],
    [
      -134,
      563
    ],
    [
      86,
      414
    ],
    [
      221,
      373
    ]
  ],
  [
    [
      27693,
      48568
    ],
    [
      33,
      -246
    ],
    [
      -79,
      -141
    ],
    [
      8,
      -216
    ],
    [
      114,
      47
    ],
    [
      113,
      -64
    ],
    [
      116,
      -298
    ],
    [
      157,
      243
    ],
    [
      53,
      398
    ],
    [
      170,
      514
    ],
    [
      334,
      233
    ],
    [
      303,
      619
    ],
    [
      86,
      384
    ],
    [
      -38,
      449
    ]
  ],
  [
    [
      29063,
      50490
    ],
    [
      74,
      56
    ],
    [
      184,
      -280
    ],
    [
      89,
      -279
    ],
    [
      129,
      -152
    ],
    [
      163,
      -620
    ],
    [
      207,
      -74
    ],
    [
      153,
      157
    ],
    [
      101,
      -103
    ],
    [
      166,
      51
    ],
    [
      213,
      -276
    ],
    [
      -179,
      -602
    ],
    [
      83,
      -14
    ],
    [
      139,
      -314
    ]
  ],
  [
    [
      29063,
      50490
    ],
    [
      -119,
      140
    ],
    [
      -137,
      195
    ],
    [
      -79,
      -94
    ],
    [
      -235,
      82
    ],
    [
      -68,
      255
    ],
    [
      -52,
      -10
    ],
    [
      -278,
      338
    ]
  ],
  [
    [
      28095,
      51396
    ],
    [
      -37,
      183
    ],
    [
      103,
      44
    ],
    [
      -12,
      296
    ],
    [
      65,
      214
    ],
    [
      138,
      40
    ],
    [
      117,
      371
    ],
    [
      106,
      310
    ],
    [
      -102,
      141
    ],
    [
      52,
      343
    ],
    [
      -62,
      540
    ],
    [
      59,
      155
    ],
    [
      -44,
      500
    ],
    [
      -112,
      315
    ]
  ],
  [
    [
      28366,
      54848
    ],
    [
      36,
      287
    ],
    [
      89,
      -43
    ],
    [
      52,
      176
    ],
    [
      -64,
      348
    ],
    [
      34,
      86
    ]
  ],
  [
    [
      28513,
      55702
    ],
    [
      143,
      -18
    ],
    [
      209,
      412
    ],
    [
      114,
      63
    ],
    [
      3,
      195
    ],
    [
      51,
      500
    ],
    [
      159,
      274
    ],
    [
      175,
      11
    ],
    [
      22,
      123
    ],
    [
      218,
      -49
    ],
    [
      218,
      298
    ],
    [
      109,
      132
    ],
    [
      134,
      285
    ],
    [
      98,
      -36
    ],
    [
      73,
      -156
    ],
    [
      -54,
      -199
    ]
  ],
  [
    [
      30185,
      57537
    ],
    [
      -178,
      -99
    ],
    [
      -71,
      -295
    ],
    [
      -107,
      -169
    ],
    [
      -81,
      -220
    ],
    [
      -34,
      -422
    ],
    [
      -77,
      -345
    ],
    [
      144,
      -40
    ],
    [
      35,
      -271
    ],
    [
      62,
      -130
    ],
    [
      21,
      -238
    ],
    [
      -33,
      -219
    ],
    [
      10,
      -123
    ],
    [
      69,
      -49
    ],
    [
      66,
      -207
    ],
    [
      357,
      57
    ],
    [
      161,
      -75
    ],
    [
      196,
      -508
    ],
    [
      112,
      63
    ],
    [
      200,
      -32
    ],
    [
      158,
      68
    ],
    [
      99,
      -102
    ],
    [
      -50,
      -318
    ],
    [
      -62,
      -199
    ],
    [
      -22,
      -423
    ],
    [
      56,
      -393
    ],
    [
      79,
      -175
    ],
    [
      9,
      -133
    ],
    [
      -140,
      -294
    ],
    [
      100,
      -130
    ],
    [
      74,
      -207
    ],
    [
      85,
      -589
    ]
  ],
  [
    [
      28366,
      54848
    ],
    [
      -93,
      170
    ],
    [
      -59,
      319
    ],
    [
      68,
      158
    ],
    [
      -70,
      40
    ],
    [
      -52,
      196
    ],
    [
      -138,
      164
    ],
    [
      -122,
      -38
    ],
    [
      -56,
      -205
    ],
    [
      -112,
      -149
    ],
    [
      -61,
      -20
    ],
    [
      -27,
      -123
    ],
    [
      132,
      -321
    ],
    [
      -75,
      -76
    ],
    [
      -40,
      -87
    ],
    [
      -130,
      -30
    ],
    [
      -48,
      353
    ],
    [
      -36,
      -101
    ],
    [
      -92,
      35
    ],
    [
      -56,
      238
    ],
    [
      -114,
      39
    ],
    [
      -72,
      69
    ],
    [
      -119,
      -1
    ],
    [
      -8,
      -128
    ],
    [
      -32,
      89
    ]
  ],
  [
    [
      26954,
      55439
    ],
    [
      14,
      117
    ],
    [
      23,
      120
    ],
    [
      -10,
      107
    ],
    [
      41,
      70
    ],
    [
      -58,
      88
    ],
    [
      -1,
      238
    ],
    [
      107,
      53
    ]
  ],
  [
    [
      27070,
      56232
    ],
    [
      100,
      -212
    ],
    [
      -6,
      -126
    ],
    [
      111,
      -26
    ],
    [
      26,
      48
    ],
    [
      77,
      -145
    ],
    [
      136,
      42
    ],
    [
      119,
      150
    ],
    [
      168,
      119
    ],
    [
      95,
      176
    ],
    [
      153,
      -34
    ],
    [
      -10,
      -58
    ],
    [
      155,
      -21
    ],
    [
      124,
      -102
    ],
    [
      90,
      -177
    ],
    [
      105,
      -164
    ]
  ],
  [
    [
      26954,
      55439
    ],
    [
      -151,
      131
    ],
    [
      -56,
      124
    ],
    [
      32,
      103
    ],
    [
      -11,
      130
    ],
    [
      -77,
      142
    ],
    [
      -109,
      116
    ],
    [
      -95,
      76
    ],
    [
      -19,
      173
    ],
    [
      -73,
      105
    ],
    [
      18,
      -172
    ],
    [
      -55,
      -141
    ],
    [
      -64,
      164
    ],
    [
      -89,
      58
    ],
    [
      -38,
      120
    ],
    [
      2,
      179
    ],
    [
      36,
      187
    ],
    [
      -78,
      83
    ],
    [
      64,
      114
    ]
  ],
  [
    [
      26191,
      57131
    ],
    [
      42,
      76
    ],
    [
      183,
      -156
    ],
    [
      63,
      77
    ],
    [
      89,
      -50
    ],
    [
      46,
      -121
    ],
    [
      82,
      -40
    ],
    [
      66,
      126
    ]
  ],
  [
    [
      26762,
      57043
    ],
    [
      70,
      -321
    ],
    [
      108,
      -238
    ],
    [
      130,
      -252
    ]
  ],
  [
    [
      26191,
      57131
    ],
    [
      -96,
      186
    ],
    [
      -130,
      238
    ],
    [
      -61,
      200
    ],
    [
      -117,
      185
    ],
    [
      -140,
      267
    ],
    [
      31,
      91
    ],
    [
      46,
      -88
    ],
    [
      21,
      41
    ]
  ],
  [
    [
      25745,
      58251
    ],
    [
      86,
      25
    ],
    [
      35,
      135
    ],
    [
      41,
      5
    ],
    [
      -6,
      290
    ],
    [
      65,
      14
    ],
    [
      58,
      -4
    ],
    [
      60,
      158
    ],
    [
      82,
      -120
    ],
    [
      29,
      74
    ],
    [
      51,
      70
    ],
    [
      97,
      163
    ],
    [
      4,
      121
    ],
    [
      27,
      -5
    ],
    [
      36,
      141
    ],
    [
      29,
      17
    ],
    [
      47,
      -90
    ],
    [
      56,
      -27
    ],
    [
      61,
      76
    ],
    [
      70,
      0
    ],
    [
      97,
      77
    ],
    [
      38,
      81
    ],
    [
      95,
      -12
    ]
  ],
  [
    [
      26903,
      59440
    ],
    [
      -24,
      -57
    ],
    [
      -14,
      -132
    ],
    [
      29,
      -216
    ],
    [
      -64,
      -202
    ],
    [
      -30,
      -237
    ],
    [
      -9,
      -261
    ],
    [
      15,
      -152
    ],
    [
      7,
      -266
    ],
    [
      -43,
      -58
    ],
    [
      -26,
      -253
    ],
    [
      19,
      -156
    ],
    [
      -56,
      -151
    ],
    [
      12,
      -159
    ],
    [
      43,
      -97
    ]
  ],
  [
    [
      25745,
      58251
    ],
    [
      -48,
      185
    ],
    [
      -84,
      51
    ]
  ],
  [
    [
      25613,
      58487
    ],
    [
      19,
      237
    ],
    [
      -38,
      64
    ],
    [
      -57,
      42
    ],
    [
      -122,
      -70
    ],
    [
      -10,
      79
    ],
    [
      -84,
      95
    ],
    [
      -60,
      118
    ],
    [
      -82,
      50
    ]
  ],
  [
    [
      25179,
      59102
    ],
    [
      58,
      150
    ],
    [
      -22,
      116
    ],
    [
      20,
      113
    ],
    [
      131,
      166
    ],
    [
      127,
      225
    ]
  ],
  [
    [
      25493,
      59872
    ],
    [
      29,
      -23
    ],
    [
      61,
      104
    ],
    [
      79,
      8
    ],
    [
      26,
      -48
    ],
    [
      43,
      29
    ],
    [
      129,
      -53
    ],
    [
      128,
      15
    ],
    [
      90,
      66
    ],
    [
      32,
      66
    ],
    [
      89,
      -31
    ],
    [
      66,
      -40
    ],
    [
      73,
      14
    ],
    [
      55,
      51
    ],
    [
      127,
      -82
    ],
    [
      44,
      -13
    ],
    [
      85,
      -110
    ],
    [
      80,
      -132
    ],
    [
      101,
      -91
    ],
    [
      73,
      -162
    ]
  ],
  [
    [
      25613,
      58487
    ],
    [
      -31,
      -139
    ],
    [
      -161,
      9
    ],
    [
      -100,
      57
    ],
    [
      -115,
      117
    ],
    [
      -154,
      37
    ],
    [
      -79,
      127
    ]
  ],
  [
    [
      24973,
      58695
    ],
    [
      9,
      86
    ],
    [
      95,
      149
    ],
    [
      52,
      66
    ],
    [
      -15,
      69
    ],
    [
      65,
      37
    ]
  ],
  [
    [
      25238,
      61101
    ],
    [
      -2,
      -468
    ],
    [
      -22,
      -667
    ],
    [
      83,
      0
    ]
  ],
  [
    [
      25297,
      59966
    ],
    [
      90,
      -107
    ],
    [
      24,
      88
    ],
    [
      82,
      -75
    ]
  ],
  [
    [
      24973,
      58695
    ],
    [
      -142,
      103
    ],
    [
      -174,
      11
    ],
    [
      -127,
      117
    ],
    [
      -149,
      244
    ]
  ],
  [
    [
      25472,
      61510
    ],
    [
      1,
      -87
    ],
    [
      53,
      -3
    ],
    [
      -5,
      -160
    ],
    [
      -45,
      -256
    ],
    [
      24,
      -91
    ],
    [
      -29,
      -212
    ],
    [
      18,
      -56
    ],
    [
      -32,
      -299
    ],
    [
      -55,
      -156
    ],
    [
      -50,
      -19
    ],
    [
      -55,
      -205
    ]
  ],
  [
    [
      30185,
      57537
    ],
    [
      -8,
      -139
    ],
    [
      -163,
      -69
    ],
    [
      91,
      -268
    ],
    [
      -3,
      -309
    ],
    [
      -123,
      -344
    ],
    [
      105,
      -468
    ],
    [
      120,
      38
    ],
    [
      62,
      427
    ],
    [
      -86,
      208
    ],
    [
      -14,
      447
    ],
    [
      346,
      241
    ],
    [
      -38,
      278
    ],
    [
      97,
      186
    ],
    [
      100,
      -415
    ],
    [
      195,
      -9
    ],
    [
      180,
      -330
    ],
    [
      11,
      -195
    ],
    [
      249,
      -6
    ],
    [
      297,
      61
    ],
    [
      159,
      -264
    ],
    [
      213,
      -74
    ],
    [
      155,
      185
    ],
    [
      4,
      149
    ],
    [
      344,
      35
    ],
    [
      333,
      9
    ],
    [
      -236,
      -175
    ],
    [
      95,
      -279
    ],
    [
      222,
      -44
    ],
    [
      210,
      -291
    ],
    [
      45,
      -473
    ],
    [
      144,
      13
    ],
    [
      109,
      -139
    ]
  ],
  [
    [
      33400,
      55523
    ],
    [
      -220,
      -347
    ],
    [
      -24,
      -215
    ],
    [
      95,
      -220
    ],
    [
      -69,
      -110
    ],
    [
      -171,
      -95
    ],
    [
      5,
      -273
    ],
    [
      -75,
      -163
    ],
    [
      188,
      -448
    ]
  ],
  [
    [
      33400,
      55523
    ],
    [
      183,
      -217
    ],
    [
      171,
      -385
    ],
    [
      8,
      -304
    ],
    [
      105,
      -14
    ],
    [
      149,
      -289
    ],
    [
      109,
      -205
    ]
  ],
  [
    [
      34125,
      54109
    ],
    [
      -44,
      -532
    ],
    [
      -169,
      -154
    ],
    [
      15,
      -139
    ],
    [
      -51,
      -305
    ],
    [
      123,
      -429
    ],
    [
      89,
      -1
    ],
    [
      37,
      -333
    ],
    [
      169,
      -514
    ]
  ],
  [
    [
      34125,
      54109
    ],
    [
      333,
      -119
    ],
    [
      30,
      107
    ],
    [
      225,
      43
    ],
    [
      298,
      -159
    ]
  ],
  [
    [
      35011,
      53981
    ],
    [
      -144,
      -508
    ],
    [
      22,
      -404
    ],
    [
      109,
      -351
    ],
    [
      -49,
      -254
    ],
    [
      -24,
      -270
    ],
    [
      -71,
      -248
    ]
  ],
  [
    [
      35011,
      53981
    ],
    [
      95,
      -65
    ],
    [
      204,
      -140
    ],
    [
      294,
      -499
    ],
    [
      46,
      -242
    ]
  ],
  [
    [
      51718,
      79804
    ],
    [
      131,
      -155
    ],
    [
      400,
      -109
    ],
    [
      -140,
      -404
    ],
    [
      -35,
      -421
    ]
  ],
  [
    [
      52074,
      78715
    ],
    [
      -77,
      -101
    ],
    [
      -126,
      54
    ],
    [
      9,
      -150
    ],
    [
      -203,
      -332
    ],
    [
      -5,
      -267
    ],
    [
      133,
      92
    ],
    [
      95,
      -259
    ]
  ],
  [
    [
      51900,
      77752
    ],
    [
      -11,
      -167
    ],
    [
      82,
      -222
    ],
    [
      -97,
      -180
    ],
    [
      72,
      -457
    ],
    [
      151,
      -75
    ],
    [
      -32,
      -256
    ]
  ],
  [
    [
      52065,
      76395
    ],
    [
      -252,
      -334
    ],
    [
      -548,
      160
    ],
    [
      -404,
      -192
    ],
    [
      -32,
      -355
    ]
  ],
  [
    [
      50829,
      75674
    ],
    [
      -322,
      -77
    ],
    [
      -313,
      267
    ],
    [
      -101,
      -127
    ],
    [
      -511,
      268
    ],
    [
      -111,
      230
    ]
  ],
  [
    [
      49471,
      76235
    ],
    [
      144,
      354
    ],
    [
      53,
      1177
    ],
    [
      -287,
      620
    ],
    [
      -205,
      299
    ],
    [
      -424,
      227
    ],
    [
      -28,
      431
    ],
    [
      360,
      129
    ],
    [
      466,
      -152
    ],
    [
      -88,
      669
    ],
    [
      263,
      -254
    ],
    [
      646,
      461
    ],
    [
      84,
      484
    ],
    [
      243,
      119
    ]
  ],
  [
    [
      50698,
      80799
    ],
    [
      40,
      -207
    ],
    [
      129,
      -10
    ],
    [
      129,
      -237
    ],
    [
      194,
      -279
    ],
    [
      143,
      46
    ],
    [
      243,
      -269
    ]
  ],
  [
    [
      51576,
      79843
    ],
    [
      62,
      -52
    ],
    [
      80,
      13
    ]
  ],
  [
    [
      52429,
      75765
    ],
    [
      179,
      226
    ],
    [
      47,
      -507
    ],
    [
      -92,
      -456
    ],
    [
      -126,
      120
    ],
    [
      -64,
      398
    ],
    [
      56,
      219
    ]
  ],
  [
    [
      27693,
      48568
    ],
    [
      148,
      442
    ],
    [
      -60,
      258
    ],
    [
      -106,
      -275
    ],
    [
      -166,
      259
    ],
    [
      56,
      167
    ],
    [
      -47,
      536
    ],
    [
      97,
      89
    ],
    [
      52,
      368
    ],
    [
      105,
      381
    ],
    [
      -20,
      241
    ],
    [
      153,
      126
    ],
    [
      190,
      236
    ]
  ],
  [
    [
      31588,
      61519
    ],
    [
      142,
      -52
    ],
    [
      50,
      -118
    ],
    [
      -71,
      -149
    ],
    [
      -209,
      4
    ],
    [
      -163,
      -21
    ],
    [
      -16,
      253
    ],
    [
      40,
      86
    ],
    [
      227,
      -3
    ]
  ],
  [
    [
      28453,
      61504
    ],
    [
      187,
      -53
    ],
    [
      147,
      -142
    ],
    [
      46,
      -161
    ],
    [
      -195,
      -11
    ],
    [
      -84,
      -99
    ],
    [
      -156,
      95
    ],
    [
      -159,
      215
    ],
    [
      34,
      135
    ],
    [
      116,
      41
    ],
    [
      64,
      -20
    ]
  ],
  [
    [
      27147,
      64280
    ],
    [
      240,
      -42
    ],
    [
      219,
      -7
    ],
    [
      261,
      -201
    ],
    [
      110,
      -216
    ],
    [
      260,
      66
    ],
    [
      98,
      -138
    ],
    [
      235,
      -366
    ],
    [
      173,
      -267
    ],
    [
      92,
      8
    ],
    [
      165,
      -120
    ],
    [
      -20,
      -167
    ],
    [
      205,
      -24
    ],
    [
      210,
      -242
    ],
    [
      -33,
      -138
    ],
    [
      -185,
      -75
    ],
    [
      -187,
      -29
    ],
    [
      -191,
      46
    ],
    [
      -398,
      -57
    ],
    [
      186,
      329
    ],
    [
      -113,
      154
    ],
    [
      -179,
      39
    ],
    [
      -96,
      171
    ],
    [
      -66,
      336
    ],
    [
      -157,
      -23
    ],
    [
      -259,
      159
    ],
    [
      -83,
      124
    ],
    [
      -362,
      91
    ],
    [
      -97,
      115
    ],
    [
      104,
      148
    ],
    [
      -273,
      30
    ],
    [
      -199,
      -307
    ],
    [
      -115,
      -8
    ],
    [
      -40,
      -144
    ],
    [
      -138,
      -65
    ],
    [
      -118,
      56
    ],
    [
      146,
      183
    ],
    [
      60,
      213
    ],
    [
      126,
      131
    ],
    [
      142,
      116
    ],
    [
      210,
      56
    ],
    [
      67,
      65
    ]
  ],
  [
    [
      58175,
      37528
    ],
    [
      -177,
      267
    ],
    [
      -215,
      90
    ],
    [
      -82,
      375
    ],
    [
      0,
      208
    ],
    [
      -119,
      64
    ],
    [
      -315,
      649
    ],
    [
      -87,
      342
    ],
    [
      -56,
      105
    ],
    [
      -107,
      473
    ]
  ],
  [
    [
      57017,
      40101
    ],
    [
      311,
      -65
    ],
    [
      90,
      -68
    ],
    [
      94,
      13
    ],
    [
      154,
      383
    ],
    [
      241,
      486
    ],
    [
      100,
      46
    ],
    [
      33,
      205
    ],
    [
      159,
      235
    ],
    [
      210,
      81
    ]
  ],
  [
    [
      58409,
      41417
    ],
    [
      18,
      -220
    ],
    [
      232,
      12
    ],
    [
      128,
      -125
    ],
    [
      60,
      -146
    ],
    [
      132,
      -43
    ],
    [
      145,
      -190
    ],
    [
      0,
      -748
    ],
    [
      -54,
      -409
    ],
    [
      -12,
      -442
    ],
    [
      45,
      -175
    ],
    [
      -31,
      -348
    ],
    [
      -42,
      -53
    ],
    [
      -74,
      -426
    ],
    [
      -292,
      -671
    ]
  ],
  [
    [
      55526,
      35946
    ],
    [
      0,
      1725
    ],
    [
      274,
      20
    ],
    [
      8,
      2105
    ],
    [
      207,
      19
    ],
    [
      428,
      207
    ],
    [
      106,
      -243
    ],
    [
      177,
      231
    ],
    [
      85,
      2
    ],
    [
      156,
      133
    ]
  ],
  [
    [
      56967,
      40145
    ],
    [
      50,
      -44
    ]
  ],
  [
    [
      54540,
      33696
    ],
    [
      -207,
      446
    ],
    [
      -108,
      432
    ],
    [
      -62,
      575
    ],
    [
      -68,
      428
    ],
    [
      -93,
      910
    ],
    [
      -7,
      707
    ],
    [
      -35,
      322
    ],
    [
      -108,
      243
    ],
    [
      -144,
      489
    ],
    [
      -146,
      708
    ],
    [
      -60,
      371
    ],
    [
      -226,
      577
    ],
    [
      -17,
      453
    ]
  ],
  [
    [
      53259,
      40357
    ],
    [
      134,
      113
    ],
    [
      166,
      100
    ],
    [
      180,
      -17
    ],
    [
      166,
      -267
    ],
    [
      42,
      41
    ],
    [
      1126,
      26
    ],
    [
      192,
      -284
    ],
    [
      673,
      -83
    ],
    [
      510,
      241
    ]
  ],
  [
    [
      56448,
      40227
    ],
    [
      228,
      134
    ],
    [
      180,
      -34
    ],
    [
      109,
      -133
    ],
    [
      2,
      -49
    ]
  ],
  [
    [
      45357,
      58612
    ],
    [
      -115,
      460
    ],
    [
      -138,
      210
    ],
    [
      122,
      112
    ],
    [
      134,
      415
    ],
    [
      66,
      304
    ]
  ],
  [
    [
      45426,
      60113
    ],
    [
      96,
      189
    ],
    [
      138,
      -51
    ],
    [
      135,
      129
    ],
    [
      155,
      6
    ],
    [
      133,
      -173
    ],
    [
      184,
      -157
    ],
    [
      168,
      -435
    ],
    [
      184,
      -405
    ]
  ],
  [
    [
      46619,
      59216
    ],
    [
      13,
      -368
    ],
    [
      54,
      -338
    ],
    [
      104,
      -166
    ],
    [
      24,
      -229
    ],
    [
      -13,
      -184
    ]
  ],
  [
    [
      46801,
      57931
    ],
    [
      -40,
      -33
    ],
    [
      -151,
      47
    ],
    [
      -21,
      -66
    ],
    [
      -61,
      -13
    ],
    [
      -200,
      144
    ],
    [
      -134,
      6
    ]
  ],
  [
    [
      46194,
      58016
    ],
    [
      -513,
      25
    ],
    [
      -75,
      -67
    ],
    [
      -92,
      19
    ],
    [
      -147,
      -96
    ]
  ],
  [
    [
      45367,
      57897
    ],
    [
      -46,
      453
    ]
  ],
  [
    [
      45321,
      58350
    ],
    [
      253,
      -13
    ],
    [
      67,
      83
    ],
    [
      50,
      5
    ],
    [
      103,
      136
    ],
    [
      119,
      -124
    ],
    [
      121,
      -11
    ],
    [
      120,
      133
    ],
    [
      -56,
      170
    ],
    [
      -92,
      -99
    ],
    [
      -86,
      3
    ],
    [
      -110,
      145
    ],
    [
      -88,
      -9
    ],
    [
      -63,
      -140
    ],
    [
      -302,
      -17
    ]
  ],
  [
    [
      46619,
      59216
    ],
    [
      93,
      107
    ],
    [
      47,
      348
    ],
    [
      88,
      14
    ],
    [
      194,
      -165
    ],
    [
      157,
      117
    ],
    [
      107,
      -39
    ],
    [
      42,
      131
    ],
    [
      1114,
      9
    ],
    [
      62,
      414
    ],
    [
      -48,
      73
    ],
    [
      -134,
      2550
    ],
    [
      -134,
      2550
    ],
    [
      425,
      10
    ]
  ],
  [
    [
      48632,
      65335
    ],
    [
      937,
      -1289
    ],
    [
      937,
      -1289
    ],
    [
      66,
      -277
    ],
    [
      173,
      -169
    ],
    [
      129,
      -96
    ],
    [
      3,
      -376
    ],
    [
      308,
      58
    ]
  ],
  [
    [
      51185,
      61897
    ],
    [
      1,
      -1361
    ],
    [
      -152,
      -394
    ],
    [
      -24,
      -364
    ],
    [
      -247,
      -94
    ],
    [
      -379,
      -51
    ],
    [
      -102,
      -210
    ],
    [
      -178,
      -23
    ]
  ],
  [
    [
      50104,
      59400
    ],
    [
      -178,
      -3
    ],
    [
      -70,
      114
    ],
    [
      -153,
      -84
    ],
    [
      -259,
      -246
    ],
    [
      -53,
      -184
    ],
    [
      -216,
      -265
    ],
    [
      -38,
      -152
    ],
    [
      -116,
      -120
    ],
    [
      -134,
      79
    ],
    [
      -76,
      -144
    ],
    [
      -41,
      -405
    ],
    [
      -221,
      -490
    ],
    [
      7,
      -200
    ],
    [
      -76,
      -250
    ],
    [
      18,
      -343
    ]
  ],
  [
    [
      48498,
      56707
    ],
    [
      -114,
      -88
    ],
    [
      -65,
      -74
    ],
    [
      -43,
      253
    ],
    [
      -80,
      -67
    ],
    [
      -48,
      11
    ],
    [
      -51,
      -172
    ],
    [
      -215,
      5
    ],
    [
      -77,
      89
    ],
    [
      -36,
      -54
    ]
  ],
  [
    [
      47769,
      56610
    ],
    [
      -85,
      170
    ],
    [
      15,
      176
    ],
    [
      -35,
      69
    ],
    [
      -59,
      -58
    ],
    [
      11,
      192
    ],
    [
      57,
      152
    ],
    [
      -114,
      248
    ],
    [
      -33,
      163
    ],
    [
      -62,
      130
    ],
    [
      -55,
      15
    ],
    [
      -67,
      -83
    ],
    [
      -90,
      -79
    ],
    [
      -76,
      -128
    ],
    [
      -119,
      48
    ],
    [
      -77,
      150
    ],
    [
      -46,
      19
    ],
    [
      -73,
      -78
    ],
    [
      -44,
      -1
    ],
    [
      -16,
      216
    ]
  ],
  [
    [
      47587,
      66766
    ],
    [
      1045,
      -1431
    ]
  ],
  [
    [
      45426,
      60113
    ],
    [
      -24,
      318
    ],
    [
      78,
      291
    ],
    [
      34,
      557
    ],
    [
      -30,
      583
    ],
    [
      -34,
      294
    ],
    [
      28,
      295
    ],
    [
      -72,
      281
    ],
    [
      -146,
      255
    ]
  ],
  [
    [
      50747,
      54278
    ],
    [
      -229,
      -69
    ]
  ],
  [
    [
      50518,
      54209
    ],
    [
      -69,
      407
    ],
    [
      13,
      1357
    ],
    [
      -56,
      122
    ],
    [
      -11,
      290
    ],
    [
      -96,
      207
    ],
    [
      -85,
      174
    ],
    [
      35,
      311
    ]
  ],
  [
    [
      50249,
      57077
    ],
    [
      96,
      67
    ],
    [
      56,
      258
    ],
    [
      136,
      56
    ],
    [
      61,
      176
    ]
  ],
  [
    [
      50598,
      57634
    ],
    [
      93,
      173
    ],
    [
      100,
      2
    ],
    [
      212,
      -340
    ]
  ],
  [
    [
      51003,
      57469
    ],
    [
      -11,
      -197
    ],
    [
      62,
      -350
    ],
    [
      -54,
      -238
    ],
    [
      29,
      -159
    ],
    [
      -135,
      -366
    ],
    [
      -86,
      -181
    ],
    [
      -52,
      -372
    ],
    [
      7,
      -376
    ],
    [
      -16,
      -952
    ]
  ],
  [
    [
      54026,
      58177
    ],
    [
      -78,
      -34
    ],
    [
      -9,
      -188
    ]
  ],
  [
    [
      53939,
      57955
    ],
    [
      -52,
      -13
    ],
    [
      -188,
      647
    ],
    [
      -65,
      24
    ],
    [
      -217,
      -331
    ],
    [
      -215,
      173
    ],
    [
      -150,
      34
    ],
    [
      -80,
      -83
    ],
    [
      -163,
      18
    ],
    [
      -164,
      -252
    ],
    [
      -141,
      -14
    ],
    [
      -337,
      305
    ],
    [
      -131,
      -145
    ],
    [
      -142,
      10
    ],
    [
      -104,
      223
    ],
    [
      -279,
      221
    ],
    [
      -298,
      -70
    ],
    [
      -72,
      -128
    ],
    [
      -39,
      -340
    ],
    [
      -80,
      -238
    ],
    [
      -19,
      -527
    ]
  ],
  [
    [
      50598,
      57634
    ],
    [
      6,
      405
    ],
    [
      -320,
      134
    ],
    [
      -9,
      286
    ],
    [
      -156,
      386
    ],
    [
      -37,
      269
    ],
    [
      22,
      286
    ]
  ],
  [
    [
      51185,
      61897
    ],
    [
      392,
      263
    ],
    [
      804,
      1161
    ],
    [
      952,
      1126
    ]
  ],
  [
    [
      53333,
      64447
    ],
    [
      439,
      -255
    ],
    [
      156,
      -324
    ],
    [
      197,
      220
    ]
  ],
  [
    [
      53939,
      57955
    ],
    [
      110,
      -235
    ],
    [
      -31,
      -107
    ],
    [
      -14,
      -196
    ],
    [
      -234,
      -457
    ],
    [
      -74,
      -377
    ],
    [
      -39,
      -307
    ],
    [
      -59,
      -132
    ],
    [
      -56,
      -414
    ],
    [
      -148,
      -243
    ],
    [
      -43,
      -299
    ],
    [
      -63,
      -238
    ],
    [
      -26,
      -246
    ],
    [
      -191,
      -199
    ],
    [
      -156,
      243
    ],
    [
      -105,
      -10
    ],
    [
      -165,
      -345
    ],
    [
      -81,
      -6
    ],
    [
      -132,
      -570
    ],
    [
      -71,
      -418
    ]
  ],
  [
    [
      52361,
      53399
    ],
    [
      -289,
      -213
    ],
    [
      -105,
      31
    ],
    [
      -107,
      -132
    ],
    [
      -222,
      13
    ],
    [
      -149,
      370
    ],
    [
      -91,
      427
    ],
    [
      -197,
      389
    ],
    [
      -209,
      -7
    ],
    [
      -245,
      1
    ]
  ],
  [
    [
      54244,
      54965
    ],
    [
      -140,
      -599
    ],
    [
      -67,
      -107
    ],
    [
      -21,
      -458
    ],
    [
      28,
      -249
    ],
    [
      -23,
      -176
    ],
    [
      132,
      -309
    ],
    [
      23,
      -212
    ],
    [
      103,
      -305
    ],
    [
      127,
      -190
    ],
    [
      12,
      -269
    ],
    [
      29,
      -172
    ]
  ],
  [
    [
      54447,
      51919
    ],
    [
      -20,
      -319
    ],
    [
      -220,
      140
    ],
    [
      -225,
      156
    ],
    [
      -350,
      23
    ]
  ],
  [
    [
      53632,
      51919
    ],
    [
      -35,
      32
    ],
    [
      -164,
      -76
    ],
    [
      -169,
      79
    ],
    [
      -132,
      -38
    ]
  ],
  [
    [
      53132,
      51916
    ],
    [
      -452,
      13
    ]
  ],
  [
    [
      52680,
      51929
    ],
    [
      40,
      466
    ],
    [
      -108,
      391
    ],
    [
      -127,
      100
    ],
    [
      -56,
      265
    ],
    [
      -72,
      85
    ],
    [
      4,
      163
    ]
  ],
  [
    [
      50518,
      54209
    ],
    [
      -224,
      -126
    ]
  ],
  [
    [
      50294,
      54083
    ],
    [
      -62,
      207
    ],
    [
      -74,
      375
    ],
    [
      -22,
      294
    ],
    [
      61,
      532
    ],
    [
      -69,
      215
    ],
    [
      -27,
      466
    ],
    [
      1,
      429
    ],
    [
      -116,
      305
    ],
    [
      20,
      184
    ]
  ],
  [
    [
      50006,
      57090
    ],
    [
      243,
      -13
    ]
  ],
  [
    [
      50294,
      54083
    ],
    [
      -436,
      -346
    ],
    [
      -154,
      -203
    ],
    [
      -250,
      -171
    ],
    [
      -248,
      168
    ]
  ],
  [
    [
      49206,
      53531
    ],
    [
      13,
      233
    ],
    [
      -121,
      509
    ],
    [
      73,
      667
    ],
    [
      117,
      496
    ],
    [
      -74,
      841
    ]
  ],
  [
    [
      49214,
      56277
    ],
    [
      -38,
      444
    ],
    [
      7,
      336
    ],
    [
      482,
      27
    ],
    [
      123,
      -43
    ],
    [
      90,
      96
    ],
    [
      128,
      -47
    ]
  ],
  [
    [
      48498,
      56707
    ],
    [
      125,
      -129
    ],
    [
      49,
      -195
    ],
    [
      125,
      -125
    ],
    [
      97,
      149
    ],
    [
      130,
      22
    ],
    [
      190,
      -152
    ]
  ],
  [
    [
      49206,
      53531
    ],
    [
      -126,
      -7
    ],
    [
      -194,
      116
    ],
    [
      -178,
      -7
    ],
    [
      -329,
      -103
    ],
    [
      -193,
      -170
    ],
    [
      -275,
      -217
    ],
    [
      -54,
      15
    ]
  ],
  [
    [
      47857,
      53158
    ],
    [
      22,
      487
    ],
    [
      26,
      74
    ],
    [
      -8,
      233
    ],
    [
      -118,
      247
    ],
    [
      -88,
      40
    ],
    [
      -81,
      162
    ],
    [
      60,
      262
    ],
    [
      -28,
      286
    ],
    [
      13,
      172
    ]
  ],
  [
    [
      47655,
      55121
    ],
    [
      44,
      0
    ],
    [
      17,
      258
    ],
    [
      -22,
      114
    ],
    [
      27,
      82
    ],
    [
      103,
      71
    ],
    [
      -69,
      473
    ],
    [
      -64,
      245
    ],
    [
      23,
      200
    ],
    [
      55,
      46
    ]
  ],
  [
    [
      47655,
      55121
    ],
    [
      -78,
      15
    ],
    [
      -57,
      -238
    ],
    [
      -78,
      3
    ],
    [
      -55,
      126
    ],
    [
      19,
      237
    ],
    [
      -116,
      362
    ],
    [
      -73,
      -67
    ],
    [
      -59,
      -13
    ]
  ],
  [
    [
      47158,
      55546
    ],
    [
      -77,
      -34
    ],
    [
      3,
      217
    ],
    [
      -44,
      155
    ],
    [
      9,
      171
    ],
    [
      -60,
      249
    ],
    [
      -78,
      211
    ],
    [
      -222,
      1
    ],
    [
      -65,
      -112
    ],
    [
      -76,
      -13
    ],
    [
      -48,
      -128
    ],
    [
      -32,
      -163
    ],
    [
      -148,
      -260
    ]
  ],
  [
    [
      46320,
      55840
    ],
    [
      -122,
      349
    ],
    [
      -108,
      232
    ],
    [
      -71,
      76
    ],
    [
      -69,
      118
    ],
    [
      -32,
      261
    ],
    [
      -41,
      130
    ],
    [
      -80,
      97
    ]
  ],
  [
    [
      45797,
      57103
    ],
    [
      123,
      288
    ],
    [
      84,
      -11
    ],
    [
      73,
      99
    ],
    [
      61,
      1
    ],
    [
      44,
      78
    ],
    [
      -24,
      196
    ],
    [
      31,
      62
    ],
    [
      5,
      200
    ]
  ],
  [
    [
      45797,
      57103
    ],
    [
      -149,
      247
    ],
    [
      -117,
      39
    ],
    [
      -63,
      166
    ],
    [
      1,
      90
    ],
    [
      -84,
      125
    ],
    [
      -18,
      127
    ]
  ],
  [
    [
      47857,
      53158
    ],
    [
      -73,
      -5
    ],
    [
      -286,
      282
    ],
    [
      -252,
      449
    ],
    [
      -237,
      324
    ],
    [
      -187,
      381
    ]
  ],
  [
    [
      46822,
      54589
    ],
    [
      66,
      189
    ],
    [
      15,
      172
    ],
    [
      126,
      320
    ],
    [
      129,
      276
    ]
  ],
  [
    [
      46822,
      54589
    ],
    [
      -75,
      44
    ],
    [
      -200,
      238
    ],
    [
      -144,
      316
    ],
    [
      -49,
      216
    ],
    [
      -34,
      437
    ]
  ],
  [
    [
      55125,
      52650
    ],
    [
      -178,
      33
    ],
    [
      -188,
      99
    ],
    [
      -166,
      -313
    ],
    [
      -146,
      -550
    ]
  ],
  [
    [
      56824,
      55442
    ],
    [
      152,
      -239
    ],
    [
      2,
      -192
    ],
    [
      187,
      -308
    ],
    [
      116,
      -255
    ],
    [
      70,
      -355
    ],
    [
      208,
      -234
    ],
    [
      44,
      -187
    ]
  ],
  [
    [
      53609,
      47755
    ],
    [
      -104,
      203
    ],
    [
      -84,
      -100
    ],
    [
      -112,
      -255
    ]
  ],
  [
    [
      53309,
      47603
    ],
    [
      -228,
      626
    ]
  ],
  [
    [
      53081,
      48229
    ],
    [
      212,
      326
    ],
    [
      -105,
      391
    ],
    [
      95,
      148
    ],
    [
      187,
      73
    ],
    [
      23,
      261
    ],
    [
      148,
      -283
    ],
    [
      245,
      -25
    ],
    [
      85,
      279
    ],
    [
      36,
      393
    ],
    [
      -31,
      461
    ],
    [
      -131,
      350
    ],
    [
      120,
      684
    ],
    [
      -69,
      117
    ],
    [
      -207,
      -48
    ],
    [
      -78,
      305
    ],
    [
      21,
      258
    ]
  ],
  [
    [
      53081,
      48229
    ],
    [
      -285,
      596
    ],
    [
      -184,
      488
    ],
    [
      -169,
      610
    ],
    [
      9,
      196
    ],
    [
      61,
      189
    ],
    [
      67,
      430
    ],
    [
      56,
      438
    ]
  ],
  [
    [
      52636,
      51176
    ],
    [
      94,
      35
    ],
    [
      404,
      -6
    ],
    [
      -2,
      711
    ]
  ],
  [
    [
      52636,
      51176
    ],
    [
      -52,
      90
    ],
    [
      96,
      663
    ]
  ],
  [
    [
      59099,
      45126
    ],
    [
      131,
      -264
    ],
    [
      71,
      -501
    ],
    [
      -47,
      -160
    ],
    [
      -56,
      -479
    ],
    [
      53,
      -490
    ],
    [
      -87,
      -205
    ],
    [
      -85,
      -549
    ],
    [
      147,
      -153
    ]
  ],
  [
    [
      59226,
      42325
    ],
    [
      -843,
      -487
    ],
    [
      26,
      -421
    ]
  ],
  [
    [
      56448,
      40227
    ],
    [
      -181,
      369
    ],
    [
      -188,
      483
    ],
    [
      13,
      1880
    ],
    [
      579,
      -7
    ],
    [
      -24,
      203
    ],
    [
      41,
      222
    ],
    [
      -49,
      277
    ],
    [
      32,
      286
    ],
    [
      -29,
      184
    ]
  ],
  [
    [
      59599,
      43773
    ],
    [
      -77,
      -449
    ],
    [
      77,
      -768
    ],
    [
      97,
      9
    ],
    [
      100,
      -191
    ],
    [
      116,
      -427
    ],
    [
      24,
      -760
    ],
    [
      -120,
      -124
    ],
    [
      -85,
      -410
    ],
    [
      -181,
      365
    ],
    [
      -21,
      417
    ],
    [
      59,
      274
    ],
    [
      -16,
      237
    ],
    [
      -110,
      149
    ],
    [
      -77,
      -54
    ],
    [
      -159,
      284
    ]
  ],
  [
    [
      61198,
      44484
    ],
    [
      45,
      -265
    ],
    [
      -11,
      -588
    ],
    [
      34,
      -519
    ],
    [
      11,
      -923
    ],
    [
      49,
      -290
    ],
    [
      -83,
      -422
    ],
    [
      -108,
      -410
    ],
    [
      -177,
      -366
    ],
    [
      -254,
      -225
    ],
    [
      -313,
      -287
    ],
    [
      -313,
      -634
    ],
    [
      -107,
      -108
    ],
    [
      -194,
      -420
    ],
    [
      -115,
      -136
    ],
    [
      -23,
      -421
    ],
    [
      132,
      -448
    ],
    [
      54,
      -346
    ],
    [
      4,
      -177
    ],
    [
      49,
      29
    ],
    [
      -8,
      -579
    ],
    [
      -45,
      -275
    ],
    [
      65,
      -101
    ],
    [
      -41,
      -245
    ],
    [
      -116,
      -211
    ],
    [
      -229,
      -199
    ],
    [
      -334,
      -320
    ],
    [
      -122,
      -219
    ],
    [
      24,
      -248
    ],
    [
      71,
      -40
    ],
    [
      -24,
      -311
    ]
  ],
  [
    [
      58908,
      34785
    ],
    [
      -24,
      261
    ],
    [
      -41,
      265
    ]
  ],
  [
    [
      53383,
      47159
    ],
    [
      -74,
      444
    ]
  ],
  [
    [
      53259,
      40357
    ],
    [
      -26,
      372
    ],
    [
      38,
      519
    ],
    [
      96,
      541
    ],
    [
      15,
      254
    ],
    [
      90,
      532
    ],
    [
      66,
      243
    ],
    [
      159,
      386
    ],
    [
      90,
      263
    ],
    [
      29,
      438
    ],
    [
      -15,
      335
    ],
    [
      -83,
      211
    ],
    [
      -74,
      358
    ],
    [
      -68,
      355
    ],
    [
      15,
      122
    ],
    [
      85,
      235
    ],
    [
      -84,
      570
    ],
    [
      -57,
      396
    ],
    [
      -139,
      374
    ],
    [
      26,
      115
    ]
  ],
  [
    [
      58062,
      48902
    ],
    [
      169,
      -46
    ],
    [
      85,
      336
    ],
    [
      147,
      -38
    ]
  ],
  [
    [
      59922,
      69905
    ],
    [
      -49,
      -186
    ]
  ],
  [
    [
      59873,
      69719
    ],
    [
      -100,
      82
    ],
    [
      -58,
      -394
    ],
    [
      69,
      -66
    ],
    [
      -71,
      -81
    ],
    [
      -12,
      -156
    ],
    [
      131,
      80
    ]
  ],
  [
    [
      59832,
      69184
    ],
    [
      7,
      -230
    ],
    [
      -139,
      -944
    ]
  ],
  [
    [
      59700,
      68010
    ],
    [
      -27,
      153
    ],
    [
      -155,
      862
    ]
  ],
  [
    [
      59518,
      69025
    ],
    [
      80,
      194
    ],
    [
      -19,
      34
    ],
    [
      74,
      276
    ],
    [
      56,
      446
    ],
    [
      40,
      149
    ],
    [
      8,
      6
    ]
  ],
  [
    [
      59757,
      70130
    ],
    [
      93,
      -1
    ],
    [
      25,
      104
    ],
    [
      75,
      8
    ]
  ],
  [
    [
      59950,
      70241
    ],
    [
      4,
      -242
    ],
    [
      -38,
      -90
    ],
    [
      6,
      -4
    ]
  ],
  [
    [
      59757,
      70130
    ],
    [
      99,
      482
    ],
    [
      138,
      416
    ],
    [
      5,
      21
    ]
  ],
  [
    [
      59999,
      71049
    ],
    [
      125,
      -31
    ],
    [
      45,
      -231
    ],
    [
      -151,
      -223
    ],
    [
      -68,
      -323
    ]
  ],
  [
    [
      63761,
      43212
    ],
    [
      74,
      -251
    ],
    [
      69,
      -390
    ],
    [
      45,
      -711
    ],
    [
      72,
      -276
    ],
    [
      -28,
      -284
    ],
    [
      -49,
      -174
    ],
    [
      -94,
      347
    ],
    [
      -53,
      -175
    ],
    [
      53,
      -438
    ],
    [
      -24,
      -250
    ],
    [
      -77,
      -137
    ],
    [
      -18,
      -500
    ],
    [
      -109,
      -689
    ],
    [
      -137,
      -814
    ],
    [
      -172,
      -1120
    ],
    [
      -106,
      -821
    ],
    [
      -125,
      -685
    ],
    [
      -226,
      -140
    ],
    [
      -243,
      -250
    ],
    [
      -160,
      151
    ],
    [
      -220,
      211
    ],
    [
      -77,
      312
    ],
    [
      -18,
      524
    ],
    [
      -98,
      471
    ],
    [
      -26,
      425
    ],
    [
      50,
      426
    ],
    [
      128,
      102
    ],
    [
      1,
      197
    ],
    [
      133,
      447
    ],
    [
      25,
      377
    ],
    [
      -65,
      280
    ],
    [
      -52,
      372
    ],
    [
      -23,
      544
    ],
    [
      97,
      331
    ],
    [
      38,
      375
    ],
    [
      138,
      22
    ],
    [
      155,
      121
    ],
    [
      103,
      107
    ],
    [
      122,
      7
    ],
    [
      158,
      337
    ],
    [
      229,
      364
    ],
    [
      83,
      297
    ],
    [
      -38,
      253
    ],
    [
      118,
      -71
    ],
    [
      153,
      410
    ],
    [
      6,
      356
    ],
    [
      92,
      264
    ],
    [
      96,
      -254
    ]
  ],
  [
    [
      59873,
      69719
    ],
    [
      0,
      -362
    ],
    [
      -41,
      -173
    ]
  ],
  [
    [
      45321,
      58350
    ],
    [
      36,
      262
    ]
  ],
  [
    [
      52633,
      68486
    ],
    [
      -118,
      1061
    ],
    [
      -171,
      238
    ],
    [
      -3,
      143
    ],
    [
      -227,
      352
    ],
    [
      -24,
      445
    ],
    [
      171,
      330
    ],
    [
      65,
      487
    ],
    [
      -44,
      563
    ],
    [
      57,
      303
    ]
  ],
  [
    [
      52339,
      72408
    ],
    [
      302,
      239
    ],
    [
      195,
      -71
    ],
    [
      -9,
      -299
    ],
    [
      236,
      217
    ],
    [
      20,
      -113
    ],
    [
      -139,
      -290
    ],
    [
      -2,
      -273
    ],
    [
      96,
      -147
    ],
    [
      -36,
      -511
    ],
    [
      -183,
      -297
    ],
    [
      53,
      -322
    ],
    [
      143,
      -10
    ],
    [
      70,
      -281
    ],
    [
      106,
      -92
    ]
  ],
  [
    [
      53191,
      70158
    ],
    [
      -16,
      -454
    ],
    [
      -135,
      -170
    ],
    [
      -86,
      -189
    ],
    [
      -191,
      -228
    ],
    [
      30,
      -244
    ],
    [
      -24,
      -250
    ],
    [
      -136,
      -137
    ]
  ],
  [
    [
      47592,
      66920
    ],
    [
      -2,
      700
    ],
    [
      449,
      436
    ],
    [
      277,
      90
    ],
    [
      227,
      159
    ],
    [
      107,
      295
    ],
    [
      324,
      234
    ],
    [
      12,
      438
    ],
    [
      161,
      51
    ],
    [
      126,
      219
    ],
    [
      363,
      99
    ],
    [
      51,
      230
    ],
    [
      -73,
      125
    ],
    [
      -96,
      624
    ],
    [
      -17,
      359
    ],
    [
      -104,
      379
    ]
  ],
  [
    [
      49397,
      71358
    ],
    [
      267,
      323
    ],
    [
      300,
      102
    ],
    [
      175,
      244
    ],
    [
      268,
      180
    ],
    [
      471,
      105
    ],
    [
      459,
      48
    ],
    [
      140,
      -87
    ],
    [
      262,
      232
    ],
    [
      297,
      5
    ],
    [
      113,
      -137
    ],
    [
      190,
      35
    ]
  ],
  [
    [
      52633,
      68486
    ],
    [
      90,
      -522
    ],
    [
      15,
      -274
    ],
    [
      -49,
      -482
    ],
    [
      21,
      -270
    ],
    [
      -36,
      -323
    ],
    [
      24,
      -371
    ],
    [
      -110,
      -247
    ],
    [
      164,
      -431
    ],
    [
      11,
      -253
    ],
    [
      99,
      -330
    ],
    [
      130,
      109
    ],
    [
      219,
      -275
    ],
    [
      122,
      -370
    ]
  ],
  [
    [
      59922,
      69905
    ],
    [
      309,
      -234
    ],
    [
      544,
      630
    ]
  ],
  [
    [
      60775,
      70301
    ],
    [
      112,
      -720
    ]
  ],
  [
    [
      60887,
      69581
    ],
    [
      -53,
      -89
    ],
    [
      -556,
      -296
    ],
    [
      277,
      -591
    ],
    [
      -92,
      -101
    ],
    [
      -46,
      -197
    ],
    [
      -212,
      -82
    ],
    [
      -66,
      -213
    ],
    [
      -120,
      -182
    ],
    [
      -310,
      94
    ]
  ],
  [
    [
      59709,
      67924
    ],
    [
      -9,
      86
    ]
  ],
  [
    [
      64327,
      64904
    ],
    [
      49,
      29
    ],
    [
      11,
      -162
    ],
    [
      217,
      93
    ],
    [
      230,
      -15
    ],
    [
      168,
      -18
    ],
    [
      190,
      400
    ],
    [
      207,
      379
    ],
    [
      176,
      364
    ]
  ],
  [
    [
      65575,
      65974
    ],
    [
      52,
      -202
    ]
  ],
  [
    [
      65627,
      65772
    ],
    [
      38,
      -466
    ]
  ],
  [
    [
      65665,
      65306
    ],
    [
      -142,
      -3
    ],
    [
      -23,
      -384
    ],
    [
      50,
      -82
    ],
    [
      -126,
      -117
    ],
    [
      -1,
      -241
    ],
    [
      -81,
      -245
    ],
    [
      -7,
      -238
    ]
  ],
  [
    [
      65335,
      63996
    ],
    [
      -56,
      -125
    ],
    [
      -835,
      298
    ],
    [
      -106,
      599
    ],
    [
      -11,
      136
    ]
  ],
  [
    [
      64113,
      65205
    ],
    [
      -18,
      430
    ],
    [
      75,
      310
    ],
    [
      76,
      64
    ],
    [
      84,
      -185
    ],
    [
      5,
      -346
    ],
    [
      -61,
      -348
    ]
  ],
  [
    [
      64274,
      65130
    ],
    [
      -77,
      -42
    ],
    [
      -84,
      117
    ]
  ],
  [
    [
      63326,
      68290
    ],
    [
      58,
      -261
    ],
    [
      -25,
      -135
    ],
    [
      89,
      -445
    ]
  ],
  [
    [
      63448,
      67449
    ],
    [
      -196,
      -16
    ],
    [
      -69,
      282
    ],
    [
      -248,
      57
    ]
  ],
  [
    [
      62935,
      67772
    ],
    [
      204,
      567
    ],
    [
      187,
      -49
    ]
  ],
  [
    [
      60775,
      70301
    ],
    [
      615,
      614
    ],
    [
      105,
      715
    ],
    [
      -26,
      431
    ],
    [
      152,
      146
    ],
    [
      142,
      369
    ]
  ],
  [
    [
      61763,
      72576
    ],
    [
      119,
      92
    ],
    [
      324,
      -77
    ],
    [
      97,
      -150
    ],
    [
      133,
      100
    ]
  ],
  [
    [
      62436,
      72541
    ],
    [
      180,
      -705
    ],
    [
      182,
      -177
    ],
    [
      21,
      -345
    ],
    [
      -139,
      -204
    ],
    [
      -65,
      -461
    ],
    [
      193,
      -562
    ],
    [
      340,
      -324
    ],
    [
      143,
      -449
    ],
    [
      -46,
      -428
    ],
    [
      89,
      0
    ],
    [
      3,
      -314
    ],
    [
      153,
      -311
    ]
  ],
  [
    [
      63490,
      68261
    ],
    [
      -164,
      29
    ]
  ],
  [
    [
      62935,
      67772
    ],
    [
      -516,
      47
    ],
    [
      -784,
      1188
    ],
    [
      -413,
      414
    ],
    [
      -335,
      160
    ]
  ],
  [
    [
      65665,
      65306
    ],
    [
      125,
      -404
    ],
    [
      155,
      -214
    ],
    [
      203,
      -78
    ],
    [
      165,
      -107
    ],
    [
      125,
      -339
    ],
    [
      75,
      -196
    ],
    [
      100,
      -75
    ],
    [
      -1,
      -132
    ],
    [
      -101,
      -352
    ],
    [
      -44,
      -166
    ],
    [
      -117,
      -189
    ],
    [
      -104,
      -404
    ],
    [
      -126,
      31
    ],
    [
      -58,
      -141
    ],
    [
      -44,
      -300
    ],
    [
      34,
      -395
    ],
    [
      -26,
      -72
    ],
    [
      -128,
      2
    ],
    [
      -174,
      -221
    ],
    [
      -27,
      -288
    ],
    [
      -63,
      -125
    ],
    [
      -173,
      5
    ],
    [
      -109,
      -149
    ],
    [
      1,
      -238
    ],
    [
      -134,
      -165
    ],
    [
      -153,
      56
    ],
    [
      -186,
      -199
    ],
    [
      -128,
      -34
    ]
  ],
  [
    [
      64752,
      60417
    ],
    [
      -91,
      413
    ],
    [
      -217,
      975
    ]
  ],
  [
    [
      64444,
      61805
    ],
    [
      833,
      591
    ],
    [
      185,
      1182
    ],
    [
      -127,
      418
    ]
  ],
  [
    [
      65575,
      65974
    ],
    [
      80,
      201
    ],
    [
      35,
      -51
    ],
    [
      -26,
      -244
    ],
    [
      -37,
      -108
    ]
  ],
  [
    [
      96448,
      41190
    ],
    [
      175,
      -339
    ],
    [
      -92,
      -78
    ],
    [
      -93,
      259
    ],
    [
      10,
      158
    ]
  ],
  [
    [
      96330,
      41322
    ],
    [
      -39,
      163
    ],
    [
      -6,
      453
    ],
    [
      133,
      -182
    ],
    [
      45,
      -476
    ],
    [
      -75,
      74
    ],
    [
      -58,
      -32
    ]
  ],
  [
    [
      78495,
      57780
    ],
    [
      -66,
      713
    ],
    [
      178,
      492
    ],
    [
      359,
      112
    ],
    [
      261,
      -84
    ]
  ],
  [
    [
      79227,
      59013
    ],
    [
      229,
      -232
    ],
    [
      126,
      407
    ],
    [
      246,
      -217
    ]
  ],
  [
    [
      79828,
      58971
    ],
    [
      64,
      -394
    ],
    [
      -34,
      -708
    ],
    [
      -467,
      -455
    ],
    [
      122,
      -358
    ],
    [
      -292,
      -43
    ],
    [
      -240,
      -238
    ]
  ],
  [
    [
      78981,
      56775
    ],
    [
      -233,
      87
    ],
    [
      -112,
      307
    ],
    [
      -141,
      611
    ]
  ],
  [
    [
      78495,
      57780
    ],
    [
      -249,
      271
    ],
    [
      -238,
      -11
    ],
    [
      41,
      464
    ],
    [
      -245,
      -3
    ],
    [
      -22,
      -650
    ],
    [
      -150,
      -863
    ],
    [
      -90,
      -522
    ],
    [
      19,
      -428
    ],
    [
      181,
      -18
    ],
    [
      113,
      -539
    ],
    [
      50,
      -512
    ],
    [
      155,
      -338
    ],
    [
      168,
      -69
    ],
    [
      144,
      -306
    ]
  ],
  [
    [
      78372,
      54256
    ],
    [
      -91,
      -243
    ],
    [
      -183,
      -71
    ],
    [
      -22,
      304
    ],
    [
      -227,
      258
    ],
    [
      -48,
      -105
    ]
  ],
  [
    [
      77801,
      54399
    ],
    [
      -110,
      227
    ],
    [
      -47,
      292
    ],
    [
      -148,
      334
    ],
    [
      -135,
      280
    ],
    [
      -45,
      -347
    ],
    [
      -53,
      328
    ],
    [
      30,
      369
    ],
    [
      82,
      566
    ]
  ],
  [
    [
      77375,
      56448
    ],
    [
      135,
      607
    ],
    [
      152,
      551
    ],
    [
      -108,
      539
    ],
    [
      4,
      274
    ],
    [
      -32,
      330
    ],
    [
      -185,
      470
    ],
    [
      -66,
      296
    ],
    [
      96,
      109
    ],
    [
      101,
      514
    ],
    [
      -113,
      390
    ],
    [
      -177,
      431
    ],
    [
      -134,
      519
    ],
    [
      117,
      107
    ],
    [
      127,
      639
    ],
    [
      196,
      26
    ],
    [
      162,
      256
    ],
    [
      159,
      137
    ]
  ],
  [
    [
      77809,
      62643
    ],
    [
      120,
      -182
    ],
    [
      16,
      -355
    ],
    [
      188,
      -27
    ],
    [
      -68,
      -623
    ],
    [
      6,
      -530
    ],
    [
      293,
      353
    ],
    [
      83,
      -104
    ],
    [
      163,
      17
    ],
    [
      56,
      205
    ],
    [
      210,
      -40
    ],
    [
      211,
      -480
    ],
    [
      18,
      -583
    ],
    [
      224,
      -515
    ],
    [
      -12,
      -500
    ],
    [
      -90,
      -266
    ]
  ],
  [
    [
      77809,
      62643
    ],
    [
      59,
      218
    ],
    [
      237,
      384
    ]
  ],
  [
    [
      78105,
      63245
    ],
    [
      25,
      -139
    ],
    [
      148,
      -16
    ],
    [
      -42,
      676
    ],
    [
      144,
      86
    ]
  ],
  [
    [
      78380,
      63852
    ],
    [
      162,
      -466
    ],
    [
      125,
      -537
    ],
    [
      342,
      -5
    ],
    [
      108,
      -515
    ],
    [
      -178,
      -155
    ],
    [
      -80,
      -212
    ],
    [
      333,
      -353
    ],
    [
      231,
      -699
    ],
    [
      175,
      -520
    ],
    [
      210,
      -411
    ],
    [
      70,
      -418
    ],
    [
      -50,
      -590
    ]
  ],
  [
    [
      77375,
      56448
    ],
    [
      -27,
      439
    ],
    [
      86,
      452
    ],
    [
      -94,
      350
    ],
    [
      23,
      644
    ],
    [
      -113,
      306
    ],
    [
      -90,
      707
    ],
    [
      -50,
      746
    ],
    [
      -121,
      490
    ],
    [
      -183,
      -297
    ],
    [
      -315,
      -421
    ],
    [
      -156,
      53
    ],
    [
      -172,
      138
    ],
    [
      96,
      732
    ],
    [
      -58,
      554
    ],
    [
      -218,
      681
    ],
    [
      34,
      213
    ],
    [
      -163,
      76
    ],
    [
      -197,
      481
    ]
  ],
  [
    [
      75657,
      62792
    ],
    [
      -18,
      476
    ],
    [
      97,
      -90
    ],
    [
      6,
      424
    ]
  ],
  [
    [
      75742,
      63602
    ],
    [
      137,
      140
    ],
    [
      -30,
      251
    ],
    [
      63,
      201
    ],
    [
      11,
      612
    ],
    [
      217,
      -135
    ],
    [
      124,
      487
    ],
    [
      14,
      288
    ],
    [
      153,
      496
    ],
    [
      -8,
      338
    ],
    [
      359,
      408
    ],
    [
      199,
      -107
    ],
    [
      -23,
      364
    ],
    [
      97,
      108
    ],
    [
      -20,
      224
    ]
  ],
  [
    [
      77035,
      67277
    ],
    [
      162,
      44
    ],
    [
      93,
      -348
    ],
    [
      121,
      -141
    ],
    [
      8,
      -452
    ],
    [
      -11,
      -487
    ],
    [
      -263,
      -493
    ],
    [
      -33,
      -701
    ],
    [
      293,
      98
    ],
    [
      66,
      -544
    ],
    [
      176,
      -115
    ],
    [
      -81,
      -490
    ],
    [
      206,
      -222
    ],
    [
      121,
      -109
    ],
    [
      203,
      172
    ],
    [
      9,
      -244
    ]
  ],
  [
    [
      78380,
      63852
    ],
    [
      149,
      145
    ],
    [
      221,
      -3
    ],
    [
      271,
      68
    ],
    [
      236,
      315
    ],
    [
      134,
      -222
    ],
    [
      254,
      -108
    ],
    [
      -44,
      -340
    ],
    [
      132,
      -240
    ],
    [
      280,
      -154
    ]
  ],
  [
    [
      80013,
      63313
    ],
    [
      -371,
      -505
    ],
    [
      -231,
      -558
    ],
    [
      -61,
      -410
    ],
    [
      212,
      -623
    ],
    [
      260,
      -772
    ],
    [
      252,
      -365
    ],
    [
      169,
      -475
    ],
    [
      127,
      -1093
    ],
    [
      -37,
      -1039
    ],
    [
      -232,
      -389
    ],
    [
      -318,
      -381
    ],
    [
      -227,
      -492
    ],
    [
      -346,
      -550
    ],
    [
      -101,
      378
    ],
    [
      78,
      401
    ],
    [
      -206,
      335
    ]
  ],
  [
    [
      86327,
      75524
    ],
    [
      0,
      0
    ]
  ],
  [
    [
      86327,
      75524
    ],
    [
      -106,
      36
    ],
    [
      -120,
      -200
    ],
    [
      -83,
      -202
    ],
    [
      10,
      -424
    ],
    [
      -143,
      -130
    ],
    [
      -50,
      -105
    ],
    [
      -104,
      -174
    ],
    [
      -185,
      -97
    ],
    [
      -121,
      -159
    ],
    [
      -9,
      -256
    ],
    [
      -32,
      -65
    ],
    [
      111,
      -96
    ],
    [
      157,
      -259
    ]
  ],
  [
    [
      85652,
      73393
    ],
    [
      -40,
      -143
    ],
    [
      -118,
      -39
    ],
    [
      -197,
      -29
    ],
    [
      -108,
      -266
    ],
    [
      -124,
      21
    ],
    [
      -17,
      -54
    ]
  ],
  [
    [
      85048,
      72883
    ],
    [
      -135,
      112
    ],
    [
      -34,
      -111
    ],
    [
      -81,
      -49
    ],
    [
      -10,
      112
    ],
    [
      -72,
      54
    ],
    [
      -75,
      94
    ],
    [
      76,
      260
    ],
    [
      66,
      69
    ],
    [
      -25,
      108
    ],
    [
      71,
      319
    ],
    [
      -18,
      96
    ],
    [
      -163,
      65
    ],
    [
      -131,
      158
    ]
  ],
  [
    [
      84517,
      74170
    ],
    [
      227,
      379
    ],
    [
      306,
      318
    ],
    [
      191,
      419
    ],
    [
      131,
      -185
    ],
    [
      241,
      -22
    ],
    [
      -44,
      312
    ],
    [
      429,
      254
    ],
    [
      111,
      331
    ],
    [
      179,
      -348
    ]
  ],
  [
    [
      85652,
      73393
    ],
    [
      240,
      -697
    ],
    [
      68,
      -383
    ],
    [
      3,
      -681
    ],
    [
      -105,
      -325
    ],
    [
      -252,
      -113
    ],
    [
      -222,
      -245
    ],
    [
      -250,
      -51
    ],
    [
      -31,
      322
    ],
    [
      51,
      443
    ],
    [
      -122,
      615
    ],
    [
      206,
      99
    ],
    [
      -190,
      506
    ]
  ],
  [
    [
      82410,
      80055
    ],
    [
      -135,
      -446
    ],
    [
      -197,
      -590
    ],
    [
      72,
      -241
    ],
    [
      157,
      74
    ],
    [
      274,
      -92
    ],
    [
      214,
      219
    ],
    [
      223,
      -189
    ],
    [
      251,
      -413
    ],
    [
      -30,
      -210
    ],
    [
      -219,
      66
    ],
    [
      -404,
      -78
    ],
    [
      -195,
      -168
    ],
    [
      -204,
      -391
    ],
    [
      -423,
      -229
    ],
    [
      -277,
      -313
    ],
    [
      -286,
      120
    ],
    [
      -156,
      53
    ],
    [
      -146,
      -381
    ],
    [
      89,
      -227
    ],
    [
      45,
      -195
    ],
    [
      -194,
      -199
    ],
    [
      -200,
      -316
    ],
    [
      -324,
      -208
    ],
    [
      -417,
      -22
    ],
    [
      -448,
      -205
    ],
    [
      -324,
      -318
    ],
    [
      -123,
      184
    ],
    [
      -336,
      -1
    ],
    [
      -411,
      359
    ],
    [
      -274,
      88
    ],
    [
      -369,
      -82
    ],
    [
      -574,
      133
    ],
    [
      -306,
      -14
    ],
    [
      -163,
      351
    ],
    [
      -127,
      544
    ],
    [
      -171,
      66
    ],
    [
      -336,
      368
    ],
    [
      -374,
      83
    ],
    [
      -330,
      101
    ],
    [
      -100,
      256
    ],
    [
      107,
      690
    ],
    [
      -192,
      476
    ],
    [
      -396,
      222
    ],
    [
      -233,
      313
    ],
    [
      -73,
      413
    ]
  ],
  [
    [
      75742,
      63602
    ],
    [
      -147,
      937
    ],
    [
      -76,
      -2
    ],
    [
      -46,
      -377
    ],
    [
      -152,
      306
    ],
    [
      86,
      336
    ],
    [
      124,
      34
    ],
    [
      128,
      500
    ],
    [
      -160,
      101
    ],
    [
      -257,
      -8
    ],
    [
      -265,
      81
    ],
    [
      -24,
      410
    ],
    [
      -133,
      30
    ],
    [
      -220,
      255
    ],
    [
      -98,
      -401
    ],
    [
      200,
      -313
    ],
    [
      -173,
      -220
    ],
    [
      -62,
      -215
    ],
    [
      171,
      -159
    ],
    [
      -47,
      -356
    ],
    [
      96,
      -444
    ],
    [
      43,
      -486
    ]
  ],
  [
    [
      74730,
      63611
    ],
    [
      -39,
      -216
    ],
    [
      -189,
      7
    ],
    [
      -343,
      -122
    ],
    [
      16,
      -445
    ],
    [
      -148,
      -349
    ],
    [
      -400,
      -398
    ],
    [
      -311,
      -695
    ],
    [
      -209,
      -373
    ],
    [
      -276,
      -387
    ],
    [
      -1,
      -271
    ],
    [
      -138,
      -146
    ],
    [
      -251,
      -212
    ],
    [
      -129,
      -31
    ],
    [
      -84,
      -450
    ],
    [
      58,
      -769
    ],
    [
      15,
      -490
    ],
    [
      -118,
      -561
    ],
    [
      -1,
      -1004
    ],
    [
      -144,
      -29
    ],
    [
      -126,
      -450
    ],
    [
      84,
      -195
    ],
    [
      -253,
      -168
    ],
    [
      -93,
      -401
    ],
    [
      -112,
      -170
    ],
    [
      -263,
      552
    ],
    [
      -128,
      827
    ],
    [
      -107,
      596
    ],
    [
      -97,
      279
    ],
    [
      -148,
      568
    ],
    [
      -69,
      739
    ],
    [
      -48,
      369
    ],
    [
      -253,
      811
    ],
    [
      -115,
      1145
    ],
    [
      -83,
      756
    ],
    [
      1,
      716
    ],
    [
      -54,
      553
    ],
    [
      -404,
      -353
    ],
    [
      -196,
      70
    ],
    [
      -362,
      716
    ],
    [
      133,
      214
    ],
    [
      -82,
      232
    ],
    [
      -326,
      501
    ]
  ],
  [
    [
      68937,
      64577
    ],
    [
      185,
      395
    ],
    [
      612,
      -2
    ],
    [
      -56,
      507
    ],
    [
      -156,
      300
    ],
    [
      -31,
      455
    ],
    [
      -182,
      265
    ],
    [
      306,
      619
    ],
    [
      323,
      -45
    ],
    [
      290,
      620
    ],
    [
      174,
      599
    ],
    [
      270,
      593
    ],
    [
      -4,
      421
    ],
    [
      236,
      342
    ],
    [
      -224,
      292
    ],
    [
      -96,
      400
    ],
    [
      -99,
      517
    ],
    [
      137,
      255
    ],
    [
      421,
      -144
    ],
    [
      310,
      88
    ],
    [
      268,
      496
    ]
  ],
  [
    [
      71621,
      71550
    ],
    [
      298,
      -692
    ],
    [
      -28,
      -482
    ],
    [
      111,
      -303
    ],
    [
      -9,
      -301
    ],
    [
      -200,
      79
    ],
    [
      78,
      -651
    ],
    [
      273,
      -374
    ],
    [
      386,
      -413
    ]
  ],
  [
    [
      72530,
      68413
    ],
    [
      -176,
      -268
    ],
    [
      -108,
      -553
    ],
    [
      269,
      -224
    ],
    [
      262,
      -289
    ],
    [
      362,
      -332
    ],
    [
      381,
      -76
    ],
    [
      160,
      -301
    ],
    [
      215,
      -56
    ],
    [
      334,
      -138
    ],
    [
      231,
      10
    ],
    [
      32,
      234
    ],
    [
      -36,
      375
    ],
    [
      21,
      255
    ]
  ],
  [
    [
      74477,
      67050
    ],
    [
      170,
      124
    ],
    [
      23,
      -465
    ]
  ],
  [
    [
      74670,
      66709
    ],
    [
      6,
      -119
    ],
    [
      252,
      -224
    ],
    [
      175,
      92
    ],
    [
      234,
      -39
    ],
    [
      227,
      17
    ],
    [
      20,
      363
    ],
    [
      -113,
      189
    ]
  ],
  [
    [
      75471,
      66988
    ],
    [
      224,
      74
    ],
    [
      252,
      439
    ],
    [
      321,
      376
    ],
    [
      233,
      -145
    ],
    [
      198,
      249
    ],
    [
      130,
      -367
    ],
    [
      -94,
      -248
    ],
    [
      300,
      -89
    ]
  ],
  [
    [
      75657,
      62792
    ],
    [
      -79,
      308
    ],
    [
      -16,
      301
    ],
    [
      -53,
      285
    ],
    [
      -116,
      344
    ],
    [
      -256,
      23
    ],
    [
      25,
      -243
    ],
    [
      -87,
      -329
    ],
    [
      -118,
      120
    ],
    [
      -41,
      -108
    ],
    [
      -78,
      65
    ],
    [
      -108,
      53
    ]
  ],
  [
    [
      74670,
      66709
    ],
    [
      184,
      439
    ],
    [
      150,
      150
    ],
    [
      198,
      -137
    ],
    [
      147,
      -14
    ],
    [
      122,
      -159
    ]
  ],
  [
    [
      72530,
      68413
    ],
    [
      115,
      141
    ],
    [
      223,
      -182
    ],
    [
      280,
      -385
    ],
    [
      157,
      -84
    ],
    [
      93,
      -284
    ],
    [
      216,
      -117
    ],
    [
      225,
      -259
    ],
    [
      314,
      -136
    ],
    [
      324,
      -57
    ]
  ],
  [
    [
      68937,
      64577
    ],
    [
      -203,
      150
    ],
    [
      -83,
      424
    ],
    [
      -215,
      450
    ],
    [
      -512,
      -111
    ],
    [
      -451,
      -11
    ],
    [
      -391,
      -83
    ]
  ],
  [
    [
      67082,
      65396
    ],
    [
      105,
      687
    ],
    [
      400,
      305
    ],
    [
      -23,
      272
    ],
    [
      -133,
      96
    ],
    [
      -7,
      520
    ],
    [
      -266,
      260
    ],
    [
      -112,
      357
    ],
    [
      -137,
      310
    ]
  ],
  [
    [
      66909,
      68203
    ],
    [
      465,
      -301
    ],
    [
      278,
      88
    ],
    [
      166,
      -75
    ],
    [
      56,
      129
    ],
    [
      194,
      -52
    ],
    [
      361,
      246
    ],
    [
      10,
      503
    ],
    [
      154,
      334
    ],
    [
      207,
      -1
    ],
    [
      31,
      166
    ],
    [
      212,
      77
    ],
    [
      103,
      -55
    ],
    [
      108,
      166
    ],
    [
      -15,
      355
    ],
    [
      118,
      356
    ],
    [
      177,
      150
    ],
    [
      -110,
      390
    ],
    [
      265,
      -18
    ],
    [
      76,
      213
    ],
    [
      -12,
      227
    ],
    [
      139,
      248
    ],
    [
      -32,
      294
    ],
    [
      -66,
      250
    ],
    [
      163,
      258
    ],
    [
      298,
      124
    ],
    [
      319,
      68
    ],
    [
      141,
      109
    ],
    [
      162,
      67
    ]
  ],
  [
    [
      70877,
      72519
    ],
    [
      205,
      -276
    ],
    [
      82,
      -454
    ],
    [
      457,
      -239
    ]
  ],
  [
    [
      68841,
      72526
    ],
    [
      85,
      -72
    ],
    [
      201,
      189
    ],
    [
      93,
      -114
    ],
    [
      90,
      271
    ],
    [
      166,
      -12
    ],
    [
      43,
      86
    ],
    [
      29,
      239
    ],
    [
      120,
      205
    ],
    [
      150,
      -134
    ],
    [
      -30,
      -181
    ],
    [
      84,
      -28
    ],
    [
      -26,
      -496
    ],
    [
      110,
      -194
    ],
    [
      97,
      125
    ],
    [
      123,
      58
    ],
    [
      173,
      265
    ],
    [
      192,
      -44
    ],
    [
      286,
      -1
    ]
  ],
  [
    [
      70827,
      72688
    ],
    [
      50,
      -169
    ]
  ],
  [
    [
      66909,
      68203
    ],
    [
      252,
      536
    ],
    [
      -23,
      380
    ],
    [
      -210,
      100
    ],
    [
      -22,
      375
    ],
    [
      -91,
      472
    ],
    [
      119,
      323
    ],
    [
      -121,
      87
    ],
    [
      76,
      430
    ],
    [
      113,
      736
    ]
  ],
  [
    [
      67002,
      71642
    ],
    [
      284,
      -224
    ],
    [
      209,
      79
    ],
    [
      58,
      268
    ],
    [
      219,
      89
    ],
    [
      157,
      180
    ],
    [
      55,
      472
    ],
    [
      234,
      114
    ],
    [
      44,
      211
    ],
    [
      131,
      -158
    ],
    [
      84,
      -19
    ]
  ],
  [
    [
      69725,
      74357
    ],
    [
      -101,
      -182
    ],
    [
      -303,
      98
    ],
    [
      -26,
      -340
    ],
    [
      301,
      46
    ],
    [
      343,
      -192
    ],
    [
      526,
      89
    ]
  ],
  [
    [
      70465,
      73876
    ],
    [
      70,
      -546
    ],
    [
      91,
      59
    ],
    [
      169,
      -134
    ],
    [
      -10,
      -230
    ],
    [
      42,
      -337
    ]
  ],
  [
    [
      72294,
      75601
    ],
    [
      -39,
      -134
    ],
    [
      -438,
      -320
    ],
    [
      -99,
      -234
    ],
    [
      -356,
      -70
    ],
    [
      -105,
      -378
    ],
    [
      -294,
      80
    ],
    [
      -192,
      -116
    ],
    [
      -266,
      -279
    ],
    [
      39,
      -138
    ],
    [
      -79,
      -136
    ]
  ],
  [
    [
      67002,
      71642
    ],
    [
      -24,
      498
    ],
    [
      -207,
      21
    ],
    [
      -318,
      523
    ],
    [
      -221,
      65
    ],
    [
      -308,
      299
    ],
    [
      -197,
      55
    ],
    [
      -122,
      -110
    ],
    [
      -186,
      17
    ],
    [
      -197,
      -338
    ],
    [
      -244,
      -114
    ]
  ],
  [
    [
      64978,
      72558
    ],
    [
      -52,
      417
    ],
    [
      40,
      618
    ],
    [
      -216,
      200
    ],
    [
      71,
      405
    ],
    [
      -184,
      34
    ],
    [
      61,
      498
    ],
    [
      262,
      -145
    ],
    [
      244,
      189
    ],
    [
      -202,
      355
    ],
    [
      -80,
      338
    ],
    [
      -224,
      -151
    ],
    [
      -28,
      -433
    ],
    [
      -87,
      383
    ]
  ],
  [
    [
      62436,
      72541
    ],
    [
      -152,
      473
    ],
    [
      55,
      183
    ],
    [
      -87,
      678
    ],
    [
      190,
      168
    ]
  ],
  [
    [
      62442,
      74043
    ],
    [
      44,
      -223
    ],
    [
      141,
      -273
    ],
    [
      190,
      -78
    ]
  ],
  [
    [
      62817,
      73469
    ],
    [
      101,
      17
    ]
  ],
  [
    [
      62918,
      73486
    ],
    [
      327,
      436
    ],
    [
      104,
      44
    ],
    [
      82,
      -174
    ],
    [
      -95,
      -292
    ],
    [
      173,
      -309
    ],
    [
      69,
      29
    ]
  ],
  [
    [
      63578,
      73220
    ],
    [
      88,
      -436
    ],
    [
      263,
      -123
    ],
    [
      193,
      -296
    ],
    [
      395,
      -102
    ],
    [
      434,
      156
    ],
    [
      27,
      139
    ]
  ],
  [
    [
      67082,
      65396
    ],
    [
      -523,
      179
    ],
    [
      -303,
      136
    ],
    [
      -313,
      76
    ],
    [
      -118,
      725
    ],
    [
      -133,
      105
    ],
    [
      -214,
      -106
    ],
    [
      -280,
      -286
    ],
    [
      -339,
      196
    ],
    [
      -281,
      454
    ],
    [
      -267,
      168
    ],
    [
      -186,
      561
    ],
    [
      -205,
      788
    ],
    [
      -149,
      -96
    ],
    [
      -177,
      196
    ],
    [
      -104,
      -231
    ]
  ],
  [
    [
      59999,
      71049
    ],
    [
      -26,
      452
    ],
    [
      68,
      243
    ]
  ],
  [
    [
      60041,
      71744
    ],
    [
      74,
      129
    ],
    [
      75,
      130
    ],
    [
      15,
      329
    ],
    [
      91,
      -115
    ],
    [
      306,
      165
    ],
    [
      147,
      -112
    ],
    [
      229,
      2
    ],
    [
      320,
      222
    ],
    [
      149,
      -10
    ],
    [
      316,
      92
    ]
  ],
  [
    [
      62817,
      73469
    ],
    [
      -113,
      342
    ],
    [
      1,
      91
    ],
    [
      -123,
      -2
    ],
    [
      -82,
      159
    ],
    [
      -58,
      -16
    ]
  ],
  [
    [
      62442,
      74043
    ],
    [
      -109,
      172
    ],
    [
      -207,
      147
    ],
    [
      27,
      288
    ],
    [
      -47,
      208
    ]
  ],
  [
    [
      62106,
      74858
    ],
    [
      386,
      92
    ]
  ],
  [
    [
      62492,
      74950
    ],
    [
      57,
      -155
    ],
    [
      106,
      -103
    ],
    [
      -56,
      -148
    ],
    [
      148,
      -202
    ],
    [
      -78,
      -189
    ],
    [
      118,
      -160
    ],
    [
      124,
      -97
    ],
    [
      7,
      -410
    ]
  ],
  [
    [
      55734,
      91409
    ],
    [
      371,
      -289
    ],
    [
      433,
      -402
    ],
    [
      8,
      -910
    ],
    [
      93,
      -230
    ]
  ],
  [
    [
      56639,
      89578
    ],
    [
      -478,
      -167
    ],
    [
      -269,
      -413
    ],
    [
      43,
      -361
    ],
    [
      -441,
      -475
    ],
    [
      -537,
      -509
    ],
    [
      -202,
      -832
    ],
    [
      198,
      -416
    ],
    [
      265,
      -328
    ],
    [
      -255,
      -666
    ],
    [
      -289,
      -138
    ],
    [
      -106,
      -992
    ],
    [
      -157,
      -554
    ],
    [
      -337,
      57
    ],
    [
      -158,
      -468
    ],
    [
      -321,
      -27
    ],
    [
      -89,
      558
    ],
    [
      -232,
      671
    ],
    [
      -211,
      835
    ]
  ],
  [
    [
      58829,
      81362
    ],
    [
      -239,
      -35
    ],
    [
      -85,
      -129
    ],
    [
      -18,
      -298
    ],
    [
      -111,
      57
    ],
    [
      -250,
      -28
    ],
    [
      -73,
      138
    ],
    [
      -104,
      -103
    ],
    [
      -105,
      86
    ],
    [
      -218,
      12
    ],
    [
      -310,
      141
    ],
    [
      -281,
      47
    ],
    [
      -215,
      -14
    ],
    [
      -152,
      -160
    ],
    [
      -133,
      -23
    ]
  ],
  [
    [
      56535,
      81053
    ],
    [
      -6,
      263
    ],
    [
      -85,
      274
    ],
    [
      166,
      121
    ],
    [
      2,
      235
    ],
    [
      -77,
      225
    ],
    [
      -12,
      261
    ]
  ],
  [
    [
      56523,
      82432
    ],
    [
      268,
      -4
    ],
    [
      302,
      223
    ],
    [
      64,
      333
    ],
    [
      228,
      190
    ],
    [
      -26,
      264
    ]
  ],
  [
    [
      57359,
      83438
    ],
    [
      169,
      100
    ],
    [
      298,
      228
    ]
  ],
  [
    [
      60617,
      78409
    ],
    [
      -222,
      -48
    ],
    [
      -185,
      -191
    ],
    [
      -260,
      -31
    ],
    [
      -239,
      -220
    ],
    [
      14,
      -317
    ]
  ],
  [
    [
      59287,
      77741
    ],
    [
      -38,
      64
    ],
    [
      -432,
      149
    ],
    [
      -19,
      221
    ],
    [
      -257,
      -73
    ],
    [
      -103,
      -325
    ],
    [
      -215,
      -437
    ]
  ],
  [
    [
      58223,
      77340
    ],
    [
      -126,
      101
    ],
    [
      -131,
      -95
    ],
    [
      -124,
      109
    ]
  ],
  [
    [
      57842,
      77455
    ],
    [
      70,
      64
    ],
    [
      49,
      203
    ],
    [
      76,
      188
    ],
    [
      -20,
      106
    ],
    [
      58,
      47
    ],
    [
      27,
      -81
    ],
    [
      164,
      -18
    ],
    [
      74,
      44
    ],
    [
      -52,
      60
    ],
    [
      19,
      88
    ],
    [
      -97,
      150
    ],
    [
      -40,
      247
    ],
    [
      -101,
      97
    ],
    [
      20,
      200
    ],
    [
      -125,
      159
    ],
    [
      -115,
      22
    ],
    [
      -204,
      184
    ],
    [
      -185,
      -58
    ],
    [
      -66,
      -87
    ]
  ],
  [
    [
      57394,
      79070
    ],
    [
      -118,
      0
    ],
    [
      -69,
      -139
    ],
    [
      -205,
      -56
    ],
    [
      -95,
      -91
    ],
    [
      -129,
      144
    ],
    [
      -178,
      3
    ],
    [
      -172,
      65
    ],
    [
      -120,
      -127
    ]
  ],
  [
    [
      56308,
      78869
    ],
    [
      -19,
      159
    ],
    [
      -155,
      161
    ]
  ],
  [
    [
      56134,
      79189
    ],
    [
      55,
      238
    ],
    [
      77,
      154
    ]
  ],
  [
    [
      56266,
      79581
    ],
    [
      60,
      -35
    ],
    [
      -71,
      266
    ],
    [
      252,
      491
    ],
    [
      138,
      69
    ],
    [
      29,
      166
    ],
    [
      -139,
      515
    ]
  ],
  [
    [
      56266,
      79581
    ],
    [
      -264,
      227
    ],
    [
      -200,
      -84
    ],
    [
      -131,
      61
    ],
    [
      -165,
      -127
    ],
    [
      -140,
      210
    ],
    [
      -114,
      -81
    ],
    [
      -16,
      36
    ]
  ],
  [
    [
      55236,
      79823
    ],
    [
      -127,
      291
    ],
    [
      -207,
      36
    ],
    [
      -26,
      185
    ],
    [
      -191,
      66
    ],
    [
      -41,
      -153
    ],
    [
      -151,
      122
    ],
    [
      17,
      163
    ],
    [
      -207,
      51
    ],
    [
      -132,
      191
    ]
  ],
  [
    [
      54171,
      80775
    ],
    [
      -114,
      377
    ],
    [
      22,
      204
    ],
    [
      -69,
      316
    ],
    [
      -101,
      210
    ],
    [
      77,
      158
    ],
    [
      -64,
      300
    ]
  ],
  [
    [
      53922,
      82340
    ],
    [
      189,
      174
    ],
    [
      434,
      273
    ],
    [
      350,
      200
    ],
    [
      277,
      -100
    ],
    [
      21,
      -144
    ],
    [
      268,
      -7
    ]
  ],
  [
    [
      56314,
      82678
    ],
    [
      142,
      -64
    ],
    [
      67,
      -182
    ]
  ],
  [
    [
      54716,
      79012
    ],
    [
      -21,
      -241
    ],
    [
      -156,
      -2
    ],
    [
      53,
      -128
    ],
    [
      -92,
      -380
    ]
  ],
  [
    [
      54500,
      78261
    ],
    [
      -53,
      -100
    ],
    [
      -243,
      -14
    ],
    [
      -140,
      -134
    ],
    [
      -229,
      45
    ]
  ],
  [
    [
      53835,
      78058
    ],
    [
      -398,
      153
    ],
    [
      -62,
      205
    ],
    [
      -274,
      -102
    ],
    [
      -32,
      -113
    ],
    [
      -169,
      84
    ]
  ],
  [
    [
      52900,
      78285
    ],
    [
      -142,
      16
    ],
    [
      -125,
      108
    ],
    [
      42,
      145
    ],
    [
      -10,
      104
    ]
  ],
  [
    [
      52665,
      78658
    ],
    [
      83,
      33
    ],
    [
      141,
      -164
    ],
    [
      39,
      156
    ],
    [
      245,
      -25
    ],
    [
      199,
      106
    ],
    [
      133,
      -18
    ],
    [
      87,
      -121
    ],
    [
      26,
      100
    ],
    [
      -40,
      385
    ],
    [
      100,
      75
    ],
    [
      98,
      272
    ]
  ],
  [
    [
      53776,
      79457
    ],
    [
      206,
      -190
    ],
    [
      157,
      242
    ],
    [
      98,
      44
    ],
    [
      215,
      -180
    ],
    [
      131,
      30
    ],
    [
      128,
      -111
    ]
  ],
  [
    [
      54711,
      79292
    ],
    [
      -23,
      -75
    ],
    [
      28,
      -205
    ]
  ],
  [
    [
      56308,
      78869
    ],
    [
      -170,
      -123
    ],
    [
      -131,
      -401
    ],
    [
      -168,
      -401
    ],
    [
      -223,
      -111
    ]
  ],
  [
    [
      55616,
      77833
    ],
    [
      -173,
      26
    ],
    [
      -213,
      -155
    ]
  ],
  [
    [
      55230,
      77704
    ],
    [
      -104,
      -89
    ],
    [
      -229,
      114
    ],
    [
      -208,
      253
    ],
    [
      -88,
      73
    ]
  ],
  [
    [
      54601,
      78055
    ],
    [
      -54,
      200
    ],
    [
      -47,
      6
    ]
  ],
  [
    [
      54716,
      79012
    ],
    [
      141,
      -151
    ],
    [
      103,
      -65
    ],
    [
      233,
      73
    ],
    [
      22,
      118
    ],
    [
      111,
      18
    ],
    [
      135,
      92
    ],
    [
      30,
      -38
    ],
    [
      130,
      74
    ],
    [
      66,
      139
    ],
    [
      91,
      36
    ],
    [
      297,
      -180
    ],
    [
      59,
      61
    ]
  ],
  [
    [
      57842,
      77455
    ],
    [
      -50,
      270
    ],
    [
      30,
      252
    ],
    [
      -9,
      259
    ],
    [
      -160,
      352
    ],
    [
      -89,
      249
    ],
    [
      -86,
      175
    ],
    [
      -84,
      58
    ]
  ],
  [
    [
      58223,
      77340
    ],
    [
      6,
      -152
    ],
    [
      -135,
      -128
    ],
    [
      -84,
      56
    ],
    [
      -78,
      -713
    ]
  ],
  [
    [
      57932,
      76403
    ],
    [
      -163,
      62
    ],
    [
      -202,
      215
    ],
    [
      -327,
      -138
    ],
    [
      -138,
      -150
    ],
    [
      -408,
      31
    ],
    [
      -213,
      92
    ],
    [
      -108,
      -43
    ],
    [
      -80,
      243
    ]
  ],
  [
    [
      56293,
      76715
    ],
    [
      -51,
      103
    ],
    [
      65,
      99
    ],
    [
      -69,
      74
    ],
    [
      -87,
      -133
    ],
    [
      -162,
      172
    ],
    [
      -22,
      244
    ],
    [
      -169,
      139
    ],
    [
      -31,
      188
    ],
    [
      -151,
      232
    ]
  ],
  [
    [
      55907,
      83187
    ],
    [
      -59,
      497
    ]
  ],
  [
    [
      55848,
      83684
    ],
    [
      318,
      181
    ],
    [
      466,
      -38
    ],
    [
      273,
      59
    ],
    [
      39,
      -123
    ],
    [
      148,
      -38
    ],
    [
      267,
      -287
    ]
  ],
  [
    [
      55848,
      83684
    ],
    [
      10,
      445
    ],
    [
      136,
      371
    ],
    [
      262,
      202
    ],
    [
      221,
      -442
    ],
    [
      223,
      12
    ],
    [
      53,
      453
    ]
  ],
  [
    [
      56753,
      84725
    ],
    [
      237,
      105
    ],
    [
      121,
      -73
    ],
    [
      239,
      -219
    ],
    [
      229,
      -1
    ]
  ],
  [
    [
      56753,
      84725
    ],
    [
      32,
      349
    ],
    [
      -102,
      -75
    ],
    [
      -176,
      210
    ],
    [
      -24,
      340
    ],
    [
      351,
      164
    ],
    [
      350,
      86
    ],
    [
      301,
      -97
    ],
    [
      287,
      17
    ]
  ],
  [
    [
      54171,
      80775
    ],
    [
      -124,
      -62
    ],
    [
      -73,
      68
    ],
    [
      -70,
      -113
    ],
    [
      -200,
      -114
    ],
    [
      -103,
      -147
    ],
    [
      -202,
      -129
    ],
    [
      49,
      -176
    ],
    [
      30,
      -249
    ],
    [
      141,
      -142
    ],
    [
      157,
      -254
    ]
  ],
  [
    [
      52665,
      78658
    ],
    [
      -298,
      181
    ],
    [
      -57,
      -128
    ],
    [
      -236,
      4
    ]
  ],
  [
    [
      51718,
      79804
    ],
    [
      16,
      259
    ],
    [
      -56,
      133
    ]
  ],
  [
    [
      51678,
      80196
    ],
    [
      32,
      400
    ]
  ],
  [
    [
      51710,
      80596
    ],
    [
      -47,
      619
    ],
    [
      167,
      0
    ],
    [
      70,
      222
    ],
    [
      69,
      541
    ],
    [
      -51,
      200
    ]
  ],
  [
    [
      51918,
      82178
    ],
    [
      54,
      125
    ],
    [
      232,
      32
    ],
    [
      52,
      -130
    ],
    [
      188,
      291
    ],
    [
      -63,
      222
    ],
    [
      -13,
      335
    ]
  ],
  [
    [
      52368,
      83053
    ],
    [
      210,
      -78
    ],
    [
      178,
      90
    ]
  ],
  [
    [
      52756,
      83065
    ],
    [
      4,
      -228
    ],
    [
      281,
      -138
    ],
    [
      -3,
      -210
    ],
    [
      283,
      111
    ],
    [
      156,
      162
    ],
    [
      313,
      -233
    ],
    [
      132,
      -189
    ]
  ],
  [
    [
      57932,
      76403
    ],
    [
      -144,
      -245
    ],
    [
      -101,
      -422
    ],
    [
      89,
      -337
    ]
  ],
  [
    [
      57776,
      75399
    ],
    [
      -239,
      79
    ],
    [
      -283,
      -186
    ]
  ],
  [
    [
      57254,
      75292
    ],
    [
      -3,
      -294
    ],
    [
      -252,
      -56
    ],
    [
      -196,
      206
    ],
    [
      -222,
      -162
    ],
    [
      -206,
      17
    ]
  ],
  [
    [
      56375,
      75003
    ],
    [
      -20,
      391
    ],
    [
      -139,
      189
    ]
  ],
  [
    [
      56216,
      75583
    ],
    [
      46,
      84
    ],
    [
      -30,
      70
    ],
    [
      47,
      188
    ],
    [
      105,
      185
    ],
    [
      -135,
      255
    ],
    [
      -24,
      216
    ],
    [
      68,
      134
    ]
  ],
  [
    [
      57302,
      71436
    ],
    [
      -35,
      -175
    ],
    [
      -400,
      -50
    ],
    [
      3,
      98
    ],
    [
      -339,
      115
    ],
    [
      52,
      251
    ],
    [
      152,
      -199
    ],
    [
      216,
      34
    ],
    [
      207,
      -42
    ],
    [
      -7,
      -103
    ],
    [
      151,
      71
    ]
  ],
  [
    [
      57254,
      75292
    ],
    [
      135,
      -157
    ],
    [
      -86,
      -369
    ],
    [
      -66,
      -67
    ]
  ],
  [
    [
      57237,
      74699
    ],
    [
      -169,
      17
    ],
    [
      -145,
      56
    ],
    [
      -336,
      -154
    ],
    [
      192,
      -332
    ],
    [
      -141,
      -96
    ],
    [
      -154,
      -1
    ],
    [
      -147,
      305
    ],
    [
      -52,
      -130
    ],
    [
      62,
      -353
    ],
    [
      139,
      -277
    ],
    [
      -105,
      -129
    ],
    [
      155,
      -273
    ],
    [
      137,
      -171
    ],
    [
      4,
      -334
    ],
    [
      -257,
      157
    ],
    [
      82,
      -302
    ],
    [
      -176,
      -62
    ],
    [
      105,
      -521
    ],
    [
      -184,
      -8
    ],
    [
      -228,
      257
    ],
    [
      -104,
      473
    ],
    [
      -49,
      393
    ],
    [
      -108,
      272
    ],
    [
      -143,
      337
    ],
    [
      -18,
      168
    ]
  ],
  [
    [
      55597,
      73991
    ],
    [
      129,
      287
    ],
    [
      16,
      192
    ],
    [
      91,
      85
    ],
    [
      5,
      155
    ]
  ],
  [
    [
      55838,
      74710
    ],
    [
      182,
      53
    ],
    [
      106,
      129
    ],
    [
      150,
      -12
    ],
    [
      46,
      103
    ],
    [
      53,
      20
    ]
  ],
  [
    [
      60041,
      71744
    ],
    [
      -102,
      268
    ],
    [
      105,
      222
    ],
    [
      -169,
      -51
    ],
    [
      -233,
      136
    ],
    [
      -191,
      -340
    ],
    [
      -421,
      -66
    ],
    [
      -225,
      317
    ],
    [
      -300,
      20
    ],
    [
      -64,
      -245
    ],
    [
      -192,
      -70
    ],
    [
      -268,
      314
    ],
    [
      -303,
      -11
    ],
    [
      -165,
      588
    ],
    [
      -203,
      328
    ],
    [
      135,
      459
    ],
    [
      -176,
      283
    ],
    [
      308,
      565
    ],
    [
      428,
      23
    ],
    [
      117,
      449
    ],
    [
      529,
      -78
    ],
    [
      334,
      383
    ],
    [
      324,
      167
    ],
    [
      459,
      13
    ],
    [
      485,
      -417
    ],
    [
      399,
      -228
    ],
    [
      323,
      91
    ],
    [
      239,
      -53
    ],
    [
      328,
      309
    ]
  ],
  [
    [
      61542,
      75120
    ],
    [
      296,
      28
    ],
    [
      268,
      -290
    ]
  ],
  [
    [
      57776,
      75399
    ],
    [
      33,
      -228
    ],
    [
      243,
      -190
    ],
    [
      -51,
      -145
    ],
    [
      -330,
      -33
    ],
    [
      -118,
      -182
    ],
    [
      -232,
      -319
    ],
    [
      -87,
      276
    ],
    [
      3,
      121
    ]
  ],
  [
    [
      55597,
      73991
    ],
    [
      -48,
      41
    ],
    [
      -5,
      130
    ],
    [
      -154,
      199
    ],
    [
      -24,
      281
    ],
    [
      23,
      403
    ],
    [
      38,
      184
    ],
    [
      -47,
      93
    ]
  ],
  [
    [
      55380,
      75322
    ],
    [
      -18,
      188
    ],
    [
      120,
      291
    ],
    [
      18,
      -111
    ],
    [
      75,
      52
    ]
  ],
  [
    [
      55575,
      75742
    ],
    [
      59,
      -159
    ],
    [
      66,
      -60
    ],
    [
      19,
      -214
    ]
  ],
  [
    [
      55719,
      75309
    ],
    [
      -35,
      -201
    ],
    [
      39,
      -254
    ],
    [
      115,
      -144
    ]
  ],
  [
    [
      55230,
      77704
    ],
    [
      67,
      -229
    ],
    [
      89,
      -169
    ],
    [
      -107,
      -222
    ]
  ],
  [
    [
      55279,
      77084
    ],
    [
      -126,
      131
    ],
    [
      -192,
      -8
    ],
    [
      -239,
      98
    ],
    [
      -130,
      -13
    ],
    [
      -60,
      -123
    ],
    [
      -99,
      136
    ],
    [
      -59,
      -245
    ],
    [
      136,
      -277
    ],
    [
      61,
      -183
    ],
    [
      127,
      -221
    ],
    [
      106,
      -130
    ],
    [
      105,
      -247
    ],
    [
      246,
      -224
    ]
  ],
  [
    [
      55155,
      75778
    ],
    [
      -31,
      -100
    ]
  ],
  [
    [
      55124,
      75678
    ],
    [
      -261,
      218
    ],
    [
      -161,
      213
    ],
    [
      -254,
      176
    ],
    [
      -233,
      434
    ],
    [
      56,
      45
    ],
    [
      -127,
      248
    ],
    [
      -5,
      200
    ],
    [
      -179,
      93
    ],
    [
      -85,
      -255
    ],
    [
      -82,
      198
    ],
    [
      6,
      205
    ],
    [
      10,
      9
    ]
  ],
  [
    [
      53809,
      77462
    ],
    [
      194,
      -20
    ],
    [
      51,
      100
    ],
    [
      94,
      -97
    ],
    [
      109,
      -11
    ],
    [
      -1,
      165
    ],
    [
      97,
      60
    ],
    [
      27,
      239
    ],
    [
      221,
      157
    ]
  ],
  [
    [
      52900,
      78285
    ],
    [
      -22,
      -242
    ],
    [
      -122,
      -100
    ],
    [
      -206,
      75
    ],
    [
      -60,
      -239
    ],
    [
      -132,
      -19
    ],
    [
      -48,
      94
    ],
    [
      -156,
      -200
    ],
    [
      -134,
      -28
    ],
    [
      -120,
      126
    ]
  ],
  [
    [
      51576,
      79843
    ],
    [
      30,
      331
    ],
    [
      72,
      22
    ]
  ],
  [
    [
      50698,
      80799
    ],
    [
      222,
      117
    ]
  ],
  [
    [
      50920,
      80916
    ],
    [
      204,
      -47
    ],
    [
      257,
      123
    ],
    [
      176,
      -258
    ],
    [
      153,
      -138
    ]
  ],
  [
    [
      50920,
      80916
    ],
    [
      143,
      162
    ],
    [
      244,
      869
    ],
    [
      380,
      248
    ],
    [
      231,
      -17
    ]
  ],
  [
    [
      47490,
      75324
    ],
    [
      101,
      150
    ],
    [
      113,
      86
    ],
    [
      70,
      -289
    ],
    [
      164,
      0
    ],
    [
      47,
      75
    ],
    [
      162,
      -21
    ],
    [
      78,
      -296
    ],
    [
      -129,
      -160
    ],
    [
      -3,
      -461
    ],
    [
      -45,
      -86
    ],
    [
      -11,
      -280
    ],
    [
      -120,
      -48
    ],
    [
      111,
      -355
    ],
    [
      -77,
      -388
    ],
    [
      96,
      -175
    ],
    [
      -38,
      -161
    ],
    [
      -103,
      -222
    ],
    [
      23,
      -195
    ]
  ],
  [
    [
      47929,
      72498
    ],
    [
      -112,
      -153
    ],
    [
      -146,
      83
    ],
    [
      -143,
      -65
    ],
    [
      42,
      462
    ],
    [
      -26,
      363
    ],
    [
      -124,
      55
    ],
    [
      -67,
      224
    ],
    [
      22,
      386
    ],
    [
      111,
      215
    ],
    [
      20,
      239
    ],
    [
      58,
      355
    ],
    [
      -6,
      250
    ],
    [
      -56,
      212
    ],
    [
      -12,
      200
    ]
  ],
  [
    [
      47490,
      75324
    ],
    [
      14,
      420
    ],
    [
      -114,
      257
    ],
    [
      393,
      426
    ],
    [
      340,
      -106
    ],
    [
      373,
      3
    ],
    [
      296,
      -101
    ],
    [
      230,
      31
    ],
    [
      449,
      -19
    ]
  ],
  [
    [
      50829,
      75674
    ],
    [
      15,
      -344
    ],
    [
      -263,
      -393
    ],
    [
      -356,
      -125
    ],
    [
      -25,
      -199
    ],
    [
      -171,
      -327
    ],
    [
      -107,
      -481
    ],
    [
      108,
      -338
    ],
    [
      -160,
      -263
    ],
    [
      -60,
      -384
    ],
    [
      -210,
      -118
    ],
    [
      -197,
      -454
    ],
    [
      -352,
      -9
    ],
    [
      -265,
      11
    ],
    [
      -174,
      -209
    ],
    [
      -106,
      -223
    ],
    [
      -136,
      49
    ],
    [
      -103,
      199
    ],
    [
      -79,
      340
    ],
    [
      -259,
      92
    ]
  ],
  [
    [
      48278,
      82406
    ],
    [
      46,
      -422
    ],
    [
      -210,
      -528
    ],
    [
      -493,
      -349
    ],
    [
      -393,
      89
    ],
    [
      225,
      617
    ],
    [
      -145,
      601
    ],
    [
      378,
      463
    ],
    [
      210,
      276
    ]
  ],
  [
    [
      47896,
      83153
    ],
    [
      57,
      -317
    ],
    [
      -57,
      -317
    ],
    [
      172,
      9
    ],
    [
      210,
      -122
    ]
  ],
  [
    [
      96049,
      38125
    ],
    [
      228,
      -366
    ],
    [
      144,
      -272
    ],
    [
      -105,
      -142
    ],
    [
      -153,
      160
    ],
    [
      -199,
      266
    ],
    [
      -179,
      313
    ],
    [
      -184,
      416
    ],
    [
      -38,
      201
    ],
    [
      119,
      -9
    ],
    [
      156,
      -201
    ],
    [
      122,
      -200
    ],
    [
      89,
      -166
    ]
  ],
  [
    [
      95032,
      44386
    ],
    [
      78,
      -203
    ],
    [
      -194,
      4
    ],
    [
      -106,
      363
    ],
    [
      166,
      -142
    ],
    [
      56,
      -22
    ]
  ],
  [
    [
      94910,
      44908
    ],
    [
      -42,
      -109
    ],
    [
      -206,
      512
    ],
    [
      -57,
      353
    ],
    [
      94,
      0
    ],
    [
      100,
      -473
    ],
    [
      111,
      -283
    ]
  ],
  [
    [
      94680,
      44747
    ],
    [
      -108,
      -14
    ],
    [
      -170,
      60
    ],
    [
      -58,
      91
    ],
    [
      17,
      235
    ],
    [
      183,
      -93
    ],
    [
      91,
      -124
    ],
    [
      45,
      -155
    ]
  ],
  [
    [
      94344,
      45841
    ],
    [
      65,
      -187
    ],
    [
      12,
      -119
    ],
    [
      -218,
      251
    ],
    [
      -152,
      212
    ],
    [
      -104,
      197
    ],
    [
      41,
      60
    ],
    [
      128,
      -142
    ],
    [
      228,
      -272
    ]
  ],
  [
    [
      93649,
      46431
    ],
    [
      111,
      -193
    ],
    [
      -56,
      -33
    ],
    [
      -121,
      134
    ],
    [
      -114,
      243
    ],
    [
      14,
      99
    ],
    [
      166,
      -250
    ]
  ],
  [
    [
      99134,
      26908
    ],
    [
      -105,
      -319
    ],
    [
      -138,
      -404
    ],
    [
      -214,
      -236
    ],
    [
      -48,
      155
    ],
    [
      -116,
      85
    ],
    [
      160,
      486
    ],
    [
      -91,
      326
    ],
    [
      -299,
      236
    ],
    [
      8,
      214
    ],
    [
      201,
      206
    ],
    [
      47,
      455
    ],
    [
      -13,
      382
    ],
    [
      -113,
      396
    ],
    [
      8,
      104
    ],
    [
      -133,
      244
    ],
    [
      -218,
      523
    ],
    [
      -117,
      418
    ],
    [
      104,
      46
    ],
    [
      151,
      -328
    ],
    [
      216,
      -153
    ],
    [
      78,
      -526
    ],
    [
      202,
      -622
    ],
    [
      5,
      403
    ],
    [
      126,
      -161
    ],
    [
      41,
      -447
    ],
    [
      224,
      -192
    ],
    [
      188,
      -48
    ],
    [
      158,
      226
    ],
    [
      141,
      -69
    ],
    [
      -67,
      -524
    ],
    [
      -85,
      -345
    ],
    [
      -212,
      12
    ],
    [
      -74,
      -179
    ],
    [
      26,
      -254
    ],
    [
      -41,
      -110
    ]
  ],
  [
    [
      97129,
      24846
    ],
    [
      238,
      310
    ],
    [
      167,
      306
    ],
    [
      123,
      441
    ],
    [
      106,
      149
    ],
    [
      41,
      330
    ],
    [
      195,
      273
    ],
    [
      61,
      -251
    ],
    [
      63,
      -244
    ],
    [
      198,
      239
    ],
    [
      80,
      -249
    ],
    [
      0,
      -249
    ],
    [
      -103,
      -274
    ],
    [
      -182,
      -435
    ],
    [
      -142,
      -238
    ],
    [
      103,
      -284
    ],
    [
      -214,
      -7
    ],
    [
      -238,
      -223
    ],
    [
      -75,
      -387
    ],
    [
      -157,
      -597
    ],
    [
      -219,
      -264
    ],
    [
      -138,
      -169
    ],
    [
      -256,
      13
    ],
    [
      -180,
      194
    ],
    [
      -302,
      42
    ],
    [
      -46,
      217
    ],
    [
      149,
      438
    ],
    [
      349,
      583
    ],
    [
      179,
      111
    ],
    [
      200,
      225
    ]
  ],
  [
    [
      91024,
      26469
    ],
    [
      166,
      -39
    ],
    [
      20,
      -702
    ],
    [
      -95,
      -203
    ],
    [
      -29,
      -476
    ],
    [
      -97,
      162
    ],
    [
      -193,
      -412
    ],
    [
      -57,
      32
    ],
    [
      -171,
      19
    ],
    [
      -171,
      505
    ],
    [
      -38,
      390
    ],
    [
      -160,
      515
    ],
    [
      7,
      271
    ],
    [
      181,
      -52
    ],
    [
      269,
      -204
    ],
    [
      151,
      81
    ],
    [
      217,
      113
    ]
  ],
  [
    [
      85040,
      31546
    ],
    [
      -294,
      -303
    ],
    [
      -241,
      -137
    ],
    [
      -53,
      -309
    ],
    [
      -103,
      -240
    ],
    [
      -236,
      -15
    ],
    [
      -174,
      -52
    ],
    [
      -246,
      107
    ],
    [
      -199,
      -64
    ],
    [
      -191,
      -27
    ],
    [
      -165,
      -315
    ],
    [
      -81,
      26
    ],
    [
      -140,
      -167
    ],
    [
      -133,
      -187
    ],
    [
      -203,
      23
    ],
    [
      -186,
      0
    ],
    [
      -295,
      377
    ],
    [
      -149,
      113
    ],
    [
      6,
      338
    ],
    [
      138,
      81
    ],
    [
      47,
      134
    ],
    [
      -10,
      212
    ],
    [
      34,
      411
    ],
    [
      -31,
      350
    ],
    [
      -147,
      598
    ],
    [
      -45,
      337
    ],
    [
      12,
      336
    ],
    [
      -111,
      385
    ],
    [
      -7,
      174
    ],
    [
      -123,
      235
    ],
    [
      -35,
      463
    ],
    [
      -158,
      467
    ],
    [
      -39,
      252
    ],
    [
      122,
      -255
    ],
    [
      -93,
      548
    ],
    [
      137,
      -171
    ],
    [
      83,
      -229
    ],
    [
      -5,
      303
    ],
    [
      -138,
      465
    ],
    [
      -26,
      186
    ],
    [
      -65,
      177
    ],
    [
      31,
      341
    ],
    [
      56,
      146
    ],
    [
      38,
      295
    ],
    [
      -29,
      346
    ],
    [
      114,
      425
    ],
    [
      21,
      -450
    ],
    [
      118,
      406
    ],
    [
      225,
      198
    ],
    [
      136,
      252
    ],
    [
      212,
      217
    ],
    [
      126,
      46
    ],
    [
      77,
      -73
    ],
    [
      219,
      220
    ],
    [
      168,
      66
    ],
    [
      42,
      129
    ],
    [
      74,
      54
    ],
    [
      153,
      -14
    ],
    [
      292,
      173
    ],
    [
      151,
      262
    ],
    [
      71,
      316
    ],
    [
      163,
      300
    ],
    [
      13,
      236
    ],
    [
      7,
      321
    ],
    [
      194,
      502
    ],
    [
      117,
      -510
    ],
    [
      119,
      118
    ],
    [
      -99,
      279
    ],
    [
      87,
      287
    ],
    [
      122,
      -128
    ],
    [
      34,
      449
    ],
    [
      152,
      291
    ],
    [
      67,
      233
    ],
    [
      140,
      101
    ],
    [
      4,
      165
    ],
    [
      122,
      -69
    ],
    [
      5,
      148
    ],
    [
      122,
      85
    ],
    [
      134,
      80
    ],
    [
      205,
      -271
    ],
    [
      155,
      -350
    ],
    [
      173,
      -4
    ],
    [
      177,
      -56
    ],
    [
      -59,
      325
    ],
    [
      133,
      473
    ],
    [
      126,
      155
    ],
    [
      -44,
      147
    ],
    [
      121,
      338
    ],
    [
      168,
      208
    ],
    [
      142,
      -70
    ],
    [
      234,
      111
    ],
    [
      -5,
      302
    ],
    [
      -204,
      195
    ],
    [
      148,
      86
    ],
    [
      184,
      -147
    ],
    [
      148,
      -242
    ],
    [
      234,
      -151
    ],
    [
      79,
      60
    ],
    [
      172,
      -182
    ],
    [
      162,
      169
    ],
    [
      105,
      -51
    ],
    [
      65,
      113
    ],
    [
      127,
      -292
    ],
    [
      -74,
      -316
    ],
    [
      -105,
      -239
    ],
    [
      -96,
      -20
    ],
    [
      32,
      -236
    ],
    [
      -81,
      -295
    ],
    [
      -99,
      -291
    ],
    [
      20,
      -166
    ],
    [
      221,
      -327
    ],
    [
      214,
      -189
    ],
    [
      143,
      -204
    ],
    [
      201,
      -350
    ],
    [
      78,
      1
    ],
    [
      145,
      -151
    ],
    [
      43,
      -183
    ],
    [
      265,
      -200
    ],
    [
      183,
      202
    ],
    [
      55,
      317
    ],
    [
      56,
      262
    ],
    [
      34,
      324
    ],
    [
      85,
      470
    ],
    [
      -39,
      286
    ],
    [
      20,
      171
    ],
    [
      -32,
      339
    ],
    [
      37,
      445
    ],
    [
      53,
      120
    ],
    [
      -43,
      197
    ],
    [
      67,
      313
    ],
    [
      52,
      325
    ],
    [
      7,
      168
    ],
    [
      104,
      222
    ],
    [
      78,
      -289
    ],
    [
      19,
      -371
    ],
    [
      70,
      -71
    ],
    [
      11,
      -249
    ],
    [
      101,
      -300
    ],
    [
      21,
      -335
    ],
    [
      -10,
      -214
    ],
    [
      100,
      -464
    ],
    [
      179,
      223
    ],
    [
      92,
      -250
    ],
    [
      133,
      -231
    ],
    [
      -29,
      -262
    ],
    [
      60,
      -506
    ],
    [
      42,
      -295
    ],
    [
      70,
      -72
    ],
    [
      75,
      -505
    ],
    [
      -27,
      -307
    ],
    [
      90,
      -400
    ],
    [
      301,
      -309
    ],
    [
      197,
      -281
    ],
    [
      186,
      -257
    ],
    [
      -37,
      -143
    ],
    [
      159,
      -371
    ],
    [
      108,
      -639
    ],
    [
      111,
      130
    ],
    [
      113,
      -256
    ],
    [
      68,
      91
    ],
    [
      48,
      -626
    ],
    [
      197,
      -363
    ],
    [
      129,
      -226
    ],
    [
      217,
      -478
    ],
    [
      78,
      -475
    ],
    [
      7,
      -337
    ],
    [
      -19,
      -365
    ],
    [
      132,
      -502
    ],
    [
      -16,
      -523
    ],
    [
      -48,
      -274
    ],
    [
      -75,
      -527
    ],
    [
      6,
      -339
    ],
    [
      -55,
      -423
    ],
    [
      -123,
      -538
    ],
    [
      -205,
      -290
    ],
    [
      -102,
      -458
    ],
    [
      -93,
      -292
    ],
    [
      -82,
      -510
    ],
    [
      -107,
      -294
    ],
    [
      -70,
      -442
    ],
    [
      -36,
      -407
    ],
    [
      14,
      -187
    ],
    [
      -159,
      -205
    ],
    [
      -311,
      -22
    ],
    [
      -257,
      -242
    ],
    [
      -127,
      -229
    ],
    [
      -168,
      -254
    ],
    [
      -230,
      262
    ],
    [
      -170,
      104
    ],
    [
      43,
      308
    ],
    [
      -152,
      -112
    ],
    [
      -243,
      -428
    ],
    [
      -240,
      160
    ],
    [
      -158,
      94
    ],
    [
      -159,
      42
    ],
    [
      -269,
      171
    ],
    [
      -179,
      364
    ],
    [
      -52,
      449
    ],
    [
      -64,
      298
    ],
    [
      -137,
      240
    ],
    [
      -267,
      71
    ],
    [
      91,
      287
    ],
    [
      -67,
      438
    ],
    [
      -136,
      -408
    ],
    [
      -247,
      -109
    ],
    [
      146,
      327
    ],
    [
      42,
      341
    ],
    [
      107,
      289
    ],
    [
      -22,
      438
    ],
    [
      -226,
      -504
    ],
    [
      -174,
      -202
    ],
    [
      -106,
      -470
    ],
    [
      -217,
      243
    ],
    [
      9,
      313
    ],
    [
      -174,
      429
    ],
    [
      -147,
      221
    ],
    [
      52,
      137
    ],
    [
      -356,
      358
    ],
    [
      -195,
      17
    ],
    [
      -267,
      287
    ],
    [
      -498,
      -56
    ],
    [
      -359,
      -211
    ],
    [
      -317,
      -197
    ],
    [
      -265,
      39
    ]
  ],
  [
    [
      72718,
      55024
    ],
    [
      -42,
      -615
    ],
    [
      -116,
      -168
    ],
    [
      -242,
      -135
    ],
    [
      -132,
      470
    ],
    [
      -49,
      849
    ],
    [
      126,
      959
    ],
    [
      192,
      -328
    ],
    [
      129,
      -416
    ],
    [
      134,
      -616
    ]
  ],
  [
    [
      80409,
      61331
    ],
    [
      -228,
      183
    ],
    [
      -8,
      509
    ],
    [
      137,
      267
    ],
    [
      304,
      166
    ],
    [
      159,
      -14
    ],
    [
      62,
      -226
    ],
    [
      -122,
      -260
    ],
    [
      -64,
      -341
    ],
    [
      -240,
      -284
    ]
  ],
  [
    [
      84517,
      74170
    ],
    [
      -388,
      -171
    ],
    [
      -204,
      -277
    ],
    [
      -300,
      -161
    ],
    [
      148,
      274
    ],
    [
      -58,
      230
    ],
    [
      220,
      397
    ],
    [
      -147,
      310
    ],
    [
      -242,
      -209
    ],
    [
      -314,
      -411
    ],
    [
      -171,
      -381
    ],
    [
      -272,
      -29
    ],
    [
      -142,
      -275
    ],
    [
      147,
      -400
    ],
    [
      227,
      -97
    ],
    [
      9,
      -265
    ],
    [
      220,
      -173
    ],
    [
      311,
      422
    ],
    [
      247,
      -230
    ],
    [
      179,
      -15
    ],
    [
      45,
      -310
    ],
    [
      -393,
      -165
    ],
    [
      -130,
      -319
    ],
    [
      -270,
      -296
    ],
    [
      -142,
      -414
    ],
    [
      299,
      -325
    ],
    [
      109,
      -581
    ],
    [
      169,
      -541
    ],
    [
      189,
      -454
    ],
    [
      -5,
      -439
    ],
    [
      -174,
      -161
    ],
    [
      66,
      -315
    ],
    [
      164,
      -184
    ],
    [
      -43,
      -481
    ],
    [
      -71,
      -468
    ],
    [
      -155,
      -53
    ],
    [
      -203,
      -640
    ],
    [
      -225,
      -775
    ],
    [
      -258,
      -705
    ],
    [
      -382,
      -545
    ],
    [
      -386,
      -498
    ],
    [
      -313,
      -68
    ],
    [
      -170,
      -262
    ],
    [
      -96,
      192
    ],
    [
      -157,
      -294
    ],
    [
      -388,
      -296
    ],
    [
      -294,
      -90
    ],
    [
      -95,
      -624
    ],
    [
      -154,
      -35
    ],
    [
      -73,
      429
    ],
    [
      66,
      228
    ],
    [
      -373,
      189
    ],
    [
      -131,
      -96
    ]
  ],
  [
    [
      83826,
      64992
    ],
    [
      -167,
      -947
    ],
    [
      -119,
      -485
    ],
    [
      -146,
      499
    ],
    [
      -32,
      438
    ],
    [
      163,
      581
    ],
    [
      223,
      447
    ],
    [
      127,
      -176
    ],
    [
      -49,
      -357
    ]
  ],
  [
    [
      53835,
      78058
    ],
    [
      -31,
      -291
    ],
    [
      67,
      -251
    ]
  ],
  [
    [
      53871,
      77516
    ],
    [
      -221,
      86
    ],
    [
      -226,
      -210
    ],
    [
      15,
      -293
    ],
    [
      -34,
      -168
    ],
    [
      91,
      -301
    ],
    [
      261,
      -298
    ],
    [
      140,
      -488
    ],
    [
      309,
      -476
    ],
    [
      217,
      3
    ],
    [
      68,
      -130
    ],
    [
      -78,
      -118
    ],
    [
      249,
      -214
    ],
    [
      204,
      -178
    ],
    [
      238,
      -308
    ],
    [
      29,
      -111
    ],
    [
      -52,
      -211
    ],
    [
      -154,
      276
    ],
    [
      -242,
      97
    ],
    [
      -116,
      -382
    ],
    [
      200,
      -219
    ],
    [
      -33,
      -309
    ],
    [
      -116,
      -35
    ],
    [
      -148,
      -506
    ],
    [
      -116,
      -46
    ],
    [
      1,
      181
    ],
    [
      57,
      317
    ],
    [
      60,
      126
    ],
    [
      -108,
      342
    ],
    [
      -85,
      298
    ],
    [
      -115,
      74
    ],
    [
      -82,
      255
    ],
    [
      -179,
      107
    ],
    [
      -120,
      238
    ],
    [
      -206,
      38
    ],
    [
      -217,
      267
    ],
    [
      -254,
      384
    ],
    [
      -189,
      340
    ],
    [
      -86,
      585
    ],
    [
      -138,
      68
    ],
    [
      -226,
      195
    ],
    [
      -128,
      -80
    ],
    [
      -161,
      -274
    ],
    [
      -115,
      -43
    ]
  ],
  [
    [
      54100,
      73116
    ],
    [
      211,
      51
    ],
    [
      -100,
      -465
    ],
    [
      41,
      -183
    ],
    [
      -58,
      -303
    ],
    [
      -213,
      222
    ],
    [
      -141,
      64
    ],
    [
      -387,
      300
    ],
    [
      38,
      304
    ],
    [
      325,
      -54
    ],
    [
      284,
      64
    ]
  ],
  [
    [
      52419,
      74744
    ],
    [
      139,
      183
    ],
    [
      166,
      -419
    ],
    [
      -39,
      -782
    ],
    [
      -126,
      38
    ],
    [
      -113,
      -197
    ],
    [
      -105,
      156
    ],
    [
      -11,
      713
    ],
    [
      -64,
      338
    ],
    [
      153,
      -30
    ]
  ],
  [
    [
      52368,
      83053
    ],
    [
      -113,
      328
    ],
    [
      -8,
      604
    ],
    [
      46,
      159
    ],
    [
      80,
      177
    ],
    [
      244,
      37
    ],
    [
      98,
      163
    ],
    [
      223,
      167
    ],
    [
      -9,
      -304
    ],
    [
      -82,
      -192
    ],
    [
      33,
      -166
    ],
    [
      151,
      -89
    ],
    [
      -68,
      -223
    ],
    [
      -83,
      64
    ],
    [
      -200,
      -425
    ],
    [
      76,
      -288
    ]
  ],
  [
    [
      53436,
      83731
    ],
    [
      88,
      -296
    ],
    [
      -166,
      -478
    ],
    [
      -291,
      333
    ],
    [
      -39,
      246
    ],
    [
      408,
      195
    ]
  ],
  [
    [
      47896,
      83153
    ],
    [
      233,
      24
    ],
    [
      298,
      -365
    ],
    [
      -149,
      -406
    ]
  ],
  [
    [
      49140,
      82132
    ],
    [
      1,
      0
    ],
    [
      40,
      343
    ],
    [
      -186,
      364
    ],
    [
      -4,
      8
    ],
    [
      -337,
      104
    ],
    [
      -66,
      160
    ],
    [
      101,
      264
    ],
    [
      -92,
      163
    ],
    [
      -149,
      -279
    ],
    [
      -17,
      569
    ],
    [
      -140,
      301
    ],
    [
      101,
      611
    ],
    [
      216,
      480
    ],
    [
      222,
      -47
    ],
    [
      335,
      49
    ],
    [
      -297,
      -639
    ],
    [
      283,
      81
    ],
    [
      304,
      -3
    ],
    [
      -72,
      -481
    ],
    [
      -250,
      -530
    ],
    [
      287,
      -38
    ],
    [
      22,
      -62
    ],
    [
      248,
      -697
    ],
    [
      190,
      -95
    ],
    [
      171,
      -673
    ],
    [
      79,
      -233
    ],
    [
      337,
      -113
    ],
    [
      -34,
      -378
    ],
    [
      -142,
      -173
    ],
    [
      111,
      -305
    ],
    [
      -250,
      -310
    ],
    [
      -371,
      6
    ],
    [
      -473,
      -163
    ],
    [
      -130,
      116
    ],
    [
      -183,
      -276
    ],
    [
      -257,
      67
    ],
    [
      -195,
      -226
    ],
    [
      -148,
      118
    ],
    [
      407,
      621
    ],
    [
      249,
      127
    ],
    [
      -2,
      1
    ],
    [
      -434,
      98
    ],
    [
      -79,
      235
    ],
    [
      291,
      183
    ],
    [
      -152,
      319
    ],
    [
      52,
      387
    ],
    [
      413,
      -54
    ]
  ],
  [
    [
      45969,
      89843
    ],
    [
      -64,
      -382
    ],
    [
      314,
      -403
    ],
    [
      -361,
      -451
    ],
    [
      -801,
      -405
    ],
    [
      -240,
      -107
    ],
    [
      -365,
      87
    ],
    [
      -775,
      187
    ],
    [
      273,
      261
    ],
    [
      -605,
      289
    ],
    [
      492,
      114
    ],
    [
      -12,
      174
    ],
    [
      -583,
      137
    ],
    [
      188,
      385
    ],
    [
      421,
      87
    ],
    [
      433,
      -400
    ],
    [
      422,
      321
    ],
    [
      349,
      -167
    ],
    [
      453,
      315
    ],
    [
      461,
      -42
    ]
  ],
  [
    [
      63495,
      75281
    ],
    [
      146,
      -311
    ],
    [
      141,
      -419
    ],
    [
      130,
      -28
    ],
    [
      85,
      -159
    ],
    [
      -228,
      -47
    ],
    [
      -49,
      -459
    ],
    [
      -48,
      -207
    ],
    [
      -101,
      -138
    ],
    [
      7,
      -293
    ]
  ],
  [
    [
      62492,
      74950
    ],
    [
      68,
      96
    ],
    [
      207,
      -169
    ],
    [
      149,
      -36
    ],
    [
      38,
      70
    ],
    [
      -136,
      319
    ],
    [
      72,
      82
    ]
  ],
  [
    [
      61542,
      75120
    ],
    [
      42,
      252
    ],
    [
      -70,
      403
    ],
    [
      -160,
      218
    ],
    [
      -154,
      68
    ],
    [
      -102,
      181
    ]
  ],
  [
    [
      83564,
      58086
    ],
    [
      -142,
      450
    ],
    [
      238,
      -22
    ],
    [
      97,
      -213
    ],
    [
      -74,
      -510
    ],
    [
      -119,
      295
    ]
  ],
  [
    [
      84051,
      56477
    ],
    [
      70,
      165
    ],
    [
      30,
      367
    ],
    [
      153,
      35
    ],
    [
      -44,
      -398
    ],
    [
      205,
      570
    ],
    [
      -26,
      -563
    ],
    [
      -100,
      -195
    ],
    [
      -87,
      -373
    ],
    [
      -87,
      -175
    ],
    [
      -171,
      409
    ],
    [
      57,
      158
    ]
  ],
  [
    [
      85104,
      55551
    ],
    [
      28,
      -392
    ],
    [
      16,
      -332
    ],
    [
      -94,
      -540
    ],
    [
      -102,
      602
    ],
    [
      -130,
      -300
    ],
    [
      89,
      -435
    ],
    [
      -79,
      -277
    ],
    [
      -327,
      343
    ],
    [
      -78,
      428
    ],
    [
      84,
      280
    ],
    [
      -176,
      280
    ],
    [
      -87,
      -245
    ],
    [
      -131,
      23
    ],
    [
      -205,
      -330
    ],
    [
      -46,
      173
    ],
    [
      109,
      498
    ],
    [
      175,
      166
    ],
    [
      151,
      223
    ],
    [
      98,
      -268
    ],
    [
      212,
      162
    ],
    [
      45,
      264
    ],
    [
      196,
      15
    ],
    [
      -16,
      457
    ],
    [
      225,
      -280
    ],
    [
      23,
      -297
    ],
    [
      20,
      -218
    ]
  ],
  [
    [
      82917,
      56084
    ],
    [
      -369,
      -561
    ],
    [
      136,
      414
    ],
    [
      200,
      364
    ],
    [
      167,
      409
    ],
    [
      146,
      587
    ],
    [
      49,
      -482
    ],
    [
      -183,
      -325
    ],
    [
      -146,
      -406
    ]
  ],
  [
    [
      83982,
      61347
    ],
    [
      -46,
      -245
    ],
    [
      95,
      -423
    ],
    [
      -73,
      -491
    ],
    [
      -164,
      -196
    ],
    [
      -43,
      -476
    ],
    [
      62,
      -471
    ],
    [
      147,
      -65
    ],
    [
      123,
      70
    ],
    [
      347,
      -328
    ],
    [
      -27,
      -321
    ],
    [
      91,
      -142
    ],
    [
      -29,
      -272
    ],
    [
      -216,
      290
    ],
    [
      -103,
      310
    ],
    [
      -71,
      -217
    ],
    [
      -177,
      354
    ],
    [
      -253,
      -87
    ],
    [
      -138,
      130
    ],
    [
      14,
      244
    ],
    [
      87,
      151
    ],
    [
      -83,
      136
    ],
    [
      -36,
      -213
    ],
    [
      -137,
      340
    ],
    [
      -41,
      257
    ],
    [
      -11,
      566
    ],
    [
      112,
      -195
    ],
    [
      29,
      925
    ],
    [
      90,
      535
    ],
    [
      169,
      -1
    ],
    [
      171,
      -168
    ],
    [
      85,
      153
    ],
    [
      26,
      -150
    ]
  ],
  [
    [
      83899,
      57324
    ],
    [
      -43,
      282
    ],
    [
      166,
      -183
    ],
    [
      177,
      1
    ],
    [
      -5,
      -247
    ],
    [
      -129,
      -251
    ],
    [
      -176,
      -178
    ],
    [
      -10,
      275
    ],
    [
      20,
      301
    ]
  ],
  [
    [
      84861,
      57766
    ],
    [
      78,
      -660
    ],
    [
      -214,
      157
    ],
    [
      5,
      -199
    ],
    [
      68,
      -364
    ],
    [
      -132,
      -133
    ],
    [
      -11,
      416
    ],
    [
      -84,
      31
    ],
    [
      -43,
      357
    ],
    [
      163,
      -47
    ],
    [
      -4,
      224
    ],
    [
      -169,
      451
    ],
    [
      266,
      -13
    ],
    [
      77,
      -220
    ]
  ],
  [
    [
      78372,
      54256
    ],
    [
      64,
      -56
    ],
    [
      164,
      -356
    ],
    [
      116,
      -396
    ],
    [
      16,
      -398
    ],
    [
      -29,
      -269
    ],
    [
      27,
      -203
    ],
    [
      20,
      -349
    ],
    [
      98,
      -163
    ],
    [
      109,
      -523
    ],
    [
      -5,
      -199
    ],
    [
      -197,
      -40
    ],
    [
      -263,
      438
    ],
    [
      -329,
      469
    ],
    [
      -32,
      301
    ],
    [
      -161,
      395
    ],
    [
      -38,
      489
    ],
    [
      -100,
      322
    ],
    [
      30,
      431
    ],
    [
      -61,
      250
    ]
  ],
  [
    [
      80461,
      51765
    ],
    [
      204,
      -202
    ],
    [
      214,
      110
    ],
    [
      56,
      500
    ],
    [
      119,
      112
    ],
    [
      333,
      128
    ],
    [
      199,
      467
    ],
    [
      137,
      374
    ]
  ],
  [
    [
      81723,
      53254
    ],
    [
      126,
      -307
    ],
    [
      58,
      202
    ],
    [
      133,
      -19
    ],
    [
      16,
      377
    ],
    [
      13,
      291
    ]
  ],
  [
    [
      82069,
      53798
    ],
    [
      214,
      411
    ],
    [
      140,
      462
    ],
    [
      112,
      2
    ],
    [
      143,
      -299
    ],
    [
      13,
      -257
    ],
    [
      183,
      -165
    ],
    [
      231,
      -177
    ],
    [
      -20,
      -232
    ],
    [
      -186,
      -29
    ],
    [
      50,
      -289
    ],
    [
      -205,
      -201
    ]
  ],
  [
    [
      81723,
      53254
    ],
    [
      110,
      221
    ],
    [
      236,
      323
    ]
  ],
  [
    [
      53809,
      77462
    ],
    [
      62,
      54
    ]
  ],
  [
    [
      57797,
      86326
    ],
    [
      -504,
      -47
    ],
    [
      -489,
      -216
    ],
    [
      -452,
      -125
    ],
    [
      -161,
      323
    ],
    [
      -269,
      193
    ],
    [
      62,
      582
    ],
    [
      -135,
      533
    ],
    [
      133,
      345
    ],
    [
      252,
      371
    ],
    [
      635,
      640
    ],
    [
      185,
      124
    ],
    [
      -28,
      250
    ],
    [
      -387,
      279
    ]
  ],
  [
    [
      54711,
      79292
    ],
    [
      39,
      130
    ],
    [
      123,
      -10
    ],
    [
      95,
      61
    ],
    [
      7,
      55
    ],
    [
      54,
      28
    ],
    [
      18,
      134
    ],
    [
      64,
      26
    ],
    [
      43,
      106
    ],
    [
      82,
      1
    ]
  ],
  [
    [
      60669,
      61213
    ],
    [
      161,
      -684
    ],
    [
      77,
      -542
    ],
    [
      152,
      -288
    ],
    [
      379,
      -558
    ],
    [
      154,
      -336
    ],
    [
      151,
      -341
    ],
    [
      87,
      -203
    ],
    [
      136,
      -178
    ]
  ],
  [
    [
      61966,
      58083
    ],
    [
      -83,
      -144
    ],
    [
      -119,
      51
    ]
  ],
  [
    [
      61764,
      57990
    ],
    [
      -95,
      191
    ],
    [
      -114,
      346
    ],
    [
      -124,
      190
    ],
    [
      -71,
      204
    ],
    [
      -242,
      237
    ],
    [
      -191,
      7
    ],
    [
      -67,
      124
    ],
    [
      -163,
      -139
    ],
    [
      -168,
      268
    ],
    [
      -87,
      -441
    ],
    [
      -323,
      124
    ]
  ],
  [
    [
      89411,
      73729
    ],
    [
      -256,
      -595
    ],
    [
      4,
      -610
    ],
    [
      -104,
      -472
    ],
    [
      48,
      -296
    ],
    [
      -145,
      -416
    ],
    [
      -355,
      -278
    ],
    [
      -488,
      -36
    ],
    [
      -396,
      -675
    ],
    [
      -186,
      227
    ],
    [
      -12,
      442
    ],
    [
      -483,
      -130
    ],
    [
      -329,
      -279
    ],
    [
      -325,
      -11
    ],
    [
      282,
      -435
    ],
    [
      -186,
      -1004
    ],
    [
      -179,
      -248
    ],
    [
      -135,
      229
    ],
    [
      69,
      533
    ],
    [
      -176,
      172
    ],
    [
      -113,
      405
    ],
    [
      263,
      182
    ],
    [
      145,
      371
    ],
    [
      280,
      306
    ],
    [
      203,
      403
    ],
    [
      553,
      177
    ],
    [
      297,
      -121
    ],
    [
      291,
      1050
    ],
    [
      185,
      -282
    ],
    [
      408,
      591
    ],
    [
      158,
      229
    ],
    [
      174,
      723
    ],
    [
      -47,
      664
    ],
    [
      117,
      374
    ],
    [
      295,
      108
    ],
    [
      152,
      -819
    ],
    [
      -9,
      -479
    ]
  ],
  [
    [
      90169,
      76553
    ],
    [
      197,
      250
    ],
    [
      62,
      -663
    ],
    [
      -412,
      -162
    ],
    [
      -244,
      -587
    ],
    [
      -436,
      404
    ],
    [
      -152,
      -646
    ],
    [
      -308,
      -9
    ],
    [
      -39,
      587
    ],
    [
      138,
      455
    ],
    [
      296,
      33
    ],
    [
      81,
      817
    ],
    [
      83,
      460
    ],
    [
      326,
      -615
    ],
    [
      213,
      -198
    ],
    [
      195,
      -126
    ]
  ],
  [
    [
      86769,
      70351
    ],
    [
      154,
      352
    ],
    [
      158,
      -68
    ],
    [
      114,
      248
    ],
    [
      204,
      -127
    ],
    [
      35,
      -203
    ],
    [
      -156,
      -357
    ],
    [
      -114,
      189
    ],
    [
      -143,
      -137
    ],
    [
      -73,
      -346
    ],
    [
      -181,
      168
    ],
    [
      2,
      281
    ]
  ],
  [
    [
      64752,
      60417
    ],
    [
      -201,
      -158
    ],
    [
      -54,
      -263
    ],
    [
      -6,
      -201
    ],
    [
      -277,
      -249
    ],
    [
      -444,
      -276
    ],
    [
      -249,
      -417
    ],
    [
      -122,
      -33
    ],
    [
      -83,
      35
    ],
    [
      -163,
      -245
    ],
    [
      -177,
      -114
    ],
    [
      -233,
      -30
    ],
    [
      -70,
      -34
    ],
    [
      -61,
      -156
    ],
    [
      -73,
      -43
    ],
    [
      -43,
      -150
    ],
    [
      -137,
      13
    ],
    [
      -89,
      -80
    ],
    [
      -192,
      30
    ],
    [
      -72,
      345
    ],
    [
      8,
      323
    ],
    [
      -46,
      174
    ],
    [
      -54,
      437
    ],
    [
      -80,
      243
    ],
    [
      56,
      29
    ],
    [
      -29,
      270
    ],
    [
      34,
      114
    ],
    [
      -12,
      257
    ]
  ],
  [
    [
      61883,
      60238
    ],
    [
      121,
      189
    ],
    [
      -28,
      249
    ],
    [
      74,
      290
    ],
    [
      114,
      -153
    ],
    [
      75,
      53
    ],
    [
      321,
      14
    ],
    [
      50,
      -59
    ],
    [
      269,
      -60
    ],
    [
      106,
      30
    ],
    [
      70,
      -197
    ],
    [
      130,
      99
    ],
    [
      199,
      620
    ],
    [
      259,
      266
    ],
    [
      801,
      226
    ]
  ],
  [
    [
      63448,
      67449
    ],
    [
      109,
      -510
    ],
    [
      137,
      -135
    ],
    [
      47,
      -207
    ],
    [
      190,
      -249
    ],
    [
      16,
      -243
    ],
    [
      -27,
      -197
    ],
    [
      35,
      -199
    ],
    [
      80,
      -165
    ],
    [
      37,
      -194
    ],
    [
      41,
      -145
    ]
  ],
  [
    [
      64274,
      65130
    ],
    [
      53,
      -226
    ]
  ],
  [
    [
      61883,
      60238
    ],
    [
      -37,
      252
    ],
    [
      -83,
      178
    ],
    [
      -22,
      236
    ],
    [
      -143,
      212
    ],
    [
      -148,
      495
    ],
    [
      -79,
      482
    ],
    [
      -192,
      406
    ],
    [
      -124,
      97
    ],
    [
      -184,
      563
    ],
    [
      -32,
      411
    ],
    [
      12,
      350
    ],
    [
      -159,
      655
    ],
    [
      -130,
      231
    ],
    [
      -150,
      122
    ],
    [
      -92,
      339
    ],
    [
      15,
      133
    ],
    [
      -77,
      306
    ],
    [
      -81,
      132
    ],
    [
      -108,
      440
    ],
    [
      -170,
      476
    ],
    [
      -141,
      406
    ],
    [
      -139,
      -3
    ],
    [
      44,
      325
    ],
    [
      12,
      206
    ],
    [
      34,
      236
    ]
  ],
  [
    [
      36483,
      4468
    ],
    [
      141,
      0
    ],
    [
      414,
      127
    ],
    [
      419,
      -127
    ],
    [
      342,
      -255
    ],
    [
      120,
      -359
    ],
    [
      33,
      -254
    ],
    [
      11,
      -301
    ],
    [
      -430,
      -186
    ],
    [
      -452,
      -150
    ],
    [
      -522,
      -139
    ],
    [
      -582,
      -116
    ],
    [
      -658,
      35
    ],
    [
      -365,
      197
    ],
    [
      49,
      243
    ],
    [
      593,
      162
    ],
    [
      239,
      197
    ],
    [
      174,
      254
    ],
    [
      126,
      220
    ],
    [
      168,
      209
    ],
    [
      180,
      243
    ]
  ],
  [
    [
      31586,
      3163
    ],
    [
      625,
      -23
    ],
    [
      599,
      -58
    ],
    [
      207,
      243
    ],
    [
      147,
      208
    ],
    [
      288,
      -243
    ],
    [
      -82,
      -301
    ],
    [
      -81,
      -266
    ],
    [
      -582,
      81
    ],
    [
      -621,
      -35
    ],
    [
      -348,
      197
    ],
    [
      0,
      23
    ],
    [
      -152,
      174
    ]
  ],
  [
    [
      29468,
      8472
    ],
    [
      190,
      70
    ],
    [
      321,
      -23
    ],
    [
      82,
      301
    ],
    [
      16,
      219
    ],
    [
      -6,
      475
    ],
    [
      158,
      278
    ],
    [
      256,
      93
    ],
    [
      147,
      -220
    ],
    [
      65,
      -220
    ],
    [
      120,
      -267
    ],
    [
      92,
      -254
    ],
    [
      76,
      -267
    ],
    [
      33,
      -266
    ],
    [
      -49,
      -231
    ],
    [
      -76,
      -220
    ],
    [
      -326,
      -81
    ],
    [
      -311,
      -116
    ],
    [
      -364,
      11
    ],
    [
      136,
      232
    ],
    [
      -327,
      -81
    ],
    [
      -310,
      -81
    ],
    [
      -212,
      174
    ],
    [
      -16,
      243
    ],
    [
      305,
      231
    ]
  ],
  [
    [
      21575,
      8103
    ],
    [
      174,
      104
    ],
    [
      353,
      -81
    ],
    [
      403,
      -46
    ],
    [
      305,
      -81
    ],
    [
      304,
      69
    ],
    [
      163,
      -335
    ],
    [
      -217,
      46
    ],
    [
      -337,
      -23
    ],
    [
      -343,
      23
    ],
    [
      -376,
      -35
    ],
    [
      -283,
      116
    ],
    [
      -146,
      243
    ]
  ],
  [
    [
      15938,
      7061
    ],
    [
      60,
      197
    ],
    [
      332,
      -104
    ],
    [
      359,
      -93
    ],
    [
      332,
      104
    ],
    [
      -158,
      -208
    ],
    [
      -261,
      -151
    ],
    [
      -386,
      47
    ],
    [
      -278,
      208
    ]
  ],
  [
    [
      14643,
      7177
    ],
    [
      202,
      127
    ],
    [
      277,
      -139
    ],
    [
      425,
      -231
    ],
    [
      -164,
      23
    ],
    [
      -359,
      58
    ],
    [
      -381,
      162
    ]
  ],
  [
    [
      4524,
      4144
    ],
    [
      169,
      220
    ],
    [
      517,
      -93
    ],
    [
      277,
      -185
    ],
    [
      212,
      -209
    ],
    [
      76,
      -266
    ],
    [
      -533,
      -81
    ],
    [
      -364,
      208
    ],
    [
      -163,
      209
    ],
    [
      -11,
      35
    ],
    [
      -180,
      162
    ]
  ],
  [
    [
      0,
      529
    ],
    [
      16,
      -5
    ],
    [
      245,
      344
    ],
    [
      501,
      -185
    ],
    [
      32,
      21
    ],
    [
      294,
      188
    ],
    [
      38,
      -7
    ],
    [
      32,
      -4
    ],
    [
      402,
      -246
    ],
    [
      352,
      246
    ],
    [
      63,
      34
    ],
    [
      816,
      104
    ],
    [
      265,
      -138
    ],
    [
      130,
      -71
    ],
    [
      419,
      -196
    ],
    [
      789,
      -151
    ],
    [
      625,
      -185
    ],
    [
      1072,
      -139
    ],
    [
      800,
      162
    ],
    [
      1181,
      -116
    ],
    [
      669,
      -185
    ],
    [
      734,
      174
    ],
    [
      773,
      162
    ],
    [
      60,
      278
    ],
    [
      -1094,
      23
    ],
    [
      -898,
      139
    ],
    [
      -234,
      231
    ],
    [
      -745,
      128
    ],
    [
      49,
      266
    ],
    [
      103,
      243
    ],
    [
      104,
      220
    ],
    [
      -55,
      243
    ],
    [
      -462,
      162
    ],
    [
      -212,
      209
    ],
    [
      -430,
      185
    ],
    [
      675,
      -35
    ],
    [
      642,
      93
    ],
    [
      402,
      -197
    ],
    [
      495,
      173
    ],
    [
      457,
      220
    ],
    [
      223,
      197
    ],
    [
      -98,
      243
    ],
    [
      -359,
      162
    ],
    [
      -408,
      174
    ],
    [
      -571,
      35
    ],
    [
      -500,
      81
    ],
    [
      -539,
      58
    ],
    [
      -180,
      220
    ],
    [
      -359,
      185
    ],
    [
      -217,
      208
    ],
    [
      -87,
      672
    ],
    [
      136,
      -58
    ],
    [
      250,
      -185
    ],
    [
      457,
      58
    ],
    [
      441,
      81
    ],
    [
      228,
      -255
    ],
    [
      441,
      58
    ],
    [
      370,
      127
    ],
    [
      348,
      162
    ],
    [
      315,
      197
    ],
    [
      419,
      58
    ],
    [
      -11,
      220
    ],
    [
      -97,
      220
    ],
    [
      81,
      208
    ],
    [
      359,
      104
    ],
    [
      163,
      -196
    ],
    [
      425,
      115
    ],
    [
      321,
      151
    ],
    [
      397,
      12
    ],
    [
      375,
      57
    ],
    [
      376,
      139
    ],
    [
      299,
      128
    ],
    [
      337,
      127
    ],
    [
      218,
      -35
    ],
    [
      190,
      -46
    ],
    [
      414,
      81
    ],
    [
      370,
      -104
    ],
    [
      381,
      11
    ],
    [
      364,
      81
    ],
    [
      375,
      -57
    ],
    [
      414,
      -58
    ],
    [
      386,
      23
    ],
    [
      403,
      -12
    ],
    [
      413,
      -11
    ],
    [
      381,
      23
    ],
    [
      283,
      174
    ],
    [
      337,
      92
    ],
    [
      349,
      -127
    ],
    [
      331,
      104
    ],
    [
      300,
      208
    ],
    [
      179,
      -185
    ],
    [
      98,
      -208
    ],
    [
      180,
      -197
    ],
    [
      288,
      174
    ],
    [
      332,
      -220
    ],
    [
      375,
      -70
    ],
    [
      321,
      -162
    ],
    [
      392,
      35
    ],
    [
      354,
      104
    ],
    [
      418,
      -23
    ],
    [
      376,
      -81
    ],
    [
      381,
      -104
    ],
    [
      147,
      254
    ],
    [
      -180,
      197
    ],
    [
      -136,
      209
    ],
    [
      -359,
      46
    ],
    [
      -158,
      220
    ],
    [
      -60,
      220
    ],
    [
      -98,
      440
    ],
    [
      213,
      -81
    ],
    [
      364,
      -35
    ],
    [
      359,
      35
    ],
    [
      327,
      -93
    ],
    [
      283,
      -174
    ],
    [
      119,
      -208
    ],
    [
      376,
      -35
    ],
    [
      359,
      81
    ],
    [
      381,
      116
    ],
    [
      342,
      70
    ],
    [
      283,
      -139
    ],
    [
      370,
      46
    ],
    [
      239,
      451
    ],
    [
      224,
      -266
    ],
    [
      321,
      -104
    ],
    [
      348,
      58
    ],
    [
      228,
      -232
    ],
    [
      365,
      -23
    ],
    [
      337,
      -69
    ],
    [
      332,
      -128
    ],
    [
      218,
      220
    ],
    [
      108,
      209
    ],
    [
      278,
      -232
    ],
    [
      381,
      58
    ],
    [
      283,
      -127
    ],
    [
      190,
      -197
    ],
    [
      370,
      58
    ],
    [
      288,
      127
    ],
    [
      283,
      151
    ],
    [
      337,
      81
    ],
    [
      392,
      69
    ],
    [
      354,
      81
    ],
    [
      272,
      127
    ],
    [
      163,
      186
    ],
    [
      65,
      254
    ],
    [
      -32,
      244
    ],
    [
      -87,
      231
    ],
    [
      -98,
      232
    ],
    [
      -87,
      231
    ],
    [
      -71,
      209
    ],
    [
      -16,
      231
    ],
    [
      27,
      232
    ],
    [
      130,
      220
    ],
    [
      109,
      243
    ],
    [
      44,
      231
    ],
    [
      -55,
      255
    ],
    [
      -32,
      232
    ],
    [
      136,
      266
    ],
    [
      152,
      173
    ],
    [
      180,
      220
    ],
    [
      190,
      186
    ],
    [
      223,
      173
    ],
    [
      109,
      255
    ],
    [
      152,
      162
    ],
    [
      174,
      151
    ],
    [
      267,
      34
    ],
    [
      174,
      186
    ],
    [
      196,
      115
    ],
    [
      228,
      70
    ],
    [
      202,
      150
    ],
    [
      157,
      186
    ],
    [
      218,
      69
    ],
    [
      163,
      -151
    ],
    [
      -103,
      -196
    ],
    [
      -283,
      -174
    ],
    [
      -120,
      -127
    ],
    [
      -206,
      92
    ],
    [
      -229,
      -58
    ],
    [
      -190,
      -139
    ],
    [
      -202,
      -150
    ],
    [
      -136,
      -174
    ],
    [
      -38,
      -231
    ],
    [
      17,
      -220
    ],
    [
      130,
      -197
    ],
    [
      -190,
      -139
    ],
    [
      -261,
      -46
    ],
    [
      -153,
      -197
    ],
    [
      -163,
      -185
    ],
    [
      -174,
      -255
    ],
    [
      -44,
      -220
    ],
    [
      98,
      -243
    ],
    [
      147,
      -185
    ],
    [
      229,
      -139
    ],
    [
      212,
      -185
    ],
    [
      114,
      -232
    ],
    [
      60,
      -220
    ],
    [
      82,
      -232
    ],
    [
      130,
      -196
    ],
    [
      82,
      -220
    ],
    [
      38,
      -544
    ],
    [
      81,
      -220
    ],
    [
      22,
      -232
    ],
    [
      87,
      -231
    ],
    [
      -38,
      -313
    ],
    [
      -152,
      -243
    ],
    [
      -163,
      -197
    ],
    [
      -370,
      -81
    ],
    [
      -125,
      -208
    ],
    [
      -169,
      -197
    ],
    [
      -419,
      -220
    ],
    [
      -370,
      -93
    ],
    [
      -348,
      -127
    ],
    [
      -376,
      -128
    ],
    [
      -223,
      -243
    ],
    [
      -446,
      -23
    ],
    [
      -489,
      23
    ],
    [
      -441,
      -46
    ],
    [
      -468,
      0
    ],
    [
      87,
      -232
    ],
    [
      424,
      -104
    ],
    [
      311,
      -162
    ],
    [
      174,
      -208
    ],
    [
      -310,
      -185
    ],
    [
      -479,
      58
    ],
    [
      -397,
      -151
    ],
    [
      -17,
      -243
    ],
    [
      -11,
      -232
    ],
    [
      327,
      -196
    ],
    [
      60,
      -220
    ],
    [
      353,
      -220
    ],
    [
      588,
      -93
    ],
    [
      500,
      -162
    ],
    [
      398,
      -185
    ],
    [
      506,
      -186
    ],
    [
      690,
      -92
    ],
    [
      681,
      -162
    ],
    [
      473,
      -174
    ],
    [
      517,
      -197
    ],
    [
      272,
      -278
    ],
    [
      136,
      -220
    ],
    [
      337,
      209
    ],
    [
      457,
      173
    ],
    [
      484,
      186
    ],
    [
      577,
      150
    ],
    [
      495,
      162
    ],
    [
      691,
      12
    ],
    [
      680,
      -81
    ],
    [
      560,
      -139
    ],
    [
      180,
      255
    ],
    [
      386,
      173
    ],
    [
      702,
      12
    ],
    [
      550,
      127
    ],
    [
      522,
      128
    ],
    [
      577,
      81
    ],
    [
      614,
      104
    ],
    [
      430,
      150
    ],
    [
      -196,
      209
    ],
    [
      -119,
      208
    ],
    [
      0,
      220
    ],
    [
      -539,
      -23
    ],
    [
      -571,
      -93
    ],
    [
      -544,
      0
    ],
    [
      -77,
      220
    ],
    [
      39,
      440
    ],
    [
      125,
      128
    ],
    [
      397,
      138
    ],
    [
      468,
      139
    ],
    [
      337,
      174
    ],
    [
      337,
      174
    ],
    [
      251,
      231
    ],
    [
      380,
      104
    ],
    [
      376,
      81
    ],
    [
      190,
      47
    ],
    [
      430,
      23
    ],
    [
      408,
      81
    ],
    [
      343,
      116
    ],
    [
      337,
      139
    ],
    [
      305,
      139
    ],
    [
      386,
      185
    ],
    [
      245,
      197
    ],
    [
      261,
      173
    ],
    [
      82,
      232
    ],
    [
      -294,
      139
    ],
    [
      98,
      243
    ],
    [
      185,
      185
    ],
    [
      288,
      116
    ],
    [
      305,
      139
    ],
    [
      283,
      185
    ],
    [
      217,
      232
    ],
    [
      136,
      277
    ],
    [
      202,
      163
    ],
    [
      331,
      -35
    ],
    [
      136,
      -197
    ],
    [
      332,
      -23
    ],
    [
      11,
      220
    ],
    [
      142,
      231
    ],
    [
      299,
      -58
    ],
    [
      71,
      -220
    ],
    [
      331,
      -34
    ],
    [
      360,
      104
    ],
    [
      348,
      69
    ],
    [
      315,
      -34
    ],
    [
      120,
      -243
    ],
    [
      305,
      196
    ],
    [
      283,
      105
    ],
    [
      315,
      81
    ],
    [
      310,
      81
    ],
    [
      283,
      139
    ],
    [
      310,
      92
    ],
    [
      240,
      128
    ],
    [
      168,
      208
    ],
    [
      207,
      -151
    ],
    [
      288,
      81
    ],
    [
      202,
      -277
    ],
    [
      157,
      -209
    ],
    [
      316,
      116
    ],
    [
      125,
      232
    ],
    [
      283,
      162
    ],
    [
      365,
      -35
    ],
    [
      108,
      -220
    ],
    [
      229,
      220
    ],
    [
      299,
      69
    ],
    [
      326,
      23
    ],
    [
      294,
      -11
    ],
    [
      310,
      -70
    ],
    [
      300,
      -34
    ],
    [
      130,
      -197
    ],
    [
      180,
      -174
    ],
    [
      304,
      104
    ],
    [
      327,
      24
    ],
    [
      315,
      0
    ],
    [
      310,
      11
    ],
    [
      278,
      81
    ],
    [
      294,
      70
    ],
    [
      245,
      162
    ],
    [
      261,
      104
    ],
    [
      283,
      58
    ],
    [
      212,
      162
    ],
    [
      152,
      324
    ],
    [
      158,
      197
    ],
    [
      288,
      -93
    ],
    [
      109,
      -208
    ],
    [
      239,
      -139
    ],
    [
      289,
      46
    ],
    [
      196,
      -208
    ],
    [
      206,
      -151
    ],
    [
      283,
      139
    ],
    [
      98,
      255
    ],
    [
      250,
      104
    ],
    [
      289,
      197
    ],
    [
      272,
      81
    ],
    [
      326,
      116
    ],
    [
      218,
      127
    ],
    [
      228,
      139
    ],
    [
      218,
      127
    ],
    [
      261,
      -69
    ],
    [
      250,
      208
    ],
    [
      180,
      162
    ],
    [
      261,
      -11
    ],
    [
      229,
      139
    ],
    [
      54,
      208
    ],
    [
      234,
      162
    ],
    [
      228,
      116
    ],
    [
      278,
      93
    ],
    [
      256,
      46
    ],
    [
      244,
      -35
    ],
    [
      262,
      -58
    ],
    [
      223,
      -162
    ],
    [
      27,
      -254
    ],
    [
      245,
      -197
    ],
    [
      168,
      -162
    ],
    [
      332,
      -70
    ],
    [
      185,
      -162
    ],
    [
      229,
      -162
    ],
    [
      266,
      -35
    ],
    [
      223,
      116
    ],
    [
      240,
      243
    ],
    [
      261,
      -127
    ],
    [
      272,
      -70
    ],
    [
      261,
      -69
    ],
    [
      272,
      -46
    ],
    [
      277,
      0
    ],
    [
      229,
      -614
    ],
    [
      -11,
      -150
    ],
    [
      -33,
      -267
    ],
    [
      -266,
      -150
    ],
    [
      -218,
      -220
    ],
    [
      38,
      -232
    ],
    [
      310,
      12
    ],
    [
      -38,
      -232
    ],
    [
      -141,
      -220
    ],
    [
      -131,
      -243
    ],
    [
      212,
      -185
    ],
    [
      321,
      -58
    ],
    [
      321,
      104
    ],
    [
      153,
      232
    ],
    [
      92,
      220
    ],
    [
      153,
      185
    ],
    [
      174,
      174
    ],
    [
      70,
      208
    ],
    [
      147,
      289
    ],
    [
      174,
      58
    ],
    [
      316,
      24
    ],
    [
      277,
      69
    ],
    [
      283,
      93
    ],
    [
      136,
      231
    ],
    [
      82,
      220
    ],
    [
      190,
      220
    ],
    [
      272,
      151
    ],
    [
      234,
      115
    ],
    [
      153,
      197
    ],
    [
      157,
      104
    ],
    [
      202,
      93
    ],
    [
      277,
      -58
    ],
    [
      250,
      58
    ],
    [
      272,
      69
    ],
    [
      305,
      -34
    ],
    [
      201,
      162
    ],
    [
      142,
      393
    ],
    [
      103,
      -162
    ],
    [
      131,
      -278
    ],
    [
      234,
      -115
    ],
    [
      266,
      -47
    ],
    [
      267,
      70
    ],
    [
      283,
      -46
    ],
    [
      261,
      -12
    ],
    [
      174,
      58
    ],
    [
      234,
      -35
    ],
    [
      212,
      -127
    ],
    [
      250,
      81
    ],
    [
      300,
      0
    ],
    [
      255,
      81
    ],
    [
      289,
      -81
    ],
    [
      185,
      197
    ],
    [
      141,
      196
    ],
    [
      191,
      163
    ],
    [
      348,
      439
    ],
    [
      179,
      -81
    ],
    [
      212,
      -162
    ],
    [
      185,
      -208
    ],
    [
      354,
      -359
    ],
    [
      272,
      -12
    ],
    [
      256,
      0
    ],
    [
      299,
      70
    ],
    [
      299,
      81
    ],
    [
      229,
      162
    ],
    [
      190,
      174
    ],
    [
      310,
      23
    ],
    [
      207,
      127
    ],
    [
      218,
      -116
    ],
    [
      141,
      -185
    ],
    [
      196,
      -185
    ],
    [
      305,
      23
    ],
    [
      190,
      -150
    ],
    [
      332,
      -151
    ],
    [
      348,
      -58
    ],
    [
      288,
      47
    ],
    [
      218,
      185
    ],
    [
      185,
      185
    ],
    [
      250,
      46
    ],
    [
      251,
      -81
    ],
    [
      288,
      -58
    ],
    [
      261,
      93
    ],
    [
      250,
      0
    ],
    [
      245,
      -58
    ],
    [
      256,
      -58
    ],
    [
      250,
      104
    ],
    [
      299,
      93
    ],
    [
      283,
      23
    ],
    [
      316,
      0
    ],
    [
      255,
      58
    ],
    [
      251,
      46
    ],
    [
      76,
      290
    ],
    [
      11,
      243
    ],
    [
      174,
      -162
    ],
    [
      49,
      -266
    ],
    [
      92,
      -244
    ],
    [
      115,
      -196
    ],
    [
      234,
      -105
    ],
    [
      315,
      35
    ],
    [
      365,
      12
    ],
    [
      250,
      35
    ],
    [
      364,
      0
    ],
    [
      262,
      11
    ],
    [
      364,
      -23
    ],
    [
      310,
      -46
    ],
    [
      196,
      -186
    ],
    [
      -54,
      -220
    ],
    [
      179,
      -173
    ],
    [
      299,
      -139
    ],
    [
      310,
      -151
    ],
    [
      360,
      -104
    ],
    [
      375,
      -92
    ],
    [
      283,
      -93
    ],
    [
      315,
      -12
    ],
    [
      180,
      197
    ],
    [
      245,
      -162
    ],
    [
      212,
      -185
    ],
    [
      245,
      -139
    ],
    [
      337,
      -58
    ],
    [
      321,
      -69
    ],
    [
      136,
      -232
    ],
    [
      316,
      -139
    ],
    [
      212,
      -208
    ],
    [
      310,
      -93
    ],
    [
      321,
      12
    ],
    [
      299,
      -35
    ],
    [
      332,
      12
    ],
    [
      332,
      -47
    ],
    [
      310,
      -81
    ],
    [
      288,
      -139
    ],
    [
      289,
      -116
    ],
    [
      195,
      -173
    ],
    [
      -32,
      -232
    ],
    [
      -147,
      -208
    ],
    [
      -125,
      -266
    ],
    [
      -98,
      -209
    ],
    [
      -131,
      -243
    ],
    [
      -364,
      -93
    ],
    [
      -163,
      -208
    ],
    [
      -360,
      -127
    ],
    [
      -125,
      -232
    ],
    [
      -190,
      -220
    ],
    [
      -201,
      -185
    ],
    [
      -115,
      -243
    ],
    [
      -70,
      -220
    ],
    [
      -28,
      -266
    ],
    [
      6,
      -220
    ],
    [
      158,
      -232
    ],
    [
      60,
      -220
    ],
    [
      130,
      -208
    ],
    [
      517,
      -81
    ],
    [
      109,
      -255
    ],
    [
      -501,
      -93
    ],
    [
      -424,
      -127
    ],
    [
      -528,
      -23
    ],
    [
      -234,
      -336
    ],
    [
      -49,
      -278
    ],
    [
      -119,
      -220
    ],
    [
      -147,
      -220
    ],
    [
      370,
      -196
    ],
    [
      141,
      -244
    ],
    [
      239,
      -219
    ],
    [
      338,
      -197
    ],
    [
      386,
      -186
    ],
    [
      419,
      -185
    ],
    [
      636,
      -185
    ],
    [
      142,
      -289
    ],
    [
      800,
      -128
    ],
    [
      53,
      -45
    ],
    [
      208,
      -175
    ],
    [
      767,
      151
    ],
    [
      636,
      -186
    ],
    [
      479,
      -142
    ],
    [
      -99999,
      0
    ]
  ],
  [
    [
      59092,
      71341
    ],
    [
      19,
      3
    ],
    [
      40,
      143
    ],
    [
      200,
      -8
    ],
    [
      253,
      176
    ],
    [
      -188,
      -251
    ],
    [
      21,
      -111
    ]
  ],
  [
    [
      59437,
      71293
    ],
    [
      -30,
      21
    ],
    [
      -53,
      -45
    ],
    [
      -42,
      12
    ],
    [
      -14,
      -22
    ],
    [
      -5,
      59
    ],
    [
      -20,
      37
    ],
    [
      -54,
      6
    ],
    [
      -75,
      -51
    ],
    [
      -52,
      31
    ]
  ],
  [
    [
      59437,
      71293
    ],
    [
      8,
      -48
    ],
    [
      -285,
      -240
    ],
    [
      -136,
      77
    ],
    [
      -64,
      237
    ],
    [
      132,
      22
    ]
  ],
  [
    [
      45272,
      63236
    ],
    [
      13,
      274
    ],
    [
      106,
      161
    ],
    [
      91,
      308
    ],
    [
      -18,
      200
    ],
    [
      96,
      417
    ],
    [
      155,
      376
    ],
    [
      93,
      95
    ],
    [
      74,
      344
    ],
    [
      6,
      315
    ],
    [
      100,
      365
    ],
    [
      185,
      216
    ],
    [
      177,
      603
    ],
    [
      5,
      8
    ],
    [
      139,
      227
    ],
    [
      259,
      65
    ],
    [
      218,
      404
    ],
    [
      140,
      158
    ],
    [
      232,
      493
    ],
    [
      -70,
      735
    ],
    [
      106,
      508
    ],
    [
      37,
      312
    ],
    [
      179,
      399
    ],
    [
      278,
      270
    ],
    [
      206,
      244
    ],
    [
      186,
      612
    ],
    [
      87,
      362
    ],
    [
      205,
      -2
    ],
    [
      167,
      -251
    ],
    [
      264,
      41
    ],
    [
      288,
      -131
    ],
    [
      121,
      -6
    ]
  ],
  [
    [
      56944,
      63578
    ],
    [
      0,
      2175
    ],
    [
      0,
      2101
    ],
    [
      -83,
      476
    ],
    [
      71,
      365
    ],
    [
      -43,
      253
    ],
    [
      101,
      283
    ]
  ],
  [
    [
      56990,
      69231
    ],
    [
      369,
      10
    ],
    [
      268,
      -156
    ],
    [
      275,
      -175
    ],
    [
      129,
      -92
    ],
    [
      214,
      188
    ],
    [
      114,
      169
    ],
    [
      245,
      49
    ],
    [
      198,
      -75
    ],
    [
      75,
      -293
    ],
    [
      65,
      193
    ],
    [
      222,
      -140
    ],
    [
      217,
      -33
    ],
    [
      137,
      149
    ]
  ],
  [
    [
      59700,
      68010
    ],
    [
      -78,
      -238
    ],
    [
      -60,
      -446
    ],
    [
      -75,
      -308
    ],
    [
      -65,
      -103
    ],
    [
      -93,
      191
    ],
    [
      -125,
      263
    ],
    [
      -198,
      847
    ],
    [
      -29,
      -53
    ],
    [
      115,
      -624
    ],
    [
      171,
      -594
    ],
    [
      210,
      -920
    ],
    [
      102,
      -321
    ],
    [
      90,
      -334
    ],
    [
      249,
      -654
    ],
    [
      -55,
      -103
    ],
    [
      9,
      -384
    ],
    [
      323,
      -530
    ],
    [
      49,
      -121
    ]
  ],
  [
    [
      53191,
      70158
    ],
    [
      326,
      -204
    ],
    [
      117,
      51
    ],
    [
      232,
      -98
    ],
    [
      368,
      -264
    ],
    [
      130,
      -526
    ],
    [
      250,
      -114
    ],
    [
      391,
      -248
    ],
    [
      296,
      -293
    ],
    [
      136,
      153
    ],
    [
      133,
      272
    ],
    [
      -65,
      452
    ],
    [
      87,
      288
    ],
    [
      200,
      277
    ],
    [
      192,
      80
    ],
    [
      375,
      -121
    ],
    [
      95,
      -264
    ],
    [
      104,
      -2
    ],
    [
      88,
      -101
    ],
    [
      276,
      -70
    ],
    [
      68,
      -195
    ]
  ],
  [
    [
      59804,
      53833
    ],
    [
      -164,
      643
    ],
    [
      -127,
      137
    ],
    [
      -48,
      236
    ],
    [
      -141,
      288
    ],
    [
      -171,
      42
    ],
    [
      95,
      337
    ],
    [
      147,
      14
    ],
    [
      42,
      181
    ]
  ],
  [
    [
      61764,
      57990
    ],
    [
      -98,
      -261
    ],
    [
      -94,
      -277
    ],
    [
      22,
      -163
    ],
    [
      4,
      -180
    ],
    [
      155,
      -10
    ],
    [
      67,
      42
    ],
    [
      62,
      -106
    ]
  ],
  [
    [
      61882,
      57035
    ],
    [
      -61,
      -209
    ],
    [
      103,
      -325
    ],
    [
      102,
      -285
    ],
    [
      106,
      -210
    ],
    [
      909,
      -702
    ],
    [
      233,
      4
    ]
  ],
  [
    [
      61966,
      58083
    ],
    [
      66,
      -183
    ],
    [
      -9,
      -245
    ],
    [
      -158,
      -142
    ],
    [
      119,
      -161
    ]
  ],
  [
    [
      61984,
      57352
    ],
    [
      -102,
      -317
    ]
  ],
  [
    [
      61984,
      57352
    ],
    [
      91,
      -109
    ],
    [
      54,
      -245
    ],
    [
      125,
      -247
    ],
    [
      138,
      -2
    ],
    [
      262,
      151
    ],
    [
      302,
      70
    ],
    [
      245,
      184
    ],
    [
      138,
      39
    ],
    [
      99,
      108
    ],
    [
      158,
      20
    ]
  ],
  [
    [
      58449,
      49909
    ],
    [
      -166,
      -182
    ],
    [
      -67,
      60
    ]
  ],
  [
    [
      58564,
      52653
    ],
    [
      115,
      161
    ],
    [
      176,
      -132
    ],
    [
      224,
      138
    ],
    [
      195,
      -1
    ],
    [
      171,
      272
    ]
  ],
  [
    [
      55279,
      77084
    ],
    [
      100,
      2
    ],
    [
      -69,
      -260
    ],
    [
      134,
      -227
    ],
    [
      -41,
      -278
    ],
    [
      -65,
      -27
    ]
  ],
  [
    [
      55338,
      76294
    ],
    [
      -52,
      -53
    ],
    [
      -90,
      -138
    ],
    [
      -41,
      -325
    ]
  ],
  [
    [
      55719,
      75309
    ],
    [
      35,
      -5
    ],
    [
      13,
      121
    ],
    [
      164,
      91
    ],
    [
      62,
      23
    ]
  ],
  [
    [
      55993,
      75539
    ],
    [
      95,
      35
    ],
    [
      128,
      9
    ]
  ],
  [
    [
      55993,
      75539
    ],
    [
      -9,
      44
    ],
    [
      33,
      71
    ],
    [
      31,
      144
    ],
    [
      -39,
      -4
    ],
    [
      -54,
      110
    ],
    [
      -46,
      28
    ],
    [
      -36,
      94
    ],
    [
      -52,
      36
    ],
    [
      -40,
      84
    ],
    [
      -50,
      -33
    ],
    [
      -38,
      -196
    ],
    [
      -66,
      -43
    ]
  ],
  [
    [
      55627,
      75874
    ],
    [
      22,
      51
    ],
    [
      -106,
      123
    ],
    [
      -91,
      63
    ],
    [
      -40,
      82
    ],
    [
      -74,
      101
    ]
  ],
  [
    [
      55380,
      75322
    ],
    [
      -58,
      46
    ],
    [
      -78,
      192
    ],
    [
      -120,
      118
    ]
  ],
  [
    [
      55627,
      75874
    ],
    [
      -52,
      -132
    ]
  ],
  [
    [
      32866,
      56937
    ],
    [
      160,
      77
    ],
    [
      58,
      -21
    ],
    [
      -11,
      -440
    ],
    [
      -232,
      -65
    ],
    [
      -50,
      53
    ],
    [
      81,
      163
    ],
    [
      -6,
      233
    ]
  ]
], I$ = {
  scale: [
    0.0036000360003600037,
    0.0016925586033320105
  ],
  translate: [
    -180,
    -85.60903777459771
  ]
}, k$ = {
  objects: S$,
  arcs: E$,
  transform: I$
};
function jm() {
  const { theme: e } = $m();
  return h.useMemo(() => {
    const t = getComputedStyle(document.querySelector("lawvn-capability-host") ?? document.documentElement), r = (n, i = 1) => `rgb(${t.getPropertyValue(`--${n}`).trim()} / ${i})`;
    return {
      accent: r("accent"),
      accentSoft: r("accent", 0.35),
      danger: r("danger"),
      success: r("success"),
      info: r("info"),
      warn: r("warn"),
      muted: r("muted"),
      subtle: r("subtle"),
      line: r("line"),
      card: r("card2"),
      fg: r("fg"),
      c: r
    };
  }, [e]);
}
function V1({ active: e, payload: t, label: r, labelFormatter: n, valueFormatter: i }) {
  return !e || !(t != null && t.length) ? null : /* @__PURE__ */ N.jsxs("div", { className: "min-w-[150px] rounded-lg border border-line bg-card2/95 px-3 py-2 text-xs shadow-xl backdrop-blur", children: [
    /* @__PURE__ */ N.jsxs("div", { className: "mb-1.5 flex items-center gap-1.5 text-fg", children: [
      /* @__PURE__ */ N.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-accent" }),
      r !== void 0 ? n ? n(r) : String(r) : ""
    ] }),
    t.map((a) => /* @__PURE__ */ N.jsxs("div", { className: "flex items-center justify-between gap-4 py-0.5", children: [
      /* @__PURE__ */ N.jsx("span", { className: "text-muted", children: a.name }),
      /* @__PURE__ */ N.jsx("span", { className: "text-fg", children: typeof a.value == "number" ? i ? i(a.value) : Ni(a.value) : a.value })
    ] }, String(a.dataKey ?? a.name)))
  ] });
}
function D$({
  data: e,
  range: t,
  height: r = 290
}) {
  const n = jm(), i = (s) => {
    const c = new Date(s);
    return t === "24h" ? c.toLocaleTimeString(void 0, { hour: "2-digit" }) : c.toLocaleDateString(void 0, { month: "short", day: "numeric" });
  }, a = (s) => {
    const c = new Date(s);
    return t === "24h" ? c.toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : c.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
  }, o = Math.max(1, ...e.map((s) => s.alerts)), l = Math.max(1, ...e.map((s) => Math.max(s.incidents, s.actions, s.blocked))), u = e.map((s) => ({ ...s, histo: s.alerts }));
  return /* @__PURE__ */ N.jsx(rc, { width: "100%", height: r, children: /* @__PURE__ */ N.jsxs(dm, { data: u, margin: { top: 10, right: 8, left: -8, bottom: 0 }, children: [
    /* @__PURE__ */ N.jsxs("defs", { children: [
      /* @__PURE__ */ N.jsxs("linearGradient", { id: "gAlerts", x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ N.jsx("stop", { offset: "0%", stopColor: n.accent, stopOpacity: 0.32 }),
        /* @__PURE__ */ N.jsx("stop", { offset: "100%", stopColor: n.accent, stopOpacity: 0 })
      ] }),
      /* @__PURE__ */ N.jsx("pattern", { id: "dots", width: "10", height: "10", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ N.jsx("circle", { cx: "1", cy: "1", r: "0.8", fill: n.c("muted", 0.18) }) })
    ] }),
    /* @__PURE__ */ N.jsx(M1, { stroke: "url(#dots)", vertical: !1, horizontal: !1, fill: "url(#dots)" }),
    /* @__PURE__ */ N.jsx(W1, { dataKey: "ts", tickFormatter: i, tick: { fill: n.subtle, fontSize: 11 }, axisLine: !1, tickLine: !1, minTickGap: 24 }),
    /* @__PURE__ */ N.jsx(mi, { yAxisId: "a", tick: { fill: n.subtle, fontSize: 11 }, axisLine: !1, tickLine: !1, tickFormatter: (s) => Ni(s), width: 44 }),
    /* @__PURE__ */ N.jsx(mi, { yAxisId: "h", hide: !0, domain: [0, o * 4] }),
    /* @__PURE__ */ N.jsx(mi, { yAxisId: "b", hide: !0, orientation: "right", domain: [0, l * 2.4] }),
    /* @__PURE__ */ N.jsx(
      p1,
      {
        cursor: { stroke: n.c("fg", 0.25), strokeDasharray: "3 3" },
        content: /* @__PURE__ */ N.jsx(V1, { labelFormatter: a })
      }
    ),
    /* @__PURE__ */ N.jsx(H5, { yAxisId: "h", dataKey: "histo", name: "volume", barSize: 2, fill: n.c("muted", 0.28), isAnimationActive: !1, legendType: "none", tooltipType: "none" }),
    /* @__PURE__ */ N.jsx(L1, { yAxisId: "a", type: "linear", dataKey: "alerts", name: "Alerts", stroke: n.accent, strokeWidth: 1.6, fill: "url(#gAlerts)", activeDot: { r: 5, fill: n.accent, stroke: n.c("accent", 0.35), strokeWidth: 6 } }),
    /* @__PURE__ */ N.jsx(hi, { yAxisId: "b", type: "linear", dataKey: "incidents", name: "Incidents", stroke: n.danger, strokeOpacity: 0.85, strokeWidth: 1.2, dot: !1 }),
    /* @__PURE__ */ N.jsx(hi, { yAxisId: "b", type: "linear", dataKey: "actions", name: "Actions", stroke: n.info, strokeOpacity: 0.85, strokeWidth: 1.2, dot: !1 }),
    /* @__PURE__ */ N.jsx(hi, { yAxisId: "b", type: "linear", dataKey: "blocked", name: "Contained", stroke: n.success, strokeOpacity: 0.85, strokeWidth: 1.1, dot: !1, strokeDasharray: "4 3" })
  ] }) });
}
function $$({ items: e }) {
  return /* @__PURE__ */ N.jsx("div", { className: "flex flex-wrap items-center gap-4 text-sm text-muted", children: e.map((t) => /* @__PURE__ */ N.jsxs("span", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ N.jsxs("svg", { width: "22", height: "10", children: [
      /* @__PURE__ */ N.jsx("line", { x1: "0", y1: "5", x2: "22", y2: "5", stroke: t.color, strokeWidth: "1.6" }),
      /* @__PURE__ */ N.jsx("circle", { cx: "11", cy: "5", r: "3.2", fill: "rgb(var(--card))", stroke: t.color, strokeWidth: "1.6" })
    ] }),
    t.label
  ] }, t.label)) });
}
function N$({
  series: e,
  height: t = 220,
  valueFormatter: r,
  area: n = !0
}) {
  const i = jm(), a = h.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const u of e)
      for (const s of u.points) {
        const c = l.get(s.ts) ?? { ts: s.ts };
        c[u.key] = s.value, l.set(s.ts, c);
      }
    return [...l.values()].sort((u, s) => String(u.ts).localeCompare(String(s.ts)));
  }, [e]), o = (l) => new Date(l).toLocaleString(void 0, { month: "short", day: "numeric", hour: a.length > 30 ? void 0 : "2-digit" });
  return /* @__PURE__ */ N.jsx(rc, { width: "100%", height: t, children: /* @__PURE__ */ N.jsxs(dm, { data: a, margin: { top: 8, right: 8, left: -8, bottom: 0 }, children: [
    /* @__PURE__ */ N.jsx("defs", { children: e.map((l) => /* @__PURE__ */ N.jsxs("linearGradient", { id: `g-${l.key}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
      /* @__PURE__ */ N.jsx("stop", { offset: "0%", stopColor: l.color, stopOpacity: 0.25 }),
      /* @__PURE__ */ N.jsx("stop", { offset: "100%", stopColor: l.color, stopOpacity: 0 })
    ] }, l.key)) }),
    /* @__PURE__ */ N.jsx(M1, { stroke: i.c("line", 0.8), vertical: !1 }),
    /* @__PURE__ */ N.jsx(W1, { dataKey: "ts", tickFormatter: o, tick: { fill: i.subtle, fontSize: 11 }, axisLine: !1, tickLine: !1, minTickGap: 28 }),
    /* @__PURE__ */ N.jsx(mi, { tick: { fill: i.subtle, fontSize: 11 }, axisLine: !1, tickLine: !1, width: 48, tickFormatter: (l) => r ? r(l) : Ni(l) }),
    /* @__PURE__ */ N.jsx(p1, { content: /* @__PURE__ */ N.jsx(V1, { labelFormatter: (l) => new Date(l).toLocaleString(), valueFormatter: r }) }),
    e.map(
      (l) => n ? /* @__PURE__ */ N.jsx(L1, { type: "monotone", dataKey: l.key, name: l.label, stroke: l.color, strokeWidth: 1.6, fill: `url(#g-${l.key})` }, l.key) : /* @__PURE__ */ N.jsx(hi, { type: "monotone", dataKey: l.key, name: l.label, stroke: l.color, strokeWidth: 1.6, dot: !1 }, l.key)
    )
  ] }) });
}
function R$({
  data: e,
  height: t = 180,
  centerLabel: r,
  centerValue: n
}) {
  const i = e.reduce((a, o) => a + o.value, 0);
  return /* @__PURE__ */ N.jsxs("div", { className: "relative", style: { height: t }, children: [
    /* @__PURE__ */ N.jsx(rc, { width: "100%", height: "100%", children: /* @__PURE__ */ N.jsxs(TD, { children: [
      /* @__PURE__ */ N.jsx(v5, { data: i ? e : [{ name: "none", value: 1, color: "rgb(var(--line))" }], dataKey: "value", innerRadius: "68%", outerRadius: "92%", paddingAngle: i ? 2 : 0, stroke: "none", children: (i ? e : [{ color: "rgb(var(--line))" }]).map((a, o) => /* @__PURE__ */ N.jsx(ia, { fill: a.color }, o)) }),
      i > 0 && /* @__PURE__ */ N.jsx(p1, { content: /* @__PURE__ */ N.jsx(V1, {}) })
    ] }) }),
    /* @__PURE__ */ N.jsxs("div", { className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center", children: [
      /* @__PURE__ */ N.jsx("div", { className: "text-xl", children: n ?? Ni(i) }),
      r && /* @__PURE__ */ N.jsx("div", { className: "text-[11px] text-muted", children: r })
    ] })
  ] });
}
let Eu = null;
function C$() {
  if (!Eu) {
    const e = k$;
    Eu = P$(e, e.objects.countries);
  }
  return Eu;
}
function j$(e) {
  return /^[A-Za-z]{2}$/.test(e) ? String.fromCodePoint(...e.toUpperCase().split("").map((t) => 127462 + t.charCodeAt(0) - 65)) : "🌐";
}
function L$({ points: e, height: t = 340 }) {
  const [i, a] = h.useState(null), { projection: o, paths: l } = h.useMemo(() => {
    const f = C$(), d = b$().fitExtent(
      [
        [8, 8],
        [792, 412]
      ],
      { type: "Sphere" }
    ), v = o$(d);
    return { projection: d, paths: f.features.filter((p) => p.id !== "010").map((p) => v(p) ?? "") };
  }, []), u = Math.max(1, ...e.map((f) => f.value)), s = i ?? [...e].sort((f, d) => d.value - f.value)[0] ?? null, c = s ? o([s.lon, s.lat]) : null;
  return /* @__PURE__ */ N.jsxs("div", { className: "relative w-full", style: { height: t }, children: [
    /* @__PURE__ */ N.jsxs("svg", { viewBox: "0 0 800 420", className: "h-full w-full", preserveAspectRatio: "xMidYMid meet", children: [
      /* @__PURE__ */ N.jsxs("defs", { children: [
        /* @__PURE__ */ N.jsx("pattern", { id: "landDots", width: "5", height: "5", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ N.jsx("circle", { cx: "2.5", cy: "2.5", r: "1", fill: "rgb(var(--muted) / 0.35)" }) }),
        /* @__PURE__ */ N.jsxs("radialGradient", { id: "dotGlow", children: [
          /* @__PURE__ */ N.jsx("stop", { offset: "0%", stopColor: "rgb(var(--accent))", stopOpacity: "0.9" }),
          /* @__PURE__ */ N.jsx("stop", { offset: "45%", stopColor: "rgb(var(--accent))", stopOpacity: "0.35" }),
          /* @__PURE__ */ N.jsx("stop", { offset: "100%", stopColor: "rgb(var(--accent))", stopOpacity: "0" })
        ] })
      ] }),
      /* @__PURE__ */ N.jsxs("g", { children: [
        l.map((f, d) => /* @__PURE__ */ N.jsx("path", { d: f, fill: "rgb(var(--card2))", stroke: "rgb(var(--line))", strokeWidth: 0.5 }, d)),
        l.map((f, d) => /* @__PURE__ */ N.jsx("path", { d: f, fill: "url(#landDots)" }, `p${d}`))
      ] }),
      e.map((f) => {
        const d = o([f.lon, f.lat]);
        if (!d) return null;
        const v = 3 + f.value / u * 5;
        return /* @__PURE__ */ N.jsxs("g", { onMouseEnter: () => a(f), onMouseLeave: () => a(null), className: "cursor-pointer", children: [
          /* @__PURE__ */ N.jsx("circle", { cx: d[0], cy: d[1], r: v * 3.2, fill: "url(#dotGlow)" }),
          /* @__PURE__ */ N.jsx("circle", { cx: d[0], cy: d[1], r: v * 0.55, fill: "rgb(var(--accent))" })
        ] }, f.key);
      })
    ] }),
    s && c && /* @__PURE__ */ N.jsxs(
      "div",
      {
        className: "pointer-events-none absolute w-[150px] rounded-lg border border-line bg-card2/90 p-2.5 text-xs shadow-xl backdrop-blur",
        style: {
          left: `clamp(0px, calc(${c[0] / 800 * 100}% - 75px), calc(100% - 150px))`,
          top: `clamp(0px, calc(${c[1] / 420 * 100}% - 86px), calc(100% - 80px))`
        },
        children: [
          /* @__PURE__ */ N.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ N.jsxs("span", { className: "flex items-center gap-1.5 text-fg", children: [
              /* @__PURE__ */ N.jsx("span", { className: "text-base leading-none", children: j$(s.flag ?? s.key) }),
              /* @__PURE__ */ N.jsx("span", { className: "max-w-[90px] truncate", children: s.label })
            ] }),
            /* @__PURE__ */ N.jsx("span", { className: "text-success", children: "↗" })
          ] }),
          /* @__PURE__ */ N.jsxs("div", { className: "mt-2 flex items-baseline justify-between", children: [
            /* @__PURE__ */ N.jsxs("span", { children: [
              /* @__PURE__ */ N.jsx("span", { className: "text-sm text-fg", children: Ni(s.value) }),
              " ",
              /* @__PURE__ */ N.jsx("span", { className: "text-[10px] text-muted", children: "attacks" })
            ] }),
            s.pct !== void 0 && /* @__PURE__ */ N.jsxs("span", { className: "text-fg", children: [
              s.pct.toFixed(0),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ N.jsx("div", { className: "mt-1.5 h-1 overflow-hidden rounded-full bg-line", children: /* @__PURE__ */ N.jsx("div", { className: "h-full rounded-full bg-info", style: { width: `${Math.min(100, s.value / u * 100)}%` } }) })
        ]
      }
    )
  ] });
}
export {
  R$ as D,
  $$ as L,
  N$ as S,
  D$ as T,
  L$ as W,
  jm as u
};
