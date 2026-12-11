var cp = Object.defineProperty;
var ka = (e) => {
  throw TypeError(e);
};
var fp = (e, t, n) => t in e ? cp(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Cs = (e, t, n) => fp(e, typeof t != "symbol" ? t + "" : t, n), xs = (e, t, n) => t.has(e) || ka("Cannot " + n);
var y = (e, t, n) => (xs(e, t, "read from private field"), n ? n.call(e) : t.get(e)), O = (e, t, n) => t.has(e) ? ka("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), _ = (e, t, n, r) => (xs(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), z = (e, t, n) => (xs(e, t, "access private method"), n);
var Vi = (e, t, n, r) => ({
  set _(i) {
    _(e, t, i, n);
  },
  get _() {
    return y(e, t, r);
  }
});
function dp(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const i in r)
        if (i !== "default" && !(i in e)) {
          const l = Object.getOwnPropertyDescriptor(r, i);
          l && Object.defineProperty(e, i, l.get ? l : {
            enumerable: !0,
            get: () => r[i]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
var M0 = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function hp(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var rf = { exports: {} }, es = {}, lf = { exports: {} }, A = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zi = Symbol.for("react.element"), pp = Symbol.for("react.portal"), mp = Symbol.for("react.fragment"), yp = Symbol.for("react.strict_mode"), vp = Symbol.for("react.profiler"), gp = Symbol.for("react.provider"), wp = Symbol.for("react.context"), Sp = Symbol.for("react.forward_ref"), kp = Symbol.for("react.suspense"), Ep = Symbol.for("react.memo"), Cp = Symbol.for("react.lazy"), Ea = Symbol.iterator;
function xp(e) {
  return e === null || typeof e != "object" ? null : (e = Ea && e[Ea] || e["@@iterator"], typeof e == "function" ? e : null);
}
var sf = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, of = Object.assign, uf = {};
function Mr(e, t, n) {
  this.props = e, this.context = t, this.refs = uf, this.updater = n || sf;
}
Mr.prototype.isReactComponent = {};
Mr.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Mr.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function af() {
}
af.prototype = Mr.prototype;
function hu(e, t, n) {
  this.props = e, this.context = t, this.refs = uf, this.updater = n || sf;
}
var pu = hu.prototype = new af();
pu.constructor = hu;
of(pu, Mr.prototype);
pu.isPureReactComponent = !0;
var Ca = Array.isArray, cf = Object.prototype.hasOwnProperty, mu = { current: null }, ff = { key: !0, ref: !0, __self: !0, __source: !0 };
function df(e, t, n) {
  var r, i = {}, l = null, s = null;
  if (t != null) for (r in t.ref !== void 0 && (s = t.ref), t.key !== void 0 && (l = "" + t.key), t) cf.call(t, r) && !ff.hasOwnProperty(r) && (i[r] = t[r]);
  var o = arguments.length - 2;
  if (o === 1) i.children = n;
  else if (1 < o) {
    for (var u = Array(o), a = 0; a < o; a++) u[a] = arguments[a + 2];
    i.children = u;
  }
  if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
  return { $$typeof: zi, type: e, key: l, ref: s, props: i, _owner: mu.current };
}
function Pp(e, t) {
  return { $$typeof: zi, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function yu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === zi;
}
function Rp(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var xa = /\/+/g;
function Ps(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Rp("" + e.key) : t.toString(36);
}
function fl(e, t, n, r, i) {
  var l = typeof e;
  (l === "undefined" || l === "boolean") && (e = null);
  var s = !1;
  if (e === null) s = !0;
  else switch (l) {
    case "string":
    case "number":
      s = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case zi:
        case pp:
          s = !0;
      }
  }
  if (s) return s = e, i = i(s), e = r === "" ? "." + Ps(s, 0) : r, Ca(i) ? (n = "", e != null && (n = e.replace(xa, "$&/") + "/"), fl(i, t, n, "", function(a) {
    return a;
  })) : i != null && (yu(i) && (i = Pp(i, n + (!i.key || s && s.key === i.key ? "" : ("" + i.key).replace(xa, "$&/") + "/") + e)), t.push(i)), 1;
  if (s = 0, r = r === "" ? "." : r + ":", Ca(e)) for (var o = 0; o < e.length; o++) {
    l = e[o];
    var u = r + Ps(l, o);
    s += fl(l, t, n, u, i);
  }
  else if (u = xp(e), typeof u == "function") for (e = u.call(e), o = 0; !(l = e.next()).done; ) l = l.value, u = r + Ps(l, o++), s += fl(l, t, n, u, i);
  else if (l === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return s;
}
function Ki(e, t, n) {
  if (e == null) return e;
  var r = [], i = 0;
  return fl(e, r, "", "", function(l) {
    return t.call(n, l, i++);
  }), r;
}
function _p(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var Te = { current: null }, dl = { transition: null }, Tp = { ReactCurrentDispatcher: Te, ReactCurrentBatchConfig: dl, ReactCurrentOwner: mu };
function hf() {
  throw Error("act(...) is not supported in production builds of React.");
}
A.Children = { map: Ki, forEach: function(e, t, n) {
  Ki(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Ki(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Ki(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!yu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
A.Component = Mr;
A.Fragment = mp;
A.Profiler = vp;
A.PureComponent = hu;
A.StrictMode = yp;
A.Suspense = kp;
A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Tp;
A.act = hf;
A.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = of({}, e.props), i = e.key, l = e.ref, s = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (l = t.ref, s = mu.current), t.key !== void 0 && (i = "" + t.key), e.type && e.type.defaultProps) var o = e.type.defaultProps;
    for (u in t) cf.call(t, u) && !ff.hasOwnProperty(u) && (r[u] = t[u] === void 0 && o !== void 0 ? o[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    o = Array(u);
    for (var a = 0; a < u; a++) o[a] = arguments[a + 2];
    r.children = o;
  }
  return { $$typeof: zi, type: e.type, key: i, ref: l, props: r, _owner: s };
};
A.createContext = function(e) {
  return e = { $$typeof: wp, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: gp, _context: e }, e.Consumer = e;
};
A.createElement = df;
A.createFactory = function(e) {
  var t = df.bind(null, e);
  return t.type = e, t;
};
A.createRef = function() {
  return { current: null };
};
A.forwardRef = function(e) {
  return { $$typeof: Sp, render: e };
};
A.isValidElement = yu;
A.lazy = function(e) {
  return { $$typeof: Cp, _payload: { _status: -1, _result: e }, _init: _p };
};
A.memo = function(e, t) {
  return { $$typeof: Ep, type: e, compare: t === void 0 ? null : t };
};
A.startTransition = function(e) {
  var t = dl.transition;
  dl.transition = {};
  try {
    e();
  } finally {
    dl.transition = t;
  }
};
A.unstable_act = hf;
A.useCallback = function(e, t) {
  return Te.current.useCallback(e, t);
};
A.useContext = function(e) {
  return Te.current.useContext(e);
};
A.useDebugValue = function() {
};
A.useDeferredValue = function(e) {
  return Te.current.useDeferredValue(e);
};
A.useEffect = function(e, t) {
  return Te.current.useEffect(e, t);
};
A.useId = function() {
  return Te.current.useId();
};
A.useImperativeHandle = function(e, t, n) {
  return Te.current.useImperativeHandle(e, t, n);
};
A.useInsertionEffect = function(e, t) {
  return Te.current.useInsertionEffect(e, t);
};
A.useLayoutEffect = function(e, t) {
  return Te.current.useLayoutEffect(e, t);
};
A.useMemo = function(e, t) {
  return Te.current.useMemo(e, t);
};
A.useReducer = function(e, t, n) {
  return Te.current.useReducer(e, t, n);
};
A.useRef = function(e) {
  return Te.current.useRef(e);
};
A.useState = function(e) {
  return Te.current.useState(e);
};
A.useSyncExternalStore = function(e, t, n) {
  return Te.current.useSyncExternalStore(e, t, n);
};
A.useTransition = function() {
  return Te.current.useTransition();
};
A.version = "18.3.1";
lf.exports = A;
var v = lf.exports;
const Lp = /* @__PURE__ */ hp(v), z0 = /* @__PURE__ */ dp({
  __proto__: null,
  default: Lp
}, [v]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Np = v, Op = Symbol.for("react.element"), Fp = Symbol.for("react.fragment"), Mp = Object.prototype.hasOwnProperty, zp = Np.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Ip = { key: !0, ref: !0, __self: !0, __source: !0 };
function pf(e, t, n) {
  var r, i = {}, l = null, s = null;
  n !== void 0 && (l = "" + n), t.key !== void 0 && (l = "" + t.key), t.ref !== void 0 && (s = t.ref);
  for (r in t) Mp.call(t, r) && !Ip.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: Op, type: e, key: l, ref: s, props: i, _owner: zp.current };
}
es.Fragment = Fp;
es.jsx = pf;
es.jsxs = pf;
rf.exports = es;
var j = rf.exports, mf = { exports: {} }, $e = {}, yf = { exports: {} }, vf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(N, I) {
    var D = N.length;
    N.push(I);
    e: for (; 0 < D; ) {
      var te = D - 1 >>> 1, ue = N[te];
      if (0 < i(ue, I)) N[te] = I, N[D] = ue, D = te;
      else break e;
    }
  }
  function n(N) {
    return N.length === 0 ? null : N[0];
  }
  function r(N) {
    if (N.length === 0) return null;
    var I = N[0], D = N.pop();
    if (D !== I) {
      N[0] = D;
      e: for (var te = 0, ue = N.length, Hi = ue >>> 1; te < Hi; ) {
        var mn = 2 * (te + 1) - 1, Es = N[mn], yn = mn + 1, Wi = N[yn];
        if (0 > i(Es, D)) yn < ue && 0 > i(Wi, Es) ? (N[te] = Wi, N[yn] = D, te = yn) : (N[te] = Es, N[mn] = D, te = mn);
        else if (yn < ue && 0 > i(Wi, D)) N[te] = Wi, N[yn] = D, te = yn;
        else break e;
      }
    }
    return I;
  }
  function i(N, I) {
    var D = N.sortIndex - I.sortIndex;
    return D !== 0 ? D : N.id - I.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var l = performance;
    e.unstable_now = function() {
      return l.now();
    };
  } else {
    var s = Date, o = s.now();
    e.unstable_now = function() {
      return s.now() - o;
    };
  }
  var u = [], a = [], f = 1, d = null, p = 3, g = !1, w = !1, S = !1, x = typeof setTimeout == "function" ? setTimeout : null, h = typeof clearTimeout == "function" ? clearTimeout : null, c = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function m(N) {
    for (var I = n(a); I !== null; ) {
      if (I.callback === null) r(a);
      else if (I.startTime <= N) r(a), I.sortIndex = I.expirationTime, t(u, I);
      else break;
      I = n(a);
    }
  }
  function k(N) {
    if (S = !1, m(N), !w) if (n(u) !== null) w = !0, Ss(E);
    else {
      var I = n(a);
      I !== null && ks(k, I.startTime - N);
    }
  }
  function E(N, I) {
    w = !1, S && (S = !1, h(T), T = -1), g = !0;
    var D = p;
    try {
      for (m(I), d = n(u); d !== null && (!(d.expirationTime > I) || N && !ye()); ) {
        var te = d.callback;
        if (typeof te == "function") {
          d.callback = null, p = d.priorityLevel;
          var ue = te(d.expirationTime <= I);
          I = e.unstable_now(), typeof ue == "function" ? d.callback = ue : d === n(u) && r(u), m(I);
        } else r(u);
        d = n(u);
      }
      if (d !== null) var Hi = !0;
      else {
        var mn = n(a);
        mn !== null && ks(k, mn.startTime - I), Hi = !1;
      }
      return Hi;
    } finally {
      d = null, p = D, g = !1;
    }
  }
  var R = !1, P = null, T = -1, M = 5, F = -1;
  function ye() {
    return !(e.unstable_now() - F < M);
  }
  function pn() {
    if (P !== null) {
      var N = e.unstable_now();
      F = N;
      var I = !0;
      try {
        I = P(!0, N);
      } finally {
        I ? jt() : (R = !1, P = null);
      }
    } else R = !1;
  }
  var jt;
  if (typeof c == "function") jt = function() {
    c(pn);
  };
  else if (typeof MessageChannel < "u") {
    var Ur = new MessageChannel(), ct = Ur.port2;
    Ur.port1.onmessage = pn, jt = function() {
      ct.postMessage(null);
    };
  } else jt = function() {
    x(pn, 0);
  };
  function Ss(N) {
    P = N, R || (R = !0, jt());
  }
  function ks(N, I) {
    T = x(function() {
      N(e.unstable_now());
    }, I);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(N) {
    N.callback = null;
  }, e.unstable_continueExecution = function() {
    w || g || (w = !0, Ss(E));
  }, e.unstable_forceFrameRate = function(N) {
    0 > N || 125 < N ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : M = 0 < N ? Math.floor(1e3 / N) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return p;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(u);
  }, e.unstable_next = function(N) {
    switch (p) {
      case 1:
      case 2:
      case 3:
        var I = 3;
        break;
      default:
        I = p;
    }
    var D = p;
    p = I;
    try {
      return N();
    } finally {
      p = D;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(N, I) {
    switch (N) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        N = 3;
    }
    var D = p;
    p = N;
    try {
      return I();
    } finally {
      p = D;
    }
  }, e.unstable_scheduleCallback = function(N, I, D) {
    var te = e.unstable_now();
    switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? te + D : te) : D = te, N) {
      case 1:
        var ue = -1;
        break;
      case 2:
        ue = 250;
        break;
      case 5:
        ue = 1073741823;
        break;
      case 4:
        ue = 1e4;
        break;
      default:
        ue = 5e3;
    }
    return ue = D + ue, N = { id: f++, callback: I, priorityLevel: N, startTime: D, expirationTime: ue, sortIndex: -1 }, D > te ? (N.sortIndex = D, t(a, N), n(u) === null && N === n(a) && (S ? (h(T), T = -1) : S = !0, ks(k, D - te))) : (N.sortIndex = ue, t(u, N), w || g || (w = !0, Ss(E))), N;
  }, e.unstable_shouldYield = ye, e.unstable_wrapCallback = function(N) {
    var I = p;
    return function() {
      var D = p;
      p = I;
      try {
        return N.apply(this, arguments);
      } finally {
        p = D;
      }
    };
  };
})(vf);
yf.exports = vf;
var Dp = yf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jp = v, Ue = Dp;
function C(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var gf = /* @__PURE__ */ new Set(), fi = {};
function Hn(e, t) {
  xr(e, t), xr(e + "Capture", t);
}
function xr(e, t) {
  for (fi[e] = t, e = 0; e < t.length; e++) gf.add(t[e]);
}
var Ot = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), no = Object.prototype.hasOwnProperty, Ap = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Pa = {}, Ra = {};
function Up(e) {
  return no.call(Ra, e) ? !0 : no.call(Pa, e) ? !1 : Ap.test(e) ? Ra[e] = !0 : (Pa[e] = !0, !1);
}
function $p(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Qp(e, t, n, r) {
  if (t === null || typeof t > "u" || $p(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === !1;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return !1;
}
function Le(e, t, n, r, i, l, s) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = s;
}
var he = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  he[e] = new Le(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  he[t] = new Le(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  he[e] = new Le(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  he[e] = new Le(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  he[e] = new Le(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  he[e] = new Le(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  he[e] = new Le(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  he[e] = new Le(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  he[e] = new Le(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var vu = /[\-:]([a-z])/g;
function gu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    vu,
    gu
  );
  he[t] = new Le(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(vu, gu);
  he[t] = new Le(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(vu, gu);
  he[t] = new Le(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  he[e] = new Le(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
he.xlinkHref = new Le("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  he[e] = new Le(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function wu(e, t, n, r) {
  var i = he.hasOwnProperty(t) ? he[t] : null;
  (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Qp(t, n, i, r) && (n = null), r || i === null ? Up(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Dt = jp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, qi = Symbol.for("react.element"), qn = Symbol.for("react.portal"), Gn = Symbol.for("react.fragment"), Su = Symbol.for("react.strict_mode"), ro = Symbol.for("react.profiler"), wf = Symbol.for("react.provider"), Sf = Symbol.for("react.context"), ku = Symbol.for("react.forward_ref"), io = Symbol.for("react.suspense"), lo = Symbol.for("react.suspense_list"), Eu = Symbol.for("react.memo"), $t = Symbol.for("react.lazy"), kf = Symbol.for("react.offscreen"), _a = Symbol.iterator;
function $r(e) {
  return e === null || typeof e != "object" ? null : (e = _a && e[_a] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Z = Object.assign, Rs;
function Xr(e) {
  if (Rs === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Rs = t && t[1] || "";
  }
  return `
` + Rs + e;
}
var _s = !1;
function Ts(e, t) {
  if (!e || _s) return "";
  _s = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (a) {
        var r = a;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (a) {
        r = a;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (a) {
        r = a;
      }
      e();
    }
  } catch (a) {
    if (a && r && typeof a.stack == "string") {
      for (var i = a.stack.split(`
`), l = r.stack.split(`
`), s = i.length - 1, o = l.length - 1; 1 <= s && 0 <= o && i[s] !== l[o]; ) o--;
      for (; 1 <= s && 0 <= o; s--, o--) if (i[s] !== l[o]) {
        if (s !== 1 || o !== 1)
          do
            if (s--, o--, 0 > o || i[s] !== l[o]) {
              var u = `
` + i[s].replace(" at new ", " at ");
              return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
            }
          while (1 <= s && 0 <= o);
        break;
      }
    }
  } finally {
    _s = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Xr(e) : "";
}
function Bp(e) {
  switch (e.tag) {
    case 5:
      return Xr(e.type);
    case 16:
      return Xr("Lazy");
    case 13:
      return Xr("Suspense");
    case 19:
      return Xr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Ts(e.type, !1), e;
    case 11:
      return e = Ts(e.type.render, !1), e;
    case 1:
      return e = Ts(e.type, !0), e;
    default:
      return "";
  }
}
function so(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Gn:
      return "Fragment";
    case qn:
      return "Portal";
    case ro:
      return "Profiler";
    case Su:
      return "StrictMode";
    case io:
      return "Suspense";
    case lo:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Sf:
      return (e.displayName || "Context") + ".Consumer";
    case wf:
      return (e._context.displayName || "Context") + ".Provider";
    case ku:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Eu:
      return t = e.displayName || null, t !== null ? t : so(e.type) || "Memo";
    case $t:
      t = e._payload, e = e._init;
      try {
        return so(e(t));
      } catch {
      }
  }
  return null;
}
function Hp(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return so(t);
    case 8:
      return t === Su ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function an(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Ef(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Wp(e) {
  var t = Ef(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var i = n.get, l = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return i.call(this);
    }, set: function(s) {
      r = "" + s, l.call(this, s);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(s) {
      r = "" + s;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function Gi(e) {
  e._valueTracker || (e._valueTracker = Wp(e));
}
function Cf(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Ef(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function _l(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function oo(e, t) {
  var n = t.checked;
  return Z({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Ta(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = an(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function xf(e, t) {
  t = t.checked, t != null && wu(e, "checked", t, !1);
}
function uo(e, t) {
  xf(e, t);
  var n = an(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? ao(e, t.type, n) : t.hasOwnProperty("defaultValue") && ao(e, t.type, an(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function La(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function ao(e, t, n) {
  (t !== "number" || _l(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Jr = Array.isArray;
function lr(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + an(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        e[i].selected = !0, r && (e[i].defaultSelected = !0);
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function co(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(C(91));
  return Z({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Na(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(C(92));
      if (Jr(n)) {
        if (1 < n.length) throw Error(C(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: an(n) };
}
function Pf(e, t) {
  var n = an(t.value), r = an(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Oa(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Rf(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function fo(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Rf(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Yi, _f = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, i);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Yi = Yi || document.createElement("div"), Yi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Yi.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function di(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var ni = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, Vp = ["Webkit", "ms", "Moz", "O"];
Object.keys(ni).forEach(function(e) {
  Vp.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), ni[t] = ni[e];
  });
});
function Tf(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || ni.hasOwnProperty(e) && ni[e] ? ("" + t).trim() : t + "px";
}
function Lf(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, i = Tf(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
  }
}
var Kp = Z({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function ho(e, t) {
  if (t) {
    if (Kp[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(C(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(C(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(C(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(C(62));
  }
}
function po(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var mo = null;
function Cu(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var yo = null, sr = null, or = null;
function Fa(e) {
  if (e = ji(e)) {
    if (typeof yo != "function") throw Error(C(280));
    var t = e.stateNode;
    t && (t = ls(t), yo(e.stateNode, e.type, t));
  }
}
function Nf(e) {
  sr ? or ? or.push(e) : or = [e] : sr = e;
}
function Of() {
  if (sr) {
    var e = sr, t = or;
    if (or = sr = null, Fa(e), t) for (e = 0; e < t.length; e++) Fa(t[e]);
  }
}
function Ff(e, t) {
  return e(t);
}
function Mf() {
}
var Ls = !1;
function zf(e, t, n) {
  if (Ls) return e(t, n);
  Ls = !0;
  try {
    return Ff(e, t, n);
  } finally {
    Ls = !1, (sr !== null || or !== null) && (Mf(), Of());
  }
}
function hi(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ls(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(C(231, t, typeof n));
  return n;
}
var vo = !1;
if (Ot) try {
  var Qr = {};
  Object.defineProperty(Qr, "passive", { get: function() {
    vo = !0;
  } }), window.addEventListener("test", Qr, Qr), window.removeEventListener("test", Qr, Qr);
} catch {
  vo = !1;
}
function qp(e, t, n, r, i, l, s, o, u) {
  var a = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, a);
  } catch (f) {
    this.onError(f);
  }
}
var ri = !1, Tl = null, Ll = !1, go = null, Gp = { onError: function(e) {
  ri = !0, Tl = e;
} };
function Yp(e, t, n, r, i, l, s, o, u) {
  ri = !1, Tl = null, qp.apply(Gp, arguments);
}
function Xp(e, t, n, r, i, l, s, o, u) {
  if (Yp.apply(this, arguments), ri) {
    if (ri) {
      var a = Tl;
      ri = !1, Tl = null;
    } else throw Error(C(198));
    Ll || (Ll = !0, go = a);
  }
}
function Wn(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function If(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Ma(e) {
  if (Wn(e) !== e) throw Error(C(188));
}
function Jp(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Wn(e), t === null) throw Error(C(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var i = n.return;
    if (i === null) break;
    var l = i.alternate;
    if (l === null) {
      if (r = i.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === l.child) {
      for (l = i.child; l; ) {
        if (l === n) return Ma(i), e;
        if (l === r) return Ma(i), t;
        l = l.sibling;
      }
      throw Error(C(188));
    }
    if (n.return !== r.return) n = i, r = l;
    else {
      for (var s = !1, o = i.child; o; ) {
        if (o === n) {
          s = !0, n = i, r = l;
          break;
        }
        if (o === r) {
          s = !0, r = i, n = l;
          break;
        }
        o = o.sibling;
      }
      if (!s) {
        for (o = l.child; o; ) {
          if (o === n) {
            s = !0, n = l, r = i;
            break;
          }
          if (o === r) {
            s = !0, r = l, n = i;
            break;
          }
          o = o.sibling;
        }
        if (!s) throw Error(C(189));
      }
    }
    if (n.alternate !== r) throw Error(C(190));
  }
  if (n.tag !== 3) throw Error(C(188));
  return n.stateNode.current === n ? e : t;
}
function Df(e) {
  return e = Jp(e), e !== null ? jf(e) : null;
}
function jf(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = jf(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Af = Ue.unstable_scheduleCallback, za = Ue.unstable_cancelCallback, Zp = Ue.unstable_shouldYield, bp = Ue.unstable_requestPaint, ne = Ue.unstable_now, em = Ue.unstable_getCurrentPriorityLevel, xu = Ue.unstable_ImmediatePriority, Uf = Ue.unstable_UserBlockingPriority, Nl = Ue.unstable_NormalPriority, tm = Ue.unstable_LowPriority, $f = Ue.unstable_IdlePriority, ts = null, gt = null;
function nm(e) {
  if (gt && typeof gt.onCommitFiberRoot == "function") try {
    gt.onCommitFiberRoot(ts, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var rt = Math.clz32 ? Math.clz32 : lm, rm = Math.log, im = Math.LN2;
function lm(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (rm(e) / im | 0) | 0;
}
var Xi = 64, Ji = 4194304;
function Zr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Ol(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, i = e.suspendedLanes, l = e.pingedLanes, s = n & 268435455;
  if (s !== 0) {
    var o = s & ~i;
    o !== 0 ? r = Zr(o) : (l &= s, l !== 0 && (r = Zr(l)));
  } else s = n & ~i, s !== 0 ? r = Zr(s) : l !== 0 && (r = Zr(l));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & i) && (i = r & -r, l = t & -t, i >= l || i === 16 && (l & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - rt(t), i = 1 << n, r |= e[n], t &= ~i;
  return r;
}
function sm(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function om(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, l = e.pendingLanes; 0 < l; ) {
    var s = 31 - rt(l), o = 1 << s, u = i[s];
    u === -1 ? (!(o & n) || o & r) && (i[s] = sm(o, t)) : u <= t && (e.expiredLanes |= o), l &= ~o;
  }
}
function wo(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Qf() {
  var e = Xi;
  return Xi <<= 1, !(Xi & 4194240) && (Xi = 64), e;
}
function Ns(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Ii(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - rt(t), e[t] = n;
}
function um(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - rt(n), l = 1 << i;
    t[i] = 0, r[i] = -1, e[i] = -1, n &= ~l;
  }
}
function Pu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - rt(n), i = 1 << r;
    i & t | e[r] & t && (e[r] |= t), n &= ~i;
  }
}
var H = 0;
function Bf(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Hf, Ru, Wf, Vf, Kf, So = !1, Zi = [], en = null, tn = null, nn = null, pi = /* @__PURE__ */ new Map(), mi = /* @__PURE__ */ new Map(), Bt = [], am = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Ia(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      en = null;
      break;
    case "dragenter":
    case "dragleave":
      tn = null;
      break;
    case "mouseover":
    case "mouseout":
      nn = null;
      break;
    case "pointerover":
    case "pointerout":
      pi.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      mi.delete(t.pointerId);
  }
}
function Br(e, t, n, r, i, l) {
  return e === null || e.nativeEvent !== l ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: l, targetContainers: [i] }, t !== null && (t = ji(t), t !== null && Ru(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
}
function cm(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return en = Br(en, e, t, n, r, i), !0;
    case "dragenter":
      return tn = Br(tn, e, t, n, r, i), !0;
    case "mouseover":
      return nn = Br(nn, e, t, n, r, i), !0;
    case "pointerover":
      var l = i.pointerId;
      return pi.set(l, Br(pi.get(l) || null, e, t, n, r, i)), !0;
    case "gotpointercapture":
      return l = i.pointerId, mi.set(l, Br(mi.get(l) || null, e, t, n, r, i)), !0;
  }
  return !1;
}
function qf(e) {
  var t = En(e.target);
  if (t !== null) {
    var n = Wn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = If(n), t !== null) {
          e.blockedOn = t, Kf(e.priority, function() {
            Wf(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function hl(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = ko(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      mo = r, n.target.dispatchEvent(r), mo = null;
    } else return t = ji(n), t !== null && Ru(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Da(e, t, n) {
  hl(e) && n.delete(t);
}
function fm() {
  So = !1, en !== null && hl(en) && (en = null), tn !== null && hl(tn) && (tn = null), nn !== null && hl(nn) && (nn = null), pi.forEach(Da), mi.forEach(Da);
}
function Hr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, So || (So = !0, Ue.unstable_scheduleCallback(Ue.unstable_NormalPriority, fm)));
}
function yi(e) {
  function t(i) {
    return Hr(i, e);
  }
  if (0 < Zi.length) {
    Hr(Zi[0], e);
    for (var n = 1; n < Zi.length; n++) {
      var r = Zi[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (en !== null && Hr(en, e), tn !== null && Hr(tn, e), nn !== null && Hr(nn, e), pi.forEach(t), mi.forEach(t), n = 0; n < Bt.length; n++) r = Bt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Bt.length && (n = Bt[0], n.blockedOn === null); ) qf(n), n.blockedOn === null && Bt.shift();
}
var ur = Dt.ReactCurrentBatchConfig, Fl = !0;
function dm(e, t, n, r) {
  var i = H, l = ur.transition;
  ur.transition = null;
  try {
    H = 1, _u(e, t, n, r);
  } finally {
    H = i, ur.transition = l;
  }
}
function hm(e, t, n, r) {
  var i = H, l = ur.transition;
  ur.transition = null;
  try {
    H = 4, _u(e, t, n, r);
  } finally {
    H = i, ur.transition = l;
  }
}
function _u(e, t, n, r) {
  if (Fl) {
    var i = ko(e, t, n, r);
    if (i === null) $s(e, t, r, Ml, n), Ia(e, r);
    else if (cm(i, e, t, n, r)) r.stopPropagation();
    else if (Ia(e, r), t & 4 && -1 < am.indexOf(e)) {
      for (; i !== null; ) {
        var l = ji(i);
        if (l !== null && Hf(l), l = ko(e, t, n, r), l === null && $s(e, t, r, Ml, n), l === i) break;
        i = l;
      }
      i !== null && r.stopPropagation();
    } else $s(e, t, r, null, n);
  }
}
var Ml = null;
function ko(e, t, n, r) {
  if (Ml = null, e = Cu(r), e = En(e), e !== null) if (t = Wn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = If(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Ml = e, null;
}
function Gf(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (em()) {
        case xu:
          return 1;
        case Uf:
          return 4;
        case Nl:
        case tm:
          return 16;
        case $f:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Zt = null, Tu = null, pl = null;
function Yf() {
  if (pl) return pl;
  var e, t = Tu, n = t.length, r, i = "value" in Zt ? Zt.value : Zt.textContent, l = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++) ;
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === i[l - r]; r++) ;
  return pl = i.slice(e, 1 < r ? 1 - r : void 0);
}
function ml(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function bi() {
  return !0;
}
function ja() {
  return !1;
}
function Qe(e) {
  function t(n, r, i, l, s) {
    this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = l, this.target = s, this.currentTarget = null;
    for (var o in e) e.hasOwnProperty(o) && (n = e[o], this[o] = n ? n(l) : l[o]);
    return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? bi : ja, this.isPropagationStopped = ja, this;
  }
  return Z(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = bi);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = bi);
  }, persist: function() {
  }, isPersistent: bi }), t;
}
var zr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Lu = Qe(zr), Di = Z({}, zr, { view: 0, detail: 0 }), pm = Qe(Di), Os, Fs, Wr, ns = Z({}, Di, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Nu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Wr && (Wr && e.type === "mousemove" ? (Os = e.screenX - Wr.screenX, Fs = e.screenY - Wr.screenY) : Fs = Os = 0, Wr = e), Os);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Fs;
} }), Aa = Qe(ns), mm = Z({}, ns, { dataTransfer: 0 }), ym = Qe(mm), vm = Z({}, Di, { relatedTarget: 0 }), Ms = Qe(vm), gm = Z({}, zr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), wm = Qe(gm), Sm = Z({}, zr, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), km = Qe(Sm), Em = Z({}, zr, { data: 0 }), Ua = Qe(Em), Cm = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, xm = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, Pm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Rm(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Pm[e]) ? !!t[e] : !1;
}
function Nu() {
  return Rm;
}
var _m = Z({}, Di, { key: function(e) {
  if (e.key) {
    var t = Cm[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = ml(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? xm[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Nu, charCode: function(e) {
  return e.type === "keypress" ? ml(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? ml(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Tm = Qe(_m), Lm = Z({}, ns, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), $a = Qe(Lm), Nm = Z({}, Di, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Nu }), Om = Qe(Nm), Fm = Z({}, zr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Mm = Qe(Fm), zm = Z({}, ns, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Im = Qe(zm), Dm = [9, 13, 27, 32], Ou = Ot && "CompositionEvent" in window, ii = null;
Ot && "documentMode" in document && (ii = document.documentMode);
var jm = Ot && "TextEvent" in window && !ii, Xf = Ot && (!Ou || ii && 8 < ii && 11 >= ii), Qa = " ", Ba = !1;
function Jf(e, t) {
  switch (e) {
    case "keyup":
      return Dm.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Zf(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Yn = !1;
function Am(e, t) {
  switch (e) {
    case "compositionend":
      return Zf(t);
    case "keypress":
      return t.which !== 32 ? null : (Ba = !0, Qa);
    case "textInput":
      return e = t.data, e === Qa && Ba ? null : e;
    default:
      return null;
  }
}
function Um(e, t) {
  if (Yn) return e === "compositionend" || !Ou && Jf(e, t) ? (e = Yf(), pl = Tu = Zt = null, Yn = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Xf && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var $m = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Ha(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!$m[e.type] : t === "textarea";
}
function bf(e, t, n, r) {
  Nf(r), t = zl(t, "onChange"), 0 < t.length && (n = new Lu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var li = null, vi = null;
function Qm(e) {
  cd(e, 0);
}
function rs(e) {
  var t = Zn(e);
  if (Cf(t)) return e;
}
function Bm(e, t) {
  if (e === "change") return t;
}
var ed = !1;
if (Ot) {
  var zs;
  if (Ot) {
    var Is = "oninput" in document;
    if (!Is) {
      var Wa = document.createElement("div");
      Wa.setAttribute("oninput", "return;"), Is = typeof Wa.oninput == "function";
    }
    zs = Is;
  } else zs = !1;
  ed = zs && (!document.documentMode || 9 < document.documentMode);
}
function Va() {
  li && (li.detachEvent("onpropertychange", td), vi = li = null);
}
function td(e) {
  if (e.propertyName === "value" && rs(vi)) {
    var t = [];
    bf(t, vi, e, Cu(e)), zf(Qm, t);
  }
}
function Hm(e, t, n) {
  e === "focusin" ? (Va(), li = t, vi = n, li.attachEvent("onpropertychange", td)) : e === "focusout" && Va();
}
function Wm(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return rs(vi);
}
function Vm(e, t) {
  if (e === "click") return rs(t);
}
function Km(e, t) {
  if (e === "input" || e === "change") return rs(t);
}
function qm(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var st = typeof Object.is == "function" ? Object.is : qm;
function gi(e, t) {
  if (st(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!no.call(t, i) || !st(e[i], t[i])) return !1;
  }
  return !0;
}
function Ka(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function qa(e, t) {
  var n = Ka(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Ka(n);
  }
}
function nd(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? nd(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function rd() {
  for (var e = window, t = _l(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = _l(e.document);
  }
  return t;
}
function Fu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Gm(e) {
  var t = rd(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && nd(n.ownerDocument.documentElement, n)) {
    if (r !== null && Fu(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var i = n.textContent.length, l = Math.min(r.start, i);
        r = r.end === void 0 ? l : Math.min(r.end, i), !e.extend && l > r && (i = r, r = l, l = i), i = qa(n, l);
        var s = qa(
          n,
          r
        );
        i && s && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== s.node || e.focusOffset !== s.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), l > r ? (e.addRange(t), e.extend(s.node, s.offset)) : (t.setEnd(s.node, s.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var Ym = Ot && "documentMode" in document && 11 >= document.documentMode, Xn = null, Eo = null, si = null, Co = !1;
function Ga(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Co || Xn == null || Xn !== _l(r) || (r = Xn, "selectionStart" in r && Fu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), si && gi(si, r) || (si = r, r = zl(Eo, "onSelect"), 0 < r.length && (t = new Lu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Xn)));
}
function el(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Jn = { animationend: el("Animation", "AnimationEnd"), animationiteration: el("Animation", "AnimationIteration"), animationstart: el("Animation", "AnimationStart"), transitionend: el("Transition", "TransitionEnd") }, Ds = {}, id = {};
Ot && (id = document.createElement("div").style, "AnimationEvent" in window || (delete Jn.animationend.animation, delete Jn.animationiteration.animation, delete Jn.animationstart.animation), "TransitionEvent" in window || delete Jn.transitionend.transition);
function is(e) {
  if (Ds[e]) return Ds[e];
  if (!Jn[e]) return e;
  var t = Jn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in id) return Ds[e] = t[n];
  return e;
}
var ld = is("animationend"), sd = is("animationiteration"), od = is("animationstart"), ud = is("transitionend"), ad = /* @__PURE__ */ new Map(), Ya = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function fn(e, t) {
  ad.set(e, t), Hn(t, [e]);
}
for (var js = 0; js < Ya.length; js++) {
  var As = Ya[js], Xm = As.toLowerCase(), Jm = As[0].toUpperCase() + As.slice(1);
  fn(Xm, "on" + Jm);
}
fn(ld, "onAnimationEnd");
fn(sd, "onAnimationIteration");
fn(od, "onAnimationStart");
fn("dblclick", "onDoubleClick");
fn("focusin", "onFocus");
fn("focusout", "onBlur");
fn(ud, "onTransitionEnd");
xr("onMouseEnter", ["mouseout", "mouseover"]);
xr("onMouseLeave", ["mouseout", "mouseover"]);
xr("onPointerEnter", ["pointerout", "pointerover"]);
xr("onPointerLeave", ["pointerout", "pointerover"]);
Hn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Hn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Hn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Hn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Hn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Hn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var br = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Zm = new Set("cancel close invalid load scroll toggle".split(" ").concat(br));
function Xa(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Xp(r, t, void 0, e), e.currentTarget = null;
}
function cd(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], i = r.event;
    r = r.listeners;
    e: {
      var l = void 0;
      if (t) for (var s = r.length - 1; 0 <= s; s--) {
        var o = r[s], u = o.instance, a = o.currentTarget;
        if (o = o.listener, u !== l && i.isPropagationStopped()) break e;
        Xa(i, o, a), l = u;
      }
      else for (s = 0; s < r.length; s++) {
        if (o = r[s], u = o.instance, a = o.currentTarget, o = o.listener, u !== l && i.isPropagationStopped()) break e;
        Xa(i, o, a), l = u;
      }
    }
  }
  if (Ll) throw e = go, Ll = !1, go = null, e;
}
function V(e, t) {
  var n = t[To];
  n === void 0 && (n = t[To] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (fd(t, e, 2, !1), n.add(r));
}
function Us(e, t, n) {
  var r = 0;
  t && (r |= 4), fd(n, e, r, t);
}
var tl = "_reactListening" + Math.random().toString(36).slice(2);
function wi(e) {
  if (!e[tl]) {
    e[tl] = !0, gf.forEach(function(n) {
      n !== "selectionchange" && (Zm.has(n) || Us(n, !1, e), Us(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[tl] || (t[tl] = !0, Us("selectionchange", !1, t));
  }
}
function fd(e, t, n, r) {
  switch (Gf(t)) {
    case 1:
      var i = dm;
      break;
    case 4:
      i = hm;
      break;
    default:
      i = _u;
  }
  n = i.bind(null, t, n, e), i = void 0, !vo || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
}
function $s(e, t, n, r, i) {
  var l = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var s = r.tag;
    if (s === 3 || s === 4) {
      var o = r.stateNode.containerInfo;
      if (o === i || o.nodeType === 8 && o.parentNode === i) break;
      if (s === 4) for (s = r.return; s !== null; ) {
        var u = s.tag;
        if ((u === 3 || u === 4) && (u = s.stateNode.containerInfo, u === i || u.nodeType === 8 && u.parentNode === i)) return;
        s = s.return;
      }
      for (; o !== null; ) {
        if (s = En(o), s === null) return;
        if (u = s.tag, u === 5 || u === 6) {
          r = l = s;
          continue e;
        }
        o = o.parentNode;
      }
    }
    r = r.return;
  }
  zf(function() {
    var a = l, f = Cu(n), d = [];
    e: {
      var p = ad.get(e);
      if (p !== void 0) {
        var g = Lu, w = e;
        switch (e) {
          case "keypress":
            if (ml(n) === 0) break e;
          case "keydown":
          case "keyup":
            g = Tm;
            break;
          case "focusin":
            w = "focus", g = Ms;
            break;
          case "focusout":
            w = "blur", g = Ms;
            break;
          case "beforeblur":
          case "afterblur":
            g = Ms;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            g = Aa;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = ym;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = Om;
            break;
          case ld:
          case sd:
          case od:
            g = wm;
            break;
          case ud:
            g = Mm;
            break;
          case "scroll":
            g = pm;
            break;
          case "wheel":
            g = Im;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = km;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = $a;
        }
        var S = (t & 4) !== 0, x = !S && e === "scroll", h = S ? p !== null ? p + "Capture" : null : p;
        S = [];
        for (var c = a, m; c !== null; ) {
          m = c;
          var k = m.stateNode;
          if (m.tag === 5 && k !== null && (m = k, h !== null && (k = hi(c, h), k != null && S.push(Si(c, k, m)))), x) break;
          c = c.return;
        }
        0 < S.length && (p = new g(p, w, null, n, f), d.push({ event: p, listeners: S }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (p = e === "mouseover" || e === "pointerover", g = e === "mouseout" || e === "pointerout", p && n !== mo && (w = n.relatedTarget || n.fromElement) && (En(w) || w[Ft])) break e;
        if ((g || p) && (p = f.window === f ? f : (p = f.ownerDocument) ? p.defaultView || p.parentWindow : window, g ? (w = n.relatedTarget || n.toElement, g = a, w = w ? En(w) : null, w !== null && (x = Wn(w), w !== x || w.tag !== 5 && w.tag !== 6) && (w = null)) : (g = null, w = a), g !== w)) {
          if (S = Aa, k = "onMouseLeave", h = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (S = $a, k = "onPointerLeave", h = "onPointerEnter", c = "pointer"), x = g == null ? p : Zn(g), m = w == null ? p : Zn(w), p = new S(k, c + "leave", g, n, f), p.target = x, p.relatedTarget = m, k = null, En(f) === a && (S = new S(h, c + "enter", w, n, f), S.target = m, S.relatedTarget = x, k = S), x = k, g && w) t: {
            for (S = g, h = w, c = 0, m = S; m; m = Kn(m)) c++;
            for (m = 0, k = h; k; k = Kn(k)) m++;
            for (; 0 < c - m; ) S = Kn(S), c--;
            for (; 0 < m - c; ) h = Kn(h), m--;
            for (; c--; ) {
              if (S === h || h !== null && S === h.alternate) break t;
              S = Kn(S), h = Kn(h);
            }
            S = null;
          }
          else S = null;
          g !== null && Ja(d, p, g, S, !1), w !== null && x !== null && Ja(d, x, w, S, !0);
        }
      }
      e: {
        if (p = a ? Zn(a) : window, g = p.nodeName && p.nodeName.toLowerCase(), g === "select" || g === "input" && p.type === "file") var E = Bm;
        else if (Ha(p)) if (ed) E = Km;
        else {
          E = Wm;
          var R = Hm;
        }
        else (g = p.nodeName) && g.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (E = Vm);
        if (E && (E = E(e, a))) {
          bf(d, E, n, f);
          break e;
        }
        R && R(e, p, a), e === "focusout" && (R = p._wrapperState) && R.controlled && p.type === "number" && ao(p, "number", p.value);
      }
      switch (R = a ? Zn(a) : window, e) {
        case "focusin":
          (Ha(R) || R.contentEditable === "true") && (Xn = R, Eo = a, si = null);
          break;
        case "focusout":
          si = Eo = Xn = null;
          break;
        case "mousedown":
          Co = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Co = !1, Ga(d, n, f);
          break;
        case "selectionchange":
          if (Ym) break;
        case "keydown":
        case "keyup":
          Ga(d, n, f);
      }
      var P;
      if (Ou) e: {
        switch (e) {
          case "compositionstart":
            var T = "onCompositionStart";
            break e;
          case "compositionend":
            T = "onCompositionEnd";
            break e;
          case "compositionupdate":
            T = "onCompositionUpdate";
            break e;
        }
        T = void 0;
      }
      else Yn ? Jf(e, n) && (T = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (T = "onCompositionStart");
      T && (Xf && n.locale !== "ko" && (Yn || T !== "onCompositionStart" ? T === "onCompositionEnd" && Yn && (P = Yf()) : (Zt = f, Tu = "value" in Zt ? Zt.value : Zt.textContent, Yn = !0)), R = zl(a, T), 0 < R.length && (T = new Ua(T, e, null, n, f), d.push({ event: T, listeners: R }), P ? T.data = P : (P = Zf(n), P !== null && (T.data = P)))), (P = jm ? Am(e, n) : Um(e, n)) && (a = zl(a, "onBeforeInput"), 0 < a.length && (f = new Ua("onBeforeInput", "beforeinput", null, n, f), d.push({ event: f, listeners: a }), f.data = P));
    }
    cd(d, t);
  });
}
function Si(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function zl(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e, l = i.stateNode;
    i.tag === 5 && l !== null && (i = l, l = hi(e, n), l != null && r.unshift(Si(e, l, i)), l = hi(e, t), l != null && r.push(Si(e, l, i))), e = e.return;
  }
  return r;
}
function Kn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Ja(e, t, n, r, i) {
  for (var l = t._reactName, s = []; n !== null && n !== r; ) {
    var o = n, u = o.alternate, a = o.stateNode;
    if (u !== null && u === r) break;
    o.tag === 5 && a !== null && (o = a, i ? (u = hi(n, l), u != null && s.unshift(Si(n, u, o))) : i || (u = hi(n, l), u != null && s.push(Si(n, u, o)))), n = n.return;
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var bm = /\r\n?/g, ey = /\u0000|\uFFFD/g;
function Za(e) {
  return (typeof e == "string" ? e : "" + e).replace(bm, `
`).replace(ey, "");
}
function nl(e, t, n) {
  if (t = Za(t), Za(e) !== t && n) throw Error(C(425));
}
function Il() {
}
var xo = null, Po = null;
function Ro(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var _o = typeof setTimeout == "function" ? setTimeout : void 0, ty = typeof clearTimeout == "function" ? clearTimeout : void 0, ba = typeof Promise == "function" ? Promise : void 0, ny = typeof queueMicrotask == "function" ? queueMicrotask : typeof ba < "u" ? function(e) {
  return ba.resolve(null).then(e).catch(ry);
} : _o;
function ry(e) {
  setTimeout(function() {
    throw e;
  });
}
function Qs(e, t) {
  var n = t, r = 0;
  do {
    var i = n.nextSibling;
    if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
      if (r === 0) {
        e.removeChild(i), yi(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = i;
  } while (n);
  yi(t);
}
function rn(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function ec(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Ir = Math.random().toString(36).slice(2), yt = "__reactFiber$" + Ir, ki = "__reactProps$" + Ir, Ft = "__reactContainer$" + Ir, To = "__reactEvents$" + Ir, iy = "__reactListeners$" + Ir, ly = "__reactHandles$" + Ir;
function En(e) {
  var t = e[yt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Ft] || n[yt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ec(e); e !== null; ) {
        if (n = e[yt]) return n;
        e = ec(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function ji(e) {
  return e = e[yt] || e[Ft], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Zn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(C(33));
}
function ls(e) {
  return e[ki] || null;
}
var Lo = [], bn = -1;
function dn(e) {
  return { current: e };
}
function K(e) {
  0 > bn || (e.current = Lo[bn], Lo[bn] = null, bn--);
}
function W(e, t) {
  bn++, Lo[bn] = e.current, e.current = t;
}
var cn = {}, Ee = dn(cn), Me = dn(!1), jn = cn;
function Pr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return cn;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var i = {}, l;
  for (l in n) i[l] = t[l];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
}
function ze(e) {
  return e = e.childContextTypes, e != null;
}
function Dl() {
  K(Me), K(Ee);
}
function tc(e, t, n) {
  if (Ee.current !== cn) throw Error(C(168));
  W(Ee, t), W(Me, n);
}
function dd(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(C(108, Hp(e) || "Unknown", i));
  return Z({}, n, r);
}
function jl(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || cn, jn = Ee.current, W(Ee, e), W(Me, Me.current), !0;
}
function nc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(C(169));
  n ? (e = dd(e, t, jn), r.__reactInternalMemoizedMergedChildContext = e, K(Me), K(Ee), W(Ee, e)) : K(Me), W(Me, n);
}
var Ct = null, ss = !1, Bs = !1;
function hd(e) {
  Ct === null ? Ct = [e] : Ct.push(e);
}
function sy(e) {
  ss = !0, hd(e);
}
function hn() {
  if (!Bs && Ct !== null) {
    Bs = !0;
    var e = 0, t = H;
    try {
      var n = Ct;
      for (H = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Ct = null, ss = !1;
    } catch (i) {
      throw Ct !== null && (Ct = Ct.slice(e + 1)), Af(xu, hn), i;
    } finally {
      H = t, Bs = !1;
    }
  }
  return null;
}
var er = [], tr = 0, Al = null, Ul = 0, He = [], We = 0, An = null, Tt = 1, Lt = "";
function wn(e, t) {
  er[tr++] = Ul, er[tr++] = Al, Al = e, Ul = t;
}
function pd(e, t, n) {
  He[We++] = Tt, He[We++] = Lt, He[We++] = An, An = e;
  var r = Tt;
  e = Lt;
  var i = 32 - rt(r) - 1;
  r &= ~(1 << i), n += 1;
  var l = 32 - rt(t) + i;
  if (30 < l) {
    var s = i - i % 5;
    l = (r & (1 << s) - 1).toString(32), r >>= s, i -= s, Tt = 1 << 32 - rt(t) + i | n << i | r, Lt = l + e;
  } else Tt = 1 << l | n << i | r, Lt = e;
}
function Mu(e) {
  e.return !== null && (wn(e, 1), pd(e, 1, 0));
}
function zu(e) {
  for (; e === Al; ) Al = er[--tr], er[tr] = null, Ul = er[--tr], er[tr] = null;
  for (; e === An; ) An = He[--We], He[We] = null, Lt = He[--We], He[We] = null, Tt = He[--We], He[We] = null;
}
var Ae = null, je = null, G = !1, nt = null;
function md(e, t) {
  var n = Ve(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function rc(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Ae = e, je = rn(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Ae = e, je = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = An !== null ? { id: Tt, overflow: Lt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ve(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ae = e, je = null, !0) : !1;
    default:
      return !1;
  }
}
function No(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Oo(e) {
  if (G) {
    var t = je;
    if (t) {
      var n = t;
      if (!rc(e, t)) {
        if (No(e)) throw Error(C(418));
        t = rn(n.nextSibling);
        var r = Ae;
        t && rc(e, t) ? md(r, n) : (e.flags = e.flags & -4097 | 2, G = !1, Ae = e);
      }
    } else {
      if (No(e)) throw Error(C(418));
      e.flags = e.flags & -4097 | 2, G = !1, Ae = e;
    }
  }
}
function ic(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Ae = e;
}
function rl(e) {
  if (e !== Ae) return !1;
  if (!G) return ic(e), G = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ro(e.type, e.memoizedProps)), t && (t = je)) {
    if (No(e)) throw yd(), Error(C(418));
    for (; t; ) md(e, t), t = rn(t.nextSibling);
  }
  if (ic(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(C(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              je = rn(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      je = null;
    }
  } else je = Ae ? rn(e.stateNode.nextSibling) : null;
  return !0;
}
function yd() {
  for (var e = je; e; ) e = rn(e.nextSibling);
}
function Rr() {
  je = Ae = null, G = !1;
}
function Iu(e) {
  nt === null ? nt = [e] : nt.push(e);
}
var oy = Dt.ReactCurrentBatchConfig;
function Vr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(C(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(C(147, e));
      var i = r, l = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === l ? t.ref : (t = function(s) {
        var o = i.refs;
        s === null ? delete o[l] : o[l] = s;
      }, t._stringRef = l, t);
    }
    if (typeof e != "string") throw Error(C(284));
    if (!n._owner) throw Error(C(290, e));
  }
  return e;
}
function il(e, t) {
  throw e = Object.prototype.toString.call(t), Error(C(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function lc(e) {
  var t = e._init;
  return t(e._payload);
}
function vd(e) {
  function t(h, c) {
    if (e) {
      var m = h.deletions;
      m === null ? (h.deletions = [c], h.flags |= 16) : m.push(c);
    }
  }
  function n(h, c) {
    if (!e) return null;
    for (; c !== null; ) t(h, c), c = c.sibling;
    return null;
  }
  function r(h, c) {
    for (h = /* @__PURE__ */ new Map(); c !== null; ) c.key !== null ? h.set(c.key, c) : h.set(c.index, c), c = c.sibling;
    return h;
  }
  function i(h, c) {
    return h = un(h, c), h.index = 0, h.sibling = null, h;
  }
  function l(h, c, m) {
    return h.index = m, e ? (m = h.alternate, m !== null ? (m = m.index, m < c ? (h.flags |= 2, c) : m) : (h.flags |= 2, c)) : (h.flags |= 1048576, c);
  }
  function s(h) {
    return e && h.alternate === null && (h.flags |= 2), h;
  }
  function o(h, c, m, k) {
    return c === null || c.tag !== 6 ? (c = Ys(m, h.mode, k), c.return = h, c) : (c = i(c, m), c.return = h, c);
  }
  function u(h, c, m, k) {
    var E = m.type;
    return E === Gn ? f(h, c, m.props.children, k, m.key) : c !== null && (c.elementType === E || typeof E == "object" && E !== null && E.$$typeof === $t && lc(E) === c.type) ? (k = i(c, m.props), k.ref = Vr(h, c, m), k.return = h, k) : (k = El(m.type, m.key, m.props, null, h.mode, k), k.ref = Vr(h, c, m), k.return = h, k);
  }
  function a(h, c, m, k) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== m.containerInfo || c.stateNode.implementation !== m.implementation ? (c = Xs(m, h.mode, k), c.return = h, c) : (c = i(c, m.children || []), c.return = h, c);
  }
  function f(h, c, m, k, E) {
    return c === null || c.tag !== 7 ? (c = Dn(m, h.mode, k, E), c.return = h, c) : (c = i(c, m), c.return = h, c);
  }
  function d(h, c, m) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = Ys("" + c, h.mode, m), c.return = h, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case qi:
          return m = El(c.type, c.key, c.props, null, h.mode, m), m.ref = Vr(h, null, c), m.return = h, m;
        case qn:
          return c = Xs(c, h.mode, m), c.return = h, c;
        case $t:
          var k = c._init;
          return d(h, k(c._payload), m);
      }
      if (Jr(c) || $r(c)) return c = Dn(c, h.mode, m, null), c.return = h, c;
      il(h, c);
    }
    return null;
  }
  function p(h, c, m, k) {
    var E = c !== null ? c.key : null;
    if (typeof m == "string" && m !== "" || typeof m == "number") return E !== null ? null : o(h, c, "" + m, k);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case qi:
          return m.key === E ? u(h, c, m, k) : null;
        case qn:
          return m.key === E ? a(h, c, m, k) : null;
        case $t:
          return E = m._init, p(
            h,
            c,
            E(m._payload),
            k
          );
      }
      if (Jr(m) || $r(m)) return E !== null ? null : f(h, c, m, k, null);
      il(h, m);
    }
    return null;
  }
  function g(h, c, m, k, E) {
    if (typeof k == "string" && k !== "" || typeof k == "number") return h = h.get(m) || null, o(c, h, "" + k, E);
    if (typeof k == "object" && k !== null) {
      switch (k.$$typeof) {
        case qi:
          return h = h.get(k.key === null ? m : k.key) || null, u(c, h, k, E);
        case qn:
          return h = h.get(k.key === null ? m : k.key) || null, a(c, h, k, E);
        case $t:
          var R = k._init;
          return g(h, c, m, R(k._payload), E);
      }
      if (Jr(k) || $r(k)) return h = h.get(m) || null, f(c, h, k, E, null);
      il(c, k);
    }
    return null;
  }
  function w(h, c, m, k) {
    for (var E = null, R = null, P = c, T = c = 0, M = null; P !== null && T < m.length; T++) {
      P.index > T ? (M = P, P = null) : M = P.sibling;
      var F = p(h, P, m[T], k);
      if (F === null) {
        P === null && (P = M);
        break;
      }
      e && P && F.alternate === null && t(h, P), c = l(F, c, T), R === null ? E = F : R.sibling = F, R = F, P = M;
    }
    if (T === m.length) return n(h, P), G && wn(h, T), E;
    if (P === null) {
      for (; T < m.length; T++) P = d(h, m[T], k), P !== null && (c = l(P, c, T), R === null ? E = P : R.sibling = P, R = P);
      return G && wn(h, T), E;
    }
    for (P = r(h, P); T < m.length; T++) M = g(P, h, T, m[T], k), M !== null && (e && M.alternate !== null && P.delete(M.key === null ? T : M.key), c = l(M, c, T), R === null ? E = M : R.sibling = M, R = M);
    return e && P.forEach(function(ye) {
      return t(h, ye);
    }), G && wn(h, T), E;
  }
  function S(h, c, m, k) {
    var E = $r(m);
    if (typeof E != "function") throw Error(C(150));
    if (m = E.call(m), m == null) throw Error(C(151));
    for (var R = E = null, P = c, T = c = 0, M = null, F = m.next(); P !== null && !F.done; T++, F = m.next()) {
      P.index > T ? (M = P, P = null) : M = P.sibling;
      var ye = p(h, P, F.value, k);
      if (ye === null) {
        P === null && (P = M);
        break;
      }
      e && P && ye.alternate === null && t(h, P), c = l(ye, c, T), R === null ? E = ye : R.sibling = ye, R = ye, P = M;
    }
    if (F.done) return n(
      h,
      P
    ), G && wn(h, T), E;
    if (P === null) {
      for (; !F.done; T++, F = m.next()) F = d(h, F.value, k), F !== null && (c = l(F, c, T), R === null ? E = F : R.sibling = F, R = F);
      return G && wn(h, T), E;
    }
    for (P = r(h, P); !F.done; T++, F = m.next()) F = g(P, h, T, F.value, k), F !== null && (e && F.alternate !== null && P.delete(F.key === null ? T : F.key), c = l(F, c, T), R === null ? E = F : R.sibling = F, R = F);
    return e && P.forEach(function(pn) {
      return t(h, pn);
    }), G && wn(h, T), E;
  }
  function x(h, c, m, k) {
    if (typeof m == "object" && m !== null && m.type === Gn && m.key === null && (m = m.props.children), typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case qi:
          e: {
            for (var E = m.key, R = c; R !== null; ) {
              if (R.key === E) {
                if (E = m.type, E === Gn) {
                  if (R.tag === 7) {
                    n(h, R.sibling), c = i(R, m.props.children), c.return = h, h = c;
                    break e;
                  }
                } else if (R.elementType === E || typeof E == "object" && E !== null && E.$$typeof === $t && lc(E) === R.type) {
                  n(h, R.sibling), c = i(R, m.props), c.ref = Vr(h, R, m), c.return = h, h = c;
                  break e;
                }
                n(h, R);
                break;
              } else t(h, R);
              R = R.sibling;
            }
            m.type === Gn ? (c = Dn(m.props.children, h.mode, k, m.key), c.return = h, h = c) : (k = El(m.type, m.key, m.props, null, h.mode, k), k.ref = Vr(h, c, m), k.return = h, h = k);
          }
          return s(h);
        case qn:
          e: {
            for (R = m.key; c !== null; ) {
              if (c.key === R) if (c.tag === 4 && c.stateNode.containerInfo === m.containerInfo && c.stateNode.implementation === m.implementation) {
                n(h, c.sibling), c = i(c, m.children || []), c.return = h, h = c;
                break e;
              } else {
                n(h, c);
                break;
              }
              else t(h, c);
              c = c.sibling;
            }
            c = Xs(m, h.mode, k), c.return = h, h = c;
          }
          return s(h);
        case $t:
          return R = m._init, x(h, c, R(m._payload), k);
      }
      if (Jr(m)) return w(h, c, m, k);
      if ($r(m)) return S(h, c, m, k);
      il(h, m);
    }
    return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m, c !== null && c.tag === 6 ? (n(h, c.sibling), c = i(c, m), c.return = h, h = c) : (n(h, c), c = Ys(m, h.mode, k), c.return = h, h = c), s(h)) : n(h, c);
  }
  return x;
}
var _r = vd(!0), gd = vd(!1), $l = dn(null), Ql = null, nr = null, Du = null;
function ju() {
  Du = nr = Ql = null;
}
function Au(e) {
  var t = $l.current;
  K($l), e._currentValue = t;
}
function Fo(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function ar(e, t) {
  Ql = e, Du = nr = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Fe = !0), e.firstContext = null);
}
function qe(e) {
  var t = e._currentValue;
  if (Du !== e) if (e = { context: e, memoizedValue: t, next: null }, nr === null) {
    if (Ql === null) throw Error(C(308));
    nr = e, Ql.dependencies = { lanes: 0, firstContext: e };
  } else nr = nr.next = e;
  return t;
}
var Cn = null;
function Uu(e) {
  Cn === null ? Cn = [e] : Cn.push(e);
}
function wd(e, t, n, r) {
  var i = t.interleaved;
  return i === null ? (n.next = n, Uu(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Mt(e, r);
}
function Mt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Qt = !1;
function $u(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Sd(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Nt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function ln(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, Q & 2) {
    var i = r.pending;
    return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Mt(e, n);
  }
  return i = r.interleaved, i === null ? (t.next = t, Uu(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Mt(e, n);
}
function yl(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Pu(e, n);
  }
}
function sc(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var i = null, l = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var s = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        l === null ? i = l = s : l = l.next = s, n = n.next;
      } while (n !== null);
      l === null ? i = l = t : l = l.next = t;
    } else i = l = t;
    n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: l, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function Bl(e, t, n, r) {
  var i = e.updateQueue;
  Qt = !1;
  var l = i.firstBaseUpdate, s = i.lastBaseUpdate, o = i.shared.pending;
  if (o !== null) {
    i.shared.pending = null;
    var u = o, a = u.next;
    u.next = null, s === null ? l = a : s.next = a, s = u;
    var f = e.alternate;
    f !== null && (f = f.updateQueue, o = f.lastBaseUpdate, o !== s && (o === null ? f.firstBaseUpdate = a : o.next = a, f.lastBaseUpdate = u));
  }
  if (l !== null) {
    var d = i.baseState;
    s = 0, f = a = u = null, o = l;
    do {
      var p = o.lane, g = o.eventTime;
      if ((r & p) === p) {
        f !== null && (f = f.next = {
          eventTime: g,
          lane: 0,
          tag: o.tag,
          payload: o.payload,
          callback: o.callback,
          next: null
        });
        e: {
          var w = e, S = o;
          switch (p = t, g = n, S.tag) {
            case 1:
              if (w = S.payload, typeof w == "function") {
                d = w.call(g, d, p);
                break e;
              }
              d = w;
              break e;
            case 3:
              w.flags = w.flags & -65537 | 128;
            case 0:
              if (w = S.payload, p = typeof w == "function" ? w.call(g, d, p) : w, p == null) break e;
              d = Z({}, d, p);
              break e;
            case 2:
              Qt = !0;
          }
        }
        o.callback !== null && o.lane !== 0 && (e.flags |= 64, p = i.effects, p === null ? i.effects = [o] : p.push(o));
      } else g = { eventTime: g, lane: p, tag: o.tag, payload: o.payload, callback: o.callback, next: null }, f === null ? (a = f = g, u = d) : f = f.next = g, s |= p;
      if (o = o.next, o === null) {
        if (o = i.shared.pending, o === null) break;
        p = o, o = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
      }
    } while (!0);
    if (f === null && (u = d), i.baseState = u, i.firstBaseUpdate = a, i.lastBaseUpdate = f, t = i.shared.interleaved, t !== null) {
      i = t;
      do
        s |= i.lane, i = i.next;
      while (i !== t);
    } else l === null && (i.shared.lanes = 0);
    $n |= s, e.lanes = s, e.memoizedState = d;
  }
}
function oc(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], i = r.callback;
    if (i !== null) {
      if (r.callback = null, r = n, typeof i != "function") throw Error(C(191, i));
      i.call(r);
    }
  }
}
var Ai = {}, wt = dn(Ai), Ei = dn(Ai), Ci = dn(Ai);
function xn(e) {
  if (e === Ai) throw Error(C(174));
  return e;
}
function Qu(e, t) {
  switch (W(Ci, t), W(Ei, e), W(wt, Ai), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : fo(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = fo(t, e);
  }
  K(wt), W(wt, t);
}
function Tr() {
  K(wt), K(Ei), K(Ci);
}
function kd(e) {
  xn(Ci.current);
  var t = xn(wt.current), n = fo(t, e.type);
  t !== n && (W(Ei, e), W(wt, n));
}
function Bu(e) {
  Ei.current === e && (K(wt), K(Ei));
}
var X = dn(0);
function Hl(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var Hs = [];
function Hu() {
  for (var e = 0; e < Hs.length; e++) Hs[e]._workInProgressVersionPrimary = null;
  Hs.length = 0;
}
var vl = Dt.ReactCurrentDispatcher, Ws = Dt.ReactCurrentBatchConfig, Un = 0, J = null, le = null, ae = null, Wl = !1, oi = !1, xi = 0, uy = 0;
function ve() {
  throw Error(C(321));
}
function Wu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!st(e[n], t[n])) return !1;
  return !0;
}
function Vu(e, t, n, r, i, l) {
  if (Un = l, J = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, vl.current = e === null || e.memoizedState === null ? dy : hy, e = n(r, i), oi) {
    l = 0;
    do {
      if (oi = !1, xi = 0, 25 <= l) throw Error(C(301));
      l += 1, ae = le = null, t.updateQueue = null, vl.current = py, e = n(r, i);
    } while (oi);
  }
  if (vl.current = Vl, t = le !== null && le.next !== null, Un = 0, ae = le = J = null, Wl = !1, t) throw Error(C(300));
  return e;
}
function Ku() {
  var e = xi !== 0;
  return xi = 0, e;
}
function dt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return ae === null ? J.memoizedState = ae = e : ae = ae.next = e, ae;
}
function Ge() {
  if (le === null) {
    var e = J.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = le.next;
  var t = ae === null ? J.memoizedState : ae.next;
  if (t !== null) ae = t, le = e;
  else {
    if (e === null) throw Error(C(310));
    le = e, e = { memoizedState: le.memoizedState, baseState: le.baseState, baseQueue: le.baseQueue, queue: le.queue, next: null }, ae === null ? J.memoizedState = ae = e : ae = ae.next = e;
  }
  return ae;
}
function Pi(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Vs(e) {
  var t = Ge(), n = t.queue;
  if (n === null) throw Error(C(311));
  n.lastRenderedReducer = e;
  var r = le, i = r.baseQueue, l = n.pending;
  if (l !== null) {
    if (i !== null) {
      var s = i.next;
      i.next = l.next, l.next = s;
    }
    r.baseQueue = i = l, n.pending = null;
  }
  if (i !== null) {
    l = i.next, r = r.baseState;
    var o = s = null, u = null, a = l;
    do {
      var f = a.lane;
      if ((Un & f) === f) u !== null && (u = u.next = { lane: 0, action: a.action, hasEagerState: a.hasEagerState, eagerState: a.eagerState, next: null }), r = a.hasEagerState ? a.eagerState : e(r, a.action);
      else {
        var d = {
          lane: f,
          action: a.action,
          hasEagerState: a.hasEagerState,
          eagerState: a.eagerState,
          next: null
        };
        u === null ? (o = u = d, s = r) : u = u.next = d, J.lanes |= f, $n |= f;
      }
      a = a.next;
    } while (a !== null && a !== l);
    u === null ? s = r : u.next = o, st(r, t.memoizedState) || (Fe = !0), t.memoizedState = r, t.baseState = s, t.baseQueue = u, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    i = e;
    do
      l = i.lane, J.lanes |= l, $n |= l, i = i.next;
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Ks(e) {
  var t = Ge(), n = t.queue;
  if (n === null) throw Error(C(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, i = n.pending, l = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var s = i = i.next;
    do
      l = e(l, s.action), s = s.next;
    while (s !== i);
    st(l, t.memoizedState) || (Fe = !0), t.memoizedState = l, t.baseQueue === null && (t.baseState = l), n.lastRenderedState = l;
  }
  return [l, r];
}
function Ed() {
}
function Cd(e, t) {
  var n = J, r = Ge(), i = t(), l = !st(r.memoizedState, i);
  if (l && (r.memoizedState = i, Fe = !0), r = r.queue, qu(Rd.bind(null, n, r, e), [e]), r.getSnapshot !== t || l || ae !== null && ae.memoizedState.tag & 1) {
    if (n.flags |= 2048, Ri(9, Pd.bind(null, n, r, i, t), void 0, null), ce === null) throw Error(C(349));
    Un & 30 || xd(n, t, i);
  }
  return i;
}
function xd(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = J.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, J.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Pd(e, t, n, r) {
  t.value = n, t.getSnapshot = r, _d(t) && Td(e);
}
function Rd(e, t, n) {
  return n(function() {
    _d(t) && Td(e);
  });
}
function _d(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !st(e, n);
  } catch {
    return !0;
  }
}
function Td(e) {
  var t = Mt(e, 1);
  t !== null && it(t, e, 1, -1);
}
function uc(e) {
  var t = dt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Pi, lastRenderedState: e }, t.queue = e, e = e.dispatch = fy.bind(null, J, e), [t.memoizedState, e];
}
function Ri(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = J.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, J.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Ld() {
  return Ge().memoizedState;
}
function gl(e, t, n, r) {
  var i = dt();
  J.flags |= e, i.memoizedState = Ri(1 | t, n, void 0, r === void 0 ? null : r);
}
function os(e, t, n, r) {
  var i = Ge();
  r = r === void 0 ? null : r;
  var l = void 0;
  if (le !== null) {
    var s = le.memoizedState;
    if (l = s.destroy, r !== null && Wu(r, s.deps)) {
      i.memoizedState = Ri(t, n, l, r);
      return;
    }
  }
  J.flags |= e, i.memoizedState = Ri(1 | t, n, l, r);
}
function ac(e, t) {
  return gl(8390656, 8, e, t);
}
function qu(e, t) {
  return os(2048, 8, e, t);
}
function Nd(e, t) {
  return os(4, 2, e, t);
}
function Od(e, t) {
  return os(4, 4, e, t);
}
function Fd(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Md(e, t, n) {
  return n = n != null ? n.concat([e]) : null, os(4, 4, Fd.bind(null, t, e), n);
}
function Gu() {
}
function zd(e, t) {
  var n = Ge();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Wu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Id(e, t) {
  var n = Ge();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Wu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Dd(e, t, n) {
  return Un & 21 ? (st(n, t) || (n = Qf(), J.lanes |= n, $n |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Fe = !0), e.memoizedState = n);
}
function ay(e, t) {
  var n = H;
  H = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Ws.transition;
  Ws.transition = {};
  try {
    e(!1), t();
  } finally {
    H = n, Ws.transition = r;
  }
}
function jd() {
  return Ge().memoizedState;
}
function cy(e, t, n) {
  var r = on(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Ad(e)) Ud(t, n);
  else if (n = wd(e, t, n, r), n !== null) {
    var i = _e();
    it(n, e, r, i), $d(n, t, r);
  }
}
function fy(e, t, n) {
  var r = on(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Ad(e)) Ud(t, i);
  else {
    var l = e.alternate;
    if (e.lanes === 0 && (l === null || l.lanes === 0) && (l = t.lastRenderedReducer, l !== null)) try {
      var s = t.lastRenderedState, o = l(s, n);
      if (i.hasEagerState = !0, i.eagerState = o, st(o, s)) {
        var u = t.interleaved;
        u === null ? (i.next = i, Uu(t)) : (i.next = u.next, u.next = i), t.interleaved = i;
        return;
      }
    } catch {
    } finally {
    }
    n = wd(e, t, i, r), n !== null && (i = _e(), it(n, e, r, i), $d(n, t, r));
  }
}
function Ad(e) {
  var t = e.alternate;
  return e === J || t !== null && t === J;
}
function Ud(e, t) {
  oi = Wl = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function $d(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Pu(e, n);
  }
}
var Vl = { readContext: qe, useCallback: ve, useContext: ve, useEffect: ve, useImperativeHandle: ve, useInsertionEffect: ve, useLayoutEffect: ve, useMemo: ve, useReducer: ve, useRef: ve, useState: ve, useDebugValue: ve, useDeferredValue: ve, useTransition: ve, useMutableSource: ve, useSyncExternalStore: ve, useId: ve, unstable_isNewReconciler: !1 }, dy = { readContext: qe, useCallback: function(e, t) {
  return dt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: qe, useEffect: ac, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, gl(
    4194308,
    4,
    Fd.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return gl(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return gl(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = dt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = dt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = cy.bind(null, J, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = dt();
  return e = { current: e }, t.memoizedState = e;
}, useState: uc, useDebugValue: Gu, useDeferredValue: function(e) {
  return dt().memoizedState = e;
}, useTransition: function() {
  var e = uc(!1), t = e[0];
  return e = ay.bind(null, e[1]), dt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = J, i = dt();
  if (G) {
    if (n === void 0) throw Error(C(407));
    n = n();
  } else {
    if (n = t(), ce === null) throw Error(C(349));
    Un & 30 || xd(r, t, n);
  }
  i.memoizedState = n;
  var l = { value: n, getSnapshot: t };
  return i.queue = l, ac(Rd.bind(
    null,
    r,
    l,
    e
  ), [e]), r.flags |= 2048, Ri(9, Pd.bind(null, r, l, n, t), void 0, null), n;
}, useId: function() {
  var e = dt(), t = ce.identifierPrefix;
  if (G) {
    var n = Lt, r = Tt;
    n = (r & ~(1 << 32 - rt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = xi++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = uy++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, hy = {
  readContext: qe,
  useCallback: zd,
  useContext: qe,
  useEffect: qu,
  useImperativeHandle: Md,
  useInsertionEffect: Nd,
  useLayoutEffect: Od,
  useMemo: Id,
  useReducer: Vs,
  useRef: Ld,
  useState: function() {
    return Vs(Pi);
  },
  useDebugValue: Gu,
  useDeferredValue: function(e) {
    var t = Ge();
    return Dd(t, le.memoizedState, e);
  },
  useTransition: function() {
    var e = Vs(Pi)[0], t = Ge().memoizedState;
    return [e, t];
  },
  useMutableSource: Ed,
  useSyncExternalStore: Cd,
  useId: jd,
  unstable_isNewReconciler: !1
}, py = { readContext: qe, useCallback: zd, useContext: qe, useEffect: qu, useImperativeHandle: Md, useInsertionEffect: Nd, useLayoutEffect: Od, useMemo: Id, useReducer: Ks, useRef: Ld, useState: function() {
  return Ks(Pi);
}, useDebugValue: Gu, useDeferredValue: function(e) {
  var t = Ge();
  return le === null ? t.memoizedState = e : Dd(t, le.memoizedState, e);
}, useTransition: function() {
  var e = Ks(Pi)[0], t = Ge().memoizedState;
  return [e, t];
}, useMutableSource: Ed, useSyncExternalStore: Cd, useId: jd, unstable_isNewReconciler: !1 };
function Ze(e, t) {
  if (e && e.defaultProps) {
    t = Z({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Mo(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : Z({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var us = { isMounted: function(e) {
  return (e = e._reactInternals) ? Wn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = _e(), i = on(e), l = Nt(r, i);
  l.payload = t, n != null && (l.callback = n), t = ln(e, l, i), t !== null && (it(t, e, i, r), yl(t, e, i));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = _e(), i = on(e), l = Nt(r, i);
  l.tag = 1, l.payload = t, n != null && (l.callback = n), t = ln(e, l, i), t !== null && (it(t, e, i, r), yl(t, e, i));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = _e(), r = on(e), i = Nt(n, r);
  i.tag = 2, t != null && (i.callback = t), t = ln(e, i, r), t !== null && (it(t, e, r, n), yl(t, e, r));
} };
function cc(e, t, n, r, i, l, s) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, l, s) : t.prototype && t.prototype.isPureReactComponent ? !gi(n, r) || !gi(i, l) : !0;
}
function Qd(e, t, n) {
  var r = !1, i = cn, l = t.contextType;
  return typeof l == "object" && l !== null ? l = qe(l) : (i = ze(t) ? jn : Ee.current, r = t.contextTypes, l = (r = r != null) ? Pr(e, i) : cn), t = new t(n, l), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = us, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = l), t;
}
function fc(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && us.enqueueReplaceState(t, t.state, null);
}
function zo(e, t, n, r) {
  var i = e.stateNode;
  i.props = n, i.state = e.memoizedState, i.refs = {}, $u(e);
  var l = t.contextType;
  typeof l == "object" && l !== null ? i.context = qe(l) : (l = ze(t) ? jn : Ee.current, i.context = Pr(e, l)), i.state = e.memoizedState, l = t.getDerivedStateFromProps, typeof l == "function" && (Mo(e, t, l, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && us.enqueueReplaceState(i, i.state, null), Bl(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
}
function Lr(e, t) {
  try {
    var n = "", r = t;
    do
      n += Bp(r), r = r.return;
    while (r);
    var i = n;
  } catch (l) {
    i = `
Error generating stack: ` + l.message + `
` + l.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function qs(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Io(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var my = typeof WeakMap == "function" ? WeakMap : Map;
function Bd(e, t, n) {
  n = Nt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    ql || (ql = !0, Vo = r), Io(e, t);
  }, n;
}
function Hd(e, t, n) {
  n = Nt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    n.payload = function() {
      return r(i);
    }, n.callback = function() {
      Io(e, t);
    };
  }
  var l = e.stateNode;
  return l !== null && typeof l.componentDidCatch == "function" && (n.callback = function() {
    Io(e, t), typeof r != "function" && (sn === null ? sn = /* @__PURE__ */ new Set([this]) : sn.add(this));
    var s = t.stack;
    this.componentDidCatch(t.value, { componentStack: s !== null ? s : "" });
  }), n;
}
function dc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new my();
    var i = /* @__PURE__ */ new Set();
    r.set(t, i);
  } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
  i.has(n) || (i.add(n), e = Ly.bind(null, e, t, n), t.then(e, e));
}
function hc(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function pc(e, t, n, r, i) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Nt(-1, 1), t.tag = 2, ln(n, t, 1))), n.lanes |= 1), e);
}
var yy = Dt.ReactCurrentOwner, Fe = !1;
function Pe(e, t, n, r) {
  t.child = e === null ? gd(t, null, n, r) : _r(t, e.child, n, r);
}
function mc(e, t, n, r, i) {
  n = n.render;
  var l = t.ref;
  return ar(t, i), r = Vu(e, t, n, r, l, i), n = Ku(), e !== null && !Fe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, zt(e, t, i)) : (G && n && Mu(t), t.flags |= 1, Pe(e, t, r, i), t.child);
}
function yc(e, t, n, r, i) {
  if (e === null) {
    var l = n.type;
    return typeof l == "function" && !na(l) && l.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = l, Wd(e, t, l, r, i)) : (e = El(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (l = e.child, !(e.lanes & i)) {
    var s = l.memoizedProps;
    if (n = n.compare, n = n !== null ? n : gi, n(s, r) && e.ref === t.ref) return zt(e, t, i);
  }
  return t.flags |= 1, e = un(l, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Wd(e, t, n, r, i) {
  if (e !== null) {
    var l = e.memoizedProps;
    if (gi(l, r) && e.ref === t.ref) if (Fe = !1, t.pendingProps = r = l, (e.lanes & i) !== 0) e.flags & 131072 && (Fe = !0);
    else return t.lanes = e.lanes, zt(e, t, i);
  }
  return Do(e, t, n, r, i);
}
function Vd(e, t, n) {
  var r = t.pendingProps, i = r.children, l = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, W(ir, De), De |= n;
  else {
    if (!(n & 1073741824)) return e = l !== null ? l.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, W(ir, De), De |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = l !== null ? l.baseLanes : n, W(ir, De), De |= r;
  }
  else l !== null ? (r = l.baseLanes | n, t.memoizedState = null) : r = n, W(ir, De), De |= r;
  return Pe(e, t, i, n), t.child;
}
function Kd(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Do(e, t, n, r, i) {
  var l = ze(n) ? jn : Ee.current;
  return l = Pr(t, l), ar(t, i), n = Vu(e, t, n, r, l, i), r = Ku(), e !== null && !Fe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, zt(e, t, i)) : (G && r && Mu(t), t.flags |= 1, Pe(e, t, n, i), t.child);
}
function vc(e, t, n, r, i) {
  if (ze(n)) {
    var l = !0;
    jl(t);
  } else l = !1;
  if (ar(t, i), t.stateNode === null) wl(e, t), Qd(t, n, r), zo(t, n, r, i), r = !0;
  else if (e === null) {
    var s = t.stateNode, o = t.memoizedProps;
    s.props = o;
    var u = s.context, a = n.contextType;
    typeof a == "object" && a !== null ? a = qe(a) : (a = ze(n) ? jn : Ee.current, a = Pr(t, a));
    var f = n.getDerivedStateFromProps, d = typeof f == "function" || typeof s.getSnapshotBeforeUpdate == "function";
    d || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (o !== r || u !== a) && fc(t, s, r, a), Qt = !1;
    var p = t.memoizedState;
    s.state = p, Bl(t, r, s, i), u = t.memoizedState, o !== r || p !== u || Me.current || Qt ? (typeof f == "function" && (Mo(t, n, f, r), u = t.memoizedState), (o = Qt || cc(t, n, o, r, p, u, a)) ? (d || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), s.props = r, s.state = u, s.context = a, r = o) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    s = t.stateNode, Sd(e, t), o = t.memoizedProps, a = t.type === t.elementType ? o : Ze(t.type, o), s.props = a, d = t.pendingProps, p = s.context, u = n.contextType, typeof u == "object" && u !== null ? u = qe(u) : (u = ze(n) ? jn : Ee.current, u = Pr(t, u));
    var g = n.getDerivedStateFromProps;
    (f = typeof g == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (o !== d || p !== u) && fc(t, s, r, u), Qt = !1, p = t.memoizedState, s.state = p, Bl(t, r, s, i);
    var w = t.memoizedState;
    o !== d || p !== w || Me.current || Qt ? (typeof g == "function" && (Mo(t, n, g, r), w = t.memoizedState), (a = Qt || cc(t, n, a, r, p, w, u) || !1) ? (f || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, w, u), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, w, u)), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = w), s.props = r, s.state = w, s.context = u, r = a) : (typeof s.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return jo(e, t, n, r, l, i);
}
function jo(e, t, n, r, i, l) {
  Kd(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return i && nc(t, n, !1), zt(e, t, l);
  r = t.stateNode, yy.current = t;
  var o = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && s ? (t.child = _r(t, e.child, null, l), t.child = _r(t, null, o, l)) : Pe(e, t, o, l), t.memoizedState = r.state, i && nc(t, n, !0), t.child;
}
function qd(e) {
  var t = e.stateNode;
  t.pendingContext ? tc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && tc(e, t.context, !1), Qu(e, t.containerInfo);
}
function gc(e, t, n, r, i) {
  return Rr(), Iu(i), t.flags |= 256, Pe(e, t, n, r), t.child;
}
var Ao = { dehydrated: null, treeContext: null, retryLane: 0 };
function Uo(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Gd(e, t, n) {
  var r = t.pendingProps, i = X.current, l = !1, s = (t.flags & 128) !== 0, o;
  if ((o = s) || (o = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), o ? (l = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), W(X, i & 1), e === null)
    return Oo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (s = r.children, e = r.fallback, l ? (r = t.mode, l = t.child, s = { mode: "hidden", children: s }, !(r & 1) && l !== null ? (l.childLanes = 0, l.pendingProps = s) : l = fs(s, r, 0, null), e = Dn(e, r, n, null), l.return = t, e.return = t, l.sibling = e, t.child = l, t.child.memoizedState = Uo(n), t.memoizedState = Ao, e) : Yu(t, s));
  if (i = e.memoizedState, i !== null && (o = i.dehydrated, o !== null)) return vy(e, t, s, r, o, i, n);
  if (l) {
    l = r.fallback, s = t.mode, i = e.child, o = i.sibling;
    var u = { mode: "hidden", children: r.children };
    return !(s & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = un(i, u), r.subtreeFlags = i.subtreeFlags & 14680064), o !== null ? l = un(o, l) : (l = Dn(l, s, n, null), l.flags |= 2), l.return = t, r.return = t, r.sibling = l, t.child = r, r = l, l = t.child, s = e.child.memoizedState, s = s === null ? Uo(n) : { baseLanes: s.baseLanes | n, cachePool: null, transitions: s.transitions }, l.memoizedState = s, l.childLanes = e.childLanes & ~n, t.memoizedState = Ao, r;
  }
  return l = e.child, e = l.sibling, r = un(l, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Yu(e, t) {
  return t = fs({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function ll(e, t, n, r) {
  return r !== null && Iu(r), _r(t, e.child, null, n), e = Yu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function vy(e, t, n, r, i, l, s) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = qs(Error(C(422))), ll(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (l = r.fallback, i = t.mode, r = fs({ mode: "visible", children: r.children }, i, 0, null), l = Dn(l, i, s, null), l.flags |= 2, r.return = t, l.return = t, r.sibling = l, t.child = r, t.mode & 1 && _r(t, e.child, null, s), t.child.memoizedState = Uo(s), t.memoizedState = Ao, l);
  if (!(t.mode & 1)) return ll(e, t, s, null);
  if (i.data === "$!") {
    if (r = i.nextSibling && i.nextSibling.dataset, r) var o = r.dgst;
    return r = o, l = Error(C(419)), r = qs(l, r, void 0), ll(e, t, s, r);
  }
  if (o = (s & e.childLanes) !== 0, Fe || o) {
    if (r = ce, r !== null) {
      switch (s & -s) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      i = i & (r.suspendedLanes | s) ? 0 : i, i !== 0 && i !== l.retryLane && (l.retryLane = i, Mt(e, i), it(r, e, i, -1));
    }
    return ta(), r = qs(Error(C(421))), ll(e, t, s, r);
  }
  return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Ny.bind(null, e), i._reactRetry = t, null) : (e = l.treeContext, je = rn(i.nextSibling), Ae = t, G = !0, nt = null, e !== null && (He[We++] = Tt, He[We++] = Lt, He[We++] = An, Tt = e.id, Lt = e.overflow, An = t), t = Yu(t, r.children), t.flags |= 4096, t);
}
function wc(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Fo(e.return, t, n);
}
function Gs(e, t, n, r, i) {
  var l = e.memoizedState;
  l === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (l.isBackwards = t, l.rendering = null, l.renderingStartTime = 0, l.last = r, l.tail = n, l.tailMode = i);
}
function Yd(e, t, n) {
  var r = t.pendingProps, i = r.revealOrder, l = r.tail;
  if (Pe(e, t, r.children, n), r = X.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && wc(e, n, t);
      else if (e.tag === 19) wc(e, n, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (W(X, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (i) {
    case "forwards":
      for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && Hl(e) === null && (i = n), n = n.sibling;
      n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Gs(t, !1, i, n, l);
      break;
    case "backwards":
      for (n = null, i = t.child, t.child = null; i !== null; ) {
        if (e = i.alternate, e !== null && Hl(e) === null) {
          t.child = i;
          break;
        }
        e = i.sibling, i.sibling = n, n = i, i = e;
      }
      Gs(t, !0, n, null, l);
      break;
    case "together":
      Gs(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function wl(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function zt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), $n |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(C(153));
  if (t.child !== null) {
    for (e = t.child, n = un(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = un(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function gy(e, t, n) {
  switch (t.tag) {
    case 3:
      qd(t), Rr();
      break;
    case 5:
      kd(t);
      break;
    case 1:
      ze(t.type) && jl(t);
      break;
    case 4:
      Qu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, i = t.memoizedProps.value;
      W($l, r._currentValue), r._currentValue = i;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (W(X, X.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Gd(e, t, n) : (W(X, X.current & 1), e = zt(e, t, n), e !== null ? e.sibling : null);
      W(X, X.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Yd(e, t, n);
        t.flags |= 128;
      }
      if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), W(X, X.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Vd(e, t, n);
  }
  return zt(e, t, n);
}
var Xd, $o, Jd, Zd;
Xd = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
$o = function() {
};
Jd = function(e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    e = t.stateNode, xn(wt.current);
    var l = null;
    switch (n) {
      case "input":
        i = oo(e, i), r = oo(e, r), l = [];
        break;
      case "select":
        i = Z({}, i, { value: void 0 }), r = Z({}, r, { value: void 0 }), l = [];
        break;
      case "textarea":
        i = co(e, i), r = co(e, r), l = [];
        break;
      default:
        typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Il);
    }
    ho(n, r);
    var s;
    n = null;
    for (a in i) if (!r.hasOwnProperty(a) && i.hasOwnProperty(a) && i[a] != null) if (a === "style") {
      var o = i[a];
      for (s in o) o.hasOwnProperty(s) && (n || (n = {}), n[s] = "");
    } else a !== "dangerouslySetInnerHTML" && a !== "children" && a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (fi.hasOwnProperty(a) ? l || (l = []) : (l = l || []).push(a, null));
    for (a in r) {
      var u = r[a];
      if (o = i != null ? i[a] : void 0, r.hasOwnProperty(a) && u !== o && (u != null || o != null)) if (a === "style") if (o) {
        for (s in o) !o.hasOwnProperty(s) || u && u.hasOwnProperty(s) || (n || (n = {}), n[s] = "");
        for (s in u) u.hasOwnProperty(s) && o[s] !== u[s] && (n || (n = {}), n[s] = u[s]);
      } else n || (l || (l = []), l.push(
        a,
        n
      )), n = u;
      else a === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, o = o ? o.__html : void 0, u != null && o !== u && (l = l || []).push(a, u)) : a === "children" ? typeof u != "string" && typeof u != "number" || (l = l || []).push(a, "" + u) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && (fi.hasOwnProperty(a) ? (u != null && a === "onScroll" && V("scroll", e), l || o === u || (l = [])) : (l = l || []).push(a, u));
    }
    n && (l = l || []).push("style", n);
    var a = l;
    (t.updateQueue = a) && (t.flags |= 4);
  }
};
Zd = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Kr(e, t) {
  if (!G) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
      n === null ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
      r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function ge(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
  else for (i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function wy(e, t, n) {
  var r = t.pendingProps;
  switch (zu(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return ge(t), null;
    case 1:
      return ze(t.type) && Dl(), ge(t), null;
    case 3:
      return r = t.stateNode, Tr(), K(Me), K(Ee), Hu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (rl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, nt !== null && (Go(nt), nt = null))), $o(e, t), ge(t), null;
    case 5:
      Bu(t);
      var i = xn(Ci.current);
      if (n = t.type, e !== null && t.stateNode != null) Jd(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(C(166));
          return ge(t), null;
        }
        if (e = xn(wt.current), rl(t)) {
          r = t.stateNode, n = t.type;
          var l = t.memoizedProps;
          switch (r[yt] = t, r[ki] = l, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              V("cancel", r), V("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              V("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < br.length; i++) V(br[i], r);
              break;
            case "source":
              V("error", r);
              break;
            case "img":
            case "image":
            case "link":
              V(
                "error",
                r
              ), V("load", r);
              break;
            case "details":
              V("toggle", r);
              break;
            case "input":
              Ta(r, l), V("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!l.multiple }, V("invalid", r);
              break;
            case "textarea":
              Na(r, l), V("invalid", r);
          }
          ho(n, l), i = null;
          for (var s in l) if (l.hasOwnProperty(s)) {
            var o = l[s];
            s === "children" ? typeof o == "string" ? r.textContent !== o && (l.suppressHydrationWarning !== !0 && nl(r.textContent, o, e), i = ["children", o]) : typeof o == "number" && r.textContent !== "" + o && (l.suppressHydrationWarning !== !0 && nl(
              r.textContent,
              o,
              e
            ), i = ["children", "" + o]) : fi.hasOwnProperty(s) && o != null && s === "onScroll" && V("scroll", r);
          }
          switch (n) {
            case "input":
              Gi(r), La(r, l, !0);
              break;
            case "textarea":
              Gi(r), Oa(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof l.onClick == "function" && (r.onclick = Il);
          }
          r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          s = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Rf(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, { is: r.is }) : (e = s.createElement(n), n === "select" && (s = e, r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n), e[yt] = t, e[ki] = r, Xd(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (s = po(n, r), n) {
              case "dialog":
                V("cancel", e), V("close", e), i = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                V("load", e), i = r;
                break;
              case "video":
              case "audio":
                for (i = 0; i < br.length; i++) V(br[i], e);
                i = r;
                break;
              case "source":
                V("error", e), i = r;
                break;
              case "img":
              case "image":
              case "link":
                V(
                  "error",
                  e
                ), V("load", e), i = r;
                break;
              case "details":
                V("toggle", e), i = r;
                break;
              case "input":
                Ta(e, r), i = oo(e, r), V("invalid", e);
                break;
              case "option":
                i = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, i = Z({}, r, { value: void 0 }), V("invalid", e);
                break;
              case "textarea":
                Na(e, r), i = co(e, r), V("invalid", e);
                break;
              default:
                i = r;
            }
            ho(n, i), o = i;
            for (l in o) if (o.hasOwnProperty(l)) {
              var u = o[l];
              l === "style" ? Lf(e, u) : l === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && _f(e, u)) : l === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && di(e, u) : typeof u == "number" && di(e, "" + u) : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (fi.hasOwnProperty(l) ? u != null && l === "onScroll" && V("scroll", e) : u != null && wu(e, l, u, s));
            }
            switch (n) {
              case "input":
                Gi(e), La(e, r, !1);
                break;
              case "textarea":
                Gi(e), Oa(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + an(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, l = r.value, l != null ? lr(e, !!r.multiple, l, !1) : r.defaultValue != null && lr(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = Il);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return ge(t), null;
    case 6:
      if (e && t.stateNode != null) Zd(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(C(166));
        if (n = xn(Ci.current), xn(wt.current), rl(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[yt] = t, (l = r.nodeValue !== n) && (e = Ae, e !== null)) switch (e.tag) {
            case 3:
              nl(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && nl(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          l && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[yt] = t, t.stateNode = r;
      }
      return ge(t), null;
    case 13:
      if (K(X), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (G && je !== null && t.mode & 1 && !(t.flags & 128)) yd(), Rr(), t.flags |= 98560, l = !1;
        else if (l = rl(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!l) throw Error(C(318));
            if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(C(317));
            l[yt] = t;
          } else Rr(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ge(t), l = !1;
        } else nt !== null && (Go(nt), nt = null), l = !0;
        if (!l) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || X.current & 1 ? oe === 0 && (oe = 3) : ta())), t.updateQueue !== null && (t.flags |= 4), ge(t), null);
    case 4:
      return Tr(), $o(e, t), e === null && wi(t.stateNode.containerInfo), ge(t), null;
    case 10:
      return Au(t.type._context), ge(t), null;
    case 17:
      return ze(t.type) && Dl(), ge(t), null;
    case 19:
      if (K(X), l = t.memoizedState, l === null) return ge(t), null;
      if (r = (t.flags & 128) !== 0, s = l.rendering, s === null) if (r) Kr(l, !1);
      else {
        if (oe !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (s = Hl(e), s !== null) {
            for (t.flags |= 128, Kr(l, !1), r = s.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) l = n, e = r, l.flags &= 14680066, s = l.alternate, s === null ? (l.childLanes = 0, l.lanes = e, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = s.childLanes, l.lanes = s.lanes, l.child = s.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = s.memoizedProps, l.memoizedState = s.memoizedState, l.updateQueue = s.updateQueue, l.type = s.type, e = s.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return W(X, X.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        l.tail !== null && ne() > Nr && (t.flags |= 128, r = !0, Kr(l, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Hl(s), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Kr(l, !0), l.tail === null && l.tailMode === "hidden" && !s.alternate && !G) return ge(t), null;
        } else 2 * ne() - l.renderingStartTime > Nr && n !== 1073741824 && (t.flags |= 128, r = !0, Kr(l, !1), t.lanes = 4194304);
        l.isBackwards ? (s.sibling = t.child, t.child = s) : (n = l.last, n !== null ? n.sibling = s : t.child = s, l.last = s);
      }
      return l.tail !== null ? (t = l.tail, l.rendering = t, l.tail = t.sibling, l.renderingStartTime = ne(), t.sibling = null, n = X.current, W(X, r ? n & 1 | 2 : n & 1), t) : (ge(t), null);
    case 22:
    case 23:
      return ea(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? De & 1073741824 && (ge(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ge(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(C(156, t.tag));
}
function Sy(e, t) {
  switch (zu(t), t.tag) {
    case 1:
      return ze(t.type) && Dl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Tr(), K(Me), K(Ee), Hu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Bu(t), null;
    case 13:
      if (K(X), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(C(340));
        Rr();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return K(X), null;
    case 4:
      return Tr(), null;
    case 10:
      return Au(t.type._context), null;
    case 22:
    case 23:
      return ea(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var sl = !1, ke = !1, ky = typeof WeakSet == "function" ? WeakSet : Set, L = null;
function rr(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    b(e, t, r);
  }
  else n.current = null;
}
function Qo(e, t, n) {
  try {
    n();
  } catch (r) {
    b(e, t, r);
  }
}
var Sc = !1;
function Ey(e, t) {
  if (xo = Fl, e = rd(), Fu(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var i = r.anchorOffset, l = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, l.nodeType;
        } catch {
          n = null;
          break e;
        }
        var s = 0, o = -1, u = -1, a = 0, f = 0, d = e, p = null;
        t: for (; ; ) {
          for (var g; d !== n || i !== 0 && d.nodeType !== 3 || (o = s + i), d !== l || r !== 0 && d.nodeType !== 3 || (u = s + r), d.nodeType === 3 && (s += d.nodeValue.length), (g = d.firstChild) !== null; )
            p = d, d = g;
          for (; ; ) {
            if (d === e) break t;
            if (p === n && ++a === i && (o = s), p === l && ++f === r && (u = s), (g = d.nextSibling) !== null) break;
            d = p, p = d.parentNode;
          }
          d = g;
        }
        n = o === -1 || u === -1 ? null : { start: o, end: u };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Po = { focusedElem: e, selectionRange: n }, Fl = !1, L = t; L !== null; ) if (t = L, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, L = e;
  else for (; L !== null; ) {
    t = L;
    try {
      var w = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (w !== null) {
            var S = w.memoizedProps, x = w.memoizedState, h = t.stateNode, c = h.getSnapshotBeforeUpdate(t.elementType === t.type ? S : Ze(t.type, S), x);
            h.__reactInternalSnapshotBeforeUpdate = c;
          }
          break;
        case 3:
          var m = t.stateNode.containerInfo;
          m.nodeType === 1 ? m.textContent = "" : m.nodeType === 9 && m.documentElement && m.removeChild(m.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(C(163));
      }
    } catch (k) {
      b(t, t.return, k);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, L = e;
      break;
    }
    L = t.return;
  }
  return w = Sc, Sc = !1, w;
}
function ui(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var i = r = r.next;
    do {
      if ((i.tag & e) === e) {
        var l = i.destroy;
        i.destroy = void 0, l !== void 0 && Qo(t, n, l);
      }
      i = i.next;
    } while (i !== r);
  }
}
function as(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Bo(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function bd(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, bd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[yt], delete t[ki], delete t[To], delete t[iy], delete t[ly])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function eh(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function kc(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || eh(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ho(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Il));
  else if (r !== 4 && (e = e.child, e !== null)) for (Ho(e, t, n), e = e.sibling; e !== null; ) Ho(e, t, n), e = e.sibling;
}
function Wo(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Wo(e, t, n), e = e.sibling; e !== null; ) Wo(e, t, n), e = e.sibling;
}
var fe = null, tt = !1;
function At(e, t, n) {
  for (n = n.child; n !== null; ) th(e, t, n), n = n.sibling;
}
function th(e, t, n) {
  if (gt && typeof gt.onCommitFiberUnmount == "function") try {
    gt.onCommitFiberUnmount(ts, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      ke || rr(n, t);
    case 6:
      var r = fe, i = tt;
      fe = null, At(e, t, n), fe = r, tt = i, fe !== null && (tt ? (e = fe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : fe.removeChild(n.stateNode));
      break;
    case 18:
      fe !== null && (tt ? (e = fe, n = n.stateNode, e.nodeType === 8 ? Qs(e.parentNode, n) : e.nodeType === 1 && Qs(e, n), yi(e)) : Qs(fe, n.stateNode));
      break;
    case 4:
      r = fe, i = tt, fe = n.stateNode.containerInfo, tt = !0, At(e, t, n), fe = r, tt = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!ke && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        i = r = r.next;
        do {
          var l = i, s = l.destroy;
          l = l.tag, s !== void 0 && (l & 2 || l & 4) && Qo(n, t, s), i = i.next;
        } while (i !== r);
      }
      At(e, t, n);
      break;
    case 1:
      if (!ke && (rr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (o) {
        b(n, t, o);
      }
      At(e, t, n);
      break;
    case 21:
      At(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (ke = (r = ke) || n.memoizedState !== null, At(e, t, n), ke = r) : At(e, t, n);
      break;
    default:
      At(e, t, n);
  }
}
function Ec(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new ky()), t.forEach(function(r) {
      var i = Oy.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(i, i));
    });
  }
}
function Je(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var i = n[r];
    try {
      var l = e, s = t, o = s;
      e: for (; o !== null; ) {
        switch (o.tag) {
          case 5:
            fe = o.stateNode, tt = !1;
            break e;
          case 3:
            fe = o.stateNode.containerInfo, tt = !0;
            break e;
          case 4:
            fe = o.stateNode.containerInfo, tt = !0;
            break e;
        }
        o = o.return;
      }
      if (fe === null) throw Error(C(160));
      th(l, s, i), fe = null, tt = !1;
      var u = i.alternate;
      u !== null && (u.return = null), i.return = null;
    } catch (a) {
      b(i, t, a);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) nh(t, e), t = t.sibling;
}
function nh(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (Je(t, e), ft(e), r & 4) {
        try {
          ui(3, e, e.return), as(3, e);
        } catch (S) {
          b(e, e.return, S);
        }
        try {
          ui(5, e, e.return);
        } catch (S) {
          b(e, e.return, S);
        }
      }
      break;
    case 1:
      Je(t, e), ft(e), r & 512 && n !== null && rr(n, n.return);
      break;
    case 5:
      if (Je(t, e), ft(e), r & 512 && n !== null && rr(n, n.return), e.flags & 32) {
        var i = e.stateNode;
        try {
          di(i, "");
        } catch (S) {
          b(e, e.return, S);
        }
      }
      if (r & 4 && (i = e.stateNode, i != null)) {
        var l = e.memoizedProps, s = n !== null ? n.memoizedProps : l, o = e.type, u = e.updateQueue;
        if (e.updateQueue = null, u !== null) try {
          o === "input" && l.type === "radio" && l.name != null && xf(i, l), po(o, s);
          var a = po(o, l);
          for (s = 0; s < u.length; s += 2) {
            var f = u[s], d = u[s + 1];
            f === "style" ? Lf(i, d) : f === "dangerouslySetInnerHTML" ? _f(i, d) : f === "children" ? di(i, d) : wu(i, f, d, a);
          }
          switch (o) {
            case "input":
              uo(i, l);
              break;
            case "textarea":
              Pf(i, l);
              break;
            case "select":
              var p = i._wrapperState.wasMultiple;
              i._wrapperState.wasMultiple = !!l.multiple;
              var g = l.value;
              g != null ? lr(i, !!l.multiple, g, !1) : p !== !!l.multiple && (l.defaultValue != null ? lr(
                i,
                !!l.multiple,
                l.defaultValue,
                !0
              ) : lr(i, !!l.multiple, l.multiple ? [] : "", !1));
          }
          i[ki] = l;
        } catch (S) {
          b(e, e.return, S);
        }
      }
      break;
    case 6:
      if (Je(t, e), ft(e), r & 4) {
        if (e.stateNode === null) throw Error(C(162));
        i = e.stateNode, l = e.memoizedProps;
        try {
          i.nodeValue = l;
        } catch (S) {
          b(e, e.return, S);
        }
      }
      break;
    case 3:
      if (Je(t, e), ft(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        yi(t.containerInfo);
      } catch (S) {
        b(e, e.return, S);
      }
      break;
    case 4:
      Je(t, e), ft(e);
      break;
    case 13:
      Je(t, e), ft(e), i = e.child, i.flags & 8192 && (l = i.memoizedState !== null, i.stateNode.isHidden = l, !l || i.alternate !== null && i.alternate.memoizedState !== null || (Zu = ne())), r & 4 && Ec(e);
      break;
    case 22:
      if (f = n !== null && n.memoizedState !== null, e.mode & 1 ? (ke = (a = ke) || f, Je(t, e), ke = a) : Je(t, e), ft(e), r & 8192) {
        if (a = e.memoizedState !== null, (e.stateNode.isHidden = a) && !f && e.mode & 1) for (L = e, f = e.child; f !== null; ) {
          for (d = L = f; L !== null; ) {
            switch (p = L, g = p.child, p.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                ui(4, p, p.return);
                break;
              case 1:
                rr(p, p.return);
                var w = p.stateNode;
                if (typeof w.componentWillUnmount == "function") {
                  r = p, n = p.return;
                  try {
                    t = r, w.props = t.memoizedProps, w.state = t.memoizedState, w.componentWillUnmount();
                  } catch (S) {
                    b(r, n, S);
                  }
                }
                break;
              case 5:
                rr(p, p.return);
                break;
              case 22:
                if (p.memoizedState !== null) {
                  xc(d);
                  continue;
                }
            }
            g !== null ? (g.return = p, L = g) : xc(d);
          }
          f = f.sibling;
        }
        e: for (f = null, d = e; ; ) {
          if (d.tag === 5) {
            if (f === null) {
              f = d;
              try {
                i = d.stateNode, a ? (l = i.style, typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none") : (o = d.stateNode, u = d.memoizedProps.style, s = u != null && u.hasOwnProperty("display") ? u.display : null, o.style.display = Tf("display", s));
              } catch (S) {
                b(e, e.return, S);
              }
            }
          } else if (d.tag === 6) {
            if (f === null) try {
              d.stateNode.nodeValue = a ? "" : d.memoizedProps;
            } catch (S) {
              b(e, e.return, S);
            }
          } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
            d.child.return = d, d = d.child;
            continue;
          }
          if (d === e) break e;
          for (; d.sibling === null; ) {
            if (d.return === null || d.return === e) break e;
            f === d && (f = null), d = d.return;
          }
          f === d && (f = null), d.sibling.return = d.return, d = d.sibling;
        }
      }
      break;
    case 19:
      Je(t, e), ft(e), r & 4 && Ec(e);
      break;
    case 21:
      break;
    default:
      Je(
        t,
        e
      ), ft(e);
  }
}
function ft(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (eh(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(C(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (di(i, ""), r.flags &= -33);
          var l = kc(e);
          Wo(e, l, i);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo, o = kc(e);
          Ho(e, o, s);
          break;
        default:
          throw Error(C(161));
      }
    } catch (u) {
      b(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Cy(e, t, n) {
  L = e, rh(e);
}
function rh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; L !== null; ) {
    var i = L, l = i.child;
    if (i.tag === 22 && r) {
      var s = i.memoizedState !== null || sl;
      if (!s) {
        var o = i.alternate, u = o !== null && o.memoizedState !== null || ke;
        o = sl;
        var a = ke;
        if (sl = s, (ke = u) && !a) for (L = i; L !== null; ) s = L, u = s.child, s.tag === 22 && s.memoizedState !== null ? Pc(i) : u !== null ? (u.return = s, L = u) : Pc(i);
        for (; l !== null; ) L = l, rh(l), l = l.sibling;
        L = i, sl = o, ke = a;
      }
      Cc(e);
    } else i.subtreeFlags & 8772 && l !== null ? (l.return = i, L = l) : Cc(e);
  }
}
function Cc(e) {
  for (; L !== null; ) {
    var t = L;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            ke || as(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !ke) if (n === null) r.componentDidMount();
            else {
              var i = t.elementType === t.type ? n.memoizedProps : Ze(t.type, n.memoizedProps);
              r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var l = t.updateQueue;
            l !== null && oc(t, l, r);
            break;
          case 3:
            var s = t.updateQueue;
            if (s !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              oc(t, s, n);
            }
            break;
          case 5:
            var o = t.stateNode;
            if (n === null && t.flags & 4) {
              n = o;
              var u = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u.autoFocus && n.focus();
                  break;
                case "img":
                  u.src && (n.src = u.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (t.memoizedState === null) {
              var a = t.alternate;
              if (a !== null) {
                var f = a.memoizedState;
                if (f !== null) {
                  var d = f.dehydrated;
                  d !== null && yi(d);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(C(163));
        }
        ke || t.flags & 512 && Bo(t);
      } catch (p) {
        b(t, t.return, p);
      }
    }
    if (t === e) {
      L = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, L = n;
      break;
    }
    L = t.return;
  }
}
function xc(e) {
  for (; L !== null; ) {
    var t = L;
    if (t === e) {
      L = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, L = n;
      break;
    }
    L = t.return;
  }
}
function Pc(e) {
  for (; L !== null; ) {
    var t = L;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            as(4, t);
          } catch (u) {
            b(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              b(t, i, u);
            }
          }
          var l = t.return;
          try {
            Bo(t);
          } catch (u) {
            b(t, l, u);
          }
          break;
        case 5:
          var s = t.return;
          try {
            Bo(t);
          } catch (u) {
            b(t, s, u);
          }
      }
    } catch (u) {
      b(t, t.return, u);
    }
    if (t === e) {
      L = null;
      break;
    }
    var o = t.sibling;
    if (o !== null) {
      o.return = t.return, L = o;
      break;
    }
    L = t.return;
  }
}
var xy = Math.ceil, Kl = Dt.ReactCurrentDispatcher, Xu = Dt.ReactCurrentOwner, Ke = Dt.ReactCurrentBatchConfig, Q = 0, ce = null, re = null, de = 0, De = 0, ir = dn(0), oe = 0, _i = null, $n = 0, cs = 0, Ju = 0, ai = null, Oe = null, Zu = 0, Nr = 1 / 0, Et = null, ql = !1, Vo = null, sn = null, ol = !1, bt = null, Gl = 0, ci = 0, Ko = null, Sl = -1, kl = 0;
function _e() {
  return Q & 6 ? ne() : Sl !== -1 ? Sl : Sl = ne();
}
function on(e) {
  return e.mode & 1 ? Q & 2 && de !== 0 ? de & -de : oy.transition !== null ? (kl === 0 && (kl = Qf()), kl) : (e = H, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Gf(e.type)), e) : 1;
}
function it(e, t, n, r) {
  if (50 < ci) throw ci = 0, Ko = null, Error(C(185));
  Ii(e, n, r), (!(Q & 2) || e !== ce) && (e === ce && (!(Q & 2) && (cs |= n), oe === 4 && Ht(e, de)), Ie(e, r), n === 1 && Q === 0 && !(t.mode & 1) && (Nr = ne() + 500, ss && hn()));
}
function Ie(e, t) {
  var n = e.callbackNode;
  om(e, t);
  var r = Ol(e, e === ce ? de : 0);
  if (r === 0) n !== null && za(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && za(n), t === 1) e.tag === 0 ? sy(Rc.bind(null, e)) : hd(Rc.bind(null, e)), ny(function() {
      !(Q & 6) && hn();
    }), n = null;
    else {
      switch (Bf(r)) {
        case 1:
          n = xu;
          break;
        case 4:
          n = Uf;
          break;
        case 16:
          n = Nl;
          break;
        case 536870912:
          n = $f;
          break;
        default:
          n = Nl;
      }
      n = fh(n, ih.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function ih(e, t) {
  if (Sl = -1, kl = 0, Q & 6) throw Error(C(327));
  var n = e.callbackNode;
  if (cr() && e.callbackNode !== n) return null;
  var r = Ol(e, e === ce ? de : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Yl(e, r);
  else {
    t = r;
    var i = Q;
    Q |= 2;
    var l = sh();
    (ce !== e || de !== t) && (Et = null, Nr = ne() + 500, In(e, t));
    do
      try {
        _y();
        break;
      } catch (o) {
        lh(e, o);
      }
    while (!0);
    ju(), Kl.current = l, Q = i, re !== null ? t = 0 : (ce = null, de = 0, t = oe);
  }
  if (t !== 0) {
    if (t === 2 && (i = wo(e), i !== 0 && (r = i, t = qo(e, i))), t === 1) throw n = _i, In(e, 0), Ht(e, r), Ie(e, ne()), n;
    if (t === 6) Ht(e, r);
    else {
      if (i = e.current.alternate, !(r & 30) && !Py(i) && (t = Yl(e, r), t === 2 && (l = wo(e), l !== 0 && (r = l, t = qo(e, l))), t === 1)) throw n = _i, In(e, 0), Ht(e, r), Ie(e, ne()), n;
      switch (e.finishedWork = i, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(C(345));
        case 2:
          Sn(e, Oe, Et);
          break;
        case 3:
          if (Ht(e, r), (r & 130023424) === r && (t = Zu + 500 - ne(), 10 < t)) {
            if (Ol(e, 0) !== 0) break;
            if (i = e.suspendedLanes, (i & r) !== r) {
              _e(), e.pingedLanes |= e.suspendedLanes & i;
              break;
            }
            e.timeoutHandle = _o(Sn.bind(null, e, Oe, Et), t);
            break;
          }
          Sn(e, Oe, Et);
          break;
        case 4:
          if (Ht(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var s = 31 - rt(r);
            l = 1 << s, s = t[s], s > i && (i = s), r &= ~l;
          }
          if (r = i, r = ne() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * xy(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = _o(Sn.bind(null, e, Oe, Et), r);
            break;
          }
          Sn(e, Oe, Et);
          break;
        case 5:
          Sn(e, Oe, Et);
          break;
        default:
          throw Error(C(329));
      }
    }
  }
  return Ie(e, ne()), e.callbackNode === n ? ih.bind(null, e) : null;
}
function qo(e, t) {
  var n = ai;
  return e.current.memoizedState.isDehydrated && (In(e, t).flags |= 256), e = Yl(e, t), e !== 2 && (t = Oe, Oe = n, t !== null && Go(t)), e;
}
function Go(e) {
  Oe === null ? Oe = e : Oe.push.apply(Oe, e);
}
function Py(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var i = n[r], l = i.getSnapshot;
        i = i.value;
        try {
          if (!st(l(), i)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function Ht(e, t) {
  for (t &= ~Ju, t &= ~cs, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - rt(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Rc(e) {
  if (Q & 6) throw Error(C(327));
  cr();
  var t = Ol(e, 0);
  if (!(t & 1)) return Ie(e, ne()), null;
  var n = Yl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = wo(e);
    r !== 0 && (t = r, n = qo(e, r));
  }
  if (n === 1) throw n = _i, In(e, 0), Ht(e, t), Ie(e, ne()), n;
  if (n === 6) throw Error(C(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Sn(e, Oe, Et), Ie(e, ne()), null;
}
function bu(e, t) {
  var n = Q;
  Q |= 1;
  try {
    return e(t);
  } finally {
    Q = n, Q === 0 && (Nr = ne() + 500, ss && hn());
  }
}
function Qn(e) {
  bt !== null && bt.tag === 0 && !(Q & 6) && cr();
  var t = Q;
  Q |= 1;
  var n = Ke.transition, r = H;
  try {
    if (Ke.transition = null, H = 1, e) return e();
  } finally {
    H = r, Ke.transition = n, Q = t, !(Q & 6) && hn();
  }
}
function ea() {
  De = ir.current, K(ir);
}
function In(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, ty(n)), re !== null) for (n = re.return; n !== null; ) {
    var r = n;
    switch (zu(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Dl();
        break;
      case 3:
        Tr(), K(Me), K(Ee), Hu();
        break;
      case 5:
        Bu(r);
        break;
      case 4:
        Tr();
        break;
      case 13:
        K(X);
        break;
      case 19:
        K(X);
        break;
      case 10:
        Au(r.type._context);
        break;
      case 22:
      case 23:
        ea();
    }
    n = n.return;
  }
  if (ce = e, re = e = un(e.current, null), de = De = t, oe = 0, _i = null, Ju = cs = $n = 0, Oe = ai = null, Cn !== null) {
    for (t = 0; t < Cn.length; t++) if (n = Cn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var i = r.next, l = n.pending;
      if (l !== null) {
        var s = l.next;
        l.next = i, r.next = s;
      }
      n.pending = r;
    }
    Cn = null;
  }
  return e;
}
function lh(e, t) {
  do {
    var n = re;
    try {
      if (ju(), vl.current = Vl, Wl) {
        for (var r = J.memoizedState; r !== null; ) {
          var i = r.queue;
          i !== null && (i.pending = null), r = r.next;
        }
        Wl = !1;
      }
      if (Un = 0, ae = le = J = null, oi = !1, xi = 0, Xu.current = null, n === null || n.return === null) {
        oe = 1, _i = t, re = null;
        break;
      }
      e: {
        var l = e, s = n.return, o = n, u = t;
        if (t = de, o.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
          var a = u, f = o, d = f.tag;
          if (!(f.mode & 1) && (d === 0 || d === 11 || d === 15)) {
            var p = f.alternate;
            p ? (f.updateQueue = p.updateQueue, f.memoizedState = p.memoizedState, f.lanes = p.lanes) : (f.updateQueue = null, f.memoizedState = null);
          }
          var g = hc(s);
          if (g !== null) {
            g.flags &= -257, pc(g, s, o, l, t), g.mode & 1 && dc(l, a, t), t = g, u = a;
            var w = t.updateQueue;
            if (w === null) {
              var S = /* @__PURE__ */ new Set();
              S.add(u), t.updateQueue = S;
            } else w.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              dc(l, a, t), ta();
              break e;
            }
            u = Error(C(426));
          }
        } else if (G && o.mode & 1) {
          var x = hc(s);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256), pc(x, s, o, l, t), Iu(Lr(u, o));
            break e;
          }
        }
        l = u = Lr(u, o), oe !== 4 && (oe = 2), ai === null ? ai = [l] : ai.push(l), l = s;
        do {
          switch (l.tag) {
            case 3:
              l.flags |= 65536, t &= -t, l.lanes |= t;
              var h = Bd(l, u, t);
              sc(l, h);
              break e;
            case 1:
              o = u;
              var c = l.type, m = l.stateNode;
              if (!(l.flags & 128) && (typeof c.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (sn === null || !sn.has(m)))) {
                l.flags |= 65536, t &= -t, l.lanes |= t;
                var k = Hd(l, o, t);
                sc(l, k);
                break e;
              }
          }
          l = l.return;
        } while (l !== null);
      }
      uh(n);
    } catch (E) {
      t = E, re === n && n !== null && (re = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function sh() {
  var e = Kl.current;
  return Kl.current = Vl, e === null ? Vl : e;
}
function ta() {
  (oe === 0 || oe === 3 || oe === 2) && (oe = 4), ce === null || !($n & 268435455) && !(cs & 268435455) || Ht(ce, de);
}
function Yl(e, t) {
  var n = Q;
  Q |= 2;
  var r = sh();
  (ce !== e || de !== t) && (Et = null, In(e, t));
  do
    try {
      Ry();
      break;
    } catch (i) {
      lh(e, i);
    }
  while (!0);
  if (ju(), Q = n, Kl.current = r, re !== null) throw Error(C(261));
  return ce = null, de = 0, oe;
}
function Ry() {
  for (; re !== null; ) oh(re);
}
function _y() {
  for (; re !== null && !Zp(); ) oh(re);
}
function oh(e) {
  var t = ch(e.alternate, e, De);
  e.memoizedProps = e.pendingProps, t === null ? uh(e) : re = t, Xu.current = null;
}
function uh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Sy(n, t), n !== null) {
        n.flags &= 32767, re = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        oe = 6, re = null;
        return;
      }
    } else if (n = wy(n, t, De), n !== null) {
      re = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      re = t;
      return;
    }
    re = t = e;
  } while (t !== null);
  oe === 0 && (oe = 5);
}
function Sn(e, t, n) {
  var r = H, i = Ke.transition;
  try {
    Ke.transition = null, H = 1, Ty(e, t, n, r);
  } finally {
    Ke.transition = i, H = r;
  }
  return null;
}
function Ty(e, t, n, r) {
  do
    cr();
  while (bt !== null);
  if (Q & 6) throw Error(C(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(C(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var l = n.lanes | n.childLanes;
  if (um(e, l), e === ce && (re = ce = null, de = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || ol || (ol = !0, fh(Nl, function() {
    return cr(), null;
  })), l = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || l) {
    l = Ke.transition, Ke.transition = null;
    var s = H;
    H = 1;
    var o = Q;
    Q |= 4, Xu.current = null, Ey(e, n), nh(n, e), Gm(Po), Fl = !!xo, Po = xo = null, e.current = n, Cy(n), bp(), Q = o, H = s, Ke.transition = l;
  } else e.current = n;
  if (ol && (ol = !1, bt = e, Gl = i), l = e.pendingLanes, l === 0 && (sn = null), nm(n.stateNode), Ie(e, ne()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
  if (ql) throw ql = !1, e = Vo, Vo = null, e;
  return Gl & 1 && e.tag !== 0 && cr(), l = e.pendingLanes, l & 1 ? e === Ko ? ci++ : (ci = 0, Ko = e) : ci = 0, hn(), null;
}
function cr() {
  if (bt !== null) {
    var e = Bf(Gl), t = Ke.transition, n = H;
    try {
      if (Ke.transition = null, H = 16 > e ? 16 : e, bt === null) var r = !1;
      else {
        if (e = bt, bt = null, Gl = 0, Q & 6) throw Error(C(331));
        var i = Q;
        for (Q |= 4, L = e.current; L !== null; ) {
          var l = L, s = l.child;
          if (L.flags & 16) {
            var o = l.deletions;
            if (o !== null) {
              for (var u = 0; u < o.length; u++) {
                var a = o[u];
                for (L = a; L !== null; ) {
                  var f = L;
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      ui(8, f, l);
                  }
                  var d = f.child;
                  if (d !== null) d.return = f, L = d;
                  else for (; L !== null; ) {
                    f = L;
                    var p = f.sibling, g = f.return;
                    if (bd(f), f === a) {
                      L = null;
                      break;
                    }
                    if (p !== null) {
                      p.return = g, L = p;
                      break;
                    }
                    L = g;
                  }
                }
              }
              var w = l.alternate;
              if (w !== null) {
                var S = w.child;
                if (S !== null) {
                  w.child = null;
                  do {
                    var x = S.sibling;
                    S.sibling = null, S = x;
                  } while (S !== null);
                }
              }
              L = l;
            }
          }
          if (l.subtreeFlags & 2064 && s !== null) s.return = l, L = s;
          else e: for (; L !== null; ) {
            if (l = L, l.flags & 2048) switch (l.tag) {
              case 0:
              case 11:
              case 15:
                ui(9, l, l.return);
            }
            var h = l.sibling;
            if (h !== null) {
              h.return = l.return, L = h;
              break e;
            }
            L = l.return;
          }
        }
        var c = e.current;
        for (L = c; L !== null; ) {
          s = L;
          var m = s.child;
          if (s.subtreeFlags & 2064 && m !== null) m.return = s, L = m;
          else e: for (s = c; L !== null; ) {
            if (o = L, o.flags & 2048) try {
              switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  as(9, o);
              }
            } catch (E) {
              b(o, o.return, E);
            }
            if (o === s) {
              L = null;
              break e;
            }
            var k = o.sibling;
            if (k !== null) {
              k.return = o.return, L = k;
              break e;
            }
            L = o.return;
          }
        }
        if (Q = i, hn(), gt && typeof gt.onPostCommitFiberRoot == "function") try {
          gt.onPostCommitFiberRoot(ts, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      H = n, Ke.transition = t;
    }
  }
  return !1;
}
function _c(e, t, n) {
  t = Lr(n, t), t = Bd(e, t, 1), e = ln(e, t, 1), t = _e(), e !== null && (Ii(e, 1, t), Ie(e, t));
}
function b(e, t, n) {
  if (e.tag === 3) _c(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      _c(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (sn === null || !sn.has(r))) {
        e = Lr(n, e), e = Hd(t, e, 1), t = ln(t, e, 1), e = _e(), t !== null && (Ii(t, 1, e), Ie(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Ly(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = _e(), e.pingedLanes |= e.suspendedLanes & n, ce === e && (de & n) === n && (oe === 4 || oe === 3 && (de & 130023424) === de && 500 > ne() - Zu ? In(e, 0) : Ju |= n), Ie(e, t);
}
function ah(e, t) {
  t === 0 && (e.mode & 1 ? (t = Ji, Ji <<= 1, !(Ji & 130023424) && (Ji = 4194304)) : t = 1);
  var n = _e();
  e = Mt(e, t), e !== null && (Ii(e, t, n), Ie(e, n));
}
function Ny(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), ah(e, n);
}
function Oy(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(C(314));
  }
  r !== null && r.delete(t), ah(e, n);
}
var ch;
ch = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Me.current) Fe = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Fe = !1, gy(e, t, n);
    Fe = !!(e.flags & 131072);
  }
  else Fe = !1, G && t.flags & 1048576 && pd(t, Ul, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      wl(e, t), e = t.pendingProps;
      var i = Pr(t, Ee.current);
      ar(t, n), i = Vu(null, t, r, e, i, n);
      var l = Ku();
      return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, ze(r) ? (l = !0, jl(t)) : l = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, $u(t), i.updater = us, t.stateNode = i, i._reactInternals = t, zo(t, r, e, n), t = jo(null, t, r, !0, l, n)) : (t.tag = 0, G && l && Mu(t), Pe(null, t, i, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (wl(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = My(r), e = Ze(r, e), i) {
          case 0:
            t = Do(null, t, r, e, n);
            break e;
          case 1:
            t = vc(null, t, r, e, n);
            break e;
          case 11:
            t = mc(null, t, r, e, n);
            break e;
          case 14:
            t = yc(null, t, r, Ze(r.type, e), n);
            break e;
        }
        throw Error(C(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ze(r, i), Do(e, t, r, i, n);
    case 1:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ze(r, i), vc(e, t, r, i, n);
    case 3:
      e: {
        if (qd(t), e === null) throw Error(C(387));
        r = t.pendingProps, l = t.memoizedState, i = l.element, Sd(e, t), Bl(t, r, null, n);
        var s = t.memoizedState;
        if (r = s.element, l.isDehydrated) if (l = { element: r, isDehydrated: !1, cache: s.cache, pendingSuspenseBoundaries: s.pendingSuspenseBoundaries, transitions: s.transitions }, t.updateQueue.baseState = l, t.memoizedState = l, t.flags & 256) {
          i = Lr(Error(C(423)), t), t = gc(e, t, r, n, i);
          break e;
        } else if (r !== i) {
          i = Lr(Error(C(424)), t), t = gc(e, t, r, n, i);
          break e;
        } else for (je = rn(t.stateNode.containerInfo.firstChild), Ae = t, G = !0, nt = null, n = gd(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Rr(), r === i) {
            t = zt(e, t, n);
            break e;
          }
          Pe(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return kd(t), e === null && Oo(t), r = t.type, i = t.pendingProps, l = e !== null ? e.memoizedProps : null, s = i.children, Ro(r, i) ? s = null : l !== null && Ro(r, l) && (t.flags |= 32), Kd(e, t), Pe(e, t, s, n), t.child;
    case 6:
      return e === null && Oo(t), null;
    case 13:
      return Gd(e, t, n);
    case 4:
      return Qu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = _r(t, null, r, n) : Pe(e, t, r, n), t.child;
    case 11:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ze(r, i), mc(e, t, r, i, n);
    case 7:
      return Pe(e, t, t.pendingProps, n), t.child;
    case 8:
      return Pe(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Pe(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, i = t.pendingProps, l = t.memoizedProps, s = i.value, W($l, r._currentValue), r._currentValue = s, l !== null) if (st(l.value, s)) {
          if (l.children === i.children && !Me.current) {
            t = zt(e, t, n);
            break e;
          }
        } else for (l = t.child, l !== null && (l.return = t); l !== null; ) {
          var o = l.dependencies;
          if (o !== null) {
            s = l.child;
            for (var u = o.firstContext; u !== null; ) {
              if (u.context === r) {
                if (l.tag === 1) {
                  u = Nt(-1, n & -n), u.tag = 2;
                  var a = l.updateQueue;
                  if (a !== null) {
                    a = a.shared;
                    var f = a.pending;
                    f === null ? u.next = u : (u.next = f.next, f.next = u), a.pending = u;
                  }
                }
                l.lanes |= n, u = l.alternate, u !== null && (u.lanes |= n), Fo(
                  l.return,
                  n,
                  t
                ), o.lanes |= n;
                break;
              }
              u = u.next;
            }
          } else if (l.tag === 10) s = l.type === t.type ? null : l.child;
          else if (l.tag === 18) {
            if (s = l.return, s === null) throw Error(C(341));
            s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Fo(s, n, t), s = l.sibling;
          } else s = l.child;
          if (s !== null) s.return = l;
          else for (s = l; s !== null; ) {
            if (s === t) {
              s = null;
              break;
            }
            if (l = s.sibling, l !== null) {
              l.return = s.return, s = l;
              break;
            }
            s = s.return;
          }
          l = s;
        }
        Pe(e, t, i.children, n), t = t.child;
      }
      return t;
    case 9:
      return i = t.type, r = t.pendingProps.children, ar(t, n), i = qe(i), r = r(i), t.flags |= 1, Pe(e, t, r, n), t.child;
    case 14:
      return r = t.type, i = Ze(r, t.pendingProps), i = Ze(r.type, i), yc(e, t, r, i, n);
    case 15:
      return Wd(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ze(r, i), wl(e, t), t.tag = 1, ze(r) ? (e = !0, jl(t)) : e = !1, ar(t, n), Qd(t, r, i), zo(t, r, i, n), jo(null, t, r, !0, e, n);
    case 19:
      return Yd(e, t, n);
    case 22:
      return Vd(e, t, n);
  }
  throw Error(C(156, t.tag));
};
function fh(e, t) {
  return Af(e, t);
}
function Fy(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ve(e, t, n, r) {
  return new Fy(e, t, n, r);
}
function na(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function My(e) {
  if (typeof e == "function") return na(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === ku) return 11;
    if (e === Eu) return 14;
  }
  return 2;
}
function un(e, t) {
  var n = e.alternate;
  return n === null ? (n = Ve(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function El(e, t, n, r, i, l) {
  var s = 2;
  if (r = e, typeof e == "function") na(e) && (s = 1);
  else if (typeof e == "string") s = 5;
  else e: switch (e) {
    case Gn:
      return Dn(n.children, i, l, t);
    case Su:
      s = 8, i |= 8;
      break;
    case ro:
      return e = Ve(12, n, t, i | 2), e.elementType = ro, e.lanes = l, e;
    case io:
      return e = Ve(13, n, t, i), e.elementType = io, e.lanes = l, e;
    case lo:
      return e = Ve(19, n, t, i), e.elementType = lo, e.lanes = l, e;
    case kf:
      return fs(n, i, l, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case wf:
          s = 10;
          break e;
        case Sf:
          s = 9;
          break e;
        case ku:
          s = 11;
          break e;
        case Eu:
          s = 14;
          break e;
        case $t:
          s = 16, r = null;
          break e;
      }
      throw Error(C(130, e == null ? e : typeof e, ""));
  }
  return t = Ve(s, n, t, i), t.elementType = e, t.type = r, t.lanes = l, t;
}
function Dn(e, t, n, r) {
  return e = Ve(7, e, r, t), e.lanes = n, e;
}
function fs(e, t, n, r) {
  return e = Ve(22, e, r, t), e.elementType = kf, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Ys(e, t, n) {
  return e = Ve(6, e, null, t), e.lanes = n, e;
}
function Xs(e, t, n) {
  return t = Ve(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function zy(e, t, n, r, i) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ns(0), this.expirationTimes = Ns(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ns(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
}
function ra(e, t, n, r, i, l, s, o, u) {
  return e = new zy(e, t, n, o, u), t === 1 ? (t = 1, l === !0 && (t |= 8)) : t = 0, l = Ve(3, null, null, t), e.current = l, l.stateNode = e, l.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, $u(l), e;
}
function Iy(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: qn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function dh(e) {
  if (!e) return cn;
  e = e._reactInternals;
  e: {
    if (Wn(e) !== e || e.tag !== 1) throw Error(C(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (ze(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(C(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (ze(n)) return dd(e, n, t);
  }
  return t;
}
function hh(e, t, n, r, i, l, s, o, u) {
  return e = ra(n, r, !0, e, i, l, s, o, u), e.context = dh(null), n = e.current, r = _e(), i = on(n), l = Nt(r, i), l.callback = t ?? null, ln(n, l, i), e.current.lanes = i, Ii(e, i, r), Ie(e, r), e;
}
function ds(e, t, n, r) {
  var i = t.current, l = _e(), s = on(i);
  return n = dh(n), t.context === null ? t.context = n : t.pendingContext = n, t = Nt(l, s), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ln(i, t, s), e !== null && (it(e, i, s, l), yl(e, i, s)), s;
}
function Xl(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Tc(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function ia(e, t) {
  Tc(e, t), (e = e.alternate) && Tc(e, t);
}
function Dy() {
  return null;
}
var ph = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function la(e) {
  this._internalRoot = e;
}
hs.prototype.render = la.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(C(409));
  ds(e, t, null, null);
};
hs.prototype.unmount = la.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Qn(function() {
      ds(null, e, null, null);
    }), t[Ft] = null;
  }
};
function hs(e) {
  this._internalRoot = e;
}
hs.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Vf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Bt.length && t !== 0 && t < Bt[n].priority; n++) ;
    Bt.splice(n, 0, e), n === 0 && qf(e);
  }
};
function sa(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function ps(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Lc() {
}
function jy(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var l = r;
      r = function() {
        var a = Xl(s);
        l.call(a);
      };
    }
    var s = hh(t, r, e, 0, null, !1, !1, "", Lc);
    return e._reactRootContainer = s, e[Ft] = s.current, wi(e.nodeType === 8 ? e.parentNode : e), Qn(), s;
  }
  for (; i = e.lastChild; ) e.removeChild(i);
  if (typeof r == "function") {
    var o = r;
    r = function() {
      var a = Xl(u);
      o.call(a);
    };
  }
  var u = ra(e, 0, !1, null, null, !1, !1, "", Lc);
  return e._reactRootContainer = u, e[Ft] = u.current, wi(e.nodeType === 8 ? e.parentNode : e), Qn(function() {
    ds(t, u, n, r);
  }), u;
}
function ms(e, t, n, r, i) {
  var l = n._reactRootContainer;
  if (l) {
    var s = l;
    if (typeof i == "function") {
      var o = i;
      i = function() {
        var u = Xl(s);
        o.call(u);
      };
    }
    ds(t, s, e, i);
  } else s = jy(n, t, e, i, r);
  return Xl(s);
}
Hf = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Zr(t.pendingLanes);
        n !== 0 && (Pu(t, n | 1), Ie(t, ne()), !(Q & 6) && (Nr = ne() + 500, hn()));
      }
      break;
    case 13:
      Qn(function() {
        var r = Mt(e, 1);
        if (r !== null) {
          var i = _e();
          it(r, e, 1, i);
        }
      }), ia(e, 1);
  }
};
Ru = function(e) {
  if (e.tag === 13) {
    var t = Mt(e, 134217728);
    if (t !== null) {
      var n = _e();
      it(t, e, 134217728, n);
    }
    ia(e, 134217728);
  }
};
Wf = function(e) {
  if (e.tag === 13) {
    var t = on(e), n = Mt(e, t);
    if (n !== null) {
      var r = _e();
      it(n, e, t, r);
    }
    ia(e, t);
  }
};
Vf = function() {
  return H;
};
Kf = function(e, t) {
  var n = H;
  try {
    return H = e, t();
  } finally {
    H = n;
  }
};
yo = function(e, t, n) {
  switch (t) {
    case "input":
      if (uo(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = ls(r);
            if (!i) throw Error(C(90));
            Cf(r), uo(r, i);
          }
        }
      }
      break;
    case "textarea":
      Pf(e, n);
      break;
    case "select":
      t = n.value, t != null && lr(e, !!n.multiple, t, !1);
  }
};
Ff = bu;
Mf = Qn;
var Ay = { usingClientEntryPoint: !1, Events: [ji, Zn, ls, Nf, Of, bu] }, qr = { findFiberByHostInstance: En, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Uy = { bundleType: qr.bundleType, version: qr.version, rendererPackageName: qr.rendererPackageName, rendererConfig: qr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Dt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Df(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: qr.findFiberByHostInstance || Dy, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var ul = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!ul.isDisabled && ul.supportsFiber) try {
    ts = ul.inject(Uy), gt = ul;
  } catch {
  }
}
$e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ay;
$e.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!sa(t)) throw Error(C(200));
  return Iy(e, t, null, n);
};
$e.createRoot = function(e, t) {
  if (!sa(e)) throw Error(C(299));
  var n = !1, r = "", i = ph;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = ra(e, 1, !1, null, null, n, !1, r, i), e[Ft] = t.current, wi(e.nodeType === 8 ? e.parentNode : e), new la(t);
};
$e.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(C(188)) : (e = Object.keys(e).join(","), Error(C(268, e)));
  return e = Df(t), e = e === null ? null : e.stateNode, e;
};
$e.flushSync = function(e) {
  return Qn(e);
};
$e.hydrate = function(e, t, n) {
  if (!ps(t)) throw Error(C(200));
  return ms(null, e, t, !0, n);
};
$e.hydrateRoot = function(e, t, n) {
  if (!sa(e)) throw Error(C(405));
  var r = n != null && n.hydratedSources || null, i = !1, l = "", s = ph;
  if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = hh(t, null, e, 1, n ?? null, i, !1, l, s), e[Ft] = t.current, wi(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
    n,
    i
  );
  return new hs(t);
};
$e.render = function(e, t, n) {
  if (!ps(t)) throw Error(C(200));
  return ms(null, e, t, !1, n);
};
$e.unmountComponentAtNode = function(e) {
  if (!ps(e)) throw Error(C(40));
  return e._reactRootContainer ? (Qn(function() {
    ms(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Ft] = null;
    });
  }), !0) : !1;
};
$e.unstable_batchedUpdates = bu;
$e.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!ps(n)) throw Error(C(200));
  if (e == null || e._reactInternals === void 0) throw Error(C(38));
  return ms(e, t, n, !1, r);
};
$e.version = "18.3.1-next-f1338f8080-20240426";
function mh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mh);
    } catch (e) {
      console.error(e);
    }
}
mh(), mf.exports = $e;
var $y = mf.exports, yh, Nc = $y;
yh = Nc.createRoot, Nc.hydrateRoot;
/**
 * react-router v7.18.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var oa = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i, Qy = /^[\\/]{2}/;
function By(e, t) {
  return t + e.replace(/\\/g, "/");
}
function Oc(e) {
  return typeof e == "object" && e != null && "pathname" in e && "search" in e && "hash" in e && "state" in e && "key" in e;
}
function Hy(e = {}) {
  let { initialEntries: t = ["/"], initialIndex: n, v5Compat: r = !1 } = e, i;
  i = t.map(
    (g, w) => f(
      g,
      typeof g == "string" ? null : g.state,
      w === 0 ? "default" : void 0,
      typeof g == "string" ? void 0 : g.mask
    )
  );
  let l = u(
    n ?? i.length - 1
  ), s = "POP", o = null;
  function u(g) {
    return Math.min(Math.max(g, 0), i.length - 1);
  }
  function a() {
    return i[l];
  }
  function f(g, w = null, S, x) {
    let h = Vy(
      i ? a().pathname : "/",
      g,
      w,
      S,
      x
    );
    return Ye(
      h.pathname.charAt(0) === "/",
      `relative pathnames are not supported in memory history: ${JSON.stringify(
        g
      )}`
    ), h;
  }
  function d(g) {
    return typeof g == "string" ? g : Ti(g);
  }
  return {
    get index() {
      return l;
    },
    get action() {
      return s;
    },
    get location() {
      return a();
    },
    createHref: d,
    createURL(g) {
      return new URL(d(g), "http://localhost");
    },
    encodeLocation(g) {
      let w = typeof g == "string" ? Vn(g) : g;
      return {
        pathname: w.pathname || "",
        search: w.search || "",
        hash: w.hash || ""
      };
    },
    push(g, w) {
      s = "PUSH";
      let S = Oc(g) ? g : f(g, w);
      l += 1, i.splice(l, i.length, S), r && o && o({ action: s, location: S, delta: 1 });
    },
    replace(g, w) {
      s = "REPLACE";
      let S = Oc(g) ? g : f(g, w);
      i[l] = S, r && o && o({ action: s, location: S, delta: 0 });
    },
    go(g) {
      s = "POP";
      let w = u(l + g), S = i[w];
      l = w, o && o({ action: s, location: S, delta: g });
    },
    listen(g) {
      return o = g, () => {
        o = null;
      };
    }
  };
}
function ee(e, t) {
  if (e === !1 || e === null || typeof e > "u")
    throw new Error(t);
}
function Ye(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {
    }
  }
}
function Wy() {
  return Math.random().toString(36).substring(2, 10);
}
function Vy(e, t, n = null, r, i) {
  return {
    pathname: typeof e == "string" ? e : e.pathname,
    search: "",
    hash: "",
    ...typeof t == "string" ? Vn(t) : t,
    state: n,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: t && t.key || r || Wy(),
    mask: i
  };
}
function Ti({
  pathname: e = "/",
  search: t = "",
  hash: n = ""
}) {
  return t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t), n && n !== "#" && (e += n.charAt(0) === "#" ? n : "#" + n), e;
}
function Vn(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && (t.hash = e.substring(n), e = e.substring(0, n));
    let r = e.indexOf("?");
    r >= 0 && (t.search = e.substring(r), e = e.substring(0, r)), e && (t.pathname = e);
  }
  return t;
}
function vh(e, t, n = "/") {
  return Ky(e, t, n, !1);
}
function Ky(e, t, n, r, i) {
  let l = typeof t == "string" ? Vn(t) : t, s = It(l.pathname || "/", n);
  if (s == null)
    return null;
  let o = qy(e), u = null, a = iv(s);
  for (let f = 0; u == null && f < o.length; ++f)
    u = rv(
      o[f],
      a,
      r
    );
  return u;
}
function qy(e) {
  let t = gh(e);
  return Gy(t), t;
}
function gh(e, t = [], n = [], r = "", i = !1) {
  let l = (s, o, u = i, a) => {
    let f = {
      relativePath: a === void 0 ? s.path || "" : a,
      caseSensitive: s.caseSensitive === !0,
      childrenIndex: o,
      route: s
    };
    if (f.relativePath.startsWith("/")) {
      if (!f.relativePath.startsWith(r) && u)
        return;
      ee(
        f.relativePath.startsWith(r),
        `Absolute route path "${f.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), f.relativePath = f.relativePath.slice(r.length);
    }
    let d = lt([r, f.relativePath]), p = n.concat(f);
    s.children && s.children.length > 0 && (ee(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      s.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${d}".`
    ), gh(
      s.children,
      t,
      p,
      d,
      u
    )), !(s.path == null && !s.index) && t.push({
      path: d,
      score: tv(d, s.index),
      routesMeta: p.map((g, w) => {
        let [S, x] = kh(
          g.relativePath,
          g.caseSensitive,
          w === p.length - 1
        );
        return {
          ...g,
          matcher: S,
          compiledParams: x
        };
      })
    });
  };
  return e.forEach((s, o) => {
    var u;
    if (s.path === "" || !((u = s.path) != null && u.includes("?")))
      l(s, o);
    else
      for (let a of wh(s.path))
        l(s, o, !0, a);
  }), t;
}
function wh(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t, i = n.endsWith("?"), l = n.replace(/\?$/, "");
  if (r.length === 0)
    return i ? [l, ""] : [l];
  let s = wh(r.join("/")), o = [];
  return o.push(
    ...s.map(
      (u) => u === "" ? l : [l, u].join("/")
    )
  ), i && o.push(...s), o.map(
    (u) => e.startsWith("/") && u === "" ? "/" : u
  );
}
function Gy(e) {
  e.sort(
    (t, n) => t.score !== n.score ? n.score - t.score : nv(
      t.routesMeta.map((r) => r.childrenIndex),
      n.routesMeta.map((r) => r.childrenIndex)
    )
  );
}
var Yy = /^:[\w-]+$/, Xy = 3, Jy = 2, Zy = 1, by = 10, ev = -2, Fc = (e) => e === "*";
function tv(e, t) {
  let n = e.split("/"), r = n.length;
  return n.some(Fc) && (r += ev), t && (r += Jy), n.filter((i) => !Fc(i)).reduce(
    (i, l) => i + (Yy.test(l) ? Xy : l === "" ? Zy : by),
    r
  );
}
function nv(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, i) => r === t[i]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    e[e.length - 1] - t[t.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function rv(e, t, n = !1) {
  let { routesMeta: r } = e, i = {}, l = "/", s = [];
  for (let o = 0; o < r.length; ++o) {
    let u = r[o], a = o === r.length - 1, f = l === "/" ? t : t.slice(l.length) || "/", d = {
      path: u.relativePath,
      caseSensitive: u.caseSensitive,
      end: a
    }, p = (
      // Use precomputed matcher if it exists
      u.matcher && u.compiledParams ? Sh(
        d,
        f,
        u.matcher,
        u.compiledParams
      ) : Jl(d, f)
    ), g = u.route;
    if (!p && a && n && !r[r.length - 1].route.index && (p = Jl(
      {
        path: u.relativePath,
        caseSensitive: u.caseSensitive,
        end: !1
      },
      f
    )), !p)
      return null;
    Object.assign(i, p.params), s.push({
      // TODO: Can this as be avoided?
      params: i,
      pathname: lt([l, p.pathname]),
      pathnameBase: ov(
        lt([l, p.pathnameBase])
      ),
      route: g
    }), p.pathnameBase !== "/" && (l = lt([l, p.pathnameBase]));
  }
  return s;
}
function Jl(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = kh(
    e.path,
    e.caseSensitive,
    e.end
  );
  return Sh(e, t, n, r);
}
function Sh(e, t, n, r) {
  let i = t.match(n);
  if (!i) return null;
  let l = i[0], s = Or(l, 1), o = i.slice(1);
  return {
    params: r.reduce(
      (a, { paramName: f, isOptional: d }, p) => {
        if (f === "*") {
          let w = o[p] || "";
          s = Or(
            l.slice(0, l.length - w.length),
            1
          );
        }
        const g = o[p];
        return d && !g ? a[f] = void 0 : a[f] = (g || "").replace(/%2F/g, "/"), a;
      },
      {}
    ),
    pathname: l,
    pathnameBase: s,
    pattern: e
  };
}
function kh(e, t = !1, n = !0) {
  Ye(
    e === "*" || !e.endsWith("*") || e.endsWith("/*"),
    `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, "/*")}".`
  );
  let r = [], i = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (s, o, u, a, f) => {
      if (r.push({ paramName: o, isOptional: u != null }), u) {
        let d = f.charAt(a + s.length);
        return d && d !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
      }
      return "/([^\\/]+)";
    }
  ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return e.endsWith("*") ? (r.push({ paramName: "*" }), i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? i += "\\/*$" : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"), [new RegExp(i, t ? void 0 : "i"), r];
}
function iv(e) {
  try {
    return e.split("/").map((t) => decodeURIComponent(t).replace(/\//g, "%2F")).join("/");
  } catch (t) {
    return Ye(
      !1,
      `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`
    ), e;
  }
}
function It(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase()))
    return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length, r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
function lv(e, t = "/") {
  let {
    pathname: n,
    search: r = "",
    hash: i = ""
  } = typeof e == "string" ? Vn(e) : e, l;
  return n ? (n = Ch(n), n.startsWith("/") || n.startsWith("\\") ? l = Mc(n.substring(1), "/") : l = Mc(n, t)) : l = t, {
    pathname: l,
    search: uv(r),
    hash: av(i)
  };
}
function Mc(e, t) {
  let n = Or(t).split("/");
  return e.split("/").forEach((i) => {
    i === ".." ? n.length > 1 && n.pop() : i !== "." && n.push(i);
  }), n.length > 1 ? n.join("/") : "/";
}
function Js(e, t, n, r) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(
    r
  )}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function sv(e) {
  return e.filter(
    (t, n) => n === 0 || t.route.path && t.route.path.length > 0
  );
}
function Eh(e) {
  let t = sv(e);
  return t.map(
    (n, r) => r === t.length - 1 ? n.pathname : n.pathnameBase
  );
}
function ua(e, t, n, r = !1) {
  let i;
  typeof e == "string" ? i = Vn(e) : (i = { ...e }, ee(
    !i.pathname || !i.pathname.includes("?"),
    Js("?", "pathname", "search", i)
  ), ee(
    !i.pathname || !i.pathname.includes("#"),
    Js("#", "pathname", "hash", i)
  ), ee(
    !i.search || !i.search.includes("#"),
    Js("#", "search", "hash", i)
  ));
  let l = e === "" || i.pathname === "", s = l ? "/" : i.pathname, o;
  if (s == null)
    o = n;
  else {
    let d = t.length - 1;
    if (!r && s.startsWith("..")) {
      let p = s.split("/");
      for (; p[0] === ".."; )
        p.shift(), d -= 1;
      i.pathname = p.join("/");
    }
    o = d >= 0 ? t[d] : "/";
  }
  let u = lv(i, o), a = s && s !== "/" && s.endsWith("/"), f = (l || s === ".") && n.endsWith("/");
  return !u.pathname.endsWith("/") && (a || f) && (u.pathname += "/"), u;
}
var Ch = (e) => e.replace(/[\\/]{2,}/g, "/"), lt = (e) => Ch(e.join("/"));
function Or(e, t = 0) {
  let n = e.length;
  for (; n > t && e.charCodeAt(n - 1) === 47; )
    n--;
  return n === e.length ? e : e.slice(0, n);
}
var ov = (e) => Or(e).replace(/^\/*/, "/"), uv = (e) => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e, av = (e) => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e, cv = class {
  constructor(e, t, n, r = !1) {
    this.status = e, this.statusText = t || "", this.internal = r, n instanceof Error ? (this.data = n.toString(), this.error = n) : this.data = n;
  }
};
function fv(e) {
  return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e;
}
function dv(e) {
  let t = e.map((n) => n.route.path).filter(Boolean);
  return lt(t) || "/";
}
var xh = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function Ph(e, t) {
  let n = e;
  if (typeof n != "string" || !oa.test(n))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: n
    };
  let r = n, i = !1;
  if (xh)
    try {
      let l = new URL(window.location.href), s = Qy.test(n) ? new URL(By(n, l.protocol)) : new URL(n), o = It(s.pathname, t);
      s.origin === l.origin && o != null ? n = o + s.search + s.hash : i = !0;
    } catch {
      Ye(
        !1,
        `<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return {
    absoluteURL: r,
    isExternal: i,
    to: n
  };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var zc = new URL("http://localhost");
function Rh(e) {
  if (e.createURL)
    return e.createURL("/");
  try {
    return new URL(e.createHref("/"), zc);
  } catch {
    return zc;
  }
}
function Zs(e, t) {
  return e.origin === t.origin && (e.origin !== "null" || e.protocol === t.protocol && e.host === t.host);
}
function hv(e, t) {
  if (e.startsWith("//"))
    return !0;
  let n = t.protocol.toLowerCase();
  return e.toLowerCase().startsWith(n) ? t.host === "" || e.slice(n.length).startsWith("//") : !1;
}
function _h(e, t, n, r) {
  let i = null;
  try {
    i = e == null ? null : new URL(e, n);
  } catch {
  }
  let l = new URL(t, n), s = i != null && !Zs(i, n), o = !Zs(l, n);
  if (r === "reject") {
    if (s || o)
      throw new Error("External navigation is not allowed");
  } else if (o && (i == null || !hv(e, i) || !Zs(i, l)))
    throw new Error("External navigation is not allowed");
}
var Th = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
];
new Set(
  Th
);
var pv = [
  "GET",
  ...Th
];
new Set(pv);
var mv = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  // eslint-disable-next-line no-script-url
  "javascript:"
];
function yv(e) {
  try {
    return mv.includes(new URL(e).protocol);
  } catch {
    return !1;
  }
}
var Dr = v.createContext(null);
Dr.displayName = "DataRouter";
var ys = v.createContext(null);
ys.displayName = "DataRouterState";
var Lh = v.createContext(!1);
function vv() {
  return v.useContext(Lh);
}
var Nh = v.createContext({
  isTransitioning: !1
});
Nh.displayName = "ViewTransition";
var gv = v.createContext(
  /* @__PURE__ */ new Map()
);
gv.displayName = "Fetchers";
var wv = v.createContext(null);
wv.displayName = "Await";
var Xe = v.createContext(
  null
);
Xe.displayName = "Navigation";
var Ui = v.createContext(
  null
);
Ui.displayName = "Location";
var St = v.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
St.displayName = "Route";
var aa = v.createContext(null);
aa.displayName = "RouteError";
var Oh = "REACT_ROUTER_ERROR", Sv = "REDIRECT", kv = "ROUTE_ERROR_RESPONSE";
function Ev(e) {
  if (e.startsWith(`${Oh}:${Sv}:{`))
    try {
      let t = JSON.parse(e.slice(28));
      if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string" && typeof t.location == "string" && typeof t.reloadDocument == "boolean" && typeof t.replace == "boolean")
        return t;
    } catch {
    }
}
function Cv(e) {
  if (e.startsWith(
    `${Oh}:${kv}:{`
  ))
    try {
      let t = JSON.parse(e.slice(40));
      if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string")
        return new cv(
          t.status,
          t.statusText,
          t.data
        );
    } catch {
    }
}
function xv(e, { relative: t } = {}) {
  ee(
    $i(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: n, navigator: r } = v.useContext(Xe), { hash: i, pathname: l, search: s } = Qi(e, { relative: t }), o = l;
  return n !== "/" && (o = l === "/" ? n : lt([n, l])), r.createHref({ pathname: o, search: s, hash: i });
}
function $i() {
  return v.useContext(Ui) != null;
}
function ot() {
  return ee(
    $i(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), v.useContext(Ui).location;
}
var Fh = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Mh(e) {
  v.useContext(Xe).static || v.useLayoutEffect(e);
}
function zh() {
  let { isDataRoute: e } = v.useContext(St);
  return e ? jv() : Pv();
}
function Pv() {
  ee(
    $i(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let e = v.useContext(Dr), { basename: t, navigator: n } = v.useContext(Xe), { matches: r } = v.useContext(St), { pathname: i } = ot(), l = JSON.stringify(Eh(r)), s = v.useRef(!1);
  return Mh(() => {
    s.current = !0;
  }), v.useCallback(
    (u, a = {}) => {
      if (Ye(s.current, Fh), !s.current) return;
      if (typeof u == "number") {
        n.go(u);
        return;
      }
      let f = ua(
        u,
        JSON.parse(l),
        i,
        a.relative === "path"
      );
      e == null && t !== "/" && (f.pathname = f.pathname === "/" ? t : lt([t, f.pathname])), _h(
        typeof u == "string" ? u : Ti(u),
        n.createHref(f),
        Rh(n),
        "reject"
      ), (a.replace ? n.replace : n.push)(
        f,
        a.state,
        a
      );
    },
    [
      t,
      n,
      l,
      i,
      e
    ]
  );
}
v.createContext(null);
function I0() {
  let { matches: e } = v.useContext(St), t = e[e.length - 1];
  return (t == null ? void 0 : t.params) ?? {};
}
function Qi(e, { relative: t } = {}) {
  let { matches: n } = v.useContext(St), { pathname: r } = ot(), i = JSON.stringify(Eh(n));
  return v.useMemo(
    () => ua(
      e,
      JSON.parse(i),
      r,
      t === "path"
    ),
    [e, i, r, t]
  );
}
function Rv(e, t) {
  return Ih(e, t);
}
function Ih(e, t, n) {
  var x;
  ee(
    $i(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: r } = v.useContext(Xe), { matches: i } = v.useContext(St), l = i[i.length - 1], s = l ? l.params : {}, o = l ? l.pathname : "/", u = l ? l.pathnameBase : "/", a = l && l.route;
  {
    let h = a && a.path || "";
    jh(
      o,
      !a || h.endsWith("*") || h.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${o}" (under <Route path="${h}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${h}"> to <Route path="${h === "/" ? "*" : `${h}/*`}">.`
    );
  }
  let f = ot(), d;
  if (t) {
    let h = typeof t == "string" ? Vn(t) : t;
    ee(
      u === "/" || ((x = h.pathname) == null ? void 0 : x.startsWith(u)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${u}" but pathname "${h.pathname}" was given in the \`location\` prop.`
    ), d = h;
  } else
    d = f;
  let p = d.pathname || "/", g = p;
  if (u !== "/") {
    let h = u.replace(/^\//, "").split("/");
    g = "/" + p.replace(/^\//, "").split("/").slice(h.length).join("/");
  }
  let w = n && n.state.matches.length ? (
    // If we're in a data router, use the matches we've already identified but ensure
    // we have the latest route instances from the manifest in case elements have changed
    n.state.matches.map(
      (h) => Object.assign(h, {
        route: n.manifest[h.route.id] || h.route
      })
    )
  ) : vh(e, { pathname: g });
  Ye(
    a || w != null,
    `No routes matched location "${d.pathname}${d.search}${d.hash}" `
  ), Ye(
    w == null || w[w.length - 1].route.element !== void 0 || w[w.length - 1].route.Component !== void 0 || w[w.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  );
  let S = Ov(
    w && w.map(
      (h) => Object.assign({}, h, {
        params: Object.assign({}, s, h.params),
        pathname: lt([
          u,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          r.encodeLocation ? r.encodeLocation(
            h.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : h.pathname
        ]),
        pathnameBase: h.pathnameBase === "/" ? u : lt([
          u,
          // Re-encode pathnames that were decoded inside matchRoutes
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          r.encodeLocation ? r.encodeLocation(
            h.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : h.pathnameBase
        ])
      })
    ),
    i,
    n
  );
  return t && S ? /* @__PURE__ */ v.createElement(
    Ui.Provider,
    {
      value: {
        location: {
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default",
          mask: void 0,
          ...d
        },
        navigationType: "POP"
        /* Pop */
      }
    },
    S
  ) : S;
}
function _v() {
  let e = Dv(), t = fv(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e), n = e instanceof Error ? e.stack : null, r = "rgba(200,200,200, 0.5)", i = { padding: "0.5rem", backgroundColor: r }, l = { padding: "2px 4px", backgroundColor: r }, s = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    e
  ), s = /* @__PURE__ */ v.createElement(v.Fragment, null, /* @__PURE__ */ v.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ v.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ v.createElement("code", { style: l }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ v.createElement("code", { style: l }, "errorElement"), " prop on your route.")), /* @__PURE__ */ v.createElement(v.Fragment, null, /* @__PURE__ */ v.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ v.createElement("h3", { style: { fontStyle: "italic" } }, t), n ? /* @__PURE__ */ v.createElement("pre", { style: i }, n) : null, s);
}
var Tv = /* @__PURE__ */ v.createElement(_v, null), Dh = class extends v.Component {
  constructor(e) {
    super(e), this.state = {
      location: e.location,
      revalidation: e.revalidation,
      error: e.error
    };
  }
  static getDerivedStateFromError(e) {
    return { error: e };
  }
  static getDerivedStateFromProps(e, t) {
    return t.location !== e.location || t.revalidation !== "idle" && e.revalidation === "idle" ? {
      error: e.error,
      location: e.location,
      revalidation: e.revalidation
    } : {
      error: e.error !== void 0 ? e.error : t.error,
      location: t.location,
      revalidation: e.revalidation || t.revalidation
    };
  }
  componentDidCatch(e, t) {
    this.props.onError ? this.props.onError(e, t) : console.error(
      "React Router caught the following error during render",
      e
    );
  }
  render() {
    let e = this.state.error;
    if (this.context && typeof e == "object" && e && "digest" in e && typeof e.digest == "string") {
      const n = Cv(e.digest);
      n && (e = n);
    }
    let t = e !== void 0 ? /* @__PURE__ */ v.createElement(St.Provider, { value: this.props.routeContext }, /* @__PURE__ */ v.createElement(
      aa.Provider,
      {
        value: e,
        children: this.props.component
      }
    )) : this.props.children;
    return this.context ? /* @__PURE__ */ v.createElement(Lv, { error: e }, t) : t;
  }
};
Dh.contextType = Lh;
var bs = /* @__PURE__ */ new WeakMap();
function Lv({
  children: e,
  error: t
}) {
  let { basename: n, navigator: r } = v.useContext(Xe);
  if (typeof t == "object" && t && "digest" in t && typeof t.digest == "string") {
    let i = Ev(t.digest);
    if (i) {
      let l = bs.get(t);
      if (l) throw l;
      let s = Ph(i.location, n), o = s.absoluteURL || s.to;
      if (_h(
        i.location,
        o,
        Rh(r),
        "allow-explicit"
      ), yv(o))
        throw new Error("Invalid redirect location");
      if (xh && !bs.get(t))
        if (s.isExternal || i.reloadDocument)
          window.location.href = o;
        else {
          const u = Promise.resolve().then(
            () => window.__reactRouterDataRouter.navigate(s.to, {
              replace: i.replace
            })
          );
          throw bs.set(t, u), u;
        }
      return /* @__PURE__ */ v.createElement("meta", { httpEquiv: "refresh", content: `0;url=${o}` });
    }
  }
  return e;
}
function Nv({ routeContext: e, match: t, children: n }) {
  let r = v.useContext(Dr);
  return r && r.static && r.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (r.staticContext._deepestRenderedBoundaryId = t.route.id), /* @__PURE__ */ v.createElement(St.Provider, { value: e }, n);
}
function Ov(e, t = [], n) {
  let r = n == null ? void 0 : n.state;
  if (e == null) {
    if (!r)
      return null;
    if (r.errors)
      e = r.matches;
    else if (t.length === 0 && !r.initialized && r.matches.length > 0)
      e = r.matches;
    else
      return null;
  }
  let i = e, l = r == null ? void 0 : r.errors;
  if (l != null) {
    let f = i.findIndex(
      (d) => d.route.id && (l == null ? void 0 : l[d.route.id]) !== void 0
    );
    ee(
      f >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        l
      ).join(",")}`
    ), i = i.slice(
      0,
      Math.min(i.length, f + 1)
    );
  }
  let s = !1, o = -1;
  if (n && r) {
    s = r.renderFallback;
    for (let f = 0; f < i.length; f++) {
      let d = i[f];
      if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (o = f), d.route.id) {
        let { loaderData: p, errors: g } = r, w = d.route.loader && !p.hasOwnProperty(d.route.id) && (!g || g[d.route.id] === void 0);
        if (d.route.lazy || w) {
          n.isStatic && (s = !0), o >= 0 ? i = i.slice(0, o + 1) : i = [i[0]];
          break;
        }
      }
    }
  }
  let u = n == null ? void 0 : n.onError, a = r && u ? (f, d) => {
    var p, g;
    u(f, {
      location: r.location,
      params: ((g = (p = r.matches) == null ? void 0 : p[0]) == null ? void 0 : g.params) ?? {},
      pattern: dv(r.matches),
      errorInfo: d
    });
  } : void 0;
  return i.reduceRight(
    (f, d, p) => {
      let g, w = !1, S = null, x = null;
      r && (g = l && d.route.id ? l[d.route.id] : void 0, S = d.route.errorElement || Tv, s && (o < 0 && p === 0 ? (jh(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), w = !0, x = null) : o === p && (w = !0, x = d.route.hydrateFallbackElement || null)));
      let h = t.concat(i.slice(0, p + 1)), c = () => {
        let m;
        return g ? m = S : w ? m = x : d.route.Component ? m = /* @__PURE__ */ v.createElement(d.route.Component, null) : d.route.element ? m = d.route.element : m = f, /* @__PURE__ */ v.createElement(
          Nv,
          {
            match: d,
            routeContext: {
              outlet: f,
              matches: h,
              isDataRoute: r != null
            },
            children: m
          }
        );
      };
      return r && (d.route.ErrorBoundary || d.route.errorElement || p === 0) ? /* @__PURE__ */ v.createElement(
        Dh,
        {
          location: r.location,
          revalidation: r.revalidation,
          component: S,
          error: g,
          children: c(),
          routeContext: { outlet: null, matches: h, isDataRoute: !0 },
          onError: a
        }
      ) : c();
    },
    null
  );
}
function ca(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Fv(e) {
  let t = v.useContext(Dr);
  return ee(t, ca(e)), t;
}
function Mv(e) {
  let t = v.useContext(ys);
  return ee(t, ca(e)), t;
}
function zv(e) {
  let t = v.useContext(St);
  return ee(t, ca(e)), t;
}
function fa(e) {
  let t = zv(e), n = t.matches[t.matches.length - 1];
  return ee(
    n.route.id,
    `${e} can only be used on routes that contain a unique "id"`
  ), n.route.id;
}
function Iv() {
  return fa(
    "useRouteId"
    /* UseRouteId */
  );
}
function Dv() {
  var r;
  let e = v.useContext(aa), t = Mv(
    "useRouteError"
    /* UseRouteError */
  ), n = fa(
    "useRouteError"
    /* UseRouteError */
  );
  return e !== void 0 ? e : (r = t.errors) == null ? void 0 : r[n];
}
function jv() {
  let { router: e } = Fv(
    "useNavigate"
    /* UseNavigateStable */
  ), t = fa(
    "useNavigate"
    /* UseNavigateStable */
  ), n = v.useRef(!1);
  return Mh(() => {
    n.current = !0;
  }), v.useCallback(
    async (i, l = {}) => {
      Ye(n.current, Fh), n.current && (typeof i == "number" ? await e.navigate(i) : await e.navigate(i, { fromRouteId: t, ...l }));
    },
    [e, t]
  );
}
var Ic = {};
function jh(e, t, n) {
  !t && !Ic[e] && (Ic[e] = !0, Ye(!1, n));
}
v.memo(Av);
function Av({
  routes: e,
  manifest: t,
  future: n,
  state: r,
  isStatic: i,
  onError: l
}) {
  return Ih(e, void 0, {
    manifest: t,
    state: r,
    isStatic: i,
    onError: l
  });
}
function Uv({
  basename: e,
  children: t,
  initialEntries: n,
  initialIndex: r,
  useTransitions: i
}) {
  let l = v.useRef();
  l.current == null && (l.current = Hy({
    initialEntries: n,
    initialIndex: r,
    v5Compat: !0
  }));
  let s = l.current, [o, u] = v.useState({
    action: s.action,
    location: s.location
  }), a = v.useCallback(
    (f) => {
      i === !1 ? u(f) : v.startTransition(() => u(f));
    },
    [i]
  );
  return v.useLayoutEffect(() => s.listen(a), [s, a]), /* @__PURE__ */ v.createElement(
    $v,
    {
      basename: e,
      children: t,
      location: o.location,
      navigationType: o.action,
      navigator: s,
      useTransitions: i
    }
  );
}
function kn(e) {
  ee(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function $v({
  basename: e = "/",
  children: t = null,
  location: n,
  navigationType: r = "POP",
  navigator: i,
  static: l = !1,
  useTransitions: s
}) {
  ee(
    !$i(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let o = e.replace(/^\/*/, "/"), u = v.useMemo(
    () => ({
      basename: o,
      navigator: i,
      static: l,
      useTransitions: s,
      future: {}
    }),
    [o, i, l, s]
  );
  typeof n == "string" && (n = Vn(n));
  let {
    pathname: a = "/",
    search: f = "",
    hash: d = "",
    state: p = null,
    key: g = "default",
    mask: w
  } = n, S = v.useMemo(() => {
    let x = It(a, o);
    return x == null ? null : {
      location: {
        pathname: x,
        search: f,
        hash: d,
        state: p,
        key: g,
        mask: w
      },
      navigationType: r
    };
  }, [o, a, f, d, p, g, r, w]);
  return Ye(
    S != null,
    `<Router basename="${o}"> is not able to match the URL "${a}${f}${d}" because it does not start with the basename, so the <Router> won't render anything.`
  ), S == null ? null : /* @__PURE__ */ v.createElement(Xe.Provider, { value: u }, /* @__PURE__ */ v.createElement(Ui.Provider, { children: t, value: S }));
}
function Qv({
  children: e,
  location: t
}) {
  return Rv(Yo(e), t);
}
function Yo(e, t = []) {
  let n = [];
  return v.Children.forEach(e, (r, i) => {
    if (!v.isValidElement(r))
      return;
    let l = [...t, i];
    if (r.type === v.Fragment) {
      n.push.apply(
        n,
        Yo(r.props.children, l)
      );
      return;
    }
    ee(
      r.type === kn,
      `[${typeof r.type == "string" ? r.type : r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
    ), ee(
      !r.props.index || !r.props.children,
      "An index route cannot have child routes."
    );
    let s = {
      id: r.props.id || l.join("-"),
      caseSensitive: r.props.caseSensitive,
      element: r.props.element,
      Component: r.props.Component,
      index: r.props.index,
      path: r.props.path,
      middleware: r.props.middleware,
      loader: r.props.loader,
      action: r.props.action,
      hydrateFallbackElement: r.props.hydrateFallbackElement,
      HydrateFallback: r.props.HydrateFallback,
      errorElement: r.props.errorElement,
      ErrorBoundary: r.props.ErrorBoundary,
      hasErrorBoundary: r.props.hasErrorBoundary === !0 || r.props.ErrorBoundary != null || r.props.errorElement != null,
      shouldRevalidate: r.props.shouldRevalidate,
      handle: r.props.handle,
      lazy: r.props.lazy
    };
    r.props.children && (s.children = Yo(
      r.props.children,
      l
    )), n.push(s);
  }), n;
}
var Cl = "get", xl = "application/x-www-form-urlencoded";
function vs(e) {
  return typeof HTMLElement < "u" && e instanceof HTMLElement;
}
function Bv(e) {
  return vs(e) && e.tagName.toLowerCase() === "button";
}
function Hv(e) {
  return vs(e) && e.tagName.toLowerCase() === "form";
}
function Wv(e) {
  return vs(e) && e.tagName.toLowerCase() === "input";
}
function Vv(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function Kv(e, t) {
  return e.button === 0 && // Ignore everything but left clicks
  (!t || t === "_self") && // Let browser handle "target=_blank" etc.
  !Vv(e);
}
function Xo(e = "") {
  return new URLSearchParams(
    typeof e == "string" || Array.isArray(e) || e instanceof URLSearchParams ? e : Object.keys(e).reduce((t, n) => {
      let r = e[n];
      return t.concat(
        Array.isArray(r) ? r.map((i) => [n, i]) : [[n, r]]
      );
    }, [])
  );
}
function qv(e, t) {
  let n = Xo(e);
  return t && t.forEach((r, i) => {
    n.has(i) || t.getAll(i).forEach((l) => {
      n.append(i, l);
    });
  }), n;
}
var al = null;
function Gv() {
  if (al === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), al = !1;
    } catch {
      al = !0;
    }
  return al;
}
var Yv = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function eo(e) {
  return e != null && !Yv.has(e) ? (Ye(
    !1,
    `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${xl}"`
  ), null) : e;
}
function Xv(e, t) {
  let n, r, i, l, s;
  if (Hv(e)) {
    let o = e.getAttribute("action");
    r = o ? It(o, t) : null, n = e.getAttribute("method") || Cl, i = eo(e.getAttribute("enctype")) || xl, l = new FormData(e);
  } else if (Bv(e) || Wv(e) && (e.type === "submit" || e.type === "image")) {
    let o = e.form;
    if (o == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let u = e.getAttribute("formaction") || o.getAttribute("action");
    if (r = u ? It(u, t) : null, n = e.getAttribute("formmethod") || o.getAttribute("method") || Cl, i = eo(e.getAttribute("formenctype")) || eo(o.getAttribute("enctype")) || xl, l = new FormData(o, e), !Gv()) {
      let { name: a, type: f, value: d } = e;
      if (f === "image") {
        let p = a ? `${a}.` : "";
        l.append(`${p}x`, "0"), l.append(`${p}y`, "0");
      } else a && l.append(a, d);
    }
  } else {
    if (vs(e))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    n = Cl, r = null, i = xl, s = e;
  }
  return l && i === "text/plain" && (s = l, l = void 0), { action: r, method: n.toLowerCase(), encType: i, formData: l, body: s };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function da(e, t) {
  if (e === !1 || e === null || typeof e > "u")
    throw new Error(t);
}
function Ah(e, t, n, r) {
  let i = typeof e == "string" ? new URL(
    e,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : e;
  return n ? i.pathname.endsWith("/") ? i.pathname = `${i.pathname}_.${r}` : i.pathname = `${i.pathname}.${r}` : i.pathname === "/" ? i.pathname = `_root.${r}` : t && It(i.pathname, t) === "/" ? i.pathname = `${Or(t)}/_root.${r}` : i.pathname = `${Or(i.pathname)}.${r}`, i;
}
async function Jv(e, t) {
  if (e.id in t)
    return t[e.id];
  try {
    let n = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      e.module
    );
    return t[e.id] = n, n;
  } catch (n) {
    return console.error(
      `Error loading route module \`${e.module}\`, reloading page...`
    ), console.error(n), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function Zv(e) {
  return e == null ? !1 : e.href == null ? e.rel === "preload" && typeof e.imageSrcSet == "string" && typeof e.imageSizes == "string" : typeof e.rel == "string" && typeof e.href == "string";
}
async function bv(e, t, n) {
  let r = await Promise.all(
    e.map(async (i) => {
      let l = t.routes[i.route.id];
      if (l) {
        let s = await Jv(l, n);
        return s.links ? s.links() : [];
      }
      return [];
    })
  );
  return rg(
    r.flat(1).filter(Zv).filter((i) => i.rel === "stylesheet" || i.rel === "preload").map(
      (i) => i.rel === "stylesheet" ? { ...i, rel: "prefetch", as: "style" } : { ...i, rel: "prefetch" }
    )
  );
}
function Dc(e, t, n, r, i, l) {
  let s = (u, a) => n[a] ? u.route.id !== n[a].route.id : !0, o = (u, a) => {
    var f;
    return (
      // param change, /users/123 -> /users/456
      n[a].pathname !== u.pathname || // splat param changed, which is not present in match.path
      // e.g. /files/images/avatar.jpg -> files/finances.xls
      ((f = n[a].route.path) == null ? void 0 : f.endsWith("*")) && n[a].params["*"] !== u.params["*"]
    );
  };
  return l === "assets" ? t.filter(
    (u, a) => s(u, a) || o(u, a)
  ) : l === "data" ? t.filter((u, a) => {
    var d;
    let f = r.routes[u.route.id];
    if (!f || !f.hasLoader)
      return !1;
    if (s(u, a) || o(u, a))
      return !0;
    if (u.route.shouldRevalidate) {
      let p = u.route.shouldRevalidate({
        currentUrl: new URL(
          i.pathname + i.search + i.hash,
          window.origin
        ),
        currentParams: ((d = n[0]) == null ? void 0 : d.params) || {},
        nextUrl: new URL(e, window.origin),
        nextParams: u.params,
        defaultShouldRevalidate: !0
      });
      if (typeof p == "boolean")
        return p;
    }
    return !0;
  }) : [];
}
function eg(e, t, { includeHydrateFallback: n } = {}) {
  return tg(
    e.map((r) => {
      let i = t.routes[r.route.id];
      if (!i) return [];
      let l = [i.module];
      return i.clientActionModule && (l = l.concat(i.clientActionModule)), i.clientLoaderModule && (l = l.concat(i.clientLoaderModule)), n && i.hydrateFallbackModule && (l = l.concat(i.hydrateFallbackModule)), i.imports && (l = l.concat(i.imports)), l;
    }).flat(1)
  );
}
function tg(e) {
  return [...new Set(e)];
}
function ng(e) {
  let t = {}, n = Object.keys(e).sort();
  for (let r of n)
    t[r] = e[r];
  return t;
}
function rg(e, t) {
  let n = /* @__PURE__ */ new Set();
  return new Set(t), e.reduce((r, i) => {
    let l = JSON.stringify(ng(i));
    return n.has(l) || (n.add(l), r.push({ key: l, link: i })), r;
  }, []);
}
function ha() {
  let e = v.useContext(Dr);
  return da(
    e,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), e;
}
function ig() {
  let e = v.useContext(ys);
  return da(
    e,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), e;
}
var pa = v.createContext(void 0);
pa.displayName = "FrameworkContext";
function gs() {
  let e = v.useContext(pa);
  return da(
    e,
    "You must render this element inside a <HydratedRouter> element"
  ), e;
}
function lg(e, t) {
  let n = v.useContext(pa), [r, i] = v.useState(!1), [l, s] = v.useState(!1), { onFocus: o, onBlur: u, onMouseEnter: a, onMouseLeave: f, onTouchStart: d } = t, p = v.useRef(null);
  v.useEffect(() => {
    if (e === "render" && s(!0), e === "viewport") {
      let S = (h) => {
        h.forEach((c) => {
          s(c.isIntersecting);
        });
      }, x = new IntersectionObserver(S, { threshold: 0.5 });
      return p.current && x.observe(p.current), () => {
        x.disconnect();
      };
    }
  }, [e]), v.useEffect(() => {
    if (r) {
      let S = setTimeout(() => {
        s(!0);
      }, 100);
      return () => {
        clearTimeout(S);
      };
    }
  }, [r]);
  let g = () => {
    i(!0);
  }, w = () => {
    i(!1), s(!1);
  };
  return n ? e !== "intent" ? [l, p, {}] : [
    l,
    p,
    {
      onFocus: Gr(o, g),
      onBlur: Gr(u, w),
      onMouseEnter: Gr(a, g),
      onMouseLeave: Gr(f, w),
      onTouchStart: Gr(d, g)
    }
  ] : [!1, p, {}];
}
function Gr(e, t) {
  return (n) => {
    e && e(n), n.defaultPrevented || t(n);
  };
}
function sg({ page: e, ...t }) {
  let n = vv(), { nonce: r } = gs(), { router: i } = ha(), l = v.useMemo(
    () => vh(i.routes, e, i.basename),
    [i.routes, e, i.basename]
  );
  return l ? (t.nonce == null && r && (t = { ...t, nonce: r }), n ? /* @__PURE__ */ v.createElement(ug, { page: e, matches: l, ...t }) : /* @__PURE__ */ v.createElement(ag, { page: e, matches: l, ...t })) : null;
}
function og(e) {
  let { manifest: t, routeModules: n } = gs(), [r, i] = v.useState([]);
  return v.useEffect(() => {
    let l = !1;
    return bv(e, t, n).then(
      (s) => {
        l || i(s);
      }
    ), () => {
      l = !0;
    };
  }, [e, t, n]), r;
}
function ug({
  page: e,
  matches: t,
  ...n
}) {
  let r = ot(), { future: i } = gs(), { basename: l } = ha(), s = v.useMemo(() => {
    if (e === r.pathname + r.search + r.hash)
      return [];
    let o = Ah(
      e,
      l,
      i.v8_trailingSlashAwareDataRequests,
      "rsc"
    ), u = !1, a = [];
    for (let f of t)
      typeof f.route.shouldRevalidate == "function" ? u = !0 : a.push(f.route.id);
    return u && a.length > 0 && o.searchParams.set("_routes", a.join(",")), [o.pathname + o.search];
  }, [
    l,
    i.v8_trailingSlashAwareDataRequests,
    e,
    r,
    t
  ]);
  return /* @__PURE__ */ v.createElement(v.Fragment, null, s.map((o) => /* @__PURE__ */ v.createElement("link", { key: o, rel: "prefetch", as: "fetch", href: o, ...n })));
}
function ag({
  page: e,
  matches: t,
  ...n
}) {
  let r = ot(), { future: i, manifest: l, routeModules: s } = gs(), { basename: o } = ha(), { loaderData: u, matches: a } = ig(), f = v.useMemo(
    () => Dc(
      e,
      t,
      a,
      l,
      r,
      "data"
    ),
    [e, t, a, l, r]
  ), d = v.useMemo(
    () => Dc(
      e,
      t,
      a,
      l,
      r,
      "assets"
    ),
    [e, t, a, l, r]
  ), p = v.useMemo(() => {
    if (e === r.pathname + r.search + r.hash)
      return [];
    let S = /* @__PURE__ */ new Set(), x = !1;
    if (t.forEach((c) => {
      var k;
      let m = l.routes[c.route.id];
      !m || !m.hasLoader || (!f.some((E) => E.route.id === c.route.id) && c.route.id in u && ((k = s[c.route.id]) != null && k.shouldRevalidate) || m.hasClientLoader ? x = !0 : S.add(c.route.id));
    }), S.size === 0)
      return [];
    let h = Ah(
      e,
      o,
      i.v8_trailingSlashAwareDataRequests,
      "data"
    );
    return x && S.size > 0 && h.searchParams.set(
      "_routes",
      t.filter((c) => S.has(c.route.id)).map((c) => c.route.id).join(",")
    ), [h.pathname + h.search];
  }, [
    o,
    i.v8_trailingSlashAwareDataRequests,
    u,
    r,
    l,
    f,
    t,
    e,
    s
  ]), g = v.useMemo(
    () => eg(d, l),
    [d, l]
  ), w = og(d);
  return /* @__PURE__ */ v.createElement(v.Fragment, null, p.map((S) => /* @__PURE__ */ v.createElement("link", { key: S, rel: "prefetch", as: "fetch", href: S, ...n })), g.map((S) => /* @__PURE__ */ v.createElement("link", { key: S, rel: "modulepreload", href: S, ...n })), w.map(({ key: S, link: x }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ v.createElement(
      "link",
      {
        key: S,
        nonce: n.nonce,
        ...x,
        crossOrigin: x.crossOrigin ?? n.crossOrigin
      }
    )
  )));
}
function cg(...e) {
  return (t) => {
    e.forEach((n) => {
      typeof n == "function" ? n(t) : n != null && (n.current = t);
    });
  };
}
var fg = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  fg && (window.__reactRouterVersion = // @ts-expect-error
  "7.18.4");
} catch {
}
var Uh = v.forwardRef(
  function({
    onClick: t,
    discover: n = "render",
    prefetch: r = "none",
    relative: i,
    reloadDocument: l,
    replace: s,
    mask: o,
    state: u,
    target: a,
    to: f,
    preventScrollReset: d,
    viewTransition: p,
    defaultShouldRevalidate: g,
    ...w
  }, S) {
    let { basename: x, navigator: h, useTransitions: c } = v.useContext(Xe), m = typeof f == "string" && oa.test(f), k = Ph(f, x);
    f = k.to;
    let E = xv(f, { relative: i }), R = ot(), P = null;
    if (o) {
      let ct = ua(
        o,
        [],
        R.mask ? R.mask.pathname : "/",
        !0
      );
      x !== "/" && (ct.pathname = ct.pathname === "/" ? x : lt([x, ct.pathname])), P = h.createHref(ct);
    }
    let [T, M, F] = lg(
      r,
      w
    ), ye = mg(f, {
      replace: s,
      mask: o,
      state: u,
      target: a,
      preventScrollReset: d,
      relative: i,
      viewTransition: p,
      defaultShouldRevalidate: g,
      useTransitions: c
    });
    function pn(ct) {
      t && t(ct), ct.defaultPrevented || ye(ct);
    }
    let jt = !(k.isExternal || l), Ur = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ v.createElement(
        "a",
        {
          ...w,
          ...F,
          href: (jt ? P : void 0) || k.absoluteURL || E,
          onClick: jt ? pn : t,
          ref: cg(S, M),
          target: a,
          "data-discover": !m && n === "render" ? "true" : void 0
        }
      )
    );
    return T && !m ? /* @__PURE__ */ v.createElement(v.Fragment, null, Ur, /* @__PURE__ */ v.createElement(sg, { page: E })) : Ur;
  }
);
Uh.displayName = "Link";
var dg = v.forwardRef(
  function({
    "aria-current": t = "page",
    caseSensitive: n = !1,
    className: r = "",
    end: i = !1,
    style: l,
    to: s,
    viewTransition: o,
    children: u,
    ...a
  }, f) {
    let d = Qi(s, { relative: a.relative }), p = ot(), g = v.useContext(ys), { navigator: w, basename: S } = v.useContext(Xe), x = g != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    Sg(d) && o === !0, h = w.encodeLocation ? w.encodeLocation(d).pathname : d.pathname, c = p.pathname, m = g && g.navigation && g.navigation.location ? g.navigation.location.pathname : null;
    n || (c = c.toLowerCase(), m = m ? m.toLowerCase() : null, h = h.toLowerCase()), m && S && (m = It(m, S) || m);
    const k = h !== "/" && h.endsWith("/") ? h.length - 1 : h.length;
    let E = c === h || !i && c.startsWith(h) && c.charAt(k) === "/", R = m != null && (m === h || !i && m.startsWith(h) && m.charAt(h.length) === "/"), P = {
      isActive: E,
      isPending: R,
      isTransitioning: x
    }, T = E ? t : void 0, M;
    typeof r == "function" ? M = r(P) : M = [
      r,
      E ? "active" : null,
      R ? "pending" : null,
      x ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let F = typeof l == "function" ? l(P) : l;
    return /* @__PURE__ */ v.createElement(
      Uh,
      {
        ...a,
        "aria-current": T,
        className: M,
        ref: f,
        style: F,
        to: s,
        viewTransition: o
      },
      typeof u == "function" ? u(P) : u
    );
  }
);
dg.displayName = "NavLink";
var hg = v.forwardRef(
  ({
    discover: e = "render",
    fetcherKey: t,
    navigate: n,
    reloadDocument: r,
    replace: i,
    state: l,
    method: s = Cl,
    action: o,
    onSubmit: u,
    relative: a,
    preventScrollReset: f,
    viewTransition: d,
    defaultShouldRevalidate: p,
    ...g
  }, w) => {
    let { useTransitions: S } = v.useContext(Xe), x = gg(), h = wg(o, { relative: a }), c = s.toLowerCase() === "get" ? "get" : "post", m = typeof o == "string" && oa.test(o), k = (E) => {
      if (u && u(E), E.defaultPrevented) return;
      E.preventDefault();
      let R = E.nativeEvent.submitter, P = (R == null ? void 0 : R.getAttribute("formmethod")) || s, T = () => x(R || E.currentTarget, {
        fetcherKey: t,
        method: P,
        navigate: n,
        replace: i,
        state: l,
        relative: a,
        preventScrollReset: f,
        viewTransition: d,
        defaultShouldRevalidate: p
      });
      S && n !== !1 ? v.startTransition(() => T()) : T();
    };
    return /* @__PURE__ */ v.createElement(
      "form",
      {
        ref: w,
        method: c,
        action: h,
        onSubmit: r ? u : k,
        ...g,
        "data-discover": !m && e === "render" ? "true" : void 0
      }
    );
  }
);
hg.displayName = "Form";
function pg(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function $h(e) {
  let t = v.useContext(Dr);
  return ee(t, pg(e)), t;
}
function mg(e, {
  target: t,
  replace: n,
  mask: r,
  state: i,
  preventScrollReset: l,
  relative: s,
  viewTransition: o,
  defaultShouldRevalidate: u,
  useTransitions: a
} = {}) {
  let f = zh(), d = ot(), p = Qi(e, { relative: s });
  return v.useCallback(
    (g) => {
      if (Kv(g, t)) {
        g.preventDefault();
        let w = n !== void 0 ? n : Ti(d) === Ti(p), S = () => f(e, {
          replace: w,
          mask: r,
          state: i,
          preventScrollReset: l,
          relative: s,
          viewTransition: o,
          defaultShouldRevalidate: u
        });
        a ? v.startTransition(() => S()) : S();
      }
    },
    [
      d,
      f,
      p,
      n,
      r,
      i,
      t,
      e,
      l,
      s,
      o,
      u,
      a
    ]
  );
}
function D0(e) {
  Ye(
    typeof URLSearchParams < "u",
    "You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params."
  );
  let t = v.useRef(Xo(e)), n = v.useRef(!1), r = ot(), i = v.useMemo(
    () => (
      // Only merge in the defaults if we haven't yet called setSearchParams.
      // Once we call that we want those to take precedence, otherwise you can't
      // remove a param with setSearchParams({}) if it has an initial value
      qv(
        r.search,
        n.current ? null : t.current
      )
    ),
    [r.search]
  ), l = zh(), s = v.useCallback(
    (o, u) => {
      const a = Xo(
        typeof o == "function" ? o(new URLSearchParams(i)) : o
      );
      n.current = !0, l("?" + a, u);
    },
    [l, i]
  );
  return [i, s];
}
var yg = 0, vg = () => `__${String(++yg)}__`;
function gg() {
  let { router: e } = $h(
    "useSubmit"
    /* UseSubmit */
  ), { basename: t } = v.useContext(Xe), n = Iv(), r = e.fetch, i = e.navigate;
  return v.useCallback(
    async (l, s = {}) => {
      let { action: o, method: u, encType: a, formData: f, body: d } = Xv(
        l,
        t
      );
      if (s.navigate === !1) {
        let p = s.fetcherKey || vg();
        await r(p, n, s.action || o, {
          defaultShouldRevalidate: s.defaultShouldRevalidate,
          preventScrollReset: s.preventScrollReset,
          formData: f,
          body: d,
          formMethod: s.method || u,
          formEncType: s.encType || a,
          flushSync: s.flushSync
        });
      } else
        await i(s.action || o, {
          defaultShouldRevalidate: s.defaultShouldRevalidate,
          preventScrollReset: s.preventScrollReset,
          formData: f,
          body: d,
          formMethod: s.method || u,
          formEncType: s.encType || a,
          replace: s.replace,
          state: s.state,
          fromRouteId: n,
          flushSync: s.flushSync,
          viewTransition: s.viewTransition
        });
    },
    [r, i, t, n]
  );
}
function wg(e, { relative: t } = {}) {
  let { basename: n } = v.useContext(Xe), r = v.useContext(St);
  ee(r, "useFormAction must be used inside a RouteContext");
  let [i] = r.matches.slice(-1), l = { ...Qi(e || ".", { relative: t }) }, s = ot();
  if (e == null) {
    l.search = s.search;
    let o = new URLSearchParams(l.search), u = o.getAll("index");
    if (u.some((f) => f === "")) {
      o.delete("index"), u.filter((d) => d).forEach((d) => o.append("index", d));
      let f = o.toString();
      l.search = f ? `?${f}` : "";
    }
  }
  return (!e || e === ".") && i.route.index && (l.search = l.search ? l.search.replace(/^\?/, "?index&") : "?index"), n !== "/" && (l.pathname = l.pathname === "/" ? n : lt([n, l.pathname])), Ti(l);
}
function Sg(e, { relative: t } = {}) {
  let n = v.useContext(Nh);
  ee(
    n != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: r } = $h(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), i = Qi(e, { relative: t });
  if (!n.isTransitioning)
    return !1;
  let l = It(n.currentLocation.pathname, r) || n.currentLocation.pathname, s = It(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return Jl(i.pathname, s) != null || Jl(i.pathname, l) != null;
}
const Qh = v.createContext(void 0), Bi = (e) => {
  const t = v.useContext(Qh);
  if (!t) throw new Error("No QueryClient set, use QueryClientProvider to set one");
  return t;
}, kg = ({ client: e, children: t }) => (v.useEffect(() => (e.mount(), () => {
  e.unmount();
}), [e]), /* @__PURE__ */ j.jsx(Qh.Provider, {
  value: e,
  children: t
})), Eg = {
  setTimeout: (e, t) => setTimeout(e, t),
  clearTimeout: (e) => clearTimeout(e),
  setInterval: (e, t) => setInterval(e, t),
  clearInterval: (e) => clearInterval(e)
};
var Wt, du, Kc, Cg = (Kc = class {
  constructor() {
    O(this, Wt, Eg);
    O(this, du, !1);
  }
  /**
  * `setTimeoutProvider` can be used to set a custom implementation of the
  * `setTimeout`, `clearTimeout`, `setInterval`, `clearInterval` functions,
  * called a `TimeoutProvider`.
  *
  * This may be useful if you notice event loop performance issues with
  * thousands of queries. A custom TimeoutProvider could also support timer
  * delays longer than the global `setTimeout` maximum delay value of about
  * 24 days.
  *
  * It is important to call `setTimeoutProvider` before creating a
  * QueryClient or queries, so that the same provider is used consistently
  * for all timers in the application, since different TimeoutProviders
  * cannot cancel each others' timers.
  *
  * @example
  * ```ts
  * import { timeoutManager, QueryClient } from '@tanstack/query-core'
  * import { CustomTimeoutProvider } from './CustomTimeoutProvider'
  *
  * timeoutManager.setTimeoutProvider(new CustomTimeoutProvider())
  *
  * export const queryClient = new QueryClient()
  * ```
  */
  setTimeoutProvider(e) {
    _(this, Wt, e);
  }
  /**
  * `setTimeout` schedules a callback to run after approximately `delay`
  * milliseconds, like the global `setTimeout` function. The callback can be
  * canceled with `clearTimeout`.
  *
  * It returns a timer ID, which may be a number or an object that can be
  * coerced to a number via `Symbol.toPrimitive`.
  *
  * @example
  * ```ts
  * import { timeoutManager } from '@tanstack/query-core'
  *
  * const timeoutId = timeoutManager.setTimeout(
  *   () => console.log('ran at:', new Date()),
  *   1000,
  * )
  *
  * const timeoutIdNumber: number = Number(timeoutId)
  * ```
  */
  setTimeout(e, t) {
    return y(this, Wt).setTimeout(e, t);
  }
  /**
  * `clearTimeout` cancels a timeout callback scheduled with `setTimeout`,
  * like the global `clearTimeout` function. It should be called with a
  * timer ID returned by `setTimeout`.
  *
  * @example
  * ```ts
  * import { timeoutManager } from '@tanstack/query-core'
  *
  * const timeoutId = timeoutManager.setTimeout(
  *   () => console.log('ran at:', new Date()),
  *   1000,
  * )
  *
  * timeoutManager.clearTimeout(timeoutId)
  * ```
  */
  clearTimeout(e) {
    y(this, Wt).clearTimeout(e);
  }
  /**
  * `setInterval` schedules a callback to be called approximately every
  * `delay` milliseconds, like the global `setInterval` function.
  *
  * Like `setTimeout`, it returns a timer ID, which may be a number or an
  * object that can be coerced to a number via `Symbol.toPrimitive`.
  *
  * @example
  * ```ts
  * import { timeoutManager } from '@tanstack/query-core'
  *
  * const intervalId = timeoutManager.setInterval(
  *   () => console.log('ran at:', new Date()),
  *   1000,
  * )
  * ```
  */
  setInterval(e, t) {
    return y(this, Wt).setInterval(e, t);
  }
  /**
  * `clearInterval` can be used to cancel an interval, like the global
  * `clearInterval` function. It should be called with an interval ID
  * returned by `setInterval`.
  *
  * @example
  * ```ts
  * import { timeoutManager } from '@tanstack/query-core'
  *
  * const intervalId = timeoutManager.setInterval(
  *   () => console.log('ran at:', new Date()),
  *   1000,
  * )
  *
  * timeoutManager.clearInterval(intervalId)
  * ```
  */
  clearInterval(e) {
    y(this, Wt).clearInterval(e);
  }
}, Wt = new WeakMap(), du = new WeakMap(), Kc);
const Pn = new Cg();
function xg(e) {
  setTimeout(e, 0);
}
const Pg = typeof window > "u" || "Deno" in globalThis;
function Re() {
}
function Rg(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Bh(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function Hh(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function q(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function jc(e, t) {
  const { type: n = "all", exact: r, fetchStatus: i, predicate: l, queryKey: s, stale: o } = e;
  if (s) {
    if (r) {
      if (t.queryHash !== ma(s, t.options)) return !1;
    } else if (!Fr(t.queryKey, s)) return !1;
  }
  if (n !== "all") {
    const u = t.isActive();
    if (n === "active" && !u || n === "inactive" && u) return !1;
  }
  return !(typeof o == "boolean" && t.isStale() !== o || i && i !== t.state.fetchStatus || l && !l(t));
}
function Ac(e, t) {
  const { exact: n, status: r, predicate: i, mutationKey: l } = e;
  if (l) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (Bn(t.options.mutationKey) !== Bn(l)) return !1;
    } else if (!Fr(t.options.mutationKey, l)) return !1;
  }
  return !(r && t.state.status !== r || i && !i(t));
}
function ma(e, t) {
  return ((t == null ? void 0 : t.queryKeyHashFn) || Bn)(e);
}
function Bn(e) {
  return JSON.stringify(e, (t, n) => Jo(n) ? Object.keys(n).sort().reduce((r, i) => (r[i] = n[i], r), {}) : n);
}
function Fr(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (e && t && typeof e == "object" && typeof t == "object") {
    if (Array.isArray(e) && Array.isArray(t)) {
      if (t.length > e.length) return !1;
      for (let r = 0; r < t.length; r++) if (!Fr(e[r], t[r])) return !1;
      return !0;
    }
    const n = Object.keys(t);
    for (const r of n) if (!Fr(e[r], t[r])) return !1;
    return !0;
  }
  return !1;
}
const _g = Object.prototype.hasOwnProperty;
function Wh(e, t, n = 0) {
  if (e === t) return e;
  if (n > 500) return t;
  const r = Uc(e) && Uc(t);
  if (!r && !(Jo(e) && Jo(t))) return t;
  const i = (r ? e : Object.keys(e)).length, l = r ? t : Object.keys(t), s = l.length, o = r ? new Array(s) : {};
  let u = 0;
  for (let a = 0; a < s; a++) {
    const f = r ? a : l[a], d = e[f], p = t[f];
    if (d === p) {
      o[f] = d, (r ? a < i : _g.call(e, f)) && u++;
      continue;
    }
    if (d === null || p === null || typeof d != "object" || typeof p != "object") {
      o[f] = p;
      continue;
    }
    const g = Wh(d, p, n + 1);
    o[f] = g, g === d && u++;
  }
  return i === s && u === i ? e : o;
}
function Pl(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
  for (const n in e) if (e[n] !== t[n]) return !1;
  return !0;
}
function Uc(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function Jo(e) {
  if (!$c(e)) return !1;
  const t = Object.getPrototypeOf(e), n = t == null ? void 0 : t.constructor;
  if (n === void 0) return !0;
  if (typeof n != "function") return !1;
  const r = n.prototype;
  return !(!$c(r) || !r.hasOwnProperty("isPrototypeOf") || t !== Object.prototype);
}
function $c(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function Tg(e) {
  return new Promise((t) => {
    Pn.setTimeout(t, e);
  });
}
function Zo(e, t, n) {
  return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? Wh(e, t) : t;
}
function Lg(e, t, n = 0) {
  const r = [...e, t];
  return n && r.length > n ? r.slice(1) : r;
}
function Ng(e, t, n = 0) {
  const r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r;
}
const ya = Symbol();
function Vh(e, t) {
  return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === ya ? () => Promise.reject(/* @__PURE__ */ new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn;
}
function va(e, t) {
  return typeof e == "function" ? e(...t) : !!e;
}
function Og(e, t, n) {
  let r = !1, i;
  return Object.defineProperty(e, "signal", {
    enumerable: !0,
    get: () => (i ?? (i = t()), r || (r = !0, i.aborted ? n() : i.addEventListener("abort", n, { once: !0 })), i)
  }), e;
}
let Fg = () => Pg;
const ga = () => Fg();
var jr = class {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set(), this.subscribe = this.subscribe.bind(this);
  }
  subscribe(e) {
    return this.listeners.add(e), this.onSubscribe(), () => {
      this.listeners.delete(e), this.onUnsubscribe();
    };
  }
  hasListeners() {
    return this.listeners.size > 0;
  }
  onSubscribe() {
  }
  onUnsubscribe() {
  }
}, Rn, Vt, fr, qc, Mg = (qc = class extends jr {
  constructor() {
    super();
    O(this, Rn);
    O(this, Vt);
    O(this, fr);
    _(this, fr, (t) => {
      if (typeof window < "u" && window.addEventListener) {
        const n = () => t();
        return window.addEventListener("visibilitychange", n, !1), () => {
          window.removeEventListener("visibilitychange", n);
        };
      }
    });
  }
  onSubscribe() {
    y(this, Vt) || this.setEventListener(y(this, fr));
  }
  onUnsubscribe() {
    var t;
    this.hasListeners() || ((t = y(this, Vt)) == null || t.call(this), _(this, Vt, void 0));
  }
  /**
  * `setEventListener` can be used to set a custom event listener that will
  * be used to determine the focus state. The provided `setup` function
  * receives a `setFocused` callback: call it with a `boolean` to manually
  * set the focus state, or with no arguments to re-evaluate the current
  * focus state and notify subscribers.
  *
  * @example
  * ```ts
  * import { focusManager } from '@tanstack/query-core'
  *
  * focusManager.setEventListener((handleFocus) => {
  *   const listener = () => handleFocus()
  *   // Listen to visibilitychange
  *   if (typeof window !== 'undefined' && window.addEventListener) {
  *     window.addEventListener('visibilitychange', listener, false)
  *   }
  *
  *   return () => {
  *     // Be sure to unsubscribe if a new handler is set
  *     window.removeEventListener('visibilitychange', listener)
  *   }
  * })
  * ```
  */
  setEventListener(t) {
    var n;
    _(this, fr, t), (n = y(this, Vt)) == null || n.call(this), _(this, Vt, t((r) => {
      typeof r == "boolean" ? this.setFocused(r) : this.onFocus();
    }));
  }
  /**
  * `setFocused` can be used to manually set the focus state. Set `undefined`
  * to fall back to the default focus check.
  *
  * @example
  * ```ts
  * import { focusManager } from '@tanstack/query-core'
  *
  * // Set focused
  * focusManager.setFocused(true)
  *
  * // Set unfocused
  * focusManager.setFocused(false)
  *
  * // Fallback to the default focus check
  * focusManager.setFocused(undefined)
  * ```
  */
  setFocused(t) {
    y(this, Rn) !== t && (_(this, Rn, t), this.onFocus());
  }
  /**
  * `onFocus` notifies all subscribed listeners with the current focus state.
  */
  onFocus() {
    const t = this.isFocused();
    this.listeners.forEach((n) => {
      n(t);
    });
  }
  /**
  * `isFocused` can be used to get the current focus state.
  */
  isFocused() {
    var t;
    return typeof y(this, Rn) == "boolean" ? y(this, Rn) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden";
  }
}, Rn = new WeakMap(), Vt = new WeakMap(), fr = new WeakMap(), qc);
const wa = new Mg(), zg = xg;
function Ig() {
  let e = [], t = 0, n = (o) => {
    o();
  }, r = (o) => {
    o();
  }, i = zg;
  const l = (o) => {
    t ? e.push(o) : i(() => {
      n(o);
    });
  }, s = () => {
    const o = e;
    e = [], o.length && i(() => {
      r(() => {
        o.forEach((u) => {
          n(u);
        });
      });
    });
  };
  return {
    /**
    * Batches all updates scheduled inside the passed callback.
    * This is mainly used internally to optimize query client updating.
    * Batches can be nested; the queue is only flushed once the outermost `batch` call finishes.
    * The return value of `callback` is passed through.
    */
    batch: (o) => {
      let u;
      t++;
      try {
        u = o();
      } finally {
        t--, t || s();
      }
      return u;
    },
    /**
    * All calls to the wrapped function will be batched.
    */
    batchCalls: (o) => (...u) => {
      l(() => {
        o(...u);
      });
    },
    /**
    * Schedules a function to be run on the next batch.
    * By default, the batch is run with a `setTimeout`, but this can be configured via `setScheduler`.
    */
    schedule: l,
    /**
    * Use this method to set a custom notify function.
    * This can be used to for example wrap notifications with `React.act` while running tests.
    */
    setNotifyFunction: (o) => {
      n = o;
    },
    /**
    * Use this method to set a custom function to batch notifications together into a single tick.
    * Framework adapters use this to plug in their own batching primitive, so that a single query
    * update only triggers one re-render instead of one per subscriber.
    *
    * @example
    * ```ts
    * import { notifyManager } from '@tanstack/query-core'
    * import { batch } from 'solid-js'
    *
    * notifyManager.setBatchNotifyFunction(batch)
    * ```
    */
    setBatchNotifyFunction: (o) => {
      r = o;
    },
    /**
    * Configures a custom callback that schedules when the next batch runs.
    * The default behavior is `setTimeout(callback, 0)`.
    *
    * @example
    * ```ts
    * import { notifyManager } from '@tanstack/query-core'
    *
    * // Schedule batches in the next microtask
    * notifyManager.setScheduler(queueMicrotask)
    *
    * // Schedule batches before the next frame is rendered
    * notifyManager.setScheduler(requestAnimationFrame)
    *
    * // Schedule batches some time in the future
    * notifyManager.setScheduler((cb) => setTimeout(cb, 10))
    * ```
    */
    setScheduler: (o) => {
      i = o;
    }
  };
}
const se = Ig();
var dr, Kt, hr, Gc, Dg = (Gc = class extends jr {
  constructor() {
    super();
    O(this, dr, !0);
    O(this, Kt);
    O(this, hr);
    _(this, hr, (t) => {
      if (typeof window < "u" && window.addEventListener) {
        const n = () => t(!0), r = () => t(!1);
        return window.addEventListener("online", n, !1), window.addEventListener("offline", r, !1), () => {
          window.removeEventListener("online", n), window.removeEventListener("offline", r);
        };
      }
    });
  }
  onSubscribe() {
    y(this, Kt) || this.setEventListener(y(this, hr));
  }
  onUnsubscribe() {
    var t;
    this.hasListeners() || ((t = y(this, Kt)) == null || t.call(this), _(this, Kt, void 0));
  }
  /**
  * `setEventListener` can be used to set a custom event listener that will
  * be used to determine the online state. The provided `setup` function
  * receives a `setOnline` callback that should be called with a `boolean`
  * whenever the online state changes.
  *
  * @example
  * ```ts
  * import NetInfo from '@react-native-community/netinfo'
  * import { onlineManager } from '@tanstack/query-core'
  *
  * onlineManager.setEventListener((setOnline) => {
  *   return NetInfo.addEventListener((state) => {
  *     setOnline(!!state.isConnected)
  *   })
  * })
  * ```
  */
  setEventListener(t) {
    var n;
    _(this, hr, t), (n = y(this, Kt)) == null || n.call(this), _(this, Kt, t(this.setOnline.bind(this)));
  }
  /**
  * `setOnline` can be used to manually set the online state.
  *
  * @example
  * ```ts
  * import { onlineManager } from '@tanstack/query-core'
  *
  * // Set to online
  * onlineManager.setOnline(true)
  *
  * // Set to offline
  * onlineManager.setOnline(false)
  * ```
  */
  setOnline(t) {
    y(this, dr) !== t && (_(this, dr, t), this.listeners.forEach((n) => {
      n(t);
    }));
  }
  /**
  * `isOnline` can be used to get the current online state.
  */
  isOnline() {
    return y(this, dr);
  }
}, dr = new WeakMap(), Kt = new WeakMap(), hr = new WeakMap(), Gc);
const Zl = new Dg();
function jg(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function Kh(e) {
  return (e ?? "online") === "online" ? Zl.isOnline() : !0;
}
var bo = class extends Error {
  constructor(e) {
    super("CancelledError"), this.revert = e == null ? void 0 : e.revert, this.silent = e == null ? void 0 : e.silent;
  }
};
function qh(e) {
  let t = !1, n = 0, r, i = "pending", l, s;
  const o = new Promise((c, m) => {
    l = c, s = m;
  });
  o.catch(Re);
  const u = () => i !== "pending", a = (c) => {
    var m;
    if (!u()) {
      const k = new bo(c);
      S(k), (m = e.onCancel) == null || m.call(e, k);
    }
  }, f = () => {
    t = !0;
  }, d = () => {
    t = !1;
  }, p = () => wa.isFocused() && (e.networkMode === "always" || Zl.isOnline()) && e.canRun(), g = () => Kh(e.networkMode) && e.canRun(), w = (c) => {
    u() || (r == null || r(), i = "resolved", l(c));
  }, S = (c) => {
    u() || (r == null || r(), i = "rejected", s(c));
  }, x = () => new Promise((c) => {
    var m;
    r = (k) => {
      (u() || p()) && c(k);
    }, (m = e.onPause) == null || m.call(e);
  }).then(() => {
    var c;
    r = void 0, u() || (c = e.onContinue) == null || c.call(e);
  }), h = () => {
    if (u()) return;
    let c;
    const m = n === 0 ? e.initialPromise : void 0;
    try {
      c = m ?? e.fn();
    } catch (k) {
      c = Promise.reject(k);
    }
    Promise.resolve(c).then(w).catch((k) => {
      var M;
      if (u()) return;
      const E = e.retry ?? (ga() ? 0 : 3), R = e.retryDelay ?? jg, P = typeof R == "function" ? R(n, k) : R, T = E === !0 || typeof E == "number" && n < E || typeof E == "function" && E(n, k);
      if (t || !T) {
        S(k);
        return;
      }
      n++, (M = e.onFail) == null || M.call(e, n, k), Tg(P).then(() => p() ? void 0 : x()).then(() => {
        t ? S(k) : h();
      });
    });
  };
  return {
    promise: o,
    status: () => i,
    cancel: a,
    continue: () => (r == null || r(), o),
    cancelRetry: f,
    continueRetry: d,
    canStart: g,
    start: () => (g() ? h() : x().then(h), o)
  };
}
var _n, Yc, Gh = (Yc = class {
  constructor() {
    O(this, _n);
  }
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    this.clearGcTimeout(), Bh(this.gcTime) && _(this, _n, Pn.setTimeout(() => {
      this.optionalRemove();
    }, this.gcTime));
  }
  updateGcTime(e) {
    this.gcTime = Math.max(this.gcTime || 0, e ?? (ga() ? 1 / 0 : 3e5));
  }
  clearGcTimeout() {
    y(this, _n) !== void 0 && (Pn.clearTimeout(y(this, _n)), _(this, _n, void 0));
  }
}, _n = new WeakMap(), Yc);
function Ag(e) {
  return { onFetch: (t, n) => {
    var f, d, p, g, w;
    const r = t.options, i = (p = (d = (f = t.fetchOptions) == null ? void 0 : f.meta) == null ? void 0 : d.fetchMore) == null ? void 0 : p.direction, l = ((g = t.state.data) == null ? void 0 : g.pages) || [], s = ((w = t.state.data) == null ? void 0 : w.pageParams) || [];
    let o = {
      pages: [],
      pageParams: []
    }, u = 0;
    const a = async () => {
      let S = !1;
      const x = (m) => {
        Og(m, () => t.signal, () => S = !0);
      }, h = Vh(t.options, t.fetchOptions), c = async (m, k, E) => {
        if (S) return Promise.reject(t.signal.reason);
        if (k == null && m.pages.length) return Promise.resolve(m);
        const P = (() => {
          const ye = {
            client: t.client,
            queryKey: t.queryKey,
            pageParam: k,
            direction: E ? "backward" : "forward",
            meta: t.options.meta
          };
          return x(ye), ye;
        })(), T = await h(P), { maxPages: M } = t.options, F = E ? Ng : Lg;
        return {
          pages: F(m.pages, T, M),
          pageParams: F(m.pageParams, k, M)
        };
      };
      if (i && l.length) {
        const m = i === "backward", k = m ? Ug : Qc, E = {
          pages: l,
          pageParams: s
        };
        o = await c(E, k(r, E), m);
      } else {
        const m = e ?? l.length;
        do {
          const k = u === 0 ? s[0] ?? r.initialPageParam : Qc(r, o);
          if (u > 0 && k == null) break;
          o = await c(o, k), u++;
        } while (u < m);
      }
      return o;
    };
    t.options.persister ? t.fetchFn = () => {
      var S, x;
      return (x = (S = t.options).persister) == null ? void 0 : x.call(S, a, {
        client: t.client,
        queryKey: t.queryKey,
        meta: t.options.meta,
        signal: t.signal
      }, n);
    } : t.fetchFn = a;
  } };
}
function Qc(e, { pages: t, pageParams: n }) {
  const r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function Ug(e, { pages: t, pageParams: n }) {
  var r;
  return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0;
}
var pr, Tn, mr, Be, Ln, ie, Li, Nn, be, kt, Xc, $g = (Xc = class extends Gh {
  constructor(t) {
    super();
    O(this, be);
    O(this, pr);
    O(this, Tn);
    O(this, mr);
    O(this, Be);
    O(this, Ln);
    O(this, ie);
    O(this, Li);
    O(this, Nn);
    _(this, Nn, !1), _(this, Li, t.defaultOptions), this.setOptions(t.options), this.observers = [], _(this, Ln, t.client), _(this, Be, y(this, Ln).getQueryCache()), this.queryKey = t.queryKey, this.queryHash = t.queryHash, _(this, Tn, Hc(this.options)), this.state = t.state ?? y(this, Tn), this.scheduleGc();
  }
  /**
  * The `meta` object passed in the query's options, if any.
  */
  get meta() {
    return this.options.meta;
  }
  /** @internal */
  get queryType() {
    return y(this, pr);
  }
  /**
  * The promise for the currently in-flight fetch, if the query is fetching.
  * `undefined` when the query is not fetching.
  */
  get promise() {
    var t;
    return (t = y(this, ie)) == null ? void 0 : t.promise;
  }
  /** @internal */
  setOptions(t) {
    if (this.options = {
      ...y(this, Li),
      ...t
    }, t != null && t._type && _(this, pr, t._type), this.updateGcTime(this.options.gcTime), this.state && this.state.data === void 0) {
      const n = Hc(this.options);
      n.data !== void 0 && (this.setState(Bc(n.data, n.dataUpdatedAt)), _(this, Tn, n));
    }
  }
  optionalRemove() {
    !this.observers.length && this.state.fetchStatus === "idle" && y(this, Be).remove(this);
  }
  /** @internal */
  setData(t, n) {
    const r = Zo(this.state.data, t, this.options);
    return z(this, be, kt).call(this, {
      data: r,
      type: "success",
      dataUpdatedAt: n == null ? void 0 : n.updatedAt,
      manual: n == null ? void 0 : n.manual
    }), r;
  }
  /**
  * Merges the given partial state directly into this query's state, notifying observers. Used
  * by persistence and broadcast plugins to restore a state snapshot, and by devtools to let a
  * user manually trigger a loading/error state or edit the cached data.
  */
  setState(t) {
    z(this, be, kt).call(this, {
      type: "setState",
      state: t
    });
  }
  /**
  * Cancels the query's currently in-flight fetch, if any.
  * - Returns a promise that resolves once the cancellation has settled.
  * - If no fetch is in progress, resolves immediately.
  *
  * @example
  * ```ts
  * await query.cancel()
  * ```
  */
  cancel(t) {
    var r, i;
    const n = (r = y(this, ie)) == null ? void 0 : r.promise;
    return (i = y(this, ie)) == null || i.cancel(t), n ? n.then(Re).catch(Re) : Promise.resolve();
  }
  /**
  * Clears the query's garbage collection timeout and silently cancels any
  * in-flight fetch. Called by `QueryCache` when the query is removed from
  * the cache.
  *
  * @see {@link Query#cancel}
  */
  destroy() {
    super.destroy(), this.cancel({ silent: !0 });
  }
  /** @internal */
  get resetState() {
    return y(this, Tn);
  }
  /**
  * Resets the query back to its initial state (the state it had when it was
  * first created, e.g. any `initialData`), destroying it first to cancel any
  * in-flight fetch.
  */
  reset() {
    this.destroy(), this.setState(this.resetState);
  }
  /**
  * Returns `true` if the query has at least one observer for which `enabled`
  * does not resolve to `false`.
  */
  isActive() {
    return this.observers.some((t) => q(t.options.enabled, this) !== !1);
  }
  /**
  * Returns `true` if the query is disabled, meaning it will not fetch
  * automatically.
  * - If the query has observers, it is disabled when none of them are active
  *   (see `isActive`).
  * - If the query has no observers, it is disabled when its `queryFn` is
  *   `skipToken` or it has never been fetched.
  */
  isDisabled() {
    return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === ya || !this.isFetched();
  }
  /**
  * Returns `true` if the query has been fetched, i.e. it has resolved with
  * either data or an error at least once.
  */
  isFetched() {
    return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
  }
  /**
  * Returns `true` if the query has at least one observer configured with
  * `staleTime: 'static'`, meaning it is treated as never stale.
  */
  isStatic() {
    return this.getObserversCount() > 0 ? this.observers.some((t) => q(t.options.staleTime, this) === "static") : !1;
  }
  /**
  * Returns `true` if the query is stale.
  * - If the query has observers, defers to whether any observer's current
  *   result reports `isStale` (which accounts for each observer's own
  *   `staleTime` and `enabled` state).
  * - If the query has no observers, it is considered stale when it has no
  *   data or has been invalidated.
  *
  * @see {@link Query#isStaleByTime}
  * @example
  * ```ts
  * if (query.isStale()) {
  *   // refetch or otherwise treat the cached data as outdated
  * }
  * ```
  */
  isStale() {
    return this.getObserversCount() > 0 ? this.observers.some((t) => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated;
  }
  /**
  * Returns `true` if the query's data is stale relative to the given
  * `staleTime` (defaults to `0`).
  * - A query with no data is always stale.
  * - `staleTime: 'static'` is never stale.
  * - An invalidated query is always stale.
  * - Otherwise, staleness is based on elapsed time since `dataUpdatedAt`.
  *
  * @see {@link Query#isStale}
  * @example
  * ```ts
  * const isStale = query.isStaleByTime(1000 * 60)
  * ```
  */
  isStaleByTime(t = 0) {
    return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !Hh(this.state.dataUpdatedAt, t);
  }
  /** @internal */
  onFocus() {
    var t, n;
    (t = this.observers.find((r) => r.shouldFetchOnWindowFocus())) == null || t.refetch({ cancelRefetch: !1 }), (n = y(this, ie)) == null || n.continue();
  }
  /** @internal */
  onOnline() {
    var t, n;
    (t = this.observers.find((r) => r.shouldFetchOnReconnect())) == null || t.refetch({ cancelRefetch: !1 }), (n = y(this, ie)) == null || n.continue();
  }
  /** @internal */
  addObserver(t) {
    this.observers.includes(t) || (this.observers.push(t), this.clearGcTimeout(), y(this, Be).notify({
      type: "observerAdded",
      query: this,
      observer: t
    }));
  }
  /** @internal */
  removeObserver(t) {
    const n = this.observers.indexOf(t);
    n !== -1 && (this.observers.splice(n, 1), this.observers.length || (y(this, ie) && (y(this, Nn) || this.state.fetchStatus === "paused" && this.state.status === "pending" ? y(this, ie).cancel({ revert: !0 }) : y(this, ie).cancelRetry()), this.scheduleGc()), y(this, Be).notify({
      type: "observerRemoved",
      query: this,
      observer: t
    }));
  }
  /**
  * Returns the number of observers currently subscribed to this query.
  *
  * @example
  * ```ts
  * if (query.getObserversCount() === 0) {
  *   // no component is currently watching this query
  * }
  * ```
  */
  getObserversCount() {
    return this.observers.length;
  }
  /**
  * Marks the query as invalidated, unless it is already invalidated. This
  * updates `state.isInvalidated` and notifies observers, but does not by
  * itself trigger a refetch.
  *
  * @example
  * ```ts
  * query.invalidate()
  * ```
  */
  invalidate() {
    this.state.isInvalidated || z(this, be, kt).call(this, { type: "invalidate" });
  }
  /**
  * Fetches the query, i.e. runs its `queryFn` (through any configured
  * retryer/behavior) and updates the query's state with the result.
  * - If a fetch is already in flight, returns its promise instead of
  *   starting a new one, unless `fetchOptions.cancelRefetch` is set and the
  *   query already has data, in which case the current fetch is silently
  *   cancelled first.
  * - If `options` is passed, it replaces the query's current options
  *   before fetching.
  */
  async fetch(t, n) {
    var a, f, d, p, g, w, S, x, h, c, m, k;
    if (this.state.fetchStatus !== "idle" && ((a = y(this, ie)) == null ? void 0 : a.status()) !== "rejected") {
      if (this.state.data !== void 0 && (n != null && n.cancelRefetch)) this.cancel({ silent: !0 });
      else if (y(this, ie))
        return y(this, ie).continueRetry(), y(this, ie).promise;
    }
    if (t && this.setOptions(t), !this.options.queryFn) {
      const E = this.observers.find((R) => R.options.queryFn);
      E && this.setOptions(E.options);
    }
    const r = new AbortController(), i = (E) => {
      Object.defineProperty(E, "signal", {
        enumerable: !0,
        get: () => (_(this, Nn, !0), r.signal)
      });
    }, l = () => {
      const E = Vh(this.options, n), P = (() => {
        const T = {
          client: y(this, Ln),
          queryKey: this.queryKey,
          meta: this.meta
        };
        return i(T), T;
      })();
      return _(this, Nn, !1), this.options.persister ? this.options.persister(E, P, this) : E(P);
    }, o = (() => {
      const E = {
        fetchOptions: n,
        options: this.options,
        queryKey: this.queryKey,
        client: y(this, Ln),
        state: this.state,
        fetchFn: l
      };
      return i(E), E;
    })();
    (f = y(this, pr) === "infinite" ? Ag(this.options.pages) : this.options.behavior) == null || f.onFetch(o, this), _(this, mr, this.state), (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((d = o.fetchOptions) == null ? void 0 : d.meta)) && z(this, be, kt).call(this, {
      type: "fetch",
      meta: (p = o.fetchOptions) == null ? void 0 : p.meta
    });
    const u = _(this, ie, qh({
      initialPromise: n == null ? void 0 : n.initialPromise,
      fn: o.fetchFn,
      onCancel: (E) => {
        E instanceof bo && E.revert && this.setState({
          ...y(this, mr),
          fetchStatus: "idle"
        }), r.abort();
      },
      onFail: (E, R) => {
        z(this, be, kt).call(this, {
          type: "failed",
          failureCount: E,
          error: R
        });
      },
      onPause: () => {
        z(this, be, kt).call(this, { type: "pause" });
      },
      onContinue: () => {
        z(this, be, kt).call(this, { type: "continue" });
      },
      retry: o.options.retry,
      retryDelay: o.options.retryDelay,
      networkMode: o.options.networkMode,
      canRun: () => !0
    }));
    try {
      const E = await u.start();
      if (E === void 0)
        throw new Error(`${this.queryHash} data is undefined`);
      return this.setData(E), (w = (g = y(this, Be).config).onSuccess) == null || w.call(g, E, this), (x = (S = y(this, Be).config).onSettled) == null || x.call(S, E, this.state.error, this), E;
    } catch (E) {
      if (E instanceof bo) {
        if (E.silent) return y(this, ie).promise;
        if (E.revert) {
          if (this.state.data === void 0) throw E;
          return this.state.data;
        }
      }
      throw z(this, be, kt).call(this, {
        type: "error",
        error: E
      }), (c = (h = y(this, Be).config).onError) == null || c.call(h, E, this), (k = (m = y(this, Be).config).onSettled) == null || k.call(m, this.state.data, E, this), E;
    } finally {
      y(this, ie) === u && _(this, ie, void 0), this.scheduleGc();
    }
  }
}, pr = new WeakMap(), Tn = new WeakMap(), mr = new WeakMap(), Be = new WeakMap(), Ln = new WeakMap(), ie = new WeakMap(), Li = new WeakMap(), Nn = new WeakMap(), be = new WeakSet(), kt = function(t) {
  const n = (r) => {
    switch (t.type) {
      case "failed":
        return {
          ...r,
          fetchFailureCount: t.failureCount,
          fetchFailureReason: t.error
        };
      case "pause":
        return {
          ...r,
          fetchStatus: "paused"
        };
      case "continue":
        return {
          ...r,
          fetchStatus: "fetching"
        };
      case "fetch":
        return {
          ...r,
          ...Yh(r.data, this.options),
          fetchMeta: t.meta ?? null
        };
      case "success":
        const i = {
          ...r,
          ...Bc(t.data, t.dataUpdatedAt),
          dataUpdateCount: r.dataUpdateCount + 1,
          ...!t.manual && {
            fetchStatus: "idle",
            fetchFailureCount: 0,
            fetchFailureReason: null
          }
        };
        return _(this, mr, t.manual ? i : void 0), i;
      case "error":
        const l = t.error;
        return {
          ...r,
          error: l,
          errorUpdateCount: r.errorUpdateCount + 1,
          errorUpdatedAt: Date.now(),
          fetchFailureCount: r.fetchFailureCount + 1,
          fetchFailureReason: l,
          fetchStatus: "idle",
          status: "error",
          isInvalidated: !0
        };
      case "invalidate":
        return {
          ...r,
          isInvalidated: !0
        };
      case "setState":
        return {
          ...r,
          ...t.state
        };
    }
  };
  this.state = n(this.state), se.batch(() => {
    this.observers.slice().forEach((r) => {
      r.onQueryUpdate();
    }), y(this, Be).notify({
      query: this,
      type: "updated",
      action: t
    });
  });
}, Xc);
function Yh(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: Kh(t.networkMode) ? "fetching" : "paused",
    ...e === void 0 && {
      error: null,
      status: "pending"
    }
  };
}
function Bc(e, t) {
  return {
    data: e,
    dataUpdatedAt: t ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: "success"
  };
}
function Hc(e) {
  const t = typeof e.initialData == "function" ? e.initialData() : e.initialData, n = t !== void 0, r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? r ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? "success" : "pending",
    fetchStatus: "idle"
  };
}
var Ce, U, Ni, xe, On, yr, xt, Oi, vr, gr, Fn, Mn, qt, wr, B, ei, eu, tu, nu, ru, iu, lu, su, ou, Jc, Qg = (Jc = class extends jr {
  constructor(t, n) {
    super();
    O(this, B);
    O(this, Ce);
    O(this, U);
    O(this, Ni);
    O(this, xe);
    O(this, On);
    O(this, yr);
    O(this, xt);
    O(this, Oi);
    O(this, vr);
    O(this, gr);
    O(this, Fn);
    O(this, Mn);
    O(this, qt);
    O(this, wr, /* @__PURE__ */ new Set());
    this.options = n, _(this, Ce, t), _(this, xt, null), this.bindMethods(), this.setOptions(n);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    this.listeners.size === 1 && (y(this, U).addObserver(this), Wc(y(this, U), this.options) ? z(this, B, ei).call(this) : this.updateResult(), z(this, B, iu).call(this));
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  /**
  * Returns whether the observed query is currently stale and configured
  * (via the `refetchOnReconnect` option) to refetch when the network
  * reconnects.
  */
  shouldFetchOnReconnect() {
    return uu(y(this, U), this.options, this.options.refetchOnReconnect);
  }
  /**
  * Returns whether the observed query is currently stale and configured
  * (via the `refetchOnWindowFocus` option) to refetch when the window
  * regains focus.
  */
  shouldFetchOnWindowFocus() {
    return uu(y(this, U), this.options, this.options.refetchOnWindowFocus);
  }
  /**
  * Stops observing the current query: clears all listeners, cancels the
  * stale and refetch-interval timers, and removes this observer from the
  * query it was observing.
  */
  destroy() {
    this.listeners = /* @__PURE__ */ new Set(), z(this, B, lu).call(this), z(this, B, su).call(this), y(this, U).removeObserver(this);
  }
  /**
  * Updates the observer's options. This will re-resolve the query being
  * observed (switching to a different query if the `queryKey` changed),
  * trigger a fetch if the new options require one and the observer has
  * subscribers, recompute the current result, and reschedule the stale and
  * refetch-interval timers as needed.
  *
  * @example
  * ```ts
  * observer.setOptions({ queryKey: ['posts', 1], queryFn: () => fetchPost(1) })
  * // later: switch to a different query, reusing the same observer
  * observer.setOptions({ queryKey: ['posts', 2], queryFn: () => fetchPost(2) })
  * ```
  */
  setOptions(t) {
    const n = this.options, r = y(this, U);
    if (this.options = y(this, Ce).defaultQueryOptions(t), this.options.enabled !== void 0 && typeof this.options.enabled != "boolean" && typeof this.options.enabled != "function" && typeof q(this.options.enabled, y(this, U)) != "boolean") throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
    z(this, B, ou).call(this), y(this, U).setOptions(this.options), n._defaulted && !Pl(this.options, n) && y(this, Ce).getQueryCache().notify({
      type: "observerOptionsUpdated",
      query: y(this, U),
      observer: this
    });
    const i = this.hasListeners();
    i && Vc(y(this, U), r, this.options, n) && z(this, B, ei).call(this), this.updateResult(), i && (y(this, U) !== r || q(this.options.enabled, y(this, U)) !== q(n.enabled, y(this, U)) || q(this.options.staleTime, y(this, U)) !== q(n.staleTime, y(this, U))) && z(this, B, tu).call(this);
    const l = z(this, B, nu).call(this);
    i && (y(this, U) !== r || q(this.options.enabled, y(this, U)) !== q(n.enabled, y(this, U)) || l !== y(this, qt)) && z(this, B, ru).call(this, l);
  }
  /**
  * Computes the result the observer would produce for the given (already-defaulted) options
  * right now, building the underlying `Query` if it doesn't exist yet, without waiting for a
  * subscription callback. Called by framework adapters on every render (e.g. `useQuery`) so the
  * returned value is available synchronously, ahead of `setOptions` triggering an actual fetch.
  */
  getOptimisticResult(t) {
    const n = y(this, Ce).getQueryCache().build(y(this, Ce), t), r = this.createResult(n, t);
    return Pl(this.getCurrentResult(), r) || (_(this, xe, r), _(this, yr, this.options), _(this, On, y(this, U).state)), r;
  }
  /**
  * Returns the most recently computed `QueryObserverResult` for the
  * observed query. This is a point-in-time read; to be notified of updates
  * as they happen, subscribe to the observer instead (its inherited
  * `subscribe` method).
  *
  * @example
  * ```ts
  * const result = observer.getCurrentResult()
  * console.log(result.status, result.data)
  * ```
  */
  getCurrentResult() {
    return y(this, xe);
  }
  /**
  * Wraps a `QueryObserverResult` in a `Proxy` that records which properties are read, via
  * {@link QueryObserver#trackProp} (and an optional `onPropTracked` callback). Used by framework
  * adapters when `notifyOnChangeProps` is not set, to implement its default "only re-render on
  * properties you actually read" behavior.
  */
  trackResult(t, n) {
    return new Proxy(t, { get: (r, i) => (this.trackProp(i), n == null || n(i), Reflect.get(r, i)) });
  }
  /**
  * Records that the given `QueryObserverResult` property was read, so a subsequent update only
  * notifies this observer if a tracked property actually changed. Normally called indirectly via
  * {@link QueryObserver#trackResult}'s proxy; exposed directly for adapters that track property
  * access themselves (e.g. through their own reactivity system) instead of via the proxy.
  */
  trackProp(t) {
    y(this, wr).add(t);
  }
  /**
  * Returns the `Query` instance this observer is currently observing.
  */
  getCurrentQuery() {
    return y(this, U);
  }
  /**
  * Refetches the observed query and returns a promise that resolves with
  * the resulting `QueryObserverResult`.
  *
  * @example
  * ```ts
  * const result = await observer.refetch({ cancelRefetch: false })
  * console.log(result.data)
  * ```
  */
  refetch({ ...t } = {}) {
    return this.fetch({ ...t });
  }
  /**
  * Fetches a query defined by the given options without affecting this
  * observer's own tracked query or result, and returns a promise that
  * resolves with the `QueryObserverResult` for that fetch. This is useful
  * for prefetching data that another observer (e.g. a query about to be
  * navigated to) will need, ahead of time.
  *
  * @example
  * ```ts
  * const result = await observer.fetchOptimistic({
  *   queryKey: ['posts', 2],
  *   queryFn: () => fetchPost(2),
  * })
  * console.log(result.data)
  * ```
  */
  fetchOptimistic(t) {
    const n = y(this, Ce).defaultQueryOptions(t), r = y(this, Ce).getQueryCache().build(y(this, Ce), n);
    let i = () => {
    }, l;
    const s = new Promise((o) => {
      l = o, i = y(this, Ce).getQueryCache().subscribe((u) => {
        u.type === "updated" && u.query.queryHash === r.queryHash && r.state.data !== void 0 && (i(), o(this.createResult(r, n)));
      });
    });
    return Promise.race([r.fetch().then(() => {
      const o = this.createResult(r, n);
      return l == null || l(o), o;
    }).finally(() => {
      i();
    }), s]);
  }
  fetch(t) {
    return z(this, B, ei).call(this, {
      ...t,
      cancelRefetch: t.cancelRefetch ?? !0
    }).then(() => (this.updateResult(), y(this, xe)));
  }
  createResult(t, n) {
    var R;
    const r = y(this, U), i = this.options, l = y(this, xe), s = y(this, On), o = y(this, yr), u = t !== r ? t.state : y(this, Ni), { state: a } = t;
    let f = { ...a }, d = !1, p;
    if (n._optimisticResults) {
      const P = this.hasListeners(), T = !P && Wc(t, n), M = P && Vc(t, r, n, i);
      (T || M) && (f = {
        ...f,
        ...Yh(a.data, t.options)
      }), n._optimisticResults === "isRestoring" && (f.fetchStatus = "idle");
    }
    let { error: g, errorUpdatedAt: w, status: S } = f;
    p = f.data;
    let x = !1;
    if (n.placeholderData !== void 0 && p === void 0 && S === "pending") {
      let P;
      l != null && l.isPlaceholderData && n.placeholderData === (o == null ? void 0 : o.placeholderData) ? (P = l.data, x = !0) : P = typeof n.placeholderData == "function" ? n.placeholderData((R = y(this, gr)) == null ? void 0 : R.state.data, y(this, gr)) : n.placeholderData, P !== void 0 && (S = "success", p = Zo(l == null ? void 0 : l.data, P, n), d = !0);
    }
    if (n.select && p !== void 0 && !x)
      if (l && p === (s == null ? void 0 : s.data) && n.select === y(this, Oi)) p = y(this, vr);
      else try {
        _(this, Oi, n.select), p = n.select(p), p = Zo(l == null ? void 0 : l.data, p, n), _(this, vr, p), _(this, xt, null);
      } catch (P) {
        _(this, xt, P);
      }
    else p === void 0 && _(this, xt, null);
    y(this, xt) && (g = y(this, xt), p = y(this, vr), w = Date.now(), S = "error", d = !1);
    const h = f.fetchStatus === "fetching", c = S === "pending", m = S === "error", k = c && h, E = p !== void 0;
    return {
      status: S,
      fetchStatus: f.fetchStatus,
      isPending: c,
      isSuccess: S === "success",
      isError: m,
      isInitialLoading: k,
      isLoading: k,
      data: p,
      dataUpdatedAt: f.dataUpdatedAt,
      error: g,
      errorUpdatedAt: w,
      failureCount: f.fetchFailureCount,
      failureReason: f.fetchFailureReason,
      errorUpdateCount: f.errorUpdateCount,
      isFetched: t.isFetched(),
      isFetchedAfterMount: f.dataUpdateCount > u.dataUpdateCount || f.errorUpdateCount > u.errorUpdateCount,
      isFetching: h,
      isRefetching: h && !c,
      isLoadingError: m && !E,
      isPaused: f.fetchStatus === "paused",
      isPlaceholderData: d,
      isRefetchError: m && E,
      isStale: Sa(t, n),
      refetch: this.refetch,
      isEnabled: q(n.enabled, t) !== !1
    };
  }
  /**
  * Recomputes and stores the current result from the current query/options, notifying listeners
  * if it changed. Framework adapters call this right after subscribing to make sure no query
  * update was missed in the gap between creating the observer and subscribing to it.
  */
  updateResult() {
    const t = y(this, xe), n = this.createResult(y(this, U), this.options);
    if (_(this, On, y(this, U).state), _(this, yr, this.options), y(this, On).data !== void 0 && _(this, gr, y(this, U)), Pl(n, t)) return;
    _(this, xe, n);
    const i = (() => {
      if (!t) return !0;
      const { notifyOnChangeProps: l } = this.options, s = typeof l == "function" ? l() : l;
      if (s === "all" || !s && !y(this, wr).size) return !0;
      const o = new Set(s ?? y(this, wr));
      return this.options.throwOnError && o.add("error"), Object.keys(y(this, xe)).some((u) => {
        const a = u;
        return y(this, xe)[a] !== t[a] && o.has(a);
      });
    })();
    se.batch(() => {
      i && this.listeners.forEach((l) => {
        l(y(this, xe));
      }), y(this, Ce).getQueryCache().notify({
        query: y(this, U),
        type: "observerResultsUpdated"
      });
    });
  }
  /** @internal */
  onQueryUpdate() {
    this.updateResult(), this.hasListeners() && z(this, B, iu).call(this);
  }
}, Ce = new WeakMap(), U = new WeakMap(), Ni = new WeakMap(), xe = new WeakMap(), On = new WeakMap(), yr = new WeakMap(), xt = new WeakMap(), Oi = new WeakMap(), vr = new WeakMap(), gr = new WeakMap(), Fn = new WeakMap(), Mn = new WeakMap(), qt = new WeakMap(), wr = new WeakMap(), B = new WeakSet(), ei = function(t) {
  z(this, B, ou).call(this);
  let n = y(this, U).fetch(this.options, t);
  return t != null && t.throwOnError || (n = n.catch(Re)), n;
}, eu = function(t) {
  return !ga() && q(this.options.enabled, y(this, U)) !== !1 && Bh(t);
}, tu = function() {
  z(this, B, lu).call(this);
  const t = q(this.options.staleTime, y(this, U));
  if (y(this, xe).isStale || !z(this, B, eu).call(this, t)) return;
  const n = Hh(y(this, xe).dataUpdatedAt, t) + 1;
  _(this, Fn, Pn.setTimeout(() => {
    y(this, xe).isStale || this.updateResult();
  }, n));
}, nu = function() {
  return q(this.options.refetchInterval, y(this, U)) ?? !1;
}, ru = function(t) {
  z(this, B, su).call(this), _(this, qt, t), !(y(this, qt) === 0 || !z(this, B, eu).call(this, y(this, qt))) && _(this, Mn, Pn.setInterval(() => {
    (this.options.refetchIntervalInBackground || wa.isFocused()) && z(this, B, ei).call(this);
  }, y(this, qt)));
}, iu = function() {
  z(this, B, tu).call(this), z(this, B, ru).call(this, z(this, B, nu).call(this));
}, lu = function() {
  y(this, Fn) !== void 0 && (Pn.clearTimeout(y(this, Fn)), _(this, Fn, void 0));
}, su = function() {
  y(this, Mn) !== void 0 && (Pn.clearInterval(y(this, Mn)), _(this, Mn, void 0));
}, ou = function() {
  const t = y(this, Ce).getQueryCache().build(y(this, Ce), this.options);
  if (t === y(this, U)) return;
  const n = y(this, U);
  _(this, U, t), _(this, Ni, t.state), this.hasListeners() && (n == null || n.removeObserver(this), t.addObserver(this));
}, Jc);
function Bg(e, t) {
  return q(t.enabled, e) !== !1 && e.state.data === void 0 && !(e.state.status === "error" && q(t.retryOnMount, e) === !1);
}
function Wc(e, t) {
  return Bg(e, t) || e.state.data !== void 0 && uu(e, t, t.refetchOnMount);
}
function uu(e, t, n) {
  if (q(t.enabled, e) !== !1 && q(t.staleTime, e) !== "static") {
    const r = q(n, e);
    return r === "always" || r !== !1 && Sa(e, t);
  }
  return !1;
}
function Vc(e, t, n, r) {
  return (e !== t || q(r.enabled, e) === !1) && (!n.suspense || e.state.status !== "error") && Sa(e, n);
}
function Sa(e, t) {
  return q(t.enabled, e) !== !1 && e.isStaleByTime(q(t.staleTime, e));
}
var Fi, ht, we, zn, pt, Ut, Zc, Hg = (Zc = class extends Gh {
  constructor(t) {
    super();
    O(this, pt);
    O(this, Fi);
    O(this, ht);
    O(this, we);
    O(this, zn);
    _(this, Fi, t.client), this.mutationId = t.mutationId, _(this, we, t.mutationCache), _(this, ht, []), this.state = t.state || Xh(), this.setOptions(t.options), this.scheduleGc();
  }
  /** @internal */
  setOptions(t) {
    this.options = t, this.updateGcTime(this.options.gcTime);
  }
  /**
  * The `meta` object passed in the mutation's options, if any.
  */
  get meta() {
    return this.options.meta;
  }
  /** @internal */
  addObserver(t) {
    y(this, ht).includes(t) || (y(this, ht).push(t), this.clearGcTimeout(), y(this, we).notify({
      type: "observerAdded",
      mutation: this,
      observer: t
    }));
  }
  /** @internal */
  removeObserver(t) {
    _(this, ht, y(this, ht).filter((n) => n !== t)), this.scheduleGc(), y(this, we).notify({
      type: "observerRemoved",
      mutation: this,
      observer: t
    });
  }
  optionalRemove() {
    y(this, ht).length || (this.state.status === "pending" ? this.scheduleGc() : y(this, we).remove(this));
  }
  /**
  * Resumes a mutation that is currently paused or was restored from a
  * dehydrated, still-`pending` state.
  *
  * - If this mutation has an active retryer (it paused mid-attempt, e.g. due
  *   to the network mode or scope-based queuing), its retryer is resumed.
  * - Otherwise, if the mutation's status is still `pending` (e.g. it was
  *   dehydrated while an attempt was in flight and never got a retryer in
  *   this instance), `execute` is called again with the last known variables.
  * - Otherwise the mutation has already settled and this resolves immediately
  *   without running anything again.
  *
  * @example
  * ```ts
  * // typically driven by reconnect handling, e.g. queryClient.resumePausedMutations()
  * const mutation = mutationCache.find({ mutationKey: ['addPost'] })
  * await mutation?.continue()
  * ```
  *
  * @see {@link Mutation#execute}
  */
  continue() {
    var t;
    return ((t = y(this, zn)) == null ? void 0 : t.continue()) ?? (this.state.status === "pending" ? this.execute(this.state.variables) : Promise.resolve());
  }
  /**
  * Runs the mutation function for the given variables through a retryer, and
  * drives the mutation's state and lifecycle callbacks through to settlement.
  *
  * If this mutation's state is already `pending` when `execute` is called
  * (i.e. it was restored, still in-flight, from a dehydrated state), the
  * `onMutate` step is skipped and a `continue` action is dispatched to
  * unpause it; otherwise a `pending` action is dispatched first, then the
  * mutation cache's `onMutate` and the mutation's own `onMutate` option are
  * awaited in that order, and the resulting context is stored.
  *
  * The mutation function is then run (subject to `retry`/`retryDelay`/
  * `networkMode`, and to the mutation cache's scope-based serialization).
  * On success, the cache's `onSuccess`/`onSettled` callbacks run before the
  * mutation's own `onSuccess`/`onSettled` options, a `success` action is
  * dispatched, and the resolved data is returned. On failure, the same
  * cache-then-option ordering is used for `onError`/`onSettled`, but each of
  * those four callbacks is individually caught so that a throwing callback
  * cannot mask the original error; an `error` action is then dispatched and
  * the original error is re-thrown.
  *
  * @example
  * ```ts
  * // Called internally by `MutationObserver.mutate` and `Mutation.continue` —
  * // applications normally trigger mutations through those, not this method.
  * const data = await mutation.execute(variables)
  * ```
  *
  * @see {@link Mutation#continue}
  */
  async execute(t) {
    var o, u, a, f, d, p, g, w, S, x, h, c, m, k, E, R, P, T;
    const n = () => {
      z(this, pt, Ut).call(this, { type: "continue" });
    }, r = {
      client: y(this, Fi),
      meta: this.options.meta,
      mutationKey: this.options.mutationKey
    }, i = _(this, zn, qh({
      fn: () => this.options.mutationFn ? this.options.mutationFn(t, r) : Promise.reject(/* @__PURE__ */ new Error("No mutationFn found")),
      onFail: (M, F) => {
        z(this, pt, Ut).call(this, {
          type: "failed",
          failureCount: M,
          error: F
        });
      },
      onPause: () => {
        z(this, pt, Ut).call(this, { type: "pause" });
      },
      onContinue: n,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => y(this, we).canRun(this)
    })), l = this.state.status === "pending", s = !i.canStart();
    try {
      if (l) n();
      else {
        z(this, pt, Ut).call(this, {
          type: "pending",
          variables: t,
          isPaused: s
        }), y(this, we).config.onMutate && await y(this, we).config.onMutate(t, this, r);
        const F = await ((u = (o = this.options).onMutate) == null ? void 0 : u.call(o, t, r));
        F !== this.state.context && z(this, pt, Ut).call(this, {
          type: "pending",
          context: F,
          variables: t,
          isPaused: s
        });
      }
      const M = await i.start();
      return await ((f = (a = y(this, we).config).onSuccess) == null ? void 0 : f.call(a, M, t, this.state.context, this, r)), await ((p = (d = this.options).onSuccess) == null ? void 0 : p.call(d, M, t, this.state.context, r)), await ((w = (g = y(this, we).config).onSettled) == null ? void 0 : w.call(g, M, null, this.state.variables, this.state.context, this, r)), await ((x = (S = this.options).onSettled) == null ? void 0 : x.call(S, M, null, t, this.state.context, r)), z(this, pt, Ut).call(this, {
        type: "success",
        data: M
      }), M;
    } catch (M) {
      try {
        await ((c = (h = y(this, we).config).onError) == null ? void 0 : c.call(h, M, t, this.state.context, this, r));
      } catch (F) {
        Promise.reject(F);
      }
      try {
        await ((k = (m = this.options).onError) == null ? void 0 : k.call(m, M, t, this.state.context, r));
      } catch (F) {
        Promise.reject(F);
      }
      try {
        await ((R = (E = y(this, we).config).onSettled) == null ? void 0 : R.call(E, void 0, M, this.state.variables, this.state.context, this, r));
      } catch (F) {
        Promise.reject(F);
      }
      try {
        await ((T = (P = this.options).onSettled) == null ? void 0 : T.call(P, void 0, M, t, this.state.context, r));
      } catch (F) {
        Promise.reject(F);
      }
      throw z(this, pt, Ut).call(this, {
        type: "error",
        error: M
      }), M;
    } finally {
      y(this, zn) === i && _(this, zn, void 0), y(this, we).runNext(this);
    }
  }
}, Fi = new WeakMap(), ht = new WeakMap(), we = new WeakMap(), zn = new WeakMap(), pt = new WeakSet(), Ut = function(t) {
  const n = (r) => {
    switch (t.type) {
      case "failed":
        return {
          ...r,
          failureCount: t.failureCount,
          failureReason: t.error
        };
      case "pause":
        return {
          ...r,
          isPaused: !0
        };
      case "continue":
        return {
          ...r,
          isPaused: !1
        };
      case "pending":
        return {
          ...r,
          context: t.context,
          data: void 0,
          failureCount: 0,
          failureReason: null,
          error: null,
          isPaused: t.isPaused,
          status: "pending",
          variables: t.variables,
          submittedAt: Date.now()
        };
      case "success":
        return {
          ...r,
          data: t.data,
          failureCount: 0,
          failureReason: null,
          error: null,
          status: "success",
          isPaused: !1
        };
      case "error":
        return {
          ...r,
          data: void 0,
          error: t.error,
          failureCount: r.failureCount + 1,
          failureReason: t.error,
          isPaused: !1,
          status: "error"
        };
    }
  };
  this.state = n(this.state), se.batch(() => {
    y(this, ht).forEach((r) => {
      r.onMutationUpdate(t);
    }), y(this, we).notify({
      mutation: this,
      type: "updated",
      action: t
    });
  });
}, Zc);
function Xh() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0
  };
}
var Pt, et, Mi, bc, Wg = (bc = class extends jr {
  constructor(t = {}) {
    super();
    O(this, Pt);
    O(this, et);
    O(this, Mi);
    this.config = t, _(this, Pt, /* @__PURE__ */ new Set()), _(this, et, /* @__PURE__ */ new Map()), _(this, Mi, 0);
  }
  /** @internal */
  build(t, n, r) {
    const i = new Hg({
      client: t,
      mutationCache: this,
      mutationId: ++Vi(this, Mi)._,
      options: t.defaultMutationOptions(n),
      state: r
    });
    return this.add(i), i;
  }
  /** @internal */
  add(t) {
    y(this, Pt).add(t);
    const n = cl(t);
    if (typeof n == "string") {
      const r = y(this, et).get(n);
      r ? r.push(t) : y(this, et).set(n, [t]);
    }
    this.notify({
      type: "added",
      mutation: t
    });
  }
  /** @internal */
  remove(t) {
    if (y(this, Pt).delete(t)) {
      const n = cl(t);
      if (typeof n == "string") {
        const r = y(this, et).get(n);
        if (r)
          if (r.length > 1) {
            const i = r.indexOf(t);
            i !== -1 && r.splice(i, 1);
          } else r[0] === t && y(this, et).delete(n);
      }
    }
    this.notify({
      type: "removed",
      mutation: t
    });
  }
  /** @internal */
  canRun(t) {
    var r;
    const n = cl(t);
    if (typeof n == "string") {
      const i = (r = y(this, et).get(n)) == null ? void 0 : r.find((l) => l.state.status === "pending");
      return !i || i === t;
    } else return !0;
  }
  /** @internal */
  runNext(t) {
    var r, i;
    const n = cl(t);
    return typeof n == "string" ? ((i = (r = y(this, et).get(n)) == null ? void 0 : r.find((l) => l !== t && l.state.isPaused)) == null ? void 0 : i.continue()) ?? Promise.resolve() : Promise.resolve();
  }
  /**
  * Removes all mutations from the cache.
  *
  * @example
  * ```ts
  * const mutationCache = queryClient.getMutationCache()
  *
  * mutationCache.clear()
  * ```
  */
  clear() {
    se.batch(() => {
      y(this, Pt).forEach((t) => {
        this.notify({
          type: "removed",
          mutation: t
        });
      }), y(this, Pt).clear(), y(this, et).clear();
    });
  }
  /**
  * Returns all mutations within the cache.
  *
  * This is not typically needed for most applications, but can come in handy when needing more
  * information about a mutation in rare scenarios.
  *
  * @example
  * ```ts
  * const mutationCache = queryClient.getMutationCache()
  *
  * const mutations = mutationCache.getAll()
  * ```
  */
  getAll() {
    return Array.from(y(this, Pt));
  }
  /**
  * A slightly more advanced method that can be used to get an existing mutation instance from
  * the cache. If the mutation does not exist, `undefined` is returned.
  *
  * This is not typically needed for most applications, but can come in handy when needing more
  * information about a mutation in rare scenarios.
  *
  * @see {@link MutationCache#findAll}
  * @example
  * ```ts
  * const mutationCache = queryClient.getMutationCache()
  *
  * const mutation = mutationCache.find({ mutationKey: ['addPost'] })
  * ```
  */
  find(t) {
    const n = {
      exact: !0,
      ...t
    };
    return this.getAll().find((r) => Ac(n, r));
  }
  /**
  * An even more advanced method that can be used to get existing mutation instances from the
  * cache that match the given filters. If no mutations match, an empty array is returned.
  *
  * This is not typically needed for most applications, but can come in handy when needing more
  * information about mutations in rare scenarios.
  *
  * @see {@link MutationCache#find}
  * @example
  * ```ts
  * const mutationCache = queryClient.getMutationCache()
  *
  * const mutations = mutationCache.findAll({ mutationKey: ['addPost'] })
  * ```
  */
  findAll(t = {}) {
    return this.getAll().filter((n) => Ac(t, n));
  }
  /** @internal */
  notify(t) {
    se.batch(() => {
      this.listeners.forEach((n) => {
        n(t);
      });
    });
  }
  /** @internal */
  resumePausedMutations() {
    const t = this.getAll().filter((n) => n.state.isPaused);
    return se.batch(() => Promise.all(t.map((n) => n.continue().catch(Re))));
  }
}, Pt = new WeakMap(), et = new WeakMap(), Mi = new WeakMap(), bc);
function cl(e) {
  var t;
  return (t = e.options.scope) == null ? void 0 : t.id;
}
var Rt, Gt, Se, _t, vt, ti, au, ef, Vg = (ef = class extends jr {
  constructor(t, n) {
    super();
    O(this, vt);
    O(this, Rt);
    O(this, Gt);
    O(this, Se);
    O(this, _t);
    _(this, Rt, t), this.setOptions(n), this.bindMethods(), z(this, vt, ti).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this);
  }
  /**
  * Updates the observer's options.
  *
  * If the new `mutationKey` differs from the previous one (and both were
  * defined), the observer is reset, detaching it from the mutation it was
  * observing. Otherwise, if the currently observed mutation is still
  * `pending`, its options are updated in place as well.
  *
  * @example
  * ```ts
  * observer.setOptions({
  *   mutationFn: (variables: { title: string }) => addPost(variables),
  *   onSuccess: (data) => console.log(data),
  * })
  * ```
  */
  setOptions(t) {
    var r;
    const n = this.options;
    this.options = y(this, Rt).defaultMutationOptions(t), Pl(this.options, n) || y(this, Rt).getMutationCache().notify({
      type: "observerOptionsUpdated",
      mutation: y(this, Se),
      observer: this
    }), n != null && n.mutationKey && this.options.mutationKey && Bn(n.mutationKey) !== Bn(this.options.mutationKey) ? this.reset() : ((r = y(this, Se)) == null ? void 0 : r.state.status) === "pending" && y(this, Se).setOptions(this.options);
  }
  onSubscribe() {
    this.listeners.size === 1 && y(this, Se) && (y(this, Se).addObserver(this), z(this, vt, ti).call(this));
  }
  onUnsubscribe() {
    var t;
    this.hasListeners() || (t = y(this, Se)) == null || t.removeObserver(this);
  }
  /** @internal */
  onMutationUpdate(t) {
    z(this, vt, ti).call(this), z(this, vt, au).call(this, t);
  }
  /**
  * Returns the observer's current result, derived from the observed
  * mutation's state (or the default, `idle` state if no mutation has been
  * built yet, e.g. before the first `mutate()` call or after `reset()`).
  */
  getCurrentResult() {
    return y(this, Gt);
  }
  /**
  * Detaches the observer from the mutation it is currently observing (if
  * any) and resets the observed result back to its default, `idle` state.
  *
  * This does not cancel an in-flight mutation; the mutation itself keeps
  * running to completion and its own callbacks still fire, but this
  * observer stops reflecting its state and a subsequent `mutate()` call
  * will build a brand new mutation.
  *
  * @example
  * ```ts
  * observer.reset()
  * ```
  *
  * @see {@link MutationObserver#mutate}
  */
  reset() {
    var t;
    (t = y(this, Se)) == null || t.removeObserver(this), _(this, Se, void 0), z(this, vt, ti).call(this), z(this, vt, au).call(this);
  }
  /**
  * Builds a new `Mutation` in the `MutationCache` using the observer's
  * current options, detaches this observer from any previously observed
  * mutation, attaches it to the new one, and executes it with the given
  * variables.
  *
  * The optional per-call `options` (`onSuccess`/`onError`/`onSettled`) are
  * invoked once the mutation settles, in addition to any callbacks defined
  * on the observer's own options.
  *
  * @example
  * ```ts
  * await observer.mutate(
  *   { title: 'New post' },
  *   { onSuccess: (data) => console.log(data) },
  * )
  * ```
  */
  mutate(t, n) {
    var r;
    return _(this, _t, n), (r = y(this, Se)) == null || r.removeObserver(this), _(this, Se, y(this, Rt).getMutationCache().build(y(this, Rt), this.options)), y(this, Se).addObserver(this), y(this, Se).execute(t);
  }
}, Rt = new WeakMap(), Gt = new WeakMap(), Se = new WeakMap(), _t = new WeakMap(), vt = new WeakSet(), ti = function() {
  var n;
  const t = ((n = y(this, Se)) == null ? void 0 : n.state) ?? Xh();
  _(this, Gt, {
    ...t,
    isPending: t.status === "pending",
    isSuccess: t.status === "success",
    isError: t.status === "error",
    isIdle: t.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, au = function(t) {
  se.batch(() => {
    var n, r, i, l, s, o, u, a;
    if (y(this, _t) && this.hasListeners()) {
      const f = y(this, Gt).variables, d = y(this, Gt).context, p = {
        client: y(this, Rt),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((t == null ? void 0 : t.type) === "success") {
        try {
          (r = (n = y(this, _t)).onSuccess) == null || r.call(n, t.data, f, d, p);
        } catch (g) {
          Promise.reject(g);
        }
        try {
          (l = (i = y(this, _t)).onSettled) == null || l.call(i, t.data, null, f, d, p);
        } catch (g) {
          Promise.reject(g);
        }
      } else if ((t == null ? void 0 : t.type) === "error") {
        try {
          (o = (s = y(this, _t)).onError) == null || o.call(s, t.error, f, d, p);
        } catch (g) {
          Promise.reject(g);
        }
        try {
          (a = (u = y(this, _t)).onSettled) == null || a.call(u, void 0, t.error, f, d, p);
        } catch (g) {
          Promise.reject(g);
        }
      }
    }
    this.listeners.forEach((f) => {
      f(y(this, Gt));
    });
  });
}, ef), mt, tf, Kg = (tf = class extends jr {
  constructor(t = {}) {
    super();
    O(this, mt);
    this.config = t, _(this, mt, /* @__PURE__ */ new Map());
  }
  /**
  * Returns the existing `Query` instance for the given options' `queryKey`/`queryHash`, or
  * builds and adds a new one to the cache if none exists yet. Used by framework adapters and
  * plugins (e.g. broadcast/persistence) that need to get-or-create a `Query` directly, bypassing
  * the reactive `QueryObserver` machinery.
  *
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  *
  * const query = queryCache.build(queryClient, {
  *   queryKey: ['posts'],
  *   queryFn: fetchPosts,
  * })
  * ```
  */
  build(t, n, r) {
    const i = n.queryKey, l = n.queryHash ?? ma(i, n);
    let s = this.get(l);
    return s || (s = new $g({
      client: t,
      queryKey: i,
      queryHash: l,
      options: t.defaultQueryOptions(n),
      state: r,
      defaultOptions: t.getQueryDefaults(i)
    }), this.add(s)), s;
  }
  /** @internal */
  add(t) {
    y(this, mt).has(t.queryHash) || (y(this, mt).set(t.queryHash, t), this.notify({
      type: "added",
      query: t
    }));
  }
  /**
  * Destroys the given `Query` and removes it from the cache, notifying subscribers with a
  * `'removed'` event. A no-op if the query is no longer the one currently stored under its hash
  * (e.g. it was already replaced). Used by plugins (e.g. the broadcast client) that mirror
  * removals across `QueryCache` instances.
  *
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  * const query = queryCache.find({ queryKey: ['posts'] })
  *
  * if (query) {
  *   queryCache.remove(query)
  * }
  * ```
  */
  remove(t) {
    y(this, mt).get(t.queryHash) === t && (t.destroy(), y(this, mt).delete(t.queryHash), this.notify({
      type: "removed",
      query: t
    }));
  }
  /**
  * Removes all queries from the cache.
  *
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  *
  * queryCache.clear()
  * ```
  */
  clear() {
    se.batch(() => {
      this.getAll().forEach((t) => {
        this.remove(t);
      });
    });
  }
  /**
  * Returns the `Query` instance stored under the given `queryHash`, or `undefined` if none
  * exists. Unlike {@link QueryCache#find}, this looks up by the already-computed hash rather
  * than by `QueryFilters`. Used by plugins (e.g. broadcast/hydration) that already have a hash
  * to look up directly.
  *
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  * const queryHash = hashKey(['posts'])
  *
  * const query = queryCache.get(queryHash)
  * ```
  */
  get(t) {
    return y(this, mt).get(t);
  }
  /**
  * Returns all queries within the cache.
  *
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  *
  * const queries = queryCache.getAll()
  * ```
  */
  getAll() {
    return [...y(this, mt).values()];
  }
  /**
  * A slightly more advanced method that can be used to get an existing query instance from the
  * cache. This instance not only contains all the state for the query, but all of the instances,
  * and underlying guts of the query as well. If the query does not exist, `undefined` is
  * returned.
  *
  * This is not typically needed for most applications, but can come in handy when needing more
  * information about a query in rare scenarios (e.g. looking at `query.state.dataUpdatedAt` to
  * decide whether a query is fresh enough to be used as an initial value).
  *
  * @see {@link QueryCache#findAll}
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  *
  * const query = queryCache.find({ queryKey: ['posts'] })
  * ```
  */
  find(t) {
    const n = {
      exact: !0,
      ...t
    };
    return this.getAll().find((r) => jc(n, r));
  }
  /**
  * An even more advanced method that can be used to get existing query instances from the cache
  * that partially match a query key. If no queries match, an empty array is returned.
  *
  * This is not typically needed for most applications, but can come in handy when needing more
  * information about queries in rare scenarios.
  *
  * @see {@link QueryCache#find}
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  *
  * const queries = queryCache.findAll({ queryKey: ['posts'] })
  * ```
  */
  findAll(t = {}) {
    const n = this.getAll();
    return Object.keys(t).length > 0 ? n.filter((r) => jc(t, r)) : n;
  }
  /** @internal */
  notify(t) {
    se.batch(() => {
      this.listeners.forEach((n) => {
        n(t);
      });
    });
  }
  /** @internal */
  onFocus() {
    se.batch(() => {
      this.getAll().forEach((t) => {
        t.onFocus();
      });
    });
  }
  /** @internal */
  onOnline() {
    se.batch(() => {
      this.getAll().forEach((t) => {
        t.onOnline();
      });
    });
  }
}, mt = new WeakMap(), tf), Y, Yt, Xt, Sr, kr, Jt, Er, Cr, nf, qg = (nf = class {
  constructor(e = {}) {
    O(this, Y);
    O(this, Yt);
    O(this, Xt);
    O(this, Sr);
    O(this, kr);
    O(this, Jt);
    O(this, Er);
    O(this, Cr);
    _(this, Y, e.queryCache || new Kg()), _(this, Yt, e.mutationCache || new Wg()), _(this, Xt, e.defaultOptions || {}), _(this, Sr, /* @__PURE__ */ new Map()), _(this, kr, /* @__PURE__ */ new Map()), _(this, Jt, 0);
  }
  /**
  * Called by a framework adapter's `QueryClientProvider`-equivalent when it mounts, to start
  * listening for focus/online events and resume paused mutations. Ref-counted via an internal
  * mount count, so nested or multiple providers sharing the same `QueryClient` don't tear down
  * the shared listeners until the last one unmounts.
  */
  mount() {
    Vi(this, Jt)._++, y(this, Jt) === 1 && (_(this, Er, wa.subscribe(async (e) => {
      e && (await this.resumePausedMutations(), y(this, Y).onFocus());
    })), _(this, Cr, Zl.subscribe(async (e) => {
      e && (await this.resumePausedMutations(), y(this, Y).onOnline());
    })));
  }
  /**
  * The inverse of {@link QueryClient#mount} — called by a framework adapter's
  * `QueryClientProvider`-equivalent when it unmounts. Only tears down the focus/online
  * listeners once the mount count returns to `0`.
  */
  unmount() {
    var e, t;
    Vi(this, Jt)._--, y(this, Jt) === 0 && ((e = y(this, Er)) == null || e.call(this), _(this, Er, void 0), (t = y(this, Cr)) == null || t.call(this), _(this, Cr, void 0));
  }
  /**
  * Returns the number of queries in the cache that are currently fetching, optionally
  * matching a set of filters. This includes background-fetching, loading new pages, and
  * loading more infinite query results.
  *
  * @example
  * ```ts
  * if (queryClient.isFetching()) {
  *   console.log('At least one query is fetching!')
  * }
  * ```
  */
  isFetching(e) {
    return y(this, Y).findAll({
      ...e,
      fetchStatus: "fetching"
    }).length;
  }
  /**
  * Returns the number of mutations in the cache that are currently pending, optionally
  * matching a set of filters.
  *
  * @example
  * ```ts
  * if (queryClient.isMutating()) {
  *   console.log('At least one mutation is pending!')
  * }
  * ```
  */
  isMutating(e) {
    return y(this, Yt).findAll({
      ...e,
      status: "pending"
    }).length;
  }
  /**
  * Imperative (non-reactive) way to retrieve data for a QueryKey.
  * Should only be used in callbacks or functions where reading the latest data is necessary, e.g. for optimistic updates.
  *
  * Hint: Do not use this function inside a component, because it won't receive updates.
  * Use `useQuery` to create a `QueryObserver` that subscribes to changes.
  *
  * @see {@link QueryClient#getQueriesData}
  */
  getQueryData(e) {
    var n;
    const t = this.defaultQueryOptions({ queryKey: e });
    return (n = y(this, Y).get(t.queryHash)) == null ? void 0 : n.state.data;
  }
  /**
  * @deprecated Use queryClient.query({ ...options, staleTime: 'static' }) instead. This method will be removed in the next major version.
  */
  ensureQueryData(e) {
    const t = this.defaultQueryOptions(e), n = y(this, Y).build(this, t), r = n.state.data;
    return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(q(t.staleTime, n)) && this.prefetchQuery(t), Promise.resolve(r));
  }
  /**
  * Imperative (non-reactive) way to retrieve the cached data of multiple queries at once.
  * Only queries matching the given filters are returned; if none match, an empty array is
  * returned.
  *
  * Because the matched queries can hold data of different shapes (e.g. a broad filter can match
  * queries with unrelated data types), the `TQueryFnData` generic defaults to `unknown` rather
  * than being inferred. Passing a more specific type is a convenience for call sites that know
  * every matched query holds the same shape — it is not checked against the actual cache
  * contents.
  *
  * @see {@link QueryClient#getQueryData}
  * @example
  * ```ts
  * const data = queryClient.getQueriesData({ queryKey: ['posts'] })
  * ```
  */
  getQueriesData(e) {
    return y(this, Y).findAll(e).map(({ queryKey: t, state: n }) => [t, n.data]);
  }
  /**
  * Synchronous way to immediately update a query's cached data. If the updater (or the value
  * passed) resolves to `undefined`, the cache is left untouched and no query is created;
  * otherwise, if the query does not exist yet, it will be created. To update multiple queries
  * at once by partially matching query keys, use {@link QueryClient#setQueriesData} instead.
  *
  * Updates must be performed immutably: do not mutate `oldData`, or data previously retrieved
  * via {@link QueryClient#getQueryData}, in place.
  *
  * @param queryKey - The query key to set data for.
  * @param updater - Either the new data, or a function that receives the current data (which
  * may be `undefined`) and returns the new data.
  *
  * @example
  * ```ts
  * queryClient.setQueryData(['posts'], newPosts)
  *
  * // Or, using an updater function that receives the current data:
  * queryClient.setQueryData(['posts'], (oldPosts) => [...oldPosts, newPost])
  * ```
  */
  setQueryData(e, t, n) {
    var s;
    const r = this.defaultQueryOptions({ queryKey: e }), i = (s = y(this, Y).get(r.queryHash)) == null ? void 0 : s.state.data, l = Rg(t, i);
    if (l !== void 0)
      return y(this, Y).build(this, r).setData(l, {
        ...n,
        manual: !0
      });
  }
  /**
  * Synchronous way to immediately update the cached data of multiple queries at once, using
  * filters or partial query key matching. Only queries that already exist and match the given
  * filters are updated; no new cache entries are created. Internally this calls
  * {@link QueryClient#setQueryData} for each matching query.
  *
  * @example
  * ```ts
  * queryClient.setQueriesData({ queryKey: ['posts'] }, (oldPosts) =>
  *   oldPosts ? oldPosts.filter((post) => post.id !== deletedId) : oldPosts,
  * )
  * ```
  */
  setQueriesData(e, t, n) {
    return se.batch(() => y(this, Y).findAll(e).map(({ queryKey: r }) => [r, this.setQueryData(r, t, n)]));
  }
  /**
  * Imperative (non-reactive) way to retrieve an existing query's state. If the query does not
  * exist, `undefined` is returned.
  *
  * @example
  * ```ts
  * const state = queryClient.getQueryState(['posts'])
  * console.log(state?.dataUpdatedAt)
  * ```
  */
  getQueryState(e) {
    var n;
    const t = this.defaultQueryOptions({ queryKey: e });
    return (n = y(this, Y).get(t.queryHash)) == null ? void 0 : n.state;
  }
  /**
  * Removes queries from the cache that match the given filters. Unlike
  * {@link QueryClient#invalidateQueries} or {@link QueryClient#refetchQueries}, this removes
  * matching queries from the cache instead of refetching them. Without filters, every query in
  * the cache is removed.
  *
  * @example
  * ```ts
  * queryClient.removeQueries({ queryKey: ['posts'], exact: true })
  * ```
  */
  removeQueries(e) {
    const t = y(this, Y);
    se.batch(() => {
      t.findAll(e).forEach((n) => {
        t.remove(n);
      });
    });
  }
  /**
  * Resets queries matching the given filters back to their initial state (e.g. any
  * `initialData`), notifying subscribers rather than removing them. Active queries among the
  * matched set are then refetched, and the returned promise resolves once that refetch settles.
  *
  * @example
  * ```ts
  * await queryClient.resetQueries({ queryKey: ['posts'], exact: true })
  * ```
  */
  resetQueries(e, t) {
    const n = y(this, Y);
    return se.batch(() => {
      const r = n.findAll(e), i = new Set(r);
      return r.forEach((l) => {
        l.reset();
      }), this.refetchQueries({
        type: "active",
        predicate: (l) => i.has(l)
      }, t);
    });
  }
  /**
  * Cancels outgoing fetches for queries matching the given filters. Most useful when performing
  * optimistic updates, since any outgoing refetch that resolves afterwards would otherwise
  * overwrite the optimistic update. By default (`revert: true`), a cancelled query's data is
  * reverted to its state before the outgoing fetch started.
  *
  * The returned promise never rejects, even if individual cancellations fail.
  *
  * @example
  * ```ts
  * await queryClient.cancelQueries({ queryKey: ['posts'], exact: true })
  * ```
  */
  cancelQueries(e, t = {}) {
    const n = {
      revert: !0,
      ...t
    }, r = se.batch(() => y(this, Y).findAll(e).map((i) => i.cancel(n)));
    return Promise.all(r).then(Re).catch(Re);
  }
  /**
  * Marks queries matching the given filters as invalidated. Unlike
  * {@link QueryClient#removeQueries}, invalidated queries stay in the cache.
  *
  * Unless `filters.refetchType` is `'none'`, matching queries are then refetched via
  * {@link QueryClient#refetchQueries}, using `filters.refetchType` if set, otherwise
  * `filters.type`, otherwise `'active'`.
  *
  * @example
  * ```ts
  * await queryClient.invalidateQueries({ queryKey: ['posts'], refetchType: 'active' })
  * ```
  */
  invalidateQueries(e, t = {}) {
    return se.batch(() => (y(this, Y).findAll(e).forEach((n) => {
      n.invalidate();
    }), (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({
      ...e,
      type: (e == null ? void 0 : e.refetchType) ?? (e == null ? void 0 : e.type) ?? "active"
    }, t)));
  }
  /**
  * Refetches queries matching the given filters, regardless of whether they are stale. Without
  * filters, every query in the cache is refetched. Queries that are disabled, or static (only
  * have observers with a static `staleTime`), are never refetched.
  *
  * By default (`cancelRefetch: true`), a currently running fetch is cancelled before the new
  * one starts. The returned promise resolves once all matching queries have settled; it does
  * not reject on individual query failures unless `throwOnError` is set.
  *
  * @example
  * ```ts
  * // refetch all active queries partially matching a query key:
  * await queryClient.refetchQueries({ queryKey: ['posts'], type: 'active' })
  * ```
  */
  refetchQueries(e, t = {}) {
    const n = {
      ...t,
      cancelRefetch: t.cancelRefetch ?? !0
    }, r = se.batch(() => y(this, Y).findAll(e).filter((i) => !i.isDisabled() && !i.isStatic()).map((i) => {
      let l = i.fetch(void 0, n);
      return n.throwOnError || (l = l.catch(Re)), i.state.fetchStatus === "paused" ? Promise.resolve() : l;
    }));
    return Promise.all(r).then(Re);
  }
  /**
  * Asynchronous method to fetch and cache a query, resolving with the data or throwing with
  * the error.
  *
  * If the query already exists in the cache and its data is not stale (per the given
  * `staleTime`), the cached data is returned without fetching. Otherwise, the query is fetched
  * and the promise resolves once the fetch settles. If a `select` function is provided, it is
  * applied to the data in both cases (cached or freshly fetched) before it is returned.
  *
  * Unlike a reactive observer, retries are disabled by default here (`retry: false`) unless
  * explicitly configured, since there is no component to catch a thrown error and retry through
  * re-render.
  *
  * The accepted options are `QueryObserverOptions` minus the fields that only make sense for a
  * reactive observer — `enabled`, `refetchInterval`, `refetchIntervalInBackground`,
  * `refetchOnWindowFocus`, `refetchOnReconnect`, `refetchOnMount`, `retryOnMount`,
  * `notifyOnChangeProps`, `throwOnError`, `suspense`, and `placeholderData` are not part of this
  * method's options.
  *
  * This method replaces the deprecated `fetchQuery`, and — combined with
  * `{ staleTime: 'static' }` — the deprecated `ensureQueryData`.
  *
  * @example
  * ```ts
  * try {
  *   const data = await queryClient.query({ queryKey, queryFn, staleTime: 10000 })
  * } catch (error) {
  *   console.log(error)
  * }
  * ```
  */
  async query(e) {
    const t = this.defaultQueryOptions(e);
    t.retry === void 0 && (t.retry = !1);
    const n = y(this, Y).build(this, t), r = n.isStaleByTime(q(t.staleTime, n)) ? await n.fetch(t) : n.state.data, i = t.select;
    return i ? i(r) : r;
  }
  /**
  * @deprecated Use queryClient.query(options) instead. This method will be removed in the next major version.
  */
  fetchQuery(e) {
    const t = this.defaultQueryOptions(e);
    t.retry === void 0 && (t.retry = !1);
    const n = y(this, Y).build(this, t);
    return n.isStaleByTime(q(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data);
  }
  /**
  * @deprecated Use queryClient.query(options) instead. You can swallow errors with `.catch(noop)`. This method will be removed in the next major version.
  */
  prefetchQuery(e) {
    return this.fetchQuery(e).then(Re).catch(Re);
  }
  /**
  * Asynchronous method to fetch and cache an infinite query, resolving with an
  * {@link InfiniteData} object or throwing with the error.
  *
  * Behaves like {@link QueryClient#query}, accepting the same options (minus
  * `initialPageParam`), plus the required `initialPageParam`, and an optional `pages` /
  * `getNextPageParam` pair used to refetch a fixed number of pages from the start.
  *
  * This method replaces the deprecated `fetchInfiniteQuery`, and — combined with
  * `{ staleTime: 'static' }` — the deprecated `ensureInfiniteQueryData`.
  *
  * @example
  * ```ts
  * try {
  *   const data = await queryClient.infiniteQuery({ queryKey, queryFn, initialPageParam: 0 })
  *   console.log(data.pages)
  * } catch (error) {
  *   console.log(error)
  * }
  * ```
  */
  infiniteQuery(e) {
    return e._type = "infinite", this.query(e);
  }
  /**
  * @deprecated Use queryClient.infiniteQuery(options) instead. This method will be removed in the next major version.
  */
  fetchInfiniteQuery(e) {
    return e._type = "infinite", this.fetchQuery(e);
  }
  /**
  * @deprecated Use queryClient.infiniteQuery(options) instead. You can swallow errors with `.catch(noop)`. This method will be removed in the next major version.
  */
  prefetchInfiniteQuery(e) {
    return this.fetchInfiniteQuery(e).then(Re).catch(Re);
  }
  /**
  * @deprecated Use queryClient.infiniteQuery({ ...options, staleTime: 'static' }) instead. This method will be removed in the next major version.
  */
  ensureInfiniteQueryData(e) {
    return e._type = "infinite", this.ensureQueryData(e);
  }
  /**
  * Resumes mutations that were paused because there was no network connection. Does nothing
  * (resolving immediately) if the client is currently offline.
  *
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * await queryClient.resumePausedMutations()
  * ```
  */
  resumePausedMutations() {
    return Zl.isOnline() ? y(this, Yt).resumePausedMutations() : Promise.resolve();
  }
  /**
  * Returns the query cache this client is connected to.
  *
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * const queryCache = queryClient.getQueryCache()
  * const queries = queryCache.findAll({ queryKey: ['posts'] })
  * ```
  */
  getQueryCache() {
    return y(this, Y);
  }
  /**
  * Returns the mutation cache this client is connected to.
  *
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * const mutationCache = queryClient.getMutationCache()
  * const mutations = mutationCache.findAll({ status: 'pending' })
  * ```
  */
  getMutationCache() {
    return y(this, Yt);
  }
  /**
  * Returns the default options that were set when creating the client, or via
  * {@link QueryClient#setDefaultOptions}.
  *
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * const defaultOptions = queryClient.getDefaultOptions()
  * ```
  */
  getDefaultOptions() {
    return y(this, Xt);
  }
  /**
  * Dynamically sets the default options for this client, overwriting any previously defined
  * default options.
  *
  * @see {@link QueryClient#getDefaultOptions}
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * queryClient.setDefaultOptions({
  *   queries: {
  *     staleTime: Infinity,
  *   },
  * })
  * ```
  */
  setDefaultOptions(e) {
    _(this, Xt, e);
  }
  /**
  * Sets default options for queries whose query key partially matches the given `queryKey`.
  *
  * If several registered query defaults match a given query key, they are merged together in
  * registration order by {@link QueryClient#getQueryDefaults}, so register defaults from the
  * most generic key to the least generic one — more specific defaults should be registered
  * after more generic ones so they take precedence.
  *
  * @example
  * ```ts
  * queryClient.setQueryDefaults(['posts'], { queryFn: fetchPosts })
  *
  * await queryClient.query({ queryKey: ['posts'] })
  * ```
  */
  setQueryDefaults(e, t) {
    y(this, Sr).set(Bn(e), {
      queryKey: e,
      defaultOptions: t
    });
  }
  /**
  * Returns the default options registered for queries whose query key partially matches the
  * given `queryKey`, via {@link QueryClient#setQueryDefaults}. If multiple registered defaults
  * match, they are merged together in registration order.
  *
  * @example
  * ```ts
  * const defaultOptions = queryClient.getQueryDefaults(['posts'])
  * ```
  */
  getQueryDefaults(e) {
    const t = [...y(this, Sr).values()], n = {};
    return t.forEach((r) => {
      Fr(e, r.queryKey) && Object.assign(n, r.defaultOptions);
    }), n;
  }
  /**
  * Sets default options for mutations whose mutation key partially matches the given
  * `mutationKey`. As with {@link QueryClient#setQueryDefaults}, the order of registration
  * matters when several registered defaults match the same mutation key.
  *
  * @see {@link QueryClient#getMutationDefaults}
  * @example
  * ```ts
  * queryClient.setMutationDefaults(['addPost'], { mutationFn: addPost })
  * ```
  */
  setMutationDefaults(e, t) {
    y(this, kr).set(Bn(e), {
      mutationKey: e,
      defaultOptions: t
    });
  }
  /**
  * Returns the default options registered for mutations whose mutation key partially matches
  * the given `mutationKey`, via {@link QueryClient#setMutationDefaults}. If multiple registered
  * defaults match, they are merged together in registration order.
  *
  * @example
  * ```ts
  * const defaultOptions = queryClient.getMutationDefaults(['addPost'])
  * ```
  */
  getMutationDefaults(e) {
    const t = [...y(this, kr).values()], n = {};
    return t.forEach((r) => {
      Fr(e, r.mutationKey) && Object.assign(n, r.defaultOptions);
    }), n;
  }
  /**
  * Called by framework adapters (e.g. inside `useQuery`) to resolve the options passed by the
  * caller into their final, defaulted form: merging `queryClient.setQueryDefaults` for the
  * given `queryKey`, then the client's own `defaultOptions.queries`, then the caller's options
  * on top. A no-op if the options are already defaulted (`_defaulted: true`).
  */
  defaultQueryOptions(e) {
    if (e._defaulted) return e;
    const t = {
      ...y(this, Xt).queries,
      ...this.getQueryDefaults(e.queryKey),
      ...e,
      _defaulted: !0
    };
    return t.queryHash || (t.queryHash = ma(t.queryKey, t)), t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"), t.throwOnError === void 0 && (t.throwOnError = !!t.suspense), !t.networkMode && t.persister && (t.networkMode = "offlineFirst"), t.queryFn === ya && (t.enabled = !1), t;
  }
  /**
  * The mutation counterpart of {@link QueryClient#defaultQueryOptions}. Called by framework
  * adapters (e.g. inside `useMutation`) to merge `queryClient.setMutationDefaults` for the
  * given `mutationKey`, then the client's `defaultOptions.mutations`, then the caller's options
  * on top. A no-op if the options are already defaulted (`_defaulted: true`).
  */
  defaultMutationOptions(e) {
    return e != null && e._defaulted ? e : {
      ...y(this, Xt).mutations,
      ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
      ...e,
      _defaulted: !0
    };
  }
  /**
  * Clears both the query cache and the mutation cache this client is connected to.
  *
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * queryClient.clear()
  * ```
  */
  clear() {
    y(this, Y).clear(), y(this, Yt).clear();
  }
}, Y = new WeakMap(), Yt = new WeakMap(), Xt = new WeakMap(), Sr = new WeakMap(), kr = new WeakMap(), Jt = new WeakMap(), Er = new WeakMap(), Cr = new WeakMap(), nf);
const Jh = v.createContext(!1), Gg = () => v.useContext(Jh);
Jh.Provider;
function Yg() {
  let e = !1;
  return {
    /**
    * Clears the reset state, so queries know not to try again until the boundary is reset again.
    */
    clearReset: () => {
      e = !1;
    },
    /**
    * Resets any query errors within the boundary, so queries know they can try again.
    */
    reset: () => {
      e = !0;
    },
    /**
    * Returns whether the boundary has been reset and not yet cleared.
    */
    isReset: () => e
  };
}
const Xg = v.createContext(Yg()), Jg = () => v.useContext(Xg), Zg = (e, t, n) => {
  const r = n != null && n.state.error && typeof e.throwOnError == "function" ? va(e.throwOnError, [n.state.error, n]) : e.throwOnError;
  (e.suspense || r) && (t.isReset() || (e.retryOnMount = !1));
}, bg = (e) => {
  v.useEffect(() => {
    e.clearReset();
  }, [e]);
}, e0 = ({ result: e, errorResetBoundary: t, throwOnError: n, query: r, suspense: i }) => e.isError && !t.isReset() && !e.isFetching && r && (i && e.data === void 0 || va(n, [e.error, r])), t0 = (e) => {
  if (e.suspense) {
    const n = (i) => i === "static" ? i : Math.max(i ?? 1e3, 1e3), r = e.staleTime;
    e.staleTime = typeof r == "function" ? (...i) => n(r(...i)) : n(r), typeof e.gcTime == "number" && (e.gcTime = Math.max(e.gcTime, 1e3));
  }
}, n0 = (e, t) => (e == null ? void 0 : e.suspense) && t.isPending, r0 = (e, t, n) => t.fetchOptimistic(e).catch(() => {
  n.clearReset();
});
function i0(e, t, n) {
  const r = Gg(), i = Jg(), l = Bi(), s = l.defaultQueryOptions(e), o = l.getQueryCache().get(s.queryHash), u = e.subscribed !== !1;
  s._optimisticResults = r ? "isRestoring" : u ? "optimistic" : void 0, t0(s), Zg(s, i, o), bg(i);
  const [a] = v.useState(() => new t(l, s)), f = a.getOptimisticResult(s), d = !r && u;
  if (v.useSyncExternalStore(v.useCallback((p) => {
    const g = d ? a.subscribe(se.batchCalls(p)) : Re;
    return a.updateResult(), g;
  }, [a, d]), () => a.getCurrentResult(), () => a.getCurrentResult()), v.useEffect(() => {
    a.setOptions(s);
  }, [s, a]), n0(s, f)) throw r0(s, a, i);
  if (e0({
    result: f,
    errorResetBoundary: i,
    throwOnError: s.throwOnError,
    query: o,
    suspense: s.suspense
  })) throw f.error;
  return s.notifyOnChangeProps ? f : a.trackResult(f);
}
function Ne(e, t) {
  return i0(e, Qg);
}
function pe(e, t) {
  const n = Bi(), [r] = v.useState(() => new Vg(n, e));
  v.useEffect(() => {
    r.setOptions(e);
  }, [r, e]);
  const i = v.useSyncExternalStore(v.useCallback((s) => r.subscribe(se.batchCalls(s)), [r]), () => r.getCurrentResult(), () => r.getCurrentResult()), l = v.useCallback((...s) => {
    r.mutate(s[0], s[1]).catch(Re);
  }, [r]);
  if (i.error && va(r.options.throwOnError, [i.error])) throw i.error;
  return {
    ...i,
    mutate: l,
    mutateAsync: i.mutate
  };
}
function l0(e) {
  try {
    return localStorage.getItem(e);
  } catch {
    return null;
  }
}
function s0(e, t) {
  try {
    localStorage.setItem(e, t);
  } catch {
  }
}
const Zh = v.createContext({ theme: "dark", setTheme: () => {
} });
function o0({ children: e }) {
  const [t, n] = v.useState(() => l0("ap.theme") === "light" ? "light" : "dark");
  v.useEffect(() => {
  }, [t]);
  const r = v.useCallback((i) => {
    s0("ap.theme", i), n(i);
  }, []);
  return /* @__PURE__ */ j.jsx(Zh.Provider, { value: { theme: t, setTheme: r }, children: e });
}
const j0 = () => v.useContext(Zh);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const u0 = (e) => e == null ? void 0 : e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
function a0(e, t, n = []) {
  if (t == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: u0(e),
    size: 24,
    node: t,
    ...n.length > 0 ? { aliases: n } : {}
  };
}
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c0 = (e) => {
  let t = "", n = !1;
  for (const r of e) {
    if (r === "-" || r === "_" || r <= " ") {
      n = t.length > 0;
      continue;
    }
    t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1;
  }
  return t;
};
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f0 = (e) => {
  const t = c0(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cu = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vn = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
function to(e) {
  return e != null;
}
function d0(e, t = {}) {
  var p, g;
  const n = t.attributeNames ?? {}, r = (w) => n[w] ?? w, i = e.size ?? e.width ?? vn.width, l = e.size ?? e.height ?? vn.height, s = ((p = e.aliases) == null ? void 0 : p.filter((w) => typeof w == "string" && w.trim() !== "").map((w) => `lucide-${w}`)) ?? [], o = [...e.name ? [`lucide-${e.name}`] : [], ...s], u = ((g = t.className) == null ? void 0 : g.split(" ").filter(Boolean)) ?? [], a = t.includeDefaultClasses === !1 ? cu(...u) : cu("lucide", ...o, ...u), f = t.absoluteStrokeWidth ? Number(t.strokeWidth ?? vn["stroke-width"]) * Number(e.size ?? e.width ?? vn.width) / Number(t.size ?? t.width ?? vn.width) : t.strokeWidth ?? vn["stroke-width"];
  return [
    "svg",
    {
      ...Object.entries(vn).reduce((w, [S, x]) => (w[r(S)] = x, w), {}),
      ..."color" in t && t.color && {
        [r("stroke")]: t.color
      },
      ..."size" in t && to(t.size) && {
        [r("width")]: t.size,
        [r("height")]: t.size
      },
      ..."width" in t && to(t.width) && {
        [r("width")]: t.width
      },
      ..."height" in t && to(t.height) && {
        [r("height")]: t.height
      },
      [r("stroke-width")]: f,
      ...a && {
        [r("class")]: a
      },
      [r("viewBox")]: `0 0 ${i} ${l}`,
      ...t.hasA11yProp === !1 ? {
        [r("aria-hidden")]: "true"
      } : {},
      ..."attributes" in t && t.attributes
    },
    e.node.map((w) => {
      const [S, x, h] = w, c = t.nonScalingStroke ? { [r("vector-effect")]: "non-scaling-stroke", ...x } : x;
      return h ? [S, c, h] : [S, c];
    })
  ];
}
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
function h0(e, t = {}) {
  return d0(e, {
    ...t,
    attributeNames: {
      ...t.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p0 = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
  return !1;
}, m0 = v.createContext({}), y0 = () => v.useContext(m0), v0 = v.forwardRef(
  ({
    color: e,
    size: t,
    width: n,
    height: r,
    strokeWidth: i,
    absoluteStrokeWidth: l,
    nonScalingStroke: s,
    className: o = "",
    children: u,
    iconNode: a = [],
    icon: f = {
      node: a,
      aliases: [],
      size: 24
    },
    ...d
  }, p) => {
    const {
      size: g = 24,
      strokeWidth: w = 2,
      absoluteStrokeWidth: S = !1,
      nonScalingStroke: x = !1,
      color: h = "currentColor",
      className: c = ""
    } = y0() ?? {}, m = !!u || p0(d), [k, E, R = []] = h0(f, {
      color: e ?? h,
      width: n ?? t ?? g,
      height: r ?? t ?? g,
      strokeWidth: i ?? w,
      absoluteStrokeWidth: l ?? S,
      nonScalingStroke: s ?? x,
      className: cu(c, o),
      hasA11yProp: m,
      attributes: d
    });
    return v.createElement(
      k,
      {
        ref: p,
        ...E
      },
      [
        ...R.map(([P, T]) => v.createElement(P, T)),
        ...Array.isArray(u) ? u : [u]
      ]
    );
  }
);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
function ws(e, t = [], n = []) {
  const r = typeof e == "string" ? a0(e, t, n) : e, i = v.forwardRef(
    ({ className: l, ...s }, o) => v.createElement(v0, {
      ref: o,
      icon: r,
      className: l,
      ...s
    })
  );
  return r.name && (i.displayName = f0(r.name)), i;
}
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bh = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
bh.node;
const g0 = ws(bh);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ep = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
ep.node;
const w0 = ws(ep);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tp = {
  name: "triangle-alert",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["alert-triangle"]
};
tp.node;
const S0 = ws(tp);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const np = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
np.node;
const k0 = ws(np);
function rp(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (n = rp(e[t])) && (r && (r += " "), r += n);
  } else for (n in e) e[n] && (r && (r += " "), r += n);
  return r;
}
function E0() {
  for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = rp(e)) && (r && (r += " "), r += t);
  return r;
}
const ip = v.createContext(() => {
});
function C0({ children: e }) {
  const [t, n] = v.useState([]), r = v.useCallback((i, l, s) => {
    const o = Date.now() + Math.random();
    n((u) => [...u.slice(-3), { id: o, kind: i, title: l, body: s }]), setTimeout(() => n((u) => u.filter((a) => a.id !== o)), i === "error" ? 7e3 : 4e3);
  }, []);
  return /* @__PURE__ */ j.jsxs(ip.Provider, { value: r, children: [
    e,
    /* @__PURE__ */ j.jsx("div", { className: "pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[360px] max-w-[calc(100vw-2rem)] flex-col gap-2", children: t.map((i) => /* @__PURE__ */ j.jsxs(
      "div",
      {
        className: "card pointer-events-auto flex items-start gap-3 bg-card2 p-3 shadow-2xl shadow-black/40",
        role: "status",
        children: [
          i.kind === "success" && /* @__PURE__ */ j.jsx(g0, { className: "mt-0.5 h-4 w-4 shrink-0 text-success" }),
          i.kind === "error" && /* @__PURE__ */ j.jsx(S0, { className: "mt-0.5 h-4 w-4 shrink-0 text-danger" }),
          i.kind === "info" && /* @__PURE__ */ j.jsx(w0, { className: "mt-0.5 h-4 w-4 shrink-0 text-info" }),
          /* @__PURE__ */ j.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ j.jsx("div", { className: E0("text-sm font-medium"), children: i.title }),
            i.body && /* @__PURE__ */ j.jsx("div", { className: "mt-0.5 break-words text-xs text-muted", children: i.body })
          ] }),
          /* @__PURE__ */ j.jsx("button", { className: "text-subtle hover:text-fg", onClick: () => n((l) => l.filter((s) => s.id !== i.id)), children: /* @__PURE__ */ j.jsx(k0, { className: "h-3.5 w-3.5" }) })
        ]
      },
      i.id
    )) })
  ] });
}
function A0() {
  const e = v.useContext(ip);
  return {
    success: (t, n) => e("success", t, n),
    error: (t, n) => e("error", t, n),
    info: (t, n) => e("info", t, n)
  };
}
const fu = "ap.token", lp = "/api/v1";
function sp() {
  try {
    return localStorage.getItem(fu);
  } catch {
    return null;
  }
}
function bl(e) {
  try {
    e ? localStorage.setItem(fu, e) : localStorage.removeItem(fu);
  } catch {
  }
}
class op extends Error {
  constructor(n, r, i) {
    super(r);
    Cs(this, "status");
    Cs(this, "body");
    this.status = n, this.body = i;
  }
}
function x0(e) {
  if (!e) return "";
  const t = new URLSearchParams();
  for (const [r, i] of Object.entries(e))
    i == null || i === "" || t.set(r, String(i));
  const n = t.toString();
  return n ? `?${n}` : "";
}
let Rl = null;
function P0(e) {
  Rl = e;
}
async function gn(e, t, n, r = !0) {
  const i = { Accept: "application/json" };
  n !== void 0 && (i["Content-Type"] = "application/json");
  const l = sp();
  r && l && (i.Authorization = `Bearer ${l}`);
  const s = await fetch(`${lp}${t}`, {
    method: e,
    headers: i,
    body: n !== void 0 ? JSON.stringify(n) : void 0
  });
  let o = null;
  const u = await s.text();
  if (u)
    try {
      o = JSON.parse(u);
    } catch {
      o = u;
    }
  if (!s.ok) {
    s.status === 401 && r && !t.startsWith("/auth/login") && (bl(null), Rl == null || Rl());
    const a = o && typeof o == "object" && "detail" in o ? o.detail : null, f = typeof a == "string" ? a : Array.isArray(a) ? a.map((d) => d && typeof d == "object" && "msg" in d ? String(d.msg) : String(d)).join("; ") : `${s.status} ${s.statusText}`;
    throw new op(s.status, f, o);
  }
  return o;
}
const $ = {
  get: (e, t) => gn("GET", e + x0(t)),
  post: (e, t) => gn("POST", e, t ?? {}),
  put: (e, t) => gn("PUT", e, t ?? {}),
  patch: (e, t) => gn("PATCH", e, t ?? {}),
  del: (e) => gn("DELETE", e),
  public: {
    get: (e) => gn("GET", e, void 0, !1),
    post: (e, t) => gn("POST", e, t ?? {}, !1)
  }
};
function U0(e) {
  return e instanceof op || e instanceof Error ? e.message : String(e);
}
function ut(e) {
  var t;
  return e ? Array.isArray(e) ? { items: e, total: e.length } : { items: e.items ?? [], total: e.total ?? ((t = e.items) == null ? void 0 : t.length) ?? 0 } : { items: [], total: 0 };
}
function Ar(e, t, n, r) {
  return Ne({
    queryKey: [...e, n ?? {}],
    queryFn: async () => ut(await $.get(t, { limit: 200, ...n })),
    enabled: r == null ? void 0 : r.enabled,
    refetchInterval: r == null ? void 0 : r.refetchInterval
  });
}
function at(e, t, n = !0, r) {
  return Ne({ queryKey: e, queryFn: () => $.get(t), enabled: n, refetchInterval: r });
}
function me() {
  const e = Bi();
  return (...t) => t.forEach((n) => e.invalidateQueries({ queryKey: n }));
}
const R0 = (e) => Ne({ queryKey: ["me"], queryFn: () => $.get("/auth/me"), enabled: e, retry: !1, staleTime: 6e4 }), $0 = (e) => Ne({
  queryKey: ["dashboard", e],
  queryFn: () => $.get("/dashboard/summary", { range: e }),
  refetchInterval: 3e4
}), Q0 = (e) => Ar(["alerts"], "/alerts", e), B0 = (e) => at(["alerts", "one", e], `/alerts/${e}`, !!e);
function H0() {
  const e = me();
  return pe({
    mutationFn: (t) => $.post(`/alerts/${t}/triage`),
    onSuccess: () => e(["alerts"], ["runs"])
  });
}
const W0 = (e) => Ar(["cases"], "/cases", e), V0 = (e) => at(["cases", "one", e], `/cases/${e}`, !!e);
function K0(e) {
  const t = me();
  return pe({
    mutationFn: (n) => $.patch(`/cases/${e}`, n),
    onSuccess: () => t(["cases"])
  });
}
function q0(e) {
  const t = me();
  return pe({
    mutationFn: (n) => $.post(`/cases/${e}/comments`, { body: n }),
    onSuccess: () => t(["cases", "one", e])
  });
}
function G0(e) {
  const t = me();
  return pe({
    mutationFn: (n) => $.post(`/cases/${e}/run`, { workflow_id: n }),
    onSuccess: () => t(["cases", "one", e], ["runs"])
  });
}
const Y0 = (e) => Ar(["actions"], "/actions", e, { refetchInterval: 2e4 }), X0 = () => Ne({
  queryKey: ["actions", "catalog"],
  queryFn: async () => ut(await $.get("/actions/catalog")).items,
  staleTime: 3e5
});
function J0() {
  const e = me();
  return pe({
    mutationFn: ({ id: t, op: n, body: r }) => $.post(`/actions/${t}/${n}`, r),
    onSuccess: () => e(["actions"], ["cases"], ["dashboard"])
  });
}
const Z0 = () => Ne({
  queryKey: ["agents"],
  queryFn: async () => ut(await $.get("/agents")).items,
  refetchInterval: 15e3
}), b0 = (e) => at(["agents", "one", e], `/agents/${e}`, !!e), ew = (e, t = !0) => at(["agents", "prompt", e], `/agents/${e}/prompt`, !!e && t);
function tw(e) {
  const t = me();
  return pe({
    mutationFn: (n) => $.patch(`/agents/${e}`, n),
    onSuccess: () => t(["agents"])
  });
}
const nw = () => Ne({
  queryKey: ["skills"],
  queryFn: async () => ut(await $.get("/skills")).items
}), rw = (e) => at(["skills", "one", e], `/skills/${e}`, !!e);
function iw() {
  const e = me();
  return pe({
    mutationFn: ({ id: t, create: n, body: r }) => n ? $.post("/skills", { id: t, ...r }) : $.put(`/skills/${t}`, r),
    onSuccess: () => e(["skills"])
  });
}
const lw = () => Ne({
  queryKey: ["standards"],
  queryFn: async () => ut(await $.get("/standards")).items,
  staleTime: 12e4
}), sw = (e) => at(["standards", "one", e], `/standards/${e}`, !!e), ow = () => Ne({
  queryKey: ["workflows"],
  queryFn: async () => ut(await $.get("/workflows")).items
});
function uw() {
  const e = me();
  return pe({
    mutationFn: ({ id: t, body: n }) => $.put(`/workflows/${t}`, n),
    onSuccess: () => e(["workflows"])
  });
}
function aw() {
  const e = me();
  return pe({
    mutationFn: ({ id: t, input: n }) => $.post(`/workflows/${t}/run`, { input: n }),
    onSuccess: () => e(["runs"], ["workflows"])
  });
}
const cw = (e) => Ar(["runs"], "/runs", e, { refetchInterval: 15e3 }), fw = (e, t = !1) => at(["runs", "one", e], `/runs/${e}`, !!e, t ? 2500 : void 0);
function dw() {
  const e = me();
  return pe({
    mutationFn: ({ id: t, op: n }) => $.post(`/runs/${t}/${n}`),
    onSuccess: () => e(["runs"])
  });
}
const hw = () => Ne({
  queryKey: ["evals", "suites"],
  queryFn: async () => ut(await $.get("/evals/suites")).items
}), pw = (e) => at(["evals", "suite", e], `/evals/suites/${e}`, !!e), mw = (e) => Ar(["evals", "runs"], "/evals/runs", { suite_id: e }, { refetchInterval: 5e3 });
function yw() {
  const e = me();
  return pe({
    mutationFn: (t) => $.post(`/evals/suites/${t}/run`),
    onSuccess: () => e(["evals"])
  });
}
const vw = () => at(["policy"], "/policy");
function gw() {
  const e = me();
  return pe({ mutationFn: (t) => $.put("/policy", t), onSuccess: () => e(["policy"]) });
}
const ww = (e) => Ar(["audit"], "/audit", e), Sw = () => at(["settings"], "/settings");
function kw() {
  const e = me();
  return pe({
    mutationFn: (t) => $.put("/settings", t),
    onSuccess: () => e(["settings"], ["health"])
  });
}
const Ew = () => Ne({
  queryKey: ["providers"],
  queryFn: async () => ut(await $.get("/settings/providers")).items,
  staleTime: 6e5
}), Cw = () => Ne({ queryKey: ["users"], queryFn: async () => ut(await $.get("/users")).items }), xw = () => Ne({
  queryKey: ["roles"],
  queryFn: async () => ut(await $.get("/roles")).items,
  staleTime: 6e5
});
function Pw() {
  const e = me();
  return pe({
    mutationFn: ({ id: t, body: n }) => t ? $.patch(`/users/${t}`, n) : $.post("/users", n),
    onSuccess: () => e(["users"])
  });
}
function Rw() {
  const e = me();
  return pe({ mutationFn: (t) => $.del(`/users/${t}`), onSuccess: () => e(["users"]) });
}
const _w = () => Ne({
  queryKey: ["api-tokens"],
  queryFn: async () => ut(await $.get("/api-tokens")).items
});
function Tw() {
  const e = me();
  return pe({
    mutationFn: (t) => $.post("/api-tokens", t),
    onSuccess: () => e(["api-tokens"])
  });
}
function Lw() {
  const e = me();
  return pe({ mutationFn: (t) => $.del(`/api-tokens/${t}`), onSuccess: () => e(["api-tokens"]) });
}
const Nw = () => at(["health"], "/system/health", !0, 15e3), Ow = (e, t, n) => Ne({
  queryKey: ["metrics", e, t, n],
  queryFn: () => $.get("/metrics/timeseries", { metric: e, range: t, agent_id: n }),
  refetchInterval: 3e4
}), up = v.createContext(null);
function _0({ children: e }) {
  const t = Bi(), [n, r] = v.useState(() => sp()), i = R0(!!n), l = v.useCallback(() => {
    bl(null), r(null), t.clear();
  }, [t]);
  v.useEffect(() => {
    P0(() => {
      r(null), t.clear();
    });
  }, [t]);
  const s = v.useCallback(
    async (f, d) => {
      const p = await $.public.post("/auth/login", { email: f, password: d });
      return bl(p.access_token), r(p.access_token), t.setQueryData(["me"], p.user), p.user;
    },
    [t]
  ), o = n ? i.data ?? null : null, u = v.useCallback(
    (f) => {
      if (!f) return !0;
      if (!o) return !1;
      const d = new Set(o.permissions);
      return d.has("*") || o.role === "admin" ? !0 : (Array.isArray(f) ? f : [f]).some((p) => d.has(p));
    },
    [o]
  ), a = v.useMemo(
    () => ({ user: o, token: n, loading: !!n && i.isLoading, login: s, logout: l, can: u }),
    [o, n, i.isLoading, s, l, u]
  );
  return /* @__PURE__ */ j.jsx(up.Provider, { value: a, children: e });
}
function Fw() {
  const e = v.useContext(up);
  if (!e) throw new Error("AuthProvider missing");
  return e;
}
const T0 = [
  "run.started",
  "run.step",
  "run.finished",
  "case.created",
  "case.updated",
  "action.created",
  "action.updated",
  "alert.ingested",
  "agent.status"
], L0 = {
  "run.started": [["runs"], ["agents"]],
  "run.step": [],
  "run.finished": [["runs"], ["agents"], ["cases"], ["dashboard"]],
  "case.created": [["cases"], ["dashboard"]],
  "case.updated": [["cases"]],
  "action.created": [["actions"], ["cases"], ["dashboard"]],
  "action.updated": [["actions"], ["cases"], ["dashboard"]],
  "alert.ingested": [["alerts"], ["dashboard"]],
  "agent.status": [["agents"]]
}, ap = v.createContext({ events: [], connected: !1, subscribe: () => () => {
} });
function N0({ token: e, children: t }) {
  const n = Bi(), [r, i] = v.useState([]), [l, s] = v.useState(!1), o = v.useRef(/* @__PURE__ */ new Set()), u = v.useRef(/* @__PURE__ */ new Set()), a = v.useRef(null);
  v.useEffect(() => {
    if (!e || typeof EventSource > "u") return;
    let d = null, p = null, g = !1;
    const w = (x) => {
      x.forEach((h) => u.current.add(JSON.stringify(h))), !a.current && (a.current = window.setTimeout(() => {
        u.current.forEach((h) => n.invalidateQueries({ queryKey: JSON.parse(h) })), u.current.clear(), a.current = null;
      }, 800));
    }, S = () => {
      d = new EventSource(`${lp}/events/stream?token=${encodeURIComponent(e)}`), d.onopen = () => s(!0), d.onerror = () => {
        s(!1), d == null || d.close(), g || (p = window.setTimeout(S, 5e3));
      };
      for (const x of T0)
        d.addEventListener(x, (h) => {
          let c = {};
          try {
            c = JSON.parse(h.data);
          } catch {
          }
          const m = { type: x, data: c, at: Date.now() };
          i((E) => [m, ...E].slice(0, 200)), o.current.forEach((E) => E(m)), w(L0[x]);
          const k = typeof c.run_id == "string" ? c.run_id : typeof c.id == "string" ? c.id : null;
          x.startsWith("run.") && k && w([["runs", "one", k]]);
        });
    };
    return S(), () => {
      g = !0, d == null || d.close(), p && clearTimeout(p), s(!1);
    };
  }, [e, n]);
  const f = (d) => (o.current.add(d), () => {
    o.current.delete(d);
  });
  return /* @__PURE__ */ j.jsx(ap.Provider, { value: { events: r, connected: l, subscribe: f }, children: t });
}
const Mw = () => v.useContext(ap), Yr = {
  dashboard: v.lazy(() => import("./Dashboard-Dz2ZAbeK.js")),
  alerts: v.lazy(() => import("./Alerts-DIYlI_24.js")),
  cases: v.lazy(() => import("./Cases-C92RqW1P.js")),
  case: v.lazy(() => import("./CaseDetail-BpWIR_zc.js")),
  approvals: v.lazy(() => import("./Approvals-QbpIs0om.js")),
  agents: v.lazy(() => import("./Agents-CXwq4JOJ.js")),
  agent: v.lazy(() => import("./AgentDetail-CL1Ycdvp.js")),
  swarm: v.lazy(() => import("./Swarm-D6USIZXS.js")),
  skills: v.lazy(() => import("./Skills-BtlDBWmW.js")),
  workflows: v.lazy(() => import("./Workflows-Dax0WV0W.js")),
  playground: v.lazy(() => import("./Playground-DFpJOzUl.js")),
  evals: v.lazy(() => import("./Evals-C7Gm2J2q.js")),
  health: v.lazy(() => import("./Health-DaLQXlpt.js")),
  runs: v.lazy(() => import("./Runs-8PnT5Dgz.js")),
  run: v.lazy(() => import("./RunDetail-DQrMNYI9.js")),
  metrics: v.lazy(() => import("./Metrics-BuPmiPIM.js")),
  policy: v.lazy(() => import("./Policy-DYMGg4Gw.js")),
  standards: v.lazy(() => import("./Standards-qV2nBZ26.js")),
  audit: v.lazy(() => import("./Audit-BiGs_s0X.js")),
  settings: v.lazy(() => import("./Settings-Bc2jUNQ3.js")),
  users: v.lazy(() => import("./Users-D-FN7WR9.js")),
  roles: v.lazy(() => import("./Roles-Bh_5qc9f.js")),
  "api-tokens": v.lazy(() => import("./ApiTokens-BHr8hlIV.js")),
  account: v.lazy(() => import("./Account-LI6x7Y4n.js"))
};
function O0({ opts: e }) {
  const t = ot();
  return v.useEffect(() => {
    const n = t.pathname + t.search;
    n !== e.path && e.onNavigate(n);
  }, [t.pathname, t.search, e]), null;
}
function zw(e, t) {
  bl("local-simulation-only");
  const n = new qg({ defaultOptions: { queries: { retry: !1, staleTime: 1e3, refetchOnWindowFocus: !1 } } }), r = yh(e);
  return r.render(/* @__PURE__ */ j.jsx(kg, { client: n, children: /* @__PURE__ */ j.jsx(o0, { children: /* @__PURE__ */ j.jsx(C0, { children: /* @__PURE__ */ j.jsx(Uv, { initialEntries: [t.path], children: /* @__PURE__ */ j.jsx(_0, { children: /* @__PURE__ */ j.jsxs(N0, { token: "local-simulation-only", children: [
    /* @__PURE__ */ j.jsx(O0, { opts: t }),
    /* @__PURE__ */ j.jsx(v.Suspense, { fallback: /* @__PURE__ */ j.jsx("div", { style: { padding: 24 }, children: "Loading capability..." }), children: /* @__PURE__ */ j.jsxs(Qv, { children: [
      /* @__PURE__ */ j.jsx(kn, { path: "/", element: /* @__PURE__ */ j.jsx(Yr.dashboard, {}) }),
      ["alerts", "cases", "approvals", "agents", "swarm", "skills", "workflows", "playground", "evals", "health", "runs", "metrics", "policy", "standards", "audit", "settings", "users", "roles", "api-tokens", "account"].map((i) => {
        const l = Yr[i];
        return /* @__PURE__ */ j.jsx(kn, { path: "/" + i, element: /* @__PURE__ */ j.jsx(l, {}) }, i);
      }),
      /* @__PURE__ */ j.jsx(kn, { path: "/agents/:id", element: /* @__PURE__ */ j.jsx(Yr.agent, {}) }),
      /* @__PURE__ */ j.jsx(kn, { path: "/cases/:id", element: /* @__PURE__ */ j.jsx(Yr.case, {}) }),
      /* @__PURE__ */ j.jsx(kn, { path: "/runs/:id", element: /* @__PURE__ */ j.jsx(Yr.run, {}) }),
      /* @__PURE__ */ j.jsx(kn, { path: "*", element: /* @__PURE__ */ j.jsx("div", { style: { padding: 24 }, children: "Unknown capability route." }) })
    ] }) })
  ] }) }) }) }) }) })), () => {
    r.unmount(), n.clear();
  };
}
export {
  gw as $,
  b0 as A,
  tw as B,
  g0 as C,
  nw as D,
  Ew as E,
  ew as F,
  cw as G,
  rw as H,
  iw as I,
  uw as J,
  aw as K,
  Uh as L,
  $ as M,
  hw as N,
  pw as O,
  mw as P,
  yw as Q,
  Nw as R,
  fw as S,
  S0 as T,
  dw as U,
  Ow as V,
  $y as W,
  hp as X,
  z0 as Y,
  j0 as Z,
  X0 as _,
  E0 as a,
  lw as a0,
  sw as a1,
  ww as a2,
  Sw as a3,
  kw as a4,
  Rw as a5,
  xw as a6,
  Pw as a7,
  _w as a8,
  Tw as a9,
  Lw as aa,
  M0 as ab,
  k0 as ac,
  zw as ad,
  Mw as b,
  ws as c,
  zh as d,
  D0 as e,
  Q0 as f,
  B0 as g,
  H0 as h,
  Fw as i,
  j,
  A0 as k,
  U0 as l,
  W0 as m,
  I0 as n,
  V0 as o,
  K0 as p,
  Cw as q,
  v as r,
  q0 as s,
  ow as t,
  $0 as u,
  G0 as v,
  Y0 as w,
  vw as x,
  J0 as y,
  Z0 as z
};
