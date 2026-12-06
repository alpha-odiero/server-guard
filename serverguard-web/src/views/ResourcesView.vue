<script setup lang="ts">
import { ExternalLink, BookOpen, Terminal, Shield } from '@/utils/icons'
const resources = [
  { title: 'Linux man-pages', description: 'Official command manuals for installed Linux utilities.', href: 'https://man7.org/linux/man-pages/', icon: Terminal },
  { title: 'Ubuntu Server documentation', description: 'Distribution-specific guidance for Ubuntu Server.', href: 'https://documentation.ubuntu.com/server/', icon: BookOpen },
  { title: 'OpenSSH documentation', description: 'Reference material for SSH clients and servers.', href: 'https://www.openssh.com/manual.html', icon: Shield },
]
</script>

<template>
  <div class="resources-page">
    <header>
      <p class="eyebrow">
        Resources
      </p><h1>Continue learning safely</h1><p>Use authoritative documentation and always verify instructions against the distribution and system you administer.</p>
    </header>
    <div class="grid">
      <a
        v-for="item in resources"
        :key="item.title"
        class="card"
        :href="item.href"
        target="_blank"
        rel="noopener noreferrer"
      >
        <component
          :is="item.icon"
          :size="20"
        />
        <div><h2>{{ item.title }}</h2><p>{{ item.description }}</p></div>
        <ExternalLink :size="16" />
      </a>
    </div>
  </div>
</template>

<style scoped>
.resources-page{max-width:980px;margin:0 auto;display:flex;flex-direction:column;gap:22px}.eyebrow{color:var(--primary);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;margin:0 0 10px}
header h1{margin:0 0 8px;font-family:var(--font-heading)}header p:last-child{color:var(--text-muted);line-height:1.7}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.card{display:grid;grid-template-columns:auto 1fr auto;gap:14px;align-items:start;text-decoration:none;color:inherit;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:18px}.card h2{margin:0 0 6px;font-size:16px}.card p{margin:0;color:var(--text-muted);line-height:1.7;font-size:14px}.card:hover{border-color:var(--border-light)}
@media(max-width:700px){.grid{grid-template-columns:1fr}}
</style>
