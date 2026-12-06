<script setup lang="ts">
import { RouterLink } from 'vue-router'
import TerminalSimulator from '@/components/terminal/TerminalSimulator.vue'
import { Shield, BookOpen, Lock, Flame, Siren, SearchCheck, ArrowRight, GraduationCap } from '@/utils/icons'
import { docCategories } from '@/data/docs'
const learnCards = [
  { icon: BookOpen, title: 'Linux fundamentals', desc: 'Terminal, users, permissions, processes, and the filesystem.' },
  { icon: Shield, title: 'Server hardening', desc: 'Practical steps to reduce attack surface safely.' },
  { icon: Lock, title: 'SSH security', desc: 'Keys, sshd_config, safe changes, and lockout prevention.' },
  { icon: Flame, title: 'Firewall configuration', desc: 'UFW defaults, allow rules, and safe remote administration.' },
  { icon: Siren, title: 'Intrusion detection', desc: 'Logs, failed logins, Fail2ban, and incident basics.' },
  { icon: SearchCheck, title: 'Security auditing', desc: 'Evidence-based checks before and after hardening.' },
]
const pathway = ['Linux Basics','Linux Administration','Security Fundamentals','Server Hardening','Security Auditing','Intrusion Detection','Practical Server Security']
const featured = [
  { to:'/learn/01-linux-fundamentals/understanding-the-terminal', title:'Understanding the terminal', meta:'Beginner · 6 min' },
  { to:'/learn/04-ssh-security/ssh-security-best-practices', title:'SSH security best practices', meta:'Beginner · 8 min' },
  { to:'/learn/05-firewall/allowing-ssh', title:'Allowing SSH before enabling UFW', meta:'Beginner · 7 min' },
  { to:'/learn/06-fail2ban/protecting-ssh-with-fail2ban', title:'Protecting SSH with Fail2ban', meta:'Intermediate · 8 min' },
]
const termCmd = `[INFO] Checking Linux system
[INFO] Auditing user accounts
[INFO] Inspecting SSH configuration
[INFO] Checking firewall rules
[INFO] Reviewing open ports

[PASS] System audit completed
Score: 86/100 (B)  Findings: 12 (2 high, 4 medium)`
</script>
<template>
  <div class="home">
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">
          Linux security learning platform
        </p>
        <h1>Learn Linux Security.<br><span class="accent">Build Safer Servers.</span></h1>
        <p class="lead">
          A practical learning platform for understanding Linux security, hardening servers, detecting threats, and building safer infrastructure.
        </p>
        <div class="hero-actions">
          <RouterLink
            class="btn-primary"
            to="/start"
          ><GraduationCap :size="16" /> Start Learning</RouterLink>
          <RouterLink
            class="btn-secondary"
            to="/learn"
          >Explore Documentation</RouterLink>
        </div>
        <p class="hero-note">
          Educational content only. Commands are explained before use; simulated outputs are labeled.
        </p>
      </div>
      <div class="hero-visual">
        <TerminalSimulator
          title="Illustrative example (simulated)"
          command="sudo serverguard scan"
          :output="termCmd.replace('sudo serverguard scan\n\n','')"
          explanation="ServerGuard is a Python CLI that runs read-only security checks and produces a report."
        />
        <p class="sim-label">
          Illustrative example — not a real server scan.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <p class="eyebrow">
          What you will learn
        </p>
        <h2>Practical Linux security, step by step</h2>
        <p class="muted">
          From fundamentals to real auditing workflows, with safe examples and exercises.
        </p>
      </div>
      <div class="cards">
        <article
          v-for="c in learnCards"
          :key="c.title"
          class="card"
        >
          <div class="card-icon">
            <component
              :is="c.icon"
              :size="20"
            />
          </div>
          <h3>{{ c.title }}</h3>
          <p>{{ c.desc }}</p>
        </article>
      </div>
    </section>

    <section class="section pathway">
      <div class="section-head">
        <p class="eyebrow">
          Learning pathway
        </p>
        <h2>A clear path from beginner to capable</h2>
      </div>
      <div class="path">
        <template
          v-for="(step,i) in pathway"
          :key="step"
        >
          <div class="path-step">
            <span class="path-num">{{ i+1 }}</span><span class="path-label">{{ step }}</span>
          </div>
          <div
            v-if="i < pathway.length-1"
            class="path-arrow"
          >
            →
          </div>
        </template>
      </div>
    </section>

    <section class="section split">
      <div>
        <div class="section-head left">
          <p class="eyebrow">
            Featured tutorials
          </p>
          <h2>Start with high-impact basics</h2>
        </div>
        <div class="feature-list">
          <RouterLink
            v-for="f in featured"
            :key="f.to"
            :to="f.to"
            class="feature-item"
          >
            <div>
              <div class="feature-title">{{ f.title }}</div>
              <div class="feature-meta">{{ f.meta }}</div>
            </div>
            <ArrowRight
              :size="16"
              class="feature-arrow"
            />
          </RouterLink>
        </div>
      </div>
      <div class="toolkit-card">
        <p class="eyebrow">
          ServerGuard toolkit
        </p>
        <h2>Learn with a real Python CLI</h2>
        <p class="muted">
          ServerGuard is a defensive auditing toolkit you run locally on an authorized Linux system. It performs read-only checks for users, SSH, firewall, ports, permissions, services, and intrusion indicators, then produces a clear report.
        </p>
        <ul class="checklist">
          <li>Read-only audits by default</li>
          <li>Normalized findings with severity and evidence</li>
          <li>JSON reports for tracking</li>
          <li>Safe remediation guidance (dry-run/confirm)</li>
        </ul>
        <RouterLink
          class="btn-secondary"
          to="/toolkit"
        >Explore ServerGuard Toolkit</RouterLink>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <p class="eyebrow">
          Why Linux security matters
        </p>
        <h2>Security is part of running a server</h2>
      </div>
      <div class="why-grid">
        <div class="why">
          <h3>Server protection</h3><p>Reduce the chance of compromise by limiting exposure and patching known weaknesses.</p>
        </div>
        <div class="why">
          <h3>Access control</h3><p>Ensure only authorized people and processes can access sensitive systems and files.</p>
        </div>
        <div class="why">
          <h3>Network security</h3><p>Control which services are reachable and from where.</p>
        </div>
        <div class="why">
          <h3>Monitoring & response</h3><p>Detect suspicious activity early and know how to investigate safely.</p>
        </div>
      </div>
    </section>

    <section class="cta">
      <div>
        <h2>Ready to start?</h2>
        <p class="muted">
          Begin with Linux fundamentals and build up to real server hardening and auditing.
        </p>
      </div>
      <RouterLink
        class="btn-primary"
        to="/start"
      >Start Learning <ArrowRight :size="16" /></RouterLink>
    </section>
  </div>
