import { createRouter, createWebHistory } from 'vue-router'
import { setPageSeo } from '@/utils/seo'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() { return { top: 0 } },
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/HomeView.vue'), meta: { title: 'Learn Linux Security', description: 'Learn Linux server security, hardening, auditing, and defensive operations through practical lessons and labs.' } },
    { path: '/start', name: 'start', component: () => import('@/views/StartLearningView.vue'), meta: { title: 'Start Learning', description: 'Start a structured ServerGuard learning path from Linux fundamentals to server security and auditing.' } },
    { path: '/learn', name: 'learn', component: () => import('@/views/LearnView.vue'), meta: { title: 'Linux Security Learning Center', description: 'Explore Linux security lessons covering fundamentals, networking, SSH, permissions, monitoring, and auditing.' } },
    { path: '/learn/:category/:slug', name: 'lesson', component: () => import('@/views/LearnView.vue'), meta: { title: 'Lesson' } },
    { path: '/labs', name: 'labs', component: () => import('@/views/LabsView.vue'), meta: { title: 'Linux Security Practical Labs', description: 'Practice Linux server security skills safely with guided command-line labs and real-world scenarios.' } },
    { path: '/toolkit', name: 'toolkit', component: () => import('@/views/ToolkitView.vue'), meta: { title: 'ServerGuard Toolkit', description: 'Use ServerGuard security tools and workflows for auditing, reporting, and Linux server hardening.' } },
    { path: '/docs', name: 'docs', component: () => import('@/views/DocumentationView.vue'), meta: { title: 'Linux Security Documentation', description: 'Read practical ServerGuard documentation for Linux security commands, concepts, auditing, and remediation.' } },
    { path: '/docs/:category/:slug?', name: 'doc-article', component: () => import('@/views/DocumentationView.vue'), meta: { title: 'Documentation' } },
    { path: '/resources', name: 'resources', component: () => import('@/views/ResourcesView.vue'), meta: { title: 'Linux Security Resources', description: 'Browse trusted Linux server security tools, references, guides, and learning resources.' } },
    { path: '/videos', name: 'videos', component: () => import('@/views/VideosView.vue'), meta: { title: 'Linux Security Videos', description: 'Watch and discover ServerGuard video lessons for Linux security, auditing, and server hardening.' } },
    { path: '/projects', name: 'projects', component: () => import('@/views/ProjectsView.vue'), meta: { title: 'Linux Security Projects', description: 'Explore hands-on Linux server security projects and practical defensive infrastructure builds.' } },
    { path: '/projects/:id', name: 'project-detail', component: () => import('@/views/ProjectsView.vue'), meta: { title: 'Project' } },
    { path: '/assessments', name: 'assessments', component: () => import('@/views/AssessmentsView.vue'), meta: { title: 'Assessments' } },
    { path: '/assessments/:id', name: 'assessment-detail', component: () => import('@/views/AssessmentsView.vue'), meta: { title: 'Assessment' } },
    { path: '/glossary', name: 'glossary', component: () => import('@/views/GlossaryView.vue'), meta: { title: 'Linux Security Glossary', description: 'Learn the terminology used in Linux server security, auditing, monitoring, and system hardening.' } },
    { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue'), meta: { title: 'About ServerGuard', description: 'Learn about ServerGuard, its mission, and its practical approach to Linux server security education.' } },
    { path: '/dashboard', redirect: '/start' },
    { path: '/scanner', redirect: '/labs' },
    { path: '/checks', redirect: '/learn' },
    { path: '/reports', redirect: '/toolkit' },
    { path: '/monitoring', redirect: '/learn' },
    { path: '/tutorials', redirect: '/start' },
    { path: '/documentation', redirect: '/docs' },
    { path: '/learning-lab', redirect: '/labs' },
    { path: '/settings', redirect: '/about' },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue'), meta: { title: 'Not Found' } },
  ],
})
router.afterEach((to) => {
  setPageSeo({
    title: String(to.meta.title || 'ServerGuard'),
    description: typeof to.meta.description === 'string' ? to.meta.description : undefined,
    path: to.fullPath,
    noindex: to.name === 'not-found',
  })
})
export default router
