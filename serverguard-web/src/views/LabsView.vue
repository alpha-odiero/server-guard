<script setup lang="ts">
import { ref, computed } from 'vue'
import { useLearningStore } from '@/stores/learning.store'
import { CheckCircle, Shield, Lock, Flame, Network, Siren, SearchCheck } from '@/utils/icons'
const learn = useLearningStore()
const tab = ref('permissions')
const tabs = [
  {id:'permissions', label:'Permissions Simulator', icon: Lock},
  {id:'ssh', label:'SSH Config Simulator', icon: Shield},
  {id:'firewall', label:'Firewall Simulator', icon: Flame},
  {id:'ports', label:'Port Inspection', icon: Network},
  {id:'fail2ban', label:'Fail2ban Simulator', icon: Siren},
  {id:'audit', label:'Security Audit Exercise', icon: SearchCheck},
]

// permissions
const owner = ref({r:true,w:true,x:false})
const group = ref({r:true,w:false,x:false})
const other = ref({r:true,w:false,x:false})
function bit(o:any){ return (o.r?4:0)+(o.w?2:0)+(o.x?1:0) }
const octal = computed(()=> ''+bit(owner.value)+bit(group.value)+bit(other.value))
const symbolic = computed(()=>{
  const s=(o:any)=> (o.r?'r':'-')+(o.w?'w':'-')+(o.x?'x':'-')
  return '-'+s(owner.value)+s(group.value)+s(other.value)
})
const permMeaning = computed(()=>{
  const o=octal.value
  const map: Record<string,string> = {
    '644':'Owner can read/write; group and others can read. Common for normal files.',
    '755':'Owner can read/write/execute; others can read/execute. Common for directories/scripts.',
    '600':'Owner read/write only. Good for private keys and secrets.',
    '700':'Owner full access only. Good for private directories like ~/.ssh.',
    '640':'Owner read/write, group read. Good for configs readable by a service group.',
    '777':'Everyone can read/write/execute. Unsafe for almost all cases.'
  }
  return map[o] || 'Custom permission. Review whether each role truly needs the granted access.'
})
const permRisk = computed(()=>{
  const o=octal.value
  if (other.value.w) return {level:'High risk', text:'Others can write to this file. This is usually unsafe.', cls:'risk-high'}
  if (o==='777') return {level:'High risk', text:'World-writable and world-executable. Avoid this.', cls:'risk-high'}
  if (other.value.r && (octal.value==='600' || octal.value==='640' || octal.value==='700')) return {level:'Good', text:'Access is limited.', cls:'risk-good'}
  if (other.value.r) return {level:'Caution', text:'Others can read this file. Fine for public content, not for secrets.', cls:'risk-mid'}
  return {level:'Good', text:'Access is limited to owner/group as configured.', cls:'risk-good'}
})

// ssh
const ssh = ref({PermitRootLogin:'no', PasswordAuthentication:'no', PubkeyAuthentication:'yes', MaxAuthTries:'3'})
const sshIssues = computed(()=>{
  const issues:string[] = []
  if (ssh.value.PermitRootLogin==='yes') issues.push('PermitRootLogin is enabled: direct root login increases brute-force risk and reduces accountability.')
  if (ssh.value.PasswordAuthentication==='yes') issues.push('PasswordAuthentication is enabled: passwords are vulnerable to brute force and credential stuffing.')
  if (ssh.value.PubkeyAuthentication==='no') issues.push('PubkeyAuthentication is disabled: key-based auth is usually safer for admins.')
  if (Number(ssh.value.MaxAuthTries) > 4) issues.push('MaxAuthTries is high: allows more guesses per connection.')
  if (issues.length===0) issues.push('Configuration looks reasonable for a hardened baseline. Always test key access before disabling passwords.')
  return issues
})
const sshSafe = computed(()=> ssh.value.PermitRootLogin==='no' && ssh.value.PasswordAuthentication==='no' && ssh.value.PubkeyAuthentication==='yes' && Number(ssh.value.MaxAuthTries) <= 4)

