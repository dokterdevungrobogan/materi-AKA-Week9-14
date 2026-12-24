import type { FieldEvaluation, PracticeQuestion, QuestionEvaluation, QuestionField } from '../types/study';

type Token =
  | { type: 'num'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'op'; value: string }
  | { type: 'lparen' }
  | { type: 'rparen' };

/**
 * Normalizes unicode math characters, LaTeX snippets, superscripts, and common typos
 * into a clean ASCII math expression for parsing.
 */
export function normalizeMathAscii(raw: string): string {
  let s = raw
    .trim()
    .replace(/[−–—]/g, '-')
    .replace(/[×·⋅]/g, '*')
    .replace(/[÷]/g, '/')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/⁴/g, '^4')
    .replace(/ⁿ/g, '^n')
    .replace(/ᵏ/g, '^k')
    .replace(/⌊/g, 'floor(')
    .replace(/⌋/g, ')')
    .replace(/\\lfloor/g, 'floor(')
    .replace(/\\rfloor/g, ')')
    .replace(/\\left/g, '')
    .replace(/\\right/g, '')
    .replace(/\\cdot/g, '*')
    .replace(/\\times/g, '*')
    .replace(/\\sqrt\s*\{([^}]+)\}/g, 'sqrt($1)')
    .replace(/\\frac\s*\{([^}]+)\}\s*\{([^}]+)\}/g, '(($1)/($2))')
    .replace(/\\log_2/g, 'log2')
    .replace(/\\log_\{2\}/g, 'log2')
    .replace(/\\log_3/g, 'log3')
    .replace(/\\log_\{3\}/g, 'log3')
    .replace(/\\log_5/g, 'log5')
    .replace(/\\log_\{5\}/g, 'log5')
    .replace(/\\ln/g, 'ln')
    .replace(/\\log/g, 'log')
    .replace(/√\s*\(([^)]+)\)/g, 'sqrt($1)')
    .replace(/√\s*([0-9a-zA-Z]+)/g, 'sqrt($1)')
    .replace(/\*\*/g, '^')
    .replace(/\[/g, '(')
    .replace(/\]/g, ')')
    .replace(/\{/g, '(')
    .replace(/\}/g, ')');

  // Normalize log_2 / log_3 / log_5 / lg / ln followed by variable without parens
  s = s.replace(/\blog_2\b/gi, 'log2');
  s = s.replace(/\blog_3\b/gi, 'log3');
  s = s.replace(/\blog_5\b/gi, 'log5');
  s = s.replace(/(?<![0-9^])\b3log\s*\(?n\)?/gi, 'log3(n)');
  s = s.replace(/\blg\b/gi, 'log2');
  s = s.replace(/\b(log2|log3|log5|log|ln|sqrt)\s+([a-zA-Z0-9]+)\b/gi, '$1($2)');

  // Replace dot-as-multiply when written like "(1/5).4^n" or "20 . 3^n"
  s = s.replace(/(\))\s*\.\s*(?=[0-9a-zA-Z(])/g, '$1*');
  s = s.replace(/(?<=[0-9])\s+\.\s+(?=[0-9a-zA-Z(])/g, '*');

  return s;
}

const FUNCTIONS = new Set(['log2', 'log3', 'log5', 'log', 'ln', 'sqrt', 'floor', 'abs']);

