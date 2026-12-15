// 第4–5章 讲解（课件 4-1 ~ 5-6）
window.LESSONS = (window.LESSONS || []).concat([
{
  ch: 4, id: 'lindep', title: '线性表示与线性相关性', src: '课件 4-1、4-2',
  idea: String.raw`
<p><b>线性方程组的第二种看法：</b>$Ax=b$ 就是 $x_1a_1+x_2a_2+\cdots+x_na_n=b$。所以“$b$ 能否由 $a_1,\dots,a_n$ 线性表示”⇔“$Ax=b$ 有没有解”⇔ $R(A)=R(A,b)$；表示式唯一 ⇔ 解唯一 ⇔ $R(A)=R(A,b)=n$。</p>
<p><b>向量组 $B$ 能由 $A$ 线性表示</b> ⇔ $AX=B$ 有解 ⇔ $R(A)=R(A,B)$。两组<b>等价</b> ⇔ $R(A)=R(B)=R(A,B)$。</p>
<p><b>线性相关</b>：存在<b>不全为零</b>的 $k_i$ 使 $\sum k_ia_i=0$，即齐次方程 $Ax=0$ 有非零解 ⇔ $R(a_1,\dots,a_m)&lt;m$。直观：有“多余”的向量，它能被其余的表示出来。</p>
<p><b>线性无关</b> ⇔ $R=m$ ⇔ 只有零解。$n$ 个 $n$ 维向量：无关 ⇔ 行列式 $\ne0$。</p>
<p><b>常用结论</b>（判断题高频）：</p>
<ul>
<li>$m&gt;n$ 个 $n$ 维向量必相关；含零向量必相关；</li>
<li>部分相关 ⇒ 整体相关；整体无关 ⇒ 部分无关；</li>
<li>无关组每个向量“加长”（添分量）后仍无关；</li>
<li>$a_1,\dots,a_m$ 无关、$a_1,\dots,a_m,b$ 相关 ⇒ $b$ 能由前者<b>唯一</b>表示。</li>
</ul>
<p><b>$(b_1,\dots,b_r)=(a_1,\dots,a_s)K$，$A$ 无关时：$B$ 无关 ⇔ $R(K)=r$。</b>这是判断“新组由旧组组合而成”的万能工具。</p>`,
  steps: [
    String.raw`把向量竖着排成矩阵 $A=(a_1,\dots,a_m)$（具体数字题）；`,
    '判相关性：行变换求秩，与向量个数 $m$ 比较；方阵可直接算行列式；',
    '求表示式：对 $(A,b)$ 化行最简形，最后一列就是系数；',
    String.raw`抽象题（$b_i$ 由 $a_i$ 组合）：写出系数矩阵 $K$，看 $|K|$ 或 $R(K)$；或用定义设 $\sum k_ib_i=0$ 展开。`
  ],
  examples: [
    { name: '例 1 抽象向量组的相关性（课件 4-2 第3页 / 习题四 11）',
      problem: String.raw`$a_1,a_2,a_3$ 线性无关，$b_1=a_1+3a_2+3a_3,\ b_2=2a_2+5a_3,\ b_3=a_3$。证明 $b_1,b_2,b_3$ 线性无关。`,
      methods: [
        { name: '证法一：定义', frames: [
          { tex: String.raw`k_1b_1+k_2b_2+k_3b_3=0`, say: '设一组系数使组合为 0，目标是推出全为 0。' },
          { tex: String.raw`k_1a_1+(3k_1+2k_2)a_2+(3k_1+5k_2+k_3)a_3=0`, say: '代入 $b_i$，按 $a_1,a_2,a_3$ 合并同类项。' },
          { tex: String.raw`\begin{cases}k_1=0\\3k_1+2k_2=0\\3k_1+5k_2+k_3=0\end{cases}\Rightarrow k_1=k_2=k_3=0`, say: '因为 $a_1,a_2,a_3$ 无关，每个系数必须为 0。' },
          { tex: String.raw`\therefore b_1,b_2,b_3\ \text{线性无关}`, say: '<b>考试写法</b>：上面四行原样抄上即可。' }
        ]},
        { name: '证法二：系数矩阵', frames: [
          { tex: String.raw`(b_1,b_2,b_3)=(a_1,a_2,a_3)\begin{pmatrix}1&0&0\\3&2&0\\3&5&1\end{pmatrix}=AK`, say: '<b>$K$ 的第 $j$ 列是 $b_j$ 的系数。</b>' },
          { tex: String.raw`|K|=1\cdot2\cdot1=2\neq0\Rightarrow K\ \text{可逆}`, say: '下三角，对角元相乘。' },
          { tex: String.raw`R(B)=R(AK)=R(A)=3`, say: '乘可逆矩阵不改变秩，所以 $b_1,b_2,b_3$ 无关。习题四 11 的三小问全部可以这样一行判断。' }
        ]}
      ]},
    { name: '例 2 含参数的线性表示（习题四 33）',
      problem: String.raw`$a_1=(\alpha,2,10)^T,\ a_2=(-2,1,5)^T,\ a_3=(-1,1,4)^T,\ b=(1,\beta,-1)^T$。问 $\alpha,\beta$ 为何值时：(1) $b$ 不能由 $A$ 表示；(2) 能且唯一；(3) 能但不唯一，并求一般表示式。`,
      methods: [
        { name: '转化为方程组', frames: [
          { tex: String.raw`|a_1,a_2,a_3|=-\alpha-4`, say: '$x_1a_1+x_2a_2+x_3a_3=b$ 是 3 元方程组，先看系数行列式。' },
          { tex: String.raw`\alpha\ne-4:\ \text{唯一表示}`, say: String.raw`$|A|\ne0$ 时 $Ax=b$ 有唯一解，与 $\beta$ 无关。` },
          { tex: String.raw`\alpha=-4:\ (A,b)\to\begin{pmatrix}2&1&0&-1-\beta\\0&0&1&1+2\beta\\0&0&0&-3\beta\end{pmatrix}`, say: String.raw`代入 $\alpha=-4$ 后行变换（Python 已验）。最后一行是 $0=-3\beta$。` },
          { tex: String.raw`\alpha=-4,\ \beta\ne0:\ \text{不能表示};\qquad \alpha=-4,\ \beta=0:\ \text{表示不唯一}`, say: String.raw`$\beta\ne0$ 时 $R(A)=2&lt;R(A,b)=3$；$\beta=0$ 时秩都为 2，有无穷多解。` },
          { tex: String.raw`b=c\,a_1-(2c+1)a_2+a_3,\quad c\in\mathbb R`, say: String.raw`$\beta=0$ 时 $x_3=1$，$2x_1+x_2=-1$，令 $x_1=c$。` }
        ]}
      ]}
  ],
  mnemonic: '表示看方程，相关看齐次；秩小于个数就相关；部分相关整体相关，整体无关部分无关；组合成新组，看系数矩阵 K。',
  pitfalls: [
    '系数矩阵 $K$ 按行写成了 $b_i$ 的系数（应按列）。',
    '“相关”的定义漏了“不全为零”。',
    '把行向量组横着排去行变换后又按列读结论——统一竖排最安全。'
  ],
  quiz: [
    { q: String.raw`$a_1=(a,1,1)^T,a_2=(1,a,-1)^T,a_3=(1,-1,a)^T$ 线性相关，则 $a=$？`, opts: ['$-1$ 或 $2$', '$1$ 或 $-2$', '$0$', '$2$'], ans: 0, why: '行列式 $=(a+1)^2(a-2)=0$。（习题四 4）' },
    { q: String.raw`$a_1,a_2,a_3$ 无关，$b_1=a_1-a_2,\ b_2=2a_2+a_3,\ b_3=a_1+a_2+a_3$，则 $b_1,b_2,b_3$？`, opts: ['线性相关', '线性无关', '无法判断', '只有 $b_1,b_2$ 相关'], ans: 0, why: String.raw`$K=\begin{pmatrix}1&0&1\\-1&2&1\\0&1&1\end{pmatrix}$，$|K|=0$，所以相关。（习题四 11(3)）` },
    { q: '下列说法正确的是？', opts: [String.raw`若 $a_1,\dots,a_m$ 线性相关，则其中至少有一个向量可由其余向量线性表示`, String.raw`若 $a_1,\dots,a_m$ 线性相关，则 $a_1$ 一定可由其余向量表示`, '线性相关的向量组去掉一个向量后仍相关', '两个向量线性相关当且仅当它们相等'], ans: 0, why: '是“至少有一个”而不是“每一个”或“$a_1$”。（习题四 8(1)）' }
  ]
},
{
  ch: 4, id: 'grouprank', title: '向量组的秩、最大无关组与向量空间', src: '课件 4-3、4-4',
  idea: String.raw`
<p><b>最大无关组</b>：从向量组里挑出尽可能多的无关向量，其余向量都能被它们表示。个数就是<b>向量组的秩</b>，等于把它们排成矩阵后的秩（三秩相等：行秩 = 列秩 = 矩阵的秩）。</p>
<p><b>为什么行变换能找最大无关组？</b>行变换 $A\to PA$ 不改变列向量之间的线性关系：若 $\sum k_ja_j=0$，则 $\sum k_j(Pa_j)=0$。所以行最简形中拐角所在的列，对应原矩阵中那几列就是最大无关组；非拐角列在行最简形里的数字，就是它用拐角列表示的系数。</p>
<p><b>向量空间</b>：对加法和数乘封闭的向量集合。$Ax=0$ 的解集是向量空间；$Ax=b$（$b\ne0$）的解集不是（不含零向量）。</p>
<p>对应关系：最大无关组 ↔ <b>基</b>；秩 ↔ <b>维数</b>；表示系数 ↔ <b>坐标</b>。</p>
<p><b>过渡矩阵</b>：$(b_1,\dots,b_n)=(a_1,\dots,a_n)P$。<b>坐标变换</b>：同一向量在旧基下坐标 $x$、新基下坐标 $y$，则 $x=Py$，即 $y=P^{-1}x$。</p>`,
  steps: [
    '列向量竖排成矩阵，<b>只做行变换</b>化为行最简形；',
    '拐角所在列号 → 原矩阵对应列即最大无关组；',
    '非拐角列的数字直接读成表示系数；',
    String.raw`过渡矩阵：对 $(A,B)$ 行变换得 $(E,A^{-1}B)$，$P=A^{-1}B$；坐标：对 $(B,\eta)$ 行变换。`
  ],
  examples: [
    { name: '例 1 最大无关组（习题四 14(2)）',
      problem: String.raw`求 $A=\begin{pmatrix}1&1&2&2&1\\0&2&1&5&-1\\2&0&3&-1&3\\1&1&0&4&-1\end{pmatrix}$ 列向量组的一个最大无关组，并把其余列用它表示。`,
      methods: [
        { name: '行最简形读系数', frames: [
          { tex: String.raw`A\to\begin{pmatrix}\color{#d9480f}{1}&0&0&1&0\\0&\color{#d9480f}{1}&0&3&-1\\0&0&\color{#d9480f}{1}&-1&1\\0&0&0&0&0\end{pmatrix}`, say: '只用行变换（Python 已验）。拐角在第 1、2、3 列。' },
          { tex: String.raw`\text{最大无关组：}a_1,a_2,a_3,\quad R=3`, say: '注意写的是<b>原矩阵</b>的 $a_1,a_2,a_3$，不是行最简形的列。' },
          { tex: String.raw`a_4=a_1+3a_2-a_3,\qquad a_5=-a_2+a_3`, say: '第 4 列 $(1,3,-1)^T$、第 5 列 $(0,-1,1)^T$ 就是系数。你作业这题做对了 ✓。' }
        ]}
      ]},
    { name: '例 2 过渡矩阵与坐标（课件 4-4 第6页）',
      problem: String.raw`$a_1=(1,0,1)^T,a_2=(1,1,0)^T,a_3=(0,1,1)^T$；$b_1=(1,0,0)^T,b_2=(1,1,0)^T,b_3=(1,1,1)^T$。求由基 $a$ 到基 $b$ 的过渡矩阵，以及 $\eta=(1,3,6)^T$ 在两组基下的坐标。`,
      methods: [
        { name: '行变换', frames: [
          { tex: String.raw`(A,B)\to(E,P),\quad P=A^{-1}B=\begin{pmatrix}\frac12&0&\frac12\\\frac12&1&\frac12\\-\frac12&0&\frac12\end{pmatrix}`, say: '$B=AP$ 是定义，所以 $P=A^{-1}B$。' },
          { tex: String.raw`(B,\eta)\to\begin{pmatrix}1&0&0&-2\\0&1&0&-3\\0&0&1&6\end{pmatrix}\Rightarrow y=(-2,-3,6)^T`, say: String.raw`$\eta$ 在 $b$ 基下的坐标：解 $By=\eta$。` },
          { tex: String.raw`x=Py=(2,-1,4)^T`, say: '坐标变换公式 $x=Py$（旧 = $P$ × 新）。验算：$2a_1-a_2+4a_3=(1,3,6)^T$ ✓。' }
        ]}
      ]}
  ],
  mnemonic: '竖排只行变，拐角找原列；非拐角数字是系数；新基等于旧基乘 P，旧坐标等于 P 乘新坐标。',
  pitfalls: [
    '把行最简形的列当作最大无关组写出来（应写原向量）。',
    '用了列变换——会破坏列向量间的关系。',
    '坐标变换方向写反：$x=Py$ 不是 $y=Px$。'
  ],
  quiz: [
    { q: String.raw`$R_A=R_B=2,\ R_C=3$（$A:a_1,a_2$；$B:a_1,a_2,a_3$；$C:a_1,a_2,a_4$），则 $a_1,a_2,2a_3-3a_4$ 的秩为？`, opts: ['3', '2', '1', '不确定'], ans: 0, why: String.raw`$a_3=k_1a_1+k_2a_2$，所以第 3 个向量 $=2k_1a_1+2k_2a_2-3a_4$，系数矩阵行列式 $=-3\ne0$。（习题四 16）` },
    { q: String.raw`$V=\{(x_1,\dots,x_n)^T\mid x_1+\cdots+x_n=1\}$ 是向量空间吗？`, opts: ['不是，不含零向量也不封闭', '是', '只有 n=1 时是', '是，维数 n-1'], ans: 0, why: '两向量相加后分量和为 2，不封闭。（习题四 21）' },
    { q: '$R^3$ 中 $b_1=(1,0,1)^T,b_2=(0,1,0)^T,b_3=(1,2,2)^T$，$b=(2,6,0)^T$ 在此基下坐标为？', opts: ['$(4,10,-2)^T$', '$(2,6,0)^T$', '$(-2,10,4)^T$', '$(4,6,-2)^T$'], ans: 0, why: '解 $x_1b_1+x_2b_2+x_3b_3=b$。（课件 4-4 例）' }
  ]
},
{
  ch: 4, id: 'solstruct', title: '线性方程组解的结构', src: '课件 4-5',
  idea: String.raw`
<p><b>齐次 $Ax=0$：</b>解的线性组合仍是解，所以解集是向量空间（解空间）。它的一组基叫<b>基础解系</b>，含 $n-R(A)$ 个向量。通解 $x=c_1\xi_1+\cdots+c_{n-r}\xi_{n-r}$。</p>
<p><b>为什么是 $n-r$ 个？</b>行最简形有 $r$ 个拐角未知数、$n-r$ 个自由未知量。让自由未知量依次取 $(1,0,\dots,0),(0,1,\dots,0),\dots$，得到 $n-r$ 个解，它们在自由未知量的位置上组成单位阵，必然无关；而任何解都由它的自由未知量决定，所以都能被它们表示。</p>
<p><b>非齐次 $Ax=b$：</b>两解之差是导出组 $Ax=0$ 的解；特解 + 导出组通解 = 全部解：$x=\eta^*+c_1\xi_1+\cdots+c_{n-r}\xi_{n-r}$。</p>
<p><b>常见变形：</b>已知若干个解求通解——用“差”造齐次解；$k_1\eta_1+\cdots+k_s\eta_s$ 是 $Ax=b$ 的解 ⇔ $\sum k_i=1$；是 $Ax=0$ 的解 ⇔ $\sum k_i=0$。</p>
<p><b>$R(A^TA)=R(A)$</b>：证 $Ax=0$ 与 $A^TAx=0$ 同解，关键一步 $x^TA^TAx=\|Ax\|^2=0\Rightarrow Ax=0$。</p>`,
  steps: [
    '系数矩阵化行最简形，确定 $r$ 与自由未知量；',
    String.raw`自由未知量依次取单位向量，算出 $\xi_1,\dots,\xi_{n-r}$；`,
    String.raw`非齐次：自由未知量全取 0 得特解 $\eta^*$；`,
    String.raw`已知解求通解：$\eta_1-\eta_2$ 或 $2\eta_1-(\eta_2+\eta_3)$ 这类“系数和为 0”的组合给出齐次解。`
  ],
  examples: [
    { name: '例 1 由解向量求通解（习题四 32）',
      problem: String.raw`四元非齐次方程组系数矩阵秩为 3，$\eta_1,\eta_2,\eta_3$ 是解，$\eta_1=(2,3,4,5)^T,\ \eta_2+\eta_3=(1,2,3,4)^T$，求通解。`,
      methods: [
        { name: '凑齐次解', frames: [
          { tex: String.raw`n-r=4-3=1`, say: '基础解系只有 1 个向量。' },
          { tex: String.raw`A\big(2\eta_1-(\eta_2+\eta_3)\big)=2b-b-b=0`, say: '系数和 $2-1-1=0$，所以是齐次解。' },
          { tex: String.raw`\xi=2\eta_1-(\eta_2+\eta_3)=(3,4,5,6)^T\neq0`, say: '非零，可作基础解系。' },
          { tex: String.raw`x=c\begin{pmatrix}3\\4\\5\\6\end{pmatrix}+\begin{pmatrix}2\\3\\4\\5\end{pmatrix},\ c\in\mathbb R`, say: String.raw`特解用 $\eta_1$。` }
        ]}
      ]},
    { name: '例 2 公共解（习题四 28）',
      problem: String.raw`Ⅰ：$\begin{cases}x_1+x_2=0\\x_2-x_4=0\end{cases}$，Ⅱ：$\begin{cases}x_1-x_2+x_3=0\\x_2-x_3+x_4=0\end{cases}$。求各自基础解系及公共解。`,
      methods: [
        { name: '联立', frames: [
          { tex: String.raw`\text{Ⅰ}:\ \xi_1=(0,0,1,0)^T,\ \xi_2=(-1,1,0,1)^T`, say: String.raw`$x_1=-x_4,\ x_2=x_4$，自由未知量 $x_3,x_4$。` },
          { tex: String.raw`\text{Ⅱ}:\ \xi_3=(0,1,1,0)^T,\ \xi_4=(-1,-1,0,1)^T`, say: String.raw`$x_1=-x_4,\ x_2=x_3-x_4$。` },
          { tex: String.raw`\text{公共解：四个方程联立}\Rightarrow x=c(-1,1,2,1)^T,\ c\in\mathbb R`, say: String.raw`把 4 个方程合成一个 $4\times4$ 方程组，秩为 3，解空间 1 维（已验算）。` }
        ]}
      ]}
  ],
  mnemonic: 'n 减 r 个基础解，自由变量取单位；特解加上齐次通，系数和一是解、和零是齐次。',
  pitfalls: [
    '基础解系个数写成 $r$ 而不是 $n-r$。',
    String.raw`用 $\eta_1+\eta_2$ 当齐次解（系数和为 2，不是 0）。`,
    '只写一个基础解系，没说明“线性无关”与“个数 $=n-r$”。'
  ],
  quiz: [
    { q: String.raw`$A$ 是 $5\times4$，$R(A)=2$，$Ax=0$ 的基础解系含几个向量？`, opts: ['2', '3', '4', '5'], ans: 0, why: '$n-r=4-2=2$（$n$ 是未知数个数，即列数）。' },
    { q: String.raw`$\eta_1,\eta_2$ 是 $Ax=b$ 的解，下列一定是 $Ax=b$ 的解的是？`, opts: [String.raw`$\frac{\eta_1+\eta_2}{2}$`, String.raw`$\eta_1+\eta_2$`, String.raw`$\eta_1-\eta_2$`, String.raw`$2\eta_1$`], ans: 0, why: '系数和为 1。' },
    { q: String.raw`$A$ 为 $m\times n$ 实矩阵，$R(A^TA)$ 与 $R(A)$ 的关系？`, opts: ['相等', '$R(A^TA)&lt;R(A)$', '$R(A^TA)&gt;R(A)$', '不确定'], ans: 0, why: '$Ax=0$ 与 $A^TAx=0$ 同解。' }
  ]
},
{
  ch: 5, id: 'inner', title: '内积、施密特正交化与正交矩阵', src: '课件 5-1',
  idea: String.raw`
<p><b>内积</b> $(a,b)=a^Tb=\sum a_ib_i$；长度 $\|a\|=\sqrt{(a,a)}$；$(a,b)=0$ 叫<b>正交</b>。两两正交的非零向量组一定线性无关（左乘 $a_i^T$ 就把其他项都消掉）。</p>
<p><b>施密特正交化</b>的思想：每个新向量减去它在前面已正交化向量上的<b>投影</b>，剩下的就和前面都垂直：</p>
$$b_k=a_k-\sum_{j&lt;k}\frac{(a_k,b_j)}{(b_j,b_j)}b_j,\qquad e_k=\frac{b_k}{\|b_k\|}.$$
<p>投影系数分母是 $(b_j,b_j)$，用的是<b>已经正交化的</b> $b_j$，不是原来的 $a_j$。</p>
<p><b>正交矩阵</b> $A^TA=E$ ⇔ $A^{-1}=A^T$ ⇔ 列（行）向量组是标准正交基。性质：$|A|=\pm1$；正交矩阵的乘积、转置、逆都正交；正交变换保持内积和长度。</p>`,
  steps: [
    String.raw`先正交化：$b_1=a_1$，$b_2=a_2-\frac{(a_2,b_1)}{(b_1,b_1)}b_1$，……；`,
    '可以把 $b_k$ 乘一个非零数去掉分母（不影响正交性），方便后面计算；',
    '再单位化：每个 $b_k$ 除以自己的长度；',
    '验算：任意两个结果内积为 0，长度为 1。'
  ],
  examples: [
    { name: '例 1 施密特正交化（课件 5-1 第7页）',
      problem: String.raw`$a_1=(2,1,2)^T,\ a_2=(-1,2,0)^T,\ a_3=(-1,0,1)^T$，求等价的标准正交基。`,
      methods: [
        { name: '正交化 → 单位化', frames: [
          { tex: String.raw`b_1=a_1=(2,1,2)^T`, say: '第一个不动。' },
          { tex: String.raw`b_2=a_2-\frac{(a_2,b_1)}{(b_1,b_1)}b_1=a_2-\frac{0}{9}b_1=(-1,2,0)^T`, say: '$(a_2,b_1)=-2+2+0=0$，本来就正交。' },
          { tex: String.raw`b_3=a_3-\frac{(a_3,b_1)}{9}b_1-\frac{(a_3,b_2)}{5}b_2=a_3-0\cdot b_1-\frac15b_2=\Big(-\frac45,-\frac25,1\Big)^T`, say: '$(a_3,b_1)=-2+0+2=0$，$(a_3,b_2)=1$。' },
          { tex: String.raw`e_1=\tfrac13(2,1,2)^T,\ e_2=\tfrac1{\sqrt5}(-1,2,0)^T,\ e_3=\tfrac{1}{3\sqrt5}(-4,-2,5)^T`, say: String.raw`$b_3$ 先乘 5 得 $(-4,-2,5)$，长度 $\sqrt{45}=3\sqrt5$。验算 $e_2\cdot e_3\propto 4-4+0=0$ ✓。` }
        ]}
      ]}
  ],
  mnemonic: '减去投影剩垂直，分母用新不用旧；先正交再单位，正交矩阵转置是逆。',
  pitfalls: [
    '投影公式分母用了 $(a_j,a_j)$。',
    '先单位化再正交化——结果不再是单位向量。',
    '判断正交矩阵只看了列长度为 1，没检查两两正交。'
  ],
  quiz: [
    { q: String.raw`$a=(1,0,-2)^T,b=(-4,2,3)^T$，$c\perp a$ 且 $b=\lambda a+c$，则 $\lambda=$？`, opts: ['$-2$', '$2$', String.raw`$-\frac{10}{5}+1$`, '$1$'], ans: 0, why: String.raw`两边与 $a$ 作内积：$(b,a)=\lambda(a,a)$，$-10=5\lambda$。（习题五 1）` },
    { q: '正交矩阵的行列式可能是？', opts: [String.raw`$\pm1$`, '任意非零数', '只能是 1', '0'], ans: 0, why: '$|A^TA|=|A|^2=1$。' },
    { q: '$x^Tx=1$，$H=E-2xx^T$ 是？', opts: ['对称的正交矩阵', '对称但不正交', '正交但不对称', '幂零矩阵'], ans: 0, why: '$H^T=H$，$H^2=E-4xx^T+4x(x^Tx)x^T=E$。（习题五 4(1)）' }
  ]
},
{
  ch: 5, id: 'eigen', title: '特征值与特征向量', src: '课件 5-2',
  idea: String.raw`
<div class="ol-kira" style="margin:0 0 10px"><b>先听懂人话：</b>矩阵 $A$ 作用在空间上又拉又转，绝大多数向量乘完 $A$ 都被转歪了；唯独极少数特殊方向 $x\ne 0$，乘完 $A$ <b>方向不歪、只在原地伸缩 $\lambda$ 倍</b>（$Ax=\lambda x$）——这个“不歪的方向”叫<b>特征向量</b>，“伸缩的倍数”叫<b>特征值</b>。</div>
<p><b>$A\xi=\lambda\xi$（$\xi\ne0$）</b>：$A$ 作用在 $\xi$ 上只是把它拉伸 $\lambda$ 倍，方向不变。</p>
<p>$A\xi=\lambda\xi\Leftrightarrow(A-\lambda E)\xi=0$ 有非零解 ⇔ $|A-\lambda E|=0$。所以先解<b>特征方程</b>求 $\lambda$，再对每个 $\lambda$ 解齐次方程求 $\xi$。</p>
<p><b>两条必背性质：</b>$\sum\lambda_i=\mathrm{tr}A$（对角元之和），$\prod\lambda_i=|A|$。由此：$A$ 可逆 ⇔ 0 不是特征值。</p>
<p><b>“函数套函数”：</b>$\lambda$ 是 $A$ 的特征值，则 $f(\lambda)$ 是 $f(A)$ 的特征值；$\frac1\lambda$ 是 $A^{-1}$ 的，$\frac{|A|}{\lambda}$ 是 $A^*$ 的（特征向量都相同）。</p>
<p><b>不同特征值的特征向量线性无关。</b></p>`,
  steps: [
    String.raw`写 $|A-\lambda E|$，<b>先用行列式性质凑公因子</b>（如某两行相加出现 $\lambda$ 的公因式），再展开因式分解；`,
    String.raw`对每个 $\lambda_i$ 解 $(A-\lambda_iE)x=0$，基础解系就是线性无关的特征向量；`,
    String.raw`答案写“$k\xi$（$k\ne0$）”，多个向量写“$k_1\xi_1+k_2\xi_2$（$k_1,k_2$ 不全为 0）”；`,
    '求 $|f(A)|$ 或 $f(A)$ 的特征值：先求 $A$ 的特征值，代入 $f$ 再相乘。'
  ],
  examples: [
    { name: '例 1 三阶矩阵（课件 5-2 第5页）',
      problem: String.raw`求 $A=\begin{pmatrix}1&2&4\\2&-2&2\\4&2&1\end{pmatrix}$ 的特征值和特征向量。`,
      methods: [
        { name: '特征多项式', frames: [
          { tex: String.raw`|A-\lambda E|=\begin{vmatrix}1-\lambda&2&4\\2&-2-\lambda&2\\4&2&1-\lambda\end{vmatrix}=-(\lambda-6)(\lambda+3)^2`, say: String.raw`技巧：$r_1-r_3$ 得第 1 行 $(\lambda+3)\cdot(-1,0,1)$ 的形式，提出 $\lambda+3$ 再展开（已验算）。` },
          { tex: String.raw`\lambda_1=6:\ (A-6E)x=0\Rightarrow\xi_1=(2,1,2)^T`, say: String.raw`特征向量 $k_1\xi_1\ (k_1\ne0)$。` },
          { tex: String.raw`\lambda_2=\lambda_3=-3:\ A+3E=\begin{pmatrix}4&2&4\\2&1&2\\4&2&4\end{pmatrix}\to\begin{pmatrix}2&1&2\\0&0&0\\0&0&0\end{pmatrix}`, say: '秩 1，基础解系 2 个向量。' },
          { tex: String.raw`\xi_2=(-1,2,0)^T,\ \xi_3=(-1,0,1)^T;\quad k_2\xi_2+k_3\xi_3\ (k_2,k_3\ \text{不全为}0)`, say: '验算迹：$6-3-3=0=1-2+1$ ✓。' }
        ]}
      ]},
    { name: '例 2 由特征值求 $A^*+3A-E$ 的特征值（课件 5-2 第8页）',
      problem: '3 阶方阵 $A$ 的特征值为 $1,2,5$，求 $A^*+3A-E$ 的特征值。',
      methods: [
        { name: '代入函数', frames: [
          { tex: String.raw`|A|=1\cdot2\cdot5=10,\quad A^*=|A|A^{-1}=10A^{-1}`, say: '伴随矩阵先换成逆。' },
          { tex: String.raw`(A^*+3A-E)\xi=\Big(\frac{10}{\lambda}+3\lambda-1\Big)\xi`, say: String.raw`对 $A$ 的特征向量 $\xi$ 逐项作用。` },
          { tex: String.raw`\lambda=1,2,5\ \Rightarrow\ 12,\ 10,\ 16`, say: '$10+3-1=12$，$5+6-1=10$，$2+15-1=16$。三阶矩阵最多 3 个特征值，就是这三个。' }
        ]}
      ]}
  ],
  mnemonic: '特征方程先求根，齐次方程找向量；迹是和、积是行列式；套个函数值也套，逆是倒数伴随除。',
  pitfalls: [
    String.raw`特征向量答案写成 $k\xi$ 却没写 $k\ne0$。`,
    String.raw`直接硬展开三阶 $|A-\lambda E|$ 得到三次式难以分解——先凑公因子。`,
    String.raw`$A^*$ 的特征值写成 $|A|\lambda$（应为 $|A|/\lambda$）。`
  ],
  quiz: [
    { q: '3 阶矩阵 $A$ 的特征值为 $1,2,3$，$|A^3-5A^2+7A|=$？', opts: ['$18$', '$6$', '$36$', '$0$'], ans: 0, why: '$f(t)=t^3-5t^2+7t$：$f(1)=3,f(2)=2,f(3)=3$，乘积 18。（习题五 12）' },
    { q: '3 阶矩阵 $A$ 的特征值为 $1,2,-3$，$|A^*+3A+2E|=$？', opts: ['$25$', '$-25$', '$18$', '$0$'], ans: 0, why: String.raw`$|A|=-6$，$A^*$ 特征值 $-6/\lambda$；对应 $-6+3+2=-1$，$-3+6+2=5$，$2-9+2=-5$，乘积 25。（习题五 13）` },
    { q: '$A^2-3A+2E=O$，则 $A$ 的特征值只能是？', opts: ['$1$ 或 $2$', '$-1$ 或 $-2$', '$0$', '任意'], ans: 0, why: String.raw`$\lambda^2-3\lambda+2=0$。（习题五 9）` }
  ]
},
{
  ch: 5, id: 'diag', title: '相似对角化与实对称矩阵', src: '课件 5-3、5-4',
  idea: String.raw`
<div class="ol-kira" style="margin:0 0 10px"><b>先听懂人话：</b>把坐标系换成这组“不歪的特征向量”（按列排成 $P$），原来复杂的矩阵 $A$ 在新坐标下立刻变成只有对角线有数的 $\Lambda$——于是算 $A^{100}$ 瞬间变成 $P\Lambda^{100}P^{-1}$，只需把对角线数字各自算 100 次方！而<b>实对称矩阵</b>（$A^T=A$）最听话，永远存在一套<b>两两垂直的单位坐标系 $Q$</b>（$Q^{-1}=Q^T$）直接对角化。</div>
<p><b>相似</b> $P^{-1}AP=B$：同一个线性变换在不同基下的矩阵。相似矩阵有相同的特征多项式、特征值、迹、行列式、秩。</p>
<p><b>可对角化</b> ⇔ 有 $n$ 个线性无关的特征向量 ⇔ 每个特征值的“几何重数”（基础解系个数 $n-R(A-\lambda E)$）等于代数重数。有 $n$ 个不同特征值则必可对角化。</p>
<p>此时 $P=(\xi_1,\dots,\xi_n)$，$P^{-1}AP=\Lambda=\mathrm{diag}(\lambda_1,\dots,\lambda_n)$，<b>$\xi_i$ 与 $\lambda_i$ 顺序一一对应</b>。用处：$A^n=P\Lambda^nP^{-1}$。</p>
<p><b>实对称矩阵</b>更好：特征值都是实数；不同特征值的特征向量<b>正交</b>；一定能被<b>正交矩阵</b>对角化 $Q^TAQ=\Lambda$。流程：对每个重特征值的基础解系做施密特正交化，再全部单位化。</p>
<p><b>反求 $A$</b>：已知特征值和特征向量，$A=P\Lambda P^{-1}$；对称矩阵若缺一个特征向量，用“与已知特征向量正交”补出来。</p>`,
  steps: [
    '求特征值（含重数）；',
    String.raw`对每个重根 $\lambda$，算 $R(A-\lambda E)$：若 $n-R$ 小于重数则<b>不能</b>对角化；`,
    String.raw`能对角化：把所有基础解系向量排成 $P$，$\Lambda$ 对应排列；`,
    '实对称：同一特征值内正交化，全部单位化得正交矩阵 $Q$；',
    String.raw`求 $A^n$ 或 $\varphi(A)$：$P\,\varphi(\Lambda)\,P^{-1}$。`
  ],
  examples: [
    { name: '例 1 判断可对角化并求 $A^n$（课件 5-3 第6页）',
      problem: String.raw`$A=\begin{pmatrix}4&6&0\\-3&-5&0\\-3&-6&1\end{pmatrix}$，判断能否对角化并求 $A^n$。`,
      methods: [
        { name: '对角化', frames: [
          { tex: String.raw`|A-\lambda E|=-(\lambda+2)(\lambda-1)^2`, say: String.raw`按第 3 列展开最快：$(1-\lambda)\begin{vmatrix}4-\lambda&6\\-3&-5-\lambda\end{vmatrix}$。` },
          { tex: String.raw`\lambda=1\ (\text{二重}):\ A-E=\begin{pmatrix}3&6&0\\-3&-6&0\\-3&-6&0\end{pmatrix},\ R=1\Rightarrow 3-1=2\ \text{个}`, say: String.raw`几何重数 2 = 代数重数 2，<b>可以对角化</b>。$\xi_2=(-2,1,0)^T,\ \xi_3=(0,0,1)^T$。` },
          { tex: String.raw`\lambda=-2:\ \xi_1=(-1,1,1)^T`, say: '单根一定对应 1 个。' },
          { tex: String.raw`P=\begin{pmatrix}-1&-2&0\\1&1&0\\1&0&1\end{pmatrix},\ \Lambda=\mathrm{diag}(-2,1,1),\ P^{-1}=\begin{pmatrix}1&2&0\\-1&-1&0\\-1&-2&1\end{pmatrix}`, say: String.raw`<b>$P$ 的列顺序和 $\Lambda$ 的对角元顺序必须一致。</b>` },
          { tex: String.raw`A^n=P\Lambda^nP^{-1}=\begin{pmatrix}2-(-2)^n&2-2(-2)^n&0\\(-2)^n-1&2(-2)^n-1&0\\(-2)^n-1&2(-2)^n-2&1\end{pmatrix}`, say: String.raw`检查 $n=1$：第 1 行 $2+2=4,\ 2+4=6,\ 0$ ✓。` }
        ]},
        { name: '反例：不能对角化', frames: [
          { tex: String.raw`B=\begin{pmatrix}-2&1&1\\0&2&0\\-4&2&3\end{pmatrix},\ |B-\lambda E|=-(\lambda+1)(\lambda-2)^2`, say: '同样有一个二重根。' },
          { tex: String.raw`B-2E=\begin{pmatrix}-4&1&1\\0&0&0\\-4&2&1\end{pmatrix},\ R=2\Rightarrow3-2=1&lt;2`, say: '二重特征值只有 1 个无关特征向量，凑不齐 3 个，<b>不能对角化</b>。' }
        ]}
      ]},
    { name: '例 2 由特征值反求对称矩阵（习题五 23）',
      problem: String.raw`3 阶对称矩阵 $A$ 的特征值为 $6,3,3$，$\lambda=6$ 的特征向量 $p_1=(1,1,1)^T$，求 $A$。`,
      methods: [
        { name: '谱分解（最快）', frames: [
          { tex: String.raw`A=3E+(6-3)\,\frac{p_1p_1^T}{p_1^Tp_1}`, say: String.raw`对称矩阵：$\lambda=3$ 的特征空间就是 $p_1$ 的正交补。$A-3E$ 只在 $p_1$ 方向上有作用，大小为 3。` },
          { tex: String.raw`=3E+\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}=\begin{pmatrix}4&1&1\\1&4&1\\1&1&4\end{pmatrix}`, say: '验算：$Ap_1=(6,6,6)^T=6p_1$ ✓，迹 $12=6+3+3$ ✓。' }
        ]},
        { name: '常规法：补特征向量', frames: [
          { tex: String.raw`x_1+x_2+x_3=0\Rightarrow p_2=(-1,1,0)^T,\ p_3=(-1,0,1)^T`, say: String.raw`$\lambda=3$ 的特征向量与 $p_1$ 正交。` },
          { tex: String.raw`A=P\Lambda P^{-1},\ P=(p_1,p_2,p_3),\ \Lambda=\mathrm{diag}(6,3,3)`, say: '这里不需要正交化，因为只是求 $A$；结果同上。' }
        ]}
      ]}
  ],
  mnemonic: '重根看秩差够不够，够了才能对角化；P 的列跟 Λ 走；对称矩阵必正交，同根先施密特。',
  pitfalls: [
    String.raw`$P$ 的列顺序与 $\Lambda$ 的对角元顺序不对应。`,
    '实对称矩阵只单位化不正交化（同一特征值的两个向量未必正交）。',
    String.raw`用 $P^{-1}AP=\Lambda$ 求 $A^n$ 时写成 $P^{-1}\Lambda^nP$。`
  ],
  quiz: [
    { q: String.raw`$A=\begin{pmatrix}2&0&1\\3&1&x\\4&0&5\end{pmatrix}$ 可相似对角化，则 $x=$？`, opts: ['$3$', '$-3$', '$0$', '任意'], ans: 0, why: '特征值 $6,1,1$；要求 $R(A-E)=1$，第 2 行 $(3,0,x)$ 必须与 $(1,0,1)$ 成比例，$x=3$。（习题五 15）' },
    { q: String.raw`$A=\begin{pmatrix}1&-2&-4\\-2&x&-2\\-4&-2&1\end{pmatrix}$ 与 $\mathrm{diag}(5,-4,y)$ 相似，则 $(x,y)=$？`, opts: ['$(4,5)$', '$(5,4)$', '$(4,-4)$', '$(-4,5)$'], ans: 0, why: String.raw`$-4$ 是特征值：$|A+4E|=0\Rightarrow x=4$；迹 $2+x=1+y\Rightarrow y=5$。（习题五 20）` },
    { q: '相似矩阵不一定相同的是？', opts: ['特征向量', '特征值', '行列式', '秩'], ans: 0, why: String.raw`$B=P^{-1}AP$ 的特征向量是 $P^{-1}\xi$。` }
  ]
},
{
  ch: 5, id: 'quadform', title: '二次型与正定性', src: '课件 5-5、5-6',
  idea: String.raw`
<div class="ol-kira" style="margin:0 0 10px"><b>先听懂人话：</b>二次型就是带着交叉项 $x_ix_j$ 的“歪椭圆 / 双曲面”；<b>化标准形 = 换一套坐标轴把交叉项全消掉，只留纯平方和</b>（正交变换 = 纯旋转不形变，系数恰好就是特征值 $\lambda_i$；配方法 = 允许拉扯坐标系、胜在手算快）。<b>正定</b>的意思最直观：无论非零向量 $x$ 往哪个方向走，碗口永远严格朝上（$f(x)\gt 0 \iff$ 特征值全 $\gt 0 \iff$ 各阶顺序主子式全 $\gt 0$）。</div>
<p><b>二次型 $f=x^TAx$</b>，$A$ 必须<b>对称</b>：$x_ix_j$（$i\ne j$）项的系数要<b>平分</b>到 $a_{ij}$ 和 $a_{ji}$。例如 $x_1^2+6x_1x_2+2x_2^2$ 的矩阵是 $\begin{pmatrix}1&3\\3&2\end{pmatrix}$。</p>
<p>做可逆线性替换 $x=Cy$，$f=y^T(C^TAC)y$。$C^TAC$ 叫与 $A$ <b>合同</b>。目标是化成只有平方项的<b>标准形</b>。</p>
<p><b>两种化法：</b></p>
<ul>
<li><b>正交变换法</b>：$Q^TAQ=\Lambda$，标准形系数就是<b>特征值</b>；几何上是“旋转坐标轴”，图形形状不变。</li>
<li><b>配方法</b>：像初中配方一样，先把含 $x_1$ 的项配成完全平方，再处理 $x_2$……；没有平方项时先令 $x_1=y_1+y_2,\ x_2=y_1-y_2$ 制造平方项。系数不是特征值，但<b>正、负项个数</b>（惯性指数）不变。</li>
</ul>
<p><b>规范形与惯性定理</b>：系数只剩 $1,-1,0$。<b>惯性定理</b>：无论做何种可逆线性替换，二次型化成的规范形唯一确定，正惯性指数 $p$ 与负惯性指数 $q$ 不变。<b>推论</b>：两个实对称矩阵<b>合同 ⇔ 正、负惯性指数分别相同</b>（例如 $2y_1^2-3y_2^2$ 与 $y_1^2-y_2^2$ 均为 $p=1,q=1$，故合同）。</p>
<p><b>正定</b>（$x\ne0$ 时 $f&gt;0$）⇔ 特征值全正 ⇔ $p=n$ ⇔ <b>各阶顺序主子式全正</b>（赫尔维茨）⇔ $A=U^TU$（$U$ 可逆）。<b>负定</b>：奇数阶主子式负、偶数阶正。</p>`,
  steps: [
    '写对称矩阵 $A$：平方项系数放对角，交叉项系数除以 2 放两边；',
    String.raw`正交变换：求特征值与正交单位特征向量，$x=Qy$，$f=\sum\lambda_iy_i^2$；`,
    String.raw`配方：按 $x_1,x_2,\dots$ 顺序配完全平方，写出 $y=Px$，所用变换是 $x=P^{-1}y$；`,
    '正定：算 1、2、3 阶顺序主子式，含参数时列不等式组取交集。'
  ],
  examples: [
    { name: '例 1 正交变换化标准形（课件 5-5 第7页）',
      problem: String.raw`用正交变换化 $f=x_1^2+x_2^2+x_3^2-4x_1x_2-4x_1x_3-4x_2x_3$ 为标准形。`,
      methods: [
        { name: '正交变换', frames: [
          { tex: String.raw`A=\begin{pmatrix}1&-2&-2\\-2&1&-2\\-2&-2&1\end{pmatrix}`, say: '$-4x_1x_2$ 平分成 $a_{12}=a_{21}=-2$。' },
          { tex: String.raw`|A-\lambda E|=-(\lambda-3)^2(\lambda+3)\Rightarrow\lambda=3,3,-3`, say: String.raw`行和都是 $-3$，把各列加到第 1 列可提出 $\lambda+3$。` },
          { tex: String.raw`\lambda=3:\ \xi_1=(1,-1,0)^T,\ \xi_2=(1,0,-1)^T\ \xrightarrow{\text{施密特}}\ \beta_2=\big(\tfrac12,\tfrac12,-1\big)^T`, say: '同一特征值的两个向量先正交化。' },
          { tex: String.raw`\lambda=-3:\ \xi_3=(1,1,1)^T`, say: '不同特征值的特征向量自动正交。' },
          { tex: String.raw`Q=\begin{pmatrix}\frac1{\sqrt2}&\frac1{\sqrt6}&\frac1{\sqrt3}\\-\frac1{\sqrt2}&\frac1{\sqrt6}&\frac1{\sqrt3}\\0&-\frac2{\sqrt6}&\frac1{\sqrt3}\end{pmatrix},\ x=Qy,\ f=3y_1^2+3y_2^2-3y_3^2`, say: '规范形 $z_1^2+z_2^2-z_3^2$，正惯性指数 2。' }
        ]}
      ]},
    { name: '例 2 配方法化规范形（习题五 32(1)）',
      problem: String.raw`用配方法化 $f=x_1^2+3x_2^2+5x_3^2+2x_1x_2-4x_1x_3$ 为规范形。`,
      methods: [
        { name: '配方', frames: [
          { tex: String.raw`f=(x_1+x_2-2x_3)^2-x_2^2-4x_3^2+4x_2x_3+3x_2^2+5x_3^2`, say: '把所有含 $x_1$ 的项配成一个完全平方：$(x_1+x_2-2x_3)^2$ 展开后多出来的项要减掉。' },
          { tex: String.raw`=(x_1+x_2-2x_3)^2+2x_2^2+4x_2x_3+x_3^2`, say: '整理剩下的 $x_2,x_3$ 项。' },
          { tex: String.raw`=(x_1+x_2-2x_3)^2+2(x_2+x_3)^2-x_3^2`, say: '再对 $x_2$ 配方：$2x_2^2+4x_2x_3=2(x_2+x_3)^2-2x_3^2$。（已用 sympy 展开验算）' },
          { tex: String.raw`y_1=x_1+x_2-2x_3,\ y_2=\sqrt2(x_2+x_3),\ y_3=x_3\Rightarrow f=y_1^2+y_2^2-y_3^2`, say: '规范形，$p=2$，不是正定。所用变换矩阵是这个 $y=Px$ 的逆 $C=P^{-1}$，$x=Cy$。' }
        ]}
      ]},
    { name: '例 3 配方法：不含平方项的二次型（课件 5-5 第11页）',
      problem: String.raw`用配方法化 $f(x_1,x_2,x_3)=4x_1x_2-2x_1x_3-2x_2x_3$ 为标准形，写出可逆变换矩阵并求正、负惯性指数。`,
      methods: [
        { name: '先造平方项再配方', frames: [
          { tex: String.raw`\begin{cases}x_1=y_1+y_2\\x_2=y_1-y_2\\x_3=y_3\end{cases},\quad C_1=\begin{pmatrix}1&1&0\\1&-1&0\\0&0&1\end{pmatrix}`, say: '没有平方项时，挑非零交叉项 $4x_1x_2$，用平方差构造平方项（$|C_1|=-2\ne0$ 可逆）。' },
          { tex: String.raw`f=4(y_1^2-y_2^2)-2(y_1+y_2)y_3-2(y_1-y_2)y_3=4y_1^2-4y_2^2-4y_1y_3`, say: '代入展开，$y_2y_3$ 项恰好抵消，已出现平方项 $4y_1^2$。' },
          { tex: String.raw`f=4\big(y_1-\tfrac12y_3\big)^2-4y_2^2-y_3^2\ \Longrightarrow\ 4z_1^2-4z_2^2-z_3^2`, say: String.raw`对 $y_1$ 配方：令 $z_1=y_1-\tfrac12y_3,\ z_2=y_2,\ z_3=y_3$，即 $y_1=z_1+\tfrac12z_3$。` },
          { tex: String.raw`X=CZ,\ C=C_1C_2=\begin{pmatrix}1&1&\tfrac12\\1&-1&\tfrac12\\0&0&1\end{pmatrix},\quad p=1,\ q=2`, say: String.raw`验算 $C^TAC=\mathrm{diag}(4,-4,-1)$ ✓。由惯性定理，正惯性指数 $p=1$、负惯性指数 $q=2$，与任意 $p=1,q=2$ 的 3 阶实对称矩阵合同。` }
        ]}
      ]}
  ],
  mnemonic: '交叉项系数要平分；正交变换系数是特征值，配方系数不是值但正负个数不变；正定看主子式，一二三阶全为正。',
  pitfalls: [
    '交叉项系数忘了除以 2。',
    '配方法写出 $y=Px$ 后把 $P$ 当成“所用变换的矩阵”（应是 $x=Cy$ 的 $C=P^{-1}$）。',
    '负定的条件写成“各阶主子式全负”（应为负正交替）。',
    '配方时 $y$ 的个数少于 $n$ 或替换不可逆。'
  ],
  quiz: [
    { q: '$f=x_1^2+x_2^2+5x_3^2+2ax_1x_2-2x_1x_3+4x_2x_3$ 正定，则 $a$ 的范围？', opts: [String.raw`$-\frac45&lt;a&lt;0$`, '$-1&lt;a&lt;1$', '$a&gt;0$', String.raw`$-\frac45&lt;a&lt;1$`], ans: 0, why: String.raw`二阶主子式 $1-a^2&gt;0$，三阶 $-a(5a+4)&gt;0$，交集 $-\frac45&lt;a&lt;0$。（习题五 33）` },
    { q: '$f=-2x_1^2-6x_2^2-4x_3^2+2x_1x_2+2x_1x_3$ 是？', opts: ['负定', '正定', '不定', '半正定'], ans: 0, why: String.raw`顺序主子式 $-2,\ 11,\ -38$，负正负交替。（习题五 34(1)）` },
    { q: String.raw`$f(x)=x^T\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}x$ 的矩阵是？`, opts: [String.raw`$\begin{pmatrix}1&3&5\\3&5&7\\5&7&9\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&6&10\\6&5&14\\10&14&9\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&4&7\\2&5&8\\3&6&9\end{pmatrix}$`], ans: 0, why: String.raw`必须对称化：$\frac{A+A^T}{2}$。（习题五 28(2)）` },
    { q: '两个同阶实对称矩阵 $A,B$ 合同的充要条件是？', opts: ['正、负惯性指数分别相同', '秩相等即可', '特征值完全相同', '行列式相等'], ans: 0, why: '由惯性定理，实对称矩阵合同 ⇔ 规范形相同 ⇔ 正、负惯性指数 $(p,q)$ 分别相同；仅秩相等是等价，特征值相同是相似。' }
  ]
}
]);
