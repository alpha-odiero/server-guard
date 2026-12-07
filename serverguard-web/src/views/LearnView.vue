<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import MarkdownIt from 'markdown-it'
import DOMPurify from 'dompurify'
import { setPageSeo } from '@/utils/seo'
import { docCategories, allArticles } from '@/data/docs'
import { assessments } from '@/data/assessments'
import { useLearningStore } from '@/stores/learning.store'
import { Award, Bookmark, CheckCircle, BookOpen, NotebookPen } from '@/utils/icons'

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

const note = ref('')
const noteSaved = ref(false)

watch(current, (a) => {
  if (a) {
    learn.setLastLesson('/learn/' + a.categorySlug + '/' + a.slug)
    note.value = learn.getNote(a.categorySlug + '/' + a.slug)
    noteSaved.value = false
    setPageSeo({
      title: a.title,
      description: a.description,
      path: '/learn/' + a.categorySlug + '/' + a.slug,
      type: 'article',
    })
  }
}, { immediate: true })

const currentKey = computed(() => current.value ? current.value.categorySlug + '/' + current.value.slug : '')
const isBookmarked = computed(() => current.value ? learn.isBookmarked(currentKey.value) : false)
const moduleAssessment = computed(() => assessments.find((item) => item.moduleSlug === current.value?.categorySlug) || null)

function toggleBookmark() {
  if (current.value) learn.toggleBookmark(currentKey.value)
}

