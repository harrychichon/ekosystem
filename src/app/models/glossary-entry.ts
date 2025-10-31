export const GLOSSARY_DOMAINS = [
  'Angular',
  'React',
  'React Native',
  'Node.js',
  'Database',
  'General',
  'CSS',
  'SASS',
  'Tailwind CSS',
  'HTML',
  'JavaScript',
  'TypeScript',
  'Agile',
  'Backend',
  'Testing',
  'DevOps',
  'UX/UI',
  'Other',
] as const;

export type GlossaryDomain = (typeof GLOSSARY_DOMAINS)[number];

export interface GlossaryEntry {
  term: string;
  definition: {
    en: string;
    sv: string;
  };
  domains: GlossaryDomain[];
  createdAt: string;
  updatedAt: string;
}
