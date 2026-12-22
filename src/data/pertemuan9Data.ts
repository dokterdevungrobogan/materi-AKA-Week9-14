import type { ModuleDefinition } from '../types/study';

export const pertemuan9Data: ModuleDefinition = {
  id: 'pertemuan-9',
  code: 'MODUL 01',
  boardTitle: 'Pertemuan 9 Board',
  title: 'Pertemuan 9: Analisis Rekursif & Substitusi',
  shortDescription:
    '5 Langkah Analisis Rekursif, Menentukan C(n) & Kondisi Awal, Metode Substitusi, Induksi Matematika, serta contoh fac, power, dan BinRec.',
  tags: ['5 Langkah Rekursif', 'Substitusi Mundur', 'Induksi Matematika', 'fac / power / BinRec'],
  slideReference: 'Slide 1–20 • [AKA] 03a_Mathematical Analysis of Recursive_ID.pdf',
  sections: [
    {
      id: 'p9-5-langkah',
      number: '01',
      title: '5 Langkah Umum Penentuan Kompleksitas Algoritma Rekursif',
      subtitle: 'Kerangka sistematis untuk menerjemahkan pseudocode rekursif menjadi kelas kompleksitas Big-O',
      intro:
        'Berbeda dari algoritma iteratif yang dianalisis dengan notasi sigma $\\sum$, algoritma rekursif dianalisis dengan membentuk **relasi rekurensi** dan **kondisi awal (base case)** terlebih dahulu sebelum diselesaikan menjadi bentuk tertutup (*closed-form*).',
      diagramId: 'five-steps-flow',
      bulletPoints: [
        {
          title: '1. Tentukan parameter yang merupakan ukuran input',
          description:
            'Identifikasi variabel yang mencerminkan besarnya masalah, misalnya bilangan bulat $n$, jumlah keping $n$, atau banyaknya elemen array $n$.',
        },
        {
          title: '2. Identifikasi operasi dasar algoritma',
          description:
            'Pilih operasi yang paling dominan dan selalu dieksekusi pada bagian rekursif, misalnya perkalian (`*`), penjumlahan (`+`), perbandingan, atau pemindahan keping (`output`).',
        },
        {
          title: '3. Tentukan kasus terbaik, terburuk, dan rata-rata (jika ada)',
          description:
            'Periksa apakah banyaknya eksekusi operasi dasar bergantung pada isi input atau hanya pada ukuran $n$. Jika hanya bergantung pada $n$, tidak perlu dipisah per kasus.',
        },
        {
          title: '4. Tentukan relasi rekurensi dan kondisi awal untuk $C(n)$',
          description:
            'Nyatakan $C(n)$ (atau $M(n), A(n), T(n)$) yang merepresentasikan banyaknya operasi dasar dieksekusi untuk ukuran input $n$, lengkap dengan nilai saat *base case*.',
          mathLatex: 'C(n) = \\begin{cases} c_0, & \\text{jika } n = n_0 \\text{ (kondisi awal)} \\\\ a \\cdot C(f(n)) + g(n), & \\text{jika } n > n_0 \\end{cases}',
        },
        {
          title: '5. Selesaikan persamaan rekurensi untuk mendapatkan order of growth',
          description:
            'Gunakan metode **Substitusi Mundur** (unfolding), **Induksi Matematika**, **Persamaan Karakteristik**, atau **Peubah Variabel** hingga diperoleh kelas kompleksitas $O(\\dots)$.',
        },
      ],
    },
    {
      id: 'p9-contoh-inti',
      number: '02',
      title: 'Contoh Kasus Inti Algoritma Rekursif',
      subtitle: 'Studi kasus langsung dari slide kuliah: fac(n), power(x, n), dan BinRec(n)',
      examples: [
        {
          title: 'Contoh 1: Faktorial Rekursif — fac(n)',
          badge: 'Slide 5–7',
          pseudocode: `function fac(n)
  comment Return n! untuk bilangan bulat tak negatif n
  if n = 0 return 1
  else return fac(n-1) * n`,
          summaryPoints: [
            'Ukuran input $\\rightarrow n$',
            'Operasi dasar $\\rightarrow$ perkalian (`*`)',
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
                  label: 'Eksplorasi pola',
                  math: 'C(0) = 0, \\quad C(1) = C(0)+1 = 1, \\quad C(2) = C(1)+1 = 2, \\quad C(3) = 3 \\implies C(n) = n',
                },
                {
                  label: 'Langkah basis',
                  note: 'Untuk $n = 0$, $C(0) = 0 = n$ (terbukti benar).',
                },
                {
                  label: 'Hipotesis induksi',
                  note: 'Misalkan untuk suatu $k \\ge 0$ berlaku $C(k) = k$.',
                },
                {
                  label: 'Langkah induksi',
                  note: 'Akan dibuktikan $C(k+1) = k+1$:',
                  math: 'C(k+1) = C(k) + 1 = k + 1 \\quad \\blacksquare',
                },
              ],
            },
            {
              title: 'Cara 2: Metode Substitusi Mundur (Backward Substitution)',
              steps: [
                {
                  math: '\\begin{aligned} C(n) &= C(n-1) + 1 \\\\ &= (C(n-2) + 1) + 1 = C(n-2) + 2 \\\\ &= (C(n-3) + 1) + 2 = C(n-3) + 3 \\\\ &\\;\\;\\vdots \\\\ &= C(n - i) + i \\end{aligned}',
                },
                {
                  note: 'Substitusi berhenti saat mencapai kondisi awal $n - i = 0 \\implies i = n$:',
                  math: 'C(n) = C(0) + n = 0 + n = n',
                },
              ],
            },
          ],
          conclusionLatex: 'C(n) = n \\in O(n)',
        },
        {
          title: 'Contoh 2: Perpangkatan Rekursif — power(x, n)',
          badge: 'Slide 14–15',
          pseudocode: `function power(x, n)
  comment Return x^n untuk bilangan bulat tak negatif n
  if n = 0 return 1
  else return x * power(x, n-1)`,
          summaryPoints: [
            'Ukuran input $\\rightarrow n$ (pangkat yang menentukan kedalaman rekursi)',
            'Operasi dasar $\\rightarrow$ perkalian (`*`)',
            'Misalkan $M(n) =$ banyaknya perkalian dieksekusi.',
          ],
          recurrenceLatex:
            'M(n) = \\begin{cases} 0, & \\text{jika } n = 0 \\\\ M(n - 1) + 1, & \\text{jika } n > 0 \\end{cases}',
          methods: [
            {
              title: 'Penyelesaian Substitusi Mundur',
              steps: [
                {
                  math: '\\begin{aligned} M(n) &= M(n-1) + 1 \\\\ &= M(n-2) + 2 \\\\ &= M(n-3) + 3 \\\\ &\\;\\;\\vdots \\\\ &= M(n - i) + i = M(0) + n = n \\end{aligned}',
                },
              ],
            },
          ],
          conclusionLatex: 'M(n) = n \\in O(n)',
        },
        {
          title: 'Contoh 3: Digit Biner Rekursif — BinRec(n)',
          badge: 'Slide 16–17',
          pseudocode: `function BinRec(n)
  comment Return banyaknya digit representasi biner untuk bilangan bulat positif n
  if n = 1 return 1
  else return BinRec(⌊n/2⌋) + 1`,
          summaryPoints: [
            'Ukuran input $\\rightarrow n$',
            'Operasi dasar $\\rightarrow$ penjumlahan (`+`)',
            'Misalkan $A(n) =$ banyaknya penjumlahan dieksekusi.',
          ],
          recurrenceLatex:
            'A(n) = \\begin{cases} 0, & \\text{jika } n = 1 \\\\ A(\\lfloor n/2 \\rfloor) + 1, & \\text{jika } n > 1 \\end{cases}',
          diagramId: 'binrec-halving',
          methods: [
            {
              title: 'Trik Pemisalan n = 2^k (Menghilangkan Floor)',
              steps: [
                {
                  note: 'Tanpa mengurangi keumuman (*without loss of generality*), misalkan $n = 2^k$ untuk suatu $k \\in \\mathbb{Z}^+$, sehingga $k = \\log_2 n$ dan $\\lfloor n/2 \\rfloor = 2^{k-1}$.',
                },
                {
                  math: '\\begin{aligned} A(n) = A(2^k) &= A(2^{k-1}) + 1 \\\\ &= A(2^{k-2}) + 1 + 1 = A(2^{k-2}) + 2 \\\\ &= A(2^{k-3}) + 1 + 2 = A(2^{k-3}) + 3 \\\\ &\\;\\;\\vdots \\\\ &= A(2^{k-i}) + i \\end{aligned}',
                },
                {
                  note: 'Substitusi berhenti saat $2^{k-i} = 1 \\iff i = k$:',
                  math: 'A(2^k) = A(2^{k-k}) + k = A(1) + k = 0 + k = k = \\log_2 n',
                },
              ],
            },
          ],
          conclusionLatex: 'A(n) = \\log_2 n \\in O(\\log n)',
        },
      ],
    },
    {
      id: 'p9-substitusi-lanjutan',
      number: '03',
      title: 'Teknik Substitusi Lanjutan',
      subtitle: 'Menyelesaikan relasi rekurensi yang menghasilkan deret aritmetika & deret harmonik',
      intro:
        'Pada metode substitusi, kita menjabarkan $t(n)$ berulang kali hingga mencapai kondisi awal, lalu menyederhanakan penjumlahan suku-suku yang terbentuk menggunakan rumus deret standar.',
      examples: [
        {
          title: 'Contoh Substitusi 1: Deret Aritmetika',
          badge: 'Slide 10–11',
          recurrenceLatex:
            't(n) = \\begin{cases} 1, & \\text{jika } n = 1 \\\\ t(n - 1) + n, & \\text{jika } n > 1 \\end{cases}',
          methods: [
            {
              title: 'Penjabaran & Substitusi Mundur',
              steps: [
                {
                  note: 'Jabarkan nilai $t(n-1), t(n-2), \\dots$ lalu substitusikan mundur:',
                  math: '\\begin{aligned} t(n) &= t(n-1) + n \\\\ &= t(n-2) + (n-1) + n \\\\ &= t(n-3) + (n-2) + (n-1) + n \\\\ &\\;\\;\\vdots \\\\ &= t(n-(n-1)) + (n-(n-2)) + \\dots + (n-1) + n \\\\ &= t(1) + 2 + \\dots + (n-1) + n \\\\ &= 1 + 2 + \\dots + (n-1) + n \\\\ &= \\frac{1}{2}n(n+1) \\end{aligned}',
                },
              ],
            },
          ],
          conclusionLatex: 't(n) = \\frac{1}{2}n(n+1) \\in O(n^2)',
        },
        {
          title: 'Contoh Substitusi 2: Deret Harmonik',
          badge: 'Slide 12–13',
          recurrenceLatex:
            't(n) = \\begin{cases} 0, & \\text{jika } n = 1 \\\\ t(n - 1) + \\dfrac{2}{n}, & \\text{jika } n > 1 \\end{cases}',
          summaryPoints: [
            'Diketahui pendekatan deret harmonik: $\\dfrac{1}{2} + \\dfrac{1}{3} + \\dots + \\dfrac{1}{n} = \\ln n$',
          ],
          methods: [
            {
              title: 'Penjabaran & Substitusi Mundur',
              steps: [
                {
                  math: '\\begin{aligned} t(n) &= t(n-1) + \\frac{2}{n} \\\\ &= t(n-2) + \\frac{2}{n-1} + \\frac{2}{n} \\\\ &= t(n-3) + \\frac{2}{n-2} + \\frac{2}{n-1} + \\frac{2}{n} \\\\ &\\;\\;\\vdots \\\\ &= t(1) + \\frac{2}{2} + \\frac{2}{3} + \\dots + \\frac{2}{n-1} + \\frac{2}{n} \\\\ &= 0 + 2\\left(\\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{n}\\right) \\\\ &= 2\\ln n \\end{aligned}',
                },
              ],
            },
          ],
          conclusionLatex: 't(n) = 2\\ln n \\in O(\\log n)',
        },
      ],
      diagramId: 'recursion-tree-divide',
      callout: {
        title: 'Rumus Deret Wajib Hafal untuk Ujian AKA',
        body: 'Empat deret yang paling sering muncul setelah substitusi mundur:',
        mathLatex:
          '\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}, \\quad \\sum_{i=0}^{k-1} r^i = \\frac{r^k - 1}{r - 1}, \\quad \\sum_{i=2}^{n} \\frac{1}{i} \\approx \\ln n, \\quad \\sum_{i=1}^{n} (2i-1) = n^2',
      },
    },
  ],
  questions: [
    {
      id: 'p9-q1',
      number: 1,
      title: 'Tower of Hanoi — Move(n, first, temp, last)',
      sourceTag: 'Latihan 1 • Slide 18',
      typeLabel: 'Analisis 5 Langkah',
      difficulty: 'Menengah',
      prompt:
        'Diberikan algoritma rekursif untuk menyelesaikan permasalahan **Tower of Hanoi** berikut. Lakukan analisis kompleksitas algoritma secara terstruktur untuk menentukan ukuran input, operasi dasar, kondisi awal, relasi rekurensi, banyaknya eksekusi operasi dasar $M(n)$, dan kelas kompleksitasnya.',
      pseudocode: `procedure Move(n, first, temp, last)
  comment memberikan langkah penyelesaian masalah
          tower of hanoi dengan n keping, yang berasal
          dari posisi first untuk menuju ke posisi last
  if n = 1
    output "Move one disk from" first "to" last
  else
    Move(n-1, first, last, temp)
    output "Move one disk from" first "to" last
    Move(n-1, temp, first, last)`,
      fields: [
        {
          id: 'inputSize',
          stepTag: 'Langkah 1',
          label: 'Ukuran Input',
          placeholder: 'Contoh: n',
          evaluator: 'concept',
          expected: ['n', 'n keping', 'jumlah keping', 'banyaknya keping'],
          idealLatex: 'n \\text{ (banyaknya keping)}',
          hint: 'Perhatikan parameter yang menentukan jumlah pemanggilan rekursif pada procedure Move.',
        },
        {
          id: 'basicOp',
          stepTag: 'Langkah 2',
          label: 'Operasi Dasar',
          placeholder: 'Contoh: pemindahan keping / output',
          evaluator: 'concept',
          expected: ['output', 'pemindahan', 'pindah', 'move', 'disk', 'piringan', 'keping', 'cetak', 'print'],
          idealLatex: '\\text{Pemindahan keping (operasi } \\texttt{output}\\text{)}',
          hint: 'Operasi utama yang dicetak setiap kali memindahkan 1 keping adalah perintah output / pemindahan keping.',
        },
        {
          id: 'baseCase',
          stepTag: 'Langkah 4a',
          label: 'Kondisi Awal (Base Case)',
          placeholder: 'Contoh: M(1) = 1',
          evaluator: 'base-case',
          expected: ['M(1) = 1', 'C(1) = 1', 'T(1) = 1', '1'],
          idealLatex: 'M(1) = 1',
          hint: 'Saat n = 1, perintah output dieksekusi tepat 1 kali, sehingga M(1) = 1.',
        },
        {
          id: 'recurrence',
          stepTag: 'Langkah 4b',
          label: 'Relasi Rekurensi (untuk n > 1)',
          placeholder: 'Contoh: M(n) = 2M(n-1) + 1',
          evaluator: 'recurrence',
          expected: ['M(n) = 2M(n-1) + 1'],
          idealLatex: 'M(n) = 2M(n - 1) + 1',
          hint: 'Pada cabang else, Move(n-1, ...) dipanggil 2 kali dan output dieksekusi 1 kali.',
        },
        {
          id: 'closedForm',
          stepTag: 'Langkah 5a',
          label: 'Banyaknya Operasi Dasar M(n)',
          placeholder: 'Contoh: 2^n - 1',
          evaluator: 'algebra-n',
          expected: ['2^n - 1'],
          verifyExpr: '2^n - 1',
          verifyDomain: [1, 2, 3, 4, 5],
          idealLatex: 'M(n) = 2^n - 1',
          hint: 'Substitusi mundur menghasilkan deret geometri 1 + 2 + 4 + ... + 2^(n-1) = 2^n - 1.',
        },
        {
          id: 'bigO',
          stepTag: 'Langkah 5b',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(2^n)',
          evaluator: 'big-o',
          expected: ['O(2^n)'],
          idealLatex: 'O(2^n)',
          hint: 'Suku dominan dari 2^n - 1 adalah 2^n.',
        },
      ],
      solutionSteps: [
        {
          title: '1. Ukuran Input & Operasi Dasar',
          explanation:
            'Ukuran input adalah $n$ (jumlah keping). Operasi dasar adalah pemindahan 1 keping (perintah `output`). Tidak ada perbedaan kasus terbaik/terburuk.',
        },
        {
          title: '2. Relasi Rekurensi & Kondisi Awal',
          explanation:
            'Untuk $n = 1$, ada 1 kali `output`. Untuk $n > 1$, ada 2 pemanggilan rekursif berukuran $n - 1$ ditambah 1 kali `output`:',
          mathLatex:
            'M(n) = \\begin{cases} 1, & \\text{jika } n = 1 \\\\ 2M(n - 1) + 1, & \\text{jika } n > 1 \\end{cases}',
        },
        {
          title: '3. Penyelesaian dengan Substitusi Mundur',
          mathLatex:
            '\\begin{aligned} M(n) &= 2M(n-1) + 1 \\\\ &= 2(2M(n-2) + 1) + 1 = 2^2 M(n-2) + 2 + 1 \\\\ &= 2^3 M(n-3) + 2^2 + 2 + 1 \\\\ &\\;\\;\\vdots \\\\ &= 2^i M(n-i) + \\sum_{j=0}^{i-1} 2^j = 2^i M(n-i) + (2^i - 1) \\end{aligned}',
        },
        {
          title: '4. Substitusi Kondisi Awal (n - i = 1 ⟹ i = n - 1)',
          mathLatex:
            'M(n) = 2^{n-1} M(1) + 2^{n-1} - 1 = 2^{n-1}(1) + 2^{n-1} - 1 = 2 \\cdot 2^{n-1} - 1 = 2^n - 1',
        },
      ],
      finalSummaryLatex: 'M(n) = 2^n - 1 \\in O(2^n)',
    },
    {
      id: 'p9-q2',
      number: 2,
      title: 'Penjumlahan Pangkat Tiga — S(n)',
      sourceTag: 'Latihan 2 • Slide 19',
      typeLabel: 'Analisis 5 Langkah',
      difficulty: 'Dasar',
      prompt:
        'Diberikan algoritma rekursif `S(n)` yang menghitung $\\sum_{i=1}^{n} i^3$. Analisis kompleksitasnya dengan menggunakan **operasi perkalian (`*`)** sebagai operasi dasar (karena lebih mahal dan dieksekusi 2 kali pada `n * n * n`).',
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
          expected: ['perkalian', '*', 'kali', 'multiplication', 'multiply'],
          idealLatex: '\\text{Perkalian } (*)',
        },
        {
          id: 'baseCase',
          stepTag: 'Langkah 4a',
          label: 'Kondisi Awal M(1)',
          placeholder: 'Contoh: M(1) = 0',
          evaluator: 'base-case',
          expected: ['M(1) = 0', 'C(1) = 0', 'S(1) = 0', '0'],
          idealLatex: 'M(1) = 0',
          hint: 'Saat n = 1, algoritma langsung return 1 tanpa melakukan perkalian apa pun.',
        },
        {
          id: 'recurrence',
          stepTag: 'Langkah 4b',
          label: 'Relasi Rekurensi (untuk n > 1)',
          placeholder: 'Contoh: M(n) = M(n-1) + 2',
          evaluator: 'recurrence',
          expected: ['M(n) = M(n-1) + 2'],
          idealLatex: 'M(n) = M(n - 1) + 2',
          hint: 'Pada n * n * n terdapat 2 buah operasi perkalian di setiap langkah rekursif.',
        },
        {
          id: 'closedForm',
          stepTag: 'Langkah 5a',
          label: 'Banyaknya Operasi Dasar M(n)',
          placeholder: 'Contoh: 2n - 2',
          evaluator: 'algebra-n',
          expected: ['2n - 2', '2(n - 1)'],
          verifyExpr: '2*n - 2',
          verifyDomain: [1, 2, 3, 4, 5],
          idealLatex: 'M(n) = 2(n - 1) = 2n - 2',
          hint: 'Ada (n - 1) langkah rekursif, masing-masing menambah 2 perkalian.',
        },
        {
          id: 'bigO',
          stepTag: 'Langkah 5b',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(n)',
          evaluator: 'big-o',
          expected: ['O(n)'],
          idealLatex: 'O(n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Ukuran Input & Operasi Dasar',
          explanation:
            'Ukuran input adalah $n$. Pada `S(n-1) + n * n * n`, operasi dasar yang dominan adalah **perkalian (`*`)** yang dieksekusi sebanyak **2 kali** per panggilan rekursif. *(Catatan: jika yang dihitung operasi penjumlahan `+`, maka $A(n) = A(n-1)+1 = n-1$, kelas kompleksitasnya tetap sama yaitu $O(n)$.)*',
        },
        {
          title: '2. Relasi Rekurensi & Kondisi Awal',
          mathLatex:
            'M(n) = \\begin{cases} 0, & \\text{jika } n = 1 \\\\ M(n - 1) + 2, & \\text{jika } n > 1 \\end{cases}',
        },
        {
          title: '3. Penyelesaian Substitusi Mundur',
          mathLatex:
            '\\begin{aligned} M(n) &= M(n-1) + 2 \\\\ &= M(n-2) + 4 \\\\ &= M(n-i) + 2i \\\\ &= M(1) + 2(n-1) = 0 + 2n - 2 = 2n - 2 \\end{aligned}',
        },
      ],
      finalSummaryLatex: 'M(n) = 2n - 2 \\in O(n)',
    },
    {
      id: 'p9-q3',
      number: 3,
      title: 'Divide & Conquer — T(n) = 2T(n/2) + n - 1',
      sourceTag: 'Latihan 3 • Slide 20',
      typeLabel: 'Guided Solver',
      difficulty: 'Lanjutan',
      prompt:
        'Misalkan banyaknya operasi dasar pada suatu algoritma divide-and-conquer didefinisikan secara rekursif di bawah ini. Dengan memisalkan $n = 2^k$ untuk suatu $k \\in \\mathbb{Z}^+$, selesaikan relasi ini langkah demi langkah menggunakan substitusi mundur!',
      recurrenceLatex:
        'T(n) = \\begin{cases} 0, & \\text{jika } n = 1 \\\\ 2T\\!\\left(\\dfrac{n}{2}\\right) + n - 1, & \\text{jika } n > 1 \\end{cases}',
      fields: [
        {
          id: 'step2',
          stepTag: 'Langkah 1',
          label: 'Nilai T(2) dan T(4) (cek pola awal)',
          placeholder: 'Contoh: 1, 5',
          helperText: 'Masukkan T(2) dan T(4) dipisahkan koma.',
          evaluator: 'roots',
          expected: ['1, 5'],
          idealLatex: 'T(2) = 1, \\quad T(4) = 5',
          hint: 'T(2) = 2T(1) + 2 - 1 = 1, dan T(4) = 2T(2) + 4 - 1 = 2(1) + 3 = 5.',
        },
        {
          id: 'closedK',
          stepTag: 'Langkah 2',
          label: 'Bentuk Tertutup T(2^k) dalam variabel k',
          placeholder: 'Contoh: k*2^k - 2^k + 1',
          helperText: 'Gunakan variabel k setelah substitusi hingga T(1) = 0.',
          evaluator: 'algebra-k',
          expected: ['k*2^k - 2^k + 1', '(k-1)*2^k + 1'],
          verifyExpr: 'k * 2^k - 2^k + 1',
          verifyDomain: [0, 1, 2, 3, 4],
          idealLatex: 'T(2^k) = k \\cdot 2^k - 2^k + 1',
          hint: 'Pola langkah ke-i adalah 2^i T(2^(k-i)) + i·2^k - (2^i - 1). Substitusikan i = k dan T(1) = 0.',
        },
        {
          id: 'closedN',
          stepTag: 'Langkah 3',
          label: 'Substitusi kembali k = log2(n) untuk T(n)',
          placeholder: 'Contoh: n log2 n - n + 1',
          helperText: 'Tulis log berbasis 2 sebagai log2(n) atau log2 n.',
          evaluator: 'algebra-n',
          expected: ['n*log2(n) - n + 1'],
          verifyExpr: 'n * log2(n) - n + 1',
          verifyDomain: [1, 2, 4, 8, 16],
          idealLatex: 'T(n) = n\\log_2 n - n + 1',
          hint: 'Ganti 2^k dengan n dan k dengan log2(n).',
        },
        {
          id: 'bigO',
          stepTag: 'Langkah 4',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(n log n)',
          evaluator: 'big-o',
          expected: ['O(n log n)'],
          idealLatex: 'O(n \\log n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Substitusi n = 2^k',
          explanation: 'Misalkan $n = 2^k \\iff k = \\log_2 n$. Relasi menjadi $T(2^k) = 2T(2^{k-1}) + 2^k - 1$.',
        },
        {
          title: '2. Penjabaran Substitusi Mundur',
          mathLatex:
            '\\begin{aligned} T(2^k) &= 2T(2^{k-1}) + 2^k - 1 \\\\ &= 2\\bigl(2T(2^{k-2}) + 2^{k-1} - 1\\bigr) + 2^k - 1 = 2^2 T(2^{k-2}) + 2 \\cdot 2^k - (1 + 2) \\\\ &= 2^3 T(2^{k-3}) + 3 \\cdot 2^k - (1 + 2 + 4) \\\\ &\\;\\;\\vdots \\\\ &= 2^i T(2^{k-i}) + i \\cdot 2^k - (2^i - 1) \\end{aligned}',
        },
        {
          title: '3. Hentikan pada Kondisi Awal i = k',
          mathLatex:
            '\\begin{aligned} T(2^k) &= 2^k T(2^0) + k \\cdot 2^k - (2^k - 1) \\\\ &= 2^k(0) + k \\cdot 2^k - 2^k + 1 \\\\ &= k \\cdot 2^k - 2^k + 1 \\end{aligned}',
        },
        {
          title: '4. Kembalikan ke Variabel n (2^k = n, k = log₂ n)',
          mathLatex: 'T(n) = n \\log_2 n - n + 1 \\in O(n \\log n)',
        },
      ],
      finalSummaryLatex: 'T(n) = n\\log_2 n - n + 1 \\in O(n\\log n)',
    },
    {
      id: 'p9-q4',
      number: 4,
      title: 'Binary Search Rekursif (Worst Case)',
      sourceTag: 'Aplikasi Pola BinRec',
      typeLabel: 'Analisis 5 Langkah',
      difficulty: 'Dasar',
      prompt:
        'Analisis kompleksitas **kasus terburuk (worst case)** dari algoritma Binary Search rekursif di bawah ini (elemen `key` tidak ditemukan sehingga array terus dibelah dua hingga tersisa 1 elemen).',
      pseudocode: `function BinSearch(A, low, high, key)
  comment Mencari key pada array terurut A berukuran n = high - low + 1
  if low = high
    if A[low] = key return low
    else return -1
  mid <- ⌊(low + high) / 2⌋
  if A[mid] = key return mid
  else if key < A[mid] return BinSearch(A, low, mid - 1, key)
  else return BinSearch(A, mid + 1, high, key)`,
      fields: [
        {
          id: 'inputSize',
          stepTag: 'Langkah 1',
          label: 'Ukuran Input',
          placeholder: 'Contoh: n',
          evaluator: 'concept',
          expected: ['n', 'panjang array', 'jumlah elemen'],
          idealLatex: 'n \\text{ (banyaknya elemen array } A\\text{)}',
        },
        {
          id: 'basicOp',
          stepTag: 'Langkah 2',
          label: 'Operasi Dasar',
          placeholder: 'Contoh: perbandingan',
          evaluator: 'concept',
          expected: ['perbandingan', 'banding', 'compare', 'comparison', '='],
          idealLatex: '\\text{Perbandingan elemen (} A[\\text{mid}] = \\text{key}\\text{)}',
        },
        {
          id: 'baseCase',
          stepTag: 'Langkah 4a',
          label: 'Kondisi Awal Worst Case C(1)',
          placeholder: 'Contoh: C(1) = 1',
          evaluator: 'base-case',
          expected: ['C(1) = 1', 'T(1) = 1', 'W(1) = 1', '1'],
          idealLatex: 'C(1) = 1',
          hint: 'Saat ukuran subarray tinggal 1 (low = high), dilakukan tepat 1 perbandingan A[low] = key.',
        },
        {
          id: 'recurrence',
          stepTag: 'Langkah 4b',
          label: 'Relasi Rekurensi Worst Case',
          placeholder: 'Contoh: C(n) = C(floor(n/2)) + 1',
          evaluator: 'recurrence',
          expected: ['C(n) = C(floor(n/2)) + 1', 'C(n) = C(n/2) + 1'],
          idealLatex: 'C(n) = C(\\lfloor n/2 \\rfloor) + 1',
        },
        {
          id: 'closedForm',
          stepTag: 'Langkah 5a',
          label: 'Solusi Tertutup C(n) untuk n = 2^k',
          placeholder: 'Contoh: log2(n) + 1',
          evaluator: 'algebra-n',
          expected: ['log2(n) + 1'],
          verifyExpr: 'log2(n) + 1',
          verifyDomain: [1, 2, 4, 8, 16],
          idealLatex: 'C(n) = \\log_2 n + 1',
          hint: 'Karena C(1) = 1 (bukan 0), maka C(2^k) = C(1) + k = 1 + log2(n).',
        },
        {
          id: 'bigO',
          stepTag: 'Langkah 5b',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(log n)',
          evaluator: 'big-o',
          expected: ['O(log n)'],
          idealLatex: 'O(\\log n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Relasi Rekurensi Kasus Terburuk',
          explanation:
            'Pada setiap langkah, elemen tengah diperiksa (1 perbandingan kunci), lalu ruang pencarian menyusut menjadi setengahnya:',
          mathLatex:
            'C(n) = \\begin{cases} 1, & \\text{jika } n = 1 \\\\ C(\\lfloor n/2 \\rfloor) + 1, & \\text{jika } n > 1 \\end{cases}',
        },
        {
          title: '2. Penyelesaian dengan n = 2^k',
          mathLatex:
            'C(2^k) = C(2^{k-1}) + 1 = C(2^{k-2}) + 2 = \\dots = C(2^{k-k}) + k = C(1) + k = 1 + \\log_2 n',
        },
      ],
      finalSummaryLatex: 'C(n) = \\log_2 n + 1 \\in O(\\log n)',
    },
    {
      id: 'p9-q5',
      number: 5,
      title: 'Substitusi Deret Ganjil — t(n) = t(n-1) + 2n - 1',
      sourceTag: 'Variasi Substitusi • Aritmetika',
      typeLabel: 'Guided Solver',
      difficulty: 'Menengah',
      prompt:
        'Selesaikan relasi rekurensi berikut menggunakan **metode substitusi mundur** dan tentukan kelas kompleksitasnya!',
      recurrenceLatex:
        't(n) = \\begin{cases} 0, & \\text{jika } n = 1 \\\\ t(n - 1) + 2n - 1, & \\text{jika } n > 1 \\end{cases}',
      fields: [
        {
          id: 'sampleVals',
          stepTag: 'Langkah 1',
          label: 'Hitung nilai t(2), t(3), dan t(4)',
          placeholder: 'Contoh: 3, 8, 15',
          evaluator: 'roots',
          expected: ['3, 8, 15'],
          idealLatex: 't(2) = 3, \\quad t(3) = 8, \\quad t(4) = 15',
          hint: 't(2) = t(1) + 3 = 3; t(3) = 3 + 5 = 8; t(4) = 8 + 7 = 15.',
        },
        {
          id: 'closedForm',
          stepTag: 'Langkah 2',
          label: 'Bentuk Tertutup t(n)',
          placeholder: 'Contoh: n^2 - 1',
          evaluator: 'algebra-n',
          expected: ['n^2 - 1'],
          verifyExpr: 'n^2 - 1',
          verifyDomain: [1, 2, 3, 4, 5, 6],
          idealLatex: 't(n) = n^2 - 1',
          hint: 'Ingat bahwa 1 + 3 + 5 + ... + (2n - 1) = n^2. Karena dimulai dari 3 (tanpa 1), hasilnya n^2 - 1.',
        },
        {
          id: 'bigO',
          stepTag: 'Langkah 3',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(n^2)',
          evaluator: 'big-o',
          expected: ['O(n^2)'],
          idealLatex: 'O(n^2)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Substitusi Mundur',
          mathLatex:
            '\\begin{aligned} t(n) &= t(n-1) + (2n - 1) \\\\ &= t(n-2) + (2n - 3) + (2n - 1) \\\\ &\\;\\;\\vdots \\\\ &= t(1) + 3 + 5 + \\dots + (2n - 1) \\end{aligned}',
        },
        {
          title: '2. Gunakan Rumus Jumlah Bilangan Ganjil',
          explanation:
            'Karena $t(1) = 0$ dan $\\sum_{i=1}^{n} (2i - 1) = 1 + 3 + 5 + \\dots + (2n-1) = n^2$:',
          mathLatex: 't(n) = 0 + (n^2 - 1) = n^2 - 1',
        },
      ],
      finalSummaryLatex: 't(n) = n^2 - 1 \\in O(n^2)',
    },
    {
      id: 'p9-q6',
      number: 6,
      title: 'Substitusi Deret Geometri — T(n) = 3T(n-1) + 2',
      sourceTag: 'Variasi Substitusi • Eksponensial',
      typeLabel: 'Guided Solver',
      difficulty: 'Lanjutan',
      prompt:
        'Selesaikan relasi rekurensi dengan faktor pengali 3 berikut menggunakan **substitusi mundur** dan rumus jumlah deret geometri.',
      recurrenceLatex:
        'T(n) = \\begin{cases} 1, & \\text{jika } n = 0 \\\\ 3T(n - 1) + 2, & \\text{jika } n > 0 \\end{cases}',
      fields: [
        {
          id: 'sampleVals',
          stepTag: 'Langkah 1',
          label: 'Hitung nilai T(1) dan T(2)',
          placeholder: 'Contoh: 5, 17',
          evaluator: 'roots',
          expected: ['5, 17'],
          idealLatex: 'T(1) = 5, \\quad T(2) = 17',
          hint: 'T(1) = 3(1) + 2 = 5, lalu T(2) = 3(5) + 2 = 17.',
        },
        {
          id: 'closedForm',
          stepTag: 'Langkah 2',
          label: 'Solusi Tertutup T(n)',
          placeholder: 'Contoh: 2*3^n - 1',
          evaluator: 'algebra-n',
          expected: ['2*3^n - 1'],
          verifyExpr: '2 * 3^n - 1',
          verifyDomain: [0, 1, 2, 3, 4],
          idealLatex: 'T(n) = 2 \\cdot 3^n - 1',
          hint: 'T(n) = 3^n T(0) + 2(1 + 3 + ... + 3^(n-1)) = 3^n + 2·((3^n - 1)/2) = 2·3^n - 1.',
        },
        {
          id: 'bigO',
          stepTag: 'Langkah 3',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(3^n)',
          evaluator: 'big-o',
          expected: ['O(3^n)'],
          idealLatex: 'O(3^n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Substitusi Mundur Berulang',
          mathLatex:
            '\\begin{aligned} T(n) &= 3T(n-1) + 2 \\\\ &= 3(3T(n-2) + 2) + 2 = 3^2 T(n-2) + 2(3 + 1) \\\\ &= 3^3 T(n-3) + 2(3^2 + 3 + 1) \\\\ &\\;\\;\\vdots \\\\ &= 3^n T(0) + 2\\sum_{j=0}^{n-1} 3^j \\end{aligned}',
        },
        {
          title: '2. Sederhanakan Deret Geometri',
          mathLatex:
            'T(n) = 3^n(1) + 2 \\cdot \\frac{3^n - 1}{3 - 1} = 3^n + (3^n - 1) = 2 \\cdot 3^n - 1',
        },
      ],
      finalSummaryLatex: 'T(n) = 2 \\cdot 3^n - 1 \\in O(3^n)',
    },
    {
      id: 'p9-q7',
      number: 7,
      title: 'Algoritma Kuadrat Rekursif — Q(n)',
      sourceTag: 'Latihan Klasik • Levitin 2.4',
      typeLabel: 'Analisis 5 Langkah',
      difficulty: 'Dasar',
      prompt:
        'Diberikan algoritma `Q(n)` yang menghitung $n^2$ secara rekursif. Lakukan analisis 5 langkah dengan menetapkan **perkalian (`*`)** sebagai operasi dasar.',
      pseudocode: `function Q(n)
  comment Menghitung n^2 untuk bilangan bulat positif n
  if n = 1 return 1
  else return Q(n-1) + 2 * n - 1`,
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
          expected: ['M(1) = 0', 'C(1) = 0', '0'],
          idealLatex: 'M(1) = 0',
        },
        {
          id: 'recurrence',
          stepTag: 'Langkah 4b',
          label: 'Relasi Rekurensi (untuk n > 1)',
          placeholder: 'Contoh: M(n) = M(n-1) + 1',
          evaluator: 'recurrence',
          expected: ['M(n) = M(n-1) + 1'],
          idealLatex: 'M(n) = M(n - 1) + 1',
          hint: 'Pada ekspresi 2 * n terdapat tepat 1 operasi perkalian per pemanggilan rekursif.',
        },
        {
          id: 'closedForm',
          stepTag: 'Langkah 5a',
          label: 'Solusi Tertutup M(n)',
          placeholder: 'Contoh: n - 1',
          evaluator: 'algebra-n',
          expected: ['n - 1'],
          verifyExpr: 'n - 1',
          verifyDomain: [1, 2, 3, 4, 5],
          idealLatex: 'M(n) = n - 1',
        },
        {
          id: 'bigO',
          stepTag: 'Langkah 5b',
          label: 'Kelas Kompleksitas (Big-O)',
          placeholder: 'Contoh: O(n)',
          evaluator: 'big-o',
          expected: ['O(n)'],
          idealLatex: 'O(n)',
        },
      ],
      solutionSteps: [
        {
          title: '1. Relasi Rekurensi & Kondisi Awal',
          explanation:
            'Saat $n = 1$ tidak ada perkalian ($M(1) = 0$). Saat $n > 1$, dieksekusi 1 kali perkalian (`2 * n`) ditambah panggilan `Q(n-1)`:',
          mathLatex:
            'M(n) = \\begin{cases} 0, & \\text{jika } n = 1 \\\\ M(n - 1) + 1, & \\text{jika } n > 1 \\end{cases}',
        },
        {
          title: '2. Penyelesaian Substitusi Mundur',
          mathLatex: 'M(n) = M(n-1) + 1 = M(n-i) + i = M(1) + (n - 1) = n - 1',
        },
      ],
      finalSummaryLatex: 'M(n) = n - 1 \\in O(n)',
    },
  ],
};
