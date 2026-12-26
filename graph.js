// 江涛个人作品集 V7 · 高阶 2D Canvas 力导向交互星图引擎
(() => {
  const { nodes: RAW_NODES, edges: EDGES } = window.PORTFOLIO_DATA;
  const NODES = RAW_NODES.map(n => ({ ...n, x: 0, y: 0, vx: 0, vy: 0 }));
  const C = window.CARD_INDEX;
  // Fixed seeds avoid adding hundreds of bodies to the pairwise paper solver.
  const specks = C.cards.map((n,i) => {
    const a = 2.399963 * i, r = 68 + 324 * Math.sqrt((i+.5)/C.cards.length);
    return { ...n, x:Math.cos(a)*r, y:Math.sin(a)*r, phase:C.phaseOf(n.id), r:1.15+((n.weight??1)-.8)*1.2 };
  });
  const byId = Object.fromEntries([...NODES,...specks].map(n => [n.id,n]));
  const adj = Object.fromEntries(C.related);
  const relationCount = [...C.related.values()].reduce((sum, ids) => sum + ids.size, 0) / 2;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const wrap = document.getElementById('canvas-wrap');
  const cv = document.getElementById('graph-canvas');
  const ctx = cv.getContext('2d');

  let W = 800, H = 560, dpr = 1;
  let hoverId = null;
  let selectedId = null;
  let activeFilter = 'all';
  let dragNode = null;
  let isPanning = false;
  let panStart = { x: 0, y: 0, camX: 0, camY: 0 };
  let moved = false, pointer = null, tolerance = 4;
  let time = 0;

  // Camera state (world space -> screen space around center)
  const cam = { x: 0, y: 0, zoom: 1, tx: 0, ty: 0, tzoom: 1 };
  let listeners = { onSelect: () => {}, onHover: () => {} };

  function isDark() { return document.body.dataset.theme === 'dark'; }

  function palette() {
    if (isDark()) {
      return {
        ink: '#eef2f7',
        muted: '#8d9bb2',
        edge: 'rgba(148,163,184,0.20)',
        edgeHot: '#60a5fa',
        pulse: '#f8fafc',
        reticle: 'rgba(148,163,184,0.065)',
        ringBg: '#0b1018',
        labelBg: 'rgba(11,16,24,0.78)',
        domain: { core: '#60a5fa', sys: '#2dd4bf', vis: '#fb923c' },
        coreText: '#081020',
      };
    }
    return {
      ink: '#16181d',
      muted: '#5c6270',
      edge: 'rgba(22,24,29,0.14)',
      edgeHot: '#1e40af',
      pulse: '#1e40af',
      reticle: 'rgba(22,24,29,0.055)',
      ringBg: '#f4f3ef',
      labelBg: 'rgba(244,243,239,0.82)',
      domain: { core: '#1e40af', sys: '#0f766e', vis: '#b45309' },
      coreText: '#ffffff',
    };
  }

  function resize() {
    const rect = wrap.getBoundingClientRect();
    W = Math.max(280, rect.width);
    H = Math.max(260, rect.height);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px';
    cv.style.height = H + 'px';
    if (W < 520 && !selectedId && Math.abs(cam.tzoom - 1) < 0.05) {
      cam.zoom = 0.64;
      cam.tzoom = 0.64;
    }
  }

  function seedPositions(spread = 1) {
    const minDim = Math.min(W, H);
    const angles = {
      d_sys: -2.42, d_kb: -0.70, d_vis: 1.48,
      m02: -2.76, m03: -1.96, m01: -1.12, m04: -0.22, m05: 0.78, m06: 1.98,
    };
    NODES.forEach((n, i) => {
      if (n.tier === 0) {
        n.x = 0; n.y = 0;
      } else if (n.tier === 1) {
        const a = angles[n.id];
        const r = minDim * 0.21 * spread;
        n.x = Math.cos(a) * r;
        n.y = Math.sin(a) * r;
      } else if (n.tier === 2) {
        const a = angles[n.id];
        const r = minDim * 0.36 * spread;
        n.x = Math.cos(a) * r;
        n.y = Math.sin(a) * r * 0.92;
      } else {
        const parentId = EDGES.find(e => e[1] === n.id)?.[0] || 'me';
        const p = byId[parentId];
        const a = i * 2.39996 + 0.35;
        n.x = (p.x || 0) + Math.cos(a) * 68 * spread;
        n.y = (p.y || 0) + Math.sin(a) * 60 * spread;
      }
      n.vx = 0; n.vy = 0;
    });
  }

  function screenToWorld(sx, sy) {
    return {
      x: (sx - W / 2) / cam.zoom + cam.x,
      y: (sy - H / 2) / cam.zoom + cam.y,
    };
  }

  let pinId, previousView;
  function activeId() {
    return dragNode ? dragNode.id : (selectedId || pinId || hoverId);
  }

  function updateHud() {
    if (document.body.dataset.mode !== '2d') return;
    const aid = activeId();
    document.getElementById('hud-nodes').textContent = C.all.length;
    document.getElementById('hud-edges').textContent = relationCount;
    document.getElementById('hud-zoom').textContent = Math.round(cam.zoom * 100) + '%';

    const focusEl = document.getElementById('hud-focus');
    if (aid) {
      const n = byId[aid];
      focusEl.textContent = `FOCUS: ${n.idx ? n.idx + ' ' : ''}${n.label} · ${adj[aid].size} LINKS`;
    } else if (activeFilter !== 'all') {
      const names = { sys: '业务系统', core: '知识与转译', vis: '视觉与表达' };
      focusEl.textContent = `FILTER: ${names[activeFilter]} · 点击节点查看详情`;
    } else {
      focusEl.textContent = 'OVERVIEW · 拖动节点或点击左侧索引';
    }
  }

  function stepPhysics() {
    const minDim = Math.min(W, H);
    const maxR = Math.max(240, minDim * 0.56);

    // Repulsion
    for (let i = 0; i < NODES.length; i++) {
      for (let j = i + 1; j < NODES.length; j++) {
        const a = NODES[i], b = NODES[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const d2 = dx * dx + dy * dy + 0.1;
        const d = Math.sqrt(d2);
        const minDist = (a.tier === 3 && b.tier === 3) ? 74 : 98;
        if (d < 240) {
          const strength = (a.tier < 3 && b.tier < 3) ? 3100 : 1850;
          const f = strength / d2;
          const fx = (dx / d) * f, fy = (dy / d) * f;
          if (a !== dragNode) { a.vx -= fx; a.vy -= fy; }
          if (b !== dragNode) { b.vx += fx; b.vy += fy; }
        }
        if (d < minDist) {
          const push = (minDist - d) * 0.045;
          const px = (dx / d) * push, py = (dy / d) * push;
          if (a !== dragNode) { a.vx -= px; a.vy -= py; }
          if (b !== dragNode) { b.vx += px; b.vy += py; }
        }
      }
    }

    // Springs
    EDGES.forEach(([ai, bi]) => {
      const a = byId[ai], b = byId[bi];
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.sqrt(dx * dx + dy * dy) || 1;
      const isCross = (a.tier === 2 && b.tier === 2);
      const rest = isCross ? minDim * 0.37
        : (a.tier === 0 || b.tier === 0) ? minDim * 0.22
        : (a.tier === 3 || b.tier === 3) ? 80
        : minDim * 0.21;
      const k = isCross ? 0.008 : 0.028;
      const f = (d - rest) * k;
      const fx = (dx / d) * f, fy = (dy / d) * f;
      if (a !== dragNode) { a.vx += fx; a.vy += fy; }
      if (b !== dragNode) { b.vx -= fx; b.vy -= fy; }
    });

    // Centering + damping + breathing
    NODES.forEach((n, i) => {
      if (n === dragNode) { n.vx = 0; n.vy = 0; return; }
      const pull = n.tier === 0 ? 0.036 : (n.tier === 1 ? 0.006 : 0.004);
      n.vx += -n.x * pull;
      n.vy += -n.y * pull;

      if (!reducedMotion) {
        n.vx += Math.cos(time * 0.65 + i * 1.9) * 0.015;
        n.vy += Math.sin(time * 0.55 + i * 1.4) * 0.015;
      }

      n.vx *= 0.84;
      n.vy *= 0.84;
      n.x += n.vx;
      n.y += n.vy;

      // Soft outer boundary so nothing drifts away forever
      const dist = Math.hypot(n.x, n.y);
      if (dist > maxR) {
        n.x = (n.x / dist) * maxR;
        n.y = (n.y / dist) * maxR;
      }
    });

    // Smooth camera lerp
    const lerp = reducedMotion ? 1 : 0.12;
    cam.x += (cam.tx - cam.x) * lerp;
    cam.y += (cam.ty - cam.y) * lerp;
    const prevZ = cam.zoom;
    cam.zoom += (cam.tzoom - cam.zoom) * lerp;
    if (Math.abs(cam.zoom - prevZ) > 0.001) {
      document.getElementById('hud-zoom').textContent = Math.round(cam.zoom * 100) + '%';
    }
  }

  // Quadratic Bezier point helper
  function quadPoint(a, c, b, t) {
    const mt = 1 - t;
    return {
      x: mt * mt * a.x + 2 * mt * t * c.x + t * t * b.x,
      y: mt * mt * a.y + 2 * mt * t * c.y + t * t * b.y,
    };
  }

  function controlPoint(a, b, idx, isCross) {
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const dx = b.x - a.x, dy = b.y - a.y;
    const d = Math.hypot(dx, dy) || 1;
    const sign = idx % 2 === 0 ? 1 : -1;
    const curve = isCross ? Math.min(46, d * 0.22) : Math.min(18, d * 0.09);
    return { x: mx - (dy / d) * curve * sign, y: my + (dx / d) * curve * sign };
  }

  function nodeMatchesFilter(n) {
    return C.matches(n,activeFilter);
  }

  let frame = 0, visible = false;
  function syncLoop() {
    const active = visible && !document.hidden && document.body.dataset.mode === '2d' && document.body.dataset.drawer !== 'open';
    if (active && !frame) frame = requestAnimationFrame(draw);
    if (visible && !document.hidden && document.body.dataset.mode === '2d' && document.body.dataset.drawer === 'open') {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      draw(false);
    }
    if (!active && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function draw(animate = true) {
    time += reducedMotion ? 0 : 0.016;
    if (document.body.dataset.drawer !== 'open') stepPhysics();

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const P = palette();
    const aid = activeId();
    const lit = aid ? C.network(aid) : null;

    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);

    // Delicate concentric reticle rings around profile node
    const me = byId.me;
    const minDim = Math.min(W, H);
    ctx.save();
    ctx.strokeStyle = P.reticle;
    ctx.lineWidth = 1 / cam.zoom;
    [0.21, 0.36, 0.50].forEach((f, idx) => {
      ctx.beginPath();
      if (idx === 2) ctx.setLineDash([4, 6]);
      else ctx.setLineDash([]);
      ctx.arc(me.x, me.y, minDim * f, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();

    if (aid) for (const link of C.projectLinks) {
      if (link.id !== aid && link.card !== aid) continue;
      const a = byId[link.id], b = byId[link.card];
      ctx.strokeStyle = link.applied ? '#04765b' : '#95347f';
      ctx.lineWidth = 1.6 / cam.zoom;
      ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
    }
    if (aid && byId[aid]?.isBg) {
      ctx.strokeStyle = P.edgeHot;
      ctx.lineWidth = 1.5 / cam.zoom;
      for (const id of adj[aid]) {
        ctx.beginPath();
        ctx.moveTo(byId[aid].x,byId[aid].y);
        ctx.lineTo(byId[id].x,byId[id].y);
        ctx.stroke();
      }
    }
    for (const n of specks) {
      const bright = lit ? lit.has(n.id) : nodeMatchesFilter(n);
      ctx.globalAlpha = bright ? (lit || C.state.filters.size ? 1 : .46) : .07;
      ctx.fillStyle = C.phases[n.phase][3];
      ctx.fillRect(n.x-n.r,n.y-n.r,n.r*2,n.r*2);
      if (bright) drawMarks(n);
    }
    ctx.globalAlpha = 1;

    // Edges (Quadratic Bezier micro-arcs + flowing light pulses)
    EDGES.forEach(([ai, bi], idx) => {
      const a = byId[ai], b = byId[bi];
      const isCross = (a.tier === 2 && b.tier === 2);
      const hot = aid && (ai === aid || bi === aid);
      const filterLit = nodeMatchesFilter(a) && nodeMatchesFilter(b);
      const dim = aid ? !hot : !filterLit;

      const cp = controlPoint(a, b, idx, isCross);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(cp.x, cp.y, b.x, b.y);
      if (isCross) ctx.setLineDash([4, 5]);
      ctx.strokeStyle = hot ? P.domain[byId[aid].domain] || P.edgeHot : P.edge;
      ctx.lineWidth = (hot ? 1.9 : 1.05) / Math.max(0.85, Math.sqrt(cam.zoom));
      ctx.globalAlpha = dim ? 0.12 : (hot ? 0.92 : 0.72);
      ctx.stroke();

      // Flowing pulse bead
      if (!reducedMotion && (hot || (!aid && a.tier === 0 && activeFilter === 'all'))) {
        const speed = hot ? 0.52 : 0.22;
        const t = (time * speed + idx * 0.21) % 1;
        const pt = quadPoint(a, cp, b, t);
        ctx.setLineDash([]);
        ctx.globalAlpha = hot ? 0.95 : 0.45;
        ctx.fillStyle = hot ? P.pulse : P.domain[b.domain];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, hot ? 3 : 2, 0, Math.PI * 2);
        ctx.fill();
        if (hot && isDark()) {
          ctx.globalAlpha = 0.28;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 7.5, 0, Math.PI * 2);
          ctx.fillStyle = P.domain[byId[aid].domain] || P.edgeHot;
          ctx.fill();
        }
      }
      ctx.restore();
    });

    // Nodes
    NODES.forEach(n => {
      const isFocus = n.id === aid;
      const isLit = aid ? lit.has(n.id) : nodeMatchesFilter(n);
      const col = P.domain[n.domain];

      ctx.save();
      ctx.globalAlpha = isLit ? 1 : 0.14;

      // Soft ambient glow halo (enhanced in dark mode)
      if (isFocus || n.tier === 0 || (isDark() && n.tier <= 2 && isLit)) {
        const haloR = n.r + (isFocus ? 14 : (n.tier === 0 ? 11 : 7));
        const grad = ctx.createRadialGradient(n.x, n.y, n.r * 0.4, n.x, n.y, haloR);
        grad.addColorStop(0, col);
        grad.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.globalAlpha = isLit ? (isFocus ? 0.34 : (isDark() ? 0.20 : 0.11)) : 0.02;
        ctx.fill();
        ctx.globalAlpha = isLit ? 1 : 0.14;
      }

      // Node shape
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      if (n.tier === 0) {
        ctx.fillStyle = col;
        ctx.fill();
      } else if (n.tier === 2) {
        ctx.fillStyle = P.ringBg;
        ctx.fill();
        ctx.lineWidth = isFocus ? 2.6 : 1.8;
        ctx.strokeStyle = col;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(n.x, n.y, isFocus ? 5.2 : 4.2, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
      } else if (n.tier === 1) {
        ctx.fillStyle = P.ringBg;
        ctx.fill();
        ctx.lineWidth = isFocus ? 2.2 : 1.5;
        ctx.strokeStyle = col;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(n.x, n.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
      } else {
        ctx.fillStyle = col;
        ctx.fill();
      }

      drawMarks(n);
      // Labels
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if (n.tier === 0) {
        ctx.fillStyle = P.coreText;
        ctx.font = '700 12px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
        ctx.fillText(n.label, n.x, n.y + 0.5);
      } else {
        const compact = cam.zoom < .9;
        if (compact && n.tier === 3 && !isFocus) {
          n.labelWidth = 0;
          ctx.restore();
          return;
        }
        const fontSize = compact ? Math.min(18, 11.5/cam.zoom) : n.tier===3 ? 11.5 : 12.5;
        const weight = n.tier === 2 ? 700 : 500;
        const text = compact && n.idx ? n.idx + ' ' + n.paperLabel
          : n.idx ? `${n.idx} ${n.short || n.label}` : n.label;
        ctx.font = `${weight} ${fontSize}px "PingFang SC","Microsoft YaHei",system-ui,sans-serif`;

        n.labelHeight = fontSize + 4;
        n.labelOffset = n.labelHeight/2 + 5;
        const ly = n.y + n.r + n.labelOffset;
        const w = ctx.measureText(text).width + 8;
        n.labelWidth = w;
        if (isFocus || n.tier <= 2) {
          ctx.fillStyle = P.labelBg;
          ctx.beginPath();
          ctx.roundRect(n.x - w / 2, ly - n.labelHeight/2, w, n.labelHeight, 4);
          ctx.fill();
        }
        ctx.fillStyle = (isFocus || n.tier <= 2) ? P.ink : P.muted;
        ctx.fillText(text, n.x, ly);
      }
      ctx.restore();
    });

    ctx.restore();
    if (animate !== false) frame = requestAnimationFrame(draw);
  }

  function drawMarks(n) {
    const x = n.x, y = n.y, z = cam.zoom;
    const r = n.isBg ? 6/z : n.r+3/z;
    ctx.lineWidth = 1.3/z;
    if (n.phase && n.phase !== 'collected') {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = C.phases[n.phase][3];
      if (n.phase !== 'tested') {
        ctx.shadowColor = C.phases[n.phase][2];
        ctx.shadowBlur = 5;
      }
    }
    if (n.phase === 'draft') {
      ctx.beginPath(); ctx.moveTo(x-r,y); ctx.lineTo(x+r,y);
      ctx.moveTo(x,y-r); ctx.lineTo(x,y+r); ctx.stroke();
    }
    if (n.phase === 'method') {
      ctx.beginPath();
      ctx.moveTo(x,y-r); ctx.lineTo(x+r,y); ctx.lineTo(x,y+r); ctx.lineTo(x-r,y);
      ctx.closePath(); ctx.stroke();
    }
    if (n.phase === 'tested' || C.has(n.id,'cited')) {
      const size = r;
      ctx.beginPath(); ctx.moveTo(x,y-size); ctx.lineTo(x+size,y+size*.7);
      ctx.lineTo(x-size,y+size*.7); ctx.closePath(); ctx.stroke();
    }
    if (n.phase === 'practice' || C.evidence.has(n.id)) {
      if (!n.phase) ctx.strokeStyle = '#04765b';
      ctx.strokeRect(x-r,y-r,2*r,2*r);
    }
    if (n.phase && n.phase !== 'collected') ctx.shadowBlur = 0;
    if (C.has(n.id,'seen') || n.id === selectedId || n.id === pinId) {
      ctx.strokeStyle = '#2449ae';
      ctx.beginPath(); ctx.arc(x,y,r+3/z,0,Math.PI*2); ctx.stroke();
      if (n.id === selectedId || n.id === pinId) {
        ctx.beginPath(); ctx.arc(x,y,r+6/z,0,Math.PI*2); ctx.stroke();
      }
    }
  }

  const tip = document.getElementById('paper-tip');
  function pick(e) {
    const rect = cv.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const w = screenToWorld(sx, sy);
    let best = null, bestD = Infinity;
    const pad = e.pointerType === 'mouse' ? 5 : 11;
    NODES.forEach(n => {
      const dx = Math.abs(w.x - n.x), dy = Math.abs(w.y - n.y);
      const circle = (Math.hypot(dx, dy) - n.r) * cam.zoom;
      const label = n.labelWidth ? Math.max(dx - n.labelWidth/2,
        Math.abs(w.y - n.y - n.r - n.labelOffset) - n.labelHeight/2) * cam.zoom : Infinity;
      const distance = label <= 0 ? -50 : Math.min(label, circle);
      if (distance < pad && distance <= bestD) { best = n; bestD = distance; }
    });
    for (const n of specks) {
      const d = Math.hypot(w.x-n.x,w.y-n.y)*cam.zoom;
      if (d < pad+2 && d < bestD) { best = n; bestD = d; }
    }
    return { node: best, sx, sy, wx: w.x, wy: w.y };
  }

  cv.addEventListener('pointerdown', e => {
    tip.hidden = true;
    if (!e.isPrimary || e.button !== 0) { moved = true; return; }
    pointer = e.pointerId;
    tolerance = e.pointerType === 'mouse' ? 4 : 9;
    const p = pick(e);
    moved = false;
    if (p.node) {
      dragNode = p.node;
      panStart = { x: p.sx, y: p.sy };
      cv.setPointerCapture(e.pointerId);
      cv.classList.add('dragging');
      updateHud();
    } else {
      isPanning = true;
      panStart = { x: p.sx, y: p.sy, camX: cam.tx, camY: cam.ty };
      cv.setPointerCapture(e.pointerId);
      cv.classList.add('dragging');
    }
  });

  cv.addEventListener('pointermove', e => {
    if (pointer !== null && pointer !== e.pointerId) return;
    const p = pick(e);
    if (dragNode) {
      if (Math.hypot(p.sx - panStart.x, p.sy - panStart.y) > tolerance) moved = true;
      if (!moved) return;
      dragNode.x = p.wx;
      dragNode.y = p.wy;
      return;
    }
    if (isPanning) {
      const dx = p.sx - panStart.x;
      const dy = p.sy - panStart.y;
      if (Math.hypot(dx, dy) > tolerance) moved = true;
      if (!moved) return;
      cam.tx = panStart.camX - dx / cam.zoom;
      cam.ty = panStart.camY - dy / cam.zoom;
      return;
    }
    const nextHover = p.node ? p.node.id : null;
    tip.hidden = !p.node;
    if (p.node) {
      tip.textContent = C.tooltip(p.node);
      tip.style.left = Math.max(0,Math.min(W-270,p.sx+12))+'px';
      tip.style.top = (p.sy+14)+'px';
    }
    if (nextHover !== hoverId) {
      hoverId = nextHover;
      cv.classList.toggle('hovering', !!hoverId);
      updateHud();
      listeners.onHover(hoverId);
    }
  });

  cv.addEventListener('lostpointercapture', e => {
    if (pointer !== e.pointerId) return;
    pointer = dragNode = null;
    isPanning = false;
    cv.classList.remove('dragging');
  });

  cv.addEventListener('pointerup', e => {
    if (pointer !== e.pointerId) return;
    pointer = null;
    const p = pick(e);
    if (Math.hypot(p.sx - panStart.x, p.sy - panStart.y) > tolerance) moved = true;
    if (dragNode) {
      const clicked = !moved ? dragNode.id : null;
      dragNode = null;
      cv.classList.remove('dragging');
      if (clicked) {
        selectNode(clicked, false);
      }
      updateHud();
      return;
    }
    if (isPanning) {
      isPanning = false;
      cv.classList.remove('dragging');
      if (!moved) {
        selectedId = null;
        listeners.onSelect(null);
        updateHud();
      }
    }
  });

  cv.addEventListener('pointerleave', () => {
    tip.hidden = true;
    if (!dragNode && !isPanning && hoverId) {
      hoverId = null;
      cv.classList.remove('hovering');
      updateHud();
      listeners.onHover(null);
    }
  });

  cv.addEventListener('wheel', e => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    zoomBy(factor);
  }, { passive: false });

  function zoomBy(factor) {
    cam.tzoom = Math.max(0.6, Math.min(2.2, cam.tzoom * factor));
    document.getElementById('hud-zoom').textContent = Math.round(cam.tzoom * 100) + '%';
  }

  function focusNode(id, zoomTarget = 1.24) {
    const n = byId[id];
    if (!n) return;
    cam.tx = n.x * 0.65;
    cam.ty = n.y * 0.65;
    cam.tzoom = Math.max(cam.tzoom, zoomTarget);
  }

  function selectNode(id, doZoom = true) {
    hoverId = null;
    selectedId = id;
    if (id && doZoom) focusNode(id, 1.18);
    updateHud();
    listeners.onSelect(id ? byId[id] : null);
  }

  function setHover(id) {
    hoverId = id;
    updateHud();
  }

  let overview;
  function setFilter(filter) {
    hoverId = null;
    if (filter === 'all' && overview) {
      Object.assign(cam,overview);
      overview = null;
    }
    activeFilter = filter;
    updateHud();
  }

  function resetView() {
    selectedId = null;
    hoverId = null;
    const defaultZoom = W < 520 ? 0.64 : 1;
    cam.tx = 0; cam.ty = 0; cam.tzoom = defaultZoom;
    updateHud();
    listeners.onSelect(null);
  }

  function jolt() {
    seedPositions(1.06);
    NODES.forEach(n => {
      if (n.tier === 0) return;
      n.vx = (Math.random() - 0.5) * 4.2;
      n.vy = (Math.random() - 0.5) * 4.2;
    });
  }

  // Public API
  window.GRAPH_ENGINE = {
    nodes: NODES,
    byId,
    updateHud,
    selectNode,
    setHover,
    setFilter,
    locate(id) {
      pinId = id;
      hoverId = null;
      if (id && byId[id]) {
        previousView = {...cam};
        cam.tx = cam.x = byId[id].x;
        cam.ty = cam.y = byId[id].y;
        cam.tzoom = cam.zoom = 1.65;
      } else if (previousView) {
        Object.assign(cam,previousView);
        previousView = null;
      }
      updateHud();
    },
    focusDomain(domain) {
      if (domain === 'all') return;
      if (!overview) overview = {tx:cam.tx,ty:cam.ty,tzoom:cam.tzoom};
      const n = byId[{sys:'d_sys',core:'d_kb',vis:'d_vis'}[domain]];
      cam.tx = n.x; cam.ty = n.y; cam.tzoom = W < 520 ? .85 : 1.22;
    },
    resetView,
    jolt,
    zoomBy,
    on(evt, fn) { if (evt === 'select') listeners.onSelect = fn; if (evt === 'hover') listeners.onHover = fn; },
    init() {
      resize();
      seedPositions(1);
      updateHud();
      window.addEventListener('resize', resize);
      new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio > 0;
        syncLoop();
      }, { threshold: [0, .001] }).observe(wrap);
      document.addEventListener('visibilitychange', syncLoop);
      window.addEventListener('cards:change', syncLoop);
      new MutationObserver(syncLoop).observe(document.body, { attributes: true, attributeFilter: ['data-mode', 'data-drawer'] });
    },
  };
})();
