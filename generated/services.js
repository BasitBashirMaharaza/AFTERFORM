var Pc = { exports: {} }, Zl = {};
var Yp;
function JT() {
  if (Yp) return Zl;
  Yp = 1;
  var a = /* @__PURE__ */ Symbol.for("react.transitional.element"), l = /* @__PURE__ */ Symbol.for("react.fragment");
  function o(r, f, d) {
    var h = null;
    if (d !== void 0 && (h = "" + d), f.key !== void 0 && (h = "" + f.key), "key" in f) {
      d = {};
      for (var y in f)
        y !== "key" && (d[y] = f[y]);
    } else d = f;
    return f = d.ref, {
      $$typeof: a,
      type: r,
      key: h,
      ref: f !== void 0 ? f : null,
      props: d
    };
  }
  return Zl.Fragment = l, Zl.jsx = o, Zl.jsxs = o, Zl;
}
var qp;
function PT() {
  return qp || (qp = 1, Pc.exports = JT()), Pc.exports;
}
var A = PT(), Fc = { exports: {} }, ut = {};
var Gp;
function FT() {
  if (Gp) return ut;
  Gp = 1;
  var a = /* @__PURE__ */ Symbol.for("react.transitional.element"), l = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), f = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), h = /* @__PURE__ */ Symbol.for("react.context"), y = /* @__PURE__ */ Symbol.for("react.forward_ref"), S = /* @__PURE__ */ Symbol.for("react.suspense"), v = /* @__PURE__ */ Symbol.for("react.memo"), g = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), b = /* @__PURE__ */ Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function N(x) {
    return x === null || typeof x != "object" ? null : (x = _ && x[_] || x["@@iterator"], typeof x == "function" ? x : null);
  }
  var U = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, j = Object.assign, H = {};
  function G(x, L, nt) {
    this.props = x, this.context = L, this.refs = H, this.updater = nt || U;
  }
  G.prototype.isReactComponent = {}, G.prototype.setState = function(x, L) {
    if (typeof x != "object" && typeof x != "function" && x != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, x, L, "setState");
  }, G.prototype.forceUpdate = function(x) {
    this.updater.enqueueForceUpdate(this, x, "forceUpdate");
  };
  function X() {
  }
  X.prototype = G.prototype;
  function J(x, L, nt) {
    this.props = x, this.context = L, this.refs = H, this.updater = nt || U;
  }
  var B = J.prototype = new X();
  B.constructor = J, j(B, G.prototype), B.isPureReactComponent = !0;
  var $ = Array.isArray;
  function Z() {
  }
  var q = { H: null, A: null, T: null, S: null }, mt = Object.prototype.hasOwnProperty;
  function F(x, L, nt) {
    var it = nt.ref;
    return {
      $$typeof: a,
      type: x,
      key: L,
      ref: it !== void 0 ? it : null,
      props: nt
    };
  }
  function vt(x, L) {
    return F(x.type, L, x.props);
  }
  function Mt(x) {
    return typeof x == "object" && x !== null && x.$$typeof === a;
  }
  function kt(x) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + x.replace(/[=:]/g, function(nt) {
      return L[nt];
    });
  }
  var ot = /\/+/g;
  function rt(x, L) {
    return typeof x == "object" && x !== null && x.key != null ? kt("" + x.key) : L.toString(36);
  }
  function Y(x) {
    switch (x.status) {
      case "fulfilled":
        return x.value;
      case "rejected":
        throw x.reason;
      default:
        switch (typeof x.status == "string" ? x.then(Z, Z) : (x.status = "pending", x.then(
          function(L) {
            x.status === "pending" && (x.status = "fulfilled", x.value = L);
          },
          function(L) {
            x.status === "pending" && (x.status = "rejected", x.reason = L);
          }
        )), x.status) {
          case "fulfilled":
            return x.value;
          case "rejected":
            throw x.reason;
        }
    }
    throw x;
  }
  function at(x, L, nt, it, Et) {
    var xt = typeof x;
    (xt === "undefined" || xt === "boolean") && (x = null);
    var Dt = !1;
    if (x === null) Dt = !0;
    else
      switch (xt) {
        case "bigint":
        case "string":
        case "number":
          Dt = !0;
          break;
        case "object":
          switch (x.$$typeof) {
            case a:
            case l:
              Dt = !0;
              break;
            case g:
              return Dt = x._init, at(
                Dt(x._payload),
                L,
                nt,
                it,
                Et
              );
          }
      }
    if (Dt)
      return Et = Et(x), Dt = it === "" ? "." + rt(x, 0) : it, $(Et) ? (nt = "", Dt != null && (nt = Dt.replace(ot, "$&/") + "/"), at(Et, L, nt, "", function(Mn) {
        return Mn;
      })) : Et != null && (Mt(Et) && (Et = vt(
        Et,
        nt + (Et.key == null || x && x.key === Et.key ? "" : ("" + Et.key).replace(
          ot,
          "$&/"
        ) + "/") + Dt
      )), L.push(Et)), 1;
    Dt = 0;
    var tt = it === "" ? "." : it + ":";
    if ($(x))
      for (var st = 0; st < x.length; st++)
        it = x[st], xt = tt + rt(it, st), Dt += at(
          it,
          L,
          nt,
          xt,
          Et
        );
    else if (st = N(x), typeof st == "function")
      for (x = st.call(x), st = 0; !(it = x.next()).done; )
        it = it.value, xt = tt + rt(it, st++), Dt += at(
          it,
          L,
          nt,
          xt,
          Et
        );
    else if (xt === "object") {
      if (typeof x.then == "function")
        return at(
          Y(x),
          L,
          nt,
          it,
          Et
        );
      throw L = String(x), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(x).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Dt;
  }
  function k(x, L, nt) {
    if (x == null) return x;
    var it = [], Et = 0;
    return at(x, it, "", "", function(xt) {
      return L.call(nt, xt, Et++);
    }), it;
  }
  function ht(x) {
    if (x._status === -1) {
      var L = x._result, nt = L();
      nt.then(
        function(it) {
          (x._status === 0 || x._status === -1) && (x._status = 1, x._result = it, nt.status === void 0 && (nt.status = "fulfilled", nt.value = it));
        },
        function(it) {
          (x._status === 0 || x._status === -1) && (x._status = 2, x._result = it, nt.status === void 0 && (nt.status = "rejected", nt.reason = it));
        }
      ), x._status === -1 && (x._status = 0, x._result = nt);
    }
    if (x._status === 1) return x._result.default;
    throw x._result;
  }
  var yt = typeof reportError == "function" ? reportError : function(x) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof x == "object" && x !== null && typeof x.message == "string" ? String(x.message) : String(x),
        error: x
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", x);
      return;
    }
    console.error(x);
  };
  function $t(x) {
    var L = q.T, nt = {};
    nt.types = L !== null ? L.types : null, q.T = nt;
    try {
      var it = x(), Et = q.S;
      Et !== null && Et(nt, it), typeof it == "object" && it !== null && typeof it.then == "function" && it.then(Z, yt);
    } catch (xt) {
      yt(xt);
    } finally {
      L !== null && nt.types !== null && (L.types = nt.types), q.T = L;
    }
  }
  function We(x) {
    var L = q.T;
    if (L !== null) {
      var nt = L.types;
      nt === null ? L.types = [x] : nt.indexOf(x) === -1 && nt.push(x);
    } else $t(We.bind(null, x));
  }
  var bi = {
    map: k,
    forEach: function(x, L, nt) {
      k(
        x,
        function() {
          L.apply(this, arguments);
        },
        nt
      );
    },
    count: function(x) {
      var L = 0;
      return k(x, function() {
        L++;
      }), L;
    },
    toArray: function(x) {
      return k(x, function(L) {
        return L;
      }) || [];
    },
    only: function(x) {
      if (!Mt(x))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return x;
    }
  };
  return ut.Activity = p, ut.Children = bi, ut.Component = G, ut.Fragment = o, ut.Profiler = f, ut.PureComponent = J, ut.StrictMode = r, ut.Suspense = S, ut.ViewTransition = b, ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = q, ut.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(x) {
      return q.H.useMemoCache(x);
    }
  }, ut.addTransitionType = We, ut.cache = function(x) {
    return function() {
      return x.apply(null, arguments);
    };
  }, ut.cacheSignal = function() {
    return null;
  }, ut.cloneElement = function(x, L, nt) {
    if (x == null)
      throw Error(
        "The argument must be a React element, but you passed " + x + "."
      );
    var it = j({}, x.props), Et = x.key;
    if (L != null)
      for (xt in L.key !== void 0 && (Et = "" + L.key), L)
        !mt.call(L, xt) || xt === "key" || xt === "__self" || xt === "__source" || xt === "ref" && L.ref === void 0 || (it[xt] = L[xt]);
    var xt = arguments.length - 2;
    if (xt === 1) it.children = nt;
    else if (1 < xt) {
      for (var Dt = Array(xt), tt = 0; tt < xt; tt++)
        Dt[tt] = arguments[tt + 2];
      it.children = Dt;
    }
    return F(x.type, Et, it);
  }, ut.createContext = function(x) {
    return x = {
      $$typeof: h,
      _currentValue: x,
      _currentValue2: x,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, x.Provider = x, x.Consumer = {
      $$typeof: d,
      _context: x
    }, x;
  }, ut.createElement = function(x, L, nt) {
    var it, Et = {}, xt = null;
    if (L != null)
      for (it in L.key !== void 0 && (xt = "" + L.key), L)
        mt.call(L, it) && it !== "key" && it !== "__self" && it !== "__source" && (Et[it] = L[it]);
    var Dt = arguments.length - 2;
    if (Dt === 1) Et.children = nt;
    else if (1 < Dt) {
      for (var tt = Array(Dt), st = 0; st < Dt; st++)
        tt[st] = arguments[st + 2];
      Et.children = tt;
    }
    if (x && x.defaultProps)
      for (it in Dt = x.defaultProps, Dt)
        Et[it] === void 0 && (Et[it] = Dt[it]);
    return F(x, xt, Et);
  }, ut.createRef = function() {
    return { current: null };
  }, ut.forwardRef = function(x) {
    return { $$typeof: y, render: x };
  }, ut.isValidElement = Mt, ut.lazy = function(x) {
    return {
      $$typeof: g,
      _payload: { _status: -1, _result: x },
      _init: ht
    };
  }, ut.memo = function(x, L) {
    return {
      $$typeof: v,
      type: x,
      compare: L === void 0 ? null : L
    };
  }, ut.startTransition = $t, ut.unstable_useCacheRefresh = function() {
    return q.H.useCacheRefresh();
  }, ut.use = function(x) {
    return q.H.use(x);
  }, ut.useActionState = function(x, L, nt) {
    return q.H.useActionState(x, L, nt);
  }, ut.useCallback = function(x, L) {
    return q.H.useCallback(x, L);
  }, ut.useContext = function(x) {
    return q.H.useContext(x);
  }, ut.useDebugValue = function() {
  }, ut.useDeferredValue = function(x, L) {
    return q.H.useDeferredValue(x, L);
  }, ut.useEffect = function(x, L) {
    return q.H.useEffect(x, L);
  }, ut.useEffectEvent = function(x) {
    return q.H.useEffectEvent(x);
  }, ut.useId = function() {
    return q.H.useId();
  }, ut.useImperativeHandle = function(x, L, nt) {
    return q.H.useImperativeHandle(x, L, nt);
  }, ut.useInsertionEffect = function(x, L) {
    return q.H.useInsertionEffect(x, L);
  }, ut.useLayoutEffect = function(x, L) {
    return q.H.useLayoutEffect(x, L);
  }, ut.useMemo = function(x, L) {
    return q.H.useMemo(x, L);
  }, ut.useOptimistic = function(x, L) {
    return q.H.useOptimistic(x, L);
  }, ut.useReducer = function(x, L, nt) {
    return q.H.useReducer(x, L, nt);
  }, ut.useRef = function(x) {
    return q.H.useRef(x);
  }, ut.useState = function(x) {
    return q.H.useState(x);
  }, ut.useSyncExternalStore = function(x, L, nt) {
    return q.H.useSyncExternalStore(
      x,
      L,
      nt
    );
  }, ut.useTransition = function() {
    return q.H.useTransition();
  }, ut.version = "19.3.1", ut;
}
var Xp;
function qf() {
  return Xp || (Xp = 1, Fc.exports = FT()), Fc.exports;
}
var K = qf(), kc = { exports: {} }, Kl = {}, Wc = { exports: {} }, Ic = {};
var Qp;
function kT() {
  return Qp || (Qp = 1, (function(a) {
    function l(Y, at) {
      var k = Y.length;
      Y.push(at);
      t: for (; 0 < k; ) {
        var ht = k - 1 >>> 1, yt = Y[ht];
        if (0 < f(yt, at))
          Y[ht] = at, Y[k] = yt, k = ht;
        else break t;
      }
    }
    function o(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function r(Y) {
      if (Y.length === 0) return null;
      var at = Y[0], k = Y.pop();
      if (k !== at) {
        Y[0] = k;
        t: for (var ht = 0, yt = Y.length, $t = yt >>> 1; ht < $t; ) {
          var We = 2 * (ht + 1) - 1, bi = Y[We], x = We + 1, L = Y[x];
          if (0 > f(bi, k))
            x < yt && 0 > f(L, bi) ? (Y[ht] = L, Y[x] = k, ht = x) : (Y[ht] = bi, Y[We] = k, ht = We);
          else if (x < yt && 0 > f(L, k))
            Y[ht] = L, Y[x] = k, ht = x;
          else break t;
        }
      }
      return at;
    }
    function f(Y, at) {
      var k = Y.sortIndex - at.sortIndex;
      return k !== 0 ? k : Y.id - at.id;
    }
    if (a.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      a.unstable_now = function() {
        return d.now();
      };
    } else {
      var h = Date, y = h.now();
      a.unstable_now = function() {
        return h.now() - y;
      };
    }
    var S = [], v = [], g = 1, p = null, b = 3, _ = !1, N = !1, U = !1, j = !1, H = typeof setTimeout == "function" ? setTimeout : null, G = typeof clearTimeout == "function" ? clearTimeout : null, X = typeof setImmediate < "u" ? setImmediate : null;
    function J(Y) {
      for (var at = o(v); at !== null; ) {
        if (at.callback === null) r(v);
        else if (at.startTime <= Y)
          r(v), at.sortIndex = at.expirationTime, l(S, at);
        else break;
        at = o(v);
      }
    }
    function B(Y) {
      if (U = !1, J(Y), !N)
        if (o(S) !== null)
          N = !0, $ || ($ = !0, Mt());
        else {
          var at = o(v);
          at !== null && rt(B, at.startTime - Y);
        }
    }
    var $ = !1, Z = -1, q = 5, mt = -1;
    function F() {
      return j ? !0 : !(a.unstable_now() - mt < q);
    }
    function vt() {
      if (j = !1, $) {
        var Y = a.unstable_now();
        mt = Y;
        var at = !0;
        try {
          t: {
            N = !1, U && (U = !1, G(Z), Z = -1), _ = !0;
            var k = b;
            try {
              e: {
                for (J(Y), p = o(S); p !== null && !(p.expirationTime > Y && F()); ) {
                  var ht = p.callback;
                  if (typeof ht == "function") {
                    p.callback = null, b = p.priorityLevel;
                    var yt = ht(
                      p.expirationTime <= Y
                    );
                    if (Y = a.unstable_now(), typeof yt == "function") {
                      p.callback = yt, J(Y), at = !0;
                      break e;
                    }
                    p === o(S) && r(S), J(Y);
                  } else r(S);
                  p = o(S);
                }
                if (p !== null) at = !0;
                else {
                  var $t = o(v);
                  $t !== null && rt(
                    B,
                    $t.startTime - Y
                  ), at = !1;
                }
              }
              break t;
            } finally {
              p = null, b = k, _ = !1;
            }
            at = void 0;
          }
        } finally {
          at ? Mt() : $ = !1;
        }
      }
    }
    var Mt;
    if (typeof X == "function")
      Mt = function() {
        X(vt);
      };
    else if (typeof MessageChannel < "u") {
      var kt = new MessageChannel(), ot = kt.port2;
      kt.port1.onmessage = vt, Mt = function() {
        ot.postMessage(null);
      };
    } else
      Mt = function() {
        H(vt, 0);
      };
    function rt(Y, at) {
      Z = H(function() {
        Y(a.unstable_now());
      }, at);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, a.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : q = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, a.unstable_next = function(Y) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var at = 3;
          break;
        default:
          at = b;
      }
      var k = b;
      b = at;
      try {
        return Y();
      } finally {
        b = k;
      }
    }, a.unstable_requestPaint = function() {
      j = !0;
    }, a.unstable_runWithPriority = function(Y, at) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var k = b;
      b = Y;
      try {
        return at();
      } finally {
        b = k;
      }
    }, a.unstable_scheduleCallback = function(Y, at, k) {
      var ht = a.unstable_now();
      switch (typeof k == "object" && k !== null ? (k = k.delay, k = typeof k == "number" && 0 < k ? ht + k : ht) : k = ht, Y) {
        case 1:
          var yt = -1;
          break;
        case 2:
          yt = 250;
          break;
        case 5:
          yt = 1073741823;
          break;
        case 4:
          yt = 1e4;
          break;
        default:
          yt = 5e3;
      }
      return yt = k + yt, Y = {
        id: g++,
        callback: at,
        priorityLevel: Y,
        startTime: k,
        expirationTime: yt,
        sortIndex: -1
      }, k > ht ? (Y.sortIndex = k, l(v, Y), o(S) === null && Y === o(v) && (U ? (G(Z), Z = -1) : U = !0, rt(B, k - ht))) : (Y.sortIndex = yt, l(S, Y), N || _ || (N = !0, $ || ($ = !0, Mt()))), Y;
    }, a.unstable_shouldYield = F, a.unstable_wrapCallback = function(Y) {
      var at = b;
      return function() {
        var k = b;
        b = at;
        try {
          return Y.apply(this, arguments);
        } finally {
          b = k;
        }
      };
    };
  })(Ic)), Ic;
}
var Zp;
function WT() {
  return Zp || (Zp = 1, Wc.exports = kT()), Wc.exports;
}
var $c = { exports: {} }, fe = {};
var Kp;
function IT() {
  if (Kp) return fe;
  Kp = 1;
  var a = qf();
  function l(g) {
    var p = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        p += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + g + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o() {
  }
  var r = {
    d: {
      f: o,
      r: function() {
        throw Error(l(522));
      },
      D: o,
      C: o,
      L: o,
      m: o,
      X: o,
      S: o,
      M: o
    },
    p: 0,
    findDOMNode: null
  }, f = /* @__PURE__ */ Symbol.for("react.portal"), d = /* @__PURE__ */ Symbol.for("react.recoverable"), h = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function y(g, p, b) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: _ == null ? null : _ === h ? h : "" + _,
      children: g,
      containerInfo: p,
      implementation: b
    };
  }
  var S = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(g, p) {
    if (g === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, fe.browser = function(g) {
    return { $$typeof: d, _reason: g };
  }, fe.createPortal = function(g, p) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(l(299));
    return y(g, p, null, b);
  }, fe.flushSync = function(g) {
    var p = S.T, b = r.p;
    try {
      if (S.T = null, r.p = 2, g) return g();
    } finally {
      S.T = p, r.p = b, r.d.f();
    }
  }, fe.preconnect = function(g, p) {
    typeof g == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, r.d.C(g, p));
  }, fe.prefetchDNS = function(g) {
    typeof g == "string" && r.d.D(g);
  }, fe.preinit = function(g, p) {
    if (typeof g == "string" && p && typeof p.as == "string") {
      var b = p.as, _ = v(b, p.crossOrigin), N = typeof p.integrity == "string" ? p.integrity : void 0, U = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      b === "style" ? r.d.S(
        g,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: _,
          integrity: N,
          fetchPriority: U
        }
      ) : b === "script" && r.d.X(g, {
        crossOrigin: _,
        integrity: N,
        fetchPriority: U,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, fe.preinitModule = function(g, p) {
    if (typeof g == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var b = v(
            p.as,
            p.crossOrigin
          );
          r.d.M(g, {
            crossOrigin: b,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && r.d.M(g);
  }, fe.preload = function(g, p) {
    if (typeof g == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var b = p.as, _ = v(b, p.crossOrigin);
      r.d.L(g, b, {
        crossOrigin: _,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, fe.preloadModule = function(g, p) {
    if (typeof g == "string")
      if (p) {
        var b = v(p.as, p.crossOrigin);
        r.d.m(g, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: b,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else r.d.m(g);
  }, fe.requestFormReset = function(g) {
    r.d.r(g);
  }, fe.unstable_batchedUpdates = function(g, p) {
    return g(p);
  }, fe.useFormState = function(g, p, b) {
    return S.H.useFormState(g, p, b);
  }, fe.useFormStatus = function() {
    return S.H.useHostTransitionStatus();
  }, fe.version = "19.3.1", fe;
}
var Jp;
function fv() {
  if (Jp) return $c.exports;
  Jp = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (l) {
        console.error(l);
      }
  }
  return a(), $c.exports = IT(), $c.exports;
}
var Pp;
function $T() {
  if (Pp) return Kl;
  Pp = 1;
  var a = WT(), l = qf(), o = fv();
  function r(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        e += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function d(t) {
    for (var e = t, n = e; n && !n.alternate; )
      e = n, (e.flags & 4098) !== 0 && (t = e.return), n = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function h(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function S(t) {
    if (d(t) !== t)
      throw Error(r(188));
  }
  function v(t) {
    var e = t.alternate;
    if (!e) {
      if (e = d(t), e === null) throw Error(r(188));
      return e !== t ? null : t;
    }
    for (var n = t, i = e; ; ) {
      var s = n.return;
      if (s === null) break;
      var u = s.alternate;
      if (u === null) {
        if (i = s.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (s.child === u.child) {
        for (u = s.child; u; ) {
          if (u === n) return S(s), t;
          if (u === i) return S(s), e;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== i.return) n = s, i = u;
      else {
        for (var c = !1, m = s.child; m; ) {
          if (m === n) {
            c = !0, n = s, i = u;
            break;
          }
          if (m === i) {
            c = !0, i = s, n = u;
            break;
          }
          m = m.sibling;
        }
        if (!c) {
          for (m = u.child; m; ) {
            if (m === n) {
              c = !0, n = u, i = s;
              break;
            }
            if (m === i) {
              c = !0, i = u, n = s;
              break;
            }
            m = m.sibling;
          }
          if (!c) throw Error(r(189));
        }
      }
      if (n.alternate !== i) throw Error(r(190));
    }
    if (n.tag !== 3) throw Error(r(188));
    return n.stateNode.current === n ? t : e;
  }
  function g(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = g(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function p(t, e, n, i, s, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, i, s, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && p(
        t.child,
        e,
        n,
        i,
        s,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function b(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function _(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function N(t) {
    var e = [null, null], n = b(t);
    return n === null || U(
      e,
      t,
      n.child,
      { foundSelf: !1 }
    ), e;
  }
  function U(t, e, n, i) {
    for (; n !== null; ) {
      if (n === e) i.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (i.foundSelf) return t[1] = n, !0;
        t[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && U(
        t,
        e,
        n.child,
        i
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function j(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var H = null, G = null;
  function X(t, e, n) {
    return t === n ? !0 : t === e ? (H = t, !0) : !1;
  }
  function J(t, e, n) {
    return t === n ? (G = t, !1) : t === e ? (G !== null && (H = t), !0) : !1;
  }
  function B(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function $(t, e, n) {
    for (var i = 0, s = t; s; s = n(s)) i++;
    s = 0;
    for (var u = e; u; u = n(u)) s++;
    for (; 0 < i - s; ) t = n(t), i--;
    for (; 0 < s - i; ) e = n(e), s--;
    for (; i--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = n(t), e = n(e);
    }
    return null;
  }
  var Z = Object.assign, q = /* @__PURE__ */ Symbol.for("react.element"), mt = /* @__PURE__ */ Symbol.for("react.transitional.element"), F = /* @__PURE__ */ Symbol.for("react.portal"), vt = /* @__PURE__ */ Symbol.for("react.fragment"), Mt = /* @__PURE__ */ Symbol.for("react.strict_mode"), kt = /* @__PURE__ */ Symbol.for("react.profiler"), ot = /* @__PURE__ */ Symbol.for("react.consumer"), rt = /* @__PURE__ */ Symbol.for("react.context"), Y = /* @__PURE__ */ Symbol.for("react.forward_ref"), at = /* @__PURE__ */ Symbol.for("react.suspense"), k = /* @__PURE__ */ Symbol.for("react.suspense_list"), ht = /* @__PURE__ */ Symbol.for("react.memo"), yt = /* @__PURE__ */ Symbol.for("react.lazy"), $t = /* @__PURE__ */ Symbol.for("react.activity"), We = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), bi = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), x = /* @__PURE__ */ Symbol.for("react.view_transition"), L = /* @__PURE__ */ Symbol.for("react.recoverable"), nt = Symbol.iterator;
  function it(t) {
    return t === null || typeof t != "object" ? null : (t = nt && t[nt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Et = /* @__PURE__ */ Symbol.for("react.client.reference");
  function xt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Et ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case vt:
        return "Fragment";
      case kt:
        return "Profiler";
      case Mt:
        return "StrictMode";
      case at:
        return "Suspense";
      case k:
        return "SuspenseList";
      case $t:
        return "Activity";
      case x:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case F:
          return "Portal";
        case rt:
          return t.displayName || "Context";
        case ot:
          return (t._context.displayName || "Context") + ".Consumer";
        case Y:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case ht:
          return e = t.displayName || null, e !== null ? e : xt(t.type) || "Memo";
        case yt:
          e = t._payload, t = t._init;
          try {
            return xt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Dt = Array.isArray, tt = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, st = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Mn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ho = [], Wi = -1;
  function on(t) {
    return { current: t };
  }
  function ae(t) {
    0 > Wi || (t.current = ho[Wi], ho[Wi] = null, Wi--);
  }
  function Ut(t, e) {
    Wi++, ho[Wi] = t.current, t.current = e;
  }
  var rn = on(null), Wa = on(null), Gn = on(null), os = on(null);
  function rs(t, e) {
    switch (Ut(Gn, e), Ut(Wa, t), Ut(rn, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Fy(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Fy(e), t = ky(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    ae(rn), Ut(rn, t);
  }
  function Ii() {
    ae(rn), ae(Wa), ae(Gn);
  }
  function mo(t) {
    var e = t.memoizedState;
    e !== null && (Ha._currentValue = e.memoizedState, Ut(os, t)), e = rn.current;
    var n = ky(e, t.type);
    e !== n && (Ut(Wa, t), Ut(rn, n));
  }
  function cs(t) {
    Wa.current === t && (ae(rn), ae(Wa)), os.current === t && (ae(os), Ha._currentValue = Mn);
  }
  var yo, ph;
  function Xn(t) {
    if (yo === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        yo = e && e[1] || "", ph = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + yo + t + ph;
  }
  var po = !1;
  function go(t, e) {
    if (!t || po) return "";
    po = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var w = function() {
                throw Error();
              };
              if (Object.defineProperty(w.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(w, []);
                } catch (Q) {
                  var M = Q;
                }
                Reflect.construct(t, [], w);
              } else {
                try {
                  w.call();
                } catch (Q) {
                  M = Q;
                }
                w = !1;
                try {
                  var R = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), w = !0, new t();
                } finally {
                  w && (R !== void 0 ? Object.defineProperty(t.prototype, "props", R) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Q) {
                M = Q;
              }
              (w = t()) && typeof w.catch == "function" && w.catch(function() {
              });
            }
          } catch (Q) {
            if (Q && M && typeof Q.stack == "string")
              return [Q.stack, M.stack];
          }
          return [null, null];
        }
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name"
      );
      s && s.configurable && Object.defineProperty(
        i.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = i.DetermineComponentFrameRoot(), c = u[0], m = u[1];
      if (c && m) {
        var T = c.split(`
`), C = m.split(`
`);
        for (s = i = 0; i < T.length && !T[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; s < C.length && !C[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (i === T.length || s === C.length)
          for (i = T.length - 1, s = C.length - 1; 1 <= i && 0 <= s && T[i] !== C[s]; )
            s--;
        for (; 1 <= i && 0 <= s; i--, s--)
          if (T[i] !== C[s]) {
            if (i !== 1 || s !== 1)
              do
                if (i--, s--, 0 > s || T[i] !== C[s]) {
                  var z = `
` + T[i].replace(" at new ", " at ");
                  return t.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", t.displayName)), z;
                }
              while (1 <= i && 0 <= s);
            break;
          }
      }
    } finally {
      po = !1, Error.prepareStackTrace = n;
    }
    return (n = t ? t.displayName || t.name : "") ? Xn(n) : "";
  }
  function W0(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Xn(t.type);
      case 16:
        return Xn("Lazy");
      case 13:
        return t.child !== e && e !== null ? Xn("Suspense Fallback") : Xn("Suspense");
      case 19:
        return Xn("SuspenseList");
      case 0:
      case 15:
        return go(t.type, !1);
      case 11:
        return go(t.type.render, !1);
      case 1:
        return go(t.type, !0);
      case 31:
        return Xn("Activity");
      case 30:
        return Xn("ViewTransition");
      default:
        return "";
    }
  }
  function gh(t) {
    try {
      var e = "", n = null;
      do
        e += W0(t, n), n = t, t = t.return;
      while (t);
      return e;
    } catch (i) {
      return `
Error generating stack: ` + i.message + `
` + i.stack;
    }
  }
  var vo = Object.prototype.hasOwnProperty, So = a.unstable_scheduleCallback, To = a.unstable_cancelCallback, I0 = a.unstable_shouldYield, $0 = a.unstable_requestPaint, Oe = a.unstable_now, t1 = a.unstable_getCurrentPriorityLevel, vh = a.unstable_ImmediatePriority, Sh = a.unstable_UserBlockingPriority, fs = a.unstable_NormalPriority, e1 = a.unstable_LowPriority, Th = a.unstable_IdlePriority, n1 = a.log, i1 = a.unstable_setDisableYieldValue, Ia = null, Re = null;
  function Qn(t) {
    if (typeof n1 == "function" && i1(t), Re && typeof Re.setStrictMode == "function")
      try {
        Re.setStrictMode(Ia, t);
      } catch {
      }
  }
  var ze = Math.clz32 ? Math.clz32 : s1, a1 = Math.log, l1 = Math.LN2;
  function s1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (a1(t) / l1 | 0) | 0;
  }
  var hs = 256, ds = 262144, ms = 4194304;
  function Ei(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return 64;
      case 128:
        return 128;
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function ys(t, e, n) {
    var i = t.pendingLanes;
    if (i === 0) return 0;
    var s = 0, u = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var m = i & 134217727;
    return m !== 0 ? (i = m & ~u, i !== 0 ? s = Ei(i) : (c &= m, c !== 0 ? s = Ei(c) : n || (n = m & ~t, n !== 0 && (s = Ei(n))))) : (m = i & ~u, m !== 0 ? s = Ei(m) : c !== 0 ? s = Ei(c) : n || (n = i & ~t, n !== 0 && (s = Ei(n)))), s === 0 ? 0 : e !== 0 && e !== s && (e & u) === 0 && (u = s & -s, n = e & -e, u >= n || u === 32 && (n & 4194048) !== 0) ? e : s;
  }
  function $a(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function bh(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var i = 31 - ze(n), s = 1 << i;
        e |= t[i], n &= ~s;
      }
    return e;
  }
  function u1(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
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
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Eh() {
    var t = ms;
    return ms <<= 1, (ms & 62914560) === 0 && (ms = 4194304), t;
  }
  function bo(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function tl(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function o1(t, e, n, i, s, u) {
    var c = t.pendingLanes;
    t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
    var m = t.entanglements, T = t.expirationTimes, C = t.hiddenUpdates;
    for (n = c & ~n; 0 < n; ) {
      var z = 31 - ze(n), w = 1 << z;
      m[z] = 0, T[z] = -1;
      var M = C[z];
      if (M !== null)
        for (C[z] = null, z = 0; z < M.length; z++) {
          var R = M[z];
          R !== null && (R.lane &= -536870913);
        }
      n &= ~w;
    }
    i !== 0 && xh(t, i, 0), u !== 0 && s === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~e));
  }
  function xh(t, e, n) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var i = 31 - ze(e);
    t.entangledLanes |= e, t.entanglements[i] = t.entanglements[i] | 1073741824 | n & 261930;
  }
  function Ah(t, e) {
    var n = t.entangledLanes |= e;
    for (t = t.entanglements; n; ) {
      var i = 31 - ze(n), s = 1 << i;
      s & e | t[i] & e && (t[i] |= e), n &= ~s;
    }
  }
  function Mh(t, e) {
    var n = e & -e;
    return n = (n & 42) !== 0 ? 1 : Eo(n), (n & (t.suspendedLanes | e)) !== 0 ? 0 : n;
  }
  function Eo(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function xo(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Dh() {
    var t = st.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Vp(t.type));
  }
  function Ch(t, e) {
    var n = st.p;
    try {
      return st.p = t, e();
    } finally {
      st.p = n;
    }
  }
  var Dn = Math.random().toString(36).slice(2), le = "__reactFiber$" + Dn, Ee = "__reactProps$" + Dn, $i = "__reactContainer$" + Dn, Oh = "__reactEvents$" + Dn, r1 = "__reactListeners$" + Dn, c1 = "__reactHandles$" + Dn, Rh = "__reactResources$" + Dn, el = "__reactMarker$" + Dn, ps = "__reactLoad$" + Dn;
  function gs(t) {
    delete t[le], delete t[Ee], delete t[r1], delete t[c1];
  }
  function xi(t) {
    var e;
    if (e = t[le]) return e;
    for (var n = t.parentNode; n; ) {
      if (e = n[$i] || n[le]) {
        if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
          for (t = dp(t); t !== null; ) {
            if (n = t[le]) return n;
            t = dp(t);
          }
        return e;
      }
      t = n, n = t.parentNode;
    }
    return null;
  }
  function ta(t) {
    if (t = t[le] || t[$i]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function nl(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function ea(t) {
    var e = t[Rh];
    return e || (e = t[Rh] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function te(t) {
    t[el] = !0;
  }
  function zh(t) {
    t[ps] = void 0;
  }
  var Nh = /* @__PURE__ */ new Set(), _h = {};
  function Ai(t, e) {
    na(t, e), na(t + "Capture", e);
  }
  function na(t, e) {
    for (_h[t] = e, t = 0; t < e.length; t++)
      Nh.add(e[t]);
  }
  var f1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Vh = {}, wh = {};
  function h1(t) {
    return vo.call(wh, t) ? !0 : vo.call(Vh, t) ? !1 : f1.test(t) ? wh[t] = !0 : (Vh[t] = !0, !1);
  }
  var At = !1;
  function jh() {
    var t = At;
    return At = !1, t;
  }
  function vs(t, e, n) {
    if (h1(e))
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var i = e.toLowerCase().slice(0, 5);
            if (i !== "data-" && i !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, n);
      }
  }
  function Ss(t, e, n) {
    if (n === null) t.removeAttribute(e);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, n);
    }
  }
  function Cn(t, e, n, i) {
    if (i === null) t.removeAttribute(n);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttributeNS(e, n, i);
    }
  }
  function Ne(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Uh(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function d1(t, e, n) {
    var i = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var s = i.get, u = i.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return s.call(this);
        },
        set: function(c) {
          n = "" + c, u.call(this, c);
        }
      }), Object.defineProperty(t, e, {
        enumerable: i.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(c) {
          n = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Ao(t) {
    if (!t._valueTracker) {
      var e = Uh(t) ? "checked" : "value";
      t._valueTracker = d1(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Bh(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(), i = "";
    return t && (i = Uh(t) ? t.checked ? "true" : "false" : t.value), t = i, t !== n ? (e.setValue(t), !0) : !1;
  }
  var m1 = /[\n"\\]/g;
  function Ye(t) {
    return t.replace(
      m1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Mo(t, e, n, i, s, u, c, m) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ne(e)) : t.value !== "" + Ne(e) && (t.value = "" + Ne(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), e != null ? c === "number" && t.value == e ? Do(t, Ne(t.value)) : Do(t, Ne(e)) : n != null ? Do(t, Ne(n)) : i != null && t.removeAttribute("value"), s == null && u != null && (t.defaultChecked = !!u), s != null && (t.checked = s && typeof s != "function" && typeof s != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + Ne(m) : t.removeAttribute("name");
  }
  function Lh(t, e, n, i, s, u, c, m) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        Ao(t);
        return;
      }
      n = n != null ? "" + Ne(n) : "", e = e != null ? "" + Ne(e) : n, m || e === t.value || (t.value = e), t.defaultValue = e;
    }
    i = i ?? s, i = typeof i != "function" && typeof i != "symbol" && !!i, t.checked = m ? t.checked : !!i, t.defaultChecked = !!i, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), Ao(t);
  }
  function Do(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function ia(t, e, n, i) {
    if (t = t.options, e) {
      e = {};
      for (var s = 0; s < n.length; s++)
        e["$" + n[s]] = !0;
      for (n = 0; n < t.length; n++)
        s = e.hasOwnProperty("$" + t[n].value), t[n].selected !== s && (t[n].selected = s), s && i && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + Ne(n), e = null, s = 0; s < t.length; s++) {
        if (t[s].value === n) {
          t[s].selected = !0, i && (t[s].defaultSelected = !0);
          return;
        }
        e !== null || t[s].disabled || (e = t[s]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Hh(t, e, n) {
    if (e != null && (e = "" + Ne(e), e !== t.value && (t.value = e), n == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + Ne(n) : "";
  }
  function Yh(t, e, n, i) {
    if (e == null) {
      if (i != null) {
        if (n != null) throw Error(r(92));
        if (Dt(i)) {
          if (1 < i.length) throw Error(r(93));
          i = i[0];
        }
        n = i;
      }
      n == null && (n = ""), e = n;
    }
    n = Ne(e), t.defaultValue = n, i = t.textContent, i === n && i !== "" && i !== null && (t.value = i), Ao(t);
  }
  function aa(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var y1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function qh(t, e, n) {
    var i = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? i ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : i ? t.setProperty(e, n) : typeof n != "number" || n === 0 || y1.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px";
  }
  function Gh(t, e, n) {
    if (e != null && typeof e != "object")
      throw Error(r(62));
    if (t = t.style, n != null) {
      for (var i in n)
        !n.hasOwnProperty(i) || e != null && e.hasOwnProperty(i) || (i.indexOf("--") === 0 ? t.setProperty(i, "") : i === "float" ? t.cssFloat = "" : t[i] = "", At = !0);
      for (var s in e)
        i = e[s], e.hasOwnProperty(s) && n[s] !== i && (qh(t, s, i), At = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && qh(t, u, e[u]);
  }
  function Co(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var p1 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), g1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ts(t) {
    return g1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function cn() {
  }
  var Oo = null;
  function Ro(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var la = null, sa = null;
  function Xh(t) {
    var e = ta(t);
    if (e && (t = e.stateNode)) {
      var n = t[Ee] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Mo(
            t,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), e = n.name, n.type === "radio" && e != null) {
            for (n = t; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + Ye(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < n.length; e++) {
              var i = n[e];
              if (i !== t && i.form === t.form) {
                var s = i[Ee] || null;
                if (!s) throw Error(r(90));
                Mo(
                  i,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (e = 0; e < n.length; e++)
              i = n[e], i.form === t.form && Bh(i);
          }
          break t;
        case "textarea":
          Hh(t, n.value, n.defaultValue);
          break t;
        case "select":
          e = n.value, e != null && ia(t, !!n.multiple, e, !1);
      }
    }
  }
  var zo = !1;
  function Qh(t, e, n) {
    if (zo) return t(e, n);
    zo = !0;
    try {
      var i = t(e);
      return i;
    } finally {
      if (zo = !1, (la !== null || sa !== null) && (Tu(), la && (e = la, t = sa, sa = la = null, Xh(e), t)))
        for (e = 0; e < t.length; e++) Xh(t[e]);
    }
  }
  function il(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var i = n[Ee] || null;
    if (i === null) return null;
    n = i[e];
    t: switch (e) {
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
        (i = !i.disabled) || (t = t.type, i = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !i;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (n && typeof n != "function")
      throw Error(
        r(231, e, typeof n)
      );
    return n;
  }
  var On = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), No = !1;
  if (On)
    try {
      var al = {};
      Object.defineProperty(al, "passive", {
        get: function() {
          No = !0;
        }
      }), window.addEventListener("test", al, al), window.removeEventListener("test", al, al);
    } catch {
      No = !1;
    }
  var Zn = null, _o = null, bs = null;
  function Zh() {
    if (bs) return bs;
    var t, e = _o, n = e.length, i, s = "value" in Zn ? Zn.value : Zn.textContent, u = s.length;
    for (t = 0; t < n && e[t] === s[t]; t++) ;
    var c = n - t;
    for (i = 1; i <= c && e[n - i] === s[u - i]; i++) ;
    return bs = s.slice(t, 1 < i ? 1 - i : void 0);
  }
  function Es(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function xs() {
    return !0;
  }
  function Kh() {
    return !1;
  }
  function pe(t) {
    function e(n, i, s, u, c) {
      this._reactName = n, this._targetInst = s, this.type = i, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var m in t)
        t.hasOwnProperty(m) && (n = t[m], this[m] = n ? n(u) : u[m]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? xs : Kh, this.isPropagationStopped = Kh, this;
    }
    return Z(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = xs);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = xs);
      },
      persist: function() {
      },
      isPersistent: xs
    }), e;
  }
  var Kn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, As = pe(Kn), ll = Z({}, Kn, { view: 0, detail: 0 }), v1 = pe(ll), Vo, wo, sl, Ms = Z({}, ll, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Uo,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== sl && (sl && t.type === "mousemove" ? (Vo = t.screenX - sl.screenX, wo = t.screenY - sl.screenY) : wo = Vo = 0, sl = t), Vo);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : wo;
    }
  }), Jh = pe(Ms), S1 = Z({}, Ms, { dataTransfer: 0 }), T1 = pe(S1), b1 = Z({}, ll, { relatedTarget: 0 }), jo = pe(b1), E1 = Z({}, Kn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), x1 = pe(E1), A1 = Z({}, Kn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), M1 = pe(A1), D1 = Z({}, Kn, { data: 0 }), Ph = pe(D1), C1 = {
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
  }, O1 = {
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
  }, R1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function z1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = R1[t]) ? !!e[t] : !1;
  }
  function Uo() {
    return z1;
  }
  var N1 = Z({}, ll, {
    key: function(t) {
      if (t.key) {
        var e = C1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Es(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? O1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Uo,
    charCode: function(t) {
      return t.type === "keypress" ? Es(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Es(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), _1 = pe(N1), V1 = Z({}, Ms, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Fh = pe(V1), w1 = Z({}, Kn, { submitter: 0 }), j1 = pe(w1), U1 = Z({}, ll, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Uo
  }), B1 = pe(U1), L1 = Z({}, Kn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), H1 = pe(L1), Y1 = Z({}, Ms, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), q1 = pe(Y1), G1 = Z({}, Kn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), X1 = pe(G1), Q1 = [9, 13, 27, 32], Bo = On && "CompositionEvent" in window, ul = null;
  On && "documentMode" in document && (ul = document.documentMode);
  var Z1 = On && "TextEvent" in window && !ul, kh = On && (!Bo || ul && 8 < ul && 11 >= ul), Wh = " ", Ih = !1;
  function $h(t, e) {
    switch (t) {
      case "keyup":
        return Q1.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function td(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var ua = !1;
  function K1(t, e) {
    switch (t) {
      case "compositionend":
        return td(e);
      case "keypress":
        return e.which !== 32 ? null : (Ih = !0, Wh);
      case "textInput":
        return t = e.data, t === Wh && Ih ? null : t;
      default:
        return null;
    }
  }
  function J1(t, e) {
    if (ua)
      return t === "compositionend" || !Bo && $h(t, e) ? (t = Zh(), bs = _o = Zn = null, ua = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return kh && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var P1 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function ed(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!P1[t.type] : e === "textarea";
  }
  function nd(t, e, n, i) {
    la ? sa ? sa.push(i) : sa = [i] : la = i, e = Du(e, "onChange"), 0 < e.length && (n = new As(
      "onChange",
      "change",
      null,
      n,
      i
    ), t.push({ event: n, listeners: e }));
  }
  var ol = null, rl = null;
  function F1(t) {
    Xy(t, 0);
  }
  function Ds(t) {
    var e = nl(t);
    if (Bh(e)) return t;
  }
  function id(t, e) {
    if (t === "change") return e;
  }
  var ad = !1;
  if (On) {
    var Lo;
    if (On) {
      var Ho = "oninput" in document;
      if (!Ho) {
        var ld = document.createElement("div");
        ld.setAttribute("oninput", "return;"), Ho = typeof ld.oninput == "function";
      }
      Lo = Ho;
    } else Lo = !1;
    ad = Lo && (!document.documentMode || 9 < document.documentMode);
  }
  function sd() {
    ol && (ol.detachEvent("onpropertychange", ud), rl = ol = null);
  }
  function ud(t) {
    if (t.propertyName === "value" && Ds(rl)) {
      var e = [];
      nd(
        e,
        rl,
        t,
        Ro(t)
      ), Qh(F1, e);
    }
  }
  function k1(t, e, n) {
    t === "focusin" ? (sd(), ol = e, rl = n, ol.attachEvent("onpropertychange", ud)) : t === "focusout" && sd();
  }
  function W1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Ds(rl);
  }
  function I1(t, e) {
    if (t === "click") return Ds(e);
  }
  function $1(t, e) {
    if (t === "input" || t === "change")
      return Ds(e);
  }
  function tS(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var _e = typeof Object.is == "function" ? Object.is : tS;
  function cl(t, e) {
    if (_e(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var n = Object.keys(t), i = Object.keys(e);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var s = n[i];
      if (!vo.call(e, s) || !_e(t[s], e[s]))
        return !1;
    }
    return !0;
  }
  function Yo(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function od(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function rd(t, e) {
    var n = od(t);
    t = 0;
    for (var i; n; ) {
      if (n.nodeType === 3) {
        if (i = t + n.textContent.length, t <= e && i >= e)
          return { node: n, offset: e - t };
        t = i;
      }
      t: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break t;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = od(n);
    }
  }
  function cd(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? cd(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function fd(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Yo(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Yo(t.document);
    }
    return e;
  }
  function qo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var eS = On && "documentMode" in document && 11 >= document.documentMode, oa = null, Go = null, fl = null, Xo = !1;
  function hd(t, e, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Xo || oa == null || oa !== Yo(i) || (i = oa, "selectionStart" in i && qo(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), fl && cl(fl, i) || (fl = i, i = Du(Go, "onSelect"), 0 < i.length && (e = new As(
      "onSelect",
      "select",
      null,
      e,
      n
    ), t.push({ event: e, listeners: i }), e.target = oa)));
  }
  function Mi(t, e) {
    var n = {};
    return n[t.toLowerCase()] = e.toLowerCase(), n["Webkit" + t] = "webkit" + e, n["Moz" + t] = "moz" + e, n;
  }
  var ra = {
    animationend: Mi("Animation", "AnimationEnd"),
    animationiteration: Mi("Animation", "AnimationIteration"),
    animationstart: Mi("Animation", "AnimationStart"),
    transitionrun: Mi("Transition", "TransitionRun"),
    transitionstart: Mi("Transition", "TransitionStart"),
    transitioncancel: Mi("Transition", "TransitionCancel"),
    transitionend: Mi("Transition", "TransitionEnd")
  }, Qo = {}, dd = {};
  On && (dd = document.createElement("div").style, "AnimationEvent" in window || (delete ra.animationend.animation, delete ra.animationiteration.animation, delete ra.animationstart.animation), "TransitionEvent" in window || delete ra.transitionend.transition);
  function Di(t) {
    if (Qo[t]) return Qo[t];
    if (!ra[t]) return t;
    var e = ra[t], n;
    for (n in e)
      if (e.hasOwnProperty(n) && n in dd)
        return Qo[t] = e[n];
    return t;
  }
  var md = Di("animationend"), yd = Di("animationiteration"), pd = Di("animationstart"), nS = Di("transitionrun"), iS = Di("transitionstart"), aS = Di("transitioncancel"), gd = Di("transitionend"), vd = /* @__PURE__ */ new Map(), Zo = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Zo.push("scrollEnd");
  function Ie(t, e) {
    vd.set(t, e), Ai(e, [t]);
  }
  var lS = 0;
  function Rn(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = nn.identifierPrefix;
    var n = lS++;
    return t = "_" + t + "t_" + n.toString(32) + "_", e.autoName = t;
  }
  function Sd(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, n = Ra;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var s = t[n[i]];
        if (s != null) {
          if (s === "none") return "none";
          e = e == null ? s : e + (" " + s);
        }
      }
    return e ?? t.default;
  }
  function zn(t, e) {
    return t = Sd(t), e = Sd(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Cs = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, qe = [], ca = 0, Ko = 0;
  function Os() {
    for (var t = ca, e = Ko = ca = 0; e < t; ) {
      var n = qe[e];
      qe[e++] = null;
      var i = qe[e];
      qe[e++] = null;
      var s = qe[e];
      qe[e++] = null;
      var u = qe[e];
      if (qe[e++] = null, i !== null && s !== null) {
        var c = i.pending;
        c === null ? s.next = s : (s.next = c.next, c.next = s), i.pending = s;
      }
      u !== 0 && Td(n, s, u);
    }
  }
  function Rs(t, e, n, i) {
    qe[ca++] = t, qe[ca++] = e, qe[ca++] = n, qe[ca++] = i, Ko |= i, t.lanes |= i, t = t.alternate, t !== null && (t.lanes |= i);
  }
  function Jo(t, e, n, i) {
    return Rs(t, e, n, i), zs(t);
  }
  function Ci(t, e) {
    return Rs(t, null, null, e), zs(t);
  }
  function Td(t, e, n) {
    t.lanes |= n;
    var i = t.alternate;
    i !== null && (i.lanes |= n);
    for (var s = !1, u = t.return; u !== null; )
      u.childLanes |= n, i = u.alternate, i !== null && (i.childLanes |= n), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (s = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, s && e !== null && (s = 31 - ze(n), t = u.hiddenUpdates, i = t[s], i === null ? t[s] = [e] : i.push(e), e.lane = n | 536870912), u) : null;
  }
  function zs(t) {
    if (50 < Vl)
      throw Vl = 0, Su = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var fa = {};
  function sS(t, e, n, i) {
    this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xe(t, e, n, i) {
    return new sS(t, e, n, i);
  }
  function Po(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Nn(t, e) {
    var n = t.alternate;
    return n === null ? (n = xe(
      t.tag,
      e,
      t.key,
      t.mode
    ), n.elementType = t.elementType, n.type = t.type, n.stateNode = t.stateNode, n.alternate = t, t.alternate = n) : (n.pendingProps = e, n.type = t.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = t.flags & 1206910976, n.childLanes = t.childLanes, n.lanes = t.lanes, n.child = t.child, n.memoizedProps = t.memoizedProps, n.memoizedState = t.memoizedState, n.updateQueue = t.updateQueue, e = t.dependencies, n.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, n.sibling = t.sibling, n.index = t.index, n.ref = t.ref, n.refCleanup = t.refCleanup, n;
  }
  function bd(t, e) {
    t.flags &= 1206910978;
    var n = t.alternate;
    return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Ns(t, e, n, i, s, u) {
    var c = 0;
    if (i = t, typeof i == "function") Po(i) && (c = 1);
    else if (typeof i == "string")
      c = wT(
        t,
        n,
        rn.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (i) {
        case $t:
          return t = xe(31, n, e, s), t.elementType = $t, t.lanes = u, t;
        case vt:
          return Oi(n.children, s, u, e);
        case Mt:
          c = 8, s |= 24;
          break;
        case kt:
          return t = xe(12, n, e, s | 2), t.elementType = kt, t.lanes = u, t;
        case at:
          return t = xe(13, n, e, s), t.elementType = at, t.lanes = u, t;
        case k:
          return t = xe(19, n, e, s), t.elementType = k, t.lanes = u, t;
        case We:
        case x:
          return t = s | 32, t = xe(30, n, e, t), t.elementType = x, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case rt:
                c = 10;
                break t;
              case ot:
                c = 9;
                break t;
              case Y:
                c = 11;
                break t;
              case ht:
                c = 14;
                break t;
              case yt:
                c = 16, i = null;
                break t;
            }
          c = 29, n = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), i = null;
      }
    return e = xe(c, n, e, s), e.elementType = t, e.type = i, e.lanes = u, e;
  }
  function Oi(t, e, n, i) {
    return t = xe(7, t, i, e), t.lanes = n, t;
  }
  function Fo(t, e, n) {
    return t = xe(6, t, null, e), t.lanes = n, t;
  }
  function Ed(t) {
    var e = xe(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function ko(t, e, n) {
    return e = xe(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = n, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var xd = /* @__PURE__ */ new WeakMap();
  function Ge(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = xd.get(t);
      return n !== void 0 ? n : (e = {
        value: t,
        source: e,
        stack: gh(e)
      }, xd.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: gh(e)
    };
  }
  var ha = [], da = 0, _s = null, hl = 0, Xe = [], Qe = 0, Jn = null, fn = 1, hn = "";
  function _n(t, e) {
    ha[da++] = hl, ha[da++] = _s, _s = t, hl = e;
  }
  function Ad(t, e, n) {
    Xe[Qe++] = fn, Xe[Qe++] = hn, Xe[Qe++] = Jn, Jn = t;
    var i = fn;
    t = hn;
    var s = 32 - ze(i) - 1;
    i &= ~(1 << s), n += 1;
    var u = 32 - ze(e) + s;
    if (30 < u) {
      var c = s - s % 5;
      u = (i & (1 << c) - 1).toString(32), i >>= c, s -= c, fn = 1 << 32 - ze(e) + s | n << s | i, hn = u + t;
    } else
      fn = 1 << u | n << s | i, hn = t;
  }
  function Vs(t) {
    t.return !== null && (_n(t, 1), Ad(t, 1, 0));
  }
  function Wo(t) {
    for (; t === _s; )
      _s = ha[--da], ha[da] = null, hl = ha[--da], ha[da] = null;
    for (; t === Jn; )
      Jn = Xe[--Qe], Xe[Qe] = null, hn = Xe[--Qe], Xe[Qe] = null, fn = Xe[--Qe], Xe[Qe] = null;
  }
  function Md(t, e) {
    Xe[Qe++] = fn, Xe[Qe++] = hn, Xe[Qe++] = Jn, fn = e.id, hn = e.overflow, Jn = t;
  }
  var ee = null, Bt = null, dt = !1, Pn = null, Ze = !1, Io = Error(r(519));
  function Fn(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw dl(Ge(e, t)), Io;
  }
  function Dd(t) {
    var e = t.stateNode, n = t.type, i = t.memoizedProps;
    switch (e[le] = t, e[Ee] = i, n) {
      case "dialog":
        gt("cancel", e), gt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        gt("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < jl.length; n++)
          gt(jl[n], e);
        break;
      case "source":
        gt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        gt("error", e), gt("load", e);
        break;
      case "details":
        gt("toggle", e);
        break;
      case "input":
        gt("invalid", e), Lh(
          e,
          i.value,
          i.defaultValue,
          i.checked,
          i.defaultChecked,
          i.type,
          i.name,
          !0
        );
        break;
      case "select":
        gt("invalid", e);
        break;
      case "textarea":
        gt("invalid", e), Yh(e, i.value, i.defaultValue, i.children);
    }
    n = i.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || i.suppressHydrationWarning === !0 || Jy(e.textContent, n) ? (i.popover != null && (gt("beforetoggle", e), gt("toggle", e)), i.onScroll != null && gt("scroll", e), i.onScrollEnd != null && gt("scrollend", e), i.onClick != null && (e.onclick = cn), e = !0) : e = !1, e || Fn(t, !0);
  }
  function ws(t) {
    for (ee = t.return; ee; )
      switch (ee.tag) {
        case 5:
        case 31:
        case 13:
          Ze = !1;
          return;
        case 27:
        case 3:
          Ze = !0;
          return;
        default:
          ee = ee.return;
      }
  }
  function ma(t) {
    if (t !== ee) return !1;
    if (!dt) return ws(t), dt = !0, !1;
    var e = t.tag, n;
    if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || Oc(t.type, t.memoizedProps)), n = !n), n && Bt && Fn(t), ws(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Bt = hp(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Bt = hp(t);
    } else
      e === 27 ? (e = Bt, fi(t.type) ? (t = Bc, Bc = null, Bt = t) : Bt = e) : Bt = ee ? Je(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Ri() {
    Bt = ee = null, dt = !1;
  }
  function $o() {
    var t = Pn;
    return t !== null && (De === null ? De = t : De.push.apply(
      De,
      t
    ), Pn = null), t;
  }
  function dl(t) {
    Pn === null ? Pn = [t] : Pn.push(t);
  }
  var tr = on(null), zi = null, Vn = null;
  function kn(t, e, n) {
    Ut(tr, e._currentValue), e._currentValue = n;
  }
  function wn(t) {
    t._currentValue = tr.current, ae(tr);
  }
  function js(t, e, n) {
    for (; t !== null; ) {
      var i = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, i !== null && (i.childLanes |= e)) : i !== null && (i.childLanes & e) !== e && (i.childLanes |= e), t === n) break;
      t = t.return;
    }
  }
  function er(t, e, n, i) {
    var s = t.child;
    for (s !== null && (s.return = t); s !== null; ) {
      var u = s.dependencies;
      if (u !== null) {
        var c = s.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var m = u;
          u = s;
          for (var T = 0; T < e.length; T++)
            if (m.context === e[T]) {
              u.lanes |= n, m = u.alternate, m !== null && (m.lanes |= n), js(
                u.return,
                n,
                t
              ), i || (c = null);
              break t;
            }
          u = m.next;
        }
      } else if (s.tag === 18) {
        if (c = s.return, c === null) throw Error(r(341));
        c.lanes |= n, u = c.alternate, u !== null && (u.lanes |= n), js(c, n, t), c = null;
      } else
        s.tag === 13 && s.memoizedState !== null && s.memoizedState.dehydrated === null ? (s.lanes |= n, c = s.alternate, c !== null && (c.lanes |= n), js(
          s.return,
          n,
          t
        ), c = s.child, c = c !== null ? c.sibling : null) : c = s.child;
      if (c !== null) c.return = s;
      else
        for (c = s; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (s = c.sibling, s !== null) {
            s.return = c.return, c = s;
            break;
          }
          c = c.return;
        }
      s = c;
    }
  }
  function Ni(t, e, n, i) {
    t = null;
    for (var s = e, u = !1; s !== null; ) {
      if (!u) {
        if ((s.flags & 524288) !== 0) u = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var c = s.alternate;
        if (c === null) throw Error(r(387));
        if (c = c.memoizedProps, c !== null) {
          var m = s.type;
          _e(s.pendingProps.value, c.value) || (t !== null ? t.push(m) : t = [m]);
        }
      } else if (s === os.current) {
        if (c = s.alternate, c === null) throw Error(r(387));
        c.memoizedState.memoizedState !== s.memoizedState.memoizedState && (t !== null ? t.push(Ha) : t = [Ha]);
      }
      s = s.return;
    }
    return t !== null && er(
      e,
      t,
      n,
      i
    ), e.flags |= 262144, t !== null;
  }
  function Us(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!_e(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function _i(t) {
    zi = t, Vn = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function se(t) {
    return Cd(zi, t);
  }
  function Bs(t, e) {
    return zi === null && _i(t), Cd(t, e);
  }
  function Cd(t, e) {
    var n = e._currentValue;
    if (e = { context: e, memoizedValue: n, next: null }, Vn === null) {
      if (t === null) throw Error(r(308));
      Vn = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Vn = Vn.next = e;
    return n;
  }
  var uS = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(n, i) {
        t.push(i);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(n) {
        return n();
      });
    };
  }, oS = a.unstable_scheduleCallback, rS = a.unstable_NormalPriority, Zt = {
    $$typeof: rt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function nr() {
    return {
      controller: new uS(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ml(t) {
    t.refCount--, t.refCount === 0 && oS(rS, function() {
      t.controller.abort();
    });
  }
  function Od(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var n = t.transitionTypes;
      for (n === null && (n = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var i = e[t];
        n.indexOf(i) === -1 && n.push(i);
      }
    }
  }
  var yl = null;
  function cS(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var pl = null, ir = 0, Vi = 0, ya = null;
  function fS(t, e) {
    if (pl === null) {
      var n = pl = [];
      ir = 0, Vi = Sc(), ya = {
        status: "pending",
        value: void 0,
        then: function(i) {
          n.push(i);
        }
      };
    }
    return ir++, e.then(Rd, Rd), e;
  }
  function Rd() {
    if (--ir === 0 && (yl = null, pl !== null)) {
      ya !== null && (ya.status = "fulfilled");
      var t = pl;
      pl = null, Vi = 0, ya = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function hS(t, e) {
    var n = [], i = {
      status: "pending",
      value: null,
      reason: null,
      then: function(s) {
        n.push(s);
      }
    };
    return t.then(
      function() {
        i.status = "fulfilled", i.value = e;
        for (var s = 0; s < n.length; s++) (0, n[s])(e);
      },
      function(s) {
        for (i.status = "rejected", i.reason = s, s = 0; s < n.length; s++)
          (0, n[s])(void 0);
      }
    ), i;
  }
  var zd = tt.S;
  tt.S = function(t, e) {
    if (Ey = Oe(), typeof e == "object" && e !== null && typeof e.then == "function" && fS(t, e), yl !== null)
      for (var n = Va; n !== null; )
        Od(n, yl), n = n.next;
    if (n = t.types, n !== null) {
      for (var i = Va; i !== null; )
        Od(i, n), i = i.next;
      if (Vi !== 0) {
        i = yl, i === null && (i = yl = []);
        for (var s = 0; s < n.length; s++) {
          var u = n[s];
          i.indexOf(u) === -1 && i.push(u);
        }
      }
    }
    zd !== null && zd(t, e);
  };
  var wi = on(null);
  function ar() {
    var t = wi.current;
    return t !== null ? t : Vt.pooledCache;
  }
  function Ls(t, e) {
    e === null ? Ut(wi, wi.current) : Ut(wi, e.pool);
  }
  function Nd() {
    var t = ar();
    return t === null ? null : { parent: Zt._currentValue, pool: t };
  }
  var pa = Error(r(460)), lr = Error(r(474)), Hs = Error(r(542)), Ys = { then: function() {
  } };
  function _d(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Vd(t, e, n) {
    switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(cn, cn), e = n), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, jd(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(cn, cn);
        else {
          if (t = Vt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(r(482));
          t = e, t.status = "pending", t.then(
            function(i) {
              if (e.status === "pending") {
                var s = e;
                s.status = "fulfilled", s.value = i;
              }
            },
            function(i) {
              if (e.status === "pending") {
                var s = e;
                s.status = "rejected", s.reason = i;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, jd(t), t;
        }
        throw Ui = e, pa;
    }
  }
  function ji(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Ui = n, pa) : n;
    }
  }
  var Ui = null;
  function wd() {
    if (Ui === null) throw Error(r(459));
    var t = Ui;
    return Ui = null, t;
  }
  function jd(t) {
    if (t === pa || t === Hs)
      throw Error(r(483));
  }
  var ga = null, gl = 0;
  function qs(t) {
    var e = gl;
    return gl += 1, ga === null && (ga = []), Vd(ga, t, e);
  }
  function Wn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Gs(t, e) {
    throw e.$$typeof === q ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Ud(t) {
    function e(D, E) {
      if (t) {
        var O = D.deletions;
        O === null ? (D.deletions = [E], D.flags |= 16) : O.push(E);
      }
    }
    function n(D, E) {
      if (!t) return null;
      for (; E !== null; )
        e(D, E), E = E.sibling;
      return null;
    }
    function i(D) {
      for (var E = /* @__PURE__ */ new Map(); D !== null; )
        D.key === null ? E.set(D.index, D) : E.set(D.key, D), D = D.sibling;
      return E;
    }
    function s(D, E) {
      return D = Nn(D, E), D.index = 0, D.sibling = null, D;
    }
    function u(D, E, O) {
      return D.index = O, t ? (O = D.alternate, O !== null ? (O = O.index, O < E ? (D.flags |= 2, E) : O) : (D.flags |= 134217730, E)) : (D.flags |= 1048576, E);
    }
    function c(D) {
      return t && D.alternate === null && (D.flags |= 134217730), D;
    }
    function m(D, E, O, V) {
      return E === null || E.tag !== 6 ? (E = Fo(O, D.mode, V), E.return = D, E) : (E = s(E, O), E.return = D, E);
    }
    function T(D, E, O, V) {
      var P = O.type;
      return P === vt ? (D = z(
        D,
        E,
        O.props.children,
        V,
        O.key
      ), Wn(D, O), D) : E !== null && (E.elementType === P || typeof P == "object" && P !== null && P.$$typeof === yt && ji(P) === E.type) ? (E = s(E, O.props), Wn(E, O), E.return = D, E) : (E = Ns(
        O.type,
        O.key,
        O.props,
        null,
        D.mode,
        V
      ), Wn(E, O), E.return = D, E);
    }
    function C(D, E, O, V) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== O.containerInfo || E.stateNode.implementation !== O.implementation ? (E = ko(O, D.mode, V), E.return = D, E) : (E = s(E, O.children || []), E.return = D, E);
    }
    function z(D, E, O, V, P) {
      return E === null || E.tag !== 7 ? (E = Oi(
        O,
        D.mode,
        V,
        P
      ), E.return = D, E) : (E = s(E, O), E.return = D, E);
    }
    function w(D, E, O) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = Fo(
          "" + E,
          D.mode,
          O
        ), E.return = D, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case mt:
            return O = Ns(
              E.type,
              E.key,
              E.props,
              null,
              D.mode,
              O
            ), Wn(O, E), O.return = D, O;
          case F:
            return E = ko(
              E,
              D.mode,
              O
            ), E.return = D, E;
          case yt:
            return E = ji(E), w(D, E, O);
        }
        if (Dt(E) || it(E))
          return E = Oi(
            E,
            D.mode,
            O,
            null
          ), E.return = D, E;
        if (typeof E.then == "function")
          return w(D, qs(E), O);
        if (E.$$typeof === rt)
          return w(
            D,
            Bs(D, E),
            O
          );
        Gs(D, E);
      }
      return null;
    }
    function M(D, E, O, V) {
      var P = E !== null ? E.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return P !== null ? null : m(D, E, "" + O, V);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case mt:
            return O.key === P ? T(D, E, O, V) : null;
          case F:
            return O.key === P ? C(D, E, O, V) : null;
          case yt:
            return O = ji(O), M(D, E, O, V);
        }
        if (Dt(O) || it(O))
          return P !== null ? null : z(D, E, O, V, null);
        if (typeof O.then == "function")
          return M(
            D,
            E,
            qs(O),
            V
          );
        if (O.$$typeof === rt)
          return M(
            D,
            E,
            Bs(D, O),
            V
          );
        Gs(D, O);
      }
      return null;
    }
    function R(D, E, O, V, P) {
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return D = D.get(O) || null, m(E, D, "" + V, P);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case mt:
            return D = D.get(
              V.key === null ? O : V.key
            ) || null, T(E, D, V, P);
          case F:
            return D = D.get(
              V.key === null ? O : V.key
            ) || null, C(E, D, V, P);
          case yt:
            return V = ji(V), R(
              D,
              E,
              O,
              V,
              P
            );
        }
        if (Dt(V) || it(V))
          return D = D.get(O) || null, z(E, D, V, P, null);
        if (typeof V.then == "function")
          return R(
            D,
            E,
            O,
            qs(V),
            P
          );
        if (V.$$typeof === rt)
          return R(
            D,
            E,
            O,
            Bs(E, V),
            P
          );
        Gs(E, V);
      }
      return null;
    }
    function Q(D, E, O, V) {
      for (var P = null, Tt = null, et = E, lt = E = 0, Pt = null; et !== null && lt < O.length; lt++) {
        et.index > lt ? (Pt = et, et = null) : Pt = et.sibling;
        var bt = M(
          D,
          et,
          O[lt],
          V
        );
        if (bt === null) {
          et === null && (et = Pt);
          break;
        }
        t && et && bt.alternate === null && e(D, et), E = u(bt, E, lt), Tt === null ? P = bt : Tt.sibling = bt, Tt = bt, et = Pt;
      }
      if (lt === O.length)
        return n(D, et), dt && _n(D, lt), P;
      if (et === null) {
        for (; lt < O.length; lt++)
          et = w(D, O[lt], V), et !== null && (E = u(
            et,
            E,
            lt
          ), Tt === null ? P = et : Tt.sibling = et, Tt = et);
        return dt && _n(D, lt), P;
      }
      for (et = i(et); lt < O.length; lt++)
        Pt = R(
          et,
          D,
          lt,
          O[lt],
          V
        ), Pt !== null && (t && (bt = Pt.alternate, bt !== null && et.delete(bt.key === null ? lt : bt.key)), E = u(
          Pt,
          E,
          lt
        ), Tt === null ? P = Pt : Tt.sibling = Pt, Tt = Pt);
      return t && et.forEach(function(pi) {
        return e(D, pi);
      }), dt && _n(D, lt), P;
    }
    function W(D, E, O, V) {
      if (O == null) throw Error(r(151));
      for (var P = null, Tt = null, et = E, lt = E = 0, Pt = null, bt = O.next(); et !== null && !bt.done; lt++, bt = O.next()) {
        et.index > lt ? (Pt = et, et = null) : Pt = et.sibling;
        var pi = M(D, et, bt.value, V);
        if (pi === null) {
          et === null && (et = Pt);
          break;
        }
        t && et && pi.alternate === null && e(D, et), E = u(pi, E, lt), Tt === null ? P = pi : Tt.sibling = pi, Tt = pi, et = Pt;
      }
      if (bt.done)
        return n(D, et), dt && _n(D, lt), P;
      if (et === null) {
        for (; !bt.done; lt++, bt = O.next())
          bt = w(D, bt.value, V), bt !== null && (E = u(bt, E, lt), Tt === null ? P = bt : Tt.sibling = bt, Tt = bt);
        return dt && _n(D, lt), P;
      }
      for (et = i(et); !bt.done; lt++, bt = O.next())
        bt = R(et, D, lt, bt.value, V), bt !== null && (t && (Pt = bt.alternate, Pt !== null && et.delete(
          Pt.key === null ? lt : Pt.key
        )), E = u(bt, E, lt), Tt === null ? P = bt : Tt.sibling = bt, Tt = bt);
      return t && et.forEach(function(KT) {
        return e(D, KT);
      }), dt && _n(D, lt), P;
    }
    function ft(D, E, O, V) {
      if (typeof O == "object" && O !== null && O.type === vt && O.key === null && O.props.ref === void 0 && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case mt:
            t: {
              for (var P = O.key; E !== null; ) {
                if (E.key === P) {
                  if (P = O.type, P === vt) {
                    if (E.tag === 7) {
                      n(
                        D,
                        E.sibling
                      ), V = s(
                        E,
                        O.props.children
                      ), Wn(V, O), V.return = D, D = V;
                      break t;
                    }
                  } else if (E.elementType === P || typeof P == "object" && P !== null && P.$$typeof === yt && ji(P) === E.type) {
                    n(
                      D,
                      E.sibling
                    ), V = s(E, O.props), Wn(V, O), V.return = D, D = V;
                    break t;
                  }
                  n(D, E);
                  break;
                } else e(D, E);
                E = E.sibling;
              }
              O.type === vt ? (V = Oi(
                O.props.children,
                D.mode,
                V,
                O.key
              ), Wn(V, O), V.return = D, D = V) : (V = Ns(
                O.type,
                O.key,
                O.props,
                null,
                D.mode,
                V
              ), Wn(V, O), V.return = D, D = V);
            }
            return c(D);
          case F:
            t: {
              for (P = O.key; E !== null; ) {
                if (E.key === P)
                  if (E.tag === 4 && E.stateNode.containerInfo === O.containerInfo && E.stateNode.implementation === O.implementation) {
                    n(
                      D,
                      E.sibling
                    ), V = s(E, O.children || []), V.return = D, D = V;
                    break t;
                  } else {
                    n(D, E);
                    break;
                  }
                else e(D, E);
                E = E.sibling;
              }
              V = ko(O, D.mode, V), V.return = D, D = V;
            }
            return c(D);
          case yt:
            return O = ji(O), ft(
              D,
              E,
              O,
              V
            );
        }
        if (Dt(O))
          return Q(
            D,
            E,
            O,
            V
          );
        if (it(O)) {
          if (P = it(O), typeof P != "function") throw Error(r(150));
          return O = P.call(O), W(
            D,
            E,
            O,
            V
          );
        }
        if (typeof O.then == "function")
          return ft(
            D,
            E,
            qs(O),
            V
          );
        if (O.$$typeof === rt)
          return ft(
            D,
            E,
            Bs(D, O),
            V
          );
        Gs(D, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint" ? (O = "" + O, E !== null && E.tag === 6 ? (n(D, E.sibling), V = s(E, O), V.return = D, D = V) : (n(D, E), V = Fo(O, D.mode, V), V.return = D, D = V), c(D)) : n(D, E);
    }
    return function(D, E, O, V) {
      try {
        gl = 0;
        var P = ft(
          D,
          E,
          O,
          V
        );
        return ga = null, P;
      } catch (et) {
        if (et === pa || et === Hs) throw et;
        var Tt = xe(29, et, null, D.mode);
        return Tt.lanes = V, Tt.return = D, Tt;
      }
    };
  }
  var Bi = Ud(!0), Bd = Ud(!1), In = !1;
  function sr(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ur(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function $n(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ti(t, e, n) {
    var i = t.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (Ct & 2) !== 0) {
      var s = i.pending;
      return s === null ? e.next = e : (e.next = s.next, s.next = e), i.pending = e, e = zs(t), Td(t, null, n), e;
    }
    return Rs(t, i, e, n), zs(t);
  }
  function vl(t, e, n) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
      var i = e.lanes;
      i &= t.pendingLanes, n |= i, e.lanes = n, Ah(t, n);
    }
  }
  function or(t, e) {
    var n = t.updateQueue, i = t.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var s = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var c = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? s = u = c : u = u.next = c, n = n.next;
        } while (n !== null);
        u === null ? s = u = e : u = u.next = e;
      } else s = u = e;
      n = {
        baseState: i.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: u,
        shared: i.shared,
        callbacks: i.callbacks
      }, t.updateQueue = n;
      return;
    }
    t = n.lastBaseUpdate, t === null ? n.firstBaseUpdate = e : t.next = e, n.lastBaseUpdate = e;
  }
  var rr = !1;
  function Sl() {
    if (rr) {
      var t = ya;
      if (t !== null) throw t;
    }
  }
  function Tl(t, e, n, i) {
    rr = !1;
    var s = t.updateQueue;
    In = !1;
    var u = s.firstBaseUpdate, c = s.lastBaseUpdate, m = s.shared.pending;
    if (m !== null) {
      s.shared.pending = null;
      var T = m, C = T.next;
      T.next = null, c === null ? u = C : c.next = C, c = T;
      var z = t.alternate;
      z !== null && (z = z.updateQueue, m = z.lastBaseUpdate, m !== c && (m === null ? z.firstBaseUpdate = C : m.next = C, z.lastBaseUpdate = T));
    }
    if (u !== null) {
      var w = s.baseState;
      c = 0, z = C = T = null, m = u;
      do {
        var M = m.lane & -536870913, R = M !== m.lane;
        if (R ? (St & M) === M : (i & M) === M) {
          M !== 0 && M === Vi && (rr = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          t: {
            var Q = t, W = m;
            M = e;
            var ft = n;
            switch (W.tag) {
              case 1:
                if (Q = W.payload, typeof Q == "function") {
                  w = Q.call(ft, w, M);
                  break t;
                }
                w = Q;
                break t;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = W.payload, M = typeof Q == "function" ? Q.call(ft, w, M) : Q, M == null) break t;
                w = Z({}, w, M);
                break t;
              case 2:
                In = !0;
            }
          }
          M = m.callback, M !== null && (t.flags |= 64, R && (t.flags |= 8192), R = s.callbacks, R === null ? s.callbacks = [M] : R.push(M));
        } else
          R = {
            lane: M,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, z === null ? (C = z = R, T = w) : z = z.next = R, c |= M;
        if (m = m.next, m === null) {
          if (m = s.shared.pending, m === null)
            break;
          R = m, m = R.next, R.next = null, s.lastBaseUpdate = R, s.shared.pending = null;
        }
      } while (!0);
      z === null && (T = w), s.baseState = T, s.firstBaseUpdate = C, s.lastBaseUpdate = z, u === null && (s.shared.lanes = 0), ui |= c, t.lanes = c, t.memoizedState = w;
    }
  }
  function Ld(t, e) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(e);
  }
  function Hd(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++)
        Ld(n[t], e);
  }
  var ei = on(null), Xs = on(0);
  function Yd(t, e) {
    t = Hn, Ut(Xs, t), Ut(ei, e), Hn = t | e.baseLanes;
  }
  function cr() {
    Ut(Xs, Hn), Ut(ei, ei.current);
  }
  function fr() {
    Hn = Xs.current, ae(ei), ae(Xs);
  }
  var ue = on(null), me = null;
  function ni(t) {
    var e = t.alternate;
    Ut(oe, oe.current & 1), Ut(ue, t), me === null && (e === null || ei.current !== null || e.memoizedState !== null) && (me = t);
  }
  function hr(t) {
    Ut(oe, oe.current), Ut(ue, t), me === null && (me = t);
  }
  function qd(t) {
    t.tag === 22 ? (Ut(oe, oe.current), Ut(ue, t), me === null && (me = t)) : ii();
  }
  function ii() {
    Ut(oe, oe.current), Ut(ue, ue.current);
  }
  function Ve(t) {
    ae(ue), me === t && (me = null), ae(oe);
  }
  var oe = on(0);
  function bl(t, e) {
    Ut(ue, ue.current), Ut(oe, e);
  }
  function dr(t) {
    ae(oe), ae(ue), me === t && (me = null);
  }
  function Qs(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || jc(n) || Uc(n)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var jn = 0, ct = null, _t = null, Kt = null, Zs = !1, va = !1, Li = !1, Ks = 0, El = 0, Sa = null, dS = 0;
  function qt() {
    throw Error(r(321));
  }
  function mr(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!_e(t[n], e[n])) return !1;
    return !0;
  }
  function yr(t, e, n, i, s, u) {
    return jn = u, ct = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, tt.H = t === null || t.memoizedState === null ? Am : Mm, Li = !1, u = n(i, s), Li = !1, va && (u = Xd(
      e,
      n,
      i,
      s
    )), Gd(t), u;
  }
  function Gd(t) {
    tt.H = $s;
    var e = _t !== null && _t.next !== null;
    if (jn = 0, Kt = _t = ct = null, Zs = !1, El = 0, Sa = null, e) throw Error(r(300));
    t === null || Jt || (t = t.dependencies, t !== null && Us(t) && (Jt = !0));
  }
  function Xd(t, e, n, i) {
    ct = t;
    var s = 0;
    do {
      if (va && (Sa = null), El = 0, va = !1, 25 <= s) throw Error(r(301));
      if (s += 1, Kt = _t = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      tt.H = bS, u = e(n, i);
    } while (va);
    return u;
  }
  function mS() {
    var t = tt.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? xl(e) : e, t = t.useState()[0], (_t !== null ? _t.memoizedState : null) !== t && (ct.flags |= 1024), e;
  }
  function pr() {
    var t = Ks !== 0;
    return Ks = 0, t;
  }
  function gr(t, e, n) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n;
  }
  function vr(t) {
    if (Zs) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Zs = !1;
    }
    jn = 0, Kt = _t = ct = null, va = !1, El = Ks = 0, Sa = null;
  }
  function ge() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Kt === null ? ct.memoizedState = Kt = t : Kt = Kt.next = t, Kt;
  }
  function Qt() {
    if (_t === null) {
      var t = ct.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = _t.next;
    var e = Kt === null ? ct.memoizedState : Kt.next;
    if (e !== null)
      Kt = e, _t = t;
    else {
      if (t === null)
        throw ct.alternate === null ? Error(r(467)) : Error(r(310));
      _t = t, t = {
        memoizedState: _t.memoizedState,
        baseState: _t.baseState,
        baseQueue: _t.baseQueue,
        queue: _t.queue,
        next: null
      }, Kt === null ? ct.memoizedState = Kt = t : Kt = Kt.next = t;
    }
    return Kt;
  }
  function Js() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function xl(t) {
    var e = El;
    return El += 1, Sa === null && (Sa = []), t = Vd(Sa, t, e), e = ct, (Kt === null ? e.memoizedState : Kt.next) === null && (e = e.alternate, tt.H = e === null || e.memoizedState === null ? Am : Mm), t;
  }
  function Ps(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return xl(t);
      if (t.$$typeof === L) return;
      if (t.$$typeof === rt) return se(t);
    }
    throw Error(r(438, String(t)));
  }
  function Sr(t) {
    var e = null, n = ct.updateQueue;
    if (n !== null && (e = n.memoCache), e == null) {
      var i = ct.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (e = {
        data: i.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), n === null && (n = Js(), ct.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
      for (n = e.data[e.index] = Array(t), i = 0; i < t; i++)
        n[i] = bi;
    return e.index++, n;
  }
  function Un(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Fs(t) {
    var e = Qt();
    return Tr(e, _t, t);
  }
  function Tr(t, e, n) {
    var i = t.queue;
    if (i === null) throw Error(r(311));
    i.lastRenderedReducer = n;
    var s = t.baseQueue, u = i.pending;
    if (u !== null) {
      if (s !== null) {
        var c = s.next;
        s.next = u.next, u.next = c;
      }
      e.baseQueue = s = u, i.pending = null;
    }
    if (u = t.baseState, s === null) t.memoizedState = u;
    else {
      e = s.next;
      var m = c = null, T = null, C = e, z = !1;
      do {
        var w = C.lane & -536870913;
        if (w !== C.lane ? (St & w) === w : (jn & w) === w) {
          var M = C.revertLane;
          if (M === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: C.action,
              hasEagerState: C.hasEagerState,
              eagerState: C.eagerState,
              next: null
            }), w === Vi && (z = !0);
          else if ((jn & M) === M) {
            C = C.next, M === Vi && (z = !0);
            continue;
          } else
            w = {
              lane: 0,
              revertLane: C.revertLane,
              gesture: null,
              action: C.action,
              hasEagerState: C.hasEagerState,
              eagerState: C.eagerState,
              next: null
            }, T === null ? (m = T = w, c = u) : T = T.next = w, ct.lanes |= M, ui |= M;
          w = C.action, Li && n(u, w), u = C.hasEagerState ? C.eagerState : n(u, w);
        } else
          M = {
            lane: w,
            revertLane: C.revertLane,
            gesture: C.gesture,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null
          }, T === null ? (m = T = M, c = u) : T = T.next = M, ct.lanes |= w, ui |= w;
        C = C.next;
      } while (C !== null && C !== e);
      if (T === null ? c = u : T.next = m, !_e(u, t.memoizedState) && (Jt = !0, z && (n = ya, n !== null)))
        throw n;
      t.memoizedState = u, t.baseState = c, t.baseQueue = T, i.lastRenderedState = u;
    }
    return s === null && (i.lanes = 0), [t.memoizedState, i.dispatch];
  }
  function br(t) {
    var e = Qt(), n = e.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = t;
    var i = n.dispatch, s = n.pending, u = e.memoizedState;
    if (s !== null) {
      n.pending = null;
      var c = s = s.next;
      do
        u = t(u, c.action), c = c.next;
      while (c !== s);
      _e(u, e.memoizedState) || (Jt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), n.lastRenderedState = u;
    }
    return [u, i];
  }
  function Qd(t, e, n) {
    var i = ct, s = Qt(), u = dt;
    if (u) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = e();
    var c = !_e(
      (_t || s).memoizedState,
      n
    );
    if (c && (s.memoizedState = n, Jt = !0), s = s.queue, Ar(Jd.bind(null, i, s, t), [
      t
    ]), t = s.getSnapshot !== e || c || Kt !== null && (Kt.memoizedState.tag & 1) !== 0, Ta(
      t ? 9 : 8,
      { destroy: void 0 },
      Kd.bind(null, i, s, n, e),
      null
    ), t) {
      if (i.flags |= 2048, Vt === null) throw Error(r(349));
      u || (jn & 127) !== 0 || Zd(i, e, n);
    }
    return n;
  }
  function Zd(t, e, n) {
    t.flags |= 16384, t = { getSnapshot: e, value: n }, e = ct.updateQueue, e === null ? (e = Js(), ct.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t));
  }
  function Kd(t, e, n, i) {
    e.value = n, e.getSnapshot = i, Pd(e) && Fd(t);
  }
  function Jd(t, e, n) {
    return n(function() {
      Pd(e) && Fd(t);
    });
  }
  function Pd(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !_e(t, n);
    } catch {
      return !0;
    }
  }
  function Fd(t) {
    var e = Ci(t, 2);
    e !== null && Ce(e, t, 2);
  }
  function Er(t) {
    var e = ge();
    if (typeof t == "function") {
      var n = t;
      if (t = n(), Li) {
        Qn(!0);
        try {
          n();
        } finally {
          Qn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Un,
      lastRenderedState: t
    }, e;
  }
  function kd(t, e, n, i) {
    return t.baseState = n, Tr(
      t,
      _t,
      typeof i == "function" ? i : Un
    );
  }
  function yS(t, e, n, i, s) {
    if (Is(t)) throw Error(r(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: s,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          u.listeners.push(c);
        }
      };
      tt.T !== null ? n(!0) : u.isTransition = !1, i(u), n = e.pending, n === null ? (u.next = e.pending = u, Wd(e, u)) : (u.next = n.next, e.pending = n.next = u);
    }
  }
  function Wd(t, e) {
    var n = e.action, i = e.payload, s = t.state;
    if (e.isTransition) {
      var u = tt.T, c = {};
      c.types = u !== null ? u.types : null, tt.T = c;
      try {
        var m = n(s, i), T = tt.S;
        T !== null && T(c, m), Id(t, e, m);
      } catch (C) {
        xr(t, e, C);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), tt.T = u;
      }
    } else
      try {
        u = n(s, i), Id(t, e, u);
      } catch (C) {
        xr(t, e, C);
      }
  }
  function Id(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(i) {
        $d(t, e, i);
      },
      function(i) {
        return xr(t, e, i);
      }
    ) : $d(t, e, n);
  }
  function $d(t, e, n) {
    e.status = "fulfilled", e.value = n, tm(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, Wd(t, n)));
  }
  function xr(t, e, n) {
    var i = t.pending;
    if (t.pending = null, i !== null) {
      i = i.next;
      do
        e.status = "rejected", e.reason = n, tm(e), e = e.next;
      while (e !== i);
    }
    t.action = null;
  }
  function tm(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function em(t, e) {
    return e;
  }
  function nm(t, e) {
    if (dt) {
      var n = Vt.formState;
      if (n !== null) {
        t: {
          var i = ct;
          if (dt) {
            if (Bt) {
              e: {
                for (var s = Bt, u = Ze; s.nodeType !== 8; ) {
                  if (!u) {
                    s = null;
                    break e;
                  }
                  if (s = Je(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break e;
                  }
                }
                u = s.data, s = u === "F!" || u === "F" ? s : null;
              }
              if (s) {
                Bt = Je(
                  s.nextSibling
                ), i = s.data === "F!";
                break t;
              }
            }
            Fn(i);
          }
          i = !1;
        }
        i && (e = n[0]);
      }
    }
    return n = ge(), n.memoizedState = n.baseState = e, i = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: em,
      lastRenderedState: e
    }, n.queue = i, n = bm.bind(
      null,
      ct,
      i
    ), i.dispatch = n, i = Er(!1), u = Rr.bind(
      null,
      ct,
      !1,
      i.queue
    ), i = ge(), s = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, i.queue = s, n = yS.bind(
      null,
      ct,
      s,
      u,
      n
    ), s.dispatch = n, i.memoizedState = t, [e, n, !1];
  }
  function im(t) {
    var e = Qt();
    return am(e, _t, t);
  }
  function am(t, e, n) {
    if (e = Tr(
      t,
      e,
      em
    )[0], t = Fs(Un)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var i = xl(e);
      } catch (c) {
        throw c === pa ? Hs : c;
      }
    else i = e;
    e = Qt();
    var s = e.queue, u = s.dispatch;
    return n !== e.memoizedState && (ct.flags |= 2048, Ta(
      9,
      { destroy: void 0 },
      pS.bind(null, s, n),
      null
    )), [i, u, t];
  }
  function pS(t, e) {
    t.action = e;
  }
  function lm(t) {
    var e = Qt(), n = _t;
    if (n !== null)
      return am(e, n, t);
    Qt(), e = e.memoizedState, n = Qt();
    var i = n.queue.dispatch;
    return n.memoizedState = t, [e, i, !1];
  }
  function Ta(t, e, n, i) {
    return t = { tag: t, create: n, deps: i, inst: e, next: null }, e = ct.updateQueue, e === null && (e = Js(), ct.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (i = n.next, n.next = t, t.next = i, e.lastEffect = t), t;
  }
  function sm() {
    return Qt().memoizedState;
  }
  function ks(t, e, n, i) {
    var s = ge();
    ct.flags |= t, s.memoizedState = Ta(
      1 | e,
      { destroy: void 0 },
      n,
      i === void 0 ? null : i
    );
  }
  function Ws(t, e, n, i) {
    var s = Qt();
    i = i === void 0 ? null : i;
    var u = s.memoizedState.inst;
    _t !== null && i !== null && mr(i, _t.memoizedState.deps) ? s.memoizedState = Ta(e, u, n, i) : (ct.flags |= t, s.memoizedState = Ta(
      1 | e,
      u,
      n,
      i
    ));
  }
  function um(t, e) {
    ks(8390656, 8, t, e);
  }
  function Ar(t, e) {
    Ws(2048, 8, t, e);
  }
  function gS(t) {
    ct.flags |= 4;
    var e = ct.updateQueue;
    if (e === null)
      e = Js(), ct.updateQueue = e, e.events = [t];
    else {
      var n = e.events;
      n === null ? e.events = [t] : n.push(t);
    }
  }
  function om(t) {
    var e = Qt().memoizedState;
    return gS({ ref: e, nextImpl: t }), function() {
      if ((Ct & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function rm(t, e) {
    return Ws(4, 2, t, e);
  }
  function cm(t, e) {
    return Ws(4, 4, t, e);
  }
  function fm(t, e) {
    if (typeof e == "function") {
      t = t();
      var n = e(t);
      return function() {
        typeof n == "function" ? n() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function hm(t, e, n) {
    n = n != null ? n.concat([t]) : null, Ws(4, 4, fm.bind(null, e, t), n);
  }
  function Mr() {
  }
  function dm(t, e) {
    var n = Qt();
    e = e === void 0 ? null : e;
    var i = n.memoizedState;
    return e !== null && mr(e, i[1]) ? i[0] : (n.memoizedState = [t, e], t);
  }
  function mm(t, e) {
    var n = Qt();
    e = e === void 0 ? null : e;
    var i = n.memoizedState;
    if (e !== null && mr(e, i[1]))
      return i[0];
    if (i = t(), Li) {
      Qn(!0);
      try {
        t();
      } finally {
        Qn(!1);
      }
    }
    return n.memoizedState = [i, e], i;
  }
  function Dr(t, e, n) {
    return n === void 0 || (jn & 1073741824) !== 0 && (St & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n, t = Ay(), ct.lanes |= t, ui |= t, n);
  }
  function ym(t, e, n, i) {
    return _e(n, e) ? n : ei.current !== null ? (t = Dr(t, n, i), _e(t, e) || (Jt = !0), t) : (jn & 106) === 0 || (jn & 1073741824) !== 0 && (St & 261930) === 0 ? (Jt = !0, t.memoizedState = n) : (t = Ay(), ct.lanes |= t, ui |= t, e);
  }
  function pm(t, e, n, i, s) {
    var u = st.p;
    st.p = u !== 0 && 8 > u ? u : 8;
    var c = tt.T, m = {};
    m.types = c !== null ? c.types : null, tt.T = m, Rr(t, !1, e, n);
    try {
      var T = s(), C = tt.S;
      if (C !== null && C(m, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var z = hS(
          T,
          i
        );
        Al(
          t,
          e,
          z,
          Be(t)
        );
      } else
        Al(
          t,
          e,
          i,
          Be(t)
        );
    } catch (w) {
      Al(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: w },
        Be()
      );
    } finally {
      st.p = u, c !== null && m.types !== null && (c.types = m.types), tt.T = c;
    }
  }
  function vS() {
  }
  function Cr(t, e, n, i) {
    if (t.tag !== 5) throw Error(r(476));
    var s = gm(t).queue;
    pm(
      t,
      s,
      e,
      Mn,
      n === null ? vS : function() {
        return vm(t), n(i);
      }
    );
  }
  function gm(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Mn,
      baseState: Mn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Un,
        lastRenderedState: Mn
      },
      next: null
    };
    var n = {};
    return e.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Un,
        lastRenderedState: n
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function vm(t) {
    var e = gm(t);
    e.next === null && (e = t.alternate.memoizedState), Al(
      t,
      e.next.queue,
      {},
      Be()
    );
  }
  function Or() {
    return se(Ha);
  }
  function Sm() {
    return Qt().memoizedState;
  }
  function Tm() {
    return Qt().memoizedState;
  }
  function SS(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = Be();
          t = $n(n);
          var i = ti(e, t, n);
          i !== null && (Ce(i, e, n), vl(i, e, n)), e = { cache: nr() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function TS(t, e, n) {
    var i = Be();
    n = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Is(t) ? Em(e, n) : (n = Jo(t, e, n, i), n !== null && (Ce(n, t, i), xm(n, e, i)));
  }
  function bm(t, e, n) {
    var i = Be();
    Al(t, e, n, i);
  }
  function Al(t, e, n, i) {
    var s = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Is(t)) Em(e, s);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var c = e.lastRenderedState, m = u(c, n);
          if (s.hasEagerState = !0, s.eagerState = m, _e(m, c))
            return Rs(t, e, s, 0), Vt === null && Os(), !1;
        } catch {
        }
      if (n = Jo(t, e, s, i), n !== null)
        return Ce(n, t, i), xm(n, e, i), !0;
    }
    return !1;
  }
  function Rr(t, e, n, i) {
    if (i = {
      lane: 2,
      revertLane: Sc(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Is(t)) {
      if (e) throw Error(r(479));
    } else
      e = Jo(
        t,
        n,
        i,
        2
      ), e !== null && Ce(e, t, 2);
  }
  function Is(t) {
    var e = t.alternate;
    return t === ct || e !== null && e === ct;
  }
  function Em(t, e) {
    va = Zs = !0;
    var n = t.pending;
    n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e;
  }
  function xm(t, e, n) {
    if ((n & 4194048) !== 0) {
      var i = e.lanes;
      i &= t.pendingLanes, n |= i, e.lanes = n, Ah(t, n);
    }
  }
  var $s = {
    readContext: se,
    use: Ps,
    useCallback: qt,
    useContext: qt,
    useEffect: qt,
    useImperativeHandle: qt,
    useLayoutEffect: qt,
    useInsertionEffect: qt,
    useMemo: qt,
    useReducer: qt,
    useRef: qt,
    useState: qt,
    useDebugValue: qt,
    useDeferredValue: qt,
    useTransition: qt,
    useSyncExternalStore: qt,
    useId: qt,
    useHostTransitionStatus: qt,
    useFormState: qt,
    useActionState: qt,
    useOptimistic: qt,
    useMemoCache: qt,
    useCacheRefresh: qt,
    useEffectEvent: qt
  }, Am = {
    readContext: se,
    use: Ps,
    useCallback: function(t, e) {
      return ge().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: se,
    useEffect: um,
    useImperativeHandle: function(t, e, n) {
      n = n != null ? n.concat([t]) : null, ks(
        4194308,
        4,
        fm.bind(null, e, t),
        n
      );
    },
    useLayoutEffect: function(t, e) {
      return ks(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ks(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var n = ge();
      e = e === void 0 ? null : e;
      var i = t();
      if (Li) {
        Qn(!0);
        try {
          t();
        } finally {
          Qn(!1);
        }
      }
      return n.memoizedState = [i, e], i;
    },
    useReducer: function(t, e, n) {
      var i = ge();
      if (n !== void 0) {
        var s = n(e);
        if (Li) {
          Qn(!0);
          try {
            n(e);
          } finally {
            Qn(!1);
          }
        }
      } else s = e;
      return i.memoizedState = i.baseState = s, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: s
      }, i.queue = t, t = t.dispatch = TS.bind(
        null,
        ct,
        t
      ), [i.memoizedState, t];
    },
    useRef: function(t) {
      var e = ge();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Er(t);
      var e = t.queue, n = bm.bind(null, ct, e);
      return e.dispatch = n, [t.memoizedState, n];
    },
    useDebugValue: Mr,
    useDeferredValue: function(t, e) {
      var n = ge();
      return Dr(n, t, e);
    },
    useTransition: function() {
      var t = Er(!1);
      return t = pm.bind(
        null,
        ct,
        t.queue,
        !0,
        !1
      ), ge().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, n) {
      var i = ct, s = ge();
      if (dt) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = e(), Vt === null)
          throw Error(r(349));
        (St & 127) !== 0 || Zd(i, e, n);
      }
      s.memoizedState = n;
      var u = { value: n, getSnapshot: e };
      return s.queue = u, um(Jd.bind(null, i, u, t), [
        t
      ]), i.flags |= 2048, Ta(
        9,
        { destroy: void 0 },
        Kd.bind(
          null,
          i,
          u,
          n,
          e
        ),
        null
      ), n;
    },
    useId: function() {
      var t = ge(), e = Vt.identifierPrefix;
      if (dt) {
        var n = hn, i = fn;
        n = (i & ~(1 << 32 - ze(i) - 1)).toString(32) + n, e = "_" + e + "R_" + n, n = Ks++, 0 < n && (e += "H" + n.toString(32)), e += "_";
      } else
        n = dS++, e = "_" + e + "r_" + n.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Or,
    useFormState: nm,
    useActionState: nm,
    useOptimistic: function(t) {
      var e = ge();
      e.memoizedState = e.baseState = t;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = n, e = Rr.bind(
        null,
        ct,
        !0,
        n
      ), n.dispatch = e, [t, e];
    },
    useMemoCache: Sr,
    useCacheRefresh: function() {
      return ge().memoizedState = SS.bind(
        null,
        ct
      );
    },
    useEffectEvent: function(t) {
      var e = ge(), n = { impl: t };
      return e.memoizedState = n, function() {
        if ((Ct & 2) !== 0)
          throw Error(r(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Mm = {
    readContext: se,
    use: Ps,
    useCallback: dm,
    useContext: se,
    useEffect: Ar,
    useImperativeHandle: hm,
    useInsertionEffect: rm,
    useLayoutEffect: cm,
    useMemo: mm,
    useReducer: Fs,
    useRef: sm,
    useState: function() {
      return Fs(Un);
    },
    useDebugValue: Mr,
    useDeferredValue: function(t, e) {
      var n = Qt();
      return ym(
        n,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Fs(Un)[0], e = Qt().memoizedState;
      return [
        typeof t == "boolean" ? t : xl(t),
        e
      ];
    },
    useSyncExternalStore: Qd,
    useId: Sm,
    useHostTransitionStatus: Or,
    useFormState: im,
    useActionState: im,
    useOptimistic: function(t, e) {
      var n = Qt();
      return kd(n, _t, t, e);
    },
    useMemoCache: Sr,
    useCacheRefresh: Tm,
    useEffectEvent: om
  }, bS = {
    readContext: se,
    use: Ps,
    useCallback: dm,
    useContext: se,
    useEffect: Ar,
    useImperativeHandle: hm,
    useInsertionEffect: rm,
    useLayoutEffect: cm,
    useMemo: mm,
    useReducer: br,
    useRef: sm,
    useState: function() {
      return br(Un);
    },
    useDebugValue: Mr,
    useDeferredValue: function(t, e) {
      var n = Qt();
      return _t === null ? Dr(n, t, e) : ym(
        n,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = br(Un)[0], e = Qt().memoizedState;
      return [
        typeof t == "boolean" ? t : xl(t),
        e
      ];
    },
    useSyncExternalStore: Qd,
    useId: Sm,
    useHostTransitionStatus: Or,
    useFormState: lm,
    useActionState: lm,
    useOptimistic: function(t, e) {
      var n = Qt();
      return _t !== null ? kd(n, _t, t, e) : (n.baseState = t, [t, n.queue.dispatch]);
    },
    useMemoCache: Sr,
    useCacheRefresh: Tm,
    useEffectEvent: om
  };
  function zr(t, e, n, i) {
    e = t.memoizedState, n = n(i, e), n = n == null ? e : Z({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var Nr = {
    enqueueSetState: function(t, e, n) {
      t = t._reactInternals;
      var i = Be(), s = $n(i);
      s.payload = e, n != null && (s.callback = n), e = ti(t, s, i), e !== null && (Ce(e, t, i), vl(e, t, i));
    },
    enqueueReplaceState: function(t, e, n) {
      t = t._reactInternals;
      var i = Be(), s = $n(i);
      s.tag = 1, s.payload = e, n != null && (s.callback = n), e = ti(t, s, i), e !== null && (Ce(e, t, i), vl(e, t, i));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var n = Be(), i = $n(n);
      i.tag = 2, e != null && (i.callback = e), e = ti(t, i, n), e !== null && (Ce(e, t, n), vl(e, t, n));
    }
  };
  function Dm(t, e, n, i, s, u, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(i, u, c) : e.prototype && e.prototype.isPureReactComponent ? !cl(n, i) || !cl(s, u) : !0;
  }
  function Cm(t, e, n, i) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, i), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, i), e.state !== t && Nr.enqueueReplaceState(e, e.state, null);
  }
  function Hi(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var i in e)
        i !== "ref" && (n[i] = e[i]);
    }
    if (t = t.defaultProps) {
      n === e && (n = Z({}, n));
      for (var s in t)
        n[s] === void 0 && (n[s] = t[s]);
    }
    return n;
  }
  function Om(t) {
    Cs(t);
  }
  function Rm(t) {
    console.error(t);
  }
  function zm(t) {
    Cs(t);
  }
  function tu(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Nm(t, e, n) {
    try {
      var i = t.onCaughtError;
      i(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function _r(t, e, n) {
    return n = $n(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      tu(t, e);
    }, n;
  }
  function _m(t) {
    return t = $n(t), t.tag = 3, t;
  }
  function Vm(t, e, n, i) {
    var s = n.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var u = i.value;
      t.payload = function() {
        return s(u);
      }, t.callback = function() {
        Nm(e, n, i);
      };
    }
    var c = n.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      Nm(e, n, i), typeof s != "function" && (oi === null ? oi = /* @__PURE__ */ new Set([this]) : oi.add(this));
      var m = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function ES(t, e, n, i, s) {
    if (n.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (e = n.alternate, e !== null && Ni(
        e,
        n,
        s,
        !0
      ), n = ue.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return me === null ? bu() : n.alternate === null && Gt === 0 && (Gt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = s, i === Ys ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : e.add(i), pc(t, i, s)), !1;
          case 22:
            return n.flags |= 65536, i === Ys ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), pc(t, i, s)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return pc(t, i, s), bu(), !1;
    }
    if (dt)
      return e = ue.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = s, i !== Io && (t = Error(r(422), { cause: i }), dl(Ge(t, n)))) : (i !== Io && (e = Error(r(423), {
        cause: i
      }), dl(
        Ge(e, n)
      )), t = t.current.alternate, t.flags |= 65536, s &= -s, t.lanes |= s, i = Ge(i, n), s = _r(
        t.stateNode,
        i,
        s
      ), or(t, s), Gt !== 4 && (Gt = 2)), !1;
    var u = Error(r(520), { cause: i });
    if (u = Ge(u, n), _l === null ? _l = [u] : _l.push(u), Gt !== 4 && (Gt = 2), e === null) return !0;
    i = Ge(i, n), n = e;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, t = s & -s, n.lanes |= t, t = _r(n.stateNode, i, t), or(n, t), !1;
        case 1:
          if (e = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (oi === null || !oi.has(u))))
            return n.flags |= 65536, s &= -s, n.lanes |= s, s = _m(s), Vm(
              s,
              t,
              n,
              i
            ), or(n, s), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Vr = Error(r(461)), Jt = !1;
  function Wt(t, e, n, i) {
    e.child = t === null ? Bd(e, null, n, i) : Bi(
      e,
      t.child,
      n,
      i
    );
  }
  function wm(t, e, n, i, s) {
    n = n.render;
    var u = e.ref;
    if ("ref" in i) {
      var c = {};
      for (var m in i)
        m !== "ref" && (c[m] = i[m]);
    } else c = i;
    return _i(e), i = yr(
      t,
      e,
      n,
      c,
      u,
      s
    ), m = pr(), t !== null && !Jt ? (gr(t, e, s), Bn(t, e, s)) : (dt && m && Vs(e), e.flags |= 1, Wt(t, e, i, s), e.child);
  }
  function jm(t, e, n, i, s) {
    if (t === null) {
      var u = n.type;
      return typeof u == "function" && !Po(u) && u.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = u, Um(
        t,
        e,
        u,
        i,
        s
      )) : (t = Ns(
        n.type,
        null,
        i,
        e,
        e.mode,
        s
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !qr(t, s)) {
      var c = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : cl, n(c, i) && t.ref === e.ref)
        return Bn(t, e, s);
    }
    return e.flags |= 1, t = Nn(u, i), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Um(t, e, n, i, s) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (cl(u, i) && t.ref === e.ref)
        if (Jt = !1, e.pendingProps = i = u, qr(t, s))
          (t.flags & 131072) !== 0 && (Jt = !0);
        else
          return e.lanes = t.lanes, Bn(t, e, s);
    }
    return wr(
      t,
      e,
      n,
      i,
      s
    );
  }
  function Bm(t, e, n, i) {
    var s = i.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, t !== null) {
          for (i = e.child = t.child, s = 0; i !== null; )
            s = s | i.lanes | i.childLanes, i = i.sibling;
          i = s & ~u;
        } else i = 0, e.child = null;
        return Lm(
          t,
          e,
          u,
          n,
          i
        );
      }
      if ((n & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ls(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? Yd(e, u) : cr(), qd(e);
      else
        return i = e.lanes = 536870912, Lm(
          t,
          e,
          u !== null ? u.baseLanes | n : n,
          n,
          i
        );
    } else
      u !== null ? (Ls(e, u.cachePool), Yd(e, u), ii(), e.memoizedState = null) : (t !== null && Ls(e, null), cr(), ii());
    return Wt(t, e, s, n), e.child;
  }
  function Ml(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Lm(t, e, n, i, s) {
    var u = ar();
    return u = u === null ? null : { parent: Zt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, t !== null && Ls(e, null), cr(), qd(e), t !== null && Ni(t, e, i, !0), e.childLanes = s, null;
  }
  function eu(t, e) {
    return e = nu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Hm(t, e, n) {
    return Bi(e, t.child, null, n), t = eu(e, e.pendingProps), t.flags |= 2, Ve(e), e.memoizedState = null, t;
  }
  function xS(t, e, n) {
    var i = e.pendingProps, s = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (dt) {
        if (i.mode === "hidden")
          return t = eu(e, i), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Ml(null, t);
        if (hr(e), (t = Bt) ? (t = fp(
          t,
          Ze
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Jn !== null ? { id: fn, overflow: hn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Ed(t), n.return = e, e.child = n, ee = e, Bt = null)) : t = null, t === null) throw Fn(e);
        return e.lanes = 536870912, null;
      }
      return eu(e, i);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (hr(e), s)
        if (e.flags & 256)
          e.flags &= -257, e = Hm(
            t,
            e,
            n
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(r(558));
      else if (Jt || Ni(t, e, n, !1), s = (n & t.childLanes) !== 0, Jt || s) {
        if (ei.current === null) {
          if (i = Vt, i !== null && (c = Mh(i, n), c !== 0 && c !== u.retryLane))
            throw u.retryLane = c, Ci(t, c), Ce(i, t, c), Vr;
          bu();
        }
        e = Hm(
          t,
          e,
          n
        );
      } else
        t = u.treeContext, Bt = Je(c.nextSibling), ee = e, dt = !0, Pn = null, Ze = !1, t !== null && Md(e, t), e = eu(e, i), e.flags |= 134221824;
      return e;
    }
    return t = Nn(t.child, {
      mode: i.mode,
      children: i.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function ba(t, e) {
    var n = e.ref;
    if (n === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(r(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function wr(t, e, n, i, s) {
    return _i(e), n = yr(
      t,
      e,
      n,
      i,
      void 0,
      s
    ), i = pr(), t !== null && !Jt ? (gr(t, e, s), Bn(t, e, s)) : (dt && i && Vs(e), e.flags |= 1, Wt(t, e, n, s), e.child);
  }
  function Ym(t, e, n, i, s, u) {
    return _i(e), e.updateQueue = null, n = Xd(
      e,
      i,
      n,
      s
    ), Gd(t), i = pr(), t !== null && !Jt ? (gr(t, e, u), Bn(t, e, u)) : (dt && i && Vs(e), e.flags |= 1, Wt(t, e, n, u), e.child);
  }
  function qm(t, e, n, i, s) {
    if (_i(e), e.stateNode === null) {
      var u = fa, c = n.contextType;
      typeof c == "object" && c !== null && (u = se(c)), u = new n(i, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Nr, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = i, u.state = e.memoizedState, u.refs = {}, sr(e), c = n.contextType, u.context = typeof c == "object" && c !== null ? se(c) : fa, u.state = e.memoizedState, c = n.getDerivedStateFromProps, typeof c == "function" && (zr(
        e,
        n,
        c,
        i
      ), u.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && Nr.enqueueReplaceState(u, u.state, null), Tl(e, i, u, s), Sl(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), i = !0;
    } else if (t === null) {
      u = e.stateNode;
      var m = e.memoizedProps, T = Hi(n, m);
      u.props = T;
      var C = u.context, z = n.contextType;
      c = fa, typeof z == "object" && z !== null && (c = se(z));
      var w = n.getDerivedStateFromProps;
      z = typeof w == "function" || typeof u.getSnapshotBeforeUpdate == "function", m = e.pendingProps !== m, z || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (m || C !== c) && Cm(
        e,
        u,
        i,
        c
      ), In = !1;
      var M = e.memoizedState;
      u.state = M, Tl(e, i, u, s), Sl(), C = e.memoizedState, m || M !== C || In ? (typeof w == "function" && (zr(
        e,
        n,
        w,
        i
      ), C = e.memoizedState), (T = In || Dm(
        e,
        n,
        T,
        i,
        M,
        C,
        c
      )) ? (z || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = i, e.memoizedState = C), u.props = i, u.state = C, u.context = c, i = T) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), i = !1);
    } else {
      u = e.stateNode, ur(t, e), c = e.memoizedProps, z = Hi(n, c), u.props = z, w = e.pendingProps, M = u.context, C = n.contextType, T = fa, typeof C == "object" && C !== null && (T = se(C)), m = n.getDerivedStateFromProps, (C = typeof m == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== w || M !== T) && Cm(
        e,
        u,
        i,
        T
      ), In = !1, M = e.memoizedState, u.state = M, Tl(e, i, u, s), Sl();
      var R = e.memoizedState;
      c !== w || M !== R || In || t !== null && t.dependencies !== null && Us(t.dependencies) ? (typeof m == "function" && (zr(
        e,
        n,
        m,
        i
      ), R = e.memoizedState), (z = In || Dm(
        e,
        n,
        z,
        i,
        M,
        R,
        T
      ) || t !== null && t.dependencies !== null && Us(t.dependencies)) ? (C || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(i, R, T), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        i,
        R,
        T
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && M === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && M === t.memoizedState || (e.flags |= 1024), e.memoizedProps = i, e.memoizedState = R), u.props = i, u.state = R, u.context = T, i = z) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && M === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && M === t.memoizedState || (e.flags |= 1024), i = !1);
    }
    return u = i, ba(t, e), i = (e.flags & 128) !== 0, u || i ? (u = e.stateNode, n = i && typeof n.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && i ? (e.child = Bi(
      e,
      t.child,
      null,
      s
    ), e.child = Bi(
      e,
      null,
      n,
      s
    )) : Wt(t, e, n, s), e.memoizedState = u.state, t = e.child) : t = Bn(
      t,
      e,
      s
    ), t;
  }
  function Gm(t, e, n, i) {
    return Ri(), e.flags |= 256, Wt(t, e, n, i), e.child;
  }
  var jr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ur(t) {
    return { baseLanes: t, cachePool: Nd() };
  }
  function Br(t, e, n) {
    return t = t !== null ? t.childLanes & ~n : 0, e && (t |= Ue), t;
  }
  function Xm(t, e, n) {
    var i = e.pendingProps, s = !1, u = (e.flags & 128) !== 0, c;
    if ((c = u) || (c = t !== null && t.memoizedState === null ? !1 : (oe.current & 2) !== 0), c && (s = !0, e.flags &= -129), c = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (dt) {
        if (s ? ni(e) : ii(), (t = Bt) ? (t = fp(
          t,
          Ze
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Jn !== null ? { id: fn, overflow: hn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Ed(t), n.return = e, e.child = n, ee = e, Bt = null)) : t = null, t === null) throw Fn(e);
        return Uc(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = i.children, i = i.fallback, s ? (ii(), s = e.mode, u = nu(
        { mode: "hidden", children: u },
        s
      ), i = Oi(
        i,
        s,
        n,
        null
      ), u.return = e, i.return = e, u.sibling = i, e.child = u, i = e.child, i.memoizedState = Ur(n), i.childLanes = Br(
        t,
        c,
        n
      ), e.memoizedState = jr, Ml(null, i)) : (ni(e), Lr(e, u));
    }
    var m = t.memoizedState;
    if (m !== null) {
      var T = m.dehydrated;
      if (T !== null)
        return AS(
          t,
          e,
          u,
          c,
          i,
          T,
          m,
          n
        );
    }
    return s ? (ii(), s = i.fallback, u = e.mode, m = t.child, T = m.sibling, i = Nn(m, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = m.subtreeFlags & 1206910976, T !== null ? s = Nn(T, s) : (s = Oi(
      s,
      u,
      n,
      null
    ), s.flags |= 2), s.return = e, i.return = e, i.sibling = s, e.child = i, Ml(null, i), i = e.child, s = t.child.memoizedState, s === null ? s = Ur(n) : (u = s.cachePool, u !== null ? (m = Zt._currentValue, u = u.parent !== m ? { parent: m, pool: m } : u) : u = Nd(), s = {
      baseLanes: s.baseLanes | n,
      cachePool: u
    }), i.memoizedState = s, i.childLanes = Br(
      t,
      c,
      n
    ), e.memoizedState = jr, Ml(t.child, i)) : (ni(e), n = t.child, t = n.sibling, n = Nn(n, {
      mode: "visible",
      children: i.children
    }), n.return = e, n.sibling = null, t !== null && (c = e.deletions, c === null ? (e.deletions = [t], e.flags |= 16) : c.push(t)), e.child = n, e.memoizedState = null, n);
  }
  function Lr(t, e) {
    return e = nu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function nu(t, e) {
    return t = xe(22, t, null, e), t.lanes = 0, t;
  }
  function iu(t, e, n) {
    return Bi(e, t.child, null, n), t = Lr(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function AS(t, e, n, i, s, u, c, m) {
    if (n)
      return e.flags & 256 ? (ni(e), e.flags &= -257, iu(
        t,
        e,
        m
      )) : e.memoizedState !== null ? (ii(), e.child = t.child, e.flags |= 128, null) : (ii(), u = s.fallback, c = e.mode, s = nu(
        { mode: "visible", children: s.children },
        c
      ), u = Oi(
        u,
        c,
        m,
        null
      ), u.flags |= 2, s.return = e, u.return = e, s.sibling = u, e.child = s, Bi(e, t.child, null, m), s = e.child, s.memoizedState = Ur(m), s.childLanes = Br(
        t,
        i,
        m
      ), e.memoizedState = jr, Ml(null, s));
    if (ni(e), Uc(u)) {
      if (i = u.nextSibling && u.nextSibling.dataset, i) var T = i.dgst;
      return i = T, i !== "" && (s = Error(r(419)), s.stack = "", s.digest = i, dl({ value: s, source: null, stack: null })), iu(
        t,
        e,
        m
      );
    }
    if (Jt || Ni(t, e, m, !1), i = (m & t.childLanes) !== 0, Jt || i) {
      if (ei.current !== null)
        return iu(
          t,
          e,
          m
        );
      if (i = Vt, i !== null && (s = Mh(
        i,
        m
      ), s !== 0 && s !== c.retryLane))
        throw c.retryLane = s, Ci(t, s), Ce(i, t, s), Vr;
      return jc(u) || bu(), iu(
        t,
        e,
        m
      );
    }
    return jc(u) ? (e.flags |= 192, e.child = t.child, null) : (t = c.treeContext, Bt = Je(u.nextSibling), ee = e, dt = !0, Pn = null, Ze = !1, t !== null && Md(e, t), e = Lr(
      e,
      s.children
    ), e.flags |= 134221824, e);
  }
  function Qm(t, e, n) {
    t.lanes |= e;
    var i = t.alternate;
    i !== null && (i.lanes |= e), js(t.return, e, n);
  }
  function Zm(t) {
    for (var e = null; t !== null; ) {
      var n = t.alternate;
      n !== null && Qs(n) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function au(t, e, n, i, s, u) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: i,
      tail: n,
      tailMode: s,
      treeForkCount: u
    } : (c.isBackwards = e, c.rendering = null, c.renderingStartTime = 0, c.last = i, c.tail = n, c.tailMode = s, c.treeForkCount = u);
  }
  function Hr(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var n = e.sibling;
      e.sibling = t.child, t.child = e, e = n;
    }
  }
  function Yr(t, e, n) {
    var i = e.pendingProps, s = i.revealOrder, u = i.tail;
    i = i.children;
    var c = oe.current;
    if (e.flags & 128)
      return bl(e, c), null;
    var m = (c & 2) !== 0;
    if (m ? (c = c & 1 | 2, e.flags |= 128) : c &= 1, bl(e, c), s === "backwards" && t !== null ? (Hr(t), Wt(t, e, i, n), Hr(t)) : Wt(t, e, i, n), i = dt ? hl : 0, !m && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Qm(t, n, e);
        else if (t.tag === 19)
          Qm(t, n, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (s) {
      case "backwards":
        n = Zm(e.child), n === null ? (s = e.child, e.child = null) : (s = n.sibling, n.sibling = null, Hr(e)), au(
          e,
          !0,
          s,
          null,
          u,
          i
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, s = e.child, e.child = null; s !== null; ) {
          if (t = s.alternate, t !== null && Qs(t) === null) {
            e.child = s;
            break;
          }
          t = s.sibling, s.sibling = n, n = s, s = t;
        }
        au(
          e,
          !0,
          n,
          null,
          u,
          i
        );
        break;
      case "together":
        au(
          e,
          !1,
          null,
          null,
          void 0,
          i
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        n = Zm(e.child), n === null ? (s = e.child, e.child = null) : (s = n.sibling, n.sibling = null), au(
          e,
          !1,
          s,
          n,
          u,
          i
        );
    }
    return e.child;
  }
  function Km(t, e, n) {
    var i = e.pendingProps;
    return kn(e, e.type, i.value), Wt(t, e, i.children, n), e.child;
  }
  function Bn(t, e, n) {
    if (t !== null && (e.dependencies = t.dependencies), ui |= e.lanes, (n & e.childLanes) === 0)
      if (t !== null) {
        if (Ni(
          t,
          e,
          n,
          !1
        ), (n & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(r(153));
    if (e.child !== null) {
      for (t = e.child, n = Nn(t, t.pendingProps), e.child = n, n.return = e; t.sibling !== null; )
        t = t.sibling, n = n.sibling = Nn(t, t.pendingProps), n.return = e;
      n.sibling = null;
    }
    return e.child;
  }
  function qr(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Us(t)));
  }
  function MS(t, e, n) {
    switch (e.tag) {
      case 3:
        rs(e, e.stateNode.containerInfo), kn(e, Zt, t.memoizedState.cache), Ri();
        break;
      case 27:
      case 5:
        mo(e);
        break;
      case 4:
        rs(e, e.stateNode.containerInfo);
        break;
      case 10:
        kn(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, hr(e), null;
        break;
      case 13:
        var i = e.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return ni(e), e.flags |= 128, null;
          i = Ni(
            t,
            e,
            n,
            !1
          );
          var s = e.child.childLanes;
          return i || (n & s) !== 0 ? Xm(t, e, n) : (ni(e), t = Bn(
            t,
            e,
            n
          ), t !== null ? t.sibling : null);
        }
        ni(e);
        break;
      case 19:
        if (e.flags & 128)
          return Yr(
            t,
            e,
            n
          );
        if (s = (t.flags & 128) !== 0, i = (n & e.childLanes) !== 0, i || (Ni(
          t,
          e,
          n,
          !1
        ), i = (n & e.childLanes) !== 0), s) {
          if (i)
            return Yr(
              t,
              e,
              n
            );
          e.flags |= 128;
        }
        if (s = e.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), bl(e, oe.current), i) break;
        return null;
      case 22:
        return e.lanes = 0, Bm(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        kn(e, Zt, t.memoizedState.cache);
    }
    return Bn(t, e, n);
  }
  function Jm(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Jt = !0;
      else {
        if (!qr(t, n) && (e.flags & 128) === 0)
          return Jt = !1, MS(
            t,
            e,
            n
          );
        Jt = (t.flags & 131072) !== 0;
      }
    else
      Jt = !1, dt && (e.flags & 1048576) !== 0 && Ad(e, hl, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var i = e.pendingProps;
          if (t = ji(e.elementType), e.type = t, typeof t == "function")
            Po(t) ? (i = Hi(t, i), e.tag = 1, e = qm(
              null,
              e,
              t,
              i,
              n
            )) : (e.tag = 0, e = wr(
              null,
              e,
              t,
              i,
              n
            ));
          else {
            if (t != null) {
              var s = t.$$typeof;
              if (s === Y) {
                e.tag = 11, e = wm(
                  null,
                  e,
                  t,
                  i,
                  n
                );
                break t;
              } else if (s === ht) {
                e.tag = 14, e = jm(
                  null,
                  e,
                  t,
                  i,
                  n
                );
                break t;
              } else if (s === rt) {
                e.tag = 10, e.type = t, e = Km(
                  null,
                  e,
                  n
                );
                break t;
              }
            }
            throw e = xt(t) || t, Error(r(306, e, ""));
          }
        }
        return e;
      case 0:
        return wr(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 1:
        return i = e.type, s = Hi(
          i,
          e.pendingProps
        ), qm(
          t,
          e,
          i,
          s,
          n
        );
      case 3:
        t: {
          if (rs(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(r(387));
          i = e.pendingProps;
          var u = e.memoizedState;
          s = u.element, ur(t, e), Tl(e, i, null, n);
          var c = e.memoizedState;
          if (i = c.cache, kn(e, Zt, i), i !== u.cache && er(
            e,
            [Zt],
            n,
            !0
          ), Sl(), i = c.element, u.isDehydrated)
            if (u = {
              element: i,
              isDehydrated: !1,
              cache: c.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Gm(
                t,
                e,
                i,
                n
              );
              break t;
            } else if (i !== s) {
              s = Ge(
                Error(r(424)),
                e
              ), dl(s), e = Gm(
                t,
                e,
                i,
                n
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Bt = Je(t.firstChild), ee = e, dt = !0, Pn = null, Ze = !0, n = Bd(
                e,
                null,
                i,
                n
              ), e.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (Ri(), i === s) {
              e = Bn(
                t,
                e,
                n
              );
              break t;
            }
            Wt(t, e, i, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return ba(t, e), t === null ? (n = vp(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = n : dt || (e.stateNode = Wy(
          e.type,
          e.pendingProps,
          Gn.current,
          e
        )) : e.memoizedState = vp(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return mo(e), t === null && dt && (i = e.stateNode = mp(
          e.type,
          e.pendingProps,
          Gn.current
        ), ee = e, Ze = !0, s = Bt, fi(e.type) ? (Bc = s, Bt = Je(i.firstChild)) : Bt = s), Wt(
          t,
          e,
          e.pendingProps.children,
          n
        ), ba(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && dt && ((s = i = Bt) && (i = ST(
          i,
          e.type,
          e.pendingProps,
          Ze
        ), i !== null ? (e.stateNode = i, ee = e, Bt = Je(i.firstChild), Ze = !1, s = !0) : s = !1), s || Fn(e)), mo(e), s = e.type, u = e.pendingProps, c = t !== null ? t.memoizedProps : null, i = u.children, Oc(s, u) ? i = null : c !== null && Oc(s, c) && (e.flags |= 32), e.memoizedState !== null && (s = yr(
          t,
          e,
          mS,
          null,
          null,
          n
        ), Ha._currentValue = s), ba(t, e), Wt(t, e, i, n), e.child;
      case 6:
        return t === null && dt && ((t = n = Bt) && (n = TT(
          n,
          e.pendingProps,
          Ze
        ), n !== null ? (e.stateNode = n, ee = e, Bt = null, t = !0) : t = !1), t || Fn(e)), null;
      case 13:
        return Xm(t, e, n);
      case 4:
        return rs(
          e,
          e.stateNode.containerInfo
        ), i = e.pendingProps, t === null ? e.child = Bi(
          e,
          null,
          i,
          n
        ) : Wt(t, e, i, n), e.child;
      case 11:
        return wm(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 7:
        return i = e.pendingProps, ba(t, e), Wt(t, e, i, n), e.child;
      case 8:
        return Wt(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 12:
        return Wt(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 10:
        return Km(t, e, n);
      case 9:
        return s = e.type._context, i = e.pendingProps.children, _i(e), s = se(s), i = i(s), e.flags |= 1, Wt(t, e, i, n), e.child;
      case 14:
        return jm(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 15:
        return Um(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 19:
        return Yr(t, e, n);
      case 31:
        return xS(t, e, n);
      case 22:
        return Bm(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        return _i(e), i = se(Zt), t === null ? (s = ar(), s === null && (s = Vt, u = nr(), s.pooledCache = u, u.refCount++, u !== null && (s.pooledCacheLanes |= n), s = u), e.memoizedState = { parent: i, cache: s }, sr(e), kn(e, Zt, s)) : ((t.lanes & n) !== 0 && (ur(t, e), Tl(e, null, null, n), Sl()), s = t.memoizedState, u = e.memoizedState, s.parent !== i ? (s = { parent: i, cache: i }, e.memoizedState = s, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = s), kn(e, Zt, i)) : (i = u.cache, kn(e, Zt, i), i !== s.cache && er(
          e,
          [Zt],
          n,
          !0
        ))), Wt(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), i = e.pendingProps, i.name != null && i.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : dt && Vs(e), t !== null && t.memoizedProps.name !== i.name ? e.flags |= 4194816 : ba(t, e), Wt(t, e, i.children, n), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function Ln(t) {
    t.flags |= 4;
  }
  function Gr(t, e, n, i, s) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = n === null ? Ep(e, i) : Ep(e, i) && (i.src !== n.src || i.srcSet !== n.srcSet)), u) {
      if (t.flags |= 16777216, (s & 335544128) === s)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Oy()) t.flags |= 8192;
        else
          throw Ui = Ys, lr;
    } else t.flags &= -16777217;
  }
  function Pm(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !xp(e))
      if (Oy()) t.flags |= 8192;
      else
        throw Ui = Ys, lr;
  }
  function lu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Eh() : 536870912, t.lanes |= e, Da |= e);
  }
  function Dl(t, e) {
    if (!dt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = t.tail, i = null; n !== null; )
            n.alternate !== null && (i = n), n = n.sibling;
          i === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : i.sibling = null;
          break;
        default:
          for (e = t.tail, n = null; e !== null; )
            e.alternate !== null && (n = e), e = e.sibling;
          n === null ? t.tail = null : n.sibling = null;
      }
  }
  function Lt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, n = 0, i = 0;
    if (e)
      for (var s = t.child; s !== null; )
        n |= s.lanes | s.childLanes, i |= s.subtreeFlags & 1206910976, i |= s.flags & 1206910976, s.return = t, s = s.sibling;
    else
      for (s = t.child; s !== null; )
        n |= s.lanes | s.childLanes, i |= s.subtreeFlags, i |= s.flags, s.return = t, s = s.sibling;
    return t.subtreeFlags |= i, t.childLanes = n, e;
  }
  function DS(t, e, n) {
    var i = e.pendingProps;
    switch (Wo(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Lt(e), null;
      case 1:
        return Lt(e), null;
      case 3:
        return n = e.stateNode, i = null, t !== null && (i = t.memoizedState.cache), e.memoizedState.cache !== i && (e.flags |= 2048), wn(Zt), Ii(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && (ma(e) ? Ln(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, $o())), Lt(e), null;
      case 26:
        var s = e.type, u = e.memoizedState;
        return t === null ? (Ln(e), u !== null ? (Lt(e), Pm(e, u)) : (Lt(e), Gr(
          e,
          s,
          null,
          i,
          n
        ))) : u ? u !== t.memoizedState ? (Ln(e), Lt(e), Pm(e, u)) : (Lt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== i && Ln(e), Lt(e), Gr(
          e,
          s,
          t,
          i,
          n
        )), null;
      case 27:
        if (cs(e), n = Gn.current, s = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== i && Ln(e);
        else {
          if (!i) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Lt(e), e.subtreeFlags &= -33554433, null;
          }
          t = rn.current, ma(e) ? Dd(e) : (t = mp(s, i, n), e.stateNode = t, Ln(e));
        }
        return Lt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (cs(e), s = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== i && Ln(e);
        else {
          if (!i) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Lt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = rn.current, ma(e))
            Dd(e);
          else {
            var c = Bl(
              Gn.current
            );
            switch (u) {
              case 1:
                u = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                u = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    u = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    u = c.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof i.is == "string" ? c.createElement("select", {
                      is: i.is
                    }) : c.createElement("select"), i.multiple ? u.multiple = !0 : i.size && (u.size = i.size);
                    break;
                  default:
                    u = typeof i.is == "string" ? c.createElement(s, { is: i.is }) : c.createElement(s);
                }
            }
            u[le] = e, u[Ee] = i;
            t: for (c = e.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === e) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === e)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            e.stateNode = u;
            t: switch (ce(u, s, i), s) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break t;
              case "img":
                i = !0;
                break t;
              default:
                i = !1;
            }
            i && Ln(e);
          }
        }
        return Lt(e), e.subtreeFlags &= -33554433, Gr(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          n
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== i && Ln(e);
        else {
          if (typeof i != "string" && e.stateNode === null)
            throw Error(r(166));
          if (t = Gn.current, ma(e)) {
            if (t = e.stateNode, n = e.memoizedProps, i = null, s = ee, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  i = s.memoizedProps;
              }
            t[le] = e, t = !!(t.nodeValue === n || i !== null && i.suppressHydrationWarning === !0 || Jy(t.nodeValue, n)), t || Fn(e, !0);
          } else
            t = Bl(t).createTextNode(
              i
            ), t[le] = e, e.stateNode = t;
        }
        return Lt(e), null;
      case 31:
        if (n = e.memoizedState, t === null || t.memoizedState !== null) {
          if (i = ma(e), n !== null) {
            if (t === null) {
              if (!i) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[le] = e;
            } else
              Ri(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Lt(e), t = !1;
          } else
            n = $o(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), t = !0;
          if (!t)
            return e.flags & 256 ? (Ve(e), e) : (Ve(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Lt(e), null;
      case 13:
        if (i = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (s = ma(e), i !== null && i.dehydrated !== null) {
            if (t === null) {
              if (!s) throw Error(r(318));
              if (s = e.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(r(317));
              s[le] = e;
            } else
              Ri(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Lt(e), s = !1;
          } else
            s = $o(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return e.flags & 256 ? (Ve(e), e) : (Ve(e), null);
        }
        return Ve(e), (e.flags & 128) !== 0 ? (e.lanes = n, e) : (n = i !== null, t = t !== null && t.memoizedState !== null, n && (i = e.child, s = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (s = i.alternate.memoizedState.cachePool.pool), u = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (u = i.memoizedState.cachePool.pool), u !== s && (i.flags |= 2048)), n !== t && n && (e.child.flags |= 8192), lu(e, e.updateQueue), Lt(e), null);
      case 4:
        return Ii(), t === null && xc(e.stateNode.containerInfo), e.flags |= 67108864, Lt(e), null;
      case 10:
        return wn(e.type), Lt(e), null;
      case 19:
        if (dr(e), i = e.memoizedState, i === null) return Lt(e), null;
        if (s = (e.flags & 128) !== 0, u = i.rendering, u === null)
          if (s) Dl(i, !1);
          else {
            if (Gt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Qs(t), u !== null) {
                  for (e.flags |= 128, Dl(i, !1), t = u.updateQueue, e.updateQueue = t, lu(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null; )
                    bd(n, t), n = n.sibling;
                  return bl(
                    e,
                    oe.current & 1 | 2
                  ), dt && _n(e, i.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            i.tail !== null && Oe() > gu && (e.flags |= 128, s = !0, Dl(i, !1), e.lanes = 4194304);
          }
        else {
          if (!s)
            if (t = Qs(u), t !== null) {
              if (e.flags |= 128, s = !0, t = t.updateQueue, e.updateQueue = t, lu(e, t), Dl(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !u.alternate && !dt)
                return Lt(e), null;
            } else
              2 * Oe() - i.renderingStartTime > gu && n !== 536870912 && (e.flags |= 128, s = !0, Dl(i, !1), e.lanes = 4194304);
          i.isBackwards ? (u.sibling = e.child, e.child = u) : (t = i.last, t !== null ? t.sibling = u : e.child = u, i.last = u);
        }
        if (i.tail !== null) {
          t = i.tail;
          t: {
            for (n = t; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break t;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Oe(), t.sibling = null, u = oe.current, u = s ? u & 1 | 2 : u & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !n || dt ? bl(e, u) : (n = u, Ut(ue, e), Ut(oe, n), me === null && (me = e)), dt && _n(e, i.treeForkCount), t;
        }
        return Lt(e), null;
      case 22:
      case 23:
        return Ve(e), fr(), i = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== i && (e.flags |= 8192) : i && (e.flags |= 8192), i ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (Lt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Lt(e), n = e.updateQueue, n !== null && lu(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), i = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), i !== n && (e.flags |= 2048), t !== null && ae(wi), null;
      case 24:
        return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), wn(Zt), Lt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Lt(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function CS(t, e) {
    switch (Wo(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return wn(Zt), Ii(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return cs(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ve(e), e.alternate === null)
            throw Error(r(340));
          Ri();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ve(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          Ri();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return dr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ii(), null;
      case 10:
        return wn(e.type), null;
      case 22:
      case 23:
        return Ve(e), fr(), t !== null && ae(wi), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return wn(Zt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Fm(t, e) {
    switch (Wo(e), e.tag) {
      case 3:
        wn(Zt), Ii();
        break;
      case 26:
      case 27:
      case 5:
        cs(e);
        break;
      case 4:
        Ii();
        break;
      case 31:
        e.memoizedState !== null && Ve(e);
        break;
      case 13:
        Ve(e);
        break;
      case 19:
        dr(e);
        break;
      case 10:
        wn(e.type);
        break;
      case 22:
      case 23:
        Ve(e), fr(), t !== null && ae(wi);
        break;
      case 24:
        wn(Zt);
    }
  }
  function Cl(t, e) {
    try {
      var n = e.updateQueue, i = n !== null ? n.lastEffect : null;
      if (i !== null) {
        var s = i.next;
        n = s;
        do {
          if ((n.tag & t) === t) {
            i = void 0;
            var u = n.create, c = n.inst;
            i = u(), c.destroy = i;
          }
          n = n.next;
        } while (n !== s);
      }
    } catch (m) {
      zt(e, e.return, m);
    }
  }
  function ai(t, e, n) {
    try {
      var i = e.updateQueue, s = i !== null ? i.lastEffect : null;
      if (s !== null) {
        var u = s.next;
        i = u;
        do {
          if ((i.tag & t) === t) {
            var c = i.inst, m = c.destroy;
            if (m !== void 0) {
              c.destroy = void 0, s = e;
              var T = n, C = m;
              try {
                C();
              } catch (z) {
                zt(
                  s,
                  T,
                  z
                );
              }
            }
          }
          i = i.next;
        } while (i !== u);
      }
    } catch (z) {
      zt(e, e.return, z);
    }
  }
  function km(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        Hd(e, n);
      } catch (i) {
        zt(t, t.return, i);
      }
    }
  }
  function Wm(t, e, n) {
    n.props = Hi(
      t.type,
      t.memoizedProps
    ), n.state = t.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (i) {
      zt(t, e, i);
    }
  }
  function dn(t, e) {
    try {
      var n = t.ref;
      if (n !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var i = t.stateNode;
            break;
          case 30:
            var s = t.stateNode, u = Rn(t.memoizedProps, s);
            (s.ref === null || s.ref.name !== u) && (s.ref = ap(u)), i = s.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new Le(t);
              p(
                t.child,
                !1,
                gT,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
            }
            i = t.stateNode;
            break;
          default:
            i = t.stateNode;
        }
        typeof n == "function" ? t.refCleanup = n(i) : n.current = i;
      }
    } catch (m) {
      zt(t, e, m);
    }
  }
  function re(t, e) {
    var n = t.ref, i = t.refCleanup;
    if (n !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (s) {
          zt(t, e, s);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (s) {
          zt(t, e, s);
        }
      else n.current = null;
  }
  function su(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var n = 0; n < e.length; n++)
        cp(
          t.stateNode,
          e[n]
        );
  }
  function Im(t) {
    for (var e = t.return; e !== null && (Qr(e) && cp(t.stateNode, e.stateNode), !Xr(e)); )
      e = e.return;
  }
  function Ol(t) {
    for (var e = t.return; e !== null && (Qr(e) && vT(t.stateNode, e.stateNode), !Xr(e)); )
      e = e.return;
  }
  function Xr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Qr(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Zr(t) {
    var e = t.type, n = t.memoizedProps, i = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && i.focus();
          break t;
        case "img":
          n.src ? i.src = n.src : n.srcSet && (i.srcset = n.srcSet);
      }
    } catch (s) {
      zt(t, t.return, s);
    }
  }
  function Kr(t, e, n) {
    try {
      var i = t.stateNode;
      $S(i, t.type, n, e), i[Ee] = e;
    } catch (s) {
      zt(t, t.return, s);
    }
  }
  function $m(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && fi(t.type) || t.tag === 4;
  }
  function Jr(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || $m(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && fi(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Pr(t, e, n, i) {
    var s = t.tag;
    if (s === 5 || s === 6)
      s = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(s, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(s), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = cn)), su(t, i), At = !0;
    else if (s !== 4 && (s === 27 && (su(t, i), i = null, fi(t.type) && (n = t.stateNode, e = null)), t = t.child, t !== null))
      for (Pr(
        t,
        e,
        n,
        i
      ), t = t.sibling; t !== null; )
        Pr(
          t,
          e,
          n,
          i
        ), t = t.sibling;
  }
  function uu(t, e, n, i) {
    var s = t.tag;
    if (s === 5 || s === 6)
      s = t.stateNode, e ? n.insertBefore(s, e) : n.appendChild(s), su(t, i), At = !0;
    else if (s !== 4 && (s === 27 && (su(t, i), i = null, fi(t.type) && (n = t.stateNode)), t = t.child, t !== null))
      for (uu(
        t,
        e,
        n,
        i
      ), t = t.sibling; t !== null; )
        uu(
          t,
          e,
          n,
          i
        ), t = t.sibling;
  }
  function ty(t) {
    var e = t.stateNode, n = t.memoizedProps;
    try {
      for (var i = t.type, s = e.attributes; s.length; )
        e.removeAttributeNode(s[0]);
      ce(e, i, n), e[le] = t, e[Ee] = n;
    } catch (u) {
      zt(t, t.return, u);
    }
  }
  var ou = !1, we = null;
  function ey(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (ou = !0);
  }
  var mn = null;
  function ny() {
    var t = mn;
    return mn = null, t;
  }
  var Ae = 0;
  function Ea(t, e, n, i, s) {
    return Ae = 0, iy(
      t.child,
      e,
      n,
      i,
      s
    );
  }
  function iy(t, e, n, i, s) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (i !== null) {
          var m = Nc(c);
          i.push(m), m.view && (u = !0);
        } else
          u || Nc(c).view && (u = !0);
        ou = !0, np(
          c,
          Ae === 0 ? e : e + "_" + Ae,
          n
        ), Ae++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s || iy(
        t.child,
        e,
        n,
        i,
        s
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function yn(t, e) {
    for (; t !== null; )
      t.tag === 5 ? ip(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || yn(
        t.child,
        e
      )), t = t.sibling;
  }
  function ru(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (ru(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(r(544));
          var n = e.name;
          e = zn(e.default, e.share), e !== "none" && (Ea(
            t,
            n,
            e,
            null,
            !1
          ) || yn(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Fr(t, e) {
    if (t.tag === 30) {
      var n = t.stateNode, i = t.memoizedProps, s = Rn(i, n), u = zn(
        i.default,
        n.paired ? i.share : i.enter
      );
      u !== "none" ? Ea(t, s, u, null, !1) ? (ru(t), n.paired || e || za(t, i.onEnter)) : yn(t.child, !1) : ru(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Fr(t, e), t = t.sibling;
    else ru(t);
  }
  function kr(t) {
    if (we !== null && we.size !== 0) {
      var e = we;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var n = t.memoizedProps, i = n.name;
              if (i != null && i !== "auto") {
                var s = e.get(i);
                if (s !== void 0) {
                  var u = zn(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (Ea(
                    t,
                    i,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, s.paired = u, u.paired = s, za(t, n.onShare)) : yn(t.child, !1)), e.delete(i), e.size === 0) break;
                }
              }
            }
            kr(t);
          }
          t = t.sibling;
        }
    }
  }
  function Wr(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, n = Rn(e, t.stateNode), i = we !== null ? we.get(n) : void 0, s = zn(
        e.default,
        i !== void 0 ? e.share : e.exit
      );
      s !== "none" && (Ea(t, n, s, null, !1) ? i !== void 0 ? (s = t.stateNode, i.paired = s, s.paired = i, we.delete(n), za(t, e.onShare)) : za(t, e.onExit) : yn(t.child, !1)), we !== null && kr(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Wr(t), t = t.sibling;
    else
      we !== null && kr(t);
  }
  function ay(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = Rn(e, t.stateNode);
        e = zn(e.default, e.update), t.flags &= -5, e !== "none" && Ea(
          t,
          n,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && ay(t);
      t = t.sibling;
    }
  }
  function Ir(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, yn(t.child, !1));
          }
          Ir(t);
        }
        t = t.sibling;
      }
  }
  function cu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, yn(t.child, !1), Ir(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        cu(t), t = t.sibling;
    else Ir(t);
  }
  function ly(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? yn(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && ly(t), t = t.sibling;
  }
  function $r(t, e, n, i, s, u, c) {
    for (var m = !1; e !== null; ) {
      if (e.tag === 5) {
        var T = e.stateNode;
        if (u !== null && Ae < u.length) {
          var C = u[Ae], z = Nc(T);
          (C.view || z.view) && (m = !0);
          var w;
          if (w = (t.flags & 4) === 0)
            if (z.clip) w = !0;
            else {
              w = C.rect;
              var M = z.rect;
              w = w.y !== M.y || w.x !== M.x || w.height !== M.height || w.width !== M.width;
            }
          w && (t.flags |= 4), z.abs ? z = !C.abs : (C = C.rect, z = z.rect, z = C.height !== z.height || C.width !== z.width), z && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && np(
          T,
          Ae === 0 ? n : n + "_" + Ae,
          s
        ), m && (t.flags & 4) !== 0 || (mn === null && (mn = []), mn.push(
          T,
          Ae === 0 ? i : i + "_" + Ae,
          e.memoizedProps
        )), Ae++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c ? t.flags |= e.flags & 32 : $r(
        t,
        e.child,
        n,
        i,
        s,
        u,
        c
      ) && (m = !0));
      e = e.sibling;
    }
    return m;
  }
  function sy(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, i = t.stateNode, s = Rn(n, i), u = zn(n.default, n.update), c;
        c = t.memoizedState, t.memoizedState = null, i = t;
        var m = t.child;
        Ae = 0, s = $r(
          i,
          m,
          s,
          s,
          u,
          c,
          !1
        ), (t.flags & 4) !== 0 && s && za(t, n.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && sy(t);
      t = t.sibling;
    }
  }
  var ne = !1, Ot = !1, pn = !1, tc = !1, uy = typeof WeakSet == "function" ? WeakSet : Set, ie = null, gn = !1, Rl = !1, fu = !1, ec = !1;
  function OS(t, e, n) {
    if (t = t.containerInfo, Dc = Ya, t = fd(t), qo(t)) {
      if ("selectionStart" in t)
        var i = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          i = (i = t.ownerDocument) && i.defaultView || window;
          var s = i.getSelection && i.getSelection();
          if (s && s.rangeCount !== 0) {
            i = s.anchorNode;
            var u = s.anchorOffset, c = s.focusNode;
            s = s.focusOffset;
            try {
              i.nodeType, c.nodeType;
            } catch {
              i = null;
              break t;
            }
            var m = 0, T = -1, C = -1, z = 0, w = 0, M = t, R = null;
            e: for (; ; ) {
              for (var Q; M !== i || u !== 0 && M.nodeType !== 3 || (T = m + u), M !== c || s !== 0 && M.nodeType !== 3 || (C = m + s), M.nodeType === 3 && (m += M.nodeValue.length), (Q = M.firstChild) !== null; )
                R = M, M = Q;
              for (; ; ) {
                if (M === t) break e;
                if (R === i && ++z === u && (T = m), R === c && ++w === s && (C = m), (Q = M.nextSibling) !== null) break;
                M = R, R = M.parentNode;
              }
              M = Q;
            }
            i = T === -1 || C === -1 ? null : { start: T, end: C };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (Cc = { focusedElem: t, selectionRange: i }, Ya = !1, n = (n & 335544064) === n, ie = e, e = n ? 9270 : 1024; ie !== null; ) {
      if (t = ie, n && (i = t.deletions, i !== null))
        for (u = 0; u < i.length; u++)
          n && Wr(i[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        n && ey(t), hu(n);
      else {
        if (t.tag === 22) {
          if (i = t.alternate, t.memoizedState !== null) {
            i !== null && i.memoizedState === null && n && Wr(i), hu(n);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            n && ey(t), hu(n);
            continue;
          }
        }
        i = t.child, (t.subtreeFlags & e) !== 0 && i !== null ? (i.return = t, ie = i) : (n && ay(t), hu(n));
      }
    }
    we = null;
  }
  function hu(t) {
    for (; ie !== null; ) {
      var e = ie, n = t, i = e.alternate, s = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((s & 1024) !== 0 && i !== null) {
            n = void 0, s = i.memoizedProps, i = i.memoizedState;
            var u = e.stateNode;
            try {
              var c = Hi(
                e.type,
                s
              );
              n = u.getSnapshotBeforeUpdate(
                c,
                i
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (m) {
              zt(e, e.return, m);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (i = e.stateNode.containerInfo, n = i.nodeType, n === 9)
              wc(i);
            else if (n === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  wc(i);
                  break;
                default:
                  i.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          n && i !== null && (n = Rn(
            i.memoizedProps,
            i.stateNode
          ), s = e.memoizedProps, s = zn(s.default, s.update), s !== "none" && Ea(
            i,
            n,
            s,
            i.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((s & 1024) !== 0) throw Error(r(163));
      }
      if (i = e.sibling, i !== null) {
        i.return = e.return, ie = i;
        break;
      }
      ie = e.return;
    }
  }
  function oy(t, e, n) {
    var i = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        vn(t, n), i & 4 && Cl(5, n);
        break;
      case 1:
        if (vn(t, n), i & 4)
          if (t = n.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (c) {
              zt(n, n.return, c);
            }
          else {
            var s = Hi(
              n.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                s,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              zt(
                n,
                n.return,
                c
              );
            }
          }
        i & 64 && km(n), i & 512 && dn(n, n.return);
        break;
      case 3:
        if (vn(t, n), i & 64 && (t = n.updateQueue, t !== null)) {
          if (e = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                e = n.child.stateNode;
                break;
              case 1:
                e = n.child.stateNode;
            }
          try {
            Hd(t, e);
          } catch (c) {
            zt(n, n.return, c);
          }
        }
        break;
      case 27:
        e === null && i & 4 && ty(n);
      case 26:
      case 5:
        vn(t, n), e === null && i & 4 && Zr(n), i & 512 && dn(n, n.return);
        break;
      case 12:
        vn(t, n);
        break;
      case 31:
        vn(t, n), i & 4 && hy(t, n);
        break;
      case 13:
        vn(t, n), i & 4 && dy(t, n), i & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = YS.bind(
          null,
          n
        ), bT(t, n))));
        break;
      case 22:
        if (i = n.memoizedState !== null || ne, !i) {
          var u = e !== null && e.memoizedState !== null || Ot;
          e = ne, s = Ot, ne = i, (Ot = u) && !s ? (i = 2, (n.subtreeFlags & 8772) !== 0 && (i |= 1), en(
            t,
            n,
            i
          )) : vn(t, n), ne = e, Ot = s;
        }
        break;
      case 30:
        vn(t, n), i & 512 && dn(n, n.return);
        break;
      case 7:
        i & 512 && dn(n, n.return);
      default:
        vn(t, n);
    }
  }
  function nc(t, e) {
    for (t = t.child; t !== null; )
      ry(t, e), t = t.sibling;
  }
  function ry(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var n = t.stateNode;
          if (e) {
            var i = n.style;
            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
          } else {
            var s = t.stateNode, u = t.memoizedProps.style, c = u != null && u.hasOwnProperty("display") ? u.display : null;
            s.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (T) {
          zt(t, t.return, T);
        }
        ic(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, At = !0;
        } catch (T) {
          zt(t, t.return, T);
        }
        break;
      case 18:
        try {
          var m = t.stateNode;
          e ? ep(m, !0) : ep(t.stateNode, !1);
        } catch (T) {
          zt(t, t.return, T);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && nc(t, e);
        break;
      default:
        nc(t, e);
    }
  }
  function ic(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var n = t, i = e;
          switch (n.tag) {
            case 4:
              ry(n, i);
              break t;
            case 22:
              n.memoizedState === null && ic(n, i);
              break t;
            default:
              ic(n, i);
          }
        }
        t = t.sibling;
      }
  }
  function cy(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, cy(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && gs(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ht = null, Me = !1;
  function $e(t, e, n) {
    for (n = n.child; n !== null; )
      fy(t, e, n), n = n.sibling;
  }
  function fy(t, e, n) {
    if (Re && typeof Re.onCommitFiberUnmount == "function")
      try {
        Re.onCommitFiberUnmount(Ia, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Ot || re(n, e), $e(
          t,
          e,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ot && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Ot || re(n, e), Ol(n);
        var i = Ht, s = Me;
        fi(n.type) && (Ht = n.stateNode, Me = !1), $e(
          t,
          e,
          n
        ), yp(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ht = i, Me = s;
        break;
      case 5:
        Ot || re(n, e), Ol(n);
      case 6:
        if (n.tag === 6 && Ol(n), i = Ht, s = Me, Ht = null, $e(
          t,
          e,
          n
        ), Ht = i, Me = s, Ht !== null)
          if (Me)
            try {
              (Ht.nodeType === 9 ? Ht.body : Ht.nodeName === "HTML" ? Ht.ownerDocument.body : Ht).removeChild(n.stateNode), At = !0;
            } catch (u) {
              zt(
                n,
                e,
                u
              );
            }
          else
            try {
              Ht.removeChild(n.stateNode), At = !0;
            } catch (u) {
              zt(
                n,
                e,
                u
              );
            }
        break;
      case 18:
        Ht !== null && (Me ? (t = Ht, tp(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          n.stateNode
        ), qa(t)) : tp(Ht, n.stateNode));
        break;
      case 4:
        i = Ht, s = Me, Ht = n.stateNode.containerInfo, Me = !0, $e(
          t,
          e,
          n
        ), Ht = i, Me = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ai(2, n, e), Ot || ai(4, n, e), $e(
          t,
          e,
          n
        );
        break;
      case 1:
        Ot || (re(n, e), i = n.stateNode, typeof i.componentWillUnmount == "function" && Wm(
          n,
          e,
          i
        )), $e(
          t,
          e,
          n
        );
        break;
      case 21:
        $e(
          t,
          e,
          n
        );
        break;
      case 22:
        Ot = (i = Ot) || n.memoizedState !== null, $e(
          t,
          e,
          n
        ), Ot = i;
        break;
      case 30:
        re(n, e), $e(
          t,
          e,
          n
        );
        break;
      case 7:
        Ot || re(n, e), $e(
          t,
          e,
          n
        );
        break;
      default:
        $e(
          t,
          e,
          n
        );
    }
  }
  function hy(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        qa(t);
      } catch (n) {
        zt(e, e.return, n);
      }
    }
  }
  function dy(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        qa(t);
      } catch (n) {
        zt(e, e.return, n);
      }
  }
  function RS(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new uy()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new uy()), e;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function du(t, e) {
    var n = RS(t);
    e.forEach(function(i) {
      if (!n.has(i)) {
        n.add(i);
        var s = qS.bind(null, t, i);
        i.then(s, s);
      }
    });
  }
  function ve(t, e, n) {
    var i = e.deletions;
    if (i !== null)
      for (var s = 0; s < i.length; s++) {
        var u = i[s], c = t, m = e, T = m;
        t: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (fi(T.type)) {
                Ht = T.stateNode, Me = !1;
                break t;
              }
              break;
            case 5:
              Ht = T.stateNode, Me = !1;
              break t;
            case 3:
            case 4:
              Ht = T.stateNode.containerInfo, Me = !0;
              break t;
          }
          T = T.return;
        }
        if (Ht === null) throw Error(r(160));
        fy(c, m, u), Ht = null, Me = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        my(e, t, n), e = e.sibling;
  }
  var tn = null;
  function my(t, e, n) {
    var i = t.alternate, s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (s & 4 && (i = t.updateQueue, i = i !== null ? i.events : null, i !== null))
          for (var u = 0; u < i.length; u++) {
            var c = i[u];
            c.ref.impl = c.nextImpl;
          }
        ve(e, t, n), Se(t), s & 4 && (ai(3, t, t.return), Cl(3, t), ai(5, t, t.return));
        break;
      case 1:
        ve(e, t, n), Se(t), s & 512 && (Ot || i === null || re(i, i.return)), s & 64 && ne && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
        break;
      case 26:
        if (u = tn, ve(e, t, n), Se(t), s & 512 && (Ot || i === null || re(i, i.return)), s & 4)
          if (s = i !== null ? i.memoizedState : null, n = t.memoizedState, i === null)
            if (n === null)
              if (t.stateNode === null)
                if (ne)
                  t.stateNode = Wy(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, n = t.memoizedProps, s = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        i = s.getElementsByTagName("title")[0], (!i || i[el] || i[le] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = s.createElement(e), s.head.insertBefore(
                          i,
                          s.querySelector("head > title")
                        )), ce(i, e, n), i[le] = t, te(i), e = i;
                        break t;
                      case "link":
                        if (u = bp(
                          "link",
                          "href",
                          s
                        ).get(e + (n.href || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (i = u[c], i.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && i.getAttribute("rel") === (n.rel == null ? null : n.rel) && i.getAttribute("title") === (n.title == null ? null : n.title) && i.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        i = s.createElement(e), ce(i, e, n), s.head.appendChild(i);
                        break;
                      case "meta":
                        if (u = bp(
                          "meta",
                          "content",
                          s
                        ).get(e + (n.content || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (i = u[c], i.getAttribute("content") === (n.content == null ? null : "" + n.content) && i.getAttribute("name") === (n.name == null ? null : n.name) && i.getAttribute("property") === (n.property == null ? null : n.property) && i.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && i.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        i = s.createElement(e), ce(i, e, n), s.head.appendChild(i);
                        break;
                      default:
                        throw Error(r(468, e));
                    }
                    i[le] = t, te(i), e = i;
                  }
                  t.stateNode = e;
                }
              else
                ne || qc(u, t.type, t.stateNode);
            else
              t.stateNode = Tp(
                u,
                n,
                t.memoizedProps
              );
          else
            s !== n ? (s === null ? (e = i.stateNode, e === null || Ot || e.parentNode.removeChild(e)) : s.count--, n === null ? ne || qc(u, t.type, t.stateNode) : Tp(u, n, t.memoizedProps)) : n === null && t.stateNode !== null && Kr(
              t,
              t.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        ve(e, t, n), Se(t), s & 512 && (Ot || i === null || re(i, i.return)), i !== null && s & 4 && Kr(
          t,
          t.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (u = pn, pn = !1, ve(e, t, n), pn = u, Se(t), s & 512 && (Ot || i === null || re(i, i.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            aa(e, ""), At = !0;
          } catch (z) {
            zt(t, t.return, z);
          }
        }
        s & 4 && t.stateNode != null && (e = t.memoizedProps, Kr(
          t,
          e,
          i !== null ? i.memoizedProps : e
        )), s & 1024 && (tc = !0);
        break;
      case 6:
        if (ve(e, t, n), Se(t), s & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          e = t.memoizedProps, n = t.stateNode;
          try {
            n.nodeValue = e, At = !0;
          } catch (z) {
            zt(t, t.return, z);
          }
        }
        break;
      case 3:
        if (At = !1, Ou = null, u = tn, tn = Ll(e.containerInfo), ve(e, t, n), tn = u, Se(t), s & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            qa(e.containerInfo);
          } catch (z) {
            zt(t, t.return, z);
          }
        tc && (tc = !1, yy(t)), At = !1;
        break;
      case 4:
        s = pn, pn = ne, i = jh(), u = tn, tn = Ll(
          t.stateNode.containerInfo
        ), ve(e, t, n), Se(t), tn = u, At && Rl && (fu = !0), At = i, pn = s;
        break;
      case 12:
        ve(e, t, n), Se(t);
        break;
      case 31:
        ve(e, t, n), Se(t), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, du(t, e)));
        break;
      case 13:
        ve(e, t, n), Se(t), t.child.flags & 8192 && t.memoizedState !== null != (i !== null && i.memoizedState !== null) && (pu = Oe()), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, du(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, c = i !== null && i.memoizedState !== null;
        var m = ne, T = Ot, C = pn;
        ne = m || u, pn = C || u, Ot = T || c, ve(e, t, n), Ot = T, pn = C, ne = m, Se(t), s & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || i === null || c || ne || Ot || (e = c || Ot, n = ne, i = Ot, ne = u || ne, Ot = e, li(t, 2), ne = n, Ot = i), !u && pn || nc(t, u)), s & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, du(t, n))));
        break;
      case 19:
        ve(e, t, n), Se(t), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, du(t, e)));
        break;
      case 30:
        s & 512 && (Ot || i === null || re(i, i.return)), s = jh(), u = Rl, c = (n & 335544064) === n, m = t.memoizedProps, Rl = c && zn(
          m.default,
          m.update
        ) !== "none", ve(e, t, n), Se(t), c && i !== null && At && (t.flags |= 4), Rl = u, At = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (Ot || i === null || re(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = t);
      default:
        ve(e, t, n), Se(t);
    }
  }
  function Se(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, i = t.return; i !== null; ) {
          if ($m(i)) {
            n = i;
            break;
          }
          i = i.return;
        }
        i = null;
        for (var s = t.return; s !== null; ) {
          if (Qr(s)) {
            var u = s.stateNode;
            i === null ? i = [u] : i.push(u);
          }
          if (Xr(s)) break;
          s = s.return;
        }
        var c = i;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var m = n.stateNode, T = Jr(t);
            uu(
              t,
              T,
              m,
              c
            );
            break;
          case 5:
            var C = n.stateNode;
            n.flags & 32 && (aa(C, ""), n.flags &= -33);
            var z = Jr(t);
            uu(
              t,
              z,
              C,
              c
            );
            break;
          case 3:
          case 4:
            var w = n.stateNode.containerInfo, M = Jr(t);
            Pr(
              t,
              M,
              w,
              c
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (R) {
        zt(t, t.return, R);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function yy(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        yy(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Ya = !0, e.reset(), Ya = !1), t = t.sibling;
      }
  }
  function xa(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        py(e, t), e = e.sibling;
    else sy(e);
  }
  function py(t, e) {
    var n = t.alternate;
    if (n === null) Fr(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (ec = gn = !1, ny(), xa(e, t), !gn && !fu) {
            if (t = mn, t !== null)
              for (var i = 0; i < t.length; i += 3) {
                n = t[i];
                var s = t[i + 1];
                ip(n, t[i + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + s + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), ec = !0;
          }
          mn = null;
          break;
        case 5:
          xa(e, t);
          break;
        case 4:
          i = gn, gn = !1, xa(e, t), gn && (fu = !0), gn = i;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? Fr(t, !1) : xa(e, t));
          break;
        case 30:
          i = gn, s = ny(), gn = !1, xa(e, t), gn && (t.flags |= 4);
          var u = t.memoizedProps, c = t.stateNode;
          e = Rn(u, c), c = Rn(n.memoizedProps, c);
          var m = zn(u.default, u.update);
          m === "none" ? e = !1 : (u = n.memoizedState, n.memoizedState = null, n = t.child, Ae = 0, e = $r(
            t,
            n,
            e,
            c,
            m,
            u,
            !0
          ), Ae !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (za(
            t,
            t.memoizedProps.onUpdate
          ), mn = s) : s !== null && (s.push.apply(s, mn), mn = s), gn = (t.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          xa(e, t);
      }
  }
  function vn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        oy(t, e.alternate, e), e = e.sibling;
  }
  function li(t, e) {
    for (t = t.child; t !== null; ) {
      var n = t, i = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ai(4, n, n.return), li(
            n,
            i
          );
          break;
        case 1:
          re(n, n.return);
          var s = n.stateNode;
          typeof s.componentWillUnmount == "function" && Wm(
            n,
            n.return,
            s
          ), li(
            n,
            i
          );
          break;
        case 27:
          (i & 2) !== 0 && yp(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          re(n, n.return), n.tag !== 5 && n.tag !== 27 || Ol(n), li(
            n,
            i
          );
          break;
        case 6:
          Ol(n);
          break;
        case 26:
          re(n, n.return), s = n.stateNode, n.memoizedState !== null || s === null || Ot || s.parentNode.removeChild(s), li(
            n,
            i
          );
          break;
        case 22:
          n.memoizedState === null && li(
            n,
            i
          );
          break;
        case 30:
          re(n, n.return), li(
            n,
            i
          );
          break;
        case 7:
          re(n, n.return);
        default:
          li(
            n,
            i
          );
      }
      t = t.sibling;
    }
  }
  function en(t, e, n) {
    for (n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child; e !== null; ) {
      var i = e.alternate, s = t, u = e, c = u.flags, m = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          en(
            s,
            u,
            n
          ), Cl(4, u);
          break;
        case 1:
          if (en(
            s,
            u,
            n
          ), i = u, s = i.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (z) {
              zt(i, i.return, z);
            }
          if (i = u, s = i.updateQueue, s !== null) {
            var T = i.stateNode;
            try {
              var C = s.shared.hiddenCallbacks;
              if (C !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < C.length; s++)
                  Ld(C[s], T);
            } catch (z) {
              zt(i, i.return, z);
            }
          }
          m && c & 64 && km(u), dn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && ty(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Im(u), en(
            s,
            u,
            n
          ), m && i === null && c & 4 && Zr(u), dn(u, u.return);
          break;
        case 6:
          Im(u);
          break;
        case 26:
          T = u.stateNode, u.memoizedState !== null || T === null || ne || qc(
            Ll(T.ownerDocument),
            u.type,
            T
          ), en(
            s,
            u,
            n
          ), m && i === null && c & 4 && Zr(u), dn(u, u.return);
          break;
        case 12:
          en(
            s,
            u,
            n
          );
          break;
        case 31:
          en(
            s,
            u,
            n
          ), m && c & 4 && hy(s, u);
          break;
        case 13:
          en(
            s,
            u,
            n
          ), m && c & 4 && dy(s, u);
          break;
        case 22:
          u.memoizedState === null && en(
            s,
            u,
            n
          ), dn(u, u.return);
          break;
        case 30:
          en(
            s,
            u,
            n
          ), dn(u, u.return);
          break;
        case 7:
          dn(u, u.return);
        default:
          en(
            s,
            u,
            n
          );
      }
      e = e.sibling;
    }
  }
  function ac(t, e) {
    var n = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && ml(n));
  }
  function lc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && ml(t));
  }
  function Ke(t, e, n, i) {
    var s = (n & 335544064) === n;
    if (e.subtreeFlags & (s ? 10262 : 10256))
      for (e = e.child; e !== null; )
        gy(
          t,
          e,
          n,
          i
        ), e = e.sibling;
    else s && ly(e);
  }
  function gy(t, e, n, i) {
    var s = (n & 335544064) === n;
    s && e.alternate === null && e.return !== null && e.return.alternate !== null && cu(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ke(
          t,
          e,
          n,
          i
        ), u & 2048 && Cl(9, e);
        break;
      case 1:
        Ke(
          t,
          e,
          n,
          i
        );
        break;
      case 3:
        Ke(
          t,
          e,
          n,
          i
        ), s && ec && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && ml(u)));
        break;
      case 12:
        if (u & 2048) {
          Ke(
            t,
            e,
            n,
            i
          ), u = e.stateNode;
          try {
            var c = e.memoizedProps, m = c.id, T = c.onPostCommit;
            typeof T == "function" && T(
              m,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (C) {
            zt(e, e.return, C);
          }
        } else
          Ke(
            t,
            e,
            n,
            i
          );
        break;
      case 31:
        Ke(
          t,
          e,
          n,
          i
        );
        break;
      case 13:
        Ke(
          t,
          e,
          n,
          i
        );
        break;
      case 23:
        break;
      case 22:
        c = e.stateNode, m = e.alternate, e.memoizedState !== null ? (s && m !== null && m.memoizedState === null && cu(m), c._visibility & 2 ? Ke(
          t,
          e,
          n,
          i
        ) : zl(
          t,
          e
        )) : (s && m !== null && m.memoizedState !== null && cu(e), c._visibility & 2 ? Ke(
          t,
          e,
          n,
          i
        ) : (c._visibility |= 2, Aa(
          t,
          e,
          n,
          i,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && ac(m, e);
        break;
      case 24:
        Ke(
          t,
          e,
          n,
          i
        ), u & 2048 && lc(e.alternate, e);
        break;
      case 30:
        s && (u = e.alternate, u !== null && (yn(u.child, !0), yn(e.child, !0))), Ke(
          t,
          e,
          n,
          i
        );
        break;
      default:
        Ke(
          t,
          e,
          n,
          i
        );
    }
  }
  function Aa(t, e, n, i, s) {
    for (s = s && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, c = e, m = n, T = i, C = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Aa(
            u,
            c,
            m,
            T,
            s
          ), Cl(8, c);
          break;
        case 23:
          break;
        case 22:
          var z = c.stateNode;
          c.memoizedState !== null ? z._visibility & 2 ? Aa(
            u,
            c,
            m,
            T,
            s
          ) : zl(
            u,
            c
          ) : (z._visibility |= 2, Aa(
            u,
            c,
            m,
            T,
            s
          )), s && C & 2048 && ac(
            c.alternate,
            c
          );
          break;
        case 24:
          Aa(
            u,
            c,
            m,
            T,
            s
          ), s && C & 2048 && lc(c.alternate, c);
          break;
        default:
          Aa(
            u,
            c,
            m,
            T,
            s
          );
      }
      e = e.sibling;
    }
  }
  function zl(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t, i = e, s = i.flags;
        switch (i.tag) {
          case 22:
            zl(n, i), s & 2048 && ac(
              i.alternate,
              i
            );
            break;
          case 24:
            zl(n, i), s & 2048 && lc(i.alternate, i);
            break;
          default:
            zl(n, i);
        }
        e = e.sibling;
      }
  }
  var Yi = 8192;
  function qi(t, e, n) {
    if (t.subtreeFlags & Yi)
      for (t = t.child; t !== null; )
        vy(
          t,
          e,
          n
        ), t = t.sibling;
  }
  function vy(t, e, n) {
    switch (t.tag) {
      case 26:
        qi(
          t,
          e,
          n
        ), t.flags & Yi && (t.memoizedState !== null ? jT(
          n,
          tn,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Mp(n, t)));
        break;
      case 5:
        qi(
          t,
          e,
          n
        ), t.flags & Yi && (t = t.stateNode, (e & 335544128) === e && Mp(n, t));
        break;
      case 3:
      case 4:
        var i = tn;
        tn = Ll(t.stateNode.containerInfo), qi(
          t,
          e,
          n
        ), tn = i;
        break;
      case 22:
        t.memoizedState === null && (i = t.alternate, i !== null && i.memoizedState !== null ? (i = Yi, Yi = 16777216, qi(
          t,
          e,
          n
        ), Yi = i) : qi(
          t,
          e,
          n
        ));
        break;
      case 30:
        if ((t.flags & Yi) !== 0 && (i = t.memoizedProps.name, i != null && i !== "auto")) {
          var s = t.stateNode;
          s.paired = null, we === null && (we = /* @__PURE__ */ new Map()), we.set(i, s);
        }
        qi(
          t,
          e,
          n
        );
        break;
      default:
        qi(
          t,
          e,
          n
        );
    }
  }
  function Sy(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function Nl(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var i = e[n];
          ie = i, by(
            i,
            t
          );
        }
      Sy(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Ty(t), t = t.sibling;
  }
  function Ty(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Nl(t), t.flags & 2048 && ai(9, t, t.return);
        break;
      case 3:
        Nl(t);
        break;
      case 12:
        Nl(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, mu(t)) : Nl(t);
        break;
      default:
        Nl(t);
    }
  }
  function mu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var i = e[n];
          ie = i, by(
            i,
            t
          );
        }
      Sy(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          ai(8, e, e.return), mu(e);
          break;
        case 22:
          n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, mu(e));
          break;
        default:
          mu(e);
      }
      t = t.sibling;
    }
  }
  function by(t, e) {
    for (; ie !== null; ) {
      var n = ie;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          ai(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var i = n.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          ml(n.memoizedState.cache);
      }
      if (i = n.child, i !== null) i.return = n, ie = i;
      else
        t: for (n = t; ie !== null; ) {
          i = ie;
          var s = i.sibling, u = i.return;
          if (cy(i), i === n) {
            ie = null;
            break t;
          }
          if (s !== null) {
            s.return = u, ie = s;
            break t;
          }
          ie = u;
        }
    }
  }
  var zS = {
    getCacheForType: function(t) {
      var e = se(Zt), n = e.data.get(t);
      return n === void 0 && (n = t(), e.data.set(t, n)), n;
    },
    cacheSignal: function() {
      return se(Zt).controller.signal;
    }
  }, NS = typeof WeakMap == "function" ? WeakMap : Map, Ct = 0, Vt = null, pt = null, St = 0, Rt = 0, je = null, si = !1, Ma = !1, sc = !1, Hn = 0, Gt = 0, ui = 0, Gi = 0, yu = 0, Ue = 0, Da = 0, _l = null, De = null, uc = !1, pu = 0, Ey = 0, gu = 1 / 0, vu = null, oi = null, Yt = 0, nn = null, Xi = null, Sn = 0, oc = 0, rc = null, xy = null, Ca = null, Oa = null, Ra = null, Vl = 0, Su = null;
  function Be() {
    return (Ct & 2) !== 0 && St !== 0 ? St & -St : tt.T !== null ? Sc() : Dh();
  }
  function Ay() {
    if (Ue === 0)
      if ((St & 536870912) === 0 || dt) {
        var t = ds;
        ds <<= 1, (ds & 3932160) === 0 && (ds = 262144), Ue = t;
      } else Ue = 536870912;
    return t = ue.current, t !== null && (t.flags |= 32), Ue;
  }
  function za(t, e) {
    if (e != null) {
      var n = t.stateNode, i = n.ref;
      i === null && (i = n.ref = ap(
        Rn(t.memoizedProps, n)
      )), Oa === null && (Oa = []), Oa.push(e.bind(null, i));
    }
  }
  function Ce(t, e, n) {
    (t === Vt && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null) && (Na(t, 0), ri(
      t,
      St,
      Ue,
      !1
    )), tl(t, n), ((Ct & 2) === 0 || t !== Vt) && (t === Vt && ((Ct & 2) === 0 && (Gi |= n), Gt === 4 && ri(
      t,
      St,
      Ue,
      !1
    )), Tn(t));
  }
  function My(t, e, n) {
    if ((Ct & 6) !== 0) throw Error(r(327));
    var i = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || $a(t, e), s = i ? wS(t, e) : fc(t, e, !0), u = i;
    do {
      if (s === 0) {
        Ma && !i && ri(t, e, 0, !1);
        break;
      } else {
        if (n = t.current.alternate, u && !_S(n)) {
          s = fc(t, e, !1), u = !1;
          continue;
        }
        if (s === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            e = c;
            t: {
              var m = t;
              s = _l;
              var T = m.current.memoizedState.isDehydrated;
              if (T && (Na(m, c).flags |= 256), c = fc(
                m,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (sc && !T) {
                  m.errorRecoveryDisabledLanes |= u, Gi |= u, s = 4;
                  break t;
                }
                u = De, De = s, u !== null && (De === null ? De = u : De.push.apply(
                  De,
                  u
                ));
              }
              s = c;
            }
            if (u = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          Na(t, 0), ri(t, e, 0, !0);
          break;
        }
        t: {
          switch (i = t, u = s, u) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              ri(
                i,
                e,
                Ue,
                !si
              );
              break t;
            case 2:
              De = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((e & 62914560) === e && (s = pu + 300 - Oe(), 10 < s)) {
            if (ri(
              i,
              e,
              Ue,
              !si
            ), ys(i, 0, !0) !== 0) break t;
            Sn = e, i.timeoutHandle = zc(
              Dy.bind(
                null,
                i,
                n,
                De,
                vu,
                uc,
                e,
                Ue,
                Gi,
                Da,
                si,
                u,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break t;
          }
          Dy(
            i,
            n,
            De,
            vu,
            uc,
            e,
            Ue,
            Gi,
            Da,
            si,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Tn(t);
  }
  function Dy(t, e, n, i, s, u, c, m, T, C, z, w, M, R) {
    t.timeoutHandle = -1;
    var Q = e.subtreeFlags, W = (u & 335544064) === u;
    if (w = null, (W || Q & 8192 || (Q & 16785408) === 16785408) && (w = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: cn
    }, we = null, vy(
      e,
      u,
      w
    ), W && (Q = w, W = t.containerInfo, W = (W.nodeType === 9 ? W : W.ownerDocument).__reactViewTransition, W != null && (Q.count++, Q.waitingForViewTransition = !0, Q = ql.bind(Q), W.finished.then(Q, Q))), Q = (u & 62914560) === u ? pu - Oe() : (u & 4194048) === u ? Ey - Oe() : 0, Q = UT(
      w,
      Q
    ), Q !== null)) {
      Sn = u, t.cancelPendingCommit = Q(
        wy.bind(
          null,
          t,
          e,
          u,
          n,
          i,
          s,
          c,
          m,
          T,
          C,
          z,
          w,
          null,
          M,
          R
        )
      ), ri(t, u, c, !C);
      return;
    }
    wy(
      t,
      e,
      u,
      n,
      i,
      s,
      c,
      m,
      T,
      C,
      z,
      w
    );
  }
  function _S(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var i = 0; i < n.length; i++) {
          var s = n[i], u = s.getSnapshot;
          s = s.value;
          try {
            if (!_e(u(), s)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = e.child, e.subtreeFlags & 16384 && n !== null)
        n.return = e, e = n;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function ri(t, e, n, i) {
    e = bh(t, e), e &= ~yu, e &= ~Gi, t.suspendedLanes |= e, t.pingedLanes &= ~e, i && (t.warmLanes |= e), i = t.expirationTimes;
    for (var s = e; 0 < s; ) {
      var u = 31 - ze(s), c = 1 << u;
      i[u] = -1, s &= ~c;
    }
    n !== 0 && xh(t, n, e);
  }
  function Tu() {
    return (Ct & 6) === 0 ? (wl(0), !1) : !0;
  }
  function cc() {
    if (pt !== null) {
      if (Rt === 0)
        var t = pt.return;
      else
        t = pt, Vn = zi = null, vr(t), ga = null, gl = 0, t = pt;
      for (; t !== null; )
        Fm(t.alternate, t), t = t.return;
      pt = null;
    }
  }
  function Na(t, e) {
    var n = t.timeoutHandle;
    return n !== -1 && (t.timeoutHandle = -1, nT(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), Sn = 0, cc(), Vt = t, pt = n = Nn(t.current, null), St = e, Rt = 0, je = null, si = !1, Ma = $a(t, e), sc = !1, Da = Ue = yu = Gi = ui = Gt = 0, De = _l = null, uc = !1, Hn = bh(t, e), Os(), n;
  }
  function Cy(t, e) {
    ct = null, tt.H = $s, e === pa || e === Hs ? (e = wd(), Rt = 3) : e === lr ? (e = wd(), Rt = 4) : Rt = e === Vr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, je = e, pt === null && (Gt = 1, tu(
      t,
      Ge(e, t.current)
    ));
  }
  function Oy() {
    var t = ue.current;
    return t === null ? !0 : (St & 4194048) === St ? me === null : (St & 62914560) === St || (St & 536870912) !== 0 ? t === me : !1;
  }
  function Ry() {
    var t = tt.H;
    return tt.H = $s, t === null ? $s : t;
  }
  function zy() {
    var t = tt.A;
    return tt.A = zS, t;
  }
  function bu() {
    Gt = 4, si || (St & 4194048) !== St && ue.current !== null || (Ma = !0), (ui & 134217727) === 0 && (Gi & 134217727) === 0 || Vt === null || ri(
      Vt,
      St,
      Ue,
      !1
    );
  }
  function fc(t, e, n) {
    var i = Ct;
    Ct |= 2;
    var s = Ry(), u = zy();
    (Vt !== t || St !== e) && (vu = null, Na(t, e)), e = !1;
    var c = Gt;
    t: do
      try {
        if (Rt !== 0 && pt !== null) {
          var m = pt, T = je;
          switch (Rt) {
            case 8:
              cc(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ue.current === null && (e = !0);
              var C = Rt;
              if (Rt = 0, je = null, _a(t, m, T, C), n && Ma) {
                c = 0;
                break t;
              }
              break;
            default:
              C = Rt, Rt = 0, je = null, _a(t, m, T, C);
          }
        }
        VS(), c = Gt;
        break;
      } catch (z) {
        Cy(t, z);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Vn = zi = null, Ct = i, tt.H = s, tt.A = u, pt === null && (Vt = null, St = 0, Os()), c;
  }
  function VS() {
    for (; pt !== null; ) Ny(pt);
  }
  function wS(t, e) {
    var n = Ct;
    Ct |= 2;
    var i = Ry(), s = zy();
    Vt !== t || St !== e ? (vu = null, gu = Oe() + 500, Na(t, e)) : Ma = $a(
      t,
      e
    );
    t: do
      try {
        if (Rt !== 0 && pt !== null) {
          e = pt;
          var u = je;
          e: switch (Rt) {
            case 1:
              Rt = 0, je = null, _a(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (_d(u)) {
                Rt = 0, je = null, _y(e);
                break;
              }
              e = function() {
                Rt !== 2 && Rt !== 9 || Vt !== t || (Rt = 7), Tn(t);
              }, u.then(e, e);
              break t;
            case 3:
              Rt = 7;
              break t;
            case 4:
              Rt = 5;
              break t;
            case 7:
              _d(u) ? (Rt = 0, je = null, _y(e)) : (Rt = 0, je = null, _a(t, e, u, 7));
              break;
            case 5:
              var c = null;
              switch (pt.tag) {
                case 26:
                  c = pt.memoizedState;
                case 5:
                case 27:
                  var m = pt;
                  if (c ? xp(c) : m.stateNode.complete) {
                    Rt = 0, je = null;
                    var T = m.sibling;
                    if (T !== null) pt = T;
                    else {
                      var C = m.return;
                      C !== null ? (pt = C, Eu(C)) : pt = null;
                    }
                    break e;
                  }
              }
              Rt = 0, je = null, _a(t, e, u, 5);
              break;
            case 6:
              Rt = 0, je = null, _a(t, e, u, 6);
              break;
            case 8:
              cc(), Gt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        jS();
        break;
      } catch (z) {
        Cy(t, z);
      }
    while (!0);
    return Vn = zi = null, tt.H = i, tt.A = s, Ct = n, pt !== null ? 0 : (Vt = null, St = 0, Os(), Gt);
  }
  function jS() {
    for (; pt !== null && !I0(); )
      Ny(pt);
  }
  function Ny(t) {
    var e = Jm(t.alternate, t, Hn);
    t.memoizedProps = t.pendingProps, e === null ? Eu(t) : pt = e;
  }
  function _y(t) {
    var e = t, n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Ym(
          n,
          e,
          e.pendingProps,
          e.type,
          void 0,
          St
        );
        break;
      case 11:
        e = Ym(
          n,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          St
        );
        break;
      case 5:
        vr(e);
        var i = e;
        i === ee && (dt ? (ws(i), i.tag === 5 && i.stateNode != null && (Bt = i.stateNode)) : (ws(i), dt = !0));
      default:
        Fm(n, e), e = pt = bd(e, Hn), e = Jm(n, e, Hn);
    }
    t.memoizedProps = t.pendingProps, e === null ? Eu(t) : pt = e;
  }
  function _a(t, e, n, i) {
    Vn = zi = null, vr(e), ga = null, gl = 0;
    var s = e.return;
    try {
      if (ES(
        t,
        s,
        e,
        n,
        St
      )) {
        Gt = 1, tu(
          t,
          Ge(n, t.current)
        ), pt = null;
        return;
      }
    } catch (u) {
      if (s !== null) throw pt = s, u;
      Gt = 1, tu(
        t,
        Ge(n, t.current)
      ), pt = null;
      return;
    }
    e.flags & 32768 ? (dt || i === 1 ? t = !0 : Ma || (St & 536870912) !== 0 ? t = !1 : (si = t = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = ue.current, i !== null && i.tag === 13 && (i.flags |= 16384))), Vy(e, t)) : Eu(e);
  }
  function Eu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Vy(
          e,
          si
        );
        return;
      }
      t = e.return;
      var n = DS(
        e.alternate,
        e,
        Hn
      );
      if (n !== null) {
        pt = n;
        return;
      }
      if (e = e.sibling, e !== null) {
        pt = e;
        return;
      }
      pt = e = t;
    } while (e !== null);
    Gt === 0 && (Gt = 5);
  }
  function Vy(t, e) {
    do {
      var n = CS(t.alternate, t);
      if (n !== null) {
        n.flags &= 32767, pt = n;
        return;
      }
      if (n = t.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !e && (t = t.sibling, t !== null)) {
        pt = t;
        return;
      }
      pt = t = n;
    } while (t !== null);
    Gt = 6, pt = null;
  }
  function wy(t, e, n, i, s, u, c, m, T, C, z, w) {
    t.cancelPendingCommit = null;
    do
      xu();
    while (Yt !== 0);
    if ((Ct & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === Vt && (pt = Vt = null, St = 0), Xi = e, nn = t, Sn = n, rc = s, xy = i, US(
        t,
        e,
        n,
        c,
        m,
        T,
        w
      );
    }
  }
  function US(t, e, n, i, s, u, c) {
    var m = e.lanes | e.childLanes;
    if (oc = m, m |= Ko, o1(
      t,
      n,
      m,
      i,
      s,
      u
    ), Oa = null, (n & 335544064) === n ? (Ra = cS(t), i = 10262) : (Ra = null, i = 10256), (e.subtreeFlags & i) !== 0 || (e.flags & i) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, GS(fs, function() {
      return yc(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), ou = !1, i = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || i) {
      i = tt.T, tt.T = null, s = st.p, st.p = 2, u = Ct, Ct |= 4;
      try {
        OS(t, e, n);
      } finally {
        Ct = u, st.p = s, tt.T = i;
      }
    }
    Yt = 1, ou ? Ca = oT(
      c,
      t.containerInfo,
      Ra,
      hc,
      dc,
      LS,
      mc,
      yc,
      BS
    ) : (hc(), dc(), mc());
  }
  function BS(t) {
    if (Yt !== 0) {
      var e = nn.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function LS() {
    Yt === 3 && (Yt = 0, py(Xi, nn), Yt = 4);
  }
  function hc() {
    if (Yt === 1) {
      Yt = 0;
      var t = nn, e = Xi, n = Sn, i = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || i) {
        i = tt.T, tt.T = null;
        var s = st.p;
        st.p = 2;
        var u = Ct;
        Ct |= 4;
        try {
          Rl = fu = !1, my(e, t, n), n = Cc;
          var c = fd(t.containerInfo), m = n.focusedElem, T = n.selectionRange;
          if (c !== m && m && m.ownerDocument && cd(
            m.ownerDocument.documentElement,
            m
          )) {
            if (T !== null && qo(m)) {
              var C = T.start, z = T.end;
              if (z === void 0 && (z = C), "selectionStart" in m)
                m.selectionStart = C, m.selectionEnd = Math.min(
                  z,
                  m.value.length
                );
              else {
                var w = m.ownerDocument || document, M = w && w.defaultView || window;
                if (M.getSelection) {
                  var R = M.getSelection(), Q = m.textContent.length, W = Math.min(T.start, Q), ft = T.end === void 0 ? W : Math.min(T.end, Q);
                  !R.extend && W > ft && (c = ft, ft = W, W = c);
                  var D = rd(
                    m,
                    W
                  ), E = rd(
                    m,
                    ft
                  );
                  if (D && E && (R.rangeCount !== 1 || R.anchorNode !== D.node || R.anchorOffset !== D.offset || R.focusNode !== E.node || R.focusOffset !== E.offset)) {
                    var O = w.createRange();
                    O.setStart(D.node, D.offset), R.removeAllRanges(), W > ft ? (R.addRange(O), R.extend(E.node, E.offset)) : (O.setEnd(E.node, E.offset), R.addRange(O));
                  }
                }
              }
            }
            for (w = [], R = m; R = R.parentNode; )
              R.nodeType === 1 && w.push({
                element: R,
                left: R.scrollLeft,
                top: R.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < w.length; m++) {
              var V = w[m];
              V.element.scrollLeft = V.left, V.element.scrollTop = V.top;
            }
          }
          Ya = !!Dc, Cc = Dc = null;
        } finally {
          Ct = u, st.p = s, tt.T = i;
        }
      }
      t.current = e, Yt = 2;
    }
  }
  function dc() {
    if (Yt === 2) {
      Yt = 0;
      var t = nn, e = Xi, n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        n = tt.T, tt.T = null;
        var i = st.p;
        st.p = 2;
        var s = Ct;
        Ct |= 4;
        try {
          oy(t, e.alternate, e);
        } finally {
          Ct = s, st.p = i, tt.T = n;
        }
      }
      Yt = 3;
    }
  }
  function mc() {
    if (Yt === 4 || Yt === 3) {
      Yt = 0;
      var t = Ca;
      Ca = null, $0();
      var e = nn, n = Xi, i = Sn, s = xy, u = (i & 335544064) === i ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? Yt = 5 : (Yt = 0, Xi = nn = null, jy(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (oi = null), xo(i), n = n.stateNode, Re && typeof Re.onCommitFiberRoot == "function")
        try {
          Re.onCommitFiberRoot(
            Ia,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        n = tt.T, u = st.p, st.p = 2, tt.T = null;
        try {
          for (var c = e.onRecoverableError, m = 0; m < s.length; m++) {
            var T = s[m];
            c(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          tt.T = n, st.p = u;
        }
      }
      if (s = Oa, c = Ra, Ra = null, s !== null && (Oa = null, c === null && (c = []), t !== null))
        for (T = 0; T < s.length; T++)
          n = (0, s[T])(
            c
          ), n !== void 0 && t.finished.finally(n);
      (Sn & 3) !== 0 && xu(), Tn(e), u = e.pendingLanes, (i & 261930) !== 0 && (u & 42) !== 0 ? e === Su ? Vl++ : (Vl = 0, Su = e) : (Vl = 0, Su = null), wl(0);
    }
  }
  function jy(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, ml(e)));
  }
  function xu() {
    return Ca !== null && (Ca.skipTransition(), Ca = null), hc(), dc(), mc(), yc();
  }
  function yc() {
    if (Yt !== 5) return !1;
    var t = nn, e = oc;
    oc = 0;
    var n = xo(Sn), i = tt.T, s = st.p;
    try {
      st.p = 32 > n ? 32 : n, tt.T = null, n = rc, rc = null;
      var u = nn, c = Sn;
      if (Yt = 0, Xi = nn = null, Sn = 0, (Ct & 6) !== 0) throw Error(r(331));
      var m = Ct;
      if (Ct |= 4, Ty(u.current), gy(
        u,
        u.current,
        c,
        n
      ), Ct = m, wl(0, !1), Re && typeof Re.onPostCommitFiberRoot == "function")
        try {
          Re.onPostCommitFiberRoot(Ia, u);
        } catch {
        }
      return !0;
    } finally {
      st.p = s, tt.T = i, jy(t, e);
    }
  }
  function Uy(t, e, n) {
    e = Ge(n, e), e = _r(t.stateNode, e, 2), t = ti(t, e, 2), t !== null && (tl(t, 2), Tn(t));
  }
  function zt(t, e, n) {
    if (t.tag === 3)
      Uy(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Uy(
            e,
            t,
            n
          );
          break;
        } else if (e.tag === 1) {
          var i = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (oi === null || !oi.has(i))) {
            t = Ge(n, t), n = _m(2), i = ti(e, n, 2), i !== null && (Vm(
              n,
              i,
              e,
              t
            ), tl(i, 2), Tn(i));
            break;
          }
        }
        e = e.return;
      }
  }
  function pc(t, e, n) {
    var i = t.pingCache;
    if (i === null) {
      i = t.pingCache = new NS();
      var s = /* @__PURE__ */ new Set();
      i.set(e, s);
    } else
      s = i.get(e), s === void 0 && (s = /* @__PURE__ */ new Set(), i.set(e, s));
    s.has(n) || (sc = !0, s.add(n), t = HS.bind(null, t, e, n), e.then(t, t));
  }
  function HS(t, e, n) {
    var i = t.pingCache;
    i !== null && i.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, Vt === t && (St & n) === n && ((Gt === 4 || Gt === 3 && (St & 62914560) === St && 300 > Oe() - pu) && (Ct & 2) === 0 ? Na(t, 0) : yu |= n, Da === St && (Da = 0)), Tn(t);
  }
  function By(t, e) {
    e === 0 && (e = Eh()), t = Ci(t, e), t !== null && (tl(t, e), Tn(t));
  }
  function YS(t) {
    var e = t.memoizedState, n = 0;
    e !== null && (n = e.retryLane), By(t, n);
  }
  function qS(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var i = t.stateNode, s = t.memoizedState;
        s !== null && (n = s.retryLane);
        break;
      case 19:
        i = t.stateNode;
        break;
      case 22:
        i = t.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    i !== null && i.delete(e), By(t, n);
  }
  function GS(t, e) {
    return So(t, e);
  }
  var Va = null, wa = null, gc = !1, Au = !1, vc = !1, ci = 0;
  function Tn(t) {
    t !== wa && t.next === null && (wa === null ? Va = wa = t : wa = wa.next = t), Au = !0, gc || (gc = !0, QS());
  }
  function wl(t, e) {
    if (!vc && Au) {
      vc = !0;
      do
        for (var n = !1, i = Va; i !== null; ) {
          if (t !== 0) {
            var s = i.pendingLanes;
            if (s === 0) var u = 0;
            else {
              var c = i.suspendedLanes, m = i.pingedLanes;
              u = (1 << 31 - ze(42 | t) + 1) - 1, u &= s & ~(c & ~m), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, qy(i, u));
          } else
            u = St, u = ys(
              i,
              i === Vt ? u : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (u & 3) === 0 || $a(i, u) || (n = !0, qy(i, u));
          i = i.next;
        }
      while (n);
      vc = !1;
    }
  }
  function XS() {
    Ly();
  }
  function Ly() {
    Au = gc = !1;
    var t = 0;
    ci !== 0 && eT() && (t = ci);
    for (var e = Oe(), n = null, i = Va; i !== null; ) {
      var s = i.next, u = Hy(i, e);
      u === 0 ? (i.next = null, n === null ? Va = s : n.next = s, s === null && (wa = n)) : (n = i, (t !== 0 || (u & 3) !== 0) && (Au = !0)), i = s;
    }
    Yt !== 0 && Yt !== 5 || wl(t), ci !== 0 && (ci = 0);
  }
  function Hy(t, e) {
    for (var n = t.suspendedLanes, i = t.pingedLanes, s = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - ze(u), m = 1 << c, T = s[c];
      T === -1 ? ((m & n) === 0 || (m & i) !== 0) && (s[c] = u1(m, e)) : T <= e && (t.expiredLanes |= m), u &= ~m;
    }
    if (e = Vt, n = St, n = ys(
      t,
      t === e ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), i = t.callbackNode, n === 0 || t === e && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null)
      return i !== null && i !== null && To(i), t.callbackNode = null, t.callbackPriority = 0;
    if ((n & 3) === 0 || $a(t, n)) {
      if (e = n & -n, e === t.callbackPriority) return e;
      switch (i !== null && To(i), xo(n)) {
        case 2:
        case 8:
          n = Sh;
          break;
        case 32:
          n = fs;
          break;
        case 268435456:
          n = Th;
          break;
        default:
          n = fs;
      }
      return i = Yy.bind(null, t), n = So(n, i), t.callbackPriority = e, t.callbackNode = n, e;
    }
    return i !== null && i !== null && To(i), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Yy(t, e) {
    if (Yt !== 0 && Yt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var n = t.callbackNode;
    if (xu() && t.callbackNode !== n)
      return null;
    var i = St;
    return i = ys(
      t,
      t === Vt ? i : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), i === 0 ? null : (My(t, i, e), Hy(t, Oe()), t.callbackNode != null && t.callbackNode === n ? Yy.bind(null, t) : null);
  }
  function qy(t, e) {
    if (xu()) return null;
    My(t, e, !0);
  }
  function QS() {
    iT(function() {
      (Ct & 6) !== 0 ? So(
        vh,
        XS
      ) : Ly();
    });
  }
  function Sc() {
    if (ci === 0) {
      var t = Vi;
      t === 0 && (t = hs, hs <<= 1, (hs & 261888) === 0 && (hs = 256)), ci = t;
    }
    return ci;
  }
  function Gy(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ts(t);
  }
  function ZS(t, e, n, i, s) {
    if (e === "submit" && n && n.stateNode === s) {
      var u = Gy(
        (s[Ee] || null).action
      ), c = i.submitter;
      c && (e = (e = c[Ee] || null) ? Gy(e.formAction) : c.getAttribute("formAction"), e !== null && (u = e, c = null));
      var m = new As(
        "action",
        "action",
        null,
        i,
        s
      );
      t.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (i.defaultPrevented) {
                if (ci !== 0) {
                  var T = new FormData(s, c);
                  Cr(
                    n,
                    {
                      pending: !0,
                      data: T,
                      method: s.method,
                      action: u
                    },
                    null,
                    T
                  );
                }
              } else
                typeof u == "function" && (m.preventDefault(), T = new FormData(s, c), Cr(
                  n,
                  {
                    pending: !0,
                    data: T,
                    method: s.method,
                    action: u
                  },
                  u,
                  T
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var Tc = 0; Tc < Zo.length; Tc++) {
    var bc = Zo[Tc], KS = bc.toLowerCase(), JS = bc[0].toUpperCase() + bc.slice(1);
    Ie(
      KS,
      "on" + JS
    );
  }
  Ie(md, "onAnimationEnd"), Ie(yd, "onAnimationIteration"), Ie(pd, "onAnimationStart"), Ie("dblclick", "onDoubleClick"), Ie("focusin", "onFocus"), Ie("focusout", "onBlur"), Ie(nS, "onTransitionRun"), Ie(iS, "onTransitionStart"), Ie(aS, "onTransitionCancel"), Ie(gd, "onTransitionEnd"), na("onMouseEnter", ["mouseout", "mouseover"]), na("onMouseLeave", ["mouseout", "mouseover"]), na("onPointerEnter", ["pointerout", "pointerover"]), na("onPointerLeave", ["pointerout", "pointerover"]), Ai(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ai(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ai("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ai(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ai(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ai(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var jl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), PS = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(jl)
  );
  function Xy(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var i = t[n], s = i.event;
      i = i.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var c = i.length - 1; 0 <= c; c--) {
            var m = i[c], T = m.instance, C = m.currentTarget;
            if (m = m.listener, T !== u && s.isPropagationStopped())
              break t;
            u = m, s.currentTarget = C;
            try {
              u(s);
            } catch (z) {
              Cs(z);
            }
            s.currentTarget = null, u = T;
          }
        else
          for (c = 0; c < i.length; c++) {
            if (m = i[c], T = m.instance, C = m.currentTarget, m = m.listener, T !== u && s.isPropagationStopped())
              break t;
            u = m, s.currentTarget = C;
            try {
              u(s);
            } catch (z) {
              Cs(z);
            }
            s.currentTarget = null, u = T;
          }
      }
    }
  }
  function gt(t, e) {
    var n = e[Oh];
    n === void 0 && (n = e[Oh] = /* @__PURE__ */ new Set());
    var i = t + "__bubble";
    n.has(i) || (Qy(e, t, 2, !1), n.add(i));
  }
  function Ec(t, e, n) {
    var i = 0;
    e && (i |= 4), Qy(
      n,
      t,
      i,
      e
    );
  }
  var Mu = "_reactListening" + Math.random().toString(36).slice(2);
  function xc(t) {
    if (!t[Mu]) {
      t[Mu] = !0, Nh.forEach(function(n) {
        n !== "selectionchange" && (PS.has(n) || Ec(n, !1, t), Ec(n, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Mu] || (e[Mu] = !0, Ec("selectionchange", !1, e));
    }
  }
  function Qy(t, e, n, i) {
    switch (Vp(e)) {
      case 2:
        var s = YT;
        break;
      case 8:
        s = qT;
        break;
      default:
        s = Xc;
    }
    n = s.bind(
      null,
      e,
      n,
      t
    ), s = void 0, !No || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (s = !0), i ? s !== void 0 ? t.addEventListener(e, n, {
      capture: !0,
      passive: s
    }) : t.addEventListener(e, n, !0) : s !== void 0 ? t.addEventListener(e, n, {
      passive: s
    }) : t.addEventListener(e, n, !1);
  }
  function Ac(t, e, n, i, s) {
    var u = i;
    if ((e & 1) === 0 && (e & 2) === 0 && i !== null)
      t: for (; ; ) {
        if (i === null) return;
        var c = i.tag;
        if (c === 3 || c === 4) {
          var m = i.stateNode.containerInfo;
          if (m === s) break;
          if (c === 4)
            for (c = i.return; c !== null; ) {
              var T = c.tag;
              if ((T === 3 || T === 4) && c.stateNode.containerInfo === s)
                return;
              c = c.return;
            }
          for (; m !== null; ) {
            if (c = xi(m), c === null) return;
            if (T = c.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              i = u = c;
              continue t;
            }
            m = m.parentNode;
          }
        }
        i = i.return;
      }
    Qh(function() {
      var C = u, z = Ro(n), w = [];
      t: {
        var M = vd.get(t);
        if (M !== void 0) {
          var R = As, Q = t;
          switch (t) {
            case "keypress":
              if (Es(n) === 0) break t;
            case "keydown":
            case "keyup":
              R = _1;
              break;
            case "focusin":
              Q = "focus", R = jo;
              break;
            case "focusout":
              Q = "blur", R = jo;
              break;
            case "beforeblur":
            case "afterblur":
              R = jo;
              break;
            case "click":
              if (n.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              R = Jh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              R = T1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              R = B1;
              break;
            case md:
            case yd:
            case pd:
              R = x1;
              break;
            case gd:
              R = H1;
              break;
            case "scroll":
            case "scrollend":
              R = v1;
              break;
            case "wheel":
              R = q1;
              break;
            case "copy":
            case "cut":
            case "paste":
              R = M1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              R = Fh;
              break;
            case "submit":
              R = j1;
              break;
            case "toggle":
            case "beforetoggle":
              R = X1;
          }
          var W = (e & 4) !== 0, ft = !W && (t === "scroll" || t === "scrollend"), D = W ? M !== null ? M + "Capture" : null : M;
          W = [];
          for (var E = C, O; E !== null; ) {
            var V = E;
            if (O = V.stateNode, V = V.tag, V !== 5 && V !== 26 && V !== 27 || O === null || D === null || (V = il(E, D), V != null && W.push(
              Ul(E, V, O)
            )), ft) break;
            E = E.return;
          }
          0 < W.length && (M = new R(
            M,
            Q,
            null,
            n,
            z
          ), w.push({ event: M, listeners: W }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (R = t === "mouseover" || t === "pointerover", M = t === "mouseout" || t === "pointerout", R && n !== Oo && (Q = n.relatedTarget || n.fromElement) && (xi(Q) || Q[$i]))
            break t;
          (M || R) && (Q = z.window === z ? z : (R = z.ownerDocument) ? R.defaultView || R.parentWindow : window, M ? (R = n.relatedTarget || n.toElement, M = C, R = R ? xi(R) : null, R !== null && (ft = d(R), W = R.tag, R !== ft || W !== 5 && W !== 27 && W !== 6) && (R = null)) : (M = null, R = C), M !== R && (W = Jh, V = "onMouseLeave", D = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && (W = Fh, V = "onPointerLeave", D = "onPointerEnter", E = "pointer"), ft = M == null ? Q : nl(M), O = R == null ? Q : nl(R), Q = new W(
            V,
            E + "leave",
            M,
            n,
            z
          ), Q.target = ft, Q.relatedTarget = O, V = null, xi(z) === C && (W = new W(
            D,
            E + "enter",
            R,
            n,
            z
          ), W.target = O, W.relatedTarget = ft, V = W), ft = V, W = M && R ? $(
            M,
            R,
            FS
          ) : null, M !== null && Zy(
            w,
            Q,
            M,
            W,
            !1
          ), R !== null && ft !== null && Zy(
            w,
            ft,
            R,
            W,
            !0
          )));
        }
        t: {
          if (M = C ? nl(C) : window, R = M.nodeName && M.nodeName.toLowerCase(), R === "select" || R === "input" && M.type === "file")
            var P = id;
          else if (ed(M))
            if (ad)
              P = $1;
            else {
              P = W1;
              var Tt = k1;
            }
          else
            R = M.nodeName, !R || R.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? C && Co(C.elementType) && (P = id) : P = I1;
          if (P && (P = P(t, C))) {
            nd(
              w,
              P,
              n,
              z
            );
            break t;
          }
          Tt && Tt(t, M, C);
        }
        switch (Tt = C ? nl(C) : window, t) {
          case "focusin":
            (ed(Tt) || Tt.contentEditable === "true") && (oa = Tt, Go = C, fl = null);
            break;
          case "focusout":
            fl = Go = oa = null;
            break;
          case "mousedown":
            Xo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Xo = !1, hd(w, n, z);
            break;
          case "selectionchange":
            if (eS) break;
          case "keydown":
          case "keyup":
            hd(w, n, z);
        }
        var et;
        if (Bo)
          t: {
            switch (t) {
              case "compositionstart":
                var lt = "onCompositionStart";
                break t;
              case "compositionend":
                lt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                lt = "onCompositionUpdate";
                break t;
            }
            lt = void 0;
          }
        else
          ua ? $h(t, n) && (lt = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (lt = "onCompositionStart");
        lt && (kh && n.locale !== "ko" && (ua || lt !== "onCompositionStart" ? lt === "onCompositionEnd" && ua && (et = Zh()) : (Zn = z, _o = "value" in Zn ? Zn.value : Zn.textContent, ua = !0)), Tt = Du(C, lt), 0 < Tt.length && (lt = new Ph(
          lt,
          t,
          null,
          n,
          z
        ), w.push({ event: lt, listeners: Tt }), et ? lt.data = et : (et = td(n), et !== null && (lt.data = et)))), (et = Z1 ? K1(t, n) : J1(t, n)) && (lt = Du(C, "onBeforeInput"), 0 < lt.length && (Tt = new Ph(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          z
        ), w.push({
          event: Tt,
          listeners: lt
        }), Tt.data = et)), ZS(
          w,
          t,
          C,
          n,
          z
        );
      }
      Xy(w, e);
    });
  }
  function Ul(t, e, n) {
    return {
      instance: t,
      listener: e,
      currentTarget: n
    };
  }
  function Du(t, e) {
    for (var n = e + "Capture", i = []; t !== null; ) {
      var s = t, u = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || u === null || (s = il(t, n), s != null && i.unshift(
        Ul(t, s, u)
      ), s = il(t, e), s != null && i.push(
        Ul(t, s, u)
      )), t.tag === 3) return i;
      t = t.return;
    }
    return [];
  }
  function FS(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Zy(t, e, n, i, s) {
    for (var u = e._reactName, c = []; n !== null && n !== i; ) {
      var m = n, T = m.alternate, C = m.stateNode;
      if (m = m.tag, T !== null && T === i) break;
      m !== 5 && m !== 26 && m !== 27 || C === null || (T = C, s ? (C = il(n, u), C != null && c.unshift(
        Ul(n, C, T)
      )) : s || (C = il(n, u), C != null && c.push(
        Ul(n, C, T)
      ))), n = n.return;
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var kS = /\r\n?/g, WS = /\u0000|\uFFFD/g;
  function Ky(t) {
    return (typeof t == "string" ? t : "" + t).replace(kS, `
`).replace(WS, "");
  }
  function Jy(t, e) {
    return e = Ky(e), Ky(t) === e;
  }
  function Nt(t, e, n, i, s, u) {
    switch (n) {
      case "children":
        if (typeof i == "string")
          e === "body" || e === "textarea" && i === "" || aa(t, i);
        else if (typeof i == "number" || typeof i == "bigint")
          e !== "body" && aa(t, "" + i);
        else return;
        break;
      case "className":
        Ss(t, "class", i);
        break;
      case "tabIndex":
        Ss(t, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ss(t, n, i);
        break;
      case "style":
        Gh(t, i, u);
        return;
      case "data":
        if (e !== "object") {
          Ss(t, "data", i);
          break;
        }
      case "src":
      case "href":
        if (i === "" && (e !== "a" || n !== "href")) {
          t.removeAttribute(n);
          break;
        }
        if (i == null || typeof i == "function" || typeof i == "symbol" || typeof i == "boolean") {
          t.removeAttribute(n);
          break;
        }
        i = Ts(i), t.setAttribute(n, i);
        break;
      case "action":
      case "formAction":
        if (typeof i == "function") {
          t.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (n === "formAction" ? (e !== "input" && Nt(t, e, "name", s.name, s, null), Nt(
            t,
            e,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Nt(
            t,
            e,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Nt(
            t,
            e,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Nt(t, e, "encType", s.encType, s, null), Nt(t, e, "method", s.method, s, null), Nt(t, e, "target", s.target, s, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          t.removeAttribute(n);
          break;
        }
        i = Ts(i), t.setAttribute(n, i);
        break;
      case "onClick":
        i != null && (t.onclick = cn);
        return;
      case "onScroll":
        i != null && gt("scroll", t);
        return;
      case "onScrollEnd":
        i != null && gt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(r(61));
          if (n = i.__html, n != null) {
            if (s.children != null) throw Error(r(60));
            u?.__html !== n && (t.innerHTML = n);
          }
        }
        break;
      case "multiple":
        t.multiple = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "muted":
        t.muted = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (i == null || typeof i == "function" || typeof i == "boolean" || typeof i == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        n = Ts(i), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        i != null && typeof i != "function" && typeof i != "symbol" ? t.setAttribute(n, i) : t.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        i && typeof i != "function" && typeof i != "symbol" ? t.setAttribute(n, "") : t.removeAttribute(n);
        break;
      case "capture":
      case "download":
        i === !0 ? t.setAttribute(n, "") : i !== !1 && i != null && typeof i != "function" && typeof i != "symbol" ? t.setAttribute(n, i) : t.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        i != null && typeof i != "function" && typeof i != "symbol" && !isNaN(i) && 1 <= i ? t.setAttribute(n, i) : t.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i) ? t.removeAttribute(n) : t.setAttribute(n, i);
        break;
      case "popover":
        gt("beforetoggle", t), gt("toggle", t), vs(t, "popover", i);
        break;
      case "xlinkActuate":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        Cn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        Cn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        Cn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        vs(t, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = p1.get(n) || n, vs(t, n, i);
        else return;
    }
    At = !0;
  }
  function Mc(t, e, n, i, s, u) {
    switch (n) {
      case "style":
        Gh(t, i, u);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(r(61));
          if (n = i.__html, n != null) {
            if (s.children != null) throw Error(r(60));
            u?.__html !== n && (t.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof i == "string") aa(t, i);
        else if (typeof i == "number" || typeof i == "bigint")
          aa(t, "" + i);
        else return;
        break;
      case "onScroll":
        i != null && gt("scroll", t);
        return;
      case "onScrollEnd":
        i != null && gt("scrollend", t);
        return;
      case "onClick":
        i != null && (t.onclick = cn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!_h.hasOwnProperty(n))
          t: {
            if (n[0] === "o" && n[1] === "n" && (s = n.endsWith("Capture"), u = n.slice(2, s ? n.length - 7 : void 0), e = t[Ee] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(u, e, s), typeof i == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(u, i, s);
              break t;
            }
            At = !0, n in t ? t[n] = i : i === !0 ? t.setAttribute(n, "") : vs(t, n, i);
          }
        return;
    }
    At = !0;
  }
  function ce(t, e, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        gt("error", t), gt("load", t);
        var i = !1, s = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var c = n[u];
            if (c != null)
              switch (u) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, e));
                default:
                  Nt(t, e, u, c, n, null);
              }
          }
        s && Nt(t, e, "srcSet", n.srcSet, n, null), i && Nt(t, e, "src", n.src, n, null);
        return;
      case "input":
        gt("invalid", t);
        var m = u = c = s = null, T = null, C = null;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var z = n[i];
            if (z != null)
              switch (i) {
                case "name":
                  s = z;
                  break;
                case "type":
                  c = z;
                  break;
                case "checked":
                  T = z;
                  break;
                case "defaultChecked":
                  C = z;
                  break;
                case "value":
                  u = z;
                  break;
                case "defaultValue":
                  m = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null)
                    throw Error(r(137, e));
                  break;
                default:
                  Nt(t, e, i, z, n, null);
              }
          }
        Lh(
          t,
          u,
          m,
          T,
          C,
          c,
          s,
          !1
        );
        return;
      case "select":
        gt("invalid", t), i = c = u = null;
        for (s in n)
          if (n.hasOwnProperty(s) && (m = n[s], m != null))
            switch (s) {
              case "value":
                u = m;
                break;
              case "defaultValue":
                c = m;
                break;
              case "multiple":
                i = m;
              default:
                Nt(t, e, s, m, n, null);
            }
        e = u, n = c, t.multiple = !!i, e != null ? ia(t, !!i, e, !1) : n != null && ia(t, !!i, n, !0);
        return;
      case "textarea":
        gt("invalid", t), u = s = i = null;
        for (c in n)
          if (n.hasOwnProperty(c) && (m = n[c], m != null))
            switch (c) {
              case "value":
                i = m;
                break;
              case "defaultValue":
                s = m;
                break;
              case "children":
                u = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(r(91));
                break;
              default:
                Nt(t, e, c, m, n, null);
            }
        Yh(t, i, s, u);
        return;
      case "option":
        for (T in n)
          n.hasOwnProperty(T) && (i = n[T], i != null) && (T === "selected" ? t.selected = i && typeof i != "function" && typeof i != "symbol" : Nt(t, e, T, i, n, null));
        return;
      case "dialog":
        gt("beforetoggle", t), gt("toggle", t), gt("cancel", t), gt("close", t);
        break;
      case "iframe":
      case "object":
        gt("load", t);
        break;
      case "video":
      case "audio":
        for (i = 0; i < jl.length; i++)
          gt(jl[i], t);
        break;
      case "image":
        gt("error", t), gt("load", t);
        break;
      case "details":
        gt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        gt("error", t), gt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (C in n)
          if (n.hasOwnProperty(C) && (i = n[C], i != null))
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, e));
              default:
                Nt(t, e, C, i, n, null);
            }
        return;
      default:
        if (Co(e)) {
          for (z in n)
            n.hasOwnProperty(z) && (i = n[z], i !== void 0 && Mc(
              t,
              e,
              z,
              i,
              n,
              void 0
            ));
          return;
        }
    }
    for (m in n)
      n.hasOwnProperty(m) && (i = n[m], i != null && Nt(t, e, m, i, n, null));
  }
  var IS = {};
  function $S(t, e, n, i) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var s = null, u = null, c = null, m = null, T = null, C = null, z = null;
        for (R in n) {
          var w = n[R];
          if (n.hasOwnProperty(R) && w != null)
            switch (R) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = w;
              default:
                i.hasOwnProperty(R) || Nt(t, e, R, null, i, w);
            }
        }
        for (var M in i) {
          var R = i[M];
          if (w = n[M], i.hasOwnProperty(M) && (R != null || w != null))
            switch (M) {
              case "type":
                R !== w && (At = !0), u = R;
                break;
              case "name":
                R !== w && (At = !0), s = R;
                break;
              case "checked":
                R !== w && (At = !0), C = R;
                break;
              case "defaultChecked":
                R !== w && (At = !0), z = R;
                break;
              case "value":
                R !== w && (At = !0), c = R;
                break;
              case "defaultValue":
                R !== w && (At = !0), m = R;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(r(137, e));
                break;
              default:
                R !== w && Nt(
                  t,
                  e,
                  M,
                  R,
                  i,
                  w
                );
            }
        }
        Mo(
          t,
          c,
          m,
          T,
          C,
          z,
          u,
          s
        );
        return;
      case "select":
        R = c = m = M = null;
        for (u in n)
          if (T = n[u], n.hasOwnProperty(u) && T != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                R = T;
              default:
                i.hasOwnProperty(u) || Nt(
                  t,
                  e,
                  u,
                  null,
                  i,
                  T
                );
            }
        for (s in i)
          if (u = i[s], T = n[s], i.hasOwnProperty(s) && (u != null || T != null))
            switch (s) {
              case "value":
                u !== T && (At = !0), M = u;
                break;
              case "defaultValue":
                u !== T && (At = !0), m = u;
                break;
              case "multiple":
                u !== T && (At = !0), c = u;
              default:
                u !== T && Nt(
                  t,
                  e,
                  s,
                  u,
                  i,
                  T
                );
            }
        e = m, n = c, i = R, M != null ? ia(t, !!n, M, !1) : !!i != !!n && (e != null ? ia(t, !!n, e, !0) : ia(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        R = M = null;
        for (m in n)
          if (s = n[m], n.hasOwnProperty(m) && s != null && !i.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Nt(t, e, m, null, i, s);
            }
        for (c in i)
          if (s = i[c], u = n[c], i.hasOwnProperty(c) && (s != null || u != null))
            switch (c) {
              case "value":
                s !== u && (At = !0), M = s;
                break;
              case "defaultValue":
                s !== u && (At = !0), R = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(r(91));
                break;
              default:
                s !== u && Nt(t, e, c, s, i, u);
            }
        Hh(t, M, R);
        return;
      case "option":
        for (var Q in n)
          M = n[Q], n.hasOwnProperty(Q) && M != null && !i.hasOwnProperty(Q) && (Q === "selected" ? t.selected = !1 : Nt(
            t,
            e,
            Q,
            null,
            i,
            M
          ));
        for (T in i)
          M = i[T], R = n[T], i.hasOwnProperty(T) && M !== R && (M != null || R != null) && (T === "selected" ? (M !== R && (At = !0), t.selected = M && typeof M != "function" && typeof M != "symbol") : Nt(
            t,
            e,
            T,
            M,
            i,
            R
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var W in n)
          M = n[W], n.hasOwnProperty(W) && M != null && !i.hasOwnProperty(W) && Nt(t, e, W, null, i, M);
        for (C in i)
          if (M = i[C], R = n[C], i.hasOwnProperty(C) && M !== R && (M != null || R != null))
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(r(137, e));
                break;
              default:
                Nt(
                  t,
                  e,
                  C,
                  M,
                  i,
                  R
                );
            }
        return;
      default:
        if (Co(e)) {
          for (var ft in n)
            M = n[ft], n.hasOwnProperty(ft) && M !== void 0 && !i.hasOwnProperty(ft) && Mc(
              t,
              e,
              ft,
              void 0,
              i,
              M
            );
          for (z in i)
            M = i[z], R = n[z], !i.hasOwnProperty(z) || M === R || M === void 0 && R === void 0 || Mc(
              t,
              e,
              z,
              M,
              i,
              R
            );
          return;
        }
    }
    for (var D in n)
      M = n[D], n.hasOwnProperty(D) && M != null && !i.hasOwnProperty(D) && Nt(t, e, D, null, i, M);
    for (w in i)
      M = i[w], R = n[w], !i.hasOwnProperty(w) || M === R || M == null && R == null || Nt(t, e, w, M, i, R);
  }
  function Py(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function tT() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), i = 0; i < n.length; i++) {
        var s = n[i], u = s.transferSize, c = s.initiatorType, m = s.duration;
        if (u && m && Py(c)) {
          for (c = 0, m = s.responseEnd, i += 1; i < n.length; i++) {
            var T = n[i], C = T.startTime;
            if (C > m) break;
            var z = T.transferSize, w = T.initiatorType;
            z && Py(w) && (T = T.responseEnd, c += z * (T < m ? 1 : (m - C) / (T - C)));
          }
          if (--i, e += 8 * (u + c) / (s.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Dc = null, Cc = null;
  function Bl(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Fy(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ky(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Wy(t, e, n, i) {
    return n = Bl(
      n
    ).createElement(t), n[le] = i, n[Ee] = e, ce(n, t, e), te(n), n;
  }
  function Oc(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Rc = null;
  function eT() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Rc ? !1 : (Rc = t, !0) : (Rc = null, !1);
  }
  var zc = typeof setTimeout == "function" ? setTimeout : void 0, nT = typeof clearTimeout == "function" ? clearTimeout : void 0, Iy = typeof Promise == "function" ? Promise : void 0, $y = typeof requestAnimationFrame == "function" ? requestAnimationFrame : zc, iT = typeof queueMicrotask == "function" ? queueMicrotask : typeof Iy < "u" ? function(t) {
    return Iy.resolve(null).then(t).catch(aT);
  } : zc;
  function aT(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function fi(t) {
    return t === "head";
  }
  function tp(t, e) {
    var n = e, i = 0;
    do {
      var s = n.nextSibling;
      if (t.removeChild(n), s && s.nodeType === 8)
        if (n = s.data, n === "/$" || n === "/&") {
          if (i === 0) {
            t.removeChild(s), qa(e);
            return;
          }
          i--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          i++;
        else if (n === "html")
          Lc(
            t.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = t.ownerDocument.head, Lc(n);
          for (var u = n.firstChild; u; ) {
            var c = u.nextSibling, m = u.nodeName;
            u[el] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = c;
          }
        } else
          n === "body" && Lc(t.ownerDocument.body);
      n = s;
    } while (n);
    qa(e);
  }
  function ep(t, e) {
    var n = t;
    t = 0;
    do {
      var i = n.nextSibling;
      if (n.nodeType === 1 ? e ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (e ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), i && i.nodeType === 8)
        if (n = i.data, n === "/$") {
          if (t === 0) break;
          t--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || t++;
      n = i;
    } while (n);
  }
  function np(t, e, n) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, n != null && (t.style.viewTransitionClass = n), n = getComputedStyle(t), n.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var i = 1;
      else
        for (var s = i = 0; s < e.length; s++) {
          var u = e[s];
          0 < u.width && 0 < u.height && i++;
        }
      i === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + n.paddingTop, t.marginBottom = "-" + n.paddingBottom);
    }
  }
  function ip(t, e) {
    t = t.style, e = e.style;
    var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function lT(t, e, n) {
    return n = n.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
    };
  }
  function Nc(t) {
    var e = t.getBoundingClientRect(), n = getComputedStyle(t);
    return lT(e, n, t);
  }
  function sT(t) {
    return t.documentElement.clientHeight;
  }
  function uT(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function oT(t, e, n, i, s, u, c, m, T) {
    var C = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var z = C.startViewTransition({
        update: function() {
          var M = C.defaultView, R = M.navigation && M.navigation.transition, Q = C.fonts.status;
          i();
          var W = [];
          if (Q === "loaded" && (sT(C), C.fonts.status === "loading" && W.push(C.fonts.ready)), Q = W.length, t !== null)
            for (var ft = t.suspenseyImages, D = 0, E = 0; E < ft.length; E++) {
              var O = ft[E];
              if (!O.complete) {
                var V = O.getBoundingClientRect();
                if (0 < V.bottom && 0 < V.right && V.top < M.innerHeight && V.left < M.innerWidth) {
                  if (D += Ap(O), D > Ru) {
                    W.length = Q;
                    break;
                  }
                  O = new Promise(
                    uT.bind(O)
                  ), W.push(O);
                }
              }
            }
          if (0 < W.length)
            return M = Promise.race([
              Promise.all(W),
              new Promise(function(P) {
                return setTimeout(P, 500);
              })
            ]).then(s, s), (R ? Promise.allSettled([R.finished, M]) : M).then(u, u);
          if (s(), R)
            return R.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      C.__reactViewTransition = z;
      var w = [];
      return z.ready.then(
        function() {
          for (var M = C.documentElement.getAnimations({
            subtree: !0
          }), R = 0; R < M.length; R++) {
            var Q = M[R], W = Q.effect, ft = W.pseudoElement;
            if (ft != null && ft.startsWith("::view-transition")) {
              w.push(Q), Q = W.getKeyframes();
              for (var D = ft = void 0, E = !0, O = 0; O < Q.length; O++) {
                var V = Q[O], P = V.width;
                if (ft === void 0) ft = P;
                else if (ft !== P) {
                  E = !1;
                  break;
                }
                if (P = V.height, D === void 0) D = P;
                else if (D !== P) {
                  E = !1;
                  break;
                }
                delete V.width, delete V.height, V.transform === "none" && delete V.transform;
              }
              E && ft !== void 0 && D !== void 0 && (W.setKeyframes(Q), E = getComputedStyle(
                W.target,
                W.pseudoElement
              ), E.width !== ft || E.height !== D) && (E = Q[0], E.width = ft, E.height = D, E = Q[Q.length - 1], E.width = ft, E.height = D, W.setKeyframes(Q));
            }
          }
          c();
        },
        function(M) {
          C.__reactViewTransition === z && (C.__reactViewTransition = null);
          try {
            typeof M == "object" && M !== null && M.name === "InvalidStateError" && (M.message === "View transition was skipped because document visibility state is hidden." || M.message === "Skipping view transition because document visibility state has become hidden." || M.message === "Skipping view transition because viewport size changed." || M.message === "Transition was aborted because of invalid state") && (M = null), M !== null && T(M);
          } finally {
            i(), s(), c();
          }
        }
      ), z.finished.finally(function() {
        for (var M = 0; M < w.length; M++)
          w[M].cancel();
        C.__reactViewTransition === z && (C.__reactViewTransition = null), m();
      }), z;
    } catch {
      return i(), s(), c(), null;
    }
  }
  function Qi(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Qi.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : Z({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Qi.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, n = t.getAnimations({ subtree: !0 }), i = [], s = 0; s < n.length; s++) {
      var u = n[s].effect;
      u !== null && u.target === t && u.pseudoElement === e && i.push(n[s]);
    }
    return i;
  }, Qi.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function ap(t) {
    return {
      name: t,
      group: new Qi("group", t),
      imagePair: new Qi("image-pair", t),
      old: new Qi("old", t),
      new: new Qi("new", t)
    };
  }
  function Le(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Le.prototype.addEventListener = function(t, e, n) {
    var i = null, s = null;
    if (!(n != null && typeof n != "boolean" && (i = n.signal || null, i !== null && i.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (sp(u, t, e, n) === -1) {
        var c = this, m = e;
        n != null && typeof n != "boolean" && n.once === !0 && (m = function(T) {
          c.removeEventListener(
            t,
            e,
            n
          ), typeof e == "function" ? e.call(this, T) : e.handleEvent(T);
        }), i !== null && (s = c.removeEventListener.bind(
          c,
          t,
          e,
          n
        ), i.addEventListener("abort", s, { once: !0 }), s = i.removeEventListener.bind(i, "abort", s)), i = ja(n), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: n,
          attachedListener: m,
          cleanup: s
        }), p(
          this._fragmentFiber.child,
          !1,
          rT,
          t,
          m,
          i
        );
      }
      this._eventListeners = u;
    }
  };
  function rT(t, e, n, i) {
    return j(t).addEventListener(
      e,
      n,
      i
    ), !1;
  }
  Le.prototype.removeEventListener = function(t, e, n) {
    var i = this._eventListeners;
    if (i !== null && (e = sp(
      i,
      t,
      e,
      n
    ), e !== -1)) {
      var s = i[e];
      n = s.attachedListener;
      var u = s.cleanup;
      s = ja(s.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        cT,
        t,
        n,
        s
      ), i.splice(e, 1), u !== null && u();
    }
  };
  function cT(t, e, n, i) {
    return j(t).removeEventListener(
      e,
      n,
      i
    ), !1;
  }
  function ja(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function lp(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function sp(t, e, n, i) {
    if (t.length === 0) return -1;
    i = lp(i);
    for (var s = 0; s < t.length; s++) {
      var u = t[s];
      if (u.type === e && u.listener === n && lp(u.optionsOrUseCapture) === i)
        return s;
    }
    return -1;
  }
  Le.prototype.dispatchEvent = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = j(e);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !t.bubbles) {
      var i = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (n)
        for (var s = 0; s < n.length; s++) {
          var u = n[s];
          i.addEventListener(
            u.type,
            u.attachedListener,
            ja(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(i), t = i.dispatchEvent(t), n)
        for (s = 0; s < n.length; s++)
          u = n[s], i.removeEventListener(
            u.type,
            u.attachedListener,
            ja(u.optionsOrUseCapture)
          );
      return e.removeChild(i), t;
    }
    return e.dispatchEvent(t);
  }, Le.prototype.focus = function(t) {
    p(
      this._fragmentFiber.child,
      !0,
      up,
      t,
      void 0,
      void 0
    );
  };
  function up(t, e) {
    return t.tag === 6 ? !1 : (t = j(t), ET(t, e));
  }
  Le.prototype.focusLast = function(t) {
    var e = [];
    p(
      this._fragmentFiber.child,
      !0,
      _c,
      e,
      void 0,
      void 0
    );
    for (var n = e.length - 1; 0 <= n && !up(e[n], t); n--) ;
  };
  function _c(t, e) {
    return e.push(t), !1;
  }
  Le.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = j(t), t = Bl(t).activeElement, t !== null && p(
      this._fragmentFiber.child,
      !1,
      fT,
      t,
      void 0,
      void 0
    ));
  };
  function fT(t, e) {
    return t.tag === 6 ? !1 : (t = j(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Le.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), p(
      this._fragmentFiber.child,
      !1,
      hT,
      t,
      void 0,
      void 0
    );
  };
  function hT(t, e) {
    return t.tag === 6 || (t = j(t), e.observe(t)), !1;
  }
  Le.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), p(
        this._fragmentFiber.child,
        !1,
        dT,
        t,
        void 0,
        void 0
      );
      for (var n = e = 0; n < an.length; n++) {
        var i = an[n];
        i.fragmentInstance === this && i.observer === t ? t.unobserve(i.instance) : an[e++] = i;
      }
      an.length = e;
    }
  };
  function dT(t, e) {
    return t.tag === 6 || (t = j(t), e.unobserve(t)), !1;
  }
  var an = [], Vc = !1;
  function mT(t, e, n) {
    an.push({
      fragmentInstance: t,
      observer: e,
      instance: n
    }), Vc || (Vc = !0, xT(function() {
      Vc = !1;
      var i = an;
      an = [];
      for (var s = 0; s < i.length; s++) {
        var u = i[s];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Le.prototype.getClientRects = function() {
    var t = [];
    return p(
      this._fragmentFiber.child,
      !1,
      yT,
      t,
      void 0,
      void 0
    ), t;
  };
  function yT(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
    } else
      t = j(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Le.prototype.getRootNode = function(t) {
    var e = b(
      this._fragmentFiber
    );
    return e === null ? this : j(e).getRootNode(t);
  }, Le.prototype.compareDocumentPosition = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    p(
      this._fragmentFiber.child,
      !1,
      _c,
      n,
      void 0,
      void 0
    );
    var i = j(e);
    if (n.length === 0) {
      if (n = i, _(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (n = e);
      }
      e = this._fragmentFiber;
      var s = i = n.compareDocumentPosition(t);
      return n === t ? s = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = N(e)[1], n === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (t = j(n).compareDocumentPosition(
        t
      ), s = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = j(n[0]), s = j(n[n.length - 1]);
    var u = _(this._fragmentFiber) ? e.parentElement : i;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = e.compareDocumentPosition(t), m = s.compareDocumentPosition(t), T = c & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = i && u && c & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, e = i && e === t || u && s === t || T || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && e === t || !u && s === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || pT(
      e,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function pT(t, e, n, i, s) {
    var u = xi(s);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              n = !0;
              break t;
            }
            u = u.return;
          }
          n = !1;
        }
      return n;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = s.ownerDocument, s === u || s === u.documentElement || s === u.body;
      t: {
        for (u = e, e = b(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === n) && (e = $(
      n,
      u,
      B
    ), e === null ? e = !1 : (p(
      e,
      !0,
      X,
      u,
      n
    ), u = H, H = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === i) && (e = $(
      i,
      u,
      B
    ), e === null ? e = !1 : (p(
      e,
      !0,
      J,
      u,
      i
    ), u = H, G = H = null, e = u !== null)), e) : !1;
  }
  function op(t, e) {
    var n = t.ownerDocument.createRange();
    n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Le.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      _c,
      e,
      void 0,
      void 0
    );
    var n = t !== !1;
    if (e.length === 0) {
      var i = N(
        this._fragmentFiber
      );
      if (i = n ? i[1] || i[0] || b(this._fragmentFiber) : i[0] || i[1], i === null) return;
      if (i.tag === 6) {
        t = j(i), op(t, n);
        return;
      }
      if (i = j(i), i.nodeType !== 9) {
        if (i.nodeType === 11) {
          n = "host" in i ? i.host : null, n !== null && n.scrollIntoView(t);
          return;
        }
        i.scrollIntoView(t);
      }
    }
    for (i = n ? e.length - 1 : 0; i !== (n ? -1 : e.length); ) {
      var s = e[i];
      s.tag === 6 ? (s = j(s), op(s, n)) : j(s).scrollIntoView(t), i += n ? -1 : 1;
    }
  };
  function gT(t, e) {
    return t = j(t), rp(t, e), !1;
  }
  function rp(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function cp(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var s = n[i];
        t.addEventListener(
          s.type,
          s.attachedListener,
          ja(s.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(u) {
      for (var c = 0, m = 0; m < an.length; m++) {
        var T = an[m];
        (T.fragmentInstance !== e || T.observer !== u || T.instance !== t) && (an[c++] = T);
      }
      an.length = c, u.observe(t);
    }), rp(t, e));
  }
  function vT(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var s = n[i];
        t.removeEventListener(
          s.type,
          s.attachedListener,
          ja(s.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? mT(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function wc(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (e = e.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          wc(n), gs(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(n);
    }
  }
  function ST(t, e, n, i) {
    for (; t.nodeType === 1; ) {
      var s = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!i && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (i) {
        if (!t[el])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== s.rel || t.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || t.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || t.getAttribute("title") !== (s.title == null ? null : s.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (s.src == null ? null : s.src) || t.getAttribute("type") !== (s.type == null ? null : s.type) || t.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Je(t.nextSibling), t === null) break;
    }
    return null;
  }
  function TT(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Je(t.nextSibling), t === null)) return null;
    return t;
  }
  function fp(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Je(t.nextSibling), t === null)) return null;
    return t;
  }
  function jc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Uc(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function bT(t, e) {
    var n = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || n.readyState !== "loading")
      e();
    else {
      var i = function() {
        e(), n.removeEventListener("DOMContentLoaded", i);
      };
      n.addEventListener("DOMContentLoaded", i), t._reactRetry = i;
    }
  }
  function Je(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Bc = null;
  function hp(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0)
            return Je(t.nextSibling);
          e--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function dp(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (e === 0) return t;
          e--;
        } else n !== "/$" && n !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function ET(t, e) {
    function n() {
      i = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var i = !1;
    try {
      t.ownerDocument.addEventListener("focus", n, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", n, !0);
    }
    return i;
  }
  function xT(t) {
    $y(function() {
      $y(function(e) {
        return t(e);
      });
    });
  }
  function mp(t, e, n) {
    switch (e = Bl(n), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(r(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(r(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(r(454));
        return t;
      default:
        throw Error(r(451));
    }
  }
  function yp(t, e, n) {
    for (var i in n) {
      var s = n[i];
      n.hasOwnProperty(i) && s != null && Nt(t, e, i, null, IS, s);
    }
    n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === cn && (t.onclick = null), gs(t);
  }
  function Lc(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    gs(t);
  }
  var Pe = /* @__PURE__ */ new Map(), pp = /* @__PURE__ */ new Set();
  function Ll(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Yn = st.d;
  st.d = {
    f: AT,
    r: MT,
    D: DT,
    C: CT,
    L: OT,
    m: RT,
    X: NT,
    S: zT,
    M: _T
  };
  function AT() {
    var t = Yn.f(), e = Tu();
    return t || e;
  }
  function MT(t) {
    var e = ta(t);
    e !== null && e.tag === 5 && e.type === "form" ? vm(e) : Yn.r(t);
  }
  var Ua = typeof document > "u" ? null : document;
  function gp(t, e, n) {
    var i = Ua;
    if (i && typeof e == "string" && e) {
      var s = Ye(e);
      s = 'link[rel="' + t + '"][href="' + s + '"]', typeof n == "string" && (s += '[crossorigin="' + n + '"]'), pp.has(s) || (pp.add(s), t = { rel: t, crossOrigin: n, href: e }, i.querySelector(s) === null && (e = i.createElement("link"), ce(e, "link", t), te(e), i.head.appendChild(e)));
    }
  }
  function DT(t) {
    Yn.D(t), gp("dns-prefetch", t, null);
  }
  function CT(t, e) {
    Yn.C(t, e), gp("preconnect", t, e);
  }
  function OT(t, e, n) {
    Yn.L(t, e, n);
    var i = Ua;
    if (i && t && e) {
      var s = 'link[rel="preload"][as="' + Ye(e) + '"]';
      e === "image" && n && n.imageSrcSet ? (s += '[imagesrcset="' + Ye(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (s += '[imagesizes="' + Ye(
        n.imageSizes
      ) + '"]')) : s += '[href="' + Ye(t) + '"]';
      var u = s;
      switch (e) {
        case "style":
          u = Ba(t);
          break;
        case "script":
          u = La(t);
      }
      if (!(Pe.has(u) || (t = Z(
        {
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        },
        n
      ), Pe.set(u, t), i.querySelector(s) !== null || e === "style" && i.querySelector(Hl(u)) || e === "script" && i.querySelector(Yl(u))))) {
        var c = i.createElement("link");
        ce(c, "link", t), e === "style" && (c[ps] = !0, c.onload = c.onerror = function() {
          zh(c);
        }), te(c), i.head.appendChild(c);
      }
    }
  }
  function RT(t, e) {
    Yn.m(t, e);
    var n = Ua;
    if (n && t) {
      var i = e && typeof e.as == "string" ? e.as : "script", s = 'link[rel="modulepreload"][as="' + Ye(i) + '"][href="' + Ye(t) + '"]', u = s;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = La(t);
      }
      if (!Pe.has(u) && (t = Z({ rel: "modulepreload", href: t }, e), Pe.set(u, t), n.querySelector(s) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Yl(u)))
              return;
        }
        i = n.createElement("link"), ce(i, "link", t), te(i), n.head.appendChild(i);
      }
    }
  }
  function zT(t, e, n) {
    Yn.S(t, e, n);
    var i = Ua;
    if (i && t) {
      var s = ea(i).hoistableStyles, u = Ba(t);
      e = e || "default";
      var c = s.get(u);
      if (!c) {
        var m = { loading: 0, preload: null };
        if (c = i.querySelector(
          Hl(u)
        ))
          m.loading = 5;
        else {
          t = Z(
            { rel: "stylesheet", href: t, "data-precedence": e },
            n
          ), (n = Pe.get(u)) && Hc(t, n);
          var T = c = i.createElement("link");
          te(T), ce(T, "link", t), T._p = new Promise(function(C, z) {
            T.onload = C, T.onerror = z;
          }), T.addEventListener("load", function() {
            m.loading |= 1;
          }), T.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, Cu(c, e, i);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: m
        }, s.set(u, c);
      }
    }
  }
  function NT(t, e) {
    Yn.X(t, e);
    var n = Ua;
    if (n && t) {
      var i = ea(n).hoistableScripts, s = La(t), u = i.get(s);
      u || (u = n.querySelector(Yl(s)), u || (t = Z({ src: t, async: !0 }, e), (e = Pe.get(s)) && Yc(t, e), u = n.createElement("script"), te(u), ce(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, i.set(s, u));
    }
  }
  function _T(t, e) {
    Yn.M(t, e);
    var n = Ua;
    if (n && t) {
      var i = ea(n).hoistableScripts, s = La(t), u = i.get(s);
      u || (u = n.querySelector(Yl(s)), u || (t = Z({ src: t, async: !0, type: "module" }, e), (e = Pe.get(s)) && Yc(t, e), u = n.createElement("script"), te(u), ce(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, i.set(s, u));
    }
  }
  function vp(t, e, n, i) {
    var s = (s = Gn.current) ? Ll(s) : null;
    if (!s) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Ba(n.href), e = ea(
          s
        ).hoistableStyles, i = e.get(n), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          t = Ba(n.href);
          var u = ea(
            s
          ).hoistableStyles, c = u.get(t);
          if (c || (s = s.ownerDocument || s, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, c), (u = s.querySelector(
            Hl(t)
          )) ? u._p || (c.instance = u, c.state.loading = 5) : (u = Pe.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Pe.set(t, u)), VT(
            s,
            t,
            u,
            c.state
          ))), e && i === null)
            throw Error(r(528, ""));
          return c;
        }
        if (e && i !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = La(n), e = ea(
          s
        ).hoistableScripts, i = e.get(n), i || (i = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, t));
    }
  }
  function Ba(t) {
    return 'href="' + Ye(t) + '"';
  }
  function Hl(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Sp(t) {
    return Z({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function VT(t, e, n, i) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[ps] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[ps] = !0, e.onload = e.onerror = zh.bind(null, e), ce(e, "link", n), te(e), t.head.appendChild(e);
    i.preload = e, e.addEventListener("load", function() {
      return i.loading |= 1;
    }), e.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function La(t) {
    return '[src="' + Ye(t) + '"]';
  }
  function Yl(t) {
    return "script[async]" + t;
  }
  function Tp(t, e, n) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var i = t.querySelector(
            'style[data-href~="' + Ye(n.href) + '"]'
          );
          if (i)
            return e.instance = i, te(i), i;
          var s = Z({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return i = (t.ownerDocument || t).createElement(
            "style"
          ), te(i), ce(i, "style", s), Cu(i, n.precedence, t), e.instance = i;
        case "stylesheet":
          s = Ba(n.href);
          var u = t.querySelector(
            Hl(s)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, te(u), u;
          i = Sp(n), (s = Pe.get(s)) && Hc(i, s), u = (t.ownerDocument || t).createElement("link"), te(u);
          var c = u;
          return c._p = new Promise(function(m, T) {
            c.onload = m, c.onerror = T;
          }), ce(u, "link", i), e.state.loading |= 4, Cu(u, n.precedence, t), e.instance = u;
        case "script":
          return u = La(n.src), (s = t.querySelector(
            Yl(u)
          )) ? (e.instance = s, te(s), s) : (i = n, (s = Pe.get(u)) && (i = Z({}, n), Yc(i, s)), t = t.ownerDocument || t, s = t.createElement("script"), te(s), ce(s, "link", i), t.head.appendChild(s), e.instance = s);
        case "void":
          return null;
        default:
          throw Error(r(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (i = e.instance, e.state.loading |= 4, Cu(i, n.precedence, t));
    return e.instance;
  }
  function Cu(t, e, n) {
    for (var i = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = i.length ? i[i.length - 1] : null, u = s, c = 0; c < i.length; c++) {
      var m = i[c];
      if (m.dataset.precedence === e) u = m;
      else if (u !== s) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild));
  }
  function Hc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Yc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Ou = null;
  function bp(t, e, n) {
    if (Ou === null) {
      var i = /* @__PURE__ */ new Map(), s = Ou = /* @__PURE__ */ new Map();
      s.set(n, i);
    } else
      s = Ou, i = s.get(n), i || (i = /* @__PURE__ */ new Map(), s.set(n, i));
    if (i.has(t)) return i;
    for (i.set(t, null), n = n.getElementsByTagName(t), s = 0; s < n.length; s++) {
      var u = n[s];
      if (!(u[el] || u[le] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(e) || "";
        c = t + c;
        var m = i.get(c);
        m ? m.push(u) : i.set(c, [u]);
      }
    }
    return i;
  }
  function qc(t, e, n) {
    t = t.ownerDocument || t, t.head.insertBefore(
      n,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function wT(t, e, n) {
    if (n === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function Ep(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function xp(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Ap(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Mp(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Ap(e), t.suspenseyImages.push(e)), t = BT.bind(t), e.decode().then(t, t));
  }
  function jT(t, e, n, i) {
    if (n.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var s = Ba(i.href), u = e.querySelector(
          Hl(s)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ql.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = u, te(u);
          return;
        }
        u = e.ownerDocument || e, i = Sp(i), (s = Pe.get(s)) && Hc(i, s), u = u.createElement("link"), te(u);
        var c = u;
        c._p = new Promise(function(m, T) {
          c.onload = m, c.onerror = T;
        }), ce(u, "link", i), n.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = ql.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
    }
  }
  var Ru = 0;
  function UT(t, e) {
    return t.stylesheets && t.count === 0 && Nu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(n) {
      var i = setTimeout(function() {
        if (t.stylesheets && Nu(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Ru === 0 && (Ru = 62500 * tT());
      var s = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Nu(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Ru ? 50 : 800) + e
      );
      return t.unsuspend = n, function() {
        t.unsuspend = null, clearTimeout(i), clearTimeout(s);
      };
    } : null;
  }
  function Dp(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Nu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function ql() {
    this.count--, Dp(this);
  }
  function BT() {
    this.imgCount--, Dp(this);
  }
  var zu = null;
  function Nu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, zu = /* @__PURE__ */ new Map(), e.forEach(LT, t), zu = null, ql.call(t));
  }
  function LT(t, e) {
    if (!(e.state.loading & 4)) {
      var n = zu.get(t);
      if (n) var i = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), zu.set(t, n);
        for (var s = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < s.length; u++) {
          var c = s[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (n.set(c.dataset.precedence, c), i = c);
        }
        i && n.set(null, i);
      }
      s = e.instance, c = s.getAttribute("data-precedence"), u = n.get(c) || i, u === i && n.set(null, s), n.set(c, s), this.count++, i = ql.bind(this), s.addEventListener("load", i), s.addEventListener("error", i), u ? u.parentNode.insertBefore(s, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(s, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Ha = {
    $$typeof: rt,
    Provider: null,
    Consumer: null,
    _currentValue: Mn,
    _currentValue2: Mn,
    _threadCount: 0
  };
  function HT(t, e, n, i, s, u, c, m, T) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = bo(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = bo(0), this.hiddenUpdates = bo(null), this.identifierPrefix = i, this.onUncaughtError = s, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Cp(t, e, n, i, s, u, c, m, T, C, z, w) {
    return t = new HT(
      t,
      e,
      n,
      c,
      T,
      C,
      z,
      w,
      m
    ), e = 1, u === !0 && (e |= 24), u = xe(3, null, null, e), t.current = u, u.stateNode = t, e = nr(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: i,
      isDehydrated: n,
      cache: e
    }, sr(u), t;
  }
  function Op(t) {
    return t ? (t = fa, t) : fa;
  }
  function Rp(t, e, n, i, s, u) {
    s = Op(s), i.context === null ? i.context = s : i.pendingContext = s, i = $n(e), i.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (i.callback = u), n = ti(t, i, e), n !== null && (Ce(n, t, e), vl(n, t, e));
  }
  function zp(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function Gc(t, e) {
    zp(t, e), (t = t.alternate) && zp(t, e);
  }
  function Np(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ci(t, 67108864);
      e !== null && Ce(e, t, 67108864), Gc(t, 67108864);
    }
  }
  function _p(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Be();
      e = Eo(e);
      var n = Ci(t, e);
      n !== null && Ce(n, t, e), Gc(t, e);
    }
  }
  var Ya = !0;
  function YT(t, e, n, i) {
    var s = tt.T;
    tt.T = null;
    var u = st.p;
    try {
      st.p = 2, Xc(t, e, n, i);
    } finally {
      st.p = u, tt.T = s;
    }
  }
  function qT(t, e, n, i) {
    var s = tt.T;
    tt.T = null;
    var u = st.p;
    try {
      st.p = 8, Xc(t, e, n, i);
    } finally {
      st.p = u, tt.T = s;
    }
  }
  function Xc(t, e, n, i) {
    if (Ya) {
      var s = Qc(i);
      if (s === null)
        Ac(
          t,
          e,
          i,
          _u,
          n
        ), wp(t, i);
      else if (XT(
        s,
        t,
        e,
        n,
        i
      ))
        i.stopPropagation();
      else if (wp(t, i), e & 4 && -1 < GT.indexOf(t)) {
        for (; s !== null; ) {
          var u = ta(s);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = Ei(u.pendingLanes);
                  if (c !== 0) {
                    var m = u;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; c; ) {
                      var T = 1 << 31 - ze(c);
                      m.entanglements[1] |= T, c &= ~T;
                    }
                    Tn(u), (Ct & 6) === 0 && (gu = Oe() + 500, wl(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = Ci(u, 2), m !== null && Ce(m, u, 2), Tu(), Gc(u, 2);
            }
          if (u = Qc(i), u === null && Ac(
            t,
            e,
            i,
            _u,
            n
          ), u === s) break;
          s = u;
        }
        s !== null && i.stopPropagation();
      } else
        Ac(
          t,
          e,
          i,
          null,
          n
        );
    }
  }
  function Qc(t) {
    return t = Ro(t), Zc(t);
  }
  var _u = null;
  function Zc(t) {
    if (_u = null, t = xi(t), t !== null) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var n = e.tag;
        if (n === 13) {
          if (t = h(e), t !== null) return t;
          t = null;
        } else if (n === 31) {
          if (t = y(e), t !== null) return t;
          t = null;
        } else if (n === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return _u = t, null;
  }
  function Vp(t) {
    switch (t) {
      case "beforetoggle":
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
      case "seeked":
      case "submit":
      case "toggle":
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
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (t1()) {
          case vh:
            return 2;
          case Sh:
            return 8;
          case fs:
          case e1:
            return 32;
          case Th:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Kc = !1, hi = null, di = null, mi = null, Gl = /* @__PURE__ */ new Map(), Xl = /* @__PURE__ */ new Map(), yi = [], GT = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function wp(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        hi = null;
        break;
      case "dragenter":
      case "dragleave":
        di = null;
        break;
      case "mouseover":
      case "mouseout":
        mi = null;
        break;
      case "pointerover":
      case "pointerout":
        Gl.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Xl.delete(e.pointerId);
    }
  }
  function Ql(t, e, n, i, s, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: n,
      eventSystemFlags: i,
      nativeEvent: u,
      targetContainers: [s]
    }, e !== null && (e = ta(e), e !== null && Np(e)), t) : (t.eventSystemFlags |= i, e = t.targetContainers, s !== null && e.indexOf(s) === -1 && e.push(s), t);
  }
  function XT(t, e, n, i, s) {
    switch (e) {
      case "focusin":
        return hi = Ql(
          hi,
          t,
          e,
          n,
          i,
          s
        ), !0;
      case "dragenter":
        return di = Ql(
          di,
          t,
          e,
          n,
          i,
          s
        ), !0;
      case "mouseover":
        return mi = Ql(
          mi,
          t,
          e,
          n,
          i,
          s
        ), !0;
      case "pointerover":
        var u = s.pointerId;
        return Gl.set(
          u,
          Ql(
            Gl.get(u) || null,
            t,
            e,
            n,
            i,
            s
          )
        ), !0;
      case "gotpointercapture":
        return u = s.pointerId, Xl.set(
          u,
          Ql(
            Xl.get(u) || null,
            t,
            e,
            n,
            i,
            s
          )
        ), !0;
    }
    return !1;
  }
  function jp(t) {
    var e = xi(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (e = n.tag, e === 13) {
          if (e = h(n), e !== null) {
            t.blockedOn = e, Ch(t.priority, function() {
              _p(n);
            });
            return;
          }
        } else if (e === 31) {
          if (e = y(n), e !== null) {
            t.blockedOn = e, Ch(t.priority, function() {
              _p(n);
            });
            return;
          }
        } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Vu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = Qc(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var i = new n.constructor(
          n.type,
          n
        );
        Oo = i, n.target.dispatchEvent(i), Oo = null;
      } else
        return e = ta(n), e !== null && Np(e), t.blockedOn = n, !1;
      e.shift();
    }
    return !0;
  }
  function Up(t, e, n) {
    Vu(t) && n.delete(e);
  }
  function QT() {
    Kc = !1, hi !== null && Vu(hi) && (hi = null), di !== null && Vu(di) && (di = null), mi !== null && Vu(mi) && (mi = null), Gl.forEach(Up), Xl.forEach(Up);
  }
  function wu(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Kc || (Kc = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      QT
    )));
  }
  var ju = null;
  function Bp(t) {
    ju !== t && (ju = t, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        ju === t && (ju = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e], i = t[e + 1], s = t[e + 2];
          if (typeof i != "function") {
            if (Zc(i || n) === null)
              continue;
            break;
          }
          var u = ta(n);
          u !== null && (t.splice(e, 3), e -= 3, Cr(
            u,
            {
              pending: !0,
              data: s,
              method: n.method,
              action: i
            },
            i,
            s
          ));
        }
      }
    ));
  }
  function qa(t) {
    function e(T) {
      return wu(T, t);
    }
    hi !== null && wu(hi, t), di !== null && wu(di, t), mi !== null && wu(mi, t), Gl.forEach(e), Xl.forEach(e);
    for (var n = 0; n < yi.length; n++) {
      var i = yi[n];
      i.blockedOn === t && (i.blockedOn = null);
    }
    for (; 0 < yi.length && (n = yi[0], n.blockedOn === null); )
      jp(n), n.blockedOn === null && yi.shift();
    if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
      for (i = 0; i < n.length; i += 3) {
        var s = n[i], u = n[i + 1], c = s[Ee] || null;
        if (typeof u == "function")
          c || Bp(n);
        else if (c) {
          var m = null;
          if (u && u.hasAttribute("formAction")) {
            if (s = u, c = u[Ee] || null)
              m = c.formAction;
            else if (Zc(s) !== null) continue;
          } else m = c.action;
          typeof m == "function" ? n[i + 1] = m : (n.splice(i, 3), i -= 3), Bp(n);
        }
      }
  }
  function Lp() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(c) {
            return s = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      s !== null && (s(), s = null), i || setTimeout(n, 20);
    }
    function n() {
      if (!i && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var i = !1, s = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(n, 100), function() {
        i = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), s !== null && (s(), s = null);
      };
    }
  }
  function Jc(t) {
    this._internalRoot = t;
  }
  Uu.prototype.render = Jc.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var n = e.current, i = Be();
    Rp(n, i, t, e, null, null);
  }, Uu.prototype.unmount = Jc.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Rp(t.current, 2, null, t, null, null), Tu(), e[$i] = null;
    }
  };
  function Uu(t) {
    this._internalRoot = t;
  }
  Uu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Dh();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < yi.length && e !== 0 && e < yi[n].priority; n++) ;
      yi.splice(n, 0, t), n === 0 && jp(t);
    }
  };
  var Hp = l.version;
  if (Hp !== "19.3.1")
    throw Error(
      r(
        527,
        Hp,
        "19.3.1"
      )
    );
  st.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = v(e), t = t !== null ? g(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var ZT = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: tt,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bu.isDisabled && Bu.supportsFiber)
      try {
        Ia = Bu.inject(
          ZT
        ), Re = Bu;
      } catch {
      }
  }
  return Kl.createRoot = function(t, e) {
    if (!f(t)) throw Error(r(299));
    var n = !1, i = "", s = Om, u = Rm, c = zm;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (i = e.identifierPrefix), e.onUncaughtError !== void 0 && (s = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError)), e = Cp(
      t,
      1,
      !1,
      null,
      null,
      n,
      i,
      null,
      s,
      u,
      c,
      Lp
    ), t[$i] = e.current, xc(t), new Jc(e);
  }, Kl.hydrateRoot = function(t, e, n) {
    if (!f(t)) throw Error(r(299));
    var i = !1, s = "", u = Om, c = Rm, m = zm, T = null;
    return n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (m = n.onRecoverableError), n.formState !== void 0 && (T = n.formState)), e = Cp(
      t,
      1,
      !0,
      e,
      n ?? null,
      i,
      s,
      T,
      u,
      c,
      m,
      Lp
    ), e.context = Op(null), n = e.current, i = Be(), i = Eo(i), s = $n(i), s.callback = null, ti(n, s, i), n = i, e.current.lanes = n, tl(e, n), Tn(e), t[$i] = e.current, xc(t), new Uu(e);
  }, Kl.version = "19.3.1", Kl;
}
var Fp;
function tb() {
  if (Fp) return kc.exports;
  Fp = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (l) {
        console.error(l);
      }
  }
  return a(), kc.exports = $T(), kc.exports;
}
var eb = tb(), nb = fv();
const hv = K.createContext({});
function ib(a) {
  const l = K.useRef(null);
  return l.current === null && (l.current = a()), l.current;
}
const ab = typeof window < "u", lb = ab ? K.useLayoutEffect : K.useEffect, Gf = /* @__PURE__ */ K.createContext(null);
function Xf(a, l) {
  a.indexOf(l) === -1 && a.push(l);
}
function ku(a, l) {
  const o = a.indexOf(l);
  o > -1 && a.splice(o, 1);
}
const An = (a, l, o) => o > l ? l : o < a ? a : o;
let uo = () => {
};
const vi = {}, dv = (a) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(a), mv = (a) => typeof a == "object" && a !== null, yv = (a) => /^0[^.\s]+$/u.test(a);
// @__NO_SIDE_EFFECTS__
function pv(a) {
  let l;
  return () => (l === void 0 && (l = a()), l);
}
const ke = /* @__NO_SIDE_EFFECTS__ */ (a) => a, is = (...a) => a.reduce((l, o) => (r) => o(l(r))), $l = /* @__NO_SIDE_EFFECTS__ */ (a, l, o) => {
  const r = l - a;
  return r ? (o - a) / r : 1;
};
class Qf {
  constructor() {
    this.subscriptions = [];
  }
  add(l) {
    return Xf(this.subscriptions, l), () => ku(this.subscriptions, l);
  }
  notify(l, o, r) {
    const f = this.subscriptions.length;
    if (f)
      if (f === 1)
        this.subscriptions[0](l, o, r);
      else
        for (let d = 0; d < f; d++) {
          const h = this.subscriptions[d];
          h && h(l, o, r);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const He = /* @__NO_SIDE_EFFECTS__ */ (a) => a * 1e3, Fe = /* @__NO_SIDE_EFFECTS__ */ (a) => a / 1e3, gv = /* @__NO_SIDE_EFFECTS__ */ (a, l) => l ? a * (1e3 / l) : 0, vv = (a, l, o) => (((1 - 3 * o + 3 * l) * a + (3 * o - 6 * l)) * a + 3 * l) * a, sb = 1e-7, ub = 12;
function ob(a, l, o, r, f) {
  let d, h, y = 0;
  do
    h = l + (o - l) / 2, d = vv(h, r, f) - a, d > 0 ? o = h : l = h;
  while (Math.abs(d) > sb && ++y < ub);
  return h;
}
// @__NO_SIDE_EFFECTS__
function as(a, l, o, r) {
  if (a === l && o === r)
    return ke;
  const f = (d) => ob(d, 0, 1, a, o);
  return (d) => d === 0 || d === 1 ? d : vv(f(d), l, r);
}
const Sv = /* @__NO_SIDE_EFFECTS__ */ (a) => (l) => l <= 0.5 ? a(2 * l) / 2 : (2 - a(2 * (1 - l))) / 2, Tv = /* @__NO_SIDE_EFFECTS__ */ (a) => (l) => 1 - a(1 - l), bv = /* @__PURE__ */ as(0.33, 1.53, 0.69, 0.99), Zf = /* @__PURE__ */ Tv(bv), Ev = /* @__PURE__ */ Sv(Zf), xv = (a) => a >= 1 ? 1 : (a *= 2) < 1 ? 0.5 * Zf(a) : 0.5 * (2 - Math.pow(2, -10 * (a - 1))), Kf = (a) => 1 - Math.sin(Math.acos(a)), Av = /* @__PURE__ */ Tv(Kf), Mv = /* @__PURE__ */ Sv(Kf), rb = /* @__PURE__ */ as(0.42, 0, 1, 1), cb = /* @__PURE__ */ as(0, 0, 0.58, 1), Dv = /* @__PURE__ */ as(0.42, 0, 0.58, 1), fb = /* @__NO_SIDE_EFFECTS__ */ (a) => Array.isArray(a) && typeof a[0] != "number", Cv = /* @__NO_SIDE_EFFECTS__ */ (a) => Array.isArray(a) && typeof a[0] == "number", hb = {
  linear: ke,
  easeIn: rb,
  easeInOut: Dv,
  easeOut: cb,
  circIn: Kf,
  circInOut: Mv,
  circOut: Av,
  backIn: Zf,
  backInOut: Ev,
  backOut: bv,
  anticipate: xv
}, db = (a) => typeof a == "string", kp = (a) => {
  if (/* @__PURE__ */ Cv(a)) {
    uo(a.length === 4);
    const [l, o, r, f] = a;
    return /* @__PURE__ */ as(l, o, r, f);
  } else if (db(a))
    return hb[a];
  return a;
}, Lu = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function mb(a) {
  let l = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), r = !1, f = !1;
  const d = /* @__PURE__ */ new WeakSet();
  let h = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function y(v) {
    d.has(v) && (S.schedule(v), a()), v(h);
  }
  const S = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (v, g = !1, p = !1) => {
      const _ = p && r ? l : o;
      return g && d.add(v), _.add(v), v;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (v) => {
      o.delete(v), d.delete(v);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (v) => {
      if (h = v, r) {
        f = !0;
        return;
      }
      r = !0;
      const g = l;
      l = o, o = g, l.forEach(y), l.clear(), r = !1, f && (f = !1, S.process(v));
    }
  };
  return S;
}
const yb = 40;
function Ov(a, l) {
  let o = !1, r = !0;
  const f = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, d = () => o = !0, h = Lu.reduce((X, J) => (X[J] = mb(d), X), {}), { setup: y, read: S, resolveKeyframes: v, preUpdate: g, update: p, preRender: b, render: _, postRender: N } = h, U = () => {
    const X = vi.useManualTiming, J = X ? f.timestamp : performance.now();
    o = !1, X || (f.delta = r ? 1e3 / 60 : Math.max(Math.min(J - f.timestamp, yb), 1)), f.timestamp = J, f.isProcessing = !0, y.process(f), S.process(f), v.process(f), g.process(f), p.process(f), b.process(f), _.process(f), N.process(f), f.isProcessing = !1, o && l && (r = !1, a(U));
  }, j = () => {
    o = !0, r = !0, f.isProcessing || a(U);
  };
  return { schedule: Lu.reduce((X, J) => {
    const B = h[J];
    return X[J] = ($, Z = !1, q = !1) => (o || j(), B.schedule($, Z, q)), X;
  }, {}), cancel: (X) => {
    for (let J = 0; J < Lu.length; J++)
      h[Lu[J]].cancel(X);
  }, state: f, steps: h };
}
const { schedule: jt, cancel: Si, state: he, steps: tf } = /* @__PURE__ */ Ov(typeof requestAnimationFrame < "u" ? requestAnimationFrame : ke, !0);
let Gu;
function pb() {
  Gu = void 0;
}
const Te = {
  now: () => (Gu === void 0 && Te.set(he.isProcessing || vi.useManualTiming ? he.timestamp : performance.now()), Gu),
  set: (a) => {
    Gu = a, queueMicrotask(pb);
  }
}, Rv = (a) => (l) => typeof l == "string" && l.startsWith(a), zv = /* @__PURE__ */ Rv("--"), gb = /* @__PURE__ */ Rv("var(--"), Jf = (a) => gb(a) ? vb.test(a.split("/*")[0].trim()) : !1, vb = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Wp(a) {
  return typeof a != "string" ? !1 : a.split("/*")[0].includes("var(--");
}
const Pa = {
  test: (a) => typeof a == "number",
  parse: parseFloat,
  transform: (a) => a
}, ts = {
  ...Pa,
  transform: (a) => An(0, 1, a)
}, Hu = {
  ...Pa,
  default: 1
}, Fl = (a) => Math.round(a * 1e5) / 1e5, Pf = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Sb(a) {
  return a == null;
}
const Tb = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Ff = (a, l) => (o) => !!(typeof o == "string" && Tb.test(o) && o.startsWith(a) || l && !Sb(o) && Object.prototype.hasOwnProperty.call(o, l)), Nv = (a, l, o) => (r) => {
  if (typeof r != "string")
    return r;
  const [f, d, h, y] = r.match(Pf);
  return {
    [a]: parseFloat(f),
    [l]: parseFloat(d),
    [o]: parseFloat(h),
    alpha: y !== void 0 ? parseFloat(y) : 1
  };
}, bb = (a) => An(0, 255, a), ef = {
  ...Pa,
  transform: (a) => Math.round(bb(a))
}, Ji = {
  test: /* @__PURE__ */ Ff("rgb", "red"),
  parse: /* @__PURE__ */ Nv("red", "green", "blue"),
  transform: ({ red: a, green: l, blue: o, alpha: r = 1 }) => "rgba(" + ef.transform(a) + ", " + ef.transform(l) + ", " + ef.transform(o) + ", " + Fl(ts.transform(r)) + ")"
};
function Eb(a) {
  let l = "", o = "", r = "", f = "";
  return a.length > 5 ? (l = a.substring(1, 3), o = a.substring(3, 5), r = a.substring(5, 7), f = a.substring(7, 9)) : (l = a.substring(1, 2), o = a.substring(2, 3), r = a.substring(3, 4), f = a.substring(4, 5), l += l, o += o, r += r, f += f), {
    red: parseInt(l, 16),
    green: parseInt(o, 16),
    blue: parseInt(r, 16),
    alpha: f ? parseInt(f, 16) / 255 : 1
  };
}
const gf = {
  test: /* @__PURE__ */ Ff("#"),
  parse: Eb,
  transform: Ji.transform
}, ls = /* @__NO_SIDE_EFFECTS__ */ (a) => ({
  test: (l) => typeof l == "string" && l.endsWith(a) && l.split(" ").length === 1,
  parse: parseFloat,
  transform: (l) => `${l}${a}`
}), qn = /* @__PURE__ */ ls("deg"), xn = /* @__PURE__ */ ls("%"), I = /* @__PURE__ */ ls("px"), xb = /* @__PURE__ */ ls("vh"), Ab = /* @__PURE__ */ ls("vw"), Ip = {
  ...xn,
  parse: (a) => xn.parse(a) / 100,
  transform: (a) => xn.transform(a * 100)
}, Xa = {
  test: /* @__PURE__ */ Ff("hsl", "hue"),
  parse: /* @__PURE__ */ Nv("hue", "saturation", "lightness"),
  transform: ({ hue: a, saturation: l, lightness: o, alpha: r = 1 }) => "hsla(" + Math.round(a) + ", " + xn.transform(Fl(l)) + ", " + xn.transform(Fl(o)) + ", " + Fl(ts.transform(r)) + ")"
}, Ft = {
  test: (a) => Ji.test(a) || gf.test(a) || Xa.test(a),
  parse: (a) => Ji.test(a) ? Ji.parse(a) : Xa.test(a) ? Xa.parse(a) : gf.parse(a),
  transform: (a) => typeof a == "string" ? a : a.hasOwnProperty("red") ? Ji.transform(a) : Xa.transform(a),
  getAnimatableNone: (a) => {
    const l = Ft.parse(a);
    return l.alpha = 0, Ft.transform(l);
  }
}, Mb = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Db(a) {
  return isNaN(a) && typeof a == "string" && (a.match(Pf)?.length || 0) + (a.match(Mb)?.length || 0) > 0;
}
const _v = "number", Vv = "color", Cb = "var", Ob = "var(", $p = "${}", Rb = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Ka(a) {
  const l = a.toString(), o = [], r = {
    color: [],
    number: [],
    var: []
  }, f = [];
  let d = 0;
  const y = l.replace(Rb, (S) => (Ft.test(S) ? (r.color.push(d), f.push(Vv), o.push(Ft.parse(S))) : S.startsWith(Ob) ? (r.var.push(d), f.push(Cb), o.push(S)) : (r.number.push(d), f.push(_v), o.push(parseFloat(S))), ++d, $p)).split($p);
  return { values: o, split: y, indexes: r, types: f };
}
function zb(a) {
  return Ka(a).values;
}
function wv({ split: a, types: l }) {
  const o = a.length;
  return (r) => {
    let f = "";
    for (let d = 0; d < o; d++)
      if (f += a[d], r[d] !== void 0) {
        const h = l[d];
        h === _v ? f += Fl(r[d]) : h === Vv ? f += Ft.transform(r[d]) : f += r[d];
      }
    return f;
  };
}
function Nb(a) {
  return wv(Ka(a));
}
const _b = (a) => typeof a == "number" ? 0 : Ft.test(a) ? Ft.getAnimatableNone(a) : a, Vb = (a, l) => typeof a == "number" ? l?.trim().endsWith("/") ? a : 0 : _b(a);
function wb(a) {
  const l = Ka(a);
  return wv(l)(l.values.map((r, f) => Vb(r, l.split[f])));
}
const un = {
  test: Db,
  parse: zb,
  createTransformer: Nb,
  getAnimatableNone: wb
};
function nf(a, l, o) {
  return o < 0 && (o += 1), o > 1 && (o -= 1), o < 1 / 6 ? a + (l - a) * 6 * o : o < 1 / 2 ? l : o < 2 / 3 ? a + (l - a) * (2 / 3 - o) * 6 : a;
}
function jb({ hue: a, saturation: l, lightness: o, alpha: r }) {
  a /= 360, l /= 100, o /= 100;
  let f = 0, d = 0, h = 0;
  if (!l)
    f = d = h = o;
  else {
    const y = o < 0.5 ? o * (1 + l) : o + l - o * l, S = 2 * o - y;
    f = nf(S, y, a + 1 / 3), d = nf(S, y, a), h = nf(S, y, a - 1 / 3);
  }
  return {
    red: Math.round(f * 255),
    green: Math.round(d * 255),
    blue: Math.round(h * 255),
    alpha: r
  };
}
function Wu(a, l) {
  return (o) => o > 0 ? l : a;
}
const wt = (a, l, o) => a + (l - a) * o, af = (a, l, o) => {
  const r = a * a, f = o * (l * l - r) + r;
  return f < 0 ? 0 : Math.sqrt(f);
}, Ub = [gf, Ji, Xa], Bb = (a) => Ub.find((l) => l.test(a));
function tg(a) {
  const l = Bb(a);
  if (!l)
    return !1;
  let o = l.parse(a);
  return l === Xa && (o = jb(o)), o;
}
const eg = (a, l) => {
  const o = tg(a), r = tg(l);
  if (!o || !r)
    return Wu(a, l);
  const f = { ...o };
  return (d) => (f.red = af(o.red, r.red, d), f.green = af(o.green, r.green, d), f.blue = af(o.blue, r.blue, d), f.alpha = wt(o.alpha, r.alpha, d), Ji.transform(f));
}, vf = /* @__PURE__ */ new Set(["none", "hidden"]);
function Lb(a, l) {
  return vf.has(a) ? (o) => o <= 0 ? a : l : (o) => o >= 1 ? l : a;
}
function Hb(a, l) {
  return (o) => wt(a, l, o);
}
function kf(a) {
  return typeof a == "number" ? Hb : typeof a == "string" ? Jf(a) ? Wu : Ft.test(a) ? eg : Gb : Array.isArray(a) ? jv : typeof a == "object" ? Ft.test(a) ? eg : Yb : Wu;
}
function jv(a, l) {
  const o = [...a], r = o.length, f = a.map((d, h) => kf(d)(d, l[h]));
  return (d) => {
    for (let h = 0; h < r; h++)
      o[h] = f[h](d);
    return o;
  };
}
function Yb(a, l) {
  const o = { ...a, ...l }, r = {};
  for (const f in o)
    a[f] !== void 0 && l[f] !== void 0 && (r[f] = kf(a[f])(a[f], l[f]));
  return (f) => {
    for (const d in r)
      o[d] = r[d](f);
    return o;
  };
}
function qb(a, l) {
  const o = [], r = { color: 0, var: 0, number: 0 };
  for (let f = 0; f < l.values.length; f++) {
    const d = l.types[f], h = a.indexes[d][r[d]], y = a.values[h] ?? 0;
    o[f] = y, r[d]++;
  }
  return o;
}
const Gb = (a, l) => {
  const o = un.createTransformer(l), r = Ka(a), f = Ka(l);
  return r.indexes.var.length === f.indexes.var.length && r.indexes.color.length === f.indexes.color.length && r.indexes.number.length >= f.indexes.number.length ? vf.has(a) && !f.values.length || vf.has(l) && !r.values.length ? Lb(a, l) : is(jv(qb(r, f), f.values), o) : Wu(a, l);
};
function Uv(a, l, o) {
  return typeof a == "number" && typeof l == "number" && typeof o == "number" ? wt(a, l, o) : kf(a)(a, l);
}
const Xb = (a) => {
  const l = ({ timestamp: o }) => a(o);
  return {
    start: (o = !0) => jt.update(l, o),
    stop: () => Si(l),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => he.isProcessing ? he.timestamp : Te.now()
  };
}, Bv = (a, l, o = 10) => {
  let r = "";
  const f = Math.max(Math.round(l / o), 2);
  for (let d = 0; d < f; d++)
    r += Math.round(a(d / (f - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${r.substring(0, r.length - 2)})`;
}, Iu = 2e4;
function Wf(a) {
  let l = 0;
  const o = 50;
  let r = a.next(l);
  for (; !r.done && l < Iu; )
    l += o, r = a.next(l);
  return l >= Iu ? 1 / 0 : l;
}
function Qb(a, l = 100, o) {
  const r = o({ ...a, keyframes: [0, l] }), f = Math.min(Wf(r), Iu);
  return {
    type: "keyframes",
    ease: (d) => r.next(f * d).value / l,
    duration: /* @__PURE__ */ Fe(f)
  };
}
const Xt = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
};
function Sf(a, l) {
  return a * Math.sqrt(1 - l * l);
}
const Zb = 12;
function Kb(a, l, o) {
  let r = o;
  for (let f = 1; f < Zb; f++)
    r = r - a(r) / l(r);
  return r;
}
const lf = 1e-3;
function Jb({ duration: a = Xt.duration, bounce: l = Xt.bounce, velocity: o = Xt.velocity, mass: r = Xt.mass }) {
  let f, d, h = 1 - l;
  h = An(Xt.minDamping, Xt.maxDamping, h), a = An(Xt.minDuration, Xt.maxDuration, /* @__PURE__ */ Fe(a)), h < 1 ? (f = (v) => {
    const g = v * h, p = g * a, b = g - o, _ = Sf(v, h), N = Math.exp(-p);
    return lf - b / _ * N;
  }, d = (v) => {
    const p = v * h * a, b = p * o + o, _ = Math.pow(h, 2) * Math.pow(v, 2) * a, N = Math.exp(-p), U = Sf(Math.pow(v, 2), h);
    return (-f(v) + lf > 0 ? -1 : 1) * ((b - _) * N) / U;
  }) : (f = (v) => {
    const g = Math.exp(-v * a), p = (v - o) * a + 1;
    return -lf + g * p;
  }, d = (v) => {
    const g = Math.exp(-v * a), p = (o - v) * (a * a);
    return g * p;
  });
  const y = 5 / a, S = Kb(f, d, y);
  if (a = /* @__PURE__ */ He(a), isNaN(S))
    return {
      stiffness: Xt.stiffness,
      damping: Xt.damping,
      duration: a
    };
  {
    const v = Math.pow(S, 2) * r;
    return {
      stiffness: v,
      damping: h * 2 * Math.sqrt(r * v),
      duration: a
    };
  }
}
const Pb = ["duration", "bounce"], Fb = ["stiffness", "damping", "mass"];
function ng(a, l) {
  return l.some((o) => a[o] !== void 0);
}
function kb(a) {
  let l = {
    velocity: Xt.velocity,
    stiffness: Xt.stiffness,
    damping: Xt.damping,
    mass: Xt.mass,
    isResolvedFromDuration: !1,
    ...a
  };
  if (!ng(a, Fb) && ng(a, Pb))
    if (l.velocity = 0, a.visualDuration) {
      const o = a.visualDuration, r = 2 * Math.PI / (o * 1.2), f = r * r, d = 2 * An(0.05, 1, 1 - (a.bounce || 0)) * Math.sqrt(f);
      l = {
        ...l,
        mass: Xt.mass,
        stiffness: f,
        damping: d
      };
    } else {
      const o = Jb({ ...a, velocity: 0 });
      l = {
        ...l,
        ...o,
        mass: Xt.mass
      }, l.isResolvedFromDuration = !0;
    }
  return l;
}
function $u(a = Xt.visualDuration, l = Xt.bounce) {
  const o = typeof a != "object" ? {
    visualDuration: a,
    keyframes: [0, 1],
    bounce: l
  } : a;
  let { restSpeed: r, restDelta: f } = o;
  const d = o.keyframes[0], h = o.keyframes[o.keyframes.length - 1], y = { done: !1, value: d }, { stiffness: S, damping: v, mass: g, duration: p, velocity: b, isResolvedFromDuration: _ } = kb({
    ...o,
    velocity: -/* @__PURE__ */ Fe(o.velocity || 0)
  }), N = b || 0, U = v / (2 * Math.sqrt(S * g)), j = h - d, H = /* @__PURE__ */ Fe(Math.sqrt(S / g)), G = Math.abs(j) < 5;
  r || (r = G ? Xt.restSpeed.granular : Xt.restSpeed.default), f || (f = G ? Xt.restDelta.granular : Xt.restDelta.default);
  let X, J, B, $, Z, q;
  if (U < 1)
    B = Sf(H, U), $ = (N + U * H * j) / B, X = (F) => {
      const vt = Math.exp(-U * H * F);
      return h - vt * ($ * Math.sin(B * F) + j * Math.cos(B * F));
    }, Z = U * H * $ + j * B, q = U * H * j - $ * B, J = (F) => Math.exp(-U * H * F) * (Z * Math.sin(B * F) + q * Math.cos(B * F));
  else if (U === 1) {
    X = (vt) => h - Math.exp(-H * vt) * (j + (N + H * j) * vt);
    const F = N + H * j;
    J = (vt) => Math.exp(-H * vt) * (H * F * vt - N);
  } else {
    const F = H * Math.sqrt(U * U - 1);
    X = (ot) => {
      const rt = Math.exp(-U * H * ot), Y = Math.min(F * ot, 300);
      return h - rt * ((N + U * H * j) * Math.sinh(Y) + F * j * Math.cosh(Y)) / F;
    };
    const vt = (N + U * H * j) / F, Mt = U * H * vt - j * F, kt = U * H * j - vt * F;
    J = (ot) => {
      const rt = Math.exp(-U * H * ot), Y = Math.min(F * ot, 300);
      return rt * (Mt * Math.sinh(Y) + kt * Math.cosh(Y));
    };
  }
  const mt = {
    calculatedDuration: _ && p || null,
    velocity: (F) => /* @__PURE__ */ He(J(F)),
    next: (F) => {
      if (!_ && U < 1) {
        const Mt = Math.exp(-U * H * F), kt = Math.sin(B * F), ot = Math.cos(B * F), rt = h - Mt * ($ * kt + j * ot), Y = /* @__PURE__ */ He(Mt * (Z * kt + q * ot));
        return y.done = Math.abs(Y) <= r && Math.abs(h - rt) <= f, y.value = y.done ? h : rt, y;
      }
      const vt = X(F);
      if (_)
        y.done = F >= p;
      else {
        const Mt = /* @__PURE__ */ He(J(F));
        y.done = Math.abs(Mt) <= r && Math.abs(h - vt) <= f;
      }
      return y.value = y.done ? h : vt, y;
    },
    toString: () => {
      const F = Math.min(Wf(mt), Iu), vt = Bv((Mt) => mt.next(F * Mt).value, F, 30);
      return F + "ms " + vt;
    },
    toTransition: () => {
    }
  };
  return mt;
}
$u.applyToOptions = (a) => {
  const l = Qb(a, 100, $u);
  return a.ease = l.ease, a.duration = /* @__PURE__ */ He(l.duration), a.type = "keyframes", a;
};
const Wb = 5;
function Lv(a, l, o) {
  const r = Math.max(l - Wb, 0);
  return /* @__PURE__ */ gv(o - a(r), l - r);
}
function Tf({ keyframes: a, velocity: l = 0, power: o = 0.8, timeConstant: r = 325, bounceDamping: f = 10, bounceStiffness: d = 500, modifyTarget: h, min: y, max: S, restDelta: v = 0.5, restSpeed: g }) {
  const p = a[0], b = {
    done: !1,
    value: p
  }, _ = (q) => y !== void 0 && q < y || S !== void 0 && q > S, N = (q) => y === void 0 ? S : S === void 0 || Math.abs(y - q) < Math.abs(S - q) ? y : S;
  let U = o * l;
  const j = p + U, H = h === void 0 ? j : h(j);
  H !== j && (U = H - p);
  const G = (q) => -U * Math.exp(-q / r), X = (q) => H + G(q), J = (q) => {
    const mt = G(q), F = X(q);
    b.done = Math.abs(mt) <= v, b.value = b.done ? H : F;
  };
  let B, $;
  const Z = (q) => {
    _(b.value) && (B = q, $ = $u({
      keyframes: [b.value, N(b.value)],
      velocity: Lv(X, q, b.value),
      // TODO: This should be passing * 1000
      damping: f,
      stiffness: d,
      restDelta: v,
      restSpeed: g
    }));
  };
  return Z(0), {
    calculatedDuration: null,
    next: (q) => {
      let mt = !1;
      return !$ && B === void 0 && (mt = !0, J(q), Z(q)), B !== void 0 && q >= B ? $.next(q - B) : (!mt && J(q), b);
    }
  };
}
function Ib(a, l, o) {
  const r = [], f = o || vi.mix || Uv, d = a.length - 1;
  for (let h = 0; h < d; h++) {
    let y = f(a[h], a[h + 1]);
    if (l) {
      const S = Array.isArray(l) ? l[h] || ke : l;
      y = is(S, y);
    }
    r.push(y);
  }
  return r;
}
function $b(a, l, { clamp: o = !0, ease: r, mixer: f } = {}) {
  const d = a.length;
  if (uo(d === l.length), d === 1)
    return () => l[0];
  if (d === 2 && l[0] === l[1])
    return () => l[1];
  const h = a[0] === a[1];
  a[0] > a[d - 1] && (a = [...a].reverse(), l = [...l].reverse());
  const y = Ib(l, r, f), S = y.length, v = (g) => {
    if (h && g < a[0])
      return l[0];
    let p = 0;
    if (S > 1)
      for (; p < a.length - 2 && !(g < a[p + 1]); p++)
        ;
    const b = /* @__PURE__ */ $l(a[p], a[p + 1], g);
    return y[p](b);
  };
  return o ? (g) => v(An(a[0], a[d - 1], g)) : v;
}
function tE(a, l) {
  const o = a[a.length - 1];
  for (let r = 1; r <= l; r++) {
    const f = /* @__PURE__ */ $l(0, l, r);
    a.push(wt(o, 1, f));
  }
}
function eE(a) {
  const l = [0];
  return tE(l, a.length - 1), l;
}
function nE(a, l) {
  return a.map((o) => o * l);
}
function iE(a, l) {
  return a.map(() => l || Dv).splice(0, a.length - 1);
}
function kl({ duration: a = 300, keyframes: l, times: o, ease: r = "easeInOut" }) {
  const f = /* @__PURE__ */ fb(r) ? r.map(kp) : kp(r), d = {
    done: !1,
    value: l[0]
  }, h = nE(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    o && o.length === l.length ? o : eE(l),
    a
  ), y = $b(h, l, {
    ease: Array.isArray(f) ? f : iE(l, f)
  });
  return {
    calculatedDuration: a,
    next: (S) => (d.value = y(S), d.done = S >= a, d)
  };
}
const aE = (a) => a !== null;
function oo(a, { repeat: l, repeatType: o = "loop" }, r, f = 1) {
  const d = a.filter(aE), y = f < 0 || l && o !== "loop" && l % 2 === 1 ? 0 : d.length - 1;
  return !y || r === void 0 ? d[y] : r;
}
const lE = {
  decay: Tf,
  inertia: Tf,
  tween: kl,
  keyframes: kl,
  spring: $u
};
function Hv(a) {
  typeof a.type == "string" && (a.type = lE[a.type]);
}
class If {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((l) => {
      this.resolve = l;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(l, o) {
    return this.finished.then(l, o);
  }
}
const sE = (a) => a / 100;
class to extends If {
  constructor(l) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      const { motionValue: o } = this.options;
      o && o.updatedAt !== Te.now() && this.tick(Te.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = l, this.initAnimation(), this.play(), l.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: l } = this;
    Hv(l);
    const { type: o = kl, repeat: r = 0, repeatDelay: f = 0, repeatType: d, velocity: h = 0 } = l;
    let { keyframes: y } = l;
    const S = o || kl;
    S !== kl && typeof y[0] != "number" && (this.mixKeyframes = is(sE, Uv(y[0], y[1])), y = [0, 100]);
    const v = S({ ...l, keyframes: y });
    d === "mirror" && (this.mirroredGenerator = S({
      ...l,
      keyframes: [...y].reverse(),
      velocity: -h
    })), v.calculatedDuration === null && (v.calculatedDuration = Wf(v));
    const { calculatedDuration: g } = v;
    this.calculatedDuration = g, this.resolvedDuration = g + f, this.totalDuration = this.resolvedDuration * (r + 1) - f, this.generator = v;
  }
  updateTime(l) {
    const o = Math.round(l - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = o;
  }
  tick(l, o = !1) {
    const { generator: r, totalDuration: f, mixKeyframes: d, mirroredGenerator: h, resolvedDuration: y, calculatedDuration: S } = this;
    if (this.startTime === null)
      return r.next(0);
    const { delay: v = 0, keyframes: g, repeat: p, repeatType: b, repeatDelay: _, type: N, onUpdate: U, finalKeyframe: j } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, l) : this.speed < 0 && (this.startTime = Math.min(l - f / this.speed, this.startTime)), o ? this.currentTime = l : this.updateTime(l);
    const H = this.currentTime - v * (this.playbackSpeed >= 0 ? 1 : -1), G = this.playbackSpeed >= 0 ? H < 0 : H > f;
    this.currentTime = Math.max(H, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = f);
    let X = this.currentTime, J = r;
    if (p) {
      const q = Math.min(this.currentTime, f) / y;
      let mt = Math.floor(q), F = q % 1;
      !F && q >= 1 && (F = 1), F === 1 && mt--, mt = Math.min(mt, p + 1), mt % 2 && (b === "reverse" ? (F = 1 - F, _ && (F -= _ / y)) : b === "mirror" && (J = h)), X = An(0, 1, F) * y;
    }
    let B;
    G ? (this.delayState.value = g[0], B = this.delayState) : B = J.next(X), d && !G && (B.value = d(B.value));
    let { done: $ } = B;
    !G && S !== null && ($ = this.playbackSpeed >= 0 ? this.currentTime >= f : this.currentTime <= 0);
    const Z = this.holdTime === null && (this.state === "finished" || this.state === "running" && $);
    return Z && N !== Tf && (B.value = oo(g, this.options, j, this.speed)), U && U(B.value), Z && this.finish(), B;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(l, o) {
    return this.finished.then(l, o);
  }
  get duration() {
    return /* @__PURE__ */ Fe(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: l = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Fe(l);
  }
  get time() {
    return /* @__PURE__ */ Fe(this.currentTime);
  }
  set time(l) {
    l = /* @__PURE__ */ He(l), this.currentTime = l, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = l : this.driver && (this.startTime = this.driver.now() - l / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = l, this.tick(l));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    const l = this.currentTime;
    if (l <= 0)
      return this.options.velocity || 0;
    if (this.generator.velocity)
      return this.generator.velocity(l);
    const o = this.generator.next(l).value;
    return Lv((r) => this.generator.next(r).value, l, o);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(l) {
    const o = this.playbackSpeed !== l;
    o && this.driver && this.updateTime(Te.now()), this.playbackSpeed = l, o && this.driver && (this.time = /* @__PURE__ */ Fe(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: l = Xb, startTime: o } = this.options;
    this.driver || (this.driver = l((f) => this.tick(f))), this.options.onPlay?.();
    const r = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = o ?? r), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(Te.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
  }
  cancel() {
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(l) {
    return this.startTime = 0, this.tick(l, !0);
  }
  attachTimeline(l) {
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), l.observe(this);
  }
}
function uE(a) {
  for (let l = 1; l < a.length; l++)
    a[l] ?? (a[l] = a[l - 1]);
}
const Pi = (a) => a * 180 / Math.PI, bf = (a) => {
  const l = Pi(Math.atan2(a[1], a[0]));
  return Ef(l);
}, oE = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (a) => (Math.abs(a[0]) + Math.abs(a[3])) / 2,
  rotate: bf,
  rotateZ: bf,
  skewX: (a) => Pi(Math.atan(a[1])),
  skewY: (a) => Pi(Math.atan(a[2])),
  skew: (a) => (Math.abs(a[1]) + Math.abs(a[2])) / 2
}, Ef = (a) => (a = a % 360, a < 0 && (a += 360), a), ig = bf, ag = (a) => Math.sqrt(a[0] * a[0] + a[1] * a[1]), lg = (a) => Math.sqrt(a[4] * a[4] + a[5] * a[5]), rE = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: ag,
  scaleY: lg,
  scale: (a) => (ag(a) + lg(a)) / 2,
  rotateX: (a) => Ef(Pi(Math.atan2(a[6], a[5]))),
  rotateY: (a) => Ef(Pi(Math.atan2(-a[2], a[0]))),
  rotateZ: ig,
  rotate: ig,
  skewX: (a) => Pi(Math.atan(a[4])),
  skewY: (a) => Pi(Math.atan(a[1])),
  skew: (a) => (Math.abs(a[1]) + Math.abs(a[4])) / 2
};
function xf(a) {
  return a.includes("scale") ? 1 : 0;
}
function Af(a, l) {
  if (!a || a === "none")
    return xf(l);
  const o = a.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let r, f;
  if (o)
    r = rE, f = o;
  else {
    const y = a.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    r = oE, f = y;
  }
  if (!f)
    return xf(l);
  const d = r[l], h = f[1].split(",").map(fE);
  return typeof d == "function" ? d(h) : h[d];
}
const cE = (a, l) => {
  const { transform: o = "none" } = getComputedStyle(a);
  return Af(o, l);
};
function fE(a) {
  return parseFloat(a.trim());
}
const Fa = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], ka = /* @__PURE__ */ new Set([...Fa, "pathRotation"]), sg = (a) => a === Pa || a === I, hE = /* @__PURE__ */ new Set(["x", "y", "z"]), dE = Fa.filter((a) => !hE.has(a));
function mE(a) {
  const l = [];
  return dE.forEach((o) => {
    const r = a.getValue(o);
    r !== void 0 && (l.push([o, r.get()]), r.set(o.startsWith("scale") ? 1 : 0));
  }), l;
}
const gi = {
  // Dimensions
  width: ({ x: a }, { paddingLeft: l = "0", paddingRight: o = "0", boxSizing: r }) => {
    const f = a.max - a.min;
    return r === "border-box" ? f : f - parseFloat(l) - parseFloat(o);
  },
  height: ({ y: a }, { paddingTop: l = "0", paddingBottom: o = "0", boxSizing: r }) => {
    const f = a.max - a.min;
    return r === "border-box" ? f : f - parseFloat(l) - parseFloat(o);
  },
  top: (a, { top: l }) => parseFloat(l),
  left: (a, { left: l }) => parseFloat(l),
  bottom: ({ y: a }, { top: l }) => parseFloat(l) + (a.max - a.min),
  right: ({ x: a }, { left: l }) => parseFloat(l) + (a.max - a.min),
  // Transform
  x: (a, { transform: l }) => Af(l, "x"),
  y: (a, { transform: l }) => Af(l, "y")
};
gi.translateX = gi.x;
gi.translateY = gi.y;
const Fi = /* @__PURE__ */ new Set();
let Mf = !1, Df = !1, Cf = !1;
function Yv() {
  if (Df) {
    const a = Array.from(Fi).filter((r) => r.needsMeasurement), l = new Set(a.map((r) => r.element)), o = /* @__PURE__ */ new Map();
    l.forEach((r) => {
      const f = mE(r);
      f.length && (o.set(r, f), r.render());
    }), a.forEach((r) => r.measureInitialState()), l.forEach((r) => {
      r.render();
      const f = o.get(r);
      f && f.forEach(([d, h]) => {
        r.getValue(d)?.set(h);
      });
    }), a.forEach((r) => r.measureEndState()), a.forEach((r) => {
      r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY);
    });
  }
  Df = !1, Mf = !1, Fi.forEach((a) => a.complete(Cf)), Fi.clear();
}
function qv() {
  Fi.forEach((a) => {
    a.readKeyframes(), a.needsMeasurement && (Df = !0);
  });
}
function yE() {
  Cf = !0, qv(), Yv(), Cf = !1;
}
class $f {
  constructor(l, o, r, f, d, h = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...l], this.onComplete = o, this.name = r, this.motionValue = f, this.element = d, this.isAsync = h;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Fi.add(this), Mf || (Mf = !0, jt.read(qv), jt.resolveKeyframes(Yv))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: l, name: o, element: r, motionValue: f } = this;
    if (l[0] === null) {
      const d = f?.get(), h = l[l.length - 1];
      if (d !== void 0)
        l[0] = d;
      else if (r && o) {
        const y = r.readValue(o, h);
        y != null && (l[0] = y);
      }
      l[0] === void 0 && (l[0] = h), f && d === void 0 && f.set(l[0]);
    }
    uE(l);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(l = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, l), Fi.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Fi.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const pE = (a) => a.startsWith("--");
function Gv(a, l, o) {
  pE(l) ? a.style.setProperty(l, o) : a.style[l] = o;
}
const gE = {};
function Xv(a, l) {
  const o = /* @__PURE__ */ pv(a);
  return () => gE[l] ?? o();
}
const vE = /* @__PURE__ */ Xv(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Qv = /* @__PURE__ */ Xv(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Pl = ([a, l, o, r]) => `cubic-bezier(${a}, ${l}, ${o}, ${r})`, ug = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Pl([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Pl([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Pl([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Pl([0.33, 1.53, 0.69, 0.99])
};
function Zv(a, l) {
  if (a)
    return typeof a == "function" ? Qv() ? Bv(a, l) : "ease-out" : /* @__PURE__ */ Cv(a) ? Pl(a) : Array.isArray(a) ? a.map((o) => Zv(o, l) || ug.easeOut) : ug[a];
}
function SE(a, l, o, { delay: r = 0, duration: f = 300, repeat: d = 0, repeatType: h = "loop", ease: y = "easeOut", times: S } = {}, v = void 0) {
  const g = {
    [l]: o
  };
  S && (g.offset = S);
  const p = Zv(y, f);
  Array.isArray(p) && (g.easing = p);
  const b = {
    delay: r,
    duration: f,
    easing: Array.isArray(p) ? "linear" : p,
    fill: "both",
    iterations: d + 1,
    direction: h === "reverse" ? "alternate" : "normal"
  };
  return v && (b.pseudoElement = v), a.animate(g, b);
}
function Kv(a) {
  return typeof a == "function" && "applyToOptions" in a;
}
function TE({ type: a, ...l }) {
  return Kv(a) && Qv() ? a.applyToOptions(l) : (l.duration ?? (l.duration = 300), l.ease ?? (l.ease = "easeOut"), l);
}
class Jv extends If {
  constructor(l) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !l)
      return;
    const { element: o, name: r, keyframes: f, pseudoElement: d, allowFlatten: h = !1, finalKeyframe: y, onComplete: S } = l;
    this.isPseudoElement = !!d, this.allowFlatten = h, this.options = l, uo(typeof l.type != "string");
    const v = TE(l);
    this.animation = SE(o, r, f, v, d), v.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !d) {
        const g = oo(f, this.options, y, this.speed);
        this.updateMotionValue && this.updateMotionValue(g), Gv(o, r, g), this.animation.cancel();
      }
      S?.(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = !0;
    const { state: l } = this;
    l === "idle" || l === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    const l = this.options?.element;
    !this.isPseudoElement && l?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const l = this.animation.effect?.getComputedTiming?.().duration || 0;
    return /* @__PURE__ */ Fe(Number(l));
  }
  get iterationDuration() {
    const { delay: l = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Fe(l);
  }
  get time() {
    return /* @__PURE__ */ Fe(Number(this.animation.currentTime) || 0);
  }
  set time(l) {
    const o = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ He(l), o && this.animation.pause();
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(l) {
    l < 0 && (this.finishedTime = null), this.animation.playbackRate = l;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(l) {
    this.manualStartTime = this.animation.startTime = l;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: l, rangeStart: o, rangeEnd: r, observe: f }) {
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, l && vE() ? (this.animation.timeline = l, o && (this.animation.rangeStart = o), r && (this.animation.rangeEnd = r), ke) : f(this);
  }
}
const Pv = {
  anticipate: xv,
  backInOut: Ev,
  circInOut: Mv
};
function bE(a) {
  return a in Pv;
}
function EE(a) {
  typeof a.ease == "string" && bE(a.ease) && (a.ease = Pv[a.ease]);
}
const sf = 10;
class xE extends Jv {
  constructor(l) {
    EE(l), Hv(l), super(l), l.startTime !== void 0 && l.autoplay !== !1 && (this.startTime = l.startTime), this.options = l;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(l) {
    const { motionValue: o, onUpdate: r, onComplete: f, element: d, ...h } = this.options;
    if (!o)
      return;
    if (l !== void 0) {
      o.set(l);
      return;
    }
    const y = new to({
      ...h,
      autoplay: !1
    }), S = Math.max(sf, Te.now() - this.startTime), v = An(0, sf, S - sf), g = y.sample(S).value, { name: p } = this.options;
    d && p && Gv(d, p, g), o.setWithVelocity(y.sample(Math.max(0, S - v)).value, g, v), y.stop();
  }
}
const og = (a, l) => l === "zIndex" ? !1 : !!(typeof a == "number" || Array.isArray(a) || typeof a == "string" && // It's animatable if we have a string
(un.test(a) || a === "0") && // And it contains numbers and/or colors
!a.startsWith("url("));
function AE(a) {
  const l = a[0];
  if (a.length === 1)
    return !0;
  for (let o = 0; o < a.length; o++)
    if (a[o] !== l)
      return !0;
}
function ME(a, l, o, r) {
  const f = a[0];
  if (f === null)
    return !1;
  if (l === "display" || l === "visibility")
    return !0;
  const d = a[a.length - 1], h = og(f, l), y = og(d, l);
  return !h || !y ? !1 : AE(a) || (o === "spring" || Kv(o)) && r;
}
function Of(a) {
  a.duration = 0, a.type = "keyframes";
}
const Fv = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), DE = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function CE(a) {
  for (let l = 0; l < a.length; l++)
    if (typeof a[l] == "string" && DE.test(a[l]))
      return !0;
  return !1;
}
const OE = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), RE = /* @__PURE__ */ pv(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function zE(a) {
  const { motionValue: l, name: o, repeatDelay: r, repeatType: f, damping: d, type: h, keyframes: y } = a, S = l?.owner?.current;
  if (!(S instanceof HTMLElement) && !(S instanceof SVGElement))
    return !1;
  const { onUpdate: v, transformTemplate: g } = l.owner.getProps();
  return RE() && o && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Fv.has(o) || OE.has(o) && CE(y)) && (o !== "transform" || !g) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !v && !r && f !== "mirror" && d !== 0 && h !== "inertia";
}
const NE = 40;
class _E extends If {
  constructor({ autoplay: l = !0, delay: o = 0, type: r = "keyframes", repeat: f = 0, repeatDelay: d = 0, repeatType: h = "loop", keyframes: y, name: S, motionValue: v, element: g, ...p }) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = Te.now();
    const b = {
      autoplay: l,
      delay: o,
      type: r,
      repeat: f,
      repeatDelay: d,
      repeatType: h,
      name: S,
      motionValue: v,
      element: g,
      ...p
    }, _ = g?.KeyframeResolver || $f;
    this.keyframeResolver = new _(y, (N, U, j) => this.onKeyframesResolved(N, U, b, !j), S, v, g), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(l, o, r, f) {
    this.keyframeResolver = void 0;
    const { name: d, type: h, velocity: y, delay: S, isHandoff: v, onUpdate: g } = r;
    this.resolvedAt = Te.now();
    let p = !0;
    ME(l, d, h, y) || (p = !1, (vi.instantAnimations || !S) && g?.(oo(l, r, o)), l[0] = l[l.length - 1], Of(r), r.repeat = 0);
    const _ = {
      startTime: f ? this.resolvedAt ? this.resolvedAt - this.createdAt > NE ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: o,
      ...r,
      keyframes: l
    }, N = p && !v && zE(_), U = _.motionValue?.owner?.current;
    let j;
    if (N)
      try {
        j = new xE({
          ..._,
          element: U
        });
      } catch {
        j = new to(_);
      }
    else
      j = new to(_);
    j.finished.then(() => {
      this.notifyFinished();
    }).catch(ke), this.pendingTimeline && (this.stopTimeline = j.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = j;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(l, o) {
    return this.finished.finally(l).then(() => {
    });
  }
  get animation() {
    return this._animation || (this.keyframeResolver?.resume(), yE()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(l) {
    this.animation.time = l;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(l) {
    this.animation.speed = l;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(l) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(l) : this.pendingTimeline = l, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function kv(a, l, o, r = 0, f = 1) {
  const d = Array.from(a).sort((v, g) => v.sortNodePosition(g)).indexOf(l), h = a.size, y = (h - 1) * r;
  return typeof o == "function" ? o(d, h) : f === 1 ? d * r : y - d * r;
}
const rg = 30, VE = (a) => !isNaN(parseFloat(a));
class wE {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(l, o = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (r) => {
      const f = Te.now();
      if (this.updatedAt !== f && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(r), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
        for (const d of this.dependents)
          d.dirty();
    }, this.hasAnimated = !1, this.setCurrent(l), this.owner = o.owner;
  }
  setCurrent(l) {
    this.current = l, this.updatedAt = Te.now(), this.canTrackVelocity === null && l !== void 0 && (this.canTrackVelocity = VE(this.current));
  }
  setPrevFrameValue(l = this.current) {
    this.prevFrameValue = l, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(l) {
    return this.on("change", l);
  }
  on(l, o) {
    this.events[l] || (this.events[l] = new Qf());
    const r = this.events[l].add(o);
    return l === "change" ? () => {
      r(), jt.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : r;
  }
  clearListeners() {
    for (const l in this.events)
      this.events[l].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(l, o) {
    this.passiveEffect = l, this.stopPassiveEffect = o;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(l) {
    this.passiveEffect ? this.passiveEffect(l, this.updateAndNotify) : this.updateAndNotify(l);
  }
  setWithVelocity(l, o, r) {
    this.set(o), this.prev = void 0, this.prevFrameValue = l, this.prevUpdatedAt = this.updatedAt - r;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(l, o = !0) {
    this.updateAndNotify(l), this.prev = l, this.prevUpdatedAt = this.prevFrameValue = void 0, o && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(l) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(l);
  }
  removeDependent(l) {
    this.dependents && this.dependents.delete(l);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const l = Te.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || l - this.updatedAt > rg)
      return 0;
    const o = Math.min(this.updatedAt - this.prevUpdatedAt, rg);
    return /* @__PURE__ */ gv(parseFloat(this.current) - parseFloat(this.prevFrameValue), o);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(l) {
    return this.stop(), new Promise((o) => {
      this.hasAnimated = !0, this.animation = l(o), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function Ja(a, l) {
  return new wE(a, l);
}
function Wv(a, l) {
  if (a?.inherit && l) {
    const { inherit: o, ...r } = a;
    return { ...l, ...r };
  }
  return a;
}
function th(a, l) {
  const o = a?.[l] ?? a?.default ?? a;
  return o !== a ? Wv(o, a) : o;
}
const jE = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, UE = (a) => ({
  type: "spring",
  stiffness: 550,
  damping: a === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), BE = {
  type: "keyframes",
  duration: 0.8
}, LE = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, HE = (a, { keyframes: l }) => l.length > 2 ? BE : ka.has(a) ? a.startsWith("scale") ? UE(l[1]) : jE : LE, YE = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed"
]);
function qE(a) {
  for (const l in a)
    if (!YE.has(l))
      return !0;
  return !1;
}
const eh = (a, l, o, r = {}, f, d) => (h) => {
  const y = th(r, a) || {}, S = y.delay || r.delay || 0;
  let { elapsed: v = 0 } = r;
  v = v - /* @__PURE__ */ He(S);
  const g = {
    keyframes: Array.isArray(o) ? o : [null, o],
    ease: "easeOut",
    velocity: l.getVelocity(),
    ...y,
    delay: -v,
    onUpdate: (b) => {
      l.set(b), y.onUpdate && y.onUpdate(b);
    },
    onComplete: () => {
      h(), y.onComplete && y.onComplete();
    },
    name: a,
    motionValue: l,
    element: d ? void 0 : f
  };
  qE(y) || Object.assign(g, HE(a, g)), g.duration && (g.duration = /* @__PURE__ */ He(g.duration)), g.repeatDelay && (g.repeatDelay = /* @__PURE__ */ He(g.repeatDelay)), g.from !== void 0 && (g.keyframes[0] = g.from);
  let p = !1;
  if ((g.type === !1 || g.duration === 0 && !g.repeatDelay) && (Of(g), g.delay === 0 && (p = !0)), (vi.instantAnimations || vi.skipAnimations || f?.shouldSkipAnimations || y.skipAnimations) && (p = !0, Of(g), g.delay = 0), g.allowFlatten = !y.type && !y.ease, p && !d && l.get() !== void 0) {
    const b = oo(g.keyframes, y);
    if (b !== void 0) {
      jt.update(() => {
        g.onUpdate(b), g.onComplete();
      });
      return;
    }
  }
  return y.isSync ? new to(g) : new _E(g);
}, GE = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function XE(a) {
  const l = GE.exec(a);
  if (!l)
    return [,];
  const [, o, r, f] = l;
  return [`--${o ?? r}`, f];
}
function Iv(a, l, o = 1) {
  const [r, f] = XE(a);
  if (!r)
    return;
  const d = window.getComputedStyle(l).getPropertyValue(r);
  if (d) {
    const h = d.trim();
    return dv(h) ? parseFloat(h) : h;
  }
  return Jf(f) ? Iv(f, l, o + 1) : f;
}
function cg(a) {
  const l = [{}, {}];
  return a?.values.forEach((o, r) => {
    l[0][r] = o.get(), l[1][r] = o.getVelocity();
  }), l;
}
function nh(a, l, o, r) {
  if (typeof l == "function") {
    const [f, d] = cg(r);
    l = l(o !== void 0 ? o : a.custom, f, d);
  }
  if (typeof l == "string" && (l = a.variants && a.variants[l]), typeof l == "function") {
    const [f, d] = cg(r);
    l = l(o !== void 0 ? o : a.custom, f, d);
  }
  return l;
}
function ki(a, l, o) {
  const r = a.getProps();
  return nh(r, l, o !== void 0 ? o : r.custom, a);
}
const $v = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Fa
]), Rf = (a) => Array.isArray(a);
function QE(a, l, o) {
  a.hasValue(l) ? a.getValue(l).set(o) : a.addValue(l, Ja(o));
}
function ZE(a) {
  return Rf(a) ? a[a.length - 1] || 0 : a;
}
function KE(a, l) {
  const o = ki(a, l);
  let { transitionEnd: r = {}, transition: f = {}, ...d } = o || {};
  d = { ...d, ...r };
  for (const h in d) {
    const y = ZE(d[h]);
    QE(a, h, y);
  }
}
const de = (a) => !!(a && a.getVelocity);
function JE(a) {
  return !!(de(a) && a.add);
}
function zf(a, l) {
  const o = a.getValue("willChange");
  if (JE(o))
    return o.add(l);
  if (!o && vi.WillChange) {
    const r = new vi.WillChange("auto");
    a.addValue("willChange", r), r.add(l);
  }
}
function ih(a) {
  return a.replace(/([A-Z])/g, (l) => `-${l.toLowerCase()}`);
}
const PE = "framerAppearId", t0 = "data-" + ih(PE);
function e0(a) {
  return a.props[t0];
}
function FE({ protectedKeys: a, needsAnimating: l }, o) {
  const r = a.hasOwnProperty(o) && l[o] !== !0;
  return l[o] = !1, r;
}
function n0(a, l, { delay: o = 0, transitionOverride: r, type: f } = {}) {
  let { transition: d, transitionEnd: h, ...y } = l;
  const S = a.getDefaultTransition();
  d = d ? Wv(d, S) : S;
  const v = d?.reduceMotion, g = d?.skipAnimations;
  r && (d = r);
  const p = [], b = f && a.animationState && a.animationState.getState()[f], _ = d?.path;
  _ && _.animateVisualElement(a, y, d, o, p);
  for (const N in y) {
    const U = a.getValue(N, a.latestValues[N] ?? null), j = y[N];
    if (j === void 0 || b && FE(b, N))
      continue;
    const H = {
      delay: o,
      ...th(d || {}, N)
    };
    g && (H.skipAnimations = !0);
    const G = U.get();
    if (G !== void 0 && !U.isAnimating() && !Array.isArray(j) && j === G && !H.velocity) {
      jt.update(() => U.set(j));
      continue;
    }
    let X = !1;
    if (window.MotionHandoffAnimation) {
      const $ = e0(a);
      if ($) {
        const Z = window.MotionHandoffAnimation($, N, jt);
        Z !== null && (H.startTime = Z, X = !0);
      }
    }
    zf(a, N);
    const J = v ?? a.shouldReduceMotion;
    U.start(eh(N, U, j, J && $v.has(N) ? { type: !1 } : H, a, X));
    const B = U.animation;
    B && p.push(B);
  }
  if (h) {
    const N = () => jt.update(() => {
      h && KE(a, h);
    });
    p.length ? Promise.all(p).then(N) : N();
  }
  return p;
}
function Nf(a, l, o = {}) {
  const r = ki(a, l, o.type === "exit" ? a.presenceContext?.custom : void 0);
  let { transition: f = a.getDefaultTransition() || {} } = r || {};
  o.transitionOverride && (f = o.transitionOverride);
  const d = r ? () => Promise.all(n0(a, r, o)) : () => Promise.resolve(), h = a.variantChildren && a.variantChildren.size ? (S = 0) => {
    const { delayChildren: v = 0, staggerChildren: g, staggerDirection: p } = f;
    return kE(a, l, S, v, g, p, o);
  } : () => Promise.resolve(), { when: y } = f;
  if (y) {
    const [S, v] = y === "beforeChildren" ? [d, h] : [h, d];
    return S().then(() => v());
  } else
    return Promise.all([d(), h(o.delay)]);
}
function kE(a, l, o = 0, r = 0, f = 0, d = 1, h) {
  const y = [];
  for (const S of a.variantChildren)
    S.notify("AnimationStart", l), y.push(Nf(S, l, {
      ...h,
      delay: o + (typeof r == "function" ? 0 : r) + kv(a.variantChildren, S, r, f, d)
    }).then(() => S.notify("AnimationComplete", l)));
  return Promise.all(y);
}
function WE(a, l, o = {}) {
  a.notify("AnimationStart", l);
  let r;
  if (Array.isArray(l)) {
    const f = l.map((d) => Nf(a, d, o));
    r = Promise.all(f);
  } else if (typeof l == "string")
    r = Nf(a, l, o);
  else {
    const f = typeof l == "function" ? ki(a, l, o.custom) : l;
    r = Promise.all(n0(a, f, o));
  }
  return r.then(() => {
    a.notify("AnimationComplete", l);
  });
}
const IE = {
  test: (a) => a === "auto",
  parse: (a) => a
}, i0 = (a) => (l) => l.test(a), a0 = [Pa, I, xn, qn, Ab, xb, IE], fg = (a) => a0.find(i0(a));
function $E(a) {
  return typeof a == "number" ? a === 0 : a !== null ? a === "none" || a === "0" || yv(a) : !0;
}
const tx = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function ex(a) {
  const [l, o] = a.slice(0, -1).split("(");
  if (l === "drop-shadow")
    return a;
  const [r] = o.match(Pf) || [];
  if (!r)
    return a;
  const f = o.replace(r, "");
  let d = tx.has(l) ? 1 : 0;
  return r !== o && (d *= 100), l + "(" + d + f + ")";
}
const nx = /\b([a-z-]*)\(.*?\)/gu, _f = {
  ...un,
  getAnimatableNone: (a) => {
    const l = a.match(nx);
    return l ? l.map(ex).join(" ") : a;
  }
}, Vf = {
  ...un,
  getAnimatableNone: (a) => {
    const l = un.parse(a);
    return un.createTransformer(a)(l.map((r) => typeof r == "number" ? 0 : typeof r == "object" ? { ...r, alpha: 1 } : r));
  }
}, hg = {
  ...Pa,
  transform: Math.round
}, ix = {
  rotate: qn,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: qn,
  rotateX: qn,
  rotateY: qn,
  rotateZ: qn,
  scale: Hu,
  scaleX: Hu,
  scaleY: Hu,
  scaleZ: Hu,
  skew: qn,
  skewX: qn,
  skewY: qn,
  distance: I,
  translateX: I,
  translateY: I,
  translateZ: I,
  x: I,
  y: I,
  z: I,
  perspective: I,
  transformPerspective: I,
  opacity: ts,
  originX: Ip,
  originY: Ip,
  originZ: I
}, eo = {
  // Border props
  borderWidth: I,
  borderTopWidth: I,
  borderRightWidth: I,
  borderBottomWidth: I,
  borderLeftWidth: I,
  borderRadius: I,
  borderTopLeftRadius: I,
  borderTopRightRadius: I,
  borderBottomRightRadius: I,
  borderBottomLeftRadius: I,
  // Positioning props
  width: I,
  maxWidth: I,
  height: I,
  maxHeight: I,
  top: I,
  right: I,
  bottom: I,
  left: I,
  inset: I,
  insetBlock: I,
  insetBlockStart: I,
  insetBlockEnd: I,
  insetInline: I,
  insetInlineStart: I,
  insetInlineEnd: I,
  // Spacing props
  padding: I,
  paddingTop: I,
  paddingRight: I,
  paddingBottom: I,
  paddingLeft: I,
  paddingBlock: I,
  paddingBlockStart: I,
  paddingBlockEnd: I,
  paddingInline: I,
  paddingInlineStart: I,
  paddingInlineEnd: I,
  margin: I,
  marginTop: I,
  marginRight: I,
  marginBottom: I,
  marginLeft: I,
  marginBlock: I,
  marginBlockStart: I,
  marginBlockEnd: I,
  marginInline: I,
  marginInlineStart: I,
  marginInlineEnd: I,
  // Typography
  fontSize: I,
  // Misc
  backgroundPositionX: I,
  backgroundPositionY: I,
  ...ix,
  zIndex: hg,
  // SVG
  fillOpacity: ts,
  strokeOpacity: ts,
  numOctaves: hg
}, ax = {
  ...eo,
  // Color props
  color: Ft,
  backgroundColor: Ft,
  outlineColor: Ft,
  fill: Ft,
  stroke: Ft,
  // Border props
  borderColor: Ft,
  borderTopColor: Ft,
  borderRightColor: Ft,
  borderBottomColor: Ft,
  borderLeftColor: Ft,
  filter: _f,
  WebkitFilter: _f,
  mask: Vf,
  WebkitMask: Vf
}, l0 = (a) => ax[a], lx = /* @__PURE__ */ new Set([_f, Vf]);
function s0(a, l) {
  let o = l0(a);
  return lx.has(o) || (o = un), o.getAnimatableNone ? o.getAnimatableNone(l) : void 0;
}
const sx = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function ux(a, l, o) {
  let r = 0, f;
  for (; r < a.length && !f; ) {
    const d = a[r];
    typeof d == "string" && !sx.has(d) && Ka(d).values.length && (f = a[r]), r++;
  }
  if (f && o)
    for (const d of l)
      a[d] = s0(o, f);
}
class ox extends $f {
  constructor(l, o, r, f, d) {
    super(l, o, r, f, d, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: l, element: o, name: r } = this;
    if (!o || !o.current)
      return;
    super.readKeyframes();
    for (let g = 0; g < l.length; g++) {
      let p = l[g];
      if (typeof p == "string" && (p = p.trim(), Jf(p))) {
        const b = Iv(p, o.current);
        b !== void 0 && (l[g] = b), g === l.length - 1 && (this.finalKeyframe = p);
      }
    }
    if (this.resolveNoneKeyframes(), !$v.has(r) || l.length !== 2)
      return;
    const [f, d] = l, h = fg(f), y = fg(d), S = Wp(f), v = Wp(d);
    if (S !== v && gi[r]) {
      this.needsMeasurement = !0;
      return;
    }
    if (h !== y)
      if (sg(h) && sg(y))
        for (let g = 0; g < l.length; g++) {
          const p = l[g];
          typeof p == "string" && (l[g] = parseFloat(p));
        }
      else gi[r] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: l, name: o } = this, r = [];
    for (let f = 0; f < l.length; f++)
      (l[f] === null || $E(l[f])) && r.push(f);
    r.length && ux(l, r, o);
  }
  measureInitialState() {
    const { element: l, unresolvedKeyframes: o, name: r } = this;
    if (!l || !l.current)
      return;
    r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = gi[r](l.measureViewportBox(), window.getComputedStyle(l.current)), o[0] = this.measuredOrigin;
    const f = o[o.length - 1];
    f !== void 0 && l.getValue(r, f).jump(f, !1);
  }
  measureEndState() {
    const { element: l, name: o, unresolvedKeyframes: r } = this;
    if (!l || !l.current)
      return;
    const f = l.getValue(o);
    f && f.jump(this.measuredOrigin, !1);
    const d = r.length - 1, h = r[d];
    r[d] = gi[o](l.measureViewportBox(), window.getComputedStyle(l.current)), h !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = h), this.removedTransforms?.length && this.removedTransforms.forEach(([y, S]) => {
      l.getValue(y).set(S);
    }), this.resolveNoneKeyframes();
  }
}
const ah = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function u0(a, l, o) {
  if (a == null)
    return [];
  if (a instanceof EventTarget)
    return [a];
  if (typeof a == "string") {
    let r = document;
    const f = o?.[a] ?? r.querySelectorAll(a);
    return f ? Array.from(f) : [];
  }
  return Array.from(a).filter((r) => r != null);
}
const wf = (a, l) => l && typeof a == "number" ? l.transform(a) : a;
function rx(a) {
  return mv(a) && "offsetHeight" in a && !("ownerSVGElement" in a);
}
const { schedule: lh } = /* @__PURE__ */ Ov(queueMicrotask, !1), sn = {
  x: !1,
  y: !1
};
function o0() {
  return sn.x || sn.y;
}
function cx(a) {
  return a === "x" || a === "y" ? sn[a] ? null : (sn[a] = !0, () => {
    sn[a] = !1;
  }) : sn.x || sn.y ? null : (sn.x = sn.y = !0, () => {
    sn.x = sn.y = !1;
  });
}
function r0(a, l) {
  const o = u0(a), r = new AbortController(), f = {
    passive: !0,
    ...l,
    signal: r.signal
  };
  return [o, f, () => r.abort()];
}
function fx(a) {
  return !(a.pointerType === "touch" || o0());
}
function hx(a, l, o = {}) {
  const [r, f, d] = r0(a, o);
  return r.forEach((h) => {
    let y = !1, S = !1, v;
    const g = () => {
      h.removeEventListener("pointerleave", N);
    }, p = (j) => {
      v && (v(j), v = void 0), g();
    }, b = (j) => {
      y = !1, window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), S && (S = !1, p(j));
    }, _ = () => {
      y = !0, window.addEventListener("pointerup", b, f), window.addEventListener("pointercancel", b, f);
    }, N = (j) => {
      if (j.pointerType !== "touch") {
        if (y) {
          S = !0;
          return;
        }
        p(j);
      }
    }, U = (j) => {
      if (!fx(j))
        return;
      S = !1;
      const H = l(h, j);
      typeof H == "function" && (v = H, h.addEventListener("pointerleave", N, f));
    };
    h.addEventListener("pointerenter", U, f), h.addEventListener("pointerdown", _, f);
  }), d;
}
const c0 = (a, l) => l ? a === l ? !0 : c0(a, l.parentElement) : !1, sh = (a) => a.pointerType === "mouse" ? typeof a.button != "number" || a.button <= 0 : a.isPrimary !== !1, dx = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function mx(a) {
  return dx.has(a.tagName) || a.isContentEditable === !0;
}
const yx = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function px(a) {
  return yx.has(a.tagName) || a.isContentEditable === !0;
}
const Xu = /* @__PURE__ */ new WeakSet();
function dg(a) {
  return (l) => {
    l.key === "Enter" && a(l);
  };
}
function uf(a, l) {
  a.dispatchEvent(new PointerEvent("pointer" + l, { isPrimary: !0, bubbles: !0 }));
}
const gx = (a, l) => {
  const o = a.currentTarget;
  if (!o)
    return;
  const r = dg(() => {
    if (Xu.has(o))
      return;
    uf(o, "down");
    const f = dg(() => {
      uf(o, "up");
    }), d = () => uf(o, "cancel");
    o.addEventListener("keyup", f, l), o.addEventListener("blur", d, l);
  });
  o.addEventListener("keydown", r, l), o.addEventListener("blur", () => o.removeEventListener("keydown", r), l);
};
function mg(a) {
  return sh(a) && !o0();
}
const yg = /* @__PURE__ */ new WeakSet();
function vx(a, l, o = {}) {
  const [r, f, d] = r0(a, o), h = (y) => {
    const S = y.currentTarget;
    if (!mg(y) || yg.has(y))
      return;
    Xu.add(S), o.stopPropagation && yg.add(y);
    const v = l(S, y), g = { ...f, capture: !0 }, p = (N, U) => {
      window.removeEventListener("pointerup", b, g), window.removeEventListener("pointercancel", _, g), Xu.has(S) && Xu.delete(S), mg(N) && typeof v == "function" && v(N, { success: U });
    }, b = (N) => {
      p(N, S === window || S === document || o.useGlobalTarget || c0(S, N.target));
    }, _ = (N) => {
      p(N, !1);
    };
    window.addEventListener("pointerup", b, g), window.addEventListener("pointercancel", _, g);
  };
  return r.forEach((y) => {
    (o.useGlobalTarget ? window : y).addEventListener("pointerdown", h, f), rx(y) && (y.addEventListener("focus", (v) => gx(v, f)), !mx(y) && !y.hasAttribute("tabindex") && (y.tabIndex = 0));
  }), d;
}
function uh(a) {
  return mv(a) && "ownerSVGElement" in a;
}
const Qu = /* @__PURE__ */ new WeakMap();
let Zu;
const f0 = (a, l, o) => (r, f) => f && f[0] ? f[0][a + "Size"] : uh(r) && "getBBox" in r ? r.getBBox()[l] : r[o], Sx = /* @__PURE__ */ f0("inline", "width", "offsetWidth"), Tx = /* @__PURE__ */ f0("block", "height", "offsetHeight");
function bx({ target: a, borderBoxSize: l }) {
  Qu.get(a)?.forEach((o) => {
    o(a, {
      get width() {
        return Sx(a, l);
      },
      get height() {
        return Tx(a, l);
      }
    });
  });
}
function Ex(a) {
  a.forEach(bx);
}
function xx() {
  typeof ResizeObserver > "u" || (Zu = new ResizeObserver(Ex));
}
function Ax(a, l) {
  Zu || xx();
  const o = u0(a);
  return o.forEach((r) => {
    let f = Qu.get(r);
    f || (f = /* @__PURE__ */ new Set(), Qu.set(r, f)), f.add(l), Zu?.observe(r);
  }), () => {
    o.forEach((r) => {
      const f = Qu.get(r);
      f?.delete(l), f?.size || Zu?.unobserve(r);
    });
  };
}
const Ku = /* @__PURE__ */ new Set();
let Qa;
function Mx() {
  Qa = () => {
    const a = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Ku.forEach((l) => l(a));
  }, window.addEventListener("resize", Qa);
}
function Dx(a) {
  return Ku.add(a), Qa || Mx(), () => {
    Ku.delete(a), !Ku.size && typeof Qa == "function" && (window.removeEventListener("resize", Qa), Qa = void 0);
  };
}
function pg(a, l) {
  return typeof a == "function" ? Dx(a) : Ax(a, l);
}
function Cx(a) {
  return uh(a) && a.tagName === "svg";
}
const Ox = [...a0, Ft, un], Rx = (a) => Ox.find(i0(a)), gg = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Za = () => ({
  x: gg(),
  y: gg()
}), vg = () => ({ min: 0, max: 0 }), It = () => ({
  x: vg(),
  y: vg()
}), zx = /* @__PURE__ */ new WeakMap();
function ro(a) {
  return a !== null && typeof a == "object" && typeof a.start == "function";
}
function es(a) {
  return typeof a == "string" || Array.isArray(a);
}
const oh = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], rh = ["initial", ...oh];
function co(a) {
  return ro(a.animate) || rh.some((l) => es(a[l]));
}
function h0(a) {
  return !!(co(a) || a.variants);
}
function Nx(a, l, o) {
  for (const r in l) {
    const f = l[r], d = o[r];
    if (de(f))
      a.addValue(r, f);
    else if (de(d))
      a.addValue(r, Ja(f, { owner: a }));
    else if (d !== f)
      if (a.hasValue(r)) {
        const h = a.getValue(r);
        h.liveStyle === !0 ? h.jump(f) : h.hasAnimated || h.set(f);
      } else {
        const h = a.getStaticValue(r);
        a.addValue(r, Ja(h !== void 0 ? h : f, { owner: a }));
      }
  }
  for (const r in o)
    l[r] === void 0 && a.removeValue(r);
  return l;
}
const no = { current: null }, ch = { current: !1 }, _x = typeof window < "u";
function d0() {
  if (ch.current = !0, !!_x)
    if (window.matchMedia) {
      const a = window.matchMedia("(prefers-reduced-motion)"), l = () => no.current = a.matches;
      a.addEventListener("change", l), l();
    } else
      no.current = !1;
}
const Sg = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let io = {};
function m0(a) {
  io = a;
}
function Vx() {
  return io;
}
class wx {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(l, o, r) {
    return {};
  }
  constructor({ parent: l, props: o, presenceContext: r, reducedMotionConfig: f, skipAnimations: d, blockInitialAnimation: h, visualState: y }, S = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = $f, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const _ = Te.now();
      this.renderScheduledAt < _ && (this.renderScheduledAt = _, jt.render(this.render, !1, !0));
    };
    const { latestValues: v, renderState: g } = y;
    this.latestValues = v, this.baseTarget = { ...v }, this.initialValues = o.initial ? { ...v } : {}, this.renderState = g, this.parent = l, this.props = o, this.presenceContext = r, this.depth = l ? l.depth + 1 : 0, this.reducedMotionConfig = f, this.skipAnimationsConfig = d, this.options = S, this.blockInitialAnimation = !!h, this.isControllingVariants = co(o), this.isVariantNode = h0(o), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(l && l.current);
    const { willChange: p, ...b } = this.scrapeMotionValuesFromProps(o, {}, this);
    for (const _ in b) {
      const N = b[_];
      v[_] !== void 0 && de(N) && N.set(v[_]);
    }
  }
  mount(l) {
    if (this.hasBeenMounted)
      for (const o in this.initialValues)
        this.values.get(o)?.jump(this.initialValues[o]), this.latestValues[o] = this.initialValues[o];
    this.current = l, zx.set(l, this), this.projection && !this.projection.instance && this.projection.mount(l), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((o, r) => this.bindToMotionValue(r, o)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (ch.current || d0(), this.shouldReduceMotion = no.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection && this.projection.unmount(), Si(this.notifyUpdate), Si(this.render), this.valueSubscriptions.forEach((l) => l()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
    for (const l in this.events)
      this.events[l].clear();
    for (const l in this.features) {
      const o = this.features[l];
      o && (o.unmount(), o.isMounted = !1);
    }
    this.current = null;
  }
  addChild(l) {
    this.children.add(l), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(l);
  }
  removeChild(l) {
    this.children.delete(l), this.enteringChildren && this.enteringChildren.delete(l);
  }
  bindToMotionValue(l, o) {
    if (this.valueSubscriptions.has(l) && this.valueSubscriptions.get(l)(), o.accelerate && Fv.has(l) && this.current instanceof HTMLElement) {
      const { factory: h, keyframes: y, times: S, ease: v, duration: g } = o.accelerate, p = new Jv({
        element: this.current,
        name: l,
        keyframes: y,
        times: S,
        ease: v,
        duration: /* @__PURE__ */ He(g)
      }), b = h(p);
      this.valueSubscriptions.set(l, () => {
        b(), p.cancel();
      });
      return;
    }
    const r = ka.has(l);
    r && this.onBindTransform && this.onBindTransform();
    const f = o.on("change", (h) => {
      this.latestValues[l] = h, this.props.onUpdate && jt.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let d;
    typeof window < "u" && window.MotionCheckAppearSync && (d = window.MotionCheckAppearSync(this, l, o)), this.valueSubscriptions.set(l, () => {
      f(), d && d();
    });
  }
  sortNodePosition(l) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== l.type ? 0 : this.sortInstanceNodePosition(this.current, l.current);
  }
  updateFeatures() {
    let l = "animation";
    for (l in io) {
      const o = io[l];
      if (!o)
        continue;
      const { isEnabled: r, Feature: f } = o;
      if (!this.features[l] && f && r(this.props) && (this.features[l] = new f(this)), this.features[l]) {
        const d = this.features[l];
        d.isMounted ? d.update() : (d.mount(), d.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : It();
  }
  getStaticValue(l) {
    return this.latestValues[l];
  }
  setStaticValue(l, o) {
    this.latestValues[l] = o;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(l, o) {
    (l.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = l, this.prevPresenceContext = this.presenceContext, this.presenceContext = o;
    for (let r = 0; r < Sg.length; r++) {
      const f = Sg[r];
      this.propEventSubscriptions[f] && (this.propEventSubscriptions[f](), delete this.propEventSubscriptions[f]);
      const d = "on" + f, h = l[d];
      h && (this.propEventSubscriptions[f] = this.on(f, h));
    }
    this.prevMotionValues = Nx(this, this.scrapeMotionValuesFromProps(l, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(l) {
    return this.props.variants ? this.props.variants[l] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(l) {
    const o = this.getClosestVariantNode();
    if (o)
      return o.variantChildren && o.variantChildren.add(l), () => o.variantChildren.delete(l);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(l, o) {
    const r = this.values.get(l);
    o !== r && (r && this.removeValue(l), this.bindToMotionValue(l, o), this.values.set(l, o), this.latestValues[l] = o.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(l) {
    this.values.delete(l);
    const o = this.valueSubscriptions.get(l);
    o && (o(), this.valueSubscriptions.delete(l)), delete this.latestValues[l], this.removeValueFromRenderState(l, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(l) {
    return this.values.has(l);
  }
  getValue(l, o) {
    if (this.props.values && this.props.values[l])
      return this.props.values[l];
    let r = this.values.get(l);
    return r === void 0 && o !== void 0 && (r = Ja(o === null ? void 0 : o, { owner: this }), this.addValue(l, r)), r;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(l, o) {
    let r = this.latestValues[l] !== void 0 || !this.current ? this.latestValues[l] : this.getBaseTargetFromProps(this.props, l) ?? this.readValueFromInstance(this.current, l, this.options);
    return r != null && (typeof r == "string" && (dv(r) || yv(r)) ? r = parseFloat(r) : !Rx(r) && un.test(o) && (r = s0(l, o)), this.setBaseTarget(l, de(r) ? r.get() : r)), de(r) ? r.get() : r;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(l, o) {
    this.baseTarget[l] = o;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(l) {
    const { initial: o } = this.props;
    let r;
    if (typeof o == "string" || typeof o == "object") {
      const d = nh(this.props, o, this.presenceContext?.custom);
      d && (r = d[l]);
    }
    if (o && r !== void 0)
      return r;
    const f = this.getBaseTargetFromProps(this.props, l);
    return f !== void 0 && !de(f) ? f : this.initialValues[l] !== void 0 && r === void 0 ? void 0 : this.baseTarget[l];
  }
  on(l, o) {
    return this.events[l] || (this.events[l] = new Qf()), this.events[l].add(o);
  }
  notify(l, ...o) {
    this.events[l] && this.events[l].notify(...o);
  }
  scheduleRenderMicrotask() {
    lh.render(this.render);
  }
}
class y0 extends wx {
  constructor() {
    super(...arguments), this.KeyframeResolver = ox;
  }
  sortInstanceNodePosition(l, o) {
    return l.compareDocumentPosition(o) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(l, o) {
    const r = l.style;
    return r ? r[o] : void 0;
  }
  removeValueFromRenderState(l, { vars: o, style: r }) {
    delete o[l], delete r[l];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: l } = this.props;
    de(l) && (this.childSubscription = l.on("change", (o) => {
      this.current && (this.current.textContent = `${o}`);
    }));
  }
}
class Ti {
  constructor(l) {
    this.isMounted = !1, this.node = l;
  }
  update() {
  }
}
function p0({ top: a, left: l, right: o, bottom: r }) {
  return {
    x: { min: l, max: o },
    y: { min: a, max: r }
  };
}
function jx({ x: a, y: l }) {
  return { top: l.min, right: a.max, bottom: l.max, left: a.min };
}
function Ux(a, l) {
  if (!l)
    return a;
  const o = l({ x: a.left, y: a.top }), r = l({ x: a.right, y: a.bottom });
  return {
    top: o.y,
    left: o.x,
    bottom: r.y,
    right: r.x
  };
}
function of(a) {
  return a === void 0 || a === 1;
}
function jf({ scale: a, scaleX: l, scaleY: o }) {
  return !of(a) || !of(l) || !of(o);
}
function Ki(a) {
  return jf(a) || g0(a) || a.z || a.rotate || a.rotateX || a.rotateY || a.skewX || a.skewY;
}
function g0(a) {
  return Tg(a.x) || Tg(a.y);
}
function Tg(a) {
  return a && a !== "0%";
}
function ao(a, l, o) {
  const r = a - o, f = l * r;
  return o + f;
}
function bg(a, l, o, r, f) {
  return f !== void 0 && (a = ao(a, f, r)), ao(a, o, r) + l;
}
function Uf(a, l = 0, o = 1, r, f) {
  a.min = bg(a.min, l, o, r, f), a.max = bg(a.max, l, o, r, f);
}
function v0(a, { x: l, y: o }) {
  Uf(a.x, l.translate, l.scale, l.originPoint), Uf(a.y, o.translate, o.scale, o.originPoint);
}
const Eg = 0.999999999999, xg = 1.0000000000001;
function Bx(a, l, o, r = !1) {
  const f = o.length;
  if (!f)
    return;
  l.x = l.y = 1;
  let d, h;
  for (let y = 0; y < f; y++) {
    d = o[y], h = d.projectionDelta;
    const { visualElement: S } = d.options;
    S && S.props.style && S.props.style.display === "contents" || (r && d.options.layoutScroll && d.scroll && d !== d.root && (En(a.x, -d.scroll.offset.x), En(a.y, -d.scroll.offset.y)), h && (l.x *= h.x.scale, l.y *= h.y.scale, v0(a, h)), r && Ki(d.latestValues) && Ju(a, d.latestValues, d.layout?.layoutBox));
  }
  l.x < xg && l.x > Eg && (l.x = 1), l.y < xg && l.y > Eg && (l.y = 1);
}
function En(a, l) {
  a.min += l, a.max += l;
}
function Ag(a, l, o, r, f = 0.5) {
  const d = wt(a.min, a.max, f);
  Uf(a, l, o, d, r);
}
function Mg(a, l) {
  return typeof a == "string" ? parseFloat(a) / 100 * (l.max - l.min) : a;
}
function Ju(a, l, o) {
  const r = o ?? a;
  Ag(a.x, Mg(l.x, r.x), l.scaleX, l.scale, l.originX), Ag(a.y, Mg(l.y, r.y), l.scaleY, l.scale, l.originY);
}
function S0(a, l) {
  return p0(Ux(a.getBoundingClientRect(), l));
}
function Lx(a, l, o) {
  const r = S0(a, o), { scroll: f } = l;
  return f && (En(r.x, f.offset.x), En(r.y, f.offset.y)), r;
}
const Hx = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Yx = Fa.length;
function qx(a, l, o) {
  let r = "", f = !0;
  for (let h = 0; h < Yx; h++) {
    const y = Fa[h], S = a[y];
    if (S === void 0)
      continue;
    let v = !0;
    if (typeof S == "number")
      v = S === (y.startsWith("scale") ? 1 : 0);
    else {
      const g = parseFloat(S);
      v = y.startsWith("scale") ? g === 1 : g === 0;
    }
    if (!v || o) {
      const g = wf(S, eo[y]);
      if (!v) {
        f = !1;
        const p = Hx[y] || y;
        r += `${p}(${g}) `;
      }
      o && (l[y] = g);
    }
  }
  const d = a.pathRotation;
  return d && (f = !1, r += `rotate(${wf(d, eo.pathRotation)}) `), r = r.trim(), o ? r = o(l, f ? "" : r) : f && (r = "none"), r;
}
function fh(a, l, o) {
  const { style: r, vars: f, transformOrigin: d } = a;
  let h = !1, y = !1;
  for (const S in l) {
    const v = l[S];
    if (ka.has(S)) {
      h = !0;
      continue;
    } else if (zv(S)) {
      f[S] = v;
      continue;
    } else {
      const g = wf(v, eo[S]);
      S.startsWith("origin") ? (y = !0, d[S] = g) : r[S] = g;
    }
  }
  if (l.transform || (h || o ? r.transform = qx(l, a.transform, o) : r.transform && (r.transform = "none")), y) {
    const { originX: S = "50%", originY: v = "50%", originZ: g = 0 } = d;
    r.transformOrigin = `${S} ${v} ${g}`;
  }
}
function T0(a, { style: l, vars: o }, r, f) {
  const d = a.style;
  let h;
  for (h in l)
    d[h] = l[h];
  f?.applyProjectionStyles(d, r);
  for (h in o)
    d.setProperty(h, o[h]);
}
function Dg(a, l) {
  return l.max === l.min ? 0 : a / (l.max - l.min) * 100;
}
const Jl = {
  correct: (a, l) => {
    if (!l.target)
      return a;
    if (typeof a == "string")
      if (I.test(a))
        a = parseFloat(a);
      else
        return a;
    const o = Dg(a, l.target.x), r = Dg(a, l.target.y);
    return `${o}% ${r}%`;
  }
}, Gx = {
  correct: (a, { treeScale: l, projectionDelta: o }) => {
    const r = a, f = un.parse(a);
    if (f.length > 5)
      return r;
    const d = un.createTransformer(a), h = typeof f[0] != "number" ? 1 : 0, y = o.x.scale * l.x, S = o.y.scale * l.y;
    f[0 + h] /= y, f[1 + h] /= S;
    const v = wt(y, S, 0.5);
    return typeof f[2 + h] == "number" && (f[2 + h] /= v), typeof f[3 + h] == "number" && (f[3 + h] /= v), d(f);
  }
}, Bf = {
  borderRadius: {
    ...Jl,
    applyTo: [...ah]
  },
  borderTopLeftRadius: Jl,
  borderTopRightRadius: Jl,
  borderBottomLeftRadius: Jl,
  borderBottomRightRadius: Jl,
  boxShadow: Gx
};
function b0(a, { layout: l, layoutId: o }) {
  return ka.has(a) || a.startsWith("origin") || (l || o !== void 0) && (!!Bf[a] || a === "opacity");
}
function hh(a, l, o) {
  const r = a.style, f = l?.style, d = {};
  if (!r)
    return d;
  for (const h in r)
    (de(r[h]) || f && de(f[h]) || b0(h, a) || o?.getValue(h)?.liveStyle !== void 0) && (d[h] = r[h]);
  return d;
}
function Xx(a) {
  return window.getComputedStyle(a);
}
class Qx extends y0 {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = T0;
  }
  mount(l) {
    uo(!!l.style), super.mount(l);
  }
  readValueFromInstance(l, o) {
    if (ka.has(o))
      return this.projection?.isProjecting ? xf(o) : cE(l, o);
    {
      const r = Xx(l), f = (zv(o) ? r.getPropertyValue(o) : r[o]) || 0;
      return typeof f == "string" ? f.trim() : f;
    }
  }
  measureInstanceViewportBox(l, { transformPagePoint: o }) {
    return S0(l, o);
  }
  build(l, o, r) {
    fh(l, o, r.transformTemplate);
  }
  scrapeMotionValuesFromProps(l, o, r) {
    return hh(l, o, r);
  }
}
const Zx = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Kx = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Jx(a, l, o = 1, r = 0, f = !0) {
  a.pathLength = 1;
  const d = f ? Zx : Kx;
  a[d.offset] = `${-r}`, a[d.array] = `${l} ${o}`;
}
const Px = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function E0(a, {
  attrX: l,
  attrY: o,
  attrScale: r,
  pathLength: f,
  pathSpacing: d = 1,
  pathOffset: h = 0,
  // This is object creation, which we try to avoid per-frame.
  ...y
}, S, v, g) {
  if (fh(a, y, v), S) {
    a.style.viewBox && (a.attrs.viewBox = a.style.viewBox);
    return;
  }
  a.attrs = a.style, a.style = {};
  const { attrs: p, style: b } = a;
  p.transform && (b.transform = p.transform, delete p.transform), (b.transform || p.transformOrigin) && (b.transformOrigin = p.transformOrigin ?? "50% 50%", delete p.transformOrigin), b.transform && (b.transformBox = g?.transformBox ?? "fill-box", delete p.transformBox);
  for (const _ of Px)
    p[_] !== void 0 && (b[_] = p[_], delete p[_]);
  l !== void 0 && (p.x = l), o !== void 0 && (p.y = o), r !== void 0 && (p.scale = r), f !== void 0 && Jx(p, f, d, h, !1);
}
const x0 = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]), A0 = (a) => typeof a == "string" && a.toLowerCase() === "svg";
function Fx(a, l, o, r) {
  T0(a, l, void 0, r);
  for (const f in l.attrs)
    a.setAttribute(x0.has(f) ? f : ih(f), l.attrs[f]);
}
function M0(a, l, o) {
  const r = hh(a, l, o);
  for (const f in a)
    if (de(a[f]) || de(l[f])) {
      const d = Fa.indexOf(f) !== -1 ? "attr" + f.charAt(0).toUpperCase() + f.substring(1) : f;
      r[d] = a[f];
    }
  return r;
}
class kx extends y0 {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = It;
  }
  getBaseTargetFromProps(l, o) {
    return l[o];
  }
  readValueFromInstance(l, o) {
    if (ka.has(o)) {
      const r = l0(o);
      return r && r.default || 0;
    }
    return o = x0.has(o) ? o : ih(o), l.getAttribute(o);
  }
  scrapeMotionValuesFromProps(l, o, r) {
    return M0(l, o, r);
  }
  build(l, o, r) {
    E0(l, o, this.isSVGTag, r.transformTemplate, r.style);
  }
  renderInstance(l, o, r, f) {
    Fx(l, o, r, f);
  }
  mount(l) {
    this.isSVGTag = A0(l.tagName), super.mount(l);
  }
}
const Wx = rh.length;
function D0(a) {
  if (!a)
    return;
  if (!a.isControllingVariants) {
    const o = a.parent ? D0(a.parent) || {} : {};
    return a.props.initial !== void 0 && (o.initial = a.props.initial), o;
  }
  const l = {};
  for (let o = 0; o < Wx; o++) {
    const r = rh[o], f = a.props[r];
    (es(f) || f === !1) && (l[r] = f);
  }
  return l;
}
function C0(a, l) {
  if (!Array.isArray(l))
    return !1;
  const o = l.length;
  if (o !== a.length)
    return !1;
  for (let r = 0; r < o; r++)
    if (l[r] !== a[r])
      return !1;
  return !0;
}
const Ix = [...oh].reverse(), $x = oh.length;
function tA(a) {
  return (l) => Promise.all(l.map(({ animation: o, options: r }) => WE(a, o, r)));
}
function eA(a) {
  let l = tA(a), o = Cg(), r = !0, f = !1;
  const d = (v) => (g, p) => {
    const b = ki(a, p, v === "exit" ? a.presenceContext?.custom : void 0);
    if (b) {
      const { transition: _, transitionEnd: N, ...U } = b;
      g = { ...g, ...U, ...N };
    }
    return g;
  };
  function h(v) {
    l = v(a);
  }
  function y(v) {
    const { props: g } = a, p = D0(a.parent) || {}, b = [], _ = /* @__PURE__ */ new Set();
    let N = {}, U = 1 / 0;
    for (let H = 0; H < $x; H++) {
      const G = Ix[H], X = o[G], J = g[G] !== void 0 ? g[G] : p[G], B = es(J), $ = G === v ? X.isActive : null;
      $ === !1 && (U = H);
      let Z = J === p[G] && J !== g[G] && B;
      if (Z && (r || f) && a.manuallyAnimateOnMount && (Z = !1), X.protectedKeys = { ...N }, // If it isn't active and hasn't *just* been set as inactive
      !X.isActive && $ === null || // If we didn't and don't have any defined prop for this animation type
      !J && !X.prevProp || // Or if the prop doesn't define an animation
      ro(J) || typeof J == "boolean")
        continue;
      if (G === "exit" && X.isActive && $ !== !0) {
        X.prevResolvedValues && (N = {
          ...N,
          ...X.prevResolvedValues
        });
        continue;
      }
      const q = nA(X.prevProp, J);
      let mt = q || // If we're making this variant active, we want to always make it active
      G === v && X.isActive && !Z && B || // If we removed a higher-priority variant (i is in reverse order)
      H > U && B, F = !1;
      const vt = Array.isArray(J) ? J : [J];
      let Mt = vt.reduce(d(G), {});
      $ === !1 && (Mt = {});
      const { prevResolvedValues: kt = {} } = X, ot = {
        ...kt,
        ...Mt
      }, rt = (k) => {
        mt = !0, _.has(k) && (F = !0, _.delete(k)), X.needsAnimating[k] = !0;
        const ht = a.getValue(k);
        ht && (ht.liveStyle = !1);
      };
      for (const k in ot) {
        const ht = Mt[k], yt = kt[k];
        if (N.hasOwnProperty(k))
          continue;
        let $t = !1;
        Rf(ht) && Rf(yt) ? $t = !C0(ht, yt) || q : $t = ht !== yt, $t ? ht != null ? rt(k) : _.add(k) : ht !== void 0 && _.has(k) ? rt(k) : X.protectedKeys[k] = !0;
      }
      X.prevProp = J, X.prevResolvedValues = Mt, X.isActive && (N = { ...N, ...Mt }), (r || f) && a.blockInitialAnimation && (mt = !1);
      const Y = Z && q;
      mt && (!Y || F) && b.push(...vt.map((k) => {
        const ht = { type: G };
        if (typeof k == "string" && (r || f) && !Y && a.manuallyAnimateOnMount && a.parent) {
          const { parent: yt } = a, $t = ki(yt, k);
          if (yt.enteringChildren && $t) {
            const { delayChildren: We } = $t.transition || {};
            ht.delay = kv(yt.enteringChildren, a, We);
          }
        }
        return {
          animation: k,
          options: ht
        };
      }));
    }
    if (_.size) {
      const H = {};
      if (typeof g.initial != "boolean") {
        const G = ki(a, Array.isArray(g.initial) ? g.initial[0] : g.initial);
        G && G.transition && (H.transition = G.transition);
      }
      _.forEach((G) => {
        const X = a.getBaseTarget(G), J = a.getValue(G);
        J && (J.liveStyle = !0), H[G] = X ?? null;
      }), b.push({ animation: H });
    }
    let j = !!b.length;
    return r && (g.initial === !1 || g.initial === g.animate) && !a.manuallyAnimateOnMount && (j = !1), r = !1, f = !1, j ? l(b) : Promise.resolve();
  }
  function S(v, g) {
    if (o[v].isActive === g)
      return Promise.resolve();
    a.variantChildren?.forEach((b) => b.animationState?.setActive(v, g)), o[v].isActive = g;
    const p = y(v);
    for (const b in o)
      o[b].protectedKeys = {};
    return p;
  }
  return {
    animateChanges: y,
    setActive: S,
    setAnimateFunction: h,
    getState: () => o,
    reset: () => {
      o = Cg(), f = !0;
    }
  };
}
function nA(a, l) {
  return typeof l == "string" ? l !== a : Array.isArray(l) ? !C0(l, a) : !1;
}
function Zi(a = !1) {
  return {
    isActive: a,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Cg() {
  return {
    animate: Zi(!0),
    whileInView: Zi(),
    whileHover: Zi(),
    whileTap: Zi(),
    whileDrag: Zi(),
    whileFocus: Zi(),
    exit: Zi()
  };
}
function Lf(a, l) {
  a.min = l.min, a.max = l.max;
}
function ln(a, l) {
  Lf(a.x, l.x), Lf(a.y, l.y);
}
function Og(a, l) {
  a.translate = l.translate, a.scale = l.scale, a.originPoint = l.originPoint, a.origin = l.origin;
}
const O0 = 1e-4, iA = 1 - O0, aA = 1 + O0, R0 = 0.01, lA = 0 - R0, sA = 0 + R0;
function be(a) {
  return a.max - a.min;
}
function uA(a, l, o) {
  return Math.abs(a - l) <= o;
}
function Rg(a, l, o, r = 0.5) {
  a.origin = r, a.originPoint = wt(l.min, l.max, a.origin), a.scale = be(o) / be(l), a.translate = wt(o.min, o.max, a.origin) - a.originPoint, (a.scale >= iA && a.scale <= aA || isNaN(a.scale)) && (a.scale = 1), (a.translate >= lA && a.translate <= sA || isNaN(a.translate)) && (a.translate = 0);
}
function Wl(a, l, o, r) {
  Rg(a.x, l.x, o.x, r ? r.originX : void 0), Rg(a.y, l.y, o.y, r ? r.originY : void 0);
}
function zg(a, l, o, r = 0) {
  const f = r ? wt(o.min, o.max, r) : o.min;
  a.min = f + l.min, a.max = a.min + be(l);
}
function oA(a, l, o, r) {
  zg(a.x, l.x, o.x, r?.x), zg(a.y, l.y, o.y, r?.y);
}
function Ng(a, l, o, r = 0) {
  const f = r ? wt(o.min, o.max, r) : o.min;
  a.min = l.min - f, a.max = a.min + be(l);
}
function lo(a, l, o, r) {
  Ng(a.x, l.x, o.x, r?.x), Ng(a.y, l.y, o.y, r?.y);
}
function _g(a, l, o, r, f) {
  return a -= l, a = ao(a, 1 / o, r), f !== void 0 && (a = ao(a, 1 / f, r)), a;
}
function rA(a, l = 0, o = 1, r = 0.5, f, d = a, h = a) {
  if (xn.test(l) && (l = parseFloat(l), l = wt(h.min, h.max, l / 100) - h.min), typeof l != "number")
    return;
  let y = wt(d.min, d.max, r);
  a === d && (y -= l), a.min = _g(a.min, l, o, y, f), a.max = _g(a.max, l, o, y, f);
}
function Vg(a, l, [o, r, f], d, h) {
  rA(a, l[o], l[r], l[f], l.scale, d, h);
}
const cA = ["x", "scaleX", "originX"], fA = ["y", "scaleY", "originY"];
function wg(a, l, o, r) {
  Vg(a.x, l, cA, o ? o.x : void 0, r ? r.x : void 0), Vg(a.y, l, fA, o ? o.y : void 0, r ? r.y : void 0);
}
function jg(a) {
  return a.translate === 0 && a.scale === 1;
}
function z0(a) {
  return jg(a.x) && jg(a.y);
}
function Ug(a, l) {
  return a.min === l.min && a.max === l.max;
}
function hA(a, l) {
  return Ug(a.x, l.x) && Ug(a.y, l.y);
}
function Bg(a, l) {
  return Math.round(a.min) === Math.round(l.min) && Math.round(a.max) === Math.round(l.max);
}
function N0(a, l) {
  return Bg(a.x, l.x) && Bg(a.y, l.y);
}
function Lg(a) {
  return be(a.x) / be(a.y);
}
function Hg(a, l) {
  return a.translate === l.translate && a.scale === l.scale && a.originPoint === l.originPoint;
}
function bn(a) {
  return [a("x"), a("y")];
}
function dA(a, l, o) {
  let r = "";
  const f = a.x.translate / l.x, d = a.y.translate / l.y, h = o?.z || 0;
  if ((f || d || h) && (r = `translate3d(${f}px, ${d}px, ${h}px) `), (l.x !== 1 || l.y !== 1) && (r += `scale(${1 / l.x}, ${1 / l.y}) `), o) {
    const { transformPerspective: v, rotate: g, pathRotation: p, rotateX: b, rotateY: _, skewX: N, skewY: U } = o;
    v && (r = `perspective(${v}px) ${r}`), g && (r += `rotate(${g}deg) `), p && (r += `rotate(${p}deg) `), b && (r += `rotateX(${b}deg) `), _ && (r += `rotateY(${_}deg) `), N && (r += `skewX(${N}deg) `), U && (r += `skewY(${U}deg) `);
  }
  const y = a.x.scale * l.x, S = a.y.scale * l.y;
  return (y !== 1 || S !== 1) && (r += `scale(${y}, ${S})`), r || "none";
}
const mA = ah.length, Yg = (a) => typeof a == "string" ? parseFloat(a) : a, qg = (a) => typeof a == "number" || I.test(a);
function yA(a, l, o, r, f, d) {
  f ? (a.opacity = wt(0, o.opacity ?? 1, pA(r)), a.opacityExit = wt(l.opacity ?? 1, 0, gA(r))) : d && (a.opacity = wt(l.opacity ?? 1, o.opacity ?? 1, r));
  for (let h = 0; h < mA; h++) {
    const y = ah[h];
    let S = Gg(l, y), v = Gg(o, y);
    if (S === void 0 && v === void 0)
      continue;
    S || (S = 0), v || (v = 0), S === 0 || v === 0 || qg(S) === qg(v) ? (a[y] = Math.max(wt(Yg(S), Yg(v), r), 0), (xn.test(v) || xn.test(S)) && (a[y] += "%")) : a[y] = v;
  }
  (l.rotate || o.rotate) && (a.rotate = wt(l.rotate || 0, o.rotate || 0, r));
}
function Gg(a, l) {
  return a[l] !== void 0 ? a[l] : a.borderRadius;
}
const pA = /* @__PURE__ */ _0(0, 0.5, Av), gA = /* @__PURE__ */ _0(0.5, 0.95, ke);
function _0(a, l, o) {
  return (r) => r < a ? 0 : r > l ? 1 : o(/* @__PURE__ */ $l(a, l, r));
}
function vA(a, l, o) {
  const r = de(a) ? a : Ja(a);
  return r.start(eh("", r, l, o)), r.animation;
}
function ns(a, l, o, r = { passive: !0 }) {
  return a.addEventListener(l, o, r), () => a.removeEventListener(l, o, r);
}
const SA = (a, l) => a.depth - l.depth;
class TA {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(l) {
    Xf(this.children, l), this.isDirty = !0;
  }
  remove(l) {
    ku(this.children, l), this.isDirty = !0;
  }
  forEach(l) {
    this.isDirty && this.children.sort(SA), this.isDirty = !1, this.children.forEach(l);
  }
}
function bA(a, l) {
  const o = Te.now(), r = ({ timestamp: f }) => {
    const d = f - o;
    d >= l && (Si(r), a(d - l));
  };
  return jt.setup(r, !0), () => Si(r);
}
function Pu(a) {
  return de(a) ? a.get() : a;
}
class EA {
  constructor() {
    this.members = [];
  }
  add(l) {
    Xf(this.members, l);
    for (let o = this.members.length - 1; o >= 0; o--) {
      const r = this.members[o];
      if (r === l || r === this.lead || r === this.prevLead)
        continue;
      const f = r.instance;
      (!f || f.isConnected === !1) && !r.snapshot && (ku(this.members, r), r.unmount());
    }
    l.scheduleRender();
  }
  remove(l) {
    if (ku(this.members, l), l === this.prevLead && (this.prevLead = void 0), l === this.lead) {
      const o = this.members[this.members.length - 1];
      o && this.promote(o);
    }
  }
  relegate(l) {
    for (let o = this.members.indexOf(l) - 1; o >= 0; o--) {
      const r = this.members[o];
      if (r.isPresent !== !1 && r.instance?.isConnected !== !1)
        return this.promote(r), !0;
    }
    return !1;
  }
  promote(l, o) {
    const r = this.lead;
    if (l !== r && (this.prevLead = r, this.lead = l, l.show(), r)) {
      r.updateSnapshot(), l.scheduleRender();
      const { layoutDependency: f } = r.options, { layoutDependency: d } = l.options;
      (f === void 0 || f !== d) && (l.resumeFrom = r, o && (r.preserveOpacity = !0), r.snapshot && (l.snapshot = r.snapshot, l.snapshot.latestValues = r.animationValues || r.latestValues), l.root?.isUpdating && (l.isLayoutDirty = !0)), l.options.crossfade === !1 && r.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((l) => {
      l.options.onExitComplete?.(), l.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((l) => l.instance && l.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
const Fu = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, rf = ["", "X", "Y", "Z"], xA = 1e3;
let AA = 0;
function cf(a, l, o, r) {
  const { latestValues: f } = l;
  f[a] && (o[a] = f[a], l.setStaticValue(a, 0), r && (r[a] = 0));
}
function V0(a) {
  if (a.hasCheckedOptimisedAppear = !0, a.root === a)
    return;
  const { visualElement: l } = a.options;
  if (!l)
    return;
  const o = e0(l);
  if (window.MotionHasOptimisedAnimation(o, "transform")) {
    const { layout: f, layoutId: d } = a.options;
    window.MotionCancelOptimisedAnimation(o, "transform", jt, !(f || d));
  }
  const { parent: r } = a;
  r && !r.hasCheckedOptimisedAppear && V0(r);
}
function w0({ attachResizeListener: a, defaultParent: l, measureScroll: o, checkIsScrollRoot: r, resetTransform: f }) {
  return class {
    constructor(h = {}, y = l?.()) {
      this.id = AA++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(CA), this.nodes.forEach(VA), this.nodes.forEach(wA), this.nodes.forEach(OA);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = h, this.root = y ? y.root || y : this, this.path = y ? [...y.path, y] : [], this.parent = y, this.depth = y ? y.depth + 1 : 0;
      for (let S = 0; S < this.path.length; S++)
        this.path[S].shouldResetTransform = !0;
      this.root === this && (this.nodes = new TA());
    }
    addEventListener(h, y) {
      return this.eventHandlers.has(h) || this.eventHandlers.set(h, new Qf()), this.eventHandlers.get(h).add(y);
    }
    notifyListeners(h, ...y) {
      const S = this.eventHandlers.get(h);
      S && S.notify(...y);
    }
    hasListeners(h) {
      return this.eventHandlers.has(h);
    }
    /**
     * Lifecycles
     */
    mount(h) {
      if (this.instance)
        return;
      this.isSVG = uh(h) && !Cx(h), this.instance = h;
      const { layoutId: y, layout: S, visualElement: v } = this.options;
      if (v && !v.current && v.mount(h), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (S || y) && (this.isLayoutDirty = !0), a) {
        let g, p = 0;
        const b = () => this.root.updateBlockedByResize = !1;
        jt.read(() => {
          p = window.innerWidth;
        }), a(h, () => {
          const _ = window.innerWidth;
          _ !== p && (p = _, this.root.updateBlockedByResize = !0, g && g(), g = bA(b, 250), Fu.hasAnimatedSinceResize && (Fu.hasAnimatedSinceResize = !1, this.nodes.forEach(Zg)));
        });
      }
      y && this.root.registerSharedNode(y, this), this.options.animate !== !1 && v && (y || S) && this.addEventListener("didUpdate", ({ delta: g, hasLayoutChanged: p, hasRelativeLayoutChanged: b, layout: _ }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const N = this.options.transition || v.getDefaultTransition() || HA, { onLayoutAnimationStart: U, onLayoutAnimationComplete: j } = v.getProps(), H = !this.targetLayout || !N0(this.targetLayout, _), G = !p && b;
        if (this.options.layoutRoot || this.resumeFrom || G || p && (H || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const X = {
            ...th(N, "layout"),
            onPlay: U,
            onComplete: j
          };
          (v.shouldReduceMotion || this.options.layoutRoot) && (X.delay = 0, X.type = !1), this.startAnimation(X), this.setAnimationOrigin(g, G, X.path);
        } else
          p || Zg(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = _;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const h = this.getStack();
      h && h.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Si(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(jA), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: h } = this.options;
      return h && h.getProps().transformTemplate;
    }
    willUpdate(h = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && V0(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let g = 0; g < this.path.length; g++) {
        const p = this.path[g];
        p.shouldResetTransform = !0, (typeof p.latestValues.x == "string" || typeof p.latestValues.y == "string") && (p.isLayoutDirty = !0), p.updateScroll("snapshot"), p.options.layoutRoot && p.willUpdate(!1);
      }
      const { layoutId: y, layout: S } = this.options;
      if (y === void 0 && !S)
        return;
      const v = this.getTransformTemplate();
      this.prevTransformTemplateValue = v ? v(this.latestValues, "") : void 0, this.updateSnapshot(), h && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const S = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), S && this.nodes.forEach(zA), this.nodes.forEach(Xg);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Qg);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(NA), this.nodes.forEach(_A), this.nodes.forEach(MA), this.nodes.forEach(DA)) : this.nodes.forEach(Qg), this.clearAllSnapshots();
      const y = Te.now();
      he.delta = An(0, 1e3 / 60, y - he.timestamp), he.timestamp = y, he.isProcessing = !0, tf.update.process(he), tf.preRender.process(he), tf.render.process(he), he.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, lh.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(RA), this.sharedNodes.forEach(UA);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, jt.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      jt.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !be(this.snapshot.measuredBox.x) && !be(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let S = 0; S < this.path.length; S++)
          this.path[S].updateScroll();
      const h = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = It()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: y } = this.options;
      y && y.notify("LayoutMeasure", this.layout.layoutBox, h ? h.layoutBox : void 0);
    }
    updateScroll(h = "measure") {
      let y = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === h && (y = !1), y && this.instance) {
        const S = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: h,
          isRoot: S,
          offset: o(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : S
        };
      }
    }
    resetTransform() {
      if (!f)
        return;
      const h = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, y = this.projectionDelta && !z0(this.projectionDelta), S = this.getTransformTemplate(), v = S ? S(this.latestValues, "") : void 0, g = v !== this.prevTransformTemplateValue;
      h && this.instance && (y || Ki(this.latestValues) || g) && (f(this.instance, v), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(h = !0) {
      const y = this.measurePageBox();
      let S = this.removeElementScroll(y);
      return h && (S = this.removeTransform(S)), YA(S), {
        animationId: this.root.animationId,
        measuredBox: y,
        layoutBox: S,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      const { visualElement: h } = this.options;
      if (!h)
        return It();
      const y = h.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(qA))) {
        const { scroll: v } = this.root;
        v && (En(y.x, v.offset.x), En(y.y, v.offset.y));
      }
      return y;
    }
    removeElementScroll(h) {
      const y = It();
      if (ln(y, h), this.scroll?.wasRoot)
        return y;
      for (let S = 0; S < this.path.length; S++) {
        const v = this.path[S], { scroll: g, options: p } = v;
        v !== this.root && g && p.layoutScroll && (g.wasRoot && ln(y, h), En(y.x, g.offset.x), En(y.y, g.offset.y));
      }
      return y;
    }
    applyTransform(h, y = !1, S) {
      const v = S || It();
      ln(v, h);
      for (let g = 0; g < this.path.length; g++) {
        const p = this.path[g];
        !y && p.options.layoutScroll && p.scroll && p !== p.root && (En(v.x, -p.scroll.offset.x), En(v.y, -p.scroll.offset.y)), Ki(p.latestValues) && Ju(v, p.latestValues, p.layout?.layoutBox);
      }
      return Ki(this.latestValues) && Ju(v, this.latestValues, this.layout?.layoutBox), v;
    }
    removeTransform(h) {
      const y = It();
      ln(y, h);
      for (let S = 0; S < this.path.length; S++) {
        const v = this.path[S];
        if (!Ki(v.latestValues))
          continue;
        let g;
        v.instance && (jf(v.latestValues) && v.updateSnapshot(), g = It(), ln(g, v.measurePageBox())), wg(y, v.latestValues, v.snapshot?.layoutBox, g);
      }
      return Ki(this.latestValues) && wg(y, this.latestValues), y;
    }
    setTargetDelta(h) {
      this.targetDelta = h, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(h) {
      this.options = {
        ...this.options,
        ...h,
        crossfade: h.crossfade !== void 0 ? h.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== he.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(h = !1) {
      const y = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = y.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = y.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = y.isSharedProjectionDirty);
      const S = !!this.resumingFrom || this !== y;
      if (!(h || S && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: g, layoutId: p } = this.options;
      if (!this.layout || !(g || p))
        return;
      this.resolvedRelativeTargetAt = he.timestamp;
      const b = this.getClosestProjectingParent();
      b && this.linkedParentVersion !== b.layoutVersion && !b.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && b && b.layout ? this.createRelativeTarget(b, this.layout.layoutBox, b.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = It(), this.targetWithTransforms = It()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), oA(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : ln(this.target, this.layout.layoutBox), v0(this.target, this.targetDelta)) : ln(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && b && !!b.resumingFrom == !!this.resumingFrom && !b.options.layoutScroll && b.target && this.animationProgress !== 1 ? this.createRelativeTarget(b, this.target, b.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || jf(this.parent.latestValues) || g0(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(h, y, S) {
      this.relativeParent = h, this.linkedParentVersion = h.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = It(), this.relativeTargetOrigin = It(), lo(this.relativeTargetOrigin, y, S, this.options.layoutAnchor || void 0), ln(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const h = this.getLead(), y = !!this.resumingFrom || this !== h;
      let S = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (S = !1), y && (this.isSharedProjectionDirty || this.isTransformDirty) && (S = !1), this.resolvedRelativeTargetAt === he.timestamp && (S = !1), S)
        return;
      const { layout: v, layoutId: g } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(v || g))
        return;
      ln(this.layoutCorrected, this.layout.layoutBox);
      const p = this.treeScale.x, b = this.treeScale.y;
      Bx(this.layoutCorrected, this.treeScale, this.path, y), h.layout && !h.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (h.target = h.layout.layoutBox, h.targetWithTransforms = It());
      const { target: _ } = h;
      if (!_) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Og(this.prevProjectionDelta.x, this.projectionDelta.x), Og(this.prevProjectionDelta.y, this.projectionDelta.y)), Wl(this.projectionDelta, this.layoutCorrected, _, this.latestValues), (this.treeScale.x !== p || this.treeScale.y !== b || !Hg(this.projectionDelta.x, this.prevProjectionDelta.x) || !Hg(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", _));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(h = !0) {
      if (this.options.visualElement?.scheduleRender(), h) {
        const y = this.getStack();
        y && y.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Za(), this.projectionDelta = Za(), this.projectionDeltaWithTransform = Za();
    }
    setAnimationOrigin(h, y = !1, S) {
      const v = this.snapshot, g = v ? v.latestValues : {}, p = { ...this.latestValues }, b = Za();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !y;
      const _ = It(), N = v ? v.source : void 0, U = this.layout ? this.layout.source : void 0, j = N !== U, H = this.getStack(), G = !H || H.members.length <= 1, X = !!(j && !G && this.options.crossfade === !0 && !this.path.some(LA));
      this.animationProgress = 0;
      let J;
      const B = S?.interpolateProjection(h);
      this.mixTargetDelta = ($) => {
        const Z = $ / 1e3, q = B?.(Z);
        q ? (b.x.translate = q.x, b.x.scale = wt(h.x.scale, 1, Z), b.x.origin = h.x.origin, b.x.originPoint = h.x.originPoint, b.y.translate = q.y, b.y.scale = wt(h.y.scale, 1, Z), b.y.origin = h.y.origin, b.y.originPoint = h.y.originPoint) : (Kg(b.x, h.x, Z), Kg(b.y, h.y, Z)), this.setTargetDelta(b), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (lo(_, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), BA(this.relativeTarget, this.relativeTargetOrigin, _, Z), J && hA(this.relativeTarget, J) && (this.isProjectionDirty = !1), J || (J = It()), ln(J, this.relativeTarget)), j && (this.animationValues = p, yA(p, g, this.latestValues, Z, X, G)), q && q.rotate !== void 0 && (this.animationValues || (this.animationValues = p), this.animationValues.pathRotation = q.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = Z;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(h) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (Si(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = jt.update(() => {
        Fu.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Ja(0)), this.motionValue.jump(0, !1), this.currentAnimation = vA(this.motionValue, [0, 1e3], {
          ...h,
          velocity: 0,
          isSync: !0,
          onUpdate: (y) => {
            this.mixTargetDelta(y), h.onUpdate && h.onUpdate(y);
          },
          onComplete: () => {
            h.onComplete && h.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const h = this.getStack();
      h && h.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(xA), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const h = this.getLead();
      let { targetWithTransforms: y, target: S, layout: v, latestValues: g } = h;
      if (!(!y || !S || !v)) {
        if (this !== h && this.layout && v && j0(this.options.animationType, this.layout.layoutBox, v.layoutBox)) {
          S = this.target || It();
          const p = be(this.layout.layoutBox.x);
          S.x.min = h.target.x.min, S.x.max = S.x.min + p;
          const b = be(this.layout.layoutBox.y);
          S.y.min = h.target.y.min, S.y.max = S.y.min + b;
        }
        ln(y, S), Ju(y, g), Wl(this.projectionDeltaWithTransform, this.layoutCorrected, y, g);
      }
    }
    registerSharedNode(h, y) {
      this.sharedNodes.has(h) || this.sharedNodes.set(h, new EA()), this.sharedNodes.get(h).add(y);
      const v = y.options.initialPromotionConfig;
      y.promote({
        transition: v ? v.transition : void 0,
        preserveFollowOpacity: v && v.shouldPreserveFollowOpacity ? v.shouldPreserveFollowOpacity(y) : void 0
      });
    }
    isLead() {
      const h = this.getStack();
      return h ? h.lead === this : !0;
    }
    getLead() {
      const { layoutId: h } = this.options;
      return h ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: h } = this.options;
      return h ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: h } = this.options;
      if (h)
        return this.root.sharedNodes.get(h);
    }
    promote({ needsReset: h, transition: y, preserveFollowOpacity: S } = {}) {
      const v = this.getStack();
      v && v.promote(this, S), h && (this.projectionDelta = void 0, this.needsReset = !0), y && this.setOptions({ transition: y });
    }
    relegate() {
      const h = this.getStack();
      return h ? h.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: h } = this.options;
      if (!h)
        return;
      let y = !1;
      const { latestValues: S } = h;
      if ((S.z || S.rotate || S.rotateX || S.rotateY || S.rotateZ || S.skewX || S.skewY) && (y = !0), !y)
        return;
      const v = {};
      S.z && cf("z", h, v, this.animationValues);
      for (let g = 0; g < rf.length; g++)
        cf(`rotate${rf[g]}`, h, v, this.animationValues), cf(`skew${rf[g]}`, h, v, this.animationValues);
      h.render();
      for (const g in v)
        h.setStaticValue(g, v[g]), this.animationValues && (this.animationValues[g] = v[g]);
      h.scheduleRender();
    }
    applyProjectionStyles(h, y) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        h.visibility = "hidden";
        return;
      }
      const S = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, h.visibility = "", h.opacity = "", h.pointerEvents = Pu(y?.pointerEvents) || "", h.transform = S ? S(this.latestValues, "") : "none";
        return;
      }
      const v = this.getLead();
      if (!this.projectionDelta || !this.layout || !v.target) {
        this.options.layoutId && (h.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, h.pointerEvents = Pu(y?.pointerEvents) || ""), this.hasProjected && !Ki(this.latestValues) && (h.transform = S ? S({}, "") : "none", this.hasProjected = !1);
        return;
      }
      h.visibility = "";
      const g = v.animationValues || v.latestValues;
      this.applyTransformsToTarget();
      let p = dA(this.projectionDeltaWithTransform, this.treeScale, g);
      S && (p = S(g, p)), h.transform = p;
      const { x: b, y: _ } = this.projectionDelta;
      h.transformOrigin = `${b.origin * 100}% ${_.origin * 100}% 0`, v.animationValues ? h.opacity = v === this ? g.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : g.opacityExit : h.opacity = v === this ? g.opacity !== void 0 ? g.opacity : "" : g.opacityExit !== void 0 ? g.opacityExit : 0;
      for (const N in Bf) {
        if (g[N] === void 0)
          continue;
        const { correct: U, applyTo: j, isCSSVariable: H } = Bf[N], G = p === "none" ? g[N] : U(g[N], v);
        if (j) {
          const X = j.length;
          for (let J = 0; J < X; J++)
            h[j[J]] = G;
        } else
          H ? this.options.visualElement.renderState.vars[N] = G : h[N] = G;
      }
      this.options.layoutId && (h.pointerEvents = v === this ? Pu(y?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((h) => h.currentAnimation?.stop()), this.root.nodes.forEach(Xg), this.root.sharedNodes.clear();
    }
  };
}
function MA(a) {
  a.updateLayout();
}
function DA(a) {
  const l = a.resumeFrom?.snapshot || a.snapshot;
  if (a.isLead() && a.layout && l && a.hasListeners("didUpdate")) {
    const { layoutBox: o, measuredBox: r } = a.layout, { animationType: f } = a.options, d = l.source !== a.layout.source;
    if (f === "size")
      bn((g) => {
        const p = d ? l.measuredBox[g] : l.layoutBox[g], b = be(p);
        p.min = o[g].min, p.max = p.min + b;
      });
    else if (f === "x" || f === "y") {
      const g = f === "x" ? "y" : "x";
      Lf(d ? l.measuredBox[g] : l.layoutBox[g], o[g]);
    } else j0(f, l.layoutBox, o) && bn((g) => {
      const p = d ? l.measuredBox[g] : l.layoutBox[g], b = be(o[g]);
      p.max = p.min + b, a.relativeTarget && !a.currentAnimation && (a.isProjectionDirty = !0, a.relativeTarget[g].max = a.relativeTarget[g].min + b);
    });
    const h = Za();
    Wl(h, o, l.layoutBox);
    const y = Za();
    d ? Wl(y, a.applyTransform(r, !0), l.measuredBox) : Wl(y, o, l.layoutBox);
    const S = !z0(h);
    let v = !1;
    if (!a.resumeFrom) {
      const g = a.getClosestProjectingParent();
      if (g && !g.resumeFrom) {
        const { snapshot: p, layout: b } = g;
        if (p && b) {
          const _ = a.options.layoutAnchor || void 0, N = It();
          lo(N, l.layoutBox, p.layoutBox, _);
          const U = It();
          lo(U, o, b.layoutBox, _), N0(N, U) || (v = !0), g.options.layoutRoot && (a.relativeTarget = U, a.relativeTargetOrigin = N, a.relativeParent = g);
        }
      }
    }
    a.notifyListeners("didUpdate", {
      layout: o,
      snapshot: l,
      delta: y,
      layoutDelta: h,
      hasLayoutChanged: S,
      hasRelativeLayoutChanged: v
    });
  } else if (a.isLead()) {
    const { onExitComplete: o } = a.options;
    o && o();
  }
  a.options.transition = void 0;
}
function CA(a) {
  a.parent && (a.isProjecting() || (a.isProjectionDirty = a.parent.isProjectionDirty), a.isSharedProjectionDirty || (a.isSharedProjectionDirty = !!(a.isProjectionDirty || a.parent.isProjectionDirty || a.parent.isSharedProjectionDirty)), a.isTransformDirty || (a.isTransformDirty = a.parent.isTransformDirty));
}
function OA(a) {
  a.isProjectionDirty = a.isSharedProjectionDirty = a.isTransformDirty = !1;
}
function RA(a) {
  a.clearSnapshot();
}
function Xg(a) {
  a.clearMeasurements();
}
function zA(a) {
  a.isLayoutDirty = !0, a.updateLayout();
}
function Qg(a) {
  a.isLayoutDirty = !1;
}
function NA(a) {
  a.isAnimationBlocked && a.layout && !a.isLayoutDirty && (a.snapshot = a.layout, a.isLayoutDirty = !0);
}
function _A(a) {
  const { visualElement: l } = a.options;
  l && l.getProps().onBeforeLayoutMeasure && l.notify("BeforeLayoutMeasure"), a.resetTransform();
}
function Zg(a) {
  a.finishAnimation(), a.targetDelta = a.relativeTarget = a.target = void 0, a.isProjectionDirty = !0;
}
function VA(a) {
  a.resolveTargetDelta();
}
function wA(a) {
  a.calcProjection();
}
function jA(a) {
  a.resetSkewAndRotation();
}
function UA(a) {
  a.removeLeadSnapshot();
}
function Kg(a, l, o) {
  a.translate = wt(l.translate, 0, o), a.scale = wt(l.scale, 1, o), a.origin = l.origin, a.originPoint = l.originPoint;
}
function Jg(a, l, o, r) {
  a.min = wt(l.min, o.min, r), a.max = wt(l.max, o.max, r);
}
function BA(a, l, o, r) {
  Jg(a.x, l.x, o.x, r), Jg(a.y, l.y, o.y, r);
}
function LA(a) {
  return a.animationValues && a.animationValues.opacityExit !== void 0;
}
const HA = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Pg = (a) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(a), Fg = Pg("applewebkit/") && !Pg("chrome/") ? Math.round : ke;
function kg(a) {
  a.min = Fg(a.min), a.max = Fg(a.max);
}
function YA(a) {
  kg(a.x), kg(a.y);
}
function j0(a, l, o) {
  return a === "position" || a === "preserve-aspect" && !uA(Lg(l), Lg(o), 0.2);
}
function qA(a) {
  return a !== a.root && a.scroll?.wasRoot;
}
const GA = w0({
  attachResizeListener: (a, l) => ns(a, "resize", l),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0
  }),
  checkIsScrollRoot: () => !0
}), ff = {
  current: void 0
}, U0 = w0({
  measureScroll: (a) => ({
    x: a.scrollLeft,
    y: a.scrollTop
  }),
  defaultParent: () => {
    if (!ff.current) {
      const a = new GA({});
      a.mount(window), a.setOptions({ layoutScroll: !0 }), ff.current = a;
    }
    return ff.current;
  },
  resetTransform: (a, l) => {
    a.style.transform = l !== void 0 ? l : "none";
  },
  checkIsScrollRoot: (a) => window.getComputedStyle(a).position === "fixed"
}), B0 = K.createContext({
  transformPagePoint: (a) => a,
  isStatic: !1,
  reducedMotion: "never"
});
function XA(a = !0) {
  const l = K.useContext(Gf);
  if (l === null)
    return [!0, null];
  const { isPresent: o, onExitComplete: r, register: f } = l, d = K.useId();
  K.useEffect(() => {
    if (a)
      return f(d);
  }, [a]);
  const h = K.useCallback(() => a && r && r(d), [d, r, a]);
  return !o && r ? [!1, h] : [!0];
}
const L0 = K.createContext({ strict: !1 }), Wg = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
};
let Ig = !1;
function QA() {
  if (Ig)
    return;
  const a = {};
  for (const l in Wg)
    a[l] = {
      isEnabled: (o) => Wg[l].some((r) => !!o[r])
    };
  m0(a), Ig = !0;
}
function H0() {
  return QA(), Vx();
}
function ZA(a) {
  const l = H0();
  for (const o in a)
    l[o] = {
      ...l[o],
      ...a[o]
    };
  m0(l);
}
const KA = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport"
]);
function so(a) {
  return a.startsWith("while") || a.startsWith("drag") && a !== "draggable" || a.startsWith("layout") || a.startsWith("onTap") || a.startsWith("onPan") || a.startsWith("onLayout") || KA.has(a);
}
let Y0 = (a) => !so(a);
function JA(a) {
  typeof a == "function" && (Y0 = (l) => l.startsWith("on") ? !so(l) : a(l));
}
try {
  JA(require("@emotion/is-prop-valid").default);
} catch {
}
function PA(a, l, o) {
  const r = {};
  for (const f in a)
    f === "values" && typeof a.values == "object" || de(a[f]) || (Y0(f) || o === !0 && so(f) || !l && !so(f) || // If trying to use native HTML drag events, forward drag listeners
    a.draggable && f.startsWith("onDrag")) && (r[f] = a[f]);
  return r;
}
const fo = /* @__PURE__ */ K.createContext({});
function FA(a, l) {
  if (co(a)) {
    const { initial: o, animate: r } = a;
    return {
      initial: o === !1 || es(o) ? o : void 0,
      animate: es(r) ? r : void 0
    };
  }
  return a.inherit !== !1 ? l : {};
}
function kA(a) {
  const { initial: l, animate: o } = FA(a, K.useContext(fo));
  return K.useMemo(() => ({ initial: l, animate: o }), [$g(l), $g(o)]);
}
function $g(a) {
  return Array.isArray(a) ? a.join(" ") : a;
}
const dh = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function q0(a, l, o) {
  for (const r in l)
    !de(l[r]) && !b0(r, o) && (a[r] = l[r]);
}
function WA({ transformTemplate: a }, l) {
  return K.useMemo(() => {
    const o = dh();
    return fh(o, l, a), Object.assign({}, o.vars, o.style);
  }, [l]);
}
function IA(a, l) {
  const o = a.style || {}, r = {};
  return q0(r, o, a), Object.assign(r, WA(a, l)), r;
}
function $A(a, l) {
  const o = {}, r = IA(a, l);
  return a.drag && a.dragListener !== !1 && (o.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = a.drag === !0 ? "none" : `pan-${a.drag === "x" ? "y" : "x"}`), a.tabIndex === void 0 && (a.onTap || a.onTapStart || a.whileTap) && (o.tabIndex = 0), o.style = r, o;
}
const G0 = () => ({
  ...dh(),
  attrs: {}
});
function t2(a, l, o, r) {
  const f = K.useMemo(() => {
    const d = G0();
    return E0(d, l, A0(r), a.transformTemplate, a.style), {
      ...d.attrs,
      style: { ...d.style }
    };
  }, [l]);
  if (a.style) {
    const d = {};
    q0(d, a.style, a), f.style = { ...d, ...f.style };
  }
  return f;
}
const e2 = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function mh(a) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof a != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    a.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(e2.indexOf(a) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(a))
    )
  );
}
function n2(a, l, o, { latestValues: r }, f, d = !1, h) {
  const S = (h ?? mh(a) ? t2 : $A)(l, r, f, a), v = PA(l, typeof a == "string", d), g = a !== K.Fragment ? { ...v, ...S, ref: o } : {}, { children: p } = l, b = K.useMemo(() => de(p) ? p.get() : p, [p]);
  return K.createElement(a, {
    ...g,
    children: b
  });
}
function i2({ scrapeMotionValuesFromProps: a, createRenderState: l }, o, r, f) {
  return {
    latestValues: a2(o, r, f, a),
    renderState: l()
  };
}
function a2(a, l, o, r) {
  const f = {}, d = r(a, {});
  for (const b in d)
    f[b] = Pu(d[b]);
  let { initial: h, animate: y } = a;
  const S = co(a), v = h0(a);
  l && v && !S && a.inherit !== !1 && (h === void 0 && (h = l.initial), y === void 0 && (y = l.animate));
  let g = o ? o.initial === !1 : !1;
  g = g || h === !1;
  const p = g ? y : h;
  if (p && typeof p != "boolean" && !ro(p)) {
    const b = Array.isArray(p) ? p : [p];
    for (let _ = 0; _ < b.length; _++) {
      const N = nh(a, b[_]);
      if (N) {
        const { transitionEnd: U, transition: j, ...H } = N;
        for (const G in H) {
          let X = H[G];
          if (Array.isArray(X)) {
            const J = g ? X.length - 1 : 0;
            X = X[J];
          }
          X !== null && (f[G] = X);
        }
        for (const G in U)
          f[G] = U[G];
      }
    }
  }
  return f;
}
const X0 = (a) => (l, o) => {
  const r = K.useContext(fo), f = K.useContext(Gf), d = () => i2(a, l, r, f);
  return o ? d() : ib(d);
}, l2 = /* @__PURE__ */ X0({
  scrapeMotionValuesFromProps: hh,
  createRenderState: dh
}), s2 = /* @__PURE__ */ X0({
  scrapeMotionValuesFromProps: M0,
  createRenderState: G0
}), u2 = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function o2(a, l, o) {
  const r = K.useRef(o);
  K.useInsertionEffect(() => {
    r.current = o;
  });
  const f = K.useRef(null);
  return K.useCallback((d) => {
    d && a.onMount?.(d), l && (d ? l.mount(d) : l.unmount());
    const h = r.current;
    if (typeof h == "function")
      if (d) {
        const y = h(d);
        typeof y == "function" && (f.current = y);
      } else f.current ? (f.current(), f.current = null) : h(d);
    else h && (h.current = d);
  }, [l]);
}
const Q0 = K.createContext({});
function Ga(a) {
  return a && typeof a == "object" && Object.prototype.hasOwnProperty.call(a, "current");
}
function r2(a, l, o, r, f, d) {
  const { visualElement: h } = K.useContext(fo), y = K.useContext(L0), S = K.useContext(Gf), v = K.useContext(B0), g = v.reducedMotion, p = v.skipAnimations, b = K.useRef(null), _ = K.useRef(!1);
  r = r || y.renderer, !b.current && r && (b.current = r(a, {
    visualState: l,
    parent: h,
    props: o,
    presenceContext: S,
    blockInitialAnimation: S ? S.initial === !1 : !1,
    reducedMotionConfig: g,
    skipAnimations: p,
    isSVG: d
  }), _.current && b.current && (b.current.manuallyAnimateOnMount = !0));
  const N = b.current, U = K.useContext(Q0);
  N && !N.projection && f && (N.type === "html" || N.type === "svg") && c2(b.current, o, f, U);
  const j = K.useRef(!1);
  K.useInsertionEffect(() => {
    N && j.current && N.update(o, S);
  });
  const H = o[t0], G = K.useRef(!!H && typeof window < "u" && !window.MotionHandoffIsComplete?.(H) && window.MotionHasOptimisedAnimation?.(H));
  return lb(() => {
    _.current = !0, N && (j.current = !0, window.MotionIsMounted = !0, N.updateFeatures(), N.scheduleRenderMicrotask(), G.current && N.animationState && N.animationState.animateChanges());
  }), K.useEffect(() => {
    N && (!G.current && N.animationState && N.animationState.animateChanges(), G.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(H);
    }), G.current = !1), N.enteringChildren = void 0);
  }), N;
}
function c2(a, l, o, r) {
  const { layoutId: f, layout: d, drag: h, dragConstraints: y, layoutScroll: S, layoutRoot: v, layoutAnchor: g, layoutCrossfade: p } = l;
  a.projection = new o(a.latestValues, l["data-framer-portal-id"] ? void 0 : Z0(a.parent)), a.projection.setOptions({
    layoutId: f,
    layout: d,
    alwaysMeasureLayout: !!h || y && Ga(y),
    visualElement: a,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof d == "string" ? d : "both",
    initialPromotionConfig: r,
    crossfade: p,
    layoutScroll: S,
    layoutRoot: v,
    layoutAnchor: g
  });
}
function Z0(a) {
  if (a)
    return a.options.allowProjection !== !1 ? a.projection : Z0(a.parent);
}
function hf(a, { forwardMotionProps: l = !1, type: o } = {}, r, f) {
  r && ZA(r);
  const d = o ? o === "svg" : mh(a), h = d ? s2 : l2;
  function y(v, g) {
    let p;
    const b = {
      ...K.useContext(B0),
      ...v,
      layoutId: f2(v)
    }, { isStatic: _ } = b, N = kA(v), U = h(v, _);
    if (!_ && typeof window < "u") {
      h2();
      const j = d2(b);
      p = j.MeasureLayout, N.visualElement = r2(a, U, b, f, j.ProjectionNode, d);
    }
    return A.jsxs(fo.Provider, { value: N, children: [p && N.visualElement ? A.jsx(p, { visualElement: N.visualElement, ...b }) : null, n2(a, v, o2(U, N.visualElement, g), U, _, l, d)] });
  }
  y.displayName = `motion.${typeof a == "string" ? a : `create(${a.displayName ?? a.name ?? ""})`}`;
  const S = K.forwardRef(y);
  return S[u2] = a, S;
}
function f2({ layoutId: a }) {
  const l = K.useContext(hv).id;
  return l && a !== void 0 ? l + "-" + a : a;
}
function h2(a, l) {
  K.useContext(L0).strict;
}
function d2(a) {
  const l = H0(), { drag: o, layout: r } = l;
  if (!o && !r)
    return {};
  const f = { ...o, ...r };
  return {
    MeasureLayout: o?.isEnabled(a) || r?.isEnabled(a) ? f.MeasureLayout : void 0,
    ProjectionNode: f.ProjectionNode
  };
}
function m2(a, l) {
  if (typeof Proxy > "u")
    return hf;
  const o = /* @__PURE__ */ new Map(), r = (d, h) => hf(d, h, a, l), f = (d, h) => r(d, h);
  return new Proxy(f, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (d, h) => h === "create" ? r : (o.has(h) || o.set(h, hf(h, void 0, a, l)), o.get(h))
  });
}
const y2 = (a, l) => l.isSVG ?? mh(a) ? new kx(l) : new Qx(l, {
  allowProjection: a !== K.Fragment
});
class p2 extends Ti {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(l) {
    super(l), l.animationState || (l.animationState = eA(l));
  }
  updateAnimationControlsSubscription() {
    const { animate: l } = this.node.getProps();
    ro(l) && (this.unmountControls = l.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: l } = this.node.getProps(), { animate: o } = this.node.prevProps || {};
    l !== o && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let g2 = 0;
class v2 extends Ti {
  constructor() {
    super(...arguments), this.id = g2++, this.isExitComplete = !1;
  }
  update() {
    if (!this.node.presenceContext)
      return;
    const { isPresent: l, onExitComplete: o } = this.node.presenceContext, { isPresent: r } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || l === r)
      return;
    if (l && r === !1) {
      if (this.isExitComplete) {
        const { initial: d, custom: h } = this.node.getProps();
        if (typeof d == "string" || typeof d == "object" && d !== null && !Array.isArray(d)) {
          const y = ki(this.node, d, h);
          if (y) {
            const { transition: S, transitionEnd: v, ...g } = y;
            for (const p in g)
              this.node.getValue(p)?.jump(g[p]);
          }
        }
        this.node.animationState.reset(), this.node.animationState.animateChanges();
      } else
        this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const f = this.node.animationState.setActive("exit", !l);
    o && !l && f.then(() => {
      this.isExitComplete = !0, o(this.id);
    });
  }
  mount() {
    const { register: l, onExitComplete: o } = this.node.presenceContext || {};
    o && o(this.id), l && (this.unmount = l(this.id));
  }
  unmount() {
  }
}
const S2 = {
  animation: {
    Feature: p2
  },
  exit: {
    Feature: v2
  }
};
function ss(a) {
  return {
    point: {
      x: a.pageX,
      y: a.pageY
    }
  };
}
const T2 = (a) => (l) => sh(l) && a(l, ss(l));
function Il(a, l, o, r) {
  return ns(a, l, T2(o), r);
}
const K0 = ({ current: a }) => a ? a.ownerDocument.defaultView : null, tv = (a, l) => Math.abs(a - l);
function b2(a, l) {
  const o = tv(a.x, l.x), r = tv(a.y, l.y);
  return Math.sqrt(o ** 2 + r ** 2);
}
const ev = /* @__PURE__ */ new Set(["auto", "scroll"]);
class J0 {
  constructor(l, o, { transformPagePoint: r, contextWindow: f = window, dragSnapToOrigin: d = !1, distanceThreshold: h = 3, element: y } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (N) => {
      this.handleScroll(N.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Yu(this.lastRawMoveEventInfo, this.transformPagePoint));
      const N = df(this.lastMoveEventInfo, this.history), U = this.startEvent !== null, j = b2(N.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!U && !j)
        return;
      const { point: H } = N, { timestamp: G } = he;
      this.history.push({ ...H, timestamp: G });
      const { onStart: X, onMove: J } = this.handlers;
      U || (X && X(this.lastMoveEvent, N), this.startEvent = this.lastMoveEvent), J && J(this.lastMoveEvent, N);
    }, this.handlePointerMove = (N, U) => {
      this.lastMoveEvent = N, this.lastRawMoveEventInfo = U, this.lastMoveEventInfo = Yu(U, this.transformPagePoint), jt.update(this.updatePoint, !0);
    }, this.handlePointerUp = (N, U) => {
      this.end();
      const { onEnd: j, onSessionEnd: H, resumeAnimation: G } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && G && G(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const X = df(N.type === "pointercancel" ? this.lastMoveEventInfo : Yu(U, this.transformPagePoint), this.history);
      this.startEvent && j && j(N, X), H && H(N, X);
    }, !sh(l))
      return;
    this.dragSnapToOrigin = d, this.handlers = o, this.transformPagePoint = r, this.distanceThreshold = h, this.contextWindow = f || window;
    const S = ss(l), v = Yu(S, this.transformPagePoint), { point: g } = v, { timestamp: p } = he;
    this.history = [{ ...g, timestamp: p }];
    const { onSessionStart: b } = o;
    b && b(l, df(v, this.history));
    const _ = { passive: !0, capture: !0 };
    this.removeListeners = is(Il(this.contextWindow, "pointermove", this.handlePointerMove, _), Il(this.contextWindow, "pointerup", this.handlePointerUp, _), Il(this.contextWindow, "pointercancel", this.handlePointerUp, _)), y && this.startScrollTracking(y);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(l) {
    let o = l.parentElement;
    for (; o; ) {
      const r = getComputedStyle(o);
      (ev.has(r.overflowX) || ev.has(r.overflowY)) && this.scrollPositions.set(o, {
        x: o.scrollLeft,
        y: o.scrollTop
      }), o = o.parentElement;
    }
    this.scrollPositions.set(window, {
      x: window.scrollX,
      y: window.scrollY
    }), window.addEventListener("scroll", this.onElementScroll, {
      capture: !0
    }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
      window.removeEventListener("scroll", this.onElementScroll, {
        capture: !0
      }), window.removeEventListener("scroll", this.onWindowScroll);
    };
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(l) {
    const o = this.scrollPositions.get(l);
    if (!o)
      return;
    const r = l === window, f = r ? { x: window.scrollX, y: window.scrollY } : {
      x: l.scrollLeft,
      y: l.scrollTop
    }, d = { x: f.x - o.x, y: f.y - o.y };
    d.x === 0 && d.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += d.x, this.lastMoveEventInfo.point.y += d.y) : this.history.length > 0 && (this.history[0].x -= d.x, this.history[0].y -= d.y), this.scrollPositions.set(l, f), jt.update(this.updatePoint, !0));
  }
  updateHandlers(l) {
    this.handlers = l;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Si(this.updatePoint);
  }
}
function Yu(a, l) {
  return l ? { point: l(a.point) } : a;
}
function nv(a, l) {
  return { x: a.x - l.x, y: a.y - l.y };
}
function df({ point: a }, l) {
  return {
    point: a,
    delta: nv(a, P0(l)),
    offset: nv(a, E2(l)),
    velocity: x2(l, 0.1)
  };
}
function E2(a) {
  return a[0];
}
function P0(a) {
  return a[a.length - 1];
}
function x2(a, l) {
  if (a.length < 2)
    return { x: 0, y: 0 };
  let o = a.length - 1, r = null;
  const f = P0(a);
  for (; o >= 0 && (r = a[o], !(f.timestamp - r.timestamp > /* @__PURE__ */ He(l))); )
    o--;
  if (!r)
    return { x: 0, y: 0 };
  r === a[0] && a.length > 2 && f.timestamp - r.timestamp > /* @__PURE__ */ He(l) * 2 && (r = a[1]);
  const d = /* @__PURE__ */ Fe(f.timestamp - r.timestamp);
  if (d === 0)
    return { x: 0, y: 0 };
  const h = {
    x: (f.x - r.x) / d,
    y: (f.y - r.y) / d
  };
  return h.x === 1 / 0 && (h.x = 0), h.y === 1 / 0 && (h.y = 0), h;
}
function A2(a, { min: l, max: o }, r) {
  return l !== void 0 && a < l ? a = r ? wt(l, a, r.min) : Math.max(a, l) : o !== void 0 && a > o && (a = r ? wt(o, a, r.max) : Math.min(a, o)), a;
}
function iv(a, l, o) {
  return {
    min: l !== void 0 ? a.min + l : void 0,
    max: o !== void 0 ? a.max + o - (a.max - a.min) : void 0
  };
}
function M2(a, { top: l, left: o, bottom: r, right: f }) {
  return {
    x: iv(a.x, o, f),
    y: iv(a.y, l, r)
  };
}
function av(a, l) {
  let o = l.min - a.min, r = l.max - a.max;
  return l.max - l.min < a.max - a.min && ([o, r] = [r, o]), { min: o, max: r };
}
function D2(a, l) {
  return {
    x: av(a.x, l.x),
    y: av(a.y, l.y)
  };
}
function C2(a, l) {
  let o = 0.5;
  const r = be(a), f = be(l);
  return f > r ? o = /* @__PURE__ */ $l(l.min, l.max - r, a.min) : r > f && (o = /* @__PURE__ */ $l(a.min, a.max - f, l.min)), An(0, 1, o);
}
function O2(a, l) {
  const o = {};
  return l.min !== void 0 && (o.min = l.min - a.min), l.max !== void 0 && (o.max = l.max - a.min), o;
}
const Hf = 0.35;
function R2(a = Hf) {
  return a === !1 ? a = 0 : a === !0 && (a = Hf), {
    x: lv(a, "left", "right"),
    y: lv(a, "top", "bottom")
  };
}
function lv(a, l, o) {
  return {
    min: sv(a, l),
    max: sv(a, o)
  };
}
function sv(a, l) {
  return typeof a == "number" ? a : a[l] || 0;
}
const z2 = /* @__PURE__ */ new WeakMap();
class N2 {
  constructor(l) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = It(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = l;
  }
  start(l, { snapToCursor: o = !1, distanceThreshold: r } = {}) {
    const { presenceContext: f } = this.visualElement;
    if (f && f.isPresent === !1)
      return;
    const d = (p) => {
      o && this.snapToCursor(ss(p).point), this.stopAnimation();
    }, h = (p, b) => {
      const { drag: _, dragPropagation: N, onDragStart: U } = this.getProps();
      if (_ && !N && (this.openDragLock && this.openDragLock(), this.openDragLock = cx(_), !this.openDragLock))
        return;
      this.latestPointerEvent = p, this.latestPanInfo = b, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), bn((H) => {
        let G = this.getAxisMotionValue(H).get() || 0;
        if (xn.test(G)) {
          const { projection: X } = this.visualElement;
          if (X && X.layout) {
            const J = X.layout.layoutBox[H];
            J && (G = be(J) * (parseFloat(G) / 100));
          }
        }
        this.originPoint[H] = G;
      }), U && jt.update(() => U(p, b), !1, !0), zf(this.visualElement, "transform");
      const { animationState: j } = this.visualElement;
      j && j.setActive("whileDrag", !0);
    }, y = (p, b) => {
      this.latestPointerEvent = p, this.latestPanInfo = b;
      const { dragPropagation: _, dragDirectionLock: N, onDirectionLock: U, onDrag: j } = this.getProps();
      if (!_ && !this.openDragLock)
        return;
      const { offset: H } = b;
      if (N && this.currentDirection === null) {
        this.currentDirection = V2(H), this.currentDirection !== null && U && U(this.currentDirection);
        return;
      }
      this.updateAxis("x", b.point, H), this.updateAxis("y", b.point, H), this.visualElement.render(), j && jt.update(() => j(p, b), !1, !0);
    }, S = (p, b) => {
      this.latestPointerEvent = p, this.latestPanInfo = b, this.stop(p, b), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, v = () => {
      const { dragSnapToOrigin: p } = this.getProps();
      (p || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: g } = this.getProps();
    this.panSession = new J0(l, {
      onSessionStart: d,
      onStart: h,
      onMove: y,
      onSessionEnd: S,
      resumeAnimation: v
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: g,
      distanceThreshold: r,
      contextWindow: K0(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(l, o) {
    const r = l || this.latestPointerEvent, f = o || this.latestPanInfo, d = this.isDragging;
    if (this.cancel(), !d || !f || !r)
      return;
    const { velocity: h } = f;
    this.startAnimation(h);
    const { onDragEnd: y } = this.getProps();
    y && jt.postRender(() => y(r, f));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: l, animationState: o } = this.visualElement;
    l && (l.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: r } = this.getProps();
    !r && this.openDragLock && (this.openDragLock(), this.openDragLock = null), o && o.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   * @internal
   */
  endPanSession() {
    this.panSession && this.panSession.end(), this.panSession = void 0;
  }
  updateAxis(l, o, r) {
    const { drag: f } = this.getProps();
    if (!r || !qu(l, f, this.currentDirection))
      return;
    const d = this.getAxisMotionValue(l);
    let h = this.originPoint[l] + r[l];
    this.constraints && this.constraints[l] && (h = A2(h, this.constraints[l], this.elastic[l])), d.set(h);
  }
  resolveConstraints() {
    const { dragConstraints: l, dragElastic: o } = this.getProps(), r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, f = this.constraints;
    l && Ga(l) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : l && r ? this.constraints = M2(r.layoutBox, l) : this.constraints = !1, this.elastic = R2(o), f !== this.constraints && !Ga(l) && r && this.constraints && !this.hasMutatedConstraints && bn((d) => {
      this.constraints !== !1 && this.getAxisMotionValue(d) && (this.constraints[d] = O2(r.layoutBox[d], this.constraints[d]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: l, onMeasureDragConstraints: o } = this.getProps();
    if (!l || !Ga(l))
      return !1;
    const r = l.current, { projection: f } = this.visualElement;
    if (!f || !f.layout)
      return !1;
    f.root && (f.root.scroll = void 0, f.root.updateScroll());
    const d = Lx(r, f.root, this.visualElement.getTransformPagePoint());
    let h = D2(f.layout.layoutBox, d);
    if (o) {
      const y = o(jx(h));
      this.hasMutatedConstraints = !!y, y && (h = p0(y));
    }
    return h;
  }
  startAnimation(l) {
    const { drag: o, dragMomentum: r, dragElastic: f, dragTransition: d, dragSnapToOrigin: h, onDragTransitionEnd: y } = this.getProps(), S = this.constraints || {}, v = bn((g) => {
      if (!qu(g, o, this.currentDirection))
        return;
      let p = S && S[g] || {};
      (h === !0 || h === g) && (p = { min: 0, max: 0 });
      const b = f ? 200 : 1e6, _ = f ? 40 : 1e7, N = {
        type: "inertia",
        velocity: r ? l[g] : 0,
        bounceStiffness: b,
        bounceDamping: _,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...d,
        ...p
      };
      return this.startAxisValueAnimation(g, N);
    });
    return Promise.all(v).then(y);
  }
  startAxisValueAnimation(l, o) {
    const r = this.getAxisMotionValue(l);
    return zf(this.visualElement, l), r.start(eh(l, r, 0, o, this.visualElement, !1));
  }
  stopAnimation() {
    bn((l) => this.getAxisMotionValue(l).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(l) {
    const o = `_drag${l.toUpperCase()}`, f = this.visualElement.getProps()[o];
    return f || this.visualElement.getValue(l, this.visualElement.latestValues[l] ?? 0);
  }
  snapToCursor(l) {
    bn((o) => {
      const { drag: r } = this.getProps();
      if (!qu(o, r, this.currentDirection))
        return;
      const { projection: f } = this.visualElement, d = this.getAxisMotionValue(o);
      if (f && f.layout) {
        const { min: h, max: y } = f.layout.layoutBox[o], S = d.get() || 0;
        d.set(l[o] - wt(h, y, 0.5) + S);
      }
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: l, dragConstraints: o } = this.getProps(), { projection: r } = this.visualElement;
    if (!Ga(o) || !r || !this.constraints)
      return;
    this.stopAnimation();
    const f = { x: 0, y: 0 };
    bn((h) => {
      const y = this.getAxisMotionValue(h);
      if (y && this.constraints !== !1) {
        const S = y.get();
        f[h] = C2({ min: S, max: S }, this.constraints[h]);
      }
    });
    const { transformTemplate: d } = this.visualElement.getProps();
    this.visualElement.current.style.transform = d ? d({}, "") : "none", r.root && r.root.updateScroll(), r.updateLayout(), this.constraints = !1, this.resolveConstraints(), bn((h) => {
      if (!qu(h, l, null))
        return;
      const y = this.getAxisMotionValue(h), { min: S, max: v } = this.constraints[h];
      y.set(wt(S, v, f[h]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    z2.set(this.visualElement, this);
    const l = this.visualElement.current, o = Il(l, "pointerdown", (v) => {
      const { drag: g, dragListener: p = !0 } = this.getProps(), b = v.target, _ = b !== l && px(b);
      g && p && !_ && this.start(v);
    });
    let r;
    const f = () => {
      const { dragConstraints: v } = this.getProps();
      Ga(v) && v.current && (this.constraints = this.resolveRefConstraints(), r || (r = _2(l, v.current, () => this.scalePositionWithinConstraints())));
    }, { projection: d } = this.visualElement, h = d.addEventListener("measure", f);
    d && !d.layout && (d.root && d.root.updateScroll(), d.updateLayout()), jt.read(f);
    const y = ns(window, "resize", () => this.scalePositionWithinConstraints()), S = d.addEventListener("didUpdate", (({ delta: v, hasLayoutChanged: g }) => {
      this.isDragging && g && (bn((p) => {
        const b = this.getAxisMotionValue(p);
        b && (this.originPoint[p] += v[p].translate, b.set(b.get() + v[p].translate));
      }), this.visualElement.render());
    }));
    return () => {
      y(), o(), h(), S && S(), r && r();
    };
  }
  getProps() {
    const l = this.visualElement.getProps(), { drag: o = !1, dragDirectionLock: r = !1, dragPropagation: f = !1, dragConstraints: d = !1, dragElastic: h = Hf, dragMomentum: y = !0 } = l;
    return {
      ...l,
      drag: o,
      dragDirectionLock: r,
      dragPropagation: f,
      dragConstraints: d,
      dragElastic: h,
      dragMomentum: y
    };
  }
}
function uv(a) {
  let l = !0;
  return () => {
    if (l) {
      l = !1;
      return;
    }
    a();
  };
}
function _2(a, l, o) {
  const r = pg(a, uv(o)), f = pg(l, uv(o));
  return () => {
    r(), f();
  };
}
function qu(a, l, o) {
  return (l === !0 || l === a) && (o === null || o === a);
}
function V2(a, l = 10) {
  let o = null;
  return Math.abs(a.y) > l ? o = "y" : Math.abs(a.x) > l && (o = "x"), o;
}
class w2 extends Ti {
  constructor(l) {
    super(l), this.removeGroupControls = ke, this.removeListeners = ke, this.controls = new N2(l);
  }
  mount() {
    const { dragControls: l } = this.node.getProps();
    l && (this.removeGroupControls = l.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || ke;
  }
  update() {
    const { dragControls: l } = this.node.getProps(), { dragControls: o } = this.node.prevProps || {};
    l !== o && (this.removeGroupControls(), l && (this.removeGroupControls = l.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const mf = (a) => (l, o) => {
  a && jt.update(() => a(l, o), !1, !0);
};
class j2 extends Ti {
  constructor() {
    super(...arguments), this.removePointerDownListener = ke;
  }
  onPointerDown(l) {
    this.session = new J0(l, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: K0(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: l, onPanStart: o, onPan: r, onPanEnd: f } = this.node.getProps();
    return {
      onSessionStart: mf(l),
      onStart: mf(o),
      onMove: mf(r),
      onEnd: (d, h) => {
        delete this.session, f && jt.postRender(() => f(d, h));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Il(this.node.current, "pointerdown", (l) => this.onPointerDown(l));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let yf = !1;
class U2 extends K.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: l, layoutGroup: o, switchLayoutGroup: r, layoutId: f } = this.props, { projection: d } = l;
    d && (o.group && o.group.add(d), r && r.register && f && r.register(d), yf && d.root.didUpdate(), d.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), d.setOptions({
      ...d.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Fu.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(l) {
    const { layoutDependency: o, visualElement: r, drag: f, isPresent: d } = this.props, { projection: h } = r;
    return h && (h.isPresent = d, l.layoutDependency !== o && h.setOptions({
      ...h.options,
      layoutDependency: o
    }), yf = !0, f || l.layoutDependency !== o || o === void 0 || l.isPresent !== d ? h.willUpdate() : this.safeToRemove(), l.isPresent !== d && (d ? h.promote() : h.relegate() || jt.postRender(() => {
      const y = h.getStack();
      (!y || !y.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: l, layoutAnchor: o } = this.props, { projection: r } = l;
    r && (r.options.layoutAnchor = o, r.root.didUpdate(), lh.postRender(() => {
      !r.currentAnimation && r.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: l, layoutGroup: o, switchLayoutGroup: r } = this.props, { projection: f } = l;
    yf = !0, f && (f.scheduleCheckAfterUnmount(), o && o.group && o.group.remove(f), r && r.deregister && r.deregister(f));
  }
  safeToRemove() {
    const { safeToRemove: l } = this.props;
    l && l();
  }
  render() {
    return null;
  }
}
function F0(a) {
  const [l, o] = XA(), r = K.useContext(hv);
  return A.jsx(U2, { ...a, layoutGroup: r, switchLayoutGroup: K.useContext(Q0), isPresent: l, safeToRemove: o });
}
const B2 = {
  pan: {
    Feature: j2
  },
  drag: {
    Feature: w2,
    ProjectionNode: U0,
    MeasureLayout: F0
  }
};
function ov(a, l, o) {
  const { props: r } = a;
  a.animationState && r.whileHover && a.animationState.setActive("whileHover", o === "Start");
  const f = "onHover" + o, d = r[f];
  d && jt.postRender(() => d(l, ss(l)));
}
class L2 extends Ti {
  mount() {
    const { current: l } = this.node;
    l && (this.unmount = hx(l, (o, r) => (ov(this.node, r, "Start"), (f) => ov(this.node, f, "End"))));
  }
  unmount() {
  }
}
class H2 extends Ti {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let l = !1;
    try {
      l = this.node.current.matches(":focus-visible");
    } catch {
      l = !0;
    }
    !l || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = is(ns(this.node.current, "focus", () => this.onFocus()), ns(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function rv(a, l, o) {
  const { props: r } = a;
  if (a.current instanceof HTMLButtonElement && a.current.disabled)
    return;
  a.animationState && r.whileTap && a.animationState.setActive("whileTap", o === "Start");
  const f = "onTap" + (o === "End" ? "" : o), d = r[f];
  d && jt.postRender(() => d(l, ss(l)));
}
class Y2 extends Ti {
  mount() {
    const { current: l } = this.node;
    if (!l)
      return;
    const { globalTapTarget: o, propagate: r } = this.node.props;
    this.unmount = vx(l, (f, d) => (rv(this.node, d, "Start"), (h, { success: y }) => rv(this.node, h, y ? "End" : "Cancel")), {
      useGlobalTarget: o,
      stopPropagation: r?.tap === !1
    });
  }
  unmount() {
  }
}
const Yf = /* @__PURE__ */ new WeakMap(), pf = /* @__PURE__ */ new WeakMap(), q2 = (a) => {
  const l = Yf.get(a.target);
  l && l(a);
}, G2 = (a) => {
  a.forEach(q2);
};
function X2({ root: a, ...l }) {
  const o = a || document;
  pf.has(o) || pf.set(o, {});
  const r = pf.get(o), f = JSON.stringify(l);
  return r[f] || (r[f] = new IntersectionObserver(G2, { root: a, ...l })), r[f];
}
function Q2(a, l, o) {
  const r = X2(l);
  return Yf.set(a, o), r.observe(a), () => {
    Yf.delete(a), r.unobserve(a);
  };
}
const Z2 = {
  some: 0,
  all: 1
};
class K2 extends Ti {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: l = {} } = this.node.getProps(), { root: o, margin: r, amount: f = "some", once: d } = l, h = {
      root: o ? o.current : void 0,
      rootMargin: r,
      threshold: typeof f == "number" ? f : Z2[f]
    }, y = (S) => {
      const { isIntersecting: v } = S;
      if (this.isInView === v || (this.isInView = v, d && !v && this.hasEnteredView))
        return;
      v && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", v);
      const { onViewportEnter: g, onViewportLeave: p } = this.node.getProps(), b = v ? g : p;
      b && b(S);
    };
    this.stopObserver = Q2(this.node.current, h, y);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: l, prevProps: o } = this.node;
    ["amount", "margin", "root"].some(J2(l, o)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function J2({ viewport: a = {} }, { viewport: l = {} } = {}) {
  return (o) => a[o] !== l[o];
}
const P2 = {
  inView: {
    Feature: K2
  },
  tap: {
    Feature: Y2
  },
  focus: {
    Feature: H2
  },
  hover: {
    Feature: L2
  }
}, F2 = {
  layout: {
    ProjectionNode: U0,
    MeasureLayout: F0
  }
}, k2 = {
  ...S2,
  ...P2,
  ...B2,
  ...F2
}, W2 = /* @__PURE__ */ m2(k2, y2);
function yh() {
  !ch.current && d0();
  const [a] = K.useState(no.current);
  return a;
}
function ye({ name: a, className: l = "" }) {
  return /* @__PURE__ */ A.jsx("svg", { className: `ui-icon ${l}`, viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ A.jsx("use", { href: `icons.svg#${a}` }) });
}
function I2({ active: a }) {
  const l = "EXPLORE", [o, r] = K.useState(l), f = yh();
  return K.useEffect(() => {
    if (!a || f) {
      r(l);
      return;
    }
    const d = "01/#<>_+[]";
    let h = 0;
    const y = window.setInterval(() => {
      const S = Math.floor(h / 2);
      r(Array.from(l, (v, g) => g < S ? v : d[(h * 3 + g * 7) % d.length]).join("")), h++, S >= l.length && window.clearInterval(y);
    }, 36);
    return () => window.clearInterval(y);
  }, [a, f]), /* @__PURE__ */ A.jsx("span", { className: "explore-word", "data-decoding": o !== l, children: Array.from(o, (d, h) => /* @__PURE__ */ A.jsx("span", { children: d }, h)) });
}
function $2({ frame: a, active: l, showFrames: o }) {
  const r = K.useRef(null), [f, d] = K.useState(!1), h = yh();
  return K.useEffect(() => {
    const y = r.current;
    if (!y || !a.video) return;
    let S = !1;
    const v = () => {
      y.pause(), d(!1);
    }, g = () => {
      if (!l || h || document.hidden) {
        v();
        return;
      }
      y.hasAttribute("src") || (y.src = a.video), y.play().then(() => {
        !S && l && d(!0);
      }).catch(() => d(!1));
    };
    return document.addEventListener("visibilitychange", g), g(), () => {
      S = !0, y.pause(), document.removeEventListener("visibilitychange", g);
    };
  }, [l, h, a.video]), /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
    /* @__PURE__ */ A.jsxs("div", { className: "frame-media absolute inset-0 overflow-hidden", style: { transform: `scale(${a.mediaSize ?? 1})` }, children: [
      /* @__PURE__ */ A.jsx("img", { src: a.poster, alt: "", loading: "lazy", decoding: "async" }),
      a.video && /* @__PURE__ */ A.jsx("video", { ref: r, className: l && f ? "is-playing" : "", muted: !0, loop: !0, playsInline: !0, preload: "none", "aria-hidden": "true" })
    ] }),
    o && /* @__PURE__ */ A.jsx("span", { className: "frame-corners", "aria-hidden": "true" }),
    /* @__PURE__ */ A.jsxs("span", { className: "frame-top", children: [
      /* @__PURE__ */ A.jsxs("span", { children: [
        String(a.id).padStart(2, "0"),
        " / ",
        a.category
      ] }),
      /* @__PURE__ */ A.jsx("span", { className: "frame-arrow", "aria-hidden": "true", children: /* @__PURE__ */ A.jsx(ye, { name: "diagonal" }) })
    ] }),
    /* @__PURE__ */ A.jsx("span", { className: "frame-title", children: a.title }),
    /* @__PURE__ */ A.jsxs("span", { className: "frame-explore", "aria-hidden": "true", children: [
      /* @__PURE__ */ A.jsx(I2, { active: l }),
      /* @__PURE__ */ A.jsx(ye, { name: "diagonal" })
    ] })
  ] });
}
function tM({ frames: a, className: l = "", showFrames: o = !1, hoverSize: r = 6, gapSize: f = 4 }) {
  const [d, h] = K.useState(null), y = yh(), S = (v) => d === null ? "4fr 4fr 4fr" : [0, 1, 2].map((g) => `${g === d[v] ? Math.min(8, Math.max(4, r)) : (12 - Math.min(8, Math.max(4, r))) / 2}fr`).join(" ");
  return /* @__PURE__ */ A.jsx("div", { className: `dynamic-frames relative w-full ${l}`, onPointerLeave: () => h(null), onClick: () => h(null), style: {
    gridTemplateRows: S("row"),
    gridTemplateColumns: S("col"),
    gap: `${f}px`,
    transitionDuration: y ? "0ms" : void 0
  }, children: a.map((v) => {
    const g = Math.floor(v.defaultPos.y / 4), p = Math.floor(v.defaultPos.x / 4), b = d?.row === g && d?.col === p;
    return /* @__PURE__ */ A.jsx(
      W2.a,
      {
        href: v.href,
        className: `dynamic-frame relative overflow-hidden ${b ? "is-active" : ""}`,
        style: { gridRow: g + 1, gridColumn: p + 1 },
        onPointerEnter: (_) => {
          _.pointerType === "mouse" && matchMedia("(hover: hover) and (pointer: fine)").matches && h({ row: g, col: p });
        },
        onFocus: () => h({ row: g, col: p }),
        onBlur: (_) => {
          _.currentTarget.parentElement?.contains(_.relatedTarget) || h(null);
        },
        "aria-label": `Explore ${v.title}`,
        children: /* @__PURE__ */ A.jsx($2, { frame: v, active: b, showFrames: o })
      },
      v.id
    );
  }) });
}
const eM = [
  { title: "Launch films", category: "Film", poster: "post1.jpg", video: "preview1.mp4", href: "#launch-films" },
  { title: "Web design", category: "Digital", poster: "visions/web-design-frame.webp", href: "#web-design" },
  { title: "Development", category: "Build", poster: "visions/development-frame.webp", href: "#development" },
  { title: "Motion", category: "In movement", poster: "visions/lake.webp", href: "#motion" },
  { title: "Art direction", category: "Perspective", poster: "visions/research-space.jpg", href: "#art-direction" },
  { title: "Interaction", category: "Experience", poster: "visions/interaction-light.jpg", href: "#interaction" },
  { title: "Studio", category: "People", poster: "ridge.jpg", href: "#about-studio" },
  { title: "Tools", category: "Playground", poster: "visions/tools-frame.webp", href: "tools/" },
  { title: "Contact", category: "Start a project", poster: "Back.jpg", href: "#contact" }
].map((a, l) => ({ ...a, id: l + 1, defaultPos: { x: l % 3 * 4, y: Math.floor(l / 3) * 4, w: 4, h: 4 } })), nM = [
  { title: "Nothing Headphone (1)", duration: "00:38", id: 1 },
  { title: "Google Fitbit Air", duration: "00:42", id: 0 },
  { title: "AirTag", duration: "00:40", id: 2 },
  { title: "Pharos Network", duration: "00:34", id: 3 },
  { title: "Prosper 2027", duration: "00:40", id: 4 },
  { title: "Axilmas", duration: "00:40", id: 5 }
], k0 = [
  { name: "Pulse OS", kind: "Business software", image: "pulse-console.webp", url: "https://pulse-os-one.vercel.app/" },
  { name: "Bagley", kind: "Open source", image: "bagley-seal.webp", url: "https://bagley-ebon.vercel.app/" },
  { name: "Kashmir Handicrafts", kind: "Commerce", image: "project0.jpg", url: "https://kashmirhandicraft.vercel.app/" },
  { name: "Prosper Atlas", kind: "Ecosystem", image: "prosper-atlas.webp", url: "https://prosper-atlas-echoplex.vercel.app/" },
  { name: "Proxima", kind: "Marketplace", image: "proxima-dock.webp", url: "https://proxima-byecho.vercel.app/" }
], us = {
  "launch-films": { title: "Launch films", eyebrow: "01 / Film", description: "A product, a point of view, a reason to watch. Films made to introduce what comes next." },
  "web-design": { title: "Web design", eyebrow: "02 / Digital", description: "Websites with a clear identity. From the first impression to the details that make a page feel right." },
  development: { title: "Development", eyebrow: "03 / Build", description: "Design brought into the browser. Responsive websites, considered interactions and a launch that works across devices." },
  motion: { title: "Motion", eyebrow: "04 / In movement", description: "A study in light, material and the space between frames." },
  "art-direction": { title: "Art direction", eyebrow: "05 / Perspective", description: "One visual language, from the first reference to the final frame. Material, light and composition working together." },
  interaction: { title: "Interaction", eyebrow: "06 / Experience", description: "Small responses that make a website feel considered. Explore a few of the details we bring into our work." },
  "about-studio": { title: "The studio", eyebrow: "07 / People", description: "Afterform brings web design, development and launch films together. One conversation, from the first idea to the final handover." }
};
function cv() {
  const a = location.hash.slice(1);
  return Object.hasOwn(us, a) ? a : null;
}
function iM() {
  document.querySelector("header [data-talk]")?.click();
}
function aM({ page: a }) {
  const l = us[a];
  return /* @__PURE__ */ A.jsxs("div", { className: "detail-intro", children: [
    /* @__PURE__ */ A.jsxs("a", { className: "back-link", href: "#studio", children: [
      /* @__PURE__ */ A.jsx(ye, { name: "left" }),
      "All disciplines"
    ] }),
    /* @__PURE__ */ A.jsxs("div", { className: "detail-heading", children: [
      /* @__PURE__ */ A.jsx("span", { className: "detail-kicker", children: l.eyebrow }),
      /* @__PURE__ */ A.jsx("h1", { tabIndex: -1, children: l.title }),
      /* @__PURE__ */ A.jsx("p", { children: l.description })
    ] })
  ] });
}
function lM({ cinema: a }) {
  const l = a ? nM.map((B) => ({ name: B.title, meta: B.duration, image: "post" + B.id + ".jpg", clip: "preview" + B.id + ".mp4", url: "" })) : k0.map((B) => ({ name: B.name, meta: B.kind, image: B.image, clip: "", url: B.url })), [o, r] = K.useState(0), [f, d] = K.useState(!1), [h, y] = K.useState(!0), [S, v] = K.useState(!1), [g, p] = K.useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches), b = K.useRef(null), _ = K.useRef(null), N = K.useRef([0, 0]), U = K.useRef({ time: 0, sum: 0, locked: !1 }), j = l[o], H = (B) => String(B).padStart(2, "0"), G = (B) => r(($) => ($ + B + l.length) % l.length), X = f || S || !h;
  K.useEffect(() => {
    const B = matchMedia("(prefers-reduced-motion: reduce)"), $ = () => p(B.matches), Z = document.querySelector("#popup"), q = new MutationObserver(() => v(Z.hasAttribute("open")));
    q.observe(Z, { attributes: !0, attributeFilter: ["open"] });
    const mt = new IntersectionObserver(([F]) => y(F.isIntersecting), { threshold: 0.15 });
    return mt.observe(b.current), B.addEventListener("change", $), () => {
      mt.disconnect(), q.disconnect(), B.removeEventListener("change", $);
    };
  }, []), K.useEffect(() => {
    const B = _.current;
    if (B)
      return X || g ? B.pause() : B.play().catch(() => {
      }), () => B.pause();
  }, [o, X, g]), K.useEffect(() => {
    const B = b.current;
    function $() {
      const ot = B.getBoundingClientRect();
      return ot.top <= 2 && ot.bottom >= innerHeight - 2 && !document.querySelector("dialog[open], header.open");
    }
    const Z = (ot) => o + ot >= 0 && o + ot < l.length;
    function q(ot) {
      if (ot.ctrlKey || S || Math.abs(ot.deltaY) <= Math.abs(ot.deltaX) || !$() || !ot.cancelable) return;
      const rt = U.current, Y = performance.now(), at = Math.sign(ot.deltaY);
      (Y - rt.time > 190 || rt.sum * at < 0) && (rt.sum = 0, rt.locked = !1), rt.time = Y, Z(at) && (ot.preventDefault(), !rt.locked && (rt.sum += ot.deltaY * (ot.deltaMode === 1 ? 16 : ot.deltaMode === 2 ? innerHeight : 1), Math.abs(rt.sum) >= 32 && (rt.locked = !0, r(o + at))));
    }
    if (a)
      return B.addEventListener("wheel", q, { passive: !1 }), () => B.removeEventListener("wheel", q);
    let mt, F = 0;
    function vt(ot) {
      mt = ot.touches.length === 1 && $() ? ot.touches[0] : void 0, F = 0;
    }
    function Mt(ot) {
      if (!mt || ot.touches.length !== 1 || !ot.cancelable) {
        mt = void 0, F = 0;
        return;
      }
      const rt = mt.clientY - ot.touches[0].clientY, Y = mt.clientX - ot.touches[0].clientX;
      F = 0, !(Math.abs(rt) <= Math.abs(Y) || !Z(Math.sign(rt))) && (ot.preventDefault(), Math.abs(rt) > 45 && (F = Math.sign(rt)));
    }
    function kt() {
      F && $() && r(o + F), mt = void 0, F = 0;
    }
    return window.addEventListener("wheel", q, { capture: !0, passive: !1 }), window.addEventListener("touchstart", vt, { capture: !0, passive: !0 }), window.addEventListener("touchmove", Mt, { capture: !0, passive: !1 }), window.addEventListener("touchend", kt, !0), () => {
      window.removeEventListener("wheel", q, !0), window.removeEventListener("touchstart", vt, !0), window.removeEventListener("touchmove", Mt, !0), window.removeEventListener("touchend", kt, !0);
    };
  }, [a, o, S, l.length]);
  const J = a ? /* @__PURE__ */ A.jsx("button", { className: "lx-go film-project", "aria-label": "Play " + j.name, onClick: () => window.afterformPlayFilm(o), children: "Play film" }) : /* @__PURE__ */ A.jsxs("a", { className: "lx-go", href: j.url, target: "_blank", rel: "noopener noreferrer", children: [
    "Visit website ",
    /* @__PURE__ */ A.jsx(ye, { name: "diagonal" })
  ] });
  return /* @__PURE__ */ A.jsxs(
    "section",
    {
      ref: b,
      "aria-label": a ? "Film selection" : "Website selection",
      className: "lx " + (a ? "lx-film" : "lx-web") + (X ? " lx-stopped" : ""),
      onKeyDown: (B) => {
        (B.key === "ArrowLeft" || B.key === "ArrowRight") && (B.preventDefault(), G(B.key === "ArrowLeft" ? -1 : 1));
      },
      onTouchStart: (B) => {
        N.current = [B.touches[0].clientX, B.touches[0].clientY];
      },
      onTouchEnd: (B) => {
        const $ = N.current[0] - B.changedTouches[0].clientX, Z = N.current[1] - B.changedTouches[0].clientY;
        Math.abs($) > 55 && Math.abs($) > Math.abs(Z) && G(Math.sign($));
      },
      children: [
        !a && /* @__PURE__ */ A.jsx("div", { className: "lx-haze", style: { backgroundImage: "url(" + j.image + ")" } }, j.image),
        /* @__PURE__ */ A.jsx("div", { className: "lx-art", "aria-hidden": "true", onClick: a ? () => window.afterformPlayFilm(o) : void 0, children: l.map((B, $) => /* @__PURE__ */ A.jsxs("div", { className: "lx-layer" + ($ === o ? " current" : ""), children: [
          /* @__PURE__ */ A.jsx("img", { src: B.image, alt: "" }),
          $ === o && a && !g && /* @__PURE__ */ A.jsx("video", { ref: _, src: B.clip, poster: B.image, muted: !0, playsInline: !0, loop: !0 })
        ] }, B.name)) }),
        /* @__PURE__ */ A.jsxs("div", { className: "lx-top", children: [
          /* @__PURE__ */ A.jsxs("a", { href: "#studio", children: [
            /* @__PURE__ */ A.jsx(ye, { name: "left" }),
            " All disciplines"
          ] }),
          /* @__PURE__ */ A.jsx("h1", { tabIndex: -1, children: a ? "Launch films" : "Web design" }),
          /* @__PURE__ */ A.jsxs("span", { children: [
            H(o + 1),
            "　/　",
            H(l.length)
          ] })
        ] }),
        /* @__PURE__ */ A.jsxs("div", { className: "lx-copy", children: [
          /* @__PURE__ */ A.jsxs("div", { className: "lx-type", children: [
            /* @__PURE__ */ A.jsxs("small", { children: [
              a ? "Launch film　 /　" : "Web design　 /　",
              j.meta
            ] }),
            /* @__PURE__ */ A.jsx("h2", { "aria-label": j.name, children: a ? j.name : /* @__PURE__ */ A.jsx(A.Fragment, { children: j.name.split(" ").map((B, $) => /* @__PURE__ */ A.jsxs("span", { className: "lx-word", "aria-hidden": "true", children: [
              $ > 0 && " ",
              Array.from(B).map((Z, q) => /* @__PURE__ */ A.jsx("span", { style: { animationDelay: ($ * 5 + q) * 22 + "ms" }, children: Z }, q))
            ] }, $)) }) })
          ] }, o),
          J
        ] }),
        /* @__PURE__ */ A.jsxs("div", { className: "lx-bottom", children: [
          /* @__PURE__ */ A.jsx("div", { className: "lx-list", role: "group", "aria-label": "Choose project", children: l.map((B, $) => /* @__PURE__ */ A.jsxs("button", { "aria-pressed": o === $, onClick: () => r($), children: [
            a && /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
              /* @__PURE__ */ A.jsx("small", { children: H($ + 1) }),
              /* @__PURE__ */ A.jsx("img", { src: B.image, alt: "" })
            ] }),
            /* @__PURE__ */ A.jsx("span", { children: B.name }),
            a && /* @__PURE__ */ A.jsx("small", { children: B.meta }),
            /* @__PURE__ */ A.jsx("i", { children: $ === o && /* @__PURE__ */ A.jsx("b", { onAnimationEnd: () => G(1) }) })
          ] }, B.name)) }),
          /* @__PURE__ */ A.jsxs("div", { className: "lx-buttons", children: [
            /* @__PURE__ */ A.jsx("button", { "aria-label": "Previous project", onClick: () => G(-1), children: "Prev" }),
            !g && /* @__PURE__ */ A.jsx("button", { "aria-label": f ? "Resume slideshow" : "Pause slideshow", onClick: () => d(!f), children: f ? "Resume" : "Pause" }),
            /* @__PURE__ */ A.jsx("button", { "aria-label": "Next project", onClick: () => G(1), children: "Next" })
          ] })
        ] })
      ]
    }
  );
}
function sM() {
  return /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
    /* @__PURE__ */ A.jsxs("div", { className: "development-feature", children: [
      /* @__PURE__ */ A.jsx("img", { className: "development-loop", src: "visions/development-loop.svg", alt: "Animated interface schematic showing a responsive layout and its connected components" }),
      /* @__PURE__ */ A.jsxs("div", { children: [
        /* @__PURE__ */ A.jsx("span", { className: "detail-kicker", children: "From design to deployment" }),
        /* @__PURE__ */ A.jsx("h2", { children: "Built for the way people browse." }),
        /* @__PURE__ */ A.jsx("p", { children: "Fluid layouts. Keyboard access. Responsive media. We carry the design through to the details of the finished website." }),
        /* @__PURE__ */ A.jsxs("a", { className: "detail-text-link", href: k0.find((a) => a.name === "Proxima").url, target: "_blank", rel: "noopener noreferrer", children: [
          "Explore Proxima ",
          /* @__PURE__ */ A.jsx(ye, { name: "diagonal" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ A.jsxs("div", { className: "delivery-list", children: [
      /* @__PURE__ */ A.jsx("h2", { children: "What we build" }),
      [
        ["Responsive interfaces", "Layouts that adapt to a phone, a tablet and a wide screen."],
        ["Interaction and motion", "Transitions, feedback and media that serve the experience."],
        ["Launch and handover", "A website ready to publish, with the source files in your hands."]
      ].map(([a, l], o) => /* @__PURE__ */ A.jsxs("article", { children: [
        /* @__PURE__ */ A.jsxs("span", { children: [
          "0",
          o + 1
        ] }),
        /* @__PURE__ */ A.jsx("h3", { children: a }),
        /* @__PURE__ */ A.jsx("p", { children: l })
      ] }, a))
    ] })
  ] });
}
function uM() {
  const a = K.useRef(null), l = K.useRef(null), o = K.useRef(null), r = K.useRef(null);
  return K.useEffect(() => {
    if (a.current && l.current && o.current && r.current) return window.initAfterformMotion(a.current, l.current, o.current, r.current);
  }, []), /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
    /* @__PURE__ */ A.jsxs("div", { id: "motionSequenceRoot", ref: a, children: [
      /* @__PURE__ */ A.jsx("div", { className: "motion-intro", ref: o, style: { backgroundImage: "linear-gradient(90deg,#070809e8,#07080980),url(visions/lake.webp)", backgroundPosition: "center", backgroundSize: "cover" }, children: /* @__PURE__ */ A.jsxs("div", { children: [
        /* @__PURE__ */ A.jsxs("a", { className: "back-link", href: "#studio", children: [
          /* @__PURE__ */ A.jsx(ye, { name: "left" }),
          "All disciplines"
        ] }),
        /* @__PURE__ */ A.jsx("span", { className: "detail-kicker", children: "04 / In movement" }),
        /* @__PURE__ */ A.jsx("h1", { tabIndex: -1, children: "Motion" }),
        /* @__PURE__ */ A.jsx("p", { children: us.motion.description }),
        /* @__PURE__ */ A.jsxs("span", { className: "motion-cue", children: [
          "Scroll to explore ",
          /* @__PURE__ */ A.jsx(ye, { name: "down" })
        ] })
      ] }) }),
      /* @__PURE__ */ A.jsxs("div", { className: "sequence", ref: l, "aria-label": "Afterimage motion study", children: [
        /* @__PURE__ */ A.jsxs("div", { className: "scenery", "aria-hidden": "true", children: [
          /* @__PURE__ */ A.jsx("img", { src: "visions/lake.webp", alt: "" }),
          /* @__PURE__ */ A.jsx("img", { src: "visions/titanium.webp", alt: "" }),
          /* @__PURE__ */ A.jsx("img", { src: "visions/stone.webp", alt: "" })
        ] }),
        /* @__PURE__ */ A.jsxs("article", { children: [
          /* @__PURE__ */ A.jsx("div", { className: "shot", children: /* @__PURE__ */ A.jsx("img", { src: "visions/lake.webp", alt: "A silver ring above a lake" }) }),
          /* @__PURE__ */ A.jsx("h2", { children: "Afterimage" }),
          /* @__PURE__ */ A.jsx("p", { children: "At first, the lake is still." }),
          /* @__PURE__ */ A.jsx("p", { children: "Then the reflection breaks." })
        ] }),
        /* @__PURE__ */ A.jsx("div", { className: "insert reflection", "aria-hidden": "true", children: /* @__PURE__ */ A.jsx("img", { src: "visions/lake.webp", alt: "" }) }),
        /* @__PURE__ */ A.jsxs("article", { children: [
          /* @__PURE__ */ A.jsx("div", { className: "shot", children: /* @__PURE__ */ A.jsx("img", { src: "visions/titanium.webp", alt: "Light tracing ridges of machined metal" }) }),
          /* @__PURE__ */ A.jsx("p", { children: "A ridge catches the light." }),
          /* @__PURE__ */ A.jsx("p", { children: "Then the next. And the next." })
        ] }),
        /* @__PURE__ */ A.jsxs("article", { children: [
          /* @__PURE__ */ A.jsxs("div", { className: "lens", children: [
            /* @__PURE__ */ A.jsx("div", { className: "moon" }),
            /* @__PURE__ */ A.jsx("img", { src: "visions/stone.webp", alt: "A moon rises behind a dark tower" }),
            /* @__PURE__ */ A.jsx("i", {})
          ] }),
          /* @__PURE__ */ A.jsx("p", { children: "The moon rises." }),
          /* @__PURE__ */ A.jsx("p", { children: "The circle becomes a lens." })
        ] }),
        /* @__PURE__ */ A.jsx("div", { className: "insert step", "aria-hidden": "true", children: /* @__PURE__ */ A.jsx("img", { src: "visions/stone.webp", alt: "" }) })
      ] })
    ] }),
    /* @__PURE__ */ A.jsxs("div", { className: "motion-end", ref: r, children: [
      /* @__PURE__ */ A.jsx("span", { className: "detail-kicker", children: "Light. Material. Movement." }),
      /* @__PURE__ */ A.jsxs("h2", { children: [
        "A different",
        /* @__PURE__ */ A.jsx("br", {}),
        "point of view."
      ] }),
      /* @__PURE__ */ A.jsxs("a", { className: "detail-text-link", href: "#launch-films", children: [
        "Explore launch films ",
        /* @__PURE__ */ A.jsx(ye, { name: "diagonal" })
      ] })
    ] })
  ] });
}
function oM() {
  return /* @__PURE__ */ A.jsx("div", { className: "art-studies", children: [
    ["visions/research-form.jpg", "Form", "A marble sculpture photographed in a museum."],
    ["visions/research-material.jpg", "Material", "A close view of the crystalline surface of galvanized steel."],
    ["visions/research-space.jpg", "Space", "Concrete architecture seen from below, framed against the sky."]
  ].map(([a, l, o]) => /* @__PURE__ */ A.jsxs("figure", { children: [
    /* @__PURE__ */ A.jsxs("div", { className: "art-label", children: [
      /* @__PURE__ */ A.jsx("span", { children: "Visual study" }),
      /* @__PURE__ */ A.jsx("h2", { children: l })
    ] }),
    /* @__PURE__ */ A.jsx("img", { src: a, alt: o, loading: "lazy" })
  ] }, l)) });
}
function rM() {
  const [a, l] = K.useState(!1);
  return /* @__PURE__ */ A.jsxs("div", { className: "interaction-studies", children: [
    /* @__PURE__ */ A.jsxs("article", { children: [
      /* @__PURE__ */ A.jsx("span", { className: "detail-kicker", children: "01 / A change of perspective" }),
      /* @__PURE__ */ A.jsx("h2", { children: "Two sides. One identity." }),
      /* @__PURE__ */ A.jsx("button", { className: "interaction-card", "aria-label": "Flip studio card", "aria-pressed": a, onClick: () => l(!a), children: /* @__PURE__ */ A.jsxs("span", { className: a ? "turned" : "", children: [
        /* @__PURE__ */ A.jsx("img", { src: "Front.jpg", alt: "Afterform studio card, front" }),
        /* @__PURE__ */ A.jsx("img", { src: "Back.jpg", alt: "Afterform studio card, back" })
      ] }) }),
      /* @__PURE__ */ A.jsxs("button", { className: "detail-text-link", onClick: () => l(!a), children: [
        "Flip the card ",
        /* @__PURE__ */ A.jsx(ye, { name: "refresh" })
      ] })
    ] }),
    /* @__PURE__ */ A.jsxs("article", { children: [
      /* @__PURE__ */ A.jsx("span", { className: "detail-kicker", children: "02 / A place to experiment" }),
      /* @__PURE__ */ A.jsx("h2", { children: "Marks in motion." }),
      /* @__PURE__ */ A.jsx("img", { className: "interaction-poster", src: "visions/interaction-light.jpg", alt: "Photographed light trails moving across a dark night scene" }),
      /* @__PURE__ */ A.jsxs("a", { className: "detail-text-link", href: "tools/", children: [
        "Open the tools playground ",
        /* @__PURE__ */ A.jsx(ye, { name: "diagonal" })
      ] })
    ] })
  ] });
}
function cM() {
  return /* @__PURE__ */ A.jsxs("div", { className: "studio-detail", children: [
    /* @__PURE__ */ A.jsx("img", { src: "ridge.jpg", alt: "Mountain landscape behind the Afterform identity" }),
    /* @__PURE__ */ A.jsxs("div", { className: "studio-people", children: [
      /* @__PURE__ */ A.jsx("h2", { children: "Lead Designers" }),
      /* @__PURE__ */ A.jsxs("a", { href: "https://portfolio-isharik.vercel.app/", target: "_blank", rel: "noopener noreferrer", children: [
        /* @__PURE__ */ A.jsx("span", { children: "Sharik Hussain" }),
        /* @__PURE__ */ A.jsxs("span", { children: [
          "Portfolio ",
          /* @__PURE__ */ A.jsx(ye, { name: "diagonal" })
        ] })
      ] }),
      /* @__PURE__ */ A.jsxs("a", { href: "https://basitbashir.vercel.app/", target: "_blank", rel: "noopener noreferrer", children: [
        /* @__PURE__ */ A.jsx("span", { children: "Basit Bashir" }),
        /* @__PURE__ */ A.jsxs("span", { children: [
          "Portfolio ",
          /* @__PURE__ */ A.jsx(ye, { name: "diagonal" })
        ] })
      ] }),
      /* @__PURE__ */ A.jsxs("p", { className: "studio-reach", children: [
        "Reach our core team at ",
        /* @__PURE__ */ A.jsx("a", { href: "mailto:studiosafterform@gmail.com", children: "studiosafterform@gmail.com" })
      ] })
    ] })
  ] });
}
function fM({ page: a }) {
  return /* @__PURE__ */ A.jsxs("article", { className: `detail-page ${a === "motion" ? "motion-page" : ""}`, "aria-label": us[a].title, children: [
    a !== "motion" && a !== "launch-films" && a !== "web-design" && /* @__PURE__ */ A.jsx(aM, { page: a }),
    /* @__PURE__ */ A.jsx("div", { className: "detail-body", children: a === "launch-films" || a === "web-design" ? /* @__PURE__ */ A.jsx(lM, { cinema: a === "launch-films" }, a) : a === "development" ? /* @__PURE__ */ A.jsx(sM, {}) : a === "motion" ? /* @__PURE__ */ A.jsx(uM, {}) : a === "art-direction" ? /* @__PURE__ */ A.jsx(oM, {}) : a === "interaction" ? /* @__PURE__ */ A.jsx(rM, {}) : /* @__PURE__ */ A.jsx(cM, {}) }),
    /* @__PURE__ */ A.jsxs("div", { className: "detail-close", children: [
      /* @__PURE__ */ A.jsxs("a", { href: "#studio", children: [
        /* @__PURE__ */ A.jsx(ye, { name: "left" }),
        "Explore all disciplines"
      ] }),
      /* @__PURE__ */ A.jsxs("button", { className: "pill", onClick: iM, children: [
        "Let’s talk ",
        /* @__PURE__ */ A.jsx(ye, { name: "diagonal" })
      ] })
    ] })
  ] });
}
function hM() {
  const [a, l] = K.useState(cv), o = K.useRef(null), r = K.useRef(0);
  return K.useEffect(() => {
    const f = () => l(cv());
    return addEventListener("hashchange", f), () => removeEventListener("hashchange", f);
  }, []), K.useLayoutEffect(() => {
    const f = document.getElementById("homepage"), d = document.getElementById("detail-root");
    if (a && !o.current && (r.current = window.scrollY), f.hidden = !!a, d.hidden = !a, document.body.classList.toggle("viewing-detail", !!a), document.title = a ? `${us[a].title} — Afterform` : "Afterform — Web design, development & launch films", a)
      document.querySelectorAll("#homepage video").forEach((h) => h.pause()), document.querySelector("#home")?.classList.remove("watching"), window.scrollTo({ top: 0, behavior: "instant" }), d.querySelector("h1")?.focus({ preventScroll: !0 });
    else if (o.current) {
      const h = document.getElementById(location.hash.slice(1) || "studio");
      h ? (h.scrollIntoView({ behavior: "instant" }), h.tabIndex = -1, h.focus({ preventScroll: !0 })) : window.scrollTo({ top: r.current, behavior: "instant" });
    }
    o.current = a;
  }, [a]), /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
    /* @__PURE__ */ A.jsxs("div", { className: "disciplines-heading", children: [
      /* @__PURE__ */ A.jsxs("h2", { children: [
        "Different disciplines.",
        /* @__PURE__ */ A.jsx("br", {}),
        /* @__PURE__ */ A.jsx("span", { children: "One point of view." })
      ] }),
      /* @__PURE__ */ A.jsxs("p", { children: [
        "From the first frame to the final interaction.",
        /* @__PURE__ */ A.jsx("br", {}),
        "Explore what we do."
      ] })
    ] }),
    /* @__PURE__ */ A.jsx(tM, { frames: eM, hoverSize: 6, gapSize: 4, showFrames: !0 }),
    /* @__PURE__ */ A.jsxs("div", { className: "disciplines-foot", children: [
      /* @__PURE__ */ A.jsx("span", { children: "Design, build, move." }),
      /* @__PURE__ */ A.jsxs("span", { children: [
        "Choose a frame to explore ",
        /* @__PURE__ */ A.jsx(ye, { name: "diagonal" })
      ] })
    ] }),
    a && nb.createPortal(/* @__PURE__ */ A.jsx(fM, { page: a }, a), document.getElementById("detail-root"))
  ] });
}
eb.createRoot(document.getElementById("services")).render(/* @__PURE__ */ A.jsx(hM, {}));