function saveNote() {
  if (!current.value) return
  learn.setNote(currentKey.value, note.value)
  noteSaved.value = true
}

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
        <div class="breadcrumbs">
          <RouterLink to="/">Home</RouterLink><span>/</span>
          <RouterLink to="/start">Learning Center</RouterLink><span>/</span>
          <span>{{ current.category }}</span>
        </div>
        <div class="article-meta">
          <span class="eyebrow">Module {{ String(moduleIndex+1).padStart(2,'0') }} · {{ current.category }}</span>
          <div class="meta-row">
            <span class="pill">{{ current.difficulty }}</span>
            <span class="meta-dot">·</span>
            <span class="meta-muted">{{ current.readingTime }} min read</span>
            <span class="meta-dot">·</span>
            <span class="meta-muted">Lesson {{ curIndex+1 }} of {{ flat.length }}</span>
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
          <button
            class="btn-secondary small"
            :class="{ 'bookmarked': isBookmarked }"
            @click="toggleBookmark"
          >
            <Bookmark
              :size="14"
              :class="{ 'done': isBookmarked }"
            />
            {{ isBookmarked ? 'Bookmarked' : 'Bookmark' }}
          </button>
          <RouterLink
            v-if="moduleAssessment"
            class="btn-secondary small"
            :to="`/assessments/${moduleAssessment.id}`"
          >
            <Award :size="14" /> Module assessment
          </RouterLink>
        </div>

        <section class="lesson-note">
          <div class="note-head">
            <NotebookPen :size="18" />
            <div>
              <h2>My notes</h2>
              <p>Saved locally in this browser.</p>
            </div>
          </div>
          <textarea
            v-model="note"
            rows="4"
            placeholder="Record commands, observations, and rollback notes for this lesson..."
            aria-label="Lesson notes"
            @input="noteSaved = false"
          />
          <div class="note-foot">
            <span>{{ noteSaved ? 'Saved' : `${note.length} characters` }}</span>
            <button @click="saveNote">
              Save note
            </button>
          </div>
        </section>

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
.learn-layout{display:grid;grid-template-columns:300px minmax(0,1fr) 280px;gap:0;min-height:calc(100vh - 116px);margin:0;background:#fff}
.learn-sidebar{border-right:1px solid #D8DDE3;padding:28px 18px 36px 24px;position:sticky;top:116px;align-self:start;max-height:calc(100vh - 116px);overflow:auto;background:#F7F9FB}
.ls-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:22px;padding-bottom:18px;border-bottom:2px solid #00BCEB}
.ls-title{font-size:14px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#0D274D}
.ls-mod{margin-bottom:6px;border-bottom:1px solid #E7EBF0}
.ls-mod-btn{width:100%;display:flex;align-items:center;gap:10px;padding:13px 10px;background:transparent;border:0;color:#1B1C1D;cursor:pointer;text-align:left;font-size:14px;font-weight:700;border-left:3px solid transparent}
.ls-mod-btn:hover{background:#EEF3F7}
.ls-mod-btn.active{background:#E7F6FB;color:#005073;border-left-color:#00BCEB}
.ls-mod-num{font-size:12px;font-weight:800;color:#007EA8;min-width:22px}
.ls-mod-name{flex:1;min-width:0;line-height:1.35}
.ls-mod-count{font-size:12px;color:#67696B;font-weight:600}
.ls-lessons{list-style:none;padding:4px 0 10px 8px;margin:0;display:flex;flex-direction:column;gap:2px}
.ls-lesson{width:100%;display:flex;align-items:flex-start;gap:10px;padding:9px 10px;background:transparent;border:0;color:#58595B;font-size:14px;line-height:1.5;text-align:left;cursor:pointer;border-left:2px solid transparent}
.ls-lesson:hover{background:#EEF3F7;color:#0D274D}
.ls-lesson.current{background:#E7F6FB;color:#005073;font-weight:700;border-left-color:#00BCEB}
.ic{flex-shrink:0;margin-top:2px}.ic.done{color:#58A03D}.dot{width:14px;height:14px;border-radius:50%;border:1.5px solid #9FA3A7;box-sizing:border-box}
.learn-main{min-width:0;padding:28px 40px 48px;background:#fff}
.mobile-bar{display:none;margin-bottom:16px;align-items:center;gap:12px}
.mobile-pos{font-size:12px;color:#67696B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.article{max-width:var(--reading-max);margin:0 auto}
.breadcrumbs{display:flex;align-items:center;gap:8px;font-size:13px;color:#67696B;margin-bottom:18px;font-weight:600;flex-wrap:wrap}
.breadcrumbs a{color:#007EA8;text-decoration:none}.breadcrumbs a:hover{text-decoration:underline;text-underline-offset:3px}
.breadcrumbs span{color:#9FA3A7}
.eyebrow{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#007EA8}
.meta-row{display:flex;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap}
.pill{font-size:12px;font-weight:700;padding:5px 11px;border-radius:999px;background:#E7F6FB;color:#005073;border:1px solid #C8E9F4}
.meta-dot,.meta-muted{color:#67696B;font-size:14px}
.article-title{font-size:clamp(2rem,3.4vw,2.9rem);line-height:1.12;letter-spacing:-.02em;margin:16px 0 14px;color:#0D274D}
.article-desc{font-size:1.15rem;line-height:1.7;color:#58595B;margin:0 0 22px}
.article-actions{margin-bottom:28px;padding-bottom:24px;border-bottom:1px solid #E7EBF0}
.btn-secondary{display:inline-flex;align-items:center;gap:9px;padding:11px 16px;border-radius:4px;background:#fff;color:#007EA8;border:1px solid #00BCEB;font-size:14px;font-weight:700;cursor:pointer}
.btn-secondary:hover{background:#E7F6FB}.btn-secondary.small{padding:9px 13px}
.btn-secondary.bookmarked{background:#E7F6FB;color:#005073}
.done{color:#58A03D}
.lesson-note{margin:0 0 30px;padding:18px;background:#F4F7FA;border:1px solid #D8DDE3;border-left:4px solid #00BCEB;border-radius:4px}
.note-head{display:flex;align-items:center;gap:10px;color:#007EA8;margin-bottom:12px}
.note-head h2{font-size:1rem;color:#0D274D;margin:0}
.note-head p{font-size:12px;color:#67696B;margin:2px 0 0}
.lesson-note textarea{width:100%;box-sizing:border-box;resize:vertical;padding:12px;border:1px solid #D8DDE3;border-radius:4px;background:#fff;color:var(--color-text);font:14px/1.6 var(--font-body);outline:0}
.lesson-note textarea:focus{border-color:#00BCEB;box-shadow:0 0 0 2px rgba(0,188,235,.12)}
.note-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px;color:#67696B;font-size:12px}
.note-foot button{padding:8px 14px;border:1px solid #00BCEB;border-radius:4px;background:#fff;color:#007EA8;font-weight:700;font-size:13px;cursor:pointer}
.note-foot button:hover{background:#E7F6FB}
.article-nav{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:40px;padding-top:26px;border-top:1px solid #E7EBF0}
.nav-card{display:flex;flex-direction:column;gap:6px;padding:18px;border:1px solid #D8DDE3;border-radius:4px;text-decoration:none;background:#F7F9FB;transition:border-color .18s,background .18s}
.nav-card:hover{border-color:#00BCEB;background:#E7F6FB}
.nav-card.next{text-align:right}
.nav-label{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#007EA8}
.nav-title{font-size:15px;font-weight:700;color:#0D274D;line-height:1.45}
.learn-toc{padding:28px 24px 36px 12px;position:sticky;top:116px;align-self:start;max-height:calc(100vh - 116px);overflow:auto;background:#F7F9FB;border-left:1px solid #D8DDE3}
.toc-box{padding-left:18px;border-left:2px solid #00BCEB}
.toc-title{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#0D274D;margin-bottom:14px}
.toc-list{list-style:none;padding:0;margin:0 0 24px;display:flex;flex-direction:column;gap:10px}
.toc-item a{color:#58595B;text-decoration:none;font-size:14px;line-height:1.45;display:block}
.toc-item a:hover{color:#007EA8;text-decoration:underline;text-underline-offset:3px}.toc-item.l3{padding-left:10px}
.toc-divider{height:1px;background:#D8DDE3;margin:18px 0}
.toc-meta{display:flex;flex-direction:column;gap:11px;font-size:13px}
.toc-meta div{display:flex;justify-content:space-between;gap:10px;padding-bottom:8px;border-bottom:1px solid #E7EBF0}
.toc-meta .k{color:#67696B}.toc-meta .v{color:#0D274D;text-align:right;font-weight:700}
.prose :deep(h2){font-size:1.7rem;margin:40px 0 14px;color:#0D274D;letter-spacing:-.01em;padding-bottom:10px;border-bottom:2px solid #E7EBF0}
.prose :deep(h3){font-size:1.25rem;margin:28px 0 10px;color:#0D274D}
.prose :deep(p){margin:0 0 16px;color:#4A4C4E;line-height:1.8;font-size:16px}
.prose :deep(ul),.prose :deep(ol){margin:0 0 18px;padding-left:24px;color:#4A4C4E;line-height:1.8;font-size:16px}
.prose :deep(li){margin-bottom:7px}
.prose :deep(code){font-family:var(--font-mono);font-size:.88em;background:#EEF3F7;padding:2px 6px;border-radius:3px;color:#005073}
.prose :deep(pre){background:#0F2A3D;border:1px solid #1E3F5C;border-radius:4px;padding:18px;overflow:auto;margin:0 0 20px}
.prose :deep(pre code){background:transparent;padding:0;color:#D7E9F4;font-size:13.5px;line-height:1.75}
.prose :deep(table){width:100%;border-collapse:collapse;margin:0 0 20px;font-size:15px}
.prose :deep(th),.prose :deep(td){border:1px solid #D8DDE3;padding:11px 13px;text-align:left;vertical-align:top}
.prose :deep(th){background:#EEF3F7;color:#0D274D;font-weight:700}
.prose :deep(td){color:#4A4C4E}
.prose :deep(a){color:#007EA8;text-decoration:underline;text-underline-offset:3px}
.prose :deep(strong){color:#0D274D}
.command-guide{margin-top:34px;padding:26px;background:#F4F7FA;border:1px solid #D8DDE3;border-top:4px solid #00BCEB;border-radius:4px}
.command-guide>h2{font-size:1.6rem;margin:0 0 10px;color:#0D274D}
.guide-intro,.command-example>p{color:#58595B;font-size:15px;line-height:1.75}
.command-example{padding-top:20px;margin-top:20px;border-top:1px solid #D8DDE3}
.command-example h3{margin:0 0 8px;font-size:1.1rem;color:#0D274D}
.command-code,.sample-output{margin:12px 0;padding:15px;overflow-x:auto;border:1px solid #1E3F5C;border-radius:4px;background:#0F2A3D;color:#D7E9F4;font:13.5px/1.75 var(--font-mono);white-space:pre}
.command-parts{display:grid;gap:10px;margin:14px 0}
.command-parts>div{display:grid;grid-template-columns:minmax(120px,auto) 1fr;gap:12px;align-items:start;padding-bottom:10px;border-bottom:1px solid #E7EBF0}
.command-parts dt code{font:12.5px var(--font-mono);color:#005073;background:#E7F6FB;padding:4px 7px;border-radius:3px}
.command-parts dd{color:#58595B;font-size:14px;line-height:1.65}
.output-note{color:#67696B;font-size:13px;line-height:1.6}
.sample-output{margin-top:6px;color:#A9C7DA}
.command-caution{padding:12px 14px;border-left:4px solid #D97706;border-radius:3px;background:#FFFBEB;color:#1B1C1D;font-size:14px;line-height:1.7}
.mobile-only{display:none}
@media (max-width:1240px){.learn-layout{grid-template-columns:270px minmax(0,1fr)}.learn-toc{display:none}.learn-main{padding:28px 30px 48px}}
@media (max-width:900px){
  .learn-layout{grid-template-columns:1fr;margin:0}
  .learn-sidebar{position:fixed;top:72px;left:0;bottom:0;width:min(340px,88vw);background:#F7F9FB;z-index:45;transform:translateX(-105%);transition:transform var(--transition);max-height:none;border-right:1px solid #D8DDE3;box-shadow:var(--shadow)}
  .learn-sidebar.open{transform:translateX(0)}
  .mobile-bar{display:flex;padding:14px 18px;background:#F4F7FA;border-bottom:1px solid #D8DDE3}
  .mobile-only{display:inline-flex}
  .learn-main{padding:24px 18px 40px}
  .article-nav{grid-template-columns:1fr}
}
@media (max-width:600px){
  .article-title{font-size:1.9rem}.article-desc{font-size:1.02rem}.command-guide{padding:18px}
  .command-parts>div{grid-template-columns:1fr;gap:6px}.article-nav{gap:10px}
}
</style>