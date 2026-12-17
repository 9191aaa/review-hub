// ==================== 纯浏览器 C 互动引擎：全套行内填空判分 + 预验快照 + 轻量 C 解释器 ====================
(function () {
  function normC(str) {
    return String(str || "")
      .trim()
      .replace(/;+$/g, "")
      .replace(/\s+/g, "");
  }

  // 1. 全书 10 章全部编程实战 + 出门考的「纯浏览器可即时判分」核心挖空模板
  // （不接本地 GCC 也能逐空精准批改 + 更新把握度校准！）
  window.C_EXERCISE_BLANKS = {
    // --- 第 1 章 ---
    ex_c1_1_1: {
      code: `#include <stdio.h>\nint main(void) {\n    printf("Hello C!\\n");\n    ____(1)____;\n    return 0;\n}`,
      blanks: [
        { label: "空 (1)", answers: ['printf("XMU 2026\\n")', 'printf("XMU 2026")', 'puts("XMU 2026")'], hint: '补全输出 XMU 2026 的 printf 语句（不用写末尾分号）' }
      ]
    },
    ex_c1_1_2: {
      code: `#include <stdio.h>\nint main(void) {\n    printf("***\\n");\n    ____(1)____;\n    ____(2)____;\n    return 0;\n}`,
      blanks: [
        { label: "空 (1)", answers: ['printf("**\\n")', 'puts("**")'], hint: "输出第二行两个星号并换行" },
        { label: "空 (2)", answers: ['printf("*\\n")', 'printf("*")', 'puts("*")'], hint: "输出第三行一个星号" }
      ]
    },
    ex_c1_2_1: {
      code: `double price = 12.5;\nint count = 3;\ndouble total = ____(1)____;\nprintf("____(2)____\\n", total);`,
      blanks: [
        { label: "空 (1)", answers: ["price*count", "count*price"], hint: "单价乘以数量" },
        { label: "空 (2)", answers: ["%.2f", "%.2lf"], hint: "保留 2 位小数的格式占位符" }
      ]
    },
    ex_c1_2_2: {
      code: `char ch;\nscanf("%c", &ch);\nchar up = ____(1)____;\nprintf("____(2)____\\n", up, up);`,
      blanks: [
        { label: "空 (1)", answers: ["ch-32", "ch-'a'+'A'", "ch-('a'-'A')"], hint: "小写字母转对应大写字母（ASCII 差 32）" },
        { label: "空 (2)", answers: ["%c %d"], hint: "先按字符输出，空格后再按整数 ASCII 输出" }
      ]
    },
    ex_c1_3_1: {
      code: `double f, c;\nscanf("____(1)____", ____(2)____);\nc = 5.0 * (f - 32) / 9.0;\nprintf("Celsius = %.2f\\n", c);`,
      blanks: [
        { label: "空 (1)", answers: ["%lf"], hint: "scanf 读入 double 必须用的占位符" },
        { label: "空 (2)", answers: ["&f"], hint: "千万别漏取地址符 &" }
      ]
    },
    ex_c1_3_2: {
      code: `int n;\nchar ch;\nscanf("____(1)____", &n, &ch);\nprintf("%c %d\\n", ch, ____(2)____);`,
      blanks: [
        { label: "空 (1)", answers: ["%d %c", "%d\\n%c"], hint: "%c 前面加一个空格自动吃掉换行符！" },
        { label: "空 (2)", answers: ["n*2", "2*n"], hint: "输出 n 的两倍" }
      ]
    },
    exam_c1_1: {
      code: `double a, b;\nscanf("%lf %lf", &a, &b);\nprintf("%.2f\\n%.2f\\n", ____(1)____, ____(2)____);`,
      blanks: [
        { label: "空 (1)", answers: ["2*(a+b)", "(a+b)*2", "2*a+2*b", "a+a+b+b"], hint: "矩形周长表达式" },
        { label: "空 (2)", answers: ["a*b", "b*a"], hint: "矩形面积表达式" }
      ]
    },
    exam_c1_2: {
      code: `char c; int k;\nscanf(" %c %d", &c, &k);\nprintf("%c\\n", ____(1)____);`,
      blanks: [
        { label: "空 (1)", answers: ["c+k", "k+c"], hint: "字母往后移 k 位" }
      ]
    },

    // --- 第 2 章 ---
    ex_c2_1_1: {
      code: `int a, b, c;\nscanf("%d %d %d", &a, &b, &c);\ndouble avg = ____(1)____;\nprintf("%.2f\\n", avg);`,
      blanks: [
        { label: "空 (1)", answers: ["(a+b+c)/3.0", "(double)(a+b+c)/3", "(a+b+c)*1.0/3", "1.0*(a+b+c)/3"], hint: "防止整除截断，除以 3.0 或先强转 double" }
      ]
    },
    ex_c2_1_2: {
      code: `int sec;\nscanf("%d", &sec);\nint h = sec / 3600;\nint m = ____(1)____;\nint s = ____(2)____;\nprintf("%d:%d:%d\\n", h, m, s);`,
      blanks: [
        { label: "空 (1)", answers: ["(sec%3600)/60", "sec%3600/60", "sec/60%60", "(sec/60)%60"], hint: "剩余秒数除以 60" },
        { label: "空 (2)", answers: ["sec%60"], hint: "对 60 取余得到秒" }
      ]
    },
    ex_c2_2_1: {
      code: `int y;\nscanf("%d", &y);\nif (____(1)____)\n    printf("YES\\n");\nelse\n    printf("NO\\n");`,
      blanks: [
        { label: "空 (1)", answers: ["(y%4==0&&y%100!=0)||y%400==0", "(y%4==0&&y%100!=0)||(y%400==0)", "y%4==0&&y%100!=0||y%400==0", "y%400==0||(y%4==0&&y%100!=0)"], hint: "能被4整除且不被100整除，或能被400整除" }
      ]
    },
    exam_c2_1: {
      code: `int n;\nscanf("%d", &n);\nint sum = ____(1)____ + ____(2)____ + n % 10;`,
      blanks: [
        { label: "空 (1)", answers: ["n/100"], hint: "百位数字" },
        { label: "空 (2)", answers: ["n/10%10", "(n/10)%10", "n%100/10", "(n%100)/10"], hint: "十位数字" }
      ]
    },
    exam_c2_2: {
      code: `int n;\nscanf("%d", &n);\nprintf("%d\\n", (____(1)____) ? 1 : 0);`,
      blanks: [
        { label: "空 (1)", answers: ["n%3==0&&n%5==0", "n%5==0&&n%3==0", "n%15==0"], hint: "同时能被 3 和 5 整除" }
      ]
    },

    // --- 第 3 章 ---
    ex_c3_1_1: {
      code: `double x, y;\nscanf("%lf", &x);\nif (x < 0) y = x * x;\nelse if (____(1)____) y = 2 * x - 1;\nelse y = ____(2)____;`,
      blanks: [
        { label: "空 (1)", answers: ["x<10", "x>=0&&x<10", "0<=x&&x<10"], hint: "第二段条件：0 <= x < 10（绝不连写 0<=x<10！）" },
        { label: "空 (2)", answers: ["3*x-11"], hint: "第三段表达式" }
      ]
    },
    ex_c3_2_1: {
      code: `switch (op) {\n    case '+': printf("%d\\n", a + b); ____(1)____;\n    case '/':\n        if (____(2)____) printf("Error\\n");\n        else printf("%d\\n", a / b);\n        break;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["break"], hint: "防止穿透到下一个 case" },
        { label: "空 (2)", answers: ["b==0", "0==b", "!b"], hint: "除数为 0 时输出 Error" }
      ]
    },
    exam_c3_1: {
      code: `int a, b, c, m;\nscanf("%d%d%d", &a, &b, &c);\nm = a;\nif (b > m) ____(1)____;\nif (c > m) ____(2)____;\nprintf("%d\\n", m);`,
      blanks: [
        { label: "空 (1)", answers: ["m=b"], hint: "更新最大值为 b" },
        { label: "空 (2)", answers: ["m=c"], hint: "更新最大值为 c" }
      ]
    },
    exam_c3_2: {
      code: `int s; scanf("%d", &s);\nif (s >= 90) printf("A\\n");\nelse if (____(1)____) printf("B\\n");\nelse if (s >= 70) printf("C\\n");\nelse if (____(2)____) printf("D\\n");\nelse printf("E\\n");`,
      blanks: [
        { label: "空 (1)", answers: ["s>=80", "s>=80&&s<90", "s>=80&&s<=89"], hint: "B 档下界" },
        { label: "空 (2)", answers: ["s>=60", "s>=60&&s<70", "s>=60&&s<=69"], hint: "D 档下界" }
      ]
    },

    // --- 第 4 章 ---
    ex_c4_1_1: {
      code: `double sum = 0.0; int sign = 1;\nfor (int i = 1; i <= n; i++) {\n    sum += ____(1)____;\n    ____(2)____;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["(double)sign/i", "1.0*sign/i", "sign*1.0/i", "sign/(double)i"], hint: "带符号的小数除法（避免整除变 0）" },
        { label: "空 (2)", answers: ["sign=-sign", "sign*=-1", "sign=sign*-1"], hint: "正负号翻转" }
      ]
    },
    ex_c4_1_2: {
      code: `int n, rev = 0;\nscanf("%d", &n);\nwhile (____(1)____) {\n    rev = ____(2)____;\n    n /= 10;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["n>0", "n!=0", "n"], hint: "还有数字没拆完" },
        { label: "空 (2)", answers: ["rev*10+n%10", "rev*10+(n%10)"], hint: "把个位拼到 rev 后面" }
      ]
    },
    ex_c4_2_1: {
      code: `int ok = (____(1)____);\nfor (int i = 2; ____(2)____; i++) {\n    if (n % i == 0) { ok = 0; break; }\n}`,
      blanks: [
        { label: "空 (1)", answers: ["n>=2", "n>1"], hint: "特判 1 不是素数！" },
        { label: "空 (2)", answers: ["i*i<=n", "i<=sqrt(n)", "i<n"], hint: "试除上界（推荐 i*i <= n）" }
      ]
    },
    exam_c4_1: {
      code: `while (y != 0) {\n    int r = ____(1)____;\n    x = y;\n    y = r;\n}\nprintf("%d %d\\n", x, ____(2)____);`,
      blanks: [
        { label: "空 (1)", answers: ["x%y"], hint: "辗转相除取余" },
        { label: "空 (2)", answers: ["a/x*b", "a*b/x", "b/x*a"], hint: "最小公倍数公式（a、b 为原值，x 为 gcd）" }
      ]
    },
    exam_c4_2: {
      code: `int l, r, s = 0;\nscanf("%d%d", &l, &r);\nfor (int i = l; i <= r; i++)\n    if (____(1)____) ____(2)____;`,
      blanks: [
        { label: "空 (1)", answers: ["i%2==0", "!(i%2)"], hint: "判断偶数" },
        { label: "空 (2)", answers: ["s+=i", "s=s+i"], hint: "累加到 s" }
      ]
    },

    // --- 第 5 章 ---
    ex_c5_1_1: {
      code: `long long fact(int n) {\n    long long res = ____(1)____;\n    for (int i = 2; i <= n; i++) ____(2)____;\n    return res;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["1"], hint: "累乘器初值必须是 1（不能是 0！）" },
        { label: "空 (2)", answers: ["res*=i", "res=res*i"], hint: "累乘 i" }
      ]
    },
    ex_c5_2_1: {
      code: `int fib(int n) {\n    if (____(1)____) return 1;\n    return ____(2)____;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["n<=2", "n==1||n==2", "n<3"], hint: "递归出口：F(1)=F(2)=1" },
        { label: "空 (2)", answers: ["fib(n-1)+fib(n-2)", "fib(n-2)+fib(n-1)"], hint: "斐波那契递推式" }
      ]
    },
    exam_c5_1: {
      code: `int isPrime(int n) {\n    if (n < 2) return 0;\n    for (int i = 2; i * i <= n; i++)\n        if (n % i == 0) ____(1)____;\n    return ____(2)____;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["return0"], hint: "发现因子立刻返回 0" },
        { label: "空 (2)", answers: ["1"], hint: "试除完无因子，返回 1 表示是素数" }
      ]
    },
    exam_c5_2: {
      code: `int sumTo(int n) {\n    if (n <= 1) return ____(1)____;\n    return ____(2)____;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["n", "1"], hint: "递归出口返回值" },
        { label: "空 (2)", answers: ["n+sumTo(n-1)", "sumTo(n-1)+n"], hint: "递归累加表达式" }
      ]
    },

    // --- 第 6 章 ---
    ex_c6_1_1: {
      code: `for (int i = pos; i < ____(1)____; i++) {\n    ____(2)____;\n}\nn--;`,
      blanks: [
        { label: "空 (1)", answers: ["n-1"], hint: "防止 a[i+1] 越界！" },
        { label: "空 (2)", answers: ["a[i]=a[i+1]"], hint: "后一个元素前移覆盖当前位置" }
      ]
    },
    ex_c6_2_1: {
      code: `int s1 = 0, s2 = 0;\nfor (int i = 0; i < n; i++) {\n    s1 += ____(1)____;\n    s2 += ____(2)____;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["a[i][i]"], hint: "主对角线元素（行==列）" },
        { label: "空 (2)", answers: ["a[i][n-1-i]"], hint: "副对角线元素（i + j == n - 1）" }
      ]
    },
    exam_c6_1: {
      code: `int idx = 0;\nfor (int i = 1; i < n; i++)\n    if (____(1)____) ____(2)____;\nprintf("%d %d\\n", a[idx], idx);`,
      blanks: [
        { label: "空 (1)", answers: ["a[i]<a[idx]"], hint: "严格小于才更新，保证并列时保留首次出现下标！" },
        { label: "空 (2)", answers: ["idx=i"], hint: "记录新的最小值下标" }
      ]
    },
    exam_c6_2: {
      code: `for (int i = 0; i < m; i++) {\n    int s = ____(1)____;\n    for (int j = 0; j < n; j++) s += a[i][j];\n    printf("%d\\n", ____(2)____);\n}`,
      blanks: [
        { label: "空 (1)", answers: ["0"], hint: "每一行累加前必须重新清零！" },
        { label: "空 (2)", answers: ["s"], hint: "输出本行之和" }
      ]
    },

    // --- 第 7 章 ---
    ex_c7_1_1: {
      code: `int k = 0;\nwhile (s1[k] != '\\0') {\n    if (s1[k] >= 'a' && s1[k] <= 'z') s2[k] = s1[k] - 32;\n    else if (s1[k] >= 'A' && s1[k] <= 'Z') s2[k] = s1[k] + 32;\n    else ____(1)____;\n    k++;\n}\n____(2)____;`,
      blanks: [
        { label: "空 (1)", answers: ["s2[k]=s1[k]"], hint: "其余字符原样复制" },
        { label: "空 (2)", answers: ["s2[k]='\\0'", "s2[k]=0"], hint: "循环外手动封尾（PTA 头号易漏点！）" }
      ]
    },
    ex_c7_2_1: {
      code: `int fun(char s[]) {\n    int i, x = 0;\n    for (i = 0; s[i] != '\\0'; i++) {\n        if (____(1)____)\n            x = ____(2)____;\n    }\n    return x;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["s[i]>='0'&&s[i]<='9'", "'0'<=s[i]&&s[i]<='9'"], hint: "判断 s[i] 是数字字符" },
        { label: "空 (2)", answers: ["x*10+s[i]-'0'", "x*10+(s[i]-'0')"], hint: "十进制累乘累加（别漏 '0' 单引号！）" }
      ]
    },
    exam_c7_1: {
      code: `int c = 0;\nfor (int i = 0; s[i] != '\\0'; i++)\n    if (____(1)____) c++;`,
      blanks: [
        { label: "空 (1)", answers: ["s[i]>='A'&&s[i]<='Z'", "'A'<=s[i]&&s[i]<='Z'"], hint: "判断大写英文字母" }
      ]
    },
    exam_c7_2: {
      code: `int n = strlen(s), ok = 1;\nfor (int i = 0; i < ____(1)____; i++)\n    if (s[i] != ____(2)____) { ok = 0; break; }`,
      blanks: [
        { label: "空 (1)", answers: ["n/2"], hint: "只需比对前半段和后半段" },
        { label: "空 (2)", answers: ["s[n-1-i]"], hint: "对称位置字符" }
      ]
    },

    // --- 第 8 章 ---
    ex_c8_1_1: {
      code: `void minMax(int a, int b, int *pMin, int *pMax) {\n    if (a < b) { ____(1)____; ____(2)____; }\n    else       { *pMin = b; *pMax = a; }\n}`,
      blanks: [
        { label: "空 (1)", answers: ["*pMin=a"], hint: "通过解引用把较小数 a 写回外部变量" },
        { label: "空 (2)", answers: ["*pMax=b"], hint: "通过解引用把较大数 b 写回外部变量" }
      ]
    },
    ex_c8_2_1: {
      code: `char *left = s, *right = s + strlen(s) - 1;\nwhile (left < right) {\n    char t = *left;\n    ____(1)____;\n    *right = t;\n    ____(2)____;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["*left=*right"], hint: "把右指针指向的字符写到左指针位置" },
        { label: "空 (2)", answers: ["left++;right--", "left++,right--", "++left;--right"], hint: "左指针右移、右指针左移（可用逗号或分号隔开）" }
      ]
    },
    exam_c8_1: {
      code: `void swap(int *x, int *y) {\n    int t = *x;\n    ____(1)____;\n    ____(2)____;\n}\n// main 中调用：if (a > b) swap(&a, &b);`,
      blanks: [
        { label: "空 (1)", answers: ["*x=*y"], hint: "解引用赋值" },
        { label: "空 (2)", answers: ["*y=t"], hint: "把备份 t 写回 *y" }
      ]
    },
    exam_c8_2: {
      code: `int sumArr(int *p, int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++) s += ____(1)____;\n    return s;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["*(p+i)", "p[i]", "*p++"], hint: "指针访问第 i 个元素" }
      ]
    },

    // --- 第 9 章 ---
    ex_c9_1_1: {
      code: `int b = 0;\nfor (int i = 1; i < n; i++)\n    if (a[i].s1 + a[i].s2 ____(1)____ a[b].s1 + a[b].s2)\n        ____(2)____;`,
      blanks: [
        { label: "空 (1)", answers: [">"], hint: "并列时保留最先出现，用 > 还是 >= ？" },
        { label: "空 (2)", answers: ["b=i"], hint: "记录新的最高分下标" }
      ]
    },
    ex_c9_2_1: {
      code: `if (type == 0) { scanf("%d", ____(1)____); printf("%d\\n", v.i); }\nelse           { scanf("%lf", ____(2)____); printf("%.2f\\n", v.d); }`,
      blanks: [
        { label: "空 (1)", answers: ["&v.i", "&(v.i)"], hint: "取共用体成员 v.i 的地址（. 优先级高于 &）" },
        { label: "空 (2)", answers: ["&v.d", "&(v.d)"], hint: "取共用体成员 v.d 的地址" }
      ]
    },
    ex_c9_3_1: {
      code: `enum Day { MON = 1, TUE, WED, THU, FRI, SAT, SUN };\n// 枚举常量 FRI 的整数值是 ____(1)____\n// switch 分支写法：case FRI: printf("FRI\\n"); ____(2)____;`,
      blanks: [
        { label: "空 (1)", answers: ["5"], hint: "从 MON=1 依次 +1 推算 FRI" },
        { label: "空 (2)", answers: ["break"], hint: "跳出 switch 防止穿透" }
      ]
    },
    exam_c9_1: {
      code: `if (a[j].score ____(1)____ a[j + 1].score) {\n    Stu t = a[j]; ____(2)____; a[j + 1] = t;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["<"], hint: "按成绩从高到低降序冒泡，前面小就要交换" },
        { label: "空 (2)", answers: ["a[j]=a[j+1]"], hint: "同类型结构体可直接整体赋值！" }
      ]
    },

    // --- 第 10 章 ---
    ex_c10_1_1: {
      code: `#define MYMAX(a, b) ____(1)____\n// 调用：MYMAX(x + 1, y + 2) * 2`,
      blanks: [
        { label: "空 (1)", answers: ["((a)>(b)?(a):(b))", "((a)>=(b)?(a):(b))"], hint: "每个参数加括号，整体外层也必须加括号！" }
      ]
    },
    ex_c10_2_1: {
      code: `int x, sum = 0;\nwhile (scanf("%d", &x) ____(1)____) {\n    ____(2)____;\n}`,
      blanks: [
        { label: "空 (1)", answers: ["!=EOF", "==1"], hint: "多组输入直到文件结束 EOF" },
        { label: "空 (2)", answers: ["sum+=x", "sum=sum+x"], hint: "累加 x" }
      ]
    },
    ex_c10_3_1: {
      code: `int A[10] = {0};\nfor (int k = 0; s[k] != '\\0'; k++)\n    if (s[k] >= '0' && s[k] <= '9')\n        ____(1)____;\nfor (int i = 0; i < 10; i++)\n    if (A[i] > 0) printf("%d:%d\\n", i, ____(2)____);`,
      blanks: [
        { label: "空 (1)", answers: ["A[s[k]-'0']++", "++A[s[k]-'0']", "A[s[k]-'0']+=1", "A[s[k]-48]++"], hint: "数字字符减 '0' 作下标并自增" },
        { label: "空 (2)", answers: ["A[i]"], hint: "输出数字 i 的出现次数" }
      ]
    },
    exam_c10_1: {
      code: `for (int i = 0; i < n; i++)\n    for (int j = ____(1)____; j < n; j++) {\n        int t = a[i][j]; ____(2)____; a[j][i] = t;\n    }`,
      blanks: [
        { label: "空 (1)", answers: ["i+1"], hint: "原地转置只遍历上三角！" },
        { label: "空 (2)", answers: ["a[i][j]=a[j][i]"], hint: "对称位置互换" }
      ]
    },
    exam_c10_2: {
      code: `int k = 0;\nfor (int i = 0; s1[i] != '\\0'; i++)\n    if ((s1[i] >= 'a' && s1[i] <= 'z') || (s1[i] >= 'A' && s1[i] <= 'Z'))\n        ____(1)____;\n____(2)____;`,
      blanks: [
        { label: "空 (1)", answers: ["s2[k++]=s1[i]"], hint: "把字母存进 s2 并推进 k" },
        { label: "空 (2)", answers: ["s2[k]='\\0'", "s2[k]=0"], hint: "新字符串封尾！" }
      ]
    }
  };

  window.gradeCodeBlanks = function (exId, userVals) {
    const cfg = window.C_EXERCISE_BLANKS[exId];
    if (!cfg) return null;
    const results = cfg.blanks.map((b, i) => {
      const u = normC(userVals[i] || "");
      return b.answers.some(ans => normC(ans) === u);
    });
    return {
      results,
      allPass: results.every(Boolean),
      blanks: cfg.blanks
    };
  };

  // 2. 纯浏览器静态诊断 + 预验 TDM-GCC 基准 + 轻量 C 子集演示运行器
  function staticCheckC(code) {
    const hints = [];
    if (/[；，。“”‘’（）]/.test(code)) {
      hints.push("检测到中文全角标点符号（如 ；，“”），请全部换成英文半角符号。");
    }
    if (/\bPrintf\s*\(/.test(code)) {
      hints.push("C 语言区分大小写，标准输出函数是全小写的 `printf`，不是 `Printf`。");
    }
    if (/int\s+\w+\s*\[\s*\d+\s*\]\s*\[\s*\]/.test(code)) {
      hints.push("二维数组不能省略第二维（列数），记住口诀「省行不省列」。");
    }
    if (/scanf\s*\([^)]*"[^"]*%lf[^"]*"\s*,\s*[a-zA-Z_]\w*\s*\)/.test(code)) {
      hints.push("`scanf` 读普通变量必须加取地址符 `&`（例如 `&x`）！");
    }
    if (/\*\s*[a-zA-Z_]\w*\s*\.\s*[a-zA-Z_]\w*/.test(code)) {
      hints.push("`.` 优先级高于 `*`，结构体指针访问应写 `p->成员` 或 `(*p).成员`，不能写 `*p.成员`！");
    }
    return hints;
  }

  // 轻量 printf 格式化器
  function formatPrintf(fmt, args) {
    let ai = 0;
    let out = "";
    for (let i = 0; i < fmt.length; i++) {
      if (fmt[i] === "\\" && i + 1 < fmt.length) {
        const nx = fmt[++i];
        out += nx === "n" ? "\n" : nx === "t" ? "\t" : nx === "\\" ? "\\" : nx === '"' ? '"' : nx;
        continue;
      }
      if (fmt[i] === "%") {
        const m = fmt.slice(i).match(/^%(?:(\.\d+)?([dfcs]|l?[df]|lld|zu)|%)/);
        if (m) {
          i += m[0].length - 1;
          if (m[0] === "%%") { out += "%"; continue; }
          const prec = m[1] ? parseInt(m[1].slice(1), 10) : null;
          const spec = m[2];
          const val = args[ai++];
          if (spec === "c") {
            out += typeof val === "number" ? String.fromCharCode(val) : String(val ?? "");
          } else if (spec === "s") {
            out += String(val ?? "");
          } else if (spec === "f" || spec === "lf") {
            const num = Number(val ?? 0);
            out += num.toFixed(prec != null ? prec : 6);
          } else {
            out += String(Math.trunc(Number(val ?? 0)));
          }
          continue;
        }
      }
      out += fmt[i];
    }
    return out;
  }

  window.runBrowserC = function (code, stdin = "", lessonId = null) {
    const trimmed = String(code || "").trim();
    const stdinNorm = String(stdin || "").trim();

    // 1) 优先匹配实测 TDM-GCC 4.9.2 预验快照
    const snaps = window.C_VERIFIED_MICROLABS || {};
    if (lessonId && snaps[lessonId]) {
      const sn = snaps[lessonId];
      if (sn.code.trim() === trimmed && (sn.stdin || "").trim() === stdinNorm) {
        return {
          mode: "verified",
          compiled: true,
          stdout: sn.stdout,
          compile_ms: sn.compile_ms,
          run_ms: sn.run_ms,
          exit_code: 0,
          hints: []
        };
      }
    }
    // 遍历所有快照看是否代码+输入完全一致
    for (const k of Object.keys(snaps)) {
      const sn = snaps[k];
      if (sn.code.trim() === trimmed && (sn.stdin || "").trim() === stdinNorm) {
        return {
          mode: "verified",
          compiled: true,
          stdout: sn.stdout,
          compile_ms: sn.compile_ms,
          run_ms: sn.run_ms,
          exit_code: 0,
          hints: []
        };
      }
    }

    // 2) 基础静态报错检查
    const hints = staticCheckC(trimmed);
    if (hints.length) {
      return {
        mode: "browser_check",
        compiled: false,
        compile_stderr: "静态语法诊断发现常见错误（纯浏览器模式）",
        hints
      };
    }

    // 3) 轻量纯浏览器 printf/算术草稿演示（安全子集：仅单 main 内简单声明、scanf、printf）
    try {
      const bodyMatch = trimmed.match(/int\s+main\s*\([^)]*\)\s*\{([\s\S]*)\}\s*$/);
      if (!bodyMatch) throw new Error("NOT_SIMPLE");
      const body = bodyMatch[1];
      if (/\b(struct|union|enum|FILE|fopen|#define|typedef|malloc)\b|\*\w+\s*=/.test(trimmed)) {
        throw new Error("ADVANCED_C");
      }
      // 极简线性语句求值（支持变量声明、赋值、printf、基础 scanf）
      const env = {};
      const tokensIn = stdinNorm ? stdinNorm.split(/\s+/) : [];
      let inPtr = 0;
      let stdout = "";
      const stmts = body.replace(/\/\/[^\n]*/g, "").split(";").map(s => s.trim()).filter(Boolean);

      function evalExpr(expr) {
        let e = expr.trim();
        // 替换单字符常量 'A' -> 65
        e = e.replace(/'(\\?.)'/g, (_, ch) => {
          if (ch === "\\0") return "0";
          if (ch === "\\n") return "10";
          return String(ch.charCodeAt(0));
        });
        e = e.replace(/\(double\)/g, "1.0*").replace(/\(int\)/g, "Math.trunc");
        const keys = Object.keys(env);
        const vals = keys.map(k => env[k]);
        return Function(...keys, `"use strict"; return (${e});`)(...vals);
      }

      for (const st of stmts) {
        if (/^return\b/.test(st)) break;
        if (/[{}]|\b(for|while|switch|if)\b/.test(st)) throw new Error("CONTROL_FLOW");
        // printf("...", args)
        const pm = st.match(/^printf\s*\(\s*"((?:\\.|[^"\\])*)"(?:\s*,\s*([\s\S]*))?\)$/);
        if (pm) {
          const fmt = pm[1];
          const argList = pm[2] ? pm[2].split(",").map(a => evalExpr(a)) : [];
          stdout += formatPrintf(fmt, argList);
          continue;
        }
        // scanf
        const sm = st.match(/^scanf\s*\(\s*"([^"]*)"\s*,\s*([\s\S]*)\)$/);
        if (sm) {
          const specs = sm[1].match(/%(?:l?f|d|c|s)/g) || [];
          const vars = sm[2].split(",").map(v => v.trim().replace(/^&/, ""));
          vars.forEach((vn, idx) => {
            const raw = tokensIn[inPtr++] || "0";
            const sp = specs[idx] || "%d";
            if (sp === "%c") env[vn] = raw.charCodeAt(0);
            else if (sp === "%s") env[vn] = raw;
            else if (sp.includes("f")) env[vn] = parseFloat(raw);
            else env[vn] = parseInt(raw, 10);
          });
          continue;
        }
        // int/double/char 声明
        const dm = st.match(/^(?:int|double|float|long\s+long|char)\s+([\s\S]+)$/);
        if (dm) {
          const parts = dm[1].split(",");
          for (const p of parts) {
            const eq = p.indexOf("=");
            if (eq >= 0) {
              const name = p.slice(0, eq).trim();
              let val = evalExpr(p.slice(eq + 1));
              if (/^int\b/.test(st)) val = Math.trunc(val);
              env[name] = val;
            } else {
              env[p.trim()] = 0;
            }
          }
          continue;
        }
        // 普通赋值
        const am = st.match(/^([a-zA-Z_]\w*)\s*=\s*([\s\S]+)$/);
        if (am) {
          env[am[1]] = evalExpr(am[2]);
          continue;
        }
        throw new Error("UNSUPPORTED");
      }
      return {
        mode: "browser_eval",
        compiled: true,
        stdout,
        compile_ms: 1,
        run_ms: 1,
        exit_code: 0,
        hints: []
      };
    } catch (e) {
      return {
        mode: "browser_info",
        compiled: true,
        stdout: "",
        infoMsg: "当前代码经过修改并包含循环/指针/结构体/宏等完整 C 特性：纯浏览器环境无需本地编译器，你可以点「↺ 还原」查看 TDM-GCC 4.9.2 实测基准输出，或用下方「逐行单步执行追踪器」与「行内挖空即时批改」练熟；在电脑上开启本地 GCC 服务后也可直接真机编译任意修改代码。",
        hints: []
      };
    }
  };
})();
