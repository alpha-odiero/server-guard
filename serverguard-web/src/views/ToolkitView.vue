<script setup lang="ts">
import { RouterLink } from 'vue-router'
import TerminalSimulator from '@/components/terminal/TerminalSimulator.vue'
</script>

<template>
  <div class="toolkit-page">
    <header class="page-head">
      <p class="eyebrow">
        ServerGuard Python toolkit
      </p>
      <h1>Audit authorized Linux systems safely</h1>
      <p>ServerGuard is a read-oriented command-line toolkit for inspecting Linux account, SSH, firewall, port, package, permission, and service security posture.</p>
    </header>

    <section class="grid">
      <article class="card">
        <h2>What it does</h2>
        <ul>
          <li>Audits common Linux security configuration areas.</li>
          <li>Reports findings with severity and remediation guidance.</li>
          <li>Generates JSON reports for repeatable review.</li>
          <li>Keeps browser demonstrations entirely separate from real servers.</li>
        </ul>
      </article>
      <article class="card">
        <h2>What it does not do</h2>
        <ul>
          <li>This website does not scan or change the visitor's system.</li>
          <li>An audit never grants permission to test a system you do not own or administer.</li>
          <li>The toolkit requires users to review recommendations before approved remediation.</li>
        </ul>
      </article>
    </section>

    <section class="card">
      <h2>Installation</h2>
      <TerminalSimulator
        command="python -m venv .venv"
        output="[Simulated] Virtual environment created in .venv/"
        explanation="Create an isolated Python environment before installing project dependencies."
      />
      <TerminalSimulator
        command="pip install -e ."
        output="[Simulated] ServerGuard package installed in editable mode."
        explanation="Install the local project package and its declared dependencies."
      />
    </section>

    <section class="card">
      <h2>CLI usage</h2>
      <p>Run only on systems you are authorized to inspect. Commands and supported options should match the checked-out project implementation.</p>
      <TerminalSimulator
        command="python serverguard.py scan"
        output="[Simulated] Audit completed. Findings and remediation guidance are printed for review."
        explanation="The first scan performs read-only security checks and produces an evidence-based report."
        caution="Some environments do not grant access to protected log or configuration files. Missing evidence should be reported as unknown rather than assumed safe."
      />
      <TerminalSimulator
        command="python serverguard.py scan --json"
        output="[Simulated] Report written in JSON format."
        explanation="Use the JSON report only when the actual CLI implementation supports this option."
      />
    </section>

    <section class="card">
      <h2>Audit, recommendation, and remediation</h2>
      <div class="grid">
        <div><h3>Security audit</h3><p>Collect and inspect configuration evidence without changing the system.</p></div>
        <div><h3>Recommendations</h3><p>Explain a finding, its risk, and a suitable corrective action.</p></div>
        <div><h3>Approved hardening</h3><p>Apply changes only with authorization, backups, validation, and a recovery plan.</p></div>
      </div>
    </section>

    <RouterLink
      class="btn"
      to="/learn/16-serverguard-applied-project/introduction-to-serverguard"
    >Open toolkit lessons</RouterLink>
  </div>
</template>

<style scoped>
.toolkit-page{max-width:980px;margin:0 auto;display:flex;flex-direction:column;gap:18px}
.page-head h1{font-family:var(--font-heading);font-size:clamp(1.8rem,3.5vw,2.8rem);margin:0 0 10px}
.page-head>p:last-child{color:var(--text-muted);line-height:1.8;max-width:760px}
.eyebrow{color:var(--primary);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;margin:0 0 10px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:20px}
.card h2,.card h3{margin:0 0 10px}.card p,.card li{color:var(--text-muted);line-height:1.75}
.card ul{margin:0;padding-left:20px}.card :deep(.term){margin-top:12px}
.btn{align-self:flex-start;background:#00BCEB;color:#062B35;text-decoration:none;padding:11px 16px;border-radius:4px;font-weight:700}
@media(max-width:700px){.grid{grid-template-columns:1fr}}
</style>
