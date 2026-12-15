/* 线性代数 I 复习 · app */
(function () {
'use strict';
const LESSONS = window.LESSONS || [], BANK = window.BANK || [];
const CH = { 1: '行列式', 2: '矩阵及其运算', 3: '初等变换与方程组', 4: '向量组的线性相关性', 5: '相似矩阵与二次型', 6: '线性空间与线性变换' };
const CHS = [1, 2, 3, 4, 5, 6];
const SOURCES = ['往年期中卷', '课后作业', '课本习题', '课件', '考研真题', '自编'];
const TYPES = ['解答', '证明问答', '选择', '判断'];
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- MathJax ---------- */
const pending = new Set();
let mjQueue = Promise.resolve();
function typeset(el) {
  if (!el) return;
  if (!(window.__mjReady && window.MathJax && MathJax.typesetPromise)) { pending.add(el); return; }
  // 等元素挂到页面上、且可见时再排版，否则 SVG 量不出尺寸
  requestAnimationFrame(() => {
    if (!el.isConnected) return;
    mjQueue = mjQueue.then(() => { MathJax.typesetClear([el]); return MathJax.typesetPromise([el]); }).catch(e => console.error('MathJax', e));
  });
}
document.addEventListener('mj-ready', () => { pending.forEach(typeset); pending.clear(); });

/* ---------- 状态：db（按用户）+ localStorage 兜底 ---------- */
const KEY = 'la1-review-v1';
let S = { st: {}, wrong: {}, quiz: {}, jd: {}, seen: {}, sec: {} };
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
let dbRef = null, saving = false, dirty = false, saveTimer = null;
function setSync(t) { const el = $('#sync'); if (el) el.textContent = t; }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  dirty = true; clearTimeout(saveTimer); saveTimer = setTimeout(flush, 700);
}
async function flush() {
  if (!dbRef || saving || !dirty) return;
  saving = true; dirty = false;
  try { await dbRef.set(JSON.parse(JSON.stringify(S))); setSync('进度已保存到你的账户（只有你自己能看到）。'); }
  catch (e) { setSync('进度暂时只保存在本浏览器：' + (e && e.code || '保存失败')); if (e && e.code === 'unavailable') dirty = true; }
  saving = false; if (dirty) saveTimer = setTimeout(flush, 1500);
}
(async () => {
  try {
    if (!window.claude || !claude.use) { setSync('进度保存在本浏览器。'); return; }
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) { setSync('进度保存在本浏览器（未登录或此视图不支持同步）。'); return; }
    const id = await user.id();
    if (!id) { setSync('进度保存在本浏览器。'); return; }
    dbRef = db.collection('data/users/' + id).doc('linalg-review');
    const timer = setTimeout(() => setSync('暂时连不上存档，先保存在本浏览器。'), 10000);
    const snap = await dbRef.get(); clearTimeout(timer);
    if (snap.exists) {
      const d = snap.data() || {};
      for (const k of Object.keys(S)) S[k] = Object.assign({}, S[k], d[k] || {});
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
      render();
    } else { dirty = true; flush(); }
    setSync('进度已同步到你的账户（只有你自己能看到）。');
  } catch (e) { setSync('进度保存在本浏览器。'); }
})();

/* ---------- 题目状态 ---------- */
const stOf = id => S.st[id] || '';
function inWrong(q) { return stOf(q.id) === 'no' || !!S.wrong[q.id] || (q.mine && stOf(q.id) !== 'ok'); }
function setStatus(id, v) { if (S.st[id] === v) delete S.st[id]; else S.st[id] = v; if (v === 'ok') delete S.wrong[id]; save(); renderStats(); }
function renderStats() {
  const vals = BANK.map(q => stOf(q.id));
  const ok = vals.filter(v => v === 'ok').length, no = vals.filter(v => v === 'no').length, rev = vals.filter(v => v === 'rev').length;
  const wrongN = BANK.filter(inWrong).length + Object.keys(S.quiz).filter(k => S.quiz[k] === 'wrong').length;
  $('#stats').innerHTML = `<span class="chip">题库 <b>${BANK.length}</b></span><span class="chip ok">会了 <b>${ok}</b></span><span class="chip no">还不会 <b>${no}</b></span><span class="chip rev">需要复习 <b>${rev}</b></span><span class="chip">错题本 <b>${wrongN}</b></span>`;
}

/* ---------- 分步播放器 ---------- */
function player(frames, opts = {}) {
  frames = frames.map(f => Array.isArray(f) ? { tex: f[0], say: f[1] } : f);
  const box = document.createElement('div'); box.className = 'player';
  let i = 0, timer = null;
  box.innerHTML = `<div class="bar"><i></i></div><div class="stage"></div><div class="say"></div>
    <div class="ctrl"><button class="btn" data-a="prev" aria-label="上一步">◀ 上一步</button><button class="btn primary" data-a="next" aria-label="下一步">下一步 ▶</button><button class="btn" data-a="auto">▶ 自动播放</button><button class="btn" data-a="all">全部展开</button><span class="counter"></span></div>`;
  const stage = $('.stage', box), say = $('.say', box), cnt = $('.counter', box), bar = $('.bar i', box);
  function draw(all) {
    if (all) {
      stage.innerHTML = frames.map((f, k) => `${fr(f)}${f.say ? `<div class="why">${k + 1}. ${f.say}</div>` : ''}`).join('');
      say.style.display = 'none'; cnt.textContent = `共 ${frames.length} 步`; bar.style.width = '100%';
    } else {
      const f = frames[i], p = frames[i - 1];
      stage.innerHTML = (p && !p.html && !f.html ? `<div class="prev">\\[${p.tex}\\]</div>` : '') + fr(f);
      say.style.display = f.say ? '' : 'none'; say.innerHTML = f.say || '';
      cnt.textContent = `第 ${i + 1} / ${frames.length} 步`; bar.style.width = ((i + 1) / frames.length * 100) + '%';
      $('[data-a=prev]', box).disabled = i === 0; $('[data-a=next]', box).disabled = i === frames.length - 1;
    }
    typeset(box);
  }
  function fr(f) { return f.html ? `<div class="fig">${f.html}</div>` : `<div>\\[${f.tex}\\]</div>`; }
  function stop() { clearInterval(timer); timer = null; $('[data-a=auto]', box).textContent = '▶ 自动播放'; }
  box.addEventListener('click', e => {
    const a = e.target.closest('[data-a]'); if (!a) return; const act = a.dataset.a;
    if (act === 'prev' && i > 0) { i--; stop(); draw(); }
    if (act === 'next' && i < frames.length - 1) { i++; stop(); draw(); }
    if (act === 'all') { stop(); draw(true); }
    if (act === 'auto') {
      if (timer) return stop();
      if (i === frames.length - 1) i = 0;
      a.textContent = '❚❚ 暂停'; draw();
      timer = setInterval(() => { if (i >= frames.length - 1) return stop(); i++; draw(); }, 3800);
    }
  });
  draw(opts.all);
  return box;
}

