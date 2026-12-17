// ==================== C 语言互动教材 · 全套交互概念游乐场引擎 ====================
(function () {
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 1. 通用「拆坏代码看报错」Token 游乐场（复刻 #pyhello/1 亲手拆代码，支持真跑 GCC）
  function mountTokenBreaker(mount, lesson, onGoal) {
    const cfg = lesson.playground.config;
    const state = cfg.tokens.map(t => (t.kind === "input" ? t.defaultVal : 0));

    function buildCode() {
      const line = cfg.tokens.map((t, i) => {
        if (t.kind === "static") return t.text;
        if (t.kind === "input") return state[i];
        return t.variants[state[i]].text;
      }).join("");
      return cfg.template.replace("{{LINE}}", line);
    }

    function diagnose() {
      for (let i = 0; i < cfg.tokens.length; i++) {
        const t = cfg.tokens[i];
        if (t.kind === "cycle" && state[i] !== 0) {
          const v = t.variants[state[i]];
          return { ok: !!v.ok, cls: v.ok ? "ok" : "err", msg: v.diag };
        }
      }
      if (cfg.inputCheck) {
        const res = cfg.inputCheck(state);
        if (res) return res;
      }
      return { ok: true, cls: "ok", msg: cfg.okDiag || "✅ 语法完整合法！现在试试点击上面的虚线蓝框，故意把它拆坏看看会发生什么。" };
    }

    function checkGoals() {
      (cfg.goalChecks || []).forEach((fn, gIdx) => {
        if (fn(state)) onGoal(lesson.id, gIdx);
      });
    }

    function render() {
      const diag = diagnose();
      const fullCode = buildCode();
      mount.innerHTML = `
        <div style="font-size:13px;color:var(--muted);margin-bottom:8px;">
          👆 点击下方<b>蓝色虚线块</b>轮换合法/错误写法（或直接改文字），观察报错与原因：
        </div>
        <div class="token-line">
          ${cfg.tokens.map((t, i) => {
            if (t.kind === "static") return `<span class="tok-static">${esc(t.text)}</span>`;
            if (t.kind === "input") {
              return `<input class="tok-input" data-tidx="${i}" value="${esc(state[i])}" style="width:${t.width || 150}px;" />`;
            }
            const v = t.variants[state[i]];
            const label = v.display || (v.text === "" ? "（已删掉）" : v.text);
            const brokenCls = state[i] !== 0 && !v.ok ? " broken" : "";
            return `<button type="button" class="tok-btn${brokenCls}" data-tidx="${i}" title="点击切换">${esc(label)}</button>`;
          }).join("")}
        </div>
        <div class="pg-panel ${diag.cls}">
          <div>${diag.msg}</div>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-sm btn-primary" id="pgRunGccBtn">▶ 编译运行看看</button>
          <button type="button" class="btn btn-sm btn-ghost" id="pgResetTokBtn">↺ 全部还原</button>
        </div>
        <div id="pgGccOut"></div>
      `;

      mount.querySelectorAll(".tok-btn").forEach(btn => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.tidx);
          const len = cfg.tokens[idx].variants.length;
          state[idx] = (state[idx] + 1) % len;
          checkGoals();
          render();
        };
      });
      mount.querySelectorAll(".tok-input").forEach(inp => {
        inp.oninput = () => {
          const idx = Number(inp.dataset.tidx);
          state[idx] = inp.value;
          checkGoals();
          const diagNow = diagnose();
          const panel = mount.querySelector(".pg-panel");
          if (panel) {
            panel.className = "pg-panel " + diagNow.cls;
            panel.innerHTML = `<div>${diagNow.msg}</div>`;
          }
        };
      });
      mount.querySelector("#pgResetTokBtn").onclick = () => {
        cfg.tokens.forEach((t, i) => { state[i] = t.kind === "input" ? t.defaultVal : 0; });
        render();
      };
      mount.querySelector("#pgRunGccBtn").onclick = async () => {
        const out = mount.querySelector("#pgGccOut");
        const curDiag = diagnose();
        if (window.gccState && window.gccState.ok) {
          out.innerHTML = `<div class="run-output">⏳ 正在发送给 ${window.gccState.mode === "cloud" ? "云端 GCC" : "本机 GCC"} 真实编译运行...</div>`;
          try {
            const res = await window.apiRunC(buildCode(), cfg.stdin || "");
            out.innerHTML = window.renderRunBox({ ...res, mode: window.gccState.mode === "cloud" ? "cloud_gcc" : "local_gcc" });
            return;
          } catch (e) {}
        }
        // 纯浏览器降级诊断
        if (!curDiag.ok) {
          out.innerHTML = `<div class="run-output err"><b>❌ 编译诊断拦截（纯浏览器模式）</b><div style="margin-top:6px;">${curDiag.msg}</div></div>`;
        } else {
          const sim = window.runBrowserC ? window.runBrowserC(buildCode(), cfg.stdin || "") : null;
          if (sim && sim.mode === "browser_eval") {
            out.innerHTML = `<div class="run-output ok"><b>✅ 纯浏览器运行通过</b><pre>${esc(sim.stdout || "（无输出）")}</pre></div>`;
          } else {
            out.innerHTML = `<div class="run-output ok"><b>✅ 语法完整通过</b><div style="margin-top:5px;">当前拆改后的代码是合法的 C99 语句：<pre>${esc(buildCode())}</pre></div></div>`;
          }
        }
      };
    }
    render();
  }

  // 2. 类型分拣盒子游乐场（1.2 数据类型，复刻 #pyhello/3）
  function mountTypeSorter(mount, lesson, onGoal) {
    const items = [
      { id: 0, text: "42", box: "int", note: "42 是标准整数 → int" },
      { id: 1, text: "3.14", box: "double", note: "带小数点的实数常量默认是 double" },
      { id: 2, text: "'A'", box: "char", note: "单引号里的单个字符 → char（本质存 ASCII 65）" },
      { id: 3, text: "\"A\"", box: "str", note: "双引号是字符串（char[]），哪怕只有 1 个字母也占 2 字节（含 '\\0'）！" },
      { id: 4, text: "'0'", box: "char", note: "经典陷阱！'0' 是字符型（ASCII 48），绝对不是整数 0！" },
      { id: 5, text: "-7", box: "int", note: "负整数也是 int" },
      { id: 6, text: "3.0", box: "double", note: "只要带了小数点就是浮点型 double" },
      { id: 7, text: "'\\0'", box: "char", note: "空字符结束符，char 型，ASCII 值为 0" },
    ];
    const boxes = [
      { key: "int", title: "int（整型）" },
      { key: "double", title: "double（双精度浮点）" },
      { key: "char", title: "char（单字符）" },
      { key: "str", title: "char[]（字符串）" },
    ];
    let selected = null;
    const placed = {};
    let feedback = "先点上面的一个值，再点下面对应的类型盒子。重点盯防 '0' 和 \"A\"！";
    let fbCls = "";

    function render() {
      mount.innerHTML = `
        <div class="sort-pool">
          ${items.map(it => {
            const isPlaced = !!placed[it.id];
            const isSel = selected === it.id;
            return `<button type="button" class="sort-item ${isSel ? "selected" : ""} ${isPlaced ? "placed" : ""}" data-id="${it.id}" ${isPlaced ? "disabled" : ""}>${esc(it.text)}</button>`;
          }).join("")}
        </div>
        <div class="sort-boxes">
          ${boxes.map(b => {
            const inBox = items.filter(it => placed[it.id] === b.key);
            return `<div class="sort-box" data-box="${b.key}">
              <h5>${esc(b.title)}</h5>
              <div>${inBox.map(it => `<span class="sort-tag">${esc(it.text)}</span>`).join("") || `<span style="font-size:12px;color:var(--muted);">点击放入</span>`}</div>
            </div>`;
          }).join("")}
        </div>
        <div class="pg-panel ${fbCls}">${esc(feedback)}</div>
      `;
      mount.querySelectorAll(".sort-item").forEach(btn => {
        btn.onclick = () => { selected = Number(btn.dataset.id); render(); };
      });
      mount.querySelectorAll(".sort-box").forEach(box => {
        box.onclick = () => {
          if (selected == null) {
            feedback = "请先点上面待分拣的一个值！"; fbCls = "warn"; render(); return;
          }
          const it = items[selected];
          const bKey = box.dataset.box;
          if (it.box === bKey) {
            placed[it.id] = bKey;
            feedback = "✅ 分对了！" + it.note; fbCls = "ok";
            if (it.id === 4) onGoal(lesson.id, 0);
            if (it.id === 3) onGoal(lesson.id, 1);
            if (it.id === 7) onGoal(lesson.id, 2);
            if (Object.keys(placed).length === items.length) onGoal(lesson.id, 3);
            selected = null;
          } else {
            feedback = `❌ 不对哦！${it.text} 不是 ${bKey}。提示：${it.note}`; fbCls = "err";
          }
          render();
        };
      });
    }
    render();
  }

  // 3. 算术滑块游乐场（2.1 整除/取余/强转，复刻 #pyhello/4）
  function mountArithSlider(mount, lesson, onGoal) {
    let a = 7, b = 2, castDouble = false;
    function render() {
      const aStr = castDouble ? `(double)${a}` : `${a}`;
      const divRes = b === 0 ? "运行时崩溃（除以 0！）" : (castDouble ? (a / b).toFixed(4).replace(/\.?0+$/, "") : Math.trunc(a / b));
      const divType = b === 0 ? "err" : (castDouble ? "dbl" : "int");
      const modRes = castDouble ? "编译报错！（% 两边必须都是整数）" : (b === 0 ? "运行时崩溃（对 0 取余！）" : (a % b));
      const modType = (castDouble || b === 0) ? "err" : "int";
      const sumType = castDouble ? "dbl" : "int";

      if (!castDouble && b !== 0 && a % b !== 0) onGoal(lesson.id, 0);
      if (castDouble && b !== 0) onGoal(lesson.id, 1);
      if (castDouble) onGoal(lesson.id, 2);
      if (b === 0 || a < 0) onGoal(lesson.id, 3);

      mount.innerHTML = `
        <div class="slider-row">
          <label><b>a = <span style="color:var(--primary);">${a}</span></b>
            <input type="range" id="slA" min="-9" max="15" value="${a}" />
          </label>
          <label><b>b = <span style="color:var(--primary);">${b}</span></b>
            <input type="range" id="slB" min="0" max="9" value="${b}" />
          </label>
          <label style="cursor:pointer;font-weight:700;">
            <input type="checkbox" id="chkCast" ${castDouble ? "checked" : ""} /> 把 a 写成 <code>(double)a</code>（强制转小数）
          </label>
        </div>
        <table class="arith-table">
          <thead><tr><th>C 表达式</th><th>计算结果</th><th>结果类型</th><th>关键现象</th></tr></thead>
          <tbody>
            <tr><td><code>${aStr} + ${b}</code></td><td><b>${castDouble ? (a + b).toFixed(1) : a + b}</b></td><td><span class="type-pill type-${sumType}">${castDouble ? "double" : "int"}</span></td><td>${castDouble ? "int 与 double 混合自动提升为 double" : "两个 int 相加还是 int"}</td></tr>
            <tr><td><code>${aStr} / ${b}</code></td><td><b>${divRes}</b></td><td><span class="type-pill type-${divType}">${divType === "err" ? "崩溃" : (castDouble ? "double" : "int")}</span></td><td>${b === 0 ? "整数除以 0 会触发 SIGFPE 崩溃！" : (castDouble ? "只要有一边是 double，保留小数" : "两个 int 相除直接砍掉小数（向零截断）！")}</td></tr>
            <tr><td><code>${aStr} % ${b}</code></td><td><b>${modRes}</b></td><td><span class="type-pill type-${modType}">${modType === "err" ? "非法" : "int"}</span></td><td>${castDouble ? "C 语言规定 % 只能用于整型！" : (a < 0 ? "负数取余结果符号与被除数 a 相同！" : "求余数，常用于判断奇偶和拆个位")}</td></tr>
          </tbody>
        </table>
      `;
      mount.querySelector("#slA").oninput = e => { a = Number(e.target.value); render(); };
      mount.querySelector("#slB").oninput = e => { b = Number(e.target.value); render(); };
      mount.querySelector("#chkCast").onchange = e => { castDouble = e.target.checked; render(); };
    }
    render();
  }

  // 4. 自增自减与短路求值实验（2.2）
  function mountIncLab(mount, lesson, onGoal) {
    let i = 5, y = 0, a = 0, b = 10;
    let log = "点击下面任意一句 C 代码，看变量如何变化、短路是否发生：";
    let cls = "";
    function render() {
      mount.innerHTML = `
        <div class="mem-grid">
          <div class="mem-cell"><div class="mem-name">i</div><div class="mem-val">${i}</div></div>
          <div class="mem-cell"><div class="mem-name">y</div><div class="mem-val">${y}</div></div>
          <div class="mem-cell"><div class="mem-name">a</div><div class="mem-val">${a}</div></div>
          <div class="mem-cell"><div class="mem-name">b</div><div class="mem-val">${b}</div></div>
        </div>
        <div class="btn-row" style="margin-bottom:10px;">
          <button class="btn btn-sm btn-primary" id="btnPost">执行 y = i++;</button>
          <button class="btn btn-sm btn-primary" id="btnPre">执行 y = ++i;</button>
          <button class="btn btn-sm btn-warn" id="btnAnd">执行 (a > 5) && (++b > 0)</button>
          <button class="btn btn-sm btn-warn" id="btnOr">执行 (a == 0) || (++b > 0)</button>
          <button class="btn btn-sm btn-ghost" id="btnIncReset">↺ 重置变量</button>
        </div>
        <div class="pg-panel ${cls}">${log}</div>
      `;
      mount.querySelector("#btnPost").onclick = () => {
        const old = i; y = i++;
        log = `<b>后缀 i++：先用旧值，再自增！</b> y 拿到了旧值 <b>${old}</b>，然后 i 变成了 <b>${i}</b>。`;
        cls = "ok"; onGoal(lesson.id, 0); render();
      };
      mount.querySelector("#btnPre").onclick = () => {
        y = ++i;
        log = `<b>前缀 ++i：先自增，再用新值！</b> i 先变成 <b>${i}</b>，y 拿到的也是新值 <b>${y}</b>。`;
        cls = "ok"; onGoal(lesson.id, 1); render();
      };
      mount.querySelector("#btnAnd").onclick = () => {
        log = `<b>&& 短路发生了！</b> 左边 <code>a > 5</code> 为假（0），右边 <code>++b</code> <b>根本不会执行</b>，所以 b 依然是 <b>${b}</b>！`;
        cls = "warn"; onGoal(lesson.id, 2); render();
      };
      mount.querySelector("#btnOr").onclick = () => {
        log = `<b>|| 短路发生了！</b> 左边 <code>a == 0</code> 已经为真（1），右边 <code>++b</code> <b>同样被跳过</b>，b 依然是 <b>${b}</b>！`;
        cls = "warn"; onGoal(lesson.id, 3); render();
      };
      mount.querySelector("#btnIncReset").onclick = () => { i = 5; y = 0; a = 0; b = 10; log = "已重置：i=5, y=0, a=0, b=10"; cls = ""; render(); };
    }
    render();
  }

  // 5. switch 穿透游乐场（3.2）
  function mountSwitchLab(mount, lesson, onGoal) {
    let grade = "A";
    let breaks = { A: true, B: true, C: true };
    function simulate() {
      const order = ["A", "B", "C", "default"];
      const idx = order.indexOf(grade);
      const start = idx >= 0 ? idx : 3;
      const hit = [];
      for (let k = start; k < order.length; k++) {
        const tag = order[k];
        hit.push(tag);
        if (tag !== "default" && breaks[tag]) break;
      }
      return hit;
    }
    function render() {
      const hit = simulate();
      if (grade === "A" && !breaks.A) onGoal(lesson.id, 0);
      if (grade === "A" && !breaks.A && !breaks.B && !breaks.C) onGoal(lesson.id, 1);
      if (grade === "Z") onGoal(lesson.id, 2);
      if (grade === "B" && breaks.B) onGoal(lesson.id, 3);

      const labels = { A: "优秀", B: "良好", C: "及格", default: "其他" };
      mount.innerHTML = `
        <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
          <b>输入字符 grade：</b>
          ${["A", "B", "C", "Z"].map(g => `<button class="btn btn-sm ${grade === g ? "btn-primary" : "btn-ghost"}" data-g="${g}">'${g}'</button>`).join("")}
        </div>
        <div class="step-code" style="padding:10px 14px;margin-bottom:10px;">
          <div>switch (grade) {</div>
          ${["A", "B", "C"].map(k => {
            const active = hit.includes(k);
            return `<div style="padding:3px 8px;border-radius:6px;background:${active ? "rgba(34,197,94,0.22)" : "transparent"};">
              &nbsp;&nbsp;case '${k}': printf("${labels[k]} ");
              <button type="button" class="tok-btn ${breaks[k] ? "" : "broken"}" data-bk="${k}" style="font-size:12px;padding:1px 7px;margin-left:8px;">${breaks[k] ? "break;（点我删掉）" : "⚠ 已删 break（穿透!）"}</button>
            </div>`;
          }).join("")}
          <div style="padding:3px 8px;border-radius:6px;background:${hit.includes("default") ? "rgba(245,158,11,0.25)" : "transparent"};">
            &nbsp;&nbsp;default: printf("其他 ");
          </div>
          <div>}</div>
        </div>
        <div class="pg-panel ${hit.length > 1 ? "warn" : "ok"}">
          <b>实际屏幕输出：</b><code>${hit.map(k => labels[k]).join(" ")}</code>
          ${hit.length > 1 ? "<div style='margin-top:4px;'>⚠️ 发生了 <b>case 穿透（Fall-through）</b>！遇到匹配入口后，只要没碰到 break 就会一路顺着往下执行，不再判断后面的 case！</div>" : "<div>✅ 精准命中后被 break 拦住，立刻跳出 switch。</div>"}
        </div>
      `;
      mount.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { grade = b.dataset.g; render(); });
      mount.querySelectorAll("[data-bk]").forEach(b => b.onclick = () => { breaks[b.dataset.bk] = !breaks[b.dataset.bk]; render(); });
    }
    render();
  }

  // 6. 循环边界 & break/continue 游乐场（4.1 & 4.2）
  function mountLoopLab(mount, lesson, onGoal) {
    const isBreakMode = lesson.playground.type === "c4_prime";
    let n = 6, inclusive = true, ctrl = "none"; // none | continue | break
    function render() {
      const cells = [];
      let sum = 0;
      const limit = inclusive ? n : n - 1;
      for (let i = 1; i <= n; i++) {
        if (i > limit) {
          cells.push({ i, st: "miss", desc: "未进入" });
          continue;
        }
        if (isBreakMode && i === 4 && ctrl === "break") {
          cells.push({ i, st: "stop", desc: "break 终止" });
          for (let j = i + 1; j <= limit; j++) cells.push({ i: j, st: "miss", desc: "不再执行" });
          break;
        }
        if (isBreakMode && i === 4 && ctrl === "continue") {
          cells.push({ i, st: "skip", desc: "continue 跳过" });
          continue;
        }
        sum += i;
        cells.push({ i, st: "run", desc: `+${i} → ${sum}` });
      }
      if (!isBreakMode) {
        if (!inclusive) onGoal(lesson.id, 0);
        if (inclusive && n === 5) onGoal(lesson.id, 1);
        if (n >= 8) onGoal(lesson.id, 2);
        if (inclusive && n === 10) onGoal(lesson.id, 3);
      } else {
        if (ctrl === "continue") onGoal(lesson.id, 0);
        if (ctrl === "break") onGoal(lesson.id, 1);
        if (ctrl === "none") onGoal(lesson.id, 2);
        if (ctrl === "break" && n >= 7) onGoal(lesson.id, 3);
      }

      mount.innerHTML = `
        <div class="slider-row">
          <label><b>N = ${n}</b> <input type="range" id="lpN" min="4" max="10" value="${n}" /></label>
          ${!isBreakMode ? `
            <button class="btn btn-sm ${inclusive ? "btn-primary" : "btn-ghost"}" id="lpLe">条件：i &lt;= N</button>
            <button class="btn btn-sm ${!inclusive ? "btn-warn" : "btn-ghost"}" id="lpLt">条件：i &lt; N（少算最后 1 轮！）</button>
          ` : `
            <b>当 i == 4 时执行：</b>
            <button class="btn btn-sm ${ctrl === "none" ? "btn-primary" : "btn-ghost"}" data-c="none">正常累加</button>
            <button class="btn btn-sm ${ctrl === "continue" ? "btn-warn" : "btn-ghost"}" data-c="continue">continue（只跳过 4）</button>
            <button class="btn btn-sm ${ctrl === "break" ? "btn-navy" : "btn-ghost"}" data-c="break">break（4 及之后全停）</button>
          `}
        </div>
        <div class="mem-grid">
          ${cells.map(c => {
            const cls = c.st === "run" ? "active" : (c.st === "stop" ? "danger" : (c.st === "skip" ? "nullc" : ""));
            return `<div class="mem-cell ${cls}"><div class="mem-name">i = ${c.i}</div><div class="mem-val" style="font-size:13px;">${c.desc}</div></div>`;
          }).join("")}
        </div>
        <div class="pg-panel ok">
          循环结束后：<b>sum = ${sum}</b>（注意最后退出循环时，<code>i</code> 已经自增成了 <b>${isBreakMode && ctrl === "break" ? 4 : limit + 1}</b>！）
        </div>
      `;
      mount.querySelector("#lpN").oninput = e => { n = Number(e.target.value); render(); };
      if (!isBreakMode) {
        mount.querySelector("#lpLe").onclick = () => { inclusive = true; render(); };
        mount.querySelector("#lpLt").onclick = () => { inclusive = false; render(); };
      } else {
        mount.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { ctrl = b.dataset.c; render(); });
      }
    }
    render();
  }

  // 7. 函数值传递 & static 生命周期游乐场（5.1 & 5.2）
  function mountStackFrameLab(mount, lesson, onGoal) {
    if (lesson.playground.type === "c5_pass") {
      let step = 0; // 0 init, 1 copied, 2 swapped inside, 3 returned
      const stages = [
        { desc: "初始状态：main() 里有 a = 10, b = 20，准备调用 swap_bad(a, b)。", ma: 10, mb: 20, fx: null, fy: null },
        { desc: "第 1 步（复印）：系统把 a, b 的值复印一份塞进 swap_bad 的形参 x = 10, y = 20（两块独立内存！）。", ma: 10, mb: 20, fx: 10, fy: 20 },
        { desc: "第 2 步（函数内交换）：swap_bad 里交换了 x 和 y（变成 x=20, y=10），但 main 的 a, b 纹丝不动！", ma: 10, mb: 20, fx: 20, fy: 10 },
        { desc: "第 3 步（函数结束销毁）：形参 x, y 随函数结束被销毁；回到 main() 一看，a 还是 10，b 还是 20！", ma: 10, mb: 20, fx: null, fy: null },
      ];
      function render() {
        const s = stages[step];
        onGoal(lesson.id, step);
        mount.innerHTML = `
          <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
            ${["0. 调用前", "1. 实参复印给形参", "2. 函数内交换 x,y", "3. 返回 main() 看结果"].map((lbl, i) =>
              `<button class="btn btn-sm ${step === i ? "btn-primary" : "btn-ghost"}" data-s="${i}">${lbl}</button>`
            ).join("")}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:10px;">
            <div class="pg-panel">
              <b>🏠 main() 栈帧（原件）</b>
              <div class="mem-grid">
                <div class="mem-cell active"><div class="mem-name">a</div><div class="mem-val">${s.ma}</div></div>
                <div class="mem-cell active"><div class="mem-name">b</div><div class="mem-val">${s.mb}</div></div>
              </div>
            </div>
            <div class="pg-panel ${s.fx == null ? "" : "warn"}">
              <b>📄 swap_bad() 栈帧（复印件）</b>
              ${s.fx == null
                ? `<div style="color:var(--muted);padding:16px 0;">（当前不存在 / 函数返回后已销毁）</div>`
                : `<div class="mem-grid">
                    <div class="mem-cell ${step === 2 ? "danger" : ""}"><div class="mem-name">x</div><div class="mem-val">${s.fx}</div></div>
                    <div class="mem-cell ${step === 2 ? "danger" : ""}"><div class="mem-name">y</div><div class="mem-val">${s.fy}</div></div>
                  </div>`}
            </div>
          </div>
          <div class="pg-panel ${step === 3 ? "err" : "ok"}">${s.desc}</div>
        `;
        mount.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { step = Number(b.dataset.s); render(); });
      }
      render();
      return;
    }

    // c5_static
    let calls = 0, normalVal = 1, staticVal = 1;
    function render() {
      mount.innerHTML = `
        <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
          <button class="btn btn-sm btn-primary" id="stCall">▶ 再调用一次 f()</button>
          <button class="btn btn-sm btn-ghost" id="stReset">↺ 重置程序</button>
          <span style="font-size:13px;color:var(--muted);">已调用次数：<b>${calls}</b></span>
        </div>
        <div class="mem-grid">
          <div class="mem-cell"><div class="mem-name">普通 int a = 1; a += 2;</div><div class="mem-val">${calls ? 3 : "未调用"}</div><div class="mem-addr">每次进函数重造</div></div>
          <div class="mem-cell active"><div class="mem-name">static int x = 1; x += 2;</div><div class="mem-val">${calls ? staticVal : "初始 1"}</div><div class="mem-addr">只初始化一次！</div></div>
        </div>
        <div class="pg-panel ok">
          ${calls === 0
            ? "点击「再调用一次 f()」，对比普通局部变量与 static 静态局部变量的区别！"
            : `第 <b>${calls}</b> 次调用返回：普通变量永远是 <b>3</b>，而 <code>static int x</code> 记住了上次的值，现在变成了 <b>${staticVal}</b>！`}
        </div>
      `;
      mount.querySelector("#stCall").onclick = () => {
        calls++;
        normalVal = 3;
        staticVal += 2;
        if (calls >= 1) onGoal(lesson.id, 0);
        if (calls >= 2) onGoal(lesson.id, 1);
        if (calls >= 3) onGoal(lesson.id, 2);
        render();
      };
      mount.querySelector("#stReset").onclick = () => {
        calls = 0; normalVal = 1; staticVal = 1;
        onGoal(lesson.id, 3);
        render();
      };
    }
    render();
  }

  // 8. 一维数组核心算法游乐场（6.1：倒置/删除/冒泡）
  function mountArray1DLab(mount, lesson, onGoal) {
    let arr = [50, 20, 40, 10, 30];
    let msg = "点击下方按钮，亲自对比「正确边界」和「常见手滑边界」的区别：";
    let cls = "";
    function render() {
      mount.innerHTML = `
        <div class="mem-grid">
          ${arr.map((v, i) => `<div class="mem-cell active"><div class="mem-addr">a[${i}]</div><div class="mem-val">${v}</div></div>`).join("")}
        </div>
        <div class="btn-row" style="margin-bottom:10px;">
          <button class="btn btn-sm btn-ok" id="revOk">✅ 正确倒置（i &lt; n/2）</button>
          <button class="btn btn-sm btn-warn" id="revBad">❌ 错写倒置（i &lt; n）</button>
          <button class="btn btn-sm btn-primary" id="delPos">✂️ 删除下标 1（前移 i &lt; n-1）</button>
          <button class="btn btn-sm btn-navy" id="bubStep">🫧 冒泡跑一轮</button>
          <button class="btn btn-sm btn-ghost" id="arrReset">↺ 还原数组</button>
        </div>
        <div class="pg-panel ${cls}">${msg}</div>
      `;
      mount.querySelector("#revOk").onclick = () => {
        for (let i = 0; i < Math.floor(arr.length / 2); i++) {
          const j = arr.length - 1 - i;
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        msg = "✅ 只走到 <code>i &lt; n/2</code>，前半段和后半段对称位置 <code>a[n-1-i]</code> 各换一次，成功倒置！";
        cls = "ok"; onGoal(lesson.id, 0); render();
      };
      mount.querySelector("#revBad").onclick = () => {
        for (let i = 0; i < arr.length; i++) {
          const j = arr.length - 1 - i;
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        msg = "❌ 看到了吗？循环写成 <code>i &lt; n</code>，每个元素被换了<b>两次</b>，结果又变回原样了！（PTA 填空高频坑）";
        cls = "err"; onGoal(lesson.id, 1); render();
      };
      mount.querySelector("#delPos").onclick = () => {
        if (arr.length <= 2) { msg = "数组太短了，点还原再试！"; cls = "warn"; render(); return; }
        for (let i = 1; i < arr.length - 1; i++) arr[i] = arr[i + 1];
        arr.pop();
        msg = "✅ 删除 a[1] 后，从 pos=1 开始 <code>a[i] = a[i+1]</code> 一直到 <code>i &lt; n-1</code>（绝不能写 i &lt; n 否则 a[i+1] 越界！），最后 <code>n--</code>。";
        cls = "ok"; onGoal(lesson.id, 2); render();
      };
      mount.querySelector("#bubStep").onclick = () => {
        let flag = 0;
        for (let j = 0; j < arr.length - 1; j++) {
          if (arr[j] > arr[j + 1]) { [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]; flag = 1; }
        }
        msg = flag
          ? "🫧 完成一轮冒泡：最大的数像气泡一样浮到最右边（flag = 1，继续下一轮）。"
          : "✅ 本轮一次交换都没发生（<code>flag == 0</code>），数组已完全有序，直接 <code>break</code> 提前退出！";
        cls = "ok"; onGoal(lesson.id, 3); render();
      };
      mount.querySelector("#arrReset").onclick = () => { arr = [50, 20, 40, 10, 30]; msg = "已还原为 [50, 20, 40, 10, 30]"; cls = ""; render(); };
    }
    render();
  }

  // 9. 二维数组行主序内存与转置游乐场（6.2）
  function mountMatrix2DLab(mount, lesson, onGoal) {
    let r = 1, c = 2, mode = "addr"; // addr | diag | upper
    const cols = 4, base = 1000;
    function render() {
      const idx = r * cols + c;
      const addr = base + idx * 4;
      mount.innerHTML = `
        <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
          <button class="btn btn-sm ${mode === "addr" ? "btn-primary" : "btn-ghost"}" data-m="addr">算行主序地址</button>
          <button class="btn btn-sm ${mode === "diag" ? "btn-primary" : "btn-ghost"}" data-m="diag">看主/副对角线（3×3 区域）</button>
          <button class="btn btn-sm ${mode === "upper" ? "btn-primary" : "btn-ghost"}" data-m="upper">看原地转置上三角（j = i + 1）</button>
        </div>
        <div style="font-size:13px;color:var(--muted);">假设 <code>int a[3][4];</code>（首地址 1000，int 占 4 字节），点击任意格子：</div>
        <div class="matrix-grid">
          ${[0,1,2].map(i => [0,1,2,3].map(j => {
            const isSel = i === r && j === c;
            const isHi = (mode === "diag" && (i === j || i + j === 2) && j < 3) || (mode === "upper" && j > i && j < 3);
            return `<button type="button" class="m-cell ${isSel ? "active" : (isHi ? "diag" : "")}" data-r="${i}" data-c="${j}">a[${i}][${j}]</button>`;
          }).join("")).join("")}
        </div>
        <div style="font-size:12.5px;color:var(--muted);">真实内存其实是一条直线（按行排开）：</div>
        <div class="mem-grid">
          ${[0,1,2].flatMap(i => [0,1,2,3].map(j => {
            const off = i * cols + j;
            const act = i === r && j === c;
            return `<div class="mem-cell ${act ? "active" : ""}" style="min-width:66px;padding:4px 6px;"><div class="mem-addr">#${off}</div><div class="mem-name">a[${i}][${j}]</div></div>`;
          })).join("")}
        </div>
        <div class="pg-panel ok">
          选中 <b>a[${r}][${c}]</b> → 前面跳过 <b>${r} 行 × 4 列 + ${c} = ${idx}</b> 个元素<br/>
          内存地址 = <code>1000 + (${r} × 4 + ${c}) × 4 = <b>${addr}</b></code>（记住乘的是<b>列数 4</b>，不是行数 3！）
        </div>
      `;
      mount.querySelectorAll(".m-cell").forEach(b => b.onclick = () => {
        r = Number(b.dataset.r); c = Number(b.dataset.c);
        onGoal(lesson.id, 0);
        if (r === 2 && c === 3) onGoal(lesson.id, 1);
        render();
      });
      mount.querySelectorAll("[data-m]").forEach(b => b.onclick = () => {
        mode = b.dataset.m;
        if (mode === "diag") onGoal(lesson.id, 2);
        if (mode === "upper") onGoal(lesson.id, 3);
        render();
      });
    }
    render();
  }

  // 10. 字符串内存与 '\0' 拆坏游乐场（7.1 & 7.2）
  function mountStringMemLab(mount, lesson, onGoal) {
    if (lesson.playground.type === "c7_str") {
      let text = "XMU2026";
      let cutIdx = -1; // >=0 inserts '\0' there
      let dropNull = false;
      function render() {
        const chars = text.split("");
        const cells = [];
        for (let i = 0; i < chars.length; i++) {
          if (i === cutIdx) cells.push({ ch: "\\0", isNull: true });
          else cells.push({ ch: chars[i], isNull: false });
        }
        if (!dropNull) cells.push({ ch: "\\0", isNull: true });
        else cells.push({ ch: "?乱码", isGarbage: true }, { ch: "#$", isGarbage: true });

        let printed = "";
        for (const c of cells) {
          if (c.isNull) break;
          printed += c.ch;
        }
        mount.innerHTML = `
          <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
            <input class="blank-input" id="strTxt" value="${esc(text)}" maxlength="10" style="min-width:150px;" />
            <button class="btn btn-sm ${cutIdx === 3 ? "btn-warn" : "btn-ghost"}" id="btnCut">✂️ 把 s[3] 改成 '\\0'</button>
            <button class="btn btn-sm ${dropNull ? "btn-warn" : "btn-ghost"}" id="btnDrop">💥 删掉末尾 '\\0'</button>
            <button class="btn btn-sm btn-ghost" id="btnStrReset">↺ 还原</button>
          </div>
          <div class="mem-grid">
            ${cells.map((c, i) => `<div class="mem-cell ${c.isNull ? "nullc" : (c.isGarbage ? "danger" : "")}">
              <div class="mem-addr">s[${i}]</div>
              <div class="mem-val">'${esc(c.ch)}'</div>
            </div>`).join("")}
          </div>
          <div class="pg-panel ${dropNull ? "err" : (cutIdx >= 0 ? "warn" : "ok")}">
            <code>printf("%s", s)</code> 实际输出：<b>"${esc(printed)}"</b><br/>
            <code>strlen(s)</code> = <b>${dropNull ? "越界失控！" : printed.length}</b> ｜ 安全存放 "${esc(text)}" 至少需开 <code>char s[${text.length + 1}]</code>（+1 铁律）
          </div>
        `;
        mount.querySelector("#strTxt").oninput = e => { text = e.target.value; onGoal(lesson.id, 0); render(); };
        mount.querySelector("#btnCut").onclick = () => { cutIdx = cutIdx === 3 ? -1 : 3; dropNull = false; onGoal(lesson.id, 1); render(); };
        mount.querySelector("#btnDrop").onclick = () => { dropNull = !dropNull; cutIdx = -1; onGoal(lesson.id, 2); render(); };
        mount.querySelector("#btnStrReset").onclick = () => { text = "XMU2026"; cutIdx = -1; dropNull = false; onGoal(lesson.id, 3); render(); };
      }
      render();
      return;
    }

    // c7_digit: 字符转数字 s[i] - '0' 拼整数透视器
    let str = "1ae7$23";
    function render() {
      let x = 0;
      const steps = [];
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        const code = ch.charCodeAt(0);
        if (ch >= "0" && ch <= "9") {
          const d = code - 48;
          x = x * 10 + d;
          steps.push({ ch, hit: true, desc: `'${ch}'(ASCII ${code}) - '0'(48) = ${d} → x = ${x}` });
        } else {
          steps.push({ ch, hit: false, desc: `'${ch}' 非数字，跳过` });
        }
      }
      mount.innerHTML = `
        <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
          <b>输入混合字符串：</b>
          <input class="blank-input" id="digIn" value="${esc(str)}" maxlength="12" />
          <button class="btn btn-sm btn-ghost" id="digEx1">试 "a0b9c5"</button>
          <button class="btn btn-sm btn-ghost" id="digEx2">试 "xmu2026"</button>
        </div>
        <div class="mem-grid">
          ${steps.map((s, i) => `<div class="mem-cell ${s.hit ? "active" : ""}">
            <div class="mem-addr">s[${i}]</div>
            <div class="mem-val">'${esc(s.ch)}'</div>
            <div class="mem-addr">${s.hit ? "数字✓" : "跳过"}</div>
          </div>`).join("")}
        </div>
        <div class="pg-panel ok">
          <b>提取拼出的整数 x = ${x}</b>
          <div style="margin-top:5px;font-family:var(--mono);font-size:12.5px;">${steps.filter(s => s.hit).map(s => s.desc).join("<br/>") || "当前没有数字字符"}</div>
        </div>
      `;
      mount.querySelector("#digIn").oninput = e => { str = e.target.value; onGoal(lesson.id, 0); if (/\d/.test(str)) onGoal(lesson.id, 1); render(); };
      mount.querySelector("#digEx1").onclick = () => { str = "a0b9c5"; onGoal(lesson.id, 2); render(); };
      mount.querySelector("#digEx2").onclick = () => { str = "xmu2026"; onGoal(lesson.id, 3); render(); };
    }
    render();
  }

  // 11. 指针内存连线与指针算术游乐场（8.1, 8.2, 8.3）
  function mountPointerLab(mount, lesson, onGoal) {
    if (lesson.playground.type === "c8_ptr") {
      let a = 10, b = 20, target = "a"; // "a" | "b" | "NULL"
      let msg = "指针 p 就是一个「专门存别人门牌号」的变量。点下面语句看内存联动！";
      function render() {
        const addrMap = { a: "0x1000", b: "0x1004", NULL: "0x0000" };
        mount.innerHTML = `
          <div class="mem-grid">
            <div class="mem-cell ${target === "a" ? "active" : ""}"><div class="mem-addr">地址 0x1000</div><div class="mem-name">int a</div><div class="mem-val">${a}</div></div>
            <div class="mem-cell ${target === "b" ? "active" : ""}"><div class="mem-addr">地址 0x1004</div><div class="mem-name">int b</div><div class="mem-val">${b}</div></div>
            <div class="mem-cell ${target === "NULL" ? "danger" : "nullc"}" style="min-width:130px;background:#fffbeb;border-color:#f59e0b;color:var(--navy);">
              <div class="mem-addr">地址 0x1008</div><div class="mem-name">int *p</div><div class="mem-val">${addrMap[target]}</div><div class="mem-addr">指向 → ${target}</div>
            </div>
          </div>
          <div class="btn-row" style="margin-bottom:10px;">
            <button class="btn btn-sm btn-primary" id="pToA">p = &amp;a;</button>
            <button class="btn btn-sm btn-primary" id="pToB">p = &amp;b;</button>
            <button class="btn btn-sm btn-ok" id="pSet99">*p = 99;</button>
            <button class="btn btn-sm btn-warn" id="pNull">p = NULL; 后解引用 *p</button>
          </div>
          <div class="pg-panel ${target === "NULL" ? "err" : "ok"}">${msg}</div>
        `;
        mount.querySelector("#pToA").onclick = () => { target = "a"; msg = "✅ <code>p = &a;</code> 把 a 的门牌号 0x1000 存进 p。现在 <code>*p</code> 就是 a 本尊！"; onGoal(lesson.id, 0); render(); };
        mount.querySelector("#pToB").onclick = () => { target = "b"; msg = "✅ <code>p = &b;</code> 指针改指向 b（0x1004），a 的值丝毫不受影响！"; onGoal(lesson.id, 1); render(); };
        mount.querySelector("#pSet99").onclick = () => {
          if (target === "NULL") { msg = "💥 崩溃（Segmentation Fault）！空指针 NULL 没有指向任何合法内存，绝对不能解引用 *p！"; render(); return; }
          if (target === "a") a = 99; else b = 99;
          msg = `✅ <code>*p = 99;</code> 顺着 p 里的门牌号找上门，直接把 <b>${target}</b> 的值改成了 99！`;
          onGoal(lesson.id, 2); render();
        };
        mount.querySelector("#pNull").onclick = () => {
          target = "NULL";
          msg = "💥 经典惨案！对 <code>NULL</code> 指针或未初始化的「野指针」执行 <code>*p</code> 会直接引发段错误（RE）！";
          onGoal(lesson.id, 3); render();
        };
      }
      render();
      return;
    }

    // c8_ptr_arr / c8_ptr_fn: 指针移动与 *p++ vs (*p)++
    let arr = [10, 20, 30, 40];
    let idx = 0;
    let msg = "初始 <code>int *p = a;</code>（指向 a[0]）。点击按钮看清 <code>*p++</code> 和 <code>(*p)++</code> 的天壤之别！";
    function render() {
      mount.innerHTML = `
        <div class="mem-grid">
          ${arr.map((v, i) => `<div class="mem-cell ${i === idx ? "active" : ""}">
            <div class="mem-addr">0x${(1000 + i * 4).toString(16)}</div>
            <div class="mem-name">a[${i}] ${i === idx ? "⬅ p" : ""}</div>
            <div class="mem-val">${v}</div>
          </div>`).join("")}
        </div>
        <div class="btn-row" style="margin-bottom:10px;">
          <button class="btn btn-sm btn-primary" id="paInc">p++; （指针向右跳 4 字节）</button>
          <button class="btn btn-sm btn-warn" id="paStarInc">val = *p++; （先取值再挪指针）</button>
          <button class="btn btn-sm btn-ok" id="paValInc">(*p)++; （指针不动，元素 +1）</button>
          <button class="btn btn-sm btn-ghost" id="paReset">↺ 重置 p = a</button>
        </div>
        <div class="pg-panel ok">${msg}</div>
      `;
      mount.querySelector("#paInc").onclick = () => {
        if (idx < arr.length - 1) idx++;
        msg = `✅ <code>p++</code> 对 <code>int *</code> 指针不是地址 +1，而是 +<code>sizeof(int)</code>（+4 字节），正好指向下一个元素 <b>a[${idx}] = ${arr[idx]}</b>！`;
        onGoal(lesson.id, 0); render();
      };
      mount.querySelector("#paStarInc").onclick = () => {
        const val = arr[idx];
        if (idx < arr.length - 1) idx++;
        msg = `⚠️ <code>*p++</code> 等价于 <code>*(p++)</code>：先取出旧位置的 <b>${val}</b>，然后指针向右移到了 <b>a[${idx}]</b>（原元素值没变！）。`;
        onGoal(lesson.id, 1); render();
      };
      mount.querySelector("#paValInc").onclick = () => {
        arr[idx]++;
        msg = `✅ <code>(*p)++</code> 加了括号！指针纹丝不动，仍指着 <b>a[${idx}]</b>，把它的值改成了 <b>${arr[idx]}</b>！`;
        onGoal(lesson.id, 2); render();
      };
      mount.querySelector("#paReset").onclick = () => {
        arr = [10, 20, 30, 40]; idx = 0; msg = "已重置：a = {10,20,30,40}, p = a";
        onGoal(lesson.id, 3); render();
      };
    }
    render();
  }

  // 12. Union 覆盖 / Enum 推导 / Macro 展开 / File 状态机 / PTA 程序填空挑错
  function mountSpecialLabs(mount, lesson, onGoal) {
    const type = lesson.playground.type;

    if (type === "c9_union") {
      let st = { last: "u.a = 65", bytes: "41 00 00 00", iv: "65 ✅", cv: "'A' (0x41)", fv: "9.1e-44 (乱数)" };
      function render() {
        mount.innerHTML = `
          <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
            <button class="btn btn-sm btn-primary" id="uA">u.a = 65; (int)</button>
            <button class="btn btn-sm btn-primary" id="uC">u.c = 'B'; (char)</button>
            <button class="btn btn-sm btn-warn" id="uF">u.f = 3.0f; (float 覆写!)</button>
            <button class="btn btn-sm btn-ghost" id="uSize">查 sizeof(union)</button>
          </div>
          <div class="mem-grid">
            ${st.bytes.split(" ").map((b, i) => `<div class="mem-cell active"><div class="mem-addr">字节 +${i}</div><div class="mem-val">0x${b}</div></div>`).join("")}
          </div>
          <div class="pg-panel ${st.last.includes("float") ? "warn" : "ok"}">
            <b>最后写入：${st.last}</b><br/>
            此时读 <code>u.a</code> = <b>${st.iv}</b> ｜ <code>u.c</code> = <b>${st.cv}</b> ｜ <code>u.f</code> = <b>${st.fv}</b>
          </div>
        `;
        mount.querySelector("#uA").onclick = () => { st = { last: "u.a = 65 (int)", bytes: "41 00 00 00", iv: "65 ✅", cv: "'A' (低字节正好 0x41)", fv: "9.1e-44 (无效乱数)" }; onGoal(lesson.id, 0); render(); };
        mount.querySelector("#uC").onclick = () => { st = { last: "u.c = 'B' (ASCII 66)", bytes: "42 00 00 00", iv: "66 (低字节被改成 0x42!)", cv: "'B' ✅", fv: "9.2e-44 (无效乱数)" }; onGoal(lesson.id, 1); render(); };
        mount.querySelector("#uF").onclick = () => { st = { last: "u.f = 3.0f (float)", bytes: "00 00 40 40", iv: "1077936128 (已被浮点编码彻底覆盖!)", cv: "'\\0' (已被覆盖!)", fv: "3.000000 ✅" }; onGoal(lesson.id, 2); render(); };
        mount.querySelector("#uSize").onclick = () => { st = { ...st, last: "sizeof(union Data) = 4 字节（只看最大成员，不是 4+1+4=9！）" }; onGoal(lesson.id, 3); render(); };
      }
      render();
      return;
    }

    if (type === "c9_enum") {
      let expr = "RED, GREEN=5, BLUE, YELLOW=2, BLACK";
      let showPtrDiff = false;
      function render() {
        const parts = expr.split(",").map(x => x.trim()).filter(Boolean);
        let cur = 0;
        const out = parts.map(p => {
          const m = p.split("=");
          if (m.length > 1 && !isNaN(parseInt(m[1].trim(), 10))) cur = parseInt(m[1].trim(), 10);
          const item = `<b>${esc(m[0].trim())}</b> = ${cur}`;
          cur++;
          return item;
        });
        mount.innerHTML = `
          <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
            <input class="blank-input" style="flex:1;" id="enIn" value="${esc(expr)}" />
            <button class="btn btn-sm btn-ghost" id="enEx">试 {MON=1, TUE, WED, SUN=0}</button>
            <button class="btn btn-sm btn-primary" id="enPtr">对比 typedef vs #define 指针坑</button>
          </div>
          <div class="pg-panel ok">${out.join(" ｜ ") || "请输入枚举项"}</div>
          ${showPtrDiff ? `
            <div class="pg-panel warn" style="margin-top:10px;">
              <b>🔥 期末必考对比：</b><br/>
              <code>typedef char* PSTR; PSTR a, b;</code> → <b>a 和 b 都是指针</b>（编译阶段类型别名）<br/>
              <code>#define PSTR2 char*</code> + <code>PSTR2 c, d;</code> → 文本展开成 <code>char* c, d;</code> → <b>只有 c 是指针，d 是普通 char！</b>
            </div>` : ""}
        `;
        mount.querySelector("#enIn").oninput = e => { expr = e.target.value; onGoal(lesson.id, 0); if (expr.includes("=")) onGoal(lesson.id, 1); render(); };
        mount.querySelector("#enEx").onclick = () => { expr = "MON=1, TUE, WED, SUN=0"; onGoal(lesson.id, 2); render(); };
        mount.querySelector("#enPtr").onclick = () => { showPtrDiff = !showPtrDiff; onGoal(lesson.id, 3); render(); };
      }
      render();
      return;
    }

    if (type === "c10_macro") {
      let a = "1+2", b = "3+4", sideEff = false;
      function safeCalc(s) {
        if (!/^[0-9+\-*/()\s]+$/.test(s)) return "（非纯算术）";
        try { return Function('"use strict"; return (' + s + ')')(); } catch { return "语法错"; }
      }
      function render() {
        const bad = `${a} * ${b}`, good = `((${a}) * (${b}))`;
        mount.innerHTML = `
          <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
            <span>a =</span><input class="blank-input" style="min-width:90px;width:100px;" id="mA" value="${esc(a)}" />
            <span>b =</span><input class="blank-input" style="min-width:90px;width:100px;" id="mB" value="${esc(b)}" />
            <button class="btn btn-sm btn-warn" id="mSide">💥 看 SQ(i++) 副作用展开</button>
          </div>
          <div class="pg-panel err" style="margin-bottom:8px;">
            ❌ 没加括号 <code>#define MULT(a,b) a*b</code> → 原样文本替换成 <code>${esc(bad)}</code> = <b>${safeCalc(bad)}</b>
          </div>
          <div class="pg-panel ok">
            ✅ 规范括号 <code>#define MULT(a,b) ((a)*(b))</code> → 展开成 <code>${esc(good)}</code> = <b>${safeCalc(good)}</b>
          </div>
          ${sideEff ? `<div class="pg-panel warn" style="margin-top:8px;">💥 <code>#define SQ(x) ((x)*(x))</code> 调用 <code>SQ(i++)</code> 会被原样展开为 <code>((i++)*(i++))</code> —— <b>i 被自增了两次！</b>这就是宏和函数的本质区别。</div>` : ""}
        `;
        mount.querySelector("#mA").oninput = e => { a = e.target.value; onGoal(lesson.id, 0); render(); };
        mount.querySelector("#mB").oninput = e => { b = e.target.value; onGoal(lesson.id, 1); render(); };
        mount.querySelector("#mSide").onclick = () => { sideEff = !sideEff; onGoal(lesson.id, 2); onGoal(lesson.id, 3); render(); };
      }
      render();
      return;
    }

    if (type === "c10_file") {
      let mode = "r", step = 0;
      const modeDesc = {
        r: "只读模式：文件必须已存在，否则 fopen 返回 NULL！",
        w: "只写模式：文件不存在就新建；⚠️ 如果已存在会立刻清空原内容！",
        a: "追加模式：在文件末尾接着写，保留原内容；不存在则新建。",
      };
      const steps = ["1. FILE *fp = fopen(\"data.txt\", mode);", "2. if (fp == NULL) return 1;（防空指针崩溃）", "3. while (fscanf(fp, \"%d\", &x) != EOF) ...", "4. fclose(fp);（刷出缓冲区并释放文件）"];
      function render() {
        mount.innerHTML = `
          <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
            <b>选择打开模式：</b>
            ${["r", "w", "a"].map(m => `<button class="btn btn-sm ${mode === m ? "btn-primary" : "btn-ghost"}" data-fm="${m}">"${m}"</button>`).join("")}
          </div>
          <div class="pg-panel ${mode === "w" ? "warn" : "ok"}" style="margin-bottom:10px;"><b>模式 "${mode}"：</b>${modeDesc[mode]}</div>
          <div class="btn-row" style="margin-bottom:10px;">
            ${steps.map((s, i) => `<button class="btn btn-sm ${step === i ? "btn-navy" : "btn-ghost"}" data-fs="${i}">步骤 ${i + 1}</button>`).join("")}
          </div>
          <div class="pg-panel ok"><code>${esc(steps[step])}</code></div>
        `;
        mount.querySelectorAll("[data-fm]").forEach(b => b.onclick = () => {
          mode = b.dataset.fm;
          if (mode === "w") onGoal(lesson.id, 0);
          if (mode === "a") onGoal(lesson.id, 1);
          render();
        });
        mount.querySelectorAll("[data-fs]").forEach(b => b.onclick = () => {
          step = Number(b.dataset.fs);
          if (step === 1) onGoal(lesson.id, 2);
          if (step === 3) onGoal(lesson.id, 3);
          render();
        });
      }
      render();
      return;
    }

    // c10_blank: PTA 程序填空 6 大手滑病历挑错器
    if (type === "c10_blank") {
      const bugs = [
        { title: "1. 构造新字符串忘封尾", bad: "while(s1[k]!='\\0'){ s2[k]=s1[k]; k++; } puts(s2);", fix: "循环结束后必须补一句 s2[k] = '\\0'; 否则 puts 越界输出乱码！" },
        { title: "2. 字符转数字忘减 '0'", bad: "A[s[k]]++;", fix: "必须写成 A[s[k] - '0']++; 直接用 s[k] 会拿 ASCII 48~57 当下标越界！" },
        { title: "3. 删除元素前移越界", bad: "for(i=pos; i<n; i++) a[i]=a[i+1];", fix: "必须写成 i < n - 1，否则最后一次访问 a[n] 越界！" },
        { title: "4. 原地转置/倒置换两次", bad: "for(i=0; i<n; i++) swap(a[i], a[n-1-i]);", fix: "倒置只走到 i < n / 2；二维转置内层只从 j = i + 1 开始！" },
      ];
      let picked = -1;
      function render() {
        mount.innerHTML = `
          <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
            ${bugs.map((b, i) => `<button class="btn btn-sm ${picked === i ? "btn-primary" : "btn-ghost"}" data-bi="${i}">${b.title}</button>`).join("")}
          </div>
          ${picked >= 0 ? `
            <div class="pg-panel err" style="margin-bottom:8px;"><b>❌ 考场手滑写法：</b><code>${esc(bugs[picked].bad)}</code></div>
            <div class="pg-panel ok"><b>✅ 救命修正：</b>${esc(bugs[picked].fix)}</div>
          ` : `<div class="pg-panel">点击上面 4 个你 PTA 最容易丢分的典型错法，逐个拆雷打卡！</div>`}
        `;
        mount.querySelectorAll("[data-bi]").forEach(b => b.onclick = () => {
          picked = Number(b.dataset.bi);
          onGoal(lesson.id, picked);
          render();
        });
      }
      render();
    }
  }

  window.mountCPlayground = function (mount, lesson, onGoal) {
    if (!mount || !lesson?.playground) return;
    const t = lesson.playground.type;
    if (t === "token_breaker") return mountTokenBreaker(mount, lesson, onGoal);
    if (t === "c1_types") return mountTypeSorter(mount, lesson, onGoal);
    if (t === "c2_arith") return mountArithSlider(mount, lesson, onGoal);
    if (t === "c2_inc") return mountIncLab(mount, lesson, onGoal);
    if (t === "c3_switch") return mountSwitchLab(mount, lesson, onGoal);
    if (t === "c4_loop" || t === "c4_prime") return mountLoopLab(mount, lesson, onGoal);
    if (t === "c5_pass" || t === "c5_static") return mountStackFrameLab(mount, lesson, onGoal);
    if (t === "c6_1d") return mountArray1DLab(mount, lesson, onGoal);
    if (t === "c6_2d") return mountMatrix2DLab(mount, lesson, onGoal);
    if (t === "c7_str" || t === "c7_digit") return mountStringMemLab(mount, lesson, onGoal);
    if (t === "c8_ptr" || t === "c8_ptr_arr" || t === "c8_ptr_fn") return mountPointerLab(mount, lesson, onGoal);
    return mountSpecialLabs(mount, lesson, onGoal);
  };
})();
