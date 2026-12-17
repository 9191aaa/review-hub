// Cloudflare Pages _worker.js — Online C99 Compile & Judge Proxy for xmu-review-hub
// Only handles /api/* (via _routes.json); all static pages are served directly from Pages CDN.
// 3-tier automatic failover: Compiler Explorer (GCC 13.2) -> Judge0 CE (GCC) -> Wandbox (GCC)

function stripAnsi(s) {
  return String(s || "").replace(/\x1b\[[0-9;]*[a-zA-Z]/g, "");
}

function normalizeOutput(text) {
  const lines = String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
  const trimmed = lines.map(l => l.replace(/[ \t]+$/g, ""));
  while (trimmed.length && trimmed[trimmed.length - 1] === "") trimmed.pop();
  return trimmed.join("\n");
}

function explainGccErrors(stderrText) {
  if (!stderrText) return [];
  const rules = [
    [/expected ';' before/i, "常见原因：上一行（或当前行之前）漏写了英文分号 `;`，检查报错行以及它的上一行。"],
    [/missing terminating " character/i, "常见原因：字符串的双引号 `\"` 没有成对闭合，或误用了中文引号。"],
    [/undeclared \(first use/i, "常见原因：变量或函数名未声明，或者大小写拼错（如 `Printf` ≠ `printf`）。"],
    [/implicit declaration of function '(printf|scanf)'/i, "常见原因：忘记在开头加 `#include <stdio.h>`，或函数名拼写错误。"],
    [/implicit declaration of function 'str/i, "常见原因：使用了字符串函数（如 `strcpy`/`strlen`/`strcmp`），忘了加 `#include <string.h>`。"],
    [/array type has incomplete element type/i, "常见原因：二维数组声明或作形参时省略了列数！记住口诀「省行不省列」。"],
    [/assignment to expression with array type/i, "常见原因：不能用 `=` 直接给字符数组赋值，请改用 `strcpy(s, \"...\")`！"],
    [/lvalue required/i, "常见原因：等号 `=` 左边必须是可修改的变量，不能是常量、枚举常量或表达式。"],
    [/format '%[a-zA-Z]+' expects argument of type/i, "常见原因：`printf`/`scanf` 格式符与变量类型不匹配；如果是 `scanf`，先检查是不是漏了 `&`！"],
    [/stray '\\\d+' in program/i, "常见原因：代码里混进了中文全角标点符号（如 `；`、`，`、`“`），请全部换成英文半角。"],
    [/expected declaration or statement at end of input/i, "常见原因：花括号 `{ }` 没有配对，少了一个 `}`。"],
    [/undefined reference to `main'/i, "常见原因：缺少程序入口函数 `int main(void)`。"],
    [/request for member .* in something not a structure or union/i, "常见原因：结构体指针访问成员应写 `p->x` 或 `(*p).x`，不能写 `p.x` 或 `*p.x`！"],
    [/division by zero/i, "常见原因：发生了除以 0 或对 0 取余运算。"],
  ];
  const hints = [];
  for (const [pat, msg] of rules) {
    if (pat.test(stderrText) && !hints.includes(msg)) hints.push(msg);
  }
  return hints;
}

async function fetchWithTimeout(url, opts, ms = 11000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function runViaGodbolt(code, stdin) {
  const resp = await fetchWithTimeout("https://godbolt.org/api/compiler/cg132/compile", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "User-Agent": "xmu-review-hub/1.0",
    },
    body: JSON.stringify({
      source: code,
      options: {
        userArguments: "-std=c99 -O0 -Wall -Wextra -lm",
        executeParameters: { args: [], stdin: stdin || "" },
        compilerOptions: { executorRequest: true },
        filters: { execute: true },
      },
    }),
  }, 11000);
  if (!resp.ok) throw new Error("Godbolt HTTP " + resp.status);
  const d = await resp.json();
  const br = d.buildResult || {};
  const compErr = stripAnsi((br.stderr || []).map(x => x.text).join("\n")).replace(/<source>/g, "main.c").trim();
  const compiled = br.code === 0;
  if (!compiled) {
    return {
      engine: "GCC 13.2 (云端)",
      compiled: false,
      compile_stderr: compErr || "编译失败",
      compile_ms: Number(br.execTime || 0),
      run_ms: 0,
      exit_code: br.code ?? 1,
      stdout: "",
      stderr: "",
      timed_out: !!br.timedOut,
      hints: explainGccErrors(compErr),
    };
  }
  const stdout = (d.stdout || []).map(x => x.text).join("\n");
  const stderr = stripAnsi((d.stderr || []).map(x => x.text).join("\n"));
  return {
    engine: "GCC 13.2 (云端)",
    compiled: true,
    compile_stderr: compErr,
    compile_ms: Number(br.execTime || 0),
    run_ms: Number(d.execTime || 0),
    exit_code: Number(d.code ?? 0),
    stdout,
    stderr,
    timed_out: !!d.timedOut,
    hints: explainGccErrors(compErr),
  };
}

async function runViaJudge0(code, stdin) {
  const resp = await fetchWithTimeout("https://ce.judge0.com/submissions?base64_encoded=false&wait=true", {
    method: "POST",
    headers: { "Content-Type": "application/json", "User-Agent": "xmu-review-hub/1.0" },
    body: JSON.stringify({
      source_code: code,
      language_id: 50,
      stdin: stdin || "",
    }),
  }, 12000);
  if (!resp.ok) throw new Error("Judge0 HTTP " + resp.status);
  const d = await resp.json();
  const stId = d.status?.id || 0;
  const compErr = stripAnsi(d.compile_output || "").trim();
  if (stId === 6) {
    return {
      engine: "GCC (Judge0 云端)",
      compiled: false,
      compile_stderr: compErr || "编译失败",
      compile_ms: 0,
      run_ms: 0,
      exit_code: 1,
      stdout: "",
      stderr: "",
      timed_out: false,
      hints: explainGccErrors(compErr),
    };
  }
  return {
    engine: "GCC (Judge0 云端)",
    compiled: true,
    compile_stderr: compErr,
    compile_ms: 0,
    run_ms: Math.round(parseFloat(d.time || "0") * 1000),
    exit_code: stId === 3 ? 0 : 1,
    stdout: d.stdout || "",
    stderr: stripAnsi(d.stderr || d.message || ""),
    timed_out: stId === 5,
    hints: explainGccErrors(compErr),
  };
}

async function runViaWandbox(code, stdin) {
  const resp = await fetchWithTimeout("https://wandbox.org/api/compile.json", {
    method: "POST",
    headers: { "Content-Type": "application/json", "User-Agent": "xmu-review-hub/1.0" },
    body: JSON.stringify({
      compiler: "gcc-head-c",
      code,
      stdin: stdin || "",
      options: "c99,warning",
    }),
  }, 15000);
  if (!resp.ok) throw new Error("Wandbox HTTP " + resp.status);
  const d = await resp.json();
  const compErr = stripAnsi(d.compiler_error || d.compiler_message || "").trim();
  const hasCompileFail = !d.program_output && !d.program_error && d.status !== "0" && !!compErr;
  if (hasCompileFail) {
    return {
      engine: "GCC (Wandbox 云端)",
      compiled: false,
      compile_stderr: compErr,
      compile_ms: 0,
      run_ms: 0,
      exit_code: 1,
      stdout: "",
      stderr: "",
      timed_out: false,
      hints: explainGccErrors(compErr),
    };
  }
  return {
    engine: "GCC (Wandbox 云端)",
    compiled: true,
    compile_stderr: compErr,
    compile_ms: 0,
    run_ms: 0,
    exit_code: parseInt(d.status || "0", 10) || 0,
    stdout: d.program_output || "",
    stderr: stripAnsi(d.program_error || ""),
    timed_out: false,
    hints: explainGccErrors(compErr),
  };
}

async function runCloudC(code, stdin) {
  const errors = [];
  for (const [name, fn] of [["godbolt", runViaGodbolt], ["judge0", runViaJudge0], ["wandbox", runViaWandbox]]) {
    try {
      return await fn(code, stdin);
    } catch (e) {
      errors.push(`${name}: ${e.message || e}`);
    }
  }
  return {
    engine: "云端编译暂不可用",
    compiled: false,
    compile_stderr: "云端 C 编译服务暂时繁忙，请稍后重试。\n" + errors.join(" | "),
    compile_ms: 0,
    run_ms: 0,
    exit_code: -1,
    stdout: "",
    stderr: "",
    timed_out: false,
    hints: ["请稍候 2 秒再点一次「运行看看」，或切换使用「核心语句挖空即时判分」。"],
  };
}

function jsonResp(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Cache-Control": "no-store",
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    if (url.pathname === "/api/health") {
      return jsonResp({ ok: true, mode: "cloud", engine: "GCC 13.2 (云端在线编译)" });
    }

    if (url.pathname === "/api/run" && request.method === "POST") {
      let body;
      try { body = await request.json(); } catch { return jsonResp({ error: "Invalid JSON" }, 400); }
      const code = String(body.code || "");
      const stdin = String(body.stdin || "");
      if (!code.trim() || code.length > 32768) {
        return jsonResp({ compiled: false, compile_stderr: "代码不能为空或超过 32KB。", hints: [] }, 400);
      }
      const res = await runCloudC(code, stdin);
      return jsonResp(res);
    }

    if (url.pathname === "/api/judge" && request.method === "POST") {
      let body;
      try { body = await request.json(); } catch { return jsonResp({ error: "Invalid JSON" }, 400); }
      const code = String(body.code || "");
      const cases = Array.isArray(body.cases) ? body.cases.slice(0, 8) : [];
      if (!code.trim() || !cases.length) return jsonResp({ error: "缺少代码或测试点" }, 400);

      // 先跑第 1 组（若编译失败立即返回，不浪费后面测点请求）
      const firstRun = await runCloudC(code, cases[0].input || "");
      if (!firstRun.compiled) {
        return jsonResp({
          ...firstRun,
          all_pass: false,
          passed: 0,
          total: cases.length,
          results: [],
        });
      }
      const restRuns = cases.length > 1
        ? await Promise.all(cases.slice(1).map(tc => runCloudC(code, tc.input || "")))
        : [];
      const allRuns = [firstRun, ...restRuns];

      let passed = 0;
      const results = cases.map((tc, idx) => {
        const r = allRuns[idx];
        const actualNorm = normalizeOutput(r.stdout);
        const expNorm = normalizeOutput(tc.expected || "");
        const ok = r.compiled && !r.timed_out && r.exit_code === 0 && actualNorm === expNorm;
        if (ok) passed++;
        const status = ok ? "AC" : (r.timed_out ? "TLE" : (r.exit_code !== 0 ? "RE" : "WA"));
        return {
          index: idx + 1,
          status,
          pass: ok,
          hidden: !!tc.hidden,
          input: tc.hidden && ok ? "" : (tc.input || ""),
          expected: tc.hidden && ok ? "" : expNorm,
          actual: actualNorm,
          stderr: r.stderr || "",
          ms: r.run_ms || 0,
        };
      });

      return jsonResp({
        engine: firstRun.engine,
        compiled: true,
        compile_stderr: firstRun.compile_stderr,
        compile_ms: firstRun.compile_ms,
        hints: firstRun.hints,
        all_pass: passed === results.length,
        passed,
        total: results.length,
        results,
      });
    }

    if (env && env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("Not Found", { status: 404 });
  },
};
