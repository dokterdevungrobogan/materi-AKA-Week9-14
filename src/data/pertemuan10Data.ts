import type { ModuleDefinition } from '../types/study';

export const pertemuan10Data: ModuleDefinition = {
  id: 'pertemuan-10',
  code: 'MODUL 02',
  boardTitle: 'Pertemuan 10 Board',
  title: 'Pertemuan 10: Persamaan Karakteristik & Peubah Variabel',
  shortDescription:
    'Relasi Rekurensi Linier Homogen (Akar Berbeda & Akar Ganda), Relasi Linier Non-Homogen, dan Teknik Peubah Variabel.',
  tags: ['Persamaan Karakteristik', 'Teorema 1 & 2', 'Linier Non-Homogen', 'Peubah Variabel'],
  slideReference: 'Slide 21–30 + Lanjutan Outline CII2C2',
  sections: [
    {
      id: 'p10-homogen',
      number: '01',
      title: 'Relasi Rekurensi Linier Homogen & Persamaan Karakteristik',
      subtitle: 'Mengubah relasi rekurensi koefisien konstan menjadi polinomial berderajat k',
      intro:
        'Metode persamaan karakteristik sangat ampuh untuk menyelesaikan relasi rekurensi berorde tinggi (seperti Fibonacci) tanpa harus menebak pola substitusi yang rumit.',
      keyFormulaLatex:
        'a_0 t_n + a_1 t_{n-1} + \\dots + a_k t_{n-k} = 0 \\quad \\Longrightarrow \\quad a_0 r^k + a_1 r^{k-1} + \\dots + a_k r^0 = 0',
      keyFormulaCaption: 'Bentuk Umum Relasi Linier Homogen → Persamaan Karakteristik (Slide 21 & 24)',
      bulletPoints: [
        {
          title: 'Koefisien Konstan ($a_i$)',
          description:
            'Untuk suatu konstanta $k$, semua $a_i$ ($0 \\le i \\le k$) adalah konstanta (tidak bergantung pada $n$).',
        },
        {
          title: 'Linier',
          description:
            'Semua suku $t_i$ muncul hanya pada **pangkat satu** (tidak ada $t_{n-1}^2$ atau $t_{n-1} \\cdot t_{n-2}$).',
        },
        {
          title: 'Homogen',
          description:
            'Kombinasi linier seluruh suku $t_i$ di ruas kiri **sama dengan $0$** di ruas kanan.',
        },
        {
          title: 'Cara Menentukan Derajat $k$',
          description:
            'Jika $n - k$ merupakan indeks $t$ terendah, maka pangkat tertinggi $r$ adalah $k$. Contoh: $5t_n + 7t_{n-1} + 6t_{n-2} = 0$ memiliki indeks terendah $n - 2 \\implies k = 2 \\implies 5r^2 + 7r + 6 = 0$.',
        },
      ],
      diagramId: 'characteristic-flow',
    },
    {
      id: 'p10-teorema-1',
      number: '02',
      title: 'Teorema 1: Akar Karakteristik Berbeda',
      subtitle: 'Jika persamaan karakteristik memiliki k akar berbeda r₁, r₂, ..., rₖ',
      keyFormulaLatex: 't_n = c_1 r_1^n + c_2 r_2^n + \\dots + c_k r_k^n',
      keyFormulaCaption: 'Solusi Umum Teorema 1 untuk suatu konstanta c₁, c₂, ..., cₖ (Slide 26)',
      examples: [
        {
          title: 'Contoh Lengkap Slide 27–28: tₙ - 3tₙ₋₁ - 4tₙ₋₂ = 0',
          badge: 'Slide 27–28',
          recurrenceLatex: 't_n - 3t_{n-1} - 4t_{n-2} = 0 \\quad (n > 1), \\qquad t_0 = 0, \\; t_1 = 1',
          methods: [
            {
              title: '5 Langkah Penyelesaian Karakteristik',
              steps: [
                {
                  label: '1. Persamaan karakteristik',
                  math: 'r^2 - 3r - 4 = 0',
                },
                {
                  label: '2. Cari akar-akar',
                  math: '(r - 4)(r + 1) = 0 \\implies r_1 = 4, \\; r_2 = -1',
                },
                {
                  label: '3. Solusi umum (Teorema 1)',
                  math: 't_n = c_1 \\cdot 4^n + c_2 \\cdot (-1)^n',
                },
                {
                  label: '4. Tentukan konstanta dari t₀ dan t₁',
                  math: '\\begin{aligned} n=0 &: \\; 0 = c_1(4^0) + c_2(-1)^0 \\implies c_1 + c_2 = 0 \\\\ n=1 &: \\; 1 = c_1(4^1) + c_2(-1)^1 \\implies 4c_1 - c_2 = 1 \\end{aligned}',
                  note: 'Jumlahkan kedua persamaan: $5c_1 = 1 \\implies c_1 = \\frac{1}{5}$ dan $c_2 = -\\frac{1}{5}$.',
                },
                {
                  label: '5. Substitusi ke solusi umum (Solusi Khusus)',
                  math: 't_n = \\frac{1}{5} \\cdot 4^n - \\frac{1}{5} \\cdot (-1)^n',
                },
              ],
            },
          ],
          conclusionLatex: 't_n = \\frac{1}{5} \\cdot 4^n - \\frac{1}{5} \\cdot (-1)^n \\in O(4^n)',
        },
        {
          title: 'Contoh Klasik: Barisan Fibonacci F(n)',
          badge: 'Slide 23 & 29',
          recurrenceLatex: 'F(n) = \\begin{cases} n, & \\text{jika } n \\le 1 \\\\ F(n-1) + F(n-2), & \\text{jika } n > 1 \\end{cases} \\implies t_n - t_{n-1} - t_{n-2} = 0',
          methods: [
            {
              title: 'Penurunan Rumus Binet dengan Persamaan Karakteristik',
              steps: [
                {
                  label: 'Karakteristik & Akar (Rumus ABC)',
                  math: 'r^2 - r - 1 = 0 \\implies r_{1,2} = \\frac{1 \\pm \\sqrt{5}}{2} \\quad (\\phi \\approx 1.618, \\; \\hat{\\phi} \\approx -0.618)',
                },
                {
                  label: 'Konstanta dari F(0) = 0, F(1) = 1',
                  math: 'c_1 + c_2 = 0, \\quad c_1 \\phi + c_2 \\hat{\\phi} = 1 \\implies c_1 = \\frac{1}{\\sqrt{5}}, \\; c_2 = -\\frac{1}{\\sqrt{5}}',
                },
                {
                  label: 'Solusi Khusus',
                  math: 'F(n) = \\frac{1}{\\sqrt{5}}\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n - \\frac{1}{\\sqrt{5}}\\left(\\frac{1-\\sqrt{5}}{2}\\right)^n',
                },
              ],
            },
          ],
          conclusionLatex: 'F(n) \\in O\\!\\left(\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n\\right) \\approx O(1.618^n)',
        },
      ],
    },
    {
      id: 'p10-teorema-2',
      number: '03',
      title: 'Teorema 2: Akar Ganda (Multiplisitas m)',
      subtitle: 'Penanganan ketika persamaan karakteristik memiliki akar kembar',
      intro:
        'Jika suatu akar $r$ muncul sebanyak $m$ kali (multiplisitas $m$), maka $r^n$ saja tidak cukup menyediakan $m$ solusi bebas linier. Kita mengalikan $r^n$ dengan faktor $n, n^2, \\dots, n^{m-1}$.',
      keyFormulaLatex: 't_n = c_1 r^n + c_2 n r^n + c_3 n^2 r^n + \\dots + c_m n^{m-1} r^n',
      keyFormulaCaption: 'Teorema 2: Solusi untuk akar ganda r dengan multiplisitas m (Slide 30)',
      examples: [
        {
          title: 'Contoh Akar Ganda: tₙ = 6tₙ₋₁ - 9tₙ₋₂',
          badge: 'Slide 29–30',
          recurrenceLatex: 't_n - 6t_{n-1} + 9t_{n-2} = 0 \\quad (n > 1), \\qquad t_0 = 0, \\; t_1 = 1',
          methods: [
            {
              title: 'Langkah Penyelesaian Teorema 2',
              steps: [
                {
                  label: '1. Persamaan karakteristik & pemfaktoran',
                  math: 'r^2 - 6r + 9 = 0 \\implies (r - 3)^2 = 0 \\implies r = 3 \\text{ (akar ganda } m = 2\\text{)}',
                },
                {
                  label: '2. Solusi umum (Teorema 2)',
                  math: 't_n = c_1 \\cdot 3^n + c_2 \\cdot n \\cdot 3^n',
                },
                {
                  label: '3. Cari konstanta c₁ dan c₂',
                  math: '\\begin{aligned} n=0 &: \\; t_0 = c_1(3^0) + c_2(0)(3^0) = 0 \\implies c_1 = 0 \\\\ n=1 &: \\; t_1 = 0 + c_2(1)(3^1) = 1 \\implies c_2 = \\frac{1}{3} \\end{aligned}',
                },
                {
                  label: '4. Solusi khusus',
                  math: 't_n = \\frac{1}{3} \\cdot n \\cdot 3^n = n \\cdot 3^{n-1}',
                },
              ],
            },
          ],
          conclusionLatex: 't_n = n \\cdot 3^{n-1} \\in O(n \\cdot 3^n)',
        },
      ],
    },
    {
      id: 'p10-non-homogen',
      number: '04',
      title: 'Relasi Rekurensi Linier Non-Homogen',
      subtitle: 'Ketika ruas kanan tidak sama dengan nol: a₀tₙ + ... + aₖtₙ₋ₖ = bⁿ · p(n)',
      intro:
        'Relasi rekurensi linier disebut **non-homogen** apabila ruas kanannya bernilai fungsi tak nol $f(n) = b^n p(n)$, dengan $b$ konstanta dan $p(n)$ polinomial berderajat $d$. Solusi totalnya merupakan gabungan solusi homogen dan partikular ($t_n = t_n^{(h)} + t_n^{(p)}$), yang dalam kuliah AKA dapat diselesaikan secara praktis dengan **persamaan karakteristik gabungan**.',
      keyFormulaLatex:
        '\\underbrace{(a_0 r^k + a_1 r^{k-1} + \\dots + a_k)}_{\\text{bagian homogen}} \\cdot \\underbrace{(r - b)^{d+1}}_{\\text{bagian non-homogen}} = 0',
      keyFormulaCaption: 'Persamaan Karakteristik Gabungan untuk f(n) = bⁿ · p(n) berderajat d',
      bulletPoints: [
        {
          title: 'Identifikasi $b$ dan derajat $d$ dari $p(n)$',
          description:
            'Jika ruas kanan konstanta (misal $1$ atau $5$), tulis sebagai $1^n \\cdot c \\implies b = 1, d = 0$, sehingga faktor tambahannya $(r - 1)^1$. Jika ruas kanan $3n + 2$, maka $b = 1, d = 1 \\implies (r - 1)^2$. Jika ruas kanan $2^n$, maka $b = 2, d = 0 \\implies (r - 2)^1$.',
        },
        {
          title: 'Hati-hati Akar Berimpit!',
          description:
            'Jika $b$ sudah merupakan akar dari bagian homogen, multiplisitasnya **bertambah**! Gunakan Teorema 2 untuk menyusun solusi umumnya.',
        },
        {
          title: 'Tambah Kondisi Awal Jika Perlu',
          description:
            'Karena derajat persamaan karakteristik meningkat, hitung nilai $t_1, t_2, \\dots$ langsung dari relasi rekurensi awal untuk mencari seluruh konstanta $c_i$.',
        },
      ],
      examples: [
        {
          title: 'Contoh Non-Homogen 1: Tower of Hanoi — tₙ - 2tₙ₋₁ = 1',
          badge: 'b = 1, d = 0',
          recurrenceLatex: 't_n - 2t_{n-1} = 1 \\quad (n \\ge 1), \\qquad t_0 = 0',
          methods: [
            {
              title: 'Penyelesaian dengan Persamaan Karakteristik Gabungan',
              steps: [
                {
                  label: '1. Bentuk karakteristik gabungan',
                  note: 'Bagian homogen memberi $(r - 2)$. Ruas kanan $1 = 1^n \\cdot 1$ memiliki $b = 1, d = 0$, memberi faktor $(r - 1)^1$:',
                  math: '(r - 2)(r - 1) = 0 \\implies r_1 = 2, \\; r_2 = 1',
                },
                {
                  label: '2. Solusi umum & hitung t₁',
                  math: 't_n = c_1 \\cdot 2^n + c_2 \\cdot 1^n = c_1 2^n + c_2',
                  note: 'Dari relasi awal: $t_0 = 0$ dan $t_1 = 2t_0 + 1 = 1$.',
                },
                {
                  label: '3. Cari konstanta c₁, c₂',
                  math: 'c_1 + c_2 = 0, \\quad 2c_1 + c_2 = 1 \\implies c_1 = 1, \\; c_2 = -1',
                },
              ],
            },
          ],
          conclusionLatex: 't_n = 2^n - 1 \\in O(2^n)',
        },
        {
          title: 'Contoh Non-Homogen 2 (Akar Berimpit): tₙ - 2tₙ₋₁ = 2ⁿ',
          badge: 'b = 2, d = 0',
          recurrenceLatex: 't_n - 2t_{n-1} = 2^n \\quad (n \\ge 1), \\qquad t_0 = 1',
          methods: [
            {
              title: 'Penyelesaian saat b Berimpit dengan Akar Homogen',
              steps: [
                {
                  label: '1. Karakteristik gabungan',
                  math: '(r - 2)(r - 2) = (r - 2)^2 = 0 \\implies r = 2 \\text{ (akar ganda } m = 2\\text{)}',
                },
                {
                  label: '2. Solusi umum (Teorema 2) & nilai t₁',
                  math: 't_n = c_1 2^n + c_2 n 2^n, \\qquad t_0 = 1, \\; t_1 = 2(1) + 2^1 = 4',
                },
                {
                  label: '3. Cari c₁ dan c₂',
                  math: 'c_1 = 1, \\quad 2c_1 + 2c_2 = 4 \\implies c_2 = 1',
                },
              ],
            },
          ],
          conclusionLatex: 't_n = 2^n + n \\cdot 2^n = (n + 1)2^n \\in O(n \\cdot 2^n)',
        },
      ],
    },
    {
      id: 'p10-peubah-variabel',
      number: '05',
      title: 'Teknik Peubah Variabel (Change of Variable)',
      subtitle: 'Mengubah relasi divide-and-conquer T(n/2) menjadi relasi linier tₖ',
      intro:
        'Relasi rekurensi seperti $T(n) = 2T(n/2) + n$ **bukan** relasi linier pada $n$ (karena indeksnya $n/2$, bukan $n-1$). Dengan teknik **Peubah Variabel**, kita mengganti $n = 2^k$ agar pembagian oleh 2 berubah menjadi pengurangan indeks $k - 1$!',
      diagramId: 'non-homogen-change-var',
      examples: [
        {
          title: 'Contoh Peubah Variabel: Merge Sort — T(n) = 2T(n/2) + n',
          badge: 'Divide & Conquer',
          recurrenceLatex: 'T(n) = \\begin{cases} 1, & \\text{jika } n = 1 \\\\ 2T(n/2) + n, & \\text{jika } n > 1 \\end{cases}',
          methods: [
            {
              title: 'Transformasi n = 2^k → Selesaikan Linier → Kembalikan ke n',
              steps: [
                {
                  label: '1. Substitusi variabel',
                  note: 'Misalkan $n = 2^k$ (sehingga $k = \\log_2 n$) dan definisikan $t_k = T(2^k)$. Kondisi awal: $t_0 = T(2^0) = T(1) = 1$.',
                  math: 'T(2^k) = 2T(2^{k-1}) + 2^k \\implies t_k - 2t_{k-1} = 2^k',
                },
                {
                  label: '2. Selesaikan sebagai relasi linier non-homogen',
                  math: '(r - 2)(r - 2) = (r - 2)^2 = 0 \\implies t_k = c_1 2^k + c_2 k 2^k',
                },
                {
                  label: '3. Cari konstanta dari t₀ = 1 dan t₁ = 2(1) + 2 = 4',
                  math: 'c_1 = 1, \\quad 2c_1 + 2c_2 = 4 \\implies c_2 = 1 \\implies t_k = 2^k + k \\cdot 2^k',
                },
                {
                  label: '4. Kembalikan ke variabel n (2^k = n, k = log₂ n)',
                  math: 'T(n) = n + n \\log_2 n',
                },
              ],
            },
          ],
          conclusionLatex: 'T(n) = n + n\\log_2 n \\in O(n\\log n)',
        },
      ],
      callout: {
        title: 'Tips Memilih Peubah Variabel',
        body: 'Jika argumen rekursi berbentuk $T(n/b)$, gunakan substitusi $n = b^k \\iff k = \\log_b n$. Jika berbentuk $T(\\sqrt{n})$, gunakan substitusi $n = 2^{2^k}$!',
      },
    },
  ],
  questions: [
    {
      id: 'p10-q1',
      number: 1,
      title: 'Solusi Persamaan Fibonacci dengan Persamaan Karakteristik',
      sourceTag: 'Latihan 4 No. 1 • Slide 29',
      typeLabel: 'Guided Solver',
      difficulty: 'Menengah',
      prompt:
        'Carilah solusi tertutup dari persamaan **Fibonacci** menggunakan metode persamaan karakteristik!',
      recurrenceLatex:
        'F(n) = \\begin{cases} 0, & \\text{jika } n = 0 \\\\ 1, & \\text{jika } n = 1 \\\\ F(n - 1) + F(n - 2), & \\text{jika } n > 1 \\end{cases}',
      fields: [
        {
          id: 'charEq',
          stepTag: 'Tahap 1',
          label: 'Persamaan Karakteristik',
          placeholder: 'Contoh: r^2 - r - 1 = 0',
          evaluator: 'characteristic-eq',
          expected: ['r^2 - r - 1 = 0'],
          idealLatex: 'r^2 - r - 1 = 0',
          hint: 'Ubah F(n) = F(n-1) + F(n-2) menjadi t_n - t_{n-1} - t_{n-2} = 0 terlebih dahulu.',
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          label: 'Akar-akar Karakteristik (r₁, r₂)',
          placeholder: 'Contoh: (1+sqrt(5))/2, (1-sqrt(5))/2',
          helperText: 'Bisa ditulis dalam bentuk sqrt(5) atau pendekatan desimal (1.618, -0.618).',
          evaluator: 'roots',
          expected: ['(1+sqrt(5))/2, (1-sqrt(5))/2', '1.618, -0.618'],
          idealLatex: 'r_1 = \\frac{1+\\sqrt{5}}{2}, \\quad r_2 = \\frac{1-\\sqrt{5}}{2}',
          hint: 'Gunakan rumus kuadratik ABC: r = (1 ± sqrt(1 + 4)) / 2.',
        },
        {
          id: 'constants',
          stepTag: 'Tahap 3',
          label: 'Konstanta (c₁, c₂)',
          placeholder: 'Contoh: 1/sqrt(5), -1/sqrt(5)',
          helperText: 'Bisa tulis 1/sqrt(5), -1/sqrt(5) atau sqrt(5)/5, -sqrt(5)/5.',
          evaluator: 'constant-pair',
          expected: ['1/sqrt(5), -1/sqrt(5)', '0.4472, -0.4472'],
          idealLatex: 'c_1 = \\frac{1}{\\sqrt{5}}, \\quad c_2 = -\\frac{1}{\\sqrt{5}}',
          hint: 'Dari c1 + c2 = 0 dan c1·r1 + c2·r2 = 1 didapat c1(r1 - r2) = 1 → c1·sqrt(5) = 1.',
        },
        {
          id: 'closedForm',
          stepTag: 'Tahap 4',
          label: 'Solusi Khusus F(n)',
          placeholder: 'Contoh: (1/sqrt(5))*((1+sqrt(5))/2)^n - (1/sqrt(5))*((1-sqrt(5))/2)^n',
          evaluator: 'algebra-n',
          expected: ['(1/sqrt(5))*((1+sqrt(5))/2)^n - (1/sqrt(5))*((1-sqrt(5))/2)^n'],
          verifyExpr: '(1/sqrt(5))*((1+sqrt(5))/2)^n - (1/sqrt(5))*((1-sqrt(5))/2)^n',
          verifyDomain: [0, 1, 2, 3, 4, 5],
          idealLatex:
            'F(n) = \\frac{1}{\\sqrt{5}}\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n - \\frac{1}{\\sqrt{5}}\\left(\\frac{1-\\sqrt{5}}{2}\\right)^n',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 5',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(1.618^n) atau O(((1+sqrt(5))/2)^n)',
          evaluator: 'big-o',
          expected: ['O(1.618^n)', 'O(phi^n)', 'O(((1+sqrt(5))/2)^n)'],
          idealLatex: 'O\\!\\left(\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n\\right) \\approx O(1.618^n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Bentuk Linier Homogen & Persamaan Karakteristik',
          mathLatex: 't_n - t_{n-1} - t_{n-2} = 0 \\implies r^2 - r - 1 = 0',
        },
        {
          title: '2. Cari Akar dengan Rumus Kuadratik',
          mathLatex:
            'r_{1,2} = \\frac{1 \\pm \\sqrt{(-1)^2 - 4(1)(-1)}}{2} = \\frac{1 \\pm \\sqrt{5}}{2}',
        },
        {
          title: '3. Solusi Umum & Pencarian Konstanta',
          mathLatex:
            '\\begin{aligned} n=0 &: \\; c_1 + c_2 = 0 \\implies c_2 = -c_1 \\\\ n=1 &: \\; c_1\\left(\\frac{1+\\sqrt{5}}{2}\\right) - c_1\\left(\\frac{1-\\sqrt{5}}{2}\\right) = 1 \\implies c_1\\sqrt{5} = 1 \\implies c_1 = \\frac{1}{\\sqrt{5}}, \\; c_2 = -\\frac{1}{\\sqrt{5}} \\end{aligned}',
        },
        {
          title: '4. Solusi Khusus (Rumus Binet)',
          mathLatex:
            'F(n) = \\frac{1}{\\sqrt{5}}\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n - \\frac{1}{\\sqrt{5}}\\left(\\frac{1-\\sqrt{5}}{2}\\right)^n',
        },
      ],
      finalSummaryLatex:
        'F(n) = \\frac{1}{\\sqrt{5}}\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n - \\frac{1}{\\sqrt{5}}\\left(\\frac{1-\\sqrt{5}}{2}\\right)^n \\in O(1.618^n)',
    },
    {
      id: 'p10-q2',
      number: 2,
      title: 'Akar Berbeda — tₙ = 4tₙ₋₁ - 3tₙ₋₂',
      sourceTag: 'Latihan 4 No. 2.1 • Slide 29',
      typeLabel: 'Guided Solver',
      difficulty: 'Dasar',
      prompt:
        'Carilah solusi khusus dari relasi rekurensi linier homogen berikut menggunakan metode persamaan karakteristik (Teorema 1)!',
      recurrenceLatex: 't_n = 4t_{n-1} - 3t_{n-2} \\quad (n > 1), \\qquad t_0 = 0, \\; t_1 = 1',
      fields: [
        {
          id: 'charEq',
          stepTag: 'Tahap 1',
          label: 'Persamaan Karakteristik',
          placeholder: 'Contoh: r^2 - 4r + 3 = 0',
          evaluator: 'characteristic-eq',
          expected: ['r^2 - 4r + 3 = 0'],
          idealLatex: 'r^2 - 4r + 3 = 0',
          hint: 'Pindahkan semua suku ke ruas kiri: t_n - 4t_{n-1} + 3t_{n-2} = 0.',
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          label: 'Akar-akar Karakteristik (r₁, r₂)',
          placeholder: 'Contoh: 3, 1',
          helperText: 'Urutan akar bebas (3, 1 atau 1, 3 sama-sama benar).',
          evaluator: 'roots',
          expected: ['3, 1'],
          idealLatex: 'r_1 = 3, \\quad r_2 = 1',
        },
        {
          id: 'constants',
          stepTag: 'Tahap 3',
          label: 'Nilai Konstanta (c₁, c₂)',
          placeholder: 'Contoh: 1/2, -1/2',
          evaluator: 'constant-pair',
          expected: ['1/2, -1/2'],
          idealLatex: 'c_1 = \\frac{1}{2}, \\quad c_2 = -\\frac{1}{2}',
          hint: 'Substitusikan t_0 = 0 dan t_1 = 1 ke t_n = c_1·3^n + c_2·1^n.',
        },
        {
          id: 'closedForm',
          stepTag: 'Tahap 4',
          label: 'Solusi Khusus tₙ',
          placeholder: 'Contoh: (1/2)*3^n - 1/2',
          evaluator: 'algebra-n',
          expected: ['(1/2)*3^n - 1/2', '(3^n - 1)/2'],
          verifyExpr: '(3^n - 1) / 2',
          verifyDomain: [0, 1, 2, 3, 4, 5],
          idealLatex: 't_n = \\frac{1}{2}\\cdot 3^n - \\frac{1}{2} = \\frac{3^n - 1}{2}',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 5',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(3^n)',
          evaluator: 'big-o',
          expected: ['O(3^n)'],
          idealLatex: 'O(3^n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Persamaan Karakteristik & Akar',
          mathLatex: 't_n - 4t_{n-1} + 3t_{n-2} = 0 \\implies r^2 - 4r + 3 = 0 \\implies (r - 3)(r - 1) = 0',
          explanation: 'Diperoleh dua akar berbeda: $r_1 = 3$ dan $r_2 = 1$.',
        },
        {
          title: '2. Solusi Umum (Teorema 1)',
          mathLatex: 't_n = c_1 \\cdot 3^n + c_2 \\cdot 1^n = c_1 \\cdot 3^n + c_2',
        },
        {
          title: '3. Cari Konstanta dari Kondisi Awal',
          mathLatex:
            '\\begin{aligned} n=0 &: \\; 0 = c_1 + c_2 \\\\ n=1 &: \\; 1 = 3c_1 + c_2 \\end{aligned} \\implies 2c_1 = 1 \\implies c_1 = \\frac{1}{2}, \\; c_2 = -\\frac{1}{2}',
        },
        {
          title: '4. Solusi Khusus',
          mathLatex: 't_n = \\frac{1}{2} \\cdot 3^n - \\frac{1}{2} = \\frac{3^n - 1}{2}',
        },
      ],
      finalSummaryLatex: 't_n = \\frac{3^n - 1}{2} \\in O(3^n)',
    },
    {
      id: 'p10-q3',
      number: 3,
      title: 'Akar Ganda — tₙ = 6tₙ₋₁ - 9tₙ₋₂',
      sourceTag: 'Latihan 4 No. 2.2 • Slide 29–30',
      typeLabel: 'Guided Solver',
      difficulty: 'Menengah',
      prompt:
        'Carilah solusi khusus dari relasi rekurensi berikut! Perhatikan bahwa persamaan karakteristiknya menghasilkan **akar ganda**, sehingga Anda harus menerapkan **Teorema 2**.',
      recurrenceLatex: 't_n = 6t_{n-1} - 9t_{n-2} \\quad (n > 1), \\qquad t_0 = 0, \\; t_1 = 1',
      fields: [
        {
          id: 'charEq',
          stepTag: 'Tahap 1',
          label: 'Persamaan Karakteristik',
          placeholder: 'Contoh: r^2 - 6r + 9 = 0',
          evaluator: 'characteristic-eq',
          expected: ['r^2 - 6r + 9 = 0'],
          idealLatex: 'r^2 - 6r + 9 = 0 \\iff (r - 3)^2 = 0',
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          label: 'Akar Karakteristik (Multiplisitas 2)',
          placeholder: 'Contoh: 3, 3 atau 3',
          evaluator: 'roots',
          expected: ['3, 3', '3'],
          idealLatex: 'r_1 = r_2 = 3 \\text{ (akar ganda } m = 2\\text{)}',
          hint: 'Faktorkan r^2 - 6r + 9 = (r - 3)^2 = 0.',
        },
        {
          id: 'constants',
          stepTag: 'Tahap 3',
          label: 'Nilai Konstanta (c₁, c₂) pada c₁·3ⁿ + c₂·n·3ⁿ',
          placeholder: 'Contoh: 0, 1/3',
          evaluator: 'constant-pair',
          expected: ['0, 1/3'],
          idealLatex: 'c_1 = 0, \\quad c_2 = \\frac{1}{3}',
          hint: 'Untuk n=0: t_0 = c_1 = 0. Untuk n=1: t_1 = 0 + 3c_2 = 1 → c_2 = 1/3.',
        },
        {
          id: 'closedForm',
          stepTag: 'Tahap 4',
          label: 'Solusi Khusus tₙ',
          placeholder: 'Contoh: (1/3)*n*3^n atau n*3^(n-1)',
          evaluator: 'algebra-n',
          expected: ['(1/3)*n*3^n', 'n*3^(n-1)'],
          verifyExpr: 'n * 3^(n - 1)',
          verifyDomain: [0, 1, 2, 3, 4, 5],
          idealLatex: 't_n = \\frac{1}{3} n \\cdot 3^n = n \\cdot 3^{n-1}',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 5',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(n * 3^n)',
          evaluator: 'big-o',
          expected: ['O(n*3^n)', 'O(n 3^n)'],
          idealLatex: 'O(n \\cdot 3^n)',
          hint: 'Karena n·3^(n-1) = (1/3)·n·3^n, jangan lupa faktor n di depan 3^n!',
        },
      ],
      solutionSteps: [
        {
          title: '1. Persamaan Karakteristik & Akar Ganda',
          mathLatex: 't_n - 6t_{n-1} + 9t_{n-2} = 0 \\implies r^2 - 6r + 9 = (r - 3)^2 = 0',
          explanation: 'Didapat akar ganda $r = 3$ dengan multiplisitas $m = 2$.',
        },
        {
          title: '2. Solusi Umum (Teorema 2)',
          mathLatex: 't_n = c_1 \\cdot 3^n + c_2 \\cdot n \\cdot 3^n',
        },
        {
          title: '3. Substitusi Kondisi Awal',
          mathLatex:
            '\\begin{aligned} n=0 &: \\; 0 = c_1(1) + c_2(0)(1) \\implies c_1 = 0 \\\\ n=1 &: \\; 1 = 0 + c_2(1)(3) \\implies c_2 = \\frac{1}{3} \\end{aligned}',
        },
        {
          title: '4. Solusi Khusus',
          mathLatex: 't_n = \\frac{1}{3} n \\cdot 3^n = n \\cdot 3^{n-1}',
        },
      ],
      finalSummaryLatex: 't_n = n \\cdot 3^{n-1} \\in O(n \\cdot 3^n)',
    },
    {
      id: 'p10-q4',
      number: 4,
      title: 'Homogen Akar Berbeda — tₙ - 5tₙ₋₁ + 6tₙ₋₂ = 0',
      sourceTag: 'Latihan Ujian • Teorema 1',
      typeLabel: 'Guided Solver',
      difficulty: 'Dasar',
      prompt:
        'Selesaikan relasi rekurensi linier homogen orde-2 berikut dengan kondisi awal tak nol ($t_0 = 2, t_1 = 5$).',
      recurrenceLatex: 't_n - 5t_{n-1} + 6t_{n-2} = 0 \\quad (n > 1), \\qquad t_0 = 2, \\; t_1 = 5',
      fields: [
        {
          id: 'charEq',
          stepTag: 'Tahap 1',
          label: 'Persamaan Karakteristik',
          placeholder: 'Contoh: r^2 - 5r + 6 = 0',
          evaluator: 'characteristic-eq',
          expected: ['r^2 - 5r + 6 = 0'],
          idealLatex: 'r^2 - 5r + 6 = 0',
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          label: 'Akar-akar Karakteristik (r₁, r₂)',
          placeholder: 'Contoh: 3, 2',
          evaluator: 'roots',
          expected: ['3, 2'],
          idealLatex: 'r_1 = 3, \\quad r_2 = 2',
        },
        {
          id: 'constants',
          stepTag: 'Tahap 3',
          label: 'Nilai Konstanta (c₁, c₂)',
          placeholder: 'Contoh: 1, 1',
          evaluator: 'constant-pair',
          expected: ['1, 1'],
          idealLatex: 'c_1 = 1, \\quad c_2 = 1',
          hint: 'c1 + c2 = 2 dan 3c1 + 2c2 = 5.',
        },
        {
          id: 'closedForm',
          stepTag: 'Tahap 4',
          label: 'Solusi Khusus tₙ',
          placeholder: 'Contoh: 3^n + 2^n',
          evaluator: 'algebra-n',
          expected: ['3^n + 2^n'],
          verifyExpr: '3^n + 2^n',
          verifyDomain: [0, 1, 2, 3, 4, 5],
          idealLatex: 't_n = 3^n + 2^n',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 5',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(3^n)',
          evaluator: 'big-o',
          expected: ['O(3^n)'],
          idealLatex: 'O(3^n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Persamaan Karakteristik & Akar',
          mathLatex: 'r^2 - 5r + 6 = (r - 3)(r - 2) = 0 \\implies r_1 = 3, \\; r_2 = 2',
        },
        {
          title: '2. Cari Konstanta',
          mathLatex:
            '\\begin{aligned} n=0 &: \\; c_1 + c_2 = 2 \\\\ n=1 &: \\; 3c_1 + 2c_2 = 5 \\end{aligned} \\implies c_1 = 1, \\; c_2 = 1',
        },
        {
          title: '3. Solusi Khusus',
          mathLatex: 't_n = 1 \\cdot 3^n + 1 \\cdot 2^n = 3^n + 2^n',
        },
      ],
      finalSummaryLatex: 't_n = 3^n + 2^n \\in O(3^n)',
    },
    {
      id: 'p10-q5',
      number: 5,
      title: 'Non-Homogen Konstanta — tₙ - 2tₙ₋₁ = 1',
      sourceTag: 'Relasi Linier Non-Homogen',
      typeLabel: 'Guided Solver',
      difficulty: 'Menengah',
      prompt:
        'Selesaikan relasi rekurensi linier **non-homogen** berikut (bentuk lain dari Tower of Hanoi dengan $t_0 = 0$) menggunakan **persamaan karakteristik gabungan**!',
      recurrenceLatex: 't_n - 2t_{n-1} = 1 \\quad (n \\ge 1), \\qquad t_0 = 0',
      fields: [
        {
          id: 'charEq',
          stepTag: 'Tahap 1',
          label: 'Persamaan Karakteristik Gabungan',
          placeholder: 'Contoh: (r - 2)(r - 1) = 0 atau r^2 - 3r + 2 = 0',
          evaluator: 'characteristic-eq',
          expected: ['(r - 2)(r - 1) = 0', 'r^2 - 3r + 2 = 0'],
          idealLatex: '(r - 2)(r - 1) = 0',
          hint: 'Bagian homogen (r - 2), ruas kanan 1 = 1^n · 1 (b=1, d=0) memberi faktor (r - 1).',
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          label: 'Akar-akar Karakteristik',
          placeholder: 'Contoh: 2, 1',
          evaluator: 'roots',
          expected: ['2, 1'],
          idealLatex: 'r_1 = 2, \\quad r_2 = 1',
        },
        {
          id: 'constants',
          stepTag: 'Tahap 3',
          label: 'Konstanta (c₁, c₂) menggunakan t₀ = 0 dan t₁ = 1',
          placeholder: 'Contoh: 1, -1',
          evaluator: 'constant-pair',
          expected: ['1, -1'],
          idealLatex: 'c_1 = 1, \\quad c_2 = -1',
          hint: 'Hitung t_1 = 2(0) + 1 = 1. Lalu c_1 + c_2 = 0 dan 2c_1 + c_2 = 1.',
        },
        {
          id: 'closedForm',
          stepTag: 'Tahap 4',
          label: 'Solusi Khusus tₙ',
          placeholder: 'Contoh: 2^n - 1',
          evaluator: 'algebra-n',
          expected: ['2^n - 1'],
          verifyExpr: '2^n - 1',
          verifyDomain: [0, 1, 2, 3, 4, 5],
          idealLatex: 't_n = 2^n - 1',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 5',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(2^n)',
          evaluator: 'big-o',
          expected: ['O(2^n)'],
          idealLatex: 'O(2^n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Bentuk Persamaan Karakteristik Gabungan',
          explanation: 'Bagian homogen $t_n - 2t_{n-1}$ memberi $(r - 2)$. Bagian non-homogen $1 = 1^n \\cdot 1$ memiliki $b = 1, d = 0$ sehingga memberi $(r - 1)^{0+1}$:',
          mathLatex: '(r - 2)(r - 1) = 0 \\implies r_1 = 2, \\; r_2 = 1',
        },
        {
          title: '2. Solusi Umum & Nilai Tambahan t₁',
          mathLatex: 't_n = c_1 2^n + c_2 1^n = c_1 2^n + c_2, \\qquad t_1 = 2t_0 + 1 = 1',
        },
        {
          title: '3. Cari Konstanta & Solusi Khusus',
          mathLatex:
            '\\begin{aligned} c_1 + c_2 &= 0 \\\\ 2c_1 + c_2 &= 1 \\end{aligned} \\implies c_1 = 1, \\; c_2 = -1 \\implies t_n = 2^n - 1',
        },
      ],
      finalSummaryLatex: 't_n = 2^n - 1 \\in O(2^n)',
    },
    {
      id: 'p10-q6',
      number: 6,
      title: 'Non-Homogen Eksponensial — tₙ - 2tₙ₋₁ = 3ⁿ',
      sourceTag: 'Relasi Linier Non-Homogen',
      typeLabel: 'Guided Solver',
      difficulty: 'Lanjutan',
      prompt:
        'Selesaikan relasi rekurensi linier **non-homogen** dengan ruas kanan berbentuk eksponensial $3^n$ berikut!',
      recurrenceLatex: 't_n - 2t_{n-1} = 3^n \\quad (n \\ge 1), \\qquad t_0 = 1',
      fields: [
        {
          id: 'charEq',
          stepTag: 'Tahap 1',
          label: 'Persamaan Karakteristik Gabungan',
          placeholder: 'Contoh: (r - 2)(r - 3) = 0',
          evaluator: 'characteristic-eq',
          expected: ['(r - 2)(r - 3) = 0', 'r^2 - 5r + 6 = 0'],
          idealLatex: '(r - 2)(r - 3) = 0',
          hint: 'Bagian homogen: (r - 2). Bagian non-homogen 3^n · 1 memiliki b = 3, d = 0 → (r - 3).',
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          label: 'Akar-akar Karakteristik',
          placeholder: 'Contoh: 3, 2',
          evaluator: 'roots',
          expected: ['3, 2'],
          idealLatex: 'r_1 = 3, \\quad r_2 = 2',
        },
        {
          id: 'constants',
          stepTag: 'Tahap 3',
          label: 'Nilai Konstanta (c₁, c₂)',
          placeholder: 'Contoh: 3, -2',
          helperText: 'Hitung dulu t₁ = 2t₀ + 3¹ = 5 untuk menyusun SPLDV.',
          evaluator: 'constant-pair',
          expected: ['3, -2'],
          idealLatex: 'c_1 = 3, \\quad c_2 = -2',
          hint: 'c1 + c2 = 1 dan 3c1 + 2c2 = 5 → c1 = 3, c2 = -2.',
        },
        {
          id: 'closedForm',
          stepTag: 'Tahap 4',
          label: 'Solusi Khusus tₙ',
          placeholder: 'Contoh: 3*3^n - 2*2^n atau 3^(n+1) - 2^(n+1)',
          evaluator: 'algebra-n',
          expected: ['3*3^n - 2*2^n', '3^(n+1) - 2^(n+1)'],
          verifyExpr: '3^(n+1) - 2^(n+1)',
          verifyDomain: [0, 1, 2, 3, 4],
          idealLatex: 't_n = 3 \\cdot 3^n - 2 \\cdot 2^n = 3^{n+1} - 2^{n+1}',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 5',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(3^n)',
          evaluator: 'big-o',
          expected: ['O(3^n)'],
          idealLatex: 'O(3^n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Karakteristik Gabungan',
          explanation: 'Ruas kanan $3^n \\cdot 1$ mempunyai $b = 3$ dan $d = 0$, sehingga:',
          mathLatex: '(r - 2)(r - 3) = 0 \\implies r_1 = 3, \\; r_2 = 2',
        },
        {
          title: '2. Hitung t₁ & Bentuk SPLDV',
          mathLatex: 't_0 = 1, \\qquad t_1 = 2t_0 + 3^1 = 2(1) + 3 = 5',
          explanation: 'Dari solusi umum $t_n = c_1 3^n + c_2 2^n$:',
        },
        {
          title: '3. Cari c₁ dan c₂',
          mathLatex:
            '\\begin{aligned} c_1 + c_2 &= 1 \\\\ 3c_1 + 2c_2 &= 5 \\end{aligned} \\implies c_1 = 3, \\; c_2 = -2',
        },
        {
          title: '4. Solusi Khusus',
          mathLatex: 't_n = 3 \\cdot 3^n - 2 \\cdot 2^n = 3^{n+1} - 2^{n+1}',
        },
      ],
      finalSummaryLatex: 't_n = 3^{n+1} - 2^{n+1} \\in O(3^n)',
    },
    {
      id: 'p10-q7',
      number: 7,
      title: 'Peubah Variabel — T(n) = 2T(n/2) + n',
      sourceTag: 'Teknik Peubah Variabel',
      typeLabel: 'Guided Solver',
      difficulty: 'Lanjutan',
      prompt:
        'Selesaikan relasi *divide-and-conquer* berikut menggunakan **teknik peubah variabel** (substitusi $n = 2^k$) lalu ubah menjadi relasi rekurensi linier non-homogen!',
      recurrenceLatex:
        'T(n) = \\begin{cases} 1, & \\text{jika } n = 1 \\\\ 2T\\!\\left(\\dfrac{n}{2}\\right) + n, & \\text{jika } n > 1 \\end{cases}',
      fields: [
        {
          id: 'subVar',
          stepTag: 'Tahap 1',
          label: 'Pemisalan Variabel n dalam k',
          placeholder: 'Contoh: n = 2^k',
          evaluator: 'substitution-var',
          expected: ['n = 2^k', '2^k'],
          idealLatex: 'n = 2^k \\iff k = \\log_2 n',
          hint: 'Karena n dibagi 2 di setiap rekursi, misalkan n = 2^k.',
        },
        {
          id: 'transformedRec',
          stepTag: 'Tahap 2',
          label: 'Relasi Linier dalam tₖ = T(2^k)',
          placeholder: 'Contoh: t_k = 2t_{k-1} + 2^k',
          helperText: 'Bisa ditulis 2t(k-1) + 2^k atau t_k = 2t_{k-1} + 2^k.',
          evaluator: 'recurrence',
          expected: ['t(k) = 2t(k-1) + 2^k'],
          idealLatex: 't_k = 2t_{k-1} + 2^k \\iff t_k - 2t_{k-1} = 2^k',
          hint: 'Substitusikan n = 2^k dan n/2 = 2^(k-1), lalu ganti T(2^k) dengan t_k.',
        },
        {
          id: 'charEq',
          stepTag: 'Tahap 3',
          label: 'Persamaan Karakteristik Gabungan',
          placeholder: 'Contoh: (r - 2)^2 = 0 atau r^2 - 4r + 4 = 0',
          evaluator: 'characteristic-eq',
          expected: ['(r - 2)^2 = 0', 'r^2 - 4r + 4 = 0'],
          idealLatex: '(r - 2)(r - 2) = (r - 2)^2 = 0',
          hint: 'Bagian homogen (r - 2), bagian non-homogen 2^k juga menghasilkan faktor (r - 2).',
        },
        {
          id: 'closedK',
          stepTag: 'Tahap 4',
          label: 'Solusi Khusus dalam k (tₖ)',
          placeholder: 'Contoh: 2^k + k*2^k atau (k+1)*2^k',
          evaluator: 'algebra-k',
          expected: ['2^k + k*2^k', '(k+1)*2^k'],
          verifyExpr: '(k + 1) * 2^k',
          verifyDomain: [0, 1, 2, 3, 4],
          idealLatex: 't_k = 2^k + k \\cdot 2^k = (k + 1)2^k',
          hint: 'Gunakan Teorema 2: t_k = c1·2^k + c2·k·2^k dengan t_0 = 1 dan t_1 = 4.',
        },
        {
          id: 'closedN',
          stepTag: 'Tahap 5',
          label: 'Solusi Akhir T(n) setelah substitusi balik',
          placeholder: 'Contoh: n + n log2 n',
          evaluator: 'algebra-n',
          expected: ['n + n*log2(n)', 'n*(log2(n) + 1)'],
          verifyExpr: 'n + n * log2(n)',
          verifyDomain: [1, 2, 4, 8, 16],
          idealLatex: 'T(n) = n + n\\log_2 n = n(\\log_2 n + 1)',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 6',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(n log n)',
          evaluator: 'big-o',
          expected: ['O(n log n)'],
          idealLatex: 'O(n \\log n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Terapkan Peubah Variabel n = 2^k',
          explanation: 'Definisikan $t_k = T(2^k)$ dengan kondisi awal $t_0 = T(1) = 1$. Maka:',
          mathLatex: 't_k = 2t_{k-1} + 2^k \\implies t_k - 2t_{k-1} = 2^k',
        },
        {
          title: '2. Persamaan Karakteristik Gabungan (Akar Ganda)',
          mathLatex: '(r - 2)(r - 2) = (r - 2)^2 = 0 \\implies r = 2 \\text{ (multiplisitas 2)}',
        },
        {
          title: '3. Cari Konstanta dari t₀ = 1 dan t₁ = 2(1) + 2 = 4',
          mathLatex:
            '\\begin{aligned} t_k &= c_1 2^k + c_2 k 2^k \\\\ k=0 &: \\; 1 = c_1 \\\\ k=1 &: \\; 4 = 2c_1 + 2c_2 \\implies 4 = 2 + 2c_2 \\implies c_2 = 1 \\end{aligned}',
        },
        {
          title: '4. Substitusi Balik 2^k = n dan k = log₂ n',
          mathLatex: 't_k = 2^k + k \\cdot 2^k \\implies T(n) = n + n \\log_2 n \\in O(n \\log n)',
        },
      ],
      finalSummaryLatex: 'T(n) = n + n\\log_2 n \\in O(n\\log n)',
    },
  ],
};
