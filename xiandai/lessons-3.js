// 第3章 讲解（课件 3-1 ~ 3-3）
window.LESSONS = (window.LESSONS || []).concat([
{
  ch: 3, id: 'elem', title: '初等变换、行最简形与求逆', src: '课件 3-1',
  idea: String.raw`
<p><b>三种初等行变换</b>：$r_i\leftrightarrow r_j$；$kr_i$（$k\ne0$）；$r_i+kr_j$。它们都<b>可逆</b>，所以不丢信息——这就是解方程时“同解变形”的矩阵版本。</p>
<p><b>每做一次行变换 = 左乘一个初等矩阵</b>（列变换 = 右乘）。初等矩阵就是对 $E$ 做同样那一次变换得到的矩阵。于是 $A$ 经过一串行变换变成 $B$，就等于 $B=P_k\cdots P_1A=PA$，$P$ 可逆。</p>
<p><b>行最简形</b>：行阶梯形 + 每个非零行首元（“拐角”）为 1 + 拐角所在列其余元素全是 0。它对每个矩阵是唯一的，方程组的解直接从它读出来。</p>
<p><b>为什么 $(A,E)\to(E,A^{-1})$？</b>对 $(A,E)$ 做行变换等于整体左乘 $P$：$P(A,E)=(PA,P)$。当左半变成 $E$ 时 $PA=E$，所以 $P=A^{-1}$ 恰好出现在右半。同理 $(A,B)\to(E,A^{-1}B)$ 直接解 $AX=B$。</p>
<p><b>$XA=B$ 怎么办？</b>转置成 $A^TX^T=B^T$，对 $(A^T,B^T)$ 行变换；或者对 $\begin{pmatrix}A\\B\end{pmatrix}$ 做<b>列</b>变换。</p>`,
  steps: [
    '写增广块 $(A,E)$ 或 $(A,B)$，<b>只用行变换</b>；',
    '从左到右逐列：选主元（最好是 1，必要时换行），把主元下方消成 0；',
    '回代：把主元上方也消成 0，主元化成 1；',
    '左半成 $E$ 时右半就是答案；若左半出现全零行，说明 $A$ 不可逆。',
    '求“可逆矩阵 $P$ 使 $PA$ 为行最简形”：对 $(A,E)$ 行变换，左半成行最简形时右半就是 $P$（$P$ 不唯一）。'
  ],
  examples: [
    { name: '例 1 初等变换求逆（课件 3-1 第6页）',
      problem: String.raw`$A=\begin{pmatrix}1&1&2\\2&3&4\\3&4&5\end{pmatrix}$，求 $A^{-1}$。`,
      methods: [
        { name: '$(A,E)$ 行变换', frames: [
          { tex: String.raw`\left(\begin{array}{ccc|ccc}1&1&2&1&0&0\\2&3&4&0&1&0\\3&4&5&0&0&1\end{array}\right)`, say: '左边放 $A$，右边放 $E$。' },
          { tex: String.raw`\xrightarrow[r_3-3r_1]{r_2-2r_1}\left(\begin{array}{ccc|ccc}1&1&2&1&0&0\\\color{#d9480f}{0}&1&0&-2&1&0\\\color{#d9480f}{0}&1&-1&-3&0&1\end{array}\right)`, say: '用第 1 行的主元 1 把第 1 列下方消掉。右半跟着一起变。' },
          { tex: String.raw`\xrightarrow{r_3-r_2}\left(\begin{array}{ccc|ccc}1&1&2&1&0&0\\0&1&0&-2&1&0\\0&\color{#d9480f}{0}&-1&-1&-1&1\end{array}\right)`, say: '第 2 列下方消 0，左半已是上三角。' },
          { tex: String.raw`\xrightarrow{-r_3}\left(\begin{array}{ccc|ccc}1&1&2&1&0&0\\0&1&0&-2&1&0\\0&0&\color{#d9480f}{1}&1&1&-1\end{array}\right)`, say: '主元化成 1。' },
          { tex: String.raw`\xrightarrow[r_1-2r_3]{r_1-r_2}\left(\begin{array}{ccc|ccc}1&0&0&1&-3&2\\0&1&0&-2&1&0\\0&0&1&1&1&-1\end{array}\right)`, say: '回代，把上方消 0。左半成 $E$。' },
          { tex: String.raw`A^{-1}=\begin{pmatrix}1&-3&2\\-2&1&0\\1&1&-1\end{pmatrix}`, say: '验算 $A$ 第 1 行乘 $A^{-1}$ 第 1 列：$1-2+2=1$ ✓。' }
        ]}
      ]},
    { name: '例 2 解矩阵方程 $AX=B$（课件 3-1 第14页）',
      problem: String.raw`$A=\begin{pmatrix}2&1&-3\\1&2&-2\\-1&3&2\end{pmatrix},\ B=\begin{pmatrix}1&-1\\2&0\\-2&5\end{pmatrix}$，解 $AX=B$。`,
      methods: [
        { name: String.raw`$(A,B)\to(E,X)$`, frames: [
          { tex: String.raw`(A,B)=\left(\begin{array}{ccc|cc}2&1&-3&1&-1\\1&2&-2&2&0\\-1&3&2&-2&5\end{array}\right)`, say: String.raw`$|A|=5\neq0$，可逆。不用先求 $A^{-1}$，直接对 $(A,B)$ 行变换。` },
          { tex: String.raw`\xrightarrow{r_1\leftrightarrow r_2}\left(\begin{array}{ccc|cc}1&2&-2&2&0\\2&1&-3&1&-1\\-1&3&2&-2&5\end{array}\right)`, say: '把首元为 1 的行换上来，避免分数。' },
          { tex: String.raw`\to\left(\begin{array}{ccc|cc}1&2&-2&2&0\\0&-3&1&-3&-1\\0&5&0&0&5\end{array}\right)`, say: String.raw`$r_2-2r_1,\ r_3+r_1$。` },
          { tex: String.raw`\to\left(\begin{array}{ccc|cc}1&0&0&-4&2\\0&1&0&0&1\\0&0&1&-3&2\end{array}\right)`, say: '由第 3 行 $5x_2$ 那一行得第 2 行，再回代（细节同例 1）。' },
          { tex: String.raw`X=\begin{pmatrix}-4&2\\0&1\\-3&2\end{pmatrix}`, say: '右半就是 $X=A^{-1}B$。' }
        ]}
      ]}
  ],
  mnemonic: '左乘行、右乘列；求逆并上单位阵，只许行变不许列；左成单位右是解。',
  pitfalls: [
    '在 $(A,E)$ 里混用列变换——会把右半弄错。',
    '$XA=B$ 直接对 $(A,B)$ 做行变换（应转置或用列变换）。',
    '行最简形要求拐角上方也是 0，只化到阶梯形不算。'
  ],
  quiz: [
    { q: String.raw`对 $A$ 先交换第 1、2 行，相当于？`, opts: [String.raw`左乘 $E(1,2)$`, String.raw`右乘 $E(1,2)$`, String.raw`左乘 $E(1,2)^{-1}$ 再右乘 $E(1,2)$`, '不能用矩阵表示'], ans: 0, why: '行变换 = 左乘对应初等矩阵。' },
    { q: String.raw`$\begin{pmatrix}1&0&2&-1\\2&0&3&1\\3&0&4&3\end{pmatrix}$ 的行最简形是？`, opts: [String.raw`$\begin{pmatrix}1&0&0&5\\0&0&1&-3\\0&0&0&0\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&0&2&-1\\0&0&1&-3\\0&0&0&0\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&0&0&5\\0&1&0&-3\\0&0&0&0\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&0&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$`], ans: 0, why: '第 2 列全 0，拐角在第 1、3 列，且拐角上方也要消成 0。（习题三 1(1)）' },
    { q: String.raw`初等矩阵 $E(i,j(k))$ 的行列式等于？`, opts: ['$1$', '$k$', '$-1$', '$0$'], ans: 0, why: '倍加变换不改变行列式；$E(i,j)$ 的行列式是 $-1$，$E(i(k))$ 是 $k$。' }
  ]
},
{
  ch: 3, id: 'rank', title: '矩阵的秩', src: '课件 3-2',
  idea: String.raw`
<p><b>秩 = 矩阵里“真正有用”的行数。</b>定义是最高阶非零子式的阶数；实际计算靠一个事实：<b>初等变换不改变秩</b>。化成行阶梯形后，非零行数就是秩。</p>
<p>直观上：行阶梯形的每个非零行都提供一条“新信息”，零行是被别的行线性表示掉的冗余。</p>
<p><b>方阵：</b>$R(A)=n\Leftrightarrow|A|\ne0\Leftrightarrow A$ 可逆。</p>
<p><b>秩的性质（要会用也要会证）：</b></p>
<ul>
<li>$R(A^T)=R(A)$；$R(PAQ)=R(A)$（$P,Q$ 可逆）；</li>
<li>$\max\{R(A),R(B)\}\le R(A,B)\le R(A)+R(B)$；</li>
<li>$R(A+B)\le R(A)+R(B)$；</li>
<li>$R(AB)\le\min\{R(A),R(B)\}$；</li>
<li>$A_{m\times n}B_{n\times l}$：$R(A)+R(B)-n\le R(AB)$；特别地 $AB=O\Rightarrow R(A)+R(B)\le n$。</li>
</ul>
<p><b>秩 1 矩阵</b> ⇔ $A=\alpha\beta^T$（列 × 行）：每一行都是同一行向量的倍数。</p>`,
  steps: [
    '行变换化行阶梯形，数非零行；',
    '含参数：先把参数挪到最后几行（换行、调整顺序），避免用含参数的数做除数；',
    '对参数分情况讨论：使某一行全为 0 的参数值就是秩下降的地方；',
    String.raw`方阵含参数时，可先算 $\det$：$\det\ne0$ 时满秩，再单独代入 $\det=0$ 的那几个值。`
  ],
  examples: [
    { name: '例 1 含参数求秩（习题三 12）',
      problem: String.raw`$A=\begin{pmatrix}1&-2&3k\\-1&2k&-3\\k&-2&3\end{pmatrix}$，$k$ 为何值时 $R(A)=1,2,3$？`,
      methods: [
        { name: '行列式 + 分别代入', frames: [
          { tex: String.raw`|A|=-6(k-1)^2(k+2)`, say: String.raw`方阵先算行列式（Python 验算）。$|A|\ne0$ 即 $k\ne1$ 且 $k\ne-2$ 时 $R(A)=3$。` },
          { tex: String.raw`k=1:\ A=\begin{pmatrix}1&-2&3\\-1&2&-3\\1&-2&3\end{pmatrix}\to\begin{pmatrix}1&-2&3\\0&0&0\\0&0&0\end{pmatrix},\ R(A)=1`, say: '三行都与第 1 行成比例。' },
          { tex: String.raw`k=-2:\ A=\begin{pmatrix}1&-2&-6\\-1&-4&-3\\-2&-2&3\end{pmatrix}\to\begin{pmatrix}1&-2&-6\\0&-6&-9\\0&0&0\end{pmatrix},\ R(A)=2`, say: String.raw`$r_2+r_1,\ r_3+2r_1$ 后第 3 行等于第 2 行，再消掉。` },
          { tex: String.raw`\boxed{R=1\Leftrightarrow k=1;\ R=2\Leftrightarrow k=-2;\ R=3\Leftrightarrow k\ne1\ \text{且}\ k\ne-2}`, say: String.raw`<b>你作业里写成了“$k=0$ 时 $R=1$”和“$k\ne1$ 或 $k\ne-2$”</b>：$k=0$ 代入算一下行列式是 $-12\ne0$，满秩；“或”要改成“且”。` }
        ]},
        { name: '直接行变换', frames: [
          { tex: String.raw`A\xrightarrow[r_3-kr_1]{r_2+r_1}\begin{pmatrix}1&-2&3k\\0&2k-2&3k-3\\0&2k-2&3-3k^2\end{pmatrix}`, say: '第 1 列消 0。' },
          { tex: String.raw`\xrightarrow{r_3-r_2}\begin{pmatrix}1&-2&3k\\0&2(k-1)&3(k-1)\\0&0&-3(k-1)(k+2)\end{pmatrix}`, say: '$3-3k^2-(3k-3)=-3(k^2+k-2)=-3(k-1)(k+2)$。' },
          { tex: String.raw`k=1\text{：后两行全零}\Rightarrow R=1;\quad k=-2\text{：只有第3行为零}\Rightarrow R=2`, say: '与方法一一致。这种方法同时把“哪一行先变 0”看得很清楚。' }
        ]}
      ]},
    { name: '例 2 秩不等式的应用（课件 3-2 第13页）',
      problem: String.raw`$A^2=E$，证明 $R(A+E)+R(A-E)=n$。`,
      methods: [
        { name: '两边夹', frames: [
          { tex: String.raw`(A+E)(A-E)=A^2-E=O`, say: '先找乘积为零的关系（$A$ 与 $E$ 可交换，所以能这样展开）。' },
          { tex: String.raw`R(A+E)+R(A-E)\le n+R\big((A+E)(A-E)\big)=n`, say: String.raw`用 $R(A)+R(B)\le n+R(AB)$，得 “$\le n$”。` },
          { tex: String.raw`R(A+E)+R(A-E)=R(A+E)+R(E-A)\ge R\big((A+E)+(E-A)\big)=R(2E)=n`, say: String.raw`$R(-B)=R(B)$，再用 $R(X)+R(Y)\ge R(X+Y)$，得 “$\ge n$”。` },
          { tex: String.raw`\therefore R(A+E)+R(A-E)=n`, say: String.raw`夹逼。同类题：$A^2=A\Rightarrow R(A)+R(A-E)=n$（习题四 29）。` }
        ]}
      ]}
  ],
  mnemonic: '变换不改秩，阶梯数行数；乘积秩变小，相加秩不超；AB 为零秩和不过 n。',
  pitfalls: [
    String.raw`含参数时用含参数的式子做除数（如 $\frac{1}{k-1}r_2$），漏掉 $k=1$ 的情形。`,
    '结论写“或”还是“且”：$R=3$ 需要两个条件同时满足。',
    '列变换也不改变秩，求秩时可以混用；但解方程时不能用列变换。'
  ],
  quiz: [
    { q: String.raw`$A=\begin{pmatrix}3&1&0&2\\1&-1&2&-1\\1&3&-4&4\end{pmatrix}$，$R(A)=$？`, opts: ['2', '3', '1', '4'], ans: 0, why: '$r_1-3r_2$ 与 $r_3-r_2$ 后两行成比例。（习题三 10(1)）' },
    { q: String.raw`$A_{m\times n}B_{n\times l}=O$，则一定有？`, opts: [String.raw`$R(A)+R(B)\le n$`, String.raw`$A=O$ 或 $B=O$`, String.raw`$R(A)=R(B)$`, String.raw`$R(A)+R(B)\le m$`], ans: 0, why: String.raw`$R(A)+R(B)\le n+R(AB)=n$。` },
    { q: String.raw`秩为 $r$ 的矩阵中？`, opts: ['可能有等于 0 的 $r$ 阶子式', '所有 $r$ 阶子式都不为 0', '没有等于 0 的 $r-1$ 阶子式', '所有 $r+1$ 阶子式可能不为 0'], ans: 0, why: '只要求“存在”一个非零的 $r$ 阶子式，其他 $r$ 阶、$r-1$ 阶子式都可能为 0。（习题三 7）' }
  ]
},
{
  ch: 3, id: 'linsys', title: '线性方程组的解', src: '课件 3-3',
  idea: String.raw`
<p><b>判别定理</b>（$A$ 是 $m\times n$，未知数 $n$ 个）：</p>
<ul>
<li>$R(A)&lt;R(A,b)$：<b>无解</b>（行最简形里出现 $0=1$）；</li>
<li>$R(A)=R(A,b)=n$：<b>唯一解</b>；</li>
<li>$R(A)=R(A,b)&lt;n$：<b>无穷多解</b>，自由未知量有 $n-R(A)$ 个。</li>
</ul>
<p><b>为什么？</b>行最简形里每个非零行对应一个“拐角未知数”，它能被其他未知数表示；没有拐角的未知数可以随便取（自由未知量）。如果增广列也出现了拐角，那一行就是 $0=$ 非零数，矛盾。</p>
<p><b>齐次方程 $Ax=0$</b> 一定有零解；有非零解 ⇔ $R(A)&lt;n$；方阵时 ⇔ $|A|=0$。</p>
<p><b>克拉默法则</b>：方阵且 $|A|\ne0$ 时 $x_j=\dfrac{D_j}{D}$，$D_j$ 是把 $b$ 换到第 $j$ 列的行列式。理论上重要，计算上只适合低阶或含参数判断。</p>
<p><b>含参数方程组的套路</b>：系数矩阵是方阵时先算 $|A|$，$|A|\ne0$ 唯一解；再把使 $|A|=0$ 的参数逐个代入增广矩阵比较秩。</p>`,
  steps: [
    '写增广矩阵 $(A,b)$，只做行变换化行最简形；',
    '比较 $R(A)$ 与 $R(A,b)$，判断解的情况；',
    String.raw`拐角对应的未知数留在左边，其余未知数移到右边作自由未知量，令其为 $c_1,c_2,\dots$；`,
    String.raw`写成向量形式：$x=c_1\xi_1+\cdots+c_{n-r}\xi_{n-r}+\eta^*$，并注明 $c_i\in\mathbb R$。`
  ],
  examples: [
    { name: '例 1 含参数的非齐次方程组（课件 3-3 第9页）',
      problem: String.raw`$a$ 为何值时方程组 $\begin{cases}x_1+x_2-x_3=1\\2x_1+(a+2)x_2-5x_3=3\\-3ax_2+(a+6)x_3=-3\end{cases}$ 无解、有唯一解、有无穷多解？有解时求解。`,
      methods: [
        { name: '先算系数行列式', frames: [
          { tex: String.raw`|A|=\begin{vmatrix}1&1&-1\\2&a+2&-5\\0&-3a&a+6\end{vmatrix}=a(a-3)`, say: '方阵，先算行列式（已验算）。' },
          { tex: String.raw`a\ne0,\ a\ne3:\ \text{唯一解}\ x=\Big(\frac{a-1}{a},\ \frac1a,\ 0\Big)^T`, say: String.raw`克拉默法则或直接消元都可以得到；代回第 3 个方程：$-3a\cdot\frac1a+0=-3$ ✓。` },
          { tex: String.raw`a=0:\ (A,b)\to\begin{pmatrix}1&1&-1&1\\0&0&-3&1\\0&0&0&\color{#d9480f}{-1}\end{pmatrix}\Rightarrow R(A)=2&lt;R(A,b)=3`, say: '出现 $0=-1$，<b>无解</b>。' },
          { tex: String.raw`a=3:\ (A,b)\to\begin{pmatrix}1&0&0&\frac23\\0&1&-1&\frac13\\0&0&0&0\end{pmatrix}\Rightarrow R=2&lt;3`, say: '无穷多解。拐角是 $x_1,x_2$，$x_3$ 自由。' },
          { tex: String.raw`x=c\begin{pmatrix}0\\1\\1\end{pmatrix}+\begin{pmatrix}\frac23\\\frac13\\0\end{pmatrix},\ c\in\mathbb R`, say: String.raw`令 $x_3=c$，则 $x_1=\frac23,\ x_2=\frac13+c$。` }
        ]}
      ]},
    { name: '例 2 五元方程组求通解（课件 3-3 第7页 / 4-5）',
      problem: String.raw`解 $\begin{cases}x_1+x_2+x_3+x_4+x_5=1\\3x_1+2x_2+x_3+x_4-3x_5=0\\x_2+2x_3+2x_4+6x_5=3\\5x_1+4x_2+3x_3+3x_4-x_5=2\end{cases}$`,
      methods: [
        { name: '化行最简形', frames: [
          { tex: String.raw`(A,b)\to\begin{pmatrix}1&0&-1&-1&-5&-2\\0&1&2&2&6&3\\0&0&0&0&0&0\\0&0&0&0&0&0\end{pmatrix}`, say: '$R(A)=R(A,b)=2&lt;5$，有无穷多解，自由未知量 $5-2=3$ 个。' },
          { tex: String.raw`\begin{cases}x_1=-2+x_3+x_4+5x_5\\x_2=3-2x_3-2x_4-6x_5\end{cases}`, say: '拐角在第 1、2 列，所以 $x_1,x_2$ 用 $x_3,x_4,x_5$ 表示。<b>移项要变号</b>。' },
          { tex: String.raw`x=c_1\begin{pmatrix}1\\-2\\1\\0\\0\end{pmatrix}+c_2\begin{pmatrix}1\\-2\\0\\1\\0\end{pmatrix}+c_3\begin{pmatrix}5\\-6\\0\\0\\1\end{pmatrix}+\begin{pmatrix}-2\\3\\0\\0\\0\end{pmatrix}`, say: '令 $x_3=c_1,x_4=c_2,x_5=c_3$。前三个向量是导出组的基础解系，最后一个是特解。' }
        ]}
      ]}
  ],
  mnemonic: '增广化最简，秩来判有无；相等等 n 唯一解，小于 n 自由取；拐角留左边，移项要变号。',
  pitfalls: [
    '从行最简形读解时，把 $-1$ 系数移到右边忘了变号。',
    String.raw`含参数时只讨论 $|A|\ne0$，忘了把 $|A|=0$ 的每个参数值单独代入。`,
    String.raw`通解漏写“$c_i\in\mathbb R$”。`,
    '齐次方程组“只有零解”和“有非零解”的条件弄反。'
  ],
  quiz: [
    { q: String.raw`$\begin{cases}\lambda x_1+x_2+x_3=1\\x_1+\lambda x_2+x_3=\lambda\\x_1+x_2+\lambda x_3=\lambda^2\end{cases}$ 当 $\lambda=-2$ 时？`, opts: ['无解', '唯一解', '无穷多解', '只有零解'], ans: 0, why: String.raw`$|A|=(\lambda-1)^2(\lambda+2)$。$\lambda=-2$ 时 $R(A)=2$，$R(A,b)=3$，无解；$\lambda=1$ 时无穷多解。（习题三 18）` },
    { q: String.raw`$A$ 为 $4\times5$ 矩阵，$Ax=0$？`, opts: ['一定有非零解', '只有零解', '可能无解', '解唯一'], ans: 0, why: String.raw`$R(A)\le4&lt;5$，自由未知量至少 1 个。` },
    { q: String.raw`$Ax=b$ 中 $R(A)=R(A,b)=3$，未知数 5 个，通解中任意常数有几个？`, opts: ['2', '3', '5', '0'], ans: 0, why: '$n-R=5-3=2$。' }
  ]
}
]);
