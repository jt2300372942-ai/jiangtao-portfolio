// Core capabilities only. Anonymous evidence is exported with the checked snapshot.
window.CARD_EVIDENCE = [
  {cardId:'l01', caseId:'m01', proof:'我把不同浓度和时间点的原料数据做成了可查的图表。'},
];

window.CARD_INDEX = (() => {
  const data = window.PORTFOLIO_DATA, source = window.OBSIDIAN_CONSTELLATION || {};
  const cards = source.nodes || [], snapshot = source.meta?.snapshot || source.meta?.syncedAt;
  const all = [...data.nodes, ...cards];
  const byId = new Map(all.map(n => [n.id,n]));
  const related = new Map(all.map(n => [n.id,new Set()]));
  function connect(a,b) {
    if (a === b || !byId.has(a) || !byId.has(b)) return;
    related.get(a).add(b);
    related.get(b).add(a);
  }
  data.edges.forEach(([a,b]) => connect(a,b));
  // The exporter links isolated cards to a module for layout only.
  for (const {source:a,target:b} of source.links || []) {
    if (!source.placeholderConstellation && byId.get(a)?.isBg && byId.get(b)?.isBg) connect(a,b);
  }
  const evidence = new Map();
  for (const item of window.CARD_EVIDENCE) {
    const n = byId.get(item.cardId);
    if (!n || byId.get(item.caseId)?.tier !== 2 || !item.proof?.trim()) continue;
    if (n.isBg) continue;
    evidence.set(n.id,item);
  }

  // Only the checked snapshot can join a public anonymous ID to a project.
  // Project evidence stays separate from the (capped) card-neighbour graph.
  const steps = {
    m01:{mechanism:'机理拆解',narrative:'信息分层与叙事',web:'交互展示网页'},
    m02:{collect:'多源输入',clean:'清洗去重',search:'INCI 检索',export:'资料取件'},
    m03:{assets:'素材袋',script:'脚本',review:'审片修改',publish:'发布选版'},
    m04:{trace:'按目录定向回查来源，补齐证据',internal:'内部成果架构',external:'外部卡片架构',enterprise:'双轨检索架构'},
    m05:{}
  };
  const usage = new Map(cards.map(n=>[n.id,{events:[],zero:{}}]));
  const projectCards = new Map(data.nodes.filter(n=>n.tier===2).map(n=>[n.id,new Map()]));
  const ledger = source.usage;
  const phases = {
    collected:['已收录','·','#b3c1da','#596b8c'],
    tested:['引用或测试','△','#a7dfff','#286c96'],
    draft:['试写','＋','#428cff','#1349c2'],
    method:['融入方法','◇','#c68aff','#7439b0'],
    practice:['实际应用','□','#ffc356','#955408']
  };
  const stage = new Map();
  const kinds = new Set(['cite','apply']);
  const validDate = day => typeof day === 'string' && /^\d{4}-\d\d-\d\d$/.test(day)
    && Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0,10) === day
    && day <= source.meta.syncedAt.slice(0,10);
  if (source.meta?.snapshot && ledger?.snapshot === source.meta.snapshot && !source.placeholderConstellation) {
    for (const [id,phase] of Object.entries(ledger.phases || {})) {
      if (usage.has(id) && Object.hasOwn(phases,phase)) stage.set(id,phase);
    }
    const used = new Set();
    for (const row of ledger.events || []) {
      const item = usage.get(row.card), reverse = projectCards.get(row.case);
      if (!item || !reverse || !kinds.has(row.type) || !Object.hasOwn(steps[row.case],row.step)
          || (row.day !== null && !validDate(row.day))) continue;
      const key = [row.card,row.case,row.type,row.step,row.day].join('|');
      if (used.has(key)) continue;
      used.add(key);
      const entry = {...row, location:steps[row.case][row.step]};
      item.events.push(entry);
      if (!reverse.has(row.card)) reverse.set(row.card,[]);
      reverse.get(row.card).push(entry);
    }
    for (const row of ledger.zeroChecks || []) {
      const item = usage.get(row.card);
      if (item && kinds.has(row.type) && validDate(row.through) && !item.events.some(e=>e.type===row.type)) {
        item.zero[row.type] = row.through;
      }
    }
  }
  for (const [id,item] of usage) {
    const count = type => item.events.filter(e=>e.type===type).length || (item.zero[type] ? 0 : null);
    if (item.events.some(e=>e.type==='apply')) stage.set(id,'practice');
    item.citations = count('cite');
    item.applications = count('apply');
    item.projects = new Set(item.events.map(e=>e.case)).size ||
      (item.zero.cite && item.zero.apply ? 0 : null);
    const applied = item.events.filter(e=>e.type==='apply');
    item.latest = applied.length && applied.every(e=>e.day) ? applied.map(e=>e.day).sort().at(-1) : null;
  }
  const projectLinks = [];
  for (const [id,reverse] of projectCards) {
    for (const [card,events] of reverse) {
      projectLinks.push({id,card,applied:events.some(e=>e.type==='apply')});
    }
  }
  function network(id) {
    const ids = new Set([id,...(related.get(id)||[])]);
    for (const link of projectLinks) {
      if (link.id === id) ids.add(link.card);
      if (link.card === id) ids.add(link.id);
    }
    return ids;
  }


  const weights = cards.map(n => n.weight).filter(Number.isFinite).sort((a,b) => a-b);
  const weighted = !source.placeholderConstellation && weights.length >= 5 && weights[0] !== weights.at(-1);
  const threshold = weighted ? weights[Math.ceil(weights.length * .8)-1] : null;
  const high = new Set(cards.filter(n => weighted ? Number.isFinite(n.weight) && n.weight >= threshold :
    related.get(n.id).size >= 3).map(n => n.id));
  const basis = weighted ? '高权重' : '高关联';
  const rule = weighted ? '匿名卡权重 ≥ ' + threshold.toFixed(2) + '（第 80 百分位，含并列）。权重由评分与复用加分合成，不能证明用于某件作品。'
    : high.size ? '公开权重不足。高关联指至少关联 3 张知识卡，排除布局连线。' : '暂无权重或高关联依据。';
  const key = 'jt.cards.v1.' + (snapshot || 'core');
  const seen = new Set();
  let persistent = true;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(saved)) saved.forEach(id => { if (byId.has(id)) seen.add(id); });
  } catch { persistent = false; }
  function save() {
    try {
      if (seen.size) localStorage.setItem(key, JSON.stringify([...seen]));
      else localStorage.removeItem(key);
      persistent = true;
    } catch { persistent = false; }
  }
  const state = { domain:'all', anonymous:false, filters:new Set(), current:null };
  const phaseOf = id => usage.has(id) ? stage.get(id) || 'collected' : null;
  const names = {practice:'实际应用',linked:'可看作品',seen:'看过',high:basis,
    collected:'已收录',tested:'引用或测试',draft:'试写',method:'融入方法',lit:'点亮',cited:'项目引用'};
  const icons = {current:'◎',seen:'○',linked:'→',cited:'※',high:'●',
    ...Object.fromEntries(Object.entries(phases).map(([k,v])=>[k,v[1]]))};
  function has(id,flag) {
    if (Object.hasOwn(phases,flag)) return phaseOf(id) === flag;
    if (flag === 'linked') return !!usage.get(id)?.applications;
    if (flag === 'seen') return seen.has(id);
    if (flag === 'applied') return evidence.has(id) || !!usage.get(id)?.applications;
    if (flag === 'cited') return !!usage.get(id)?.citations;
    if (flag === 'high') return high.has(id);
    if (flag === 'current') return state.current === id;
    return stage.has(id) || seen.has(id) || has(id,'applied') || has(id,'cited') || high.has(id);
  }
  function matches(n, domain = state.domain) {
    if (state.anonymous && !n.isBg) return false;
    if (domain !== 'all' && (n.tier === 0 || n.domain !== domain)) return false;
    for (const f of state.filters) if (!has(n.id,f)) return false;
    return true;
  }
  const techniques = {
    m04:{trace:['从目录查回原始资料','我先从目录找到相关卡片，再顺着出处找到原始资料，补上支持这个说法的证据。']}
  };
  function technique(event) {
    return event?.type==='apply' ? techniques[event.case]?.[event.step] : null;
  }
  const topic = id => technique(usage.get(id)?.events.find(e=>technique(e)))?.[0];
  function title(n) {
    return n.isBg ? topic(n.id) || n.domainName + ' · ' + n.id.slice(3) : (n.idx ? n.idx + ' ' : '') + n.label;
  }
  function marks(id) {
    return Object.keys(icons).filter(f => has(id,f)).map(f => icons[f] + (names[f] || '当前')).join('  ');
  }
  function tooltip(n) {
    return [title(n), names[phaseOf(n.id)], has(n.id,'linked') && '有对应作品',
      has(n.id,'high') && basis, seen.has(n.id) && '看过'].filter(Boolean).join(' · ');
  }
  function changed() { window.dispatchEvent(new Event('cards:change')); }
  function opened(id) {
    if (!byId.has(id)) return;
    state.current = id;
    seen.add(id);
    save();
    changed();
  }
  return {technique, topic, phases, phaseOf, all, cards, byId, related, evidence, usage, projectCards, projectLinks, network, high, basis, rule, names, icons, state,
    has, matches, marks, title, tooltip, opened, changed,
    get persistent() { return persistent; },
    clear() { seen.clear(); save(); changed(); },
    close() { state.current = null; changed(); }
  };
})();