// firewall
const fw = ref({defaultIncoming:'deny', defaultOutgoing:'allow', ssh:true, http:false, https:false, mysql:false})
const fwRules = computed(()=>{
  const r:any[] = [{port:'—', action: fw.value.defaultIncoming.toUpperCase(), note:'Default incoming policy'}]
  if (fw.value.ssh) r.push({port:'22/tcp', action:'ALLOW', note:'SSH remote admin (required before enabling UFW on remote server)'})
  if (fw.value.http) r.push({port:'80/tcp', action:'ALLOW', note:'HTTP web traffic'})
  if (fw.value.https) r.push({port:'443/tcp', action:'ALLOW', note:'HTTPS web traffic'})
  if (fw.value.mysql) r.push({port:'3306/tcp', action:'ALLOW', note:'MySQL database (should usually NOT be public)'})
  return r
})
function fwCheck(port:number){
  if (port===22) return fw.value.ssh ? 'ALLOWED' : (fw.value.defaultIncoming==='deny'?'DENIED':'ALLOWED')
  if (port===80) return fw.value.http ? 'ALLOWED' : (fw.value.defaultIncoming==='deny'?'DENIED':'ALLOWED')
  if (port===443) return fw.value.https ? 'ALLOWED' : (fw.value.defaultIncoming==='deny'?'DENIED':'ALLOWED')
  if (port===3306) return fw.value.mysql ? 'ALLOWED' : (fw.value.defaultIncoming==='deny'?'DENIED':'ALLOWED')
  return fw.value.defaultIncoming==='deny' ? 'DENIED' : 'ALLOWED'
}
const fwWarnings = computed(()=>{
  const w:string[]=[]
  if (!fw.value.ssh && fw.value.defaultIncoming==='deny') w.push('Danger: SSH is not allowed while default incoming is deny. Enabling this on a remote server could lock you out.')
  if (fw.value.mysql) w.push('Warning: MySQL (3306) is publicly allowed. Databases should usually be restricted to private networks.')
  if (fw.value.defaultIncoming==='allow') w.push('Warning: Default incoming is allow. A default-deny policy is safer.')
  if (w.length===0) w.push('Looks reasonable. Always allow SSH before enabling UFW on a remote server.')
  return w
})

// ports
const samplePorts = [
  {proto:'tcp', addr:'0.0.0.0:22', proc:'sshd', note:'SSH - expected on admin servers; protect with keys/firewall/fail2ban.'},
  {proto:'tcp', addr:'127.0.0.1:5432', proc:'postgres', note:'Postgres bound to localhost only - good if not needed remotely.'},
  {proto:'tcp', addr:'0.0.0.0:80', proc:'nginx', note:'Public web server - expected if serving HTTP.'},
  {proto:'tcp', addr:'0.0.0.0:3306', proc:'mysqld', note:'Database exposed publicly - risky; restrict to private network.'},
  {proto:'udp', addr:'0.0.0.0:68', proc:'dhclient', note:'DHCP client - normal on many systems.'},
]
const selectedPort = ref<number|null>(null)

// fail2ban
const f2b = ref({maxretry:5, findtime:10, bantime:10, fails:0, banned:false, log:[] as string[]})
function f2bAttempt(){
  if (f2b.value.banned) { f2b.value.log.unshift('Attempt blocked: IP is currently banned.'); return }
  f2b.value.fails++
  f2b.value.log.unshift(`Failed SSH login attempt #${f2b.value.fails} from 203.0.113.50 (simulated)`)
  if (f2b.value.fails >= f2b.value.maxretry) {
    f2b.value.banned = true
    f2b.value.log.unshift(`Ban triggered: 203.0.113.50 banned for ${f2b.value.bantime} minutes (simulated).`)
  }
}
function f2bReset(){ f2b.value.fails=0; f2b.value.banned=false; f2b.value.log=[] }
function f2bUnban(){ f2b.value.banned=false; f2b.value.fails=0; f2b.value.log.unshift('Admin unbanned 203.0.113.50 (simulated).') }

