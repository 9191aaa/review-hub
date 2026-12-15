// 第6章 讲解（课本第七版 第6章 §1–§5，课件未覆盖，按课本整理）
(function () {
/* 平面线性变换的图解：淡色是原来的单位正方形和 e1、e2，实线是变换后的像 */
function svgT(A, cap) {
  const s = 46, ox = 130, oy = 118;            // 1 个单位 = 46px，原点在 (130,118)
  const P = (x, y) => `${ox + x * s},${oy - y * s}`;
  const img = (x, y) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  const sq = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const sqImg = sq.map(([x, y]) => img(x, y));
  const e1 = img(1, 0), e2 = img(0, 1);
  // 标签放在箭头末端外侧一点，避免和原来的 e1/e2 标签重叠
  const lab = (v, t, col) => {
    const len = Math.hypot(v[0], v[1]) || 1, dx = v[0] / len * 16, dy = v[1] / len * 16;
    return `<text x="${ox + v[0] * s + dx}" y="${oy - v[1] * s - dy + 4}" fill="${col}" font-size="12" text-anchor="middle">${t}</text>`;
  };
  let grid = '';
  for (let k = -2; k <= 2; k++) {
    grid += `<line x1="${ox + k * s}" y1="${oy - 2.3 * s}" x2="${ox + k * s}" y2="${oy + 2.3 * s}" stroke="var(--line)" stroke-width="1"/>`;
    grid += `<line x1="${ox - 2.6 * s}" y1="${oy - k * s}" x2="${ox + 2.6 * s}" y2="${oy - k * s}" stroke="var(--line)" stroke-width="1"/>`;
  }
  const zero = Math.abs(e1[0]) + Math.abs(e1[1]) < 1e-9;
  const same = (u, w) => Math.abs(u[0] - w[0]) + Math.abs(u[1] - w[1]) < 1e-9;
  const hit = w => same(e1, w) || same(e2, w);              // 原 e1/e2 被某个像盖住时，不再单独标原标签
  const nm = (v, t) => same(v, [1, 0]) ? t + '=e₁' : same(v, [0, 1]) ? t + '=e₂' : t;
  return `<svg viewBox="0 0 260 236" width="260" height="236" role="img" aria-label="${cap}" style="display:block;margin:0 auto">
    <defs>${['accent','hot','ok'].map(c=>`<marker id="ah-${c}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--${c})"/></marker>`).join('')}</defs>
    ${grid}
    <line x1="${ox - 2.6 * s}" y1="${oy}" x2="${ox + 2.6 * s}" y2="${oy}" stroke="var(--muted)" stroke-width="1.2"/>
    <line x1="${ox}" y1="${oy + 2.3 * s}" x2="${ox}" y2="${oy - 2.3 * s}" stroke="var(--muted)" stroke-width="1.2"/>
    <polygon points="${sq.map(p => P(...p)).join(' ')}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-dasharray="4 3" opacity=".55"/>
    <polygon points="${sqImg.map(p => P(...p)).join(' ')}" fill="var(--hot-soft)" stroke="var(--hot)" stroke-width="2" opacity=".9"/>
    <line x1="${ox}" y1="${oy}" x2="${ox + s}" y2="${oy}" stroke="var(--accent)" stroke-width="1.5" opacity=".5" marker-end="url(#ah-accent)"/>
    <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - s}" stroke="var(--accent)" stroke-width="1.5" opacity=".5" marker-end="url(#ah-accent)"/>
    ${hit([1, 0]) ? '' : `<text x="${ox + s + 4}" y="${oy + 14}" fill="var(--accent)" font-size="11" opacity=".7">e₁</text>`}
    ${hit([0, 1]) ? '' : `<text x="${ox - 16}" y="${oy - s + 4}" fill="var(--accent)" font-size="11" opacity=".7">e₂</text>`}
    ${zero ? '' : `<line x1="${ox}" y1="${oy}" x2="${ox + e1[0] * s}" y2="${oy - e1[1] * s}" stroke="var(--hot)" stroke-width="2.4" marker-end="url(#ah-hot)"/>${lab(e1, nm(e1, 'T(e₁)'), 'var(--hot)')}`}
    <line x1="${ox}" y1="${oy}" x2="${ox + e2[0] * s}" y2="${oy - e2[1] * s}" stroke="var(--ok)" stroke-width="2.4" marker-end="url(#ah-ok)"/>${lab(e2, nm(e2, 'T(e₂)'), 'var(--ok)')}
    ${zero ? `<text x="${ox - 6}" y="${oy + 18}" fill="var(--hot)" font-size="12" text-anchor="end">T(e₁)=0</text>` : ''}
    <text x="6" y="230" fill="var(--muted)" font-size="11">${cap}</text>
  </svg>`;
}

window.LESSONS = (window.LESSONS || []).concat([
{
  ch: 6, id: 'linspace', title: '线性空间、基与坐标、基变换', src: '课本 §6.1–§6.3（习题六 1–7）',
  idea: String.raw`
<div class="ol-kira" style="margin:0 0 10px"><b>先听懂人话：</b><b>线性空间</b> = 只要能安全做加法与数乘、结果不跑出去的集合（多项式、矩阵都可以当“向量”）；<b>基</b> = 你选定的一套标尺，<b>坐标</b> = 用这把尺子量出的读数；<b>过渡矩阵 $P$</b> = 两把尺子之间的汇率（旧基 $\cdot P =$ 新基，而新坐标 $= P^{-1}\cdot$ 旧坐标——<b>尺子变长，读数变小，基变与坐标变方向相反</b>）。</div>
<p><b>第 6 章在做什么：</b>前五章的“向量”都是一列数 $(x_1,\dots,x_n)^T$。但多项式、矩阵、函数也能相加、能数乘，而且加法和数乘满足同样的运算律。第 6 章把这些东西统一叫“向量”，于是第 4 章的线性相关、秩、基、坐标<b>原封不动</b>地搬过来用。核心思想只有一句：<b>选定一个基，任何 $n$ 维线性空间都可以“翻译”成 $\mathbb R^n$ 来算。</b></p>
<p><b>线性空间（定义 1）：</b>非空集合 $V$ 上定义了加法和数乘，结果<b>还在 $V$ 里</b>（封闭），并满足 8 条运算律：加法交换、结合；有零元 $0$；每个元有负元；$1\cdot a=a$；$k(la)=(kl)a$；$(k+l)a=ka+la$；$k(a+b)=ka+kb$。</p>
<ul>
<li><b>判“是”</b>：通常只需验证<b>封闭性</b>（8 条运算律对矩阵、多项式、函数是继承来的，写一句“显然满足”即可）。</li>
<li><b>判“不是”</b>：举<b>一个</b>反例就够——最常用的两招：① 零向量不在里面；② 两个元素一加跑出去了。</li>
<li><b>子空间（定理 1）</b>：$V$ 的非空子集 $L$ 是子空间 ⇔ $L$ 对加法和数乘封闭。</li>
</ul>
<p><b>基、维数、坐标（§2）：</b>$a_1,\dots,a_n$ 线性无关、且 $V$ 中任一向量都能由它们线性表示 ⇒ 它们是一个<b>基</b>，$n$ 是<b>维数</b>。$a=x_1a_1+\cdots+x_na_n$ 中的 $(x_1,\dots,x_n)^T$ 叫 $a$ 在这个基下的<b>坐标</b>（唯一）。</p>
<ul>
<li>常见空间的维数：课本中 $P[x]_3$ 表示次数不超过 3 的多项式全体，基 $1,x,x^2,x^3$，是 <b>4 维</b>；全体 2 阶矩阵 4 维；2 阶对称矩阵 3 维；$n$ 阶对称矩阵 $\frac{n(n+1)}2$ 维。</li>
<li><b>同构</b>：$a\mapsto$ 坐标，是 $V_n$ 到 $\mathbb R^n$ 的一一对应，而且保持加法和数乘。所以<b>“抽象向量组是否无关” = “它们的坐标组成的矩阵秩是否等于个数”</b>。这是本章最常用的一招。</li>
</ul>
<p><b>基变换与坐标变换（§3）：</b>两个基 $a_1,\dots,a_n$ 与 $b_1,\dots,b_n$，</p>
<p style="text-align:center">$(b_1,\dots,b_n)=(a_1,\dots,a_n)P$ （<b>基变换公式</b>，$P$ 叫从 $a$ 到 $b$ 的<b>过渡矩阵</b>，可逆）</p>
<p>同一个向量在旧基下坐标为 $x$、新基下坐标为 $y$，则 $(a)x=(b)y=(a)Py$，所以</p>
<p style="text-align:center">$x=Py,\qquad y=P^{-1}x$ （<b>坐标变换公式</b>）</p>
<p><b>为什么方向“反过来”：</b>基往前走一步（乘 $P$），坐标就要往回退一步（乘 $P^{-1}$），这样才能保证“基 × 坐标”这个向量本身不变。在 $\mathbb R^n$ 中，把两个基竖排成矩阵 $A,B$，则 $B=AP$，$P=A^{-1}B$，用 $(A\,|\,B)\to(E\,|\,A^{-1}B)$ 一次行变换就能求出 $P$。</p>`,
  steps: [
    '判断是否为线性空间：先看零向量在不在；再试两个元素相加、数乘是否封闭；“不是”就举一个具体反例。',
    '求基与维数：写出一般元素，按自由参数拆开，例如 $\\begin{pmatrix}x_1&x_2\\\\x_2&x_3\\end{pmatrix}=x_1A_1+x_2A_2+x_3A_3$，拆出来的就是一个基；再说明它们无关。',
    '抽象向量组（多项式、矩阵）判无关、求秩：先取标准基，把每个向量写成坐标列，转化为数组向量的秩。',
    '求坐标：解方程 $(a_1,\\dots,a_n)x=a$，即对 $(A\\,|\\,a)$ 行变换。',
    '求过渡矩阵：$(b)=(a)P$，在 $\\mathbb R^n$ 中 $P=A^{-1}B$，对 $(A\\,|\\,B)$ 行变换到 $(E\\,|\\,P)$。',
    '坐标变换：$x=Py$（旧 = $P$ × 新），$y=P^{-1}x$。求“在两个基下坐标相同的向量”：解 $x=Px$，即 $(P-E)x=0$。'
  ],
  examples: [
    { name: '例 1 是不是线性空间？求基（习题六 1、2）',
      problem: String.raw`(1) 主对角线元素之和为 0 的 2 阶矩阵全体 $S_2$，对矩阵加法和数乘是否构成线性空间？若是，写出一个基和维数。<br>(2) 与向量 $(0,0,1)^T$ <b>不平行</b>的全体 3 维向量，对向量加法和数乘是否构成线性空间？`,
      methods: [
        { name: '(1) 验证封闭 + 拆参数', frames: [
          { tex: String.raw`A=\begin{pmatrix}a&b\\c&-a\end{pmatrix},\quad B=\begin{pmatrix}a'&b'\\c'&-a'\end{pmatrix}`, say: '迹为 0 的 2 阶矩阵一定长这样：右下角被左上角“锁死”为 $-a$。' },
          { tex: String.raw`A+B=\begin{pmatrix}a+a'&b+b'\\c+c'&-(a+a')\end{pmatrix}\in S_2,\qquad kA=\begin{pmatrix}ka&kb\\kc&-ka\end{pmatrix}\in S_2`, say: '和、数乘的迹仍为 0，<b>封闭</b>。8 条运算律是矩阵运算本来就满足的，所以 $S_2$ 是线性空间（是全体 2 阶矩阵的子空间）。' },
          { tex: String.raw`A=a\underbrace{\begin{pmatrix}1&0\\0&-1\end{pmatrix}}_{E_1}+b\underbrace{\begin{pmatrix}0&1\\0&0\end{pmatrix}}_{E_2}+c\underbrace{\begin{pmatrix}0&0\\1&0\end{pmatrix}}_{E_3}`, say: '<b>有几个自由参数，就拆成几个矩阵</b>。每个参数前面的矩阵就是基的候选。' },
          { tex: String.raw`aE_1+bE_2+cE_3=O\Rightarrow\begin{pmatrix}a&b\\c&-a\end{pmatrix}=O\Rightarrow a=b=c=0`, say: '再验无关：组合为零矩阵 ⇒ 每个参数为 0。所以 $E_1,E_2,E_3$ 是一个基，$\\dim S_2=3$。' }
        ]},
        { name: '(2) 举反例', frames: [
          { tex: String.raw`a=(1,0,0)^T,\quad b=(-1,0,1)^T`, say: '两个向量都不与 $(0,0,1)^T$ 平行，所以都在集合里。' },
          { tex: String.raw`a+b=(0,0,1)^T`, say: '它们的和恰好就是 $(0,0,1)^T$，与自己平行，<b>跑出了集合</b>：加法不封闭。' },
          { tex: String.raw`\text{另一个反例：}\ 0\cdot a=0=0\cdot(0,0,1)^T\ \text{与}\ (0,0,1)^T\ \text{平行}`, say: '零向量与任何向量平行，所以零向量不在集合里——一个“没有零元”的集合不可能是线性空间。<b>考试写法</b>：给出一个反例即可，写清楚“不封闭，故不构成线性空间”。' }
        ]}
      ]},
    { name: '例 2 过渡矩阵与坐标变换公式（习题六 5）',
      problem: String.raw`在 $\mathbb R^3$ 中取两个基 $a_1=(1,2,1)^T,a_2=(2,3,3)^T,a_3=(3,7,-2)^T$；$b_1=(3,1,4)^T,b_2=(5,2,1)^T,b_3=(1,1,-6)^T$。求坐标变换公式。`,
      methods: [
        { name: '先求 P，再写公式', frames: [
          { tex: String.raw`A=(a_1,a_2,a_3)=\begin{pmatrix}1&2&3\\2&3&7\\1&3&-2\end{pmatrix},\quad B=(b_1,b_2,b_3)=\begin{pmatrix}3&5&1\\1&2&1\\4&1&-6\end{pmatrix}`, say: '把两个基都竖着排成矩阵。在标准坐标下，$(b)=(a)P$ 就是矩阵等式 $B=AP$。' },
          { tex: String.raw`|A|=4\neq0,\qquad P=A^{-1}B`, say: '$A$ 可逆（它本来就是基）。$P$ 可以对 $(A\\,|\\,B)$ 做行变换得到，不用真的求 $A^{-1}$。' },
          { tex: String.raw`(A\,|\,B)\xrightarrow{\text{行变换}}(E\,|\,P),\qquad P=\begin{pmatrix}-12&-26&-11\\6&11&3\\1&3&2\end{pmatrix}`, say: '（Python 已验算 $AP=B$。）检查第 1 列：$-12a_1+6a_2+a_3=(-12+12+3,\\,-24+18+7,\\,-12+18-2)=(3,1,4)=b_1$ ✓。' },
          { tex: String.raw`x=Py\quad\Longleftrightarrow\quad y=P^{-1}x=\begin{pmatrix}13&19&43\\-9&-13&-30\\7&10&24\end{pmatrix}x`, say: '$x$ 是在基 $a$ 下的坐标，$y$ 是在基 $b$ 下的坐标。两种写法都算“坐标变换公式”，考试时写清楚 $x,y$ 各自是哪个基下的坐标。' }
        ]}
      ]},
    { name: '例 3 两个基下坐标相同的向量（习题六 6(3)）',
      problem: String.raw`$\mathbb R^4$ 中 $e_1,\dots,e_4$ 为标准基，$a_1=(2,1,-1,1)^T,a_2=(0,3,1,0)^T,a_3=(5,3,2,1)^T,a_4=(6,6,1,3)^T$。求在两个基下有相同坐标的向量。`,
      methods: [
        { name: '解 (P−E)x=0', frames: [
          { tex: String.raw`(a_1,\dots,a_4)=(e_1,\dots,e_4)P,\qquad P=\begin{pmatrix}2&0&5&6\\1&3&3&6\\-1&1&2&1\\1&0&1&3\end{pmatrix}`, say: '从标准基出发，过渡矩阵就是把新基竖排，不用计算。$|P|=27$。' },
          { tex: String.raw`\text{设坐标都为 }x:\ (e)x=(a)x=(e)Px\ \Rightarrow\ x=Px`, say: '同一个向量、两个基下坐标都是 $x$。' },
          { tex: String.raw`(P-E)x=0,\quad P-E=\begin{pmatrix}1&0&5&6\\1&2&3&6\\-1&1&1&1\\1&0&1&2\end{pmatrix}\sim\cdots`, say: '变成齐次方程组。行变换后秩为 3，基础解系只有一个向量。' },
          { tex: String.raw`x=k(1,1,1,-1)^T,\quad k\in\mathbb R`, say: '代回验算：$P(1,1,1,-1)^T=(2+0+5-6,\\,1+3+3-6,\\,-1+1+2-1,\\,1+0+1-3)=(1,1,1,-1)$ ✓。' }
        ]}
      ]}
  ],
  mnemonic: '是不是空间先看零，封闭就是线性空；抽象向量取坐标，一切化成 R 的 n；新基等于旧基乘 P，坐标却是 x 等于 P 乘 y。',
  pitfalls: [
    '坐标变换公式方向写反：$(b)=(a)P$ 时是 $x=Py$（旧坐标 $=P\\times$ 新坐标），不是 $y=Px$。',
    '过渡矩阵按行写：$P$ 的第 $j$ <b>列</b>是 $b_j$ 在旧基下的坐标。',
    '证明“不是线性空间”时泛泛而谈，没给出具体的两个元素——一个具体反例才是满分写法。',
    '把 $P[x]_3$ 的维数说成 3：次数不超过 3 的多项式有 $1,x,x^2,x^3$ 四个基向量，是 4 维。'
  ],
  quiz: [
    { q: String.raw`下列集合（运算为通常的加法与数乘）中，<b>不</b>构成线性空间的是？`,
      opts: [String.raw`全体 2 阶对称矩阵`, String.raw`$\{(x_1,x_2,x_3)^T\mid x_1+x_2+x_3=0\}$`, String.raw`$\{(x_1,x_2,x_3)^T\mid x_1+x_2+x_3=1\}$`, String.raw`次数不超过 2 的实系数多项式全体`],
      ans: 2, why: String.raw`C 不含零向量（$0+0+0\neq1$），而且两个元素相加后分量和变成 2，不封闭。这正是习题四 21 的 $V_2$。` },
    { q: String.raw`2 阶对称矩阵全体 $V=\left\{\begin{pmatrix}x_1&x_2\\x_2&x_3\end{pmatrix}\right\}$ 的维数是？`,
      opts: ['2', '3', '4', String.raw`$\infty$`], ans: 1,
      why: String.raw`有 3 个自由参数，按参数拆开得 3 个基矩阵。一般地 $n$ 阶对称矩阵空间是 $\frac{n(n+1)}2$ 维（习题六 9）。` },
    { q: String.raw`在 $P[x]_3$ 中，$1+x,\ x+x^2,\ 1+x^3,\ 2+2x+x^2+x^3$ 是否为一个基？`,
      opts: ['是，因为有 4 个向量', '不是，因为它们线性相关', '是，因为它们都不为零', '无法判断'], ans: 1,
      why: String.raw`取标准基 $1,x,x^2,x^3$，坐标矩阵的行列式为 0；事实上第 4 个 = 前三个之和。个数对不代表就是基，还要无关。（习题六 3(1)）` },
    { q: String.raw`$(b_1,b_2,b_3)=(a_1,a_2,a_3)P$，向量 $\xi$ 在基 $a$ 下坐标为 $x$，在基 $b$ 下坐标为 $y$，则？`,
      opts: [String.raw`$y=Px$`, String.raw`$x=Py$`, String.raw`$x=P^Ty$`, String.raw`$y=P^{-1}x$ 和 $x=Py$ 都不对`], ans: 1,
      why: String.raw`$\xi=(a)x=(b)y=(a)Py$，坐标唯一 ⇒ $x=Py$，等价地 $y=P^{-1}x$。` }
  ]
},
{
  ch: 6, id: 'lintrans', title: '线性变换及其矩阵', src: '课本 §6.4–§6.5（习题六 8–13）',
  idea: String.raw`
<div class="ol-kira" style="margin:0 0 10px"><b>先听懂人话：</b><b>线性变换矩阵</b>怎么求？别想复杂——把基向量逐个丢进变换机器 $T$，把每次输出的坐标<b>按列竖着拼起来</b>就是矩阵 $A$！如果换一套基看同一台机器 $T$，新矩阵 $B=P^{-1}AP$，这就正好接上第 5 章的<b>相似矩阵</b>：两个矩阵相似，本质就是同一个线性变换换了坐标系！</div>
<p><b>线性变换</b>：$V_n$ 到自身的映射 $T$，满足 $T(a+b)=T(a)+T(b)$，$T(ka)=kT(a)$（“保持加法和数乘”）。由此立刻有 $T(0)=0$，$T(-a)=-T(a)$，线性相关的组变换后仍相关。</p>
<ul>
<li><b>验证线性</b>：把两条式子各算一遍即可（习题六 9、12(1)）。</li>
<li><b>判“不是”</b>：最快看 $T(0)$ 是不是 $0$；例如平移 $T(x)=x+a_0$（$a_0\neq0$）就不是线性变换。</li>
<li><b>像空间</b> $T(V_n)$、<b>核</b> $N_T=\{a\mid T(a)=0\}$ 都是子空间；$\dim T(V_n)+\dim N_T=n$。$T$ 的秩 = 它的矩阵的秩。</li>
</ul>
<p><b>线性变换的矩阵（§5）：</b>取定基 $a_1,\dots,a_n$，把每个基向量的像再用这组基表示：</p>
<p style="text-align:center">$T(a_1,\dots,a_n)=(T(a_1),\dots,T(a_n))=(a_1,\dots,a_n)A$</p>
<p>$A$ 的<b>第 $j$ 列 = $T(a_j)$ 在这组基下的坐标</b>。这就是全章唯一要“背”的规则——和过渡矩阵“按列写”完全一致。</p>
<ul>
<li><b>坐标关系</b>：$a$ 的坐标为 $x$，则 $T(a)$ 的坐标为 $y=Ax$。于是“抽象的变换”变成了“矩阵乘列向量”。</li>
<li><b>换基后的矩阵（定理 2）</b>：$T$ 在基 $a$ 下矩阵为 $A$，在基 $b$ 下为 $B$，$(b)=(a)P$，则 $B=P^{-1}AP$。<b>同一个线性变换在不同基下的矩阵彼此相似</b>——这就是第 5 章“相似”的几何含义：相似矩阵是同一个变换换了一套坐标来看。</li>
<li>反过来，“把 $A$ 对角化”就是“找一组基，让 $T$ 在这组基下只做伸缩”：特征向量就是那组基。</li>
</ul>
<p><b>平面上的直观：</b>$T\binom{x}{y}=A\binom{x}{y}$，$A$ 的两列就是 $e_1,e_2$ 被送到的位置，看两列就能读出几何意义（下面例 1 的动画）。</p>`,
  steps: [
    '验证线性：分别验证 $T(a+b)=T(a)+T(b)$ 与 $T(ka)=kT(a)$；判否时先算 $T(0)$。',
    '求矩阵：对每个基向量 $a_j$ 算 $T(a_j)$；把 $T(a_j)$ 写成 $c_{1j}a_1+\\cdots+c_{nj}a_n$；系数 $(c_{1j},\\dots,c_{nj})^T$ 填进<b>第 $j$ 列</b>。',
    '已知一个基下的矩阵、求另一个基下的矩阵：先求过渡矩阵 $P$，再算 $B=P^{-1}AP$。',
    '与特征值联系：$T$ 在某组基下为对角阵 ⇔ 它的矩阵可相似对角化；这组基就是特征向量。',
    '求核、像的维数：转化为矩阵 $A$ 的秩：$\\dim T(V)=R(A)$，$\\dim N_T=n-R(A)$。'
  ],
  examples: [
    { name: '例 1 平面线性变换的几何意义（习题六 8）',
      problem: String.raw`说明 $xOy$ 平面上变换 $T\binom{x}{y}=A\binom{x}{y}$ 的几何意义：(1) $A=\begin{pmatrix}-1&0\\0&1\end{pmatrix}$；(2) $A=\begin{pmatrix}0&0\\0&1\end{pmatrix}$；(3) $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$；(4) $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$。`,
      methods: [
        { name: '看两列画图', frames: [
          { html: svgT([[-1, 0], [0, 1]], '(1) 关于 y 轴对称'), tex: '', say: String.raw`(1) 第 1 列 $(-1,0)^T$：$e_1$ 被翻到左边；第 2 列 $(0,1)^T$：$e_2$ 不动。$(x,y)\mapsto(-x,y)$，<b>关于 $y$ 轴的反射</b>。淡蓝虚线是原单位正方形，橙色是像。` },
          { html: svgT([[0, 0], [0, 1]], '(2) 投影到 y 轴'), tex: '', say: String.raw`(2) $(x,y)\mapsto(0,y)$：$e_1$ 被压成零向量，正方形压扁成 $y$ 轴上的线段，<b>向 $y$ 轴的投影</b>。$R(A)=1$，像空间是 1 维的 $y$ 轴，核是 $x$ 轴——正好 $1+1=2$。` },
          { html: svgT([[0, 1], [1, 0]], '(3) 关于 y=x 对称'), tex: '', say: String.raw`(3) $(x,y)\mapsto(y,x)$：$e_1,e_2$ 互换，<b>关于直线 $y=x$ 的反射</b>。$|A|=-1$，反射都会把方向翻过来（行列式为负）。` },
          { html: svgT([[0, 1], [-1, 0]], '(4) 顺时针旋转 90°'), tex: '', say: String.raw`(4) $(x,y)\mapsto(y,-x)$：$e_1\mapsto(0,-1)^T$ 朝下，$e_2\mapsto(1,0)^T$ 朝右，<b>绕原点顺时针旋转 $90^\circ$</b>。旋转矩阵 $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ 取 $\theta=-90^\circ$ 就是它，$|A|=1$。` }
        ]}
      ]},
    { name: '例 2 求线性变换的矩阵：微分算子（习题六 10）',
      problem: String.raw`$V_3=\{(a_2x^2+a_1x+a_0)e^x\mid a_i\in\mathbb R\}$ 是 3 维线性空间，取基 $a_1=x^2e^x,\ a_2=xe^x,\ a_3=e^x$。求微分运算 $D$ 在这个基下的矩阵。`,
      methods: [
        { name: '逐个基向量求像，按列填', frames: [
          { tex: String.raw`D(a_1)=(x^2e^x)'=2xe^x+x^2e^x=1\cdot a_1+2\cdot a_2+0\cdot a_3`, say: '乘积求导，再用基 $a_1,a_2,a_3$ 表示。系数 $(1,2,0)^T$ 是<b>第 1 列</b>。' },
          { tex: String.raw`D(a_2)=(xe^x)'=e^x+xe^x=0\cdot a_1+1\cdot a_2+1\cdot a_3`, say: '系数 $(0,1,1)^T$ 是第 2 列。' },
          { tex: String.raw`D(a_3)=(e^x)'=e^x=0\cdot a_1+0\cdot a_2+1\cdot a_3`, say: '系数 $(0,0,1)^T$ 是第 3 列。' },
          { tex: String.raw`D(a_1,a_2,a_3)=(a_1,a_2,a_3)\begin{pmatrix}1&0&0\\2&1&0\\0&1&1\end{pmatrix}`, say: '<b>按列</b>拼起来就是答案。最常见的错是按行填，得到它的转置。（sympy 已验算三个求导式。）' }
        ]}
      ]},
    { name: '例 3 矩阵空间上的变换（习题六 11）',
      problem: String.raw`2 阶对称矩阵空间 $V_3$ 取基 $A_1=\begin{pmatrix}1&0\\0&0\end{pmatrix},A_2=\begin{pmatrix}0&1\\1&0\end{pmatrix},A_3=\begin{pmatrix}0&0\\0&1\end{pmatrix}$，$T(A)=\begin{pmatrix}1&0\\1&1\end{pmatrix}A\begin{pmatrix}1&1\\0&1\end{pmatrix}$。求 $T$ 在这个基下的矩阵。`,
      methods: [
        { name: '算像 → 读坐标', frames: [
          { tex: String.raw`T(A_1)=\begin{pmatrix}1&0\\1&1\end{pmatrix}\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&1\\1&1\end{pmatrix}=A_1+A_2+A_3`, say: '对称矩阵 $\\begin{pmatrix}x_1&x_2\\\\x_2&x_3\\end{pmatrix}$ 在这组基下的坐标就是 $(x_1,x_2,x_3)^T$，直接读：$(1,1,1)^T$。' },
          { tex: String.raw`T(A_2)=\begin{pmatrix}0&1\\1&2\end{pmatrix}=0A_1+1A_2+2A_3`, say: '坐标 $(0,1,2)^T$。' },
          { tex: String.raw`T(A_3)=\begin{pmatrix}0&0\\0&1\end{pmatrix}=A_3`, say: '坐标 $(0,0,1)^T$。' },
          { tex: String.raw`T(A_1,A_2,A_3)=(A_1,A_2,A_3)\begin{pmatrix}1&0&0\\1&1&0\\1&2&1\end{pmatrix}`, say: '按列填好。注意 $T(A)=P^TAP$（$P=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$）是“合同变换”，对称矩阵变完仍对称，所以 $T$ 确实是 $V_3$ 到自身的变换。' }
        ]}
      ]}
  ],
  mnemonic: '线性变换保加乘，T 零必是零；基的像，用基表，系数竖着填成列；换个基，矩阵相似 P 逆 A P。',
  pitfalls: [
    '把 $T(a_j)$ 的坐标填成第 $j$ <b>行</b>（应为第 $j$ 列），结果差一个转置。',
    '换基公式写成 $B=PAP^{-1}$：由 $(b)=(a)P$ 推出的是 $B=P^{-1}AP$。',
    '验证线性变换时只验加法，漏了数乘。',
    '求 $T(a_j)$ 的坐标时用了标准基而不是题目给的基。'
  ],
  quiz: [
    { q: String.raw`下列 $\mathbb R^2\to\mathbb R^2$ 的映射中，<b>不是</b>线性变换的是？`,
      opts: [String.raw`$T(x,y)=(y,x)$`, String.raw`$T(x,y)=(x+1,y)$`, String.raw`$T(x,y)=(2x,0)$`, String.raw`$T(x,y)=(x-y,x+y)$`], ans: 1,
      why: String.raw`$T(0,0)=(1,0)\neq0$，线性变换一定把零向量送到零向量。平移不是线性变换。` },
    { q: String.raw`$T$ 在基 $a_1,a_2$ 下的矩阵为 $\begin{pmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{pmatrix}$，则 $T$ 在基 $a_2,a_1$ 下的矩阵是？`,
      opts: [String.raw`$\begin{pmatrix}a_{22}&a_{21}\\a_{12}&a_{11}\end{pmatrix}$`, String.raw`$\begin{pmatrix}a_{11}&a_{21}\\a_{12}&a_{22}\end{pmatrix}$`, String.raw`$\begin{pmatrix}a_{12}&a_{11}\\a_{22}&a_{21}\end{pmatrix}$`, String.raw`不变`], ans: 0,
      why: String.raw`$P=\begin{pmatrix}0&1\\1&0\end{pmatrix}=P^{-1}$，$B=P^{-1}AP$：左乘换行、右乘换列。（课本 §5 例 13）` },
    { q: String.raw`$T(a_0+a_1x+a_2x^2)=(a_0+\tfrac12a_2)+(a_1-\tfrac12a_2)x+\tfrac12a_2x^2$，$T$ 在基 $1,x,x^2$ 下的矩阵的第 3 列是？`,
      opts: [String.raw`$(0,0,\tfrac12)^T$`, String.raw`$(\tfrac12,-\tfrac12,\tfrac12)^T$`, String.raw`$(1,0,0)^T$`, String.raw`$(\tfrac12,0,0)^T$`], ans: 1,
      why: String.raw`第 3 列是 $T(x^2)$ 的坐标：取 $a_0=a_1=0,a_2=1$，$T(x^2)=\tfrac12-\tfrac12x+\tfrac12x^2$。（习题六 12(2)）` },
    { q: String.raw`3 维空间上的线性变换 $T$ 的矩阵秩为 2，则 $T$ 的核 $N_T$ 的维数是？`,
      opts: ['0', '1', '2', '3'], ans: 1, why: String.raw`$\dim T(V)+\dim N_T=n$，$2+1=3$。和“基础解系含 $n-R(A)$ 个向量”是同一件事。` }
  ]
}
]);
})();
