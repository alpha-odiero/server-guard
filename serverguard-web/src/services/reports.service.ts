import type { AuditReport } from '@/types/reports'
import { sampleReports } from '@/data/reports'

export async function listReports(): Promise<AuditReport[]> {
  // Demo/local source. Replace with API call when backend is added.
  return structuredClone(sampleReports)
}

export function exportReportJson(report: AuditReport): string {
  return JSON.stringify(report, null, 2)
}
