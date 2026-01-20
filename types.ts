
export interface Verse {
  id: number;
  text: string;
  book: string;
  chapter: number;
  verseNum: number;
}

export interface Book {
  name: string;
  id: string;
  category: 'Old' | 'New';
}

export interface OnboardingStep {
  title: string;
  description: string;
  targetId?: string;
}

export enum AppLanguage {
  FA = 'FA',
  EN = 'EN'
}
