<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Terminal, Shield, Lock, Network, Cpu, Eye, ListChecks, BookOpen, ArrowRight, CheckCircle, Activity } from '@/utils/icons'

const topics = [
  { icon: Terminal, title: 'Linux Fundamentals', desc: 'Build confidence with the terminal, filesystem, users, and core commands.', level: 'Beginner', to: '/learn/01-linux-foundations/what-is-linux' },
  { icon: Lock, title: 'Users and Permissions', desc: 'Understand ownership, modes, sudo, ACLs, and how access control protects systems.', level: 'Beginner', to: '/learn/03-users-and-permissions/understanding-users-and-groups' },
  { icon: Network, title: 'Networking Fundamentals', desc: 'Learn how services listen, connect, and become exposed on a network.', level: 'Beginner', to: '/learn/05-linux-networking/networking-fundamentals' },
  { icon: Shield, title: 'SSH Security', desc: 'Harden remote access with safe configuration and key-based authentication.', level: 'Intermediate', to: '/learn/08-ssh-security/what-is-ssh' },
  { icon: Cpu, title: 'Firewall Security', desc: 'Control traffic with UFW and prevent accidental lockouts.', level: 'Beginner', to: '/learn/09-firewall-network-defence/what-is-a-firewall' },
  { icon: Eye, title: 'Intrusion Detection', desc: 'Recognize suspicious activity and use Fail2ban responsibly.', level: 'Intermediate', to: '/learn/11-security-auditing-monitoring/what-are-linux-logs' },
  { icon: ListChecks, title: 'Security Auditing', desc: 'Run checks, read evidence, and prioritize remediation.', level: 'Intermediate', to: '/learn/11-security-auditing-monitoring/what-are-linux-logs' },
  { icon: BookOpen, title: 'Server Hardening', desc: 'Apply practical controls that reduce risk in real environments.', level: 'Intermediate', to: '/learn/10-server-hardening/what-is-server-hardening' },
]

