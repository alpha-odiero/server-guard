<template>
  <div class="about-page">
    <header>
      <p class="eyebrow">
        About
      </p><h1>ServerGuard</h1><p>ServerGuard is an educational platform for learning Linux security, server hardening, monitoring, auditing, and defensive intrusion protection.</p>
    </header>
    <section class="grid">
      <article class="card">
        <h2>Our purpose</h2><p>Help beginners progress from Linux fundamentals to responsible, evidence-based security work through clear explanations and safe simulations.</p>
      </article>
      <article class="card">
        <h2>Safety model</h2><p>The web platform never executes shell commands and never changes a real server. The separate Python toolkit may inspect or remediate only systems authorized by the operator.</p>
      </article>
      <article class="card">
        <h2>Learning environments</h2><p>Use an isolated lab VM or WSL environment for practice. Production VPS work requires backups, maintenance windows, and a tested recovery path.</p>
      </article>
    </section>
  </div>
</template>

<style scoped>
.about-page{max-width:980px;margin:0 auto;display:flex;flex-direction:column;gap:22px}.eyebrow{color:var(--primary);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;margin:0 0 10px}
header h1{margin:0 0 8px;font-family:var(--font-heading)}header p:last-child{color:var(--text-muted);line-height:1.8;max-width:760px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:18px}.card h2{margin:0 0 8px;font-size:16px}.card p{margin:0;color:var(--text-muted);line-height:1.75}
@media(max-width:800px){.grid{grid-template-columns:1fr}}
</style>
