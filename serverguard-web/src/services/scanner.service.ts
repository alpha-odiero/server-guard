import type { ScanOptions, ScanProgress, ScanResult, SecurityCheck } from "@/types/security"
import { securityChecks } from "@/data/securityChecks"

function outcomeFor(check: SecurityCheck): { status: 'pass'|'fail'|'warning'; evidence: string } {
  // deterministic demo outcomes by check id for stable UI
  const fail = new Set(['CHK-04','CHK-05','CHK-10'])
  const warn = new Set(['CHK-08','CHK-11','CHK-12','CHK-13'])
  if (fail.has(check.id)) return { status: 'fail', evidence: check.insecureExample }
  if (warn.has(check.id)) return { status: 'warning', evidence: `Review needed: ${check.insecureExample}` }
  return { status: 'pass', evidence: check.secureExample }
}

// Browser-only scan simulation. No real commands are executed.
export async function runScanSimulation(
  options: ScanOptions,
  onProgress: (p: ScanProgress) => void,
): Promise<ScanResult> {
  const selected = securityChecks.filter((c) => options.modules.includes(c.categoryLabel))
  const total = selected.length
  const findings: SecurityCheck[] = []
  for (let i = 0; i < selected.length; i++) {
    const check = selected[i]
    onProgress({ current: i + 1, total, module: check.categoryLabel, checkTitle: check.name })
    await new Promise((r) => setTimeout(r, options.safeMode ? 120 : 60))
    const o = outcomeFor(check)
    findings.push({ ...check, status: o.status, evidence: o.evidence, lastRun: new Date().toISOString() })
  }
  const summary = {
    passed: findings.filter((f) => f.status === 'pass').length,
    failed: findings.filter((f) => f.status === 'fail').length,
    warnings: findings.filter((f) => f.status === 'warning').length,
  }
  const score = Math.max(0, Math.min(100, Math.round(100 - summary.failed * 8 - summary.warnings * 3)))
  const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F'
  const riskLevel = score >= 85 ? 'Low' : score >= 70 ? 'Moderate' : score >= 50 ? 'Elevated' : 'High'
  return {
    id: 'SIM-' + Date.now(),
    timestamp: new Date().toISOString(),
    target: { hostname: options.target || 'demo-server', environment: 'Demo (simulated)' },
    score, grade, riskLevel, findings, summary,
  }
}

export function defaultScanOptions(): ScanOptions {
  return { target: 'demo-server', modules: [...new Set(securityChecks.map((c) => c.categoryLabel))], safeMode: true }
}