const featured = [
  { tag: 'Course', title: 'Linux Security Fundamentals', desc: 'Start with the concepts every Linux administrator needs before hardening a server.', level: 'Beginner', duration: '45 min', to: '/learn/01-linux-foundations/what-is-linux', image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=1200&q=80', alt: 'Linux terminal on a laptop screen' },
  { tag: 'Guide', title: 'Secure Your Ubuntu Server', desc: 'A practical path through users, updates, SSH, and firewall basics.', level: 'Beginner', duration: '60 min', to: '/learn/10-server-hardening/what-is-server-hardening', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80', alt: 'Server hardware in a data center' },
  { tag: 'Tutorial', title: 'Master SSH Security', desc: 'Learn safe remote administration and the settings that matter most.', level: 'Intermediate', duration: '35 min', to: '/learn/08-ssh-security/what-is-ssh', image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1200&q=80', alt: 'Secure digital lock concept' },
  { tag: 'Tutorial', title: 'Introduction to UFW', desc: 'Understand default policies and how to allow SSH before enabling a firewall.', level: 'Beginner', duration: '25 min', to: '/learn/09-firewall-network-defence/what-is-a-firewall', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80', alt: 'Network cables connected to equipment' },
]

const paths = [
  { name: 'Linux Foundations', color: '#00BCEB', items: ['Linux basics', 'Terminal commands', 'Users and groups', 'Permissions'], to: '/learn/01-linux-foundations/what-is-linux' },
  { name: 'Server Security', color: '#6ABF4B', items: ['SSH hardening', 'Firewalls', 'Fail2ban', 'Security updates'], to: '/learn/08-ssh-security/what-is-ssh' },
  { name: 'Security Auditing', color: '#005073', items: ['Account auditing', 'Network auditing', 'Service auditing', 'Security reports'], to: '/learn/11-security-auditing-monitoring/what-are-linux-logs' },
  { name: 'Server Hardening', color: '#0D274D', items: ['Secure configuration', 'Access control', 'Intrusion protection', 'Production safety'], to: '/learn/10-server-hardening/what-is-server-hardening' },
]

const labs = [
  { title: 'Linux Permissions Simulator', desc: 'See how permission changes affect access before touching a real system.', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80', alt: 'Code on a computer screen' },
  { title: 'SSH Configuration Simulator', desc: 'Practice evaluating common sshd_config options and their security impact.', image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80', alt: 'Terminal-style security display' },
  { title: 'Firewall Simulator', desc: 'Plan safe UFW rules and understand which traffic is allowed or blocked.', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80', alt: 'Connected network over the globe' },
]

const stats = [
  { value: '234', label: 'Guided lessons' },
  { value: '16', label: 'Learning modules' },
  { value: '15', label: 'Video resources' },
  { value: '10', label: 'Applied projects' },
]
</script>
<template>
  <div class="home">
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">
            Linux security education
          </p>
          <h1>Build Your Linux<br>Security Skills.</h1>
          <p class="hero-lead">
            Learn how to secure Linux servers through practical tutorials, interactive labs, and step-by-step security guides. Build real skills for real infrastructure.
          </p>
          <div class="hero-actions">
            <RouterLink
              to="/start"
              class="btn-primary"
            >Start Learning</RouterLink>
            <RouterLink
              to="/start"
              class="btn-secondary"
            >Explore Learning Paths</RouterLink>
          </div>
          <div class="hero-trust">
            <span class="trust-item"><CheckCircle :size="18" /> Beginner-friendly</span>
            <span class="trust-item"><CheckCircle :size="18" /> Practical labs</span>
            <span class="trust-item"><CheckCircle :size="18" /> Free to use</span>
          </div>
        </div>
        <div class="hero-media">
          <div class="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1400&q=80"
              alt="Network server infrastructure representing secure Linux systems"
              class="hero-image"
            >
            <div class="hero-overlay-card">
              <p class="overlay-label">
                Learning path
              </p>
              <p class="overlay-title">
                Linux Server Security
              </p>
              <div class="overlay-progress">
                <span class="overlay-bar" />
              </div>
              <p class="overlay-meta">
                From fundamentals to hardening
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section
      class="stats-band"
      aria-label="Platform highlights"
    >
      <div class="container stats-inner">
        <div
          v-for="s in stats"
          :key="s.label"
          class="stat"
        >
          <div class="stat-value">
            {{ s.value }}
          </div>
          <div class="stat-label">
            {{ s.label }}
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head section-head-center">
          <p class="eyebrow">
            Learning topics
          </p>
          <h2>Explore Linux Security Topics</h2>
          <p class="section-lead">
            Build practical skills across the areas that matter most for securing Linux servers.
          </p>
        </div>
        <div class="topics-grid">
          <RouterLink
            v-for="t in topics"
            :key="t.title"
            :to="t.to"
            class="topic-card"
          >
            <div class="topic-icon"><component
              :is="t.icon"
              :size="26"
            /></div>
            <h3>{{ t.title }}</h3>
            <p>{{ t.desc }}</p>
            <div class="topic-meta">
              <span class="level-pill">{{ t.level }}</span>
              <span class="topic-link">Explore <ArrowRight :size="16" /></span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head section-head-row">
          <div>
            <p class="eyebrow">
              Popular learning resources
            </p>
            <h2>Start with a guided lesson</h2>
            <p class="section-lead">
              Step-by-step tutorials designed to help you understand, practice, and apply Linux security.
            </p>
          </div>
          <RouterLink
            to="/learn"
            class="section-link"
          >View all tutorials <ArrowRight :size="16" /></RouterLink>
        </div>
        <div class="featured-grid">
          <RouterLink
            v-for="f in featured"
            :key="f.title"
            :to="f.to"
            class="course-card"
          >
            <div class="course-media">
              <img
                :src="f.image"
                :alt="f.alt"
                loading="lazy"
              >
              <span class="course-tag">{{ f.tag }}</span>
            </div>
            <div class="course-body">
              <h3>{{ f.title }}</h3>
              <p>{{ f.desc }}</p>
              <div class="course-meta">
                <span class="meta-item"><Activity :size="15" /> {{ f.level }}</span>
                <span class="meta-item"><Activity :size="15" /> {{ f.duration }}</span>
              </div>
              <span class="course-cta">Start Learning <ArrowRight :size="16" /></span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section section-dark">
      <div class="container">
        <div class="section-head section-head-center">
          <p class="eyebrow eyebrow-light">
            Learning pathways
          </p>
          <h2>Your Journey to Linux Server Security</h2>
          <p class="section-lead">
            Follow a structured path from Linux basics to real-world server hardening and auditing.
          </p>
        </div>
        <div class="paths-grid">
          <RouterLink
            v-for="(p, i) in paths"
            :key="p.name"
            :to="p.to"
            class="path-card"
          >
            <div
              class="path-top"
              :style="{ borderColor: p.color }"
            >
              <span
                class="path-num"
                :style="{ color: p.color }"
              >Path {{ i + 1 }}</span>
              <h3>{{ p.name }}</h3>
            </div>
            <ul class="path-list">
              <li
                v-for="item in p.items"
                :key="item"
              ><CheckCircle
                :size="16"
                class="path-check"
              /> <span>{{ item }}</span></li>
            </ul>
            <span class="path-cta">View path <ArrowRight :size="16" /></span>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head section-head-row">
          <div>
            <p class="eyebrow">
              Practical learning
            </p>
            <h2>Learn by Doing</h2>
            <p class="section-lead">
              Explore interactive labs and practice security concepts without affecting a real server. Every exercise is simulated, explained, and safe.
            </p>
          </div>
          <RouterLink
            to="/labs"
            class="section-link"
          >Explore Practical Labs <ArrowRight :size="16" /></RouterLink>
        </div>
        <div class="lab-grid">
          <RouterLink
            v-for="lab in labs"
            :key="lab.title"
            to="/labs"
            class="lab-card"
          >
            <div class="lab-media"><img
              :src="lab.image"
              :alt="lab.alt"
              loading="lazy"
            ></div>
            <div class="lab-body">
              <span class="lab-pill">Interactive Lab</span>
              <h3>{{ lab.title }}</h3>
              <p>{{ lab.desc }}</p>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section section-alt toolkit-section">
      <div class="container toolkit-inner">
        <div class="toolkit-copy">
          <p class="eyebrow">
            ServerGuard toolkit
          </p>
          <h2>Put Your Knowledge Into Practice</h2>
          <p class="section-lead">
            ServerGuard is a Python CLI that audits Linux servers with read-only checks. It identifies weaknesses, explains findings in plain language, and generates reports you can keep.
          </p>
          <ul class="toolkit-list">
            <li><CheckCircle :size="18" /> System, user, SSH, firewall, and port checks</li>
            <li><CheckCircle :size="18" /> Plain-language findings and severity scoring</li>
            <li><CheckCircle :size="18" /> JSON reports for repeatable audits</li>
            <li><CheckCircle :size="18" /> Safe remediation plans with dry-run and confirmation</li>
          </ul>
          <RouterLink
            to="/toolkit"
            class="btn-secondary"
          >Explore ServerGuard Toolkit</RouterLink>
        </div>
        <div class="toolkit-visual">
          <div class="terminal-window">
            <div class="terminal-header">
              <span class="dot red" /><span class="dot amber" /><span class="dot green" />
              <span class="terminal-title">serverguard — audit</span>
            </div>
            <div class="terminal-body">
              <p class="term-line">
                <span class="prompt">$</span> python3 serverguard.py scan --quiet
              </p>
              <p class="term-line dim">
                [INFO] Reading local configuration
              </p>
              <p class="term-line dim">
                [INFO] Running read-only audits
              </p>
              <p class="term-line ok">
                [PASS] Accounts · SSH · Firewall · Ports
              </p>
              <p class="term-line dim">
                [INFO] Building JSON report
              </p>
              <p class="term-line ok">
                Score: 86/100 (B) · Findings: 12
              </p>
            </div>
          </div>
          <p class="toolkit-note">
            Illustrative CLI output. The toolkit runs locally on Linux, not in this browser.
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head section-head-center">
          <p class="eyebrow">
            Learning resources
          </p>
          <h2>Everything you need to keep learning</h2>
        </div>
        <div class="resource-grid">
          <RouterLink
            to="/resources"
            class="resource-card"
          ><BookOpen :size="24" /><div><h3>Resource Library</h3><p>Verified manuals, courses, labs, tools, and reading.</p></div><ArrowRight :size="18" /></RouterLink>
          <RouterLink
            to="/assessments"
            class="resource-card"
          ><ListChecks :size="24" /><div><h3>Knowledge Checks</h3><p>Module quizzes and an academy-wide final assessment.</p></div><ArrowRight :size="18" /></RouterLink>
          <RouterLink
            to="/learn/10-server-hardening/what-is-server-hardening"
            class="resource-card"
          ><Shield :size="24" /><div><h3>Server Hardening Guides</h3><p>Practical guidance for reducing exposure.</p></div><ArrowRight :size="18" /></RouterLink>
          <RouterLink
            to="/projects"
            class="resource-card"
          ><Cpu :size="24" /><div><h3>Applied Projects</h3><p>Scenario-based work with scope, evidence, and verification.</p></div><ArrowRight :size="18" /></RouterLink>
          <RouterLink
            to="/videos"
            class="resource-card"
          ><Terminal :size="24" /><div><h3>Video Library</h3><p>Instructional videos mapped to academy modules.</p></div><ArrowRight :size="18" /></RouterLink>
          <RouterLink
            to="/glossary"
            class="resource-card"
          ><BookOpen :size="24" /><div><h3>Security Glossary</h3><p>Plain-language definitions for core Linux security terms.</p></div><ArrowRight :size="18" /></RouterLink>
        </div>
      </div>
    </section>

    <section class="final-cta">
      <div class="container final-inner">
        <div>
          <h2>Start Building Safer Linux Servers Today.</h2>
          <p>Build practical Linux security skills, one lesson at a time.</p>
        </div>
        <div class="final-actions">
          <RouterLink
            to="/start"
            class="btn-primary"
          >Start Learning</RouterLink>
          <RouterLink
            to="/docs"
            class="btn-secondary"
          >Explore Documentation</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
<style scoped>
.container{width:100%;max-width:1280px;margin:0 auto;padding:0 24px}
.home{width:100%;background:var(--bg)}
.hero{background:linear-gradient(120deg,#F4F7FA 0%,#EDF5FA 58%,#E5F4FA 100%);border-bottom:1px solid #D8E4EC}
.hero-inner{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.95fr);gap:56px;align-items:center;padding-top:64px;padding-bottom:64px}
.eyebrow{font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#007EA8;margin:0 0 16px}
.eyebrow-light{color:#7FD9F2}
.hero h1{font-size:clamp(2.6rem,5.2vw,4rem);line-height:1.06;letter-spacing:-.02em;margin:0 0 22px;color:#0D274D}
.hero-lead{font-size:1.25rem;line-height:1.65;color:#4A4C4E;max-width:620px;margin:0}
.hero-actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:34px}
.btn-primary,.btn-secondary{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:13px 26px;border-radius:4px;font-size:16px;font-weight:700;text-decoration:none;border:1px solid transparent;transition:background-color .18s,border-color .18s,color .18s}
.btn-primary{background:#00BCEB;color:#062B35;border-color:#00BCEB}
.btn-primary:hover{background:#009BC2;border-color:#009BC2}
.btn-secondary{background:transparent;color:#007EA8;border-color:#00BCEB}
.btn-secondary:hover{background:#E7F6FB}
.hero-trust{display:flex;flex-wrap:wrap;gap:22px;margin-top:28px}
.trust-item{display:inline-flex;align-items:center;gap:8px;color:#4A4C4E;font-size:14px;font-weight:600}
.trust-item svg{color:#58A03D}
.hero-media{min-width:0}
.hero-image-frame{position:relative;border-radius:6px;overflow:hidden;box-shadow:0 18px 48px rgba(13,39,77,.22);background:#0D274D}
.hero-image{width:100%;height:420px;object-fit:cover;display:block}
.hero-overlay-card{position:absolute;left:24px;bottom:24px;right:24px;background:#fff;padding:18px 20px;border-radius:4px;box-shadow:0 6px 20px rgba(13,39,77,.18)}
.overlay-label{margin:0 0 4px;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#007EA8}
.overlay-title{margin:0 0 12px;font-size:1.2rem;font-weight:700;color:#0D274D}
.overlay-progress{height:6px;background:#E7EBF0;border-radius:999px;overflow:hidden}
.overlay-bar{display:block;width:35%;height:100%;background:#00BCEB}
.overlay-meta{margin:8px 0 0;font-size:13px;color:#67696B}
.stats-band{background:#fff;border-bottom:1px solid #E7EBF0}
.stats-inner{display:grid;grid-template-columns:repeat(4,1fr);padding-top:28px;padding-bottom:28px}
.stat{text-align:center;border-right:1px solid #E7EBF0}
.stat:last-child{border-right:0}
.stat-value{font-size:2rem;font-weight:700;color:#007EA8;line-height:1.1}
.stat-label{font-size:14px;color:#67696B;margin-top:6px;font-weight:600}
.section{padding:76px 0}
.section-alt{background:#F4F7FA}
.section-head{max-width:820px}
.section-head-center{margin:0 auto 44px;text-align:center;max-width:820px}
.section-head-row{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:36px}
.section-head h2{font-size:clamp(2rem,3.4vw,2.75rem);color:#0D274D;margin:0 0 14px;line-height:1.15}
.section-lead{font-size:1.12rem;line-height:1.7;color:#58595B;margin:0}
.section-link{display:inline-flex;align-items:center;gap:8px;color:#007EA8;font-weight:700;text-decoration:none;white-space:nowrap;padding-bottom:6px;border-bottom:2px solid #00BCEB}
.section-link:hover{color:#005073}
.topics-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.topic-card{display:flex;flex-direction:column;background:#fff;border:1px solid #D8DDE3;border-top:4px solid #00BCEB;padding:26px;text-decoration:none;transition:transform .18s,box-shadow .18s,border-color .18s}
.topic-card:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(13,39,77,.1);border-color:#00BCEB}
.topic-icon{width:52px;height:52px;border-radius:4px;background:#E7F6FB;color:#007EA8;display:flex;align-items:center;justify-content:center;margin-bottom:20px}
.topic-card h3{font-size:1.25rem;color:#0D274D;margin:0 0 10px}
.topic-card p{font-size:15px;line-height:1.65;color:#58595B;margin:0 0 22px}
.topic-meta{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:12px}
.level-pill{font-size:12px;font-weight:700;color:#007EA8;background:#E7F6FB;padding:5px 10px;border-radius:999px}
.topic-link{display:inline-flex;align-items:center;gap:6px;color:#007EA8;font-size:14px;font-weight:700}
.featured-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.course-card{background:#fff;border:1px solid #D8DDE3;text-decoration:none;display:flex;flex-direction:column;transition:transform .18s,box-shadow .18s}
.course-card:hover{transform:translateY(-3px);box-shadow:0 12px 26px rgba(13,39,77,.12)}
.course-media{position:relative;aspect-ratio:16/10;overflow:hidden;background:#DCE6ED}
.course-media img{width:100%;height:100%;object-fit:cover;transition:transform .35s ease}
.course-card:hover .course-media img{transform:scale(1.04)}
.course-tag{position:absolute;left:12px;top:12px;background:#0D274D;color:#fff;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:5px 9px;border-radius:2px}
.course-body{padding:22px;display:flex;flex-direction:column;flex:1}
.course-body h3{font-size:1.2rem;color:#0D274D;margin:0 0 10px;line-height:1.3}
.course-body p{font-size:14.5px;line-height:1.65;color:#58595B;margin:0 0 18px}
.course-meta{display:flex;gap:16px;margin-top:auto;margin-bottom:16px;color:#67696B;font-size:13px;font-weight:600}
.meta-item{display:inline-flex;align-items:center;gap:6px}
.course-cta{display:inline-flex;align-items:center;gap:7px;color:#007EA8;font-size:14px;font-weight:700}
.section-dark{background:#0D274D;color:#D9E6EE}
.section-dark h2{color:#fff}
.section-dark .section-lead{color:#C6D6E2}
.paths-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.path-card{display:flex;flex-direction:column;background:#fff;border:1px solid #264868;text-decoration:none;padding:24px;border-top:5px solid #00BCEB;transition:transform .18s,box-shadow .18s}
.path-card:hover{transform:translateY(-3px);box-shadow:0 10px 26px rgba(0,0,0,.2)}
.path-top{padding-bottom:16px;border-bottom:2px solid #00BCEB;margin-bottom:18px}
.path-num{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.path-top h3{font-size:1.3rem;color:#0D274D;margin:8px 0 0}
.path-list{display:flex;flex-direction:column;gap:12px;padding:0;margin:0 0 22px}
.path-list li{display:flex;align-items:center;gap:10px;color:#4A4C4E;font-size:14.5px}
.path-check{color:#58A03D;flex-shrink:0}
.path-cta{display:inline-flex;align-items:center;gap:7px;margin-top:auto;color:#007EA8;font-weight:700;font-size:14px}
.lab-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.lab-card{background:#fff;border:1px solid #D8DDE3;text-decoration:none;display:flex;flex-direction:column;transition:transform .18s,box-shadow .18s}
.lab-card:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(13,39,77,.1)}
.lab-media{aspect-ratio:16/9;overflow:hidden;background:#DCE6ED}
.lab-media img{width:100%;height:100%;object-fit:cover;transition:transform .35s ease}
.lab-card:hover img{transform:scale(1.04)}
.lab-body{padding:22px}
.lab-pill{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#58A03D;background:#EDF6E8;padding:5px 10px;border-radius:999px;margin-bottom:14px}
.lab-body h3{font-size:1.25rem;color:#0D274D;margin:0 0 10px}
.lab-body p{font-size:15px;line-height:1.65;color:#58595B;margin:0}
.toolkit-inner{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:center}
.toolkit-copy h2{font-size:clamp(2rem,3.2vw,2.7rem);color:#0D274D;margin:0 0 18px}
.toolkit-list{list-style:none;padding:0;margin:24px 0 30px;display:flex;flex-direction:column;gap:13px}
.toolkit-list li{display:flex;align-items:flex-start;gap:12px;color:#4A4C4E;font-size:15.5px;line-height:1.6}
.toolkit-list svg{color:#58A03D;flex-shrink:0;margin-top:3px}
.toolkit-visual{min-width:0}
.terminal-window{background:#0F2A3D;border:1px solid #1E3F5C;border-radius:6px;overflow:hidden;box-shadow:0 16px 36px rgba(13,39,77,.2)}
.terminal-header{height:42px;background:#0A1E2D;display:flex;align-items:center;gap:7px;padding:0 14px;border-bottom:1px solid #1E3F5C}
.dot{width:10px;height:10px;border-radius:50%;display:inline-block}
.dot.red{background:#DC2626}.dot.amber{background:#D97706}.dot.green{background:#58A03D}
.terminal-title{margin-left:10px;color:#8FA8BB;font-size:12px;font-family:var(--font-mono)}
.terminal-body{padding:22px;font-family:var(--font-mono);font-size:13.5px;line-height:1.9;color:#D7E9F4}
.term-line{margin:0;white-space:pre-wrap;word-break:break-word}
.prompt{color:#00BCEB;font-weight:700}.dim{color:#91A8BA}.ok{color:#8FD36E}
.toolkit-note{font-size:12.5px;color:#67696B;margin:12px 0 0;text-align:center}
.resource-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.resource-card{display:flex;align-items:flex-start;gap:16px;background:#fff;border:1px solid #D8DDE3;padding:20px;text-decoration:none;color:#007EA8;transition:border-color .18s,box-shadow .18s}
.resource-card:hover{border-color:#00BCEB;box-shadow:0 8px 18px rgba(13,39,77,.08)}
.resource-card > svg{flex-shrink:0;margin-top:3px}
.resource-card > svg:last-child{margin-left:auto;color:#007EA8}
.resource-card h3{font-size:1.1rem;color:#0D274D;margin:0 0 6px}
.resource-card p{font-size:14px;line-height:1.6;color:#58595B;margin:0}
.final-cta{background:#00BCEB;color:#062B35;padding:56px 0}
.final-inner{display:flex;align-items:center;justify-content:space-between;gap:36px}
.final-cta h2{font-size:clamp(1.9rem,3.2vw,2.6rem);color:#062B35;margin:0 0 10px}
.final-cta p{color:#0B4353;font-size:1.15rem;margin:0}
.final-actions{display:flex;gap:12px;flex-wrap:wrap}
.final-actions .btn-primary{background:#0D274D;border-color:#0D274D;color:#fff}
.final-actions .btn-primary:hover{background:#173A64;border-color:#173A64}
.final-actions .btn-secondary{color:#062B35;border-color:#062B35}
.final-actions .btn-secondary:hover{background:rgba(255,255,255,.18)}
@media (max-width:1100px){.topics-grid,.featured-grid,.paths-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.lab-grid,.resource-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero-inner{gap:36px}.hero-image{height:360px}}
@media (max-width:860px){.hero-inner{grid-template-columns:1fr;padding-top:40px;padding-bottom:40px}.toolkit-inner{grid-template-columns:1fr;gap:36px}.stats-inner{grid-template-columns:repeat(2,1fr);row-gap:20px}.stat:nth-child(2){border-right:0}.section{padding:56px 0}.section-head-row{flex-direction:column;align-items:flex-start}.final-inner{flex-direction:column;align-items:flex-start}}
@media (max-width:640px){.container{padding:0 18px}.topics-grid,.featured-grid,.paths-grid,.lab-grid,.resource-grid{grid-template-columns:1fr}.hero h1{font-size:2.6rem}.hero-lead{font-size:1.1rem}.hero-image{height:280px}.stats-inner{padding-top:24px;padding-bottom:24px}.stat-value{font-size:1.7rem}.section-head h2{font-size:1.9rem}.final-cta{padding:44px 0}}
</style>
