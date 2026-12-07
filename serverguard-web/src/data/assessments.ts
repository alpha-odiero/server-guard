import type { Assessment, QuizQuestion } from '@/types/academy'

const q = (id: string, question: string, options: string[], answer: number, explanation: string): QuizQuestion => ({ id, question, options, answer, explanation })

export const assessments: Assessment[] = [
  {
    id: 'assessment-01',
    moduleSlug: '01-linux-foundations',
    title: 'Linux Foundations assessment',
    description: 'Check your understanding of Linux structure, the filesystem, terminal basics, and package management.',
    passingScore: 80,
    questions: [
      q('01-1', 'What is the Linux kernel responsible for?', ['Managing processes, memory, devices, and networking', 'Rendering the desktop wallpaper', 'Only storing user files', 'Serving web pages by default'], 0, 'The kernel is the core of the operating system and manages hardware and core system resources.'),
      q('01-2', 'Which directory traditionally holds system configuration?', ['/home', '/etc', '/var/log', '/tmp'], 1, '/etc contains host-specific configuration. Logs live under /var/log and user home directories under /home.'),
      q('01-3', 'What is the safest first step before changing a Linux server?', ['Reboot immediately', 'Record a baseline of relevant configuration and state', 'Delete old logs', 'Disable the firewall'], 1, 'A baseline provides evidence for comparison and rollback planning.'),
    ],
  },
  {
    id: 'assessment-02',
    moduleSlug: '02-advanced-command-line',
    title: 'Advanced Command Line assessment',
    description: 'Test pipes, redirection, text processing, scripting, and scheduled tasks.',
    passingScore: 80,
    questions: [
      q('02-1', 'What does the pipe operator | do?', ['Appends output to a file', 'Sends standard output of one command to standard input of another', 'Runs a command as root', 'Redirects errors only'], 1, 'A pipe connects the stdout of the left command to the stdin of the right command.'),
      q('02-2', 'Which command is designed for searching structured text line by line?', ['grep', 'chmod', 'mount', 'systemctl'], 0, 'grep searches text using patterns.'),
      q('02-3', 'Why validate a Bash script with ShellCheck?', ['It applies the script automatically', 'It finds quoting, syntax, and portability issues before execution', 'It grants sudo access', 'It encrypts the script'], 1, 'ShellCheck is a static analysis tool that catches common Bash mistakes.'),
    ],
  },
  {
    id: 'assessment-03',
    moduleSlug: '03-users-and-permissions',
    title: 'Users and Permissions assessment',
    description: 'Assess ownership, permissions, umask, ACLs, sudo policy, and PAM concepts.',
    passingScore: 80,
    questions: [
      q('03-1', 'What does permission mode 640 mean?', ['Owner read/write, group read, others none', 'Owner read, group write, others execute', 'Everyone read/write', 'Only root access'], 0, '6 is read/write for the owner, 4 is read for the group, and 0 is no access for others.'),
      q('03-2', 'What is the safest way to edit sudo policy?', ['Edit /etc/sudoers directly with any editor', 'Use visudo to validate syntax', 'Rewrite it from memory', 'Set it world-writable'], 1, 'visudo checks syntax and reduces the risk of locking out administrative access.'),
      q('03-3', 'What does an ACL add beyond standard permissions?', ['More granular access for specific users or groups', 'Automatic antivirus', 'Network routing', 'Kernel updates'], 0, 'ACLs allow permissions for named users and groups in addition to owner, group, and other.'),
    ],
  },
  {
    id: 'assessment-04',
    moduleSlug: '04-processes-and-services',
    title: 'Processes and Services assessment',
    description: 'Check your knowledge of process inspection, signals, systemd units, and resource scheduling.',
    passingScore: 80,
    questions: [
      q('04-1', 'What does a PID identify?', ['A network port', 'A running process', 'A user group', 'A filesystem'], 1, 'The process ID uniquely identifies a running process.'),
      q('04-2', 'Which systemctl action makes a service start at boot?', ['systemctl enable', 'systemctl mask', 'systemctl status', 'systemctl kill'], 0, 'enable creates the boot-time symlinks. start only starts the service now.'),
      q('04-3', 'Why prefer SIGTERM before SIGKILL?', ['SIGTERM allows graceful shutdown and cleanup', 'SIGKILL is always safer', 'SIGTERM is only for kernels', 'SIGKILL preserves data better'], 0, 'SIGTERM lets the process shut down cleanly. SIGKILL cannot be caught and may cause data loss.'),
    ],
  },
  {
    id: 'assessment-05',
    moduleSlug: '05-linux-networking',
    title: 'Linux Networking assessment',
    description: 'Test addressing, routing, sockets, DNS, and packet analysis fundamentals.',
    passingScore: 80,
    questions: [
      q('05-1', 'What does 127.0.0.1 represent?', ['The default gateway', 'The local loopback address', 'A public DNS server', 'An IPv6 broadcast'], 1, '127.0.0.1 is the IPv4 loopback address for the local host.'),
      q('05-2', 'Which command shows listening TCP and UDP sockets?', ['ss -tuln', 'ls -lah', 'df -h', 'journalctl -xe'], 0, 'ss -tuln lists TCP and UDP listening sockets with numeric addresses.'),
      q('05-3', 'Why is a listening socket not automatically a vulnerability?', ['The service may be required and firewalled to trusted sources', 'All listening sockets are harmless', 'Only UDP ports matter', 'Firewalls do not affect sockets'], 0, 'Exposure depends on service purpose, bind address, firewall scope, and authentication.'),
    ],
  },
  {
    id: 'assessment-06',
    moduleSlug: '06-server-administration',
    title: 'Linux Server Administration assessment',
    description: 'Assess storage, filesystems, packages, updates, backups, boot, and maintenance.',
    passingScore: 80,
    questions: [
      q('06-1', 'What is the purpose of /etc/fstab?', ['Define filesystems to mount at boot', 'Store user passwords', 'Configure DNS only', 'List running processes'], 0, 'fstab declares mount points, filesystems, options, and boot-time behavior.'),
      q('06-2', 'Why review pending upgrades before applying them?', ['To understand risk, dependencies, and reboot requirements', 'To avoid using sudo', 'Because updates never need reboots', 'To delete logs first'], 0, 'Reviewing updates supports change planning and rollback.'),
      q('06-3', 'What must be tested for a backup to be useful?', ['Restore procedures', 'Only backup creation speed', 'The wallpaper', 'The number of files'], 0, 'An untested backup is an assumption. Restore testing verifies recoverability.'),
    ],
  },
  {
    id: 'assessment-07',
    moduleSlug: '07-security-fundamentals',
    title: 'Linux Security Fundamentals assessment',
    description: 'Test core security principles, threat modeling, least privilege, and defense in depth.',
    passingScore: 80,
    questions: [
      q('07-1', 'What does the CIA triad stand for?', ['Confidentiality, Integrity, Availability', 'Control, Isolation, Auditing', 'Cryptography, Identity, Access', 'Compliance, Inspection, Authorization'], 0, 'Confidentiality, integrity, and availability are foundational security goals.'),
      q('07-2', 'What is least privilege?', ['Granting only the access required for a task', 'Giving every user sudo', 'Disabling all logging', 'Trusting the internal network'], 0, 'Least privilege limits access to the minimum necessary.'),
      q('07-3', 'What is attack surface reduction?', ['Removing or restricting unnecessary exposure', 'Adding more open ports', 'Disabling monitoring', 'Sharing root credentials'], 0, 'Fewer exposed services and permissions reduce opportunities for attack.'),
    ],
  },
  {
    id: 'assessment-08',
    moduleSlug: '08-ssh-security',
    title: 'SSH Security assessment',
    description: 'Assess key authentication, sshd configuration, access restriction, Fail2ban, and safe change practice.',
    passingScore: 80,
    questions: [
      q('08-1', 'Which file holds a user’s authorized public keys?', ['~/.ssh/authorized_keys', '/etc/passwd', '/var/log/auth.log', '/etc/hosts'], 0, 'authorized_keys lists public keys allowed to authenticate as that user.'),
      q('08-2', 'What should you do before disabling password authentication?', ['Prove key-based login works in a new session', 'Delete all keys', 'Restart the server without testing', 'Close all sessions'], 0, 'Verify key access and keep a recovery path before disabling passwords.'),
      q('08-3', 'What does Fail2ban primarily do?', ['Monitors logs and temporarily bans abusive sources', 'Encrypts disks', 'Patches the kernel', 'Manages DNS'], 0, 'Fail2ban reacts to repeated failures by applying temporary bans.'),
    ],
  },
  {
    id: 'assessment-09',
    moduleSlug: '09-firewall-network-defence',
    title: 'Firewall and Network Defence assessment',
    description: 'Test default-deny design, rule ordering, nftables, segmentation, and VPN concepts.',
    passingScore: 80,
    questions: [
      q('09-1', 'Why allow administrative SSH before enabling default-deny inbound?', ['To avoid locking yourself out', 'To make the firewall faster', 'To disable logging', 'To expose all ports'], 0, 'Rule order and access preservation are critical when applying remote firewall changes.'),
      q('09-2', 'What is network segmentation?', ['Dividing networks to limit lateral movement', 'Opening all ports', 'Disabling encryption', 'Using one flat network'], 0, 'Segmentation isolates systems and limits how far an attacker can move.'),
      q('09-3', 'What is a key benefit of WireGuard in a lab?', ['Encrypted tunnels with relatively simple configuration', 'Replacing all authentication', 'Disabling firewalls', 'Automatic malware removal'], 0, 'WireGuard provides modern encrypted VPN tunnels.'),
    ],
  },
  {
    id: 'assessment-10',
    moduleSlug: '10-server-hardening',
    title: 'Linux Server Hardening assessment',
    description: 'Assess baselines, service minimization, kernel settings, AppArmor/SELinux, and verification.',
    passingScore: 80,
    questions: [
      q('10-1', 'What is the first step in hardening a server?', ['Establish a baseline and understand required services', 'Disable logging', 'Open all ports', 'Remove all users'], 0, 'You need evidence and a clear service requirement before changing configuration.'),
      q('10-2', 'What does AppArmor do?', ['Confines applications with security profiles', 'Manages DNS records', 'Replaces the kernel', 'Creates backups'], 0, 'AppArmor is a mandatory access control system that restricts program behavior.'),
      q('10-3', 'What is a CIS Benchmark?', ['A secure configuration baseline', 'A Linux distribution', 'A firewall vendor', 'A package manager'], 0, 'CIS Benchmarks are consensus secure-configuration baselines.'),
    ],
  },
  {
    id: 'assessment-11',
    moduleSlug: '11-security-auditing-monitoring',
    title: 'Security Auditing and Monitoring assessment',
    description: 'Test logging, journald, auditd, file integrity, Lynis, OpenSCAP, and alert design.',
    passingScore: 80,
    questions: [
      q('11-1', 'Which command queries the systemd journal?', ['journalctl', 'chmod', 'mount', 'ss'], 0, 'journalctl reads logs collected by journald.'),
      q('11-2', 'What does AIDE detect?', ['Unauthorized file integrity changes', 'Open network ports', 'Kernel versions', 'DNS records'], 0, 'AIDE compares filesystem state against a known baseline.'),
      q('11-3', 'Why tune alerts?', ['To reduce noise and focus response on meaningful events', 'To hide incidents', 'To disable logging', 'To increase storage usage'], 0, 'Alert tuning improves signal quality and operational response.'),
    ],
  },
  {
    id: 'assessment-12',
    moduleSlug: '12-vulnerability-assessment',
    title: 'Vulnerability Assessment assessment',
    description: 'Assess scoping, authorized scanning, risk, evidence, remediation, and verification.',
    passingScore: 80,
    questions: [
      q('12-1', 'What is required before scanning a host?', ['Explicit authorization and a defined scope', 'A public IP address', 'Root access on the scanner only', 'No documentation'], 0, 'Authorization and scope are non-negotiable for any assessment.'),
      q('12-2', 'What does a vulnerability scanner finding represent?', ['A signal requiring validation, not automatically a confirmed exploit', 'Proof the host is compromised', 'A completed remediation', 'A guarantee of safety'], 0, 'Findings require validation against the actual system and context.'),
      q('12-3', 'What should follow remediation?', ['Verification with evidence', 'Deleting the report', 'Disabling monitoring', 'Ignoring the finding'], 0, 'Verification confirms the fix worked and did not introduce new risk.'),
    ],
  },
  {
    id: 'assessment-13',
    moduleSlug: '13-incident-response-forensics',
    title: 'Incident Response and Forensics assessment',
    description: 'Test evidence preservation, containment, timeline analysis, and recovery.',
    passingScore: 80,
    questions: [
      q('13-1', 'What evidence should be collected first?', ['Volatile evidence such as memory, processes, and network connections', 'Only old backups', 'Only the wallpaper', 'Nothing until a reboot'], 0, 'Volatile data disappears on reboot or shutdown and should be captured first.'),
      q('13-2', 'Why record chain of custody?', ['To show who handled evidence and preserve trust in the investigation', 'To speed up reboots', 'To disable logging', 'To avoid documentation'], 0, 'Chain of custody documents evidence handling and integrity.'),
      q('13-3', 'What is containment?', ['Limiting the spread and impact of an incident', 'Deleting all logs', 'Ignoring the alert', 'Restoring immediately without evidence'], 0, 'Containment prevents further damage while response continues.'),
    ],
  },
  {
    id: 'assessment-14',
    moduleSlug: '14-devsecops-container-security',
    title: 'DevSecOps and Container Security assessment',
    description: 'Test secure pipelines, image hygiene, secrets, container isolation, and Kubernetes basics.',
    passingScore: 80,
    questions: [
      q('14-1', 'What is shift-left security?', ['Integrating security earlier into development and CI/CD', 'Moving servers left in the rack', 'Disabling code review', 'Only scanning production'], 0, 'Shift-left means finding and fixing issues earlier in the lifecycle.'),
      q('14-2', 'Why avoid running containers as root?', ['It increases the impact of a container compromise', 'It improves performance', 'It is required by Docker', 'It disables networking'], 0, 'Reducing container privileges limits the blast radius of exploitation.'),
      q('14-3', 'How should secrets be handled in a pipeline?', ['Use a secrets manager or protected secret store, never commit them', 'Commit them to Git for visibility', 'Print them in logs', 'Store them in the Docker image'], 0, 'Secrets must be stored and injected securely, never committed or logged.'),
    ],
  },
  {
    id: 'assessment-15',
    moduleSlug: '15-professional-projects',
    title: 'Professional Projects assessment',
    description: 'Test project planning, evidence, rollback, verification, and documentation practice.',
    passingScore: 80,
    questions: [
      q('15-1', 'Why keep evidence before and after a change?', ['To prove the result and support rollback or audit', 'To increase file count', 'To avoid testing', 'To hide changes'], 0, 'Before/after evidence supports verification, audit, and rollback.'),
      q('15-2', 'What makes a project deliverable useful to another administrator?', ['Clear scope, reproducible steps, evidence, and rollback', 'Only a screenshot', 'Undocumented commands', 'A reboot log'], 0, 'Reproducibility and context make documentation useful.'),
      q('15-3', 'What should a remediation plan include?', ['Risk priority, approval, rollback, and verification', 'Only the command list', 'No owner', 'A promise to test later'], 0, 'A safe remediation plan includes risk, approval, rollback, and verification.'),
    ],
  },
  {
    id: 'assessment-16',
    moduleSlug: '16-serverguard-applied-project',
    title: 'ServerGuard Applied Project assessment',
    description: 'Assess your understanding of the ServerGuard architecture, scan workflow, findings, and safe use.',
    passingScore: 80,
    questions: [
      q('16-1', 'What is ServerGuard designed to do by default?', ['Run read-only Linux security checks and report findings', 'Automatically exploit hosts', 'Replace the firewall', 'Manage DNS'], 0, 'ServerGuard is a read-oriented auditing toolkit.'),
      q('16-2', 'What does a severity level indicate?', ['Relative importance for review and prioritization, not proof of exploitation', 'The exact exploit available', 'The user who caused the issue', 'The age of the server'], 0, 'Severity helps prioritize review and remediation.'),
      q('16-3', 'What should you do before applying a ServerGuard recommendation?', ['Review evidence, obtain authorization, plan rollback, and test', 'Apply every recommendation immediately', 'Ignore the report', 'Disable logging'], 0, 'Recommendations require review, approval, and safe change management.'),
    ],
  },
]

