import { c as De, ab as on, X as hr, j as x, a as V, r as we, W as pr, ac as qn, T as Vi, l as qi } from "./capabilities-Bzo_5_2m.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mr = {
  name: "arrow-down",
  size: 24,
  node: [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
  ]
};
mr.node;
const dr = De(mr);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gr = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
gr.node;
const xr = De(gr);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yr = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
yr.node;
const kr = De(yr);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const br = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
br.node;
const Wi = De(br);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wr = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
wr.node;
const Xi = De(wr);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sr = {
  name: "inbox",
  size: 24,
  node: [
    ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12", key: "o97t9d" }],
    [
      "path",
      {
        d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
        key: "oot6mr"
      }
    ]
  ]
};
Sr.node;
const Yi = De(Sr);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cr = {
  name: "loader-circle",
  size: 24,
  node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  aliases: ["loader-2"]
};
Cr.node;
const Er = De(Cr);
function Qi(e, n) {
  const t = {};
  return (e[e.length - 1] === "" ? [...e, ""] : e).join(
    (t.padRight ? " " : "") + "," + (t.padLeft === !1 ? "" : " ")
  ).trim();
}
const Gi = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, Ji = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, Ki = {};
function gt(e, n) {
  return (Ki.jsx ? Ji : Gi).test(e);
}
const Zi = /[ \t\n\f\r]/g;
function el(e) {
  return typeof e == "object" ? e.type === "text" ? xt(e.value) : !1 : xt(e);
}
function xt(e) {
  return e.replace(Zi, "") === "";
}
class Qe {
  /**
   * @param {SchemaType['property']} property
   *   Property.
   * @param {SchemaType['normal']} normal
   *   Normal.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Schema.
   */
  constructor(n, t, r) {
    this.normal = t, this.property = n, r && (this.space = r);
  }
}
Qe.prototype.normal = {};
Qe.prototype.property = {};
Qe.prototype.space = void 0;
function vr(e, n) {
  const t = {}, r = {};
  for (const i of e)
    Object.assign(t, i.property), Object.assign(r, i.normal);
  return new Qe(t, r, n);
}
function zn(e) {
  return e.toLowerCase();
}
class te {
  /**
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @returns
   *   Info.
   */
  constructor(n, t) {
    this.attribute = t, this.property = n;
  }
}
te.prototype.attribute = "";
te.prototype.booleanish = !1;
te.prototype.boolean = !1;
te.prototype.commaOrSpaceSeparated = !1;
te.prototype.commaSeparated = !1;
te.prototype.defined = !1;
te.prototype.mustUseProperty = !1;
te.prototype.number = !1;
te.prototype.overloadedBoolean = !1;
te.prototype.property = "";
te.prototype.spaceSeparated = !1;
te.prototype.space = void 0;
let nl = 0;
const N = Ne(), Y = Ne(), Ln = Ne(), C = Ne(), $ = Ne(), Te = Ne(), ie = Ne();
function Ne() {
  return 2 ** ++nl;
}
const Fn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  boolean: N,
  booleanish: Y,
  commaOrSpaceSeparated: ie,
  commaSeparated: Te,
  number: C,
  overloadedBoolean: Ln,
  spaceSeparated: $
}, Symbol.toStringTag, { value: "Module" })), xn = (
  /** @type {ReadonlyArray<keyof typeof types>} */
  Object.keys(Fn)
);
class Wn extends te {
  /**
   * @constructor
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @param {number | null | undefined} [mask]
   *   Mask.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Info.
   */
  constructor(n, t, r, i) {
    let o = -1;
    if (super(n, t), yt(this, "space", i), typeof r == "number")
      for (; ++o < xn.length; ) {
        const l = xn[o];
        yt(this, xn[o], (r & Fn[l]) === Fn[l]);
      }
  }
}
Wn.prototype.defined = !0;
function yt(e, n, t) {
  t && (e[n] = t);
}
function Re(e) {
  const n = {}, t = {};
  for (const [r, i] of Object.entries(e.properties)) {
    const o = new Wn(
      r,
      e.transform(e.attributes || {}, r),
      i,
      e.space
    );
    e.mustUseProperty && e.mustUseProperty.includes(r) && (o.mustUseProperty = !0), n[r] = o, t[zn(r)] = r, t[zn(o.attribute)] = r;
  }
  return new Qe(n, t, e.space);
}
const Ir = Re({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: Y,
    ariaAutoComplete: null,
    ariaBusy: Y,
    ariaChecked: Y,
    ariaColCount: C,
    ariaColIndex: C,
    ariaColSpan: C,
    ariaControls: $,
    ariaCurrent: null,
    ariaDescribedBy: $,
    ariaDetails: null,
    ariaDisabled: Y,
    ariaDropEffect: $,
    ariaErrorMessage: null,
    ariaExpanded: Y,
    ariaFlowTo: $,
    ariaGrabbed: Y,
    ariaHasPopup: null,
    ariaHidden: Y,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: $,
    ariaLevel: C,
    ariaLive: null,
    ariaModal: Y,
    ariaMultiLine: Y,
    ariaMultiSelectable: Y,
    ariaOrientation: null,
    ariaOwns: $,
    ariaPlaceholder: null,
    ariaPosInSet: C,
    ariaPressed: Y,
    ariaReadOnly: Y,
    ariaRelevant: null,
    ariaRequired: Y,
    ariaRoleDescription: $,
    ariaRowCount: C,
    ariaRowIndex: C,
    ariaRowSpan: C,
    ariaSelected: Y,
    ariaSetSize: C,
    ariaSort: null,
    ariaValueMax: C,
    ariaValueMin: C,
    ariaValueNow: C,
    ariaValueText: null,
    role: null
  },
  transform(e, n) {
    return n === "role" ? n : "aria-" + n.slice(4).toLowerCase();
  }
});
function Ar(e, n) {
  return n in e ? e[n] : n;
}
function Tr(e, n) {
  return Ar(e, n.toLowerCase());
}
const tl = Re({
  attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
  },
  mustUseProperty: ["checked", "multiple", "muted", "selected"],
  properties: {
    // Standard Properties.
    abbr: null,
    accept: Te,
    acceptCharset: $,
    accessKey: $,
    action: null,
    allow: null,
    allowFullScreen: N,
    allowPaymentRequest: N,
    allowUserMedia: N,
    alpha: N,
    alt: null,
    as: null,
    async: N,
    autoCapitalize: null,
    autoComplete: $,
    autoFocus: N,
    autoPlay: N,
    blocking: $,
    capture: null,
    charSet: null,
    checked: N,
    cite: null,
    className: $,
    closedBy: null,
    colorSpace: null,
    cols: C,
    colSpan: C,
    command: null,
    commandFor: null,
    content: null,
    contentEditable: Y,
    controls: N,
    controlsList: $,
    coords: C | Te,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: N,
    defer: N,
    dir: null,
    dirName: null,
    disabled: N,
    download: Ln,
    draggable: Y,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: N,
    formTarget: null,
    headers: $,
    height: C,
    hidden: Ln,
    high: C,
    href: null,
    hrefLang: null,
    htmlFor: $,
    httpEquiv: $,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: N,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: N,
    itemId: null,
    itemProp: $,
    itemRef: $,
    itemScope: N,
    itemType: $,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: N,
    low: C,
    manifest: null,
    max: null,
    maxLength: C,
    media: null,
    method: null,
    min: null,
    minLength: C,
    multiple: N,
    muted: N,
    name: null,
    nonce: null,
    noModule: N,
    noValidate: N,
    onAbort: null,
    onAfterPrint: null,
    onAuxClick: null,
    onBeforeMatch: null,
    onBeforePrint: null,
    onBeforeToggle: null,
    onBeforeUnload: null,
    onBlur: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onContextLost: null,
    onContextMenu: null,
    onContextRestored: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFormData: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLanguageChange: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadEnd: null,
    onLoadStart: null,
    onMessage: null,
    onMessageError: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRejectionHandled: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onScrollEnd: null,
    onSecurityPolicyViolation: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onSlotChange: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnhandledRejection: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onWheel: null,
    open: N,
    optimum: C,
    pattern: null,
    ping: $,
    placeholder: null,
    playsInline: N,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: N,
    referrerPolicy: null,
    rel: $,
    required: N,
    reversed: N,
    rows: C,
    rowSpan: C,
    sandbox: $,
    scope: null,
    scoped: N,
    seamless: N,
    selected: N,
    shadowRootClonable: N,
    shadowRootCustomElementRegistry: N,
    shadowRootDelegatesFocus: N,
    shadowRootMode: null,
    shadowRootSerializable: N,
    shape: null,
    size: C,
    sizes: null,
    slot: null,
    span: C,
    spellCheck: Y,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: C,
    step: null,
    style: null,
    tabIndex: C,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: N,
    useMap: null,
    value: Y,
    width: C,
    wrap: null,
    writingSuggestions: null,
    // Legacy.
    // See: https://html.spec.whatwg.org/#other-elements,-attributes-and-apis
    align: null,
    // Several. Use CSS `text-align` instead,
    aLink: null,
    // `<body>`. Use CSS `a:active {color}` instead
    archive: $,
    // `<object>`. List of URIs to archives
    axis: null,
    // `<td>` and `<th>`. Use `scope` on `<th>`
    background: null,
    // `<body>`. Use CSS `background-image` instead
    bgColor: null,
    // `<body>` and table elements. Use CSS `background-color` instead
    border: C,
    // `<table>`. Use CSS `border-width` instead,
    borderColor: null,
    // `<table>`. Use CSS `border-color` instead,
    bottomMargin: C,
    // `<body>`
    cellPadding: null,
    // `<table>`
    cellSpacing: null,
    // `<table>`
    char: null,
    // Several table elements. When `align=char`, sets the character to align on
    charOff: null,
    // Several table elements. When `char`, offsets the alignment
    classId: null,
    // `<object>`
    clear: null,
    // `<br>`. Use CSS `clear` instead
    code: null,
    // `<object>`
    codeBase: null,
    // `<object>`
    codeType: null,
    // `<object>`
    color: null,
    // `<font>` and `<hr>`. Use CSS instead
    compact: N,
    // Lists. Use CSS to reduce space between items instead
    declare: N,
    // `<object>`
    event: null,
    // `<script>`
    face: null,
    // `<font>`. Use CSS instead
    frame: null,
    // `<table>`
    frameBorder: null,
    // `<iframe>`. Use CSS `border` instead
    hSpace: C,
    // `<img>` and `<object>`
    leftMargin: C,
    // `<body>`
    link: null,
    // `<body>`. Use CSS `a:link {color: *}` instead
    longDesc: null,
    // `<frame>`, `<iframe>`, and `<img>`. Use an `<a>`
    lowSrc: null,
    // `<img>`. Use a `<picture>`
    marginHeight: C,
    // `<body>`
    marginWidth: C,
    // `<body>`
    noResize: N,
    // `<frame>`
    noHref: N,
    // `<area>`. Use no href instead of an explicit `nohref`
    noShade: N,
    // `<hr>`. Use background-color and height instead of borders
    noWrap: N,
    // `<td>` and `<th>`
    object: null,
    // `<applet>`
    profile: null,
    // `<head>`
    prompt: null,
    // `<isindex>`
    rev: null,
    // `<link>`
    rightMargin: C,
    // `<body>`
    rules: null,
    // `<table>`
    scheme: null,
    // `<meta>`
    scrolling: Y,
    // `<frame>`. Use overflow in the child context
    standby: null,
    // `<object>`
    summary: null,
    // `<table>`
    text: null,
    // `<body>`. Use CSS `color` instead
    topMargin: C,
    // `<body>`
    valueType: null,
    // `<param>`
    version: null,
    // `<html>`. Use a doctype.
    vAlign: null,
    // Several. Use CSS `vertical-align` instead
    vLink: null,
    // `<body>`. Use CSS `a:visited {color}` instead
    vSpace: C,
    // `<img>` and `<object>`
    // Non-standard Properties.
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    credentialless: N,
    disablePictureInPicture: N,
    disableRemotePlayback: N,
    exportParts: Te,
    part: $,
    prefix: null,
    property: null,
    results: C,
    security: null,
    unselectable: null
  },
  space: "html",
  transform: Tr
}), rl = Re({
  attributes: {
    accentHeight: "accent-height",
    alignmentBaseline: "alignment-baseline",
    arabicForm: "arabic-form",
    baselineShift: "baseline-shift",
    capHeight: "cap-height",
    className: "class",
    clipPath: "clip-path",
    clipRule: "clip-rule",
    colorInterpolation: "color-interpolation",
    colorInterpolationFilters: "color-interpolation-filters",
    colorProfile: "color-profile",
    colorRendering: "color-rendering",
    crossOrigin: "crossorigin",
    dataType: "datatype",
    dominantBaseline: "dominant-baseline",
    enableBackground: "enable-background",
    fillOpacity: "fill-opacity",
    fillRule: "fill-rule",
    floodColor: "flood-color",
    floodOpacity: "flood-opacity",
    fontFamily: "font-family",
    fontSize: "font-size",
    fontSizeAdjust: "font-size-adjust",
    fontStretch: "font-stretch",
    fontStyle: "font-style",
    fontVariant: "font-variant",
    fontWeight: "font-weight",
    glyphName: "glyph-name",
    glyphOrientationHorizontal: "glyph-orientation-horizontal",
    glyphOrientationVertical: "glyph-orientation-vertical",
    hrefLang: "hreflang",
    horizAdvX: "horiz-adv-x",
    horizOriginX: "horiz-origin-x",
    horizOriginY: "horiz-origin-y",
    imageRendering: "image-rendering",
    letterSpacing: "letter-spacing",
    lightingColor: "lighting-color",
    markerEnd: "marker-end",
    markerMid: "marker-mid",
    markerStart: "marker-start",
    maskType: "mask-type",
    navDown: "nav-down",
    navDownLeft: "nav-down-left",
    navDownRight: "nav-down-right",
    navLeft: "nav-left",
    navNext: "nav-next",
    navPrev: "nav-prev",
    navRight: "nav-right",
    navUp: "nav-up",
    navUpLeft: "nav-up-left",
    navUpRight: "nav-up-right",
    onAbort: "onabort",
    onActivate: "onactivate",
    onAfterPrint: "onafterprint",
    onBeforePrint: "onbeforeprint",
    onBegin: "onbegin",
    onCancel: "oncancel",
    onCanPlay: "oncanplay",
    onCanPlayThrough: "oncanplaythrough",
    onChange: "onchange",
    onClick: "onclick",
    onClose: "onclose",
    onCopy: "oncopy",
    onCueChange: "oncuechange",
    onCut: "oncut",
    onDblClick: "ondblclick",
    onDrag: "ondrag",
    onDragEnd: "ondragend",
    onDragEnter: "ondragenter",
    onDragExit: "ondragexit",
    onDragLeave: "ondragleave",
    onDragOver: "ondragover",
    onDragStart: "ondragstart",
    onDrop: "ondrop",
    onDurationChange: "ondurationchange",
    onEmptied: "onemptied",
    onEnd: "onend",
    onEnded: "onended",
    onError: "onerror",
    onFocus: "onfocus",
    onFocusIn: "onfocusin",
    onFocusOut: "onfocusout",
    onHashChange: "onhashchange",
    onInput: "oninput",
    onInvalid: "oninvalid",
    onKeyDown: "onkeydown",
    onKeyPress: "onkeypress",
    onKeyUp: "onkeyup",
    onLoad: "onload",
    onLoadedData: "onloadeddata",
    onLoadedMetadata: "onloadedmetadata",
    onLoadStart: "onloadstart",
    onMessage: "onmessage",
    onMouseDown: "onmousedown",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseMove: "onmousemove",
    onMouseOut: "onmouseout",
    onMouseOver: "onmouseover",
    onMouseUp: "onmouseup",
    onMouseWheel: "onmousewheel",
    onOffline: "onoffline",
    onOnline: "ononline",
    onPageHide: "onpagehide",
    onPageShow: "onpageshow",
    onPaste: "onpaste",
    onPause: "onpause",
    onPlay: "onplay",
    onPlaying: "onplaying",
    onPopState: "onpopstate",
    onProgress: "onprogress",
    onRateChange: "onratechange",
    onRepeat: "onrepeat",
    onReset: "onreset",
    onResize: "onresize",
    onScroll: "onscroll",
    onSeeked: "onseeked",
    onSeeking: "onseeking",
    onSelect: "onselect",
    onShow: "onshow",
    onStalled: "onstalled",
    onStorage: "onstorage",
    onSubmit: "onsubmit",
    onSuspend: "onsuspend",
    onTimeUpdate: "ontimeupdate",
    onToggle: "ontoggle",
    onUnload: "onunload",
    onVolumeChange: "onvolumechange",
    onWaiting: "onwaiting",
    onZoom: "onzoom",
    overlinePosition: "overline-position",
    overlineThickness: "overline-thickness",
    paintOrder: "paint-order",
    panose1: "panose-1",
    pointerEvents: "pointer-events",
    referrerPolicy: "referrerpolicy",
    renderingIntent: "rendering-intent",
    shapeRendering: "shape-rendering",
    stopColor: "stop-color",
    stopOpacity: "stop-opacity",
    strikethroughPosition: "strikethrough-position",
    strikethroughThickness: "strikethrough-thickness",
    strokeDashArray: "stroke-dasharray",
    strokeDashOffset: "stroke-dashoffset",
    strokeLineCap: "stroke-linecap",
    strokeLineJoin: "stroke-linejoin",
    strokeMiterLimit: "stroke-miterlimit",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    tabIndex: "tabindex",
    textAnchor: "text-anchor",
    textDecoration: "text-decoration",
    textRendering: "text-rendering",
    transformOrigin: "transform-origin",
    typeOf: "typeof",
    underlinePosition: "underline-position",
    underlineThickness: "underline-thickness",
    unicodeBidi: "unicode-bidi",
    unicodeRange: "unicode-range",
    unitsPerEm: "units-per-em",
    vAlphabetic: "v-alphabetic",
    vHanging: "v-hanging",
    vIdeographic: "v-ideographic",
    vMathematical: "v-mathematical",
    vectorEffect: "vector-effect",
    vertAdvY: "vert-adv-y",
    vertOriginX: "vert-origin-x",
    vertOriginY: "vert-origin-y",
    wordSpacing: "word-spacing",
    writingMode: "writing-mode",
    xHeight: "x-height",
    // These were camelcased in Tiny. Now lowercased in SVG 2
    playbackOrder: "playbackorder",
    timelineBegin: "timelinebegin"
  },
  properties: {
    about: ie,
    accentHeight: C,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: C,
    amplitude: C,
    arabicForm: null,
    ascent: C,
    attributeName: null,
    attributeType: null,
    azimuth: C,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: C,
    by: null,
    calcMode: null,
    capHeight: C,
    className: $,
    clip: null,
    clipPath: null,
    clipPathUnits: null,
    clipRule: null,
    color: null,
    colorInterpolation: null,
    colorInterpolationFilters: null,
    colorProfile: null,
    colorRendering: null,
    content: null,
    contentScriptType: null,
    contentStyleType: null,
    crossOrigin: null,
    cursor: null,
    cx: null,
    cy: null,
    d: null,
    dataType: null,
    defaultAction: null,
    descent: C,
    diffuseConstant: C,
    direction: null,
    display: null,
    dur: null,
    divisor: C,
    dominantBaseline: null,
    download: N,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: C,
    enableBackground: null,
    end: null,
    event: null,
    exponent: C,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: C,
    fillRule: null,
    filter: null,
    filterRes: null,
    filterUnits: null,
    floodColor: null,
    floodOpacity: null,
    focusable: null,
    focusHighlight: null,
    fontFamily: null,
    fontSize: null,
    fontSizeAdjust: null,
    fontStretch: null,
    fontStyle: null,
    fontVariant: null,
    fontWeight: null,
    format: null,
    fr: null,
    from: null,
    fx: null,
    fy: null,
    g1: Te,
    g2: Te,
    glyphName: Te,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: C,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: C,
    horizOriginX: C,
    horizOriginY: C,
    id: null,
    ideographic: C,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: C,
    k: C,
    k1: C,
    k2: C,
    k3: C,
    k4: C,
    kernelMatrix: ie,
    kernelUnitLength: null,
    keyPoints: null,
    // SEMI_COLON_SEPARATED
    keySplines: null,
    // SEMI_COLON_SEPARATED
    keyTimes: null,
    // SEMI_COLON_SEPARATED
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: C,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskType: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: C,
    mediaTime: null,
    method: null,
    min: null,
    mode: null,
    name: null,
    navDown: null,
    navDownLeft: null,
    navDownRight: null,
    navLeft: null,
    navNext: null,
    navPrev: null,
    navRight: null,
    navUp: null,
    navUpLeft: null,
    navUpRight: null,
    numOctaves: null,
    observer: null,
    offset: null,
    onAbort: null,
    onActivate: null,
    onAfterPrint: null,
    onBeforePrint: null,
    onBegin: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnd: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFocusIn: null,
    onFocusOut: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadStart: null,
    onMessage: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onMouseWheel: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRepeat: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onShow: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onZoom: null,
    opacity: null,
    operator: null,
    order: null,
    orient: null,
    orientation: null,
    origin: null,
    overflow: null,
    overlay: null,
    overlinePosition: C,
    overlineThickness: C,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: C,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: $,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: C,
    pointsAtY: C,
    pointsAtZ: C,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: ie,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: ie,
    rev: ie,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: ie,
    requiredFeatures: ie,
    requiredFonts: ie,
    requiredFormats: ie,
    resource: null,
    restart: null,
    result: null,
    rotate: null,
    rx: null,
    ry: null,
    scale: null,
    seed: null,
    shapeRendering: null,
    side: null,
    slope: null,
    snapshotTime: null,
    specularConstant: C,
    specularExponent: C,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: C,
    strikethroughThickness: C,
    string: null,
    stroke: null,
    strokeDashArray: ie,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: C,
    strokeOpacity: C,
    strokeWidth: null,
    style: null,
    surfaceScale: C,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: ie,
    tabIndex: C,
    tableValues: null,
    target: null,
    targetX: C,
    targetY: C,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: ie,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: C,
    underlineThickness: C,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: C,
    values: null,
    vAlphabetic: C,
    vMathematical: C,
    vectorEffect: null,
    vHanging: C,
    vIdeographic: C,
    version: null,
    vertAdvY: C,
    vertOriginX: C,
    vertOriginY: C,
    viewBox: null,
    viewTarget: null,
    visibility: null,
    width: null,
    widths: null,
    wordSpacing: null,
    writingMode: null,
    x: null,
    x1: null,
    x2: null,
    xChannelSelector: null,
    xHeight: C,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
  },
  space: "svg",
  transform: Ar
}), Pr = Re({
  properties: {
    xLinkActuate: null,
    xLinkArcRole: null,
    xLinkHref: null,
    xLinkRole: null,
    xLinkShow: null,
    xLinkTitle: null,
    xLinkType: null
  },
  space: "xlink",
  transform(e, n) {
    return "xlink:" + n.slice(5).toLowerCase();
  }
}), Dr = Re({
  attributes: { xmlnsxlink: "xmlns:xlink" },
  properties: { xmlnsXLink: null, xmlns: null },
  space: "xmlns",
  transform: Tr
}), Nr = Re({
  properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
  space: "xml",
  transform(e, n) {
    return "xml:" + n.slice(3).toLowerCase();
  }
}), il = {
  classId: "classID",
  dataType: "datatype",
  itemId: "itemID",
  strokeDashArray: "strokeDasharray",
  strokeDashOffset: "strokeDashoffset",
  strokeLineCap: "strokeLinecap",
  strokeLineJoin: "strokeLinejoin",
  strokeMiterLimit: "strokeMiterlimit",
  typeOf: "typeof",
  xLinkActuate: "xlinkActuate",
  xLinkArcRole: "xlinkArcrole",
  xLinkHref: "xlinkHref",
  xLinkRole: "xlinkRole",
  xLinkShow: "xlinkShow",
  xLinkTitle: "xlinkTitle",
  xLinkType: "xlinkType",
  xmlnsXLink: "xmlnsXlink"
}, ll = /[A-Z]/g, kt = /-[a-z]/g, ol = /^data[-\w.:]+$/i;
function al(e, n) {
  const t = zn(n);
  let r = n, i = te;
  if (t in e.normal)
    return e.property[e.normal[t]];
  if (t.length > 4 && t.slice(0, 4) === "data" && ol.test(n)) {
    if (n.charAt(4) === "-") {
      const o = n.slice(5).replace(kt, ul);
      r = "data" + o.charAt(0).toUpperCase() + o.slice(1);
    } else {
      const o = n.slice(4);
      if (!kt.test(o)) {
        let l = o.replace(ll, sl);
        l.charAt(0) !== "-" && (l = "-" + l), n = "data" + l;
      }
    }
    i = Wn;
  }
  return new i(r, n);
}
function sl(e) {
  return "-" + e.toLowerCase();
}
function ul(e) {
  return e.charAt(1).toUpperCase();
}
const cl = vr([Ir, tl, Pr, Dr, Nr], "html"), Xn = vr([Ir, rl, Pr, Dr, Nr], "svg");
function fl(e) {
  return e.join(" ").trim();
}
var Yn = {}, bt = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g, hl = /\n/g, pl = /^\s*/, ml = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/, dl = /^:\s*/, gl = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/, xl = /^[;\s]*/, yl = /^\s+|\s+$/g, kl = `
`, wt = "/", St = "*", Ae = "", bl = "comment", wl = "declaration";
function Sl(e, n) {
  if (typeof e != "string")
    throw new TypeError("First argument must be a string");
  if (!e) return [];
  n = n || {};
  var t = 1, r = 1;
  function i(g) {
    var y = g.match(hl);
    y && (t += y.length);
    var E = g.lastIndexOf(kl);
    r = ~E ? g.length - E : r + g.length;
  }
  function o() {
    var g = { line: t, column: r };
    return function(y) {
      return y.position = new l(g), u(), y;
    };
  }
  function l(g) {
    this.start = g, this.end = { line: t, column: r }, this.source = n.source;
  }
  l.prototype.content = e;
  function a(g) {
    var y = new Error(
      n.source + ":" + t + ":" + r + ": " + g
    );
    if (y.reason = g, y.filename = n.source, y.line = t, y.column = r, y.source = e, !n.silent) throw y;
  }
  function s(g) {
    var y = g.exec(e);
    if (y) {
      var E = y[0];
      return i(E), e = e.slice(E.length), y;
    }
  }
  function u() {
    s(pl);
  }
  function f(g) {
    var y;
    for (g = g || []; y = c(); )
      y !== !1 && g.push(y);
    return g;
  }
  function c() {
    var g = o();
    if (!(wt != e.charAt(0) || St != e.charAt(1))) {
      for (var y = 2; Ae != e.charAt(y) && (St != e.charAt(y) || wt != e.charAt(y + 1)); )
        ++y;
      if (y += 2, Ae === e.charAt(y - 1))
        return a("End of comment missing");
      var E = e.slice(2, y - 2);
      return r += 2, i(E), e = e.slice(y), r += 2, g({
        type: bl,
        comment: E
      });
    }
  }
  function p() {
    var g = o(), y = s(ml);
    if (y) {
      if (c(), !s(dl)) return a("property missing ':'");
      var E = s(gl), k = g({
        type: wl,
        property: Ct(y[0].replace(bt, Ae)),
        value: E ? Ct(E[0].replace(bt, Ae)) : Ae
      });
      return s(xl), k;
    }
  }
  function h() {
    var g = [];
    f(g);
    for (var y; y = p(); )
      y !== !1 && (g.push(y), f(g));
    return g;
  }
  return u(), h();
}
function Ct(e) {
  return e ? e.replace(yl, Ae) : Ae;
}
var Cl = Sl, El = on && on.__importDefault || function(e) {
  return e && e.__esModule ? e : { default: e };
};
Object.defineProperty(Yn, "__esModule", { value: !0 });
Yn.default = Il;
const vl = El(Cl);
function Il(e, n) {
  let t = null;
  if (!e || typeof e != "string")
    return t;
  const r = (0, vl.default)(e), i = typeof n == "function";
  return r.forEach((o) => {
    if (o.type !== "declaration")
      return;
    const { property: l, value: a } = o;
    i ? n(l, a, o) : a && (t = t || {}, t[l] = a);
  }), t;
}
var fn = {};
Object.defineProperty(fn, "__esModule", { value: !0 });
fn.camelCase = void 0;
var Al = /^--[a-zA-Z0-9_-]+$/, Tl = /-([a-z])/g, Pl = /^[^-]+$/, Dl = /^-(webkit|moz|ms|o|khtml)-/, Nl = /^-(ms)-/, zl = function(e) {
  return !e || Pl.test(e) || Al.test(e);
}, Ll = function(e, n) {
  return n.toUpperCase();
}, Et = function(e, n) {
  return "".concat(n, "-");
}, Fl = function(e, n) {
  return n === void 0 && (n = {}), zl(e) ? e : (e = e.toLowerCase(), n.reactCompat ? e = e.replace(Nl, Et) : e = e.replace(Dl, Et), e.replace(Tl, Ll));
};
fn.camelCase = Fl;
var jl = on && on.__importDefault || function(e) {
  return e && e.__esModule ? e : { default: e };
}, _l = jl(Yn), Rl = fn;
function jn(e, n) {
  var t = {};
  return !e || typeof e != "string" || (0, _l.default)(e, function(r, i) {
    r && i && (t[(0, Rl.camelCase)(r, n)] = i);
  }), t;
}
jn.default = jn;
var Ml = jn;
const Ol = /* @__PURE__ */ hr(Ml), zr = Lr("end"), Qn = Lr("start");
function Lr(e) {
  return n;
  function n(t) {
    const r = t && t.position && t.position[e] || {};
    if (typeof r.line == "number" && r.line > 0 && typeof r.column == "number" && r.column > 0)
      return {
        line: r.line,
        column: r.column,
        offset: typeof r.offset == "number" && r.offset > -1 ? r.offset : void 0
      };
  }
}
function Bl(e) {
  const n = Qn(e), t = zr(e);
  if (n && t)
    return { start: n, end: t };
}
function Ve(e) {
  return !e || typeof e != "object" ? "" : "position" in e || "type" in e ? vt(e.position) : "start" in e || "end" in e ? vt(e) : "line" in e || "column" in e ? _n(e) : "";
}
function _n(e) {
  return It(e && e.line) + ":" + It(e && e.column);
}
function vt(e) {
  return _n(e && e.start) + "-" + _n(e && e.end);
}
function It(e) {
  return e && typeof e == "number" ? e : 1;
}
class Z extends Error {
  /**
   * Create a message for `reason`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {Options | null | undefined} [options]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | Options | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns
   *   Instance of `VFileMessage`.
   */
  // eslint-disable-next-line complexity
  constructor(n, t, r) {
    super(), typeof t == "string" && (r = t, t = void 0);
    let i = "", o = {}, l = !1;
    if (t && ("line" in t && "column" in t ? o = { place: t } : "start" in t && "end" in t ? o = { place: t } : "type" in t ? o = {
      ancestors: [t],
      place: t.position
    } : o = { ...t }), typeof n == "string" ? i = n : !o.cause && n && (l = !0, i = n.message, o.cause = n), !o.ruleId && !o.source && typeof r == "string") {
      const s = r.indexOf(":");
      s === -1 ? o.ruleId = r : (o.source = r.slice(0, s), o.ruleId = r.slice(s + 1));
    }
    if (!o.place && o.ancestors && o.ancestors) {
      const s = o.ancestors[o.ancestors.length - 1];
      s && (o.place = s.position);
    }
    const a = o.place && "start" in o.place ? o.place.start : o.place;
    this.ancestors = o.ancestors || void 0, this.cause = o.cause || void 0, this.column = a ? a.column : void 0, this.fatal = void 0, this.file = "", this.message = i, this.line = a ? a.line : void 0, this.name = Ve(o.place) || "1:1", this.place = o.place || void 0, this.reason = this.message, this.ruleId = o.ruleId || void 0, this.source = o.source || void 0, this.stack = l && o.cause && typeof o.cause.stack == "string" ? o.cause.stack : "", this.actual = void 0, this.expected = void 0, this.note = void 0, this.url = void 0;
  }
}
Z.prototype.file = "";
Z.prototype.name = "";
Z.prototype.reason = "";
Z.prototype.message = "";
Z.prototype.stack = "";
Z.prototype.column = void 0;
Z.prototype.line = void 0;
Z.prototype.ancestors = void 0;
Z.prototype.cause = void 0;
Z.prototype.fatal = void 0;
Z.prototype.place = void 0;
Z.prototype.ruleId = void 0;
Z.prototype.source = void 0;
const Gn = {}.hasOwnProperty, Hl = /* @__PURE__ */ new Map(), Ul = /[A-Z]/g, $l = /* @__PURE__ */ new Set(["table", "tbody", "thead", "tfoot", "tr"]), Vl = /* @__PURE__ */ new Set(["td", "th"]), Fr = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
function ql(e, n) {
  if (!n || n.Fragment === void 0)
    throw new TypeError("Expected `Fragment` in options");
  const t = n.filePath || void 0;
  let r;
  if (n.development) {
    if (typeof n.jsxDEV != "function")
      throw new TypeError(
        "Expected `jsxDEV` in options when `development: true`"
      );
    r = Zl(t, n.jsxDEV);
  } else {
    if (typeof n.jsx != "function")
      throw new TypeError("Expected `jsx` in production options");
    if (typeof n.jsxs != "function")
      throw new TypeError("Expected `jsxs` in production options");
    r = Kl(t, n.jsx, n.jsxs);
  }
  const i = {
    Fragment: n.Fragment,
    ancestors: [],
    components: n.components || {},
    create: r,
    elementAttributeNameCase: n.elementAttributeNameCase || "react",
    evaluater: n.createEvaluater ? n.createEvaluater() : void 0,
    filePath: t,
    ignoreInvalidStyle: n.ignoreInvalidStyle || !1,
    passKeys: n.passKeys !== !1,
    passNode: n.passNode || !1,
    schema: n.space === "svg" ? Xn : cl,
    stylePropertyNameCase: n.stylePropertyNameCase || "dom",
    tableCellAlignToStyle: n.tableCellAlignToStyle !== !1
  }, o = jr(i, e, void 0);
  return o && typeof o != "string" ? o : i.create(
    e,
    i.Fragment,
    { children: o || void 0 },
    void 0
  );
}
function jr(e, n, t) {
  if (n.type === "element")
    return Wl(e, n, t);
  if (n.type === "mdxFlowExpression" || n.type === "mdxTextExpression")
    return Xl(e, n);
  if (n.type === "mdxJsxFlowElement" || n.type === "mdxJsxTextElement")
    return Ql(e, n, t);
  if (n.type === "mdxjsEsm")
    return Yl(e, n);
  if (n.type === "root")
    return Gl(e, n, t);
  if (n.type === "text")
    return Jl(e, n);
}
function Wl(e, n, t) {
  const r = e.schema;
  let i = r;
  n.tagName.toLowerCase() === "svg" && r.space === "html" && (i = Xn, e.schema = i), e.ancestors.push(n);
  const o = Rr(e, n.tagName, !1), l = eo(e, n);
  let a = Kn(e, n);
  return $l.has(n.tagName) && (a = a.filter(function(s) {
    return typeof s == "string" ? !el(s) : !0;
  })), _r(e, l, o, n), Jn(l, a), e.ancestors.pop(), e.schema = r, e.create(n, o, l, t);
}
function Xl(e, n) {
  if (n.data && n.data.estree && e.evaluater) {
    const r = n.data.estree.body[0];
    return r.type, /** @type {Child | undefined} */
    e.evaluater.evaluateExpression(r.expression);
  }
  Xe(e, n.position);
}
function Yl(e, n) {
  if (n.data && n.data.estree && e.evaluater)
    return (
      /** @type {Child | undefined} */
      e.evaluater.evaluateProgram(n.data.estree)
    );
  Xe(e, n.position);
}
function Ql(e, n, t) {
  const r = e.schema;
  let i = r;
  n.name === "svg" && r.space === "html" && (i = Xn, e.schema = i), e.ancestors.push(n);
  const o = n.name === null ? e.Fragment : Rr(e, n.name, !0), l = no(e, n), a = Kn(e, n);
  return _r(e, l, o, n), Jn(l, a), e.ancestors.pop(), e.schema = r, e.create(n, o, l, t);
}
function Gl(e, n, t) {
  const r = {};
  return Jn(r, Kn(e, n)), e.create(n, e.Fragment, r, t);
}
function Jl(e, n) {
  return n.value;
}
function _r(e, n, t, r) {
  typeof t != "string" && t !== e.Fragment && e.passNode && (n.node = r);
}
function Jn(e, n) {
  if (n.length > 0) {
    const t = n.length > 1 ? n : n[0];
    t && (e.children = t);
  }
}
function Kl(e, n, t) {
  return r;
  function r(i, o, l, a) {
    const u = Array.isArray(l.children) ? t : n;
    return a ? u(o, l, a) : u(o, l);
  }
}
function Zl(e, n) {
  return t;
  function t(r, i, o, l) {
    const a = Array.isArray(o.children), s = Qn(r);
    return n(
      i,
      o,
      l,
      a,
      {
        columnNumber: s ? s.column - 1 : void 0,
        fileName: e,
        lineNumber: s ? s.line : void 0
      },
      void 0
    );
  }
}
function eo(e, n) {
  const t = {};
  let r, i;
  for (i in n.properties)
    if (i !== "children" && Gn.call(n.properties, i)) {
      const o = to(e, i, n.properties[i]);
      if (o) {
        const [l, a] = o;
        e.tableCellAlignToStyle && l === "align" && typeof a == "string" && Vl.has(n.tagName) ? r = a : t[l] = a;
      }
    }
  if (r) {
    const o = (
      /** @type {Style} */
      t.style || (t.style = {})
    );
    o[e.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = r;
  }
  return t;
}
function no(e, n) {
  const t = {};
  for (const r of n.attributes)
    if (r.type === "mdxJsxExpressionAttribute")
      if (r.data && r.data.estree && e.evaluater) {
        const o = r.data.estree.body[0];
        o.type;
        const l = o.expression;
        l.type;
        const a = l.properties[0];
        a.type, Object.assign(
          t,
          e.evaluater.evaluateExpression(a.argument)
        );
      } else
        Xe(e, n.position);
    else {
      const i = r.name;
      let o;
      if (r.value && typeof r.value == "object")
        if (r.value.data && r.value.data.estree && e.evaluater) {
          const a = r.value.data.estree.body[0];
          a.type, o = e.evaluater.evaluateExpression(a.expression);
        } else
          Xe(e, n.position);
      else
        o = r.value === null ? !0 : r.value;
      t[i] = /** @type {Props[keyof Props]} */
      o;
    }
  return t;
}
function Kn(e, n) {
  const t = [];
  let r = -1;
  const i = e.passKeys ? /* @__PURE__ */ new Map() : Hl;
  for (; ++r < n.children.length; ) {
    const o = n.children[r];
    let l;
    if (e.passKeys) {
      const s = o.type === "element" ? o.tagName : o.type === "mdxJsxFlowElement" || o.type === "mdxJsxTextElement" ? o.name : void 0;
      if (s) {
        const u = i.get(s) || 0;
        l = s + "-" + u, i.set(s, u + 1);
      }
    }
    const a = jr(e, o, l);
    a !== void 0 && t.push(a);
  }
  return t;
}
function to(e, n, t) {
  const r = al(e.schema, n);
  if (!(t == null || typeof t == "number" && Number.isNaN(t))) {
    if (Array.isArray(t) && (t = r.commaSeparated ? Qi(t) : fl(t)), r.property === "style") {
      let i = typeof t == "object" ? t : ro(e, String(t));
      return e.stylePropertyNameCase === "css" && (i = io(i)), ["style", i];
    }
    return [
      e.elementAttributeNameCase === "react" && r.space ? il[r.property] || r.property : r.attribute,
      t
    ];
  }
}
function ro(e, n) {
  try {
    return Ol(n, { reactCompat: !0 });
  } catch (t) {
    if (e.ignoreInvalidStyle)
      return {};
    const r = (
      /** @type {Error} */
      t
    ), i = new Z("Cannot parse `style` attribute", {
      ancestors: e.ancestors,
      cause: r,
      ruleId: "style",
      source: "hast-util-to-jsx-runtime"
    });
    throw i.file = e.filePath || void 0, i.url = Fr + "#cannot-parse-style-attribute", i;
  }
}
function Rr(e, n, t) {
  let r;
  if (!t)
    r = { type: "Literal", value: n };
  else if (n.includes(".")) {
    const i = n.split(".");
    let o = -1, l;
    for (; ++o < i.length; ) {
      const a = gt(i[o]) ? { type: "Identifier", name: i[o] } : { type: "Literal", value: i[o] };
      l = l ? {
        type: "MemberExpression",
        object: l,
        property: a,
        computed: !!(o && a.type === "Literal"),
        optional: !1
      } : a;
    }
    r = l;
  } else
    r = gt(n) && !/^[a-z]/.test(n) ? { type: "Identifier", name: n } : { type: "Literal", value: n };
  if (r.type === "Literal") {
    const i = (
      /** @type {string | number} */
      r.value
    );
    return Gn.call(e.components, i) ? e.components[i] : i;
  }
  if (e.evaluater)
    return e.evaluater.evaluateExpression(r);
  Xe(e);
}
function Xe(e, n) {
  const t = new Z(
    "Cannot handle MDX estrees without `createEvaluater`",
    {
      ancestors: e.ancestors,
      place: n,
      ruleId: "mdx-estree",
      source: "hast-util-to-jsx-runtime"
    }
  );
  throw t.file = e.filePath || void 0, t.url = Fr + "#cannot-handle-mdx-estrees-without-createevaluater", t;
}
function io(e) {
  const n = {};
  let t;
  for (t in e)
    Gn.call(e, t) && (n[lo(t)] = e[t]);
  return n;
}
function lo(e) {
  let n = e.replace(Ul, oo);
  return n.slice(0, 3) === "ms-" && (n = "-" + n), n;
}
function oo(e) {
  return "-" + e.toLowerCase();
}
const yn = {
  action: ["form"],
  cite: ["blockquote", "del", "ins", "q"],
  data: ["object"],
  formAction: ["button", "input"],
  href: ["a", "area", "base", "link"],
  icon: ["menuitem"],
  itemId: null,
  manifest: ["html"],
  ping: ["a", "area"],
  poster: ["video"],
  src: [
    "audio",
    "embed",
    "iframe",
    "img",
    "input",
    "script",
    "source",
    "track",
    "video"
  ]
}, ao = {};
function Zn(e, n) {
  const t = ao, r = typeof t.includeImageAlt == "boolean" ? t.includeImageAlt : !0, i = typeof t.includeHtml == "boolean" ? t.includeHtml : !0;
  return Mr(e, r, i);
}
function Mr(e, n, t) {
  if (so(e)) {
    if ("value" in e)
      return e.type === "html" && !t ? "" : e.value;
    if (n && "alt" in e && e.alt)
      return e.alt;
    if ("children" in e)
      return At(e.children, n, t);
  }
  return Array.isArray(e) ? At(e, n, t) : "";
}
function At(e, n, t) {
  const r = [];
  let i = -1;
  for (; ++i < e.length; )
    r[i] = Mr(e[i], n, t);
  return r.join("");
}
function so(e) {
  return !!(e && typeof e == "object");
}
const Tt = document.createElement("i");
function et(e) {
  const n = "&" + e + ";";
  Tt.innerHTML = n;
  const t = Tt.textContent;
  return t.charCodeAt(t.length - 1) === 59 && e !== "semi" || t === n ? !1 : t;
}
function le(e, n, t, r) {
  const i = e.length;
  let o = 0, l;
  if (n < 0 ? n = -n > i ? 0 : i + n : n = n > i ? i : n, t = t > 0 ? t : 0, r.length < 1e4)
    l = Array.from(r), l.unshift(n, t), e.splice(...l);
  else
    for (t && e.splice(n, t); o < r.length; )
      l = r.slice(o, o + 1e4), l.unshift(n, 0), e.splice(...l), o += 1e4, n += 1e4;
}
function oe(e, n) {
  return e.length > 0 ? (le(e, e.length, 0, n), e) : n;
}
const Pt = {}.hasOwnProperty;
function Or(e) {
  const n = {};
  let t = -1;
  for (; ++t < e.length; )
    uo(n, e[t]);
  return n;
}
function uo(e, n) {
  let t;
  for (t in n) {
    const i = (Pt.call(e, t) ? e[t] : void 0) || (e[t] = {}), o = n[t];
    let l;
    if (o)
      for (l in o) {
        Pt.call(i, l) || (i[l] = []);
        const a = o[l];
        co(
          // @ts-expect-error Looks like a list.
          i[l],
          Array.isArray(a) ? a : a ? [a] : []
        );
      }
  }
}
function co(e, n) {
  let t = -1;
  const r = [];
  for (; ++t < n.length; )
    (n[t].add === "after" ? e : r).push(n[t]);
  le(e, 0, 0, r);
}
function Br(e, n) {
  const t = Number.parseInt(e, n);
  return (
    // C0 except for HT, LF, FF, CR, space.
    t < 9 || t === 11 || t > 13 && t < 32 || // Control character (DEL) of C0, and C1 controls.
    t > 126 && t < 160 || // Lone high surrogates and low surrogates.
    t > 55295 && t < 57344 || // Noncharacters.
    t > 64975 && t < 65008 || /* eslint-disable no-bitwise */
    (t & 65535) === 65535 || (t & 65535) === 65534 || /* eslint-enable no-bitwise */
    // Out of range
    t > 1114111 ? "�" : String.fromCodePoint(t)
  );
}
function fe(e) {
  return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
const ee = Se(/[A-Za-z]/), K = Se(/[\dA-Za-z]/), fo = Se(/[#-'*+\--9=?A-Z^-~]/);
function an(e) {
  return (
    // Special whitespace codes (which have negative values), C0 and Control
    // character DEL
    e !== null && (e < 32 || e === 127)
  );
}
const Rn = Se(/\d/), ho = Se(/[\dA-Fa-f]/), po = Se(/[!-/:-@[-`{-~]/);
function D(e) {
  return e !== null && e < -2;
}
function q(e) {
  return e !== null && (e < 0 || e === 32);
}
function j(e) {
  return e === -2 || e === -1 || e === 32;
}
const hn = Se(new RegExp("\\p{P}|\\p{S}", "u")), Pe = Se(/\s/);
function Se(e) {
  return n;
  function n(t) {
    return t !== null && t > -1 && e.test(String.fromCharCode(t));
  }
}
function Me(e) {
  const n = [];
  let t = -1, r = 0, i = 0;
  for (; ++t < e.length; ) {
    const o = e.charCodeAt(t);
    let l = "";
    if (o === 37 && K(e.charCodeAt(t + 1)) && K(e.charCodeAt(t + 2)))
      i = 2;
    else if (o < 128)
      /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o)) || (l = String.fromCharCode(o));
    else if (o > 55295 && o < 57344) {
      const a = e.charCodeAt(t + 1);
      o < 56320 && a > 56319 && a < 57344 ? (l = String.fromCharCode(o, a), i = 1) : l = "�";
    } else
      l = String.fromCharCode(o);
    l && (n.push(e.slice(r, t), encodeURIComponent(l)), r = t + i + 1, l = ""), i && (t += i, i = 0);
  }
  return n.join("") + e.slice(r);
}
function R(e, n, t, r) {
  const i = r ? r - 1 : Number.POSITIVE_INFINITY;
  let o = 0;
  return l;
  function l(s) {
    return j(s) ? (e.enter(t), a(s)) : n(s);
  }
  function a(s) {
    return j(s) && o++ < i ? (e.consume(s), a) : (e.exit(t), n(s));
  }
}
const mo = {
  tokenize: go
};
function go(e) {
  const n = e.attempt(this.parser.constructs.contentInitial, r, i);
  let t;
  return n;
  function r(a) {
    if (a === null) {
      e.consume(a);
      return;
    }
    return e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), R(e, n, "linePrefix");
  }
  function i(a) {
    return e.enter("paragraph"), o(a);
  }
  function o(a) {
    const s = e.enter("chunkText", {
      contentType: "text",
      previous: t
    });
    return t && (t.next = s), t = s, l(a);
  }
  function l(a) {
    if (a === null) {
      e.exit("chunkText"), e.exit("paragraph"), e.consume(a);
      return;
    }
    return D(a) ? (e.consume(a), e.exit("chunkText"), o) : (e.consume(a), l);
  }
}
const xo = {
  tokenize: yo
}, Dt = {
  tokenize: ko
};
function yo(e) {
  const n = this, t = [];
  let r = 0, i, o, l;
  return a;
  function a(v) {
    if (r < t.length) {
      const L = t[r];
      return n.containerState = L[1], e.attempt(L[0].continuation, s, u)(v);
    }
    return u(v);
  }
  function s(v) {
    if (r++, n.containerState._closeFlow) {
      n.containerState._closeFlow = void 0, i && A();
      const L = n.events.length;
      let F = L, S;
      for (; F--; )
        if (n.events[F][0] === "exit" && n.events[F][1].type === "chunkFlow") {
          S = n.events[F][1].end;
          break;
        }
      k(r);
      let M = L;
      for (; M < n.events.length; )
        n.events[M][1].end = {
          ...S
        }, M++;
      return le(n.events, F + 1, 0, n.events.slice(L)), n.events.length = M, u(v);
    }
    return a(v);
  }
  function u(v) {
    if (r === t.length) {
      if (!i)
        return p(v);
      if (i.currentConstruct && i.currentConstruct.concrete)
        return g(v);
      n.interrupt = !!(i.currentConstruct && !i._gfmTableDynamicInterruptHack);
    }
    return n.containerState = {}, e.check(Dt, f, c)(v);
  }
  function f(v) {
    return i && A(), k(r), p(v);
  }
  function c(v) {
    return n.parser.lazy[n.now().line] = r !== t.length, l = n.now().offset, g(v);
  }
  function p(v) {
    return n.containerState = {}, e.attempt(Dt, h, g)(v);
  }
  function h(v) {
    return r++, t.push([n.currentConstruct, n.containerState]), p(v);
  }
  function g(v) {
    if (v === null) {
      i && A(), k(0), e.consume(v);
      return;
    }
    return i = i || n.parser.flow(n.now()), e.enter("chunkFlow", {
      _tokenizer: i,
      contentType: "flow",
      previous: o
    }), y(v);
  }
  function y(v) {
    if (v === null) {
      E(e.exit("chunkFlow"), !0), k(0), e.consume(v);
      return;
    }
    return D(v) ? (e.consume(v), E(e.exit("chunkFlow")), r = 0, n.interrupt = void 0, a) : (e.consume(v), y);
  }
  function E(v, L) {
    const F = n.sliceStream(v);
    if (L && F.push(null), v.previous = o, o && (o.next = v), o = v, i.defineSkip(v.start), i.write(F), n.parser.lazy[v.start.line]) {
      let S = i.events.length;
      for (; S--; )
        if (
          // The token starts before the line ending…
          i.events[S][1].start.offset < l && // …and either is not ended yet…
          (!i.events[S][1].end || // …or ends after it.
          i.events[S][1].end.offset > l)
        )
          return;
      const M = n.events.length;
      let W = M, B, b;
      for (; W--; )
        if (n.events[W][0] === "exit" && n.events[W][1].type === "chunkFlow") {
          if (B) {
            b = n.events[W][1].end;
            break;
          }
          B = !0;
        }
      for (k(r), S = M; S < n.events.length; )
        n.events[S][1].end = {
          ...b
        }, S++;
      le(n.events, W + 1, 0, n.events.slice(M)), n.events.length = S;
    }
  }
  function k(v) {
    let L = t.length;
    for (; L-- > v; ) {
      const F = t[L];
      n.containerState = F[1], F[0].exit.call(n, e);
    }
    t.length = v;
  }
  function A() {
    i.write([null]), o = void 0, i = void 0, n.containerState._closeFlow = void 0;
  }
}
function ko(e, n, t) {
  return R(e, e.attempt(this.parser.constructs.document, n, t), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}
function _e(e) {
  if (e === null || q(e) || Pe(e))
    return 1;
  if (hn(e))
    return 2;
}
function pn(e, n, t) {
  const r = [];
  let i = -1;
  for (; ++i < e.length; ) {
    const o = e[i].resolveAll;
    o && !r.includes(o) && (n = o(n, t), r.push(o));
  }
  return n;
}
const Mn = {
  name: "attention",
  resolveAll: bo,
  tokenize: wo
};
function bo(e, n) {
  let t = -1, r, i, o, l, a, s, u, f;
  for (; ++t < e.length; )
    if (e[t][0] === "enter" && e[t][1].type === "attentionSequence" && e[t][1]._close) {
      for (r = t; r--; )
        if (e[r][0] === "exit" && e[r][1].type === "attentionSequence" && e[r][1]._open && // If the markers are the same:
        n.sliceSerialize(e[r][1]).charCodeAt(0) === n.sliceSerialize(e[t][1]).charCodeAt(0)) {
          if ((e[r][1]._close || e[t][1]._open) && (e[t][1].end.offset - e[t][1].start.offset) % 3 && !((e[r][1].end.offset - e[r][1].start.offset + e[t][1].end.offset - e[t][1].start.offset) % 3))
            continue;
          s = e[r][1].end.offset - e[r][1].start.offset > 1 && e[t][1].end.offset - e[t][1].start.offset > 1 ? 2 : 1;
          const c = {
            ...e[r][1].end
          }, p = {
            ...e[t][1].start
          };
          Nt(c, -s), Nt(p, s), l = {
            type: s > 1 ? "strongSequence" : "emphasisSequence",
            start: c,
            end: {
              ...e[r][1].end
            }
          }, a = {
            type: s > 1 ? "strongSequence" : "emphasisSequence",
            start: {
              ...e[t][1].start
            },
            end: p
          }, o = {
            type: s > 1 ? "strongText" : "emphasisText",
            start: {
              ...e[r][1].end
            },
            end: {
              ...e[t][1].start
            }
          }, i = {
            type: s > 1 ? "strong" : "emphasis",
            start: {
              ...l.start
            },
            end: {
              ...a.end
            }
          }, e[r][1].end = {
            ...l.start
          }, e[t][1].start = {
            ...a.end
          }, u = [], e[r][1].end.offset - e[r][1].start.offset && (u = oe(u, [["enter", e[r][1], n], ["exit", e[r][1], n]])), u = oe(u, [["enter", i, n], ["enter", l, n], ["exit", l, n], ["enter", o, n]]), u = oe(u, pn(n.parser.constructs.insideSpan.null, e.slice(r + 1, t), n)), u = oe(u, [["exit", o, n], ["enter", a, n], ["exit", a, n], ["exit", i, n]]), e[t][1].end.offset - e[t][1].start.offset ? (f = 2, u = oe(u, [["enter", e[t][1], n], ["exit", e[t][1], n]])) : f = 0, le(e, r - 1, t - r + 3, u), t = r + u.length - f - 2;
          break;
        }
    }
  for (t = -1; ++t < e.length; )
    e[t][1].type === "attentionSequence" && (e[t][1].type = "data");
  return e;
}
function wo(e, n) {
  const t = this.parser.constructs.attentionMarkers.null, r = this.previous, i = _e(r);
  let o;
  return l;
  function l(s) {
    return o = s, e.enter("attentionSequence"), a(s);
  }
  function a(s) {
    if (s === o)
      return e.consume(s), a;
    const u = e.exit("attentionSequence"), f = _e(s), c = !f || f === 2 && i || t.includes(s), p = !i || i === 2 && f || t.includes(r);
    return u._open = !!(o === 42 ? c : c && (i || !p)), u._close = !!(o === 42 ? p : p && (f || !c)), n(s);
  }
}
function Nt(e, n) {
  e.column += n, e.offset += n, e._bufferIndex += n;
}
const So = {
  name: "autolink",
  tokenize: Co
};
function Co(e, n, t) {
  let r = 0;
  return i;
  function i(h) {
    return e.enter("autolink"), e.enter("autolinkMarker"), e.consume(h), e.exit("autolinkMarker"), e.enter("autolinkProtocol"), o;
  }
  function o(h) {
    return ee(h) ? (e.consume(h), l) : h === 64 ? t(h) : u(h);
  }
  function l(h) {
    return h === 43 || h === 45 || h === 46 || K(h) ? (r = 1, a(h)) : u(h);
  }
  function a(h) {
    return h === 58 ? (e.consume(h), r = 0, s) : (h === 43 || h === 45 || h === 46 || K(h)) && r++ < 32 ? (e.consume(h), a) : (r = 0, u(h));
  }
  function s(h) {
    return h === 62 ? (e.exit("autolinkProtocol"), e.enter("autolinkMarker"), e.consume(h), e.exit("autolinkMarker"), e.exit("autolink"), n) : h === null || h === 32 || h === 60 || an(h) ? t(h) : (e.consume(h), s);
  }
  function u(h) {
    return h === 64 ? (e.consume(h), f) : fo(h) ? (e.consume(h), u) : t(h);
  }
  function f(h) {
    return K(h) ? c(h) : t(h);
  }
  function c(h) {
    return h === 46 ? (e.consume(h), r = 0, f) : h === 62 ? (e.exit("autolinkProtocol").type = "autolinkEmail", e.enter("autolinkMarker"), e.consume(h), e.exit("autolinkMarker"), e.exit("autolink"), n) : p(h);
  }
  function p(h) {
    if ((h === 45 || K(h)) && r++ < 63) {
      const g = h === 45 ? p : c;
      return e.consume(h), g;
    }
    return t(h);
  }
}
const Ge = {
  partial: !0,
  tokenize: Eo
};
function Eo(e, n, t) {
  return r;
  function r(o) {
    return j(o) ? R(e, i, "linePrefix")(o) : i(o);
  }
  function i(o) {
    return o === null || D(o) ? n(o) : t(o);
  }
}
const Hr = {
  continuation: {
    tokenize: Io
  },
  exit: Ao,
  name: "blockQuote",
  tokenize: vo
};
function vo(e, n, t) {
  const r = this;
  return i;
  function i(l) {
    if (l === 62) {
      const a = r.containerState;
      return a.open || (e.enter("blockQuote", {
        _container: !0
      }), a.open = !0), e.enter("blockQuotePrefix"), e.enter("blockQuoteMarker"), e.consume(l), e.exit("blockQuoteMarker"), o;
    }
    return t(l);
  }
  function o(l) {
    return j(l) ? (e.enter("blockQuotePrefixWhitespace"), e.consume(l), e.exit("blockQuotePrefixWhitespace"), e.exit("blockQuotePrefix"), n) : (e.exit("blockQuotePrefix"), n(l));
  }
}
function Io(e, n, t) {
  const r = this;
  return i;
  function i(l) {
    return j(l) ? R(e, o, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(l) : o(l);
  }
  function o(l) {
    return e.attempt(Hr, n, t)(l);
  }
}
function Ao(e) {
  e.exit("blockQuote");
}
const Ur = {
  name: "characterEscape",
  tokenize: To
};
function To(e, n, t) {
  return r;
  function r(o) {
    return e.enter("characterEscape"), e.enter("escapeMarker"), e.consume(o), e.exit("escapeMarker"), i;
  }
  function i(o) {
    return po(o) ? (e.enter("characterEscapeValue"), e.consume(o), e.exit("characterEscapeValue"), e.exit("characterEscape"), n) : t(o);
  }
}
const $r = {
  name: "characterReference",
  tokenize: Po
};
function Po(e, n, t) {
  const r = this;
  let i = 0, o, l;
  return a;
  function a(c) {
    return e.enter("characterReference"), e.enter("characterReferenceMarker"), e.consume(c), e.exit("characterReferenceMarker"), s;
  }
  function s(c) {
    return c === 35 ? (e.enter("characterReferenceMarkerNumeric"), e.consume(c), e.exit("characterReferenceMarkerNumeric"), u) : (e.enter("characterReferenceValue"), o = 31, l = K, f(c));
  }
  function u(c) {
    return c === 88 || c === 120 ? (e.enter("characterReferenceMarkerHexadecimal"), e.consume(c), e.exit("characterReferenceMarkerHexadecimal"), e.enter("characterReferenceValue"), o = 6, l = ho, f) : (e.enter("characterReferenceValue"), o = 7, l = Rn, f(c));
  }
  function f(c) {
    if (c === 59 && i) {
      const p = e.exit("characterReferenceValue");
      return l === K && !et(r.sliceSerialize(p)) ? t(c) : (e.enter("characterReferenceMarker"), e.consume(c), e.exit("characterReferenceMarker"), e.exit("characterReference"), n);
    }
    return l(c) && i++ < o ? (e.consume(c), f) : t(c);
  }
}
const zt = {
  partial: !0,
  tokenize: No
}, Lt = {
  concrete: !0,
  name: "codeFenced",
  tokenize: Do
};
function Do(e, n, t) {
  const r = this, i = {
    partial: !0,
    tokenize: F
  };
  let o = 0, l = 0, a;
  return s;
  function s(S) {
    return u(S);
  }
  function u(S) {
    const M = r.events[r.events.length - 1];
    return o = M && M[1].type === "linePrefix" ? M[2].sliceSerialize(M[1], !0).length : 0, a = S, e.enter("codeFenced"), e.enter("codeFencedFence"), e.enter("codeFencedFenceSequence"), f(S);
  }
  function f(S) {
    return S === a ? (l++, e.consume(S), f) : l < 3 ? t(S) : (e.exit("codeFencedFenceSequence"), j(S) ? R(e, c, "whitespace")(S) : c(S));
  }
  function c(S) {
    return S === null || D(S) ? (e.exit("codeFencedFence"), r.interrupt ? n(S) : e.check(zt, y, L)(S)) : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", {
      contentType: "string"
    }), p(S));
  }
  function p(S) {
    return S === null || D(S) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), c(S)) : j(S) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), R(e, h, "whitespace")(S)) : S === 96 && S === a ? t(S) : (e.consume(S), p);
  }
  function h(S) {
    return S === null || D(S) ? c(S) : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", {
      contentType: "string"
    }), g(S));
  }
  function g(S) {
    return S === null || D(S) ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), c(S)) : S === 96 && S === a ? t(S) : (e.consume(S), g);
  }
  function y(S) {
    return e.attempt(i, L, E)(S);
  }
  function E(S) {
    return e.enter("lineEnding"), e.consume(S), e.exit("lineEnding"), k;
  }
  function k(S) {
    return o > 0 && j(S) ? R(e, A, "linePrefix", o + 1)(S) : A(S);
  }
  function A(S) {
    return S === null || D(S) ? e.check(zt, y, L)(S) : (e.enter("codeFlowValue"), v(S));
  }
  function v(S) {
    return S === null || D(S) ? (e.exit("codeFlowValue"), A(S)) : (e.consume(S), v);
  }
  function L(S) {
    return e.exit("codeFenced"), n(S);
  }
  function F(S, M, W) {
    let B = 0;
    return b;
    function b(O) {
      return S.enter("lineEnding"), S.consume(O), S.exit("lineEnding"), T;
    }
    function T(O) {
      return S.enter("codeFencedFence"), j(O) ? R(S, P, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(O) : P(O);
    }
    function P(O) {
      return O === a ? (S.enter("codeFencedFenceSequence"), H(O)) : W(O);
    }
    function H(O) {
      return O === a ? (B++, S.consume(O), H) : B >= l ? (S.exit("codeFencedFenceSequence"), j(O) ? R(S, X, "whitespace")(O) : X(O)) : W(O);
    }
    function X(O) {
      return O === null || D(O) ? (S.exit("codeFencedFence"), M(O)) : W(O);
    }
  }
}
function No(e, n, t) {
  const r = this;
  return i;
  function i(l) {
    return l === null ? t(l) : (e.enter("lineEnding"), e.consume(l), e.exit("lineEnding"), o);
  }
  function o(l) {
    return r.parser.lazy[r.now().line] ? t(l) : n(l);
  }
}
const kn = {
  name: "codeIndented",
  tokenize: Lo
}, zo = {
  partial: !0,
  tokenize: Fo
};
function Lo(e, n, t) {
  const r = this;
  return i;
  function i(u) {
    return e.enter("codeIndented"), R(e, o, "linePrefix", 5)(u);
  }
  function o(u) {
    const f = r.events[r.events.length - 1];
    return f && f[1].type === "linePrefix" && f[2].sliceSerialize(f[1], !0).length >= 4 ? l(u) : t(u);
  }
  function l(u) {
    return u === null ? s(u) : D(u) ? e.attempt(zo, l, s)(u) : (e.enter("codeFlowValue"), a(u));
  }
  function a(u) {
    return u === null || D(u) ? (e.exit("codeFlowValue"), l(u)) : (e.consume(u), a);
  }
  function s(u) {
    return e.exit("codeIndented"), n(u);
  }
}
function Fo(e, n, t) {
  const r = this;
  return i;
  function i(l) {
    return r.parser.lazy[r.now().line] ? t(l) : D(l) ? (e.enter("lineEnding"), e.consume(l), e.exit("lineEnding"), i) : R(e, o, "linePrefix", 5)(l);
  }
  function o(l) {
    const a = r.events[r.events.length - 1];
    return a && a[1].type === "linePrefix" && a[2].sliceSerialize(a[1], !0).length >= 4 ? n(l) : D(l) ? i(l) : t(l);
  }
}
const jo = {
  name: "codeText",
  previous: Ro,
  resolve: _o,
  tokenize: Mo
};
function _o(e) {
  let n = e.length - 4, t = 3, r, i;
  if ((e[t][1].type === "lineEnding" || e[t][1].type === "space") && (e[n][1].type === "lineEnding" || e[n][1].type === "space")) {
    for (r = t; ++r < n; )
      if (e[r][1].type === "codeTextData") {
        e[t][1].type = "codeTextPadding", e[n][1].type = "codeTextPadding", t += 2, n -= 2;
        break;
      }
  }
  for (r = t - 1, n++; ++r <= n; )
    i === void 0 ? r !== n && e[r][1].type !== "lineEnding" && (i = r) : (r === n || e[r][1].type === "lineEnding") && (e[i][1].type = "codeTextData", r !== i + 2 && (e[i][1].end = e[r - 1][1].end, e.splice(i + 2, r - i - 2), n -= r - i - 2, r = i + 2), i = void 0);
  return e;
}
function Ro(e) {
  return e !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function Mo(e, n, t) {
  let r = 0, i, o;
  return l;
  function l(c) {
    return e.enter("codeText"), e.enter("codeTextSequence"), a(c);
  }
  function a(c) {
    return c === 96 ? (e.consume(c), r++, a) : (e.exit("codeTextSequence"), s(c));
  }
  function s(c) {
    return c === null ? t(c) : c === 32 ? (e.enter("space"), e.consume(c), e.exit("space"), s) : c === 96 ? (o = e.enter("codeTextSequence"), i = 0, f(c)) : D(c) ? (e.enter("lineEnding"), e.consume(c), e.exit("lineEnding"), s) : (e.enter("codeTextData"), u(c));
  }
  function u(c) {
    return c === null || c === 32 || c === 96 || D(c) ? (e.exit("codeTextData"), s(c)) : (e.consume(c), u);
  }
  function f(c) {
    return c === 96 ? (e.consume(c), i++, f) : i === r ? (e.exit("codeTextSequence"), e.exit("codeText"), n(c)) : (o.type = "codeTextData", u(c));
  }
}
class Oo {
  /**
   * @param {ReadonlyArray<T> | null | undefined} [initial]
   *   Initial items (optional).
   * @returns
   *   Splice buffer.
   */
  constructor(n) {
    this.left = n ? [...n] : [], this.right = [];
  }
  /**
   * Array access;
   * does not move the cursor.
   *
   * @param {number} index
   *   Index.
   * @return {T}
   *   Item.
   */
  get(n) {
    if (n < 0 || n >= this.left.length + this.right.length)
      throw new RangeError("Cannot access index `" + n + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
    return n < this.left.length ? this.left[n] : this.right[this.right.length - n + this.left.length - 1];
  }
  /**
   * The length of the splice buffer, one greater than the largest index in the
   * array.
   */
  get length() {
    return this.left.length + this.right.length;
  }
  /**
   * Remove and return `list[0]`;
   * moves the cursor to `0`.
   *
   * @returns {T | undefined}
   *   Item, optional.
   */
  shift() {
    return this.setCursor(0), this.right.pop();
  }
  /**
   * Slice the buffer to get an array;
   * does not move the cursor.
   *
   * @param {number} start
   *   Start.
   * @param {number | null | undefined} [end]
   *   End (optional).
   * @returns {Array<T>}
   *   Array of items.
   */
  slice(n, t) {
    const r = t ?? Number.POSITIVE_INFINITY;
    return r < this.left.length ? this.left.slice(n, r) : n > this.left.length ? this.right.slice(this.right.length - r + this.left.length, this.right.length - n + this.left.length).reverse() : this.left.slice(n).concat(this.right.slice(this.right.length - r + this.left.length).reverse());
  }
  /**
   * Mimics the behavior of Array.prototype.splice() except for the change of
   * interface necessary to avoid segfaults when patching in very large arrays.
   *
   * This operation moves cursor is moved to `start` and results in the cursor
   * placed after any inserted items.
   *
   * @param {number} start
   *   Start;
   *   zero-based index at which to start changing the array;
   *   negative numbers count backwards from the end of the array and values
   *   that are out-of bounds are clamped to the appropriate end of the array.
   * @param {number | null | undefined} [deleteCount=0]
   *   Delete count (default: `0`);
   *   maximum number of elements to delete, starting from start.
   * @param {Array<T> | null | undefined} [items=[]]
   *   Items to include in place of the deleted items (default: `[]`).
   * @return {Array<T>}
   *   Any removed items.
   */
  splice(n, t, r) {
    const i = t || 0;
    this.setCursor(Math.trunc(n));
    const o = this.right.splice(this.right.length - i, Number.POSITIVE_INFINITY);
    return r && Ue(this.left, r), o.reverse();
  }
  /**
   * Remove and return the highest-numbered item in the array, so
   * `list[list.length - 1]`;
   * Moves the cursor to `length`.
   *
   * @returns {T | undefined}
   *   Item, optional.
   */
  pop() {
    return this.setCursor(Number.POSITIVE_INFINITY), this.left.pop();
  }
  /**
   * Inserts a single item to the high-numbered side of the array;
   * moves the cursor to `length`.
   *
   * @param {T} item
   *   Item.
   * @returns {undefined}
   *   Nothing.
   */
  push(n) {
    this.setCursor(Number.POSITIVE_INFINITY), this.left.push(n);
  }
  /**
   * Inserts many items to the high-numbered side of the array.
   * Moves the cursor to `length`.
   *
   * @param {Array<T>} items
   *   Items.
   * @returns {undefined}
   *   Nothing.
   */
  pushMany(n) {
    this.setCursor(Number.POSITIVE_INFINITY), Ue(this.left, n);
  }
  /**
   * Inserts a single item to the low-numbered side of the array;
   * Moves the cursor to `0`.
   *
   * @param {T} item
   *   Item.
   * @returns {undefined}
   *   Nothing.
   */
  unshift(n) {
    this.setCursor(0), this.right.push(n);
  }
  /**
   * Inserts many items to the low-numbered side of the array;
   * moves the cursor to `0`.
   *
   * @param {Array<T>} items
   *   Items.
   * @returns {undefined}
   *   Nothing.
   */
  unshiftMany(n) {
    this.setCursor(0), Ue(this.right, n.reverse());
  }
  /**
   * Move the cursor to a specific position in the array. Requires
   * time proportional to the distance moved.
   *
   * If `n < 0`, the cursor will end up at the beginning.
   * If `n > length`, the cursor will end up at the end.
   *
   * @param {number} n
   *   Position.
   * @return {undefined}
   *   Nothing.
   */
  setCursor(n) {
    if (!(n === this.left.length || n > this.left.length && this.right.length === 0 || n < 0 && this.left.length === 0))
      if (n < this.left.length) {
        const t = this.left.splice(n, Number.POSITIVE_INFINITY);
        Ue(this.right, t.reverse());
      } else {
        const t = this.right.splice(this.left.length + this.right.length - n, Number.POSITIVE_INFINITY);
        Ue(this.left, t.reverse());
      }
  }
}
function Ue(e, n) {
  let t = 0;
  if (n.length < 1e4)
    e.push(...n);
  else
    for (; t < n.length; )
      e.push(...n.slice(t, t + 1e4)), t += 1e4;
}
function Vr(e) {
  const n = {};
  let t = -1, r, i, o, l, a, s, u;
  const f = new Oo(e);
  for (; ++t < f.length; ) {
    for (; t in n; )
      t = n[t];
    if (r = f.get(t), t && r[1].type === "chunkFlow" && f.get(t - 1)[1].type === "listItemPrefix" && (s = r[1]._tokenizer.events, o = 0, o < s.length && s[o][1].type === "lineEndingBlank" && (o += 2), o < s.length && s[o][1].type === "content"))
      for (; ++o < s.length && s[o][1].type !== "content"; )
        s[o][1].type === "chunkText" && (s[o][1]._isInFirstContentOfListItem = !0, o++);
    if (r[0] === "enter")
      r[1].contentType && (Object.assign(n, Bo(f, t)), t = n[t], u = !0);
    else if (r[1]._container) {
      for (o = t, i = void 0; o--; )
        if (l = f.get(o), l[1].type === "lineEnding" || l[1].type === "lineEndingBlank")
          l[0] === "enter" && (i && (f.get(i)[1].type = "lineEndingBlank"), l[1].type = "lineEnding", i = o);
        else if (!(l[1].type === "linePrefix" || l[1].type === "listItemIndent")) break;
      i && (r[1].end = {
        ...f.get(i)[1].start
      }, a = f.slice(i, t), a.unshift(r), f.splice(i, t - i + 1, a));
    }
  }
  return le(e, 0, Number.POSITIVE_INFINITY, f.slice(0)), !u;
}
function Bo(e, n) {
  const t = e.get(n)[1], r = e.get(n)[2];
  let i = n - 1;
  const o = [];
  let l = t._tokenizer;
  l || (l = r.parser[t.contentType](t.start), t._contentTypeTextTrailing && (l._contentTypeTextTrailing = !0));
  const a = l.events, s = [], u = {};
  let f, c, p = -1, h = t, g = 0, y = 0;
  const E = [y];
  for (; h; ) {
    for (; e.get(++i)[1] !== h; )
      ;
    o.push(i), h._tokenizer || (f = r.sliceStream(h), h.next || f.push(null), c && l.defineSkip(h.start), h._isInFirstContentOfListItem && (l._gfmTasklistFirstContentOfListItem = !0), l.write(f), h._isInFirstContentOfListItem && (l._gfmTasklistFirstContentOfListItem = void 0)), c = h, h = h.next;
  }
  for (h = t; ++p < a.length; )
    // Find a void token that includes a break.
    a[p][0] === "exit" && a[p - 1][0] === "enter" && a[p][1].type === a[p - 1][1].type && a[p][1].start.line !== a[p][1].end.line && (y = p + 1, E.push(y), h._tokenizer = void 0, h.previous = void 0, h = h.next);
  for (l.events = [], h ? (h._tokenizer = void 0, h.previous = void 0) : E.pop(), p = E.length; p--; ) {
    const k = a.slice(E[p], E[p + 1]), A = o.pop();
    s.push([A, A + k.length - 1]), e.splice(A, 2, k);
  }
  for (s.reverse(), p = -1; ++p < s.length; )
    u[g + s[p][0]] = g + s[p][1], g += s[p][1] - s[p][0] - 1;
  return u;
}
const Ho = {
  resolve: $o,
  tokenize: Vo
}, Uo = {
  partial: !0,
  tokenize: qo
};
function $o(e) {
  return Vr(e), e;
}
function Vo(e, n) {
  let t;
  return r;
  function r(a) {
    return e.enter("content"), t = e.enter("chunkContent", {
      contentType: "content"
    }), i(a);
  }
  function i(a) {
    return a === null ? o(a) : D(a) ? e.check(Uo, l, o)(a) : (e.consume(a), i);
  }
  function o(a) {
    return e.exit("chunkContent"), e.exit("content"), n(a);
  }
  function l(a) {
    return e.consume(a), e.exit("chunkContent"), t.next = e.enter("chunkContent", {
      contentType: "content",
      previous: t
    }), t = t.next, i;
  }
}
function qo(e, n, t) {
  const r = this;
  return i;
  function i(l) {
    return e.exit("chunkContent"), e.enter("lineEnding"), e.consume(l), e.exit("lineEnding"), R(e, o, "linePrefix");
  }
  function o(l) {
    if (l === null || D(l))
      return t(l);
    const a = r.events[r.events.length - 1];
    return !r.parser.constructs.disable.null.includes("codeIndented") && a && a[1].type === "linePrefix" && a[2].sliceSerialize(a[1], !0).length >= 4 ? n(l) : e.interrupt(r.parser.constructs.flow, t, n)(l);
  }
}
function qr(e, n, t, r, i, o, l, a, s) {
  const u = s || Number.POSITIVE_INFINITY;
  let f = 0;
  return c;
  function c(k) {
    return k === 60 ? (e.enter(r), e.enter(i), e.enter(o), e.consume(k), e.exit(o), p) : k === null || k === 32 || k === 41 || an(k) ? t(k) : (e.enter(r), e.enter(l), e.enter(a), e.enter("chunkString", {
      contentType: "string"
    }), y(k));
  }
  function p(k) {
    return k === 62 ? (e.enter(o), e.consume(k), e.exit(o), e.exit(i), e.exit(r), n) : (e.enter(a), e.enter("chunkString", {
      contentType: "string"
    }), h(k));
  }
  function h(k) {
    return k === 62 ? (e.exit("chunkString"), e.exit(a), p(k)) : k === null || k === 60 || D(k) ? t(k) : (e.consume(k), k === 92 ? g : h);
  }
  function g(k) {
    return k === 60 || k === 62 || k === 92 ? (e.consume(k), h) : h(k);
  }
  function y(k) {
    return !f && (k === null || k === 41 || q(k)) ? (e.exit("chunkString"), e.exit(a), e.exit(l), e.exit(r), n(k)) : f < u && k === 40 ? (e.consume(k), f++, y) : k === 41 ? (e.consume(k), f--, y) : k === null || k === 32 || k === 40 || an(k) ? t(k) : (e.consume(k), k === 92 ? E : y);
  }
  function E(k) {
    return k === 40 || k === 41 || k === 92 ? (e.consume(k), y) : y(k);
  }
}
function Wr(e, n, t, r, i, o) {
  const l = this;
  let a = 0, s;
  return u;
  function u(h) {
    return e.enter(r), e.enter(i), e.consume(h), e.exit(i), e.enter(o), f;
  }
  function f(h) {
    return a > 999 || h === null || h === 91 || h === 93 && !s || // To do: remove in the future once we’ve switched from
    // `micromark-extension-footnote` to `micromark-extension-gfm-footnote`,
    // which doesn’t need this.
    // Hidden footnotes hook.
    /* c8 ignore next 3 */
    h === 94 && !a && "_hiddenFootnoteSupport" in l.parser.constructs ? t(h) : h === 93 ? (e.exit(o), e.enter(i), e.consume(h), e.exit(i), e.exit(r), n) : D(h) ? (e.enter("lineEnding"), e.consume(h), e.exit("lineEnding"), f) : (e.enter("chunkString", {
      contentType: "string"
    }), c(h));
  }
  function c(h) {
    return h === null || h === 91 || h === 93 || D(h) || a++ > 999 ? (e.exit("chunkString"), f(h)) : (e.consume(h), s || (s = !j(h)), h === 92 ? p : c);
  }
  function p(h) {
    return h === 91 || h === 92 || h === 93 ? (e.consume(h), a++, c) : c(h);
  }
}
function Xr(e, n, t, r, i, o) {
  let l;
  return a;
  function a(p) {
    return p === 34 || p === 39 || p === 40 ? (e.enter(r), e.enter(i), e.consume(p), e.exit(i), l = p === 40 ? 41 : p, s) : t(p);
  }
  function s(p) {
    return p === l ? (e.enter(i), e.consume(p), e.exit(i), e.exit(r), n) : (e.enter(o), u(p));
  }
  function u(p) {
    return p === l ? (e.exit(o), s(l)) : p === null ? t(p) : D(p) ? (e.enter("lineEnding"), e.consume(p), e.exit("lineEnding"), R(e, u, "linePrefix")) : (e.enter("chunkString", {
      contentType: "string"
    }), f(p));
  }
  function f(p) {
    return p === l || p === null || D(p) ? (e.exit("chunkString"), u(p)) : (e.consume(p), p === 92 ? c : f);
  }
  function c(p) {
    return p === l || p === 92 ? (e.consume(p), f) : f(p);
  }
}
function qe(e, n) {
  let t;
  return r;
  function r(i) {
    return D(i) ? (e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), t = !0, r) : j(i) ? R(e, r, t ? "linePrefix" : "lineSuffix")(i) : n(i);
  }
}
const Wo = {
  name: "definition",
  tokenize: Yo
}, Xo = {
  partial: !0,
  tokenize: Qo
};
function Yo(e, n, t) {
  const r = this;
  let i;
  return o;
  function o(h) {
    return e.enter("definition"), l(h);
  }
  function l(h) {
    return Wr.call(
      r,
      e,
      a,
      // Note: we don’t need to reset the way `markdown-rs` does.
      t,
      "definitionLabel",
      "definitionLabelMarker",
      "definitionLabelString"
    )(h);
  }
  function a(h) {
    return i = fe(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)), h === 58 ? (e.enter("definitionMarker"), e.consume(h), e.exit("definitionMarker"), s) : t(h);
  }
  function s(h) {
    return q(h) ? qe(e, u)(h) : u(h);
  }
  function u(h) {
    return qr(
      e,
      f,
      // Note: we don’t need to reset the way `markdown-rs` does.
      t,
      "definitionDestination",
      "definitionDestinationLiteral",
      "definitionDestinationLiteralMarker",
      "definitionDestinationRaw",
      "definitionDestinationString"
    )(h);
  }
  function f(h) {
    return e.attempt(Xo, c, c)(h);
  }
  function c(h) {
    return j(h) ? R(e, p, "whitespace")(h) : p(h);
  }
  function p(h) {
    return h === null || D(h) ? (e.exit("definition"), r.parser.defined.push(i), n(h)) : t(h);
  }
}
function Qo(e, n, t) {
  return r;
  function r(a) {
    return q(a) ? qe(e, i)(a) : t(a);
  }
  function i(a) {
    return Xr(e, o, t, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(a);
  }
  function o(a) {
    return j(a) ? R(e, l, "whitespace")(a) : l(a);
  }
  function l(a) {
    return a === null || D(a) ? n(a) : t(a);
  }
}
const Go = {
  name: "hardBreakEscape",
  tokenize: Jo
};
function Jo(e, n, t) {
  return r;
  function r(o) {
    return e.enter("hardBreakEscape"), e.consume(o), i;
  }
  function i(o) {
    return D(o) ? (e.exit("hardBreakEscape"), n(o)) : t(o);
  }
}
const Ko = {
  name: "headingAtx",
  resolve: Zo,
  tokenize: ea
};
function Zo(e, n) {
  let t = e.length - 2, r = 3, i, o;
  return e[r][1].type === "whitespace" && (r += 2), t - 2 > r && e[t][1].type === "whitespace" && (t -= 2), e[t][1].type === "atxHeadingSequence" && (r === t - 1 || t - 4 > r && e[t - 2][1].type === "whitespace") && (t -= r + 1 === t ? 2 : 4), t > r && (i = {
    type: "atxHeadingText",
    start: e[r][1].start,
    end: e[t][1].end
  }, o = {
    type: "chunkText",
    start: e[r][1].start,
    end: e[t][1].end,
    contentType: "text"
  }, le(e, r, t - r + 1, [["enter", i, n], ["enter", o, n], ["exit", o, n], ["exit", i, n]])), e;
}
function ea(e, n, t) {
  let r = 0;
  return i;
  function i(f) {
    return e.enter("atxHeading"), o(f);
  }
  function o(f) {
    return e.enter("atxHeadingSequence"), l(f);
  }
  function l(f) {
    return f === 35 && r++ < 6 ? (e.consume(f), l) : f === null || q(f) ? (e.exit("atxHeadingSequence"), a(f)) : t(f);
  }
  function a(f) {
    return f === 35 ? (e.enter("atxHeadingSequence"), s(f)) : f === null || D(f) ? (e.exit("atxHeading"), n(f)) : j(f) ? R(e, a, "whitespace")(f) : (e.enter("atxHeadingText"), u(f));
  }
  function s(f) {
    return f === 35 ? (e.consume(f), s) : (e.exit("atxHeadingSequence"), a(f));
  }
  function u(f) {
    return f === null || f === 35 || q(f) ? (e.exit("atxHeadingText"), a(f)) : (e.consume(f), u);
  }
}
const na = [
  "address",
  "article",
  "aside",
  "base",
  "basefont",
  "blockquote",
  "body",
  "caption",
  "center",
  "col",
  "colgroup",
  "dd",
  "details",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "frame",
  "frameset",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hr",
  "html",
  "iframe",
  "legend",
  "li",
  "link",
  "main",
  "menu",
  "menuitem",
  "nav",
  "noframes",
  "ol",
  "optgroup",
  "option",
  "p",
  "param",
  "search",
  "section",
  "summary",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "title",
  "tr",
  "track",
  "ul"
], Ft = ["pre", "script", "style", "textarea"], ta = {
  concrete: !0,
  name: "htmlFlow",
  resolveTo: la,
  tokenize: oa
}, ra = {
  partial: !0,
  tokenize: sa
}, ia = {
  partial: !0,
  tokenize: aa
};
function la(e) {
  let n = e.length;
  for (; n-- && !(e[n][0] === "enter" && e[n][1].type === "htmlFlow"); )
    ;
  return n > 1 && e[n - 2][1].type === "linePrefix" && (e[n][1].start = e[n - 2][1].start, e[n + 1][1].start = e[n - 2][1].start, e.splice(n - 2, 2)), e;
}
function oa(e, n, t) {
  const r = this;
  let i, o, l, a, s;
  return u;
  function u(d) {
    return f(d);
  }
  function f(d) {
    return e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(d), c;
  }
  function c(d) {
    return d === 33 ? (e.consume(d), p) : d === 47 ? (e.consume(d), o = !0, y) : d === 63 ? (e.consume(d), i = 3, r.interrupt ? n : m) : ee(d) ? (e.consume(d), l = String.fromCharCode(d), E) : t(d);
  }
  function p(d) {
    return d === 45 ? (e.consume(d), i = 2, h) : d === 91 ? (e.consume(d), i = 5, a = 0, g) : ee(d) ? (e.consume(d), i = 4, r.interrupt ? n : m) : t(d);
  }
  function h(d) {
    return d === 45 ? (e.consume(d), r.interrupt ? n : m) : t(d);
  }
  function g(d) {
    const ue = "CDATA[";
    return d === ue.charCodeAt(a++) ? (e.consume(d), a === ue.length ? r.interrupt ? n : P : g) : t(d);
  }
  function y(d) {
    return ee(d) ? (e.consume(d), l = String.fromCharCode(d), E) : t(d);
  }
  function E(d) {
    if (d === null || d === 47 || d === 62 || q(d)) {
      const ue = d === 47, Ce = l.toLowerCase();
      return !ue && !o && Ft.includes(Ce) ? (i = 1, r.interrupt ? n(d) : P(d)) : na.includes(l.toLowerCase()) ? (i = 6, ue ? (e.consume(d), k) : r.interrupt ? n(d) : P(d)) : (i = 7, r.interrupt && !r.parser.lazy[r.now().line] ? t(d) : o ? A(d) : v(d));
    }
    return d === 45 || K(d) ? (e.consume(d), l += String.fromCharCode(d), E) : t(d);
  }
  function k(d) {
    return d === 62 ? (e.consume(d), r.interrupt ? n : P) : t(d);
  }
  function A(d) {
    return j(d) ? (e.consume(d), A) : b(d);
  }
  function v(d) {
    return d === 47 ? (e.consume(d), b) : d === 58 || d === 95 || ee(d) ? (e.consume(d), L) : j(d) ? (e.consume(d), v) : b(d);
  }
  function L(d) {
    return d === 45 || d === 46 || d === 58 || d === 95 || K(d) ? (e.consume(d), L) : F(d);
  }
  function F(d) {
    return d === 61 ? (e.consume(d), S) : j(d) ? (e.consume(d), F) : v(d);
  }
  function S(d) {
    return d === null || d === 60 || d === 61 || d === 62 || d === 96 ? t(d) : d === 34 || d === 39 ? (e.consume(d), s = d, M) : j(d) ? (e.consume(d), S) : W(d);
  }
  function M(d) {
    return d === s ? (e.consume(d), s = null, B) : d === null || D(d) ? t(d) : (e.consume(d), M);
  }
  function W(d) {
    return d === null || d === 34 || d === 39 || d === 47 || d === 60 || d === 61 || d === 62 || d === 96 || q(d) ? F(d) : (e.consume(d), W);
  }
  function B(d) {
    return d === 47 || d === 62 || j(d) ? v(d) : t(d);
  }
  function b(d) {
    return d === 62 ? (e.consume(d), T) : t(d);
  }
  function T(d) {
    return d === null || D(d) ? P(d) : j(d) ? (e.consume(d), T) : t(d);
  }
  function P(d) {
    return d === 45 && i === 2 ? (e.consume(d), J) : d === 60 && i === 1 ? (e.consume(d), Q) : d === 62 && i === 4 ? (e.consume(d), se) : d === 63 && i === 3 ? (e.consume(d), m) : d === 93 && i === 5 ? (e.consume(d), me) : D(d) && (i === 6 || i === 7) ? (e.exit("htmlFlowData"), e.check(ra, de, H)(d)) : d === null || D(d) ? (e.exit("htmlFlowData"), H(d)) : (e.consume(d), P);
  }
  function H(d) {
    return e.check(ia, X, de)(d);
  }
  function X(d) {
    return e.enter("lineEnding"), e.consume(d), e.exit("lineEnding"), O;
  }
  function O(d) {
    return d === null || D(d) ? H(d) : (e.enter("htmlFlowData"), P(d));
  }
  function J(d) {
    return d === 45 ? (e.consume(d), m) : P(d);
  }
  function Q(d) {
    return d === 47 ? (e.consume(d), l = "", ae) : P(d);
  }
  function ae(d) {
    if (d === 62) {
      const ue = l.toLowerCase();
      return Ft.includes(ue) ? (e.consume(d), se) : P(d);
    }
    return ee(d) && l.length < 8 ? (e.consume(d), l += String.fromCharCode(d), ae) : P(d);
  }
  function me(d) {
    return d === 93 ? (e.consume(d), m) : P(d);
  }
  function m(d) {
    return d === 62 ? (e.consume(d), se) : d === 45 && i === 2 ? (e.consume(d), m) : P(d);
  }
  function se(d) {
    return d === null || D(d) ? (e.exit("htmlFlowData"), de(d)) : (e.consume(d), se);
  }
  function de(d) {
    return e.exit("htmlFlow"), n(d);
  }
}
function aa(e, n, t) {
  const r = this;
  return i;
  function i(l) {
    return D(l) ? (e.enter("lineEnding"), e.consume(l), e.exit("lineEnding"), o) : t(l);
  }
  function o(l) {
    return r.parser.lazy[r.now().line] ? t(l) : n(l);
  }
}
function sa(e, n, t) {
  return r;
  function r(i) {
    return e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), e.attempt(Ge, n, t);
  }
}
const ua = {
  name: "htmlText",
  tokenize: ca
};
function ca(e, n, t) {
  const r = this;
  let i, o, l;
  return a;
  function a(m) {
    return e.enter("htmlText"), e.enter("htmlTextData"), e.consume(m), s;
  }
  function s(m) {
    return m === 33 ? (e.consume(m), u) : m === 47 ? (e.consume(m), F) : m === 63 ? (e.consume(m), v) : ee(m) ? (e.consume(m), W) : t(m);
  }
  function u(m) {
    return m === 45 ? (e.consume(m), f) : m === 91 ? (e.consume(m), o = 0, g) : ee(m) ? (e.consume(m), A) : t(m);
  }
  function f(m) {
    return m === 45 ? (e.consume(m), h) : t(m);
  }
  function c(m) {
    return m === null ? t(m) : m === 45 ? (e.consume(m), p) : D(m) ? (l = c, Q(m)) : (e.consume(m), c);
  }
  function p(m) {
    return m === 45 ? (e.consume(m), h) : c(m);
  }
  function h(m) {
    return m === 62 ? J(m) : m === 45 ? p(m) : c(m);
  }
  function g(m) {
    const se = "CDATA[";
    return m === se.charCodeAt(o++) ? (e.consume(m), o === se.length ? y : g) : t(m);
  }
  function y(m) {
    return m === null ? t(m) : m === 93 ? (e.consume(m), E) : D(m) ? (l = y, Q(m)) : (e.consume(m), y);
  }
  function E(m) {
    return m === 93 ? (e.consume(m), k) : y(m);
  }
  function k(m) {
    return m === 62 ? J(m) : m === 93 ? (e.consume(m), k) : y(m);
  }
  function A(m) {
    return m === null || m === 62 ? J(m) : D(m) ? (l = A, Q(m)) : (e.consume(m), A);
  }
  function v(m) {
    return m === null ? t(m) : m === 63 ? (e.consume(m), L) : D(m) ? (l = v, Q(m)) : (e.consume(m), v);
  }
  function L(m) {
    return m === 62 ? J(m) : v(m);
  }
  function F(m) {
    return ee(m) ? (e.consume(m), S) : t(m);
  }
  function S(m) {
    return m === 45 || K(m) ? (e.consume(m), S) : M(m);
  }
  function M(m) {
    return D(m) ? (l = M, Q(m)) : j(m) ? (e.consume(m), M) : J(m);
  }
  function W(m) {
    return m === 45 || K(m) ? (e.consume(m), W) : m === 47 || m === 62 || q(m) ? B(m) : t(m);
  }
  function B(m) {
    return m === 47 ? (e.consume(m), J) : m === 58 || m === 95 || ee(m) ? (e.consume(m), b) : D(m) ? (l = B, Q(m)) : j(m) ? (e.consume(m), B) : J(m);
  }
  function b(m) {
    return m === 45 || m === 46 || m === 58 || m === 95 || K(m) ? (e.consume(m), b) : T(m);
  }
  function T(m) {
    return m === 61 ? (e.consume(m), P) : D(m) ? (l = T, Q(m)) : j(m) ? (e.consume(m), T) : B(m);
  }
  function P(m) {
    return m === null || m === 60 || m === 61 || m === 62 || m === 96 ? t(m) : m === 34 || m === 39 ? (e.consume(m), i = m, H) : D(m) ? (l = P, Q(m)) : j(m) ? (e.consume(m), P) : (e.consume(m), X);
  }
  function H(m) {
    return m === i ? (e.consume(m), i = void 0, O) : m === null ? t(m) : D(m) ? (l = H, Q(m)) : (e.consume(m), H);
  }
  function X(m) {
    return m === null || m === 34 || m === 39 || m === 60 || m === 61 || m === 96 ? t(m) : m === 47 || m === 62 || q(m) ? B(m) : (e.consume(m), X);
  }
  function O(m) {
    return m === 47 || m === 62 || q(m) ? B(m) : t(m);
  }
  function J(m) {
    return m === 62 ? (e.consume(m), e.exit("htmlTextData"), e.exit("htmlText"), n) : t(m);
  }
  function Q(m) {
    return e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(m), e.exit("lineEnding"), ae;
  }
  function ae(m) {
    return j(m) ? R(e, me, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(m) : me(m);
  }
  function me(m) {
    return e.enter("htmlTextData"), l(m);
  }
}
const nt = {
  name: "labelEnd",
  resolveAll: ma,
  resolveTo: da,
  tokenize: ga
}, fa = {
  tokenize: xa
}, ha = {
  tokenize: ya
}, pa = {
  tokenize: ka
};
function ma(e) {
  let n = -1;
  const t = [];
  for (; ++n < e.length; ) {
    const r = e[n][1];
    if (t.push(e[n]), r.type === "labelImage" || r.type === "labelLink" || r.type === "labelEnd") {
      const i = r.type === "labelImage" ? 4 : 2;
      r.type = "data", n += i;
    }
  }
  return e.length !== t.length && le(e, 0, e.length, t), e;
}
function da(e, n) {
  let t = e.length, r = 0, i, o, l, a;
  for (; t--; )
    if (i = e[t][1], o) {
      if (i.type === "link" || i.type === "labelLink" && i._inactive)
        break;
      e[t][0] === "enter" && i.type === "labelLink" && (i._inactive = !0);
    } else if (l) {
      if (e[t][0] === "enter" && (i.type === "labelImage" || i.type === "labelLink") && !i._balanced && (o = t, i.type !== "labelLink")) {
        r = 2;
        break;
      }
    } else i.type === "labelEnd" && (l = t);
  const s = {
    type: e[o][1].type === "labelLink" ? "link" : "image",
    start: {
      ...e[o][1].start
    },
    end: {
      ...e[e.length - 1][1].end
    }
  }, u = {
    type: "label",
    start: {
      ...e[o][1].start
    },
    end: {
      ...e[l][1].end
    }
  }, f = {
    type: "labelText",
    start: {
      ...e[o + r + 2][1].end
    },
    end: {
      ...e[l - 2][1].start
    }
  };
  return a = [["enter", s, n], ["enter", u, n]], a = oe(a, e.slice(o + 1, o + r + 3)), a = oe(a, [["enter", f, n]]), a = oe(a, pn(n.parser.constructs.insideSpan.null, e.slice(o + r + 4, l - 3), n)), a = oe(a, [["exit", f, n], e[l - 2], e[l - 1], ["exit", u, n]]), a = oe(a, e.slice(l + 1)), a = oe(a, [["exit", s, n]]), le(e, o, e.length, a), e;
}
function ga(e, n, t) {
  const r = this;
  let i = r.events.length, o, l;
  for (; i--; )
    if ((r.events[i][1].type === "labelImage" || r.events[i][1].type === "labelLink") && !r.events[i][1]._balanced) {
      o = r.events[i][1];
      break;
    }
  return a;
  function a(p) {
    return o ? o._inactive ? c(p) : (l = r.parser.defined.includes(fe(r.sliceSerialize({
      start: o.end,
      end: r.now()
    }))), e.enter("labelEnd"), e.enter("labelMarker"), e.consume(p), e.exit("labelMarker"), e.exit("labelEnd"), s) : t(p);
  }
  function s(p) {
    return p === 40 ? e.attempt(fa, f, l ? f : c)(p) : p === 91 ? e.attempt(ha, f, l ? u : c)(p) : l ? f(p) : c(p);
  }
  function u(p) {
    return e.attempt(pa, f, c)(p);
  }
  function f(p) {
    return n(p);
  }
  function c(p) {
    return o._balanced = !0, t(p);
  }
}
function xa(e, n, t) {
  return r;
  function r(c) {
    return e.enter("resource"), e.enter("resourceMarker"), e.consume(c), e.exit("resourceMarker"), i;
  }
  function i(c) {
    return q(c) ? qe(e, o)(c) : o(c);
  }
  function o(c) {
    return c === 41 ? f(c) : qr(e, l, a, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(c);
  }
  function l(c) {
    return q(c) ? qe(e, s)(c) : f(c);
  }
  function a(c) {
    return t(c);
  }
  function s(c) {
    return c === 34 || c === 39 || c === 40 ? Xr(e, u, t, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(c) : f(c);
  }
  function u(c) {
    return q(c) ? qe(e, f)(c) : f(c);
  }
  function f(c) {
    return c === 41 ? (e.enter("resourceMarker"), e.consume(c), e.exit("resourceMarker"), e.exit("resource"), n) : t(c);
  }
}
function ya(e, n, t) {
  const r = this;
  return i;
  function i(a) {
    return Wr.call(r, e, o, l, "reference", "referenceMarker", "referenceString")(a);
  }
  function o(a) {
    return r.parser.defined.includes(fe(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? n(a) : t(a);
  }
  function l(a) {
    return t(a);
  }
}
function ka(e, n, t) {
  return r;
  function r(o) {
    return e.enter("reference"), e.enter("referenceMarker"), e.consume(o), e.exit("referenceMarker"), i;
  }
  function i(o) {
    return o === 93 ? (e.enter("referenceMarker"), e.consume(o), e.exit("referenceMarker"), e.exit("reference"), n) : t(o);
  }
}
const ba = {
  name: "labelStartImage",
  resolveAll: nt.resolveAll,
  tokenize: wa
};
function wa(e, n, t) {
  const r = this;
  return i;
  function i(a) {
    return e.enter("labelImage"), e.enter("labelImageMarker"), e.consume(a), e.exit("labelImageMarker"), o;
  }
  function o(a) {
    return a === 91 ? (e.enter("labelMarker"), e.consume(a), e.exit("labelMarker"), e.exit("labelImage"), l) : t(a);
  }
  function l(a) {
    return a === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? t(a) : n(a);
  }
}
const Sa = {
  name: "labelStartLink",
  resolveAll: nt.resolveAll,
  tokenize: Ca
};
function Ca(e, n, t) {
  const r = this;
  return i;
  function i(l) {
    return e.enter("labelLink"), e.enter("labelMarker"), e.consume(l), e.exit("labelMarker"), e.exit("labelLink"), o;
  }
  function o(l) {
    return l === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? t(l) : n(l);
  }
}
const bn = {
  name: "lineEnding",
  tokenize: Ea
};
function Ea(e, n) {
  return t;
  function t(r) {
    return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), R(e, n, "linePrefix");
  }
}
const rn = {
  name: "thematicBreak",
  tokenize: va
};
function va(e, n, t) {
  let r = 0, i;
  return o;
  function o(u) {
    return e.enter("thematicBreak"), l(u);
  }
  function l(u) {
    return i = u, a(u);
  }
  function a(u) {
    return u === i ? (e.enter("thematicBreakSequence"), s(u)) : r >= 3 && (u === null || D(u)) ? (e.exit("thematicBreak"), n(u)) : t(u);
  }
  function s(u) {
    return u === i ? (e.consume(u), r++, s) : (e.exit("thematicBreakSequence"), j(u) ? R(e, a, "whitespace")(u) : a(u));
  }
}
const ne = {
  continuation: {
    tokenize: Pa
  },
  exit: Na,
  name: "list",
  tokenize: Ta
}, Ia = {
  partial: !0,
  tokenize: za
}, Aa = {
  partial: !0,
  tokenize: Da
};
function Ta(e, n, t) {
  const r = this, i = r.events[r.events.length - 1];
  let o = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, l = 0;
  return a;
  function a(h) {
    const g = r.containerState.type || (h === 42 || h === 43 || h === 45 ? "listUnordered" : "listOrdered");
    if (g === "listUnordered" ? !r.containerState.marker || h === r.containerState.marker : Rn(h)) {
      if (r.containerState.type || (r.containerState.type = g, e.enter(g, {
        _container: !0
      })), g === "listUnordered")
        return e.enter("listItemPrefix"), h === 42 || h === 45 ? e.check(rn, t, u)(h) : u(h);
      if (!r.interrupt || h === 49)
        return e.enter("listItemPrefix"), e.enter("listItemValue"), s(h);
    }
    return t(h);
  }
  function s(h) {
    return Rn(h) && ++l < 10 ? (e.consume(h), s) : (!r.interrupt || l < 2) && (r.containerState.marker ? h === r.containerState.marker : h === 41 || h === 46) ? (e.exit("listItemValue"), u(h)) : t(h);
  }
  function u(h) {
    return e.enter("listItemMarker"), e.consume(h), e.exit("listItemMarker"), r.containerState.marker = r.containerState.marker || h, e.check(
      Ge,
      // Can’t be empty when interrupting.
      r.interrupt ? t : f,
      e.attempt(Ia, p, c)
    );
  }
  function f(h) {
    return r.containerState.initialBlankLine = !0, o++, p(h);
  }
  function c(h) {
    return j(h) ? (e.enter("listItemPrefixWhitespace"), e.consume(h), e.exit("listItemPrefixWhitespace"), p) : t(h);
  }
  function p(h) {
    return r.containerState.size = o + r.sliceSerialize(e.exit("listItemPrefix"), !0).length, n(h);
  }
}
function Pa(e, n, t) {
  const r = this;
  return r.containerState._closeFlow = void 0, e.check(Ge, i, o);
  function i(a) {
    return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, R(e, n, "listItemIndent", r.containerState.size + 1)(a);
  }
  function o(a) {
    return r.containerState.furtherBlankLines || !j(a) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, l(a)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e.attempt(Aa, n, l)(a));
  }
  function l(a) {
    return r.containerState._closeFlow = !0, r.interrupt = void 0, R(e, e.attempt(ne, n, t), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(a);
  }
}
function Da(e, n, t) {
  const r = this;
  return R(e, i, "listItemIndent", r.containerState.size + 1);
  function i(o) {
    const l = r.events[r.events.length - 1];
    return l && l[1].type === "listItemIndent" && l[2].sliceSerialize(l[1], !0).length === r.containerState.size ? n(o) : t(o);
  }
}
function Na(e) {
  e.exit(this.containerState.type);
}
function za(e, n, t) {
  const r = this;
  return R(e, i, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
  function i(o) {
    const l = r.events[r.events.length - 1];
    return !j(o) && l && l[1].type === "listItemPrefixWhitespace" ? n(o) : t(o);
  }
}
const jt = {
  name: "setextUnderline",
  resolveTo: La,
  tokenize: Fa
};
function La(e, n) {
  let t = e.length, r, i, o;
  for (; t--; )
    if (e[t][0] === "enter") {
      if (e[t][1].type === "content") {
        r = t;
        break;
      }
      e[t][1].type === "paragraph" && (i = t);
    } else
      e[t][1].type === "content" && e.splice(t, 1), !o && e[t][1].type === "definition" && (o = t);
  const l = {
    type: "setextHeading",
    start: {
      ...e[r][1].start
    },
    end: {
      ...e[e.length - 1][1].end
    }
  };
  return e[i][1].type = "setextHeadingText", o ? (e.splice(i, 0, ["enter", l, n]), e.splice(o + 1, 0, ["exit", e[r][1], n]), e[r][1].end = {
    ...e[o][1].end
  }) : e[r][1] = l, e.push(["exit", l, n]), e;
}
function Fa(e, n, t) {
  const r = this;
  let i;
  return o;
  function o(u) {
    let f = r.events.length, c;
    for (; f--; )
      if (r.events[f][1].type !== "lineEnding" && r.events[f][1].type !== "linePrefix" && r.events[f][1].type !== "content") {
        c = r.events[f][1].type === "paragraph";
        break;
      }
    return !r.parser.lazy[r.now().line] && (r.interrupt || c) ? (e.enter("setextHeadingLine"), i = u, l(u)) : t(u);
  }
  function l(u) {
    return e.enter("setextHeadingLineSequence"), a(u);
  }
  function a(u) {
    return u === i ? (e.consume(u), a) : (e.exit("setextHeadingLineSequence"), j(u) ? R(e, s, "lineSuffix")(u) : s(u));
  }
  function s(u) {
    return u === null || D(u) ? (e.exit("setextHeadingLine"), n(u)) : t(u);
  }
}
const ja = {
  tokenize: _a
};
function _a(e) {
  const n = this, t = e.attempt(
    // Try to parse a blank line.
    Ge,
    r,
    // Try to parse initial flow (essentially, only code).
    e.attempt(this.parser.constructs.flowInitial, i, R(e, e.attempt(this.parser.constructs.flow, i, e.attempt(Ho, i)), "linePrefix"))
  );
  return t;
  function r(o) {
    if (o === null) {
      e.consume(o);
      return;
    }
    return e.enter("lineEndingBlank"), e.consume(o), e.exit("lineEndingBlank"), n.currentConstruct = void 0, t;
  }
  function i(o) {
    if (o === null) {
      e.consume(o);
      return;
    }
    return e.enter("lineEnding"), e.consume(o), e.exit("lineEnding"), n.currentConstruct = void 0, t;
  }
}
const Ra = {
  resolveAll: Qr()
}, Ma = Yr("string"), Oa = Yr("text");
function Yr(e) {
  return {
    resolveAll: Qr(e === "text" ? Ba : void 0),
    tokenize: n
  };
  function n(t) {
    const r = this, i = this.parser.constructs[e], o = t.attempt(i, l, a);
    return l;
    function l(f) {
      return u(f) ? o(f) : a(f);
    }
    function a(f) {
      if (f === null) {
        t.consume(f);
        return;
      }
      return t.enter("data"), t.consume(f), s;
    }
    function s(f) {
      return u(f) ? (t.exit("data"), o(f)) : (t.consume(f), s);
    }
    function u(f) {
      if (f === null)
        return !0;
      const c = i[f];
      let p = -1;
      if (c)
        for (; ++p < c.length; ) {
          const h = c[p];
          if (!h.previous || h.previous.call(r, r.previous))
            return !0;
        }
      return !1;
    }
  }
}
function Qr(e) {
  return n;
  function n(t, r) {
    let i = -1, o;
    for (; ++i <= t.length; )
      o === void 0 ? t[i] && t[i][1].type === "data" && (o = i, i++) : (!t[i] || t[i][1].type !== "data") && (i !== o + 2 && (t[o][1].end = t[i - 1][1].end, t.splice(o + 2, i - o - 2), i = o + 2), o = void 0);
    return e ? e(t, r) : t;
  }
}
function Ba(e, n) {
  let t = 0;
  for (; ++t <= e.length; )
    if ((t === e.length || e[t][1].type === "lineEnding") && e[t - 1][1].type === "data") {
      const r = e[t - 1][1], i = n.sliceStream(r);
      let o = i.length, l = -1, a = 0, s;
      for (; o--; ) {
        const u = i[o];
        if (typeof u == "string") {
          for (l = u.length; u.charCodeAt(l - 1) === 32; )
            a++, l--;
          if (l) break;
          l = -1;
        } else if (u === -2)
          s = !0, a++;
        else if (u !== -1) {
          o++;
          break;
        }
      }
      if (n._contentTypeTextTrailing && t === e.length && (a = 0), a) {
        const u = {
          type: t === e.length || s || a < 2 ? "lineSuffix" : "hardBreakTrailing",
          start: {
            _bufferIndex: o ? l : r.start._bufferIndex + l,
            _index: r.start._index + o,
            line: r.end.line,
            column: r.end.column - a,
            offset: r.end.offset - a
          },
          end: {
            ...r.end
          }
        };
        r.end = {
          ...u.start
        }, r.start.offset === r.end.offset ? Object.assign(r, u) : (e.splice(t, 0, ["enter", u, n], ["exit", u, n]), t += 2);
      }
      t++;
    }
  return e;
}
const Ha = {
  42: ne,
  43: ne,
  45: ne,
  48: ne,
  49: ne,
  50: ne,
  51: ne,
  52: ne,
  53: ne,
  54: ne,
  55: ne,
  56: ne,
  57: ne,
  62: Hr
}, Ua = {
  91: Wo
}, $a = {
  [-2]: kn,
  [-1]: kn,
  32: kn
}, Va = {
  35: Ko,
  42: rn,
  45: [jt, rn],
  60: ta,
  61: jt,
  95: rn,
  96: Lt,
  126: Lt
}, qa = {
  38: $r,
  92: Ur
}, Wa = {
  [-5]: bn,
  [-4]: bn,
  [-3]: bn,
  33: ba,
  38: $r,
  42: Mn,
  60: [So, ua],
  91: Sa,
  92: [Go, Ur],
  93: nt,
  95: Mn,
  96: jo
}, Xa = {
  null: [Mn, Ra]
}, Ya = {
  null: [42, 95]
}, Qa = {
  null: []
}, Ga = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  attentionMarkers: Ya,
  contentInitial: Ua,
  disable: Qa,
  document: Ha,
  flow: Va,
  flowInitial: $a,
  insideSpan: Xa,
  string: qa,
  text: Wa
}, Symbol.toStringTag, { value: "Module" }));
function Ja(e, n, t) {
  let r = {
    _bufferIndex: -1,
    _index: 0,
    line: t && t.line || 1,
    column: t && t.column || 1,
    offset: t && t.offset || 0
  };
  const i = {}, o = [];
  let l = [], a = [];
  const s = {
    attempt: M(F),
    check: M(S),
    consume: A,
    enter: v,
    exit: L,
    interrupt: M(S, {
      interrupt: !0
    })
  }, u = {
    code: null,
    containerState: {},
    defineSkip: y,
    events: [],
    now: g,
    parser: e,
    previous: null,
    sliceSerialize: p,
    sliceStream: h,
    write: c
  };
  let f = n.tokenize.call(u, s);
  return n.resolveAll && o.push(n), u;
  function c(T) {
    return l = oe(l, T), E(), l[l.length - 1] !== null ? [] : (W(n, 0), u.events = pn(o, u.events, u), u.events);
  }
  function p(T, P) {
    return Za(h(T), P);
  }
  function h(T) {
    return Ka(l, T);
  }
  function g() {
    const {
      _bufferIndex: T,
      _index: P,
      line: H,
      column: X,
      offset: O
    } = r;
    return {
      _bufferIndex: T,
      _index: P,
      line: H,
      column: X,
      offset: O
    };
  }
  function y(T) {
    i[T.line] = T.column, b();
  }
  function E() {
    let T;
    for (; r._index < l.length; ) {
      const P = l[r._index];
      if (typeof P == "string")
        for (T = r._index, r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === T && r._bufferIndex < P.length; )
          k(P.charCodeAt(r._bufferIndex));
      else
        k(P);
    }
  }
  function k(T) {
    f = f(T);
  }
  function A(T) {
    D(T) ? (r.line++, r.column = 1, r.offset += T === -3 ? 2 : 1, b()) : T !== -1 && (r.column++, r.offset++), r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++, r._bufferIndex === // Points w/ non-negative `_bufferIndex` reference
    // strings.
    /** @type {string} */
    l[r._index].length && (r._bufferIndex = -1, r._index++)), u.previous = T;
  }
  function v(T, P) {
    const H = P || {};
    return H.type = T, H.start = g(), u.events.push(["enter", H, u]), a.push(H), H;
  }
  function L(T) {
    const P = a.pop();
    return P.end = g(), u.events.push(["exit", P, u]), P;
  }
  function F(T, P) {
    W(T, P.from);
  }
  function S(T, P) {
    P.restore();
  }
  function M(T, P) {
    return H;
    function H(X, O, J) {
      let Q, ae, me, m;
      return Array.isArray(X) ? (
        /* c8 ignore next 1 */
        de(X)
      ) : "tokenize" in X ? (
        // Looks like a construct.
        de([
          /** @type {Construct} */
          X
        ])
      ) : se(X);
      function se(G) {
        return Oe;
        function Oe(ke) {
          const ze = ke !== null && G[ke], Le = ke !== null && G.null, Ke = [
            // To do: add more extension tests.
            /* c8 ignore next 2 */
            ...Array.isArray(ze) ? ze : ze ? [ze] : [],
            ...Array.isArray(Le) ? Le : Le ? [Le] : []
          ];
          return de(Ke)(ke);
        }
      }
      function de(G) {
        return Q = G, ae = 0, G.length === 0 ? J : d(G[ae]);
      }
      function d(G) {
        return Oe;
        function Oe(ke) {
          return m = B(), me = G, G.partial || (u.currentConstruct = G), G.name && u.parser.constructs.disable.null.includes(G.name) ? Ce() : G.tokenize.call(
            // If we do have fields, create an object w/ `context` as its
            // prototype.
            // This allows a “live binding”, which is needed for `interrupt`.
            P ? Object.assign(Object.create(u), P) : u,
            s,
            ue,
            Ce
          )(ke);
        }
      }
      function ue(G) {
        return T(me, m), O;
      }
      function Ce(G) {
        return m.restore(), ++ae < Q.length ? d(Q[ae]) : J;
      }
    }
  }
  function W(T, P) {
    T.resolveAll && !o.includes(T) && o.push(T), T.resolve && le(u.events, P, u.events.length - P, T.resolve(u.events.slice(P), u)), T.resolveTo && (u.events = T.resolveTo(u.events, u));
  }
  function B() {
    const T = g(), P = u.previous, H = u.currentConstruct, X = u.events.length, O = Array.from(a);
    return {
      from: X,
      restore: J
    };
    function J() {
      r = T, u.previous = P, u.currentConstruct = H, u.events.length = X, a = O, b();
    }
  }
  function b() {
    r.line in i && r.column < 2 && (r.column = i[r.line], r.offset += i[r.line] - 1);
  }
}
function Ka(e, n) {
  const t = n.start._index, r = n.start._bufferIndex, i = n.end._index, o = n.end._bufferIndex;
  let l;
  if (t === i)
    l = [e[t].slice(r, o)];
  else {
    if (l = e.slice(t, i), r > -1) {
      const a = l[0];
      typeof a == "string" ? l[0] = a.slice(r) : l.shift();
    }
    o > 0 && l.push(e[i].slice(0, o));
  }
  return l;
}
function Za(e, n) {
  let t = -1;
  const r = [];
  let i;
  for (; ++t < e.length; ) {
    const o = e[t];
    let l;
    if (typeof o == "string")
      l = o;
    else switch (o) {
      case -5: {
        l = "\r";
        break;
      }
      case -4: {
        l = `
`;
        break;
      }
      case -3: {
        l = `\r
`;
        break;
      }
      case -2: {
        l = n ? " " : "	";
        break;
      }
      case -1: {
        if (!n && i) continue;
        l = " ";
        break;
      }
      default:
        l = String.fromCharCode(o);
    }
    i = o === -2, r.push(l);
  }
  return r.join("");
}
function es(e) {
  const r = {
    constructs: (
      /** @type {FullNormalizedExtension} */
      Or([Ga, ...(e || {}).extensions || []])
    ),
    content: i(mo),
    defined: [],
    document: i(xo),
    flow: i(ja),
    lazy: {},
    string: i(Ma),
    text: i(Oa)
  };
  return r;
  function i(o) {
    return l;
    function l(a) {
      return Ja(r, o, a);
    }
  }
}
function ns(e) {
  for (; !Vr(e); )
    ;
  return e;
}
const _t = /[\0\t\n\r]/g;
function ts() {
  let e = 1, n = "", t = !0, r;
  return i;
  function i(o, l, a) {
    const s = [];
    let u, f, c, p, h;
    for (o = n + (typeof o == "string" ? o.toString() : new TextDecoder(l || void 0).decode(o)), c = 0, n = "", t && (o.charCodeAt(0) === 65279 && c++, t = void 0); c < o.length; ) {
      if (_t.lastIndex = c, u = _t.exec(o), p = u && u.index !== void 0 ? u.index : o.length, h = o.charCodeAt(p), !u) {
        n = o.slice(c);
        break;
      }
      if (h === 10 && c === p && r)
        s.push(-3), r = void 0;
      else
        switch (r && (s.push(-5), r = void 0), c < p && (s.push(o.slice(c, p)), e += p - c), h) {
          case 0: {
            s.push(65533), e++;
            break;
          }
          case 9: {
            for (f = Math.ceil(e / 4) * 4, s.push(-2); e++ < f; ) s.push(-1);
            break;
          }
          case 10: {
            s.push(-4), e = 1;
            break;
          }
          default:
            r = !0, e = 1;
        }
      c = p + 1;
    }
    return a && (r && s.push(-5), n && s.push(n), s.push(null)), s;
  }
}
const rs = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function is(e) {
  return e.replace(rs, ls);
}
function ls(e, n, t) {
  if (n)
    return n;
  if (t.charCodeAt(0) === 35) {
    const i = t.charCodeAt(1), o = i === 120 || i === 88;
    return Br(t.slice(o ? 2 : 1), o ? 16 : 10);
  }
  return et(t) || e;
}
const Gr = {}.hasOwnProperty;
function os(e, n, t) {
  return n && typeof n == "object" && (t = n, n = void 0), as(t)(ns(es(t).document().write(ts()(e, n, !0))));
}
function as(e) {
  const n = {
    transforms: [],
    canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
    enter: {
      autolink: o(mt),
      autolinkProtocol: B,
      autolinkEmail: B,
      atxHeading: o(ft),
      blockQuote: o(Le),
      characterEscape: B,
      characterReference: B,
      codeFenced: o(Ke),
      codeFencedFenceInfo: l,
      codeFencedFenceMeta: l,
      codeIndented: o(Ke, l),
      codeText: o(ji, l),
      codeTextData: B,
      data: B,
      codeFlowValue: B,
      definition: o(_i),
      definitionDestinationString: l,
      definitionLabelString: l,
      definitionTitleString: l,
      emphasis: o(Ri),
      hardBreakEscape: o(ht),
      hardBreakTrailing: o(ht),
      htmlFlow: o(pt, l),
      htmlFlowData: B,
      htmlText: o(pt, l),
      htmlTextData: B,
      image: o(Mi),
      label: l,
      link: o(mt),
      listItem: o(Oi),
      listItemValue: p,
      listOrdered: o(dt, c),
      listUnordered: o(dt),
      paragraph: o(Bi),
      reference: d,
      referenceString: l,
      resourceDestinationString: l,
      resourceTitleString: l,
      setextHeading: o(ft),
      strong: o(Hi),
      thematicBreak: o($i)
    },
    exit: {
      atxHeading: s(),
      atxHeadingSequence: F,
      autolink: s(),
      autolinkEmail: ze,
      autolinkProtocol: ke,
      blockQuote: s(),
      characterEscapeValue: b,
      characterReferenceMarkerHexadecimal: Ce,
      characterReferenceMarkerNumeric: Ce,
      characterReferenceValue: G,
      characterReference: Oe,
      codeFenced: s(E),
      codeFencedFence: y,
      codeFencedFenceInfo: h,
      codeFencedFenceMeta: g,
      codeFlowValue: b,
      codeIndented: s(k),
      codeText: s(O),
      codeTextData: b,
      data: b,
      definition: s(),
      definitionDestinationString: L,
      definitionLabelString: A,
      definitionTitleString: v,
      emphasis: s(),
      hardBreakEscape: s(P),
      hardBreakTrailing: s(P),
      htmlFlow: s(H),
      htmlFlowData: b,
      htmlText: s(X),
      htmlTextData: b,
      image: s(Q),
      label: me,
      labelText: ae,
      lineEnding: T,
      link: s(J),
      listItem: s(),
      listOrdered: s(),
      listUnordered: s(),
      paragraph: s(),
      referenceString: ue,
      resourceDestinationString: m,
      resourceTitleString: se,
      resource: de,
      setextHeading: s(W),
      setextHeadingLineSequence: M,
      setextHeadingText: S,
      strong: s(),
      thematicBreak: s()
    }
  };
  Jr(n, (e || {}).mdastExtensions || []);
  const t = {};
  return r;
  function r(w) {
    let I = {
      type: "root",
      children: []
    };
    const z = {
      stack: [I],
      tokenStack: [],
      config: n,
      enter: a,
      exit: u,
      buffer: l,
      resume: f,
      data: t
    }, _ = [];
    let U = -1;
    for (; ++U < w.length; )
      if (w[U][1].type === "listOrdered" || w[U][1].type === "listUnordered")
        if (w[U][0] === "enter")
          _.push(U);
        else {
          const ce = _.pop();
          U = i(w, ce, U);
        }
    for (U = -1; ++U < w.length; ) {
      const ce = n[w[U][0]];
      Gr.call(ce, w[U][1].type) && ce[w[U][1].type].call(Object.assign({
        sliceSerialize: w[U][2].sliceSerialize
      }, z), w[U][1]);
    }
    if (z.tokenStack.length > 0) {
      const ce = z.tokenStack[z.tokenStack.length - 1];
      (ce[1] || Rt).call(z, void 0, ce[0]);
    }
    for (I.position = {
      start: be(w.length > 0 ? w[0][1].start : {
        line: 1,
        column: 1,
        offset: 0
      }),
      end: be(w.length > 0 ? w[w.length - 2][1].end : {
        line: 1,
        column: 1,
        offset: 0
      })
    }, U = -1; ++U < n.transforms.length; )
      I = n.transforms[U](I) || I;
    return I;
  }
  function i(w, I, z) {
    let _ = I - 1, U = -1, ce = !1, Ee, ge, Be, He;
    for (; ++_ <= z; ) {
      const re = w[_];
      switch (re[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote": {
          re[0] === "enter" ? U++ : U--, He = void 0;
          break;
        }
        case "lineEndingBlank": {
          re[0] === "enter" && (Ee && !He && !U && !Be && (Be = _), He = void 0);
          break;
        }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace":
          break;
        default:
          He = void 0;
      }
      if (!U && re[0] === "enter" && re[1].type === "listItemPrefix" || U === -1 && re[0] === "exit" && (re[1].type === "listUnordered" || re[1].type === "listOrdered")) {
        if (Ee) {
          let Fe = _;
          for (ge = void 0; Fe--; ) {
            const xe = w[Fe];
            if (xe[1].type === "lineEnding" || xe[1].type === "lineEndingBlank") {
              if (xe[0] === "exit") continue;
              ge && (w[ge][1].type = "lineEndingBlank", ce = !0), xe[1].type = "lineEnding", ge = Fe;
            } else if (!(xe[1].type === "linePrefix" || xe[1].type === "blockQuotePrefix" || xe[1].type === "blockQuotePrefixWhitespace" || xe[1].type === "blockQuoteMarker" || xe[1].type === "listItemIndent")) break;
          }
          Be && (!ge || Be < ge) && (Ee._spread = !0), Ee.end = Object.assign({}, ge ? w[ge][1].start : re[1].end), w.splice(ge || _, 0, ["exit", Ee, re[2]]), _++, z++;
        }
        if (re[1].type === "listItemPrefix") {
          const Fe = {
            type: "listItem",
            _spread: !1,
            start: Object.assign({}, re[1].start),
            // @ts-expect-error: we’ll add `end` in a second.
            end: void 0
          };
          Ee = Fe, w.splice(_, 0, ["enter", Fe, re[2]]), _++, z++, Be = void 0, He = !0;
        }
      }
    }
    return w[I][1]._spread = ce, z;
  }
  function o(w, I) {
    return z;
    function z(_) {
      a.call(this, w(_), _), I && I.call(this, _);
    }
  }
  function l() {
    this.stack.push({
      type: "fragment",
      children: []
    });
  }
  function a(w, I, z) {
    this.stack[this.stack.length - 1].children.push(w), this.stack.push(w), this.tokenStack.push([I, z || void 0]), w.position = {
      start: be(I.start),
      // @ts-expect-error: `end` will be patched later.
      end: void 0
    };
  }
  function s(w) {
    return I;
    function I(z) {
      w && w.call(this, z), u.call(this, z);
    }
  }
  function u(w, I) {
    const z = this.stack.pop(), _ = this.tokenStack.pop();
    if (_)
      _[0].type !== w.type && (I ? I.call(this, w, _[0]) : (_[1] || Rt).call(this, w, _[0]));
    else throw new Error("Cannot close `" + w.type + "` (" + Ve({
      start: w.start,
      end: w.end
    }) + "): it’s not open");
    z.position.end = be(w.end);
  }
  function f() {
    return Zn(this.stack.pop());
  }
  function c() {
    this.data.expectingFirstListItemValue = !0;
  }
  function p(w) {
    if (this.data.expectingFirstListItemValue) {
      const I = this.stack[this.stack.length - 2];
      I.start = Number.parseInt(this.sliceSerialize(w), 10), this.data.expectingFirstListItemValue = void 0;
    }
  }
  function h() {
    const w = this.resume(), I = this.stack[this.stack.length - 1];
    I.lang = w;
  }
  function g() {
    const w = this.resume(), I = this.stack[this.stack.length - 1];
    I.meta = w;
  }
  function y() {
    this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0);
  }
  function E() {
    const w = this.resume(), I = this.stack[this.stack.length - 1];
    I.value = w.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
  }
  function k() {
    const w = this.resume(), I = this.stack[this.stack.length - 1];
    I.value = w.replace(/(\r?\n|\r)$/g, "");
  }
  function A(w) {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.label = I, z.identifier = fe(this.sliceSerialize(w)).toLowerCase();
  }
  function v() {
    const w = this.resume(), I = this.stack[this.stack.length - 1];
    I.title = w;
  }
  function L() {
    const w = this.resume(), I = this.stack[this.stack.length - 1];
    I.url = w;
  }
  function F(w) {
    const I = this.stack[this.stack.length - 1];
    if (!I.depth) {
      const z = this.sliceSerialize(w).length;
      I.depth = z;
    }
  }
  function S() {
    this.data.setextHeadingSlurpLineEnding = !0;
  }
  function M(w) {
    const I = this.stack[this.stack.length - 1];
    I.depth = this.sliceSerialize(w).codePointAt(0) === 61 ? 1 : 2;
  }
  function W() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function B(w) {
    const z = this.stack[this.stack.length - 1].children;
    let _ = z[z.length - 1];
    (!_ || _.type !== "text") && (_ = Ui(), _.position = {
      start: be(w.start),
      // @ts-expect-error: we’ll add `end` later.
      end: void 0
    }, z.push(_)), this.stack.push(_);
  }
  function b(w) {
    const I = this.stack.pop();
    I.value += this.sliceSerialize(w), I.position.end = be(w.end);
  }
  function T(w) {
    const I = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const z = I.children[I.children.length - 1];
      z.position.end = be(w.end), this.data.atHardBreak = void 0;
      return;
    }
    !this.data.setextHeadingSlurpLineEnding && n.canContainEols.includes(I.type) && (B.call(this, w), b.call(this, w));
  }
  function P() {
    this.data.atHardBreak = !0;
  }
  function H() {
    const w = this.resume(), I = this.stack[this.stack.length - 1];
    I.value = w;
  }
  function X() {
    const w = this.resume(), I = this.stack[this.stack.length - 1];
    I.value = w;
  }
  function O() {
    const w = this.resume(), I = this.stack[this.stack.length - 1];
    I.value = w;
  }
  function J() {
    const w = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const I = this.data.referenceType || "shortcut";
      w.type += "Reference", w.referenceType = I, delete w.url, delete w.title;
    } else
      delete w.identifier, delete w.label;
    this.data.referenceType = void 0;
  }
  function Q() {
    const w = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const I = this.data.referenceType || "shortcut";
      w.type += "Reference", w.referenceType = I, delete w.url, delete w.title;
    } else
      delete w.identifier, delete w.label;
    this.data.referenceType = void 0;
  }
  function ae(w) {
    const I = this.sliceSerialize(w), z = this.stack[this.stack.length - 2];
    z.label = is(I), z.identifier = fe(I).toLowerCase();
  }
  function me() {
    const w = this.stack[this.stack.length - 1], I = this.resume(), z = this.stack[this.stack.length - 1];
    if (this.data.inReference = !0, z.type === "link") {
      const _ = w.children;
      z.children = _;
    } else
      z.alt = I;
  }
  function m() {
    const w = this.resume(), I = this.stack[this.stack.length - 1];
    I.url = w;
  }
  function se() {
    const w = this.resume(), I = this.stack[this.stack.length - 1];
    I.title = w;
  }
  function de() {
    this.data.inReference = void 0;
  }
  function d() {
    this.data.referenceType = "collapsed";
  }
  function ue(w) {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.label = I, z.identifier = fe(this.sliceSerialize(w)).toLowerCase(), this.data.referenceType = "full";
  }
  function Ce(w) {
    this.data.characterReferenceType = w.type;
  }
  function G(w) {
    const I = this.sliceSerialize(w), z = this.data.characterReferenceType;
    let _;
    z ? (_ = Br(I, z === "characterReferenceMarkerNumeric" ? 10 : 16), this.data.characterReferenceType = void 0) : _ = et(I);
    const U = this.stack[this.stack.length - 1];
    U.value += _;
  }
  function Oe(w) {
    const I = this.stack.pop();
    I.position.end = be(w.end);
  }
  function ke(w) {
    b.call(this, w);
    const I = this.stack[this.stack.length - 1];
    I.url = this.sliceSerialize(w);
  }
  function ze(w) {
    b.call(this, w);
    const I = this.stack[this.stack.length - 1];
    I.url = "mailto:" + this.sliceSerialize(w);
  }
  function Le() {
    return {
      type: "blockquote",
      children: []
    };
  }
  function Ke() {
    return {
      type: "code",
      lang: null,
      meta: null,
      value: ""
    };
  }
  function ji() {
    return {
      type: "inlineCode",
      value: ""
    };
  }
  function _i() {
    return {
      type: "definition",
      identifier: "",
      label: null,
      title: null,
      url: ""
    };
  }
  function Ri() {
    return {
      type: "emphasis",
      children: []
    };
  }
  function ft() {
    return {
      type: "heading",
      // @ts-expect-error `depth` will be set later.
      depth: 0,
      children: []
    };
  }
  function ht() {
    return {
      type: "break"
    };
  }
  function pt() {
    return {
      type: "html",
      value: ""
    };
  }
  function Mi() {
    return {
      type: "image",
      title: null,
      url: "",
      alt: null
    };
  }
  function mt() {
    return {
      type: "link",
      title: null,
      url: "",
      children: []
    };
  }
  function dt(w) {
    return {
      type: "list",
      ordered: w.type === "listOrdered",
      start: null,
      spread: w._spread,
      children: []
    };
  }
  function Oi(w) {
    return {
      type: "listItem",
      spread: w._spread,
      checked: null,
      children: []
    };
  }
  function Bi() {
    return {
      type: "paragraph",
      children: []
    };
  }
  function Hi() {
    return {
      type: "strong",
      children: []
    };
  }
  function Ui() {
    return {
      type: "text",
      value: ""
    };
  }
  function $i() {
    return {
      type: "thematicBreak"
    };
  }
}
function be(e) {
  return {
    line: e.line,
    column: e.column,
    offset: e.offset
  };
}
function Jr(e, n) {
  let t = -1;
  for (; ++t < n.length; ) {
    const r = n[t];
    Array.isArray(r) ? Jr(e, r) : ss(e, r);
  }
}
function ss(e, n) {
  let t;
  for (t in n)
    if (Gr.call(n, t))
      switch (t) {
        case "canContainEols": {
          const r = n[t];
          r && e[t].push(...r);
          break;
        }
        case "transforms": {
          const r = n[t];
          r && e[t].push(...r);
          break;
        }
        case "enter":
        case "exit": {
          const r = n[t];
          r && Object.assign(e[t], r);
          break;
        }
      }
}
function Rt(e, n) {
  throw e ? new Error("Cannot close `" + e.type + "` (" + Ve({
    start: e.start,
    end: e.end
  }) + "): a different token (`" + n.type + "`, " + Ve({
    start: n.start,
    end: n.end
  }) + ") is open") : new Error("Cannot close document, a token (`" + n.type + "`, " + Ve({
    start: n.start,
    end: n.end
  }) + ") is still open");
}
function us(e) {
  const n = this;
  n.parser = t;
  function t(r) {
    return os(r, {
      ...n.data("settings"),
      ...e,
      // Note: these options are not in the readme.
      // The goal is for them to be set by plugins on `data` instead of being
      // passed by users.
      extensions: n.data("micromarkExtensions") || [],
      mdastExtensions: n.data("fromMarkdownExtensions") || []
    });
  }
}
function cs(e, n) {
  const t = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: e.wrap(e.all(n), !0)
  };
  return e.patch(n, t), e.applyData(n, t);
}
function fs(e, n) {
  const t = { type: "element", tagName: "br", properties: {}, children: [] };
  return e.patch(n, t), [e.applyData(n, t), { type: "text", value: `
` }];
}
function hs(e, n) {
  const t = n.value ? n.value + `
` : "", r = {}, i = n.lang ? n.lang.split(/\s+/) : [];
  i.length > 0 && (r.className = ["language-" + i[0]]);
  let o = {
    type: "element",
    tagName: "code",
    properties: r,
    children: [{ type: "text", value: t }]
  };
  return n.meta && (o.data = { meta: n.meta }), e.patch(n, o), o = e.applyData(n, o), o = { type: "element", tagName: "pre", properties: {}, children: [o] }, e.patch(n, o), o;
}
function ps(e, n) {
  const t = {
    type: "element",
    tagName: "del",
    properties: {},
    children: e.all(n)
  };
  return e.patch(n, t), e.applyData(n, t);
}
function ms(e, n) {
  const t = {
    type: "element",
    tagName: "em",
    properties: {},
    children: e.all(n)
  };
  return e.patch(n, t), e.applyData(n, t);
}
function ds(e, n) {
  const t = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-", r = String(n.identifier).toUpperCase(), i = Me(r.toLowerCase()), o = e.footnoteOrder.indexOf(r);
  let l, a = e.footnoteCounts.get(r);
  a === void 0 ? (a = 0, e.footnoteOrder.push(r), l = e.footnoteOrder.length) : l = o + 1, a += 1, e.footnoteCounts.set(r, a);
  const s = {
    type: "element",
    tagName: "a",
    properties: {
      href: "#" + t + "fn-" + i,
      id: t + "fnref-" + i + (a > 1 ? "-" + a : ""),
      dataFootnoteRef: !0,
      ariaDescribedBy: ["footnote-label"]
    },
    children: [{ type: "text", value: String(l) }]
  };
  e.patch(n, s);
  const u = {
    type: "element",
    tagName: "sup",
    properties: {},
    children: [s]
  };
  return e.patch(n, u), e.applyData(n, u);
}
function gs(e, n) {
  const t = {
    type: "element",
    tagName: "h" + n.depth,
    properties: {},
    children: e.all(n)
  };
  return e.patch(n, t), e.applyData(n, t);
}
function xs(e, n) {
  if (e.options.allowDangerousHtml) {
    const t = { type: "raw", value: n.value };
    return e.patch(n, t), e.applyData(n, t);
  }
}
function Kr(e, n) {
  const t = n.referenceType;
  let r = "]";
  if (t === "collapsed" ? r += "[]" : t === "full" && (r += "[" + (n.label || n.identifier) + "]"), n.type === "imageReference")
    return [{ type: "text", value: "![" + n.alt + r }];
  const i = e.all(n), o = i[0];
  o && o.type === "text" ? o.value = "[" + o.value : i.unshift({ type: "text", value: "[" });
  const l = i[i.length - 1];
  return l && l.type === "text" ? l.value += r : i.push({ type: "text", value: r }), i;
}
function ys(e, n) {
  const t = String(n.identifier).toUpperCase(), r = e.definitionById.get(t);
  if (!r)
    return Kr(e, n);
  const i = { src: Me(r.url || ""), alt: n.alt };
  r.title !== null && r.title !== void 0 && (i.title = r.title);
  const o = { type: "element", tagName: "img", properties: i, children: [] };
  return e.patch(n, o), e.applyData(n, o);
}
function ks(e, n) {
  const t = { src: Me(n.url) };
  n.alt !== null && n.alt !== void 0 && (t.alt = n.alt), n.title !== null && n.title !== void 0 && (t.title = n.title);
  const r = { type: "element", tagName: "img", properties: t, children: [] };
  return e.patch(n, r), e.applyData(n, r);
}
function bs(e, n) {
  const t = { type: "text", value: n.value.replace(/\r?\n|\r/g, " ") };
  e.patch(n, t);
  const r = {
    type: "element",
    tagName: "code",
    properties: {},
    children: [t]
  };
  return e.patch(n, r), e.applyData(n, r);
}
function ws(e, n) {
  const t = String(n.identifier).toUpperCase(), r = e.definitionById.get(t);
  if (!r)
    return Kr(e, n);
  const i = { href: Me(r.url || "") };
  r.title !== null && r.title !== void 0 && (i.title = r.title);
  const o = {
    type: "element",
    tagName: "a",
    properties: i,
    children: e.all(n)
  };
  return e.patch(n, o), e.applyData(n, o);
}
function Ss(e, n) {
  const t = { href: Me(n.url) };
  n.title !== null && n.title !== void 0 && (t.title = n.title);
  const r = {
    type: "element",
    tagName: "a",
    properties: t,
    children: e.all(n)
  };
  return e.patch(n, r), e.applyData(n, r);
}
function Cs(e, n, t) {
  const r = e.all(n), i = t ? Es(t) : Zr(n), o = {}, l = [];
  if (typeof n.checked == "boolean") {
    const f = r[0];
    let c;
    f && f.type === "element" && f.tagName === "p" ? c = f : (c = { type: "element", tagName: "p", properties: {}, children: [] }, r.unshift(c)), c.children.length > 0 && c.children.unshift({ type: "text", value: " " }), c.children.unshift({
      type: "element",
      tagName: "input",
      properties: { type: "checkbox", checked: n.checked, disabled: !0 },
      children: []
    }), o.className = ["task-list-item"];
  }
  let a = -1;
  for (; ++a < r.length; ) {
    const f = r[a];
    (i || a !== 0 || f.type !== "element" || f.tagName !== "p") && l.push({ type: "text", value: `
` }), f.type === "element" && f.tagName === "p" && !i ? l.push(...f.children) : l.push(f);
  }
  const s = r[r.length - 1];
  s && (i || s.type !== "element" || s.tagName !== "p") && l.push({ type: "text", value: `
` });
  const u = { type: "element", tagName: "li", properties: o, children: l };
  return e.patch(n, u), e.applyData(n, u);
}
function Es(e) {
  let n = !1;
  if (e.type === "list") {
    n = e.spread || !1;
    const t = e.children;
    let r = -1;
    for (; !n && ++r < t.length; )
      n = Zr(t[r]);
  }
  return n;
}
function Zr(e) {
  const n = e.spread;
  return n ?? e.children.length > 1;
}
function vs(e, n) {
  const t = {}, r = e.all(n);
  let i = -1;
  for (typeof n.start == "number" && n.start !== 1 && (t.start = n.start); ++i < r.length; ) {
    const l = r[i];
    if (l.type === "element" && l.tagName === "li" && l.properties && Array.isArray(l.properties.className) && l.properties.className.includes("task-list-item")) {
      t.className = ["contains-task-list"];
      break;
    }
  }
  const o = {
    type: "element",
    tagName: n.ordered ? "ol" : "ul",
    properties: t,
    children: e.wrap(r, !0)
  };
  return e.patch(n, o), e.applyData(n, o);
}
function Is(e, n) {
  const t = {
    type: "element",
    tagName: "p",
    properties: {},
    children: e.all(n)
  };
  return e.patch(n, t), e.applyData(n, t);
}
function As(e, n) {
  const t = { type: "root", children: e.wrap(e.all(n)) };
  return e.patch(n, t), e.applyData(n, t);
}
function Ts(e, n) {
  const t = {
    type: "element",
    tagName: "strong",
    properties: {},
    children: e.all(n)
  };
  return e.patch(n, t), e.applyData(n, t);
}
function Ps(e, n) {
  const t = e.all(n), r = t.shift(), i = [];
  if (r) {
    const l = {
      type: "element",
      tagName: "thead",
      properties: {},
      children: e.wrap([r], !0)
    };
    e.patch(n.children[0], l), i.push(l);
  }
  if (t.length > 0) {
    const l = {
      type: "element",
      tagName: "tbody",
      properties: {},
      children: e.wrap(t, !0)
    }, a = Qn(n.children[1]), s = zr(n.children[n.children.length - 1]);
    a && s && (l.position = { start: a, end: s }), i.push(l);
  }
  const o = {
    type: "element",
    tagName: "table",
    properties: {},
    children: e.wrap(i, !0)
  };
  return e.patch(n, o), e.applyData(n, o);
}
function Ds(e, n, t) {
  const r = t ? t.children : void 0, o = (r ? r.indexOf(n) : 1) === 0 ? "th" : "td", l = t && t.type === "table" ? t.align : void 0, a = l ? l.length : n.children.length;
  let s = -1;
  const u = [];
  for (; ++s < a; ) {
    const c = n.children[s], p = {}, h = l ? l[s] : void 0;
    h && (p.align = h);
    let g = { type: "element", tagName: o, properties: p, children: [] };
    c && (g.children = e.all(c), e.patch(c, g), g = e.applyData(c, g)), u.push(g);
  }
  const f = {
    type: "element",
    tagName: "tr",
    properties: {},
    children: e.wrap(u, !0)
  };
  return e.patch(n, f), e.applyData(n, f);
}
function Ns(e, n) {
  const t = {
    type: "element",
    tagName: "td",
    // Assume body cell.
    properties: {},
    children: e.all(n)
  };
  return e.patch(n, t), e.applyData(n, t);
}
const Mt = 9, Ot = 32;
function zs(e) {
  const n = String(e), t = /\r?\n|\r/g;
  let r = t.exec(n), i = 0;
  const o = [];
  for (; r; )
    o.push(
      Bt(n.slice(i, r.index), i > 0, !0),
      r[0]
    ), i = r.index + r[0].length, r = t.exec(n);
  return o.push(Bt(n.slice(i), i > 0, !1)), o.join("");
}
function Bt(e, n, t) {
  let r = 0, i = e.length;
  if (n) {
    let o = e.codePointAt(r);
    for (; o === Mt || o === Ot; )
      r++, o = e.codePointAt(r);
  }
  if (t) {
    let o = e.codePointAt(i - 1);
    for (; o === Mt || o === Ot; )
      i--, o = e.codePointAt(i - 1);
  }
  return i > r ? e.slice(r, i) : "";
}
function Ls(e, n) {
  const t = { type: "text", value: zs(String(n.value)) };
  return e.patch(n, t), e.applyData(n, t);
}
function Fs(e, n) {
  const t = {
    type: "element",
    tagName: "hr",
    properties: {},
    children: []
  };
  return e.patch(n, t), e.applyData(n, t);
}
const js = {
  blockquote: cs,
  break: fs,
  code: hs,
  delete: ps,
  emphasis: ms,
  footnoteReference: ds,
  heading: gs,
  html: xs,
  imageReference: ys,
  image: ks,
  inlineCode: bs,
  linkReference: ws,
  link: Ss,
  listItem: Cs,
  list: vs,
  paragraph: Is,
  // @ts-expect-error: root is different, but hard to type.
  root: As,
  strong: Ts,
  table: Ps,
  tableCell: Ns,
  tableRow: Ds,
  text: Ls,
  thematicBreak: Fs,
  toml: Ze,
  yaml: Ze,
  definition: Ze,
  footnoteDefinition: Ze
};
function Ze() {
}
const ei = -1, mn = 0, We = 1, sn = 2, tt = 3, rt = 4, it = 5, lt = 6, ni = 7, ti = 8, { defineProperty: _s } = Object, ri = typeof self == "object" ? self : globalThis, Ht = (e, n) => {
  switch (e) {
    case "Function":
    case "SharedWorker":
    case "Worker":
    case "eval":
    case "setInterval":
    case "setTimeout":
      throw new TypeError("unable to deserialize " + e);
  }
  return new ri[e](n);
}, Rs = (e, n) => {
  const t = (i, o) => (e.set(o, i), i), r = (i) => {
    if (e.has(i))
      return e.get(i);
    const [o, l] = n[i];
    switch (o) {
      case mn:
      case ei:
        return t(l, i);
      case We: {
        const a = t([], i);
        for (const s of l)
          a.push(r(s));
        return a;
      }
      case sn: {
        const a = t({}, i);
        for (const [s, u] of l) {
          const f = r(s), c = r(u);
          f === "__proto__" ? _s(a, f, {
            value: c,
            configurable: !0,
            enumerable: !0,
            writable: !0
          }) : a[f] = c;
        }
        return a;
      }
      case tt:
        return t(new Date(l), i);
      case rt: {
        const { source: a, flags: s } = l;
        return t(new RegExp(a, s), i);
      }
      case it: {
        const a = t(/* @__PURE__ */ new Map(), i);
        for (const [s, u] of l)
          a.set(r(s), r(u));
        return a;
      }
      case lt: {
        const a = t(/* @__PURE__ */ new Set(), i);
        for (const s of l)
          a.add(r(s));
        return a;
      }
      case ni: {
        const { name: a, message: s } = l;
        return t(
          typeof ri[a] == "function" ? Ht(a, s) : new Error(s),
          i
        );
      }
      case ti:
        return t(BigInt(l), i);
      case "BigInt":
        return t(Object(BigInt(l)), i);
      case "ArrayBuffer":
        return t(new Uint8Array(l).buffer, l);
      case "DataView": {
        const { buffer: a } = new Uint8Array(l);
        return t(new DataView(a), l);
      }
      case "-0":
        return -0;
    }
    return t(Ht(o, l), i);
  };
  return r;
}, Ut = (e) => Rs(/* @__PURE__ */ new Map(), e)(0), Ie = "", { toString: Ms } = {}, { keys: Os, is: Bs } = Object, $e = (e) => {
  const n = typeof e;
  if (n !== "object" || !e)
    return [mn, n];
  const t = Ms.call(e).slice(8, -1);
  switch (t) {
    case "Array":
      return [We, Ie];
    case "Object":
      return [sn, Ie];
    case "Date":
      return [tt, Ie];
    case "RegExp":
      return [rt, Ie];
    case "Map":
      return [it, Ie];
    case "Set":
      return [lt, Ie];
    case "DataView":
      return [We, t];
  }
  return t.includes("Array") ? [We, t] : e instanceof Error ? [ni, e.name || "Error"] : [sn, t];
}, en = ([e, n]) => e === mn && (n === "function" || n === "symbol"), Hs = (e, n, t, r) => {
  const i = (l, a) => {
    const s = r.push(l) - 1;
    return t.set(a, s), s;
  }, o = (l) => {
    if (t.has(l))
      return t.get(l);
    let [a, s] = $e(l);
    switch (a) {
      case mn: {
        let f = l;
        switch (s) {
          case "bigint":
            a = ti, f = l.toString();
            break;
          case "number":
            if (!l && Bs(l, -0))
              return r.push(["-0"]) - 1;
            break;
          case "function":
          case "symbol":
            if (e)
              throw new TypeError("unable to serialize " + s);
            f = null;
            break;
          case "undefined":
            return i([ei], l);
        }
        return i([a, f], l);
      }
      case We: {
        if (s) {
          let p = l;
          return s === "DataView" ? p = new Uint8Array(l.buffer) : s === "ArrayBuffer" && (p = new Uint8Array(l)), i([s, [...p]], l);
        }
        const f = [], c = i([a, f], l);
        for (const p of l)
          f.push(o(p));
        return c;
      }
      case sn: {
        if (s)
          switch (s) {
            case "BigInt":
              return i([s, l.toString()], l);
            case "Boolean":
            case "Number":
            case "String":
              return i([s, l.valueOf()], l);
          }
        if (n && "toJSON" in l)
          return o(l.toJSON());
        const f = [], c = i([a, f], l);
        for (const p of Os(l))
          (e || !en($e(l[p]))) && f.push([o(p), o(l[p])]);
        return c;
      }
      case tt:
        return i([a, isNaN(l.getTime()) ? Ie : l.toISOString()], l);
      case rt: {
        const { source: f, flags: c } = l;
        return i([a, { source: f, flags: c }], l);
      }
      case it: {
        const f = [], c = i([a, f], l);
        for (const [p, h] of l)
          (e || !(en($e(p)) || en($e(h)))) && f.push([o(p), o(h)]);
        return c;
      }
      case lt: {
        const f = [], c = i([a, f], l);
        for (const p of l)
          (e || !en($e(p))) && f.push(o(p));
        return c;
      }
    }
    const { message: u } = l;
    return i([a, { name: s, message: u }], l);
  };
  return o;
}, $t = (e, { json: n, lossy: t } = {}) => {
  const r = [];
  return Hs(!(n || t), !!n, /* @__PURE__ */ new Map(), r)(e), r;
}, un = typeof structuredClone == "function" ? (
  /* c8 ignore start */
  (e, n) => n && ("json" in n || "lossy" in n) ? Ut($t(e, n)) : structuredClone(e)
) : (e, n) => Ut($t(e, n));
function Us(e, n) {
  const t = [{ type: "text", value: "↩" }];
  return n > 1 && t.push({
    type: "element",
    tagName: "sup",
    properties: {},
    children: [{ type: "text", value: String(n) }]
  }), t;
}
function $s(e, n) {
  return "Back to reference " + (e + 1) + (n > 1 ? "-" + n : "");
}
function Vs(e) {
  const n = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-", t = e.options.footnoteBackContent || Us, r = e.options.footnoteBackLabel || $s, i = e.options.footnoteLabel || "Footnotes", o = e.options.footnoteLabelTagName || "h2", l = e.options.footnoteLabelProperties || {
    className: ["sr-only"]
  }, a = [];
  let s = -1;
  for (; ++s < e.footnoteOrder.length; ) {
    const u = e.footnoteById.get(
      e.footnoteOrder[s]
    );
    if (!u)
      continue;
    const f = e.all(u), c = String(u.identifier).toUpperCase(), p = Me(c.toLowerCase());
    let h = 0;
    const g = [], y = e.footnoteCounts.get(c);
    for (; y !== void 0 && ++h <= y; ) {
      g.length > 0 && g.push({ type: "text", value: " " });
      let A = typeof t == "string" ? t : t(s, h);
      typeof A == "string" && (A = { type: "text", value: A }), g.push({
        type: "element",
        tagName: "a",
        properties: {
          href: "#" + n + "fnref-" + p + (h > 1 ? "-" + h : ""),
          dataFootnoteBackref: "",
          ariaLabel: typeof r == "string" ? r : r(s, h),
          className: ["data-footnote-backref"]
        },
        children: Array.isArray(A) ? A : [A]
      });
    }
    const E = f[f.length - 1];
    if (E && E.type === "element" && E.tagName === "p") {
      const A = E.children[E.children.length - 1];
      A && A.type === "text" ? A.value += " " : E.children.push({ type: "text", value: " " }), E.children.push(...g);
    } else
      f.push(...g);
    const k = {
      type: "element",
      tagName: "li",
      properties: { id: n + "fn-" + p },
      children: e.wrap(f, !0)
    };
    e.patch(u, k), a.push(k);
  }
  if (a.length !== 0)
    return {
      type: "element",
      tagName: "section",
      properties: { dataFootnotes: !0, className: ["footnotes"] },
      children: [
        {
          type: "element",
          tagName: o,
          properties: {
            ...un(l),
            id: "footnote-label"
          },
          children: [{ type: "text", value: i }]
        },
        { type: "text", value: `
` },
        {
          type: "element",
          tagName: "ol",
          properties: {},
          children: e.wrap(a, !0)
        },
        { type: "text", value: `
` }
      ]
    };
}
const dn = (
  // Note: overloads in JSDoc can’t yet use different `@template`s.
  /**
   * @type {(
   *   (<Condition extends string>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & {type: Condition}) &
   *   (<Condition extends Props>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Condition) &
   *   (<Condition extends TestFunction>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Predicate<Condition, Node>) &
   *   ((test?: null | undefined) => (node?: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node) &
   *   ((test?: Test) => Check)
   * )}
   */
  /**
   * @param {Test} [test]
   * @returns {Check}
   */
  function(e) {
    if (e == null)
      return Ys;
    if (typeof e == "function")
      return gn(e);
    if (typeof e == "object")
      return Array.isArray(e) ? qs(e) : (
        // Cast because `ReadonlyArray` goes into the above but `isArray`
        // narrows to `Array`.
        Ws(
          /** @type {Props} */
          e
        )
      );
    if (typeof e == "string")
      return Xs(e);
    throw new Error("Expected function, string, or object as test");
  }
);
function qs(e) {
  const n = [];
  let t = -1;
  for (; ++t < e.length; )
    n[t] = dn(e[t]);
  return gn(r);
  function r(...i) {
    let o = -1;
    for (; ++o < n.length; )
      if (n[o].apply(this, i)) return !0;
    return !1;
  }
}
function Ws(e) {
  const n = (
    /** @type {Record<string, unknown>} */
    e
  );
  return gn(t);
  function t(r) {
    const i = (
      /** @type {Record<string, unknown>} */
      /** @type {unknown} */
      r
    );
    let o;
    for (o in e)
      if (i[o] !== n[o]) return !1;
    return !0;
  }
}
function Xs(e) {
  return gn(n);
  function n(t) {
    return t && t.type === e;
  }
}
function gn(e) {
  return n;
  function n(t, r, i) {
    return !!(Qs(t) && e.call(
      this,
      t,
      typeof r == "number" ? r : void 0,
      i || void 0
    ));
  }
}
function Ys() {
  return !0;
}
function Qs(e) {
  return e !== null && typeof e == "object" && "type" in e;
}
const ii = [], Gs = !0, On = !1, Js = "skip";
function li(e, n, t, r) {
  let i;
  typeof n == "function" && typeof t != "function" ? (r = t, t = n) : i = n;
  const o = dn(i), l = r ? -1 : 1;
  a(e, void 0, [])();
  function a(s, u, f) {
    const c = (
      /** @type {Record<string, unknown>} */
      s && typeof s == "object" ? s : {}
    );
    if (typeof c.type == "string") {
      const h = (
        // `hast`
        typeof c.tagName == "string" ? c.tagName : (
          // `xast`
          typeof c.name == "string" ? c.name : void 0
        )
      );
      Object.defineProperty(p, "name", {
        value: "node (" + (s.type + (h ? "<" + h + ">" : "")) + ")"
      });
    }
    return p;
    function p() {
      let h = ii, g, y, E;
      if ((!n || o(s, u, f[f.length - 1] || void 0)) && (h = Ks(t(s, f)), h[0] === On))
        return h;
      if ("children" in s && s.children) {
        const k = (
          /** @type {UnistParent} */
          s
        );
        if (k.children && h[0] !== Js)
          for (y = (r ? k.children.length : -1) + l, E = f.concat(k); y > -1 && y < k.children.length; ) {
            const A = k.children[y];
            if (g = a(A, y, E)(), g[0] === On)
              return g;
            y = typeof g[1] == "number" ? g[1] : y + l;
          }
      }
      return h;
    }
  }
}
function Ks(e) {
  return Array.isArray(e) ? e : typeof e == "number" ? [Gs, e] : e == null ? ii : [e];
}
function ot(e, n, t, r) {
  let i, o, l;
  typeof n == "function" && typeof t != "function" ? (o = void 0, l = n, i = t) : (o = n, l = t, i = r), li(e, o, a, i);
  function a(s, u) {
    const f = u[u.length - 1], c = f ? f.children.indexOf(s) : void 0;
    return l(s, c, f);
  }
}
const Bn = {}.hasOwnProperty, Zs = {};
function eu(e, n) {
  const t = n || Zs, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = { ...js, ...t.handlers }, a = {
    all: u,
    applyData: tu,
    definitionById: r,
    footnoteById: i,
    footnoteCounts: o,
    footnoteOrder: [],
    handlers: l,
    one: s,
    options: t,
    patch: nu,
    wrap: iu
  };
  return ot(e, function(f) {
    if (f.type === "definition" || f.type === "footnoteDefinition") {
      const c = f.type === "definition" ? r : i, p = String(f.identifier).toUpperCase();
      c.has(p) || c.set(p, f);
    }
  }), a;
  function s(f, c) {
    const p = f.type, h = a.handlers[p];
    if (Bn.call(a.handlers, p) && h)
      return h(a, f, c);
    if (a.options.passThrough && a.options.passThrough.includes(p)) {
      if ("children" in f) {
        const { children: y, ...E } = f, k = un(E);
        return k.children = a.all(f), k;
      }
      return un(f);
    }
    return (a.options.unknownHandler || ru)(a, f, c);
  }
  function u(f) {
    const c = [];
    if ("children" in f) {
      const p = f.children;
      let h = -1;
      for (; ++h < p.length; ) {
        const g = a.one(p[h], f);
        if (g) {
          if (h && p[h - 1].type === "break" && (!Array.isArray(g) && g.type === "text" && (g.value = Vt(g.value)), !Array.isArray(g) && g.type === "element")) {
            const y = g.children[0];
            y && y.type === "text" && (y.value = Vt(y.value));
          }
          Array.isArray(g) ? c.push(...g) : c.push(g);
        }
      }
    }
    return c;
  }
}
function nu(e, n) {
  e.position && (n.position = Bl(e));
}
function tu(e, n) {
  let t = n;
  if (e && e.data) {
    const r = e.data.hName, i = e.data.hChildren, o = e.data.hProperties;
    if (typeof r == "string")
      if (t.type === "element")
        t.tagName = r;
      else {
        const l = "children" in t ? t.children : [t];
        t = { type: "element", tagName: r, properties: {}, children: l };
      }
    t.type === "element" && o && Object.assign(t.properties, un(o)), "children" in t && t.children && i !== null && i !== void 0 && (t.children = i);
  }
  return t;
}
function ru(e, n) {
  const t = n.data || {}, r = "value" in n && !(Bn.call(t, "hProperties") || Bn.call(t, "hChildren")) ? { type: "text", value: n.value } : {
    type: "element",
    tagName: "div",
    properties: {},
    children: e.all(n)
  };
  return e.patch(n, r), e.applyData(n, r);
}
function iu(e, n) {
  const t = [];
  let r = -1;
  for (n && t.push({ type: "text", value: `
` }); ++r < e.length; )
    r && t.push({ type: "text", value: `
` }), t.push(e[r]);
  return n && e.length > 0 && t.push({ type: "text", value: `
` }), t;
}
function Vt(e) {
  let n = 0, t = e.charCodeAt(n);
  for (; t === 9 || t === 32; )
    n++, t = e.charCodeAt(n);
  return e.slice(n);
}
function qt(e, n) {
  const t = eu(e, n), r = t.one(e, void 0), i = Vs(t), o = Array.isArray(r) ? { type: "root", children: r } : r || { type: "root", children: [] };
  return i && o.children.push({ type: "text", value: `
` }, i), o;
}
function lu(e, n) {
  return e && "run" in e ? async function(t, r) {
    const i = (
      /** @type {HastRoot} */
      qt(t, { file: r, ...n })
    );
    await e.run(i, r);
  } : function(t, r) {
    return (
      /** @type {HastRoot} */
      qt(t, { file: r, ...e || n })
    );
  };
}
function Wt(e) {
  if (e)
    throw e;
}
var ln = Object.prototype.hasOwnProperty, oi = Object.prototype.toString, Xt = Object.defineProperty, Yt = Object.getOwnPropertyDescriptor, Qt = function(n) {
  return typeof Array.isArray == "function" ? Array.isArray(n) : oi.call(n) === "[object Array]";
}, Gt = function(n) {
  if (!n || oi.call(n) !== "[object Object]")
    return !1;
  var t = ln.call(n, "constructor"), r = n.constructor && n.constructor.prototype && ln.call(n.constructor.prototype, "isPrototypeOf");
  if (n.constructor && !t && !r)
    return !1;
  var i;
  for (i in n)
    ;
  return typeof i > "u" || ln.call(n, i);
}, Jt = function(n, t) {
  Xt && t.name === "__proto__" ? Xt(n, t.name, {
    enumerable: !0,
    configurable: !0,
    value: t.newValue,
    writable: !0
  }) : n[t.name] = t.newValue;
}, Kt = function(n, t) {
  if (t === "__proto__")
    if (ln.call(n, t)) {
      if (Yt)
        return Yt(n, t).value;
    } else return;
  return n[t];
}, ou = function e() {
  var n, t, r, i, o, l, a = arguments[0], s = 1, u = arguments.length, f = !1;
  for (typeof a == "boolean" && (f = a, a = arguments[1] || {}, s = 2), (a == null || typeof a != "object" && typeof a != "function") && (a = {}); s < u; ++s)
    if (n = arguments[s], n != null)
      for (t in n)
        r = Kt(a, t), i = Kt(n, t), a !== i && (f && i && (Gt(i) || (o = Qt(i))) ? (o ? (o = !1, l = r && Qt(r) ? r : []) : l = r && Gt(r) ? r : {}, Jt(a, { name: t, newValue: e(f, l, i) })) : typeof i < "u" && Jt(a, { name: t, newValue: i }));
  return a;
};
const wn = /* @__PURE__ */ hr(ou);
function Hn(e) {
  if (typeof e != "object" || e === null)
    return !1;
  const n = Object.getPrototypeOf(e);
  return (n === null || n === Object.prototype || Object.getPrototypeOf(n) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
}
function au() {
  const e = [], n = { run: t, use: r };
  return n;
  function t(...i) {
    let o = -1;
    const l = i.pop();
    if (typeof l != "function")
      throw new TypeError("Expected function as last argument, not " + l);
    a(null, ...i);
    function a(s, ...u) {
      const f = e[++o];
      let c = -1;
      if (s) {
        l(s);
        return;
      }
      for (; ++c < i.length; )
        (u[c] === null || u[c] === void 0) && (u[c] = i[c]);
      i = u, f ? su(f, a)(...u) : l(null, ...u);
    }
  }
  function r(i) {
    if (typeof i != "function")
      throw new TypeError(
        "Expected `middelware` to be a function, not " + i
      );
    return e.push(i), n;
  }
}
function su(e, n) {
  let t;
  return r;
  function r(...l) {
    const a = e.length > l.length;
    let s;
    a && l.push(i);
    try {
      s = e.apply(this, l);
    } catch (u) {
      const f = (
        /** @type {Error} */
        u
      );
      if (a && t)
        throw f;
      return i(f);
    }
    a || (s && s.then && typeof s.then == "function" ? s.then(o, i) : s instanceof Error ? i(s) : o(s));
  }
  function i(l, ...a) {
    t || (t = !0, n(l, ...a));
  }
  function o(l) {
    i(null, l);
  }
}
const he = { basename: uu, dirname: cu, extname: fu, join: hu, sep: "/" };
function uu(e, n) {
  if (n !== void 0 && typeof n != "string")
    throw new TypeError('"ext" argument must be a string');
  Je(e);
  let t = 0, r = -1, i = e.length, o;
  if (n === void 0 || n.length === 0 || n.length > e.length) {
    for (; i--; )
      if (e.codePointAt(i) === 47) {
        if (o) {
          t = i + 1;
          break;
        }
      } else r < 0 && (o = !0, r = i + 1);
    return r < 0 ? "" : e.slice(t, r);
  }
  if (n === e)
    return "";
  let l = -1, a = n.length - 1;
  for (; i--; )
    if (e.codePointAt(i) === 47) {
      if (o) {
        t = i + 1;
        break;
      }
    } else
      l < 0 && (o = !0, l = i + 1), a > -1 && (e.codePointAt(i) === n.codePointAt(a--) ? a < 0 && (r = i) : (a = -1, r = l));
  return t === r ? r = l : r < 0 && (r = e.length), e.slice(t, r);
}
function cu(e) {
  if (Je(e), e.length === 0)
    return ".";
  let n = -1, t = e.length, r;
  for (; --t; )
    if (e.codePointAt(t) === 47) {
      if (r) {
        n = t;
        break;
      }
    } else r || (r = !0);
  return n < 0 ? e.codePointAt(0) === 47 ? "/" : "." : n === 1 && e.codePointAt(0) === 47 ? "//" : e.slice(0, n);
}
function fu(e) {
  Je(e);
  let n = e.length, t = -1, r = 0, i = -1, o = 0, l;
  for (; n--; ) {
    const a = e.codePointAt(n);
    if (a === 47) {
      if (l) {
        r = n + 1;
        break;
      }
      continue;
    }
    t < 0 && (l = !0, t = n + 1), a === 46 ? i < 0 ? i = n : o !== 1 && (o = 1) : i > -1 && (o = -1);
  }
  return i < 0 || t < 0 || // We saw a non-dot character immediately before the dot.
  o === 0 || // The (right-most) trimmed path component is exactly `..`.
  o === 1 && i === t - 1 && i === r + 1 ? "" : e.slice(i, t);
}
function hu(...e) {
  let n = -1, t;
  for (; ++n < e.length; )
    Je(e[n]), e[n] && (t = t === void 0 ? e[n] : t + "/" + e[n]);
  return t === void 0 ? "." : pu(t);
}
function pu(e) {
  Je(e);
  const n = e.codePointAt(0) === 47;
  let t = mu(e, !n);
  return t.length === 0 && !n && (t = "."), t.length > 0 && e.codePointAt(e.length - 1) === 47 && (t += "/"), n ? "/" + t : t;
}
function mu(e, n) {
  let t = "", r = 0, i = -1, o = 0, l = -1, a, s;
  for (; ++l <= e.length; ) {
    if (l < e.length)
      a = e.codePointAt(l);
    else {
      if (a === 47)
        break;
      a = 47;
    }
    if (a === 47) {
      if (!(i === l - 1 || o === 1)) if (i !== l - 1 && o === 2) {
        if (t.length < 2 || r !== 2 || t.codePointAt(t.length - 1) !== 46 || t.codePointAt(t.length - 2) !== 46) {
          if (t.length > 2) {
            if (s = t.lastIndexOf("/"), s !== t.length - 1) {
              s < 0 ? (t = "", r = 0) : (t = t.slice(0, s), r = t.length - 1 - t.lastIndexOf("/")), i = l, o = 0;
              continue;
            }
          } else if (t.length > 0) {
            t = "", r = 0, i = l, o = 0;
            continue;
          }
        }
        n && (t = t.length > 0 ? t + "/.." : "..", r = 2);
      } else
        t.length > 0 ? t += "/" + e.slice(i + 1, l) : t = e.slice(i + 1, l), r = l - i - 1;
      i = l, o = 0;
    } else a === 46 && o > -1 ? o++ : o = -1;
  }
  return t;
}
function Je(e) {
  if (typeof e != "string")
    throw new TypeError(
      "Path must be a string. Received " + JSON.stringify(e)
    );
}
const du = { cwd: gu };
function gu() {
  return "/";
}
function Un(e) {
  return !!(e !== null && typeof e == "object" && "href" in e && e.href && "protocol" in e && e.protocol && // @ts-expect-error: indexing is fine.
  e.auth === void 0);
}
function xu(e) {
  if (typeof e == "string")
    e = new URL(e);
  else if (!Un(e)) {
    const n = new TypeError(
      'The "path" argument must be of type string or an instance of URL. Received `' + e + "`"
    );
    throw n.code = "ERR_INVALID_ARG_TYPE", n;
  }
  if (e.protocol !== "file:") {
    const n = new TypeError("The URL must be of scheme file");
    throw n.code = "ERR_INVALID_URL_SCHEME", n;
  }
  return yu(e);
}
function yu(e) {
  if (e.hostname !== "") {
    const r = new TypeError(
      'File URL host must be "localhost" or empty on darwin'
    );
    throw r.code = "ERR_INVALID_FILE_URL_HOST", r;
  }
  const n = e.pathname;
  let t = -1;
  for (; ++t < n.length; )
    if (n.codePointAt(t) === 37 && n.codePointAt(t + 1) === 50) {
      const r = n.codePointAt(t + 2);
      if (r === 70 || r === 102) {
        const i = new TypeError(
          "File URL path must not include encoded / characters"
        );
        throw i.code = "ERR_INVALID_FILE_URL_PATH", i;
      }
    }
  return decodeURIComponent(n);
}
const Sn = (
  /** @type {const} */
  [
    "history",
    "path",
    "basename",
    "stem",
    "extname",
    "dirname"
  ]
);
class ai {
  /**
   * Create a new virtual file.
   *
   * `options` is treated as:
   *
   * *   `string` or `Uint8Array` — `{value: options}`
   * *   `URL` — `{path: options}`
   * *   `VFile` — shallow copies its data over to the new file
   * *   `object` — all fields are shallow copied over to the new file
   *
   * Path related fields are set in the following order (least specific to
   * most specific): `history`, `path`, `basename`, `stem`, `extname`,
   * `dirname`.
   *
   * You cannot set `dirname` or `extname` without setting either `history`,
   * `path`, `basename`, or `stem` too.
   *
   * @param {Compatible | null | undefined} [value]
   *   File value.
   * @returns
   *   New instance.
   */
  constructor(n) {
    let t;
    n ? Un(n) ? t = { path: n } : typeof n == "string" || ku(n) ? t = { value: n } : t = n : t = {}, this.cwd = "cwd" in t ? "" : du.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
    let r = -1;
    for (; ++r < Sn.length; ) {
      const o = Sn[r];
      o in t && t[o] !== void 0 && t[o] !== null && (this[o] = o === "history" ? [...t[o]] : t[o]);
    }
    let i;
    for (i in t)
      Sn.includes(i) || (this[i] = t[i]);
  }
  /**
   * Get the basename (including extname) (example: `'index.min.js'`).
   *
   * @returns {string | undefined}
   *   Basename.
   */
  get basename() {
    return typeof this.path == "string" ? he.basename(this.path) : void 0;
  }
  /**
   * Set basename (including extname) (`'index.min.js'`).
   *
   * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
   * on windows).
   * Cannot be nullified (use `file.path = file.dirname` instead).
   *
   * @param {string} basename
   *   Basename.
   * @returns {undefined}
   *   Nothing.
   */
  set basename(n) {
    En(n, "basename"), Cn(n, "basename"), this.path = he.join(this.dirname || "", n);
  }
  /**
   * Get the parent path (example: `'~'`).
   *
   * @returns {string | undefined}
   *   Dirname.
   */
  get dirname() {
    return typeof this.path == "string" ? he.dirname(this.path) : void 0;
  }
  /**
   * Set the parent path (example: `'~'`).
   *
   * Cannot be set if there’s no `path` yet.
   *
   * @param {string | undefined} dirname
   *   Dirname.
   * @returns {undefined}
   *   Nothing.
   */
  set dirname(n) {
    Zt(this.basename, "dirname"), this.path = he.join(n || "", this.basename);
  }
  /**
   * Get the extname (including dot) (example: `'.js'`).
   *
   * @returns {string | undefined}
   *   Extname.
   */
  get extname() {
    return typeof this.path == "string" ? he.extname(this.path) : void 0;
  }
  /**
   * Set the extname (including dot) (example: `'.js'`).
   *
   * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
   * on windows).
   * Cannot be set if there’s no `path` yet.
   *
   * @param {string | undefined} extname
   *   Extname.
   * @returns {undefined}
   *   Nothing.
   */
  set extname(n) {
    if (Cn(n, "extname"), Zt(this.dirname, "extname"), n) {
      if (n.codePointAt(0) !== 46)
        throw new Error("`extname` must start with `.`");
      if (n.includes(".", 1))
        throw new Error("`extname` cannot contain multiple dots");
    }
    this.path = he.join(this.dirname, this.stem + (n || ""));
  }
  /**
   * Get the full path (example: `'~/index.min.js'`).
   *
   * @returns {string}
   *   Path.
   */
  get path() {
    return this.history[this.history.length - 1];
  }
  /**
   * Set the full path (example: `'~/index.min.js'`).
   *
   * Cannot be nullified.
   * You can set a file URL (a `URL` object with a `file:` protocol) which will
   * be turned into a path with `url.fileURLToPath`.
   *
   * @param {URL | string} path
   *   Path.
   * @returns {undefined}
   *   Nothing.
   */
  set path(n) {
    Un(n) && (n = xu(n)), En(n, "path"), this.path !== n && this.history.push(n);
  }
  /**
   * Get the stem (basename w/o extname) (example: `'index.min'`).
   *
   * @returns {string | undefined}
   *   Stem.
   */
  get stem() {
    return typeof this.path == "string" ? he.basename(this.path, this.extname) : void 0;
  }
  /**
   * Set the stem (basename w/o extname) (example: `'index.min'`).
   *
   * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
   * on windows).
   * Cannot be nullified (use `file.path = file.dirname` instead).
   *
   * @param {string} stem
   *   Stem.
   * @returns {undefined}
   *   Nothing.
   */
  set stem(n) {
    En(n, "stem"), Cn(n, "stem"), this.path = he.join(this.dirname || "", n + (this.extname || ""));
  }
  // Normal prototypal methods.
  /**
   * Create a fatal message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `true` (error; file not usable)
   * and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {MessageOptions | null | undefined} [options]
   * @returns {never}
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {never}
   *   Never.
   * @throws {VFileMessage}
   *   Message.
   */
  fail(n, t, r) {
    const i = this.message(n, t, r);
    throw i.fatal = !0, i;
  }
  /**
   * Create an info message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `undefined` (info; change
   * likely not needed) and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {MessageOptions | null | undefined} [options]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {VFileMessage}
   *   Message.
   */
  info(n, t, r) {
    const i = this.message(n, t, r);
    return i.fatal = void 0, i;
  }
  /**
   * Create a message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `false` (warning; change may be
   * needed) and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {MessageOptions | null | undefined} [options]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {VFileMessage}
   *   Message.
   */
  message(n, t, r) {
    const i = new Z(
      // @ts-expect-error: the overloads are fine.
      n,
      t,
      r
    );
    return this.path && (i.name = this.path + ":" + i.name, i.file = this.path), i.fatal = !1, this.messages.push(i), i;
  }
  /**
   * Serialize the file.
   *
   * > **Note**: which encodings are supported depends on the engine.
   * > For info on Node.js, see:
   * > <https://nodejs.org/api/util.html#whatwg-supported-encodings>.
   *
   * @param {string | null | undefined} [encoding='utf8']
   *   Character encoding to understand `value` as when it’s a `Uint8Array`
   *   (default: `'utf-8'`).
   * @returns {string}
   *   Serialized file.
   */
  toString(n) {
    return this.value === void 0 ? "" : typeof this.value == "string" ? this.value : new TextDecoder(n || void 0).decode(this.value);
  }
}
function Cn(e, n) {
  if (e && e.includes(he.sep))
    throw new Error(
      "`" + n + "` cannot be a path: did not expect `" + he.sep + "`"
    );
}
function En(e, n) {
  if (!e)
    throw new Error("`" + n + "` cannot be empty");
}
function Zt(e, n) {
  if (!e)
    throw new Error("Setting `" + n + "` requires `path` to be set too");
}
function ku(e) {
  return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
const bu = (
  /**
   * @type {new <Parameters extends Array<unknown>, Result>(property: string | symbol) => (...parameters: Parameters) => Result}
   */
  /** @type {unknown} */
  /**
   * @this {Function}
   * @param {string | symbol} property
   * @returns {(...parameters: Array<unknown>) => unknown}
   */
  function(e) {
    const r = (
      /** @type {Record<string | symbol, Function>} */
      // Prototypes do exist.
      // type-coverage:ignore-next-line
      this.constructor.prototype
    ), i = r[e], o = function() {
      return i.apply(o, arguments);
    };
    return Object.setPrototypeOf(o, r), o;
  }
), wu = {}.hasOwnProperty;
class at extends bu {
  /**
   * Create a processor.
   */
  constructor() {
    super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = au();
  }
  /**
   * Copy a processor.
   *
   * @deprecated
   *   This is a private internal method and should not be used.
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   New *unfrozen* processor ({@linkcode Processor}) that is
   *   configured to work the same as its ancestor.
   *   When the descendant processor is configured in the future it does not
   *   affect the ancestral processor.
   */
  copy() {
    const n = (
      /** @type {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>} */
      new at()
    );
    let t = -1;
    for (; ++t < this.attachers.length; ) {
      const r = this.attachers[t];
      n.use(...r);
    }
    return n.data(wn(!0, {}, this.namespace)), n;
  }
  /**
   * Configure the processor with info available to all plugins.
   * Information is stored in an object.
   *
   * Typically, options can be given to a specific plugin, but sometimes it
   * makes sense to have information shared with several plugins.
   * For example, a list of HTML elements that are self-closing, which is
   * needed during all phases.
   *
   * > **Note**: setting information cannot occur on *frozen* processors.
   * > Call the processor first to create a new unfrozen processor.
   *
   * > **Note**: to register custom data in TypeScript, augment the
   * > {@linkcode Data} interface.
   *
   * @example
   *   This example show how to get and set info:
   *
   *   ```js
   *   import {unified} from 'unified'
   *
   *   const processor = unified().data('alpha', 'bravo')
   *
   *   processor.data('alpha') // => 'bravo'
   *
   *   processor.data() // => {alpha: 'bravo'}
   *
   *   processor.data({charlie: 'delta'})
   *
   *   processor.data() // => {charlie: 'delta'}
   *   ```
   *
   * @template {keyof Data} Key
   *
   * @overload
   * @returns {Data}
   *
   * @overload
   * @param {Data} dataset
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @overload
   * @param {Key} key
   * @returns {Data[Key]}
   *
   * @overload
   * @param {Key} key
   * @param {Data[Key]} value
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @param {Data | Key} [key]
   *   Key to get or set, or entire dataset to set, or nothing to get the
   *   entire dataset (optional).
   * @param {Data[Key]} [value]
   *   Value to set (optional).
   * @returns {unknown}
   *   The current processor when setting, the value at `key` when getting, or
   *   the entire dataset when getting without key.
   */
  data(n, t) {
    return typeof n == "string" ? arguments.length === 2 ? (An("data", this.frozen), this.namespace[n] = t, this) : wu.call(this.namespace, n) && this.namespace[n] || void 0 : n ? (An("data", this.frozen), this.namespace = n, this) : this.namespace;
  }
  /**
   * Freeze a processor.
   *
   * Frozen processors are meant to be extended and not to be configured
   * directly.
   *
   * When a processor is frozen it cannot be unfrozen.
   * New processors working the same way can be created by calling the
   * processor.
   *
   * It’s possible to freeze processors explicitly by calling `.freeze()`.
   * Processors freeze automatically when `.parse()`, `.run()`, `.runSync()`,
   * `.stringify()`, `.process()`, or `.processSync()` are called.
   *
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   The current processor.
   */
  freeze() {
    if (this.frozen)
      return this;
    const n = (
      /** @type {Processor} */
      /** @type {unknown} */
      this
    );
    for (; ++this.freezeIndex < this.attachers.length; ) {
      const [t, ...r] = this.attachers[this.freezeIndex];
      if (r[0] === !1)
        continue;
      r[0] === !0 && (r[0] = void 0);
      const i = t.call(n, ...r);
      typeof i == "function" && this.transformers.use(i);
    }
    return this.frozen = !0, this.freezeIndex = Number.POSITIVE_INFINITY, this;
  }
  /**
   * Parse text to a syntax tree.
   *
   * > **Note**: `parse` freezes the processor if not already *frozen*.
   *
   * > **Note**: `parse` performs the parse phase, not the run phase or other
   * > phases.
   *
   * @param {Compatible | undefined} [file]
   *   file to parse (optional); typically `string` or `VFile`; any value
   *   accepted as `x` in `new VFile(x)`.
   * @returns {ParseTree extends undefined ? Node : ParseTree}
   *   Syntax tree representing `file`.
   */
  parse(n) {
    this.freeze();
    const t = nn(n), r = this.parser || this.Parser;
    return vn("parse", r), r(String(t), t);
  }
  /**
   * Process the given file as configured on the processor.
   *
   * > **Note**: `process` freezes the processor if not already *frozen*.
   *
   * > **Note**: `process` performs the parse, run, and stringify phases.
   *
   * @overload
   * @param {Compatible | undefined} file
   * @param {ProcessCallback<VFileWithOutput<CompileResult>>} done
   * @returns {undefined}
   *
   * @overload
   * @param {Compatible | undefined} [file]
   * @returns {Promise<VFileWithOutput<CompileResult>>}
   *
   * @param {Compatible | undefined} [file]
   *   File (optional); typically `string` or `VFile`]; any value accepted as
   *   `x` in `new VFile(x)`.
   * @param {ProcessCallback<VFileWithOutput<CompileResult>> | undefined} [done]
   *   Callback (optional).
   * @returns {Promise<VFile> | undefined}
   *   Nothing if `done` is given.
   *   Otherwise a promise, rejected with a fatal error or resolved with the
   *   processed file.
   *
   *   The parsed, transformed, and compiled value is available at
   *   `file.value` (see note).
   *
   *   > **Note**: unified typically compiles by serializing: most
   *   > compilers return `string` (or `Uint8Array`).
   *   > Some compilers, such as the one configured with
   *   > [`rehype-react`][rehype-react], return other values (in this case, a
   *   > React tree).
   *   > If you’re using a compiler that doesn’t serialize, expect different
   *   > result values.
   *   >
   *   > To register custom results in TypeScript, add them to
   *   > {@linkcode CompileResultMap}.
   *
   *   [rehype-react]: https://github.com/rehypejs/rehype-react
   */
  process(n, t) {
    const r = this;
    return this.freeze(), vn("process", this.parser || this.Parser), In("process", this.compiler || this.Compiler), t ? i(void 0, t) : new Promise(i);
    function i(o, l) {
      const a = nn(n), s = (
        /** @type {HeadTree extends undefined ? Node : HeadTree} */
        /** @type {unknown} */
        r.parse(a)
      );
      r.run(s, a, function(f, c, p) {
        if (f || !c || !p)
          return u(f);
        const h = (
          /** @type {CompileTree extends undefined ? Node : CompileTree} */
          /** @type {unknown} */
          c
        ), g = r.stringify(h, p);
        Eu(g) ? p.value = g : p.result = g, u(
          f,
          /** @type {VFileWithOutput<CompileResult>} */
          p
        );
      });
      function u(f, c) {
        f || !c ? l(f) : o ? o(c) : t(void 0, c);
      }
    }
  }
  /**
   * Process the given file as configured on the processor.
   *
   * An error is thrown if asynchronous transforms are configured.
   *
   * > **Note**: `processSync` freezes the processor if not already *frozen*.
   *
   * > **Note**: `processSync` performs the parse, run, and stringify phases.
   *
   * @param {Compatible | undefined} [file]
   *   File (optional); typically `string` or `VFile`; any value accepted as
   *   `x` in `new VFile(x)`.
   * @returns {VFileWithOutput<CompileResult>}
   *   The processed file.
   *
   *   The parsed, transformed, and compiled value is available at
   *   `file.value` (see note).
   *
   *   > **Note**: unified typically compiles by serializing: most
   *   > compilers return `string` (or `Uint8Array`).
   *   > Some compilers, such as the one configured with
   *   > [`rehype-react`][rehype-react], return other values (in this case, a
   *   > React tree).
   *   > If you’re using a compiler that doesn’t serialize, expect different
   *   > result values.
   *   >
   *   > To register custom results in TypeScript, add them to
   *   > {@linkcode CompileResultMap}.
   *
   *   [rehype-react]: https://github.com/rehypejs/rehype-react
   */
  processSync(n) {
    let t = !1, r;
    return this.freeze(), vn("processSync", this.parser || this.Parser), In("processSync", this.compiler || this.Compiler), this.process(n, i), nr("processSync", "process", t), r;
    function i(o, l) {
      t = !0, Wt(o), r = l;
    }
  }
  /**
   * Run *transformers* on a syntax tree.
   *
   * > **Note**: `run` freezes the processor if not already *frozen*.
   *
   * > **Note**: `run` performs the run phase, not other phases.
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} done
   * @returns {undefined}
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   * @param {Compatible | undefined} file
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} done
   * @returns {undefined}
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   * @param {Compatible | undefined} [file]
   * @returns {Promise<TailTree extends undefined ? Node : TailTree>}
   *
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   *   Tree to transform and inspect.
   * @param {(
   *   RunCallback<TailTree extends undefined ? Node : TailTree> |
   *   Compatible
   * )} [file]
   *   File associated with `node` (optional); any value accepted as `x` in
   *   `new VFile(x)`.
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} [done]
   *   Callback (optional).
   * @returns {Promise<TailTree extends undefined ? Node : TailTree> | undefined}
   *   Nothing if `done` is given.
   *   Otherwise, a promise rejected with a fatal error or resolved with the
   *   transformed tree.
   */
  run(n, t, r) {
    er(n), this.freeze();
    const i = this.transformers;
    return !r && typeof t == "function" && (r = t, t = void 0), r ? o(void 0, r) : new Promise(o);
    function o(l, a) {
      const s = nn(t);
      i.run(n, s, u);
      function u(f, c, p) {
        const h = (
          /** @type {TailTree extends undefined ? Node : TailTree} */
          c || n
        );
        f ? a(f) : l ? l(h) : r(void 0, h, p);
      }
    }
  }
  /**
   * Run *transformers* on a syntax tree.
   *
   * An error is thrown if asynchronous transforms are configured.
   *
   * > **Note**: `runSync` freezes the processor if not already *frozen*.
   *
   * > **Note**: `runSync` performs the run phase, not other phases.
   *
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   *   Tree to transform and inspect.
   * @param {Compatible | undefined} [file]
   *   File associated with `node` (optional); any value accepted as `x` in
   *   `new VFile(x)`.
   * @returns {TailTree extends undefined ? Node : TailTree}
   *   Transformed tree.
   */
  runSync(n, t) {
    let r = !1, i;
    return this.run(n, t, o), nr("runSync", "run", r), i;
    function o(l, a) {
      Wt(l), i = a, r = !0;
    }
  }
  /**
   * Compile a syntax tree.
   *
   * > **Note**: `stringify` freezes the processor if not already *frozen*.
   *
   * > **Note**: `stringify` performs the stringify phase, not the run phase
   * > or other phases.
   *
   * @param {CompileTree extends undefined ? Node : CompileTree} tree
   *   Tree to compile.
   * @param {Compatible | undefined} [file]
   *   File associated with `node` (optional); any value accepted as `x` in
   *   `new VFile(x)`.
   * @returns {CompileResult extends undefined ? Value : CompileResult}
   *   Textual representation of the tree (see note).
   *
   *   > **Note**: unified typically compiles by serializing: most compilers
   *   > return `string` (or `Uint8Array`).
   *   > Some compilers, such as the one configured with
   *   > [`rehype-react`][rehype-react], return other values (in this case, a
   *   > React tree).
   *   > If you’re using a compiler that doesn’t serialize, expect different
   *   > result values.
   *   >
   *   > To register custom results in TypeScript, add them to
   *   > {@linkcode CompileResultMap}.
   *
   *   [rehype-react]: https://github.com/rehypejs/rehype-react
   */
  stringify(n, t) {
    this.freeze();
    const r = nn(t), i = this.compiler || this.Compiler;
    return In("stringify", i), er(n), i(n, r);
  }
  /**
   * Configure the processor to use a plugin, a list of usable values, or a
   * preset.
   *
   * If the processor is already using a plugin, the previous plugin
   * configuration is changed based on the options that are passed in.
   * In other words, the plugin is not added a second time.
   *
   * > **Note**: `use` cannot be called on *frozen* processors.
   * > Call the processor first to create a new unfrozen processor.
   *
   * @example
   *   There are many ways to pass plugins to `.use()`.
   *   This example gives an overview:
   *
   *   ```js
   *   import {unified} from 'unified'
   *
   *   unified()
   *     // Plugin with options:
   *     .use(pluginA, {x: true, y: true})
   *     // Passing the same plugin again merges configuration (to `{x: true, y: false, z: true}`):
   *     .use(pluginA, {y: false, z: true})
   *     // Plugins:
   *     .use([pluginB, pluginC])
   *     // Two plugins, the second with options:
   *     .use([pluginD, [pluginE, {}]])
   *     // Preset with plugins and settings:
   *     .use({plugins: [pluginF, [pluginG, {}]], settings: {position: false}})
   *     // Settings only:
   *     .use({settings: {position: false}})
   *   ```
   *
   * @template {Array<unknown>} [Parameters=[]]
   * @template {Node | string | undefined} [Input=undefined]
   * @template [Output=Input]
   *
   * @overload
   * @param {Preset | null | undefined} [preset]
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @overload
   * @param {PluggableList} list
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @overload
   * @param {Plugin<Parameters, Input, Output>} plugin
   * @param {...(Parameters | [boolean])} parameters
   * @returns {UsePlugin<ParseTree, HeadTree, TailTree, CompileTree, CompileResult, Input, Output>}
   *
   * @param {PluggableList | Plugin | Preset | null | undefined} value
   *   Usable value.
   * @param {...unknown} parameters
   *   Parameters, when a plugin is given as a usable value.
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   Current processor.
   */
  use(n, ...t) {
    const r = this.attachers, i = this.namespace;
    if (An("use", this.frozen), n != null) if (typeof n == "function")
      s(n, t);
    else if (typeof n == "object")
      Array.isArray(n) ? a(n) : l(n);
    else
      throw new TypeError("Expected usable value, not `" + n + "`");
    return this;
    function o(u) {
      if (typeof u == "function")
        s(u, []);
      else if (typeof u == "object")
        if (Array.isArray(u)) {
          const [f, ...c] = (
            /** @type {PluginTuple<Array<unknown>>} */
            u
          );
          s(f, c);
        } else
          l(u);
      else
        throw new TypeError("Expected usable value, not `" + u + "`");
    }
    function l(u) {
      if (!("plugins" in u) && !("settings" in u))
        throw new Error(
          "Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither"
        );
      a(u.plugins), u.settings && (i.settings = wn(!0, i.settings, u.settings));
    }
    function a(u) {
      let f = -1;
      if (u != null) if (Array.isArray(u))
        for (; ++f < u.length; ) {
          const c = u[f];
          o(c);
        }
      else
        throw new TypeError("Expected a list of plugins, not `" + u + "`");
    }
    function s(u, f) {
      let c = -1, p = -1;
      for (; ++c < r.length; )
        if (r[c][0] === u) {
          p = c;
          break;
        }
      if (p === -1)
        r.push([u, ...f]);
      else if (f.length > 0) {
        let [h, ...g] = f;
        const y = r[p][1];
        Hn(y) && Hn(h) && (h = wn(!0, y, h)), r[p] = [u, h, ...g];
      }
    }
  }
}
const Su = new at().freeze();
function vn(e, n) {
  if (typeof n != "function")
    throw new TypeError("Cannot `" + e + "` without `parser`");
}
function In(e, n) {
  if (typeof n != "function")
    throw new TypeError("Cannot `" + e + "` without `compiler`");
}
function An(e, n) {
  if (n)
    throw new Error(
      "Cannot call `" + e + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`."
    );
}
function er(e) {
  if (!Hn(e) || typeof e.type != "string")
    throw new TypeError("Expected node, got `" + e + "`");
}
function nr(e, n, t) {
  if (!t)
    throw new Error(
      "`" + e + "` finished async. Use `" + n + "` instead"
    );
}
function nn(e) {
  return Cu(e) ? e : new ai(e);
}
function Cu(e) {
  return !!(e && typeof e == "object" && "message" in e && "messages" in e);
}
function Eu(e) {
  return typeof e == "string" || vu(e);
}
function vu(e) {
  return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
const Iu = "https://github.com/remarkjs/react-markdown/blob/main/changelog.md", tr = [], rr = { allowDangerousHtml: !0 }, Au = /^(https?|ircs?|mailto|xmpp)$/i, Tu = [
  { from: "astPlugins", id: "remove-buggy-html-in-markdown-parser" },
  { from: "allowDangerousHtml", id: "remove-buggy-html-in-markdown-parser" },
  {
    from: "allowNode",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "allowElement"
  },
  {
    from: "allowedTypes",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "allowedElements"
  },
  { from: "className", id: "remove-classname" },
  {
    from: "disallowedTypes",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "disallowedElements"
  },
  { from: "escapeHtml", id: "remove-buggy-html-in-markdown-parser" },
  { from: "includeElementIndex", id: "#remove-includeelementindex" },
  {
    from: "includeNodeIndex",
    id: "change-includenodeindex-to-includeelementindex"
  },
  { from: "linkTarget", id: "remove-linktarget" },
  { from: "plugins", id: "change-plugins-to-remarkplugins", to: "remarkPlugins" },
  { from: "rawSourcePos", id: "#remove-rawsourcepos" },
  { from: "renderers", id: "change-renderers-to-components", to: "components" },
  { from: "source", id: "change-source-to-children", to: "children" },
  { from: "sourcePos", id: "#remove-sourcepos" },
  { from: "transformImageUri", id: "#add-urltransform", to: "urlTransform" },
  { from: "transformLinkUri", id: "#add-urltransform", to: "urlTransform" }
];
function Pu(e) {
  const n = Du(e), t = Nu(e);
  return zu(n.runSync(n.parse(t), t), e);
}
function Du(e) {
  const n = e.rehypePlugins || tr, t = e.remarkPlugins || tr, r = e.remarkRehypeOptions ? { ...e.remarkRehypeOptions, ...rr } : rr;
  return Su().use(us).use(t).use(lu, r).use(n);
}
function Nu(e) {
  const n = e.children || "", t = new ai();
  return typeof n == "string" && (t.value = n), t;
}
function zu(e, n) {
  const t = n.allowedElements, r = n.allowElement, i = n.components, o = n.disallowedElements, l = n.skipHtml, a = n.unwrapDisallowed, s = n.urlTransform || Lu;
  for (const f of Tu)
    Object.hasOwn(n, f.from) && ("" + f.from + (f.to ? "use `" + f.to + "` instead" : "remove it") + Iu + f.id, void 0);
  return ot(e, u), ql(e, {
    Fragment: x.Fragment,
    components: i,
    ignoreInvalidStyle: !0,
    jsx: x.jsx,
    jsxs: x.jsxs,
    passKeys: !0,
    passNode: !0
  });
  function u(f, c, p) {
    if (f.type === "raw" && p && typeof c == "number")
      return l ? p.children.splice(c, 1) : p.children[c] = { type: "text", value: f.value }, c;
    if (f.type === "element") {
      let h;
      for (h in yn)
        if (Object.hasOwn(yn, h) && Object.hasOwn(f.properties, h)) {
          const g = f.properties[h], y = yn[h];
          (y === null || y.includes(f.tagName)) && (f.properties[h] = s(String(g || ""), h, f));
        }
    }
    if (f.type === "element") {
      let h = t ? !t.includes(f.tagName) : o ? o.includes(f.tagName) : !1;
      if (!h && r && typeof c == "number" && (h = !r(f, c, p)), h && p && typeof c == "number")
        return a && f.children ? p.children.splice(c, 1, ...f.children) : p.children.splice(c, 1), c;
    }
  }
}
function Lu(e) {
  const n = e.indexOf(":"), t = e.indexOf("?"), r = e.indexOf("#"), i = e.indexOf("/");
  return (
    // If there is no protocol, it’s relative.
    n === -1 || // If the first colon is after a `?`, `#`, or `/`, it’s not a protocol.
    i !== -1 && n > i || t !== -1 && n > t || r !== -1 && n > r || // It is a protocol, it should be allowed.
    Au.test(e.slice(0, n)) ? e : ""
  );
}
function ir(e, n) {
  const t = String(e);
  if (typeof n != "string")
    throw new TypeError("Expected character");
  let r = 0, i = t.indexOf(n);
  for (; i !== -1; )
    r++, i = t.indexOf(n, i + n.length);
  return r;
}
function Fu(e) {
  if (typeof e != "string")
    throw new TypeError("Expected a string");
  return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
function ju(e, n, t) {
  const i = dn((t || {}).ignore || []), o = _u(n);
  let l = -1;
  for (; ++l < o.length; )
    li(e, "text", a);
  function a(u, f) {
    let c = -1, p;
    for (; ++c < f.length; ) {
      const h = f[c], g = p ? p.children : void 0;
      if (i(
        h,
        g ? g.indexOf(h) : void 0,
        p
      ))
        return;
      p = h;
    }
    if (p)
      return s(u, f);
  }
  function s(u, f) {
    const c = f[f.length - 1], p = o[l][0], h = o[l][1];
    let g = 0;
    const E = c.children.indexOf(u);
    let k = !1, A = [];
    p.lastIndex = 0;
    let v = p.exec(u.value);
    for (; v; ) {
      const L = v.index, F = {
        index: v.index,
        input: v.input,
        stack: [...f, u]
      };
      let S = h(...v, F);
      if (typeof S == "string" && (S = S.length > 0 ? { type: "text", value: S } : void 0), S === !1 ? p.lastIndex = L + 1 : (g !== L && A.push({
        type: "text",
        value: u.value.slice(g, L)
      }), Array.isArray(S) ? A.push(...S) : S && A.push(S), g = L + v[0].length, k = !0), !p.global)
        break;
      v = p.exec(u.value);
    }
    return k ? (g < u.value.length && A.push({ type: "text", value: u.value.slice(g) }), c.children.splice(E, 1, ...A)) : A = [u], E + A.length;
  }
}
function _u(e) {
  const n = [];
  if (!Array.isArray(e))
    throw new TypeError("Expected find and replace tuple or list of tuples");
  const t = !e[0] || Array.isArray(e[0]) ? e : [e];
  let r = -1;
  for (; ++r < t.length; ) {
    const i = t[r];
    n.push([Ru(i[0]), Mu(i[1])]);
  }
  return n;
}
function Ru(e) {
  return typeof e == "string" ? new RegExp(Fu(e), "g") : e;
}
function Mu(e) {
  return typeof e == "function" ? e : function() {
    return e;
  };
}
const Tn = "phrasing", Pn = ["autolink", "link", "image", "label"];
function Ou() {
  return {
    transforms: [Wu],
    enter: {
      literalAutolink: Hu,
      literalAutolinkEmail: Dn,
      literalAutolinkHttp: Dn,
      literalAutolinkWww: Dn
    },
    exit: {
      literalAutolink: qu,
      literalAutolinkEmail: Vu,
      literalAutolinkHttp: Uu,
      literalAutolinkWww: $u
    }
  };
}
function Bu() {
  return {
    unsafe: [
      {
        character: "@",
        before: "[+\\-.\\w]",
        after: "[\\-.\\w]",
        inConstruct: Tn,
        notInConstruct: Pn
      },
      {
        character: ".",
        before: "[Ww]",
        after: "[\\-.\\w]",
        inConstruct: Tn,
        notInConstruct: Pn
      },
      {
        character: ":",
        before: "[ps]",
        after: "\\/",
        inConstruct: Tn,
        notInConstruct: Pn
      }
    ]
  };
}
function Hu(e) {
  this.enter({ type: "link", title: null, url: "", children: [] }, e);
}
function Dn(e) {
  this.config.enter.autolinkProtocol.call(this, e);
}
function Uu(e) {
  this.config.exit.autolinkProtocol.call(this, e);
}
function $u(e) {
  this.config.exit.data.call(this, e);
  const n = this.stack[this.stack.length - 1];
  n.type, n.url = "http://" + this.sliceSerialize(e);
}
function Vu(e) {
  this.config.exit.autolinkEmail.call(this, e);
}
function qu(e) {
  this.exit(e);
}
function Wu(e) {
  ju(
    e,
    [
      [/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, Xu],
      [new RegExp("(?<=^|\\s|\\p{P}|\\p{S})([-.\\w+]+)@([-\\w]+(?:\\.[-\\w]+)+)", "gu"), Yu]
    ],
    { ignore: ["link", "linkReference"] }
  );
}
function Xu(e, n, t, r, i) {
  let o = "";
  if (!si(i) || (/^w/i.test(n) && (t = n + t, n = "", o = "http://"), !Qu(t)))
    return !1;
  const l = Gu(t + r);
  if (!l[0]) return !1;
  const a = {
    type: "link",
    title: null,
    url: o + n + l[0],
    children: [{ type: "text", value: n + l[0] }]
  };
  return l[1] ? [a, { type: "text", value: l[1] }] : a;
}
function Yu(e, n, t, r) {
  return (
    // Not an expected previous character.
    !si(r, !0) || // Label ends in not allowed character.
    /[-\d_]$/.test(t) ? !1 : {
      type: "link",
      title: null,
      url: "mailto:" + n + "@" + t,
      children: [{ type: "text", value: n + "@" + t }]
    }
  );
}
function Qu(e) {
  const n = e.split(".");
  return !(n.length < 2 || n[n.length - 1] && (/_/.test(n[n.length - 1]) || !/[a-zA-Z\d]/.test(n[n.length - 1])) || n[n.length - 2] && (/_/.test(n[n.length - 2]) || !/[a-zA-Z\d]/.test(n[n.length - 2])));
}
function Gu(e) {
  const n = /[!"&'),.:;<>?\]}]+$/.exec(e);
  if (!n)
    return [e, void 0];
  e = e.slice(0, n.index);
  let t = n[0], r = t.indexOf(")");
  const i = ir(e, "(");
  let o = ir(e, ")");
  for (; r !== -1 && i > o; )
    e += t.slice(0, r + 1), t = t.slice(r + 1), r = t.indexOf(")"), o++;
  return [e, t];
}
function si(e, n) {
  const t = e.input.charCodeAt(e.index - 1);
  return (e.index === 0 || Pe(t) || hn(t)) && // If it’s an email, the previous character should not be a slash.
  (!n || t !== 47);
}
ui.peek = lc;
function Ju() {
  this.buffer();
}
function Ku(e) {
  this.enter({ type: "footnoteReference", identifier: "", label: "" }, e);
}
function Zu() {
  this.buffer();
}
function ec(e) {
  this.enter(
    { type: "footnoteDefinition", identifier: "", label: "", children: [] },
    e
  );
}
function nc(e) {
  const n = this.resume(), t = this.stack[this.stack.length - 1];
  t.type, t.identifier = fe(
    this.sliceSerialize(e)
  ).toLowerCase(), t.label = n;
}
function tc(e) {
  this.exit(e);
}
function rc(e) {
  const n = this.resume(), t = this.stack[this.stack.length - 1];
  t.type, t.identifier = fe(
    this.sliceSerialize(e)
  ).toLowerCase(), t.label = n;
}
function ic(e) {
  this.exit(e);
}
function lc() {
  return "[";
}
function ui(e, n, t, r) {
  const i = t.createTracker(r);
  let o = i.move("[^");
  const l = t.enter("footnoteReference"), a = t.enter("reference");
  return o += i.move(
    t.safe(t.associationId(e), { after: "]", before: o })
  ), a(), l(), o += i.move("]"), o;
}
function oc() {
  return {
    enter: {
      gfmFootnoteCallString: Ju,
      gfmFootnoteCall: Ku,
      gfmFootnoteDefinitionLabelString: Zu,
      gfmFootnoteDefinition: ec
    },
    exit: {
      gfmFootnoteCallString: nc,
      gfmFootnoteCall: tc,
      gfmFootnoteDefinitionLabelString: rc,
      gfmFootnoteDefinition: ic
    }
  };
}
function ac(e) {
  let n = !1;
  return e && e.firstLineBlank && (n = !0), {
    handlers: { footnoteDefinition: t, footnoteReference: ui },
    // This is on by default already.
    unsafe: [{ character: "[", inConstruct: ["label", "phrasing", "reference"] }]
  };
  function t(r, i, o, l) {
    const a = o.createTracker(l);
    let s = a.move("[^");
    const u = o.enter("footnoteDefinition"), f = o.enter("label");
    return s += a.move(
      o.safe(o.associationId(r), { before: s, after: "]" })
    ), f(), s += a.move("]:"), r.children && r.children.length > 0 && (a.shift(4), s += a.move(
      (n ? `
` : " ") + o.indentLines(
        o.containerFlow(r, a.current()),
        n ? ci : sc
      )
    )), u(), s;
  }
}
function sc(e, n, t) {
  return n === 0 ? e : ci(e, n, t);
}
function ci(e, n, t) {
  return (t ? "" : "    ") + e;
}
const uc = [
  "autolink",
  "destinationLiteral",
  "destinationRaw",
  "reference",
  "titleQuote",
  "titleApostrophe"
];
fi.peek = mc;
function cc() {
  return {
    canContainEols: ["delete"],
    enter: { strikethrough: hc },
    exit: { strikethrough: pc }
  };
}
function fc() {
  return {
    unsafe: [
      {
        character: "~",
        inConstruct: "phrasing",
        notInConstruct: uc
      }
    ],
    handlers: { delete: fi }
  };
}
function hc(e) {
  this.enter({ type: "delete", children: [] }, e);
}
function pc(e) {
  this.exit(e);
}
function fi(e, n, t, r) {
  const i = t.createTracker(r), o = t.enter("strikethrough");
  let l = i.move("~~");
  return l += t.containerPhrasing(e, {
    ...i.current(),
    before: l,
    after: "~"
  }), l += i.move("~~"), o(), l;
}
function mc() {
  return "~";
}
function dc(e) {
  return e.length;
}
function gc(e, n) {
  const t = n || {}, r = (t.align || []).concat(), i = t.stringLength || dc, o = [], l = [], a = [], s = [];
  let u = 0, f = -1;
  for (; ++f < e.length; ) {
    const y = [], E = [];
    let k = -1;
    for (e[f].length > u && (u = e[f].length); ++k < e[f].length; ) {
      const A = xc(e[f][k]);
      if (t.alignDelimiters !== !1) {
        const v = i(A);
        E[k] = v, (s[k] === void 0 || v > s[k]) && (s[k] = v);
      }
      y.push(A);
    }
    l[f] = y, a[f] = E;
  }
  let c = -1;
  if (typeof r == "object" && "length" in r)
    for (; ++c < u; )
      o[c] = lr(r[c]);
  else {
    const y = lr(r);
    for (; ++c < u; )
      o[c] = y;
  }
  c = -1;
  const p = [], h = [];
  for (; ++c < u; ) {
    const y = o[c];
    let E = "", k = "";
    y === 99 ? (E = ":", k = ":") : y === 108 ? E = ":" : y === 114 && (k = ":");
    let A = t.alignDelimiters === !1 ? 1 : Math.max(
      1,
      s[c] - E.length - k.length
    );
    const v = E + "-".repeat(A) + k;
    t.alignDelimiters !== !1 && (A = E.length + A + k.length, A > s[c] && (s[c] = A), h[c] = A), p[c] = v;
  }
  l.splice(1, 0, p), a.splice(1, 0, h), f = -1;
  const g = [];
  for (; ++f < l.length; ) {
    const y = l[f], E = a[f];
    c = -1;
    const k = [];
    for (; ++c < u; ) {
      const A = y[c] || "";
      let v = "", L = "";
      if (t.alignDelimiters !== !1) {
        const F = s[c] - (E[c] || 0), S = o[c];
        S === 114 ? v = " ".repeat(F) : S === 99 ? F % 2 ? (v = " ".repeat(F / 2 + 0.5), L = " ".repeat(F / 2 - 0.5)) : (v = " ".repeat(F / 2), L = v) : L = " ".repeat(F);
      }
      t.delimiterStart !== !1 && !c && k.push("|"), t.padding !== !1 && // Don’t add the opening space if we’re not aligning and the cell is
      // empty: there will be a closing space.
      !(t.alignDelimiters === !1 && A === "") && (t.delimiterStart !== !1 || c) && k.push(" "), t.alignDelimiters !== !1 && k.push(v), k.push(A), t.alignDelimiters !== !1 && k.push(L), t.padding !== !1 && k.push(" "), (t.delimiterEnd !== !1 || c !== u - 1) && k.push("|");
    }
    g.push(
      t.delimiterEnd === !1 ? k.join("").replace(/ +$/, "") : k.join("")
    );
  }
  return g.join(`
`);
}
function xc(e) {
  return e == null ? "" : String(e);
}
function lr(e) {
  const n = typeof e == "string" ? e.codePointAt(0) : 0;
  return n === 67 || n === 99 ? 99 : n === 76 || n === 108 ? 108 : n === 82 || n === 114 ? 114 : 0;
}
function yc(e, n, t, r) {
  const i = t.enter("blockquote"), o = t.createTracker(r);
  o.move("> "), o.shift(2);
  const l = t.indentLines(
    t.containerFlow(e, o.current()),
    kc
  );
  return i(), l;
}
function kc(e, n, t) {
  return ">" + (t ? "" : " ") + e;
}
function bc(e, n) {
  return or(e, n.inConstruct, !0) && !or(e, n.notInConstruct, !1);
}
function or(e, n, t) {
  if (typeof n == "string" && (n = [n]), !n || n.length === 0)
    return t;
  let r = -1;
  for (; ++r < n.length; )
    if (e.includes(n[r]))
      return !0;
  return !1;
}
function ar(e, n, t, r) {
  let i = -1;
  for (; ++i < t.unsafe.length; )
    if (t.unsafe[i].character === `
` && bc(t.stack, t.unsafe[i]))
      return /[ \t]/.test(r.before) ? "" : " ";
  return `\\
`;
}
function wc(e, n) {
  const t = String(e);
  let r = t.indexOf(n), i = r, o = 0, l = 0;
  if (typeof n != "string")
    throw new TypeError("Expected substring");
  for (; r !== -1; )
    r === i ? ++o > l && (l = o) : o = 1, i = r + n.length, r = t.indexOf(n, i);
  return l;
}
function Sc(e, n) {
  return !!(n.options.fences === !1 && e.value && // If there’s no info…
  !e.lang && // And there’s a non-whitespace character…
  /[^ \r\n]/.test(e.value) && // And the value doesn’t start or end in a blank…
  !/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value));
}
function Cc(e) {
  const n = e.options.fence || "`";
  if (n !== "`" && n !== "~")
    throw new Error(
      "Cannot serialize code with `" + n + "` for `options.fence`, expected `` ` `` or `~`"
    );
  return n;
}
function Ec(e, n, t, r) {
  const i = Cc(t), o = e.value || "", l = i === "`" ? "GraveAccent" : "Tilde";
  if (Sc(e, t)) {
    const c = t.enter("codeIndented"), p = t.indentLines(o, vc);
    return c(), p;
  }
  const a = t.createTracker(r), s = i.repeat(Math.max(wc(o, i) + 1, 3)), u = t.enter("codeFenced");
  let f = a.move(s);
  if (e.lang) {
    const c = t.enter(`codeFencedLang${l}`);
    f += a.move(
      t.safe(e.lang, {
        before: f,
        after: " ",
        encode: ["`"],
        ...a.current()
      })
    ), c();
  }
  if (e.lang && e.meta) {
    const c = t.enter(`codeFencedMeta${l}`);
    f += a.move(" "), f += a.move(
      t.safe(e.meta, {
        before: f,
        after: `
`,
        encode: ["`"],
        ...a.current()
      })
    ), c();
  }
  return f += a.move(`
`), o && (f += a.move(o + `
`)), f += a.move(s), u(), f;
}
function vc(e, n, t) {
  return (t ? "" : "    ") + e;
}
function st(e) {
  const n = e.options.quote || '"';
  if (n !== '"' && n !== "'")
    throw new Error(
      "Cannot serialize title with `" + n + "` for `options.quote`, expected `\"`, or `'`"
    );
  return n;
}
function Ic(e, n, t, r) {
  const i = st(t), o = i === '"' ? "Quote" : "Apostrophe", l = t.enter("definition");
  let a = t.enter("label");
  const s = t.createTracker(r);
  let u = s.move("[");
  return u += s.move(
    t.safe(t.associationId(e), {
      before: u,
      after: "]",
      ...s.current()
    })
  ), u += s.move("]: "), a(), // If there’s no url, or…
  !e.url || // If there are control characters or whitespace.
  /[\0- \u007F]/.test(e.url) ? (a = t.enter("destinationLiteral"), u += s.move("<"), u += s.move(
    t.safe(e.url, { before: u, after: ">", ...s.current() })
  ), u += s.move(">")) : (a = t.enter("destinationRaw"), u += s.move(
    t.safe(e.url, {
      before: u,
      after: e.title ? " " : `
`,
      ...s.current()
    })
  )), a(), e.title && (a = t.enter(`title${o}`), u += s.move(" " + i), u += s.move(
    t.safe(e.title, {
      before: u,
      after: i,
      ...s.current()
    })
  ), u += s.move(i), a()), l(), u;
}
function Ac(e) {
  const n = e.options.emphasis || "*";
  if (n !== "*" && n !== "_")
    throw new Error(
      "Cannot serialize emphasis with `" + n + "` for `options.emphasis`, expected `*`, or `_`"
    );
  return n;
}
function Ye(e) {
  return "&#x" + e.toString(16).toUpperCase() + ";";
}
function cn(e, n, t) {
  const r = _e(e), i = _e(n);
  return r === void 0 ? i === void 0 ? (
    // Letter inside:
    // we have to encode *both* letters for `_` as it is looser.
    // it already forms for `*` (and GFMs `~`).
    t === "_" ? { inside: !0, outside: !0 } : { inside: !1, outside: !1 }
  ) : i === 1 ? (
    // Whitespace inside: encode both (letter, whitespace).
    { inside: !0, outside: !0 }
  ) : (
    // Punctuation inside: encode outer (letter)
    { inside: !1, outside: !0 }
  ) : r === 1 ? i === void 0 ? (
    // Letter inside: already forms.
    { inside: !1, outside: !1 }
  ) : i === 1 ? (
    // Whitespace inside: encode both (whitespace).
    { inside: !0, outside: !0 }
  ) : (
    // Punctuation inside: already forms.
    { inside: !1, outside: !1 }
  ) : i === void 0 ? (
    // Letter inside: already forms.
    { inside: !1, outside: !1 }
  ) : i === 1 ? (
    // Whitespace inside: encode inner (whitespace).
    { inside: !0, outside: !1 }
  ) : (
    // Punctuation inside: already forms.
    { inside: !1, outside: !1 }
  );
}
hi.peek = Tc;
function hi(e, n, t, r) {
  const i = Ac(t), o = t.enter("emphasis"), l = t.createTracker(r), a = l.move(i);
  let s = l.move(
    t.containerPhrasing(e, {
      after: i,
      before: a,
      ...l.current()
    })
  );
  const u = s.charCodeAt(0), f = cn(
    r.before.charCodeAt(r.before.length - 1),
    u,
    i
  );
  f.inside && (s = Ye(u) + s.slice(1));
  const c = s.charCodeAt(s.length - 1), p = cn(r.after.charCodeAt(0), c, i);
  p.inside && (s = s.slice(0, -1) + Ye(c));
  const h = l.move(i);
  return o(), t.attentionEncodeSurroundingInfo = {
    after: p.outside,
    before: f.outside
  }, a + s + h;
}
function Tc(e, n, t) {
  return t.options.emphasis || "*";
}
function Pc(e, n) {
  let t = !1;
  return ot(e, function(r) {
    if ("value" in r && /\r?\n|\r/.test(r.value) || r.type === "break")
      return t = !0, On;
  }), !!((!e.depth || e.depth < 3) && Zn(e) && (n.options.setext || t));
}
function Dc(e, n, t, r) {
  const i = Math.max(Math.min(6, e.depth || 1), 1), o = t.createTracker(r);
  if (Pc(e, t)) {
    const f = t.enter("headingSetext"), c = t.enter("phrasing"), p = t.containerPhrasing(e, {
      ...o.current(),
      before: `
`,
      after: `
`
    });
    return c(), f(), p + `
` + (i === 1 ? "=" : "-").repeat(
      // The whole size…
      p.length - // Minus the position of the character after the last EOL (or
      // 0 if there is none)…
      (Math.max(p.lastIndexOf("\r"), p.lastIndexOf(`
`)) + 1)
    );
  }
  const l = "#".repeat(i), a = t.enter("headingAtx"), s = t.enter("phrasing");
  o.move(l + " ");
  let u = t.containerPhrasing(e, {
    before: "# ",
    after: `
`,
    ...o.current()
  });
  return /^[\t ]/.test(u) && (u = Ye(u.charCodeAt(0)) + u.slice(1)), u = u ? l + " " + u : l, t.options.closeAtx && (u += " " + l), s(), a(), u;
}
pi.peek = Nc;
function pi(e) {
  return e.value || "";
}
function Nc() {
  return "<";
}
mi.peek = zc;
function mi(e, n, t, r) {
  const i = st(t), o = i === '"' ? "Quote" : "Apostrophe", l = t.enter("image");
  let a = t.enter("label");
  const s = t.createTracker(r);
  let u = s.move("![");
  return u += s.move(
    t.safe(e.alt, { before: u, after: "]", ...s.current() })
  ), u += s.move("]("), a(), // If there’s no url but there is a title…
  !e.url && e.title || // If there are control characters or whitespace.
  /[\0- \u007F]/.test(e.url) ? (a = t.enter("destinationLiteral"), u += s.move("<"), u += s.move(
    t.safe(e.url, { before: u, after: ">", ...s.current() })
  ), u += s.move(">")) : (a = t.enter("destinationRaw"), u += s.move(
    t.safe(e.url, {
      before: u,
      after: e.title ? " " : ")",
      ...s.current()
    })
  )), a(), e.title && (a = t.enter(`title${o}`), u += s.move(" " + i), u += s.move(
    t.safe(e.title, {
      before: u,
      after: i,
      ...s.current()
    })
  ), u += s.move(i), a()), u += s.move(")"), l(), u;
}
function zc() {
  return "!";
}
di.peek = Lc;
function di(e, n, t, r) {
  const i = e.referenceType, o = t.enter("imageReference");
  let l = t.enter("label");
  const a = t.createTracker(r);
  let s = a.move("![");
  const u = t.safe(e.alt, {
    before: s,
    after: "]",
    ...a.current()
  });
  s += a.move(u + "]["), l();
  const f = t.stack;
  t.stack = [], l = t.enter("reference");
  const c = t.safe(t.associationId(e), {
    before: s,
    after: "]",
    ...a.current()
  });
  return l(), t.stack = f, o(), i === "full" || !u || u !== c ? s += a.move(c + "]") : i === "shortcut" ? s = s.slice(0, -1) : s += a.move("]"), s;
}
function Lc() {
  return "!";
}
gi.peek = Fc;
function gi(e, n, t) {
  let r = e.value || "", i = "`", o = -1;
  for (; new RegExp("(^|[^`])" + i + "([^`]|$)").test(r); )
    i += "`";
  for (/[^ \r\n]/.test(r) && (/^[ \r\n]/.test(r) && /[ \r\n]$/.test(r) || /^`|`$/.test(r)) && (r = " " + r + " "); ++o < t.unsafe.length; ) {
    const l = t.unsafe[o], a = t.compilePattern(l);
    let s;
    if (l.atBreak)
      for (; s = a.exec(r); ) {
        let u = s.index;
        r.charCodeAt(u) === 10 && r.charCodeAt(u - 1) === 13 && u--, r = r.slice(0, u) + " " + r.slice(s.index + 1);
      }
  }
  return i + r + i;
}
function Fc() {
  return "`";
}
function xi(e, n) {
  const t = Zn(e);
  return !!(!n.options.resourceLink && // If there’s a url…
  e.url && // And there’s a no title…
  !e.title && // And the content of `node` is a single text node…
  e.children && e.children.length === 1 && e.children[0].type === "text" && // And if the url is the same as the content…
  (t === e.url || "mailto:" + t === e.url) && // And that starts w/ a protocol…
  /^[a-z][a-z+.-]+:/i.test(e.url) && // And that doesn’t contain ASCII control codes (character escapes and
  // references don’t work), space, or angle brackets…
  !/[\0- <>\u007F]/.test(e.url));
}
yi.peek = jc;
function yi(e, n, t, r) {
  const i = st(t), o = i === '"' ? "Quote" : "Apostrophe", l = t.createTracker(r);
  let a, s;
  if (xi(e, t)) {
    const f = t.stack;
    t.stack = [], a = t.enter("autolink");
    let c = l.move("<");
    return c += l.move(
      t.containerPhrasing(e, {
        before: c,
        after: ">",
        ...l.current()
      })
    ), c += l.move(">"), a(), t.stack = f, c;
  }
  a = t.enter("link"), s = t.enter("label");
  let u = l.move("[");
  return u += l.move(
    t.containerPhrasing(e, {
      before: u,
      after: "](",
      ...l.current()
    })
  ), u += l.move("]("), s(), // If there’s no url but there is a title…
  !e.url && e.title || // If there are control characters or whitespace.
  /[\0- \u007F]/.test(e.url) ? (s = t.enter("destinationLiteral"), u += l.move("<"), u += l.move(
    t.safe(e.url, { before: u, after: ">", ...l.current() })
  ), u += l.move(">")) : (s = t.enter("destinationRaw"), u += l.move(
    t.safe(e.url, {
      before: u,
      after: e.title ? " " : ")",
      ...l.current()
    })
  )), s(), e.title && (s = t.enter(`title${o}`), u += l.move(" " + i), u += l.move(
    t.safe(e.title, {
      before: u,
      after: i,
      ...l.current()
    })
  ), u += l.move(i), s()), u += l.move(")"), a(), u;
}
function jc(e, n, t) {
  return xi(e, t) ? "<" : "[";
}
ki.peek = _c;
function ki(e, n, t, r) {
  const i = e.referenceType, o = t.enter("linkReference");
  let l = t.enter("label");
  const a = t.createTracker(r);
  let s = a.move("[");
  const u = t.containerPhrasing(e, {
    before: s,
    after: "]",
    ...a.current()
  });
  s += a.move(u + "]["), l();
  const f = t.stack;
  t.stack = [], l = t.enter("reference");
  const c = t.safe(t.associationId(e), {
    before: s,
    after: "]",
    ...a.current()
  });
  return l(), t.stack = f, o(), i === "full" || !u || u !== c ? s += a.move(c + "]") : i === "shortcut" ? s = s.slice(0, -1) : s += a.move("]"), s;
}
function _c() {
  return "[";
}
function ut(e) {
  const n = e.options.bullet || "*";
  if (n !== "*" && n !== "+" && n !== "-")
    throw new Error(
      "Cannot serialize items with `" + n + "` for `options.bullet`, expected `*`, `+`, or `-`"
    );
  return n;
}
function Rc(e) {
  const n = ut(e), t = e.options.bulletOther;
  if (!t)
    return n === "*" ? "-" : "*";
  if (t !== "*" && t !== "+" && t !== "-")
    throw new Error(
      "Cannot serialize items with `" + t + "` for `options.bulletOther`, expected `*`, `+`, or `-`"
    );
  if (t === n)
    throw new Error(
      "Expected `bullet` (`" + n + "`) and `bulletOther` (`" + t + "`) to be different"
    );
  return t;
}
function Mc(e) {
  const n = e.options.bulletOrdered || ".";
  if (n !== "." && n !== ")")
    throw new Error(
      "Cannot serialize items with `" + n + "` for `options.bulletOrdered`, expected `.` or `)`"
    );
  return n;
}
function bi(e) {
  const n = e.options.rule || "*";
  if (n !== "*" && n !== "-" && n !== "_")
    throw new Error(
      "Cannot serialize rules with `" + n + "` for `options.rule`, expected `*`, `-`, or `_`"
    );
  return n;
}
function Oc(e, n, t, r) {
  const i = t.enter("list"), o = t.bulletCurrent;
  let l = e.ordered ? Mc(t) : ut(t);
  const a = e.ordered ? l === "." ? ")" : "." : Rc(t);
  let s = n && t.bulletLastUsed ? l === t.bulletLastUsed : !1;
  if (!e.ordered) {
    const f = e.children ? e.children[0] : void 0;
    if (
      // Bullet could be used as a thematic break marker:
      (l === "*" || l === "-") && // Empty first list item:
      f && (!f.children || !f.children[0]) && // Directly in two other list items:
      t.stack[t.stack.length - 1] === "list" && t.stack[t.stack.length - 2] === "listItem" && t.stack[t.stack.length - 3] === "list" && t.stack[t.stack.length - 4] === "listItem" && // That are each the first child.
      t.indexStack[t.indexStack.length - 1] === 0 && t.indexStack[t.indexStack.length - 2] === 0 && t.indexStack[t.indexStack.length - 3] === 0 && (s = !0), bi(t) === l && f
    ) {
      let c = -1;
      for (; ++c < e.children.length; ) {
        const p = e.children[c];
        if (p && p.type === "listItem" && p.children && p.children[0] && p.children[0].type === "thematicBreak") {
          s = !0;
          break;
        }
      }
    }
  }
  s && (l = a), t.bulletCurrent = l;
  const u = t.containerFlow(e, r);
  return t.bulletLastUsed = l, t.bulletCurrent = o, i(), u;
}
function Bc(e) {
  const n = e.options.listItemIndent || "one";
  if (n !== "tab" && n !== "one" && n !== "mixed")
    throw new Error(
      "Cannot serialize items with `" + n + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`"
    );
  return n;
}
function Hc(e, n, t, r) {
  const i = Bc(t);
  let o = t.bulletCurrent || ut(t);
  n && n.type === "list" && n.ordered && (o = (typeof n.start == "number" && n.start > -1 ? n.start : 1) + (t.options.incrementListMarker === !1 ? 0 : n.children.indexOf(e)) + o);
  let l = o.length + 1;
  (i === "tab" || i === "mixed" && (n && n.type === "list" && n.spread || e.spread)) && (l = Math.ceil(l / 4) * 4);
  const a = t.createTracker(r);
  a.move(o + " ".repeat(l - o.length)), a.shift(l);
  const s = t.enter("listItem"), u = t.indentLines(
    t.containerFlow(e, a.current()),
    f
  );
  return s(), u;
  function f(c, p, h) {
    return p ? (h ? "" : " ".repeat(l)) + c : (h ? o : o + " ".repeat(l - o.length)) + c;
  }
}
function Uc(e, n, t, r) {
  const i = t.enter("paragraph"), o = t.enter("phrasing"), l = t.containerPhrasing(e, r);
  return o(), i(), l;
}
const $c = (
  /** @type {(node?: unknown) => node is Exclude<PhrasingContent, Html>} */
  dn([
    "break",
    "delete",
    "emphasis",
    // To do: next major: removed since footnotes were added to GFM.
    "footnote",
    "footnoteReference",
    "image",
    "imageReference",
    "inlineCode",
    // Enabled by `mdast-util-math`:
    "inlineMath",
    "link",
    "linkReference",
    // Enabled by `mdast-util-mdx`:
    "mdxJsxTextElement",
    // Enabled by `mdast-util-mdx`:
    "mdxTextExpression",
    "strong",
    "text",
    // Enabled by `mdast-util-directive`:
    "textDirective"
  ])
);
function Vc(e, n, t, r) {
  return (e.children.some(function(l) {
    return $c(l);
  }) ? t.containerPhrasing : t.containerFlow).call(t, e, r);
}
function qc(e) {
  const n = e.options.strong || "*";
  if (n !== "*" && n !== "_")
    throw new Error(
      "Cannot serialize strong with `" + n + "` for `options.strong`, expected `*`, or `_`"
    );
  return n;
}
wi.peek = Wc;
function wi(e, n, t, r) {
  const i = qc(t), o = t.enter("strong"), l = t.createTracker(r), a = l.move(i + i);
  let s = l.move(
    t.containerPhrasing(e, {
      after: i,
      before: a,
      ...l.current()
    })
  );
  const u = s.charCodeAt(0), f = cn(
    r.before.charCodeAt(r.before.length - 1),
    u,
    i
  );
  f.inside && (s = Ye(u) + s.slice(1));
  const c = s.charCodeAt(s.length - 1), p = cn(r.after.charCodeAt(0), c, i);
  p.inside && (s = s.slice(0, -1) + Ye(c));
  const h = l.move(i + i);
  return o(), t.attentionEncodeSurroundingInfo = {
    after: p.outside,
    before: f.outside
  }, a + s + h;
}
function Wc(e, n, t) {
  return t.options.strong || "*";
}
function Xc(e, n, t, r) {
  return t.safe(e.value, r);
}
function Yc(e) {
  const n = e.options.ruleRepetition || 3;
  if (n < 3)
    throw new Error(
      "Cannot serialize rules with repetition `" + n + "` for `options.ruleRepetition`, expected `3` or more"
    );
  return n;
}
function Qc(e, n, t) {
  const r = (bi(t) + (t.options.ruleSpaces ? " " : "")).repeat(Yc(t));
  return t.options.ruleSpaces ? r.slice(0, -1) : r;
}
const Si = {
  blockquote: yc,
  break: ar,
  code: Ec,
  definition: Ic,
  emphasis: hi,
  hardBreak: ar,
  heading: Dc,
  html: pi,
  image: mi,
  imageReference: di,
  inlineCode: gi,
  link: yi,
  linkReference: ki,
  list: Oc,
  listItem: Hc,
  paragraph: Uc,
  root: Vc,
  strong: wi,
  text: Xc,
  thematicBreak: Qc
};
function Gc() {
  return {
    enter: {
      table: Jc,
      tableData: sr,
      tableHeader: sr,
      tableRow: Zc
    },
    exit: {
      codeText: ef,
      table: Kc,
      tableData: Nn,
      tableHeader: Nn,
      tableRow: Nn
    }
  };
}
function Jc(e) {
  const n = e._align;
  this.enter(
    {
      type: "table",
      align: n.map(function(t) {
        return t === "none" ? null : t;
      }),
      children: []
    },
    e
  ), this.data.inTable = !0;
}
function Kc(e) {
  this.exit(e), this.data.inTable = void 0;
}
function Zc(e) {
  this.enter({ type: "tableRow", children: [] }, e);
}
function Nn(e) {
  this.exit(e);
}
function sr(e) {
  this.enter({ type: "tableCell", children: [] }, e);
}
function ef(e) {
  let n = this.resume();
  this.data.inTable && (n = n.replace(/\\([\\|])/g, nf));
  const t = this.stack[this.stack.length - 1];
  t.type, t.value = n, this.exit(e);
}
function nf(e, n) {
  return n === "|" ? n : e;
}
function tf(e) {
  const n = e || {}, t = n.tableCellPadding, r = n.tablePipeAlign, i = n.stringLength, o = t ? " " : "|";
  return {
    unsafe: [
      { character: "\r", inConstruct: "tableCell" },
      { character: `
`, inConstruct: "tableCell" },
      // A pipe, when followed by a tab or space (padding), or a dash or colon
      // (unpadded delimiter row), could result in a table.
      { atBreak: !0, character: "|", after: "[	 :-]" },
      // A pipe in a cell must be encoded.
      { character: "|", inConstruct: "tableCell" },
      // A colon must be followed by a dash, in which case it could start a
      // delimiter row.
      { atBreak: !0, character: ":", after: "-" },
      // A delimiter row can also start with a dash, when followed by more
      // dashes, a colon, or a pipe.
      // This is a stricter version than the built in check for lists, thematic
      // breaks, and setex heading underlines though:
      // <https://github.com/syntax-tree/mdast-util-to-markdown/blob/51a2038/lib/unsafe.js#L57>
      { atBreak: !0, character: "-", after: "[:|-]" }
    ],
    handlers: {
      inlineCode: p,
      table: l,
      tableCell: s,
      tableRow: a
    }
  };
  function l(h, g, y, E) {
    return u(f(h, y, E), h.align);
  }
  function a(h, g, y, E) {
    const k = c(h, y, E), A = u([k]);
    return A.slice(0, A.indexOf(`
`));
  }
  function s(h, g, y, E) {
    const k = y.enter("tableCell"), A = y.enter("phrasing"), v = y.containerPhrasing(h, {
      ...E,
      before: o,
      after: o
    });
    return A(), k(), v;
  }
  function u(h, g) {
    return gc(h, {
      align: g,
      // @ts-expect-error: `markdown-table` types should support `null`.
      alignDelimiters: r,
      // @ts-expect-error: `markdown-table` types should support `null`.
      padding: t,
      // @ts-expect-error: `markdown-table` types should support `null`.
      stringLength: i
    });
  }
  function f(h, g, y) {
    const E = h.children;
    let k = -1;
    const A = [], v = g.enter("table");
    for (; ++k < E.length; )
      A[k] = c(E[k], g, y);
    return v(), A;
  }
  function c(h, g, y) {
    const E = h.children;
    let k = -1;
    const A = [], v = g.enter("tableRow");
    for (; ++k < E.length; )
      A[k] = s(E[k], h, g, y);
    return v(), A;
  }
  function p(h, g, y) {
    let E = Si.inlineCode(h, g, y);
    return y.stack.includes("tableCell") && (E = E.replace(/\|/g, "\\$&")), E;
  }
}
function rf() {
  return {
    exit: {
      taskListCheckValueChecked: ur,
      taskListCheckValueUnchecked: ur,
      paragraph: of
    }
  };
}
function lf() {
  return {
    unsafe: [{ atBreak: !0, character: "-", after: "[:|-]" }],
    handlers: { listItem: af }
  };
}
function ur(e) {
  const n = this.stack[this.stack.length - 2];
  n.type, n.checked = e.type === "taskListCheckValueChecked";
}
function of(e) {
  const n = this.stack[this.stack.length - 2];
  if (n && n.type === "listItem" && typeof n.checked == "boolean") {
    const t = this.stack[this.stack.length - 1];
    t.type;
    const r = t.children[0];
    if (r && r.type === "text") {
      const i = n.children;
      let o = -1, l;
      for (; ++o < i.length; ) {
        const a = i[o];
        if (a.type === "paragraph") {
          l = a;
          break;
        }
      }
      l === t && (r.value = r.value.slice(1), r.value.length === 0 ? t.children.shift() : t.position && r.position && typeof r.position.start.offset == "number" && (r.position.start.column++, r.position.start.offset++, t.position.start = Object.assign({}, r.position.start)));
    }
  }
  this.exit(e);
}
function af(e, n, t, r) {
  const i = e.children[0], o = typeof e.checked == "boolean" && i && i.type === "paragraph", l = "[" + (e.checked ? "x" : " ") + "] ", a = t.createTracker(r);
  o && a.move(l);
  let s = Si.listItem(e, n, t, {
    ...r,
    ...a.current()
  });
  return o && (s = s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, u)), s;
  function u(f) {
    return f + l;
  }
}
function sf() {
  return [
    Ou(),
    oc(),
    cc(),
    Gc(),
    rf()
  ];
}
function uf(e) {
  return {
    extensions: [
      Bu(),
      ac(e),
      fc(),
      tf(e),
      lf()
    ]
  };
}
const cf = {
  tokenize: gf,
  partial: !0
}, Ci = {
  tokenize: xf,
  partial: !0
}, Ei = {
  tokenize: yf,
  partial: !0
}, vi = {
  tokenize: kf,
  partial: !0
}, ff = {
  tokenize: bf,
  partial: !0
}, Ii = {
  name: "wwwAutolink",
  tokenize: mf,
  previous: Ti
}, Ai = {
  name: "protocolAutolink",
  tokenize: df,
  previous: Pi
}, ye = {
  name: "emailAutolink",
  tokenize: pf,
  previous: Di
}, pe = {};
function hf() {
  return {
    text: pe
  };
}
let ve = 48;
for (; ve < 123; )
  pe[ve] = ye, ve++, ve === 58 ? ve = 65 : ve === 91 && (ve = 97);
pe[43] = ye;
pe[45] = ye;
pe[46] = ye;
pe[95] = ye;
pe[72] = [ye, Ai];
pe[104] = [ye, Ai];
pe[87] = [ye, Ii];
pe[119] = [ye, Ii];
function pf(e, n, t) {
  const r = this;
  let i, o;
  return l;
  function l(c) {
    return !$n(c) || !Di.call(r, r.previous) || ct(r.events) ? t(c) : (e.enter("literalAutolink"), e.enter("literalAutolinkEmail"), a(c));
  }
  function a(c) {
    return $n(c) ? (e.consume(c), a) : c === 64 ? (e.consume(c), s) : t(c);
  }
  function s(c) {
    return c === 46 ? e.check(ff, f, u)(c) : c === 45 || c === 95 || K(c) ? (o = !0, e.consume(c), s) : f(c);
  }
  function u(c) {
    return e.consume(c), i = !0, s;
  }
  function f(c) {
    return o && i && ee(r.previous) ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), n(c)) : t(c);
  }
}
function mf(e, n, t) {
  const r = this;
  return i;
  function i(l) {
    return l !== 87 && l !== 119 || !Ti.call(r, r.previous) || ct(r.events) ? t(l) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(cf, e.attempt(Ci, e.attempt(Ei, o), t), t)(l));
  }
  function o(l) {
    return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), n(l);
  }
}
function df(e, n, t) {
  const r = this;
  let i = "", o = !1;
  return l;
  function l(c) {
    return (c === 72 || c === 104) && Pi.call(r, r.previous) && !ct(r.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), i += String.fromCodePoint(c), e.consume(c), a) : t(c);
  }
  function a(c) {
    if (ee(c) && i.length < 5)
      return i += String.fromCodePoint(c), e.consume(c), a;
    if (c === 58) {
      const p = i.toLowerCase();
      if (p === "http" || p === "https")
        return e.consume(c), s;
    }
    return t(c);
  }
  function s(c) {
    return c === 47 ? (e.consume(c), o ? u : (o = !0, s)) : t(c);
  }
  function u(c) {
    return c === null || an(c) || q(c) || Pe(c) || hn(c) ? t(c) : e.attempt(Ci, e.attempt(Ei, f), t)(c);
  }
  function f(c) {
    return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), n(c);
  }
}
function gf(e, n, t) {
  let r = 0;
  return i;
  function i(l) {
    return (l === 87 || l === 119) && r < 3 ? (r++, e.consume(l), i) : l === 46 && r === 3 ? (e.consume(l), o) : t(l);
  }
  function o(l) {
    return l === null ? t(l) : n(l);
  }
}
function xf(e, n, t) {
  let r, i, o;
  return l;
  function l(u) {
    return u === 46 || u === 95 ? e.check(vi, s, a)(u) : u === null || q(u) || Pe(u) || u !== 45 && hn(u) ? s(u) : (o = !0, e.consume(u), l);
  }
  function a(u) {
    return u === 95 ? r = !0 : (i = r, r = void 0), e.consume(u), l;
  }
  function s(u) {
    return i || r || !o ? t(u) : n(u);
  }
}
function yf(e, n) {
  let t = 0, r = 0;
  return i;
  function i(l) {
    return l === 40 ? (t++, e.consume(l), i) : l === 41 && r < t ? o(l) : l === 33 || l === 34 || l === 38 || l === 39 || l === 41 || l === 42 || l === 44 || l === 46 || l === 58 || l === 59 || l === 60 || l === 63 || l === 93 || l === 95 || l === 126 ? e.check(vi, n, o)(l) : l === null || q(l) || Pe(l) ? n(l) : (e.consume(l), i);
  }
  function o(l) {
    return l === 41 && r++, e.consume(l), i;
  }
}
function kf(e, n, t) {
  return r;
  function r(a) {
    return a === 33 || a === 34 || a === 39 || a === 41 || a === 42 || a === 44 || a === 46 || a === 58 || a === 59 || a === 63 || a === 95 || a === 126 ? (e.consume(a), r) : a === 38 ? (e.consume(a), o) : a === 93 ? (e.consume(a), i) : (
      // `<` is an end.
      a === 60 || // So is whitespace.
      a === null || q(a) || Pe(a) ? n(a) : t(a)
    );
  }
  function i(a) {
    return a === null || a === 40 || a === 91 || q(a) || Pe(a) ? n(a) : r(a);
  }
  function o(a) {
    return ee(a) ? l(a) : t(a);
  }
  function l(a) {
    return a === 59 ? (e.consume(a), r) : ee(a) ? (e.consume(a), l) : t(a);
  }
}
function bf(e, n, t) {
  return r;
  function r(o) {
    return e.consume(o), i;
  }
  function i(o) {
    return K(o) ? t(o) : n(o);
  }
}
function Ti(e) {
  return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || q(e);
}
function Pi(e) {
  return !ee(e);
}
function Di(e) {
  return !(e === 47 || $n(e));
}
function $n(e) {
  return e === 43 || e === 45 || e === 46 || e === 95 || K(e);
}
function ct(e) {
  let n = e.length, t = !1;
  for (; n--; ) {
    const r = e[n][1];
    if ((r.type === "labelLink" || r.type === "labelImage") && !r._balanced) {
      t = !0;
      break;
    }
    if (r._gfmAutolinkLiteralWalkedInto) {
      t = !1;
      break;
    }
  }
  return e.length > 0 && !t && (e[e.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), t;
}
const wf = {
  tokenize: Pf,
  partial: !0
};
function Sf() {
  return {
    document: {
      91: {
        name: "gfmFootnoteDefinition",
        tokenize: If,
        continuation: {
          tokenize: Af
        },
        exit: Tf
      }
    },
    text: {
      91: {
        name: "gfmFootnoteCall",
        tokenize: vf
      },
      93: {
        name: "gfmPotentialFootnoteCall",
        add: "after",
        tokenize: Cf,
        resolveTo: Ef
      }
    }
  };
}
function Cf(e, n, t) {
  const r = this;
  let i = r.events.length;
  const o = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
  let l;
  for (; i--; ) {
    const s = r.events[i][1];
    if (s.type === "labelImage") {
      l = s;
      break;
    }
    if (s.type === "gfmFootnoteCall" || s.type === "labelLink" || s.type === "label" || s.type === "image" || s.type === "link")
      break;
  }
  return a;
  function a(s) {
    if (!l || !l._balanced)
      return t(s);
    const u = fe(r.sliceSerialize({
      start: l.end,
      end: r.now()
    }));
    return u.codePointAt(0) !== 94 || !o.includes(u.slice(1)) ? t(s) : (e.enter("gfmFootnoteCallLabelMarker"), e.consume(s), e.exit("gfmFootnoteCallLabelMarker"), n(s));
  }
}
function Ef(e, n) {
  let t = e.length;
  for (; t--; )
    if (e[t][1].type === "labelImage" && e[t][0] === "enter") {
      e[t][1];
      break;
    }
  e[t + 1][1].type = "data", e[t + 3][1].type = "gfmFootnoteCallLabelMarker";
  const r = {
    type: "gfmFootnoteCall",
    start: Object.assign({}, e[t + 3][1].start),
    end: Object.assign({}, e[e.length - 1][1].end)
  }, i = {
    type: "gfmFootnoteCallMarker",
    start: Object.assign({}, e[t + 3][1].end),
    end: Object.assign({}, e[t + 3][1].end)
  };
  i.end.column++, i.end.offset++, i.end._bufferIndex++;
  const o = {
    type: "gfmFootnoteCallString",
    start: Object.assign({}, i.end),
    end: Object.assign({}, e[e.length - 1][1].start)
  }, l = {
    type: "chunkString",
    contentType: "string",
    start: Object.assign({}, o.start),
    end: Object.assign({}, o.end)
  }, a = [
    // Take the `labelImageMarker` (now `data`, the `!`)
    e[t + 1],
    e[t + 2],
    ["enter", r, n],
    // The `[`
    e[t + 3],
    e[t + 4],
    // The `^`.
    ["enter", i, n],
    ["exit", i, n],
    // Everything in between.
    ["enter", o, n],
    ["enter", l, n],
    ["exit", l, n],
    ["exit", o, n],
    // The ending (`]`, properly parsed and labelled).
    e[e.length - 2],
    e[e.length - 1],
    ["exit", r, n]
  ];
  return e.splice(t, e.length - t + 1, ...a), e;
}
function vf(e, n, t) {
  const r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
  let o = 0, l;
  return a;
  function a(c) {
    return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(c), e.exit("gfmFootnoteCallLabelMarker"), s;
  }
  function s(c) {
    return c !== 94 ? t(c) : (e.enter("gfmFootnoteCallMarker"), e.consume(c), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", u);
  }
  function u(c) {
    if (
      // Too long.
      o > 999 || // Closing brace with nothing.
      c === 93 && !l || // Space or tab is not supported by GFM for some reason.
      // `\n` and `[` not being supported makes sense.
      c === null || c === 91 || q(c)
    )
      return t(c);
    if (c === 93) {
      e.exit("chunkString");
      const p = e.exit("gfmFootnoteCallString");
      return i.includes(fe(r.sliceSerialize(p))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(c), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), n) : t(c);
    }
    return q(c) || (l = !0), o++, e.consume(c), c === 92 ? f : u;
  }
  function f(c) {
    return c === 91 || c === 92 || c === 93 ? (e.consume(c), o++, u) : u(c);
  }
}
function If(e, n, t) {
  const r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
  let o, l = 0, a;
  return s;
  function s(g) {
    return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(g), e.exit("gfmFootnoteDefinitionLabelMarker"), u;
  }
  function u(g) {
    return g === 94 ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(g), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", f) : t(g);
  }
  function f(g) {
    if (
      // Too long.
      l > 999 || // Closing brace with nothing.
      g === 93 && !a || // Space or tab is not supported by GFM for some reason.
      // `\n` and `[` not being supported makes sense.
      g === null || g === 91 || q(g)
    )
      return t(g);
    if (g === 93) {
      e.exit("chunkString");
      const y = e.exit("gfmFootnoteDefinitionLabelString");
      return o = fe(r.sliceSerialize(y)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(g), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), p;
    }
    return q(g) || (a = !0), l++, e.consume(g), g === 92 ? c : f;
  }
  function c(g) {
    return g === 91 || g === 92 || g === 93 ? (e.consume(g), l++, f) : f(g);
  }
  function p(g) {
    return g === 58 ? (e.enter("definitionMarker"), e.consume(g), e.exit("definitionMarker"), i.includes(o) || i.push(o), R(e, h, "gfmFootnoteDefinitionWhitespace")) : t(g);
  }
  function h(g) {
    return n(g);
  }
}
function Af(e, n, t) {
  return e.check(Ge, n, e.attempt(wf, n, t));
}
function Tf(e) {
  e.exit("gfmFootnoteDefinition");
}
function Pf(e, n, t) {
  const r = this;
  return R(e, i, "gfmFootnoteDefinitionIndent", 5);
  function i(o) {
    const l = r.events[r.events.length - 1];
    return l && l[1].type === "gfmFootnoteDefinitionIndent" && l[2].sliceSerialize(l[1], !0).length === 4 ? n(o) : t(o);
  }
}
function Df(e) {
  let t = (e || {}).singleTilde;
  const r = {
    name: "strikethrough",
    tokenize: o,
    resolveAll: i
  };
  return t == null && (t = !0), {
    text: {
      126: r
    },
    insideSpan: {
      null: [r]
    },
    attentionMarkers: {
      null: [126]
    }
  };
  function i(l, a) {
    let s = -1;
    for (; ++s < l.length; )
      if (l[s][0] === "enter" && l[s][1].type === "strikethroughSequenceTemporary" && l[s][1]._close) {
        let u = s;
        for (; u--; )
          if (l[u][0] === "exit" && l[u][1].type === "strikethroughSequenceTemporary" && l[u][1]._open && // If the sizes are the same:
          l[s][1].end.offset - l[s][1].start.offset === l[u][1].end.offset - l[u][1].start.offset) {
            l[s][1].type = "strikethroughSequence", l[u][1].type = "strikethroughSequence";
            const f = {
              type: "strikethrough",
              start: Object.assign({}, l[u][1].start),
              end: Object.assign({}, l[s][1].end)
            }, c = {
              type: "strikethroughText",
              start: Object.assign({}, l[u][1].end),
              end: Object.assign({}, l[s][1].start)
            }, p = [["enter", f, a], ["enter", l[u][1], a], ["exit", l[u][1], a], ["enter", c, a]], h = a.parser.constructs.insideSpan.null;
            h && le(p, p.length, 0, pn(h, l.slice(u + 1, s), a)), le(p, p.length, 0, [["exit", c, a], ["enter", l[s][1], a], ["exit", l[s][1], a], ["exit", f, a]]), le(l, u - 1, s - u + 3, p), s = u + p.length - 2;
            break;
          }
      }
    for (s = -1; ++s < l.length; )
      l[s][1].type === "strikethroughSequenceTemporary" && (l[s][1].type = "data");
    return l;
  }
  function o(l, a, s) {
    const u = this.previous, f = this.events;
    let c = 0;
    return p;
    function p(g) {
      return u === 126 && f[f.length - 1][1].type !== "characterEscape" ? s(g) : (l.enter("strikethroughSequenceTemporary"), h(g));
    }
    function h(g) {
      const y = _e(u);
      if (g === 126)
        return c > 1 ? s(g) : (l.consume(g), c++, h);
      if (c < 2 && !t) return s(g);
      const E = l.exit("strikethroughSequenceTemporary"), k = _e(g);
      return E._open = !k || k === 2 && !!y, E._close = !y || y === 2 && !!k, a(g);
    }
  }
}
class Nf {
  /**
   * Create a new edit map.
   */
  constructor() {
    this.map = [], this.index = /* @__PURE__ */ new Map();
  }
  /**
   * Create an edit: a remove and/or add at a certain place.
   *
   * @param {number} index
   *   Index at which to apply the edit.
   * @param {number} remove
   *   Count of items to remove at the index.
   * @param {Array<Event>} add
   *   Items to add at the index.
   * @returns {undefined}
   *   Nothing.
   */
  add(n, t, r) {
    zf(this, n, t, r);
  }
  // To do: add this when moving to `micromark`.
  // /**
  //  * Create an edit: but insert `add` before existing additions.
  //  *
  //  * @param {number} index
  //  * @param {number} remove
  //  * @param {Array<Event>} add
  //  * @returns {undefined}
  //  */
  // addBefore(index, remove, add) {
  //   addImplementation(this, index, remove, add, true)
  // }
  /**
   * Done, change the events.
   *
   * @param {Array<Event>} events
   *   List of events to apply the edits to.
   * @returns {undefined}
   *   Nothing.
   */
  consume(n) {
    if (this.map.sort(function(o, l) {
      return o[0] - l[0];
    }), this.map.length === 0)
      return;
    let t = this.map.length;
    const r = [];
    for (; t > 0; )
      t -= 1, r.push(n.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), n.length = this.map[t][0];
    r.push(n.slice()), n.length = 0;
    let i = r.pop();
    for (; i; ) {
      for (const o of i)
        n.push(o);
      i = r.pop();
    }
    this.map.length = 0, this.index.clear();
  }
}
function zf(e, n, t, r) {
  if (t === 0 && r.length === 0)
    return;
  const i = e.index.get(n);
  if (i) {
    i[1] += t, i[2].push(...r);
    return;
  }
  const o = [n, t, r];
  e.map.push(o), e.index.set(n, o);
}
function Lf(e, n) {
  let t = !1;
  const r = [];
  for (; n < e.length; ) {
    const i = e[n];
    if (t) {
      if (i[0] === "enter")
        i[1].type === "tableContent" && r.push(e[n + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
      else if (i[1].type === "tableContent") {
        if (e[n - 1][1].type === "tableDelimiterMarker") {
          const o = r.length - 1;
          r[o] = r[o] === "left" ? "center" : "right";
        }
      } else if (i[1].type === "tableDelimiterRow")
        break;
    } else i[0] === "enter" && i[1].type === "tableDelimiterRow" && (t = !0);
    n += 1;
  }
  return r;
}
function Ff() {
  return {
    flow: {
      null: {
        name: "table",
        tokenize: jf,
        resolveAll: _f
      }
    }
  };
}
function jf(e, n, t) {
  const r = this;
  let i = 0, o = 0, l;
  return a;
  function a(b) {
    let T = r.events.length - 1;
    for (; T > -1; ) {
      const {
        type: X
      } = r.events[T][1];
      if (X === "lineEnding" || // Note: markdown-rs uses `whitespace` instead of `linePrefix`
      X === "linePrefix")
        T--;
      else
        break;
    }
    const P = T > -1 ? r.events[T][1].type : null, H = P === "tableHead" || P === "tableRow" ? S : s;
    return H === S && r.parser.lazy[r.now().line] ? t(b) : H(b);
  }
  function s(b) {
    return e.enter("tableHead"), e.enter("tableRow"), u(b);
  }
  function u(b) {
    return b === 124 || (l = !0, o += 1), f(b);
  }
  function f(b) {
    return b === null ? t(b) : D(b) ? o > 1 ? (o = 0, r.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(b), e.exit("lineEnding"), h) : t(b) : j(b) ? R(e, f, "whitespace")(b) : (o += 1, l && (l = !1, i += 1), b === 124 ? (e.enter("tableCellDivider"), e.consume(b), e.exit("tableCellDivider"), l = !0, f) : (e.enter("data"), c(b)));
  }
  function c(b) {
    return b === null || b === 124 || q(b) ? (e.exit("data"), f(b)) : (e.consume(b), b === 92 ? p : c);
  }
  function p(b) {
    return b === 92 || b === 124 ? (e.consume(b), c) : c(b);
  }
  function h(b) {
    return r.interrupt = !1, r.parser.lazy[r.now().line] ? t(b) : (e.enter("tableDelimiterRow"), l = !1, j(b) ? R(e, g, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(b) : g(b));
  }
  function g(b) {
    return b === 45 || b === 58 ? E(b) : b === 124 ? (l = !0, e.enter("tableCellDivider"), e.consume(b), e.exit("tableCellDivider"), y) : F(b);
  }
  function y(b) {
    return j(b) ? R(e, E, "whitespace")(b) : E(b);
  }
  function E(b) {
    return b === 58 ? (o += 1, l = !0, e.enter("tableDelimiterMarker"), e.consume(b), e.exit("tableDelimiterMarker"), k) : b === 45 ? (o += 1, k(b)) : b === null || D(b) ? L(b) : F(b);
  }
  function k(b) {
    return b === 45 ? (e.enter("tableDelimiterFiller"), A(b)) : F(b);
  }
  function A(b) {
    return b === 45 ? (e.consume(b), A) : b === 58 ? (l = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(b), e.exit("tableDelimiterMarker"), v) : (e.exit("tableDelimiterFiller"), v(b));
  }
  function v(b) {
    return j(b) ? R(e, L, "whitespace")(b) : L(b);
  }
  function L(b) {
    return b === 124 ? g(b) : b === null || D(b) ? !l || i !== o ? F(b) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), n(b)) : F(b);
  }
  function F(b) {
    return t(b);
  }
  function S(b) {
    return e.enter("tableRow"), M(b);
  }
  function M(b) {
    return b === 124 ? (e.enter("tableCellDivider"), e.consume(b), e.exit("tableCellDivider"), M) : b === null || D(b) ? (e.exit("tableRow"), n(b)) : j(b) ? R(e, M, "whitespace")(b) : (e.enter("data"), W(b));
  }
  function W(b) {
    return b === null || b === 124 || q(b) ? (e.exit("data"), M(b)) : (e.consume(b), b === 92 ? B : W);
  }
  function B(b) {
    return b === 92 || b === 124 ? (e.consume(b), W) : W(b);
  }
}
function _f(e, n) {
  let t = -1, r = !0, i = 0, o = [0, 0, 0, 0], l = [0, 0, 0, 0], a = !1, s = 0, u, f, c;
  const p = new Nf();
  for (; ++t < e.length; ) {
    const h = e[t], g = h[1];
    h[0] === "enter" ? g.type === "tableHead" ? (a = !1, s !== 0 && (cr(p, n, s, u, f), f = void 0, s = 0), u = {
      type: "table",
      start: Object.assign({}, g.start),
      // Note: correct end is set later.
      end: Object.assign({}, g.end)
    }, p.add(t, 0, [["enter", u, n]])) : g.type === "tableRow" || g.type === "tableDelimiterRow" ? (r = !0, c = void 0, o = [0, 0, 0, 0], l = [0, t + 1, 0, 0], a && (a = !1, f = {
      type: "tableBody",
      start: Object.assign({}, g.start),
      // Note: correct end is set later.
      end: Object.assign({}, g.end)
    }, p.add(t, 0, [["enter", f, n]])), i = g.type === "tableDelimiterRow" ? 2 : f ? 3 : 1) : i && (g.type === "data" || g.type === "tableDelimiterMarker" || g.type === "tableDelimiterFiller") ? (r = !1, l[2] === 0 && (o[1] !== 0 && (l[0] = l[1], c = tn(p, n, o, i, void 0, c), o = [0, 0, 0, 0]), l[2] = t)) : g.type === "tableCellDivider" && (r ? r = !1 : (o[1] !== 0 && (l[0] = l[1], c = tn(p, n, o, i, void 0, c)), o = l, l = [o[1], t, 0, 0])) : g.type === "tableHead" ? (a = !0, s = t) : g.type === "tableRow" || g.type === "tableDelimiterRow" ? (s = t, o[1] !== 0 ? (l[0] = l[1], c = tn(p, n, o, i, t, c)) : l[1] !== 0 && (c = tn(p, n, l, i, t, c)), i = 0) : i && (g.type === "data" || g.type === "tableDelimiterMarker" || g.type === "tableDelimiterFiller") && (l[3] = t);
  }
  for (s !== 0 && cr(p, n, s, u, f), p.consume(n.events), t = -1; ++t < n.events.length; ) {
    const h = n.events[t];
    h[0] === "enter" && h[1].type === "table" && (h[1]._align = Lf(n.events, t));
  }
  return e;
}
function tn(e, n, t, r, i, o) {
  const l = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData", a = "tableContent";
  t[0] !== 0 && (o.end = Object.assign({}, je(n.events, t[0])), e.add(t[0], 0, [["exit", o, n]]));
  const s = je(n.events, t[1]);
  if (o = {
    type: l,
    start: Object.assign({}, s),
    // Note: correct end is set later.
    end: Object.assign({}, s)
  }, e.add(t[1], 0, [["enter", o, n]]), t[2] !== 0) {
    const u = je(n.events, t[2]), f = je(n.events, t[3]), c = {
      type: a,
      start: Object.assign({}, u),
      end: Object.assign({}, f)
    };
    if (e.add(t[2], 0, [["enter", c, n]]), r !== 2) {
      const p = n.events[t[2]], h = n.events[t[3]];
      if (p[1].end = Object.assign({}, h[1].end), p[1].type = "chunkText", p[1].contentType = "text", t[3] > t[2] + 1) {
        const g = t[2] + 1, y = t[3] - t[2] - 1;
        e.add(g, y, []);
      }
    }
    e.add(t[3] + 1, 0, [["exit", c, n]]);
  }
  return i !== void 0 && (o.end = Object.assign({}, je(n.events, i)), e.add(i, 0, [["exit", o, n]]), o = void 0), o;
}
function cr(e, n, t, r, i) {
  const o = [], l = je(n.events, t);
  i && (i.end = Object.assign({}, l), o.push(["exit", i, n])), r.end = Object.assign({}, l), o.push(["exit", r, n]), e.add(t + 1, 0, o);
}
function je(e, n) {
  const t = e[n], r = t[0] === "enter" ? "start" : "end";
  return t[1][r];
}
const Rf = {
  name: "tasklistCheck",
  tokenize: Of
};
function Mf() {
  return {
    text: {
      91: Rf
    }
  };
}
function Of(e, n, t) {
  const r = this;
  return i;
  function i(s) {
    return (
      // Exit if there’s stuff before.
      r.previous !== null || // Exit if not in the first content that is the first child of a list
      // item.
      !r._gfmTasklistFirstContentOfListItem ? t(s) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(s), e.exit("taskListCheckMarker"), o)
    );
  }
  function o(s) {
    return q(s) ? (e.enter("taskListCheckValueUnchecked"), e.consume(s), e.exit("taskListCheckValueUnchecked"), l) : s === 88 || s === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(s), e.exit("taskListCheckValueChecked"), l) : t(s);
  }
  function l(s) {
    return s === 93 ? (e.enter("taskListCheckMarker"), e.consume(s), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), a) : t(s);
  }
  function a(s) {
    return D(s) ? n(s) : j(s) ? e.check({
      tokenize: Bf
    }, n, t)(s) : t(s);
  }
}
function Bf(e, n, t) {
  return R(e, r, "whitespace");
  function r(i) {
    return i === null ? t(i) : n(i);
  }
}
function Hf(e) {
  return Or([
    hf(),
    Sf(),
    Df(e),
    Ff(),
    Mf()
  ]);
}
const Uf = {};
function $f(e) {
  const n = (
    /** @type {Processor<Root>} */
    this
  ), t = e || Uf, r = n.data(), i = r.micromarkExtensions || (r.micromarkExtensions = []), o = r.fromMarkdownExtensions || (r.fromMarkdownExtensions = []), l = r.toMarkdownExtensions || (r.toMarkdownExtensions = []);
  i.push(Hf(t)), o.push(sf()), l.push(uf(t));
}
function Gf({ className: e, children: n, glow: t }) {
  return /* @__PURE__ */ x.jsx("div", { className: V("card", t && "card-glow", e), children: n });
}
function Jf({
  title: e,
  subtitle: n,
  right: t,
  className: r
}) {
  return /* @__PURE__ */ x.jsxs("div", { className: V("flex flex-wrap items-center justify-between gap-3 px-5 pt-4", r), children: [
    /* @__PURE__ */ x.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ x.jsx("h3", { className: "text-[15px] font-normal text-fg", children: e }),
      n && /* @__PURE__ */ x.jsx("p", { className: "mt-0.5 text-xs text-muted", children: n })
    ] }),
    t && /* @__PURE__ */ x.jsx("div", { className: "flex items-center gap-2", children: t })
  ] });
}
function Kf({ title: e, subtitle: n, right: t }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-4 md:px-6", children: [
    /* @__PURE__ */ x.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ x.jsx("h1", { className: "text-[22px] font-normal tracking-tight text-fg md:text-2xl", children: e }),
      n && /* @__PURE__ */ x.jsx("p", { className: "mt-0.5 text-sm text-muted", children: n })
    ] }),
    t && /* @__PURE__ */ x.jsx("div", { className: "flex flex-wrap items-center gap-2", children: t })
  ] });
}
function Zf({ children: e, className: n }) {
  return /* @__PURE__ */ x.jsx("div", { className: V("space-y-4 p-4 md:p-6", n), children: e });
}
const Vf = {
  neutral: "border-line bg-card2 text-muted",
  accent: "border-accent/30 bg-accent/10 text-accent",
  danger: "border-danger/30 bg-danger/10 text-danger",
  success: "border-success/30 bg-success/10 text-success",
  info: "border-info/30 bg-info/10 text-info",
  warn: "border-warn/30 bg-warn/10 text-warn"
};
function Ni({ tone: e = "neutral", children: n, className: t, dot: r }) {
  return /* @__PURE__ */ x.jsxs("span", { className: V("inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[11px] font-medium", Vf[e], t), children: [
    r && /* @__PURE__ */ x.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-current" }),
    n
  ] });
}
const zi = {
  critical: "danger",
  high: "danger",
  medium: "warn",
  low: "success",
  informational: "neutral"
};
function eh({ value: e }) {
  return /* @__PURE__ */ x.jsx(Ni, { tone: zi[e] ?? "neutral", dot: !0, children: { low: "Thấp (Low)", medium: "Trung bình (Medium)", high: "Cao (High)", critical: "Nghiêm trọng", informational: "Thông tin", unknown: "Chưa rõ" }[e] ?? e });
}
const nh = zi, Li = {
  // cases
  open: "danger",
  triage: "accent",
  investigating: "info",
  contained: "warn",
  resolved: "success",
  closed: "neutral",
  false_positive: "neutral",
  // actions
  proposed: "accent",
  approved: "info",
  rejected: "neutral",
  executing: "info",
  executed: "success",
  verified: "success",
  failed: "danger",
  rolled_back: "warn",
  expired: "neutral",
  // runs
  queued: "neutral",
  running: "accent",
  completed: "success",
  cancelled: "neutral",
  // alerts
  new: "accent",
  triaged: "info",
  grouped: "neutral",
  suppressed: "neutral",
  // health
  healthy: "success",
  degraded: "warn",
  down: "danger",
  unknown: "neutral",
  idle: "neutral",
  error: "danger",
  disabled: "neutral",
  ok: "success",
  blocked: "warn"
};
function th({ value: e }) {
  return /* @__PURE__ */ x.jsx(Ni, { tone: Li[e] ?? "neutral", dot: !0, children: { open: "Đang mở", triage: "Sàng lọc", investigating: "Đang điều tra", closed: "Đã đóng", idle: "Rảnh", working: "Đang làm việc", pending: "Đang chờ", running: "Đang chạy", queued: "Đang chờ", completed: "Hoàn tất", failed: "Thất bại", enabled: "Đang bật", disabled: "Đã tắt", proposed: "Chờ phê duyệt", approved: "Đã phê duyệt", rejected: "Đã từ chối", executed: "Đã thực thi", verified: "Đã xác minh", healthy: "Bình thường", degraded: "Suy giảm", offline: "Ngoại tuyến" }[e] ?? e.replace(/_/g, " ") });
}
function fr(e) {
  const n = Li[e] ?? "neutral";
  return { neutral: "bg-subtle", accent: "bg-accent", danger: "bg-danger", success: "bg-success", info: "bg-info", warn: "bg-warn" }[n];
}
function rh({ value: e, pulse: n }) {
  return /* @__PURE__ */ x.jsxs("span", { className: "relative inline-flex h-2 w-2", children: [
    n && /* @__PURE__ */ x.jsx("span", { className: V("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", fr(e)) }),
    /* @__PURE__ */ x.jsx("span", { className: V("relative inline-flex h-2 w-2 rounded-full", fr(e)) })
  ] });
}
function ih({ value: e, goodWhenDown: n = !1 }) {
  if (e == null || Number.isNaN(e)) return null;
  const t = e > 0, r = e === 0, i = r ? null : n ? !t : t;
  return /* @__PURE__ */ x.jsxs(
    "span",
    {
      className: V(
        "inline-flex items-center gap-0.5 rounded-md border px-1.5 py-px text-[11px]",
        i === null && "border-line bg-card2 text-muted",
        i === !0 && "border-line bg-card2 text-fg/80",
        i === !1 && "border-danger/30 bg-danger/10 text-danger"
      ),
      children: [
        Math.abs(e).toFixed(1),
        "%",
        !r && (t ? /* @__PURE__ */ x.jsx(xr, { className: "h-3 w-3" }) : /* @__PURE__ */ x.jsx(dr, { className: "h-3 w-3" }))
      ]
    }
  );
}
function lh({
  value: e,
  onChange: n,
  options: t,
  size: r = "md"
}) {
  return /* @__PURE__ */ x.jsx("div", { className: "inline-flex rounded-lg border border-line bg-deep/50 p-0.5", children: t.map((i) => /* @__PURE__ */ x.jsx(
    "button",
    {
      onClick: () => n(i.value),
      className: V(
        "rounded-md transition",
        r === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
        e === i.value ? "bg-card2 text-fg shadow-sm ring-1 ring-line" : "text-muted hover:text-fg"
      ),
      children: i.label
    },
    i.value
  )) });
}
function oh({
  value: e,
  onChange: n,
  tabs: t
}) {
  return /* @__PURE__ */ x.jsx("div", { className: "scrollbar-thin flex gap-1 overflow-x-auto border-b border-line", children: t.map((r) => /* @__PURE__ */ x.jsxs(
    "button",
    {
      onClick: () => n(r.value),
      className: V(
        "-mb-px flex items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm transition",
        e === r.value ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg"
      ),
      children: [
        r.label,
        r.count !== void 0 && /* @__PURE__ */ x.jsx("span", { className: "rounded bg-card2 px-1.5 text-[10px] text-muted", children: r.count })
      ]
    },
    r.value
  )) });
}
function Fi(e, n) {
  we.useEffect(() => {
    if (!e) return;
    const t = (r) => r.key === "Escape" && n();
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, [e, n]);
}
function qf({
  open: e,
  onClose: n,
  title: t,
  children: r,
  footer: i,
  width: o = "max-w-lg"
}) {
  var l, a;
  return Fi(e, n), e ? pr.createPortal(
    /* @__PURE__ */ x.jsxs("div", { className: "fixed inset-0 z-[80] flex items-center justify-center p-4", children: [
      /* @__PURE__ */ x.jsx("div", { className: "absolute inset-0 bg-black/60 backdrop-blur-sm", onClick: n }),
      /* @__PURE__ */ x.jsxs("div", { role: "dialog", "aria-modal": !0, className: V("card relative flex max-h-[90vh] w-full flex-col bg-card shadow-2xl", o), children: [
        /* @__PURE__ */ x.jsxs("div", { className: "flex items-center justify-between border-b border-line px-5 py-3.5", children: [
          /* @__PURE__ */ x.jsx("h3", { className: "text-base font-normal", children: t }),
          /* @__PURE__ */ x.jsx("button", { className: "text-muted hover:text-fg", onClick: n, "aria-label": "Đóng", children: /* @__PURE__ */ x.jsx(qn, { className: "h-4 w-4" }) })
        ] }),
        /* @__PURE__ */ x.jsx("div", { className: "scrollbar-thin overflow-y-auto px-5 py-4", children: r }),
        i && /* @__PURE__ */ x.jsx("div", { className: "flex justify-end gap-2 border-t border-line px-5 py-3", children: i })
      ] })
    ] }),
    ((a = (l = document.querySelector("lawvn-capability-host")) == null ? void 0 : l.shadowRoot) == null ? void 0 : a.getElementById("cap-portal")) ?? document.body
  ) : null;
}
function ah({
  open: e,
  onClose: n,
  title: t,
  subtitle: r,
  children: i,
  footer: o,
  width: l = "max-w-2xl"
}) {
  var a, s;
  return Fi(e, n), e ? pr.createPortal(
    /* @__PURE__ */ x.jsxs("div", { className: "fixed inset-0 z-[70] flex justify-end", children: [
      /* @__PURE__ */ x.jsx("div", { className: "absolute inset-0 bg-black/50 backdrop-blur-[2px]", onClick: n }),
      /* @__PURE__ */ x.jsxs("aside", { className: V("relative flex h-full w-full flex-col border-l border-line bg-card shadow-2xl", l), children: [
        /* @__PURE__ */ x.jsxs("div", { className: "flex items-start justify-between gap-3 border-b border-line px-5 py-4", children: [
          /* @__PURE__ */ x.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ x.jsx("h3", { className: "truncate text-base font-normal", children: t }),
            r && /* @__PURE__ */ x.jsx("div", { className: "mt-0.5 text-xs text-muted", children: r })
          ] }),
          /* @__PURE__ */ x.jsx("button", { className: "icon-btn h-8 w-8", onClick: n, "aria-label": "Đóng", children: /* @__PURE__ */ x.jsx(qn, { className: "h-4 w-4" }) })
        ] }),
        /* @__PURE__ */ x.jsx("div", { className: "scrollbar-thin flex-1 overflow-y-auto px-5 py-4", children: i }),
        o && /* @__PURE__ */ x.jsx("div", { className: "flex justify-end gap-2 border-t border-line px-5 py-3", children: o })
      ] })
    ] }),
    ((s = (a = document.querySelector("lawvn-capability-host")) == null ? void 0 : a.shadowRoot) == null ? void 0 : s.getElementById("cap-portal")) ?? document.body
  ) : null;
}
function sh({
  open: e,
  onClose: n,
  onConfirm: t,
  title: r,
  body: i,
  confirmLabel: o = "Confirm",
  tone: l = "primary",
  requireReason: a,
  loading: s
}) {
  const [u, f] = we.useState("");
  we.useEffect(() => {
    e && f("");
  }, [e]);
  const c = l === "danger" ? "btn-danger" : l === "success" ? "btn-success" : "btn-primary";
  return /* @__PURE__ */ x.jsxs(
    qf,
    {
      open: e,
      onClose: n,
      title: r,
      footer: /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsx("button", { className: "btn-secondary", onClick: n, children: "Hủy" }),
        /* @__PURE__ */ x.jsxs("button", { className: c, disabled: s || !!a && !u.trim(), onClick: () => t(u.trim()), children: [
          s && /* @__PURE__ */ x.jsx(Er, { className: "h-4 w-4 animate-spin" }),
          o
        ] })
      ] }),
      children: [
        i && /* @__PURE__ */ x.jsx("div", { className: "text-sm text-muted", children: i }),
        a !== void 0 && /* @__PURE__ */ x.jsxs("div", { className: "mt-3", children: [
          /* @__PURE__ */ x.jsx("label", { className: "label", children: a }),
          /* @__PURE__ */ x.jsx("textarea", { className: "textarea", rows: 3, value: u, onChange: (p) => f(p.target.value), autoFocus: !0 })
        ] })
      ]
    }
  );
}
function uh({ className: e }) {
  return /* @__PURE__ */ x.jsx(Er, { className: V("h-4 w-4 animate-spin text-muted", e) });
}
function Wf({ className: e }) {
  return /* @__PURE__ */ x.jsx("div", { className: V("skeleton h-4", e) });
}
function Xf({ rows: e = 6 }) {
  return /* @__PURE__ */ x.jsx("div", { className: "space-y-2.5 p-4", children: Array.from({ length: e }).map((n, t) => /* @__PURE__ */ x.jsx(Wf, { className: V("h-8", t % 3 === 2 ? "w-4/5" : "w-full") }, t)) });
}
function Vn({ icon: e, title: n, body: t, action: r }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "flex flex-col items-center justify-center px-6 py-14 text-center", children: [
    /* @__PURE__ */ x.jsx("div", { className: "mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card2 text-muted", children: e ?? /* @__PURE__ */ x.jsx(Yi, { className: "h-5 w-5" }) }),
    /* @__PURE__ */ x.jsx("div", { className: "text-sm font-medium", children: n }),
    t && /* @__PURE__ */ x.jsx("div", { className: "mt-1 max-w-sm text-sm text-muted", children: t }),
    r && /* @__PURE__ */ x.jsx("div", { className: "mt-4", children: r })
  ] });
}
function Yf({ error: e, onRetry: n }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "flex flex-col items-center justify-center px-6 py-12 text-center", children: [
    /* @__PURE__ */ x.jsx("div", { className: "mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-danger/30 bg-danger/10 text-danger", children: /* @__PURE__ */ x.jsx(Vi, { className: "h-5 w-5" }) }),
    /* @__PURE__ */ x.jsx("div", { className: "text-sm font-medium", children: "Couldn't load this" }),
    /* @__PURE__ */ x.jsx("div", { className: "mt-1 max-w-md break-words text-sm text-muted", children: qi(e) }),
    n && /* @__PURE__ */ x.jsx("button", { className: "btn-secondary btn-sm mt-4", onClick: n, children: "Thử lại" })
  ] });
}
function ch({
  q: e,
  children: n,
  empty: t,
  isEmpty: r,
  loading: i
}) {
  return e.isLoading ? /* @__PURE__ */ x.jsx(x.Fragment, { children: i ?? /* @__PURE__ */ x.jsx(Xf, {}) }) : e.error ? /* @__PURE__ */ x.jsx(Yf, { error: e.error, onRetry: () => e.refetch() }) : e.data === void 0 ? /* @__PURE__ */ x.jsx(x.Fragment, { children: t ?? /* @__PURE__ */ x.jsx(Vn, { title: "Nothing here yet" }) }) : r != null && r(e.data) ? /* @__PURE__ */ x.jsx(x.Fragment, { children: t ?? /* @__PURE__ */ x.jsx(Vn, { title: "Nothing here yet" }) }) : /* @__PURE__ */ x.jsx(x.Fragment, { children: n(e.data) });
}
function fh({
  rows: e,
  columns: n,
  rowKey: t,
  onRowClick: r,
  initialSort: i,
  empty: o,
  dense: l
}) {
  const [a, s] = we.useState(i ?? null), u = we.useMemo(() => {
    if (!a) return e;
    const f = n.find((p) => p.key === a.key);
    if (!(f != null && f.sort)) return e;
    const c = f.sort;
    return [...e].sort((p, h) => {
      const g = c(p), y = c(h);
      if (g === y) return 0;
      if (g == null) return 1;
      if (y == null) return -1;
      const E = g < y ? -1 : 1;
      return a.dir === "asc" ? E : -E;
    });
  }, [e, a, n]);
  return e.length ? /* @__PURE__ */ x.jsx("div", { className: "scrollbar-thin overflow-x-auto", children: /* @__PURE__ */ x.jsxs("table", { className: "w-full min-w-[640px] border-collapse", children: [
    /* @__PURE__ */ x.jsx("thead", { children: /* @__PURE__ */ x.jsx("tr", { className: "border-b border-line", children: n.map((f) => /* @__PURE__ */ x.jsx("th", { className: V("th", f.headerClassName), children: f.sort ? /* @__PURE__ */ x.jsxs(
      "button",
      {
        className: "inline-flex items-center gap-1 hover:text-fg",
        onClick: () => s((c) => (c == null ? void 0 : c.key) === f.key ? { key: f.key, dir: c.dir === "asc" ? "desc" : "asc" } : { key: f.key, dir: "desc" }),
        children: [
          f.header,
          (a == null ? void 0 : a.key) === f.key ? a.dir === "asc" ? /* @__PURE__ */ x.jsx(xr, { className: "h-3 w-3" }) : /* @__PURE__ */ x.jsx(dr, { className: "h-3 w-3" }) : /* @__PURE__ */ x.jsx(Xi, { className: "h-3 w-3 opacity-50" })
        ]
      }
    ) : f.header }, f.key)) }) }),
    /* @__PURE__ */ x.jsx("tbody", { children: u.map((f) => /* @__PURE__ */ x.jsx(
      "tr",
      {
        onClick: r ? () => r(f) : void 0,
        className: V("border-b border-line/60 last:border-0", r && "cursor-pointer hover:bg-card2/60"),
        children: n.map((c) => /* @__PURE__ */ x.jsx("td", { className: V("td", l && "py-2", c.className), children: c.cell(f) }, c.key))
      },
      t(f)
    )) })
  ] }) }) : /* @__PURE__ */ x.jsx(x.Fragment, { children: o ?? /* @__PURE__ */ x.jsx(Vn, { title: "No results", body: "Try adjusting filters." }) });
}
function hh({ children: e, className: n }) {
  return e ? /* @__PURE__ */ x.jsx("div", { className: V("markdown", n), children: /* @__PURE__ */ x.jsx(Pu, { remarkPlugins: [$f], children: e }) }) : /* @__PURE__ */ x.jsx("p", { className: "text-sm text-muted", children: "No content." });
}
function ph({ value: e, collapsed: n = !1, maxHeight: t = "max-h-[480px]" }) {
  const [r, i] = we.useState(!n), o = we.useMemo(() => {
    try {
      return JSON.stringify(e, null, 2);
    } catch {
      return String(e);
    }
  }, [e]);
  return /* @__PURE__ */ x.jsxs("div", { className: "rounded-lg border border-line bg-deep", children: [
    /* @__PURE__ */ x.jsxs("button", { className: "flex w-full items-center gap-1 px-3 py-1.5 text-left text-[11px] text-muted hover:text-fg", onClick: () => i(!r), children: [
      r ? /* @__PURE__ */ x.jsx(kr, { className: "h-3 w-3" }) : /* @__PURE__ */ x.jsx(Wi, { className: "h-3 w-3" }),
      "JSON · ",
      o.length.toLocaleString(),
      " chars"
    ] }),
    r && /* @__PURE__ */ x.jsx("pre", { className: V("scrollbar-thin overflow-auto border-t border-line px-3 py-2 font-mono text-[11.5px] leading-relaxed text-fg/85", t), children: o })
  ] });
}
function mh({ label: e, hint: n, children: t, className: r }) {
  return /* @__PURE__ */ x.jsxs("div", { className: r, children: [
    /* @__PURE__ */ x.jsx("label", { className: "label", children: e }),
    t,
    n && /* @__PURE__ */ x.jsx("p", { className: "mt-1 text-[11px] text-subtle", children: n })
  ] });
}
function dh({ checked: e, onChange: n, disabled: t, label: r }) {
  return /* @__PURE__ */ x.jsxs("label", { className: V("inline-flex cursor-pointer items-center gap-2.5", t && "cursor-not-allowed opacity-50"), children: [
    /* @__PURE__ */ x.jsx(
      "button",
      {
        type: "button",
        role: "switch",
        "aria-checked": e,
        disabled: t,
        onClick: () => n(!e),
        className: V("relative h-5 w-9 rounded-full border transition", e ? "border-accent bg-accent" : "border-line bg-card2"),
        children: /* @__PURE__ */ x.jsx("span", { className: V("absolute top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow transition", e ? "left-[18px]" : "left-0.5") })
      }
    ),
    r && /* @__PURE__ */ x.jsx("span", { className: "text-sm", children: r })
  ] });
}
function gh({
  value: e,
  onChange: n,
  options: t,
  className: r,
  disabled: i
}) {
  return /* @__PURE__ */ x.jsxs("div", { className: V("relative", r), children: [
    /* @__PURE__ */ x.jsx("select", { className: "input appearance-none pr-8", value: e, disabled: i, onChange: (o) => n(o.target.value), children: t.map((o) => /* @__PURE__ */ x.jsx("option", { value: o.value, children: o.label }, o.value)) }),
    /* @__PURE__ */ x.jsx(kr, { className: "pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" })
  ] });
}
function xh({ value: e, onChange: n, placeholder: t, disabled: r }) {
  const [i, o] = we.useState(""), l = () => {
    const a = i.split(/[,\s]+/).map((s) => s.trim()).filter(Boolean).filter((s) => !e.includes(s));
    a.length && n([...e, ...a]), o("");
  };
  return /* @__PURE__ */ x.jsxs("div", { className: V("flex min-h-9 flex-wrap items-center gap-1.5 rounded-lg border border-line bg-deep/60 px-2 py-1.5", r && "opacity-60"), children: [
    e.map((a) => /* @__PURE__ */ x.jsxs("span", { className: "chip text-fg/90", children: [
      a,
      !r && /* @__PURE__ */ x.jsx("button", { onClick: () => n(e.filter((s) => s !== a)), className: "text-subtle hover:text-danger", children: /* @__PURE__ */ x.jsx(qn, { className: "h-3 w-3" }) })
    ] }, a)),
    !r && /* @__PURE__ */ x.jsx(
      "input",
      {
        className: "min-w-[120px] flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-subtle",
        value: i,
        placeholder: t,
        onChange: (a) => o(a.target.value),
        onKeyDown: (a) => {
          a.key === "Enter" || a.key === "," ? (a.preventDefault(), l()) : a.key === "Backspace" && !i && e.length && n(e.slice(0, -1));
        },
        onBlur: l
      }
    )
  ] });
}
function yh({ score: e, size: n = 44, stroke: t = 4 }) {
  const r = (n - t) / 2, i = 2 * Math.PI * r, o = Math.max(0, Math.min(100, e || 0)), l = o >= 85 ? "rgb(var(--success))" : o >= 60 ? "rgb(var(--warn))" : "rgb(var(--danger))";
  return /* @__PURE__ */ x.jsxs("div", { className: "relative shrink-0", style: { width: n, height: n }, children: [
    /* @__PURE__ */ x.jsxs("svg", { width: n, height: n, className: "-rotate-90", children: [
      /* @__PURE__ */ x.jsx("circle", { cx: n / 2, cy: n / 2, r, stroke: "rgb(var(--line))", strokeWidth: t, fill: "none" }),
      /* @__PURE__ */ x.jsx(
        "circle",
        {
          cx: n / 2,
          cy: n / 2,
          r,
          stroke: l,
          strokeWidth: t,
          fill: "none",
          strokeLinecap: "round",
          strokeDasharray: i,
          strokeDashoffset: i * (1 - o / 100)
        }
      )
    ] }),
    /* @__PURE__ */ x.jsx("span", { className: "absolute inset-0 flex items-center justify-center text-[11px] font-medium", children: Math.round(o) })
  ] });
}
function kh({ value: e, tone: n = "accent", className: t }) {
  const r = { accent: "bg-accent", success: "bg-success", danger: "bg-danger", info: "bg-info" }[n];
  return /* @__PURE__ */ x.jsx("div", { className: V("h-1.5 w-full overflow-hidden rounded-full bg-line", t), children: /* @__PURE__ */ x.jsx("div", { className: V("h-full rounded-full transition-all", r), style: { width: `${Math.max(0, Math.min(100, e))}%` } }) });
}
function bh({ k: e, v: n }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "flex items-start justify-between gap-4 border-b border-line/60 py-2 text-sm last:border-0", children: [
    /* @__PURE__ */ x.jsx("span", { className: "text-muted", children: e }),
    /* @__PURE__ */ x.jsx("span", { className: "min-w-0 break-words text-right", children: n })
  ] });
}
function wh({ children: e, tone: n = "accent" }) {
  const t = {
    neutral: "border-line bg-card2 text-muted",
    accent: "border-accent/25 bg-accent/10 text-accent shadow-[0_0_24px_-6px_rgb(var(--accent)/0.6)]",
    danger: "border-danger/25 bg-danger/10 text-danger shadow-[0_0_24px_-6px_rgb(var(--danger)/0.6)]",
    success: "border-success/25 bg-success/10 text-success shadow-[0_0_24px_-6px_rgb(var(--success)/0.6)]",
    info: "border-info/25 bg-info/10 text-info shadow-[0_0_24px_-6px_rgb(var(--info)/0.6)]",
    warn: "border-warn/25 bg-warn/10 text-warn shadow-[0_0_24px_-6px_rgb(var(--warn)/0.6)]"
  }[n];
  return /* @__PURE__ */ x.jsx("div", { className: V("flex h-10 w-10 shrink-0 items-center justify-center rounded-full border", t), children: e });
}
export {
  xr as A,
  Ni as B,
  Gf as C,
  ih as D,
  Yf as E,
  mh as F,
  ph as J,
  bh as K,
  Er as L,
  hh as M,
  Kf as P,
  wh as R,
  lh as S,
  oh as T,
  Jf as a,
  Wf as b,
  Vn as c,
  dr as d,
  Zf as e,
  gh as f,
  ch as g,
  fh as h,
  eh as i,
  th as j,
  ah as k,
  uh as l,
  Xf as m,
  kr as n,
  sh as o,
  rh as p,
  yh as q,
  nh as r,
  dh as s,
  qf as t,
  xh as u,
  kh as v,
  Wi as w
};
