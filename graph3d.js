// 江涛个人作品集 V7 · 真 3D 体积星空 + UnrealBloomPass 后处理辉光
(() => {
  const { nodes: CORE_NODES, edges: CORE_EDGES } = window.PORTFOLIO_DATA;
  const C = window.CARD_INDEX;
  const CONSTELLATION = window.OBSIDIAN_CONSTELLATION || { nodes: [], links: [] };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PIPI_ACTIONS = [
    { id: 'e02', label: 'E02 开心' },
    { id: 'e15', label: 'E15 兔耳收放' },
    { id: 'e06', label: 'E06 得意' },
    { id: 'p07', label: 'P07 叼鸡腿' },
  ];
  const PIPI_GLOW_PRESETS = {
    ice:  { label: '冰蓝', hex: '#38bdf8', inner: 'rgba(125,211,252,0.88)', mid: 'rgba(56,189,248,0.34)', ring1: '#38bdf8', ring2: '#2dd4bf' },
    gold: { label: '暖金', hex: '#fbbf24', inner: 'rgba(253,230,138,0.90)', mid: 'rgba(245,158,11,0.36)', ring1: '#fbbf24', ring2: '#fb923c' },
    teal: { label: '翠青', hex: '#2dd4bf', inner: 'rgba(153,246,228,0.88)', mid: 'rgba(45,212,191,0.34)', ring1: '#2dd4bf', ring2: '#38bdf8' },
  };
  const PIPI_DEFAULT_CONFIG = {
    action: 'e02',
    size: 1.0,
    brightness: 1.24,
    pulseSpeed: reducedMotion ? 0.35 : 1.45,
    glowColor: 'ice',
    danceEnabled: !reducedMotion,
    danceAmount: 0.72,
  };
  window.PIPI_CORE_CONFIG = {
    defaults: { ...PIPI_DEFAULT_CONFIG },
    actions: PIPI_ACTIONS,
    glowPresets: PIPI_GLOW_PRESETS,
    current: { ...PIPI_DEFAULT_CONFIG },
  };

  const COLORS = {
    bg: '#09090b',
    core: '#38bdf8',
    coreDeep: '#3b82f6',
    sys: '#2dd4bf',
    sysDeep: '#10b981',
    vis: '#fb923c',
    visDeep: '#f59e0b',
    me: '#e0f2fe',
  };

  let fg = null;
  let container = null;
  let initialized = false;
  let activeFilter = 'all';
  let selectedId = null;
  let hoverId = null;
  let bloomPass = null;
  let orbitalRings = null;
  let pipiFloatGroup = null;
  let pipiSprite = null;
  let pipiMat = null;
  let pipiPulseGlow = null;
  let pipiPulseMat = null;
  let pipiRingMats = [];
  let pipiLabelSprite = null;
  let portrait, elapsed = 0;
  let pipiState = { ...PIPI_DEFAULT_CONFIG };
  const DEFAULT_CAM = { x: 375, y: 175, z: 535 };
  const DEFAULT_ORBIT_R = Math.hypot(DEFAULT_CAM.x, DEFAULT_CAM.z);
  let autoOrbit = !reducedMotion;
  let orbitAngle = Math.atan2(DEFAULT_CAM.x, DEFAULT_CAM.z);
  let animRaf = null;
  let rotatingShells = [];
  let armillaryGroup = null;
  let listeners = { onSelect: () => {}, onHover: () => {} };

  const nodes = [
    ...CORE_NODES.map(n => ({ ...n, isBg: false })),
    ...CONSTELLATION.nodes.map(n => ({ ...n, isBg: true, tier: 4 })),
  ];
  const links = [
    ...CORE_EDGES.map(([s, t]) => ({ source: s, target: t, isBg: false })),
    ...CONSTELLATION.links.map(l => ({ source: l.source, target: l.target, isBg: true })),
  ];

  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const adj = Object.fromEntries(nodes.map(n => [n.id, new Set()]));
  links.forEach(l => {
    const s = typeof l.source === 'object' ? l.source.id : l.source;
    const t = typeof l.target === 'object' ? l.target.id : l.target;
    if (adj[s]) adj[s].add(t);
    if (adj[t]) adj[t].add(s);
  });

  // Deterministic PRNG for repeatable volumetric 3D galaxy layout
  let prng = 20261224;
  function rand() {
    prng = (prng * 1664525 + 1013904223) >>> 0;
    return prng / 4294967296;
  }

  function seedVolumetricPositions() {
    const domainCoords = {
      d_sys: { x: -115, y: 72,  z: -105 },
      d_kb:  { x: 118,  y: 48,  z: 88   },
      d_vis: { x: -18,  y: -92, z: 115  },
    };
    const moduleCoords = {
      m02: { x: -205, y: 122,  z: -145 },
      m03: { x: -155, y: -15,  z: -195 },
      m01: { x: 195,  y: 132,  z: 45   },
      m04: { x: 188,  y: -25,  z: 165  },
      m05: { x: 65,   y: -135, z: 175  },
      m06: { x: -125, y: -125, z: 120  },
    };

    nodes.forEach((n, idx) => {
      if (n.tier === 0) {
        n.x = 0; n.y = 0; n.z = 0;
        n.fx = 0; n.fy = 0; n.fz = 0;
      } else if (n.tier === 1 && domainCoords[n.id]) {
        Object.assign(n, domainCoords[n.id]);
        n.fx = n.x; n.fy = n.y; n.fz = n.z;
      } else if (n.tier === 2 && moduleCoords[n.id]) {
        Object.assign(n, moduleCoords[n.id]);
        n.fx = n.x; n.fy = n.y; n.fz = n.z;
      } else if (n.tier === 3) {
        const src = links.find(l => (l.target === n.id || l.target?.id === n.id))?.source;
        const p = byId[typeof src === 'object' ? src.id : src] || byId.me;
        const a = idx * 2.39996;
        const el = (rand() - 0.5) * 1.4;
        const r = 42 + rand() * 30;
        n.x = p.x + Math.cos(a) * Math.cos(el) * r;
        n.y = p.y + Math.sin(el) * r;
        n.z = p.z + Math.sin(a) * Math.cos(el) * r;
      } else {
        // Multi-layer 3D spherical shells / tilted spiral starbands around pinned anchors
        const anchorId = n.anchor || (n.domain === 'core' ? 'm04' : (n.domain === 'sys' ? 'm02' : 'm05'));
        const p = byId[anchorId] || byId.me;
        const shell = idx % 3;
        const theta = idx * 2.39996 + shell * 1.05 + (rand() - 0.5) * 0.45;
        const phi = Math.acos(2 * rand() - 1);
        const isVis = n.domain === 'vis';
        const rMin = isVis ? (46 + shell * 28) : (34 + shell * 20);
        const rSpan = isVis ? 54 : 38;
        const r = rMin + rand() * rSpan;
        // Local tilted coordinate for true 3D thickness
        let lx = Math.sin(phi) * Math.cos(theta) * r;
        let ly = Math.cos(phi) * r * 0.85 + Math.sin(theta * 2) * 14;
        let lz = Math.sin(phi) * Math.sin(theta) * r;
        const tilt = shell === 0 ? 0.35 : (shell === 1 ? -0.48 : 0.72);
        const ct = Math.cos(tilt), st = Math.sin(tilt);
        const ry = ly * ct - lz * st;
        const rz = ly * st + lz * ct;
        n.x = p.x + lx;
        n.y = p.y + ry;
        n.z = p.z + rz;
        // Keep star sea softly bounded within ~285 radius so overview captures everything cleanly
        const dist = Math.hypot(n.x, n.y, n.z);
        if (dist > 285) {
          const s = 285 / dist;
          n.x *= s; n.y *= s; n.z *= s;
        }
      }
    });
  }

  function isWebGLAvailable() {
    if (initialized) return true;
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch {
      return false;
    }
  }

  function createNebulaTexture(innerHex, midHex) {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
    g.addColorStop(0, innerHex);
    g.addColorStop(0.45, midHex);
    g.addColorStop(1, 'rgba(2,5,13,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new window.THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }

  function addDeepSpaceEnvironment() {
    const THREE = window.THREE;
    const scene = fg.scene();

    // True depth fog so distant stars blend into cosmic haze
    scene.fog = new THREE.FogExp2(0x09090b, 0.00105);

    // Real 3D lighting rig for glass/metal crystal spheres
    const ambientLight = new THREE.AmbientLight(0x9ec5fe, 0.42);
    scene.add(ambientLight);
    const keyLight = new THREE.DirectionalLight(0xf8fbff, 1.35);
    keyLight.position.set(-220, 260, 240);
    scene.add(keyLight);
    const warmBounce = new THREE.PointLight(0xfbbf24, 0.75, 950);
    warmBounce.position.set(180, -180, -220);
    scene.add(warmBounce);
    const coolRim = new THREE.PointLight(0x38bdf8, 0.55, 950);
    coolRim.position.set(-160, -120, -200);
    scene.add(coolRim);

    // Armillary-sphere reference rings wrapping the 498-star galaxy for instant 3D depth
    const arm = new THREE.Group();
    const ringSpecs = [
      { r: 162, tube: 0.34, color: '#38bdf8', opacity: 0.10, rx: Math.PI * 0.42, ry: Math.PI * 0.12, rz: 0.0 },
      { r: 248, tube: 0.38, color: '#94a3b8', opacity: 0.08, rx: Math.PI * -0.26, ry: Math.PI * 0.38, rz: 0.15 },
      { r: 282, tube: 0.30, color: '#2dd4bf', opacity: 0.065, rx: Math.PI * 0.14, ry: Math.PI * -0.31, rz: -0.22 },
    ];
    ringSpecs.forEach(s => {
      const m = new THREE.MeshBasicMaterial({
        color: s.color,
        transparent: true,
        opacity: s.opacity,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(s.r, s.tube, 8, 128), m);
      mesh.rotation.set(s.rx, s.ry, s.rz);
      arm.add(mesh);
    });
    scene.add(arm);
    armillaryGroup = arm;

    // 2,200 multi-size, multi-temperature parallax stardust particles
    const layers = [
      { count: 1400, size: 1.25, opacity: 0.58, rMin: 420, rMax: 1150 },
      { count: 800,  size: 2.35, opacity: 0.82, rMin: 560, rMax: 1300 },
    ];
    const palette = [
      new THREE.Color('#e0f2fe'),
      new THREE.Color('#93c5fd'),
      new THREE.Color('#ffffff'),
      new THREE.Color('#99f6e4'),
      new THREE.Color('#fed7aa'),
    ];
    layers.forEach(layer => {
      const positions = new Float32Array(layer.count * 3);
      const colors = new Float32Array(layer.count * 3);
      for (let i = 0; i < layer.count; i++) {
        const r = layer.rMin + rand() * (layer.rMax - layer.rMin);
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
        const col = palette[i % palette.length];
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size: layer.size,
        vertexColors: true,
        transparent: true,
        opacity: layer.opacity,
        sizeAttenuation: true,
        depthWrite: false,
      });
      scene.add(new THREE.Points(geo, mat));
    });

    // 3 huge, ultra-subtle volumetric nebula sprites at different Z depths
    const nebulae = [
      { pos: [-260, 120, -480], scale: 720, c1: 'rgba(30,64,175,0.14)', c2: 'rgba(15,23,42,0.04)' },
      { pos: [280, -80, -420],  scale: 680, c1: 'rgba(13,148,136,0.12)', c2: 'rgba(15,23,42,0.03)' },
      { pos: [40, -180, -340],  scale: 540, c1: 'rgba(217,119,6,0.09)', c2: 'rgba(15,23,42,0.02)' },
    ];
    nebulae.forEach(nb => {
      const mat = new THREE.SpriteMaterial({
        map: createNebulaTexture(nb.c1, nb.c2),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.position.set(nb.pos[0], nb.pos[1], nb.pos[2]);
      sp.scale.set(nb.scale, nb.scale, 1);
      scene.add(sp);
    });
  }

  // Crisp elevated Chinese label sprite (~1.25x larger, dark capsule + subtle domain border)
  function createTextSprite(text, color = '#f1f5f9', fontSize = 28, dotColor = '#38bdf8') {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const font = `600 ${fontSize}px "PingFang SC","Microsoft YaHei",system-ui,sans-serif`;
    ctx.font = font;
    const metrics = ctx.measureText(text);
    const padX = 16;
    const padY = 10;
    const dotSpace = 16;
    canvas.width = Math.ceil(metrics.width + padX * 2 + dotSpace);
    canvas.height = Math.ceil(fontSize + padY * 2);

    ctx.fillStyle = 'rgba(3, 8, 18, 0.78)';
    const r = Math.min(14, canvas.height / 2);
    ctx.beginPath();
    ctx.moveTo(r, 1);
    ctx.lineTo(canvas.width - r, 1);
    ctx.quadraticCurveTo(canvas.width - 1, 1, canvas.width - 1, r);
    ctx.lineTo(canvas.width - 1, canvas.height - r);
    ctx.quadraticCurveTo(canvas.width - 1, canvas.height - 1, canvas.width - r, canvas.height - 1);
    ctx.lineTo(r, canvas.height - 1);
    ctx.quadraticCurveTo(1, canvas.height - 1, 1, canvas.height - r);
    ctx.lineTo(1, r);
    ctx.quadraticCurveTo(1, 1, r, 1);
    ctx.closePath();
    ctx.fill();

    // Subtle domain-colored capsule border
    ctx.save();
    ctx.strokeStyle = dotColor;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Color accent dot
    ctx.fillStyle = dotColor;
    ctx.beginPath();
    ctx.arc(padX + 2, canvas.height / 2, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, padX + dotSpace, canvas.height / 2 + 1);

    const tex = new window.THREE.CanvasTexture(canvas);
    tex.minFilter = window.THREE.LinearFilter;
    const mat = new window.THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      fog: false,
    });
    const sprite = new window.THREE.Sprite(mat);
    const scale = 0.155;
    sprite.scale.set(canvas.width * scale, canvas.height * scale, 1);
    return sprite;
  }

  function buildNodeObject(node) {
    const THREE = window.THREE;
    if (node.isBg) {
      // Only a cheap picking proxy, no draw or individual geometry.
      const proxy = new THREE.Object3D();
      proxy.raycast = (caster, hits) => {
        if (caster.ray.distanceSqToPoint(proxy.position) <= node.radius * node.radius) {
          hits.push({ object: proxy, point: proxy.position, distance: caster.ray.origin.distanceTo(proxy.position) });
        }
      };
      return proxy;
    }
    const group = new THREE.Group();
    const col = node.tier === 0 ? COLORS.me : (COLORS[node.domain] || COLORS.core);

    if (node.tier === 0) {
      // Compact deep-sea-blue radial dark halo behind Pipi so nearby stars don't clutter face
      const floatGroup = new THREE.Group();
      const backdropTex = createNebulaTexture('rgba(2,8,23,0.90)', 'rgba(2,8,23,0.50)');
      const backdropMat = new THREE.SpriteMaterial({
        map: backdropTex,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
        depthTest: false,
        fog: false,
      });
      const backdrop = new THREE.Sprite(backdropMat);
      backdrop.scale.set(30, 30, 1);
      backdrop.renderOrder = 997;
      backdrop.raycast = () => {};
      floatGroup.add(backdrop);

      // Dynamic breathing pulse glow sprite behind Pipi (warm ice-blue / gold / teal)
      const preset = PIPI_GLOW_PRESETS[pipiState.glowColor] || PIPI_GLOW_PRESETS.ice;
      const pulseTex = createNebulaTexture(preset.inner, preset.mid);
      pipiPulseMat = new THREE.SpriteMaterial({
        map: pulseTex,
        transparent: true,
        opacity: 0.56,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        fog: false,
      });
      pipiPulseGlow = new THREE.Sprite(pipiPulseMat);
      pipiPulseGlow.scale.set(34, 34, 1);
      pipiPulseGlow.renderOrder = 998;
      pipiPulseGlow.raycast = () => {};
      floatGroup.add(pipiPulseGlow);

      portrait = window.createPipiPortrait(document.getElementById('hero'), reducedMotion);
      const pipiTex = portrait.texture;
      pipiMat = new THREE.SpriteMaterial({
        map: pipiTex,
        color: new THREE.Color().setScalar(pipiState.brightness * .54),
        transparent: true,
        depthWrite: false,
        depthTest: false,
        fog: false,
        toneMapped: false,
      });
      pipiSprite = new THREE.Sprite(pipiMat);
      pipiSprite.scale.set(54 * pipiState.size, 54 * pipiState.size, 1);
      pipiSprite.renderOrder = 999;
      floatGroup.add(pipiSprite);

      group.add(floatGroup);
      pipiFloatGroup = floatGroup;

      // Dual luminous orbital rings + inner delicate rim ring synced with pulse
      const rings = new THREE.Group();
      const innerRingMat = new THREE.MeshBasicMaterial({
        color: preset.ring1,
        transparent: true,
        opacity: 0.42,
      });
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: preset.ring1,
        transparent: true,
        opacity: 0.72,
      });
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: preset.ring2,
        transparent: true,
        opacity: 0.58,
      });
      pipiRingMats = [innerRingMat, ringMat1, ringMat2];
      const r0 = new THREE.Mesh(new THREE.TorusGeometry(15, 0.12, 8, 64), innerRingMat);
      r0.rotation.x = Math.PI * 0.48;
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(18, 0.22, 8, 72), ringMat1);
      r1.rotation.x = Math.PI * 0.36;
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(22, 0.17, 8, 72), ringMat2);
      r2.rotation.x = Math.PI * -0.28;
      r2.rotation.y = Math.PI * 0.22;
      r0.raycast = r1.raycast = r2.raycast = () => {};
      rings.add(r0, r1, r2);
      group.add(rings);
      orbitalRings = rings;
      rings.scale.setScalar(1.65);

      // Compact label tucked close under the bottom ring
      pipiLabelSprite = createTextSprite('江涛 · PIPI', '#f1f5f9', 24, preset.ring1);
      pipiLabelSprite.userData.isLabel = true;
      pipiLabelSprite.scale.multiplyScalar(1.3);
      pipiLabelSprite.position.set(0, -34, 0);
      pipiLabelSprite.renderOrder = 1000;
      group.add(pipiLabelSprite);

      return group;
    }

    const radius = node.tier === 1 ? 6.2 : node.tier === 2 ? 7.6 : 2.8;
    const tintColor = new THREE.Color(col);
    let coreMat;
    if (node.tier <= 2) {
      coreMat = new THREE.MeshStandardMaterial({
        color: tintColor,
        emissive: tintColor,
        emissiveIntensity: node.tier === 2 ? 0.28 : 0.22,
        metalness: 0.38,
        roughness: 0.22,
      });
    } else {
      coreMat = new THREE.MeshPhongMaterial({
        color: tintColor,
        emissive: tintColor,
        emissiveIntensity: .26, specular: 0xe0f2fe, shininess: 65,
      });
    }
    const sphere = new THREE.Mesh(shape(node.tier, () =>
      new THREE.SphereGeometry(radius, node.tier <= 2 ? 20 : 10, node.tier <= 2 ? 16 : 8)), coreMat);
    group.add(sphere);

    // Translucent outer wireframe shell + tilted orbital ring rotating on unique oblique axes for tier 1 / 2
    if (node.tier <= 2) {
      const shellCol = node.domain === 'sys' ? COLORS.sysDeep
        : node.domain === 'vis' ? COLORS.visDeep
        : COLORS.coreDeep;
      const shellMat = new THREE.MeshBasicMaterial({
        color: shellCol,
        wireframe: true,
        transparent: true,
        opacity: 0.34,
      });
      const shell = new THREE.Mesh(shape('shell'+node.tier, () => new THREE.IcosahedronGeometry(radius * 1.56, 1)), shellMat);
      const seed = (node.id.charCodeAt(node.id.length - 1) || 1);
      shell.rotation.set(seed * 0.4, seed * 0.7, seed * 0.25);
      shell.raycast = () => {};
      group.add(shell);
      rotatingShells.push({
        mesh: shell,
        rx: (seed % 2 === 0 ? 1 : -1) * 0.0022,
        ry: 0.0038 + (seed % 3) * 0.0012,
        rz: (seed % 3 === 0 ? -1 : 1) * 0.0015,
      });

      if (node.tier === 2) {
        const ringMat = new THREE.MeshBasicMaterial({
          color: col,
          transparent: true,
          opacity: 0.45,
        });
        const eqRing = new THREE.Mesh(shape('eq', () => new THREE.TorusGeometry(radius * 1.88, 0.16, 6, 48)), ringMat);
        eqRing.rotation.set(Math.PI * 0.34 + (seed % 3) * 0.18, seed * 0.5, 0.15);
        eqRing.raycast = () => {};
        group.add(eqRing);
        rotatingShells.push({
          mesh: eqRing,
          rx: 0.0008,
          ry: 0.0045,
          rz: -0.0018,
        });
      }
    }

    // Crisp elevated Chinese label ONLY for tier 1 / 2
    if (node.tier <= 2) {
      const text = node.idx ? `${node.idx} ${node.short || node.label}` : node.label;
      const labelSprite = createTextSprite(
        text,
        '#f1f5f9',
        node.tier === 2 ? 32 : 26,
        col
      );
      labelSprite.userData.isLabel = true;
      labelSprite.position.set(0, radius + 15.5, 0);
      group.add(labelSprite);
    }

    return group;
  }

  let pinId, previousView;
  function activeId() { return selectedId || pinId || hoverId; }
  function locate(id) {
    if (!fg) return;
    pinId = id;
    hoverId = null;
    if (id && byId[id]) {
      previousView = {pos:fg.camera().position.clone(),target:fg.controls().target.clone()};
      const n = byId[id], center = new THREE.Vector3(n.x,n.y,n.z);
      const view = previousView.pos.clone().sub(previousView.target).setLength(275).add(center);
      setCamera(view,center,0);
    } else if (previousView) {
      setCamera(previousView.pos,previousView.target,0);
      previousView = null;
    }
    refreshStyles();
  }

  function nodeMatchesFilter(n) {
    return C.matches(n,activeFilter);
  }

  function updateHud() {
    if (document.body.dataset.mode !== '3d') return;
    const nodesEl = document.getElementById('hud-nodes');
    const edgesEl = document.getElementById('hud-edges');
    const zoomEl = document.getElementById('hud-zoom');
    const focusEl = document.getElementById('hud-focus');
    if (nodesEl) nodesEl.textContent = nodes.length;
    if (edgesEl) edgesEl.textContent = links.length;
    if (zoomEl) zoomEl.textContent = '3D BLOOM';
    const noteEl = document.getElementById('hud-constellation-note');
    if (noteEl && CONSTELLATION) {
      const m = CONSTELLATION.meta;
      if (m && m.placeholderConstellation === false) {
        noteEl.textContent = `${m.totalNodes} 张知识卡`;
      } else if (CONSTELLATION.note) {
        noteEl.textContent = CONSTELLATION.note;
      }
    }
    if (!focusEl) return;
    const aid = activeId();
    if (aid && byId[aid]) {
      const n = byId[aid];
      focusEl.textContent = `FOCUS: ${n.idx ? n.idx + ' ' : ''}${n.label} · ${C.related.get(aid)?.size || 0} LINKS`;
    } else if (activeFilter !== 'all') {
      const names = { sys: '业务系统', core: '知识与转译', vis: '视觉与表达' };
      focusEl.textContent = `FILTER: ${names[activeFilter]} · 拖动旋转星空`;
    } else {
      focusEl.textContent = '3D 星空 · 拖动旋转 · 滚轮缩放 · 点击星辰探索';
    }
  }

  function refreshStyles() {
    if (!fg || !updateColors) return;
    const aid = activeId();
    const lit = aid && C.related.has(aid) ? C.network(aid) : null;

    updateColors(aid, lit);
    core.forEach(n => {
      if (!n.__threeObj) return;
      const isLit = n.tier === 0 || (lit ? lit.has(n.id) : nodeMatchesFilter(n));
      n.__threeObj.traverse(child => {
        if (child.isMesh && n.tier > 0) {
          const m = child.material;
          if (m.userData.baseOpacity === undefined) {
            m.userData.baseOpacity = m.opacity;
            m.userData.tint = m.color.clone();
            m.userData.glow = m.emissiveIntensity;
            m.transparent = true;
          }
          m.opacity = m.userData.baseOpacity * (isLit ? 1 : .18);
          m.color.copy(m.userData.tint).multiplyScalar(isLit ? 1 : .16);
          if (m.emissive) m.emissiveIntensity = isLit ? m.userData.glow : 0;
        }
        if (child.isSprite && child.userData.isLabel) {
          child.material.opacity = isLit ? 0.96 : 0.14;
        }
      });
    });

    updateHud();
  }

  // Draw the anonymous topology in batches. The force engine still owns all
  // positions and individual pick targets, including anonymous tooltips.
  const background = nodes.filter(n => n.isBg);
  const core = nodes.filter(n => !n.isBg);
  const shapes = new Map();
  function shape(key, make) {
    if (!shapes.has(key)) shapes.set(key, make());
    return shapes.get(key);
  }

  let updatePositions, updateColors, animateBatches;
  function buildBatches() {
    const T = window.THREE;
    const matrix = new T.Matrix4();
    const color = new T.Color();
    const stars = [false, true].map(recent => {
      const list = background.filter(n => !!n.recent7d === recent);
      const mesh = new T.InstancedMesh(shape('stars', () => new T.SphereGeometry(1, 8, 6)),
        new T.MeshPhongMaterial({ transparent: true, opacity: recent ? .92 : .72,
          specular: 0x99aabb, shininess: 32 }), list.length);
      list.forEach(n => {
        n.tint = new T.Color(C.phases[C.phaseOf(n.id)]?.[2] || COLORS[n.domain] || COLORS.core);
        if (recent) n.tint.lerp(new T.Color(0xffffff), .22);
        n.radius = Math.max(.85, Math.min(1.9, .85 + ((n.weight ?? 1) - .8) * .75));
      });
      mesh.frustumCulled = false;
      mesh.raycast = () => {};
      fg.scene().add(mesh);
      return { list, mesh };
    });

    const edges = links.map(l => ({
      a: byId[l.source.id ?? l.source], b: byId[l.target.id ?? l.target], bg: l.isBg
    }));
    for (const link of C.projectLinks) {
      edges.push({a:byId[link.id],b:byId[link.card],bg:true,usage:true,applied:link.applied});
    }
    const steps = 10;
    const count = edges.length * (steps + 1);
    const xyz = new T.BufferAttribute(new Float32Array(count * 3), 3);
    const rgb = new T.BufferAttribute(new Float32Array(count * 3), 3);
    const indices = [];
    edges.forEach((edge, i) => {
      edge.start = i * (steps + 1);
      for (let j = edge.start; j < edge.start + steps; j++) indices.push(j, j + 1);
    });
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', xyz);
    geometry.setAttribute('color', rgb);
    geometry.setIndex(indices);
    const arcs = new T.LineSegments(geometry, new T.LineBasicMaterial({
      vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false
    }));
    arcs.frustumCulled = false;
    arcs.raycast = () => {};
    fg.scene().add(arcs);

    const paths = edges.filter(e => !e.bg);
    const dots = new T.BufferAttribute(new Float32Array(paths.length * 3), 3);
    const particles = new T.Points(new T.BufferGeometry().setAttribute('position', dots),
      new T.PointsMaterial({ color: 0xbfeaff, size: 2.6, transparent: true, depthWrite: false }));
    particles.frustumCulled = false;
    particles.visible = !reducedMotion;
    particles.raycast = () => {};
    fg.scene().add(particles);

    // One point batch per shape. No extra meshes or texture per card.
    const badges = ['method','practice','seen','current','tested','draft','cited'].map((flag,index) => {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 64;
      const ctx = canvas.getContext('2d');
      ctx.strokeStyle = C.phases[flag]?.[2] || (flag==='current'?'#ffffff':flag==='seen'?'#a4cbff':'#f0a7e8');
      ctx.lineWidth = [7,6,5,3,5,8,5][index];
      ctx.beginPath();
      if (C.phases[flag]) {
        ctx.shadowBlur = flag === 'tested' ? 0 : 9;
        ctx.shadowColor = ctx.strokeStyle;
      }
      if (flag === 'draft') {
        ctx.moveTo(8,32); ctx.lineTo(56,32); ctx.moveTo(32,8); ctx.lineTo(32,56);
      } else if (flag === 'method') {
        ctx.moveTo(32,6); ctx.lineTo(58,32); ctx.lineTo(32,58); ctx.lineTo(6,32); ctx.closePath();
      } else if (flag === 'tested' || flag === 'cited') {
        ctx.moveTo(32,4); ctx.lineTo(60,55); ctx.lineTo(4,55); ctx.closePath();
      } else if (flag === 'practice') ctx.rect(7,7,50,50);
      else {
        ctx.arc(32,32,28,0,Math.PI*2);
        if (flag === 'current') { ctx.moveTo(54,32); ctx.arc(32,32,22,0,Math.PI*2); }
      }
      ctx.stroke();
      const attr = new T.BufferAttribute(new Float32Array(nodes.length*3),3);
      const geo = new T.BufferGeometry().setAttribute('position',attr);
      const points = new T.Points(geo,new T.PointsMaterial({
        map:new T.CanvasTexture(canvas), size:[20,20,28,38,15,20,32][index], sizeAttenuation:false,
        transparent:true, depthTest:false, depthWrite:false, fog:false, opacity:flag==='tested' ? .74 : .96
      }));
      points.frustumCulled = false;
      points.renderOrder = 990 + index;
      points.raycast = () => {};
      fg.scene().add(points);
      return {flag,points,attr,list:[]};
    });
    function placeBadges() {
      for (const {list,attr,points} of badges) {
        points.visible = list.length > 0;
        points.geometry.setDrawRange(0,list.length);
        for (let i=0;i<list.length;i++) attr.setXYZ(i,list[i].x,list[i].y,list[i].z);
        attr.needsUpdate = true;
      }
    }

    updatePositions = () => {
      placeBadges();
      for (const { mesh, list } of stars) {
        list.forEach((n, i) => {
          matrix.makeScale(n.radius, n.radius, n.radius).setPosition(n.x, n.y, n.z);
          mesh.setMatrixAt(i, matrix);
        });
        mesh.instanceMatrix.needsUpdate = true;
      }
      for (const { a, b, start } of edges) {
        const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
        for (let j = 0; j <= steps; j++) {
          const t = j / steps, bend = t * (1 - t) * .36;
          xyz.setXYZ(start + j, a.x + dx*t + dy*bend, a.y + dy*t - dx*bend, a.z + dz*t);
        }
      }
      xyz.needsUpdate = true;
    };
    updateColors = (aid, lit) => {
      for (const badge of badges) {
        badge.list = nodes.filter(n => (C.has(n.id,badge.flag) || (badge.flag==='current' && n.id===pinId)) && (lit ? lit.has(n.id) : nodeMatchesFilter(n)));
      }
      placeBadges();
      for (const { mesh, list } of stars) {
        list.forEach((n, i) => {
          const bright = lit ? lit.has(n.id) : nodeMatchesFilter(n);
          mesh.setColorAt(i, color.copy(n.tint).multiplyScalar(bright ? 1.25 : .08));
        });
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      }
      for (const { a, b, start, bg, usage, applied } of edges) {
        const hot = aid && (a.id === aid || b.id === aid) && (usage || C.related.get(a.id).has(b.id));
        const dim = aid || !nodeMatchesFilter(a) || !nodeMatchesFilter(b);
        color.set(usage ? (applied ? '#62efcb' : '#f0a7e8') : hot ? COLORS[byId[aid].domain] : bg ? '#94a3b8' : COLORS[b.domain] || COLORS.core);
        color.multiplyScalar(hot ? .86 : usage ? 0 : dim ? .02 : bg ? .12 : .46);
        for (let j = start; j <= start + steps; j++) rgb.setXYZ(j, color.r, color.g, color.b);
      }
      rgb.needsUpdate = true;
    };
    animateBatches = t => {
      particles.visible = !reducedMotion && quality < 2 && !activeId() && activeFilter === 'all' && !C.state.filters.size;
      if (!particles.visible) return;
      stars[1].mesh.material.opacity = .81 + .11 * Math.sin(t * 2.2);
      for (let i = 0; i < paths.length; i++) {
        const u = ((t * .28 + i * .618) % 1) * steps;
        const k = paths[i].start + Math.floor(u), f = u % 1;
        for (let d = 0; d < 3; d++) {
          const j = 3*k + d;
          dots.array[3*i+d] = xyz.array[j]*(1-f) + xyz.array[j+3]*f;
        }
      }
      dots.needsUpdate = true;
    };
    updatePositions();
  }

  let quality = 0, resizeTimer, lastFrame = 0, sampleStart = 0, frames = 0;
  let inView = true, drawerTimer, drawerPaused = false;
  function tuneResolution() {
    const cap = [1.5, 1, .8][quality];
    const ratio = Math.min(devicePixelRatio || 1, cap);
    const renderer = fg.renderer(), composer = fg.postProcessingComposer();
    if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
    composer.setPixelRatio(ratio);
    bloomPass?.setSize(renderer.domElement.width, renderer.domElement.height);
  }

  // The bundled graph renders once synchronously on resume. While idle we
  // request just that one frame, cancelling its continuous loop immediately.
  let idle = false, activeUntil = 0;
  function wake() {
    activeUntil = performance.now() + (reducedMotion ? 1600 : 12000);
    if (idle && animRaf) {
      idle = false;
      frames = 0;
      lastFrame = sampleStart = performance.now();
      fg.resumeAnimation();
    }
  }

  function syncPlayback() {
    const play = inView && !document.hidden && !drawerPaused && document.body.dataset.mode === '3d';
    if (play && !animRaf) {
      lastFrame = sampleStart = performance.now();
      frames = 0;
      idle = false;
      wake();
      fg.resumeAnimation();
      startLoop();
    } else if (!play) {
      fg.pauseAnimation();
      cancelAnimationFrame(animRaf);
      animRaf = null;
    }
  }

  function observeHero() {
    const hero = document.getElementById('hero');
    for (const event of ['pointermove', 'pointerdown', 'wheel', 'input', 'click']) {
      hero.addEventListener(event, wake, { passive: true });
    }
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio > 0;
      syncPlayback();
    }, { threshold: [0, .001] }).observe(hero);
    document.addEventListener('visibilitychange', syncPlayback);
    new MutationObserver(syncPlayback).observe(document.body, { attributes: true, attributeFilter: ['data-mode'] });
    PORTFOLIO_HOOKS.on('drawer:open', () => {
      drawerPaused = false;
      syncPlayback();
      clearTimeout(drawerTimer);
      drawerTimer = setTimeout(() => { drawerPaused = true; syncPlayback(); }, reducedMotion ? 100 : 980);
    });
    PORTFOLIO_HOOKS.on('drawer:close', () => {
      clearTimeout(drawerTimer);
      drawerPaused = false;
      syncPlayback();
    });
    syncPlayback();
  }

  function startLoop() {
    if (animRaf) return;
    const gaze = new THREE.Vector3(), origin = new THREE.Vector3();
    const tick = now => {
      if (!idle && now > activeUntil) {
        idle = true;
        fg.pauseAnimation();
      }
      if (idle && now - lastFrame < (reducedMotion ? 250 : 32)) {
        animRaf = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.max(0, Math.min(.066, (now - lastFrame) / 1000));
      lastFrame = now;
      const step = dt * 60;
      if (!reducedMotion) elapsed += dt;
      frames++;
      if (now - sampleStart > 1800) {
        if (!idle && frames * 1000 / (now - sampleStart) < 43 && quality < 2) {
          quality++;
          tuneResolution();
        }
        frames = 0;
        sampleStart = now;
      }
      animateBatches(elapsed);
      if (orbitalRings && !reducedMotion) {
        orbitalRings.rotation.y += 0.004 * step;
        orbitalRings.rotation.z += 0.0018 * step;
      }
      if (armillaryGroup && !reducedMotion) {
        armillaryGroup.rotation.y += 0.00025 * step;
      }
      if (!reducedMotion && rotatingShells.length) {
        for (let i = 0; i < rotatingShells.length; i++) {
          const s = rotatingShells[i];
          s.mesh.rotation.x += s.rx * step;
          s.mesh.rotation.y += s.ry * step;
          s.mesh.rotation.z += s.rz * step;
        }
      }
      if (pipiFloatGroup) {
        const target = byId[activeId() || domainId[activeFilter]];
        let action = pipiState.action;
        if (!reducedMotion && target && target.id !== 'me') {
          const camera = fg.camera();
          origin.set(0,0,0).project(camera);
          gaze.set(target.x,target.y,target.z).project(camera).sub(origin);
          if (action === 'e02') action = target.isBg ? 'e15' : target.tier === 2 ? 'e06' : 'e02';
        } else gaze.set(0,0,0);
        portrait.draw(elapsed,dt,fg.camera().position,action,gaze);
        orbitalRings.scale.setScalar(1.65 * pipiState.size);
        pipiLabelSprite.position.copy(fg.camera().up).multiplyScalar(-34 * pipiState.size);
        const speed = Math.max(0, pipiState.pulseSpeed);
        const pulse = speed > 0 ? (0.5 + 0.5 * Math.sin(elapsed * speed * 1.8)) : 0.65;

        // Dynamic breathing pulse glow behind Pipi + synced dual orbital rings
        const sz = pipiState.size;
        if (pipiPulseGlow && pipiPulseMat) {
          const glowScale = (65 + pulse * 14) * sz;
          pipiPulseGlow.scale.set(glowScale, glowScale, 1);
          pipiPulseMat.opacity = 0.34 + pulse * 0.42;
        }
        if (pipiRingMats.length === 3) {
          pipiRingMats[0].opacity = 0.28 + pulse * 0.28;
          pipiRingMats[1].opacity = 0.54 + pulse * 0.32;
          pipiRingMats[2].opacity = 0.42 + pulse * 0.28;
        }

        // Gentle joyful dance physics (bounce + tilt sway + squash-and-stretch)
        const doDance = pipiState.danceEnabled && !reducedMotion && pipiState.danceAmount > 0;
        const amp = doDance ? pipiState.danceAmount : 0;
        if (doDance) {
          const beat = elapsed * 3.4;
          pipiFloatGroup.position.y = (1 - Math.cos(beat * 2)) * 1.1 * amp;
          if (pipiSprite) {
            const sway = Math.sin(beat * 0.5) * 0.095 * amp;
            const squash = Math.sin(beat * 2) * 0.032 * amp;
            pipiMat.rotation = sway;
            pipiSprite.scale.set(54 * sz * (1 + squash), 54 * sz * (1 - squash), 1);
          }
        } else {
          pipiFloatGroup.position.y = Math.sin(elapsed * 1.2) * 0.35;
          if (pipiSprite) {
            pipiMat.rotation = 0;
            pipiSprite.scale.set(54 * sz, 54 * sz, 1);
          }
        }
      }
      if (autoOrbit && !selectedId && !hoverId && document.body.dataset.mode === '3d') {
        orbitAngle += 0.0009 * step;
        fg.camera().position.set(Math.sin(orbitAngle) * DEFAULT_ORBIT_R, DEFAULT_CAM.y, Math.cos(orbitAngle) * DEFAULT_ORBIT_R);
        fg.camera().lookAt(0, 0, 0);
      }
      if (idle) fg.resumeAnimation().pauseAnimation();
      animRaf = requestAnimationFrame(tick);
    };
    animRaf = requestAnimationFrame(tick);
  }

  function stopAutoOrbit() {
    autoOrbit = false;
  }

  // Capture the visible target at press time. Touch has no preceding hover,
  // and the camera or force layout can move before the next render.
  function bindCardPicking() {
    const canvas = fg.renderer().domElement;
    const point = new THREE.Vector3(), center = new THREE.Vector3();
    let press = null;

    function pick(e) {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const touch = e.pointerType !== 'mouse';
      const camera = fg.camera();
      const focal = rect.height * camera.projectionMatrix.elements[5] / 2;
      let best = null, score = Infinity;
      function consider(n, pos, rx, ry, label) {
        point.copy(pos).applyMatrix4(camera.matrixWorldInverse);
        if (point.z >= 0) return;
        const scale = focal / -point.z;
        point.applyMatrix4(camera.projectionMatrix);
        if (point.z < -1 || point.z > 1) return;
        const dx = Math.abs((1 + point.x) * rect.width / 2 - x);
        const dy = Math.abs((1 - point.y) * rect.height / 2 - y);
        const gap = label ? Math.max(dx - rx * scale, dy - ry * scale)
                          : Math.hypot(dx, dy) - rx * scale;
        const pad = n.isBg ? (touch ? 9 : 3) : (touch ? 15 : 6);
        if (gap > pad) return;
        // Prefer actual ink over padding. Use nearest centre in dense clusters.
        const rank = (gap <= 0 ? (label ? -100 : -50) : gap) + Math.hypot(dx, dy)*.01;
        if (rank < score) { best = n; score = rank; }
      }
      for (const n of nodes) {
        const obj = n.__threeObj;
        if (!obj) continue;
        const radius = n.isBg ? n.radius : n.tier === 0 ? 23*pipiState.size
          : n.tier === 1 ? 6.2 : n.tier === 2 ? 7.6 : 2.8;
        consider(n, obj.position, radius, radius, false);
        if (n.tier <= 2) {
          const label = obj.children.find(o => o.userData.isLabel);
          if (label) {
            center.setFromMatrixPosition(label.matrixWorld);
            consider(n, center, label.scale.x/2, label.scale.y/2, true);
          }
        }
      }
      return best;
    }

    canvas.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) { press = null; return; }
      press = { id: e.pointerId, x: e.clientX, y: e.clientY,
        tolerance: e.pointerType === 'mouse' ? 5 : 10, node: pick(e) };
    }, true);
    function checkMovement(e) {
      if (press && press.id === e.pointerId &&
          Math.hypot(e.clientX - press.x, e.clientY - press.y) > press.tolerance) press = null;
    }
    window.addEventListener('pointermove', checkMovement, true);
    window.addEventListener('pointercancel', () => { press = null; }, true);
    window.addEventListener('blur', () => { press = null; });
    window.addEventListener('pointerup', e => {
      if (!press || e.pointerId !== press.id) return;
      checkMovement(e);
      const n = press?.node;
      press = null;
      if (n && document.body.dataset.mode === '3d') selectNode(n.id, false);
    }, true);
  }

  function init(el) {
    container = el;
    if (initialized) {
      resize();
      refreshStyles();
      return true;
    }
    if (!isWebGLAvailable() || typeof window.ForceGraph3D !== 'function' || !window.THREE) {
      return false;
    }

    seedVolumetricPositions();

    const rect = container.getBoundingClientRect();
    fg = window.ForceGraph3D()(container)
      .width(Math.max(300, rect.width))
      .height(Math.max(280, rect.height))
      .backgroundColor(COLORS.bg)
      .showNavInfo(false)
      .graphData({ nodes, links })
      .nodeId('id')
      .nodeLabel(n => n.tier === 0 ? '' : C.tooltip(n))
      .nodeThreeObject(buildNodeObject)
      .linkVisibility(false)
      .cooldownTicks(115)
      .onEngineTick(() => updatePositions?.())
      .onNodeHover(node => {
        hoverId = node ? node.id : null;
        container.style.cursor = node ? 'pointer' : 'grab';
        refreshStyles();
        listeners.onHover(hoverId && !node?.isBg ? hoverId : null);
      });

    // Real UnrealBloomPass post-processing (refined, crisp speculars, Pipi never blown out)
    if (window.THREE.UnrealBloomPass) {
      bloomPass = new window.THREE.UnrealBloomPass(
        new window.THREE.Vector2(Math.max(300, rect.width), Math.max(280, rect.height)),
        0.68, // strength
        0.52, // radius
        0.24  // threshold
      );
      // The composer also resizes asynchronously after a viewport change.
      const sizePass = bloomPass.setSize.bind(bloomPass);
      bloomPass.setSize = (width, height) => {
        const scale = [.72, .55, .4][quality];
        const w = Math.round(width * scale), h = Math.round(height * scale);
        bloomPass.resolution.set(w, h);
        sizePass(w, h);
      };
      fg.postProcessingComposer().addPass(bloomPass);
    }

    // Stop auto-orbit immediately on user pointer/wheel interaction
    container.addEventListener('pointerdown', stopAutoOrbit, { passive: true });
    container.addEventListener('wheel', stopAutoOrbit, { passive: true });

    // Balanced 3D forces (tier 0/1/2 pinned for volumetric oblique composition)
    fg.d3Force('charge').strength(n => (n.isBg ? -18 : (n.tier === 0 ? -420 : -160)));
    fg.d3Force('link').distance(l => (l.isBg ? 32 : (l.source.tier === 0 ? 150 : 96)));

    addDeepSpaceEnvironment();
    // Angled cinematic 3D overview camera framing all 498 nodes + armillary rings
    fg.cameraPosition({ ...DEFAULT_CAM }, { x: 0, y: 0, z: 0 });

    buildBatches();
    bindCardPicking();
    initialized = true;
    refreshStyles();
    tuneResolution();
    observeHero();
    window.addEventListener('cards:change', () => { if (document.body.dataset.mode === '3d') refreshStyles(); });
    return true;
  }

  function resize() {
    wake();
    if (!fg || !container) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (document.body.dataset.mode !== '3d') return;
      const rect = container.getBoundingClientRect();
      fg.width(Math.max(280, rect.width)).height(Math.max(260, rect.height));
      tuneResolution();
    }, 90);
  }

  function flyTo(node, dist = 235) {
    if (!fg || !node) return;
    const x = node.x || 0, y = node.y || 0, z = node.z || 0;
    const hyp = Math.hypot(x, y, z) || 1;
    const distRatio = 1 + dist / hyp;
    // Shift camera target slightly right so focused star sits centered in visible left canvas beside drawer
    const desktopOffset = window.innerWidth > 820 ? 52 : 0;
    fg.cameraPosition(
      { x: x * distRatio + desktopOffset, y: y * distRatio + 28, z: z * distRatio || (node.tier === 0 ? dist : 0) },
      { x: x + desktopOffset * 0.72, y, z },
      reducedMotion ? 0 : 850
    );
  }

  function selectNode(id, doZoom = true) {
    wake();
    selectedId = id;
    hoverId = null;
    stopAutoOrbit();
    refreshStyles();
    const n = id ? byId[id] : null;
    if (n && doZoom && !n.isBg) {
      flyTo(n, n.tier === 0 ? 360 : 235);
    }
    listeners.onSelect(n?.isBg ? {
      id: n.id, isBg: true, domainName: n.domainName, month: n.month,
      recent7d: n.recent7d, degree: adj[n.id].size
    } : n || null);
  }

  function setHover(id) {
    wake();
    hoverId = id;
    refreshStyles();
  }

  const domainId = {core:'d_kb',sys:'d_sys',vis:'d_vis'};
  let overview;
  function focusDomain(domain) {
    if (!fg) return;
    stopAutoOrbit();
    const n = byId[domainId[domain]];
    if (!n) {
      if (overview) setCamera(overview.pos,overview.target,450);
      overview = null;
      return;
    }
    if (!overview) overview = {pos:fg.camera().position.clone(),target:fg.controls().target.clone()};
    const pos = new THREE.Vector3(n.x,n.y,n.z).multiplyScalar(.55);
    const view = pos.clone().add(new THREE.Vector3(180,125,window.innerWidth < 650 ? 625 : 455));
    setCamera(view,pos,480);
  }

  function setFilter(filter) {
    wake();
    hoverId = null;
    const restore = activeFilter !== 'all' && filter === 'all';
    activeFilter = filter;
    if (restore) focusDomain('all');
    refreshStyles();
  }

  function resetView() {
    wake();
    selectedId = null;
    hoverId = null;
    stopAutoOrbit();
    if (fg) fg.cameraPosition({ ...DEFAULT_CAM }, { x: 0, y: 0, z: 0 }, reducedMotion ? 0 : 750);
    refreshStyles();
    listeners.onSelect(null);
  }

  function jolt() {
    wake();
    if (!fg) return;
    fg.d3ReheatSimulation();
  }

  function zoomBy(factor) {
    wake();
    if (!fg) return;
    stopAutoOrbit();
    const pos = fg.cameraPosition();
    const scale = 1 / factor;
    fg.cameraPosition({ x: pos.x * scale, y: pos.y * scale, z: pos.z * scale }, undefined, reducedMotion ? 0 : 220);
  }

  function setCamera(pos, lookAt = { x: 0, y: 0, z: 0 }, ms = 0) {
    wake();
    stopAutoOrbit();
    if (fg) fg.cameraPosition(pos, lookAt, reducedMotion ? 0 : ms);
  }

  function applyPipiConfig(patch = {}) {
    wake();
    const THREE = window.THREE;
    Object.assign(pipiState, patch);
    window.PIPI_CORE_CONFIG.current = { ...pipiState };

    if (pipiMat && patch.brightness !== undefined) {
      const b = Math.max(0.5, Math.min(2.2, Number(pipiState.brightness)));
      pipiMat.color.setScalar(b * .54);
      pipiMat.needsUpdate = true;
    }
    if (pipiSprite && patch.size !== undefined) {
      const sz = Number(pipiState.size);
      pipiSprite.scale.set(54 * sz, 54 * sz, 1);
    }
    if (patch.glowColor && THREE) {
      const preset = PIPI_GLOW_PRESETS[pipiState.glowColor] || PIPI_GLOW_PRESETS.ice;
      if (pipiPulseMat) {
        if (pipiPulseMat.map) pipiPulseMat.map.dispose();
        pipiPulseMat.map = createNebulaTexture(preset.inner, preset.mid);
        pipiPulseMat.needsUpdate = true;
      }
      if (pipiRingMats.length === 3) {
        pipiRingMats[0].color.set(preset.ring1);
        pipiRingMats[1].color.set(preset.ring1);
        pipiRingMats[2].color.set(preset.ring2);
      }
    }
    window.PORTFOLIO_HOOKS?.emit('pipi:change', { config: { ...pipiState } });
    return { ...pipiState };
  }

  function getPipiConfig() {
    return { ...pipiState };
  }

  function resetPipiConfig() {
    return applyPipiConfig({ ...PIPI_DEFAULT_CONFIG });
  }

  function getBloomInfo() {
    if (!fg) return null;
    const composer = fg.postProcessingComposer();
    const passes = (composer && composer.passes) ? composer.passes : [];
    const hasBloom = passes.some(p => p.constructor && p.constructor.name === 'UnrealBloomPass');
    return {
      pixelRatio: fg.renderer().getPixelRatio(),
      brightWidth: bloomPass?.renderTargetBright.width,
      brightHeight: bloomPass?.renderTargetBright.height,
      passCount: passes.length,
      hasUnrealBloomPass: hasBloom,
      passNames: passes.map(p => (p.constructor && p.constructor.name) || 'Pass'),
      strength: bloomPass ? bloomPass.strength : null,
      radius: bloomPass ? bloomPass.radius : null,
      threshold: bloomPass ? bloomPass.threshold : null,
    };
  }

  window.GRAPH_3D = {
    isWebGLAvailable,
    init,
    resize,
    updateHud,
    selectNode,
    setHover,
    setFilter,
    focusDomain,
    locate,
    resetView,
    jolt,
    zoomBy,
    setCamera,
    getBloomInfo,
    setPipiConfig: applyPipiConfig,
    getPipiConfig,
    resetPipiConfig,
    on(evt, fn) {
      if (evt === 'select') listeners.onSelect = fn;
      if (evt === 'hover') listeners.onHover = fn;
    },
  };
})();