</template>
<style scoped>
.home{width:100%;max-width:1280px;margin:0 auto;display:flex;flex-direction:column;gap:56px;padding:8px 0 24px}
.hero{display:grid;grid-template-columns:1.05fr .95fr;gap:28px;align-items:start;padding:24px 0 8px}
.eyebrow{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--primary);margin:0 0 12px}
h1{font-family:var(--font-heading);font-size:clamp(2rem,4.5vw,3.6rem);line-height:1.08;letter-spacing:-.03em;margin:0 0 16px;color:var(--text)}
.accent{color:var(--primary)}
.lead{font-size:1.05rem;line-height:1.8;color:var(--text-muted);max-width:640px;margin:0}
.hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:24px}
.btn-primary,.btn-secondary{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:8px;font-size:14px;font-weight:600;text-decoration:none;border:1px solid transparent;transition:all var(--transition)}
.btn-primary{background:var(--primary);color:#052e16}.btn-primary:hover{filter:brightness(1.05)}
.btn-secondary{background:transparent;color:var(--text);border-color:var(--border)}.btn-secondary:hover{background:var(--surface-2);border-color:var(--border-light)}
.hero-note{margin-top:16px;font-size:12px;color:var(--text-faint)}
.hero-visual{min-width:0}
.sim-label{margin-top:10px;font-size:12px;color:var(--text-faint)}
.section{display:flex;flex-direction:column;gap:20px}
.section-head{max-width:700px}.section-head.left{max-width:none}
.section-head h2{font-family:var(--font-heading);font-size:clamp(1.5rem,2.6vw,2.1rem);line-height:1.2;margin:0;color:var(--text);letter-spacing:-.02em}
.muted{color:var(--text-muted);line-height:1.75;margin:8px 0 0}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:20px}
.card-icon{width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:var(--primary-soft);color:var(--primary);margin-bottom:14px}
.card h3{margin:0 0 8px;font-size:16px;color:var(--text)}.card p{margin:0;color:var(--text-muted);font-size:14px;line-height:1.7}
.pathway .path{display:flex;flex-wrap:wrap;align-items:center;gap:10px;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:20px}
.path-step{display:inline-flex;align-items:center;gap:10px;padding:10px 12px;background:var(--surface-2);border:1px solid var(--border);border-radius:8px}
.path-num{width:22px;height:22px;border-radius:999px;background:rgba(34,197,94,.12);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700}
.path-label{font-size:13px;font-weight:600;color:var(--text);white-space:nowrap}
.path-arrow{color:var(--text-faint);font-size:18px}
.split{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start}
.feature-list{display:flex;flex-direction:column;gap:10px}
.feature-item{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 18px;background:var(--surface);border:1px solid var(--border);border-radius:10px;text-decoration:none;color:inherit}
.feature-item:hover{border-color:var(--border-light);background:var(--surface-2)}
.feature-title{font-weight:600;color:var(--text);margin-bottom:4px}.feature-meta{font-size:13px;color:var(--text-muted)}
.feature-arrow{color:var(--text-faint)}
.toolkit-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:24px}
.toolkit-card h2{font-family:var(--font-heading);font-size:1.6rem;margin:0;color:var(--text)}
.checklist{list-style:none;padding:0;margin:18px 0;display:flex;flex-direction:column;gap:10px}
.checklist li{padding-left:18px;position:relative;color:var(--text-muted);font-size:14px}
.checklist li::before{content:'✓';position:absolute;left:0;color:var(--primary);font-weight:700}
.why-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.why{padding:18px;border:1px solid var(--border);border-radius:12px;background:var(--surface)}
.why h3{margin:0 0 8px;font-size:15px;color:var(--text)}.why p{margin:0;color:var(--text-muted);font-size:14px;line-height:1.7}
.cta{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:24px;border:1px solid rgba(34,197,94,.2);background:rgba(34,197,94,.05);border-radius:14px}
.cta h2{font-family:var(--font-heading);margin:0 0 6px;font-size:1.6rem}
@media (max-width:1100px){.hero,.split{grid-template-columns:1fr}.why-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:800px){.cards{grid-template-columns:1fr}.why-grid{grid-template-columns:1fr}.cta{flex-direction:column;align-items:flex-start}.path-arrow{display:none}}
</style>
