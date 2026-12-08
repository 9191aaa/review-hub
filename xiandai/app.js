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
    more.innerHTML = `${q.hint ? `<details><summary>💡 提示</summary><div class="dz mj-skip">${q.hint}</div></details>` : ''}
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

/* ---------- 路由 ---------- */
const ROUTES = [['map', '全书框架'], ['ch1', '第1章 行列式'], ['ch2', '第2章 矩阵'], ['ch3', '第3章 方程组'], ['ch4', '第4章 向量组'], ['ch5', '第5章 相似·二次型'], ['ch6', '第6章 线性空间'], ['bank', '刷题'], ['wrong', '错题本'], ['drill', '考前速刷'], ['cards', '口诀总卡']];
function route() { const h = (location.hash || '').slice(1); return ROUTES.some(r => r[0] === h) ? h : 'map'; }
function render() {
  const r = route();
  $('#tabs').innerHTML = ROUTES.map(([k, t]) => `<a href="#${k}" class="${k === r ? 'on' : ''}">${t}</a>`).join('');
  renderStats();
  if (r.startsWith('ch')) viewChapter(+r[2]);
  else if (r === 'bank') viewBank();
  else if (r === 'wrong') viewWrong();
  else if (r === 'drill') viewDrill();
  else if (r === 'map') viewMap();
  else viewCards();
}
window.addEventListener('hashchange', () => { render(); window.scrollTo({ top: 0 }); });
render();
})();
