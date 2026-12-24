import type { ModuleDefinition } from '../types/study';

export const clo4Data: ModuleDefinition = {
  id: 'clo-4',
  code: 'CLO 4',
  weekBadge: 'Week 11–14',
  boardTitle: 'CLO 4 Board',
  title: 'CLO 4 (Week 11–14): Non-Homogen, Peubah Variabel & Teorema Master',
  shortDescription:
    'Relasi Rekurensi Linier Non-Homogen (Teorema 3 & derajat polinomial), Transformasi Domain / Peubah Variabel (n = b^k), serta Teorema Master — dilengkapi simulasi soal UAS 2023–2026.',
  tags: ['Non-Homogen Teorema 3', 'Peubah Variabel', 'Teorema Master', 'Simulasi UAS'],
  slideReference: 'Week 11–14 • [AKA] 03b (Slide 31–42) & Referensi UAS 2023–2026',
  sections: [
    {
      id: 'clo4-non-homogen-teorema3',
      number: '01',
      title: 'Relasi Rekurensi Linier Non-Homogen & Teorema 3',
      subtitle: 'Menentukan persamaan karakteristik gabungan dari f(n) = bⁿ · p(n) (Slide 31–34)',
      intro:
        'Relasi rekurensi linier dikatakan **non-homogen** apabila ruas kanannya bukan nol: $a_0 t_n + a_1 t_{n-1} + \\dots + a_k t_{n-k} = f(n)$, di mana $f(n)$ dapat ditulis dalam bentuk $b^n p(n)$ untuk suatu konstanta $b$ dan polinomial $p(n)$ berderajat $d$.',
      keyFormulaLatex:
        'a_0 t_n + \\dots + a_k t_{n-k} = b^n p(n) \\;\\Longrightarrow\\; \\bigl(a_0 r^k + a_1 r^{k-1} + \\dots + a_k r^0\\bigr)(r - b)^{d+1} = 0',
      keyFormulaCaption: 'Teorema 3 — d adalah derajat polinomial p(n) (Slide 32)',
      bulletPoints: [
        {
          title: 'Tabel Derajat Polinomial $p(n)$ (Slide 33)',
          description:
            'Derajat $d$ adalah pangkat tertinggi $n$ pada $p(n)$: $p(n) = 3n^2 + 4n - 2 \\implies d = 2$; $p(n) = 5n + 7 \\implies d = 1$; $p(n) = 8$ (konstanta) $\\implies d = 0$.',
        },
        {
          title: 'Contoh Identifikasi $k, b, p(n)$ dari Slide 34',
          description:
            '• $t_n - 3t_{n-1} = 4^n \\implies k = 1, b = 4, p(n) = 1 \\; (d=0) \\implies (r-3)(r-4) = 0$.\n• $t_n - 3t_{n-2} = 4^n(8n+7) \\implies k = 2, b = 4, d = 1 \\implies (r^2-3)(r-4)^2 = 0$.\n• $t_n - 3t_{n-1} = 5n + 7 \\implies k = 1, b = 1, d = 1 \\implies (r-3)(r-1)^2 = 0$.',
        },
        {
          title: 'Aturan Nilai Awal Tambahan (Wajib Diperhatikan di UAS!)',
          description:
            'Jika solusi umum memiliki $m$ buah suku/konstanta ($c_1, \\dots, c_m$), kita membutuhkan **$m$ buah nilai awal**. Hitung $t_1, t_2, \\dots$ langsung dari persamaan rekurensi aslinya!',
        },
      ],
    },
    {
      id: 'clo4-contoh-non-homogen',
      number: '02',
      title: 'Contoh Lengkap Non-Homogen (Slide 35–37)',
      subtitle: 'Kasus gabungan Teorema 1, 2, dan 3 dengan 3 konstanta (c₁, c₂, c₃)',
      examples: [
        {
          title: 'Contoh Slide 35–37: tₙ - 3tₙ₋₁ = 4ⁿ(2n + 1)',
          badge: 'Slide 35–37',
          recurrenceLatex: 't_n - 3t_{n-1} = 4^n(2n + 1) \\quad (n > 1), \\qquad t_0 = 0, \\; t_1 = 12',
          methods: [
            {
              title: '6 Langkah Penyelesaian Lengkap Sesuai Slide',
              steps: [
                {
                  label: '1. Persamaan karakteristik (k = 1, b = 4, d = 1)',
                  math: '(r - 3)(r - 4)^{1+1} = (r - 3)(r - 4)^2 = 0',
                },
                {
                  label: '2. Cari akar-akar',
                  note: 'Diperoleh $r_1 = 3$ dan akar ganda $r_2 = r_3 = 4$ (multiplisitas 2).',
                },
                {
                  label: '3. Solusi umum (Teorema 1 + Teorema 2)',
                  math: 't_n = c_1 \\cdot 3^n + c_2 \\cdot 4^n + c_3 \\cdot n \\cdot 4^n',
                },
                {
                  label: '4. Cari nilai awal tambahan t₂ (karena ada 3 konstanta)',
                  math: 't_2 - 3t_1 = 4^2(2\\cdot 2 + 1) \\implies t_2 = 3(12) + 16(5) = 116',
                },
                {
                  label: '5. Selesaikan SPLTV untuk c₁, c₂, c₃',
                  math: '\\begin{aligned} n=0 &: \\; 0 = c_1 + c_2 \\\\ n=1 &: \\; 12 = 3c_1 + 4c_2 + 4c_3 \\\\ n=2 &: \\; 116 = 9c_1 + 16c_2 + 32c_3 \\end{aligned} \\implies c_1 = 20, \\; c_2 = -20, \\; c_3 = 8',
                },
                {
                  label: '6. Substitusi ke solusi umum',
                  math: 't_n = 20 \\cdot 3^n - 20 \\cdot 4^n + 8n \\cdot 4^n',
                },
              ],
            },
          ],
          conclusionLatex: 't_n = 20\\cdot 3^n - 20\\cdot 4^n + 8n\\cdot 4^n \\in \\Theta(n \\cdot 4^n)',
        },
      ],
    },
    {
      id: 'clo4-peubah-variabel',
      number: '03',
      title: 'Teknik Peubah Variabel (Transformasi Domain)',
      subtitle: 'Mengubah T(n/b) menjadi relasi linier tₖ dengan substitusi n = b^k (Slide 39–41)',
      intro:
        'Relasi *divide-and-conquer* seperti $T(n) = T(n/2) + 1$ atau $T(n) = 9T(n/3) + n$ memiliki indeks pembagian, bukan pengurangan. Teknik **Peubah Variabel (Transformasi Domain)** mengganti $n = b^k \\iff k = \\log_b n$ dan mendefinisikan $t_k = T(b^k)$ sehingga berubah menjadi relasi rekurensi linier yang dapat diselesaikan dengan Persamaan Karakteristik!',
      diagramId: 'non-homogen-change-var',
      examples: [
        {
          title: 'Contoh Lengkap Slide 39–41: T(n) = T(n/2) + 1',
          badge: 'Slide 39–41',
          recurrenceLatex: 'T(n) = T\\!\\left(\\frac{n}{2}\\right) + 1 \\quad (n > 1, \\; n = 2^k), \\qquad T(1) = 1',
          methods: [
            {
              title: 'Langkah Transformasi Domain Sesuai Slide',
              steps: [
                { label: '1. Tentukan k dari n & substitusi 2^k', math: 'n = 2^k \\implies k = \\log_2 n, \\qquad T(2^k) = T(2^{k-1}) + 1' },
                { label: '2. Bentuk relasi linier tₖ = T(2^k)', math: 't_k = t_{k-1} + 1 \\iff t_k - t_{k-1} = 1' },
                { label: '3. Persamaan karakteristik & solusi umum', math: '(r - 1)(r - 1) = 0 \\implies t_k = c_1 \\cdot 1^k + c_2 \\cdot k \\cdot 1^k = c_1 + c_2 k' },
                { label: '4. Kembalikan ke domain n (T(2^k) = T(n), k = log₂ n)', math: 'T(n) = c_1 + c_2 \\log_2 n' },
                {
                  label: '5. Cari konstanta dari T(1) = 1 dan T(2) = T(1) + 1 = 2',
                  math: '\\begin{aligned} n=1 &: \\; 1 = c_1 + c_2 \\log_2 1 \\implies c_1 = 1 \\\\ n=2 &: \\; 2 = c_1 + c_2 \\log_2 2 \\implies c_2 = 1 \\end{aligned}',
                },
              ],
            },
          ],
          conclusionLatex: 'T(n) = 1 + \\log_2 n \\in \\Theta(\\log n)',
        },
      ],
      callout: {
        title: 'Identitas Logaritma Sakti Saat Substitusi Balik (Sering Keluar di UAS!)',
        body: 'Saat mengembalikan $a^k$ dengan $k = \\log_b n$, gunakan sifat pertukaran pangkat logaritma agar langsung terlihat order of growth polinomialnya:',
        mathLatex: 'a^{\\log_b n} = n^{\\log_b a} \\qquad \\text{Contoh: } 9^{\\log_3 n} = n^{\\log_3 9} = n^2',
      },
    },
    {
      id: 'clo4-master-theorem',
      number: '04',
      title: 'Teorema Master (Master Theorem)',
      subtitle: 'Cara cepat menentukan kelas kompleksitas divide-and-conquer (Langganan Soal UAS!)',
      intro:
        'Di UAS TA 2024/2025 dan TA 2025/2026, **Teorema Master** selalu muncul untuk menentukan (atau memverifikasi) kelas kompleksitas relasi berbentuk $T(n) = aT(n/b) + f(n)$ dengan $a \\ge 1$, $b > 1$, dan $f(n) \\in \\Theta(n^d)$ untuk $d \\ge 0$.',
      keyFormulaLatex:
        'T(n) = aT\\!\\left(\\frac{n}{b}\\right) + f(n), \\; f(n) \\in \\Theta(n^d) \\implies T(n) \\in \\begin{cases} \\Theta(n^d), & \\text{jika } a < b^d \\\\ \\Theta(n^d \\log n), & \\text{jika } a = b^d \\\\ \\Theta(n^{\\log_b a}), & \\text{jika } a > b^d \\end{cases}',
      keyFormulaCaption: 'Teorema Master — Cukup identifikasi a, b, d lalu bandingkan a dengan b^d!',
      diagramId: 'master-theorem-cases',
    },
  ],
  questions: [
    {
      id: 'clo4-q1',
      number: 1,
      title: 'Analisis Algoritma RandomPoin — Non-Homogen',
      sourceTag: 'UAS Ganjil 2025/2026 • Soal 4 (20 poin)',
      typeLabel: 'Analisis UAS',
      difficulty: 'Menengah',
      prompt:
        'Soal asli UAS AKA TA 2025/2026! Diketahui algoritma `RandomPoin(n)` berikut. Jika operasi dasar adalah **operasi penjumlahan dan perkalian** (`+` dan `*`), tentukan relasi rekurensi lalu hitung $T(n)$ dan Big-Theta menggunakan **persamaan karakteristik non-homogen**!',
      pseudocode: `function RandomPoin (input n: integer) -> integer
  totalResult: integer {kamus}
  if n == 0 then
    return 1
  else
    totalResult = 0
    totalResult = totalResult + 2 * RandomPoin(n-1)
    totalResult = totalResult + 3 * RandomPoin(n-1)
    return totalResult`,
      fields: [
        {
          id: 'baseCase',
          stepTag: 'Poin a1',
          rubricPoints: 2,
          label: 'Kondisi Basis T(0)',
          placeholder: 'Contoh: T(0) = 0',
          evaluator: 'base-case',
          expected: ['T(0) = 0', '0'],
          idealLatex: 'T(0) = 0',
        },
        {
          id: 'recurrence',
          stepTag: 'Poin a2',
          rubricPoints: 3,
          label: 'Relasi Rekurensi (n > 0)',
          placeholder: 'Contoh: T(n) = 2T(n-1) + 4',
          helperText: 'Hitung jumlah total operasi (+) dan (*) pada dua baris totalResult.',
          evaluator: 'recurrence',
          expected: ['T(n) = 2T(n-1) + 4'],
          idealLatex: 'T(n) = 2T(n - 1) + 4',
          hint: 'Ada 2 panggilan RandomPoin(n-1), serta 2 penjumlahan (+) dan 2 perkalian (*) = +4 operasi dasar.',
        },
        {
          id: 'charEq',
          stepTag: 'Poin b1',
          rubricPoints: 4,
          label: 'Persamaan Karakteristik Gabungan',
          placeholder: 'Contoh: (r - 2)(r - 1) = 0',
          evaluator: 'characteristic-eq',
          expected: ['(r - 2)(r - 1) = 0', 'r^2 - 3r + 2 = 0'],
          idealLatex: '(r - 2)(r - 1) = 0',
        },
        {
          id: 'constants',
          stepTag: 'Poin b2',
          rubricPoints: 4,
          label: 'Konstanta (c₁, c₂) dari T(0) = 0 dan T(1) = 4',
          placeholder: 'Contoh: 4, -4',
          evaluator: 'constant-pair',
          expected: ['4, -4'],
          idealLatex: 'c_1 = 4, \\quad c_2 = -4',
          hint: 'c1 + c2 = 0 dan 2c1 + c2 = 4 → c1 = 4, c2 = -4.',
        },
        {
          id: 'closedForm',
          stepTag: 'Poin b3',
          rubricPoints: 4,
          label: 'Solusi Khusus T(n)',
          placeholder: 'Contoh: 4*2^n - 4',
          evaluator: 'algebra-n',
          expected: ['4*2^n - 4', '2^(n+2) - 4'],
          verifyExpr: '4 * 2^n - 4',
          verifyDomain: [0, 1, 2, 3, 4, 5],
          idealLatex: 'T(n) = 4 \\cdot 2^n - 4',
        },
        {
          id: 'bigO',
          stepTag: 'Poin b4',
          rubricPoints: 3,
          label: 'Kelas Kompleksitas (Big-Theta)',
          placeholder: 'Contoh: Theta(2^n)',
          evaluator: 'big-o',
          expected: ['Theta(2^n)', 'O(2^n)'],
          idealLatex: '\\Theta(2^n)',
        },
      ],
      solutionSteps: [
        {
          title: 'a) Relasi Rekurensi',
          explanation: 'Terdapat 2 panggilan `RandomPoin(n-1)`, 2 operasi `+`, dan 2 operasi `*` (total 4 operasi dasar):',
          mathLatex: 'T(n) = 2T(n - 1) + 4, \\qquad T(0) = 0',
        },
        {
          title: 'b) Karakteristik Non-Homogen (b = 1, d = 0)',
          mathLatex: 'T(n) - 2T(n-1) = 4 \\implies (r - 2)(r - 1) = 0 \\implies r_1 = 2, \\; r_2 = 1',
        },
        {
          title: 'Cari c₁, c₂ dari T(0) = 0 dan T(1) = 2(0) + 4 = 4',
          mathLatex:
            '\\begin{aligned} c_1 + c_2 &= 0 \\\\ 2c_1 + c_2 &= 4 \\end{aligned} \\implies c_1 = 4, \\; c_2 = -4 \\implies T(n) = 4 \\cdot 2^n - 4 \\in \\Theta(2^n)',
        },
      ],
      finalSummaryLatex: 'T(n) = 4 \\cdot 2^n - 4 \\in \\Theta(2^n)',
    },
    {
      id: 'clo4-q2',
      number: 2,
      title: 'Analisis Algoritma apacoba — Non-Homogen Akar Ganda',
      sourceTag: 'UAS Ganjil 2024/2025 • Soal 2 (20 poin)',
      typeLabel: 'Analisis UAS',
      difficulty: 'Dasar',
      prompt:
        'Soal asli UAS AKA TA 2024/2025! Analisis algoritma `apacoba(A[0..n-1])` berikut dan selesaikan relasi rekurensinya menggunakan **persamaan karakteristik**!',
      pseudocode: `function apacoba( A[0..n-1]: array of real ) -> real
dictionary
  temp : real
algorithm
  if n == 1 then
    return A[0]
  else
    temp = apacoba( A[0..n-2] )
    if temp > A[n-1]
      return temp
    else
      return A[n-1]`,
      fields: [
        {
          id: 'task',
          stepTag: 'Poin a',
          rubricPoints: 4,
          label: 'Apa yang dilakukan oleh algoritma apacoba?',
          placeholder: 'Contoh: mencari nilai maksimum dari array A',
          evaluator: 'concept',
          expected: ['maksimum', 'terbesar', 'max', 'paling besar', 'nilai maksimum', 'nilai terbesar'],
          idealLatex: '\\text{Mencari nilai maksimum dari array } A \\text{ berukuran } n',
        },
        {
          id: 'basicOp',
          stepTag: 'Poin b',
          rubricPoints: 3,
          label: 'Operasi Dasar Algoritma',
          placeholder: 'Contoh: perbandingan (temp > A[n-1])',
          evaluator: 'concept',
          expected: ['perbandingan', 'banding', 'compare', 'comparison', '>'],
          idealLatex: '\\text{Operasi perbandingan } (\\texttt{temp > A[n-1]})',
        },
        {
          id: 'recurrence',
          stepTag: 'Poin c',
          rubricPoints: 4,
          label: 'Relasi Rekurensi (dengan T(1) = 0)',
          placeholder: 'Contoh: T(n) = T(n-1) + 1',
          evaluator: 'recurrence',
          expected: ['T(n) = T(n-1) + 1'],
          idealLatex: 'T(n) = T(n - 1) + 1, \\quad T(1) = 0',
        },
        {
          id: 'charEq',
          stepTag: 'Poin d1',
          rubricPoints: 3,
          label: 'Persamaan Karakteristik Non-Homogen',
          placeholder: 'Contoh: (r - 1)^2 = 0 atau r^2 - 2r + 1 = 0',
          evaluator: 'characteristic-eq',
          expected: ['(r - 1)^2 = 0', 'r^2 - 2r + 1 = 0'],
          idealLatex: '(r - 1)(r - 1) = (r - 1)^2 = 0',
          hint: 't_n - t_{n-1} = 1 memiliki akar homogen 1 dan b = 1, d = 0 → (r - 1)^2 = 0.',
        },
        {
          id: 'closedForm',
          stepTag: 'Poin d2',
          rubricPoints: 4,
          label: 'Solusi Khusus T(n)',
          placeholder: 'Contoh: n - 1',
          evaluator: 'algebra-n',
          expected: ['n - 1'],
          verifyExpr: 'n - 1',
          verifyDomain: [1, 2, 3, 4, 5],
          idealLatex: 'T(n) = n - 1',
        },
        {
          id: 'bigO',
          stepTag: 'Poin d3',
          rubricPoints: 2,
          label: 'Kelas Kompleksitas (Big-Theta)',
          placeholder: 'Contoh: Theta(n)',
          evaluator: 'big-o',
          expected: ['Theta(n)', 'O(n)'],
          idealLatex: '\\Theta(n)',
        },
      ],
      solutionSteps: [
        {
          title: 'a–c) Task, Operasi Dasar & Relasi Rekurensi',
          explanation: 'Algoritma mencari **nilai maksimum** pada array $A[0..n-1]$ dengan operasi dasar perbandingan (`temp > A[n-1]`): $T(n) = T(n-1) + 1$, $T(1) = 0$.',
        },
        {
          title: 'd) Persamaan Karakteristik & Akar Ganda',
          mathLatex: 't_n - t_{n-1} = 1 \\implies (r - 1)(r - 1) = 0 \\implies r_1 = r_2 = 1 \\implies t_n = c_1 + c_2 n',
        },
        {
          title: 'Cari Konstanta dari T(1) = 0 dan T(2) = 1',
          mathLatex: 'c_1 + c_2 = 0, \\quad c_1 + 2c_2 = 1 \\implies c_2 = 1, \\; c_1 = -1 \\implies T(n) = n - 1 \\in \\Theta(n)',
        },
      ],
      finalSummaryLatex: 'T(n) = n - 1 \\in \\Theta(n)',
    },
    {
      id: 'clo4-q3',
      number: 3,
      title: 'Analisis Algoritma Coba — Non-Homogen Eksponensial',
      sourceTag: 'UAS Ganjil 2024/2025 • Soal 3 (20 poin)',
      typeLabel: 'Analisis UAS',
      difficulty: 'Menengah',
      prompt:
        'Soal asli UAS AKA TA 2024/2025! Perhatikan fungsi rekursif `Coba(n)` berikut. Tentukan operasi dasar, relasi rekurensi, dan hitung $T(n)$ menggunakan **persamaan karakteristik**!',
      pseudocode: `function Coba (n: integer) -> integer
  if (n < 1) then
    return 1
  else
    return Coba(n-1) * Coba(n-1) * Coba(n-1)`,
      fields: [
        {
          id: 'basicOp',
          stepTag: 'Poin a',
          rubricPoints: 4,
          label: 'Operasi Dasar Algoritma',
          placeholder: 'Contoh: perkalian',
          evaluator: 'concept',
          expected: ['perkalian', '*', 'kali', 'multiplication'],
          idealLatex: '\\text{Perkalian } (*)',
        },
        {
          id: 'recurrence',
          stepTag: 'Poin b',
          rubricPoints: 6,
          label: 'Relasi Rekurensi (dengan T(0) = 0)',
          placeholder: 'Contoh: T(n) = 3T(n-1) + 2',
          evaluator: 'recurrence',
          expected: ['T(n) = 3T(n-1) + 2'],
          idealLatex: 'T(n) = 3T(n - 1) + 2, \\quad T(0) = 0',
          hint: 'Coba(n-1) dipanggil 3 kali, dihubungkan oleh 2 buah operator perkalian (*).',
        },
        {
          id: 'charEq',
          stepTag: 'Poin c1',
          rubricPoints: 3,
          label: 'Persamaan Karakteristik Gabungan',
          placeholder: 'Contoh: (r - 3)(r - 1) = 0',
          evaluator: 'characteristic-eq',
          expected: ['(r - 3)(r - 1) = 0', 'r^2 - 4r + 3 = 0'],
          idealLatex: '(r - 3)(r - 1) = 0',
        },
        {
          id: 'closedForm',
          stepTag: 'Poin c2',
          rubricPoints: 5,
          label: 'Solusi Khusus T(n)',
          placeholder: 'Contoh: 3^n - 1',
          evaluator: 'algebra-n',
          expected: ['3^n - 1'],
          verifyExpr: '3^n - 1',
          verifyDomain: [0, 1, 2, 3, 4, 5],
          idealLatex: 'T(n) = 3^n - 1',
        },
        {
          id: 'bigO',
          stepTag: 'Poin c3',
          rubricPoints: 2,
          label: 'Kelas Kompleksitas (Big-Theta)',
          placeholder: 'Contoh: Theta(3^n)',
          evaluator: 'big-o',
          expected: ['Theta(3^n)', 'O(3^n)'],
          idealLatex: '\\Theta(3^n)',
        },
      ],
      solutionSteps: [
        {
          title: 'a & b) Operasi Dasar & Relasi Rekurensi',
          mathLatex: 'T(n) = 3T(n - 1) + 2, \\qquad T(0) = 0',
        },
        {
          title: 'c) Persamaan Karakteristik & Solusi Khusus',
          mathLatex:
            '\\begin{aligned} t_n - 3t_{n-1} &= 2 \\implies (r - 3)(r - 1) = 0 \\implies t_n = c_1 3^n + c_2 \\\\ t_0 = 0, \\; t_1 = 2 &\\implies c_1 + c_2 = 0, \\; 3c_1 + c_2 = 2 \\implies c_1 = 1, \\; c_2 = -1 \\\\ t_n &= 3^n - 1 \\in \\Theta(3^n) \\end{aligned}',
        },
      ],
      finalSummaryLatex: 'T(n) = 3^n - 1 \\in \\Theta(3^n)',
    },
    {
      id: 'clo4-q4',
      number: 4,
      title: 'Non-Homogen Akar Berimpit — T(n) = T(n-1) + 2T(n-2) + 2ⁿ',
      sourceTag: 'UAS CLO-3 TA 2023/2024 • Soal 3-2 (50 poin)',
      typeLabel: 'Analisis UAS',
      difficulty: 'Lanjutan',
      prompt:
        'Soal UAS CLO-3 TA 2023/2024! Selesaikan relasi rekurensi linier non-homogen orde-2 berikut (perhatikan bahwa akar dari $2^n$ **berimpit** dengan akar homogen!) untuk menentukan solusi khusus dan Big-Theta-nya.',
      recurrenceLatex: 'T(n) = T(n - 1) + 2T(n - 2) + 2^n \\quad (n > 1), \\qquad T(0) = 0, \\; T(1) = 2',
      fields: [
        {
          id: 'charEq',
          stepTag: 'Tahap 1',
          rubricPoints: 10,
          label: 'Persamaan Karakteristik Gabungan',
          placeholder: 'Contoh: (r - 2)^2(r + 1) = 0',
          evaluator: 'characteristic-eq',
          expected: ['(r - 2)^2 * (r + 1) = 0', '(r^2 - r - 2)(r - 2) = 0'],
          idealLatex: '(r^2 - r - 2)(r - 2) = (r - 2)^2(r + 1) = 0',
          hint: 'Homogen: r^2 - r - 2 = (r-2)(r+1). Non-homogen 2^n (b=2, d=0) menambah faktor (r - 2).',
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          rubricPoints: 10,
          label: 'Ketiga Akar Karakteristik (r₁, r₂, r₃)',
          placeholder: 'Contoh: 2, 2, -1',
          evaluator: 'roots',
          expected: ['2, 2, -1'],
          idealLatex: 'r_1 = 2, \\; r_2 = 2 \\; (\\text{ganda}), \\; r_3 = -1',
        },
        {
          id: 't2val',
          stepTag: 'Tahap 3',
          rubricPoints: 5,
          label: 'Nilai Awal Tambahan T(2)',
          placeholder: 'Contoh: 6',
          evaluator: 'number',
          expected: ['6'],
          idealLatex: 'T(2) = T(1) + 2T(0) + 2^2 = 2 + 0 + 4 = 6',
        },
        {
          id: 'constants',
          stepTag: 'Tahap 4',
          rubricPoints: 10,
          label: 'Konstanta (c₁, c₂, c₃) untuk 2ⁿ, (-1)ⁿ, n·2ⁿ',
          placeholder: 'Contoh: 2/9, -2/9, 2/3',
          helperText: 'Hati-hati: saat n = 1, suku c₃·n·2ⁿ bernilai c₃·1·2¹ = 2c₃.',
          evaluator: 'constant-pair',
          expected: ['2/9, -2/9, 2/3'],
          idealLatex: 'c_1 = \\frac{2}{9}, \\quad c_2 = -\\frac{2}{9}, \\quad c_3 = \\frac{2}{3}',
          hint: 'n=0: c1+c2=0; n=1: 2c1-c2+2c3=2; n=2: 4c1+c2+8c3=6 → 6c3=4 → c3=2/3, c1=2/9, c2=-2/9.',
        },
        {
          id: 'closedForm',
          stepTag: 'Tahap 5',
          rubricPoints: 10,
          label: 'Solusi Khusus T(n)',
          placeholder: 'Contoh: (2/9)*2^n - (2/9)*(-1)^n + (2/3)*n*2^n',
          evaluator: 'algebra-n',
          expected: ['(2/9)*2^n - (2/9)*(-1)^n + (2/3)*n*2^n'],
          verifyExpr: '(2/9)*2^n - (2/9)*(-1)^n + (2/3)*n*2^n',
          verifyDomain: [0, 1, 2, 3, 4],
          idealLatex: 'T(n) = \\frac{2}{9}\\cdot 2^n - \\frac{2}{9}(-1)^n + \\frac{2}{3}n\\cdot 2^n',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 6',
          rubricPoints: 5,
          label: 'Kelas Kompleksitas (Big-Theta)',
          placeholder: 'Contoh: Theta(n * 2^n)',
          evaluator: 'big-o',
          expected: ['Theta(n*2^n)', 'O(n 2^n)'],
          idealLatex: '\\Theta(n \\cdot 2^n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Bentuk Non-Homogen & Karakteristik Gabungan',
          mathLatex: 't_n - t_{n-1} - 2t_{n-2} = 2^n \\implies (r^2 - r - 2)(r - 2) = (r - 2)^2(r + 1) = 0',
        },
        {
          title: '2. Solusi Umum & Nilai Awal Tambahan T(2)',
          mathLatex: 't_n = c_1 2^n + c_2(-1)^n + c_3 n 2^n, \\qquad T(2) = T(1) + 2T(0) + 2^2 = 2 + 0 + 4 = 6',
        },
        {
          title: '3. SPLTV Eksak (Terverifikasi untuk n = 0, 1, 2, 3, ...)',
          mathLatex:
            '\\begin{aligned} n=0 &: \\; c_1 + c_2 = 0 \\implies c_2 = -c_1 \\\\ n=1 &: \\; 2c_1 - c_2 + 2c_3 = 2 \\implies 3c_1 + 2c_3 = 2 \\\\ n=2 &: \\; 4c_1 + c_2 + 8c_3 = 6 \\implies 3c_1 + 8c_3 = 6 \\end{aligned}',
          explanation: 'Eliminasi menghasilkan $6c_3 = 4 \\implies c_3 = \\frac{2}{3}$, lalu $3c_1 = \\frac{2}{3} \\implies c_1 = \\frac{2}{9}$ dan $c_2 = -\\frac{2}{9}$.',
        },
        {
          title: '4. Solusi Khusus & Cek Cepat',
          explanation: 'Cek $n=2$: $\\frac{2}{9}(4) - \\frac{2}{9}(1) + \\frac{2}{3}(2)(4) = \\frac{6}{9} + \\frac{16}{3} = 6$ (tepat!).',
          mathLatex: 'T(n) = \\frac{2}{9}\\cdot 2^n - \\frac{2}{9}(-1)^n + \\frac{2}{3}n\\cdot 2^n \\in \\Theta(n \\cdot 2^n)',
        },
      ],
      finalSummaryLatex: 'T(n) = \\frac{2}{9}\\cdot 2^n - \\frac{2}{9}(-1)^n + \\frac{2}{3}n\\cdot 2^n \\in \\Theta(n\\cdot 2^n)',
    },
    {
      id: 'clo4-q5',
      number: 5,
      title: 'Non-Homogen Orde-2 — tₙ = 5tₙ₋₁ - 6tₙ₋₂ + 5ⁿ',
      sourceTag: 'Latihan 5 No. 1 • Slide 38',
      typeLabel: 'Guided Solver',
      difficulty: 'Lanjutan',
      prompt:
        'Latihan 5 No. 1 dari Slide 03b! Selesaikan relasi rekurensi linier non-homogen orde-2 berikut menggunakan Teorema 3.',
      recurrenceLatex: 't_n = 5t_{n-1} - 6t_{n-2} + 5^n \\quad (n > 1), \\qquad t_0 = 0, \\; t_1 = 1',
      fields: [
        {
          id: 'charEq',
          stepTag: 'Tahap 1',
          label: 'Persamaan Karakteristik Gabungan',
          placeholder: 'Contoh: (r - 2)(r - 3)(r - 5) = 0',
          evaluator: 'characteristic-eq',
          expected: ['(r - 2)(r - 3)(r - 5) = 0', '(r^2 - 5r + 6)(r - 5) = 0'],
          idealLatex: '(r^2 - 5r + 6)(r - 5) = (r - 2)(r - 3)(r - 5) = 0',
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          label: 'Ketiga Akar Karakteristik',
          placeholder: 'Contoh: 2, 3, 5',
          evaluator: 'roots',
          expected: ['2, 3, 5'],
          idealLatex: 'r_1 = 2, \\; r_2 = 3, \\; r_3 = 5',
        },
        {
          id: 't2val',
          stepTag: 'Tahap 3',
          label: 'Nilai Awal Tambahan t₂',
          placeholder: 'Contoh: 30',
          evaluator: 'number',
          expected: ['30'],
          idealLatex: 't_2 = 5(1) - 6(0) + 5^2 = 30',
        },
        {
          id: 'closedForm',
          stepTag: 'Tahap 4',
          label: 'Solusi Khusus tₙ',
          placeholder: 'Contoh: (22/3)*2^n - (23/2)*3^n + (25/6)*5^n',
          evaluator: 'algebra-n',
          expected: ['(22/3)*2^n - (23/2)*3^n + (25/6)*5^n'],
          verifyExpr: '(22/3)*2^n - (23/2)*3^n + (25/6)*5^n',
          verifyDomain: [0, 1, 2, 3, 4],
          idealLatex: 't_n = \\frac{22}{3}\\cdot 2^n - \\frac{23}{2}\\cdot 3^n + \\frac{25}{6}\\cdot 5^n',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 5',
          label: 'Kelas Kompleksitas',
          placeholder: 'Contoh: Theta(5^n)',
          evaluator: 'big-o',
          expected: ['Theta(5^n)', 'O(5^n)'],
          idealLatex: '\\Theta(5^n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Persamaan Karakteristik Gabungan',
          mathLatex: 't_n - 5t_{n-1} + 6t_{n-2} = 5^n \\implies (r^2 - 5r + 6)(r - 5) = (r - 2)(r - 3)(r - 5) = 0',
        },
        {
          title: '2. Hitung t₂ & Selesaikan SPLTV',
          mathLatex:
            '\\begin{aligned} t_2 &= 5(1) - 6(0) + 25 = 30 \\\\ c_1 + c_2 + c_3 &= 0 \\\\ 2c_1 + 3c_2 + 5c_3 &= 1 \\\\ 4c_1 + 9c_2 + 25c_3 &= 30 \\end{aligned} \\implies c_1 = \\frac{22}{3}, \\; c_2 = -\\frac{23}{2}, \\; c_3 = \\frac{25}{6}',
        },
        {
          title: '3. Solusi Khusus',
          mathLatex: 't_n = \\frac{22}{3}\\cdot 2^n - \\frac{23}{2}\\cdot 3^n + \\frac{25}{6}\\cdot 5^n \\in \\Theta(5^n)',
        },
      ],
      finalSummaryLatex: 't_n = \\frac{22}{3}\\cdot 2^n - \\frac{23}{2}\\cdot 3^n + \\frac{25}{6}\\cdot 5^n \\in \\Theta(5^n)',
    },
    {
      id: 'clo4-q6',
      number: 6,
      title: 'Algoritma SortGrades (Merge Sort) — Transformasi Domain',
      sourceTag: 'UAS Ganjil 2025/2026 • Soal 5 (25 poin)',
      typeLabel: 'Analisis UAS',
      difficulty: 'Menengah',
      prompt:
        'Soal asli UAS AKA TA 2025/2026! Diketahui algoritma `SortGrades` (Merge Sort) berikut dengan operasi `Merge(left, right)` membutuhkan $n$ operasi penggabungan. Tentukan relasi rekurensi lalu selesaikan menggunakan **transformasi domain (peubah variabel)**!',
      pseudocode: `function SortGrades (input Grades: array of integer [0..n-1]) -> array of integer
  mid: integer {kamus}
  left, right, merged: array of integer {kamus}
  if n == 1 then
    return Grades
  else
    mid = floor(n/2)
    left = SortGrades(Grades[0..mid-1])
    right = SortGrades(Grades[mid..n-1])
    merged = Merge(left, right)
    return merged`,
      fields: [
        {
          id: 'recurrence',
          stepTag: 'Poin a',
          rubricPoints: 5,
          label: 'Relasi Rekurensi (dengan T(1) = 1)',
          placeholder: 'Contoh: T(n) = 2T(n/2) + n',
          evaluator: 'recurrence',
          expected: ['T(n) = 2T(n/2) + n'],
          idealLatex: 'T(n) = 2T\\!\\left(\\frac{n}{2}\\right) + n, \\quad T(1) = 1',
        },
        {
          id: 'subVar',
          stepTag: 'Poin b1',
          rubricPoints: 3,
          label: 'Pemisalan Peubah Variabel',
          placeholder: 'Contoh: n = 2^k',
          evaluator: 'substitution-var',
          expected: ['n = 2^k', '2^k'],
          idealLatex: 'n = 2^k \\iff k = \\log_2 n',
        },
        {
          id: 'transformedRec',
          stepTag: 'Poin b2',
          rubricPoints: 4,
          label: 'Relasi Linier dalam tₖ = T(2^k)',
          placeholder: 'Contoh: t_k = 2t_{k-1} + 2^k',
          evaluator: 'recurrence',
          expected: ['t(k) = 2t(k-1) + 2^k'],
          idealLatex: 't_k = 2t_{k-1} + 2^k \\iff t_k - 2t_{k-1} = 2^k',
        },
        {
          id: 'charEq',
          stepTag: 'Poin b3',
          rubricPoints: 4,
          label: 'Persamaan Karakteristik Gabungan',
          placeholder: 'Contoh: (r - 2)^2 = 0',
          evaluator: 'characteristic-eq',
          expected: ['(r - 2)^2 = 0', 'r^2 - 4r + 4 = 0'],
          idealLatex: '(r - 2)(r - 2) = (r - 2)^2 = 0',
        },
        {
          id: 'closedN',
          stepTag: 'Poin b4',
          rubricPoints: 6,
          label: 'Solusi Khusus T(n) setelah substitusi balik',
          placeholder: 'Contoh: n + n log2 n',
          evaluator: 'algebra-n',
          expected: ['n + n*log2(n)', 'n*(1 + log2(n))'],
          verifyExpr: 'n + n * log2(n)',
          verifyDomain: [1, 2, 4, 8, 16],
          idealLatex: 'T(n) = n + n\\log_2 n',
        },
        {
          id: 'bigO',
          stepTag: 'Poin b5',
          rubricPoints: 3,
          label: 'Kelas Kompleksitas (Big-Theta)',
          placeholder: 'Contoh: Theta(n log n)',
          evaluator: 'big-o',
          expected: ['Theta(n log n)', 'O(n log n)'],
          idealLatex: '\\Theta(n \\log_2 n)',
        },
      ],
      solutionSteps: [
        {
          title: 'a) Relasi Rekurensi',
          mathLatex: 'T(n) = 2T\\!\\left(\\frac{n}{2}\\right) + n, \\qquad T(1) = 1',
        },
        {
          title: 'b) Transformasi Domain n = 2^k & Persamaan Karakteristik',
          mathLatex:
            't_k = 2t_{k-1} + 2^k \\implies (r - 2)^2 = 0 \\implies t_k = c_1 2^k + c_2 k 2^k \\implies T(n) = c_1 n + c_2 n \\log_2 n',
        },
        {
          title: 'Cari c₁, c₂ dari T(1) = 1 dan T(2) = 2T(1) + 2 = 4',
          mathLatex:
            'T(1) = c_1 = 1; \\quad T(2) = 2c_1 + 2c_2 = 4 \\implies c_2 = 1 \\implies T(n) = n + n\\log_2 n \\in \\Theta(n\\log_2 n)',
        },
      ],
      finalSummaryLatex: 'T(n) = n + n\\log_2 n \\in \\Theta(n\\log_2 n)',
    },
    {
      id: 'clo4-q7',
      number: 7,
      title: 'Analisis Algoritma findExtreme — Peubah Variabel',
      sourceTag: 'UAS Ganjil 2024/2025 • Soal 5 (19 poin)',
      typeLabel: 'Analisis UAS',
      difficulty: 'Menengah',
      prompt:
        'Soal asli UAS AKA TA 2024/2025! Analisis algoritma `findExtreme(arr, m, n)` dengan ukuran input $N = n - m + 1$, lalu selesaikan relasi rekurensinya dengan **metode peubah variabel/domain**!',
      pseudocode: `function findExtreme( arr : array of integer, m, n : integer ) -> integer
  { m dan n adalah bilangan bulat positif. }
dictionary
  mid, leftExtreme, rightExtreme : integer
algorithm
  if m == n then
    return arr[m]
  else
    mid = (m + n) div 2
    leftExtreme = findExtreme(arr, m, mid)
    rightExtreme = findExtreme(arr, mid+1, n)
    if leftExtreme > rightExtreme then
      return leftExtreme
    else
      return rightExtreme`,
      fields: [
        {
          id: 'task',
          stepTag: 'Poin a',
          rubricPoints: 3,
          label: 'Apa yang dilakukan oleh algoritma findExtreme?',
          placeholder: 'Contoh: mencari nilai maksimum dari array',
          evaluator: 'concept',
          expected: ['maksimum', 'terbesar', 'max', 'paling besar', 'nilai maksimum'],
          idealLatex: '\\text{Mencari nilai maksimum dari array } \\texttt{arr} \\text{ berukuran } N = n - m + 1',
        },
        {
          id: 'basicOp',
          stepTag: 'Poin b',
          rubricPoints: 3,
          label: 'Operasi Dasar',
          placeholder: 'Contoh: perbandingan (leftExtreme > rightExtreme)',
          evaluator: 'concept',
          expected: ['perbandingan', 'banding', 'compare', 'comparison', '>'],
          idealLatex: '\\text{Perbandingan } (\\texttt{leftExtreme > rightExtreme})',
        },
        {
          id: 'recurrence',
          stepTag: 'Poin c',
          rubricPoints: 5,
          label: 'Relasi Rekurensi dalam N (dengan T(1) = 0)',
          placeholder: 'Contoh: T(N) = 2T(N/2) + 1',
          evaluator: 'recurrence',
          expected: ['T(N) = 2T(N/2) + 1'],
          idealLatex: 'T(N) = 2T\\!\\left(\\frac{N}{2}\\right) + 1, \\quad T(1) = 0',
        },
        {
          id: 'charEq',
          stepTag: 'Poin d1',
          rubricPoints: 3,
          label: 'Persamaan Karakteristik setelah N = 2^k',
          placeholder: 'Contoh: (r - 2)(r - 1) = 0',
          evaluator: 'characteristic-eq',
          expected: ['(r - 2)(r - 1) = 0', 'r^2 - 3r + 2 = 0'],
          idealLatex: '(r - 2)(r - 1) = 0',
        },
        {
          id: 'closedN',
          stepTag: 'Poin d2',
          rubricPoints: 3,
          label: 'Solusi Khusus T(N)',
          placeholder: 'Contoh: N - 1',
          evaluator: 'algebra-n',
          expected: ['N - 1', 'n - 1'],
          verifyExpr: 'n - 1',
          verifyDomain: [1, 2, 4, 8, 16],
          idealLatex: 'T(N) = N - 1',
        },
        {
          id: 'bigO',
          stepTag: 'Poin d3',
          rubricPoints: 2,
          label: 'Kelas Kompleksitas (Big-Theta)',
          placeholder: 'Contoh: Theta(N) atau Theta(n)',
          evaluator: 'big-o',
          expected: ['Theta(n)', 'O(n)'],
          idealLatex: '\\Theta(N)',
        },
      ],
      solutionSteps: [
        {
          title: 'a–c) Task, Operasi Dasar & Relasi Rekurensi',
          explanation: 'Mencari nilai **maksimum** dengan operasi dasar perbandingan (`leftExtreme > rightExtreme`). Saat $m = n$, panjang $N = 1$ dan $T(1) = 0$. Untuk $N > 1$: $T(N) = 2T(N/2) + 1$.',
        },
        {
          title: 'd) Transformasi Domain N = 2^k',
          mathLatex:
            '\\begin{aligned} t_k - 2t_{k-1} = 1 &\\implies (r - 2)(r - 1) = 0 \\implies t_k = c_1 2^k + c_2 \\\\ T(N) = c_1 N + c_2, \\quad T(1) = 0, \\; T(2) = 1 &\\implies c_1 = 1, \\; c_2 = -1 \\implies T(N) = N - 1 \\in \\Theta(N) \\end{aligned}',
        },
      ],
      finalSummaryLatex: 'T(N) = N - 1 \\in \\Theta(N)',
    },
    {
      id: 'clo4-q8',
      number: 8,
      title: 'Peubah Variabel Basis 3 + Teorema Master — T(n) = 9T(n/3) + n',
      sourceTag: 'UAS Ganjil 2024/2025 • Soal 4 (20 poin)',
      typeLabel: 'Analisis UAS',
      difficulty: 'Lanjutan',
      prompt:
        'Soal asli UAS AKA TA 2024/2025! Selesaikan relasi rekurensi $T(n) = 9T(n/3) + n$ dengan $T(1) = 0$ menggunakan **peubah variabel ($n = 3^k$)** lalu bandingkan hasilnya menggunakan **Teorema Master**!',
      recurrenceLatex:
        'T(n) = \\begin{cases} 0, & n < 3 \\\\ 9T\\!\\left(\\dfrac{n}{3}\\right) + n, & n \\ge 3 \\end{cases}',
      fields: [
        {
          id: 'subVar',
          stepTag: 'Poin a1',
          rubricPoints: 3,
          label: 'Asumsi Peubah Variabel',
          placeholder: 'Contoh: n = 3^k',
          evaluator: 'substitution-var',
          expected: ['n = 3^k', '3^k'],
          idealLatex: 'n = 3^k \\iff k = \\log_3 n',
        },
        {
          id: 'transformedRec',
          stepTag: 'Poin a2',
          rubricPoints: 4,
          label: 'Relasi Linier dalam tₖ = T(3^k)',
          placeholder: 'Contoh: t_k = 9t_{k-1} + 3^k',
          evaluator: 'recurrence',
          expected: ['t(k) = 9t(k-1) + 3^k'],
          idealLatex: 't_k = 9t_{k-1} + 3^k \\iff t_k - 9t_{k-1} = 3^k',
        },
        {
          id: 'charEq',
          stepTag: 'Poin a3',
          rubricPoints: 4,
          label: 'Persamaan Karakteristik Gabungan',
          placeholder: 'Contoh: (r - 9)(r - 3) = 0',
          evaluator: 'characteristic-eq',
          expected: ['(r - 9)(r - 3) = 0', 'r^2 - 12r + 27 = 0'],
          idealLatex: '(r - 9)(r - 3) = 0',
        },
        {
          id: 'closedN',
          stepTag: 'Poin a4',
          rubricPoints: 4,
          label: 'Solusi Khusus T(n) (gunakan 9^(log₃ n) = n²)',
          placeholder: 'Contoh: (1/2)*n^2 - (1/2)*n',
          evaluator: 'algebra-n',
          expected: ['(1/2)*n^2 - (1/2)*n', '(n^2 - n)/2'],
          verifyExpr: '0.5 * n^2 - 0.5 * n',
          verifyDomain: [1, 3, 9, 27],
          idealLatex: 'T(n) = \\frac{1}{2}n^2 - \\frac{1}{2}n',
          hint: 'T(1)=0 dan T(3)=3 memberi c1=1/2, c2=-1/2 pada c1·9^(log3 n) + c2·n = c1·n^2 + c2·n.',
        },
        {
          id: 'masterParams',
          stepTag: 'Poin b1',
          rubricPoints: 2,
          label: 'Parameter Teorema Master (a, b, d)',
          placeholder: 'Contoh: 9, 3, 1',
          helperText: 'Masukkan nilai a, b, d dipisahkan koma.',
          evaluator: 'roots',
          expected: ['9, 3, 1'],
          idealLatex: 'a = 9, \\quad b = 3, \\quad d = 1 \\; (a > b^d)',
        },
        {
          id: 'bigO',
          stepTag: 'Poin b2',
          rubricPoints: 3,
          label: 'Kelas Kompleksitas (Peubah Variabel & Master Theorem)',
          placeholder: 'Contoh: Theta(n^2) atau O(n^2)',
          evaluator: 'big-o',
          expected: ['Theta(n^2)', 'O(n^2)'],
          idealLatex: '\\Theta(n^{\\log_3 9}) = \\Theta(n^2)',
        },
      ],
      solutionSteps: [
        {
          title: 'a) Peubah Variabel n = 3^k',
          mathLatex:
            '\\begin{aligned} t_k - 9t_{k-1} &= 3^k \\implies (r - 9)(r - 3) = 0 \\\\ t_k &= c_1 \\cdot 9^k + c_2 \\cdot 3^k \\implies T(n) = c_1 \\cdot 9^{\\log_3 n} + c_2 n = c_1 n^2 + c_2 n \\end{aligned}',
        },
        {
          title: 'Cari c₁ dan c₂ dari T(1) = 0 dan T(3) = 9T(1) + 3 = 3',
          mathLatex:
            '\\begin{aligned} c_1 + c_2 &= 0 \\\\ 9c_1 + 3c_2 &= 3 \\iff 3c_1 + c_2 = 1 \\end{aligned} \\implies c_1 = \\frac{1}{2}, \\; c_2 = -\\frac{1}{2} \\implies T(n) = \\frac{1}{2}n^2 - \\frac{1}{2}n',
        },
        {
          title: 'b) Verifikasi dengan Teorema Master',
          mathLatex: 'a = 9, \\; b = 3, \\; f(n) = n \\implies d = 1. \\quad \\text{Karena } a > b^d \\; (9 > 3^1) \\implies T(n) \\in \\Theta(n^{\\log_3 9}) = \\Theta(n^2)',
        },
      ],
      finalSummaryLatex: 'T(n) = \\frac{1}{2}n^2 - \\frac{1}{2}n \\in \\Theta(n^2)',
    },
    {
      id: 'clo4-q9',
      number: 9,
      title: 'Drill Cepat Teorema Master (3 Relasi UAS)',
      sourceTag: 'UAS Ganjil 2025/2026 • Soal 3 (18 poin)',
      typeLabel: 'Drill Teorema Master',
      difficulty: 'Dasar',
      prompt:
        'Soal asli UAS AKA TA 2025/2026! Tentukan kelas kompleksitas waktu (Big-Theta) untuk ketiga relasi rekurensi berikut secara langsung menggunakan **Teorema Master**!',
      recurrenceLatex:
        '\\text{(1) } T(n) = 3T\\!\\left(\\frac{n}{2}\\right) + n \\qquad \\text{(2) } T(n) = 9T\\!\\left(\\frac{n}{3}\\right) + n^2 \\qquad \\text{(3) } T(n) = 4T\\!\\left(\\frac{n}{2}\\right) + n^2',
      fields: [
        {
          id: 'case1',
          stepTag: 'Relasi 1',
          rubricPoints: 6,
          label: 'Kelas Kompleksitas T(n) = 3T(n/2) + n',
          placeholder: 'Contoh: Theta(n^(log2 3)) atau O(n^log2(3))',
          helperText: 'a = 3, b = 2, d = 1 → bandingkan a vs b^d.',
          evaluator: 'big-o',
          expected: ['Theta(n^log2(3))', 'O(n^(log2 3))'],
          idealLatex: '\\Theta(n^{\\log_2 3})',
          hint: 'Karena a = 3 > b^d = 2^1, masuk Kasus 3: Θ(n^(log_b a)) = Θ(n^(log2 3)).',
        },
        {
          id: 'case2',
          stepTag: 'Relasi 2',
          rubricPoints: 6,
          label: 'Kelas Kompleksitas T(n) = 9T(n/3) + n²',
          placeholder: 'Contoh: Theta(n^2 log n)',
          helperText: 'a = 9, b = 3, d = 2 → bandingkan a vs b^d.',
          evaluator: 'big-o',
          expected: ['Theta(n^2 log n)', 'O(n^2 log n)'],
          idealLatex: '\\Theta(n^2 \\log n)',
          hint: 'Karena a = 9 = b^d = 3^2, masuk Kasus 2: Θ(n^d log n) = Θ(n^2 log n).',
        },
        {
          id: 'case3',
          stepTag: 'Relasi 3',
          rubricPoints: 6,
          label: 'Kelas Kompleksitas T(n) = 4T(n/2) + n²',
          placeholder: 'Contoh: Theta(n^2 log n)',
          helperText: 'a = 4, b = 2, d = 2 → bandingkan a vs b^d.',
          evaluator: 'big-o',
          expected: ['Theta(n^2 log n)', 'O(n^2 log n)'],
          idealLatex: '\\Theta(n^2 \\log n)',
          hint: 'Karena a = 4 = b^d = 2^2, masuk Kasus 2: Θ(n^d log n) = Θ(n^2 log n).',
        },
      ],
      solutionSteps: [
        {
          title: 'Relasi 1: T(n) = 3T(n/2) + n',
          mathLatex: 'a = 3, \\; b = 2, \\; d = 1 \\implies a > b^d \\; (3 > 2^1) \\implies T(n) \\in \\Theta(n^{\\log_2 3})',
        },
        {
          title: 'Relasi 2: T(n) = 9T(n/3) + n²',
          mathLatex: 'a = 9, \\; b = 3, \\; d = 2 \\implies a = b^d \\; (9 = 3^2) \\implies T(n) \\in \\Theta(n^2 \\log n)',
        },
        {
          title: 'Relasi 3: T(n) = 4T(n/2) + n²',
          mathLatex: 'a = 4, \\; b = 2, \\; d = 2 \\implies a = b^d \\; (4 = 2^2) \\implies T(n) \\in \\Theta(n^2 \\log n)',
        },
      ],
      finalSummaryLatex: '(1)\\; \\Theta(n^{\\log_2 3}), \\quad (2)\\; \\Theta(n^2\\log n), \\quad (3)\\; \\Theta(n^2\\log n)',
    },
  ],
};