function tokenize(expr: string): Token[] | null {
  const s = normalizeMathAscii(expr).replace(/\s+/g, '');
  const tokens: Token[] = [];
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    if (/[0-9.]/.test(ch)) {
      const start = i;
      let dotCount = 0;
      while (i < s.length && /[0-9.]/.test(s[i])) {
        if (s[i] === '.') dotCount++;
        i++;
      }
      if (dotCount > 1) return null;
      const numStr = s.slice(start, i);
      const val = Number(numStr);
      if (Number.isNaN(val)) return null;
      tokens.push({ type: 'num', value: val });
      continue;
    }

    if (/[a-zA-Z_]/.test(ch)) {
      let matchedFn: string | null = null;
      for (const fn of ['floor', 'sqrt', 'log2', 'log3', 'log5', 'log', 'abs', 'ln']) {
        if (s.slice(i, i + fn.length).toLowerCase() === fn) {
          matchedFn = fn;
          break;
        }
      }
      if (matchedFn) {
        tokens.push({ type: 'ident', value: matchedFn });
        i += matchedFn.length;
        continue;
      }
      tokens.push({ type: 'ident', value: ch.toLowerCase() });
      i++;
      continue;
    }

    if ('+-*/^'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }

    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i++;
      continue;
    }

    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i++;
      continue;
    }

    return null;
  }

  // Insert implicit multiplication tokens
  const withMul: Token[] = [];
  for (let k = 0; k < tokens.length; k++) {
    const cur = tokens[k];
    const prev = withMul[withMul.length - 1];
    if (prev) {
      const prevIsVal =
        prev.type === 'num' ||
        prev.type === 'rparen' ||
        (prev.type === 'ident' && !FUNCTIONS.has(prev.value));
      const curStartsVal =
        cur.type === 'num' || cur.type === 'lparen' || cur.type === 'ident';
      if (prevIsVal && curStartsVal) {
        withMul.push({ type: 'op', value: '*' });
      }
    }
    withMul.push(cur);
  }

  return withMul;
}

/**
 * Safe recursive-descent math expression evaluator.
 */
