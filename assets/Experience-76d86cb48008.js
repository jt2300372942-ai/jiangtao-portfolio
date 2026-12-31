import {OrbitDepth} from "./three-557da1b8b4.js";
import {
  $ as e,
  A as t,
  B as n,
  C as r,
  D as i,
  E as a,
  F as o,
  G as s,
  H as c,
  I as l,
  J as u,
  K as d,
  L as f,
  M as p,
  N as m,
  O as h,
  P as g,
  Q as _,
  R as v,
  S as y,
  T as b,
  U as x,
  V as S,
  W as C,
  X as w,
  Y as ee,
  Z as T,
  _ as E,
  a as te,
  at as ne,
  b as re,
  c as D,
  ct as O,
  d as ie,
  dt as ae,
  et as k,
  f as oe,
  g as se,
  h as A,
  i as ce,
  it as le,
  j as ue,
  k as de,
  l as fe,
  lt as pe,
  m as j,
  n as me,
  nt as M,
  o as he,
  ot as ge,
  p as N,
  q as _e,
  r as ve,
  rt as ye,
  s as be,
  st as P,
  t as xe,
  tt as Se,
  u as Ce,
  ut as we,
  v as F,
  w as I,
  x as Te,
  y as Ee,
  z as De,
} from "./three-557da1b8b4.js";
import { n as L, t as Oe } from "./animation-BZVPcu9T.js";
import { i as ke, n as R, r as Ae, t as je } from "./index-76d86cb48008.js?collect=1230";
import {Finale} from "../finale-76d86cb48008.js?collect=1230";const OrbitGroup=a,OrbitPlane=s,OrbitMesh=l,OrbitLight=h;var Me = class {
  renderer;
  progress;
  draco = new be()
    .setDecoderPath(`/jiangtao-portfolio/assets/libs/draco/`)
    .setWorkerLimit(2);
  ktx;
  attributes;
  geometries = new Map();
  textures = new Map();
  completed = 0;
  requested = 0;
  constructor(e, t) {
    ((this.renderer = e), (this.progress = t));
    let n =
      navigator.hardwareConcurrency >= 8 && (navigator.deviceMemory ?? 8) > 4;
    ((this.ktx = new he()
      .setTranscoderPath(`/jiangtao-portfolio/assets/libs/basis/`)
      .setWorkerLimit(n ? 4 : 2)
      .detectSupport(e)),
      this.draco.preload(),
      this.ktx.init().catch(() => {}),
      (this.attributes = fetch(
        `/jiangtao-portfolio/assets/geometry-attributes.json`,
      ).then((e) => {
        if (!e.ok) throw Error(`Could not load the geometry manifest.`);
        return e.json();
      })));
  }
  track(e) {
    return (
      this.requested++,
      e.then(
        (e) => (
          this.progress(++this.completed / Math.max(this.requested, 1)),
          e
        ),
      )
    );
  }
  geometry(e) {
    return (
      this.geometries.has(e) ||
        this.geometries.set(
          e,
          this.track(
            (async () => {
              let [t, n] = await Promise.all([
                this.attributes,
                fetch(`/jiangtao-portfolio/assets/geometries/${e}`),
              ]);
              if (!n.ok) throw Error(`Could not load model: ${e}`);
              let r = await n.arrayBuffer(),
                i = t[e] ?? t[`geometries/${e}`],
                a = i
                  ? Object.fromEntries(
                      Object.keys(i).map((e) => [e, `Float32Array`]),
                    )
                  : void 0;
              return new Promise((e, t) => {
                this.draco
                  .decodeDracoFile(
                    r,
                    (t) => {
                      (t.computeBoundingBox(),
                        t.getAttribute(`normal`) || t.computeVertexNormals(),
                        e(t));
                    },
                    i,
                    a,
                    g,
                    t,
                  )
                  .catch(t);
              });
            })(),
          ),
        ),
      this.geometries.get(e)
    );
  }
  texture(t, n = !0, r = !1) {
    // Keep desktop originals. Compact files start at the original 1024px mip.
    const compact = matchMedia('(max-width: 699px)').matches &&
      /^(?:igloo\/(?:ground|ground_sansigloo|mountain|igloo|igloo_exploded)_color|cubes\/cube[13]_normal)\.ktx2$/.test(t);
    const file = compact ? 'compact/' + t.split('/').pop() : t;
    let i = `${t}:${n}:${r}`;
    return (
      this.textures.has(i) ||
        this.textures.set(
          i,
          this.track(
            this.ktx
              .loadAsync(`/jiangtao-portfolio/assets/images/${file}`)
              .then(
                (t) => (
                  (t.colorSpace = n ? e : ``),
                  r && (t.wrapS = t.wrapT = _),
                  (t.anisotropy = 4),
                  t instanceof Ee &&
                    ((t.minFilter = t.magFilter = p), (t.needsUpdate = !0)),
                  this.renderer.initTexture(t),
                  t
                ),
              ),
          ),
        ),
      this.textures.get(i)
    );
  }
  async skyTexture() {
    // EXRLoader RGBA16F result, byte planes delta-coded and gzipped offline.
    if (typeof DecompressionStream === 'function' && new Uint8Array(new Uint16Array([1]).buffer)[0] === 1) {
      try {
        const req = await fetch('/jiangtao-portfolio/assets/images/cubes_env.f16.gz')
        if(!req.ok) throw Error('environment fetch')
        const bytes = new Uint8Array(await new Response(req.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
        const n = 512*256
        if (bytes.length !== n*8) throw Error('environment size')
        const rgba = new Uint8Array(n*8)
        for (let i=0;i<8;i++) for(let j=0,v=0;j<n;j++) rgba[j*8+i]=v+=bytes[i*n+j]
        const tex = new re(new Uint16Array(rgba.buffer),512,256,1023,1016)
        tex.colorSpace='srgb-linear'
        tex.magFilter=tex.minFilter=p
        tex.generateMipmaps=tex.flipY=false
        tex.needsUpdate=true
        return tex
      } catch {}
    }
    return new te().loadAsync('/jiangtao-portfolio/assets/images/cubes_env.exr')
  }
  async environment(e) {
    let t = new S(e);
    try {
      let e = this.track(
        this.skyTexture(),
      );
      t.compileEquirectangularShader();
      let n = await e;
      try {
        return t.fromEquirectangular(n);
      } finally {
        n.dispose();
      }
    } finally {
      t.dispose();
    }
  }
  releaseDecoders(){
    if(this.released)return;
    this.released=true;
    this.draco.dispose();
    this.ktx.dispose();
  }
  dispose() {
    (this.releaseDecoders(),
      this.geometries.forEach((e) =>
        e.then((e) => e.dispose()).catch(() => {}),
      ),
      this.textures.forEach((e) => e.then((e) => e.dispose()).catch(() => {})));
  }
};
function Ne(e) {
  let t = new Map(),
    n = new Set(),
    r = [];
  e.traverse((e) => {
    let t = e;
    t.isMesh && r.push([t, t.material]);
  });
  for (let [e, i] of r) {
    let r = e.name,
      a = r.startsWith(`Ear`)
        ? 1
        : r.startsWith(`Muzzle`)
          ? 2
          : r.startsWith(`Eye`)
            ? 3
            : r.startsWith(`Brow`)
              ? 4
              : r.startsWith(`Scarf`)
                ? 5
                : r.startsWith(`Head`)
                  ? 6
                  : 0,
      o = i.uuid + `/` + a,
      s = t.get(o);
    if (s) {
      e.material = s;
      continue;
    }
    let c = n.has(i) ? i.clone() : i;
    (t.set(o, c),
      n.add(i),
      (e.material = c),
      c.roughness !== 0.4 &&
        (c.color.setScalar(1),
        (c.customProgramCacheKey = () => `pipi-door-v3`),
        (c.onBeforeCompile = (e) => {
          ((e.uniforms.ppPart = { value: a }),
            (e.vertexShader =
              `varying vec3 ppLocal;
` +
              e.vertexShader.replace(
                `#include <begin_vertex>`,
                `#include <begin_vertex>
 ppLocal = position;`,
              )),
            (e.fragmentShader =
              `varying vec3 ppLocal; uniform float ppPart;
` +
              e.fragmentShader.replace(
                `#include <color_fragment>`,
                `
#include <color_fragment>
vec3 pp = diffuseColor.rgb;
vec3 coat = pow(max(pp * vec3(1.85,2.05,2.24), vec3(.0001)), vec3(.74));
float s = abs(ppLocal.x);
float h = ppLocal.y;
if (ppPart == 3.) {
  coat = vec3(.195,.122,.115);
  totalEmissiveRadiance += vec3(.112,.091,.094);
} else if (ppPart == 4.) {
  coat = vec3(.26,.16,.138);
  totalEmissiveRadiance += vec3(.075,.054,.052);
} else if (ppPart == 5.) {
  if (pp.b > pp.r) coat *= vec3(.79,.88,.96) * (1.0 - .28*smoothstep(-.25,.03,h));
} else if (ppPart == 2. && roughness < .5) {
  coat = vec3(.33,.162,.124);
  totalEmissiveRadiance += vec3(.045,.03,.027);
} else if (ppPart == 2. && pp.r < .1) {
  coat = vec3(.15,.074,.052);
} else {
  vec2 uv = vec2(ppLocal.x,h);
  if (ppPart == 1.) {
    coat *= vec3(.71,.71,.54);
    totalEmissiveRadiance += vec3(.044,.029,.02);
    uv = vec2(s+h,s-h*.88);
  } else if (ppPart == 2.) {
    coat *= vec3(.785,.732,.62);
  } else {
    coat *= vec3(.835,.99,.765);
    uv.y += (s*s) * (.34 - .26*h);
  }
  vec2 cell = uv * vec2(34.,118.);
  float fade = 1. - smoothstep(.96,3.4,fwidth(cell.y));
  vec2 f = fract(cell); f *= f*(3.-2.*f);
  vec2 id = floor(cell);
  vec4 ix = id.x + vec4(0.,1.,0.,1.);
  vec4 iy = id.y + vec4(0.,0.,1.,1.);
  vec4 hash = fract(ix*.1031 + iy*.1317);
  hash = fract(hash * (hash + 31.7) * (hash + 13.71));
  float strand = mix(mix(hash.x,hash.y,f.x),mix(hash.z,hash.w,f.x),f.y);
  coat *= 1. + (strand-.5)*fade*.165;
}
diffuseColor.rgb = coat;
`,
              )));
        }),
        (c.needsUpdate = !0)));
  }
}
var Pe = (e) => o.clamp(e, -1, 1),
  Fe = o.smootherstep;
function z(e, t, n, r) {
  return Fe(e, t, n) - Fe(e, n, r);
}
var Ie = [1.84, 5.9, 6.21, 10.97, 14.08, 19.32, 22.06];
function Le(e) {
  for (let t of Ie) {
    if (e < t) break;
    if (e < t + 0.21) return Fe(e, t, t + 0.073) - Fe(e, t + 0.092, t + 0.21);
  }
  return 0;
}
var Re = class {
    node;
    p;
    q;
    s;
    e = new y();
    constructor(e) {
      ((this.node = e),
        (this.p = e.position.clone()),
        (this.q = e.quaternion.clone()),
        (this.s = e.scale.clone()));
    }
    turn(e, t, n) {
      let r = o.DEG2RAD;
      this.node.quaternion
        .setFromEuler(this.e.set(e * r, t * r, n * r, `YXZ`))
        .multiply(this.q);
    }
    reset() {
      (this.node.position.copy(this.p),
        this.node.quaternion.copy(this.q),
        this.node.scale.copy(this.s));
    }
  },
  ze = class {
    root;
    joints = [];
    body;
    head;
    tail;
    ears;
    eyes;
    brows;
    lights = [];
    age = 0;
    hello = 1 / 0;
    near = !1;
    away = 1;
    still = !1;
    lookX = 0;
    lookY = 0;
    followX = 0;
    followY = 0;
    aimX = 0;
    aimY = 0;
    earLag = 0;
    disposed = !1;
    attend(e, t) {
      ((this.aimX = Pe(e)), (this.aimY = Pe(t)));
    }
    constructor(e) {
      this.root = e;
      let t = (t) => {
        let n = e.getObjectByName(t);
        if (!n || n === e) return;
        let r = new Re(n);
        return (this.joints.push(r), r);
      };
      ((this.body = t(`Body`)),
        (this.head = t(`Head`)),
        (this.tail = t(`Tail`)),
        (this.ears = [t(`EarR`), t(`EarL`)]),
        (this.eyes = [t(`EyeR`), t(`EyeL`)]),
        (this.brows = [t(`BrowR`), t(`BrowL`)]));
      for (let e of this.eyes)
        e?.node.traverse((t) => {
          let n = t.material;
          t !== e.node &&
            t.visible &&
            (n?.emissive?.r ?? 0) > 0.5 &&
            this.lights.push(t);
        });
    }
    reset() {
      for (let e of this.joints) e.reset();
      for (let e of this.lights) e.visible = !0;
    }
    peek() {
      this.still || this.disposed || ((this.age = 0), (this.hello = 1 / 0));
    }
    greet() {
      !this.still && !this.disposed && this.hello >= 1.65 && (this.hello = 0);
    }
    update(e, t, n, r, i, a = !1) {
      if (this.disposed) return;
      if (i) {
        (this.still ||
          (this.reset(),
          (this.still = !0),
          (this.age = 2.3),
          (this.hello = 1 / 0),
          (this.lookX =
            this.lookY =
            this.followX =
            this.followY =
            this.earLag =
              0)),
          (this.near = a));
        return;
      }
      this.still = !1;
      let s = Number.isFinite(t) ? o.clamp(t, 0, 0.075) : 0;
      (a && !this.near && this.away > 0.45 && this.age > 0.85 && this.greet(),
        (this.near = a),
        (this.away = a ? 0 : this.away + s),
        (this.age += s),
        (this.hello += s));
      let c = this.age,
        l = this.hello,
        u = Fe(c, 0.34, 1.15) * (1 - 0.83 * z(l, 0.01, 0.21, 0.82)),
        d = 1 - Math.exp(-23 * s),
        f = 1 - Math.exp(-6.9 * s);
      ((this.lookX += (this.aimX * u - this.lookX) * d),
        (this.lookY += (this.aimY * u - this.lookY) * d),
        (this.followX += (this.lookX - this.followX) * f),
        (this.followY += (this.lookY - this.followY) * f),
        (this.earLag += (this.followX - this.earLag) * (1 - Math.exp(-5 * s))));
      let p = this.followX - this.earLag,
        m = Math.sin(c * 1.93 + 0.23 * Math.sin(c * 0.91));
      this.body && (this.body.node.position.y = this.body.p.y + 0.009 * m);
      let h = z(c, 0.215, 0.76, 1.98),
        g = z(l, 0.17, 0.45, 0.81) - 0.34 * z(l, 0.68, 0.94, 1.32);
      (this.head?.turn(
        -0.48 * m - 2.1 * h + 5.1 * g - 13.8 * this.followY,
        -5.6 * h + 23.5 * this.followX,
        -2.4 * this.followX +
          3.4 * z(c, 0.39, 0.94, 1.93) -
          4.3 * z(l, 0.27, 0.73, 1.42),
      ),
        this.tail?.turn(
          0,
          6 * this.earLag,
          11 * p + (l < 1.38 ? 8 * Math.sin(14 * l) * z(l, 0.1, 0.5, 1.38) : 0),
        ));
      let _ = Math.max(Le(c % 25.6), 0.89 * z(l, 0.337, 0.42, 0.554));
      for (let e of this.lights) e.visible = _ < 0.58;
      let v =
        -0.013 * z(c, 0.084, 0.225, 0.72) +
        0.031 * this.lookX +
        0.025 * (this.lookX - this.followX);
      for (let e = 0; e < 2; e++) {
        let t = e ? 1 : -1,
          n = c - 0.067 * e,
          r = l - 0.056 * e,
          i =
            4.3 * z(n, 0, 0.149, 0.38) -
            1.16 * z(n, 0.29, 0.46, 0.76) +
            3.2 * z(r, 0.015, 0.165, 0.405) -
            1.45 * z(r, 0.38, 0.56, 0.87);
        this.ears[e]?.turn(
          -0.38 * i - 2.2 * g + 1.3 * z(r, 0.55, 0.78, 1.07),
          0,
          t * i -
            6.2 * p +
            1.9 * t * this.followY -
            1.15 * z(n, 0.27, 0.56, 0.93) +
            0.65 * z(n, 0.72, 0.95, 1.23),
        );
        let a = this.eyes[e];
        a &&
          ((a.node.scale.y = a.s.y * (1 - 0.935 * _)),
          a.node.position.set(
            a.p.x + v,
            a.p.y + 0.022 * this.lookY - 0.004 * _,
            a.p.z - 0.2 * v,
          ));
        let o = this.brows[e];
        o &&
          (o.node.position.y =
            o.p.y +
            (e ? 0.014 : 0.024) * z(n, 0.08, 0.31, 0.82) +
            0.021 * z(r, 0.035, 0.2, 0.51) -
            0.012 * _);
      }
    }
    dispose() {
      (this.disposed || this.reset(), (this.disposed = !0));
    }
  },
  Be = o.smootherstep,
  B = (e, t, n, r, i) => Be(e, t, n) - Be(e, r, i);
function Ve() {
  let e = new a();
  e.name = `P07Treat`;
  let t = new De({ color: 16773838, roughness: 0.58 }),
    n = new le(1, 16, 10);
  for (let [r, i, a, o] of [
    [-0.36, 0, 0.37, 0.066],
    [0.002, 0.053, 0.09, 0.08],
    [0.002, -0.053, 0.09, 0.08],
  ]) {
    let s = new l(n, t);
    (s.scale.set(a, o, o), s.position.set(r, i, 0), e.add(s));
  }
  let r = [
      [0.53, 0],
      [0.55, 0.09],
      [0.62, 0.12],
      [0.74, 0.145],
      [0.89, 0.207],
      [1.05, 0.259],
      [1.17, 0.275],
      [1.26, 0.262],
      [1.34, 0.225],
      [1.41, 0.158],
      [1.45, 0.079],
      [1.46, 0],
    ],
    i = [];
  for (let e = 1; e < r.length; e++) {
    let [t, n] = r[e - 1],
      [a, o] = r[e],
      s = Math.ceil((a - t) / 0.017);
    for (let e = 0; e < s; e++)
      i.push(new P(n + ((o - n) * e) / s, t + ((a - t) * e) / s));
  }
  i.push(new P(0, 1.46));
  let o = new de(i, 28),
    s = o.attributes.position,
    c = [],
    u = new E(9516037),
    d = new E(16757295),
    f = new E(7348998);
  for (let e = 0; e < s.count; e++) {
    let t = s.getX(e),
      n = s.getY(e),
      r = s.getZ(e),
      i = n + 0.52 * t,
      a =
        (1 -
          Be(
            Math.min(...[0.97, 1.135, 1.3].map((e) => Math.abs(e - i))),
            0.009,
            0.032,
          )) *
        Be(t, -0.068, 0.05) *
        Be(r, 0.02, 0.15),
      o = u
        .clone()
        .lerp(d, 0.18 + 0.75 * Be(t, -0.21, 0.2))
        .lerp(f, a);
    (c.push(o.r, o.g, o.b),
      s.setXYZ(
        e,
        t * (1 - 0.065 * a) + 0.03 * Math.sin(3 * n),
        n,
        r * (1 - 0.065 * a),
      ));
  }
  (o.setAttribute(`color`, new I(c, 3)),
    o.computeVertexNormals(),
    o.rotateZ(Math.PI / 2));
  let p = new De({
    vertexColors: !0,
    roughness: 0.55,
    emissive: 10179589,
    emissiveIntensity: 0.52,
  });
  return (
    e.add(new l(o, p)),
    {
      prop: e,
      release() {
        (e.removeFromParent(),
          o.dispose(),
          n.dispose(),
          t.dispose(),
          p.dispose());
      },
    }
  );
}
var He = class extends ze {
    parts;
    paw;
    face;
    snout;
    glance;
    brow;
    origin;
    baseHead = new u();
    baseEyes = [new O(), new O()];
    baseBrow = 0;
    rot = new u();
    angles = new y();
    bite = new O();
    elapsed = -1;
    cooldown = 0;
    armed = !1;
    queued = !1;
    off = !1;
    ended = !1;
    constructor(e) {
      super(e);
      let t = (t) => e.getObjectByName(t);
      ((this.paw = t(`ArmR`)),
        (this.origin = this.paw?.quaternion.clone()),
        (this.face = t(`Head`)),
        (this.snout = t(`Muzzle`)),
        (this.glance = [t(`EyeR`), t(`EyeL`)]),
        (this.brow = t(`BrowR`)));
    }
    greet() {
      this.off ||
        this.ended ||
        this.elapsed >= 0 ||
        this.queued ||
        this.cooldown > 0 ||
        (super.greet(), (this.cooldown = 1.66));
    }
    tap() {
      this.off ||
        this.ended ||
        this.elapsed >= 0 ||
        this.queued ||
        (!this.armed || !this.paw || !this.face || !this.snout
          ? ((this.armed = !0), this.greet())
          : ((this.armed = !1), (this.queued = !0)));
    }
    cancel() {
      if (((this.armed = this.queued = !1), this.elapsed >= 0 && this.parts)) {
        this.face?.quaternion.copy(this.baseHead);
        for (let e = 0; e < 2; e++)
          this.glance[e]?.position.copy(this.baseEyes[e]);
        (this.brow && (this.brow.position.y = this.baseBrow),
          this.paw && this.origin && this.paw.quaternion.copy(this.origin),
          (this.parts.prop.visible = !1));
      }
      this.elapsed = -1;
    }
    peek() {
      (this.cancel(), (this.cooldown = 0), super.peek());
    }
    update(e, t, n, r, i, a = !1) {
      if (this.ended) return;
      let s = Number.isFinite(t) ? o.clamp(t, 0, 0.075) : 0;
      ((this.cooldown = Math.max(0, this.cooldown - s)),
        (this.off = i || n >= 0.67),
        this.off && (this.cancel(), i && (this.cooldown = 0)),
        this.queued &&
          !this.cooldown &&
          ((this.queued = !1), (this.elapsed = 0)),
        this.elapsed >= 0 && (this.elapsed += s) >= 2.72 && this.cancel(),
        super.update(e, t, n, r, i, a));
      let c = this.elapsed,
        l = this.paw,
        u = this.face,
        d = this.snout;
      if (c < 0 || !l?.parent || !u || !d || !this.origin) return;
      this.parts || ((this.parts = Ve()), l.parent.add(this.parts.prop));
      let f = this.parts.prop,
        p = B(c, 0, 0.2, 0.86, 1.23) + B(c, 1.8, 1.97, 2.37, 2.68),
        m = B(c, 0.23, 0.79, 0.93, 1.24) + B(c, 1.62, 1.94, 2.09, 2.58),
        h = B(c, 0.12, 0.74, 0.94, 1.29) + B(c, 1.69, 1.96, 2.12, 2.66),
        g = B(c, 1.14, 1.32, 1.66, 1.93),
        _ = B(c, 1.31, 1.43, 1.44, 1.59),
        v = B(c, 0.08, 0.57, 2.13, 2.67);
      (this.baseHead.copy(u.quaternion),
        (this.baseBrow = this.brow?.position.y ?? 0),
        u.quaternion.slerp(
          this.rot.setFromEuler(
            this.angles.set(
              0.217 * h - 0.07 * g + 0.048 * _,
              -0.02 * h - 0.09 * v,
              0.055 * h - 0.13 * g,
              `YXZ`,
            ),
          ),
          v,
        ));
      for (let e = 0; e < 2; e++) {
        let t = this.glance[e];
        t &&
          (this.baseEyes[e].copy(t.position),
          (t.position.x += -0.025 * p + 0.014 * g),
          (t.position.y += -0.014 * p + 0.009 * g));
      }
      (this.brow && (this.brow.position.y += 0.046 * g),
        l.quaternion
          .setFromEuler(this.angles.set(-1.16 * m, 0, -0.12 * v * (1 - m)))
          .multiply(this.origin));
      let y = B(c, 0.18, 0.49, 2.35, 2.65),
        b = B(c, 0.66, 0.81, 1.94, 2.09);
      ((f.visible = y > 0), f.scale.setScalar(y));
      let x = B(c, 0.96, 1.28, 1.63, 1.94),
        S = 0.17 + 0.43 * (1 - m) * (1 - b) + 0.045 * x + 0.09 * _;
      (f.quaternion.setFromEuler(
        this.angles.set(
          0,
          -0.22 + 0.34 * x + 0.16 * (1 - m) * (1 - b),
          S,
          `YXZ`,
        ),
      ),
        f.position
          .set(-0.06, -0.56, 0.55)
          .applyQuaternion(l.quaternion)
          .add(l.position),
        (f.position.z += 0.024 + 0.19 * y),
        f.position.add(
          this.bite.set(0.7 * y, 0, 0).applyQuaternion(f.quaternion),
        ),
        this.bite
          .set(0.06, -0.036, 0.348)
          .add(d.position)
          .applyQuaternion(u.quaternion)
          .add(u.position),
        f.position.lerp(this.bite, b));
    }
    dispose() {
      (this.cancel(),
        (this.ended = !0),
        this.parts?.release(),
        (this.parts = void 0),
        super.dispose());
    }
  },
  V = o.smootherstep,
  Ue = class {
    neutral;
    pivot = new a();
    shadow = new l(
      new s(2.15, 1.55),
      new M({
        vertexShader: `varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec2 v;void main(){float r=dot(v,v);gl_FragColor=vec4(.018,.027,.055,exp(-r*18.)*.46+exp(-r*73.)*.48);}`,
        transparent: !0,
        depthWrite: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      }),
    );
    motion;
    key = new Te(16773341, 2.15);
    pixel = new O();
    size = new O();
    elapsed = 0;
    last = -1;
    near = !1;
    async init(e) {
      let { scene: t } = await new ve().loadAsync(
          `/jiangtao-portfolio/night/hero/pipi.glb`,
        ),
        n = new oe().setFromObject(t, !0),
        r = 1.47 / (n.max.y - n.min.y);
      (t.scale.setScalar(r), (t.position.y = -n.min.y * r));
      let i = new Set();
      (t.traverse((e) => {
        if (!(e instanceof l) || i.has(e.material)) return;
        let t = e.material;
        (i.add(t),
          t.roughness > 0.5 &&
            (t.color.setRGB(1.85, 2.05, 2.24),
            (t.onBeforeCompile = (e) => {
              e.fragmentShader = e.fragmentShader.replace(
                `#include <color_fragment>`,
                `#include <color_fragment>
 diffuseColor.rgb=pow(max(diffuseColor.rgb,vec3(.0001)),vec3(.74));`,
              );
            })));
      }),
        Ne(t),
        this.pivot.add(t),
        (this.neutral = t),
        (this.motion = new He(t)),
        this.key.position.set(-4, 5, 7));
      let a = new Te(16767923, 4.5);
      (a.position.set(4, 3, -6),
        (this.shadow.rotation.x = -Math.PI / 2),
        e.add(
          this.pivot,
          this.shadow,
          this.key,
          a,
          new h(15070207, 15917010, 2.4),
        ));
    }
    hit(e, t) {
      let n = ((e - this.pixel.x) * innerWidth) / innerHeight,
        r = t - this.pixel.y;
      return (
        this.pivot.visible &&
        this.size.y > 0 &&
        n * n + r * r * 0.8 < this.size.y ** 2
      );
    }
    greet() {
      this.motion?.tap();
    }
    leave() {
      (this.motion?.cancel(), (this.near = !1));
    }
    get screen() {
      return this.pixel;
    }
    update(e, t, n, r, i, a, o, s, c) {
      if (!this.motion) return;
      this.elapsed += t;
      let l = i ? 4 : this.elapsed,
        u = V(l, 0.62, 2.32),
        d = V(n, 0.08, 0.56),
        f = Math.abs(Math.sin(u * 2 * Math.PI)) * 0.057,
        p = -0.17 - 0.55 * u - 0.44 * d,
        m = 2.74 + 1.49 * u + 0.36 * d,
        h = -0.535 - 0.016 * u;
      this.pivot.visible = l > 0.58 && o > 0.42;
      let g =
        V(Math.max(0, o - 0.355) ** 1.64 * 119 - Math.hypot(p, m), 0.62, 1.62) *
        V(o, 0.42, 0.55);
      if (
        ((this.shadow.visible = this.pivot.visible && g > 0),
        this.shadow.scale.setScalar(g),
        !this.pivot.visible)
      )
        return;
      (this.pivot.scale.setScalar(V(o, 0.42, 0.55)),
        this.pivot.position.set(p, h + f, m),
        (this.pivot.rotation.y = -0.25 - 0.66 * u - 0.49 * d),
        (this.pivot.rotation.z = 0.045 * Math.sin(u * 2 * Math.PI)),
        this.shadow.position.set(p + 0.03, h + 0.018, m - 0.025),
        (this.key.intensity = 1.7 + u * 0.85 - d * 0.68),
        a.updateMatrixWorld(),
        this.pixel.set(p, h + 0.82, m).project(a),
        this.size.set(p, h + 1.59, m).project(a),
        (this.size.y = Math.abs(this.size.y - this.pixel.y)),
        window.pipiPin?.(this.pixel.x, this.pixel.y, this.size.y, n, u, o, i),
        (this.near = this.hit(r.x, r.y)),
        this.last >= 0 &&
          this.last < 0.16 &&
          n >= 0.16 &&
          !i &&
          this.motion.greet(),
        (this.last = n));
      let _ = (s.x - this.pixel.x) * a.aspect,
        v = s.y - this.pixel.y - this.size.y * 0.46,
        y = c * (1 - V(n, 0.11, 0.27)) * V(u, 0.78, 1);
      (this.motion.attend(Math.tanh(_ * 1.62) * y, Math.tanh(v * 2.5) * y),
        this.motion.update(e, t, n, r, i, this.near));
    }
    dispose() {
      this.motion?.dispose();
    }
  },
  H = [44, 45, 4, 34, 23, 56],
  U = `http://www.w3.org/2000/svg`,
  We = class {
    svg = document.createElementNS(U, `svg`);
    path = document.createElementNS(U, `path`);
    caption = document.createElementNS(U, `g`);
    thread = document.createElementNS(U, `path`);
    name = document.createElementNS(U, `text`);
    since = 0;
    visible = -1;
    heat = H.map(() => 0);
    centers = H.map(() => new O());
    dots = H.map((e, t) => {
      let n = document.createElementNS(U, `g`),
        r = document.createElementNS(U, `path`);
      (r.setAttribute(`d`, `M-2.7 0H2.7M0 -2.7V2.7`),
        r.setAttribute(`stroke`, `white`),
        r.setAttribute(`stroke-width`, `1.3`));
      let i = document.createElementNS(U, `text`);
      (i.setAttribute(`x`, t % 2 ? `5` : `-5`),
        i.setAttribute(`y`, `-5`),
        i.setAttribute(`text-anchor`, t % 2 ? `start` : `end`),
        i.setAttribute(`fill`, `white`),
        (i.textContent = `0` + (t + 1)));
      let a = document.createElementNS(U, `circle`);
      return (
        a.setAttribute(`r`, `7.75`),
        a.setAttribute(`fill`, `none`),
        a.setAttribute(`stroke`, `#e2fbff`),
        a.setAttribute(`stroke-width`, `.85`),
        a.setAttribute(`stroke-dasharray`, `9 4 1.5 2 8 4 13 7.2`),
        (a.style.opacity = `0`),
        i.setAttribute(`x`, t % 2 ? `7` : `-7`),
        i.setAttribute(`y`, `-6`),
        n.append(r, i, a),
        n
      );
    });
    point = new O();
    phases = H.map(() => 0);
    shown = !1;
    focus = -1;
    enabled = !1;
    targets = H.map(() => new P());
    radius = 0;
    redraw;
    keyFocus = -1;
    anchor = new P();
    held = -1;
    clearHover() {
      this.held = -1;
    }
    aim(e, t) {
      if (!this.enabled) return ((this.held = -1), -1);
      let n = this.hit(e, t);
      if (this.held >= 0) {
        let r = this.anchor,
          i = this.targets[this.held],
          a = i.x - r.x,
          s = i.y - r.y,
          c = o.clamp(
            ((e - r.x) * a + (t - r.y) * s) / Math.max(0.01, a * a + s * s),
            0,
            1,
          );
        if (
          Math.hypot(e - r.x - c * a, t - r.y - c * s) <
            Math.max(15, this.radius * 0.61) &&
          (n === this.held ||
            n < 0 ||
            Math.hypot(e - this.targets[n].x, t - this.targets[n].y) >
              this.radius * 0.52)
        )
          return this.held;
      }
      return (n !== this.held && ((this.held = n), this.anchor.set(e, t)), n);
    }
    board = document.createElement(`nav`);
    buttons = [];
    onJump;
    source = new pe();
    get selected() {
      return this.focus;
    }
    target() {
      return this.targets[this.focus];
    }
    hit(e, t) {
      if (!this.enabled) return -1;
      let n = -1,
        r = 1 / 0;
      return (
        this.targets.forEach((i, a) => {
          let o = this.radius + (this.focus === a ? 5 : 0),
            s = ((e - i.x) / (o * 1.27)) ** 2 + ((t - i.y) / o) ** 2;
          s <= 1 && s < r && ((r = s), (n = a));
        }),
        n
      );
    }
    highlight(e) {
      (this.keyFocus >= 0 && (e = this.keyFocus),
        e !== this.focus &&
          (this.focus !== -1 && (this.dots[this.focus].style.filter = ``),
          e !== -1 &&
            (this.dots[e].style.filter =
              `drop-shadow(0 1px 2px #142847) drop-shadow(0 0 2px #cfeaff)`),
          (this.focus = e),
          (this.since = 0),
          (this.visible = -1),
          (this.caption.style.display = `none`),
          delete this.svg.dataset.work));
    }
    offsets = H.map(() => new pe(0, 0, 0, 0));
    attach(e, t) {
      let n = e.getAttribute(`centr`),
        r = e.getAttribute(`batchId`),
        i = e.getAttribute(`rand`),
        a = new Set(H);
      for (let e = 0; e < r.count && a.size; e++) {
        let t = r.getX(e);
        if (!a.delete(t)) continue;
        let o = H.indexOf(t);
        (this.centers[o].fromBufferAttribute(n, e),
          (this.phases[o] = i.getX(e) * 7));
      }
      a.size ||
        (this.svg.setAttribute(`aria-hidden`, `true`),
        this.svg.setAttribute(`class`, `brick-notes`),
        (this.svg.style.cssText = `pointer-events:none;position:absolute;inset:0;width:100%;height:100%;display:none;font:600 11.5px "IBM Plex Mono",monospace;text-shadow:0 1px 3px #173453,0 0 6px #102237`),
        this.path.setAttribute(`stroke`, `#f6fbff`),
        this.path.setAttribute(`stroke-opacity`, `.48`),
        this.path.setAttribute(`fill`, `none`),
        this.path.setAttribute(`stroke-width`, `.94`),
        (this.path.style.filter = `drop-shadow(0 1px .8px #1b304e88)`),
        this.path.setAttribute(`stroke-dasharray`, `1.15 3.1`),
        this.path.setAttribute(`stroke-linecap`, `round`),
        this.thread.setAttribute(`stroke`, `#e5f5ff`),
        this.thread.setAttribute(`stroke-width`, `.9`),
        this.thread.setAttribute(`fill`, `none`),
        this.thread.setAttribute(`pathLength`, `1`),
        this.thread.setAttribute(`stroke-dasharray`, `1`),
        this.name.setAttribute(`fill`, `#f4fbff`),
        (this.name.style.cssText = `font:500 13px system-ui,sans-serif;letter-spacing:.055em;text-shadow:0 1px 3px #112945,0 0 7px #153353`),
        (this.caption.style.cssText = `display:none;filter:drop-shadow(0 1px 1px #182e4890)`),
        this.caption.append(this.thread, this.name),
        this.svg.append(this.path, ...this.dots, this.caption),
        this.board.setAttribute(`aria-label`, `冰屋六个展位`),
        (this.board.style.cssText = `position:absolute;inset:0;pointer-events:none;display:none`),
        (this.buttons = H.map((e, t) => {
          let n = document.createElement(`button`);
          return (
            (n.type = `button`),
            n.setAttribute(
              `aria-label`,
              `前往展位 0` + (t + 1) + ` ` + Ae[t].name,
            ),
            (n.style.cssText = `position:absolute;width:44px;height:44px;opacity:0;pointer-events:none`),
            (n.onfocus = () => {
              ((this.keyFocus = t), this.highlight(t), this.redraw?.());
            }),
            (n.onblur = () => {
              ((this.keyFocus = -1), this.highlight(-1), this.redraw?.());
            }),
            (n.onclick = () => this.onJump?.(t)),
            this.board.append(n),
            n
          );
        })),
        t.append(this.svg, this.board));
    }
    hide() {
      (this.shown &&
        (this.svg.style.display = this.board.style.display = `none`),
        (this.keyFocus = -1),
        this.clearHover(),
        (this.enabled = !1),
        this.highlight(-1),
        (this.shown = !1));
    }
    update(e, t, n, r, i, a, s, c, l) {
      if (s <= 0.001) {
        for (let e of this.offsets) e.set(0, 0, 0, 0);
        (this.heat.fill(0), this.hide());
        return;
      }
      if (((this.since += a), this.focus >= 0)) {
        let e = this.centers[this.focus];
        this.source.set(e.x, e.y, e.z, this.since);
      }
      ((this.path.style.opacity = String(l ? 0.48 : 0.38 + n * 0.62)),
        e.updateMatrixWorld());
      let u = ``,
        d = Math.min(
          1.5,
          Math.max(0.94, Math.min(innerHeight / 810, innerWidth / 456)),
        );
      ((this.radius = l ? 22 : Math.max(24, 32 * d)), (this.enabled = s > 0.6));
      for (let s = 0; s < H.length; s++) {
        let f = this.phases[s],
          p = s % 2 ? 1 : -1,
          m = Math.sin(t * 0.82 + f),
          h = (this.heat[s] +=
            (+(s === this.focus) - this.heat[s]) * (1 - Math.exp(-a * 9))),
          g = s >> 1,
          _ =
            (g === 0 ? 0.26 : g === 1 ? 0.15 : 0.042) +
            m * 0.036 +
            i * 0.046 +
            h * 0.058,
          v =
            (g === 0
              ? 0.06 + p * 0.215
              : g === 1
                ? -0.16 + p * 0.506
                : -0.285 + p * 0.085) +
            r * 0.102 +
            p * 0.038 * h,
          y =
            (g === 0 ? 1.02 : g === 1 ? 1.26 : 0.96) +
            0.082 * Math.cos(t * 0.75 + f) +
            0.25 * h,
          b = this.offsets[s]
            .set(
              (v - y) * 0.707,
              _,
              (v + y) * 0.707,
              0.23 + 0.065 * m + 0.104 * h,
            )
            .multiplyScalar(n);
        this.point.copy(this.centers[s]);
        let x =
            (1 -
              o.smoothstep(
                Math.hypot(
                  this.point.x + 1.3,
                  this.point.y - 1.6,
                  this.point.z - 0.6,
                ),
                1.1,
                3.2,
              )) *
            0.16 *
            n,
          S = c
            ? 0
            : ((Math.sin(t * 0.65 + f) * 0.5 + 0.5) * 0.052 + x) * (1 - n);
        (this.point.multiplyScalar(
          1 + S * o.smoothstep(this.point.y, 0.25, 1.7),
        ),
          (this.point.x += b.x),
          (this.point.y += b.y),
          (this.point.z += b.z),
          this.point.project(e));
        let C = Math.round((1 + this.point.x) * innerWidth * 5) * 0.1,
          w = Math.round((1 - this.point.y) * innerHeight * 5) * 0.1;
        this.buttons[s].style.transform =
          `translate(` + (C - 22) + `px,` + (w - 22) + `px)`;
        let ee = this.dots[s].lastElementChild;
        if (
          ((ee.style.opacity = String(c ? +(s === this.focus) : h)),
          h > 0.02 &&
            !c &&
            ee.setAttribute(`transform`, `rotate(` + Math.round(-30 * h) + `)`),
          this.targets[s].set(C + p * 6 * d, w - 3.5 * d),
          this.dots[s].setAttribute(
            `transform`,
            `translate(${C} ${w}) scale(${d})`,
          ),
          s === this.focus &&
            (this.keyFocus >= 0 || c || (this.since > 0.12 && n > 0.54)))
        ) {
          let e =
            c || this.keyFocus >= 0 ? 1 : o.smoothstep(this.since, 0.12, 0.37);
          if (this.visible !== s) {
            let e = (p < 0 ? Number(C) : innerWidth - Number(C)) / d,
              t = Math.min(s === 5 ? 229 : g === 1 ? 135 : 165, e - 140),
              n = Math.max(32, t),
              r = s === 5 ? 46 : g === 2 ? -20 : g === 1 ? 39 : 67;
            if (
              (this.thread.setAttribute(
                `d`,
                `M` +
                  p * 24 +
                  ` -10l` +
                  p * Math.abs(r - 10) +
                  ` ` +
                  (10 - r) +
                  `H` +
                  p * n,
              ),
              this.name.setAttribute(`x`, String(p * (n + 9))),
              this.name.setAttribute(`y`, String(4 - r)),
              this.name.setAttribute(`text-anchor`, p > 0 ? `start` : `end`),
              (this.name.textContent = Ae[s].name),
              (this.svg.dataset.work = Ae[s].name),
              (this.caption.style.display = ``),
              e < 183 || l)
            ) {
              let e = (innerWidth * 0.5 - C) / d,
                t = Math.max(-w / d + 73, -innerHeight / (4 * d));
              (this.thread.setAttribute(`d`, `M0 -11 L` + e + ` ` + (t + 10)),
                this.name.setAttribute(`text-anchor`, `middle`),
                this.name.setAttribute(`x`, String(e)),
                this.name.setAttribute(`y`, String(t)));
            }
            this.visible = s;
          }
          (this.caption.setAttribute(
            `transform`,
            `translate(` + C + ` ` + w + `) scale(` + d + `)`,
          ),
            this.thread.setAttribute(`stroke-dashoffset`, String(1 - e)),
            (this.name.style.opacity = String(o.smoothstep(e, 0.38, 1))));
        }
        u += (s === 0 ? `M` : `L`) + C.toFixed(1) + ` ` + w.toFixed(1);
      }
      (this.path.setAttribute(`d`, u),
        (this.svg.style.opacity = ((l ? 0.97 : 0.87 + 0.13 * n) * s).toFixed(
          3,
        )),
        this.shown ||
          (this.svg.style.display = this.board.style.display = `block`),
        (this.shown = !0));
    }
    dispose() {
      (this.svg.remove(), this.board.remove());
    }
  },
  Ge = class {
    t = { value: 0 };
    wind = { value: 0 };
    gust = { value: 0 };
    gain = { value: 0 };
    scale = { value: 1 };
    spark;
    fog;
    haze;
    origin = -1;
    constructor(e) {
      let t = {
          clock: this.t,
          drift: this.wind,
          squall: this.gust,
          presence: this.gain,
          density: this.scale,
        },
        n = 97101,
        r = () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296,
        i = navigator.hardwareConcurrency <= 4 ? 4200 : 7500,
        a = new Float32Array(i * 3),
        o = new Float32Array(i * 3);
      for (let e = 0; e < i; e++) {
        let t = e > i * 0.75;
        (a.set(
          [(r() - 0.5) * 38, r(), t ? r() * 11 - 6 : r() * 33 - 14],
          3 * e,
        ),
          o.set([r(), r(), t ? -1 : r()], 3 * e));
      }
      let s = new A();
      (s.setAttribute(`position`, new j(a, 3)),
        s.setAttribute(`salt`, new j(o, 3)),
        (this.spark = new d(
          s,
          new M({
            uniforms: t,
            depthWrite: !1,
            transparent: !0,
            vertexShader: `
      attribute vec3 salt;
      uniform float clock,drift,squall,presence,density;
      varying vec4 scatter;
      void main(){
        float ground=1.-step(0.,salt.z);
        float wave=position.z*.76+salt.x*60.+clock*1.42;
        float u=mod(position.x+drift*(.78+.48*salt.y+ground*.39)+19.,38.)-19.;
        float q=fract(position.y-clock*(.036+.051*salt.x));
        float y=q*9.3-.33+sin(wave)*.12+.32*squall*sin(wave*.36);
        float layer=fract(position.y+.09*clock);
        float v=position.z+cos(wave*.53)*.28;
        y=mix(y,.02+layer*layer*.59+(.06+.13*squall)*sin(wave+u*.9),ground);
        vec3 world=vec3(.707107*(u-v),y,.707107*(u+v));
        vec4 mv=modelViewMatrix*vec4(world,1.);
        float d=max(.55,-mv.z);
        float haze=1.-smoothstep(16.,34.,d);
        float close=1.-smoothstep(2.,11.,d);
        float b=salt.y*salt.y;
        float size=(1.18+2.01*b)*(16./d)*mix(1.,.92,ground);
        float alpha=(.35+.59*salt.x)*(.62+.32*b)*(.35+.65*haze);
        alpha*=smoothstep(.93,3.1,d)*(1.-smoothstep(29.,36.,d));
        alpha*=mix(1.,(.45+.48*squall)*smoothstep(.01,.19,layer)*(1.-smoothstep(.79,1.,layer)),ground);
        alpha*=1.-smoothstep(16.,19.,abs(u));
        alpha*=1.-.72*close;
        float horizontal=mix(.3+.72*salt.x,-.14-.21*cos(wave),ground);
        float angle=horizontal/(1.6+squall*1.35)+.12*sin(wave);
        scatter=vec4(alpha*presence,angle,mix(.6-.26*squall,.81,close)*mix(1.,.59,ground),close);
        gl_PointSize=clamp((size+close*close*5.)*(1.+squall*.44)*density,1.5,27.);
        gl_Position=projectionMatrix*mv;
      }`,
            fragmentShader: `
      varying vec4 scatter;
      void main(){
        vec2 p=gl_PointCoord-.5;
        p.y=(p.y-p.x*scatter.y)/max(.11,scatter.z);
        float flake=1.-smoothstep(.012,.235,dot(p,p));
        float a=flake*scatter.x;
        gl_FragColor=vec4(mix(vec3(1.26,1.37,1.46),vec3(.94,1.,1.10),scatter.w),a);
      }`,
          }),
        )),
        (this.spark.frustumCulled = !1),
        (this.spark.renderOrder = 12),
        e.add(this.spark));
      let c = 65536,
        u = new Float32Array(c);
      for (let e = 4; e <= 128; e *= 2) {
        let t = Float32Array.from({ length: e * e }, r),
          n = (n, r) => t[(r % e) * e + (n % e)],
          i = (4 / e) ** 0.66 * 0.415;
        for (let t = 0; t < c; t++) {
          let r = ((t % 256) * e) / 256,
            a = ((t >> 8) * e) / 256,
            o = r | 0,
            s = a | 0;
          ((r -= o),
            (a -= s),
            (r = r * r * (3 - 2 * r)),
            (a = a * a * (3 - 2 * a)),
            (u[t] +=
              i *
              ((n(o, s) * (1 - r) + n(o + 1, s) * r) * (1 - a) +
                (n(o, s + 1) * (1 - r) + n(o + 1, s + 1) * r) * a)));
        }
      }
      ((this.haze = new re(
        Uint8Array.from(u, (e) => Math.min(255, Math.round(255 * e))),
        256,
        256,
        T,
      )),
        (this.haze.wrapS = this.haze.wrapT = _),
        (this.haze.magFilter = p),
        (this.haze.minFilter = m),
        (this.haze.generateMipmaps = !0),
        (this.haze.needsUpdate = !0));
      let f = [
          [-3, -16, 1.34, 65, 7.8, 0.72],
          [6, -8, 1.28, 36, 4.1, 0.58],
          [-4, -3, 0.72, 21, 2.8, 0.56],
          [-5.5, 1.3, 0.29, 11, 2.27, 0.32],
          [6, 2, 0.09, 10, 2.03, 0.38],
          [-2, 3.42, -0.325, 11, 0.96, 0.32],
          [3.8, 4.16, -0.394, 7.75, 0.75, 0.36],
          [-4.2, 6.4, -0.52, 9, 1.29, 0.32],
          [6.8, 6, -0.15, 8, 1.24, 0.23],
          [0, 7, -0.63, 14, 0.98, 0.29],
        ],
        h = [],
        g = [],
        v = [],
        y = [];
      for (let e = 0; e < f.length; e++) {
        let [t, n, i, a, o, s] = f[e];
        for (let [c, l] of [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
        ]) {
          let u = t + a * (c - 0.5);
          (h.push((u - n) * 0.707107, i + o * (l - 0.5), (u + n) * 0.707107),
            g.push(c, l),
            v.push(r() * 0.05 + e * 0.381, s, a / 17));
        }
        let c = e * 4;
        y.push(c, c + 1, c + 2, c, c + 2, c + 3);
      }
      let b = new A();
      (b.setAttribute(`position`, new I(h, 3)),
        b.setAttribute(`uv`, new I(g, 2)),
        b.setAttribute(`layer`, new I(v, 3)),
        b.setIndex(y),
        (this.fog = new l(
          b,
          new M({
            uniforms: { ...t, field: { value: this.haze } },
            depthWrite: !1,
            transparent: !0,
            side: 2,
            forceSinglePass: !0,
            vertexShader: `
      attribute vec3 layer;
      varying vec2 st;
      varying vec3 profile;
      void main(){
        st=uv; profile=layer;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
            fragmentShader: `
      uniform sampler2D field;
      uniform float clock,drift,squall,presence;
      varying vec2 st;
      varying vec3 profile;
      void main(){
        vec2 uv=vec2(st.x*profile.z,st.y*.83);
        float k=profile.x;
        uv.x+=k-drift*.046;
        float warp=texture2D(field,uv*.57+vec2(.018*clock,k)).r-.5;
        uv.y+=.34*warp+.09*sin(.49*clock+uv.x*3.6+k*1.31);
        float air=texture2D(field,uv+vec2(-.016*clock,k+.02*clock)).r;
        float sheet=texture2D(field,vec2(2.5,3.9)*uv-vec2(clock*.073,.022*clock)+air*.19).r;
        float powder=texture2D(field,vec2(4.4,12.5)*uv+vec2(-.17*clock,1.7*warp)).r;
        float wisps=smoothstep(.28,.86,.55*air+.42*sheet+.13*powder);
        float curl=texture2D(field,vec2(uv.x*1.36,k+clock*.031)).r-.48;
        vec2 fall=st*2.-1.;
        fall.y+=clamp(.77*curl+.13*sin(st.x*9.+k*37.-clock*.82),-.45,.45);
        float skirt=1.-smoothstep(.03,.97,abs(fall.y+warp*.47));
        skirt*=smoothstep(.0,.63,1.-abs(fall.x))*(1.-smoothstep(.59,.99,abs(2.*st.y-1.)));
        float a=skirt*profile.y*presence*wisps*(.67+.61*squall)*smoothstep(.04,.73,2.35*abs(curl)+.75*sheet);
        vec3 light=mix(vec3(.54,.64,.79),vec3(1.,1.06,1.15),.49*sheet+.4*powder+.16*st.x);
        gl_FragColor=vec4(light,a);
      }`,
          }),
        )),
        (this.fog.renderOrder = 10),
        e.add(this.fog));
    }
    update(e, t, n, r) {
      this.origin < 0 && (this.origin = e);
      let i = (e - this.origin) * r;
      ((this.t.value = i),
        (this.gust.value =
          0.48 +
          0.34 * Math.sin(i * 1.28 - 1.44) +
          0.18 * Math.sin(0.47 * i + 1.31)),
        (this.wind.value =
          i * 1.59 -
          0.31 * Math.cos(i * 1.28 - 1.44) -
          0.59 * Math.cos(0.47 * i + 1.31)),
        (this.gain.value =
          o.smoothstep(n, 0.46, 0.88) *
          (1 - o.smoothstep(t, 0.41, 0.83)) *
          (r ? 1 : 0.75)));
      let a = this.gain.value > 0.001;
      ((this.fog.visible = this.spark.visible = a),
        (this.scale.value = Math.min(
          1.62,
          Math.max(0.87, innerHeight / 915) * Math.min(1.36, devicePixelRatio),
        )));
    }
    dispose() {
      this.haze.dispose();
    }
  },
  Ke = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,
  qe = `
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+1.0), f.x), f.y);
}
float fbm(vec2 p) { return noise(p)*0.55 + noise(p*2.03)*0.28 + noise(p*4.01)*0.12 + noise(p*8.1)*0.05; }
`,
  Je = `
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform sampler2D uFrost;
uniform float uProgress;
uniform float uAspect;
uniform float uTime;
uniform float uIntro;
uniform float uReduced;
precision highp sampler3D;
uniform sampler3D uLutHero;
uniform sampler3D uLutGallery;
uniform float uLutHeroSize;
uniform float uLutGallerySize;
uniform sampler2D uIceDepth;
uniform float uOrbit,uDolly;
uniform float uFilm;
uniform float uFromScene;
uniform float uToScene;
varying vec2 vUv;
${qe}
vec3 grade(vec3 color, float scene) {
  if(scene>1.5) return color;
  vec3 srgb=mix(color*12.92,1.055*pow(max(color,0.0),vec3(1.0/2.4))-0.055,step(vec3(0.0031308),color));
  float size=scene<0.5?uLutHeroSize:uLutGallerySize;
  vec3 coords=(clamp(srgb,0.0,1.0)*(size-1.0)+0.5)/size;
  vec3 result=scene<0.5?texture(uLutHero,coords).rgb:texture(uLutGallery,coords).rgb;
  return mix(result/12.92,pow((result+0.055)/1.055,vec3(2.4)),step(vec3(0.04045),result));
}
void main() {
  vec2 uv = vUv;
  float p = clamp(uProgress,0.0,1.0);
  vec3 color;
  if (p < 0.001) color = grade(texture2D(uFrom, uv).rgb,uFromScene);
  else if (p > 0.999) color = grade(texture2D(uTo, uv).rgb,uToScene);
  else if(uReduced>.5 || uFromScene>1.5) {
    color=mix(grade(texture2D(uFrom,uv).rgb,uFromScene),grade(texture2D(uTo,uv).rgb,uToScene),p);
  }
  else if(uFromScene<.5) {
    // The departing course and arriving crystal share a centre and a light.
    vec2 d=uv-.5,q=d*vec2(uAspect,1.);
    float wave=4.*p*(1.-p);
    float r=length(q);
    float edge=smoothstep(.09,.47,r);
    float ice=texture2D(uFrost,uv*.79).r-.5;
    float w=clamp(p+wave*(edge*.21-.015+.27*ice),0.,1.);
    vec3 a=grade(texture2D(uFrom,uv-d*wave*(.029+.025*ice)).rgb,0.);
    vec3 b=grade(texture2D(uTo,uv+d*wave*.026).rgb,1.);
    vec3 rays=vec3(.38,.58,.82)*exp(-r*3.7)*(.94+.42*ice);
    float glint=exp(-abs(q.y-.26*q.x-.11)*48.-r*3.);
    color=mix(a,b,smoothstep(.025,.98,w))+wave*(rays+glint*vec3(.4,.33,.21));
  }
  else {
    // The last exhibit has already lifted away. Only its background
    // dissolves into the descending chamber, with no screen-space wipe.
    float frost=texture2D(uFrost,uv*.91).r-.5;
    float drift=p*(1.-p)*4.;
    vec2 d=uv-.5;
    vec2 pivot=d*vec2(uAspect,1.);
    float r=length(pivot);
    vec2 refraction=drift*(.027*frost+.012)*d;
    vec3 a=grade(texture2D(uFrom,uv-refraction).rgb,1.);
    vec3 b=texture2D(uTo,uv+refraction).rgb;
    float edge=smoothstep(.05,.95,p+drift*(.36*r+.22*frost-.1));
    color=mix(a,b,edge);
    vec2 track=mat2(.96,-.28,.28,.96)*pivot;
    vec2 grainPos=track*vec2(60.,110.)+vec2(p*3.,0.);
    float seed=hash(floor(grainPos));
    float dust=exp(-75.*dot(fract(grainPos)-.5,fract(grainPos)-.5));
    color+=drift*vec3(.95,.77,.52)*exp(-9.*abs(track.y))*step(.84,seed)*dust;
    color+=vec3(.055,.095,.16)*drift*exp(-4.*r*r)*(.86+.38*frost);
  }
  // The mountain rim stays bright while the trough lies in shadow.
  if(uOrbit>.001){
    float z=texture2D(uIceDepth,uv).x;
    float distanceCam=90./(uDolly*max(.1,900.-z*899.9));
    float coc=.72*uOrbit*smoothstep(6.91,8.6,distanceCam)*(1.-smoothstep(8.8,11.,distanceCam));
    if(coc>.01){
      vec2 delta=coc*1.7/vec2(textureSize(uFrom,0));
      vec3 bokeh=color*2.;
      for(int k=0;k<8;k++){
        float a=float(k)*.785398;
        bokeh+=grade(texture2D(uFrom,uv+delta*vec2(cos(a),sin(a))).rgb,1.);
      }
      color=bokeh*.1;
    }
  }
  if(uFilm>.001){
    vec2 pt=(uv-vec2(.555,.49))*vec2(uAspect,1.);
    pt=mat2(.96,-.28,.28,.96)*pt;
    float flare=exp(-length(pt*vec2(5.,70.)))+.26*exp(-length(pt)*10.);
    vec2 cell=pt*vec2(78.,116.)-vec2(uFilm*2.,0.);
    float grains=step(.83,hash(floor(cell)))*exp(-85.*dot(fract(cell)-.5,fract(cell)-.5));
    color+=vec3(1.,.78,.45)*uFilm*(.54*flare+grains*exp(-abs(pt.y)*12.));
  }
  if((uFromScene<.5 || uToScene<.5)&&uIntro>.002){
    float day=uFromScene>1.5?p:1.-smoothstep(.02,.45,p);
    float height=smoothstep(.12,.84,uv.y);
    float east=smoothstep(.22,.94,uv.x);
    vec2 sun=(uv-vec2(.82,.94))*vec2(uAspect,1.);
    float flare=exp(-dot(sun,sun)*5.);
    vec3 winter=color*mix(.755,.975,height)+vec3(.007,.011,.019)*height;
    winter=mix(winter,vec3(dot(winter,vec3(.22,.63,.15))),.105);
    winter+=vec3(.154,.166,.188)*flare*height*(.36+1.15*color);
    vec2 west=(uv-vec2(.115,.96))*vec2(1.4,1.54);
    float veil=exp(-dot(west,west)*12.);
    float clouds=noise(uv*vec2(4.,13.)-vec2(.05*uTime,.013*uTime));
    float air=1.-smoothstep(.79,1.05,uv.y+.02*clouds);
    winter=mix(winter,vec3(.46,.508,.58),.57*veil*(1.15-.26*clouds));
    winter*=1.-.14*(1.-air)*smoothstep(.35,.77,uv.x);
    winter+=vec3(.043,.046,.057)*clouds*(1.-air);
    color=mix(color,winter,day);
  }
  float vignette = smoothstep(0.95,0.22,distance(uv,vec2(0.56,0.57)));
  color *= mix(0.87,1.0,vignette);
  float grainStrength=uToScene>1.5?mix(.012,.003,uFromScene>1.5?1.:p):.012;
  color += (hash(gl_FragCoord.xy+floor(uTime*24.0))-0.5)*grainStrength;
  color = mix(vec3(0.34,0.37,0.42),color,uIntro);
  gl_FragColor=vec4(color,1.0);
}
`,
  Ye = `
varying vec2 vUv;
varying vec3 vWorld;
varying float vDepth;
varying vec3 vSlope;
void main() {
  vUv=uv; vSlope=mat3(modelMatrix)*normal; vWorld=(modelMatrix*vec4(position,1.0)).xyz;
  vec4 mv=modelViewMatrix*vec4(position,1.0); vDepth=-mv.z;
  gl_Position=projectionMatrix*mv;
}
`,
  Xe = `
uniform sampler2D uMap;
uniform float uFog,uNight,uBuild,uHome; uniform sampler2D uCleanSnow;
uniform float uEdge;
uniform float uTime;
uniform float uGround;
varying vec2 vUv;
varying vec3 vWorld;
varying float vDepth;
varying vec3 vSlope;
${qe}
void main() {
  vec3 color=texture2D(uMap,vUv).rgb;
  if(uGround>.5 && uNight>.0)color=mix(color,texture2D(uCleanSnow,vUv).rgb,smoothstep(.025,.285,uNight));
  float depth=smoothstep(14.,98.,vDepth);
  float valley=1.-smoothstep(-2.,8.,vWorld.y);
  float haze=clamp(.079*uFog+depth*.58+valley*smoothstep(18.,39.,vDepth)*.24,0.,.87);
  vec3 snow=mix(color,vec3(dot(color,vec3(.25,.62,.13))),.58);
  snow=snow*vec3(.88,.87,.865)+vec3(.045,.045,.052);
  vec3 air=mix(vec3(.45,.47,.53),vec3(.54,.56,.616),valley);
  snow*=.85+.15*uGround;
  if(uGround>.5) {
    float wind=noise(vWorld.xz*vec2(.34,1.3)+vec2(uTime*.16,-uTime*.09));
    snow+=.029*wind*wind;
    vec2 delta=vWorld.xz-vec2(-.4,.45);
    float r2=dot(delta,delta);
    snow*=1.049+.066*smoothstep(-4.,4.,vWorld.x+.54*vWorld.z);
    float pool=exp2(-.172*r2);
    snow+=vec3(.238,.28,.344)*uEdge*pool;
    snow-=vec3(.069,.066,.059)*pool;
  } else {
    float east=smoothstep(-.08,.31,(vWorld.x+vWorld.z)/max(1.,vDepth));
    air+=vec3(.216,.219,.235)*east*(1.-.78*valley);
    haze+=.15*east*(1.-haze);
  }
  if(uHome>.001){
    // Wind-polished snow collects on shelves and in the lee of ridges.
    // World derivatives give the same slope on each rotated ground copy.
    vec3 flatN=normalize(cross(dFdx(vWorld),dFdy(vWorld))); vec3 normal=normalize(mix(flatN,normalize(vSlope),.91));
    float shelf=smoothstep(.23,.97,abs(normal.y));
    float ripple=noise(vWorld.xz*vec2(.44,1.04)+vWorld.y*.55);
    float veil=smoothstep(.26,.87,.60*shelf+.40*ripple-.16*normal.x);
    float distanceFade=smoothstep(13.,40.,vDepth);
    float frost=(.044+.101*veil+.043*distanceFade)*uHome;
    float shade=clamp(dot(snow,vec3(.22,.64,.14)),.08,.76);
    vec3 powder=mix(vec3(.196,.259,.366),vec3(.70,.748,.79),smoothstep(.10,.52,shade+.087*shelf));
    snow=mix(snow,powder,frost);
    snow+=uHome*vec3(.008,.019,.034)*(.4+veil)*(.52+.48*distanceFade);
    air+=vec3(-.013,.008,.043)*uHome;
    haze+=uHome*(1.-haze)*distanceFade*(.094+.104*valley);
    float sunSide=clamp(.43+.55*(vWorld.x+vWorld.z)/max(vDepth*.53,1.),0.,1.);
    float fogLine=1.-smoothstep(-.02,.119,vWorld.y/max(vDepth,1.));
    if(uGround<.5){
      // Ridgelines emerge above a low band of blowing snow.
      float speck=smoothstep(.23,.92,shelf+.19*normal.z);
      float lightSlope=smoothstep(.22,.93,dot(normal,normalize(vec3(.77,.56,.19))));
      float clear=1.-.40*fogLine;
      snow*=mix(vec3(.59,.61,.68),vec3(.99,1.,1.05),.32*speck+.34*sunSide+.34*lightSlope);
      snow+=vec3(.09,.098,.11)*pow(lightSlope,3.)*sunSide;
      haze*=1.-uHome*.38*clear;
      air*=vec3(.89,.94,.98);
      haze+=.32*pow(fogLine,2.)*(1.-haze);
      haze+=.22*sunSide*sunSide*(1.-haze);
    }
    if(uGround>.5){
      vec2 marks=vec2(vWorld.x+vWorld.z,vWorld.z-vWorld.x);
      float crest=smoothstep(.28,.9,normal.y+.25*normal.x)*(.48+.52*ripple);
      float lee=1.-smoothstep(.28,.88,dot(normal,normalize(vec3(.86,.48,.12))));
      float stream=noise(marks*vec2(.33,2.4)+vec2(-.39*uTime,.04*uTime));
      float rippleLine=noise(marks*vec2(3.2,15.)+normal.x*.38);
      float spark=pow(max(0.,1.-abs(normal.x+.25)*1.32),8.)*smoothstep(.80,.99,rippleLine);
      snow*=vec3(.73,.76,.81)+.16*crest+.11*sunSide-.12*lee;
      snow+=vec3(.12,.14,.17)*crest*stream*stream;
      snow+=vec3(.17,.18,.19)*spark;
      float driftLane=smoothstep(.31,.94,stream)*(.75+.25*rippleLine);
      haze+=uHome*(1.-haze)*(.14*driftLane+.068*distanceFade);
      vec2 shelfDelta=vWorld.xz-vec2(-2.07,.94);
      float beam=exp(-dot(shelfDelta,shelfDelta)*.30);
      float stria=.66+.34*smoothstep(.14,.83,ripple+.22*normal.x);
      snow+=vec3(.048,.092,.14)*uEdge*beam*stria;
      snow+=vec3(.066,.041,.014)*exp(-.74*dot(vWorld.xz-vec2(-.45,3.65),vWorld.xz-vec2(-.45,3.65)));
    }
  }
  vec3 moon=snow*vec3(.37,.41,.50)+vec3(.083,.10,.13);
  color=mix(mix(snow,air,haze),mix(moon,vec3(.189,.235,.31),haze),uNight);



  if(uBuild<.91){
    float d=length(vWorld.xz);
    float radius=pow(max(0.,uBuild-.355),1.64)*119.;
    float contour=d+noise(vWorld.xz*1.64)*.86-radius;
    float front=(1.-smoothstep(-.46,.55,contour))*smoothstep(.355,.407,uBuild);
    float reveal=max(front,smoothstep(.64,.91,uBuild));
    color=mix(vec3(.514,.55,.627),color,reveal);
    color+=vec3(.35,.49,.63)*exp(-abs(contour)*5.6)*smoothstep(.36,.46,uBuild)*(1.-smoothstep(.51,.75,uBuild));
  }
  vec2 doorstep=vWorld.xz-vec2(-.24,3.25);
  color+=vec3(.145,.062,.012)*exp(-dot(doorstep,doorstep)*.75)*uGround*smoothstep(.35,.54,uBuild);
  gl_FragColor=vec4(color,1.0);
}
`,
  Ze = `
varying vec3 vIceNormal,vIceCoord;
varying float vTile;
varying vec3 vTransfer;
uniform vec4 uHand,uSource;
uniform float uHome;
attribute vec3 centr;
attribute vec3 rand;
attribute float emission;
uniform float uTime;
uniform float uReveal;
uniform float uExplode;
uniform float uMotion;
uniform vec4 uFlex; // filtered hand displacement, original lift progress, device weight
varying float vStress;
attribute float batchId;
uniform vec4 uBricks[6];
uniform float uEdge;
varying vec2 vUv;
varying float vEmission;
varying float vDisplacement;
varying vec3 vWorld;
mat3 rotateY(float a) { float s=sin(a),c=cos(a); return mat3(c,0,-s,0,1,0,s,0,c); }
mat3 rotateZ(float a) { float s=sin(a),c=cos(a); return mat3(c,s,0,-s,c,0,0,0,1); }
void main() {
  vUv=uv; vEmission=emission; vIceCoord=position;
  float high=smoothstep(0.25,1.7,centr.y);
  vec4 tile=batchId==44.?uBricks[0]:batchId==45.?uBricks[1]:batchId==4.?uBricks[2]:batchId==34.?uBricks[3]:batchId==23.?uBricks[4]:batchId==56.?uBricks[5]:vec4(0.);
  float chosen=step(.001,tile.w);
  vTile=chosen*uEdge;
  float hover=(1.-smoothstep(1.1,3.2,distance(centr,vec3(-1.3,1.6,.6))))*.16*uEdge;
  float idle=(sin(uTime*0.65+rand.x*7.0)*0.5+0.5)*0.052*uMotion;
  
  // One rigid transformation per mesh island. Each course leaves its own seam.
  float seed=fract(52.982*fract(batchId*.06711056+.005837));
  float zeta=fract(batchId*.618034);
  float leader=1.-step(.1,abs(batchId-44.));
  float t=uExplode;
  float releaseAt=.027+.116*(1.-smoothstep(-.2,3.3,centr.y))+.048*seed;
  float fly=smoothstep(releaseAt,.84+.14*zeta,t);
  float thrust=smoothstep(releaseAt,releaseAt+.42,t);
  float spin=fly*(.5+zeta);
  float displacement=(hover+idle)*(1.-chosen*uEdge)*high*(1.-thrust);
  float catchUp=leader*smoothstep(.16,.71,t);
  
  vDisplacement=displacement+tile.w+thrust*.37;
  vec3 local=position-centr;
  float mid=0.;
  float crown=batchId==63.?-1.:batchId==64.?1.:0.;
  float tilt=mid*.41+crown*.25;
  mat3 turn=rotateY(vDisplacement*(rand.z-.5)-mid*.48*uEdge)*rotateZ(vDisplacement*(rand.x-.5)+tilt*uEdge);
  turn=rotateY((seed-.41)*spin*2.1-.38*catchUp)*rotateZ((zeta-.5)*fly*2.38+catchUp*1.18)*turn;
  local=turn*local;
  vIceNormal=mat3(modelMatrix)*turn*normal;
  vec3 pos=local+centr*(1.0+displacement)+tile.xyz;
  pos+=vec3(mid*.69+crown*.1,crown*crown*.1,mid*.69+crown*.1)*uEdge;
  // Every vertex of a brick receives the same travelling signal, based on
  // its original layer and its projected, displaced centre.
  vec3 middle=centr*(1.+displacement)+tile.xyz+
    vec3(mid*.69+crown*.1,crown*crown*.1,mid*.69+crown*.1)*uEdge;
  vec4 projected=projectionMatrix*modelViewMatrix*vec4(middle,1.);
  vec2 diff=(projected.xy/projected.w-uHand.xy)*vec2(uHand.w,1.);
  float nearSide=smoothstep(-.5,1.6,centr.z-centr.x);
  float localHit=exp(-32.*dot(diff,diff))*nearSide*uHand.z;
  float travel=distance(centr,uSource.xyz);
  float delay=abs(centr.y-uSource.y)*.069+travel*.094;
  float relay=uSource.w<0.?0.:smoothstep(.0,.19,uSource.w-delay)*(1.-smoothstep(.27,.86,uSource.w-delay));
  float push=uSource.w<0.?0.:step(travel,.025)*smoothstep(.0,.22,uSource.w);
  vTransfer=vec3(localHit,relay*uEdge,push*uEdge);
  // Rigid ice only. The base stays planted and the original focus anchors stay still.
  vStress=0.;
  float q=uFlex.z;
  if(q<.31 && (q>0. || dot(uFlex.xy,uFlex.xy)>0.)){
    float course=smoothstep(.05,2.95,centr.y);
    float sway=.19+.81*course;
    float contact=exp(-22.*dot(diff,diff))*nearSide;
    float grip=1.-.65*chosen*uEdge;
    vec2 hand=uFlex.xy*(1.-smoothstep(.0,.10,q))*grip;
    float wind=hand.x-.28*hand.y;
    float tiltHand=dot(hand,vec2(.47,.86));
    // A wave climbs the courses; a short inward squeeze precedes the existing flight.
    float j=max(0.,q-.022*course-.012*zeta);
    float rise=smoothstep(0.,.115,j);
    float loose=rise*(1.-smoothstep(.105,.148,j));
    float lock=smoothstep(.10,.149,j)*(1.-smoothstep(.149,.226,j));
    float beat=sin(35.*j+264.*j*j+1.8*seed);
    float shiver=(.38*sqrt(rise)+.62*rise)*(1.-smoothstep(.105,.18,j))*beat;
    float strength=uFlex.w*sway;
    float stretch=(.049*loose+.027*shiver-.066*lock)*strength;
    vec3 radial=normalize(centr-vec3(0.,-.48,-.74));
    vec3 tangent=vec3(.7071,0.,.7071);
    pos+=radial*(stretch+.030*contact*tiltHand);
    pos+=tangent*(sway*wind*(.031+.029*contact)+.020*strength*shiver);
    pos.y+=sway*hand.y*(.016+.017*contact)+strength*(.021*shiver-.021*lock);
    float twist=.017*wind*sway+.028*contact*tiltHand+strength*(.033*shiver+.032*(seed-.5)*loose);
    mat3 flex=rotateZ(twist)*rotateY(-.56*twist);
    pos-=local;
    local=flex*local;
    pos+=local;
    vIceNormal=flex*vIceNormal;
    vStress=(.38*loose+.72*lock+.14*shiver)*strength+.10*contact*length(hand);
  }
  if(t>.015){
    vec3 arm=centr-vec3(0.,0.,-.74);
    vec2 ray=normalize(arm.xz+.02);
    vec2 radial=arm.xz+ray*(.53*thrust+fly*(2.2+seed*2.8));
    vec3 move=rotateY(fly*(.44+.36*zeta))*vec3(radial.x,0.,radial.y);
    pos.xz+=move.xz-arm.xz;
    pos.y+=thrust*(.77+seed*.36)+fly*(5.6+zeta*4.+centr.y*.6);
    // Push the peripheral bricks out past the lens, leaving an aperture.
    vec3 view=mat3(modelViewMatrix)*(pos-local)+modelViewMatrix[3].xyz;
    vec2 away=normalize(view.xy+vec2(.22+seed,.41+zeta));
    view.xy+=away*(1.-leader)*smoothstep(.38,.96,t)*(9.+5.*seed);
    view.y-=leader*fly*3.6;
    float aspect=projectionMatrix[1][1]/projectionMatrix[0][0];
    float factor=mix(.57,1.,smoothstep(.46,1.05,aspect));
    vec3 focus=vec3(-.18*(1.-catchUp),-.05*(1.-catchUp),-mix(7.,3.32,smoothstep(.29,.97,t))*projectionMatrix[1][1]/(3.62*factor));
    local*=mix(vec3(1.),vec3(1.,.81,1.015),catchUp);
    mat3 viewAxes=mat3(modelViewMatrix);
    mat3 roll=rotateZ(-2.03*catchUp);
    vec3 offset=roll*viewAxes*local;
    local=offset*viewAxes;
    vIceNormal=(roll*viewAxes*vIceNormal)*viewAxes;
    vec3 eye=mix(view,focus,catchUp);
    vec3 v=eye-modelViewMatrix[3].xyz;
    pos=vec3(dot(v,modelViewMatrix[0].xyz),dot(v,modelViewMatrix[1].xyz),dot(v,modelViewMatrix[2].xyz))+local;
  }
  vWorld=(modelMatrix*vec4(pos,1.0)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.0);
}
`,
  Qe = `
uniform sampler2D uMap;
uniform sampler2D uExplodedMap; uniform float uExplode;
varying float vStress;
uniform float uEdge;
uniform float uNight;
varying vec3 vIceNormal,vIceCoord;
varying float vTile;
varying vec3 vTransfer;
uniform vec4 uHand,uSource;
uniform float uHome;
uniform float uBuild;
uniform float uReveal;
uniform float uTime;
varying vec2 vUv;
varying float vEmission;
varying float vDisplacement;
varying vec3 vWorld;
void main() {
  vec3 color=mix(texture2D(uMap,vUv).rgb,texture2D(uExplodedMap,vUv).rgb,clamp(vDisplacement*5.0,0.0,1.0));
  vec3 N=normalize(vIceNormal);
  vec3 V=normalize(cameraPosition-vWorld);
  float lit=smoothstep(-.13,.92,dot(N,vec3(.83,.55,.07)));
  float rim=1.-clamp(abs(dot(N,V)),0.,1.);
  float wash=.5+.5*sin(dot(vIceCoord,vec3(1.3,3.5,1.8))+sin(vIceCoord.x*3.));
  float shell=smoothstep(.1,.99,vEmission);
  float high=smoothstep(-.3,1.34,vIceCoord.y);
  float gap=smoothstep(.04,.29,vDisplacement);
  vec3 ice=color*vec3(.82,.798,.785)*(.9+.22*lit)/(1.+.44*color.g);
  ice+=vec3(.062,.060,.064)*(.68+.32*wash)+vec3(.087,.091,.097)*lit;
  ice*=1.034-.043*high;
  ice+=vec3(.12,.14,.16)*rim*rim*(.12+.88*lit);
  ice+=vec3(.046,.045,.052)*(.98-.32*high);
  float inside=1.-smoothstep(-.14,1.02,dot(N,vIceCoord-vec3(0.,1.,0.)));
  float light=shell*shell*(.003+.176*high+.175*lit);
  float port=smoothstep(1.78,2.6,vIceCoord.z)*(1.-smoothstep(1.35,1.95,vIceCoord.y));
  float core=1.-smoothstep(.55,2.74,abs(vIceCoord.x+vIceCoord.z+.5));
  float pulse=uEdge*(1.-.84*port);
  ice+=vec3(.52,.58,.665)*light;
  ice+=vec3(.143,.163,.218)*inside*core*high;
  ice+=vec3(.042,.043,.046)*lit;
  ice+=pulse*(vec3(.035,.045,.06)*(1.-.69*high)+vec3(.19,.24,.36)*max(inside,shell*shell)*(.17+.38*high+.35*gap)*(.15+.93*core));
  ice+=vec3(.031,.034,.039)*pulse*(1.-high);
  ice+=vec3(.060,.074,.098)*vTile;
  ice+=vec3(.082,.088,.099)*uNight;
  ice/=1.+(.68+.22*uEdge)*max(0.,ice.g-.62);
  color=mix(ice,ice*vec3(.64,.69,.79)+vec3(.033,.064,.091)*shell,uNight);




  if(uHome>.001){
    // Treat the concave interior and the convex outside differently.
    // The ice picks up the cold roof opening, warmer doorway and snow below.
    vec3 radius=vIceCoord-vec3(0.,.61,-.72);
    float facing=dot(N,normalize(radius));
    float back=(1.-smoothstep(-.83,-.18,facing))*(1.-port);
    float level=clamp(vIceCoord.y*.28+.11,0.,1.);
    vec3 R=reflect(-V,N);
    vec3 T=refract(-V,N,.764);
    float leak=dot(R,vec3(-.44,.84,.31));
    float sky=.5+.5*R.y;
    float band=exp(-abs(leak-.68)*8.);
    float snowLight=smoothstep(.16,.92,-R.y);
    float thin=smoothstep(.41,1.03,vEmission);
    float fleck=clamp(dot(color,vec3(.32,.55,.13)),0.,1.);
    float rough=.54+.46*wash;
    float edge=pow(rim,2.)*(.19+.81*smoothstep(.0,.83,sky+.24*R.x));
    float glint=smoothstep(.45,.97,leak)*edge;
    float hot=.54*vTransfer.x+.33*vTransfer.y+.42*vTransfer.z;
    vec3 cold=vec3(.49,.784,1.);
    vec3 peach=vec3(1.,.73,.49);
    vec3 outer=ice*vec3(.991,1.04,1.085);
    outer*=1.-.15*thin*(1.-lit)*(.7+.3*high);
    outer+=vec3(.005,.018,.031)*(.35+.65*high)*(.48+.52*wash);
    outer+=cold*(.078*band*rough+.23*glint+.046*edge)*(.33+.67*thin);
    outer+=mix(peach,cold,.56)*snowLight*(.043+.112*gap)*(.45+.55*rough);
    outer+=peach*lit*(.032+.046*port)*(.38+.62*wash);
    // Internal parallax is evaluated in the volume, not along the seams.
    vec3 q=vIceCoord+T*(.38+.34*thin);
    float streak=sin(dot(q,vec3(3.4,2.25,2.6))+.56*sin(q.y*6.+q.x));
    float strata=.5+.5*streak;
    float arch=exp(-.60*(q.y-1.65)*(q.y-1.65)-.39*(q.x+q.z+.12)*(q.x+q.z+.12));
    float aperture=exp(-.66*dot(q-vec3(1.52,1.60,-1.47),q-vec3(1.52,1.60,-1.47)));
    float caustic=.5+.5*sin(4.4*q.y-3.6*q.x+.72*sin(q.z*4.));
    vec3 inner=vec3(.122,.154,.218)+vec3(.27,.315,.377)*fleck;
    inner+=vec3(.10,.155,.21)*(.29+.71*arch)*(.39+.61*strata);
    inner+=cold*(.085*thin+.08*edge+.069*band+.071*caustic*rough);
    inner+=pulse*(vec3(.34,.42,.54)*aperture+vec3(.17,.248,.303)*arch*(.36+.64*level));
    inner+=peach*.129*(1.-level)*(.4+caustic*.6);
    // A soft occlusion lobe breaks up the high albedo of the far wall.
    // Cool light falls through the upper gap, grazing a few courses only.
    float slot=dot(q,vec3(.68,.42,.68))-.52+.05*streak;
    float shaft=exp(-slot*slot*3.7)*smoothstep(.28,1.87,q.y);
    float echo=exp(-abs(slot+.77)*10.)*(.33+.67*rough);
    float grain=.37+.63*smoothstep(.13,.75,fleck);
    inner*=vec3(.39,.47,.57)*(.6+.24*thin+.12*strata+.14*caustic);
    inner+=vec3(.307,.342,.375)*(shaft+.35*echo)*(.58+.42*rough);
    inner+=vec3(.058,.082,.102)*grain*(.52+.48*shaft);
    outer*=1.-pulse*(.19*gap+.14*thin+.049*high);
    outer+=vec3(.033,.060,.090)*gap*(.28+.72*strata)*smoothstep(.14,.65,abs(R.y));
    vec3 iceBody=mix(outer,inner,back*mix(.39,1.,uEdge));
    iceBody+=cold*gap*(.018+.083*rough*strata+.094*edge)*thin;
    iceBody+=vec3(.52,.825,1.)*hot*(.042+.055*strata+.056*band+.074*edge+.067*thin*caustic);
    iceBody+=vec3(.054,.071,.098)*vTransfer.y*back;
    float sideDepth=smoothstep(.33,.9,abs(N.y))*(1.-back);
    float bounce=.4+.6*strata;
    iceBody*=1.-.31*sideDepth*pulse*(1.-.71*bounce);
    // Broad faces keep their midtones while light reaches the bevel first.
    iceBody+=cold*hot*(.094*edge+.056*band+.062*thin*thin*strata);
    iceBody-=vec3(.038,.037,.031)*pulse*gap*(1.-back)*(.6+.4*wash);
    iceBody*=1.-.078*port;
    // Raking light on snow crust and narrow blue-white veins in the fractures.
    float overhang=smoothstep(.24,.92,N.y+.12*wash);
    vec3 key=normalize(vec3(.91,.39,.022));
    float direct=max(dot(N,key),0.);
    float fresnel=pow(max(0.,1.-abs(dot(V,N))),3.);
    float fracture=smoothstep(.83,1.,shell)*smoothstep(.33,.86,high);
    float gloss=pow(max(dot(reflect(-V,N),normalize(vec3(.92,.27,-.13))),.0),20.);
    float lens=.32*thin+.68*overhang;
    iceBody*=vec3(.94,.965,1.)-.10*(1.-direct)*(1.-back);
    iceBody+=vec3(.217,.235,.254)*(pow(direct,2.)*(.36+.64*high)+gloss*(.77+.84*lens));
    iceBody+=vec3(.38,.52,.65)*fresnel*(.24+.65*overhang+.4*gloss);
    iceBody+=vec3(.16,.208,.24)*fracture*(.19+.81*lit);
    iceBody+=vec3(.18,.255,.315)*pulse*(.32*gap+.86*back+.69*lens*gloss)*(.62+.38*hot);
    iceBody+=vec3(.215,.31,.396)*hot*thin*edge;
    iceBody+=vec3(.108,.14,.18)*pulse*(.12+.89*back+.5*thin);
    iceBody+=vec3(.11,.14,.16)*pow(fresnel,.7)*uHome;
    // A soft shoulder keeps blue channels and texture in exposed facets.
    vec3 white=max(iceBody-.48,vec3(0.));
    iceBody=min(iceBody,vec3(.48))+white/(1.+1.35*white);
    color=mix(color,iceBody,uHome);
  }

  if(uBuild<.59){
    float face=4.7-(uBuild-.226)*16.6;
    float brush=vWorld.y-face+.17*sin(3.*vWorld.z+vWorld.x)+.27*shell;
    // One-pixel isolines of the actual baked seam and curved brick normals.
    float turn=dot(N,V);
    float contour=1.-smoothstep(.06,.86,abs(turn-.41)/max(.001,fwidth(turn)));
    float seam=1.-smoothstep(.08,.82,abs(vEmission-.925)/max(.0001,fwidth(vEmission)));
    float dash=fract(dot(vIceCoord,vec3(3.4,2.7,2.8)));
    float pen=uBuild*11.-.43*length(vIceCoord.xz)-.14*(4.-vIceCoord.y)-.43;
    if(pen<0.)discard;
    float ink=(.39*contour+.47*seam)*(.38+.62*smoothstep(.1,.27,dash));
    vec3 chalk=vec3(.514,.55,.627)+vec3(.94,.98,1.)*ink*smoothstep(.0,.18,pen);
    color=mix(chalk,color,smoothstep(-.10,.12,brush));
    color+=vec3(.76,.9,1.)*exp(-abs(brush)*9.)*(.74+.56*rim);
  }
  float frost=smoothstep(.08,.46,uExplode);
  float edge=pow(rim,2.)+.46*smoothstep(.72,.99,vEmission);
  color+=vec3(.082,.152,.20)*vStress*edge*(.35+.65*shell);
  float sunlit=max(.0,dot(N,normalize(vec3(.36,.71,.64))));
  color=mix(color,color*vec3(.60,.77,.98)+vec3(.32,.47,.66)*edge+vec3(.21,.18,.14)*sunlit*sunlit,frost);
  color+=vec3(.53,.74,1.)*exp(-8.*abs(uExplode-.195+.034*vIceCoord.y))*edge;
  if(uExplode>.18){
    vec2 q=(vIceCoord.xy+vIceCoord.z*vec2(.83,.2))*4.;
    float veins=sin(q.y+.42*sin(q.x*1.11)+.3*cos(q.y*2.1));
    float facet=smoothstep(.4,.99,veins)*(.3+.7*sunlit);
    float sweep=exp(-abs(vIceCoord.y-.55*vIceCoord.x-4.7*uExplode)*11.);
    color+=frost*(vec3(.034,.066,.10)*facet+vec3(.21,.31,.45)*sweep);
    color+=vec3(.83,.65,.39)*sweep*(.3+edge);
    vec2 chip=vec2(dot(vIceCoord,vec3(.8,.13,.46)),dot(vIceCoord,vec3(.22,-.88,.46)))*84.;
    chip+=sin(chip.yx*.67)*.72;
    vec3 jitter=fract(floor(chip).xyx*vec3(.1031,.1030,.0973));
    jitter+=dot(jitter,jitter.yzx+33.33);
    float speck=fract((jitter.x+jitter.y)*jitter.z);
    color+=smoothstep(.54,.82,uExplode)*(.092*speck+.54*step(.972,speck)*exp(-18.*dot(fract(chip)-.5,fract(chip)-.5)))*vec3(.64,.86,1.);
    color+=smoothstep(.58,.83,uExplode)*vec3(.10,.17,.26)*(.3+rim);
  }
  vec3 door=vWorld-vec3(0.,.52,2.77);
  color+=vec3(.36,.14,.022)*exp(-dot(door,door)*.92)*(.4+.6*shell)*smoothstep(.42,.55,uBuild);
  gl_FragColor=vec4(color,1.0);
}
`;
// A single point draw. Seed every trajectory from a vertex on the original ice.
function makeSpindrift(house){
  const attrs=house.geometry.attributes, N=matchMedia('(pointer:coarse)').matches?1050:2100;
  const g=new A(),xyz=new Float32Array(N*3),rnd=new Float32Array(N*3)
  let seed=2309
  const next=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<N;i++){
    const n=Math.floor(next()*attrs.position.count)
    xyz.set([attrs.position.getX(n),attrs.position.getY(n),attrs.position.getZ(n)],i*3)
    rnd.set([next(),next(),next()],i*3)
  }
  g.setAttribute('position',new j(xyz,3))
  g.setAttribute('salt',new j(rnd,3))
  const cloud=new d(g,new M({
    uniforms:{lift:house.material.uniforms.uExplode},
    transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec3 salt;uniform float lift;varying vec2 dust;
      void main(){
        float t=max(0.,lift-.09-salt.x*.24);
        float life=t/(.46+.42*salt.z);
        float angle=salt.y*6.283+t*1.4;
        vec3 p=position;
        p.xz+=t*(1.+salt.y*8.)*vec2(sin(angle),cos(angle));
        p.y+=t*(4.+salt.z*14.)-t*t*7.;
        float alpha=smoothstep(.0,.14,life)*(1.-smoothstep(.46,1.,life));
        dust=vec2(alpha*(.28+.66*salt.y),salt.z);
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((18.+salt.z*salt.z*60.)/max(2.,-v.z),1.3,7.);
      }`,
    fragmentShader:`
      varying vec2 dust;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float a=1.-smoothstep(.02,.47,abs(p.x)+.69*abs(p.y));
        gl_FragColor=vec4(mix(vec3(.57,.78,1.),vec3(1.,.92,.79),pow(dust.y,10.)),a*dust.x);
      }`
  }))
  cloud.frustumCulled=false
  return cloud
}
function $e(e, t = !1) {
  let n = new l(
    new le(700, 16, 12),
    new M({
      uniforms: { uBuild: { value: 1 }, uDark: { value: +!!t } },
      vertexShader: `varying vec3 vPos; void main(){ vPos=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `varying vec3 vPos; uniform float uDark,uBuild; void main(){ float f=clamp(vPos.y/600.0+0.35+vPos.x/1800.0,0.0,1.0); vec3 color=mix(vec3(0.31,0.34,0.40),vec3(0.66,0.70,0.77),f); color=mix(color,${t ? `mix(vec3(.001,.003,.011),vec3(.016,.036,.09),1.-f)` : `mix(vec3(.089,.117,.174),vec3(.223,.267,.342),1.-smoothstep(.01,.27,normalize(vPos).y))`},uDark);
 vec2 grid=normalize(vPos).xy*130.;
 vec2 id=floor(grid);float h=fract(sin(dot(id,vec2(12.93,78.23)))*43758.54);
 vec2 d=fract(grid)-vec2(.2+.6*fract(h*12.),.2+.6*fract(h*37.));
 color+=vec3(.65,.8,1.)*uDark*step(.895,h)*(1.-smoothstep(.0,.12,length(d))); gl_FragColor=vec4(mix(vec3(.514,.55,.627),color,smoothstep(.66,.91,uBuild)),1.0); }`,
      side: 1,
      depthWrite: !1,
    }),
  );
  return ((n.renderOrder = -10), e.add(n), n);
}
function et(e, t, n = 0.2) {
  return new l(
    new s(e, t),
    new M({
      uniforms: { uTime: { value: 0 }, uOpacity: { value: n } },
      vertexShader: `varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
      fragmentShader: `varying vec2 vUv; uniform float uTime,uOpacity; ${qe} void main(){float n=fbm(vUv*vec2(6.,2.)+vec2(uTime*0.07,0.)); float a=pow(n,2.)*sin(vUv.x*3.14159)*sin(vUv.y*3.14159)*uOpacity;gl_FragColor=vec4(0.7,0.77,0.86,a);}`,
      transparent: !0,
      depthWrite: !1,
    }),
  );
}
function tt(e) {
  e.traverse((e) => {
    let t = e;
    (t.geometry && t.geometry.dispose(),
      t.material &&
        (Array.isArray(t.material) ? t.material : [t.material]).forEach((e) =>
          e.dispose(),
        ));
  });
}
var W = (e, t, n) => o.smoothstep(n, e, t),
  nt = class {
    scene = new k();
    camera = new x(30, 1, 0.1, 900);
    guide = new Ue();
    igloo;
    squalls = new Ge(this.scene);
    mist = [et(28, 4, 0.5), et(24, 3, 0.45)];
    dome = $e(this.scene);
    materials = [];
    spill = { value: 0 };
    eased = 0;
    air = { value: 0 };
    hand = new pe();
    touch = matchMedia(`(hover: none), (pointer: coarse)`);
    stillFor = 0;
    look = new P();
    previous = new P();
    physical = new P();
    flex = new pe(0,0,0,0);
    kick = new P();
    pressIce(dx,dy) {
      if(this.touch.matches || this.reveal.value<.95 || this.guide.hit(this.physical.x,this.physical.y))return;
      this.kick.x=o.clamp(this.kick.x+dx/18,-1.22,1.22);
      this.kick.y=o.clamp(this.kick.y+dy/18,-1.22,1.22);
    }
    updateIce(dt,q,reduced) {
      const f=this.flex, k=this.kick;
      f.z=q;
      f.w=this.touch.matches ? .57 : 1;
      if(!(f.x || f.y || k.x || k.y))return;
      if(reduced || q>.1 || !this.tracking || this.touch.matches || this.reveal.value<.95){
        f.x=f.y=k.x=k.y=0;
        return;
      }
      // Exact underdamped response. Pointer deltas supply impulse, never lift.
      const decay=Math.exp(-8.7*dt), c=Math.cos(22*dt)*decay, s=Math.sin(22*dt)*decay;
      const x=f.x, y=f.y;
      f.x=o.clamp(x*c+k.x*s,-1,1); f.y=o.clamp(y*c+k.y*s,-1,1);
      k.x=k.x*c-x*s; k.y=k.y*c-y*s;
      if(Math.abs(f.x)+Math.abs(f.y)+Math.abs(k.x)+Math.abs(k.y)<.003)f.x=f.y=k.x=k.y=0;
    }
    brickAt(e, t) {
      return !this.tracking || this.guide.hit(e, t)
        ? (this.notes.clearHover(), -1)
        : this.notes.aim(
            ((1 + e) * innerWidth) / 2,
            ((1 - t) * innerHeight) / 2,
          );
    }
    notes = new We();
    arc = new O(0, 1, 0);
    tracking = !1;
    cameraTarget = new O(0, 1.1, 0);
    reveal = { value: 0 };
    horizon;
    landing = new O();
    wire;
    build = { value: 0 };
    finishIntro() {
      this.build.value = this.reveal.value = 1;
    }
    startTime = 0;
    async init(e, t) {
      let [n, r, i, a, s, c, u, d] = await Promise.all([
          e.geometry(`ground.drc`),
          e.geometry(`mountain.drc`),
          e.geometry(`igloo.drc`),
          e.texture(`igloo/ground_color.ktx2`),
          e.texture(`igloo/ground_sansigloo_color.ktx2`),
          e.texture(`igloo/mountain_color.ktx2`),
          e.texture(`igloo/igloo_color.ktx2`),
          e.texture(`igloo/igloo_exploded_color.ktx2`),
          this.guide.init(this.scene),
        ]),
        f = (e, t, n) => {
          let r = new M({
            uniforms: {
              uHome: this.air,
              uMap: { value: e },
              uNight: { value: 0 },
              uBuild: this.build,
              uFog: { value: t },
              uEdge: this.spill,
              uTime: { value: 0 },
              uGround: { value: n }, uCleanSnow:{value:s},
            },
            vertexShader: Ye,
            fragmentShader: Xe,
          });
          return (this.materials.push(r), r);
        };
      ((this.horizon = rt(this.scene, n, this.build)),
        this.scene.add(new l(n, f(a, 0.25, 1))));
      let p = f(s, 0.55, 1);
      for (let e of [
        { p: [-3.76, -0.58, 12.5], s: [0.6, 0.6, 0.6], r: [-5.1, 0, 0] },
        { p: [-17.63, -0.01, 2], s: [1, 1, 1], r: [2.7, 0.8, 0] },
        { p: [3.12, -0.75, -1.02], s: [1.5, 0.66, 1.5], r: [0, 0, 0] },
        { p: [6, 0.16, 15.78], s: [1, 1, 1], r: [1.1, 0, 7] },
        { p: [16.06, 0.34, 4], s: [1, 1, 1], r: [0, 0, 0] },
      ]) {
        let t = new l(n, p);
        (t.position.fromArray(e.p),
          t.scale.fromArray(e.s),
          t.rotation.set(...e.r.map(o.degToRad)),
          this.scene.add(t));
      }
      let m = f(c, 1.4, 0);
      for (let e of [
        { p: [59.53, -1, -11.84], s: [4, 3.14, 4], r: [4.1, -42.8, 5] },
        { p: [1, -2.21, -23], s: [2, 2, 2], r: [3.5, 30, 0] },
        { p: [75, 0, -90], s: [8, 8, 8], r: [3.2, -16.7, -2.6] },
        { p: [250, 11.33, -133], s: [10, 10, 10], r: [13.2, 20, 5] },
        { p: [-25.22, -1.59, -53.05], s: [2.5, 2.5, 2.5], r: [3.5, 25, 0] },
      ]) {
        let t = new l(r, m);
        (t.position.fromArray(e.p),
          t.scale.fromArray(e.s),
          t.rotation.set(...e.r.map(o.degToRad)),
          this.scene.add(t));
      }
      ((this.igloo = new l(
        i,
        new M({
          uniforms: {
            uHome: this.air,
            uHand: { value: this.hand },
            uSource: { value: this.notes.source },
            uMap: { value: u },
            uExplodedMap: { value: d },
            uNight: this.dome.material.uniforms.uDark,
            uEdge: this.spill,
            uTime: { value: 0 },
            uBuild: this.build,
            uReveal: this.reveal,
            uExplode: { value: 0 },
            uMotion: { value: 1 },
            uBricks: { value: this.notes.offsets },
            uFlex: { value: this.flex },
          },
          vertexShader: Ze,
          fragmentShader: Qe,
        }),
      )),
        (this.igloo.frustumCulled = !1),
        this.scene.add(this.igloo),this.spindrift=makeSpindrift(this.igloo),this.scene.add(this.spindrift),
        (this.wire = new l(
          i,
          new M({
            uniforms: this.igloo.material.uniforms,
            vertexShader: Ze,
            fragmentShader: `uniform float uBuild; varying vec3 vWorld,vIceCoord,vIceNormal;
        void main(){
          float d=length(vIceCoord.xz);
          float t=uBuild*13.-.42*d-.10*(4.-vIceCoord.y)-.36;
          float pen=smoothstep(-.03,.11,t)*(1.-smoothstep(.10,1.86,t));
          float dash=fract(dot(vIceCoord,vec3(2.1,3.4,1.8)));
          float facing=abs(dot(normalize(cameraPosition-vWorld),normalize(vIceNormal)));
          gl_FragColor=vec4(.79,.84,.92,pen*(.035+.085*step(.67,dash))*(.65+.35*facing));
        }`,
            wireframe: !0,
            transparent: !0,
            depthWrite: !1,
          }),
        )),
        this.scene.add(this.wire),
        this.notes.attach(i, t),
        this.mist[0].position.set(-4, 1.3, -8),
        this.mist[1].position.set(10, 0.9, -3),
        (this.mist[1].rotation.y = -0.4),
        this.scene.add(...this.mist),
        this.resize(innerWidth / innerHeight));
    }
    enter(e) {
      ((this.startTime = performance.now() / 1e3),
        (e || location.hash || scrollY > 0) && this.finishIntro());
    }
    update(e, t, n, r, i) {
      let a = +!i;
      (i || n > 0.001) && this.finishIntro();
      let s = (this.build.value = Math.max(
        this.build.value,
        Math.min(1, (e - this.startTime) / 3.12),
      ));
      ((this.reveal.value = o.smootherstep(s, 0.14, 1)),
        this.squalls.update(e, n, s, a),this.spindrift.visible=!!a && n>.07 && n<.954,
        this.mist.forEach((e) => (e.visible = s > 0.65)));
      let c = o.smoothstep(n, 0.08, 0.9);
      const liftProgress=o.clamp(n*1.12,0,1)*a;
      this.updateIce(t,liftProgress,i);
      // Ease into release inside the original glide. Rejoin its exact timing at .46.
      const load=.88*Math.min(.13,liftProgress)*(1-o.smoothstep(liftProgress,.13,.46));
      ((this.dome.material.uniforms.uDark.value = c),
        (this.dome.material.uniforms.uBuild.value = s),
        this.materials.forEach((t) => {
          ((t.uniforms.uTime.value = e * a), (t.uniforms.uNight.value = c));
        }),
        (this.igloo.material.uniforms.uTime.value = e * a),
        (this.igloo.material.uniforms.uMotion.value = a),
        (this.igloo.material.uniforms.uExplode.value =
          liftProgress-load),
        (this.air.value =
          o.smoothstep(s, 0.71, 0.97) * (1 - o.smoothstep(n, 0.24, 0.62))));
      let l = (1 - this.reveal.value) * a,
        u = 1 - o.smoothstep(n, 0.04, 0.84),
        d = this.physical.x * this.camera.aspect + 0.105,
        f = this.physical.y - 0.04,
        p =
          this.tracking &&
          !i &&
          !this.touch.matches &&
          this.camera.aspect > 0.8 &&
          this.reveal.value > 0.97 &&
          !this.guide.hit(this.physical.x, this.physical.y),
        m =
          p &&
          (Math.hypot(d / 0.503, f / 0.454) < 1 ||
            this.brickAt(this.physical.x, this.physical.y) >= 0);
      ((this.eased += (+!!m - this.eased) * (1 - Math.exp(-t * (m ? 5 : 9)))),
        (i || n > 0.38 || this.eased < 0.001) && (this.eased = 0));
      let h = (this.spill.value = this.eased * (1 - o.smoothstep(n, 0, 0.38)));
      (this.camera.position.set(
        -13.25 - n * 2 + r.x * 0.45 * a,
        3.7 - 1.18 * u + l * 16.2 + n * 3 - r.y * 0.25 * a,
        13.25 + n * 3,
      ),
        this.cameraTarget.set(0, 1.1 + u * 0.19 + n * 2.5, 0),
        (this.camera.position.z += l * 4.6),
        this.camera.position.applyAxisAngle(
          this.arc,
          h *
            (0.061 +
              0.073 * o.clamp(r.x * this.camera.aspect + 0.105, -0.45, 0.45)),
        ),
        this.camera.position.multiplyScalar(
          1 +
            h * 0.033 +
            0.061 *
              u *
              (1 - o.smoothstep(n, 0, 0.32)) *
              o.smoothstep(this.camera.aspect, 0.6, 1.35),
        ),
        (this.cameraTarget.y -= h * 0.16));
      let g = 1 - o.smoothstep(this.camera.aspect, 0.48, 0.85);
      this.cameraTarget.z += g * 0.72;
      const lift=a*o.smootherstep(n,.03,.93);
      this.camera.position.x+=lift*6.52;
      this.camera.position.z-=lift*6.28;
      this.camera.position.y-=lift*1.81;
      this.cameraTarget.y+=lift*4.12;
      this.cameraTarget.z-=lift*g*.72;
      (
        this.camera.lookAt(this.cameraTarget),
        this.horizon(s));
      let b =
        o.smoothstep(s, 0.872, 0.986) * (1 - o.smoothstep(n, 0.055, 0.165));
      (this.notes.update(
        this.camera,
        e * a,
        h,
        r.x,
        r.y,
        t,
        b,
        i,
        this.touch.matches || this.camera.aspect <= 0.8,
      ),
        this.hand.set(r.x, r.y, h, this.camera.aspect),
        this.notes.selected < 0 && (this.notes.source.w = -1));
      let x = this.notes.target();
      this.physical.distanceToSquared(this.previous) > 14e-6
        ? (this.previous.copy(this.physical), (this.stillFor = 0))
        : (this.stillFor += t);
      let S =
        p && n < 0.27 && s > 0.94
          ? m
            ? 1
            : 1 - o.smoothstep(this.stillFor, 1.25, 2.3)
          : 0;
      (this.look.copy(this.physical),
        x &&
          this.look.set(
            (x.x * 2) / innerWidth - 1,
            1 - (x.y * 2) / innerHeight,
          ),
        this.guide.update(e, t, n, r, i, this.camera, s, this.look, S),
        this.mist.forEach((t) => (t.material.uniforms.uTime.value = e * a)),
        (this.wire.visible = s < 0.36));
    }
    resize(e) {
      ((this.camera.aspect = e),
        (this.camera.zoom = Math.min(0.97, e * 1.28)),
        this.camera.updateProjectionMatrix());
    }
    dispose() {
      (this.squalls.dispose(),
        this.notes.dispose(),
        this.guide.dispose(),
        tt(this.scene));
    }
  };
function rt(e, t, n) {
  let r = t.getAttribute(`position`),
    i = t.index,
    a = 3207,
    o = () => (a = (Math.imul(a, 1664525) + 1013904223) >>> 0) / 4294967296,
    s = [],
    c = [],
    l = new O(),
    u = new O(),
    d = new Set(),
    f = i?.count ?? r.count;
  for (let e = 0; e < f; e += 3)
    if (!(o() > 0.46))
      for (let t = 0; t < 3; t++) {
        let n = e + t,
          a = e + ((t + 1) % 3),
          f = i ? i.getX(n) : n,
          p = i ? i.getX(a) : a,
          m = Math.min(f, p) * r.count + Math.max(f, p);
        if (d.has(m)) continue;
        (d.add(m), l.fromBufferAttribute(r, f), u.fromBufferAttribute(r, p));
        let h = l.distanceTo(u);
        if (h < 0.26 || h > 2.38 || Math.hypot(l.x, l.z) < 2.74 || o() > 0.72)
          continue;
        let g = o() ** 2,
          _ = o();
        (s.push(l.x, l.y, l.z, u.x, u.y, u.z), c.push(0, g, _, 1, g, _));
      }
  let p = new A();
  (p.setAttribute(`position`, new I(s, 3)), p.setAttribute(`pen`, new I(c, 3)));
  let m = new ue(
    p,
    new M({
      uniforms: { uBuild: n },
      transparent: !0,
      depthWrite: !1,
      vertexShader: `uniform float uBuild; attribute vec3 pen;
      varying vec3 p; varying float r;
      void main(){
        p=pen;
        vec3 v=position;
        r=length(v.xz);
        v.y+=(1.-smoothstep(.17,.72,uBuild))*(.76+.47*sin(v.x*1.61+v.z*.86)+.31*cos(v.z*1.47));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
      }`,
      fragmentShader: `uniform float uBuild;varying vec3 p;varying float r;
      void main(){
        float lead=52.*uBuild-r-1.4-2.8*p.z;
        float pen=lead-p.x*.86;
        float fade=smoothstep(0.,.11,pen)*(1.-smoothstep(.37,.73,uBuild));
        fade*=1.-smoothstep(7.+p.z*5.,18.+p.z*6.,lead);
        float point=1.-smoothstep(.0,.065,min(p.x,1.-p.x));
        float dash=step(.39,fract(p.x*14.+p.z));
        float ink=(.12+.55*p.y)*mix(dash,1.,step(.48,p.z))+.4*point+.62*(1.-smoothstep(.06,.42,pen));
        gl_FragColor=vec4(.93,.975,1.,min(1.,ink*fade));
      }`,
    }),
  );
  return (
    (m.frustumCulled = !1),
    e.add(m),
    (e) => {
      m.visible = e < 0.73;
    }
  );
}
function it(e) {
  let t = e.getObjectByName(`Pipi`);
  if (!t) return;
  let n = t.clone();
  (n.position.setScalar(0),
    n.scale.setScalar(1),
    n.rotation.set(0, 0, 0),
    n.updateMatrixWorld(!0));
  let r = n.getObjectByName(`Head`),
    i = n.getObjectByName(`ArmL`);
  if (!r || !i) return;
  let o = [n, r, i],
    s = [[], [], []];
  if (
    (n.traverse((e) => {
      if (
        !(e instanceof l) ||
        e.material.transparent ||
        !e.geometry.attributes.color
      )
        return;
      let t = e;
      for (; t.parent && !o.includes(t);) t = t.parent;
      let n = o.indexOf(t),
        r = new O().setFromMatrixPosition(t.matrixWorld),
        i = e.geometry
          .clone()
          .applyMatrix4(e.matrixWorld)
          .translate(-r.x, -r.y, -r.z);
      if (e.parent?.name === `Scarf` && e.material.emissive?.r > 0.1) {
        i.computeBoundingBox();
        let e = i.boundingBox.getCenter(new O());
        i.translate(-e.x, -e.y, 0)
          .scale(1.27, 1.27, 1)
          .translate(e.x, e.y, 0.031);
        let t = i.attributes.color;
        for (let e = 0; e < t.count; e++) {
          let n = t.getZ(e) < 0.5;
          t.setXYZ(e, n ? 0.92 : 0.73, n ? 0.43 : 0.76, n ? 0.045 : 0.81);
        }
      }
      s[n].push(i);
    }),
    s.some((e) => !e.length))
  ) {
    s.flat().forEach((e) => e.dispose());
    return;
  }
  let c = new a(),
    u = new De({
      vertexColors: !0,
      roughness: 0.63,
      metalness: 0.04,
      envMapIntensity: 0.68,
    });
  (u.color.setRGB(1.42, 1.36, 1.31),
    (u.onBeforeCompile = (e) => {
      e.fragmentShader = e.fragmentShader.replace(
        `#include <color_fragment>`,
        `#include <color_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.29;`,
      );
    }));
  let d = s.map((e, t) => {
    let n = new l(ce(e), u);
    return (
      n.position.setFromMatrixPosition(o[t].matrixWorld),
      c.add(n),
      e.forEach((e) => e.dispose()),
      n
    );
  });
  return {
    root: c,
    height: new oe().setFromObject(c).getSize(new O()).y,
    update(e, t) {
      let n = t ? 0.73 : (0.5 + 0.5 * Math.cos(1.58 * e)) ** 2;
      ((d[1].rotation.z = -0.025 - 0.19 * n),
        (d[1].rotation.y = -0.13 + 0.11 * n),
        (d[2].rotation.z =
          0.17 + n * (1.77 + (t ? 0 : 0.32 * Math.sin(e * 8)))));
    },
    dispose() {
      (d.forEach((e) => e.geometry.dispose()), u.dispose());
    },
  };
}
var G = Math.PI,
  K = 11258083,
  q = 16758378,
  J = 2443888,
  at = 16774107;
function Y(e, t = 0.68, n = 0.26) {
  let r = [];
  function i(e, n, i = 0, a = 0, o = 0) {
    let s = e,
      c = new E(n).multiplyScalar(t < 0.4 ? 0.49 : 0.83),
      l = s.attributes.position.count,
      u = new Float32Array(l * 3);
    for (let e = 0; e < l; e++) c.toArray(u, e * 3);
    (s.setAttribute(`color`, new j(u, 3)),
      r.push(s.translate(i, a, o)),
      s !== e && e.dispose());
  }
  function a() {
    if(r.some(g=>g.index)&&r.some(g=>!g.index)){
      for(const g of r)if(!g.index){
        const count=g.attributes.position.count, a=count>65535?new Uint32Array(count):new Uint16Array(count);
        for(let k=0;k<count;k++)a[k]=k;
        g.setIndex(new j(a,1));
      }
    }
    let i = ce(r);
    r.forEach((e) => e.dispose());
    let a = new l(
      i,
      new De({
        vertexColors: !0,
        metalness: t,
        roughness: n,
        envMapIntensity: 0.83,
      }),
    );
    return (e.add(a), a);
  }
  return { add: i, finish: a };
}
var X = (e, t) => new ne(e, t, 10, 64),
  Z = (e) => new le(e, 20, 14),
  Q = (e, t, n, r = 0.018) => new me(e, t, n, 2, r);
function ot(e) {
  let t = Y(e);
  t.add(X(0.685, 0.034), K);
  for (let e of [-0.61, 0.61]) t.add(new F(0.073, 0.073, 0.14, 24), q, 0, e);
  t.finish();
  let n = new a();
  e.add(n);
  let r = Y(n);
  (r.add(X(0.555, 0.026), q), r.add(new F(0.034, 0.034, 1.16, 24), K));
  for (let e = 0; e < 3; e++) {
    let t = (2 * G * e) / 3 + 0.27;
    r.add(Z(0.074), at, 0.554 * Math.cos(t), 0.554 * Math.sin(t));
  }
  r.finish();
  let i = Y(n, 0.74, 0.21);
  (i.add(
    new de(
      [
        [0, -0.39],
        [0.062, -0.35],
        [0.082, -0.21],
        [0.19, -0.145],
        [0.37, -0.1],
        [0.4, -0.07],
        [0.4, 0.07],
        [0.37, 0.1],
        [0.19, 0.145],
        [0.082, 0.21],
        [0.062, 0.35],
        [0, 0.39],
      ].map(([e, t]) => new P(e, t)),
      64,
    ),
    K,
  ),
    i.add(new F(0.405, 0.405, 0.088, 64), J));
  for (let e = 0; e < 12; e++) {
    let t = (e * G) / 6;
    i.add(
      new N(e % 3 ? 0.016 : 0.045, 0.064, 0.012).rotateY(t),
      q,
      0.406 * Math.sin(t),
      0,
      0.406 * Math.cos(t),
    );
  }
  for (let e of [-0.154, 0.154]) i.add(X(0.18, 0.019).rotateX(G / 2), q, 0, e);
  let o = i.finish();
  return (t) => {
    (e.rotation.set(
      0.32 + 0.15 * Math.sin(0.7 * t),
      0.42 + 0.16 * Math.cos(0.45 * t),
      -0.48 + 0.09 * Math.sin(0.92 * t),
      `ZXY`,
    ),
      (n.rotation.y = -0.98 + 0.52 * Math.sin(0.76 * t)),
      (o.rotation.y = 2.2 * t));
  };
}
function st(e) {
  let t = [4355489, 12110811, 16776698].map((t, n) => {
      let r = Y(e, 0.3, 0.41);
      (r.add(Q(0.96, 0.91, 0.041, 0.022), t),
        r.add(
          Q(0.26, 0.12, 0.038, 0.015),
          n === 0 ? q : t,
          (n - 1) * 0.3,
          0.467,
          0,
        ),
        r.add(Q(0.16, 0.012, 0.012, 0.004), J, (n - 1) * 0.3, 0.475, 0.023),
        r.add(Q(0.86, 0.79, 0.012, 0.005), at, 0, 0, 0.023));
      let i = 2311013;
      r.add(Q(0.357, 0.044, 0.006, 0.002), i, -0.18, 0.306, 0.039);
      for (let e = 0; e < 6; e++) {
        let t = [0.295, 0.225, 0.34, 0.265, 0.26, 0.185][e];
        r.add(
          new N(t, 0.014, 0.006),
          e === 4 ? 4296641 : 6389396,
          t * 0.5 - 0.355,
          0.197 - e * 0.061,
          0.039,
        );
      }
      if (n === 2) {
        let e = (e, t, n, a, o) => {
          let s = new N(Math.hypot(n - e, a - t), o, 0.013).rotateZ(
            Math.atan2(a - t, n - e),
          );
          r.add(s, i, (e + n) / 2, (t + a) / 2, 0.045);
        };
        (e(0.1, -0.23, 0.175, 0.025, 0.019),
          e(0.175, 0.025, 0.212, 0.25, 0.017));
        for (let [e, t, n] of [
          [0.195, 0.171, 0.25],
          [0.187, 0.08, 1.05],
          [0.166, 0.02, -0.82],
          [0.15, -0.052, 1.08],
          [0.128, -0.122, -0.89],
        ]) {
          let i = 0.103,
            a = e + Math.sin(n) * i,
            o = t + Math.cos(n) * i;
          (r.add(
            Z(0.057).scale(0.71, 1.72, 0.095).rotateZ(-n),
            1988965,
            a,
            o,
            0.044,
          ),
            r.add(
              new N(0.008, 0.162, 0.004).rotateZ(-n),
              10740944,
              a,
              o,
              0.052,
            ));
        }
        r.add(Q(0.61, 0.015, 0.011, 0.004), q, -0.04, -0.299, 0.042);
        for (let e of [-0.392, 0.392])
          for (let t of [-0.356, 0.356]) r.add(Z(0.014), K, e, t, 0.041);
      }
      return r.finish();
    }),
    n = Y(e, 0.74, 0.26);
  (n.add(Q(1.06, 0.27, 0.061, 0.018), J, 0, -0.43, 0.21),
    n.add(Q(1.044, 0.025, 0.014, 0.007), q, 0, -0.31, 0.248),
    n.add(Q(0.31, 0.11, 0.025, 0.01), q, 0, -0.424, 0.247),
    n.add(Q(0.267, 0.068, 0.018, 0.006), 16773848, 0, -0.424, 0.263));
  for (let e = -1; e <= 1; e++)
    n.add(Q(0.052, 0.014, 0.013, 0.005), J, 0.072 * e, -0.424, 0.277);
  for (let e of [-0.463, 0.463]) n.add(Z(0.023), q, e, -0.425, 0.25);
  return (
    n.finish(),
    (n) => {
      e.rotation.set(-0.13, -0.49 + 0.13 * Math.sin(n * 0.48), -0.05, `ZXY`);
      let r = 0.5 - 0.5 * Math.cos(0.83 * n + 0.75);
      t.forEach((e, t) => {
        (e.position.set(
          0.038 * (t - 1),
          0.06 + (2 - t) * (0.055 + 0.045 * r),
          0.129 - (2 - t) * (0.095 + 0.04 * r),
        ),
          (e.rotation.z = (t - 2) * (0.078 + 0.116 * r)),
          (e.rotation.x = (t - 2) * 0.05 * r));
      });
    }
  );
}
function ct(e, t) {
  let n = Y(e, 0.56, 0.29);
  for (let e of [-0.415, 0.415]) {
    for (let t of [-0.055, 0.055]) n.add(Q(1.34, 0.045, 0.085), K, 0, e + t);
    for (let t = -6; t <= 6; t++)
      n.add(new N(0.047, 0.085, 0.08), K, t * 0.106, e);
  }
  for (let e of [-0.645, 0.645]) n.add(Q(0.059, 0.8, 0.082), q, e);
  let r = n.finish(),
    i = r.geometry.attributes.position;
  for (let e = 0; e < i.count; e++) {
    let t = i.getX(e);
    i.setZ(e, i.getZ(e) + 0.44 * t * t - 0.11);
  }
  if ((r.geometry.computeVertexNormals(), t))
    (r.scale.set(0.81, 1.37, 1),
      (r.position.y = 0.02),
      t.root.scale.multiplyScalar(0.85 / t.height),
      t.root.position.set(0.015, -0.467, 0.045),
      e.add(t.root));
  else {
    let t = Y(e);
    (t.add(Q(0.59, 0.29, 0.31, 0.047), J, -0.07, -0.117),
      t.add(new F(0.16, 0.083, 0.18, 32).rotateZ(-G / 2), q, 0.31, -0.116),
      t.add(
        new F(0.138, 0.138, 0.017, 32).rotateZ(-G / 2),
        1124416,
        0.404,
        -0.116,
      ),
      t.add(X(0.117, 0.009).rotateY(G / 2), K, 0.415, -0.116),
      t.add(Z(0.097).scale(0.41, 1, 1), 4294818, 0.412, -0.116),
      t.add(Q(0.48, 0.223, 0.023), 4748957, -0.07, -0.116, 0.16),
      t.add(Q(0.136, 0.041, 0.026), q, -0.152, -0.067, 0.17));
    for (let e = 0; e < 4; e++)
      t.add(Q(0.015, 0.104, 0.015, 0.005), K, 0.016 + e * 0.033, -0.12, 0.18);
    (t.add(Q(0.255, 0.065, 0.17), K, -0.076, -0.29), t.finish());
    let n = [-0.232, 0.094].map((t) => {
      let n = Y(e);
      (n.add(X(0.133, 0.022), at),
        n.add(X(0.133, 0.017), q, 0, 0, -0.096),
        n.add(new F(0.05, 0.05, 0.078, 24).rotateX(G / 2), q));
      for (let e = 0; e < 3; e++)
        n.add(new N(0.265, 0.018, 0.035).rotateZ((e * G) / 3), K);
      let r = n.finish();
      return (r.position.set(t, 0.178, 0.056), r);
    });
    return (t) => {
      (e.rotation.set(0.05, -0.41 + 0.15 * Math.sin(0.64 * t), 0.18),
        n.forEach((e) => (e.rotation.z = -0.9 * t)));
    };
  }
  return (t) => e.rotation.set(0.05, 0.18 + 0.13 * Math.sin(0.64 * t), 0.14);
}
function lt(e) {
  let t = new v({
    color: 15588077,
    metalness: 0.65,
    roughness: 0.2,
    iridescence: 1,
    iridescenceIOR: 1.95,
    iridescenceThicknessRange: [190, 420],
    clearcoat: 0.68,
    clearcoatRoughness: 0.12,
  });
  t.onBeforeCompile = (e) => {
    e.fragmentShader = e.fragmentShader.replace(
      `#include <color_fragment>`,
      `
      #include <color_fragment>
      float mu=abs(dot(normalize(vNormal), normalize(vViewPosition)));
      float phase=7.5*mu+1.8*vViewPosition.y;
      diffuseColor.rgb*=.74+.26*cos(phase+vec3(0.,2.094,4.188));
    `,
    );
  };
  let n = Array.from({ length: 49 }, (e, t) => {
      let n = (G * t) / 48;
      return new P(
        0.399 * Math.sin(n) * (1 + 0.43 * Math.cos(n)) * (1 - (0.34 * n) / G),
        -0.5 * Math.cos(n) + 0.22 * (n / G) ** 8,
      );
    }),
    r = new l(new de(n, 64), t);
  ((r.position.y = 0.062), e.add(r));
  let i = Array.from({ length: 3 }, (t, n) => {
    let r = new l(
      new F(0.55 - 0.069 * n, 0.55 - 0.069 * n, 0.034, 6),
      new v({
        color: [6600894, 12224723, 16691320][n],
        metalness: 0.58,
        roughness: 0.26,
        iridescence: 1,
        iridescenceIOR: 1.7,
        iridescenceThicknessRange: [180, 280 + n * 120],
      }),
    );
    return (e.add(r), r);
  });
  return (
    e.rotation.set(0.18, -0.18, -0.29, `ZXY`),
    (e) => {
      let n = 0.5 + 0.5 * Math.sin(0.89 * e);
      ((r.position.y = 0.074 + 0.059 * n),
        (t.iridescenceThicknessRange[1] = 315 + 135 * n),
        i.forEach((e, t) => {
          ((e.position.y = -0.477 - t * (0.061 + 0.049 * n)),
            (e.rotation.y = 0.23 * t + 0.34 * n));
        }));
    }
  );
}
function ut(e) {
  let t = Y(e, 0.57, 0.29),
    n = (e, t) => new F(e, e, t, 32).rotateZ(-G / 2),
    i = (e, t) => new F(e, e, t, 24).rotateX(G / 2);
  (t.add(Q(0.86, 0.46, 0.48, 0.064), J, -0.09, -0.178),
    t.add(Q(0.77, 0.37, 0.046, 0.021), K, -0.09, -0.178, 0.232),
    t.add(Q(0.699, 0.295, 0.044), 1783378, -0.09, -0.178, 0.248));
  for (let e = 0; e < 6; e++)
    t.add(Q(0.019, 0.179, 0.025, 0.009), K, -0.37 + 0.043 * e, -0.181, 0.272);
  (t.add(i(0.079, 0.048), q, 0.133, -0.18, 0.274),
    t.add(i(0.047, 0.05), J, 0.133, -0.18, 0.285),
    t.add(Q(0.59, 0.08, 0.32), q, -0.09, -0.432),
    t.add(Q(0.76, 0.064, 0.41), J, -0.09, -0.502));
  for (let [e, r, i, a] of [
    [0.37, 0.138, 0.18, K],
    [0.461, 0.152, 0.125, J],
    [0.539, 0.169, 0.06, q],
    [0.566, 0.131, 0.022, 1582129],
  ])
    t.add(n(r, i), a, e, -0.148);
  for (let e of [-0.336, 0.177])
    (t.add(Q(0.062, 0.32, 0.073), K, e, 0.165, -0.073),
      t.add(i(0.045, 0.29), q, e, 0.325, 0.014));
  t.finish();
  let a = [-0.336, 0.177].map((t) => {
      let n = Y(e, 0.63, 0.25),
        a = new ye();
      a.absarc(0, 0, 0.234, 0, G * 2, !1);
      for (let e = 0; e < 5; e++) {
        let t = new c(),
          n = (e * 2 * G) / 5;
        (t.absarc(
          0.135 * Math.cos(n),
          0.135 * Math.sin(n),
          0.059,
          0,
          G * 2,
          !0,
        ),
          a.holes.push(t));
      }
      let o = new r(a, { depth: 0.019, bevelEnabled: !1, curveSegments: 10 });
      (n.add(o.clone(), q, 0, 0, 0.104),
        n.add(o, K, 0, 0, -0.037),
        n.add(i(0.196, 0.091), 1123389, 0, 0, 0.046),
        n.add(X(0.226, 0.011), at, 0, 0, 0.119),
        n.add(i(0.044, 0.036), K, 0, 0, 0.131));
      let s = n.finish();
      return (s.position.set(t, 0.325, 0), s);
    }),
    o = new l(
      Z(0.113).scale(0.41, 1, 1),
      new f({ color: new E(5.2, 2.7, 0.95) }),
    );
  return (
    o.position.set(0.58, -0.148, 0),
    e.add(o),
    (t) => {
      (e.rotation.set(0.07, -0.37 + 0.11 * Math.sin(t * 0.58), 0.18),
        (a[0].rotation.z = -0.63 * t),
        (a[1].rotation.z = -0.78 * t + 0.24),
        o.material.color
          .setRGB(5.2, 2.7, 0.95)
          .multiplyScalar(1 + 0.07 * Math.sin(12 * t)));
    }
  );
}
function dt(e) {
  let t = Y(e, 0.62, 0.24);
  (t.add(X(0.641, 0.021), q),
    t.add(X(0.604, 0.008), K),
    t.add(X(0.677, 0.009), at));
  for (let e = 0; e < 72; e++) {
    let n = (e * G) / 36,
      r = e % 6 ? 0.024 : 0.071;
    t.add(
      new N(e % 6 ? 0.007 : 0.012, r, 0.011).rotateZ(n),
      e % 6 ? K : q,
      -0.626 * Math.sin(n),
      0.626 * Math.cos(n),
      0.018,
    );
  }
  for (let e = 0; e < 4; e++) {
    let n = (e * G) / 2;
    t.add(Z(0.035), at, 0.652 * Math.cos(n), 0.652 * Math.sin(n), 0);
  }
  t.finish();
  let n = new a();
  e.add(n);
  let r = Y(n, 0.49, 0.24);
  (r.add(X(0.46, 0.005), K),
    r.add(X(0.305, 0.004), q),
    r.add(X(0.21, 0.003), K),
    r.finish());
  let i = 4607,
    o = () => (i = (Math.imul(1664525, i) + 1013904223) >>> 0) / 4294967296,
    s = [],
    c = [],
    u = [],
    p = new E(4.1, 1.26, 0.183),
    m = new E(0.54, 1.37, 2.22),
    h = (e, t, n, r) => {
      s.push(e, t, n);
      let i = o() < 0.06 ? p : m;
      c.push(i.r * r, i.g * r, i.b * r);
    };
  for (let e = 0; e < 2800; e++) {
    let t = 0.026 + o() ** 1.31 * 0.522,
      n =
        3.82 * Math.log(0.08 + t) +
        ((e % 3) * 2 * G) / 3 +
        (o() + o() - 1) * (e % 7 ? 0.84 : 2.75);
    h(
      t * Math.cos(n),
      t * Math.sin(n),
      (o() + o() - 1) * 0.096,
      0.052 + o() ** 7 * 0.68,
    );
  }
  let g = new A();
  (g.setAttribute(`position`, new I(s, 3)),
    g.setAttribute(`color`, new I(c, 3)));
  let _ = new d(
    g,
    new _e({
      size: 0.0125,
      vertexColors: !0,
      blending: 2,
      depthWrite: !1,
      toneMapped: !1,
    }),
  );
  ((_.renderOrder = -3), n.add(_));
  for (let e = 0; e < 3; e++) {
    let t = new se(
      Array.from({ length: 52 }, (t, n) => {
        let r = 0.064 + (n / 51) * 0.43,
          i = 3.82 * Math.log(0.08 + r) + (e * 2 * G) / 3;
        return new O(r * Math.cos(i), r * Math.sin(i), 0.018 * Math.cos(i));
      }),
    );
    u.push(new ge(t, 84, 0.003, 4, !1));
  }
  let v = new l(ce(u), new f({ color: new E(0.19, 0.47, 0.88) }));
  (u.forEach((e) => e.dispose()), n.add(v));
  let y = [0.046, 0.24, 0.36, 0.45, 0.466].map((e, t) => {
      let r = new l(
          Z(t ? 0.029 : 0.059),
          new f({ color: t ? p : new E(3.8, 5, 5.3) }),
        ),
        i = [0, 0.09, 1.75, 3.91, 5.47][t];
      return (
        t && r.position.set(e * Math.cos(i), e * Math.sin(i), 0.057),
        n.add(r),
        r
      );
    }),
    b = Y(e, 0.54, 0.23);
  (b.add(X(0.665, 0.008).rotateX(1.14), q), b.add(Z(0.045), q, 0.665, 0, 0));
  let x = b.finish();
  return (t) => {
    ((n.rotation.z = -t * 0.29 + 0.18),
      e.rotation.set(
        0.81 + 0.12 * Math.sin(0.36 * t),
        -0.24 + 0.1 * Math.sin(0.169 * t),
        0.59 + 0.08 * Math.sin(0.35 * t),
        `ZXY`,
      ),
      (x.rotation.z = 0.4 + Math.sin(0.29 * t) * 0.47),
      y.forEach((e, n) =>
        e.scale.setScalar(0.98 + 0.117 * Math.sin(t * 1.23 + 2 * n)),
      ));
  };
}
function ft(e, t) {
  let n = new a();
  n.name = [
    `gyroscope`,
    `version-stack`,
    `film-gate`,
    `nacre`,
    `projector`,
    `atlas`,
  ][e];
  let r = t?.root.position.clone(),
    i = t?.root.scale.clone(),
    o = [ot, st, ct, lt, ut, dt][e](n, t);
  (n.scale.setScalar([0.87, 0.91, t ? 1.01 : 0.86, 0.94, 0.93, 1][e]),
    (n.position.x = e % 2 == 0 ? -0.055 : 0.015));
  let s = (n, r) => {
    (o(r ? 0 : n), e === 2 && t?.update?.(r ? 0 : n, r));
  };
  return (
    s(0, !0),
    {
      root: n,
      update: s,
      dispose() {
        (e === 2 &&
          t &&
          i &&
          (n.remove(t.root),
          t.root.scale.copy(i),
          t.root.position.copy(r),
          t.dispose?.()),
          n.traverse((e) => {
            (e instanceof l || e instanceof d) &&
              (e.geometry.dispose(), e.material.dispose());
          }),
          n.removeFromParent());
      },
    }
  );
}
var pt = `
varying vec3 crystalP;
float grainAt(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float vein(vec2 p) {
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(grainAt(i),grainAt(i+vec2(1.,0.)),f.x),
             mix(grainAt(i+vec2(0.,1.)),grainAt(i+1.),f.x),f.y);
}
`;
function mt(e, n, r, i) {
  let a = new l(
    n,
    new M({
      side: 1,
      blending: 2,
      depthWrite: !1,
      vertexShader: `varying vec3 crystalP;varying vec3 n;
    void main(){crystalP=position;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `${pt}varying vec3 n;
    void main(){
      vec2 p=crystalP.xy+crystalP.z*vec2(.41,-.31);
      float cloud=vein(p*4.)*.65+vein(p*15.)*.35;
      float edge=1.-abs(normalize(n).z);
      float light=(.009+.065*edge+.052*cloud)*(.66+.34*(1.-smoothstep(-.8,.3,crystalP.y)));
      gl_FragColor=vec4(vec3(.62,.82,1.)*light,1.);
    }`,
    }),
  );
  ((a.renderOrder = -5), e.add(a));
  let o = { value: 1 },
    s = { value: new O() };
  ((r.ior = 1.307),
    (r.clearcoat = 0.3),
    (r.clearcoatRoughness = 0.155),
    r.normalScale.setScalar(0.55),
    (r.customProgramCacheKey = () => `crystal-v3`),
    (r.onBeforeCompile = (e) => {
      ((e.uniforms.scan = o),
        (e.uniforms.uContact = s),
        (e.uniforms.uPearl = { value: +(i === 3) }),
        (e.uniforms.isActor = { value: +(i === 2) }),
        (e.uniforms.optic = {
          value: i >= 4 ? 1 : i === 1 ? 0.87 : i === 0 ? 0.3 : 0,
        }),
        (e.vertexShader =
          `varying vec3 crystalP;
` +
          e.vertexShader.replace(
            `#include <begin_vertex>`,
            `#include <begin_vertex>
 crystalP=position;`,
          )));
      let t = Se.transmission_fragment
        .replace(
          `material.thickness = thickness;`,
          `
        material.thickness = thickness * mix(.81,1.39,iceMist) * (1.-.58*clearFace) * (1.-.21*lens);
        material.roughness = mix(material.roughness+.185*iceMist,.026,clearFace);
        material.transmission = mix(material.transmission,.986,max(clearFace,lens*.76));
      `,
        )
        .replace(
          `inverseTransformDirection( normal, viewMatrix )`,
          `inverseTransformDirection( wetNormal, viewMatrix )`,
        );
      e.fragmentShader =
        pt +
        `uniform vec3 uContact;uniform float uPearl,isActor,scan,optic;
` +
        e.fragmentShader.replace(
          `#include <transmission_fragment>`,
          `
        vec2 slab=crystalP.xy+crystalP.z*vec2(.19,-.18);
        float rind=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        float veinField=vein(slab*5.)*.66+vein(slab*18.)*.34;
        float grain=grainAt(floor(slab*167.));
        float lip=smoothstep(.25,1.1,length(crystalP.xy*vec2(1.3,.98)));
        float frost=smoothstep(.29,.90,veinField+lip*.24-.13*crystalP.y+.34*rind);
        float clearFace=isActor*(1.-smoothstep(.25,.54,length(crystalP.xy*vec2(1.,.82)-vec2(.035,.0))));
        clearFace+=optic*.94*(1.-smoothstep(.51,.85,length(crystalP.xy)));
        float iceMist=clamp(.075+.42*frost+.275*lip+.24*rind,0.,1.)*(1.-clearFace);
        // View-space distance from the real surface to the contact ray.
        // Distort only the volume lookup. Ease off on the face and pearl.
        vec2 delta=-vViewPosition.xy-vViewPosition.z*uContact.xy;
        vec2 facet=delta+vec2(veinField-.48,frost-.52)*.068;
        float dist=dot(facet,facet);
        float nacre=uPearl*(1.-smoothstep(.18,.59,length(crystalP.xy*vec2(1.,.76))));
        float shield=1.-.96*clearFace-.79*nacre;
        float lens=uContact.z*shield*(1.-smoothstep(.004,.21,dist));
        vec3 wetNormal=normalize(normal+vec3(facet*.46+vec2(.062,-.034)*(veinField-.5),0.)*lens);
        iceMist*=1.-.76*lens;
        ${t}
        float facetLine=abs(dot(facet,vec2(.82,.572))+.21*dist+.048*(veinField-.5));
        float strip=exp(-facetLine*39.)*(.32+.34*veinField+.23*rind);
        float rimLight=exp(-abs(dist-.084)*79.)*(.03+.23*rind+.15*frost)*smoothstep(-.28,.22,facet.y-facet.x);
        float sparkle=smoothstep(.925,.997,grain)*(.27+.38*rind);
        totalDiffuse+=vec3(.49,.81,1.1)*lens*(.049+strip+rimLight+sparkle);
        totalDiffuse+=vec3(.04,.1,.16)*uContact.z*rind*rind*(.5+.5*frost);

        float fleck=smoothstep(.84,.99,grain);
        float cursor=abs(crystalP.y+crystalP.x*.31+.13*veinField-mix(1.99,-1.99,scan));
        float glint=(1.-smoothstep(.008,.18,cursor))*(.09+.24*fleck+.24*rind);
        totalDiffuse+=vec3(.62,.82,1.)*glint;
        float scatter=.012+.042*frost*frost+fleck*.128;
        totalDiffuse*=1.-.14*iceMist;
        totalDiffuse+=vec3(.63,.81,1.)*iceMist*scatter;
      `,
        );
    }));
  let c = n.attributes.position,
    u = [],
    d = [],
    f = new O(),
    p = new O(),
    m = -1 / 0;
  for (let e = 0; e < c.count; e++) {
    let t = -c.getX(e) - 2.6 * Math.abs(c.getY(e) - 0.49) + 0.25 * c.getZ(e);
    t > m && ((m = t), f.fromBufferAttribute(c, e));
  }
  for (let e of [-1, 1]) {
    let t = e < 0 ? -0.38 : 0.29,
      n = new O(),
      r = -1 / 0;
    for (let i = 0; i < c.count; i++) {
      let a = e * c.getX(i) - 2.4 * Math.abs(c.getY(i) - t) + 0.16 * c.getZ(i);
      a > r && ((r = a), n.fromBufferAttribute(c, i));
    }
    e > 0 && p.copy(n);
    function i(t, r, i, a, o) {
      (u.push(
        n.x + t * e,
        n.y + r * e,
        n.z + 0.02,
        n.x + i * e,
        n.y + a * e,
        n.z + 0.02,
      ),
        d.push(o * 0.8, o * 0.92, o, o * 0.8, o * 0.92, o));
    }
    (i(0, 0, 0.105, 0.061, 0.32),
      i(0.13, 0.076, 0.21, 0.122, 0.39),
      i(0.21, 0.122, 0.152, 0.284, 0.3),
      i(0.14, 0.318, 0.093, 0.45, 0.2),
      i(0.185, 0.122, 0.235, 0.122, 0.95),
      i(0.21, 0.095, 0.21, 0.149, 0.95),
      i(0.085, 0.45, 0.101, 0.45, 0.75),
      i(0.093, 0.45, 0.31, 0.32, 0.24),
      i(0.31, 0.32, 0.21, 0.122, 0.26),
      i(0.31, 0.32, 0.48, 0.57, 0.19),
      i(0.48, 0.57, 0.093, 0.45, 0.16),
      i(0.31, 0.32, 0.5, 0.205, 0.14),
      i(0.3, 0.32, 0.32, 0.32, 1.8),
      i(0.31, 0.31, 0.31, 0.33, 1.8),
      i(0.47, 0.57, 0.49, 0.57, 1.5));
  }
  let h = new A();
  (h.setAttribute(`position`, new I(u, 3)),
    h.setAttribute(`color`, new I(d, 3)));
  let g = new ue(
    h,
    new t({
      vertexColors: !0,
      transparent: !0,
      opacity: 0.46,
      blending: 2,
      depthWrite: !1,
    }),
  );
  return (
    e.add(g),
    {
      anchor: f,
      opposite: p,
      draw(e, t, n) {
        (s.value.set(t.x, t.y, n),
          (o.value = e),
          (g.visible = e > 0.03),
          (g.material.opacity = 0.52 + 0.45 * Math.sin(e * Math.PI) + 0.4 * n),
          h.setDrawRange(
            0,
            2 * Math.ceil((u.length / 6) * Math.min(1, e * 1.72)),
          ));
      },
    }
  );
}
function ht(e) {
  let t = { value: 0 },
    n = { value: 0 },
    r = { value: new O() },
    i = { value: new E() },
    a = [11063023, 10338276, 9557454, 13678573, 15909784, 9549293].map(
      (e) => new E(e),
    ),
    s = { shift: t, age: n, breeze: r, pigment: i },
    c = new l(
      new le(600, 24, 16),
      new M({
        uniforms: s,
        side: 1,
        depthWrite: !1,
        vertexShader: `varying vec3 ray;
   void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
        fragmentShader: `varying vec3 ray;
   uniform float shift,age;
   uniform vec3 breeze,pigment;
   float grain(vec2 p) {
    vec3 q=fract(vec3(p.xyx)*vec3(.1239,.1287,.1365));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
   }
   float field(vec2 p) {
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(grain(i),grain(i+vec2(1,0)),f.x),mix(grain(i+vec2(0,1)),grain(i+1.),f.x),f.y);
   }
   float billow(vec2 p){
    float a=.56,r=0.;
    for(int i=0;i<5;i++){
     r+=a*field(p);p=mat2(1.82,.96,-.96,1.82)*p+vec2(7.1,3.55);a*=.49;
    }
    return r;
   }
   void main(){
    vec2 uv=normalize(ray).xy;
    vec2 p=uv+vec2(.023*shift,.053*shift-.019)+breeze.xy*.5;
    float warp=field(p*3.7+vec2(3.,.042*sin(.086*age)));
    float a=p.y-p.x*.37+.13*warp+.047;
    vec2 curl=vec2(.64*p.x,a*1.29);
    float f=billow(curl*vec2(6.,10.)+warp*2.4);
    float g=billow(vec2(p.x*19.,a*38.)+vec2(2.6*f,.83*f));
    float textureFine=field(p*vec2(173.,340.)-g*.54)*.23;
    float band=abs(a-.17*f-.044*g+.023);
    float veil=exp(-band*(7.1+3.2*g));
    float thin=exp(-86.*abs(a-.16*f-.075*g+.05));
    float pocket=exp(-250.*(band-.014)*(band-.014));
    float mass=pow(f*.46+.44*g+.41*textureFine+.10,3.);
    float r=length(uv*vec2(1.,.93));
    float centre=exp(-r*r*23.);
    float shelf=uv.y+.183;float floorGlow=exp(-shelf*shelf*36.-uv.x*uv.x*8.);
    vec3 base=vec3(.016,.024,.043)+vec3(.021,.037,.06)*warp;
    vec3 haze=vec3(.044,.070,.12)*(.38+.62*f);
    vec3 tint=mix(vec3(.45,.62,.95),pigment,.68);
    vec3 light=base+haze*(.65+1.34*veil);
    light+=mix(vec3(.16,.187,.224),tint*.27,.45)*centre;
    light+=tint*(.44*veil+.21*thin)*mass*(1.25-.75*centre);
    light*=1.-pocket*.41*smoothstep(.49,.82,g);
    light+=vec3(.054,.076,.11)*floorGlow;
    light+=vec3(.095,.147,.210)*exp(-17.*dot(uv-breeze.xy*1.4,uv-breeze.xy*1.4))*breeze.z;
    light+=vec3(.006,.008,.009)*(grain(gl_FragCoord.xy)-.5);
    gl_FragColor=vec4(light,1.);
   }`,
      }),
    );
  c.renderOrder = -20;
  let u = 7486,
    f = () => (u = (Math.imul(1664525, u) + 1013904223) >>> 0) / 4294967296,
    p = [],
    m = [];
  for (let e = 0; e < 7350; e++) {
    let t = e >= 4160,
      n = (f() - 0.5) * 26,
      r = -5 - 11 * f();
    (p.push(
      n,
      t ? 0.37 * n - (f() + f() + f() - 1.5) * 3.25 - 0.23 : (f() - 0.5) * 20,
      r,
    ),
      m.push(f() ** 6, f(), f() * 6.28));
  }
  let h = new A();
  (h.setAttribute(`position`, new I(p, 3)),
    h.setAttribute(`aLight`, new I(m, 3)));
  let g = new d(
    h,
    new M({
      uniforms: s,
      transparent: !0,
      blending: 2,
      depthWrite: !1,
      vertexShader: `attribute vec3 aLight;
   varying vec3 hue;varying float weight;uniform vec3 pigment;uniform float age;
   void main(){
    vec3 q=position;
    q.xy+=vec2(.025*sin(age*.33+aLight.z),.04*cos(age*.16+aLight.z));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
    vec2 p=abs(gl_Position.xy/gl_Position.w);
    float outside=smoothstep(.26,.73,length(p));
    float twinkle=.81+.19*sin(age*(.3+aLight.x)+aLight.z);
    weight=(.075+.64*aLight.x)*(.27+.73*outside)*twinkle;
    vec3 cold=mix(vec3(.80,.92,1.),pigment,.24);
    hue=mix(cold,vec3(1.,.81,.6),smoothstep(.9,.99,aLight.y));
    gl_PointSize=1.46+1.22*aLight.x+smoothstep(-15.,-5.,q.z)*(.14+8.4*aLight.x*aLight.x);
   }`,
      fragmentShader: `varying float weight;varying vec3 hue;
   void main(){
    vec2 v=gl_PointCoord-.5;
    float f=dot(v,v);
    float spot=exp(-f*58.)+.18*exp(-f*13.);
    gl_FragColor=vec4(hue,weight*spot);
   }`,
    }),
  );
  return (
    e.add(c, g),
    (e, s, c, l, u) => {
      let d = o.clamp((e - 0.062) * 5.96, 0, 5),
        f = Math.min(4, Math.floor(d));
      (i.value.copy(a[f]).lerp(a[f + 1], o.smoothstep(d - f, 0, 1)),
        (t.value = e),
        (n.value = s),
        r.value.set(c * 0.017, l * 0.014, u),
        (g.position.y = e * 1.385 - l * 0.15 + 0.042 * Math.sin(s * 0.3)),
        (g.position.x = 0.065 * Math.sin(s * 0.14) - c * 0.23));
    }
  );
}
var gt = class {
    scene = new k();
    camera = new x(38, 1, 0.1, 900);
    groups = [];
    travel = 0;
    approach = 0;
    depart = 0;
    selected = 0;
    rims = [];
    paint;
    probe = new _t();
    inverse = new u();
    resume = -1;
    skyUpdate = ht(this.scene);
    exhibits = [];
    actor;
    environment;
    detail = { value: 0 };
    ice = [];
    configureIce;
    async init(e, t) {
      this.scene.add(new h(15003135, 3883864, 1.42));
      let n = new Te(16774117, 2.42);
      (n.position.set(3, 5, 4), this.scene.add(n));
      let r = new Te(11193343, 2);
      (r.position.set(-4, 0, -2), this.scene.add(r));
      let i = e.environment(t).then((e) => {
          ((this.environment = e), (this.scene.environment = e.texture));
        }),
        o = new Map(),
        s = Promise.all(
          Ae.map(async (t, n) => {
            let [r, i, s] = await Promise.all([
                e.geometry(`cubes/${t.cube}.drc`),
                e.texture(`cubes/${t.cube}_normal.ktx2`, !1),
                e.texture(`cubes/${t.cube}_roughness.ktx2`, !1),
              ]),
              c = o.get(t.cube);
            if (!c) {
              ((c = r.clone()), c.computeBoundingBox());
              let e = c.boundingBox.getCenter(new O()),
                n = c.boundingBox.getSize(new O());
              c.translate(-e.x, -e.y, -e.z);
              let i = 2.65 / Math.max(n.x, n.y, n.z);
              (c.scale(i, i, i), o.set(t.cube, c));
            }
            let u = new v({
              color: 13360103,
              roughness: 0.176,
              metalness: 0.02,
              transmission: 0.92,
              thickness: [1,2,5].includes(n) ? 0.34 : 0.49,
              ior: 1.28,
              envMapIntensity: 1.24,
              normalMap: i,
              normalScale: new P(0.41, 0.41),
              roughnessMap: s,
              attenuationColor: new E(12111839),
              attenuationDistance: 3,
              clearcoat: 0.24,
              clearcoatRoughness: 0.21,
            });
            (this.configureIce?.(u, n),
              (u.userData.baseRoughness = u.roughness),
              (this.ice[n] = u));
            let d = new a(),
              f = new l(c, u);
            ((f.name = `project-${n}`), d.add(f));
            if(n===3)await this.actorReady;
            await new Promise(done=>setTimeout(done,0));
            let p = ft([0,1,3,2,4,5][n], n === 3 ? this.actor : void 0);
            ((this.exhibits[n] = p),
              d.add(p.root),
              (this.rims[n] = mt(d, c, u, [0,1,3,2,4,5][n])),
              (this.groups[n] = d),
              this.scene.add(d));
          }),
        );
      (await Promise.all([i, s]), this.resize(innerWidth / innerHeight));
    }
    setActor(e) {
      e &&
        e !== this.actor &&
        (this.exhibits[3] || this.actor?.dispose?.(),
        (this.actor = e),
        this.exhibits[3] &&
          (this.exhibits[3].dispose(),
          (this.exhibits[3] = ft(2, e)),
          this.groups[3].add(this.exhibits[3].root)));
    }
    setDetail(e, t) {
      ((this.resume =
        !e && !this.paint && this.detail.value > 0 ? this.selected : -1),
        L.to(this.detail, {
          value: +!!e,
          duration: t ? 0 : e ? 0.28 : 0.41,
          ease: `power2.out`,
          overwrite: !0,
        }));
    }
    update(e, t, n, r, i) {
      let a = +!i,
        o = this.travel,
        s = this.probe,
        c =
          Math.abs(o - this.selected) > 0.013 ||
          this.approach > 0.05 ||
          this.depart > 0 ||
          this.detail.value > 0.17;
      (this.camera.position.set(
        r.x * 0.25 * a,
        -r.y * 0.15 * a,
        6.4 - this.detail.value * 0.49,
      ),
        this.camera.lookAt(0, 0, 0),
        this.camera.updateMatrixWorld(),
        s.update(
          t,
          this.camera,
          this.groups[this.selected],
          this.selected,
          i,
          c,
        ));
      let l = Math.max(6.2, 2.5 / this.camera.zoom + 2.38);
      (this.groups.forEach((t, n) => {
        let c = n - o,
          u = this.groups.length,
          d = c - u * Math.round(c / u),
          f = Math.min(1, Math.abs(d) * 1.75 + this.approach);
        t.position.set(
          d * 0.51,
          -d * l - (this.approach * .065) / this.camera.zoom,
          -f * 0.88,
        );
        let p = n === this.selected ? s.strength : 0;
        if (
          (this.rims[n].draw(1 - Math.sqrt(f), s.ray, p),
          t.rotation.set(
            0.08 + Math.sin(e * 0.22) * 0.05 * a,
            ([0,3,4].includes(n) ? -0.25 : 0.19) +
              Math.sin(e * 0.16) * ([1,2,5].includes(n) ? 0.075 : 0.115) * a +
              r.x * 0.095 * a,
            -0.1 + r.y * 0.05 * a,
          ),
          (t.rotation.y += 0.43 * this.approach + 0.53 * d),
          (t.rotation.z += 0.13 * d - 0.1 * this.approach),
          n === this.selected)
        ) {
          let e = n === 3 ? 0.54 : n === 2 ? 0.8 : 1;
          ((t.rotation.y += s.tilt.x * 0.235 * e),
            (t.rotation.x -= s.tilt.y * 0.16 * e),
            (t.rotation.z -= s.tilt.x * 0.039 * e));
        }
        if (
          (t.scale.setScalar((1-.21*this.approach)*(1 + this.detail.value * 0.074 + p * 0.031)),
          this.depart > 0 &&
            ((t.position.y += (this.depart * 4.68) / this.camera.zoom),
            (t.position.z -= this.depart * 0.96),
            (t.rotation.y -= 0.66 * this.depart)),
          (t.visible = Math.abs(d) < 0.97),
          (t.matrixWorldAutoUpdate=t.visible),
          t.visible)
        ) {
          let r = this.exhibits[n];
          if ((r.update(e, i), r.root.name === `atlas`)) {
            let e = this.depart;
            (this.inverse.copy(t.quaternion).invert(),
              r.root.position
                .set(0, (-e * 4.68) / this.camera.zoom, e * 0.96)
                .applyQuaternion(this.inverse)
                .divideScalar(t.scale.x),
              (r.root.position.x += 0.015),
              r.root.scale.setScalar(1 + e * 1.68),
              (r.root.rotation.z += e * 0.58));
          }
        }
        this.ice[n].roughness =
          this.ice[n].userData.baseRoughness + this.detail.value * 0.24;
      }),
        this.skyUpdate(
          n - this.approach * 0.48,
          e * a,
          s.drift.x,
          s.drift.y,
          s.strength,
        ),
        this.paint?.(t, i));
    }
    label(e) {
      let t = this.probe,
        n = t.mount(e),
        r = e.querySelector(`.object-label`),
        i = r.querySelector(`path`),
        a = r.querySelector(`circle`),
        s,
        c = ``,
        l = 0,
        u = -1,
        d = !1,
        f = ``,
        p = this.resume === this.selected;
      this.resume = -1;
      let m = e.querySelectorAll(`.cipher`),
        h = e.querySelector(`.depth-type`),
        g = e.querySelector(`.leader`),
        _ = g.querySelector(`path`),
        v = g.querySelector(`circle`),
        y = new O(),
        b,
        x = ``,
        S = 0,
        C = -1,
        w = 1,
        ee = -1,
        T = new ResizeObserver(() => {
          b = s = void 0;
        });
      (T.observe(e),
        T.observe(r),
        T.observe(e.querySelector(`.project-heading`)));
      let E = o.smoothstep,
        te = (n, o) => {
          let T = this.selected;
          C !== T &&
            ((w = Math.sign(T - this.travel) || 1),
            (S = C < 0 && p ? 1 : 0),
            (C = T),
            (u = -1),
            (d = !1),
            delete e.dataset.inspect,
            (c = f = ``),
            (ee = -1),
            (x = ``));
          let te = Math.abs(T - this.travel),
            ne = Math.max(this.approach * (1 - E(S, 0.1, 0.5)), te);
          S += n;
          let re = o ? 1 : Math.min(1, S / 0.685, 1 - E(ne, 0, 0.6)),
            D = Math.round(re * 40);
          if (D !== ee) {
            ee = D;
            let t = D / 40,
              n = E(t, 0.23, 0.98);
            if (
              (e.style.setProperty(`--labels`, String(E(t, 0, 0.23))),
              e.style.setProperty(`--title`, String(E(t, 0.2, 0.56))),
              e.style.setProperty(`--question`, String(E(t, 0.35, 0.75))),
              (_.style.strokeDashoffset = String(1 - n)),
              (v.style.opacity = String(E(t, 0.84, 1))),
              (h.hidden = o),
              !h.hidden)
            ) {
              let e = Math.min(1, S / 0.75);
              ((h.style.transform =
                `translate3d(0,` +
                (e - 0.45) * -21 * w +
                `vh,0) scale(` +
                (1 + e * 0.23) +
                `)`),
                (h.style.opacity = String(
                  0.16 * E(S, 0, 0.18) * (1 - E(t, 0.4, 1)),
                )));
            }
            m.forEach((e, n) => {
              e.removeAttribute("data-read");
              e.style.opacity=String(E(t,.07,.46));
              e.style.clipPath="inset(0 "+(100*(1-E(t,.05,.58)))+"% 0 0)";
            });
          }
          if (D === 40 && !o) {
            h.hidden && ((h.hidden = !1), (f = ``));
            let e = Math.round(-t.drift.x * 37),
              n = Math.round(t.drift.y * 26),
              r = Math.round(14 + t.strength * 8),
              i = e + `/` + n + `/` + r;
            f !== i &&
              ((f = i),
              (h.style.transform = `translate3d(` + e + `px,` + n + `px,0)`),
              (h.style.opacity = String(r / 100)));
          }
          let O = !o && D === 40 && t.active;
          if (
            (d !== O &&
              ((d = O),
              O ? (e.dataset.inspect = `true`) : delete e.dataset.inspect,
              (u = -1),
              (l = 0)),
            D === 40)
          ) {
            if (o) ((h.hidden = !0), m[1].removeAttribute(`data-read`));
            else if (O) {
              l += n;
              let e = Math.min(6, Math.floor(l * 23));
              if (e !== u) {
                u = e;
                let t = this.exhibits[T].root.name.toUpperCase(),
                  n = t
                    .split(``)
                    .map((n, r) =>
                      r < (t.length * e) / 6 ? n : t[(r * 3 + e) % t.length],
                    );
                m[1].dataset.read = `JT / ` + n.join(``);
              }
            } else
              m[1].hasAttribute(`data-read`) &&
                m[1].removeAttribute(`data-read`);
          }
          if (
            re < 0.22 ||
            (o && x && b) ||
            ((b ??= g.getBoundingClientRect()), !b.width)
          )
            return;
          let ie = this.groups[T];
          (ie.updateMatrixWorld(),
            this.camera.updateMatrixWorld(),
            y
              .copy(this.rims[T].anchor)
              .applyMatrix4(ie.matrixWorld)
              .project(this.camera));
          let ae = Math.round(((1 + y.x) * innerWidth) / 2 - b.left),
            k = Math.round(((1 - y.y) * innerHeight) / 2 - b.top);
          if (!o && t.strength > 0.015) {
            ((s ??= r.getBoundingClientRect()),
              y
                .copy(this.rims[T].opposite)
                .applyMatrix4(ie.matrixWorld)
                .project(this.camera));
            let e = Math.round(((1 + y.x) * innerWidth) / 2 - s.left),
              t = Math.round(((1 - y.y) * innerHeight) / 2 - s.bottom - 6),
              n = e + `,` + t;
            c !== n &&
              (i.setAttribute(
                `d`,
                `M32 0H` + Math.min(-12, e + Math.abs(t)) + `L` + n,
              ),
              a.setAttribute(`cx`, String(e)),
              a.setAttribute(`cy`, String(t)),
              (c = n));
          }
          let oe = ae + `,` + k;
          if (oe === x) return;
          x = oe;
          let se = Math.round(
            Math.max(20, ae - Math.max(36, Math.abs(k) * 1.28)),
          );
          (_.setAttribute(`d`, `M0 0H` + se + `L` + oe),
            v.setAttribute(`cx`, String(ae)),
            v.setAttribute(`cy`, String(k)));
        };
      return (
        (this.paint = te),
        te(0, matchMedia(`(prefers-reduced-motion: reduce)`).matches),
        {
          destroy: () => {
            (n(), T.disconnect(), this.paint === te && (this.paint = void 0));
          },
        }
      );
    }
    resize(e) {
      ((this.camera.aspect = e),
        (this.camera.zoom = Math.min(1, e * 1.4)),
        this.camera.updateProjectionMatrix());
    }
    dispose() {
      (L.killTweensOf(this.detail),
        this.environment?.dispose(),
        this.exhibits[3] || this.actor?.dispose?.(),
        this.exhibits.forEach((e) => e.dispose()),
        tt(this.scene));
    }
  },
  _t = class {
    ray = new P();
    tilt = new P();
    drift = new P();
    active = !1;
    strength = 0;
    pick = new w();
    hits = [];
    pointer = new P();
    mode = `none`;
    selected = -1;
    dirty = !1;
    mounted = !1;
    mount(e) {
      let t = new AbortController(),
        n = { passive: !0, signal: t.signal };
      this.mounted = !0;
      let r = () => {
          this.mode = `none`;
        },
        i = (e) => {
          if (!e.isPrimary || (e.pointerType === `touch` && !e.buttons)) return;
          let t = e.target;
          if (!(t instanceof Element)) return r();
          (this.pointer.set(
            (2 * e.clientX) / innerWidth - 1,
            1 - (2 * e.clientY) / innerHeight,
          ),
            (this.mode = t.closest(`.project-open`)
              ? `button`
              : t.closest(`.project-hit-area,.world canvas`)
                ? `point`
                : `none`),
            (this.dirty = !0));
        };
      return (
        window.addEventListener(`pointermove`, i, n),
        window.addEventListener(`pointerdown`, i, n),
        window.addEventListener(
          `pointerup`,
          (e) => {
            e.pointerType !== `mouse` && r();
          },
          n,
        ),
        window.addEventListener(`pointercancel`, r, n),
        window.addEventListener(
          `pointerout`,
          (e) => {
            e.relatedTarget || r();
          },
          n,
        ),
        window.addEventListener(`blur`, r, n),
        window.addEventListener(`resize`, r, n),
        e.addEventListener(
          `focusin`,
          (e) => {
            e.target instanceof Element &&
              e.target.matches(
                `:is(.project-hit-area,.project-open):focus-visible`,
              ) &&
              ((this.mode = `button`), this.pointer.set(0.38, -0.32));
          },
          n,
        ),
        e.addEventListener(`focusout`, r, n),
        () => {
          (t.abort(), r(), (this.mounted = !1));
        }
      );
    }
    update(e, t, n, r, i, a) {
      if (
        (i || this.selected !== r) &&
        ((this.strength = 0),
        (this.active = !1),
        this.tilt.set(0, 0),
        this.drift.set(0, 0),
        (this.selected = r),
        (this.dirty = !0),
        i)
      )
        return;
      let s = this.mounted ? this.mode : `none`,
        c = s === `button`,
        l = c ? 0.087 : this.pointer.x / t.projectionMatrix.elements[0],
        u = c ? -0.072 : this.pointer.y / t.projectionMatrix.elements[5];
      a || s === `none`
        ? ((this.active = !1), (this.dirty = !0))
        : c
          ? (this.active = !0)
          : this.dirty &&
            ((this.dirty = !1),
            (this.active = !1),
            Math.abs(l) < 0.31 &&
              Math.abs(u) < 0.31 &&
              (this.pick.setFromCamera(this.pointer, t),
              (this.hits.length = 0),
              this.pick.intersectObject(n.children[0], !1, this.hits),
              (this.active = this.hits.length > 0)));
      let d = o.clamp,
        f = (t) => 1 - Math.exp(-e * t);
      if (this.active) {
        let e = this.strength < 0.03 ? 1 : f(27);
        ((this.ray.x += (l - this.ray.x) * e),
          (this.ray.y += (u - this.ray.y) * e));
      }
      ((this.strength +=
        (+!!this.active - this.strength) * f(this.active ? 16 : 8)),
        this.strength < 0.001 && (this.strength = 0));
      let p = f(this.active ? 9 : 6);
      ((this.tilt.x +=
        ((this.active ? d(l * 6.6 + 0.115, -1, 1) : 0) - this.tilt.x) * p),
        (this.tilt.y +=
          ((this.active ? d(u * 6.6, -1, 1) : 0) - this.tilt.y) * p));
      let m = s === `none` ? 0 : 2.2;
      ((this.drift.x += (d(this.pointer.x * m, -1, 1) - this.drift.x) * f(6)),
        (this.drift.y += (d(this.pointer.y * m, -1, 1) - this.drift.y) * f(6)));
    }
  },
  $ = 2 * Math.PI;
function vt(e, t) {
  let n = t * t,
    r = new Float32Array(n * 4),
    i = 13377 + e,
    a = () => (
      (i = (Math.imul(i, 1664525) + 1013904223) >>> 0),
      i / 4294967296
    ),
    o = () => a() + a() + a() - 1.5,
    s = (e, t, n, r, i = 0.006) => [e + o() * i, t + o() * i, n + o() * i, r],
    c = () => (a() < 0.05 ? 2.55 : 0.3 + a() * 0.6),
    l = () => 1.16 + a() * 0.72,
    u = () => (a() < 0.5 ? -1 : 1),
    d = (e, t, n, r, i = 0.006) => s(e * Math.cos(t), e * Math.sin(t), n, r, i);
  function f(e) {
    let t = a(),
      n = a(),
      r = (n - 0.5) * 0.156;
    if (e < 0.087) {
      let e = t * $;
      return d(1.334 + 0.003 * Math.sin(3 * e), e, -0.13, 0.56, 0.005);
    }
    if (e < 0.17) {
      let e = Math.floor(t * 120),
        r = ($ * e) / 120,
        i = e % 30 == 0 ? 0.115 : e % 10 == 0 ? 0.074 : 0.026;
      return d(1.425 - n * i, r, -0.13, e % 10 == 0 ? l() : 0.54, 0.004);
    }
    if (e < 0.235) {
      let e = t * $;
      return d(
        1.26 + 0.13 * Math.sin(e * 2),
        e,
        -0.21 + Math.sin(e) * 0.14,
        0.32,
        0.012,
      );
    }
    if (e < 0.262) {
      let e = Math.PI * 0.25 - 0.012;
      return d(
        1.335 + o() * 0.035,
        e + o() * 0.026,
        -0.11,
        a() < 0.17 ? 2.6 : l(),
        0.016,
      );
    }
    let i = a() < 0.51,
      f = a() < 0.77,
      p = i ? u() * 0.115 : (a() - 0.5) * 0.229,
      m,
      h;
    if (e < 0.463) ((m = -0.16 + p), (h = 0.707 - t * 1.047));
    else if (e < 0.626) {
      let e = t * Math.PI,
        n = 0.36 + p;
      ((m = -0.52 + n * Math.cos(e)), (h = -0.34 - n * Math.sin(e)));
    } else
      e < 0.707
        ? ((m = -0.62 + t * 0.575), (h = 0.603 + p))
        : e < 0.866
          ? ((m = 0.403 + p), (h = 0.704 - 1.506 * t))
          : ((m = 0.025 + t * 0.93), (h = 0.603 + p));
    return s(
      m + 0.085 * h,
      h + 0.03,
      f ? 0.08 : r,
      i ? c() : f ? 0.32 + 0.37 * n : 0.18,
      0.006,
    );
  }
  function p(e) {
    let t = Math.floor(a() * 3),
      n = (e) => (e < 0.08 ? 2.66 : e < 0.25 ? l() : 0.89);
    if (e < 0.12) {
      let e = a() * $,
        t = 0.286 * a() ** 1.75;
      return s(t * Math.cos(e), o() * 0.076, t * Math.sin(e), n(t), 0.022);
    }
    if (e < 0.173) {
      let e = Math.floor(a() * 4),
        t = [0.1, 2.88, 4.28, 5.7][e],
        n = [1.32, 1.08, 1.15, 0.67][e],
        r = a() * $,
        i = a() < 0.19,
        c = i ? 0.069 : 0.029 * a() ** 1.4;
      return s(
        Math.cos(t) * n + Math.cos(r) * c,
        i ? 0 : o() * 0.023,
        Math.sin(t) * n + Math.sin(r) * c,
        i ? 1.25 : a() < 0.07 ? 2.9 : 1.86,
        0.003,
      );
    }
    if (e < 0.212) {
      let e = a() * $,
        t = 1.601 + (a() < 0.82 ? 0.002 : 0.046);
      return s(
        t * Math.cos(e),
        0.05 * Math.cos(e - 0.26),
        t * Math.sin(e),
        a() < 0.018 ? l() : 0.27,
        0.004,
      );
    }
    let r = 0.045 + 1.54 * a() ** 0.84,
      i =
        (t * $) / 3 +
        4.12 * Math.log(r + 0.32) +
        o() * (0.19 + 0.25 / (r + 0.31)),
      c = e > 0.84,
      u = r * (1 + o() * (c ? 0.27 : 0.063)),
      d = i + (c ? o() * 1.42 : 0.17 * Math.sin(r * 16 + t)),
      f = c
        ? 0.065 + a() * 0.29
        : a() < 0.026
          ? 2.57
          : (0.25 + a() * 0.56) * (1 - 0.24 * r);
    return s(
      u * Math.cos(d),
      o() * (c ? 0.27 : 0.06),
      u * Math.sin(d),
      f,
      0.008,
    );
  }
  function m(e) {
    let t = (e, t, n, r = 0, i = 0.005) =>
        s(e, t, 0.115 * e * e + 0.045 * Math.sin(2 * t) + r, n, i),
      n = a(),
      r = a(),
      i = a();
    if (e < 0.314) {
      let e = n * 8.88;
      return e < 2.48
        ? t(-0.945, e - 1.24, c(), r * 0.025)
        : e < 4.37
          ? t(e - 3.425, -1.24, c(), r * 0.025)
          : e < 6.45
            ? t(0.945, e - 5.61, c(), r * 0.025)
            : e < 7.935
              ? t(e - 7.395, 1.24, c(), r * 0.025)
              : t(0.54 + 0.405 * r, 1.24 - 0.4 * r, l(), i * 0.018);
    }
    if (e < 0.415) {
      let e = 0.54 + 0.405 * r,
        o = 0.84 + 0.4 * (1 - r) * i;
      return n < 0.32
        ? t(0.54, 0.84 + 0.4 * r, l(), 0.07)
        : n < 0.64
          ? t(e, 0.84, l(), 0.07)
          : t(e, o, 0.57, 0.06 * a(), 0.008);
    }
    if (e < 0.537) {
      let e = (n - 0.5) * 1.866,
        a = (r - 0.5) * 2.47;
      return e + a < 1.76
        ? t(e, a, 0.04 + i * 0.1, -0.03, 0.003)
        : t(-0.945, a, 0.5, 0.004);
    }
    if (e < 0.607) {
      let e = (n - 0.5) * 1.81,
        a = (r - 0.5) * 2.45;
      return i < 0.44
        ? t(-1.048, a - 0.072, 0.38, -0.12)
        : i < 0.78
          ? t(e - 0.114, -1.318, 0.38, -0.12)
          : t(e - 0.133, 1.16, 0.19, -0.12);
    }
    if (e < 0.703) {
      if (i < 0.56) {
        let e = $ * n;
        return t(
          -0.57 + 0.125 * Math.cos(e),
          0.857 + 0.125 * Math.sin(e),
          l(),
          0.025,
          0.014,
        );
      }
      let e = n * Math.PI;
      return t(
        -0.57 + 0.229 * Math.cos(e),
        0.531 + 0.127 * Math.sin(e),
        l(),
        0.025,
        0.014,
      );
    }
    if (e < 0.785)
      return i < 0.47
        ? t(-0.19 + n * 0.525, 0.858 + 0.037 * r, c(), 0.015)
        : t(-0.19 + n * 0.638, 0.667, 0.69, 0.016, 0.014);
    if (e < 0.817) return t(-0.708, r * 1.17 - 0.962, 0.54, 0.034);
    if (e < 0.842) return t(-0.76 + 1.525 * r, 0.364, 0.55, 0.03);
    let o = Math.floor(n * 3),
      u = 0.135 - 0.429 * o;
    if (i < 0.24) {
      let e = $ * r,
        n = 0.048 * Math.sqrt(a());
      return t(-0.708 + n * Math.cos(e), u + n * Math.sin(e), l(), 0.05);
    }
    return i < 0.63
      ? t(-0.532 + r * [1.14, 0.802, 0.974][o], u, c(), 0.04, 0.024)
      : t(-0.532 + r * [0.73, 1.21, 0.62][o], u - 0.14, 0.46, 0.03, 0.009);
  }
  let h = e === 1 ? f : e === 2 ? p : m;
  for (let e = 0; e < n; e++) {
    let [t, n, i, o] = h(a());
    ((r[e * 4] = t),
      (r[e * 4 + 1] = n + 1.58),
      (r[e * 4 + 2] = i),
      (r[e * 4 + 3] = o));
  }
  let g = new re(r, t, t, ee, b);
  return ((g.needsUpdate = !0), g);
}
function yt(t, n) {
  let r = document.createElement(`canvas`);
  r.width = r.height = 512;
  let i = r.getContext(`2d`);
  i.drawImage(t, 0, 0, 512, 512);
  let a = i.getImageData(0, 0, 512, 512).data,
    s = [];
  for (let e = 0; e < 262144; e++) a[e * 4 + 3] > 155 && s.push(e);
  let c = new Float32Array(n * n * 3),
    l = new Float32Array(n * n * 4),
    u = new E(),
    d = () => o.seededRandom();
  for (let t = 0; t < n * n; t++) {
    let n = s[Math.floor(d() * s.length)],
      r = ((n % 512) + d()) / 512,
      i = (Math.floor(n / 512) + d()) / 512,
      o = (e, t, n, a) =>
        Math.sqrt(Math.max(0, 1 - ((r - e) / n) ** 2 - ((i - t) / a) ** 2)),
      f =
        Math.max(
          0.82 * o(0.51, 0.44, 0.44, 0.3),
          0.47 * o(0.51, 0.79, 0.24, 0.245),
          0.32 * o(0.29, 0.22, 0.13, 0.22),
          0.32 * o(0.7, 0.22, 0.14, 0.21),
        ) +
        0.17 * o(0.58, 0.51, 0.15, 0.115);
    (l.set(
      [
        (r - 0.5) * 3.09,
        1.63 + (0.5 - i) * 3.09 + 0.115 * f,
        f - 0.34 + 0.035 * d(),
        0.9,
      ],
      4 * t,
    ),
      u.setRGB(a[n * 4] / 255, a[n * 4 + 1] / 255, a[n * 4 + 2] / 255, e),
      u.multiplyScalar(1.28).toArray(c, t * 3));
  }
  let f = new re(l, n, n, ee, b);
  return ((f.needsUpdate = !0), { target: f, colors: c });
}
var bt = `
uniform float uDelta;
uniform float uReduced,uStar;
uniform sampler2D uTarget;
void main() {
  vec2 uv=gl_FragCoord.xy/resolution.xy;
  vec4 p=texture2D(texturePosition,uv);
  vec3 velocity=texture2D(textureVelocity,uv).xyz;
  vec4 target=texture2D(uTarget,uv);
  if(uStar>.5 && uReduced>.5) {
    target.y-=1.58;
    target.yz=mat2(.84,.543,-.543,.84)*target.yz;
    target.xy=mat2(.961,.276,-.276,.961)*target.xy;
    target.y+=1.58;
  }
  p.xyz=mix(p.xyz+velocity*uDelta,target.xyz,uReduced);
  p.w=mix(p.w,target.w,uReduced>.5 ? 1. : 1.-exp(-uDelta*14.));
  gl_FragColor=p;
}
`,
  xt = `
uniform float uDelta,uTime,uMorph,uBurst;
uniform float uOrbitFrom,uOrbitTo,uLegend;
mat2 tilt(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 orbit(vec3 p,float amount){
 if(amount<.5)return p;
 p.y-=1.58;
 p.xz=tilt(.236*uTime)*p.xz;
 p.yz=tilt(.57+.09*sin(.32*uTime))*p.yz;
 p.xy=tilt(.27)*p.xy;
 p.y+=1.58;
 return p;
}
uniform sampler2D uTargetA,uTargetB;
uniform vec3 uPointer;
uniform float uPointerActive;
void main() {
  vec2 uv=gl_FragCoord.xy/resolution.xy;
  vec4 p=texture2D(texturePosition,uv);
  vec3 v=texture2D(textureVelocity,uv).xyz;
  vec3 target=mix(orbit(texture2D(uTargetA,uv).xyz,uOrbitFrom),orbit(texture2D(uTargetB,uv).xyz,uOrbitTo),uMorph);
  vec3 noise=vec3(sin(p.y*4.0+uTime*0.7+p.w*9.0),cos(p.z*5.0-uTime*0.6),sin(p.x*3.0+uTime*0.9));
  vec3 force=(target-p.xyz)*105.+noise*mix(.62,.215,uLegend);
  vec3 away=p.xyz-uPointer;
  float d=length(away);
  force+=normalize(away+0.0001)*exp(-d*d*5.8)*mix(84.,47.,uLegend)*uPointerActive;
  force+=vec3(-p.z,(p.y-1.58)*0.23,p.x)*uBurst*36.;
  v=(v+force*uDelta)*exp(-16.35*uDelta);
  gl_FragColor=vec4(v,1.0);
}
`,
  St = class {
    points;
    reflection;
    count;
    compute;
    position;
    velocity;
    targets;
    current = 0;
    morph = { value: 1 };
    burst = { value: 0 };
    disposed = !1;
    static async sampleTargets(e, t) {
      let n = t ? 128 : 256,
        r = yt(e, n),
        i = [r.target];
      for (let e of [1, 2, 3])
        (await new Promise((e) => setTimeout(e, 0)), i.push(vt(e, n)));
      return { targets: i, colors: r.colors };
    }
    constructor(e, t, n) {
      let r = t ? 128 : 256;
      ((this.count = r * r),
        (this.compute = new xe(r, r, e)),
        this.compute.setDataType(i),
        (this.targets = n.targets));
      let a = this.compute.createTexture(),
        o = this.compute.createTexture(),
        s = a.image.data,
        c = this.targets[0].image.data;
      for (let e = 0; e < this.count; e++)
        ((s[e * 4] = c[e * 4] * 1.1),
          (s[e * 4 + 1] = c[e * 4 + 1]),
          (s[e * 4 + 2] = c[e * 4 + 2] * 1.1),
          (s[e * 4 + 3] = c[e * 4 + 3]));
      ((this.position = this.compute.addVariable(`texturePosition`, bt, a)),
        (this.velocity = this.compute.addVariable(`textureVelocity`, xt, o)),
        this.compute.setVariableDependencies(this.position, [
          this.position,
          this.velocity,
        ]),
        this.compute.setVariableDependencies(this.velocity, [
          this.position,
          this.velocity,
        ]),
        Object.assign(this.position.material.uniforms, {
          uDelta: { value: 1 / 60 },
          uReduced: { value: 0 },
          uStar: { value: 0 },
          uTarget: { value: this.targets[0] },
        }),
        Object.assign(this.velocity.material.uniforms, {
          uDelta: { value: 1 / 60 },
          uTime: { value: 0 },
          uMorph: this.morph,
          uBurst: this.burst,
          uOrbitFrom: { value: 0 },
          uOrbitTo: { value: 0 },
          uLegend: { value: 0 },
          uTargetA: { value: this.targets[0] },
          uTargetB: { value: this.targets[0] },
          uPointer: { value: new O(20, 20, 20) },
          uPointerActive: { value: 0 },
        }));
      let l = this.compute.init();
      if (l) throw Error(`Particle simulation: ${l}`);
      let u = new A(),
        f = new Float32Array(this.count * 2),
        p = new Float32Array(this.count);
      for (let e = 0; e < this.count; e++)
        ((f[e * 2] = ((e % r) + 0.5) / r),
          (f[e * 2 + 1] = (Math.floor(e / r) + 0.5) / r),
          (p[e] = Math.random()));
      (u.setAttribute(`position`, new j(new Float32Array(this.count * 3), 3)),
        u.setAttribute(`aLookup`, new j(f, 2)),
        u.setAttribute(`aPortrait`, new j(n.colors, 3)),
        u.setAttribute(`aRandom`, new j(p, 1)),
        (this.points = new d(
          u,
          new M({
            uniforms: {
              uGather: { value: 1 },
              uCoil: { value: 0 },
              uPitch: { value: 0 },
              uCloud: { value: 1 },
              uPortrait: { value: 1 },
              uPositions: { value: null },
              uVelocities: { value: null },
              uSize: { value: t ? 48 : 42 },
              uPixelRatio: { value: e.getPixelRatio() },
              uOpacity: { value: 1 },
            },
            vertexShader: `
        attribute vec3 aPortrait;attribute vec2 aLookup; attribute float aRandom;
        uniform sampler2D uPositions,uVelocities; uniform float uSize,uPixelRatio;
        uniform float uGather,uPitch,uCoil,uCloud;
        varying float warmth,alpha;
        uniform float uPortrait;varying vec3 vColor;varying float vRandom,vSpeed,vLight; varying vec3 vPosition;
        void main(){
          vColor=aPortrait;vec4 pos=texture2D(uPositions,aLookup); vec3 p=pos.xyz; vPosition=p; vLight=pos.w;
          vSpeed=length(texture2D(uVelocities,aLookup).xyz); vRandom=aRandom;
          float pin=step(2.13,pos.w);
          float size=uSize*mix((.48+.78*pin)*(.69+.31*smoothstep(.03,.45,pos.w)),1.,uPortrait);
          warmth=1.;
          alpha=1.;
          #ifdef REFLECTION
            // A sparse mirrored draw shares the live simulation. Only the
            // lower part is caught in the rough ice under the figure.
            if(p.y>1.06 || aRandom>.36){gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;return;}
            alpha=.054*(1.-smoothstep(.23,1.06,p.y));
            p.y=.081-.74*p.y;
            p.x+=.065*sin(76.*p.y+uCoil)+.089*(fract(aRandom*400.)-.5);
            size*=1.27;
          #else
            if(uGather<1.){
              float rank=fract(aRandom*389.72+aLookup.x*7.);
              float lock=smoothstep(rank*.285,.54+rank*.46,uGather);
              float spread=fract(aRandom*45.18+aLookup.y*21.);
              float population=.082+.918*lock;
              if(spread>population){gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;return;}
              float y=aRandom*2.-1.;
              float r=sqrt(max(0.,1.-y*y));
              float theta=aLookup.x*231.8+uCoil*(.4+.85*rank)+3.9*lock;
              float radius=(.09+.63*pow(rank,1.4))*(.54+.46*uCloud);
              radius+=.52*sin(lock*3.14159);
              vec3 seed=radius*vec3(r*cos(theta),y,r*sin(theta));
              seed.y+=.13*sin(3.*theta+seed.z)*r;
              vec3 pos=mix(seed,p-vec3(0.,1.58,0.),lock);
              float tilt=-uPitch*(1.-smoothstep(.42,1.,uGather));
              pos.yz=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*pos.yz;
              p=pos+vec3(0.,1.58,0.);
              warmth=smoothstep(.13,.77,lock);
              size*=mix(.51+.38*rank,1.,lock);
              alpha=uCloud*mix(.56+.41*rank,1.,lock)*(1.-.75*(1.-warmth)*smoothstep(.27,.64,uGather));
            }
          #endif
          vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv;
          gl_PointSize=clamp(size*uPixelRatio*(0.6+aRandom*0.6)/-mv.z,1.0,9.0);
        }
      `,
            fragmentShader: `
        varying float warmth,alpha;
        uniform float uPortrait;varying vec3 vColor;varying float vRandom,vSpeed,vLight; varying vec3 vPosition; uniform float uOpacity;
        void main(){
          vec2 xy=gl_PointCoord*2.0-1.0; float r=dot(xy,xy); if(r>1.0)discard;
          vec3 normal=vec3(xy,sqrt(1.0-r));
          float light=max(0.0,dot(normal,normalize(vec3(-0.6,0.8,1.2))));
          float depth=0.28+vLight*0.72;
          vec3 color=mix(vec3(0.12,0.15,0.20),vec3(0.58,0.65,0.74),light)*depth;
          color*=0.8+vRandom*0.3; color+=vec3(0.19,0.35,0.51)*min(vSpeed,2.0)*0.18;
          color=mix(color,vColor*(.63+.48*light)+vec3(.015,.027,.06)*vRandom,uPortrait);
          // Small grains of cold glass, a few brass filaments and glints.
          float gilded=smoothstep(1.02,1.13,vLight)*(1.-smoothstep(1.97,2.13,vLight));
          float flare=smoothstep(2.17,2.63,vLight);
          float ripple=.78+.22*sin(vPosition.x*2.1+vPosition.y*2.6+vPosition.z*4.);
          vec3 symbol=mix(vec3(.14,.39,.73),vec3(.68,.88,1.15),smoothstep(.13,.87,vLight));
          symbol*=ripple*(.4+.86*light)*(.47+.63*vRandom);
          symbol=mix(symbol,vec3(1.26,.68,.235)*(.66+light)*(.7+vRandom*.67),gilded);
          symbol*=mix(.18,1.,smoothstep(.06,.32,vLight));
          symbol+=flare*vec3(1.1,1.71,2.22)*exp(-5.*r);
          symbol+=vec3(.09,.24,.48)*min(vSpeed,3.5)*.33;
          color=mix(symbol,color,uPortrait);
          float edge=1.-smoothstep(-.30,.10,vPosition.z);
          color+=vec3(.108,.215,.39)*edge*(.37+.63*vRandom);
          vec3 frost=vec3(.38,.70,1.)*(.48+.72*light+vRandom*.81);
          color=mix(frost,color,warmth);
          gl_FragColor=vec4(color,(1.-smoothstep(.61,1.,r))*uOpacity*alpha*mix(smoothstep(.03,.355,vLight)*.65+.24,1.,uPortrait));
        }
      `,
            transparent: !0,
            depthWrite: !0,
          }),
        )),
        (this.points.frustumCulled = !1),
        (this.points.renderOrder = 4));
      let m = this.points.material;
      ((this.reflection = new d(
        u,
        new M({
          defines: { REFLECTION: 1 },
          uniforms: m.uniforms,
          vertexShader: m.vertexShader,
          fragmentShader: m.fragmentShader,
          depthWrite: !1,
          depthTest: !1,
          transparent: !0,
          blending: 2,
        }),
      )),
        (this.reflection.frustumCulled = !1),
        (this.reflection.renderOrder = 2));
    }
    arrive(e, t, n, r) {
      let i = this.points.material.uniforms;
      ((i.uGather.value = o.clamp((e - 0.739) / 0.076, 0, 1)),
        (i.uCloud.value = o.smoothstep(e, 0.657, 0.712)),
        (i.uCoil.value = t * 0.47 + e * 33),
        (i.uPitch.value = n),
        (this.points.visible = i.uCloud.value > 0),
        (this.reflection.visible = r > 0.7),
        this.reflection.rotation.copy(this.points.rotation));
    }
    get simulationMaterials() {
      return [this.position.material, this.velocity.material];
    }
    setShape(e, t) {
      if (e === this.current) return;
      (L.killTweensOf(this.morph), L.killTweensOf(this.burst));
      let n = this.velocity.material.uniforms;
      ((n.uOrbitFrom.value = Number(this.current === 2)),
        (n.uOrbitTo.value = Number(e === 2)),
        (n.uLegend.value = Number(e !== 0)),
        (n.uTargetA.value = this.targets[this.current]),
        (n.uTargetB.value = this.targets[e]),
        (this.position.material.uniforms.uStar.value = Number(e === 2)),
        (this.position.material.uniforms.uTarget.value = this.targets[e]),
        L.to(this.points.material.uniforms.uPortrait, {
          value: +(e === 0),
          duration: t ? 0 : 0.66,
          overwrite: !0,
        }),
        (this.current = e),
        (this.morph.value = +!!t),
        (this.burst.value = +!t),
        L.to(this.morph, {
          value: 1,
          duration: t ? 0 : 0.53,
          ease: `power2.inOut`,
        }),
        L.to(this.burst, {
          value: 0,
          duration: t ? 0 : 0.63,
          ease: `power2.out`,
        }));
    }
    update(e, t, n, r, i) {
      if (this.disposed) return;
      let a = this.velocity.material.uniforms,
        o = this.position.material.uniforms;
      ((a.uTime.value = e),
        (a.uDelta.value = o.uDelta.value = Math.min(t, 1 / 30)),
        (o.uReduced.value = +!!i),
        a.uPointer.value.copy(n),
        (a.uPointerActive.value = r && !i ? 1 : 0),
        this.compute.compute(),
        (this.points.material.uniforms.uPositions.value =
          this.compute.getCurrentRenderTarget(this.position).texture),
        (this.points.material.uniforms.uVelocities.value =
          this.compute.getCurrentRenderTarget(this.velocity).texture));
    }
    dispose() {
      ((this.disposed = !0),
        L.killTweensOf(this.morph),
        L.killTweensOf(this.burst),
        L.killTweensOf(this.points.material.uniforms.uPortrait),
        this.compute.dispose(),
        this.targets.forEach((e) => e.dispose()),
        this.position.material.dispose(),
        this.velocity.material.dispose());
    }
  };
function Ct(e, t) {
  let n = new a(),
    r = {
      surface: { value: t },
      lift: { value: 0 },
      ignition: { value: 0 },
      fade: { value: 1 },
      roll: { value: 0 },
    },
    i = new l(
      e,
      new M({
        uniforms: r,
        transparent: !0,
        side: 2,
        forceSinglePass: !0,
        vertexShader: `
      attribute vec3 centr,rand;
      uniform float lift;
      varying vec2 tex;
      varying vec3 n,eye;
      varying float radius,sector;
      mat2 spin(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
      void main(){
        vec2 dir=normalize(centr.xy);
        vec3 pivot=vec3(dir*.337,.051);
        vec3 q=position-pivot;
        vec3 norm=normal;
        float s=lift*(.43+.69*rand.x);
        mat2 a=spin(s*(rand.y-.43)*1.94),b=spin(s*(rand.z-.5)*2.1);
        q.xz=a*q.xz;norm.xz=a*norm.xz;
        q.yz=b*q.yz;norm.yz=b*norm.yz;
        vec3 v=q+vec3(pivot.xy+dir*(.004+.103*s),.37*s*(rand.z-.49));
        v.z*=.79;norm.z/=.79;
        vec4 mv=modelViewMatrix*vec4(v,1.);
        gl_Position=projectionMatrix*mv;
        n=normalMatrix*norm;eye=-mv.xyz;tex=uv;
        radius=length(position.xy);sector=rand.x;
      }`,
        fragmentShader: `
      uniform sampler2D surface;uniform float ignition,fade,roll;
      varying vec2 tex;varying vec3 n,eye;varying float radius,sector;
      void main(){
        vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
        vec3 V=normalize(eye);
        float edge=pow(1.-abs(dot(V,N)),2.);
        vec3 L=normalize(vec3(-.54,.8,.58));
        float key=max(dot(N,L),0.);
        vec3 stone=texture2D(surface,tex).rgb;
        float vein=dot(stone,vec3(.21,.66,.13));
        vec3 col=stone*vec3(.40,.66,1.02)*(.22+.87*key+.09*sector);
        col+=vec3(.013,.032,.063)*(.55+key);
        col+=vec3(.26,.51,.84)*(edge*.46+pow(max(0.,dot(normalize(V+L),N)),26.)*.29);
        float wall=1.-smoothstep(.28,.335,radius);
        float lip=1.-smoothstep(.282,.294,radius);
        float outer=smoothstep(.393,.401,radius);
        float lamp=ignition*(.75+.25*sin(roll+sector*15.));
        col+=vec3(.29,.55,.93)*((.12+.58*lamp)*wall+.18*outer)*(.38+vein);
        col+=vec3(.54,.78,1.)*(lip*lamp*1.93+edge*.13);
        gl_FragColor=vec4(col,fade);
      }`,
      }),
    );
  ((i.frustumCulled = !1), n.add(i));
  let o = new l(
    new s(1.03, 1.03),
    new M({
      uniforms: r,
      transparent: !0,
      depthWrite: !1,
      blending: 2,
      vertexShader: `varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 q;uniform float ignition,fade,roll;
    void main(){
      float d=length(q);if(d<.108||d>.498)discard;
      vec2 v=q/d;
      float band=abs(d-.277);
      float fan=.67+.15*sin(v.x*71.+v.y*19.+roll)+.18*sin(v.y*47.-v.x*84.);
      float glow=exp(-band*26.)*fan*.51+exp(-band*91.)*.55;
      float ridge=1.-smoothstep(.001,.004,band);
      float f=(glow*.76+ridge*.85)*ignition*fade*smoothstep(.108,.19,d);
      gl_FragColor=vec4(vec3(.43,.70,1.)*f,1.);
    }`,
    }),
  );
  return (
    (o.position.z = 0.067),
    (o.renderOrder = 3),
    n.add(o),
    { group: n, u: r }
  );
}
function wt(e, t) {
  let n = { value: 0 },
    r = new l(
      e,
      new M({
        uniforms: { surface: { value: t }, enter: n },
        transparent: !0,
        vertexShader: `varying vec2 tex;varying vec3 w,n;
      void main(){tex=uv;vec4 world=modelMatrix*vec4(position,1.);w=world.xyz;n=normal;
      gl_Position=projectionMatrix*viewMatrix*world;}`,
        fragmentShader: `uniform sampler2D surface;uniform float enter;varying vec2 tex;varying vec3 w,n;
    ${qe}
    void main(){
      vec2 d=w.xz;float r=length(d);
      float t=dot(texture2D(surface,tex).rgb,vec3(.3,.54,.16));
      float stone=clamp(t*.58+.44,.31,1.08);
      float scuff=noise(d*32.+noise(d*9.)*.81);
      float back=1.-smoothstep(-3.5,2.5,w.z);
      float top=abs(normalize(n).y);
      float rim=pow(1.-top,1.7);
      vec3 col=vec3(.016,.04,.081)*stone*(.55+back*.9+scuff*.26);
      col+=vec3(.035,.066,.11)*(rim*.67+.46*back)*stone;
      float arc=exp(-abs(r-1.07)*33.)+.63*exp(-abs(r-2.59)*27.);
      float fillet=exp(-abs(r-1.08)*122.)+.56*exp(-abs(r-2.59)*94.)+.19*exp(-abs(r-3.13)*62.);
      float shimmer=.42+.58*abs(d.x)/(r+.01);
      col+=vec3(.26,.55,.95)*shimmer*(arc*.22+fillet*.69)*(.56+.44*stone);
      col+=vec3(.08,.17,.32)*exp(-abs(r-1.12)*2.8)*back*(.4+.68*scuff);
      float caustic=exp(-abs(d.x+.21*sin(d.y*2.4)+.13*(scuff-.5))*1.5);
      col+=vec3(.035,.064,.106)*caustic*(.27+.73*back)*top;
      col*=1.-.76*exp(-dot(d,d)*2.2);
      float fall=1.-smoothstep(3.4,5.14,r);
      gl_FragColor=vec4(col,enter*fall);
    }`,
      }),
    );
  return (
    r.scale.setScalar(2.91),
    (r.position.y = -0.167),
    (r.renderOrder = 1),
    { platform: r, enter: n }
  );
}
function Tt() {
  let e = { value: 0 },
    t = { value: 0 },
    n = { value: 0 },
    r = new l(
      new le(410, 28, 18),
      new M({
        uniforms: { focus: e, clock: t, power: n },
        side: 1,
        depthWrite: !1,
        vertexShader: `varying vec3 look,ray;
    void main(){
      ray=position;look=(viewMatrix*vec4(position,0.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
        fragmentShader: `varying vec3 look,ray;uniform float focus,clock,power;
    ${qe}
    void main(){
      vec3 view=normalize(look);
      vec2 q=view.xy;
      vec3 direction=normalize(ray);
      float dust=noise(direction.xy*7.4+direction.z*2.2+vec2(.018*clock,0.));
      float cloud=noise(q*vec2(14.,24.)+dust);
      float r=length(q);
      vec3 col=vec3(.002,.005,.016)+vec3(.004,.011,.03)*dust;
      float pool=exp(-dot(q,q)*11.);
      float bank=q.y+.116+.046*(dust-.5)+.019*(cloud-.5);
      float haze=exp(-bank*bank*87.)*(.42+.6*dust+.21*cloud);
      float height=1.-smoothstep(.03,.36,q.y);
      col+=vec3(.043,.084,.15)*pool*(.59+.47*cloud)*(.56+power);
      col+=focus*vec3(.039,.071,.116)*haze*pool;
      float beam=exp(-pow(abs(q.x*4.85)/(1.2-q.y),3.4));
      col+=vec3(.025,.059,.113)*beam*(.32+.67*dust)*focus*(.78+.44*height);
      vec2 coord=direction.xy/(1.-direction.z)*269.;
      vec2 cell=floor(coord);
      float seed=hash(cell);
      vec2 point=fract(coord)-vec2(.18+.64*seed,.2+.6*fract(seed*107.));
      float star=(1.-smoothstep(.005,.125,length(point)))*step(.919,seed);
      col+=vec3(.48,.75,1.)*star*(.31+.59*fract(seed*42.));
      gl_FragColor=vec4(col,1.);
    }`,
      }),
    );
  return ((r.renderOrder = -30), { sky: r, focus: e, clock: t, power: n });
}
function Et(e) {
  let t = e ? 800 : 1850,
    n = { value: 0 },
    r = { value: 0 },
    i = new A(),
    a = new Float32Array(t * 3),
    o = 737,
    s = () => (o = (Math.imul(o, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let e = 0; e < t; e++) {
    let t = s() * Math.PI * 2,
      n = 1.28 + s() ** 2 * 3.12;
    a.set([n * Math.sin(t), s() * 5, n * Math.cos(t)], 3 * e);
  }
  i.setAttribute(`position`, new j(a, 3));
  let c = new d(
    i,
    new M({
      uniforms: { clock: n, enter: r },
      depthWrite: !1,
      transparent: !0,
      blending: 2,
      vertexShader: `uniform float clock,enter;varying float br;
    void main(){
      vec3 p=position;
      float seed=fract(sin(dot(p,vec3(11.,18.,71.)))*173.);
      p.y=mod(p.y+clock*(.033+.063*seed),5.);
      p.x+=.10*sin(clock*.28+seed*17.+p.y);
      float fade=smoothstep(.05,.74,p.y)*(1.-smoothstep(3.5,5.,p.y));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      br=(.11+seed*seed*.76)*fade*(.69+.31*sin(clock+seed*42.));
      br*=mix(.39,1.,enter)*smoothstep(.18,.90,abs(p.x)+.3*abs(p.y-1.68));
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp((9.+17.*seed)/-mv.z,1.35,4.5);
    }`,
      fragmentShader: `varying float br; void main(){float f=1.-smoothstep(.0,.49,length(gl_PointCoord-.5));
      gl_FragColor=vec4(.46,.78,1.,f*br);}`,
    }),
  );
  return ((c.renderOrder = 5), { flecks: c, clock: n, enter: r });
}
var Dt = class {
  scene = new k();
  camera = new x(35, 1, 0.1, 900);
  sculpture;
  sky = Tt();
  dust;
  floor;
  axis = new a();
  rings = [];
  cursor = new O();
  ray = new w();
  plane = new C(new O(0, 0, 1), 0);
  pointerActive = !1;
  async init(e, t) {
    let n = new Image();
    n.src = `/jiangtao-portfolio/assets/pipi-core.png`;
    let r = innerWidth < 700 || navigator.hardwareConcurrency <= 4,
      i = n.decode().then(() => {
          // Reuse the decoded image. Chrome otherwise refetches the icon on hash changes.
          const icon=document.querySelector('link[rel="icon"]');
          if(icon){
            const tile=document.createElement("canvas");
            tile.width=tile.height=48;
            const ctx=tile.getContext("2d");
            if(ctx){ctx.drawImage(n,0,0,48,48);icon.href=tile.toDataURL();}
          }
          return St.sampleTargets(n,r);
        }),
      [a, o, s, c, l] = await Promise.all([
        e.geometry(`floor.drc`),
        e.texture(`floor_color.ktx2`),
        e.geometry(`shattered_ring2.drc`),
        e.texture(`shattered_ring2_color.ktx2`),
        i,
      ]);
    ((this.floor = wt(a, o)),
      (this.dust = Et(r)),
      this.scene.add(
        this.sky.sky,
        this.axis,
        this.floor.platform,
        this.dust.flecks,
      ));
    for (let e = 0; e < 3; e++) {
      let e = Ct(s, c);
      (this.axis.add(e.group), this.rings.push(e));
    }
    ((this.sculpture = new St(t, r, l)),
      this.scene.add(this.sculpture.points, this.sculpture.reflection),
      this.resize(innerWidth / innerHeight));
  }
  update(e, t, n, r, i) {
    let a = i ? 1 : n,
      s = +!i,
      c = e * s,
      l = W(0.709, 0.817, a),
      u = o.lerp(1.14, 0.149, l),
      d = o.lerp(13.9, 8.93, W(0.599, 0.798, a)),
      f = 1.58;
    (this.camera.position.set(
      r.x * 0.24 * s,
      f + d * Math.sin(u),
      d * Math.cos(u),
    ),
      this.camera.lookAt(0, f, 0),
      this.camera.updateMatrixWorld(),
      (this.axis.position.y = f),
      (this.axis.rotation.x = -u));
    let p = o.clamp(this.camera.aspect / this.camera.zoom, 0.55, 1),
      m = W(0.578, 0.655, a),
      h = 0;
    this.rings.forEach(({ group: e, u: t }, n) => {
      let r = n % 2 ? -1 : 1,
        i = W(0.605 + n * 0.022, 0.661 + n * 0.023, a),
        o = W(0.662 + n * 0.034, 0.717 + n * 0.034, a),
        s = W(0.631 + n * 0.031, 0.666 + n * 0.031, a),
        l = 1 - W(0.21, 0.98, o),
        u = (1 - i) * r;
      if (((e.visible = l > 0.001), !e.visible)) return;
      (e.position.set(
        (0.48 - n * 0.45) * u,
        (-(1 - m) * 4.95) / this.camera.zoom + (n - 1) * 0.62 * u,
        1.45 - 1.52 * n + o * 0.74,
      ),
        e.rotation.set(
          0.62 * u - 0.045 * r,
          0.43 * u + 0.12 * (1 - o) * r,
          r * (0.08 * c + 1.1 * i + 0.61 * o) + n * 2.19,
        ));
      let d = (2.76 - n * 0.65) * (0.85 + 0.15 * m) * (1 + o * 1.23) * p;
      (e.scale.setScalar(d / 0.4),
        (t.lift.value = (1 - i) * 1.19 + o * 0.61),
        (t.fade.value = l),
        (t.ignition.value = s * (1 - W(0.12, 0.91, o))),
        (t.roll.value = c * 0.68 + n),
        (h = Math.max(h, t.ignition.value)));
    });
    let g = W(0.742, 0.807, a);
    ((this.floor.enter.value = g),
      (this.floor.platform.visible = g > 0),
      (this.sky.focus.value = l),
      (this.sky.power.value = h * 0.45),
      (this.dust.enter.value = g),
      (this.sky.clock.value = this.dust.clock.value = c),
      this.ray.setFromCamera(r, this.camera),
      this.ray.ray.intersectPlane(this.plane, this.cursor),
      (this.sculpture.points.rotation.y =
        s * (0.09 * Math.sin(e * 0.48) + r.x * 0.15)),
      this.sculpture.points.worldToLocal(this.cursor),
      this.sculpture.arrive(a, c, u, g),
      this.sculpture.update(
        e,
        t,
        this.cursor,
        this.pointerActive && a >= 0.813,
        i,
      ));
  }
  resize(e) {
    ((this.camera.aspect = e),
      (this.camera.zoom = Math.min(1, e * 1.3)),
      this.camera.updateProjectionMatrix());
  }
  dispose() {
    (this.sculpture?.dispose(), tt(this.scene));
  }
};
(L.registerPlugin(Oe), Oe.clearScrollMemory(`manual`));
var Ot = class {
  options;
  renderer;
  assets;
  hero = new nt();
  gallery = new gt();
  chamber = new Dt();
  worlds = [this.hero, this.gallery, this.chamber];
  targetA;
  targetB;
  composer;
  material;
  postScene = new k();
  postCamera = new n(-1, 1, 1, -1, 0, 1);
  scroll = { value: 0 };
  fraction = 0;


  // The Atlas gallery position is the only orbital stop. The remaining
  // distance is a continuous passage to the centre, then the portrait.
  route(x, inverse=false) {
    if(this.reduced) return x;
    const start=.62, end=3.906, size=8.2;
    const hole=.62+.38*(.006+.419*.75)/.425;
    if(!inverse)x*=size;
    const segment=(u,v,y,z)=>inverse?(u+(v-u)*(x-y)/(z-y))/size:y+(z-y)*(x-u)/(v-u);
    if(x<=(inverse?start:end))return segment(0,end,0,start);
    if(x<=(inverse?hole:5.38))return segment(end,5.38,start,hole);
    return segment(5.38,size,hole,1);
  }

  restoreFrame = 0;
  restorePending = !1;
  stopRestore = () => {
    (cancelAnimationFrame(this.restoreFrame), (this.restorePending = !1));
  };
  settleLayout = () => {
    if (!this.ready || this.disposed) return;
    ((this.restorePending = !0), cancelAnimationFrame(this.restoreFrame));
    let e = this.fraction;
    this.restoreFrame = requestAnimationFrame(() => {
      this.restoreFrame = requestAnimationFrame(() => {
        if (!this.restorePending || this.disposed) return;
        let t = Math.max(
          1,
          document.documentElement.scrollHeight - innerHeight,
        );
        ((this.extent = t),
          Oe.refresh(),
          window.scrollTo({ top: Math.round(e * t), behavior: `instant` }),
          Oe.update());
        let n = this.trigger?.getTween();
        (n && typeof n.progress == `function` && n.progress(1),
          this.scrollTween?.progress(e),
          (this.dirty = !0),
          (this.restorePending = !1));
      });
    });
  };
  observeScroll = () => {
    !this.restorePending &&
      this.extent &&
      this.viewW === innerWidth &&
      this.viewH === innerHeight &&
      Math.abs(
        this.extent - document.documentElement.scrollHeight + innerHeight,
      ) < 2 &&
      (this.fraction = o.clamp(scrollY / this.extent, 0, 1));
  };
  extent = 0;
  viewW = 0;
  viewH = 0;
  galleryPose = -1;
  lastGallery = -1;
  velocity = 0;
  travel = 0;
  skipIntro = () => {
    if (!this.ready) return;
    (this.options.host.classList.remove(`drawing`), this.mobileActive=performance.now(),this.hero.finishIntro());
    let e = this.material.uniforms.uIntro;
    e.value < 1 && (L.killTweensOf(e), (e.value = 1));
  };
  trigger;
  scrollTween;
  pointer = new P();
  pointerTarget = new P();
  reduced;
  ready = !1;
  disposed = !1;
  lastTime = 0;
  frame = 0;
  lastState = ``;
  resizeObserver;
  motionQuery = matchMedia(`(prefers-reduced-motion: reduce)`);
  pixelRatio;
  frameTimes = [];
  // Finale binds input while shaders are still compiling. Block scene gestures
  // until its scroll trigger exists, including touches inside a reading dialog.
  detailOpen = !0;
  idleSince = 0;
  handheld = matchMedia("(pointer:coarse)").matches || innerWidth<700;
  low =
    navigator.hardwareConcurrency <= 4 || (navigator.deviceMemory ?? 8) <= 4;
  lastRender = -1;
  dirty = !0;
  visibility = !0;
  loading;
  constructor(t) {
    ((this.options = t),
      (this.reduced = t.reduced),
      (this.pixelRatio = Math.min(
        devicePixelRatio,
        this.low ? 1 : this.handheld ? 1.28 : 1.3,
        Math.sqrt((this.handheld?58e4:28e5) / (innerWidth * innerHeight)),
      )),
      (this.renderer = new ae({
        antialias: !1,
        powerPreference: this.low ? `low-power` : `default`,
        alpha: !1,
      })),
      this.renderer.setPixelRatio(this.pixelRatio),
      this.renderer.setSize(innerWidth, innerHeight),
      (this.renderer.outputColorSpace = e),
      (this.renderer.toneMapping = 4),
      (this.renderer.toneMappingExposure = 0.95),
      this.renderer.domElement.setAttribute(`aria-hidden`, `true`),
      (this.renderer.domElement.dataset.ready = `false`),
      t.host.append(this.renderer.domElement),
      (this.assets = new Me(this.renderer, t.onProgress)));
    let n = { type: i, depthBuffer: !0, minFilter: p, magFilter: p };
    ((this.targetA = new we(
      innerWidth * this.pixelRatio,
      innerHeight * this.pixelRatio,
      n,
    )),
      (this.targetB = this.targetA.clone()),
      (this.targetA.depthTexture=new OrbitDepth(this.targetA.width,this.targetA.height)),
      (this.material = new M({
        uniforms: {
          uFrom: { value: this.targetA.texture },
          uTo: { value: this.targetB.texture },
          uFrost: { value: null },
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uIntro: { value: 0 },
          uReduced: { value: +!!this.reduced },
          uLutHero: { value: null },
          uLutGallery: { value: null },
          uLutHeroSize: { value: 1 },
          uLutGallerySize: { value: 1 },
          uAspect: { value: 1 },
          uFilm: { value: 0 },
          uIceDepth: { value:this.targetA.depthTexture },
          uOrbit: {value:0},uDolly:{value:1},
          uFromScene: { value: 0 },
          uToScene: { value: 0 },
        },
        vertexShader: Ke,
        fragmentShader: Je,
        depthTest: !1,
        depthWrite: !1,
      })),
      this.postScene.add(new l(new s(2, 2), this.material)),
      (this.composer = new ie(this.renderer)),
      this.composer.addPass(new Ce(this.postScene, this.postCamera)),
      this.low ||
        this.composer.addPass(
          new fe(new P(innerWidth, innerHeight), 0.36, 0.75, 0.83),
        ),
      this.composer.addPass(new D()),
      (this.resizeObserver = new ResizeObserver(() => this.resize())),
      this.resizeObserver.observe(t.host),
      window.addEventListener(`resize`, this.settleLayout),
      window.addEventListener(`pointerdown`, this.skipIntro),
      window.addEventListener(`keydown`, this.skipIntro),
      window.addEventListener(`scroll`, this.skipIntro),
      window.addEventListener(`wheel`, this.stopRestore, { passive: !0 }),
      window.addEventListener(`pointerdown`, this.stopRestore, { passive: !0 }),
      window.addEventListener(`scroll`, this.observeScroll, { passive: !0 }),
      window.addEventListener(`pointermove`, this.onPointerMove, {
        passive: !0,
      }),
      window.addEventListener(`click`, this.onClick),
      window.addEventListener(`pointerup`, this.onPointerUp),
      window.addEventListener(`pointercancel`, this.onPointerUp),
      window.addEventListener(`pointerout`, this.onPointerOut),
      document.addEventListener(`visibilitychange`, this.onVisibility),
      this.motionQuery.addEventListener(`change`, this.onMotionChange),
      this.renderer.domElement.addEventListener(
        `webglcontextlost`,
        this.onContextLost,
      ),
      (this.loading = this.init()));
  }
  prepare(e, t, n = !1) {
    let r = this.renderer.getRenderTarget();
    try {
      this.renderer.setRenderTarget(n ? null : this.targetA);
      let r = this.renderer.info.programs ?? [],
        i = r.length,
        a = this.renderer.compileAsync(e, t),
        o = r.slice(i);
      return a.then(async () => {
        let e = performance.now();
        for (let t of o) {
          if (this.disposed) return;
          (t.usedTimes > 0 && t.getUniforms(),
            performance.now() - e > 5 &&
              (await new Promise((e) => setTimeout(e, 0)),
              (e = performance.now())));
        }
      });
    } finally {
      this.renderer.setRenderTarget(r);
    }
  }
  preparePasses(e, t = !1) {
    let n = new k(),
      r = this.postScene.children[0].geometry;
    for (let t of e) n.add(new l(r, t));
    return this.prepare(n, this.postCamera, t);
  }
  ensureChamber(){
    if(this.chamberLoad)return this.chamberLoad;
    const assets=this.assets.released?(this.accessAssets=new Me(this.renderer,()=>{})):this.assets;
    return this.chamberLoad=this.chamber.init(assets,this.renderer).then(()=>{
      this.accessAssets?.releaseDecoders();
      if(this.disposed)return
      this.renderer.domElement.dataset.particleCount=String(this.chamber.sculpture.count);
      this.dirty=true;
      return Promise.all([this.prepare(this.chamber.scene,this.chamber.camera),
        this.preparePasses(this.chamber.sculpture.simulationMaterials)]);
    });
  }
  async preparePost() {
    let e = [this.material],
      t = [];
    for (let n of this.composer.passes)
      (n instanceof fe &&
        e.push(
          n.materialHighPassFilter,
          ...n.separableBlurMaterials,
          n.compositeMaterial,
          n.blendMaterial,
        ),
        n instanceof D &&
          ((n.material.defines = {
            SRGB_TRANSFER: ``,
            ACES_FILMIC_TONE_MAPPING: ``,
          }),
          t.push(this.preparePasses([n.material], !0))));
    (t.push(this.preparePasses(e)), await Promise.all(t));
  }
  async init() {
    try {
      ((this.hero.notes.redraw = () => {
        this.dirty = !0;
      }),
        (this.hero.notes.onJump = (e) => this.navigate(R[e])));
      let e = this.hero.init(this.assets, this.options.host);
      this.renderer.setRenderTarget(this.targetA);
      this.gallery.actorReady=e.then(()=>{if(!this.disposed && this.hero.guide.neutral)this.gallery.actor=it(this.hero.guide.neutral)});
      let t = this.gallery.init(this.assets, this.renderer);
      this.renderer.setRenderTarget(null);
      const prepareHero=e.then(()=>this.prepare(this.hero.scene,this.hero.camera));
      const prepGallery=Promise.all([e,t]).then(async ()=>{
        if(this.disposed)return;
        await new Promise(done=>setTimeout(done,0));
        if(this.reduced)return this.prepare(this.gallery.scene,this.gallery.camera);
        if(this.disposed)return;
        this.finale=new Finale(this,{Scene:k,Camera:x,Group:OrbitGroup,Mesh:OrbitMesh,Plane:OrbitPlane,Shader:M,Light:OrbitLight,Sun:Te,Box:oe,Vec:O});
        await new Promise(done=>setTimeout(done,0));
        if(!this.disposed)return this.finale.prime();
      });
      let r=[this.preparePost(),prepareHero,prepGallery,this.reduced?this.ensureChamber():null],
        [i, a, o, s] = await Promise.all([
          this.assets.texture(`frost-datatexture.ktx2`, !1, !0),
          this.assets.texture(`igloo/igloo_scene.ktx2`, !1),
          this.assets.texture(`cubes/cube_scene.ktx2`, !1),
          Promise.allSettled(r),
        ]);
      if (this.disposed) return;
      for (let e of s) if (e.status === `rejected`) throw e.reason;
      if(this.reduced)await this.ensureChamber();
      if(this.disposed)return;
      if(!this.chamberLoad||this.chamber.sculpture)this.assets.releaseDecoders();
      ((this.material.uniforms.uFrost.value = i),
        (this.material.uniforms.uLutHero.value = a),
        (this.material.uniforms.uLutGallery.value = o),
        (this.material.uniforms.uLutHeroSize.value = a.image.width),
        (this.material.uniforms.uLutGallerySize.value = o.image.width),
        this.resize(),
        this.preroll(),
        (this.scrollTween = L.to(this.scroll, {
          value: 1,
          ease: `none`,
          scrollTrigger: {
            trigger: this.options.journey,
            start: `top top`,
            end: `bottom bottom`,
            scrub: this.reduced ? !0 : 0.85,
            invalidateOnRefresh: !0,
          },
        })),
        (this.trigger = this.scrollTween.scrollTrigger),
        (this.detailOpen = this.options.isReading()),
        (this.ready = !0),
        (this.renderer.domElement.dataset.ready = `true`),
        (this.renderer.domElement.dataset.particleCount = String(
          this.chamber.sculpture?.count??0,
        )),
        this.observeScroll(),
        this.hero.enter(this.reduced),
        this.finale?.startDemo(),
        this.options.host.classList.toggle(
          `drawing`,
          !this.reduced && !location.hash && scrollY === 0 && !this.detailOpen,
        ),
        this.detailOpen && this.skipIntro(),
        L.to(this.material.uniforms.uIntro, {
          value: 1,
          duration: this.reduced || location.hash || scrollY ? 0 : 0.56,
          ease: `power2.out`,
        }),
        (this.lastTime = performance.now() / 1e3),
        this.renderer.setAnimationLoop(this.render),
        this.options.onReady());
    } catch (e) {
      this.disposed ||
        this.options.onError(e instanceof Error ? e : Error(String(e)));
    }
  }
  syncGuide(n){
    const state=n<.16&&this.hero.guide.near?'near':'away';
    if(this.guideState!==state)this.renderer.domElement.dataset.guide=this.guideState=state;
  }
  preroll(){
    const r=this.renderer;
    r.setRenderTarget(this.targetA);
    this.hero.camera.position.set(-13.25,18.72,17.85);
    this.hero.camera.lookAt(0,1.29,0);
    r.render(this.hero.scene,this.hero.camera);
    r.setRenderTarget(null);
    this.composer.render();
  }
  render = (stamp) => {
    if (!this.ready || this.disposed || !this.visibility) return;
    // Keep the original fade on fast devices. A covered, settled frame needs no redraw.
    if(this.detailOpen && !this.dirty &&
       (this.low || this.constrained || performance.now()*.001-this.idleSince>.30))return;
    if(this.handheld && this.frame>12 && !this.dirty && !this.detailOpen && this.lastRender===this.scroll.value &&
       !this.finale?.flight && performance.now()-this.mobileActive>2700 &&
       (this.scroll.value<.001 || (this.gallery.selected!==5 && this.scroll.value<.44)) &&
       performance.now()/1000-this.lastTime<.031)return;
    if(this.frame<3 || this.dirty || this.lastRender!==this.scroll.value || !this.hero || this.hero.build.value<.999)this.mobileActive=performance.now();
    let e = performance.now() / 1e3;
    if (
      (this.detailOpen &&
        e - this.idleSince > 0.30 &&
        !this.dirty &&
        this.lastRender === this.scroll.value) ||
      (this.reduced &&
        this.lastRender === this.scroll.value &&
        !this.dirty &&
        this.frame > 2) ||
      (!this.dirty &&
        !this.reduced &&
        (stamp-this.lastStamp)/1000 < (this.low || (this.frame>12 && !this.finale?.flight && !this.finale?.onStage &&
          this.velocity===0 && this.lastRender===this.scroll.value && this.hero.build.value>=.999 &&
          performance.now()-this.mobileActive>2300) ? 1/65 : this.handheld ? 1/125 : 1/180))
    )
      return;
    if(!this.detailOpen && !this.reduced && this.frame>12)this.tuneMotion(stamp);
    this.lastStamp=stamp;
    ((this.dirty = !1), (this.lastRender = this.scroll.value));
    let t = Math.min(e - this.lastTime, 0.05);
    ((this.lastTime = e),
      this.pointer.lerp(this.pointerTarget, 1 - Math.exp(-t * 8)));
    let n = ke(this.route(this.scroll.value)),
      r = je(this.route(this.scroll.value));
    if (
      (n >= 0.16 && !this.leftHero && (this.hero.guide.leave(), this.hero.notes.hide()),
      this.leftHero=n>=.16,
      this.reduced || this.galleryPose < 0 || n < 0.222 || n > 0.58)
    )
      ((this.travel = r), (this.velocity = 0));
    else {
      let e = this.travel - r,
        n = Math.exp(-11 * t),
        i = (this.velocity + 11 * e) * t;
      ((this.travel = r + (e + i) * n),
        (this.velocity = (this.velocity - 11 * i) * n),
        Math.abs(this.travel - r) < 65e-5 &&
          Math.abs(this.velocity) < 0.01 &&
          ((this.travel = r), (this.velocity = 0)));
    }
    let i = R.length - 1,
      a =
        this.travel < 0
          ? i * W(0, 1, -this.travel)
          : this.travel > i
            ? i * (1 - W(0, 1, this.travel - i))
            : this.travel,
      s = Math.min(i - 1, Math.floor(a));
    ((this.galleryPose = o.lerp(R[s], R[s + 1], a - s)),
      (this.gallery.travel = this.travel),
      (this.gallery.approach = this.reduced ? 0 : 1 - W(0.158, 0.24, n)),
      (this.gallery.selected = r),
      (this.gallery.depart = 0),
      this.lastGallery !== this.galleryPose &&
        ((this.renderer.domElement.dataset.dock = this.galleryPose.toFixed(4)),
        (this.lastGallery = this.galleryPose)));
    let c = 0,
      l = 0,
      u = 0;
    n < 0.161
      ? (c = l = 0)
      : n < 0.229
        ? ((c = 0), (l = 1), (u = W(0.161, 0.229, n)))
        : n < (this.reduced ? 0.61 : 0.581)
          ? (c = l = 1)
          : !this.reduced && n < 0.637
            ? ((c = 1), (l = 2), (u = W(0.581, 0.637, n)))
            : (c = l = 2);
    if(!this.reduced && n>.58 && !this.finale)this.finale=new Finale(this,{Scene:k,Camera:x,Group:OrbitGroup,Mesh:OrbitMesh,Plane:OrbitPlane,Shader:M,Light:OrbitLight,Sun:Te,Box:oe,Vec:O});
    const ending=this.finale?.frame(n,t,this.reduced);
    const segment=this.finale?.p;
    this.material.uniforms.uOrbit.value=ending?W(4.55,4.99,this.travel)*(1-W(.20,.64,segment)):0;
    if(ending && segment<.792){
      c=1;l=segment>.752?2:1;u=W(.752,.792,segment);
    }
    if(ending && this.finale.p>.923){
      l=0;
      u=W(.923,.943,this.finale.p);
    }
    let d = [
        Math.min(1, n / 0.24),
        o.clamp((ke(this.galleryPose) - 0.24) / 0.34, 0, 1),
        n,
      ],
      f = (n, r) => {
        if(n===1 && ending){
          const gallery=this.gallery;
          gallery.update(e,t,d[1],this.finale.heldPointer??this.pointer,false);
          this.finale.draw(r,e,t,true);
          this.finale.mech.update(this.finale,t);
          this.material.uniforms.uDolly.value=Math.max(1,gallery.camera.position.z/6.4);
          this.renderer.setRenderTarget(r);
          return this.renderer.render(gallery.scene,gallery.camera);
        }
        if(n===0 && ending)return this.finale.portrait(r,e,t);if(n===2 && ending)return this.finale.draw(r,e,t);let i = n===2&&!this.chamber.sculpture?this.gallery:this.worlds[n];
        (i.update(e, t, d[n], this.pointer, this.reduced),
          this.renderer.setRenderTarget(r),
          this.renderer.render(i.scene, i.camera));
      };
    (f(c, this.targetA),
      l !== c && f(l, this.targetB),
      (this.material.uniforms.uFilm.value=this.reduced?0:W(.492,.537,n)*(1-W(.59,.637,n))),
      (this.material.uniforms.uProgress.value = u),
      (this.material.uniforms.uFromScene.value = c),
      (this.material.uniforms.uToScene.value = l),
      (this.material.uniforms.uTime.value = this.reduced ? 0 : e),
      this.options.host.classList.toggle(`twilight`, n > 0.088 && !(ending&&this.finale.p>.991)),
      this.syncGuide(n));
    let p =
      n < 0.08 && !this.detailOpen
        ? this.hero.brickAt(this.hero.physical.x, this.hero.physical.y)
        : -1;
    (this.hero.notes.highlight(p),
      (this.renderer.domElement.style.cursor =
        (n < 0.16 && this.hero.guide.near) || p >= 0 ? `pointer` : ``),
      this.renderer.setRenderTarget(null),
      this.composer.render());
    const liftStage=n>.032 && n<.224;
    if(liftStage!==this.lifting){
      this.lifting=liftStage;document.body.classList.toggle('lift-stage',liftStage)
    }
    let m = {
        chapter:
          n < 0.2 || (ending && this.finale.p>.991)
            ? `igloo`
            : n < (this.reduced ? 0.61 : 0.625)
              ? `portfolio`
              : `connect`,
        project: r,
        progress: n,
        transition:
          (n > 0.15 && n < 0.223) || (!this.reduced && n > 0.575 && n < 0.813),
      },
      h = `${m.chapter}:${m.project}:${m.transition}`;
    if (
      (h !== this.lastState && ((this.lastState = h), this.options.onState(m)),
      this.frame++ % 8 == 0 || this.reduced)
    ) {
      if (n < 0.16) {
        let e = this.hero.guide.screen;
        this.renderer.domElement.dataset.guideCenter =
          Math.round(((1 + e.x) * innerWidth) / 2) +
          `,` +
          Math.round(((1 - e.y) * innerHeight) / 2);
      }
      ((this.renderer.domElement.dataset.chapter = m.chapter),
        (this.renderer.domElement.dataset.progress = n.toFixed(3)));
    }
  };
  tuneMotion(stamp) {
    const moving=!!this.finale?.flight || this.lastRender!==this.scroll.value || Math.abs(this.velocity)>.01;
    const gap=stamp-this.lastStamp;
    if(moving)this.lastMotion=stamp;
    // Measure rendered frames, including flights, but ignore warm-up, idle throttling and tab resumes.
    if((moving || this.finale?.onStage) && gap>0 && gap<250){
      this.frameTimes.push(gap);
      if(this.frameTimes.length===12){
        const slow=this.frameTimes.filter(t=>t>32).length;
        if(slow>=7)this.constrained=true;
        else if(slow<=1)this.constrained=false;
        this.frameTimes.length=0;
      }
    }else this.frameTimes.length=0;
    const resting=stamp-(this.lastMotion??-Infinity)>650;
    const cap=Math.min(devicePixelRatio,this.low?1:this.handheld?1.28:1.3,
      Math.sqrt((this.handheld?58e4:28e5)/(this.viewW*this.viewH)));
    const ratio=this.constrained && !resting?Math.min(1,cap):cap;
    // Never resize after drawing. Resize and repaint in the same frame, with hysteresis.
    if(Math.abs(ratio-this.pixelRatio)>.01 && (resting || stamp-(this.qualityAt??-Infinity)>1000)){
      this.pixelRatio=ratio;
      this.qualityAt=stamp;
      this.resize();
    }
  }
  stepGallery(e) {
    if (!this.ready || this.detailOpen || this.disposed) return;
    if(this.finale)this.finale.flight=null;
    let t = R.length,
      n = (je(this.route(this.scroll.value)) + e + t) % t,
      r = R[n];
    (e > 0 && n === 0 && this.travel > t - 1.5 && (this.travel -= t),
      e < 0 && n === t - 1 && this.travel < 0.5 && (this.travel += t),
      this.stopRestore(),
      window.scrollTo({
        top: Math.round(this.route(r,true) * (this.options.journey.offsetHeight - innerHeight)),
        behavior: `instant`,
      }),
      this.observeScroll(),
      Oe.update());
    let i = this.trigger?.getTween();
    (i && typeof i.progress == `function` && i.progress(1),
      this.scrollTween?.progress(this.route(r,true)),
      (this.dirty = !0));
  }
  navigate(e) {
    if(this.finale && !this.reduced && (this.route(this.scroll.value)<.20 || e===0) && e<=.59){
      this.skipIntro();this.finale.glide(this.route(e,true),Math.sign(e-this.route(this.scroll.value)),true);return;
    }
    if(this.finale)this.finale.flight=null;
    this.stopRestore();
    let t = this.options.journey.offsetHeight - innerHeight;
    window.scrollTo({
      top: t * this.route(e,true),
      behavior: this.reduced ? `instant` : `smooth`,
    });
  }
  setShape(e) {
    ((this.dirty = !0), this.chamber.sculpture?.setShape(e, this.reduced));
  }
  setDetail(e) {
    if(this.finale){
      this.finale.lastTick=null;
      if(e){
        this.finale.cancel();
        if(this.finale.flight)this.finale.jump(this.finale.flight.to);
      }
    }
    if(!e && this.finale?.returnTo){
      const button=this.finale.returnTo;
      this.finale.returnTo=null;
      requestAnimationFrame(()=>{if(!this.detailOpen)button.focus({preventScroll:true})});
    }
    ((this.dirty = !0),
      (this.idleSince = performance.now() / 1e3),
      (this.chamber.pointerActive = !1),
      (this.detailOpen = e),
      this.gallery.setDetail(e, this.reduced));
  }
  onPointerMove = (e) => {
    if (!this.detailOpen && e.isPrimary) {
      this.mobileActive=performance.now();
      if (
        ((this.hero.tracking =
          e.pointerType !== `touch` && e.target === this.renderer.domElement),
        this.reduced)
      ) {
        if (ke(this.route(this.scroll.value)) < 0.08) {
          this.hero.physical.set(
            (e.clientX / innerWidth) * 2 - 1,
            1 - (e.clientY / innerHeight) * 2,
          );
          let t = this.hero.brickAt(this.hero.physical.x, this.hero.physical.y);
          t !== this.hero.notes.selected &&
            (this.hero.notes.highlight(t), (this.dirty = !0));
        }
      } else
        (this.ready && this.hero.tracking && !this.scroll.value && e.pointerType==='mouse' &&
          this.hero.pressIce(e.clientX-(this.pointerTarget.x+1)*innerWidth*.5,
            (1-this.pointerTarget.y)*innerHeight*.5-e.clientY),
          this.pointerTarget.set(
          (e.clientX / innerWidth) * 2 - 1,
          1 - (e.clientY / innerHeight) * 2,
        ),
          this.hero.physical.copy(this.pointerTarget),
          (this.chamber.pointerActive =
            e.pointerType !== `touch` || e.buttons > 0));
    }
  };
  label(e) {
    return this.gallery.label(e);
  }
  greet() {
    (this.skipIntro(), this.hero.guide.greet());
  }
  onClick = (e) => {
    if (
      ke(this.route(this.scroll.value)) > 0.16 ||
      this.detailOpen ||
      e.target !== this.renderer.domElement
    )
      return;
    let t = (e.clientX / innerWidth) * 2 - 1,
      n = 1 - (e.clientY / innerHeight) * 2;
    if (this.hero.guide.hit(t, n)) {
      this.greet();
      return;
    }
    if (ke(this.route(this.scroll.value)) >= 0.08 || !e.detail || e.button !== 0) return;
    let r = this.hero.tracking
      ? this.hero.notes.aim(e.clientX, e.clientY)
      : this.hero.notes.hit(e.clientX, e.clientY);
    r >= 0 && this.navigate(R[r]);
  };
  onPointerUp = (e) => {
    e.pointerType !== `mouse` &&
      ((this.hero.tracking = !1),
      this.pointerTarget.set(0, 0),
      (this.chamber.pointerActive = !1));
  };
  onPointerOut = (e) => {
    e.relatedTarget ||
      ((this.dirty = !0),
      this.hero.notes.clearHover(),
      (this.hero.tracking = !1),
      this.pointerTarget.set(0, 0),
      (this.chamber.pointerActive = !1));
  };
  onVisibility = () => {
    ((this.visibility = !document.hidden),
      (this.dirty = !0),
      (this.lastTime = performance.now() / 1e3),
      this.ready &&
        !this.disposed &&
        this.renderer.setAnimationLoop(this.visibility ? this.render : null));
  };
  onMotionChange = (e) => {
    if(e.matches && this.finale){
      this.finale.flight=null;
      this.finale.cancel();
    }
    if(e.matches && !this.chamber.sculpture)this.ensureChamber().catch(this.options.onError);
    (e.matches && this.skipIntro(),
      (this.dirty = !0),
      (this.reduced = e.matches),
      this.pointerTarget.set(0, 0),
      (this.material.uniforms.uReduced.value = +!!this.reduced));
    let t = this.trigger?.getTween();
    t && typeof t.duration == `function` && t.duration(this.reduced ? 0 : 0.85);
  };
  onContextLost = (e) => {
    (e.preventDefault(),
      this.options.onError(
        Error(
          `The graphics connection was interrupted. Reload to return to the experience.`,
        ),
      ));
  };
  resize() {
    if (this.disposed) return;
    this.dirty = !0;
    let e = this.options.host.clientWidth || innerWidth,
      t = this.options.host.clientHeight || innerHeight;
    if(this.viewW===e&&this.viewH===t&&this.lastDpr===this.pixelRatio&&this.screenDpr===devicePixelRatio&&this.ready)return;
    if(this.viewW!==e||this.viewH!==t||this.screenDpr!==devicePixelRatio){
      this.screenDpr=devicePixelRatio;
      this.pixelRatio=Math.min(devicePixelRatio,this.low?1:this.handheld?1.28:1.3,
        Math.sqrt((this.handheld?58e4:28e5)/(e*t)));
    }
    this.lastDpr=this.pixelRatio;
    this.material.uniforms.uAspect.value = e / t;
    let n = Math.max(1, this.options.journey.offsetHeight - innerHeight),
      r =
        this.extent > 0 &&
        (e !== this.viewW || t !== this.viewH) &&
        Math.abs(n - this.extent) > 1;
    ((this.extent = n),
      (this.viewW = e),
      (this.viewH = t),
      r && this.settleLayout(),
      this.ready || this.observeScroll(),
      this.renderer.setPixelRatio(this.pixelRatio),
      this.renderer.setSize(e, t),
      this.targetA.setSize(e * this.pixelRatio, t * this.pixelRatio),
      this.targetB.setSize(e * this.pixelRatio, t * this.pixelRatio),
      this.composer.setPixelRatio(this.pixelRatio),
      this.composer.setSize(e, t),
      this.worlds.forEach((n) => n.resize(e / t)));
  }
  dispose() {
    this.disposed ||
      ((this.disposed = !0),
      this.options.host.classList.remove(`drawing`),
      this.finale?.dispose(),this.renderer.setAnimationLoop(null),
      this.scrollTween?.kill(),
      this.trigger?.kill(),
      L.killTweensOf(this.material.uniforms.uIntro),
      this.resizeObserver.disconnect(),
      this.stopRestore(),
      window.removeEventListener(`resize`, this.settleLayout),
      window.removeEventListener(`pointerdown`, this.skipIntro),
      window.removeEventListener(`keydown`, this.skipIntro),
      window.removeEventListener(`scroll`, this.skipIntro),
      window.removeEventListener(`wheel`, this.stopRestore),
      window.removeEventListener(`pointerdown`, this.stopRestore),
      window.removeEventListener(`scroll`, this.observeScroll),
      window.removeEventListener(`click`, this.onClick),
      window.removeEventListener(`pointerup`, this.onPointerUp),
      window.removeEventListener(`pointercancel`, this.onPointerUp),
      window.removeEventListener(`pointermove`, this.onPointerMove),
      window.removeEventListener(`pointerout`, this.onPointerOut),
      document.removeEventListener(`visibilitychange`, this.onVisibility),
      this.motionQuery.removeEventListener(`change`, this.onMotionChange),
      this.renderer.domElement.removeEventListener(
        `webglcontextlost`,
        this.onContextLost,
      ),
      Promise.allSettled([this.loading,this.chamberLoad]).finally(() => {
        (this.worlds.forEach((e) => e.dispose()),
          this.assets.dispose(),this.accessAssets?.dispose(),
          this.targetA.dispose(),
          this.targetB.dispose(),
          this.composer.passes.forEach((e) => e.dispose()),
          this.composer.dispose(),
          this.postScene.traverse((e) => {
            e instanceof l && e.geometry.dispose();
          }),
          this.material.dispose(),
          this.renderer.dispose(),
          this.renderer.domElement.remove());
      }));
  }
};
export { Ot as Experience };
