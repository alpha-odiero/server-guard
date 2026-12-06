export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';
export type FindingStatus = 'fail' | 'pass' | 'warning' | 'unknown';
export type CheckCategory = 'system' | 'accounts' | 'ssh' | 'firewall' | 'ports' | 'services' | 'fail2ban' | 'updates' | 'permissions' | 'intrusion' | 'monitoring';

export interface SecurityFinding {
  id: string;
  title: string;
  category: CheckCategory;
  severity: Severity;
  status: FindingStatus;
  description: string;
  evidence: string;
  remediation: string;
  command?: string;
  documentationSlug?: string;
}

export interface SecurityCheck {
  id: string;
  name: string;
  category: CheckCategory;
  categoryLabel: string;
  description: string;
  whatItExamines: string;
  whyItMatters: string;
  riskLevel: Severity;
  secureExample: string;
  insecureExample: string;
  remediation: string;
  command: string;
  documentationSlug: string;
  // optional fields used by scan simulation UI
  status?: FindingStatus;
  evidence?: string;
  lastRun?: string;
}

export interface ScanOptions {
  target: string;
  modules: string[];
  safeMode: boolean;
}
export interface ScanProgress {
  current: number;
  total: number;
  module: string;
  checkTitle: string;
}
export interface ScanResult {
  id: string;
  timestamp: string;
  target: { hostname: string; environment: string };
  score: number;
  grade: string;
  riskLevel: string;
  findings: SecurityCheck[];
  summary: { passed: number; failed: number; warnings: number };
}

export interface SystemInfo {
  hostname: string; os: string; kernel: string; uptime: string; ipAddress: string; publicIp: string; lastScan: string;
}
export interface DashboardStats {
  securityScore: number; critical: number; high: number; medium: number; low: number; passed: number; total: number;
  openPorts: number; sshStatus: 'secure' | 'warning' | 'critical'; firewallStatus: 'active' | 'inactive' | 'unknown';
  fail2banStatus: 'active' | 'inactive' | 'not-installed'; updatesStatus: 'up-to-date' | 'pending' | 'unknown';
}
export interface MonitoringPoint { time: string; cpu: number; memory: number; disk: number; networkIn: number; networkOut: number; }
export interface ServiceStatus { name: string; status: 'running' | 'stopped' | 'failed'; port?: number; description: string; }
export interface AuthEvent { time: string; user: string; source: string; event: 'success' | 'failed' | 'blocked'; message: string; }
