export const PROJECT_CATEGORIES = [
  'Residential',
  'Commercial',
  'Industrial',
  'Renovation',
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  location: string;
  value: string;
  duration: string;
  images: string[];
  description: string;
}
