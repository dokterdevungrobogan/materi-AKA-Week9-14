export type ModuleId = 'clo-3' | 'clo-4';
export type BoardTab = 'materi' | 'latihan';

export type DiagramId =
  | 'five-steps-flow'
  | 'linear-recursion-chain'
  | 'binrec-halving'
  | 'recursion-tree-divide'
  | 'characteristic-flow'
  | 'non-homogen-change-var'
  | 'master-theorem-cases';

export interface DerivationStep {
  label?: string;
  math?: string;
  note?: string;
}

export interface StudyExample {
  title: string;
  badge?: string;
  pseudocode?: string;
  recurrenceLatex?: string;
  summaryPoints?: string[];
  methods?: {
    title: string;
    steps: DerivationStep[];
  }[];
  conclusionLatex?: string;
  diagramId?: DiagramId;
}

export interface StudySection {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  intro?: string;
  keyFormulaLatex?: string;
  keyFormulaCaption?: string;
  bulletPoints?: {
    title: string;
    description: string;
    mathLatex?: string;
  }[];
  diagramId?: DiagramId;
  examples?: StudyExample[];
  callout?: {
    title: string;
    body: string;
    mathLatex?: string;
  };
}

export type EvaluatorKind =
  | 'concept'
  | 'base-case'
  | 'recurrence'
  | 'big-o'
  | 'characteristic-eq'
  | 'roots'
  | 'constant-pair'
  | 'algebra-n'
  | 'algebra-k'
  | 'substitution-var'
  | 'number';

export interface QuestionField {
  id: string;
  label: string;
  stepTag?: string;
  rubricPoints?: number;
  placeholder: string;
  helperText?: string;
  evaluator: EvaluatorKind;
  expected: string[];
  /** Optional algebraic formula for numerical verification (variable n, k, or r) */
  verifyExpr?: string;
  /** Optional sample domain values for numerical verification */
  verifyDomain?: number[];
  /** Display answer rendered via KaTeX in the answer key */
  idealLatex: string;
  /** Optional hint shown if incorrect */
  hint?: string;
}

export interface PracticeQuestion {
  id: string;
  number: number;
  title: string;
  sourceTag: string;
  typeLabel: 'Analisis UAS' | 'Guided Solver' | 'Drill Teorema Master';
  difficulty: 'Dasar' | 'Menengah' | 'Lanjutan';
  prompt: string;
  pseudocode?: string;
  recurrenceLatex?: string;
  extraInfo?: string;
  fields: QuestionField[];
  solutionSteps: {
    title: string;
    explanation?: string;
    mathLatex?: string;
  }[];
  finalSummaryLatex: string;
}

export interface ModuleDefinition {
  id: ModuleId;
  code: string;
  weekBadge: string;
  boardTitle: string;
  title: string;
  shortDescription: string;
  tags: string[];
  slideReference: string;
  sections: StudySection[];
  questions: PracticeQuestion[];
}

export interface FieldEvaluation {
  fieldId: string;
  label: string;
  isCorrect: boolean;
  isEmpty: boolean;
  userValue: string;
  feedback: string;
  idealLatex: string;
}

export interface QuestionEvaluation {
  checkedAt: number;
  allCorrect: boolean;
  correctCount: number;
  totalCount: number;
  fields: FieldEvaluation[];
}

export interface PersistedProgress {
  /** questionId -> { fieldId -> userInput } */
  answers: Record<string, Record<string, string>>;
  /** questionId -> whether solved (all fields correct on check) */
  completed: Record<string, boolean>;
}