// audit exercise
const auditChecks = ref([
  {id:'a1', text:'SSH allows root login (PermitRootLogin yes)', answer:true, chosen:null as boolean|null, why:'Direct root SSH login is risky and removes accountability.'},
  {id:'a2', text:'PasswordAuthentication is enabled on an internet-facing server', answer:true, chosen:null as boolean|null, why:'Password auth is vulnerable to brute force; prefer keys.'},
  {id:'a3', text:'UFW is active with default deny incoming and SSH allowed', answer:false, chosen:null as boolean|null, why:'This is a reasonable baseline firewall posture.'},
  {id:'a4', text:'MySQL is listening on 0.0.0.0:3306 with no firewall restriction', answer:true, chosen:null as boolean|null, why:'Databases should not usually be exposed publicly.'},
  {id:'a5', text:'/etc/ssh/sshd_config is owned by root and mode 600', answer:false, chosen:null as boolean|null, why:'This is an appropriately restrictive permission.'},
  {id:'a6', text:'An unknown user has UID 0', answer:true, chosen:null as boolean|null, why:'Only root should have UID 0; extra UID 0 accounts are critical.'},
])
const auditSubmitted = ref(false)
const auditScore = computed(()=> auditChecks.value.filter(c=>c.chosen===c.answer).length)
function submitAudit(){ auditSubmitted.value=true }
function resetAudit(){ auditChecks.value.forEach(c=>c.chosen=null); auditSubmitted.value=false }

function markLab(id:string){ learn.markLab(id) }
</script>
<template>
  <div class="page">
    <div class="head">
      <p class="eyebrow">
        Practical labs
      </p>
      <h1>Interactive Security Labs</h1>
      <p class="lead">
        Safe, browser-only simulations. These labs do not run commands on any server and do not connect to real systems.
      </p>
    </div>

    <div
      class="tabs"
      role="tablist"
      aria-label="Labs"
    >
      <button
        v-for="t in tabs"
        :key="t.id"
        class="tab"
        :class="{active:tab===t.id}"
        role="tab"
        :aria-selected="tab===t.id"
        @click="tab=t.id"
      >
        <component
          :is="t.icon"
          :size="15"
        /><span>{{ t.label }}</span>
      </button>
    </div>

    <div
      v-if="tab==='permissions'"
      class="lab card"
    >
      <div class="lab-head">
        <h2>Linux Permission Simulator</h2><button
          class="mark"
          @click="markLab('permissions')"
        >
          <CheckCircle :size="14" /> {{ learn.isLabDone('permissions') ? 'Completed' : 'Mark done' }}
        </button>
      </div>
      <p class="muted">
        Toggle read/write/execute bits and see the numeric/symbolic result and security implication.
      </p>
      <div class="perm-grid">
        <div
          v-for="(obj, name) in {Owner:owner, Group:group, Others:other}"
          :key="name"
          class="perm-col"
        >
          <h3>{{ name }}</h3>
          <label><input
            v-model="(obj as any).r"
            type="checkbox"
          > Read (r)</label>
          <label><input
            v-model="(obj as any).w"
            type="checkbox"
          > Write (w)</label>
          <label><input
            v-model="(obj as any).x"
            type="checkbox"
          > Execute (x)</label>
        </div>
        <div class="perm-result">
          <div class="octal">
            {{ octal }}
          </div>
          <div class="symbolic">
            <code>{{ symbolic }}</code>
          </div>
          <p class="muted">
            {{ permMeaning }}
          </p>
          <div :class="['risk', permRisk.cls]">
            <strong>{{ permRisk.level }}:</strong> {{ permRisk.text }}
          </div>
        </div>
      </div>
      <div class="examples">
        Common examples: <code>644</code> file, <code>755</code> dir/script, <code>600</code> secret, <code>700</code> private dir.
      </div>
    </div>

    <div
      v-if="tab==='ssh'"
      class="lab card"
    >
      <div class="lab-head">
        <h2>SSH Configuration Simulator</h2><button
          class="mark"
          @click="markLab('ssh')"
        >
          <CheckCircle :size="14" /> {{ learn.isLabDone('ssh') ? 'Completed' : 'Mark done' }}
        </button>
      </div>
      <p class="muted">
        Adjust common sshd settings and see security feedback. This does not edit a real sshd_config.
      </p>
      <div class="ssh-grid">
        <div class="form">
          <label>PermitRootLogin
            <select v-model="ssh.PermitRootLogin"><option>no</option><option>prohibit-password</option><option>yes</option></select>
          </label>
          <label>PasswordAuthentication
            <select v-model="ssh.PasswordAuthentication"><option>no</option><option>yes</option></select>
          </label>
          <label>PubkeyAuthentication
            <select v-model="ssh.PubkeyAuthentication"><option>yes</option><option>no</option></select>
          </label>
          <label>MaxAuthTries
            <select v-model="ssh.MaxAuthTries"><option>3</option><option>4</option><option>6</option><option>10</option></select>
          </label>
        </div>
        <div class="result">
          <div class="preview">
            <pre><code>PermitRootLogin {{ ssh.PermitRootLogin }}