/* ---------- 章节讲解 ---------- */
let curLesson = {};
function viewChapter(ch) {
  const ls = LESSONS.filter(l => l.ch === ch);
  const id = curLesson[ch] && ls.find(l => l.id === curLesson[ch]) ? curLesson[ch] : ls[0].id;
  const L = ls.find(l => l.id === id);
  const v = $('#view'); v.innerHTML = '';
  const pills = document.createElement('div'); pills.className = 'pills';
  pills.innerHTML = ls.map(l => `<button class="pill ${l.id === id ? 'on' : ''}" data-l="${l.id}">${esc(l.title)}</button>`).join('');
  pills.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) { curLesson[ch] = b.dataset.l; viewChapter(ch); window.scrollTo({ top: 0 }); } });
  v.appendChild(pills);

  const c1 = card(`<h2>${esc(L.title)}</h2><div class="sub">第 ${ch} 章 ${CH[ch]} · ${esc(L.src)}</div>
    <h3>思路：为什么这样做</h3><div class="prose">${L.idea}</div>
    <h3>解题步骤</h3><ol class="steps-list prose">${L.steps.map(s => `<li>${s}</li>`).join('')}</ol>`);
  v.appendChild(c1); typeset(c1);

  L.examples.forEach(ex => {
    const c = card(`<h3>${ex.name}</h3><div class="prob">${ex.problem}</div><div class="mtabs pills"></div><div class="pl"></div>`);
    const tabs = $('.mtabs', c), pl = $('.pl', c);
    function show(k) {
      tabs.innerHTML = ex.methods.length > 1 ? ex.methods.map((m, j) => `<button class="pill ${j === k ? 'on' : ''}" data-m="${j}">${m.name}</button>`).join('') : `<span class="sub">${ex.methods[0].name}</span>`;
      pl.innerHTML = ''; pl.appendChild(player(ex.methods[k].frames)); typeset(tabs);
    }
    tabs.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) show(+b.dataset.m); });
    show(0); v.appendChild(c); typeset(c);
  });

  const c3 = card(`<h3>口诀</h3><div class="mn">${L.mnemonic}</div><h3>易错点</h3><ul class="pit prose">${L.pitfalls.map(p => `<li>${p}</li>`).join('')}</ul>`);
  v.appendChild(c3); typeset(c3);

  const c4 = card(`<h3>出题考我</h3><div class="quiz"></div>`); const qz = $('.quiz', c4);
  L.quiz.forEach((q, k) => {
    const key = L.id + ':' + k, done = S.quiz[key];
    const blk = document.createElement('div');
    blk.innerHTML = `<div class="q">${k + 1}. ${q.q}</div><div class="opts">${q.opts.map((o, j) => `<button class="opt" data-j="${j}">${'ABCD'[j]}. ${o}</button>`).join('')}</div><div class="whybox"></div>`;
    function reveal(pick) {
      blk.querySelectorAll('.opt').forEach(b => { const j = +b.dataset.j; if (j === q.ans) b.classList.add('right'); else if (j === pick) b.classList.add('wrong'); });
      $('.whybox', blk).innerHTML = `<div class="why"><b>${pick === q.ans ? '✓ 对了。' : '✗ 正确答案是 ' + 'ABCD'[q.ans] + '。'}</b> ${q.why}</div>`;
      typeset(blk);
    }
    blk.addEventListener('click', e => {
      const b = e.target.closest('.opt'); if (!b || blk.dataset.done) return; blk.dataset.done = 1;
      const pick = +b.dataset.j; S.quiz[key] = pick === q.ans ? 'right' : 'wrong'; save(); renderStats(); reveal(pick);
    });
    if (done) { blk.dataset.done = 1; reveal(done === 'right' ? q.ans : -1); }
    qz.appendChild(blk);
  });
  const reset = document.createElement('button'); reset.className = 'btn'; reset.textContent = '重做本课小测';
  reset.style.marginTop = '12px';
  reset.onclick = () => { L.quiz.forEach((_, k) => delete S.quiz[L.id + ':' + k]); save(); renderStats(); viewChapter(ch); };
  c4.appendChild(reset); v.appendChild(c4); typeset(c4);
}
function card(html) { const d = document.createElement('section'); d.className = 'card'; d.innerHTML = html; return d; }

