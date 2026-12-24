import React from 'react';
import { DiagramId } from '../../types/study';

interface StudyDiagramProps {
  id: DiagramId;
}

export const StudyDiagram: React.FC<StudyDiagramProps> = ({ id }) => {
  switch (id) {
    case 'five-steps-flow':
      return <FiveStepsFlowDiagram />;
    case 'linear-recursion-chain':
      return <LinearRecursionChainDiagram />;
    case 'binrec-halving':
      return <BinRecHalvingDiagram />;
    case 'recursion-tree-divide':
      return <RecursionTreeDivideDiagram />;
    case 'characteristic-flow':
      return <CharacteristicFlowDiagram />;
    case 'non-homogen-change-var':
      return <NonHomogenChangeVarDiagram />;
    case 'master-theorem-cases':
      return <MasterTheoremCasesDiagram />;
    default:
      return null;
  }
};

const FiveStepsFlowDiagram: React.FC = () => {
  const steps = [
    { num: '01', title: 'Ukuran Input', sub: 'Parameter n' },
    { num: '02', title: 'Operasi Dasar', sub: '*, +, output' },
    { num: '03', title: 'Best / Worst', sub: 'Jika bergantung isi' },
    { num: '04', title: 'Relasi C(n)', sub: 'Rekurensi & Base' },
    { num: '05', title: 'Solusi Big-O', sub: 'Order of Growth' },
  ];

  return (
    <div className="rounded-xl border border-[#DFD3C3] bg-[#FAF8F3] p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8B5E3C]">
          Visual Alur • 5 Langkah Analisis Rekursif
        </span>
        <span className="font-mono text-[10px] text-[#78716C]">Slide 4</span>
      </div>
      <svg
        viewBox="0 0 820 132"
        className="h-auto w-full"
        role="img"
        aria-label="Diagram alur 5 langkah analisis algoritma rekursif"
      >
        <defs>
          <marker
            id="arrow-brown"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#8B5E3C" />
          </marker>
        </defs>
        {steps.map((s, idx) => {
          const x = 10 + idx * 164;
          const isLast = idx === steps.length - 1;
          return (
            <g key={s.num}>
              <rect
                x={x}
                y={18}
                width={142}
                height={96}
                rx={14}
                fill={isLast ? '#6F4E37' : '#FFFFFF'}
                stroke={isLast ? '#6F4E37' : '#DFD3C3'}
                strokeWidth={1.5}
              />
              <rect
                x={x + 12}
                y={30}
                width={32}
                height={20}
                rx={6}
                fill={isLast ? '#8B5E3C' : '#F2ECE1'}
              />
              <text
                x={x + 28}
                y={44}
                textAnchor="middle"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
                fill={isLast ? '#FAF8F3' : '#6F4E37'}
              >
                {s.num}
              </text>
              <text
                x={x + 12}
                y={72}
                fontSize="13"
                fontWeight="700"
                fill={isLast ? '#FFFFFF' : '#1C1917'}
              >
                {s.title}
              </text>
              <text
                x={x + 12}
                y={93}
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                fill={isLast ? '#EBDCC8' : '#78716C'}
              >
                {s.sub}
              </text>
              {!isLast && (
                <line
                  x1={x + 144}
                  y1={66}
                  x2={x + 160}
                  y2={66}
                  stroke="#8B5E3C"
                  strokeWidth={1.8}
                  markerEnd="url(#arrow-brown)"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const LinearRecursionChainDiagram: React.FC = () => {
  const nodes = ['fac(n)', 'fac(n-1)', 'fac(n-2)', '···', 'fac(1)', 'fac(0)'];
  return (
    <div className="rounded-xl border border-[#DFD3C3] bg-[#FAF8F3] p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8B5E3C]">
          Rantai Pemanggilan Rekursif • Substitusi Mundur
        </span>
        <span className="font-mono text-[10px] text-[#78716C]">Total = n operasi (*)</span>
      </div>
      <svg
        viewBox="0 0 780 124"
        className="h-auto w-full"
        role="img"
        aria-label="Rantai pemanggilan rekursif fac(n) hingga base case fac(0)"
      >
        <defs>
          <marker id="arrow-chain" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#8B5E3C" />
          </marker>
        </defs>
        {nodes.map((label, i) => {
          const x = 14 + i * 128;
          const isBase = i === nodes.length - 1;
          const isDots = label === '···';
          return (
            <g key={i}>
              {isDots ? (
                <text x={x + 48} y={56} textAnchor="middle" fontSize="20" fontWeight="700" fill="#8B5E3C">
                  ···
                </text>
              ) : (
                <>
                  <rect
                    x={x}
                    y={24}
                    width={96}
                    height={46}
                    rx={12}
                    fill={isBase ? '#4D7C5A' : '#FFFFFF'}
                    stroke={isBase ? '#4D7C5A' : '#A67B5B'}
                    strokeWidth={1.6}
                  />
                  <text
                    x={x + 48}
                    y={51}
                    textAnchor="middle"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                    fill={isBase ? '#FFFFFF' : '#1C1917'}
                  >
                    {label}
                  </text>
                  <text
                    x={x + 48}
                    y={92}
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                    fill={isBase ? '#4D7C5A' : '#6F4E37'}
                  >
                    {isBase ? 'base: +0' : '+1 kali'}
                  </text>
                </>
              )}
              {i < nodes.length - 1 && (
                <line
                  x1={isDots ? x + 76 : x + 98}
                  y1={47}
                  x2={x + 124}
                  y2={47}
                  stroke="#8B5E3C"
                  strokeWidth={1.6}
                  markerEnd="url(#arrow-chain)"
                />
              )}
            </g>
          );
        })}
        <path d="M 58 106 L 58 114 L 582 114 L 582 106" fill="none" stroke="#A67B5B" strokeWidth={1.2} />
        <text x="320" y="112" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill="#6F4E37">
          n langkah rekursi → C(n) = C(0) + n = n ∈ O(n)
        </text>
      </svg>
    </div>
  );
};

const BinRecHalvingDiagram: React.FC = () => {
  const levels = [
    { expr: 'n = 2^k', op: 'step 0' },
    { expr: '2^(k-1)', op: '+1' },
    { expr: '2^(k-2)', op: '+1' },
    { expr: '···', op: '' },
    { expr: '2^0 = 1', op: 'base (0)' },
  ];
  return (
    <div className="rounded-xl border border-[#DFD3C3] bg-[#FAF8F3] p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8B5E3C]">
          Visualisasi Pemisalan n = 2^k • Pembagian Dua (BinRec)
        </span>
        <span className="font-mono text-[10px] text-[#78716C]">Kedalaman k = log₂ n</span>
      </div>
      <svg
        viewBox="0 0 760 128"
        className="h-auto w-full"
        role="img"
        aria-label="Visualisasi penyusutan input n = 2^k menjadi 1 dalam k = log2 n langkah"
      >
        <defs>
          <marker id="arrow-half" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#6F4E37" />
          </marker>
        </defs>
        {levels.map((lv, idx) => {
          const x = 16 + idx * 150;
          const isDots = lv.expr === '···';
          const isBase = idx === levels.length - 1;
          return (
            <g key={idx}>
              {isDots ? (
                <text x={x + 56} y={56} textAnchor="middle" fontSize="22" fontWeight="700" fill="#8B5E3C">
                  ···
                </text>
              ) : (
                <>
                  <rect
                    x={x}
                    y={24}
                    width={112}
                    height={46}
                    rx={12}
                    fill={isBase ? '#4D7C5A' : idx === 0 ? '#6F4E37' : '#FFFFFF'}
                    stroke={isBase ? '#4D7C5A' : '#6F4E37'}
                    strokeWidth={1.6}
                  />
                  <text
                    x={x + 56}
                    y={51}
                    textAnchor="middle"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                    fill={isBase || idx === 0 ? '#FFFFFF' : '#1C1917'}
                  >
                    {lv.expr}
                  </text>
                  <text
                    x={x + 56}
                    y={92}
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                    fill={isBase ? '#4D7C5A' : '#6F4E37'}
                  >
                    {lv.op}
                  </text>
                </>
              )}
              {idx < levels.length - 1 && (
                <>
                  <line
                    x1={isDots ? x + 84 : x + 114}
                    y1={47}
                    x2={x + 146}
                    y2={47}
                    stroke="#6F4E37"
                    strokeWidth={1.6}
                    markerEnd="url(#arrow-half)"
                  />
                  {!isDots && (
                    <text
                      x={x + 130}
                      y={37}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fill="#8B5E3C"
                    >
                      ÷2
                    </text>
                  )}
                </>
              )}
            </g>
          );
        })}
        <rect x="190" y="102" width="380" height="22" rx={11} fill="#F2ECE1" stroke="#DFD3C3" />
        <text x="380" y="117" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#6F4E37">
          A(2^k) = A(1) + k = k = log₂ n ∈ O(log n)
        </text>
      </svg>
    </div>
  );
};

const RecursionTreeDivideDiagram: React.FC = () => {
  return (
    <div className="rounded-xl border border-[#DFD3C3] bg-[#FAF8F3] p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8B5E3C]">
          Pohon Rekursi • Divide &amp; Conquer T(n) = 2T(n/2) + n − 1
        </span>
        <span className="font-mono text-[10px] text-[#78716C]">Tinggi pohon k = log₂ n</span>
      </div>
      <svg
        viewBox="0 0 760 225"
        className="h-auto w-full"
        role="img"
        aria-label="Diagram pohon rekursi biner untuk relasi divide and conquer T(n) = 2T(n/2) + n - 1"
      >
        {/* Edges level 0 -> 1 */}
        <line x1="270" y1="42" x2="155" y2="86" stroke="#A67B5B" strokeWidth="1.6" />
        <line x1="270" y1="42" x2="385" y2="86" stroke="#A67B5B" strokeWidth="1.6" />
        {/* Edges level 1 -> 2 */}
        <line x1="155" y1="118" x2="90" y2="156" stroke="#A67B5B" strokeWidth="1.5" />
        <line x1="155" y1="118" x2="220" y2="156" stroke="#A67B5B" strokeWidth="1.5" />
        <line x1="385" y1="118" x2="320" y2="156" stroke="#A67B5B" strokeWidth="1.5" />
        <line x1="385" y1="118" x2="450" y2="156" stroke="#A67B5B" strokeWidth="1.5" />

        {/* Level 0 */}
        <rect x="215" y="14" width="110" height="32" rx="10" fill="#6F4E37" />
        <text x="270" y="34" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#FFFFFF">
          T(n) : n − 1
        </text>

        {/* Level 1 */}
        {[155, 385].map((cx, i) => (
          <g key={i}>
            <rect x={cx - 54} y="84" width="108" height="32" rx="10" fill="#FFFFFF" stroke="#8B5E3C" strokeWidth="1.5" />
            <text x={cx} y="104" textAnchor="middle" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#1C1917">
              T(n/2)
            </text>
          </g>
        ))}

        {/* Level 2 */}
        {[90, 220, 320, 450].map((cx, i) => (
          <g key={i}>
            <rect x={cx - 42} y="154" width="84" height="30" rx="9" fill="#F2ECE1" stroke="#DFD3C3" strokeWidth="1.5" />
            <text x={cx} y="173" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#6F4E37">
              T(n/4)
            </text>
          </g>
        ))}

        {/* Dots to leaves */}
        <text x="270" y="210" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fill="#78716C">
          ⋮   n daun T(1) = 0 pada level k = log₂ n   ⋮
        </text>

        {/* Right cost summary column */}
        <rect x="530" y="14" width="214" height="32" rx="8" fill="#FFFFFF" stroke="#DFD3C3" />
        <text x="637" y="34" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#1C1917">
          Level 0: 1×(n − 1) = n − 1
        </text>

        <rect x="530" y="84" width="214" height="32" rx="8" fill="#FFFFFF" stroke="#DFD3C3" />
        <text x="637" y="104" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#1C1917">
          Level 1: 2×(n/2 − 1) = n − 2
        </text>

        <rect x="530" y="154" width="214" height="30" rx="8" fill="#FFFFFF" stroke="#DFD3C3" />
        <text x="637" y="173" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#1C1917">
          Level 2: 4×(n/4 − 1) = n − 4
        </text>

        <rect x="530" y="194" width="214" height="24" rx="8" fill="#4D7C5A" />
        <text x="637" y="210" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#FFFFFF">
          Total = n log₂ n − n + 1 ∈ O(n log n)
        </text>
      </svg>
    </div>
  );
};

const CharacteristicFlowDiagram: React.FC = () => {
  return (
    <div className="rounded-xl border border-[#DFD3C3] bg-[#FAF8F3] p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8B5E3C]">
          Peta Keputusan • Metode Persamaan Karakteristik
        </span>
        <span className="font-mono text-[10px] text-[#78716C]">Teorema 1 &amp; Teorema 2</span>
      </div>
      <svg
        viewBox="0 0 800 220"
        className="h-auto w-full"
        role="img"
        aria-label="Diagram keputusan penyelesaian relasi rekurensi linier homogen dengan persamaan karakteristik"
      >
        <defs>
          <marker id="arrow-char" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#6F4E37" />
          </marker>
        </defs>

        {/* Step 1 */}
        <rect x="14" y="72" width="166" height="74" rx="13" fill="#FFFFFF" stroke="#DFD3C3" strokeWidth="1.6" />
        <text x="97" y="97" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#8B5E3C">
          1. BENTUK HOMOGEN
        </text>
        <text x="97" y="118" textAnchor="middle" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fill="#1C1917">
          a₀tₙ + ... + aₖtₙ₋ₖ = 0
        </text>
        <text x="97" y="135" textAnchor="middle" fontSize="10" fill="#78716C">
          Pindah semua ke ruas kiri
        </text>

        <line x1="180" y1="109" x2="208" y2="109" stroke="#6F4E37" strokeWidth="1.8" markerEnd="url(#arrow-char)" />

        {/* Step 2 */}
        <rect x="212" y="72" width="174" height="74" rx="13" fill="#6F4E37" />
        <text x="299" y="97" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#EBDCC8">
          2. PERS. KARAKTERISTIK
        </text>
        <text x="299" y="118" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#FFFFFF">
          a₀r^k + ... + aₖ = 0
        </text>
        <text x="299" y="135" textAnchor="middle" fontSize="10" fill="#EBDCC8">
          Cari akar-akar r₁, ..., rₖ
        </text>

        {/* Branching */}
        <path d="M 386 96 L 424 54 L 444 54" fill="none" stroke="#6F4E37" strokeWidth="1.6" markerEnd="url(#arrow-char)" />
        <path d="M 386 122 L 424 166 L 444 166" fill="none" stroke="#6F4E37" strokeWidth="1.6" markerEnd="url(#arrow-char)" />

        {/* Branch A: Teorema 1 */}
        <rect x="448" y="14" width="184" height="80" rx="13" fill="#FFFFFF" stroke="#8B5E3C" strokeWidth="1.6" />
        <text x="540" y="36" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#6F4E37">
          TEOREMA 1 • AKAR BERBEDA
        </text>
        <text x="540" y="57" textAnchor="middle" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#1C1917">
          tₙ = c₁r₁ⁿ + c₂r₂ⁿ + ...
        </text>
        <text x="540" y="78" textAnchor="middle" fontSize="10" fill="#78716C">
          Contoh: r₁ = 4, r₂ = −1
        </text>

        {/* Branch B: Teorema 2 */}
        <rect x="448" y="126" width="184" height="80" rx="13" fill="#F2ECE1" stroke="#A67B5B" strokeWidth="1.6" />
        <text x="540" y="148" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#6F4E37">
          TEOREMA 2 • AKAR GANDA m
        </text>
        <text x="540" y="169" textAnchor="middle" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#1C1917">
          tₙ = c₁rⁿ + c₂nrⁿ + ...
        </text>
        <text x="540" y="190" textAnchor="middle" fontSize="10" fill="#78716C">
          Contoh: (r − 3)² = 0 → r = 3
        </text>

        {/* Merge to Step 4 */}
        <path d="M 632 54 L 656 100" fill="none" stroke="#6F4E37" strokeWidth="1.6" markerEnd="url(#arrow-char)" />
        <path d="M 632 166 L 656 120" fill="none" stroke="#6F4E37" strokeWidth="1.6" markerEnd="url(#arrow-char)" />

        <rect x="660" y="72" width="128" height="76" rx="13" fill="#4D7C5A" />
        <text x="724" y="96" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#E6F2E9">
          3. SOLUSI KHUSUS
        </text>
        <text x="724" y="116" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
          Substitusi t₀, t₁
        </text>
        <text x="724" y="134" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill="#E6F2E9">
          → cari c₁, c₂
        </text>
      </svg>
    </div>
  );
};

const NonHomogenChangeVarDiagram: React.FC = () => {
  return (
    <div className="rounded-xl border border-[#DFD3C3] bg-[#FAF8F3] p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8B5E3C]">
          Transformasi • Teknik Peubah Variabel (Change of Variable)
        </span>
        <span className="font-mono text-[10px] text-[#78716C]">n = 2^k ↔ k = log₂ n</span>
      </div>
      <svg
        viewBox="0 0 780 120"
        className="h-auto w-full"
        role="img"
        aria-label="Diagram alur teknik peubah variabel dari T(n) menjadi relasi linier t_k dan kembali ke T(n)"
      >
        <defs>
          <marker id="arrow-cv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#8B5E3C" />
          </marker>
        </defs>
        {[
          { tag: 'INPUT', main: 'T(n) = 2T(n/2) + n', sub: 'Bukan linier pada n', bg: '#FFFFFF', dark: false },
          { tag: 'SUBSTITUSI', main: 'n = 2^k, tₖ = T(2^k)', sub: 'tₖ − 2tₖ₋₁ = 2^k', bg: '#F2ECE1', dark: false },
          { tag: 'SELESAIKAN', main: 'Pers. Karakteristik', sub: 'tₖ = c₁2^k + c₂k·2^k', bg: '#6F4E37', dark: true },
          { tag: 'KEMBALIKAN', main: 'k = log₂ n', sub: 'T(n) ∈ O(n log n)', bg: '#4D7C5A', dark: true },
        ].map((box, i) => {
          const x = 12 + i * 194;
          return (
            <g key={box.tag}>
              <rect
                x={x}
                y={16}
                width={170}
                height={88}
                rx={13}
                fill={box.bg}
                stroke={box.dark ? box.bg : '#DFD3C3'}
                strokeWidth={1.6}
              />
              <text
                x={x + 85}
                y={38}
                textAnchor="middle"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
                fill={box.dark ? '#EBDCC8' : '#8B5E3C'}
              >
                {box.tag}
              </text>
              <text
                x={x + 85}
                y={62}
                textAnchor="middle"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
                fill={box.dark ? '#FFFFFF' : '#1C1917'}
              >
                {box.main}
              </text>
              <text
                x={x + 85}
                y={85}
                textAnchor="middle"
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
                fill={box.dark ? '#E6F2E9' : '#78716C'}
              >
                {box.sub}
              </text>
              {i < 3 && (
                <line
                  x1={x + 172}
                  y1={60}
                  x2={x + 190}
                  y2={60}
                  stroke="#8B5E3C"
                  strokeWidth={1.8}
                  markerEnd="url(#arrow-cv)"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const MasterTheoremCasesDiagram: React.FC = () => {
  const cases = [
    {
      cond: 'a < b^d',
      label: 'KASUS 1 • KERJA AKAR DOMINAN',
      result: 'T(n) ∈ Θ(n^d)',
      example: 'Contoh: 2T(n/2) + n² → Θ(n²)',
      fill: '#FFFFFF',
      stroke: '#DFD3C3',
      dark: false,
    },
    {
      cond: 'a = b^d',
      label: 'KASUS 2 • SEIMBANG PER LEVEL',
      result: 'T(n) ∈ Θ(n^d log n)',
      example: 'Contoh: 4T(n/2) + n² → Θ(n² log n)',
      fill: '#6F4E37',
      stroke: '#6F4E37',
      dark: true,
    },
    {
      cond: 'a > b^d',
      label: 'KASUS 3 • DAUN REKURSI DOMINAN',
      result: 'T(n) ∈ Θ(n^(log_b a))',
      example: 'Contoh: 3T(n/2) + n → Θ(n^(log₂ 3))',
      fill: '#4D7C5A',
      stroke: '#4D7C5A',
      dark: true,
    },
  ];

  return (
    <div className="rounded-xl border border-[#DFD3C3] bg-[#FAF8F3] p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8B5E3C]">
          Peta 3 Kasus • Teorema Master untuk T(n) = aT(n/b) + Θ(n^d)
        </span>
        <span className="font-mono text-[10px] text-[#78716C]">Bandingkan a vs b^d</span>
      </div>
      <svg
        viewBox="0 0 780 154"
        className="h-auto w-full"
        role="img"
        aria-label="Diagram 3 kasus Teorema Master berdasarkan perbandingan nilai a dan b pangkat d"
      >
        {cases.map((c, i) => {
          const x = 12 + i * 258;
          return (
            <g key={c.cond}>
              <rect
                x={x}
                y={12}
                width={242}
                height={130}
                rx={14}
                fill={c.fill}
                stroke={c.stroke}
                strokeWidth={1.6}
              />
              <text
                x={x + 121}
                y={36}
                textAnchor="middle"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
                fill={c.dark ? '#EBDCC8' : '#8B5E3C'}
              >
                {c.label}
              </text>
              <rect
                x={x + 71}
                y={48}
                width={100}
                height={26}
                rx={8}
                fill={c.dark ? 'rgba(255,255,255,0.16)' : '#F2ECE1'}
              />
              <text
                x={x + 121}
                y={65}
                textAnchor="middle"
                fontSize="13"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
                fill={c.dark ? '#FFFFFF' : '#1C1917'}
              >
                {c.cond}
              </text>
              <text
                x={x + 121}
                y={99}
                textAnchor="middle"
                fontSize="13"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
                fill={c.dark ? '#FFFFFF' : '#6F4E37'}
              >
                {c.result}
              </text>
              <text
                x={x + 121}
                y={124}
                textAnchor="middle"
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
                fill={c.dark ? '#E6F2E9' : '#78716C'}
              >
                {c.example}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
