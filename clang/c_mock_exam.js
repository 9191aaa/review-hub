// ==================== 厦大《C程序设计基础》期末机考模拟真卷（28 题全真收录） ====================
// 来源：机考模拟考试系统实拍（2026-12-17）：20道单选(40分) + 2道阅读(12分) + 2道填空 + 4道编程
// 所有代码题答案与参考解答均已通过本机 TDM-GCC 4.9.2 实机编译验算。

window.C_FINAL_MOCK = {
  title: "厦大《C程序设计基础》期末机考模拟真卷（28 题全套）",
  subtitle: "严格按机考 4 大模块还原：20 道单选（40分）· 2 道程序阅读（12分）· 2 道程序填空 · 4 道编程题（纯浏览器即可即时判分）",

  mcqs: [
    {
      id: "mq01", num: 1, ch: "ch1",
      q: "C 语言程序的基本组成单位是（ ）。",
      opts: ["主程序", "子程序", "函数", "过程"],
      ans: 2,
      explain: "C 语言是函数式结构化语言，一个 C 程序由一个或多个<b>函数</b>组成（其中必须有且仅有一个 main 函数）。",
      pitfall: "不要选“主程序”或“子程序”（那是早期 Fortran/Pascal 的叫法）。"
    },
    {
      id: "mq02", num: 2, ch: "ch1",
      q: "下列合法的字符常量是（ ）。",
      opts: ['"c"', "c", "'char'", "'\\n'"],
      ans: 3,
      explain: "字符常量必须用单引号括起单个字符或单个转义字符：<code>'\\n'</code> 代表换行符（ASCII 10），是合法字符常量。",
      pitfall: "A <code>\"c\"</code> 是字符串常量；B <code>c</code> 是变量名/标识符；C 单引号里不能放 4 个普通字符！"
    },
    {
      id: "mq03", num: 3, ch: "ch3",
      q: "设有定义：<code>char x[] = \"abcd\";</code> 则（ ）。",
      opts: ["数组 x 的长度为 4", "数组 x 的长度为 5", "定义数组时缺省长度，默认为 255", "定义数组时缺省长度，出错"],
      ans: 1,
      explain: "字符串常量 <code>\"abcd\"</code> 末尾会自动附带结束符 <code>'\\0'</code>，共 5 个字符，因此 <code>x</code> 的数组长度为 <b>5</b>。",
      pitfall: "区别：<code>strlen(x)</code> 是 4，但数组长度 / <code>sizeof(x)</code> 是 <b>5</b>（+1 铁律）！"
    },
    {
      id: "mq04", num: 4, ch: "ch1",
      q: "关于 C 语言变量的叙述，正确的是（ ）。",
      opts: ["变量名中的英文字母不区分大小写", "如果定义变量时没初始化，其值设置为 0", "可以输出变量的地址", "变量的数据类型决定变量的作用域"],
      ans: 2,
      explain: "C 语言可以用取地址符 <code>&amp;</code> 和 <code>%p</code> 输出变量的内存地址（如 <code>printf(\"%p\", &amp;a);</code>），故 C 正确。",
      pitfall: "A 错（严格区分大小写）；B 错（普通局部变量不初始化是随机垃圾值）；D 错（定义位置决定作用域，不是数据类型）。"
    },
    {
      id: "mq05", num: 5, ch: "ch4",
      q: "已知 <code>union u { char a; int b; } vu;</code>，<code>char</code> 和 <code>int</code> 型数据分别需要 1、4 个字节，则存储 <code>vu</code> 至少需要（ ）个字节。",
      opts: ["1", "4", "5", "8"],
      ans: 1,
      explain: "共用体（<code>union</code>）所有成员共享同一段起始内存，其大小等于<b>最大成员所占字节数</b>，即 <code>max(1, 4) = 4</code>。",
      pitfall: "别和 <code>struct</code> 搞混成 1 + 4 = 5！"
    },
    {
      id: "mq06", num: 6, ch: "ch1",
      q: "合法的 C 语言标识符是（ ）。",
      opts: ["2a", "IF", "if", "a-b"],
      ans: 1,
      explain: "标识符只能由字母、数字、下划线组成且不能以数字开头，也不能与关键字重名。C 语言区分大小写，关键字是全小写的 <code>if</code>，因此大写的 <code>IF</code> 合法！",
      pitfall: "A 数字开头错；C 是关键字错；D 减号 <code>-</code> 非法（只能用下划线 <code>_</code>）。"
    },
    {
      id: "mq07", num: 7, ch: "ch5",
      q: "设已定义 <code>int a, *p;</code>，下列赋值表达式中正确的是（ ）。",
      opts: ["*p = a", "p = *a", "p = &a", "*p = &a"],
      ans: 2,
      explain: "指针变量 <code>p</code> 专门存放地址，<code>&amp;a</code> 是变量 <code>a</code> 的地址，因此 <code>p = &amp;a</code> 正确。",
      pitfall: "A 是经典野指针惨案（<code>p</code> 还没指向合法内存就解引用 <code>*p</code>）；B 对非指针 <code>a</code> 解引用报错；D 类型不匹配（<code>*p</code> 是 int，<code>&amp;a</code> 是 int*）。"
    },
    {
      id: "mq08", num: 8, ch: "ch2",
      q: "下列叙述错误的是（ ）。",
      opts: ["形参是局部变量", "全局变量不一定在所有的函数中有效", "主函数中定义的变量在整个程序中都是有效的", "其他函数中定义的变量在主函数中不能使用"],
      ans: 2,
      explain: "<b>C 错误！</b><code>main()</code> 主函数也是一个普通函数，在 <code>main()</code> 内部定义的变量同样是<b>局部变量</b>，只在 <code>main()</code> 内有效，其他函数不能直接访问！",
      pitfall: "B 是正确的：如果全局变量定义在某个函数后面（且未用 <code>extern</code> 声明），或函数内有同名局部变量遮蔽它，该全局变量在该函数中就无效。"
    },
    {
      id: "mq09", num: 9, ch: "ch2",
      q: "设有如下的函数定义：<code>void ggg(float x) { return x*x; }</code> 则函数返回值的类型是（ ）。",
      opts: ["与参数 x 的类型相同", "是 void", "是 int", "出错"],
      ans: 3,
      explain: "函数声明返回类型为 <code>void</code>（无返回值），但函数体里却写了带返回值的 <code>return x*x;</code>，这是语法错误（编译报错）！",
      pitfall: "<code>void</code> 函数里只能写 <code>return;</code>（不带值）或不写 <code>return</code>。"
    },
    {
      id: "mq10", num: 10, ch: "ch2",
      q: "当全局变量与函数内部的局部变量同名时，则在函数内部（ ）。",
      opts: ["局部变量有效，全局变量被暂时屏蔽", "全局变量有效，局部变量无效", "全局变量与局部变量都有效，全局变量的值被局部变量修改", "全局变量和局部变量不能同名"],
      ans: 0,
      explain: "C 语言作用域遵循<b>就近屏蔽原则</b>：在函数内部同名局部变量优先，同名全局变量暂时被屏蔽。",
      pitfall: "C 语言允许全局变量与局部变量同名，不会报错。"
    },
    {
      id: "mq11", num: 11, ch: "ch2",
      q: "下列关于函数的描述中，错误的是（ ）。",
      opts: ["函数必须返回一个值", "函数的类型可以缺省定义", "函数可以没有参数", "函数可以包含多个 return 语句"],
      ans: 0,
      explain: "<b>A 错误！</b>定义为 <code>void</code> 类型的函数不需要返回任何值。注：传统 C89 教材中函数类型缺省时默认为 <code>int</code>，故 B 在教材口径下正确。",
      pitfall: "一个函数可以写多个 <code>return</code>（例如不同 if 分支），但每次调用只会执行其中一个返回。"
    },
    {
      id: "mq12", num: 12, ch: "ch1",
      q: "下列运算符中，优先级最高的是（ ）。",
      opts: ["=", "+", "&&", "!="],
      ans: 1,
      explain: "记住口诀：<b>算术（<code>+</code>） &gt; 关系（<code>!=</code>） &gt; 逻辑（<code>&amp;&amp;</code>） &gt; 赋值（<code>=</code>）</b>，故 <code>+</code> 优先级最高。",
      pitfall: "赋值运算符 <code>=</code> 优先级几乎是最低的（仅高于逗号运算符）。"
    },
    {
      id: "mq13", num: 13, ch: "ch3",
      q: "设有定义 <code>int a[10] = {0};</code>，则说法正确的是（ ）。",
      opts: ["数组 a 有 10 个元素，各元素的值为 0", "数组 a 有 10 个元素，其中 a[0] 的值为 0，其他元素的值不确定", "数组 a 有 1 个元素，其值为 0", "数组初始化错误，初值个数少于数组元素个数"],
      ans: 0,
      explain: "数组部分初始化铁律：只要写了花括号 <code>{ }</code> 初始化，未显式赋初值的剩余元素<b>系统一律自动补 0</b>！所以 <code>int a[10] = {0};</code> 是把 10 个元素全清零的标准写法。",
      pitfall: "只有完全不写 <code>= {...}</code> 的局部数组，元素才是随机垃圾值。"
    },
    {
      id: "mq14", num: 14, ch: "ch3",
      q: "设已定义 <code>char str[6] = {'a','b','\\0','c','d','\\0'};</code>，执行语句 <code>printf(\"%s\", str);</code> 后，结果为（ ）。",
      opts: ["a", "ab", "abcd", "ab\\0cd\\0"],
      ans: 1,
      explain: "<code>%s</code> 从首地址开始逐字符输出，<b>遇到第一个 <code>'\\0'</code> 立即停止</b>，因此只输出 <code>ab</code>。",
      pitfall: "后面内存里的 <code>'c', 'd'</code> 不会被 <code>%s</code> 输出。"
    },
    {
      id: "mq15", num: 15, ch: "ch3",
      q: "执行下面语句后，<code>b[4]</code> 的值为（ ）。<br><code>int b[5], i; for (i = 0; i &lt;= 4; i++) b[i] = i * 3;</code>",
      opts: ["0", "4", "1", "12"],
      ans: 3,
      explain: "循环条件 <code>i &lt;= 4</code> 会依次计算 <code>b[0]=0, b[1]=3, b[2]=6, b[3]=9, b[4]=12</code>，故 <code>b[4] = 12</code>。",
      pitfall: "看清循环条件是 <code>&lt;= 4</code> 还是 <code>&lt; 4</code>。"
    },
    {
      id: "mq16", num: 16, ch: "ch5",
      q: "设已定义 <code>int x = 8, *p = &amp;x;</code>，则 <code>printf(\"%d\\n\", *p);</code> 的输出结果为（ ）。",
      opts: ["x 的地址", "8", "p 的值", "p 的地址"],
      ans: 1,
      explain: "<code>p</code> 指向 <code>x</code>，解引用 <code>*p</code> 就是取出 <code>x</code> 本身的值 <b>8</b>。",
      pitfall: "区分：<code>p</code> 是 x 的地址，<code>*p</code> 是 x 的值，<code>&amp;p</code> 是指针变量 p 自己的地址。"
    },
    {
      id: "mq17", num: 17, ch: "ch2",
      q: "已知有宏定义 <code>#define M 1+2</code>，则表达式 <code>2 * M * 3</code> 的值是（ ）。",
      opts: ["18", "8", "6", "12"],
      ans: 1,
      explain: "宏定义做<b>纯文本替换</b>！<code>2 * M * 3</code> 原样展开为 <code>2 * 1 + 2 * 3 = 2 + 6 = 8</code>！（已用 TDM-GCC 实测验证为 8）",
      pitfall: "千万别心算成 2 * 3 * 3 = 18！遇到宏题第一时间原样替换！"
    },
    {
      id: "mq18", num: 18, ch: "ch1",
      q: "<code>x = 8;</code> 则关系表达式 <code>0 &lt;= x &lt;= 3</code> 的值为（ ）。",
      opts: ["true", "false", "1", "0"],
      ans: 2,
      explain: "C 语言关系运算符从左到右结合：先算 <code>0 &lt;= 8</code> 得 <b>1</b>（真），再算 <code>1 &lt;= 3</code> 得 <b>1</b>（真）！且 C 语言关系表达式结果是整数 <code>1</code> 或 <code>0</code>（不是 true/false）。",
      pitfall: "判断 x 在 [0, 3] 区间必须写成 <code>0 &lt;= x &amp;&amp; x &lt;= 3</code>！"
    },
    {
      id: "mq19", num: 19, ch: "ch3",
      q: "引用数组元素时，数组元素下标不可以是（ ）。",
      opts: ["字符常量", "整型变量", "字符串", "算术表达式"],
      ans: 2,
      explain: "数组下标必须是<b>整型表达式</b>（包括整型变量、整型算术表达式、本质为 ASCII 整数的字符常量如 <code>a['A']</code>），但<b>绝不能是字符串</b>（字符串本质是地址/指针）！",
      pitfall: "字符常量如 <code>'0'</code>、<code>'A'</code> 在 C 语言里就是整数，作下标完全合法（如桶计数常见写法）。"
    },
    {
      id: "mq20", num: 20, ch: "ch2",
      q: "下列有关预处理命令的叙述，错误的是（ ）。",
      opts: ["预处理命令必须以字符 # 开头", "预处理命令不占用程序运行时间", "命令 #include &lt;文件名&gt; 和命令 #include \"文件名\" 作用完全相同", "宏名不一定要用大写英文字母"],
      ans: 2,
      explain: "<b>C 错误！</b><code>&lt; &gt;</code> 直接在系统标准目录查找；<code>\" \"</code> 先在当前源文件目录查找，找不到再去系统目录查找，两者查找路径不同！",
      pitfall: "D 是正确的：宏名习惯用大写只是编程规范，小写语法上也完全合法。"
    }
  ],

  reads: [
    {
      id: "mr01", num: 1, ch: "ch2",
      title: "阅读题 1（read1.png · 值传递机制）",
      code: `void fun(int x, int y)\n{\n    x = 0; y = 0;\n    printf("%d,%d\\n", x, y);\n}\n\nint main()\n{\n    int a = 5, b = 6;\n    fun(a, b);\n    printf("%d,%d\\n", a, b);\n}`,
      lines: [
        { label: "第 1 行输出", ans: ["0,0"] },
        { label: "第 2 行输出", ans: ["5,6"] }
      ],
      explain: "① 调用 <code>fun(a, b)</code> 是<b>单向值传递</b>，形参 <code>x, y</code> 各自在函数内被改为 0，第一行打印 <code>0,0</code>。<br>② 返回 <code>main()</code> 后，实参 <code>a, b</code> 纹丝不动，第二行仍打印 <code>5,6</code>！",
      pitfall: "注意逗号是英文逗号且中间<b>没有空格</b>：<code>0,0</code> 和 <code>5,6</code>。"
    },
    {
      id: "mr02", num: 2, ch: "ch2",
      title: "阅读题 2（read2.png · static 静态局部变量）",
      code: `void proc(int a);\nint main()\n{\n    proc(10);\n    proc(10);\n}\n\nvoid proc(int a)\n{\n    static int y;\n    y = y + a;\n    printf("%d,%d\\n", a, y);\n}`,
      lines: [
        { label: "第 1 行输出", ans: ["10,10"] },
        { label: "第 2 行输出", ans: ["10,20"] }
      ],
      explain: "① <code>static int y;</code> 未显式赋初值时<b>系统自动初始化为 0</b>，且只初始化一次。<br>② 第 1 次 <code>proc(10)</code>：<code>y = 0 + 10 = 10</code>，输出 <code>10,10</code>。<br>③ 第 2 次 <code>proc(10)</code>：<code>y</code> 保留上次的值 10，<code>y = 10 + 10 = 20</code>，输出 <code>10,20</code>！",
      pitfall: "很多同学忘了 <code>static</code> 不写初值默认是 0，或者忘了第二次调用不重置。"
    }
  ],

  fills: [
    {
      id: "mf01", num: 1, cat: "循环结构",
      title: "填空 1：求 1+2+...+n < 1000 时 n 的最大值及数列之和",
      desc: "输入样例：无 ｜ 输出样例：<code>n=44\tsum=990</code>（注意每个空的分号在框外！）",
      code: `#include <stdio.h>\nint main()\n{\n    int sum, n = 1;\n    ____(1)____;\n    while ( sum < 1000 )\n    {\n        ____(2)____;\n        n++;\n    }\n    n--;\n    sum = ____(3)____ ;\n    printf("n=%d\\tsum=%d\\n", n - 1, sum);\n}`,
      blanks: [
        { label: "空 (1)", ans: ["sum=0", "sum = 0"], hint: "累加器 sum 必须先初始化为 0" },
        { label: "空 (2)", ans: ["sum+=n", "sum=sum+n", "sum = sum + n", "sum += n"], hint: "把当前项 n 累加进 sum" },
        { label: "空 (3)", ans: ["sum-n", "sum - n"], hint: "退出循环并执行 n-- 后，n 正好是多加进去的那一项（45）！" }
      ],
      explain: "① 跟踪临界点：加完 44 时 <code>sum=990 (&lt;1000)</code>，<code>n</code> 变 45；下轮又把 <b>45</b> 加了进去使 <code>sum=1035</code>，<code>n</code> 变 46 后退出循环。<br>② 紧接着 <code>n--</code> 把 <code>n</code> 退回 <b>45</b>（正好是多加的那一项），所以空 (3) 填 <code>sum - n</code> 把 45 减掉还原成 <code>990</code>！<br>③ 最后 <code>printf</code> 输出 <code>n - 1</code>（即 <code>45 - 1 = 44</code>）与 <code>sum</code>（<code>990</code>）。",
      pitfall: "空 (3) 极易错填 <code>sum - n + 1</code>！一定要跟着 <code>n++</code> → <code>n--</code> 走一遍临界值 44 和 45！"
    },
    {
      id: "mf02", num: 2, cat: "函数与循环",
      title: "填空 2：自定义函数 fun(a) 返回正整数的位数（暗藏 int i=1 陷阱！）",
      desc: "输入样例：<code>123</code> ｜ 输出样例：<code>123的位数是3</code>（注意：空 1、空 3 框外有分号，空 2 框外无分号！）",
      code: `#include <stdio.h>\nint main()\n{\n    int a, k;\n    ____(1)____;\n    printf("请输入一个正整数: ");\n    scanf("%d", &a);\n    k = fun(a);\n    printf("%d的位数是%d\\n", a, k);\n}\n\n// fun 函数的定义\n____(2)____\n{\n    int i = 1;\n    while (a) {\n        a = a / 10;\n        i++;\n    }\n    ____(3)____;\n}`,
      blanks: [
        { label: "空 (1)", ans: ["int fun(int a)", "int fun(int)"], hint: "fun 定义在 main 下面，必须先写函数原型声明（框外已有分号）" },
        { label: "空 (2)", ans: ["int fun(int a)"], hint: "fun 函数首部定义（注意函数体里用的参数名是 a！）" },
        { label: "空 (3)", ans: ["return i-1", "return i - 1", "return (i-1)", "return(i-1)"], hint: "高危陷阱！看清前面是 int i = 1 而不是 0，123 跑完 3 轮后 i 等于 4！" }
      ],
      explain: "① <code>fun</code> 定义在 <code>main()</code> 之后，所以空 (1) 在 <code>main()</code> 顶部写函数声明 <code>int fun(int a)</code>（也可 <code>int fun(int)</code>）。<br>② 空 (2) 写函数首部 <code>int fun(int a)</code>（函数体里变量名是 <code>a</code>）。<br>③ <b>头号坑在空 (3)</b>：题目故意给了 <code>int i = 1;</code>！输入 <code>123</code> 循环 3 次后 <code>i</code> 变成 4，因此必须 <code>return i - 1</code> 才能返回 3！",
      pitfall: "不看上下文顺手填 <code>return i</code> 直接扣光！机考填空题一定要盯死已给变量的初值！"
    }
  ],

  progs: [
    {
      id: "mp01", num: 1,
      title: "编程 1（prog1）：按序输出 A-Z 前 n 个字母",
      desc: "输入一个整数 <code>n</code>，按序输出 <code>A-Z</code> 中前 <code>n</code> 个字母，每个字母后带 <b>2 个空格</b>。",
      sampleIn: "5",
      sampleOut: "A  B  C  D  E",
      starter: `#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf("%d", &n);\n    // TODO: 按序输出前 n 个大写字母，每个字母后带 2 个空格\n    \n    return 0;\n}\n`,
      cases: [
        { input: "5", expected: "A  B  C  D  E" },
        { input: "1", expected: "A" },
        { input: "10", expected: "A  B  C  D  E  F  G  H  I  J", hidden: true }
      ],
      blankCode: `int n;\nscanf("%d", &n);\nfor (int i = 0; i < n; i++) {\n    printf("____(1)____", ____(2)____);\n}`,
      blanks: [
        { label: "空 (1)", ans: ["%c  "], hint: "输出字符并在后面跟 2 个空格（注意敲 2 个空格）" },
        { label: "空 (2)", ans: ["'A'+i", "'A' + i", "65+i"], hint: "第 i 个大写字母的 ASCII 表达式" }
      ],
      solution: `#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) {\n        printf("%c  ", 'A' + i);\n    }\n    printf("\\n");\n    return 0;\n}\n`,
      pitfall: "看清题干要求「每个字母后带 <b>2 个空格</b>」，别只打 1 个空格！"
    },
    {
      id: "mp02", num: 2,
      title: "编程 2（prog2）：用数组 b 保存并输出 Fibonacci 数列前 n 项",
      desc: "输入一个整数 <code>n</code>（<code>1 &lt;= n &lt;= 30</code>），用数组 <code>b</code> 保存 Fibonacci 数列的前 <code>n</code> 项（1, 1, 2, 3, 5, 8……），并输出（每项之后空 1 格；各项必须存在数组 <code>b</code> 中）。",
      sampleIn: "10",
      sampleOut: "1 1 2 3 5 8 13 21 34 55",
      starter: `#include <stdio.h>\n\nint main(void) {\n    int n, b[35];\n    scanf("%d", &n);\n    // TODO: 用数组 b 保存并输出 Fibonacci 数列前 n 项（每项后空 1 格）\n    \n    return 0;\n}\n`,
      cases: [
        { input: "10", expected: "1 1 2 3 5 8 13 21 34 55" },
        { input: "1", expected: "1" },
        { input: "15", expected: "1 1 2 3 5 8 13 21 34 55 89 144 233 377 610", hidden: true }
      ],
      blankCode: `int n, b[35];\nscanf("%d", &n);\nb[0] = 1; b[1] = 1;\nfor (int i = 2; i < n; i++) {\n    ____(1)____;\n}\nfor (int i = 0; i < n; i++) printf("____(2)____", b[i]);`,
      blanks: [
        { label: "空 (1)", ans: ["b[i]=b[i-1]+b[i-2]", "b[i] = b[i-1] + b[i-2]", "b[i]=b[i-2]+b[i-1]"], hint: "后一项等于前两项之和" },
        { label: "空 (2)", ans: ["%d "], hint: "每项之后空 1 格" }
      ],
      solution: `#include <stdio.h>\n\nint main(void) {\n    int n, b[35];\n    scanf("%d", &n);\n    b[0] = 1;\n    b[1] = 1;\n    for (int i = 2; i < n; i++) {\n        b[i] = b[i - 1] + b[i - 2];\n    }\n    for (int i = 0; i < n; i++) {\n        printf("%d ", b[i]);\n    }\n    printf("\\n");\n    return 0;\n}\n`,
      pitfall: "题干明确要求「各项必须存在数组 <code>b</code> 中」（判分可能检查数组使用），且数组至少开 <code>b[30]</code> 以上；<code>F(30) = 832040</code>，<code>int</code> 完全装得下。"
    },
    {
      id: "mp03", num: 3,
      title: "编程 3（prog3）：实现 conv 函数提取多个字符串中的整数",
      desc: "第一行输入正整数 <code>n</code>，第二行输入 <code>n</code> 个不超过 20 个字符的字符串（空格间隔，每个字符串中数字字符个数为 0~10 个）。实现并调用 <code>conv</code> 函数提取每个字符串里的所有数字字符组装成整数，整数间以 <b>2 个空格</b> 间隔输出。<br><span style='font-size:12.5px;color:var(--muted);'>（注：实拍原图顶部关于 conv 函数名的具体原型描述被向上滚出视野，此处按常见 PTA 签名 <code>long long conv(const char s[])</code> 实现。）</span>",
      sampleIn: "4\nafd0d1cd2vda3cd43fd !zdcdvdacd   a2b0d1c3d4v5d6a7c8d9       3$2456#7",
      sampleOut: "12343  0  2013456789  324567",
      starter: `#include <stdio.h>\n\nlong long conv(const char s[]) {\n    // TODO: 提取字符串 s 中的数字字符拼成整数并返回\n    \n}\n\nint main(void) {\n    int n;\n    char s[25];\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) {\n        scanf("%s", s);\n        if (i > 0) printf("  ");\n        printf("%lld", conv(s));\n    }\n    printf("\\n");\n    return 0;\n}\n`,
      cases: [
        { input: "4\nafd0d1cd2vda3cd43fd !zdcdvdacd   a2b0d1c3d4v5d6a7c8d9       3$2456#7", expected: "12343  0  2013456789  324567" },
        { input: "2\nabc 9x8y7", expected: "0  987" },
        { input: "3\n00a05 b9999999999c x1", expected: "5  9999999999  1", hidden: true }
      ],
      blankCode: `long long conv(const char s[]) {\n    long long x = 0;\n    for (int i = 0; s[i] != '\\0'; i++) {\n        if (____(1)____)\n            x = ____(2)____;\n    }\n    return x;\n}`,
      blanks: [
        { label: "空 (1)", ans: ["s[i]>='0'&&s[i]<='9'", "'0'<=s[i]&&s[i]<='9'"], hint: "判断当前字符是否为数字字符" },
        { label: "空 (2)", ans: ["x*10+s[i]-'0'", "x*10+(s[i]-'0')"], hint: "十进制累乘累加" }
      ],
      solution: `#include <stdio.h>\n\nlong long conv(const char s[]) {\n    long long x = 0;\n    for (int i = 0; s[i] != '\\0'; i++) {\n        if (s[i] >= '0' && s[i] <= '9') {\n            x = x * 10 + (s[i] - '0');\n        }\n    }\n    return x;\n}\n\nint main(void) {\n    int n;\n    char s[25];\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) {\n        scanf("%s", s);\n        if (i > 0) printf("  ");\n        printf("%lld", conv(s));\n    }\n    printf("\\n");\n    return 0;\n}\n`,
      pitfall: "① 题目说数字字符最多 <b>10 个</b>（最大可达 9999999999，超出 32 位 <code>int</code> 上限 2147483647），用 <code>long long</code> 和 <code>%lld</code> 才绝对不溢出！<br>② 必须实现并调用 <code>conv</code> 函数，否则按题干规定不得分！"
    },
    {
      id: "mp04", num: 4,
      title: "编程 4（prog4）：多行字符串统计不同英文字母个数（遇 end 结束）",
      desc: "输入若干行由英文字母和其他符号组成的字符串（每行长度 <= 128，可能含空格），统计这些字符串中共包含了多少个<b>不同</b>的英文字母。当输入字符串为 <code>end</code> 时结束输入且不统计 <code>end</code>。同一字母大小写视为不同字母。",
      sampleIn: "Hello Wo\nSlas\nend",
      sampleOut: "8",
      starter: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[140];\n    // TODO: 逐行读入直到遇到 "end"，统计不同英文字母个数（区分大小写）\n    \n    return 0;\n}\n`,
      cases: [
        { input: "Hello Wo\nSlas\nend", expected: "8" },
        { input: "AaBb\nAa\nend", expected: "4" },
        { input: "12345 !@#\nend", expected: "0", hidden: true }
      ],
      blankCode: `char line[140];\nint seen[128] = {0};\nwhile (fgets(line, sizeof(line), stdin)) {\n    size_t len = strlen(line);\n    while (len > 0 && (line[len-1] == '\\n' || line[len-1] == '\\r')) line[--len] = '\\0';\n    if (____(1)____) break;\n    for (size_t i = 0; i < len; i++) {\n        unsigned char c = (unsigned char)line[i];\n        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) ____(2)____;\n    }\n}`,
      blanks: [
        { label: "空 (1)", ans: ['strcmp(line,"end")==0', 'strcmp(line, "end") == 0', '!strcmp(line,"end")', '0==strcmp(line,"end")'], hint: "判断整行内容是否为 \"end\"（千万不能写 line == \"end\"！）" },
        { label: "空 (2)", ans: ["seen[c]=1", "seen[c] = 1"], hint: "用 ASCII 桶标记该字母出现过（去重关键！）" }
      ],
      solution: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[140];\n    int seen[128] = {0};\n    while (fgets(line, sizeof(line), stdin)) {\n        size_t len = strlen(line);\n        while (len > 0 && (line[len - 1] == '\\n' || line[len - 1] == '\\r')) {\n            line[--len] = '\\0';\n        }\n        if (strcmp(line, "end") == 0) break;\n        for (size_t i = 0; i < len; i++) {\n            unsigned char c = (unsigned char)line[i];\n            if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {\n                seen[c] = 1;\n            }\n        }\n    }\n    int cnt = 0;\n    for (int i = 0; i < 128; i++) cnt += seen[i];\n    printf("%d\\n", cnt);\n    return 0;\n}\n`,
      pitfall: "① 每行里可能有空格（如样例 <code>Hello Wo</code>），所以必须用 <code>fgets</code> 读整行并去掉行尾 <code>\\n/\\r</code>！<br>② 比较字符串是否等于 <code>\"end\"</code> 必须用 <code>strcmp(line, \"end\") == 0</code>，绝不能写 <code>line == \"end\"</code>！<br>③ 用 <code>seen[c] = 1</code> 标记去重，最后统计 <code>seen</code> 里 1 的总数即可自动区分大小写！"
    }
  ]
};
