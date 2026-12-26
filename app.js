// 江涛个人作品集 V7 · 全屏 3D 首页、空间 Dock、Bento 长廊与详情抽屉
(() => {
  const { nodes } = window.PORTFOLIO_DATA;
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

  modules.sort((a,b)=>(Number(a.idx)||9)-(Number(b.idx)||9)).forEach(m => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dock-btn';
    btn.dataset.dock = m.id;
    btn.innerHTML = `<span class="dock-num">${m.idx}</span>${m.short.replace(' 网页', '')}`;
    btn.addEventListener('mouseenter', () => activeEngine().setHover(m.id));
    btn.addEventListener('mouseleave', () => activeEngine().setHover(null));
    btn.addEventListener('click', () => {
      activeEngine().selectNode(m.id, false);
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
  const cards = window.CARD_INDEX;
  const atlas = window.createAtlas(activeEngine, (id, work) => {
    activeEngine().selectNode(id,false);
  });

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

  

  function renderDrawerContent(node) {
    const phase = cards.phaseOf(node.id);
    drawerKicker.textContent = node.isBg ? '知识卡' : node.idx ? '作品 ' + node.idx : '关于我的工作';
    drawerBadge.textContent = phase ? cards.names[phase] : '';
    drawerBadge.hidden = !phase;

    const title = document.createElement('h2');
    title.className = 'drawer-title';
    title.textContent = node.isBg ? cards.topic(node.id) || node.domainName : node.detailTitle || node.label;
    drawerBody.replaceChildren(title);
    if (node.isBg) return;

    const intro = document.createElement('p');
    intro.className = 'drawer-desc';
    intro.textContent=node.desc
    drawerBody.append(intro)
    const m=node.tier===2?node:nodes.find(x=>x.tier===2&&window.PORTFOLIO_DATA.edges.some(([a,b])=>a===x.id&&b===node.id))
    if(m){
      const link=document.createElement('a')
      link.href=m.url||'#case-'+Number(m.idx)
      link.textContent=m.url?'打开神经酰胺网站 ↗':'阅读项目 →'
      link.style.color='#8de0ff'
      link.onclick=closeDrawer
      drawerBody.append(link)
    }
  }
  function completeDetail(node) {
    atlas.decorate(node,drawerBody);
  }
  let returnFocus;
  function openDrawer(node) {
    H?.emit('drawer:beforeOpen', { id: node.id, node });
    const doOpen = () => {
      if (!drawer.classList.contains('open')) returnFocus = document.activeElement;
      renderDrawerContent(node);
      drawerBody.scrollTop = 0;
      drawer.inert = false;
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.hidden = false;
      document.getElementById('drawer-close').focus({ preventScroll: true });
      H?.setBodyState('drawer', 'open');
      cards.opened(node.id);
      completeDetail(node);
      H?.emit('drawer:open', { id: node.id, node });
    };
    if (H) {
      H.runTransition('drawerOpen', { id: node.id, node }, doOpen);
    } else {
      doOpen();
    }
  }

  function closeDrawer() {
    if (!drawer.classList.contains('open')) return;
    atlas.resetHistory();
    cards.close();
    drawer.inert = true;
    if (returnFocus?.isConnected) returnFocus.focus({preventScroll:true});
    else if (returnFocus?.dataset.card) {
      const row = Array.from(document.querySelectorAll('.atlas-row')).find(b=>b.dataset.card===returnFocus.dataset.card);
      row?.focus({preventScroll:true});
    }
    returnFocus = null;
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
  });
  backdrop.addEventListener('click', () => {
    activeEngine().selectNode(null, false);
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
        btnToggleMode.textContent = is3d ? '纸面模式' : '星空模式';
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
      activeEngine().setFilter(cards.state.domain);
      if (cards.state.domain !== 'all') activeEngine().focusDomain(cards.state.domain);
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
    }
  });

  // Init 2D fallback & default to 3D 星空
  G2.init();
  window.addEventListener('resize', () => { if (currentMode === '3d') G3.resize(); });
  setMode('3d');
  H?.emit('app:ready', { mode: currentMode, theme: document.body.dataset.theme });
})();
