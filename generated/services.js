var Jc = { exports: {} }, Ql = {};
var Hp;
function KT() {
  if (Hp) return Ql;
  Hp = 1;
  var a = /* @__PURE__ */ Symbol.for("react.transitional.element"), l = /* @__PURE__ */ Symbol.for("react.fragment");
  function r(o, f, d) {
    var h = null;
    if (d !== void 0 && (h = "" + d), f.key !== void 0 && (h = "" + f.key), "key" in f) {
      d = {};
      for (var y in f)
        y !== "key" && (d[y] = f[y]);
    } else d = f;
    return f = d.ref, {
      $$typeof: a,
      type: o,
      key: h,
      ref: f !== void 0 ? f : null,
      props: d
    };
  }
  return Ql.Fragment = l, Ql.jsx = r, Ql.jsxs = r, Ql;
}
var Lp;
function JT() {
  return Lp || (Lp = 1, Jc.exports = KT()), Jc.exports;
}
var z = JT(), Pc = { exports: {} }, st = {};
var Yp;
function PT() {
  if (Yp) return st;
  Yp = 1;
  var a = /* @__PURE__ */ Symbol.for("react.transitional.element"), l = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), f = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), h = /* @__PURE__ */ Symbol.for("react.context"), y = /* @__PURE__ */ Symbol.for("react.forward_ref"), S = /* @__PURE__ */ Symbol.for("react.suspense"), v = /* @__PURE__ */ Symbol.for("react.memo"), g = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), b = /* @__PURE__ */ Symbol.for("react.view_transition"), j = Symbol.iterator;
  function N(A) {
    return A === null || typeof A != "object" ? null : (A = j && A[j] || A["@@iterator"], typeof A == "function" ? A : null);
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
  }, w = Object.assign, H = {};
  function q(A, B, tt) {
    this.props = A, this.context = B, this.refs = H, this.updater = tt || U;
  }
  q.prototype.isReactComponent = {}, q.prototype.setState = function(A, B) {
    if (typeof A != "object" && typeof A != "function" && A != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, A, B, "setState");
  }, q.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function G() {
  }
  G.prototype = q.prototype;
  function Q(A, B, tt) {
    this.props = A, this.context = B, this.refs = H, this.updater = tt || U;
  }
  var at = Q.prototype = new G();
  at.constructor = Q, w(at, q.prototype), at.isPureReactComponent = !0;
  var ft = Array.isArray;
  function K() {
  }
  var X = { H: null, A: null, T: null, S: null }, Ot = Object.prototype.hasOwnProperty;
  function $(A, B, tt) {
    var et = tt.ref;
    return {
      $$typeof: a,
      type: A,
      key: B,
      ref: et !== void 0 ? et : null,
      props: tt
    };
  }
  function vt(A, B) {
    return $(A.type, B, A.props);
  }
  function zt(A) {
    return typeof A == "object" && A !== null && A.$$typeof === a;
  }
  function de(A) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function(tt) {
      return B[tt];
    });
  }
  var Wt = /\/+/g;
  function Rt(A, B) {
    return typeof A == "object" && A !== null && A.key != null ? de("" + A.key) : B.toString(36);
  }
  function L(A) {
    switch (A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw A.reason;
      default:
        switch (typeof A.status == "string" ? A.then(K, K) : (A.status = "pending", A.then(
          function(B) {
            A.status === "pending" && (A.status = "fulfilled", A.value = B);
          },
          function(B) {
            A.status === "pending" && (A.status = "rejected", A.reason = B);
          }
        )), A.status) {
          case "fulfilled":
            return A.value;
          case "rejected":
            throw A.reason;
        }
    }
    throw A;
  }
  function it(A, B, tt, et, St) {
    var Tt = typeof A;
    (Tt === "undefined" || Tt === "boolean") && (A = null);
    var Et = !1;
    if (A === null) Et = !0;
    else
      switch (Tt) {
        case "bigint":
        case "string":
        case "number":
          Et = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case a:
            case l:
              Et = !0;
              break;
            case g:
              return Et = A._init, it(
                Et(A._payload),
                B,
                tt,
                et,
                St
              );
          }
      }
    if (Et)
      return St = St(A), Et = et === "" ? "." + Rt(A, 0) : et, ft(St) ? (tt = "", Et != null && (tt = Et.replace(Wt, "$&/") + "/"), it(St, B, tt, "", function(xn) {
        return xn;
      })) : St != null && (zt(St) && (St = vt(
        St,
        tt + (St.key == null || A && A.key === St.key ? "" : ("" + St.key).replace(
          Wt,
          "$&/"
        ) + "/") + Et
      )), B.push(St)), 1;
    Et = 0;
    var W = et === "" ? "." : et + ":";
    if (ft(A))
      for (var lt = 0; lt < A.length; lt++)
        et = A[lt], Tt = W + Rt(et, lt), Et += it(
          et,
          B,
          tt,
          Tt,
          St
        );
    else if (lt = N(A), typeof lt == "function")
      for (A = lt.call(A), lt = 0; !(et = A.next()).done; )
        et = et.value, Tt = W + Rt(et, lt++), Et += it(
          et,
          B,
          tt,
          Tt,
          St
        );
    else if (Tt === "object") {
      if (typeof A.then == "function")
        return it(
          L(A),
          B,
          tt,
          et,
          St
        );
      throw B = String(A), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Et;
  }
  function J(A, B, tt) {
    if (A == null) return A;
    var et = [], St = 0;
    return it(A, et, "", "", function(Tt) {
      return B.call(tt, Tt, St++);
    }), et;
  }
  function rt(A) {
    if (A._status === -1) {
      var B = A._result, tt = B();
      tt.then(
        function(et) {
          (A._status === 0 || A._status === -1) && (A._status = 1, A._result = et, tt.status === void 0 && (tt.status = "fulfilled", tt.value = et));
        },
        function(et) {
          (A._status === 0 || A._status === -1) && (A._status = 2, A._result = et, tt.status === void 0 && (tt.status = "rejected", tt.reason = et));
        }
      ), A._status === -1 && (A._status = 0, A._result = tt);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var ht = typeof reportError == "function" ? reportError : function(A) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var B = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
        error: A
      });
      if (!window.dispatchEvent(B)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", A);
      return;
    }
    console.error(A);
  };
  function It(A) {
    var B = X.T, tt = {};
    tt.types = B !== null ? B.types : null, X.T = tt;
    try {
      var et = A(), St = X.S;
      St !== null && St(tt, et), typeof et == "object" && et !== null && typeof et.then == "function" && et.then(K, ht);
    } catch (Tt) {
      ht(Tt);
    } finally {
      B !== null && tt.types !== null && (B.types = tt.types), X.T = B;
    }
  }
  function ke(A) {
    var B = X.T;
    if (B !== null) {
      var tt = B.types;
      tt === null ? B.types = [A] : tt.indexOf(A) === -1 && tt.push(A);
    } else It(ke.bind(null, A));
  }
  var Ti = {
    map: J,
    forEach: function(A, B, tt) {
      J(
        A,
        function() {
          B.apply(this, arguments);
        },
        tt
      );
    },
    count: function(A) {
      var B = 0;
      return J(A, function() {
        B++;
      }), B;
    },
    toArray: function(A) {
      return J(A, function(B) {
        return B;
      }) || [];
    },
    only: function(A) {
      if (!zt(A))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return A;
    }
  };
  return st.Activity = p, st.Children = Ti, st.Component = q, st.Fragment = r, st.Profiler = f, st.PureComponent = Q, st.StrictMode = o, st.Suspense = S, st.ViewTransition = b, st.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X, st.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(A) {
      return X.H.useMemoCache(A);
    }
  }, st.addTransitionType = ke, st.cache = function(A) {
    return function() {
      return A.apply(null, arguments);
    };
  }, st.cacheSignal = function() {
    return null;
  }, st.cloneElement = function(A, B, tt) {
    if (A == null)
      throw Error(
        "The argument must be a React element, but you passed " + A + "."
      );
    var et = w({}, A.props), St = A.key;
    if (B != null)
      for (Tt in B.key !== void 0 && (St = "" + B.key), B)
        !Ot.call(B, Tt) || Tt === "key" || Tt === "__self" || Tt === "__source" || Tt === "ref" && B.ref === void 0 || (et[Tt] = B[Tt]);
    var Tt = arguments.length - 2;
    if (Tt === 1) et.children = tt;
    else if (1 < Tt) {
      for (var Et = Array(Tt), W = 0; W < Tt; W++)
        Et[W] = arguments[W + 2];
      et.children = Et;
    }
    return $(A.type, St, et);
  }, st.createContext = function(A) {
    return A = {
      $$typeof: h,
      _currentValue: A,
      _currentValue2: A,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, A.Provider = A, A.Consumer = {
      $$typeof: d,
      _context: A
    }, A;
  }, st.createElement = function(A, B, tt) {
    var et, St = {}, Tt = null;
    if (B != null)
      for (et in B.key !== void 0 && (Tt = "" + B.key), B)
        Ot.call(B, et) && et !== "key" && et !== "__self" && et !== "__source" && (St[et] = B[et]);
    var Et = arguments.length - 2;
    if (Et === 1) St.children = tt;
    else if (1 < Et) {
      for (var W = Array(Et), lt = 0; lt < Et; lt++)
        W[lt] = arguments[lt + 2];
      St.children = W;
    }
    if (A && A.defaultProps)
      for (et in Et = A.defaultProps, Et)
        St[et] === void 0 && (St[et] = Et[et]);
    return $(A, Tt, St);
  }, st.createRef = function() {
    return { current: null };
  }, st.forwardRef = function(A) {
    return { $$typeof: y, render: A };
  }, st.isValidElement = zt, st.lazy = function(A) {
    return {
      $$typeof: g,
      _payload: { _status: -1, _result: A },
      _init: rt
    };
  }, st.memo = function(A, B) {
    return {
      $$typeof: v,
      type: A,
      compare: B === void 0 ? null : B
    };
  }, st.startTransition = It, st.unstable_useCacheRefresh = function() {
    return X.H.useCacheRefresh();
  }, st.use = function(A) {
    return X.H.use(A);
  }, st.useActionState = function(A, B, tt) {
    return X.H.useActionState(A, B, tt);
  }, st.useCallback = function(A, B) {
    return X.H.useCallback(A, B);
  }, st.useContext = function(A) {
    return X.H.useContext(A);
  }, st.useDebugValue = function() {
  }, st.useDeferredValue = function(A, B) {
    return X.H.useDeferredValue(A, B);
  }, st.useEffect = function(A, B) {
    return X.H.useEffect(A, B);
  }, st.useEffectEvent = function(A) {
    return X.H.useEffectEvent(A);
  }, st.useId = function() {
    return X.H.useId();
  }, st.useImperativeHandle = function(A, B, tt) {
    return X.H.useImperativeHandle(A, B, tt);
  }, st.useInsertionEffect = function(A, B) {
    return X.H.useInsertionEffect(A, B);
  }, st.useLayoutEffect = function(A, B) {
    return X.H.useLayoutEffect(A, B);
  }, st.useMemo = function(A, B) {
    return X.H.useMemo(A, B);
  }, st.useOptimistic = function(A, B) {
    return X.H.useOptimistic(A, B);
  }, st.useReducer = function(A, B, tt) {
    return X.H.useReducer(A, B, tt);
  }, st.useRef = function(A) {
    return X.H.useRef(A);
  }, st.useState = function(A) {
    return X.H.useState(A);
  }, st.useSyncExternalStore = function(A, B, tt) {
    return X.H.useSyncExternalStore(
      A,
      B,
      tt
    );
  }, st.useTransition = function() {
    return X.H.useTransition();
  }, st.version = "19.3.1", st;
}
var qp;
function Yf() {
  return qp || (qp = 1, Pc.exports = PT()), Pc.exports;
}
var k = Yf(), Fc = { exports: {} }, Zl = {}, kc = { exports: {} }, Wc = {};
var Gp;
function FT() {
  return Gp || (Gp = 1, (function(a) {
    function l(L, it) {
      var J = L.length;
      L.push(it);
      t: for (; 0 < J; ) {
        var rt = J - 1 >>> 1, ht = L[rt];
        if (0 < f(ht, it))
          L[rt] = it, L[J] = ht, J = rt;
        else break t;
      }
    }
    function r(L) {
      return L.length === 0 ? null : L[0];
    }
    function o(L) {
      if (L.length === 0) return null;
      var it = L[0], J = L.pop();
      if (J !== it) {
        L[0] = J;
        t: for (var rt = 0, ht = L.length, It = ht >>> 1; rt < It; ) {
          var ke = 2 * (rt + 1) - 1, Ti = L[ke], A = ke + 1, B = L[A];
          if (0 > f(Ti, J))
            A < ht && 0 > f(B, Ti) ? (L[rt] = B, L[A] = J, rt = A) : (L[rt] = Ti, L[ke] = J, rt = ke);
          else if (A < ht && 0 > f(B, J))
            L[rt] = B, L[A] = J, rt = A;
          else break t;
        }
      }
      return it;
    }
    function f(L, it) {
      var J = L.sortIndex - it.sortIndex;
      return J !== 0 ? J : L.id - it.id;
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
    var S = [], v = [], g = 1, p = null, b = 3, j = !1, N = !1, U = !1, w = !1, H = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    function Q(L) {
      for (var it = r(v); it !== null; ) {
        if (it.callback === null) o(v);
        else if (it.startTime <= L)
          o(v), it.sortIndex = it.expirationTime, l(S, it);
        else break;
        it = r(v);
      }
    }
    function at(L) {
      if (U = !1, Q(L), !N)
        if (r(S) !== null)
          N = !0, ft || (ft = !0, zt());
        else {
          var it = r(v);
          it !== null && Rt(at, it.startTime - L);
        }
    }
    var ft = !1, K = -1, X = 5, Ot = -1;
    function $() {
      return w ? !0 : !(a.unstable_now() - Ot < X);
    }
    function vt() {
      if (w = !1, ft) {
        var L = a.unstable_now();
        Ot = L;
        var it = !0;
        try {
          t: {
            N = !1, U && (U = !1, q(K), K = -1), j = !0;
            var J = b;
            try {
              e: {
                for (Q(L), p = r(S); p !== null && !(p.expirationTime > L && $()); ) {
                  var rt = p.callback;
                  if (typeof rt == "function") {
                    p.callback = null, b = p.priorityLevel;
                    var ht = rt(
                      p.expirationTime <= L
                    );
                    if (L = a.unstable_now(), typeof ht == "function") {
                      p.callback = ht, Q(L), it = !0;
                      break e;
                    }
                    p === r(S) && o(S), Q(L);
                  } else o(S);
                  p = r(S);
                }
                if (p !== null) it = !0;
                else {
                  var It = r(v);
                  It !== null && Rt(
                    at,
                    It.startTime - L
                  ), it = !1;
                }
              }
              break t;
            } finally {
              p = null, b = J, j = !1;
            }
            it = void 0;
          }
        } finally {
          it ? zt() : ft = !1;
        }
      }
    }
    var zt;
    if (typeof G == "function")
      zt = function() {
        G(vt);
      };
    else if (typeof MessageChannel < "u") {
      var de = new MessageChannel(), Wt = de.port2;
      de.port1.onmessage = vt, zt = function() {
        Wt.postMessage(null);
      };
    } else
      zt = function() {
        H(vt, 0);
      };
    function Rt(L, it) {
      K = H(function() {
        L(a.unstable_now());
      }, it);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, a.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : X = 0 < L ? Math.floor(1e3 / L) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, a.unstable_next = function(L) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var it = 3;
          break;
        default:
          it = b;
      }
      var J = b;
      b = it;
      try {
        return L();
      } finally {
        b = J;
      }
    }, a.unstable_requestPaint = function() {
      w = !0;
    }, a.unstable_runWithPriority = function(L, it) {
      switch (L) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          L = 3;
      }
      var J = b;
      b = L;
      try {
        return it();
      } finally {
        b = J;
      }
    }, a.unstable_scheduleCallback = function(L, it, J) {
      var rt = a.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? rt + J : rt) : J = rt, L) {
        case 1:
          var ht = -1;
          break;
        case 2:
          ht = 250;
          break;
        case 5:
          ht = 1073741823;
          break;
        case 4:
          ht = 1e4;
          break;
        default:
          ht = 5e3;
      }
      return ht = J + ht, L = {
        id: g++,
        callback: it,
        priorityLevel: L,
        startTime: J,
        expirationTime: ht,
        sortIndex: -1
      }, J > rt ? (L.sortIndex = J, l(v, L), r(S) === null && L === r(v) && (U ? (q(K), K = -1) : U = !0, Rt(at, J - rt))) : (L.sortIndex = ht, l(S, L), N || j || (N = !0, ft || (ft = !0, zt()))), L;
    }, a.unstable_shouldYield = $, a.unstable_wrapCallback = function(L) {
      var it = b;
      return function() {
        var J = b;
        b = it;
        try {
          return L.apply(this, arguments);
        } finally {
          b = J;
        }
      };
    };
  })(Wc)), Wc;
}
var Xp;
function kT() {
  return Xp || (Xp = 1, kc.exports = FT()), kc.exports;
}
var Ic = { exports: {} }, ce = {};
var Qp;
function WT() {
  if (Qp) return ce;
  Qp = 1;
  var a = Yf();
  function l(g) {
    var p = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        p += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + g + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var o = {
    d: {
      f: r,
      r: function() {
        throw Error(l(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, f = /* @__PURE__ */ Symbol.for("react.portal"), d = /* @__PURE__ */ Symbol.for("react.recoverable"), h = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function y(g, p, b) {
    var j = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: j == null ? null : j === h ? h : "" + j,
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
  return ce.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ce.browser = function(g) {
    return { $$typeof: d, _reason: g };
  }, ce.createPortal = function(g, p) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(l(299));
    return y(g, p, null, b);
  }, ce.flushSync = function(g) {
    var p = S.T, b = o.p;
    try {
      if (S.T = null, o.p = 2, g) return g();
    } finally {
      S.T = p, o.p = b, o.d.f();
    }
  }, ce.preconnect = function(g, p) {
    typeof g == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, o.d.C(g, p));
  }, ce.prefetchDNS = function(g) {
    typeof g == "string" && o.d.D(g);
  }, ce.preinit = function(g, p) {
    if (typeof g == "string" && p && typeof p.as == "string") {
      var b = p.as, j = v(b, p.crossOrigin), N = typeof p.integrity == "string" ? p.integrity : void 0, U = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      b === "style" ? o.d.S(
        g,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: j,
          integrity: N,
          fetchPriority: U
        }
      ) : b === "script" && o.d.X(g, {
        crossOrigin: j,
        integrity: N,
        fetchPriority: U,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, ce.preinitModule = function(g, p) {
    if (typeof g == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var b = v(
            p.as,
            p.crossOrigin
          );
          o.d.M(g, {
            crossOrigin: b,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && o.d.M(g);
  }, ce.preload = function(g, p) {
    if (typeof g == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var b = p.as, j = v(b, p.crossOrigin);
      o.d.L(g, b, {
        crossOrigin: j,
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
  }, ce.preloadModule = function(g, p) {
    if (typeof g == "string")
      if (p) {
        var b = v(p.as, p.crossOrigin);
        o.d.m(g, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: b,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else o.d.m(g);
  }, ce.requestFormReset = function(g) {
    o.d.r(g);
  }, ce.unstable_batchedUpdates = function(g, p) {
    return g(p);
  }, ce.useFormState = function(g, p, b) {
    return S.H.useFormState(g, p, b);
  }, ce.useFormStatus = function() {
    return S.H.useHostTransitionStatus();
  }, ce.version = "19.3.1", ce;
}
var Zp;
function rv() {
  if (Zp) return Ic.exports;
  Zp = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (l) {
        console.error(l);
      }
  }
  return a(), Ic.exports = WT(), Ic.exports;
}
var Kp;
function IT() {
  if (Kp) return Zl;
  Kp = 1;
  var a = kT(), l = Yf(), r = rv();
  function o(t) {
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
      throw Error(o(188));
  }
  function v(t) {
    var e = t.alternate;
    if (!e) {
      if (e = d(t), e === null) throw Error(o(188));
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
        throw Error(o(188));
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
          if (!c) throw Error(o(189));
        }
      }
      if (n.alternate !== i) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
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
  function j(t) {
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
  function w(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var H = null, q = null;
  function G(t, e, n) {
    return t === n ? !0 : t === e ? (H = t, !0) : !1;
  }
  function Q(t, e, n) {
    return t === n ? (q = t, !1) : t === e ? (q !== null && (H = t), !0) : !1;
  }
  function at(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function ft(t, e, n) {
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
  var K = Object.assign, X = /* @__PURE__ */ Symbol.for("react.element"), Ot = /* @__PURE__ */ Symbol.for("react.transitional.element"), $ = /* @__PURE__ */ Symbol.for("react.portal"), vt = /* @__PURE__ */ Symbol.for("react.fragment"), zt = /* @__PURE__ */ Symbol.for("react.strict_mode"), de = /* @__PURE__ */ Symbol.for("react.profiler"), Wt = /* @__PURE__ */ Symbol.for("react.consumer"), Rt = /* @__PURE__ */ Symbol.for("react.context"), L = /* @__PURE__ */ Symbol.for("react.forward_ref"), it = /* @__PURE__ */ Symbol.for("react.suspense"), J = /* @__PURE__ */ Symbol.for("react.suspense_list"), rt = /* @__PURE__ */ Symbol.for("react.memo"), ht = /* @__PURE__ */ Symbol.for("react.lazy"), It = /* @__PURE__ */ Symbol.for("react.activity"), ke = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Ti = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), A = /* @__PURE__ */ Symbol.for("react.view_transition"), B = /* @__PURE__ */ Symbol.for("react.recoverable"), tt = Symbol.iterator;
  function et(t) {
    return t === null || typeof t != "object" ? null : (t = tt && t[tt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var St = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Tt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === St ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case vt:
        return "Fragment";
      case de:
        return "Profiler";
      case zt:
        return "StrictMode";
      case it:
        return "Suspense";
      case J:
        return "SuspenseList";
      case It:
        return "Activity";
      case A:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case $:
          return "Portal";
        case Rt:
          return t.displayName || "Context";
        case Wt:
          return (t._context.displayName || "Context") + ".Consumer";
        case L:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case rt:
          return e = t.displayName || null, e !== null ? e : Tt(t.type) || "Memo";
        case ht:
          e = t._payload, t = t._init;
          try {
            return Tt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Et = Array.isArray, W = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, lt = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, xn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, fo = [], ki = -1;
  function un(t) {
    return { current: t };
  }
  function ie(t) {
    0 > ki || (t.current = fo[ki], fo[ki] = null, ki--);
  }
  function wt(t, e) {
    ki++, fo[ki] = t.current, t.current = e;
  }
  var on = un(null), ka = un(null), qn = un(null), us = un(null);
  function os(t, e) {
    switch (wt(qn, e), wt(ka, t), wt(on, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Jy(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Jy(e), t = Py(e, t);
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
    ie(on), wt(on, t);
  }
  function Wi() {
    ie(on), ie(ka), ie(qn);
  }
  function ho(t) {
    var e = t.memoizedState;
    e !== null && (Ha._currentValue = e.memoizedState, wt(us, t)), e = on.current;
    var n = Py(e, t.type);
    e !== n && (wt(ka, t), wt(on, n));
  }
  function rs(t) {
    ka.current === t && (ie(on), ie(ka)), us.current === t && (ie(us), Ha._currentValue = xn);
  }
  var mo, mh;
  function Gn(t) {
    if (mo === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        mo = e && e[1] || "", mh = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + mo + t + mh;
  }
  var yo = !1;
  function po(t, e) {
    if (!t || yo) return "";
    yo = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var V = function() {
                throw Error();
              };
              if (Object.defineProperty(V.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(V, []);
                } catch (Y) {
                  var x = Y;
                }
                Reflect.construct(t, [], V);
              } else {
                try {
                  V.call();
                } catch (Y) {
                  x = Y;
                }
                V = !1;
                try {
                  var O = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), V = !0, new t();
                } finally {
                  V && (O !== void 0 ? Object.defineProperty(t.prototype, "props", O) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Y) {
                x = Y;
              }
              (V = t()) && typeof V.catch == "function" && V.catch(function() {
              });
            }
          } catch (Y) {
            if (Y && x && typeof Y.stack == "string")
              return [Y.stack, x.stack];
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
`), D = m.split(`
`);
        for (s = i = 0; i < T.length && !T[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; s < D.length && !D[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (i === T.length || s === D.length)
          for (i = T.length - 1, s = D.length - 1; 1 <= i && 0 <= s && T[i] !== D[s]; )
            s--;
        for (; 1 <= i && 0 <= s; i--, s--)
          if (T[i] !== D[s]) {
            if (i !== 1 || s !== 1)
              do
                if (i--, s--, 0 > s || T[i] !== D[s]) {
                  var R = `
` + T[i].replace(" at new ", " at ");
                  return t.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", t.displayName)), R;
                }
              while (1 <= i && 0 <= s);
            break;
          }
      }
    } finally {
      yo = !1, Error.prepareStackTrace = n;
    }
    return (n = t ? t.displayName || t.name : "") ? Gn(n) : "";
  }
  function k0(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Gn(t.type);
      case 16:
        return Gn("Lazy");
      case 13:
        return t.child !== e && e !== null ? Gn("Suspense Fallback") : Gn("Suspense");
      case 19:
        return Gn("SuspenseList");
      case 0:
      case 15:
        return po(t.type, !1);
      case 11:
        return po(t.type.render, !1);
      case 1:
        return po(t.type, !0);
      case 31:
        return Gn("Activity");
      case 30:
        return Gn("ViewTransition");
      default:
        return "";
    }
  }
  function yh(t) {
    try {
      var e = "", n = null;
      do
        e += k0(t, n), n = t, t = t.return;
      while (t);
      return e;
    } catch (i) {
      return `
Error generating stack: ` + i.message + `
` + i.stack;
    }
  }
  var go = Object.prototype.hasOwnProperty, vo = a.unstable_scheduleCallback, So = a.unstable_cancelCallback, W0 = a.unstable_shouldYield, I0 = a.unstable_requestPaint, Ce = a.unstable_now, $0 = a.unstable_getCurrentPriorityLevel, ph = a.unstable_ImmediatePriority, gh = a.unstable_UserBlockingPriority, cs = a.unstable_NormalPriority, t1 = a.unstable_LowPriority, vh = a.unstable_IdlePriority, e1 = a.log, n1 = a.unstable_setDisableYieldValue, Wa = null, Oe = null;
  function Xn(t) {
    if (typeof e1 == "function" && n1(t), Oe && typeof Oe.setStrictMode == "function")
      try {
        Oe.setStrictMode(Wa, t);
      } catch {
      }
  }
  var ze = Math.clz32 ? Math.clz32 : l1, i1 = Math.log, a1 = Math.LN2;
  function l1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (i1(t) / a1 | 0) | 0;
  }
  var fs = 256, hs = 262144, ds = 4194304;
  function bi(t) {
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
  function ms(t, e, n) {
    var i = t.pendingLanes;
    if (i === 0) return 0;
    var s = 0, u = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var m = i & 134217727;
    return m !== 0 ? (i = m & ~u, i !== 0 ? s = bi(i) : (c &= m, c !== 0 ? s = bi(c) : n || (n = m & ~t, n !== 0 && (s = bi(n))))) : (m = i & ~u, m !== 0 ? s = bi(m) : c !== 0 ? s = bi(c) : n || (n = i & ~t, n !== 0 && (s = bi(n)))), s === 0 ? 0 : e !== 0 && e !== s && (e & u) === 0 && (u = s & -s, n = e & -e, u >= n || u === 32 && (n & 4194048) !== 0) ? e : s;
  }
  function Ia(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Sh(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var i = 31 - ze(n), s = 1 << i;
        e |= t[i], n &= ~s;
      }
    return e;
  }
  function s1(t, e) {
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
  function Th() {
    var t = ds;
    return ds <<= 1, (ds & 62914560) === 0 && (ds = 4194304), t;
  }
  function To(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function $a(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function u1(t, e, n, i, s, u) {
    var c = t.pendingLanes;
    t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
    var m = t.entanglements, T = t.expirationTimes, D = t.hiddenUpdates;
    for (n = c & ~n; 0 < n; ) {
      var R = 31 - ze(n), V = 1 << R;
      m[R] = 0, T[R] = -1;
      var x = D[R];
      if (x !== null)
        for (D[R] = null, R = 0; R < x.length; R++) {
          var O = x[R];
          O !== null && (O.lane &= -536870913);
        }
      n &= ~V;
    }
    i !== 0 && bh(t, i, 0), u !== 0 && s === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~e));
  }
  function bh(t, e, n) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var i = 31 - ze(e);
    t.entangledLanes |= e, t.entanglements[i] = t.entanglements[i] | 1073741824 | n & 261930;
  }
  function Eh(t, e) {
    var n = t.entangledLanes |= e;
    for (t = t.entanglements; n; ) {
      var i = 31 - ze(n), s = 1 << i;
      s & e | t[i] & e && (t[i] |= e), n &= ~s;
    }
  }
  function Ah(t, e) {
    var n = e & -e;
    return n = (n & 42) !== 0 ? 1 : bo(n), (n & (t.suspendedLanes | e)) !== 0 ? 0 : n;
  }
  function bo(t) {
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
  function Eo(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function xh() {
    var t = lt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Np(t.type));
  }
  function Mh(t, e) {
    var n = lt.p;
    try {
      return lt.p = t, e();
    } finally {
      lt.p = n;
    }
  }
  var Mn = Math.random().toString(36).slice(2), ae = "__reactFiber$" + Mn, be = "__reactProps$" + Mn, Ii = "__reactContainer$" + Mn, Dh = "__reactEvents$" + Mn, o1 = "__reactListeners$" + Mn, r1 = "__reactHandles$" + Mn, Ch = "__reactResources$" + Mn, tl = "__reactMarker$" + Mn, ys = "__reactLoad$" + Mn;
  function ps(t) {
    delete t[ae], delete t[be], delete t[o1], delete t[r1];
  }
  function Ei(t) {
    var e;
    if (e = t[ae]) return e;
    for (var n = t.parentNode; n; ) {
      if (e = n[Ii] || n[ae]) {
        if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
          for (t = fp(t); t !== null; ) {
            if (n = t[ae]) return n;
            t = fp(t);
          }
        return e;
      }
      t = n, n = t.parentNode;
    }
    return null;
  }
  function $i(t) {
    if (t = t[ae] || t[Ii]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function el(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function ta(t) {
    var e = t[Ch];
    return e || (e = t[Ch] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function $t(t) {
    t[tl] = !0;
  }
  function Oh(t) {
    t[ys] = void 0;
  }
  var zh = /* @__PURE__ */ new Set(), Rh = {};
  function Ai(t, e) {
    ea(t, e), ea(t + "Capture", e);
  }
  function ea(t, e) {
    for (Rh[t] = e, t = 0; t < e.length; t++)
      zh.add(e[t]);
  }
  var c1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Nh = {}, _h = {};
  function f1(t) {
    return go.call(_h, t) ? !0 : go.call(Nh, t) ? !1 : c1.test(t) ? _h[t] = !0 : (Nh[t] = !0, !1);
  }
  var bt = !1;
  function Vh() {
    var t = bt;
    return bt = !1, t;
  }
  function gs(t, e, n) {
    if (f1(e))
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
  function vs(t, e, n) {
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
  function Dn(t, e, n, i) {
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
  function Re(t) {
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
  function jh(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function h1(t, e, n) {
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
      var e = jh(t) ? "checked" : "value";
      t._valueTracker = h1(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function wh(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(), i = "";
    return t && (i = jh(t) ? t.checked ? "true" : "false" : t.value), t = i, t !== n ? (e.setValue(t), !0) : !1;
  }
  var d1 = /[\n"\\]/g;
  function Le(t) {
    return t.replace(
      d1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function xo(t, e, n, i, s, u, c, m) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Re(e)) : t.value !== "" + Re(e) && (t.value = "" + Re(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), e != null ? c === "number" && t.value == e ? Mo(t, Re(t.value)) : Mo(t, Re(e)) : n != null ? Mo(t, Re(n)) : i != null && t.removeAttribute("value"), s == null && u != null && (t.defaultChecked = !!u), s != null && (t.checked = s && typeof s != "function" && typeof s != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + Re(m) : t.removeAttribute("name");
  }
  function Uh(t, e, n, i, s, u, c, m) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        Ao(t);
        return;
      }
      n = n != null ? "" + Re(n) : "", e = e != null ? "" + Re(e) : n, m || e === t.value || (t.value = e), t.defaultValue = e;
    }
    i = i ?? s, i = typeof i != "function" && typeof i != "symbol" && !!i, t.checked = m ? t.checked : !!i, t.defaultChecked = !!i, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), Ao(t);
  }
  function Mo(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function na(t, e, n, i) {
    if (t = t.options, e) {
      e = {};
      for (var s = 0; s < n.length; s++)
        e["$" + n[s]] = !0;
      for (n = 0; n < t.length; n++)
        s = e.hasOwnProperty("$" + t[n].value), t[n].selected !== s && (t[n].selected = s), s && i && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + Re(n), e = null, s = 0; s < t.length; s++) {
        if (t[s].value === n) {
          t[s].selected = !0, i && (t[s].defaultSelected = !0);
          return;
        }
        e !== null || t[s].disabled || (e = t[s]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Bh(t, e, n) {
    if (e != null && (e = "" + Re(e), e !== t.value && (t.value = e), n == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + Re(n) : "";
  }
  function Hh(t, e, n, i) {
    if (e == null) {
      if (i != null) {
        if (n != null) throw Error(o(92));
        if (Et(i)) {
          if (1 < i.length) throw Error(o(93));
          i = i[0];
        }
        n = i;
      }
      n == null && (n = ""), e = n;
    }
    n = Re(e), t.defaultValue = n, i = t.textContent, i === n && i !== "" && i !== null && (t.value = i), Ao(t);
  }
  function ia(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var m1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Lh(t, e, n) {
    var i = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? i ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : i ? t.setProperty(e, n) : typeof n != "number" || n === 0 || m1.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px";
  }
  function Yh(t, e, n) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, n != null) {
      for (var i in n)
        !n.hasOwnProperty(i) || e != null && e.hasOwnProperty(i) || (i.indexOf("--") === 0 ? t.setProperty(i, "") : i === "float" ? t.cssFloat = "" : t[i] = "", bt = !0);
      for (var s in e)
        i = e[s], e.hasOwnProperty(s) && n[s] !== i && (Lh(t, s, i), bt = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && Lh(t, u, e[u]);
  }
  function Do(t) {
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
  var y1 = /* @__PURE__ */ new Map([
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
  ]), p1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ss(t) {
    return p1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function rn() {
  }
  var Co = null;
  function Oo(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var aa = null, la = null;
  function qh(t) {
    var e = $i(t);
    if (e && (t = e.stateNode)) {
      var n = t[be] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (xo(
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
              'input[name="' + Le(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < n.length; e++) {
              var i = n[e];
              if (i !== t && i.form === t.form) {
                var s = i[be] || null;
                if (!s) throw Error(o(90));
                xo(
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
              i = n[e], i.form === t.form && wh(i);
          }
          break t;
        case "textarea":
          Bh(t, n.value, n.defaultValue);
          break t;
        case "select":
          e = n.value, e != null && na(t, !!n.multiple, e, !1);
      }
    }
  }
  var zo = !1;
  function Gh(t, e, n) {
    if (zo) return t(e, n);
    zo = !0;
    try {
      var i = t(e);
      return i;
    } finally {
      if (zo = !1, (aa !== null || la !== null) && (Su(), aa && (e = aa, t = la, la = aa = null, qh(e), t)))
        for (e = 0; e < t.length; e++) qh(t[e]);
    }
  }
  function nl(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var i = n[be] || null;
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
        o(231, e, typeof n)
      );
    return n;
  }
  var Cn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ro = !1;
  if (Cn)
    try {
      var il = {};
      Object.defineProperty(il, "passive", {
        get: function() {
          Ro = !0;
        }
      }), window.addEventListener("test", il, il), window.removeEventListener("test", il, il);
    } catch {
      Ro = !1;
    }
  var Qn = null, No = null, Ts = null;
  function Xh() {
    if (Ts) return Ts;
    var t, e = No, n = e.length, i, s = "value" in Qn ? Qn.value : Qn.textContent, u = s.length;
    for (t = 0; t < n && e[t] === s[t]; t++) ;
    var c = n - t;
    for (i = 1; i <= c && e[n - i] === s[u - i]; i++) ;
    return Ts = s.slice(t, 1 < i ? 1 - i : void 0);
  }
  function bs(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Es() {
    return !0;
  }
  function Qh() {
    return !1;
  }
  function ye(t) {
    function e(n, i, s, u, c) {
      this._reactName = n, this._targetInst = s, this.type = i, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var m in t)
        t.hasOwnProperty(m) && (n = t[m], this[m] = n ? n(u) : u[m]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Es : Qh, this.isPropagationStopped = Qh, this;
    }
    return K(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Es);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Es);
      },
      persist: function() {
      },
      isPersistent: Es
    }), e;
  }
  var Zn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, As = ye(Zn), al = K({}, Zn, { view: 0, detail: 0 }), g1 = ye(al), _o, Vo, ll, xs = K({}, al, {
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
    getModifierState: wo,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== ll && (ll && t.type === "mousemove" ? (_o = t.screenX - ll.screenX, Vo = t.screenY - ll.screenY) : Vo = _o = 0, ll = t), _o);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Vo;
    }
  }), Zh = ye(xs), v1 = K({}, xs, { dataTransfer: 0 }), S1 = ye(v1), T1 = K({}, al, { relatedTarget: 0 }), jo = ye(T1), b1 = K({}, Zn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), E1 = ye(b1), A1 = K({}, Zn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), x1 = ye(A1), M1 = K({}, Zn, { data: 0 }), Kh = ye(M1), D1 = {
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
  }, C1 = {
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
  }, O1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function z1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = O1[t]) ? !!e[t] : !1;
  }
  function wo() {
    return z1;
  }
  var R1 = K({}, al, {
    key: function(t) {
      if (t.key) {
        var e = D1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = bs(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? C1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: wo,
    charCode: function(t) {
      return t.type === "keypress" ? bs(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? bs(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), N1 = ye(R1), _1 = K({}, xs, {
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
  }), Jh = ye(_1), V1 = K({}, Zn, { submitter: 0 }), j1 = ye(V1), w1 = K({}, al, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: wo
  }), U1 = ye(w1), B1 = K({}, Zn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), H1 = ye(B1), L1 = K({}, xs, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Y1 = ye(L1), q1 = K({}, Zn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), G1 = ye(q1), X1 = [9, 13, 27, 32], Uo = Cn && "CompositionEvent" in window, sl = null;
  Cn && "documentMode" in document && (sl = document.documentMode);
  var Q1 = Cn && "TextEvent" in window && !sl, Ph = Cn && (!Uo || sl && 8 < sl && 11 >= sl), Fh = " ", kh = !1;
  function Wh(t, e) {
    switch (t) {
      case "keyup":
        return X1.indexOf(e.keyCode) !== -1;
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
  function Ih(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var sa = !1;
  function Z1(t, e) {
    switch (t) {
      case "compositionend":
        return Ih(e);
      case "keypress":
        return e.which !== 32 ? null : (kh = !0, Fh);
      case "textInput":
        return t = e.data, t === Fh && kh ? null : t;
      default:
        return null;
    }
  }
  function K1(t, e) {
    if (sa)
      return t === "compositionend" || !Uo && Wh(t, e) ? (t = Xh(), Ts = No = Qn = null, sa = !1, t) : null;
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
        return Ph && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var J1 = {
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
  function $h(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!J1[t.type] : e === "textarea";
  }
  function td(t, e, n, i) {
    aa ? la ? la.push(i) : la = [i] : aa = i, e = Mu(e, "onChange"), 0 < e.length && (n = new As(
      "onChange",
      "change",
      null,
      n,
      i
    ), t.push({ event: n, listeners: e }));
  }
  var ul = null, ol = null;
  function P1(t) {
    qy(t, 0);
  }
  function Ms(t) {
    var e = el(t);
    if (wh(e)) return t;
  }
  function ed(t, e) {
    if (t === "change") return e;
  }
  var nd = !1;
  if (Cn) {
    var Bo;
    if (Cn) {
      var Ho = "oninput" in document;
      if (!Ho) {
        var id = document.createElement("div");
        id.setAttribute("oninput", "return;"), Ho = typeof id.oninput == "function";
      }
      Bo = Ho;
    } else Bo = !1;
    nd = Bo && (!document.documentMode || 9 < document.documentMode);
  }
  function ad() {
    ul && (ul.detachEvent("onpropertychange", ld), ol = ul = null);
  }
  function ld(t) {
    if (t.propertyName === "value" && Ms(ol)) {
      var e = [];
      td(
        e,
        ol,
        t,
        Oo(t)
      ), Gh(P1, e);
    }
  }
  function F1(t, e, n) {
    t === "focusin" ? (ad(), ul = e, ol = n, ul.attachEvent("onpropertychange", ld)) : t === "focusout" && ad();
  }
  function k1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Ms(ol);
  }
  function W1(t, e) {
    if (t === "click") return Ms(e);
  }
  function I1(t, e) {
    if (t === "input" || t === "change")
      return Ms(e);
  }
  function $1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ne = typeof Object.is == "function" ? Object.is : $1;
  function rl(t, e) {
    if (Ne(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var n = Object.keys(t), i = Object.keys(e);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var s = n[i];
      if (!go.call(e, s) || !Ne(t[s], e[s]))
        return !1;
    }
    return !0;
  }
  function Lo(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function sd(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function ud(t, e) {
    var n = sd(t);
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
      n = sd(n);
    }
  }
  function od(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? od(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function rd(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Lo(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Lo(t.document);
    }
    return e;
  }
  function Yo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var tS = Cn && "documentMode" in document && 11 >= document.documentMode, ua = null, qo = null, cl = null, Go = !1;
  function cd(t, e, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Go || ua == null || ua !== Lo(i) || (i = ua, "selectionStart" in i && Yo(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), cl && rl(cl, i) || (cl = i, i = Mu(qo, "onSelect"), 0 < i.length && (e = new As(
      "onSelect",
      "select",
      null,
      e,
      n
    ), t.push({ event: e, listeners: i }), e.target = ua)));
  }
  function xi(t, e) {
    var n = {};
    return n[t.toLowerCase()] = e.toLowerCase(), n["Webkit" + t] = "webkit" + e, n["Moz" + t] = "moz" + e, n;
  }
  var oa = {
    animationend: xi("Animation", "AnimationEnd"),
    animationiteration: xi("Animation", "AnimationIteration"),
    animationstart: xi("Animation", "AnimationStart"),
    transitionrun: xi("Transition", "TransitionRun"),
    transitionstart: xi("Transition", "TransitionStart"),
    transitioncancel: xi("Transition", "TransitionCancel"),
    transitionend: xi("Transition", "TransitionEnd")
  }, Xo = {}, fd = {};
  Cn && (fd = document.createElement("div").style, "AnimationEvent" in window || (delete oa.animationend.animation, delete oa.animationiteration.animation, delete oa.animationstart.animation), "TransitionEvent" in window || delete oa.transitionend.transition);
  function Mi(t) {
    if (Xo[t]) return Xo[t];
    if (!oa[t]) return t;
    var e = oa[t], n;
    for (n in e)
      if (e.hasOwnProperty(n) && n in fd)
        return Xo[t] = e[n];
    return t;
  }
  var hd = Mi("animationend"), dd = Mi("animationiteration"), md = Mi("animationstart"), eS = Mi("transitionrun"), nS = Mi("transitionstart"), iS = Mi("transitioncancel"), yd = Mi("transitionend"), pd = /* @__PURE__ */ new Map(), Qo = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Qo.push("scrollEnd");
  function We(t, e) {
    pd.set(t, e), Ai(e, [t]);
  }
  var aS = 0;
  function On(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = en.identifierPrefix;
    var n = aS++;
    return t = "_" + t + "t_" + n.toString(32) + "_", e.autoName = t;
  }
  function gd(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, n = Oa;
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
    return t = gd(t), e = gd(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Ds = typeof reportError == "function" ? reportError : function(t) {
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
  }, Ye = [], ra = 0, Zo = 0;
  function Cs() {
    for (var t = ra, e = Zo = ra = 0; e < t; ) {
      var n = Ye[e];
      Ye[e++] = null;
      var i = Ye[e];
      Ye[e++] = null;
      var s = Ye[e];
      Ye[e++] = null;
      var u = Ye[e];
      if (Ye[e++] = null, i !== null && s !== null) {
        var c = i.pending;
        c === null ? s.next = s : (s.next = c.next, c.next = s), i.pending = s;
      }
      u !== 0 && vd(n, s, u);
    }
  }
  function Os(t, e, n, i) {
    Ye[ra++] = t, Ye[ra++] = e, Ye[ra++] = n, Ye[ra++] = i, Zo |= i, t.lanes |= i, t = t.alternate, t !== null && (t.lanes |= i);
  }
  function Ko(t, e, n, i) {
    return Os(t, e, n, i), zs(t);
  }
  function Di(t, e) {
    return Os(t, null, null, e), zs(t);
  }
  function vd(t, e, n) {
    t.lanes |= n;
    var i = t.alternate;
    i !== null && (i.lanes |= n);
    for (var s = !1, u = t.return; u !== null; )
      u.childLanes |= n, i = u.alternate, i !== null && (i.childLanes |= n), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (s = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, s && e !== null && (s = 31 - ze(n), t = u.hiddenUpdates, i = t[s], i === null ? t[s] = [e] : i.push(e), e.lane = n | 536870912), u) : null;
  }
  function zs(t) {
    if (50 < _l)
      throw _l = 0, vu = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ca = {};
  function lS(t, e, n, i) {
    this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ee(t, e, n, i) {
    return new lS(t, e, n, i);
  }
  function Jo(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Rn(t, e) {
    var n = t.alternate;
    return n === null ? (n = Ee(
      t.tag,
      e,
      t.key,
      t.mode
    ), n.elementType = t.elementType, n.type = t.type, n.stateNode = t.stateNode, n.alternate = t, t.alternate = n) : (n.pendingProps = e, n.type = t.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = t.flags & 1206910976, n.childLanes = t.childLanes, n.lanes = t.lanes, n.child = t.child, n.memoizedProps = t.memoizedProps, n.memoizedState = t.memoizedState, n.updateQueue = t.updateQueue, e = t.dependencies, n.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, n.sibling = t.sibling, n.index = t.index, n.ref = t.ref, n.refCleanup = t.refCleanup, n;
  }
  function Sd(t, e) {
    t.flags &= 1206910978;
    var n = t.alternate;
    return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Rs(t, e, n, i, s, u) {
    var c = 0;
    if (i = t, typeof i == "function") Jo(i) && (c = 1);
    else if (typeof i == "string")
      c = VT(
        t,
        n,
        on.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (i) {
        case It:
          return t = Ee(31, n, e, s), t.elementType = It, t.lanes = u, t;
        case vt:
          return Ci(n.children, s, u, e);
        case zt:
          c = 8, s |= 24;
          break;
        case de:
          return t = Ee(12, n, e, s | 2), t.elementType = de, t.lanes = u, t;
        case it:
          return t = Ee(13, n, e, s), t.elementType = it, t.lanes = u, t;
        case J:
          return t = Ee(19, n, e, s), t.elementType = J, t.lanes = u, t;
        case ke:
        case A:
          return t = s | 32, t = Ee(30, n, e, t), t.elementType = A, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case Rt:
                c = 10;
                break t;
              case Wt:
                c = 9;
                break t;
              case L:
                c = 11;
                break t;
              case rt:
                c = 14;
                break t;
              case ht:
                c = 16, i = null;
                break t;
            }
          c = 29, n = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), i = null;
      }
    return e = Ee(c, n, e, s), e.elementType = t, e.type = i, e.lanes = u, e;
  }
  function Ci(t, e, n, i) {
    return t = Ee(7, t, i, e), t.lanes = n, t;
  }
  function Po(t, e, n) {
    return t = Ee(6, t, null, e), t.lanes = n, t;
  }
  function Td(t) {
    var e = Ee(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Fo(t, e, n) {
    return e = Ee(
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
  var bd = /* @__PURE__ */ new WeakMap();
  function qe(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = bd.get(t);
      return n !== void 0 ? n : (e = {
        value: t,
        source: e,
        stack: yh(e)
      }, bd.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: yh(e)
    };
  }
  var fa = [], ha = 0, Ns = null, fl = 0, Ge = [], Xe = 0, Kn = null, cn = 1, fn = "";
  function Nn(t, e) {
    fa[ha++] = fl, fa[ha++] = Ns, Ns = t, fl = e;
  }
  function Ed(t, e, n) {
    Ge[Xe++] = cn, Ge[Xe++] = fn, Ge[Xe++] = Kn, Kn = t;
    var i = cn;
    t = fn;
    var s = 32 - ze(i) - 1;
    i &= ~(1 << s), n += 1;
    var u = 32 - ze(e) + s;
    if (30 < u) {
      var c = s - s % 5;
      u = (i & (1 << c) - 1).toString(32), i >>= c, s -= c, cn = 1 << 32 - ze(e) + s | n << s | i, fn = u + t;
    } else
      cn = 1 << u | n << s | i, fn = t;
  }
  function _s(t) {
    t.return !== null && (Nn(t, 1), Ed(t, 1, 0));
  }
  function ko(t) {
    for (; t === Ns; )
      Ns = fa[--ha], fa[ha] = null, fl = fa[--ha], fa[ha] = null;
    for (; t === Kn; )
      Kn = Ge[--Xe], Ge[Xe] = null, fn = Ge[--Xe], Ge[Xe] = null, cn = Ge[--Xe], Ge[Xe] = null;
  }
  function Ad(t, e) {
    Ge[Xe++] = cn, Ge[Xe++] = fn, Ge[Xe++] = Kn, cn = e.id, fn = e.overflow, Kn = t;
  }
  var te = null, Ut = null, ct = !1, Jn = null, Qe = !1, Wo = Error(o(519));
  function Pn(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw hl(qe(e, t)), Wo;
  }
  function xd(t) {
    var e = t.stateNode, n = t.type, i = t.memoizedProps;
    switch (e[ae] = t, e[be] = i, n) {
      case "dialog":
        mt("cancel", e), mt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        mt("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < jl.length; n++)
          mt(jl[n], e);
        break;
      case "source":
        mt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        mt("error", e), mt("load", e);
        break;
      case "details":
        mt("toggle", e);
        break;
      case "input":
        mt("invalid", e), Uh(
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
        mt("invalid", e);
        break;
      case "textarea":
        mt("invalid", e), Hh(e, i.value, i.defaultValue, i.children);
    }
    n = i.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || i.suppressHydrationWarning === !0 || Zy(e.textContent, n) ? (i.popover != null && (mt("beforetoggle", e), mt("toggle", e)), i.onScroll != null && mt("scroll", e), i.onScrollEnd != null && mt("scrollend", e), i.onClick != null && (e.onclick = rn), e = !0) : e = !1, e || Pn(t, !0);
  }
  function Vs(t) {
    for (te = t.return; te; )
      switch (te.tag) {
        case 5:
        case 31:
        case 13:
          Qe = !1;
          return;
        case 27:
        case 3:
          Qe = !0;
          return;
        default:
          te = te.return;
      }
  }
  function da(t) {
    if (t !== te) return !1;
    if (!ct) return Vs(t), ct = !0, !1;
    var e = t.tag, n;
    if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || Cc(t.type, t.memoizedProps)), n = !n), n && Ut && Pn(t), Vs(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ut = cp(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ut = cp(t);
    } else
      e === 27 ? (e = Ut, ci(t.type) ? (t = Uc, Uc = null, Ut = t) : Ut = e) : Ut = te ? Ke(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Oi() {
    Ut = te = null, ct = !1;
  }
  function Io() {
    var t = Jn;
    return t !== null && (Me === null ? Me = t : Me.push.apply(
      Me,
      t
    ), Jn = null), t;
  }
  function hl(t) {
    Jn === null ? Jn = [t] : Jn.push(t);
  }
  var $o = un(null), zi = null, _n = null;
  function Fn(t, e, n) {
    wt($o, e._currentValue), e._currentValue = n;
  }
  function Vn(t) {
    t._currentValue = $o.current, ie($o);
  }
  function js(t, e, n) {
    for (; t !== null; ) {
      var i = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, i !== null && (i.childLanes |= e)) : i !== null && (i.childLanes & e) !== e && (i.childLanes |= e), t === n) break;
      t = t.return;
    }
  }
  function tr(t, e, n, i) {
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
        if (c = s.return, c === null) throw Error(o(341));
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
  function Ri(t, e, n, i) {
    t = null;
    for (var s = e, u = !1; s !== null; ) {
      if (!u) {
        if ((s.flags & 524288) !== 0) u = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var c = s.alternate;
        if (c === null) throw Error(o(387));
        if (c = c.memoizedProps, c !== null) {
          var m = s.type;
          Ne(s.pendingProps.value, c.value) || (t !== null ? t.push(m) : t = [m]);
        }
      } else if (s === us.current) {
        if (c = s.alternate, c === null) throw Error(o(387));
        c.memoizedState.memoizedState !== s.memoizedState.memoizedState && (t !== null ? t.push(Ha) : t = [Ha]);
      }
      s = s.return;
    }
    return t !== null && tr(
      e,
      t,
      n,
      i
    ), e.flags |= 262144, t !== null;
  }
  function ws(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ne(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Ni(t) {
    zi = t, _n = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function le(t) {
    return Md(zi, t);
  }
  function Us(t, e) {
    return zi === null && Ni(t), Md(t, e);
  }
  function Md(t, e) {
    var n = e._currentValue;
    if (e = { context: e, memoizedValue: n, next: null }, _n === null) {
      if (t === null) throw Error(o(308));
      _n = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else _n = _n.next = e;
    return n;
  }
  var sS = typeof AbortController < "u" ? AbortController : function() {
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
  }, uS = a.unstable_scheduleCallback, oS = a.unstable_NormalPriority, Qt = {
    $$typeof: Rt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function er() {
    return {
      controller: new sS(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function dl(t) {
    t.refCount--, t.refCount === 0 && uS(oS, function() {
      t.controller.abort();
    });
  }
  function Dd(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var n = t.transitionTypes;
      for (n === null && (n = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var i = e[t];
        n.indexOf(i) === -1 && n.push(i);
      }
    }
  }
  var ml = null;
  function rS(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var yl = null, nr = 0, _i = 0, ma = null;
  function cS(t, e) {
    if (yl === null) {
      var n = yl = [];
      nr = 0, _i = vc(), ma = {
        status: "pending",
        value: void 0,
        then: function(i) {
          n.push(i);
        }
      };
    }
    return nr++, e.then(Cd, Cd), e;
  }
  function Cd() {
    if (--nr === 0 && (ml = null, yl !== null)) {
      ma !== null && (ma.status = "fulfilled");
      var t = yl;
      yl = null, _i = 0, ma = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function fS(t, e) {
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
  var Od = W.S;
  W.S = function(t, e) {
    if (Ty = Ce(), typeof e == "object" && e !== null && typeof e.then == "function" && cS(t, e), ml !== null)
      for (var n = _a; n !== null; )
        Dd(n, ml), n = n.next;
    if (n = t.types, n !== null) {
      for (var i = _a; i !== null; )
        Dd(i, n), i = i.next;
      if (_i !== 0) {
        i = ml, i === null && (i = ml = []);
        for (var s = 0; s < n.length; s++) {
          var u = n[s];
          i.indexOf(u) === -1 && i.push(u);
        }
      }
    }
    Od !== null && Od(t, e);
  };
  var Vi = un(null);
  function ir() {
    var t = Vi.current;
    return t !== null ? t : _t.pooledCache;
  }
  function Bs(t, e) {
    e === null ? wt(Vi, Vi.current) : wt(Vi, e.pool);
  }
  function zd() {
    var t = ir();
    return t === null ? null : { parent: Qt._currentValue, pool: t };
  }
  var ya = Error(o(460)), ar = Error(o(474)), Hs = Error(o(542)), Ls = { then: function() {
  } };
  function Rd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Nd(t, e, n) {
    switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(rn, rn), e = n), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Vd(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(rn, rn);
        else {
          if (t = _t, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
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
            throw t = e.reason, Vd(t), t;
        }
        throw wi = e, ya;
    }
  }
  function ji(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (wi = n, ya) : n;
    }
  }
  var wi = null;
  function _d() {
    if (wi === null) throw Error(o(459));
    var t = wi;
    return wi = null, t;
  }
  function Vd(t) {
    if (t === ya || t === Hs)
      throw Error(o(483));
  }
  var pa = null, pl = 0;
  function Ys(t) {
    var e = pl;
    return pl += 1, pa === null && (pa = []), Nd(pa, t, e);
  }
  function kn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function qs(t, e) {
    throw e.$$typeof === X ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function jd(t) {
    function e(M, E) {
      if (t) {
        var C = M.deletions;
        C === null ? (M.deletions = [E], M.flags |= 16) : C.push(E);
      }
    }
    function n(M, E) {
      if (!t) return null;
      for (; E !== null; )
        e(M, E), E = E.sibling;
      return null;
    }
    function i(M) {
      for (var E = /* @__PURE__ */ new Map(); M !== null; )
        M.key === null ? E.set(M.index, M) : E.set(M.key, M), M = M.sibling;
      return E;
    }
    function s(M, E) {
      return M = Rn(M, E), M.index = 0, M.sibling = null, M;
    }
    function u(M, E, C) {
      return M.index = C, t ? (C = M.alternate, C !== null ? (C = C.index, C < E ? (M.flags |= 2, E) : C) : (M.flags |= 134217730, E)) : (M.flags |= 1048576, E);
    }
    function c(M) {
      return t && M.alternate === null && (M.flags |= 134217730), M;
    }
    function m(M, E, C, _) {
      return E === null || E.tag !== 6 ? (E = Po(C, M.mode, _), E.return = M, E) : (E = s(E, C), E.return = M, E);
    }
    function T(M, E, C, _) {
      var Z = C.type;
      return Z === vt ? (M = R(
        M,
        E,
        C.props.children,
        _,
        C.key
      ), kn(M, C), M) : E !== null && (E.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === ht && ji(Z) === E.type) ? (E = s(E, C.props), kn(E, C), E.return = M, E) : (E = Rs(
        C.type,
        C.key,
        C.props,
        null,
        M.mode,
        _
      ), kn(E, C), E.return = M, E);
    }
    function D(M, E, C, _) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== C.containerInfo || E.stateNode.implementation !== C.implementation ? (E = Fo(C, M.mode, _), E.return = M, E) : (E = s(E, C.children || []), E.return = M, E);
    }
    function R(M, E, C, _, Z) {
      return E === null || E.tag !== 7 ? (E = Ci(
        C,
        M.mode,
        _,
        Z
      ), E.return = M, E) : (E = s(E, C), E.return = M, E);
    }
    function V(M, E, C) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = Po(
          "" + E,
          M.mode,
          C
        ), E.return = M, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Ot:
            return C = Rs(
              E.type,
              E.key,
              E.props,
              null,
              M.mode,
              C
            ), kn(C, E), C.return = M, C;
          case $:
            return E = Fo(
              E,
              M.mode,
              C
            ), E.return = M, E;
          case ht:
            return E = ji(E), V(M, E, C);
        }
        if (Et(E) || et(E))
          return E = Ci(
            E,
            M.mode,
            C,
            null
          ), E.return = M, E;
        if (typeof E.then == "function")
          return V(M, Ys(E), C);
        if (E.$$typeof === Rt)
          return V(
            M,
            Us(M, E),
            C
          );
        qs(M, E);
      }
      return null;
    }
    function x(M, E, C, _) {
      var Z = E !== null ? E.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return Z !== null ? null : m(M, E, "" + C, _);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Ot:
            return C.key === Z ? T(M, E, C, _) : null;
          case $:
            return C.key === Z ? D(M, E, C, _) : null;
          case ht:
            return C = ji(C), x(M, E, C, _);
        }
        if (Et(C) || et(C))
          return Z !== null ? null : R(M, E, C, _, null);
        if (typeof C.then == "function")
          return x(
            M,
            E,
            Ys(C),
            _
          );
        if (C.$$typeof === Rt)
          return x(
            M,
            E,
            Us(M, C),
            _
          );
        qs(M, C);
      }
      return null;
    }
    function O(M, E, C, _, Z) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return M = M.get(C) || null, m(E, M, "" + _, Z);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case Ot:
            return M = M.get(
              _.key === null ? C : _.key
            ) || null, T(E, M, _, Z);
          case $:
            return M = M.get(
              _.key === null ? C : _.key
            ) || null, D(E, M, _, Z);
          case ht:
            return _ = ji(_), O(
              M,
              E,
              C,
              _,
              Z
            );
        }
        if (Et(_) || et(_))
          return M = M.get(C) || null, R(E, M, _, Z, null);
        if (typeof _.then == "function")
          return O(
            M,
            E,
            C,
            Ys(_),
            Z
          );
        if (_.$$typeof === Rt)
          return O(
            M,
            E,
            C,
            Us(E, _),
            Z
          );
        qs(E, _);
      }
      return null;
    }
    function Y(M, E, C, _) {
      for (var Z = null, pt = null, I = E, nt = E = 0, Jt = null; I !== null && nt < C.length; nt++) {
        I.index > nt ? (Jt = I, I = null) : Jt = I.sibling;
        var gt = x(
          M,
          I,
          C[nt],
          _
        );
        if (gt === null) {
          I === null && (I = Jt);
          break;
        }
        t && I && gt.alternate === null && e(M, I), E = u(gt, E, nt), pt === null ? Z = gt : pt.sibling = gt, pt = gt, I = Jt;
      }
      if (nt === C.length)
        return n(M, I), ct && Nn(M, nt), Z;
      if (I === null) {
        for (; nt < C.length; nt++)
          I = V(M, C[nt], _), I !== null && (E = u(
            I,
            E,
            nt
          ), pt === null ? Z = I : pt.sibling = I, pt = I);
        return ct && Nn(M, nt), Z;
      }
      for (I = i(I); nt < C.length; nt++)
        Jt = O(
          I,
          M,
          nt,
          C[nt],
          _
        ), Jt !== null && (t && (gt = Jt.alternate, gt !== null && I.delete(gt.key === null ? nt : gt.key)), E = u(
          Jt,
          E,
          nt
        ), pt === null ? Z = Jt : pt.sibling = Jt, pt = Jt);
      return t && I.forEach(function(yi) {
        return e(M, yi);
      }), ct && Nn(M, nt), Z;
    }
    function P(M, E, C, _) {
      if (C == null) throw Error(o(151));
      for (var Z = null, pt = null, I = E, nt = E = 0, Jt = null, gt = C.next(); I !== null && !gt.done; nt++, gt = C.next()) {
        I.index > nt ? (Jt = I, I = null) : Jt = I.sibling;
        var yi = x(M, I, gt.value, _);
        if (yi === null) {
          I === null && (I = Jt);
          break;
        }
        t && I && yi.alternate === null && e(M, I), E = u(yi, E, nt), pt === null ? Z = yi : pt.sibling = yi, pt = yi, I = Jt;
      }
      if (gt.done)
        return n(M, I), ct && Nn(M, nt), Z;
      if (I === null) {
        for (; !gt.done; nt++, gt = C.next())
          gt = V(M, gt.value, _), gt !== null && (E = u(gt, E, nt), pt === null ? Z = gt : pt.sibling = gt, pt = gt);
        return ct && Nn(M, nt), Z;
      }
      for (I = i(I); !gt.done; nt++, gt = C.next())
        gt = O(I, M, nt, gt.value, _), gt !== null && (t && (Jt = gt.alternate, Jt !== null && I.delete(
          Jt.key === null ? nt : Jt.key
        )), E = u(gt, E, nt), pt === null ? Z = gt : pt.sibling = gt, pt = gt);
      return t && I.forEach(function(ZT) {
        return e(M, ZT);
      }), ct && Nn(M, nt), Z;
    }
    function ot(M, E, C, _) {
      if (typeof C == "object" && C !== null && C.type === vt && C.key === null && C.props.ref === void 0 && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Ot:
            t: {
              for (var Z = C.key; E !== null; ) {
                if (E.key === Z) {
                  if (Z = C.type, Z === vt) {
                    if (E.tag === 7) {
                      n(
                        M,
                        E.sibling
                      ), _ = s(
                        E,
                        C.props.children
                      ), kn(_, C), _.return = M, M = _;
                      break t;
                    }
                  } else if (E.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === ht && ji(Z) === E.type) {
                    n(
                      M,
                      E.sibling
                    ), _ = s(E, C.props), kn(_, C), _.return = M, M = _;
                    break t;
                  }
                  n(M, E);
                  break;
                } else e(M, E);
                E = E.sibling;
              }
              C.type === vt ? (_ = Ci(
                C.props.children,
                M.mode,
                _,
                C.key
              ), kn(_, C), _.return = M, M = _) : (_ = Rs(
                C.type,
                C.key,
                C.props,
                null,
                M.mode,
                _
              ), kn(_, C), _.return = M, M = _);
            }
            return c(M);
          case $:
            t: {
              for (Z = C.key; E !== null; ) {
                if (E.key === Z)
                  if (E.tag === 4 && E.stateNode.containerInfo === C.containerInfo && E.stateNode.implementation === C.implementation) {
                    n(
                      M,
                      E.sibling
                    ), _ = s(E, C.children || []), _.return = M, M = _;
                    break t;
                  } else {
                    n(M, E);
                    break;
                  }
                else e(M, E);
                E = E.sibling;
              }
              _ = Fo(C, M.mode, _), _.return = M, M = _;
            }
            return c(M);
          case ht:
            return C = ji(C), ot(
              M,
              E,
              C,
              _
            );
        }
        if (Et(C))
          return Y(
            M,
            E,
            C,
            _
          );
        if (et(C)) {
          if (Z = et(C), typeof Z != "function") throw Error(o(150));
          return C = Z.call(C), P(
            M,
            E,
            C,
            _
          );
        }
        if (typeof C.then == "function")
          return ot(
            M,
            E,
            Ys(C),
            _
          );
        if (C.$$typeof === Rt)
          return ot(
            M,
            E,
            Us(M, C),
            _
          );
        qs(M, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, E !== null && E.tag === 6 ? (n(M, E.sibling), _ = s(E, C), _.return = M, M = _) : (n(M, E), _ = Po(C, M.mode, _), _.return = M, M = _), c(M)) : n(M, E);
    }
    return function(M, E, C, _) {
      try {
        pl = 0;
        var Z = ot(
          M,
          E,
          C,
          _
        );
        return pa = null, Z;
      } catch (I) {
        if (I === ya || I === Hs) throw I;
        var pt = Ee(29, I, null, M.mode);
        return pt.lanes = _, pt.return = M, pt;
      }
    };
  }
  var Ui = jd(!0), wd = jd(!1), Wn = !1;
  function lr(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function sr(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function In(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function $n(t, e, n) {
    var i = t.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (At & 2) !== 0) {
      var s = i.pending;
      return s === null ? e.next = e : (e.next = s.next, s.next = e), i.pending = e, e = zs(t), vd(t, null, n), e;
    }
    return Os(t, i, e, n), zs(t);
  }
  function gl(t, e, n) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
      var i = e.lanes;
      i &= t.pendingLanes, n |= i, e.lanes = n, Eh(t, n);
    }
  }
  function ur(t, e) {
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
  var or = !1;
  function vl() {
    if (or) {
      var t = ma;
      if (t !== null) throw t;
    }
  }
  function Sl(t, e, n, i) {
    or = !1;
    var s = t.updateQueue;
    Wn = !1;
    var u = s.firstBaseUpdate, c = s.lastBaseUpdate, m = s.shared.pending;
    if (m !== null) {
      s.shared.pending = null;
      var T = m, D = T.next;
      T.next = null, c === null ? u = D : c.next = D, c = T;
      var R = t.alternate;
      R !== null && (R = R.updateQueue, m = R.lastBaseUpdate, m !== c && (m === null ? R.firstBaseUpdate = D : m.next = D, R.lastBaseUpdate = T));
    }
    if (u !== null) {
      var V = s.baseState;
      c = 0, R = D = T = null, m = u;
      do {
        var x = m.lane & -536870913, O = x !== m.lane;
        if (O ? (yt & x) === x : (i & x) === x) {
          x !== 0 && x === _i && (or = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          t: {
            var Y = t, P = m;
            x = e;
            var ot = n;
            switch (P.tag) {
              case 1:
                if (Y = P.payload, typeof Y == "function") {
                  V = Y.call(ot, V, x);
                  break t;
                }
                V = Y;
                break t;
              case 3:
                Y.flags = Y.flags & -65537 | 128;
              case 0:
                if (Y = P.payload, x = typeof Y == "function" ? Y.call(ot, V, x) : Y, x == null) break t;
                V = K({}, V, x);
                break t;
              case 2:
                Wn = !0;
            }
          }
          x = m.callback, x !== null && (t.flags |= 64, O && (t.flags |= 8192), O = s.callbacks, O === null ? s.callbacks = [x] : O.push(x));
        } else
          O = {
            lane: x,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, R === null ? (D = R = O, T = V) : R = R.next = O, c |= x;
        if (m = m.next, m === null) {
          if (m = s.shared.pending, m === null)
            break;
          O = m, m = O.next, O.next = null, s.lastBaseUpdate = O, s.shared.pending = null;
        }
      } while (!0);
      R === null && (T = V), s.baseState = T, s.firstBaseUpdate = D, s.lastBaseUpdate = R, u === null && (s.shared.lanes = 0), si |= c, t.lanes = c, t.memoizedState = V;
    }
  }
  function Ud(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function Bd(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++)
        Ud(n[t], e);
  }
  var ti = un(null), Gs = un(0);
  function Hd(t, e) {
    t = Hn, wt(Gs, t), wt(ti, e), Hn = t | e.baseLanes;
  }
  function rr() {
    wt(Gs, Hn), wt(ti, ti.current);
  }
  function cr() {
    Hn = Gs.current, ie(ti), ie(Gs);
  }
  var se = un(null), me = null;
  function ei(t) {
    var e = t.alternate;
    wt(ue, ue.current & 1), wt(se, t), me === null && (e === null || ti.current !== null || e.memoizedState !== null) && (me = t);
  }
  function fr(t) {
    wt(ue, ue.current), wt(se, t), me === null && (me = t);
  }
  function Ld(t) {
    t.tag === 22 ? (wt(ue, ue.current), wt(se, t), me === null && (me = t)) : ni();
  }
  function ni() {
    wt(ue, ue.current), wt(se, se.current);
  }
  function _e(t) {
    ie(se), me === t && (me = null), ie(ue);
  }
  var ue = un(0);
  function Tl(t, e) {
    wt(se, se.current), wt(ue, e);
  }
  function hr(t) {
    ie(ue), ie(se), me === t && (me = null);
  }
  function Xs(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || jc(n) || wc(n)))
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
  var jn = 0, ut = null, Nt = null, Zt = null, Qs = !1, ga = !1, Bi = !1, Zs = 0, bl = 0, va = null, hS = 0;
  function Yt() {
    throw Error(o(321));
  }
  function dr(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!Ne(t[n], e[n])) return !1;
    return !0;
  }
  function mr(t, e, n, i, s, u) {
    return jn = u, ut = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, W.H = t === null || t.memoizedState === null ? Em : Am, Bi = !1, u = n(i, s), Bi = !1, ga && (u = qd(
      e,
      n,
      i,
      s
    )), Yd(t), u;
  }
  function Yd(t) {
    W.H = Is;
    var e = Nt !== null && Nt.next !== null;
    if (jn = 0, Zt = Nt = ut = null, Qs = !1, bl = 0, va = null, e) throw Error(o(300));
    t === null || Kt || (t = t.dependencies, t !== null && ws(t) && (Kt = !0));
  }
  function qd(t, e, n, i) {
    ut = t;
    var s = 0;
    do {
      if (ga && (va = null), bl = 0, ga = !1, 25 <= s) throw Error(o(301));
      if (s += 1, Zt = Nt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      W.H = TS, u = e(n, i);
    } while (ga);
    return u;
  }
  function dS() {
    var t = W.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? El(e) : e, t = t.useState()[0], (Nt !== null ? Nt.memoizedState : null) !== t && (ut.flags |= 1024), e;
  }
  function yr() {
    var t = Zs !== 0;
    return Zs = 0, t;
  }
  function pr(t, e, n) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n;
  }
  function gr(t) {
    if (Qs) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Qs = !1;
    }
    jn = 0, Zt = Nt = ut = null, ga = !1, bl = Zs = 0, va = null;
  }
  function pe() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Zt === null ? ut.memoizedState = Zt = t : Zt = Zt.next = t, Zt;
  }
  function Xt() {
    if (Nt === null) {
      var t = ut.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Nt.next;
    var e = Zt === null ? ut.memoizedState : Zt.next;
    if (e !== null)
      Zt = e, Nt = t;
    else {
      if (t === null)
        throw ut.alternate === null ? Error(o(467)) : Error(o(310));
      Nt = t, t = {
        memoizedState: Nt.memoizedState,
        baseState: Nt.baseState,
        baseQueue: Nt.baseQueue,
        queue: Nt.queue,
        next: null
      }, Zt === null ? ut.memoizedState = Zt = t : Zt = Zt.next = t;
    }
    return Zt;
  }
  function Ks() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function El(t) {
    var e = bl;
    return bl += 1, va === null && (va = []), t = Nd(va, t, e), e = ut, (Zt === null ? e.memoizedState : Zt.next) === null && (e = e.alternate, W.H = e === null || e.memoizedState === null ? Em : Am), t;
  }
  function Js(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return El(t);
      if (t.$$typeof === B) return;
      if (t.$$typeof === Rt) return le(t);
    }
    throw Error(o(438, String(t)));
  }
  function vr(t) {
    var e = null, n = ut.updateQueue;
    if (n !== null && (e = n.memoCache), e == null) {
      var i = ut.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (e = {
        data: i.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), n === null && (n = Ks(), ut.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
      for (n = e.data[e.index] = Array(t), i = 0; i < t; i++)
        n[i] = Ti;
    return e.index++, n;
  }
  function wn(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Ps(t) {
    var e = Xt();
    return Sr(e, Nt, t);
  }
  function Sr(t, e, n) {
    var i = t.queue;
    if (i === null) throw Error(o(311));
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
      var m = c = null, T = null, D = e, R = !1;
      do {
        var V = D.lane & -536870913;
        if (V !== D.lane ? (yt & V) === V : (jn & V) === V) {
          var x = D.revertLane;
          if (x === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }), V === _i && (R = !0);
          else if ((jn & x) === x) {
            D = D.next, x === _i && (R = !0);
            continue;
          } else
            V = {
              lane: 0,
              revertLane: D.revertLane,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }, T === null ? (m = T = V, c = u) : T = T.next = V, ut.lanes |= x, si |= x;
          V = D.action, Bi && n(u, V), u = D.hasEagerState ? D.eagerState : n(u, V);
        } else
          x = {
            lane: V,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, T === null ? (m = T = x, c = u) : T = T.next = x, ut.lanes |= V, si |= V;
        D = D.next;
      } while (D !== null && D !== e);
      if (T === null ? c = u : T.next = m, !Ne(u, t.memoizedState) && (Kt = !0, R && (n = ma, n !== null)))
        throw n;
      t.memoizedState = u, t.baseState = c, t.baseQueue = T, i.lastRenderedState = u;
    }
    return s === null && (i.lanes = 0), [t.memoizedState, i.dispatch];
  }
  function Tr(t) {
    var e = Xt(), n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = t;
    var i = n.dispatch, s = n.pending, u = e.memoizedState;
    if (s !== null) {
      n.pending = null;
      var c = s = s.next;
      do
        u = t(u, c.action), c = c.next;
      while (c !== s);
      Ne(u, e.memoizedState) || (Kt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), n.lastRenderedState = u;
    }
    return [u, i];
  }
  function Gd(t, e, n) {
    var i = ut, s = Xt(), u = ct;
    if (u) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = e();
    var c = !Ne(
      (Nt || s).memoizedState,
      n
    );
    if (c && (s.memoizedState = n, Kt = !0), s = s.queue, Ar(Zd.bind(null, i, s, t), [
      t
    ]), t = s.getSnapshot !== e || c || Zt !== null && (Zt.memoizedState.tag & 1) !== 0, Sa(
      t ? 9 : 8,
      { destroy: void 0 },
      Qd.bind(null, i, s, n, e),
      null
    ), t) {
      if (i.flags |= 2048, _t === null) throw Error(o(349));
      u || (jn & 127) !== 0 || Xd(i, e, n);
    }
    return n;
  }
  function Xd(t, e, n) {
    t.flags |= 16384, t = { getSnapshot: e, value: n }, e = ut.updateQueue, e === null ? (e = Ks(), ut.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t));
  }
  function Qd(t, e, n, i) {
    e.value = n, e.getSnapshot = i, Kd(e) && Jd(t);
  }
  function Zd(t, e, n) {
    return n(function() {
      Kd(e) && Jd(t);
    });
  }
  function Kd(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !Ne(t, n);
    } catch {
      return !0;
    }
  }
  function Jd(t) {
    var e = Di(t, 2);
    e !== null && De(e, t, 2);
  }
  function br(t) {
    var e = pe();
    if (typeof t == "function") {
      var n = t;
      if (t = n(), Bi) {
        Xn(!0);
        try {
          n();
        } finally {
          Xn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: wn,
      lastRenderedState: t
    }, e;
  }
  function Pd(t, e, n, i) {
    return t.baseState = n, Sr(
      t,
      Nt,
      typeof i == "function" ? i : wn
    );
  }
  function mS(t, e, n, i, s) {
    if (Ws(t)) throw Error(o(485));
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
      W.T !== null ? n(!0) : u.isTransition = !1, i(u), n = e.pending, n === null ? (u.next = e.pending = u, Fd(e, u)) : (u.next = n.next, e.pending = n.next = u);
    }
  }
  function Fd(t, e) {
    var n = e.action, i = e.payload, s = t.state;
    if (e.isTransition) {
      var u = W.T, c = {};
      c.types = u !== null ? u.types : null, W.T = c;
      try {
        var m = n(s, i), T = W.S;
        T !== null && T(c, m), kd(t, e, m);
      } catch (D) {
        Er(t, e, D);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), W.T = u;
      }
    } else
      try {
        u = n(s, i), kd(t, e, u);
      } catch (D) {
        Er(t, e, D);
      }
  }
  function kd(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(i) {
        Wd(t, e, i);
      },
      function(i) {
        return Er(t, e, i);
      }
    ) : Wd(t, e, n);
  }
  function Wd(t, e, n) {
    e.status = "fulfilled", e.value = n, Id(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, Fd(t, n)));
  }
  function Er(t, e, n) {
    var i = t.pending;
    if (t.pending = null, i !== null) {
      i = i.next;
      do
        e.status = "rejected", e.reason = n, Id(e), e = e.next;
      while (e !== i);
    }
    t.action = null;
  }
  function Id(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function $d(t, e) {
    return e;
  }
  function tm(t, e) {
    if (ct) {
      var n = _t.formState;
      if (n !== null) {
        t: {
          var i = ut;
          if (ct) {
            if (Ut) {
              e: {
                for (var s = Ut, u = Qe; s.nodeType !== 8; ) {
                  if (!u) {
                    s = null;
                    break e;
                  }
                  if (s = Ke(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break e;
                  }
                }
                u = s.data, s = u === "F!" || u === "F" ? s : null;
              }
              if (s) {
                Ut = Ke(
                  s.nextSibling
                ), i = s.data === "F!";
                break t;
              }
            }
            Pn(i);
          }
          i = !1;
        }
        i && (e = n[0]);
      }
    }
    return n = pe(), n.memoizedState = n.baseState = e, i = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: $d,
      lastRenderedState: e
    }, n.queue = i, n = Sm.bind(
      null,
      ut,
      i
    ), i.dispatch = n, i = br(!1), u = Or.bind(
      null,
      ut,
      !1,
      i.queue
    ), i = pe(), s = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, i.queue = s, n = mS.bind(
      null,
      ut,
      s,
      u,
      n
    ), s.dispatch = n, i.memoizedState = t, [e, n, !1];
  }
  function em(t) {
    var e = Xt();
    return nm(e, Nt, t);
  }
  function nm(t, e, n) {
    if (e = Sr(
      t,
      e,
      $d
    )[0], t = Ps(wn)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var i = El(e);
      } catch (c) {
        throw c === ya ? Hs : c;
      }
    else i = e;
    e = Xt();
    var s = e.queue, u = s.dispatch;
    return n !== e.memoizedState && (ut.flags |= 2048, Sa(
      9,
      { destroy: void 0 },
      yS.bind(null, s, n),
      null
    )), [i, u, t];
  }
  function yS(t, e) {
    t.action = e;
  }
  function im(t) {
    var e = Xt(), n = Nt;
    if (n !== null)
      return nm(e, n, t);
    Xt(), e = e.memoizedState, n = Xt();
    var i = n.queue.dispatch;
    return n.memoizedState = t, [e, i, !1];
  }
  function Sa(t, e, n, i) {
    return t = { tag: t, create: n, deps: i, inst: e, next: null }, e = ut.updateQueue, e === null && (e = Ks(), ut.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (i = n.next, n.next = t, t.next = i, e.lastEffect = t), t;
  }
  function am() {
    return Xt().memoizedState;
  }
  function Fs(t, e, n, i) {
    var s = pe();
    ut.flags |= t, s.memoizedState = Sa(
      1 | e,
      { destroy: void 0 },
      n,
      i === void 0 ? null : i
    );
  }
  function ks(t, e, n, i) {
    var s = Xt();
    i = i === void 0 ? null : i;
    var u = s.memoizedState.inst;
    Nt !== null && i !== null && dr(i, Nt.memoizedState.deps) ? s.memoizedState = Sa(e, u, n, i) : (ut.flags |= t, s.memoizedState = Sa(
      1 | e,
      u,
      n,
      i
    ));
  }
  function lm(t, e) {
    Fs(8390656, 8, t, e);
  }
  function Ar(t, e) {
    ks(2048, 8, t, e);
  }
  function pS(t) {
    ut.flags |= 4;
    var e = ut.updateQueue;
    if (e === null)
      e = Ks(), ut.updateQueue = e, e.events = [t];
    else {
      var n = e.events;
      n === null ? e.events = [t] : n.push(t);
    }
  }
  function sm(t) {
    var e = Xt().memoizedState;
    return pS({ ref: e, nextImpl: t }), function() {
      if ((At & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function um(t, e) {
    return ks(4, 2, t, e);
  }
  function om(t, e) {
    return ks(4, 4, t, e);
  }
  function rm(t, e) {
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
  function cm(t, e, n) {
    n = n != null ? n.concat([t]) : null, ks(4, 4, rm.bind(null, e, t), n);
  }
  function xr() {
  }
  function fm(t, e) {
    var n = Xt();
    e = e === void 0 ? null : e;
    var i = n.memoizedState;
    return e !== null && dr(e, i[1]) ? i[0] : (n.memoizedState = [t, e], t);
  }
  function hm(t, e) {
    var n = Xt();
    e = e === void 0 ? null : e;
    var i = n.memoizedState;
    if (e !== null && dr(e, i[1]))
      return i[0];
    if (i = t(), Bi) {
      Xn(!0);
      try {
        t();
      } finally {
        Xn(!1);
      }
    }
    return n.memoizedState = [i, e], i;
  }
  function Mr(t, e, n) {
    return n === void 0 || (jn & 1073741824) !== 0 && (yt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n, t = Ey(), ut.lanes |= t, si |= t, n);
  }
  function dm(t, e, n, i) {
    return Ne(n, e) ? n : ti.current !== null ? (t = Mr(t, n, i), Ne(t, e) || (Kt = !0), t) : (jn & 106) === 0 || (jn & 1073741824) !== 0 && (yt & 261930) === 0 ? (Kt = !0, t.memoizedState = n) : (t = Ey(), ut.lanes |= t, si |= t, e);
  }
  function mm(t, e, n, i, s) {
    var u = lt.p;
    lt.p = u !== 0 && 8 > u ? u : 8;
    var c = W.T, m = {};
    m.types = c !== null ? c.types : null, W.T = m, Or(t, !1, e, n);
    try {
      var T = s(), D = W.S;
      if (D !== null && D(m, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var R = fS(
          T,
          i
        );
        Al(
          t,
          e,
          R,
          Ue(t)
        );
      } else
        Al(
          t,
          e,
          i,
          Ue(t)
        );
    } catch (V) {
      Al(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: V },
        Ue()
      );
    } finally {
      lt.p = u, c !== null && m.types !== null && (c.types = m.types), W.T = c;
    }
  }
  function gS() {
  }
  function Dr(t, e, n, i) {
    if (t.tag !== 5) throw Error(o(476));
    var s = ym(t).queue;
    mm(
      t,
      s,
      e,
      xn,
      n === null ? gS : function() {
        return pm(t), n(i);
      }
    );
  }
  function ym(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: xn,
      baseState: xn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wn,
        lastRenderedState: xn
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
        lastRenderedReducer: wn,
        lastRenderedState: n
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function pm(t) {
    var e = ym(t);
    e.next === null && (e = t.alternate.memoizedState), Al(
      t,
      e.next.queue,
      {},
      Ue()
    );
  }
  function Cr() {
    return le(Ha);
  }
  function gm() {
    return Xt().memoizedState;
  }
  function vm() {
    return Xt().memoizedState;
  }
  function vS(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = Ue();
          t = In(n);
          var i = $n(e, t, n);
          i !== null && (De(i, e, n), gl(i, e, n)), e = { cache: er() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function SS(t, e, n) {
    var i = Ue();
    n = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ws(t) ? Tm(e, n) : (n = Ko(t, e, n, i), n !== null && (De(n, t, i), bm(n, e, i)));
  }
  function Sm(t, e, n) {
    var i = Ue();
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
    if (Ws(t)) Tm(e, s);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var c = e.lastRenderedState, m = u(c, n);
          if (s.hasEagerState = !0, s.eagerState = m, Ne(m, c))
            return Os(t, e, s, 0), _t === null && Cs(), !1;
        } catch {
        }
      if (n = Ko(t, e, s, i), n !== null)
        return De(n, t, i), bm(n, e, i), !0;
    }
    return !1;
  }
  function Or(t, e, n, i) {
    if (i = {
      lane: 2,
      revertLane: vc(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ws(t)) {
      if (e) throw Error(o(479));
    } else
      e = Ko(
        t,
        n,
        i,
        2
      ), e !== null && De(e, t, 2);
  }
  function Ws(t) {
    var e = t.alternate;
    return t === ut || e !== null && e === ut;
  }
  function Tm(t, e) {
    ga = Qs = !0;
    var n = t.pending;
    n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e;
  }
  function bm(t, e, n) {
    if ((n & 4194048) !== 0) {
      var i = e.lanes;
      i &= t.pendingLanes, n |= i, e.lanes = n, Eh(t, n);
    }
  }
  var Is = {
    readContext: le,
    use: Js,
    useCallback: Yt,
    useContext: Yt,
    useEffect: Yt,
    useImperativeHandle: Yt,
    useLayoutEffect: Yt,
    useInsertionEffect: Yt,
    useMemo: Yt,
    useReducer: Yt,
    useRef: Yt,
    useState: Yt,
    useDebugValue: Yt,
    useDeferredValue: Yt,
    useTransition: Yt,
    useSyncExternalStore: Yt,
    useId: Yt,
    useHostTransitionStatus: Yt,
    useFormState: Yt,
    useActionState: Yt,
    useOptimistic: Yt,
    useMemoCache: Yt,
    useCacheRefresh: Yt,
    useEffectEvent: Yt
  }, Em = {
    readContext: le,
    use: Js,
    useCallback: function(t, e) {
      return pe().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: le,
    useEffect: lm,
    useImperativeHandle: function(t, e, n) {
      n = n != null ? n.concat([t]) : null, Fs(
        4194308,
        4,
        rm.bind(null, e, t),
        n
      );
    },
    useLayoutEffect: function(t, e) {
      return Fs(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Fs(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var n = pe();
      e = e === void 0 ? null : e;
      var i = t();
      if (Bi) {
        Xn(!0);
        try {
          t();
        } finally {
          Xn(!1);
        }
      }
      return n.memoizedState = [i, e], i;
    },
    useReducer: function(t, e, n) {
      var i = pe();
      if (n !== void 0) {
        var s = n(e);
        if (Bi) {
          Xn(!0);
          try {
            n(e);
          } finally {
            Xn(!1);
          }
        }
      } else s = e;
      return i.memoizedState = i.baseState = s, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: s
      }, i.queue = t, t = t.dispatch = SS.bind(
        null,
        ut,
        t
      ), [i.memoizedState, t];
    },
    useRef: function(t) {
      var e = pe();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = br(t);
      var e = t.queue, n = Sm.bind(null, ut, e);
      return e.dispatch = n, [t.memoizedState, n];
    },
    useDebugValue: xr,
    useDeferredValue: function(t, e) {
      var n = pe();
      return Mr(n, t, e);
    },
    useTransition: function() {
      var t = br(!1);
      return t = mm.bind(
        null,
        ut,
        t.queue,
        !0,
        !1
      ), pe().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, n) {
      var i = ut, s = pe();
      if (ct) {
        if (n === void 0)
          throw Error(o(407));
        n = n();
      } else {
        if (n = e(), _t === null)
          throw Error(o(349));
        (yt & 127) !== 0 || Xd(i, e, n);
      }
      s.memoizedState = n;
      var u = { value: n, getSnapshot: e };
      return s.queue = u, lm(Zd.bind(null, i, u, t), [
        t
      ]), i.flags |= 2048, Sa(
        9,
        { destroy: void 0 },
        Qd.bind(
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
      var t = pe(), e = _t.identifierPrefix;
      if (ct) {
        var n = fn, i = cn;
        n = (i & ~(1 << 32 - ze(i) - 1)).toString(32) + n, e = "_" + e + "R_" + n, n = Zs++, 0 < n && (e += "H" + n.toString(32)), e += "_";
      } else
        n = hS++, e = "_" + e + "r_" + n.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Cr,
    useFormState: tm,
    useActionState: tm,
    useOptimistic: function(t) {
      var e = pe();
      e.memoizedState = e.baseState = t;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = n, e = Or.bind(
        null,
        ut,
        !0,
        n
      ), n.dispatch = e, [t, e];
    },
    useMemoCache: vr,
    useCacheRefresh: function() {
      return pe().memoizedState = vS.bind(
        null,
        ut
      );
    },
    useEffectEvent: function(t) {
      var e = pe(), n = { impl: t };
      return e.memoizedState = n, function() {
        if ((At & 2) !== 0)
          throw Error(o(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Am = {
    readContext: le,
    use: Js,
    useCallback: fm,
    useContext: le,
    useEffect: Ar,
    useImperativeHandle: cm,
    useInsertionEffect: um,
    useLayoutEffect: om,
    useMemo: hm,
    useReducer: Ps,
    useRef: am,
    useState: function() {
      return Ps(wn);
    },
    useDebugValue: xr,
    useDeferredValue: function(t, e) {
      var n = Xt();
      return dm(
        n,
        Nt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Ps(wn)[0], e = Xt().memoizedState;
      return [
        typeof t == "boolean" ? t : El(t),
        e
      ];
    },
    useSyncExternalStore: Gd,
    useId: gm,
    useHostTransitionStatus: Cr,
    useFormState: em,
    useActionState: em,
    useOptimistic: function(t, e) {
      var n = Xt();
      return Pd(n, Nt, t, e);
    },
    useMemoCache: vr,
    useCacheRefresh: vm,
    useEffectEvent: sm
  }, TS = {
    readContext: le,
    use: Js,
    useCallback: fm,
    useContext: le,
    useEffect: Ar,
    useImperativeHandle: cm,
    useInsertionEffect: um,
    useLayoutEffect: om,
    useMemo: hm,
    useReducer: Tr,
    useRef: am,
    useState: function() {
      return Tr(wn);
    },
    useDebugValue: xr,
    useDeferredValue: function(t, e) {
      var n = Xt();
      return Nt === null ? Mr(n, t, e) : dm(
        n,
        Nt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Tr(wn)[0], e = Xt().memoizedState;
      return [
        typeof t == "boolean" ? t : El(t),
        e
      ];
    },
    useSyncExternalStore: Gd,
    useId: gm,
    useHostTransitionStatus: Cr,
    useFormState: im,
    useActionState: im,
    useOptimistic: function(t, e) {
      var n = Xt();
      return Nt !== null ? Pd(n, Nt, t, e) : (n.baseState = t, [t, n.queue.dispatch]);
    },
    useMemoCache: vr,
    useCacheRefresh: vm,
    useEffectEvent: sm
  };
  function zr(t, e, n, i) {
    e = t.memoizedState, n = n(i, e), n = n == null ? e : K({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var Rr = {
    enqueueSetState: function(t, e, n) {
      t = t._reactInternals;
      var i = Ue(), s = In(i);
      s.payload = e, n != null && (s.callback = n), e = $n(t, s, i), e !== null && (De(e, t, i), gl(e, t, i));
    },
    enqueueReplaceState: function(t, e, n) {
      t = t._reactInternals;
      var i = Ue(), s = In(i);
      s.tag = 1, s.payload = e, n != null && (s.callback = n), e = $n(t, s, i), e !== null && (De(e, t, i), gl(e, t, i));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var n = Ue(), i = In(n);
      i.tag = 2, e != null && (i.callback = e), e = $n(t, i, n), e !== null && (De(e, t, n), gl(e, t, n));
    }
  };
  function xm(t, e, n, i, s, u, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(i, u, c) : e.prototype && e.prototype.isPureReactComponent ? !rl(n, i) || !rl(s, u) : !0;
  }
  function Mm(t, e, n, i) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, i), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, i), e.state !== t && Rr.enqueueReplaceState(e, e.state, null);
  }
  function Hi(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var i in e)
        i !== "ref" && (n[i] = e[i]);
    }
    if (t = t.defaultProps) {
      n === e && (n = K({}, n));
      for (var s in t)
        n[s] === void 0 && (n[s] = t[s]);
    }
    return n;
  }
  function Dm(t) {
    Ds(t);
  }
  function Cm(t) {
    console.error(t);
  }
  function Om(t) {
    Ds(t);
  }
  function $s(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function zm(t, e, n) {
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
  function Nr(t, e, n) {
    return n = In(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      $s(t, e);
    }, n;
  }
  function Rm(t) {
    return t = In(t), t.tag = 3, t;
  }
  function Nm(t, e, n, i) {
    var s = n.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var u = i.value;
      t.payload = function() {
        return s(u);
      }, t.callback = function() {
        zm(e, n, i);
      };
    }
    var c = n.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      zm(e, n, i), typeof s != "function" && (ui === null ? ui = /* @__PURE__ */ new Set([this]) : ui.add(this));
      var m = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function bS(t, e, n, i, s) {
    if (n.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (e = n.alternate, e !== null && Ri(
        e,
        n,
        s,
        !0
      ), n = se.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return me === null ? Tu() : n.alternate === null && qt === 0 && (qt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = s, i === Ls ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : e.add(i), yc(t, i, s)), !1;
          case 22:
            return n.flags |= 65536, i === Ls ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), yc(t, i, s)), !1;
        }
        throw Error(o(435, n.tag));
      }
      return yc(t, i, s), Tu(), !1;
    }
    if (ct)
      return e = se.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = s, i !== Wo && (t = Error(o(422), { cause: i }), hl(qe(t, n)))) : (i !== Wo && (e = Error(o(423), {
        cause: i
      }), hl(
        qe(e, n)
      )), t = t.current.alternate, t.flags |= 65536, s &= -s, t.lanes |= s, i = qe(i, n), s = Nr(
        t.stateNode,
        i,
        s
      ), ur(t, s), qt !== 4 && (qt = 2)), !1;
    var u = Error(o(520), { cause: i });
    if (u = qe(u, n), Nl === null ? Nl = [u] : Nl.push(u), qt !== 4 && (qt = 2), e === null) return !0;
    i = qe(i, n), n = e;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, t = s & -s, n.lanes |= t, t = Nr(n.stateNode, i, t), ur(n, t), !1;
        case 1:
          if (e = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (ui === null || !ui.has(u))))
            return n.flags |= 65536, s &= -s, n.lanes |= s, s = Rm(s), Nm(
              s,
              t,
              n,
              i
            ), ur(n, s), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var _r = Error(o(461)), Kt = !1;
  function Ft(t, e, n, i) {
    e.child = t === null ? wd(e, null, n, i) : Ui(
      e,
      t.child,
      n,
      i
    );
  }
  function _m(t, e, n, i, s) {
    n = n.render;
    var u = e.ref;
    if ("ref" in i) {
      var c = {};
      for (var m in i)
        m !== "ref" && (c[m] = i[m]);
    } else c = i;
    return Ni(e), i = mr(
      t,
      e,
      n,
      c,
      u,
      s
    ), m = yr(), t !== null && !Kt ? (pr(t, e, s), Un(t, e, s)) : (ct && m && _s(e), e.flags |= 1, Ft(t, e, i, s), e.child);
  }
  function Vm(t, e, n, i, s) {
    if (t === null) {
      var u = n.type;
      return typeof u == "function" && !Jo(u) && u.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = u, jm(
        t,
        e,
        u,
        i,
        s
      )) : (t = Rs(
        n.type,
        null,
        i,
        e,
        e.mode,
        s
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Yr(t, s)) {
      var c = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : rl, n(c, i) && t.ref === e.ref)
        return Un(t, e, s);
    }
    return e.flags |= 1, t = Rn(u, i), t.ref = e.ref, t.return = e, e.child = t;
  }
  function jm(t, e, n, i, s) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (rl(u, i) && t.ref === e.ref)
        if (Kt = !1, e.pendingProps = i = u, Yr(t, s))
          (t.flags & 131072) !== 0 && (Kt = !0);
        else
          return e.lanes = t.lanes, Un(t, e, s);
    }
    return Vr(
      t,
      e,
      n,
      i,
      s
    );
  }
  function wm(t, e, n, i) {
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
        return Um(
          t,
          e,
          u,
          n,
          i
        );
      }
      if ((n & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Bs(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? Hd(e, u) : rr(), Ld(e);
      else
        return i = e.lanes = 536870912, Um(
          t,
          e,
          u !== null ? u.baseLanes | n : n,
          n,
          i
        );
    } else
      u !== null ? (Bs(e, u.cachePool), Hd(e, u), ni(), e.memoizedState = null) : (t !== null && Bs(e, null), rr(), ni());
    return Ft(t, e, s, n), e.child;
  }
  function xl(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Um(t, e, n, i, s) {
    var u = ir();
    return u = u === null ? null : { parent: Qt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, t !== null && Bs(e, null), rr(), Ld(e), t !== null && Ri(t, e, i, !0), e.childLanes = s, null;
  }
  function tu(t, e) {
    return e = eu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Bm(t, e, n) {
    return Ui(e, t.child, null, n), t = tu(e, e.pendingProps), t.flags |= 2, _e(e), e.memoizedState = null, t;
  }
  function ES(t, e, n) {
    var i = e.pendingProps, s = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ct) {
        if (i.mode === "hidden")
          return t = tu(e, i), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, xl(null, t);
        if (fr(e), (t = Ut) ? (t = rp(
          t,
          Qe
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Kn !== null ? { id: cn, overflow: fn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Td(t), n.return = e, e.child = n, te = e, Ut = null)) : t = null, t === null) throw Pn(e);
        return e.lanes = 536870912, null;
      }
      return tu(e, i);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (fr(e), s)
        if (e.flags & 256)
          e.flags &= -257, e = Bm(
            t,
            e,
            n
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Kt || Ri(t, e, n, !1), s = (n & t.childLanes) !== 0, Kt || s) {
        if (ti.current === null) {
          if (i = _t, i !== null && (c = Ah(i, n), c !== 0 && c !== u.retryLane))
            throw u.retryLane = c, Di(t, c), De(i, t, c), _r;
          Tu();
        }
        e = Bm(
          t,
          e,
          n
        );
      } else
        t = u.treeContext, Ut = Ke(c.nextSibling), te = e, ct = !0, Jn = null, Qe = !1, t !== null && Ad(e, t), e = tu(e, i), e.flags |= 134221824;
      return e;
    }
    return t = Rn(t.child, {
      mode: i.mode,
      children: i.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ta(t, e) {
    var n = e.ref;
    if (n === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(o(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function Vr(t, e, n, i, s) {
    return Ni(e), n = mr(
      t,
      e,
      n,
      i,
      void 0,
      s
    ), i = yr(), t !== null && !Kt ? (pr(t, e, s), Un(t, e, s)) : (ct && i && _s(e), e.flags |= 1, Ft(t, e, n, s), e.child);
  }
  function Hm(t, e, n, i, s, u) {
    return Ni(e), e.updateQueue = null, n = qd(
      e,
      i,
      n,
      s
    ), Yd(t), i = yr(), t !== null && !Kt ? (pr(t, e, u), Un(t, e, u)) : (ct && i && _s(e), e.flags |= 1, Ft(t, e, n, u), e.child);
  }
  function Lm(t, e, n, i, s) {
    if (Ni(e), e.stateNode === null) {
      var u = ca, c = n.contextType;
      typeof c == "object" && c !== null && (u = le(c)), u = new n(i, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Rr, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = i, u.state = e.memoizedState, u.refs = {}, lr(e), c = n.contextType, u.context = typeof c == "object" && c !== null ? le(c) : ca, u.state = e.memoizedState, c = n.getDerivedStateFromProps, typeof c == "function" && (zr(
        e,
        n,
        c,
        i
      ), u.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && Rr.enqueueReplaceState(u, u.state, null), Sl(e, i, u, s), vl(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), i = !0;
    } else if (t === null) {
      u = e.stateNode;
      var m = e.memoizedProps, T = Hi(n, m);
      u.props = T;
      var D = u.context, R = n.contextType;
      c = ca, typeof R == "object" && R !== null && (c = le(R));
      var V = n.getDerivedStateFromProps;
      R = typeof V == "function" || typeof u.getSnapshotBeforeUpdate == "function", m = e.pendingProps !== m, R || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (m || D !== c) && Mm(
        e,
        u,
        i,
        c
      ), Wn = !1;
      var x = e.memoizedState;
      u.state = x, Sl(e, i, u, s), vl(), D = e.memoizedState, m || x !== D || Wn ? (typeof V == "function" && (zr(
        e,
        n,
        V,
        i
      ), D = e.memoizedState), (T = Wn || xm(
        e,
        n,
        T,
        i,
        x,
        D,
        c
      )) ? (R || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = i, e.memoizedState = D), u.props = i, u.state = D, u.context = c, i = T) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), i = !1);
    } else {
      u = e.stateNode, sr(t, e), c = e.memoizedProps, R = Hi(n, c), u.props = R, V = e.pendingProps, x = u.context, D = n.contextType, T = ca, typeof D == "object" && D !== null && (T = le(D)), m = n.getDerivedStateFromProps, (D = typeof m == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== V || x !== T) && Mm(
        e,
        u,
        i,
        T
      ), Wn = !1, x = e.memoizedState, u.state = x, Sl(e, i, u, s), vl();
      var O = e.memoizedState;
      c !== V || x !== O || Wn || t !== null && t.dependencies !== null && ws(t.dependencies) ? (typeof m == "function" && (zr(
        e,
        n,
        m,
        i
      ), O = e.memoizedState), (R = Wn || xm(
        e,
        n,
        R,
        i,
        x,
        O,
        T
      ) || t !== null && t.dependencies !== null && ws(t.dependencies)) ? (D || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(i, O, T), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        i,
        O,
        T
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && x === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && x === t.memoizedState || (e.flags |= 1024), e.memoizedProps = i, e.memoizedState = O), u.props = i, u.state = O, u.context = T, i = R) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && x === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && x === t.memoizedState || (e.flags |= 1024), i = !1);
    }
    return u = i, Ta(t, e), i = (e.flags & 128) !== 0, u || i ? (u = e.stateNode, n = i && typeof n.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && i ? (e.child = Ui(
      e,
      t.child,
      null,
      s
    ), e.child = Ui(
      e,
      null,
      n,
      s
    )) : Ft(t, e, n, s), e.memoizedState = u.state, t = e.child) : t = Un(
      t,
      e,
      s
    ), t;
  }
  function Ym(t, e, n, i) {
    return Oi(), e.flags |= 256, Ft(t, e, n, i), e.child;
  }
  var jr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function wr(t) {
    return { baseLanes: t, cachePool: zd() };
  }
  function Ur(t, e, n) {
    return t = t !== null ? t.childLanes & ~n : 0, e && (t |= we), t;
  }
  function qm(t, e, n) {
    var i = e.pendingProps, s = !1, u = (e.flags & 128) !== 0, c;
    if ((c = u) || (c = t !== null && t.memoizedState === null ? !1 : (ue.current & 2) !== 0), c && (s = !0, e.flags &= -129), c = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ct) {
        if (s ? ei(e) : ni(), (t = Ut) ? (t = rp(
          t,
          Qe
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Kn !== null ? { id: cn, overflow: fn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Td(t), n.return = e, e.child = n, te = e, Ut = null)) : t = null, t === null) throw Pn(e);
        return wc(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = i.children, i = i.fallback, s ? (ni(), s = e.mode, u = eu(
        { mode: "hidden", children: u },
        s
      ), i = Ci(
        i,
        s,
        n,
        null
      ), u.return = e, i.return = e, u.sibling = i, e.child = u, i = e.child, i.memoizedState = wr(n), i.childLanes = Ur(
        t,
        c,
        n
      ), e.memoizedState = jr, xl(null, i)) : (ei(e), Br(e, u));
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
    return s ? (ni(), s = i.fallback, u = e.mode, m = t.child, T = m.sibling, i = Rn(m, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = m.subtreeFlags & 1206910976, T !== null ? s = Rn(T, s) : (s = Ci(
      s,
      u,
      n,
      null
    ), s.flags |= 2), s.return = e, i.return = e, i.sibling = s, e.child = i, xl(null, i), i = e.child, s = t.child.memoizedState, s === null ? s = wr(n) : (u = s.cachePool, u !== null ? (m = Qt._currentValue, u = u.parent !== m ? { parent: m, pool: m } : u) : u = zd(), s = {
      baseLanes: s.baseLanes | n,
      cachePool: u
    }), i.memoizedState = s, i.childLanes = Ur(
      t,
      c,
      n
    ), e.memoizedState = jr, xl(t.child, i)) : (ei(e), n = t.child, t = n.sibling, n = Rn(n, {
      mode: "visible",
      children: i.children
    }), n.return = e, n.sibling = null, t !== null && (c = e.deletions, c === null ? (e.deletions = [t], e.flags |= 16) : c.push(t)), e.child = n, e.memoizedState = null, n);
  }
  function Br(t, e) {
    return e = eu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function eu(t, e) {
    return t = Ee(22, t, null, e), t.lanes = 0, t;
  }
  function nu(t, e, n) {
    return Ui(e, t.child, null, n), t = Br(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function AS(t, e, n, i, s, u, c, m) {
    if (n)
      return e.flags & 256 ? (ei(e), e.flags &= -257, nu(
        t,
        e,
        m
      )) : e.memoizedState !== null ? (ni(), e.child = t.child, e.flags |= 128, null) : (ni(), u = s.fallback, c = e.mode, s = eu(
        { mode: "visible", children: s.children },
        c
      ), u = Ci(
        u,
        c,
        m,
        null
      ), u.flags |= 2, s.return = e, u.return = e, s.sibling = u, e.child = s, Ui(e, t.child, null, m), s = e.child, s.memoizedState = wr(m), s.childLanes = Ur(
        t,
        i,
        m
      ), e.memoizedState = jr, xl(null, s));
    if (ei(e), wc(u)) {
      if (i = u.nextSibling && u.nextSibling.dataset, i) var T = i.dgst;
      return i = T, i !== "" && (s = Error(o(419)), s.stack = "", s.digest = i, hl({ value: s, source: null, stack: null })), nu(
        t,
        e,
        m
      );
    }
    if (Kt || Ri(t, e, m, !1), i = (m & t.childLanes) !== 0, Kt || i) {
      if (ti.current !== null)
        return nu(
          t,
          e,
          m
        );
      if (i = _t, i !== null && (s = Ah(
        i,
        m
      ), s !== 0 && s !== c.retryLane))
        throw c.retryLane = s, Di(t, s), De(i, t, s), _r;
      return jc(u) || Tu(), nu(
        t,
        e,
        m
      );
    }
    return jc(u) ? (e.flags |= 192, e.child = t.child, null) : (t = c.treeContext, Ut = Ke(u.nextSibling), te = e, ct = !0, Jn = null, Qe = !1, t !== null && Ad(e, t), e = Br(
      e,
      s.children
    ), e.flags |= 134221824, e);
  }
  function Gm(t, e, n) {
    t.lanes |= e;
    var i = t.alternate;
    i !== null && (i.lanes |= e), js(t.return, e, n);
  }
  function Xm(t) {
    for (var e = null; t !== null; ) {
      var n = t.alternate;
      n !== null && Xs(n) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function iu(t, e, n, i, s, u) {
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
  function Lr(t, e, n) {
    var i = e.pendingProps, s = i.revealOrder, u = i.tail;
    i = i.children;
    var c = ue.current;
    if (e.flags & 128)
      return Tl(e, c), null;
    var m = (c & 2) !== 0;
    if (m ? (c = c & 1 | 2, e.flags |= 128) : c &= 1, Tl(e, c), s === "backwards" && t !== null ? (Hr(t), Ft(t, e, i, n), Hr(t)) : Ft(t, e, i, n), i = ct ? fl : 0, !m && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Gm(t, n, e);
        else if (t.tag === 19)
          Gm(t, n, e);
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
        n = Xm(e.child), n === null ? (s = e.child, e.child = null) : (s = n.sibling, n.sibling = null, Hr(e)), iu(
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
          if (t = s.alternate, t !== null && Xs(t) === null) {
            e.child = s;
            break;
          }
          t = s.sibling, s.sibling = n, n = s, s = t;
        }
        iu(
          e,
          !0,
          n,
          null,
          u,
          i
        );
        break;
      case "together":
        iu(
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
        n = Xm(e.child), n === null ? (s = e.child, e.child = null) : (s = n.sibling, n.sibling = null), iu(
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
  function Qm(t, e, n) {
    var i = e.pendingProps;
    return Fn(e, e.type, i.value), Ft(t, e, i.children, n), e.child;
  }
  function Un(t, e, n) {
    if (t !== null && (e.dependencies = t.dependencies), si |= e.lanes, (n & e.childLanes) === 0)
      if (t !== null) {
        if (Ri(
          t,
          e,
          n,
          !1
        ), (n & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, n = Rn(t, t.pendingProps), e.child = n, n.return = e; t.sibling !== null; )
        t = t.sibling, n = n.sibling = Rn(t, t.pendingProps), n.return = e;
      n.sibling = null;
    }
    return e.child;
  }
  function Yr(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && ws(t)));
  }
  function xS(t, e, n) {
    switch (e.tag) {
      case 3:
        os(e, e.stateNode.containerInfo), Fn(e, Qt, t.memoizedState.cache), Oi();
        break;
      case 27:
      case 5:
        ho(e);
        break;
      case 4:
        os(e, e.stateNode.containerInfo);
        break;
      case 10:
        Fn(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, fr(e), null;
        break;
      case 13:
        var i = e.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return ei(e), e.flags |= 128, null;
          i = Ri(
            t,
            e,
            n,
            !1
          );
          var s = e.child.childLanes;
          return i || (n & s) !== 0 ? qm(t, e, n) : (ei(e), t = Un(
            t,
            e,
            n
          ), t !== null ? t.sibling : null);
        }
        ei(e);
        break;
      case 19:
        if (e.flags & 128)
          return Lr(
            t,
            e,
            n
          );
        if (s = (t.flags & 128) !== 0, i = (n & e.childLanes) !== 0, i || (Ri(
          t,
          e,
          n,
          !1
        ), i = (n & e.childLanes) !== 0), s) {
          if (i)
            return Lr(
              t,
              e,
              n
            );
          e.flags |= 128;
        }
        if (s = e.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), Tl(e, ue.current), i) break;
        return null;
      case 22:
        return e.lanes = 0, wm(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        Fn(e, Qt, t.memoizedState.cache);
    }
    return Un(t, e, n);
  }
  function Zm(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Kt = !0;
      else {
        if (!Yr(t, n) && (e.flags & 128) === 0)
          return Kt = !1, xS(
            t,
            e,
            n
          );
        Kt = (t.flags & 131072) !== 0;
      }
    else
      Kt = !1, ct && (e.flags & 1048576) !== 0 && Ed(e, fl, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var i = e.pendingProps;
          if (t = ji(e.elementType), e.type = t, typeof t == "function")
            Jo(t) ? (i = Hi(t, i), e.tag = 1, e = Lm(
              null,
              e,
              t,
              i,
              n
            )) : (e.tag = 0, e = Vr(
              null,
              e,
              t,
              i,
              n
            ));
          else {
            if (t != null) {
              var s = t.$$typeof;
              if (s === L) {
                e.tag = 11, e = _m(
                  null,
                  e,
                  t,
                  i,
                  n
                );
                break t;
              } else if (s === rt) {
                e.tag = 14, e = Vm(
                  null,
                  e,
                  t,
                  i,
                  n
                );
                break t;
              } else if (s === Rt) {
                e.tag = 10, e.type = t, e = Qm(
                  null,
                  e,
                  n
                );
                break t;
              }
            }
            throw e = Tt(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return Vr(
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
        ), Lm(
          t,
          e,
          i,
          s,
          n
        );
      case 3:
        t: {
          if (os(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          i = e.pendingProps;
          var u = e.memoizedState;
          s = u.element, sr(t, e), Sl(e, i, null, n);
          var c = e.memoizedState;
          if (i = c.cache, Fn(e, Qt, i), i !== u.cache && tr(
            e,
            [Qt],
            n,
            !0
          ), vl(), i = c.element, u.isDehydrated)
            if (u = {
              element: i,
              isDehydrated: !1,
              cache: c.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Ym(
                t,
                e,
                i,
                n
              );
              break t;
            } else if (i !== s) {
              s = qe(
                Error(o(424)),
                e
              ), hl(s), e = Ym(
                t,
                e,
                i,
                n
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Ut = Ke(t.firstChild), te = e, ct = !0, Jn = null, Qe = !0, n = wd(
                e,
                null,
                i,
                n
              ), e.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (Oi(), i === s) {
              e = Un(
                t,
                e,
                n
              );
              break t;
            }
            Ft(t, e, i, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Ta(t, e), t === null ? (n = pp(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = n : ct || (e.stateNode = Fy(
          e.type,
          e.pendingProps,
          qn.current,
          e
        )) : e.memoizedState = pp(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ho(e), t === null && ct && (i = e.stateNode = hp(
          e.type,
          e.pendingProps,
          qn.current
        ), te = e, Qe = !0, s = Ut, ci(e.type) ? (Uc = s, Ut = Ke(i.firstChild)) : Ut = s), Ft(
          t,
          e,
          e.pendingProps.children,
          n
        ), Ta(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ct && ((s = i = Ut) && (i = vT(
          i,
          e.type,
          e.pendingProps,
          Qe
        ), i !== null ? (e.stateNode = i, te = e, Ut = Ke(i.firstChild), Qe = !1, s = !0) : s = !1), s || Pn(e)), ho(e), s = e.type, u = e.pendingProps, c = t !== null ? t.memoizedProps : null, i = u.children, Cc(s, u) ? i = null : c !== null && Cc(s, c) && (e.flags |= 32), e.memoizedState !== null && (s = mr(
          t,
          e,
          dS,
          null,
          null,
          n
        ), Ha._currentValue = s), Ta(t, e), Ft(t, e, i, n), e.child;
      case 6:
        return t === null && ct && ((t = n = Ut) && (n = ST(
          n,
          e.pendingProps,
          Qe
        ), n !== null ? (e.stateNode = n, te = e, Ut = null, t = !0) : t = !1), t || Pn(e)), null;
      case 13:
        return qm(t, e, n);
      case 4:
        return os(
          e,
          e.stateNode.containerInfo
        ), i = e.pendingProps, t === null ? e.child = Ui(
          e,
          null,
          i,
          n
        ) : Ft(t, e, i, n), e.child;
      case 11:
        return _m(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 7:
        return i = e.pendingProps, Ta(t, e), Ft(t, e, i, n), e.child;
      case 8:
        return Ft(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 12:
        return Ft(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 10:
        return Qm(t, e, n);
      case 9:
        return s = e.type._context, i = e.pendingProps.children, Ni(e), s = le(s), i = i(s), e.flags |= 1, Ft(t, e, i, n), e.child;
      case 14:
        return Vm(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 15:
        return jm(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 19:
        return Lr(t, e, n);
      case 31:
        return ES(t, e, n);
      case 22:
        return wm(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        return Ni(e), i = le(Qt), t === null ? (s = ir(), s === null && (s = _t, u = er(), s.pooledCache = u, u.refCount++, u !== null && (s.pooledCacheLanes |= n), s = u), e.memoizedState = { parent: i, cache: s }, lr(e), Fn(e, Qt, s)) : ((t.lanes & n) !== 0 && (sr(t, e), Sl(e, null, null, n), vl()), s = t.memoizedState, u = e.memoizedState, s.parent !== i ? (s = { parent: i, cache: i }, e.memoizedState = s, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = s), Fn(e, Qt, i)) : (i = u.cache, Fn(e, Qt, i), i !== s.cache && tr(
          e,
          [Qt],
          n,
          !0
        ))), Ft(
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
        }), i = e.pendingProps, i.name != null && i.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ct && _s(e), t !== null && t.memoizedProps.name !== i.name ? e.flags |= 4194816 : Ta(t, e), Ft(t, e, i.children, n), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function Bn(t) {
    t.flags |= 4;
  }
  function qr(t, e, n, i, s) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = n === null ? Tp(e, i) : Tp(e, i) && (i.src !== n.src || i.srcSet !== n.srcSet)), u) {
      if (t.flags |= 16777216, (s & 335544128) === s)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Dy()) t.flags |= 8192;
        else
          throw wi = Ls, ar;
    } else t.flags &= -16777217;
  }
  function Km(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !bp(e))
      if (Dy()) t.flags |= 8192;
      else
        throw wi = Ls, ar;
  }
  function au(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Th() : 536870912, t.lanes |= e, Ma |= e);
  }
  function Ml(t, e) {
    if (!ct)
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
  function Bt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, n = 0, i = 0;
    if (e)
      for (var s = t.child; s !== null; )
        n |= s.lanes | s.childLanes, i |= s.subtreeFlags & 1206910976, i |= s.flags & 1206910976, s.return = t, s = s.sibling;
    else
      for (s = t.child; s !== null; )
        n |= s.lanes | s.childLanes, i |= s.subtreeFlags, i |= s.flags, s.return = t, s = s.sibling;
    return t.subtreeFlags |= i, t.childLanes = n, e;
  }
  function MS(t, e, n) {
    var i = e.pendingProps;
    switch (ko(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Bt(e), null;
      case 1:
        return Bt(e), null;
      case 3:
        return n = e.stateNode, i = null, t !== null && (i = t.memoizedState.cache), e.memoizedState.cache !== i && (e.flags |= 2048), Vn(Qt), Wi(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && (da(e) ? Bn(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Io())), Bt(e), null;
      case 26:
        var s = e.type, u = e.memoizedState;
        return t === null ? (Bn(e), u !== null ? (Bt(e), Km(e, u)) : (Bt(e), qr(
          e,
          s,
          null,
          i,
          n
        ))) : u ? u !== t.memoizedState ? (Bn(e), Bt(e), Km(e, u)) : (Bt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== i && Bn(e), Bt(e), qr(
          e,
          s,
          t,
          i,
          n
        )), null;
      case 27:
        if (rs(e), n = qn.current, s = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== i && Bn(e);
        else {
          if (!i) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Bt(e), e.subtreeFlags &= -33554433, null;
          }
          t = on.current, da(e) ? xd(e) : (t = hp(s, i, n), e.stateNode = t, Bn(e));
        }
        return Bt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (rs(e), s = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== i && Bn(e);
        else {
          if (!i) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Bt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = on.current, da(e))
            xd(e);
          else {
            var c = Ul(
              qn.current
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
            u[ae] = e, u[be] = i;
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
            t: switch (re(u, s, i), s) {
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
            i && Bn(e);
          }
        }
        return Bt(e), e.subtreeFlags &= -33554433, qr(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          n
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== i && Bn(e);
        else {
          if (typeof i != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = qn.current, da(e)) {
            if (t = e.stateNode, n = e.memoizedProps, i = null, s = te, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  i = s.memoizedProps;
              }
            t[ae] = e, t = !!(t.nodeValue === n || i !== null && i.suppressHydrationWarning === !0 || Zy(t.nodeValue, n)), t || Pn(e, !0);
          } else
            t = Ul(t).createTextNode(
              i
            ), t[ae] = e, e.stateNode = t;
        }
        return Bt(e), null;
      case 31:
        if (n = e.memoizedState, t === null || t.memoizedState !== null) {
          if (i = da(e), n !== null) {
            if (t === null) {
              if (!i) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[ae] = e;
            } else
              Oi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Bt(e), t = !1;
          } else
            n = Io(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), t = !0;
          if (!t)
            return e.flags & 256 ? (_e(e), e) : (_e(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Bt(e), null;
      case 13:
        if (i = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (s = da(e), i !== null && i.dehydrated !== null) {
            if (t === null) {
              if (!s) throw Error(o(318));
              if (s = e.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(o(317));
              s[ae] = e;
            } else
              Oi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Bt(e), s = !1;
          } else
            s = Io(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return e.flags & 256 ? (_e(e), e) : (_e(e), null);
        }
        return _e(e), (e.flags & 128) !== 0 ? (e.lanes = n, e) : (n = i !== null, t = t !== null && t.memoizedState !== null, n && (i = e.child, s = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (s = i.alternate.memoizedState.cachePool.pool), u = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (u = i.memoizedState.cachePool.pool), u !== s && (i.flags |= 2048)), n !== t && n && (e.child.flags |= 8192), au(e, e.updateQueue), Bt(e), null);
      case 4:
        return Wi(), t === null && Ec(e.stateNode.containerInfo), e.flags |= 67108864, Bt(e), null;
      case 10:
        return Vn(e.type), Bt(e), null;
      case 19:
        if (hr(e), i = e.memoizedState, i === null) return Bt(e), null;
        if (s = (e.flags & 128) !== 0, u = i.rendering, u === null)
          if (s) Ml(i, !1);
          else {
            if (qt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Xs(t), u !== null) {
                  for (e.flags |= 128, Ml(i, !1), t = u.updateQueue, e.updateQueue = t, au(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null; )
                    Sd(n, t), n = n.sibling;
                  return Tl(
                    e,
                    ue.current & 1 | 2
                  ), ct && Nn(e, i.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            i.tail !== null && Ce() > pu && (e.flags |= 128, s = !0, Ml(i, !1), e.lanes = 4194304);
          }
        else {
          if (!s)
            if (t = Xs(u), t !== null) {
              if (e.flags |= 128, s = !0, t = t.updateQueue, e.updateQueue = t, au(e, t), Ml(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !u.alternate && !ct)
                return Bt(e), null;
            } else
              2 * Ce() - i.renderingStartTime > pu && n !== 536870912 && (e.flags |= 128, s = !0, Ml(i, !1), e.lanes = 4194304);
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
          return i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Ce(), t.sibling = null, u = ue.current, u = s ? u & 1 | 2 : u & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !n || ct ? Tl(e, u) : (n = u, wt(se, e), wt(ue, n), me === null && (me = e)), ct && Nn(e, i.treeForkCount), t;
        }
        return Bt(e), null;
      case 22:
      case 23:
        return _e(e), cr(), i = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== i && (e.flags |= 8192) : i && (e.flags |= 8192), i ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (Bt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Bt(e), n = e.updateQueue, n !== null && au(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), i = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), i !== n && (e.flags |= 2048), t !== null && ie(Vi), null;
      case 24:
        return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Vn(Qt), Bt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Bt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function DS(t, e) {
    switch (ko(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Vn(Qt), Wi(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return rs(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (_e(e), e.alternate === null)
            throw Error(o(340));
          Oi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (_e(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          Oi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return hr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Wi(), null;
      case 10:
        return Vn(e.type), null;
      case 22:
      case 23:
        return _e(e), cr(), t !== null && ie(Vi), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Vn(Qt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Jm(t, e) {
    switch (ko(e), e.tag) {
      case 3:
        Vn(Qt), Wi();
        break;
      case 26:
      case 27:
      case 5:
        rs(e);
        break;
      case 4:
        Wi();
        break;
      case 31:
        e.memoizedState !== null && _e(e);
        break;
      case 13:
        _e(e);
        break;
      case 19:
        hr(e);
        break;
      case 10:
        Vn(e.type);
        break;
      case 22:
      case 23:
        _e(e), cr(), t !== null && ie(Vi);
        break;
      case 24:
        Vn(Qt);
    }
  }
  function Dl(t, e) {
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
      Dt(e, e.return, m);
    }
  }
  function ii(t, e, n) {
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
              var T = n, D = m;
              try {
                D();
              } catch (R) {
                Dt(
                  s,
                  T,
                  R
                );
              }
            }
          }
          i = i.next;
        } while (i !== u);
      }
    } catch (R) {
      Dt(e, e.return, R);
    }
  }
  function Pm(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        Bd(e, n);
      } catch (i) {
        Dt(t, t.return, i);
      }
    }
  }
  function Fm(t, e, n) {
    n.props = Hi(
      t.type,
      t.memoizedProps
    ), n.state = t.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (i) {
      Dt(t, e, i);
    }
  }
  function hn(t, e) {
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
            var s = t.stateNode, u = On(t.memoizedProps, s);
            (s.ref === null || s.ref.name !== u) && (s.ref = np(u)), i = s.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new Be(t);
              p(
                t.child,
                !1,
                pT,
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
      Dt(t, e, m);
    }
  }
  function oe(t, e) {
    var n = t.ref, i = t.refCleanup;
    if (n !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (s) {
          Dt(t, e, s);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (s) {
          Dt(t, e, s);
        }
      else n.current = null;
  }
  function lu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var n = 0; n < e.length; n++)
        op(
          t.stateNode,
          e[n]
        );
  }
  function km(t) {
    for (var e = t.return; e !== null && (Xr(e) && op(t.stateNode, e.stateNode), !Gr(e)); )
      e = e.return;
  }
  function Cl(t) {
    for (var e = t.return; e !== null && (Xr(e) && gT(t.stateNode, e.stateNode), !Gr(e)); )
      e = e.return;
  }
  function Gr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Xr(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Qr(t) {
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
      Dt(t, t.return, s);
    }
  }
  function Zr(t, e, n) {
    try {
      var i = t.stateNode;
      IS(i, t.type, n, e), i[be] = e;
    } catch (s) {
      Dt(t, t.return, s);
    }
  }
  function Wm(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ci(t.type) || t.tag === 4;
  }
  function Kr(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Wm(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ci(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Jr(t, e, n, i) {
    var s = t.tag;
    if (s === 5 || s === 6)
      s = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(s, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(s), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = rn)), lu(t, i), bt = !0;
    else if (s !== 4 && (s === 27 && (lu(t, i), i = null, ci(t.type) && (n = t.stateNode, e = null)), t = t.child, t !== null))
      for (Jr(
        t,
        e,
        n,
        i
      ), t = t.sibling; t !== null; )
        Jr(
          t,
          e,
          n,
          i
        ), t = t.sibling;
  }
  function su(t, e, n, i) {
    var s = t.tag;
    if (s === 5 || s === 6)
      s = t.stateNode, e ? n.insertBefore(s, e) : n.appendChild(s), lu(t, i), bt = !0;
    else if (s !== 4 && (s === 27 && (lu(t, i), i = null, ci(t.type) && (n = t.stateNode)), t = t.child, t !== null))
      for (su(
        t,
        e,
        n,
        i
      ), t = t.sibling; t !== null; )
        su(
          t,
          e,
          n,
          i
        ), t = t.sibling;
  }
  function Im(t) {
    var e = t.stateNode, n = t.memoizedProps;
    try {
      for (var i = t.type, s = e.attributes; s.length; )
        e.removeAttributeNode(s[0]);
      re(e, i, n), e[ae] = t, e[be] = n;
    } catch (u) {
      Dt(t, t.return, u);
    }
  }
  var uu = !1, Ve = null;
  function $m(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (uu = !0);
  }
  var dn = null;
  function ty() {
    var t = dn;
    return dn = null, t;
  }
  var Ae = 0;
  function ba(t, e, n, i, s) {
    return Ae = 0, ey(
      t.child,
      e,
      n,
      i,
      s
    );
  }
  function ey(t, e, n, i, s) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (i !== null) {
          var m = Rc(c);
          i.push(m), m.view && (u = !0);
        } else
          u || Rc(c).view && (u = !0);
        uu = !0, tp(
          c,
          Ae === 0 ? e : e + "_" + Ae,
          n
        ), Ae++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s || ey(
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
  function mn(t, e) {
    for (; t !== null; )
      t.tag === 5 ? ep(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || mn(
        t.child,
        e
      )), t = t.sibling;
  }
  function ou(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (ou(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var n = e.name;
          e = zn(e.default, e.share), e !== "none" && (ba(
            t,
            n,
            e,
            null,
            !1
          ) || mn(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Pr(t, e) {
    if (t.tag === 30) {
      var n = t.stateNode, i = t.memoizedProps, s = On(i, n), u = zn(
        i.default,
        n.paired ? i.share : i.enter
      );
      u !== "none" ? ba(t, s, u, null, !1) ? (ou(t), n.paired || e || za(t, i.onEnter)) : mn(t.child, !1) : ou(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Pr(t, e), t = t.sibling;
    else ou(t);
  }
  function Fr(t) {
    if (Ve !== null && Ve.size !== 0) {
      var e = Ve;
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
                  if (u !== "none" && (ba(
                    t,
                    i,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, s.paired = u, u.paired = s, za(t, n.onShare)) : mn(t.child, !1)), e.delete(i), e.size === 0) break;
                }
              }
            }
            Fr(t);
          }
          t = t.sibling;
        }
    }
  }
  function kr(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, n = On(e, t.stateNode), i = Ve !== null ? Ve.get(n) : void 0, s = zn(
        e.default,
        i !== void 0 ? e.share : e.exit
      );
      s !== "none" && (ba(t, n, s, null, !1) ? i !== void 0 ? (s = t.stateNode, i.paired = s, s.paired = i, Ve.delete(n), za(t, e.onShare)) : za(t, e.onExit) : mn(t.child, !1)), Ve !== null && Fr(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        kr(t), t = t.sibling;
    else
      Ve !== null && Fr(t);
  }
  function ny(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = On(e, t.stateNode);
        e = zn(e.default, e.update), t.flags &= -5, e !== "none" && ba(
          t,
          n,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && ny(t);
      t = t.sibling;
    }
  }
  function Wr(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, mn(t.child, !1));
          }
          Wr(t);
        }
        t = t.sibling;
      }
  }
  function ru(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, mn(t.child, !1), Wr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ru(t), t = t.sibling;
    else Wr(t);
  }
  function iy(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? mn(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && iy(t), t = t.sibling;
  }
  function Ir(t, e, n, i, s, u, c) {
    for (var m = !1; e !== null; ) {
      if (e.tag === 5) {
        var T = e.stateNode;
        if (u !== null && Ae < u.length) {
          var D = u[Ae], R = Rc(T);
          (D.view || R.view) && (m = !0);
          var V;
          if (V = (t.flags & 4) === 0)
            if (R.clip) V = !0;
            else {
              V = D.rect;
              var x = R.rect;
              V = V.y !== x.y || V.x !== x.x || V.height !== x.height || V.width !== x.width;
            }
          V && (t.flags |= 4), R.abs ? R = !D.abs : (D = D.rect, R = R.rect, R = D.height !== R.height || D.width !== R.width), R && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && tp(
          T,
          Ae === 0 ? n : n + "_" + Ae,
          s
        ), m && (t.flags & 4) !== 0 || (dn === null && (dn = []), dn.push(
          T,
          Ae === 0 ? i : i + "_" + Ae,
          e.memoizedProps
        )), Ae++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c ? t.flags |= e.flags & 32 : Ir(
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
  function ay(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, i = t.stateNode, s = On(n, i), u = zn(n.default, n.update), c;
        c = t.memoizedState, t.memoizedState = null, i = t;
        var m = t.child;
        Ae = 0, s = Ir(
          i,
          m,
          s,
          s,
          u,
          c,
          !1
        ), (t.flags & 4) !== 0 && s && za(t, n.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && ay(t);
      t = t.sibling;
    }
  }
  var ee = !1, xt = !1, yn = !1, $r = !1, ly = typeof WeakSet == "function" ? WeakSet : Set, ne = null, pn = !1, Ol = !1, cu = !1, tc = !1;
  function CS(t, e, n) {
    if (t = t.containerInfo, Mc = La, t = rd(t), Yo(t)) {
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
            var m = 0, T = -1, D = -1, R = 0, V = 0, x = t, O = null;
            e: for (; ; ) {
              for (var Y; x !== i || u !== 0 && x.nodeType !== 3 || (T = m + u), x !== c || s !== 0 && x.nodeType !== 3 || (D = m + s), x.nodeType === 3 && (m += x.nodeValue.length), (Y = x.firstChild) !== null; )
                O = x, x = Y;
              for (; ; ) {
                if (x === t) break e;
                if (O === i && ++R === u && (T = m), O === c && ++V === s && (D = m), (Y = x.nextSibling) !== null) break;
                x = O, O = x.parentNode;
              }
              x = Y;
            }
            i = T === -1 || D === -1 ? null : { start: T, end: D };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (Dc = { focusedElem: t, selectionRange: i }, La = !1, n = (n & 335544064) === n, ne = e, e = n ? 9270 : 1024; ne !== null; ) {
      if (t = ne, n && (i = t.deletions, i !== null))
        for (u = 0; u < i.length; u++)
          n && kr(i[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        n && $m(t), fu(n);
      else {
        if (t.tag === 22) {
          if (i = t.alternate, t.memoizedState !== null) {
            i !== null && i.memoizedState === null && n && kr(i), fu(n);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            n && $m(t), fu(n);
            continue;
          }
        }
        i = t.child, (t.subtreeFlags & e) !== 0 && i !== null ? (i.return = t, ne = i) : (n && ny(t), fu(n));
      }
    }
    Ve = null;
  }
  function fu(t) {
    for (; ne !== null; ) {
      var e = ne, n = t, i = e.alternate, s = e.flags;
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
              Dt(e, e.return, m);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (i = e.stateNode.containerInfo, n = i.nodeType, n === 9)
              Vc(i);
            else if (n === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Vc(i);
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
          n && i !== null && (n = On(
            i.memoizedProps,
            i.stateNode
          ), s = e.memoizedProps, s = zn(s.default, s.update), s !== "none" && ba(
            i,
            n,
            s,
            i.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((s & 1024) !== 0) throw Error(o(163));
      }
      if (i = e.sibling, i !== null) {
        i.return = e.return, ne = i;
        break;
      }
      ne = e.return;
    }
  }
  function sy(t, e, n) {
    var i = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        gn(t, n), i & 4 && Dl(5, n);
        break;
      case 1:
        if (gn(t, n), i & 4)
          if (t = n.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (c) {
              Dt(n, n.return, c);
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
              Dt(
                n,
                n.return,
                c
              );
            }
          }
        i & 64 && Pm(n), i & 512 && hn(n, n.return);
        break;
      case 3:
        if (gn(t, n), i & 64 && (t = n.updateQueue, t !== null)) {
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
            Bd(t, e);
          } catch (c) {
            Dt(n, n.return, c);
          }
        }
        break;
      case 27:
        e === null && i & 4 && Im(n);
      case 26:
      case 5:
        gn(t, n), e === null && i & 4 && Qr(n), i & 512 && hn(n, n.return);
        break;
      case 12:
        gn(t, n);
        break;
      case 31:
        gn(t, n), i & 4 && cy(t, n);
        break;
      case 13:
        gn(t, n), i & 4 && fy(t, n), i & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = LS.bind(
          null,
          n
        ), TT(t, n))));
        break;
      case 22:
        if (i = n.memoizedState !== null || ee, !i) {
          var u = e !== null && e.memoizedState !== null || xt;
          e = ee, s = xt, ee = i, (xt = u) && !s ? (i = 2, (n.subtreeFlags & 8772) !== 0 && (i |= 1), tn(
            t,
            n,
            i
          )) : gn(t, n), ee = e, xt = s;
        }
        break;
      case 30:
        gn(t, n), i & 512 && hn(n, n.return);
        break;
      case 7:
        i & 512 && hn(n, n.return);
      default:
        gn(t, n);
    }
  }
  function ec(t, e) {
    for (t = t.child; t !== null; )
      uy(t, e), t = t.sibling;
  }
  function uy(t, e) {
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
          Dt(t, t.return, T);
        }
        nc(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, bt = !0;
        } catch (T) {
          Dt(t, t.return, T);
        }
        break;
      case 18:
        try {
          var m = t.stateNode;
          e ? $y(m, !0) : $y(t.stateNode, !1);
        } catch (T) {
          Dt(t, t.return, T);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && ec(t, e);
        break;
      default:
        ec(t, e);
    }
  }
  function nc(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var n = t, i = e;
          switch (n.tag) {
            case 4:
              uy(n, i);
              break t;
            case 22:
              n.memoizedState === null && nc(n, i);
              break t;
            default:
              nc(n, i);
          }
        }
        t = t.sibling;
      }
  }
  function oy(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, oy(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && ps(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ht = null, xe = !1;
  function Ie(t, e, n) {
    for (n = n.child; n !== null; )
      ry(t, e, n), n = n.sibling;
  }
  function ry(t, e, n) {
    if (Oe && typeof Oe.onCommitFiberUnmount == "function")
      try {
        Oe.onCommitFiberUnmount(Wa, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        xt || oe(n, e), Ie(
          t,
          e,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !xt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        xt || oe(n, e), Cl(n);
        var i = Ht, s = xe;
        ci(n.type) && (Ht = n.stateNode, xe = !1), Ie(
          t,
          e,
          n
        ), dp(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ht = i, xe = s;
        break;
      case 5:
        xt || oe(n, e), Cl(n);
      case 6:
        if (n.tag === 6 && Cl(n), i = Ht, s = xe, Ht = null, Ie(
          t,
          e,
          n
        ), Ht = i, xe = s, Ht !== null)
          if (xe)
            try {
              (Ht.nodeType === 9 ? Ht.body : Ht.nodeName === "HTML" ? Ht.ownerDocument.body : Ht).removeChild(n.stateNode), bt = !0;
            } catch (u) {
              Dt(
                n,
                e,
                u
              );
            }
          else
            try {
              Ht.removeChild(n.stateNode), bt = !0;
            } catch (u) {
              Dt(
                n,
                e,
                u
              );
            }
        break;
      case 18:
        Ht !== null && (xe ? (t = Ht, Iy(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          n.stateNode
        ), Ya(t)) : Iy(Ht, n.stateNode));
        break;
      case 4:
        i = Ht, s = xe, Ht = n.stateNode.containerInfo, xe = !0, Ie(
          t,
          e,
          n
        ), Ht = i, xe = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ii(2, n, e), xt || ii(4, n, e), Ie(
          t,
          e,
          n
        );
        break;
      case 1:
        xt || (oe(n, e), i = n.stateNode, typeof i.componentWillUnmount == "function" && Fm(
          n,
          e,
          i
        )), Ie(
          t,
          e,
          n
        );
        break;
      case 21:
        Ie(
          t,
          e,
          n
        );
        break;
      case 22:
        xt = (i = xt) || n.memoizedState !== null, Ie(
          t,
          e,
          n
        ), xt = i;
        break;
      case 30:
        oe(n, e), Ie(
          t,
          e,
          n
        );
        break;
      case 7:
        xt || oe(n, e), Ie(
          t,
          e,
          n
        );
        break;
      default:
        Ie(
          t,
          e,
          n
        );
    }
  }
  function cy(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Ya(t);
      } catch (n) {
        Dt(e, e.return, n);
      }
    }
  }
  function fy(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Ya(t);
      } catch (n) {
        Dt(e, e.return, n);
      }
  }
  function OS(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new ly()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new ly()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function hu(t, e) {
    var n = OS(t);
    e.forEach(function(i) {
      if (!n.has(i)) {
        n.add(i);
        var s = YS.bind(null, t, i);
        i.then(s, s);
      }
    });
  }
  function ge(t, e, n) {
    var i = e.deletions;
    if (i !== null)
      for (var s = 0; s < i.length; s++) {
        var u = i[s], c = t, m = e, T = m;
        t: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (ci(T.type)) {
                Ht = T.stateNode, xe = !1;
                break t;
              }
              break;
            case 5:
              Ht = T.stateNode, xe = !1;
              break t;
            case 3:
            case 4:
              Ht = T.stateNode.containerInfo, xe = !0;
              break t;
          }
          T = T.return;
        }
        if (Ht === null) throw Error(o(160));
        ry(c, m, u), Ht = null, xe = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        hy(e, t, n), e = e.sibling;
  }
  var $e = null;
  function hy(t, e, n) {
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
        ge(e, t, n), ve(t), s & 4 && (ii(3, t, t.return), Dl(3, t), ii(5, t, t.return));
        break;
      case 1:
        ge(e, t, n), ve(t), s & 512 && (xt || i === null || oe(i, i.return)), s & 64 && ee && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
        break;
      case 26:
        if (u = $e, ge(e, t, n), ve(t), s & 512 && (xt || i === null || oe(i, i.return)), s & 4)
          if (s = i !== null ? i.memoizedState : null, n = t.memoizedState, i === null)
            if (n === null)
              if (t.stateNode === null)
                if (ee)
                  t.stateNode = Fy(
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
                        i = s.getElementsByTagName("title")[0], (!i || i[tl] || i[ae] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = s.createElement(e), s.head.insertBefore(
                          i,
                          s.querySelector("head > title")
                        )), re(i, e, n), i[ae] = t, $t(i), e = i;
                        break t;
                      case "link":
                        if (u = Sp(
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
                        i = s.createElement(e), re(i, e, n), s.head.appendChild(i);
                        break;
                      case "meta":
                        if (u = Sp(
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
                        i = s.createElement(e), re(i, e, n), s.head.appendChild(i);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    i[ae] = t, $t(i), e = i;
                  }
                  t.stateNode = e;
                }
              else
                ee || Yc(u, t.type, t.stateNode);
            else
              t.stateNode = vp(
                u,
                n,
                t.memoizedProps
              );
          else
            s !== n ? (s === null ? (e = i.stateNode, e === null || xt || e.parentNode.removeChild(e)) : s.count--, n === null ? ee || Yc(u, t.type, t.stateNode) : vp(u, n, t.memoizedProps)) : n === null && t.stateNode !== null && Zr(
              t,
              t.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        ge(e, t, n), ve(t), s & 512 && (xt || i === null || oe(i, i.return)), i !== null && s & 4 && Zr(
          t,
          t.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (u = yn, yn = !1, ge(e, t, n), yn = u, ve(t), s & 512 && (xt || i === null || oe(i, i.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            ia(e, ""), bt = !0;
          } catch (R) {
            Dt(t, t.return, R);
          }
        }
        s & 4 && t.stateNode != null && (e = t.memoizedProps, Zr(
          t,
          e,
          i !== null ? i.memoizedProps : e
        )), s & 1024 && ($r = !0);
        break;
      case 6:
        if (ge(e, t, n), ve(t), s & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, n = t.stateNode;
          try {
            n.nodeValue = e, bt = !0;
          } catch (R) {
            Dt(t, t.return, R);
          }
        }
        break;
      case 3:
        if (bt = !1, Cu = null, u = $e, $e = Bl(e.containerInfo), ge(e, t, n), $e = u, ve(t), s & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            Ya(e.containerInfo);
          } catch (R) {
            Dt(t, t.return, R);
          }
        $r && ($r = !1, dy(t)), bt = !1;
        break;
      case 4:
        s = yn, yn = ee, i = Vh(), u = $e, $e = Bl(
          t.stateNode.containerInfo
        ), ge(e, t, n), ve(t), $e = u, bt && Ol && (cu = !0), bt = i, yn = s;
        break;
      case 12:
        ge(e, t, n), ve(t);
        break;
      case 31:
        ge(e, t, n), ve(t), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, hu(t, e)));
        break;
      case 13:
        ge(e, t, n), ve(t), t.child.flags & 8192 && t.memoizedState !== null != (i !== null && i.memoizedState !== null) && (yu = Ce()), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, hu(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, c = i !== null && i.memoizedState !== null;
        var m = ee, T = xt, D = yn;
        ee = m || u, yn = D || u, xt = T || c, ge(e, t, n), xt = T, yn = D, ee = m, ve(t), s & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || i === null || c || ee || xt || (e = c || xt, n = ee, i = xt, ee = u || ee, xt = e, ai(t, 2), ee = n, xt = i), !u && yn || ec(t, u)), s & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, hu(t, n))));
        break;
      case 19:
        ge(e, t, n), ve(t), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, hu(t, e)));
        break;
      case 30:
        s & 512 && (xt || i === null || oe(i, i.return)), s = Vh(), u = Ol, c = (n & 335544064) === n, m = t.memoizedProps, Ol = c && zn(
          m.default,
          m.update
        ) !== "none", ge(e, t, n), ve(t), c && i !== null && bt && (t.flags |= 4), Ol = u, bt = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (xt || i === null || oe(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = t);
      default:
        ge(e, t, n), ve(t);
    }
  }
  function ve(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, i = t.return; i !== null; ) {
          if (Wm(i)) {
            n = i;
            break;
          }
          i = i.return;
        }
        i = null;
        for (var s = t.return; s !== null; ) {
          if (Xr(s)) {
            var u = s.stateNode;
            i === null ? i = [u] : i.push(u);
          }
          if (Gr(s)) break;
          s = s.return;
        }
        var c = i;
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var m = n.stateNode, T = Kr(t);
            su(
              t,
              T,
              m,
              c
            );
            break;
          case 5:
            var D = n.stateNode;
            n.flags & 32 && (ia(D, ""), n.flags &= -33);
            var R = Kr(t);
            su(
              t,
              R,
              D,
              c
            );
            break;
          case 3:
          case 4:
            var V = n.stateNode.containerInfo, x = Kr(t);
            Jr(
              t,
              x,
              V,
              c
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (O) {
        Dt(t, t.return, O);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function dy(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        dy(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, La = !0, e.reset(), La = !1), t = t.sibling;
      }
  }
  function Ea(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        my(e, t), e = e.sibling;
    else ay(e);
  }
  function my(t, e) {
    var n = t.alternate;
    if (n === null) Pr(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (tc = pn = !1, ty(), Ea(e, t), !pn && !cu) {
            if (t = dn, t !== null)
              for (var i = 0; i < t.length; i += 3) {
                n = t[i];
                var s = t[i + 1];
                ep(n, t[i + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), tc = !0;
          }
          dn = null;
          break;
        case 5:
          Ea(e, t);
          break;
        case 4:
          i = pn, pn = !1, Ea(e, t), pn && (cu = !0), pn = i;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? Pr(t, !1) : Ea(e, t));
          break;
        case 30:
          i = pn, s = ty(), pn = !1, Ea(e, t), pn && (t.flags |= 4);
          var u = t.memoizedProps, c = t.stateNode;
          e = On(u, c), c = On(n.memoizedProps, c);
          var m = zn(u.default, u.update);
          m === "none" ? e = !1 : (u = n.memoizedState, n.memoizedState = null, n = t.child, Ae = 0, e = Ir(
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
          ), dn = s) : s !== null && (s.push.apply(s, dn), dn = s), pn = (t.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          Ea(e, t);
      }
  }
  function gn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        sy(t, e.alternate, e), e = e.sibling;
  }
  function ai(t, e) {
    for (t = t.child; t !== null; ) {
      var n = t, i = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ii(4, n, n.return), ai(
            n,
            i
          );
          break;
        case 1:
          oe(n, n.return);
          var s = n.stateNode;
          typeof s.componentWillUnmount == "function" && Fm(
            n,
            n.return,
            s
          ), ai(
            n,
            i
          );
          break;
        case 27:
          (i & 2) !== 0 && dp(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          oe(n, n.return), n.tag !== 5 && n.tag !== 27 || Cl(n), ai(
            n,
            i
          );
          break;
        case 6:
          Cl(n);
          break;
        case 26:
          oe(n, n.return), s = n.stateNode, n.memoizedState !== null || s === null || xt || s.parentNode.removeChild(s), ai(
            n,
            i
          );
          break;
        case 22:
          n.memoizedState === null && ai(
            n,
            i
          );
          break;
        case 30:
          oe(n, n.return), ai(
            n,
            i
          );
          break;
        case 7:
          oe(n, n.return);
        default:
          ai(
            n,
            i
          );
      }
      t = t.sibling;
    }
  }
  function tn(t, e, n) {
    for (n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child; e !== null; ) {
      var i = e.alternate, s = t, u = e, c = u.flags, m = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          tn(
            s,
            u,
            n
          ), Dl(4, u);
          break;
        case 1:
          if (tn(
            s,
            u,
            n
          ), i = u, s = i.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (R) {
              Dt(i, i.return, R);
            }
          if (i = u, s = i.updateQueue, s !== null) {
            var T = i.stateNode;
            try {
              var D = s.shared.hiddenCallbacks;
              if (D !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < D.length; s++)
                  Ud(D[s], T);
            } catch (R) {
              Dt(i, i.return, R);
            }
          }
          m && c & 64 && Pm(u), hn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && Im(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || km(u), tn(
            s,
            u,
            n
          ), m && i === null && c & 4 && Qr(u), hn(u, u.return);
          break;
        case 6:
          km(u);
          break;
        case 26:
          T = u.stateNode, u.memoizedState !== null || T === null || ee || Yc(
            Bl(T.ownerDocument),
            u.type,
            T
          ), tn(
            s,
            u,
            n
          ), m && i === null && c & 4 && Qr(u), hn(u, u.return);
          break;
        case 12:
          tn(
            s,
            u,
            n
          );
          break;
        case 31:
          tn(
            s,
            u,
            n
          ), m && c & 4 && cy(s, u);
          break;
        case 13:
          tn(
            s,
            u,
            n
          ), m && c & 4 && fy(s, u);
          break;
        case 22:
          u.memoizedState === null && tn(
            s,
            u,
            n
          ), hn(u, u.return);
          break;
        case 30:
          tn(
            s,
            u,
            n
          ), hn(u, u.return);
          break;
        case 7:
          hn(u, u.return);
        default:
          tn(
            s,
            u,
            n
          );
      }
      e = e.sibling;
    }
  }
  function ic(t, e) {
    var n = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && dl(n));
  }
  function ac(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && dl(t));
  }
  function Ze(t, e, n, i) {
    var s = (n & 335544064) === n;
    if (e.subtreeFlags & (s ? 10262 : 10256))
      for (e = e.child; e !== null; )
        yy(
          t,
          e,
          n,
          i
        ), e = e.sibling;
    else s && iy(e);
  }
  function yy(t, e, n, i) {
    var s = (n & 335544064) === n;
    s && e.alternate === null && e.return !== null && e.return.alternate !== null && ru(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ze(
          t,
          e,
          n,
          i
        ), u & 2048 && Dl(9, e);
        break;
      case 1:
        Ze(
          t,
          e,
          n,
          i
        );
        break;
      case 3:
        Ze(
          t,
          e,
          n,
          i
        ), s && tc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && dl(u)));
        break;
      case 12:
        if (u & 2048) {
          Ze(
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
          } catch (D) {
            Dt(e, e.return, D);
          }
        } else
          Ze(
            t,
            e,
            n,
            i
          );
        break;
      case 31:
        Ze(
          t,
          e,
          n,
          i
        );
        break;
      case 13:
        Ze(
          t,
          e,
          n,
          i
        );
        break;
      case 23:
        break;
      case 22:
        c = e.stateNode, m = e.alternate, e.memoizedState !== null ? (s && m !== null && m.memoizedState === null && ru(m), c._visibility & 2 ? Ze(
          t,
          e,
          n,
          i
        ) : zl(
          t,
          e
        )) : (s && m !== null && m.memoizedState !== null && ru(e), c._visibility & 2 ? Ze(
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
        ))), u & 2048 && ic(m, e);
        break;
      case 24:
        Ze(
          t,
          e,
          n,
          i
        ), u & 2048 && ac(e.alternate, e);
        break;
      case 30:
        s && (u = e.alternate, u !== null && (mn(u.child, !0), mn(e.child, !0))), Ze(
          t,
          e,
          n,
          i
        );
        break;
      default:
        Ze(
          t,
          e,
          n,
          i
        );
    }
  }
  function Aa(t, e, n, i, s) {
    for (s = s && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, c = e, m = n, T = i, D = c.flags;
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
          ), Dl(8, c);
          break;
        case 23:
          break;
        case 22:
          var R = c.stateNode;
          c.memoizedState !== null ? R._visibility & 2 ? Aa(
            u,
            c,
            m,
            T,
            s
          ) : zl(
            u,
            c
          ) : (R._visibility |= 2, Aa(
            u,
            c,
            m,
            T,
            s
          )), s && D & 2048 && ic(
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
          ), s && D & 2048 && ac(c.alternate, c);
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
            zl(n, i), s & 2048 && ic(
              i.alternate,
              i
            );
            break;
          case 24:
            zl(n, i), s & 2048 && ac(i.alternate, i);
            break;
          default:
            zl(n, i);
        }
        e = e.sibling;
      }
  }
  var Li = 8192;
  function Yi(t, e, n) {
    if (t.subtreeFlags & Li)
      for (t = t.child; t !== null; )
        py(
          t,
          e,
          n
        ), t = t.sibling;
  }
  function py(t, e, n) {
    switch (t.tag) {
      case 26:
        Yi(
          t,
          e,
          n
        ), t.flags & Li && (t.memoizedState !== null ? jT(
          n,
          $e,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Ap(n, t)));
        break;
      case 5:
        Yi(
          t,
          e,
          n
        ), t.flags & Li && (t = t.stateNode, (e & 335544128) === e && Ap(n, t));
        break;
      case 3:
      case 4:
        var i = $e;
        $e = Bl(t.stateNode.containerInfo), Yi(
          t,
          e,
          n
        ), $e = i;
        break;
      case 22:
        t.memoizedState === null && (i = t.alternate, i !== null && i.memoizedState !== null ? (i = Li, Li = 16777216, Yi(
          t,
          e,
          n
        ), Li = i) : Yi(
          t,
          e,
          n
        ));
        break;
      case 30:
        if ((t.flags & Li) !== 0 && (i = t.memoizedProps.name, i != null && i !== "auto")) {
          var s = t.stateNode;
          s.paired = null, Ve === null && (Ve = /* @__PURE__ */ new Map()), Ve.set(i, s);
        }
        Yi(
          t,
          e,
          n
        );
        break;
      default:
        Yi(
          t,
          e,
          n
        );
    }
  }
  function gy(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function Rl(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var i = e[n];
          ne = i, Sy(
            i,
            t
          );
        }
      gy(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        vy(t), t = t.sibling;
  }
  function vy(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Rl(t), t.flags & 2048 && ii(9, t, t.return);
        break;
      case 3:
        Rl(t);
        break;
      case 12:
        Rl(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, du(t)) : Rl(t);
        break;
      default:
        Rl(t);
    }
  }
  function du(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var i = e[n];
          ne = i, Sy(
            i,
            t
          );
        }
      gy(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          ii(8, e, e.return), du(e);
          break;
        case 22:
          n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, du(e));
          break;
        default:
          du(e);
      }
      t = t.sibling;
    }
  }
  function Sy(t, e) {
    for (; ne !== null; ) {
      var n = ne;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          ii(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var i = n.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          dl(n.memoizedState.cache);
      }
      if (i = n.child, i !== null) i.return = n, ne = i;
      else
        t: for (n = t; ne !== null; ) {
          i = ne;
          var s = i.sibling, u = i.return;
          if (oy(i), i === n) {
            ne = null;
            break t;
          }
          if (s !== null) {
            s.return = u, ne = s;
            break t;
          }
          ne = u;
        }
    }
  }
  var zS = {
    getCacheForType: function(t) {
      var e = le(Qt), n = e.data.get(t);
      return n === void 0 && (n = t(), e.data.set(t, n)), n;
    },
    cacheSignal: function() {
      return le(Qt).controller.signal;
    }
  }, RS = typeof WeakMap == "function" ? WeakMap : Map, At = 0, _t = null, dt = null, yt = 0, Mt = 0, je = null, li = !1, xa = !1, lc = !1, Hn = 0, qt = 0, si = 0, qi = 0, mu = 0, we = 0, Ma = 0, Nl = null, Me = null, sc = !1, yu = 0, Ty = 0, pu = 1 / 0, gu = null, ui = null, Lt = 0, en = null, Gi = null, vn = 0, uc = 0, oc = null, by = null, Da = null, Ca = null, Oa = null, _l = 0, vu = null;
  function Ue() {
    return (At & 2) !== 0 && yt !== 0 ? yt & -yt : W.T !== null ? vc() : xh();
  }
  function Ey() {
    if (we === 0)
      if ((yt & 536870912) === 0 || ct) {
        var t = hs;
        hs <<= 1, (hs & 3932160) === 0 && (hs = 262144), we = t;
      } else we = 536870912;
    return t = se.current, t !== null && (t.flags |= 32), we;
  }
  function za(t, e) {
    if (e != null) {
      var n = t.stateNode, i = n.ref;
      i === null && (i = n.ref = np(
        On(t.memoizedProps, n)
      )), Ca === null && (Ca = []), Ca.push(e.bind(null, i));
    }
  }
  function De(t, e, n) {
    (t === _t && (Mt === 2 || Mt === 9) || t.cancelPendingCommit !== null) && (Ra(t, 0), oi(
      t,
      yt,
      we,
      !1
    )), $a(t, n), ((At & 2) === 0 || t !== _t) && (t === _t && ((At & 2) === 0 && (qi |= n), qt === 4 && oi(
      t,
      yt,
      we,
      !1
    )), Sn(t));
  }
  function Ay(t, e, n) {
    if ((At & 6) !== 0) throw Error(o(327));
    var i = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Ia(t, e), s = i ? VS(t, e) : cc(t, e, !0), u = i;
    do {
      if (s === 0) {
        xa && !i && oi(t, e, 0, !1);
        break;
      } else {
        if (n = t.current.alternate, u && !NS(n)) {
          s = cc(t, e, !1), u = !1;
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
              s = Nl;
              var T = m.current.memoizedState.isDehydrated;
              if (T && (Ra(m, c).flags |= 256), c = cc(
                m,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (lc && !T) {
                  m.errorRecoveryDisabledLanes |= u, qi |= u, s = 4;
                  break t;
                }
                u = Me, Me = s, u !== null && (Me === null ? Me = u : Me.push.apply(
                  Me,
                  u
                ));
              }
              s = c;
            }
            if (u = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          Ra(t, 0), oi(t, e, 0, !0);
          break;
        }
        t: {
          switch (i = t, u = s, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              oi(
                i,
                e,
                we,
                !li
              );
              break t;
            case 2:
              Me = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (s = yu + 300 - Ce(), 10 < s)) {
            if (oi(
              i,
              e,
              we,
              !li
            ), ms(i, 0, !0) !== 0) break t;
            vn = e, i.timeoutHandle = zc(
              xy.bind(
                null,
                i,
                n,
                Me,
                gu,
                sc,
                e,
                we,
                qi,
                Ma,
                li,
                u,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break t;
          }
          xy(
            i,
            n,
            Me,
            gu,
            sc,
            e,
            we,
            qi,
            Ma,
            li,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Sn(t);
  }
  function xy(t, e, n, i, s, u, c, m, T, D, R, V, x, O) {
    t.timeoutHandle = -1;
    var Y = e.subtreeFlags, P = (u & 335544064) === u;
    if (V = null, (P || Y & 8192 || (Y & 16785408) === 16785408) && (V = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: rn
    }, Ve = null, py(
      e,
      u,
      V
    ), P && (Y = V, P = t.containerInfo, P = (P.nodeType === 9 ? P : P.ownerDocument).__reactViewTransition, P != null && (Y.count++, Y.waitingForViewTransition = !0, Y = Yl.bind(Y), P.finished.then(Y, Y))), Y = (u & 62914560) === u ? yu - Ce() : (u & 4194048) === u ? Ty - Ce() : 0, Y = wT(
      V,
      Y
    ), Y !== null)) {
      vn = u, t.cancelPendingCommit = Y(
        _y.bind(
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
          D,
          R,
          V,
          null,
          x,
          O
        )
      ), oi(t, u, c, !D);
      return;
    }
    _y(
      t,
      e,
      u,
      n,
      i,
      s,
      c,
      m,
      T,
      D,
      R,
      V
    );
  }
  function NS(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var i = 0; i < n.length; i++) {
          var s = n[i], u = s.getSnapshot;
          s = s.value;
          try {
            if (!Ne(u(), s)) return !1;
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
  function oi(t, e, n, i) {
    e = Sh(t, e), e &= ~mu, e &= ~qi, t.suspendedLanes |= e, t.pingedLanes &= ~e, i && (t.warmLanes |= e), i = t.expirationTimes;
    for (var s = e; 0 < s; ) {
      var u = 31 - ze(s), c = 1 << u;
      i[u] = -1, s &= ~c;
    }
    n !== 0 && bh(t, n, e);
  }
  function Su() {
    return (At & 6) === 0 ? (Vl(0), !1) : !0;
  }
  function rc() {
    if (dt !== null) {
      if (Mt === 0)
        var t = dt.return;
      else
        t = dt, _n = zi = null, gr(t), pa = null, pl = 0, t = dt;
      for (; t !== null; )
        Jm(t.alternate, t), t = t.return;
      dt = null;
    }
  }
  function Ra(t, e) {
    var n = t.timeoutHandle;
    return n !== -1 && (t.timeoutHandle = -1, eT(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), vn = 0, rc(), _t = t, dt = n = Rn(t.current, null), yt = e, Mt = 0, je = null, li = !1, xa = Ia(t, e), lc = !1, Ma = we = mu = qi = si = qt = 0, Me = Nl = null, sc = !1, Hn = Sh(t, e), Cs(), n;
  }
  function My(t, e) {
    ut = null, W.H = Is, e === ya || e === Hs ? (e = _d(), Mt = 3) : e === ar ? (e = _d(), Mt = 4) : Mt = e === _r ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, je = e, dt === null && (qt = 1, $s(
      t,
      qe(e, t.current)
    ));
  }
  function Dy() {
    var t = se.current;
    return t === null ? !0 : (yt & 4194048) === yt ? me === null : (yt & 62914560) === yt || (yt & 536870912) !== 0 ? t === me : !1;
  }
  function Cy() {
    var t = W.H;
    return W.H = Is, t === null ? Is : t;
  }
  function Oy() {
    var t = W.A;
    return W.A = zS, t;
  }
  function Tu() {
    qt = 4, li || (yt & 4194048) !== yt && se.current !== null || (xa = !0), (si & 134217727) === 0 && (qi & 134217727) === 0 || _t === null || oi(
      _t,
      yt,
      we,
      !1
    );
  }
  function cc(t, e, n) {
    var i = At;
    At |= 2;
    var s = Cy(), u = Oy();
    (_t !== t || yt !== e) && (gu = null, Ra(t, e)), e = !1;
    var c = qt;
    t: do
      try {
        if (Mt !== 0 && dt !== null) {
          var m = dt, T = je;
          switch (Mt) {
            case 8:
              rc(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              se.current === null && (e = !0);
              var D = Mt;
              if (Mt = 0, je = null, Na(t, m, T, D), n && xa) {
                c = 0;
                break t;
              }
              break;
            default:
              D = Mt, Mt = 0, je = null, Na(t, m, T, D);
          }
        }
        _S(), c = qt;
        break;
      } catch (R) {
        My(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, _n = zi = null, At = i, W.H = s, W.A = u, dt === null && (_t = null, yt = 0, Cs()), c;
  }
  function _S() {
    for (; dt !== null; ) zy(dt);
  }
  function VS(t, e) {
    var n = At;
    At |= 2;
    var i = Cy(), s = Oy();
    _t !== t || yt !== e ? (gu = null, pu = Ce() + 500, Ra(t, e)) : xa = Ia(
      t,
      e
    );
    t: do
      try {
        if (Mt !== 0 && dt !== null) {
          e = dt;
          var u = je;
          e: switch (Mt) {
            case 1:
              Mt = 0, je = null, Na(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Rd(u)) {
                Mt = 0, je = null, Ry(e);
                break;
              }
              e = function() {
                Mt !== 2 && Mt !== 9 || _t !== t || (Mt = 7), Sn(t);
              }, u.then(e, e);
              break t;
            case 3:
              Mt = 7;
              break t;
            case 4:
              Mt = 5;
              break t;
            case 7:
              Rd(u) ? (Mt = 0, je = null, Ry(e)) : (Mt = 0, je = null, Na(t, e, u, 7));
              break;
            case 5:
              var c = null;
              switch (dt.tag) {
                case 26:
                  c = dt.memoizedState;
                case 5:
                case 27:
                  var m = dt;
                  if (c ? bp(c) : m.stateNode.complete) {
                    Mt = 0, je = null;
                    var T = m.sibling;
                    if (T !== null) dt = T;
                    else {
                      var D = m.return;
                      D !== null ? (dt = D, bu(D)) : dt = null;
                    }
                    break e;
                  }
              }
              Mt = 0, je = null, Na(t, e, u, 5);
              break;
            case 6:
              Mt = 0, je = null, Na(t, e, u, 6);
              break;
            case 8:
              rc(), qt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        jS();
        break;
      } catch (R) {
        My(t, R);
      }
    while (!0);
    return _n = zi = null, W.H = i, W.A = s, At = n, dt !== null ? 0 : (_t = null, yt = 0, Cs(), qt);
  }
  function jS() {
    for (; dt !== null && !W0(); )
      zy(dt);
  }
  function zy(t) {
    var e = Zm(t.alternate, t, Hn);
    t.memoizedProps = t.pendingProps, e === null ? bu(t) : dt = e;
  }
  function Ry(t) {
    var e = t, n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Hm(
          n,
          e,
          e.pendingProps,
          e.type,
          void 0,
          yt
        );
        break;
      case 11:
        e = Hm(
          n,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          yt
        );
        break;
      case 5:
        gr(e);
        var i = e;
        i === te && (ct ? (Vs(i), i.tag === 5 && i.stateNode != null && (Ut = i.stateNode)) : (Vs(i), ct = !0));
      default:
        Jm(n, e), e = dt = Sd(e, Hn), e = Zm(n, e, Hn);
    }
    t.memoizedProps = t.pendingProps, e === null ? bu(t) : dt = e;
  }
  function Na(t, e, n, i) {
    _n = zi = null, gr(e), pa = null, pl = 0;
    var s = e.return;
    try {
      if (bS(
        t,
        s,
        e,
        n,
        yt
      )) {
        qt = 1, $s(
          t,
          qe(n, t.current)
        ), dt = null;
        return;
      }
    } catch (u) {
      if (s !== null) throw dt = s, u;
      qt = 1, $s(
        t,
        qe(n, t.current)
      ), dt = null;
      return;
    }
    e.flags & 32768 ? (ct || i === 1 ? t = !0 : xa || (yt & 536870912) !== 0 ? t = !1 : (li = t = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = se.current, i !== null && i.tag === 13 && (i.flags |= 16384))), Ny(e, t)) : bu(e);
  }
  function bu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Ny(
          e,
          li
        );
        return;
      }
      t = e.return;
      var n = MS(
        e.alternate,
        e,
        Hn
      );
      if (n !== null) {
        dt = n;
        return;
      }
      if (e = e.sibling, e !== null) {
        dt = e;
        return;
      }
      dt = e = t;
    } while (e !== null);
    qt === 0 && (qt = 5);
  }
  function Ny(t, e) {
    do {
      var n = DS(t.alternate, t);
      if (n !== null) {
        n.flags &= 32767, dt = n;
        return;
      }
      if (n = t.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !e && (t = t.sibling, t !== null)) {
        dt = t;
        return;
      }
      dt = t = n;
    } while (t !== null);
    qt = 6, dt = null;
  }
  function _y(t, e, n, i, s, u, c, m, T, D, R, V) {
    t.cancelPendingCommit = null;
    do
      Eu();
    while (Lt !== 0);
    if ((At & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === _t && (dt = _t = null, yt = 0), Gi = e, en = t, vn = n, oc = s, by = i, wS(
        t,
        e,
        n,
        c,
        m,
        T,
        V
      );
    }
  }
  function wS(t, e, n, i, s, u, c) {
    var m = e.lanes | e.childLanes;
    if (uc = m, m |= Zo, u1(
      t,
      n,
      m,
      i,
      s,
      u
    ), Ca = null, (n & 335544064) === n ? (Oa = rS(t), i = 10262) : (Oa = null, i = 10256), (e.subtreeFlags & i) !== 0 || (e.flags & i) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, qS(cs, function() {
      return mc(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), uu = !1, i = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || i) {
      i = W.T, W.T = null, s = lt.p, lt.p = 2, u = At, At |= 4;
      try {
        CS(t, e, n);
      } finally {
        At = u, lt.p = s, W.T = i;
      }
    }
    Lt = 1, uu ? Da = uT(
      c,
      t.containerInfo,
      Oa,
      fc,
      hc,
      BS,
      dc,
      mc,
      US
    ) : (fc(), hc(), dc());
  }
  function US(t) {
    if (Lt !== 0) {
      var e = en.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function BS() {
    Lt === 3 && (Lt = 0, my(Gi, en), Lt = 4);
  }
  function fc() {
    if (Lt === 1) {
      Lt = 0;
      var t = en, e = Gi, n = vn, i = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || i) {
        i = W.T, W.T = null;
        var s = lt.p;
        lt.p = 2;
        var u = At;
        At |= 4;
        try {
          Ol = cu = !1, hy(e, t, n), n = Dc;
          var c = rd(t.containerInfo), m = n.focusedElem, T = n.selectionRange;
          if (c !== m && m && m.ownerDocument && od(
            m.ownerDocument.documentElement,
            m
          )) {
            if (T !== null && Yo(m)) {
              var D = T.start, R = T.end;
              if (R === void 0 && (R = D), "selectionStart" in m)
                m.selectionStart = D, m.selectionEnd = Math.min(
                  R,
                  m.value.length
                );
              else {
                var V = m.ownerDocument || document, x = V && V.defaultView || window;
                if (x.getSelection) {
                  var O = x.getSelection(), Y = m.textContent.length, P = Math.min(T.start, Y), ot = T.end === void 0 ? P : Math.min(T.end, Y);
                  !O.extend && P > ot && (c = ot, ot = P, P = c);
                  var M = ud(
                    m,
                    P
                  ), E = ud(
                    m,
                    ot
                  );
                  if (M && E && (O.rangeCount !== 1 || O.anchorNode !== M.node || O.anchorOffset !== M.offset || O.focusNode !== E.node || O.focusOffset !== E.offset)) {
                    var C = V.createRange();
                    C.setStart(M.node, M.offset), O.removeAllRanges(), P > ot ? (O.addRange(C), O.extend(E.node, E.offset)) : (C.setEnd(E.node, E.offset), O.addRange(C));
                  }
                }
              }
            }
            for (V = [], O = m; O = O.parentNode; )
              O.nodeType === 1 && V.push({
                element: O,
                left: O.scrollLeft,
                top: O.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < V.length; m++) {
              var _ = V[m];
              _.element.scrollLeft = _.left, _.element.scrollTop = _.top;
            }
          }
          La = !!Mc, Dc = Mc = null;
        } finally {
          At = u, lt.p = s, W.T = i;
        }
      }
      t.current = e, Lt = 2;
    }
  }
  function hc() {
    if (Lt === 2) {
      Lt = 0;
      var t = en, e = Gi, n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        n = W.T, W.T = null;
        var i = lt.p;
        lt.p = 2;
        var s = At;
        At |= 4;
        try {
          sy(t, e.alternate, e);
        } finally {
          At = s, lt.p = i, W.T = n;
        }
      }
      Lt = 3;
    }
  }
  function dc() {
    if (Lt === 4 || Lt === 3) {
      Lt = 0;
      var t = Da;
      Da = null, I0();
      var e = en, n = Gi, i = vn, s = by, u = (i & 335544064) === i ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? Lt = 5 : (Lt = 0, Gi = en = null, Vy(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (ui = null), Eo(i), n = n.stateNode, Oe && typeof Oe.onCommitFiberRoot == "function")
        try {
          Oe.onCommitFiberRoot(
            Wa,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        n = W.T, u = lt.p, lt.p = 2, W.T = null;
        try {
          for (var c = e.onRecoverableError, m = 0; m < s.length; m++) {
            var T = s[m];
            c(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          W.T = n, lt.p = u;
        }
      }
      if (s = Ca, c = Oa, Oa = null, s !== null && (Ca = null, c === null && (c = []), t !== null))
        for (T = 0; T < s.length; T++)
          n = (0, s[T])(
            c
          ), n !== void 0 && t.finished.finally(n);
      (vn & 3) !== 0 && Eu(), Sn(e), u = e.pendingLanes, (i & 261930) !== 0 && (u & 42) !== 0 ? e === vu ? _l++ : (_l = 0, vu = e) : (_l = 0, vu = null), Vl(0);
    }
  }
  function Vy(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, dl(e)));
  }
  function Eu() {
    return Da !== null && (Da.skipTransition(), Da = null), fc(), hc(), dc(), mc();
  }
  function mc() {
    if (Lt !== 5) return !1;
    var t = en, e = uc;
    uc = 0;
    var n = Eo(vn), i = W.T, s = lt.p;
    try {
      lt.p = 32 > n ? 32 : n, W.T = null, n = oc, oc = null;
      var u = en, c = vn;
      if (Lt = 0, Gi = en = null, vn = 0, (At & 6) !== 0) throw Error(o(331));
      var m = At;
      if (At |= 4, vy(u.current), yy(
        u,
        u.current,
        c,
        n
      ), At = m, Vl(0, !1), Oe && typeof Oe.onPostCommitFiberRoot == "function")
        try {
          Oe.onPostCommitFiberRoot(Wa, u);
        } catch {
        }
      return !0;
    } finally {
      lt.p = s, W.T = i, Vy(t, e);
    }
  }
  function jy(t, e, n) {
    e = qe(n, e), e = Nr(t.stateNode, e, 2), t = $n(t, e, 2), t !== null && ($a(t, 2), Sn(t));
  }
  function Dt(t, e, n) {
    if (t.tag === 3)
      jy(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          jy(
            e,
            t,
            n
          );
          break;
        } else if (e.tag === 1) {
          var i = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (ui === null || !ui.has(i))) {
            t = qe(n, t), n = Rm(2), i = $n(e, n, 2), i !== null && (Nm(
              n,
              i,
              e,
              t
            ), $a(i, 2), Sn(i));
            break;
          }
        }
        e = e.return;
      }
  }
  function yc(t, e, n) {
    var i = t.pingCache;
    if (i === null) {
      i = t.pingCache = new RS();
      var s = /* @__PURE__ */ new Set();
      i.set(e, s);
    } else
      s = i.get(e), s === void 0 && (s = /* @__PURE__ */ new Set(), i.set(e, s));
    s.has(n) || (lc = !0, s.add(n), t = HS.bind(null, t, e, n), e.then(t, t));
  }
  function HS(t, e, n) {
    var i = t.pingCache;
    i !== null && i.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, _t === t && (yt & n) === n && ((qt === 4 || qt === 3 && (yt & 62914560) === yt && 300 > Ce() - yu) && (At & 2) === 0 ? Ra(t, 0) : mu |= n, Ma === yt && (Ma = 0)), Sn(t);
  }
  function wy(t, e) {
    e === 0 && (e = Th()), t = Di(t, e), t !== null && ($a(t, e), Sn(t));
  }
  function LS(t) {
    var e = t.memoizedState, n = 0;
    e !== null && (n = e.retryLane), wy(t, n);
  }
  function YS(t, e) {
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
        throw Error(o(314));
    }
    i !== null && i.delete(e), wy(t, n);
  }
  function qS(t, e) {
    return vo(t, e);
  }
  var _a = null, Va = null, pc = !1, Au = !1, gc = !1, ri = 0;
  function Sn(t) {
    t !== Va && t.next === null && (Va === null ? _a = Va = t : Va = Va.next = t), Au = !0, pc || (pc = !0, XS());
  }
  function Vl(t, e) {
    if (!gc && Au) {
      gc = !0;
      do
        for (var n = !1, i = _a; i !== null; ) {
          if (t !== 0) {
            var s = i.pendingLanes;
            if (s === 0) var u = 0;
            else {
              var c = i.suspendedLanes, m = i.pingedLanes;
              u = (1 << 31 - ze(42 | t) + 1) - 1, u &= s & ~(c & ~m), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, Ly(i, u));
          } else
            u = yt, u = ms(
              i,
              i === _t ? u : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (u & 3) === 0 || Ia(i, u) || (n = !0, Ly(i, u));
          i = i.next;
        }
      while (n);
      gc = !1;
    }
  }
  function GS() {
    Uy();
  }
  function Uy() {
    Au = pc = !1;
    var t = 0;
    ri !== 0 && tT() && (t = ri);
    for (var e = Ce(), n = null, i = _a; i !== null; ) {
      var s = i.next, u = By(i, e);
      u === 0 ? (i.next = null, n === null ? _a = s : n.next = s, s === null && (Va = n)) : (n = i, (t !== 0 || (u & 3) !== 0) && (Au = !0)), i = s;
    }
    Lt !== 0 && Lt !== 5 || Vl(t), ri !== 0 && (ri = 0);
  }
  function By(t, e) {
    for (var n = t.suspendedLanes, i = t.pingedLanes, s = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - ze(u), m = 1 << c, T = s[c];
      T === -1 ? ((m & n) === 0 || (m & i) !== 0) && (s[c] = s1(m, e)) : T <= e && (t.expiredLanes |= m), u &= ~m;
    }
    if (e = _t, n = yt, n = ms(
      t,
      t === e ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), i = t.callbackNode, n === 0 || t === e && (Mt === 2 || Mt === 9) || t.cancelPendingCommit !== null)
      return i !== null && i !== null && So(i), t.callbackNode = null, t.callbackPriority = 0;
    if ((n & 3) === 0 || Ia(t, n)) {
      if (e = n & -n, e === t.callbackPriority) return e;
      switch (i !== null && So(i), Eo(n)) {
        case 2:
        case 8:
          n = gh;
          break;
        case 32:
          n = cs;
          break;
        case 268435456:
          n = vh;
          break;
        default:
          n = cs;
      }
      return i = Hy.bind(null, t), n = vo(n, i), t.callbackPriority = e, t.callbackNode = n, e;
    }
    return i !== null && i !== null && So(i), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Hy(t, e) {
    if (Lt !== 0 && Lt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var n = t.callbackNode;
    if (Eu() && t.callbackNode !== n)
      return null;
    var i = yt;
    return i = ms(
      t,
      t === _t ? i : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), i === 0 ? null : (Ay(t, i, e), By(t, Ce()), t.callbackNode != null && t.callbackNode === n ? Hy.bind(null, t) : null);
  }
  function Ly(t, e) {
    if (Eu()) return null;
    Ay(t, e, !0);
  }
  function XS() {
    nT(function() {
      (At & 6) !== 0 ? vo(
        ph,
        GS
      ) : Uy();
    });
  }
  function vc() {
    if (ri === 0) {
      var t = _i;
      t === 0 && (t = fs, fs <<= 1, (fs & 261888) === 0 && (fs = 256)), ri = t;
    }
    return ri;
  }
  function Yy(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ss(t);
  }
  function QS(t, e, n, i, s) {
    if (e === "submit" && n && n.stateNode === s) {
      var u = Yy(
        (s[be] || null).action
      ), c = i.submitter;
      c && (e = (e = c[be] || null) ? Yy(e.formAction) : c.getAttribute("formAction"), e !== null && (u = e, c = null));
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
                if (ri !== 0) {
                  var T = new FormData(s, c);
                  Dr(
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
                typeof u == "function" && (m.preventDefault(), T = new FormData(s, c), Dr(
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
  for (var Sc = 0; Sc < Qo.length; Sc++) {
    var Tc = Qo[Sc], ZS = Tc.toLowerCase(), KS = Tc[0].toUpperCase() + Tc.slice(1);
    We(
      ZS,
      "on" + KS
    );
  }
  We(hd, "onAnimationEnd"), We(dd, "onAnimationIteration"), We(md, "onAnimationStart"), We("dblclick", "onDoubleClick"), We("focusin", "onFocus"), We("focusout", "onBlur"), We(eS, "onTransitionRun"), We(nS, "onTransitionStart"), We(iS, "onTransitionCancel"), We(yd, "onTransitionEnd"), ea("onMouseEnter", ["mouseout", "mouseover"]), ea("onMouseLeave", ["mouseout", "mouseover"]), ea("onPointerEnter", ["pointerout", "pointerover"]), ea("onPointerLeave", ["pointerout", "pointerover"]), Ai(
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
  ), JS = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(jl)
  );
  function qy(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var i = t[n], s = i.event;
      i = i.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var c = i.length - 1; 0 <= c; c--) {
            var m = i[c], T = m.instance, D = m.currentTarget;
            if (m = m.listener, T !== u && s.isPropagationStopped())
              break t;
            u = m, s.currentTarget = D;
            try {
              u(s);
            } catch (R) {
              Ds(R);
            }
            s.currentTarget = null, u = T;
          }
        else
          for (c = 0; c < i.length; c++) {
            if (m = i[c], T = m.instance, D = m.currentTarget, m = m.listener, T !== u && s.isPropagationStopped())
              break t;
            u = m, s.currentTarget = D;
            try {
              u(s);
            } catch (R) {
              Ds(R);
            }
            s.currentTarget = null, u = T;
          }
      }
    }
  }
  function mt(t, e) {
    var n = e[Dh];
    n === void 0 && (n = e[Dh] = /* @__PURE__ */ new Set());
    var i = t + "__bubble";
    n.has(i) || (Gy(e, t, 2, !1), n.add(i));
  }
  function bc(t, e, n) {
    var i = 0;
    e && (i |= 4), Gy(
      n,
      t,
      i,
      e
    );
  }
  var xu = "_reactListening" + Math.random().toString(36).slice(2);
  function Ec(t) {
    if (!t[xu]) {
      t[xu] = !0, zh.forEach(function(n) {
        n !== "selectionchange" && (JS.has(n) || bc(n, !1, t), bc(n, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[xu] || (e[xu] = !0, bc("selectionchange", !1, e));
    }
  }
  function Gy(t, e, n, i) {
    switch (Np(e)) {
      case 2:
        var s = LT;
        break;
      case 8:
        s = YT;
        break;
      default:
        s = Gc;
    }
    n = s.bind(
      null,
      e,
      n,
      t
    ), s = void 0, !Ro || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (s = !0), i ? s !== void 0 ? t.addEventListener(e, n, {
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
            if (c = Ei(m), c === null) return;
            if (T = c.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              i = u = c;
              continue t;
            }
            m = m.parentNode;
          }
        }
        i = i.return;
      }
    Gh(function() {
      var D = u, R = Oo(n), V = [];
      t: {
        var x = pd.get(t);
        if (x !== void 0) {
          var O = As, Y = t;
          switch (t) {
            case "keypress":
              if (bs(n) === 0) break t;
            case "keydown":
            case "keyup":
              O = N1;
              break;
            case "focusin":
              Y = "focus", O = jo;
              break;
            case "focusout":
              Y = "blur", O = jo;
              break;
            case "beforeblur":
            case "afterblur":
              O = jo;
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
              O = Zh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = S1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = U1;
              break;
            case hd:
            case dd:
            case md:
              O = E1;
              break;
            case yd:
              O = H1;
              break;
            case "scroll":
            case "scrollend":
              O = g1;
              break;
            case "wheel":
              O = Y1;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = x1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = Jh;
              break;
            case "submit":
              O = j1;
              break;
            case "toggle":
            case "beforetoggle":
              O = G1;
          }
          var P = (e & 4) !== 0, ot = !P && (t === "scroll" || t === "scrollend"), M = P ? x !== null ? x + "Capture" : null : x;
          P = [];
          for (var E = D, C; E !== null; ) {
            var _ = E;
            if (C = _.stateNode, _ = _.tag, _ !== 5 && _ !== 26 && _ !== 27 || C === null || M === null || (_ = nl(E, M), _ != null && P.push(
              wl(E, _, C)
            )), ot) break;
            E = E.return;
          }
          0 < P.length && (x = new O(
            x,
            Y,
            null,
            n,
            R
          ), V.push({ event: x, listeners: P }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (O = t === "mouseover" || t === "pointerover", x = t === "mouseout" || t === "pointerout", O && n !== Co && (Y = n.relatedTarget || n.fromElement) && (Ei(Y) || Y[Ii]))
            break t;
          (x || O) && (Y = R.window === R ? R : (O = R.ownerDocument) ? O.defaultView || O.parentWindow : window, x ? (O = n.relatedTarget || n.toElement, x = D, O = O ? Ei(O) : null, O !== null && (ot = d(O), P = O.tag, O !== ot || P !== 5 && P !== 27 && P !== 6) && (O = null)) : (x = null, O = D), x !== O && (P = Zh, _ = "onMouseLeave", M = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && (P = Jh, _ = "onPointerLeave", M = "onPointerEnter", E = "pointer"), ot = x == null ? Y : el(x), C = O == null ? Y : el(O), Y = new P(
            _,
            E + "leave",
            x,
            n,
            R
          ), Y.target = ot, Y.relatedTarget = C, _ = null, Ei(R) === D && (P = new P(
            M,
            E + "enter",
            O,
            n,
            R
          ), P.target = C, P.relatedTarget = ot, _ = P), ot = _, P = x && O ? ft(
            x,
            O,
            PS
          ) : null, x !== null && Xy(
            V,
            Y,
            x,
            P,
            !1
          ), O !== null && ot !== null && Xy(
            V,
            ot,
            O,
            P,
            !0
          )));
        }
        t: {
          if (x = D ? el(D) : window, O = x.nodeName && x.nodeName.toLowerCase(), O === "select" || O === "input" && x.type === "file")
            var Z = ed;
          else if ($h(x))
            if (nd)
              Z = I1;
            else {
              Z = k1;
              var pt = F1;
            }
          else
            O = x.nodeName, !O || O.toLowerCase() !== "input" || x.type !== "checkbox" && x.type !== "radio" ? D && Do(D.elementType) && (Z = ed) : Z = W1;
          if (Z && (Z = Z(t, D))) {
            td(
              V,
              Z,
              n,
              R
            );
            break t;
          }
          pt && pt(t, x, D);
        }
        switch (pt = D ? el(D) : window, t) {
          case "focusin":
            ($h(pt) || pt.contentEditable === "true") && (ua = pt, qo = D, cl = null);
            break;
          case "focusout":
            cl = qo = ua = null;
            break;
          case "mousedown":
            Go = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Go = !1, cd(V, n, R);
            break;
          case "selectionchange":
            if (tS) break;
          case "keydown":
          case "keyup":
            cd(V, n, R);
        }
        var I;
        if (Uo)
          t: {
            switch (t) {
              case "compositionstart":
                var nt = "onCompositionStart";
                break t;
              case "compositionend":
                nt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                nt = "onCompositionUpdate";
                break t;
            }
            nt = void 0;
          }
        else
          sa ? Wh(t, n) && (nt = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (nt = "onCompositionStart");
        nt && (Ph && n.locale !== "ko" && (sa || nt !== "onCompositionStart" ? nt === "onCompositionEnd" && sa && (I = Xh()) : (Qn = R, No = "value" in Qn ? Qn.value : Qn.textContent, sa = !0)), pt = Mu(D, nt), 0 < pt.length && (nt = new Kh(
          nt,
          t,
          null,
          n,
          R
        ), V.push({ event: nt, listeners: pt }), I ? nt.data = I : (I = Ih(n), I !== null && (nt.data = I)))), (I = Q1 ? Z1(t, n) : K1(t, n)) && (nt = Mu(D, "onBeforeInput"), 0 < nt.length && (pt = new Kh(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          R
        ), V.push({
          event: pt,
          listeners: nt
        }), pt.data = I)), QS(
          V,
          t,
          D,
          n,
          R
        );
      }
      qy(V, e);
    });
  }
  function wl(t, e, n) {
    return {
      instance: t,
      listener: e,
      currentTarget: n
    };
  }
  function Mu(t, e) {
    for (var n = e + "Capture", i = []; t !== null; ) {
      var s = t, u = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || u === null || (s = nl(t, n), s != null && i.unshift(
        wl(t, s, u)
      ), s = nl(t, e), s != null && i.push(
        wl(t, s, u)
      )), t.tag === 3) return i;
      t = t.return;
    }
    return [];
  }
  function PS(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Xy(t, e, n, i, s) {
    for (var u = e._reactName, c = []; n !== null && n !== i; ) {
      var m = n, T = m.alternate, D = m.stateNode;
      if (m = m.tag, T !== null && T === i) break;
      m !== 5 && m !== 26 && m !== 27 || D === null || (T = D, s ? (D = nl(n, u), D != null && c.unshift(
        wl(n, D, T)
      )) : s || (D = nl(n, u), D != null && c.push(
        wl(n, D, T)
      ))), n = n.return;
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var FS = /\r\n?/g, kS = /\u0000|\uFFFD/g;
  function Qy(t) {
    return (typeof t == "string" ? t : "" + t).replace(FS, `
`).replace(kS, "");
  }
  function Zy(t, e) {
    return e = Qy(e), Qy(t) === e;
  }
  function Ct(t, e, n, i, s, u) {
    switch (n) {
      case "children":
        if (typeof i == "string")
          e === "body" || e === "textarea" && i === "" || ia(t, i);
        else if (typeof i == "number" || typeof i == "bigint")
          e !== "body" && ia(t, "" + i);
        else return;
        break;
      case "className":
        vs(t, "class", i);
        break;
      case "tabIndex":
        vs(t, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        vs(t, n, i);
        break;
      case "style":
        Yh(t, i, u);
        return;
      case "data":
        if (e !== "object") {
          vs(t, "data", i);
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
        i = Ss(i), t.setAttribute(n, i);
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
          typeof u == "function" && (n === "formAction" ? (e !== "input" && Ct(t, e, "name", s.name, s, null), Ct(
            t,
            e,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Ct(
            t,
            e,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Ct(
            t,
            e,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Ct(t, e, "encType", s.encType, s, null), Ct(t, e, "method", s.method, s, null), Ct(t, e, "target", s.target, s, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          t.removeAttribute(n);
          break;
        }
        i = Ss(i), t.setAttribute(n, i);
        break;
      case "onClick":
        i != null && (t.onclick = rn);
        return;
      case "onScroll":
        i != null && mt("scroll", t);
        return;
      case "onScrollEnd":
        i != null && mt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(o(61));
          if (n = i.__html, n != null) {
            if (s.children != null) throw Error(o(60));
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
        n = Ss(i), t.setAttributeNS(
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
        mt("beforetoggle", t), mt("toggle", t), gs(t, "popover", i);
        break;
      case "xlinkActuate":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        Dn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        Dn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        Dn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        gs(t, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = y1.get(n) || n, gs(t, n, i);
        else return;
    }
    bt = !0;
  }
  function xc(t, e, n, i, s, u) {
    switch (n) {
      case "style":
        Yh(t, i, u);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(o(61));
          if (n = i.__html, n != null) {
            if (s.children != null) throw Error(o(60));
            u?.__html !== n && (t.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof i == "string") ia(t, i);
        else if (typeof i == "number" || typeof i == "bigint")
          ia(t, "" + i);
        else return;
        break;
      case "onScroll":
        i != null && mt("scroll", t);
        return;
      case "onScrollEnd":
        i != null && mt("scrollend", t);
        return;
      case "onClick":
        i != null && (t.onclick = rn);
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
        if (!Rh.hasOwnProperty(n))
          t: {
            if (n[0] === "o" && n[1] === "n" && (s = n.endsWith("Capture"), u = n.slice(2, s ? n.length - 7 : void 0), e = t[be] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(u, e, s), typeof i == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(u, i, s);
              break t;
            }
            bt = !0, n in t ? t[n] = i : i === !0 ? t.setAttribute(n, "") : gs(t, n, i);
          }
        return;
    }
    bt = !0;
  }
  function re(t, e, n) {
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
        mt("error", t), mt("load", t);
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
                  throw Error(o(137, e));
                default:
                  Ct(t, e, u, c, n, null);
              }
          }
        s && Ct(t, e, "srcSet", n.srcSet, n, null), i && Ct(t, e, "src", n.src, n, null);
        return;
      case "input":
        mt("invalid", t);
        var m = u = c = s = null, T = null, D = null;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var R = n[i];
            if (R != null)
              switch (i) {
                case "name":
                  s = R;
                  break;
                case "type":
                  c = R;
                  break;
                case "checked":
                  T = R;
                  break;
                case "defaultChecked":
                  D = R;
                  break;
                case "value":
                  u = R;
                  break;
                case "defaultValue":
                  m = R;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (R != null)
                    throw Error(o(137, e));
                  break;
                default:
                  Ct(t, e, i, R, n, null);
              }
          }
        Uh(
          t,
          u,
          m,
          T,
          D,
          c,
          s,
          !1
        );
        return;
      case "select":
        mt("invalid", t), i = c = u = null;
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
                Ct(t, e, s, m, n, null);
            }
        e = u, n = c, t.multiple = !!i, e != null ? na(t, !!i, e, !1) : n != null && na(t, !!i, n, !0);
        return;
      case "textarea":
        mt("invalid", t), u = s = i = null;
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
                if (m != null) throw Error(o(91));
                break;
              default:
                Ct(t, e, c, m, n, null);
            }
        Hh(t, i, s, u);
        return;
      case "option":
        for (T in n)
          n.hasOwnProperty(T) && (i = n[T], i != null) && (T === "selected" ? t.selected = i && typeof i != "function" && typeof i != "symbol" : Ct(t, e, T, i, n, null));
        return;
      case "dialog":
        mt("beforetoggle", t), mt("toggle", t), mt("cancel", t), mt("close", t);
        break;
      case "iframe":
      case "object":
        mt("load", t);
        break;
      case "video":
      case "audio":
        for (i = 0; i < jl.length; i++)
          mt(jl[i], t);
        break;
      case "image":
        mt("error", t), mt("load", t);
        break;
      case "details":
        mt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        mt("error", t), mt("load", t);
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
        for (D in n)
          if (n.hasOwnProperty(D) && (i = n[D], i != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Ct(t, e, D, i, n, null);
            }
        return;
      default:
        if (Do(e)) {
          for (R in n)
            n.hasOwnProperty(R) && (i = n[R], i !== void 0 && xc(
              t,
              e,
              R,
              i,
              n,
              void 0
            ));
          return;
        }
    }
    for (m in n)
      n.hasOwnProperty(m) && (i = n[m], i != null && Ct(t, e, m, i, n, null));
  }
  var WS = {};
  function IS(t, e, n, i) {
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
        var s = null, u = null, c = null, m = null, T = null, D = null, R = null;
        for (O in n) {
          var V = n[O];
          if (n.hasOwnProperty(O) && V != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = V;
              default:
                i.hasOwnProperty(O) || Ct(t, e, O, null, i, V);
            }
        }
        for (var x in i) {
          var O = i[x];
          if (V = n[x], i.hasOwnProperty(x) && (O != null || V != null))
            switch (x) {
              case "type":
                O !== V && (bt = !0), u = O;
                break;
              case "name":
                O !== V && (bt = !0), s = O;
                break;
              case "checked":
                O !== V && (bt = !0), D = O;
                break;
              case "defaultChecked":
                O !== V && (bt = !0), R = O;
                break;
              case "value":
                O !== V && (bt = !0), c = O;
                break;
              case "defaultValue":
                O !== V && (bt = !0), m = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null)
                  throw Error(o(137, e));
                break;
              default:
                O !== V && Ct(
                  t,
                  e,
                  x,
                  O,
                  i,
                  V
                );
            }
        }
        xo(
          t,
          c,
          m,
          T,
          D,
          R,
          u,
          s
        );
        return;
      case "select":
        O = c = m = x = null;
        for (u in n)
          if (T = n[u], n.hasOwnProperty(u) && T != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                O = T;
              default:
                i.hasOwnProperty(u) || Ct(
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
                u !== T && (bt = !0), x = u;
                break;
              case "defaultValue":
                u !== T && (bt = !0), m = u;
                break;
              case "multiple":
                u !== T && (bt = !0), c = u;
              default:
                u !== T && Ct(
                  t,
                  e,
                  s,
                  u,
                  i,
                  T
                );
            }
        e = m, n = c, i = O, x != null ? na(t, !!n, x, !1) : !!i != !!n && (e != null ? na(t, !!n, e, !0) : na(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        O = x = null;
        for (m in n)
          if (s = n[m], n.hasOwnProperty(m) && s != null && !i.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ct(t, e, m, null, i, s);
            }
        for (c in i)
          if (s = i[c], u = n[c], i.hasOwnProperty(c) && (s != null || u != null))
            switch (c) {
              case "value":
                s !== u && (bt = !0), x = s;
                break;
              case "defaultValue":
                s !== u && (bt = !0), O = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(o(91));
                break;
              default:
                s !== u && Ct(t, e, c, s, i, u);
            }
        Bh(t, x, O);
        return;
      case "option":
        for (var Y in n)
          x = n[Y], n.hasOwnProperty(Y) && x != null && !i.hasOwnProperty(Y) && (Y === "selected" ? t.selected = !1 : Ct(
            t,
            e,
            Y,
            null,
            i,
            x
          ));
        for (T in i)
          x = i[T], O = n[T], i.hasOwnProperty(T) && x !== O && (x != null || O != null) && (T === "selected" ? (x !== O && (bt = !0), t.selected = x && typeof x != "function" && typeof x != "symbol") : Ct(
            t,
            e,
            T,
            x,
            i,
            O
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
        for (var P in n)
          x = n[P], n.hasOwnProperty(P) && x != null && !i.hasOwnProperty(P) && Ct(t, e, P, null, i, x);
        for (D in i)
          if (x = i[D], O = n[D], i.hasOwnProperty(D) && x !== O && (x != null || O != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null)
                  throw Error(o(137, e));
                break;
              default:
                Ct(
                  t,
                  e,
                  D,
                  x,
                  i,
                  O
                );
            }
        return;
      default:
        if (Do(e)) {
          for (var ot in n)
            x = n[ot], n.hasOwnProperty(ot) && x !== void 0 && !i.hasOwnProperty(ot) && xc(
              t,
              e,
              ot,
              void 0,
              i,
              x
            );
          for (R in i)
            x = i[R], O = n[R], !i.hasOwnProperty(R) || x === O || x === void 0 && O === void 0 || xc(
              t,
              e,
              R,
              x,
              i,
              O
            );
          return;
        }
    }
    for (var M in n)
      x = n[M], n.hasOwnProperty(M) && x != null && !i.hasOwnProperty(M) && Ct(t, e, M, null, i, x);
    for (V in i)
      x = i[V], O = n[V], !i.hasOwnProperty(V) || x === O || x == null && O == null || Ct(t, e, V, x, i, O);
  }
  function Ky(t) {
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
  function $S() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), i = 0; i < n.length; i++) {
        var s = n[i], u = s.transferSize, c = s.initiatorType, m = s.duration;
        if (u && m && Ky(c)) {
          for (c = 0, m = s.responseEnd, i += 1; i < n.length; i++) {
            var T = n[i], D = T.startTime;
            if (D > m) break;
            var R = T.transferSize, V = T.initiatorType;
            R && Ky(V) && (T = T.responseEnd, c += R * (T < m ? 1 : (m - D) / (T - D)));
          }
          if (--i, e += 8 * (u + c) / (s.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Mc = null, Dc = null;
  function Ul(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Jy(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Py(t, e) {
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
  function Fy(t, e, n, i) {
    return n = Ul(
      n
    ).createElement(t), n[ae] = i, n[be] = e, re(n, t, e), $t(n), n;
  }
  function Cc(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Oc = null;
  function tT() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Oc ? !1 : (Oc = t, !0) : (Oc = null, !1);
  }
  var zc = typeof setTimeout == "function" ? setTimeout : void 0, eT = typeof clearTimeout == "function" ? clearTimeout : void 0, ky = typeof Promise == "function" ? Promise : void 0, Wy = typeof requestAnimationFrame == "function" ? requestAnimationFrame : zc, nT = typeof queueMicrotask == "function" ? queueMicrotask : typeof ky < "u" ? function(t) {
    return ky.resolve(null).then(t).catch(iT);
  } : zc;
  function iT(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ci(t) {
    return t === "head";
  }
  function Iy(t, e) {
    var n = e, i = 0;
    do {
      var s = n.nextSibling;
      if (t.removeChild(n), s && s.nodeType === 8)
        if (n = s.data, n === "/$" || n === "/&") {
          if (i === 0) {
            t.removeChild(s), Ya(e);
            return;
          }
          i--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          i++;
        else if (n === "html")
          Bc(
            t.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = t.ownerDocument.head, Bc(n);
          for (var u = n.firstChild; u; ) {
            var c = u.nextSibling, m = u.nodeName;
            u[tl] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = c;
          }
        } else
          n === "body" && Bc(t.ownerDocument.body);
      n = s;
    } while (n);
    Ya(e);
  }
  function $y(t, e) {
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
  function tp(t, e, n) {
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
  function ep(t, e) {
    t = t.style, e = e.style;
    var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function aT(t, e, n) {
    return n = n.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
    };
  }
  function Rc(t) {
    var e = t.getBoundingClientRect(), n = getComputedStyle(t);
    return aT(e, n, t);
  }
  function lT(t) {
    return t.documentElement.clientHeight;
  }
  function sT(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function uT(t, e, n, i, s, u, c, m, T) {
    var D = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = D.startViewTransition({
        update: function() {
          var x = D.defaultView, O = x.navigation && x.navigation.transition, Y = D.fonts.status;
          i();
          var P = [];
          if (Y === "loaded" && (lT(D), D.fonts.status === "loading" && P.push(D.fonts.ready)), Y = P.length, t !== null)
            for (var ot = t.suspenseyImages, M = 0, E = 0; E < ot.length; E++) {
              var C = ot[E];
              if (!C.complete) {
                var _ = C.getBoundingClientRect();
                if (0 < _.bottom && 0 < _.right && _.top < x.innerHeight && _.left < x.innerWidth) {
                  if (M += Ep(C), M > Ou) {
                    P.length = Y;
                    break;
                  }
                  C = new Promise(
                    sT.bind(C)
                  ), P.push(C);
                }
              }
            }
          if (0 < P.length)
            return x = Promise.race([
              Promise.all(P),
              new Promise(function(Z) {
                return setTimeout(Z, 500);
              })
            ]).then(s, s), (O ? Promise.allSettled([O.finished, x]) : x).then(u, u);
          if (s(), O)
            return O.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      D.__reactViewTransition = R;
      var V = [];
      return R.ready.then(
        function() {
          for (var x = D.documentElement.getAnimations({
            subtree: !0
          }), O = 0; O < x.length; O++) {
            var Y = x[O], P = Y.effect, ot = P.pseudoElement;
            if (ot != null && ot.startsWith("::view-transition")) {
              V.push(Y), Y = P.getKeyframes();
              for (var M = ot = void 0, E = !0, C = 0; C < Y.length; C++) {
                var _ = Y[C], Z = _.width;
                if (ot === void 0) ot = Z;
                else if (ot !== Z) {
                  E = !1;
                  break;
                }
                if (Z = _.height, M === void 0) M = Z;
                else if (M !== Z) {
                  E = !1;
                  break;
                }
                delete _.width, delete _.height, _.transform === "none" && delete _.transform;
              }
              E && ot !== void 0 && M !== void 0 && (P.setKeyframes(Y), E = getComputedStyle(
                P.target,
                P.pseudoElement
              ), E.width !== ot || E.height !== M) && (E = Y[0], E.width = ot, E.height = M, E = Y[Y.length - 1], E.width = ot, E.height = M, P.setKeyframes(Y));
            }
          }
          c();
        },
        function(x) {
          D.__reactViewTransition === R && (D.__reactViewTransition = null);
          try {
            typeof x == "object" && x !== null && x.name === "InvalidStateError" && (x.message === "View transition was skipped because document visibility state is hidden." || x.message === "Skipping view transition because document visibility state has become hidden." || x.message === "Skipping view transition because viewport size changed." || x.message === "Transition was aborted because of invalid state") && (x = null), x !== null && T(x);
          } finally {
            i(), s(), c();
          }
        }
      ), R.finished.finally(function() {
        for (var x = 0; x < V.length; x++)
          V[x].cancel();
        D.__reactViewTransition === R && (D.__reactViewTransition = null), m();
      }), R;
    } catch {
      return i(), s(), c(), null;
    }
  }
  function Xi(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Xi.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : K({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Xi.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, n = t.getAnimations({ subtree: !0 }), i = [], s = 0; s < n.length; s++) {
      var u = n[s].effect;
      u !== null && u.target === t && u.pseudoElement === e && i.push(n[s]);
    }
    return i;
  }, Xi.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function np(t) {
    return {
      name: t,
      group: new Xi("group", t),
      imagePair: new Xi("image-pair", t),
      old: new Xi("old", t),
      new: new Xi("new", t)
    };
  }
  function Be(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Be.prototype.addEventListener = function(t, e, n) {
    var i = null, s = null;
    if (!(n != null && typeof n != "boolean" && (i = n.signal || null, i !== null && i.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (ap(u, t, e, n) === -1) {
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
          oT,
          t,
          m,
          i
        );
      }
      this._eventListeners = u;
    }
  };
  function oT(t, e, n, i) {
    return w(t).addEventListener(
      e,
      n,
      i
    ), !1;
  }
  Be.prototype.removeEventListener = function(t, e, n) {
    var i = this._eventListeners;
    if (i !== null && (e = ap(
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
        rT,
        t,
        n,
        s
      ), i.splice(e, 1), u !== null && u();
    }
  };
  function rT(t, e, n, i) {
    return w(t).removeEventListener(
      e,
      n,
      i
    ), !1;
  }
  function ja(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function ip(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function ap(t, e, n, i) {
    if (t.length === 0) return -1;
    i = ip(i);
    for (var s = 0; s < t.length; s++) {
      var u = t[s];
      if (u.type === e && u.listener === n && ip(u.optionsOrUseCapture) === i)
        return s;
    }
    return -1;
  }
  Be.prototype.dispatchEvent = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = w(e);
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
  }, Be.prototype.focus = function(t) {
    p(
      this._fragmentFiber.child,
      !0,
      lp,
      t,
      void 0,
      void 0
    );
  };
  function lp(t, e) {
    return t.tag === 6 ? !1 : (t = w(t), bT(t, e));
  }
  Be.prototype.focusLast = function(t) {
    var e = [];
    p(
      this._fragmentFiber.child,
      !0,
      Nc,
      e,
      void 0,
      void 0
    );
    for (var n = e.length - 1; 0 <= n && !lp(e[n], t); n--) ;
  };
  function Nc(t, e) {
    return e.push(t), !1;
  }
  Be.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = w(t), t = Ul(t).activeElement, t !== null && p(
      this._fragmentFiber.child,
      !1,
      cT,
      t,
      void 0,
      void 0
    ));
  };
  function cT(t, e) {
    return t.tag === 6 ? !1 : (t = w(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Be.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), p(
      this._fragmentFiber.child,
      !1,
      fT,
      t,
      void 0,
      void 0
    );
  };
  function fT(t, e) {
    return t.tag === 6 || (t = w(t), e.observe(t)), !1;
  }
  Be.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), p(
        this._fragmentFiber.child,
        !1,
        hT,
        t,
        void 0,
        void 0
      );
      for (var n = e = 0; n < nn.length; n++) {
        var i = nn[n];
        i.fragmentInstance === this && i.observer === t ? t.unobserve(i.instance) : nn[e++] = i;
      }
      nn.length = e;
    }
  };
  function hT(t, e) {
    return t.tag === 6 || (t = w(t), e.unobserve(t)), !1;
  }
  var nn = [], _c = !1;
  function dT(t, e, n) {
    nn.push({
      fragmentInstance: t,
      observer: e,
      instance: n
    }), _c || (_c = !0, ET(function() {
      _c = !1;
      var i = nn;
      nn = [];
      for (var s = 0; s < i.length; s++) {
        var u = i[s];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Be.prototype.getClientRects = function() {
    var t = [];
    return p(
      this._fragmentFiber.child,
      !1,
      mT,
      t,
      void 0,
      void 0
    ), t;
  };
  function mT(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
    } else
      t = w(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Be.prototype.getRootNode = function(t) {
    var e = b(
      this._fragmentFiber
    );
    return e === null ? this : w(e).getRootNode(t);
  }, Be.prototype.compareDocumentPosition = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    p(
      this._fragmentFiber.child,
      !1,
      Nc,
      n,
      void 0,
      void 0
    );
    var i = w(e);
    if (n.length === 0) {
      if (n = i, j(this._fragmentFiber)) {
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
      return n === t ? s = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = N(e)[1], n === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (t = w(n).compareDocumentPosition(
        t
      ), s = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = w(n[0]), s = w(n[n.length - 1]);
    var u = j(this._fragmentFiber) ? e.parentElement : i;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = e.compareDocumentPosition(t), m = s.compareDocumentPosition(t), T = c & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = i && u && c & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, e = i && e === t || u && s === t || T || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && e === t || !u && s === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || yT(
      e,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function yT(t, e, n, i, s) {
    var u = Ei(s);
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === n) && (e = ft(
      n,
      u,
      at
    ), e === null ? e = !1 : (p(
      e,
      !0,
      G,
      u,
      n
    ), u = H, H = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === i) && (e = ft(
      i,
      u,
      at
    ), e === null ? e = !1 : (p(
      e,
      !0,
      Q,
      u,
      i
    ), u = H, q = H = null, e = u !== null)), e) : !1;
  }
  function sp(t, e) {
    var n = t.ownerDocument.createRange();
    n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Be.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      Nc,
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
        t = w(i), sp(t, n);
        return;
      }
      if (i = w(i), i.nodeType !== 9) {
        if (i.nodeType === 11) {
          n = "host" in i ? i.host : null, n !== null && n.scrollIntoView(t);
          return;
        }
        i.scrollIntoView(t);
      }
    }
    for (i = n ? e.length - 1 : 0; i !== (n ? -1 : e.length); ) {
      var s = e[i];
      s.tag === 6 ? (s = w(s), sp(s, n)) : w(s).scrollIntoView(t), i += n ? -1 : 1;
    }
  };
  function pT(t, e) {
    return t = w(t), up(t, e), !1;
  }
  function up(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function op(t, e) {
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
      for (var c = 0, m = 0; m < nn.length; m++) {
        var T = nn[m];
        (T.fragmentInstance !== e || T.observer !== u || T.instance !== t) && (nn[c++] = T);
      }
      nn.length = c, u.observe(t);
    }), up(t, e));
  }
  function gT(t, e) {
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
      typeof u.rootMargin == "string" ? dT(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Vc(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (e = e.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Vc(n), ps(n);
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
  function vT(t, e, n, i) {
    for (; t.nodeType === 1; ) {
      var s = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!i && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (i) {
        if (!t[tl])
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
      if (t = Ke(t.nextSibling), t === null) break;
    }
    return null;
  }
  function ST(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Ke(t.nextSibling), t === null)) return null;
    return t;
  }
  function rp(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ke(t.nextSibling), t === null)) return null;
    return t;
  }
  function jc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function wc(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function TT(t, e) {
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
  function Ke(t) {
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
  var Uc = null;
  function cp(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0)
            return Ke(t.nextSibling);
          e--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function fp(t) {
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
  function bT(t, e) {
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
  function ET(t) {
    Wy(function() {
      Wy(function(e) {
        return t(e);
      });
    });
  }
  function hp(t, e, n) {
    switch (e = Ul(n), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function dp(t, e, n) {
    for (var i in n) {
      var s = n[i];
      n.hasOwnProperty(i) && s != null && Ct(t, e, i, null, WS, s);
    }
    n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === rn && (t.onclick = null), ps(t);
  }
  function Bc(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    ps(t);
  }
  var Je = /* @__PURE__ */ new Map(), mp = /* @__PURE__ */ new Set();
  function Bl(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ln = lt.d;
  lt.d = {
    f: AT,
    r: xT,
    D: MT,
    C: DT,
    L: CT,
    m: OT,
    X: RT,
    S: zT,
    M: NT
  };
  function AT() {
    var t = Ln.f(), e = Su();
    return t || e;
  }
  function xT(t) {
    var e = $i(t);
    e !== null && e.tag === 5 && e.type === "form" ? pm(e) : Ln.r(t);
  }
  var wa = typeof document > "u" ? null : document;
  function yp(t, e, n) {
    var i = wa;
    if (i && typeof e == "string" && e) {
      var s = Le(e);
      s = 'link[rel="' + t + '"][href="' + s + '"]', typeof n == "string" && (s += '[crossorigin="' + n + '"]'), mp.has(s) || (mp.add(s), t = { rel: t, crossOrigin: n, href: e }, i.querySelector(s) === null && (e = i.createElement("link"), re(e, "link", t), $t(e), i.head.appendChild(e)));
    }
  }
  function MT(t) {
    Ln.D(t), yp("dns-prefetch", t, null);
  }
  function DT(t, e) {
    Ln.C(t, e), yp("preconnect", t, e);
  }
  function CT(t, e, n) {
    Ln.L(t, e, n);
    var i = wa;
    if (i && t && e) {
      var s = 'link[rel="preload"][as="' + Le(e) + '"]';
      e === "image" && n && n.imageSrcSet ? (s += '[imagesrcset="' + Le(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (s += '[imagesizes="' + Le(
        n.imageSizes
      ) + '"]')) : s += '[href="' + Le(t) + '"]';
      var u = s;
      switch (e) {
        case "style":
          u = Ua(t);
          break;
        case "script":
          u = Ba(t);
      }
      if (!(Je.has(u) || (t = K(
        {
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        },
        n
      ), Je.set(u, t), i.querySelector(s) !== null || e === "style" && i.querySelector(Hl(u)) || e === "script" && i.querySelector(Ll(u))))) {
        var c = i.createElement("link");
        re(c, "link", t), e === "style" && (c[ys] = !0, c.onload = c.onerror = function() {
          Oh(c);
        }), $t(c), i.head.appendChild(c);
      }
    }
  }
  function OT(t, e) {
    Ln.m(t, e);
    var n = wa;
    if (n && t) {
      var i = e && typeof e.as == "string" ? e.as : "script", s = 'link[rel="modulepreload"][as="' + Le(i) + '"][href="' + Le(t) + '"]', u = s;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ba(t);
      }
      if (!Je.has(u) && (t = K({ rel: "modulepreload", href: t }, e), Je.set(u, t), n.querySelector(s) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Ll(u)))
              return;
        }
        i = n.createElement("link"), re(i, "link", t), $t(i), n.head.appendChild(i);
      }
    }
  }
  function zT(t, e, n) {
    Ln.S(t, e, n);
    var i = wa;
    if (i && t) {
      var s = ta(i).hoistableStyles, u = Ua(t);
      e = e || "default";
      var c = s.get(u);
      if (!c) {
        var m = { loading: 0, preload: null };
        if (c = i.querySelector(
          Hl(u)
        ))
          m.loading = 5;
        else {
          t = K(
            { rel: "stylesheet", href: t, "data-precedence": e },
            n
          ), (n = Je.get(u)) && Hc(t, n);
          var T = c = i.createElement("link");
          $t(T), re(T, "link", t), T._p = new Promise(function(D, R) {
            T.onload = D, T.onerror = R;
          }), T.addEventListener("load", function() {
            m.loading |= 1;
          }), T.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, Du(c, e, i);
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
  function RT(t, e) {
    Ln.X(t, e);
    var n = wa;
    if (n && t) {
      var i = ta(n).hoistableScripts, s = Ba(t), u = i.get(s);
      u || (u = n.querySelector(Ll(s)), u || (t = K({ src: t, async: !0 }, e), (e = Je.get(s)) && Lc(t, e), u = n.createElement("script"), $t(u), re(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, i.set(s, u));
    }
  }
  function NT(t, e) {
    Ln.M(t, e);
    var n = wa;
    if (n && t) {
      var i = ta(n).hoistableScripts, s = Ba(t), u = i.get(s);
      u || (u = n.querySelector(Ll(s)), u || (t = K({ src: t, async: !0, type: "module" }, e), (e = Je.get(s)) && Lc(t, e), u = n.createElement("script"), $t(u), re(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, i.set(s, u));
    }
  }
  function pp(t, e, n, i) {
    var s = (s = qn.current) ? Bl(s) : null;
    if (!s) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Ua(n.href), e = ta(
          s
        ).hoistableStyles, i = e.get(n), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          t = Ua(n.href);
          var u = ta(
            s
          ).hoistableStyles, c = u.get(t);
          if (c || (s = s.ownerDocument || s, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, c), (u = s.querySelector(
            Hl(t)
          )) ? u._p || (c.instance = u, c.state.loading = 5) : (u = Je.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Je.set(t, u)), _T(
            s,
            t,
            u,
            c.state
          ))), e && i === null)
            throw Error(o(528, ""));
          return c;
        }
        if (e && i !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = Ba(n), e = ta(
          s
        ).hoistableScripts, i = e.get(n), i || (i = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function Ua(t) {
    return 'href="' + Le(t) + '"';
  }
  function Hl(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function gp(t) {
    return K({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function _T(t, e, n, i) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[ys] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[ys] = !0, e.onload = e.onerror = Oh.bind(null, e), re(e, "link", n), $t(e), t.head.appendChild(e);
    i.preload = e, e.addEventListener("load", function() {
      return i.loading |= 1;
    }), e.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function Ba(t) {
    return '[src="' + Le(t) + '"]';
  }
  function Ll(t) {
    return "script[async]" + t;
  }
  function vp(t, e, n) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var i = t.querySelector(
            'style[data-href~="' + Le(n.href) + '"]'
          );
          if (i)
            return e.instance = i, $t(i), i;
          var s = K({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return i = (t.ownerDocument || t).createElement(
            "style"
          ), $t(i), re(i, "style", s), Du(i, n.precedence, t), e.instance = i;
        case "stylesheet":
          s = Ua(n.href);
          var u = t.querySelector(
            Hl(s)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, $t(u), u;
          i = gp(n), (s = Je.get(s)) && Hc(i, s), u = (t.ownerDocument || t).createElement("link"), $t(u);
          var c = u;
          return c._p = new Promise(function(m, T) {
            c.onload = m, c.onerror = T;
          }), re(u, "link", i), e.state.loading |= 4, Du(u, n.precedence, t), e.instance = u;
        case "script":
          return u = Ba(n.src), (s = t.querySelector(
            Ll(u)
          )) ? (e.instance = s, $t(s), s) : (i = n, (s = Je.get(u)) && (i = K({}, n), Lc(i, s)), t = t.ownerDocument || t, s = t.createElement("script"), $t(s), re(s, "link", i), t.head.appendChild(s), e.instance = s);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (i = e.instance, e.state.loading |= 4, Du(i, n.precedence, t));
    return e.instance;
  }
  function Du(t, e, n) {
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
  function Lc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Cu = null;
  function Sp(t, e, n) {
    if (Cu === null) {
      var i = /* @__PURE__ */ new Map(), s = Cu = /* @__PURE__ */ new Map();
      s.set(n, i);
    } else
      s = Cu, i = s.get(n), i || (i = /* @__PURE__ */ new Map(), s.set(n, i));
    if (i.has(t)) return i;
    for (i.set(t, null), n = n.getElementsByTagName(t), s = 0; s < n.length; s++) {
      var u = n[s];
      if (!(u[tl] || u[ae] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(e) || "";
        c = t + c;
        var m = i.get(c);
        m ? m.push(u) : i.set(c, [u]);
      }
    }
    return i;
  }
  function Yc(t, e, n) {
    t = t.ownerDocument || t, t.head.insertBefore(
      n,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function VT(t, e, n) {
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
  function Tp(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function bp(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Ep(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Ap(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Ep(e), t.suspenseyImages.push(e)), t = UT.bind(t), e.decode().then(t, t));
  }
  function jT(t, e, n, i) {
    if (n.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var s = Ua(i.href), u = e.querySelector(
          Hl(s)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Yl.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = u, $t(u);
          return;
        }
        u = e.ownerDocument || e, i = gp(i), (s = Je.get(s)) && Hc(i, s), u = u.createElement("link"), $t(u);
        var c = u;
        c._p = new Promise(function(m, T) {
          c.onload = m, c.onerror = T;
        }), re(u, "link", i), n.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = Yl.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
    }
  }
  var Ou = 0;
  function wT(t, e) {
    return t.stylesheets && t.count === 0 && Ru(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(n) {
      var i = setTimeout(function() {
        if (t.stylesheets && Ru(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Ou === 0 && (Ou = 62500 * $S());
      var s = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Ru(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Ou ? 50 : 800) + e
      );
      return t.unsuspend = n, function() {
        t.unsuspend = null, clearTimeout(i), clearTimeout(s);
      };
    } : null;
  }
  function xp(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Ru(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function Yl() {
    this.count--, xp(this);
  }
  function UT() {
    this.imgCount--, xp(this);
  }
  var zu = null;
  function Ru(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, zu = /* @__PURE__ */ new Map(), e.forEach(BT, t), zu = null, Yl.call(t));
  }
  function BT(t, e) {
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
      s = e.instance, c = s.getAttribute("data-precedence"), u = n.get(c) || i, u === i && n.set(null, s), n.set(c, s), this.count++, i = Yl.bind(this), s.addEventListener("load", i), s.addEventListener("error", i), u ? u.parentNode.insertBefore(s, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(s, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Ha = {
    $$typeof: Rt,
    Provider: null,
    Consumer: null,
    _currentValue: xn,
    _currentValue2: xn,
    _threadCount: 0
  };
  function HT(t, e, n, i, s, u, c, m, T) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = To(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = To(0), this.hiddenUpdates = To(null), this.identifierPrefix = i, this.onUncaughtError = s, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Mp(t, e, n, i, s, u, c, m, T, D, R, V) {
    return t = new HT(
      t,
      e,
      n,
      c,
      T,
      D,
      R,
      V,
      m
    ), e = 1, u === !0 && (e |= 24), u = Ee(3, null, null, e), t.current = u, u.stateNode = t, e = er(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: i,
      isDehydrated: n,
      cache: e
    }, lr(u), t;
  }
  function Dp(t) {
    return t ? (t = ca, t) : ca;
  }
  function Cp(t, e, n, i, s, u) {
    s = Dp(s), i.context === null ? i.context = s : i.pendingContext = s, i = In(e), i.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (i.callback = u), n = $n(t, i, e), n !== null && (De(n, t, e), gl(n, t, e));
  }
  function Op(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function qc(t, e) {
    Op(t, e), (t = t.alternate) && Op(t, e);
  }
  function zp(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Di(t, 67108864);
      e !== null && De(e, t, 67108864), qc(t, 67108864);
    }
  }
  function Rp(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ue();
      e = bo(e);
      var n = Di(t, e);
      n !== null && De(n, t, e), qc(t, e);
    }
  }
  var La = !0;
  function LT(t, e, n, i) {
    var s = W.T;
    W.T = null;
    var u = lt.p;
    try {
      lt.p = 2, Gc(t, e, n, i);
    } finally {
      lt.p = u, W.T = s;
    }
  }
  function YT(t, e, n, i) {
    var s = W.T;
    W.T = null;
    var u = lt.p;
    try {
      lt.p = 8, Gc(t, e, n, i);
    } finally {
      lt.p = u, W.T = s;
    }
  }
  function Gc(t, e, n, i) {
    if (La) {
      var s = Xc(i);
      if (s === null)
        Ac(
          t,
          e,
          i,
          Nu,
          n
        ), _p(t, i);
      else if (GT(
        s,
        t,
        e,
        n,
        i
      ))
        i.stopPropagation();
      else if (_p(t, i), e & 4 && -1 < qT.indexOf(t)) {
        for (; s !== null; ) {
          var u = $i(s);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = bi(u.pendingLanes);
                  if (c !== 0) {
                    var m = u;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; c; ) {
                      var T = 1 << 31 - ze(c);
                      m.entanglements[1] |= T, c &= ~T;
                    }
                    Sn(u), (At & 6) === 0 && (pu = Ce() + 500, Vl(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = Di(u, 2), m !== null && De(m, u, 2), Su(), qc(u, 2);
            }
          if (u = Xc(i), u === null && Ac(
            t,
            e,
            i,
            Nu,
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
  function Xc(t) {
    return t = Oo(t), Qc(t);
  }
  var Nu = null;
  function Qc(t) {
    if (Nu = null, t = Ei(t), t !== null) {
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
    return Nu = t, null;
  }
  function Np(t) {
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
        switch ($0()) {
          case ph:
            return 2;
          case gh:
            return 8;
          case cs:
          case t1:
            return 32;
          case vh:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Zc = !1, fi = null, hi = null, di = null, ql = /* @__PURE__ */ new Map(), Gl = /* @__PURE__ */ new Map(), mi = [], qT = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function _p(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        fi = null;
        break;
      case "dragenter":
      case "dragleave":
        hi = null;
        break;
      case "mouseover":
      case "mouseout":
        di = null;
        break;
      case "pointerover":
      case "pointerout":
        ql.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Gl.delete(e.pointerId);
    }
  }
  function Xl(t, e, n, i, s, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: n,
      eventSystemFlags: i,
      nativeEvent: u,
      targetContainers: [s]
    }, e !== null && (e = $i(e), e !== null && zp(e)), t) : (t.eventSystemFlags |= i, e = t.targetContainers, s !== null && e.indexOf(s) === -1 && e.push(s), t);
  }
  function GT(t, e, n, i, s) {
    switch (e) {
      case "focusin":
        return fi = Xl(
          fi,
          t,
          e,
          n,
          i,
          s
        ), !0;
      case "dragenter":
        return hi = Xl(
          hi,
          t,
          e,
          n,
          i,
          s
        ), !0;
      case "mouseover":
        return di = Xl(
          di,
          t,
          e,
          n,
          i,
          s
        ), !0;
      case "pointerover":
        var u = s.pointerId;
        return ql.set(
          u,
          Xl(
            ql.get(u) || null,
            t,
            e,
            n,
            i,
            s
          )
        ), !0;
      case "gotpointercapture":
        return u = s.pointerId, Gl.set(
          u,
          Xl(
            Gl.get(u) || null,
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
  function Vp(t) {
    var e = Ei(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (e = n.tag, e === 13) {
          if (e = h(n), e !== null) {
            t.blockedOn = e, Mh(t.priority, function() {
              Rp(n);
            });
            return;
          }
        } else if (e === 31) {
          if (e = y(n), e !== null) {
            t.blockedOn = e, Mh(t.priority, function() {
              Rp(n);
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
  function _u(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = Xc(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var i = new n.constructor(
          n.type,
          n
        );
        Co = i, n.target.dispatchEvent(i), Co = null;
      } else
        return e = $i(n), e !== null && zp(e), t.blockedOn = n, !1;
      e.shift();
    }
    return !0;
  }
  function jp(t, e, n) {
    _u(t) && n.delete(e);
  }
  function XT() {
    Zc = !1, fi !== null && _u(fi) && (fi = null), hi !== null && _u(hi) && (hi = null), di !== null && _u(di) && (di = null), ql.forEach(jp), Gl.forEach(jp);
  }
  function Vu(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Zc || (Zc = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      XT
    )));
  }
  var ju = null;
  function wp(t) {
    ju !== t && (ju = t, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        ju === t && (ju = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e], i = t[e + 1], s = t[e + 2];
          if (typeof i != "function") {
            if (Qc(i || n) === null)
              continue;
            break;
          }
          var u = $i(n);
          u !== null && (t.splice(e, 3), e -= 3, Dr(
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
  function Ya(t) {
    function e(T) {
      return Vu(T, t);
    }
    fi !== null && Vu(fi, t), hi !== null && Vu(hi, t), di !== null && Vu(di, t), ql.forEach(e), Gl.forEach(e);
    for (var n = 0; n < mi.length; n++) {
      var i = mi[n];
      i.blockedOn === t && (i.blockedOn = null);
    }
    for (; 0 < mi.length && (n = mi[0], n.blockedOn === null); )
      Vp(n), n.blockedOn === null && mi.shift();
    if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
      for (i = 0; i < n.length; i += 3) {
        var s = n[i], u = n[i + 1], c = s[be] || null;
        if (typeof u == "function")
          c || wp(n);
        else if (c) {
          var m = null;
          if (u && u.hasAttribute("formAction")) {
            if (s = u, c = u[be] || null)
              m = c.formAction;
            else if (Qc(s) !== null) continue;
          } else m = c.action;
          typeof m == "function" ? n[i + 1] = m : (n.splice(i, 3), i -= 3), wp(n);
        }
      }
  }
  function Up() {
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
  function Kc(t) {
    this._internalRoot = t;
  }
  wu.prototype.render = Kc.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var n = e.current, i = Ue();
    Cp(n, i, t, e, null, null);
  }, wu.prototype.unmount = Kc.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Cp(t.current, 2, null, t, null, null), Su(), e[Ii] = null;
    }
  };
  function wu(t) {
    this._internalRoot = t;
  }
  wu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = xh();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < mi.length && e !== 0 && e < mi[n].priority; n++) ;
      mi.splice(n, 0, t), n === 0 && Vp(t);
    }
  };
  var Bp = l.version;
  if (Bp !== "19.3.1")
    throw Error(
      o(
        527,
        Bp,
        "19.3.1"
      )
    );
  lt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = v(e), t = t !== null ? g(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var QT = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Uu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Uu.isDisabled && Uu.supportsFiber)
      try {
        Wa = Uu.inject(
          QT
        ), Oe = Uu;
      } catch {
      }
  }
  return Zl.createRoot = function(t, e) {
    if (!f(t)) throw Error(o(299));
    var n = !1, i = "", s = Dm, u = Cm, c = Om;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (i = e.identifierPrefix), e.onUncaughtError !== void 0 && (s = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError)), e = Mp(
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
      Up
    ), t[Ii] = e.current, Ec(t), new Kc(e);
  }, Zl.hydrateRoot = function(t, e, n) {
    if (!f(t)) throw Error(o(299));
    var i = !1, s = "", u = Dm, c = Cm, m = Om, T = null;
    return n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (m = n.onRecoverableError), n.formState !== void 0 && (T = n.formState)), e = Mp(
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
      Up
    ), e.context = Dp(null), n = e.current, i = Ue(), i = bo(i), s = In(i), s.callback = null, $n(n, s, i), n = i, e.current.lanes = n, $a(e, n), Sn(e), t[Ii] = e.current, Ec(t), new wu(e);
  }, Zl.version = "19.3.1", Zl;
}
var Jp;
function $T() {
  if (Jp) return Fc.exports;
  Jp = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (l) {
        console.error(l);
      }
  }
  return a(), Fc.exports = IT(), Fc.exports;
}
var tb = $T(), eb = rv();
const cv = k.createContext({});
function nb(a) {
  const l = k.useRef(null);
  return l.current === null && (l.current = a()), l.current;
}
const ib = typeof window < "u", ab = ib ? k.useLayoutEffect : k.useEffect, qf = /* @__PURE__ */ k.createContext(null);
function Gf(a, l) {
  a.indexOf(l) === -1 && a.push(l);
}
function Fu(a, l) {
  const r = a.indexOf(l);
  r > -1 && a.splice(r, 1);
}
const An = (a, l, r) => r > l ? l : r < a ? a : r;
let so = () => {
};
const gi = {}, fv = (a) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(a), hv = (a) => typeof a == "object" && a !== null, dv = (a) => /^0[^.\s]+$/u.test(a);
// @__NO_SIDE_EFFECTS__
function mv(a) {
  let l;
  return () => (l === void 0 && (l = a()), l);
}
const Fe = /* @__NO_SIDE_EFFECTS__ */ (a) => a, ns = (...a) => a.reduce((l, r) => (o) => r(l(o))), Il = /* @__NO_SIDE_EFFECTS__ */ (a, l, r) => {
  const o = l - a;
  return o ? (r - a) / o : 1;
};
class Xf {
  constructor() {
    this.subscriptions = [];
  }
  add(l) {
    return Gf(this.subscriptions, l), () => Fu(this.subscriptions, l);
  }
  notify(l, r, o) {
    const f = this.subscriptions.length;
    if (f)
      if (f === 1)
        this.subscriptions[0](l, r, o);
      else
        for (let d = 0; d < f; d++) {
          const h = this.subscriptions[d];
          h && h(l, r, o);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const He = /* @__NO_SIDE_EFFECTS__ */ (a) => a * 1e3, Pe = /* @__NO_SIDE_EFFECTS__ */ (a) => a / 1e3, yv = /* @__NO_SIDE_EFFECTS__ */ (a, l) => l ? a * (1e3 / l) : 0, pv = (a, l, r) => (((1 - 3 * r + 3 * l) * a + (3 * r - 6 * l)) * a + 3 * l) * a, lb = 1e-7, sb = 12;
function ub(a, l, r, o, f) {
  let d, h, y = 0;
  do
    h = l + (r - l) / 2, d = pv(h, o, f) - a, d > 0 ? r = h : l = h;
  while (Math.abs(d) > lb && ++y < sb);
  return h;
}
// @__NO_SIDE_EFFECTS__
function is(a, l, r, o) {
  if (a === l && r === o)
    return Fe;
  const f = (d) => ub(d, 0, 1, a, r);
  return (d) => d === 0 || d === 1 ? d : pv(f(d), l, o);
}
const gv = /* @__NO_SIDE_EFFECTS__ */ (a) => (l) => l <= 0.5 ? a(2 * l) / 2 : (2 - a(2 * (1 - l))) / 2, vv = /* @__NO_SIDE_EFFECTS__ */ (a) => (l) => 1 - a(1 - l), Sv = /* @__PURE__ */ is(0.33, 1.53, 0.69, 0.99), Qf = /* @__PURE__ */ vv(Sv), Tv = /* @__PURE__ */ gv(Qf), bv = (a) => a >= 1 ? 1 : (a *= 2) < 1 ? 0.5 * Qf(a) : 0.5 * (2 - Math.pow(2, -10 * (a - 1))), Zf = (a) => 1 - Math.sin(Math.acos(a)), Ev = /* @__PURE__ */ vv(Zf), Av = /* @__PURE__ */ gv(Zf), ob = /* @__PURE__ */ is(0.42, 0, 1, 1), rb = /* @__PURE__ */ is(0, 0, 0.58, 1), xv = /* @__PURE__ */ is(0.42, 0, 0.58, 1), cb = /* @__NO_SIDE_EFFECTS__ */ (a) => Array.isArray(a) && typeof a[0] != "number", Mv = /* @__NO_SIDE_EFFECTS__ */ (a) => Array.isArray(a) && typeof a[0] == "number", fb = {
  linear: Fe,
  easeIn: ob,
  easeInOut: xv,
  easeOut: rb,
  circIn: Zf,
  circInOut: Av,
  circOut: Ev,
  backIn: Qf,
  backInOut: Tv,
  backOut: Sv,
  anticipate: bv
}, hb = (a) => typeof a == "string", Pp = (a) => {
  if (/* @__PURE__ */ Mv(a)) {
    so(a.length === 4);
    const [l, r, o, f] = a;
    return /* @__PURE__ */ is(l, r, o, f);
  } else if (hb(a))
    return fb[a];
  return a;
}, Bu = [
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
function db(a) {
  let l = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), o = !1, f = !1;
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
      const j = p && o ? l : r;
      return g && d.add(v), j.add(v), v;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (v) => {
      r.delete(v), d.delete(v);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (v) => {
      if (h = v, o) {
        f = !0;
        return;
      }
      o = !0;
      const g = l;
      l = r, r = g, l.forEach(y), l.clear(), o = !1, f && (f = !1, S.process(v));
    }
  };
  return S;
}
const mb = 40;
function Dv(a, l) {
  let r = !1, o = !0;
  const f = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, d = () => r = !0, h = Bu.reduce((G, Q) => (G[Q] = db(d), G), {}), { setup: y, read: S, resolveKeyframes: v, preUpdate: g, update: p, preRender: b, render: j, postRender: N } = h, U = () => {
    const G = gi.useManualTiming, Q = G ? f.timestamp : performance.now();
    r = !1, G || (f.delta = o ? 1e3 / 60 : Math.max(Math.min(Q - f.timestamp, mb), 1)), f.timestamp = Q, f.isProcessing = !0, y.process(f), S.process(f), v.process(f), g.process(f), p.process(f), b.process(f), j.process(f), N.process(f), f.isProcessing = !1, r && l && (o = !1, a(U));
  }, w = () => {
    r = !0, o = !0, f.isProcessing || a(U);
  };
  return { schedule: Bu.reduce((G, Q) => {
    const at = h[Q];
    return G[Q] = (ft, K = !1, X = !1) => (r || w(), at.schedule(ft, K, X)), G;
  }, {}), cancel: (G) => {
    for (let Q = 0; Q < Bu.length; Q++)
      h[Bu[Q]].cancel(G);
  }, state: f, steps: h };
}
const { schedule: jt, cancel: vi, state: fe, steps: $c } = /* @__PURE__ */ Dv(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Fe, !0);
let qu;
function yb() {
  qu = void 0;
}
const Se = {
  now: () => (qu === void 0 && Se.set(fe.isProcessing || gi.useManualTiming ? fe.timestamp : performance.now()), qu),
  set: (a) => {
    qu = a, queueMicrotask(yb);
  }
}, Cv = (a) => (l) => typeof l == "string" && l.startsWith(a), Ov = /* @__PURE__ */ Cv("--"), pb = /* @__PURE__ */ Cv("var(--"), Kf = (a) => pb(a) ? gb.test(a.split("/*")[0].trim()) : !1, gb = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Fp(a) {
  return typeof a != "string" ? !1 : a.split("/*")[0].includes("var(--");
}
const Ja = {
  test: (a) => typeof a == "number",
  parse: parseFloat,
  transform: (a) => a
}, $l = {
  ...Ja,
  transform: (a) => An(0, 1, a)
}, Hu = {
  ...Ja,
  default: 1
}, Pl = (a) => Math.round(a * 1e5) / 1e5, Jf = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function vb(a) {
  return a == null;
}
const Sb = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Pf = (a, l) => (r) => !!(typeof r == "string" && Sb.test(r) && r.startsWith(a) || l && !vb(r) && Object.prototype.hasOwnProperty.call(r, l)), zv = (a, l, r) => (o) => {
  if (typeof o != "string")
    return o;
  const [f, d, h, y] = o.match(Jf);
  return {
    [a]: parseFloat(f),
    [l]: parseFloat(d),
    [r]: parseFloat(h),
    alpha: y !== void 0 ? parseFloat(y) : 1
  };
}, Tb = (a) => An(0, 255, a), tf = {
  ...Ja,
  transform: (a) => Math.round(Tb(a))
}, Ki = {
  test: /* @__PURE__ */ Pf("rgb", "red"),
  parse: /* @__PURE__ */ zv("red", "green", "blue"),
  transform: ({ red: a, green: l, blue: r, alpha: o = 1 }) => "rgba(" + tf.transform(a) + ", " + tf.transform(l) + ", " + tf.transform(r) + ", " + Pl($l.transform(o)) + ")"
};
function bb(a) {
  let l = "", r = "", o = "", f = "";
  return a.length > 5 ? (l = a.substring(1, 3), r = a.substring(3, 5), o = a.substring(5, 7), f = a.substring(7, 9)) : (l = a.substring(1, 2), r = a.substring(2, 3), o = a.substring(3, 4), f = a.substring(4, 5), l += l, r += r, o += o, f += f), {
    red: parseInt(l, 16),
    green: parseInt(r, 16),
    blue: parseInt(o, 16),
    alpha: f ? parseInt(f, 16) / 255 : 1
  };
}
const pf = {
  test: /* @__PURE__ */ Pf("#"),
  parse: bb,
  transform: Ki.transform
}, as = /* @__NO_SIDE_EFFECTS__ */ (a) => ({
  test: (l) => typeof l == "string" && l.endsWith(a) && l.split(" ").length === 1,
  parse: parseFloat,
  transform: (l) => `${l}${a}`
}), Yn = /* @__PURE__ */ as("deg"), En = /* @__PURE__ */ as("%"), F = /* @__PURE__ */ as("px"), Eb = /* @__PURE__ */ as("vh"), Ab = /* @__PURE__ */ as("vw"), kp = {
  ...En,
  parse: (a) => En.parse(a) / 100,
  transform: (a) => En.transform(a * 100)
}, Ga = {
  test: /* @__PURE__ */ Pf("hsl", "hue"),
  parse: /* @__PURE__ */ zv("hue", "saturation", "lightness"),
  transform: ({ hue: a, saturation: l, lightness: r, alpha: o = 1 }) => "hsla(" + Math.round(a) + ", " + En.transform(Pl(l)) + ", " + En.transform(Pl(r)) + ", " + Pl($l.transform(o)) + ")"
}, Pt = {
  test: (a) => Ki.test(a) || pf.test(a) || Ga.test(a),
  parse: (a) => Ki.test(a) ? Ki.parse(a) : Ga.test(a) ? Ga.parse(a) : pf.parse(a),
  transform: (a) => typeof a == "string" ? a : a.hasOwnProperty("red") ? Ki.transform(a) : Ga.transform(a),
  getAnimatableNone: (a) => {
    const l = Pt.parse(a);
    return l.alpha = 0, Pt.transform(l);
  }
}, xb = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Mb(a) {
  return isNaN(a) && typeof a == "string" && (a.match(Jf)?.length || 0) + (a.match(xb)?.length || 0) > 0;
}
const Rv = "number", Nv = "color", Db = "var", Cb = "var(", Wp = "${}", Ob = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Za(a) {
  const l = a.toString(), r = [], o = {
    color: [],
    number: [],
    var: []
  }, f = [];
  let d = 0;
  const y = l.replace(Ob, (S) => (Pt.test(S) ? (o.color.push(d), f.push(Nv), r.push(Pt.parse(S))) : S.startsWith(Cb) ? (o.var.push(d), f.push(Db), r.push(S)) : (o.number.push(d), f.push(Rv), r.push(parseFloat(S))), ++d, Wp)).split(Wp);
  return { values: r, split: y, indexes: o, types: f };
}
function zb(a) {
  return Za(a).values;
}
function _v({ split: a, types: l }) {
  const r = a.length;
  return (o) => {
    let f = "";
    for (let d = 0; d < r; d++)
      if (f += a[d], o[d] !== void 0) {
        const h = l[d];
        h === Rv ? f += Pl(o[d]) : h === Nv ? f += Pt.transform(o[d]) : f += o[d];
      }
    return f;
  };
}
function Rb(a) {
  return _v(Za(a));
}
const Nb = (a) => typeof a == "number" ? 0 : Pt.test(a) ? Pt.getAnimatableNone(a) : a, _b = (a, l) => typeof a == "number" ? l?.trim().endsWith("/") ? a : 0 : Nb(a);
function Vb(a) {
  const l = Za(a);
  return _v(l)(l.values.map((o, f) => _b(o, l.split[f])));
}
const sn = {
  test: Mb,
  parse: zb,
  createTransformer: Rb,
  getAnimatableNone: Vb
};
function ef(a, l, r) {
  return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? a + (l - a) * 6 * r : r < 1 / 2 ? l : r < 2 / 3 ? a + (l - a) * (2 / 3 - r) * 6 : a;
}
function jb({ hue: a, saturation: l, lightness: r, alpha: o }) {
  a /= 360, l /= 100, r /= 100;
  let f = 0, d = 0, h = 0;
  if (!l)
    f = d = h = r;
  else {
    const y = r < 0.5 ? r * (1 + l) : r + l - r * l, S = 2 * r - y;
    f = ef(S, y, a + 1 / 3), d = ef(S, y, a), h = ef(S, y, a - 1 / 3);
  }
  return {
    red: Math.round(f * 255),
    green: Math.round(d * 255),
    blue: Math.round(h * 255),
    alpha: o
  };
}
function ku(a, l) {
  return (r) => r > 0 ? l : a;
}
const Vt = (a, l, r) => a + (l - a) * r, nf = (a, l, r) => {
  const o = a * a, f = r * (l * l - o) + o;
  return f < 0 ? 0 : Math.sqrt(f);
}, wb = [pf, Ki, Ga], Ub = (a) => wb.find((l) => l.test(a));
function Ip(a) {
  const l = Ub(a);
  if (!l)
    return !1;
  let r = l.parse(a);
  return l === Ga && (r = jb(r)), r;
}
const $p = (a, l) => {
  const r = Ip(a), o = Ip(l);
  if (!r || !o)
    return ku(a, l);
  const f = { ...r };
  return (d) => (f.red = nf(r.red, o.red, d), f.green = nf(r.green, o.green, d), f.blue = nf(r.blue, o.blue, d), f.alpha = Vt(r.alpha, o.alpha, d), Ki.transform(f));
}, gf = /* @__PURE__ */ new Set(["none", "hidden"]);
function Bb(a, l) {
  return gf.has(a) ? (r) => r <= 0 ? a : l : (r) => r >= 1 ? l : a;
}
function Hb(a, l) {
  return (r) => Vt(a, l, r);
}
function Ff(a) {
  return typeof a == "number" ? Hb : typeof a == "string" ? Kf(a) ? ku : Pt.test(a) ? $p : qb : Array.isArray(a) ? Vv : typeof a == "object" ? Pt.test(a) ? $p : Lb : ku;
}
function Vv(a, l) {
  const r = [...a], o = r.length, f = a.map((d, h) => Ff(d)(d, l[h]));
  return (d) => {
    for (let h = 0; h < o; h++)
      r[h] = f[h](d);
    return r;
  };
}
function Lb(a, l) {
  const r = { ...a, ...l }, o = {};
  for (const f in r)
    a[f] !== void 0 && l[f] !== void 0 && (o[f] = Ff(a[f])(a[f], l[f]));
  return (f) => {
    for (const d in o)
      r[d] = o[d](f);
    return r;
  };
}
function Yb(a, l) {
  const r = [], o = { color: 0, var: 0, number: 0 };
  for (let f = 0; f < l.values.length; f++) {
    const d = l.types[f], h = a.indexes[d][o[d]], y = a.values[h] ?? 0;
    r[f] = y, o[d]++;
  }
  return r;
}
const qb = (a, l) => {
  const r = sn.createTransformer(l), o = Za(a), f = Za(l);
  return o.indexes.var.length === f.indexes.var.length && o.indexes.color.length === f.indexes.color.length && o.indexes.number.length >= f.indexes.number.length ? gf.has(a) && !f.values.length || gf.has(l) && !o.values.length ? Bb(a, l) : ns(Vv(Yb(o, f), f.values), r) : ku(a, l);
};
function jv(a, l, r) {
  return typeof a == "number" && typeof l == "number" && typeof r == "number" ? Vt(a, l, r) : Ff(a)(a, l);
}
const Gb = (a) => {
  const l = ({ timestamp: r }) => a(r);
  return {
    start: (r = !0) => jt.update(l, r),
    stop: () => vi(l),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => fe.isProcessing ? fe.timestamp : Se.now()
  };
}, wv = (a, l, r = 10) => {
  let o = "";
  const f = Math.max(Math.round(l / r), 2);
  for (let d = 0; d < f; d++)
    o += Math.round(a(d / (f - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${o.substring(0, o.length - 2)})`;
}, Wu = 2e4;
function kf(a) {
  let l = 0;
  const r = 50;
  let o = a.next(l);
  for (; !o.done && l < Wu; )
    l += r, o = a.next(l);
  return l >= Wu ? 1 / 0 : l;
}
function Xb(a, l = 100, r) {
  const o = r({ ...a, keyframes: [0, l] }), f = Math.min(kf(o), Wu);
  return {
    type: "keyframes",
    ease: (d) => o.next(f * d).value / l,
    duration: /* @__PURE__ */ Pe(f)
  };
}
const Gt = {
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
function vf(a, l) {
  return a * Math.sqrt(1 - l * l);
}
const Qb = 12;
function Zb(a, l, r) {
  let o = r;
  for (let f = 1; f < Qb; f++)
    o = o - a(o) / l(o);
  return o;
}
const af = 1e-3;
function Kb({ duration: a = Gt.duration, bounce: l = Gt.bounce, velocity: r = Gt.velocity, mass: o = Gt.mass }) {
  let f, d, h = 1 - l;
  h = An(Gt.minDamping, Gt.maxDamping, h), a = An(Gt.minDuration, Gt.maxDuration, /* @__PURE__ */ Pe(a)), h < 1 ? (f = (v) => {
    const g = v * h, p = g * a, b = g - r, j = vf(v, h), N = Math.exp(-p);
    return af - b / j * N;
  }, d = (v) => {
    const p = v * h * a, b = p * r + r, j = Math.pow(h, 2) * Math.pow(v, 2) * a, N = Math.exp(-p), U = vf(Math.pow(v, 2), h);
    return (-f(v) + af > 0 ? -1 : 1) * ((b - j) * N) / U;
  }) : (f = (v) => {
    const g = Math.exp(-v * a), p = (v - r) * a + 1;
    return -af + g * p;
  }, d = (v) => {
    const g = Math.exp(-v * a), p = (r - v) * (a * a);
    return g * p;
  });
  const y = 5 / a, S = Zb(f, d, y);
  if (a = /* @__PURE__ */ He(a), isNaN(S))
    return {
      stiffness: Gt.stiffness,
      damping: Gt.damping,
      duration: a
    };
  {
    const v = Math.pow(S, 2) * o;
    return {
      stiffness: v,
      damping: h * 2 * Math.sqrt(o * v),
      duration: a
    };
  }
}
const Jb = ["duration", "bounce"], Pb = ["stiffness", "damping", "mass"];
function tg(a, l) {
  return l.some((r) => a[r] !== void 0);
}
function Fb(a) {
  let l = {
    velocity: Gt.velocity,
    stiffness: Gt.stiffness,
    damping: Gt.damping,
    mass: Gt.mass,
    isResolvedFromDuration: !1,
    ...a
  };
  if (!tg(a, Pb) && tg(a, Jb))
    if (l.velocity = 0, a.visualDuration) {
      const r = a.visualDuration, o = 2 * Math.PI / (r * 1.2), f = o * o, d = 2 * An(0.05, 1, 1 - (a.bounce || 0)) * Math.sqrt(f);
      l = {
        ...l,
        mass: Gt.mass,
        stiffness: f,
        damping: d
      };
    } else {
      const r = Kb({ ...a, velocity: 0 });
      l = {
        ...l,
        ...r,
        mass: Gt.mass
      }, l.isResolvedFromDuration = !0;
    }
  return l;
}
function Iu(a = Gt.visualDuration, l = Gt.bounce) {
  const r = typeof a != "object" ? {
    visualDuration: a,
    keyframes: [0, 1],
    bounce: l
  } : a;
  let { restSpeed: o, restDelta: f } = r;
  const d = r.keyframes[0], h = r.keyframes[r.keyframes.length - 1], y = { done: !1, value: d }, { stiffness: S, damping: v, mass: g, duration: p, velocity: b, isResolvedFromDuration: j } = Fb({
    ...r,
    velocity: -/* @__PURE__ */ Pe(r.velocity || 0)
  }), N = b || 0, U = v / (2 * Math.sqrt(S * g)), w = h - d, H = /* @__PURE__ */ Pe(Math.sqrt(S / g)), q = Math.abs(w) < 5;
  o || (o = q ? Gt.restSpeed.granular : Gt.restSpeed.default), f || (f = q ? Gt.restDelta.granular : Gt.restDelta.default);
  let G, Q, at, ft, K, X;
  if (U < 1)
    at = vf(H, U), ft = (N + U * H * w) / at, G = ($) => {
      const vt = Math.exp(-U * H * $);
      return h - vt * (ft * Math.sin(at * $) + w * Math.cos(at * $));
    }, K = U * H * ft + w * at, X = U * H * w - ft * at, Q = ($) => Math.exp(-U * H * $) * (K * Math.sin(at * $) + X * Math.cos(at * $));
  else if (U === 1) {
    G = (vt) => h - Math.exp(-H * vt) * (w + (N + H * w) * vt);
    const $ = N + H * w;
    Q = (vt) => Math.exp(-H * vt) * (H * $ * vt - N);
  } else {
    const $ = H * Math.sqrt(U * U - 1);
    G = (Wt) => {
      const Rt = Math.exp(-U * H * Wt), L = Math.min($ * Wt, 300);
      return h - Rt * ((N + U * H * w) * Math.sinh(L) + $ * w * Math.cosh(L)) / $;
    };
    const vt = (N + U * H * w) / $, zt = U * H * vt - w * $, de = U * H * w - vt * $;
    Q = (Wt) => {
      const Rt = Math.exp(-U * H * Wt), L = Math.min($ * Wt, 300);
      return Rt * (zt * Math.sinh(L) + de * Math.cosh(L));
    };
  }
  const Ot = {
    calculatedDuration: j && p || null,
    velocity: ($) => /* @__PURE__ */ He(Q($)),
    next: ($) => {
      if (!j && U < 1) {
        const zt = Math.exp(-U * H * $), de = Math.sin(at * $), Wt = Math.cos(at * $), Rt = h - zt * (ft * de + w * Wt), L = /* @__PURE__ */ He(zt * (K * de + X * Wt));
        return y.done = Math.abs(L) <= o && Math.abs(h - Rt) <= f, y.value = y.done ? h : Rt, y;
      }
      const vt = G($);
      if (j)
        y.done = $ >= p;
      else {
        const zt = /* @__PURE__ */ He(Q($));
        y.done = Math.abs(zt) <= o && Math.abs(h - vt) <= f;
      }
      return y.value = y.done ? h : vt, y;
    },
    toString: () => {
      const $ = Math.min(kf(Ot), Wu), vt = wv((zt) => Ot.next($ * zt).value, $, 30);
      return $ + "ms " + vt;
    },
    toTransition: () => {
    }
  };
  return Ot;
}
Iu.applyToOptions = (a) => {
  const l = Xb(a, 100, Iu);
  return a.ease = l.ease, a.duration = /* @__PURE__ */ He(l.duration), a.type = "keyframes", a;
};
const kb = 5;
function Uv(a, l, r) {
  const o = Math.max(l - kb, 0);
  return /* @__PURE__ */ yv(r - a(o), l - o);
}
function Sf({ keyframes: a, velocity: l = 0, power: r = 0.8, timeConstant: o = 325, bounceDamping: f = 10, bounceStiffness: d = 500, modifyTarget: h, min: y, max: S, restDelta: v = 0.5, restSpeed: g }) {
  const p = a[0], b = {
    done: !1,
    value: p
  }, j = (X) => y !== void 0 && X < y || S !== void 0 && X > S, N = (X) => y === void 0 ? S : S === void 0 || Math.abs(y - X) < Math.abs(S - X) ? y : S;
  let U = r * l;
  const w = p + U, H = h === void 0 ? w : h(w);
  H !== w && (U = H - p);
  const q = (X) => -U * Math.exp(-X / o), G = (X) => H + q(X), Q = (X) => {
    const Ot = q(X), $ = G(X);
    b.done = Math.abs(Ot) <= v, b.value = b.done ? H : $;
  };
  let at, ft;
  const K = (X) => {
    j(b.value) && (at = X, ft = Iu({
      keyframes: [b.value, N(b.value)],
      velocity: Uv(G, X, b.value),
      // TODO: This should be passing * 1000
      damping: f,
      stiffness: d,
      restDelta: v,
      restSpeed: g
    }));
  };
  return K(0), {
    calculatedDuration: null,
    next: (X) => {
      let Ot = !1;
      return !ft && at === void 0 && (Ot = !0, Q(X), K(X)), at !== void 0 && X >= at ? ft.next(X - at) : (!Ot && Q(X), b);
    }
  };
}
function Wb(a, l, r) {
  const o = [], f = r || gi.mix || jv, d = a.length - 1;
  for (let h = 0; h < d; h++) {
    let y = f(a[h], a[h + 1]);
    if (l) {
      const S = Array.isArray(l) ? l[h] || Fe : l;
      y = ns(S, y);
    }
    o.push(y);
  }
  return o;
}
function Ib(a, l, { clamp: r = !0, ease: o, mixer: f } = {}) {
  const d = a.length;
  if (so(d === l.length), d === 1)
    return () => l[0];
  if (d === 2 && l[0] === l[1])
    return () => l[1];
  const h = a[0] === a[1];
  a[0] > a[d - 1] && (a = [...a].reverse(), l = [...l].reverse());
  const y = Wb(l, o, f), S = y.length, v = (g) => {
    if (h && g < a[0])
      return l[0];
    let p = 0;
    if (S > 1)
      for (; p < a.length - 2 && !(g < a[p + 1]); p++)
        ;
    const b = /* @__PURE__ */ Il(a[p], a[p + 1], g);
    return y[p](b);
  };
  return r ? (g) => v(An(a[0], a[d - 1], g)) : v;
}
function $b(a, l) {
  const r = a[a.length - 1];
  for (let o = 1; o <= l; o++) {
    const f = /* @__PURE__ */ Il(0, l, o);
    a.push(Vt(r, 1, f));
  }
}
function tE(a) {
  const l = [0];
  return $b(l, a.length - 1), l;
}
function eE(a, l) {
  return a.map((r) => r * l);
}
function nE(a, l) {
  return a.map(() => l || xv).splice(0, a.length - 1);
}
function Fl({ duration: a = 300, keyframes: l, times: r, ease: o = "easeInOut" }) {
  const f = /* @__PURE__ */ cb(o) ? o.map(Pp) : Pp(o), d = {
    done: !1,
    value: l[0]
  }, h = eE(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    r && r.length === l.length ? r : tE(l),
    a
  ), y = Ib(h, l, {
    ease: Array.isArray(f) ? f : nE(l, f)
  });
  return {
    calculatedDuration: a,
    next: (S) => (d.value = y(S), d.done = S >= a, d)
  };
}
const iE = (a) => a !== null;
function uo(a, { repeat: l, repeatType: r = "loop" }, o, f = 1) {
  const d = a.filter(iE), y = f < 0 || l && r !== "loop" && l % 2 === 1 ? 0 : d.length - 1;
  return !y || o === void 0 ? d[y] : o;
}
const aE = {
  decay: Sf,
  inertia: Sf,
  tween: Fl,
  keyframes: Fl,
  spring: Iu
};
function Bv(a) {
  typeof a.type == "string" && (a.type = aE[a.type]);
}
class Wf {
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
  then(l, r) {
    return this.finished.then(l, r);
  }
}
const lE = (a) => a / 100;
class $u extends Wf {
  constructor(l) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      const { motionValue: r } = this.options;
      r && r.updatedAt !== Se.now() && this.tick(Se.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = l, this.initAnimation(), this.play(), l.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: l } = this;
    Bv(l);
    const { type: r = Fl, repeat: o = 0, repeatDelay: f = 0, repeatType: d, velocity: h = 0 } = l;
    let { keyframes: y } = l;
    const S = r || Fl;
    S !== Fl && typeof y[0] != "number" && (this.mixKeyframes = ns(lE, jv(y[0], y[1])), y = [0, 100]);
    const v = S({ ...l, keyframes: y });
    d === "mirror" && (this.mirroredGenerator = S({
      ...l,
      keyframes: [...y].reverse(),
      velocity: -h
    })), v.calculatedDuration === null && (v.calculatedDuration = kf(v));
    const { calculatedDuration: g } = v;
    this.calculatedDuration = g, this.resolvedDuration = g + f, this.totalDuration = this.resolvedDuration * (o + 1) - f, this.generator = v;
  }
  updateTime(l) {
    const r = Math.round(l - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = r;
  }
  tick(l, r = !1) {
    const { generator: o, totalDuration: f, mixKeyframes: d, mirroredGenerator: h, resolvedDuration: y, calculatedDuration: S } = this;
    if (this.startTime === null)
      return o.next(0);
    const { delay: v = 0, keyframes: g, repeat: p, repeatType: b, repeatDelay: j, type: N, onUpdate: U, finalKeyframe: w } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, l) : this.speed < 0 && (this.startTime = Math.min(l - f / this.speed, this.startTime)), r ? this.currentTime = l : this.updateTime(l);
    const H = this.currentTime - v * (this.playbackSpeed >= 0 ? 1 : -1), q = this.playbackSpeed >= 0 ? H < 0 : H > f;
    this.currentTime = Math.max(H, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = f);
    let G = this.currentTime, Q = o;
    if (p) {
      const X = Math.min(this.currentTime, f) / y;
      let Ot = Math.floor(X), $ = X % 1;
      !$ && X >= 1 && ($ = 1), $ === 1 && Ot--, Ot = Math.min(Ot, p + 1), Ot % 2 && (b === "reverse" ? ($ = 1 - $, j && ($ -= j / y)) : b === "mirror" && (Q = h)), G = An(0, 1, $) * y;
    }
    let at;
    q ? (this.delayState.value = g[0], at = this.delayState) : at = Q.next(G), d && !q && (at.value = d(at.value));
    let { done: ft } = at;
    !q && S !== null && (ft = this.playbackSpeed >= 0 ? this.currentTime >= f : this.currentTime <= 0);
    const K = this.holdTime === null && (this.state === "finished" || this.state === "running" && ft);
    return K && N !== Sf && (at.value = uo(g, this.options, w, this.speed)), U && U(at.value), K && this.finish(), at;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(l, r) {
    return this.finished.then(l, r);
  }
  get duration() {
    return /* @__PURE__ */ Pe(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: l = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Pe(l);
  }
  get time() {
    return /* @__PURE__ */ Pe(this.currentTime);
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
    const r = this.generator.next(l).value;
    return Uv((o) => this.generator.next(o).value, l, r);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(l) {
    const r = this.playbackSpeed !== l;
    r && this.driver && this.updateTime(Se.now()), this.playbackSpeed = l, r && this.driver && (this.time = /* @__PURE__ */ Pe(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: l = Gb, startTime: r } = this.options;
    this.driver || (this.driver = l((f) => this.tick(f))), this.options.onPlay?.();
    const o = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = o) : this.holdTime !== null ? this.startTime = o - this.holdTime : this.startTime || (this.startTime = r ?? o), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(Se.now()), this.holdTime = this.currentTime;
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
function sE(a) {
  for (let l = 1; l < a.length; l++)
    a[l] ?? (a[l] = a[l - 1]);
}
const Ji = (a) => a * 180 / Math.PI, Tf = (a) => {
  const l = Ji(Math.atan2(a[1], a[0]));
  return bf(l);
}, uE = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (a) => (Math.abs(a[0]) + Math.abs(a[3])) / 2,
  rotate: Tf,
  rotateZ: Tf,
  skewX: (a) => Ji(Math.atan(a[1])),
  skewY: (a) => Ji(Math.atan(a[2])),
  skew: (a) => (Math.abs(a[1]) + Math.abs(a[2])) / 2
}, bf = (a) => (a = a % 360, a < 0 && (a += 360), a), eg = Tf, ng = (a) => Math.sqrt(a[0] * a[0] + a[1] * a[1]), ig = (a) => Math.sqrt(a[4] * a[4] + a[5] * a[5]), oE = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: ng,
  scaleY: ig,
  scale: (a) => (ng(a) + ig(a)) / 2,
  rotateX: (a) => bf(Ji(Math.atan2(a[6], a[5]))),
  rotateY: (a) => bf(Ji(Math.atan2(-a[2], a[0]))),
  rotateZ: eg,
  rotate: eg,
  skewX: (a) => Ji(Math.atan(a[4])),
  skewY: (a) => Ji(Math.atan(a[1])),
  skew: (a) => (Math.abs(a[1]) + Math.abs(a[4])) / 2
};
function Ef(a) {
  return a.includes("scale") ? 1 : 0;
}
function Af(a, l) {
  if (!a || a === "none")
    return Ef(l);
  const r = a.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let o, f;
  if (r)
    o = oE, f = r;
  else {
    const y = a.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    o = uE, f = y;
  }
  if (!f)
    return Ef(l);
  const d = o[l], h = f[1].split(",").map(cE);
  return typeof d == "function" ? d(h) : h[d];
}
const rE = (a, l) => {
  const { transform: r = "none" } = getComputedStyle(a);
  return Af(r, l);
};
function cE(a) {
  return parseFloat(a.trim());
}
const Pa = [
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
], Fa = /* @__PURE__ */ new Set([...Pa, "pathRotation"]), ag = (a) => a === Ja || a === F, fE = /* @__PURE__ */ new Set(["x", "y", "z"]), hE = Pa.filter((a) => !fE.has(a));
function dE(a) {
  const l = [];
  return hE.forEach((r) => {
    const o = a.getValue(r);
    o !== void 0 && (l.push([r, o.get()]), o.set(r.startsWith("scale") ? 1 : 0));
  }), l;
}
const pi = {
  // Dimensions
  width: ({ x: a }, { paddingLeft: l = "0", paddingRight: r = "0", boxSizing: o }) => {
    const f = a.max - a.min;
    return o === "border-box" ? f : f - parseFloat(l) - parseFloat(r);
  },
  height: ({ y: a }, { paddingTop: l = "0", paddingBottom: r = "0", boxSizing: o }) => {
    const f = a.max - a.min;
    return o === "border-box" ? f : f - parseFloat(l) - parseFloat(r);
  },
  top: (a, { top: l }) => parseFloat(l),
  left: (a, { left: l }) => parseFloat(l),
  bottom: ({ y: a }, { top: l }) => parseFloat(l) + (a.max - a.min),
  right: ({ x: a }, { left: l }) => parseFloat(l) + (a.max - a.min),
  // Transform
  x: (a, { transform: l }) => Af(l, "x"),
  y: (a, { transform: l }) => Af(l, "y")
};
pi.translateX = pi.x;
pi.translateY = pi.y;
const Pi = /* @__PURE__ */ new Set();
let xf = !1, Mf = !1, Df = !1;
function Hv() {
  if (Mf) {
    const a = Array.from(Pi).filter((o) => o.needsMeasurement), l = new Set(a.map((o) => o.element)), r = /* @__PURE__ */ new Map();
    l.forEach((o) => {
      const f = dE(o);
      f.length && (r.set(o, f), o.render());
    }), a.forEach((o) => o.measureInitialState()), l.forEach((o) => {
      o.render();
      const f = r.get(o);
      f && f.forEach(([d, h]) => {
        o.getValue(d)?.set(h);
      });
    }), a.forEach((o) => o.measureEndState()), a.forEach((o) => {
      o.suspendedScrollY !== void 0 && window.scrollTo(0, o.suspendedScrollY);
    });
  }
  Mf = !1, xf = !1, Pi.forEach((a) => a.complete(Df)), Pi.clear();
}
function Lv() {
  Pi.forEach((a) => {
    a.readKeyframes(), a.needsMeasurement && (Mf = !0);
  });
}
function mE() {
  Df = !0, Lv(), Hv(), Df = !1;
}
class If {
  constructor(l, r, o, f, d, h = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...l], this.onComplete = r, this.name = o, this.motionValue = f, this.element = d, this.isAsync = h;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Pi.add(this), xf || (xf = !0, jt.read(Lv), jt.resolveKeyframes(Hv))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: l, name: r, element: o, motionValue: f } = this;
    if (l[0] === null) {
      const d = f?.get(), h = l[l.length - 1];
      if (d !== void 0)
        l[0] = d;
      else if (o && r) {
        const y = o.readValue(r, h);
        y != null && (l[0] = y);
      }
      l[0] === void 0 && (l[0] = h), f && d === void 0 && f.set(l[0]);
    }
    sE(l);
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
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, l), Pi.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Pi.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const yE = (a) => a.startsWith("--");
function Yv(a, l, r) {
  yE(l) ? a.style.setProperty(l, r) : a.style[l] = r;
}
const pE = {};
function qv(a, l) {
  const r = /* @__PURE__ */ mv(a);
  return () => pE[l] ?? r();
}
const gE = /* @__PURE__ */ qv(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Gv = /* @__PURE__ */ qv(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Jl = ([a, l, r, o]) => `cubic-bezier(${a}, ${l}, ${r}, ${o})`, lg = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Jl([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Jl([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Jl([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Jl([0.33, 1.53, 0.69, 0.99])
};
function Xv(a, l) {
  if (a)
    return typeof a == "function" ? Gv() ? wv(a, l) : "ease-out" : /* @__PURE__ */ Mv(a) ? Jl(a) : Array.isArray(a) ? a.map((r) => Xv(r, l) || lg.easeOut) : lg[a];
}
function vE(a, l, r, { delay: o = 0, duration: f = 300, repeat: d = 0, repeatType: h = "loop", ease: y = "easeOut", times: S } = {}, v = void 0) {
  const g = {
    [l]: r
  };
  S && (g.offset = S);
  const p = Xv(y, f);
  Array.isArray(p) && (g.easing = p);
  const b = {
    delay: o,
    duration: f,
    easing: Array.isArray(p) ? "linear" : p,
    fill: "both",
    iterations: d + 1,
    direction: h === "reverse" ? "alternate" : "normal"
  };
  return v && (b.pseudoElement = v), a.animate(g, b);
}
function Qv(a) {
  return typeof a == "function" && "applyToOptions" in a;
}
function SE({ type: a, ...l }) {
  return Qv(a) && Gv() ? a.applyToOptions(l) : (l.duration ?? (l.duration = 300), l.ease ?? (l.ease = "easeOut"), l);
}
class Zv extends Wf {
  constructor(l) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !l)
      return;
    const { element: r, name: o, keyframes: f, pseudoElement: d, allowFlatten: h = !1, finalKeyframe: y, onComplete: S } = l;
    this.isPseudoElement = !!d, this.allowFlatten = h, this.options = l, so(typeof l.type != "string");
    const v = SE(l);
    this.animation = vE(r, o, f, v, d), v.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !d) {
        const g = uo(f, this.options, y, this.speed);
        this.updateMotionValue && this.updateMotionValue(g), Yv(r, o, g), this.animation.cancel();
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
    return /* @__PURE__ */ Pe(Number(l));
  }
  get iterationDuration() {
    const { delay: l = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Pe(l);
  }
  get time() {
    return /* @__PURE__ */ Pe(Number(this.animation.currentTime) || 0);
  }
  set time(l) {
    const r = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ He(l), r && this.animation.pause();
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
  attachTimeline({ timeline: l, rangeStart: r, rangeEnd: o, observe: f }) {
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, l && gE() ? (this.animation.timeline = l, r && (this.animation.rangeStart = r), o && (this.animation.rangeEnd = o), Fe) : f(this);
  }
}
const Kv = {
  anticipate: bv,
  backInOut: Tv,
  circInOut: Av
};
function TE(a) {
  return a in Kv;
}
function bE(a) {
  typeof a.ease == "string" && TE(a.ease) && (a.ease = Kv[a.ease]);
}
const lf = 10;
class EE extends Zv {
  constructor(l) {
    bE(l), Bv(l), super(l), l.startTime !== void 0 && l.autoplay !== !1 && (this.startTime = l.startTime), this.options = l;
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
    const { motionValue: r, onUpdate: o, onComplete: f, element: d, ...h } = this.options;
    if (!r)
      return;
    if (l !== void 0) {
      r.set(l);
      return;
    }
    const y = new $u({
      ...h,
      autoplay: !1
    }), S = Math.max(lf, Se.now() - this.startTime), v = An(0, lf, S - lf), g = y.sample(S).value, { name: p } = this.options;
    d && p && Yv(d, p, g), r.setWithVelocity(y.sample(Math.max(0, S - v)).value, g, v), y.stop();
  }
}
const sg = (a, l) => l === "zIndex" ? !1 : !!(typeof a == "number" || Array.isArray(a) || typeof a == "string" && // It's animatable if we have a string
(sn.test(a) || a === "0") && // And it contains numbers and/or colors
!a.startsWith("url("));
function AE(a) {
  const l = a[0];
  if (a.length === 1)
    return !0;
  for (let r = 0; r < a.length; r++)
    if (a[r] !== l)
      return !0;
}
function xE(a, l, r, o) {
  const f = a[0];
  if (f === null)
    return !1;
  if (l === "display" || l === "visibility")
    return !0;
  const d = a[a.length - 1], h = sg(f, l), y = sg(d, l);
  return !h || !y ? !1 : AE(a) || (r === "spring" || Qv(r)) && o;
}
function Cf(a) {
  a.duration = 0, a.type = "keyframes";
}
const Jv = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), ME = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function DE(a) {
  for (let l = 0; l < a.length; l++)
    if (typeof a[l] == "string" && ME.test(a[l]))
      return !0;
  return !1;
}
const CE = /* @__PURE__ */ new Set([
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
]), OE = /* @__PURE__ */ mv(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function zE(a) {
  const { motionValue: l, name: r, repeatDelay: o, repeatType: f, damping: d, type: h, keyframes: y } = a, S = l?.owner?.current;
  if (!(S instanceof HTMLElement) && !(S instanceof SVGElement))
    return !1;
  const { onUpdate: v, transformTemplate: g } = l.owner.getProps();
  return OE() && r && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Jv.has(r) || CE.has(r) && DE(y)) && (r !== "transform" || !g) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !v && !o && f !== "mirror" && d !== 0 && h !== "inertia";
}
const RE = 40;
class NE extends Wf {
  constructor({ autoplay: l = !0, delay: r = 0, type: o = "keyframes", repeat: f = 0, repeatDelay: d = 0, repeatType: h = "loop", keyframes: y, name: S, motionValue: v, element: g, ...p }) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = Se.now();
    const b = {
      autoplay: l,
      delay: r,
      type: o,
      repeat: f,
      repeatDelay: d,
      repeatType: h,
      name: S,
      motionValue: v,
      element: g,
      ...p
    }, j = g?.KeyframeResolver || If;
    this.keyframeResolver = new j(y, (N, U, w) => this.onKeyframesResolved(N, U, b, !w), S, v, g), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(l, r, o, f) {
    this.keyframeResolver = void 0;
    const { name: d, type: h, velocity: y, delay: S, isHandoff: v, onUpdate: g } = o;
    this.resolvedAt = Se.now();
    let p = !0;
    xE(l, d, h, y) || (p = !1, (gi.instantAnimations || !S) && g?.(uo(l, o, r)), l[0] = l[l.length - 1], Cf(o), o.repeat = 0);
    const j = {
      startTime: f ? this.resolvedAt ? this.resolvedAt - this.createdAt > RE ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: r,
      ...o,
      keyframes: l
    }, N = p && !v && zE(j), U = j.motionValue?.owner?.current;
    let w;
    if (N)
      try {
        w = new EE({
          ...j,
          element: U
        });
      } catch {
        w = new $u(j);
      }
    else
      w = new $u(j);
    w.finished.then(() => {
      this.notifyFinished();
    }).catch(Fe), this.pendingTimeline && (this.stopTimeline = w.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = w;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(l, r) {
    return this.finished.finally(l).then(() => {
    });
  }
  get animation() {
    return this._animation || (this.keyframeResolver?.resume(), mE()), this._animation;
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
function Pv(a, l, r, o = 0, f = 1) {
  const d = Array.from(a).sort((v, g) => v.sortNodePosition(g)).indexOf(l), h = a.size, y = (h - 1) * o;
  return typeof r == "function" ? r(d, h) : f === 1 ? d * o : y - d * o;
}
const ug = 30, _E = (a) => !isNaN(parseFloat(a));
class VE {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(l, r = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (o) => {
      const f = Se.now();
      if (this.updatedAt !== f && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(o), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
        for (const d of this.dependents)
          d.dirty();
    }, this.hasAnimated = !1, this.setCurrent(l), this.owner = r.owner;
  }
  setCurrent(l) {
    this.current = l, this.updatedAt = Se.now(), this.canTrackVelocity === null && l !== void 0 && (this.canTrackVelocity = _E(this.current));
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
  on(l, r) {
    this.events[l] || (this.events[l] = new Xf());
    const o = this.events[l].add(r);
    return l === "change" ? () => {
      o(), jt.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : o;
  }
  clearListeners() {
    for (const l in this.events)
      this.events[l].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(l, r) {
    this.passiveEffect = l, this.stopPassiveEffect = r;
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
  setWithVelocity(l, r, o) {
    this.set(r), this.prev = void 0, this.prevFrameValue = l, this.prevUpdatedAt = this.updatedAt - o;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(l, r = !0) {
    this.updateAndNotify(l), this.prev = l, this.prevUpdatedAt = this.prevFrameValue = void 0, r && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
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
    const l = Se.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || l - this.updatedAt > ug)
      return 0;
    const r = Math.min(this.updatedAt - this.prevUpdatedAt, ug);
    return /* @__PURE__ */ yv(parseFloat(this.current) - parseFloat(this.prevFrameValue), r);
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
    return this.stop(), new Promise((r) => {
      this.hasAnimated = !0, this.animation = l(r), this.events.animationStart && this.events.animationStart.notify();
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
function Ka(a, l) {
  return new VE(a, l);
}
function Fv(a, l) {
  if (a?.inherit && l) {
    const { inherit: r, ...o } = a;
    return { ...l, ...o };
  }
  return a;
}
function $f(a, l) {
  const r = a?.[l] ?? a?.default ?? a;
  return r !== a ? Fv(r, a) : r;
}
const jE = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, wE = (a) => ({
  type: "spring",
  stiffness: 550,
  damping: a === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), UE = {
  type: "keyframes",
  duration: 0.8
}, BE = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, HE = (a, { keyframes: l }) => l.length > 2 ? UE : Fa.has(a) ? a.startsWith("scale") ? wE(l[1]) : jE : BE, LE = /* @__PURE__ */ new Set([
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
function YE(a) {
  for (const l in a)
    if (!LE.has(l))
      return !0;
  return !1;
}
const th = (a, l, r, o = {}, f, d) => (h) => {
  const y = $f(o, a) || {}, S = y.delay || o.delay || 0;
  let { elapsed: v = 0 } = o;
  v = v - /* @__PURE__ */ He(S);
  const g = {
    keyframes: Array.isArray(r) ? r : [null, r],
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
  YE(y) || Object.assign(g, HE(a, g)), g.duration && (g.duration = /* @__PURE__ */ He(g.duration)), g.repeatDelay && (g.repeatDelay = /* @__PURE__ */ He(g.repeatDelay)), g.from !== void 0 && (g.keyframes[0] = g.from);
  let p = !1;
  if ((g.type === !1 || g.duration === 0 && !g.repeatDelay) && (Cf(g), g.delay === 0 && (p = !0)), (gi.instantAnimations || gi.skipAnimations || f?.shouldSkipAnimations || y.skipAnimations) && (p = !0, Cf(g), g.delay = 0), g.allowFlatten = !y.type && !y.ease, p && !d && l.get() !== void 0) {
    const b = uo(g.keyframes, y);
    if (b !== void 0) {
      jt.update(() => {
        g.onUpdate(b), g.onComplete();
      });
      return;
    }
  }
  return y.isSync ? new $u(g) : new NE(g);
}, qE = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function GE(a) {
  const l = qE.exec(a);
  if (!l)
    return [,];
  const [, r, o, f] = l;
  return [`--${r ?? o}`, f];
}
function kv(a, l, r = 1) {
  const [o, f] = GE(a);
  if (!o)
    return;
  const d = window.getComputedStyle(l).getPropertyValue(o);
  if (d) {
    const h = d.trim();
    return fv(h) ? parseFloat(h) : h;
  }
  return Kf(f) ? kv(f, l, r + 1) : f;
}
function og(a) {
  const l = [{}, {}];
  return a?.values.forEach((r, o) => {
    l[0][o] = r.get(), l[1][o] = r.getVelocity();
  }), l;
}
function eh(a, l, r, o) {
  if (typeof l == "function") {
    const [f, d] = og(o);
    l = l(r !== void 0 ? r : a.custom, f, d);
  }
  if (typeof l == "string" && (l = a.variants && a.variants[l]), typeof l == "function") {
    const [f, d] = og(o);
    l = l(r !== void 0 ? r : a.custom, f, d);
  }
  return l;
}
function Fi(a, l, r) {
  const o = a.getProps();
  return eh(o, l, r !== void 0 ? r : o.custom, a);
}
const Wv = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Pa
]), Of = (a) => Array.isArray(a);
function XE(a, l, r) {
  a.hasValue(l) ? a.getValue(l).set(r) : a.addValue(l, Ka(r));
}
function QE(a) {
  return Of(a) ? a[a.length - 1] || 0 : a;
}
function ZE(a, l) {
  const r = Fi(a, l);
  let { transitionEnd: o = {}, transition: f = {}, ...d } = r || {};
  d = { ...d, ...o };
  for (const h in d) {
    const y = QE(d[h]);
    XE(a, h, y);
  }
}
const he = (a) => !!(a && a.getVelocity);
function KE(a) {
  return !!(he(a) && a.add);
}
function zf(a, l) {
  const r = a.getValue("willChange");
  if (KE(r))
    return r.add(l);
  if (!r && gi.WillChange) {
    const o = new gi.WillChange("auto");
    a.addValue("willChange", o), o.add(l);
  }
}
function nh(a) {
  return a.replace(/([A-Z])/g, (l) => `-${l.toLowerCase()}`);
}
const JE = "framerAppearId", Iv = "data-" + nh(JE);
function $v(a) {
  return a.props[Iv];
}
function PE({ protectedKeys: a, needsAnimating: l }, r) {
  const o = a.hasOwnProperty(r) && l[r] !== !0;
  return l[r] = !1, o;
}
function t0(a, l, { delay: r = 0, transitionOverride: o, type: f } = {}) {
  let { transition: d, transitionEnd: h, ...y } = l;
  const S = a.getDefaultTransition();
  d = d ? Fv(d, S) : S;
  const v = d?.reduceMotion, g = d?.skipAnimations;
  o && (d = o);
  const p = [], b = f && a.animationState && a.animationState.getState()[f], j = d?.path;
  j && j.animateVisualElement(a, y, d, r, p);
  for (const N in y) {
    const U = a.getValue(N, a.latestValues[N] ?? null), w = y[N];
    if (w === void 0 || b && PE(b, N))
      continue;
    const H = {
      delay: r,
      ...$f(d || {}, N)
    };
    g && (H.skipAnimations = !0);
    const q = U.get();
    if (q !== void 0 && !U.isAnimating() && !Array.isArray(w) && w === q && !H.velocity) {
      jt.update(() => U.set(w));
      continue;
    }
    let G = !1;
    if (window.MotionHandoffAnimation) {
      const ft = $v(a);
      if (ft) {
        const K = window.MotionHandoffAnimation(ft, N, jt);
        K !== null && (H.startTime = K, G = !0);
      }
    }
    zf(a, N);
    const Q = v ?? a.shouldReduceMotion;
    U.start(th(N, U, w, Q && Wv.has(N) ? { type: !1 } : H, a, G));
    const at = U.animation;
    at && p.push(at);
  }
  if (h) {
    const N = () => jt.update(() => {
      h && ZE(a, h);
    });
    p.length ? Promise.all(p).then(N) : N();
  }
  return p;
}
function Rf(a, l, r = {}) {
  const o = Fi(a, l, r.type === "exit" ? a.presenceContext?.custom : void 0);
  let { transition: f = a.getDefaultTransition() || {} } = o || {};
  r.transitionOverride && (f = r.transitionOverride);
  const d = o ? () => Promise.all(t0(a, o, r)) : () => Promise.resolve(), h = a.variantChildren && a.variantChildren.size ? (S = 0) => {
    const { delayChildren: v = 0, staggerChildren: g, staggerDirection: p } = f;
    return FE(a, l, S, v, g, p, r);
  } : () => Promise.resolve(), { when: y } = f;
  if (y) {
    const [S, v] = y === "beforeChildren" ? [d, h] : [h, d];
    return S().then(() => v());
  } else
    return Promise.all([d(), h(r.delay)]);
}
function FE(a, l, r = 0, o = 0, f = 0, d = 1, h) {
  const y = [];
  for (const S of a.variantChildren)
    S.notify("AnimationStart", l), y.push(Rf(S, l, {
      ...h,
      delay: r + (typeof o == "function" ? 0 : o) + Pv(a.variantChildren, S, o, f, d)
    }).then(() => S.notify("AnimationComplete", l)));
  return Promise.all(y);
}
function kE(a, l, r = {}) {
  a.notify("AnimationStart", l);
  let o;
  if (Array.isArray(l)) {
    const f = l.map((d) => Rf(a, d, r));
    o = Promise.all(f);
  } else if (typeof l == "string")
    o = Rf(a, l, r);
  else {
    const f = typeof l == "function" ? Fi(a, l, r.custom) : l;
    o = Promise.all(t0(a, f, r));
  }
  return o.then(() => {
    a.notify("AnimationComplete", l);
  });
}
const WE = {
  test: (a) => a === "auto",
  parse: (a) => a
}, e0 = (a) => (l) => l.test(a), n0 = [Ja, F, En, Yn, Ab, Eb, WE], rg = (a) => n0.find(e0(a));
function IE(a) {
  return typeof a == "number" ? a === 0 : a !== null ? a === "none" || a === "0" || dv(a) : !0;
}
const $E = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function tA(a) {
  const [l, r] = a.slice(0, -1).split("(");
  if (l === "drop-shadow")
    return a;
  const [o] = r.match(Jf) || [];
  if (!o)
    return a;
  const f = r.replace(o, "");
  let d = $E.has(l) ? 1 : 0;
  return o !== r && (d *= 100), l + "(" + d + f + ")";
}
const eA = /\b([a-z-]*)\(.*?\)/gu, Nf = {
  ...sn,
  getAnimatableNone: (a) => {
    const l = a.match(eA);
    return l ? l.map(tA).join(" ") : a;
  }
}, _f = {
  ...sn,
  getAnimatableNone: (a) => {
    const l = sn.parse(a);
    return sn.createTransformer(a)(l.map((o) => typeof o == "number" ? 0 : typeof o == "object" ? { ...o, alpha: 1 } : o));
  }
}, cg = {
  ...Ja,
  transform: Math.round
}, nA = {
  rotate: Yn,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: Yn,
  rotateX: Yn,
  rotateY: Yn,
  rotateZ: Yn,
  scale: Hu,
  scaleX: Hu,
  scaleY: Hu,
  scaleZ: Hu,
  skew: Yn,
  skewX: Yn,
  skewY: Yn,
  distance: F,
  translateX: F,
  translateY: F,
  translateZ: F,
  x: F,
  y: F,
  z: F,
  perspective: F,
  transformPerspective: F,
  opacity: $l,
  originX: kp,
  originY: kp,
  originZ: F
}, to = {
  // Border props
  borderWidth: F,
  borderTopWidth: F,
  borderRightWidth: F,
  borderBottomWidth: F,
  borderLeftWidth: F,
  borderRadius: F,
  borderTopLeftRadius: F,
  borderTopRightRadius: F,
  borderBottomRightRadius: F,
  borderBottomLeftRadius: F,
  // Positioning props
  width: F,
  maxWidth: F,
  height: F,
  maxHeight: F,
  top: F,
  right: F,
  bottom: F,
  left: F,
  inset: F,
  insetBlock: F,
  insetBlockStart: F,
  insetBlockEnd: F,
  insetInline: F,
  insetInlineStart: F,
  insetInlineEnd: F,
  // Spacing props
  padding: F,
  paddingTop: F,
  paddingRight: F,
  paddingBottom: F,
  paddingLeft: F,
  paddingBlock: F,
  paddingBlockStart: F,
  paddingBlockEnd: F,
  paddingInline: F,
  paddingInlineStart: F,
  paddingInlineEnd: F,
  margin: F,
  marginTop: F,
  marginRight: F,
  marginBottom: F,
  marginLeft: F,
  marginBlock: F,
  marginBlockStart: F,
  marginBlockEnd: F,
  marginInline: F,
  marginInlineStart: F,
  marginInlineEnd: F,
  // Typography
  fontSize: F,
  // Misc
  backgroundPositionX: F,
  backgroundPositionY: F,
  ...nA,
  zIndex: cg,
  // SVG
  fillOpacity: $l,
  strokeOpacity: $l,
  numOctaves: cg
}, iA = {
  ...to,
  // Color props
  color: Pt,
  backgroundColor: Pt,
  outlineColor: Pt,
  fill: Pt,
  stroke: Pt,
  // Border props
  borderColor: Pt,
  borderTopColor: Pt,
  borderRightColor: Pt,
  borderBottomColor: Pt,
  borderLeftColor: Pt,
  filter: Nf,
  WebkitFilter: Nf,
  mask: _f,
  WebkitMask: _f
}, i0 = (a) => iA[a], aA = /* @__PURE__ */ new Set([Nf, _f]);
function a0(a, l) {
  let r = i0(a);
  return aA.has(r) || (r = sn), r.getAnimatableNone ? r.getAnimatableNone(l) : void 0;
}
const lA = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function sA(a, l, r) {
  let o = 0, f;
  for (; o < a.length && !f; ) {
    const d = a[o];
    typeof d == "string" && !lA.has(d) && Za(d).values.length && (f = a[o]), o++;
  }
  if (f && r)
    for (const d of l)
      a[d] = a0(r, f);
}
class uA extends If {
  constructor(l, r, o, f, d) {
    super(l, r, o, f, d, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: l, element: r, name: o } = this;
    if (!r || !r.current)
      return;
    super.readKeyframes();
    for (let g = 0; g < l.length; g++) {
      let p = l[g];
      if (typeof p == "string" && (p = p.trim(), Kf(p))) {
        const b = kv(p, r.current);
        b !== void 0 && (l[g] = b), g === l.length - 1 && (this.finalKeyframe = p);
      }
    }
    if (this.resolveNoneKeyframes(), !Wv.has(o) || l.length !== 2)
      return;
    const [f, d] = l, h = rg(f), y = rg(d), S = Fp(f), v = Fp(d);
    if (S !== v && pi[o]) {
      this.needsMeasurement = !0;
      return;
    }
    if (h !== y)
      if (ag(h) && ag(y))
        for (let g = 0; g < l.length; g++) {
          const p = l[g];
          typeof p == "string" && (l[g] = parseFloat(p));
        }
      else pi[o] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: l, name: r } = this, o = [];
    for (let f = 0; f < l.length; f++)
      (l[f] === null || IE(l[f])) && o.push(f);
    o.length && sA(l, o, r);
  }
  measureInitialState() {
    const { element: l, unresolvedKeyframes: r, name: o } = this;
    if (!l || !l.current)
      return;
    o === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = pi[o](l.measureViewportBox(), window.getComputedStyle(l.current)), r[0] = this.measuredOrigin;
    const f = r[r.length - 1];
    f !== void 0 && l.getValue(o, f).jump(f, !1);
  }
  measureEndState() {
    const { element: l, name: r, unresolvedKeyframes: o } = this;
    if (!l || !l.current)
      return;
    const f = l.getValue(r);
    f && f.jump(this.measuredOrigin, !1);
    const d = o.length - 1, h = o[d];
    o[d] = pi[r](l.measureViewportBox(), window.getComputedStyle(l.current)), h !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = h), this.removedTransforms?.length && this.removedTransforms.forEach(([y, S]) => {
      l.getValue(y).set(S);
    }), this.resolveNoneKeyframes();
  }
}
const ih = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function l0(a, l, r) {
  if (a == null)
    return [];
  if (a instanceof EventTarget)
    return [a];
  if (typeof a == "string") {
    let o = document;
    const f = r?.[a] ?? o.querySelectorAll(a);
    return f ? Array.from(f) : [];
  }
  return Array.from(a).filter((o) => o != null);
}
const Vf = (a, l) => l && typeof a == "number" ? l.transform(a) : a;
function oA(a) {
  return hv(a) && "offsetHeight" in a && !("ownerSVGElement" in a);
}
const { schedule: ah } = /* @__PURE__ */ Dv(queueMicrotask, !1), ln = {
  x: !1,
  y: !1
};
function s0() {
  return ln.x || ln.y;
}
function rA(a) {
  return a === "x" || a === "y" ? ln[a] ? null : (ln[a] = !0, () => {
    ln[a] = !1;
  }) : ln.x || ln.y ? null : (ln.x = ln.y = !0, () => {
    ln.x = ln.y = !1;
  });
}
function u0(a, l) {
  const r = l0(a), o = new AbortController(), f = {
    passive: !0,
    ...l,
    signal: o.signal
  };
  return [r, f, () => o.abort()];
}
function cA(a) {
  return !(a.pointerType === "touch" || s0());
}
function fA(a, l, r = {}) {
  const [o, f, d] = u0(a, r);
  return o.forEach((h) => {
    let y = !1, S = !1, v;
    const g = () => {
      h.removeEventListener("pointerleave", N);
    }, p = (w) => {
      v && (v(w), v = void 0), g();
    }, b = (w) => {
      y = !1, window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), S && (S = !1, p(w));
    }, j = () => {
      y = !0, window.addEventListener("pointerup", b, f), window.addEventListener("pointercancel", b, f);
    }, N = (w) => {
      if (w.pointerType !== "touch") {
        if (y) {
          S = !0;
          return;
        }
        p(w);
      }
    }, U = (w) => {
      if (!cA(w))
        return;
      S = !1;
      const H = l(h, w);
      typeof H == "function" && (v = H, h.addEventListener("pointerleave", N, f));
    };
    h.addEventListener("pointerenter", U, f), h.addEventListener("pointerdown", j, f);
  }), d;
}
const o0 = (a, l) => l ? a === l ? !0 : o0(a, l.parentElement) : !1, lh = (a) => a.pointerType === "mouse" ? typeof a.button != "number" || a.button <= 0 : a.isPrimary !== !1, hA = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function dA(a) {
  return hA.has(a.tagName) || a.isContentEditable === !0;
}
const mA = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function yA(a) {
  return mA.has(a.tagName) || a.isContentEditable === !0;
}
const Gu = /* @__PURE__ */ new WeakSet();
function fg(a) {
  return (l) => {
    l.key === "Enter" && a(l);
  };
}
function sf(a, l) {
  a.dispatchEvent(new PointerEvent("pointer" + l, { isPrimary: !0, bubbles: !0 }));
}
const pA = (a, l) => {
  const r = a.currentTarget;
  if (!r)
    return;
  const o = fg(() => {
    if (Gu.has(r))
      return;
    sf(r, "down");
    const f = fg(() => {
      sf(r, "up");
    }), d = () => sf(r, "cancel");
    r.addEventListener("keyup", f, l), r.addEventListener("blur", d, l);
  });
  r.addEventListener("keydown", o, l), r.addEventListener("blur", () => r.removeEventListener("keydown", o), l);
};
function hg(a) {
  return lh(a) && !s0();
}
const dg = /* @__PURE__ */ new WeakSet();
function gA(a, l, r = {}) {
  const [o, f, d] = u0(a, r), h = (y) => {
    const S = y.currentTarget;
    if (!hg(y) || dg.has(y))
      return;
    Gu.add(S), r.stopPropagation && dg.add(y);
    const v = l(S, y), g = { ...f, capture: !0 }, p = (N, U) => {
      window.removeEventListener("pointerup", b, g), window.removeEventListener("pointercancel", j, g), Gu.has(S) && Gu.delete(S), hg(N) && typeof v == "function" && v(N, { success: U });
    }, b = (N) => {
      p(N, S === window || S === document || r.useGlobalTarget || o0(S, N.target));
    }, j = (N) => {
      p(N, !1);
    };
    window.addEventListener("pointerup", b, g), window.addEventListener("pointercancel", j, g);
  };
  return o.forEach((y) => {
    (r.useGlobalTarget ? window : y).addEventListener("pointerdown", h, f), oA(y) && (y.addEventListener("focus", (v) => pA(v, f)), !dA(y) && !y.hasAttribute("tabindex") && (y.tabIndex = 0));
  }), d;
}
function sh(a) {
  return hv(a) && "ownerSVGElement" in a;
}
const Xu = /* @__PURE__ */ new WeakMap();
let Qu;
const r0 = (a, l, r) => (o, f) => f && f[0] ? f[0][a + "Size"] : sh(o) && "getBBox" in o ? o.getBBox()[l] : o[r], vA = /* @__PURE__ */ r0("inline", "width", "offsetWidth"), SA = /* @__PURE__ */ r0("block", "height", "offsetHeight");
function TA({ target: a, borderBoxSize: l }) {
  Xu.get(a)?.forEach((r) => {
    r(a, {
      get width() {
        return vA(a, l);
      },
      get height() {
        return SA(a, l);
      }
    });
  });
}
function bA(a) {
  a.forEach(TA);
}
function EA() {
  typeof ResizeObserver > "u" || (Qu = new ResizeObserver(bA));
}
function AA(a, l) {
  Qu || EA();
  const r = l0(a);
  return r.forEach((o) => {
    let f = Xu.get(o);
    f || (f = /* @__PURE__ */ new Set(), Xu.set(o, f)), f.add(l), Qu?.observe(o);
  }), () => {
    r.forEach((o) => {
      const f = Xu.get(o);
      f?.delete(l), f?.size || Qu?.unobserve(o);
    });
  };
}
const Zu = /* @__PURE__ */ new Set();
let Xa;
function xA() {
  Xa = () => {
    const a = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Zu.forEach((l) => l(a));
  }, window.addEventListener("resize", Xa);
}
function MA(a) {
  return Zu.add(a), Xa || xA(), () => {
    Zu.delete(a), !Zu.size && typeof Xa == "function" && (window.removeEventListener("resize", Xa), Xa = void 0);
  };
}
function mg(a, l) {
  return typeof a == "function" ? MA(a) : AA(a, l);
}
function DA(a) {
  return sh(a) && a.tagName === "svg";
}
const CA = [...n0, Pt, sn], OA = (a) => CA.find(e0(a)), yg = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Qa = () => ({
  x: yg(),
  y: yg()
}), pg = () => ({ min: 0, max: 0 }), kt = () => ({
  x: pg(),
  y: pg()
}), zA = /* @__PURE__ */ new WeakMap();
function oo(a) {
  return a !== null && typeof a == "object" && typeof a.start == "function";
}
function ts(a) {
  return typeof a == "string" || Array.isArray(a);
}
const uh = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], oh = ["initial", ...uh];
function ro(a) {
  return oo(a.animate) || oh.some((l) => ts(a[l]));
}
function c0(a) {
  return !!(ro(a) || a.variants);
}
function RA(a, l, r) {
  for (const o in l) {
    const f = l[o], d = r[o];
    if (he(f))
      a.addValue(o, f);
    else if (he(d))
      a.addValue(o, Ka(f, { owner: a }));
    else if (d !== f)
      if (a.hasValue(o)) {
        const h = a.getValue(o);
        h.liveStyle === !0 ? h.jump(f) : h.hasAnimated || h.set(f);
      } else {
        const h = a.getStaticValue(o);
        a.addValue(o, Ka(h !== void 0 ? h : f, { owner: a }));
      }
  }
  for (const o in r)
    l[o] === void 0 && a.removeValue(o);
  return l;
}
const eo = { current: null }, rh = { current: !1 }, NA = typeof window < "u";
function f0() {
  if (rh.current = !0, !!NA)
    if (window.matchMedia) {
      const a = window.matchMedia("(prefers-reduced-motion)"), l = () => eo.current = a.matches;
      a.addEventListener("change", l), l();
    } else
      eo.current = !1;
}
const gg = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let no = {};
function h0(a) {
  no = a;
}
function _A() {
  return no;
}
class VA {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(l, r, o) {
    return {};
  }
  constructor({ parent: l, props: r, presenceContext: o, reducedMotionConfig: f, skipAnimations: d, blockInitialAnimation: h, visualState: y }, S = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = If, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const j = Se.now();
      this.renderScheduledAt < j && (this.renderScheduledAt = j, jt.render(this.render, !1, !0));
    };
    const { latestValues: v, renderState: g } = y;
    this.latestValues = v, this.baseTarget = { ...v }, this.initialValues = r.initial ? { ...v } : {}, this.renderState = g, this.parent = l, this.props = r, this.presenceContext = o, this.depth = l ? l.depth + 1 : 0, this.reducedMotionConfig = f, this.skipAnimationsConfig = d, this.options = S, this.blockInitialAnimation = !!h, this.isControllingVariants = ro(r), this.isVariantNode = c0(r), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(l && l.current);
    const { willChange: p, ...b } = this.scrapeMotionValuesFromProps(r, {}, this);
    for (const j in b) {
      const N = b[j];
      v[j] !== void 0 && he(N) && N.set(v[j]);
    }
  }
  mount(l) {
    if (this.hasBeenMounted)
      for (const r in this.initialValues)
        this.values.get(r)?.jump(this.initialValues[r]), this.latestValues[r] = this.initialValues[r];
    this.current = l, zA.set(l, this), this.projection && !this.projection.instance && this.projection.mount(l), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((r, o) => this.bindToMotionValue(o, r)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (rh.current || f0(), this.shouldReduceMotion = eo.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection && this.projection.unmount(), vi(this.notifyUpdate), vi(this.render), this.valueSubscriptions.forEach((l) => l()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
    for (const l in this.events)
      this.events[l].clear();
    for (const l in this.features) {
      const r = this.features[l];
      r && (r.unmount(), r.isMounted = !1);
    }
    this.current = null;
  }
  addChild(l) {
    this.children.add(l), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(l);
  }
  removeChild(l) {
    this.children.delete(l), this.enteringChildren && this.enteringChildren.delete(l);
  }
  bindToMotionValue(l, r) {
    if (this.valueSubscriptions.has(l) && this.valueSubscriptions.get(l)(), r.accelerate && Jv.has(l) && this.current instanceof HTMLElement) {
      const { factory: h, keyframes: y, times: S, ease: v, duration: g } = r.accelerate, p = new Zv({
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
    const o = Fa.has(l);
    o && this.onBindTransform && this.onBindTransform();
    const f = r.on("change", (h) => {
      this.latestValues[l] = h, this.props.onUpdate && jt.preRender(this.notifyUpdate), o && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let d;
    typeof window < "u" && window.MotionCheckAppearSync && (d = window.MotionCheckAppearSync(this, l, r)), this.valueSubscriptions.set(l, () => {
      f(), d && d();
    });
  }
  sortNodePosition(l) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== l.type ? 0 : this.sortInstanceNodePosition(this.current, l.current);
  }
  updateFeatures() {
    let l = "animation";
    for (l in no) {
      const r = no[l];
      if (!r)
        continue;
      const { isEnabled: o, Feature: f } = r;
      if (!this.features[l] && f && o(this.props) && (this.features[l] = new f(this)), this.features[l]) {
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
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : kt();
  }
  getStaticValue(l) {
    return this.latestValues[l];
  }
  setStaticValue(l, r) {
    this.latestValues[l] = r;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(l, r) {
    (l.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = l, this.prevPresenceContext = this.presenceContext, this.presenceContext = r;
    for (let o = 0; o < gg.length; o++) {
      const f = gg[o];
      this.propEventSubscriptions[f] && (this.propEventSubscriptions[f](), delete this.propEventSubscriptions[f]);
      const d = "on" + f, h = l[d];
      h && (this.propEventSubscriptions[f] = this.on(f, h));
    }
    this.prevMotionValues = RA(this, this.scrapeMotionValuesFromProps(l, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    const r = this.getClosestVariantNode();
    if (r)
      return r.variantChildren && r.variantChildren.add(l), () => r.variantChildren.delete(l);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(l, r) {
    const o = this.values.get(l);
    r !== o && (o && this.removeValue(l), this.bindToMotionValue(l, r), this.values.set(l, r), this.latestValues[l] = r.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(l) {
    this.values.delete(l);
    const r = this.valueSubscriptions.get(l);
    r && (r(), this.valueSubscriptions.delete(l)), delete this.latestValues[l], this.removeValueFromRenderState(l, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(l) {
    return this.values.has(l);
  }
  getValue(l, r) {
    if (this.props.values && this.props.values[l])
      return this.props.values[l];
    let o = this.values.get(l);
    return o === void 0 && r !== void 0 && (o = Ka(r === null ? void 0 : r, { owner: this }), this.addValue(l, o)), o;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(l, r) {
    let o = this.latestValues[l] !== void 0 || !this.current ? this.latestValues[l] : this.getBaseTargetFromProps(this.props, l) ?? this.readValueFromInstance(this.current, l, this.options);
    return o != null && (typeof o == "string" && (fv(o) || dv(o)) ? o = parseFloat(o) : !OA(o) && sn.test(r) && (o = a0(l, r)), this.setBaseTarget(l, he(o) ? o.get() : o)), he(o) ? o.get() : o;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(l, r) {
    this.baseTarget[l] = r;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(l) {
    const { initial: r } = this.props;
    let o;
    if (typeof r == "string" || typeof r == "object") {
      const d = eh(this.props, r, this.presenceContext?.custom);
      d && (o = d[l]);
    }
    if (r && o !== void 0)
      return o;
    const f = this.getBaseTargetFromProps(this.props, l);
    return f !== void 0 && !he(f) ? f : this.initialValues[l] !== void 0 && o === void 0 ? void 0 : this.baseTarget[l];
  }
  on(l, r) {
    return this.events[l] || (this.events[l] = new Xf()), this.events[l].add(r);
  }
  notify(l, ...r) {
    this.events[l] && this.events[l].notify(...r);
  }
  scheduleRenderMicrotask() {
    ah.render(this.render);
  }
}
class d0 extends VA {
  constructor() {
    super(...arguments), this.KeyframeResolver = uA;
  }
  sortInstanceNodePosition(l, r) {
    return l.compareDocumentPosition(r) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(l, r) {
    const o = l.style;
    return o ? o[r] : void 0;
  }
  removeValueFromRenderState(l, { vars: r, style: o }) {
    delete r[l], delete o[l];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: l } = this.props;
    he(l) && (this.childSubscription = l.on("change", (r) => {
      this.current && (this.current.textContent = `${r}`);
    }));
  }
}
class Si {
  constructor(l) {
    this.isMounted = !1, this.node = l;
  }
  update() {
  }
}
function m0({ top: a, left: l, right: r, bottom: o }) {
  return {
    x: { min: l, max: r },
    y: { min: a, max: o }
  };
}
function jA({ x: a, y: l }) {
  return { top: l.min, right: a.max, bottom: l.max, left: a.min };
}
function wA(a, l) {
  if (!l)
    return a;
  const r = l({ x: a.left, y: a.top }), o = l({ x: a.right, y: a.bottom });
  return {
    top: r.y,
    left: r.x,
    bottom: o.y,
    right: o.x
  };
}
function uf(a) {
  return a === void 0 || a === 1;
}
function jf({ scale: a, scaleX: l, scaleY: r }) {
  return !uf(a) || !uf(l) || !uf(r);
}
function Zi(a) {
  return jf(a) || y0(a) || a.z || a.rotate || a.rotateX || a.rotateY || a.skewX || a.skewY;
}
function y0(a) {
  return vg(a.x) || vg(a.y);
}
function vg(a) {
  return a && a !== "0%";
}
function io(a, l, r) {
  const o = a - r, f = l * o;
  return r + f;
}
function Sg(a, l, r, o, f) {
  return f !== void 0 && (a = io(a, f, o)), io(a, r, o) + l;
}
function wf(a, l = 0, r = 1, o, f) {
  a.min = Sg(a.min, l, r, o, f), a.max = Sg(a.max, l, r, o, f);
}
function p0(a, { x: l, y: r }) {
  wf(a.x, l.translate, l.scale, l.originPoint), wf(a.y, r.translate, r.scale, r.originPoint);
}
const Tg = 0.999999999999, bg = 1.0000000000001;
function UA(a, l, r, o = !1) {
  const f = r.length;
  if (!f)
    return;
  l.x = l.y = 1;
  let d, h;
  for (let y = 0; y < f; y++) {
    d = r[y], h = d.projectionDelta;
    const { visualElement: S } = d.options;
    S && S.props.style && S.props.style.display === "contents" || (o && d.options.layoutScroll && d.scroll && d !== d.root && (bn(a.x, -d.scroll.offset.x), bn(a.y, -d.scroll.offset.y)), h && (l.x *= h.x.scale, l.y *= h.y.scale, p0(a, h)), o && Zi(d.latestValues) && Ku(a, d.latestValues, d.layout?.layoutBox));
  }
  l.x < bg && l.x > Tg && (l.x = 1), l.y < bg && l.y > Tg && (l.y = 1);
}
function bn(a, l) {
  a.min += l, a.max += l;
}
function Eg(a, l, r, o, f = 0.5) {
  const d = Vt(a.min, a.max, f);
  wf(a, l, r, d, o);
}
function Ag(a, l) {
  return typeof a == "string" ? parseFloat(a) / 100 * (l.max - l.min) : a;
}
function Ku(a, l, r) {
  const o = r ?? a;
  Eg(a.x, Ag(l.x, o.x), l.scaleX, l.scale, l.originX), Eg(a.y, Ag(l.y, o.y), l.scaleY, l.scale, l.originY);
}
function g0(a, l) {
  return m0(wA(a.getBoundingClientRect(), l));
}
function BA(a, l, r) {
  const o = g0(a, r), { scroll: f } = l;
  return f && (bn(o.x, f.offset.x), bn(o.y, f.offset.y)), o;
}
const HA = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, LA = Pa.length;
function YA(a, l, r) {
  let o = "", f = !0;
  for (let h = 0; h < LA; h++) {
    const y = Pa[h], S = a[y];
    if (S === void 0)
      continue;
    let v = !0;
    if (typeof S == "number")
      v = S === (y.startsWith("scale") ? 1 : 0);
    else {
      const g = parseFloat(S);
      v = y.startsWith("scale") ? g === 1 : g === 0;
    }
    if (!v || r) {
      const g = Vf(S, to[y]);
      if (!v) {
        f = !1;
        const p = HA[y] || y;
        o += `${p}(${g}) `;
      }
      r && (l[y] = g);
    }
  }
  const d = a.pathRotation;
  return d && (f = !1, o += `rotate(${Vf(d, to.pathRotation)}) `), o = o.trim(), r ? o = r(l, f ? "" : o) : f && (o = "none"), o;
}
function ch(a, l, r) {
  const { style: o, vars: f, transformOrigin: d } = a;
  let h = !1, y = !1;
  for (const S in l) {
    const v = l[S];
    if (Fa.has(S)) {
      h = !0;
      continue;
    } else if (Ov(S)) {
      f[S] = v;
      continue;
    } else {
      const g = Vf(v, to[S]);
      S.startsWith("origin") ? (y = !0, d[S] = g) : o[S] = g;
    }
  }
  if (l.transform || (h || r ? o.transform = YA(l, a.transform, r) : o.transform && (o.transform = "none")), y) {
    const { originX: S = "50%", originY: v = "50%", originZ: g = 0 } = d;
    o.transformOrigin = `${S} ${v} ${g}`;
  }
}
function v0(a, { style: l, vars: r }, o, f) {
  const d = a.style;
  let h;
  for (h in l)
    d[h] = l[h];
  f?.applyProjectionStyles(d, o);
  for (h in r)
    d.setProperty(h, r[h]);
}
function xg(a, l) {
  return l.max === l.min ? 0 : a / (l.max - l.min) * 100;
}
const Kl = {
  correct: (a, l) => {
    if (!l.target)
      return a;
    if (typeof a == "string")
      if (F.test(a))
        a = parseFloat(a);
      else
        return a;
    const r = xg(a, l.target.x), o = xg(a, l.target.y);
    return `${r}% ${o}%`;
  }
}, qA = {
  correct: (a, { treeScale: l, projectionDelta: r }) => {
    const o = a, f = sn.parse(a);
    if (f.length > 5)
      return o;
    const d = sn.createTransformer(a), h = typeof f[0] != "number" ? 1 : 0, y = r.x.scale * l.x, S = r.y.scale * l.y;
    f[0 + h] /= y, f[1 + h] /= S;
    const v = Vt(y, S, 0.5);
    return typeof f[2 + h] == "number" && (f[2 + h] /= v), typeof f[3 + h] == "number" && (f[3 + h] /= v), d(f);
  }
}, Uf = {
  borderRadius: {
    ...Kl,
    applyTo: [...ih]
  },
  borderTopLeftRadius: Kl,
  borderTopRightRadius: Kl,
  borderBottomLeftRadius: Kl,
  borderBottomRightRadius: Kl,
  boxShadow: qA
};
function S0(a, { layout: l, layoutId: r }) {
  return Fa.has(a) || a.startsWith("origin") || (l || r !== void 0) && (!!Uf[a] || a === "opacity");
}
function fh(a, l, r) {
  const o = a.style, f = l?.style, d = {};
  if (!o)
    return d;
  for (const h in o)
    (he(o[h]) || f && he(f[h]) || S0(h, a) || r?.getValue(h)?.liveStyle !== void 0) && (d[h] = o[h]);
  return d;
}
function GA(a) {
  return window.getComputedStyle(a);
}
class XA extends d0 {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = v0;
  }
  mount(l) {
    so(!!l.style), super.mount(l);
  }
  readValueFromInstance(l, r) {
    if (Fa.has(r))
      return this.projection?.isProjecting ? Ef(r) : rE(l, r);
    {
      const o = GA(l), f = (Ov(r) ? o.getPropertyValue(r) : o[r]) || 0;
      return typeof f == "string" ? f.trim() : f;
    }
  }
  measureInstanceViewportBox(l, { transformPagePoint: r }) {
    return g0(l, r);
  }
  build(l, r, o) {
    ch(l, r, o.transformTemplate);
  }
  scrapeMotionValuesFromProps(l, r, o) {
    return fh(l, r, o);
  }
}
const QA = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, ZA = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function KA(a, l, r = 1, o = 0, f = !0) {
  a.pathLength = 1;
  const d = f ? QA : ZA;
  a[d.offset] = `${-o}`, a[d.array] = `${l} ${r}`;
}
const JA = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function T0(a, {
  attrX: l,
  attrY: r,
  attrScale: o,
  pathLength: f,
  pathSpacing: d = 1,
  pathOffset: h = 0,
  // This is object creation, which we try to avoid per-frame.
  ...y
}, S, v, g) {
  if (ch(a, y, v), S) {
    a.style.viewBox && (a.attrs.viewBox = a.style.viewBox);
    return;
  }
  a.attrs = a.style, a.style = {};
  const { attrs: p, style: b } = a;
  p.transform && (b.transform = p.transform, delete p.transform), (b.transform || p.transformOrigin) && (b.transformOrigin = p.transformOrigin ?? "50% 50%", delete p.transformOrigin), b.transform && (b.transformBox = g?.transformBox ?? "fill-box", delete p.transformBox);
  for (const j of JA)
    p[j] !== void 0 && (b[j] = p[j], delete p[j]);
  l !== void 0 && (p.x = l), r !== void 0 && (p.y = r), o !== void 0 && (p.scale = o), f !== void 0 && KA(p, f, d, h, !1);
}
const b0 = /* @__PURE__ */ new Set([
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
]), E0 = (a) => typeof a == "string" && a.toLowerCase() === "svg";
function PA(a, l, r, o) {
  v0(a, l, void 0, o);
  for (const f in l.attrs)
    a.setAttribute(b0.has(f) ? f : nh(f), l.attrs[f]);
}
function A0(a, l, r) {
  const o = fh(a, l, r);
  for (const f in a)
    if (he(a[f]) || he(l[f])) {
      const d = Pa.indexOf(f) !== -1 ? "attr" + f.charAt(0).toUpperCase() + f.substring(1) : f;
      o[d] = a[f];
    }
  return o;
}
class FA extends d0 {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = kt;
  }
  getBaseTargetFromProps(l, r) {
    return l[r];
  }
  readValueFromInstance(l, r) {
    if (Fa.has(r)) {
      const o = i0(r);
      return o && o.default || 0;
    }
    return r = b0.has(r) ? r : nh(r), l.getAttribute(r);
  }
  scrapeMotionValuesFromProps(l, r, o) {
    return A0(l, r, o);
  }
  build(l, r, o) {
    T0(l, r, this.isSVGTag, o.transformTemplate, o.style);
  }
  renderInstance(l, r, o, f) {
    PA(l, r, o, f);
  }
  mount(l) {
    this.isSVGTag = E0(l.tagName), super.mount(l);
  }
}
const kA = oh.length;
function x0(a) {
  if (!a)
    return;
  if (!a.isControllingVariants) {
    const r = a.parent ? x0(a.parent) || {} : {};
    return a.props.initial !== void 0 && (r.initial = a.props.initial), r;
  }
  const l = {};
  for (let r = 0; r < kA; r++) {
    const o = oh[r], f = a.props[o];
    (ts(f) || f === !1) && (l[o] = f);
  }
  return l;
}
function M0(a, l) {
  if (!Array.isArray(l))
    return !1;
  const r = l.length;
  if (r !== a.length)
    return !1;
  for (let o = 0; o < r; o++)
    if (l[o] !== a[o])
      return !1;
  return !0;
}
const WA = [...uh].reverse(), IA = uh.length;
function $A(a) {
  return (l) => Promise.all(l.map(({ animation: r, options: o }) => kE(a, r, o)));
}
function tx(a) {
  let l = $A(a), r = Mg(), o = !0, f = !1;
  const d = (v) => (g, p) => {
    const b = Fi(a, p, v === "exit" ? a.presenceContext?.custom : void 0);
    if (b) {
      const { transition: j, transitionEnd: N, ...U } = b;
      g = { ...g, ...U, ...N };
    }
    return g;
  };
  function h(v) {
    l = v(a);
  }
  function y(v) {
    const { props: g } = a, p = x0(a.parent) || {}, b = [], j = /* @__PURE__ */ new Set();
    let N = {}, U = 1 / 0;
    for (let H = 0; H < IA; H++) {
      const q = WA[H], G = r[q], Q = g[q] !== void 0 ? g[q] : p[q], at = ts(Q), ft = q === v ? G.isActive : null;
      ft === !1 && (U = H);
      let K = Q === p[q] && Q !== g[q] && at;
      if (K && (o || f) && a.manuallyAnimateOnMount && (K = !1), G.protectedKeys = { ...N }, // If it isn't active and hasn't *just* been set as inactive
      !G.isActive && ft === null || // If we didn't and don't have any defined prop for this animation type
      !Q && !G.prevProp || // Or if the prop doesn't define an animation
      oo(Q) || typeof Q == "boolean")
        continue;
      if (q === "exit" && G.isActive && ft !== !0) {
        G.prevResolvedValues && (N = {
          ...N,
          ...G.prevResolvedValues
        });
        continue;
      }
      const X = ex(G.prevProp, Q);
      let Ot = X || // If we're making this variant active, we want to always make it active
      q === v && G.isActive && !K && at || // If we removed a higher-priority variant (i is in reverse order)
      H > U && at, $ = !1;
      const vt = Array.isArray(Q) ? Q : [Q];
      let zt = vt.reduce(d(q), {});
      ft === !1 && (zt = {});
      const { prevResolvedValues: de = {} } = G, Wt = {
        ...de,
        ...zt
      }, Rt = (J) => {
        Ot = !0, j.has(J) && ($ = !0, j.delete(J)), G.needsAnimating[J] = !0;
        const rt = a.getValue(J);
        rt && (rt.liveStyle = !1);
      };
      for (const J in Wt) {
        const rt = zt[J], ht = de[J];
        if (N.hasOwnProperty(J))
          continue;
        let It = !1;
        Of(rt) && Of(ht) ? It = !M0(rt, ht) || X : It = rt !== ht, It ? rt != null ? Rt(J) : j.add(J) : rt !== void 0 && j.has(J) ? Rt(J) : G.protectedKeys[J] = !0;
      }
      G.prevProp = Q, G.prevResolvedValues = zt, G.isActive && (N = { ...N, ...zt }), (o || f) && a.blockInitialAnimation && (Ot = !1);
      const L = K && X;
      Ot && (!L || $) && b.push(...vt.map((J) => {
        const rt = { type: q };
        if (typeof J == "string" && (o || f) && !L && a.manuallyAnimateOnMount && a.parent) {
          const { parent: ht } = a, It = Fi(ht, J);
          if (ht.enteringChildren && It) {
            const { delayChildren: ke } = It.transition || {};
            rt.delay = Pv(ht.enteringChildren, a, ke);
          }
        }
        return {
          animation: J,
          options: rt
        };
      }));
    }
    if (j.size) {
      const H = {};
      if (typeof g.initial != "boolean") {
        const q = Fi(a, Array.isArray(g.initial) ? g.initial[0] : g.initial);
        q && q.transition && (H.transition = q.transition);
      }
      j.forEach((q) => {
        const G = a.getBaseTarget(q), Q = a.getValue(q);
        Q && (Q.liveStyle = !0), H[q] = G ?? null;
      }), b.push({ animation: H });
    }
    let w = !!b.length;
    return o && (g.initial === !1 || g.initial === g.animate) && !a.manuallyAnimateOnMount && (w = !1), o = !1, f = !1, w ? l(b) : Promise.resolve();
  }
  function S(v, g) {
    if (r[v].isActive === g)
      return Promise.resolve();
    a.variantChildren?.forEach((b) => b.animationState?.setActive(v, g)), r[v].isActive = g;
    const p = y(v);
    for (const b in r)
      r[b].protectedKeys = {};
    return p;
  }
  return {
    animateChanges: y,
    setActive: S,
    setAnimateFunction: h,
    getState: () => r,
    reset: () => {
      r = Mg(), f = !0;
    }
  };
}
function ex(a, l) {
  return typeof l == "string" ? l !== a : Array.isArray(l) ? !M0(l, a) : !1;
}
function Qi(a = !1) {
  return {
    isActive: a,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Mg() {
  return {
    animate: Qi(!0),
    whileInView: Qi(),
    whileHover: Qi(),
    whileTap: Qi(),
    whileDrag: Qi(),
    whileFocus: Qi(),
    exit: Qi()
  };
}
function Bf(a, l) {
  a.min = l.min, a.max = l.max;
}
function an(a, l) {
  Bf(a.x, l.x), Bf(a.y, l.y);
}
function Dg(a, l) {
  a.translate = l.translate, a.scale = l.scale, a.originPoint = l.originPoint, a.origin = l.origin;
}
const D0 = 1e-4, nx = 1 - D0, ix = 1 + D0, C0 = 0.01, ax = 0 - C0, lx = 0 + C0;
function Te(a) {
  return a.max - a.min;
}
function sx(a, l, r) {
  return Math.abs(a - l) <= r;
}
function Cg(a, l, r, o = 0.5) {
  a.origin = o, a.originPoint = Vt(l.min, l.max, a.origin), a.scale = Te(r) / Te(l), a.translate = Vt(r.min, r.max, a.origin) - a.originPoint, (a.scale >= nx && a.scale <= ix || isNaN(a.scale)) && (a.scale = 1), (a.translate >= ax && a.translate <= lx || isNaN(a.translate)) && (a.translate = 0);
}
function kl(a, l, r, o) {
  Cg(a.x, l.x, r.x, o ? o.originX : void 0), Cg(a.y, l.y, r.y, o ? o.originY : void 0);
}
function Og(a, l, r, o = 0) {
  const f = o ? Vt(r.min, r.max, o) : r.min;
  a.min = f + l.min, a.max = a.min + Te(l);
}
function ux(a, l, r, o) {
  Og(a.x, l.x, r.x, o?.x), Og(a.y, l.y, r.y, o?.y);
}
function zg(a, l, r, o = 0) {
  const f = o ? Vt(r.min, r.max, o) : r.min;
  a.min = l.min - f, a.max = a.min + Te(l);
}
function ao(a, l, r, o) {
  zg(a.x, l.x, r.x, o?.x), zg(a.y, l.y, r.y, o?.y);
}
function Rg(a, l, r, o, f) {
  return a -= l, a = io(a, 1 / r, o), f !== void 0 && (a = io(a, 1 / f, o)), a;
}
function ox(a, l = 0, r = 1, o = 0.5, f, d = a, h = a) {
  if (En.test(l) && (l = parseFloat(l), l = Vt(h.min, h.max, l / 100) - h.min), typeof l != "number")
    return;
  let y = Vt(d.min, d.max, o);
  a === d && (y -= l), a.min = Rg(a.min, l, r, y, f), a.max = Rg(a.max, l, r, y, f);
}
function Ng(a, l, [r, o, f], d, h) {
  ox(a, l[r], l[o], l[f], l.scale, d, h);
}
const rx = ["x", "scaleX", "originX"], cx = ["y", "scaleY", "originY"];
function _g(a, l, r, o) {
  Ng(a.x, l, rx, r ? r.x : void 0, o ? o.x : void 0), Ng(a.y, l, cx, r ? r.y : void 0, o ? o.y : void 0);
}
function Vg(a) {
  return a.translate === 0 && a.scale === 1;
}
function O0(a) {
  return Vg(a.x) && Vg(a.y);
}
function jg(a, l) {
  return a.min === l.min && a.max === l.max;
}
function fx(a, l) {
  return jg(a.x, l.x) && jg(a.y, l.y);
}
function wg(a, l) {
  return Math.round(a.min) === Math.round(l.min) && Math.round(a.max) === Math.round(l.max);
}
function z0(a, l) {
  return wg(a.x, l.x) && wg(a.y, l.y);
}
function Ug(a) {
  return Te(a.x) / Te(a.y);
}
function Bg(a, l) {
  return a.translate === l.translate && a.scale === l.scale && a.originPoint === l.originPoint;
}
function Tn(a) {
  return [a("x"), a("y")];
}
function hx(a, l, r) {
  let o = "";
  const f = a.x.translate / l.x, d = a.y.translate / l.y, h = r?.z || 0;
  if ((f || d || h) && (o = `translate3d(${f}px, ${d}px, ${h}px) `), (l.x !== 1 || l.y !== 1) && (o += `scale(${1 / l.x}, ${1 / l.y}) `), r) {
    const { transformPerspective: v, rotate: g, pathRotation: p, rotateX: b, rotateY: j, skewX: N, skewY: U } = r;
    v && (o = `perspective(${v}px) ${o}`), g && (o += `rotate(${g}deg) `), p && (o += `rotate(${p}deg) `), b && (o += `rotateX(${b}deg) `), j && (o += `rotateY(${j}deg) `), N && (o += `skewX(${N}deg) `), U && (o += `skewY(${U}deg) `);
  }
  const y = a.x.scale * l.x, S = a.y.scale * l.y;
  return (y !== 1 || S !== 1) && (o += `scale(${y}, ${S})`), o || "none";
}
const dx = ih.length, Hg = (a) => typeof a == "string" ? parseFloat(a) : a, Lg = (a) => typeof a == "number" || F.test(a);
function mx(a, l, r, o, f, d) {
  f ? (a.opacity = Vt(0, r.opacity ?? 1, yx(o)), a.opacityExit = Vt(l.opacity ?? 1, 0, px(o))) : d && (a.opacity = Vt(l.opacity ?? 1, r.opacity ?? 1, o));
  for (let h = 0; h < dx; h++) {
    const y = ih[h];
    let S = Yg(l, y), v = Yg(r, y);
    if (S === void 0 && v === void 0)
      continue;
    S || (S = 0), v || (v = 0), S === 0 || v === 0 || Lg(S) === Lg(v) ? (a[y] = Math.max(Vt(Hg(S), Hg(v), o), 0), (En.test(v) || En.test(S)) && (a[y] += "%")) : a[y] = v;
  }
  (l.rotate || r.rotate) && (a.rotate = Vt(l.rotate || 0, r.rotate || 0, o));
}
function Yg(a, l) {
  return a[l] !== void 0 ? a[l] : a.borderRadius;
}
const yx = /* @__PURE__ */ R0(0, 0.5, Ev), px = /* @__PURE__ */ R0(0.5, 0.95, Fe);
function R0(a, l, r) {
  return (o) => o < a ? 0 : o > l ? 1 : r(/* @__PURE__ */ Il(a, l, o));
}
function gx(a, l, r) {
  const o = he(a) ? a : Ka(a);
  return o.start(th("", o, l, r)), o.animation;
}
function es(a, l, r, o = { passive: !0 }) {
  return a.addEventListener(l, r, o), () => a.removeEventListener(l, r, o);
}
const vx = (a, l) => a.depth - l.depth;
class Sx {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(l) {
    Gf(this.children, l), this.isDirty = !0;
  }
  remove(l) {
    Fu(this.children, l), this.isDirty = !0;
  }
  forEach(l) {
    this.isDirty && this.children.sort(vx), this.isDirty = !1, this.children.forEach(l);
  }
}
function Tx(a, l) {
  const r = Se.now(), o = ({ timestamp: f }) => {
    const d = f - r;
    d >= l && (vi(o), a(d - l));
  };
  return jt.setup(o, !0), () => vi(o);
}
function Ju(a) {
  return he(a) ? a.get() : a;
}
class bx {
  constructor() {
    this.members = [];
  }
  add(l) {
    Gf(this.members, l);
    for (let r = this.members.length - 1; r >= 0; r--) {
      const o = this.members[r];
      if (o === l || o === this.lead || o === this.prevLead)
        continue;
      const f = o.instance;
      (!f || f.isConnected === !1) && !o.snapshot && (Fu(this.members, o), o.unmount());
    }
    l.scheduleRender();
  }
  remove(l) {
    if (Fu(this.members, l), l === this.prevLead && (this.prevLead = void 0), l === this.lead) {
      const r = this.members[this.members.length - 1];
      r && this.promote(r);
    }
  }
  relegate(l) {
    for (let r = this.members.indexOf(l) - 1; r >= 0; r--) {
      const o = this.members[r];
      if (o.isPresent !== !1 && o.instance?.isConnected !== !1)
        return this.promote(o), !0;
    }
    return !1;
  }
  promote(l, r) {
    const o = this.lead;
    if (l !== o && (this.prevLead = o, this.lead = l, l.show(), o)) {
      o.updateSnapshot(), l.scheduleRender();
      const { layoutDependency: f } = o.options, { layoutDependency: d } = l.options;
      (f === void 0 || f !== d) && (l.resumeFrom = o, r && (o.preserveOpacity = !0), o.snapshot && (l.snapshot = o.snapshot, l.snapshot.latestValues = o.animationValues || o.latestValues), l.root?.isUpdating && (l.isLayoutDirty = !0)), l.options.crossfade === !1 && o.hide();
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
const Pu = {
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
}, of = ["", "X", "Y", "Z"], Ex = 1e3;
let Ax = 0;
function rf(a, l, r, o) {
  const { latestValues: f } = l;
  f[a] && (r[a] = f[a], l.setStaticValue(a, 0), o && (o[a] = 0));
}
function N0(a) {
  if (a.hasCheckedOptimisedAppear = !0, a.root === a)
    return;
  const { visualElement: l } = a.options;
  if (!l)
    return;
  const r = $v(l);
  if (window.MotionHasOptimisedAnimation(r, "transform")) {
    const { layout: f, layoutId: d } = a.options;
    window.MotionCancelOptimisedAnimation(r, "transform", jt, !(f || d));
  }
  const { parent: o } = a;
  o && !o.hasCheckedOptimisedAppear && N0(o);
}
function _0({ attachResizeListener: a, defaultParent: l, measureScroll: r, checkIsScrollRoot: o, resetTransform: f }) {
  return class {
    constructor(h = {}, y = l?.()) {
      this.id = Ax++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(Dx), this.nodes.forEach(_x), this.nodes.forEach(Vx), this.nodes.forEach(Cx);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = h, this.root = y ? y.root || y : this, this.path = y ? [...y.path, y] : [], this.parent = y, this.depth = y ? y.depth + 1 : 0;
      for (let S = 0; S < this.path.length; S++)
        this.path[S].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Sx());
    }
    addEventListener(h, y) {
      return this.eventHandlers.has(h) || this.eventHandlers.set(h, new Xf()), this.eventHandlers.get(h).add(y);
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
      this.isSVG = sh(h) && !DA(h), this.instance = h;
      const { layoutId: y, layout: S, visualElement: v } = this.options;
      if (v && !v.current && v.mount(h), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (S || y) && (this.isLayoutDirty = !0), a) {
        let g, p = 0;
        const b = () => this.root.updateBlockedByResize = !1;
        jt.read(() => {
          p = window.innerWidth;
        }), a(h, () => {
          const j = window.innerWidth;
          j !== p && (p = j, this.root.updateBlockedByResize = !0, g && g(), g = Tx(b, 250), Pu.hasAnimatedSinceResize && (Pu.hasAnimatedSinceResize = !1, this.nodes.forEach(Xg)));
        });
      }
      y && this.root.registerSharedNode(y, this), this.options.animate !== !1 && v && (y || S) && this.addEventListener("didUpdate", ({ delta: g, hasLayoutChanged: p, hasRelativeLayoutChanged: b, layout: j }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const N = this.options.transition || v.getDefaultTransition() || Hx, { onLayoutAnimationStart: U, onLayoutAnimationComplete: w } = v.getProps(), H = !this.targetLayout || !z0(this.targetLayout, j), q = !p && b;
        if (this.options.layoutRoot || this.resumeFrom || q || p && (H || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const G = {
            ...$f(N, "layout"),
            onPlay: U,
            onComplete: w
          };
          (v.shouldReduceMotion || this.options.layoutRoot) && (G.delay = 0, G.type = !1), this.startAnimation(G), this.setAnimationOrigin(g, q, G.path);
        } else
          p || Xg(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = j;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const h = this.getStack();
      h && h.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), vi(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(jx), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && N0(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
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
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), S && this.nodes.forEach(zx), this.nodes.forEach(qg);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Gg);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(Rx), this.nodes.forEach(Nx), this.nodes.forEach(xx), this.nodes.forEach(Mx)) : this.nodes.forEach(Gg), this.clearAllSnapshots();
      const y = Se.now();
      fe.delta = An(0, 1e3 / 60, y - fe.timestamp), fe.timestamp = y, fe.isProcessing = !0, $c.update.process(fe), $c.preRender.process(fe), $c.render.process(fe), fe.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, ah.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(Ox), this.sharedNodes.forEach(wx);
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
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !Te(this.snapshot.measuredBox.x) && !Te(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let S = 0; S < this.path.length; S++)
          this.path[S].updateScroll();
      const h = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = kt()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: y } = this.options;
      y && y.notify("LayoutMeasure", this.layout.layoutBox, h ? h.layoutBox : void 0);
    }
    updateScroll(h = "measure") {
      let y = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === h && (y = !1), y && this.instance) {
        const S = o(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: h,
          isRoot: S,
          offset: r(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : S
        };
      }
    }
    resetTransform() {
      if (!f)
        return;
      const h = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, y = this.projectionDelta && !O0(this.projectionDelta), S = this.getTransformTemplate(), v = S ? S(this.latestValues, "") : void 0, g = v !== this.prevTransformTemplateValue;
      h && this.instance && (y || Zi(this.latestValues) || g) && (f(this.instance, v), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(h = !0) {
      const y = this.measurePageBox();
      let S = this.removeElementScroll(y);
      return h && (S = this.removeTransform(S)), Lx(S), {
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
        return kt();
      const y = h.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(Yx))) {
        const { scroll: v } = this.root;
        v && (bn(y.x, v.offset.x), bn(y.y, v.offset.y));
      }
      return y;
    }
    removeElementScroll(h) {
      const y = kt();
      if (an(y, h), this.scroll?.wasRoot)
        return y;
      for (let S = 0; S < this.path.length; S++) {
        const v = this.path[S], { scroll: g, options: p } = v;
        v !== this.root && g && p.layoutScroll && (g.wasRoot && an(y, h), bn(y.x, g.offset.x), bn(y.y, g.offset.y));
      }
      return y;
    }
    applyTransform(h, y = !1, S) {
      const v = S || kt();
      an(v, h);
      for (let g = 0; g < this.path.length; g++) {
        const p = this.path[g];
        !y && p.options.layoutScroll && p.scroll && p !== p.root && (bn(v.x, -p.scroll.offset.x), bn(v.y, -p.scroll.offset.y)), Zi(p.latestValues) && Ku(v, p.latestValues, p.layout?.layoutBox);
      }
      return Zi(this.latestValues) && Ku(v, this.latestValues, this.layout?.layoutBox), v;
    }
    removeTransform(h) {
      const y = kt();
      an(y, h);
      for (let S = 0; S < this.path.length; S++) {
        const v = this.path[S];
        if (!Zi(v.latestValues))
          continue;
        let g;
        v.instance && (jf(v.latestValues) && v.updateSnapshot(), g = kt(), an(g, v.measurePageBox())), _g(y, v.latestValues, v.snapshot?.layoutBox, g);
      }
      return Zi(this.latestValues) && _g(y, this.latestValues), y;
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
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== fe.timestamp && this.relativeParent.resolveTargetDelta(!0);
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
      this.resolvedRelativeTargetAt = fe.timestamp;
      const b = this.getClosestProjectingParent();
      b && this.linkedParentVersion !== b.layoutVersion && !b.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && b && b.layout ? this.createRelativeTarget(b, this.layout.layoutBox, b.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = kt(), this.targetWithTransforms = kt()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), ux(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : an(this.target, this.layout.layoutBox), p0(this.target, this.targetDelta)) : an(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && b && !!b.resumingFrom == !!this.resumingFrom && !b.options.layoutScroll && b.target && this.animationProgress !== 1 ? this.createRelativeTarget(b, this.target, b.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || jf(this.parent.latestValues) || y0(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(h, y, S) {
      this.relativeParent = h, this.linkedParentVersion = h.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = kt(), this.relativeTargetOrigin = kt(), ao(this.relativeTargetOrigin, y, S, this.options.layoutAnchor || void 0), an(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const h = this.getLead(), y = !!this.resumingFrom || this !== h;
      let S = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (S = !1), y && (this.isSharedProjectionDirty || this.isTransformDirty) && (S = !1), this.resolvedRelativeTargetAt === fe.timestamp && (S = !1), S)
        return;
      const { layout: v, layoutId: g } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(v || g))
        return;
      an(this.layoutCorrected, this.layout.layoutBox);
      const p = this.treeScale.x, b = this.treeScale.y;
      UA(this.layoutCorrected, this.treeScale, this.path, y), h.layout && !h.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (h.target = h.layout.layoutBox, h.targetWithTransforms = kt());
      const { target: j } = h;
      if (!j) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Dg(this.prevProjectionDelta.x, this.projectionDelta.x), Dg(this.prevProjectionDelta.y, this.projectionDelta.y)), kl(this.projectionDelta, this.layoutCorrected, j, this.latestValues), (this.treeScale.x !== p || this.treeScale.y !== b || !Bg(this.projectionDelta.x, this.prevProjectionDelta.x) || !Bg(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", j));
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
      this.prevProjectionDelta = Qa(), this.projectionDelta = Qa(), this.projectionDeltaWithTransform = Qa();
    }
    setAnimationOrigin(h, y = !1, S) {
      const v = this.snapshot, g = v ? v.latestValues : {}, p = { ...this.latestValues }, b = Qa();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !y;
      const j = kt(), N = v ? v.source : void 0, U = this.layout ? this.layout.source : void 0, w = N !== U, H = this.getStack(), q = !H || H.members.length <= 1, G = !!(w && !q && this.options.crossfade === !0 && !this.path.some(Bx));
      this.animationProgress = 0;
      let Q;
      const at = S?.interpolateProjection(h);
      this.mixTargetDelta = (ft) => {
        const K = ft / 1e3, X = at?.(K);
        X ? (b.x.translate = X.x, b.x.scale = Vt(h.x.scale, 1, K), b.x.origin = h.x.origin, b.x.originPoint = h.x.originPoint, b.y.translate = X.y, b.y.scale = Vt(h.y.scale, 1, K), b.y.origin = h.y.origin, b.y.originPoint = h.y.originPoint) : (Qg(b.x, h.x, K), Qg(b.y, h.y, K)), this.setTargetDelta(b), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (ao(j, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), Ux(this.relativeTarget, this.relativeTargetOrigin, j, K), Q && fx(this.relativeTarget, Q) && (this.isProjectionDirty = !1), Q || (Q = kt()), an(Q, this.relativeTarget)), w && (this.animationValues = p, mx(p, g, this.latestValues, K, G, q)), X && X.rotate !== void 0 && (this.animationValues || (this.animationValues = p), this.animationValues.pathRotation = X.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = K;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(h) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (vi(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = jt.update(() => {
        Pu.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Ka(0)), this.motionValue.jump(0, !1), this.currentAnimation = gx(this.motionValue, [0, 1e3], {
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
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Ex), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const h = this.getLead();
      let { targetWithTransforms: y, target: S, layout: v, latestValues: g } = h;
      if (!(!y || !S || !v)) {
        if (this !== h && this.layout && v && V0(this.options.animationType, this.layout.layoutBox, v.layoutBox)) {
          S = this.target || kt();
          const p = Te(this.layout.layoutBox.x);
          S.x.min = h.target.x.min, S.x.max = S.x.min + p;
          const b = Te(this.layout.layoutBox.y);
          S.y.min = h.target.y.min, S.y.max = S.y.min + b;
        }
        an(y, S), Ku(y, g), kl(this.projectionDeltaWithTransform, this.layoutCorrected, y, g);
      }
    }
    registerSharedNode(h, y) {
      this.sharedNodes.has(h) || this.sharedNodes.set(h, new bx()), this.sharedNodes.get(h).add(y);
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
      S.z && rf("z", h, v, this.animationValues);
      for (let g = 0; g < of.length; g++)
        rf(`rotate${of[g]}`, h, v, this.animationValues), rf(`skew${of[g]}`, h, v, this.animationValues);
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
        this.needsReset = !1, h.visibility = "", h.opacity = "", h.pointerEvents = Ju(y?.pointerEvents) || "", h.transform = S ? S(this.latestValues, "") : "none";
        return;
      }
      const v = this.getLead();
      if (!this.projectionDelta || !this.layout || !v.target) {
        this.options.layoutId && (h.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, h.pointerEvents = Ju(y?.pointerEvents) || ""), this.hasProjected && !Zi(this.latestValues) && (h.transform = S ? S({}, "") : "none", this.hasProjected = !1);
        return;
      }
      h.visibility = "";
      const g = v.animationValues || v.latestValues;
      this.applyTransformsToTarget();
      let p = hx(this.projectionDeltaWithTransform, this.treeScale, g);
      S && (p = S(g, p)), h.transform = p;
      const { x: b, y: j } = this.projectionDelta;
      h.transformOrigin = `${b.origin * 100}% ${j.origin * 100}% 0`, v.animationValues ? h.opacity = v === this ? g.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : g.opacityExit : h.opacity = v === this ? g.opacity !== void 0 ? g.opacity : "" : g.opacityExit !== void 0 ? g.opacityExit : 0;
      for (const N in Uf) {
        if (g[N] === void 0)
          continue;
        const { correct: U, applyTo: w, isCSSVariable: H } = Uf[N], q = p === "none" ? g[N] : U(g[N], v);
        if (w) {
          const G = w.length;
          for (let Q = 0; Q < G; Q++)
            h[w[Q]] = q;
        } else
          H ? this.options.visualElement.renderState.vars[N] = q : h[N] = q;
      }
      this.options.layoutId && (h.pointerEvents = v === this ? Ju(y?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((h) => h.currentAnimation?.stop()), this.root.nodes.forEach(qg), this.root.sharedNodes.clear();
    }
  };
}
function xx(a) {
  a.updateLayout();
}
function Mx(a) {
  const l = a.resumeFrom?.snapshot || a.snapshot;
  if (a.isLead() && a.layout && l && a.hasListeners("didUpdate")) {
    const { layoutBox: r, measuredBox: o } = a.layout, { animationType: f } = a.options, d = l.source !== a.layout.source;
    if (f === "size")
      Tn((g) => {
        const p = d ? l.measuredBox[g] : l.layoutBox[g], b = Te(p);
        p.min = r[g].min, p.max = p.min + b;
      });
    else if (f === "x" || f === "y") {
      const g = f === "x" ? "y" : "x";
      Bf(d ? l.measuredBox[g] : l.layoutBox[g], r[g]);
    } else V0(f, l.layoutBox, r) && Tn((g) => {
      const p = d ? l.measuredBox[g] : l.layoutBox[g], b = Te(r[g]);
      p.max = p.min + b, a.relativeTarget && !a.currentAnimation && (a.isProjectionDirty = !0, a.relativeTarget[g].max = a.relativeTarget[g].min + b);
    });
    const h = Qa();
    kl(h, r, l.layoutBox);
    const y = Qa();
    d ? kl(y, a.applyTransform(o, !0), l.measuredBox) : kl(y, r, l.layoutBox);
    const S = !O0(h);
    let v = !1;
    if (!a.resumeFrom) {
      const g = a.getClosestProjectingParent();
      if (g && !g.resumeFrom) {
        const { snapshot: p, layout: b } = g;
        if (p && b) {
          const j = a.options.layoutAnchor || void 0, N = kt();
          ao(N, l.layoutBox, p.layoutBox, j);
          const U = kt();
          ao(U, r, b.layoutBox, j), z0(N, U) || (v = !0), g.options.layoutRoot && (a.relativeTarget = U, a.relativeTargetOrigin = N, a.relativeParent = g);
        }
      }
    }
    a.notifyListeners("didUpdate", {
      layout: r,
      snapshot: l,
      delta: y,
      layoutDelta: h,
      hasLayoutChanged: S,
      hasRelativeLayoutChanged: v
    });
  } else if (a.isLead()) {
    const { onExitComplete: r } = a.options;
    r && r();
  }
  a.options.transition = void 0;
}
function Dx(a) {
  a.parent && (a.isProjecting() || (a.isProjectionDirty = a.parent.isProjectionDirty), a.isSharedProjectionDirty || (a.isSharedProjectionDirty = !!(a.isProjectionDirty || a.parent.isProjectionDirty || a.parent.isSharedProjectionDirty)), a.isTransformDirty || (a.isTransformDirty = a.parent.isTransformDirty));
}
function Cx(a) {
  a.isProjectionDirty = a.isSharedProjectionDirty = a.isTransformDirty = !1;
}
function Ox(a) {
  a.clearSnapshot();
}
function qg(a) {
  a.clearMeasurements();
}
function zx(a) {
  a.isLayoutDirty = !0, a.updateLayout();
}
function Gg(a) {
  a.isLayoutDirty = !1;
}
function Rx(a) {
  a.isAnimationBlocked && a.layout && !a.isLayoutDirty && (a.snapshot = a.layout, a.isLayoutDirty = !0);
}
function Nx(a) {
  const { visualElement: l } = a.options;
  l && l.getProps().onBeforeLayoutMeasure && l.notify("BeforeLayoutMeasure"), a.resetTransform();
}
function Xg(a) {
  a.finishAnimation(), a.targetDelta = a.relativeTarget = a.target = void 0, a.isProjectionDirty = !0;
}
function _x(a) {
  a.resolveTargetDelta();
}
function Vx(a) {
  a.calcProjection();
}
function jx(a) {
  a.resetSkewAndRotation();
}
function wx(a) {
  a.removeLeadSnapshot();
}
function Qg(a, l, r) {
  a.translate = Vt(l.translate, 0, r), a.scale = Vt(l.scale, 1, r), a.origin = l.origin, a.originPoint = l.originPoint;
}
function Zg(a, l, r, o) {
  a.min = Vt(l.min, r.min, o), a.max = Vt(l.max, r.max, o);
}
function Ux(a, l, r, o) {
  Zg(a.x, l.x, r.x, o), Zg(a.y, l.y, r.y, o);
}
function Bx(a) {
  return a.animationValues && a.animationValues.opacityExit !== void 0;
}
const Hx = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Kg = (a) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(a), Jg = Kg("applewebkit/") && !Kg("chrome/") ? Math.round : Fe;
function Pg(a) {
  a.min = Jg(a.min), a.max = Jg(a.max);
}
function Lx(a) {
  Pg(a.x), Pg(a.y);
}
function V0(a, l, r) {
  return a === "position" || a === "preserve-aspect" && !sx(Ug(l), Ug(r), 0.2);
}
function Yx(a) {
  return a !== a.root && a.scroll?.wasRoot;
}
const qx = _0({
  attachResizeListener: (a, l) => es(a, "resize", l),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0
  }),
  checkIsScrollRoot: () => !0
}), cf = {
  current: void 0
}, j0 = _0({
  measureScroll: (a) => ({
    x: a.scrollLeft,
    y: a.scrollTop
  }),
  defaultParent: () => {
    if (!cf.current) {
      const a = new qx({});
      a.mount(window), a.setOptions({ layoutScroll: !0 }), cf.current = a;
    }
    return cf.current;
  },
  resetTransform: (a, l) => {
    a.style.transform = l !== void 0 ? l : "none";
  },
  checkIsScrollRoot: (a) => window.getComputedStyle(a).position === "fixed"
}), w0 = k.createContext({
  transformPagePoint: (a) => a,
  isStatic: !1,
  reducedMotion: "never"
});
function Gx(a = !0) {
  const l = k.useContext(qf);
  if (l === null)
    return [!0, null];
  const { isPresent: r, onExitComplete: o, register: f } = l, d = k.useId();
  k.useEffect(() => {
    if (a)
      return f(d);
  }, [a]);
  const h = k.useCallback(() => a && o && o(d), [d, o, a]);
  return !r && o ? [!1, h] : [!0];
}
const U0 = k.createContext({ strict: !1 }), Fg = {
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
let kg = !1;
function Xx() {
  if (kg)
    return;
  const a = {};
  for (const l in Fg)
    a[l] = {
      isEnabled: (r) => Fg[l].some((o) => !!r[o])
    };
  h0(a), kg = !0;
}
function B0() {
  return Xx(), _A();
}
function Qx(a) {
  const l = B0();
  for (const r in a)
    l[r] = {
      ...l[r],
      ...a[r]
    };
  h0(l);
}
const Zx = /* @__PURE__ */ new Set([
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
function lo(a) {
  return a.startsWith("while") || a.startsWith("drag") && a !== "draggable" || a.startsWith("layout") || a.startsWith("onTap") || a.startsWith("onPan") || a.startsWith("onLayout") || Zx.has(a);
}
let H0 = (a) => !lo(a);
function Kx(a) {
  typeof a == "function" && (H0 = (l) => l.startsWith("on") ? !lo(l) : a(l));
}
try {
  Kx(require("@emotion/is-prop-valid").default);
} catch {
}
function Jx(a, l, r) {
  const o = {};
  for (const f in a)
    f === "values" && typeof a.values == "object" || he(a[f]) || (H0(f) || r === !0 && lo(f) || !l && !lo(f) || // If trying to use native HTML drag events, forward drag listeners
    a.draggable && f.startsWith("onDrag")) && (o[f] = a[f]);
  return o;
}
const co = /* @__PURE__ */ k.createContext({});
function Px(a, l) {
  if (ro(a)) {
    const { initial: r, animate: o } = a;
    return {
      initial: r === !1 || ts(r) ? r : void 0,
      animate: ts(o) ? o : void 0
    };
  }
  return a.inherit !== !1 ? l : {};
}
function Fx(a) {
  const { initial: l, animate: r } = Px(a, k.useContext(co));
  return k.useMemo(() => ({ initial: l, animate: r }), [Wg(l), Wg(r)]);
}
function Wg(a) {
  return Array.isArray(a) ? a.join(" ") : a;
}
const hh = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function L0(a, l, r) {
  for (const o in l)
    !he(l[o]) && !S0(o, r) && (a[o] = l[o]);
}
function kx({ transformTemplate: a }, l) {
  return k.useMemo(() => {
    const r = hh();
    return ch(r, l, a), Object.assign({}, r.vars, r.style);
  }, [l]);
}
function Wx(a, l) {
  const r = a.style || {}, o = {};
  return L0(o, r, a), Object.assign(o, kx(a, l)), o;
}
function Ix(a, l) {
  const r = {}, o = Wx(a, l);
  return a.drag && a.dragListener !== !1 && (r.draggable = !1, o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none", o.touchAction = a.drag === !0 ? "none" : `pan-${a.drag === "x" ? "y" : "x"}`), a.tabIndex === void 0 && (a.onTap || a.onTapStart || a.whileTap) && (r.tabIndex = 0), r.style = o, r;
}
const Y0 = () => ({
  ...hh(),
  attrs: {}
});
function $x(a, l, r, o) {
  const f = k.useMemo(() => {
    const d = Y0();
    return T0(d, l, E0(o), a.transformTemplate, a.style), {
      ...d.attrs,
      style: { ...d.style }
    };
  }, [l]);
  if (a.style) {
    const d = {};
    L0(d, a.style, a), f.style = { ...d, ...f.style };
  }
  return f;
}
const t2 = [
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
function dh(a) {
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
      !!(t2.indexOf(a) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(a))
    )
  );
}
function e2(a, l, r, { latestValues: o }, f, d = !1, h) {
  const S = (h ?? dh(a) ? $x : Ix)(l, o, f, a), v = Jx(l, typeof a == "string", d), g = a !== k.Fragment ? { ...v, ...S, ref: r } : {}, { children: p } = l, b = k.useMemo(() => he(p) ? p.get() : p, [p]);
  return k.createElement(a, {
    ...g,
    children: b
  });
}
function n2({ scrapeMotionValuesFromProps: a, createRenderState: l }, r, o, f) {
  return {
    latestValues: i2(r, o, f, a),
    renderState: l()
  };
}
function i2(a, l, r, o) {
  const f = {}, d = o(a, {});
  for (const b in d)
    f[b] = Ju(d[b]);
  let { initial: h, animate: y } = a;
  const S = ro(a), v = c0(a);
  l && v && !S && a.inherit !== !1 && (h === void 0 && (h = l.initial), y === void 0 && (y = l.animate));
  let g = r ? r.initial === !1 : !1;
  g = g || h === !1;
  const p = g ? y : h;
  if (p && typeof p != "boolean" && !oo(p)) {
    const b = Array.isArray(p) ? p : [p];
    for (let j = 0; j < b.length; j++) {
      const N = eh(a, b[j]);
      if (N) {
        const { transitionEnd: U, transition: w, ...H } = N;
        for (const q in H) {
          let G = H[q];
          if (Array.isArray(G)) {
            const Q = g ? G.length - 1 : 0;
            G = G[Q];
          }
          G !== null && (f[q] = G);
        }
        for (const q in U)
          f[q] = U[q];
      }
    }
  }
  return f;
}
const q0 = (a) => (l, r) => {
  const o = k.useContext(co), f = k.useContext(qf), d = () => n2(a, l, o, f);
  return r ? d() : nb(d);
}, a2 = /* @__PURE__ */ q0({
  scrapeMotionValuesFromProps: fh,
  createRenderState: hh
}), l2 = /* @__PURE__ */ q0({
  scrapeMotionValuesFromProps: A0,
  createRenderState: Y0
}), s2 = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function u2(a, l, r) {
  const o = k.useRef(r);
  k.useInsertionEffect(() => {
    o.current = r;
  });
  const f = k.useRef(null);
  return k.useCallback((d) => {
    d && a.onMount?.(d), l && (d ? l.mount(d) : l.unmount());
    const h = o.current;
    if (typeof h == "function")
      if (d) {
        const y = h(d);
        typeof y == "function" && (f.current = y);
      } else f.current ? (f.current(), f.current = null) : h(d);
    else h && (h.current = d);
  }, [l]);
}
const G0 = k.createContext({});
function qa(a) {
  return a && typeof a == "object" && Object.prototype.hasOwnProperty.call(a, "current");
}
function o2(a, l, r, o, f, d) {
  const { visualElement: h } = k.useContext(co), y = k.useContext(U0), S = k.useContext(qf), v = k.useContext(w0), g = v.reducedMotion, p = v.skipAnimations, b = k.useRef(null), j = k.useRef(!1);
  o = o || y.renderer, !b.current && o && (b.current = o(a, {
    visualState: l,
    parent: h,
    props: r,
    presenceContext: S,
    blockInitialAnimation: S ? S.initial === !1 : !1,
    reducedMotionConfig: g,
    skipAnimations: p,
    isSVG: d
  }), j.current && b.current && (b.current.manuallyAnimateOnMount = !0));
  const N = b.current, U = k.useContext(G0);
  N && !N.projection && f && (N.type === "html" || N.type === "svg") && r2(b.current, r, f, U);
  const w = k.useRef(!1);
  k.useInsertionEffect(() => {
    N && w.current && N.update(r, S);
  });
  const H = r[Iv], q = k.useRef(!!H && typeof window < "u" && !window.MotionHandoffIsComplete?.(H) && window.MotionHasOptimisedAnimation?.(H));
  return ab(() => {
    j.current = !0, N && (w.current = !0, window.MotionIsMounted = !0, N.updateFeatures(), N.scheduleRenderMicrotask(), q.current && N.animationState && N.animationState.animateChanges());
  }), k.useEffect(() => {
    N && (!q.current && N.animationState && N.animationState.animateChanges(), q.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(H);
    }), q.current = !1), N.enteringChildren = void 0);
  }), N;
}
function r2(a, l, r, o) {
  const { layoutId: f, layout: d, drag: h, dragConstraints: y, layoutScroll: S, layoutRoot: v, layoutAnchor: g, layoutCrossfade: p } = l;
  a.projection = new r(a.latestValues, l["data-framer-portal-id"] ? void 0 : X0(a.parent)), a.projection.setOptions({
    layoutId: f,
    layout: d,
    alwaysMeasureLayout: !!h || y && qa(y),
    visualElement: a,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof d == "string" ? d : "both",
    initialPromotionConfig: o,
    crossfade: p,
    layoutScroll: S,
    layoutRoot: v,
    layoutAnchor: g
  });
}
function X0(a) {
  if (a)
    return a.options.allowProjection !== !1 ? a.projection : X0(a.parent);
}
function ff(a, { forwardMotionProps: l = !1, type: r } = {}, o, f) {
  o && Qx(o);
  const d = r ? r === "svg" : dh(a), h = d ? l2 : a2;
  function y(v, g) {
    let p;
    const b = {
      ...k.useContext(w0),
      ...v,
      layoutId: c2(v)
    }, { isStatic: j } = b, N = Fx(v), U = h(v, j);
    if (!j && typeof window < "u") {
      f2();
      const w = h2(b);
      p = w.MeasureLayout, N.visualElement = o2(a, U, b, f, w.ProjectionNode, d);
    }
    return z.jsxs(co.Provider, { value: N, children: [p && N.visualElement ? z.jsx(p, { visualElement: N.visualElement, ...b }) : null, e2(a, v, u2(U, N.visualElement, g), U, j, l, d)] });
  }
  y.displayName = `motion.${typeof a == "string" ? a : `create(${a.displayName ?? a.name ?? ""})`}`;
  const S = k.forwardRef(y);
  return S[s2] = a, S;
}
function c2({ layoutId: a }) {
  const l = k.useContext(cv).id;
  return l && a !== void 0 ? l + "-" + a : a;
}
function f2(a, l) {
  k.useContext(U0).strict;
}
function h2(a) {
  const l = B0(), { drag: r, layout: o } = l;
  if (!r && !o)
    return {};
  const f = { ...r, ...o };
  return {
    MeasureLayout: r?.isEnabled(a) || o?.isEnabled(a) ? f.MeasureLayout : void 0,
    ProjectionNode: f.ProjectionNode
  };
}
function d2(a, l) {
  if (typeof Proxy > "u")
    return ff;
  const r = /* @__PURE__ */ new Map(), o = (d, h) => ff(d, h, a, l), f = (d, h) => o(d, h);
  return new Proxy(f, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (d, h) => h === "create" ? o : (r.has(h) || r.set(h, ff(h, void 0, a, l)), r.get(h))
  });
}
const m2 = (a, l) => l.isSVG ?? dh(a) ? new FA(l) : new XA(l, {
  allowProjection: a !== k.Fragment
});
class y2 extends Si {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(l) {
    super(l), l.animationState || (l.animationState = tx(l));
  }
  updateAnimationControlsSubscription() {
    const { animate: l } = this.node.getProps();
    oo(l) && (this.unmountControls = l.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: l } = this.node.getProps(), { animate: r } = this.node.prevProps || {};
    l !== r && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let p2 = 0;
class g2 extends Si {
  constructor() {
    super(...arguments), this.id = p2++, this.isExitComplete = !1;
  }
  update() {
    if (!this.node.presenceContext)
      return;
    const { isPresent: l, onExitComplete: r } = this.node.presenceContext, { isPresent: o } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || l === o)
      return;
    if (l && o === !1) {
      if (this.isExitComplete) {
        const { initial: d, custom: h } = this.node.getProps();
        if (typeof d == "string" || typeof d == "object" && d !== null && !Array.isArray(d)) {
          const y = Fi(this.node, d, h);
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
    r && !l && f.then(() => {
      this.isExitComplete = !0, r(this.id);
    });
  }
  mount() {
    const { register: l, onExitComplete: r } = this.node.presenceContext || {};
    r && r(this.id), l && (this.unmount = l(this.id));
  }
  unmount() {
  }
}
const v2 = {
  animation: {
    Feature: y2
  },
  exit: {
    Feature: g2
  }
};
function ls(a) {
  return {
    point: {
      x: a.pageX,
      y: a.pageY
    }
  };
}
const S2 = (a) => (l) => lh(l) && a(l, ls(l));
function Wl(a, l, r, o) {
  return es(a, l, S2(r), o);
}
const Q0 = ({ current: a }) => a ? a.ownerDocument.defaultView : null, Ig = (a, l) => Math.abs(a - l);
function T2(a, l) {
  const r = Ig(a.x, l.x), o = Ig(a.y, l.y);
  return Math.sqrt(r ** 2 + o ** 2);
}
const $g = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Z0 {
  constructor(l, r, { transformPagePoint: o, contextWindow: f = window, dragSnapToOrigin: d = !1, distanceThreshold: h = 3, element: y } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (N) => {
      this.handleScroll(N.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Lu(this.lastRawMoveEventInfo, this.transformPagePoint));
      const N = hf(this.lastMoveEventInfo, this.history), U = this.startEvent !== null, w = T2(N.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!U && !w)
        return;
      const { point: H } = N, { timestamp: q } = fe;
      this.history.push({ ...H, timestamp: q });
      const { onStart: G, onMove: Q } = this.handlers;
      U || (G && G(this.lastMoveEvent, N), this.startEvent = this.lastMoveEvent), Q && Q(this.lastMoveEvent, N);
    }, this.handlePointerMove = (N, U) => {
      this.lastMoveEvent = N, this.lastRawMoveEventInfo = U, this.lastMoveEventInfo = Lu(U, this.transformPagePoint), jt.update(this.updatePoint, !0);
    }, this.handlePointerUp = (N, U) => {
      this.end();
      const { onEnd: w, onSessionEnd: H, resumeAnimation: q } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && q && q(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const G = hf(N.type === "pointercancel" ? this.lastMoveEventInfo : Lu(U, this.transformPagePoint), this.history);
      this.startEvent && w && w(N, G), H && H(N, G);
    }, !lh(l))
      return;
    this.dragSnapToOrigin = d, this.handlers = r, this.transformPagePoint = o, this.distanceThreshold = h, this.contextWindow = f || window;
    const S = ls(l), v = Lu(S, this.transformPagePoint), { point: g } = v, { timestamp: p } = fe;
    this.history = [{ ...g, timestamp: p }];
    const { onSessionStart: b } = r;
    b && b(l, hf(v, this.history));
    const j = { passive: !0, capture: !0 };
    this.removeListeners = ns(Wl(this.contextWindow, "pointermove", this.handlePointerMove, j), Wl(this.contextWindow, "pointerup", this.handlePointerUp, j), Wl(this.contextWindow, "pointercancel", this.handlePointerUp, j)), y && this.startScrollTracking(y);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(l) {
    let r = l.parentElement;
    for (; r; ) {
      const o = getComputedStyle(r);
      ($g.has(o.overflowX) || $g.has(o.overflowY)) && this.scrollPositions.set(r, {
        x: r.scrollLeft,
        y: r.scrollTop
      }), r = r.parentElement;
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
    const r = this.scrollPositions.get(l);
    if (!r)
      return;
    const o = l === window, f = o ? { x: window.scrollX, y: window.scrollY } : {
      x: l.scrollLeft,
      y: l.scrollTop
    }, d = { x: f.x - r.x, y: f.y - r.y };
    d.x === 0 && d.y === 0 || (o ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += d.x, this.lastMoveEventInfo.point.y += d.y) : this.history.length > 0 && (this.history[0].x -= d.x, this.history[0].y -= d.y), this.scrollPositions.set(l, f), jt.update(this.updatePoint, !0));
  }
  updateHandlers(l) {
    this.handlers = l;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), vi(this.updatePoint);
  }
}
function Lu(a, l) {
  return l ? { point: l(a.point) } : a;
}
function tv(a, l) {
  return { x: a.x - l.x, y: a.y - l.y };
}
function hf({ point: a }, l) {
  return {
    point: a,
    delta: tv(a, K0(l)),
    offset: tv(a, b2(l)),
    velocity: E2(l, 0.1)
  };
}
function b2(a) {
  return a[0];
}
function K0(a) {
  return a[a.length - 1];
}
function E2(a, l) {
  if (a.length < 2)
    return { x: 0, y: 0 };
  let r = a.length - 1, o = null;
  const f = K0(a);
  for (; r >= 0 && (o = a[r], !(f.timestamp - o.timestamp > /* @__PURE__ */ He(l))); )
    r--;
  if (!o)
    return { x: 0, y: 0 };
  o === a[0] && a.length > 2 && f.timestamp - o.timestamp > /* @__PURE__ */ He(l) * 2 && (o = a[1]);
  const d = /* @__PURE__ */ Pe(f.timestamp - o.timestamp);
  if (d === 0)
    return { x: 0, y: 0 };
  const h = {
    x: (f.x - o.x) / d,
    y: (f.y - o.y) / d
  };
  return h.x === 1 / 0 && (h.x = 0), h.y === 1 / 0 && (h.y = 0), h;
}
function A2(a, { min: l, max: r }, o) {
  return l !== void 0 && a < l ? a = o ? Vt(l, a, o.min) : Math.max(a, l) : r !== void 0 && a > r && (a = o ? Vt(r, a, o.max) : Math.min(a, r)), a;
}
function ev(a, l, r) {
  return {
    min: l !== void 0 ? a.min + l : void 0,
    max: r !== void 0 ? a.max + r - (a.max - a.min) : void 0
  };
}
function x2(a, { top: l, left: r, bottom: o, right: f }) {
  return {
    x: ev(a.x, r, f),
    y: ev(a.y, l, o)
  };
}
function nv(a, l) {
  let r = l.min - a.min, o = l.max - a.max;
  return l.max - l.min < a.max - a.min && ([r, o] = [o, r]), { min: r, max: o };
}
function M2(a, l) {
  return {
    x: nv(a.x, l.x),
    y: nv(a.y, l.y)
  };
}
function D2(a, l) {
  let r = 0.5;
  const o = Te(a), f = Te(l);
  return f > o ? r = /* @__PURE__ */ Il(l.min, l.max - o, a.min) : o > f && (r = /* @__PURE__ */ Il(a.min, a.max - f, l.min)), An(0, 1, r);
}
function C2(a, l) {
  const r = {};
  return l.min !== void 0 && (r.min = l.min - a.min), l.max !== void 0 && (r.max = l.max - a.min), r;
}
const Hf = 0.35;
function O2(a = Hf) {
  return a === !1 ? a = 0 : a === !0 && (a = Hf), {
    x: iv(a, "left", "right"),
    y: iv(a, "top", "bottom")
  };
}
function iv(a, l, r) {
  return {
    min: av(a, l),
    max: av(a, r)
  };
}
function av(a, l) {
  return typeof a == "number" ? a : a[l] || 0;
}
const z2 = /* @__PURE__ */ new WeakMap();
class R2 {
  constructor(l) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = kt(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = l;
  }
  start(l, { snapToCursor: r = !1, distanceThreshold: o } = {}) {
    const { presenceContext: f } = this.visualElement;
    if (f && f.isPresent === !1)
      return;
    const d = (p) => {
      r && this.snapToCursor(ls(p).point), this.stopAnimation();
    }, h = (p, b) => {
      const { drag: j, dragPropagation: N, onDragStart: U } = this.getProps();
      if (j && !N && (this.openDragLock && this.openDragLock(), this.openDragLock = rA(j), !this.openDragLock))
        return;
      this.latestPointerEvent = p, this.latestPanInfo = b, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Tn((H) => {
        let q = this.getAxisMotionValue(H).get() || 0;
        if (En.test(q)) {
          const { projection: G } = this.visualElement;
          if (G && G.layout) {
            const Q = G.layout.layoutBox[H];
            Q && (q = Te(Q) * (parseFloat(q) / 100));
          }
        }
        this.originPoint[H] = q;
      }), U && jt.update(() => U(p, b), !1, !0), zf(this.visualElement, "transform");
      const { animationState: w } = this.visualElement;
      w && w.setActive("whileDrag", !0);
    }, y = (p, b) => {
      this.latestPointerEvent = p, this.latestPanInfo = b;
      const { dragPropagation: j, dragDirectionLock: N, onDirectionLock: U, onDrag: w } = this.getProps();
      if (!j && !this.openDragLock)
        return;
      const { offset: H } = b;
      if (N && this.currentDirection === null) {
        this.currentDirection = _2(H), this.currentDirection !== null && U && U(this.currentDirection);
        return;
      }
      this.updateAxis("x", b.point, H), this.updateAxis("y", b.point, H), this.visualElement.render(), w && jt.update(() => w(p, b), !1, !0);
    }, S = (p, b) => {
      this.latestPointerEvent = p, this.latestPanInfo = b, this.stop(p, b), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, v = () => {
      const { dragSnapToOrigin: p } = this.getProps();
      (p || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: g } = this.getProps();
    this.panSession = new Z0(l, {
      onSessionStart: d,
      onStart: h,
      onMove: y,
      onSessionEnd: S,
      resumeAnimation: v
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: g,
      distanceThreshold: o,
      contextWindow: Q0(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(l, r) {
    const o = l || this.latestPointerEvent, f = r || this.latestPanInfo, d = this.isDragging;
    if (this.cancel(), !d || !f || !o)
      return;
    const { velocity: h } = f;
    this.startAnimation(h);
    const { onDragEnd: y } = this.getProps();
    y && jt.postRender(() => y(o, f));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: l, animationState: r } = this.visualElement;
    l && (l.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: o } = this.getProps();
    !o && this.openDragLock && (this.openDragLock(), this.openDragLock = null), r && r.setActive("whileDrag", !1);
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
  updateAxis(l, r, o) {
    const { drag: f } = this.getProps();
    if (!o || !Yu(l, f, this.currentDirection))
      return;
    const d = this.getAxisMotionValue(l);
    let h = this.originPoint[l] + o[l];
    this.constraints && this.constraints[l] && (h = A2(h, this.constraints[l], this.elastic[l])), d.set(h);
  }
  resolveConstraints() {
    const { dragConstraints: l, dragElastic: r } = this.getProps(), o = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, f = this.constraints;
    l && qa(l) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : l && o ? this.constraints = x2(o.layoutBox, l) : this.constraints = !1, this.elastic = O2(r), f !== this.constraints && !qa(l) && o && this.constraints && !this.hasMutatedConstraints && Tn((d) => {
      this.constraints !== !1 && this.getAxisMotionValue(d) && (this.constraints[d] = C2(o.layoutBox[d], this.constraints[d]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: l, onMeasureDragConstraints: r } = this.getProps();
    if (!l || !qa(l))
      return !1;
    const o = l.current, { projection: f } = this.visualElement;
    if (!f || !f.layout)
      return !1;
    f.root && (f.root.scroll = void 0, f.root.updateScroll());
    const d = BA(o, f.root, this.visualElement.getTransformPagePoint());
    let h = M2(f.layout.layoutBox, d);
    if (r) {
      const y = r(jA(h));
      this.hasMutatedConstraints = !!y, y && (h = m0(y));
    }
    return h;
  }
  startAnimation(l) {
    const { drag: r, dragMomentum: o, dragElastic: f, dragTransition: d, dragSnapToOrigin: h, onDragTransitionEnd: y } = this.getProps(), S = this.constraints || {}, v = Tn((g) => {
      if (!Yu(g, r, this.currentDirection))
        return;
      let p = S && S[g] || {};
      (h === !0 || h === g) && (p = { min: 0, max: 0 });
      const b = f ? 200 : 1e6, j = f ? 40 : 1e7, N = {
        type: "inertia",
        velocity: o ? l[g] : 0,
        bounceStiffness: b,
        bounceDamping: j,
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
  startAxisValueAnimation(l, r) {
    const o = this.getAxisMotionValue(l);
    return zf(this.visualElement, l), o.start(th(l, o, 0, r, this.visualElement, !1));
  }
  stopAnimation() {
    Tn((l) => this.getAxisMotionValue(l).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(l) {
    const r = `_drag${l.toUpperCase()}`, f = this.visualElement.getProps()[r];
    return f || this.visualElement.getValue(l, this.visualElement.latestValues[l] ?? 0);
  }
  snapToCursor(l) {
    Tn((r) => {
      const { drag: o } = this.getProps();
      if (!Yu(r, o, this.currentDirection))
        return;
      const { projection: f } = this.visualElement, d = this.getAxisMotionValue(r);
      if (f && f.layout) {
        const { min: h, max: y } = f.layout.layoutBox[r], S = d.get() || 0;
        d.set(l[r] - Vt(h, y, 0.5) + S);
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
    const { drag: l, dragConstraints: r } = this.getProps(), { projection: o } = this.visualElement;
    if (!qa(r) || !o || !this.constraints)
      return;
    this.stopAnimation();
    const f = { x: 0, y: 0 };
    Tn((h) => {
      const y = this.getAxisMotionValue(h);
      if (y && this.constraints !== !1) {
        const S = y.get();
        f[h] = D2({ min: S, max: S }, this.constraints[h]);
      }
    });
    const { transformTemplate: d } = this.visualElement.getProps();
    this.visualElement.current.style.transform = d ? d({}, "") : "none", o.root && o.root.updateScroll(), o.updateLayout(), this.constraints = !1, this.resolveConstraints(), Tn((h) => {
      if (!Yu(h, l, null))
        return;
      const y = this.getAxisMotionValue(h), { min: S, max: v } = this.constraints[h];
      y.set(Vt(S, v, f[h]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    z2.set(this.visualElement, this);
    const l = this.visualElement.current, r = Wl(l, "pointerdown", (v) => {
      const { drag: g, dragListener: p = !0 } = this.getProps(), b = v.target, j = b !== l && yA(b);
      g && p && !j && this.start(v);
    });
    let o;
    const f = () => {
      const { dragConstraints: v } = this.getProps();
      qa(v) && v.current && (this.constraints = this.resolveRefConstraints(), o || (o = N2(l, v.current, () => this.scalePositionWithinConstraints())));
    }, { projection: d } = this.visualElement, h = d.addEventListener("measure", f);
    d && !d.layout && (d.root && d.root.updateScroll(), d.updateLayout()), jt.read(f);
    const y = es(window, "resize", () => this.scalePositionWithinConstraints()), S = d.addEventListener("didUpdate", (({ delta: v, hasLayoutChanged: g }) => {
      this.isDragging && g && (Tn((p) => {
        const b = this.getAxisMotionValue(p);
        b && (this.originPoint[p] += v[p].translate, b.set(b.get() + v[p].translate));
      }), this.visualElement.render());
    }));
    return () => {
      y(), r(), h(), S && S(), o && o();
    };
  }
  getProps() {
    const l = this.visualElement.getProps(), { drag: r = !1, dragDirectionLock: o = !1, dragPropagation: f = !1, dragConstraints: d = !1, dragElastic: h = Hf, dragMomentum: y = !0 } = l;
    return {
      ...l,
      drag: r,
      dragDirectionLock: o,
      dragPropagation: f,
      dragConstraints: d,
      dragElastic: h,
      dragMomentum: y
    };
  }
}
function lv(a) {
  let l = !0;
  return () => {
    if (l) {
      l = !1;
      return;
    }
    a();
  };
}
function N2(a, l, r) {
  const o = mg(a, lv(r)), f = mg(l, lv(r));
  return () => {
    o(), f();
  };
}
function Yu(a, l, r) {
  return (l === !0 || l === a) && (r === null || r === a);
}
function _2(a, l = 10) {
  let r = null;
  return Math.abs(a.y) > l ? r = "y" : Math.abs(a.x) > l && (r = "x"), r;
}
class V2 extends Si {
  constructor(l) {
    super(l), this.removeGroupControls = Fe, this.removeListeners = Fe, this.controls = new R2(l);
  }
  mount() {
    const { dragControls: l } = this.node.getProps();
    l && (this.removeGroupControls = l.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Fe;
  }
  update() {
    const { dragControls: l } = this.node.getProps(), { dragControls: r } = this.node.prevProps || {};
    l !== r && (this.removeGroupControls(), l && (this.removeGroupControls = l.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const df = (a) => (l, r) => {
  a && jt.update(() => a(l, r), !1, !0);
};
class j2 extends Si {
  constructor() {
    super(...arguments), this.removePointerDownListener = Fe;
  }
  onPointerDown(l) {
    this.session = new Z0(l, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Q0(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: l, onPanStart: r, onPan: o, onPanEnd: f } = this.node.getProps();
    return {
      onSessionStart: df(l),
      onStart: df(r),
      onMove: df(o),
      onEnd: (d, h) => {
        delete this.session, f && jt.postRender(() => f(d, h));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Wl(this.node.current, "pointerdown", (l) => this.onPointerDown(l));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let mf = !1;
class w2 extends k.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: l, layoutGroup: r, switchLayoutGroup: o, layoutId: f } = this.props, { projection: d } = l;
    d && (r.group && r.group.add(d), o && o.register && f && o.register(d), mf && d.root.didUpdate(), d.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), d.setOptions({
      ...d.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Pu.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(l) {
    const { layoutDependency: r, visualElement: o, drag: f, isPresent: d } = this.props, { projection: h } = o;
    return h && (h.isPresent = d, l.layoutDependency !== r && h.setOptions({
      ...h.options,
      layoutDependency: r
    }), mf = !0, f || l.layoutDependency !== r || r === void 0 || l.isPresent !== d ? h.willUpdate() : this.safeToRemove(), l.isPresent !== d && (d ? h.promote() : h.relegate() || jt.postRender(() => {
      const y = h.getStack();
      (!y || !y.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: l, layoutAnchor: r } = this.props, { projection: o } = l;
    o && (o.options.layoutAnchor = r, o.root.didUpdate(), ah.postRender(() => {
      !o.currentAnimation && o.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: l, layoutGroup: r, switchLayoutGroup: o } = this.props, { projection: f } = l;
    mf = !0, f && (f.scheduleCheckAfterUnmount(), r && r.group && r.group.remove(f), o && o.deregister && o.deregister(f));
  }
  safeToRemove() {
    const { safeToRemove: l } = this.props;
    l && l();
  }
  render() {
    return null;
  }
}
function J0(a) {
  const [l, r] = Gx(), o = k.useContext(cv);
  return z.jsx(w2, { ...a, layoutGroup: o, switchLayoutGroup: k.useContext(G0), isPresent: l, safeToRemove: r });
}
const U2 = {
  pan: {
    Feature: j2
  },
  drag: {
    Feature: V2,
    ProjectionNode: j0,
    MeasureLayout: J0
  }
};
function sv(a, l, r) {
  const { props: o } = a;
  a.animationState && o.whileHover && a.animationState.setActive("whileHover", r === "Start");
  const f = "onHover" + r, d = o[f];
  d && jt.postRender(() => d(l, ls(l)));
}
class B2 extends Si {
  mount() {
    const { current: l } = this.node;
    l && (this.unmount = fA(l, (r, o) => (sv(this.node, o, "Start"), (f) => sv(this.node, f, "End"))));
  }
  unmount() {
  }
}
class H2 extends Si {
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
    this.unmount = ns(es(this.node.current, "focus", () => this.onFocus()), es(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function uv(a, l, r) {
  const { props: o } = a;
  if (a.current instanceof HTMLButtonElement && a.current.disabled)
    return;
  a.animationState && o.whileTap && a.animationState.setActive("whileTap", r === "Start");
  const f = "onTap" + (r === "End" ? "" : r), d = o[f];
  d && jt.postRender(() => d(l, ls(l)));
}
class L2 extends Si {
  mount() {
    const { current: l } = this.node;
    if (!l)
      return;
    const { globalTapTarget: r, propagate: o } = this.node.props;
    this.unmount = gA(l, (f, d) => (uv(this.node, d, "Start"), (h, { success: y }) => uv(this.node, h, y ? "End" : "Cancel")), {
      useGlobalTarget: r,
      stopPropagation: o?.tap === !1
    });
  }
  unmount() {
  }
}
const Lf = /* @__PURE__ */ new WeakMap(), yf = /* @__PURE__ */ new WeakMap(), Y2 = (a) => {
  const l = Lf.get(a.target);
  l && l(a);
}, q2 = (a) => {
  a.forEach(Y2);
};
function G2({ root: a, ...l }) {
  const r = a || document;
  yf.has(r) || yf.set(r, {});
  const o = yf.get(r), f = JSON.stringify(l);
  return o[f] || (o[f] = new IntersectionObserver(q2, { root: a, ...l })), o[f];
}
function X2(a, l, r) {
  const o = G2(l);
  return Lf.set(a, r), o.observe(a), () => {
    Lf.delete(a), o.unobserve(a);
  };
}
const Q2 = {
  some: 0,
  all: 1
};
class Z2 extends Si {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: l = {} } = this.node.getProps(), { root: r, margin: o, amount: f = "some", once: d } = l, h = {
      root: r ? r.current : void 0,
      rootMargin: o,
      threshold: typeof f == "number" ? f : Q2[f]
    }, y = (S) => {
      const { isIntersecting: v } = S;
      if (this.isInView === v || (this.isInView = v, d && !v && this.hasEnteredView))
        return;
      v && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", v);
      const { onViewportEnter: g, onViewportLeave: p } = this.node.getProps(), b = v ? g : p;
      b && b(S);
    };
    this.stopObserver = X2(this.node.current, h, y);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: l, prevProps: r } = this.node;
    ["amount", "margin", "root"].some(K2(l, r)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function K2({ viewport: a = {} }, { viewport: l = {} } = {}) {
  return (r) => a[r] !== l[r];
}
const J2 = {
  inView: {
    Feature: Z2
  },
  tap: {
    Feature: L2
  },
  focus: {
    Feature: H2
  },
  hover: {
    Feature: B2
  }
}, P2 = {
  layout: {
    ProjectionNode: j0,
    MeasureLayout: J0
  }
}, F2 = {
  ...v2,
  ...J2,
  ...U2,
  ...P2
}, k2 = /* @__PURE__ */ d2(F2, m2);
function P0() {
  !rh.current && f0();
  const [a] = k.useState(eo.current);
  return a;
}
function W2({ frame: a, active: l, showFrames: r }) {
  const o = k.useRef(null), [f, d] = k.useState(!1), h = P0();
  return k.useEffect(() => {
    const y = o.current;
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
  }, [l, h, a.video]), /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
    /* @__PURE__ */ z.jsxs("div", { className: "frame-media absolute inset-0 overflow-hidden", style: { transform: `scale(${a.mediaSize ?? 1})` }, children: [
      /* @__PURE__ */ z.jsx("img", { src: a.poster, alt: "", loading: "lazy", decoding: "async" }),
      a.video && /* @__PURE__ */ z.jsx("video", { ref: o, className: l && f ? "is-playing" : "", muted: !0, loop: !0, playsInline: !0, preload: "none", "aria-hidden": "true" })
    ] }),
    r && /* @__PURE__ */ z.jsx("span", { className: "frame-corners", "aria-hidden": "true" }),
    /* @__PURE__ */ z.jsxs("span", { className: "frame-top", children: [
      /* @__PURE__ */ z.jsxs("span", { children: [
        String(a.id).padStart(2, "0"),
        " / ",
        a.category
      ] }),
      /* @__PURE__ */ z.jsx("span", { className: "frame-arrow", "aria-hidden": "true", children: "↗" })
    ] }),
    /* @__PURE__ */ z.jsx("span", { className: "frame-title", children: a.title })
  ] });
}
function I2({ frames: a, className: l = "", showFrames: r = !1, hoverSize: o = 6, gapSize: f = 4 }) {
  const [d, h] = k.useState(null), y = P0(), S = (v) => d === null ? "4fr 4fr 4fr" : [0, 1, 2].map((g) => `${g === d[v] ? Math.min(8, Math.max(4, o)) : (12 - Math.min(8, Math.max(4, o))) / 2}fr`).join(" ");
  return /* @__PURE__ */ z.jsx("div", { className: `dynamic-frames relative w-full ${l}`, onPointerLeave: () => h(null), onClick: () => h(null), style: {
    gridTemplateRows: S("row"),
    gridTemplateColumns: S("col"),
    gap: `${f}px`,
    transitionDuration: y ? "0ms" : void 0
  }, children: a.map((v) => {
    const g = Math.floor(v.defaultPos.y / 4), p = Math.floor(v.defaultPos.x / 4), b = d?.row === g && d?.col === p;
    return /* @__PURE__ */ z.jsx(
      k2.a,
      {
        href: v.href,
        className: `dynamic-frame relative overflow-hidden ${b ? "is-active" : ""}`,
        style: { gridRow: g + 1, gridColumn: p + 1 },
        onPointerEnter: (j) => {
          j.pointerType === "mouse" && matchMedia("(hover: hover) and (pointer: fine)").matches && h({ row: g, col: p });
        },
        onFocus: () => h({ row: g, col: p }),
        onBlur: (j) => {
          j.currentTarget.parentElement?.contains(j.relatedTarget) || h(null);
        },
        "aria-label": `Explore ${v.title}`,
        children: /* @__PURE__ */ z.jsx(W2, { frame: v, active: b, showFrames: r })
      },
      v.id
    );
  }) });
}
const $2 = [
  { title: "Launch films", category: "Film", poster: "post1.jpg", video: "preview1.mp4", href: "#launch-films" },
  { title: "Web design", category: "Digital", poster: "project0.jpg", href: "#web-design" },
  { title: "Development", category: "Build", poster: "project1.jpg", href: "#development" },
  { title: "Motion", category: "In movement", poster: "visions/lake.webp", href: "#motion" },
  { title: "Art direction", category: "Perspective", poster: "visions/optic.webp", href: "#art-direction" },
  { title: "Interaction", category: "Experience", poster: "visions/titanium.webp", href: "#interaction" },
  { title: "Studio", category: "People", poster: "ridge.jpg", href: "#about-studio" },
  { title: "Tools", category: "Playground", poster: "visions/orbit.webp", href: "tools/" },
  { title: "Contact", category: "Start a project", poster: "Back.jpg", href: "#contact" }
].map((a, l) => ({ ...a, id: l + 1, defaultPos: { x: l % 3 * 4, y: Math.floor(l / 3) * 4, w: 4, h: 4 } })), t3 = [
  { title: "Nothing Headphone (1)", duration: "00:38", id: 1 },
  { title: "Google Fitbit Air", duration: "00:42", id: 0 },
  { title: "AirTag", duration: "00:40", id: 2 },
  { title: "Pharos Network", duration: "00:34", id: 3 }
], F0 = [
  { name: "Kashmir Handicrafts", kind: "Commerce", image: "project0.jpg", url: "https://kashmirhandicraft.vercel.app/" },
  { name: "Prosper Atlas", kind: "Ecosystem", image: "project1.jpg", url: "https://prosper-atlas-echoplex.vercel.app/" },
  { name: "Proxima", kind: "Marketplace", image: "project2.jpg", url: "https://proxima-byecho.vercel.app/" }
], ss = {
  "launch-films": { title: "Launch films", eyebrow: "01 / Film", description: "A product, a point of view, a reason to watch. Films made to introduce what comes next." },
  "web-design": { title: "Web design", eyebrow: "02 / Digital", description: "Websites with a clear identity. From the first impression to the details that make a page feel right." },
  development: { title: "Development", eyebrow: "03 / Build", description: "Design brought into the browser. Responsive websites, considered interactions and a launch that works across devices." },
  motion: { title: "Motion", eyebrow: "04 / In movement", description: "A study in light, material and the space between frames." },
  "art-direction": { title: "Art direction", eyebrow: "05 / Perspective", description: "One visual language, from the first reference to the final frame. Material, light and composition working together." },
  interaction: { title: "Interaction", eyebrow: "06 / Experience", description: "Small responses that make a website feel considered. Explore a few of the details we bring into our work." },
  "about-studio": { title: "The studio", eyebrow: "07 / People", description: "Afterform brings web design, development and launch films together. One conversation, from the first idea to the final handover." }
};
function ov() {
  const a = location.hash.slice(1);
  return Object.hasOwn(ss, a) ? a : null;
}
function e3() {
  document.querySelector("header [data-talk]")?.click();
}
function n3({ page: a }) {
  const l = ss[a];
  return /* @__PURE__ */ z.jsxs("div", { className: "detail-intro", children: [
    /* @__PURE__ */ z.jsx("a", { className: "back-link", href: "#studio", children: "← All disciplines" }),
    /* @__PURE__ */ z.jsxs("div", { className: "detail-heading", children: [
      /* @__PURE__ */ z.jsx("span", { className: "detail-kicker", children: l.eyebrow }),
      /* @__PURE__ */ z.jsx("h1", { tabIndex: -1, children: l.title }),
      /* @__PURE__ */ z.jsx("p", { children: l.description })
    ] })
  ] });
}
function i3({ project: a }) {
  return /* @__PURE__ */ z.jsxs("a", { className: "website-project", href: a.url, target: "_blank", rel: "noopener noreferrer", children: [
    /* @__PURE__ */ z.jsxs("div", { className: "project-heading", children: [
      /* @__PURE__ */ z.jsx("h2", { children: a.name }),
      /* @__PURE__ */ z.jsxs("span", { children: [
        a.kind,
        " ",
        /* @__PURE__ */ z.jsx("span", { "aria-hidden": "true", children: "↗" })
      ] })
    ] }),
    /* @__PURE__ */ z.jsx("div", { className: "project-image", children: /* @__PURE__ */ z.jsx("img", { src: a.image, alt: `${a.name} website preview`, loading: "lazy" }) }),
    /* @__PURE__ */ z.jsxs("span", { className: "project-visit", children: [
      "Visit website ",
      /* @__PURE__ */ z.jsx("span", { "aria-hidden": "true", children: "↗" })
    ] })
  ] });
}
function a3() {
  return /* @__PURE__ */ z.jsx("div", { className: "film-projects", children: t3.map((a, l) => /* @__PURE__ */ z.jsxs("button", { type: "button", className: "film-project", onClick: () => window.afterformPlayFilm(l), "aria-label": `Play ${a.title}`, children: [
    /* @__PURE__ */ z.jsxs("span", { className: "film-still", children: [
      /* @__PURE__ */ z.jsx("img", { src: `post${a.id}.jpg`, alt: "", loading: "lazy" }),
      /* @__PURE__ */ z.jsx("span", { className: "film-play", "aria-hidden": "true", children: "▶" })
    ] }),
    /* @__PURE__ */ z.jsxs("span", { className: "film-label", children: [
      /* @__PURE__ */ z.jsx("span", { children: a.title }),
      /* @__PURE__ */ z.jsx("small", { children: a.duration })
    ] })
  ] }, a.id)) });
}
function l3() {
  return /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
    /* @__PURE__ */ z.jsxs("div", { className: "development-feature", children: [
      /* @__PURE__ */ z.jsx("img", { src: "project2.jpg", alt: "Proxima marketplace website" }),
      /* @__PURE__ */ z.jsxs("div", { children: [
        /* @__PURE__ */ z.jsx("span", { className: "detail-kicker", children: "From design to deployment" }),
        /* @__PURE__ */ z.jsx("h2", { children: "Built for the way people browse." }),
        /* @__PURE__ */ z.jsx("p", { children: "Fluid layouts. Keyboard access. Responsive media. We carry the design through to the details of the finished website." }),
        /* @__PURE__ */ z.jsx("a", { className: "detail-text-link", href: F0[2].url, target: "_blank", rel: "noopener noreferrer", children: "Explore Proxima ↗" })
      ] })
    ] }),
    /* @__PURE__ */ z.jsxs("div", { className: "delivery-list", children: [
      /* @__PURE__ */ z.jsx("h2", { children: "What we build" }),
      [
        ["Responsive interfaces", "Layouts that adapt to a phone, a tablet and a wide screen."],
        ["Interaction and motion", "Transitions, feedback and media that serve the experience."],
        ["Launch and handover", "A website ready to publish, with the source files in your hands."]
      ].map(([a, l], r) => /* @__PURE__ */ z.jsxs("article", { children: [
        /* @__PURE__ */ z.jsxs("span", { children: [
          "0",
          r + 1
        ] }),
        /* @__PURE__ */ z.jsx("h3", { children: a }),
        /* @__PURE__ */ z.jsx("p", { children: l })
      ] }, a))
    ] })
  ] });
}
function s3() {
  const a = k.useRef(null), l = k.useRef(null), r = k.useRef(null), o = k.useRef(null);
  return k.useEffect(() => {
    if (a.current && l.current && r.current && o.current) return window.initAfterformMotion(a.current, l.current, r.current, o.current);
  }, []), /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
    /* @__PURE__ */ z.jsxs("div", { id: "motionSequenceRoot", ref: a, children: [
      /* @__PURE__ */ z.jsx("div", { className: "motion-intro", ref: r, style: { backgroundImage: "linear-gradient(90deg,#070809e8,#07080980),url(visions/lake.webp)", backgroundPosition: "center", backgroundSize: "cover" }, children: /* @__PURE__ */ z.jsxs("div", { children: [
        /* @__PURE__ */ z.jsx("a", { className: "back-link", href: "#studio", children: "← All disciplines" }),
        /* @__PURE__ */ z.jsx("span", { className: "detail-kicker", children: "04 / In movement" }),
        /* @__PURE__ */ z.jsx("h1", { tabIndex: -1, children: "Motion" }),
        /* @__PURE__ */ z.jsx("p", { children: ss.motion.description }),
        /* @__PURE__ */ z.jsx("span", { className: "motion-cue", children: "Scroll to explore ↓" })
      ] }) }),
      /* @__PURE__ */ z.jsxs("div", { className: "sequence", ref: l, "aria-label": "Afterimage motion study", children: [
        /* @__PURE__ */ z.jsxs("div", { className: "scenery", "aria-hidden": "true", children: [
          /* @__PURE__ */ z.jsx("img", { src: "visions/lake.webp", alt: "" }),
          /* @__PURE__ */ z.jsx("img", { src: "visions/titanium.webp", alt: "" }),
          /* @__PURE__ */ z.jsx("img", { src: "visions/stone.webp", alt: "" })
        ] }),
        /* @__PURE__ */ z.jsxs("article", { children: [
          /* @__PURE__ */ z.jsx("div", { className: "shot", children: /* @__PURE__ */ z.jsx("img", { src: "visions/lake.webp", alt: "A silver ring above a lake" }) }),
          /* @__PURE__ */ z.jsx("h2", { children: "Afterimage" }),
          /* @__PURE__ */ z.jsx("p", { children: "At first, the lake is still." }),
          /* @__PURE__ */ z.jsx("p", { children: "Then the reflection breaks." })
        ] }),
        /* @__PURE__ */ z.jsx("div", { className: "insert reflection", "aria-hidden": "true", children: /* @__PURE__ */ z.jsx("img", { src: "visions/lake.webp", alt: "" }) }),
        /* @__PURE__ */ z.jsxs("article", { children: [
          /* @__PURE__ */ z.jsx("div", { className: "shot", children: /* @__PURE__ */ z.jsx("img", { src: "visions/titanium.webp", alt: "Light tracing ridges of machined metal" }) }),
          /* @__PURE__ */ z.jsx("p", { children: "A ridge catches the light." }),
          /* @__PURE__ */ z.jsx("p", { children: "Then the next. And the next." })
        ] }),
        /* @__PURE__ */ z.jsxs("article", { children: [
          /* @__PURE__ */ z.jsxs("div", { className: "lens", children: [
            /* @__PURE__ */ z.jsx("div", { className: "moon" }),
            /* @__PURE__ */ z.jsx("img", { src: "visions/stone.webp", alt: "A moon rises behind a dark tower" }),
            /* @__PURE__ */ z.jsx("i", {})
          ] }),
          /* @__PURE__ */ z.jsx("p", { children: "The moon rises." }),
          /* @__PURE__ */ z.jsx("p", { children: "The circle becomes a lens." })
        ] }),
        /* @__PURE__ */ z.jsx("div", { className: "insert step", "aria-hidden": "true", children: /* @__PURE__ */ z.jsx("img", { src: "visions/stone.webp", alt: "" }) })
      ] })
    ] }),
    /* @__PURE__ */ z.jsxs("div", { className: "motion-end", ref: o, children: [
      /* @__PURE__ */ z.jsx("span", { className: "detail-kicker", children: "Light. Material. Movement." }),
      /* @__PURE__ */ z.jsxs("h2", { children: [
        "A different",
        /* @__PURE__ */ z.jsx("br", {}),
        "point of view."
      ] }),
      /* @__PURE__ */ z.jsx("a", { className: "detail-text-link", href: "#launch-films", children: "Explore launch films ↗" })
    ] })
  ] });
}
function u3() {
  return /* @__PURE__ */ z.jsx("div", { className: "art-studies", children: [
    ["visions/optic.webp", "Form", "A study in the way a surface catches light."],
    ["visions/groove.webp", "Material", "Texture, rhythm and the details within an object."],
    ["visions/gate.webp", "Space", "Composition that gives an idea room to breathe."]
  ].map(([a, l, r]) => /* @__PURE__ */ z.jsxs("figure", { children: [
    /* @__PURE__ */ z.jsxs("div", { className: "art-label", children: [
      /* @__PURE__ */ z.jsx("span", { children: "Visual study" }),
      /* @__PURE__ */ z.jsx("h2", { children: l })
    ] }),
    /* @__PURE__ */ z.jsx("img", { src: a, alt: r, loading: "lazy" })
  ] }, l)) });
}
function o3() {
  const [a, l] = k.useState(!1);
  return /* @__PURE__ */ z.jsxs("div", { className: "interaction-studies", children: [
    /* @__PURE__ */ z.jsxs("article", { children: [
      /* @__PURE__ */ z.jsx("span", { className: "detail-kicker", children: "01 / A change of perspective" }),
      /* @__PURE__ */ z.jsx("h2", { children: "Two sides. One identity." }),
      /* @__PURE__ */ z.jsx("button", { className: "interaction-card", "aria-label": "Flip studio card", "aria-pressed": a, onClick: () => l(!a), children: /* @__PURE__ */ z.jsxs("span", { className: a ? "turned" : "", children: [
        /* @__PURE__ */ z.jsx("img", { src: "Front.jpg", alt: "Afterform studio card, front" }),
        /* @__PURE__ */ z.jsx("img", { src: "Back.jpg", alt: "Afterform studio card, back" })
      ] }) }),
      /* @__PURE__ */ z.jsx("button", { className: "detail-text-link", onClick: () => l(!a), children: "Flip the card ⟳" })
    ] }),
    /* @__PURE__ */ z.jsxs("article", { children: [
      /* @__PURE__ */ z.jsx("span", { className: "detail-kicker", children: "02 / A place to experiment" }),
      /* @__PURE__ */ z.jsx("h2", { children: "Marks in motion." }),
      /* @__PURE__ */ z.jsx("img", { className: "interaction-poster", src: "visions/orbit.webp", alt: "Circular form in a dark composition" }),
      /* @__PURE__ */ z.jsx("a", { className: "detail-text-link", href: "tools/", children: "Open the tools playground ↗" })
    ] })
  ] });
}
function r3() {
  return /* @__PURE__ */ z.jsxs("div", { className: "studio-detail", children: [
    /* @__PURE__ */ z.jsx("img", { src: "ridge.jpg", alt: "Mountain landscape behind the Afterform identity" }),
    /* @__PURE__ */ z.jsxs("div", { className: "studio-people", children: [
      /* @__PURE__ */ z.jsx("h2", { children: "Lead designers" }),
      /* @__PURE__ */ z.jsxs("a", { href: "https://portfolio-isharik.vercel.app/", target: "_blank", rel: "noopener noreferrer", children: [
        /* @__PURE__ */ z.jsx("span", { children: "Sharik Hussain" }),
        /* @__PURE__ */ z.jsx("span", { children: "Portfolio ↗" })
      ] }),
      /* @__PURE__ */ z.jsxs("a", { href: "https://basitbashir.vercel.app/", target: "_blank", rel: "noopener noreferrer", children: [
        /* @__PURE__ */ z.jsx("span", { children: "Basit Bashir" }),
        /* @__PURE__ */ z.jsx("span", { children: "Portfolio ↗" })
      ] })
    ] })
  ] });
}
function c3({ page: a }) {
  return /* @__PURE__ */ z.jsxs("article", { className: `detail-page ${a === "motion" ? "motion-page" : ""}`, "aria-label": ss[a].title, children: [
    a !== "motion" && /* @__PURE__ */ z.jsx(n3, { page: a }),
    /* @__PURE__ */ z.jsx("div", { className: "detail-body", children: a === "launch-films" ? /* @__PURE__ */ z.jsx(a3, {}) : a === "web-design" ? /* @__PURE__ */ z.jsx("div", { className: "website-projects", children: F0.map((l) => /* @__PURE__ */ z.jsx(i3, { project: l }, l.name)) }) : a === "development" ? /* @__PURE__ */ z.jsx(l3, {}) : a === "motion" ? /* @__PURE__ */ z.jsx(s3, {}) : a === "art-direction" ? /* @__PURE__ */ z.jsx(u3, {}) : a === "interaction" ? /* @__PURE__ */ z.jsx(o3, {}) : /* @__PURE__ */ z.jsx(r3, {}) }),
    /* @__PURE__ */ z.jsxs("div", { className: "detail-close", children: [
      /* @__PURE__ */ z.jsx("a", { href: "#studio", children: "← Explore all disciplines" }),
      /* @__PURE__ */ z.jsxs("button", { className: "pill", onClick: e3, children: [
        "Let’s talk ",
        /* @__PURE__ */ z.jsx("span", { "aria-hidden": "true", children: "↗" })
      ] })
    ] })
  ] });
}
function f3() {
  const [a, l] = k.useState(ov), r = k.useRef(null), o = k.useRef(0);
  return k.useEffect(() => {
    const f = () => l(ov());
    return addEventListener("hashchange", f), () => removeEventListener("hashchange", f);
  }, []), k.useLayoutEffect(() => {
    const f = document.getElementById("homepage"), d = document.getElementById("detail-root");
    if (a && !r.current && (o.current = window.scrollY), f.hidden = !!a, d.hidden = !a, document.body.classList.toggle("viewing-detail", !!a), document.title = a ? `${ss[a].title} — Afterform` : "Afterform — Web design, development & launch films", a)
      document.querySelectorAll("#homepage video").forEach((h) => h.pause()), document.querySelector("#home")?.classList.remove("watching"), window.scrollTo({ top: 0, behavior: "instant" }), d.querySelector("h1")?.focus({ preventScroll: !0 });
    else if (r.current) {
      const h = document.getElementById(location.hash.slice(1) || "studio");
      h ? (h.scrollIntoView({ behavior: "instant" }), h.tabIndex = -1, h.focus({ preventScroll: !0 })) : window.scrollTo({ top: o.current, behavior: "instant" });
    }
    r.current = a;
  }, [a]), /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
    /* @__PURE__ */ z.jsxs("div", { className: "disciplines-heading", children: [
      /* @__PURE__ */ z.jsxs("h2", { children: [
        "Different disciplines.",
        /* @__PURE__ */ z.jsx("br", {}),
        /* @__PURE__ */ z.jsx("span", { children: "One point of view." })
      ] }),
      /* @__PURE__ */ z.jsxs("p", { children: [
        "From the first frame to the final interaction.",
        /* @__PURE__ */ z.jsx("br", {}),
        "Explore what we do."
      ] })
    ] }),
    /* @__PURE__ */ z.jsx(I2, { frames: $2, hoverSize: 6, gapSize: 4, showFrames: !0 }),
    /* @__PURE__ */ z.jsxs("div", { className: "disciplines-foot", children: [
      /* @__PURE__ */ z.jsx("span", { children: "Design, build, move." }),
      /* @__PURE__ */ z.jsx("span", { children: "Choose a frame to explore ↗" })
    ] }),
    a && eb.createPortal(/* @__PURE__ */ z.jsx(c3, { page: a }, a), document.getElementById("detail-root"))
  ] });
}
tb.createRoot(document.getElementById("services")).render(/* @__PURE__ */ z.jsx(f3, {}));