export const finalAssessment: Assessment = {
  id: 'final-assessment',
  moduleSlug: 'final',
  title: 'Linux Security Academy final assessment',
  description: 'A comprehensive 10-question assessment covering foundations, administration, hardening, auditing, and incident response.',
  passingScore: 80,
  questions: [
    q('final-1', 'Which practice best reduces the chance of an SSH lockout?', ['Keep a tested console or snapshot recovery path open', 'Disable all authentication first', 'Restart without testing', 'Delete authorized_keys'], 0, 'Recovery access plus configuration validation prevents lockouts.'),
    q('final-2', 'What is the purpose of the principle of least privilege?', ['Limit access to what is required for a task', 'Give every process root', 'Remove all authentication', 'Disable auditing'], 0, 'Least privilege reduces the impact of mistakes and compromise.'),
    q('final-3', 'Which command checks sshd configuration syntax?', ['sshd -t', 'ssh-keygen -t', 'systemctl status sshd', 'ss -tuln'], 0, 'sshd -t validates the configuration before a reload.'),
    q('final-4', 'What does a default-deny firewall policy mean?', ['Inbound traffic is blocked unless explicitly allowed', 'All traffic is allowed', 'Only outbound traffic is blocked', 'Logging is disabled'], 0, 'Default-deny blocks by default and allows only documented exceptions.'),
    q('final-5', 'Why is a baseline important in hardening?', ['It provides evidence for comparison and rollback', 'It replaces backups', 'It disables updates', 'It removes the need for testing'], 0, 'Baselines make changes measurable and reversible.'),
    q('final-6', 'What is the role of auditd?', ['Record security-relevant events according to rules', 'Manage packages', 'Configure DNS', 'Create SSH keys'], 0, 'auditd records audited system events.'),
    q('final-7', 'What should be preserved first in a live incident?', ['Volatile evidence such as memory and network state', 'Old backups', 'The desktop theme', 'Only the final report'], 0, 'Volatile evidence is lost on reboot or power-off.'),
    q('final-8', 'What does AIDE use to detect file changes?', ['A known baseline of file hashes and metadata', 'A firewall rule', 'A DNS zone', 'A package repository'], 0, 'AIDE compares current state to its initialized database.'),
    q('final-9', 'Why should vulnerability findings be validated?', ['A scan result is a signal that requires context and verification', 'All findings are false positives', 'Validation is never needed', 'Findings guarantee exploitation'], 0, 'Validation reduces false positives and confirms real exposure.'),
    q('final-10', 'What is the safest response to an unverified remediation recommendation?', ['Review the evidence, obtain authorization, and test a rollback plan', 'Apply it to production immediately', 'Ignore all findings', 'Share credentials to fix it'], 0, 'Safe change management requires evidence, authorization, and rollback planning.'),
  ],
}

export const assessmentByModule = (moduleSlug: string) => assessments.find((assessment) => assessment.moduleSlug === moduleSlug)
