export const GITHUB_URL = 'https://github.com/elenakhtech'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/elena-khoshnam-605aaa434/'

// Replace with the ShowingPro Figma Make prototype URL once available.
export const SHOWINGPRO_FIGMA_URL = ''

export type Project = {
  title: string
  description: string
  tags: string[]
  link: { label: string; href: string }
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
]

export const skillGroups = [
  { name: 'Programming', skills: ['Python', 'C++', 'Java', 'SQL'] },
  { name: 'Tools', skills: ['Git', 'GitHub', 'Vercel', 'Claude Code', 'Figma'] },
  { name: 'Data', skills: ['pandas', 'PostgreSQL', 'Data analysis'] },
]