export function evaluateExpr(expr: string, vars: Record<string, number>): number | null {
  const tokens = tokenize(expr);
  if (!tokens || tokens.length === 0) return null;

  let pos = 0;
  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  function parseAddSub(): number | null {
    let left = parseMulDiv();
    if (left === null) return null;
    while (peek()?.type === 'op' && /^[+-]$/.test((peek() as { type: 'op'; value: string }).value)) {
      const op = (consume() as { type: 'op'; value: string }).value;
      const right = parseMulDiv();
      if (right === null) return null;
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseMulDiv(): number | null {
    let left = parseUnary();
    if (left === null) return null;
    while (peek()?.type === 'op' && /^[*/]$/.test((peek() as { type: 'op'; value: string }).value)) {
      const op = (consume() as { type: 'op'; value: string }).value;
      const right = parseUnary();
      if (right === null) return null;
      if (op === '/') {
        if (Math.abs(right) < 1e-12) return null;
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parseUnary(): number | null {
    if (peek()?.type === 'op' && (peek() as { type: 'op'; value: string }).value === '+') {
      consume();
      return parseUnary();
    }
    if (peek()?.type === 'op' && (peek() as { type: 'op'; value: string }).value === '-') {
      consume();
      const val = parseUnary();
      return val === null ? null : -val;
    }
    return parsePower();
  }

  function parsePower(): number | null {
    const base = parsePrimary();
    if (base === null) return null;
    if (peek()?.type === 'op' && (peek() as { type: 'op'; value: string }).value === '^') {
      consume();
      const exp = parseUnary();
      if (exp === null) return null;
      const result = Math.pow(base, exp);
      return Number.isFinite(result) ? result : null;
    }
    return base;
  }

  function parsePrimary(): number | null {
    const tok = peek();
    if (!tok) return null;

    if (tok.type === 'num') {
      consume();
      return tok.value;
    }

    if (tok.type === 'ident') {
      consume();
      if (FUNCTIONS.has(tok.value)) {
        let arg: number | null = null;
        if (peek()?.type === 'lparen') {
          consume();
          arg = parseAddSub();
          if (arg === null || peek()?.type !== 'rparen') return null;
          consume();
        } else {
          arg = parsePrimary();
        }
        if (arg === null) return null;
        switch (tok.value) {
          case 'log2':
          case 'log':
            return arg > 0 ? Math.log2(arg) : null;
          case 'log3':
            return arg > 0 ? Math.log(arg) / Math.log(3) : null;
          case 'log5':
            return arg > 0 ? Math.log(arg) / Math.log(5) : null;
          case 'ln':
            return arg > 0 ? Math.log(arg) : null;
          case 'sqrt':
            return arg >= 0 ? Math.sqrt(arg) : null;
          case 'floor':
            return Math.floor(arg);
          case 'abs':
            return Math.abs(arg);
          default:
            return null;
        }
      }
      if (tok.value === 'e') return Math.E;
      if (tok.value in vars) return vars[tok.value];
      return null;
    }

    if (tok.type === 'lparen') {
      consume();
      const inner = parseAddSub();
      if (inner === null || peek()?.type !== 'rparen') return null;
      consume();
      return inner;
    }

    return null;
  }

  const res = parseAddSub();
  if (res === null || pos !== tokens.length || !Number.isFinite(res)) return null;
  return res;
}

function normalizePlainText(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[.,;:!?'"`]/g, '')
    .replace(/\s+/g, ' ');
}

function stripLhsAssignment(raw: string): string {
  const s = raw.trim();
  return s.replace(/^[a-zA-Z]\s*(?:\(\s*[a-zA-Z]\s*\)|_\{?[a-zA-Z]\}?|[nkN])\s*=\s*/, '').trim();
}

function evaluateConcept(user: string, expectedList: string[]): boolean {
  const normUser = normalizePlainText(user);
  if (!normUser) return false;
  for (const exp of expectedList) {
    const normExp = normalizePlainText(exp);
    if (normUser === normExp) return true;
    if (normExp.length >= 4 && normUser.includes(normExp)) return true;
  }
  return false;
}

function normalizeBigO(raw: string): string {
  let s = normalizeMathAscii(raw).toLowerCase();
  s = s.replace(/∈/g, '').replace(/\\in/g, '').trim();
  const wrapMatch = s.match(/^(?:o|big-?o|theta|big-?theta|θ|omega|ω)\s*\((.*)\)$/);
  if (wrapMatch) {
    s = wrapMatch[1].trim();
  }
  while (s.startsWith('(') && s.endsWith(')')) {
    const inner = s.slice(1, -1).trim();
    let depth = 0;
    let balanced = true;
    for (const c of inner) {
      if (c === '(') depth++;
      if (c === ')') depth--;
      if (depth < 0) balanced = false;
    }
    if (balanced && depth === 0) s = inner;
    else break;
  }

  // Canonicalize n^(log2 3) and n^(log3 2) / 2^(log3 n) variants BEFORE stripping general log(n)
  s = s.replace(/n\^\(?log2\(?3\)?\)?/g, 'n^log2(3)');
  s = s.replace(/n\^\(?log_?2\s*3\)?/g, 'n^log2(3)');
  s = s.replace(/n\^1\.58\d*/g, 'n^log2(3)');
  s = s.replace(/n\^\(?log3\(?2\)?\)?/g, 'n^log3(2)');
  s = s.replace(/n\^\(?log_?3\s*2\)?/g, 'n^log3(2)');
  s = s.replace(/2\^\(?log3\(?n\)?\)?/g, 'n^log3(2)');
  s = s.replace(/n\^0\.63\d*/g, 'n^log3(2)');

  s = s
    .replace(/log_?2\s*\(?n\)?/g, 'logn')
    .replace(/log_?3\s*\(?n\)?/g, 'logn')
    .replace(/log\s*\(?n\)?/g, 'logn')
    .replace(/ln\s*\(?n\)?/g, 'logn')
    .replace(/lg\s*\(?n\)?/g, 'logn')
    .replace(/\*/g, '')
    .replace(/\s+/g, '');

  if (s === 'n*n' || s === 'nn') s = 'n^2';
  if (s === 'lognn') s = 'nlogn';
  if (s === 'lognn^2') s = 'n^2logn';
  if (s === '3^(n+1)') s = '3^n';
  if (s === '2^(n+1)') s = '2^n';
  if (s === '1.618^n' || s === '1.62^n' || s === 'phi^n' || s === 'φ^n' || s === '((1+sqrt(5))/2)^n' || s === '(1+sqrt(5))/2^n') {
    return 'phi^n';
  }
  return s;
}

function evaluateBigO(user: string, expectedList: string[]): boolean {
  const normUser = normalizeBigO(user);
  if (!normUser) return false;
  for (const exp of expectedList) {
    if (normUser === normalizeBigO(exp)) return true;
  }
  return false;
}

function normalizeBaseCase(raw: string): string {
  return normalizeMathAscii(raw)
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/jika|untuk|if|for|when/g, '')
    .replace(/^[a-z](?:\(([0-9]+)\)|_?([0-9]+))=/g, 'f($1$2)=');
}

function evaluateBaseCase(user: string, expectedList: string[]): boolean {
  const normUser = normalizeBaseCase(user);
  if (!normUser) return false;
  const splitParts = (str: string) =>
    str
      .split(/[,;]|\bdan\b|\band\b/i)
      .map((p) => normalizeBaseCase(p))
      .filter(Boolean)
      .sort();

  const userParts = splitParts(user);

  for (const exp of expectedList) {
    if (normUser === normalizeBaseCase(exp)) return true;
    const expParts = splitParts(exp);
    if (
      userParts.length === expParts.length &&
      userParts.every((p, idx) => p === expParts[idx])
    ) {
      return true;
    }
  }
  return false;
}

function canonicalizeRecurrenceRhs(raw: string): string {
  let s = normalizeMathAscii(raw);
  s = stripLhsAssignment(s);
  // Normalize uppercase N to n
  s = s.replace(/\bN\b/g, 'n');
  // floor(n/2) or n/2 inside function call -> w
  s = s.replace(/[a-zA-Z]\s*\(\s*floor\s*\(\s*n\s*\/\s*2\s*\)\s*\)/gi, '(w)');
  s = s.replace(/[a-zA-Z]\s*\(\s*n\s*\/\s*2\s*\)/gi, '(w)');
  // n/3 inside function call -> m
  s = s.replace(/[a-zA-Z]\s*\(\s*floor\s*\(\s*n\s*\/\s*3\s*\)\s*\)/gi, '(m)');
  s = s.replace(/[a-zA-Z]\s*\(\s*n\s*\/\s*3\s*\)/gi, '(m)');
  // n/5 inside function call -> p
  s = s.replace(/[a-zA-Z]\s*\(\s*n\s*\/\s*5\s*\)/gi, '(p)');
  // f(n-1) or t_{n-1} or f(k-1) -> u
  s = s.replace(/[a-zA-Z]\s*\(\s*[nk]\s*-\s*1\s*\)/gi, '(u)');
  s = s.replace(/t_?\(\s*[nk]\s*-\s*1\s*\)/gi, '(u)');
  s = s.replace(/t_?[nk]-1/gi, '(u)');
  // f(n-2) or t_{n-2} -> v
  s = s.replace(/[a-zA-Z]\s*\(\s*[nk]\s*-\s*2\s*\)/gi, '(v)');
  s = s.replace(/t_?\(\s*[nk]\s*-\s*2\s*\)/gi, '(v)');
  s = s.replace(/t_?[nk]-2/gi, '(v)');
  // f(n-3) -> z
  s = s.replace(/[a-zA-Z]\s*\(\s*[nk]\s*-\s*3\s*\)/gi, '(z)');
  return s;
}

function evaluateRecurrence(user: string, field: QuestionField): boolean {
  const userCanon = canonicalizeRecurrenceRhs(user);
  const testPoints = [
    { n: 4, k: 4, u: 7, v: 3, w: 5, m: 6, p: 8, z: 2 },
    { n: 6, k: 6, u: 11, v: 5, w: 9, m: 10, p: 12, z: 4 },
    { n: 9, k: 9, u: 19, v: 8, w: 13, m: 15, p: 18, z: 6 },
    { n: 12, k: 12, u: 29, v: 13, w: 17, m: 21, p: 25, z: 9 },
  ];

  for (const exp of field.expected) {
    const expCanon = canonicalizeRecurrenceRhs(exp);
    if (userCanon.replace(/\s+/g, '').toLowerCase() === expCanon.replace(/\s+/g, '').toLowerCase()) {
      return true;
    }
    let allMatch = true;
    for (const pt of testPoints) {
      const uv = evaluateExpr(userCanon, pt);
      const ev = evaluateExpr(expCanon, pt);
      if (uv === null || ev === null || Math.abs(uv - ev) > 1e-5) {
        allMatch = false;
        break;
      }
    }
    if (allMatch) return true;
  }
  return false;
}

function parseEquationToZeroExpr(raw: string): string {
  const s = normalizeMathAscii(raw).replace(/[xλ]/gi, 'r');
  if (s.includes('=')) {
    const [lhs, rhs] = s.split('=');
    return `(${lhs}) - (${rhs})`;
  }
  return s;
}

function evaluateCharacteristicEq(user: string, field: QuestionField): boolean {
  const userPoly = parseEquationToZeroExpr(user);
  const sampleR = [-3.2, -1.7, 0.3, 1.4, 2.7, 5.1];

  for (const exp of field.expected) {
    const expPoly = parseEquationToZeroExpr(exp);
    const ratios: number[] = [];
    let valid = true;
    for (const r of sampleR) {
      const uv = evaluateExpr(userPoly, { r });
      const ev = evaluateExpr(expPoly, { r });
      if (uv === null || ev === null) {
        valid = false;
        break;
      }
      if (Math.abs(ev) > 1e-5) {
        ratios.push(uv / ev);
      }
    }
    if (valid && ratios.length >= 4) {
      const first = ratios[0];
      if (Math.abs(first) > 1e-5 && ratios.every((rt) => Math.abs(rt - first) < 1e-4)) {
        return true;
      }
    }
  }
  return false;
}

function extractNumbersOrExprs(raw: string): number[] | null {
  const cleaned = raw
    .replace(/\(.*?(?:ganda|kembar|multiplisitas|double|repeated).*?\)/gi, '')
    .replace(/(?:akar\s*ganda|kembar|ganda)\s*[0-9]*/gi, '');

  const chunks = cleaned
    .split(/[,;\n]|\bdan\b|\band\b/i)
    .map((c) => c.trim())
    .filter(Boolean);

  if (chunks.length === 0) return null;

  const values: number[] = [];
  for (const chunk of chunks) {
    const stripped = chunk.replace(/^[a-zA-Z](?:_?[0-9]+)?\s*=\s*/, '').trim();
    const val = evaluateExpr(stripped, {});
    if (val === null) return null;
    values.push(val);
  }
  return values;
}

function evaluateNumberSet(user: string, expectedList: string[]): boolean {
  const userVals = extractNumbersOrExprs(user);
  if (!userVals || userVals.length === 0) return false;
  const sortedUser = [...userVals].sort((a, b) => a - b);

  for (const exp of expectedList) {
    const expVals = extractNumbersOrExprs(exp);
    if (!expVals) continue;
    const sortedExp = [...expVals].sort((a, b) => a - b);
    if (
      sortedUser.length === sortedExp.length &&
      sortedUser.every((v, idx) => Math.abs(v - sortedExp[idx]) < 1e-3)
    ) {
      return true;
    }
  }
  return false;
}

function evaluateSingleNumber(user: string, expectedList: string[]): boolean {
  const cleaned = user
    .replace(/\b(kali|pemindahan|operasi|langkah|buah|piring|step)\b/gi, '')
    .replace(/^[a-zA-Z]\s*\(\s*[0-9]+\s*\)\s*=\s*/, '')
    .trim();
  const uv = evaluateExpr(cleaned, {});
  if (uv === null) return false;
  return expectedList.some((exp) => {
    const ev = evaluateExpr(exp, {});
    return ev !== null && Math.abs(uv - ev) < 1e-4;
  });
}

function evaluateAlgebraVar(user: string, field: QuestionField, varName: 'n' | 'k'): boolean {
  const userExpr = stripLhsAssignment(user).replace(/\bN\b/g, 'n');
  const domain = field.verifyDomain ?? [1, 2, 3, 4, 5];
  const candidateExpected = field.verifyExpr ? [field.verifyExpr, ...field.expected] : field.expected;

  for (const exp of candidateExpected) {
    const expExpr = stripLhsAssignment(exp).replace(/\bN\b/g, 'n');
    let allMatch = true;
    for (const val of domain) {
      const uv = evaluateExpr(userExpr, { [varName]: val });
      const ev = evaluateExpr(expExpr, { [varName]: val });
      if (uv === null || ev === null) {
        allMatch = false;
        break;
      }
      const tol = Math.max(1e-4, Math.abs(ev) * 1e-4);
      if (Math.abs(uv - ev) > tol) {
        allMatch = false;
        break;
      }
    }
    if (allMatch) return true;
  }

  return false;
}

function evaluateSubstitutionVar(user: string, expectedList: string[]): boolean {
  const norm = (s: string) =>
    normalizeMathAscii(s)
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/misalkan|misal|asumsikan|let/g, '');
  const u = norm(user);
  if (!u) return false;
  return expectedList.some((exp) => u === norm(exp));
}

export function evaluateField(field: QuestionField, rawUserInput: string): FieldEvaluation {
  const userValue = rawUserInput.trim();
  const isEmpty = userValue.length === 0;

  if (isEmpty) {
    return {
      fieldId: field.id,
      label: field.label,
      isCorrect: false,
      isEmpty: true,
      userValue: '',
      feedback: 'Belum diisi.',
      idealLatex: field.idealLatex,
    };
  }

  let isCorrect = false;
  switch (field.evaluator) {
    case 'concept':
      isCorrect = evaluateConcept(userValue, field.expected);
      break;
    case 'base-case':
      isCorrect = evaluateBaseCase(userValue, field.expected);
      break;
    case 'recurrence':
      isCorrect = evaluateRecurrence(userValue, field);
      break;
    case 'big-o':
      isCorrect = evaluateBigO(userValue, field.expected);
      break;
    case 'characteristic-eq':
      isCorrect = evaluateCharacteristicEq(userValue, field);
      break;
    case 'roots':
    case 'constant-pair':
      isCorrect = evaluateNumberSet(userValue, field.expected);
      break;
    case 'algebra-n':
      isCorrect = evaluateAlgebraVar(userValue, field, 'n');
      break;
    case 'algebra-k':
      isCorrect = evaluateAlgebraVar(userValue, field, 'k');
      break;
    case 'substitution-var':
      isCorrect = evaluateSubstitutionVar(userValue, field.expected);
      break;
    case 'number':
      isCorrect = evaluateSingleNumber(userValue, field.expected);
      break;
  }

  return {
    fieldId: field.id,
    label: field.label,
    isCorrect,
    isEmpty: false,
    userValue,
    feedback: isCorrect
      ? 'Tepat! Jawaban sesuai secara matematis.'
      : field.hint ?? 'Masih kurang tepat — cek kembali bentuk rumus atau konstanta.',
    idealLatex: field.idealLatex,
  };
}

export function evaluateQuestion(
  question: PracticeQuestion,
  userAnswers: Record<string, string>
): QuestionEvaluation {
  const fields = question.fields.map((field) =>
    evaluateField(field, userAnswers[field.id] ?? '')
  );
  const correctCount = fields.filter((f) => f.isCorrect).length;
  return {
    checkedAt: Date.now(),
    allCorrect: correctCount === fields.length,
    correctCount,
    totalCount: fields.length,
    fields,
  };
}
