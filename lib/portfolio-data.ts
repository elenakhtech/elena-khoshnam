export const GITHUB_URL = 'https://github.com/elenakhtech'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/elena-khoshnam-605aaa434/'

export const SHOWINGPRO_FIGMA_URL = 'https://debug-yield-94379918.figma.site'

export type Project = {
  title: string
  description: string
  tags: string[]
  link?: { label: string; href: string }
  note?: string
}

export const projects: Project[] = [
  {
    title: 'DMV Wait-Time Manager',
    description:
      'A C++ simulation that lets an office manager test staffing changes before trying them. Cross-training one clerk cut the average wait by 57%.',
    tags: ['C++', 'OOP', 'Testing', 'Vercel'],
    link: { label: 'Live demo', href: 'https://dmv-dashboard-omega.vercel.app' },
  },
  {
    title: 'Athlete Earnings Data Pipeline',
    description:
      'A Python ETL pipeline with 21 data quality checks that loads into a Supabase (PostgreSQL) database.',
    tags: ['Python', 'pandas', 'PostgreSQL'],
    link: { label: 'Code', href: 'https://github.com/elenakhtech/athlete-earnings-pipeline' },
  },
  {
    title: 'ShowingPro',
    description:
      'A clickable app prototype for booking Las Vegas home showings, designed with Figma Make.',
    tags: ['Figma', 'UX', 'AI'],
    link: { label: 'Try the prototype', href: SHOWINGPRO_FIGMA_URL },
  },
  {
    title: 'Property Listings',
    description:
      'A demo real estate listings page built with Claude Code using a branch and pull request workflow.',
    tags: ['JavaScript', 'Claude Code', 'GitHub'],
    link: { label: 'Code', href: 'https://github.com/elenakhtech/property-listings' },
  },
  {
    title: 'Home Equity Loan Default Prediction',
    description:
      'A Random Forest model in SAS Studio that predicts home equity loan default with 89.93% accuracy and a KS statistic of 0.74, using property value, debt-to-income ratio, and credit history.',
    tags: ['SAS Studio', 'Random Forest', 'Predictive Modeling'],
    note: 'Class project · SAS Studio',
  },
]

export const skillGroups = [
  {
    name: 'Programming',
    skills: ['Python (pandas)', 'C++ (object-oriented design)', 'Java', 'SQL', 'Data Structures & Algorithms'],
  },
  {
    name: 'Software Development',
    skills: [
      'Git & GitHub',
      'Branches & pull requests',
      'Code review & issues',
      'Vercel',
      'GitHub Pages',
      'pytest',
      'Unit testing',
    ],
  },
  {
    name: 'AI-Assisted Development',
    skills: ['Claude Code', 'CLAUDE.md project instructions', 'AI-assisted changes with human review'],
  },
  {
    name: 'Data Engineering',
    skills: [
      'ETL pipelines',
      'Data cleaning & validation',
      'Automated data quality checks',
      'PostgreSQL (Supabase)',
      'SQLite',
    ],
  },
  {
    name: 'Data Analytics',
    skills: [
      'Predictive modeling (Random Forest)',
      'Statistical analysis',
      'Data visualization',
      'SAS Studio',
    ],
  },
  {
    name: 'Tools',
    skills: [
      'Linux (command line, scripting)',
      'PowerShell',
      'VS Code',
      'Figma (Figma Make)',
      'Prototyping',
    ],
  },
]
