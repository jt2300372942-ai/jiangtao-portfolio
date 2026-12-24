// 江涛个人作品集 V7 · 轻量化动效与转场扩展总线（纯原生 / 零依赖 / 零视觉回退）
(() => {
  const EVENTS = Object.freeze([
    'app:ready',
    'section:change',
    'scroll:progress',
    'theme:before',
    'theme:change',
    'node:focus',
    'node:clear',
    'drawer:beforeOpen',
    'drawer:open',
    'drawer:close',
    'immersive:change',
    'pipi:change',
    'graph:jolt',
  ]);

  const listeners = new Map();
  const transitions = new Map();
  const reducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function on(event, fn) {
    if (typeof fn !== 'function') return () => {};
    if (!listeners.has(event)) listeners.set(event, new Set());
    listeners.get(event).add(fn);
    return () => off(event, fn);
  }

  function off(event, fn) {
    const set = listeners.get(event);
    if (set) set.delete(fn);
  }

  function once(event, fn) {
    if (typeof fn !== 'function') return () => {};
    const wrap = payload => {
      off(event, wrap);
      fn(payload);
    };
    return on(event, wrap);
  }

  function emit(event, payload = {}) {
    const set = listeners.get(event);
    if (!set || set.size === 0) return;
    Array.from(set).forEach(fn => {
      try {
        fn(payload);
      } catch (err) {
        console.warn('[PORTFOLIO_HOOKS] listener error:', event, err);
      }
    });
  }

  function listEvents() {
    return EVENTS.slice();
  }

  function registerTransition(name, fn) {
    if (typeof name === 'string' && typeof fn === 'function') {
      transitions.set(name, fn);
    }
  }

  async function runTransition(name, payload, fallback) {
    const safeFallback = typeof fallback === 'function' ? fallback : () => {};
    const handler = transitions.get(name);
    if (!handler || reducedMotion()) {
      return safeFallback(payload);
    }
    try {
      return await handler(payload, safeFallback);
    } catch (err) {
      console.warn('[PORTFOLIO_HOOKS] transition fallback:', name, err);
      return safeFallback(payload);
    }
  }

  // State & CSS Variable Mirroring (rAF-throttled)
  let currentSection = 'hero';
  let scrollRaf = 0;

  function setBodyState(key, val) {
    if (document.body) {
      document.body.setAttribute(`data-${key}`, String(val));
    }
  }

  function updateScrollVars() {
    scrollRaf = 0;
    const root = document.documentElement;
    const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
    const y = window.scrollY || window.pageYOffset || 0;
    const scrollRatio = Math.min(1, Math.max(0, y / maxScroll));
    const heroEl = document.getElementById('hero');
    const heroH = Math.max(1, heroEl ? heroEl.offsetHeight : window.innerHeight);
    const heroProgress = Math.min(1, Math.max(0, y / heroH));

    root.style.setProperty('--scroll-ratio', scrollRatio.toFixed(4));
    root.style.setProperty('--hero-progress', heroProgress.toFixed(4));

    emit('scroll:progress', {
      scrollY: y,
      scrollRatio,
      heroProgress,
      reducedMotion: reducedMotion(),
    });
  }

  function scheduleScrollUpdate() {
    if (!scrollRaf) {
      scrollRaf = window.requestAnimationFrame(updateScrollVars);
    }
  }

  function initObservers() {
    setBodyState('section', currentSection);
    setBodyState('drawer', 'closed');
    setBodyState('immersive', 'false');
    updateScrollVars();

    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', scheduleScrollUpdate, { passive: true });

    if ('IntersectionObserver' in window) {
      const ids = ['hero', 'works', 'about'];
      const ratios = new Map();
      const io = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            ratios.set(entry.target.id, entry.intersectionRatio);
          });
          let best = currentSection;
          let bestVal = -1;
          ids.forEach(id => {
            const v = ratios.get(id) ?? 0;
            if (v > bestVal) {
              bestVal = v;
              best = id;
            }
          });
          if (best !== currentSection && bestVal > 0.12) {
            const prev = currentSection;
            currentSection = best;
            setBodyState('section', best);
            emit('section:change', { section: best, previous: prev });
          }
        },
        { threshold: [0, 0.15, 0.35, 0.6, 0.85] }
      );
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) io.observe(el);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initObservers, { once: true });
  } else {
    initObservers();
  }

  window.PORTFOLIO_HOOKS = Object.freeze({
    EVENTS,
    on,
    off,
    once,
    emit,
    listEvents,
    registerTransition,
    runTransition,
    setBodyState,
    isReducedMotion: reducedMotion,
  });
})();
