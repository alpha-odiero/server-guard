import type { SecurityFinding } from './security';

export interface AuditReport {
  id: string;
  title: string;
  host: string;
  hostname?: string;
  createdAt: string;
  timestamp?: string;
  duration: string;
  score: number;
  grade: string;
  status: 'completed' | 'warning' | 'critical';
  riskLevel?: string;
  summary: { total: number; passed: number; failed: number; warnings: number; critical: number; high: number; medium: number; low: number; };
  findings: SecurityFinding[];
  recommendations: string[];
}
