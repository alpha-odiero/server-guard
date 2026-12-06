import type { Severity, FindingStatus } from '@/types/security'
export function formatDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleString(undefined, { year:'numeric', month:'short', day:'2-digit', hour:'2-digit', minute:'2-digit' })
}
export function formatShortDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString(undefined, { year:'numeric', month:'short', day:'2-digit' })
}
export function severityLabel(s: Severity): string { return s.charAt(0).toUpperCase() + s.slice(1) }
export function statusLabel(s: FindingStatus): string {
  const map: Record<FindingStatus,string> = { fail:'Fail', pass:'Pass', warning:'Warning', unknown:'Unknown' }
  return map[s]
}
export function scoreGrade(score: number): string {
  if (score >= 90) return 'A'
  if (score >= 80) return 'B'
  if (score >= 70) return 'C'
  if (score >= 60) return 'D'
  return 'F'
}
export function scoreColor(score: number): string {
  if (score >= 80) return 'var(--success)'
  if (score >= 60) return 'var(--warning)'
  return 'var(--danger)'
}
export function clamp(n: number, min: number, max: number) { return Math.min(max, Math.max(min, n)) }
export function formatBytes(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  let v = bytes
  let i = 0
  while (v >= 1024 && i < units.length - 1) { v /= 1024; i++ }
  return (v % 1 === 0 ? String(v) : v.toFixed(1)) + ' ' + units[i]
}
export function formatPercent(v: number): string { return Math.round(v) + '%' }
