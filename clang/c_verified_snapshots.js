// Auto-captured real TDM-GCC 4.9.2 outputs for pure-browser mode
window.C_VERIFIED_MICROLABS = {
  "c1/1": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"1 + 2 = \");\n    printf(\"%d\\n\", 1 + 2);\n    printf(\"Welcome to XMU!\\n\");\n    return 0;\n}",
    "stdin": "",
    "stdout": "1 + 2 = 3\r\nWelcome to XMU!\r\n",
    "compile_ms": 145,
    "run_ms": 37
  },
  "c1/2": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    int cut = 3.99;\n    char ch = 'A';\n    char digit = '7';\n    printf(\"3.99 塞进 int = %d\\n\", cut);\n    printf(\"'A' 的 ASCII = %d, 加32变成字符 = %c\\n\", ch, ch + 32);\n    printf(\"'7' - '0' = %d\\n\", digit - '0');\n    printf(\"sizeof(int)=%zu, sizeof(double)=%zu, sizeof(char)=%zu\\n\",\n           sizeof(int), sizeof(double), sizeof(char));\n    return 0;\n}",
    "stdin": "",
    "stdout": "3.99 塞进 int = 3\r\n'A' 的 ASCII = 65, 加32变成字符 = a\r\n'7' - '0' = 7\r\nsizeof(int)=4, sizeof(double)=8, sizeof(char)=1\r\n",
    "compile_ms": 135,
    "run_ms": 35
  },
  "c1/3": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    char ch;\n    scanf(\"%d%c\", &n, &ch);   // 试着改成 \"%d %c\" 再运行！\n    printf(\"n=%d, ch的ASCII=%d, ch='%c'\\n\", n, ch, ch);\n    return 0;\n}",
    "stdin": "10\nA\n",
    "stdout": "n=10, ch的ASCII=10, ch='\r\n'\r\n",
    "compile_ms": 150,
    "run_ms": 38
  },
  "c2/1": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 7, b = 2;\n    printf(\"(double)(a / b) = %.2f  <-- 晚了！括号里先整除成3了\\n\", (double)(a / b));\n    printf(\"(double)a / b   = %.2f  <-- 正确！先转a再除\\n\", (double)a / b);\n    printf(\"123 拆位：百位=%d 十位=%d 个位=%d\\n\", 123/100, 123/10%10, 123%10);\n    return 0;\n}",
    "stdin": "",
    "stdout": "(double)(a / b) = 3.00  <-- 晚了！括号里先整除成3了\r\n(double)a / b   = 3.50  <-- 正确！先转a再除\r\n123 拆位：百位=1 十位=2 个位=3\r\n",
    "compile_ms": 136,
    "run_ms": 36
  },
  "c2/2": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    int x = 0, b = 10;\n    if (x != 0 && 10 / x > 2) {\n        printf(\"成立\\n\");\n    } else {\n        printf(\"安全躲过了除以 0！\\n\");\n    }\n    int r = (x == 0) || (++b > 0);\n    printf(\"r = %d, b 依然是 %d（短路跳过了 ++b）\\n\", r, b);\n    return 0;\n}",
    "stdin": "",
    "stdout": "安全躲过了除以 0！\r\nr = 1, b 依然是 10（短路跳过了 ++b）\r\n",
    "compile_ms": 134,
    "run_ms": 35
  },
  "c3/1": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    int x, y;\n    scanf(\"%d\", &x);\n    if (x < 0) {\n        y = -x;\n    } else if (x == 0) {\n        y = 0;\n    } else {\n        y = 2 * x + 1;\n    }\n    printf(\"y = %d\\n\", y);\n    return 0;\n}",
    "stdin": "12\n",
    "stdout": "y = 25\r\n",
    "compile_ms": 143,
    "run_ms": 38
  },
  "c3/2": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    int month;\n    scanf(\"%d\", &month);\n    switch (month) {\n        case 1: case 3: case 5: case 7: case 8: case 10: case 12:\n            printf(\"31\\n\"); break;\n        case 4: case 6: case 9: case 11:\n            printf(\"30\\n\"); break;\n        case 2:\n            printf(\"28 or 29\\n\"); break;\n        default:\n            printf(\"Invalid\\n\");\n    }\n    return 0;\n}",
    "stdin": "4\n",
    "stdout": "30\r\n",
    "compile_ms": 147,
    "run_ms": 38
  },
  "c4/1": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, cnt = 0, sum = 0;\n    scanf(\"%d\", &n);\n    if (n == 0) cnt = 1;\n    while (n > 0) {\n        sum += n % 10;\n        cnt++;\n        n /= 10;\n    }\n    printf(\"位数=%d, 各位和=%d\\n\", cnt, sum);\n    return 0;\n}",
    "stdin": "2026\n",
    "stdout": "位数=4, 各位和=10\r\n",
    "compile_ms": 145,
    "run_ms": 39
  },
  "c4/2": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, cnt = 0;\n    scanf(\"%d\", &n);\n    for (int x = 2; x <= n; x++) {\n        int isPrime = 1;\n        for (int i = 2; i * i <= x; i++) {\n            if (x % i == 0) {\n                isPrime = 0;\n                break;\n            }\n        }\n        if (isPrime) {\n            printf(\"%d \", x);\n            cnt++;\n        }\n    }\n    printf(\"\\n共 %d 个素数\\n\", cnt);\n    return 0;\n}",
    "stdin": "30\n",
    "stdout": "2 3 5 7 11 13 17 19 23 29 \r\n共 10 个素数\r\n",
    "compile_ms": 160,
    "run_ms": 48
  },
  "c5/1": {
    "code": "#include <stdio.h>\n\nvoid tryChange(int x) {\n    x = 999;\n    printf(\"函数内部 x = %d\\n\", x);\n}\n\nint max2(int a, int b) {\n    return a > b ? a : b;\n}\n\nint main(void) {\n    int a = 10;\n    tryChange(a);\n    printf(\"回到 main 后 a 依然 = %d\\n\", a);\n    printf(\"max2(15, 28) = %d\\n\", max2(15, 28));\n    return 0;\n}",
    "stdin": "",
    "stdout": "函数内部 x = 999\r\n回到 main 后 a 依然 = 10\r\nmax2(15, 28) = 28\r\n",
    "compile_ms": 161,
    "run_ms": 34
  },
  "c5/2": {
    "code": "#include <stdio.h>\n\nint counter(void) {\n    static int x = 1;   // 试着删掉 static 再跑！\n    x += 2;\n    return x;\n}\n\nint fib(int n) {\n    if (n <= 2) return 1;\n    return fib(n - 1) + fib(n - 2);\n}\n\nint main(void) {\n    int c1 = counter();\n    int c2 = counter();\n    int c3 = counter();\n    printf(\"counter 三次: %d %d %d\\n\", c1, c2, c3);\n    printf(\"fib(7) = %d\\n\", fib(7));\n    return 0;\n}",
    "stdin": "",
    "stdout": "counter 三次: 3 5 7\r\nfib(7) = 13\r\n",
    "compile_ms": 132,
    "run_ms": 34
  },
  "c6/1": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, a[100];\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n\n    for (int i = 1; i < n; i++) {\n        int flag = 0;\n        for (int j = 0; j < n - i; j++) {\n            if (a[j] > a[j + 1]) {\n                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;\n                flag = 1;\n            }\n        }\n        if (flag == 0) {\n            printf(\"第 %d 轮无交换，提前结束！\\n\", i);\n            break;\n        }\n    }\n    for (int i = 0; i < n; i++) printf(\"%d%c\", a[i], i == n - 1 ? '\\n' : ' ');\n    return 0;\n}",
    "stdin": "5\n50 20 40 10 30\n",
    "stdout": "第 4 轮无交换，提前结束！\r\n10 20 30 40 50\r\n",
    "compile_ms": 143,
    "run_ms": 34
  },
  "c6/2": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n    for (int i = 0; i < 3; i++) {\n        for (int j = i + 1; j < 3; j++) {  // 试着改成 j = 0 再运行！\n            int t = a[i][j];\n            a[i][j] = a[j][i];\n            a[j][i] = t;\n        }\n    }\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 3; j++) printf(\"%d%c\", a[i][j], j == 2 ? '\\n' : ' ');\n    }\n    return 0;\n}",
    "stdin": "",
    "stdout": "1 4 7\r\n2 5 8\r\n3 6 9\r\n",
    "compile_ms": 136,
    "run_ms": 33
  },
  "c7/1": {
    "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s1[] = {'a', 'b', '\\0', 'c', 'd', '\\0'};\n    char s2[20];\n    strcpy(s2, \"XMU\");\n    printf(\"s1 输出: %s, strlen=%zu, sizeof=%zu\\n\", s1, strlen(s1), sizeof(s1));\n    printf(\"s2 = %s, strcmp(s2, \\\"XMU\\\") = %d\\n\", s2, strcmp(s2, \"XMU\"));\n    return 0;\n}",
    "stdin": "",
    "stdout": "s1 输出: ab, strlen=2, sizeof=6\r\ns2 = XMU, strcmp(s2, \"XMU\") = 0\r\n",
    "compile_ms": 133,
    "run_ms": 33
  },
  "c7/2": {
    "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char str[120];\n    fgets(str, sizeof(str), stdin);\n    // 去掉 fgets 末尾的换行符\n    size_t len = strlen(str);\n    if (len > 0 && str[len - 1] == '\\n') str[len - 1] = '\\0';\n\n    int num = 0;\n    if (str[0] != ' ' && str[0] != '\\0') num = 1;\n    for (int i = 0; str[i + 1] != '\\0'; i++) {\n        if (str[i] == ' ' && str[i + 1] != ' ') num++;\n    }\n    printf(\"单词数 = %d\\n\", num);\n    return 0;\n}",
    "stdin": "  hello   xmu  c   world  \n",
    "stdout": "单词数 = 4\r\n",
    "compile_ms": 136,
    "run_ms": 33
  },
  "c8/1": {
    "code": "#include <stdio.h>\n\nvoid swap(int *pa, int *pb) {\n    int t = *pa;\n    *pa = *pb;\n    *pb = t;\n}\n\nint main(void) {\n    int a = 10, b = 20;\n    swap(&a, &b);\n    printf(\"交换成功：a = %d, b = %d\\n\", a, b);\n    return 0;\n}",
    "stdin": "",
    "stdout": "交换成功：a = 20, b = 10\r\n",
    "compile_ms": 131,
    "run_ms": 34
  },
  "c8/2": {
    "code": "#include <stdio.h>\n\nint myStrlen(const char *s) {\n    const char *p = s;\n    while (*p != '\\0') p++;\n    return (int)(p - s);   // 同数组两指针相减 = 中间相隔的元素个数！\n}\n\nint main(void) {\n    int a[4] = {10, 20, 30, 40};\n    int *p = a;\n    int v = *p++;\n    printf(\"*p++ 取出 = %d, 现在 *p = %d\\n\", v, *p);\n    (*p)++;\n    printf(\"(*p)++ 后 a[1] = %d\\n\", a[1]);\n    printf(\"myStrlen(\\\"Xiamen\\\") = %d\\n\", myStrlen(\"Xiamen\"));\n    return 0;\n}",
    "stdin": "",
    "stdout": "*p++ 取出 = 10, 现在 *p = 20\r\n(*p)++ 后 a[1] = 21\r\nmyStrlen(\"Xiamen\") = 6\r\n",
    "compile_ms": 131,
    "run_ms": 33
  },
  "c9/1": {
    "code": "#include <stdio.h>\n\ntypedef struct {\n    char name[20];\n    int score;\n} Student;\n\nint main(void) {\n    int n;\n    Student a[50];\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) scanf(\"%s %d\", a[i].name, &a[i].score);\n    Student best = a[0];\n    for (int i = 1; i < n; i++) {\n        if (a[i].score > best.score) best = a[i]; // 同类型可直接整体赋值！\n    }\n    printf(\"最高分：%s %d\\n\", best.name, best.score);\n    return 0;\n}",
    "stdin": "3\nAlice 88\nBob 96\nCindy 91\n",
    "stdout": "最高分：Bob 96\r\n",
    "compile_ms": 136,
    "run_ms": 36
  },
  "c9/2": {
    "code": "#include <stdio.h>\n\nstruct S { char c; int i; double d; };\nunion U  { char c; int i; double d; };\n\nint main(void) {\n    printf(\"sizeof(struct S) = %zu, sizeof(union U) = %zu\\n\",\n           sizeof(struct S), sizeof(union U));\n    union { int a; float f; } u = {65};\n    printf(\"写入 int 65 后：u.a = %d\\n\", u.a);\n    u.f = 3.0f;\n    printf(\"写入 float 3.0 后：u.f = %.1f, 但 u.a 已变乱数 = %d\\n\", u.f, u.a);\n    return 0;\n}",
    "stdin": "",
    "stdout": "sizeof(struct S) = 16, sizeof(union U) = 8\r\n写入 int 65 后：u.a = 65\r\n写入 float 3.0 后：u.f = 3.0, 但 u.a 已变乱数 = 1077936128\r\n",
    "compile_ms": 131,
    "run_ms": 35
  },
  "c9/3": {
    "code": "#include <stdio.h>\n\nenum Color { RED, GREEN = 5, BLUE, YELLOW = 2, BLACK };\ntypedef char* PSTR;\n#define PSTR2 char*\n\nint main(void) {\n    printf(\"RED=%d BLUE=%d BLACK=%d\\n\", RED, BLUE, BLACK);\n    PSTR a, b;\n    PSTR2 c, d;   // 展开为 char* c, d; → 只有 c 是指针，d 是 char！\n    printf(\"typedef: sizeof(a)=%zu, sizeof(b)=%zu\\n\", sizeof(a), sizeof(b));\n    printf(\"#define: sizeof(c)=%zu, sizeof(d)=%zu  <-- 看这里！\\n\", sizeof(c), sizeof(d));\n    return 0;\n}",
    "stdin": "",
    "stdout": "RED=0 BLUE=6 BLACK=3\r\ntypedef: sizeof(a)=8, sizeof(b)=8\r\n#define: sizeof(c)=8, sizeof(d)=1  <-- 看这里！\r\n",
    "compile_ms": 130,
    "run_ms": 34
  },
  "c10/1": {
    "code": "#include <stdio.h>\n\n#define BAD_MULT(a, b) a * b\n#define GOOD_MULT(a, b) ((a) * (b))\n\nint main(void) {\n    printf(\"BAD_MULT(1+2, 3+4)  = %d  (展开为 1+2*3+4)\\n\", BAD_MULT(1+2, 3+4));\n    printf(\"GOOD_MULT(1+2, 3+4) = %d  (展开为 ((1+2)*(3+4)))\\n\", GOOD_MULT(1+2, 3+4));\n    return 0;\n}",
    "stdin": "",
    "stdout": "BAD_MULT(1+2, 3+4)  = 11  (展开为 1+2*3+4)\r\nGOOD_MULT(1+2, 3+4) = 21  (展开为 ((1+2)*(3+4)))\r\n",
    "compile_ms": 129,
    "run_ms": 33
  },
  "c10/2": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen(\"demo_test.txt\", \"w\");\n    if (fp == NULL) return 1;\n    fprintf(fp, \"10 20 30\\n\");\n    fclose(fp);\n\n    fp = fopen(\"demo_test.txt\", \"r\");\n    if (fp == NULL) return 1;\n    int x, sum = 0;\n    while (fscanf(fp, \"%d\", &x) != EOF) sum += x;\n    fclose(fp);\n    printf(\"从文件读回求和 = %d\\n\", sum);\n    return 0;\n}",
    "stdin": "",
    "stdout": "从文件读回求和 = 60\r\n",
    "compile_ms": 140,
    "run_ms": 39
  },
  "c10/3": {
    "code": "#include <stdio.h>\n\nint main(void) {\n    // 1. 字符数字计数桶\n    char s[] = \"a2026b6\";\n    int cnt[10] = {0};\n    for (int k = 0; s[k] != '\\0'; k++)\n        if (s[k] >= '0' && s[k] <= '9') cnt[s[k] - '0']++;\n    printf(\"数字6出现 %d 次\\n\", cnt[6]);\n\n    // 2. 数组原地倒置\n    int a[5] = {1, 2, 3, 4, 5}, n = 5;\n    for (int i = 0; i < n / 2; i++) {\n        int t = a[i]; a[i] = a[n - 1 - i]; a[n - 1 - i] = t;\n    }\n    printf(\"倒置后首尾：%d ... %d\\n\", a[0], a[n - 1]);\n    return 0;\n}",
    "stdin": "",
    "stdout": "数字6出现 2 次\r\n倒置后首尾：5 ... 1\r\n",
    "compile_ms": 128,
    "run_ms": 32
  }
};
