export enum QuestionType {
  THEORY = 'theory',
  MATH = 'math'
}

export enum Difficulty {
  EASY = 'Fácil',
  MEDIUM = 'Medio',
  HARD = 'Difícil'
}

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  topic: string;
  text: string;
  options: Option[];
  correctOptionId: string;
  explanation: string;
  difficulty: Difficulty;
}

export interface ExamState {
  currentQuestionIndex: number;
  score: number;
  answers: Record<string, string>; // questionId -> selectedOptionId
  isFinished: boolean;
  history: Question[];
}

export enum AppStatus {
  IDLE = 'idle',
  LOADING_TEST = 'loading_test',
  EXAM = 'exam',
  RESULTS = 'results'
}

export interface TestCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  filterTopic?: string;
  isAi?: boolean;
}