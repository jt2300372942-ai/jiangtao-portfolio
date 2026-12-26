// Both renderers use the same public card index and selection flow.
window.createAtlas = (engine, jump) => {
  const C = window.CARD_INDEX, S = C.state;
  const el = name => document.getElementById('atlas-' + name);
  const body = el('body'), list = el('list');
  const domains = {all:'全部',sys:'业务系统',core:'知识整理',vis:'视觉表达'};
  const size = 24;
  let page = 0, results = [], history = [];
  function button(label, fn, className = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.className = className;
    b.addEventListener('click', fn);
    return b;
  }
  function expand(show) {
    body.hidden = !show;
    el('toggle').setAttribute('aria-expanded', String(show));
    el('arrow').textContent = show ? '−' : '＋';
    if (show) render();
  }
  function apply(domain, move) {
    unpin();
    S.domain = domain;
    page = 0;
    engine().setFilter(domain);
    if (move) engine().focusDomain(domain);
    expand(true);
    list.scrollTop = 0;
  }
  el('only').onchange = () => { S.anonymous = el('only').checked; apply(S.domain,false); };
  el('toggle').onclick = () => expand(body.hidden);
  el('clear').onclick = () => { page = 0; C.clear(); };
  el('reset').onclick = () => { S.filters.clear(); S.anonymous = el('only').checked = false; apply('all', true); };
  el('prev').onclick = () => { page--; render(); list.scrollTop=0; };
  el('next').onclick = () => { page++; render(); list.scrollTop=0; };
  for (const [key,name] of Object.entries(domains)) {
    const b = button(name, () => apply(key,true));
    b.dataset.domain = key;
    el('domains').append(b);
  }
  for (const key of Object.keys(C.names)) {
    if (key === 'cited' && !C.cards.some(n=>C.has(n.id,'cited'))) continue;
    const b = button('', () => {
      if (S.filters.has(key)) S.filters.delete(key);
      else {
        if (key === 'lit') S.filters.clear();
        else S.filters.delete('lit');
        if (C.phases[key] || key==='linked') {
          for (const f of S.filters) if (C.phases[f] || f==='linked') S.filters.delete(f);
        }
        S.filters.add(key);
      }
      apply(S.domain,false);
    });
    b.dataset.flag = key;
    el(['practice','linked','seen','high'].includes(key) ? 'flags' : 'phases').append(b);
  }
  function render() {
    const group = C.all.filter(n => S.domain === 'all' || (n.tier && n.domain === S.domain));
    const anonymous = group.filter(n=>n.isBg);
    const pool = S.anonymous ? anonymous : group;
    el('anon').textContent = anonymous.length;
    results = pool.filter(n => C.matches(n));
    if (!S.filters.has('high')) results.sort((a,b)=>Number(C.has(b.id,'linked'))-Number(C.has(a.id,'linked')));
    if (S.filters.has('high')) results.sort((a,b) => b.weight-a.weight);
    el('total').textContent = S.filters.size || S.anonymous || S.domain !== 'all' ? ' · ' + results.length : '';
    const totals = {};
    for (const b of [...el('flags').children,...el('phases').children]) {
      const key = b.dataset.flag;
      const count = pool.filter(n => C.has(n.id,key)).length;
      totals[key] = count;
      b.textContent = (C.icons[key] || '✦') + ' ' + C.names[key] + ' ' + count;
      b.setAttribute('aria-pressed', String(S.filters.has(key)));
    }
    el('key').textContent = totals.practice + ' 张卡用在实际工作中，其中 ' + totals.linked + ' 张有对应作品。星点越大，权重越高。';
    if (body.hidden) return;
    for (const b of el('domains').children) b.setAttribute('aria-pressed', String(S.domain === b.dataset.domain));
    const pages = Math.max(1, Math.ceil(results.length/size));
    page = Math.max(0, Math.min(page, pages-1));
    el('page').textContent = (page+1) + ' / ' + pages;
    el('prev').disabled = page === 0;
    el('next').disabled = page === pages-1;
    const byPhase = [...S.filters].some(k=>C.phases[k] || k==='linked');
    el('count').textContent = results.length + ' / ' + (byPhase ? anonymous : pool).length + ' 张 · ' + (S.filters.size > 1 ? '同时满足所选条件' : '可多选筛选');
    el('rule').textContent = '这里展示旧批次的 474 颗匿名星点。五级色阶由作品集汇总，每张卡只计入一个阶段。参考或测试过的做法，未必用在了作品里。看过、有实践记录、有案例或权重高的卡都会点亮，每张只算一次。' +
      C.rule + (C.persistent ? ' 浏览记录只保存在这台设备的浏览器里。' : ' 关闭页面后浏览记录会消失。');
    const top = list.scrollTop;
    const focusId = document.activeElement?.dataset.card;
    list.replaceChildren();
    if (!results.length) list.textContent = S.filters.has('cited') && !pool.some(n=>C.has(n.id,'cited'))
      ? '当前范围暂无核实的项目引用。知识卡之间的连线不计入引用。'
      : '没有同时符合这些条件的卡片。可取消一项筛选。';
    for (const n of results.slice(page*size,(page+1)*size)) {
      const row = button(C.title(n), () => jump(n.id),'atlas-row');
      row.dataset.card = n.id;
      row.dataset.flag = C.phaseOf(n.id) || '';
      row.title = C.tooltip(n);
      const marks = document.createElement('small');
      marks.textContent = [C.has(n.id,'seen') && '○', C.has(n.id,'linked') && '→',
        C.icons[C.phaseOf(n.id)],C.has(n.id,'high') && '●'].filter(Boolean).join(' ');
      row.setAttribute('aria-label',row.title);
      row.append(marks);
      row.onmouseenter = () => engine().setHover(n.id);
      row.onmouseleave = () => engine().setHover(null);
      list.append(row);
    }
    list.scrollTop = top;
    if (focusId) Array.from(list.children).find(b=>b.dataset.card===focusId)?.focus({preventScroll:true});
  }
  window.addEventListener('cards:change', render);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !S.current) expand(false);
  });
  document.querySelector('.canvas-wrap').addEventListener('pointerdown', () => expand(false),true);
  document.getElementById('pipi-toggle-btn').addEventListener('click', () => expand(false));
  render();

  // A pin is a temporary view, independent of browsing history and filters.
  const pin = document.getElementById('card-pin');
  let pinnedEngine;
  function unpin() {
    if (pinnedEngine) pinnedEngine.locate(null);
    pinnedEngine = null;
    pin.hidden = true;
  }
  function locate(n) {
    unpin();
    const graph = engine();
    graph.selectNode(null,false);
    expand(false);
    document.getElementById('hero').scrollIntoView({behavior:'instant'});
    graph.locate(n.id);
    pinnedEngine = graph;
    pin.querySelector('span').textContent = '◎ ' + C.title(n);
    pin.hidden = false;
  }
  pin.querySelector('button').onclick = unpin;
  window.PORTFOLIO_HOOKS.on('theme:before',unpin);
  window.PORTFOLIO_HOOKS.on('drawer:open',unpin);

  function projectDetail(n, info, go) {
    const item = C.usage.get(n.id);
    const projects = C.projectCards.get(n.id);
    if (!item && !projects?.size) return;
    const block = document.createElement('section');
    block.className = 'project-evidence';
    if (item) {
      for (const event of item.events) {
        const where = document.createElement('p');
        where.textContent = C.technique(event)?.[1] || event.location;
        const target = C.byId.get(event.case);
        block.append(where, button('查看作品 · ' + C.title(target) + ' →',
          () => go(event.case,event.case==='m05' ? event.step : undefined),'event-link'));
      }
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = '卡片信息与使用记录';
      details.append(summary);
      const id = document.createElement('p');
      id.textContent = [n.domainName, n.id, n.month, Number.isFinite(n.weight) && '权重 ' + n.weight.toFixed(2)].filter(Boolean).join(' · ');
      details.append(id);
      const stats = document.createElement('dl');
      for (const [label,value] of [['项目引用',item.citations],['作品应用',item.applications],['关联作品',item.projects],['最近应用',item.latest]]) {
        if (value == null) continue;
        const pair = document.createElement('div');
        const dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = label;
        dd.textContent = value;
        pair.append(dt,dd);
        stats.append(pair);
      }
      if (stats.children.length) details.append(stats);
      for (const [type,day] of Object.entries(item.zero)) {
        const text = document.createElement('p');
        text.textContent = '截至 ' + day + ' 没有' + (type==='apply'?'应用':'引用') + '记录。';
        details.append(text);
      }
      const note = document.createElement('p');
      note.textContent = '这里只统计能公开的作品记录。没有数字表示暂无公开记录。';
      details.append(note);
      block.append(button('在图上定位 →', () => locate(n),'locate-card'),details);
    } else {
      const heading = document.createElement('strong');
      heading.textContent='用到的方法'
      block.append(heading);
      for (const [id,events] of projects) {
        const row = document.createElement('div');
        row.className = 'reverse-row';
        const open = button(C.title(C.byId.get(id))+' →', () => go(id),'reverse-card');
        const detail = document.createElement('span');
        detail.textContent = [...new Set(events.map(e=>C.technique(e)?.[1] || e.location))].join(' / ');
        open.append(detail);
        row.append(open,button('定位',()=>locate(C.byId.get(id)),'locate-card'));
        block.append(row);
      }
    }
    info.after(block);
  }

  function decorate(n, root) {
    n = C.byId.get(n.id) || n;
    const info = document.createElement('div');
    info.className = 'card-state';
    const proof = C.evidence.get(n.id);
    if (n.isBg && !C.topic(n.id) && !C.usage.get(n.id)?.events.length) {
      const description = {
        collected:'这张卡收进了我的资料库，方便以后查找。',
        tested:'我在工作中参考或测试过这张卡里的内容。',
        draft:'我用这张卡里的思路写过一版草稿。',
        method:'我把这张卡里的思路整理进了自己的工作方法。',
        practice:'我在实际工作中用过这张卡，相关项目没有在这里展示。'
      };
      info.textContent = description[C.phaseOf(n.id)];
    }
    root.append(info);
    const nav = document.createElement('div');
    nav.className = 'card-nav';
    const go = (id,work) => {
      history.push({id:n.id,work:root.querySelector('.work-tab.active')?.dataset.work});
      jump(id,work);
    };
    projectDetail(n,info,go);
    if (proof) {
      const text = document.createElement('p');
      text.textContent = proof.proof;
      info.append(text,button('查看案例 ' + C.title(C.byId.get(proof.caseId)) + ' →', () => go(proof.caseId,proof.work)));
    }
    if (n.tier === 1) {
      info.append(document.createElement('br'),button('聚焦这一领域 →', () => {
        engine().selectNode(null,false);
        S.filters.clear();
        S.anonymous = el('only').checked = false;
        apply(n.domain,true);
        expand(false);
      }));
    }
    const neighbors = [...C.related.get(n.id)].map(id=>C.byId.get(id));
    for (const other of neighbors) {
      if (other.id === proof?.caseId) continue;
      const prefix = other.tier === 2 ? '作品' : '相关';
      nav.append(button(prefix + ' · ' + C.title(other) + ' →', () => go(other.id)));
    }
    if (nav.children.length) {
      const links = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = '继续探索 · ' + nav.children.length + ' 项相关内容';
      links.append(summary,nav);
      root.append(links);
    }
    const subset = results.filter(o => o.tier === n.tier);
    const sequence = subset.some(o => o.id === n.id) ? subset : C.all.filter(o => o.tier === n.tier);
    const i = sequence.findIndex(o=>o.id===n.id);
    const pager = document.createElement('div');
    pager.className = 'atlas-meta card-nav';
    if (history.length) pager.append(button('返回 →', () => { const last = history.pop(); jump(last.id,last.work); }));
    for (const step of [-1,1]) {
      const other = sequence[i+step];
      if (other) {
        const b = button(step === -1 ? '上一篇 →' : '下一篇 →', () => go(other.id));
        b.title = C.title(other);
        pager.append(b);
      }
    }
    if (pager.children.length) root.append(pager);
  }
  return { decorate, resetHistory() { history = []; } };
};
