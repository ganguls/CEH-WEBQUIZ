export interface Question {
  id: number;
  text: string;
  options: string[];
  answer: number; // 0 for A, 1 for B, 2 for C, 3 for D
  tag: 'crypto' | 'network' | 'malware' | 'cloud' | 'web' | 'social' | 'mobile' | 'general';
  tagLabel: string;
  explanation: string;
}

export interface QuizState {
  answers: Record<number, number>; // questionId -> selectedOptionIndex
  saved: Record<number, boolean>; // questionId -> isSaved
  filter: 'all' | 'unanswered' | 'correct' | 'wrong' | 'saved';
  tagFilter: string | null;
  searchQuery: string;
  isExamMode: boolean; // exam mode or practice mode (with instant feedback)
  examSubmitted: boolean;
  activeTab: 'quiz' | 'stats' | 'flashcards' | 'saved';
  currentQuestionIndex: number; // For single-question-at-a-time navigation (great for mobile)
  streak: number;
  lastActiveDate: string | null;
}
