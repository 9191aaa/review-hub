// ==================== C 语言互动教材 · 第 1～5 章数据（基础 → 运算 → 分支 → 循环 → 函数） ====================
window.C_CHAPTERS_PART1 = [
  // ==================== 第 1 章：第一个 C 程序与输入输出 ====================
  {
    id: "c1",
    num: 1,
    title: "第一个 C 程序与输入输出",
    shortTitle: "第一个程序",
    subtitle: "拆开 Hello World · 变量内存盒子 · scanf 的 & 与换行坑",
    checklist: [
      "不看模板能手写出完整的 #include <stdio.h> 与 int main(void) 框架",
      "分清 int / double / char / 字符串常量（特别是 '0'、0、'\\0'、\"A\" 与 'A'）",
      "使用 scanf 读数时不再漏 &，能避开 %d 后接 %c 吃到回车的大坑"
    ],
    lessons: [
      {
        id: "c1/1",
        code: "1.1",
        title: "Hello World：拆开你的第一行 C 代码",
        summary: "电脑不会猜你的意思：头文件、main 入口、双引号、分号，少一个都会直接报错。",
        intuition: [
          "写 C 语言就像给一台极其死板的工厂机器下指令：你少写一个英文分号 <code>;</code>，或者把 <code>printf</code> 首字母大写成 <code>Printf</code>，它不会猜你想干嘛，而是直接停工报错。",
          "好消息是，<b>报错信息（红色字）不是在骂你，而是在告诉你哪一行、少了什么零件</b>。学会故意把代码拆坏、看懂 GCC 报错，你就不怕上机调试了。"
        ],
        playground: {
          title: "图 · 亲手把第一行 C 代码拆坏再修好",
          type: "token_breaker",
          goals: [
            "删掉或改坏末尾分号 ; 看报错",
            "把 printf 改成大写的 Printf",
            "把双引号 \" 改成单引号或删掉",
            "修改输出文字并用本机 GCC 真跑一次"
          ],
          config: {
            template: "#include <stdio.h>\n\nint main(void) {\n    {{LINE}}\n    return 0;\n}\n",
            okDiag: "✅ 语法完全合法！点蓝色虚线块故意拆坏它，再点「用本机 GCC 真跑一次」亲眼看真实编译器报错。",
            tokens: [
              {
                kind: "cycle",
                variants: [
                  { text: "printf", ok: true },
                  { text: "Printf", ok: false, diag: "❌ <b>大小写错误！</b>C 语言严格区分大小写，<code>Printf</code> 是未定义标识符，标准库里只有全小写的 <code>printf</code>。" },
                  { text: "", display: "（删掉 printf）", ok: false, diag: "❌ <b>缺少函数名！</b>光写 <code>(\"Hello\")</code> 编译器不知道你要调用什么函数。" }
                ]
              },
              { kind: "static", text: "(" },
              {
                kind: "cycle",
                variants: [
                  { text: "\"", ok: true },
                  { text: "'", ok: false, diag: "❌ <b>引号用错！</b>在 C 语言里，双引号 <code>\"...\"</code> 才是字符串；单引号 <code>'A'</code> 只能包<b>单个字符</b>！" },
                  { text: "", display: "（删掉引号）", ok: false, diag: "❌ <b>没有引号！</b>编译器会把 Hello 当成变量名去找，结果报 <code>undeclared</code>。" }
                ]
              },
              { kind: "input", defaultVal: "Hello World!\\n", width: 155 },
              { kind: "static", text: "\")" },
              {
                kind: "cycle",
                variants: [
                  { text: ";", ok: true },
                  { text: "", display: "（删掉分号）", ok: false, diag: "❌ <b>漏写分号！</b>GCC 往往会在<b>下一行</b> <code>return 0;</code> 前报 <code>expected ';' before 'return'</code>——记住：报分号错时先看上一行！" },
                  { text: "；", display: "；(中文分号)", ok: false, diag: "❌ <b>混入中文标点！</b>全角分号 <code>；</code> 会触发 <code>stray '\\357'</code> 乱码报错，代码里所有符号必须是英文半角！" }
                ]
              }
            ],
            goalChecks: [
              st => st[5] !== 0,
              st => st[0] === 1,
              st => st[2] !== 0,
              st => st[3] !== "Hello World!\\n"
            ]
          }
        },
        callouts: [
          { kind: "warn", title: "反例避坑：printf(\"1 + 2\") vs printf(\"%d\", 1 + 2)", body: "写在双引号里的 <code>\"1 + 2\"</code> 只是 5 个普通字符，原样打印 <code>1 + 2</code>；想要让电脑算出来再打印，必须用占位符：<code>printf(\"%d\\n\", 1 + 2);</code> 才会输出 <code>3</code>。" },
          { kind: "insight", title: "核心洞察：看 GCC 报错先看「行号 + 第一条 error」", body: "一条语法错（比如漏分号）常引发后面一连串假报错。修 bug 时永远<b>只盯第一条 error</b>，修完重编，后面的红字常会自动消失。" }
        ],
        microLab: {
          title: "微实验：对比直接打印文字、算术结果与换行符 \\n",
          desc: "试试删掉第一行的 <code>\\n</code> 再点运行，看看两行输出怎么粘在一起！",
          starter: `#include <stdio.h>

int main(void) {
    printf("1 + 2 = ");
    printf("%d\\n", 1 + 2);
    printf("Welcome to XMU!\\n");
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "printf()",
            badge: "<stdio.h>",
            syntax: "printf(\"格式串\", 变量1, 变量2, ...);",
            params: "按格式串把内容打印到标准输出（屏幕）。常用占位符：%d 整数、%f/%lf 小数、%c 字符、%s 字符串。",
            ret: "返回成功输出的字符个数（平时很少用，但考试选择题偶有出现）。",
            tip: "PTA 评测严格比对每一个空格和换行，不要多打印 \"请输入：\" 之类题目没要求的提示语！",
            sample: `#include <stdio.h>\nint main(void) {\n    printf("A=%d, B=%.2f\\n", 10, 3.14159);\n    return 0;\n}\n`
          },
          {
            name: "main()",
            badge: "程序入口",
            syntax: "int main(void) { ... return 0; }",
            params: "无论代码有多长，C 程序永远从 main() 的第一句开始执行。",
            ret: "return 0; 告诉操作系统和 OJ 评测机「程序正常结束」。",
            tip: "不要写 void main()（非标准），现代评测机和 GCC 统一要求 int main(void) + return 0;。"
          }
        ],
        stepper: {
          title: "例子：一步步看 C 程序从 main() 走到 return 0",
          code: [
            "#include <stdio.h>",
            "int main(void) {",
            "    printf(\"Hello \");",
            "    printf(\"C99!\\n\");",
            "    printf(\"2 + 3 = %d\\n\", 2 + 3);",
            "    return 0;",
            "}"
          ],
          steps: [
            { line: 2, explain: "程序启动，找到唯一入口函数 main()。", vars: [], out: "" },
            { line: 3, explain: "打印 \"Hello \"（注意末尾没有 \\n，光标留在同一行）。", vars: [], out: "Hello " },
            { line: 4, explain: "紧接着上一行打印 \"C99!\" 并因为 \\n 换到下一行。", vars: [], out: "Hello C99!\n" },
            { line: 5, explain: "先算 2 + 3 = 5，再把 5 塞进 %d 占位符打印出来。", vars: [], out: "Hello C99!\n2 + 3 = 5\n" },
            { line: 6, explain: "返回 0 给操作系统，程序正常结束。", vars: [], out: "Hello C99!\n2 + 3 = 5\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    printf("AB\\nCD");
    printf("EF\\n");
    printf("%d", 10 + 20);
    return 0;
}`,
          expected: "AB\nCDEF\n30",
          explain: "第一行打印 AB 后换行打印 CD（但 CD 后没有 \\n），所以第二句的 EF 会紧贴在 CD 后面变成 CDEF，然后换行再打印 30。"
        },
        exercises: [
          {
            id: "ex_c1_1_1",
            tag: "填空",
            title: "补全你的第一个两行输出程序",
            desc: "在已有代码基础上，再补一行 <code>printf</code>，让程序依次输出两行：第一行 <code>Hello C!</code>，第二行 <code>XMU 2026</code>。",
            sampleIn: "",
            sampleOut: "Hello C!\nXMU 2026",
            starter: `#include <stdio.h>

int main(void) {
    printf("Hello C!\\n");
    // 在下面补一行 printf 输出 XMU 2026 并换行

    return 0;
}
`,
            hints: [
              "照着上一行的格式写 printf(\"...\");，别忘了双引号、\\n 和末尾分号 ;。",
              "完整一行是：printf(\"XMU 2026\\n\");"
            ],
            solution: `#include <stdio.h>\n\nint main(void) {\n    printf("Hello C!\\n");\n    printf("XMU 2026\\n");\n    return 0;\n}\n`,
            cases: [{ input: "", expected: "Hello C!\nXMU 2026", hidden: false }]
          },
          {
            id: "ex_c1_1_2",
            tag: "独立写",
            title: "打印三行倒三角星号",
            desc: "不借助输入，独立写出完整 C 程序，按如下格式输出 3 行星号（第一行 3 个，第二行 2 个，第三行 1 个）。",
            sampleIn: "",
            sampleOut: "***\n**\n*",
            starter: `#include <stdio.h>

int main(void) {
    // 独立写出 3 行 printf

    return 0;
}
`,
            hints: [
              "每一行最后都要带 \\n 换行。",
              "依次打印 \"***\\n\"、\"**\\n\"、\"*\\n\" 即可。"
            ],
            solution: `#include <stdio.h>\n\nint main(void) {\n    printf("***\\n");\n    printf("**\\n");\n    printf("*\\n");\n    return 0;\n}\n`,
            cases: [{ input: "", expected: "***\n**\n*", hidden: false }]
          }
        ],
        mindCard: [
          "C 语言所有语句末尾必须加英文分号 <code>;</code>，漏分号时 GCC 常在<b>下一行</b>报错。",
          "双引号 <code>\"...\"</code> 装字符串，单引号 <code>'A'</code> 只能装单个字符；不要混进中文标点。",
          "PTA 机考评测严格逐字符比对输出，不要擅自多打提示语。"
        ],
        bridge: "现在程序会说话了，但它说的话全是写死的。下一节我们学习「变量与数据类型」，让电脑把数据存进内存盒子！"
      },
      {
        id: "c1/2",
        code: "1.2",
        title: "变量与基本类型：int、double、char 的内存盒子",
        summary: "在 C 语言里，变量不是随便贴的便利贴，而是「先定好尺寸和类型、再往里装值」的固定内存盒子。",
        intuition: [
          "和 Python 不同，C 语言是<b>静态强类型</b>语言：你必须先告诉编译器「我要开一个 <code>int</code> 整数盒子（4 字节）」还是「一个 <code>double</code> 小数盒子（8 字节）」，然后才能往里塞数。",
          "最容易混淆的细节是 <code>char</code>：它本质上存的是一个 <b>0~127 的 ASCII 整数</b>！所以 <code>'A'</code> 是 65、<code>'a'</code> 是 97、<code>'0'</code> 是 48——这在后面的字符串题里几乎天天用。"
        ],
        playground: {
          title: "图 · 给 8 个 C 常量分清类型盒子（重点盯防 '0' 和 \"A\"）",
          type: "c1_types",
          goals: [
            "正确分拣陷阱值 '0'（它是 char 不是 int！）",
            "正确分拣 \"A\"（双引号是字符串不是 char！）",
            "正确分拣 '\\0'（空字符结束符）",
            "把全部 8 个值准确放进对应类型盒子"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：未初始化的局部变量里不是 0，是随机垃圾值！", body: "写 <code>int sum;</code> 而不写 <code>= 0</code>，盒子里面留着上个程序用剩的随机内存数！<b>累加器/计数器定义时必须初始化为 0</b>（<code>int sum = 0;</code>）。" },
          { kind: "insight", title: "核心洞察：把 double 塞进 int 会直接砍掉小数（不是四舍五入）", body: "<code>int x = 3.99;</code> 存进去的是 <b>3</b>，小数部分直接截断丢弃！小数运算在考试中默认用 <code>double</code>（精度远高于 <code>float</code>）。" }
        ],
        microLab: {
          title: "微实验：观察 int 截断、char 的 ASCII 码和 sizeof 字节数",
          desc: "运行看看 <code>'A' + 32</code> 为什么变成了 <code>'a'</code>，<code>'7' - '0'</code> 为什么变成了整数 <code>7</code>！",
          starter: `#include <stdio.h>

int main(void) {
    int cut = 3.99;
    char ch = 'A';
    char digit = '7';
    printf("3.99 塞进 int = %d\\n", cut);
    printf("'A' 的 ASCII = %d, 加32变成字符 = %c\\n", ch, ch + 32);
    printf("'7' - '0' = %d\\n", digit - '0');
    printf("sizeof(int)=%zu, sizeof(double)=%zu, sizeof(char)=%zu\\n",
           sizeof(int), sizeof(double), sizeof(char));
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "sizeof()",
            badge: "运算符",
            syntax: "sizeof(类型或变量)",
            params: "计算某类型或变量占用多少字节内存（如 int 通常 4 字节，double 8 字节，char 1 字节）。",
            ret: "返回无符号整型（size_t），printf 打印可用 %zu 或 (int)sizeof(...) 配 %d。",
            tip: "sizeof 是编译阶段就能算出来的「运算符」，不是函数！"
          },
          {
            name: "格式占位符",
            badge: "printf/scanf",
            syntax: "%d (int) | %ld/%lld (long long) | %.2f (double输出) | %c (char)",
            params: "printf 打印 float 和 double 都可以用 %f（%.2f 保留两位小数）；但 scanf 读 double 必须写 %lf！",
            ret: "按指定类型解释变量内存并格式化输出。",
            tip: "用 %d 去打印 double 或反过来，输出会变成完全离谱的乱数！"
          }
        ],
        stepper: {
          title: "例子：一步步看变量赋值与经典「两变量交换」",
          code: [
            "int a = 10, b = 20;",
            "int t = a;",
            "a = b;",
            "b = t;",
            "printf(\"%d %d\\n\", a, b);"
          ],
          steps: [
            { line: 1, explain: "开两个 int 盒子：a 装 10，b 装 20。", vars: [{ name: "a", type: "int", val: "10", changed: true }, { name: "b", type: "int", val: "20", changed: true }], out: "" },
            { line: 2, explain: "开临时盒子 t，把 a 的值 10 备份进去（防止等会儿覆盖丢失）。", vars: [{ name: "a", type: "int", val: "10" }, { name: "b", type: "int", val: "20" }, { name: "t", type: "int", val: "10", changed: true }], out: "" },
            { line: 3, explain: "把 b 的值 20 放进 a（此时 a 原来的 10 被覆盖，幸好 t 里有备份）。", vars: [{ name: "a", type: "int", val: "20", changed: true }, { name: "b", type: "int", val: "20" }, { name: "t", type: "int", val: "10" }], out: "" },
            { line: 4, explain: "把备份 t(10) 放进 b，交换完成！", vars: [{ name: "a", type: "int", val: "20" }, { name: "b", type: "int", val: "10", changed: true }, { name: "t", type: "int", val: "10" }], out: "" },
            { line: 5, explain: "打印结果：20 10。", vars: [{ name: "a", type: "int", val: "20" }, { name: "b", type: "int", val: "10" }, { name: "t", type: "int", val: "10" }], out: "20 10\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    char c = 'a';
    int d = '5' - '0';
    printf("%c %d\\n", c - 32, d + 10);
    return 0;
}`,
          expected: "A 15",
          explain: "'a'(97) - 32 = 65，按 %c 打印是 'A'；'5' - '0' = 5，5 + 10 = 15。"
        },
        exercises: [
          {
            id: "ex_c1_2_1",
            tag: "填空",
            title: "计算购物总价（保留 2 位小数）",
            desc: "已知单价 <code>price = 12.5</code>，数量 <code>count = 3</code>，补全计算总价 <code>total</code> 并保留 2 位小数输出（输出 <code>37.50</code>）。",
            sampleIn: "",
            sampleOut: "37.50",
            starter: `#include <stdio.h>

int main(void) {
    double price = 12.5;
    int count = 3;
    // 在下面计算 total 并用 %.2f 输出

    return 0;
}
`,
            hints: [
              "定义 double total = price * count;",
              "输出语句：printf(\"%.2f\\n\", total);"
            ],
            solution: `#include <stdio.h>\n\nint main(void) {\n    double price = 12.5;\n    int count = 3;\n    double total = price * count;\n    printf("%.2f\\n", total);\n    return 0;\n}\n`,
            cases: [{ input: "", expected: "37.50", hidden: false }]
          },
          {
            id: "ex_c1_2_2",
            tag: "独立写",
            title: "小写字母转大写字母",
            desc: "读入一个小写英文字母，输出它对应的大写字母以及该大写字母的 ASCII 码值（中间用 1 个空格隔开）。",
            sampleIn: "c",
            sampleOut: "C 67",
            starter: `#include <stdio.h>

int main(void) {
    char ch;
    scanf("%c", &ch);
    // 计算大写字母并按格式输出

    return 0;
}
`,
            hints: [
              "小写字母比对应大写字母的 ASCII 码大 32，或者写成 ch - 'a' + 'A'。",
              "同一个 char 变量，用 %c 打出字母，用 %d 打出它的 ASCII 整数。"
            ],
            solution: `#include <stdio.h>\n\nint main(void) {\n    char ch;\n    scanf("%c", &ch);\n    char up = ch - 32;\n    printf("%c %d\\n", up, up);\n    return 0;\n}\n`,
            cases: [
              { input: "c\n", expected: "C 67", hidden: false },
              { input: "a\n", expected: "A 65", hidden: false },
              { input: "z\n", expected: "Z 90", hidden: true }
            ]
          }
        ],
        mindCard: [
          "局部累加器/计数器定义时一定初始化（如 <code>int sum = 0;</code>），否则里面是随机垃圾值。",
          "<code>'0'</code>（48）≠ <code>0</code> ≠ <code>'\\0'</code>（空字符）；大写转小写 <code>+32</code>，字符数字转整数 <code>-'0'</code>。",
          "浮点变量优先用 <code>double</code>，保留 2 位小数输出用 <code>%.2f</code>。"
        ],
        bridge: "刚才练习 2 我们已经偷偷用到了 scanf。但 scanf 是 C 语言新手挂科率最高的坑——下一节专门把它拆透！"
      },
      {
        id: "c1/3",
        code: "1.3",
        title: "scanf 输入：避开漏写 & 与吃回车的头号惨案",
        summary: "为什么 printf 不加 & 而 scanf 必须加 &？为什么 %d 后面紧跟 %c 会读到空气？",
        intuition: [
          "<code>printf</code> 只需要知道变量的<b>值</b>是多少；而 <code>scanf</code> 要把键盘敲进来的数据<b>塞进你的内存盒子</b>，它必须知道盒子的<b>门牌号（内存地址）</b>——这就是取地址符 <code>&amp;</code> 的作用！",
          "另外，键盘按下的回车键 <code>'\\n'</code> 也是一个实实在在的字符。<code>%d</code> 会自动跳过空白和回车，但 <code>%c</code> 不会跳过，会一把把你上一次敲完数字按的回车吞掉！"
        ],
        playground: {
          title: "图 · 拆坏 scanf 看看最常见的 3 种致命失误",
          type: "token_breaker",
          goals: [
            "故意删掉 & 看看 GCC 警告与崩溃风险",
            "把读 double 的 %lf 改成 %f 或 %d",
            "把格式串里加上多余的逗号或 \\n",
            "改回正确写法并用本机 GCC 真实测试输入"
          ],
          config: {
            template: "#include <stdio.h>\n\nint main(void) {\n    double x = 0;\n    {{LINE}}\n    printf(\"读到了: %.2f\\n\", x);\n    return 0;\n}\n",
            stdin: "3.14\n",
            okDiag: "✅ 正确！读 double 必须用 <code>%lf</code> 且变量前必须加 <code>&x</code>。点蓝色块体验经典翻车现场！",
            tokens: [
              { kind: "static", text: "scanf(\"" },
              {
                kind: "cycle",
                variants: [
                  { text: "%lf", ok: true },
                  { text: "%f", ok: false, diag: "❌ <b>double 用了 %f！</b>在 <code>scanf</code> 里 <code>%f</code> 是给 4 字节 float 用的，读 8 字节 double 必须写 <code>%lf</code>（否则数值错乱或读出 0.00）！" },
                  { text: "%d", ok: false, diag: "❌ <b>类型完全错配！</b>用 <code>%d</code> 往 double 内存里塞整数，读出来的浮点值会变成垃圾！" }
                ]
              },
              {
                kind: "cycle",
                variants: [
                  { text: "", display: "（无多余字符）", ok: true },
                  { text: "\\n", ok: false, diag: "⚠️ <b>scanf 末尾加 \\n 陷阱！</b>在交互键盘里会让程序卡住等你再输入一个非空白字符才肯结束。" },
                  { text: ",", ok: false, diag: "⚠️ <b>格式串里多了逗号！</b>如果你写了逗号，输入时也必须原样敲逗号，否则读不到后面的数！" }
                ]
              },
              { kind: "static", text: "\", " },
              {
                kind: "cycle",
                variants: [
                  { text: "&x", ok: true },
                  { text: "x", ok: false, diag: "💥 <b>新手头号惨案：漏写 &！</b>把变量的值当内存地址写入，运行时会直接崩溃（段错误 / RE）！" }
                ]
              },
              { kind: "static", text: ");" }
            ],
            goalChecks: [
              st => st[4] === 1,
              st => st[1] !== 0,
              st => st[2] !== 0,
              st => st[1] === 0 && st[2] === 0 && st[4] === 0
            ]
          }
        },
        callouts: [
          { kind: "warn", title: "反例避坑：%d 后面接 %c 必加一个空格！", body: "如果你输入 <code>10</code> 回车再输入 <code>A</code>，写 <code>scanf(\"%d%c\", &n, &ch);</code> 会让 <code>ch</code> 读到回车 <code>'\\n'</code>！<br/>✅ 救命写法：在 <code>%c</code> 前面加一个空格：<code>scanf(\"%d %c\", &n, &ch);</code>（空格会自动吃掉前面所有空白和回车）。" },
          { kind: "insight", title: "核心洞察：什么时候不加 &？", body: "只有当你读入<b>字符串到字符数组</b>（<code>char s[50]; scanf(\"%s\", s);</code>）或传入<b>本身已经是指针</b>的变量时，才不加 <code>&</code>；普通 <code>int / double / char</code> 一律加 <code>&</code>！" }
        ],
        microLab: {
          title: "微实验：亲眼见证 %d 后接 %c 吃掉回车，再加空格修复它",
          desc: "下面输入里 <code>10</code> 和 <code>A</code> 之间隔着换行。先直接运行看 <code>ch</code> 读到了什么（ASCII 10 就是换行符！），再把 <code>%c</code> 前面加一个空格重跑！",
          starter: `#include <stdio.h>

int main(void) {
    int n;
    char ch;
    scanf("%d%c", &n, &ch);   // 试着改成 "%d %c" 再运行！
    printf("n=%d, ch的ASCII=%d, ch='%c'\\n", n, ch, ch);
    return 0;
}
`,
          stdin: "10\nA\n"
        },
        functions: [
          {
            name: "scanf()",
            badge: "<stdio.h>",
            syntax: "scanf(\"%d %lf %c\", &a, &b, &c);",
            params: "从标准输入按格式读取数据并写入对应内存地址。",
            ret: "返回成功读入的项数；读到文件末尾返回 EOF（常用于 while(scanf(\"%d\", &n) != EOF) 多组输入）。",
            tip: "读 double 必须用 %lf；读普通变量必加 &；%c 前面加空格可跳过残留回车！"
          }
        ],
        stepper: {
          title: "例子：一步步看输入缓冲区如何被 scanf 消耗",
          code: [
            "int a; double b;",
            "scanf(\"%d %lf\", &a, &b);",
            "printf(\"%d %.1f\\n\", a, b);"
          ],
          steps: [
            { line: 1, explain: "在内存里申请盒子 a（int）和 b（double），初始内容未定。", vars: [{ name: "a", type: "int", val: "?" }, { name: "b", type: "double", val: "?" }, { name: "输入缓冲区", type: "stdin", val: "\"42 3.5\\n\"" }], out: "" },
            { line: 2, explain: "scanf 按 &a 和 &b 的地址，从缓冲区依次拿走 42 和 3.5 填进盒子。", vars: [{ name: "a", type: "int", val: "42", changed: true }, { name: "b", type: "double", val: "3.5", changed: true }, { name: "输入缓冲区", type: "stdin", val: "\"\\n\"" }], out: "" },
            { line: 3, explain: "printf 按 %.1f 输出 1 位小数：42 3.5。", vars: [{ name: "a", type: "int", val: "42" }, { name: "b", type: "double", val: "3.5" }], out: "42 3.5\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    int a, b;
    scanf("%d,%d", &a, &b);
    printf("%d\\n", a + b);
    return 0;
}`,
          stdin: "12,34\n",
          expected: "46",
          explain: "输入恰好带逗号 12,34，与格式串 \"%d,%d\" 严格匹配，故 a=12, b=34，和为 46。"
        },
        exercises: [
          {
            id: "ex_c1_3_1",
            tag: "填空",
            title: "华氏温度转摄氏温度",
            desc: "读入一个实数华氏温度 <code>F</code>（double），按公式 <code>C = 5.0 * (F - 32) / 9.0</code> 计算摄氏温度，按 <code>Celsius = XX.XX</code>（保留 2 位小数）输出。",
            sampleIn: "100",
            sampleOut: "Celsius = 37.78",
            starter: `#include <stdio.h>

int main(void) {
    double f, c;
    // 用 scanf 读入 f，计算 c 并按格式输出

    return 0;
}
`,
            hints: [
              "double 读入用 scanf(\"%lf\", &f); 千万别漏 & 和 l！",
              "输出写成 printf(\"Celsius = %.2f\\n\", c); 注意等号两边各有 1 个空格。"
            ],
            solution: `#include <stdio.h>\n\nint main(void) {\n    double f, c;\n    scanf("%lf", &f);\n    c = 5.0 * (f - 32.0) / 9.0;\n    printf("Celsius = %.2f\\n", c);\n    return 0;\n}\n`,
            cases: [
              { input: "100\n", expected: "Celsius = 37.78", hidden: false },
              { input: "32\n", expected: "Celsius = 0.00", hidden: false },
              { input: "68.5\n", expected: "Celsius = 20.28", hidden: true }
            ]
          },
          {
            id: "ex_c1_3_2",
            tag: "独立写",
            title: "避开回车坑：先读整数再读字符",
            desc: "第一行输入一个整数 <code>n</code>，第二行输入一个字符 <code>ch</code>。输出 <code>ch</code> 和 <code>n * 2</code>（空格隔开）。",
            sampleIn: "15\nK",
            sampleOut: "K 30",
            starter: `#include <stdio.h>

int main(void) {
    int n;
    char ch;
    // 小心两行之间的回车！

    return 0;
}
`,
            hints: [
              "在 %c 前面加一个空格：scanf(\"%d %c\", &n, &ch); 就能自动吃掉中间的换行符。",
              "打印：printf(\"%c %d\\n\", ch, n * 2);"
            ],
            solution: `#include <stdio.h>\n\nint main(void) {\n    int n;\n    char ch;\n    scanf("%d %c", &n, &ch);\n    printf("%c %d\\n", ch, n * 2);\n    return 0;\n}\n`,
            cases: [
              { input: "15\nK\n", expected: "K 30", hidden: false },
              { input: "0\nZ\n", expected: "Z 0", hidden: false },
              { input: "-4\n#\n", expected: "# -8", hidden: true }
            ]
          }
        ],
        mindCard: [
          "<code>scanf</code> 读普通变量必加 <code>&</code>；读 <code>double</code> 必写 <code>%lf</code>。",
          "<code>%d</code> 后接 <code>%c</code> 时，永远写成 <code>\" %c\"</code>（前面带空格跳过回车）。",
          "格式串里除了占位符和空格，别乱加题目没要求的逗号或 <code>\\n</code>。"
        ],
        bridge: "第 1 章打完地基！先去挑战第 1 章出门考，或者直接进入第 2 章解锁 C 语言最坑的「整除 / 与自增 ++」！"
      }
    ],
    exitExam: {
      durationMin: 15,
      desc: "不看提示、限时 15 分钟完成 2 道输入输出基础题，由本机 GCC 评测全部测试点。",
      problems: [
        {
          id: "exam_c1_1",
          tag: "出门考 1",
          title: "矩形周长与面积",
          desc: "输入两个 double 实数表示矩形的长和宽，输出两行：第一行周长，第二行面积，均保留 2 位小数。",
          sampleIn: "3.5 2.0",
          sampleOut: "11.00\n7.00",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ double a,b; scanf("%lf%lf",&a,&b); printf("%.2f\\n%.2f\\n", 2*(a+b), a*b); return 0; }\n`,
          cases: [
            { input: "3.5 2.0\n", expected: "11.00\n7.00", hidden: false },
            { input: "1.25 4\n", expected: "10.50\n5.00", hidden: true },
            { input: "10 10\n", expected: "40.00\n100.00", hidden: true }
          ]
        },
        {
          id: "exam_c1_2",
          tag: "出门考 2",
          title: "字母移位密码",
          desc: "输入一个小写字母（保证在 'a'~'w' 之间）和一个整数 k（1~3），输出它往后移 k 位的字母。",
          sampleIn: "a 3",
          sampleOut: "d",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ char c; int k; scanf(" %c %d",&c,&k); printf("%c\\n", c+k); return 0; }\n`,
          cases: [
            { input: "a 3\n", expected: "d", hidden: false },
            { input: "m 2\n", expected: "o", hidden: true },
            { input: "w 3\n", expected: "z", hidden: true }
          ]
        }
      ]
    }
  },

  // ==================== 第 2 章：运算符、表达式与陷阱 ====================
  {
    id: "c2",
    num: 2,
    title: "运算符、表达式与陷阱",
    shortTitle: "运算符陷阱",
    subtitle: "整除 / 与取余 % · 强转 double · 自增 i++/++i 与短路求值",
    checklist: [
      "绝不再写出 1/2 * r * r 这种整除归零的 Bug",
      "用 % 和 / 轻松拆出任意整数的个位、十位、百位",
      "准确推演 i++ / ++i 以及 && / || 短路求值后每个变量的最终值"
    ],
    lessons: [
      {
        id: "c2/1",
        code: "2.1",
        title: "整除 /、取余 % 与强制类型转换",
        summary: "在 C 语言里，7 / 2 等于 3 而不是 3.5——这可能是期中考试扣分最多的一行算术。",
        intuition: [
          "C 语言的 <code>/</code> 运算符看人下菜碟：<b>两边都是整数时做「整除」（直接砍掉小数）；只要有一边是小数（如 <code>7.0 / 2</code> 或 <code>(double)a / b</code>），才做小数除法</b>。",
          "而 <code>%</code>（取余）天生只服务于整数，拿它来拆数字（如 <code>n % 10</code> 取个位、<code>n / 10</code> 砍掉个位）和判奇偶（<code>n % 2 == 0</code>）最好用。"
        ],
        playground: {
          title: "图 · 拖动 a 和 b，亲眼看 C 语言的整除截断与类型提升",
          type: "c2_arith",
          goals: [
            "让 a 和 b 不能整除（如 7 和 2），观察 int / int 砍掉小数",
            "勾选「把 a 写成 (double)a」，看除法变成小数",
            "观察勾选 double 后，为什么 % 运算变成非法",
            "把 b 拖到 0 或把 a 拖成负数，观察边界陷阱"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：5/9 * (f - 32) 永远等于 0！", body: "因为先算 <code>5 / 9</code>，两个整数相除结果是 <b>0</b>，再乘什么都是 0！必须写成 <code>5.0 / 9 * (f - 32)</code> 或先乘后除 <code>5 * (f - 32) / 9.0</code>。" },
          { kind: "insight", title: "核心洞察：拆三位数 n 的三句万能公式", body: "百位：<code>n / 100</code> ｜ 十位：<code>n / 10 % 10</code> ｜ 个位：<code>n % 10</code>。" }
        ],
        microLab: {
          title: "微实验：对比 (double)(a/b) 和 (double)a/b 的天壤之别",
          desc: "注意看第 1 行和第 2 行：括号位置只差一点，结果一个是 3.00，一个是 3.50！",
          starter: `#include <stdio.h>

int main(void) {
    int a = 7, b = 2;
    printf("(double)(a / b) = %.2f  <-- 晚了！括号里先整除成3了\\n", (double)(a / b));
    printf("(double)a / b   = %.2f  <-- 正确！先转a再除\\n", (double)a / b);
    printf("123 拆位：百位=%d 十位=%d 个位=%d\\n", 123/100, 123/10%10, 123%10);
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "(double)x",
            badge: "强制类型转换",
            syntax: "(double)a / b",
            params: "临时把变量 a 的值转成 double 参与本次运算，不改变变量 a 本身的类型。",
            ret: "得到 double 类型的表达式结果。",
            tip: "强转优先级高于除法，但不要多手写成 (double)(a / b)！"
          }
        ],
        stepper: {
          title: "例子：一步步看三位数 375 倒序变成 573",
          code: [
            "int n = 375;",
            "int a = n / 100;",
            "int b = n / 10 % 10;",
            "int c = n % 10;",
            "int rev = c * 100 + b * 10 + a;"
          ],
          steps: [
            { line: 1, explain: "原始三位数 n = 375。", vars: [{ name: "n", type: "int", val: "375", changed: true }], out: "" },
            { line: 2, explain: "整数除法 375 / 100 = 3，拿到百位 a。", vars: [{ name: "n", type: "int", val: "375" }, { name: "a", type: "int", val: "3", changed: true }], out: "" },
            { line: 3, explain: "先 375 / 10 = 37，再 37 % 10 = 7，拿到十位 b。", vars: [{ name: "n", type: "int", val: "375" }, { name: "a", type: "int", val: "3" }, { name: "b", type: "int", val: "7", changed: true }], out: "" },
            { line: 4, explain: "375 % 10 = 5，拿到个位 c。", vars: [{ name: "n", type: "int", val: "375" }, { name: "a", type: "int", val: "3" }, { name: "b", type: "int", val: "7" }, { name: "c", type: "int", val: "5", changed: true }], out: "" },
            { line: 5, explain: "重新拼装：5*100 + 7*10 + 3 = 573！", vars: [{ name: "rev", type: "int", val: "573", changed: true }], out: "" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    int a = 5, b = 2;
    printf("%d %.1f\\n", a / b, (double)(a / b) + 1.0 / b);
    return 0;
}`,
          expected: "2 2.5",
          explain: "a / b = 2；(double)(a/b) 是 2.0，1.0 / 2 是 0.5，相加得 2.5。"
        },
        exercises: [
          {
            id: "ex_c2_1_1",
            tag: "填空",
            title: "三个整数的平均分（保留 2 位小数）",
            desc: "读入 3 个整数，输出它们的精确平均值（保留 2 位小数）。小心整数除法陷阱！",
            sampleIn: "80 85 91",
            sampleOut: "85.33",
            starter: `#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    // 补全平均值计算与输出

    return 0;
}
`,
            hints: [
              "三个 int 相加仍是 int，除以 3.0（而不是 3）才能得到小数！",
              "double avg = (a + b + c) / 3.0; printf(\"%.2f\\n\", avg);"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    int a,b,c;\n    scanf("%d%d%d",&a,&b,&c);\n    printf("%.2f\\n", (a+b+c)/3.0);\n    return 0;\n}\n`,
            cases: [
              { input: "80 85 91\n", expected: "85.33", hidden: false },
              { input: "1 2 2\n", expected: "1.67", hidden: false },
              { input: "100 100 99\n", expected: "99.67", hidden: true }
            ]
          },
          {
            id: "ex_c2_1_2",
            tag: "独立写",
            title: "秒数转 时:分:秒",
            desc: "输入一个非负整数 <code>sec</code>（总秒数），换算成 <code>小时:分钟:秒</code> 并输出（不补前导 0）。",
            sampleIn: "3665",
            sampleOut: "1:1:5",
            starter: `#include <stdio.h>

int main(void) {
    int sec;
    scanf("%d", &sec);
    // 用 / 和 % 拆出 h, m, s

    return 0;
}
`,
            hints: [
              "h = sec / 3600; 剩余秒数为 sec % 3600。",
              "m = (sec % 3600) / 60; s = sec % 60;"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    int sec; scanf("%d",&sec);\n    printf("%d:%d:%d\\n", sec/3600, (sec%3600)/60, sec%60);\n    return 0;\n}\n`,
            cases: [
              { input: "3665\n", expected: "1:1:5", hidden: false },
              { input: "0\n", expected: "0:0:0", hidden: false },
              { input: "7322\n", expected: "2:2:2", hidden: true }
            ]
          }
        ],
        mindCard: [
          "整数除整数直接砍小数：想要小数结果，把其中一个数写成 <code>3.0</code> 或 <code>(double)a</code>。",
          "<code>%</code> 取余两边必须都是整数；拆位口诀 <code>/ 10</code> 丢末位，<code>% 10</code> 取末位。",
          "别写 <code>(double)(a / b)</code>，括号里已经把小数砍没了再转就晚了！"
        ],
        bridge: "算术坑踩完了，接下来是选择题考到吐血的「自增 i++/++i 与逻辑短路求值」！"
      },
      {
        id: "c2/2",
        code: "2.2",
        title: "自增自减 i++/++i 与逻辑短路求值",
        summary: "一句话分清前缀后缀，并亲眼看 && 和 || 如何「偷懒」跳过右边表达式。",
        intuition: [
          "记住 8 个字就够了：<b><code>i++</code> 先用旧值再加 1；<code>++i</code> 先加 1 再用新值</b>。",
          "在 C 语言里，<b>非 0 即真，0 即假</b>。逻辑运算符 <code>&&</code>（且）一旦发现左边是 0，右边根本不算；<code>||</code>（或）一旦发现左边是非 0，右边也直接跳过——这就是考试常考的<b>短路求值</b>！"
        ],
        playground: {
          title: "图 · 点击单步执行，看清 i++ / ++i 与 && / || 短路偷懒",
          type: "c2_inc",
          goals: [
            "点击执行 y = i++，确认 y 拿到的是旧值",
            "点击执行 y = ++i，确认 i 和 y 同步变成新值",
            "触发 && 短路，确认右边 ++b 根本没执行",
            "触发 || 短路，确认右边 ++b 同样被跳过"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：1 <= x <= 10 在 C 语言里永远为真！", body: "C 语言从左到右算：先算 <code>1 <= x</code>，结果不是 <code>0</code> 就是 <code>1</code>；而 <code>0</code> 和 <code>1</code> 都小于等于 10，所以整个式子永远等于 <b>1（真）</b>！<br/>✅ 必须拆成 <code>x >= 1 && x <= 10</code>。" },
          { kind: "insight", title: "核心洞察：不要在同一个表达式里多次修改同一变量", body: "像 <code>printf(\"%d %d\", i++, ++i)</code> 属于未定义行为（不同编译器结果不同），写工程代码严禁这样写，考试只按标准一步步拆单次自增。" }
        ],
        microLab: {
          title: "微实验：验证短路求值如何保护分母不为 0",
          desc: "把 <code>x != 0</code> 和 <code>10 / x > 2</code> 调换顺序运行试试，体会短路求值的真正工程价值！",
          starter: `#include <stdio.h>

int main(void) {
    int x = 0, b = 10;
    if (x != 0 && 10 / x > 2) {
        printf("成立\\n");
    } else {
        printf("安全躲过了除以 0！\\n");
    }
    int r = (x == 0) || (++b > 0);
    printf("r = %d, b 依然是 %d（短路跳过了 ++b）\\n", r, b);
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "&& / || / !",
            badge: "逻辑运算",
            syntax: "a >= 0 && a <= 100",
            params: "&&（并且）、||（或者）、!（取反）。优先级：! > 算术 > 关系 > && > || > 赋值。",
            ret: "结果永远只有 1（真）或 0（假）。",
            tip: "闰年判断必背：(y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)"
          }
        ],
        stepper: {
          title: "例子：一步步推演自增与短路组合考题",
          code: [
            "int a = 1, b = 2, c = 3;",
            "int x = a++;",
            "int y = ++b;",
            "int z = (x > 5) && (++c > 0);",
            "printf(\"%d %d %d %d %d %d\\n\", a, b, c, x, y, z);"
          ],
          steps: [
            { line: 1, explain: "初始化 a=1, b=2, c=3。", vars: [{ name: "a", type: "int", val: "1" }, { name: "b", type: "int", val: "2" }, { name: "c", type: "int", val: "3" }], out: "" },
            { line: 2, explain: "a++ 先把旧值 1 给 x，然后 a 变成 2。", vars: [{ name: "a", type: "int", val: "2", changed: true }, { name: "x", type: "int", val: "1", changed: true }], out: "" },
            { line: 3, explain: "++b 先把 b 加成 3，再把 3 给 y。", vars: [{ name: "b", type: "int", val: "3", changed: true }, { name: "y", type: "int", val: "3", changed: true }], out: "" },
            { line: 4, explain: "x > 5 为 0（假），触发 && 短路！右边的 ++c 不执行，c 保持 3，z = 0。", vars: [{ name: "c", type: "int", val: "3" }, { name: "z", type: "int", val: "0", changed: true }], out: "" },
            { line: 5, explain: "输出：2 3 3 1 3 0。", vars: [{ name: "a,b,c,x,y,z", type: "int", val: "2 3 3 1 3 0" }], out: "2 3 3 1 3 0\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    int a = 0, b = 1;
    int r = (a++ && ++b);
    printf("%d %d %d\\n", a, b, r);
    return 0;
}`,
          expected: "1 1 0",
          explain: "a++ 先用旧值 0 参与 &&，所以左边已经为假发生短路，++b 不执行（b 仍为 1），但 a 自己完成了自增变成 1，最终 r=0。"
        },
        exercises: [
          {
            id: "ex_c2_2_1",
            tag: "独立写",
            title: "判断闰年（不准用连写比较）",
            desc: "输入一个年份 <code>y</code>，若是闰年输出 <code>YES</code>，否则输出 <code>NO</code>（能被 4 整除且不能被 100 整除，或者能被 400 整除）。",
            sampleIn: "2024",
            sampleOut: "YES",
            starter: `#include <stdio.h>

int main(void) {
    int y;
    scanf("%d", &y);
    // 用逻辑表达式判断并输出 YES 或 NO

    return 0;
}
`,
            hints: [
              "闰年条件：(y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)",
              "可以用 if (...) printf(\"YES\\n\"); else printf(\"NO\\n\");"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    int y; scanf("%d",&y);\n    if ((y%4==0 && y%100!=0) || y%400==0) printf("YES\\n");\n    else printf("NO\\n");\n    return 0;\n}\n`,
            cases: [
              { input: "2024\n", expected: "YES", hidden: false },
              { input: "1900\n", expected: "NO", hidden: false },
              { input: "2000\n", expected: "YES", hidden: true },
              { input: "2026\n", expected: "NO", hidden: true }
            ]
          }
        ],
        mindCard: [
          "<code>i++</code> 先用旧值再 +1；<code>++i</code> 先 +1 再用新值。",
          "<code>&&</code> 左假就短路，<code>||</code> 左真就短路，右边表达式压根不执行。",
          "区间判断绝不能写 <code>0 <= x <= 100</code>，必须拆成 <code>x >= 0 && x <= 100</code>。"
        ],
        bridge: "掌握了真假逻辑表达式，第 3 章我们让程序真正学会「拐弯做选择」（if/else 与 switch）。"
      }
    ],
    exitExam: {
      durationMin: 15,
      desc: "限时 15 分钟独立完成 2 道表达式与逻辑题，测试整除、取余与条件判断。",
      problems: [
        {
          id: "exam_c2_1",
          tag: "出门考 1",
          title: "三位数各位数字之和",
          desc: "输入一个三位正整数 n（100~999），输出它百位、十位、个位数字之和。",
          sampleIn: "582",
          sampleOut: "15",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ int n; scanf("%d",&n); printf("%d\\n", n/100 + n/10%10 + n%10); return 0; }\n`,
          cases: [
            { input: "582\n", expected: "15", hidden: false },
            { input: "100\n", expected: "1", hidden: true },
            { input: "999\n", expected: "27", hidden: true }
          ]
        },
        {
          id: "exam_c2_2",
          tag: "出门考 2",
          title: "判断是否同时为 3 和 5 的倍数",
          desc: "输入一个整数 n，若它同时能被 3 和 5 整除输出 <code>1</code>，否则输出 <code>0</code>。",
          sampleIn: "30",
          sampleOut: "1",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ int n; scanf("%d",&n); printf("%d\\n", (n%3==0 && n%5==0) ? 1 : 0); return 0; }\n`,
          cases: [
            { input: "30\n", expected: "1", hidden: false },
            { input: "9\n", expected: "0", hidden: true },
            { input: "0\n", expected: "1", hidden: true }
          ]
        }
      ]
    }
  },

  // ==================== 第 3 章：选择结构（分支） ====================
  {
    id: "c3",
    num: 3,
    title: "选择结构（if/else 与 switch）",
    shortTitle: "选择分支",
    subtitle: "if 漏花括号与多余分号 · 把 == 写成 = · switch 的 break 穿透",
    checklist: [
      "绝不在 if (...) 后面误加分号，绝不把 == 错写成 =",
      "写嵌套 if/else 时清楚 else 永远匹配最近的未配对 if",
      "清晰区分 switch 有无 break 时的执行流，能用整数/字符写多分支"
    ],
    lessons: [
      {
        id: "c3/1",
        code: "3.1",
        title: "if / else：最隐蔽的 3 个语法惨案",
        summary: "if 语句看起来最简单，但一个多出来的分号、一个少打的等号，能让编译器完全不报错却跑出离谱结果。",
        intuition: [
          "<code>if (条件)</code> 后面默认只管紧跟着的<b>一条语句</b>。想管多条语句，就必须套花括号 <code>{ ... }</code>。",
          "最阴险的是：<code>if (x == 5);</code> 多打了个分号在 C 语言里竟然是<b>合法语法</b>（代表“条件成立时什么也不干”），后面那行代码变成了无条件执行！"
        ],
        playground: {
          title: "图 · 亲手触发 if 的 3 大经典翻车现场",
          type: "token_breaker",
          goals: [
            "把 == 改成 =（赋值当条件！）",
            "在 if(...) 后面加上多余分号 ;",
            "体会为什么 GCC 不报错但逻辑全毁",
            "点「用本机 GCC 真跑一次」观察 -Wall 警告"
          ],
          config: {
            template: "#include <stdio.h>\n\nint main(void) {\n    int x = 3;\n    {{LINE}}\n        printf(\"x 等于 5! (此时 x=%d)\\n\", x);\n    return 0;\n}\n",
            okDiag: "✅ 正常：x=3 时条件为假，不会打印。点蓝色块体验 if 的致命手滑！",
            tokens: [
              { kind: "static", text: "if (x " },
              {
                kind: "cycle",
                variants: [
                  { text: "==", ok: true },
                  { text: "=", ok: false, diag: "💥 <b>把 == 写成了 = ！</b>这句把 5 赋给了 x，并且整个赋值表达式的值是 5（非 0 即真），结果竟然打印了「x 等于 5」！" }
                ]
              },
              { kind: "static", text: " 5)" },
              {
                kind: "cycle",
                variants: [
                  { text: "", display: "（无分号✓）", ok: true },
                  { text: ";", ok: false, diag: "💥 <b>多余分号惨案！</b>if 到这个分号就结束了！下一行 <code>printf</code> 彻底脱离 if 控制，哪怕 x=3 也会照样打印！" }
                ]
              }
            ],
            goalChecks: [
              st => st[1] === 1,
              st => st[3] === 1,
              st => st[1] === 1 || st[3] === 1,
              st => st[1] === 0 && st[3] === 0
            ]
          }
        },
        callouts: [
          { kind: "warn", title: "反例避坑：悬挂 else 原则（else 就近配对！）", body: "如果没有花括号，<code>else</code> 永远跟<b>上面最近且未配对的 if</b> 配对，和你的缩进长得像谁毫无关系！<br/>✅ 养成习惯：不管几行代码，if/else 一律写花括号 <code>{ }</code>。" }
        ],
        microLab: {
          title: "微实验：分段函数与阶梯电价",
          desc: "改改输入值（试试 -5、0、12），看 if / else if / else 如何互斥命中唯一分支。",
          starter: `#include <stdio.h>

int main(void) {
    int x, y;
    scanf("%d", &x);
    if (x < 0) {
        y = -x;
    } else if (x == 0) {
        y = 0;
    } else {
        y = 2 * x + 1;
    }
    printf("y = %d\\n", y);
    return 0;
}
`,
          stdin: "12\n"
        },
        functions: [
          {
            name: "if / else if / else",
            badge: "多分支",
            syntax: "if (c1) { ... } else if (c2) { ... } else { ... }",
            params: "自上而下依次判断，一旦命中某个分支，其余分支全部跳过。",
            tip: "判断相等用 ==，不要手滑写成 =；比较区间从高到低或从低到高写最简洁！"
          }
        ],
        stepper: {
          title: "例子：一步步看成绩分档（score = 82）如何命中断点",
          code: [
            "int score = 82;",
            "if (score >= 90) printf(\"A\\n\");",
            "else if (score >= 80) printf(\"B\\n\");",
            "else if (score >= 60) printf(\"C\\n\");",
            "else printf(\"D\\n\");"
          ],
          steps: [
            { line: 1, explain: "score 设为 82。", vars: [{ name: "score", type: "int", val: "82", changed: true }], out: "" },
            { line: 2, explain: "判断 82 >= 90 为假，跳过 A 分支。", vars: [{ name: "score", type: "int", val: "82" }], out: "" },
            { line: 3, explain: "判断 82 >= 80 为真！打印 B，然后直接跳出整个 if-else 链（不再看 >= 60）。", vars: [{ name: "score", type: "int", val: "82" }], out: "B\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案（悬挂 else 考题）",
          code: `#include <stdio.h>
int main(void) {
    int a = 0, b = 1;
    if (a > 0)
        if (b > 0) printf("1");
    else
        printf("2");
    printf("3\\n");
    return 0;
}`,
          expected: "3",
          explain: "陷阱！视觉上 else 对齐了外层 if(a>0)，但语法上 else 归内层 if(b>0) 所有！因为 a>0 为假，整个内层 if-else 压根没进去，所以只输出 3！"
        },
        exercises: [
          {
            id: "ex_c3_1_1",
            tag: "独立写",
            title: "计算分段函数值",
            desc: "输入实数 <code>x</code>：若 <code>x &lt; 0</code> 则 <code>y = x * x</code>；若 <code>0 &lt;= x &lt; 10</code> 则 <code>y = 2 * x - 1</code>；若 <code>x &gt;= 10</code> 则 <code>y = 3 * x - 11</code>。输出 <code>y</code>（保留 2 位小数）。",
            sampleIn: "5",
            sampleOut: "9.00",
            starter: `#include <stdio.h>

int main(void) {
    double x, y;
    scanf("%lf", &x);
    // 写出三段 if / else if / else

    return 0;
}
`,
            hints: [
              "因为第一个 if 已经排除了 x < 0，第二个分支直接写 else if (x < 10) 就够了！",
              "最后 printf(\"%.2f\\n\", y);"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    double x,y; scanf("%lf",&x);\n    if (x < 0) y = x * x;\n    else if (x < 10) y = 2 * x - 1;\n    else y = 3 * x - 11;\n    printf("%.2f\\n", y);\n    return 0;\n}\n`,
            cases: [
              { input: "5\n", expected: "9.00", hidden: false },
              { input: "-3\n", expected: "9.00", hidden: false },
              { input: "10\n", expected: "19.00", hidden: true },
              { input: "0\n", expected: "-1.00", hidden: true }
            ]
          }
        ],
        mindCard: [
          "判相等用 <code>==</code>；<code>if (...)</code> 后面绝不要多打分号 <code>;</code>。",
          "<code>else</code> 永远与上面最近未配对的 <code>if</code> 绑定，别被缩进骗了！",
          "多分支互斥判断用 <code>if / else if / else</code>，花括号能加就加。"
        ],
        bridge: "当分支条件全是「某个整数或字符等于几个固定值」时，switch 更干净——但漏写 break 的穿透现象期中期末必考！"
      },
      {
        id: "c3/2",
        code: "3.2",
        title: "switch / case 与 break 穿透陷阱",
        summary: "case 不是一扇独立的小门，而只是一个「入口路标」——没碰到 break 就会一直往下冲！",
        intuition: [
          "把 <code>switch</code> 想象成一栋楼梯：<code>case 'A':</code> 只是把你传送到 A 层，如果你不在本层末尾写 <code>break;</code> 离开楼梯，程序就会直接顺着走完 B 层、C 层、default 层！",
          "而且 <code>switch(expr)</code> 括号里<b>只能放整型或字符型</b>（<code>int / char / enum</code>），绝对不能放 <code>double</code> 或字符串！"
        ],
        playground: {
          title: "图 · 删掉任意 break，亲眼看 case 穿透一路冲到底",
          type: "c3_switch",
          goals: [
            "在 grade='A' 时点掉 case 'A' 的 break 看穿透",
            "把 A、B、C 的 break 全删掉，看输出全部连在一起",
            "切换输入为 'Z'，观察命中 default",
            "切换 'B' 并保留 break，看精准单分支输出"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：switch 不能放 double，case 后必须是常量", body: "<code>switch(score)</code>（若 score 是 double）或 <code>case x > 60:</code> 全是编译错误！常用技巧：把百分制成绩 <code>score / 10</code> 变成 0~10 的整数再进 switch。" }
        ],
        microLab: {
          title: "微实验：利用 case 穿透合并相同月份天数",
          desc: "刻意不写 break 有时反而是妙招——看看 1、3、5、7、8、10、12 月怎么共用一行输出！",
          starter: `#include <stdio.h>

int main(void) {
    int month;
    scanf("%d", &month);
    switch (month) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            printf("31\\n"); break;
        case 4: case 6: case 9: case 11:
            printf("30\\n"); break;
        case 2:
            printf("28 or 29\\n"); break;
        default:
            printf("Invalid\\n");
    }
    return 0;
}
`,
          stdin: "4\n"
        },
        functions: [
          {
            name: "switch / case",
            badge: "多路开关",
            syntax: "switch (整型或字符) { case 常量: ... break; default: ... }",
            params: "按离散值跳转；case 后只能是常量表达式且不能重复。",
            tip: "忘记写 break 不会报错，但会引发穿透输出多行！"
          }
        ],
        stepper: {
          title: "例子：一步步看漏写 break 后的穿透执行",
          code: [
            "int k = 1, s = 0;",
            "switch (k) {",
            "    case 1: s += 10;",
            "    case 2: s += 20; break;",
            "    default: s += 100;",
            "}"
          ],
          steps: [
            { line: 1, explain: "k=1, s=0。", vars: [{ name: "k", type: "int", val: "1" }, { name: "s", type: "int", val: "0" }], out: "" },
            { line: 3, explain: "命中 case 1，s 变成 10。但末尾没有 break！", vars: [{ name: "s", type: "int", val: "10", changed: true }], out: "" },
            { line: 4, explain: "直接穿透进 case 2！s 再加 20 变成 30，随后遇到 break 跳出（不进 default）。", vars: [{ name: "s", type: "int", val: "30", changed: true }], out: "" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    int x = 2, y = 0;
    switch (x) {
        case 1: y += 1;
        case 2: y += 2;
        case 3: y += 3; break;
        default: y += 4;
    }
    printf("%d\\n", y);
    return 0;
}`,
          expected: "5",
          explain: "从 case 2 进入：y+=2 得 2；无 break 穿透到 case 3：y+=3 得 5；遇到 break 退出，故输出 5。"
        },
        exercises: [
          {
            id: "ex_c3_2_1",
            tag: "独立写",
            title: "简易四则运算器（switch 实战）",
            desc: "输入 <code>a op b</code>（两个整数和一个运算符 <code>+ - * /</code>）。输出整数结果；若是除法且 <code>b == 0</code>，输出 <code>Error</code>。",
            sampleIn: "15 / 4",
            sampleOut: "3",
            starter: `#include <stdio.h>

int main(void) {
    int a, b;
    char op;
    scanf("%d %c %d", &a, &op, &b);
    // 用 switch(op) 处理四种运算

    return 0;
}
`,
            hints: [
              "case '+': printf(\"%d\\n\", a + b); break;",
              "在 case '/': 里先判断 if (b == 0) printf(\"Error\\n\"); else printf(\"%d\\n\", a / b); break;"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    int a,b; char op;\n    scanf("%d %c %d",&a,&op,&b);\n    switch(op){\n        case '+': printf("%d\\n", a+b); break;\n        case '-': printf("%d\\n", a-b); break;\n        case '*': printf("%d\\n", a*b); break;\n        case '/': if(b==0) printf("Error\\n"); else printf("%d\\n", a/b); break;\n    }\n    return 0;\n}\n`,
            cases: [
              { input: "15 / 4\n", expected: "3", hidden: false },
              { input: "8 / 0\n", expected: "Error", hidden: false },
              { input: "7 * 6\n", expected: "42", hidden: true },
              { input: "10 - 25\n", expected: "-15", hidden: true }
            ]
          }
        ],
        mindCard: [
          "<code>switch()</code> 括号里只能是整型或字符型，不能放 <code>double</code>。",
          "<code>case</code> 只是入口标签，想停必须写 <code>break;</code>，否则一路穿透。",
          "百分制转等级可用 <code>switch (score / 10)</code> 巧妙合并。"
        ],
        bridge: "程序会做决定了，接下来第 4 章解锁编程真正的大杀器：循环与经典算法骨架！"
      }
    ],
    exitExam: {
      durationMin: 15,
      desc: "限时 15 分钟完成 2 道分支结构实战题（无提示）。",
      problems: [
        {
          id: "exam_c3_1",
          tag: "出门考 1",
          title: "三个数求最大值",
          desc: "输入 3 个整数，输出其中最大的一个。",
          sampleIn: "12 45 27",
          sampleOut: "45",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ int a,b,c,m; scanf("%d%d%d",&a,&b,&c); m=a; if(b>m) m=b; if(c>m) m=c; printf("%d\\n",m); return 0; }\n`,
          cases: [
            { input: "12 45 27\n", expected: "45", hidden: false },
            { input: "-5 -2 -9\n", expected: "-2", hidden: true },
            { input: "7 7 7\n", expected: "7", hidden: true }
          ]
        },
        {
          id: "exam_c3_2",
          tag: "出门考 2",
          title: "百分制转五级制",
          desc: "输入整数成绩 score（0~100）：90~100 输出 A，80~89 输出 B，70~79 输出 C，60~69 输出 D，60 以下输出 E。",
          sampleIn: "88",
          sampleOut: "B",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ int s; scanf("%d",&s); if(s>=90) printf("A\\n"); else if(s>=80) printf("B\\n"); else if(s>=70) printf("C\\n"); else if(s>=60) printf("D\\n"); else printf("E\\n"); return 0; }\n`,
          cases: [
            { input: "88\n", expected: "B", hidden: false },
            { input: "100\n", expected: "A", hidden: true },
            { input: "59\n", expected: "E", hidden: true },
            { input: "60\n", expected: "D", hidden: true }
          ]
        }
      ]
    }
  },

  // ==================== 第 4 章：循环结构与经典算法骨架 ====================
  {
    id: "c4",
    num: 4,
    title: "循环结构与经典算法骨架",
    shortTitle: "循环结构",
    subtitle: "for / while 边界 · 拆数/求位数 · break/continue 与素数判断",
    checklist: [
      "能准确区分 i < n 和 i <= n 的循环次数，以及退出循环后 i 的值",
      "背熟 while(n > 0) 拆各位数字与求位数的模板",
      "分清 break 与 continue，手写素数判断与最大公约数（辗转相除法）"
    ],
    lessons: [
      {
        id: "c4/1",
        code: "4.1",
        title: "for 与 while：累加、拆数与边界错一位陷阱",
        summary: "90% 的循环 Bug 不是写不出逻辑，而是多算了一轮、少算了一轮，或者忘了清零累加器。",
        intuition: [
          "知道一共要循环多少次（例如从 1 加到 N），首选 <code>for (int i = 1; i <= n; i++)</code>；不知道要循环几次、只知道「什么时候停」（例如不断把一个数除以 10 直到变成 0），首选 <code>while (n > 0)</code>。",
          "记住一个选择题必考冷知识：<code>for (i = 1; i <= 5; i++)</code> 结束之后，<code>i</code> 的值不是 5，而是让条件变成假的那个 <b>6</b>！"
        ],
        playground: {
          title: "图 · 切换 i <= N 与 i < N，观察每轮累加和循环结束后 i 的值",
          type: "c4_loop",
          goals: [
            "切换条件为 i < N，看最后 1 轮如何被漏掉",
            "切回 i <= N 并把 N 调成 5（累加得 15）",
            "把 N 调到 8 以上观察退出时 i = N + 1",
            "把 N 调到 10，验证 1+2+...+10 = 55"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：for(...); 末尾多了分号变空循环！", body: "和 if 一样，<code>for (i = 1; i <= 10; i++); sum += i;</code> 会先空转 10 圈把 i 变成 11，最后只执行一次 <code>sum += 11</code>！" },
          { kind: "insight", title: "核心洞察：while(n > 0) 拆整数万能模板", body: "不管题目要「求位数」「各位数字之和」还是「整数逆序」，全都是这 3 行：<br/><code>while (n > 0) { int d = n % 10; /* 处理 d */ n /= 10; }</code>（注意特判 n == 0 占 1 位！）" }
        ],
        microLab: {
          title: "微实验：while 拆解任意正整数的位数与各位之和",
          desc: "试试把输入改成 <code>2026</code> 或 <code>9</code>，观察循环跑了几轮！",
          starter: `#include <stdio.h>

int main(void) {
    int n, cnt = 0, sum = 0;
    scanf("%d", &n);
    if (n == 0) cnt = 1;
    while (n > 0) {
        sum += n % 10;
        cnt++;
        n /= 10;
    }
    printf("位数=%d, 各位和=%d\\n", cnt, sum);
    return 0;
}
`,
          stdin: "2026\n"
        },
        functions: [
          {
            name: "for / while / do-while",
            badge: "三大循环",
            syntax: "for(初值; 条件; 步进) | while(条件) | do { ... } while(条件);",
            params: "for/while 先判断后执行（可能执行 0 次）；do-while 至少执行 1 次。",
            tip: "do { ... } while (条件); 末尾必须带分号 ; ！"
          }
        ],
        stepper: {
          title: "例子：一步步看 while(n > 0) 拆开 204",
          code: [
            "int n = 204, sum = 0;",
            "while (n > 0) {",
            "    sum += n % 10;",
            "    n /= 10;",
            "}",
            "printf(\"%d\\n\", sum);"
          ],
          steps: [
            { line: 1, explain: "初始化 n = 204, sum = 0。", vars: [{ name: "n", type: "int", val: "204" }, { name: "sum", type: "int", val: "0" }], out: "" },
            { line: 3, explain: "第 1 轮：204 % 10 = 4，sum = 0 + 4 = 4。", vars: [{ name: "n", type: "int", val: "204" }, { name: "sum", type: "int", val: "4", changed: true }], out: "" },
            { line: 4, explain: "204 / 10 = 20，个位 4 被砍掉。", vars: [{ name: "n", type: "int", val: "20", changed: true }, { name: "sum", type: "int", val: "4" }], out: "" },
            { line: 3, explain: "第 2 轮：20 % 10 = 0，sum 仍为 4；随后 n 变成 2。", vars: [{ name: "n", type: "int", val: "2", changed: true }, { name: "sum", type: "int", val: "4" }], out: "" },
            { line: 3, explain: "第 3 轮：2 % 10 = 2，sum = 6；随后 n = 2/10 = 0，循环结束！", vars: [{ name: "n", type: "int", val: "0", changed: true }, { name: "sum", type: "int", val: "6", changed: true }], out: "" },
            { line: 6, explain: "输出最终结果 6。", vars: [{ name: "sum", type: "int", val: "6" }], out: "6\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    int i, s = 0;
    for (i = 1; i <= 4; i++) s += i;
    printf("%d %d\\n", i, s);
    return 0;
}`,
          expected: "5 10",
          explain: "1+2+3+4 = 10；当 i=4 加完后执行 i++ 变成 5，条件 5<=4 为假退出，所以退出时 i 等于 5！"
        },
        exercises: [
          {
            id: "ex_c4_1_1",
            tag: "填空",
            title: "交错调和级数求和（1 - 1/2 + 1/3 - ...）",
            desc: "输入正整数 <code>n</code>，计算 <code>1 - 1/2 + 1/3 - 1/4 + ... + (-1)^(n-1)/n</code>，保留 4 位小数输出。",
            sampleIn: "3",
            sampleOut: "0.8333",
            starter: `#include <stdio.h>

int main(void) {
    int n;
    double sum = 0.0;
    int sign = 1;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        // 补全累加与符号翻转

    }
    printf("%.4f\\n", sum);
    return 0;
}
`,
            hints: [
              "一定要写 1.0 / i 或 (double)sign / i，写成 1 / i 会整除变成 0！",
              "循环体两行：sum += (double)sign / i; sign = -sign;"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    int n, sign=1; double sum=0.0;\n    scanf("%d",&n);\n    for(int i=1;i<=n;i++){ sum += (double)sign / i; sign = -sign; }\n    printf("%.4f\\n", sum);\n    return 0;\n}\n`,
            cases: [
              { input: "3\n", expected: "0.8333", hidden: false },
              { input: "1\n", expected: "1.0000", hidden: false },
              { input: "10\n", expected: "0.6456", hidden: true }
            ]
          },
          {
            id: "ex_c4_1_2",
            tag: "独立写",
            title: "整数逆序输出（去掉前导 0）",
            desc: "输入一个正整数 <code>n</code>，将其数字逆序拼成新整数输出（例如 1200 逆序为 21，305 逆序为 503）。",
            sampleIn: "1200",
            sampleOut: "21",
            starter: `#include <stdio.h>

int main(void) {
    int n, rev = 0;
    scanf("%d", &n);
    // 用 while(n > 0) 不断 rev = rev * 10 + n % 10;

    return 0;
}
`,
            hints: [
              "每轮拿出个位 n % 10 拼到 rev 后面：rev = rev * 10 + n % 10; 然后 n /= 10;。",
              "因为按整数拼装，前导 0 会自然消失！"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    int n, rev=0; scanf("%d",&n);\n    while(n>0){ rev = rev*10 + n%10; n /= 10; }\n    printf("%d\\n", rev);\n    return 0;\n}\n`,
            cases: [
              { input: "1200\n", expected: "21", hidden: false },
              { input: "305\n", expected: "503", hidden: false },
              { input: "7\n", expected: "7", hidden: true }
            ]
          }
        ],
        mindCard: [
          "累加器 <code>sum = 0</code>，累乘器 <code>prod = 1</code>；分数求和一定用 <code>1.0 / i</code>。",
          "<code>for (i = 1; i <= n; i++)</code> 退出时 <code>i == n + 1</code>。",
          "拆数/逆序万能套路：<code>while (n > 0) { d = n % 10; ... n /= 10; }</code>。"
        ],
        bridge: "接下来看循环的「刹车和跳过」——break、continue 以及必考的素数判断与最大公约数！"
      },
      {
        id: "c4/2",
        code: "4.2",
        title: "break / continue 与素数、辗转相除",
        summary: "break 是直接离场，continue 是跳过这一轮接着干——二者在多重循环里都只管自己所在的那一层。",
        intuition: [
          "<b><code>break</code></b>：立刻砸碎当前这一层循环，后面轮次全不干了。<br/><b><code>continue</code></b>：跳过本轮剩下的代码，立刻开始下一轮（注意在 <code>for</code> 里仍会执行 <code>i++</code>）。",
          "判断一个数 <code>n</code> 是不是素数，只要从 <code>2</code> 试除到 <code>i * i <= n</code>：一旦整除说明不是素数，立刻 <code>isPrime = 0; break;</code>！"
        ],
        playground: {
          title: "图 · 切换 continue 与 break，亲眼看第 4 轮之后的命运区别",
          type: "c4_prime",
          goals: [
            "选 continue：看到只有 i=4 被跳过，5、6 继续累加",
            "选 break：看到从 i=4 起整个循环彻底停止",
            "切回「正常累加」对比最终 sum 差异",
            "把 N 调到 7 以上再用 break，确认不管 N 多大都在 4 停住"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：1 不是素数！2 是唯一的偶素数！", body: "写素数判断函数时，第一行一定要加 <code>if (n < 2) return 0;</code>！忘了特判 1 是 PTA 素数题最经典的丢分点。" },
          { kind: "insight", title: "核心洞察：最大公约数（辗转相除法）4 行背下来", body: "<code>while (b != 0) { int r = a % b; a = b; b = r; }</code> 结束后 <code>a</code> 就是最大公约数；最小公倍数 = <code>原a / gcd * 原b</code>（先除后乘防溢出）。" }
        ],
        microLab: {
          title: "微实验：统计 2 ~ N 之间所有素数",
          desc: "运行看看 2~30 之间的素数，并留意内层循环 <code>i * i <= x</code> 与 <code>break</code> 的配合。",
          starter: `#include <stdio.h>

int main(void) {
    int n, cnt = 0;
    scanf("%d", &n);
    for (int x = 2; x <= n; x++) {
        int isPrime = 1;
        for (int i = 2; i * i <= x; i++) {
            if (x % i == 0) {
                isPrime = 0;
                break;
            }
        }
        if (isPrime) {
            printf("%d ", x);
            cnt++;
        }
    }
    printf("\\n共 %d 个素数\\n", cnt);
    return 0;
}
`,
          stdin: "30\n"
        },
        functions: [
          {
            name: "break / continue",
            badge: "循环控制",
            syntax: "break; | continue;",
            params: "break 提前跳出最内层循环或 switch；continue 结束本轮直接进入下一轮判断。",
            tip: "在双层循环里，内层的 break 只能跳出内层，外层循环还会继续！"
          }
        ],
        stepper: {
          title: "例子：一步步看辗转相除法求 gcd(24, 18)",
          code: [
            "int a = 24, b = 18;",
            "while (b != 0) {",
            "    int r = a % b;",
            "    a = b;",
            "    b = r;",
            "}",
            "printf(\"%d\\n\", a);"
          ],
          steps: [
            { line: 1, explain: "初始 a = 24, b = 18。", vars: [{ name: "a", type: "int", val: "24" }, { name: "b", type: "int", val: "18" }], out: "" },
            { line: 3, explain: "第 1 轮：r = 24 % 18 = 6；随后 a=18, b=6。", vars: [{ name: "a", type: "int", val: "18", changed: true }, { name: "b", type: "int", val: "6", changed: true }, { name: "r", type: "int", val: "6", changed: true }], out: "" },
            { line: 3, explain: "第 2 轮：r = 18 % 6 = 0；随后 a=6, b=0。", vars: [{ name: "a", type: "int", val: "6", changed: true }, { name: "b", type: "int", val: "0", changed: true }, { name: "r", type: "int", val: "0", changed: true }], out: "" },
            { line: 7, explain: "b == 0 退出循环，此时 a = 6 就是最大公约数！", vars: [{ name: "a", type: "int", val: "6" }], out: "6\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    int s = 0;
    for (int i = 1; i <= 6; i++) {
        if (i % 2 == 0) continue;
        if (i == 5) break;
        s += i;
    }
    printf("%d\\n", s);
    return 0;
}`,
          expected: "4",
          explain: "i=1 加上(s=1)；i=2 跳过；i=3 加上(s=4)；i=4 跳过；i=5 触发 break 直接结束，故输出 4。"
        },
        exercises: [
          {
            id: "ex_c4_2_1",
            tag: "独立写",
            title: "判断素数（注意特判 1）",
            desc: "输入一个正整数 <code>n</code>，如果是素数输出 <code>Yes</code>，否则输出 <code>No</code>。",
            sampleIn: "17",
            sampleOut: "Yes",
            starter: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // 记得特判 n < 2！

    return 0;
}
`,
            hints: [
              "先写 int isPrime = (n >= 2); 然后从 i = 2 循环到 i * i <= n。",
              "若 n % i == 0，置 isPrime = 0 并 break。"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    int n; scanf("%d",&n);\n    int ok = (n >= 2);\n    for(int i=2; i*i<=n; i++) if(n%i==0){ ok=0; break; }\n    printf("%s\\n", ok ? "Yes" : "No");\n    return 0;\n}\n`,
            cases: [
              { input: "17\n", expected: "Yes", hidden: false },
              { input: "1\n", expected: "No", hidden: false },
              { input: "2\n", expected: "Yes", hidden: true },
              { input: "25\n", expected: "No", hidden: true }
            ]
          }
        ],
        mindCard: [
          "<code>break</code> 跳出当前整层循环，<code>continue</code> 只跳过本轮剩余语句。",
          "素数判断必特判 <code>n < 2</code>，循环上界写 <code>i * i <= n</code> 既快又准。",
          "最大公约数背熟辗转相除：<code>while (b != 0) { r = a % b; a = b; b = r; }</code>。"
        ],
        bridge: "学会了把逻辑写进循环，第 5 章我们把常用逻辑打包成「函数」，同时踩透值传递和 static 静态变量！"
      }
    ],
    exitExam: {
      durationMin: 15,
      desc: "限时 15 分钟独立完成 2 道循环与算法基础题。",
      problems: [
        {
          id: "exam_c4_1",
          tag: "出门考 1",
          title: "求最大公约数与最小公倍数",
          desc: "输入两个正整数 a 和 b，输出它们的最大公约数和最小公倍数（用 1 个空格隔开）。",
          sampleIn: "12 18",
          sampleOut: "6 36",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ long long a,b,x,y; scanf("%lld%lld",&a,&b); x=a; y=b; while(y){ long long r=x%y; x=y; y=r; } printf("%lld %lld\\n", x, a/x*b); return 0; }\n`,
          cases: [
            { input: "12 18\n", expected: "6 36", hidden: false },
            { input: "7 13\n", expected: "1 91", hidden: true },
            { input: "24 24\n", expected: "24 24", hidden: true }
          ]
        },
        {
          id: "exam_c4_2",
          tag: "出门考 2",
          title: "区间内偶数之和",
          desc: "输入两个整数 L 和 R（L <= R），计算 [L, R] 闭区间内所有偶数的和。",
          sampleIn: "3 10",
          sampleOut: "28",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ int l,r,s=0; scanf("%d%d",&l,&r); for(int i=l;i<=r;i++) if(i%2==0) s+=i; printf("%d\\n",s); return 0; }\n`,
          cases: [
            { input: "3 10\n", expected: "28", hidden: false },
            { input: "1 1\n", expected: "0", hidden: true },
            { input: "-4 4\n", expected: "0", hidden: true }
          ]
        }
      ]
    }
  },

  // ==================== 第 5 章：函数、作用域与 static ====================
  {
    id: "c5",
    num: 5,
    title: "函数、作用域与 static 静态变量",
    shortTitle: "函数与变量",
    subtitle: "单向值传递真相 · 局部/全局作用域 · static 记忆效应与递归",
    checklist: [
      "彻底理解为什么 swap(a, b) 传普通变量无法交换实参（单向值传递）",
      "准确推演带 static 局部变量的多次函数调用输出",
      "能写出结构清晰的自定义函数与简单递归（阶乘 / 斐波那契）"
    ],
    lessons: [
      {
        id: "c5/1",
        code: "5.1",
        title: "函数定义与单向值传递：为什么 swap(a, b) 没交换成功？",
        summary: "把普通变量传给函数，相当于「发给它一份复印件」——它在复印件上怎么涂改，原件都不会变。",
        intuition: [
          "写大程序时不能把几百行全堆在 <code>main()</code> 里，把独立功能拆成函数（比如 <code>isPrime(int n)</code>），代码立刻清爽十倍。",
          "但 C 语言传普通变量（包括 <code>int / double / char / struct</code>）永远是<b>单向值传递</b>：调用时把实参的值复制进形参的新内存盒子，函数一结束形参就销毁了。"
        ],
        playground: {
          title: "图 · 透视 main() 与 swap_bad() 两个独立栈帧，看清为什么原件没变",
          type: "c5_pass",
          goals: [
            "查看「0. 调用前」main() 里的原件 a, b",
            "点击「1. 实参复印给形参」观察两块独立内存",
            "点击「2. 函数内交换 x, y」看复印件变了但原件不动",
            "点击「3. 返回 main() 看结果」验证 a 仍是 10、b 仍是 20"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：函数如果写在 main() 后面，前面必须写函数声明！", body: "C 编译器从上往下读代码：如果 <code>int add(int x, int y)</code> 定义在 <code>main()</code> 下方，必须在 <code>main()</code> 之前加上函数原型声明 <code>int add(int x, int y);</code>（末尾带分号）！" }
        ],
        microLab: {
          title: "微实验：封装 isPrime 函数并验证值传递",
          desc: "运行看看：在 <code>tryChange</code> 里改了 <code>x = 999</code>，为什么 <code>main</code> 里的 <code>a</code> 纹丝不动？",
          starter: `#include <stdio.h>

void tryChange(int x) {
    x = 999;
    printf("函数内部 x = %d\\n", x);
}

int max2(int a, int b) {
    return a > b ? a : b;
}

int main(void) {
    int a = 10;
    tryChange(a);
    printf("回到 main 后 a 依然 = %d\\n", a);
    printf("max2(15, 28) = %d\\n", max2(15, 28));
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "函数原型声明",
            badge: "C 函数",
            syntax: "返回类型 函数名(参数类型1 形参1, ...);",
            params: "没有返回值时返回类型写 void；有返回值必须用 return 送出对应类型的值。",
            tip: "普通变量是值传递；一维数组名作实参传的是首地址（第 6 章详解）！"
          }
        ],
        stepper: {
          title: "例子：一步步看函数调用与 return 返回值",
          code: [
            "int square(int k) { return k * k; }",
            "int main(void) {",
            "    int n = 4;",
            "    int ans = square(n) + 1;",
            "    printf(\"%d\\n\", ans);",
            "}"
          ],
          steps: [
            { line: 3, explain: "main 里创建 n = 4。", vars: [{ name: "main::n", type: "int", val: "4", changed: true }], out: "" },
            { line: 1, explain: "调用 square(4)：创建形参 k = 4，算出 4*4 = 16 并 return 送回。", vars: [{ name: "main::n", type: "int", val: "4" }, { name: "square::k", type: "int", val: "4", changed: true }], out: "" },
            { line: 4, explain: "square 结束（k 销毁），main 收到返回值 16，加 1 得 ans = 17。", vars: [{ name: "main::n", type: "int", val: "4" }, { name: "main::ans", type: "int", val: "17", changed: true }], out: "" },
            { line: 5, explain: "输出 17。", vars: [{ name: "main::ans", type: "int", val: "17" }], out: "17\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
void f(int a) { a += 5; }
int main(void) {
    int a = 3;
    f(a);
    printf("%d\\n", a);
    return 0;
}`,
          expected: "3",
          explain: "形参 a 和 main 里的 a 虽然同名，但分属不同内存盒子（单向值传递），故 main 的 a 仍是 3！"
        },
        exercises: [
          {
            id: "ex_c5_1_1",
            tag: "PTA 经典",
            title: "编写函数求阶乘并算阶乘和",
            desc: "编写函数 <code>long long fact(int n)</code> 返回 <code>n!</code>，在 <code>main</code> 中读入 <code>m</code>（1 <= m <= 12），输出 <code>1! + 2! + ... + m!</code>。",
            sampleIn: "4",
            sampleOut: "33",
            starter: `#include <stdio.h>

long long fact(int n) {
    // 补全阶乘计算
    return 1;
}

int main(void) {
    int m;
    long long sum = 0;
    scanf("%d", &m);
    for (int i = 1; i <= m; i++) sum += fact(i);
    printf("%lld\\n", sum);
    return 0;
}
`,
            hints: [
              "在 fact 里定义 long long res = 1; 从 2 乘到 n 再 return res;。",
              "1!+2!+3!+4! = 1+2+6+24 = 33。"
            ],
            solution: `#include <stdio.h>\nlong long fact(int n){\n    long long res=1;\n    for(int i=2;i<=n;i++) res*=i;\n    return res;\n}\nint main(void){\n    int m; long long sum=0; scanf("%d",&m);\n    for(int i=1;i<=m;i++) sum+=fact(i);\n    printf("%lld\\n",sum);\n    return 0;\n}\n`,
            cases: [
              { input: "4\n", expected: "33", hidden: false },
              { input: "1\n", expected: "1", hidden: false },
              { input: "10\n", expected: "4037913", hidden: true }
            ]
          }
        ],
        mindCard: [
          "普通变量作实参是<b>单向值传递</b>，形参和实参同名也互不影响。",
          "函数定义在 <code>main()</code> 之后时，必须在前面写原型声明。",
          "想要真正修改外部变量，要等第 8 章请出「指针」！"
        ],
        bridge: "普通局部变量「函数结束就失忆」，但加上关键字 static 后它竟然能记住上次的值——下一节立刻拆穿这个期末必考题！"
      },
      {
        id: "c5/2",
        code: "5.2",
        title: "static 静态局部变量与递归思维",
        summary: "选择题里只要看见函数里写着 static int x = 1;，十有八九就是在考「只初始化一次，下次接着用」。",
        intuition: [
          "普通局部变量住在临时栈里，函数一结束就被扫地出门；而 <b><code>static</code> 局部变量</b>住在静态区，<b>只在整个程序启动时初始化一次</b>，函数返回后它依然留在原位，下次进函数接着用上次剩下的值！",
          "另外，如果全局变量和局部变量重名，在函数内部<b>局部优先（就近遮蔽全局）</b>。"
        ],
        playground: {
          title: "图 · 连续调用 f()，亲眼对比普通变量 vs static 变量的记忆力",
          type: "c5_static",
          goals: [
            "第 1 次调用 f()：观察两者第一次都等于 3",
            "第 2 次调用 f()：观察普通仍是 3，static 涨到 5",
            "第 3 次调用 f()：观察 static 涨到 7",
            "点击「重置程序」理解 static 的生命周期与整个程序一致"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：static 变量如果不写初值，系统自动初始化为 0！", body: "普通局部变量不初始化是随机垃圾值；但<b>全局变量</b>和<b>static 静态变量</b>若不显式赋初值，系统保证自动初始化为 <b>0</b>！" },
          { kind: "insight", title: "核心洞察：写递归永远先写「出口（基准条件）」", body: "递归就是函数自己调用自己（如 <code>fact(n) = n * fact(n-1)</code>）。没有 <code>if (n <= 1) return 1;</code> 出口，栈空间一瞬间就会爆掉（Stack Overflow）。" }
        ],
        microLab: {
          title: "微实验：运行 static 连续调用 + 递归斐波那契",
          desc: "把 <code>static</code> 关键字删掉再跑一遍，看看第一行输出的 3 5 7 变成什么！",
          starter: `#include <stdio.h>

int counter(void) {
    static int x = 1;   // 试着删掉 static 再跑！
    x += 2;
    return x;
}

int fib(int n) {
    if (n <= 2) return 1;
    return fib(n - 1) + fib(n - 2);
}

int main(void) {
    int c1 = counter();
    int c2 = counter();
    int c3 = counter();
    printf("counter 三次: %d %d %d\\n", c1, c2, c3);
    printf("fib(7) = %d\\n", fib(7));
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "static 局部变量",
            badge: "存储类别",
            syntax: "static int x = 1;",
            params: "作用域仍仅限本函数内部（外面访问不到），但生存期延长到整个程序结束。",
            tip: "只初始化一次！未赋初值自动为 0！"
          }
        ],
        stepper: {
          title: "例子：一步步看 static int x 在两次调用间的保留过程",
          code: [
            "int f(void) {",
            "    static int x = 1;",
            "    x += 2;",
            "    return x;",
            "}",
            "// main: printf(\"%d \", f()); printf(\"%d\", f());"
          ],
          steps: [
            { line: 2, explain: "第 1 次进 f()：static 变量 x 初始化为 1（仅此一次！）。", vars: [{ name: "static x", type: "int", val: "1", changed: true }], out: "" },
            { line: 3, explain: "第 1 次执行 x += 2，x 变成 3 并返回打印。", vars: [{ name: "static x", type: "int", val: "3", changed: true }], out: "3 " },
            { line: 2, explain: "第 2 次进 f()：跳过初始化行！x 保持上次留下的 3。", vars: [{ name: "static x", type: "int", val: "3" }], out: "3 " },
            { line: 3, explain: "第 2 次执行 x += 2，x 变成 5 并返回打印！", vars: [{ name: "static x", type: "int", val: "5", changed: true }], out: "3 5" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案（重名遮蔽 + static）",
          code: `#include <stdio.h>
int g = 10;
int fun(int a) {
    static int b = 2;
    b += a;
    return b;
}
int main(void) {
    int g = 5;
    int r1 = fun(3);
    int r2 = fun(4);
    printf("%d %d %d\\n", g, r1, r2);
    return 0;
}`,
          expected: "5 5 9",
          explain: "main 中局部 g=5 遮蔽了全局 g=10；先算 fun(3) 得 5，再算 fun(4) 在 5 基础上加 4 得 9！"
        },
        exercises: [
          {
            id: "ex_c5_2_1",
            tag: "独立写",
            title: "递归求斐波那契数列第 n 项",
            desc: "已知 <code>F(1) = 1, F(2) = 1, F(n) = F(n-1) + F(n-2)</code>。写递归函数读入 <code>n</code>（1 <= n <= 25），输出 <code>F(n)</code>。",
            sampleIn: "8",
            sampleOut: "21",
            starter: `#include <stdio.h>

int fib(int n) {
    // 补全递归出口与递推式
    return 0;
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\\n", fib(n));
    return 0;
}
`,
            hints: [
              "出口：if (n <= 2) return 1;",
              "递推：return fib(n - 1) + fib(n - 2);"
            ],
            solution: `#include <stdio.h>\nint fib(int n){ if(n<=2) return 1; return fib(n-1)+fib(n-2); }\nint main(void){ int n; scanf("%d",&n); printf("%d\\n",fib(n)); return 0; }\n`,
            cases: [
              { input: "8\n", expected: "21", hidden: false },
              { input: "1\n", expected: "1", hidden: false },
              { input: "12\n", expected: "144", hidden: true }
            ]
          }
        ],
        mindCard: [
          "<code>static</code> 局部变量：<b>只初始化一次、保留上次值、未赋初值默认为 0</b>。",
          "局部与全局变量重名时，函数内优先使用局部变量。",
          "递归两要素：<b>终止出口 + 向出口缩小的递推式</b>。"
        ],
        bridge: "前 5 章把 C 语言控制流和函数全部打通！从第 6 章开始，进入期末占比最高、最容易出难题的「数组、字符串、指针、结构体与预处理」！"
      }
    ],
    exitExam: {
      durationMin: 15,
      desc: "限时 15 分钟独立完成 2 道函数封装实战题。",
      problems: [
        {
          id: "exam_c5_1",
          tag: "出门考 1",
          title: "函数求区间素数之和",
          desc: "自定义 isPrime 函数，输入两个正整数 a 和 b（a <= b），输出 [a, b] 内所有素数之和。",
          sampleIn: "1 10",
          sampleOut: "17",
          starter: `#include <stdio.h>\n\nint isPrime(int n) {\n    \n}\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint isPrime(int n){ if(n<2) return 0; for(int i=2;i*i<=n;i++) if(n%i==0) return 0; return 1; }\nint main(void){ int a,b,s=0; scanf("%d%d",&a,&b); for(int i=a;i<=b;i++) if(isPrime(i)) s+=i; printf("%d\\n",s); return 0; }\n`,
          cases: [
            { input: "1 10\n", expected: "17", hidden: false },
            { input: "10 20\n", expected: "60", hidden: true },
            { input: "4 4\n", expected: "0", hidden: true }
          ]
        },
        {
          id: "exam_c5_2",
          tag: "出门考 2",
          title: "递归求 1+2+...+n",
          desc: "写递归函数 sumTo(int n) 返回 1 到 n 的和，读入正整数 n 并输出结果。",
          sampleIn: "100",
          sampleOut: "5050",
          starter: `#include <stdio.h>\n\nint sumTo(int n) {\n    \n}\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint sumTo(int n){ if(n<=1) return n; return n + sumTo(n-1); }\nint main(void){ int n; scanf("%d",&n); printf("%d\\n",sumTo(n)); return 0; }\n`,
          cases: [
            { input: "100\n", expected: "5050", hidden: false },
            { input: "1\n", expected: "1", hidden: true },
            { input: "10\n", expected: "55", hidden: true }
          ]
        }
      ]
    }
  }
];
