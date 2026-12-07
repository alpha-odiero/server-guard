import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() { return { top: 0 } },
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/HomeView.vue'), meta: { title: 'Home' } },
    { path: '/start', name: 'start', component: () => import('@/views/StartLearningView.vue'), meta: { title: 'Start Learning' } },
    { path: '/learn', name: 'learn', component: () => import('@/views/LearnView.vue'), meta: { title: 'Learning Center' } },
    { path: '/learn/:category/:slug', name: 'lesson', component: () => import('@/views/LearnView.vue'), meta: { title: 'Lesson' } },
    { path: '/labs', name: 'labs', component: () => import('@/views/LabsView.vue'), meta: { title: 'Practical Labs' } },
    { path: '/toolkit', name: 'toolkit', component: () => import('@/views/ToolkitView.vue'), meta: { title: 'ServerGuard Toolkit' } },
    { path: '/docs', name: 'docs', component: () => import('@/views/DocumentationView.vue'), meta: { title: 'Documentation' } },
    { path: '/docs/:category/:slug?', name: 'doc-article', component: () => import('@/views/DocumentationView.vue'), meta: { title: 'Documentation' } },
    { path: '/resources', name: 'resources', component: () => import('@/views/ResourcesView.vue'), meta: { title: 'Resources' } },
    { path: '/videos', name: 'videos', component: () => import('@/views/VideosView.vue'), meta: { title: 'Videos' } },
    { path: '/projects', name: 'projects', component: () => import('@/views/ProjectsView.vue'), meta: { title: 'Projects' } },
    { path: '/projects/:id', name: 'project-detail', component: () => import('@/views/ProjectsView.vue'), meta: { title: 'Project' } },
    { path: '/assessments', name: 'assessments', component: () => import('@/views/AssessmentsView.vue'), meta: { title: 'Assessments' } },
    { path: '/assessments/:id', name: 'assessment-detail', component: () => import('@/views/AssessmentsView.vue'), meta: { title: 'Assessment' } },
    { path: '/glossary', name: 'glossary', component: () => import('@/views/GlossaryView.vue'), meta: { title: 'Glossary' } },
    { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue'), meta: { title: 'About' } },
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
  const t = to.meta.title ? String(to.meta.title) + ' | ' : ''
  document.title = t + 'ServerGuard'
})
export default router
