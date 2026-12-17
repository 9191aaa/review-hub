/* ============================================================
 * 厦门大学《C语言程序设计》历年期末真题 & 官方样卷扩充题库
 * 来源：
 *   1. 2023 厦大期末考试 A 卷（22-23(02)）+ 修订版参考答案
 *   2. 2022 厦大期末考试 A 卷（21-22(02)）+ 官方参考答案
 *   3. 2021 厦大期末考试 A 卷（20-21(02)）+ 官方答案与评分标准
 *   4. 厦大《C语言程序设计》官方期末样卷 + 官方参考答案
 * 导出：
 *   window.C_PAST_DRILLS  (87 题：10 判断 + 40 单选 + 30 读程序写输出 + 7 代码改错)
 *   window.C_PAST_BLANKS  (6 题：真题程序填空 + 真题改错核心填空)
 * ============================================================ */
(function () {
  'use strict';

  function escHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function cb(code) {
    return '<pre class="codebox"><code>' + escHtml(code) + '</code></pre>';
  }

  window.C_PAST_DRILLS = [
    /* ==========================================================
     * 一、2023 厦大期末考试 A 卷（24 题：15 单选 + 7 读输出 + 2 改错）
     * ========================================================== */
    {
      id: 'y23_01', ch: 'ch1', type: '单选', src: '2023厦大期末A卷 · 选择1',
      q: '以下关于 C 语言的说法<b>不正确</b>的是（ ）。',
      opts: [
        '在 C 程序中，当一条语句太长时，可以在合适的地方换行',
        'C 程序运行过程中，可以动态改变变量的类型',
        'C 程序的三种基本结构是顺序结构、选择结构和循环结构',
        '在 C 程序中，定义变量时必须指定其类型'
      ],
      ans: 1,
      hint: 'C 是静态强类型语言，编译期就确定了变量的数据类型。',
      sol: '<b>选 B。</b>C 语言是静态类型语言，变量一旦定义，其类型在编译期即固定，运行期间不能动态改变类型。'
    },
    {
      id: 'y23_02', ch: 'ch1', type: '单选', src: '2023厦大期末A卷 · 选择2',
      q: '下面哪一个<b>不是</b> C 语言中的关键字（ ）。',
      opts: ['<code>main</code>', '<code>sizeof</code>', '<code>break</code>', '<code>void</code>'],
      ans: 0,
      hint: '想想哪个是函数名而不是保留关键字。',
      sol: '<b>选 A。</b><code>main</code> 是约定的程序入口函数名（用户标识符），不是 C 语言关键字；<code>sizeof</code>、<code>break</code>、<code>void</code> 都是关键字。'
    },
    {
      id: 'y23_03', ch: 'ch1', type: '单选', src: '2023厦大期末A卷 · 选择3',
      q: '以下<b>不能</b>作为 C 语言标识符的是（ ）。',
      opts: ['<code>_Line1</code>', '<code>a_b</code>', '<code>a2b</code>', '<code>2ab</code>'],
      ans: 3,
      hint: '标识符只能由字母、数字、下划线组成，且首字符不能是数字。',
      sol: '<b>选 D。</b><code>2ab</code> 以数字开头，违反 C 语言标识符命名规则。'
    },
    {
      id: 'y23_04', ch: 'ch1', type: '单选', src: '2023厦大期末A卷 · 选择4',
      q: '若变量均已定义并赋值，则以下语句<b>正确</b>的是（ ）。',
      opts: ['<code>a = b % 1.0;</code>', '<code>1 = a;</code>', '<code>a = b == 1;</code>', '<code>a &gt; b = 1;</code>'],
      ans: 2,
      hint: '看 <code>%</code> 要求整型、赋值号左边必须是可修改左值，以及 <code>==</code> 与 <code>=</code> 的优先级。',
      sol: '<b>选 C。</b><code>==</code> 优先级高于 <code>=</code>，故 <code>a = (b == 1);</code> 合法。A 错（<code>%</code> 不能用于浮点 <code>1.0</code>）；B/D 错（赋值号左侧不能是常量或关系表达式）。'
    },
    {
      id: 'y23_05', ch: 'ch1', type: '单选', src: '2023厦大期末A卷 · 选择5',
      q: '若 <code>a = 0, b = 3, c = 3</code>，则以下表达式的值为<b>假</b>的是（ ）。',
      opts: ['<code>b = a</code>', '<code>!a &amp;&amp; b == c</code>', '<code>!a</code>', '<code>a || c / 3</code>'],
      ans: 0,
      hint: '赋值表达式 <code>b = a</code> 的值等于赋完后的 <code>b</code>！',
      sol: '<b>选 A。</b><code>b = a</code> 把 <code>0</code> 赋给 <code>b</code>，整个赋值表达式的值为 <code>0</code>（假）。B 中 <code>!0 &amp;&amp; (3==3)</code> 为 1；C 中 <code>!0</code> 为 1；D 中 <code>0 || 1</code> 为 1。'
    },
    {
      id: 'y23_06', ch: 'ch1', type: '单选', src: '2023厦大期末A卷 · 选择6',
      q: '下列语句的输出结果是（ ）。' + cb('printf("%.2f", 10 / 3);'),
      opts: ['<code>3.33</code>', '<code>3.00</code>', '<code>0.00</code>', '语法错误，无法编译'],
      ans: 2,
      hint: '先看 <code>10 / 3</code> 的类型是 <code>int</code>，再看 <code>%f</code> 期望什么类型！',
      sol: '<b>选 C（官方标准答案 <code>0.00</code>）。</b><code>10 / 3</code> 是整型 <code>3</code>，但格式串写成了 <code>%.2f</code>（期望 <code>double</code>），格式与实参类型不匹配属于未定义行为；在经典 x86/MinGW/教材考题环境下，浮点参数区读到全 0，输出 <code>0.00</code>。正确写法应为 <code>printf("%.2f", 10.0 / 3);</code> 或 <code>(double)10 / 3</code>。'
    },
    {
      id: 'y23_07', ch: 'ch1', type: '单选', src: '2023厦大期末A卷 · 选择7',
      q: '当输入为 <code>3</code> 时，以下程序段的输出结果是（ ）。' + cb('int input, output = 0;\nscanf("%d", &input);\nif (input > 10)\n    if (input > 100)\n        output = 3;\nelse if (input > 5)\n    output = 2;\nelse\n    output = 1;\nprintf("%d", output);'),
      opts: ['<code>3</code>', '<code>2</code>', '<code>1</code>', '<code>0</code>'],
      ans: 3,
      hint: '悬空 else 陷阱！不要被缩进骗了，<code>else</code> 永远与最近的未配对 <code>if</code> 匹配。',
      sol: '<b>选 D。</b>C 语言不靠缩进决定层级：后面的 <code>else if</code> 和 <code>else</code> 全部配对到内层 <code>if (input &gt; 100)</code>！当输入 <code>3</code> 时，外层 <code>if (input &gt; 10)</code> 直接为假，整块跳过，<code>output</code> 保持初值 <b><code>0</code></b>。'
    },
    {
      id: 'y23_08', ch: 'ch1', type: '单选', src: '2023厦大期末A卷 · 选择8',
      q: '以下程序段的输出结果是（ ）。' + cb('switch (2)\n{\n    case 1: printf("one");\n    case 2: printf("two");\n    case 3: printf("three");\n    default: printf("four");\n}'),
      opts: ['<code>two</code>', '<code>two three</code>', '<code>two three four</code>（实际无空格 <code>twothreefour</code>）', '没有 break，编译错误'],
      ans: 2,
      hint: '<code>switch</code> 的每个分支都没有 <code>break</code>，会一路穿透到底！',
      sol: '<b>选 C。</b>从 <code>case 2</code> 进入后因没有 <code>break</code>，依次穿透执行 <code>case 2</code>、<code>case 3</code> 和 <code>default</code>（注：原卷选项 C 写作 <code>two three four</code>，实际 <code>printf</code> 串内无空格，但题意考查贯穿现象，官方答案选 C）。'
    },
    {
      id: 'y23_09', ch: 'ch2', type: '单选', src: '2023厦大期末A卷 · 选择9',
      q: '如果希望函数中某个变量在程序的整个运行周期内只维持一个副本，应该使用下面哪一个存储类别修饰符（ ）。',
      opts: ['<code>static</code>', '<code>auto</code>', '<code>register</code>', '<code>global</code>'],
      ans: 0,
      hint: '静态局部变量存放在静态存储区，函数退出后不销毁。',
      sol: '<b>选 A。</b><code>static</code> 局部变量的生存期贯穿整个程序运行周期，只在首次执行时初始化一次，下次调用保留上次结果。'
    },
    {
      id: 'y23_10', ch: 'ch2', type: '单选', src: '2023厦大期末A卷 · 选择10',
      q: '有如下的函数定义，假设 <code>a</code> 和 <code>b</code> 是两个非负的整型变量，则 <code>find(a, find(a, b))</code> 将返回（ ）。' + cb('int find(int x, int y)\n{\n    return ((x < y) ? 0 : (x - y));\n}'),
      opts: ['<code>a</code> 和 <code>b</code> 两者的最大值', '<code>a</code> 和 <code>b</code> 两者的最小值', '<code>a</code> 和 <code>b</code> 的差值', '<code>b</code> 和 <code>a</code> 的差值'],
      ans: 1,
      hint: '分两种情况代入：设 <code>a=5, b=2</code> 和 <code>a=2, b=5</code> 试算！',
      sol: '<b>选 B。</b>① 若 <code>a &gt;= b</code>：<code>find(a,b) = a-b</code>，再算 <code>find(a, a-b) = a - (a-b) = b</code>（较小值）；② 若 <code>a &lt; b</code>：<code>find(a,b) = 0</code>，再算 <code>find(a, 0) = a - 0 = a</code>（较小值）。两种情况都返回 <code>min(a, b)</code>！'
    },
    {
      id: 'y23_11', ch: 'ch5', type: '单选', src: '2023厦大期末A卷 · 选择11',
      q: '关于指针，下列说法<b>正确</b>的是（ ）。',
      opts: ['可以作为一个参数传递给函数', '可以作为一个函数的返回值', '可以在函数里改变其值', '以上都对'],
      ans: 3,
      hint: '想想 <code>strcpy(char *dst, const char *src)</code> 的参数与返回值类型。',
      sol: '<b>选 D。</b>指针本质上是存放地址的变量：既可作函数形参、也可作返回值（注意不要返回普通局部变量的地址），也可在函数体内修改指针变量自身或解引用修改目标。'
    },
    {
      id: 'y23_12', ch: 'ch5', type: '单选', src: '2023厦大期末A卷 · 选择12',
      q: '假设一个 <code>int</code> 型变量占用 4 个字节。在下述程序段中，如果数组所在内存首地址为十进制值 <code>1000</code>，则程序段的运行结果为（ ）。' + cb('int arr[] = {1, 2, 3, 4, 5};\nprintf("%u, %u, %u", &arr + 1, &arr[2], arr + 3);'),
      opts: ['<code>1004, 1008, 1012</code>', '<code>1020, 1008, 1012</code>', '<code>1020, 1004, 1008</code>', '<code>1000, 1004, 1008</code>'],
      ans: 1,
      hint: '重难点区分 <code>&amp;arr + 1</code>（跨整个数组 5 个 int）与 <code>arr + 1</code>（跨 1 个 int）！',
      sol: '<b>选 B。</b><code>&amp;arr</code> 类型是 <code>int (*)[5]</code>（指向整个数组），<code>&amp;arr + 1</code> 跨越 <code>5 × 4 = 20</code> 字节，得 <b><code>1020</code></b>；<code>&amp;arr[2] = 1000 + 2×4 = 1008</code>；<code>arr + 3 = 1000 + 3×4 = 1012</code>。'
    },
    {
      id: 'y23_13', ch: 'ch3', type: '单选', src: '2023厦大期末A卷 · 选择13',
      q: '以下<b>不能</b>正确赋值的是（ ）。',
      opts: ['<code>char s[20] = "test";</code>', '<code>char *s; s = "test";</code>', '<code>char s[10]; s = "test";</code>', '<code>char s[4] = {\'t\',\'e\',\'s\',\'t\'};</code>'],
      ans: 2,
      hint: '数组名是地址常量，定义之后能否直接用 <code>=</code> 赋字符串？',
      sol: '<b>选 C。</b>数组只能在定义时初始化，定义后数组名 <code>s</code> 是常量地址，不能写 <code>s = "test";</code>，必须用 <code>strcpy(s, "test");</code>。B 中 <code>s</code> 是指针变量，可以重新指向字符串常量。'
    },
    {
      id: 'y23_14', ch: 'ch5', type: '单选', src: '2023厦大期末A卷 · 选择14',
      q: '有如下语句：<code>int a[10] = {1,2,3,4,5,6,7,8,9,10}, *p = a;</code> 则数值为 <code>9</code> 的表达式是（ ）。',
      opts: ['<code>*p + 9</code>', '<code>*(p + 9)</code>', '<code>*p += 8</code>', '<code>p + 8</code>'],
      ans: 2,
      hint: '<code>*p</code> 初始为 <code>a[0] = 1</code>，逐个算值！注意 <code>a[8]</code> 才是 9，<code>a[9]</code> 是 10。',
      sol: '<b>选 C。</b><code>*p</code> 是 <code>a[0] = 1</code>，<code>*p += 8</code> 把 <code>a[0]</code> 改为 <code>1 + 8 = 9</code>，表达式值为 <b>9</b>。A 得 10；B 是 <code>a[9] = 10</code>；D 是地址 <code>&amp;a[8]</code>。'
    },
    {
      id: 'y23_15', ch: 'ch4', type: '单选', src: '2023厦大期末A卷 · 选择15',
      q: '以下程序段的输出结果是（ ）。' + cb('#include <stdio.h>\nstruct course {\n    int courseno;\n    char coursename[25];\n};\nint main() {\n    struct course c[] = {\n        {102, "C"},\n        {103, "C++"},\n        {104, "Java"}\n    };\n    printf("%d ", c[1].courseno);\n    printf("%s", (*(c + 2)).coursename);\n    return 0;\n}'),
      opts: ['<code>102 C</code>', '<code>103 C++</code>', '<code>103 Java</code>', '<code>104 Java</code>'],
      ans: 2,
      hint: '下标从 0 开始：<code>c[1]</code> 是第 2 个元素，<code>*(c+2)</code> 等价 <code>c[2]</code>。',
      sol: '<b>选 C。</b><code>c[1].courseno</code> 是 <code>103</code>，<code>(*(c + 2)).coursename</code> 即 <code>c[2].coursename</code> 为 <code>"Java"</code>，输出 <b><code>103 Java</code></b>。'
    },
    {
      id: 'y23_16', ch: 'ch5', type: '读程序写输出', src: '2023厦大期末A卷 · 填空1',
      q: '执行语句 <code>char s[3] = "abcde", *p; p = s;</code> 则 <code>*(p + 2)</code> 的值是？',
      hint: '数组长度只有 3，装入前 3 个字符 <code>\'a\', \'b\', \'c\'</code>。',
      sol: '<b>答案：<code>\'c\'</code>（或 <code>c</code>）</b>。<br><code>s[0]=\'a\', s[1]=\'b\', s[2]=\'c\'</code>（长度 3 截断多余字符与 <code>\'\\0\'</code>），故 <code>*(p+2)</code> 即 <code>s[2]</code> 为字符 <code>\'c\'</code>。'
    },
    {
      id: 'y23_17', ch: 'ch1', type: '读程序写输出', src: '2023厦大期末A卷 · 填空2',
      q: '下面两个程序，当输入为 <code>abcd?</code> 时，它们的执行结果分别是？' + cb('// 程序 1\nint main() {\n    char c;\n    c = getchar();\n    while (c != \'?\') {\n        putchar(c);\n        c = getchar();\n    }\n}\n\n// 程序 2\nint main() {\n    while (putchar(getchar()) != \'?\');\n}'),
      hint: '比较“先判断再输出”与“先输出再判断返回值”的差别！',
      sol: '<b>程序 1 输出：<code>abcd</code> ｜ 程序 2 输出：<code>abcd?</code></b>。<br>程序 1 读到 <code>\'?\'</code> 时先判定 <code>while</code> 条件为假直接结束，不输出问号；程序 2 先执行 <code>putchar(getchar())</code> 把 <code>\'?\'</code> 输出出来，<code>putchar</code> 返回刚输出的字符 <code>\'?\'</code> 再判等才结束循环。'
    },
    {
      id: 'y23_18', ch: 'ch2', type: '读程序写输出', src: '2023厦大期末A卷 · 填空3',
      q: '写出以下递归程序的运行结果：' + cb('#include <stdio.h>\nvoid fun(int k) {\n    if (k > 0) fun(k - 1);\n    printf(" %d", k);\n}\nint main() {\n    int w = 5;\n    fun(w);\n    printf("*");\n}'),
      hint: '<code>printf</code> 写在递归调用 <code>fun(k-1)</code> 的<b>后面</b>，属于回溯时输出！',
      sol: '<b>答案：<code> 0 1 2 3 4 5*</code></b>（前面有 1 个前导空格，或写作 <code>0 1 2 3 4 5*</code>）。<br>递推顺序 <code>fun(5)→fun(4)→…→fun(0)</code>；回溯阶段从最深层 <code>k=0</code> 依次打印 <code>0 1 2 3 4 5</code>，最后 <code>main</code> 打印 <code>*</code>。'
    },
    {
      id: 'y23_19', ch: 'ch5', type: '读程序写输出', src: '2023厦大期末A卷 · 填空5',
      q: '写出以下程序的运行结果：' + cb('#include <stdio.h>\nvoid cc(int x, int y, int m, int *n) {\n    m = x + y;\n    *n = x - y;\n}\nint main() {\n    int a = 6, b = 0, c = 1, d = 5;\n    cc(a, b, c, &d);\n    printf("%d,%d\\n", c, d);\n    return 0;\n}'),
      hint: '<code>c</code> 是值传递，<code>&amp;d</code> 是传地址！',
      sol: '<b>答案：<code>1,6</code></b>。<br>形参 <code>m</code> 是值传递，改 <code>m</code> 不影响实参 <code>c</code>（仍为 <code>1</code>）；形参 <code>n</code> 指向 <code>d</code>，<code>*n = 6 - 0 = 6</code> 改写了 <code>d</code>。'
    },
    {
      id: 'y23_20', ch: 'ch1', type: '读程序写输出', src: '2023厦大期末A卷 · 填空6',
      q: '写出以下程序的运行结果（高频易错 <code>switch</code> 穿透）：' + cb('#include <stdio.h>\nint main() {\n    int p[7] = {11, 13, 15, 17, 18, 20, 23}, i = 0, k = 0;\n    for (; p[i] % 2; ) {\n        switch (p[i] % 5) {\n            case 1: k += p[i++]; break;\n            case 3: k += p[i];\n            default: i++;\n        }\n    }\n    printf("%d,%d", i, k);\n}'),
      hint: '盯紧 <code>case 3</code> 末尾<b>没有 break</b>，会顺着执行 <code>default: i++;</code>！',
      sol: '<b>答案：<code>4,24</code></b>。<br>逐步追踪：<br>• <code>i=0</code>：<code>p[0]=11</code>(奇)，<code>11%5=1</code> → <code>case 1</code>：<code>k=11, i=1</code>，<code>break</code>；<br>• <code>i=1</code>：<code>p[1]=13</code>(奇)，<code>13%5=3</code> → <code>case 3</code>：<code>k=11+13=24</code>，无 break 穿透到 <code>default</code>：<code>i=2</code>；<br>• <code>i=2</code>：<code>p[2]=15</code>(奇)，<code>15%5=0</code> → <code>default</code>：<code>i=3</code>；<br>• <code>i=3</code>：<code>p[3]=17</code>(奇)，<code>17%5=2</code> → <code>default</code>：<code>i=4</code>；<br>• <code>i=4</code>：<code>p[4]=18</code>(偶)，<code>p[4]%2==0</code> 退出循环！输出 <code>4,24</code>。'
    },
    {
      id: 'y23_21', ch: 'ch4', type: '读程序写输出', src: '2023厦大期末A卷 · 填空7',
      q: '写出以下程序的运行结果：' + cb('#include <stdio.h>\nstruct abc { int a, b, c; };\nint main() {\n    struct abc s[2] = {{1, 2, 3}, {4, 5, 6}};\n    int t;\n    t = s[0].a + s[1].b;\n    printf("%d \\n", t);\n}'),
      hint: '分别找到 <code>s[0].a</code> 和 <code>s[1].b</code>。',
      sol: '<b>答案：<code>6</code></b>。<br><code>s[0].a = 1</code>，<code>s[1].b = 5</code>，故 <code>t = 1 + 5 = 6</code>。'
    },
    {
      id: 'y23_22', ch: 'ch4', type: '读程序写输出', src: '2023厦大期末A卷 · 填空8',
      q: '写出以下程序的运行结果：' + cb('#include <stdio.h>\nstruct STU {\n    char num[10];\n    float score[3];\n};\nint main() {\n    struct STU s[3] = {\n        {"20021", 90, 95, 85},\n        {"20022", 95, 80, 75},\n        {"20023", 100, 95, 90}\n    }, *p = s;\n    int i;\n    float sum = 0;\n    for (i = 0; i < 3; i++)\n        sum = sum + p->score[i];\n    printf("%6.2f\\n", sum);\n}'),
      hint: '<code>p</code> 指向 <code>s[0]</code> 且循环中未移动，累加的是 <code>s[0]</code> 的三门成绩！',
      sol: '<b>答案：<code>270.00</code></b>。<br><code>p = s</code> 指向第 0 个学生 <code>"20021"</code>，<code>90 + 95 + 85 = 270</code>，按 <code>%6.2f</code> 输出为 <code>270.00</code>（共 6 列）。'
    },
    {
      id: 'y23_23', ch: 'ch2', type: '代码改错', src: '2023厦大期末A卷 · 改错1 (5处)',
      q: '【5 处错误】输入正整数 <code>n</code> 和字符 <code>x</code>（分两行输入，如 <code>3\\na</code>），调用 <code>draw(n, x)</code> 输出倒直角三角形（<code>aaa</code> / <code> bb</code> / <code>  c</code>）。请找出下面程序中的 <b>5 处错误</b>并改正：' + cb(' 1 #include <stdio.h>\n 2\n 3 int main()\n 4 {\n 5     char x;\n 6     int n;\n 7     scanf("%d", n);\n 8     scanf("%c", x);\n 9     draw(n, x);\n10     return 0;\n11 }\n12\n13 void draw(int n, char x)\n14 {\n15     int i, j;\n16     for (i = 1; i <= n; i++)\n17     {\n18         for (j = 1; j <= n; j++)\n19             putchar(\' \');\n20         for (j = 1; j <= n + 1 - i; j++)\n21             putchar(x);\n22         putchar(\'\\n\');\n23     }\n24 }'),
      hint: '逐行查：① 函数先调用后定义；② scanf 取地址与吃换行符；③ 每行前导空格数；④ 每行字母递增。',
      sol: '<b>5 处错误与官方标准改正：</b><br>1. <b>第 2 行</b>：缺少函数声明 → 增加 <code>void draw(int n, char x);</code><br>2. <b>第 7 行</b>：<code>scanf("%d", n);</code> 缺 <code>&amp;</code> 且未吸收回车 → 改为 <code>scanf("%d\\n", &amp;n);</code>（或 <code>scanf("%d", &amp;n); getchar();</code>）<br>3. <b>第 8 行</b>：<code>scanf("%c", x);</code> 缺 <code>&amp;</code> → 改为 <code>scanf("%c", &amp;x);</code><br>4. <b>第 18 行</b>：第 <code>i</code> 行前导空格应为 <code>i-1</code> 个 → <code>for (j = 1; j &lt;= i - 1; j++)</code><br>5. <b>第 21 行</b>：字母按行递变 → <code>putchar(x + i - 1);</code>'
    },
    {
      id: 'y23_24', ch: 'ch5', type: '代码改错', src: '2023厦大期末A卷 · 改错2 (5处)',
      q: '【5 处错误】<code>code(char *x, int k)</code> 把 <code>x</code> 指向的字母向后加密 <code>k</code> 位（超 <code>\'Z\'/\'z\'</code> 回绕，如 <code>k=4</code> 时 <code>\'W\'→\'A\'</code>），主函数读入一行字母与空格并加密输出。请找出 <b>5 处错误</b>：' + cb(' 1 #include <stdio.h>\n 2 char code(char *x, int k)\n 3 {\n 4     x = x + k;\n 5     if ((x > \'Z\' && x < \'Z\' + k) || x > \'z\')\n 6         x = x - 26;\n 7     return x;\n 8 }\n 9 int main()\n10 {\n11     char c;\n12     c = getchar();\n13     while (c != \'\\n\') {\n14         if (c == \' \')\n15             putchar(c);\n16         else\n17             putchar(code(c, 4));\n18         c = getchar();\n19     }\n20     return 0;\n21 }'),
      hint: '全题核心考 <code>char *x</code> 是指针：读/改字符值必须解引用 <code>*x</code>，传参必须传地址 <code>&amp;c</code>！',
      sol: '<b>5 处错误与官方标准改正：</b><br>1. <b>第 4 行</b>：<code>x = x + k;</code> 改为 <code>*x = *x + k;</code><br>2. <b>第 5 行</b>：<code>if ((x &gt; \'Z\' &amp;&amp; x &lt; \'Z\' + k) || x &gt; \'z\')</code> 改为 <code>if ((*x &gt; \'Z\' &amp;&amp; *x &lt; \'Z\' + k) || *x &gt; \'z\')</code>（注：严格讲 <code>\'Z\'+4</code> 当 <code>*x==\'Z\'+4</code> 时需 <code>&lt;=</code>，原卷答案按 <code>*x</code> 解引用给分）<br>3. <b>第 6 行</b>：<code>x = x - 26;</code> 改为 <code>*x = *x - 26;</code><br>4. <b>第 7 行</b>：<code>return x;</code> 改为 <code>return *x;</code><br>5. <b>第 17 行</b>：<code>putchar(code(c, 4));</code> 改为 <code>putchar(code(&amp;c, 4));</code>'
    },

    /* ==========================================================
     * 二、2022 厦大期末考试 A 卷（25 题：15 单选 + 8 读输出 + 2 改错）
     * ========================================================== */
    {
      id: 'y22_01', ch: 'ch1', type: '单选', src: '2022厦大期末A卷 · 选择1',
      q: '下面哪一个<b>不是</b> C 语言中的运算符（ ）。',
      opts: ['<code>pow</code>', '<code>sizeof</code>', '<code>&amp;&amp;</code>', '<code>!</code>'],
      ans: 0,
      hint: '<code>pow</code> 来自 <code>&lt;math.h&gt;</code>，它是库函数不是运算符！',
      sol: '<b>选 A。</b><code>pow</code> 是数学库函数；<code>sizeof</code>、<code>&amp;&amp;</code>、<code>!</code> 都是 C 语言内置运算符。'
    },
    {
      id: 'y22_02', ch: 'ch1', type: '单选', src: '2022厦大期末A卷 · 选择2',
      q: '有如下语句：<code>char w; int x; float y;</code> 则表达式 <code>w * x + y</code> 值的数据类型为（ ）。',
      opts: ['<code>float</code>', '<code>char</code>', '<code>int</code>', '<code>double</code>'],
      ans: 3,
      hint: '注意传统谭浩强/高校教材规则：旧 K&amp;R 体系下 <code>float</code> 参与算术运算会先自动提升为 <code>double</code>（官方答案选 D）！',
      sol: '<b>选 D（2022 厦大官方答案）。</b>在高校 C 教材（如谭浩强版）的必考规则中：<code>char</code>→<code>int</code>，<code>float</code> 参与运算统一先转为 <code>double</code> 再算，因此结果记为 <code>double</code>。（注：现代 ISO C99 中 <code>int + float</code> 类型为 <code>float</code>，但厦大期末选择题请务必记住传统考纲选 <b>double</b>！）'
    },
    {
      id: 'y22_03', ch: 'ch3', type: '单选', src: '2022厦大期末A卷 · 选择3',
      q: '在 C 语言里，字符常量 <code>\'c\'</code> 和字符串 <code>"c"</code> 两者（ ）。',
      opts: ['不同', '类型相同', '所占内存大小相同', '存储内容相同'],
      ans: 0,
      hint: '<code>\'c\'</code> 占 1 字节存字符本身；<code>"c"</code> 占 2 字节（含 <code>\'\\0\'</code>）。',
      sol: '<b>选 A。</b><code>\'c\'</code> 是单个字符（存 ASCII 码），<code>"c"</code> 是包含 <code>\'c\'</code> 和 <code>\'\\0\'</code> 的字符数组，两者类型、大小、存储内容均不同。'
    },
    {
      id: 'y22_04', ch: 'ch3', type: '单选', src: '2022厦大期末A卷 · 选择4',
      q: '以下语句中，引用数组 <code>a</code> 中的元素时，哪一种方式<b>一定错误</b>（ ）。',
      opts: ['<code>a[\'c\']</code>', '<code>a[100]</code>', '<code>a["c"]</code>', '<code>a[100 + \'c\']</code>'],
      ans: 2,
      hint: '字符常量 <code>\'c\'</code> 是整型 ASCII 值 99，但字符串 <code>"c"</code> 是指针地址！',
      sol: '<b>选 C。</b>数组下标必须是整型表达式，<code>"c"</code> 是 <code>char*</code> 指针，不能作下标，必报编译错误。'
    },
    {
      id: 'y22_05', ch: 'ch1', type: '单选', src: '2022厦大期末A卷 · 选择5',
      q: '判断一个字符型变量 <code>c</code> 中是否为表示 <code>0–9</code> 的数字字符，正确的表达式是（ ）。',
      opts: ['<code>0 &lt;= c &lt;= 9</code>', '<code>\'0\' &lt;= c &lt;= \'9\'</code>', '<code>c &gt;= 0 &amp;&amp; c &lt;= 9</code>', '<code>c &gt;= \'0\' &amp;&amp; c &lt;= \'9\'</code>'],
      ans: 3,
      hint: '必须用单引号字符 <code>\'0\'</code> 与 <code>\'9\'</code>，并用 <code>&amp;&amp;</code> 连接两段不等式。',
      sol: '<b>选 D。</b>数字字符必须带单引号比较（<code>\'0\'</code> 的 ASCII 为 48 而非 0），且不能连写不等式。（注：2022 原卷 PDF 印刷时把选项 D 误印成了 <code>\'0\' &gt;= c &amp;&amp; c &lt;= \'9\'</code>，标准答案仍为 D，此处已勘误为正确写法 <code>c &gt;= \'0\' &amp;&amp; c &lt;= \'9\'</code>。）'
    },
    {
      id: 'y22_06', ch: 'ch3', type: '单选', src: '2022厦大期末A卷 · 选择6',
      q: '下面各语句中，<b>不能</b>正确进行字符串赋值操作的语句是（ ）。',
      opts: ['<code>char *str = "student";</code>', '<code>char str[10]; str = "teacher";</code>', '<code>char str[10]; scanf("%s", str);</code>', '<code>char str[] = "teacher";</code>'],
      ans: 1,
      hint: '高频年年考！数组名不能作为赋值号左值。',
      sol: '<b>选 B。</b><code>str</code> 是数组名（地址常量），定义后再写 <code>str = "teacher";</code> 编译报错，必须用 <code>strcpy(str, "teacher");</code>。'
    },
    {
      id: 'y22_07', ch: 'ch1', type: '单选', src: '2022厦大期末A卷 · 选择7',
      q: '下列程序段的输出结果为（ ）。' + cb('for (i = 3; i <= 15; i += 3) {\n    printf("%d ", i++);\n    ++i;\n}'),
      opts: ['<code>3 8 13</code>', '<code>3 6 9 12</code>', '<code>3 7 11</code>', '<code>3 7 11 15</code>'],
      ans: 0,
      hint: '每轮循环体把 <code>i</code> 加了 2，加上步长 <code>i += 3</code>，每轮总共加 5！',
      sol: '<b>选 A。</b>第 1 轮：打印 <code>3</code>，<code>i++</code> 变 4，<code>++i</code> 变 5，<code>i+=3</code> 变 8；第 2 轮：打印 <code>8</code>，变 9→10→13；第 3 轮：打印 <code>13</code>，变 14→15→18（超 15 退出）。输出 <b><code>3 8 13</code></b>。'
    },
    {
      id: 'y22_08', ch: 'ch1', type: '单选', src: '2022厦大期末A卷 · 选择8',
      q: '阅读以下程序段，回答哪个选项下<b>一定</b>会输出 <code>"No"</code>（ ）。' + cb('if (a > b)\n    if (b > c > d)\n        printf("happy");\n    else\n        printf("No");'),
      opts: ['<code>a &lt;= b</code> 且 <code>b &lt;= c</code>', '<code>a &lt;= b</code>', '<code>a &gt; b</code> 且 <code>d &gt;= 1</code>', '<code>a &gt; b</code> 且 <code>b &lt;= c &lt;= d</code>'],
      ans: 2,
      hint: '<code>else</code> 配内层 <code>if</code>；且 <code>b &gt; c</code> 的结果只可能是 <code>0</code> 或 <code>1</code>！',
      sol: '<b>选 C。</b>要输出 <code>"No"</code>，需外层 <code>a &gt; b</code> 为真且内层 <code>(b &gt; c) &gt; d</code> 为假。因为关系运算 <code>b &gt; c</code> 的值只能是 <code>0</code> 或 <code>1</code>，只要 <code>d &gt;= 1</code>，<code>(b &gt; c) &gt; d</code> 必然为 <code>0</code>（假），必进 <code>else</code> 打印 <code>"No"</code>！'
    },
    {
      id: 'y22_09', ch: 'ch1', type: '单选', src: '2022厦大期末A卷 · 选择9',
      q: '以下叙述 C 程序的说法<b>不正确</b>的是（ ）。',
      opts: [
        'C 语言程序总是从 <code>main</code> 函数开始执行',
        '字符型、整型和单精度浮点型可以用 2 进制的方式存储，而双精度型必须用 16 进制存储',
        'C 程序的三种基本结构是顺序结构、选择结构和循环结构',
        '在 C 程序中，<code>%</code> 是只能用于整数运算的运算符'
      ],
      ans: 1,
      hint: '计算机内存中所有数据类型底层都是二进制补码或 IEEE 754 二进制浮点存储！',
      sol: '<b>选 B。</b>计算机底层所有数据（含 <code>double</code>）一律以<b>二进制</b>方式存储，不存在“必须用 16 进制存储”。'
    },
    {
      id: 'y22_10', ch: 'ch4', type: '单选', src: '2022厦大期末A卷 · 选择10',
      q: '关于结构体类型的定义，下面说法<b>正确</b>的是（ ）。',
      opts: [
        '结构体类型中的成员必须是不同类型数据',
        '结构体类型的成员必须至少有一个指针类型',
        '在定义结构体类型时，C 语言会为其分配内存空间',
        '结构体类型只有在定义后才能使用'
      ],
      ans: 3,
      hint: '区分“定义结构体类型（模板，不占内存）”与“定义结构体变量（分配内存）”。',
      sol: '<b>选 D。</b>A 错（成员可同类型）；B 错（可不含指针）；C 错（声明结构体类型不分配内存，定义变量时才分配）；D 正确。'
    },
    {
      id: 'y22_11', ch: 'ch1', type: '单选', src: '2022厦大期末A卷 · 选择11',
      q: '以下程序段的输出结果为（ ）。' + cb('float x = 0.4999;\nprintf("%.2f", (float)(int)x);'),
      opts: ['<code>0.00</code>', '<code>0.50</code>', '<code>1.00</code>', '<code>0.40</code>'],
      ans: 0,
      hint: '强转 <code>(int)</code> 直接截断小数部分，绝不四舍五入！',
      sol: '<b>选 A。</b><code>(int)0.4999</code> 截断为 <code>0</code>，再转 <code>float</code> 得 <code>0.0</code>，按 <code>%.2f</code> 输出 <b><code>0.00</code></b>。'
    },
    {
      id: 'y22_12', ch: 'ch5', type: '单选', src: '2022厦大期末A卷 · 选择12',
      q: '以下程序的输出结果是（ ）。' + cb('#include <stdio.h>\nvoid test(int x, int y, int cp, int *dp) {\n    cp = x + y;\n    *dp = x - y;\n}\nint main() {\n    int a = 6, b = 3, c = 4, d = 5;\n    test(a, b, c, &d);\n    printf("%d,%d\\n", c, d);\n    return 0;\n}'),
      opts: ['<code>4,5</code>', '<code>9,3</code>', '<code>4,3</code>', '语法错误，不能运行'],
      ans: 2,
      hint: '与 2023 年填空第 5 题几乎原题复现！值传递不改实参，指针传址改实参。',
      sol: '<b>选 C。</b><code>c</code> 值传递保持 <code>4</code>；<code>*dp = 6 - 3 = 3</code> 修改了 <code>d</code>，输出 <b><code>4,3</code></b>。'
    },
    {
      id: 'y22_13', ch: 'ch5', type: '单选', src: '2022厦大期末A卷 · 选择13',
      q: '以下程序的输出结果是（ ）。' + cb('#include <stdio.h>\nint main() {\n    int a[3][2] = {1, 3, 5, 7, 9, 11};\n    int b[2][3] = {1, 3, 5, 7, 9, 11};\n    int *pa, *pb;\n    pa = &a[0][0];\n    pb = &b[0][0];\n    printf("%d\\n", (*(pa + 2)) * (*(pb + 2)));\n    return 0;\n}'),
      opts: ['<code>9</code>', '<code>15</code>', '<code>25</code>', '<code>35</code>'],
      ans: 2,
      hint: '二维数组在内存中都是按行连续存放！<code>pa+2</code> 和 <code>pb+2</code> 都指向第 3 个 int（下标偏移 2）。',
      sol: '<b>选 C。</b>内存中两个数组连续存放的都是 <code>1, 3, 5, 7, 9, 11</code>，因此 <code>*(pa+2) == 5</code>，<code>*(pb+2) == 5</code>，乘积为 <code>5 * 5 = 25</code>。'
    },
    {
      id: 'y22_14', ch: 'ch2', type: '单选', src: '2022厦大期末A卷 · 选择14',
      q: '以下程序的运行结果是（ ）。' + cb('#include <stdio.h>\nint test(int y) {\n    static int x;\n    x = x - y;\n    return x;\n}\nint main() {\n    int i, x = 5;\n    for (i = 0; i < 3; i++) {\n        x = test(x);\n        printf("%d ", x);\n    }\n    return 0;\n}'),
      opts: ['<code>-5 5 -5</code>', '<code>-5 0 0</code>', '<code>-5 0 -5</code>', '不确定'],
      ans: 1,
      hint: '<code>static int x;</code> 默认初值为 <code>0</code>，且每次调用都会记住上次的值！',
      sol: '<b>选 B。</b>追踪 3 次调用（设静态变量为 <code>sx</code>，初值 0）：<br>• <code>i=0</code>：传 <code>y=5</code> → <code>sx = 0 - 5 = -5</code>，返回 <code>-5</code>，<code>main</code> 中 <code>x = -5</code>，打印 <code>-5</code>；<br>• <code>i=1</code>：传 <code>y=-5</code> → <code>sx = -5 - (-5) = 0</code>，返回 <code>0</code>，打印 <code>0</code>；<br>• <code>i=2</code>：传 <code>y=0</code> → <code>sx = 0 - 0 = 0</code>，返回 <code>0</code>，打印 <code>0</code>。'
    },
    {
      id: 'y22_15', ch: 'ch5', type: '单选', src: '2022厦大期末A卷 · 选择15',
      q: '已有语句：<code>char s[10] = "Program"; char *p = "Program";</code> 则以下语句中<b>正确</b>的是（ ）。',
      opts: ['<code>*p = \'l\';</code>', '<code>*s = \'l\';</code>', '<code>scanf("%s", p);</code>', '<code>s++;</code>'],
      ans: 1,
      hint: '<code>s</code> 是可写字符数组（但数组名不能自增），<code>p</code> 指向只读字符串常量区！',
      sol: '<b>选 B。</b><code>s</code> 存于栈上可修改，<code>*s = \'l\'</code> 把 <code>s[0]</code> 改为 <code>\'l\'</code> 完全合法。A/C 企图改写只读字符串常量区会崩溃；D 错在数组名 <code>s</code> 是常量不能 <code>s++</code>。'
    },
    {
      id: 'y22_16', ch: 'ch1', type: '读程序写输出', src: '2022厦大期末A卷 · 填空1',
      q: '写出以下程序段的输出结果：' + cb('char a = \'a\', z = \'Z\';\nint i = \'D\' - \'b\';\nputchar(a + i);\nputchar(z - i);'),
      hint: '用 ASCII 码差值算：<code>\'a\'=97, \'b\'=98, \'D\'=68, \'Z\'=90</code>，或者直接看字母偏移！',
      sol: '<b>答案：<code>Cx</code></b>。<br><code>i = \'D\' - \'b\' = 68 - 98 = -30</code>；<br><code>a + i = 97 - 30 = 67 = \'C\'</code>（巧算：<code>\'a\'+\'D\'-\'b\' = \'D\'-1 = \'C\'</code>）；<br><code>z - i = 90 - (-30) = 120 = \'x\'</code>（巧算：<code>\'Z\'-\'D\'+\'b\' = 22+\'b\' = \'x\'</code>）。'
    },
    {
      id: 'y22_17', ch: 'ch1', type: '读程序写输出', src: '2022厦大期末A卷 · 填空2',
      q: '以下程序段执行后 <code>k</code> 的值为？' + cb('int k = 0, i, j;\nfor (i = 0; i < 5; i++)\n    k = k + 1;\nfor (j = 0; j < 3; j++)\n    k = k + 1;'),
      hint: '注意两个 <code>for</code> 是<b>并列</b>关系，不是嵌套！',
      sol: '<b>答案：<code>8</code></b>。<br>两个独立循环分别加 5 次和 3 次，<code>k = 5 + 3 = 8</code>（别误算成嵌套的 15！）。'
    },
    {
      id: 'y22_18', ch: 'ch1', type: '读程序写输出', src: '2022厦大期末A卷 · 填空3',
      q: '【大坑题】假设程序段的输入为 <code>60,24&lt;回车&gt;</code>，下列程序段的输出结果是？' + cb('int a, b, temp = 1, r = 1;\nscanf("%d,%d", &a, &b);\nif (a < b)\n    temp = a;\n    a = b;\n    b = temp;\nwhile (r != 0)\n    r = a % b;\n    a = b;\n    b = r;\nprintf("%d", a);'),
      hint: '千万看清 <code>if</code> 和 <code>while</code> 后面<b>都没有花括号 <code>{}</code></b>！',
      sol: '<b>答案：<code>1</code></b>。<br>① 输入 <code>a=60, b=24</code>，<code>a&lt;b</code> 为假，不执行 <code>temp=a</code>（<code>temp</code> 仍为 <code>1</code>）；<br>② 下面两句不在 <code>if</code> 内，无条件执行：<code>a = 24, b = 1</code>；<br>③ <code>while</code> 只管 <code>r = a % b;</code> 一句，算一次 <code>r = 24 % 1 = 0</code> 立即退出；<br>④ 最后无条件执行 <code>a = b (=1); b = r (=0);</code>，打印 <b><code>1</code></b>！'
    },
    {
      id: 'y22_19', ch: 'ch2', type: '读程序写输出', src: '2022厦大期末A卷 · 填空4',
      q: '写出下列程序的输出结果：' + cb('#include <stdio.h>\nvoid swap(int x, int y) {\n    int t;\n    t = x; x = y; y = t;\n    printf("%d %d ", x, y);\n}\nint main() {\n    int a = 3, b = 4;\n    swap(a, b);\n    printf("%d %d\\n", a, b);\n    return 0;\n}'),
      hint: '值传递版 <code>swap</code> 只交换形参 <code>x, y</code>，不影响 <code>main</code> 中的 <code>a, b</code>。',
      sol: '<b>答案：<code>4 3 3 4</code></b>。<br><code>swap</code> 内先打印交换后的 <code>4 3 </code>，返回 <code>main</code> 后 <code>a, b</code> 未变，再打印 <code>3 4</code>。'
    },
    {
      id: 'y22_20', ch: 'ch5', type: '读程序写输出', src: '2022厦大期末A卷 · 填空5',
      q: '写出下列程序段的输出结果：' + cb('char s[] = "1234", *p;\nfor (p = s + 3; p > s; p--) {\n    printf("%s,", p);\n}'),
      hint: '注意终止条件是 <code>p &gt; s</code>（不含 <code>p == s</code>），且 <code>%s</code> 从指针位置一直打印到 <code>\'\\0\'</code>！',
      sol: '<b>答案：<code>4,34,234,</code></b>。<br>• <code>p = s+3</code> → 打印 <code>4,</code>；<br>• <code>p = s+2</code> → 打印 <code>34,</code>；<br>• <code>p = s+1</code> → 打印 <code>234,</code>；<br>• <code>p = s</code> 不满足 <code>p &gt; s</code> 退出，故不打印 <code>1234,</code>。'
    },
    {
      id: 'y22_21', ch: 'ch5', type: '读程序写输出', src: '2022厦大期末A卷 · 填空6',
      q: '写出下列程序的输出结果：' + cb('#include <stdio.h>\nvoid fun(char *a, char *b) {\n    a = b;\n    (*a)++;\n}\nint main() {\n    char c1 = \'A\', c2 = \'a\', *p1, *p2;\n    p1 = &c1; p2 = &c2;\n    fun(p1, p2);\n    printf("%c%c\\n", c1, c2);\n    return 0;\n}'),
      hint: '<code>a = b</code> 让形参 <code>a</code> 也指向了 <code>c2</code>，随后 <code>(*a)++</code> 修改的是谁？',
      sol: '<b>答案：<code>Ab</code></b>。<br>执行 <code>a = b</code> 后，形参 <code>a</code> 指向了 <code>c2</code>（不再指 <code>c1</code>），接着 <code>(*a)++</code> 将 <code>c2</code> 从 <code>\'a\'</code> 改为 <code>\'b\'</code>，而 <code>c1</code> 始终是 <code>\'A\'</code>。'
    },
    {
      id: 'y22_22', ch: 'ch1', type: '读程序写输出', src: '2022厦大期末A卷 · 填空7',
      q: '写出下列程序段的输出结果：' + cb('char *s = "12134211";\nint v[4] = {0, 0, 0, 0};\nint k, i;\nfor (k = 0; s[k]; k++) {\n    switch (s[k]) {\n        case \'1\': i = 0;\n        case \'2\': i = 1;\n        case \'3\': i = 2;\n        case \'4\': i = 3;\n    }\n    v[i]++;\n}\nfor (k = 0; k < 4; k++) printf("%d", v[k]);'),
      hint: '<code>switch</code> 里全部没写 <code>break</code>！每次进 <code>switch</code> 最后 <code>i</code> 都变成多少？',
      sol: '<b>答案：<code>0008</code></b>。<br>因为 <code>case \'1\'~\'4\'</code> 均无 <code>break</code>，不论 <code>s[k]</code> 是几，最终都会穿透到 <code>case \'4\': i = 3;</code>，字符串共 8 个字符全加在 <code>v[3]</code> 上，输出 <b><code>0008</code></b>！'
    },
    {
      id: 'y22_23', ch: 'ch2', type: '读程序写输出', src: '2022厦大期末A卷 · 填空8',
      q: '写出下列程序的输出结果：' + cb('#include <stdio.h>\nint func(int a, int b) {\n    static int m = 0, i = 2;\n    i += m + 1;\n    m = i + a + b;\n    return m;\n}\nint main() {\n    int k = 4, m = 1, p;\n    p = func(k, m); printf("%d, ", p);\n    p = func(k, m); printf("%d\\n", p);\n    return 0;\n}'),
      hint: '<code>func</code> 内的 <code>m</code> 与 <code>i</code> 都是 <code>static</code> 局部静态变量，与 <code>main</code> 中的 <code>m</code> 互不干扰。',
      sol: '<b>答案：<code>8, 17</code></b>。<br>• 第 1 次调用：<code>i = 2 + (0 + 1) = 3</code>，<code>m = 3 + 4 + 1 = 8</code>；<br>• 第 2 次调用：<code>i = 3 + (8 + 1) = 12</code>，<code>m = 12 + 4 + 1 = 17</code>。'
    },
    {
      id: 'y22_24', ch: 'ch2', type: '代码改错', src: '2022厦大期末A卷 · 改错1 (4处)',
      q: '【4 处错误】函数 <code>fun(int n)</code> 求分数序列 <code>2/1, 3/2, 5/3, 8/5, 13/8, …</code> 前 <code>n</code> 项之和（<code>n=5</code> 应输出 <code>8.391667</code>）。请找出下面程序中的 <b>4 处错误</b>：' + cb(' 1 #include <stdio.h>\n 2 int fun(int n)\n 3 {\n 4     int a = 2, b = 1, c, k = 1;\n 5     double s;\n 6     while (k++ < n)\n 7     {\n 8         s += a / b;\n 9         c = a; a += b; b = c;\n10     }\n11     return s;\n12 }\n13 int main()\n14 {\n15     int n;\n16     scanf("%d", &n);\n17     printf("%f\\n", fun(n));\n18     return 0;\n19 }'),
      hint: '检查：① 返回值类型；② 累加器初值；③ 循环次数（n 项还是 n-1 项）；④ 整数除法截断！',
      sol: '<b>4 处错误与官方标准改正：</b><br>1. <b>第 2 行</b>：<code>int fun(int n)</code> 改为 <code>double fun(int n)</code>（返回小数）<br>2. <b>第 5 行</b>：<code>double s;</code> 改为 <code>double s = 0;</code>（累加器必须初始化为 0）<br>3. <b>第 6 行</b>：<code>while (k++ &lt; n)</code> 只循环了 <code>n-1</code> 次 → 改为 <code>while (k++ &lt;= n)</code><br>4. <b>第 8 行</b>：<code>s += a / b;</code> 整型相除丢小数 → 改为 <code>s += (double)a / b;</code>（或 <code>1.0 * a / b</code>）'
    },
    {
      id: 'y22_25', ch: 'ch5', type: '代码改错', src: '2022厦大期末A卷 · 改错2 (6处)',
      q: '【6 处错误】统计 <code>substr</code> 在 <code>str</code>（长度 ≤80，<b>可能含空白符</b>）中出现的次数（如 <code>"ab45 utab yi@abayuiab"</code> 中 <code>"ab"</code> 出现 4 次）。请找出下面程序中的 <b>6 处错误</b>：' + cb(' 1 #include <stdio.h>\n 2 int main()\n 3 {\n 4     char *str, *substr;\n 5     int i, j, k = 0, num = 0;\n 6     printf("Input a string:");\n 7     scanf("%s", str);\n 8     printf("Input a substring:");\n 9     scanf("%s", substr);\n10     for (i = 0; *(str + i); i++)\n11         for (j = i; *(substr + k) = *(str + j); j++, k++)\n12             if (*(substr + k + 1) = \'\\0\')\n13                 { num++; break; k = 0; }\n14     printf("%d\\n", num);\n15     return 0;\n16 }'),
      hint: '检查：① 野指针无内存；② 含空格字符串不能用 <code>scanf("%s")</code>；③ 两处 <code>=</code> 误写为赋值；④ <code>break</code> 后的语句执行不到！',
      sol: '<b>6 处错误与官方标准改正：</b><br>1. <b>第 4 行</b>：野指针无存储空间 → 改为 <code>char str[81], substr[81];</code>（或定义数组再让指针指向）<br>2. <b>第 7 行</b>：<code>scanf("%s", str);</code> 遇空格截断 → 改为 <code>gets(str);</code>（现代 C99 推荐 <code>fgets</code> 去换行）<br>3. <b>第 9 行</b>：<code>scanf("%s", substr);</code> → 改为 <code>gets(substr);</code><br>4. <b>第 11 行</b>：<code>*(substr + k) = *(str + j)</code> → 改为 <code>*(substr + k) == *(str + j)</code>（且实际工程中每轮外循环前也宜重置 <code>k = 0</code>）<br>5. <b>第 12 行</b>：<code>if (*(substr + k + 1) = \'\\0\')</code> → 改为 <code>if (*(substr + k + 1) == \'\\0\')</code><br>6. <b>第 13 行</b>：<code>{ num++; break; k = 0; }</code> 中 <code>k = 0</code> 在 <code>break</code> 后永远执行不到 → 改为 <code>{ num++; k = 0; break; }</code>'
    },

    /* ==========================================================
     * 三、2021 厦大期末考试 A 卷（27 题：10 判断 + 10 单选 + 5 读输出 + 2 改错）
     * ========================================================== */
    {
      id: 'y21_01', ch: 'ch1', type: '判断', src: '2021厦大期末A卷 · 判断1',
      q: 'C 程序的源文件不能直接执行，需进行编译连接后得到可执行文件。',
      opts: ['正确', '错误'], ans: 0,
      hint: 'C 是编译型语言：源程序(.c) → 编译(.obj/.o) → 链接(.exe)。',
      sol: '<b>正确（√）。</b>C 源代码必须经预处理、编译、汇编、链接生成可执行文件后才能运行。'
    },
    {
      id: 'y21_02', ch: 'ch1', type: '判断', src: '2021厦大期末A卷 · 判断2',
      q: 'C 结构化程序设计的三大结构是指输入输出结构、存储结构和运算结构。',
      opts: ['正确', '错误'], ans: 1,
      hint: '三大基本控制结构是什么？',
      sol: '<b>错误（×）。</b>三大结构是<b>顺序结构、选择（分支）结构、循环结构</b>。'
    },
    {
      id: 'y21_03', ch: 'ch1', type: '判断', src: '2021厦大期末A卷 · 判断3',
      q: '在 C 语言中，标识符必须以小写字母开头。',
      opts: ['正确', '错误'], ans: 1,
      hint: '大写字母和下划线 <code>_</code> 可不可以开头？',
      sol: '<b>错误（×）。</b>标识符可以以<b>大写字母、小写字母或下划线 <code>_</code></b> 开头。'
    },
    {
      id: 'y21_04', ch: 'ch3', type: '判断', src: '2021厦大期末A卷 · 判断4',
      q: '在 C 程序中，字符串常量 <code>"1"</code> 占据 1 个字节的存储单元。',
      opts: ['正确', '错误'], ans: 1,
      hint: '别忘了字符串末尾隐含的结束标志 <code>\'\\0\'</code>！',
      sol: '<b>错误（×）。</b><code>"1"</code> 包含 <code>\'1\'</code> 和 <code>\'\\0\'</code>，共占 <b>2</b> 个字节（字符常量 <code>\'1\'</code> 才占 1 字节）。'
    },
    {
      id: 'y21_05', ch: 'ch1', type: '判断', src: '2021厦大期末A卷 · 判断5',
      q: '在 C 程序中，已定义变量 <code>c</code>，则表达式 <code>\'A\' &lt; c &lt; \'Z\'</code> 的值恒为 <code>1</code>。',
      opts: ['正确', '错误'], ans: 0,
      hint: '左结合先算 <code>\'A\' &lt; c</code> 得 <code>0</code> 或 <code>1</code>，再与 <code>\'Z\'</code>（90）比较！',
      sol: '<b>正确（√）。</b>无论 <code>c</code> 是何值，<code>\'A\' &lt; c</code> 结果必为 <code>0</code> 或 <code>1</code>，而 <code>0 &lt; 90</code> 与 <code>1 &lt; 90</code> 恒为真，故整个表达式恒等于 <code>1</code>！'
    },
    {
      id: 'y21_06', ch: 'ch1', type: '判断', src: '2021厦大期末A卷 · 判断6',
      q: '在 C 语言中，关键字 <code>else</code> 用于条件语句的否定分支，必须与 <code>if</code> 连用。',
      opts: ['正确', '错误'], ans: 0,
      hint: '<code>else</code> 能否单独存在？',
      sol: '<b>正确（√）。</b><code>else</code> 不能单独使用，必须跟在 <code>if</code> 子句之后配对。'
    },
    {
      id: 'y21_07', ch: 'ch1', type: '判断', src: '2021厦大期末A卷 · 判断7',
      q: '在 C 程序中，语句 <code>break;</code> 只能用在循环语句中，用于结束当前循环。',
      opts: ['正确', '错误'], ans: 1,
      hint: '除了循环，<code>break</code> 还能用在哪种语句里？',
      sol: '<b>错误（×）。</b><code>break;</code> 还可以用在 <b><code>switch</code></b> 语句中用于跳出开关分支。'
    },
    {
      id: 'y21_08', ch: 'ch2', type: '判断', src: '2021厦大期末A卷 · 判断8',
      q: '在 C 语言中，函数形参是局部变量，它的作用域是定义它的函数的函数体。',
      opts: ['正确', '错误'], ans: 0,
      hint: '函数形参在函数调用时分配、返回时释放，仅在本函数内可见。',
      sol: '<b>正确（√）。</b>形参属于该函数的局部变量，仅在其函数体内有效。'
    },
    {
      id: 'y21_09', ch: 'ch3', type: '判断', src: '2021厦大期末A卷 · 判断9',
      q: '在 C 程序中，数组名代表数组首元素地址，是一个常量。',
      opts: ['正确', '错误'], ans: 0,
      hint: '这就是为什么不能写 <code>a++</code> 或 <code>s = "abc"</code>。',
      sol: '<b>正确（√）。</b>数组名在绝大多数表达式中退化为首元素地址常量，不能被重新赋值或自增。'
    },
    {
      id: 'y21_10', ch: 'ch5', type: '判断', src: '2021厦大期末A卷 · 判断10',
      q: '在 C 语言中，若有定义 <code>void *vp; int *ip;</code> 变量 <code>vp</code> 和 <code>ip</code> 占据的存储长度是不一样的。',
      opts: ['正确', '错误'], ans: 1,
      hint: '所有指针变量存的都是内存地址，大小只取决于系统位数（32位 4B / 64位 8B）！',
      sol: '<b>错误（×）。</b>指针变量自身存储的是地址，同一平台下 <code>sizeof(void*) == sizeof(int*) == sizeof(double*)</code>（32 位 4 字节，64 位 8 字节）。'
    },
    {
      id: 'y21_11', ch: 'ch1', type: '单选', src: '2021厦大期末A卷 · 选择1',
      q: '设 <code>a, b, c</code> 都是 <code>int</code> 型变量，且 <code>a = 7, b = 8, c = 9</code>，则表达式 <code>(a * b) / c + 6 - 14 % c</code> 的值是（ ）。',
      opts: ['<code>6</code>', '<code>7</code>', '<code>8</code>', '<code>9</code>'],
      ans: 1,
      hint: '注意整型除法 <code>56 / 9 = 6</code>，以及 <code>14 % 9 = 5</code>。',
      sol: '<b>选 B。</b><code>(7*8)/9 = 56/9 = 6</code>，<code>14%9 = 5</code>，故 <code>6 + 6 - 5 = 7</code>。'
    },
    {
      id: 'y21_12', ch: 'ch1', type: '单选', src: '2021厦大期末A卷 · 选择2',
      q: '要表示年龄（<code>age</code>）在 18 到 25 之间，正确的表达式是（ ）。',
      opts: ['<code>18 &lt;= age &lt;= 25</code>', '<code>18 &lt;= age &amp;&amp; age &lt;= 25</code>', '<code>18 &lt;= age || age &lt;= 25</code>', '<code>18 &lt;= age and age &lt;= 25</code>'],
      ans: 1,
      hint: 'C 语言逻辑与用 <code>&amp;&amp;</code>，不能连写不等式，也没有 <code>and</code> 关键字。',
      sol: '<b>选 B。</b><code>18 &lt;= age &amp;&amp; age &lt;= 25</code>。'
    },
    {
      id: 'y21_13', ch: 'ch5', type: '单选', src: '2021厦大期末A卷 · 选择3',
      q: '设有定义 <code>int a, *p;</code> 下列赋值语句中，<b>正确</b>的是（ ）。',
      opts: ['<code>p = a;</code>', '<code>p = &amp;a;</code>', '<code>p = *a;</code>', '<code>*p = &amp;a;</code>'],
      ans: 1,
      hint: '指针变量 <code>p</code> 存放地址 <code>&amp;a</code>。',
      sol: '<b>选 B。</b><code>p = &amp;a;</code> 使指针 <code>p</code> 指向整型变量 <code>a</code>。'
    },
    {
      id: 'y21_14', ch: 'ch5', type: '单选', src: '2021厦大期末A卷 · 选择4',
      q: '若已经定义 <code>char a[10] = {"abcd"}, *p = a;</code> 则表达式 <code>*(p + 1)</code> 的值是（ ）。',
      opts: ['<code>abcd</code>', '<code>bcd</code>', '<code>b</code>', '语法错误'],
      ans: 2,
      hint: '<code>*(p + 1)</code> 等价 <code>a[1]</code>，是单个字符！',
      sol: '<b>选 C。</b><code>p</code> 指向 <code>a[0](\'a\')</code>，<code>p+1</code> 指向 <code>a[1](\'b\')</code>，解引用得字符 <code>\'b\'</code>。'
    },
    {
      id: 'y21_15', ch: 'ch4', type: '单选', src: '2021厦大期末A卷 · 选择5',
      q: '若已经定义 <code>struct stu { int a, b; } student;</code>，则下列叙述中<b>正确</b>的是（ ）。',
      opts: ['<code>stu</code> 是结构体变量', '<code>student</code> 是结构体变量', '<code>student</code> 是结构体类型', '<code>a</code> 和 <code>b</code> 是结构体类型变量'],
      ans: 1,
      hint: '这里没有 <code>typedef</code>！花括号后面的 <code>student</code> 是变量名。',
      sol: '<b>选 B。</b><code>struct stu</code> 是结构体类型，<code>student</code> 是该类型的结构体变量，<code>a, b</code> 是其整型成员。'
    },
    {
      id: 'y21_16', ch: 'ch2', type: '单选', src: '2021厦大期末A卷 · 选择6',
      q: '下列叙述中，<b>错误</b>的是（ ）。',
      opts: ['不同函数中可以使用相同的变量名', '全局变量和局部变量可以同名', '形式参数是局部变量', '<code>main()</code> 函数中定义的变量在整个程序中都可以使用'],
      ans: 3,
      hint: '<code>main()</code> 只是普通函数，里面定义的变量同样是局部变量！',
      sol: '<b>选 D。</b><code>main()</code> 内定义的变量作用域仅限于 <code>main()</code> 函数体，其他函数不能直接访问。'
    },
    {
      id: 'y21_17', ch: 'ch1', type: '单选', src: '2021厦大期末A卷 · 选择7',
      q: '设已定义 <code>int a = 3, b = 4;</code> 执行 <code>if (a = b) printf("aaa\\n"); else printf("bbb\\n");</code> 语句后，正确的说法是（ ）。',
      opts: ['输出 <code>aaa</code>', '输出 <code>bbb</code>', '编译时会出错', '运行时会出错'],
      ans: 0,
      hint: '注意条件里是单等号赋值 <code>a = b</code>，不是判等 <code>==</code>！',
      sol: '<b>选 A。</b><code>a = b</code> 把 <code>4</code> 赋给 <code>a</code>，表达式值为 <code>4</code>（非 0 为真），输出 <b><code>aaa</code></b>。'
    },
    {
      id: 'y21_18', ch: 'ch5', type: '单选', src: '2021厦大期末A卷 · 选择8',
      q: '设有如下定义：<code>int x = 2, y; int fun(int *a) { return *a + 1; }</code> 下列函数调用中实际参数<b>正确</b>的是（ ）。',
      opts: ['<code>y = fun(x);</code>', '<code>y = fun(&amp;x);</code>', '<code>y = fun(*x);</code>', '<code>y = fun(a);</code>'],
      ans: 1,
      hint: '形参类型是 <code>int *</code>，实参必须传 <code>int</code> 变量的地址！',
      sol: '<b>选 B。</b><code>&amp;x</code> 类型为 <code>int *</code>，与形参匹配。'
    },
    {
      id: 'y21_19', ch: 'ch3', type: '单选', src: '2021厦大期末A卷 · 选择9',
      q: '以下能对一维数组 <code>a</code> 进行初始化的语句是（ ）。',
      opts: ['<code>int a[5] = (0,1,2,3,4,)</code>', '<code>int a(5) = {}</code>', '<code>int a[3] = {0,1,2}</code>', '<code>int a{5} = {10*1}</code>'],
      ans: 2,
      hint: '数组长度用方括号 <code>[]</code>，初始化列表用花括号 <code>{}</code>。',
      sol: '<b>选 C。</b>只有 <code>int a[3] = {0,1,2}</code> 符合数组初始化语法。'
    },
    {
      id: 'y21_20', ch: 'ch1', type: '单选', src: '2021厦大期末A卷 · 选择10',
      q: '若运行时输入 <code>12</code>，则以下程序的输出结果是（ ）。' + cb('int main() {\n    int x, y;\n    scanf("%d", &x);\n    y = x > 12 ? x + 10 : x - 12;\n    printf("%d\\n", y);\n}'),
      opts: ['<code>0</code>', '<code>22</code>', '<code>12</code>', '<code>10</code>'],
      ans: 0,
      hint: '<code>12 &gt; 12</code> 为假，走冒号后面分支！',
      sol: '<b>选 A。</b><code>12 &gt; 12</code> 为假，执行 <code>x - 12 = 12 - 12 = 0</code>，输出 <b><code>0</code></b>。'
    },
    {
      id: 'y21_21', ch: 'ch1', type: '读程序写输出', src: '2021厦大期末A卷 · 填空1',
      q: '写出下面程序段的运行结果：' + cb('int a = 20, b = 10;\nif (a = b)\n    printf("1,");\nelse\n    printf("2,");\nif (0 <= a < b)\n    printf("3");\nelse\n    printf("4");'),
      hint: '两连坑：① <code>a = b</code> 赋值后 <code>a=10</code>；② <code>0 &lt;= 10 &lt; 10</code> 左结合先得 <code>1</code>，再 <code>1 &lt; 10</code> 为真！',
      sol: '<b>答案：<code>1,3</code></b>。<br>第一个 <code>if (a=b)</code> 把 <code>a</code> 变为 10 且条件为真，打印 <code>1,</code>；第二个 <code>(0 &lt;= 10) &lt; 10</code> 即 <code>1 &lt; 10</code> 为真，打印 <code>3</code>。'
    },
    {
      id: 'y21_22', ch: 'ch1', type: '读程序写输出', src: '2021厦大期末A卷 · 填空2',
      q: '写出下面程序段的运行结果：' + cb('int i, j;\nfor (i = 1; i < 4; i++) {\n    for (j = 0; j <= i; j++) {\n        if (j % 2 == 0)\n            continue;\n        if (i % 2 == 0)\n            break;\n        printf("%d  %d", i, j);\n    }\n}'),
      hint: '逐个追踪 <code>i = 1, 2, 3</code>，遇偶数 <code>j</code> 跳过，遇偶数 <code>i</code> 跳出内层循环。',
      sol: '<b>答案：<code>1  13  13  3</code>（官方答案：<code>1 1 3 1 3 3</code>，不计空格）</b>。<br>• <code>i=1</code>：<code>j=0</code>(skip)，<code>j=1</code> → 打印 <code>1  1</code>；<br>• <code>i=2</code>：<code>j=0</code>(skip)，<code>j=1</code> → <code>i%2==0</code> 执行 <code>break</code>；<br>• <code>i=3</code>：<code>j=0</code>(skip)，<code>j=1</code> → 打印 <code>3  1</code>，<code>j=2</code>(skip)，<code>j=3</code> → 打印 <code>3  3</code>。'
    },
    {
      id: 'y21_23', ch: 'ch1', type: '读程序写输出', src: '2021厦大期末A卷 · 填空3',
      q: '写出下列程序段的输出结果：' + cb('for (i = 0; i < 1; i += 1)\n    for (j = 2; j > 0; j--)\n        printf("*");'),
      hint: '外层 1 次，内层 <code>j = 2, 1</code> 共 2 次。',
      sol: '<b>答案：<code>**</code></b>。<br>总共执行 <code>1 × 2 = 2</code> 次 <code>printf("*")</code>。'
    },
    {
      id: 'y21_24', ch: 'ch3', type: '读程序写输出', src: '2021厦大期末A卷 · 填空4',
      q: '设有数据定义语句：<code>int i = 3, x[4] = {1, 2, 3};</code> 则数组元素 <code>x[i]</code> 的值是？',
      hint: '数组部分初始化，未给初值的剩余元素自动补什么？',
      sol: '<b>答案：<code>0</code></b>。<br><code>x[0]=1, x[1]=2, x[2]=3</code>，未指定的 <code>x[3]</code> 系统自动初始化为 <b><code>0</code></b>。'
    },
    {
      id: 'y21_25', ch: 'ch5', type: '读程序写输出', src: '2021厦大期末A卷 · 填空5',
      q: '执行如下程序段的结果是？' + cb('char str[] = "hello", *p = str;\nprintf("%s", p + 2);'),
      hint: '<code>p + 2</code> 指向下标为 2 的字符 <code>\'l\'</code>。',
      sol: '<b>答案：<code>llo</code></b>。<br><code>%s</code> 从 <code>str[2]</code> 开始一直输出到 <code>\'\\0\'</code>，得 <code>llo</code>。'
    },
    {
      id: 'y21_26', ch: 'ch2', type: '代码改错', src: '2021厦大期末A卷 · 改错1 (5处)',
      q: '【5 处错误】定义 <code>pfhe(a)</code> 求三位数 <code>a</code> 的各位数平方和；主函数输出 <code>[100, 200]</code> 之间所有数的各位数平方和。请找出 <b>5 处错误</b>：' + cb('01 #include <stdio.h>\n02 int pfhe(a)\n03 {\n04     int i, j, k;\n05     i = a / 10;\n06     j = a / 10 % 10;\n07     k = a % 10;\n08     return i + j + k;\n09 }\n10 int main()\n11 {\n12     int a = 100, k;\n13     for (; a < 200; )\n14     {\n15         k = pfhe(a);\n16         printf("a的各位数之平方和是k\\n");\n17     }\n18 }'),
      hint: '逐行查：① 形参类型；② 百位取法；③ 平方和；④ 区间右端点闭区间且死循环缺自增；⑤ <code>printf</code> 占位符！',
      sol: '<b>5 处错误与官方标准改正：</b><br>1. <b>第 02 行</b>：<code>int pfhe(a)</code> → 改为 <code>int pfhe(int a)</code><br>2. <b>第 05 行</b>：取百位应除以 100 → <code>i = a / 100;</code><br>3. <b>第 08 行</b>：要求各位<b>平方和</b> → <code>return i*i + j*j + k*k;</code><br>4. <b>第 13 行</b>：闭区间 <code>[100, 200]</code> 且缺 <code>a++</code> → <code>for (; a &lt;= 200; a++)</code><br>5. <b>第 16 行</b>：缺 <code>%d</code> 占位符与参数 → <code>printf("%d的各位数之平方和是%d\\n", a, k);</code>'
    },
    {
      id: 'y21_27', ch: 'ch1', type: '代码改错', src: '2021厦大期末A卷 · 改错2 (4处)',
      q: '【4 处错误】求满足 <code>1 + 2 + 3 + … + n &lt; 1000</code> 时 <code>n</code> 的最大值及数列之和。请找出 <b>4 处错误</b>：' + cb('01 #include <stdio.h>\n02 int main()\n03 {\n04     int sum, n = 1;\n05     while sum < 1000\n06     { sum = sum + n; n++; }\n07     n--;\n08     sum = sum - n;\n09     printf("n=%f\\tsum=%f\\n", n, sum);\n10 }'),
      hint: '查初值、<code>while</code> 括号、回退最后多加一项后 <code>n</code> 是否多 1、以及 <code>printf</code> 格式符！',
      sol: '<b>4 处错误与官方标准改正：</b><br>1. <b>第 04 行</b>：<code>sum</code> 未初始化 → <code>int sum = 0, n = 1;</code><br>2. <b>第 05 行</b>：<code>while</code> 条件缺圆括号 → <code>while (sum &lt; 1000)</code><br>3. <b>第 08 行</b>：退出时 <code>n=46</code>，第 07 行 <code>n--</code> 后 <code>n=45</code>（正是多加进去的那项），减掉后真正的最大 <code>n</code> 应再减 1 变成 <code>44</code> → 改为 <code>sum = sum - n--;</code>（或在后面加 <code>n--;</code>）<br>4. <b>第 09 行</b>：<code>n, sum</code> 是 <code>int</code> 不是浮点 → <code>printf("n=%d\\tsum=%d\\n", n, sum);</code>'
    },

    /* ==========================================================
     * 四、厦大官方《C语言程序设计》期末样卷（11 题：10 高难读输出 + 1 综合改错）
     * ========================================================== */
    {
      id: 'ys_01', ch: 'ch3', type: '读程序写输出', src: '厦大官方期末样卷 · 读程序1',
      q: '【高难】运行时输入 <code>1 2 3 4&lt;回车&gt;</code>，写出下面程序段的输出结果：' + cb('int x[4][2] = {0}, i;\nfor (i = 0; i < 4; i++)\n    scanf("%d", x[i]);\nprintf("%d, %d, %d, %d", x[0][1], x[1][0], x[0][2], x[2][0]);'),
      hint: '<code>x[i]</code> 是第 <code>i</code> 行首地址（即 <code>&amp;x[i][0]</code>），且二维数组按行连续存储，<code>x[0][2]</code> 越界刚好落在 <code>x[1][0]</code>！',
      sol: '<b>答案：<code>0, 2, 2, 3</code></b>。<br>输入后数组内存依次为：<br>• 第 0 行：<code>x[0][0]=1, x[0][1]=0</code><br>• 第 1 行：<code>x[1][0]=2, x[1][1]=0</code><br>• 第 2 行：<code>x[2][0]=3, x[2][1]=0</code><br>• 第 3 行：<code>x[3][0]=4, x[3][1]=0</code><br><code>x[0][2]</code> 按行优先偏移 2 个 int，正好读到 <code>x[1][0] = 2</code>！故输出 <b><code>0, 2, 2, 3</code></b>。'
    },
    {
      id: 'ys_02', ch: 'ch1', type: '读程序写输出', src: '厦大官方期末样卷 · 读程序2',
      q: '写出下面程序段的两行输出结果：' + cb('int m = 011, n = 11, a = 1, b = 2;\nprintf("%d, %d\\n", ++m, n++);\nif (a++ < 2 || b-- > 2)\n    printf("%d, %d", a, b);\nelse\n    printf("%d, %d", a, b);'),
      hint: '两处经典陷阱：① <code>011</code> 是八进制（等于十进制 9）！② <code>||</code> 左侧为真时右侧短路不执行！',
      sol: '<b>答案：<br><code>10, 11</code><br><code>2, 2</code></b><br>• <code>011</code> 是八进制 <code>1×8+1 = 9</code>，<code>++m</code> 得 <code>10</code>；<code>n++</code> 先用旧值 <code>11</code>。<br>• <code>a++ &lt; 2</code> 先用 <code>1 &lt; 2</code> 为真（<code>a</code> 变 2），触发 <code>||</code> 短路，<code>b--</code> 不执行，<code>b</code> 保持 <code>2</code>。'
    },
    {
      id: 'ys_03', ch: 'ch2', type: '读程序写输出', src: '厦大官方期末样卷 · 读程序3',
      q: '写出下面程序段的两行输出结果：' + cb('int a = 1, b = 10;\ndo {\n    b -= a;\n    a++;\n} while (b-- < 0);\nprintf("%d, %d\\n", a, b);\n\nint i, s = 0, x = 1;\nfor (i = 1; i <= 3; i++) {\n    static int x = 0;\n    x++;\n    s += x;\n}\nprintf("%d, %d", x, s);'),
      hint: '① <code>while (b-- &lt; 0)</code> 判假后 <code>b--</code> 依然执行！② 块内 <code>static int x</code> 屏蔽了外层 <code>x = 1</code>！',
      sol: '<b>答案：<br><code>2, 8</code><br><code>1, 6</code></b><br>• 第一段：进入 <code>do</code> 后 <code>b=9, a=2</code>；判断 <code>b-- &lt; 0</code>（<code>9 &lt; 0</code> 为假），但后置自减仍使 <code>b</code> 变 <code>8</code>，打印 <code>2, 8</code>。<br>• 第二段：循环内 <code>static int x</code> 累加 <code>1, 2, 3</code>，<code>s = 1+2+3 = 6</code>；出循环后外层 <code>x</code> 未被改，仍为 <code>1</code>，打印 <code>1, 6</code>。'
    },
    {
      id: 'ys_04', ch: 'ch2', type: '读程序写输出', src: '厦大官方期末样卷 · 读程序4',
      q: '写出下面程序的输出结果：' + cb('int fun(int x, int y) {\n    if (x % y == 0)\n        return (y);\n    else\n        return fun(y, x % y);\n}\nint main() {\n    int a = 2, b = 4, c = 8, d = 9;\n    printf("%d, %d", fun(a, b), fun(fun(b, c), d));\n    return 0;\n}'),
      hint: '一眼认出经典递归函数：辗转相除法求最大公约数 <code>gcd(x, y)</code>！',
      sol: '<b>答案：<code>2, 1</code></b>。<br><code>fun</code> 计算最大公约数：<br>• <code>fun(2, 4) → fun(4, 2) → 2</code>；<br>• <code>fun(4, 8) = 4</code>，再算 <code>fun(4, 9) → fun(9, 4) → fun(4, 1) → 1</code>。'
    },
    {
      id: 'ys_05', ch: 'ch5', type: '读程序写输出', src: '厦大官方期末样卷 · 读程序5',
      q: '写出下面程序的输出结果：' + cb('void f(char *p) {\n    int i, j;\n    for (i = j = 0; *(p + i) != \'\\0\'; i++)\n        if (*(p + i) < \'n\') {\n            *(p + j) = *(p + i);\n            j++;\n        }\n    *(p + j) = \'\\0\';\n}\nint main() {\n    char str[] = "morning";\n    f(str);\n    printf("%s", str);\n    return 0;\n}'),
      hint: '双指针原地过滤字符串：只保留 ASCII 严格小于 <code>\'n\'</code> 的字母！',
      sol: '<b>答案：<code>mig</code></b>。<br>逐个检查 <code>"morning"</code> 是否小于 <code>\'n\'</code>：<code>\'m\'(&lt;n 留)</code>、<code>\'o\'(删)</code>、<code>\'r\'(删)</code>、<code>\'n\'(不小于 删)</code>、<code>\'i\'(&lt;n 留)</code>、<code>\'n\'(删)</code>、<code>\'g\'(&lt;n 留)</code>，最后 <code>\'\\0\'</code> 封尾，结果 <b><code>mig</code></b>。'
    },
    {
      id: 'ys_06', ch: 'ch4', type: '读程序写输出', src: '厦大官方期末样卷 · 读程序6',
      q: '写出下面程序的两行输出结果：' + cb('struct st {\n    int a;\n    char b[5];\n} arr[3] = {1, "I", 2, "love", 3, "XMU"};\nint main() {\n    struct st *p = arr + 1;\n    printf("%d,%s\\n", p->a, p->b);\n    printf("%s,%c", ((p + 1)->b) + 1, *(p->b));\n    return 0;\n}'),
      hint: '<code>p</code> 指向 <code>arr[1] = {2, "love"}</code>，<code>p+1</code> 指向 <code>arr[2] = {3, "XMU"}</code>！',
      sol: '<b>答案：<br><code>2,love</code><br><code>MU,l</code></b><br>• 第 1 行：<code>p-&gt;a = 2</code>，<code>p-&gt;b = "love"</code>；<br>• 第 2 行：<code>(p+1)-&gt;b</code> 指向 <code>"XMU"</code> 的首字符 <code>\'X\'</code>，<code>+1</code> 后指向 <code>"MU"</code>；<code>*(p-&gt;b)</code> 取 <code>"love"</code> 首字符 <code>\'l\'</code>。'
    },
    {
      id: 'ys_07', ch: 'ch5', type: '读程序写输出', src: '厦大官方期末样卷 · 读程序7',
      q: '写出下面程序的两行输出结果：' + cb('void f(int a[]) {\n    a[0] = a[1] / 2;\n}\nvoid g(int *a, int *b) {\n    int t;\n    t = *a; *a = *b; *b = t;\n}\nint main() {\n    int x[] = {1, 3, 5, 7};\n    f(&x[1]);\n    printf("%d,%d\\n", x[0], x[1]);\n    int a = 1, b = 2;\n    g(&a, &b);\n    printf("%d, %d", a, b);\n    return 0;\n}'),
      hint: '<code>f(&amp;x[1])</code> 中，形参 <code>a[0]</code> 对应 <code>x[1]</code>，<code>a[1]</code> 对应 <code>x[2]</code>！',
      sol: '<b>答案：<br><code>1,2</code><br><code>2, 1</code></b><br>• <code>f(&amp;x[1])</code> 执行 <code>x[1] = x[2] / 2 = 5 / 2 = 2</code>，<code>x[0]</code> 仍为 <code>1</code>，输出 <code>1,2</code>；<br>• <code>g(&amp;a, &amp;b)</code> 指针真交换，输出 <code>2, 1</code>。'
    },
    {
      id: 'ys_08', ch: 'ch4', type: '读程序写输出', src: '厦大官方期末样卷 · 读程序8',
      q: '【枚举 + 共用体】写出下面程序段的两行输出结果（<code>short</code> 占 2 字节）：' + cb('enum W { s = 7, m = 1, t, w, th, fr, sa };\nenum W a = s, b = sa;\nprintf("%d, %d\\n", a, b);\n\nunion {\n    short a[2];\n    short b, c;\n} u;\nu.a[0] = 10;\nu.a[1] = 20;\nprintf("%d, %d", sizeof(u), u.c);'),
      hint: '① 枚举未赋值成员依次 +1；② 共用体所有成员从同一首地址开始重叠！',
      sol: '<b>答案：<br><code>7, 6</code><br><code>4, 10</code></b><br>• 枚举：<code>s=7, m=1, t=2, w=3, th=4, fr=5, sa=6</code> → 打印 <code>7, 6</code>。<br>• 共用体：最大成员 <code>short a[2]</code> 占 <code>2×2 = 4</code> 字节；成员 <code>c</code> 与 <code>a[0]</code> 共享起始 2 字节，故 <code>u.c == 10</code> → 打印 <code>4, 10</code>。'
    },
    {
      id: 'ys_09', ch: 'ch5', type: '读程序写输出', src: '厦大官方期末样卷 · 读程序9',
      q: '写出下面程序段的两行输出结果：' + cb('int i = 0, b[] = {7, 5, 7, 3, 8, 3};\ndo {\n    b[i] += 2;\n} while (b[++i] >= 5);\nprintf("%d, %d\\n", b[0], b[1]);\n\nchar str[8] = "1234567";\nchar *p = str + 1;\nprintf("%c, %s", *(++p), str + 4);'),
      hint: '第一段追踪 <code>b[0], b[1], b[2]</code> 依次加 2，遇 <code>b[3]=3</code> 停；第二段 <code>p</code> 先指 <code>\'2\'</code>，<code>++p</code> 后指 <code>\'3\'</code>。',
      sol: '<b>答案：<br><code>9, 7</code><br><code>3, 567</code></b><br>• 第一段：<code>b[0]=9</code>→<code>b[1]=5&gt;=5</code>；<code>b[1]=7</code>→<code>b[2]=7&gt;=5</code>；<code>b[2]=9</code>→<code>b[3]=3&lt;5</code> 停止，打印 <code>9, 7</code>。<br>• 第二段：<code>p</code> 从 <code>str+1</code> 自增到 <code>str+2</code>，<code>*p = \'3\'</code>；<code>str+4</code> 指向 <code>"567"</code>，打印 <code>3, 567</code>。'
    },
    {
      id: 'ys_10', ch: 'ch6', type: '读程序写输出', src: '厦大官方期末样卷 · 读程序10',
      q: '【文件读写压轴】写出下面程序段的两行输出结果：' + cb('FILE *fp;\nint i, len1, len2;\nchar ch[] = "20211224";\nfp = fopen("abc.dat", "wb");\nfor (i = 0; i < 8; i++)\n    fwrite(&ch[i], 1, 1, fp);\nlen1 = ftell(fp);\nfseek(fp, -3L, SEEK_END);\nlen2 = ftell(fp);\nprintf("%d, %d\\n", len1, len2);\nfclose(fp);\n\nfp = fopen("abc.dat", "r");\nchar k = fgetc(fp);\nfgets(ch, 5, fp);\nprintf("%c,%s", k, ch);\nfclose(fp);'),
      hint: '① <code>ftell</code> 返回当前字节偏移；② <code>fgets(ch, 5, fp)</code> 最多只读 <code>5 - 1 = 4</code> 个字符并自动补 <code>\'\\0\'</code>！',
      sol: '<b>答案：<br><code>8, 5</code><br><code>2,0211</code></b><br>• 写入 8 字节后 <code>ftell(fp) = 8</code>；从末尾回退 3 字节得 <code>8 - 3 = 5</code>，打印 <code>8, 5</code>。<br>• 重新以只读打开：<code>fgetc</code> 读走第 1 字节 <code>\'2\'</code>；接着 <code>fgets(ch, 5, fp)</code> 最多读 <code>5 - 1 = 4</code> 个字符 <code>"0211"</code> 并补 <code>\'\\0\'</code>，打印 <code>2,0211</code>！'
    },
    {
      id: 'ys_11', ch: 'ch6', type: '代码改错', src: '厦大官方期末样卷 · 改错 (11处)',
      q: '【文件 + 结构体 + 排序综合改错（共 11 处）】从二进制文件读取所有 <code>TravelHis</code> 行程记录，筛出匹配 <code>inputplace</code> 的记录并按到达日期 <code>arrival</code> 升序输出。请找出下面程序中的 <b>11 处错误</b>：' + cb(' 5 struct Date { int year, mon, day; };\n 9 struct TravelHis {\n11     char name[20], id[20], place[20];\n12     Date arrival, leave;\n13 };\n14 int early(struct Date a, struct Date b) {\n16     if (a.year = b.year)\n17         if (a.mon != b.mon) return a.mon < b.mon;\n19         else return a.day < b.day;\n21     else return a.year < b.year;\n22 }\n23 void sort(struct TravelHis arr[], int num);\n24 {\n25     struct TravelHis tmp;\n26     int i;\n27     for (i = 0; i < num - 1; i++)\n28         for (j = 0; j < num - 1 - i; j++)\n29             if (early(arr[j + 1].arrival, arr[j].leave))\n30             { tmp = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = tmp; }\n35 }\n36 int main() {\n38     struct TravelHis cur, arr[N];\n39     int i, count;\n40     char inputplace[20];\n41     FILE *fp;\n42     printf("please input the place:");\n43     scanf("%s", &inputplace);\n44     if ((fp = fopen("c:\\records.dat", "rb")) == NULL) { exit(0); }\n46     while (fread(cur, sizeof(struct TravelHis), 1, fp))\n47         if (strcmp(inputplace, cur.place) == 0) {\n49             arr[count] = cur;\n50             count++;\n51         }\n52     sort(arr[N], count);\n53     for (i = 0; i < count; i++) printf(...);\n54     return 0;\n55 }'),
      hint: '把 C 语言最经典的 11 种低级错误集齐了：<code>struct</code>、<code>==</code>、函数头分号、未定义 <code>j</code>、成员写串、<code>count=0</code>、字符串 <code>&amp;</code>、路径转义 <code>\\\\</code>、<code>fread(&amp;cur)</code>、<code>fclose</code>、传数组名！',
      sol: '<b>官方标准 11 处错误全清单（每处都是机考防坑精华）：</b><br>1. <b>第 12 行</b>：C 语言缺 <code>struct</code> → <code>struct Date arrival, leave;</code><br>2. <b>第 16 行</b>：判等误写赋值 → <code>if (a.year == b.year)</code><br>3. <b>第 23 行</b>：函数定义首部多了分号 → 删除末尾 <code>;</code><br>4. <b>第 26 行</b>：缺循环变量 <code>j</code> 定义 → <code>int i, j;</code><br>5. <b>第 29 行</b>：按到达日期排序，写串成员 → <code>arr[j].leave</code> 改为 <code>arr[j].arrival</code><br>6. <b>第 39 行</b>：计数器未初始化 → <code>int i, count = 0;</code><br>7. <b>第 43 行</b>：字符数组名本身即地址 → 删除 <code>&amp;</code> 改为 <code>scanf("%s", inputplace);</code><br>8. <b>第 44 行</b>：路径反斜杠被当转义符 <code>\\r</code> → 改为 <code>"c:\\\\records.dat"</code><br>9. <b>第 46 行</b>：<code>fread</code> 第一参要指针 → <code>cur</code> 改为 <code>&amp;cur</code><br>10. <b>第 51/52 行</b>：未关闭文件 → 增加 <code>fclose(fp);</code><br>11. <b>第 52 行</b>：传整个数组只需写数组名 → <code>sort(arr[N], count);</code> 改为 <code>sort(arr, count);</code>'
    }
  ];

  /* ==========================================================
   * 五、历年真题「程序填空专练」扩充（6 题：bk20 ~ bk25）
   * ========================================================== */
  window.C_PAST_BLANKS = [
    {
      id: 'bk20', cat: '字符串', src: '2023厦大期末A卷 · 填空4',
      title: '指针版字符串拷贝 copy_string(from, to)',
      desc: '调用 copy_string(a, p) 把字符串 a 拷贝给 p；注意循环体拷贝与循环结束后的封尾！（2 空）',
      code: `void copy_string(char *from, char *to)
{
    for ( ; *from != '\\0'; from++, to++)
    {
        ____(1)____
    }
    ____(2)____
}`,
      blanks: [
        { label: '空 (1)', ans: ['*to=*from;', '*to=*from', '*to = *from;', '*to = *from'], hint: '把源指针指向的当前字符赋给目标指针指向的位置（含分号）' },
        { label: '空 (2)', ans: ["*to='\\0';", "*to='\\0'", "*to = '\\0';", "*to = '\\0'", '*to=0;', '*to=0', '*to=*from;', '*to=*from'], hint: '循环退出时 *from==\'\\0\'，别忘给目标串补上结束符 \'\\0\'！' }
      ],
      trace: '① <code>for</code> 循环每次推进 <code>from++, to++</code>，空 (1) 只需逐字符赋值 <code>*to = *from;</code>。<br>② 当 <code>*from == \'\\0\'</code> 时循环退出，此时 <code>to</code> 恰好指在末尾空位，空 (2) 必须补 <code>*to = \'\\0\';</code>（或 <code>*to = *from;</code>）。',
      pitfall: '千万不要只写空 (1) 而漏掉空 (2) 的封尾 <code>\'\\0\'</code>，也不要写成 <code>to = from;</code>（那只是改形参指针，根本没拷贝字符）。'
    },
    {
      id: 'bk21', cat: '结构体与指针', src: '2022厦大期末A卷 · 填空9',
      title: '结构体数组输入 10 名学生学号与成绩并求平均分',
      desc: '读入 10 个学生的 num 与 score，累加求平均成绩（2 空，注意 sum 初值与结构体成员取地址！）。',
      code: `#include <stdio.h>
struct student
{
    int num;
    float score;
};
int main()
{
    struct student stu[10];
    int i;
    ____(1)____
    printf("please input num score\\n");
    for (i = 0; i < 10; i++)
    {
        ____(2)____
        sum += stu[i].score;
    }
    printf("average is %7.2f\\n", sum / 10);
    return 0;
}`,
      blanks: [
        { label: '空 (1)', ans: ['float sum=0;', 'float sum = 0;', 'float sum=0.0;', 'double sum=0;', 'double sum = 0;', 'float sum;'], hint: '定义并初始化累加器 sum（浮点型）' },
        { label: '空 (2)', ans: ['scanf("%d%f",&stu[i].num,&stu[i].score);', 'scanf("%d %f",&stu[i].num,&stu[i].score);', 'scanf("%d,%f",&stu[i].num,&stu[i].score);', 'scanf("%f",&stu[i].score);'], hint: '用 scanf 读入 stu[i].num 和 stu[i].score（别忘 & ！）' }
      ],
      trace: '① 下文直接用了 <code>sum += stu[i].score;</code> 和 <code>sum / 10</code>，说明空 (1) 需定义浮点变量 <code>float sum = 0;</code>（2022 原卷答案给的 <code>float sum;</code> 实际缺初值 0，机考务必写 <code>= 0</code>！）。<br>② 提示行写着 <code>"please input num score"</code>，空 (2) 用 <code>scanf("%d%f", &amp;stu[i].num, &amp;stu[i].score);</code> 读入学号与成绩。',
      pitfall: '结构体成员输入时 <code>.</code> 优先级高于 <code>&amp;</code>，故 <code>&amp;stu[i].score</code> 等价 <code>&amp;(stu[i].score)</code>，千万别漏写 <code>&amp;</code>！'
    },
    {
      id: 'bk22', cat: '循环与函数', src: '2021厦大期末A卷 · 填空6',
      title: '单层循环累乘求 1! + 2! + … + 10!',
      desc: '利用递推关系 i! = (i-1)! × i，在单层循环内同时求阶乘与累加和（2 空，框外自带分号）。',
      code: `#include <stdio.h>
int main()
{
    int i;
    double t, sum = 0;
    ____(1)____;
    for (i = 1; i <= 10; i++)
    {
        ____(2)____;
        sum += t;
    }
    printf("sum=%.0f\\n", sum);
    return 0;
}`,
      blanks: [
        { label: '空 (1)', ans: ['t=1', 't = 1', 't=1.0', 't = 1.0'], hint: '累乘器 t 的初始值（不能是 0！）' },
        { label: '空 (2)', ans: ['t=t*i', 't = t * i', 't*=i', 't *= i', 't=i*t', 't = i * t'], hint: '利用上一项阶乘 t 乘以当前 i 得到 i!' }
      ],
      trace: '① <code>t</code> 用来保存当前 <code>i!</code>，乘法单位元是 <code>1</code>，故空 (1) 填 <code>t = 1</code>。<br>② 每轮循环 <code>i</code> 从 1 到 10，空 (2) 填 <code>t = t * i</code>（或 <code>t *= i</code>），即可依次得到 <code>1!, 2!, ..., 10!</code> 并累加进 <code>sum</code>。',
      pitfall: '切忌把累乘器初值写成 <code>t = 0</code>，否则所有阶乘都会变成 0；同时注意题干框外已有分号，填表达式即可。'
    },
    {
      id: 'bk23', cat: '结构体与指针', src: '2021厦大期末A卷 · 填空7',
      title: '双指针原地逆序数组 inv(int *x, int n)',
      desc: '使用首尾双指针 *i 和 *j 向中间逼近交换，将数组 arr[10] 按相反顺序存放（3 空，框外自带分号）。',
      code: `#include <stdio.h>
void inv(int *x, int n);
int main()
{
    int arr[10] = {1,3,5,7,9,2,4,6,8,0}, *p;
    ____(1)____;
    inv(p, 10);
    for (p = arr; p < arr + 10; p++)
        printf("%d ", *p);
    printf("\\n");
    return 0;
}
void inv(int *x, int n)
{
    int temp, *i, *j;
    i = x; j = ____(2)____;
    for (; i <= j; i++, j--)
    {
        ____(3)____;
    }
}`,
      blanks: [
        { label: '空 (1)', ans: ['p=arr', 'p = arr', 'p=&arr[0]', 'p = &arr[0]'], hint: '让指针 p 指向数组 arr 首元素' },
        { label: '空 (2)', ans: ['x+n-1', 'x + n - 1', '&x[n-1]', '&x[n - 1]'], hint: '尾指针 j 指向最后一个元素（下标 n-1）' },
        { label: '空 (3)', ans: ['temp=*i;*i=*j;*j=temp', 'temp = *i; *i = *j; *j = temp', 'temp=*j;*j=*i;*i=temp', 'temp = *j; *j = *i; *i = temp'], hint: '借助 temp 交换 *i 与 *j 的值（末尾框外已有分号）' }
      ],
      trace: '① <code>inv(p, 10)</code> 调用前 <code>p</code> 是野指针，空 (1) 必须写 <code>p = arr</code>。<br>② 长度为 <code>n</code> 的数组最后一个元素地址是 <code>x + n - 1</code>（切忌漏 <code>- 1</code>！）。<br>③ 空 (3) 交换两个指针指向的值：<code>temp = *i; *i = *j; *j = temp</code>。',
      pitfall: '高危坑：① 空 (2) 写成 <code>x + n</code> 会越界；② 空 (3) 写成 <code>temp = i; i = j; j = temp</code> 只交换了指针变量本身，数组内容纹丝不动！'
    },
    {
      id: 'bk24', cat: '结构体与指针', src: '2023厦大期末A卷 · 改错核心改编',
      title: '指针传址实现凯撒字母加密 code(char *x, int k)',
      desc: '把 2023 期末压轴改错题改为填空：对 *x 指向的字母向后加密 k 位（超 \'Z\'/\'z\' 减 26 回绕），补全指针解引用与取址调用（3 空）。',
      code: `#include <stdio.h>
char code(char *x, int k)
{
    ____(1)____;
    if ((*x > 'Z' && *x <= 'Z' + k) || *x > 'z')
        ____(2)____;
    return *x;
}
int main()
{
    char c;
    c = getchar();
    while (c != '\\n') {
        if (c == ' ') putchar(c);
        else putchar(____(3)____);
        c = getchar();
    }
    return 0;
}`,
      blanks: [
        { label: '空 (1)', ans: ['*x=*x+k', '*x = *x + k', '*x+=k', '*x += k'], hint: '对 x 指向的字符加上偏移量 k（别忘了 * ！）' },
        { label: '空 (2)', ans: ['*x=*x-26', '*x = *x - 26', '*x-=26', '*x -= 26'], hint: '超过 Z 或 z 时把 *x 减去 26 回绕到 A/a' },
        { label: '空 (3)', ans: ['code(&c,4)', 'code(&c, 4)'], hint: '调用 code，传入字符变量 c 的地址和偏移量 4' }
      ],
      trace: '① <code>x</code> 是 <code>char *</code> 指针，修改所指字符必须解引用：空 (1) <code>*x = *x + k</code>，空 (2) <code>*x = *x - 26</code>。<br>② 主函数调用时形参要求地址，空 (3) 填 <code>code(&amp;c, 4)</code>。',
      pitfall: '原题 5 个错全部集中在“忘记解引用 <code>*x</code>”和“忘记取地址 <code>&amp;c</code>”，做完这题彻底免疫指针形参失误！'
    },
    {
      id: 'bk25', cat: '字符串', src: '2022厦大期末A卷 · 改错核心改编',
      title: '指针遍历统计子串 substr 在 str 中出现的次数',
      desc: '把 2022 期末压轴改错题改为填空：双层指针循环逐位匹配子串，命中时计数并退出内层循环（3 空）。',
      code: `#include <stdio.h>
int main()
{
    char str[81], substr[81];
    int i, j, k, num = 0;
    fgets(str, sizeof(str), stdin);
    fgets(substr, sizeof(substr), stdin);
    for (i = 0; *(str + i) && *(str + i) != '\\n'; i++) {
        for (j = i, k = 0; ____(1)____; j++, k++) {
            if (____(2)____) {
                num++;
                ____(3)____;
            }
        }
    }
    printf("%d\\n", num);
    return 0;
}`,
      blanks: [
        { label: '空 (1)', ans: ['*(substr+k)==*(str+j)', '*(substr + k) == *(str + j)', 'substr[k]==str[j]', 'substr[k] == str[j]', '*(str+j)==*(substr+k)', '*(str + j) == *(substr + k)'], hint: '逐字符比对子串第 k 位与主串第 j 位是否相等（双等号 ==）' },
        { label: '空 (2)', ans: ["*(substr+k+1)=='\\0'", "*(substr + k + 1) == '\\0'", "substr[k+1]=='\\0'", "substr[k + 1] == '\\0'", "*(substr+k+1)=='\\n'||*(substr+k+1)=='\\0'"], hint: '子串下一个字符已是结束符 \'\\0\'，说明整条子串匹配完毕' },
        { label: '空 (3)', ans: ['break', 'k=0;break', 'k = 0; break'], hint: '匹配成功一次后立即跳出内层循环' }
      ],
      trace: '① 内层循环条件判断当前字符是否相等：<code>*(substr + k) == *(str + j)</code>。<br>② 当 <code>*(substr + k + 1) == \'\\0\'</code> 时表示子串已全部比对通过，<code>num++</code> 后 <code>break</code> 跳出内层循环进入下一个起点 <code>i+1</code>。',
      pitfall: '两大经典扣分点：① <code>==</code> 误写成 <code>=</code>；② <code>break</code> 写在 <code>k = 0</code> 前面导致重置语句变成死代码！'
    }
  ];
})();
