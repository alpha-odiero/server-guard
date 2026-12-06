import type { AuditReport } from '@/types/reports'

export const sampleReports: AuditReport[] = [
  {
    id: 'RPT-2026-12-06-001', title: 'Scheduled Scan - sg-demo-ubuntu-01', host: 'sg-demo-ubuntu-01', hostname: 'sg-demo-ubuntu-01',
    createdAt: '2026-12-06T14:32:00Z', timestamp: '2026-12-06T14:32:00Z', duration: '42s', score: 72, grade: 'C', status: 'warning', riskLevel: 'Moderate',
    summary: { total: 28, passed: 18, failed: 3, warnings: 7, critical: 1, high: 2, medium: 4, low: 3 },
    findings: [
      { id:'SSH-001', title:'SSH root login enabled', category:'ssh', severity:'critical', status:'fail', description:'Root login is permitted.', remediation:'Set PermitRootLogin no and reload sshd.', evidence:'PermitRootLogin yes' },
      { id:'SSH-002', title:'Password authentication enabled', category:'ssh', severity:'high', status:'fail', description:'Password SSH auth is enabled.', remediation:'Use SSH keys and disable PasswordAuthentication.', evidence:'PasswordAuthentication yes' },
      { id:'F2B-001', title:'Fail2ban inactive', category:'fail2ban', severity:'high', status:'fail', description:'Fail2ban service is not active.', remediation:'Install/enable Fail2ban and configure sshd jail.', evidence:'inactive' },
      { id:'UPD-001', title:'Pending updates', category:'updates', severity:'medium', status:'warning', description:'Upgradeable packages detected.', remediation:'Apply security updates during maintenance window.', evidence:'12 packages upgradable' },
      { id:'FW-001', title:'Firewall active', category:'firewall', severity:'info', status:'pass', description:'UFW is active.', remediation:'Review rules periodically.', evidence:'Status: active' },
    ],
    recommendations: ['Disable SSH root login', 'Use SSH key authentication', 'Enable Fail2ban']
  },
  {
    id: 'RPT-2026-12-01-001', title: 'Baseline Scan - sg-demo-ubuntu-01', host: 'sg-demo-ubuntu-01', hostname: 'sg-demo-ubuntu-01',
    createdAt: '2026-12-01T09:15:00Z', timestamp: '2026-12-01T09:15:00Z', duration: '39s', score: 68, grade: 'D', status: 'critical', riskLevel: 'Elevated',
    summary: { total: 28, passed: 16, failed: 4, warnings: 8, critical: 1, high: 3, medium: 4, low: 4 },
    findings: [
      { id:'SSH-001', title:'SSH root login enabled', category:'ssh', severity:'critical', status:'fail', description:'Root login is permitted.', remediation:'Set PermitRootLogin no.', evidence:'PermitRootLogin yes' },
      { id:'FW-002', title:'UFW inactive', category:'firewall', severity:'high', status:'fail', description:'Firewall was inactive.', remediation:'Allow SSH then enable UFW.', evidence:'Status: inactive' },
      { id:'SSH-002', title:'Password authentication enabled', category:'ssh', severity:'high', status:'fail', description:'Password auth enabled.', remediation:'Switch to SSH keys.', evidence:'PasswordAuthentication yes' },
      { id:'F2B-001', title:'Fail2ban not installed', category:'fail2ban', severity:'medium', status:'warning', description:'Fail2ban missing.', remediation:'Install fail2ban.', evidence:'not found' },
      { id:'ACCT-001', title:'Only root has UID 0', category:'accounts', severity:'info', status:'pass', description:'No extra UID 0 accounts.', remediation:'No action.', evidence:'root' },
    ],
    recommendations: ['Enable UFW safely', 'Harden SSH', 'Install Fail2ban']
  }
]