PasswordAuthentication {{ ssh.PasswordAuthentication }}
PubkeyAuthentication {{ ssh.PubkeyAuthentication }}
MaxAuthTries {{ ssh.MaxAuthTries }}</code></pre>
          </div>
          <div :class="['risk', sshSafe?'risk-good':'risk-mid']">
            <strong>{{ sshSafe ? 'Safer baseline' : 'Needs review' }}</strong>
          </div>
          <ul class="feedback">
            <li
              v-for="(i,idx) in sshIssues"
              :key="idx"
            >
              {{ i }}
            </li>
          </ul>
          <p class="warn">
            Safety: before disabling password auth on a remote server, confirm SSH key login works in a second session and keep a recovery path.
          </p>
        </div>
      </div>
    </div>

    <div
      v-if="tab==='firewall'"
      class="lab card"
    >
      <div class="lab-head">
        <h2>Firewall Simulator</h2><button
          class="mark"
          @click="markLab('firewall')"
        >
          <CheckCircle :size="14" /> {{ learn.isLabDone('firewall') ? 'Completed' : 'Mark done' }}
        </button>
      </div>
      <p class="muted">
        Simulate UFW-style policy decisions. No real firewall rules are changed.
      </p>
      <div class="fw-grid">
        <div class="form">
          <label>Default incoming
            <select v-model="fw.defaultIncoming"><option>deny</option><option>allow</option></select>
          </label>
          <label>Default outgoing
            <select v-model="fw.defaultOutgoing"><option>allow</option><option>deny</option></select>
          </label>
          <label class="check"><input
            v-model="fw.ssh"
            type="checkbox"
          > Allow SSH (22/tcp)</label>
          <label class="check"><input
            v-model="fw.http"
            type="checkbox"
          > Allow HTTP (80/tcp)</label>
          <label class="check"><input
            v-model="fw.https"
            type="checkbox"
          > Allow HTTPS (443/tcp)</label>
          <label class="check"><input
            v-model="fw.mysql"
            type="checkbox"
          > Allow MySQL (3306/tcp)</label>
        </div>
        <div>
          <div class="table-scroll">
            <table class="tbl">
              <thead><tr><th>Rule</th><th>Action</th><th>Note</th></tr></thead><tbody>
                <tr
                  v-for="(r,i) in fwRules"
                  :key="i"
                >
                  <td><code>{{ r.port }}</code></td><td>{{ r.action }}</td><td>{{ r.note }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="checks">
            <span>Test connection:</span>
            <span
              v-for="p in [22,80,443,3306,8080]"
              :key="p"
              class="probe"
            ><code>{{ p }}</code> → <strong :class="fwCheck(p)==='ALLOWED'?'allow':'deny'">{{ fwCheck(p) }}</strong></span>
          </div>
          <ul class="feedback">
            <li
              v-for="(w,i) in fwWarnings"
              :key="i"
            >
              {{ w }}
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div
      v-if="tab==='ports'"
      class="lab card"
    >
      <div class="lab-head">
        <h2>Port Inspection Lab</h2><button
          class="mark"
          @click="markLab('ports')"
        >
          <CheckCircle :size="14" /> {{ learn.isLabDone('ports') ? 'Completed' : 'Mark done' }}
        </button>
      </div>
      <p class="muted">
        Sample output from <code>ss -tulpen</code> (simulated). Identify exposure.
      </p>
      <div class="preview">
        <pre><code>Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process
tcp   LISTEN 0      128    0.0.0.0:22          0.0.0.0:*     users:(("sshd",pid=700,fd=3))
tcp   LISTEN 0      244    127.0.0.1:5432      0.0.0.0:*     users:(("postgres",pid=900,fd=6))
tcp   LISTEN 0      511    0.0.0.0:80          0.0.0.0:*     users:(("nginx",pid=812,fd=6))
tcp   LISTEN 0      151    0.0.0.0:3306        0.0.0.0:*     users:(("mysqld",pid=1001,fd=20))
udp   UNCONN 0      0      0.0.0.0:68          0.0.0.0:*     users:(("dhclient",pid=500,fd=3))</code></pre>
      </div>
      <div class="port-list">
        <button
          v-for="(p,i) in samplePorts"
          :key="i"
          class="port-item"
          :class="{active:selectedPort===i}"
          @click="selectedPort = i"
        >
          <code>{{ p.proto }} {{ p.addr }}</code> <span>{{ p.proc }}</span>
        </button>
      </div>
      <div
        v-if="selectedPort!==null"
        class="port-note"
      >
        <strong>Interpretation:</strong> {{ samplePorts[selectedPort].note }}
      </div>
    </div>

    <div
      v-if="tab==='fail2ban'"
      class="lab card"
    >
      <div class="lab-head">
        <h2>Fail2ban Simulator</h2><button
          class="mark"
          @click="markLab('fail2ban')"
        >
          <CheckCircle :size="14" /> {{ learn.isLabDone('fail2ban') ? 'Completed' : 'Mark done' }}
        </button>
      </div>
      <p class="muted">
        Simulate failed SSH logins and see when Fail2ban would ban an IP. No real bans are applied.
      </p>
      <div class="f2b-grid">
        <div class="form">
          <label>maxretry <input
            v-model.number="f2b.maxretry"
            type="number"
            min="1"
            max="20"
          ></label>
          <label>findtime (min) <input
            v-model.number="f2b.findtime"
            type="number"
            min="1"
            max="60"
          ></label>
          <label>bantime (min) <input
            v-model.number="f2b.bantime"
            type="number"
            min="1"
            max="1440"
          ></label>
          <div class="f2b-actions">
            <button
              class="btn-primary small"
              @click="f2bAttempt"
            >
              Simulate failed login
            </button>
            <button
              class="btn-secondary small"
              @click="f2bUnban"
            >
              Unban IP
            </button>
            <button
              class="btn-secondary small"
              @click="f2bReset"
            >
              Reset
            </button>
          </div>
        </div>
        <div>
          <div class="f2b-status">
            <div><span class="k">Failed attempts</span><strong>{{ f2b.fails }}</strong></div>
            <div><span class="k">Status</span><strong :class="f2b.banned?'deny':'allow'">{{ f2b.banned ? 'BANNED (simulated)' : 'Not banned' }}</strong></div>
          </div>
          <div class="log">
            <div
              v-for="(l,i) in f2b.log"
              :key="i"
              class="log-line"
            >
              {{ l }}
            </div><div
              v-if="f2b.log.length===0"
              class="log-empty"
            >
              No events yet.
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="tab==='audit'"
      class="lab card"
    >
      <div class="lab-head">
        <h2>Security Audit Exercise</h2><button
          class="mark"
          @click="markLab('audit')"
        >
          <CheckCircle :size="14" /> {{ learn.isLabDone('audit') ? 'Completed' : 'Mark done' }}
        </button>
      </div>
      <p class="muted">
        Review a fictional Linux server configuration. Mark each item as "Risk" or "OK".
      </p>
      <div class="audit-list">
        <div
          v-for="c in auditChecks"
          :key="c.id"
          class="audit-item"
        >
          <div class="audit-text">
            {{ c.text }}
          </div>
          <div class="audit-controls">
            <label><input
              v-model="c.chosen"
              type="radio"
              :name="c.id"
              :value="true"
              :disabled="auditSubmitted"
            > Risk</label>
            <label><input
              v-model="c.chosen"
              type="radio"
              :name="c.id"
              :value="false"
              :disabled="auditSubmitted"
            > OK</label>
          </div>
          <div
            v-if="auditSubmitted"
            class="audit-result"
            :class="c.chosen===c.answer?'good':'bad'"
          >
            <strong>{{ c.chosen===c.answer ? 'Correct.' : 'Not quite.' }}</strong> {{ c.why }}
          </div>
        </div>
      </div>
      <div class="audit-actions">
        <button
          v-if="!auditSubmitted"
          class="btn-primary small"
          @click="submitAudit"
        >
          Check answers
        </button>
        <button
          v-else
          class="btn-secondary small"
          @click="resetAudit"
        >
          Reset
        </button>
        <span
          v-if="auditSubmitted"
          class="score"
        >Score: {{ auditScore }} / {{ auditChecks.length }}</span>
      </div>
    </div>
  </div>
</template>
<style scoped>
.page{max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:20px}
.eyebrow{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--primary);margin:0 0 10px}
h1{font-family:var(--font-heading);font-size:clamp(1.8rem,3.5vw,2.6rem);margin:0;color:var(--text)}
.lead{color:var(--text-muted);line-height:1.8;margin:10px 0 0;max-width:760px}
.tabs{display:flex;gap:8px;flex-wrap:wrap}
.tab{display:inline-flex;align-items:center;gap:8px;padding:9px 12px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--text-muted);font-size:13px;cursor:pointer}
.tab:hover{color:var(--text);background:var(--surface-2)} .tab.active{color:var(--primary);border-color:rgba(34,197,94,.25);background:rgba(34,197,94,.06)}
.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:22px}
.lab-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap}
.lab-head h2{margin:0;font-size:1.3rem;color:var(--text);font-family:var(--font-heading)}
.mark{display:inline-flex;align-items:center;gap:8px;background:transparent;border:1px solid var(--border);color:var(--text-muted);padding:8px 10px;border-radius:8px;cursor:pointer;font-size:12px}
.mark:hover{color:var(--text);background:var(--surface-2)}
.muted{color:var(--text-muted);line-height:1.75;margin:10px 0 18px}
.perm-grid,.ssh-grid,.fw-grid,.f2b-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) 1.2fr;gap:18px}
.ssh-grid,.fw-grid,.f2b-grid{grid-template-columns:280px 1fr}
.perm-col{background:var(--surface-2);border:1px solid var(--border);border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:10px}
.perm-col h3{margin:0 0 4px;font-size:14px;color:var(--text)}
.perm-col label,.form label{display:flex;gap:8px;align-items:center;color:var(--text-muted);font-size:14px}
.perm-result .octal{font-family:var(--font-heading);font-size:2.4rem;color:var(--primary);line-height:1}
.symbolic{margin:8px 0 12px}
.symbolic code, code{font-family:var(--font-mono);background:rgba(148,163,184,.1);padding:2px 6px;border-radius:5px}
.risk{margin-top:12px;padding:12px;border-radius:8px;font-size:14px;line-height:1.7}
.risk-good{background:rgba(34,197,94,.08);border:1px solid rgba(34,197,94,.18);color:#bbf7d0}
.risk-mid{background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.18);color:#fde68a}
.risk-high{background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.18);color:#fecaca}
[data-theme="light"] .risk-good{color:#166534} [data-theme="light"] .risk-mid{color:#92400e} [data-theme="light"] .risk-high{color:#991b1b}
.examples{margin-top:16px;color:var(--text-muted);font-size:13px}
.form{display:flex;flex-direction:column;gap:12px}
.form select,.form input[type=number]{width:100%;margin-top:6px;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:8px;padding:10px 12px;font-size:14px}
.preview pre{margin:0;background:var(--code-bg);border:1px solid var(--border);border-radius:10px;padding:14px;overflow:auto}
.preview code{background:transparent;padding:0;color:#cbd5e1}
.feedback{margin:12px 0 0;padding-left:18px;color:var(--text-muted);line-height:1.7}
.warn{margin-top:12px;color:#fcd34d;font-size:13px;line-height:1.7}
.check{align-items:flex-start}
.table-scroll{width:100%;max-width:100%;overflow-x:auto;overscroll-behavior-x:contain}
.tbl{min-width:560px;border-collapse:collapse;font-size:14px;margin-bottom:14px}
.tbl th,.tbl td{border:1px solid var(--border);padding:10px 12px;text-align:left;vertical-align:top}
.tbl th{background:var(--surface-2);color:var(--text)} .tbl td{color:var(--text-muted)}
.checks{display:flex;flex-wrap:wrap;gap:10px;align-items:center;color:var(--text-muted);font-size:13px;margin-bottom:12px}
.probe{padding:6px 8px;background:var(--surface-2);border:1px solid var(--border);border-radius:6px}
.allow{color:#86efac}.deny{color:#fca5a5}
.port-list{display:flex;flex-direction:column;gap:8px;margin-top:14px}
.port-item{display:flex;justify-content:space-between;gap:12px;padding:10px 12px;background:var(--surface-2);border:1px solid var(--border);border-radius:8px;color:var(--text-muted);cursor:pointer;text-align:left}
.port-item.active{border-color:rgba(34,197,94,.25);color:var(--text)}
.port-note{margin-top:14px;padding:12px;background:rgba(59,130,246,.08);border:1px solid rgba(59,130,246,.18);border-radius:8px;color:#bfdbfe;line-height:1.7}
[data-theme="light"] .port-note{color:#1e40af}
.f2b-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.btn-primary.small,.btn-secondary.small{padding:9px 12px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;border:1px solid transparent}
.btn-primary.small{background:var(--primary);color:#052e16}
.btn-secondary.small{background:transparent;color:var(--text);border-color:var(--border)}
.f2b-status{display:flex;gap:24px;margin-bottom:14px}
.f2b-status .k{display:block;font-size:12px;color:var(--text-faint);margin-bottom:4px}
.log{background:var(--code-bg);border:1px solid var(--border);border-radius:10px;padding:12px;min-height:160px;max-height:260px;overflow:auto;font-family:var(--font-mono);font-size:12px}
.log-line{padding:4px 0;color:#cbd5e1;border-bottom:1px solid rgba(148,163,184,.08)} .log-empty{color:#64748b}
.audit-list{display:flex;flex-direction:column;gap:12px}
.audit-item{padding:14px;border:1px solid var(--border);border-radius:10px;background:var(--surface-2)}
.audit-text{color:var(--text);margin-bottom:10px;line-height:1.6}
.audit-controls{display:flex;gap:16px;color:var(--text-muted);font-size:14px}
.audit-result{margin-top:10px;padding:10px;border-radius:8px;font-size:13px;line-height:1.7}
.audit-result.good{background:rgba(34,197,94,.08);color:#bbf7d0} .audit-result.bad{background:rgba(239,68,68,.08);color:#fecaca}
.audit-actions{display:flex;gap:12px;align-items:center;margin-top:16px}
.score{color:var(--text-muted);font-weight:600}
@media (max-width:1000px){.perm-grid,.ssh-grid,.fw-grid,.f2b-grid{grid-template-columns:1fr}}
@media (max-width:700px){
  .tabs{flex-wrap:nowrap;overflow:auto;padding:0 0 6px;scroll-snap-type:x proximity;overscroll-behavior-x:contain}
  .tab{flex:0 0 auto;min-height:42px;scroll-snap-align:start}
  .tab span{white-space:nowrap}
  .card{padding:16px}
  .f2b-status{flex-wrap:wrap;gap:12px}
  .port-item{align-items:flex-start;flex-direction:column}
  .audit-controls{flex-wrap:wrap}
}
</style>
