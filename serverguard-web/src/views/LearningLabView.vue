<script setup lang="ts">
import { ref, computed } from 'vue'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'

const mode = ref<'permissions'|'ssh'|'ports'>('permissions')
const perm = ref({ owner: ['r','w'], group: ['r'], other: [] as string[] })
const permBits = computed(() => {
  const bit = (arr:string[]) => (arr.includes('r')?4:0) + (arr.includes('w')?2:0) + (arr.includes('x')?1:0)
  return `${bit(perm.value.owner)}${bit(perm.value.group)}${bit(perm.value.other)}`
})
const permRisk = computed(() => {
  if (perm.value.other.includes('w')) return {label:'High risk', variant:'danger' as const, msg:'World-writable files are dangerous.'}
  if (perm.value.other.includes('r') && perm.value.group.includes('w')) return {label:'Review', variant:'warning' as const, msg:'Group-writable and world-readable; confirm intent.'}
  if (permBits.value === '600' || permBits.value === '700') return {label:'Good', variant:'success' as const, msg:'Restrictive permissions suitable for secrets/private files.'}
  return {label:'OK', variant:'info' as const, msg:'Looks reasonable; verify against least privilege.'}
})
function toggle(role:'owner'|'group'|'other', bit:string) {
  const arr = perm.value[role]
  const i = arr.indexOf(bit); if (i>=0) arr.splice(i,1); else arr.push(bit)
}

const ssh = ref({ permitRootLogin: true, passwordAuth: true, maxAuthTries: 6 })
const sshScore = computed(() => {
  let s = 100; if (ssh.value.permitRootLogin) s -= 30; if (ssh.value.passwordAuth) s -= 25; if (ssh.value.maxAuthTries > 4) s -= 10; return Math.max(0,s)
})

const ports = ref([{port:22, service:'ssh', exposed:true},{port:80,service:'http',exposed:true},{port:5432,service:'postgres',exposed:true}])
const exposedCount = computed(() => ports.value.filter(p=>p.exposed).length)
</script>
<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h1>Learning Lab</h1><p class="muted">
          Interactive, browser-only simulations. No real system changes.
        </p>
      </div><BaseBadge variant="info">
        Safe simulation
      </BaseBadge>
    </div>
    <div class="tabs">
      <button
        :class="['tab',{active:mode==='permissions'}]"
        @click="mode='permissions'"
      >
        Permissions
      </button>
      <button
        :class="['tab',{active:mode==='ssh'}]"
        @click="mode='ssh'"
      >
        SSH Config
      </button>
      <button
        :class="['tab',{active:mode==='ports'}]"
        @click="mode='ports'"
      >
        Port Exposure
      </button>
    </div>

    <BaseCard v-if="mode==='permissions'">
      <template #header>
        <h3>File Permission Simulator</h3>
      </template>
      <p class="muted">
        Toggle permission bits to see the numeric mode and risk.
      </p>
      <div class="perm-grid">
        <div
          v-for="role in (['owner','group','other'] as const)"
          :key="role"
          class="perm-col"
        >
          <h4>{{ role }}</h4>
          <label
            v-for="bit in ['r','w','x']"
            :key="bit"
            class="check"
          ><input
            type="checkbox"
            :checked="perm[role].includes(bit)"
            @change="toggle(role,bit)"
          > {{ bit }}</label>
        </div>
        <div class="perm-result">
          <div class="mode">
            chmod {{ permBits }}
          </div>
          <BaseBadge :variant="permRisk.variant">
            {{ permRisk.label }}
          </BaseBadge>
          <p class="muted">
            {{ permRisk.msg }}
          </p>
          <p class="small muted">
            Example: private key should be <code>600</code>, <code>~/.ssh</code> should be <code>700</code>.
          </p>
        </div>
      </div>
    </BaseCard>

    <BaseCard v-if="mode==='ssh'">
      <template #header>
        <h3>SSH Hardening Simulator</h3>
      </template>
      <div class="form">
        <label class="check"><input
          v-model="ssh.permitRootLogin"
          type="checkbox"
        > PermitRootLogin (disable for hardening)</label>
        <label class="check"><input
          v-model="ssh.passwordAuth"
          type="checkbox"
        > PasswordAuthentication (prefer keys)</label>
        <label class="field"><span>MaxAuthTries: {{ ssh.maxAuthTries }}</span><input
          v-model.number="ssh.maxAuthTries"
          type="range"
          min="1"
          max="10"
        ></label>
      </div>
      <div class="result-box">
        <div class="mode">
          Simulated SSH score: {{ sshScore }}/100
        </div>
        <p
          v-if="sshScore>=85"
          class="muted"
        >
          Good baseline. Validate with <code>sshd -t</code> before reload on a real server.
        </p>
        <p
          v-else
          class="muted"
        >
          Harden risky settings: disable root login, use SSH keys, and reduce auth tries.
        </p>
      </div>
    </BaseCard>

    <BaseCard v-if="mode==='ports'">
      <template #header>
        <h3>Port Exposure Simulator</h3>
      </template>
      <p class="muted">
        Toggle exposure to see how attack surface changes.
      </p>
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Port</th><th>Service</th><th>Exposed</th></tr></thead>
          <tbody>
            <tr
              v-for="p in ports"
              :key="p.port"
            >
              <td>{{ p.port }}</td><td>{{ p.service }}</td>
              <td>
                <label class="check"><input
                  v-model="p.exposed"
                  type="checkbox"
                > {{ p.exposed ? 'public' : 'internal/closed' }}</label>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="result-box">
        <div class="mode">
          Exposed services: {{ exposedCount }}
        </div><p class="muted">
          Expose only what is required. Put databases behind private networks/firewall rules.
        </p>
      </div>
    </BaseCard>
  </div>
</template>
<style scoped>
.page-head{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.page-head h1{margin:0 0 4px}
.tabs{display:flex;gap:8px;flex-wrap:wrap}
.tab{padding:9px 14px;border:1px solid var(--border);background:#fff;border-radius:8px;cursor:pointer;font-weight:600;color:var(--muted)}
.tab.active{background:#eff6ff;color:var(--primary);border-color:#bfdbfe}
.perm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:12px}
.perm-col{background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:12px}
.perm-col h4{text-transform:capitalize;margin:0 0 8px}
.check{display:flex;gap:8px;align-items:center;margin:8px 0}
.perm-result{padding:12px}
.mode{font-size:1.2rem;font-weight:800;margin-bottom:8px}
.small{font-size:.85rem}
.form{max-width:520px}
.field{display:flex;flex-direction:column;gap:8px;margin:12px 0}
.result-box{margin-top:16px;padding:14px;background:#f8fafc;border:1px solid var(--border);border-radius:10px}
.table{width:100%;border-collapse:collapse}.table th,.table td{padding:10px 8px;border-bottom:1px solid var(--border);text-align:left}
@media (max-width:900px){.perm-grid{grid-template-columns:1fr 1fr}}
@media (max-width:640px){.perm-grid{grid-template-columns:1fr}}
</style>
