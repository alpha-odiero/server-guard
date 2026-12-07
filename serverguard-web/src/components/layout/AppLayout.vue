<script setup lang="ts">
import AppHeader from './AppHeader.vue'
import ToastNotification from '@/components/common/ToastNotification.vue'
import ParticleNetwork from '@/components/common/ParticleNetwork.vue'
import { useAppStore } from '@/stores/app.store'
import { RouterLink, useRoute } from 'vue-router'
import { computed } from 'vue'
import logoUrl from '@/assets/ServerGuard Shield and Penguin Logo.png'
import { Github } from '@/utils/icons'
const app = useAppStore()
const route = useRoute()
const flush = computed(() => ['home', 'lesson', 'docs', 'doc-article'].includes(String(route.name)))
</script>
<template>
  <div class="app-shell">
    <ParticleNetwork />
    <a
      class="skip-link"
      href="#main-content"
    >Skip to main content</a>
    <AppHeader @open-search="app.openSearch()" />
    <main
      id="main-content"
      class="shell-content"
      :class="{ 'shell-content--flush': flush }"
    >
      <router-view />
    </main>
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <div class="footer-logo">
            <img :src="logoUrl" class="footer-logo-img" alt="ServerGuard logo" width="44" height="44">
            <span class="brand-name">ServerGuard</span>
          </div>
          <p class="footer-tag">
            A practical learning platform for Linux server security, auditing, and hardening.
          </p>
          <p class="footer-note">
            Educational project. No real systems are scanned from this website.
          </p>
          <a
            class="github-link"
            href="https://github.com/alpha-odiero/server-guard.git"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ServerGuard on GitHub"
            title="GitHub"
          ><Github :size="22" /></a>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>Learn</h4>
            <RouterLink to="/start">Learning Paths</RouterLink>
            <RouterLink to="/learn/01-linux-foundations/what-is-linux">Linux Foundations</RouterLink>
            <RouterLink to="/learn/10-server-hardening/what-is-server-hardening">Server Security</RouterLink>
            <RouterLink to="/assessments">Assessments</RouterLink>
          </div>
          <div class="footer-col">
            <h4>Practice</h4>
            <RouterLink to="/labs">Practical Labs</RouterLink>
            <RouterLink to="/projects">Applied Projects</RouterLink>
            <RouterLink to="/videos">Video Library</RouterLink>
            <RouterLink to="/glossary">Glossary</RouterLink>
          </div>
          <div class="footer-col">
            <h4>Resources</h4>
            <RouterLink to="/resources">Resource Library</RouterLink>
            <RouterLink to="/docs">Documentation</RouterLink>
            <RouterLink to="/toolkit">ServerGuard Toolkit</RouterLink>
            <RouterLink to="/about">About</RouterLink>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 ServerGuard. Built for Linux security education.</span>
        <div class="footer-bottom-links">
          <RouterLink to="/about">About</RouterLink>
          <RouterLink to="/docs">Docs</RouterLink>
        </div>
      </div>
    </footer>
    <ToastNotification />
  </div>
</template>
<style scoped>
.app-shell{position:relative;isolation:isolate;min-height:100vh;display:flex;flex-direction:column;background:transparent}
.shell-content{flex:1;width:100%;max-width:1320px;margin:0 auto;padding:32px 24px 48px}
.shell-content--flush{max-width:none;padding:0}
@media (max-width:900px){.shell-content{padding:24px 18px 36px}}
.skip-link{position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden}
.skip-link:focus{left:16px;top:16px;width:auto;height:auto;padding:10px 14px;background:#fff;color:var(--color-primary-dark);border:2px solid var(--color-primary);z-index:1000;border-radius:4px}
.site-footer{background:#1B1C1D;color:#D7D9DB;margin-top:0}
.footer-inner{max-width:1280px;margin:0 auto;padding:56px 24px 40px;display:grid;grid-template-columns:minmax(0,340px) 1fr;gap:48px}
.footer-logo{display:flex;align-items:center;gap:10px;margin-bottom:16px}
.footer-logo-img{width:44px;height:44px;object-fit:contain;flex-shrink:0;display:block}
.brand-name{font-size:1.35rem;font-weight:700;color:#fff}
.footer-tag{color:#D7D9DB;line-height:1.7;margin:0 0 10px;max-width:320px}
.footer-note{color:#9FA3A7;font-size:13px;margin:0;max-width:320px;line-height:1.7}
.github-link{width:40px;height:40px;margin-top:16px;display:inline-flex;align-items:center;justify-content:center;color:#D7D9DB;border:1px solid #58595B;border-radius:4px;transition:color .18s ease,border-color .18s ease,background-color .18s ease}
.github-link:hover,.github-link:focus-visible{color:#fff;border-color:#00BCEB;background:rgba(0,188,235,.12)}
.github-link:focus-visible{outline:2px solid #00BCEB;outline-offset:3px}
.footer-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.footer-col h4{color:#fff;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin:0 0 16px}
.footer-col a{display:block;color:#D7D9DB;text-decoration:none;padding:6px 0;font-size:15px;line-height:1.5}
.footer-col a:hover{color:var(--color-primary);text-decoration:underline;text-underline-offset:3px}
.footer-bottom{border-top:1px solid #3A3C3E;max-width:1280px;margin:0 auto;padding:20px 24px 28px;display:flex;justify-content:space-between;gap:16px;align-items:center;font-size:13px;color:#9FA3A7}
.footer-bottom-links{display:flex;gap:18px}
.footer-bottom-links a{color:#D7D9DB;text-decoration:none}
.footer-bottom-links a:hover{color:var(--color-primary)}
@media (max-width:980px){.footer-inner{grid-template-columns:1fr;gap:32px}.footer-cols{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:640px){.footer-cols{grid-template-columns:1fr 1fr}.footer-bottom{flex-direction:column;align-items:flex-start}}
@media (max-width:420px){.footer-cols{grid-template-columns:1fr}}
</style>
