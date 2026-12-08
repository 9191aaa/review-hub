// 第1–2章 讲解（课件 1-1 ~ 2-4）。所有数值已用 sympy 验算。
window.LESSONS = (window.LESSONS || []).concat([
{
  ch: 1, id: 'det-expand', title: '行列式按行（列）展开', src: '课件 1-1',
  idea: String.raw`
<p><b>行列式本质上是一个数。</b>二阶 $\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$ 是两个列向量围成的平行四边形的<b>有向面积</b>；三阶是平行六面体的有向体积。所以它能告诉我们：这组向量“压扁”没有（=0 就是压扁了、线性相关、矩阵不可逆）。</p>
<p><b>为什么能展开？</b>$n$ 阶行列式的每一项都恰好从每行每列各取一个元素。把含 $a_{i1}$ 的项归在一起、含 $a_{i2}$ 的项归在一起……每一组提出 $a_{ij}$ 后剩下的部分，恰好就是划掉第 $i$ 行第 $j$ 列的 $n-1$ 阶行列式再配一个符号 $(-1)^{i+j}$。于是</p>
$$D=a_{i1}A_{i1}+a_{i2}A_{i2}+\cdots+a_{in}A_{in},\qquad A_{ij}=(-1)^{i+j}M_{ij}.$$
<p>余子式 $M_{ij}$ 是“划掉后剩下的行列式”，代数余子式 $A_{ij}$ 是“带符号的余子式”。符号按棋盘：左上角 $+$，相邻交替 $\begin{smallmatrix}+&-&+\\-&+&-\\+&-&+\end{smallmatrix}$。</p>
<p><b>异乘变零：</b>第 $i$ 行元素乘<b>第 $j$ 行</b>的代数余子式（$i\ne j$）求和等于 $0$——相当于把第 $j$ 行换成第 $i$ 行，得到两行相同的行列式。</p>
<p><b>“代数余子式的组合”怎么算？</b>$x_1A_{k1}+x_2A_{k2}+\cdots$ 就等于把原行列式第 $k$ 行换成 $(x_1,x_2,\dots)$ 后的行列式——因为 $A_{kj}$ 本身与第 $k$ 行的元素无关。</p>`,
  steps: [
    '挑 0 最多的一行（或一列）展开，0 那一项直接省掉；',
    '每个非零元素 $a_{ij}$ 乘它的代数余子式 $A_{ij}=(-1)^{i+j}M_{ij}$，<b>符号别漏</b>；',
    '降到二阶后用 $ad-bc$；',
    String.raw`求 $\sum x_jA_{kj}$ 或 $\sum x_iM_{ik}$ 时：先把 $M$ 换成带符号的 $A$，再把系数替换到对应行/列上，算一个新行列式。`
  ],
  examples: [
    { name: '例 1 三阶行列式（课件 1-1 第5页）',
      problem: String.raw`计算 $D=\begin{vmatrix}2&1&-3\\-1&3&2\\3&0&1\end{vmatrix}$。`,
      methods: [
        { name: '按第 3 列展开', frames: [
          { tex: String.raw`D=\begin{vmatrix}2&1&\color{#d9480f}{-3}\\-1&3&\color{#d9480f}{2}\\3&0&\color{#d9480f}{1}\end{vmatrix}`, say: '第 3 列三个元素都不为 0，先演示“老实展开”。符号：$(1,3)$ 位是 $+$，$(2,3)$ 位是 $-$，$(3,3)$ 位是 $+$。' },
          { tex: String.raw`D=(-3)\begin{vmatrix}-1&3\\3&0\end{vmatrix}-2\begin{vmatrix}2&1\\3&0\end{vmatrix}+1\begin{vmatrix}2&1\\-1&3\end{vmatrix}`, say: String.raw`每一项 = 元素 × 符号 × 划掉该行该列剩下的二阶行列式。中间一项本来是 $2\cdot(-1)^{2+3}M_{23}$，所以前面是减号。` },
          { tex: String.raw`=(-3)(0-9)-2(0-3)+(6+1)=27+6+7=40`, say: String.raw`逐个算二阶行列式：$(-1)\cdot0-3\cdot3=-9$，$2\cdot0-1\cdot3=-3$，$2\cdot3-1\cdot(-1)=7$。` }
        ]},
        { name: '按第 2 列展开（有 0 更省事）', frames: [
          { tex: String.raw`D=\begin{vmatrix}2&\color{#d9480f}{1}&-3\\-1&\color{#d9480f}{3}&2\\3&\color{#d9480f}{0}&1\end{vmatrix}`, say: '第 2 列有一个 0，展开只剩两项。符号：$(1,2)$ 位 $-$，$(2,2)$ 位 $+$。' },
          { tex: String.raw`D=-1\cdot\begin{vmatrix}-1&2\\3&1\end{vmatrix}+3\begin{vmatrix}2&-3\\3&1\end{vmatrix}+0`, say: '第三项系数为 0，直接不写。' },
          { tex: String.raw`=-(-1-6)+3(2+9)=7+33=40`, say: '与方法一结果相同。<b>结论：展开哪一行都行，但挑 0 多的最省力。</b>' }
        ]}
      ]},
    { name: '例 2 代数余子式的组合（课件 1-1 第8页）',
      problem: String.raw`$|A|=\begin{vmatrix}1&1&0&2\\-1&-1&1&1\\2&5&-1&-1\\3&2&-2&0\end{vmatrix}$，求 $M_{12}+2M_{22}+3M_{32}+4M_{42}$。`,
      methods: [
        { name: '换列法', frames: [
          { tex: String.raw`M_{12}+2M_{22}+3M_{32}+4M_{42}=-A_{12}+2A_{22}-3A_{32}+4A_{42}`, say: '先把余子式换成代数余子式：$M_{i2}=(-1)^{i+2}A_{i2}$，$i=1,3$ 时变号。' },
          { tex: String.raw`=\begin{vmatrix}1&\color{#d9480f}{-1}&0&2\\-1&\color{#d9480f}{2}&1&1\\2&\color{#d9480f}{-3}&-1&-1\\3&\color{#d9480f}{4}&-2&0\end{vmatrix}`, say: '这正是“第 2 列按 $(-1,2,-3,4)$ 展开”的结果，所以把原行列式第 2 列换成 $(-1,2,-3,4)^T$。其他列保持不动。' },
          { tex: String.raw`=-18`, say: '再用行列式性质或展开算出 $-18$（Python 已验算）。<b>要点：组合系数换到哪一列，由下标的“列号”决定。</b>' }
        ]}
      ]}
  ],
  mnemonic: '挑零最多的行列展，符号棋盘左上正；异乘变零记心上，系数组合换一行。',
  pitfalls: [
    '忘记 $(-1)^{i+j}$：$(1,2)$、$(2,1)$、$(2,3)$ 位置是负号。',
    '把余子式 $M_{ij}$ 和代数余子式 $A_{ij}$ 混用——题目给的是 $M$ 就要先变号。',
    '“含因子 $a_{11}a_{23}$ 的项”：剩下的行 2、4 只能配剩下的列 2、4，有两种配法，每项符号看排列逆序数，不能共用一个负号。'
  ],
  quiz: [
    { q: String.raw`三阶行列式 $\begin{vmatrix}2&0&1\\1&-4&-1\\-1&8&3\end{vmatrix}$ 等于？`, opts: ['$-4$', '$4$', '$-24$', '$0$'], ans: 0, why: String.raw`按第 1 行展开：$2\begin{vmatrix}-4&-1\\8&3\end{vmatrix}+1\begin{vmatrix}1&-4\\-1&8\end{vmatrix}=2(-12+8)+(8-4)=-4$。（习题一 1(1)）` },
    { q: String.raw`四阶行列式中含因子 $a_{11}a_{23}$ 的项是？`, opts: [String.raw`$-a_{11}a_{23}a_{32}a_{44}+a_{11}a_{23}a_{34}a_{42}$`, String.raw`$a_{11}a_{23}a_{32}a_{44}-a_{11}a_{23}a_{34}a_{42}$`, String.raw`$-a_{11}a_{23}(a_{32}a_{44}-a_{11}a_{34})$`, String.raw`$a_{11}a_{23}a_{32}a_{44}$`], ans: 0, why: String.raw`列下标排列 1324 有 1 个逆序 → 负号；1342 有 2 个逆序（3>2、4>2）→ 正号。（习题一 3，你作业里第二项写成了 $a_{11}a_{34}$，行号 1 用了两次）` },
    { q: String.raw`设 $D=\begin{vmatrix}3&1&-1&2\\-5&1&3&-4\\2&0&1&-1\\1&-5&3&-3\end{vmatrix}$，$A_{31}+3A_{32}-2A_{33}+2A_{34}=$？`, opts: ['$24$', '$-24$', '$0$', '$40$'], ans: 0, why: String.raw`把第 3 行换成 $(1,3,-2,2)$ 后求行列式，得 $24$。（习题一 9）` }
  ]
},
{
  ch: 1, id: 'det-props', title: '行列式性质与 n 阶行列式', src: '课件 1-2',
  idea: String.raw`
<p><b>性质是为了“造 0”。</b>展开法在 0 多的时候最快，而性质恰好能在不改变（或可控地改变）行列式值的前提下造出 0：</p>
<ul>
<li><b>两行互换，变号</b>（面积方向反了）。推论：两行相同 ⇒ 0。</li>
<li><b>某行公因子可提出</b>：一行乘 $k$，面积乘 $k$。推论：两行成比例 ⇒ 0。</li>
<li><b>某行加上另一行的 $k$ 倍，值不变</b>（平行四边形沿一边“剪切”，面积不变）——这是造 0 的主力。</li>
<li><b>一行拆成两组数之和，可拆成两个行列式之和</b>（只能拆一行！）。</li>
<li><b>转置不变</b>：所以“对行成立的，对列也成立”。</li>
</ul>
<p>最终目标是上（下）三角形：$\det=\prod a_{ii}$。</p>
<p><b>n 阶行列式</b>没法一个个算，要看结构：</p>
<ul>
<li><b>行和（列和）相等</b>：把所有列加到第 1 列，提公因子；</li>
<li><b>爪形/箭形</b>：用对角元把第一行（列）的“爪”消掉；</li>
<li><b>两条对角线（$D_{2n}$ 型）</b>：按第 1 行展开，找到 $D_{2n}=(a_nd_n-b_nc_n)D_{2n-2}$ 这种递推；</li>
<li><b>范德蒙德</b>：$\prod_{i&gt;j}(x_i-x_j)$，相邻行做“后一行减 $x_n$ 倍前一行”。</li>
</ul>`,
  steps: [
    '先观察：行和相等？有大量 0？两条对角线？像范德蒙德？',
    '用 $r_i+kr_j$（值不变）造 0；需要换行时记得变号；',
    '化成三角形，乘对角元；或者降阶到能直接算；',
    String.raw`n 阶题写出递推式 $D_n = (\cdots)D_{n-1}$ 或 $(\cdots)D_{n-2}$，再迭代到底。`
  ],
  examples: [
    { name: '例 1 行和相等的四阶行列式（课件 1-2 第6、7页）',
      problem: String.raw`计算 $|A|=\begin{vmatrix}1&2&3&4\\4&1&2&3\\3&4&1&2\\2&3&4&1\end{vmatrix}$。`,
      methods: [
        { name: '方法一：列加到第 1 列', frames: [
          { tex: String.raw`\begin{vmatrix}1&2&3&4\\4&1&2&3\\3&4&1&2\\2&3&4&1\end{vmatrix}`, say: '每一行的和都是 $1+2+3+4=10$。这是信号：把第 2、3、4 列都加到第 1 列。' },
          { tex: String.raw`=\begin{vmatrix}\color{#d9480f}{10}&2&3&4\\\color{#d9480f}{10}&1&2&3\\\color{#d9480f}{10}&4&1&2\\\color{#d9480f}{10}&3&4&1\end{vmatrix}=10\begin{vmatrix}1&2&3&4\\1&1&2&3\\1&4&1&2\\1&3&4&1\end{vmatrix}`, say: '“一列加另一列”值不变；然后第 1 列提出公因子 10。' },
          { tex: String.raw`=10\begin{vmatrix}1&2&3&4\\0&\color{#d9480f}{-1}&-1&-1\\0&2&-2&-2\\0&1&1&-3\end{vmatrix}`, say: String.raw`$r_2-r_1,\ r_3-r_1,\ r_4-r_1$，第 1 列下方全变 0。` },
          { tex: String.raw`=10\begin{vmatrix}1&2&3&4\\0&-1&-1&-1\\0&0&\color{#d9480f}{-4}&-4\\0&0&0&\color{#d9480f}{-4}\end{vmatrix}=10\cdot1\cdot(-1)(-4)(-4)=-160`, say: String.raw`$r_3+2r_2$，$r_4+r_2$ 得上三角。对角元相乘：$10\times1\times(-1)\times(-4)\times(-4)=-160$。` }
        ]},
        { name: '方法二：逐行相减', frames: [
          { tex: String.raw`=\begin{vmatrix}1&2&3&4\\0&-7&-10&-13\\0&-2&-8&-10\\0&-1&-2&-7\end{vmatrix}`, say: String.raw`直接用第 1 行消：$r_2-4r_1,\ r_3-3r_1,\ r_4-2r_1$。` },
          { tex: String.raw`=-\begin{vmatrix}1&2&3&4\\0&\color{#d9480f}{-1}&-2&-7\\0&-2&-8&-10\\0&-7&-10&-13\end{vmatrix}`, say: String.raw`把 $-1$ 换到主元位置更好消：$r_2\leftrightarrow r_4$，<b>换行要变号</b>。` },
          { tex: String.raw`=-\begin{vmatrix}1&2&3&4\\0&-1&-2&-7\\0&0&-4&4\\0&0&4&36\end{vmatrix}=-\begin{vmatrix}1&2&3&4\\0&-1&-2&-7\\0&0&-4&4\\0&0&0&40\end{vmatrix}`, say: String.raw`$r_3-2r_2,\ r_4-7r_2$，再 $r_4+r_3$。` },
          { tex: String.raw`=-(1)(-1)(-4)(40)=-160`, say: '两种方法结果一致。方法一用到了“行和相等”的结构，计算量更小。' }
        ]}
      ]},
    { name: '例 2 两条对角线的 $D_{2n}$（习题一 8(4)）',
      problem: String.raw`$D_{2n}$ 主对角线上依次是 $a_n,\dots,a_1,d_1,\dots,d_n$，副对角线上依次是 $b_n,\dots,b_1,c_1,\dots,c_n$，其余为 0，求 $D_{2n}$。`,
      methods: [
        { name: '按第 1 行展开找递推', frames: [
          { tex: String.raw`D_{2n}=\begin{vmatrix}\color{#d9480f}{a_n}&&&&&\color{#d9480f}{b_n}\\&\ddots&&&\iddots&\\&&a_1&b_1&&\\&&c_1&d_1&&\\&\iddots&&&\ddots&\\c_n&&&&&d_n\end{vmatrix}`, say: '第 1 行只有两个非零元：左上 $a_n$、右上 $b_n$。按第 1 行展开。' },
          { tex: String.raw`D_{2n}=a_n\cdot(\text{划掉第1行第1列})+(-1)^{1+2n}b_n\cdot(\text{划掉第1行第}2n\text{列})`, say: '两个 $2n-1$ 阶子式都还剩最后一行的一个孤立元：前者剩 $d_n$（在右下角），后者剩 $c_n$（在左下角）。' },
          { tex: String.raw`=a_nd_nD_{2n-2}-b_nc_nD_{2n-2}=(a_nd_n-b_nc_n)D_{2n-2}`, say: '各再按最后一行展开一次，符号算下来恰好是 $+a_nd_n$ 与 $-b_nc_n$，剩下的正好是同结构的 $D_{2n-2}$。' },
          { tex: String.raw`D_{2n}=\prod_{k=1}^{n}(a_kd_k-b_kc_k)`, say: '递推到 $D_2=a_1d_1-b_1c_1$，连乘即得。（Python 已对 $n=2,3$ 验证）' }
        ]}
      ]}
  ],
  mnemonic: '换行变号，倍加不变；行和相等列先加；两线递推降两阶，范德蒙德差连乘。',
  pitfalls: [
    String.raw`$r_i\leftrightarrow r_j$ 后忘了添负号。`,
    String.raw`把“某行乘 $k$”当成不变：$\begin{vmatrix}\cdots\\ k\,r_i\\ \cdots\end{vmatrix}=k\,D$，提出时要乘回去。`,
    '$|kA|=k^n|A|$，不是 $k|A|$（每一行都提一个 $k$）。',
    String.raw`拆行列式一次只能拆一行；$|A+B|\neq|A|+|B|$。`
  ],
  quiz: [
    { q: String.raw`$\begin{vmatrix}-ab&ac&ae\\bd&-cd&de\\bf&cf&-ef\end{vmatrix}=$？`, opts: ['$4abcdef$', '$-4abcdef$', '$0$', '$2abcdef$'], ans: 0, why: String.raw`各行提 $a,d,f$，各列提 $b,c,e$，剩 $\begin{vmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{vmatrix}=4$。（习题一 4(3)）` },
    { q: String.raw`$\begin{vmatrix}1&2&3&4\\1&3&4&1\\1&4&1&2\\1&1&2&3\end{vmatrix}=$？`, opts: ['$16$', '$160$', '$-16$', '$0$'], ans: 0, why: String.raw`$r_i-r_1$ 后按第 1 列展开，再化三角，得 16。（习题一 4(6)）` },
    { q: String.raw`3 阶方阵 $|A|=2$，则 $|-2A|=$？`, opts: ['$-16$', '$-4$', '$16$', '$4$'], ans: 0, why: String.raw`$|-2A|=(-2)^3|A|=-8\times2=-16$。` }
  ]
},
{
  ch: 2, id: 'mat-ops', title: '矩阵运算与运算律', src: '课件 2-1、2-2',
  idea: String.raw`
<p><b>矩阵是一张数表，乘法是“行乘列”。</b>$C=AB$ 的 $(i,j)$ 元 $c_{ij}=\sum_k a_{ik}b_{kj}$：$A$ 的第 $i$ 行与 $B$ 的第 $j$ 列对应相乘再相加。所以要求 <b>$A$ 的列数 = $B$ 的行数</b>。</p>
<p><b>为什么没有交换律？</b>矩阵乘法代表“先做 $B$ 变换、再做 $A$ 变换”，换了顺序效果一般不同（先旋转再拉伸 ≠ 先拉伸再旋转），而且 $AB$ 有意义时 $BA$ 可能连尺寸都对不上。</p>
<p>由此带来的连锁反应：</p>
<ul>
<li>$(A+B)^2=A^2+AB+BA+B^2$，<b>不能</b>写成 $A^2+2AB+B^2$；</li>
<li>$AB=O$ 推不出 $A=O$ 或 $B=O$；$A^2=O$ 推不出 $A=O$；</li>
<li>$AX=AY$、$A\neq O$ 推不出 $X=Y$（不能“约掉” $A$，除非 $A$ 可逆）。</li>
</ul>
<p><b>转置：</b>$(AB)^T=B^TA^T$，顺序反过来（脱袜子原理）。对称 $A^T=A$，反对称 $A^T=-A$。</p>
<p><b>秩 1 矩阵求幂的技巧：</b>若 $A=\alpha\beta^T$（列×行），则 $A^2=\alpha(\beta^T\alpha)\beta^T=(\beta^T\alpha)A$，中间的 $\beta^T\alpha$ 是一个数！于是 $A^n=(\beta^T\alpha)^{n-1}A$。</p>`,
  steps: [
    String.raw`乘法前先写尺寸：$(m\times s)(s\times n)=m\times n$；`,
    String.raw`求 $A^n$：先算 $A^2,A^3$ 找规律，再用数学归纳法写证明；或者拆成 $\alpha\beta^T$、或 $\lambda E+N$（$N$ 幂零）；`,
    String.raw`证明对称/反对称：直接算 $(\cdot)^T$，用 $(AB)^T=B^TA^T$ 化回原式；`,
    '充要条件题：两个方向分开写“必要性/充分性”。'
  ],
  examples: [
    { name: '例 1 秩 1 矩阵求高次幂（习题二 7(2)）',
      problem: String.raw`$\alpha=(2,1,-3)^T,\ \beta=(1,2,4)^T,\ A=\alpha\beta^T$，求 $A^{100}$。`,
      methods: [
        { name: '结合律重新加括号', frames: [
          { tex: String.raw`A^{100}=(\alpha\beta^T)(\alpha\beta^T)\cdots(\alpha\beta^T)`, say: String.raw`直接算 $3\times3$ 矩阵的 100 次方不现实。观察：每两个相邻因子中间夹着 $\beta^T\alpha$。` },
          { tex: String.raw`=\alpha\,\color{#d9480f}{(\beta^T\alpha)(\beta^T\alpha)\cdots(\beta^T\alpha)}\,\beta^T`, say: String.raw`矩阵乘法满足<b>结合律</b>，可以随意加括号。中间一共 99 个 $\beta^T\alpha$。` },
          { tex: String.raw`\beta^T\alpha=1\cdot2+2\cdot1+4\cdot(-3)=-8`, say: String.raw`$\beta^T\alpha$ 是 $1\times1$，就是一个数（内积）。` },
          { tex: String.raw`A^{100}=(-8)^{99}\alpha\beta^T=-8^{99}\begin{pmatrix}2&4&8\\1&2&4\\-3&-6&-12\end{pmatrix}`, say: '数可以提到前面。注意 $(-8)^{99}=-8^{99}$。' }
        ]}
      ]},
    { name: '例 2 对称矩阵的证明（习题二 8(2)）',
      problem: String.raw`$A,B$ 都是 $n$ 阶对称矩阵，证明 $AB$ 对称的充要条件是 $AB=BA$。`,
      methods: [
        { name: '两个方向', frames: [
          { tex: String.raw`(AB)^T=B^TA^T=BA`, say: String.raw`关键一步：转置要反序，再用 $A^T=A,\ B^T=B$。下面两个方向都靠这一行。` },
          { tex: String.raw`\text{必要性：}AB\text{ 对称}\Rightarrow AB=(AB)^T=BA`, say: '已知 $AB$ 对称，即 $(AB)^T=AB$，与上式比较得 $AB=BA$。' },
          { tex: String.raw`\text{充分性：}AB=BA\Rightarrow (AB)^T=BA=AB`, say: '已知可交换，则 $(AB)^T=BA=AB$，即 $AB$ 对称。证毕。<br>你作业里这道题“必要性”写成了 $(AB)^T=AB=B^TA^T=BA$，逻辑顺序是对的，考试时把每个等号的依据标出来更稳。' }
        ]}
      ]}
  ],
  mnemonic: '行乘列，左列等右行；交换律没有，约分不能做；转置脱袜子，秩一夹个数。',
  pitfalls: [
    '$(A+B)^2$ 展开漏了 $BA$。',
    '$(AB)^T$ 写成 $A^TB^T$。',
    String.raw`$\beta^T\alpha$ 是数、$\alpha\beta^T$ 是矩阵，别搞反。`,
    '“找规律”后要用归纳法证明，只写“同理可得”会扣分。'
  ],
  quiz: [
    { q: String.raw`$A=\begin{pmatrix}1&2\\1&3\end{pmatrix},B=\begin{pmatrix}1&0\\1&2\end{pmatrix}$，下列哪个正确？`, opts: [String.raw`$AB\ne BA$，所以 $(A+B)^2\ne A^2+2AB+B^2$`, String.raw`$AB=BA$`, String.raw`$(A+B)(A-B)=A^2-B^2$`, String.raw`$AB=\begin{pmatrix}1&2\\3&8\end{pmatrix}$`], ans: 0, why: String.raw`$AB=\begin{pmatrix}3&4\\4&6\end{pmatrix}$，$BA=\begin{pmatrix}1&2\\3&8\end{pmatrix}$，不相等，所以公式都不成立。（习题二 4）` },
    { q: String.raw`$A=\begin{pmatrix}3&1\\1&-3\end{pmatrix}$，则 $A^{50}=$？`, opts: ['$10^{25}E$', '$10^{50}E$', '$10^{25}A$', '$3^{50}E$'], ans: 0, why: String.raw`$A^2=10E$，所以 $A^{50}=(10E)^{25}=10^{25}E$，$A^{51}=10^{25}A$。（习题二 7(1)）` },
    { q: String.raw`$A$ 为 3 阶方阵，下列一定成立的是？`, opts: [String.raw`$|A^T|=|A|$`, String.raw`$|A+B|=|A|+|B|$`, String.raw`$|2A|=2|A|$`, String.raw`$A^2=O\Rightarrow A=O$`], ans: 0, why: String.raw`转置不改变行列式；其余都错：$|2A|=8|A|$，$A=\begin{pmatrix}0&0\\1&0\end{pmatrix}$ 满足 $A^2=O$ 但 $A\ne O$。` }
  ]
},
{
  ch: 2, id: 'inverse', title: '逆矩阵与伴随矩阵', src: '课件 2-3',
  idea: String.raw`
<p><b>逆矩阵 = 矩阵的“倒数”。</b>$AB=E$ 时 $B=A^{-1}$。但不是每个方阵都有：$|A|=0$ 的矩阵把空间压扁了，信息丢失，无法还原。</p>
<p><b>为什么 $A^{-1}=\dfrac{1}{|A|}A^*$？</b>伴随矩阵 $A^*$ 的 $(i,j)$ 元是 $A_{ji}$（<b>注意转置</b>）。$AA^*$ 的对角元是“第 $i$ 行 × 第 $i$ 行的代数余子式”= $|A|$；非对角元是“异乘”= 0。所以 $AA^*=A^*A=|A|E$。</p>
<p><b>判定：</b>$A$ 可逆 ⇔ $|A|\neq0$ ⇔ $R(A)=n$ ⇔ 行最简形是 $E$。</p>
<p><b>运算律：</b>$(AB)^{-1}=B^{-1}A^{-1}$（反序），$(A^T)^{-1}=(A^{-1})^T$，$(kA)^{-1}=\frac1kA^{-1}$，$|A^{-1}|=\frac1{|A|}$，$|A^*|=|A|^{n-1}$。$(A+B)^{-1}$ <b>没有</b>公式。</p>
<p><b>抽象矩阵求逆：</b>由给定等式凑出 $A\cdot(\text{某矩阵})=E$。例如 $A^2-A-2E=O\Rightarrow A\cdot\frac{A-E}{2}=E$。</p>
<p><b>$A=P\Lambda P^{-1}$ 求 $A^n$：</b>$A^n=P\Lambda^nP^{-1}$，中间的 $P^{-1}P$ 全部抵消，而对角阵的 $n$ 次方只要把对角元各自 $n$ 次方。</p>`,
  steps: [
    '算 $|A|$，若为 0 则不可逆；',
    '求 9 个（或 4 个）代数余子式，<b>按列</b>摆成 $A^*$（第 $i$ 行的余子式放到第 $i$ 列）；',
    String.raw`$A^{-1}=\frac{1}{|A|}A^*$，最后验算 $AA^{-1}=E$ 的一两个元素；`,
    String.raw`解矩阵方程：$AX=B\Rightarrow X=A^{-1}B$；$XA=B\Rightarrow X=BA^{-1}$；$AXB=C\Rightarrow X=A^{-1}CB^{-1}$，<b>左右不能乱</b>。`
  ],
  examples: [
    { name: '例 1 伴随矩阵法求逆（课件 2-3 第5页）',
      problem: String.raw`$A=\begin{pmatrix}1&0&2\\2&1&-1\\3&2&1\end{pmatrix}$，求 $A^{-1}$。`,
      methods: [
        { name: '伴随矩阵法', frames: [
          { tex: String.raw`|A|=\begin{vmatrix}1&0&2\\0&1&-5\\0&2&-5\end{vmatrix}=1\cdot(-5+10)=5\neq0`, say: String.raw`$r_2-2r_1,\ r_3-3r_1$ 后按第 1 列展开。$|A|\neq0$，可逆。` },
          { tex: String.raw`\begin{aligned}&A_{11}=3,\ A_{12}=-5,\ A_{13}=1\\&A_{21}=4,\ A_{22}=-5,\ A_{23}=-2\\&A_{31}=-2,\ A_{32}=5,\ A_{33}=1\end{aligned}`, say: String.raw`逐个求代数余子式，例如 $A_{12}=-\begin{vmatrix}2&-1\\3&1\end{vmatrix}=-5$，$A_{21}=-\begin{vmatrix}0&2\\2&1\end{vmatrix}=4$。` },
          { tex: String.raw`A^*=\begin{pmatrix}\color{#d9480f}{3}&4&-2\\\color{#d9480f}{-5}&-5&5\\\color{#d9480f}{1}&-2&1\end{pmatrix}`, say: '<b>第 1 行的余子式 $A_{11},A_{12},A_{13}$ 竖着放进第 1 列。</b>这一步最容易错。' },
          { tex: String.raw`A^{-1}=\frac15A^*=\begin{pmatrix}\frac35&\frac45&-\frac25\\-1&-1&1\\\frac15&-\frac25&\frac15\end{pmatrix}`, say: String.raw`验算：$A$ 第 1 行 $(1,0,2)$ 乘 $A^{-1}$ 第 1 列 $(\frac35,-1,\frac15)^T$：$\frac35+\frac25=1$ ✓。` }
        ]}
      ]},
    { name: String.raw`例 2 由 $AP=P\Lambda$ 求 $A^n$（课件 2-3 第9页）`,
      problem: String.raw`$P=\begin{pmatrix}1&2\\1&4\end{pmatrix},\ \Lambda=\begin{pmatrix}1&0\\0&2\end{pmatrix}$，$AP=P\Lambda$，求 $A^n$。`,
      methods: [
        { name: '对角化求幂', frames: [
          { tex: String.raw`|P|=2\neq0\Rightarrow A=P\Lambda P^{-1}`, say: '$P$ 可逆，两边右乘 $P^{-1}$。' },
          { tex: String.raw`A^n=P\Lambda\color{#adb5bd}{P^{-1}P}\Lambda\color{#adb5bd}{P^{-1}P}\cdots\Lambda P^{-1}=P\Lambda^nP^{-1}`, say: '中间的 $P^{-1}P=E$ 全部消掉。' },
          { tex: String.raw`=\begin{pmatrix}1&2\\1&4\end{pmatrix}\begin{pmatrix}1&0\\0&2^n\end{pmatrix}\cdot\frac12\begin{pmatrix}4&-2\\-1&1\end{pmatrix}`, say: String.raw`$P^{-1}=\frac1{|P|}\begin{pmatrix}4&-2\\-1&1\end{pmatrix}$（二阶：主对角互换、副对角变号）。` },
          { tex: String.raw`A^n=\begin{pmatrix}2-2^n&2^n-1\\2-2^{n+1}&2^{n+1}-1\end{pmatrix}`, say: '检查 $n=0$：得到 $E$ ✓。' }
        ]}
      ]}
  ],
  mnemonic: '行列式不零才可逆，伴随按列放转置；乘积求逆要反序，左乘右乘别搞混。',
  pitfalls: [
    '$A^*$ 没转置：第 $i$ 行的代数余子式要放在第 $i$ 列。',
    '$XA=B$ 写成 $X=A^{-1}B$（应为 $BA^{-1}$）。',
    '$|A^*|=|A|^{n-1}$ 而不是 $|A|^n$；$(kA)^*=k^{n-1}A^*$。',
    String.raw`二阶逆：$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$，别把 $a,d$ 也变号。`
  ],
  quiz: [
    { q: String.raw`3 阶方阵 $|A|=\frac12$，则 $|(2A)^{-1}-5A^*|=$？`, opts: ['$-16$', '$16$', '$-2$', String.raw`$-\frac{1}{16}$`], ans: 0, why: String.raw`$A^*=|A|A^{-1}=\frac12A^{-1}$，$(2A)^{-1}=\frac12A^{-1}$，差为 $-2A^{-1}$，$|{-2A^{-1}}|=(-2)^3\cdot2=-16$。（习题二 16）` },
    { q: String.raw`$A^2-A-2E=O$，则 $(A+2E)^{-1}=$？`, opts: [String.raw`$\frac14(3E-A)$`, String.raw`$\frac12(A-E)$`, String.raw`$\frac14(A-3E)$`, '不存在'], ans: 0, why: String.raw`$(A+2E)(A-3E)=A^2-A-6E=-4E$，所以 $(A+2E)\cdot\frac{3E-A}{4}=E$。（习题二 13）` },
    { q: String.raw`$A,B$ 可逆，$(AB)^{-1}=$？`, opts: [String.raw`$B^{-1}A^{-1}$`, String.raw`$A^{-1}B^{-1}$`, String.raw`$\frac{1}{|AB|}AB$`, String.raw`$(BA)^{-1}$`], ans: 0, why: '反序：$(AB)(B^{-1}A^{-1})=AEA^{-1}=E$。' }
  ]
},
{
  ch: 2, id: 'block', title: '分块矩阵', src: '课件 2-4',
  idea: String.raw`
<p><b>分块 = 把大矩阵看成“以小矩阵为元素”的矩阵。</b>只要每块的尺寸能乘，加法、数乘、乘法的规则和普通数字一模一样（但块之间相乘仍然<b>不能交换</b>）。</p>
<p><b>分块对角阵是最重要的一类：</b>$A=\mathrm{diag}(A_1,\dots,A_s)$ 时，</p>
$$|A|=|A_1|\cdots|A_s|,\quad A^{-1}=\mathrm{diag}(A_1^{-1},\dots,A_s^{-1}),\quad A^k=\mathrm{diag}(A_1^k,\dots,A_s^k).$$
<p>所以一个大矩阵如果能拆成几个对角块，就拆成几个小问题。</p>
<p><b>副对角分块：</b>$\begin{pmatrix}O&A\\B&O\end{pmatrix}^{-1}=\begin{pmatrix}O&B^{-1}\\A^{-1}&O\end{pmatrix}$（位置交换，各自求逆）。推导方法：设逆为 $\begin{pmatrix}X_1&X_2\\X_3&X_4\end{pmatrix}$，乘出来等于 $E$，逐块解方程。</p>
<p><b>分块三角行列式：</b>$\begin{vmatrix}A&O\\C&B\end{vmatrix}=|A||B|$（$A,B$ 是方阵）。除此之外一般分块行列式<b>没有</b>公式。</p>`,
  steps: [
    '先找 0 块：把矩阵切成对角块或三角块；',
    '分块乘法：先确认每个小块尺寸相容，再按“行乘列”写块的乘积；',
    '求逆：对角块各自求逆；副对角块交换位置再求逆；一般情形设未知块列方程；',
    '求 $|A^k|$：$|A^k|=|A|^k$，用分块行列式算 $|A|$ 即可。'
  ],
  examples: [
    { name: '例 1 分块求高次幂与行列式（习题二 26）',
      problem: String.raw`$A=\begin{pmatrix}3&4&0&0\\4&-3&0&0\\0&0&2&0\\0&0&2&2\end{pmatrix}$，求 $|A^8|$ 及 $A^4$。`,
      methods: [
        { name: '分块对角', frames: [
          { tex: String.raw`A=\begin{pmatrix}\color{#d9480f}{A_1}&O\\O&\color{#1c7ed6}{A_2}\end{pmatrix},\ A_1=\begin{pmatrix}3&4\\4&-3\end{pmatrix},\ A_2=\begin{pmatrix}2&0\\2&2\end{pmatrix}`, say: '右上、左下都是零块。' },
          { tex: String.raw`|A^8|=|A|^8=(|A_1||A_2|)^8=(-25\cdot4)^8=10^{16}`, say: '$|A_1|=-9-16=-25$，$|A_2|=4$。' },
          { tex: String.raw`A_1^2=\begin{pmatrix}25&0\\0&25\end{pmatrix}=5^2E\Rightarrow A_1^4=5^4E`, say: '$A_1$ 的平方是数量矩阵，这是此题的突破口。' },
          { tex: String.raw`A_2=2E+\begin{pmatrix}0&0\\2&0\end{pmatrix}\Rightarrow A_2^4=\begin{pmatrix}2^4&0\\2^6&2^4\end{pmatrix}`, say: String.raw`$A_2^2=\begin{pmatrix}4&0\\8&4\end{pmatrix}$，$A_2^4=\begin{pmatrix}16&0\\64&16\end{pmatrix}$。` },
          { tex: String.raw`A^4=\begin{pmatrix}5^4&0&0&0\\0&5^4&0&0\\0&0&2^4&0\\0&0&2^6&2^4\end{pmatrix}`, say: '每块各自求幂，拼回去。' }
        ]}
      ]},
    { name: '例 2 副对角分块求逆（习题二 27、28(2)）',
      problem: String.raw`求 $\begin{pmatrix}0&0&\frac15\\2&1&0\\4&3&0\end{pmatrix}^{-1}$。`,
      methods: [
        { name: String.raw`套用 $\begin{pmatrix}O&A\\B&O\end{pmatrix}^{-1}$`, frames: [
          { tex: String.raw`\begin{pmatrix}O&\color{#d9480f}{A}\\\color{#1c7ed6}{B}&O\end{pmatrix},\ A=\left(\tfrac15\right),\ B=\begin{pmatrix}2&1\\4&3\end{pmatrix}`, say: String.raw`右上 $1\times1$ 块，左下 $2\times2$ 块。` },
          { tex: String.raw`\begin{pmatrix}O&A\\B&O\end{pmatrix}^{-1}=\begin{pmatrix}O&\color{#1c7ed6}{B^{-1}}\\\color{#d9480f}{A^{-1}}&O\end{pmatrix}`, say: String.raw`由习题二 27：设逆为 $\begin{pmatrix}X_1&X_2\\X_3&X_4\end{pmatrix}$，乘出来得 $AX_3=E,\ BX_2=E$，其余为 O。` },
          { tex: String.raw`A^{-1}=(5),\quad B^{-1}=\frac12\begin{pmatrix}3&-1\\-4&2\end{pmatrix}`, say: String.raw`注意 $B^{-1}$ 是 $2\times2$，放在<b>右上</b>；$A^{-1}$ 放<b>左下</b>。尺寸要对：结果仍是 $3\times3$。` },
          { tex: String.raw`=\begin{pmatrix}0&\frac32&-\frac12\\0&-2&1\\5&0&0\end{pmatrix}`, say: String.raw`验算第 3 行：$(5,0,0)$ 乘原矩阵第 1 列 $(0,2,4)^T$ 得 0，乘第 3 列 $(\frac15,0,0)^T$ 得 1 ✓。` }
        ]}
      ]}
  ],
  mnemonic: '对角分块各自算，副对角块换位再求逆；分块三角乘对角，其余行列式别乱套。',
  pitfalls: [
    '副对角求逆时 $A^{-1},B^{-1}$ 的位置放反。',
    String.raw`把 $\begin{vmatrix}O&A\\B&O\end{vmatrix}$ 当成 $|A||B|$：需要乘 $(-1)^{mn}$（$A$ 为 $m$ 阶，$B$ 为 $n$ 阶）。`,
    '分块乘法中写成 $A_{12}A_{21}$ 时顺序不能交换。'
  ],
  quiz: [
    { q: String.raw`$\begin{pmatrix}5&2&0&0\\2&1&0&0\\0&0&8&3\\0&0&5&2\end{pmatrix}^{-1}$ 的右下块是？`, opts: [String.raw`$\begin{pmatrix}2&-3\\-5&8\end{pmatrix}$`, String.raw`$\begin{pmatrix}8&-3\\-5&2\end{pmatrix}$`, String.raw`$\begin{pmatrix}2&3\\5&8\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&-2\\-2&5\end{pmatrix}$`], ans: 0, why: String.raw`$\begin{pmatrix}8&3\\5&2\end{pmatrix}$ 的行列式为 1，逆为 $\begin{pmatrix}2&-3\\-5&8\end{pmatrix}$。（习题二 28(1)）` },
    { q: String.raw`$A$ 为 $m$ 阶、$B$ 为 $n$ 阶方阵，$\begin{vmatrix}O&A\\B&O\end{vmatrix}=$？`, opts: [String.raw`$(-1)^{mn}|A||B|$`, String.raw`$|A||B|$`, String.raw`$-|A||B|$`, String.raw`$(-1)^{m+n}|A||B|$`], ans: 0, why: '把 $B$ 的每一列依次移到前面，每列要跨过 $m$ 列，共换 $mn$ 次。' },
    { q: String.raw`$A=\mathrm{diag}(A_1,A_2)$ 可逆，则 $A^{-1}=$？`, opts: [String.raw`$\mathrm{diag}(A_1^{-1},A_2^{-1})$`, String.raw`$\mathrm{diag}(A_2^{-1},A_1^{-1})$`, String.raw`$\begin{pmatrix}O&A_1^{-1}\\A_2^{-1}&O\end{pmatrix}$`, '需要另外计算'], ans: 0, why: '分块对角阵各块独立，逆就是各块的逆。' }
  ]
}
]);
