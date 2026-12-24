import type { ModuleDefinition } from '../types/study';

export const clo3Data: ModuleDefinition = {
  id: 'clo-3',
  code: 'CLO 3',
  weekBadge: 'Week 9–10',
  boardTitle: 'CLO 3 Board',
  title: 'CLO 3 (Week 9–10): Analisis Rekursif, Substitusi & Karakteristik Homogen',
  shortDescription:
    '5 Langkah Analisis Rekursif, Metode Substitusi Mundur & Induksi Matematika (fac, power, BinRec), serta Relasi Rekurensi Linier Homogen (Teorema 1 Akar Berbeda & Teorema 2 Akar Ganda).',
  tags: ['5 Langkah Rekursif', 'Substitusi & Induksi', 'Homogen Teorema 1–2', 'Soal UAS'],
  slideReference: 'Week 9–10 • [AKA] 03a (Slide 1–30) & Referensi UAS 2024–2026',
  sections: [
    {
      id: 'clo3-5-langkah',
      number: '01',
      title: '5 Langkah Umum Penentuan Kompleksitas Algoritma Rekursif',
      subtitle: 'Kerangka sistematis dari pseudocode rekursif menuju kelas kompleksitas (Slide 4)',
      intro:
        'Pada UAS AKA, soal analisis algoritma rekursif hampir selalu menanyakan **task algoritma**, **operasi dasar**, **relasi rekurensi & kondisi awal**, lalu penyelesaian untuk mendapatkan **bentuk tertutup $T(n)$** dan **kelas kompleksitas $\\Theta(\\dots)$ / $O(\\dots)$**.',
      diagramId: 'five-steps-flow',
      bulletPoints: [
        {
          title: '1. Tentukan parameter yang merupakan ukuran input',
          description:
            'Identifikasi variabel yang mencerminkan besarnya masalah, misalnya bilangan bulat $n$, jumlah piring/keping $n$, atau panjang subarray $N = n - m + 1$.',
        },
        {
          title: '2. Identifikasi operasi dasar algoritma',
          description:
            'Pilih operasi yang paling dominan dan selalu dieksekusi pada bagian rekursif: perkalian (`*`), penjumlahan (`+`), perbandingan (`>`/`<`), atau pemindahan keping (`output`).',
        },
        {
          title: '3. Tentukan kasus terbaik, terburuk, dan rata-rata (jika ada)',
          description:
            'Periksa apakah jumlah eksekusi operasi dasar bergantung pada isi input atau hanya pada ukuran $n$. Jika hanya bergantung pada $n$, tidak perlu dipisah per kasus.',
        },
        {
          title: '4. Tentukan relasi rekurensi dan kondisi awal untuk $C(n)$ / $T(n)$',
          description:
            'Tuliskan banyaknya operasi dasar pada *base case* (misal $T(0)=0$ atau $T(1)=0$) serta rumus rekursif untuk $n > n_0$.',
          mathLatex:
            'T(n) = \\begin{cases} c_0, & \\text{jika } n = n_0 \\text{ (kondisi basis)} \\\\ a \\cdot T(f(n)) + g(n), & \\text{jika } n > n_0 \\end{cases}',
        },
        {
          title: '5. Selesaikan persamaan rekurensi untuk mendapatkan order of growth',
          description:
            'Gunakan **Substitusi Mundur** (unfolding), **Induksi Matematika**, atau **Persamaan Karakteristik** untuk memperoleh solusi tertutup dan kelas asimtotiknya.',
        },
      ],
    },
    {
      id: 'clo3-contoh-inti',
      number: '02',
      title: 'Contoh Kasus Inti: fac(n), power(x, n), dan BinRec(n)',
      subtitle: 'Induksi Matematika, Substitusi Mundur, dan trik pemisalan n = 2^k (Slide 5–17)',
      examples: [
        {
          title: 'Contoh 1: Faktorial Rekursif — fac(n)',
          badge: 'Slide 5–7',
          pseudocode: `function fac(n)
  comment Return n! untuk bilangan bulat tak negatif n
  if n = 0 return 1
  else return fac(n-1) * n`,
          summaryPoints: [
            'Ukuran input $\\rightarrow n$, Operasi dasar $\\rightarrow$ perkalian (`*`).',
            'Misalkan $C(n) =$ banyaknya perkalian dieksekusi untuk input $n$.',
          ],
          recurrenceLatex:
            'C(n) = \\begin{cases} 0, & \\text{jika } n = 0 \\\\ C(n - 1) + 1, & \\text{jika } n > 0 \\end{cases}',
          diagramId: 'linear-recursion-chain',
          methods: [
            {
              title: 'Cara 1: Tebak Pola + Pembuktian Induksi Matematika',
              steps: [
                {
                  label: 'Pola awal',
                  math: 'C(0) = 0, \\quad C(1) = 1, \\quad C(2) = 2, \\quad C(3) = 3 \\implies C(n) = n',
                },
                {
                  label: 'Bukti Induksi',
                  note: '**Basis** ($n=0$): $C(0) = 0 = n$. **Hipotesis**: misalkan $C(k) = k$ untuk suatu $k \\ge 0$. **Langkah induksi**: $C(k+1) = C(k) + 1 = k + 1 \\; \\blacksquare$.',
                },
              ],
            },
            {
              title: 'Cara 2: Substitusi Mundur (Backward Substitution)',
              steps: [
                {
                  math: '\\begin{aligned} C(n) &= C(n-1) + 1 = C(n-2) + 2 = \\dots = C(n-i) + i \\\\ &= C(0) + n = n \\quad (\\text{saat } n - i = 0 \\implies i = n) \\end{aligned}',
                },
              ],
            },
          ],
          conclusionLatex: 'C(n) = n \\in \\Theta(n)',
        },
        {
          title: 'Contoh 2: Perpangkatan — power(x, n) & Digit Biner — BinRec(n)',
          badge: 'Slide 14–17',
          pseudocode: `function BinRec(n)
  comment Return banyaknya digit representasi biner untuk bilangan bulat positif n
  if n = 1 return 1
  else return BinRec(⌊n/2⌋) + 1`,
          summaryPoints: [
            'Pada `power(x, n)`: $M(n) = M(n-1) + 1$ dengan $M(0) = 0 \\implies M(n) = n \\in O(n)$.',
            'Pada `BinRec(n)`: ukuran input $n$, operasi dasar penjumlahan (`+`), $A(1) = 0$, $A(n) = A(\\lfloor n/2 \\rfloor) + 1$.',
          ],
          recurrenceLatex:
            'A(n) = \\begin{cases} 0, & \\text{jika } n = 1 \\\\ A(\\lfloor n/2 \\rfloor) + 1, & \\text{jika } n > 1 \\end{cases}',
          diagramId: 'binrec-halving',
          methods: [
            {
              title: 'Trik Pemisalan n = 2^k untuk Menghilangkan Floor',
              steps: [
                {
                  note: 'Misalkan $n = 2^k$ untuk $k \\in \\mathbb{Z}^+$, sehingga $k = \\log_2 n$:',
                  math: '\\begin{aligned} A(2^k) &= A(2^{k-1}) + 1 = A(2^{k-2}) + 2 = \\dots = A(2^{k-i}) + i \\\\ &= A(2^{k-k}) + k = A(1) + k = k = \\log_2 n \\end{aligned}',
                },
              ],
            },
          ],
          conclusionLatex: 'A(n) = \\log_2 n \\in \\Theta(\\log n)',
        },
      ],
    },
    {
      id: 'clo3-substitusi-lanjutan',
      number: '03',
      title: 'Teknik Substitusi Lanjutan (Deret Aritmetika, Harmonik & Geometri)',
      subtitle: 'Penjabaran pola suku ke-i hingga menyentuh kondisi basis (Slide 10–13 & UAS)',
      intro:
        'Saat mengerjakan soal UAS bertipe **Teknik Substitusi**, tuliskan penjabaran minimal 3 langkah, generalisasi ke langkah ke-$i$, substitusi kondisi basis untuk menemukan nilai $i$, lalu sederhanakan deretnya.',
      examples: [
        {
          title: 'Contoh Slide 10–13: Deret Aritmetika & Deret Harmonik',
          badge: 'Slide 10–13',
          methods: [
            {
              title: 'Kasus A — Deret Aritmetika: t(n) = t(n-1) + n, t(1) = 1',
              steps: [
                {
                  math: '\\begin{aligned} t(n) &= t(n-1) + n = t(n-2) + (n-1) + n = \\dots \\\\ &= t(1) + 2 + \\dots + (n-1) + n = 1 + 2 + \\dots + n = \\frac{1}{2}n(n+1) \\in \\Theta(n^2) \\end{aligned}',
                },
              ],
            },
            {
              title: 'Kasus B — Deret Harmonik: t(n) = t(n-1) + 2/n, t(1) = 0',
              steps: [
                {
                  note: 'Diketahui $\\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{n} \\approx \\ln n$:',
                  math: 't(n) = t(1) + \\frac{2}{2} + \\frac{2}{3} + \\dots + \\frac{2}{n} = 2\\left(\\frac{1}{2} + \\dots + \\frac{1}{n}\\right) = 2\\ln n \\in \\Theta(\\log n)',
                },
              ],
            },
          ],
          diagramId: 'recursion-tree-divide',
        },
      ],
      callout: {
        title: 'Rumus Deret Wajib Masuk Cheat-Sheet UAS',
        body: 'Ujian AKA bersifat *open cheat-sheet*! Pastikan 4 identitas deret ini ada di catatanmu:',
        mathLatex:
          '\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}, \\quad \\sum_{j=0}^{k} 2^j = 2^{k+1} - 1, \\quad \\sum_{j=0}^{k-1} r^j = \\frac{r^k - 1}{r - 1}, \\quad \\sum_{i=2}^{n} \\frac{1}{i} \\approx \\ln n',
      },
    },
    {
      id: 'clo3-homogen-t1',
      number: '04',
      title: 'Relasi Rekurensi Linier Homogen & Teorema 1 (Akar Berbeda)',
      subtitle: 'Mengubah relasi koefisien konstan menjadi polinomial karakteristik (Slide 21–28)',
      intro:
        'Relasi rekurensi linier homogen memiliki bentuk $a_0 t_n + a_1 t_{n-1} + \\dots + a_k t_{n-k} = 0$ (semua $a_i$ konstan, setiap $t_i$ berpangkat 1, dan ruas kanan $= 0$). Jika indeks terendah $n - k$, maka derajat persamaan karakteristiknya adalah $k$.',
      keyFormulaLatex:
        'a_0 t_n + a_1 t_{n-1} + \\dots + a_k t_{n-k} = 0 \\;\\Longrightarrow\\; a_0 r^k + a_1 r^{k-1} + \\dots + a_k r^0 = 0',
      keyFormulaCaption: 'Teorema 1: Jika akar r₁, ..., rₖ semua berbeda ⟹ tₙ = c₁r₁ⁿ + c₂r₂ⁿ + ... + cₖrₖⁿ',
      diagramId: 'characteristic-flow',
      examples: [
        {
          title: 'Contoh Lengkap Slide 27–28: tₙ - 3tₙ₋₁ - 4tₙ₋₂ = 0',
          badge: 'Slide 27–28',
          recurrenceLatex: 't_n - 3t_{n-1} - 4t_{n-2} = 0 \\quad (n > 1), \\qquad t_0 = 0, \\; t_1 = 1',
          methods: [
            {
              title: '5 Langkah Metode Persamaan Karakteristik',
              steps: [
                { label: '1. Persamaan karakteristik & akar', math: 'r^2 - 3r - 4 = 0 \\implies (r - 4)(r + 1) = 0 \\implies r_1 = 4, \\; r_2 = -1' },
                { label: '2. Solusi umum (Teorema 1)', math: 't_n = c_1 \\cdot 4^n + c_2 \\cdot (-1)^n' },
                {
                  label: '3. Cari konstanta dari t₀ dan t₁',
                  math: '\\begin{aligned} n=0 &: \\; 0 = c_1 + c_2 \\\\ n=1 &: \\; 1 = 4c_1 - c_2 \\end{aligned} \\implies 5c_1 = 1 \\implies c_1 = \\frac{1}{5}, \\; c_2 = -\\frac{1}{5}',
                },
                { label: '4. Solusi khusus', math: 't_n = \\frac{1}{5} \\cdot 4^n - \\frac{1}{5} \\cdot (-1)^n' },
              ],
            },
          ],
          conclusionLatex: 't_n = \\frac{1}{5} \\cdot 4^n - \\frac{1}{5} \\cdot (-1)^n \\in \\Theta(4^n)',
        },
      ],
    },
    {
      id: 'clo3-homogen-t2',
      number: '05',
      title: 'Teorema 2: Akar Ganda (Multiplisitas m)',
      subtitle: 'Solusi ketika persamaan karakteristik memiliki akar kembar (Slide 30)',
      intro:
        'Jika suatu akar $r$ muncul sebanyak $m$ kali, maka $r^n, n r^n, n^2 r^n, \\dots, n^{m-1} r^n$ semuanya merupakan solusi bebas linier dari persamaan rekurensi tersebut.',
      keyFormulaLatex: 't_n = c_1 r^n + c_2 n r^n + c_3 n^2 r^n + \\dots + c_m n^{m-1} r^n',
      keyFormulaCaption: 'Teorema 2 — Akar ganda r dengan multiplisitas m (Slide 30)',
      examples: [
        {
          title: 'Contoh Akar Ganda: tₙ = 6tₙ₋₁ - 9tₙ₋₂',
          badge: 'Slide 29–30',
          recurrenceLatex: 't_n - 6t_{n-1} + 9t_{n-2} = 0 \\quad (n > 1), \\qquad t_0 = 0, \\; t_1 = 1',
          methods: [
            {
              title: 'Penyelesaian dengan Teorema 2',
              steps: [
                { label: '1. Faktorisasi', math: 'r^2 - 6r + 9 = (r - 3)^2 = 0 \\implies r_1 = r_2 = 3 \\text{ (multiplisitas 2)}' },
                { label: '2. Solusi umum', math: 't_n = c_1 \\cdot 3^n + c_2 \\cdot n \\cdot 3^n' },
                {
                  label: '3. Cari konstanta',
                  math: 'n=0 \\implies c_1 = 0; \\qquad n=1 \\implies 1 = 0 + 3c_2 \\implies c_2 = \\frac{1}{3}',
                },
              ],
            },
          ],
          conclusionLatex: 't_n = \\frac{1}{3} n \\cdot 3^n = n \\cdot 3^{n-1} \\in \\Theta(n \\cdot 3^n)',
        },
      ],
    },
  ],
  questions: [
    {
      id: 'clo3-q1',
      number: 1,
      title: 'Analisis Algoritma Secret — Teknik Substitusi',
      sourceTag: 'UAS Ganjil 2025/2026 • Soal 1 (27 poin)',
      typeLabel: 'Analisis UAS',
      difficulty: 'Menengah',
      prompt:
        'Perhatikan pseudocode algoritma `Secret` di bawah ini (soal asli UAS AKA TA 2025/2026). Tentukan **task** yang dilakukan algoritma, **operasi dasar**, **relasi rekurensi**, lalu hitung $T(n)$ menggunakan **metode substitusi** beserta kelas kompleksitasnya!',
      pseudocode: `function Secret (input A: array of integer [1..n], n: integer) -> integer
  nilai_1, nilai_2: integer {kamus}
  if (n == 1) then
    return A[1]
  else
    if (n == 2) then
      if (A[1] > A[2]) then
        return A[2]
      else
        return A[1]
    else
      mid = n div 2
      nilai_1 = Secret(A[1..mid], n/2)
      nilai_2 = Secret(A[mid + 1..n], n/2)
      if (nilai_1 > nilai_2) then
        return nilai_2
      else
        return nilai_1`,
      fields: [
        {
          id: 'task',
          stepTag: 'Poin a',
          rubricPoints: 7,
          label: 'Apa task yang dilakukan algoritma Secret?',
          placeholder: 'Contoh: mencari nilai terkecil pada array A',
          evaluator: 'concept',
          expected: ['terkecil', 'minimum', 'min', 'nilai terkecil', 'nilai minimum', 'paling kecil'],
          idealLatex: '\\text{Mencari nilai terkecil (minimum) pada array } A \\text{ dengan divide-and-conquer}',
          hint: 'Perhatikan jika nilai_1 > nilai_2 maka dikembalikan nilai_2 (yang lebih kecil).',
        },
        {
          id: 'basicOp',
          stepTag: 'Poin b1',
          rubricPoints: 2,
          label: 'Operasi Dasar Algoritma',
          placeholder: 'Contoh: perbandingan (nilai_1 > nilai_2)',
          evaluator: 'concept',
          expected: ['perbandingan', 'banding', 'compare', 'comparison', '>'],
          idealLatex: '\\text{Operasi perbandingan } (\\texttt{nilai\\_1 > nilai\\_2})',
        },
        {
          id: 'baseCase',
          stepTag: 'Poin b2',
          rubricPoints: 1,
          label: 'Kondisi Basis T(1) dan T(2)',
          placeholder: 'Contoh: T(1) = 0, T(2) = 1',
          evaluator: 'base-case',
          expected: ['T(1) = 0, T(2) = 1', 'T(1) = 0'],
          idealLatex: 'T(1) = 0, \\quad T(2) = 1',
          hint: 'Saat n = 1 tidak ada perbandingan elemen (0); saat n = 2 ada 1 perbandingan A[1] > A[2].',
        },
        {
          id: 'recurrence',
          stepTag: 'Poin b3',
          rubricPoints: 2,
          label: 'Relasi Rekurensi untuk n > 2',
          placeholder: 'Contoh: T(n) = 2T(n/2) + 1',
          evaluator: 'recurrence',
          expected: ['T(n) = 2T(n/2) + 1'],
          idealLatex: 'T(n) = 2T\\!\\left(\\frac{n}{2}\\right) + 1',
          hint: 'Ada 2 panggilan rekursif berukuran n/2 ditambah 1 operasi perbandingan nilai_1 > nilai_2.',
        },
        {
          id: 'closedForm',
          stepTag: 'Poin c1',
          rubricPoints: 10,
          label: 'Solusi Tertutup T(n) (dengan Substitusi, n = 2^i)',
          placeholder: 'Contoh: n - 1',
          evaluator: 'algebra-n',
          expected: ['n - 1'],
          verifyExpr: 'n - 1',
          verifyDomain: [1, 2, 4, 8, 16],
          idealLatex: 'T(n) = n - 1',
          hint: '2^i T(n/2^i) + (2^(i-1) + ... + 2^0). Substitusi T(1) = 0 saat n = 2^i menghasilkan 2^i - 1 = n - 1.',
        },
        {
          id: 'bigO',
          stepTag: 'Poin c2',
          rubricPoints: 5,
          label: 'Kelas Kompleksitas (Big-Theta / Big-O)',
          placeholder: 'Contoh: Theta(n) atau O(n)',
          evaluator: 'big-o',
          expected: ['Theta(n)', 'O(n)'],
          idealLatex: '\\Theta(n)',
        },
      ],
      solutionSteps: [
        {
          title: 'a) Task Algoritma',
          explanation:
            'Mencari **nilai terkecil (minimum)** pada array of integer $A[1..n]$ dengan membagi dua array pada tiap panggilan rekursif lalu membandingkan hasil kedua belahan.',
        },
        {
          title: 'b) Operasi Dasar & Relasi Rekurensi',
          explanation: 'Operasi dasar adalah **perbandingan elemen** (`nilai_1 > nilai_2`):',
          mathLatex:
            'T(n) = \\begin{cases} 0, & n = 1 \\\\ 1, & n = 2 \\\\ 2T\\!\\left(\\dfrac{n}{2}\\right) + 1, & n > 2 \\end{cases}',
        },
        {
          title: 'c) Penyelesaian dengan Teknik Substitusi',
          mathLatex:
            '\\begin{aligned} T(n) &= 2T\\!\\left(\\frac{n}{2}\\right) + 1 \\\\ &= 2\\left[2T\\!\\left(\\frac{n}{4}\\right) + 1\\right] + 1 = 4T\\!\\left(\\frac{n}{4}\\right) + 2 + 1 \\\\ &= 8T\\!\\left(\\frac{n}{8}\\right) + 4 + 2 + 1 \\\\ &\\;\\;\\vdots \\\\ &= 2^i T\\!\\left(\\frac{n}{2^i}\\right) + 2^{i-1} + 2^{i-2} + \\dots + 2^0 \\end{aligned}',
        },
        {
          title: 'Substitusi Kondisi Basis T(1) = 0 (n = 2^i)',
          mathLatex:
            'T(n) = n \\cdot T(1) + \\sum_{j=0}^{i-1} 2^j = n(0) + (2^i - 1) = n - 1 \\in \\Theta(n)',
        },
      ],
      finalSummaryLatex: 'T(n) = n - 1 \\in \\Theta(n)',
    },
    {
      id: 'clo3-q2',
      number: 2,
      title: 'Memindahkan Tumpukan Piring (Menara Hanoi)',
      sourceTag: 'UAS 2024/2025 Soal 1 & Latihan 1 Slide 18',
      typeLabel: 'Analisis UAS',
      difficulty: 'Menengah',
      prompt:
        'Seorang pekerja restoran harus memindahkan $n$ buah piring terurut (piring kecil selalu di atas piring besar) dari baskom (1) ke baskom (3) dengan bantuan baskom (2), satu piring per langkah. Selesaikan dengan **metode substitusi** dan hitung banyaknya pemindahan untuk **$n = 9$ piring**!',
      pseudocode: `procedure Move(n, first, temp, last)
  comment memindahkan n piring dari baskom first ke last memakai bantuan temp
  if n = 1
    output "Move one disk from" first "to" last
  else
    Move(n-1, first, last, temp)
    output "Move one disk from" first "to" last
    Move(n-1, temp, first, last)`,
      fields: [
        {
          id: 'basicOp',
          stepTag: 'Poin a',
          rubricPoints: 3,
          label: 'Operasi Dasar Permasalahan',
          placeholder: 'Contoh: pemindahan piring / output',
          evaluator: 'concept',
          expected: ['pemindahan', 'pindah', 'piring', 'output', 'move', 'disk', 'keping'],
          idealLatex: '\\text{Pemindahan satu buah piring (operasi } \\texttt{output}\\text{)}',
        },
        {
          id: 'baseCase',
          stepTag: 'Poin b1',
          rubricPoints: 2,
          label: 'Kondisi Awal T(1)',
          placeholder: 'Contoh: T(1) = 1',
          evaluator: 'base-case',
          expected: ['T(1) = 1', 'M(1) = 1', '1'],
          idealLatex: 'T(1) = 1',
        },
        {
          id: 'recurrence',
          stepTag: 'Poin b2',
          rubricPoints: 3,
          label: 'Relasi Rekurensi untuk n > 1',
          placeholder: 'Contoh: T(n) = 2T(n-1) + 1',
          evaluator: 'recurrence',
          expected: ['T(n) = 2T(n-1) + 1'],
          idealLatex: 'T(n) = 2T(n - 1) + 1',
        },
        {
          id: 'closedForm',
          stepTag: 'Poin c',
          rubricPoints: 9,
          label: 'Hasil Perhitungan T(n) dengan Substitusi',
          placeholder: 'Contoh: 2^n - 1',
          evaluator: 'algebra-n',
          expected: ['2^n - 1'],
          verifyExpr: '2^n - 1',
          verifyDomain: [1, 2, 3, 4, 5],
          idealLatex: 'T(n) = 2^n - 1',
          hint: 'Substitusi berhenti saat n - i = 1 ⟹ i = n - 1, sehingga 2^(n-1)T(1) + 2^(n-1) - 1 = 2^n - 1.',
        },
        {
          id: 'eval9',
          stepTag: 'Poin d',
          rubricPoints: 3,
          label: 'Banyaknya Pemindahan untuk n = 9 piring',
          placeholder: 'Contoh: 511',
          helperText: 'Hitung nilai T(9) = 2^9 - 1.',
          evaluator: 'number',
          expected: ['511', '2^9 - 1'],
          idealLatex: 'T(9) = 2^9 - 1 = 511 \\text{ kali pemindahan}',
          hint: '2^9 = 512, jadi 2^9 - 1 = 511.',
        },
        {
          id: 'bigO',
          stepTag: 'Kompleksitas',
          label: 'Kelas Kompleksitas (Big-Theta / Big-O)',
          placeholder: 'Contoh: Theta(2^n) atau O(2^n)',
          evaluator: 'big-o',
          expected: ['Theta(2^n)', 'O(2^n)'],
          idealLatex: '\\Theta(2^n)',
        },
      ],
      solutionSteps: [
        {
          title: 'a & b) Operasi Dasar & Relasi Rekurensi',
          explanation:
            'Operasi dasar: **pemindahan piring**. Tahapan: pindahkan $(n-1)$ piring ke baskom bantu, pindahkan 1 piring terbesar ke tujuan, lalu pindahkan $(n-1)$ piring ke tujuan:',
          mathLatex:
            'T(n) = \\begin{cases} 1, & n = 1 \\\\ 2T(n - 1) + 1, & n > 1 \\end{cases}',
        },
        {
          title: 'c) Substitusi Mundur (Teliti di langkah n - i = 1 ⟹ i = n - 1!)',
          mathLatex:
            '\\begin{aligned} T(n) &= 2T(n-1) + 1 = 2^2 T(n-2) + 2 + 1 = \\dots \\\\ &= 2^i T(n-i) + 2^{i-1} + \\dots + 2^0 \\\\ &= 2^{n-1} T(1) + \\sum_{j=0}^{n-2} 2^j \\quad (\\text{substitusi } i = n - 1) \\\\ &= 2^{n-1}(1) + (2^{n-1} - 1) = 2^n - 1 \\end{aligned}',
        },
        {
          title: 'd) Evaluasi untuk n = 9 piring',
          mathLatex: 'T(9) = 2^9 - 1 = 512 - 1 = 511 \\text{ kali pemindahan}',
        },
      ],
      finalSummaryLatex: 'T(n) = 2^n - 1 \\in \\Theta(2^n), \\quad T(9) = 511',
    },
    {
      id: 'clo3-q3',
      number: 3,
      title: 'Penjumlahan Pangkat Tiga — S(n)',
      sourceTag: 'Latihan 2 • Slide 19',
      typeLabel: 'Analisis UAS',
      difficulty: 'Dasar',
      prompt:
        'Analisis kompleksitas algoritma `S(n)` yang menghitung $\\sum_{i=1}^n i^3$ dengan menetapkan **perkalian (`*`)** sebagai operasi dasar.',
      pseudocode: `function S(n)
  comment Return nilai dari Σ(i=1 sampai n) i^3
  if n = 1 return 1
  else return S(n-1) + n * n * n`,
      fields: [
        {
          id: 'inputSize',
          stepTag: 'Langkah 1',
          label: 'Ukuran Input',
          placeholder: 'Contoh: n',
          evaluator: 'concept',
          expected: ['n', 'bilangan n', 'nilai n'],
          idealLatex: 'n',
        },
        {
          id: 'basicOp',
          stepTag: 'Langkah 2',
          label: 'Operasi Dasar',
          placeholder: 'Contoh: perkalian',
          evaluator: 'concept',
          expected: ['perkalian', '*', 'kali', 'multiplication'],
          idealLatex: '\\text{Perkalian } (*)',
        },
        {
          id: 'baseCase',
          stepTag: 'Langkah 4a',
          label: 'Kondisi Awal M(1)',
          placeholder: 'Contoh: M(1) = 0',
          evaluator: 'base-case',
          expected: ['M(1) = 0', 'T(1) = 0', '0'],
          idealLatex: 'M(1) = 0',
        },
        {
          id: 'recurrence',
          stepTag: 'Langkah 4b',
          label: 'Relasi Rekurensi (untuk n > 1)',
          placeholder: 'Contoh: M(n) = M(n-1) + 2',
          evaluator: 'recurrence',
          expected: ['M(n) = M(n-1) + 2'],
          idealLatex: 'M(n) = M(n - 1) + 2',
          hint: 'Terdapat 2 kali perkalian pada n * n * n di setiap panggilan rekursif.',
        },
        {
          id: 'closedForm',
          stepTag: 'Langkah 5a',
          label: 'Solusi Tertutup M(n)',
          placeholder: 'Contoh: 2n - 2',
          evaluator: 'algebra-n',
          expected: ['2n - 2', '2(n-1)'],
          verifyExpr: '2*n - 2',
          verifyDomain: [1, 2, 3, 4, 5],
          idealLatex: 'M(n) = 2n - 2',
        },
        {
          id: 'bigO',
          stepTag: 'Langkah 5b',
          label: 'Kelas Kompleksitas (Big-Theta / Big-O)',
          placeholder: 'Contoh: Theta(n) atau O(n)',
          evaluator: 'big-o',
          expected: ['Theta(n)', 'O(n)'],
          idealLatex: '\\Theta(n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Relasi Rekurensi',
          mathLatex: 'M(n) = \\begin{cases} 0, & n = 1 \\\\ M(n-1) + 2, & n > 1 \\end{cases}',
        },
        {
          title: '2. Substitusi Mundur',
          mathLatex: 'M(n) = M(n-1) + 2 = M(n-i) + 2i = M(1) + 2(n-1) = 2n - 2 \\in \\Theta(n)',
        },
      ],
      finalSummaryLatex: 'M(n) = 2n - 2 \\in \\Theta(n)',
    },
    {
      id: 'clo3-q4',
      number: 4,
      title: 'Divide & Conquer Substitusi — T(n) = 2T(n/2) + n - 1',
      sourceTag: 'Latihan 3 • Slide 20',
      typeLabel: 'Guided Solver',
      difficulty: 'Lanjutan',
      prompt:
        'Misalkan $n = 2^k$ untuk suatu $k \\in \\mathbb{Z}^+$. Selesaikan relasi rekurensi berikut dengan **teknik substitusi** hingga memperoleh bentuk tertutup $T(n)$ dan kelas kompleksitasnya!',
      recurrenceLatex:
        'T(n) = \\begin{cases} 0, & \\text{jika } n = 1 \\\\ 2T\\!\\left(\\dfrac{n}{2}\\right) + n - 1, & \\text{jika } n > 1 \\end{cases}',
      fields: [
        {
          id: 'step2',
          stepTag: 'Langkah 1',
          label: 'Nilai T(2) dan T(4)',
          placeholder: 'Contoh: 1, 5',
          evaluator: 'roots',
          expected: ['1, 5'],
          idealLatex: 'T(2) = 1, \\quad T(4) = 5',
        },
        {
          id: 'closedK',
          stepTag: 'Langkah 2',
          label: 'Bentuk Tertutup T(2^k) dalam k',
          placeholder: 'Contoh: k*2^k - 2^k + 1',
          evaluator: 'algebra-k',
          expected: ['k*2^k - 2^k + 1', '(k-1)*2^k + 1'],
          verifyExpr: 'k * 2^k - 2^k + 1',
          verifyDomain: [0, 1, 2, 3, 4],
          idealLatex: 'T(2^k) = k \\cdot 2^k - 2^k + 1',
        },
        {
          id: 'closedN',
          stepTag: 'Langkah 3',
          label: 'Solusi Akhir T(n)',
          placeholder: 'Contoh: n log2 n - n + 1',
          evaluator: 'algebra-n',
          expected: ['n*log2(n) - n + 1'],
          verifyExpr: 'n * log2(n) - n + 1',
          verifyDomain: [1, 2, 4, 8, 16],
          idealLatex: 'T(n) = n\\log_2 n - n + 1',
        },
        {
          id: 'bigO',
          stepTag: 'Langkah 4',
          label: 'Kelas Kompleksitas',
          placeholder: 'Contoh: Theta(n log n) atau O(n log n)',
          evaluator: 'big-o',
          expected: ['Theta(n log n)', 'O(n log n)'],
          idealLatex: '\\Theta(n \\log n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Substitusi Mundur dengan n = 2^k',
          mathLatex:
            '\\begin{aligned} T(2^k) &= 2T(2^{k-1}) + 2^k - 1 \\\\ &= 2^2 T(2^{k-2}) + 2\\cdot 2^k - (1 + 2) \\\\ &= 2^i T(2^{k-i}) + i \\cdot 2^k - (2^i - 1) \\end{aligned}',
        },
        {
          title: '2. Substitusi Basis i = k (T(1) = 0) & Kembalikan ke n',
          mathLatex: 'T(2^k) = 2^k(0) + k\\cdot 2^k - 2^k + 1 \\implies T(n) = n\\log_2 n - n + 1 \\in \\Theta(n\\log n)',
        },
      ],
      finalSummaryLatex: 'T(n) = n\\log_2 n - n + 1 \\in \\Theta(n\\log n)',
    },
    {
      id: 'clo3-q5',
      number: 5,
      title: 'Homogen Akar Berbeda — T(n) = 5T(n-1) - 6T(n-2)',
      sourceTag: 'UAS Ganjil 2025/2026 • Soal 2 (15 poin)',
      typeLabel: 'Analisis UAS',
      difficulty: 'Dasar',
      prompt:
        'Soal asli UAS AKA TA 2025/2026! Sebuah algoritma rekursif memiliki pola rekurensi linier homogen berikut. Hitung $T(n)$ menggunakan **metode persamaan karakteristik**!',
      recurrenceLatex: 'T(n) = 5T(n - 1) - 6T(n - 2), \\qquad T(0) = 2, \\; T(1) = 7',
      fields: [
        {
          id: 'charEq',
          stepTag: 'Tahap 1',
          rubricPoints: 3,
          label: 'Persamaan Karakteristik',
          placeholder: 'Contoh: r^2 - 5r + 6 = 0',
          evaluator: 'characteristic-eq',
          expected: ['r^2 - 5r + 6 = 0'],
          idealLatex: 'r^2 - 5r + 6 = 0',
          hint: 'Pindah semua suku ke kiri: T(n) - 5T(n-1) + 6T(n-2) = 0.',
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          rubricPoints: 3,
          label: 'Akar-akar Karakteristik (r₁, r₂)',
          placeholder: 'Contoh: 2, 3',
          evaluator: 'roots',
          expected: ['2, 3'],
          idealLatex: 'r_1 = 2, \\quad r_2 = 3',
        },
        {
          id: 'constants',
          stepTag: 'Tahap 3',
          rubricPoints: 4,
          label: 'Nilai Konstanta (c₁, c₂)',
          placeholder: 'Contoh: -1, 3',
          helperText: 'Urutan bebas sesuai urutan akar yang kamu pilih.',
          evaluator: 'constant-pair',
          expected: ['-1, 3'],
          idealLatex: 'c_1 = -1 \\; (\\text{untuk } 2^n), \\quad c_2 = 3 \\; (\\text{untuk } 3^n)',
          hint: 'c1 + c2 = 2 dan 2c1 + 3c2 = 7 → c2 = 3 dan c1 = -1.',
        },
        {
          id: 'closedForm',
          stepTag: 'Tahap 4',
          rubricPoints: 3,
          label: 'Solusi Khusus T(n)',
          placeholder: 'Contoh: 3^(n+1) - 2^n atau -2^n + 3*3^n',
          evaluator: 'algebra-n',
          expected: ['3^(n+1) - 2^n', '3*3^n - 2^n'],
          verifyExpr: '3 * 3^n - 2^n',
          verifyDomain: [0, 1, 2, 3, 4, 5],
          idealLatex: 'T(n) = -2^n + 3 \\cdot 3^n = 3^{n+1} - 2^n',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 5',
          rubricPoints: 2,
          label: 'Kelas Kompleksitas (Big-Theta / Big-O)',
          placeholder: 'Contoh: O(3^n) atau O(3^(n+1))',
          evaluator: 'big-o',
          expected: ['O(3^n)', 'Theta(3^n)', 'O(3^(n+1))'],
          idealLatex: '\\Theta(3^n) \\; (\\text{setara } O(3^{n+1}))',
        },
      ],
      solutionSteps: [
        {
          title: '1. Bentuk Homogen & Persamaan Karakteristik',
          mathLatex: 'T(n) - 5T(n-1) + 6T(n-2) = 0 \\implies r^2 - 5r + 6 = 0 \\implies (r - 2)(r - 3) = 0',
        },
        {
          title: '2. Solusi Umum (Teorema 1 — Akar Berbeda)',
          mathLatex: 'T(n) = c_1 \\cdot 2^n + c_2 \\cdot 3^n',
        },
        {
          title: '3. Substitusi Kondisi Basis T(0) = 2 dan T(1) = 7',
          mathLatex:
            '\\begin{aligned} c_1 + c_2 &= 2 \\implies c_1 = 2 - c_2 \\\\ 2c_1 + 3c_2 &= 7 \\implies 2(2 - c_2) + 3c_2 = 7 \\implies c_2 = 3, \\; c_1 = -1 \\end{aligned}',
        },
        {
          title: '4. Solusi Khusus & Kelas Kompleksitas',
          mathLatex: 'T(n) = -2^n + 3 \\cdot 3^n = 3^{n+1} - 2^n \\in \\Theta(3^n)',
        },
      ],
      finalSummaryLatex: 'T(n) = 3^{n+1} - 2^n \\in \\Theta(3^n)',
    },
    {
      id: 'clo3-q6',
      number: 6,
      title: 'Persamaan Fibonacci — Metode Karakteristik',
      sourceTag: 'Latihan 4 No. 1 • Slide 29',
      typeLabel: 'Guided Solver',
      difficulty: 'Menengah',
      prompt:
        'Carilah solusi tertutup dari persamaan **Fibonacci** $F(n) = F(n-1) + F(n-2)$ dengan $F(0)=0, F(1)=1$ menggunakan persamaan karakteristik!',
      recurrenceLatex: 'F(n) - F(n - 1) - F(n - 2) = 0 \\quad (n > 1), \\qquad F(0) = 0, \\; F(1) = 1',
      fields: [
        {
          id: 'charEq',
          stepTag: 'Tahap 1',
          label: 'Persamaan Karakteristik',
          placeholder: 'Contoh: r^2 - r - 1 = 0',
          evaluator: 'characteristic-eq',
          expected: ['r^2 - r - 1 = 0'],
          idealLatex: 'r^2 - r - 1 = 0',
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          label: 'Akar-akar Karakteristik (r₁, r₂)',
          placeholder: 'Contoh: (1+sqrt(5))/2, (1-sqrt(5))/2',
          helperText: 'Bisa ditulis dengan sqrt(5) atau pendekatan desimal 1.618, -0.618.',
          evaluator: 'roots',
          expected: ['(1+sqrt(5))/2, (1-sqrt(5))/2', '1.618, -0.618'],
          idealLatex: 'r_1 = \\frac{1+\\sqrt{5}}{2}, \\quad r_2 = \\frac{1-\\sqrt{5}}{2}',
        },
        {
          id: 'constants',
          stepTag: 'Tahap 3',
          label: 'Konstanta (c₁, c₂)',
          placeholder: 'Contoh: 1/sqrt(5), -1/sqrt(5)',
          evaluator: 'constant-pair',
          expected: ['1/sqrt(5), -1/sqrt(5)', '0.4472, -0.4472'],
          idealLatex: 'c_1 = \\frac{1}{\\sqrt{5}}, \\quad c_2 = -\\frac{1}{\\sqrt{5}}',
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
          label: 'Kelas Kompleksitas',
          placeholder: 'Contoh: Theta(1.618^n) atau O(phi^n)',
          evaluator: 'big-o',
          expected: ['O(1.618^n)', 'O(phi^n)', 'O(((1+sqrt(5))/2)^n)'],
          idealLatex: '\\Theta\\!\\left(\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n\\right) \\approx \\Theta(1.618^n)',
        },
      ],
      solutionSteps: [
        { title: '1. Persamaan Karakteristik & Rumus ABC', mathLatex: 'r^2 - r - 1 = 0 \\implies r_{1,2} = \\frac{1 \\pm \\sqrt{5}}{2}' },
        {
          title: '2. Konstanta & Rumus Binet',
          mathLatex:
            'c_1 = \\frac{1}{\\sqrt{5}}, \\; c_2 = -\\frac{1}{\\sqrt{5}} \\implies F(n) = \\frac{1}{\\sqrt{5}}\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n - \\frac{1}{\\sqrt{5}}\\left(\\frac{1-\\sqrt{5}}{2}\\right)^n',
        },
      ],
      finalSummaryLatex: 'F(n) \\in \\Theta\\!\\left(\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n\\right)',
    },
    {
      id: 'clo3-q7',
      number: 7,
      title: 'Homogen Akar Berbeda — tₙ = 4tₙ₋₁ - 3tₙ₋₂',
      sourceTag: 'Latihan 4 No. 2.1 • Slide 29',
      typeLabel: 'Guided Solver',
      difficulty: 'Dasar',
      prompt: 'Selesaikan relasi rekurensi linier homogen berikut menggunakan Teorema 1!',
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
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          label: 'Akar-akar Karakteristik',
          placeholder: 'Contoh: 3, 1',
          evaluator: 'roots',
          expected: ['3, 1'],
          idealLatex: 'r_1 = 3, \\quad r_2 = 1',
        },
        {
          id: 'constants',
          stepTag: 'Tahap 3',
          label: 'Konstanta (c₁, c₂)',
          placeholder: 'Contoh: 1/2, -1/2',
          evaluator: 'constant-pair',
          expected: ['1/2, -1/2'],
          idealLatex: 'c_1 = \\frac{1}{2}, \\quad c_2 = -\\frac{1}{2}',
        },
        {
          id: 'closedForm',
          stepTag: 'Tahap 4',
          label: 'Solusi Khusus tₙ',
          placeholder: 'Contoh: (3^n - 1)/2',
          evaluator: 'algebra-n',
          expected: ['(3^n - 1)/2', '(1/2)*3^n - 1/2'],
          verifyExpr: '(3^n - 1) / 2',
          verifyDomain: [0, 1, 2, 3, 4, 5],
          idealLatex: 't_n = \\frac{3^n - 1}{2}',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 5',
          label: 'Kelas Kompleksitas',
          placeholder: 'Contoh: Theta(3^n)',
          evaluator: 'big-o',
          expected: ['Theta(3^n)', 'O(3^n)'],
          idealLatex: '\\Theta(3^n)',
        },
      ],
      solutionSteps: [
        { title: '1. Karakteristik & Akar', mathLatex: 'r^2 - 4r + 3 = (r-3)(r-1) = 0 \\implies r_1 = 3, \\; r_2 = 1' },
        { title: '2. Konstanta & Solusi Khusus', mathLatex: 'c_1 + c_2 = 0, \\; 3c_1 + c_2 = 1 \\implies c_1 = \\frac{1}{2}, \\; c_2 = -\\frac{1}{2} \\implies t_n = \\frac{3^n - 1}{2}' },
      ],
      finalSummaryLatex: 't_n = \\frac{3^n - 1}{2} \\in \\Theta(3^n)',
    },
    {
      id: 'clo3-q8',
      number: 8,
      title: 'Homogen Akar Ganda — tₙ = 6tₙ₋₁ - 9tₙ₋₂',
      sourceTag: 'Latihan 4 No. 2.2 • Slide 29–30',
      typeLabel: 'Guided Solver',
      difficulty: 'Menengah',
      prompt: 'Selesaikan relasi rekurensi linier homogen berikut menggunakan **Teorema 2 (Akar Ganda)**!',
      recurrenceLatex: 't_n = 6t_{n-1} - 9t_{n-2} \\quad (n > 1), \\qquad t_0 = 0, \\; t_1 = 1',
      fields: [
        {
          id: 'charEq',
          stepTag: 'Tahap 1',
          label: 'Persamaan Karakteristik',
          placeholder: 'Contoh: r^2 - 6r + 9 = 0',
          evaluator: 'characteristic-eq',
          expected: ['r^2 - 6r + 9 = 0'],
          idealLatex: 'r^2 - 6r + 9 = (r - 3)^2 = 0',
        },
        {
          id: 'roots',
          stepTag: 'Tahap 2',
          label: 'Akar Karakteristik (Multiplisitas 2)',
          placeholder: 'Contoh: 3, 3 atau 3',
          evaluator: 'roots',
          expected: ['3, 3', '3'],
          idealLatex: 'r_1 = r_2 = 3',
        },
        {
          id: 'constants',
          stepTag: 'Tahap 3',
          label: 'Konstanta (c₁, c₂) pada c₁·3ⁿ + c₂·n·3ⁿ',
          placeholder: 'Contoh: 0, 1/3',
          evaluator: 'constant-pair',
          expected: ['0, 1/3'],
          idealLatex: 'c_1 = 0, \\quad c_2 = \\frac{1}{3}',
        },
        {
          id: 'closedForm',
          stepTag: 'Tahap 4',
          label: 'Solusi Khusus tₙ',
          placeholder: 'Contoh: n*3^(n-1) atau (1/3)*n*3^n',
          evaluator: 'algebra-n',
          expected: ['n*3^(n-1)', '(1/3)*n*3^n'],
          verifyExpr: 'n * 3^(n - 1)',
          verifyDomain: [0, 1, 2, 3, 4, 5],
          idealLatex: 't_n = \\frac{1}{3}n\\cdot 3^n = n \\cdot 3^{n-1}',
        },
        {
          id: 'bigO',
          stepTag: 'Tahap 5',
          label: 'Kelas Kompleksitas',
          placeholder: 'Contoh: Theta(n * 3^n)',
          evaluator: 'big-o',
          expected: ['Theta(n*3^n)', 'O(n 3^n)'],
          idealLatex: '\\Theta(n \\cdot 3^n)',
        },
      ],
      solutionSteps: [
        { title: '1. Akar Ganda & Teorema 2', mathLatex: '(r - 3)^2 = 0 \\implies t_n = c_1 3^n + c_2 n 3^n' },
        { title: '2. Konstanta & Solusi Khusus', mathLatex: 't_0 = 0 \\implies c_1 = 0; \\quad t_1 = 1 \\implies 3c_2 = 1 \\implies c_2 = \\frac{1}{3} \\implies t_n = n \\cdot 3^{n-1}' },
      ],
      finalSummaryLatex: 't_n = n \\cdot 3^{n-1} \\in \\Theta(n \\cdot 3^n)',
    },
  ],
};