/* ---------- 题卡 ---------- */
function qCard(q, o = {}) {
  const st = stOf(q.id);
  const c = card(`<div class="qhead"><span class="ref">${esc(q.ref || '判断题')}</span><span class="chip src">${esc(q.src)}</span><span class="chip">第 ${q.ch} 章</span><span class="chip">${q.type}</span>
    ${st ? `<span class="chip ${st}">${{ ok: '会了', no: '还不会', rev: '需要复习' }[st]}</span>` : ''}</div>
    <div class="qbody">${q.q}</div><div class="more"></div>`);
  const more = $('.more', c);
  if (q.type === '选择') {
    const done = S.jd[q.id];
    more.innerHTML = `<div class="quiz"><div class="opts">${q.opts.map((o, j) => `<button class="opt" data-j="${j}">${'ABCD'[j]}. ${o}</button>`).join('')}</div></div><div class="jw"></div>`;
    const show = pick => {
      more.querySelectorAll('.opt').forEach(b => { const j = +b.dataset.j; b.disabled = true; if (j === q.ans) b.classList.add('right'); else if (j === pick) b.classList.add('wrong'); });
      $('.jw', more).innerHTML = `<div class="why"><b>${pick === q.ans ? '✓ 选对了。' : '✗ 正确答案是 ' + 'ABCD'[q.ans] + '。'}</b> ${q.why}</div>`; typeset(more);
    };
    more.addEventListener('click', e => {
      const b = e.target.closest('.opt'); if (!b || b.disabled) return; const pick = +b.dataset.j, right = pick === q.ans;
      S.jd[q.id] = right ? 'right' : 'wrong:' + pick; if (!right) S.wrong[q.id] = Date.now(); save(); renderStats(); show(pick);
    });
    if (done) show(done === 'right' ? q.ans : +String(done).split(':')[1]);
  } else if (q.type === '判断') {
    const done = S.jd[q.id];
    more.innerHTML = `<div class="tf"><button class="btn" data-t="1">✓ 对</button><button class="btn" data-t="0">✗ 错</button></div><div class="jw"></div>`;
    const show = pick => {
      const right = (pick === 1) === q.truth;
      $('.jw', more).innerHTML = `<div class="why"><b>${right ? '✓ 判断正确。' : '✗ 判断错误。'}本题${q.truth ? '正确' : '错误'}。</b> ${q.why}</div>`;
      more.querySelectorAll('[data-t]').forEach(b => b.disabled = true); typeset(more);
    };
    more.addEventListener('click', e => {
      const b = e.target.closest('[data-t]'); if (!b) return; const pick = +b.dataset.t; const right = (pick === 1) === q.truth;
      S.jd[q.id] = right ? 'right' : 'wrong'; if (!right) S.wrong[q.id] = Date.now(); save(); renderStats(); show(pick);
    });
    if (done) show(done === 'right' ? (q.truth ? 1 : 0) : (q.truth ? 0 : 1));
  } else {
    more.innerHTML = `${q.hint ? `<details><summary>提示</summary><div class="dz mj-skip">${q.hint}</div></details>` : ''}
      <details class="sol"><summary>逐步解答（${q.steps.length} 步）</summary><div class="plh"></div></details>
      <details><summary>最终答案</summary><div class="dz mj-skip">${q.answer}</div></details>
      ${q.exam ? `<details><summary>考试写法（可直接抄到答题纸）</summary><div class="exam dz mj-skip">${q.exam}</div></details>` : ''}
      ${q.mine && (o.showMine || inWrong(q)) ? `<div class="mine"><b>你的作业：</b>${q.mine}</div>` : ''}`;
    more.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => {
      const z = $('.dz', d); if (d.open && z && z.classList.contains('mj-skip')) { z.classList.remove('mj-skip'); typeset(z); }
    }));
    const sol = $('.sol', more);
    sol.addEventListener('toggle', () => { const ph = $('.plh', sol); if (sol.open && !ph.firstChild) ph.appendChild(player(q.steps)); });
  }
  const sb = document.createElement('div'); sb.className = 'status';
  sb.innerHTML = [['ok', '会了'], ['no', '还不会'], ['rev', '需要复习']].map(([k, t]) => `<button class="btn ${st === k ? 'on-' + k : ''}" data-s="${k}">${t}</button>`).join('');
  sb.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; setStatus(q.id, b.dataset.s); const n = qCard(q, o); c.replaceWith(n); typeset(n); o.onChange && o.onChange(); });
  c.appendChild(sb);
  return c;
}

