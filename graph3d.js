// 江涛个人作品集 V7 · 真 3D 体积星空 + UnrealBloomPass 后处理辉光
(() => {
  const { nodes: CORE_NODES, edges: CORE_EDGES } = window.PORTFOLIO_DATA;
  const CONSTELLATION = window.OBSIDIAN_CONSTELLATION || { nodes: [], links: [] };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PIPI_ACTIONS = [
    { id: 'e02', label: 'E02 开心', file: 'assets/pipi-sprites/e02.webp', frames: 18, fps: 12 },
    { id: 'e15', label: 'E15 兔耳收放', file: 'assets/pipi-sprites/e15.webp', frames: 18, fps: 12 },
    { id: 'e06', label: 'E06 得意', file: 'assets/pipi-sprites/e06.webp', frames: 18, fps: 11 },
    { id: 'p07', label: 'P07 叼鸡腿', file: 'assets/pipi-sprites/p07.webp', frames: 18, fps: 11 },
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
  let pipiTexCache = {};
  let pipiActiveAction = PIPI_ACTIONS[0];
  let pipiStartTime = performance.now();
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
    const scale = 0.118;
    sprite.scale.set(canvas.width * scale, canvas.height * scale, 1);
    return sprite;
  }

  function buildNodeObject(node) {
    const THREE = window.THREE;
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
      floatGroup.add(pipiPulseGlow);

      // Animated transparent sprite sheet for Pipi (luminous, crisp, never blown out)
      pipiActiveAction = PIPI_ACTIONS.find(a => a.id === pipiState.action) || PIPI_ACTIONS[0];
      const pipiTex = loadPipiActionTexture(pipiActiveAction);
      pipiMat = new THREE.SpriteMaterial({
        map: pipiTex,
        color: new THREE.Color(pipiState.brightness, pipiState.brightness, pipiState.brightness),
        transparent: true,
        depthWrite: false,
        depthTest: false,
        fog: false,
        toneMapped: false,
      });
      pipiSprite = new THREE.Sprite(pipiMat);
      pipiSprite.scale.set(26 * pipiState.size, 26 * pipiState.size, 1);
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
      rings.add(r0, r1, r2);
      group.add(rings);
      orbitalRings = rings;

      // Compact label tucked close under the bottom ring
      pipiLabelSprite = createTextSprite('江涛 · PIPI', '#f1f5f9', 24, preset.ring1);
      pipiLabelSprite.userData.isLabel = true;
      pipiLabelSprite.position.set(0, -23.5, 0);
      pipiLabelSprite.renderOrder = 1000;
      group.add(pipiLabelSprite);

      return group;
    }

    const bgWeight = typeof node.weight === 'number' ? node.weight : 1.0;
    const radius = node.tier === 1 ? 6.2
      : node.tier === 2 ? 7.6
      : node.tier === 3 ? 2.8
      : Math.max(0.85, Math.min(1.9, 0.85 + ((bgWeight - 0.8) / 1.4) * 1.05));

    // True 3D lit crystal/glass spheres for tier 1/2, glossy lit spheres for tier 3/4
    const baseOpacity = node.isBg ? (node.recent7d ? 0.92 : 0.68) : 1;
    const tintColor = node.isBg && node.recent7d
      ? new THREE.Color(col).lerp(new THREE.Color('#ffffff'), 0.22)
      : new THREE.Color(col);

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
        emissiveIntensity: node.isBg ? (node.recent7d ? 0.34 : 0.20) : 0.26,
        specular: 0xe0f2fe,
        shininess: node.tier === 3 ? 65 : 38,
        transparent: node.isBg,
        opacity: baseOpacity,
      });
    }
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(radius, node.tier <= 2 ? 24 : 12, node.tier <= 2 ? 24 : 12), coreMat);
    if (node.isBg && node.recent7d) {
      sphere.userData.recent7dPulse = true;
      sphere.userData.pulsePhase = (node.id.charCodeAt(node.id.length - 1) || 0) * 0.37;
    }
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
      const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(radius * 1.56, 1), shellMat);
      const seed = (node.id.charCodeAt(node.id.length - 1) || 1);
      shell.rotation.set(seed * 0.4, seed * 0.7, seed * 0.25);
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
        const eqRing = new THREE.Mesh(new THREE.TorusGeometry(radius * 1.88, 0.16, 6, 48), ringMat);
        eqRing.rotation.set(Math.PI * 0.34 + (seed % 3) * 0.18, seed * 0.5, 0.15);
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
        node.tier === 2 ? 28 : 24,
        col
      );
      labelSprite.userData.isLabel = true;
      labelSprite.position.set(0, radius + 15.5, 0);
      group.add(labelSprite);
    }

    return group;
  }

  function activeId() { return hoverId || selectedId; }

  function nodeMatchesFilter(n) {
    return activeFilter === 'all' || n.tier === 0 || n.domain === activeFilter;
  }

  function updateHud() {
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
        noteEl.textContent = `已同步 Obsidian 脱敏结构 · ${m.totalNodes} 张卡（近30天更新 ${m.recent30dCount}）· 仅领域/时间/拓扑`;
      } else if (CONSTELLATION.note) {
        noteEl.textContent = CONSTELLATION.note;
      }
    }
    if (!focusEl) return;
    const aid = activeId();
    if (aid && byId[aid]) {
      const n = byId[aid];
      focusEl.textContent = `FOCUS: ${n.idx ? n.idx + ' ' : ''}${n.label} · ${adj[aid]?.size || 0} LINKS`;
    } else if (activeFilter !== 'all') {
      const names = { sys: '业务系统', core: '知识与转译', vis: '视觉与表达' };
      focusEl.textContent = `FILTER: ${names[activeFilter]} · 拖动旋转星空`;
    } else {
      focusEl.textContent = '3D 星空 · 拖动旋转 · 滚轮缩放 · 点击星辰探索';
    }
  }

  function refreshStyles() {
    if (!fg) return;
    const aid = activeId();
    const lit = aid && adj[aid] ? new Set([aid, ...adj[aid]]) : null;

    fg.linkColor(l => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      const hot = aid && (s === aid || t === aid);
      if (hot) return COLORS[byId[aid]?.domain] || COLORS.core;
      if (aid) return 'rgba(148,163,184,0.08)';
      if (activeFilter !== 'all') {
        const sn = byId[s], tn = byId[t];
        if (!sn || !tn || (!nodeMatchesFilter(sn) || !nodeMatchesFilter(tn))) {
          return 'rgba(148,163,184,0.06)';
        }
      }
      if (l.isBg) return 'rgba(148,163,184,0.28)';
      const tn = byId[t];
      return (tn && tn.domain === 'sys') ? '#2dd4bf'
        : (tn && tn.domain === 'vis') ? '#fb923c'
        : '#38bdf8';
    });

    fg.linkOpacity(aid ? 0.85 : 0.44);

    fg.linkWidth(l => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      if (aid && (s === aid || t === aid)) return 0.72;
      return l.isBg ? 0.24 : 0.34;
    });

    fg.linkDirectionalParticles(l => {
      if (reducedMotion) return 0;
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      if (aid && (s === aid || t === aid)) return 2;
      return l.isBg ? 0 : 2;
    });

    nodes.forEach(n => {
      if (!n.__threeObj) return;
      const isLit = lit ? lit.has(n.id) : nodeMatchesFilter(n);
      n.__threeObj.traverse(child => {
        if (child.isSprite && child.userData.isLabel) {
          child.material.opacity = isLit ? 0.96 : 0.14;
        }
      });
    });

    updateHud();
  }

  function startLoop() {
    if (animRaf) return;
    const tick = () => {
      if (!fg) return;
      if (orbitalRings && !reducedMotion) {
        orbitalRings.rotation.y += 0.004;
        orbitalRings.rotation.z += 0.0018;
      }
      if (armillaryGroup && !reducedMotion) {
        armillaryGroup.rotation.y += 0.00025;
      }
      if (!reducedMotion && rotatingShells.length) {
        for (let i = 0; i < rotatingShells.length; i++) {
          const s = rotatingShells[i];
          s.mesh.rotation.x += s.rx;
          s.mesh.rotation.y += s.ry;
          s.mesh.rotation.z += s.rz;
        }
      }
      if (pipiFloatGroup) {
        const elapsed = (performance.now() - pipiStartTime) * 0.001;
        const speed = Math.max(0, pipiState.pulseSpeed);
        const pulse = speed > 0 ? (0.5 + 0.5 * Math.sin(elapsed * speed * 1.8)) : 0.65;

        // Animated sprite sheet ping-pong playback (smooth & seamless)
        if (pipiMat && pipiMat.map && pipiActiveAction && pipiActiveAction.frames > 1) {
          const n = pipiActiveAction.frames;
          const period = n * 2 - 2;
          const raw = Math.floor(elapsed * (pipiActiveAction.fps || 12)) % period;
          const frame = raw < n ? raw : period - raw;
          pipiMat.map.offset.x = frame / n;
        }

        // Dynamic breathing pulse glow behind Pipi + synced dual orbital rings
        const sz = pipiState.size;
        if (pipiPulseGlow && pipiPulseMat) {
          const glowScale = (32 + pulse * 10) * sz;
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
          pipiFloatGroup.position.y = Math.abs(Math.sin(beat)) * 1.6 * amp;
          if (pipiSprite) {
            const sway = Math.sin(beat * 0.5) * 0.095 * amp;
            const squash = Math.sin(beat * 2) * 0.032 * amp;
            pipiMat.rotation = sway;
            pipiSprite.scale.set(26 * sz * (1 + squash), 26 * sz * (1 - squash), 1);
          }
        } else {
          pipiFloatGroup.position.y = Math.sin(elapsed * 1.2) * 0.35;
          if (pipiSprite) {
            pipiMat.rotation = 0;
            pipiSprite.scale.set(26 * sz, 26 * sz, 1);
          }
        }
      }
      if (!reducedMotion) {
        const tPulse = (performance.now() - pipiStartTime) * 0.0022;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          if (n.isBg && n.recent7d && n.__threeObj) {
            const first = n.__threeObj.children[0];
            if (first && first.userData && first.userData.recent7dPulse && first.material) {
              first.material.opacity = 0.62 + 0.30 * (0.5 + 0.5 * Math.sin(tPulse + first.userData.pulsePhase));
            }
          }
        }
      }
      if (autoOrbit && !selectedId && !hoverId && document.body.dataset.mode === '3d') {
        orbitAngle += 0.0009;
        fg.cameraPosition({ x: Math.sin(orbitAngle) * DEFAULT_ORBIT_R, y: DEFAULT_CAM.y, z: Math.cos(orbitAngle) * DEFAULT_ORBIT_R }, { x: 0, y: 0, z: 0 });
      }
      animRaf = requestAnimationFrame(tick);
    };
    animRaf = requestAnimationFrame(tick);
  }

  function stopAutoOrbit() {
    autoOrbit = false;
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
      .nodeLabel(n => {
        if (n.isBg) {
          const base = n.domainName ? `${n.domainName} · 匿名卡` : (n.kind || n.label);
          const mo = n.month ? ` · ${n.month}` : '';
          const rec = n.recent7d ? '（近7天更新）' : '';
          return `${base}${mo}${rec}`;
        }
        return `${n.idx ? n.idx + ' ' : ''}${n.label}`;
      })
      .nodeThreeObject(buildNodeObject)
      .linkCurvature(0.18)
      .linkOpacity(0.44)
      .linkDirectionalParticleSpeed(0.0055)
      .linkDirectionalParticleWidth(1.35)
      .linkDirectionalParticleColor(l => {
        const t = typeof l.target === 'object' ? l.target : byId[l.target];
        return (t && COLORS[t.domain]) || '#e0f2fe';
      })
      .onNodeHover(node => {
        hoverId = node ? node.id : null;
        container.style.cursor = node ? 'pointer' : 'grab';
        refreshStyles();
        listeners.onHover(hoverId && !node?.isBg ? hoverId : null);
      })
      .onNodeClick(node => {
        if (!node || node.isBg) return;
        stopAutoOrbit();
        selectNode(node.id, true);
      })
      .onBackgroundClick(() => {
        selectedId = null;
        refreshStyles();
        listeners.onSelect(null);
      });

    // Real UnrealBloomPass post-processing (refined, crisp speculars, Pipi never blown out)
    if (window.THREE.UnrealBloomPass) {
      bloomPass = new window.THREE.UnrealBloomPass(
        new window.THREE.Vector2(Math.max(300, rect.width), Math.max(280, rect.height)),
        0.68, // strength
        0.52, // radius
        0.24  // threshold
      );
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

    initialized = true;
    refreshStyles();
    startLoop();
    return true;
  }

  function resize() {
    if (!fg || !container) return;
    const rect = container.getBoundingClientRect();
    const w = Math.max(280, rect.width);
    const h = Math.max(260, rect.height);
    fg.width(w).height(h);
    if (bloomPass) bloomPass.resolution.set(w, h);
  }

  function flyTo(node, dist = 235) {
    if (!fg || !node) return;
    const x = node.x || 0, y = node.y || 0, z = node.z || 0;
    const hyp = Math.hypot(x, y, z) || 1;
    const distRatio = 1 + dist / hyp;
    // Shift camera target slightly right so focused star sits centered in visible left canvas beside drawer
    const desktopOffset = window.innerWidth > 820 ? 52 : 0;
    fg.cameraPosition(
      { x: x * distRatio + desktopOffset, y: y * distRatio + 28, z: z * distRatio },
      { x: x + desktopOffset * 0.72, y, z },
      reducedMotion ? 0 : 850
    );
  }

  function selectNode(id, doZoom = true) {
    selectedId = id;
    stopAutoOrbit();
    refreshStyles();
    const n = id ? byId[id] : null;
    if (n && doZoom && !n.isBg) {
      flyTo(n, n.tier === 0 ? 360 : 235);
    }
    listeners.onSelect(n && !n.isBg ? n : null);
  }

  function setHover(id) {
    hoverId = id;
    refreshStyles();
  }

  function setFilter(filter) {
    activeFilter = filter;
    refreshStyles();
  }

  function resetView() {
    selectedId = null;
    hoverId = null;
    stopAutoOrbit();
    if (fg) fg.cameraPosition({ ...DEFAULT_CAM }, { x: 0, y: 0, z: 0 }, reducedMotion ? 0 : 750);
    refreshStyles();
    listeners.onSelect(null);
  }

  function jolt() {
    if (!fg) return;
    fg.d3ReheatSimulation();
  }

  function zoomBy(factor) {
    if (!fg) return;
    stopAutoOrbit();
    const pos = fg.cameraPosition();
    const scale = 1 / factor;
    fg.cameraPosition({ x: pos.x * scale, y: pos.y * scale, z: pos.z * scale }, undefined, 220);
  }

  function setCamera(pos, lookAt = { x: 0, y: 0, z: 0 }, ms = 0) {
    stopAutoOrbit();
    if (fg) fg.cameraPosition(pos, lookAt, ms);
  }

  function loadPipiActionTexture(action) {
    const THREE = window.THREE;
    if (pipiTexCache[action.id]) return pipiTexCache[action.id];
    const loader = new THREE.TextureLoader();
    const tex = loader.load(action.file);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(1 / action.frames, 1);
    tex.offset.set(0, 0);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    pipiTexCache[action.id] = tex;
    return tex;
  }

  function applyPipiConfig(patch = {}) {
    const THREE = window.THREE;
    Object.assign(pipiState, patch);
    window.PIPI_CORE_CONFIG.current = { ...pipiState };

    if (patch.action) {
      const next = PIPI_ACTIONS.find(a => a.id === patch.action);
      if (next) {
        pipiActiveAction = next;
        if (pipiMat) {
          pipiMat.map = loadPipiActionTexture(next);
          pipiMat.needsUpdate = true;
        }
      }
    }
    if (pipiMat && patch.brightness !== undefined) {
      const b = Math.max(0.5, Math.min(2.2, Number(pipiState.brightness)));
      pipiMat.color.setRGB(b, b, b);
      pipiMat.needsUpdate = true;
    }
    if (pipiSprite && patch.size !== undefined) {
      const sz = Number(pipiState.size);
      pipiSprite.scale.set(26 * sz, 26 * sz, 1);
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
