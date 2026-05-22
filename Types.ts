export type Question = {
  id: number;
  question: string;
  answers: Answers[];
};

export type Answers = {
  id: string;
  text: string;
  correct: boolean;
};
