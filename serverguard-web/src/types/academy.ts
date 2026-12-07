export type ResourceCategory = 'official' | 'course' | 'lab' | 'tool' | 'video' | 'reading'
export type AccessLevel = 'Free' | 'Free audit' | 'Freemium' | 'Paid' | 'Open source'

export interface Resource {
  id: string
  title: string
  description: string
  url: string
  category: ResourceCategory
  publisher: string
  access: AccessLevel
  tags: string[]
  modules: string[]
  featured?: boolean
}

export interface VideoResource {
  id: string
  title: string
  description: string
  youtubeId?: string
  url: string
  channel: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  tags: string[]
  modules: string[]
  duration?: string
  featured?: boolean
}

export interface ProjectStep {
  title: string
  detail: string
  command?: string
}

export interface Project {
  id: string
  title: string
  summary: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  time: string
  moduleSlug: string
  scenario: string
  objectives: string[]
  requirements: string[]
  steps: ProjectStep[]
  security: string[]
  pitfalls: string[]
  deliverables: string[]
  verification: string[]
  resources: string[]
}

export interface GlossaryTerm {
  term: string
  definition: string
  category: string
  related: string[]
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  answer: number
  explanation: string
}

export interface Assessment {
  id: string
  moduleSlug: string
  title: string
  description: string
  passingScore: number
  questions: QuizQuestion[]
}

export interface QuizResult {
  assessmentId: string
  score: number
  passed: boolean
  completedAt: string
}
