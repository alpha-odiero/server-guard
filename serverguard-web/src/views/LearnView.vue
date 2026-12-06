<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import MarkdownIt from 'markdown-it'
import DOMPurify from 'dompurify'
import { docCategories, allArticles } from '@/data/docs'
import { useLearningStore } from '@/stores/learning.store'
import { CheckCircle, BookOpen } from '@/utils/icons'

const route = useRoute()
const router = useRouter()
const learn = useLearningStore()
const md = new MarkdownIt({ html: false, linkify: true, typographer: true })
const commandGuides: Record<string, {
  intro: string
  examples: { title: string; command: string; description: string; parts: { code: string; meaning: string }[]; output: string; note: string; caution?: string }[]
}> = {
  'essential-linux-commands': {
    intro: 'Read commands from left to right: the program comes first, followed by options and then the target. These inspection examples do not change system settings.',
    examples: [
      {
        title: 'Find your current directory',
        command: 'pwd',
        description: 'Prints the absolute path of the shell’s current working directory.',
        parts: [{ code: 'pwd', meaning: 'Print working directory; no elevated privileges are needed.' }],
        output: '/home/student',
        note: 'Illustrative output. Your username and directory will differ.',
      },
      {
        title: 'Inspect SSH configuration file metadata',
        command: 'ls -lah /etc/ssh',
        description: 'Lists SSH configuration files and directories without changing them.',
        parts: [
          { code: '-l', meaning: 'Use a detailed listing with permissions, owner, size, and date.' },
          { code: '-a', meaning: 'Include hidden entries.' },
          { code: '-h', meaning: 'Show file sizes in a human-readable format.' },
          { code: '/etc/ssh', meaning: 'The directory being inspected.' },
        ],
        output: 'drwxr-xr-x  root root  4.0K  /etc/ssh\\n-rw-r--r--  root root  1.7K  ssh_config',
        note: 'Illustrative excerpt; installed files and permissions vary by distribution.',
      },
    ],
  },
  'using-ss': {
    intro: 'Socket inspection is a safe first step when checking network exposure. A listening socket is not automatically a vulnerability; confirm the service is expected and its firewall scope is appropriate.',
    examples: [
      {
        title: 'List listening TCP and UDP sockets',
        command: 'ss -tuln',
        description: 'Shows listening sockets with numeric addresses and port numbers.',
        parts: [
          { code: '-t', meaning: 'Include TCP sockets.' },
          { code: '-u', meaning: 'Include UDP sockets.' },
          { code: '-l', meaning: 'Show listening sockets.' },
          { code: '-n', meaning: 'Do not resolve names; display numeric addresses and ports.' },
        ],
        output: 'Netid  State   Local Address:Port\\ntcp    LISTEN  0.0.0.0:22\\ntcp    LISTEN  127.0.0.1:5432',
        note: 'Illustrative output. 0.0.0.0 generally means all IPv4 interfaces; 127.0.0.1 is loopback-only.',
      },
      {
        title: 'Include process details',
        command: 'sudo ss -tulnp',
        description: 'Adds process information where the current user lacks permission to see it.',
        parts: [
          { code: 'sudo', meaning: 'Runs this inspection with elevated privileges; use only on a system you administer.' },
          { code: '-p', meaning: 'Show the process associated with a socket when available.' },
        ],
        output: 'Netid  State   Local Address:Port  Process\\ntcp    LISTEN  0.0.0.0:22          users:(("sshd",pid=720,fd=3))',
        note: 'Illustrative output; process names and IDs vary. Do not expose a service simply because it appears here.',
      },
    ],
  },
  'using-ip': {
    intro: 'The ip utility reports interface addresses and routes. These read-only commands help explain how the host is connected before you make any network or firewall changes.',
    examples: [
      {
        title: 'Show interface addresses briefly',
        command: 'ip -brief address',
        description: 'Summarizes each network interface and its assigned addresses.',
        parts: [
          { code: 'ip', meaning: 'Linux network configuration and inspection utility.' },
          { code: '-brief', meaning: 'Use a compact, one-line-per-interface view.' },
          { code: 'address', meaning: 'Show interface addresses and status.' },
        ],
        output: 'lo       UNKNOWN  127.0.0.1/8 ::1/128\\nens33    UP       192.0.2.10/24',
        note: 'Illustrative addresses use documentation ranges; real interfaces and addresses vary.',
      },
      {
        title: 'Inspect the routing table',
        command: 'ip route',
        description: 'Shows which route Linux will use to reach networks.',
        parts: [{ code: 'route', meaning: 'Display routing information; this invocation does not change routes.' }],
        output: 'default via 192.0.2.1 dev ens33\\n192.0.2.0/24 dev ens33 proto kernel scope link',
        note: 'Illustrative output. The default route is commonly the path used for destinations without a more specific route.',
      },
    ],
  },
  'understanding-chmod': {
    intro: 'Check the target and current permissions before changing them. Practice only on a disposable file in a lab directory; a wrong mode can prevent users or services from accessing required files.',
    examples: [
      {
        title: 'Inspect permissions before changing them',
        command: "stat -c '%A %a %U:%G %n' example-secret.txt",
        description: 'Displays symbolic and numeric permissions, owner, group, and filename.',
        parts: [
          { code: 'stat', meaning: 'Report file metadata without modifying the file.' },
          { code: '-c', meaning: 'Format the output using the following format string.' },
          { code: '%A %a %U:%G %n', meaning: 'Show symbolic mode, octal mode, owner:group, and name.' },
          { code: 'example-secret.txt', meaning: 'A disposable practice file in your lab directory.' },
        ],
        output: '-rw-r--r-- 644 student:student example-secret.txt',
        note: 'Illustrative output: 644 means owner read/write, group read, and others read.',
      },
      {
        title: 'Restrict a practice file to its owner',
        command: 'chmod 600 example-secret.txt',
        description: 'Changes the practice file to owner read/write, with no access for group or others.',
        parts: [
          { code: 'chmod', meaning: 'Change file permission bits; this command modifies the target.' },
          { code: '600', meaning: 'Owner read/write (6), group none (0), others none (0).' },
          { code: 'example-secret.txt', meaning: 'The exact file whose permissions will change.' },
        ],
        output: '(No output on success)',
        note: 'Illustrative behavior. Confirm the result with stat; do not copy this path onto an unknown production file.',
        caution: 'Run only against a disposable file you created in a lab. Avoid broad recursive chmod commands.',
      },
    ],
  },
  'allowing-ssh': {
    intro: 'Firewall changes can interrupt remote administration. First inspect the current policy and confirm which SSH port your server actually uses.',
    examples: [
      {
        title: 'Review the current UFW policy',
        command: 'sudo ufw status verbose',
        description: 'Reads the firewall state, default policies, and active rules.',
        parts: [
          { code: 'sudo', meaning: 'Requests administrator privileges to inspect firewall status.' },
          { code: 'ufw', meaning: 'Ubuntu’s uncomplicated firewall command-line tool.' },
          { code: 'status verbose', meaning: 'Display enabled state, defaults, and rules.' },
        ],
        output: 'Status: active\\nDefault: deny (incoming), allow (outgoing)\\n22/tcp ALLOW IN Anywhere',
        note: 'Illustrative output. Validate the rule, source restrictions, and actual SSH port on your own system.',
      },
      {
        title: 'Add the standard OpenSSH application rule',
        command: 'sudo ufw allow OpenSSH',
        description: 'Adds an inbound allow rule using the installed OpenSSH UFW application profile. It does not enable UFW.',
        parts: [
          { code: 'sudo', meaning: 'Firewall rule changes require administrator privileges.' },
          { code: 'allow OpenSSH', meaning: 'Allow traffic matching the OpenSSH application profile, commonly TCP port 22.' },
        ],
        output: 'Rule added\\nRule added (v6)',
        note: 'Illustrative output; the profile and responses may vary.',
        caution: 'This changes firewall configuration. Use only with authorization, confirm the SSH port/profile, preserve console or recovery access, and verify an SSH rule before enabling a firewall remotely.',
      },
    ],
  },
  'running-the-first-security-scan': {
    intro: 'These commands match the project CLI. Run them from the ServerGuard project root, preferably in a Linux VM or another system you are authorized to audit.',
    examples: [
      {
        title: 'Run a read-only scan',
        command: 'python3 serverguard.py scan',
        description: 'Runs the full security scan and prints a human-readable report. The CLI also saves a JSON report to its configured reports directory.',
        parts: [
          { code: 'python3', meaning: 'Run the project with Python 3.' },
          { code: 'serverguard.py', meaning: 'The repository’s CLI entry point.' },
          { code: 'scan', meaning: 'Run all configured audit checks; scan mode is read-only.' },
        ],
        output: 'ServerGuard security report\\nFindings: ...\\nJSON report saved to: reports/...',
        note: 'Illustrative output shape; actual findings depend on the host and available permissions.',
      },
      {
        title: 'Print machine-readable JSON',
        command: 'python3 serverguard.py scan --json',
        description: 'Runs the same scan and prints the report as JSON to standard output.',
        parts: [
          { code: '--json', meaning: 'Serialize the report as JSON for piping or downstream processing.' },
        ],
        output: '{\\n  "summary": { "score": ..., "grade": ... },\\n  "findings": [...]\\n}',
        note: 'Illustrative JSON only; fields and findings depend on the current scan. A report file is also written by the CLI.',
      },
    ],
  },
}
const activeCommandGuide = computed(() => commandGuides[current.value?.slug || ''])