/* ---------- 刷题 ---------- */
const F = { ch: '0', src: '0', type: '0', st: '0' };
function viewBank() {
  const v = $('#view');
  const opt = (k, list, label) => `<label>${label}<select data-f="${k}"><option value="0">全部</option>${list.map(x => `<option value="${x[0]}" ${F[k] === String(x[0]) ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>`;
  v.innerHTML = `<div class="card"><div class="filters">
    ${opt('ch', CHS.map(n => [n, `第 ${n} 章 ${CH[n]}`]), '章节')}
    ${opt('src', SOURCES.map(s => [s, s + `（${BANK.filter(q => q.src === s).length}）`]), '来源')}
    ${opt('type', TYPES.map(s => [s, s + `（${BANK.filter(q => q.type === s).length}）`]), '题型')}
    ${opt('st', [['none', '未标记'], ['ok', '会了'], ['no', '还不会'], ['rev', '需要复习']], '状态')}
    <span class="sub" id="cnt"></span></div></div><div id="list"></div>`;
  v.querySelectorAll('select').forEach(s => s.addEventListener('change', () => { F[s.dataset.f] = s.value; drawList(); }));
  drawList();
}
function drawList() {
  const list = BANK.filter(q => (F.ch === '0' || String(q.ch) === F.ch) && (F.src === '0' || q.src === F.src) && (F.type === '0' || q.type === F.type)
    && (F.st === '0' || (F.st === 'none' ? !stOf(q.id) : stOf(q.id) === F.st)));
  $('#cnt').textContent = `共 ${list.length} 题`;
  const box = $('#list'); box.innerHTML = '';
  if (!list.length) box.innerHTML = `<div class="card empty">${F.src === '考研真题' ? '考研真题还没加进来；把题目发给我就能入库。' : '这个筛选下没有题。'}</div>`;
  list.forEach(q => box.appendChild(qCard(q)));
  typeset(box);
}

/* ---------- 错题本 ---------- */
function viewWrong() {
  const v = $('#view'); v.innerHTML = '';
  const wrong = BANK.filter(inWrong), rev = BANK.filter(q => stOf(q.id) === 'rev' && !inWrong(q));
  const qw = [];
  LESSONS.forEach(L => L.quiz.forEach((q, k) => { if (S.quiz[L.id + ':' + k] === 'wrong') qw.push({ L, q, k }); }));
  v.appendChild(card(`<h2>错题本</h2><p class="sub">“还不会”的题、判断题做错的、讲解小测选错的，以及作业里写错的，都会自动出现在这里。标成“会了”就会移出。</p>`));
  if (!wrong.length && !qw.length) v.appendChild(card('<div class="empty">错题本是空的。</div>'));
  wrong.forEach(q => v.appendChild(qCard(q, { showMine: true, onChange: () => viewWrong() })));
  if (qw.length) {
    const c = card(`<h3>讲解小测里选错的题（${qw.length}）</h3>` + qw.map(({ L, q }) => `<div class="q" style="margin-top:12px"><span class="chip">${esc(L.title)}</span> ${q.q}</div><div class="why"><b>答案 ${'ABCD'[q.ans]}：</b>${q.opts[q.ans]}。${q.why}</div>`).join('')
      + `<button class="btn" style="margin-top:12px" id="clrq">已掌握，清空这些小测记录</button>`);
    v.appendChild(c);
    $('#clrq', c).onclick = () => { qw.forEach(({ L, k }) => S.quiz[L.id + ':' + k] = 'right'); save(); renderStats(); viewWrong(); };
  }
  v.appendChild(card(`<h2>待复习（${rev.length}）</h2>${rev.length ? '' : '<p class="sub">在题卡上点“需要复习”就会放进这里。</p>'}`));
  rev.forEach(q => v.appendChild(qCard(q, { onChange: () => viewWrong() })));
  typeset(v);
}

/* ---------- 考前速刷 ---------- */
let drillIdx = 0;
function drillList() {
  const out = [];
  for (const ch of CHS) for (const t of TYPES) {
    const pool = BANK.filter(q => q.ch === ch && q.type === t);
    if (!pool.length) continue;
    // 优先：往年期中卷 → 作业里做错过的 → 有考试写法的 → 第一题
    out.push(pool.find(q => q.src === '往年期中卷') || pool.find(q => q.mine) || pool.find(q => q.exam) || pool[0]);
  }
  return out;
}
function viewDrill() {
  const list = drillList(); drillIdx = Math.min(drillIdx, list.length - 1);
  const q = list[drillIdx], v = $('#view'); v.innerHTML = '';
  const done = list.filter(x => stOf(x.id) === 'ok').length;
  const head = card(`<div class="filters"><b>考前速刷</b><span class="sub">每章每种题型挑一道代表题（有期中真题的优先用真题），按章节排好，一路往下刷。已会 ${done} / ${list.length}</span>
    <span style="margin-left:auto;display:flex;gap:6px"><button class="btn" id="dp" ${drillIdx === 0 ? 'disabled' : ''}>◀ 上一题</button><span class="counter" style="margin:auto 4px">${drillIdx + 1} / ${list.length}</span><button class="btn primary" id="dn" ${drillIdx === list.length - 1 ? 'disabled' : ''}>下一题 ▶</button></span></div>
    <div class="pills" style="margin:8px 0 0">${list.map((x, k) => `<button class="pill ${k === drillIdx ? 'on' : ''}" data-k="${k}" title="${esc(x.ref || '判断题')}">${x.ch}·${x.type[0]}${stOf(x.id) === 'ok' ? ' ✓' : ''}</button>`).join('')}</div>`);
  head.addEventListener('click', e => {
    if (e.target.id === 'dp') { drillIdx--; viewDrill(); }
    else if (e.target.id === 'dn') { drillIdx++; viewDrill(); }
    else { const b = e.target.closest('[data-k]'); if (b) { drillIdx = +b.dataset.k; viewDrill(); } }
  });
  v.appendChild(head);
  v.appendChild(qCard(q, { showMine: true, onChange: () => viewDrill() }));
  typeset(v);
}

/* ---------- 口诀总卡 ---------- */
function viewCards() {
  const v = $('#view'); v.innerHTML = '';
  const g = document.createElement('div'); g.className = 'grid2';
  LESSONS.forEach(L => {
    const q = L.quiz[0];
    g.appendChild(card(`<div class="qhead"><span class="chip">第 ${L.ch} 章</span><b>${esc(L.title)}</b></div><div class="mn">${L.mnemonic}</div>
      <h3>小例子</h3><div class="qbody">${q.q}</div><div class="why"><b>答：</b>${q.opts[q.ans]}。${q.why}</div>
      <h3>最常扣分</h3><div class="mine" style="margin-top:0">${L.pitfalls[0]}</div>`));
  });
  v.appendChild(g); typeset(v);
}

/* ---------- 全书框架 ---------- */
function viewMap() {
  const O = window.OVERVIEW, v = $('#view'); v.innerHTML = '';
  const all = O.sections.flatMap(c => c.items.map((it, k) => c.ch + '-' + k));
  const done = all.filter(k => S.sec[k]).length;
  v.appendChild(card(`<h2>全书总复习：同济《线性代数》第七版 第 1–6 章</h2>
    <p class="sub">课本每一节都对应到下面的讲解和题目。复习完一节就勾上（进度存在你的账户里）。点“讲解”跳到那一课，点题数直接筛出这一章的题。</p>
    <div class="meter" aria-label="已复习 ${done} / ${all.length} 节"><i style="width:${done / all.length * 100}%"></i></div>
    <div class="sub" style="margin-top:4px">已复习 <b>${done}</b> / ${all.length} 节 · 题库 ${BANK.length} 题（往年期中卷 ${BANK.filter(q => q.src === '往年期中卷').length}、课后作业 ${BANK.filter(q => q.src === '课后作业').length}、课本习题 ${BANK.filter(q => q.src === '课本习题').length}）</div>`));
  if (RITEMS.length) {
    const rcDone = RITEMS.filter(c => RS.status[c.id] === 'known').length;
    const bn = document.createElement('section'); bn.className = 'rc-banner';
    bn.innerHTML = `<div><h3>背诵提纲 · 6 章 ${RITEMS.length} 条核心公式与口诀</h3>
      <div class="sub">分章提纲（融合 Kira 公式速通板书，支持挖空背诵、筛选必背与 A4 打印）＋ 抽卡自测 · 已背 <b>${rcDone}</b> / ${RITEMS.length} 条</div></div>
      <a class="btn primary" href="#recite" style="text-decoration:none">进入背诵提纲 →</a>`;
    v.appendChild(bn);
  }
  const g = document.createElement('div'); g.className = 'grid2';
  O.sections.forEach(c => {
    const n = BANK.filter(q => q.ch === c.ch).length;
    const el = card(`<div class="qhead"><b>第 ${c.ch} 章 ${CH[c.ch]}</b><button class="chip src linkq" data-ch="${c.ch}" style="margin-left:auto;cursor:pointer">${n} 题 →</button></div>
      <ul class="secs">${c.items.map(([t, gist, lid], k) => { const key = c.ch + '-' + k; const L = LESSONS.find(x => x.id === lid);
        return `<li><label><input type="checkbox" data-k="${key}" ${S.sec[key] ? 'checked' : ''}> <b>${t}</b></label><div class="sub">${gist}${L ? ` · <a href="#ch${c.ch}" data-l="${lid}" data-c="${c.ch}">讲解：${esc(L.title)}</a>` : ''}</div></li>`; }).join('')}</ul>`);
    g.appendChild(el);
  });
  g.addEventListener('change', e => { const k = e.target.dataset.k; if (!k) return; if (e.target.checked) S.sec[k] = 1; else delete S.sec[k]; save(); viewMap(); });
  g.addEventListener('click', e => {
    const a = e.target.closest('a[data-l]'); if (a) { curLesson[+a.dataset.c] = a.dataset.l; return; }
    const b = e.target.closest('.linkq'); if (b) { F.ch = b.dataset.ch; F.src = '0'; F.type = '0'; F.st = '0'; location.hash = 'bank'; }
  });
  v.appendChild(g);
  O.tables.forEach(T => v.appendChild(card(`<h3>${T.title}</h3><div class="tw"><table class="tbl"><thead><tr>${T.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${T.rows.map(r => `<tr>${r.map((x, j) => j === 0 ? `<th>${x}</th>` : `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)));
  typeset(v);
}

/* ---------- 背诵提纲（分章提纲默认 + 挖空背诵 + 抽卡自测） ---------- */
const RCHAPTERS = window.RECITE_CHAPTERS || [];
const RITEMS = window.RECITE_ITEMS || window.RECITE_DECK || [];
const RITEM_MAP = Object.fromEntries(RITEMS.map(c => [c.id, c]));
const RCH_MAP = Object.fromEntries(RCHAPTERS.map(c => [c.id, c]));
const RKEY = 'review_hub_xiandai_recite_v1';
let RS = { status: {}, mode: 'outline', cat: 'all', cloze: false, onlyCore: false, onlyUnmastered: false, reviews: 0 };
try {
  const raw = localStorage.getItem(RKEY);
  if (raw) {
    const p = JSON.parse(raw);
    if (p && typeof p === 'object') {
      if (p.status && typeof p.status === 'object') RS.status = p.status;
      if (p.mode === 'outline' || p.mode === 'flash') RS.mode = p.mode;
      else if (p.mode === 'cloze') { RS.mode = 'outline'; RS.cloze = true; }
      if (typeof p.cat === 'string' && (p.cat === 'all' || RCH_MAP[p.cat])) RS.cat = p.cat;
      if (typeof p.cloze === 'boolean') RS.cloze = p.cloze;
      RS.onlyCore = !!p.onlyCore;
      RS.onlyUnmastered = !!p.onlyUnmastered;
      RS.reviews = Number.isFinite(+p.reviews) ? +p.reviews : 0;
    }
  }
} catch (e) {}
function saveRecite() {
  try { localStorage.setItem(RKEY, JSON.stringify(RS)); } catch (e) {}
}

let rcQueue = [], rcIdx = 0, rcFlipped = false, rcHint = false, rcShuffled = false, rcResetArmed = false, olClozeAllOpen = false;
function filteredReciteItems(chFilter) {
  const targetCh = chFilter !== undefined ? chFilter : RS.cat;
  return RITEMS.filter(c =>
    (targetCh === 'all' || c.ch === targetCh)
    && (!RS.onlyCore || !!c.core)
    && (!RS.onlyUnmastered || RS.status[c.id] !== 'known')
  );
}
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
}
function buildReciteQueue(shuffle) {
  rcShuffled = !!shuffle;
  const list = filteredReciteItems().map(c => ({ id: c.id, requeued: false }));
  if (rcShuffled) shuffleArray(list);
  rcQueue = list;
  rcIdx = 0;
  rcFlipped = false;
  rcHint = false;
}
function reciteCounts(pool) {
  const arr = pool || RITEMS;
  let known = 0, fuzzy = 0, again = 0;
  arr.forEach(c => {
    const st = RS.status[c.id];
    if (st === 'known') known++;
    else if (st === 'fuzzy') fuzzy++;
    else if (st === 'again') again++;
  });
  return { total: arr.length, known, fuzzy, again, fresh: arr.length - known - fuzzy - again, undone: arr.length - known };
}
function tagClassOf(t) {
  if (t === 'Kira速通') return 'kira';
  if (t === '易错') return 'pit';
  return 'core';
}
function renderOutlineBody(html, cloze) {
  const s = String(html || '');
  if (!cloze) return s.replace(/⟪([^⟫]+)⟫/g, '<span class="ol-key">$1</span>');
  return s.replace(/⟪([^⟫]+)⟫/g, (_, inner) =>
    `<button type="button" class="ol-blank${olClozeAllOpen ? ' open' : ''}" data-blank="1" aria-expanded="${olClozeAllOpen ? 'true' : 'false'}"><span class="ol-blank-in">${inner}</span></button>`);
}
function statusBadgeHtml(st) {
  if (st === 'known') return '<span class="chip ok">已背</span>';
  if (st === 'fuzzy') return '<span class="chip rev">模糊</span>';
  if (st === 'again') return '<span class="chip no">未记住</span>';
  return '<span class="chip">未背</span>';
}
function rateReciteFlash(rating) {
  if (rcIdx >= rcQueue.length) return;
  const cur = rcQueue[rcIdx];
  RS.status[cur.id] = rating;
  RS.reviews = (RS.reviews || 0) + 1;
  saveRecite();
  if (rating === 'again') {
    const pos = Math.min(rcIdx + 4, rcQueue.length);
    rcQueue.splice(pos, 0, { id: cur.id, requeued: true });
  } else if (rating === 'known') {
    for (let k = rcQueue.length - 1; k > rcIdx; k--) {
      if (rcQueue[k].id === cur.id) rcQueue.splice(k, 1);
    }
  }
  rcIdx++;
  rcFlipped = false;
  rcHint = false;
  rcResetArmed = false;
  viewRecite(true);
}
function updateReciteHeader(root) {
  const allC = reciteCounts(RITEMS);
  const pct = allC.total ? Math.round(allC.known / allC.total * 100) : 0;
  const bar = $('.rc-meter-bar', root);
  if (bar) bar.style.width = pct + '%';
  const sum = $('.rc-summary', root);
  if (sum) {
    let html = `<span class="chip ok">已背 <b>${allC.known}</b> / ${allC.total} (${pct}%)</span>`
      + `<span class="chip">未背 <b>${allC.undone}</b></span>`;
    if (RS.mode === 'flash') {
      html += `<span class="chip rev">模糊 <b>${allC.fuzzy}</b></span>`
        + `<span class="chip no">未记住 <b>${allC.again}</b></span>`;
    }
    sum.innerHTML = html;
  }
}
function viewRecite(keepQueue) {
  const v = $('#view'); v.innerHTML = '';
  if (!keepQueue) buildReciteQueue(rcShuffled);

  const allC = reciteCounts(RITEMS);
  const pct = allC.total ? Math.round(allC.known / allC.total * 100) : 0;
  const head = document.createElement('section');
  head.className = 'ol-toolbar';
  head.innerHTML = `<div class="ol-top">
      <div><h2>线性代数 I · 背诵提纲</h2><div class="sub">同济第七版第 1–6 章 × 一高数 Kira 公式速通板书 · 进度保存在本浏览器</div></div>
      <div class="ol-modes" role="tablist" aria-label="视图切换">
        <button type="button" class="btn ${RS.mode === 'outline' ? 'on' : ''}" data-rmode="outline">分章提纲</button>
        <button type="button" class="btn ${RS.mode === 'flash' ? 'on' : ''}" data-rmode="flash">抽卡自测</button>
      </div>
    </div>
    <div class="meter" style="margin-top:10px" aria-label="已背 ${allC.known} / ${allC.total} 条"><i class="rc-meter-bar" style="width:${pct}%"></i></div>
    <div class="stats rc-summary" style="margin-top:8px"></div>
    <div class="ol-controls">
      ${RS.mode === 'outline' ? `
        <div class="ol-modes" role="group" aria-label="阅读与挖空切换">
          <button type="button" class="btn ${!RS.cloze ? 'on' : ''}" data-clzmode="full">显示全文</button>
          <button type="button" class="btn ${RS.cloze ? 'on' : ''}" data-clzmode="cloze">挖空背诵</button>
        </div>
        ${RS.cloze ? '<button type="button" class="btn" id="ol-hide-all">全部遮罩</button><button type="button" class="btn" id="ol-show-all">全部核对</button>' : ''}
        <label><input type="checkbox" id="rc-core" ${RS.onlyCore ? 'checked' : ''}> 仅看核心必背</label>
        <label><input type="checkbox" id="rc-only" ${RS.onlyUnmastered ? 'checked' : ''}> 只看未背</label>
        <button type="button" class="btn" id="rc-print">打印 / 存PDF</button>
        <button type="button" class="btn ${rcResetArmed ? 'danger' : ''}" id="rc-reset" style="margin-left:auto">${rcResetArmed ? '再次点击确认重置' : '重置进度'}</button>
      ` : `
        <label><input type="checkbox" id="rc-core" ${RS.onlyCore ? 'checked' : ''}> 仅看核心必背</label>
        <label><input type="checkbox" id="rc-only" ${RS.onlyUnmastered ? 'checked' : ''}> 只看未背</label>
        <button type="button" class="btn" id="rc-shuffle">${rcShuffled ? '重新随机打乱' : '随机打乱'}</button>
        <button type="button" class="btn" id="rc-order" ${rcShuffled ? '' : 'disabled'}>按章节顺序</button>
        <button type="button" class="btn ${rcResetArmed ? 'danger' : ''}" id="rc-reset" style="margin-left:auto">${rcResetArmed ? '再次点击确认重置' : '重置进度'}</button>
      `}
    </div>
    <div class="ol-jump" aria-label="章节快速跳转">
      <button type="button" class="pill ${RS.cat === 'all' ? 'on' : ''}" data-rcat="all">全部章节 (${RITEMS.length})</button>
      ${RCHAPTERS.map(c => {
        const n = RITEMS.filter(x => x.ch === c.id).length;
        return `<button type="button" class="pill ${RS.cat === c.id ? 'on' : ''}" data-rcat="${c.id}">${esc(c.short)} (${n})</button>`;
      }).join('')}
    </div>`;
  updateReciteHeader(head);

  head.addEventListener('click', e => {
    const mb = e.target.closest('[data-rmode]');
    if (mb) {
      const m = mb.dataset.rmode;
      if (RS.mode !== m) {
        RS.mode = m; rcResetArmed = false; saveRecite();
        if (m === 'flash') buildReciteQueue(rcShuffled);
        viewRecite(true);
      }
      return;
    }
    const cm = e.target.closest('[data-clzmode]');
    if (cm) {
      const next = cm.dataset.clzmode === 'cloze';
      if (RS.cloze !== next) { RS.cloze = next; olClozeAllOpen = false; rcResetArmed = false; saveRecite(); viewRecite(true); }
      return;
    }
    if (e.target.id === 'ol-hide-all') {
      olClozeAllOpen = false;
      const stg = $('#rc-stage');
      if (stg) {
        stg.querySelectorAll('button.ol-blank, .ol-mask-blk').forEach(el => {
          el.classList.remove('open'); el.setAttribute('aria-expanded', 'false');
        });
      }
      return;
    }
    if (e.target.id === 'ol-show-all') {
      olClozeAllOpen = true;
      const stg = $('#rc-stage');
      if (stg) {
        stg.querySelectorAll('button.ol-blank, .ol-mask-blk').forEach(el => {
          el.classList.add('open'); el.setAttribute('aria-expanded', 'true');
        });
        typeset(stg);
      }
      return;
    }
    if (e.target.id === 'rc-print') {
      if (typeof window.print === 'function') window.print();
      return;
    }
    const cb = e.target.closest('[data-rcat]');
    if (cb) {
      RS.cat = cb.dataset.rcat; rcResetArmed = false; saveRecite(); buildReciteQueue(rcShuffled); viewRecite(true);
      return;
    }
    if (e.target.id === 'rc-shuffle') {
      rcResetArmed = false; buildReciteQueue(true); viewRecite(true);
      return;
    }
    if (e.target.id === 'rc-order') {
      rcResetArmed = false; buildReciteQueue(false); viewRecite(true);
      return;
    }
    if (e.target.id === 'rc-reset') {
      if (!rcResetArmed) {
        rcResetArmed = true;
        e.target.textContent = '再次点击确认重置';
        e.target.classList.add('danger');
        return;
      }
      RS.status = {}; RS.reviews = 0; rcResetArmed = false; saveRecite(); buildReciteQueue(rcShuffled); viewRecite(true);
    }
  });
  const coreChk = $('#rc-core', head);
  if (coreChk) coreChk.addEventListener('change', () => {
    RS.onlyCore = coreChk.checked; rcResetArmed = false; saveRecite(); buildReciteQueue(rcShuffled); viewRecite(true);
  });
  const onlyChk = $('#rc-only', head);
  if (onlyChk) onlyChk.addEventListener('change', () => {
    RS.onlyUnmastered = onlyChk.checked; rcResetArmed = false; saveRecite(); buildReciteQueue(rcShuffled); viewRecite(true);
  });
  v.appendChild(head);

  const stage = document.createElement('div');
  stage.id = 'rc-stage';
  v.appendChild(stage);

  if (RS.mode === 'outline') renderReciteOutline(stage, head);
  else renderReciteFlash(stage);
  typeset(v);
}

