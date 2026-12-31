import {paintReadings,channelReport} from '../edition.js';
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./Experience-76d86cb48008.js?collect=1230",
      "./three-557da1b8b4.js",
      "./animation-BZVPcu9T.js",
    ]),
) => i.map((i) => d[i]);
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var e = Array.isArray,
  t = Array.prototype.indexOf,
  n = Array.prototype.includes,
  r = Array.from,
  i = Object.defineProperty,
  a = Object.getOwnPropertyDescriptor,
  o = Object.getOwnPropertyDescriptors,
  s = Object.prototype,
  c = Array.prototype,
  l = Object.getPrototypeOf,
  u = Object.isExtensible,
  d = () => {};
function f(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function p() {
  var e, t;
  return {
    promise: new Promise((n, r) => {
      ((e = n), (t = r));
    }),
    resolve: e,
    reject: t,
  };
}
var m = 1 << 24,
  h = 1024,
  g = 2048,
  _ = 4096,
  v = 8192,
  y = 16384,
  b = 32768,
  x = 1 << 25,
  S = 65536,
  C = 1 << 18,
  w = 1 << 19,
  ee = 1 << 20,
  T = 1 << 25,
  te = 1 << 21,
  ne = 1 << 22,
  re = 1 << 23,
  ie = Symbol(`$state`),
  ae = Symbol(`component`),
  oe = Symbol(``),
  E = Symbol(`attributes`),
  se = Symbol(`class`),
  ce = Symbol(`style`),
  le = Symbol(`text`),
  D = Symbol(`form reset`),
  ue = new (class extends Error {
    name = `StaleReactionError`;
    message =
      "The reaction that called `getAbortSignal()` was re-run or destroyed";
  })(),
  de =
    !!globalThis.document?.contentType &&
    globalThis.document.contentType.includes(`xml`),
  fe = {},
  O = Symbol(`uninitialized`),
  pe = `http://www.w3.org/1999/xhtml`;
function me() {
  console.warn(`https://svelte.dev/e/derived_inert`);
}
function he(e) {
  console.warn(`https://svelte.dev/e/hydration_mismatch`);
}
function ge() {
  console.warn(`https://svelte.dev/e/select_multiple_invalid_value`);
}
function _e() {
  console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`);
}
var k = !1;
function ve(e) {
  k = e;
}
var A;
function j(e) {
  if (e === null) throw (he(), fe);
  return (A = e);
}
function ye() {
  return j(nn(A));
}
function M(e) {
  if (k) {
    if (nn(A) !== null) throw (he(), fe);
    A = e;
  }
}
function be(e = 1) {
  if (k) {
    for (var t = e, n = A; t--;) n = nn(n);
    A = n;
  }
}
function xe(e = !0) {
  for (var t = 0, n = A; ;) {
    if (n.nodeType === 8) {
      var r = n.data;
      if (r === `]`) {
        if (t === 0) return n;
        --t;
      } else
        (r === `[` ||
          r === `[!` ||
          (r[0] === `[` && !isNaN(Number(r.slice(1))))) &&
          (t += 1);
    }
    var i = nn(n);
    (e && n.remove(), (n = i));
  }
}
function Se(e) {
  if (!e || e.nodeType !== 8) throw (he(), fe);
  return e.data;
}
function Ce(e) {
  return e === this.v;
}
function we(e, t) {
  return e == e
    ? e !== t || (typeof e == `object` && !!e) || typeof e == `function`
    : t == t;
}
function Te(e) {
  return !we(e, this.v);
}
function Ee(e) {
  throw Error(`https://svelte.dev/e/lifecycle_outside_component`);
}
function De() {
  throw Error(`https://svelte.dev/e/async_derived_orphan`);
}
function Oe(e, t, n) {
  throw Error(`https://svelte.dev/e/each_key_duplicate`);
}
function ke(e) {
  throw Error(`https://svelte.dev/e/effect_in_teardown`);
}
function Ae() {
  throw Error(`https://svelte.dev/e/effect_in_unowned_derived`);
}
function je(e) {
  throw Error(`https://svelte.dev/e/effect_orphan`);
}
function Me() {
  throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`);
}
function Ne() {
  throw Error(`https://svelte.dev/e/state_descriptors_fixed`);
}
function Pe() {
  throw Error(`https://svelte.dev/e/state_prototype_fixed`);
}
function Fe() {
  throw Error(`https://svelte.dev/e/state_unsafe_mutation`);
}
function Ie() {
  throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`);
}
function Le(e) {
  let t = e.p;
  for (; t !== null && t.c === null;) t = t.p;
  return t?.c ?? null;
}
function Re(e, t) {
  return (e === null && Ee(t), (e.c ??= new Map(Le(e) || void 0)));
}
var N = null;
function ze(e) {
  N = e;
}
function Be(e) {
  return Re(N, `getContext`).get(e);
}
function Ve(e) {
  return Re(N, `hasContext`).has(e);
}
function He(e, t = !1, n) {
  N = { p: N, i: !1, c: null, e: null, s: e, x: null, r: B, l: null };
}
function Ue(e) {
  var t = N,
    n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n) vn(r);
  }
  return (e !== void 0 && (t.x = e), (t.i = !0), (N = t.p), We(e));
}
function We(e = {}) {
  return (i(e, ae, { value: !0 }), e);
}
function Ge() {
  return !0;
}
var Ke = [];
function qe() {
  var e = Ke;
  ((Ke = []), f(e));
}
function Je(e) {
  if (Ke.length === 0 && !bt) {
    var t = Ke;
    queueMicrotask(() => {
      t === Ke && qe();
    });
  }
  Ke.push(e);
}
var Ye = ~(g | _ | h);
function P(e, t) {
  e.f = (e.f & Ye) | t;
}
function Xe(e) {
  e.f & 512 || e.deps === null ? P(e, h) : P(e, _);
}
function Ze(e, t) {
  (e.f & 2048 ? t.set(e, g) : e.f & 4096 && t.get(e) !== 2048 && t.set(e, _),
    P(e, h));
}
function Qe(e, t) {
  if (t) {
    let t = document.body;
    ((e.autofocus = !0),
      Je(() => {
        document.activeElement === t && e.focus();
      }));
  }
}
var $e = !1;
function et() {
  $e ||
    (($e = !0),
    document.addEventListener(
      `reset`,
      (e) => {
        Promise.resolve().then(() => {
          if (!e.defaultPrevented) for (let t of e.target.elements) t[D]?.();
        });
      },
      { capture: !0 },
    ));
}
function tt(e) {
  var t = z,
    n = B;
  (Hn(null), Un(null));
  try {
    return e();
  } finally {
    (Hn(t), Un(n));
  }
}
function nt(e, t, n, r) {
  let i = Ge() ? ot : ut;
  var a = e.filter((e) => !e.settled),
    o = t.map(i);
  if (n.length === 0 && a.length === 0) {
    r(o);
    return;
  }
  var s = B,
    c = rt(),
    l =
      a.length === 1
        ? a[0].promise
        : a.length > 1
          ? Promise.all(a.map((e) => e.promise))
          : null;
  function u(e) {
    if (!(s.f & 16384)) {
      c();
      try {
        r([...o, ...e]);
      } catch (e) {
        dn(e, s);
      }
      it();
    }
  }
  var d = at();
  if (n.length === 0) {
    l.then(() => u([])).finally(d);
    return;
  }
  function f() {
    Promise.all(n.map((e) => ct(e)))
      .then(u)
      .catch((e) => dn(e, s))
      .finally(d);
  }
  l
    ? l.then(() => {
        s.f & 16384 ? d() : (c(), f(), it());
      })
    : f();
}
function rt() {
  var e = B,
    t = z,
    n = N,
    r = F;
  return function (i = !0) {
    (Un(e), Hn(t), ze(n), i && !(e.f & 16384) && (r?.activate(), r?.apply()));
  };
}
function it(e = !0) {
  (Un(null), Hn(null), ze(null), e && F?.deactivate());
}
function at() {
  var e = B,
    t = e.b,
    n = F,
    r = !!t?.is_rendered();
  return (
    t?.update_pending_count(1, n),
    n.increment(r, e),
    () => {
      (t?.update_pending_count(-1, n), n.decrement(r, e));
    }
  );
}
function ot(e) {
  var t = 2 | g;
  return (
    B !== null && (B.f |= w),
    {
      ctx: N,
      deps: null,
      effects: null,
      equals: Ce,
      f: t,
      fn: e,
      reactions: null,
      rv: 0,
      v: O,
      wv: 0,
      parent: B,
      ac: null,
    }
  );
}
var st = Symbol(`obsolete`);
function ct(e, t, n) {
  let r = B;
  r === null && De();
  var i = void 0,
    a = It(O),
    o = !z,
    s = new Set();
  return (
    xn(() => {
      var t = B,
        n = p();
      i = n.promise;
      try {
        Promise.resolve(e())
          .then(n.resolve, (e) => {
            e !== ue && n.reject(e);
          })
          .finally(it);
      } catch (e) {
        (n.reject(e), it());
      }
      var c = F;
      if (o) {
        if (t.f & 32768) var l = at();
        if (r.b?.is_rendered()) c.async_deriveds.get(t)?.reject(st);
        else for (let e of s.values()) e.reject(st);
        (s.add(n), c.async_deriveds.set(t, n));
      }
      let u = (e, t = void 0) => {
        (l?.(),
          s.delete(n),
          t !== st &&
            (c.activate(),
            t
              ? ((a.f |= re), Vt(a, t))
              : (a.f & 8388608 && (a.f ^= re), Vt(a, e)),
            c.deactivate()));
      };
      n.promise.then(u, (e) => u(null, e || `unknown`));
    }),
    gn(() => {
      for (let e of s) e.reject(st);
    }),
    new Promise((e) => {
      function t(n) {
        function r() {
          n === i ? e(a) : t(i);
        }
        n.then(r, r);
      }
      t(i);
    })
  );
}
function lt(e) {
  let t = ot(e);
  return (Gn(t), t);
}
function ut(e) {
  let t = ot(e);
  return ((t.equals = Te), t);
}
function dt(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) An(t[n]);
  }
}
function ft(e) {
  var t,
    n = B,
    r = e.parent;
  if (!zn && r !== null && e.v !== O && r.f & 24576) return (me(), e.v);
  Un(r);
  try {
    (dt(e), (t = rr(e)));
  } finally {
    Un(n);
  }
  return t;
}
function pt(e) {
  var t = ft(e);
  !e.equals(t) &&
  ((e.wv = er()),
  (!F?.is_fork || e.deps === null) &&
    (F === null ? (e.v = t) : (F.capture(e, t, !0), _t?.capture(e, t, !0)),
    e.deps === null))
    ? P(e, h)
    : zn || (vt === null ? Xe(e) : (hn() || F?.is_fork) && vt.set(e, t));
}
function mt(e) {
  if (e.effects !== null)
    for (let t of e.effects)
      (t.teardown || t.ac) &&
        (t.teardown?.(),
        t.ac !== null &&
          tt(() => {
            (t.ac.abort(ue), (t.ac = null));
          }),
        t.fn !== null && (t.teardown = d),
        or(t, 0),
        On(t));
}
function ht(e) {
  if (e.effects !== null)
    for (let t of e.effects) t.teardown && t.fn !== null && sr(t);
}
var gt = null,
  F = null,
  _t = null,
  vt = null,
  yt = null,
  bt = !1,
  xt = !1,
  St = null,
  Ct = null,
  wt = 0,
  Tt = 1,
  Et = class e {
    id = Tt++;
    started = !1;
    linked = !0;
    prev = null;
    next = null;
    async_deriveds = new Map();
    current = new Map();
    previous = new Map();
    #e = new Set();
    #t = new Set();
    #n = 0;
    #r = new Map();
    #i = null;
    #a = [];
    #o = [];
    #s = new Map();
    #c = new Map();
    #l = new Set();
    is_fork = !1;
    #u = !1;
    constructor() {
      (gt === null ? (gt = this) : ((gt.next = this), (this.prev = gt)),
        (gt = this));
    }
    #d() {
      if (this.is_fork) return !0;
      for (let e of this.#r.keys()) if (!this.#f(e)) return !0;
      return !1;
    }
    #f(e) {
      for (var t = e; t !== null; t = t.parent) if (this.#c.has(t)) return !0;
      return !1;
    }
    skip_effect(e) {
      (this.#c.has(e) || this.#c.set(e, { d: [], m: [] }), this.#l.delete(e));
    }
    unskip_effect(e, t = (e) => this.schedule(e)) {
      var n = this.#c.get(e);
      if (n) {
        this.#c.delete(e);
        for (var r of n.d) (P(r, g), t(r));
        for (r of n.m) (P(r, _), t(r));
      }
      this.#l.add(e);
    }
    #p() {
      var e = [];
      for (let i of this.#a)
        if (!(i.f & 16384 || !(i.f & 6144))) {
          for (var t = i, n = !1; t.parent !== null;) {
            t = t.parent;
            var r = t.f;
            if (r & 96) {
              if (!(r & 1024)) {
                n = !0;
                break;
              }
              t.f ^= h;
            }
          }
          n || e.push(t);
        }
      return ((this.#a = []), e);
    }
    #m() {
      this.started = !0;
      for (let [e, t] of this.#s) (P(e, t), this.schedule(e));
      this.apply();
      for (var t = (St = []), n = [], r = (Ct = []); this.#a.length > 0;) {
        wt++ > 1e3 && (this.#b(), Dt());
        for (let e of this.#p())
          try {
            this.#h(e, t, n);
          } catch (t) {
            throw (Mt(e), this.#d() || this.discard(), t);
          }
      }
      if (((F = null), r.length > 0)) {
        var i = e.ensure();
        for (let e of r) i.schedule(e);
      }
      if (((St = null), (Ct = null), this.#d())) {
        (this.#y(n), this.#y(t));
        for (let [e, t] of this.#c) jt(e, t);
        r.length > 0 && F.#m();
        return;
      }
      let a = this.#g();
      if (a) (this.#y(n), this.#y(t), a.#v(this));
      else {
        this.#s.clear();
        for (let e of this.#e) e(this);
        (this.#e.clear(),
          (_t = this),
          kt(n),
          kt(t),
          (_t = null),
          this.#i?.resolve());
        var o = F;
        (this.#n === 0 && (this.#a.length === 0 || o !== null) && this.#b(),
          o !== null && (Pt.clear(), o.#m()));
      }
    }
    #h(e, t, n) {
      e.f ^= h;
      for (var r = e.first; r !== null;) {
        var i = r.f,
          a = !!(i & 96);
        if (!((a && i & 1024) || i & 8192 || this.#c.has(r)) && r.fn !== null) {
          a
            ? (r.f ^= h)
            : i & 4
              ? t.push(r)
              : tr(r) && (i & 16 && this.add_dirty_reaction(r, _), sr(r));
          var o = r.first;
          if (o !== null) {
            r = o;
            continue;
          }
        }
        for (; r !== null;) {
          var s = r.next;
          if (s !== null) {
            r = s;
            break;
          }
          r = r.parent;
        }
      }
    }
    #g() {
      for (var e = this.prev; e !== null; e = e.prev)
        if (!e.is_fork && this.#_(e)) return e;
      return null;
    }
    #_(e) {
      for (let [t, [, n]] of this.current)
        if (!n && e.current.has(t)) return !0;
      return !1;
    }
    #v(e) {
      for (let [t, n] of e.current)
        (!this.previous.has(t) &&
          e.previous.has(t) &&
          this.previous.set(t, e.previous.get(t)),
          this.current.set(t, n));
      for (let [t, n] of e.async_deriveds) {
        let e = this.async_deriveds.get(t);
        e && n.promise.then(e.resolve).catch(e.reject);
      }
      (e.async_deriveds.clear(), this.transfer_reactions(e.#s));
      let t = (e) => {
        var n = e.reactions;
        if (n !== null && !(e.f & 2 && !(e.f & 6144)))
          for (let e of n) {
            var r = e.f;
            if (r & 2) t(e);
            else {
              var i = e;
              r & 4194320 &&
                !this.async_deriveds.has(i) &&
                (this.#s.delete(i), P(i, g), this.schedule(i));
            }
          }
      };
      for (let e of this.current.keys()) t(e);
      (this.oncommit(() => e.discard()), e.#b(), (F = this), this.#m());
    }
    #y(e) {
      for (var t = 0; t < e.length; t += 1) Ze(e[t], this.#s);
    }
    capture(e, t, n = !1) {
      (e.v !== O && !this.previous.has(e) && this.previous.set(e, e.v),
        e.f & 8388608 || (this.current.set(e, [t, n]), vt?.set(e, t)),
        this.is_fork || (e.v = t));
    }
    activate() {
      F = this;
    }
    deactivate() {
      ((F = null), (vt = null));
    }
    flush() {
      try {
        ((xt = !0), (F = this), this.#m());
      } finally {
        ((wt = 0),
          (yt = null),
          (St = null),
          (Ct = null),
          (xt = !1),
          (F = null),
          (vt = null),
          Pt.clear());
      }
    }
    discard() {
      for (let e of this.#t) e(this);
      this.#t.clear();
      for (let e of this.async_deriveds.values()) e.reject(st);
      (this.#b(), this.#i?.resolve());
    }
    register_created_effect(e) {
      this.#o.push(e);
    }
    increment(e, t) {
      if (((this.#n += 1), e)) {
        let e = this.#r.get(t) ?? 0;
        this.#r.set(t, e + 1);
      }
    }
    decrement(e, t) {
      if ((--this.#n, e)) {
        let e = this.#r.get(t) ?? 0;
        e === 1 ? this.#r.delete(t) : this.#r.set(t, e - 1);
      }
      this.#u ||
        ((this.#u = !0),
        Je(() => {
          ((this.#u = !1), this.linked && this.flush());
        }));
    }
    transfer_reactions(e) {
      for (let [t, n] of e) this.add_dirty_reaction(t, n);
      e.clear();
    }
    add_dirty_reaction(e, t) {
      (t === 2048 || this.#s.get(e) !== 2048) && this.#s.set(e, t);
    }
    oncommit(e) {
      this.#e.add(e);
    }
    ondiscard(e) {
      this.#t.add(e);
    }
    settled() {
      return (this.#i ??= p()).promise;
    }
    static ensure() {
      if (F === null) {
        let t = (F = new e());
        !xt &&
          Je(() => {
            t.started || t.flush();
          });
      }
      return F;
    }
    apply() {
      vt = null;
    }
    schedule(e) {
      ((yt = e),
        e.b?.is_pending && e.f & 16777228 && !(e.f & 32768)
          ? e.b.defer_effect(e)
          : this.#a.push(e));
    }
    #b() {
      if (this.linked) {
        var e = this.prev,
          t = this.next;
        (e === null || (e.next = t),
          t === null ? (gt = e) : (t.prev = e),
          (this.linked = !1));
      }
    }
  };
function Dt() {
  try {
    Me();
  } catch (e) {
    dn(e, yt);
  }
}
var Ot = null;
function kt(e) {
  var t = e.length;
  if (t !== 0) {
    for (var n = 0; n < t;) {
      var r = e[n++];
      if (
        !(r.f & 24576) &&
        tr(r) &&
        ((Ot = new Set()),
        sr(r),
        r.deps === null &&
          r.first === null &&
          r.nodes === null &&
          r.teardown === null &&
          r.ac === null &&
          Mn(r),
        Ot?.size > 0)
      ) {
        Pt.clear();
        for (let e of Ot) {
          if (e.f & 24576) continue;
          let t = [e],
            n = e.parent;
          for (; n !== null;)
            (Ot.has(n) && (Ot.delete(n), t.push(n)), (n = n.parent));
          for (let e = t.length - 1; e >= 0; e--) {
            let n = t[e];
            n.f & 24576 || sr(n);
          }
        }
        Ot.clear();
      }
    }
    Ot = null;
  }
}
function At(e) {
  F.schedule(e);
}
function jt(e, t) {
  if (!(e.f & 32 && e.f & 1024)) {
    (e.f & 2048 ? t.d.push(e) : e.f & 4096 && t.m.push(e), P(e, h));
    for (var n = e.first; n !== null;) (jt(n, t), (n = n.next));
  }
}
function Mt(e) {
  P(e, h);
  for (var t = e.first; t !== null;) (Mt(t), (t = t.next));
}
var Nt = new Set(),
  Pt = new Map(),
  Ft = !1;
function It(e, t) {
  return { f: 0, v: e, reactions: null, equals: Ce, rv: 0, wv: 0 };
}
function Lt(e, t) {
  let n = It(e, t);
  return (Gn(n), n);
}
function Rt(e, t = !1, n = !0) {
  let r = It(e);
  return (t || (r.equals = Te), r);
}
function I(e, t, n = !1) {
  return (
    z !== null &&
      (!Vn || z.f & 131072) &&
      Ge() &&
      z.f & 4325394 &&
      (Wn === null || !Wn.has(e)) &&
      Fe(),
    Vt(e, n ? Gt(t) : t, Ct)
  );
}
var zt = null,
  Bt = 0;
function Vt(e, t, n = null) {
  if (!e.equals(t)) {
    zn ? Pt.set(e, t) : Pt.has(e) || Pt.set(e, e.v);
    var r = Et.ensure();
    if ((r.capture(e, t), e.f & 2)) {
      let t = e;
      (e.f & 2048 && ft(t), vt === null && Xe(t));
    }
    ((e.wv = er()),
      (zt = null),
      (Bt = 0),
      Wt(e, g, n),
      (zt = null),
      Ge() &&
        B !== null &&
        B.f & 1024 &&
        !(B.f & 96) &&
        (Jn === null ? Yn([e]) : Jn.push(e)),
      !r.is_fork && Nt.size > 0 && !Ft && Ht());
  }
  return t;
}
function Ht() {
  Ft = !1;
  for (let e of Nt) {
    e.f & 1024 && P(e, _);
    let t;
    try {
      t = tr(e);
    } catch {
      t = !0;
    }
    t && sr(e);
  }
  Nt.clear();
}
function Ut(e) {
  I(e, e.v + 1);
}
function Wt(e, t, n) {
  var r = e.reactions;
  if (r !== null) {
    var i = Ge(),
      a = r.length;
    if (((Bt += a), Bt > 1e5 && zt === null && (zt = new Set()), zt !== null)) {
      if (zt.has(e)) return;
      zt.add(e);
    }
    for (var o = 0; o < a; o++) {
      var s = r[o],
        c = s.f;
      if (i || s !== B) {
        var l = (c & g) === 0;
        if ((l && P(s, t), c & 131072)) Nt.add(s);
        else if (c & 2) {
          var u = s;
          (vt?.delete(u), Wt(u, _, n));
        } else if (l) {
          var d = s;
          (c & 16 && Ot !== null && Ot.add(d), n === null ? At(d) : n.push(d));
        }
      }
    }
  }
}
function Gt(t) {
  if (typeof t != `object` || !t || ie in t || ae in t) return t;
  let n = l(t);
  if (n !== s && n !== c) return t;
  var r = new Map(),
    i = e(t),
    o = Lt(0),
    u = null,
    d = Qn,
    f = (e) => {
      if (Qn === d) return e();
      var t = z,
        n = Qn;
      (Hn(null), $n(d));
      var r = e();
      return (Hn(t), $n(n), r);
    };
  return (
    i && r.set(`length`, Lt(t.length, u)),
    new Proxy(t, {
      defineProperty(e, t, n) {
        (`value` in n &&
          n.configurable !== !1 &&
          n.enumerable !== !1 &&
          n.writable !== !1) ||
          Ne();
        var i = r.get(t);
        return (
          i === void 0
            ? f(() => {
                var e = Lt(n.value, u);
                return (r.set(t, e), e);
              })
            : I(i, n.value, !0),
          !0
        );
      },
      deleteProperty(e, t) {
        var n = r.get(t);
        if (n === void 0) {
          if (t in e) {
            let e = f(() => Lt(O, u));
            (r.set(t, e), Ut(o));
          }
        } else (I(n, O), Ut(o));
        return !0;
      },
      get(e, n, i) {
        if (n === ie) return t;
        var o = r.get(n),
          s = n in e;
        if (
          (o === void 0 &&
            (!s || a(e, n)?.writable) &&
            ((o = f(() => Lt(Gt(s ? e[n] : O), u))), r.set(n, o)),
          o !== void 0)
        ) {
          var c = V(o);
          return c === O ? void 0 : c;
        }
        return Reflect.get(e, n, i);
      },
      getOwnPropertyDescriptor(e, t) {
        this.has?.(e, t);
        var n = Reflect.getOwnPropertyDescriptor(e, t),
          i = r.get(t);
        if (i !== void 0) {
          var a = V(i);
          if (a === O) return;
          if (n && `value` in n) n.value = a;
          else
            return { enumerable: !0, configurable: !0, value: a, writable: !0 };
        }
        return n;
      },
      has(e, t) {
        if (t === ie) return !0;
        var n = r.get(t),
          i = (n !== void 0 && n.v !== O) || Reflect.has(e, t);
        return (n !== void 0 ||
          ((B !== null || z !== null) && (!i || a(e, t)?.writable))) &&
          (n === void 0 &&
            ((n = f(() => Lt(i ? Gt(e[t]) : O, u))), r.set(t, n)),
          V(n) === O)
          ? !1
          : i;
      },
      set(e, t, n, s) {
        var c = r.get(t),
          l = t in e;
        if (i && t === `length`)
          for (var d = n; d < c.v; d += 1) {
            var p = r.get(d + ``);
            p === void 0
              ? d in e && ((p = f(() => Lt(O, u))), r.set(d + ``, p))
              : I(p, O);
          }
        if (c === void 0)
          (!l || a(e, t)?.writable) &&
            ((c = f(() => Lt(void 0, u))), I(c, Gt(n)), r.set(t, c));
        else {
          l = c.v !== O;
          var m = f(() => Gt(n));
          I(c, m);
        }
        var h = Reflect.getOwnPropertyDescriptor(e, t);
        if ((h?.set && h.set.call(s, n), !l)) {
          if (i && typeof t == `string`) {
            var g = r.get(`length`),
              _ = Number(t);
            Number.isInteger(_) && _ >= g.v && I(g, _ + 1);
          }
          Ut(o);
        }
        return !0;
      },
      ownKeys(e) {
        V(o);
        var t = Reflect.ownKeys(e).filter((e) => {
          var t = r.get(e);
          return t === void 0 || t.v !== O;
        });
        for (var [n, i] of r) i.v !== O && !(n in e) && t.push(n);
        return t;
      },
      setPrototypeOf() {
        Pe();
      },
    })
  );
}
function Kt(e) {
  try {
    if (typeof e == `object` && e && ie in e) return e[ie];
  } catch {}
  return e;
}
function qt(e, t) {
  return Object.is(Kt(e), Kt(t));
}
var Jt, Yt, Xt, Zt, Qt;
function $t() {
  if (Jt === void 0) {
    ((Jt = window),
      (Yt = document),
      (Xt = /Firefox/.test(navigator.userAgent)));
    var e = Element.prototype,
      t = Node.prototype,
      n = Text.prototype;
    ((Zt = a(t, `firstChild`).get),
      (Qt = a(t, `nextSibling`).get),
      u(e) &&
        ((e[se] = void 0), (e[E] = null), (e[ce] = void 0), (e.__e = void 0)),
      u(n) && (n[le] = void 0));
  }
}
function en(e = ``) {
  return document.createTextNode(e);
}
function tn(e) {
  return Zt.call(e);
}
function nn(e) {
  return Qt.call(e);
}
function L(e, t) {
  if (!k) return tn(e);
  var n = tn(A);
  if (n === null) n = A.appendChild(en());
  else if (t && n.nodeType !== 3) {
    var r = en();
    return (n?.before(r), j(r), r);
  }
  return (t && ln(n), j(n), n);
}
function rn(e, t = !1) {
  if (!k) {
    var n = tn(e);
    return n instanceof Comment && n.data === `` ? nn(n) : n;
  }
  if (t) {
    if (A?.nodeType !== 3) {
      var r = en();
      return (A?.before(r), j(r), r);
    }
    ln(A);
  }
  return A;
}
function an(e, t = !1) {
  if (!k) return tn(e);
  var n = L(e, t);
  return (M(e), n);
}
function R(e, t = 1, n = !1) {
  let r = k ? A : e;
  for (var i; t--;) ((i = r), (r = nn(r)));
  if (!k) return r;
  if (n) {
    if (r?.nodeType !== 3) {
      var a = en();
      return (r === null ? i?.after(a) : r.before(a), j(a), a);
    }
    ln(r);
  }
  return (j(r), r);
}
function on(e) {
  e.textContent = ``;
}
function sn() {
  return !1;
}
function cn(e, t, n) {
  return t == null || t === `http://www.w3.org/1999/xhtml`
    ? n
      ? document.createElement(e, { is: n })
      : document.createElement(e)
    : n
      ? document.createElementNS(t, e, { is: n })
      : document.createElementNS(t, e);
}
function ln(e) {
  if (e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && t.nodeType === 3;)
    (t.remove(), (e.nodeValue += t.nodeValue), (t = e.nextSibling));
}
function un(e) {
  var t = B;
  if (t === null) return ((z.f |= re), e);
  if (!(t.f & 32768) && !(t.f & 4)) throw e;
  dn(e, t);
}
function dn(e, t) {
  if (e === fe) throw e;
  if (!(t !== null && t.f & 16384)) {
    for (; t !== null;) {
      if (t.f & 128 && !(t.f & 33570816)) {
        if (!(t.f & 32768)) throw e;
        try {
          t.b.error(e);
          return;
        } catch (t) {
          e = t;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function fn(e) {
  (B === null && (z === null && je(e), Ae()), zn && ke(e));
}
function pn(e, t) {
  var n = t.last;
  n === null
    ? (t.last = t.first = e)
    : ((n.next = e), (e.prev = n), (t.last = e));
}
function mn(e, t) {
  var n = B;
  n !== null && n.f & 8192 && (e |= v);
  var r = {
    ctx: N,
    deps: null,
    nodes: null,
    f: e | g | 512,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: n,
    b: n && n.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
  };
  F?.register_created_effect(r);
  var i = r;
  if (e & 4) St === null ? Et.ensure().schedule(r) : St.push(r);
  else if (t !== null) {
    try {
      sr(r);
    } catch (e) {
      throw (An(r), e);
    }
    i.deps === null &&
      i.teardown === null &&
      i.nodes === null &&
      i.first === i.last &&
      !(i.f & 524288) &&
      ((i = i.first), e & 16 && e & 65536 && i !== null && (i.f |= S));
  }
  if (
    i !== null &&
    ((i.parent = n), n !== null && pn(i, n), z !== null && z.f & 2 && !(e & 64))
  ) {
    var a = z;
    (a.effects ??= []).push(i);
  }
  return r;
}
function hn() {
  return z !== null && !Vn;
}
function gn(e) {
  let t = mn(8, null);
  return (P(t, h), (t.teardown = e), t);
}
function _n(e) {
  fn(`$effect`);
  var t = B.f;
  if (!z && t & 32 && N !== null && !N.i) {
    var n = N;
    (n.e ??= []).push(e);
  } else return vn(e);
}
function vn(e) {
  return mn(4 | ee, e);
}
function yn(e) {
  Et.ensure();
  let t = mn(64 | w, e);
  return (e = {}) =>
    new Promise((n) => {
      e.outro
        ? Nn(t, () => {
            (An(t), n(void 0));
          })
        : (An(t), n(void 0));
    });
}
function bn(e) {
  return mn(4, e);
}
function xn(e) {
  return mn(ne | w, e);
}
function Sn(e, t = 0) {
  return mn(8 | t, e);
}
function Cn(e, t = [], n = [], r = []) {
  nt(r, t, n, (t) => {
    mn(8, () => {
      e(...t.map(V));
    });
  });
}
function wn(e, t = 0) {
  return mn(16 | t, e);
}
function Tn(e, t = 0) {
  return mn(m | t, e);
}
function En(e) {
  return mn(32 | w, e);
}
function Dn(e) {
  var t = e.teardown;
  if (t !== null) {
    let n = zn,
      r = z;
    (Bn(!0), Hn(null));
    try {
      t.call(null);
    } catch (t) {
      dn(t, e.parent);
    } finally {
      (Bn(n), Hn(r));
    }
  }
}
function On(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null;) {
    let e = n.ac;
    e !== null &&
      tt(() => {
        e.abort(ue);
      });
    var r = n.next;
    (n.f & 64 ? (n.parent = null) : An(n, t), (n = r));
  }
}
function kn(e) {
  for (var t = e.first; t !== null;) {
    var n = t.next;
    (t.f & 32 || An(t), (t = n));
  }
}
function An(e, t = !0) {
  var n = !1;
  ((t || e.f & 262144) &&
    e.nodes !== null &&
    e.nodes.end !== null &&
    (jn(e.nodes.start, e.nodes.end), (n = !0)),
    (e.f |= x),
    On(e, t && !n),
    or(e, 0));
  var r = e.nodes && e.nodes.t;
  if (r !== null) for (let e of r) e.stop();
  (Dn(e), (e.f ^= x), (e.f |= y));
  var i = e.parent;
  (i !== null && i.first !== null && Mn(e),
    (e.next =
      e.prev =
      e.teardown =
      e.ctx =
      e.deps =
      e.fn =
      e.nodes =
      e.ac =
      e.b =
        null));
}
function jn(e, t) {
  for (; e !== null;) {
    var n = e === t ? null : nn(e);
    (e.remove(), (e = n));
  }
}
function Mn(e) {
  var t = e.parent,
    n = e.prev,
    r = e.next;
  (n !== null && (n.next = r),
    r !== null && (r.prev = n),
    t !== null &&
      (t.first === e && (t.first = r), t.last === e && (t.last = n)));
}
function Nn(e, t, n = !0) {
  var r = [];
  ((e.f |= 256), Pn(e, r, !0));
  var i = () => {
      (n && An(e), t && t());
    },
    a = r.length;
  if (a > 0) {
    var o = () => --a || i();
    for (var s of r) s.out(o);
  } else i();
}
function Pn(e, t, n) {
  if (!(e.f & 8192)) {
    e.f ^= v;
    var r = e.nodes && e.nodes.t;
    if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
    for (var i = e.first; i !== null;) {
      var a = i.next;
      if (!(i.f & 64)) {
        var o = !!(i.f & 65536) || (!!(i.f & 32) && !!(e.f & 16));
        Pn(i, t, o ? n : !1);
      }
      i = a;
    }
  }
}
function Fn(e) {
  ((e.f &= -257), In(e, !0));
}
function In(e, t) {
  if (!(e.f & 256) && e.f & 8192) {
    ((e.f ^= v), e.f & 1024 || (P(e, g), Et.ensure().schedule(e)));
    for (var n = e.first; n !== null;) {
      var r = n.next,
        i = !!(n.f & 65536) || !!(n.f & 32);
      (In(n, i ? t : !1), (n = r));
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null) for (let e of a) (e.is_global || t) && e.in();
  }
}
function Ln(e, t) {
  if (e.nodes)
    for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
      var i = n === r ? null : nn(n);
      (t.append(n), (n = i));
    }
}
var Rn = null,
  zn = !1;
function Bn(e) {
  zn = e;
}
var z = null,
  Vn = !1;
function Hn(e) {
  z = e;
}
var B = null;
function Un(e) {
  B = e;
}
var Wn = null;
function Gn(e) {
  z !== null && (z.f & 2097152 || z.f & 2) && (Wn ??= new Set()).add(e);
}
var Kn = null,
  qn = 0,
  Jn = null;
function Yn(e) {
  Jn = e;
}
var Xn = 1,
  Zn = 0,
  Qn = Zn;
function $n(e) {
  Qn = e;
}
function er() {
  return ++Xn;
}
function tr(e) {
  var t = e.f;
  if (t & 2048) return !0;
  if (t & 4096) {
    for (var n = e.deps, r = n.length, i = 0; i < r; i++) {
      var a = n[i];
      if ((tr(a) && pt(a), a.wv > e.wv)) return !0;
    }
    t & 512 && vt === null && P(e, h);
  }
  return !1;
}
function nr(e, t, n = !0) {
  var r = e.reactions;
  if (r !== null && !(Wn !== null && Wn.has(e)))
    for (var i = 0; i < r.length; i++) {
      var a = r[i];
      a.f & 2
        ? nr(a, t, !1)
        : t === a && (n ? P(a, g) : a.f & 1024 && P(a, _), At(a));
    }
}
function rr(e) {
  var t = Kn,
    n = qn,
    r = Jn,
    i = z,
    a = Wn,
    o = N,
    s = Vn,
    c = Qn,
    l = e.f;
  ((Kn = null),
    (qn = 0),
    (Jn = null),
    (z = l & 96 ? null : e),
    (Wn = null),
    ze(e.ctx),
    (Vn = !1),
    (Qn = ++Zn),
    e.ac !== null &&
      (tt(() => {
        e.ac.abort(ue);
      }),
      (e.ac = null)));
  try {
    e.f |= te;
    var u = e.fn,
      d = u();
    e.f |= b;
    var f = ir(e);
    if (Ge() && Jn !== null && !Vn && f !== null && !(e.f & 6146))
      for (var p = 0; p < Jn.length; p++) nr(Jn[p], e);
    if (i !== null && i !== e) {
      if ((Zn++, i.deps !== null))
        for (let e = 0; e < n; e += 1) i.deps[e].rv = Zn;
      if (t !== null) for (let e of t) e.rv = Zn;
      Jn !== null && (r === null ? (r = Jn) : r.push(...Jn));
    }
    return (e.f & 8388608 && (e.f ^= re), d);
  } catch (t) {
    return (ir(e), un(t));
  } finally {
    ((e.f ^= te),
      (Kn = t),
      (qn = n),
      (Jn = r),
      (z = i),
      (Wn = a),
      ze(o),
      (Vn = s),
      (Qn = c));
  }
}
function ir(e) {
  var t = e.deps,
    n = F?.is_fork;
  if (Kn !== null) {
    var r;
    if ((n || or(e, qn), t !== null && qn > 0))
      for (t.length = qn + Kn.length, r = 0; r < Kn.length; r++)
        t[qn + r] = Kn[r];
    else e.deps = t = Kn;
    if (hn() && e.f & 512)
      for (r = qn; r < t.length; r++) (t[r].reactions ??= []).push(e);
  } else !n && t !== null && qn < t.length && (or(e, qn), (t.length = qn));
  return t;
}
function ar(e, r) {
  let i = r.reactions;
  if (i !== null) {
    var a = t.call(i, e);
    if (a !== -1) {
      var o = i.length - 1;
      o === 0 ? (i = r.reactions = null) : ((i[a] = i[o]), i.pop());
    }
  }
  if (i === null && r.f & 2 && (Kn === null || !n.call(Kn, r))) {
    var s = r;
    (s.f & 512 && (s.f ^= 512),
      s.v !== O && Xe(s),
      s.ac !== null &&
        tt(() => {
          (s.ac.abort(ue), (s.ac = null), P(s, g));
        }),
      mt(s),
      or(s, 0));
  }
}
function or(e, t) {
  var n = e.deps;
  if (n !== null) for (var r = t; r < n.length; r++) ar(e, n[r]);
}
function sr(e) {
  var t = e.f;
  if (!(t & 16384)) {
    P(e, h);
    var n = B;
    B = e;
    try {
      (t & 16777232 ? kn(e) : On(e), Dn(e));
      var r = rr(e);
      ((e.teardown = typeof r == `function` ? r : null), (e.wv = Xn));
    } finally {
      B = n;
    }
  }
}
function V(e) {
  var t = !!(e.f & 2);
  if (
    (Rn?.add(e),
    z !== null &&
      !Vn &&
      !(B !== null && B.f & 16384) &&
      (Wn === null || !Wn.has(e)))
  ) {
    var r = z.deps;
    if (z.f & 2097152)
      e.rv < Zn &&
        ((e.rv = Zn),
        Kn === null && r !== null && r[qn] === e
          ? qn++
          : Kn === null
            ? (Kn = [e])
            : Kn.push(e));
    else {
      ((z.deps ??= []), n.call(z.deps, e) || z.deps.push(e));
      var i = e.reactions;
      i === null ? (e.reactions = [z]) : n.call(i, z) || i.push(z);
    }
  }
  if (zn && Pt.has(e)) return Pt.get(e);
  if (t) {
    var a = e;
    if (zn) {
      var o = a.v;
      return (
        ((!(a.f & 1024) && a.reactions !== null) || lr(a)) && (o = ft(a)),
        Pt.set(a, o),
        o
      );
    }
    var s = !(a.f & 512) && !Vn && z !== null && !!(z.f & 512),
      c = (a.f & b) === 0;
    (tr(a) && (s && (a.f |= 512), pt(a)), s && !c && (ht(a), cr(a)));
  }
  if (vt?.has(e)) return vt.get(e);
  if (e.f & 8388608) throw e.v;
  return e.v;
}
function cr(e) {
  if (((e.f |= 512), e.deps !== null))
    for (let r of e.deps) {
      var t = r.reactions;
      (t === null ? (r.reactions = [e]) : n.call(t, e) || t.push(e),
        r.f & 2 && !(r.f & 512) && (ht(r), cr(r)));
    }
}
function lr(e) {
  if (e.v === O) return !0;
  if (e.deps === null) return !1;
  for (let t of e.deps) if (Pt.has(t) || (t.f & 2 && lr(t))) return !0;
  return !1;
}
function ur(e) {
  var t = Vn;
  try {
    return ((Vn = !0), e());
  } finally {
    Vn = t;
  }
}
function dr(e) {
  if (!(typeof e != `object` || !e || e instanceof EventTarget)) {
    if (ie in e) fr(e);
    else if (!Array.isArray(e))
      for (let t in e) {
        let n = e[t];
        typeof n == `object` && n && ie in n && fr(n);
      }
  }
}
function fr(e, t = new Set()) {
  if (typeof e == `object` && e && !(e instanceof EventTarget) && !t.has(e)) {
    (t.add(e), e instanceof Date && e.getTime());
    for (let n in e)
      try {
        fr(e[n], t);
      } catch {}
    let n = l(e);
    if (
      n !== Object.prototype &&
      n !== Array.prototype &&
      n !== Map.prototype &&
      n !== Set.prototype &&
      n !== Date.prototype
    ) {
      let t = o(n);
      for (let n in t) {
        let r = t[n].get;
        if (r)
          try {
            r.call(e);
          } catch {}
      }
    }
  }
}
function pr(e) {
  return (
    e.endsWith(`capture`) &&
    e !== `gotpointercapture` &&
    e !== `lostpointercapture`
  );
}
var mr = [
  `beforeinput`,
  `click`,
  `change`,
  `dblclick`,
  `contextmenu`,
  `focusin`,
  `focusout`,
  `input`,
  `keydown`,
  `keyup`,
  `mousedown`,
  `mousemove`,
  `mouseout`,
  `mouseover`,
  `mouseup`,
  `pointerdown`,
  `pointermove`,
  `pointerout`,
  `pointerover`,
  `pointerup`,
  `touchend`,
  `touchmove`,
  `touchstart`,
];
function hr(e) {
  return mr.includes(e);
}
var gr =
    `allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(
      `.`,
    ),
  _r = {
    formnovalidate: `formNoValidate`,
    ismap: `isMap`,
    nomodule: `noModule`,
    playsinline: `playsInline`,
    readonly: `readOnly`,
    defaultvalue: `defaultValue`,
    defaultchecked: `defaultChecked`,
    srcobject: `srcObject`,
    novalidate: `noValidate`,
    allowfullscreen: `allowFullscreen`,
    disablepictureinpicture: `disablePictureInPicture`,
    disableremoteplayback: `disableRemotePlayback`,
  };
function vr(e) {
  return ((e = e.toLowerCase()), _r[e] ?? e);
}
[...gr];
var yr = [`touchstart`, `touchmove`];
function br(e) {
  return yr.includes(e);
}
var xr = Symbol(`events`),
  Sr = new Set(),
  Cr = new Set();
function wr(e, t, n, r = {}) {
  function i(e) {
    if ((r.capture || Ar.call(t, e), !e.cancelBubble))
      return tt(() => n?.call(this, e));
  }
  return (
    e.startsWith(`pointer`) || e.startsWith(`touch`) || e === `wheel`
      ? ((i.__removed = !1),
        Je(() => {
          i.__removed || t.addEventListener(e, i, r);
        }))
      : t.addEventListener(e, i, r),
    i
  );
}
function Tr(e, t, n, r, i) {
  var a = { capture: r, passive: i },
    o = wr(e, t, n, a);
  (t === document.body ||
    t === window ||
    t === document ||
    t instanceof HTMLMediaElement) &&
    gn(() => {
      ((o.__removed = !0), t.removeEventListener(e, o, a));
    });
}
function Er(e, t, n) {
  (t[xr] ??= {})[e] = n;
}
function Dr(e) {
  for (var t = 0; t < e.length; t++) Sr.add(e[t]);
  for (var n of Cr) n(e);
}
var Or = null,
  kr = !1;
function Ar(e) {
  var t = this,
    n = t.ownerDocument,
    r = e.type,
    a = e.composedPath?.() || [],
    o = a[0] || e.target;
  ((Or = e),
    kr ||
      ((kr = !0),
      setTimeout(() => {
        ((kr = !1), (Or = null));
      })));
  var s = 0,
    c = Or === e && e[xr];
  if (c) {
    var l = a.indexOf(c);
    if (l !== -1 && (t === document || t === window)) {
      e[xr] = t;
      return;
    }
    var u = a.indexOf(t);
    if (u === -1) return;
    l <= u && (s = l);
  }
  if (((o = a[s] || e.target), o !== t)) {
    i(e, `currentTarget`, {
      configurable: !0,
      get() {
        return o || n;
      },
    });
    var d = z,
      f = B;
    (Hn(null), Un(null));
    try {
      for (var p, m = []; o !== null && o !== t;) {
        try {
          var h = o[xr]?.[r];
          h == null || (o.disabled && e.target !== o) || h.call(o, e);
        } catch (e) {
          p ? m.push(e) : (p = e);
        }
        if (e.cancelBubble) break;
        (s++, (o = s < a.length ? a[s] : null));
      }
      if (p) {
        for (let e of m)
          queueMicrotask(() => {
            throw e;
          });
        throw p;
      }
    } finally {
      ((e[xr] = t), delete e.currentTarget, Hn(d), Un(f));
    }
  }
}
var jr =
  globalThis?.window?.trustedTypes &&
  globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`, {
    createHTML: (e) => e,
  });
function Mr(e) {
  return jr?.createHTML(e) ?? e;
}
function Nr(e) {
  var t = cn(`template`);
  return ((t.innerHTML = Mr(e.replaceAll(`<!>`, `<!---->`))), t.content);
}
function Pr(e, t) {
  var n = B;
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
function Fr(e, t) {
  var n = !!(t & 1),
    r = !!(t & 2),
    i,
    a = !e.startsWith(`<!>`);
  return () => {
    if (k) return (Pr(A, null), A);
    i === void 0 && ((i = Nr(a ? e : `<!>` + e)), n || (i = tn(i)));
    var t = r || Xt ? document.importNode(i, !0) : i.cloneNode(!0);
    if (n) {
      var o = tn(t),
        s = t.lastChild;
      Pr(o, s);
    } else Pr(t, t);
    return t;
  };
}
function Ir(e, t, n = `svg`) {
  var r = !e.startsWith(`<!>`),
    i = !!(t & 1),
    a = `<${n}>${r ? e : `<!>` + e}</${n}>`,
    o;
  return () => {
    if (k) return (Pr(A, null), A);
    if (!o) {
      var e = tn(Nr(a));
      if (i)
        for (o = document.createDocumentFragment(); tn(e);)
          o.appendChild(tn(e));
      else o = tn(e);
    }
    var t = o.cloneNode(!0);
    if (i) {
      var n = tn(t),
        r = t.lastChild;
      Pr(n, r);
    } else Pr(t, t);
    return t;
  };
}
function H(e, t) {
  return Ir(e, t, `svg`);
}
function Lr(e = ``) {
  if (!k) {
    var t = en(e + ``);
    return (Pr(t, t), t);
  }
  var n = A;
  return (n.nodeType === 3 ? ln(n) : (n.before((n = en())), j(n)), Pr(n, n), n);
}
function Rr() {
  if (k) return (Pr(A, null), A);
  var e = document.createDocumentFragment(),
    t = document.createComment(``),
    n = en();
  return (e.append(t, n), Pr(t, n), e);
}
function U(e, t) {
  if (k) {
    var n = B;
    ((n.f & 32768 && n.nodes.end !== null) || (n.nodes.end = A), ye());
  } else e !== null && e.before(t);
}
function zr(e) {
  let t = 0,
    n = It(0),
    r;
  return () => {
    hn() &&
      (V(n),
      Sn(
        () => (
          t === 0 && (r = ur(() => e(() => Ut(n)))),
          (t += 1),
          () => {
            Je(() => {
              (--t, t === 0 && (r?.(), (r = void 0), Ut(n)));
            });
          }
        ),
      ));
  };
}
var Br = S | w;
function Vr(e, t, n, r) {
  new Hr(e, t, n, r);
}
var Hr = class {
  parent;
  is_pending = !1;
  transform_error;
  #e;
  #t = k ? A : null;
  #n;
  #r;
  #i;
  #a = null;
  #o = null;
  #s = null;
  #c = null;
  #l = 0;
  #u = 0;
  #d = !1;
  #f = new Map();
  #p = null;
  #m = zr(
    () => (
      (this.#p = It(this.#l)),
      () => {
        this.#p = null;
      }
    ),
  );
  constructor(e, t, n, r) {
    ((this.#e = e),
      (this.#n = t),
      (this.#r = (e) => {
        var t = B;
        ((t.b = this), (t.f |= 128), n(e));
      }),
      (this.parent = B.b),
      (this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e)),
      (this.#i = wn(() => {
        if (k) {
          let e = Se(this.#t);
          ye();
          let t = e === `[!`;
          if (e.startsWith(`[?`)) {
            let t = JSON.parse(e.slice(2));
            this.#g(t);
          } else t ? this.#y() : this.#h();
        } else this.#b();
      }, Br)),
      k && (this.#e = A));
  }
  #h() {
    try {
      this.#a = En(() => this.#r(this.#e));
    } catch (e) {
      this.error(e);
    }
  }
  #g(e) {
    let t = this.#n.failed,
      { reset: n, invoke_onerror: r } = this.#_(e);
    (Je(r),
      t &&
        (this.#s = En(() => {
          t(
            this.#e,
            () => e,
            () => n,
          );
        })));
  }
  #_(e) {
    var t = !1,
      n = !1;
    let r = () => {
      this.#v() ||
        (t
          ? _e()
          : ((t = !0),
            n && Ie(),
            this.#s !== null &&
              Nn(this.#s, () => {
                this.#s = null;
              }),
            this.#S(() => {
              this.#b();
            })));
    };
    return {
      reset: r,
      invoke_onerror: () => {
        if (!this.#v())
          try {
            ((n = !0), this.#n.onerror?.(e, r), (n = !1));
          } catch (e) {
            dn(e, this.#i && this.#i.parent);
          }
      },
    };
  }
  #v() {
    return (this.#i.f & (y | x)) !== 0;
  }
  #y() {
    let e = this.#n.pending;
    e &&
      ((this.is_pending = !0),
      (this.#o = En(() => e(this.#e))),
      Je(() => {
        if (!this.#v()) {
          var e = (this.#c = document.createDocumentFragment()),
            t = en(),
            n = !1;
          (e.append(t),
            (this.#a = this.#S(() => {
              try {
                return En(() => this.#r(t));
              } catch (e) {
                try {
                  (this.error(e), (n = !0));
                } catch (e) {
                  dn(e, this.#i.parent);
                }
                return null;
              }
            })),
            this.#a === null
              ? ((this.#c = null), n && this.#x(F))
              : this.#u === 0 &&
                (this.#e.before(e),
                (this.#c = null),
                Nn(this.#o, () => {
                  this.#o = null;
                }),
                this.#x(F)));
        }
      }));
  }
  #b() {
    try {
      if (
        ((this.is_pending = this.has_pending_snippet()),
        (this.#u = 0),
        (this.#l = 0),
        (this.#a = En(() => {
          this.#r(this.#e);
        })),
        this.#u > 0)
      ) {
        var e = (this.#c = document.createDocumentFragment());
        Ln(this.#a, e);
        let t = this.#n.pending;
        this.#o = En(() => t(this.#e));
      } else this.#x(F);
    } catch (e) {
      this.error(e);
    }
  }
  #x(e) {
    ((this.is_pending = !1), e.transfer_reactions(this.#f));
  }
  defer_effect(e) {
    Ze(e, this.#f);
  }
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!this.#n.pending;
  }
  #S(e) {
    var t = B,
      n = z,
      r = N;
    (Un(this.#i), Hn(this.#i), ze(this.#i.ctx));
    try {
      return (Et.ensure(), e());
    } finally {
      (Un(t), Hn(n), ze(r));
    }
  }
  #C(e, t) {
    this.has_pending_snippet()
      ? ((this.#u += e),
        this.#u === 0 &&
          (this.#x(t),
          this.#o &&
            Nn(this.#o, () => {
              this.#o = null;
            }),
          (this.#c &&= (this.#e.before(this.#c), null))))
      : this.parent && this.parent.#C(e, t);
  }
  update_pending_count(e, t) {
    (this.#C(e, t),
      (this.#l += e),
      !this.#p ||
        this.#d ||
        ((this.#d = !0),
        Je(() => {
          ((this.#d = !1), this.#p && Vt(this.#p, this.#l));
        })));
  }
  get_effect_pending() {
    return (this.#m(), V(this.#p));
  }
  error(e) {
    if (e === fe || (!this.#n.onerror && !this.#n.failed)) throw e;
    F?.is_fork
      ? (this.#a && F.skip_effect(this.#a),
        this.#o && F.skip_effect(this.#o),
        this.#s && F.skip_effect(this.#s),
        F.oncommit(() => {
          this.#v() || this.#w(e);
        }))
      : this.#w(e);
  }
  #w(e) {
    ((this.#a &&= (An(this.#a), null)),
      (this.#o &&= (An(this.#o), null)),
      (this.#s &&= (An(this.#s), null)),
      k && (j(this.#t), be(), j(xe())));
    let t = this.#n.failed,
      n = (e) => {
        if (this.#v()) return;
        let { reset: n, invoke_onerror: r } = this.#_(e);
        (r(),
          t &&
            !this.#v() &&
            (this.#s = this.#S(() => {
              try {
                return En(() => {
                  var r = B;
                  ((r.b = this),
                    (r.f |= 128),
                    t(
                      this.#e,
                      () => e,
                      () => n,
                    ));
                });
              } catch (e) {
                return (dn(e, this.#i.parent), null);
              }
            })));
      };
    Je(() => {
      if (!this.#v()) {
        var t;
        try {
          t = this.transform_error(e);
        } catch (e) {
          dn(e, this.#i && this.#i.parent);
          return;
        }
        typeof t == `object` && t && typeof t.then == `function`
          ? t.then(n, (e) => dn(e, this.#i && this.#i.parent))
          : n(t);
      }
    });
  }
};
function Ur(e, t) {
  var n = t == null ? `` : typeof t == `object` ? `${t}` : t;
  n !== (e[le] ??= e.nodeValue) && ((e[le] = n), (e.nodeValue = `${n}`));
}
function Wr(e, t) {
  return Kr(e, t);
}
var Gr = new Map();
function Kr(
  e,
  {
    target: t,
    anchor: n,
    props: i = {},
    events: a,
    context: o,
    intro: s = !0,
    transformError: c,
  },
) {
  $t();
  var l = void 0,
    u = yn(() => {
      var s = n ?? t.appendChild(en());
      Vr(
        s,
        { pending: () => {} },
        (t) => {
          He({});
          var n = N;
          if (
            (o && (n.c = o),
            a && (i.$$events = a),
            k && Pr(t, null),
            (l = e(t, i) || We()),
            k &&
              ((B.nodes.end = A),
              A === null || A.nodeType !== 8 || A.data !== `]`))
          )
            throw (he(), fe);
          Ue();
        },
        c,
      );
      var u = new Set(),
        d = (e) => {
          for (var n = 0; n < e.length; n++) {
            var r = e[n];
            if (!u.has(r)) {
              u.add(r);
              var i = br(r);
              for (let e of [t, document]) {
                var a = Gr.get(e);
                a === void 0 && ((a = new Map()), Gr.set(e, a));
                var o = a.get(r);
                o === void 0
                  ? (e.addEventListener(r, Ar, { passive: i }), a.set(r, 1))
                  : a.set(r, o + 1);
              }
            }
          }
        };
      return (
        d(r(Sr)),
        Cr.add(d),
        () => {
          for (var e of u)
            for (let n of [t, document]) {
              var r = Gr.get(n),
                i = r.get(e);
              --i == 0
                ? (n.removeEventListener(e, Ar),
                  r.delete(e),
                  r.size === 0 && Gr.delete(n))
                : r.set(e, i);
            }
          (Cr.delete(d), s !== n && s.parentNode?.removeChild(s));
        }
      );
    });
  return (qr.set(l, u), l);
}
var qr = new WeakMap(),
  Jr = class {
    anchor;
    #e = new Map();
    #t = new Map();
    #n = new Map();
    #r = new Set();
    #i = !0;
    constructor(e, t = !0) {
      ((this.anchor = e), (this.#i = t));
    }
    #a = (e) => {
      if (this.#e.has(e)) {
        var t = this.#e.get(e),
          n = this.#t.get(t);
        if (n) (Fn(n), this.#r.delete(t));
        else {
          var r = this.#n.get(t);
          r &&
            (Fn(r.effect),
            this.#t.set(t, r.effect),
            this.#n.delete(t),
            r.fragment.lastChild.remove(),
            this.anchor.before(r.fragment),
            (n = r.effect));
        }
        for (let [t, n] of this.#e) {
          if ((this.#e.delete(t), t === e)) break;
          let r = this.#n.get(n);
          r && (An(r.effect), this.#n.delete(n));
        }
        for (let [e, r] of this.#t) {
          if (e === t || this.#r.has(e)) continue;
          let i = () => {
            if (Array.from(this.#e.values()).includes(e)) {
              var t = document.createDocumentFragment();
              (Ln(r, t),
                t.append(en()),
                this.#n.set(e, { effect: r, fragment: t }));
            } else An(r);
            (this.#r.delete(e), this.#t.delete(e));
          };
          this.#i || !n ? (this.#r.add(e), Nn(r, i, !1)) : i();
        }
      }
    };
    #o = (e) => {
      this.#e.delete(e);
      let t = Array.from(this.#e.values());
      for (let [e, n] of this.#n)
        t.includes(e) || (An(n.effect), this.#n.delete(e));
    };
    ensure(e, t) {
      var n = F,
        r = sn();
      if (t && !this.#t.has(e) && !this.#n.has(e)) {
        if (r) {
          var i = document.createDocumentFragment(),
            a = en();
          (i.append(a),
            this.#n.set(e, { effect: En(() => t(a)), fragment: i }));
        } else
          this.#t.set(
            e,
            En(() => t(this.anchor)),
          );
      }
      if ((this.#e.set(n, e), r)) {
        for (let [t, r] of this.#t)
          t === e ? n.unskip_effect(r) : n.skip_effect(r);
        for (let [t, r] of this.#n)
          t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
        (n.oncommit(this.#a), n.ondiscard(this.#o));
      } else (k && (this.anchor = A), this.#a(n));
    }
  };
function Yr(e, t, n = !1) {
  var r;
  k && ((r = A), ye());
  var i = new Jr(e),
    a = n ? S : 0;
  function o(e, t) {
    if (k) {
      var n = Se(r);
      if (e !== parseInt(n.substring(1))) {
        var a = xe();
        (j(a), (i.anchor = a), ve(!1), i.ensure(e, t), ve(!0));
        return;
      }
    }
    i.ensure(e, t);
  }
  wn(() => {
    var e = !1;
    (t((t, n = 0) => {
      ((e = !0), o(n, t));
    }),
      e || o(-1, null));
  }, a);
}
function Xr(e, t) {
  return t;
}
function Zr(e, t, n) {
  for (var i = [], a = t.length, o, s = t.length, c = 0; c < a; c++) {
    let n = t[c];
    Nn(
      n,
      () => {
        if (o) {
          if ((o.pending.delete(n), o.done.add(n), o.pending.size === 0)) {
            var t = e.outrogroups;
            (Qr(e, r(o.done)),
              t.delete(o),
              t.size === 0 && (e.outrogroups = null));
          }
        } else --s;
      },
      !1,
    );
  }
  if (s === 0) {
    var l = i.length === 0 && n !== null && e.pending.size === 0;
    if (l) {
      var u = n,
        d = u.parentNode;
      (on(d), d.append(u), e.items.clear());
    }
    Qr(e, t, !l);
  } else
    ((o = { pending: new Set(t), done: new Set() }),
      (e.outrogroups ??= new Set()).add(o));
}
function Qr(e, t, n = !0) {
  var r;
  if (e.pending.size > 0) {
    r = new Set();
    for (let t of e.pending.values()) for (let n of t) r.add(e.items.get(n).e);
  }
  for (var i = 0; i < t.length; i++) {
    var a = t[i];
    r?.has(a)
      ? ((a.f |= T), Ln(a, document.createDocumentFragment()))
      : An(t[i], n);
  }
}
var $r;
function ei(t, n, i, a, o, s = null) {
  var c = t,
    l = new Map();
  if (n & 4) {
    var u = t;
    c = k ? j(tn(u)) : u.appendChild(en());
  }
  k && ye();
  var d = null,
    f = ut(() => {
      var t = i();
      return e(t) ? t : t == null ? [] : r(t);
    }),
    p = new Map(),
    m = !0;
  function h(e) {
    if (!(_.effect.f & 16384)) {
      _.pending.delete(e);
      var t = V(f);
      ((_.fallback = d),
        ni(_, t, c, n, a),
        d !== null &&
          (t.length === 0
            ? d.f & 33554432
              ? ((d.f ^= T), ii(d, null, c))
              : Fn(d)
            : Nn(d, () => {
                d = null;
              })));
    }
  }
  function g(e) {
    _.pending.delete(e);
  }
  var _ = {
    effect: wn(() => {
      var e = V(f),
        t = e.length;
      let r = !1;
      k &&
        (Se(c) === `[!`) != (t === 0) &&
        ((c = xe()), j(c), ve(!1), (r = !0));
      for (var u = new Set(), _ = F, v = sn(), y = 0; y < t; y += 1) {
        k && A.nodeType === 8 && A.data === `]` && ((c = A), (r = !0), ve(!1));
        var b = e[y],
          x = a(b, y),
          S = m ? null : l.get(x);
        (S
          ? (S.v && Vt(S.v, b), S.i && Vt(S.i, y), v && _.unskip_effect(S.e))
          : ((S = ri(l, m ? c : ($r ??= en()), b, x, y, o, n, i)),
            m || (S.e.f |= T),
            l.set(x, S)),
          u.add(x));
      }
      if (
        (t === 0 &&
          s &&
          !d &&
          (m
            ? (d = En(() => s(c)))
            : ((d = En(() => s(($r ??= en())))), (d.f |= T))),
        t > u.size && Oe(``, ``, ``),
        k && t > 0 && j(xe()),
        !m)
      ) {
        if ((p.set(_, u), v)) {
          for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
          (_.oncommit(h), _.ondiscard(g));
        } else h(_);
      }
      (r && ve(!0), V(f));
    }),
    flags: n,
    items: l,
    pending: p,
    outrogroups: null,
    fallback: d,
  };
  ((m = !1), k && (c = A));
}
function ti(e) {
  for (; e !== null && !(e.f & 32);) e = e.next;
  return e;
}
function ni(e, t, n, i, a) {
  var o = !!(i & 8),
    s = t.length,
    c = e.items,
    l = ti(e.effect.first),
    u,
    d = null,
    f,
    p = [],
    m = [],
    h,
    g,
    _,
    v;
  if (o)
    for (v = 0; v < s; v += 1)
      ((h = t[v]),
        (g = a(h, v)),
        (_ = c.get(g).e),
        _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= new Set()).add(_)));
  for (v = 0; v < s; v += 1) {
    if (((h = t[v]), (g = a(h, v)), (_ = c.get(g).e), e.outrogroups !== null))
      for (let t of e.outrogroups) (t.pending.delete(_), t.done.delete(_));
    if (
      (_.f & 8192 &&
        (Fn(_), o && (_.nodes?.a?.unfix(), (f ??= new Set()).delete(_))),
      _.f & 33554432)
    ) {
      if (((_.f ^= T), _ === l)) ii(_, null, n);
      else {
        var y = d ? d.next : l;
        (_ === e.effect.last && (e.effect.last = _.prev),
          _.prev && (_.prev.next = _.next),
          _.next && (_.next.prev = _.prev),
          ai(e, d, _),
          ai(e, _, y),
          ii(_, y, n),
          (d = _),
          (p = []),
          (m = []),
          (l = ti(d.next)));
        continue;
      }
    }
    if (_ !== l) {
      if (u !== void 0 && u.has(_)) {
        if (p.length < m.length) {
          var b = m[0],
            x;
          d = b.prev;
          var S = p[0],
            C = p[p.length - 1];
          for (x = 0; x < p.length; x += 1) ii(p[x], b, n);
          for (x = 0; x < m.length; x += 1) u.delete(m[x]);
          (ai(e, S.prev, C.next),
            ai(e, d, S),
            ai(e, C, b),
            (l = b),
            (d = C),
            --v,
            (p = []),
            (m = []));
        } else
          (u.delete(_),
            ii(_, l, n),
            ai(e, _.prev, _.next),
            ai(e, _, d === null ? e.effect.first : d.next),
            ai(e, d, _),
            (d = _));
        continue;
      }
      for (p = [], m = []; l !== null && l !== _;)
        ((u ??= new Set()).add(l), m.push(l), (l = ti(l.next)));
      if (l === null) continue;
    }
    (_.f & 33554432 || p.push(_), (d = _), (l = ti(_.next)));
  }
  if (e.outrogroups !== null) {
    for (let t of e.outrogroups)
      t.pending.size === 0 && (Qr(e, r(t.done)), e.outrogroups?.delete(t));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || u !== void 0) {
    var w = [];
    if (u !== void 0) for (_ of u) _.f & 8192 || w.push(_);
    for (; l !== null;)
      (!(l.f & 8192) && l !== e.fallback && w.push(l), (l = ti(l.next)));
    var ee = w.length;
    if (ee > 0) {
      var te = i & 4 && s === 0 ? n : null;
      if (o) {
        for (v = 0; v < ee; v += 1) w[v].nodes?.a?.measure();
        for (v = 0; v < ee; v += 1) w[v].nodes?.a?.fix();
      }
      Zr(e, w, te);
    }
  }
  o &&
    Je(() => {
      if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
    });
}
function ri(e, t, n, r, i, a, o, s) {
  var c = o & 1 ? (o & 16 ? It(n) : Rt(n, !1, !1)) : null,
    l = o & 2 ? It(i) : null;
  return {
    v: c,
    i: l,
    e: En(
      () => (
        a(t, c ?? n, l ?? i, s),
        () => {
          e.delete(r);
        }
      ),
    ),
  };
}
function ii(e, t, n) {
  if (e.nodes)
    for (
      var r = e.nodes.start,
        i = e.nodes.end,
        a = t && !(t.f & 33554432) ? t.nodes.start : n;
      r !== null;
    ) {
      var o = nn(r);
      if ((a.before(r), r === i)) return;
      r = o;
    }
}
function ai(e, t, n) {
  (t === null ? (e.effect.first = n) : (t.next = n),
    n === null ? (e.effect.last = t) : (n.prev = t));
}
function oi(e, t, ...n) {
  var r = new Jr(e);
  wn(() => {
    let e = t() ?? null;
    r.ensure(e, e && ((t) => e(t, ...n)));
  }, S);
}
function si(e, t) {
  let n = null,
    r = k;
  var i;
  if (k) {
    n = A;
    for (
      var a = tn(document.head);
      a !== null && (a.nodeType !== 8 || a.data !== e);
    )
      a = nn(a);
    if (a === null) ve(!1);
    else {
      var o = nn(a);
      (a.remove(), j(o));
    }
  }
  k || (i = document.head.appendChild(en()));
  try {
    wn(() => {
      var e = En(() => t(i));
      ((e.f |= C),
        k ||
          (e.nodes === null
            ? (e.nodes = { start: i, end: i, a: null, t: null })
            : (e.nodes.end = i)));
    });
  } finally {
    r && (ve(!0), j(n));
  }
}
function ci(e, t, n) {
  bn(() => {
    var r = ur(() => t(e, n?.()) || {});
    if (n && r?.update) {
      var i = !1,
        a = {};
      (Sn(() => {
        var e = n();
        (dr(e), i && we(a, e) && ((a = e), r.update(e)));
      }),
        (i = !0));
    }
    if (r?.destroy) return () => r.destroy();
  });
}
function li(e, t) {
  var n = void 0,
    r;
  Tn(() => {
    n !== (n = t()) &&
      ((r &&= (An(r), null)),
      n &&
        (r = En(() => {
          bn(() => n(e));
        })));
  });
}
function ui(e) {
  var t,
    n,
    r = ``;
  if (typeof e == `string` || typeof e == `number`) r += e;
  else if (typeof e == `object`) {
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++)
        e[t] && (n = ui(e[t])) && (r && (r += ` `), (r += n));
    } else for (n in e) e[n] && (r && (r += ` `), (r += n));
  }
  return r;
}
function di() {
  for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
    (e = arguments[n]) && (t = ui(e)) && (r && (r += ` `), (r += t));
  return r;
}
function fi(e) {
  return typeof e == `object` ? di(e) : (e ?? ``);
}
var pi = [
  ...` 	
\r\f\xA0\v﻿`,
];
function mi(e, t, n) {
  var r = e == null ? `` : `` + e;
  if ((t && (r = r ? r + ` ` + t : t), n)) {
    for (var i of Object.keys(n))
      if (n[i]) r = r ? r + ` ` + i : i;
      else if (r.length)
        for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
          var s = o + a;
          (o === 0 || pi.includes(r[o - 1])) &&
          (s === r.length || pi.includes(r[s]))
            ? (r = (o === 0 ? `` : r.substring(0, o)) + r.substring(s + 1))
            : (o = s);
        }
  }
  return r === `` ? null : r;
}
function hi(e, t = !1) {
  var n = t ? ` !important;` : `;`,
    r = ``;
  for (var i of Object.keys(e)) {
    var a = e[i];
    a != null && a !== `` && (r += ` ` + i + `: ` + a + n);
  }
  return r;
}
function gi(e) {
  return e[0] !== `-` || e[1] !== `-` ? e.toLowerCase() : e;
}
function _i(e, t) {
  if (t) {
    var n = ``,
      r,
      i;
    if ((Array.isArray(t) ? ((r = t[0]), (i = t[1])) : (r = t), e)) {
      e = String(e)
        .replaceAll(/\/\*.*?\*\//g, ``)
        .trim();
      var a = !1,
        o = 0,
        s = !1,
        c = [];
      (r && c.push(...Object.keys(r).map(gi)),
        i && c.push(...Object.keys(i).map(gi)));
      var l = 0,
        u = -1;
      let t = e.length;
      for (var d = 0; d < t; d++) {
        var f = e[d];
        if (
          (s
            ? f === `/` && e[d - 1] === `*` && (s = !1)
            : a
              ? a === f && (a = !1)
              : f === `/` && e[d + 1] === `*`
                ? (s = !0)
                : f === `"` || f === `'`
                  ? (a = f)
                  : f === `(`
                    ? o++
                    : f === `)` && o--,
          !s && a === !1 && o === 0)
        ) {
          if (f === `:` && u === -1) u = d;
          else if (f === `;` || d === t - 1) {
            if (u !== -1) {
              var p = gi(e.substring(l, u).trim());
              if (!c.includes(p)) {
                f !== `;` && d++;
                var m = e.substring(l, d).trim();
                n += ` ` + m + `;`;
              }
            }
            ((l = d + 1), (u = -1));
          }
        }
      }
    }
    return (
      r && (n += hi(r)),
      i && (n += hi(i, !0)),
      (n = n.trim()),
      n === `` ? null : n
    );
  }
  return e == null ? null : String(e);
}
function vi(e, t, n, r, i, a) {
  var o = e[se];
  if (k || o !== n || o === void 0) {
    var s = mi(n, r, a);
    ((k && s === e.getAttribute(`class`)) ||
      (s == null
        ? e.removeAttribute(`class`)
        : t
          ? (e.className = s)
          : e.setAttribute(`class`, s)),
      (e[se] = n));
  } else if (a && i !== a)
    for (var c in a) {
      var l = !!a[c];
      (i == null || l !== !!i[c]) && e.classList.toggle(c, l);
    }
  return a;
}
function yi(e, t = {}, n, r) {
  for (var i in n) {
    var a = n[i];
    t[i] !== a &&
      (n[i] == null ? e.style.removeProperty(i) : e.style.setProperty(i, a, r));
  }
}
function bi(e, t, n, r) {
  var i = e[ce];
  if (k || i !== t) {
    var a = _i(t, r);
    ((k && a === e.getAttribute(`style`)) ||
      (a == null ? e.removeAttribute(`style`) : (e.style.cssText = a)),
      (e[ce] = t));
  } else
    r &&
      (Array.isArray(r)
        ? (yi(e, n?.[0], r[0]), yi(e, n?.[1], r[1], `important`))
        : yi(e, n, r));
  return r;
}
function xi(e, t) {
  t
    ? e.hasAttribute(`selected`) || e.setAttribute(`selected`, ``)
    : e.removeAttribute(`selected`);
}
function Si(e, t) {
  var n = !(`__defaultValue` in e);
  (n || e.__defaultValue !== t) &&
    ((e.__defaultValue = t), Ci(e, !n || `__value` in e));
}
function Ci(t, n) {
  var r = t.__defaultValue,
    i = t.multiple,
    a = i ? (r ?? []) : null;
  if (!i || e(a)) {
    var o = t.selectedIndex,
      s = n && i ? new Set(t.selectedOptions) : null;
    for (var c of t.options) {
      var l = Ei(c);
      xi(c, i ? a.includes(l) : qt(l, r));
    }
    if (n) {
      if (s !== null)
        for (c of t.options) {
          var u = s.has(c);
          c.selected !== u && (c.selected = u);
        }
      else t.selectedIndex !== o && (t.selectedIndex = o);
    }
  }
}
function wi(t, n, r = !1) {
  if (t.multiple) {
    if (n == null) return;
    if (!e(n)) return ge();
    for (var i of t.options) i.selected = n.includes(Ei(i));
  } else {
    for (i of t.options)
      if (qt(Ei(i), n)) {
        i.selected = !0;
        return;
      }
    (r && n === void 0) || (t.selectedIndex = -1);
  }
}
function Ti(e) {
  var t = new MutationObserver((t) => {
    t.every(Di) ||
      (`__defaultValue` in e && Ci(e, !1), `__value` in e && wi(e, e.__value));
  });
  (t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: [`value`],
  }),
    gn(() => {
      t.disconnect();
    }));
}
function Ei(e) {
  return `__value` in e ? e.__value : e.value;
}
function Di(e) {
  if (e.target.closest(`selectedcontent`) !== null) return !0;
  if (e.type === `childList`) {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((e) => e.nodeName === `SELECTEDCONTENT`);
  }
  return !1;
}
var Oi = Symbol(`class`),
  ki = Symbol(`style`),
  Ai = Symbol(`is custom element`),
  ji = Symbol(`is html`),
  Mi = de ? `link` : `LINK`,
  Ni = de ? `input` : `INPUT`,
  Pi = de ? `option` : `OPTION`,
  Fi = de ? `select` : `SELECT`,
  Ii = de ? `progress` : `PROGRESS`;
function Li(e) {
  if (k) {
    var t = !1,
      n = () => {
        if (!t) {
          if (((t = !0), e.hasAttribute(`value`))) {
            var n = e.value;
            (Ri(e, `value`, null), (e.value = n));
          }
          if (e.hasAttribute(`checked`)) {
            var r = e.checked;
            (Ri(e, `checked`, null), (e.checked = r));
          }
        }
      };
    ((e[D] = n), Je(n), et());
  }
}
function Ri(e, t, n, r) {
  var i = Vi(e);
  if (!(
    k &&
    ((i[t] = e.getAttribute(t)),
    t === `src` || t === `srcset` || (t === `href` && e.nodeName === Mi))
  )) {
    var a = i[t];
    a !== (i[t] = n) &&
      (t === `loading` && (e[oe] = n),
      n == null
        ? e.removeAttribute(t)
        : typeof n != `string` && Ui(e).has(t)
          ? (e[t] = n)
          : (!k ||
              (typeof n != `number` && typeof n != `boolean`) ||
              a !== String(n)) &&
            e.setAttribute(t, n));
  }
}
function zi(e, t, n, r, i = !1, a = !1) {
  k &&
    i &&
    e.nodeName === Ni &&
    (`defaultValue` in n || `defaultChecked` in n || Li(e));
  var o = Vi(e),
    s = o[Ai],
    c = !o[ji];
  let l = k && s;
  l && ve(!1);
  var u = t || {},
    d = e.nodeName === Pi,
    f = e.nodeName === Fi;
  try {
    for (var p in t) !(p in n) && p[0] + p[1] !== `$$` && (n[p] = null);
    (n.class ? (n.class = fi(n.class)) : (r || n[Oi]) && (n.class = null),
      n[ki] && (n.style ??= null));
    var m = Ui(e);
    if (e.nodeName === Ni && `type` in n && (`value` in n || `__value` in n)) {
      var h = n.type;
      (h !== u.type || (h === void 0 && e.hasAttribute(`type`))) &&
        ((u.type = h), Ri(e, `type`, h, a));
    }
    for (let i in n) {
      let l = n[i];
      if (d && i === `value` && l == null)
        ((e.value = e.__value = ``), (u[i] = l));
      else if (i === `class`)
        (vi(
          e,
          e.namespaceURI === `http://www.w3.org/1999/xhtml`,
          l,
          r,
          t?.[Oi],
          n[Oi],
        ),
          (u[i] = l),
          (u[Oi] = n[Oi]));
      else if (i === `style`)
        (bi(e, l, t?.[ki], n[ki]), (u[i] = l), (u[ki] = n[ki]));
      else {
        var g = u[i];
        if (l !== g || (l === void 0 && e.hasAttribute(i))) {
          u[i] = l;
          var _ = i[0] + i[1];
          if (_ !== `$$`) {
            if (_ === `on`) {
              let t = {},
                n = `$$` + i,
                r = i.slice(2);
              var v = hr(r);
              if (
                (pr(r) && ((r = r.slice(0, -7)), (t.capture = !0)), !v && g)
              ) {
                if (l != null) continue;
                (e.removeEventListener(r, u[n], t), (u[n] = null));
              }
              if (v) (Er(r, e, l), Dr([r]));
              else if (l != null) {
                function a(e) {
                  u[i].call(this, e);
                }
                u[n] = wr(r, e, a, t);
              }
            } else if (i === `style`) Ri(e, i, l);
            else if (i === `autofocus`) Qe(e, !!l);
            else if (!s && (i === `__value` || (i === `value` && l != null)))
              ((e.__value = l),
                (g == null ||
                  e.value !== l ||
                  (l === 0 && e.nodeName === Ii)) &&
                  (e.value = l));
            else if (i === `selected` && d) xi(e, l);
            else {
              var y = i;
              c || (y = vr(y));
              var b = y === `defaultValue` || y === `defaultChecked`;
              if (f && y === `defaultValue`) continue;
              if (l == null && !s && !b) {
                if (((o[i] = null), y === `value` || y === `checked`)) {
                  let n = e,
                    r = t === void 0;
                  if (y === `value`) {
                    let e = n.defaultValue;
                    (n.removeAttribute(y),
                      (n.defaultValue = e),
                      (n.value = n.__value = r ? e : null));
                  } else {
                    let e = n.defaultChecked;
                    (n.removeAttribute(y),
                      (n.defaultChecked = e),
                      (n.checked = r ? e : !1));
                  }
                } else e.removeAttribute(i);
              } else
                b || ((s || typeof l != `string`) && m.has(y))
                  ? ((e[y] = l), y in o && (o[y] = O))
                  : typeof l != `function` && Ri(e, y, l, a);
            }
          }
        }
      }
    }
  } finally {
    l && ve(!0);
  }
  return u;
}
function Bi(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
  nt(i, n, r, (n) => {
    var r = void 0,
      i = {},
      c = e.nodeName === Fi,
      l = !1;
    if (
      (Tn(() => {
        var u = t(...n.map(V)),
          d = zi(e, r, u, a, o, s);
        if (l && c) {
          var f = e;
          (`defaultValue` in u && Si(f, u.defaultValue),
            `value` in u && wi(f, u.value));
        }
        for (let e of Object.getOwnPropertySymbols(i)) u[e] || An(i[e]);
        for (let t of Object.getOwnPropertySymbols(u)) {
          var p = u[t];
          (t.description !== `@attach` ||
            (r && p === r[t]) ||
            (i[t] && An(i[t]), (i[t] = En(() => li(e, () => p)))),
            (d[t] = p));
        }
        r = d;
      }),
      c)
    ) {
      var u = e;
      bn(() => {
        var e = r;
        (`defaultValue` in e && Si(u, e.defaultValue),
          wi(u, e.value, !0),
          Ti(u));
      });
    }
    l = !0;
  });
}
function Vi(e) {
  return (e[E] ??= {
    [Ai]: e.nodeName.includes(`-`),
    [ji]: e.namespaceURI === pe,
  });
}
var Hi = new Map();
function Ui(e) {
  var t = e.getAttribute(`is`) || e.nodeName,
    n = Hi.get(t);
  if (n) return n;
  Hi.set(t, (n = new Set()));
  for (var r, i = e, a = Element.prototype; a !== i;) {
    for (var s in ((r = o(i)), r))
      r[s].set &&
        s !== `innerHTML` &&
        s !== `textContent` &&
        s !== `innerText` &&
        n.add(s);
    i = l(i);
  }
  return n;
}
function Wi(e, t) {
  return e === t || e?.[ie] === t;
}
function Gi(e = We(), t, n, r) {
  var i = N.r,
    a = B;
  return (
    bn(() => {
      var o, s;
      return (
        Sn(() => {
          ((o = s),
            (s = r?.() || []),
            ur(() => {
              Wi(n(...s), e) ||
                (t(e, ...s), o && Wi(n(...o), e) && t(null, ...o));
            }));
        }),
        () => {
          let r = a;
          for (; r !== i && r.parent !== null && r.parent.f & 33554432;)
            r = r.parent;
          let o = () => {
              s && Wi(n(...s), e) && t(null, ...s);
            },
            c = r.teardown;
          r.teardown = () => {
            (o(), c?.());
          };
        }
      );
    }),
    e
  );
}
var Ki = {
  get(e, t) {
    if (!e.exclude.has(t)) return e.props[t];
  },
  set(e, t) {
    return !1;
  },
  getOwnPropertyDescriptor(e, t) {
    if (!e.exclude.has(t) && t in e.props)
      return { enumerable: !0, configurable: !0, value: e.props[t] };
  },
  has(e, t) {
    return !e.exclude.has(t) && t in e.props;
  },
  ownKeys(e) {
    return Reflect.ownKeys(e.props).filter((t) => !e.exclude.has(t));
  },
};
function qi(e, t, n) {
  return new Proxy({ props: e, exclude: t }, Ki);
}
function Ji(e) {
  (N === null && Ee(`onMount`),
    _n(() => {
      let t = ur(e);
      if (typeof t == `function`) return t;
    }));
}
typeof window < `u` && ((window.__svelte ??= {}).v ??= new Set()).add(`5`);
var Yi = Symbol.for(`phosphor-svelte:ctx`);
function Xi() {
  return Ve(Yi) ? Be(Yi) : {};
}
var Zi = new Set([`$$slots`, `$$events`, `$$legacy`, `children`]),
  Qi = H(
    `<path d="M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z"></path>`,
  ),
  $i = H(
    `<path d="M112,56V200L40,128Z" opacity="0.2"></path><path d="M216,120H120V56a8,8,0,0,0-13.66-5.66l-72,72a8,8,0,0,0,0,11.32l72,72A8,8,0,0,0,120,200V136h96a8,8,0,0,0,0-16ZM104,180.69,51.31,128,104,75.31Z"></path>`,
    1,
  ),
  ea = H(
    `<path d="M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z"></path>`,
  ),
  ta = H(
    `<path d="M222,128a6,6,0,0,1-6,6H54.49l61.75,61.76a6,6,0,1,1-8.48,8.48l-72-72a6,6,0,0,1,0-8.48l72-72a6,6,0,0,1,8.48,8.48L54.49,122H216A6,6,0,0,1,222,128Z"></path>`,
  ),
  na = H(
    `<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>`,
  ),
  ra = H(
    `<path d="M220,128a4,4,0,0,1-4,4H49.66l65.17,65.17a4,4,0,0,1-5.66,5.66l-72-72a4,4,0,0,1,0-5.66l72-72a4,4,0,0,1,5.66,5.66L49.66,124H216A4,4,0,0,1,220,128Z"></path>`,
  ),
  ia = H(`<svg><!><rect width="256" height="256" fill="none"></rect><!></svg>`);
function aa(e, t) {
  He(t, !0);
  let n = Xi(),
    r = qi(t, Zi),
    i = lt(() => t.weight ?? n.weight ?? `regular`),
    a = lt(() => t.color ?? n.color ?? `currentColor`),
    o = lt(() => t.size ?? n.size ?? `1em`),
    s = lt(() => t.mirrored ?? n.mirrored ?? !1);
  function c(e) {
    let { weight: t, color: n, size: r, mirrored: i, ...a } = e;
    return a;
  }
  var l = ia();
  Bi(
    l,
    (e, t) => ({
      xmlns: `http://www.w3.org/2000/svg`,
      role: `img`,
      width: V(o),
      height: V(o),
      fill: V(a),
      transform: V(s) ? `scale(-1, 1)` : void 0,
      viewBox: `0 0 256 256`,
      ...e,
      ...t,
    }),
    [() => c(n), () => c(r)],
  );
  var u = L(l),
    d = (e) => {
      var n = Rr();
      (oi(rn(n), () => t.children), U(e, n));
    };
  Yr(u, (e) => {
    t.children && e(d);
  });
  var f = R(u, 2),
    p = (e) => {
      U(e, Qi());
    },
    m = (e) => {
      var t = $i();
      (be(), U(e, t));
    },
    h = (e) => {
      U(e, ea());
    },
    g = (e) => {
      U(e, ta());
    },
    _ = (e) => {
      U(e, na());
    },
    v = (e) => {
      U(e, ra());
    },
    y = (e) => {
      var t = Lr();
      ((t.nodeValue =
        (console.error(
          `Unsupported icon weight. Choose from "thin", "light", "regular", "bold", "fill", or "duotone".`,
        ),
        ``)),
        U(e, t));
    };
  (Yr(f, (e) => {
    V(i) === `bold`
      ? e(p)
      : V(i) === `duotone`
        ? e(m, 1)
        : V(i) === `fill`
          ? e(h, 2)
          : V(i) === `light`
            ? e(g, 3)
            : V(i) === `regular`
              ? e(_, 4)
              : V(i) === `thin`
                ? e(v, 5)
                : e(y, -1);
  }),
    M(l),
    U(e, l),
    Ue());
}
var oa = new Set([`$$slots`, `$$events`, `$$legacy`, `children`]),
  sa = H(
    `<path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>`,
  ),
  ca = H(
    `<path d="M216,128l-72,72V56Z" opacity="0.2"></path><path d="M221.66,122.34l-72-72A8,8,0,0,0,136,56v64H40a8,8,0,0,0,0,16h96v64a8,8,0,0,0,13.66,5.66l72-72A8,8,0,0,0,221.66,122.34ZM152,180.69V75.31L204.69,128Z"></path>`,
    1,
  ),
  la = H(
    `<path d="M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z"></path>`,
  ),
  ua = H(
    `<path d="M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z"></path>`,
  ),
  da = H(
    `<path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"></path>`,
  ),
  fa = H(
    `<path d="M218.83,130.83l-72,72a4,4,0,0,1-5.66-5.66L206.34,132H40a4,4,0,0,1,0-8H206.34L141.17,58.83a4,4,0,0,1,5.66-5.66l72,72A4,4,0,0,1,218.83,130.83Z"></path>`,
  ),
  pa = H(`<svg><!><rect width="256" height="256" fill="none"></rect><!></svg>`);
function ma(e, t) {
  He(t, !0);
  let n = Xi(),
    r = qi(t, oa),
    i = lt(() => t.weight ?? n.weight ?? `regular`),
    a = lt(() => t.color ?? n.color ?? `currentColor`),
    o = lt(() => t.size ?? n.size ?? `1em`),
    s = lt(() => t.mirrored ?? n.mirrored ?? !1);
  function c(e) {
    let { weight: t, color: n, size: r, mirrored: i, ...a } = e;
    return a;
  }
  var l = pa();
  Bi(
    l,
    (e, t) => ({
      xmlns: `http://www.w3.org/2000/svg`,
      role: `img`,
      width: V(o),
      height: V(o),
      fill: V(a),
      transform: V(s) ? `scale(-1, 1)` : void 0,
      viewBox: `0 0 256 256`,
      ...e,
      ...t,
    }),
    [() => c(n), () => c(r)],
  );
  var u = L(l),
    d = (e) => {
      var n = Rr();
      (oi(rn(n), () => t.children), U(e, n));
    };
  Yr(u, (e) => {
    t.children && e(d);
  });
  var f = R(u, 2),
    p = (e) => {
      U(e, sa());
    },
    m = (e) => {
      var t = ca();
      (be(), U(e, t));
    },
    h = (e) => {
      U(e, la());
    },
    g = (e) => {
      U(e, ua());
    },
    _ = (e) => {
      U(e, da());
    },
    v = (e) => {
      U(e, fa());
    },
    y = (e) => {
      var t = Lr();
      ((t.nodeValue =
        (console.error(
          `Unsupported icon weight. Choose from "thin", "light", "regular", "bold", "fill", or "duotone".`,
        ),
        ``)),
        U(e, t));
    };
  (Yr(f, (e) => {
    V(i) === `bold`
      ? e(p)
      : V(i) === `duotone`
        ? e(m, 1)
        : V(i) === `fill`
          ? e(h, 2)
          : V(i) === `light`
            ? e(g, 3)
            : V(i) === `regular`
              ? e(_, 4)
              : V(i) === `thin`
                ? e(v, 5)
                : e(y, -1);
  }),
    M(l),
    U(e, l),
    Ue());
}
var ha = new Set([`$$slots`, `$$events`, `$$legacy`, `children`]),
  ga = H(
    `<path d="M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z"></path>`,
  ),
  _a = H(
    `<path d="M192,64V168L88,64Z" opacity="0.2"></path><path d="M192,56H88a8,8,0,0,0-5.66,13.66L128.69,116,58.34,186.34a8,8,0,0,0,11.32,11.32L140,127.31l46.34,46.35A8,8,0,0,0,200,168V64A8,8,0,0,0,192,56Zm-8,92.69-38.34-38.34h0L107.31,72H184Z"></path>`,
    1,
  ),
  va = H(
    `<path d="M200,64V168a8,8,0,0,1-13.66,5.66L140,127.31,69.66,197.66a8,8,0,0,1-11.32-11.32L128.69,116,82.34,69.66A8,8,0,0,1,88,56H192A8,8,0,0,1,200,64Z"></path>`,
  ),
  ya = H(
    `<path d="M198,64V168a6,6,0,0,1-12,0V78.48L68.24,196.24a6,6,0,0,1-8.48-8.48L177.52,70H88a6,6,0,0,1,0-12H192A6,6,0,0,1,198,64Z"></path>`,
  ),
  ba = H(
    `<path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path>`,
  ),
  xa = H(
    `<path d="M196,64V168a4,4,0,0,1-8,0V73.66L66.83,194.83a4,4,0,0,1-5.66-5.66L182.34,68H88a4,4,0,0,1,0-8H192A4,4,0,0,1,196,64Z"></path>`,
  ),
  Sa = H(`<svg><!><rect width="256" height="256" fill="none"></rect><!></svg>`);
function Ca(e, t) {
  He(t, !0);
  let n = Xi(),
    r = qi(t, ha),
    i = lt(() => t.weight ?? n.weight ?? `regular`),
    a = lt(() => t.color ?? n.color ?? `currentColor`),
    o = lt(() => t.size ?? n.size ?? `1em`),
    s = lt(() => t.mirrored ?? n.mirrored ?? !1);
  function c(e) {
    let { weight: t, color: n, size: r, mirrored: i, ...a } = e;
    return a;
  }
  var l = Sa();
  Bi(
    l,
    (e, t) => ({
      xmlns: `http://www.w3.org/2000/svg`,
      role: `img`,
      width: V(o),
      height: V(o),
      fill: V(a),
      transform: V(s) ? `scale(-1, 1)` : void 0,
      viewBox: `0 0 256 256`,
      ...e,
      ...t,
    }),
    [() => c(n), () => c(r)],
  );
  var u = L(l),
    d = (e) => {
      var n = Rr();
      (oi(rn(n), () => t.children), U(e, n));
    };
  Yr(u, (e) => {
    t.children && e(d);
  });
  var f = R(u, 2),
    p = (e) => {
      U(e, ga());
    },
    m = (e) => {
      var t = _a();
      (be(), U(e, t));
    },
    h = (e) => {
      U(e, va());
    },
    g = (e) => {
      U(e, ya());
    },
    _ = (e) => {
      U(e, ba());
    },
    v = (e) => {
      U(e, xa());
    },
    y = (e) => {
      var t = Lr();
      ((t.nodeValue =
        (console.error(
          `Unsupported icon weight. Choose from "thin", "light", "regular", "bold", "fill", or "duotone".`,
        ),
        ``)),
        U(e, t));
    };
  (Yr(f, (e) => {
    V(i) === `bold`
      ? e(p)
      : V(i) === `duotone`
        ? e(m, 1)
        : V(i) === `fill`
          ? e(h, 2)
          : V(i) === `light`
            ? e(g, 3)
            : V(i) === `regular`
              ? e(_, 4)
              : V(i) === `thin`
                ? e(v, 5)
                : e(y, -1);
  }),
    M(l),
    U(e, l),
    Ue());
}
var wa = [
    {
      name: `多智能体协作`,
      code: `01 / ORCA`,
      cube: `cube3`,
      date: `我怎么用 AI 做品牌调研`,
    },
    {
      name: `原料工作台`,
      code: `02 / ARCHIVE`,
      cube: `cube1`,
      date: `我主导搭建，约 20 位同事用过`,
    },
    {
      name: `产品研究与交互可视化`,
      code: `03 / RESEARCH`,
      cube: `cube1`,
      date: `试查神经酰胺 NP 数据，再看珠光水`,
    },
    {
      name: `屁屁的 AI 工作室`,
      code: `04 / STUDIO`,
      cube: `cube3`,
      date: `我给小狗拍了 13 部 AI 短片`,
    },
    {
      name: `谦语千讯`,
      code: `05 / CHANNEL`,
      cube: `cube3`,
      date: `公司视频号的原料短片与运营数据`,
    },
    {
      name: `我的收集`,
      code: `06 / ATLAS`,
      cube: `cube1`,
      date: `509 张知识卡，6 个领域，329 条联系`,
    },
  ],
  Ta = [
    { name: `屁屁 · 动画` },
    { name: `关于我` },
    { name: `我的收集` },
    { name: `查看简历` },
  ],
  Ea = 0.2,
  Da = 0.62,
  Oa = 0.42 / wa.length,
  ka = wa.map((e, t) => Ea + (t + 0.5) * Oa),
  Aa = [0, ka[0], 0.96];
function ja(e) {
  return e < Ea
    ? (0.233 * e) / Ea
    : e > Da
      ? 0.575 + (0.425 * (e - Da)) / 0.38
      : 0.233 + (0.342 * (e - Ea)) / 0.42;
}
function Ma(e) {
  return Math.max(0, Math.min(wa.length - 1, Math.floor((e - Ea) / Oa)));
}
var Na = [
    [`车窗里的倒影`, `重庆日落`, `frames/pipi-muse-chongqing-2`],
    [`刷子涂出晚霞`, `云朵维修工`, `film/pipi-cloud-repair`],
    [`雪板向前滑`, `屁屁穿越游戏宇宙`, `frames/pipi-gameverse-v6-1`],
  ],
  Pa = {
    3: [
      `擦不掉的晚霞`,
      `车窗上的倒影举起一把刷子。屁屁在车里擦玻璃，倒影却把窗外的云一层层刷成了橙色。`,
    ],
    5: [
      `倒影先下了车`,
      `列车进了隧道，屁屁还坐在座位上。玻璃里的它却踩着雪板，沿着窗外的雪坡滑到了下一站。`,
    ],
    6: [
      `给天空换个颜色`,
      `屁屁踩着雪板从云顶滑下去，板尾拖着一把蘸满橙色的刷子。转一个弯，天边就多一抹晚霞。`,
    ],
    7: [
      `下一站，日落`,
      `车窗里，屁屁的倒影踩上雪板。它冲出窗框，在云上一路刷出晚霞。列车到站，倒影回到座位上，爪子还是橙色的。`,
    ],
  };
function Fa(e) {
  let t = 3;
  e.innerHTML = `<div class="splice-options" role="group" aria-label="多选两段或三段素材">${Na.map(
    ([e, t, n]) => `<button type="button">
 <img loading="lazy" alt="" width="512" height="288" src="gallery/${n}.webp">
 <span><b>${e}</b><small>${t}</small></span><i aria-hidden="true"></i></button>`,
  ).join(``)}</div>
 <div class="splice-output" aria-live="polite" aria-atomic="true"><h4></h4><div></div></div>`;
  let n = Array.from(e.querySelectorAll(`button`)),
    r = e.querySelector(`.splice-output`);
  function i(e) {
    ((t = e),
      n.forEach((e, n) =>
        e.setAttribute(`aria-pressed`, String(!!(t & (1 << n)))),
      ));
    let i = n.filter((e) => e.getAttribute(`aria-pressed`) === `true`).length,
      a = Pa[t];
    ((r.querySelector(`h4`).textContent =
      `已选 ${i} / 3　·　选题草稿${a ? `示例` : ``}`),
      (r.querySelector(`div`).innerHTML = a
        ? `<h3>${a[0]}</h3><p>${a[1]}</p>`
        : `<p>${i ? `再选一段素材，把两个想法合在一起。` : `选两段或三段素材，组合一份选题草稿。`}</p>`));
  }
  ((e.snapshot = () => t),
    (e.restore = i),
    n.forEach((e, n) => (e.onclick = () => i(t ^ (1 << n)))),
    i(t));
}
var Ia = {
    c: [`0%`, `0.1%`, `0.2%`, `0.5%`, `1%`, `2%`, `5%`],
    t: [`15分钟`, `1小时`, `3小时`, `24小时`, `7天`, `14天`, `28天`],
    m: [
      [
        `hydration`,
        `角质层水分含量`,
        [
          [46.45, 37.6, 24.7, 5.05, 2.52, 4.59, 4.82],
          [51.19, 40.22, 25.41, 15.75, 3.74, 5.58, 15.26],
          [52.73, 41.27, 27.23, 16.36, 10.66, 12.73, 21.34],
          [55.53, 44.13, 29.95, 19.58, 13.4, 18.96, 32.12],
          [60.04, 46.35, 33.37, 22.5, 19.57, 26.51, 36.32],
          [61.77, 52.05, 34.77, 26.15, 26.27, 34.25, 42.13],
          [64.12, 55.62, 36.15, 27.8, 29.74, 44.7, 47.99],
        ],
      ],
      [
        `tewl`,
        `TEWL`,
        [
          [-9.66, -15.54, -17.14, -7.31, -1.53, -3.66, -4.95],
          [-14.33, -16.79, -17.65, -6.21, -11.22, -13.62, -12.53],
          [-15.08, -17.57, -16.16, -9.8, -13.8, -14.68, -13.34],
          [-10.43, -14.79, -18.29, -11.69, -14.25, -16.11, -14.29],
          [-14.32, -16.03, -20.29, -14.78, -14.3, -16.41, -14.14],
          [-14.69, -20.11, -22.4, -11.99, -12.87, -21.64, -18.17],
          [-14.01, -20.75, -21.65, -12.28, -12.41, -19.59, -17.5],
        ],
      ],
      [
        `gloss`,
        `光泽度`,
        [
          [17.03, 8.67, 5.31, 3.09, 3.03, 4.25, 3.44],
          [18.18, 10.46, 5.73, 5, 6.45, 6.29, 8.37],
          [19.42, 11.83, 9.28, 8.46, 9.75, 10.39, 15.57],
          [20.79, 13, 10.06, 11.29, 12.01, 14.75, 17.52],
          [23.58, 16.63, 11.21, 14.41, 13.12, 20.08, 22.66],
          [25.4, 18.29, 13.11, 15.37, 14.29, 20.71, 23.15],
          [31.48, 20.84, 16.27, 17.19, 18.9, 21.36, 24.65],
        ],
      ],
      [
        `elasticity`,
        `弹性`,
        [
          [0.5, 0.54, 0.06, 0.23, -2.29, -3.41, -5.73],
          [2.68, 5.11, 5.07, 5.15, 10.89, 13.77, 16.14],
          [0.54, 4.38, 4.1, 0.78, 16.98, 21.47, 22.39],
          [2.75, 2.25, 2.52, 2.34, 18.2, 24.15, 26.58],
          [1.29, 1.58, 1.47, 3.32, 22.35, 28.29, 31.11],
          [2.8, 5.25, 4.7, 1.81, 28.25, 35.66, 36.21],
          [3.01, 2.49, 2.41, 3.04, 34.23, 42.49, 47.34],
        ],
      ],
      [
        `Lstar`,
        `亮度L*`,
        [
          [null, null, null, null, null, -0.27, -0.92],
          [null, null, null, null, null, 0.72, 1.91],
          [null, null, null, null, null, 3.34, 3.32],
          [null, null, null, null, null, 3.83, 4.34],
          [null, null, null, null, null, 3.16, 4.43],
          [null, null, null, null, null, 4.45, 4.43],
          [null, null, null, null, null, 3.63, 5.12],
        ],
      ],
      [
        `astar`,
        `红度a*`,
        [
          [null, null, null, null, null, 1.98, 2.96],
          [null, null, null, null, null, -1.88, -7.21],
          [null, null, null, null, null, -13.33, -12.99],
          [null, null, null, null, null, -11.04, -15.71],
          [null, null, null, null, null, -10.27, -16.4],
          [null, null, null, null, null, -18.96, -18.36],
          [null, null, null, null, null, -11, -17.78],
        ],
      ],
      [
        `ita`,
        `ITA°`,
        [
          [null, null, null, null, null, -1.15, -4.42],
          [null, null, null, null, null, 5.2, 8.56],
          [null, null, null, null, null, 10.27, 10.77],
          [null, null, null, null, null, 5.93, 8.2],
          [null, null, null, null, null, 6.97, 10.74],
          [null, null, null, null, null, 18.07, 18.01],
          [null, null, null, null, null, 18.8, 19.26],
        ],
      ],
      [
        `redAstar`,
        `红区a*`,
        [
          [0.9, 1.53, -1.98, -0.87, 2.98, 2.12, -0.37],
          [-0.37, -0.43, -2.9, -4.07, -3.8, -5.2, -7.27],
          [-1.66, -3.97, -5.85, -3.08, -10.59, -7.01, -12.61],
          [-4.86, -6.39, -4, -7.85, -9.76, -9.79, -10.84],
          [-4.62, -5.39, -6.87, -8.39, -8.66, -8.75, -12.18],
          [-6.89, -6.43, -5.78, -9.38, -8.67, -12.17, -14.99],
          [-3.75, -7.9, -9.18, -10.64, -12.09, -12.88, -17.11],
        ],
      ],
      [
        `redArea`,
        `红区面积占比`,
        [
          [0.93, 1.03, 1.28, 0.75, 1.35, 1.38, 1.38],
          [-0.49, -1.01, -0.57, -1.65, -1.47, -2.08, -2.33],
          [-4.19, -5.03, -5.86, -6.78, -9.09, -8.31, -8.83],
          [-8.92, -8.41, -9.09, -7, -11.23, -14.43, -13.61],
          [-9.85, -10.95, -10.9, -14.1, -14.08, -14.06, -15.1],
          [-13.3, -12.53, -11.37, -14.45, -14.58, -16.53, -16.06],
          [-14.84, -13.1, -12.77, -15.2, -17.11, -17.13, -18.07],
        ],
      ],
      [
        `cfArea`,
        `鱼尾纹面积`,
        [
          [2.17, 3.1, 2.69, 0.86, 2.02, 1.33, 2.43],
          [null, null, null, null, null, -2.38, -2.82],
          [-0.23, -0.18, -3.33, -6.1, -5.93, -6.64, -6.85],
          [-1.23, -2.11, -3.19, -5.86, -4.9, -8.52, -10.29],
          [-1.82, -3.51, -3.5, -6.66, -6.32, -9.95, -11.68],
          [-2.48, -5.55, -6.52, -8.53, -10.9, -12.23, -15.7],
          [-3.42, -6.39, -7.03, -9.6, -13.28, -13.44, -17.66],
        ],
      ],
      [
        `cfCount`,
        `鱼尾纹数量`,
        [
          [-5.82, -6.4, -4.16, -4.24, -8.65, -7.48, -5.32],
          [null, null, null, null, null, -7.38, -8.68],
          [-5.19, -8.59, -5.46, -9.4, -9.76, -13.16, -15.67],
          [-10.44, -11.18, -8.48, -10.2, -10.07, -15.48, -13.88],
          [-11.64, -11.75, -10.21, -11.31, -11.86, -16.36, -15.59],
          [-4.47, -8.07, -9.48, -9.25, -13.01, -15.75, -16.46],
          [-16.11, -12.8, -13.14, -13.37, -14.06, -17.14, -17.6],
        ],
      ],
      [
        `cfDepth`,
        `鱼尾纹深度`,
        [
          [null, null, null, null, -0.04, 1.61, 1.85],
          [null, null, null, null, null, -2.15, -5.76],
          [null, null, null, null, -6.62, -7.57, -7.99],
          [null, null, null, null, -4.45, -5.18, -6.54],
          [null, null, null, null, -4.9, -5.46, -7.11],
          [null, null, null, null, -5.54, -5.8, -4.64],
          [null, null, null, null, -6.87, -7.54, -8.28],
        ],
      ],
      [
        `cfVolume`,
        `鱼尾纹体积`,
        [
          [null, null, null, null, -2.95, -1.83, 0.29],
          [null, null, null, null, null, null, null],
          [null, null, null, null, -6.81, -8.7, -20],
          [null, null, null, null, -8.18, -7.38, -8.36],
          [null, null, null, null, -5.53, -7.38, -7.83],
          [null, null, null, null, -7.78, -11.94, -9.05],
          [null, null, null, null, -7, -8.55, -9.14],
        ],
      ],
      [
        `nlLength`,
        `法令纹长度`,
        [
          [null, null, null, null, null, -0.69, -3.06],
          [null, null, null, null, null, -1.46, -5.1],
          [null, null, null, null, null, -18.01, -22.9],
          [null, null, null, null, null, -12.41, -12.47],
          [null, null, null, null, null, -8.02, -11.91],
          [null, null, null, null, null, -11.13, -13.56],
          [null, null, null, null, null, -9.85, -13.69],
        ],
      ],
      [
        `fhLength`,
        `抬头纹长度`,
        [
          [null, null, null, null, null, -4.8, -5.34],
          [null, null, null, null, null, null, null],
          [null, null, null, null, null, -7.27, -21.85],
          [null, null, null, null, null, -0.38, -6.08],
          [null, null, null, null, null, -7.8, -11.42],
          [null, null, null, null, null, -7.88, -14.18],
          [null, null, null, null, null, -9.41, -13.16],
        ],
      ],
    ],
  },
  La = (e, t) => Array.from({ length: e }, (e, n) => t(n)).join(``),
  Ra = `<defs>
  <linearGradient id="plate" x1="0" y1="0" x2=".7" y2="1">
   <stop stop-color="#e6f7ff" stop-opacity=".84"/><stop offset=".15" stop-color="#b1dcf4" stop-opacity=".46"/>
   <stop offset=".4" stop-color="#4884a7" stop-opacity=".21"/><stop offset=".72" stop-color="#779ec1" stop-opacity=".42"/>
   <stop offset=".77" stop-color="#e6fcff" stop-opacity=".56"/><stop offset="1" stop-color="#548baf" stop-opacity=".33"/></linearGradient>
  <linearGradient id="veil" x1=".27" y1="0" x2=".67" y2="1">
   <stop stop-color="#d9f0ff" stop-opacity=".35"/><stop offset=".5" stop-color="#779dba" stop-opacity=".1"/><stop offset=".84" stop-color="#337ba4" stop-opacity=".12"/><stop offset="1" stop-color="#efffff" stop-opacity=".4"/></linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2=".23">
   <stop stop-color="#070e1b"/><stop offset=".008" stop-color="#afdaff"/><stop offset=".045" stop-color="#436a8e"/>
   <stop offset=".088" stop-color="#f2faff" stop-opacity=".79"/><stop offset=".17" stop-color="#b0d7ea" stop-opacity=".22"/><stop offset=".4" stop-color="#7094b6" stop-opacity=".06"/><stop offset=".65" stop-color="#74a7cb" stop-opacity=".23"/>
   <stop offset=".82" stop-color="currentColor" stop-opacity=".63"/><stop offset=".89" stop-color="#143352" stop-opacity=".6"/><stop offset=".98" stop-color="#f2ffff"/><stop offset="1" stop-color="#5c86b3"/></linearGradient>
  <linearGradient id="steel" x1="0" y1="0" x2=".94" y2=".35">
   <stop stop-color="#192a42"/><stop offset=".13" stop-color="#f1fcff"/><stop offset=".24" stop-color="#8199b3"/><stop offset=".4" stop-color="#273a58"/>
   <stop offset=".46" stop-color="#101e31"/><stop offset=".73" stop-color="#84a4bf"/><stop offset=".88" stop-color="white"/><stop offset="1" stop-color="#435672"/></linearGradient>
  <linearGradient id="edge" x1="0" y1=".25" x2="1" y2=".65">
   <stop stop-color="#f6fcff"/><stop offset=".24" stop-color="#719ec6"/><stop offset=".5" stop-color="#e9f6ff"/><stop offset=".8" stop-color="#536f8f"/><stop offset="1" stop-color="#d6efff"/></linearGradient>
  <linearGradient id="screen" x1=".1" y1="1" x2=".7" y2="0">
   <stop stop-color="#102a43" stop-opacity=".95"/><stop offset=".62" stop-color="#203959" stop-opacity=".9"/>
   <stop offset=".64" stop-color="#416381" stop-opacity=".96"/><stop offset="1" stop-color="#1a2e44"/></linearGradient>
  <linearGradient id="signal" x1=".5" y1="0" x2=".5" y2="1">
    <stop stop-color="currentColor" stop-opacity=".02"/><stop offset=".86" stop-color="currentColor" stop-opacity=".5"/><stop offset="1" stop-color="white" stop-opacity=".9"/></linearGradient>
  <linearGradient id="opal" x1=".1" y1=".6" x2=".9" y2=".2">
   <stop stop-color="#6f7b9e" stop-opacity=".5"/><stop offset=".2" stop-color="#edb6ed" stop-opacity=".76"/><stop offset=".42" stop-color="#b1f9fb"/><stop offset=".65" stop-color="#fff1d5"/><stop offset=".75" stop-color="#ecc8ff"/><stop offset="1" stop-color="#776eb7" stop-opacity=".8"/></linearGradient>
  <radialGradient id="halo">
    <stop stop-color="#fff"/><stop offset=".14" stop-color="currentColor" stop-opacity=".87"/><stop offset=".55" stop-color="currentColor" stop-opacity=".13"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
  <radialGradient id="marble" cx=".3" cy=".23" r=".78"><stop stop-color="white"/><stop offset=".11" stop-color="currentColor"/><stop offset=".47" stop-color="#6686a0"/>
    <stop offset=".74" stop-color="#193451"/><stop offset=".9" stop-color="#101934"/><stop offset="1" stop-color="currentColor"/></radialGradient>
</defs>`,
  W = (e, t = ``, n = ``) => `<g transform="${t}" ${n}>${e}</g>`,
  za = (e) => (e.startsWith(`%`) ? `url(#` + e.slice(1) + `)` : e);
function G(e, t = `none`, n = `%edge`, r = 0.9, i = ``) {
  return `<path d="${e}" fill="${za(t)}" stroke="${za(n)}" stroke-width="${r}" ${i}/>`;
}
var K = (e, t, n, r = `none`, i = `%edge`, a = 0.85, o = ``) =>
    `<circle cx="${e}" cy="${t}" r="${n}" fill="${za(r)}" stroke="${za(i)}" stroke-width="${a}" ${o}/>`,
  q = (e, t, n, r, i, a = `%veil`, o = `%edge`, s = 0.85) =>
    `<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="${i}" fill="${za(a)}" stroke="${za(o)}" stroke-width="${s}"/>`,
  J = (e, t = 0.85, n = `currentColor`, r = 1, i = ``) =>
    G(e, `none`, n, t, `opacity="${r}" ${i}`),
  Ba = (e, t, n, r, i = `%halo`, a = `none`, o = 1, s = 0.85) =>
    `<ellipse cx="${e}" cy="${t}" rx="${n}" ry="${r}" fill="${za(i)}" stroke="${za(a)}" stroke-width="${s}" opacity="${o}"/>`,
  Va = (e, t, n, r = 10, i = `currentColor`) =>
    `<text x="${e}" y="${t}" fill="${i}" font-size="${r}" text-anchor="middle">${n}</text>`,
  Ha = (e, t, n = 4) => K(e, t, n, `%marble`, `#b3dcff`, 0.6),
  Y = (e, t, n = 12) =>
    W(
      K(0, 0, n, `%halo`, `none`) +
        G(`M-12 0L-1 -.7L0 -9L1 -.7L11 0L1 .6L0 9L-.8 .5Z`, `#fff`, `none`),
      `translate(${e} ${t}) scale(${n / 14})`,
    ),
  Ua = (e, t, n = 17) =>
    Ba(e, t, n, n, `%halo`, `none`, 0.58) + K(e, t, 2, `white`, `none`),
  Wa = (e, t) => `translate(${e} ${t})`,
  Ga = (e, t = 110, n = 109, r = ``) =>
    W(e, Wa(t, n) + ` matrix(.86 -.39 .83 .405 0 0) ` + r),
  Ka = (e, t = 98, n = 74, r = `%plate`) =>
    Ga(q(-t / 2, -n / 2, t, n, 5, r), 110, e),
  X = (e, t = 110, n = 88) => W(e, Wa(t, n) + ` skewY(-13)`),
  Z = (e = 145, t = 89) =>
    Ba(110, e, t, 25, `%halo`, `none`, 0.25) +
    Ba(110, e, t * 0.9, 18, `none`, `currentColor`, 0.31, 0.67) +
    Ba(110, e, t, 20.5, `none`, `#b0e1ff`, 0.26, 0.5) +
    J(`M10 ${e}h14m172 0h14M110 ${e - 24}v7m0 35v7`, 0.7, `#ccdeef`, 0.56),
  qa = (e, t, n = 76) =>
    W(q(-n / 2, t - 9, n, 13, 1, `#0c1f31`, `#abdeff`, 0.6) + Va(0, t, e, 8.8)),
  Ja = (e, t, n, r) =>
    J(
      `M${e} ${t + 7}v-7h7m${n - 14} 0h7v7m0 ${r - 14}v7h-7m-${n - 14} 0h-7v-7`,
      1.65,
      `#f5fdff`,
    ),
  Ya = (e = ``) =>
    q(-41, -47, 82, 94, 3, `%screen`) +
    q(-37, -43, 74, 86, 2) +
    Ja(-37, -43, 74, 86) +
    (e ? qa(e, -25, 59) : J(`M-25 -26h29`, 3)) +
    [47, 51, 33, 43, 38, 51, 27]
      .map((e, t) =>
        J(
          `M-25 ${t * 6 - 9}h${e}`,
          t === 2 ? 2 : 1.15,
          t === 2 ? `currentColor` : `#d5e5f3`,
          t === 2 ? 1 : 0.72,
        ),
      )
      .join(``),
  Xa = (e = ``) =>
    X(
      W(q(-40, -48, 80, 96, 3, `%plate`), `translate(-25,-9) rotate(-10)`) +
        W(q(-40, -48, 80, 96, 3, `%plate`), `translate(-12,-5) rotate(-5)`) +
        Ya(e),
      122,
      86,
    ) + Y(158, 35);
function Za(e = `RAW`) {
  let t = Z() + Ka(129) + Ka(125, 98, 74, `%screen`) + Ka(117, 96, 72);
  return (
    (t += X(
      W(q(-44, -40, 90, 86, 3, `%plate`), `translate(-12,-8) rotate(-6)`) +
        Ya(e),
      121,
      77,
    )),
    (t +=
      G(`M40 89L96 117L179 78V105L97 145L40 116Z`, `%glass`) +
      G(`M40 89L96 117V145L40 116Z`, `%plate`)),
    t + J(`M99 122l77 -36`, 1.5, `#ecffff`) + Y(96, 117)
  );
}
var Qa = (e = 72, t = 63, n = 6) =>
    La(e, (r) =>
      W(
        J(
          `M0 ${-t}v${r % n ? 3 : 7}`,
          r % n ? 0.54 : 1.05,
          r % n ? `#b8d5ec` : `#fff`,
          r % n ? 0.56 : 1,
        ),
        `rotate(` + (360 * r) / e + `)`,
      ),
    ),
  $a = (e) => K(0, 0, e + 2, `%veil`) + K(0, 0, e - 3) + Qa(60, e - 5, 5);
function eo(e = `CHECK`) {
  return (
    Z() +
    X(Ya(e), 95, 86) +
    W(
      J(`M24 24l35 35`, 12, `%steel`) +
        J(`M30 27l28 28`, 1.4, `#fff`) +
        K(3, 4, 40, `#0c1c2bcf`, `%steel`, 5) +
        K(0, 0, 40, `%glass`, `%edge`, 3) +
        K(0, 0, 35, `%veil`, `currentColor`) +
        Qa(60, 33, 5) +
        J(`M-16 1l10 10L17 -13`, 3.4, `white`) +
        Y(-27, -29, 16),
      Wa(127, 82),
    )
  );
}
function to() {
  let e = Z() + Ka(124) + Ka(118, 98, 74, `%screen`),
    t = X(G(`M-66 -45H-27L-17 -35H51V41H-66Z`, `%plate`), 107, 77),
    n = X(
      q(-58, -37, 99, 58, 3, `%veil`) +
        q(-54, -33, 105, 62, 3, `%plate`) +
        qa(`INCI`, -17, 48),
      112,
      76,
    ),
    r = X(
      G(`M-64 43L-56 -12H-4L3 -20H65L54 43Z`, `%glass`) +
        J(`M-44 1h36M-44 6h23`, 1.4, `#e3f0ff`) +
        J(`M-44 27h73`, 0.8, `#d8edff`, 0.7) +
        Ha(36, 5, 6),
      113,
      78,
    );
  return e + t + n + r + Y(168, 46);
}
function no() {
  return (
    Z() +
    X(
      W(q(-49, -37, 98, 80, 3, `%plate`), `translate(-10,-21)`) +
        q(-53, -42, 106, 84, 3, `%screen`) +
        q(-48, -37, 96, 74, 2) +
        La(3, (e) =>
          W(
            K(0, 0, 7.5, `%marble`, `currentColor`) +
              J(`M-3 0l2 3 5 -6`, 1.45, `white`) +
              J(`M15 -3h47m-47 6h26`, 1.65, `#e1f3ff`, 0.86),
            Wa(-32, e * 20 - 20),
          ),
        ) +
        Ja(-48, -37, 96, 74),
      110,
      88,
    ) +
    Y(153, 41)
  );
}
function ro() {
  return (
    Z() +
    Ka(129, 94, 68) +
    Ka(122, 94, 68) +
    Ka(114, 94, 68, `%screen`) +
    G(`M39 69v47l55 27V96Z`, `%plate`) +
    G(`M94 96v47l86 -40V56Z`, `%glass`) +
    G(`M39 69l86 -40 55 27 -86 40Z`, `%plate`) +
    G(`M70 54l12 -5 55 26v48l-12 6V81Z`, `%steel`) +
    J(`M40 75l54 28 85 -40M94 101v39`, 1.1, `#d3efff`) +
    W(
      La(12, (e) =>
        J(`M` + e * 1.85 + ` 0v14`, e % 3 ? 0.8 : 1.45, `#f3faff`, 0.87),
      ),
      `translate(144 86) skewY(-25)`,
    ) +
    Y(95, 96, 18)
  );
}
function io(e) {
  let t =
    e === 1
      ? J(`M-52 22L-21 -11L-11 -3L0 -10L24 12L40 -3L52 6`, 1.7) +
        K(32, -16, 8, `%marble`) +
        J(`M-49 33h29m-29 -45h17m-17 4h10`, 1.6, `white`)
      : G(
          `M-46 26V-9h9v35m7 0v-45h9v45m7 0v-27h9v27m7 0v-42h9v42m7 0v-33h9v33m7 0v-21h9v21`,
          `%signal`,
          `currentColor`,
          0.65,
        ) +
        J(`M-46 -12 L-26 -24 L-10 -8 L6 -22 L22 -14 L39 -1`, 1.35, `white`) +
        Ua(6, -22, 11);
  return (
    Z() +
    X(
      q(-73, -56, 129, 91, 4, `%veil`) +
        q(-64, -45, 128, 90, 3, `%screen`) +
        q(-59, -40, 118, 80, 2, `%veil`) +
        Ja(-59, -40, 118, 80) +
        La(3, (e) => J(`M-52 ` + (e * 16 - 18) + `h104`, 0.6, `#fff`, 0.25)) +
        t,
      112,
      89,
    ) +
    Y(170, 34)
  );
}
var ao = (e) =>
  J(
    `M-39 -11h23M-39 -6h23M-39 0h23M16 -11h23M16 -6h23M16 0h23`,
    1.2,
    `white`,
    0.74,
  ) + Va(0, 20, e);
function oo() {
  return (
    Z() +
    W(
      q(-51, -40, 102, 80, 4, `%plate`) + qa(`A`, -18, 26) + ao(``),
      `translate(83 73) rotate(-13)`,
    ) +
    X(
      q(-51, -40, 102, 80, 4, `%screen`) +
        qa(`B`, -18, 26) +
        ao(``) +
        J(`M-19 15l10 9 25 -17`, 2.6, `currentColor`),
      138,
      97,
    ) +
    Y(184, 48)
  );
}
function so(e = `285`) {
  let t = X(
    W(q(-43, -50, 86, 100, 4, `%plate`), `translate(-14,-7) rotate(-9)`) +
      q(-43, -50, 86, 100, 4, `%screen`) +
      Ja(-38, -45, 76, 90) +
      Va(0, 4, e, 28, `white`) +
      J(`M-27 19H27M-27 25H8M-27 31H17`, 1, `#c3e8ff`) +
      J(`M-23 -28h46`, 1.9),
    120,
    86,
  );
  return Z() + t + Y(157, 34);
}
var co = (e, t = 117, n = 66) =>
    `<image href="${e}" x="${-t / 2}" y="${-n / 2}" height="${n}" width="${t}" preserveAspectRatio="xMidYMid slice"/>`,
  lo = (e, t, n = 116, r = 64) =>
    co(`gallery/frames/pipi-` + e + `-` + t + `.webp`, n, r),
  uo = (e = -57, t = 14) =>
    La(
      t,
      (t) =>
        q(e + t * 8.5, -42, 4.3, 3.6, 1, `#c0d9ea`, `none`) +
        q(e + t * 8.5, 38, 4.3, 3.6, 1, `#c0d9ea`, `none`),
    );
function fo(e, t, n = 0) {
  let r =
    q(-64, -46, 128, 92, 4, `%screen`) +
    uo() +
    e +
    Ja(-58, -32, 116, 64) +
    J(`M-57 -32h114M-57 32h114`, 0.75, `#f1faff`, 0.65);
  return (
    Z() +
    W(
      W(q(-68, -48, 136, 96, 2, `%veil`), `translate(-11,-7) rotate(-8)`) + r,
      `translate(114 86) skewY(` + (n ? 10 : -11) + `)`,
    ) +
    X(qa(t, 0, 67), 138, 130) +
    Y(172, n ? 65 : 43)
  );
}
function po() {
  let e = (e) => lo(`muse-chongqing`, e, 43, 28);
  return (
    Z() +
    X(
      q(-73, -48, 146, 97, 4, `%screen`) +
        q(-69, -42, 138, 84, 2, `%veil`) +
        La(3, (t) => W(e(t), Wa(-45 + 45 * t, -15))) +
        J(`M-63 11h126M-63 31h126`, 0.8, `#ccf5ff`, 0.65) +
        La(32, (e) =>
          J(`M${-62 + 4 * e} 12v${e % 4 ? 3 : 6}`, 0.68, `#fff`, 0.65),
        ) +
        q(-60, 21, 42, 6, 1, `%plate`) +
        q(-16, 21, 50, 6, 1, `%signal`, `currentColor`) +
        q(36, 21, 24, 6, 1, `%plate`) +
        G(`M-7 -42h14l-7 8Z`, `currentColor`) +
        J(`M0 -35V39`, 2, `white`) +
        Ua(0, 20, 12),
      110,
      85,
    )
  );
}
function mo() {
  return (
    Z() +
    X(
      W(
        q(-63, -41, 126, 82, 4, `%plate`) + qa(`V07`, -31, 35),
        `translate(-15,-16)`,
      ) +
        q(-62, -43, 124, 86, 3, `%screen`) +
        lo(`sweeper-v07`, 1, 49, 73) +
        J(`M-54 29h108`, 2.2, `white`, 0.75) +
        Ua(13, 29, 14) +
        qa(`V4`, -17, 34),
      119,
      93,
    ) +
    Y(177, 39)
  );
}
function ho(e) {
  let t = e ? 39 : 54;
  return (
    Z() +
    X(
      q(-37, -t - 5, 74, 2 * t + 10, 6, `%plate`) +
        lo(`sweeper-v07`, 1, 63, 2 * t) +
        Ja(-33, -t - 2, 66, 2 * t + 4) +
        (e ? J(`M-29 54H18M-29 61H4`, 1.4, `#e9f7ff`) : ``) +
        Ua(29, -t, 11),
      110,
      e ? 74 : 81,
    ) +
    Y(151, 37)
  );
}
function go() {
  let e = La(3, (e) =>
    W(
      q(-31, -15, 13, 14, 1, `%plate`) +
        J(`M-28 -12h7m-7 3h5M-11 -12h27m-27 6h19`, 1.1, `#d9f4ff`, 0.85) +
        K(42, -8, 3.5, `%signal`, `currentColor`, 0.9),
      Wa(0, e * 17),
    ),
  );
  return (
    Z() +
    Ka(142, 73, 27, `%steel`) +
    X(
      G(`M-12 36H9L16 64H-16Z`, `%steel`) +
        q(-70, -50, 140, 98, 5, `%plate`) +
        q(-65, -45, 130, 86, 3, `%screen`) +
        q(-60, -42, 23, 79, 2, `%glass`) +
        La(4, (e) => J(`M-55 ` + (-32 + e * 8) + `h13`, 1.1, `#d9f4ff`, 0.88)) +
        q(-30, -34, 79, 10, 2, `%veil`) +
        K(40, -29, 2, `none`, `white`) +
        e +
        Ja(-64, -44, 128, 84),
      110,
      79,
    ) +
    Y(176, 21)
  );
}
function _o() {
  return (
    Z() +
    X(
      q(-35, -53, 70, 106, 6, `%plate`) +
        lo(`sweeper-v07`, 1, 55, 92) +
        Ja(-29, -47, 58, 94),
      82,
      79,
    ) +
    X(
      q(-36, -46, 72, 93, 6, `%screen`) +
        lo(`sweeper-v07`, 1, 59, 78) +
        Ja(-30, -40, 60, 80),
      145,
      95,
    ) +
    Y(173, 48)
  );
}
function vo() {
  let e = (e, t, n) =>
    W(
      K(0, 0, 41, `%steel`) +
        K(0, 0, 37, `%screen`, `#e2f2ff`, 0.9) +
        K(0, 0, 34, `%plate`) +
        La(6, (e) =>
          W(K(0, -21, 8.4, `#0c1a2c`, `%edge`, 0.9), `rotate(` + 60 * e + `)`),
        ) +
        Ha(0, 0, 6) +
        K(0, 0, 4, `#0c2137`),
      Wa(e, t) + ` scale(` + n + `)`,
    );
  return (
    Z() +
    W(
      e(2, -27, 0.86) +
        e(-58, -29, 0.59) +
        q(-62, 7, 97, 55, 4, `%glass`) +
        q(-55, 14, 83, 41, 4, `%screen`) +
        Va(-13, 39, `13`, 17) +
        G(`M35 23h14l19 -12v38L49 37H35Z`, `%steel`) +
        Ba(69, 30, 6, 20, `%glass`, `white`) +
        G(`M69 14L103 -4V68L69 46Z`, `%veil`, `none`) +
        Ua(70, 30, 18),
      `translate(104 83) skewY(-8)`,
    )
  );
}
function yo() {
  let e = La(7, (e) =>
    W(
      G(`M-40 18L-32 -30L-6 -14L-13 1Z`, `%plate`, `%edge`, 0.65),
      `rotate(` + (360 * e) / 7 + `)`,
    ),
  );
  return (
    Z() +
    X(
      $a(61) +
        K(0, 0, 45, `%screen`, `%steel`, 3) +
        e +
        K(0, 0, 15, `%marble`) +
        Y(-5, -7),
      110,
      84,
    )
  );
}
function bo() {
  return (
    Z() +
    X(
      G(`M-60 43V0A60 60 0 0 1 60 0V43H46V0A46 46 0 0 0 -46 0V43Z`, `%glass`) +
        G(
          `M-38 43V-3A38 38 0 0 1 38 -3V43H31V-3A31 31 0 0 0 -31 -3V43Z`,
          `%plate`,
        ) +
        J(`M-50 43L-17 18H17L50 43M-60 44H60`, 1.6, `currentColor`) +
        Ua(0, 4, 28) +
        Ha(0, 10, 5),
      110,
      88,
    )
  );
}
var xo = (e, t, n, r, i) =>
  Wa(
    e + Math.cos((n / r) * Math.PI * 2) * i,
    t + Math.sin((n / r) * Math.PI * 2) * i,
  );
function So(e, t, n, r = !1) {
  return W(
    G(
      `M-16 -44Q-25 -39 -25 -31V41C-25 52 25 52 25 41V-31Q25 -39 16 -44Z`,
      `%glass`,
    ) +
      G(`M-23 -25Q0 -19 23 -25V39Q-1 49 -23 39Z`, `%plate`, `none`) +
      Ba(0, -25, 23, 3, `%opal`, `%edge`) +
      Ba(0, 42, 24, 6, `%glass`, `%edge`) +
      J(
        `M-21 29C-15 2 32 23 8 5S-20 -8 -4 -17L16 -26`,
        r ? 4 : 7,
        `%opal`,
        0.87,
        r ? `stroke-dasharray="2 4"` : ``,
      ) +
      J(`M-18 -32V37M20 -28V39`, 1.1, `white`) +
      q(-20, -61, 40, 17, 3, `%steel`) +
      Ba(0, -60, 19, 3, `%steel`, `%edge`) +
      Y(8, 6, 14),
    Wa(e, t) + ` scale(` + n + `)`,
  );
}
function Co() {
  return (
    Z() +
    So(76, 77, 0.87) +
    So(133, 90, 1.02, !0) +
    J(`M36 129Q104 169 187 130`, 1.2, `#deebff`, 0.72) +
    Ua(159, 141, 14)
  );
}
function wo() {
  return (
    Z() +
    X(Ya(`A`), 86, 77) +
    X(Ya(`B`), 138, 94) +
    W(
      K(0, 0, 13, `#102037`) + J(`M-7 -4h14m-13 8h13m-10 5l9 -18`, 1.7, `#fff`),
      Wa(111, 114),
    ) +
    Y(169, 37)
  );
}
function To() {
  return (
    Z() +
    Ka(119, 82, 66) +
    Ka(115, 82, 66, `%screen`) +
    Ba(110, 116, 49, 23, `%veil`, `%edge`) +
    Ba(110, 112, 49, 23, `%glass`, `%edge`) +
    Ba(110, 112, 41, 16, `%veil`, `currentColor`) +
    W(
      q(-10, -71, 20, 28, 9, `%steel`) +
        q(-14, -48, 28, 14, 4, `%steel`) +
        G(`M-7 -33H7V-6L2 9H-2L-7 -6Z`, `%glass`) +
        J(`M-1 -31V-2M2 -24h4m-4 6h4m-4 6h4`, 1.25, `white`),
      `translate(112 71) rotate(39)`,
    ) +
    G(`M106 87Q90 103 106 105Q122 103 106 87Z`, `%opal`, `white`) +
    Ua(102, 99, 12)
  );
}
function Eo() {
  return (
    Z() +
    X(
      W(
        $a(62) +
          Ba(0, 0, 45, 45, `%glass`, `%edge`) +
          J(
            `M-34 26C-8 8 43 20 9 3S-32 -6 -22 -21Q-18 -28 22 -36`,
            6,
            `%opal`,
          ) +
          J(`M-68 0h23m90 0h23M0 -68v21M0 45v21`, 1, `white`) +
          La(15, (e) => W(Ha(0, 0, 1.95), xo(0, 0, e, 15, 24 + (e % 3) * 7))) +
          Y(9, 2),
        `rotate(-15)`,
      ),
      110,
      86,
    )
  );
}
function Do() {
  return (
    Z() +
    X(
      W(Ya(`SOURCE`), `translate(-15 -4) rotate(-9)`) +
        q(-20, -38, 66, 88, 2, `%screen`) +
        J(
          `M-10 -8h48m-48 6h43m-43 6h52M-10 15h28m-28 6h37m-37 6h27`,
          1.2,
          `#dff5ff`,
          0.72,
        ) +
        G(`M17 -46H36V-8L26 -17L17 -8Z`, `%signal`, `currentColor`) +
        J(`M-9 5h36`, 3.6, `currentColor`, 0.73),
      111,
      85,
    ) +
    Y(131, 36)
  );
}
function Oo() {
  return (
    Z() +
    W(
      $a(59) +
        K(0, 0, 40, `%glass`) +
        J(`M-16 0H16M0 -16V16`, 1, `white`) +
        La(3, (e) =>
          W(
            Ha(0, -30, 5) + J(`M0 -24v12`, 1, `currentColor`),
            `rotate(` + (90 + e * 120) + `)`,
          ),
        ) +
        Ua(0, 0, 16),
      Wa(105, 80),
    ) +
    W(qa(`11 / 17`, 0, 68), Wa(147, 128))
  );
}
var ko = {
  terminal: go,
  inbox: () => Za(),
  find: () => eo(`SOURCE`),
  test: () => eo(`CHECK`),
  verify: no,
  archive: to,
  send: ro,
  request: () => Z() + Xa(`BRIEF`),
  layout: () => io(1),
  chart: () => io(2),
  pair: oo,
  highlights: () => fo(lo(`muse-chongqing`, 0), `IN / OUT`),
  timeline: po,
  review: mo,
  screens: _o,
  vertical: () => ho(!1),
  cover: () => ho(!0),
  bottles: Co,
  reference: wo,
  pipette: To,
  sample: Eo,
  lens: yo,
  arch: bo,
  action: () =>
    fo(
      W(lo(`sweeper-v07`, 0, 37, 64), Wa(-39, 0)) +
        lo(`sweeper-v07`, 1, 37, 64) +
        W(lo(`sweeper-v07`, 2, 37, 64), Wa(39, 0)),
      `IMPACT`,
    ),
  scene: () => fo(lo(`gameverse-v6`, 1), `3D`, 1),
  reels: vo,
  paper: Do,
  method: () => so(`A/B`),
  note: () => so(),
  proposal: () => fo(co(`gallery/research/17.png`), `HPR`),
  recall: Oo,
};
function Ao(e, t) {
  return `<svg class="instrument" viewBox="0 0 220 178" aria-hidden="true" focusable="false">${Ra}${ko[e]()}</svg>`.replace(
    /(id="|url\(#)([A-Za-z]+)/g,
    `$1` + t + `-$2`,
  );
}
var jo = {
    ideas: {
      title: `同一张产品图，两版封面`,
      parallel: !0,
      steps: [
        [
          `request`,
          `约定画幅`,
          `同一张产品图、同一个主题，先写清给谁看、用多大画幅。`,
        ],
        [`layout`, `Codex`, `排第一版，标出读者第一眼会看到什么。`],
        [`chart`, `Antigravity`, `用同一份材料另排一版，自己定图文位置。`],
        [
          `pair`,
          `我来取舍`,
          `把两版缩到同样大小，先看能不能一眼认出原料名和产品。`,
        ],
      ],
      feedback: `留下选中的构图，标出需要换图或改字的位置。`,
    },
    batch: {
      title: `几百份文件，哪些得我亲自看？`,
      steps: [
        [`inbox`, `收好原件`, `我先约定文件范围和归档规则，留下批次清单。`],
        [
          `test`,
          `批量预检`,
          `按清单检查文件有没有漏，找出重名和归属存疑的文件。`,
        ],
        [`verify`, `取件复验`, `用新版本的取件清单，逐条检查链接和附件。`],
        [
          `archive`,
          `更新关联`,
          `通过复验的文件才交给员工端，旧版仍能按批次查。`,
        ],
      ],
      feedback: `遇到归属不明的文件，先由我确认，再继续。`,
    },
    distribution: {
      title: `我在本机改版，同事照常取件`,
      steps: [
        [
          `inbox`,
          `资料整理端`,
          `批量清洗、去重、核对归属，再把资料同步到公盘和本机测试版。`,
        ],
        [
          `archive`,
          `共享公盘`,
          `同事照常从文件夹取件。新增和改过的文件回到整理端。`,
        ],
        [
          `layout`,
          `本机测试`,
          `我在本机改进检索和页面，验证通过后再更新员工端。`,
        ],
        [
          `terminal`,
          `员工端`,
          `我用一台闲置电脑搭起员工端。同事在这里检索、打包，缺件就反馈给整理端。`,
        ],
      ],
    },
    materials: {
      title: `一份说明书如何换版`,
      hint: `两端之间传递什么`,
      steps: [
        [
          `inbox`,
          `收件`,
          `同事在员工端提交资料和说明，一起送到整理端。`,
        ],
        [
          `test`,
          `核对归属`,
          `整理端按批次清洗文件。同名产品有多个型号时，先由人核对。`,
        ],
        [
          `archive`,
          `关联产品`,
          `按产品记录文件版本。业务备注跟着产品，换版时不用重写。`,
        ],
        [
          `send`,
          `复验后回投`,
          `核对链接和附件后，员工端就能打包现行版。旧版仍可回查。`,
        ],
      ],
      feedback: `发现缺件，员工端把产品和缺件说明送回收件处。`,
    },
    studio: {
      title: `同一部短片，两份发布排期`,
      parallel: !0,
      steps: [
        [`review`, `定版与排期`, `我选好成片，指定平台和发布时间，再交给运营 Bot。`],
        [
          `vertical`,
          `抖音`,
          `按抖音排期上传成片，配上封面、标题和话题，发布后核对作品页。`,
        ],
        [
          `cover`,
          `小红书`,
          `同一条片子单独配封面和笔记正文，按小红书的排期发布。`,
        ],
        [
          `chart`,
          `运营看板`,
          `看板按平台分别记录作品链接、上线时间和发布状态。`,
        ],
      ],
      feedback: `下次排期，先从看板查这部作品在哪个平台发过。`,
    },
    pearl: {
      title: `26 组配方，分开看亮度和析出`,
      steps: [
        [
          `bottles`,
          `整理配方`,
          `我把技术部的打样记录按原料排齐，标出每一组改了什么，找出条件接近的几组。`,
        ],
        [
          `reference`,
          `分项打分`,
          `在同一光位给珠光亮度打分，再单独看瓶底和瓶壁。亮度再高，也抵不了明显析出。`,
        ],
        [
          `pipette`,
          `比较原料影响`,
          `两种脂肪酸同时变化时，先看组合的影响，再找能单独比较的配方。`,
        ],
        [
          `sample`,
          `建议下一轮打样`,
          `保留有亮度、析出少的组合。围绕这组配方补几档用量，再看两项评分怎么变。`,
        ],
      ],
      feedback: `把新样的分数填回原表，和上一轮放在一起比较。`,
    },
    cinema: {
      title: `我怎么给一个镜头选工具`,
      hint: `我按镜头最难的地方来选工具。`,
      parallel: !0,
      steps: [
        [
          `lens`,
          `导演 Skill`,
          `写清角色为什么动、视线落在哪儿、哪一拍要停。再挑这个镜头需要的参照。`,
        ],
        [
          `arch`,
          `即梦　／　接戏`,
          `写清上一镜结束时，屁屁站在哪儿、朝哪边走。`,
        ],
        [
          `action`,
          `可灵　／　动作`,
          `对照撞击前后几帧，检查身体被弹开的方向。`,
        ],
        [
          `scene`,
          `Vibe Coding　／　运镜`,
          `调过门前后的位置和速度，让奔跑接上滑行。`,
        ],
        [`reels`, `连播检查`, `静音连看前后两镜，检查视线和动作能不能接上。`],
      ],
      feedback: `换机位时，先看上一镜结束在哪一帧。`,
    },
    atlas: {
      title: `从参考片到《重庆日落》`,
      hint: `参考片、创作卡、选片台和成片记录`,
      steps: [
        [
          `highlights`,
          `收藏片段`,
          `我标出原片里打动我的那几秒，留好出处，方便以后回看前后两镜。`,
        ],
        [
          `method`,
          `拆成创作卡`,
          `比如看到车窗里的倒影，我会记下车内外谁更亮，观众先看到哪一层。`,
        ],
        [
          `timeline`,
          `放进选片台`,
          `选片时我会同时挑几段素材，把适合的动作、光线或场景拼成一个新选题。`,
        ],
        [
          `reels`,
          `对照成片复盘`,
          `回看《重庆日落》，我会留意窗外刚亮起来时，玻璃上还能不能看清屁屁。`,
        ],
      ],
      feedback: `我把试过的拍法和效果补回卡片，下次选片时一起看。`,
    },
  },
  Mo = {
    ideas: `封面比稿`,
    batch: `文件核对`,
    distribution: `资料分发与回流`,
    materials: `资料换版`,
    studio: `双平台发布`,
    pearl: `配方评价`,
    cinema: `镜头调度`,
    atlas: `自媒体工作台与知识库`,
  },
  No = {
    ideas: `01`,
    batch: `01`,
    distribution: `02.A`,
    materials: `02.B`,
    studio: `04.B`,
    pearl: `03`,
    cinema: `04.A`,
    atlas: `06`,
  };
function Po(e, t, n, r, i) {
  let a = i === `distribution` ? t.replace(/^(\d{4})　/, `<bdi>$1</bdi> `) : t;
  return `<li><div class="proof-object">${Ao(e, i + `-` + r)}</div><div><h4>${a}</h4><p>${n}</p></div></li>`;
}
function Fo(e) {
  let { parallel: t, steps: n, feedback: r } = jo[e];
  return `<div class="plan-sheet${t ? ` fork` : ``}" data-channel="${e}">
 <svg class="plan-trails" aria-hidden="true" focusable="false"></svg>
 <ol role="list">${n.map((t, n) => Po(...t, n, e)).join(``)}</ol>
 ${e === `distribution` ? `<div class="revisit transfer-legend"><span>资料与版本</span><span>同事的操作回流</span></div>` : `<div class="revisit"><span>` + r + `</span></div>`}</div>`;
}
function Io(e) {
  let t = e === `ideas`,
    n = t
      ? `<div class="route-select" aria-label="比较两种分工" role="group">${[`ideas`, `batch`].map((e, t) => `<button type="button" aria-pressed="${t === 0}" data-path="${e}">${Mo[e]}</button>`).join(``)}</div>`
      : ``;
  return `<section class="drawing-board" data-plan="${e}" ${e === `distribution` ? `data-part="modules"` : ``} aria-labelledby="caption-${e}">
 <header><div><small>FIG. ${No[e]} <i></i> ${t ? `任务分工` : Mo[e]}</small>
 <h3 id="caption-${e}">${jo[e].title}</h3></div>${n}</header>
 <div class="plan-pages" ${t ? `aria-live="polite"` : ``}>${Fo(e)}</div></section>`;
}
var Q = (e, t) => [Math.round(e), Math.round(t)].join(` `),
  Lo = (
    e,
    t,
    n = !1,
    r = ``,
  ) => `<g class="${n ? `afterthought` : `take`}" style="--delay:${t}s">
 <path d="${e}" class="trail"/><path d="${e}" class="signal" pathLength="100"/>
 ${r ? `<path class="tip" d="${r}"/>` : ``}</g>`;
function Ro(e) {
  let t = e.querySelector(`.plan-sheet`),
    n = t.querySelector(`.plan-trails`),
    { x: r, y: i, width: a, height: o } = t.getBoundingClientRect();
  if (!a || !o) return;
  let s = (e) => {
      let t = e.getBoundingClientRect();
      return {
        x: t.x - r + t.width / 2,
        y: t.y - i + t.height / 2,
        w: t.width,
        h: t.height,
      };
    },
    [c, ...l] = Array.from(t.querySelectorAll(`.instrument`), s),
    u = l.pop(),
    d = s(t.querySelector(`.revisit span`)),
    f = t.offsetWidth < 716,
    p = t.classList.contains(`fork`);
  n.setAttribute(`viewBox`, `0 0 ${a} ${o}`);
  let m = [],
    h = Q,
    g = (e, t, n = 0) =>
      `<path class="tip" transform="translate(${e} ${t}) rotate(${n})" d="M-4 -3L1 0L-4 3"/>`;
  function _(e, t, n, r, i, a = !1) {
    let o = (e + n) / 2,
      s = (t + r) / 2,
      c =
        `M` +
        h(e, t) +
        ` C` +
        (a
          ? [h(e, s), h(n, s)]
          : [h(o + 0.16 * (n - e), t), h(o - 0.16 * (n - e), r)]
        ).join(` `) +
        ` ` +
        h(n, r);
    (m.push(Lo(c, i)),
      Math.hypot(n - e, r - t) > 19 && m.push(g(n, r, a ? 90 : 0)));
  }
  if (t.dataset.channel === `distribution`) {
    let [e, t] = l,
      r = c,
      i = u,
      o = (e) => e.x + e.w * 0.405,
      s = (e) => e.x - e.w * 0.405,
      p = (e) => e.y - e.h * 0.435,
      h = (e) => e.y + e.h * 0.43,
      v = (e, t, n, r, i) => m.push(Lo(e, i, !0) + g(t, n, r));
    if (f) {
      (_(r.x, h(r), e.x, p(e), 0, !0), _(t.x, h(t), i.x, p(i), 1.28, !0));
      let n = (e, t, n, i, a) => {
        let c = n ? s : o,
          l = n ? 3 : o(r) + Math.max(11, r.w * 0.15),
          u = n ? 6 : -6,
          d = t.y > e.y ? 7 : -7,
          f =
            `M` +
            Q(c(e), e.y) +
            `H` +
            (l + u) +
            `Q` +
            Q(l, e.y) +
            ` ` +
            Q(l, e.y + d) +
            `V` +
            (t.y - d) +
            `Q` +
            Q(l, t.y) +
            ` ` +
            Q(l + u, t.y) +
            `H` +
            c(t);
        m.push(Lo(f, a, i) + g(c(t), t.y, n ? 0 : 180));
      };
      (n(r, t, !0, !1, 0.1), n(e, r, !1, !0, 1.45));
      let a = o(r) + Math.max(23, r.w * 0.27);
      v(
        `M` +
          Q(o(i), i.y) +
          `H` +
          (a - 7) +
          `Q` +
          Q(a, i.y) +
          ` ` +
          Q(a, i.y - 7) +
          ` V` +
          (r.y - 11) +
          `Q` +
          Q(a, r.y - 19) +
          ` ` +
          Q(a - 7, r.y - 19) +
          `H` +
          o(r),
        o(r),
        r.y - 19,
        180,
        2.62,
      );
    } else {
      (_(o(r), r.y - 11, s(e), e.y, 0.06),
        _(o(r), r.y + 11, s(t), t.y, 0.14),
        _(o(t), t.y, s(i), i.y, 1.33));
      let n = Math.max(1, p(e) - 16);
      v(
        `M` +
          Q(e.x, p(e)) +
          `V` +
          (n + 8) +
          `Q` +
          Q(e.x, n) +
          ` ` +
          Q(e.x - 12, n) +
          ` H` +
          (r.x + 14) +
          `Q` +
          Q(r.x, n) +
          ` ` +
          Q(r.x, n + 14) +
          ` V` +
          p(r),
        r.x,
        p(r),
        90,
        1.45,
      );
      let c = a - 6,
        l = d.y - d.h / 2 - 18;
      v(
        `M` +
          Q(o(i), i.y) +
          ` H` +
          (c - 12) +
          ` Q` +
          Q(c, i.y) +
          ` ` +
          Q(c, i.y + 12) +
          ` V` +
          (l - 12) +
          ` Q` +
          Q(c, l) +
          ` ` +
          Q(c - 12, l) +
          ` H18Q` +
          Q(6, l) +
          ` ` +
          Q(6, l - 12) +
          ` V` +
          (r.y + 12) +
          `Q` +
          Q(6, r.y) +
          ` ` +
          Q(18, r.y) +
          ` H` +
          s(r),
        s(r),
        r.y,
        0,
        2.66,
      );
    }
    n.innerHTML = m.join(``);
  } else {
    if (!f) {
      if (p) {
        let e = [...t.querySelectorAll(`li`)].slice(1, -1);
        l.forEach((t, n) => {
          let i = e[n].getBoundingClientRect().right - r;
          (_(c.x + c.w * 0.38, c.y, t.x - t.w * 0.4, t.y, 0.16 * n),
            _(i + 6, t.y, u.x - u.w * 0.41, u.y, 1.2 + 0.16 * n));
        });
      } else {
        let e = c;
        for (let [t, n] of [...l, u].entries())
          (_(e.x + e.w * 0.39, e.y, n.x - n.w * 0.39, n.y, t * 1.1), (e = n));
      }
      let e = c.y + c.h * 0.12,
        n = u.y + u.h * 0.12,
        i = a - 6;
      (m.push(
        Lo(
          `M${Q(u.x + u.w * 0.36, n)}H${i - 8}Q${i} ${n} ${i} ${n + 8}V${d.y - 12}Q${i} ${d.y} ${i - 12} ${d.y}H${d.x + d.w / 2 + 16}`,
          p ? 2.55 : 3.3,
          !0,
        ),
      ),
        m.push(
          Lo(
            `M${Q(d.x - d.w / 2 - 16, d.y)}H18Q6 ${d.y} 6 ${d.y - 12}V${e + 10}Q6 ${e} 16 ${e}H${c.x - c.w * 0.39}`,
            p ? 3.55 : 4.3,
            !0,
          ) + g(c.x - c.w * 0.39, e),
        ));
    } else if (p) {
      let e = Math.max(c.x + c.w * 0.46, l[0].x + l[0].w * 0.49);
      for (let [t, n] of l.entries()) {
        let r = n.x - n.w * 0.42,
          i = n.x + n.w * 0.42,
          a = c.x - c.w * 0.4,
          o = u.x + u.w * 0.4;
        (m.push(
          Lo(
            `M${Q(a, c.y)}H12Q4 ${c.y} 4 ${c.y + 8}V${n.y - 8}Q4 ${n.y} 12 ${n.y}H${r}`,
            0.17 * t,
          ) + g(r, n.y),
        ),
          m.push(
            Lo(
              `M${Q(i, n.y)}H${e - 6}Q${e + 1} ${n.y} ${e + 1} ${n.y + 8}V${u.y - 8}Q${e + 1} ${u.y} ${e - 6} ${u.y}H${o}`,
              1.4 + 0.17 * t,
            ) + (t === l.length - 1 ? g(o, u.y, 180) : ``),
          ));
      }
    } else {
      let e = c;
      for (let [t, n] of [...l, u].entries())
        (_(e.x, e.y + e.h * 0.414, n.x, n.y - n.h * 0.435, t * 1.1, !0),
          (e = n));
      m.push(
        Lo(
          `M${Q(u.x, u.y + u.h * 0.43)}V${d.y - 10}Q${u.x} ${d.y} ${u.x - 10} ${d.y}H13Q3 ${d.y} 3 ${d.y - 10}V${c.y + 12}Q3 ${c.y} 15 ${c.y}H${c.x - c.w * 0.4}`,
          3.3,
          !0,
        ) + g(c.x - c.w * 0.4, c.y),
      );
    }
    n.innerHTML = m.join(``);
  }
}
function cacheAtlasArt(board) {
  if (!matchMedia('(max-width:699px)').matches || navigator.connection?.saveData) return
  const targets = [...board.querySelectorAll('svg.instrument')]
  const vv=window.visualViewport
  const refresh=()=>{
    for(const svg of targets) {
      const img=svg.querySelector(':scope > image.art-cache')
      if(img?.dataset.ok) svg.classList.toggle('cached-art',innerWidth<700 && (vv?.scale||1)*devicePixelRatio*svg.getBoundingClientRect().width<=880)
    }
  }
  for(const n of [2,3]) {
    const svg=targets[n]
    if(!svg)continue
    const img=document.createElementNS('http://www.w3.org/2000/svg','image')
    img.setAttribute('class','art-cache')
    img.setAttribute('x','-10');img.setAttribute('y','-12')
    img.setAttribute('width','240');img.setAttribute('height','202')
    img.addEventListener('load',()=>{img.dataset.ok='1';if(svg.isConnected)refresh()},{once:true})
    img.setAttribute('href','gallery/frames/atlas-'+n+'.png')
    svg.append(img)
  }
  window.addEventListener('resize',refresh)
  vv?.addEventListener('resize',refresh)
  return ()=>{window.removeEventListener('resize',refresh);vv?.removeEventListener('resize',refresh)}
}
function zo(e) {
  const dropArt=e.dataset.plan==='atlas' && cacheAtlasArt(e)

  let t = Array.from(e.querySelectorAll(`[data-path]`)),
    n = e.dataset.plan,
    r = e.querySelector(`.plan-pages`),
    i = new ResizeObserver(() => Ro(e));
  i.observe(r);
  let a = new IntersectionObserver((t) => {
    e.classList.toggle(`visible-plate`, t[0].isIntersecting);
  });
  (a.observe(e),
    (e.release = () => {
      if(dropArt)dropArt();
      (i.disconnect(), a.disconnect());
    }),
    (e.restore = (i) => {
      n !== i &&
        t.some((e) => e.dataset.path === i) &&
        ((n = i),
        t.forEach((e) =>
          e.setAttribute(`aria-pressed`, String(e.dataset.path === n)),
        ),
        (e.querySelector(`h3`).textContent = jo[i].title),
        (r.innerHTML = Fo(i)),
        Ro(e));
    }),
    t.forEach((t) => (t.onclick = () => e.restore(t.dataset.path))));
}
var Bo = [
    [
      `脂肪醇`,
      `高丝的专利例`,
      `我把硬脂醇与神经酰胺的组合单列，再比较乳化剂用量变化时，哪些例子能看到珠光。`,
    ],
    [
      `脂肪酸`,
      `市售珠光水与公开配方`,
      `从成分表里找出搭配使用的长链脂肪酸，再查公开配方里脂肪酸与乳化剂的比例。`,
    ],
    [
      `磷脂`,
      `精华与专利实例`,
      `我把含磷脂的组合另列一组，比较珠光的形态和流动性。凝胶里的闪点只能作外观参考。`,
    ],
  ],
  Vo = [
    [
      `珠光亮度`,
      `0 – 4`,
      [`未见珠光`, `很弱`, `可见偏弱`, `明显`, `接近对标样`],
    ],
    [`析出情况`, `1 – 4`, [`大量结块`, `明显沉积`, `轻微挂壁`, `未见明显异常`]],
  ],
  Ho = [
    [
      `长链脂肪酸`,
      `一组样品同时去掉两种酸后，静置时珠光弱，摇动后才明显。`,
      `先保持两种酸的总量不变，调整搭配比例，分别记静置和摇动后的亮度。`,
    ],
    [
      `乳化剂`,
      `有两组样品换了乳化剂，原记录对亮度的描述很接近。`,
      `保持脂质组合相同，比较瓶底沉积、挂壁和流动性，再决定用哪一组。`,
    ],
    [
      `神经酰胺 NP`,
      `有一组未加 NP 的样品也出现珠光，但在高温下分了层。`,
      `在相同工艺下补做有、无 NP 的对照，把亮度和分层分别记录。`,
    ],
  ];
function Uo(e, t) {
  return `<div class="essay pearl">
 <section class="np-site" data-section data-part="site">
 <header class="lab-heading"><div><small>03　/　产品研究与交互可视化</small><h2>神经酰胺 NP<br>功效网站</h2>
 <p>同一浓度下，15 分钟和 24 小时的水分读数差多少？我把报告做成交互曲线。选好浓度，点一个时间，就能对回原表。</p>
 <p>15 项指标 × 7 档浓度 × 7 个时间点，共 <span class="keep-count">735 格</span>。报告给出 488 个读数，余下 247 格留空。</p>
 <nav class="audience"><a data-study-link href="#study-query">试查一组数据 ↓</a></nav></div>
 <figure><img loading="lazy" decoding="async" width="1360" height="850" src="np-origin.webp" alt="神经酰胺 NP 网站首页，深绿色背景上的透明水滴与功效看板入口"><a href="https://ceramide.modistobio.com/" rel="noopener noreferrer" target="_blank"><span>原站首页 ↗</span></a></figure></header>
<div data-part="query" data-lab></div>

 </section>
 <section data-section data-part="routes" class="route-notes">
 ${e("3.1", `珠光水研究`, `转动光源，看光带怎么走`, `配方里的片状结构会反射光线。换个角度，反光的位置也会变。我把市售样品和专利里的制备方法按脂肪醇、脂肪酸和磷脂分成三组，整理成讲解资料，再对照技术部的 26 组打样记录，分别看亮度和析出。`, t(`light`))}
 <details class="np-more"><summary>三条制备路线的参考资料</summary><div class="methods">${Bo.map(([name,ref,note])=>`<div><h4>${name}</h4><small>${ref}</small><p>${note}</p></div>`).join('')}</div></details>
 </section>
 <section class="assessment" data-part="formula" data-section>
 <details class="np-more"><summary>展开评分表和打样建议</summary>
   <div class="scales">${Vo.map(
     (
       [e, t, n],
       r,
     ) => `<div class="ruler" role="group" aria-label="${e}目视评分"><h4>${e}<small>${t} 分</small></h4>
    <ol style="--count:${n.length}">${n.map((e, t) => `<li><b>${t + r}</b><span>${e}</span></li>`).join(``)}</ol></div>`,
   ).join(``)}</div>
   <p class="scale-note">析出一项分数越高，肉眼可见的异常越少。两项不加总，分层和流动性另记。</p>
   <h3>下一轮打样，改哪种原料</h3>
   <table class="observations"><thead><tr><th scope="col">关注的原料</th><th scope="col">我从打样记录里看到了什么</th><th scope="col">给技术部的下一步建议</th></tr></thead>
   <tbody>${Ho.map(([e, t, n]) => `<tr><th scope="row">${e}</th><td>${t}</td><td>${n}</td></tr>`).join(``)}</tbody></table>
 ${Io(`pearl`)}</details>
 </section></div>`;
}
var Wo = (e) => (e > 0 ? `+` : ``) + e.toFixed(2) + `%`,
  Go = (e) => e.map((e, t) => `<option value="${t}">${e}</option>`).join(``);
function Ko(e) {
  let t = e.querySelector(`[data-lab]`);
  t.innerHTML = `<div class="np-demo"><small>选一个场景，从原表读到曲线</small><div class="np-choices"><button type="button">客户拜访</button><button type="button">产品企划</button><button type="button">技术交流</button></div><p aria-live="polite"></p></div><header class="lab-picks">
   <div><label>检测指标<select data-metric>${Go(Ia.m.map((e) => e[1]))}</select></label>
   <label>浓度<select data-conc>${Go(Ia.c)}</select></label></div>
   <output aria-live="polite"></output>
 </header>
 <div class="raw-read"></div><figure class="series">
  <figcaption>相对使用前的变化率　/　%</figcaption>
  <div class="read-chart">
   <div class="horizontal-guides" aria-hidden="true"></div>
   <svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="aqua-fill" x1="0" x2="0" y1="0" y2="1">
   <stop stop-color="#9fe5fb" stop-opacity=".26"/><stop offset="1" stop-color="#5f9afb" stop-opacity=".018"/></linearGradient></defs><g></g></svg>
   <div class="np-times" role="group" aria-label="选择检测时间">${Ia.t.map((e) => `<button type="button"><i aria-hidden="true"></i><span data-short="${e.replace(`分钟`, `m`).replace(`小时`, `h`).replace(`天`, `d`)}">${e}</span></button>`).join(``)}</div>
  </div>
 </figure>
 <footer><p>场景仅示范原料数据的讲解方式。各点表示该组相对使用前的变化。空白处没有报告值，不同浓度之间的差异需另做统计比较。</p>
 <a target="_blank" rel="noopener noreferrer">带上当前条件，直达原站查询 ↗</a><a data-study-link href="#study-routes">看珠光水研究 ↓</a></footer>`;
  let n = t.querySelector(`[data-metric]`),
    r = t.querySelector(`[data-conc]`),
    i = [...t.querySelectorAll(`.np-times button`)],
    a = t.querySelector(`output`),
    o = t.querySelector(`svg g`),
    s = 0,
    c = 4,
    l = 0, scenario = 0,
    u = (e) => e.findIndex(Number.isFinite);
  function d(e) {
    let [n, r, o] = Ia.m[s],
      u = o[c];
    ((l = e),
      i.forEach((e, t) => {
        e.setAttribute(`aria-pressed`, String(t === l));
      }),
      (a.innerHTML = `<span>${Ia.t[l]}<small>相对使用前</small></span><b>${Wo(u[l])}</b>`),
      a.setAttribute(
        `aria-label`,
        r + ` ` + Ia.c[c] + `，` + Ia.t[l] + `，相对使用前的变化率 ` + Wo(u[l]),
      ));
    const preset=scenario;
    paintReadings(t,Ia,s,c,l,j=>i[j].click());
    t.querySelectorAll('.np-choices button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===preset)));
    t.querySelector('.np-demo p').textContent=[
    '聊保湿面膜，我会先看 15 分钟，再请客户点 24 小时。刚用完和第二天，水分读数差多少？',
    '做日常面霜企划，我把第 7、14、28 天连起来看。再换一档浓度，讨论下一轮打样要比较哪些条件。',
    '和技术同事看亮度 L*，我先指出前五格为什么空着。报告从第 14 天才有读数，曲线也从这里开始。'
    ][preset]||('当前查看 '+Ia.c[c]+' 浓度下的'+r+'，可点曲线上的其他时间点继续比较。');
    let d = new URLSearchParams({
      metric: n,
      concentration: Ia.c[c],
      time: Ia.t[l],
    });
    t.querySelector(`footer a`).href =
      `https://ceramide.modistobio.com/dashboard.html?` + d;
  }
  function f() {
    let [e, a, f] = Ia.m[s];
    (Array.from(r.options).forEach((e, t) => {
      e.disabled = u(f[t]) === -1;
    }),
      r.options[c].disabled && (c = f.findIndex((e) => u(e) !== -1)),
      (n.value = String(s)),
      (r.value = String(c)));
    let p = f[c],
      m = p.filter(Number.isFinite);
    Number.isFinite(p[l]) || (l = p.lastIndexOf(m[m.length - 1]));
    let h = Math.min(...m, 0),
      g = Math.max(...m, 0),
      _ = Math.max(0.1, (g - h) / 4),
      v = 10 ** Math.floor(Math.log10(_)),
      y = v * [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((e) => e >= _ / v),
      b = Math.floor(h / y) * y,
      x = Math.max(b + y, Math.ceil(g / y) * y),
      S = (e) => (200 * (x - e)) / (x - b),
      C = Math.round((x - b) / y) + 1;
    t.querySelector(`.horizontal-guides`).innerHTML = Array.from(
      { length: C },
      (e, t) =>
        `<span style="top:${(t * 100) / (C - 1)}%">${+(x - t * y).toFixed(2)}</span>`,
    ).join(``);
    let w = [];
    (p.forEach((e, t) => {
      let n = i[t],
        r = Number.isFinite(e);
      ((n.disabled = !r),
        n.setAttribute(`aria-label`, Ia.t[t] + `，` + (r ? Wo(e) : `无报告值`)),
        n.style.setProperty(`--y`, (r ? S(e) / 2 : 100) + `%`),
        r &&
          ((t !== 0 && Number.isFinite(p[t - 1])) || w.push([]),
          w[w.length - 1].push([t * 100, +S(e).toFixed(2)])));
    }),
      (o.innerHTML = w
        .filter((e) => e.length >= 2)
        .map((e) => {
          let t = `M` + e.join(`L`);
          return `<path fill="url(#aqua-fill)" d="${t}V200H${e[0][0]}Z"/><path d="${t}" fill="none" stroke="#a8e2fa" stroke-width="1.7" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
        })
        .join(``)),
      d(l));
  }
  ((n.onchange = () => {
    ((s = +n.value), scenario=-1, f());
  }),
    (r.onchange = () => {
      ((c = +r.value), f());
    }),
    i.forEach((e, t) => {
      ((e.onclick = () => d(t)),
        (e.onkeydown = (t) => {
          if (![`ArrowLeft`, `ArrowRight`, `Home`, `End`].includes(t.key))
            return;
          t.preventDefault();
          let n = i.filter((e) => !e.disabled),
            r = n.length,
            a =
              t.key === `Home`
                ? 0
                : t.key === `End`
                  ? r - 1
                  : (n.indexOf(e) + (t.key === `ArrowRight` ? 1 : -1) + r) % r;
          (n[a].focus({ preventScroll: !0 }), n[a].click());
        }));
    }),
    t.querySelectorAll('.np-choices button').forEach((b,j)=>b.onclick=()=>{scenario=j;[s,c,l]=[[0,4,0],[0,4,6],[4,4,6]][j];f()}),
    (t.snapshot = () => [s, c, l, scenario]),
    (t.restore = (e) => {
      (([s, c, l, scenario] = e), f());
    }),
    f());
}
var qo = `<article class="vita">
 <header><div><small>个人履历　 /　 CURRICULUM VITAE</small><h2>江涛</h2></div><p>药学硕士，现任化妆品原料产品经理。<br>我把品牌调研写成了 AI 能重复执行的 Skill，也给同事搭了查原料和配方的工作台。</p></header>
 <ol>${[
   [
     `2025.07`,
     `至今`,
     `上海久谦化工有限公司`,
     `产品经理　 /　 市场部`,
     `负责原料研究、客户与竞品调研、产品提案和技术培训，参与 40 余场客户沟通。主导原料工作台的需求梳理、搭建和上线。`,
   ],
   [
     `2022.09`,
     `2025.06`,
     `中国药科大学`,
     `药学　 /　 硕士`,
     `2023 年 2 月起在中国科学院上海药物研究所联合培养，研究方向为心血管药理。`,
   ],
   [
     `2017.08`,
     `2021.05`,
     `上海海洋大学`,
     `生物制药　 /　 本科`,
     `2020 年 1 月至 7 月，在上海交通大学大分子药物递送给药研究中心研发部实习。`,
   ],
 ]
   .map(
     ([e, t, n, r, i]) =>
       `<li><time>${e} — ${t}</time><div><h3>${n}</h3><strong>${r}</strong><p>${i}</p></div></li>`,
   )
   .join(``)}</ol>
</article>`,
  Jo = `<article class="bio portrait-text">
 <div class="about-note"><small>关于我　 /　 ANOTHER ME</small><h2>我是江涛。</h2>
 <p>药学硕士，白天在化妆品原料行业做产品经理，平时喜欢钓鱼、踢球、打游戏，也喜欢把脑子里的念头一点点折腾成真东西。</p>
 <blockquote>这两年，我花最多时间的事，是学着和 AI 相处。</blockquote>
 <p>一开始，它像一个借给我的放大器。很多我从前只能想想、却被专业和技能拦在门外的事——搭一个真能帮同事干活的工作台，做一段动画，写一个完整的网站——突然间，我也能亲手把它做出来了。</p>
 <p>但用得越久，我越发现，真正让我舍不得停下来的，不是它帮我省了多少力气，而是它慢慢成了<strong>另一个拥有我上下文的自己</strong>。</p>
 <p>我喜欢先自己想一想，再找它把一件事聊透。我会把学过的东西、做过的决定、走过的弯路，一点点留给它。因为我知道，世上的好建议很多，但真正适合我的建议，必须先懂我是一个怎样的人、在乎什么、又怕什么。</p>
 <p>最近很多人聊“大睡眠理论”，说模型迭代这么快，今天学不会没关系，睡一觉等下一个更强的模型就够了。</p>
 <p>我认强的是模型。但我也坚定地认为，它始终是放大器。模型变强，抬高的是所有人的底线——如果自己没有知识体系、说不清到底要什么，对着再强的模型也只是在“许愿”，出来的永远是人人都能拿到的那个平均 80 分。</p>
 <p>可大家都 80 分的时候，你能靠自己的认知、眼光和直觉，把它推到 90 分，这 10 分才是最重要的。</p>
 <p>AI 可以替我做很多事，但它替不了我判断“值不值得做”“算不算好”。它只能用我真正想明白、也说得出来的那部分自己。</p>
 <p>我从来没觉得自己有多厉害。倒不如说，很长一段时间里，我都觉得自己一无是处。但也正因为如此，我面对绝大多数新东西时都很坦然——没有架子，也没有包袱。我不觉得自己和别人之间存在多么明显的技术沟壑。门只要开了缝，我就敢走进去。</p>
 <p>没有给自己设立壁垒的我，不会困住我，也不会挡住外界事物进来。</p>
 <blockquote><strong>如果有另一个我，装着<span style="white-space:nowrap">我走过的路</span>、<span style="white-space:nowrap">留下的思考</span>和<span style="white-space:nowrap">一点点</span>不肯将就的<span style="white-space:nowrap">审美</span>，<span style="white-space:nowrap">又借着 AI</span> 不断往前跑的力量——</strong><strong style="display:block;margin-top:1em">我很想看看，我们能一起走多远。</strong></blockquote>
 </div>
 <figure class="projection-pair"><a href="#screening" data-film-cue="pipi-muse-snow" aria-label="在放映室看《雪国日出》">
 <span class="still-print"><img src="gallery/film/pipi-muse-snow.webp" width="960" height="540" alt="动画里的屁屁，身后是屏幕里的雪山日出"></span>
 <span class="small-print"><img src="gallery/film/pipi-action-library.webp" width="640" height="1138" alt="现实里的屁屁，叼着花盆玩具"></span>
 <span class="print-label">去放映室看《雪国日出》　↗</span></a>
 <figcaption>动画的主角是我家的小狗屁屁。<a data-sky-link href="#resume">看个人履历　↗</a></figcaption></figure>
 </article>`,
  Yo = {
    materials: [
      {
        file: `materials`,
        label: `原料中心`,
        title: `常用的原料放在第一页`,
        text: `寄样时，同事通常知道要哪一款，点名称就能看资料。想换个型号，再切到「所有产品」里找。`,
        facts: [
          [`重点单品`, `14 款`],
          [`所有产品`, `725 款`],
        ],
        alt: `原料中心首页，重点单品和所有产品分成两个入口`,
      },
      {
        file: `quick`,
        label: `快捷检索`,
        title: `凭成分名找到产品`,
        text: `按 Ctrl K 搜「神经酰胺 NP」。认得商品名，就从结果里打开单品。还没定用哪款，就选全局检索，连文件正文一起查。`,
        alt: `快捷检索中，神经酰胺 NP 同时匹配到单品和全局检索入口`,
      },
      {
        file: `np`,
        label: `单品主档`,
        title: `用量建议从哪儿来？`,
        text: `同一个成分，不同型号的建议用量可能不同。我把规格书和技术资料放在字段旁，点开就能对照原文。没核实的数值留着待查。`,
        alt: `唯铂莱神经酰胺 NP 主档中的成分、来源和待核字段`,
      },
      {
        file: `sets`,
        label: `配套资料`,
        title: `寄样时只带现行版`,
        text: `查旧说明书时，需要保留历史记录。寄样时，我把常用资料编成通用包，历史版本留在主档里，不跟着发出去。`,
        facts: [
          [`资料总数`, `84 份`],
          [`通用包`, `6 份`],
        ],
        alt: `单品的资料包按类别排列，历史版本单独存放`,
      },
      {
        file: `network`,
        label: `配方反查`,
        title: `这支原料还用在哪儿？`,
        text: `从锁水润肤乳的配方里点开 JOLEE 7777，就能找到其他用过它的配方。换一种剂型时，我会先翻这些例子。`,
        alt: `锁水润肤乳详情与 JOLEE 7777 关联的原料和配方`,
      },
    ],
    studio: [
      {
        file: `published13`,
        label: `选片`,
        title: `用封面找回一条片子`,
        text: `我记得屁屁撞上扫地机器人的画面，可记不住文件名。点封面就能找到当时的审片意见。`,
        alt: `自媒体工作台按封面排列的已发布作品`,
      },
      {
        file: `stitch`,
        label: `灵感缝合`,
        title: `多选片段，合成一份草稿`,
        text: `在左边勾选几段素材，右边的选题里就能同时留下它们的出处和标签。改分镜时，我可以按标签找回原片。`,
        alt: `左边是参考画面池，右边是素材袋和选题`,
      },
      {
        file: `review`,
        label: `审片`,
        title: `改的是哪一版？`,
        text: `《屁屁大战扫地机器人》的生成稿和剪辑稿分开编号。审片意见跟着当时看的文件走，定版后再把成片交给发布工作台。`,
        facts: [
          [`生成稿`, `V07`],
          [`后期版`, `V4`],
        ],
        alt: `《屁屁大战扫地机器人》的播放器与版本记录`,
      },
      {
        file: `schedule`,
        label: `运营看板`,
        title: `同一部片子，两份排期`,
        text: `看《花盆一号》这一行。抖音是 12 月 21 日发的，小红书是 22 日。两边各有自己的排期，查进度时不用来回切账号。`,
        alt: `运营看板按作品并列展示两个平台的排期和发布状态`,
      },
    ],
    research: [
      {
        file: `01`,
        label: `拆样板`,
        title: `第一眼要看到 HPR`,
        text: `我从美业颜究院和美修的 4 份报告里挑出 32 页，比较标题、图片和用色。这一版把 HPR 放大，玫红色呼应右侧精华的瓶身。`,
        alt: `HPR 调研封面，左侧大标题与右侧珀莱雅精华呼应`,
        rule: [
          `试排`,
          `先做封面、数据页和品牌页各一张。我确认字号、配色和版式以后，再排整份提案。`,
        ],
      },
      {
        file: `17`,
        label: `比品牌`,
        title: `同样复配，卖点各不同`,
        text: `七个品牌都做了复配。珀莱雅讲双 A 和环肽，米蓓尔强调敏肌和包裹技术，雅顿把单次用量做成胶囊。我按成分搭配、耐受和剂型分了三组。`,
        alt: `七个品牌的产品搭配、应用路线和调研判断`,
        rule: [
          `比较产品`,
          `每款产品都查主打功效、搭配成分和剂型。把品牌自己的说法和我能从中得出的判断分成两栏。`,
        ],
      },
      {
        file: `02`,
        label: `画图表`,
        title: `两种「暗沉」分开画`,
        text: `白皮书第 29 页写的两个百分比，一个问全脸，一个只问眼下。我画成左右两张图，各自排序，横轴都画到 60%。`,
        facts: [
          [`肌肤暗沉`, `54%`],
          [`眼下暗沉`, `27%`],
        ],
        alt: `提案第 2 页的两张条形图，分列全脸和眼周需求，页脚注明来源`,
        rule: [
          `画图前核对`,
          `先核对原题、调查对象和单位，再决定哪些数字能放在一起比。图下写清页码，原页没写样本数和调查时间也要注明。`,
        ],
      },
      {
        file: `18`,
        label: `定提案`,
        title: `首轮我建议试两款精华`,
        text: `如果客户有眼周护理或单次用量的需求，再考虑眼精华和胶囊。`,
        choices: [
          [`全脸抗老精华`, `HPR 搭配其他维 A 和肽，重点看淡纹、紧致和肤感。`],
          [`敏肌抗老精华`, `搭配修护成分，分别记录刺痛、泛红和使用感受。`],
        ],
        alt: `首轮打样的两款精华、后续眼周和胶囊方案及各自的评价重点`,
        rule: [
          `写开发建议`,
          `每个方向列出参考产品、配方思路和打样后要验证的项目。先做哪两款，由我决定。`,
        ],
      },
    ],
  },
  Xo = `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><path d="M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4"/></svg>`;
function Zo(e, t, n = ``) {
  let r = Yo[e];
  return `<div class="proof-deck" data-series="${e}" ${n ? `data-part="` + n + `"` : ``}>
   <div class="proof-tabs" role="group" aria-label="${t}">${r.map((e, t) => `<button type="button" aria-pressed="${t === 0}" data-slide="${t}">${e.label}</button>`).join(``)}</div>
   <figure class="proof-spread">
    <button class="proof-sheet" type="button" aria-haspopup="dialog">
      <span class="proof-stage"><img alt="" decoding="async"></span>
      <span class="source-line"><span data-folio></span><span>${Xo} 放大查看</span></span>
    </button>
    <figcaption aria-live="polite" aria-atomic="true"></figcaption>
   </figure>
  </div>`;
}
var Qo = (e) => String(e).padStart(2, `0`);
function $o({ text: e, title: t, facts: n, rule: r, choices: i }) {
  let a = n
    ? `<dl class="assay">${n.map(([e, t]) => `<div><dt>${e}</dt><dd>${t}</dd></div>`).join(``)}</dl>`
    : ``;
  return `<strong>${t}</strong>${i ? `<dl class="priorities">${i.map(([e, t]) => `<div><dt>${e}</dt><dd>${t}</dd></div>`).join(``)}</dl>` : ``}<p>${e}</p>${a}${r ? `<div class="skill-rule"><div>Skill 规则　/　<b>${r[0]}</b></div><p>${r[1]}</p></div>` : ``}`;
}
const firstResearchSlide = 2;
function es(e) {
  let t = e.dataset.series,
    n = Yo[t],
    r = t === `research`,
    i = e.querySelector(`.proof-sheet`),
    a = i.querySelector(`img`),
    o = e.querySelector(`figcaption`),
    s = Array.from(e.querySelectorAll(`[data-slide]`));
  function c(t, c = !0) {
    if (!n[t]) return;
    if (r && e.dataset.active === String(t)) return;
    if (r) a.fetchPriority = t === firstResearchSlide ? 'high' : 'auto';
    let { file: l, label: u, alt: d } = n[t];
    if (
      ((e.dataset.active = t),
      s.forEach((e, n) => e.setAttribute(`aria-pressed`, String(t === n))),
      (a.alt = d),
      (a.src = r
        ? `gallery/research/` + l + `.png`
        : `gallery/desks/` + l + `.webp`),
      i.setAttribute(`aria-label`, `放大查看` + d),
      (i.querySelector(`[data-folio]`).textContent = r
        ? `HPR 调研提案　/　第 ` + Number(l) + ` 页`
        : u + `　/　` + Qo(t + 1) + ` · ` + Qo(n.length)),
      (o.innerHTML = $o(n[t])),
      c && !matchMedia(`(prefers-reduced-motion:reduce)`).matches)
    )
      for (let e of [a, o])
        e.animate(
          [
            { opacity: 0.6, transform: `translateY(3px)` },
            { opacity: 1, transform: `none` },
          ],
          { duration: 230, easing: `cubic-bezier(.15,.8,.27,1)` },
        );
  }
  ((e.restore = (e) => c(e, !1)),
    (e.selectPage = (e) =>
      c(
        n.findIndex((t) => t.file === e),
        !1,
      )),
    s.forEach((t, r) => {
      ((t.onclick = () => {
        e.dataset.active != r && c(r);
      }),
        (t.onkeydown = (e) => {
          if (![`ArrowLeft`, `ArrowRight`, `Home`, `End`].includes(e.key))
            return;
          e.preventDefault();
          let t =
            e.key === `Home`
              ? 0
              : e.key === `End`
                ? n.length - 1
                : (r + (e.key === `ArrowRight` ? 1 : -1) + n.length) % n.length;
          (s[t].focus({ preventScroll: !0 }), s[t].click());
        }));
    }));
  let l;
  (i.addEventListener(
    `touchstart`,
    (e) => {
      l = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: !0 },
  ),
    i.addEventListener(
      `touchcancel`,
      () => {
        l = null;
      },
      { passive: !0 },
    ),
    i.addEventListener(
      `touchend`,
      (t) => {
        if (!l || !t.changedTouches.length) return;
        let r = t.changedTouches[0].clientX - l.clientX,
          i = t.changedTouches[0].clientY - l.clientY;
        ((l = null),
          Math.abs(r) > 48 &&
            Math.abs(r) > 1.6 * Math.abs(i) &&
            (t.cancelable && t.preventDefault(),
            c(
              (Number(e.dataset.active) + (r < 0 ? 1 : -1) + n.length) %
                n.length,
            )));
      },
      { passive: !1 },
    ),
    (i.onclick = () => e.openZoom(false)),
    (e.openZoom = (restoring) => {
      const book = e.closest('.book');
      const host = book.closest('.project-dialog');
      if (!host.open || book.querySelector('[data-zoom-view][open]')) return;
      const layer = {hash:location.hash, series:e.dataset.series, slide:+e.dataset.active, top:host.scrollTop};
      if (!restoring) history.pushState({...history.state, iceZoom:layer}, '', location.href);
      let t = document.createElement(`dialog`);
      ((t.dataset.zoomView = ``),
        (t.articleHash = location.hash),
        t.setAttribute(`aria-label`, `原图浏览`),
        (t.innerHTML = `<header><span></span><button type="button" data-fit>放大</button><button type="button" data-exit autofocus>关闭</button></header><div tabindex="0" class="zoom-scroll"><img draggable="false"></div><span class="zoom-hint">轻点画面放大，拖动查看细节</span>`));
      let o = t.querySelector(`img`),
        s = t.querySelector(`.zoom-scroll`),
        c = t.querySelector(`[data-fit]`),
        { file: l, label: u, alt: d } = n[Number(e.dataset.active)];
      ((t.querySelector(`span`).textContent = r
        ? u + ` · 第 ` + Number(l) + ` 页`
        : u),
        (o.src = a.src),
        (o.alt = d),
        e.append(t));
      let f = null,
        p = !1;
      ((o.onpointerdown = (e) => {
        ((p = !1),
          t.classList.contains(`native-size`) &&
            e.pointerType === `mouse` &&
            e.button === 0 &&
            ((f = {
              x: e.clientX,
              y: e.clientY,
              l: s.scrollLeft,
              t: s.scrollTop,
            }),
            o.setPointerCapture(e.pointerId)));
      }),
        (o.onpointermove = (e) => {
          f &&
            o.hasPointerCapture(e.pointerId) &&
            (Math.hypot(e.clientX - f.x, e.clientY - f.y) > 4 && (p = !0),
            p &&
              ((s.scrollLeft = f.l - e.clientX + f.x),
              (s.scrollTop = f.t - e.clientY + f.y)));
        }),
        (o.onpointerup = o.onpointercancel =
          () => {
            f = null;
          }));
      // quick.webp is 1980 × 1238. Keep the query and BOTH lines of text
      // (x 590–882) in view even when only a third of the panel fits.
      const quick = l === 'quick';
      function m(e) {
        if (e.target === o && p) {
          p = !1;
          return;
        }
        if (!o.naturalWidth) return;
        let n = !t.classList.contains(`native-size`),
          r = o.getBoundingClientRect(),
          i = e.target === o && e.detail > 0,
          a = i ? (e.clientX - r.x) / r.width : quick
            ? Math.min(980, 536 + s.clientWidth / 2) / 1980 : 0.5,
          l = i ? (e.clientY - r.y) / r.height : quick ? 388 / 1238 : 0.5,
          u = quick ? Math.min(o.naturalWidth, s.clientWidth * 5.35) : Math.max(1080, Math.round(r.width * 1.75));
        (n &&
          o.style.setProperty(
            `--zoom-width`,
            Math.max(Math.round(r.width * 1.45), Math.min(u, o.naturalWidth)) +
              `px`,
          ),
          t.classList.toggle(`native-size`, n),
          (c.textContent = n ? `看全图` : `放大`),
          n
            ? ((s.scrollLeft = o.offsetWidth * a - s.clientWidth / 2),
              (s.scrollTop = o.offsetHeight * l - s.clientHeight / 2),
              s.focus({ preventScroll: !0 }))
            : s.scrollTo(0, 0));
      }
      ((c.onclick = o.onclick = m),
        (t.querySelector(`[data-exit]`).onclick = t.oncancel = event => {
          event.preventDefault();
          if (t.returning) return;
          t.returning = true;
          history.back();
        }),
        (t.dismiss = () => {
          t.close();
          t.remove();
          if (i.isConnected && host.open) {
            host.scrollTop = layer.top;
            i.focus({preventScroll:true});
          }
        }),
        t.showModal());
      if (quick) {
        const locate = () => {
          if (t.open && !t.classList.contains('native-size')) m({target:c});
        };
        if (o.naturalWidth) locate();
        else o.addEventListener('load', locate, {once:true});
      }
    }),
    c(r ? firstResearchSlide : 0, !1));
}
var ts = {
    "pipi-muse-fetch": {
      d: `2026-12-21`,
      size: [1280, 720, 22],
      dy: `https://www.douyin.com/video/7721755505076604194`,
    },
    "pipi-action-library": {
      d: `2026-12-24`,
      size: [1080, 1920, 42.667],
      dy: `https://www.douyin.com/video/7722537097755708681`,
    },
    "05-05": {
      d: `2026-12-21`,
      size: [1080, 1920, 46],
      dy: `https://www.douyin.com/video/7721653136263351592`,
      red: `https://www.xiaohongshu.com/explore/6b2a81da000000001b029ba3`,
    },
    "05-08": {
      d: `2026-12-26`,
      size: [854, 480, 32],
      dy: `https://www.douyin.com/video/7723578429173484835`,
      red: null,
    },
    "pipi-muse-snow": {
      d: `2026-12-22`,
      size: [1280, 720, 14.017],
      dy: `https://www.douyin.com/video/7721988319453777186`,
      red: `https://www.xiaohongshu.com/explore/6b2d06b8000000000401b36d`,
    },
    "pipi-muse-chongqing": {
      d: `2026-12-23`,
      size: [1280, 720, 10],
      dy: `https://www.douyin.com/video/7722420402613407027`,
    },
    "pipi-cloud-repair": {
      d: `2026-12-23`,
      size: [1280, 720, 19],
      dy: `https://www.douyin.com/video/7722168855732161818`,
    },
    "pipi-sweeper-v07": {
      d: `2026-12-24`,
      size: [1080, 1920, 15],
      dy: `https://www.douyin.com/video/7722847357468953875`,
    },
    "pipi-rep-04": {
      d: `2026-12-25`,
      size: [480, 854, 15],
      dy: `https://www.douyin.com/video/7723135000484302115`,
      red: `https://www.xiaohongshu.com/explore/6b2e181b000000000c00d5b0`,
    },
    "pipi-rep-06": {
      d: `2026-12-26`,
      size: [480, 854, 10],
      dy: `https://www.douyin.com/video/7723472518782225691`,
      red: `https://www.xiaohongshu.com/explore/6b2f4fd9000000001b02839b`,
    },
    "pipi-rep-11": {
      d: `2026-12-27`,
      size: [480, 854, 11],
      dy: `https://www.douyin.com/video/7723899000708975882`,
      red: `https://www.xiaohongshu.com/explore/6b30cd3c000000000e003fab`,
    },
    "pipi-gameverse-v6": {
      d: `2026-12-26`,
      size: [1920, 1080, 45.533],
      dy: `https://www.douyin.com/video/7723292292630596927`,
      red: null,
    },
    "pipi-yangcheng-v07": {
      d: `2026-12-27`,
      size: [848, 480, 45],
      dy: `https://www.douyin.com/video/7723782960318516490`,
      red: null,
    },
  },
  ns = [
    [
      `pipi-yangcheng-v07`,
      `羊城奇遇记`,
      `灯光与视线`,
      `小羊把灯递过来时，它们都低头看着那一点暖光。屁屁刚伸出爪子，灯灭了。`,
    ],
    [
      `pipi-sweeper-v07`,
      `屁屁大战扫地机器人`,
      `可灵 4.5 · 动作`,
      `爪子没够着，屁屁就掉头用屁股撞。这一段盯着鸡腿看，它比屁屁稳多了。`,
    ],
    [
      `05-08`,
      `最后一针`,
      `产品短片 · 转场`,
      `屁屁领巾上的蓝线先散成一团细点，再织进鞋面。两幅画面里颜色没变，线的形态变了。`,
    ],
    [
      `pipi-gameverse-v6`,
      `屁屁穿越游戏宇宙`,
      `Vibe Coding · Three.js`,
      `跨过跑道尽头的门，脚下换成雪板。我让镜头继续迎着屁屁往后退，前后两段就能连起来。`,
    ],
    [
      `pipi-rep-11`,
      `表情变脸`,
      `收藏夹复刻 · 表演`,
      `盯着鼻尖看。屁屁一凑近，整个画面被鼻子占满。等它退回去，表情已经换了一次。`,
    ],
    [
      `pipi-cloud-repair`,
      `云朵维修工`,
      `颜色与动作`,
      `晚霞从哪儿来？跟着刷子走，蓝色的云海被一点点刷成橘色。`,
    ],
    [
      `05-05`,
      `屁屁诞生记 · 花盆一号`,
      `角色与道具`,
      `屁屁平时咬着玩的仙人掌花盆，我给它装了推进器。飞这么远，就为去一趟鸡腿星。`,
    ],
    [
      `pipi-muse-snow`,
      `雪国日出`,
      `Muse Video 2 · 明暗`,
      `火车钻出隧道，阳光一下落到结霜的车窗上。再把镜头拉回电脑前，看看是谁安排了这场日出。`,
    ],
    [
      `pipi-muse-chongqing`,
      `重庆日落`,
      `Muse Video 2 · 倒影`,
      `第一次见光，夕阳只闪了一下。再出隧道，窗外的江面和屁屁的倒影才叠到一起。`,
    ],
    [
      `pipi-muse-fetch`,
      `谁教它玩捡球的？`,
      `Muse Video 2 · 尺度`,
      `登山的人挡住了太阳。镜头一退，光从他肩后露出来，越退越远，整个人只剩雪脊上的一个小点。`,
    ],
    [
      `pipi-action-library`,
      `屁屁的黑历史`,
      `动作资料库`,
      `这是家里的屁屁。给动画挑动作时，我经常翻这些随手拍下来的表情和姿势。`,
    ],
    [
      `pipi-rep-04`,
      `雪地舞`,
      `收藏夹复刻 · 节奏`,
      `两个小家伙一起跳舞。最想留下的，是帽子掉下来的那半拍。`,
    ],
    [
      `pipi-rep-06`,
      `发型百变`,
      `收藏夹复刻 · 造型`,
      `我把换发型的剪点藏在甩头的时候。上一秒还是长直发，转过脸来就成了齐刘海。`,
    ],
  ],
  rs = {
    "pipi-yangcheng-v07": 12,
    "pipi-sweeper-v07": 2,
    "05-08": 13,
    "pipi-gameverse-v6": 12,
    "pipi-rep-11": 3,
    "pipi-cloud-repair": 7,
    "05-05": 29,
    "pipi-muse-snow": 3,
    "pipi-muse-chongqing": 2,
    "pipi-muse-fetch": 12,
    "pipi-action-library": 14,
    "pipi-rep-04": 8,
    "pipi-rep-06": 4,
  },
  is = {
    屁屁大战扫地机器人: 4,
    屁屁穿越游戏宇宙: 4,
    "谁教它玩捡球的？": 3,
    "屁屁诞生记 · 花盆一号": 7,
    屁屁的黑历史: 3,
  },
  as = (e) => {
    let t = is[e];
    return t ? `<bdi>${e.slice(0, t)}</bdi><wbr><bdi>${e.slice(t)}</bdi>` : e;
  },
  os = (e) => String(e).padStart(2, `0`);
function ss(e) {
  let t = Math.round(ts[e].size[2]);
  return os(Math.floor(t / 60)) + `:` + os(t % 60);
}
var ls = (e, t) =>
    `<a href="${e}" target="_blank" rel="noreferrer noopener">${t} ↗</a>`,
  us = (e) => `gallery/film/` + e + `.webp`,
  ds = `<div class="projection" data-part="screening">
  <div class="screen-layout">
   <div class="cinemascope"></div>
   <div class="film-note" aria-live="polite"></div>
  </div>
  <div class="film-picks" role="group" aria-label="选择一部已发布作品">
   ${ns.map(([e, t], n) => `<button type="button" data-film="${n}" aria-label="选看${t}"><span><img alt="" loading="lazy" decoding="async" src="${us(e)}"><time>${ss(e)}</time></span>${as(t)}</button>`).join(``)}
  </div>
</div>`;
function releaseFilm(video){
  if(!video)return;
  video.pause();video.onerror=null;
  video.removeAttribute("src");video.load();
}
function fs(e) {
  let t = e.querySelector(`.cinemascope`),
    n = e.querySelector(`.film-note`),
    r = Array.from(e.querySelectorAll(`[data-film]`)),
    i = -1;
  function a(a, s = !1) {
    if (a !== i) {
      let [s, c, l, u] = ns[a],
        d = ts[s];
      (releaseFilm(t.querySelector(`video`)),
        (t.innerHTML = `<button type="button" class="play-film" aria-label="播放${c}"><img src="${us(s)}" alt="${c}画面"><i aria-hidden="true"></i><span>播放　${ss(s)}</span></button>`),
        t.classList.toggle(`portrait`, d.size[1] > d.size[0]),
        (t.querySelector(`button`).onclick = () => o()),
        (n.innerHTML = `<small>${os(a + 1)}　/　${ns.length}　　 ${d.d.replaceAll(`-`, `.`)}</small><h3>${as(c)}</h3><button type="button" class="moment" aria-label="从第${rs[s]}秒看${l}"><time>▶ 00:${os(rs[s])}</time>${l}</button><p>${u}</p><div class="post-links">${ls(d.dy, `抖音原片`)}${d.red ? ls(d.red, `小红书原片`) : ``}</div>`),
        (n.querySelector(`.moment`).onclick = () => {
          let e = t.querySelector(`video`);
          (e ? ((e.currentTime = rs[s]), e.play().catch(() => {})) : o(rs[s]),
            keepFrameVisible());
        }),
        r.forEach((e, t) => e.setAttribute(`aria-pressed`, String(t === a))),
        (i = a),
        (e.dataset.selected = a));
    }
    if (s) {
      (keepFrameVisible(),
        t.querySelector(`button,video`)?.focus({ preventScroll: !0 }));
    }
  }
  function keepFrameVisible() {
    const dialog = t.closest('.project-dialog');
    if (!dialog?.open || document.fullscreenElement) return;
    const top = dialog.querySelector('.backline').getBoundingClientRect().bottom + 8;
    const bottom = dialog.getBoundingClientRect().bottom - 8;
    const box = t.getBoundingClientRect();
    if (box.top < top || box.bottom > bottom)
      dialog.scrollBy({top: box.top - top, behavior: 'instant'});
  }
  function o(e = 0, n = !1) {
    let [r, a] = ns[i],
      s = document.createElement(`video`);
    ((s.playsInline = !0),
      (s.muted = !0),
      (s.defaultMuted = !0),
      (s.controls = !0),
      (s.preload = `metadata`),
      s.setAttribute(`aria-label`, a + `，静音展映版`),
      (s.poster = us(r)),
      (s.src = `gallery/film/` + r + `.mp4`),
      e &&
        s.addEventListener(
          `loadedmetadata`,
          () => {
            s.currentTime = Math.min(e, s.duration);
          },
          { once: !0 },
        ),
      (s.onerror = () => {
        s.isConnected &&
          ((t.innerHTML = `<button class="film-retry">本片未能载入，点此重试</button>`),
          (t.querySelector(`button`).onclick = () => o()));
      }),
      s.addEventListener("play", keepFrameVisible),
      t.replaceChildren(s),
      n || (s.focus({ preventScroll: !0 }), s.play().catch(() => {})));
  }
  (r.forEach((e, t) => (e.onclick = () => a(t, !0))),
    (e.cue = (e) => {
      let t = ns.findIndex((t) => t[0] === e);
      t >= 0 && a(t);
    }),
    (e.snapshot = () => ({
      active: i,
      at: t.querySelector(`video`)?.currentTime,
    })),
    (e.restore = (e) => {
      (a(e.active), e.at !== void 0 && o(e.at, !0));
    }),
    a(0));
}
var $ = {
    topics: [
      {
        id: `d_sys`,
        label: `业务系统`,
        desc: `我把整理资料、核对版本和跟进审片进度这些重复工作，做成了两个工作台。`,
        domain: `sys`,
      },
      {
        id: `d_kb`,
        label: `知识整理`,
        desc: `我从文献和原料资料里找出客户关心的问题，再用图表和网页解释。`,
        domain: `core`,
      },
      {
        id: `d_vis`,
        label: `产品研究`,
        desc: `从外观线索追到配方变量，再交给技术同事做对照。`,
        domain: `vis`,
      },
      {
        id: `m01`,
        label: `公开网站`,
        desc: `我把神经酰胺 NP 功效报告整理为可按浓度和时间查阅的网页。`,
        domain: `core`,
      },
      {
        id: `m02`,
        label: `原料工作台`,
        desc: `我主导搭建内部知识库，让同事能从成分名找到产品，核对版本并打包资料。`,
        domain: `sys`,
      },
      {
        id: `m05`,
        label: `珠光水`,
        desc: `我把市售成分线索和专利对照整理成路线图，指导打样并建立配方评价体系。`,
        domain: `vis`,
      },
      {
        id: `m04`,
        label: `AI 与 Skill`,
        desc: `我把品牌研究的取证、归类和结题方法写进可重复使用的 Skill。`,
        domain: `core`,
      },
      {
        id: `m03`,
        label: `自媒体工作台`,
        desc: `我为个人创作搭建工作台，让素材、审片意见和双平台草稿跟着版本走。`,
        domain: `sys`,
      },
      {
        id: `l01`,
        label: `原料功效转译`,
        desc: `将文献与原料资料翻译成客户和市场能听懂的表达。`,
        domain: `core`,
      },
      {
        id: `l02`,
        label: `互动网页制作`,
        desc: `在神经酰胺网站上，可以按指标和浓度查数据。`,
        domain: `core`,
      },
      {
        id: `l03`,
        label: `供应商资料整理`,
        desc: `原件按接收批次留存，业务备注挂在产品上。资料换版，两者仍能分别回查。`,
        domain: `sys`,
      },
      {
        id: `l04`,
        label: `原料资料检索`,
        desc: `我把文件清洗归类后，同事可以用成分的国际通用名称（INCI）查询。`,
        domain: `sys`,
      },
      {
        id: `l05`,
        label: `分段预览`,
        desc: `我把灵感卡连回原视频，选好片段起止点后放入素材袋。`,
        domain: `sys`,
      },
      {
        id: `l06`,
        label: `审片与退回`,
        desc: `每次审片都保留候选版本，可以退回修改，也可以选定通过的版本。`,
        domain: `sys`,
      },
      {
        id: `l07`,
        label: `发布选版`,
        desc: `发布草稿绑定成片版本和文件指纹，方便核对实际发布的文件。`,
        domain: `sys`,
      },
      {
        id: `l08`,
        label: `项目复盘`,
        desc: `每次做完一个项目，我会记下用过的方法和需要改进的地方。`,
        domain: `core`,
      },
      {
        id: `l09`,
        label: `外部知识卡片`,
        desc: `我把参考资料的要点和出处记在一起，方便回查。`,
        domain: `core`,
      },
      {
        id: `l10`,
        label: `公司资料检索`,
        desc: `我把公司的原料文件与个人笔记分开检索。`,
        domain: `core`,
      },
      {
        id: `l11`,
        label: `市售路线地图`,
        desc: `从公开成分表找共同出现的脂质组合。`,
        domain: `vis`,
      },
      {
        id: `l12`,
        label: `打样对照`,
        desc: `分开检验组分变化和制备工艺。`,
        domain: `vis`,
      },
      {
        id: `l13`,
        label: `珠光评分`,
        desc: `把珠光强度、保持和析出分开记录。`,
        domain: `vis`,
      },
    ],
    dots: [
      [0,1.4,0],
      [1,1.61,0],
      [2,1.47,0],
      [1,0.8,0],
      [1,1.61,0],
      [0,1.54,0],
      [1,1.49,0],
      [0,1.61,0],
      [2,1.61,0],
      [1,1.54,0],
      [1,0.8,0],
      [1,1.5,0],
      [3,1.54,0],
      [1,1.56,0],
      [1,1.49,0],
      [1,0.8,0],
      [0,1.61,0],
      [0,1.4,0],
      [1,1.61,0],
      [1,1.61,0],
      [0,1.61,0],
      [1,1.54,0],
      [2,1.61,0],
      [2,1.54,0],
      [1,1.54,0],
      [1,1.47,0],
      [1,1.4,0],
      [1,1.47,0],
      [2,1.4,0],
      [2,0.8,0],
      [1,1.54,0],
      [1,2.01,1],
      [1,2.2,1],
      [1,1.61,0],
      [0,0.8,0],
      [0,1.5,0],
      [1,1.47,0],
      [1,0.8,0],
      [1,1.47,0],
      [1,1.54,0],
      [1,1.61,0],
      [0,1.56,0],
      [1,1.54,0],
      [1,1.56,0],
      [1,0.8,0],
      [2,1.49,0],
      [1,1.4,0],
      [1,1.25,1],
      [1,1.61,0],
      [1,1.61,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,1.54,0],
      [1,1.47,0],
      [1,0.8,0],
      [1,1.54,0],
      [1,0.8,0],
      [2,1.4,0],
      [1,1.61,0],
      [1,0.8,0],
      [0,1.5,0],
      [1,0.8,0],
      [1,1.54,0],
      [1,1.54,0],
      [1,1.61,0],
      [1,1.5,0],
      [1,1.61,0],
      [2,1.43,0],
      [2,1.61,0],
      [1,0.8,0],
      [1,1.4,0],
      [1,0.8,0],
      [2,1.4,0],
      [1,0.8,0],
      [1,1.54,0],
      [2,1.54,0],
      [1,1.4,0],
      [0,1.54,0],
      [1,1.57,0],
      [1,1.47,0],
      [0,1.54,0],
      [0,1.61,0],
      [0,1.56,0],
      [0,1.61,0],
      [1,1.61,0],
      [1,1.47,0],
      [1,1.61,0],
      [2,1.4,0],
      [1,1.61,0],
      [1,0.8,0],
      [1,1.54,0],
      [2,1.4,0],
      [1,1.47,0],
      [1,0.8,0],
      [1,1.47,0],
      [1,1.61,0],
      [1,0.8,0],
      [1,1.5,0],
      [1,1.54,0],
      [1,1.4,0],
      [1,0.8,0],
      [1,1.54,0],
      [2,2.13,1],
      [2,1.54,0],
      [1,1.61,0],
      [0,1.61,0],
      [1,1.54,0],
      [1,1.61,0],
      [1,1.54,0],
      [1,0.8,0],
      [0,1.54,0],
      [1,0.8,0],
      [0,1.61,0],
      [0,1.61,0],
      [2,1.47,0],
      [0,1.61,0],
      [0,1.61,0],
      [1,1.47,0],
      [4,1.54,0],
      [1,1.5,0],
      [1,1.47,0],
      [1,0.8,0],
      [2,1.4,0],
      [1,0.8,0],
      [1,1.47,0],
      [1,0.8,0],
      [1,1.47,0],
      [1,1.61,0],
      [1,1.61,0],
      [0,1.54,0],
      [1,1.47,0],
      [1,0.8,0],
      [1,1.47,0],
      [2,1.54,0],
      [1,2.01,1],
      [1,0.8,0],
      [1,1.54,0],
      [0,1.47,0],
      [0,1.54,0],
      [0,1.61,0],
      [1,1.47,0],
      [1,1.54,0],
      [1,1.54,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,1.54,0],
      [2,1.61,0],
      [1,1.54,0],
      [1,0.8,0],
      [2,1.61,0],
      [2,1.54,0],
      [1,1.47,0],
      [1,1.47,0],
      [1,0.8,0],
      [0,1.56,0],
      [0,1.54,0],
      [1,0.8,0],
      [2,1.4,0],
      [1,1.54,0],
      [1,0.8,0],
      [1,1.4,0],
      [2,1.54,0],
      [1,1.57,0],
      [1,1.61,0],
      [0,1.54,0],
      [0,2.06,1],
      [1,0.8,0],
      [2,1.61,0],
      [1,0.8,0],
      [1,0.8,0],
      [2,1.54,0],
      [2,1.54,0],
      [1,1.54,0],
      [0,1.49,0],
      [1,1.25,1],
      [2,1.61,0],
      [1,1.54,0],
      [1,1.54,0],
      [1,1.47,0],
      [5,0.8,0],
      [1,1.61,0],
      [0,1.61,0],
      [2,1.61,0],
      [2,1.61,0],
      [1,1.47,0],
      [2,0.8,0],
      [1,1.54,0],
      [1,1.61,0],
      [1,1.61,0],
      [2,1.49,0],
      [1,0.8,0],
      [2,1.54,0],
      [1,1.5,0],
      [1,0.8,0],
      [1,1.4,0],
      [1,1.4,0],
      [2,1.54,0],
      [1,0.8,0],
      [1,1.4,0],
      [1,0.8,0],
      [1,1.47,0],
      [1,1.47,0],
      [1,1.61,0],
      [0,1.54,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,1.61,0],
      [1,1.54,0],
      [1,1.56,0],
      [1,0.8,0],
      [2,1.61,0],
      [0,1.61,0],
      [1,0.8,0],
      [1,1.56,0],
      [1,1.61,0],
      [1,1.47,0],
      [1,1.54,0],
      [0,1.57,0],
      [0,1.61,0],
      [2,1.49,0],
      [1,0.8,0],
      [0,1.4,0],
      [2,2.2,1],
      [0,1.61,0],
      [1,1.61,0],
      [0,1.61,0],
      [1,1.49,0],
      [2,1.47,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,1.61,0],
      [5,1.54,0],
      [1,1.47,0],
      [0,1.5,0],
      [1,1.5,0],
      [0,1.54,0],
      [2,1.47,0],
      [1,1.57,0],
      [1,1.4,0],
      [1,1.25,1],
      [1,0.8,0],
      [0,1.54,0],
      [1,1.54,0],
      [2,1.61,0],
      [1,0.8,0],
      [1,0.8,0],
      [2,1.56,0],
      [1,0.8,0],
      [2,1.54,0],
      [2,1.61,0],
      [2,1.61,0],
      [1,0.8,0],
      [1,1.47,0],
      [1,0.8,0],
      [2,1.4,0],
      [1,0.8,0],
      [1,1.54,0],
      [2,1.54,0],
      [1,0.8,0],
      [1,1.47,0],
      [1,1.47,0],
      [1,1.54,0],
      [2,1.61,0],
      [1,0.8,0],
      [1,1.49,0],
      [1,1.47,0],
      [1,1.54,0],
      [2,1.61,0],
      [1,1.54,0],
      [1,0.8,0],
      [1,1.54,0],
      [2,1.54,0],
      [1,1.47,0],
      [0,0.8,0],
      [1,0.8,0],
      [0,0.8,0],
      [0,1.61,0],
      [1,1.61,0],
      [1,1.54,0],
      [0,1.61,0],
      [2,1.49,0],
      [1,1.54,0],
      [0,0.8,0],
      [2,1.61,0],
      [0,1.56,0],
      [1,0.8,0],
      [2,1.54,0],
      [1,1.47,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,1.54,0],
      [4,1.37,0],
      [4,0.8,0],
      [1,1.47,0],
      [2,1.61,0],
      [1,0.8,0],
      [1,0.8,0],
      [0,1.56,0],
      [1,1.47,0],
      [1,1.31,0],
      [1,1.4,0],
      [0,2.2,1],
      [1,0.8,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,0.8,0],
      [0,1.56,0],
      [4,0.8,0],
      [4,1.47,0],
      [1,1.61,0],
      [2,1.43,0],
      [1,1.47,0],
      [1,1.54,0],
      [1,1.54,0],
      [2,1.47,0],
      [2,1.47,0],
      [1,1.61,0],
      [1,1.54,0],
      [2,1.4,0],
      [1,0.8,0],
      [1,1.61,0],
      [1,1.54,0],
      [1,1.61,0],
      [1,1.61,0],
      [1,1.61,0],
      [1,1.54,0],
      [1,0.8,0],
      [1,1.54,0],
      [1,1.54,0],
      [3,1.4,0],
      [1,1.4,0],
      [1,1.61,0],
      [1,1.61,0],
      [1,1.54,0],
      [1,1.54,0],
      [1,1.47,0],
      [1,1.4,0],
      [1,1.61,0],
      [1,0.8,0],
      [2,1.4,0],
      [1,1.4,0],
      [1,0.8,0],
      [1,1.25,1],
      [1,1.54,0],
      [1,0.8,0],
      [2,0.8,0],
      [1,1.54,0],
      [2,1.4,0],
      [1,0.8,0],
      [1,1.31,0],
      [1,0.8,0],
      [0,1.61,0],
      [1,1.54,0],
      [1,0.8,0],
      [2,1.61,0],
      [0,1.56,0],
      [0,1.61,0],
      [1,1.47,0],
      [1,1.46,0],
      [1,1.54,0],
      [1,1.47,0],
      [1,1.54,0],
      [2,1.54,0],
      [2,1.56,0],
      [1,0.8,0],
      [0,1.37,0],
      [1,0.8,0],
      [1,1.54,0],
      [1,0.8,0],
      [1,0.8,0],
      [2,1.56,0],
      [2,1.47,0],
      [1,1.54,0],
      [4,0.8,0],
      [1,0.8,0],
      [0,1.61,0],
      [2,1.4,0],
      [1,1.54,0],
      [2,1.54,0],
      [1,0.8,0],
      [0,1.4,0],
      [1,0.8,0],
      [1,1.54,0],
      [1,1.54,0],
      [0,1.61,0],
      [2,1.4,0],
      [1,1.54,0],
      [0,0.8,0],
      [1,0.8,0],
      [1,1.47,0],
      [1,1.43,0],
      [1,1.54,0],
      [1,1.54,0],
      [1,1.49,0],
      [1,0.8,0],
      [1,1.47,0],
      [0,1.25,1],
      [1,1.54,0],
      [1,0.8,0],
      [2,1.61,0],
      [1,0.8,0],
      [2,1.56,0],
      [2,1.4,0],
      [2,1.54,0],
      [0,1.54,0],
      [1,1.61,0],
      [1,0.8,0],
      [1,1.61,0],
      [1,1.47,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,1.49,0],
      [1,1.54,0],
      [1,1.54,0],
      [2,1.61,0],
      [2,1.54,0],
      [1,1.61,0],
      [1,1.61,0],
      [1,0.8,0],
      [1,1.47,0],
      [1,1.47,0],
      [1,2.15,1],
      [4,1.37,0],
      [1,1.47,0],
      [2,1.47,0],
      [1,1.47,0],
      [1,1.4,0],
      [1,1.54,0],
      [1,0.8,0],
      [1,1.4,0],
      [2,1.61,0],
      [0,1.5,0],
      [1,1.47,0],
      [0,0.8,0],
      [0,1.54,0],
      [1,0.8,0],
      [1,1.54,0],
      [1,1.57,0],
      [1,1.47,0],
      [0,2.16,1],
      [1,0.8,0],
      [0,1.5,0],
      [1,0.8,0],
      [4,1.54,0],
      [4,1.61,0],
      [1,1.47,0],
      [1,0.8,0],
      [1,0.8,0],
      [0,1.61,0],
      [0,1.54,0],
      [0,1.61,0],
      [2,1.4,0],
      [1,1.61,0],
      [1,0.8,0],
      [1,0.8,0],
      [1,0.8,0],
      [2,1.4,0],
      [2,1.54,0],
      [1,0.8,0],
      [1,1.54,0],
      [1,1.61,0],
      [1,0.8,0],
      [0,1.61,0],
      [1,1.61,0],
      [1,1.56,0],
      [1,0.8,0],
      [1,1.61,0],
      [1,0.8,0],
      [0,0.8,0],
      [1,1.61,0],
      [1,1.49,0],
      [0,1.61,0],
      [0,0.8,0],
      [1,0.8,0],
      [2,1.54,0],
      [1,0.8,0],
      [0,1.61,0],
      [0,0.8,0],
      [1,1.54,0],
      [1,1.57,0],
      [1,1.5,0],
      [2,1.54,0],
      [1,1.4,0],
      [0,1.5,0],
      [1,0.8,0],
      [1,1.61,0],
      [1,1.47,0],
      [1,0.8,0],
      [1,0.8,0],
      [2,1.54,0],
      [1,0.8,0],
      [1,1.54,0],
      [2,1.47,0],
      [1,1.99,1],
      [1,1.4,0],
      [1,1.47,0],
      [1,1.4,0],
      [2,1.47,0],
      [1,1.61,0],
      [1,1.54,0],
      [1,1.61,0],
      [3,0.8,0],
      [1,1.47,0],
      [2,0.8,0]
    ],
    groups: ["AI与Codex","视频创作与剪辑","视觉设计与PPT","市场客户与商业提案","工作方法与效率","专业主题"],
    edges: [
      [0,7],
      [1,89],
      [1,18],
      [2,300],
      [2,88],
      [2,435],
      [4,280],
      [4,13],
      [4,367],
      [5,282],
      [5,358],
      [5,130],
      [6,290],
      [6,284],
      [6,146],
      [7,476],
      [8,260],
      [9,469],
      [9,128],
      [9,46],
      [11,271],
      [11,197],
      [12,184],
      [12,427],
      [13,503],
      [13,280],
      [14,421],
      [14,341],
      [14,233],
      [16,467],
      [16,41],
      [16,455],
      [17,228],
      [17,117],
      [18,96],
      [19,91],
      [19,411],
      [20,220],
      [21,65],
      [22,204],
      [23,300],
      [24,67],
      [24,107],
      [24,434],
      [25,127],
      [25,129],
      [25,152],
      [26,361],
      [27,428],
      [28,331],
      [28,270],
      [28,286],
      [30,337],
      [31,393],
      [32,361],
      [32,393],
      [32,444],
      [33,271],
      [36,428],
      [38,262],
      [39,325],
      [40,148],
      [40,475],
      [40,229],
      [41,78],
      [41,244],
      [42,91],
      [42,468],
      [43,77],
      [43,268],
      [43,507],
      [45,289],
      [45,409],
      [48,253],
      [48,92],
      [48,104],
      [49,320],
      [49,229],
      [49,475],
      [53,164],
      [53,178],
      [54,409],
      [56,65],
      [58,374],
      [59,335],
      [63,435],
      [63,419],
      [63,265],
      [64,282],
      [64,85],
      [65,219],
      [68,304],
      [68,271],
      [68,287],
      [69,168],
      [69,176],
      [69,270],
      [71,434],
      [71,409],
      [73,318],
      [73,286],
      [75,128],
      [76,214],
      [79,361],
      [79,393],
      [79,444],
      [80,417],
      [81,304],
      [81,166],
      [81,214],
      [82,155],
      [82,329],
      [83,116],
      [83,221],
      [84,481],
      [84,174],
      [85,469],
      [85,275],
      [86,159],
      [86,468],
      [87,96],
      [88,204],
      [88,253],
      [89,173],
      [89,255],
      [92,253],
      [92,108],
      [93,340],
      [95,314],
      [95,227],
      [96,109],
      [99,216],
      [99,475],
      [99,371],
      [102,435],
      [102,419],
      [102,265],
      [103,405],
      [103,331],
      [104,214],
      [104,164],
      [106,139],
      [108,449],
      [111,446],
      [113,166],
      [113,182],
      [114,481],
      [114,165],
      [114,359],
      [115,274],
      [115,324],
      [116,155],
      [117,304],
      [117,467],
      [118,127],
      [118,141],
      [119,294],
      [121,331],
      [121,257],
      [123,226],
      [123,486],
      [125,284],
      [125,227],
      [127,322],
      [128,469],
      [129,209],
      [130,453],
      [131,189],
      [133,353],
      [134,405],
      [134,461],
      [137,507],
      [138,182],
      [138,113],
      [140,359],
      [140,476],
      [140,220],
      [141,91],
      [141,137],
      [142,281],
      [143,302],
      [143,396],
      [143,401],
      [146,267],
      [146,317],
      [147,405],
      [148,301],
      [148,273],
      [150,230],
      [151,174],
      [152,329],
      [153,280],
      [153,457],
      [155,436],
      [156,182],
      [156,106],
      [158,286],
      [159,468],
      [162,300],
      [164,313],
      [165,481],
      [165,359],
      [166,238],
      [168,184],
      [168,420],
      [173,227],
      [173,328],
      [176,297],
      [177,328],
      [178,317],
      [179,233],
      [179,340],
      [179,344],
      [181,356],
      [181,397],
      [181,363],
      [183,129],
      [183,252],
      [184,427],
      [185,491],
      [187,335],
      [189,328],
      [189,1],
      [190,407],
      [192,314],
      [195,340],
      [196,390],
      [197,312],
      [199,233],
      [201,67],
      [201,53],
      [202,320],
      [203,241],
      [203,504],
      [204,505],
      [209,422],
      [209,338],
      [210,320],
      [211,235],
      [213,314],
      [213,471],
      [213,274],
      [216,465],
      [216,490],
      [217,329],
      [218,38],
      [218,428],
      [220,476],
      [221,449],
      [222,382],
      [222,502],
      [224,226],
      [225,374],
      [226,439],
      [228,287],
      [228,297],
      [230,366],
      [234,411],
      [241,282],
      [245,457],
      [246,252],
      [246,297],
      [249,403],
      [249,260],
      [251,263],
      [251,270],
      [252,358],
      [257,471],
      [257,425],
      [264,293],
      [265,419],
      [267,290],
      [267,376],
      [281,424],
      [283,176],
      [284,356],
      [289,417],
      [293,426],
      [301,316],
      [302,471],
      [303,341],
      [310,449],
      [313,467],
      [315,390],
      [319,251],
      [327,356],
      [336,464],
      [337,386],
      [338,491],
      [338,501],
      [339,498],
      [341,496],
      [343,497],
      [347,431],
      [350,418],
      [350,229],
      [362,245],
      [363,397],
      [364,434],
      [365,422],
      [369,355],
      [376,396],
      [379,23],
      [381,424],
      [387,483],
      [387,503],
      [387,490],
      [388,287],
      [394,38],
      [394,159],
      [395,327],
      [397,327],
      [407,249],
      [416,421],
      [418,67],
      [424,450],
      [426,497],
      [426,407],
      [427,197],
      [430,490],
      [432,474],
      [432,422],
      [436,116],
      [443,500],
      [454,455],
      [462,73],
      [464,421],
      [479,326],
      [479,446]
    ],
    selected: 304,
  },
  ps = -0.331,
  ms = Math.cos(ps),
  hs = Math.sin(ps),
  gs = (e, t) => Math.log(0.17 + e) * 2.59 + t * 2.0944 + 0.37;
function _s(e) {
  return () => (e = (Math.imul(e, 1664525) + 1013904223) >>> 0) / 4294967296;
}
function vs(e, t, n) {
  let { yaw: r, pitch: i, zoom: a } = e,
    o = Math.cos(r),
    s = Math.sin(r),
    c = Math.cos(i),
    l = Math.sin(i),
    u = Math.min(t * 0.444, n * 0.605) * a,
    d = t * 0.496,
    f = n * 0.505;
  function p(e, t, n) {
    let r = e * o - t * s,
      i = t * o + e * s,
      a = i * c - n * l,
      p = i * l + n * c,
      m = u / (1 - p * 0.152);
    return [d + m * (ms * r - hs * a), f + m * (hs * r + ms * a), p];
  }
  return { point: p, span: u, cx: d, cy: f, rotation: [o, s, c, l] };
}
function ys(e) {
  let t = _s(70231),
    n = new Float32Array(e * 7),
    r = () => t() + t() + t() - 1.5;
  for (let i = 0; i < e; i++) {
    let a = 0.03 + t() ** 0.84 * 1.085,
      o = i % 3,
      s = i < e * 0.085,
      c = i > e * 0.815,
      l = i % 6 == 3,
      u =
        gs(a, o) +
        r() * (l ? 1.94 : 0.55 + 0.1 * a) +
        0.06 * Math.sin(a * 24 + o),
      d = r() * (l ? 0.145 : 0.023 + 0.028 * a),
      f = t(),
      p = t();
    c
      ? ((a = 0.015 + 0.47 * t() ** 1.7),
        (u = t() * 6.283185),
        (d = r() * 0.211 * (0.9 - a)),
        (f *= 0.82))
      : s &&
        ((u = t() * 6.283185),
        (a = 0.22 + 2.12 * Math.sqrt(t())),
        (d = r() * 2));
    let m = a * Math.cos(u),
      h = a * Math.sin(u);
    n.set([m, h, d, f ** 4.7, p, s ? 2 : +!!c, t()], i * 7);
  }
  return n;
}
var bs = `#version 300 es
precision highp float;
out vec2 uv;
void main(){
 vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 uv=q;gl_Position=vec4(q*2.-1.,0.,1.);
}`,
  xs = `#version 300 es
precision highp float;
in vec2 uv;out vec4 frag;
float hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float fBm(vec2 p){
 float f=0.,a=.51;
 for(int i=0;i<6;i++){
   f+=a*noise(p);
   p=mat2(1.71,1.14,-1.14,1.71)*p+vec2(17.8,2.1);a*=.51;
 }
 return f;
}
void main(){
 vec2 q=(uv-.5)*2.84;
 float r=length(q);
 float pitch=log(.17+r)*2.59+.37;
 float curl=pitch+.27*(noise(q*4.7)-.5)+.10*(fBm(q*46.)-.52);
 vec2 flow=vec2(dot(q,vec2(cos(curl),sin(curl))),dot(q,vec2(-sin(curl),cos(curl))));
 float a=atan(flow.y,flow.x);
 float gas=fBm(flow*5.2+9.62),motes=fBm(q*39.+vec2(r*29.1,gas));
 float shift=gas*.61+.33*motes+.028*sin(23.*r+.4);
 float turn=a+shift-.482;
 float spiral=.5+.5*cos(3.*turn);
 float filament=.5+.5*cos(turn*6.+.52*sin(24.*r+2.21));
 float cloud=pow(spiral,5.)*.68+pow(filament,6.)*.27+.15;
 float foci=fBm(flow*vec2(6.4,12.1)+motes*.26);
 float fracture=pow(.5+.5*cos(turn*3.-.93),7.);
 float dust=clamp(fracture*(1.41*foci+.34*motes)+.3*gas,.0,1.);
 float rag=fBm(q*82.+flow*31.-gas*2.);
 float intensity=(.22+.96*gas)*(.27+1.45*motes)*(.28+2.2*foci*foci)*(.52+rag);
 float clumps=smoothstep(.54,.87,.37*foci+.48*rag+.32*motes-.008);
 float shells=.50+.50*cos(9.*turn+foci*6.);
 float ends=1.-smoothstep(.61,1.27,r+.16*gas-.08);
 vec3 tint=mix(vec3(.24,.44,.71),vec3(.65,.83,.98),smoothstep(.24,.80,gas));
 tint=mix(tint,vec3(.88,.46,.42),smoothstep(.53,.83,foci)*.64);
 vec3 light=tint*cloud*intensity*(.44+.30*gas)*(.86-.37*r);
 light+=vec3(.12,.21,.36)*(.62+gas)*exp(-r*1.54);
 light+=vec3(.77,.532,.282)*exp(-r*r*15.)*(.49+gas*.46);
 light+=vec3(.26,.44,.61)*(.33+.67*shells)*clumps*(.15+.85*spiral)*(1.-.5*r);
 light+=vec3(.42,.137,.098)*pow(clumps,3.)*smoothstep(.32,.55,r);
 light*=1.-.63*dust*smoothstep(.02,.19,r);
 light+=vec3(.79,.66,.48)*exp(-r*17.2);
 light*=ends;
 frag=vec4(clamp(light,0.,1.),dust*ends);
}`,
  Ss = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 frag;
uniform sampler2D map;
uniform vec2 viewport,center;
uniform float span,t;
uniform vec4 spin;
vec2 rot(vec2 v){return vec2(dot(v,spin.xy),dot(v,vec2(-spin.y,spin.x)));}
void main(){
 vec2 screen=vec2(uv.x,1.-uv.y);
 vec2 q=(screen*viewport-center)/span;
 vec2 diskPlane=vec2(dot(q,vec2(.945714,-.325)),dot(q,vec2(.325,.945714)));
 float b=diskPlane.y/max(.09,spin.z+diskPlane.y*spin.w*.152);
 vec2 p=rot(vec2(diskPlane.x*(1.-.152*b*spin.w),b));
 float r=length(p);
 vec2 st=.5+p/2.84;
 vec4 cold=texture(map,st);
 vec2 v=vec2(-p.y,p.x);
 vec4 hot=texture(map,.5+(p+v*(.025+.018*sin(r*14.-t*.13)))/2.84);
 float falloff=1.-smoothstep(1.09,1.36,r);
 vec3 light=mix(cold.rgb,hot.rgb,.19)*falloff;
 vec2 halo=diskPlane*vec2(1.,1.42);
 float core=length(halo);
 float flare=exp(-core*6.41);
 vec3 base=vec3(.006,.015,.032)+vec3(.026,.068,.111)*exp(-core*core*1.55);
 base+=vec3(.016,.036,.073)*exp(-abs((diskPlane.y-.08)+.08*sin(diskPlane.x*4.))*4.2);
 vec3 rgb=base+light*vec3(.68,.83,.95);
 rgb+=vec3(.43,.227,.08)*flare+vec3(.52,.43,.26)*exp(-core*40.);
 rgb+=vec3(.26,.163,.094)*exp(-abs(diskPlane.y)*145.-abs(diskPlane.x)*4.7);
 rgb*=1.-.48*cold.a*falloff*smoothstep(.035,.185,r)*smoothstep(-.12,.06,diskPlane.y);
 rgb+=vec3(.047,.086,.112)*exp(-abs(diskPlane.y)*2.4)*falloff;
 rgb=rgb/(.97+rgb*.26);
 rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5)*.013;
 frag=vec4(rgb,1.);
}`,
  Cs = `#version 300 es
precision highp float;
layout(location=0) in vec3 coord;
layout(location=1) in vec4 salt;
uniform vec2 viewport,center;
uniform float span,t,unit;
uniform vec4 spin;
out vec3 shade;
out float radius;
void main(){
 float d=length(coord.xy);
 vec2 v=coord.xy;
 float sway=.082*sin(.137*t+.35*d)/(.48+d);
 v=mat2(cos(sway),sin(sway),-sin(sway),cos(sway))*v;
 vec2 disk=mat2(spin.x,spin.y,-spin.y,spin.x)*v;
 float depth=dot(vec2(disk.y,coord.z),spin.wz);
 float z=1./(1.-depth*.152);
 float bright=salt.x;
 vec2 diskPlane=vec2(disk.x,disk.y*spin.z-coord.z*spin.w);
 vec2 shifted=mat2(.945714,-.325,.325,.945714)*diskPlane;
 vec2 pixel=center+span*z*shifted;
 float warm=clamp(.09+salt.y*.5+max(0.,.44-d)*1.34,0.,1.);
 bool voidStar=salt.z>1.5;
 if(voidStar){
   pixel=viewport*fract(coord.xy*vec2(.73,.61)+.008*spin.xy*(coord.z+1.4));
   depth=0.;
 }
 vec3 ice=mix(vec3(.32,.52,.83),vec3(.76,.91,1.),warm);
 ice=mix(ice,vec3(.99,.69,.43),smoothstep(.39,.7,warm));
 if(salt.y>.955)ice=vec3(.82,.49,.38);
 float outer=1.-smoothstep(.77,1.17,d);
 float energy=mix(.061,.38,bright)*(.85+.27*sin(1.86*t+63.*salt.w));
 energy*=voidStar?.67:outer*(.86+.42*depth)*mix(.41,1.,smoothstep(.026,.24,d));
 shade=ice*energy;
 float sz=clamp(z*(1.24+2.34*bright)*(.88+salt.w*.74),1.2,5.5)*unit;
 if(voidStar)sz*=(.75+salt.w*.42);
 radius=bright;
 gl_PointSize=max(1.02,sz);
 gl_Position=vec4(pixel/viewport*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`,
  ws = `#version 300 es
precision mediump float;
in vec3 shade;
in float radius;
out vec4 frag;
void main(){
 vec2 uv=gl_PointCoord-.5;
 float f=dot(uv,uv);
 frag=vec4(shade*(exp(-f*28.)+.16*radius*exp(-f*13.)),1.);
}`;
function Ts(e, t, n) {
  let r = e.getContext(`webgl2`, {
    alpha: !1,
    antialias: !1,
    depth: !1,
    premultipliedAlpha: !1,
    powerPreference: `low-power`,
  });
  if (!r) return null;
  let i = [];
  function a(e, t) {
    let n = r.createProgram();
    for (let [i, a] of [
      [r.VERTEX_SHADER, e],
      [r.FRAGMENT_SHADER, t],
    ]) {
      let e = r.createShader(i);
      r.shaderSource(e,a);r.compileShader(e);
      (r.attachShader(n, e), r.deleteShader(e));
    }
    r.linkProgram(n);
    return ()=>{
    if (!r.getProgramParameter(n, r.LINK_STATUS))
      throw Error(r.getProgramInfoLog(n));
    i.push(() => r.deleteProgram(n));
    let a = [`viewport`, `center`, `spin`, `t`, `span`, `unit`].map((e) =>
      r.getUniformLocation(n, e),
    );
    return (e, t, i, o, s) => {
      (r.useProgram(n),
        e &&
          (r.uniform2f(a[0], t, i),
          r.uniform2f(a[1], e.cx, e.cy),
          r.uniform4fv(a[2], e.rotation),
          r.uniform1f(a[3], s),
          r.uniform1f(a[4], e.span),
          r.uniform1f(a[5], o)));
    };
  }
  }
  const jobs=[a(bs,xs),a(bs,Ss),a(Cs,ws)];
  let o = jobs[0](),
    s = jobs[1](),
    c = jobs[2](),
    l = n ? 896 : 1536,
    u = r.createTexture();
  (r.bindTexture(r.TEXTURE_2D, u),
    r.texImage2D(
      r.TEXTURE_2D,
      0,
      r.RGBA,
      l,
      l,
      0,
      r.RGBA,
      r.UNSIGNED_BYTE,
      null,
    ),
    r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR_MIPMAP_LINEAR),
    r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR),
    r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE),
    r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE));
  let d = r.createFramebuffer();
  if (
    (r.bindFramebuffer(r.FRAMEBUFFER, d),
    r.framebufferTexture2D(
      r.FRAMEBUFFER,
      r.COLOR_ATTACHMENT0,
      r.TEXTURE_2D,
      u,
      0,
    ),
    r.checkFramebufferStatus(r.FRAMEBUFFER) !== r.FRAMEBUFFER_COMPLETE)
  )
    throw Error(`star map buffer`);
  (r.viewport(0, 0, l, l),
    o(),
    r.drawArrays(r.TRIANGLES, 0, 3),
    r.bindFramebuffer(r.FRAMEBUFFER, null),
    r.deleteFramebuffer(d),
    r.generateMipmap(r.TEXTURE_2D));
  let f = r.createBuffer();
  return (
    r.bindBuffer(r.ARRAY_BUFFER, f),
    r.bufferData(r.ARRAY_BUFFER, t, r.STATIC_DRAW),
    r.vertexAttribPointer(0, 3, r.FLOAT, !1, 28, 0),
    r.enableVertexAttribArray(0),
    r.vertexAttribPointer(1, 4, r.FLOAT, !1, 28, 12),
    r.enableVertexAttribArray(1),
    {
      mode: `webgl`,
      draw(n, i, a, o, l) {
        (r.viewport(0, 0, e.width, e.height),
          r.disable(r.BLEND),
          s(n, i, a, o, l),
          r.drawArrays(r.TRIANGLES, 0, 3),
          r.enable(r.BLEND),
          r.blendFunc(r.ONE, r.ONE),
          c(n, i, a, o, l),
          r.drawArrays(r.POINTS, 0, t.length / 7));
      },
      dispose() {
        (i.forEach((e) => e()),
          r.deleteTexture(u),
          r.deleteBuffer(f),
          r.getExtension(`WEBGL_lose_context`)?.loseContext());
      },
    }
  );
}
function Es(e, t) {
  let n = e.getContext(`2d`),
    r = [`#315e9a`, `#bbd6fa`, `#ffa377`].map((e) => {
      let t = document.createElement(`canvas`);
      t.width = t.height = 48;
      let n = t.getContext(`2d`),
        r = n.createRadialGradient(24, 24, 0, 24, 24, 24);
      return (
        r.addColorStop(0, e),
        r.addColorStop(0.45, e + `42`),
        r.addColorStop(1, e + `00`),
        (n.fillStyle = r),
        n.fillRect(0, 0, 48, 48),
        t
      );
    });
  return {
    mode: `canvas`,
    draw(e, i, a, o, s) {
      if (n) {
        (n.setTransform(o, 0, 0, o, 0, 0),
          (n.globalAlpha = 1),
          (n.globalCompositeOperation = `source-over`),
          (n.fillStyle = `#040c19`),
          n.fillRect(0, 0, i, a),
          (n.globalCompositeOperation = `lighter`),
          (n.globalAlpha = 0.18),
          n.drawImage(
            r[0],
            e.cx - e.span,
            e.cy - e.span,
            e.span * 2,
            e.span * 2,
          ));
        for (let i = 0; i < t.length; i += 7) {
          let [a, o, s] = e.point(t[i], t[i + 1], t[i + 2]),
            c = t[i + 3],
            l = t[i + 5],
            u = (i % 4 ? 1 + c * 1.9 : 6 + 4 * c) * (e.span / 345 + 0.52);
          ((n.globalAlpha = (i % 4 ? 0.34 : 0.118) * (0.75 + 0.18 * s)),
            n.drawImage(
              r[l === 1 ? 2 : +(t[i + 4] > 0.61)],
              a - u,
              o - u,
              2 * u,
              2 * u,
            ));
        }
        ((n.globalAlpha = 0.81),
          n.drawImage(
            r[2],
            e.cx - e.span * 0.24,
            e.cy - e.span * 0.24,
            e.span * 0.48,
            e.span * 0.48,
          ));
      }
    },
    dispose() {},
  };
}

// The interactive hit canvas stays on the UI thread. A worker compiles the sky
// and draws into its own surface. At most one camera update can be in flight.
function atlasThread(){
 let sky,film,stars
 self.onmessage=({data})=>{
  try{
   if(data.seed){stars=ys(data.small?25000:61000);return}
   if(data.start){
    film=data.film
    film.addEventListener('webglcontextlost',()=>self.postMessage('failed'))
    sky=Ts(film,stars||ys(data.small?25000:61000),data.small);stars=null
    self.postMessage(sky?'ready':'failed')
   }else{
    const {w,h,size,view,time}=data
    const x=Math.round(w*size),y=Math.round(h*size)
    if(film.width!==x)film.width=x
    if(film.height!==y)film.height=y
    sky.draw(view,w,h,size,time)
    self.postMessage('painted')
   }
  }catch(e){self.postMessage('failed')}
 }
}
const skySeeds=new Map();
function skyCache(small){
  if(!skySeeds.has(small))skySeeds.set(small,ys(small?2200:4700));
  return skySeeds.get(small);
}
let seedTask,expireSeed,seedRequested=false
function startThread(){
 const code=[_s,ys,Ts,atlasThread].map(f=>f.toString()).join('\n')+
   '\nconst gs='+gs.toString()+',bs='+JSON.stringify(bs)+',xs='+JSON.stringify(xs)+',Ss='+JSON.stringify(Ss)+',Cs='+JSON.stringify(Cs)+',ws='+JSON.stringify(ws)+';atlasThread()'
 const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
 let worker
 try{worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
 return worker
}
function releaseSeed(){
 clearTimeout(expireSeed);seedTask?.worker.terminate();seedTask=null
}
function prepareSkySurface(){
 if(seedRequested || document.hidden || location.hash || navigator.connection?.saveData ||
   (navigator.hardwareConcurrency||4)<6 || (navigator.deviceMemory||8)<6 ||
   !HTMLCanvasElement.prototype.transferControlToOffscreen || typeof Worker!=='function')return
 try{
   const small=matchMedia('(max-width:699px)').matches
   const layer=document.createElement('canvas');layer.className='galaxy-film';layer.setAttribute('aria-hidden','true')
   const film=layer.transferControlToOffscreen()
   const worker=startThread()
   const item=seedTask={worker,layer,small,ready:false}
   seedRequested=true
   worker.onmessage=({data})=>{
     if(seedTask!==item)return
     if(data==='ready')item.ready=true
     if(data==='failed')releaseSeed()
   }
   worker.onerror=()=>{if(seedTask===item)releaseSeed()}
   worker.postMessage({start:true,small,film},[film])
   expireSeed=setTimeout(releaseSeed,60000)
 }catch{releaseSeed()}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseSeed()})
function prepareThread(){
 if(seedRequested||document.hidden||!HTMLCanvasElement.prototype.transferControlToOffscreen||typeof Worker!=='function')return
 seedRequested=true
 try{
   const small=matchMedia('(max-width:699px)').matches
   const worker=startThread();seedTask={small,worker}
   worker.onerror=()=>{if(seedTask?.worker===worker)releaseSeed()}
   worker.postMessage({seed:true,small})
   expireSeed=setTimeout(releaseSeed,30000)
 }catch{releaseSeed()}
}
window.addEventListener('pagehide',releaseSeed)
function threadedSky(canvas,small){
 const warm=seedTask?.small===small && seedTask?.layer ? seedTask : null
 const layer=warm?.layer || canvas.cloneNode(false)
 const film=warm?null:layer.transferControlToOffscreen()
 let worker;
 if(seedTask?.small===small){
   worker=seedTask.worker;seedTask=null;clearTimeout(expireSeed)
 }else{releaseSeed();worker=startThread()}
 const preview=Es(canvas,skyCache(small))
 let previewPainted=false,waiting=false,ready=!!warm?.ready,painted=false,last,latest,closed=false
 layer.style.pointerEvents='none'
 layer.style.opacity='0'
 layer.style.transition=matchMedia('(prefers-reduced-motion: reduce)').matches?'none':'opacity .24s ease-out'
 canvas.after(layer)
 const flush=()=>{
  if(!ready||waiting||!latest||closed)return
  waiting=true
  worker.postMessage(latest)
  latest=null
 }
 function stop(){
   if(closed)return
   closed=true;ready=false;painted=false
   worker.terminate()
   layer.remove()
   canvas.style.opacity=''
   canvas.dataset.sky='canvas'
   if(canvas.isConnected && last)preview.draw(...last)
 }
 worker.onmessage=({data})=>{
  if(closed)return
  if(data==='failed'){stop();return}
  ready=true;waiting=false
  if(data==='painted'&&!painted){
   painted=true
   layer.style.opacity='1'
   canvas.dataset.sky='webgl-worker'
   setTimeout(()=>{if(!closed)canvas.style.opacity='0'},290)
  }
  flush()
 }
 worker.onerror=stop
 if(!warm)worker.postMessage({start:true,small,film},[film])
 return {mode:'thread',canvas,
   draw(e,w,h,size,time){
    last=[e,w,h,size,time]
    if(!painted&&(closed||!previewPainted||performance.now()-previewPainted>90)){preview.draw(...last);previewPainted=performance.now()}
    if(closed)return
    latest={view:{cx:e.cx,cy:e.cy,span:e.span,rotation:e.rotation},w,h,size,time}
    flush()
   },
   dispose(){last=null;stop();preview.dispose()}
 }
}
function Ds(e, t = !1) {
  let n = e.querySelector(`canvas`),
    r = matchMedia('(max-width:699px)').matches,
    i;
  try {
    if(!t && typeof Worker==='function' && HTMLCanvasElement.prototype.transferControlToOffscreen){
      try{return threadedSky(n,r)}catch{}
    }
    t || (i = Ts(n, ys(r ? 25e3 : 61e3), r));
  } catch (e) {
    console.warn(`Galaxy fallback`, e);
  }
  if (!i) {
    let e = n.cloneNode(!1);
    (n.replaceWith(e), (n = e), (i = Es(n, ys(r ? 3600 : 8100))));
  }
  return { canvas: n, ...i };
}
var Os = (e, t, n) => Math.max(t, Math.min(n, e)),
  ks = $.dots.map((e) => e[1]).sort((e, t) => e - t),
  As = ks[Math.ceil(0.8 * ks.length) - 1],
  js = ["未使用未验证","已验证或已使用"],
  Ms = (e) => e === $.selected ? "调研图表" : $.groups[$.dots[e][0]],
  Ns = $.dots
    .flatMap((e, t) => (e[2] === 1 ? [t] : []))
    .sort((e, t) => Number(t === $.selected) - Number(e === $.selected)),
  Ps = $.dots.map(() => []);
for (let [e, t] of $.edges) (Ps[e].push(t), Ps[t].push(e));
var Fs = [
  `#92ceff`,
  `#b2daff`,
  `#c9c1fb`,
  `#e7c5ff`,
  `#77e9db`,
  `#fce2dd`,
  `#ffbf72`,
];
function Is(e) {
  let t = document.createElement(`canvas`);
  t.width = t.height = 96;
  let n = t.getContext(`2d`),
    r = n.createRadialGradient(48, 48, 0, 48, 48, 48);
  for (let [t, n] of [
    [0, `ff`],
    [0.06, `ef`],
    [0.13, `83`],
    [0.26, `40`],
    [0.48, `18`],
    [1, `00`],
  ])
    r.addColorStop(t, e + n);
  return ((n.fillStyle = r), n.fillRect(0, 0, 96, 96), t);
}
function Ls() {
  let e = 2738;
  function t() {
    return (e = (Math.imul(e, 1664525) + 1013904223) >>> 0) / 4294967296;
  }
  let n = () => t() + t() + t() - 1.5,
    r = $.groups.map(() => 0),
    i = $.dots.map(([e, i, a], o) => {
      let s = r[e]++,
        c = 0.19 + Math.sqrt(t()) * 0.815,
        l = gs(c, (e + (s % 3)) % 3) + n() * 0.29,
        u = {
          i: o,
          g: e,
          w: i,
          l: a,
          x: c * Math.cos(l),
          y: c * Math.sin(l),
          z: n() * 0.102,
          u: 0,
          v: 0,
          d: 0,
          seed: t() * 6.28,
        };
      if (a === 1) {
        const slot = Ns.indexOf(o);
        const radius = [0.66,0.88,0.41,0.76,0.53][Math.floor(slot / 3)];
        const angle = gs(radius, slot % 3) + 0.03;
        u.x = radius * Math.cos(angle);
        u.y = radius * Math.sin(angle);
        u.z = 0.053 * Math.cos(2 * slot);
      }
      return u;
    });
  for (let [e, t] of Ps[$.selected].entries()) {
    let n = i[t],
      r = i[$.selected];
    if (n.l === 1) continue;
    let a = 2.095 * e + 1.16,
      o = 0.3 + 0.04 * e;
    ((n.x = r.x + o * Math.cos(a)),
      (n.y = r.y + o * Math.sin(a)),
      (n.z = r.z + 0.045 * e - 0.06));
  }
  return i;
}
var Rs = () => ({ yaw: -0.18, pitch: 1.043, zoom: 1 });
function zs(e, t) {
  let n = e.querySelector(`.galaxy-space`),
    r = e.querySelector(`.galaxy-hit`),
    i = Ds(n),
    a = r.getContext(`2d`),
    o = Ls(),
    s = Fs.map(Is),
    c = matchMedia(`(prefers-reduced-motion:reduce)`),
    l = 0,
    u = 0,
    d = 1,
    f = 0,
    p = 0,
    m = 0,
    h = $.selected,
    g = -1,
    _ = !1,
    v = !0,
    y = -1,
    b = 0,
    x = Rs(),
    S = Rs(),
    C = new Set(o.map((e) => e.i)),
    w = c.matches,
    ee = !1,
    T = null,
    te = 0,
    ne = 0,
    re = !1,
    ie = !1,
    ae = 0,
    oe = new Map(),
    E = e.querySelector(`[data-sky=spin]`),
    se = e.querySelector(`.hover-tip`);
  function ce() {
    (E.setAttribute(`aria-label`, w ? `继续旋转` : `暂停旋转`),
      (E.title = w ? `继续旋转` : `暂停旋转`),
      E.setAttribute(`aria-pressed`, String(!w)));
  }
  ce();
  function le() {
    if (
      ((l = n.clientWidth),
      (u = n.clientHeight),
      (d = Math.min(
        devicePixelRatio,
        innerWidth < 780 ? 1.55 : 1.55,
        Math.sqrt(195e4 / (l * u)),
      )),
      l && u)
    ) {
      for (let e of [i.canvas, r]) {
        let t = Math.round(l * d),
          n = Math.round(u * d);
        (e.width !== t || e.height !== n) && ((e.width = t), (e.height = n));
      }
      ((n.dataset.render = i.mode), D());
    }
  }
  function D() {
    !m &&
      !_ &&
      v &&
      !document.hidden &&
      l > 0 &&
      u > 0 &&
      (m = requestAnimationFrame(fe));
  }
  function ue(e, t, n) {
    let r = e.u,
      i = e.v,
      o = n ? 1 : 0.72,
      s = n ? 15 : 10;
    ((a.strokeStyle = e.l ? (n ? `#fff3d1` : `#ffce82`) : `#b4dcff`),
      (a.lineWidth = n ? 1.18 : 0.86),
      (a.globalAlpha = o),
      a.beginPath());
    for (let e = 0; e < 4; e++) {
      let t = e * Math.PI * 0.5 + 0.18;
      (a.moveTo(r + s * Math.cos(t), i + s * Math.sin(t)),
        a.arc(r, i, s, t, t + 1.2));
    }
    (a.stroke(), a.beginPath());
    for (let e = 0; e < 4; e++) {
      let t = e * Math.PI * 0.5;
      (a.moveTo(r + Math.cos(t) * (s - 4), i + Math.sin(t) * (s - 4)),
        a.lineTo(r + Math.cos(t) * (s + 3), i + Math.sin(t) * (s + 3)));
    }
    if ((a.stroke(), n)) {
      let t = r > l * 0.5,
        n = i < 57,
        o = r + (t ? -37 : 37),
        s = i + (n ? 34 : -31);
      ((a.lineWidth = 0.85),
        (a.globalAlpha = 0.88),
        a.beginPath(),
        a.moveTo(r + (t ? -13 : 13), i + (n ? 11 : -11)),
        a.lineTo(o, s),
        a.lineTo(o + (t ? -12 : 12), s),
        a.stroke(),
        (a.font = `500 12px "IBM Plex Mono",monospace`),
        (a.textBaseline = `middle`),
        (a.textAlign = t ? `right` : `left`));
      let c = o + (t ? -15 : 15);
      ((a.strokeStyle = `rgba(5,17,31,.9)`),
        (a.lineWidth = 3.2),
        (a.lineJoin = `round`),
        a.strokeText(Ms(e.i), c, s),
        (a.fillStyle = e.l ? `#ffebc4` : `#d6edff`),
        a.fillText(Ms(e.i), c, s));
    }
    a.globalAlpha = 1;
  }
  document.addEventListener("orbit-open",ev=>{if(V(f)===null)E(ev.detail)});function de(light,stamp) {
    let e = vs(x, l, u);
    // Only the decorative film may lag a drag. Reproject every pickable star at full resolution.
    if(!light || stamp-lastFilm>=50){
      lastFilm=stamp;
      i.draw(e,l,u,d,f);
    }
    (
      a.setTransform(d, 0, 0, d, 0, 0),
      a.clearRect(0, 0, l, u));
    let t = l < 480,
      n = t ? 0.786 : 1;
    for (let t of o) [t.u, t.v, t.d] = e.point(t.x, t.y, t.z);
    let p = g >= 0 ? g : h,
      m = Ps[p] || [];
    a.lineCap = `round`;
    for (let e of m) {
      if (!C.has(e)) continue;
      let n = o[p],
        r = o[e],
        i = (f * 0.236 + e * 0.618) % 1,
        l = (n.u + r.u) * 0.5 - (r.v - n.v) * 0.121,
        u = (n.v + r.v) * 0.5 + (r.u - n.u) * 0.121;
      ((a.strokeStyle = `#d7eaff94`),
        (a.lineWidth = 1),
        a.beginPath(),
        a.moveTo(n.u, n.v),
        a.quadraticCurveTo(l, u, r.u, r.v),
        a.stroke());
      let d = (1 - i) * (1 - i) * n.u + 2 * (1 - i) * i * l + i * i * r.u,
        m = (1 - i) * (1 - i) * n.v + 2 * (1 - i) * i * u + i * i * r.v;
      (c.matches ||
        (a.drawImage(s[2], d - 8, m - 8, 16, 16),
        (a.fillStyle = `#fff9ee`),
        a.beginPath(),
        a.arc(d, m, 1.1, 0, 6.284),
        a.fill()),
        (a.strokeStyle = `#bbe9ff`),
        a.beginPath(),
        a.arc(r.u, r.v, t ? 4.8 : 6.4, 0, 6.284),
        a.stroke());
    }
    for (let e = 0; e < 2; e++)
      for (let t of o) {
        if (!C.has(t.i) || t.u < 0 || t.u > l || t.v < 0 || t.v > u) continue;
        let r = t.i === h || t.i === g || t.l === 1;
        if (e !== Number(r)) continue;
        let i =
            n *
            (0.55 + 0.69 * t.w + 1.16 * t.l) *
            (0.93 + t.d * 0.144) *
            Math.sqrt(x.zoom),
          o = t.l === 1 ? 6 : t.g,
          c = i * (r ? 11 : t.l > 0 ? 6.4 : 4.28),
          d = m.includes(t.i),
          p =
            t.l === 1 || r || d
              ? 1
              : 0.67 +
                t.d * 0.165 +
                t.l * 0.097 +
                0.084 * Math.sin(t.seed + 1.45 * f);
        ((a.globalAlpha = Math.min(1, p)),
          (r || (!light && i > 1.08)) && a.drawImage(s[o], t.u - c, t.v - c, 2 * c, 2 * c),
          (a.fillStyle = Fs[o]),
          a.beginPath(),
          a.arc(t.u, t.v, i, 0, Math.PI * 2),
          a.fill(),
          (t.l > 0 || i > 1.6 || r) &&
            ((a.fillStyle = `#fff`),
            a.beginPath(),
            a.arc(t.u, t.v, i * 0.59, 0, Math.PI * 2),
            a.fill()),
          t.l === 1 &&
            ((a.fillStyle = `#fff2c7`),
            a.fillRect(t.u - 4 * i, t.v - 0.39, i * 8, 0.78),
            a.fillRect(t.u - 0.39, t.v - i * 3, 0.78, i * 6)));
      }
    a.globalAlpha = 1;
    for (let e of Ns) C.has(e) && e !== h && ue(o[e], 0, !1);
    if (
      (h >= 0 && ue(o[h], 0, !0),
      g !== y &&
        ((r.style.cursor = T ? `grabbing` : g >= 0 ? `pointer` : `grab`),
        (y = g),
        (se.hidden = g < 0 || g === h),
        se.hidden || (se.textContent = cardLabel(g) + " · " + js[o[g].l])),
      g >= 0 && g !== h)
    ) {
      let e = o[g];
      ((a.strokeStyle = `#fff`),
        a.beginPath(),
        a.arc(e.u, e.v, 9, 0, 6.284),
        a.stroke(),
        (se.style.transform =
          `translate(` +
          Os(e.u - 35, 6, l - se.offsetWidth - 5) +
          `px,` +
          (e.v > 48 ? e.v - 41 : e.v + 16) +
          `px)`));
    }
  }
  const lowPower=navigator.hardwareConcurrency<=4 || (navigator.deviceMemory??8)<=4
  let lastFilm=-Infinity,slowFrames=0
  let costMs=0,moveUntil=performance.now()+1700
  const owner=e.closest('dialog')
  const interactive=()=>{moveUntil=performance.now()+760}
  owner?.addEventListener('scroll',interactive,{passive:true})
  owner?.addEventListener('pointerdown',interactive,{passive:true})
  function fe(e) {
    if (((m = 0), _ || document.hidden || !v)) return;
    if (!n.isConnected) {
      xe.dispose();
      return;
    }
    if(T?.move && p && e-p<250)
      slowFrames=Os(slowFrames+(e-p>32 || costMs>10 ? 1 : -1),0,6)
    else if(!T)slowFrames=0
    const moving=e<moveUntil && costMs<10
    let t = i.mode === `canvas` ? 42 : 1e3 / (moving ? (innerWidth<700 ? 60 : 90) : (innerWidth < 700 ? 38 : 57));
    if (e - p < t - 1.75 && !T && !w && p > 0) {
      D();
      return;
    }
    let r = p ? Math.min((e - p) / 1e3, 0.08) : 0.016;
    ((p = e), !T && g >= 0 && e - b > 2900 && ((g = -1), (ee = !1)));
    let a = !w && !T && !re && e >= ne;
    (w || (f += r),
      a && (!ee || g === -1) && (S.yaw += r * 0.05),
      !T &&
        Math.abs(te) > 5e-4 &&
        !c.matches &&
        ((S.yaw += te * r), (te *= Math.exp(-r * 6))));
    let o = !1;
    for (let e of [`yaw`, `pitch`, `zoom`])
      ((x[e] += (S[e] - x[e]) * (c.matches || T ? 1 : 1 - Math.exp(-r * 11.5))),
        Math.abs(S[e] - x[e]) > 3e-4 && (o = !0));
    const work=performance.now()
    de(T?.move && (lowPower || slowFrames>=3),e)
    costMs=costMs*.8+(performance.now()-work)*.2
    if(!w || o || Math.abs(te)>5e-4 || T)D()
  }
  function O(e) {
    let t = r.getBoundingClientRect();
    return [e.clientX - t.left, e.clientY - t.top];
  }
  function pe(e) {
    let [t, n] = O(e),
      r = 1e6,
      i = -1;
    for (let a of o) {
      if (!C.has(a.i)) continue;
      let o = Math.hypot(a.u - t, a.v - n),
        s = e.pointerType === `touch`,
        c = a.l === 1 ? (s ? 20 : 13) : s ? 14 : 9,
        l = o - (a.l === 1 && o < 11 ? 5 : 0);
      o < c && l < r && ((r = l), (i = a.i));
    }
    return i;
  }
  function me() {
    ne = performance.now() + 3800;
  }
  function he() {
    (Object.assign(S, Rs()), (te = 0), me(), D());
  }
  function ge(e, t = !0) {
    if (((h = e), (g = -1), (y = -2), me(), e >= 0 && t)) {
      let t = o[e],
        n = Math.atan2(t.y, t.x) + S.yaw;
      if (
        t.u < 72 ||
        t.u > l - 72 ||
        t.v < 55 ||
        t.v > u - 56 ||
        S.zoom > 1.18
      ) {
        let e = Math.PI * 0.5;
        ((S.yaw += Math.atan2(Math.sin(e - n), Math.cos(e - n))),
          (S.pitch = 1.07),
          (S.zoom = Math.min(1.03, S.zoom)));
      }
    }
    D();
  }
  function _e(e) {
    ((S.zoom = Os(S.zoom * e, 0.78, 2.25)), me(), D());
  }
  function k() {
    ((w = !w), (te = 0), (ne = 0), ce(), D());
  }
  let ve = () => {
    let [e, t] = [...oe.values()];
    return Math.hypot(e[0] - t[0], e[1] - t[1]);
  };
  ((r.onpointerdown = (e) => {
    e.button === 0 &&
      (oe.set(e.pointerId, O(e)),
      r.setPointerCapture(e.pointerId),
      (te = 0),
      (ee = e.pointerType !== `touch`),
      (g = -1),
      oe.size === 2
        ? ((ae = ve()), (re = !0), (T = null), (ie = !0))
        : e.isPrimary &&
          ((ie = !1),
          (T = {
            x: e.clientX,
            y: e.clientY,
            last: e.clientX,
            time: e.timeStamp,
            yaw: x.yaw,
            pitch: x.pitch,
            move: !1,
          }),
          (r.style.cursor = `grabbing`),
          me(),
          D()));
  }),
    (r.onpointermove = (e) => {
      if (
        (oe.has(e.pointerId) && oe.set(e.pointerId, O(e)), re && oe.size === 2)
      ) {
        let e = ve();
        (ae > 2 && _e(e / ae), (ae = e));
        return;
      }
      if (!e.isPrimary) return;
      if (!T) {
        if (e.pointerType === `mouse`) {
          ((ee = !0), (b = performance.now()), (ne = b + 650));
          let t = pe(e);
          t !== g && ((g = t), D());
        }
        return;
      }
      let t = e.clientX - T.x,
        n = e.clientY - T.y;
      (Math.hypot(t, n) < 5 && !T.move) ||
        ((T.move = !0),
        (S.yaw = T.yaw + t * 0.0069),
        (S.pitch = Os(T.pitch + n * 0.0041, 0.25, 1.362)),
        (te = w
          ? 0
          : Os(
              ((e.clientX - T.last) * 4.32) /
                Math.max(12, e.timeStamp - T.time),
              -1.72,
              1.72,
            )),
        (T.last = e.clientX),
        (T.time = e.timeStamp),
        D());
    }),
    (r.onpointerup = r.onpointercancel =
      (e) => {
        (oe.delete(e.pointerId), oe.size || (re = !1));
        let n = T && !T.move && !ie && e.type === `pointerup`;
        if (
          ((T = null),
          (r.style.cursor = `grab`),
          e.pointerType !== `mouse` && (ee = !1),
          n)
        ) {
          let n = pe(e);
          n !== -1 && t(n, !1);
        }
        (me(), D());
      }),
    (r.onpointerleave = () => {
      T || ((ee = !1), (g = -1), D());
    }),
    (r.onkeydown = (e) => {
      if (
        [
          `ArrowRight`,
          `ArrowLeft`,
          `ArrowUp`,
          `ArrowDown`,
          `+`,
          `-`,
          `=`,
          `Home`,
          ` `,
        ].includes(e.key)
      ) {
        if (
          (e.preventDefault(),
          e.key === ` ` && k(),
          e.key === `Home` && he(),
          (e.key === `+` || e.key === `=`) && _e(1.2),
          e.key === `-` && _e(1 / 1.2),
          (e.key === `ArrowUp` || e.key === `ArrowDown`) &&
            (S.pitch = Os(
              S.pitch + (e.key === `ArrowUp` ? -0.17 : 0.17),
              0.25,
              1.362,
            )),
          e.key === `ArrowRight` || e.key === `ArrowLeft`)
        ) {
          let n = [...C],
            r = n.indexOf(h);
          n.length &&
            t(n[(r + (e.key === `ArrowRight` ? 1 : -1) + n.length) % n.length]);
        }
        (me(), D());
      }
    }));
  let A = { spin: k, reset: he, in: () => _e(1.26), out: () => _e(1 / 1.26) };
  e.querySelectorAll(`[data-sky]`).forEach(
    (e) => (e.onclick = A[e.dataset.sky]),
  );
  let j = new ResizeObserver(le),
    ye = new IntersectionObserver((e) => {
      ((v = e[0].isIntersecting), v && ((p = 0), D()));
    }),
    M = () => {
      ((p = 0), D());
    },
    be = () => {
      ((w = c.matches), (te = 0), ce(), D());
    };
  (i.canvas.addEventListener(
    `webglcontextlost`,
    (e) => {
      if (_) return;
      e.preventDefault();
      let t = i.canvas.cloneNode(!1);
      (i.canvas.replaceWith(t), (i = Ds(n, !0)), le());
    },
    { once: !0 },
  ),
    document.addEventListener(`visibilitychange`, M),
    c.addEventListener(`change`, be));
  let xe = {
    select: ge,
    reset: he,
    filter(e, t, n) {
      C.clear();
      for (let t of e) C.add(t);
      (ge(t, !1), n && (ne = 0));
    },
    snapshot() {
      return { ...x, pause: w, clock: f };
    },
    restore(e) {
      if (e) {
        for (let t of [`yaw`, `pitch`, `zoom`]) S[t] = x[t] = e[t];
        ((w = e.pause || c.matches), (f = e.clock), (te = 0), me(), ce(), D());
      }
    },
    dispose() {
      _ ||
        ((_ = !0),
        cancelAnimationFrame(m),
        owner?.removeEventListener('scroll',interactive),
        owner?.removeEventListener('pointerdown',interactive),
        ye.disconnect(),
        j.disconnect(),
        document.removeEventListener(`visibilitychange`, M),
        c.removeEventListener(`change`, be),
        i.dispose());
    },
  };
  return (j.observe(n), ye.observe(n), xe);
}
const atlasTab = fragment => fragment === 'atlas-ai' ? 3 : fragment === 'atlas-creator' ? 1 : null;
function showAtlasTab(book, fragment, origin) {
  const tab = atlasTab(fragment) ?? (origin === 5 ? 1 : origin === 2 ? 3 : null);
  if (tab === null) return;
  book.querySelector('[data-use="' + tab + '"]')?.click();
  book.querySelector('.use-tabs')?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  const article = book.querySelector('.use-pages section:not([hidden])');
  if (article && article.getBoundingClientRect().bottom > innerHeight)
    book.querySelector('.use-tabs')?.scrollIntoView({ block: 'start', behavior: 'instant' });
}
var Bs = {
    m01: ["study-site", "看 NP 功效网站"],
    m02: ["materials", "看原料与配方工作台"],
    m03: ["study-studio", "看自媒体工作台"],
    m04: ["study-skill", "看品牌调研 Skill"],
    m05: ["study-routes", "看珠光水研究"],
    l01: ["study-query", "对照不同时间的读数"],
    l02: ["study-query", "试查 NP 功效曲线"],
    l03: ["study-project", "看换版时如何保留备注"],
    l04: ["study-search", "试用正文检索"],
    l05: ["study-select", "挑选素材，组合选题"],
    l06: ["study-review", "看审片记录"],
    l07: ["study-publish", "看双平台发布流程"],
    l11: ["study-routes", "看三条制备路线"],
    l12: ["study-formula", "看打样建议"],
    l13: ["study-formula", "看珠光评分表"],
  },
  Vs = {
    m05: `我用市售案例和专利整理出三条珠光路线。技术部的打样另做评分表，把亮度和析出情况分开记。`,
    m04: `我把审稿顺序写进 Codex。先看封面、数据页和品牌页，确认三种版式后再排整份报告。`,
    l01: `查保湿数据时，我把检测指标、浓度和时间放在一起看。涂完 15 分钟和连续使用 28 天，回答的是两个问题。`,
    l02: `客户想看哪组数据，我就选好指标和浓度，把对应的图表链接发过去。`,
    l06: `改开头时，把「剪掉等动作的几帧」记在 V1 上。收到 V2，还能对着这条意见查它从哪一帧开始。`,
    l08: `回看审片记录时，我会把「开头太慢」改写成下次能检查的问题。第一个动作在第几帧发生？前面的等待还要留吗？`,
    l09: `保存一张统计图时，我也记下报告名、页码和题目。下次比较两个数字，先查问的是不是同一件事。`,
    l10: `查商品型号时只查公司的原料资料。找拍摄参考时再查自己的创作笔记。`,
    l11: `我把同一张成分表里出现的神经酰胺、脂肪酸和磷脂列在一起，留给下一轮做缺项对照。`,
    l12: `有一组没加 NP 的样品也出现了珠光。我建议在相同工艺下做有、无 NP 的对照，分别记亮度和分层情况。`,
    l13: `我把当时的亮度、回温后的光带和析出情况分开记。没测的项目留空。`,
  },
  Hs = (e, t, n) =>
    `<button type="button" data-sky="${e}" aria-label="${t}" title="${t}"><svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg></button>`,
  Us = [
    Hs(
      `spin`,
      `暂停旋转`,
      `<path class="pause" d="M8 5v14M16 5v14"/><path class="play" d="M7 5l12 7-12 7z"/>`,
    ),
    Hs(`out`, `缩小星图`, `<path d="M5 12h14"/>`),
    Hs(`in`, `放大星图`, `<path d="M5 12h14M12 5v14"/>`),
    Hs(
      `reset`,
      `复位视角`,
      `<circle cx="12" cy="12" r="7"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/>`,
    ),
  ].join(``),
  cardLabel = e => e === $.selected ? Ms(e) : Ms(e) + " · " + String(e + 1).padStart(3,"0"),
  Ws = (e, t = cardLabel(e)) =>
    `<button data-card="${e}" data-used="${$.dots[e][2]}" aria-label="查看卡片 ${cardLabel(e)}">${t}</button>`,
  Gs = (e) => e.map((e, t) => `<option value="${t}">${e}</option>`).join(``),
  Ks = `<div class="milky" id="sky">
 <header class="milky-type"><small>06　 /　 知识星图</small><h2>我的收集</h2>
 <p>我在 Obsidian 里收了 ${$.dots.length} 张知识卡，分在六个领域。视频创作与剪辑最多，有 335 张。视觉设计与 PPT 有 85 张，AI 与 Codex 有 75 张。</p></header>
 <figure class="galaxy-figure">
 <div class="galaxy-space"><canvas class="galaxy-film" aria-hidden="true"></canvas><canvas tabindex="0" class="galaxy-hit" aria-label="知识星图。${$.dots.length} 张卡片，金色代表已验证或已使用。拖动旋转，点选星体。左右键切换卡片，上下键调整倾角，加减号缩放，空格暂停或继续。"></canvas><span class="hover-tip" hidden></span></div>
 <figcaption><span>拖动旋转，点星看卡片<span>　·　</span><strong>金色代表已验证或已使用</strong></span><div>${Us}</div></figcaption></figure>
 <div class="reading-star"><div class="star-focus" aria-live="polite" hidden></div></div></div>`,
  atlasExamples = `<div class="reading-star work-examples"><h3>我怎么用</h3><nav class="use-tabs route-select" aria-label="我怎么用知识库">
 <button type="button" aria-pressed="true" data-use="0">日常工作</button>
<button type="button" aria-pressed="false" data-use="1">个人创作</button>
<button type="button" aria-pressed="false" data-use="2">方法积累</button>
<button type="button" aria-pressed="false" data-use="3">与 AI 协作</button>
</nav>
 <div class="use-pages" aria-live="polite">
<section><h3>同事能取到新版，换版才算完成</h3><p>同事在原料工作台反馈缺件，产品名和缺件说明一起回到整理端。我核对型号、补上新版，再从员工端下载一遍。这样定下来的复验步骤，以后每次换版都用得上。</p><a data-sky-link href="#study-flow">试一次补件和换版　↗</a></section>
<section hidden><h3>把上一部的审片意见，带进下一部</h3><p>假如下一部片子里，屁屁又想抢鸡腿，我可以让它一上来就扑过去，也可以让它盯着鸡腿多等半拍。我想和 AI 试试这两版，看看多出来的半拍能不能让观众猜到它在打什么主意。</p><a data-sky-link href="#study-making">看我怎么调整屁屁抬眼的时机　↗</a></section>
<section hidden><h3>一个总分会遮住什么</h3><p>珠光再亮，也不能抵掉明显的析出。我对照技术部的 26 组打样记录，把亮度和析出分别记下来。现在遇到要做比较的事，我会先想清楚，哪些问题会被一个总分盖住。</p><a data-sky-link href="#study-formula">看珠光评分和打样建议　↗</a></section>
<section hidden class="joint-note"><h3>同样的积累，另一颗大脑</h3><p>我一直把 AI 当成另一个我。</p><p>我希望自己这些年读过的书、学到的知识、做过的项目，甚至走过的弯路，都能成为我们共同的积累。</p><p>人的思维难免会受到自身经历的局限。我很好奇，当另一颗大脑拥有了和我一样的知识与经验，再结合它所拥有的海量知识，我们能够碰撞出多少我一个人想不到的可能。</p><p>这也是我一直在搭建个人知识体系的原因。</p><a data-sky-link href="#about">读「关于我」　↗</a></section>
</div>
 </div>`,
  qs = `<div class="atlas-index">
 <details id="browse"><summary>查找星图里的卡片<small></small></summary>
 <div class="recorded" role="group" aria-label="已验证或已使用"><span>已验证或已使用　/　${Ns.length} 张</span>${Ns.map((e) => Ws(e)).join(``)}</div>
 <div class="sky-filters"><label class="sky-query"><input type="search" id="sky-search" aria-label="搜索领域、序号或调研图表" placeholder="搜索领域、序号或调研图表" autocomplete="off"></label>
 <select id="domain" aria-label="按领域筛选"><option value="">全部领域</option>${Gs($.groups.map((g,i)=>g+"（"+$.dots.filter(d=>d[0]===i).length+"）"))}</select>
 <select id="phase" aria-label="按状态筛选"><option value="">全部状态</option><option value="1">已验证或已使用（${Ns.length}）</option><option value="0">未使用未验证（${$.dots.length-Ns.length}）</option></select><label><input type="checkbox" id="high">重点笔记</label><button id="clear">重置筛选</button></div><p class="match-note" aria-live="polite"></p><div class="sky-list"></div><button id="more">显示更多</button></details>
 <details id="themes"><summary>按主题找作品</summary><div class="sky-topics"></div><div class="sky-notes"></div></details></div>`;
function Js(e) {
  let use = 0;
  function choose(value) {
    use = value;
    const panel = e.querySelector(".use-pages");
    panel.hidden = value < 0;
    e.querySelector(".star-focus").hidden = value >= 0;
    e.querySelectorAll("[data-use]").forEach((button, index) =>
      button.setAttribute("aria-pressed", String(index === value)),
    );
    panel
      .querySelectorAll("section")
      .forEach((page, index) => (page.hidden = index !== value));
  }
  e.querySelectorAll("[data-use]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const tab = Number(btn.dataset.use);
      choose(tab);
      if (tab !== 3) return;
      // Keep the selected tab and the whole note in view on short screens.
      requestAnimationFrame(() => {
        const note = e.querySelector(".joint-note:not([hidden])");
        const box = e.closest("dialog[open]");
        if (!note || !box) return;
        const bottom = note.getBoundingClientRect().bottom;
        const header = box.querySelector(".backline")?.getBoundingClientRect().bottom || 0;
        const room = btn.getBoundingClientRect().top - header - 12;
        const needed = bottom - box.getBoundingClientRect().bottom + 24;
        const intro = box.querySelector(".milky-type")?.getBoundingClientRect();
        const align = needed>0 && intro && intro.top < header+needed && innerWidth < 640
          ? intro.bottom - header + 5 : 0;
        const shift = Math.min(room, Math.max(needed,align));
        if (shift>1 && needed>0) box.scrollTop += Math.ceil(shift);
      });
    }),
  );
  let t = (t) => e.querySelector(t),
    n = (t) => Array.from(e.querySelectorAll(t)),
    r = $.selected,
    i = 24,
    a = t(`#domain`),
    o = t(`#phase`),
    s = t(`#high`),
    query = t("#sky-search"),
    c = `sys`,
    l = [],
    u = !0,
    d = zs(e, h),
    f = t(`.star-focus`),
    p = $.dots.map((e, t) => t).sort((e, t) => $.dots[t][1] - $.dots[e][1]);
  function m() {
    if (
      (n(`[data-card]`).forEach((e) =>
        e.setAttribute(`aria-pressed`, String(+e.dataset.card === r)),
      ),
      r < 0)
    ) {
      f.innerHTML = `<h3>这组条件下没有卡片</h3><button data-clear>查看全部</button>`;
      return;
    }
    let [e, t, i] = $.dots[r],
      a = Ps[r],
      o = r === $.selected;
    f.innerHTML =
      `<small>${js[i]}</small>` +
      (o
        ? `<h3>全脸和眼下，我分开画了两张图</h3><p>调研卡里留着白皮书第 29 页。回看原题才发现，54% 问的是全脸，27% 问的是眼下。我把这次核对写进了调研 Skill，画图前先核对调查原题和对象。</p><a data-sky-link data-hpr-figure href="#study-skill">看提案第 2 页的两组图表　↗</a>`
        : `<h3>${cardLabel(r).replace(`AI与Codex`, `AI 与 Codex`)}</h3><p>${a.length ? `关联笔记　${[...new Set(a.map((idx) => $.dots[idx][0]))].map((n) => $.groups[n] + " " + a.filter((idx) => $.dots[idx][0] === n).length + " 张").join("　")}` : `独立笔记　·　暂无关联`}</p>`) +
      (a.length
        ? `<div class="near-stars"><span>关联 ${a.length}</span>${a
            .slice(0, 9)
            .map((e) => Ws(e))
            .join(``)}${
            a.length > 9
              ? `<details><summary>其余 ${a.length - 9} 张</summary>${a
                  .slice(9)
                  .map((e) => Ws(e))
                  .join(``)}</details>`
              : ``
          }</div>`
        : ``);
  }
  function h(e, t = !0) {
    (choose(-1), l.includes(e) || g(), (r = e), d.select(e, t), m());
  }
  function g() {
    ((a.value = o.value = ``),
      (s.checked = !1),
      (query.value = ""),
      (i = 24),
      (r = $.selected),
      _());
  }
  function _() {
    const filtered = Boolean(s.checked || a.value || o.value || query.value.trim());
    ((l = p.filter((e) => {
      let [t, n, r] = $.dots[e];
      return (
        (!a.value || t === Number(a.value)) &&
        (!o.value || r === Number(o.value)) &&
        (!s.checked || n >= As) &&
        (!query.value.trim() || (cardLabel(e)+" "+$.groups[t]+" "+String(e+1).padStart(3,"0")).toLowerCase().includes(query.value.trim().toLowerCase()))
      );
    })),
      l.includes(r) || (r = l[0] ?? -1),
      d.filter(l, r, u),
      (u = !1),
      (t(`#browse summary small`).textContent = filtered ? `${l.length} / ${$.dots.length} 张` : `${$.dots.length} 张`),
      (t(".recorded").hidden = filtered));
    const visibleCards = filtered ? l : l.filter(id => !Ns.includes(id));
    const shown = Math.min(i, visibleCards.length) + (filtered ? 0 : Ns.length);
    t(".match-note").textContent = l.length ? `${filtered ? "筛选结果" : "全部卡片"}　${l.length} 张　 /　 已显示 ${shown} 张` : "没有符合条件的卡片，请修改搜索或筛选条件。";
    ((t(`.sky-list`).innerHTML =
        visibleCards
          .slice(0, i)
          .map((e) => {
            let [t, n, r] = $.dots[e];
            return Ws(
              e,
              `<em>✧</em><span>${cardLabel(e)}<small>${js[r]}</small></span>`,
            );
          })
          .join(``)),
      (t(`#more`).hidden = i >= visibleCards.length),
      m());
  }
  function v() {
    ((t(`.sky-topics`).innerHTML = $.topics
      .filter((e) => e.id.startsWith(`d_`))
      .map(
        (e) =>
          `<button data-topic="${e.domain}" aria-pressed="${c === e.domain}">${e.label}</button>`,
      )
      .join(``)),
      (t(`.sky-notes`).innerHTML = $.topics
        .filter((e) => e.domain === c && !e.id.startsWith(`d_`))
        .map(
          (e) =>
            `<details data-theme-note="${e.id}"><summary>${e.label}</summary><p>${Vs[e.id] ?? e.desc}</p>${Bs[e.id] ? `<a data-sky-link href="#${Bs[e.id][0]}">${Bs[e.id][1]}　↗</a>` : ``}</details>`,
        )
        .join(``)));
  }
  function y() {
    (e.closest(`dialog`)?.scrollTo({ top: 0, behavior: `instant` }),
      t(`.galaxy-hit`).focus({ preventScroll: !0 }));
    if (innerWidth < 780) requestAnimationFrame(() => {
      const dialog = f.closest("dialog");
      const top = dialog.querySelector(".backline").getBoundingClientRect().bottom;
      dialog.scrollTop += Math.max(0,Math.min(f.getBoundingClientRect().bottom - innerHeight + 28,t(".galaxy-hit").getBoundingClientRect().top - top));
    });
  }
  (e.addEventListener(`click`, (e) => {
    let n = e.target.closest(`button`);
    if (n) {
      if (n.matches(`[data-card]`)) {
        let e = n.closest(`.recorded`)
            ? `logged`
            : n.closest(`.sky-list`)
              ? `list`
              : n.closest(`.near-stars`)
                ? `link`
                : `tab`,
          r = +n.dataset.card;
        ((e === `tab` || e === `logged`) && (g(), d.reset()),
          h(r),
          (e === `logged` || e === `list`) && y(),
          e === `link` && t(`.galaxy-hit`).focus({ preventScroll: !0 }));
      }
      (n.id === `more` && ((i += 48), _()),
        n.matches(`#clear,[data-clear]`) && (g(), d.reset()),
        n.dataset.topic &&
          ((c = n.dataset.topic),
          v(),
          t(`.sky-topics [aria-pressed=true]`).focus({ preventScroll: !0 })));
    }
  }),
    (query.oninput = a.onchange =
      o.onchange =
      s.onchange =
        () => {
          ((i = 24), _());
        }),
    v(),
    _(),
    (e.release = () => d.dispose()),
    (e.snapshot = () => ({
      use,
      active: r,
      theme: c,
      domain: a.value,
      phase: o.value,
      high: s.checked,
      query: query.value,
      limit: i,
      view: d.snapshot(),
    })),
    (e.restore = (e) => {
      e &&
        (choose(e.use ?? 0),
        (r = e.active),
        (c = e.theme),
        (i = e.limit),
        (a.value = e.domain),
        (o.value = e.phase),
        (s.checked = e.high),
        (query.value = e.query || ""),
        v(),
        _(),
        d.restore(e.view));
    }));
}
var Ys = [];
function Xs(e) {
  if (!Ys[e]) {
    let t = new Image();
    ((t.src = `/jiangtao-portfolio/material` + e + `.png`),
      (Ys[e] = t
        .decode()
        .then(() => t)
        .catch(() => ((Ys[e] = null), null))));
  }
  return Ys[e];
}
function Zs(e) {
  let t = (t) => e.querySelector(t),
    n = 35,
    r = t(`.light input`),
    i = [];
  r.value = n;
  for (let t = 0; t < 2; t++) {
    let r = e.querySelectorAll(`.jar`)[t],
      a = t ? 1092 : 702,
      o = document.createElement(`canvas`);
    ((o.width = 276), (o.height = 652), r.append(o));
    let s = o.getContext(`2d`,{willReadFrequently:true}),
      c = new Path2D(
        `M15 19Q18 -3 138 2Q255 1 261 19V103L250 111V127Q273 133 274 157L275 627Q275 652 137 650Q1 652 2 628L4 157Q5 135 29 128V111L15 103Z`,
      );
    (s.clip(c),
      Xs(2).then(async (o) => {
        if (!r.isConnected) return;
        if (!o) {
          e.dataset.missing = ``;
          return;
        }
        const frame=()=>new Promise(done=>requestAnimationFrame(done));
        await frame();
        if(t)await frame();
        if(!r.isConnected)return;
        s.drawImage(o, a, 182, 276, 652, 0, 0, 276, 652);
        let c = s.getImageData(0, 0, 276, 652).data,
          l = s.createImageData(276, 652),
          u = l.data,
          d = new Float32Array(179952),
          f = new Float32Array(276);
        for (let e = 0; e < 276; e++) {
          if(e===100||e===200){await frame();if(!r.isConnected)return}
          f[e] = Math.asin((e - 138) / 138);
          for (let n = 0; n < 652; n++) {
            let r = e / 276,
              i = n / 652;
            d[n * 276 + e] =
              Math.sin(13 * i + r * 2.5 + t * 0.65) * 0.85 +
              f[e] * 0.55 +
              (t
                ? 0.35 * Math.sin(38 * i + r * 5) +
                  0.19 * Math.cos(71 * i + r * 8)
                : 0.12 * Math.cos(23 * i + r * 6));
          }
        }
        (i.push(() => {
          let e = (n * Math.PI) / 180,
            r = Math.abs(n - 35) / 125;
          for (let n = 0; n < 276; n++) {
            let i = f[n] - e * 0.7,
              a = 1 / (1 + 1200 * i * i),
              o = 1 / (1 + 39 * i * i);
            for (let i = 0; i < 652; i++) {
              let s = i * 276 + n,
                l = s * 4,
                f = d[s] - e * 0.81,
                p = i > 190 && i < 610 && n > 10 && n < 268,
                m = Math.min(
                  1,
                  (i - 190) / 20,
                  (610 - i) / 19,
                  (n - 10) / 21,
                  (268 - n) / 21,
                ),
                h = p ? m / (1 + f * f * (t ? 48 : 19)) : 0,
                g = 1 - r * 0.51 + (0.05 + r * 0.71) * h,
                _ = (i < 101 ? o * 54 : a * 36) + h * (9 + 88 * r);
              ((u[l] = c[l] * g + _),
                (u[l + 1] = c[l + 1] * g + _ * 0.94),
                (u[l + 2] = c[l + 2] * g + _),
                (u[l + 3] = c[l + 3]));
            }
          }
          s.putImageData(l, 0, 0);
        }),
          i.at(-1)());
      }));
  }
  let a;
  function o() {
    ((n = Number(r.value)), (t(`.light output`).value = n + `°`));
    let o = (n + 90) / 180;
    ((t(`.samples i`).style.cssText =
      `left:` + (20 + 68 * o) + `%;top:` + (1 + 38 * (o - 0.5) ** 2) + `%`),
      e.style.setProperty(`--az`, Math.sin((n * Math.PI) / 180) * 58 + `deg`),
      e.style.setProperty(
        `--lamp`,
        62 + Math.sin((n * Math.PI) / 180) * 65 + `%`,
      ),
      cancelAnimationFrame(a),
      (a = requestAnimationFrame(() => i.forEach((e) => e()))));
  }
  ((r.oninput = o), o());
  let s = t(`.samples`);
  function c(e) {
    let t = s.getBoundingClientRect();
    ((r.value = ((e.clientX - t.left) / t.width - 0.55) * 265), o());
  }
  ((s.onpointerdown = (e) => {
    e.isPrimary && (s.setPointerCapture(e.pointerId), c(e));
  }),
    (s.onpointermove = (e) => {
      s.hasPointerCapture(e.pointerId) && c(e);
    }));
}
function Qs(e) {
  ((e.innerHTML = `<div class="lamps"><div class="beamLight"></div><div class="ground"></div>
    <div class="samples"><i></i><div class="jar" role="img" aria-label="左瓶，连续光带"></div><div class="jar" role="img" aria-label="右瓶，颗粒光带"></div></div>
    <label class="light">拖动光源　<output></output><input aria-label="光源角度" type="range" min="-90" max="90" step="1"></label></div>
    <small>外观示意　/　改变光位，观察亮带和闪点。实际评分时保持光位一致。</small>`),
    Zs(e.firstChild));
}
var $s = [
  [
    `应用说明`,
    `V2`,
    `现行`,
    `产品 A 含神经酰胺 NP，配方示例见关联的屏障乳。`,
    `应用说明 · 第二页`,
  ],
  [
    `技术报告`,
    `V1`,
    `现行`,
    `样品 A 的测试条件与观察结果分别记录，结论仅适用于报告中的样品。`,
    `技术报告 · 第三页`,
  ],
  [
    `应用说明`,
    `V1`,
    `历史`,
    `神经酰胺 NP（Ceramide NP）见原始说明。换版后应以现行说明核对应用信息。`,
    `应用说明 · 第一页`,
  ],
];
function ec(e) {
  e.innerHTML = `
 <div class="product"><div class="cap">员工端　/　检索与取件 <span>脱敏示意</span></div><div class="take"><form><input aria-label="检索正文" type=search value="神经酰胺 NP"><button>检索</button></form><div aria-live="polite" class="answer"></div></div></div>`;
  let t = e.querySelector(`form`),
    n = e.querySelector(`.answer`);
  ((t.onsubmit = (e) => {
    e.preventDefault();
    let r = t.querySelector(`input`).value.toLowerCase().replace(/\s/g, ``),
      i = $s.flatMap((e, t) =>
        r && e[3].toLowerCase().replace(/\s/g, ``).includes(r) ? [t] : [],
      );
    i.length
      ? ((n.innerHTML = `<div class="focus"><div><h3>正文命中 · 产品 A</h3>${i.map((e) => `<p>${$s[e][0]} ${$s[e][1]} · ${$s[e][2]}<br>${$s[e][3]}</p>`).join(``)}</div>
  <div><h3>可取文件</h3>${$s.map(([e, t, n], r) => `<label><input type=checkbox ${r === 2 ? `disabled` : `checked`}>${e} ${t} · ${n}</label>`).join(``)}<button class="bundle">模拟打包 →</button><p class="resultText"></p></div></div>`),
        (n.querySelector(`button`).onclick = () => {
          let e = $s
            .filter((e, t) => n.querySelectorAll(`input`)[t].checked)
            .map(([e, t]) => e + ` ` + t);
          n.querySelector(`.resultText`).textContent = e.length
            ? `资料包已生成（模拟） · ` + e.join(`、`)
            : `请至少勾选一份文件。`;
        }),
        (n.onchange = () => (n.querySelector(`.resultText`).textContent = ``)))
      : (n.innerHTML = `<p>没有命中。试试「NP」或「测试」。</p>`);
  }),
    (t.oninput = () => n.replaceChildren()),
    t.requestSubmit());
}
var tc = {
  date: `2026 年 12 月 26 日`,
  versions: 11903,
  relations: 9972,
  links: 10545,
  checked: 531,
};
function nc(e, t, n = `find`) {
  e.classList.add(`console`);
  let r = +(n === `review`),
    i = n,
    a = `神经酰胺 NP`,
    o = !0,
    s = [`待补件`, `待复核`, `待复验`, `已更新`, `取件完成`];
  function c() {
    let l = i === `find`;
    e.innerHTML = `<div class="strip"><small>脱敏交互示意 · 产品 A</small><button data-go="reset">重置 ↺</button></div>
  <div class="workspace"><nav>${[`员工端`, `原料工作台`].map((e, t) => `<button data-go="${t ? `review` : `find`}" aria-pressed="${l !== !!t}">${e}</button>`).join(``)}</nav>
  <div class="columns"><div>
  ${
    l
      ? `<form><input type="search" aria-label="检索原料" maxlength="40" placeholder="输入原料名"><button>检索</button></form>
  ${o ? `<strong>正文证据　/　应用说明 V1</strong><p>「本品含 <mark>神经酰胺 NP</mark>（Ceramide NP）」</p><small>来源可回查 · 历史版本禁止打包</small>` : `<p>未命中。试试 NP 或 Ceramide。</p>`}`
      : `<strong>维护队列　/　${s[r]}</strong><p>${[`等待员工反馈缺件。`, `员工反馈缺少现行说明。核对补交的 V2 与原件批次、产品型号及适用范围。`, `版本归属已确认。复验文件链接、大小与摘要，检查旧版取件限制。`, `复验通过。保留 V1 证据，员工端可取 V2。`, `回传处理完成。员工已取得更新后的文件。`][r]}</p><small>产品 A　·　应用说明　V1 → V2</small>`
  }
  </div><div aria-live="polite">${
    o || !l
      ? `<strong>产品 A　/　${s[r]}</strong>
  <div class="doc">应用说明 V1 <span>历史 · 仅回查</span></div><div class="doc">应用说明 V2 <span>${[`缺件`, `待核对`, `待复验`, `可取件`, `已打包`][r]}</span></div><div class="doc">技术报告 <span>${r === 4 ? `已打包` : `可取件`}</span></div>
  <label>产品备注<input aria-label="产品备注" maxlength="48"></label>
  ${r === 4 ? `<p>模拟资料包包含 V2 和技术报告。备注仍在产品上，V1 仅供追溯。</p>` : `<button class="act" data-go="step">${l ? [`反馈缺件，查看处理过程`, `查看维护进度`, `查看复验`, `打包现行资料`][r] : [`去员工端反馈缺件`, `确认 V2 归属`, `模拟复验并更新`, `回员工端取件`][r]} →</button>`}`
      : `<button data-go="reset">恢复示例</button>`
  }</div></div></div>`;
    let u = e.querySelector(`form input`),
      d = e.querySelector(`label input`);
    (d && ((d.value = t.note), (d.oninput = () => t.write(d.value))),
      u &&
        ((u.value = a),
        (u.oninput = () => {
          a = u.value;
        }),
        (u.form.onsubmit = (e) => {
          e.preventDefault();
          let t = a.toLowerCase().replace(/\s/g, ``);
          ((o =
            !!t &&
            [`神经酰胺np`, `ceramidenp`, `产品a`].some((e) => e.includes(t))),
            c());
        })),
      e.querySelectorAll(`[data-go]`).forEach(
        (s) =>
          (s.onclick = () => {
            let u = s.dataset.go;
            if (u === `reset`) return nc(e, t, n);
            (u === `step`
              ? l
                ? (r === 0 && (r = 1), r === 3 ? (r = 4) : (i = `review`))
                : r === 1 || r === 2
                  ? r++
                  : ((i = `find`), (o = !0), (a = `神经酰胺 NP`))
              : (i = u),
              c(),
              e.querySelector(`.act`)?.focus({ preventScroll: !0 }));
          }),
      ));
  }
  c();
}
var rc = 2 * Math.PI;
function ic(e) {
  let t = e.querySelector(`canvas`),
    n = t.getContext(`2d`);
  if (!n) return;
  let r = matchMedia(`(prefers-reduced-motion:reduce)`),
    i = !1,
    a = !0,
    o = 0,
    s = 0,
    c = 0,
    l = 0,
    u = 0,
    d = 0,
    f = 0,
    p = document.createElement(`canvas`);
  p.width = p.height = 100;
  let m = p.getContext(`2d`),
    h = m.createRadialGradient(50, 50, 0, 50, 50, 50);
  for (let [e, t] of [
    [0, 1],
    [0.055, 0.94],
    [0.13, 0.4],
    [0.31, 0.115],
    [0.6, 0.034],
    [1, 0],
  ])
    h.addColorStop(e, `rgba(185,229,255,` + t + `)`);
  ((m.fillStyle = h), m.fillRect(0, 0, 100, 100));
  let g = (e, t, r, i = 0.7) => {
    ((n.globalAlpha = i),
      n.drawImage(p, e - r, t - r, r * 2, r * 2),
      (n.globalAlpha = 1));
  };
  function _(e, t, r = `rgba(218,243,255,.76)`, i = 0.72) {
    (n.beginPath(),
      e.forEach(([e, t], r) => (r ? n.lineTo(e, t) : n.moveTo(e, t))),
      t && (n.closePath(), (n.fillStyle = t), n.fill()),
      r && ((n.strokeStyle = r), (n.lineWidth = i), n.stroke()));
  }
  let v = (e, t, r, i, a = 1, o = []) => {
    (n.setLineDash(o),
      n.beginPath(),
      n.ellipse(0, r, e, e * t, 0, 0, rc),
      (n.lineWidth = a),
      (n.strokeStyle = i),
      n.stroke(),
      n.setLineDash([]));
  };
  function y(e, t, r) {
    let i = n.createLinearGradient(...e, ...t);
    for (let e of r) i.addColorStop(...e);
    return i;
  }
  function b() {
    let e = t.width / 700;
    (n.setTransform(e, 0, 0, e, 350 * e, 278 * e),
      n.clearRect(-360, -296, 720, 562));
    let i = r.matches ? 0 : o,
      a = 0.517 + f * 0.065 + Math.sin(i * 0.43) * 0.015,
      s = i * 0.085 + u,
      c = Math.sin,
      l = Math.cos,
      d = (e, t, n = 0) => {
        let r = c(e) * t,
          i = 1 / (1 - 46e-5 * r);
        return [l(e) * t * i, (r * a - n) * i];
      };
    (v(287, a, 23, `#a6dfff77`, 0.7, [2, 5]),
      v(264, a, 24, `#cce9ff55`, 0.7),
      n.save(),
      n.translate(0, 20),
      n.scale(1, 0.54),
      g(0, 0, 324, 0.35),
      n.restore());
    for (let e = 0; e < 152; e++) {
      let t = s + (e * rc) / 152;
      _(
        [d(t, 256, -6), d(t, e % 8 ? 261 : 273, -6)],
        null,
        e % 8 ? `#b8e5ff48` : `#cbe2fead`,
        e % 8 ? 0.7 : 1.1,
      );
    }
    let p = [];
    for (let e = 0; e < 19; e++) {
      let t = s + (e * rc) / 19,
        n = (0.5 + 0.5 * l(((e * rc) / 19) * 3 - i * 1.42)) ** 9,
        R0 =
          52 +
          17 * l(t * 3 + 2.4) +
          n * 41 +
          6 * c(e * 76) +
          5 * Math.cos(i + e * 43),
        r = R0 - Math.max(0, R0 - 70) * Math.max(0, c(t)) ** 7,
        a = 0.105,
        o = 7 + 5 * l(t) ** 2,
        u = 211 + n * 4,
        f = d(t - a, u, 1),
        m = d(t + a, u, 1),
        h = d(t - a, u, r),
        v = d(t + a, u, r),
        y = d(t - a, u - o, r + 1),
        b = d(t + a, u - o, r + 1),
        x = d(t - a, u - o, 1),
        S = d(t + a, u - o, 1),
        C = d(t, 206, 0);
      _([d(t, 97, 0), C], null, `#9bcaf055`, 0.76);
      let w = d(t, 99 + ((i * 0.34 + e * 0.618) % 1) * 105);
      (g(...w, 10, 0.25 + n * 0.68),
        g(...C, 23 + n * 27, 0.37 + n * 0.42),
        p.push({
          a: t,
          i: e,
          light: n,
          l: f,
          r: m,
          h,
          j: v,
          m1: y,
          m2: b,
          m3: x,
          m4: S,
          depth: c(t),
        }));
    }
    p.sort((e, t) => e.depth - t.depth);
    function m({
      a: e,
      i: t,
      l: r,
      r: i,
      h: a,
      j: o,
      m1: s,
      m2: c,
      m3: u,
      m4: d,
      light: f,
    }) {
      let p = t % 7 == 3,
        m = p ? `#ffe3bd` : `#ddf4ff`,
        h = p ? `#ffc58e` : `#bce9ff`,
        v = p ? `#e1a979` : `#80b7e7`,
        b = 0.5 + 0.5 * l(e * 2 - 0.5),
        x = y(r, o, [
          [0, `#34516d99`],
          [0.14, v + `7b`],
          [0.42, `#1a3351b2`],
          [0.54, `#6690b967`],
          [0.55, `#c1dfff61`],
          [0.8, v + `75`],
          [1, m + `ee`],
        ]),
        S = y(r, i, [
          [0, m],
          [0.25, v],
          [0.56, `#244b69`],
          [1, `#44648d`],
        ]);
      (l(e) > 0 ? _([i, o, c, d], S, h, 0.85) : _([r, a, s, u], S, h, 0.85),
        _([r, i, o, a], x, m, 0.85),
        _([a, o, c, s], S, `#ecfbff`, 0.85));
      let C = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n],
        w = (e, t) => C(C(r, a, e), C(i, o, e), t);
      for (let e = 0; e < 6; e++)
        _(
          [
            w(0.16 + 0.067 * e, 0.17),
            w(0.16 + 0.067 * e, 0.51 + 0.27 * l(e * 7 + t)),
          ],
          null,
          `#eefaff88`,
          0.65,
        );
      if (
        (_([r, a], null, m, 1 + b * 0.88),
        _([a, o], null, `white`, 1 + f * 1.3),
        n.save(),
        (n.globalCompositeOperation = `lighter`),
        g(...o, 17 + f * 28, 0.35 + 0.36 * b + 0.29 * f),
        g(...a, 17 + f * 44, 0.16 + 0.72 * f),
        f > 0.38)
      ) {
        let [e, t] = o;
        (_(
          [
            [e - 24 * f, t],
            [e + 24 * f, t],
          ],
          null,
          m + `bb`,
          0.74,
        ),
          _(
            [
              [e, t - 11 * f],
              [e, t + 11 * f],
            ],
            null,
            m + `bb`,
            0.74,
          ));
      }
      n.restore();
    }
    p.filter((e) => e.depth < 0).forEach(m);
    for (let e = 0; e < 4; e++)
      v(
        96 - e * 3,
        a,
        e * 3,
        `rgba(185,227,255,` + (e ? 0.22 : 0.6) + `)`,
        0.85,
      );
    (n.save(),
      n.translate(0, 0),
      n.scale(1, 0.65),
      g(0, 0, 161, 0.4),
      n.restore(),
      (n.textAlign = `center`),
      (n.textBaseline = `middle`),
      (n.fillStyle = `#f3fcff`),
      (n.shadowBlur = 8),
      (n.shadowColor = `#051c32`),
      (n.font = `500 76px "IBM Plex Mono",monospace`),
      n.fillText(`19`, 0, -42),
      (n.font = `500 14px "IBM Plex Mono",monospace`),
      (n.fillStyle = `#b9e8ff`),
      n.fillText(`B O T S`, 0, 8),
      (n.shadowBlur = 0),
      p.filter((e) => e.depth >= 0).forEach(m));
  }
  function x() {
    t.clientWidth &&
      ((t.width = Math.round(
        t.clientWidth * Math.min(2, devicePixelRatio * 1.4),
      )),
      (t.height = Math.round((t.width * 500) / 700)),
      b());
  }
  function S() {
    a &&
      i &&
      !document.hidden &&
      !c &&
      !r.matches &&
      (c = requestAnimationFrame(C));
  }
  function C(e) {
    ((c = 0),
      !r.matches &&
        a &&
        i &&
        (e - s >= 32 &&
          ((o += s ? Math.min(0.08, (e - s) / 1e3) : 0),
          (s = e),
          (u += (l - u) * 0.16),
          (f += (d - f) * 0.16),
          b()),
        S()));
  }
  let w = () => {
      ((s = 0), b(), S());
    },
    ee = new ResizeObserver(x),
    T = new IntersectionObserver((e) => {
      ((i = e[0].isIntersecting), (s = 0), S());
    });
  (r.addEventListener(`change`, w),
    document.addEventListener(`visibilitychange`, w),
    ee.observe(t),
    T.observe(t),
    // ResizeObserver supplies the initial dimensions after layout.
    (t.onpointermove = (e) => {
      if (e.pointerType === `touch`) return;
      let n = t.getBoundingClientRect();
      ((l = ((e.clientX - n.left) / n.width - 0.5) * 0.43),
        (d = ((e.clientY - n.top) / n.height - 0.5) * 1.65));
    }),
    (t.onpointerleave = () => (l = d = 0)),
    (e.release = () => {
      ((a = !1),
        cancelAnimationFrame(c),
        ee.disconnect(),
        T.disconnect(),
        document.removeEventListener(`visibilitychange`, w),
        r.removeEventListener(`change`, w));
    }));
}
var ac = [`pair`, `archive`, `bottles`, `timeline`, `reels`, `note`],
  oc = `<div class="contents"><h2>目录</h2>
 <nav aria-label="作品与延伸阅读">
  <div class="choices-list">
   <section><h3 class="sr-only">六件作品</h3>${wa.map(({ name: e, code: t }, n) => `<button data-case="${n + 2}"><small>0${n + 1}</small><span>${n===2 ? "神经酰胺 NP 交互查询" : n===4 ? "谦语千讯 · 公司视频号" : e}<span class="work-hint">${wa[n].date}</span></span><em aria-hidden="true">${t.slice(5)}</em></button>`).join(``)}</section>
   <figure class="sample-index" aria-hidden="true"></figure>
  </div>
  <section class="afterword"><h3>延伸阅读</h3><button data-case="9">关于我</button><button data-case="8">个人履历</button><a href="films.html">公司视频目录 <i aria-hidden="true">↗</i></a></section>
 </nav></div>`;
function sc(e) {
  let t = e.querySelector(`.sample-index`),
    n = [...e.querySelectorAll(`.choices-list button`)],
    r = -1;
  function i(e) {
    if (e === r) return;
    ((r = e), n.forEach((t, n) => t.classList.toggle(`highlight`, n === e)));
    let i = t.firstElementChild,
      a = document.createElement(`div`);
    ((a.innerHTML =
      Ao(ac[e], `index-` + e) + `<figcaption>${wa[e].date}</figcaption>`),
      t.replaceChildren(a),
      i &&
        !matchMedia(`(prefers-reduced-motion: reduce)`).matches &&
        a.animate(
          [
            { opacity: 0.1, transform: `translateY(9px)` },
            { opacity: 1, transform: `translateY(0)` },
          ],
          { duration: 325, easing: `cubic-bezier(.18,.92,.25,1)` },
        ));
  }
  (n.forEach((e, t) => {
    (e.addEventListener(`pointerenter`, () => i(t)),
      e.addEventListener(`focus`, () => i(t)));
  }),
    i(
      Math.max(
        0,
        wa.findIndex(
          (e) =>
            e.name ===
            document
              .querySelector(`.project-overlay`)
              ?.getAttribute(`aria-label`),
        ),
      ),
    ));
}
function cc(e, t, n) {
  let r = e === `pipi-sweeper-v07`;
  return `<figure class="frame-notes${r ? ` vertical-beat` : ``}" aria-label="${t}分镜">
 <figcaption>${t}　 /　 成片截帧</figcaption>
 <ol>${n.map(([t, n], i) => `<li><img loading="lazy" decoding="async" src="gallery/frames/${e}-${i}.webp" width="512" height="${r ? 910 : 288}" alt="${n}"><time>00:${t}</time><span>${n}</span></li>`).join(``)}</ol></figure>`;
}
var lc = cc(`pipi-sweeper-v07`, `屁屁大战扫地机器人`, [
    [`04.70`, `转身撞上机器`],
    [`06.57`, `被弹到墙上`],
    [`12.27`, `抢回鸡腿`],
  ]),
  uc = cc(`pipi-gameverse-v6`, `屁屁穿越游戏宇宙`, [
    [`02.90`, `沿跑道向前`],
    [`14.25`, `换上雪板滑行`],
    [`25.60`, `跑进下一个场景`],
  ]),
  dc = `<figure class="agents-art">
 <canvas width="700" height="500" role="img" aria-label="十九片冰晶代表按工作职责配置的十九个 Bot"></canvas>
 <figcaption>19 个 Bot 按需分工　/　调研、制图、审稿</figcaption>
</figure>`,
  fc = `<div class="collection-title"><h3>我最常收集什么</h3><small>按领域看　/　2026.12</small></div>
 <ul class="collection-counts" aria-label="Obsidian 知识星图">
 <li><b>${$.dots.length}</b> <span>张知识卡</span></li>
 <li><b>${$.groups.length}</b> <span>个领域</span></li>
 <li><b>${$.edges.length}</b> <span>条卡片联系</span></li>
 </ul>
 <table class="domain-ledger" aria-label="知识卡覆盖领域及使用情况">
 <thead><tr><th scope="col">覆盖领域</th><th scope="col">收集（张）</th><th scope="col">已验证或已使用（张）</th></tr></thead>
 <tbody>${$.groups.map((name,id)=>{
   const cards=$.dots.filter(d=>d[0]===id);
   return {name,total:cards.length,used:cards.filter(d=>d[2]===1).length};
 }).sort((a,b)=>b.total-a.total).map(({name,total,used},i,rows)=>`<tr>
 <th scope="row"><div><span>${name}</span><i aria-hidden="true" style="--portion:${total/rows[0].total*100}%"></i></div></th>
 <td>${total}</td><td${used?' class="verified"':''}>${used}</td></tr>`).join('')}</tbody>
 </table>
 <div class="collection-uses">
 <div><h4><b>${Ns.length}</b> 张已验证或已使用</h4><p>我复刻 <span>4 部短片</span>时，用了其中 <span>4 张</span>作参考。<br>其余 <span>${$.dots.length-Ns.length} 张</span>未使用未验证。</p></div>
 </div>`,
  pipiCollection = `<aside class="pipi-collection"><h4>屁屁工作台的收藏</h4><p>另有 <span>37 条收藏</span>，其中 <span>24 条已有复刻文件</span>，<span>13 条已剔除</span>，<span>0 条待复刻</span>。</p></aside>`,
  pc = `<details class="appendix"><summary>从 ChatGPT 到 Orca</summary><div class="timeline" data-part="journey"><ol><li><div><small>起步</small><b>ChatGPT · GPT-3.5</b></div><div><p>查资料、改讲稿，一句一句推敲。</p></div></li><li><div><small>读研时</small><b>Cherry Studio</b></div><div><p>同一段原文交给几个模型，看看谁漏了重点，谁写进了原文没有的内容。</p></div></li><li><div><small>后来</small><b>Codex</b></div><div><p>把审稿经验写成 Skill，让 AI 画图前先查原题、单位和出处。</p></div></li><li><div><small>手动调度</small><b>多个大模型</b></div><div><p>我开始同时操作几个模型。批量整理资料看性价比，复杂问题看推理能力，写代码、做设计就按各自的强项分工。</p></div></li><li><div><small>现在</small><b>Orca</b></div><div><p>我把分工放进 Orca。谁查资料、谁复核、哪一步等我拍板，都在同一项任务里。</p></div></li></ol></div></details><a class="creator-exit" data-sky-link href="#atlas-ai">为什么我把 AI 当成另一个我　↗</a>`;
function mc(e, t, n, r) {
  return `<header class="spread-top"><div><small>${e}　/　${t}</small><h2>${n}</h2></div><p>${r}</p></header>`;
}
function hc({
  lead: e,
  line: t,
  extra: n,
  object: r,
  folder: i,
  chain: a,
  measured: o,
  checked: s,
}) {
  return {
    2: `<div class="essay orca">
 ${e(1, `多智能体协作`, `我和 AI<br> 怎么分工`, `54% 和 27% 都在说暗沉，能直接比吗？做 HPR 调研时，我让 AI 找回原题和出处。一题问全脸，一题只问眼下，我决定分开画。`, dc)}
 <section class="research-story" data-section data-part="skill">
 ${mc(`01.1`, `HPR 市场调研　 /　 Codex Skill`, `画图前，先核对原题`, `技术部准备给 HPR 打样，先试哪两款精华？我查了行业数据和七个品牌的产品资料，把查品牌、核数据的步骤写成 AI 能反复用的规则。这里选了 18 页提案中的四页。`)}
 ${Zo(`research`, `翻阅 HPR 调研提案`)}
 </section>
 ${Io(`ideas`)}
 ${t(`三篇报道，可能只做过一次调查`, `<p>我先看出处。三篇文章都引用同一份白皮书，手里其实只有一份调查。如果确实有两份调查，我会把原题、受访人群和调查时间并排看。问法不同，就分开画图。</p>`)}
 ${pc}
 </div>`,
    3: `<div class="essay materials">
 ${mc(`02`, `企业知识库　 /　 2026.12.27 实拍`, `原料与配方工作台`, `我先访谈同事，问清哪些资料最难找，随后主导搭建了这个工作台。<span class="keep-count">约 20 位同事</span>用过。只记得<span class="keep-count">「神经酰胺 NP」</span>，也能搜正文，找产品、配方和现行资料。`)}
 ${Zo(`materials`, `查看原料与配方工作台`, `desk`)}
 ${n(`模拟取件与换版　·　旧版能打包吗？`, a + `<section data-section><small>情境一　/　已有新版</small><h3>搜到两个版本，哪一份能打包？</h3>` + r(`search`) + `</section><section data-section><small>情境二　/　新版还没到</small><h3>补交一份新版说明书</h3><p>试着改一条产品备注，走完补件、复核和换版，再回到取件清单看这条备注。</p><div data-part="flow"></div></section>`)}
 ${Io(`distribution`)}
 ${Io(`materials`)}
 <section class="handover" data-section data-part="project"><div><h3>为什么把备注放在产品名下</h3><p>「寄样时附技术报告」这句提醒，换了说明书还得用。现在同事只填一次，换版后仍然看得见。要查旧说明书也能找到，寄样包里只放现行版。</p></div>${i}</section>
 ${t(`换版时复验了 ${s} 条链接`, o)}
 ${n(`部署细节`, `<p>整理端用 8766 端口，员工端用 8080，资料和说明经 SSH 回传。我在本机的 8001 端口测试新版。</p>`)}
 </div>`,
    5: `<div class="essay screening direction">
 ${mc(`04`, `C 端　 /　 导演手记`, `我给屁屁拍电影`, `我给家里的小狗屁屁拍了 13 部 AI 短片。选片时，我盯着它偷吃鸡腿的那一眼。抬眼后停半拍，才像是被我撞见了。`)}
 <nav class="audience"><a data-study-link href="#screening">选一部短片 ↓</a><a data-study-link href="#study-making">看导演手记 ↓</a><a data-study-link href="#study-studio">自媒体工作台 ↓</a><a data-study-link href="#study-creator">双平台运营 ↓</a></nav>
 ${ds}
 <div data-part="making">
  ${t(`04.1　/　怎么让屁屁看起来心虚`, `<p>分镜里，我给了三个动作。屁屁低头叼起鸡腿，嘴别松开，只有眼睛往镜头这边抬。停半拍，再把目光收回去。</p><p>我先拿掉灯光和布景。只看这三秒，要是还看不出它发现了我，就先改抬眼的时机。眼神对了，再把雪和灯笼加回来。</p>`)}
 <aside class="direction-notes"><div><small>导演 Skill　 /　 参考图</small><p>场景图定洞口的形状。</p><p>灯光图定冷暖光的位置。</p></div><p>写分镜时，我先用自己的话讲完这场戏。需要换机位，再查接戏规则。两张参考图里的洞口长得不一样，我就写清楚，哪张管形状，哪张只看光。</p></aside>
 ${t(`换个机位，洞口还得对得上`, `<p>做《黑风山 PIPI 大王》时，我选了岩壁拱门，前三集共用。换机位时，我给即梦同一张拱门参照，标明上一镜结束时屁屁站在哪儿、朝哪边走。下一镜里，衣角和光影可以变，动作得接得上。</p>`)}
 ${t(`可灵　/　屁屁这一撞`, `<p>《屁屁大战扫地机器人》里，我用可灵 4.5 做打斗。屁屁先伸爪扑空，接着干脆掉头用屁股撞。我把接触那一瞬间切成特写，接着拉远。鸡腿还在机器上，屁屁已经贴在墙上了。</p>` + lc)}
 ${t(`Vibe Coding　/　<br>跑进雪地，接着滑`, `<p>《屁屁穿越游戏宇宙》改编自浙大猫学长的 VibeMotion。我用 Antigravity 辅助修改 Three.js 里的场景和运动。在跑道尽头，屁屁穿过一道门，落到雪地上滑行。我对着过门前的最后几帧，调整它在下一镜出现的位置和速度。</p>` + uc)}
 ${Io(`cinema`)}

 </div>
  ${mc(`04.2`, `选片与审片　 /　 2026.12.27 工作台截图`, `自媒体工作台`, `做一条短片，我得找回收藏过的镜头、记住改的是哪一版，还得知道它在哪个平台发过。我把这些记录放在同一个工作台，点封面就能查。`)}
 ${Zo(`studio`, `查看个人自媒体工作台`, `studio`)}
 <section class="splice" data-section data-part="select">
 ${mc(`04.3`, `灵感缝合`, `把几段素材拼成一个新选题`, `从我发过的三部短片里挑两段或三段。每种组合，我都试写了一个新故事。`)}
 <div data-splice></div></section>
 ${t(`我的选片台连着知识库`, `<p>最近，我在重新梳理几个工作台之间的联系。以前拆过的镜头，我把运镜、光线和节奏记在 Obsidian 里。现在，这些笔记同步到了自媒体工作台，选片时就能对着原片看。</p><p>拍完以后，经验又往回走。比如「开头有点慢」，这条批注留在第一版上。我写回知识库的，是下次和 AI 一起写分镜时用得上的问题——主角动起来之前，为什么要让观众等这半拍？</p><a data-sky-link href="#atlas-creator">看这条经验怎么用到下一部片子　↗</a>`, `connect`)}
 <div data-part="publish">
 ${Io(`studio`)}
</div>
 ${t(`04.4　/　双平台运营`, `<p>我选定成片，给两个平台分别排期。《花盆一号》12 月 21 日发到抖音，第二天发到小红书。发布后，我再核对两个平台的作品页。</p><p>截至 2026 年 12 月 27 日，放映室按作品去重，共 13 部短片。按平台算，抖音 13 条，小红书 8 条，共 21 条发布记录。</p>`, `creator`)}

 <creator-links></creator-links>
 <a data-study-link class="creator-exit" href="#screening">回放映室选一部　↑</a>
 </div>`,
    6: `<div class="essay channel" data-part="business">
 ${mc(`05`, `B 端　 /　 公司微信视频号`, `谦语千讯`, `我负责公司视频号的发布，也参与脚本、分镜和动画制作。讲反胶束时，我们实拍了油和水混合的过程。`)}
 <div data-channel-report></div></div>`,
    7: `<div class="essay star-case">
 ${Ks}
 <section class="star-data" aria-label="按领域看">${fc}</section>
 ${atlasExamples}
 ${pipiCollection}
 ${Io(`atlas`)}
 <section class="frame-ledger" aria-label="重庆日落实例">
 <div><small>《重庆日落》　/　成片</small><h3>我想让观众先看到屁屁</h3><p>窗外一亮，目光很容易被夕阳带走。我把开头留在隧道里，让人先看清玻璃上的小狗。等列车驶出去，江面才从倒影后面显出来。</p>
 <a data-sky-link href="#screening" data-film-cue="pipi-muse-chongqing">看这段成片　↗</a></div>
 <figure><img src="gallery/frames/pipi-muse-chongqing-0.webp" width="512" height="288" loading="lazy" alt="隧道中映在车窗上的屁屁"><img src="gallery/frames/pipi-muse-chongqing-1.webp" width="512" height="288" loading="lazy" alt="出隧道后江面和倒影叠在一起"></figure>
 </section>
 ${qs}
 </div>`,
  };
}
var gc = (e, t, n, r, i) =>
    `<div class="overture"><header><small>0${e}　/　${t}</small><h2>${n}</h2><p>${r}</p></header>${i}</div>`,
  _c = (e, t, n = ``) =>
    `<section class="prose" data-section ${n ? `data-part="` + n + `"` : ``}><h3>${e}</h3><div>${t}</div></section>`,
  vc = (e, t) =>
    `<details class="appendix"><summary>${e}</summary>${t}</details>`,
  yc = (e) => `<div data-part="${e}" data-page="${e}" class="folio"></div>`,
  bc = `<figure class="glass" role="img" aria-label="冰透档案夹里的原料资料"><img src="glass/base.webp" alt=""><img src="glass/papers.webp" alt=""><img src="glass/lid.webp" alt=""></figure>`,
  xc = [
    [
      `批次接收`,
      `先留好原件和接收批次。下次有人问起旧版里的那句话，我能找回当时的文件。`,
    ],
    [
      `清洗审核`,
      `同名文件可能对应不同型号。我先比对来源和内容，把归属不清的交给人复核。`,
    ],
    [
      `产品主档`,
      `我把原料别名、配方和文件都连回产品。只改说明书时，不用重建整张产品卡。`,
    ],
    [
      `检索定位`,
      `搜到旧说明书里的成分名，我先看它在哪一段出现，再回到对应的产品。`,
    ],
    [`打包交付`, `历史版本留作回查。打包时我只让同事勾选当前可取的文件。`],
    [
      `业务备注`,
      `寄样要附哪份报告，是同事在业务中积累的经验。我把这条备注留在产品名下。`,
    ],
    [
      `使用反馈`,
      `同事发现缺件可以直接回传。补交的文件先回到审核环节，核对归属、复验链接后，再让同事取件。`,
    ],
  ],
  Sc = {
    ...hc({
      lead: gc,
      line: _c,
      extra: vc,
      object: yc,
      folder: bc,
      chain: `<div class="chain"><ul aria-label="工作台功能">${xc.map(([e], t) => `<li><button type="button" data-node="${t}">${e}</button></li>`).join(``)}</ul><p aria-live="polite"></p></div>`,
      measured: `<small>${tc.date}　工作台版本验收</small><dl>${[
        [`文档版本`, tc.versions],
        [`产品与文档关联`, tc.relations],
        [`文件链接`, tc.links],
      ]
        .map(
          ([e, t]) =>
            `<div><dt>${e}</dt><dd>${t.toLocaleString(`en-US`)}</dd></div>`,
        )
        .join(
          ``,
        )}</dl><p>能点开链接，还得确认下载到的是那一版文件。这批 531 条现行链接都通过了检查，文件大小、校验值和下载的附件都对得上。</p>`,
      checked: tc.checked,
    }),
    4: Uo(gc, yc),
  };
function Cc(e) {
  let t = e.querySelectorAll(`[data-node]`);
  function n(n) {
    (t.forEach((e, t) => e.setAttribute(`aria-pressed`, String(n === t))),
      (e.querySelector(`.chain p`).textContent = xc[n][1]));
  }
  t.length && (t.forEach((e, t) => (e.onclick = () => n(t))), n(3));
}
var wc = {
    journey: 2,
    connect: 5,
    skill: 2,
    proposal: 2,
    project: 3,
    modules: 3,
    desk: 3,
    search: 3,
    flow: 3,
    select: 5, review: 5, publish: 5, studio: 5, making: 5, screening: 5, creator: 5,
    light: 4, routes: 4, formula: 4, evidence: 4, site: 4, query: 4,
    business: 6, months: 6, ranking: 6,
  },
  Tc = (e) => (Object.hasOwn(wc, e) ? wc[e] : -1),
  Ec = { 0: oc, 8: qo, 9: Jo };
// Keep the opening spread in the first paint. Queue complete DOM sections, not
// clipped copies. Input, anchor lookup and history snapshots can drain the queue.
function stageReading(book, id, source, immediate) {
  const target = {2:'.research-story', 3:'[data-series="materials"]', 4:'.np-site', 5:'.projection'}[id];
  if (!target || immediate) {
    book.innerHTML = source;
    return;
  }
  const template = document.createElement('template');
  template.innerHTML = source;
  const essay = template.content.firstElementChild;
  const first = essay.querySelector(target);
  if (!first || first.parentElement !== essay) {
    book.replaceChildren(template.content);
    return;
  }
  const rest = document.createDocumentFragment();
  while (first.nextSibling) rest.append(first.nextSibling);
  const batches = [];
  if (id === 2) {
    const deck = first.querySelector('.proof-deck');
    if (deck) {
      // Start the real image request now, even if layout waits for a frame.
      deck.remove();
      document.adoptNode(deck);
      es(deck);
      batches.push(() => first.append(deck));
    }
  }
  book.replaceChildren(template.content);
  batches.push(() => {
    essay.append(rest);
    restSetup();
  });
  function restSetup() {
    if (id === 5) {
      essay.querySelectorAll('.proof-deck').forEach(es);
      Fa(essay.querySelector('[data-splice]'));
    }
    if (id === 4) Qs(essay.querySelector('[data-part="light"]'));
    if (id === 3) initDesk(essay);
    essay.querySelectorAll('[data-plan]').forEach(zo);
  }
  const controller = new AbortController();
  const stop = () => {
    controller.abort();
    delete book.finishReading;
    delete book.stopReading;
  };
  const flush = () => {
    stop();
    while (batches.length) batches.shift()();
  };
  const next = () => requestAnimationFrame(() => setTimeout(() => {
    if (controller.signal.aborted) return;
    batches.shift()();
    if (batches.length) next();
    else stop();
  }, 0));
  book.stopReading = stop;
  book.finishReading = flush;
  for (const event of ['keydown','beforematch','beforeprint','wheel','touchmove'])
    window.addEventListener(event, flush, {capture:true, passive:true, signal:controller.signal});
  next();
}
function Dc(e) {
  e.stopReading?.();
  e.querySelectorAll('.projection video').forEach(releaseFilm);
  (e.querySelector(`.star-case`)?.release?.(),
    e.querySelector(`.agents-art`)?.release?.(),
    e.querySelectorAll(`[data-plan]`).forEach((e) => e.release?.()));
}
function Oc(e, t, n, r) {
  (Dc(e),
    e.querySelectorAll(`video`).forEach((e) => e.pause()),
    stageReading(e, t, Sc[t] ?? Ec[t], r || history.state?.restoreArticle || history.state?.iceZoom),
    (e.dataset.caseId = t),
    (e.querySelector(`h2`).id = `reading-title`),
    e
      .querySelectorAll(`[data-case]`)
      .forEach((e) => (e.onclick = () => n(+e.dataset.case))),
    e.querySelectorAll(`.proof-deck`).forEach(es),
    t === 5 && fs(e.querySelector(`.projection`)),
    t === 7 && Js(e.querySelector(`.star-case`)));
  let i = (t) => e.querySelector(`[data-part="` + t + `"]`);
  (e.querySelectorAll(`[data-plan]`).forEach(zo),
    t === 0 && sc(e),
    t === 2 && ic(e.querySelector(`.agents-art`)),
    !e.finishReading && t === 3 && initDesk(e),
    t === 6 && channelReport(e.querySelector("[data-channel-report]")),
    !e.finishReading && t === 5 && Fa(e.querySelector(`[data-splice]`)),
    t === 4 && (e.finishReading || Qs(i(`light`)), Ko(e)));
}
function initDesk(e) {
  let i = (t) => e.querySelector(`[data-part="` + t + `"]`);
  (ec(i(`search`)),
      nc(i(`flow`), {
        note: `寄样时附技术报告`,
        write(t) {
          ((this.note = t),
            e.querySelectorAll(`input[aria-label="产品备注"]`).forEach((e) => {
              e.value !== t && (e.value = t);
            }));
        },
      }),
      Cc(e));
}
function kc(e, t) {
  e.finishReading?.();
  ((t === `proposal` || t === `skill`) &&
    (e
      .querySelector(`[data-series="research"]`)
      ?.selectPage?.(t === `proposal` ? `18` : Yo.research[firstResearchSlide].file),
    (t = `skill`)),
    t === "formula" && (e.querySelector(".assessment details").open=true),
    t === `evidence` && (t = `site`),
    t === `review` &&
      (e.querySelector(`[data-series="studio"]`)?.selectPage?.(`review`),
      (t = `studio`)));
  let n = e.querySelector(`[data-part="` + t + `"]`);
  if (!n) return;
  let r = n.closest(`details`);
  r && (r.open = !0);
  let i = n.closest(`[data-section]`) || n,
    a =
      n.getBoundingClientRect().top - i.getBoundingClientRect().top >
      Math.min(innerHeight * 0.3, 202)
        ? n
        : i;
  ((a.tabIndex = -1),
    a.focus({ preventScroll: !0 }),
    a.scrollIntoView({ block: `start`, behavior: `instant` }));
}
function Ac(e) {
  e.finishReading?.();
  return {
    channel: e.querySelector("[data-channel-report]")?.snapshot?.(),
    splice: e.querySelector(`[data-splice]`)?.snapshot?.(),
    lab: e.querySelector(`[data-lab]`)?.snapshot?.(),
    angle: e.querySelector(`.lamps input`)?.value,
    path: e.querySelector(`[data-channel]`)?.dataset.channel,
    open: Array.from(e.querySelectorAll(`details`), (e) => e.open),
    slides: Array.from(
      e.querySelectorAll(`[data-series]`),
      (e) => +e.dataset.active,
    ),
    sky: e.querySelector(`.star-case`)?.snapshot?.(),
    film: e.querySelector(`.projection`)?.snapshot?.(),
  };
}
function jc(e, t) {
  e.finishReading?.();
  if (!t) return;
  if(t.channel)e.querySelector("[data-channel-report]")?.restore?.(t.channel);
  (t.splice != null && e.querySelector(`[data-splice]`)?.restore?.(t.splice),
    t.lab && e.querySelector(`[data-lab]`)?.restore?.(t.lab));
  let n = e.querySelector(`.lamps input`);
  (n &&
    t.angle != null &&
    ((n.value = t.angle), n.dispatchEvent(new Event(`input`))),
    t.path && e.querySelector(`[data-plan]`)?.restore?.(t.path),
    t.sky && e.querySelector(`.star-case`)?.restore(t.sky),
    e.querySelectorAll(`details`).forEach((e, n) => {
      e.open = !!t.open[n];
    }),
    e
      .querySelectorAll(`[data-series]`)
      .forEach((e, n) => e.restore(t.slides[n] || 0)),
    t.film && e.querySelector(`.projection`)?.restore(t.film));
}
var Mc = `modulepreload`,
  Nc = function (e, t) {
    return new URL(e, t).href;
  },
  Pc = {},
  Fc = function (e) {
    return e.pathname.endsWith(`.css`);
  },
  Ic = function (e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
      e[t] = void 0;
      return;
    }
    let i = r.then(
      () => {
        e[t] = void 0;
      },
      (n) => {
        throw ((e[t] = void 0), n);
      },
    );
    return ((e[t] = i), i);
  },
  Lc = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      }
      function s(e) {
        return import.meta.resolve
          ? new URL(import.meta.resolve(e))
          : new URL(e, import.meta.url);
      }
      r = o(
        t
          .map((t) => {
            t = Nc(t, n);
            let r = s(t),
              i = Fc(r);
            return Ic(Pc, r.href, () => {
              if (e === void 0) {
                e = { all: new Set(), styles: new Set() };
                let t = document.getElementsByTagName(`link`);
                for (let n = t.length - 1; n >= 0; n--) {
                  let r = t[n];
                  (e.all.add(r.href),
                    r.rel === `stylesheet` && e.styles.add(r.href));
                }
              }
              if ((i ? e.styles : e.all).has(r.href)) return;
              let t = document.createElement(`link`);
              if (
                ((t.rel = i ? `stylesheet` : Mc),
                i || (t.as = `script`),
                (t.crossOrigin = ``),
                (t.href = r.href),
                a && t.setAttribute(`nonce`, a),
                document.head.appendChild(t),
                i)
              )
                return new Promise((e, n) => {
                  let i = (a) => {
                    (t.removeEventListener(`load`, i),
                      t.removeEventListener(`error`, i),
                      a.type === `error`
                        ? n(Error(`Unable to preload CSS for ${r}`))
                        : e(a));
                  };
                  (t.addEventListener(`load`, i),
                    t.addEventListener(`error`, i));
                });
            });
          })
          .filter((e) => e !== void 0),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
        throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  },
  Rc = (e) => {
    U(e, zc());
  },
  zc = H(
    `<svg viewBox="-1 -1.5 313 35" fill="currentColor" fill-rule="evenodd" aria-hidden="true" focusable="false"><path pathLength="1" d="M0 32L8.3 7.1Q10.7-.4 16.6-.4Q22.5-.4 24.9 7.1L33.2 32H26.1L23.95 25.2H9.25L7.1 32ZM11.1 19.4H22.1L18.6 8.4Q17.8 5.9 16.6 5.9Q15.4 5.9 14.6 8.4Z"></path><path pathLength="1" d="M36 32V0H43.1L58.6 21.6V0H65V32H58L42.4 10.3V32Z"></path><path pathLength="1" d="M85.7-.55C96.1-.55 102.6 5.95 102.6 16C102.6 26.45 96.65 32.55 85.7 32.55C74.75 32.55 68.8 26.45 68.8 16C68.8 5.95 75.3-.55 85.7-.55ZM85.7 5.45C79.2 5.45 75.55 9.65 75.55 16C75.55 22.9 78.95 26.55 85.7 26.55C92.45 26.55 95.85 22.9 95.85 16C95.85 9.65 92.2 5.45 85.7 5.45Z"></path><path pathLength="1" d="M104 0H133V6.1H121.8V32H115.2V6.1H104Z"></path><path pathLength="1" d="M136.4 0H143V12.9H158.5V0H165.1V32H158.5V19H143V32H136.4Z"></path><path pathLength="1" d="M170.2 0H194.8V5.95H176.8V12.95H192V18.75H176.8V26.05H195.1V32H170.2Z"></path><path pathLength="1" d="M199.3 32V0H215.5Q227.4 0 227.4 10.75Q227.4 18.15 220.3 20.55L229.2 32H220.95L213.1 21.45H205.9V32ZM205.9 5.95V15.65H215.2Q220.7 15.65 220.7 10.75Q220.7 5.95 215.2 5.95Z"></path><path pathLength="1" d="M245 32V0H252L263 17.85L274 0H281V32H274.55V10.85L265.05 26H260.95L251.45 10.85V32Z"></path><path pathLength="1" d="M286.1 0H311L307.45 5.95H292.7V12.95H308V18.75H292.7V26.05H311V32H286.1Z"></path></svg>`,
  ),
  Bc = Fr(`<button class="hello">和屁屁打招呼</button>`),
  Vc = Fr(
    `<section class="project-overlay"><div class="depth-type" aria-hidden="true"><span> </span><span> </span></div> <div class="project-heading" aria-live="polite"><span class="cipher"> </span> <h2> </h2> <span class="compact-question"> </span> <div class="leader leader-left" aria-hidden="true"><svg width="1" height="1" overflow="visible"><path pathLength="1"></path><circle r="2"></circle></svg></div></div> <div class="object-label" aria-hidden="true">[ 冰封档案 ]<br/><span class="cipher">JT / COLLECTION</span><svg class="reading-ray" width="1" height="1" overflow="visible"><path pathLength="1"></path><circle r="1.8"></circle></svg></div> <button tabindex="-1" aria-hidden="true" class="project-hit-area"></button> <button class="project-open"><span class="project-date"> </span> <span>打开作品 <!></span> <span class="button-underline"></span></button></section>`,
  ),
  Hc = Fr(
    `<section class="social-overlay" aria-label="粒子雕塑"><p class="social-title">江涛　/　药学硕士 · 化妆品原料研究</p> <button class="shape-arrow previous" aria-label="上一组粒子"><!></button> <button class="shape-arrow next" aria-label="下一组粒子"><!></button> <div class="social-selector"><button class="adjacent-social"> </button> <button class="selected-social corner-frame" aria-live="polite"> </button> <button class="adjacent-social"> </button></div></section>`,
  ),
  Uc = Fr(
    `<button class="scroll-prompt">跟屁屁出发 <span aria-hidden="true">↓</span><span class="scroll-line"></span></button>`,
  ),
  Wc = Fr(
    `<div class="loading-screen" role="status" aria-live="polite"><span class="loading-percentage"> </span> <div class="loading-track"><div></div></div> <span class="loading-credit">正在载入冰屋，可先阅读</span></div>`,
  ),
  Gc = Fr(
    `<button class="snow-row"><small aria-hidden="true"></small><span> </span> <i aria-hidden="true"> </i> <!></button>`,
  ),
  Kc = Fr(
    `<section class="error-screen snow-edition" aria-label="作品集 · 阅读版"><div class="paper-cover"><header><!> <h1>江涛｜药学硕士 · 化妆品原料产品经理</h1></header> <div class="plate-caption"><p>如果另一个我，拥有我积累的知识与经验，<br/>他能做到什么？</p></div></div> <div class="snow-index"><div class="snow-pages"><div class="index-id"><span>精选作品</span><span>01 — 06</span></div> <!> <div class="paper-last"><button>关于我</button> <button>个人履历</button> <a href="films.html">公司视频目录</a> <button>目录</button></div> <div class="paper-retry"><span>三维场景暂不可用</span> <button data-ice-retry="" aria-describedby="scene-retry">重新载入</button></div> <div role="status" id="scene-retry"></div></div></div></section>`,
  ),
  qc = Fr(`<i></i> `, 1),
  Jc = Fr(
    `<div></div> <main class="journey" aria-label="江涛的作品导览"><section class="semantic-section intro-section" aria-label="雪山冰屋"><h1 class="sr-only">江涛 / ANOTHER ME</h1></section> <section id="portfolio" class="semantic-section portfolio-section" aria-label="六件作品"></section> <section id="connect" class="semantic-section connect-section" aria-label="关于我"></section></main> <div><header class="brand-block"><!> <button class="brand" aria-label="ANOTHER ME · 回到起点"><span class="sr-only">ANOTHER ME</span> <!></button> <div>江涛｜药学硕士 · 化妆品原料产品经理</div></header> <aside><p>如果另一个我，拥有我积累的知识与经验，<br/>他能做到什么？</p></aside> <!> <!> <footer class="bottom-controls"><div class="bottom-left"><!></div> <button class="directory" aria-haspopup="dialog"><i aria-hidden="true"></i>目录</button></footer></div> <!> <!> <dialog aria-labelledby="reading-title"><div class="backline"><span class="reading-location" aria-hidden="true"><svg viewBox="0 0 34 33" fill-rule="evenodd" fill="currentColor"><path d="M0 32L8.3 7.1Q10.7-.4 16.6-.4Q22.5-.4 24.9 7.1L33.2 32H26.1L23.95 25.2H9.25L7.1 32ZM11.1 19.4H22.1L18.6 8.4Q17.8 5.9 16.6 5.9Q15.4 5.9 14.6 8.4Z"></path></svg> <b>ANOTHER ME</b> <!></span> <button class="close-project"><!> </button></div> <article class="book"></article></dialog>`,
    1,
  );
function Yc(e, t) {
  He(t, !0);
  let n, r, i, a;
  function o(e) {
    return a?.label(e);
  }
  const gate = document.getElementById('ice-gate');
  function resetGate() {
    gate.dataset.choice = '';
    gate.querySelector('output').textContent = '';
    gate.querySelector('[data-go=guide]').setAttribute('aria-pressed','false');
  }
  function s() {
    document.getElementById(`ice-boot`)?.remove();
  }
  let c = Lt(!1),
    l = Lt(0),
    u = Lt(``),
    d = Lt(Gt({ chapter: `igloo`, project: 0, progress: 0, transition: !1 })),
    f = Lt(null),
    p = Lt(0),
    m,
    h = lt(() => wa[V(d).project]),
    g = [
      `works`,
      ``,
      `orca`,
      `materials`,
      `pearl`,
      `direction`,
      `business`,
      `atlas`,
      `resume`,
      `about`,
    ],
    _ = Lt(``),
    v = Lt(``),
    y = lt(() =>
      V(f) !== null && V(f) >= 2 && V(f) < 8
        ? wa[V(f) - 2].name
        : V(f) === 9
          ? `关于我`
          : V(f) === 8
            ? `个人履历`
            : ``,
    ),
    b = null,
    x = 0,
    S = ``,
    C = Lt(!1),
    w = new URLSearchParams(location.search).get(`from`);
  function ee(e) {
    ((x = i.scrollTop), (S = `[data-case="` + e + `"]`), E(e));
  }
  let T = !1,
    te = !1;
  function ne() {
    let e = m.querySelector(`[data-series="research"] [data-slide="2"]`);
    if (!e) return;
    e.click();
    let t = m.querySelector(`[data-series="research"]`);
    (t &&
      t.getBoundingClientRect().bottom > innerHeight &&
      t.scrollIntoView({ block: `start`, behavior: `instant` }),
      e.focus({ preventScroll: !0 }));
  }
  function re(e) {
    if (!i.open || V(f) === null) return;
    let t = ce(e);
    history.replaceState({ ...history.state, restoreArticle: t }, ``);
    let n = e.hash.slice(1),
      r = n === "screening" ? n : n.startsWith(`study-`) ? n.slice(6) : ``,
      a = r ? Tc(r) : atlasTab(n) !== null ? 7 : g.indexOf(n);
    if (a < 2) return;
    E(a, !1, r);
    let o = e.getAttribute(`data-film-cue`);
    (a === 7 && showAtlasTab(m, n, t.id),
      a === 5 && o !== null && m.querySelector(`.projection`)?.cue?.(o));
    let s = e.hasAttribute(`data-hpr-figure`) && r === `skill`;
    (s && ne(),
      history.replaceState(
        { ...history.state, fromArticle: t, cue: o, figure: s },
        ``,
        e.hash,
      ),
      I(v, t.id === 7 ? `返回星图` : t.id === a ? `回到上文` : `返回上篇`, !0));
  }
  // Only a direct main -> dialog entry can dismiss before asynchronous history traversal.
  // Nested articles, restoration and hash routes stay on the existing history path.
  function backToPrevious(){
    const item=history.state;
    if(item?.rootDialog && !item.menu && !item.fromArticle && !V(_) && i.open){
      i.close()
      if(V(c)&&!V(u))a?.setDetail(false)
    }
    history.back()
  }
  function ie() {
    T
      ? (te = !0)
      : history.state?.iceChild
        ? ((T = !0), backToPrevious())
        : w === `films`
          ? (location.href = `films.html`)
          : w === `sky`
            ? (location.href = `knowledge.html?restore`)
            : V(_) && V(f) !== null
              ? (history.replaceState(null, ``, `#` + g[V(f)]),
                I(_, ``),
                (i.scrollTop = 0),
                i.querySelector(`button`)?.focus({ preventScroll: !0 }))
              : se();
  }
  let ae = Lt(!1);
  function oe() {
    V(f) === null &&
      (I(ae, !0),
      E(V(d).project + 2),
      m.firstElementChild?.classList.add(`from-ice`));
  }
  function E(e, t = !1, n = ``) {
    (i.open ||
      (b =
        document.activeElement === document.body
          ? document.querySelector(e === 0 ? `.directory` : `.project-open`)
          : document.activeElement),
      t ||
        (history.replaceState(
          { ...history.state, menuTop: x, menuFocus: S },
          ``,
        ),
        history.pushState(
          { iceChild: !0, menu: e !== 0 && V(f) === 0, rootDialog: !i.open && V(f)===null && !location.hash && !w },
          ``,
          `#` + g[e],
        )),
      I(C, !!history.state?.menu),
      I(
        v,
        history.state?.fromArticle?.id === 7
          ? `返回星图`
          : history.state?.fromArticle
            ? `返回上篇`
            : ``,
        !0,
      ));
    let r = V(f) === e;
    (I(_, n, !0),
      I(f, e, !0),
      V(c) && !V(u) && a?.setDetail(!0),
      i.open ? (i.scrollTop = 0) : i.showModal(),
      r || Oc(m, e, ee, n),
      (history.state?.menuFocus && e===0 || !i.contains(document.activeElement) || (!n && document.activeElement !== i.querySelector("button"))) && (
        (e === 0 && history.state?.menuFocus
          ? m.querySelector(history.state.menuFocus)
          : null) || i.querySelector(`button`)
      )?.focus({ preventScroll: !0 }),
      e === 0 && history.state?.menuTop && (i.scrollTop = history.state.menuTop),
      n && kc(m, n));
  }
  function se() {
    (history.replaceState(null, ``, location.pathname),
      I(_, ``),
      m.querySelectorAll(`video`).forEach((e) => e.pause()),
      i.open && i.close(),
      Dc(m),
      m.replaceChildren(),
      b?.isConnected && b.focus({ preventScroll: !0 }),
      V(ae) &&
        !matchMedia(`(prefers-reduced-motion: reduce)`).matches &&
        document
          .querySelector(`.project-overlay .leader path`)
          ?.animate([{ strokeDashoffset: `1` }, { strokeDashoffset: `0` }], {
            duration: 175,
            delay: 54,
            fill: `backwards`,
            easing: `ease-out`,
          }),
      I(f, null),
      I(ae, !1),
      V(c) && !V(u) && a?.detailOpen && a.setDetail(!1));
  }
  function ce(e) {
    let t = e || document.activeElement,
      n = t?.getAttribute(`href`),
      r = t?.closest(`[data-theme-note]`)?.dataset.themeNote,
      a = location.hash.slice(1);
    return {
      id: V(f),
      top: i.scrollTop,
      link: n,
      note: r,
      fragment: a,
      entry: V(_),
      paper: Ac(m),
      menu: history.state?.menu,
      menuTop: x,
      menuFocus: S,
      origin: history.state?.fromArticle,
    };
  }
  function le(e) {
    let t = {
      ...ce(e),
      y: scrollY / Math.max(1, r.offsetHeight - innerHeight),
      shape: V(p),
    };
    i.open && history.replaceState({ ...history.state, restoreArticle: t }, ``);
    try {
      sessionStorage.curationReturn = JSON.stringify(t);
    } catch {}
  }
  function D(e) {
    (I(_, e.entry || ``, !0),
      jc(m, e.paper),
      (i.scrollTop = e.top),
      Array.from(m.querySelectorAll(`a`))
        .find(
          (t) =>
            !t.closest(`[hidden]`) &&
            t.getAttribute(`href`) === e.link &&
            (!e.note ||
              t.closest(`[data-theme-note]`)?.dataset.themeNote === e.note),
        )
        ?.focus({ preventScroll: !0 }));
  }
  function ue(e) {
    (I(p, (V(p) + e + Ta.length) % Ta.length), a?.setShape(V(p)));
  }
  document.addEventListener("orbit-open",ev=>{if(V(f)===null)E(ev.detail)});function de() {
    V(p) === 2 ? E(7) : E(V(p) === 0 ? 5 : V(p) === 1 ? 9 : 8);
  }
  function fe(e) {
    V(d).chapter === `connect`
      ? ue(e)
      : V(d).chapter === `portfolio` && a?.stepGallery(e);
  }
  let O,
    pe = !1,
    me = 0;
  function he() {
    (O?.target && (pe = !0), (O = void 0));
  }
  function ge(e) {
    if ((clearTimeout(me), e.pointerType !== `touch`)) {
      pe = !1;
      return;
    }
    if (!e.isPrimary) {
      he();
      return;
    }
    ((pe = !1), (O = void 0));
    let t = e.target;
    if (V(f) !== null || t.closest(`a,dialog`)) return;
    let n = t.closest(`.project-open,.project-hit-area`),
      r = !t.closest(`button:not(.project-hit-area)`);
    (r || n) &&
      (O = {
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId,
        start: e.timeStamp,
        target: n,
        drag: !1,
        swipe: r,
      });
  }
  function _e(e) {
    O?.id === e.pointerId &&
      !O.drag &&
      (O.drag = Math.hypot(e.clientX - O.x, e.clientY - O.y) >= 10);
  }
  function k(e) {
    if (O?.id !== e.pointerId) return;
    _e(e);
    let t = O,
      n = e.clientX - t.x,
      r = e.clientY - t.y;
    if ((he(), !(V(d).transition || V(f) !== null))) {
      if (t.swipe && Math.abs(n) > 46 && Math.abs(n) > Math.abs(r) * 1.7)
        fe(n < 0 ? 1 : -1);
      else if (
        !t.drag &&
        t.target &&
        e.timeStamp - t.start < 550 &&
        t.target.contains(document.elementFromPoint(e.clientX, e.clientY)) &&
        V(d).chapter === `portfolio`
      ) {
        pe = !1;
        let e = V(d).project;
        me = window.setTimeout(() => {
          V(f) === null &&
            V(d).chapter === `portfolio` &&
            !V(d).transition &&
            V(d).project === e &&
            t.target?.isConnected &&
            oe();
        }, 86);
      }
    }
  }
  function ve(e) {
    (clearTimeout(me), (pe && e.detail !== 0) || oe());
  }
  function A(e) {
    (V(f) !== null && se(), a?.navigate(Aa[e]));
  }
  function j() {
    const zoom = history.state?.iceZoom;
    const current = m.querySelector('[data-zoom-view][open]');
    if (current) {
      const sameArticle = current.closest('.book').dataset.caseId === String(V(f)) &&
        current.articleHash === location.hash;
      current.dismiss();
      if (sameArticle && !zoom) return;
    }
    routeArticle();
    // Forward traversal or reload: reconstruct the existing layer without
    // pushing a second entry, including when the article itself was a deep link.
    if (zoom && zoom.hash === location.hash && i.open) {
      m.finishReading?.();
      const deck = Array.from(m.querySelectorAll('[data-series]')).find(d => d.dataset.series === zoom.series);
      if (!deck) return;
      deck.restore(zoom.slide);
      i.scrollTop = zoom.top;
      deck.openZoom(true);
    }
  }
  function routeArticle() {
    let e = location.hash.slice(1),
      t = history.state?.restoreArticle;
    if (
      t &&
      g[t.id] &&
      e === (t.fragment || (t.entry ? `study-${t.entry}` : g[t.id]))
    ) {
      (V(f) !== t.id || V(_) !== (t.entry || ``)) &&
        (V(f) === null &&
          Number.isFinite(t.y) &&
          (window.scrollTo({
            top: t.y * (r.offsetHeight - innerHeight),
            behavior: `instant`,
          }),
          ue((t.shape || 0) - V(p))),
        E(t.id, !0),
        D(t));
      return;
    }
    if (e === `study-films`) {
      location.replace(`films.html`);
      return;
    }
    if (e === `return`) {
      history.replaceState(null, ``, location.pathname);
      let e;
      try {
        e = JSON.parse(sessionStorage.curationReturn || `null`);
      } catch {
        return;
      }
      if (!e) return;
      let { y: t, shape: n, id: i } = e;
      if (
        (window.scrollTo(0, t * (r.offsetHeight - innerHeight)),
        ue(n - V(p)),
        i !== null && g[i])
      ) {
        let t = [];
        for (let n = e; n && g[n.id] && t.length < 6; n = n.origin)
          t.unshift(n);
        let n = t[0];
        n.menu &&
          ((x = n.menuTop || 0),
          (S = n.menuFocus || `[data-case="` + n.id + `"]`),
          history.pushState(
            { iceChild: !0, menuTop: x, menuFocus: S },
            ``,
            `#works`,
          ));
        for (let e of t) {
          let t = e.fragment || (e.entry ? `study-` + e.entry : g[e.id]);
          history.pushState(
            {
              iceChild: !0,
              menu: e.menu,
              menuTop: e.menuTop,
              menuFocus: e.menuFocus,
              fromArticle: e.origin,
              restoreArticle: e,
            },
            ``,
            `#` + t,
          );
        }
        (E(i, !0), D(e));
      } else
        requestAnimationFrame(() =>
          document
            .querySelector(`.selected-social,.directory`)
            ?.focus({ preventScroll: !0 }),
        );
      return;
    }
    let n = e === "screening" ? e : e.startsWith(`study-`) ? e.slice(6) : ``,
      a =
        e === `atlas-themes` ? `themes` : e === `atlas-browse` ? `browse` : ``,
      o = a || atlasTab(e) !== null ? 7 : n ? Tc(n) : g.indexOf(e);
    if (
      (e &&
        o >= 0 &&
        (V(f) !== o || n !== V(_) || atlasTab(e) !== null) &&
        (!history.state?.iceChild &&
          o >= 2 &&
          o < 2 + wa.length &&
          !w &&
          window.scrollTo({
            top: (matchMedia("(prefers-reduced-motion: reduce)").matches?1:630/820) * ka[o - 2] * (r.offsetHeight - innerHeight),
            behavior: `instant`,
          }),
        E(o, !0, n),
        o === 7 && showAtlasTab(m, e, history.state?.fromArticle?.id),
        n === `skill` && history.state?.figure && ne(),
        o === 5 &&
          history.state?.cue &&
          m.querySelector(`.projection`)?.cue?.(history.state.cue)),
      a)
    ) {
      let e = m.querySelector(`#` + a);
      e && ((e.open = !0), e.scrollIntoView({ block: `start` }));
    }
    !e && (V(f) !== null || i.open) && se();
  }
  function ye() {
    let e = te;
    ((te = T = !1), j(), e && V(f) !== null && ie());
  }
  function xe() {
    !i.open && !T && V(f) !== null && se();
  }
  Ji(() => {
    let e = !0;
    (`scrollRestoration` in history && (history.scrollRestoration = `manual`),
      location.hash !== `#return` && j());
    function t(t) {
      e && (s(), I(u, String(t), !0), a?.dispose(), (a = void 0), j());
    }
    // Give the first reading request a head start. Never hold the guide for a failed image.
    let startScene, firstFigure;
    const o = new Promise(done => { startScene = done; });
    function prioritizeFigure() {
      if (firstFigure) return;
      firstFigure = new Image();
      firstFigure.fetchPriority = 'high';
      firstFigure.src = './gallery/research/' + Yo.research[firstResearchSlide].file + '.png';
      // Leave the main thread free for the menu and its first transition.
      setTimeout(startScene, location.hash === '#orca' ? 900 : 1900);
    }
    function choose() {
      if (i.open || V(u)) return resetGate();
      if (gate.dataset.choice === 'read') {
        resetGate();
        prioritizeFigure();
        gate.querySelector('[data-go=read]').focus({preventScroll:true});
        E(0);
      } else if (gate.dataset.choice === 'guide') {
        startScene();
        if (V(c)) { resetGate(); A(1); }
      }
    }
    gate.addEventListener('choose',choose);
    if (location.hash === '#orca' || location.hash === '#works') prioritizeFigure();
    if (gate.dataset.choice) choose();
    requestAnimationFrame(() => {
      if (!firstFigure) setTimeout(() => { if (!firstFigure) startScene(); }, location.hash ? 0 : 900);
    });
    Promise.all([
      Lc(
        () => import(`./Experience-76d86cb48008.js?collect=1230`),
        __vite__mapDeps([0, 1, 2]),
        import.meta.url,
      ),
      o,
    ])
      .then(([{ Experience: o }]) => {
        if (e)
          try {
            a = new o({
              host: n,
              journey: r,
              isReading: () => i.open,
              reduced: matchMedia(`(prefers-reduced-motion: reduce)`).matches,
              onProgress: (e) => {
                if(e>0.18 && !seedRequested && !i.open && matchMedia('(max-width:699px)').matches)prepareSkySurface()

                I(l, Math.max(V(l), Math.min(96, Math.round(e * 96))), !0);
              },
              onReady: () => {
                document.addEventListener('floe-jump',ev=>{
                  if(V(f)!==null || !Number.isInteger(ev.detail) || ev.detail<0 || ev.detail>5)return;
                  if(a?.finale)a.finale.flight=null;
                  a?.navigate(ka[ev.detail])
                });
                (I(l, 100),
                  I(c, !0),
                  requestAnimationFrame(s),
                  i.open ? a?.setDetail(!0) : j());
                if (gate.dataset.choice === 'guide') {
                  resetGate();
                  if (!i.open && !location.hash && !scrollY) A(1);
                }
              },
              onState: (e) => {
                if(e.project>=3 && !e.transition && !seedRequested && !i.open)
                  prepareThread()
                if(e.project===4&&!e.transition && !skySeeds.size)
                  (window.requestIdleCallback||setTimeout)(()=>skyCache(innerWidth<700));
                document.body.dataset.exhibit=e.chapter==='portfolio' && !e.transition && e.project<5 ? String(e.project+1) : '';
                I(d, e, !0);
              },
              onError: t,
            });
          } catch (e) {
            t(e);
          }
      })
      .catch(t);
    let p = (e) => {
      if (!(
        document.fullscreenElement || m.querySelector(`[data-zoom-view][open]`)
      )) {
        if (e.key === `Escape` && V(f) !== null && !e.isComposing)
          (e.preventDefault(), e.repeat || ie());
        else if (
          !(
            !V(c) ||
            V(u) ||
            V(f) !== null ||
            e.altKey ||
            e.ctrlKey ||
            e.metaKey
          ) &&
          ((e.key !== `ArrowLeft` && e.key !== `ArrowRight`) ||
            V(d).chapter === `igloo` ||
            V(d).transition ||
            (e.preventDefault(), fe(e.key === `ArrowLeft` ? -1 : 1)),
          e.key === `PageDown` || e.key === `PageUp`)
        ) {
          e.preventDefault();
          let t = e.key === `PageDown` ? 1 : -1;
          if (V(d).transition) {
            let e = scrollY / Math.max(1, r.offsetHeight - innerHeight) < 0.4;
            a?.navigate(
              e ? (t > 0 ? ka[0] : 0) : t > 0 ? 0.96 : ka[wa.length - 1],
            );
          } else if (V(d).chapter === `portfolio`) {
            let e = V(d).project + t;
            e < 0 || e >= wa.length
              ? a?.navigate(e < 0 ? 0 : 0.96)
              : a?.stepGallery(t);
          } else
            V(d).chapter === `igloo`
              ? a?.navigate(t > 0 ? ka[0] : 0)
              : a?.navigate(t > 0 ? 0.96 : ka[wa.length - 1]);
        }
      }
    };
    return (
      window.addEventListener(`popstate`, ye),
      window.addEventListener(`keydown`, p, !0),
      () => {
        (clearTimeout(me),
          (e = !1),
          Dc(m),
          a?.dispose(),
          gate.removeEventListener("choose", choose),
          window.removeEventListener(`popstate`, ye),
          window.removeEventListener(`keydown`, p, !0));
      }
    );
  });
  var Se = Jc();
  (si(`1n46o8q`, (e) => {
    bn(() => {
      Yt.title = `ANOTHER ME · 江涛`;
    });
  }),
    Tr(`pointerdown`, Jt, ge),
    Tr(`pointermove`, Jt, _e),
    Tr(`pointerup`, Jt, k),
    Tr(`pointercancel`, Jt, he),
    Tr(`click`, Jt, (e) => {
      let t = e.target.closest(
        `a[href="#screening"],a[data-sky-link],a[data-study-link]`,
      );
      if (t && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
        (e.preventDefault(), re(t));
        return;
      }
      let n = e.target.closest(
        `a[href*="films.html"],a[href*="knowledge.html"]`,
      );
      n && le(n);
    }));
  var Ce = rn(Se);
  let we;
  Gi(
    Ce,
    (e) => (n = e),
    () => n,
  );
  var Te = R(Ce, 2);
  Gi(
    Te,
    (e) => (r = e),
    () => r,
  );
  var Ee = R(Te, 2);
  let De;
  var Oe = L(Ee),
    ke = L(Oe),
    Ae = (e) => {
      var t = Bc();
      (Er(`click`, t, () => a?.greet()), U(e, t));
    };
  Yr(ke, (e) => {
    V(d).chapter === `igloo` && e(Ae);
  });
  var je = R(ke, 2);
  (Rc(R(L(je), 2)), M(je));
  var Me = R(je, 2);
  let Ne;
  M(Oe);
  var Pe = R(Oe, 2);
  let Fe;
  var Ie = R(Pe, 2),
    Le = (e) => {
      var t = Vc(),
        n = L(t),
        r = L(n),
        i = an(r, !0),
        a = an(R(r));
      M(n);
      var s = R(n, 2),
        c = L(s),
        l = an(c),
        u = R(c, 2),
        d = an(u, !0),
        f = an(R(u, 2), !0);
      (be(2), M(s));
      var p = R(s, 4),
        m = R(p, 2),
        g = L(m),
        _ = an(g, !0),
        v = R(g, 2);
      (Ca(R(L(v)), { "aria-hidden": `true`, size: 16 }),
        M(v),
        be(2),
        M(m),
        M(t),
        ci(t, (e) => o?.(e)),
        Cn(
          (e, n, r, o) => {
            (Ri(t, `aria-label`, V(h).name),
              Ur(i, V(h).code),
              Ur(a, `JT / ${e ?? ``}`),
              Ur(l, `${n ?? ``} / ${r ?? ``}　${o ?? ``}`),
              Ur(d, V(h).name),
              Ur(f, V(h).date),
              Ri(p, `aria-label`, `查看${V(h).name}`),
              Ur(_, V(h).date));
          },
          [
            () => V(h).code.split(` / `)[1],
            () => V(h).code.slice(0, 2),
            () => String(wa.length).padStart(2, `0`),
            () => V(h).code.split(` / `)[1],
          ],
        ),
        Er(`click`, p, ve),
        Er(`click`, m, ve),
        U(e, t));
    };
  Yr(Ie, (e) => {
    V(d).chapter === `portfolio` &&
      !V(d).transition &&
      (V(f) === null || V(ae)) &&
      e(Le);
  });
  var Re = R(Ie, 2),
    N = (e) => {
      var t = Hc(),
        n = R(L(t), 2);
      (aa(L(n), { "aria-hidden": `true`, size: 44, weight: `thin` }), M(n));
      var r = R(n, 2);
      (ma(L(r), { "aria-hidden": `true`, size: 44, weight: `thin` }), M(r));
      var i = R(r, 2),
        a = L(i),
        o = an(a, !0),
        s = R(a, 2),
        c = an(s),
        l = R(s, 2),
        u = an(l, !0);
      (M(i),
        M(t),
        Cn(() => {
          (Ur(o, Ta[(V(p) + Ta.length - 1) % Ta.length].name),
            Ur(c, `${Ta[V(p)].name ?? ``} ↗`),
            Ur(u, Ta[(V(p) + 1) % Ta.length].name));
        }),
        Er(`click`, n, () => ue(-1)),
        Er(`click`, r, () => ue(1)),
        Er(`click`, a, () => ue(-1)),
        Er(`click`, s, de),
        Er(`click`, l, () => ue(1)),
        U(e, t));
    };
  Yr(Re, (e) => {
    V(d).chapter === `connect` && !V(d).transition && V(f) === null && e(N);
  });
  var ze = R(Re, 2),
    Be = L(ze),
    Ve = L(Be),
    We = (e) => {
      var t = Uc();
      (Er(`click`, t, () => A(1)), U(e, t));
    };
  (Yr(Ve, (e) => {
    V(d).chapter === `igloo` && e(We);
  }),
    M(Be));
  var Ge = R(Be, 2);
  (M(ze), M(Ee));
  var Ke = R(Ee, 2),
    qe = (e) => {
      var t = Wc(),
        n = L(t),
        r = an(n, !0),
        i = R(n, 2),
        a = L(i);
      let o;
      M(i);
      (M(t),
        Cn(
          (e) => {
            (Ur(r, e),
              (o = bi(a, ``, o, { transform: `scaleX(${V(l) / 100})` })));
          },
          [() => (V(l) ? String(V(l)).padStart(2, `0`) + `%` : `准备中`)],
        ),
        U(e, t));
    };
  Yr(Ke, (e) => {
    !V(c) && !V(u) && e(qe);
  });
  var Je = R(Ke, 2),
    Ye = (e) => {
      var t = Kc(),
        n = L(t),
        r = L(n);
      (Rc(L(r)), be(2), M(r), be(2), M(n));
      var i = R(n, 2),
        a = L(i),
        o = R(L(a), 2);
      ei(
        o,
        17,
        () => wa,
        Xr,
        (e, t, n) => {
          var r = Gc(),
            i = L(r);
          i.textContent = `0${n + 1}`;
          var a = R(i),
            o = an(a, !0),
            s = R(a, 2),
            c = an(s, !0);
          (Ca(R(s, 2), { "aria-hidden": `true`, size: 17 }),
            M(r),
            Cn(
              (e) => {
                (Ur(o, V(t).name), Ur(c, e));
              },
              [() => V(t).code.split(` / `)[1]],
            ),
            Er(`click`, r, () => E(n + 2)),
            U(e, r));
        },
      );
      var s = R(o, 2),
        c = L(s),
        l = R(c, 2),
        u = R(l, 4);
      (M(s),
        be(4),
        M(a),
        M(i),
        M(t),
        Er(`click`, c, () => E(9)),
        Er(`click`, l, () => E(8)),
        Er(`click`, u, () => E(0)),
        U(e, t));
    };
  Yr(Je, (e) => {
    V(u) && e(Ye);
  });
  var P = R(Je, 2);
  let Xe;
  var Ze = L(P),
    Qe = L(Ze),
    $e = R(L(Qe), 4),
    et = (e) => {
      var t = qc(),
        n = R(rn(t), 1, !0);
      (Cn(() => Ur(n, V(y))), U(e, t));
    };
  (Yr($e, (e) => {
    V(y) && e(et);
  }),
    M(Qe));
  var tt = R(Qe, 2),
    nt = L(tt);
  aa(nt, { "aria-hidden": `true`, size: 16 });
  var rt = R(nt, 1, !0);
  (M(tt),
    M(Ze),
    Gi(
      R(Ze, 2),
      (e) => (m = e),
      () => m,
    ),
    M(P),
    Gi(
      P,
      (e) => (i = e),
      () => i,
    ),
    Cn(() => {
      ((we = vi(Ce, 1, `world`, null, we, { "reading-ice": V(ae) })),
        (De = vi(Ee, 1, `interface`, null, De, {
          visible: V(c) && !V(u),
          atStart: V(d).chapter === `igloo`,
          "reading-ice": V(ae),
        })),
        (Ee.inert = !V(c) || !!V(u)),
        (gate.hidden = !!V(u) || (V(c) && V(d).chapter !== 'igloo')),
        (Ne = vi(Me, 1, `copyright`, null, Ne, {
          hidden: V(d).chapter !== `igloo`,
        })),
        (Fe = vi(Pe, 1, `manifesto`, null, Fe, {
          hidden: V(d).chapter !== `igloo` || V(d).transition,
        })),
        (Xe = vi(P, 1, `project-dialog`, null, Xe, { "ice-detail": V(ae) })),
        Ur(
          rt,
          V(v)
            ? V(v)
            : V(C) && V(f) !== 0
              ? `返回目录`
              : w === `sky`
                ? `返回星图`
                : w === `films`
                  ? `返回视频`
                  : V(_)
                    ? `返回作品`
                    : V(f) === 0
                      ? `关闭目录`
                      : `返回主线`,
        ));
    }),
    Er(`click`, je, () => A(0)),
    Er(`click`, Ge, () => E(0)),
    Tr(`close`, P, xe),
    Tr(`cancel`, P, (e) => {
      (e.preventDefault(), ie());
    }),
    Er(`click`, tt, ie),
    U(e, Se),
    Ue());
}
(Dr([`click`]),
  Wr(Yc, { target: document.getElementById(`app`) }),
  window.dispatchEvent(new Event(`ice-mounted`)));
export { ja as i, ka as n, wa as r, Ma as t };
