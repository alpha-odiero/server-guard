export interface NavItem { label: string; to: string; icon?: string; description?: string }
export interface NavGroup { label: string; to?: string; items?: NavItem[]; featured?: { title: string; description: string; to: string; cta: string } }

export const topNavItems: NavItem[] = [
  { label: 'Home', to: '/', icon: 'House' },
  { label: 'Start Learning', to: '/start', icon: 'GraduationCap' },
  { label: 'Learning Center', to: '/learn', icon: 'BookOpen' },
  { label: 'Practical Labs', to: '/labs', icon: 'FlaskConical' },
  { label: 'Projects', to: '/projects', icon: 'Folder' },
  { label: 'Assessments', to: '/assessments', icon: 'Award' },
  { label: 'Resources', to: '/resources', icon: 'Library' },
  { label: 'Videos', to: '/videos', icon: 'Video' },
  { label: 'Glossary', to: '/glossary', icon: 'BookOpen' },
  { label: 'ServerGuard Toolkit', to: '/toolkit', icon: 'ShieldCheck' },
  { label: 'Documentation', to: '/docs', icon: 'FileText' },
  { label: 'About', to: '/about', icon: 'Info' },
]

export const mainNav: NavGroup[] = [
  {
    label: 'Learn',
    items: [
      { label: 'Learning Paths', to: '/start', description: 'Structured paths from basics to applied projects.' },
      { label: 'Linux Foundations', to: '/learn/01-linux-foundations/what-is-linux', description: 'Terminal, filesystem, users, and permissions.' },
      { label: 'Users and Permissions', to: '/learn/03-users-and-permissions/understanding-users-and-groups', description: 'Ownership, modes, sudo policy, and PAM.' },
      { label: 'SSH Security', to: '/learn/08-ssh-security/what-is-ssh', description: 'Secure remote access and avoid lockouts.' },
      { label: 'Firewall Security', to: '/learn/09-firewall-network-defence/what-is-a-firewall', description: 'Control network exposure with UFW and nftables.' },
      { label: 'Security Auditing', to: '/learn/11-security-auditing-monitoring/what-are-linux-logs', description: 'Read evidence and prioritize findings.' },
    ],
    featured: { title: 'New to Linux security?', description: 'Follow a guided path built for beginners.', to: '/start', cta: 'Start Learning' },
  },
  { label: 'Linux Fundamentals', to: '/learn/01-linux-foundations/what-is-linux' },
  { label: 'Server Security', to: '/learn/10-server-hardening/what-is-server-hardening' },
  { label: 'Tutorials', to: '/learn' },
  {
    label: 'Practice',
    items: [
      { label: 'Practical Labs', to: '/labs', description: 'Safe, simulated security exercises.' },
      { label: 'Applied Projects', to: '/projects', description: 'Scenario-based projects with deliverables.' },
      { label: 'Assessments', to: '/assessments', description: 'Module quizzes and the academy final check.' },
      { label: 'ServerGuard Toolkit', to: '/toolkit', description: 'The Python auditing CLI behind the lessons.' },
    ],
    featured: { title: 'Learn by doing', description: 'Practice concepts with simulated, risk-free labs.', to: '/projects', cta: 'Browse Projects' },
  },
  {
    label: 'Resources',
    items: [
      { label: 'Resource Library', to: '/resources', description: 'Verified manuals, courses, labs, and tools.' },
      { label: 'Video Learning', to: '/videos', description: 'Instructional videos mapped to modules.' },
      { label: 'Glossary', to: '/glossary', description: 'Plain-language definitions for Linux security terms.' },
      { label: 'Documentation', to: '/docs', description: 'Academy guides and project documentation.' },
      { label: 'Command Reference', to: '/resources', description: 'Common commands with safe examples.' },
      { label: 'About ServerGuard', to: '/about', description: 'Project purpose and learning approach.' },
    ],
    featured: { title: 'Need a reference?', description: 'Find commands, checklists, and guides.', to: '/resources', cta: 'Browse Resources' },
  },
]
