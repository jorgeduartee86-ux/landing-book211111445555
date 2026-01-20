export interface ChapterPreview {
  number: string;
  title: string;
  description: string;
  icon: 'Brain' | 'Wind' | 'Activity' | 'Moon' | 'Zap' | 'Heart' | 'Shield';
}

export interface PainPoint {
  title: string;
  description: string;
}

export interface Benefit {
  title: string;
  description: string;
}