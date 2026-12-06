export interface NavItem { label: string; to: string; icon: string }
export interface NavGroup { label: string; items: NavItem[] }
export const topNavItems: NavItem[] = [
  { label: 'Home', to: '/', icon: 'House' },
  { label: 'Start Learning', to: '/start', icon: 'GraduationCap' },
  { label: 'Learning Center', to: '/learn', icon: 'BookOpen' },
  { label: 'Practical Labs', to: '/labs', icon: 'FlaskConical' },
  { label: 'ServerGuard Toolkit', to: '/toolkit', icon: 'ShieldCheck' },
  { label: 'Documentation', to: '/docs', icon: 'FileText' },
  { label: 'Resources', to: '/resources', icon: 'Library' },
  { label: 'About', to: '/about', icon: 'Info' },
]