function renderReciteOutline(stage, headRoot) {
  stage.innerHTML = '';
  const chs = RS.cat === 'all' ? RCHAPTERS : RCHAPTERS.filter(c => c.id === RS.cat);
  let shownCount = 0;

  chs.forEach(ch => {
    const chAll = RITEMS.filter(it => it.ch === ch.id);
    const chVisible = filteredReciteItems(ch.id);
    if (!chVisible.length) return;
    shownCount += chVisible.length;

    const chDone = chAll.filter(it => RS.status[it.id] === 'known').length;
    const art = document.createElement('article');
    art.className = 'ol-chapter';
    art.id = 'ol-' + ch.id;
    art.dataset.ch = ch.id;

    let inner = `<header class="ol-ch-head">
      <h2>${esc(ch.num)} ${esc(ch.title)}</h2>
      <span class="ol-ch-stat" data-ch-stat="${ch.id}">已背 ${chDone} / ${chAll.length}</span>
      <div class="ol-ch-lead">${esc(ch.lead)}</div>
    </header>`;

    ch.sections.forEach(sec => {
      const secItems = chVisible.filter(it => it.sec === sec.id);
      if (!secItems.length) return;
      inner += `<section class="ol-sec"><h3 class="ol-sec-title">${esc(sec.num)}${esc(sec.title)}</h3>`;
      secItems.forEach((it, idx) => {
        const done = RS.status[it.id] === 'known';
        const tagsHtml = (it.tags || []).map(t => `<span class="ol-tag ${tagClassOf(t)}">${esc(t)}</span>`).join('')
          + (it.ref ? `<span class="ol-tag">${esc(it.ref)}</span>` : '');
        const formulaHtml = it.formula
          ? (RS.cloze
            ? `<div class="ol-formula ol-mask-blk${olClozeAllOpen ? ' open' : ''}" data-mask="1" data-mask-label="点击核对核心公式" role="button" tabindex="0" aria-expanded="${olClozeAllOpen ? 'true' : 'false'}"><div class="ol-mask-in">${it.formula}</div></div>`
            : `<div class="ol-formula">${it.formula}</div>`)
          : '';
        const kiraHtml = it.kira ? `<div class="ol-kira"><b>Kira 速记：</b>${it.kira}</div>` : '';
        const pitHtml = it.pit
          ? (RS.cloze
            ? `<div class="ol-pit ol-mask-blk${olClozeAllOpen ? ' open' : ''}" data-mask="1" data-mask-label="点击核对易错点" role="button" tabindex="0" aria-expanded="${olClozeAllOpen ? 'true' : 'false'}"><div class="ol-mask-in"><b>易错提醒：</b>${it.pit}</div></div>`
            : `<div class="ol-pit"><b>易错提醒：</b>${it.pit}</div>`)
          : '';
        inner += `<div class="ol-item${done ? ' is-done' : ''}" data-cid="${it.id}">
          <div class="ol-item-head">
            <span class="ol-item-title">${idx + 1}. ${it.title}</span>
            ${tagsHtml}
            <button type="button" class="ol-done-btn${done ? ' is-done' : ''}" data-toggle-done="${it.id}">${done ? '已背' : '未背'}</button>
          </div>
          <div class="ol-body">${renderOutlineBody(it.body, RS.cloze)}</div>
          ${formulaHtml}${kiraHtml}${pitHtml}
        </div>`;
      });
      inner += '</section>';
    });

    art.innerHTML = inner;
    stage.appendChild(art);
  });

  if (!shownCount) {
    stage.appendChild(card(`<div class="empty">
      <div style="font-size:17px;font-weight:700;color:var(--ok);margin-bottom:6px">当前筛选下的提纲条目已全部背完</div>
      <div class="sub">可取消“只看未背”或“仅看核心必背”，或切换至全部章节复盘。</div>
      <div style="margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <button type="button" class="btn primary" id="ol-clear-filter">显示全部提纲</button>
      </div></div>`));
    stage.addEventListener('click', e => {
      if (e.target.id === 'ol-clear-filter') {
        RS.onlyUnmastered = false; RS.onlyCore = false; RS.cat = 'all';
        saveRecite(); buildReciteQueue(rcShuffled); viewRecite(true);
      }
    });
    return;
  }

  function revealToggle(el) {
    const opened = el.classList.toggle('open');
    el.setAttribute('aria-expanded', opened ? 'true' : 'false');
    if (opened) typeset(el);
  }

  stage.addEventListener('click', e => {
    const blank = e.target.closest('button.ol-blank');
    if (blank) { revealToggle(blank); return; }

    const mask = e.target.closest('.ol-mask-blk');
    if (mask) { revealToggle(mask); return; }

    const doneBtn = e.target.closest('[data-toggle-done]');
    if (doneBtn) {
      const cid = doneBtn.dataset.toggleDone;
      if (!cid) return;
      const nowDone = RS.status[cid] !== 'known';
      if (nowDone) { RS.status[cid] = 'known'; RS.reviews = (RS.reviews || 0) + 1; }
      else delete RS.status[cid];
      saveRecite();
      if (RS.onlyUnmastered) {
        viewRecite(true);
        return;
      }
      const itemEl = doneBtn.closest('.ol-item');
      if (itemEl) itemEl.classList.toggle('is-done', nowDone);
      doneBtn.classList.toggle('is-done', nowDone);
      doneBtn.textContent = nowDone ? '已背' : '未背';
      const chEl = doneBtn.closest('.ol-chapter');
      if (chEl && chEl.dataset.ch) {
        const chId = chEl.dataset.ch;
        const chAll = RITEMS.filter(it => it.ch === chId);
        const chDone = chAll.filter(it => RS.status[it.id] === 'known').length;
        const statEl = $('[data-ch-stat="' + chId + '"]', chEl);
        if (statEl) statEl.textContent = `已背 ${chDone} / ${chAll.length}`;
      }
      updateReciteHeader(headRoot);
    }
  });

  stage.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const mask = e.target.closest && e.target.closest('.ol-mask-blk');
    if (mask) {
      e.preventDefault();
      revealToggle(mask);
    }
  });
}