const current = computed(() => {
  const cat = String(route.params.category || '')
  const slug = String(route.params.slug || '')
  if (cat && slug) return allArticles.find(a => a.categorySlug === cat && a.slug === slug) || null
  return allArticles[0] || null
})

watch(current, (a) => {
  if (a) {
    learn.setLastLesson('/learn/' + a.categorySlug + '/' + a.slug)
    document.title = a.title + ' | ServerGuard'
  }
}, { immediate: true })

function slugify(s: string) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }
const headings = computed(() => {
  const lines = (current.value?.content || '').split('\n')
  const hs: {level:number;text:string;id:string}[] = []
  for (const line of lines) {
    const m = /^(#{2,3})\s+(.+)$/.exec(line.trim())
    if (m) { const text = m[2].replace(/`/g,'').trim(); hs.push({level:m[1].length, text, id: slugify(text) }) }
  }
  return hs
})
const renderedWithIds = computed(() => {
  let html = DOMPurify.sanitize(md.render(current.value?.content || ''))
  for (const h of headings.value) {
    const tag = h.level === 2 ? 'h2' : 'h3'
    const safe = h.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const re = new RegExp('<' + tag + '>' + safe + '</' + tag + '>')
    html = html.replace(re, '<' + tag + ' id="' + h.id + '">' + h.text + '</' + tag + '>')
  }
  return html
})

const activeCat = ref<string>(current.value?.categorySlug || docCategories[0]?.slug || '')
watch(current, (a)=>{ if(a) activeCat.value = a.categorySlug }, {immediate:true})

const moduleIndex = computed(() => docCategories.findIndex(c => c.slug === current.value?.categorySlug))
const flat = computed(() => allArticles)
const curIndex = computed(() => flat.value.findIndex(a => a.slug === current.value?.slug && a.categorySlug === current.value?.categorySlug))
const prev = computed(() => curIndex.value > 0 ? flat.value[curIndex.value-1] : null)
const next = computed(() => curIndex.value >= 0 && curIndex.value < flat.value.length-1 ? flat.value[curIndex.value+1] : null)

function go(a:any){ router.push('/learn/' + a.categorySlug + '/' + a.slug) }
const sidebarOpen = ref(false)
</script>
<template>
  <div class="learn-layout">
    <aside
      class="learn-sidebar"
      :class="{open: sidebarOpen}"
    >
      <div class="ls-head">
        <div class="ls-title">
          Learning Center
        </div>
        <button
          class="ls-close mobile-only"
          @click="sidebarOpen=false"
        >
          Close
        </button>
      </div>
      <div class="ls-mods">
        <div
          v-for="(c,mi) in docCategories"
          :key="c.slug"
          class="ls-mod"
        >
          <button
            class="ls-mod-btn"
            :class="{active: activeCat===c.slug}"
            @click="activeCat = activeCat===c.slug ? '' : c.slug"
          >
            <span class="ls-mod-num">{{ String(mi+1).padStart(2,'0') }}</span>
            <span class="ls-mod-name">{{ c.title }}</span>
            <span class="ls-mod-count">{{ c.articles.filter(a=>learn.isLessonDone(c.slug+'/'+a.slug)).length }}/{{ c.articles.length }}</span>
          </button>
          <ul
            v-show="activeCat===c.slug"
            class="ls-lessons"
          >
            <li
              v-for="a in c.articles"
              :key="a.slug"
            >
              <button
                class="ls-lesson"
                :class="{current: current?.slug===a.slug && current?.categorySlug===c.slug}"
                @click="go({categorySlug:c.slug, slug:a.slug}); sidebarOpen=false"
              >
                <CheckCircle
                  v-if="learn.isLessonDone(c.slug+'/'+a.slug)"
                  :size="14"
                  class="ic done"
                />
                <span
                  v-else
                  class="ic dot"
                />
                <span class="ls-lesson-title">{{ a.title }}</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </aside>

    <div class="learn-main">
      <div class="mobile-bar">
        <button
          class="btn-secondary small"
          @click="sidebarOpen=true"
        >
          <BookOpen :size="14" /> Lessons
        </button>
        <span
          v-if="current"
          class="mobile-pos"
        >{{ current.category }}</span>
      </div>

      <article
        v-if="current"
        class="article"
      >
        <div class="article-meta">
          <span class="eyebrow">Module {{ String(moduleIndex+1).padStart(2,'0') }} · {{ current.category }}</span>
          <div class="meta-row">
            <span class="pill">{{ current.difficulty }}</span>
            <span class="meta-dot">·</span>
            <span class="meta-muted">{{ current.readingTime }} min read</span>
          </div>
        </div>
        <h1 class="article-title">
          {{ current.title }}
        </h1>
        <p class="article-desc">
          {{ current.description }}
        </p>

        <div class="article-actions">
          <button
            class="btn-secondary small"
            @click="learn.toggleLesson(current.categorySlug+'/'+current.slug)"
          >
            <CheckCircle
              :size="14"
              :class="learn.isLessonDone(current.categorySlug+'/'+current.slug)?'done':''"
            />
            {{ learn.isLessonDone(current.categorySlug+'/'+current.slug) ? 'Completed' : 'Mark as complete' }}
          </button>
        </div>

        <div
          class="article-body prose"
          v-html="renderedWithIds"
        />
        <section
          v-if="activeCommandGuide"
          class="command-guide"
          aria-labelledby="command-guide-title"
        >
          <h2 id="command-guide-title">
            Commands and code explained
          </h2>
          <p class="guide-intro">
            {{ activeCommandGuide.intro }}
          </p>
          <article
            v-for="example in activeCommandGuide.examples"
            :key="example.title"
            class="command-example"
          >
            <h3>{{ example.title }}</h3>
            <p>{{ example.description }}</p>
            <pre class="command-code"><code>{{ example.command }}</code></pre>
            <dl class="command-parts">
              <div
                v-for="part in example.parts"
                :key="part.code"
              >
                <dt><code>{{ part.code }}</code></dt>
                <dd>{{ part.meaning }}</dd>
              </div>
            </dl>
            <p class="output-note">
              <strong>Example output:</strong> {{ example.note }}
            </p>
            <pre class="sample-output"><code>{{ example.output }}</code></pre>
            <p
              v-if="example.caution"
              class="command-caution"
            >
              <strong>Safety:</strong> {{ example.caution }}
            </p>
          </article>
        </section>

        <div class="article-nav">
          <RouterLink
            v-if="prev"
            class="nav-card"
            :to="`/learn/${prev.categorySlug}/${prev.slug}`"
          >
            <span class="nav-label">Previous</span>
            <span class="nav-title">{{ prev.title }}</span>
          </RouterLink>
          <div v-else />
          <RouterLink
            v-if="next"
            class="nav-card next"
            :to="`/learn/${next.categorySlug}/${next.slug}`"
          >
            <span class="nav-label">Next</span>
            <span class="nav-title">{{ next.title }}</span>
          </RouterLink>
        </div>
      </article>
    </div>

    <aside class="learn-toc">
      <div class="toc-box">
        <div class="toc-title">
          On this page
        </div>
        <ul class="toc-list">
          <li
            v-for="h in headings"
            :key="h.id"
            :class="['toc-item','l'+h.level]"
          >
            <a :href="'#'+h.id">{{ h.text }}</a>
          </li>
        </ul>
        <div class="toc-divider" />
        <div class="toc-title">
          Lesson info
        </div>
        <div
          v-if="current"
          class="toc-meta"
        >
          <div><span class="k">Difficulty</span><span class="v">{{ current.difficulty }}</span></div>
          <div><span class="k">Reading time</span><span class="v">{{ current.readingTime }} min</span></div>
          <div><span class="k">Module</span><span class="v">{{ current.category }}</span></div>
        </div>
      </div>
    </aside>
  </div>
</template>
<style scoped>
.learn-layout{display:grid;grid-template-columns:290px minmax(0,1fr) 260px;gap:0;min-height:calc(100vh - 120px);margin:-8px -8px 0}
.learn-sidebar{border-right:1px solid var(--border);padding:18px 14px 24px;position:sticky;top:calc(var(--header-height) + 28px);align-self:start;max-height:calc(100vh - var(--header-height) - 48px);overflow:auto}
.ls-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.ls-title{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--text-faint)}
.ls-mod{margin-bottom:6px}
.ls-mod-btn{width:100%;display:flex;align-items:center;gap:10px;padding:10px 10px;border-radius:8px;background:transparent;border:1px solid transparent;color:var(--text-muted);cursor:pointer;text-align:left}
.ls-mod-btn:hover{background:var(--surface-2);color:var(--text)}
.ls-mod-btn.active{background:var(--surface);border-color:var(--border);color:var(--text)}
.ls-mod-num{font-size:10px;font-weight:700;color:var(--primary);min-width:18px}
.ls-mod-name{font-size:13px;font-weight:600;flex:1;min-width:0}
.ls-mod-count{font-size:11px;color:var(--text-faint)}
.ls-lessons{list-style:none;padding:6px 0 4px 8px;margin:0;display:flex;flex-direction:column;gap:2px}
.ls-lesson{width:100%;display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border-radius:7px;background:transparent;border:none;color:var(--text-muted);font-size:13px;line-height:1.45;text-align:left;cursor:pointer}
.ls-lesson:hover{background:var(--surface-2);color:var(--text)}
.ls-lesson.current{background:rgba(34,197,94,.08);color:var(--text)}
.ic{flex-shrink:0;margin-top:2px}.ic.done{color:var(--primary)} .dot{width:14px;height:14px;border-radius:50%;border:1.5px solid #475569;box-sizing:border-box}
.learn-main{min-width:0;padding:8px 32px 24px}
.mobile-bar{display:none;margin-bottom:16px;align-items:center;gap:12px}
.mobile-pos{font-size:12px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.article{max-width:var(--reading-max)}
.eyebrow{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--primary)}
.meta-row{display:flex;align-items:center;gap:8px;margin-top:8px}
.pill{font-size:11px;font-weight:700;padding:4px 8px;border-radius:999px;background:rgba(34,197,94,.1);color:var(--primary);border:1px solid rgba(34,197,94,.18)}
.meta-dot,.meta-muted{color:var(--text-faint);font-size:13px}
.article-title{font-family:var(--font-heading);font-size:clamp(1.8rem,3vw,2.6rem);line-height:1.15;letter-spacing:-.02em;margin:14px 0 10px;color:var(--text)}
.article-desc{font-size:1rem;line-height:1.8;color:var(--text-muted);margin:0 0 16px}
.article-actions{margin-bottom:22px;padding-bottom:18px;border-bottom:1px solid var(--border)}
.btn-secondary{display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border-radius:8px;background:transparent;color:var(--text);border:1px solid var(--border);font-size:13px;font-weight:600;cursor:pointer}
.btn-secondary:hover{background:var(--surface-2)} .btn-secondary.small{padding:8px 12px}
.done{color:var(--primary)}
.article-nav{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:36px;padding-top:24px;border-top:1px solid var(--border)}
.nav-card{display:flex;flex-direction:column;gap:6px;padding:16px;border:1px solid var(--border);border-radius:10px;text-decoration:none;background:var(--surface)}
.nav-card:hover{border-color:var(--border-light);background:var(--surface-2)}
.nav-card.next{text-align:right}
.nav-label{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--text-faint)}
.nav-title{font-size:14px;font-weight:600;color:var(--text);line-height:1.5}
.learn-toc{padding:8px 0 24px 18px;position:sticky;top:calc(var(--header-height) + 28px);align-self:start;max-height:calc(100vh - var(--header-height) - 48px);overflow:auto}
.toc-box{border-left:1px solid var(--border);padding-left:16px}
.toc-title{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--text-faint);margin-bottom:12px}
.toc-list{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px}
.toc-item a{color:var(--text-muted);text-decoration:none;font-size:13px;line-height:1.5;display:block}
.toc-item a:hover{color:var(--text)} .toc-item.l3{padding-left:10px}
.toc-divider{height:1px;background:var(--border);margin:18px 0}
.toc-meta{display:flex;flex-direction:column;gap:10px;font-size:12px}
.toc-meta div{display:flex;justify-content:space-between;gap:10px}
.toc-meta .k{color:var(--text-faint)} .toc-meta .v{color:var(--text-muted);text-align:right}
.prose :deep(h2){font-family:var(--font-heading);font-size:1.35rem;margin:32px 0 12px;color:var(--text);letter-spacing:-.01em}
.prose :deep(h3){font-size:1.05rem;margin:24px 0 10px;color:var(--text)}
.prose :deep(p){margin:0 0 14px;color:var(--text-muted);line-height:1.85;font-size:15px}
.prose :deep(ul),.prose :deep(ol){margin:0 0 16px;padding-left:22px;color:var(--text-muted);line-height:1.8}
.prose :deep(li){margin-bottom:6px}
.prose :deep(code){font-family:var(--font-mono);font-size:.9em;background:rgba(148,163,184,.1);padding:2px 6px;border-radius:5px;color:#e2e8f0}
.prose :deep(pre){background:var(--code-bg);border:1px solid var(--border);border-radius:10px;padding:16px;overflow:auto;margin:0 0 18px}
.prose :deep(pre code){background:transparent;padding:0;color:#cbd5e1;font-size:13px;line-height:1.75}
.prose :deep(table){width:100%;border-collapse:collapse;margin:0 0 18px;font-size:14px}
.prose :deep(th),.prose :deep(td){border:1px solid var(--border);padding:10px 12px;text-align:left;vertical-align:top}
.prose :deep(th){background:var(--surface-2);color:var(--text);font-weight:600}
.prose :deep(td){color:var(--text-muted)}
.prose :deep(a){color:var(--primary)}
.prose :deep(strong){color:var(--text)}
.command-guide{margin-top:30px;padding:20px;background:var(--surface);border:1px solid var(--border);border-radius:12px}
.command-guide>h2{font-family:var(--font-heading);font-size:1.35rem;margin:0 0 8px;color:var(--text)}
.guide-intro,.command-example>p{color:var(--text-muted);font-size:14px;line-height:1.75}
.command-example{padding-top:18px;margin-top:18px;border-top:1px solid var(--border)}
.command-example h3{margin:0 0 6px;font-size:1rem;color:var(--text)}
.command-code,.sample-output{margin:12px 0;padding:14px;overflow-x:auto;border:1px solid var(--border);border-radius:8px;background:var(--code-bg);color:#e2e8f0;font:13px/1.7 var(--font-mono);white-space:pre}
.command-parts{display:grid;gap:8px;margin:12px 0}
.command-parts>div{display:grid;grid-template-columns:minmax(120px,auto) 1fr;gap:12px;align-items:start}
.command-parts dt code{font:12px var(--font-mono);color:var(--primary);background:var(--primary-soft);padding:3px 6px;border-radius:4px}
.command-parts dd{color:var(--text-muted);font-size:13px;line-height:1.6}
.output-note{color:var(--text-muted);font-size:12px;line-height:1.6}
.sample-output{margin-top:6px;color:#cbd5e1}
.command-caution{padding:10px 12px;border:1px solid rgba(245,158,11,.25);border-radius:8px;background:var(--warning-soft);color:var(--text);font-size:13px;line-height:1.7}
.mobile-only{display:none}
@media (max-width:1200px){.learn-layout{grid-template-columns:260px minmax(0,1fr)} .learn-toc{display:none}}
@media (max-width:900px){
  .learn-layout{grid-template-columns:1fr;margin:0}
  .learn-sidebar{position:fixed;top:var(--header-height);left:0;bottom:0;width:min(320px,86vw);background:var(--bg-sidebar);z-index:45;transform:translateX(-105%);transition:transform var(--transition);max-height:none;border-right:1px solid var(--border);box-shadow:var(--shadow)}
  .learn-sidebar.open{transform:translateX(0)}
  .mobile-bar{display:flex} .mobile-only{display:inline-flex}
  .learn-main{padding:0}
  .article-nav{grid-template-columns:1fr}
}
@media (max-width:600px){
  .learn-main{padding:0}
  .article-title{font-size:1.75rem}
  .article-desc{font-size:.95rem}
  .command-guide{padding:14px}
  .command-parts>div{grid-template-columns:1fr;gap:5px}
  .article-nav{gap:10px}
}
</style>
