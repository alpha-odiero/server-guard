import type { MonitoringPoint } from '@/types/security'

export interface DashboardMetrics { score:number; grade:string; riskLevel:string; totalChecks:number; passedChecks:number; failedChecks:number; warnings:number; lastAudit:string }
export interface RecentFinding { id:string; title:string; severity:'critical'|'high'|'medium'|'low'|'info'; status:'pass'|'fail'|'warning'; module:string; host:string; time:string }
export interface TrendPoint { date:string; score:number }

export const dashboardMetrics: DashboardMetrics = {
  score: 72, grade: 'C', riskLevel: 'Moderate', totalChecks: 28, passedChecks: 18, failedChecks: 3, warnings: 7, lastAudit: '2026-12-06T14:32:00Z'
}
export const recentFindings: RecentFinding[] = [
  { id:'F-001', title:'SSH root login is enabled', severity:'critical', status:'fail', module:'SSH', host:'sg-demo-ubuntu-01', time:'2026-12-06T14:32:00Z' },
  { id:'F-002', title:'Password authentication enabled', severity:'high', status:'fail', module:'SSH', host:'sg-demo-ubuntu-01', time:'2026-12-06T14:32:00Z' },
  { id:'F-003', title:'Fail2ban service inactive', severity:'high', status:'fail', module:'Fail2ban', host:'sg-demo-ubuntu-01', time:'2026-12-06T14:32:00Z' },
  { id:'F-004', title:'Pending security updates', severity:'medium', status:'warning', module:'Updates', host:'sg-demo-ubuntu-01', time:'2026-12-06T14:32:00Z' },
  { id:'F-005', title:'Unexpected listening port 8080', severity:'medium', status:'warning', module:'Ports', host:'sg-demo-ubuntu-01', time:'2026-12-06T14:31:00Z' },
]
export const scoreTrend: TrendPoint[] = [
  { date:'2026-11-20', score: 58 }, { date:'2026-11-24', score: 61 }, { date:'2026-11-28', score: 65 }, { date:'2026-12-01', score: 68 }, { date:'2026-12-04', score: 70 }, { date:'2026-12-06', score: 72 },
]
export const cpuSeries = [ {label:'10:00',value:18},{label:'10:10',value:22},{label:'10:20',value:35},{label:'10:30',value:28},{label:'10:40',value:41},{label:'10:50',value:33},{label:'11:00',value:25},{label:'11:10',value:52},{label:'11:20',value:39},{label:'11:30',value:31},{label:'11:40',value:27},{label:'11:50',value:24} ]
export const memorySeries = [ {label:'10:00',value:2.1},{label:'10:20',value:2.4},{label:'10:40',value:2.8},{label:'11:00',value:2.6},{label:'11:20',value:3.0},{label:'11:40',value:2.7} ]
export const networkSeries = [ {label:'10:00',inbound:1.2,outbound:0.8},{label:'10:20',inbound:3.4,outbound:2.2},{label:'10:40',inbound:4.8,outbound:2.9},{label:'11:00',inbound:1.9,outbound:1.2},{label:'11:20',inbound:3.5,outbound:2.4},{label:'11:40',inbound:2.0,outbound:1.3} ]
export const demoMonitoring: MonitoringPoint[] = cpuSeries.map((p,i)=>({ time:p.label, cpu:p.value, memory:[42,44,47,46,52,50,48,58,55,53,51,49][i], disk:62, networkIn:networkSeries[Math.floor(i/2)]?.inbound||1, networkOut:networkSeries[Math.floor(i/2)]?.outbound||1 }))