function renderReciteFlash(stage) {
  stage.innerHTML = '';
  if (!rcQueue.length) {
    stage.appendChild(card(`<div class="empty">
      <div style="font-size:17px;font-weight:700;color:var(--ok);margin-bottom:6px">当前筛选下的卡片已全部背完</div>
      <div class="sub">可以取消勾选“只看未背”复盘全量，或切换到其他章节。</div>
      <div style="margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        ${RS.onlyUnmastered ? '<button type="button" class="btn primary" id="rc-show-all">查看全部卡片</button>' : ''}
        <button type="button" class="btn" id="rc-again-round">打乱重测</button>
      </div></div>`));
    stage.addEventListener('click', e => {
      if (e.target.id === 'rc-show-all') { RS.onlyUnmastered = false; saveRecite(); buildReciteQueue(false); viewRecite(true); }
      else if (e.target.id === 'rc-again-round') { RS.onlyUnmastered = false; saveRecite(); buildReciteQueue(true); viewRecite(true); }
    });
    return;
  }
  if (rcIdx >= rcQueue.length) {
    const remain = filteredReciteItems().length;
    stage.appendChild(card(`<div class="empty">
      <div style="font-size:18px;font-weight:700;color:var(--ok);margin-bottom:6px">本轮抽卡自测完成</div>
      <div class="sub">累计自测 ${RS.reviews || 0} 次 · 当前筛选下还有 <b>${remain}</b> 张卡片${RS.onlyUnmastered ? '未背' : ''}。</div>
      <div style="margin-top:14px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <button type="button" class="btn primary" id="rc-restart">再来一轮</button>
        <button type="button" class="btn" id="rc-reshuffle">打乱再来一轮</button>
        ${RS.onlyUnmastered ? '<button type="button" class="btn" id="rc-unfilter">显示全部卡片</button>' : ''}
      </div></div>`));
    stage.addEventListener('click', e => {
      if (e.target.id === 'rc-restart') { buildReciteQueue(false); viewRecite(true); }
      else if (e.target.id === 'rc-reshuffle') { buildReciteQueue(true); viewRecite(true); }
      else if (e.target.id === 'rc-unfilter') { RS.onlyUnmastered = false; saveRecite(); buildReciteQueue(false); viewRecite(true); }
    });
    return;
  }

  const entry = rcQueue[rcIdx];
  const c = RITEM_MAP[entry.id];
  if (!c) { rcIdx++; renderReciteFlash(stage); return; }
  const chObj = RCH_MAP[c.ch];
  const chLabel = chObj ? (chObj.num + ' ' + chObj.title) : c.ch;
  const st = RS.status[c.id] || '';
  const tagsHtml = (c.tags || []).map(t => `<span class="ol-tag ${tagClassOf(t)}">${esc(t)}</span>`).join('');
  const box = document.createElement('section');
  box.className = 'rc-flash';
  box.innerHTML = `<div class="rc-meta">
      <span class="chip src">${esc(chLabel)}</span>
      ${c.ref ? `<span class="chip">${esc(c.ref)}</span>` : ''}
      ${tagsHtml}
      ${statusBadgeHtml(st)}
      ${entry.requeued ? '<span class="chip no">刚才未记住 · 重测</span>' : ''}
      <span class="counter">第 ${rcIdx + 1} / ${rcQueue.length} 张</span>
    </div>
    <div class="rc-front" id="rc-front-face" title="点击翻面核对答案">${c.front}</div>
    ${!rcFlipped && rcHint ? `<div class="rc-hint-box"><b>口诀提示：</b>${c.hint}</div>` : ''}
    <div class="rc-flip-row">
      <button type="button" class="btn primary" id="rc-flip-btn">${rcFlipped ? '翻回正面 (Space)' : '翻面核对答案 (Space)'}</button>
      ${!rcFlipped ? `<button type="button" class="btn" id="rc-hint-btn">${rcHint ? '隐藏口诀提示 (H)' : '查看口诀提示 (H)'}</button>` : ''}
    </div>
    ${rcFlipped ? `<div class="rc-back">
        <div class="rc-sec plain"><span class="rc-lbl">核心要点</span><div class="ol-body">${renderOutlineBody(c.body, false)}</div></div>
        ${c.formula ? `<div class="rc-sec formula"><span class="rc-lbl">必背公式 / 定理</span><div>${c.formula}</div></div>` : ''}
        ${c.kira ? `<div class="rc-sec plain"><span class="rc-lbl">Kira 速记</span><div>${c.kira}</div></div>` : ''}
        ${c.pit ? `<div class="rc-sec pit"><span class="rc-lbl">易错提醒</span><div>${c.pit}</div></div>` : ''}
      </div>
      <div class="rc-rate">
        <button type="button" class="btn rc-again" data-rate="again">没记住（3张后重测） [1]</button>
        <button type="button" class="btn rc-fuzzy" data-rate="fuzzy">模糊 [2]</button>
        <button type="button" class="btn rc-known" data-rate="known">已记住 [3]</button>
      </div>` : ''}
    <div class="rc-nav">
      <button type="button" class="btn" id="rc-prev" ${rcIdx === 0 ? 'disabled' : ''}>◀ 上一张</button>
      <button type="button" class="btn" id="rc-next" ${rcIdx >= rcQueue.length - 1 ? 'disabled' : ''}>下一张 ▶</button>
      <span class="rc-kbd">快捷键：Space 翻面 · 1/2/3 自评 · H 提示 · ←/→ 切卡</span>
    </div>`;

  box.addEventListener('click', e => {
    const rb = e.target.closest('[data-rate]');
    if (rb) { rateReciteFlash(rb.dataset.rate); return; }
    if (e.target.id === 'rc-flip-btn' || e.target.closest('#rc-front-face')) {
      rcFlipped = !rcFlipped; renderReciteFlash(stage); typeset(stage); return;
    }
    if (e.target.id === 'rc-hint-btn') {
      rcHint = !rcHint; renderReciteFlash(stage); typeset(stage); return;
    }
    if (e.target.id === 'rc-prev' && rcIdx > 0) {
      rcIdx--; rcFlipped = false; rcHint = false; renderReciteFlash(stage); typeset(stage); return;
    }
    if (e.target.id === 'rc-next' && rcIdx < rcQueue.length - 1) {
      rcIdx++; rcFlipped = false; rcHint = false; renderReciteFlash(stage); typeset(stage); return;
    }
  });
  stage.appendChild(box);
}

