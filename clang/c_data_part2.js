// ==================== C 语言互动教材 · 第 6～10 章（数组/字符串/指针/构造类型/预处理/填空专项）+ 原版 36 题 ====================
window.C_CHAPTERS_PART2 = [
  // ==================== 第 6 章：一维数组与二维数组 ====================
  {
    id: "c6",
    num: 6,
    title: "一维数组与二维数组",
    shortTitle: "数组与矩阵",
    subtitle: "倒置/删除/冒泡核心骨架 · 省行不省列 · 行主序地址与矩阵原地转置",
    checklist: [
      "不翻书写出数组倒置（i < n/2）、删除前移（i < n-1）和冒泡优化（flag == 0 break）",
      "背熟二维数组「省行不省列」与行主序地址公式 首地址 + (i*列数 + j)*sizeof",
      "熟练写出 n×n 方阵主/副对角线判断和原地转置（j = i + 1）"
    ],
    lessons: [
      {
        id: "c6/1",
        code: "6.1",
        title: "一维数组：倒置、删除与冒泡排序 3 大必背骨架",
        summary: "数组是一排紧挨着的抽屉，下标永远从 0 到 n-1；一维数组名作实参传的是首地址！",
        intuition: [
          "声明 <code>int a[5];</code> 就在内存里批了一排 5 个连着的格子：<code>a[0]</code> 到 <code>a[4]</code>。<b>不存在 <code>a[5]</code></b>！越界访问 C 语言不会提醒你，而是悄悄踩坏别人的内存。",
          "最重要的一条和第 5 章形成对比：<b>一维数组名 <code>a</code> 作函数实参时，传递的是首元素地址</b>——在函数里改 <code>a[i]</code>，原数组会跟着一起变！"
        ],
        playground: {
          title: "图 · 动手测试一维数组倒置、删除与冒泡（对比正确与手滑边界）",
          type: "c6_1d",
          goals: [
            "点「正确倒置（i < n/2）」看首尾对称交换成功",
            "点「错写倒置（i < n）」亲眼看换了两次变回原样！",
            "点「删除下标 1（i < n-1）」观察后面元素整体左移",
            "连点「冒泡跑一轮」直到触发 flag == 0 提前退出"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：PTA 程序填空三大边界惨案", body: "① 原地倒置写成 <code>i < n</code> → 换两次白干（必须是 <code>i < n / 2</code>，对称位置是 <code>a[n - 1 - i]</code>）！<br/>② 删除前移写成 <code>i < n</code> → 访问 <code>a[n]</code> 越界（必须是 <code>i < n - 1</code>）！<br/>③ 局部数组只写了 <code>int a[10] = {0};</code> 全 0；但 <code>int a[10];</code> 不初始化里面全是随机垃圾！" }
        ],
        microLab: {
          title: "微实验：冒泡排序优化（带 flag 提前结束）",
          desc: "运行看看：输入一个本就有序的数组 <code>5 1 2 3 4 5</code>，程序只跑 1 轮就提前 <code>break</code> 了！",
          starter: `#include <stdio.h>

int main(void) {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    for (int i = 1; i < n; i++) {
        int flag = 0;
        for (int j = 0; j < n - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                flag = 1;
            }
        }
        if (flag == 0) {
            printf("第 %d 轮无交换，提前结束！\\n", i);
            break;
        }
    }
    for (int i = 0; i < n; i++) printf("%d%c", a[i], i == n - 1 ? '\\n' : ' ');
    return 0;
}
`,
          stdin: "5\n50 20 40 10 30\n"
        },
        functions: [
          {
            name: "数组作形参",
            badge: "数组传参",
            syntax: "void sort(int a[], int n)",
            params: "数组名传进去的是首地址，函数里无法靠 sizeof(a) 知道长度，所以必须额外传一个 int n！",
            tip: "函数内部修改 a[i] 会直接改动 main() 里的原数组！"
          }
        ],
        stepper: {
          title: "例子：一步步看数组原地倒置（n = 4）",
          code: [
            "int a[4] = {10, 20, 30, 40}, n = 4;",
            "for (int i = 0; i < n / 2; i++) {",
            "    int t = a[i];",
            "    a[i] = a[n - 1 - i];",
            "    a[n - 1 - i] = t;",
            "}"
          ],
          steps: [
            { line: 1, explain: "数组初始化为 [10, 20, 30, 40]，n/2 = 2。", vars: [{ name: "a[0..3]", type: "int[4]", val: "[10, 20, 30, 40]" }], out: "" },
            { line: 3, explain: "i = 0 (< 2)：交换 a[0](10) 与 a[3](40)。", vars: [{ name: "i", type: "int", val: "0", changed: true }, { name: "a[0..3]", type: "int[4]", val: "[40, 20, 30, 10]", changed: true }], out: "" },
            { line: 3, explain: "i = 1 (< 2)：交换 a[1](20) 与 a[2](30)。", vars: [{ name: "i", type: "int", val: "1", changed: true }, { name: "a[0..3]", type: "int[4]", val: "[40, 30, 20, 10]", changed: true }], out: "" },
            { line: 2, explain: "i = 2 不再满足 i < 2，循环结束，完美逆序！", vars: [{ name: "a[0..3]", type: "int[4]", val: "[40, 30, 20, 10]" }], out: "" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
void change(int a[], int x) {
    a[0] = 99;
    x = 99;
}
int main(void) {
    int a[2] = {1, 2}, x = 1;
    change(a, x);
    printf("%d %d\\n", a[0], x);
    return 0;
}`,
          expected: "99 1",
          explain: "数组名 a 传首地址，a[0] 被改成 99；普通变量 x 是值传递，main 里的 x 依然是 1！"
        },
        exercises: [
          {
            id: "ex_c6_1_1",
            tag: "PTA 填空改编",
            title: "删除数组指定下标元素",
            desc: "第一行输入 <code>n</code> 和要删除的下标 <code>pos</code>（0 <= pos < n），第二行输入 <code>n</code> 个整数。删除 <code>a[pos]</code> 后，用空格隔开输出剩余的 <code>n-1</code> 个数（行末无多余空格）。",
            sampleIn: "5 2\n10 20 30 40 50",
            sampleOut: "10 20 40 50",
            starter: `#include <stdio.h>

int main(void) {
    int n, pos, a[105];
    scanf("%d %d", &n, &pos);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    // 补全前移循环与长度减一

    for (int i = 0; i < n; i++) {
        printf("%d%c", a[i], i == n - 1 ? '\\n' : ' ');
    }
    return 0;
}
`,
            hints: [
              "从 pos 开始把后一个数往前挪：for (int i = pos; i < n - 1; i++) a[i] = a[i + 1];",
              "循环结束后别忘了 n--;"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    int n,pos,a[105]; scanf("%d%d",&n,&pos);\n    for(int i=0;i<n;i++) scanf("%d",&a[i]);\n    for(int i=pos;i<n-1;i++) a[i]=a[i+1];\n    n--;\n    for(int i=0;i<n;i++) printf("%d%c",a[i],i==n-1?'\\n':' ');\n    return 0;\n}\n`,
            cases: [
              { input: "5 2\n10 20 30 40 50\n", expected: "10 20 40 50", hidden: false },
              { input: "4 0\n7 8 9 10\n", expected: "8 9 10", hidden: false },
              { input: "4 3\n7 8 9 10\n", expected: "7 8 9", hidden: true }
            ]
          }
        ],
        mindCard: [
          "数组倒置：<code>i < n / 2</code>，对称位置 <code>a[n - 1 - i]</code>。",
          "删除元素前移：<code>for (i = pos; i < n - 1; i++) a[i] = a[i + 1]; n--;</code>。",
          "数组名作实参传首地址（会改原数组），普通变量传值（不改原变量）。"
        ],
        bridge: "一排抽屉搞定了，下一节把抽屉叠成表格——「二维数组」的行主序地址公式与原地转置！"
      },
      {
        id: "c6/2",
        code: "6.2",
        title: "二维数组：省行不省列、行主序地址与矩阵原地转置",
        summary: "人脑把二维数组看成表格，但计算机内存其实是按行拉成一条直线——所以编译器必须知道每行有几列！",
        intuition: [
          "二维数组 <code>int a[3][4];</code> 在内存里并不是真的画了个矩阵，而是先把第 0 行 4 个数排成一条线，紧接着排第 1 行、第 2 行（称为<b>行主序</b>）。",
          "正因为内存是一条直线，编译器定位 <code>a[i][j]</code> 时必须算 <code>i * 列数 + j</code>——这就是为什么初始化和函数形参<b>可以省略行数，但绝对不能省略列数</b>（口诀：<b>省行不省列</b>）！"
        ],
        playground: {
          title: "图 · 点击二维表格，实时透视它在内存里如何排成一条直线并算地址",
          type: "c6_2d",
          goals: [
            "点击任意格子观察二维下标与一维内存槽位的对应",
            "点击右下角 a[2][3]，核对地址 1000 + (2*4+3)*4 = 1044",
            "切换查看主对角线（i==j）与副对角线（i+j==n-1）",
            "切换查看原地转置只需遍历的上三角（j = i + 1）"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：二维数组三大必考选择题陷阱", body: "① <code>int a[2][] = {1,2,3,4};</code> ❌ 省列直接编译报错！<br/>② <code>a[1, 2]</code> ❌ 绝不能用逗号！必须写两对方括号 <code>a[1][2]</code>！<br/>③ 地址公式 <code>首地址 + (行下标 × 列数 + 列下标) × sizeof(元素)</code>：乘的是<b>列数</b>不是行数！" }
        ],
        microLab: {
          title: "微实验：验证部分初始化自动补 0 与 n×n 方阵原地转置",
          desc: "把内层循环 <code>int j = i + 1</code> 故意改成 <code>int j = 0</code> 跑一次，亲眼看矩阵转置两次变回原样！",
          starter: `#include <stdio.h>

int main(void) {
    int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    for (int i = 0; i < 3; i++) {
        for (int j = i + 1; j < 3; j++) {  // 试着改成 j = 0 再运行！
            int t = a[i][j];
            a[i][j] = a[j][i];
            a[j][i] = t;
        }
    }
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) printf("%d%c", a[i][j], j == 2 ? '\\n' : ' ');
    }
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "二维数组形参",
            badge: "省行不省列",
            syntax: "void printMat(int a[][10], int rows)",
            params: "第一维行数可省略，第二维列数必须与实参列数严格一致！",
            tip: "主对角线 i == j；副对角线 i + j == n - 1；部分初始化未写元素一律补 0。"
          }
        ],
        stepper: {
          title: "例子：一步步看 int a[2][3] = {{1}, {4, 5}}; 内存如何自动补 0",
          code: [
            "int a[2][3] = {{1}, {4, 5}};",
            "int s = a[0][2] + a[1][2];",
            "printf(\"%d\\n\", s);"
          ],
          steps: [
            { line: 1, explain: "第 0 行只给了 {1}，后两个自动补 0 → {1, 0, 0}；第 1 行 {4, 5} 后一个补 0 → {4, 5, 0}。", vars: [{ name: "a[0]", type: "int[3]", val: "{1, 0, 0}", changed: true }, { name: "a[1]", type: "int[3]", val: "{4, 5, 0}", changed: true }], out: "" },
            { line: 2, explain: "a[0][2] 是 0，a[1][2] 也是 0，相加得 s = 0。", vars: [{ name: "s", type: "int", val: "0", changed: true }], out: "" },
            { line: 3, explain: "输出 0（不是随机值！）。", vars: [{ name: "s", type: "int", val: "0" }], out: "0\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    int a[][3] = {1, 2, 3, 4, 5, 6, 7};
    printf("%d %d\\n", a[1][2], a[2][1]);
    return 0;
}`,
          expected: "6 0",
          explain: "每行 3 列：第 0 行 {1,2,3}，第 1 行 {4,5,6}，第 2 行 {7,0,0}。所以 a[1][2]=6，a[2][1]=0！"
        },
        exercises: [
          {
            id: "ex_c6_2_1",
            tag: "独立写",
            title: "求 n×n 方阵主对角线与副对角线元素之和",
            desc: "第一行输入 <code>n</code>（1 <= n <= 10），接下来 <code>n</code> 行每行 <code>n</code> 个整数。输出主对角线元素之和与副对角线元素之和（空格隔开，中心交点各自都算）。",
            sampleIn: "3\n1 2 3\n4 5 6\n7 8 9",
            sampleOut: "15 15",
            starter: `#include <stdio.h>

int main(void) {
    int n, a[12][12];
    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            scanf("%d", &a[i][j]);

    // 累加主对角线 (i == j) 与副对角线 (i + j == n - 1)

    return 0;
}
`,
            hints: [
              "主对角线就是 a[i][i]；副对角线就是 a[i][n - 1 - i]，甚至一层循环就能算完！",
              "for (int i = 0; i < n; i++) { mainSum += a[i][i]; subSum += a[i][n - 1 - i]; }"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    int n,a[12][12],s1=0,s2=0; scanf("%d",&n);\n    for(int i=0;i<n;i++) for(int j=0;j<n;j++) scanf("%d",&a[i][j]);\n    for(int i=0;i<n;i++){ s1+=a[i][i]; s2+=a[i][n-1-i]; }\n    printf("%d %d\\n",s1,s2);\n    return 0;\n}\n`,
            cases: [
              { input: "3\n1 2 3\n4 5 6\n7 8 9\n", expected: "15 15", hidden: false },
              { input: "2\n10 2\n3 20\n", expected: "30 5", hidden: false },
              { input: "1\n7\n", expected: "7 7", hidden: true }
            ]
          }
        ],
        mindCard: [
          "二维数组铁律：<b>省行不省列</b>；下标只能写 <code>a[i][j]</code> 不能写 <code>a[i,j]</code>。",
          "行主序地址公式：<code>首地址 + (i × 列数 + j) × sizeof(元素)</code>。",
          "原地转置内层从 <code>j = i + 1</code> 开始；只要写了花括号初始化，缺位一律补 <code>0</code>。"
        ],
        bridge: "数字数组全拿下！第 7 章看一种特殊的数组——「字符数组与字符串」，核心秘密全在末尾那个看不见的 '\\0'！"
      }
    ],
    exitExam: {
      durationMin: 15,
      desc: "限时 15 分钟完成 2 道数组与矩阵综合题。",
      problems: [
        {
          id: "exam_c6_1",
          tag: "出门考 1",
          title: "求数组最小值及其首次出现下标",
          desc: "输入 n（1 <= n <= 100）和 n 个整数，输出最小值以及它第一次出现的下标（从 0 开始，空格隔开）。",
          sampleIn: "5\n8 3 9 3 6",
          sampleOut: "3 1",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ int n,a[105]; scanf("%d",&n); for(int i=0;i<n;i++) scanf("%d",&a[i]); int idx=0; for(int i=1;i<n;i++) if(a[i]<a[idx]) idx=i; printf("%d %d\\n",a[idx],idx); return 0; }\n`,
          cases: [
            { input: "5\n8 3 9 3 6\n", expected: "3 1", hidden: false },
            { input: "4\n-1 -5 -5 0\n", expected: "-5 1", hidden: true },
            { input: "1\n42\n", expected: "42 0", hidden: true }
          ]
        },
        {
          id: "exam_c6_2",
          tag: "出门考 2",
          title: "矩阵每行元素之和",
          desc: "输入行数 m 和列数 n（<= 10）及 m×n 矩阵，依次输出每一行的元素之和（每行一个整数）。",
          sampleIn: "2 3\n1 2 3\n4 5 6",
          sampleOut: "6\n15",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ int m,n,x; scanf("%d%d",&m,&n); for(int i=0;i<m;i++){ int s=0; for(int j=0;j<n;j++){ scanf("%d",&x); s+=x; } printf("%d\\n",s); } return 0; }\n`,
          cases: [
            { input: "2 3\n1 2 3\n4 5 6\n", expected: "6\n15", hidden: false },
            { input: "3 2\n-1 1\n5 5\n0 9\n", expected: "0\n10\n9", hidden: true }
          ]
        }
      ]
    }
  },

  // ==================== 第 7 章：字符数组与字符串 ====================
  {
    id: "c7",
    num: 7,
    title: "字符数组与字符串",
    shortTitle: "字符串",
    subtitle: "'\\0' 结束符与 +1 铁律 · strcpy/strcmp · 字符数字提取与单词统计",
    checklist: [
      "清晰区分 sizeof 与 strlen，任何构造新串循环末尾绝不漏 s2[k] = '\\0'",
      "绝不写 s = \"abc\" 或 s1 == s2，熟练使用 strcpy / strcmp / strlen",
      "背熟数字计数桶 A[s[k]-'0']++ 与提取拼整数 x = x*10 + (s[i]-'0')"
    ],
    lessons: [
      {
        id: "c7/1",
        code: "7.1",
        title: "'\\0' 结束符：C 语言字符串的命根子",
        summary: "C 语言里没有独立的 string 类型，字符串就是「末尾站着一个 '\\0' 哨兵的字符数组」。",
        intuition: [
          "当 <code>printf(\"%s\", s)</code> 或 <code>strlen(s)</code> 工作时，它根本不知道你的数组开了多大，它只会从 <code>s[0]</code> 开始一个一个往后走，<b>直到撞见第一个 <code>'\\0'</code>（数值 0）才刹住车</b>。",
          "所以如果你往中间塞了一个 <code>'\\0'</code>，后面字就全被截断；如果你构造新串忘了在末尾放 <code>'\\0'</code>，它就会冲出数组一路把内存乱码全打出来！"
        ],
        playground: {
          title: "图 · 动手改字符串、中间插 '\\0' 或删掉末尾 '\\0' 看内存后果",
          type: "c7_str",
          goals: [
            "修改输入框里的文字，观察数组长度始终多 1 字节",
            "点「把 s[3] 改成 '\\0'」，亲眼看 %s 在中途立刻刹车",
            "点「删掉末尾 '\\0'」，观察越界输出乱码灾难",
            "点「还原」记住「数组长度 +1 铁律」"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：字符串四大必考雷区", body: "① 题目说最多 100 字符，必须开 <code>char s[101];</code>（+1 装 <code>'\\0'</code>）！<br/>② <code>char s1[] = {'a','b'};</code> 占 2 字节（无 <code>'\\0'</code>），<code>char s2[] = \"ab\";</code> 占 3 字节（自带 <code>'\\0'</code>）！<br/>③ ❌ 不能 <code>s = \"XMU\";</code>，必须 <code>strcpy(s, \"XMU\");</code>！<br/>④ ❌ 不能 <code>if (s1 == s2)</code>，必须 <code>if (strcmp(s1, s2) == 0)</code>！" }
        ],
        microLab: {
          title: "微实验：对比 sizeof、strlen、strcpy、strcmp 和中途 '\\0'",
          desc: "运行看看：同样是 6 个字母的数组，为什么 <code>sizeof</code> 是 7 而 <code>strlen</code> 遇到中途 <code>'\\0'</code> 就变成了 2！",
          starter: `#include <stdio.h>
#include <string.h>

int main(void) {
    char s1[] = {'a', 'b', '\\0', 'c', 'd', '\\0'};
    char s2[20];
    strcpy(s2, "XMU");
    printf("s1 输出: %s, strlen=%zu, sizeof=%zu\\n", s1, strlen(s1), sizeof(s1));
    printf("s2 = %s, strcmp(s2, \\"XMU\\") = %d\\n", s2, strcmp(s2, "XMU"));
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "strlen / strcpy / strcmp",
            badge: "<string.h>",
            syntax: "strlen(s) | strcpy(dest, src) | strcmp(s1, s2)",
            params: "strlen 不计 '\\0'；strcpy 把 src 连同 '\\0' 拷贝进 dest；strcmp 按字典序比较。",
            ret: "strcmp 相等返回 0，s1 < s2 返回负数，s1 > s2 返回正数。",
            tip: "别忘了在开头加 #include <string.h>！"
          }
        ],
        stepper: {
          title: "例子：一步步看手写字符串拷贝（重点看最后一行封尾！）",
          code: [
            "char s1[] = \"Hi\", s2[10];",
            "int k = 0;",
            "while (s1[k] != '\\0') {",
            "    s2[k] = s1[k];",
            "    k++;",
            "}",
            "s2[k] = '\\0';  // 千万别漏！"
          ],
          steps: [
            { line: 1, explain: "s1 = {'H','i','\\0'}，s2 里面全是未初始化垃圾值。", vars: [{ name: "s1", type: "char[3]", val: "{'H','i','\\0'}" }, { name: "s2", type: "char[10]", val: "{?,?,?...}" }], out: "" },
            { line: 4, explain: "k=0：s2[0] = 'H'，k 变 1。", vars: [{ name: "k", type: "int", val: "1", changed: true }, { name: "s2", type: "char[10]", val: "{'H',?,?...}", changed: true }], out: "" },
            { line: 4, explain: "k=1：s2[1] = 'i'，k 变 2；下轮检查 s1[2]=='\\0' 退出循环。", vars: [{ name: "k", type: "int", val: "2", changed: true }, { name: "s2", type: "char[10]", val: "{'H','i',?...}", changed: true }], out: "" },
            { line: 7, explain: "补上 s2[2] = '\\0' 封尾！s2 终于成为合法字符串 \"Hi\"。", vars: [{ name: "s2", type: "char[10]", val: "{'H','i','\\0',...}", changed: true }], out: "" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[] = "abc\\0def";
    printf("%s %zu %zu\\n", s, strlen(s), sizeof(s));
    return 0;
}`,
          expected: "abc 3 8",
          explain: "%s 和 strlen 都在第一个 '\\0' 停住，故输出 abc 和 3；但 sizeof 算整个数组占用的总字节：a b c \\0 d e f 再加末尾自带的 \\0，共 8 字节！"
        },
        exercises: [
          {
            id: "ex_c7_1_1",
            tag: "PTA 14次经典",
            title: "大小写字母互换并封尾输出",
            desc: "读入一个不含空格的字符串 <code>s1</code>（长度 <= 80），将其中的大写字母变小写、小写变大写，其余字符不变存入 <code>s2</code> 并输出（注意末尾手动补 <code>'\\0'</code>！）。",
            sampleIn: "Hello_XMU26!",
            sampleOut: "hELLO_xmu26!",
            starter: `#include <stdio.h>

int main(void) {
    char s1[85], s2[85];
    scanf("%s", s1);
    int k = 0;
    while (s1[k] != '\\0') {
        if (s1[k] >= 'a' && s1[k] <= 'z') s2[k] = s1[k] - 32;
        else if (s1[k] >= 'A' && s1[k] <= 'Z') s2[k] = s1[k] + 32;
        else /* 补全原样复制 */;
        k++;
    }
    // 补全封尾语句！
    printf("%s\\n", s2);
    return 0;
}
`,
            hints: [
              "else s2[k] = s1[k];",
              "循环外一定加：s2[k] = '\\0';"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    char s1[85], s2[85]; scanf("%s", s1);\n    int k=0;\n    while(s1[k]!='\\0'){\n        if(s1[k]>='a'&&s1[k]<='z') s2[k]=s1[k]-32;\n        else if(s1[k]>='A'&&s1[k]<='Z') s2[k]=s1[k]+32;\n        else s2[k]=s1[k];\n        k++;\n    }\n    s2[k]='\\0';\n    printf("%s\\n", s2);\n    return 0;\n}\n`,
            cases: [
              { input: "Hello_XMU26!\n", expected: "hELLO_xmu26!", hidden: false },
              { input: "AbC\n", expected: "aBc", hidden: false },
              { input: "12345\n", expected: "12345", hidden: true }
            ]
          }
        ],
        mindCard: [
          "数组长度 <b>+1 铁律</b>；手写构造新串循环外必补 <code>s2[k] = '\\0';</code>。",
          "<code>strlen</code> 算到第一个 <code>'\\0'</code>（不含），<code>sizeof</code> 算数组总字节。",
          "字符串赋值用 <code>strcpy</code>，判相等用 <code>strcmp(a, b) == 0</code>。"
        ],
        bridge: "下一节直击 PTA 字符串最高频的两类编程题：读含空格整行 + 从杂乱字符里提取数字！"
      },
      {
        id: "c7/2",
        code: "7.2",
        title: "含空格输入、字符转数字（s[i]-'0'）与单词统计",
        summary: "背熟两个核心模板：数字提取 x = x*10 + (s[i]-'0')，计数桶 A[s[i]-'0']++！",
        intuition: [
          "<code>scanf(\"%s\", s)</code> 一遇到空格就停，读整行带空格句子要用 <code>fgets(s, sizeof(s), stdin)</code>（注意末尾可能带 <code>'\\n'</code>）或传统课本里的 <code>gets()</code>。",
          "字符 <code>'0'~'9'</code> 在 ASCII 表里连在一起（48~57），所以 <code>s[i] - '0'</code> 直接把它还原成整数 <code>0~9</code>——这就是 PTA 程序填空反复考的黄金公式！"
        ],
        playground: {
          title: "图 · 字符提取拼整数（s[i] - '0'）实时透视器",
          type: "c7_digit",
          goals: [
            "修改输入框里的混合字符串观察过滤过程",
            "观察每个数字字符如何减去 '0'(48) 拼进整数 x",
            "点「试 \"a0b9c5\"」看前导 0 如何被自然吃掉",
            "点「试 \"xmu2026\"」验证提取结果 2026"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：scanf(\"%d\", &n) 后直接读整行会读到空行！", body: "老生常谈的回车坑：<code>scanf(\"%d\", &n);</code> 会把回车留在缓冲区，后面直接 <code>fgets</code> 会立刻读到空行！先加一句 <code>getchar();</code> 吃掉回车！" }
        ],
        microLab: {
          title: "微实验：统计含多个连续空格的句子中有几个单词",
          desc: "运行看看：无论开头空格、结尾空格还是中间 3 个连续空格，<code>str[i]==' ' && str[i+1]!=' '</code> 都能精准计数！",
          starter: `#include <stdio.h>
#include <string.h>

int main(void) {
    char str[120];
    fgets(str, sizeof(str), stdin);
    // 去掉 fgets 末尾的换行符
    size_t len = strlen(str);
    if (len > 0 && str[len - 1] == '\\n') str[len - 1] = '\\0';

    int num = 0;
    if (str[0] != ' ' && str[0] != '\\0') num = 1;
    for (int i = 0; str[i + 1] != '\\0'; i++) {
        if (str[i] == ' ' && str[i + 1] != ' ') num++;
    }
    printf("单词数 = %d\\n", num);
    return 0;
}
`,
          stdin: "  hello   xmu  c   world  \n"
        },
        functions: [
          {
            name: "fgets()",
            badge: "<stdio.h>",
            syntax: "fgets(s, sizeof(s), stdin);",
            params: "安全读取一整行（可含空格），最多读 sizeof(s)-1 个字符并自动加 '\\0'。",
            tip: "fgets 会把行末 '\\n' 也读进数组，通常用 strcspn 或判断末尾改 '\\0' 去掉它！"
          }
        ],
        stepper: {
          title: "例子：一步步看 \"a1b7\" 如何拼成整数 17",
          code: [
            "char s[] = \"a1b7\"; int x = 0;",
            "for (int i = 0; s[i] != '\\0'; i++) {",
            "    if (s[i] >= '0' && s[i] <= '9')",
            "        x = x * 10 + (s[i] - '0');",
            "}"
          ],
          steps: [
            { line: 1, explain: "s = \"a1b7\", x = 0。", vars: [{ name: "x", type: "int", val: "0" }], out: "" },
            { line: 3, explain: "i=0：s[0]='a' 不是数字，跳过。", vars: [{ name: "i", type: "int", val: "0" }, { name: "x", type: "int", val: "0" }], out: "" },
            { line: 4, explain: "i=1：s[1]='1' 是数字！x = 0*10 + ('1'-'0') = 1。", vars: [{ name: "i", type: "int", val: "1", changed: true }, { name: "x", type: "int", val: "1", changed: true }], out: "" },
            { line: 3, explain: "i=2：s[2]='b' 不是数字，跳过。", vars: [{ name: "i", type: "int", val: "2" }, { name: "x", type: "int", val: "1" }], out: "" },
            { line: 4, explain: "i=3：s[3]='7' 是数字！x = 1*10 + 7 = 17！", vars: [{ name: "i", type: "int", val: "3", changed: true }, { name: "x", type: "int", val: "17", changed: true }], out: "" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    char s[] = "2026";
    int A[10] = {0};
    for (int i = 0; s[i] != '\\0'; i++) A[s[i] - '0']++;
    printf("%d %d %d\\n", A[0], A[2], A[6]);
    return 0;
}`,
          expected: "1 2 1",
          explain: "'0' 出现 1 次，'2' 出现 2 次，'6' 出现 1 次！"
        },
        exercises: [
          {
            id: "ex_c7_2_1",
            tag: "PTA 14次原题",
            title: "提取字符串中所有数字组成整数",
            desc: "读入一个不含空格的字符串 <code>s</code>，提取其中所有数字字符 <code>'0'~'9'</code> 按顺序组成一个整数输出（无数字输出 0）。",
            sampleIn: "1ae7$23",
            sampleOut: "1723",
            starter: `#include <stdio.h>

int fun(char s[]) {
    int i, x = 0;
    for (i = 0; s[i] != '\\0'; i++) {
        // 补全数字判断与累乘累加

    }
    return x;
}

int main(void) {
    char s[105];
    scanf("%s", s);
    printf("%d\\n", fun(s));
    return 0;
}
`,
            hints: [
              "判断数字字符：if (s[i] >= '0' && s[i] <= '9')",
              "累乘累加：x = x * 10 + (s[i] - '0');"
            ],
            solution: `#include <stdio.h>\nint fun(char s[]){\n    int i,x=0;\n    for(i=0;s[i]!='\\0';i++) if(s[i]>='0'&&s[i]<='9') x=x*10+(s[i]-'0');\n    return x;\n}\nint main(void){ char s[105]; scanf("%s",s); printf("%d\\n",fun(s)); return 0; }\n`,
            cases: [
              { input: "1ae7$23\n", expected: "1723", hidden: false },
              { input: "abc\n", expected: "0", hidden: false },
              { input: "00x45y\n", expected: "45", hidden: true }
            ]
          }
        ],
        mindCard: [
          "数字计数桶：<code>A[s[k] - '0']++;</code>（千万别漏 <code>-'0'</code>！）。",
          "提取拼整数：<code>x = x * 10 + (s[i] - '0');</code>。",
          "单词起点判据：<code>str[i] == ' ' && str[i + 1] != ' '</code>（外加特判 <code>str[0]</code>）。"
        ],
        bridge: "接下来是 C 语言的灵魂、第 15 周与期末压轴重头戏——第 8 章「指针」！用门牌号直觉，5 分钟彻底看透 * 和 &！"
      }
    ],
    exitExam: {
      durationMin: 15,
      desc: "限时 15 分钟完成 2 道字符串经典实战题。",
      problems: [
        {
          id: "exam_c7_1",
          tag: "出门考 1",
          title: "统计字符串中大写字母个数",
          desc: "读入一行不含空格的字符串（长度 <= 100），输出其中大写英文字母的个数。",
          sampleIn: "Xmu2026C_Lang",
          sampleOut: "3",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ char s[105]; scanf("%s",s); int c=0; for(int i=0;s[i];i++) if(s[i]>='A'&&s[i]<='Z') c++; printf("%d\\n",c); return 0; }\n`,
          cases: [
            { input: "Xmu2026C_Lang\n", expected: "3", hidden: false },
            { input: "abcdef\n", expected: "0", hidden: true },
            { input: "ABCXYZ\n", expected: "6", hidden: true }
          ]
        },
        {
          id: "exam_c7_2",
          tag: "出门考 2",
          title: "判断回文字符串",
          desc: "读入一个不含空格的字符串（长度 <= 100），如果正读反读完全一样输出 <code>YES</code>，否则输出 <code>NO</code>。",
          sampleIn: "level",
          sampleOut: "YES",
          starter: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\n#include <string.h>\nint main(void){ char s[105]; scanf("%s",s); int n=strlen(s), ok=1; for(int i=0;i<n/2;i++) if(s[i]!=s[n-1-i]){ ok=0; break; } printf("%s\\n", ok?"YES":"NO"); return 0; }\n`,
          cases: [
            { input: "level\n", expected: "YES", hidden: false },
            { input: "hello\n", expected: "NO", hidden: true },
            { input: "abba\n", expected: "YES", hidden: true }
          ]
        }
      ]
    }
  },

  // ==================== 第 8 章：指针（期末压轴核心） ====================
  {
    id: "c8",
    num: 8,
    title: "指针（期末压轴核心）",
    shortTitle: "指针核心",
    subtitle: "门牌号 & 与敲门 * · 指针移动与 *p++ vs (*p)++ · 指针传参真 swap",
    checklist: [
      "分清声明里的 int *p 和语句里的 *p = 99，绝不解引用 NULL 或野指针",
      "准确区分 *p++、(*p)++、*++p 以及 p[i] == *(p + i)",
      "会用指针作函数参数写出真正能修改实参的 swap(&a, &b) 与多返回值函数"
    ],
    lessons: [
      {
        id: "c8/1",
        code: "8.1",
        title: "指针本质：专门存「门牌号」的变量（& 和 *）",
        summary: "抛开吓人的术语：& 是「查门牌号」，* 是「按门牌号找上门改家具」。",
        intuition: [
          "内存就像一条长街，每个变量住在一间带门牌号（如 <code>0x1000</code>）的房间里。<b>指针变量 <code>int *p;</code> 就是一个专门用来写别人门牌号的小本子</b>。",
          "记住两个动作就够了：<br/>• <b><code>&amp;a</code>（取地址）</b>：查出变量 <code>a</code> 的门牌号（如 <code>p = &amp;a;</code>）。<br/>• <b><code>*p</code>（解引用）</b>：照着小本子上的门牌号找上门，直接读写那间屋子里的东西（如 <code>*p = 99;</code> 就把 <code>a</code> 改成了 99）！"
        ],
        playground: {
          title: "图 · 指针内存连线图：亲手改门牌号、敲门改值、体验空指针崩溃",
          type: "c8_ptr",
          goals: [
            "点击 p = &a，看指针 p 存进 0x1000 指向 a",
            "点击 p = &b，看指针改指向 b（0x1004）",
            "点击 *p = 99，看指向的变量值被隔空改写为 99",
            "点击 p = NULL 后解引用，记住绝对不能碰空指针/野指针！"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：野指针惨案（声明后没赋值就 *p = 5）", body: "写 <code>int *p; *p = 5;</code> 是 C 语言头号崩溃杀手！刚声明的局部指针 <code>p</code> 里装的是随机垃圾地址，往随机地址写 5 立刻段错误（RE）！<br/>✅ 铁律：指针定义时要么立刻指向合法变量 <code>int *p = &a;</code>，要么先赋 <code>NULL</code>。" }
        ],
        microLab: {
          title: "微实验：终于写出真正能交换两个数的 swap(&a, &b)！",
          desc: "还记得第 5 章失败的 <code>swap_bad(a, b)</code> 吗？加上指针后，看 <code>main</code> 里的 <code>a, b</code> 真的互换了！",
          starter: `#include <stdio.h>

void swap(int *pa, int *pb) {
    int t = *pa;
    *pa = *pb;
    *pb = t;
}

int main(void) {
    int a = 10, b = 20;
    swap(&a, &b);
    printf("交换成功：a = %d, b = %d\\n", a, b);
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "& 与 *",
            badge: "指针双雄",
            syntax: "int *p = &a;  *p = 99;",
            params: "声明里的 * 表示「p 是指针类型」；执行语句里的 * 表示「取出 p 指向的内存」。",
            tip: "p 变了只是换了指向的房间；*p 变了才是改了房间里的数值！"
          }
        ],
        stepper: {
          title: "例子：一步步看 swap(&a, &b) 如何隔空修改 main() 的变量",
          code: [
            "void swap(int *pa, int *pb) {",
            "    int t = *pa;",
            "    *pa = *pb;",
            "    *pb = t;",
            "}",
            "// main: int a=10, b=20; swap(&a, &b);"
          ],
          steps: [
            { line: 1, explain: "pa 拿到 a 的地址(&a)，pb 拿到 b 的地址(&b)。", vars: [{ name: "main::a", type: "int", val: "10" }, { name: "main::b", type: "int", val: "20" }, { name: "pa", type: "int*", val: "→ a" }, { name: "pb", type: "int*", val: "→ b" }], out: "" },
            { line: 2, explain: "t = *pa：顺着 pa 找到 a 的值 10 存进 t。", vars: [{ name: "main::a", type: "int", val: "10" }, { name: "main::b", type: "int", val: "20" }, { name: "t", type: "int", val: "10", changed: true }], out: "" },
            { line: 3, explain: "*pa = *pb：把 pb 指着的 b(20) 直接写进 pa 指着的 a！", vars: [{ name: "main::a", type: "int", val: "20", changed: true }, { name: "main::b", type: "int", val: "20" }, { name: "t", type: "int", val: "10" }], out: "" },
            { line: 4, explain: "*pb = t：把 t(10) 直接写进 pb 指着的 b！交换彻底成功！", vars: [{ name: "main::a", type: "int", val: "20" }, { name: "main::b", type: "int", val: "10", changed: true }], out: "" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    int a = 5, b = 8;
    int *p = &a, *q = &b;
    *p = *q + 2;
    p = q;
    *p = 100;
    printf("%d %d\\n", a, b);
    return 0;
}`,
          expected: "10 100",
          explain: "*p = *q + 2 把 a 改成 8+2=10；接着 p = q 让 p 改指向 b；最后 *p = 100 改的是 b，所以 a=10, b=100！"
        },
        exercises: [
          {
            id: "ex_c8_1_1",
            tag: "期末高频",
            title: "用指针参数一次带回「最大值与最小值」",
            desc: "补全函数 <code>void minMax(int a, int b, int *pMin, int *pMax)</code>，把较小数写进 <code>*pMin</code>，较大数写进 <code>*pMax</code>。",
            sampleIn: "37 12",
            sampleOut: "12 37",
            starter: `#include <stdio.h>

void minMax(int a, int b, int *pMin, int *pMax) {
    // 补全比较并通过 *pMin、*pMax 带回结果

}

int main(void) {
    int a, b, mn, mx;
    scanf("%d %d", &a, &b);
    minMax(a, b, &mn, &mx);
    printf("%d %d\\n", mn, mx);
    return 0;
}
`,
            hints: [
              "if (a < b) { *pMin = a; *pMax = b; } else { *pMin = b; *pMax = a; }",
              "注意前面必须加 * 才是改外面的 mn 和 mx！"
            ],
            solution: `#include <stdio.h>\nvoid minMax(int a,int b,int *pMin,int *pMax){\n    if(a<b){ *pMin=a; *pMax=b; } else { *pMin=b; *pMax=a; }\n}\nint main(void){ int a,b,mn,mx; scanf("%d%d",&a,&b); minMax(a,b,&mn,&mx); printf("%d %d\\n",mn,mx); return 0; }\n`,
            cases: [
              { input: "37 12\n", expected: "12 37", hidden: false },
              { input: "-5 9\n", expected: "-5 9", hidden: false },
              { input: "8 8\n", expected: "8 8", hidden: true }
            ]
          }
        ],
        mindCard: [
          "<code>&a</code> 取门牌号，<code>*p</code> 顺着门牌号找上门读写。",
          "<code>p = q</code> 是换指向（改门牌号）；<code>*p = *q</code> 是改房间里的值！",
          "想让函数修改外部变量或带回多个结果，形参用指针、实参传 <code>&x</code>。"
        ],
        bridge: "接下来看指针和数组的亲密关系，以及选择题最爱考的 *p++ vs (*p)++！"
      },
      {
        id: "c8/2",
        code: "8.2",
        title: "指针与数组、字符串：看懂 p++、*p++ 与 (*p)++",
        summary: "数组下标 a[i] 在编译器眼里其实完全等价于 *(a + i)！",
        intuition: [
          "数组名 <code>a</code> 在绝大多数表达式里会自动变成<b>首元素地址 <code>&a[0]</code></b>。所以 <code>int *p = a;</code> 之后，<code>p[i]</code>、<code>*(p + i)</code>、<code>a[i]</code>、<code>*(a + i)</code> 四种写法指向完全同一个元素！",
          "选择题头号陷阱在于 <code>*</code> 和 <code>++</code> 优先级相同且从右往左结合：<br/>• <b><code>*p++</code></b> = <code>*(p++)</code>：先取出当前元素，再把指针右移一格。<br/>• <b><code>(*p)++</code></b>：指针不动，把指向的那个元素的值加 1！"
        ],
        playground: {
          title: "图 · 动手按 p++、*p++、(*p)++，亲眼看指针箭头怎么走",
          type: "c8_ptr_arr",
          goals: [
            "点击 p++：看到地址跳 +4 字节（1 个 int 宽度）",
            "点击 val = *p++：看到取出旧值且指针右移，原数组值没变",
            "点击 (*p)++：看到指针不动、当前指向元素自己 +1",
            "点重置彻底分清带括号与不带括号的区别"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：数组名 a 是地址常量，绝不能写 a++！", body: "<code>int a[5]; int *p = a;</code> 里，指针变量 <code>p++</code> ✅ 完全合法；但数组名 <code>a++</code> ❌ 编译报错！因为数组名是固定死的首地址常量，不能被重新赋值。" }
        ],
        microLab: {
          title: "微实验：用纯指针（不写下标 []）遍历数组与求字符串长度",
          desc: "运行看看：用 <code>while (*p != '\\0') p++;</code> 减去首地址 <code>s</code>，两行就写出了 <code>strlen</code>！",
          starter: `#include <stdio.h>

int myStrlen(const char *s) {
    const char *p = s;
    while (*p != '\\0') p++;
    return (int)(p - s);   // 同数组两指针相减 = 中间相隔的元素个数！
}

int main(void) {
    int a[4] = {10, 20, 30, 40};
    int *p = a;
    int v = *p++;
    printf("*p++ 取出 = %d, 现在 *p = %d\\n", v, *p);
    (*p)++;
    printf("(*p)++ 后 a[1] = %d\\n", a[1]);
    printf("myStrlen(\\"Xiamen\\") = %d\\n", myStrlen("Xiamen"));
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "指针算术",
            badge: "数组与指针",
            syntax: "p + k | p2 - p1 | *p++ vs (*p)++",
            params: "p + 1 实际移动 sizeof(*p) 字节；指向同一数组的两个指针相减，结果是相差的元素个数（不是字节数）！",
            tip: "char *p = \"hello\"; 指向只读字符串常量，千万别写 *p = 'H'（会崩溃）！"
          }
        ],
        stepper: {
          title: "例子：一步步看 *p++ 与 (*p)++ 对数组的影响",
          code: [
            "int a[3] = {10, 20, 30};",
            "int *p = a;",
            "int x = *p++;",
            "(*p)++;",
            "printf(\"%d %d %d\\n\", x, a[0], a[1]);"
          ],
          steps: [
            { line: 2, explain: "p 指向 a[0](10)。", vars: [{ name: "a[0..2]", type: "int[3]", val: "[10, 20, 30]" }, { name: "p", type: "int*", val: "→ a[0]" }], out: "" },
            { line: 3, explain: "*p++ 先取出 a[0](10) 给 x，然后 p 移到 a[1]！", vars: [{ name: "x", type: "int", val: "10", changed: true }, { name: "p", type: "int*", val: "→ a[1]", changed: true }], out: "" },
            { line: 4, explain: "(*p)++ 把当前 p 指着的 a[1] 加 1 变成 21，p 仍指着 a[1]。", vars: [{ name: "a[0..2]", type: "int[3]", val: "[10, 21, 30]", changed: true }], out: "" },
            { line: 5, explain: "输出 10 10 21。", vars: [{ name: "a[0..2]", type: "int[3]", val: "[10, 21, 30]" }], out: "10 10 21\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    int a[] = {2, 4, 6, 8};
    int *p = a + 1;
    printf("%d %d\\n", p[2], *(p - 1));
    return 0;
}`,
          expected: "8 2",
          explain: "p 指向 a[1](4)；p[2] 等价于 *(p+2) 即 a[3]=8；*(p-1) 即 a[0]=2！"
        },
        exercises: [
          {
            id: "ex_c8_2_1",
            tag: "指针实战",
            title: "用双指针反转字符串",
            desc: "读入一个不含空格的字符串，使用首尾两个字符指针 <code>left</code> 和 <code>right</code> 原地反转该字符串并输出。",
            sampleIn: "XMU2026",
            sampleOut: "6202UMX",
            starter: `#include <stdio.h>
#include <string.h>

void reverseStr(char *s) {
    char *left = s;
    char *right = s + strlen(s) - 1;
    while (left < right) {
        // 交换 *left 和 *right，并移动指针

    }
}

int main(void) {
    char s[105];
    scanf("%s", s);
    reverseStr(s);
    printf("%s\\n", s);
    return 0;
}
`,
            hints: [
              "char t = *left; *left = *right; *right = t;",
              "交换完别忘移动指针：left++; right--;"
            ],
            solution: `#include <stdio.h>\n#include <string.h>\nvoid reverseStr(char *s){\n    char *l=s, *r=s+strlen(s)-1;\n    while(l<r){ char t=*l; *l=*r; *r=t; l++; r--; }\n}\nint main(void){ char s[105]; scanf("%s",s); reverseStr(s); printf("%s\\n",s); return 0; }\n`,
            cases: [
              { input: "XMU2026\n", expected: "6202UMX", hidden: false },
              { input: "a\n", expected: "a", hidden: false },
              { input: "hello\n", expected: "olleh", hidden: true }
            ]
          }
        ],
        mindCard: [
          "<code>a[i]</code> 完全等价于 <code>*(a + i)</code>；指针变量可 <code>p++</code>，数组名 <code>a++</code> 非法！",
          "<code>*p++</code> 先取值后挪指针；<code>(*p)++</code> 指针不动、元素值 +1。",
          "同一数组两指针相减 <code>p2 - p1</code> 得到相差的<b>元素个数</b>。"
        ],
        bridge: "拿下指针后，第 9 章结构体里的 -> 箭头运算符简直小菜一碟！走起！"
      }
    ],
    exitExam: {
      durationMin: 15,
      desc: "限时 15 分钟独立完成 2 道指针实战题。",
      problems: [
        {
          id: "exam_c8_1",
          tag: "出门考 1",
          title: "指针排序三个整数",
          desc: "输入 3 个整数，用 swap(int *x, int *y) 指针函数将它们按从小到大顺序输出（空格隔开）。",
          sampleIn: "30 10 20",
          sampleOut: "10 20 30",
          starter: `#include <stdio.h>\n\nvoid swap(int *x, int *y) {\n    \n}\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nvoid swap(int *x,int *y){ int t=*x; *x=*y; *y=t; }\nint main(void){ int a,b,c; scanf("%d%d%d",&a,&b,&c); if(a>b) swap(&a,&b); if(a>c) swap(&a,&c); if(b>c) swap(&b,&c); printf("%d %d %d\\n",a,b,c); return 0; }\n`,
          cases: [
            { input: "30 10 20\n", expected: "10 20 30", hidden: false },
            { input: "5 -1 2\n", expected: "-1 2 5", hidden: true },
            { input: "4 4 1\n", expected: "1 4 4", hidden: true }
          ]
        },
        {
          id: "exam_c8_2",
          tag: "出门考 2",
          title: "指针求数组元素之和",
          desc: "输入 n 和 n 个整数，编写 int sumArr(int *p, int n) 用指针遍历求和并输出。",
          sampleIn: "4\n10 20 30 40",
          sampleOut: "100",
          starter: `#include <stdio.h>\n\nint sumArr(int *p, int n) {\n    \n}\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint sumArr(int *p,int n){ int s=0; for(int i=0;i<n;i++) s+=*(p+i); return s; }\nint main(void){ int n,a[105]; scanf("%d",&n); for(int i=0;i<n;i++) scanf("%d",&a[i]); printf("%d\\n",sumArr(a,n)); return 0; }\n`,
          cases: [
            { input: "4\n10 20 30 40\n", expected: "100", hidden: false },
            { input: "3\n-5 5 10\n", expected: "10", hidden: true }
          ]
        }
      ]
    }
  },

  // ==================== 第 9 章：结构体、共用体、枚举与 typedef ====================
  {
    id: "c9",
    num: 9,
    title: "结构体、共用体、枚举与 typedef",
    shortTitle: "构造类型",
    subtitle: "struct 打包与 -> · union 合租内存覆盖 · enum 递增与 typedef 别名",
    checklist: [
      "一眼区分带不带 typedef 时大括号后面的名字是「类型名」还是「变量名」",
      "背熟 p->x 等价于 (*p).x（绝不写 *p.x），能写结构体数组找最高分/排序",
      "彻底记住 union 大小看最大成员、初始化只给 1 值、后写覆盖前写，以及 enum 默认从 0 递增"
    ],
    lessons: [
      {
        id: "c9/1",
        code: "9.1",
        title: "struct 结构体打包：. 与 -> 的优先级坑",
        summary: "结构体把不同类型打包进一个档案袋——同类型可整体赋值，但不能整体 == 或 printf！",
        intuition: [
          "一个学生同时有学号（<code>int</code>）、姓名（<code>char[20]</code>）、成绩（<code>double</code>），用 <code>struct</code> 把它们装进同一个档案袋，每个成员各住各的房间。",
          "访问成员就两条规则：<b>变量用点 <code>s.score</code>，指针用箭头 <code>p->score</code>（等价于 <code>(*p).score</code>）</b>。因为点 <code>.</code> 优先级高于 <code>*</code>，漏括号写成 <code>*p.score</code> 直接报错！"
        ],
        playground: {
          title: "图 · 拆坏结构体指针访问，体验 *p.score 与末尾漏分号报错",
          type: "token_breaker",
          goals: [
            "把 p->score 改成 (*p).score 验证等价",
            "把 p->score 改成错误写法 *p.score 看报错",
            "把 p->score 改成 p.score 看报错",
            "用本机 GCC 真实编译验证正确写法"
          ],
          config: {
            template: "#include <stdio.h>\nstruct Stu { int id; double score; };\nint main(void) {\n    struct Stu s = {101, 95.5}, *p = &s;\n    printf(\"%.1f\\n\", {{LINE}});\n    return 0;\n}\n",
            okDiag: "✅ 完美！<code>p->score</code> 是访问结构体指针成员的标准写法。",
            tokens: [
              {
                kind: "cycle",
                variants: [
                  { text: "p->score", ok: true },
                  { text: "(*p).score", ok: true, diag: "✅ 完全等价！因为先加括号 <code>(*p)</code> 拿到结构体本身，再用点取成员。" },
                  { text: "*p.score", ok: false, diag: "❌ <b>优先级大坑！</b><code>.</code> 的优先级高于 <code>*</code>，编译器把它理解成 <code>*(p.score)</code>，而 p 是指针不能直接用 <code>.</code>！" },
                  { text: "p.score", ok: false, diag: "❌ <b>运算符用错！</b>p 是结构体指针而不是结构体变量，必须用 <code>-></code>！" }
                ]
              }
            ],
            goalChecks: [
              st => st[0] === 1,
              st => st[0] === 2,
              st => st[0] === 3,
              st => st[0] === 0
            ]
          }
        },
        callouts: [
          { kind: "warn", title: "反例避坑：有没有 typedef 决定末尾那个词的身份！", body: "• <code>struct student { int id; } stu;</code> → 没写 <code>typedef</code>，<code>stu</code> 是<b>变量名</b>！<br/>• <code>typedef struct student { int id; } Stu;</code> → 写了 <code>typedef</code>，<code>Stu</code> 是<b>类型别名</b>！<br/>• 结构体同类型可以 <code>s2 = s1;</code> 整体赋值，但<b>绝不能 <code>s1 == s2</code> 或 <code>printf(\"%s\", s1)</code></b>！" }
        ],
        microLab: {
          title: "微实验：结构体数组找出最高分学生",
          desc: "运行看看结构体数组怎么读入、比较和整体赋值（<code>best = stu[i];</code> 一行搞定！）。",
          starter: `#include <stdio.h>

typedef struct {
    char name[20];
    int score;
} Student;

int main(void) {
    int n;
    Student a[50];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%s %d", a[i].name, &a[i].score);
    Student best = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i].score > best.score) best = a[i]; // 同类型可直接整体赋值！
    }
    printf("最高分：%s %d\\n", best.name, best.score);
    return 0;
}
`,
          stdin: "3\nAlice 88\nBob 96\nCindy 91\n"
        },
        functions: [
          {
            name: "struct & ->",
            badge: "结构体",
            syntax: "struct Name { ... };  s.field  p->field",
            params: "定义末尾必须加分号 ; ；结构体变量传参是值传递，传结构体指针或数组名才是地址传递。",
            tip: "给结构体里的字符串成员赋值不能写 s.name = \"Tom\";，必须 strcpy(s.name, \"Tom\");！"
          }
        ],
        stepper: {
          title: "例子：一步步看 PTA 14次原题 s[0].y / s[1].x",
          code: [
            "struct { int x, y; } s[2] = { {1, 3}, {2, 7} };",
            "int r = s[0].y / s[1].x;",
            "printf(\"%d\\n\", r);"
          ],
          steps: [
            { line: 1, explain: "s[0] = {x:1, y:3}，s[1] = {x:2, y:7}。", vars: [{ name: "s[0]", type: "struct", val: "{x=1, y=3}" }, { name: "s[1]", type: "struct", val: "{x=2, y=7}" }], out: "" },
            { line: 2, explain: "s[0].y 是 3，s[1].x 是 2；两个 int 整除 3 / 2 = 1！", vars: [{ name: "r", type: "int", val: "1", changed: true }], out: "" },
            { line: 3, explain: "输出 1。", vars: [{ name: "r", type: "int", val: "1" }], out: "1\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
struct P { int x, y; };
int main(void) {
    struct P a[2] = {{10, 20}, {30, 40}}, *p = a;
    int v1 = p->x++;
    int v2 = (++p)->y;
    printf("%d %d %d\\n", v1, a[0].x, v2);
    return 0;
}`,
          expected: "10 11 40",
          explain: "p->x++ 等价于 (p->x)++：先取出 a[0].x=10 给 v1，然后 a[0].x 自增成 11；接着 (++p)->y 先把指针移向 a[1] 再取 y=40！"
        },
        exercises: [
          {
            id: "ex_c9_1_1",
            tag: "PTA 经典",
            title: "找出平均分最高的同学",
            desc: "输入 <code>n</code>（1 <= n <= 50），接下来 <code>n</code> 行每行给出同学的姓名（无空格）和 2 门课整数成绩。输出总分最高同学的姓名与总分（若并列输出最先出现的）。",
            sampleIn: "3\nTom 80 90\nLily 95 85\nJim 90 90",
            sampleOut: "Lily 180",
            starter: `#include <stdio.h>

typedef struct {
    char name[25];
    int s1, s2;
} Stu;

int main(void) {
    int n;
    Stu a[55];
    scanf("%d", &n);
    // 读入并找出 s1+s2 最大的同学

    return 0;
}
`,
            hints: [
              "用 > 而不是 >=，这样并列时自然保留最先出现的同学！",
              "int best = 0; for (i=1; i<n; i++) if (a[i].s1+a[i].s2 > a[best].s1+a[best].s2) best = i;"
            ],
            solution: `#include <stdio.h>\ntypedef struct { char name[25]; int s1,s2; } Stu;\nint main(void){\n    int n; Stu a[55]; scanf("%d",&n);\n    for(int i=0;i<n;i++) scanf("%s%d%d",a[i].name,&a[i].s1,&a[i].s2);\n    int b=0;\n    for(int i=1;i<n;i++) if(a[i].s1+a[i].s2 > a[b].s1+a[b].s2) b=i;\n    printf("%s %d\\n",a[b].name, a[b].s1+a[b].s2);\n    return 0;\n}\n`,
            cases: [
              { input: "3\nTom 80 90\nLily 95 85\nJim 90 90\n", expected: "Lily 180", hidden: false },
              { input: "2\nA 50 50\nB 60 60\n", expected: "B 120", hidden: true }
            ]
          }
        ],
        mindCard: [
          "<code>struct</code> 定义大括号末尾必须加分号 <code>;</code>；无 <code>typedef</code> 时后面跟的是变量名。",
          "指针访问成员用 <code>p->x</code> 或 <code>(*p).x</code>，绝不写 <code>*p.x</code>。",
          "同类型可整体 <code>s2 = s1;</code>，不能整体 <code>==</code> 或 <code>scanf/printf</code>。"
        ],
        bridge: "结构体是「每人一间独立房」，下一节看「所有人合租同一间房」的 union 共用体！"
      },
      {
        id: "c9/2",
        code: "9.2",
        title: "union 共用体：合租同一块内存的「覆盖效应」",
        summary: "union 的全部考题就围着 3 条死规矩转：大小看最大成员、初始化只给 1 个值、后写彻底冲掉前写！",
        intuition: [
          "如果说 <code>struct</code> 是给每个成员分独立卧室，那 <code>union</code>（共用体）就是<b>所有成员合租同一间房（起始地址完全相同）</b>——同一时刻只有最后住进去的那一个成员有效！",
          "所以当你先写 <code>u.a = 65;</code>，再写 <code>u.f = 3.0f;</code> 时，浮点数的二进制编码直接覆盖了这 4 个字节，再去读 <code>u.a</code> 早就不是 65 了！"
        ],
        playground: {
          title: "图 · union 4 字节小端内存「合租覆盖」实时透视器",
          type: "c9_union",
          goals: [
            "写入 u.a = 65，观察低字节正好是 0x41 ('A')",
            "写入 u.c = 'B'，观察 u.a 的低字节被改成 66",
            "写入 u.f = 3.0f，亲眼看 u.a 被浮点编码彻底覆盖",
            "点击查看 sizeof(union) = 最大成员大小（4 字节）"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：union 初始化绝不能写两个值！", body: "<code>union Data { int a; double b; } d = {10, 3.5};</code> ❌ 错！合租屋一次只能住一个人，初始化列表里<b>只能给 1 个初值</b>（给第一个成员），且大括号 <code>{ }</code> 不能省。" }
        ],
        microLab: {
          title: "微实验：亲眼运行 union 覆盖效应与 sizeof 对比",
          desc: "运行看看：同一组 <code>char + int + double</code> 成员，<code>struct</code> 占 16 字节，<code>union</code> 只占 8 字节！",
          starter: `#include <stdio.h>

struct S { char c; int i; double d; };
union U  { char c; int i; double d; };

int main(void) {
    printf("sizeof(struct S) = %zu, sizeof(union U) = %zu\\n",
           sizeof(struct S), sizeof(union U));
    union { int a; float f; } u = {65};
    printf("写入 int 65 后：u.a = %d\\n", u.a);
    u.f = 3.0f;
    printf("写入 float 3.0 后：u.f = %.1f, 但 u.a 已变乱数 = %d\\n", u.f, u.a);
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "union 共用体",
            badge: "构造类型",
            syntax: "union Data { int i; float f; } u = {10};",
            params: "所有成员共享起始地址，同一时刻仅最后写入的成员有效。",
            tip: "不能直接 printf(\"%d\", u); 必须落到具体成员 u.i！"
          }
        ],
        stepper: {
          title: "例子：一步步看 union 成员互相覆盖",
          code: [
            "union { int a; char c; } u;",
            "u.a = 65;",
            "printf(\"%c\\n\", u.c);",
            "u.c = 'B';",
            "printf(\"%d\\n\", u.a);"
          ],
          steps: [
            { line: 2, explain: "小端机器写入 int 65 (0x00000041)，最低字节是 0x41。", vars: [{ name: "内存4字节", type: "hex", val: "41 00 00 00", changed: true }], out: "" },
            { line: 3, explain: "u.c 读最低 1 字节 0x41，正好是字符 'A'。", vars: [{ name: "u.c", type: "char", val: "'A'" }], out: "A\n" },
            { line: 4, explain: "u.c = 'B' (0x42) 把最低字节改成了 0x42，高 3 字节仍为 0。", vars: [{ name: "内存4字节", type: "hex", val: "42 00 00 00", changed: true }], out: "A\n" },
            { line: 5, explain: "再读 u.a 变成了 66！", vars: [{ name: "u.a", type: "int", val: "66", changed: true }], out: "A\n66\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
union T { char c; int i; double d; };
int main(void) {
    union T x;
    x.i = 100;
    printf("%zu %d\\n", sizeof(x), x.i);
    return 0;
}`,
          expected: "8 100",
          explain: "最大成员 double 占 8 字节，故 sizeof(x) = 8；最后写入的是 x.i = 100，读出 100。"
        },
        exercises: [
          {
            id: "ex_c9_2_1",
            tag: "概念实战",
            title: "用共用体读取两个不同类型的数据",
            desc: "输入一个标记 <code>type</code>（0 表示整数，1 表示实数）和对应的值。用 <code>union Val { int i; double d; };</code> 读入并输出（整数原样输出，实数保留 2 位小数）。",
            sampleIn: "1 3.1415",
            sampleOut: "3.14",
            starter: `#include <stdio.h>

union Val {
    int i;
    double d;
};

int main(void) {
    int type;
    union Val v;
    scanf("%d", &type);
    // 根据 type 读入 v.i 或 v.d 并输出

    return 0;
}
`,
            hints: [
              "if (type == 0) { scanf(\"%d\", &v.i); printf(\"%d\\n\", v.i); }",
              "else { scanf(\"%lf\", &v.d); printf(\"%.2f\\n\", v.d); }"
            ],
            solution: `#include <stdio.h>\nunion Val { int i; double d; };\nint main(void){\n    int type; union Val v; scanf("%d",&type);\n    if(type==0){ scanf("%d",&v.i); printf("%d\\n",v.i); }\n    else { scanf("%lf",&v.d); printf("%.2f\\n",v.d); }\n    return 0;\n}\n`,
            cases: [
              { input: "1 3.1415\n", expected: "3.14", hidden: false },
              { input: "0 42\n", expected: "42", hidden: false },
              { input: "1 0.5\n", expected: "0.50", hidden: true }
            ]
          }
        ],
        mindCard: [
          "<code>union</code> 大小看最大成员；初始化列表只能给 <b>1 个初值</b>。",
          "同一时刻只有<b>最后写入</b>的成员有效，后写会彻底冲掉前面成员！",
          "读写必须落到具体成员（<code>u.i</code>），不可整体 <code>printf</code>。"
        ],
        bridge: "接下来看本章最后一对送分搭档：enum 枚举递增规律与 typedef 别名！"
      },
      {
        id: "c9/3",
        code: "9.3",
        title: "enum 枚举与 typedef：送分题里的两个文字陷阱",
        summary: "枚举本质是整型常量（默认从 0 递增）；typedef 只是起外号，绝不创造新类型！",
        intuition: [
          "<b><code>enum</code></b> 给一串整数起可读的代号：首项默认 0，后面没写的永远等于<b>紧挨着前一项 + 1</b>。",
          "<b><code>typedef</code></b> 给已有类型起顺手的外号，由<b>编译器</b>处理、末尾<b>必须加分号</b>。选择题看到「typedef 可以创造一种新数据类型」直接秒杀判错！"
        ],
        playground: {
          title: "图 · 枚举值自动 +1 推导器 & typedef vs #define 指针坑对比",
          type: "c9_enum",
          goals: [
            "修改枚举列表，验证未指定初值自动 +1",
            "给中间某项指定 = 某数，看后续从它继续 +1",
            "点「试 {MON=1, TUE, WED, SUN=0}」验证允许不同项重值",
            "点「对比 typedef vs #define 指针坑」背熟经典考题"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：枚举元素既不是变量，也不是字符串！", body: "❌ <code>RED = 1;</code>（枚举元素是常量，不能被赋值！）<br/>❌ <code>c = \"RED\";</code>（不能加双引号！）<br/>✅ <code>c = RED;</code>（直接用整型常量名！）" }
        ],
        microLab: {
          title: "微实验：验证 enum 递增值与 typedef 指针别名",
          desc: "运行看看：<code>sizeof(c)</code> 和 <code>sizeof(d)</code> 为什么一个是 8（指针）、一个是 1（普通 char）！",
          starter: `#include <stdio.h>

enum Color { RED, GREEN = 5, BLUE, YELLOW = 2, BLACK };
typedef char* PSTR;
#define PSTR2 char*

int main(void) {
    printf("RED=%d BLUE=%d BLACK=%d\\n", RED, BLUE, BLACK);
    PSTR a, b;
    PSTR2 c, d;   // 展开为 char* c, d; → 只有 c 是指针，d 是 char！
    printf("typedef: sizeof(a)=%zu, sizeof(b)=%zu\\n", sizeof(a), sizeof(b));
    printf("#define: sizeof(c)=%zu, sizeof(d)=%zu  <-- 看这里！\\n", sizeof(c), sizeof(d));
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "enum / typedef",
            badge: "类型与常量",
            syntax: "enum E { A, B=5, C }; | typedef int INT;",
            params: "enum 首项默认 0，后续未指定为前项 +1；typedef 编译期起别名且末尾必加分号 ;。",
            tip: "typedef 不会增加新数据类型！"
          }
        ],
        stepper: {
          title: "例子：一步步推演 enum { RED, GREEN=5, BLUE, YELLOW=2, BLACK }",
          code: [
            "enum Color { RED, GREEN = 5, BLUE, YELLOW = 2, BLACK };",
            "printf(\"%d %d %d\\n\", RED, BLUE, BLACK);"
          ],
          steps: [
            { line: 1, explain: "RED 未指定 → 默认 0；GREEN 显式 5；BLUE = 5+1 = 6；YELLOW 显式 2；BLACK = 2+1 = 3。", vars: [{ name: "RED", type: "enum", val: "0" }, { name: "GREEN", type: "enum", val: "5" }, { name: "BLUE", type: "enum", val: "6", changed: true }, { name: "BLACK", type: "enum", val: "3", changed: true }], out: "" },
            { line: 2, explain: "输出 0 6 3。", vars: [], out: "0 6 3\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
enum { A = 3, B, C = 1, D };
int main(void) {
    printf("%d %d\\n", B, D);
    return 0;
}`,
          expected: "4 2",
          explain: "A=3 → B=4；C=1 → D=2。"
        },
        exercises: [
          {
            id: "ex_c9_3_1",
            tag: "概念应用",
            title: "用枚举与 switch 输出星期英文",
            desc: "使用 <code>enum Day { MON = 1, TUE, WED, THU, FRI, SAT, SUN };</code>，读入整数 1~7，用 <code>switch</code> 输出对应缩写（<code>MON</code> ~ <code>SUN</code>）。",
            sampleIn: "5",
            sampleOut: "FRI",
            starter: `#include <stdio.h>

enum Day { MON = 1, TUE, WED, THU, FRI, SAT, SUN };

int main(void) {
    int d;
    scanf("%d", &d);
    switch (d) {
        // 补全 MON ~ SUN 分支

    }
    return 0;
}
`,
            hints: [
              "case MON: printf(\"MON\\n\"); break;",
              "7 个分支全写完，别忘了每个 case 末尾加 break;！"
            ],
            solution: `#include <stdio.h>\nenum Day { MON=1,TUE,WED,THU,FRI,SAT,SUN };\nint main(void){\n    int d; scanf("%d",&d);\n    switch(d){\n        case MON: printf("MON\\n"); break;\n        case TUE: printf("TUE\\n"); break;\n        case WED: printf("WED\\n"); break;\n        case THU: printf("THU\\n"); break;\n        case FRI: printf("FRI\\n"); break;\n        case SAT: printf("SAT\\n"); break;\n        case SUN: printf("SUN\\n"); break;\n    }\n    return 0;\n}\n`,
            cases: [
              { input: "5\n", expected: "FRI", hidden: false },
              { input: "1\n", expected: "MON", hidden: false },
              { input: "7\n", expected: "SUN", hidden: true }
            ]
          }
        ],
        mindCard: [
          "<code>enum</code> 首项默认 0，未指定 = 前一项 + 1；枚举项是整型常量，不能赋值、不能加引号。",
          "<code>typedef</code> 编译期起别名、末尾必加分号、<b>绝不创造新类型</b>。",
          "<code>typedef char* P; P a,b;</code> 都是指针；<code>#define</code> 展开后只有第一个是指针！"
        ],
        bridge: "来到最后一章（第 10 章）：编译预处理 #define 展开坑、文件读写速通，以及直击你 PTA 唯一薄弱点的「程序填空专项」！ "
      }
    ],
    exitExam: {
      durationMin: 15,
      desc: "限时 15 分钟完成结构体排序实战题。",
      problems: [
        {
          id: "exam_c9_1",
          tag: "出门考 1",
          title: "按成绩从高到低排序学生名单",
          desc: "输入 n（<= 50）和 n 个学生的「姓名 整数成绩」（成绩互不相同），按成绩从高到低输出所有学生的姓名和成绩。",
          sampleIn: "3\nTom 80\nAmy 95\nBob 88",
          sampleOut: "Amy 95\nBob 88\nTom 80",
          starter: `#include <stdio.h>\n\ntypedef struct {\n    char name[25];\n    int score;\n} Stu;\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\ntypedef struct { char name[25]; int score; } Stu;\nint main(void){\n    int n; Stu a[55]; scanf("%d",&n);\n    for(int i=0;i<n;i++) scanf("%s%d",a[i].name,&a[i].score);\n    for(int i=0;i<n-1;i++) for(int j=0;j<n-1-i;j++) if(a[j].score<a[j+1].score){ Stu t=a[j]; a[j]=a[j+1]; a[j+1]=t; }\n    for(int i=0;i<n;i++) printf("%s %d\\n",a[i].name,a[i].score);\n    return 0;\n}\n`,
          cases: [
            { input: "3\nTom 80\nAmy 95\nBob 88\n", expected: "Amy 95\nBob 88\nTom 80", hidden: false },
            { input: "2\nA 60\nB 99\n", expected: "B 99\nA 60", hidden: true }
          ]
        }
      ]
    }
  },

  // ==================== 第 10 章：编译预处理、文件与 PTA 程序填空专项 ====================
  {
    id: "c10",
    num: 10,
    title: "编译预处理、文件与程序填空专项",
    shortTitle: "预处理与填空",
    subtitle: "#define 纯文本替换坑 · 文件读写 4 步模板 · PTA 程序填空 6 大骨架",
    checklist: [
      "遇到 #define 题先在草稿纸上原样字符串展开，绝不心算优先级",
      "背熟文件操作 4 步（fopen / 判 NULL / fscanf-fprintf / fclose）与 r/w/a 区别",
      "把 PTA 程序填空 6 大高危边界条件刻成肌肉记忆，期末填空拿满分"
    ],
    lessons: [
      {
        id: "c10/1",
        code: "10.1",
        title: "#define 编译预处理：极其呆板的「查找与替换」",
        summary: "预处理器根本不懂数学优先级，只管把代码原样粘贴——不加括号必翻车！",
        intuition: [
          "以 <code>#</code> 开头的预处理命令在真正编译之前执行。<code>#define MULT(a,b) a*b</code> 本质就是 Word 里的<b>纯文本查找替换</b>，所以 <code>MULT(1+2, 3+4)</code> 会被呆板地贴成 <code>1+2*3+4 = 11</code>！",
          "同理，因为预处理不是 C 语句，<b>末尾千万别加分号</b>！写了 <code>#define PI 3.14;</code> 会把 <code>PI * r</code> 贴成 <code>3.14; * r</code> 直接炸掉！"
        ],
        playground: {
          title: "图 · 宏定义纯文本展开透视器（输入任意算式对比加括号 vs 不加括号）",
          type: "c10_macro",
          goals: [
            "修改参数 a（如改成 2+3）观察展开差异",
            "修改参数 b（如改成 4+5）观察展开差异",
            "点击「看 SQ(i++) 副作用展开」理解为什么 i 会自增两次",
            "记住带参宏铁律：每个形参和整体全都套括号 ((a)*(b))"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：预处理四大考题秒杀点", body: "① 宏名和 <code>(</code> 之间<b>不能有空格</b>！<br/>② <code>#define</code> 末尾不加分号（与 <code>typedef</code> 相反！）<br/>③ <code>#include &lt;stdio.h&gt;</code> 只找系统目录；<code>#include \"my.h\"</code> 先找当前目录再找系统目录。<br/>④ <code>#undef 宏名</code> 终止宏作用域。" }
        ],
        microLab: {
          title: "微实验：用本机 GCC 亲眼验证 MULT(1+2, 3+4) = 11",
          desc: "运行看看没加括号的宏 <code>BAD_MULT</code> 和规范括号的 <code>GOOD_MULT</code> 差距有多大！",
          starter: `#include <stdio.h>

#define BAD_MULT(a, b) a * b
#define GOOD_MULT(a, b) ((a) * (b))

int main(void) {
    printf("BAD_MULT(1+2, 3+4)  = %d  (展开为 1+2*3+4)\\n", BAD_MULT(1+2, 3+4));
    printf("GOOD_MULT(1+2, 3+4) = %d  (展开为 ((1+2)*(3+4)))\\n", GOOD_MULT(1+2, 3+4));
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "#define / #include",
            badge: "编译预处理",
            syntax: "#define MAX(a,b) ((a)>(b)?(a):(b))",
            params: "纯文本替换，不分配形参内存、不做类型检查、无函数调用开销。",
            tip: "参数带 i++ 等副作用表达式时，带参宏可能求值多次导致灾难！"
          }
        ],
        stepper: {
          title: "例子：一步步看 #define M 2+3 在 M*M 中的纯文本替换",
          code: [
            "#define M 2+3",
            "int x = M * M;",
            "printf(\"%d\\n\", x);"
          ],
          steps: [
            { line: 1, explain: "预处理记录规则：遇到独立标识符 M 就原样贴成 2+3。", vars: [{ name: "宏表", type: "macro", val: "M → 2+3" }], out: "" },
            { line: 2, explain: "原样替换：M * M 变成 2 + 3 * 2 + 3 = 2 + 6 + 3 = 11！", vars: [{ name: "x", type: "int", val: "11", changed: true }], out: "" },
            { line: 3, explain: "输出 11（不是 25！）。", vars: [{ name: "x", type: "int", val: "11" }], out: "11\n" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
#define F(x) x * x
int main(void) {
    printf("%d\\n", F(3 + 1));
    return 0;
}`,
          expected: "7",
          explain: "原样替换成 3 + 1 * 3 + 1 = 3 + 3 + 1 = 7！"
        },
        exercises: [
          {
            id: "ex_c10_1_1",
            tag: "实战",
            title: "写一个安全无坑的带参宏求两数最大值",
            desc: "定义带参宏 <code>MYMAX(a, b)</code>（注意给参数和整体全加括号！），读入两个整数 <code>x, y</code>，输出 <code>MYMAX(x + 1, y + 2) * 2</code>。",
            sampleIn: "3 5",
            sampleOut: "14",
            starter: `#include <stdio.h>

// 在这里定义安全的带参宏 MYMAX(a, b)
#define MYMAX(a, b) 0

int main(void) {
    int x, y;
    scanf("%d %d", &x, &y);
    printf("%d\\n", MYMAX(x + 1, y + 2) * 2);
    return 0;
}
`,
            hints: [
              "如果整体不加括号，后面的 * 2 只会乘到三目运算符的冒号后面，结果必错！",
              "#define MYMAX(a, b) ((a) > (b) ? (a) : (b))"
            ],
            solution: `#include <stdio.h>\n#define MYMAX(a, b) ((a) > (b) ? (a) : (b))\nint main(void){ int x,y; scanf("%d%d",&x,&y); printf("%d\\n", MYMAX(x+1,y+2)*2); return 0; }\n`,
            cases: [
              { input: "3 5\n", expected: "14", hidden: false },
              { input: "10 2\n", expected: "22", hidden: false },
              { input: "-3 -1\n", expected: "2", hidden: true }
            ]
          }
        ],
        mindCard: [
          "宏展开铁律：<b>绝不心算，先原样做字符串替换再算优先级</b>！",
          "带参宏形参和整体全加括号；宏名与 <code>(</code> 间不能有空格；末尾不加分号。",
          "<code>&lt; &gt;</code> 只找系统目录，<code>\" \"</code> 先找当前目录再找系统目录。"
        ],
        bridge: "下一节 3 分钟速通第 11 章「文件读写」核心 4 步模板！"
      },
      {
        id: "c10/2",
        code: "10.2",
        title: "文件读写速通：fopen → 判 NULL → 读写 → fclose",
        summary: "厦大教学大纲最后 1 学时：记住这 4 步骨架和 \"r\"/\"w\"/\"a\" 的区别就够拿满选择题和填空题。",
        intuition: [
          "内存里的数据一关机就没了，文件操作就是把程序连到硬盘上的文本文件。C 语言通过一个结构体指针 <b><code>FILE *fp;</code></b> 来代表打开的文件。",
          "其实你早就学过文件读写了：把 <code>printf / scanf</code> 前面加个 <code>f</code>，第一个参数传 <code>fp</code>，就是 <code>fprintf(fp, ...)</code> 和 <code>fscanf(fp, ...)</code>！"
        ],
        playground: {
          title: "图 · 文件打开模式（r/w/a）与 4 步生命周期状态器",
          type: "c10_file",
          goals: [
            "点选 \"w\" 模式，记住它会清空已有文件内容！",
            "点选 \"a\" 模式，记住它在文件末尾追加不清空",
            "查看步骤 2：fopen 后必须检查 fp == NULL",
            "查看步骤 4：用完必须 fclose(fp) 刷新缓冲区"
          ]
        },
        callouts: [
          { kind: "warn", title: "反例避坑：\"r\" 打开不存在的文件返回 NULL，\"w\" 打开已有文件会直接清空！", body: "选择题高频：<code>EOF</code> 的值是 <code>-1</code>（代表文件结束）；用完文件必须 <code>fclose(fp);</code> 否则缓冲区里的数据可能没写进硬盘。" }
        ],
        microLab: {
          title: "微实验：在本地临时目录真实写入再读回一个文本文件",
          desc: "点运行，真实体验 <code>fopen(\"w\")</code> 写入数字，再 <code>fopen(\"r\")</code> 读出来求总和！",
          starter: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("demo_test.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "10 20 30\\n");
    fclose(fp);

    fp = fopen("demo_test.txt", "r");
    if (fp == NULL) return 1;
    int x, sum = 0;
    while (fscanf(fp, "%d", &x) != EOF) sum += x;
    fclose(fp);
    printf("从文件读回求和 = %d\\n", sum);
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "fopen / fclose / fscanf / fprintf",
            badge: "<stdio.h>",
            syntax: "FILE *fp = fopen(\"a.txt\", \"r\"); ... fclose(fp);",
            params: "模式：\"r\" 只读、\"w\" 覆盖写、\"a\" 追加写；判断文件结尾用 != EOF 或 feof(fp)。",
            tip: "Windows 路径反斜杠在字符串里要双写 \"C:\\\\data.txt\" 或用正斜杠 \"C:/data.txt\"。"
          }
        ],
        stepper: {
          title: "例子：一步步看文件读写四部曲",
          code: [
            "FILE *fp = fopen(\"num.txt\", \"r\");",
            "if (fp == NULL) return 1;",
            "int x; while (fscanf(fp, \"%d\", &x) != EOF) sum += x;",
            "fclose(fp);"
          ],
          steps: [
            { line: 1, explain: "向操作系统申请打开 num.txt，拿到文件指针 fp。", vars: [{ name: "fp", type: "FILE*", val: "0x7ff... (已打开)", changed: true }], out: "" },
            { line: 2, explain: "确认 fp != NULL，避免文件不存在导致后续崩溃。", vars: [{ name: "fp", type: "FILE*", val: "有效" }], out: "" },
            { line: 3, explain: "循环读取整数直到遇到 EOF(-1)。", vars: [{ name: "sum", type: "int", val: "累加完成", changed: true }], out: "" },
            { line: 4, explain: "关闭文件，释放句柄并刷新缓冲区。", vars: [{ name: "fp", type: "FILE*", val: "已关闭", changed: true }], out: "" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    printf("EOF = %d\\n", EOF);
    return 0;
}`,
          expected: "EOF = -1",
          explain: "标准库 &lt;stdio.h&gt; 中 EOF 宏定义为 -1。"
        },
        exercises: [
          {
            id: "ex_c10_2_1",
            tag: "EOF 多组输入",
            title: "用 while(scanf(...) != EOF) 统计不确定个数的整数和",
            desc: "输入若干个整数（不知道具体有几个，直到输入结束 EOF），输出它们的总和。（PTA 和文件读入完全相同的循环骨架！）",
            sampleIn: "10 20 30 40",
            sampleOut: "100",
            starter: `#include <stdio.h>

int main(void) {
    int x, sum = 0;
    // 用 while (scanf("%d", &x) != EOF) 循环累加

    printf("%d\\n", sum);
    return 0;
}
`,
            hints: [
              "while (scanf(\"%d\", &x) != EOF) { sum += x; }",
              "也可以写成 while (scanf(\"%d\", &x) == 1) sum += x;"
            ],
            solution: `#include <stdio.h>\nint main(void){ int x,sum=0; while(scanf("%d",&x)!=EOF) sum+=x; printf("%d\\n",sum); return 0; }\n`,
            cases: [
              { input: "10 20 30 40\n", expected: "100", hidden: false },
              { input: "5\n", expected: "5", hidden: false },
              { input: "-3 8 -5 12\n", expected: "12", hidden: true }
            ]
          }
        ],
        mindCard: [
          "文件四步曲：<code>fopen</code> → 判 <code>fp == NULL</code> → <code>fscanf/fprintf</code> → <code>fclose</code>。",
          "<code>\"r\"</code> 不存在返回 NULL；<code>\"w\"</code> 已存在直接清空；<code>\"a\"</code> 末尾追加。",
          "<code>EOF</code> 等于 <code>-1</code>，<code>while (scanf(...) != EOF)</code> 也是多组输入神器。"
        ],
        bridge: "最后一节 10.3 是专门为你定制的「PTA 程序填空专项突破」——扫清唯一扣分点，期末稳冲高分！"
      },
      {
        id: "c10/3",
        code: "10.3",
        title: "PTA 程序填空专项突破（6 大必背骨架 + 防手滑清单）",
        summary: "你在 PTA 编程题几乎全满分，唯一失分集中在程序填空题——这节把 6 个高频骨架一次敲透！",
        intuition: [
          "程序填空题之所以容易手滑，是因为你必须在别人写好的上下文里精准填出一句：<b>变量名必须严丝合缝、边界不能差 1、空外面的分号不能多写或漏写</b>。",
          "把下面 6 句骨架背成条件反射，再配合顶部的「36题速刷(兼容旧版) → 程序填空专项」亲手敲一遍，期末填空题就能稳稳拿满！"
        ],
        playground: {
          title: "图 · PTA 程序填空 4 大高危手滑雷区逐个排雷",
          type: "c10_blank",
          goals: [
            "排雷 1：构造新字符串循环外忘补 s2[k] = '\\0'",
            "排雷 2：数字计数桶忘减 '0' 导致数组越界",
            "排雷 3：删除元素前移错写成 i < n 越界",
            "排雷 4：原地倒置/转置换两次变回原样"
          ]
        },
        callouts: [
          { kind: "insight", title: "考场 2 秒防丢分检查清单（填完每空必看！）", body: "① <b>核对变量名</b>：原题是 <code>s1</code> 还是 <code>str</code>？是 <code>N</code> 还是 <code>n</code>？<br/>② <b>核对分号</b>：空外面如果已经有 <code>;</code>，空里千万别多写一个；如果没分号别漏写！<br/>③ <b>核对起点下标</b>：循环是从 <code>0</code> 开始还是从 <code>1</code> 开始（<code>j=1</code> 时冒泡上界是 <code>j <= N-i</code>，<code>j=0</code> 时是 <code>j < N-i</code>）！" }
        ],
        microLab: {
          title: "微实验：一页跑完 PTA 6 大程序填空骨架汇总",
          desc: "点运行，把 6 个经典骨架同时在本地 GCC 里跑通看一遍！",
          starter: `#include <stdio.h>

int main(void) {
    // 1. 字符数字计数桶
    char s[] = "a2026b6";
    int cnt[10] = {0};
    for (int k = 0; s[k] != '\\0'; k++)
        if (s[k] >= '0' && s[k] <= '9') cnt[s[k] - '0']++;
    printf("数字6出现 %d 次\\n", cnt[6]);

    // 2. 数组原地倒置
    int a[5] = {1, 2, 3, 4, 5}, n = 5;
    for (int i = 0; i < n / 2; i++) {
        int t = a[i]; a[i] = a[n - 1 - i]; a[n - 1 - i] = t;
    }
    printf("倒置后首尾：%d ... %d\\n", a[0], a[n - 1]);
    return 0;
}
`,
          stdin: ""
        },
        functions: [
          {
            name: "6 大必背一句式",
            badge: "考前急救",
            syntax: "if(flag==0) break; | a[n-1-i] | i<n-1 | A[s[k]-'0']++ | x=x*10+(s[i]-'0') | s2[k]='\\0'",
            params: "覆盖 PTA 第 12、13、14 次作业及期中期末模拟题的绝大部分程序填空考点。",
            tip: "切到顶部「36题速刷」→ 点「程序填空专项」，把 8 道经典真题亲手敲一遍！"
          }
        ],
        stepper: {
          title: "例子：一步步核对「冒泡优化」从 1 开始的下标边界",
          code: [
            "for (i = 1; i < N; i++) {",
            "    int flag = 0;",
            "    for (j = 1; j <= N - i; j++) {",
            "        if (a[j - 1] > a[j]) { swap; flag = 1; }",
            "    }",
            "    if (flag == 0) break;",
            "}"
          ],
          steps: [
            { line: 1, explain: "外层 i = 1..N-1 表示第 i 轮，每轮把 1 个最大值沉到底部。", vars: [{ name: "轮次 i", type: "int", val: "1" }], out: "" },
            { line: 3, explain: "因为 j 从 1 开始比较 a[j-1] 和 a[j]，所以 j 最大取到 N-i（即 <= N-i）。", vars: [{ name: "比较对", type: "index", val: "(j-1, j)" }], out: "" },
            { line: 6, explain: "若整轮 flag 仍为 0，说明已经有序，直接 break！", vars: [{ name: "flag", type: "int", val: "0 → break" }], out: "" }
          ]
        },
        predict: {
          title: "可选：先猜输出，再运行对答案",
          code: `#include <stdio.h>
int main(void) {
    int a[4] = {1, 2, 3, 4}, n = 4;
    for (int i = 0; i < n; i++) {
        int t = a[i]; a[i] = a[n - 1 - i]; a[n - 1 - i] = t;
    }
    printf("%d %d\\n", a[0], a[3]);
    return 0;
}`,
          expected: "1 4",
          explain: "故意写错成了 i < n！每个位置被换了两次，结果又变回 {1, 2, 3, 4}！"
        },
        exercises: [
          {
            id: "ex_c10_3_1",
            tag: "终极综合",
            title: "统计字符串中 0~9 各自出现次数（只输出出现过的数字）",
            desc: "读入一个不含空格的字符串，统计数字字符 <code>'0'~'9'</code> 各自出现次数，按 0 到 9 顺序只输出出现次数 > 0 的项，每行格式为 <code>数字:次数</code>。",
            sampleIn: "XMU2026_20",
            sampleOut: "0:2\n2:3\n6:1",
            starter: `#include <stdio.h>

int main(void) {
    char s[105];
    int A[10] = {0};
    scanf("%s", s);
    // 统计并按格式输出

    return 0;
}
`,
            hints: [
              "for (int k = 0; s[k] != '\\0'; k++) if (s[k] >= '0' && s[k] <= '9') A[s[k] - '0']++;",
              "for (int i = 0; i < 10; i++) if (A[i] > 0) printf(\"%d:%d\\n\", i, A[i]);"
            ],
            solution: `#include <stdio.h>\nint main(void){\n    char s[105]; int A[10]={0}; scanf("%s",s);\n    for(int k=0;s[k]!='\\0';k++) if(s[k]>='0'&&s[k]<='9') A[s[k]-'0']++;\n    for(int i=0;i<10;i++) if(A[i]>0) printf("%d:%d\\n",i,A[i]);\n    return 0;\n}\n`,
            cases: [
              { input: "XMU2026_20\n", expected: "0:2\n2:3\n6:1", hidden: false },
              { input: "999\n", expected: "9:3", hidden: false },
              { input: "a1b1c0\n", expected: "0:1\n1:2", hidden: true }
            ]
          }
        ],
        mindCard: [
          "6 大程序填空骨架已全部通关：冒泡 <code>flag==0</code>、倒置 <code>n/2</code>、删除 <code>n-1</code>、计数 <code>-'0'</code>、拼数 <code>*10</code>、封尾 <code>'\\0'</code>。",
          "每填完一空停 2 秒核对：变量名、分号、下标起点。",
          "接下来立刻切到顶部「36题速刷」把错题本清零，期末高分稳了！"
        ],
        bridge: "恭喜学完 10 章完整 C 语言互动课程！可以点击第 10 章出门考验收，或进入「36题速刷(兼容旧版)」刷完客观题与填空专项！"
      }
    ],
    exitExam: {
      durationMin: 20,
      desc: "期末终极出门考：不看提示独立完成 2 道综合实战题。",
      problems: [
        {
          id: "exam_c10_1",
          tag: "终极考 1",
          title: "方阵原地转置输出",
          desc: "输入 n（<= 10）和 n×n 整数矩阵，原地转置后按行输出（每行数字间 1 个空格，行末无空格）。",
          sampleIn: "3\n1 2 3\n4 5 6\n7 8 9",
          sampleOut: "1 4 7\n2 5 8\n3 6 9",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ int n,a[12][12]; scanf("%d",&n); for(int i=0;i<n;i++) for(int j=0;j<n;j++) scanf("%d",&a[i][j]); for(int i=0;i<n;i++) for(int j=i+1;j<n;j++){ int t=a[i][j]; a[i][j]=a[j][i]; a[j][i]=t; } for(int i=0;i<n;i++) for(int j=0;j<n;j++) printf("%d%c",a[i][j],j==n-1?'\\n':' '); return 0; }\n`,
          cases: [
            { input: "3\n1 2 3\n4 5 6\n7 8 9\n", expected: "1 4 7\n2 5 8\n3 6 9", hidden: false },
            { input: "2\n1 2\n3 4\n", expected: "1 3\n2 4", hidden: true }
          ]
        },
        {
          id: "exam_c10_2",
          tag: "终极考 2",
          title: "过滤非字母字符生成新字符串",
          desc: "读入一个不含空格的字符串（长度 <= 100），只保留其中的英文字母（大小写都保留）按原顺序组成新字符串并输出（若无字母输出 EMPTY）。",
          sampleIn: "C99_is_2026_Good!",
          sampleOut: "CisGood",
          starter: `#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
          solution: `#include <stdio.h>\nint main(void){ char s1[105],s2[105]; scanf("%s",s1); int k=0; for(int i=0;s1[i];i++) if((s1[i]>='a'&&s1[i]<='z')||(s1[i]>='A'&&s1[i]<='Z')) s2[k++]=s1[i]; s2[k]='\\0'; printf("%s\\n", k?s2:"EMPTY"); return 0; }\n`,
          cases: [
            { input: "C99_is_2026_Good!\n", expected: "CisGood", hidden: false },
            { input: "12345!\n", expected: "EMPTY", hidden: true },
            { input: "Xmu\n", expected: "Xmu", hidden: true }
          ]
        }
      ]
    }
  }
];

// ==================== 原版 36 题完整保留（与 C语言刷题自测.html 共享 localStorage） ====================
window.C_LEGACY_QUESTIONS = [
  { id: "2d-1", module: "二维数组", type: "single", stem: "设有定义 int a[8][10]; 已知 int 占 4 字节，数组首地址 a[0][0] 为 1000，按行主序存放，则元素 a[1][1] 的内存地址是：", options: ["1004", "1036", "1040", "1044"], answer: 3, explain: "按行主序存放：地址 = 首地址 + (行下标 × 列数 + 列下标) × sizeof(元素) = 1000 + (1 × 10 + 1) × 4 = 1044。", pitfall: "公式里乘的是【列数 10】，不是行数 8！" },
  { id: "2d-2", module: "二维数组", type: "single", stem: "下列二维数组的定义与初始化中，编译会报错的是：", options: ["int a[2][3] = {1, 2, 3, 4};", "int a[][3] = {1, 2, 3, 4};", "int a[2][] = {1, 2, 3, 4};", "int a[2][3] = {{1}, {4, 5}};"], answer: 2, explain: "二维数组初始化时可以省略第一维（行数），但绝对不能省略第二维（列数）。", pitfall: "口诀：省行不省列！" },
  { id: "2d-3", module: "二维数组", type: "single", stem: "若有定义 int a[][3] = {1, 2, 3, 4, 5, 6, 7, 8, 9}; 则元素 a[1][2] 的值是：", options: ["4", "5", "6", "8"], answer: 2, explain: "第 0 行为 {1,2,3}，第 1 行为 {4,5,6}，a[1][2] 为 6。", pitfall: "下标从 0 开始！" },
  { id: "2d-4", module: "二维数组", type: "single", stem: "若有定义 int a[2][3] = {{1}, {4, 5}}; 则表达式 a[0][2] + a[1][2] 的值为：", options: ["0", "5", "6", "不确定（随机值）"], answer: 0, explain: "部分初始化未显式赋值的元素系统自动补 0，故 0 + 0 = 0。", pitfall: "只要写了花括号初始化，其余未写元素一律补 0。" },
  { id: "2d-5", module: "二维数组", type: "judge", stem: "在 C 语言中，访问二维数组 a 的第 1 行第 2 列元素既可以写成 a[1][2]，也可以简写成 a[1, 2]。", options: ["正确", "错误"], answer: 1, explain: "错误！必须使用两对方括号 a[1][2]。", pitfall: "a[1, 2] 中 1,2 是逗号表达式。" },
  { id: "2d-6", module: "二维数组", type: "blank", stem: "补全代码：将 n×n 方阵 a 原地转置（行与列互换）。请填写内层循环初值与交换语句：", code: `for (int i = 0; i < n; i++) {\n    for (int j = ____(1)____; j < n; j++) {\n        int t = a[i][j];\n        ____(2)____;\n        a[j][i] = t;\n    }\n}`, blanks: [{ label: "空 (1)", answers: ["i+1", "i + 1"], hint: "只遍历上三角（不含对角线）" }, { label: "空 (2)", answers: ["a[i][j]=a[j][i]", "a[i][j] = a[j][i]"], hint: "完成交换的第二步（不带末尾分号）" }], explain: "原地转置必须只遍历上三角（j 从 i+1 开始），否则换两次变回原矩阵。", pitfall: "填 j = 0 是最经典逻辑错误。" },
  { id: "str-1", module: "字符数组与字符串", type: "single", stem: "设有定义 char s1[] = {'S','t','r','i','n','g'}; 和 char s2[] = \"String\"; 则 sizeof(s1) 与 sizeof(s2) 分别为：", options: ["6 和 6", "6 和 7", "7 和 7", "7 和 6"], answer: 1, explain: "s1 不含 '\\0' 占 6 字节；字符串常量末尾自带 '\\0'，s2 占 7 字节。", pitfall: "长度不同，内容也不同。" },
  { id: "str-2", module: "字符数组与字符串", type: "single", stem: "执行以下语句后的输出结果是：", code: `char str[] = {'a', 'b', '\\0', 'c', 'd', '\\0'};\nprintf("%s", str);`, options: ["abcd", "ab cd", "ab", "编译错误"], answer: 2, explain: "%s 遇到第一个 '\\0' 立即停止，只输出 ab。", pitfall: "后面的 'c','d' 不会被 %s 输出。" },
  { id: "str-3", module: "字符数组与字符串", type: "single", stem: "已有定义 char str[20]; 以下能正确将字符串 \"XMU\" 存入 str 的语句是：", options: ["str = \"XMU\";", "str[20] = \"XMU\";", "strcpy(str, \"XMU\");", "str == \"XMU\";"], answer: 2, explain: "数组名是地址常量不能直接 = 赋值，需用 strcpy。", pitfall: "结构体成员字符数组同样用 strcpy！" },
  { id: "str-4", module: "字符数组与字符串", type: "judge", stem: "若题目规定输入一行长度不超过 100 个字符的字符串，那么定义 char s[100]; 用来存放该字符串是完全安全且正确的。", options: ["正确", "错误"], answer: 1, explain: "错误！必须留 1 字节装 '\\0'，至少 char s[101]。", pitfall: "数组长度 +1 铁律。" },
  { id: "str-5", module: "字符数组与字符串", type: "blank", stem: "【PTA 第14次 5-2 风格】将 s1 中字母大小写互换后存入新数组 s2，其余字符不变并输出 s2：", code: `int k = 0;\nwhile (s1[k] != '\\0') {\n    if (s1[k] >= 'a' && s1[k] <= 'z')\n        s2[k] = s1[k] - 32;\n    else if (s1[k] >= 'A' && s1[k] <= 'Z')\n        s2[k] = s1[k] + 32;\n    else\n        ____(1)____;\n    k++;\n}\n____(2)____;\nputs(s2);`, blanks: [{ label: "空 (1)", answers: ["s2[k]=s1[k]", "s2[k] = s1[k]"], hint: "非字母字符原样复制" }, { label: "空 (2)", answers: ["s2[k]='\\0'", "s2[k] = '\\0'", "s2[k]=0", "s2[k] = 0"], hint: "给新字符串手动封尾！" }], explain: "循环外必须在 s2[k] 补 '\\0'。", pitfall: "循环外漏补 '\\0' 是头号失分点！" },
  { id: "str-6", module: "字符数组与字符串", type: "blank", stem: "【课件原题】统计一行字符串 str（单词间由一个或多个空格分隔）中的单词个数：", code: `int i, num = 0;\nif (str[0] != ' ' && str[0] != '\\0')\n    num = 1;\nfor (i = 0; str[i + 1] != '\\0'; i++) {\n    if (____(1)____)\n        num++;\n}`, blanks: [{ label: "空 (1)", answers: ["str[i]==' '&&str[i+1]!=' '", "str[i] == ' ' && str[i+1] != ' '", "str[i] == ' ' && str[i + 1] != ' '", "str[i+1]!=' '&&str[i]==' '"], hint: "前一个字符是空格，且后一个字符不是空格" }], explain: "新单词的起点是前空格后非空格。", pitfall: "不能简单用空格数+1！" },
  { id: "st-1", module: "结构体与共用体", type: "single", stem: "【PTA 第14次 2-1】若有定义 struct student { int num; char name[20]; float score; } stu; 下列叙述不正确的是：", options: ["struct 是结构体类型的关键字", "struct student 是用户定义的结构体类型", "num、score 都是结构体成员名", "stu 是用户定义的结构体类型名"], answer: 3, explain: "没有 typedef 时末尾 stu 是结构体变量名而非类型名。", pitfall: "先看最前面有没有 typedef！" },
  { id: "st-2", module: "结构体与共用体", type: "single", stem: "【PTA 第14次 2-2】设有 union un { char c; int i; double d; } x; int y; 下列语句正确的是：", options: ["x = 10.5;", "y = x;", "x.c = 101;", "printf(\"%d\", x);"], answer: 2, explain: "共用体必须通过成员名操作（如 x.c = 101;）。", pitfall: "读写要落到具体成员。" },
  { id: "st-3", module: "结构体与共用体", type: "single", stem: "【PTA 第14次 2-6】以下程序段的输出结果是：", code: `struct { int x, y; } s[2] = { {1, 3}, {2, 7} };\nprintf("%d\\n", s[0].y / s[1].x);`, options: ["0", "1", "2", "3"], answer: 1, explain: "3 / 2 整数除法得 1。", pitfall: "整型除法截断小数。" },
  { id: "st-4", module: "结构体与共用体", type: "single", stem: "【课件原题】若有定义 struct cmplx { int x, y; } c[] = {1, 2, 3, 4}; 要正确访问第 1 个结构体元素的 y 成员（值为 2），应写为：", options: ["c.y[0]", "c[0].y", "cmplx[0].y", "c[1].y"], answer: 1, explain: "先取数组元素 c[0]，再用点取成员 .y。", pitfall: "下标 [0] 紧跟数组名 c。" },
  { id: "st-5", module: "结构体与共用体", type: "single", stem: "若有 union U { int a; int b; float c; } vu; 执行 vu.a = 1; vu.b = 2; vu.c = 3.0f; 后，此时 printf(\"%d\", vu.a); 的结果是：", options: ["1", "2", "3", "既不是 1 也不是 2 或 3（已被浮点编码覆盖）"], answer: 3, explain: "共用体共享内存，后写入的 float 覆盖了原 int。", pitfall: "同一时刻只有最后写入成员有效！" },
  { id: "st-6", module: "结构体与共用体", type: "judge", stem: "同类型的两个结构体变量 s1 和 s2，可以直接用 s1 = s2; 整体赋值，也可以直接用 if (s1 == s2) 判断它们是否相等。", options: ["正确", "错误"], answer: 1, explain: "错误！可以整体赋值，但不能用 == 整体比较。", pitfall: "赋值可整体，输入输出与比较不可整体。" },
  { id: "st-7", module: "结构体与共用体", type: "judge", stem: "定义共用体变量时，可以像结构体一样同时给多个成员赋初值：union Data { int a; double b; } d = {10, 3.5};", options: ["正确", "错误"], answer: 1, explain: "错误！共用体初始化只能提供一个初值。", pitfall: "合租内存只能给 1 个初值。" },
  { id: "et-1", module: "枚举与typedef", type: "single", stem: "设有定义 enum Color { RED, GREEN = 5, BLUE, YELLOW = 2, BLACK }; 则枚举常量 RED、BLUE、BLACK 的值依次为：", options: ["0, 6, 3", "1, 6, 3", "0, 5, 2", "1, 6, 7"], answer: 0, explain: "首项 0，后续未指定为前项 +1：RED=0, BLUE=6, BLACK=3。", pitfall: "起点是 0 不是 1。" },
  { id: "et-2", module: "枚举与typedef", type: "single", stem: "【课件原题】若有定义 enum date { year, month, day } d; 下列语句中合法的是：", options: ["year = 1;", "d = \"year\";", "d = year;", "date = month;"], answer: 2, explain: "d 是枚举变量，year 是枚举常量，d = year; 合法。", pitfall: "枚举常量不是字符串，不能加双引号。" },
  { id: "et-3", module: "枚举与typedef", type: "single", stem: "【PTA 第14次 2-5】关于 typedef 的叙述中，错误的是：", options: ["用 typedef 可以增加一种新的数据类型", "typedef 只是将已存在的类型用一个新的名字来代表", "typedef 可以为各种类型说明一个新名，但不能为变量说明新名", "用 typedef 为类型起别名通常能增强程序可读性"], answer: 0, explain: "typedef 只起别名，绝不增加新数据类型。", pitfall: "看到增加新类型直接判错！" },
  { id: "et-4", module: "枚举与typedef", type: "single", stem: "设有如下两段代码，其中真正属于【指针变量】的一共有几个？", code: `typedef char* PSTR;\nPSTR a, b;\n\n#define PSTR2 char*\nPSTR2 c, d;`, options: ["2 个（a, c）", "3 个（a, b, c）", "4 个（a, b, c, d）", "1 个（a）"], answer: 1, explain: "a、b、c 是指针，d 是普通 char。", pitfall: "typedef vs #define 经典对比题。" },
  { id: "et-5", module: "枚举与typedef", type: "judge", stem: "执行 typedef struct stu { int a, b; } student; 后，student 是一个结构体变量名，可以直接写 student.a = 5;。", options: ["正确", "错误"], answer: 1, explain: "错误！有 typedef 时 student 是类型别名不是变量名。", pitfall: "有 typedef 是类型名，无 typedef 是变量名！" },
  { id: "pp-1", module: "编译预处理", type: "single", stem: "设有宏定义 #define M 2+3 ，则表达式 M * M 的值是：", options: ["25", "11", "10", "13"], answer: 1, explain: "纯文本展开 2 + 3 * 2 + 3 = 11。", pitfall: "先原样文本展开再算优先级！" },
  { id: "pp-2", module: "编译预处理", type: "single", stem: "【课件原题】设有 #define MULT(a, b) a * b ，则 MULT(1+2, 3+4) 展开计算后的结果是：", options: ["21", "11", "13", "9"], answer: 1, explain: "展开 1 + 2 * 3 + 4 = 11。", pitfall: "形参和整体都要加括号！" },
  { id: "pp-3", module: "编译预处理", type: "single", stem: "设有 #define SQ(x) ((x)*(x)) ，若 int i = 3; int y = SQ(i++); 与调用函数 sq(i++) 相比，带参宏可能引发的问题是：", options: ["编译一定报错", "i 会被自增两次（副作用），结果与函数调用不同", "带参宏必须检查参数类型", "宏调用比函数调用运行开销更大"], answer: 1, explain: "展开为 ((i++)*(i++)) 导致 i 自增两次。", pitfall: "带参宏有多次求值副作用！" },
  { id: "pp-4", module: "编译预处理", type: "single", stem: "关于文件包含指令 #include <stdio.h> 与 #include \"myhead.h\" 的区别，正确的是：", options: ["两者查找路径完全相同", "尖括号 <> 直接在系统标准目录查找；双引号 \"\" 先在当前源文件目录查找，找不到再去系统目录查找", "双引号 \"\" 只能包含用户自己写的头文件，不能包含系统头文件", "包含头文件时可以省略 .h 扩展名"], answer: 1, explain: "<> 直接找系统目录；\"\" 先找当前目录再找系统目录。", pitfall: "头文件 .h 不能省略。" },
  { id: "pp-5", module: "编译预处理", type: "judge", stem: "宏定义 #define PI 3.14159; 末尾多写一个分号没关系，语句 s = PI * r * r; 仍能正常编译运行。", options: ["正确", "错误"], answer: 1, explain: "错误！替换成 3.14159; * r * r 会编译报错。", pitfall: "#define 末尾不能加分号，typedef 必须加分号。" },
  { id: "bf-1", module: "程序填空与函数循环", type: "single", stem: "有以下函数定义，在 main 中连续执行 printf(\"%d \", f()); printf(\"%d\", f()); 的输出是：", code: `int f(void) {\n    static int x = 1;\n    x += 2;\n    return x;\n}`, options: ["3 3", "3 5", "1 3", "2 4"], answer: 1, explain: "static 局部变量只初始化一次，第一次 3，第二次 5。", pitfall: "普通局部输出 3 3，static 输出 3 5。" },
  { id: "bf-2", module: "程序填空与函数循环", type: "single", stem: "在 C 语言中，关于函数参数传递的说法正确的是：", options: ["普通变量作实参时，修改形参会同时改变实参的值", "一维数组名作实参时，传递的是数组首元素地址，函数内修改数组元素会影响原数组", "数组名作实参时，系统会把整个数组复制一份传给形参", "函数形参和实参必须同名才能传递数据"], answer: 1, explain: "数组名传首地址，修改影响原数组。", pitfall: "普通变量与结构体变量是值传递。" },
  { id: "bf-3", module: "程序填空与函数循环", type: "blank", stem: "【冒泡排序优化（PTA 第13次 & 课件原题）】对长度 N 的数组 a 升序冒泡排序，若某轮无交换则提前结束：", code: `for (i = 1; i < N; i++) {\n    int flag = 0;\n    for (j = 1; j <= ____(1)____; j++) {\n        if (a[j - 1] > a[j]) {\n            int t = a[j - 1]; a[j - 1] = a[j]; a[j] = t;\n            flag = 1;\n        }\n    }\n    if (____(2)____) break;\n}`, blanks: [{ label: "空 (1)", answers: ["N-i", "N - i"], hint: "每轮末尾已有 i-1 个元素归位" }, { label: "空 (2)", answers: ["flag==0", "flag == 0", "!flag", "0==flag", "0 == flag"], hint: "本轮一次交换都没发生" }], explain: "j 从 1 起写 j <= N-i；无交换 flag == 0 时 break。", pitfall: "看清 j 从 1 开始还是 0 开始。" },
  { id: "bf-4", module: "程序填空与函数循环", type: "blank", stem: "【PTA 第12次 5-3 一维数组元素倒置】将长度为 n 的数组 a 原地逆序存放：", code: `for (int i = 0; i < ____(1)____; i++) {\n    int t = a[i];\n    a[i] = ____(2)____;\n    a[n - 1 - i] = t;\n}`, blanks: [{ label: "空 (1)", answers: ["n/2", "n / 2"], hint: "只需交换前半段和后半段" }, { label: "空 (2)", answers: ["a[n-1-i]", "a[n - 1 - i]"], hint: "与 a[i] 对称的后端元素" }], explain: "只走到 n/2，对称下标是 n - 1 - i。", pitfall: "对称下标不是 n - i。" },
  { id: "bf-5", module: "程序填空与函数循环", type: "blank", stem: "【PTA 第14次 5-3 数字字符出现次数】统计字符串 s1 中 '0'~'9' 各自出现次数，存于数组 A[10]：", code: `char A[10] = {0};\nfor (int k = 0; s1[k] != '\\0'; k++) {\n    if (s1[k] >= '0' && s1[k] <= '9')\n        ____(1)____;\n}\nfor (int i = 0; i < 10; i++)\n    printf("%d出现%d次\\n", i, ____(2)____);`, blanks: [{ label: "空 (1)", answers: ["A[s1[k]-'0']++", "A[s1[k] - '0']++", "++A[s1[k]-'0']", "A[s1[k]-48]++", "A[s1[k]-'0']+=1"], hint: "字符转数字下标并累加计数" }, { label: "空 (2)", answers: ["A[i]"], hint: "输出数字 i 对应的出现次数" }], explain: "字符减 '0' 映射成 0~9 下标。", pitfall: "别漏减 '0'！" },
  { id: "bf-6", module: "程序填空与函数循环", type: "blank", stem: "【PTA 第14次 5-4 数字提取】函数 fun 提取字符串 s 中所有数字字符并组合成整数返回（如 \"1ae7$23\" → 1723）：", code: `int fun(char s[]) {\n    int i, x = 0;\n    for (i = 0; ____(1)____; i++) {\n        if (____(2)____)\n            x = ____(3)____;\n    }\n    return x;\n}`, blanks: [{ label: "空 (1)", answers: ["s[i]!='\\0'", "s[i] != '\\0'", "s[i]!=0", "s[i]"], hint: "遍历到字符串结束符" }, { label: "空 (2)", answers: ["s[i]>='0'&&s[i]<='9'", "s[i] >= '0' && s[i] <= '9'", "'0'<=s[i]&&s[i]<='9'"], hint: "判断是否为数字字符" }, { label: "空 (3)", answers: ["x*10+s[i]-'0'", "x*10+(s[i]-'0')", "x * 10 + s[i] - '0'", "x * 10 + (s[i] - '0')"], hint: "十进制累乘累加" }], explain: "x = x * 10 + (s[i] - '0')。", pitfall: "别漏 '0' 的单引号！" },
  { id: "bf-7", module: "程序填空与函数循环", type: "blank", stem: "【PTA 第12次 5-6 删除数据】删除长度为 n 的数组 a 中下标为 pos（0 <= pos < n）的元素，后面元素依次前移：", code: `for (int i = pos; i < ____(1)____; i++) {\n    ____(2)____;\n}\nn--;`, blanks: [{ label: "空 (1)", answers: ["n-1", "n - 1"], hint: "防止 a[i+1] 越界！" }, { label: "空 (2)", answers: ["a[i]=a[i+1]", "a[i] = a[i + 1]", "a[i] = a[i+1]"], hint: "把后一个元素往前挪覆盖当前位置" }], explain: "循环条件必须是 i < n - 1，避免 a[i+1] 越界。", pitfall: "写成 i < n 会越界！" }
];
