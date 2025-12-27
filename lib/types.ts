export interface Question {
  number: number;
  category: string;
  text: string;
  options: {
    label: string;
    text: string;
    scores: Record<string, number>;
  }[];
}

export interface Scores {
  Builder: number;
  Entrepreneur: number;
  Specialist: number;
  Corporate: number;
  Educator: number;
  Hybrid: number;
}

export const ARCHETYPES = [
  { key: 'Builder', label: 'Строитель', color: 'bg-blue-500' },
  { key: 'Entrepreneur', label: 'Предприниматель', color: 'bg-purple-500' },
  { key: 'Specialist', label: 'Специалист', color: 'bg-green-500' },
  { key: 'Corporate', label: 'Корпоративный', color: 'bg-orange-500' },
  { key: 'Educator', label: 'Учитель', color: 'bg-pink-500' },
  { key: 'Hybrid', label: 'Гибрид', color: 'bg-cyan-500' },
] as const;
