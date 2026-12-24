// 江涛个人作品集 V7 · 全屏 3D 首页、空间 Dock、Bento 长廊与详情抽屉
(() => {
  const { nodes, aigcWorks } = window.PORTFOLIO_DATA;
  const G2 = window.GRAPH_ENGINE;
  const G3 = window.GRAPH_3D;
  let currentMode = '3d';
  const activeEngine = () => (currentMode === '3d' ? G3 : G2);
  const modules = nodes.filter(n => n.tier === 2);

  const heroEl = document.getElementById('hero');
  const dockModules = document.getElementById('dock-modules');
  const btnRestoreHero = document.getElementById('btn-restore-hero');
  const btnEnter3d = document.getElementById('btn-enter-3d');
  const navExplore = document.getElementById('nav-explore');
  const drawer = document.getElementById('detail-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerKicker = document.getElementById('drawer-kicker');
  const drawerBadge = document.getElementById('drawer-badge');
  const drawerBody = document.getElementById('drawer-body');
  const hudModeTag = document.getElementById('hud-mode-tag');

  let activeWorkId = 'w01';
  let activeFrameIdx = 0;

  // Render VisionOS Spatial Dock (01–06)
  modules.forEach(m => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dock-btn';
    btn.dataset.dock = m.id;
    btn.innerHTML = `<span class="dock-num">${m.idx}</span>${m.short.replace(' 网页', '')}`;
    btn.addEventListener('mouseenter', () => activeEngine().setHover(m.id));
    btn.addEventListener('mouseleave', () => activeEngine().setHover(null));
    btn.addEventListener('click', () => {
      setImmersive(true);
      activeEngine().selectNode(m.id, true);
    });
    dockModules.appendChild(btn);
  });

  // "全部" button on Dock
  const dockAllBtn = document.querySelector('.dock-btn[data-dock="all"]');
  if (dockAllBtn) {
    dockAllBtn.addEventListener('click', () => {
      activeEngine().selectNode(null, false);
      activeEngine().resetView();
      syncActiveDock('all');
    });
  }

  function syncActiveDock(id) {
    const target = id || 'all';
    document.querySelectorAll('.dock-btn[data-dock]').forEach(el => {
      el.classList.toggle('active', el.dataset.dock === target);
    });
  }

  const H = window.PORTFOLIO_HOOKS;

  // Hero Immersive Mode Toggle
  function setImmersive(on) {
    heroEl.classList.toggle('immersive', on);
    if (btnRestoreHero) btnRestoreHero.hidden = !on;
    H?.setBodyState('immersive', on ? 'true' : 'false');
    H?.emit('immersive:change', { immersive: Boolean(on) });
  }

  btnEnter3d?.addEventListener('click', () => setImmersive(true));
  btnRestoreHero?.addEventListener('click', () => setImmersive(false));
  navExplore?.addEventListener('click', () => {
    heroEl.scrollIntoView({ behavior: 'smooth' });
    setImmersive(true);
  });
  document.getElementById('brand-home')?.addEventListener('click', () => {
    setImmersive(false);
  });
  document.getElementById('btn-back-top')?.addEventListener('click', () => {
    setImmersive(false);
  });

  // Feature items & Archival rows click -> open corresponding drawer
  document.querySelectorAll('[data-module]').forEach(card => {
    const modId = card.dataset.module;
    const node = nodes.find(n => n.id === modId);
    if (!node) return;
    card.addEventListener('click', e => {
      if (e.target.closest('[data-stop-card="true"]')) return;
      syncActiveDock(node.id);
      openDrawer(node);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        syncActiveDock(node.id);
        openDrawer(node);
      }
    });
  });

  function tagsHtml(tags) {
    return `<div class="tag-row">${(tags || []).map((t, i) =>
      `<span class="tag${i === 0 ? ' accent' : ''}">${t}</span>`
    ).join('')}</div>`;
  }

  function renderDrawerContent(node) {
    drawerKicker.textContent = node.kicker || 'DETAIL';
    drawerBadge.textContent = node.badge || '节点';

    if (node.id === 'm01') {
      drawerBody.innerHTML = `
        <h2 class="drawer-title">${node.label}</h2>
        <p class="drawer-desc">${node.desc}</p>
        ${tagsHtml(node.tags)}
        <a class="primary-link" href="${node.url}" target="_blank" rel="noopener noreferrer">
          打开线上展示网页 ↗
        </a>
        <div>
          <div class="section-label">转译流程</div>
          <div class="flow-list">
            <div class="flow-step"><div class="flow-num">1</div><div><strong>文献 / 机制拆解</strong><span>将原料功效原理与核心卖点提炼为结构化信息层。</span></div></div>
            <div class="flow-step"><div class="flow-num">2</div><div><strong>信息分层与叙事</strong><span>面向市场与客户视角重组阅读动线，先结论后机理。</span></div></div>
            <div class="flow-step"><div class="flow-num">3</div><div><strong>互动展示网页</strong><span>上线为可直接打开浏览的轻量网页，便于提案与分享。</span></div></div>
          </div>
        </div>
        <div class="note-box"><strong>待补充：</strong>可后续补充页面实拍截图，当前已挂载真实线上链接供直接访问。</div>
      `;
      return;
    }

    if (node.id === 'm02') {
      drawerBody.innerHTML = `
        <h2 class="drawer-title">${node.label}</h2>
        <p class="drawer-desc">${node.desc}</p>
        <div class="stat-callout">规模口径：约 12 家供应商 / 10,000+ 份文件（用户自述）</div>
        <div>
          <div class="section-label">脱敏结构流程图</div>
          <div class="flow-list">
            <div class="flow-step"><div class="flow-num">1</div><div><strong>供应商多源输入</strong><span>汇聚各供应商不同命名习惯与目录层级的原料文件。</span></div></div>
            <div class="flow-step"><div class="flow-num">2</div><div><strong>清洗去重与结构化</strong><span>统一元数据、版本标识与分类标签，消除重复副本。</span></div></div>
            <div class="flow-step"><div class="flow-num">3</div><div><strong>关键词 / INCI 检索</strong><span>支持按成分名、供应商或资料类型快速定位目标文件。</span></div></div>
            <div class="flow-step"><div class="flow-num">4</div><div><strong>资料取件</strong><span>面向内部支持与市场沟通输出干净的取件结果。</span></div></div>
          </div>
        </div>
        <div class="note-box"><strong>脱敏边界：</strong>本模块为脱敏结构示意，不含任何客户信息、报价或供应商原文；<strong>待江涛补脱敏截图</strong>。</div>
      `;
      return;
    }

    if (node.id === 'm03') {
      drawerBody.innerHTML = `
        <h2 class="drawer-title">${node.label}</h2>
        <p class="drawer-desc">${node.desc}</p>
        <div>
          <div class="section-label">模块卡片流（结构示意）</div>
          <div class="card-grid-2">
            <div class="mini-card"><strong>01 · 素材库</strong><span>集中归档图文、音频、镜头片段与可用状态标签。</span></div>
            <div class="mini-card"><strong>02 · 脚本 / 分镜</strong><span>串联选题思路、画面节奏与口播草稿。</span></div>
            <div class="mini-card"><strong>03 · 审片修改</strong><span>留痕修改意见与版本确认，避免反复翻聊记录。</span></div>
            <div class="mini-card"><strong>04 · 多平台发布流</strong><span>统一成片出口与发布节奏检查清单。</span></div>
          </div>
        </div>
        <div class="note-box"><strong>脱敏说明：</strong>仅展示工作台模块与协作结构，<strong>待江涛补脱敏截图</strong>。</div>
      `;
      return;
    }

    if (node.id === 'm04') {
      drawerBody.innerHTML = `
        <h2 class="drawer-title">${node.label}</h2>
        <p class="drawer-desc">${node.desc}</p>
        <div>
          <div class="section-label">三栏架构示意</div>
          <div class="arch-grid">
            <div class="arch-col">
              <div class="arch-col-tag">TRACK A</div>
              <h4>Obsidian 内部成果</h4>
              <ul>
                <li>方法卡与复盘</li>
                <li>项目结构索引</li>
                <li>个人思考沉淀</li>
              </ul>
            </div>
            <div class="arch-col">
              <div class="arch-col-tag">TRACK B</div>
              <h4>外部知识卡片</h4>
              <ul>
                <li>收藏与摘要卡片</li>
                <li>来源与时间标注</li>
                <li>主题交叉关联</li>
              </ul>
            </div>
            <div class="arch-col">
              <div class="arch-col-tag">TRACK C</div>
              <h4>公司资料库双轨检索</h4>
              <ul>
                <li>授权只读入口</li>
                <li>版本与边界校验</li>
                <li>按需检索引用</li>
              </ul>
            </div>
          </div>
          <div class="arch-bridge" style="margin-top:8px;">⇄ 统一导航 · 权限隔离 · 查到 → 理解 → 表达</div>
        </div>
        <div class="note-box"><strong>诚实边界：</strong>仅展示方法与架构，不露任何私密笔记或公司原文。</div>
      `;
      return;
    }

    if (node.id === 'm05') {
      renderAigcDrawer(node);
      return;
    }

    if (node.id === 'm06') {
      drawerBody.innerHTML = `
        <h2 class="drawer-title">${node.label}</h2>
        <p class="drawer-desc">${node.desc}</p>
        <div class="stat-callout">成果口径：公司 To B 视频号接手后一年涨粉 70%（用户自述）</div>
        <div>
          <div class="section-label">常规剪辑管线</div>
          <div class="flow-list">
            <div class="flow-step"><div class="flow-num">1</div><div><strong>选题与节奏</strong><span>按受众与传播场景确定前 3 秒钩子和信息密度。</span></div></div>
            <div class="flow-step"><div class="flow-num">2</div><div><strong>粗剪与视听</strong><span>快速完成结构拼装、音乐卡点与基础字幕。</span></div></div>
            <div class="flow-step"><div class="flow-num">3</div><div><strong>精修交付</strong><span>调色、转场细节打磨并输出适配不同平台的成片。</span></div></div>
          </div>
        </div>
        <div class="note-box"><strong>待补充：</strong>待江涛挑选 2–3 条代表样片补入。</div>
      `;
      return;
    }

    drawerBody.innerHTML = `
      <h2 class="drawer-title">${node.label}</h2>
      <p class="drawer-desc">${node.desc}</p>
      ${tagsHtml(node.tags)}
      <div class="note-box">点击底部空间 Dock <strong>01–06</strong> 或下方 Bento 长廊卡片可查看完整流程示意、线上外链或实料媒体播放。</div>
    `;
  }

  function renderAigcDrawer(node) {
    const work = aigcWorks.find(w => w.id === activeWorkId) || aigcWorks[0];
    const mediaHtml = work.type === 'video'
      ? `<video controls playsinline preload="metadata" poster="${work.poster}" src="${work.src}"></video>`
      : `<img src="${work.frames[activeFrameIdx].src}" alt="${work.title} - ${work.frames[activeFrameIdx].label}" />`;

    const framesHtml = work.type === 'frames'
      ? `<div class="frame-strip">${work.frames.map((f, i) => `
          <button type="button" class="frame-btn${i === activeFrameIdx ? ' active' : ''}" data-frame="${i}" title="${f.label}">
            <img src="${f.src}" alt="${f.label}" />
          </button>`).join('')}</div>`
      : '';

    drawerBody.innerHTML = `
      <h2 class="drawer-title">${node.label}</h2>
      <p class="drawer-desc">${node.desc}</p>
      <div class="work-tabs">
        ${aigcWorks.map(w => `
          <button type="button" class="work-tab${w.id === work.id ? ' active' : ''}" data-work="${w.id}">
            <strong>${w.title}</strong>
            <span>${w.meta}</span>
          </button>
        `).join('')}
      </div>
      <div class="media-stage">${mediaHtml}</div>
      ${framesHtml}
      <div class="work-caption"><strong>${work.title}：</strong>${work.caption}</div>
    `;

    drawerBody.querySelectorAll('.work-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeWorkId = btn.dataset.work;
        activeFrameIdx = 0;
        renderAigcDrawer(node);
      });
    });
    drawerBody.querySelectorAll('.frame-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeFrameIdx = Number(btn.dataset.frame);
        renderAigcDrawer(node);
      });
    });
  }

  function openDrawer(node) {
    H?.emit('drawer:beforeOpen', { id: node.id, node });
    const doOpen = () => {
      renderDrawerContent(node);
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.hidden = false;
      H?.setBodyState('drawer', 'open');
      H?.emit('drawer:open', { id: node.id, node });
    };
    if (H) {
      H.runTransition('drawerOpen', { id: node.id, node }, doOpen);
    } else {
      doOpen();
    }
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.hidden = true;
    const video = drawer.querySelector('video');
    if (video) video.pause();
    H?.setBodyState('drawer', 'closed');
    H?.emit('drawer:close', {});
  }

  function handleSelect(node) {
    syncActiveDock(node ? node.id : 'all');
    if (node) {
      H?.emit('node:focus', { id: node.id, node });
      openDrawer(node);
    } else {
      H?.emit('node:clear', {});
      closeDrawer();
    }
  }
  function handleHover(id) {
    if (!drawer.classList.contains('open')) {
      syncActiveDock(id || 'all');
    }
  }
  G2.on('select', handleSelect);
  G2.on('hover', handleHover);
  G3.on('select', handleSelect);
  G3.on('hover', handleHover);

  document.getElementById('drawer-close').addEventListener('click', () => {
    activeEngine().selectNode(null, false);
    closeDrawer();
  });
  backdrop.addEventListener('click', () => {
    activeEngine().selectNode(null, false);
    closeDrawer();
  });

  // Mode Toggle (3D 暗房 <-> 浅纸稿 2D)
  const btnToggleMode = document.getElementById('btn-toggle-mode');
  const graph3dEl = document.getElementById('graph-3d');

  function setMode(mode) {
    if (mode === '3d' && !G3.isWebGLAvailable()) {
      mode = '2d';
    }
    const prevMode = currentMode;
    const nextTheme = mode === '3d' ? 'dark' : 'light';
    const prevTheme = document.body.dataset.theme || 'dark';
    H?.emit('theme:before', { from: prevTheme, to: nextTheme, prevMode, mode });

    const applyMode = () => {
      currentMode = mode;
      const is3d = mode === '3d';
      document.body.dataset.mode = mode;
      document.body.dataset.theme = nextTheme;
      if (btnToggleMode) {
        btnToggleMode.textContent = is3d ? '切换纸面' : '切换暗房';
        btnToggleMode.setAttribute('aria-pressed', String(!is3d));
      }

      if (is3d) {
        const ok = G3.init(graph3dEl);
        if (!ok) { setMode('2d'); return; }
        G3.resize();
        G3.updateHud();
      } else {
        window.dispatchEvent(new Event('resize'));
        G2.updateHud();
      }
      H?.emit('theme:change', { mode: currentMode, theme: nextTheme });
    };

    if (H) {
      H.runTransition('theme', { from: prevTheme, to: nextTheme, mode }, applyMode);
    } else {
      applyMode();
    }
  }
  btnToggleMode?.addEventListener('click', () => setMode(currentMode === '3d' ? '2d' : '3d'));

  // Utility Controls
  document.getElementById('btn-jolt')?.addEventListener('click', () => {
    activeEngine().jolt();
    H?.emit('graph:jolt', { mode: currentMode });
  });

  // Keyboard Escape
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      activeEngine().selectNode(null, false);
      closeDrawer();
    }
  });

  // Init 2D fallback & default to 3D 星空
  G2.init();
  window.addEventListener('resize', () => { if (currentMode === '3d') G3.resize(); });
  setMode('3d');
  H?.emit('app:ready', { mode: currentMode, theme: document.body.dataset.theme });
})();