document.addEventListener('keydown', e => {
  if (route() !== 'recite' || RS.mode !== 'flash') return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = document.activeElement && document.activeElement.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (!rcQueue.length || rcIdx >= rcQueue.length) return;
  const stage = $('#rc-stage');
  if (!stage) return;
  if (e.code === 'Space' || e.key === ' ') {
    e.preventDefault();
    rcFlipped = !rcFlipped; renderReciteFlash(stage); typeset(stage);
  } else if ((e.key === 'h' || e.key === 'H') && !rcFlipped) {
    rcHint = !rcHint; renderReciteFlash(stage); typeset(stage);
  } else if (rcFlipped && e.key === '1') {
    rateReciteFlash('again');
  } else if (rcFlipped && e.key === '2') {
    rateReciteFlash('fuzzy');
  } else if (rcFlipped && e.key === '3') {
    rateReciteFlash('known');
  } else if (e.key === 'ArrowLeft' && rcIdx > 0) {
    rcIdx--; rcFlipped = false; rcHint = false; renderReciteFlash(stage); typeset(stage);
  } else if (e.key === 'ArrowRight' && rcIdx < rcQueue.length - 1) {
    rcIdx++; rcFlipped = false; rcHint = false; renderReciteFlash(stage); typeset(stage);
  }
});

/* ---------- 路由 ---------- */
const ROUTES = [['map', '全书框架'], ['recite', '背诵提纲'], ['ch1', '第1章 行列式'], ['ch2', '第2章 矩阵'], ['ch3', '第3章 方程组'], ['ch4', '第4章 向量组'], ['ch5', '第5章 相似·二次型'], ['ch6', '第6章 线性空间'], ['bank', '刷题'], ['wrong', '错题本'], ['drill', '考前速刷'], ['cards', '口诀总卡']];
function route() { const h = (location.hash || '').slice(1); return ROUTES.some(r => r[0] === h) ? h : 'map'; }
function render() {
  const r = route();
  $('#tabs').innerHTML = ROUTES.map(([k, t]) => `<a href="#${k}" class="${k === r ? 'on' : ''}">${t}</a>`).join('');
  renderStats();
  if (r.startsWith('ch')) viewChapter(+r[2]);
  else if (r === 'recite') viewRecite();
  else if (r === 'bank') viewBank();
  else if (r === 'wrong') viewWrong();
  else if (r === 'drill') viewDrill();
  else if (r === 'map') viewMap();
  else viewCards();
}
window.addEventListener('hashchange', () => { render(); window.scrollTo({ top: 0 }); });
render();
})();
