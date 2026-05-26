export interface Question {
  id: string;
  category: 'overthinking' | 'luka-lama' | 'triggers' | 'healing';
  prompt: string;
  placeholder: string;
}

export interface WorksheetAnswers {
  [key: string]: string;
}

export interface PainPoint {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface WorksheetFeature {
  id: string;
  title: string;
  description: string;
  pillText: string;
  badgeColor: string;
}
