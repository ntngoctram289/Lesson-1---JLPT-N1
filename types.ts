
export interface Flashcard {
  jp: string;
  reading: string;
  vn: string;
  type: string;
}

export interface QuizOption {
  text: string;
  rationale: string;
}

export interface QuizQuestion {
  question: string;
  correctAnswer: string;
  options: QuizOption[];
}

export interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}
