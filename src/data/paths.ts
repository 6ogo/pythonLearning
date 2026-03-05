import { PathDefinition } from './types';

export const PATHS: PathDefinition[] = [
  {
    id: 'core',
    title: 'Core Python',
    subtitle: 'Start Here',
    description: 'Master the fundamentals every Python developer needs. From installation to functions, this is the foundation all specializations build on.',
    icon: '\uD83D\uDC0D',
    color: '#22c55e',
    moduleIds: ['core-1', 'core-2', 'core-3', 'core-4', 'core-5', 'core-6'],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    subtitle: 'Analyze & Visualize',
    description: 'Turn raw data into insights. Learn pandas, visualization, statistics, machine learning, and building data pipelines.',
    icon: '\uD83D\uDCCA',
    color: '#06b6d4',
    moduleIds: ['core-1', 'core-2', 'core-3', 'core-4', 'core-5', 'core-6', 'ds-1', 'ds-2', 'ds-3', 'ds-4', 'ds-5'],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    subtitle: 'Build & Deploy',
    description: 'Build web applications with Flask. Learn databases, REST APIs, frontend integration, and deployment to production.',
    icon: '\uD83C\uDF10',
    color: '#f59e0b',
    moduleIds: ['core-1', 'core-2', 'core-3', 'core-4', 'core-5', 'core-6', 'web-1', 'web-2', 'web-3', 'web-4', 'web-5'],
  },
  {
    id: 'automation',
    title: 'Automation',
    subtitle: 'Automate Everything',
    description: 'Replace hours of manual work with Python scripts. File operations, Excel, web scraping, email, and enterprise workflows.',
    icon: '\u2699\uFE0F',
    color: '#ef4444',
    moduleIds: ['core-1', 'core-2', 'core-3', 'core-4', 'core-5', 'core-6', 'auto-1', 'auto-2', 'auto-3', 'auto-4', 'auto-5'],
  },
  {
    id: 'devops',
    title: 'DevOps',
    subtitle: 'Ship & Scale',
    description: 'Master the tools and practices for shipping Python applications. Git, virtual environments, Docker, CI/CD, and cloud deployment.',
    icon: '\uD83D\uDE80',
    color: '#8b5cf6',
    moduleIds: ['core-1', 'core-2', 'core-3', 'core-4', 'core-5', 'core-6', 'devops-1', 'devops-2', 'devops-3', 'devops-4', 'devops-5'],
  },
];
