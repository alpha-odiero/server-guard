import type { DocCategory, DocArticle } from '@/types/documentation'

export const docCategories: DocCategory[] = [
  { slug:'01-linux-fundamentals', title:'Linux Fundamentals', description:'Essential Linux concepts for safe server administration.', icon:'Terminal', articles:[
    {slug:'what-is-linux',title:'What is Linux?',description:'Linux is an open-source operating system kernel used by many servers and distributions.',order:1,readingTime:5,difficulty:'Beginner',tags:["linux", "basics"]},
    {slug:'what-is-a-linux-server',title:'What is a Linux server?',description:'A Linux server is a Linux system configured to provide services over a network, such as SSH, web, or databases...',order:2,readingTime:5,difficulty:'Beginner',tags:["server", "basics"]},
    {slug:'understanding-linux-distributions',title:'Understanding Linux distributions',description:'A distribution packages the Linux kernel with userland tools, package managers, and defaults.',order:3,readingTime:6,difficulty:'Beginner',tags:["distro", "ubuntu"]},
    {slug:'understanding-ubuntu-server',title:'Understanding Ubuntu Server',description:'Ubuntu Server is a popular Linux distribution for servers with long-term support releases.',order:4,readingTime:6,difficulty:'Beginner',tags:["ubuntu", "server"]},
    {slug:'linux-directory-structure',title:'Linux directory structure',description:'Linux uses a single directory tree rooted at /. Key paths hold configs, logs, binaries, and user data.',order:5,readingTime:7,difficulty:'Beginner',tags:["filesystem", "paths"]},
    {slug:'understanding-the-terminal',title:'Understanding the terminal',description:'The terminal is a text interface to the shell, which runs commands and scripts.',order:6,readingTime:6,difficulty:'Beginner',tags:["terminal", "shell"]},
    {slug:'essential-linux-commands',title:'Essential Linux commands',description:'Core commands help you navigate, inspect files, and get help.',order:7,readingTime:8,difficulty:'Beginner',tags:["commands", "basics"]},
    {slug:'understanding-users-and-groups',title:'Understanding users and groups',description:'Linux controls access using user accounts and groups.',order:8,readingTime:7,difficulty:'Beginner',tags:["users", "groups"]},
    {slug:'understanding-root-privileges',title:'Understanding root privileges',description:'Root (UID 0) can perform any action on the system, so it must be tightly controlled.',order:9,readingTime:6,difficulty:'Beginner',tags:["root", "privileges"]},
    {slug:'understanding-sudo',title:'Understanding sudo',description:'sudo allows an authorized user to run specific commands as another user (usually root).',order:10,readingTime:7,difficulty:'Beginner',tags:["sudo", "privileges"]},
    {slug:'managing-linux-packages',title:'Managing Linux packages',description:'Package managers install and update software safely from repositories.',order:11,readingTime:8,difficulty:'Beginner',tags:["apt", "updates"]},
    {slug:'understanding-processes-and-services',title:'Understanding processes and services',description:'Processes are running programs; services are managed long-running processes.',order:12,readingTime:8,difficulty:'Beginner',tags:["processes", "services"]}
  ]},
  { slug:'02-permissions', title:'Linux Permissions and Access Control', description:'Control who can read, change, or execute files.', icon:'Lock', articles:[
    {slug:'introduction-to-linux-permissions',title:'Introduction to Linux permissions',description:'Permissions define access for owner, group, and others.',order:1,readingTime:6,difficulty:'Beginner',tags:["permissions"]},
    {slug:'file-ownership',title:'File ownership',description:'Every file has an owner user and owner group.',order:2,readingTime:6,difficulty:'Beginner',tags:["chown", "ownership"]},
    {slug:'user-permissions',title:'User permissions',description:'The owner permission bits control what the file owner can do.',order:3,readingTime:6,difficulty:'Beginner',tags:["permissions", "user"]},
    {slug:'group-permissions',title:'Group permissions',description:'Group bits apply to users in the file\'s group.',order:4,readingTime:6,difficulty:'Beginner',tags:["permissions", "group"]},
    {slug:'read-write-execute',title:'Read, write, and execute',description:'r reads, w modifies, x executes files or enters directories.',order:5,readingTime:7,difficulty:'Beginner',tags:["rwx"]},
    {slug:'understanding-chmod',title:'Understanding chmod',description:'chmod changes file permissions using symbolic or numeric modes.',order:6,readingTime:8,difficulty:'Beginner',tags:["chmod"]},
    {slug:'understanding-chown',title:'Understanding chown',description:'chown changes file owner and/or group.',order:7,readingTime:7,difficulty:'Beginner',tags:["chown"]},
    {slug:'understanding-umask',title:'Understanding umask',description:'umask sets default permission bits removed from new files.',order:8,readingTime:7,difficulty:'Beginner',tags:["umask"]},
    {slug:'special-permissions',title:'Special permissions',description:'SUID, SGID, and sticky bits change execution or deletion behavior.',order:9,readingTime:8,difficulty:'Intermediate',tags:["suid", "sgid", "sticky"]},
    {slug:'secure-directory-permissions',title:'Secure directory permissions',description:'Directories need correct permissions to prevent unauthorized listing or modification.',order:10,readingTime:7,difficulty:'Beginner',tags:["directories"]},
    {slug:'protecting-sensitive-configuration-files',title:'Protecting sensitive configuration files',description:'Config files may contain secrets and must be protected.',order:11,readingTime:7,difficulty:'Beginner',tags:["config", "secrets"]}
  ]},
  { slug:'03-networking', title:'Linux Networking', description:'Understand how servers communicate and what network exposure means.', icon:'Network', articles:[
    {slug:'networking-fundamentals',title:'Networking fundamentals',description:'Networking connects services and clients; exposure must be intentional.',order:1,readingTime:6,difficulty:'Beginner',tags:["networking"]},
    {slug:'ip-addresses',title:'IP addresses',description:'IP addresses identify hosts on networks; private/public scope matters.',order:2,readingTime:6,difficulty:'Beginner',tags:["ip"]},
    {slug:'tcp-and-udp',title:'TCP and UDP',description:'TCP is connection-oriented; UDP is connectionless. Services choose based on needs.',order:3,readingTime:6,difficulty:'Beginner',tags:["tcp", "udp"]},
    {slug:'ports-and-services',title:'Ports and services',description:'Ports identify services on a host; open ports map to processes.',order:4,readingTime:7,difficulty:'Beginner',tags:["ports"]},
    {slug:'listening-ports',title:'Listening ports',description:'Listening sockets accept inbound connections and define attack surface.',order:5,readingTime:6,difficulty:'Beginner',tags:["ports"]},
    {slug:'understanding-dns',title:'Understanding DNS',description:'DNS maps names to IPs; misconfigurations can break services or route traffic wrongly.',order:6,readingTime:6,difficulty:'Beginner',tags:["dns"]},
    {slug:'understanding-ssh-connections',title:'Understanding SSH connections',description:'SSH provides encrypted remote administration over TCP (default port 22).',order:7,readingTime:7,difficulty:'Beginner',tags:["ssh", "network"]},
    {slug:'inspecting-network-interfaces',title:'Inspecting network interfaces',description:'Interfaces show how the host is attached to networks.',order:8,readingTime:6,difficulty:'Beginner',tags:["interfaces"]},
    {slug:'using-ss',title:'Using ss',description:'ss is the modern tool for socket inspection.',order:9,readingTime:7,difficulty:'Beginner',tags:["ss"]},
    {slug:'using-ip',title:'Using ip',description:'The ip command manages/inspects routes, addresses, links, neighbors.',order:10,readingTime:7,difficulty:'Beginner',tags:["ip"]},
    {slug:'using-curl',title:'Using curl',description:'curl tests HTTP/network endpoints from the command line.',order:11,readingTime:6,difficulty:'Beginner',tags:["curl", "http"]},
    {slug:'identifying-unnecessary-network-exposure',title:'Identifying unnecessary network exposure',description:'A service should be reachable only by the networks that need it.',order:12,readingTime:8,difficulty:'Intermediate',tags:["exposure", "hardening"]}
  ]},
  { slug:'04-ssh-security', title:'SSH Security', description:'Secure remote access without locking yourself out.', icon:'ShieldCheck', articles:[
    {slug:'what-is-ssh',title:'What is SSH?',description:'SSH is a secure protocol for remote login and command execution.',order:1,readingTime:5,difficulty:'Beginner',tags:["ssh"]},
    {slug:'how-ssh-authentication-works',title:'How SSH authentication works',description:'SSH negotiates encryption, verifies host keys, then authenticates the user.',order:2,readingTime:7,difficulty:'Beginner',tags:["ssh", "auth"]},
    {slug:'password-authentication',title:'Password authentication',description:'Password auth is simple but vulnerable to brute force and leaks.',order:3,readingTime:6,difficulty:'Beginner',tags:["passwords"]},
    {slug:'public-key-authentication',title:'Public key authentication',description:'SSH keys use asymmetric cryptography and are stronger than passwords.',order:4,readingTime:7,difficulty:'Beginner',tags:["ssh-keys"]},
    {slug:'ssh-key-generation',title:'SSH key generation',description:'Create and store keys securely before switching server auth modes.',order:5,readingTime:8,difficulty:'Beginner',tags:["ssh-keys"]},
    {slug:'ssh-configuration-files',title:'SSH configuration files',description:'Client config (~/.ssh/config) and server config (/etc/ssh/sshd_config) control SSH behavior.',order:6,readingTime:7,difficulty:'Beginner',tags:["sshd_config"]},
    {slug:'understanding-sshd-config',title:'Understanding sshd_config',description:'sshd_config sets server policy; always validate before reload.',order:7,readingTime:8,difficulty:'Intermediate',tags:["sshd_config"]},
    {slug:'disabling-root-ssh-login-safely',title:'Disabling root SSH login safely',description:'Disable direct root SSH login to reduce risk and improve accountability.',order:8,readingTime:8,difficulty:'Intermediate',tags:["root", "ssh"]},
    {slug:'restricting-ssh-users',title:'Restricting SSH users',description:'Limit which users can SSH into a server.',order:9,readingTime:7,difficulty:'Intermediate',tags:["allowusers"]},
    {slug:'changing-ssh-settings-safely',title:'Changing SSH settings safely',description:'Use backups, validation, and a second session when changing remote access.',order:10,readingTime:8,difficulty:'Intermediate',tags:["change-management"]},
    {slug:'testing-ssh-configuration',title:'Testing SSH configuration',description:'Validation catches syntax errors before they break access.',order:11,readingTime:6,difficulty:'Beginner',tags:["testing"]},
    {slug:'ssh-security-best-practices',title:'SSH security best practices',description:'Combine keys, least privilege, firewalling, and monitoring for SSH defense.',order:12,readingTime:8,difficulty:'Beginner',tags:["best-practices"]}
  ]},
  { slug:'05-firewall', title:'Firewall Security', description:'Control network traffic with safe default policies.', icon:'Flame', articles:[
    {slug:'what-is-a-firewall',title:'What is a firewall?',description:'A firewall filters network traffic based on rules.',order:1,readingTime:5,difficulty:'Beginner',tags:["firewall"]},
    {slug:'why-servers-need-firewalls',title:'Why servers need firewalls',description:'Firewalls reduce accidental exposure and limit attack surface.',order:2,readingTime:5,difficulty:'Beginner',tags:["exposure"]},
    {slug:'incoming-and-outgoing-traffic',title:'Incoming and outgoing traffic',description:'Inbound rules protect services; outbound rules can limit exfiltration/mistakes.',order:3,readingTime:6,difficulty:'Beginner',tags:["traffic"]},
    {slug:'default-deny-policies',title:'Default deny policies',description:'Default deny means only explicitly allowed traffic is accepted.',order:4,readingTime:6,difficulty:'Beginner',tags:["policy"]},
    {slug:'understanding-ufw',title:'Understanding UFW',description:'UFW is a user-friendly frontend for iptables/nftables on Ubuntu.',order:5,readingTime:6,difficulty:'Beginner',tags:["ufw"]},
    {slug:'installing-ufw',title:'Installing UFW',description:'Install UFW from trusted repositories.',order:6,readingTime:5,difficulty:'Beginner',tags:["install"]},
    {slug:'checking-firewall-status',title:'Checking firewall status',description:'Always check status before and after changes.',order:7,readingTime:5,difficulty:'Beginner',tags:["status"]},
    {slug:'allowing-ssh',title:'Allowing SSH',description:'Allow SSH before enabling firewall on remote systems to avoid lockout.',order:8,readingTime:7,difficulty:'Beginner',tags:["ssh", "ufw"]},
    {slug:'allowing-http-and-https',title:'Allowing HTTP and HTTPS',description:'Web servers need ports 80/443 when serving public traffic.',order:9,readingTime:6,difficulty:'Beginner',tags:["web"]},
    {slug:'blocking-unnecessary-ports',title:'Blocking unnecessary ports',description:'Remove allow rules for services you don\'t need.',order:10,readingTime:7,difficulty:'Intermediate',tags:["hardening"]},
    {slug:'managing-firewall-rules',title:'Managing firewall rules',description:'Manage rules deliberately and keep them minimal.',order:11,readingTime:7,difficulty:'Intermediate',tags:["rules"]},
    {slug:'firewall-troubleshooting',title:'Firewall troubleshooting',description:'Troubleshoot by checking status, logs, and rule order.',order:12,readingTime:8,difficulty:'Intermediate',tags:["troubleshooting"]}
  ]},
  { slug:'06-fail2ban', title:'Fail2ban and Intrusion Protection', description:'Detect and slow brute-force login attempts.', icon:'Siren', articles:[
    {slug:'what-is-brute-force',title:'What is brute-force authentication?',description:'Brute force tries many passwords/keys until one works.',order:1,readingTime:6,difficulty:'Beginner',tags:["brute-force"]},
    {slug:'understanding-failed-login-attempts',title:'Understanding failed login attempts',description:'Failed logins can indicate typos, misconfig, or attacks.',order:2,readingTime:6,difficulty:'Beginner',tags:["logs"]},
    {slug:'what-is-fail2ban',title:'What is Fail2ban?',description:'Fail2ban scans logs and bans IPs that show malicious patterns.',order:3,readingTime:6,difficulty:'Beginner',tags:["fail2ban"]},
    {slug:'installing-fail2ban',title:'Installing Fail2ban',description:'Install Fail2ban from distro packages.',order:4,readingTime:5,difficulty:'Beginner',tags:["install"]},
    {slug:'understanding-jail-configuration',title:'Understanding jail configuration',description:'Jails define which logs to watch and what ban action to take.',order:5,readingTime:8,difficulty:'Intermediate',tags:["jail"]},
    {slug:'protecting-ssh-with-fail2ban',title:'Protecting SSH with Fail2ban',description:'An sshd jail bans IPs with repeated SSH auth failures.',order:6,readingTime:8,difficulty:'Intermediate',tags:["sshd-jail"]},
    {slug:'understanding-ban-thresholds',title:'Understanding ban thresholds',description:'maxretry/findtime/bantime control sensitivity and ban duration.',order:7,readingTime:7,difficulty:'Intermediate',tags:["maxretry", "bantime"]},
    {slug:'checking-fail2ban-status',title:'Checking Fail2ban status',description:'Check service and jail health.',order:8,readingTime:5,difficulty:'Beginner',tags:["status"]},
    {slug:'unbanning-legitimate-users',title:'Unbanning legitimate users',description:'Sometimes real users get banned; know the safe recovery command.',order:9,readingTime:6,difficulty:'Beginner',tags:["unban"]},
    {slug:'understanding-fail2ban-logs',title:'Understanding Fail2ban logs',description:'Fail2ban logs show bans/unbans and jail actions.',order:10,readingTime:7,difficulty:'Intermediate',tags:["logs"]}
  ]},
  { slug:'07-security-updates', title:'Security Updates and Patch Management', description:'Keep systems patched without surprises.', icon:'RefreshCw', articles:[
    {slug:'why-updates-matter',title:'Why updates matter',description:'Updates fix known vulnerabilities and stability bugs.',order:1,readingTime:5,difficulty:'Beginner',tags:["patching"]},
    {slug:'understanding-vulnerabilities',title:'Understanding vulnerabilities',description:'A vulnerability is a weakness that can be exploited; patches reduce exposure.',order:2,readingTime:6,difficulty:'Beginner',tags:["cve"]},
    {slug:'ubuntu-package-management',title:'Ubuntu package management',description:'APT manages packages from configured repositories.',order:3,readingTime:6,difficulty:'Beginner',tags:["apt"]},
    {slug:'updating-package-lists',title:'Updating package lists',description:'apt update refreshes metadata; it does not upgrade packages.',order:4,readingTime:5,difficulty:'Beginner',tags:["apt-update"]},
    {slug:'upgrading-installed-packages',title:'Upgrading installed packages',description:'Upgrades install newer package versions.',order:5,readingTime:6,difficulty:'Beginner',tags:["apt-upgrade"]},
    {slug:'understanding-unattended-upgrades',title:'Understanding unattended-upgrades',description:'Automatic security updates can reduce patch delay.',order:6,readingTime:7,difficulty:'Intermediate',tags:["automation"]},
    {slug:'security-update-policies',title:'Security update policies',description:'Define what updates auto-apply, when, and who approves.',order:7,readingTime:6,difficulty:'Intermediate',tags:["policy"]},
    {slug:'reboot-management',title:'Reboot management',description:'Kernel/libc updates may require reboot.',order:8,readingTime:6,difficulty:'Intermediate',tags:["reboot"]},
    {slug:'verifying-installed-updates',title:'Verifying installed updates',description:'Verify package versions after patching.',order:9,readingTime:5,difficulty:'Beginner',tags:["verification"]}
  ]},
  { slug:'08-logging', title:'Logging and Monitoring', description:'Use logs to understand system and security events.', icon:'Eye', articles:[
    {slug:'what-are-linux-logs',title:'What are Linux logs?',description:'Logs record system and application events for troubleshooting and security.',order:1,readingTime:5,difficulty:'Beginner',tags:["logs"]},
    {slug:'understanding-var-log',title:'Understanding /var/log',description:'/var/log contains many traditional log files; paths vary by distro.',order:2,readingTime:6,difficulty:'Beginner',tags:["/var/log"]},
    {slug:'authentication-logs',title:'Authentication logs',description:'Auth logs record logins, sudo, SSH, and authentication failures.',order:3,readingTime:7,difficulty:'Beginner',tags:["auth.log"]},
    {slug:'understanding-journalctl',title:'Understanding journalctl',description:'journalctl queries systemd\'s journal.',order:4,readingTime:7,difficulty:'Beginner',tags:["journald"]},
    {slug:'monitoring-ssh-authentication',title:'Monitoring SSH authentication',description:'Monitor SSH logs for failures and unexpected successes.',order:5,readingTime:7,difficulty:'Intermediate',tags:["ssh", "logs"]},
    {slug:'failed-login-investigation',title:'Failed login investigation',description:'Investigate source IPs, usernames, timing, and volume.',order:6,readingTime:8,difficulty:'Intermediate',tags:["investigation"]},
    {slug:'system-service-logs',title:'System service logs',description:'Service logs help diagnose failures and suspicious restarts.',order:7,readingTime:6,difficulty:'Beginner',tags:["services"]},
    {slug:'disk-usage-monitoring',title:'Disk usage monitoring',description:'Full disks can break logging, databases, and updates.',order:8,readingTime:6,difficulty:'Beginner',tags:["disk"]},
    {slug:'memory-monitoring',title:'Memory monitoring',description:'Memory pressure can kill services or degrade performance.',order:9,readingTime:5,difficulty:'Beginner',tags:["memory"]},
    {slug:'cpu-monitoring',title:'CPU monitoring',description:'CPU load helps detect runaway processes or abuse.',order:10,readingTime:5,difficulty:'Beginner',tags:["cpu"]},
    {slug:'log-rotation',title:'Log rotation',description:'Log rotation prevents logs from consuming all disk.',order:11,readingTime:6,difficulty:'Intermediate',tags:["logrotate"]},
    {slug:'security-event-investigation',title:'Security event investigation',description:'Investigate by timeline: what happened, where, impact, and containment.',order:12,readingTime:8,difficulty:'Intermediate',tags:["incident"]}
  ]},
  { slug:'09-security-auditing', title:'Linux Security Auditing', description:'Inspect systems for weaknesses safely and methodically.', icon:'SearchCheck', articles:[
    {slug:'what-is-a-security-audit',title:'What is a security audit?',description:'A security audit is a structured review of configuration, exposure, and controls.',order:1,readingTime:5,difficulty:'Beginner',tags:["audit"]},
    {slug:'security-assessment-methodology',title:'Security assessment methodology',description:'Use a repeatable method: inventory, assess, prioritize, remediate, verify.',order:2,readingTime:7,difficulty:'Beginner',tags:["methodology"]},
    {slug:'auditing-user-accounts',title:'Auditing user accounts',description:'Look for unknown users, stale accounts, and unexpected shells.',order:3,readingTime:6,difficulty:'Beginner',tags:["users"]},
    {slug:'identifying-privileged-users',title:'Identifying privileged users',description:'Identify who can gain root and whether that\'s justified.',order:4,readingTime:7,difficulty:'Intermediate',tags:["sudo"]},
    {slug:'checking-uid-0-accounts',title:'Checking UID 0 accounts',description:'Only root should normally have UID 0.',order:5,readingTime:6,difficulty:'Beginner',tags:["uid0"]},
    {slug:'inspecting-open-ports',title:'Inspecting open ports',description:'Open ports reveal network attack surface.',order:6,readingTime:7,difficulty:'Beginner',tags:["ports"]},
    {slug:'reviewing-running-services',title:'Reviewing running services',description:'Running services should be required and maintained.',order:7,readingTime:6,difficulty:'Beginner',tags:["services"]},
    {slug:'auditing-ssh-configuration',title:'Auditing SSH configuration',description:'Audit effective SSH config, not just file text.',order:8,readingTime:7,difficulty:'Intermediate',tags:["ssh"]},
    {slug:'auditing-firewall-rules',title:'Auditing firewall rules',description:'Verify firewall is active and rules match intended exposure.',order:9,readingTime:6,difficulty:'Beginner',tags:["ufw"]},
    {slug:'checking-file-permissions',title:'Checking file permissions',description:'Sensitive files should have least-privilege modes.',order:10,readingTime:8,difficulty:'Intermediate',tags:["permissions"]},
    {slug:'reviewing-security-updates',title:'Reviewing security updates',description:'Pending security updates indicate patch risk.',order:11,readingTime:6,difficulty:'Beginner',tags:["updates"]},
    {slug:'creating-security-reports',title:'Creating security reports',description:'Reports make findings actionable and trackable.',order:12,readingTime:7,difficulty:'Beginner',tags:["reports"]}
  ]},
  { slug:'10-server-hardening', title:'Server Hardening', description:'Reduce attack surface with safe, verified changes.', icon:'HardHat', articles:[
    {slug:'what-is-server-hardening',title:'What is server hardening?',description:'Hardening reduces risk by applying secure configuration and least privilege.',order:1,readingTime:5,difficulty:'Beginner',tags:["hardening"]},
    {slug:'server-hardening-methodology',title:'Server hardening methodology',description:'Plan, backup, change, test, verify, document.',order:2,readingTime:7,difficulty:'Beginner',tags:["methodology"]},
    {slug:'removing-unnecessary-services',title:'Removing unnecessary services',description:'Unused services increase attack surface.',order:3,readingTime:7,difficulty:'Intermediate',tags:["services"]},
    {slug:'securing-ssh',title:'Securing SSH',description:'Use keys, disable risky options, and validate config.',order:4,readingTime:8,difficulty:'Intermediate',tags:["ssh"]},
    {slug:'configuring-firewalls',title:'Configuring firewalls',description:'Allow required ports, then enforce default deny.',order:5,readingTime:7,difficulty:'Intermediate',tags:["ufw"]},
    {slug:'managing-privileges',title:'Managing privileges',description:'Limit sudo to required users and commands.',order:6,readingTime:7,difficulty:'Intermediate',tags:["sudo"]},
    {slug:'securing-files',title:'Securing files',description:'Protect sensitive config and credential files.',order:7,readingTime:7,difficulty:'Beginner',tags:["permissions"]},
    {slug:'applying-security-updates',title:'Applying security updates',description:'Patch known vulnerabilities promptly.',order:8,readingTime:6,difficulty:'Beginner',tags:["updates"]},
    {slug:'enabling-intrusion-protection',title:'Enabling intrusion protection',description:'Use Fail2ban to reduce brute-force effectiveness.',order:9,readingTime:7,difficulty:'Intermediate',tags:["fail2ban"]},
    {slug:'backup-and-recovery',title:'Backup and recovery',description:'Backups make hardening reversible and incidents survivable.',order:10,readingTime:7,difficulty:'Beginner',tags:["backup"]},
    {slug:'production-hardening-checklist',title:'Production hardening checklist',description:'Use a checklist to avoid missing critical controls.',order:11,readingTime:8,difficulty:'Beginner',tags:["checklist"]},
    {slug:'post-hardening-verification',title:'Post-hardening verification',description:'Re-scan and test services after changes.',order:12,readingTime:7,difficulty:'Beginner',tags:["verification"]}
  ]},
  { slug:'11-serverguard-toolkit', title:'ServerGuard Python Toolkit', description:'Install, use, and extend the real ServerGuard CLI.', icon:'Code2', articles:[
    {slug:'introduction-to-serverguard',title:'Introduction to ServerGuard',description:'ServerGuard is a defensive Linux auditing/hardening CLI written in Python.',order:1,readingTime:5,difficulty:'Beginner',tags:["toolkit"]},
    {slug:'serverguard-architecture',title:'ServerGuard architecture',description:'Scanner orchestrates system, users, ports, ssh, firewall, services, permissions, and intrusion modules.',order:2,readingTime:7,difficulty:'Intermediate',tags:["architecture"]},
    {slug:'installing-serverguard',title:'Installing ServerGuard',description:'Copy the project and run it with Python 3.10+.',order:3,readingTime:6,difficulty:'Beginner',tags:["install"]},
    {slug:'understanding-project-structure',title:'Understanding project structure',description:'Core modules, check modules, tests, docs, config, and CLI live in predictable folders.',order:4,readingTime:6,difficulty:'Beginner',tags:["structure"]},
    {slug:'understanding-python-modules',title:'Understanding Python modules',description:'Each module returns normalized findings for the scanner/report system.',order:5,readingTime:8,difficulty:'Intermediate',tags:["modules"]},
    {slug:'running-the-first-security-scan',title:'Running the first security scan',description:'Run a safe read-only scan first.',order:6,readingTime:6,difficulty:'Beginner',tags:["scan"]},
    {slug:'understanding-scanner-output',title:'Understanding scanner output',description:'Output includes findings, severities, evidence, and score.',order:7,readingTime:7,difficulty:'Beginner',tags:["output"]},
    {slug:'understanding-security-findings',title:'Understanding security findings',description:'Each finding explains status, risk, evidence, and recommendation.',order:8,readingTime:6,difficulty:'Beginner',tags:["findings"]},
    {slug:'generating-json-reports',title:'Generating JSON reports',description:'JSON reports support automation and evidence tracking.',order:9,readingTime:6,difficulty:'Beginner',tags:["reports"]},
    {slug:'understanding-severity-levels',title:'Understanding severity levels',description:'Severity indicates urgency/impact: info/low/medium/high/critical.',order:10,readingTime:5,difficulty:'Beginner',tags:["severity"]},
    {slug:'understanding-remediation-recommendations',title:'Understanding remediation recommendations',description:'Recommendations are guidance; apply with context and verification.',order:11,readingTime:7,difficulty:'Intermediate',tags:["remediation"]},
    {slug:'testing-serverguard',title:'Testing ServerGuard',description:'Tests protect behavior and prevent regressions.',order:12,readingTime:5,difficulty:'Beginner',tags:["tests"]},
    {slug:'troubleshooting',title:'Troubleshooting ServerGuard',description:'Common issues include missing Linux tools or permissions.',order:13,readingTime:6,difficulty:'Intermediate',tags:["troubleshooting"]},
    {slug:'extending-serverguard',title:'Extending ServerGuard',description:'Add a module, return normalized findings, register in scanner, add tests.',order:14,readingTime:8,difficulty:'Advanced',tags:["extending"]}
  ]},
]

export const allArticles: DocArticle[] = [
  {
    "slug": "what-is-linux",
    "title": "What is Linux?",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "Linux is an open-source operating system kernel used by many servers and distributions.",
    "order": 1,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "linux",
      "basics"
    ],
    "content": "# What is Linux?\n\nLinux is an open-source operating system kernel used by many servers and distributions.\n\n## Learning objectives\n- Understand the core idea behind what is linux?.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nLinux is an open-source operating system kernel used by many servers and distributions. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nuname -a\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `uname` | Prints system/kernel information. |\n| `-a` | Shows all available fields. |\n\n## Expected output (example / simulated)\n```text\nLinux version 6.8.0-generic ... x86_64 GNU/Linux\n```\n\n## How to interpret the output\n- Shows kernel name, host, kernel version, architecture.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Confusing the Linux kernel with a full distribution.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Always confirm what system you are on before making changes.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/what-is-a-linux-server"
    ]
  },
  {
    "slug": "what-is-a-linux-server",
    "title": "What is a Linux server?",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "A Linux server is a Linux system configured to provide services over a network, such as SSH, web, or databases.",
    "order": 2,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "server",
      "basics"
    ],
    "content": "# What is a Linux server?\n\nA Linux server is a Linux system configured to provide services over a network, such as SSH, web, or databases.\n\n## Learning objectives\n- Understand the core idea behind what is a linux server?.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nA Linux server is a Linux system configured to provide services over a network, such as SSH, web, or databases. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nhostnamectl\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `hostnamectl` | Queries system hostname/OS metadata. |\n\n## Expected output (example / simulated)\n```text\nStatic hostname: server01\nOperating System: Ubuntu 24.04 LTS\n```\n\n## How to interpret the output\n- Shows hostname and OS details on systemd systems.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Treating a desktop and production server the same.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Minimize installed packages and exposed services on servers.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/what-is-linux",
      "/learn/01-linux-fundamentals/understanding-linux-distributions"
    ]
  },
  {
    "slug": "understanding-linux-distributions",
    "title": "Understanding Linux distributions",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "A distribution packages the Linux kernel with userland tools, package managers, and defaults.",
    "order": 3,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "distro",
      "ubuntu"
    ],
    "content": "# Understanding Linux distributions\n\nA distribution packages the Linux kernel with userland tools, package managers, and defaults.\n\n## Learning objectives\n- Understand the core idea behind understanding linux distributions.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nA distribution packages the Linux kernel with userland tools, package managers, and defaults. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\ncat /etc/os-release\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `cat` | Prints file contents. |\n| `/etc/os-release` | Standard OS metadata file. |\n\n## Expected output (example / simulated)\n```text\nNAME=\"Ubuntu\"\nVERSION=\"24.04.1 LTS (Noble Numbat)\"\n```\n\n## How to interpret the output\n- Displays distribution identity and version.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Using commands for the wrong distro/package manager.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use distro-appropriate commands and docs.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/what-is-a-linux-server",
      "/learn/01-linux-fundamentals/understanding-ubuntu-server"
    ]
  },
  {
    "slug": "understanding-ubuntu-server",
    "title": "Understanding Ubuntu Server",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "Ubuntu Server is a popular Linux distribution for servers with long-term support releases.",
    "order": 4,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "ubuntu",
      "server"
    ],
    "content": "# Understanding Ubuntu Server\n\nUbuntu Server is a popular Linux distribution for servers with long-term support releases.\n\n## Learning objectives\n- Understand the core idea behind understanding ubuntu server.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nUbuntu Server is a popular Linux distribution for servers with long-term support releases. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nlsb_release -a\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `lsb_release` | Prints distribution info. |\n| `-a` | All available info. |\n\n## Expected output (example / simulated)\n```text\nDescription: Ubuntu 24.04.1 LTS\n```\n\n## How to interpret the output\n- Shows Ubuntu release details (if installed).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming every Ubuntu system has the same packages.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Verify versions and installed services before hardening.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/understanding-linux-distributions",
      "/learn/01-linux-fundamentals/linux-directory-structure"
    ]
  },
  {
    "slug": "linux-directory-structure",
    "title": "Linux directory structure",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "Linux uses a single directory tree rooted at /. Key paths hold configs, logs, binaries, and user data.",
    "order": 5,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "filesystem",
      "paths"
    ],
    "content": "# Linux directory structure\n\nLinux uses a single directory tree rooted at /. Key paths hold configs, logs, binaries, and user data.\n\n## Learning objectives\n- Understand the core idea behind linux directory structure.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nLinux uses a single directory tree rooted at /. Key paths hold configs, logs, binaries, and user data. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nls /\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ls` | Lists directory contents. |\n| `/` | Root of the filesystem. |\n\n## Expected output (example / simulated)\n```text\nbin  etc  home  var  usr  tmp  opt\n```\n\n## How to interpret the output\n- Lists top-level directories.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Editing files without knowing their purpose.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Learn path purpose before changing permissions/configs.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/understanding-ubuntu-server",
      "/learn/01-linux-fundamentals/understanding-the-terminal"
    ]
  },
  {
    "slug": "understanding-the-terminal",
    "title": "Understanding the terminal",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "The terminal is a text interface to the shell, which runs commands and scripts.",
    "order": 6,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "terminal",
      "shell"
    ],
    "content": "# Understanding the terminal\n\nThe terminal is a text interface to the shell, which runs commands and scripts.\n\n## Learning objectives\n- Understand the core idea behind understanding the terminal.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nThe terminal is a text interface to the shell, which runs commands and scripts. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npwd\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `pwd` | Print working directory. |\n\n## Expected output (example / simulated)\n```text\n /home/student\n```\n\n## How to interpret the output\n- Prints the current working directory.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Running commands without knowing current directory.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Check pwd and command intent before running.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/linux-directory-structure",
      "/learn/01-linux-fundamentals/essential-linux-commands"
    ]
  },
  {
    "slug": "essential-linux-commands",
    "title": "Essential Linux commands",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "Core commands help you navigate, inspect files, and get help.",
    "order": 7,
    "readingTime": 8,
    "difficulty": "Beginner",
    "tags": [
      "commands",
      "basics"
    ],
    "content": "# Essential Linux commands\n\nCore commands help you navigate, inspect files, and get help.\n\n## Learning objectives\n- Understand the core idea behind essential linux commands.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nCore commands help you navigate, inspect files, and get help. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nls -la\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ls` | List files. |\n| `-l` | Long format. |\n| `-a` | Include hidden files. |\n\n## Expected output (example / simulated)\n```text\ndrwxr-xr-x 2 user user 4096 Apr 10 10:00 .\n```\n\n## How to interpret the output\n- Lists files including hidden files with details.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Using destructive commands by habit (rm -rf).\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Read man pages and avoid destructive flags until sure.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/understanding-the-terminal",
      "/learn/01-linux-fundamentals/understanding-users-and-groups"
    ]
  },
  {
    "slug": "understanding-users-and-groups",
    "title": "Understanding users and groups",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "Linux controls access using user accounts and groups.",
    "order": 8,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "users",
      "groups"
    ],
    "content": "# Understanding users and groups\n\nLinux controls access using user accounts and groups.\n\n## Learning objectives\n- Understand the core idea behind understanding users and groups.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nLinux controls access using user accounts and groups. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nid\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `id` | Prints UID/GID and groups. |\n\n## Expected output (example / simulated)\n```text\nuid=1000(student) gid=1000(student) groups=1000(student),sudo\n```\n\n## How to interpret the output\n- Shows current user identity and group memberships.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming display name equals account permissions.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use id/groups/getent to confirm real access.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/essential-linux-commands",
      "/learn/01-linux-fundamentals/understanding-root-privileges"
    ]
  },
  {
    "slug": "understanding-root-privileges",
    "title": "Understanding root privileges",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "Root (UID 0) can perform any action on the system, so it must be tightly controlled.",
    "order": 9,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "root",
      "privileges"
    ],
    "content": "# Understanding root privileges\n\nRoot (UID 0) can perform any action on the system, so it must be tightly controlled.\n\n## Learning objectives\n- Understand the core idea behind understanding root privileges.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nRoot (UID 0) can perform any action on the system, so it must be tightly controlled. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nwhoami\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `whoami` | Prints effective username. |\n\n## Expected output (example / simulated)\n```text\nstudent\n```\n\n## How to interpret the output\n- Shows the effective current user.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Using root for daily work.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use least privilege; escalate only when needed.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/understanding-users-and-groups",
      "/learn/01-linux-fundamentals/understanding-sudo"
    ]
  },
  {
    "slug": "understanding-sudo",
    "title": "Understanding sudo",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "sudo allows an authorized user to run specific commands as another user (usually root).",
    "order": 10,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "sudo",
      "privileges"
    ],
    "content": "# Understanding sudo\n\nsudo allows an authorized user to run specific commands as another user (usually root).\n\n## Learning objectives\n- Understand the core idea behind understanding sudo.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nsudo allows an authorized user to run specific commands as another user (usually root). In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo -l\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sudo` | Run command with elevated privileges. |\n| `-l` | List allowed commands. |\n\n## Expected output (example / simulated)\n```text\nUser student may run the following commands: (ALL : ALL) ALL\n```\n\n## How to interpret the output\n- Lists allowed sudo commands for your user.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Running unknown commands with sudo.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Review commands before using sudo.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/understanding-root-privileges",
      "/learn/01-linux-fundamentals/managing-linux-packages"
    ]
  },
  {
    "slug": "managing-linux-packages",
    "title": "Managing Linux packages",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "Package managers install and update software safely from repositories.",
    "order": 11,
    "readingTime": 8,
    "difficulty": "Beginner",
    "tags": [
      "apt",
      "updates"
    ],
    "content": "# Managing Linux packages\n\nPackage managers install and update software safely from repositories.\n\n## Learning objectives\n- Understand the core idea behind managing linux packages.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nPackage managers install and update software safely from repositories. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo apt update\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sudo` | Needed for system package metadata. |\n| `apt` | Ubuntu package manager. |\n| `update` | Downloads package lists. |\n\n## Expected output (example / simulated)\n```text\nReading package lists... Done\n```\n\n## How to interpret the output\n- Refreshes package index metadata.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Upgrading blindly on production without planning.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Review updates and have backups/maintenance windows.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/understanding-sudo",
      "/learn/01-linux-fundamentals/understanding-processes-and-services"
    ]
  },
  {
    "slug": "understanding-processes-and-services",
    "title": "Understanding processes and services",
    "category": "Linux Fundamentals",
    "categorySlug": "01-linux-fundamentals",
    "description": "Processes are running programs; services are managed long-running processes.",
    "order": 12,
    "readingTime": 8,
    "difficulty": "Beginner",
    "tags": [
      "processes",
      "services"
    ],
    "content": "# Understanding processes and services\n\nProcesses are running programs; services are managed long-running processes.\n\n## Learning objectives\n- Understand the core idea behind understanding processes and services.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nProcesses are running programs; services are managed long-running processes. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nps aux | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ps` | Process status. |\n| `aux` | All users/processes, detailed. |\n| `| head` | Show first lines only. |\n\n## Expected output (example / simulated)\n```text\nUSER PID %CPU %MEM COMMAND\nroot 1 ... systemd\n```\n\n## How to interpret the output\n- Shows running processes (first lines).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Killing random processes without understanding impact.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Inspect process/service purpose before stopping it.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/01-linux-fundamentals/managing-linux-packages"
    ]
  },
  {
    "slug": "introduction-to-linux-permissions",
    "title": "Introduction to Linux permissions",
    "category": "Linux Permissions and Access Control",
    "categorySlug": "02-permissions",
    "description": "Permissions define access for owner, group, and others.",
    "order": 1,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "permissions"
    ],
    "content": "# Introduction to Linux permissions\n\nPermissions define access for owner, group, and others.\n\n## Learning objectives\n- Understand the core idea behind introduction to linux permissions.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nPermissions define access for owner, group, and others. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nls -l\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ls` | List. |\n| `-l` | Long format including mode/owner. |\n\n## Expected output (example / simulated)\n```text\n-rw-r--r-- 1 root root 2200 app.conf\n```\n\n## How to interpret the output\n- Shows permissions and ownership.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Thinking permissions are only for files.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Apply least privilege to files and directories.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/02-permissions/file-ownership"
    ]
  },
  {
    "slug": "file-ownership",
    "title": "File ownership",
    "category": "Linux Permissions and Access Control",
    "categorySlug": "02-permissions",
    "description": "Every file has an owner user and owner group.",
    "order": 2,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "chown",
      "ownership"
    ],
    "content": "# File ownership\n\nEvery file has an owner user and owner group.\n\n## Learning objectives\n- Understand the core idea behind file ownership.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nEvery file has an owner user and owner group. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nls -l /etc/ssh/sshd_config\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ls -l` | Long listing. |\n| `/etc/ssh/sshd_config` | SSH server config file. |\n\n## Expected output (example / simulated)\n```text\n-rw------- 1 root root 3424 sshd_config\n```\n\n## How to interpret the output\n- Shows owner and mode for sshd config.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Leaving sensitive files owned by wrong user.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Keep sensitive configs owned by root.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/02-permissions/introduction-to-linux-permissions",
      "/learn/02-permissions/user-permissions"
    ]
  },
  {
    "slug": "user-permissions",
    "title": "User permissions",
    "category": "Linux Permissions and Access Control",
    "categorySlug": "02-permissions",
    "description": "The owner permission bits control what the file owner can do.",
    "order": 3,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "permissions",
      "user"
    ],
    "content": "# User permissions\n\nThe owner permission bits control what the file owner can do.\n\n## Learning objectives\n- Understand the core idea behind user permissions.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nThe owner permission bits control what the file owner can do. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nstat -c '%A %U %n' /etc/ssh/sshd_config\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `stat` | Displays file metadata. |\n| `-c` | Custom format. |\n| `%A %U %n` | Mode, owner, name. |\n\n## Expected output (example / simulated)\n```text\n-rw------- root /etc/ssh/sshd_config\n```\n\n## How to interpret the output\n- Shows symbolic mode and owner.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Giving owner execute bit unnecessarily.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Grant only required permissions.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/02-permissions/file-ownership",
      "/learn/02-permissions/group-permissions"
    ]
  },
  {
    "slug": "group-permissions",
    "title": "Group permissions",
    "category": "Linux Permissions and Access Control",
    "categorySlug": "02-permissions",
    "description": "Group bits apply to users in the file's group.",
    "order": 4,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "permissions",
      "group"
    ],
    "content": "# Group permissions\n\nGroup bits apply to users in the file's group.\n\n## Learning objectives\n- Understand the core idea behind group permissions.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nGroup bits apply to users in the file's group. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nfind /srv -type f -perm -020 -ls\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `find` | Search files. |\n| `-perm -020` | Group write bit set. |\n| `-ls` | Detailed listing. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Finds group-writable files (example).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Ignoring group-writable shared files.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Limit group write access; use controlled shared groups.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/02-permissions/user-permissions",
      "/learn/02-permissions/read-write-execute"
    ]
  },
  {
    "slug": "read-write-execute",
    "title": "Read, write, and execute",
    "category": "Linux Permissions and Access Control",
    "categorySlug": "02-permissions",
    "description": "r reads, w modifies, x executes files or enters directories.",
    "order": 5,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "rwx"
    ],
    "content": "# Read, write, and execute\n\nr reads, w modifies, x executes files or enters directories.\n\n## Learning objectives\n- Understand the core idea behind read, write, and execute.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nr reads, w modifies, x executes files or enters directories. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nnamei -l /etc/ssh/sshd_config\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `namei` | Breaks down a path. |\n| `-l` | Long/mode output. |\n\n## Expected output (example / simulated)\n```text\ndrwxr-xr-x root root etc\n-rw------- root root sshd_config\n```\n\n## How to interpret the output\n- Shows permissions along a path.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Forgetting directories need execute to traverse.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Check directory execute bits when access fails.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/02-permissions/group-permissions",
      "/learn/02-permissions/understanding-chmod"
    ]
  },
  {
    "slug": "understanding-chmod",
    "title": "Understanding chmod",
    "category": "Linux Permissions and Access Control",
    "categorySlug": "02-permissions",
    "description": "chmod changes file permissions using symbolic or numeric modes.",
    "order": 6,
    "readingTime": 8,
    "difficulty": "Beginner",
    "tags": [
      "chmod"
    ],
    "content": "# Understanding chmod\n\nchmod changes file permissions using symbolic or numeric modes.\n\n## Learning objectives\n- Understand the core idea behind understanding chmod.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nchmod changes file permissions using symbolic or numeric modes. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nchmod 640 example.txt\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `chmod` | Change mode. |\n| `640` | rw-r-----. |\n| `example.txt` | Target file. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Sets owner read/write, group read, others none.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Using 777 to 'fix' access.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use least-privilege modes like 640/600.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/02-permissions/read-write-execute",
      "/learn/02-permissions/understanding-chown"
    ]
  },
  {
    "slug": "understanding-chown",
    "title": "Understanding chown",
    "category": "Linux Permissions and Access Control",
    "categorySlug": "02-permissions",
    "description": "chown changes file owner and/or group.",
    "order": 7,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "chown"
    ],
    "content": "# Understanding chown\n\nchown changes file owner and/or group.\n\n## Learning objectives\n- Understand the core idea behind understanding chown.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nchown changes file owner and/or group. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo chown root:root /etc/example.conf\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sudo` | Root needed for ownership changes. |\n| `chown` | Change owner. |\n| `root:root` | User:group. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Sets owner and group to root.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Changing ownership recursively without checking scope.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Target specific files and verify path.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/02-permissions/understanding-chmod",
      "/learn/02-permissions/understanding-umask"
    ]
  },
  {
    "slug": "understanding-umask",
    "title": "Understanding umask",
    "category": "Linux Permissions and Access Control",
    "categorySlug": "02-permissions",
    "description": "umask sets default permission bits removed from new files.",
    "order": 8,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "umask"
    ],
    "content": "# Understanding umask\n\numask sets default permission bits removed from new files.\n\n## Learning objectives\n- Understand the core idea behind understanding umask.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\numask sets default permission bits removed from new files. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\numask\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `umask` | Print or set default mask. |\n\n## Expected output (example / simulated)\n```text\n0022\n```\n\n## How to interpret the output\n- Shows current umask.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Using permissive umask on shared systems.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use restrictive umask (e.g., 027/077 where appropriate).\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/02-permissions/understanding-chown",
      "/learn/02-permissions/special-permissions"
    ]
  },
  {
    "slug": "special-permissions",
    "title": "Special permissions",
    "category": "Linux Permissions and Access Control",
    "categorySlug": "02-permissions",
    "description": "SUID, SGID, and sticky bits change execution or deletion behavior.",
    "order": 9,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "suid",
      "sgid",
      "sticky"
    ],
    "content": "# Special permissions\n\nSUID, SGID, and sticky bits change execution or deletion behavior.\n\n## Learning objectives\n- Understand the core idea behind special permissions.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nSUID, SGID, and sticky bits change execution or deletion behavior. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nfind / -perm -4000 -type f 2>/dev/null | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `find /` | Search filesystem. |\n| `-perm -4000` | SUID bit set. |\n| `2>/dev/null` | Hide permission errors. |\n| `head` | Limit output. |\n\n## Expected output (example / simulated)\n```text\n/usr/bin/passwd\n```\n\n## How to interpret the output\n- Lists SUID files (sample).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Ignoring unknown SUID binaries.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Review SUID/SGID files and remove unnecessary ones.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/02-permissions/understanding-umask",
      "/learn/02-permissions/secure-directory-permissions"
    ]
  },
  {
    "slug": "secure-directory-permissions",
    "title": "Secure directory permissions",
    "category": "Linux Permissions and Access Control",
    "categorySlug": "02-permissions",
    "description": "Directories need correct permissions to prevent unauthorized listing or modification.",
    "order": 10,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "directories"
    ],
    "content": "# Secure directory permissions\n\nDirectories need correct permissions to prevent unauthorized listing or modification.\n\n## Learning objectives\n- Understand the core idea behind secure directory permissions.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nDirectories need correct permissions to prevent unauthorized listing or modification. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nls -ld /home /tmp /var/log\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ls` | List. |\n| `-l` | Long. |\n| `-d` | Show directory itself. |\n\n## Expected output (example / simulated)\n```text\ndrwxr-xr-x ... /home\n```\n\n## How to interpret the output\n- Shows directory modes.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Making sensitive dirs world-writable.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Restrict sensitive directories; use sticky bit for /tmp.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/02-permissions/special-permissions",
      "/learn/02-permissions/protecting-sensitive-configuration-files"
    ]
  },
  {
    "slug": "protecting-sensitive-configuration-files",
    "title": "Protecting sensitive configuration files",
    "category": "Linux Permissions and Access Control",
    "categorySlug": "02-permissions",
    "description": "Config files may contain secrets and must be protected.",
    "order": 11,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "config",
      "secrets"
    ],
    "content": "# Protecting sensitive configuration files\n\nConfig files may contain secrets and must be protected.\n\n## Learning objectives\n- Understand the core idea behind protecting sensitive configuration files.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nConfig files may contain secrets and must be protected. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo find /etc -maxdepth 2 -type f -perm -o-rwx 2>/dev/null | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sudo` | Read protected dirs. |\n| `find /etc` | Search configs. |\n| `-perm -o-rwx` | Others have perms. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Finds world-readable/writable/etc config files (example).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Leaving private keys/config backups world-readable.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use 600/640 and root ownership for sensitive configs.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/02-permissions/secure-directory-permissions"
    ]
  },
  {
    "slug": "networking-fundamentals",
    "title": "Networking fundamentals",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "Networking connects services and clients; exposure must be intentional.",
    "order": 1,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "networking"
    ],
    "content": "# Networking fundamentals\n\nNetworking connects services and clients; exposure must be intentional.\n\n## Learning objectives\n- Understand the core idea behind networking fundamentals.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nNetworking connects services and clients; exposure must be intentional. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nip -brief addr\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ip` | Modern network tool. |\n| `-brief` | Compact output. |\n| `addr` | Addresses. |\n\n## Expected output (example / simulated)\n```text\nlo UP 127.0.0.1/8\neth0 UP 10.0.0.5/24\n```\n\n## How to interpret the output\n- Shows interfaces and addresses.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming a service is local-only without checking bind address.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Bind/admin services to localhost when possible.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/ip-addresses"
    ]
  },
  {
    "slug": "ip-addresses",
    "title": "IP addresses",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "IP addresses identify hosts on networks; private/public scope matters.",
    "order": 2,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "ip"
    ],
    "content": "# IP addresses\n\nIP addresses identify hosts on networks; private/public scope matters.\n\n## Learning objectives\n- Understand the core idea behind ip addresses.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nIP addresses identify hosts on networks; private/public scope matters. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nip addr show\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ip addr show` | Display addresses for interfaces. |\n\n## Expected output (example / simulated)\n```text\ninet 192.168.1.10/24 ...\n```\n\n## How to interpret the output\n- Shows detailed IP address info.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Exposing admin services on public IPs.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use firewall/VPC/private networks for admin services.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/networking-fundamentals",
      "/learn/03-networking/tcp-and-udp"
    ]
  },
  {
    "slug": "tcp-and-udp",
    "title": "TCP and UDP",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "TCP is connection-oriented; UDP is connectionless. Services choose based on needs.",
    "order": 3,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "tcp",
      "udp"
    ],
    "content": "# TCP and UDP\n\nTCP is connection-oriented; UDP is connectionless. Services choose based on needs.\n\n## Learning objectives\n- Understand the core idea behind tcp and udp.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nTCP is connection-oriented; UDP is connectionless. Services choose based on needs. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nss -tuln\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ss` | Socket statistics. |\n| `-t` | TCP. |\n| `-u` | UDP. |\n| `-l` | Listening. |\n| `-n` | Numeric ports. |\n\n## Expected output (example / simulated)\n```text\nLISTEN 0 128 0.0.0.0:22 ...\n```\n\n## How to interpret the output\n- Lists TCP/UDP listening sockets.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Opening ports without knowing protocol/service.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Only expose required protocols/ports.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/ip-addresses",
      "/learn/03-networking/ports-and-services"
    ]
  },
  {
    "slug": "ports-and-services",
    "title": "Ports and services",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "Ports identify services on a host; open ports map to processes.",
    "order": 4,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "ports"
    ],
    "content": "# Ports and services\n\nPorts identify services on a host; open ports map to processes.\n\n## Learning objectives\n- Understand the core idea behind ports and services.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nPorts identify services on a host; open ports map to processes. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ss -tulpen\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sudo` | May be needed to see process names. |\n| `ss` | Sockets. |\n| `-p` | Process. |\n| `-e` | Extended info. |\n| `-n` | Numeric. |\n\n## Expected output (example / simulated)\n```text\ntcp LISTEN 0 511 0.0.0.0:22 users:(\"sshd\",pid=700,fd=3)\n```\n\n## How to interpret the output\n- Shows listening ports with owning process.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming a port is safe because it's nonstandard.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Identify process and business need for every open port.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/tcp-and-udp",
      "/learn/03-networking/listening-ports"
    ]
  },
  {
    "slug": "listening-ports",
    "title": "Listening ports",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "Listening sockets accept inbound connections and define attack surface.",
    "order": 5,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "ports"
    ],
    "content": "# Listening ports\n\nListening sockets accept inbound connections and define attack surface.\n\n## Learning objectives\n- Understand the core idea behind listening ports.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nListening sockets accept inbound connections and define attack surface. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nss -lnt\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `-l` | Listening. |\n| `-n` | Numeric. |\n| `-t` | TCP only. |\n\n## Expected output (example / simulated)\n```text\nLISTEN 0 4096 127.0.0.1:5432\n```\n\n## How to interpret the output\n- Lists listening TCP sockets only.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Database listening on 0.0.0.0 unintentionally.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Bind databases to localhost/private interfaces.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/ports-and-services",
      "/learn/03-networking/understanding-dns"
    ]
  },
  {
    "slug": "understanding-dns",
    "title": "Understanding DNS",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "DNS maps names to IPs; misconfigurations can break services or route traffic wrongly.",
    "order": 6,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "dns"
    ],
    "content": "# Understanding DNS\n\nDNS maps names to IPs; misconfigurations can break services or route traffic wrongly.\n\n## Learning objectives\n- Understand the core idea behind understanding dns.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nDNS maps names to IPs; misconfigurations can break services or route traffic wrongly. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nresolvectl status\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `resolvectl` | Resolver control/status tool. |\n| `status` | Current DNS config. |\n\n## Expected output (example / simulated)\n```text\nDNS Servers: 1.1.1.1\n```\n\n## How to interpret the output\n- Shows DNS resolver status (systemd-resolved).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Hardcoding wrong DNS and ignoring failures.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use trusted resolvers and monitor DNS health.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/listening-ports",
      "/learn/03-networking/understanding-ssh-connections"
    ]
  },
  {
    "slug": "understanding-ssh-connections",
    "title": "Understanding SSH connections",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "SSH provides encrypted remote administration over TCP (default port 22).",
    "order": 7,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "ssh",
      "network"
    ],
    "content": "# Understanding SSH connections\n\nSSH provides encrypted remote administration over TCP (default port 22).\n\n## Learning objectives\n- Understand the core idea behind understanding ssh connections.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nSSH provides encrypted remote administration over TCP (default port 22). In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nssh -v user@server.example\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ssh` | SSH client. |\n| `-v` | Verbose output. |\n| `user@server.example` | Target account/host. |\n\n## Expected output (example / simulated)\n```text\ndebug1: Connecting to server.example [203.0.113.10] port 22.\n```\n\n## How to interpret the output\n- Connects with verbose debug (safe for troubleshooting).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Exposing SSH without protections.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use keys, firewall limits, and Fail2ban.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/understanding-dns",
      "/learn/03-networking/inspecting-network-interfaces"
    ]
  },
  {
    "slug": "inspecting-network-interfaces",
    "title": "Inspecting network interfaces",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "Interfaces show how the host is attached to networks.",
    "order": 8,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "interfaces"
    ],
    "content": "# Inspecting network interfaces\n\nInterfaces show how the host is attached to networks.\n\n## Learning objectives\n- Understand the core idea behind inspecting network interfaces.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nInterfaces show how the host is attached to networks. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nip link show\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ip link show` | Display link-layer interfaces. |\n\n## Expected output (example / simulated)\n```text\n2: eth0: <BROADCAST,MULTICAST,UP> ...\n```\n\n## How to interpret the output\n- Lists network interfaces and state.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Ignoring unexpected interfaces/tunnels.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Inventory interfaces and remove unknown ones.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/understanding-ssh-connections",
      "/learn/03-networking/using-ss"
    ]
  },
  {
    "slug": "using-ss",
    "title": "Using ss",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "ss is the modern tool for socket inspection.",
    "order": 9,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "ss"
    ],
    "content": "# Using ss\n\nss is the modern tool for socket inspection.\n\n## Learning objectives\n- Understand the core idea behind using ss.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nss is the modern tool for socket inspection. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nss -s\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ss` | Socket stats. |\n| `-s` | Summary. |\n\n## Expected output (example / simulated)\n```text\nTotal: 234 (kernel 0)\n```\n\n## How to interpret the output\n- Shows socket summary.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Using deprecated netstat scripts blindly.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Prefer ss for current Linux systems.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/inspecting-network-interfaces",
      "/learn/03-networking/using-ip"
    ]
  },
  {
    "slug": "using-ip",
    "title": "Using ip",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "The ip command manages/inspects routes, addresses, links, neighbors.",
    "order": 10,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "ip"
    ],
    "content": "# Using ip\n\nThe ip command manages/inspects routes, addresses, links, neighbors.\n\n## Learning objectives\n- Understand the core idea behind using ip.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nThe ip command manages/inspects routes, addresses, links, neighbors. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nip route\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ip route` | Display routes. |\n\n## Expected output (example / simulated)\n```text\ndefault via 10.0.0.1 dev eth0\n```\n\n## How to interpret the output\n- Shows routing table.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Misreading routes during network debugging.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Check routes before changing firewall/network settings.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/using-ss",
      "/learn/03-networking/using-curl"
    ]
  },
  {
    "slug": "using-curl",
    "title": "Using curl",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "curl tests HTTP/network endpoints from the command line.",
    "order": 11,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "curl",
      "http"
    ],
    "content": "# Using curl\n\ncurl tests HTTP/network endpoints from the command line.\n\n## Learning objectives\n- Understand the core idea behind using curl.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\ncurl tests HTTP/network endpoints from the command line. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\ncurl -I https://example.com\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `curl` | Transfer data. |\n| `-I` | HEAD request/headers only. |\n| `URL` | Target endpoint. |\n\n## Expected output (example / simulated)\n```text\nHTTP/2 200\n```\n\n## How to interpret the output\n- Fetches HTTP headers only.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Piping unknown scripts from curl to shell.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Inspect scripts/URLs before executing anything.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/using-ip",
      "/learn/03-networking/identifying-unnecessary-network-exposure"
    ]
  },
  {
    "slug": "identifying-unnecessary-network-exposure",
    "title": "Identifying unnecessary network exposure",
    "category": "Linux Networking",
    "categorySlug": "03-networking",
    "description": "A service should be reachable only by the networks that need it.",
    "order": 12,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "exposure",
      "hardening"
    ],
    "content": "# Identifying unnecessary network exposure\n\nA service should be reachable only by the networks that need it.\n\n## Learning objectives\n- Understand the core idea behind identifying unnecessary network exposure.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nA service should be reachable only by the networks that need it. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ss -tulpen | grep LISTEN\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `grep LISTEN` | Filters listening sockets. |\n\n## Expected output (example / simulated)\n```text\nLISTEN 0 128 0.0.0.0:6379 users:(\"redis-server\"...)\n```\n\n## How to interpret the output\n- Lists listening services for review.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Publicly exposing databases/admin panels.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Bind to localhost/private network and firewall.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/03-networking/using-curl"
    ]
  },
  {
    "slug": "what-is-ssh",
    "title": "What is SSH?",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "SSH is a secure protocol for remote login and command execution.",
    "order": 1,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "ssh"
    ],
    "content": "# What is SSH?\n\nSSH is a secure protocol for remote login and command execution.\n\n## Learning objectives\n- Understand the core idea behind what is ssh?.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nSSH is a secure protocol for remote login and command execution. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nssh user@host\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ssh` | Client. |\n| `user@host` | Account and target. |\n\n## Expected output (example / simulated)\n```text\nThe authenticity of host ...\n```\n\n## How to interpret the output\n- Starts an SSH connection.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Using telnet/unencrypted remote admin.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use SSH keys and hardened config.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/how-ssh-authentication-works"
    ]
  },
  {
    "slug": "how-ssh-authentication-works",
    "title": "How SSH authentication works",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "SSH negotiates encryption, verifies host keys, then authenticates the user.",
    "order": 2,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "ssh",
      "auth"
    ],
    "content": "# How SSH authentication works\n\nSSH negotiates encryption, verifies host keys, then authenticates the user.\n\n## Learning objectives\n- Understand the core idea behind how ssh authentication works.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nSSH negotiates encryption, verifies host keys, then authenticates the user. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nssh -o PreferredAuthentications=publickey user@host\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `-o PreferredAuthentications=publickey` | Prefer key auth. |\n\n## Expected output (example / simulated)\n```text\nAuthenticated with public key.\n```\n\n## How to interpret the output\n- Attempts key auth first.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Blindly accepting changed host keys.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Verify host key fingerprints out-of-band.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/what-is-ssh",
      "/learn/04-ssh-security/password-authentication"
    ]
  },
  {
    "slug": "password-authentication",
    "title": "Password authentication",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "Password auth is simple but vulnerable to brute force and leaks.",
    "order": 3,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "passwords"
    ],
    "content": "# Password authentication\n\nPassword auth is simple but vulnerable to brute force and leaks.\n\n## Learning objectives\n- Understand the core idea behind password authentication.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nPassword auth is simple but vulnerable to brute force and leaks. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo sshd -T | grep passwordauthentication\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sshd -T` | Test/print effective config. |\n| `grep passwordauthentication` | Filter setting. |\n\n## Expected output (example / simulated)\n```text\npasswordauthentication yes\n```\n\n## How to interpret the output\n- Shows effective password auth setting.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Disabling passwords before key access works.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Test key login in a second session first.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/how-ssh-authentication-works",
      "/learn/04-ssh-security/public-key-authentication"
    ]
  },
  {
    "slug": "public-key-authentication",
    "title": "Public key authentication",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "SSH keys use asymmetric cryptography and are stronger than passwords.",
    "order": 4,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "ssh-keys"
    ],
    "content": "# Public key authentication\n\nSSH keys use asymmetric cryptography and are stronger than passwords.\n\n## Learning objectives\n- Understand the core idea behind public key authentication.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nSSH keys use asymmetric cryptography and are stronger than passwords. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nssh-keygen -t ed25519 -C \"you@example.com\"\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ssh-keygen` | Key generator. |\n| `-t ed25519` | Key type. |\n| `-C` | Comment label. |\n\n## Expected output (example / simulated)\n```text\nYour identification has been saved in ~/.ssh/id_ed25519\n```\n\n## How to interpret the output\n- Generates a modern SSH key pair.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Sharing private keys.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Protect private keys with permissions/passphrase.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/password-authentication",
      "/learn/04-ssh-security/ssh-key-generation"
    ]
  },
  {
    "slug": "ssh-key-generation",
    "title": "SSH key generation",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "Create and store keys securely before switching server auth modes.",
    "order": 5,
    "readingTime": 8,
    "difficulty": "Beginner",
    "tags": [
      "ssh-keys"
    ],
    "content": "# SSH key generation\n\nCreate and store keys securely before switching server auth modes.\n\n## Learning objectives\n- Understand the core idea behind ssh key generation.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nCreate and store keys securely before switching server auth modes. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nls -l ~/.ssh\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ls -l ~/.ssh` | Shows key files and modes. |\n\n## Expected output (example / simulated)\n```text\n-rw------- 1 user user 411 id_ed25519\n```\n\n## How to interpret the output\n- Lists SSH key files/permissions.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Overwriting existing keys accidentally.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use unique filenames and backups.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/public-key-authentication",
      "/learn/04-ssh-security/ssh-configuration-files"
    ]
  },
  {
    "slug": "ssh-configuration-files",
    "title": "SSH configuration files",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "Client config (~/.ssh/config) and server config (/etc/ssh/sshd_config) control SSH behavior.",
    "order": 6,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "sshd_config"
    ],
    "content": "# SSH configuration files\n\nClient config (~/.ssh/config) and server config (/etc/ssh/sshd_config) control SSH behavior.\n\n## Learning objectives\n- Understand the core idea behind ssh configuration files.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nClient config (~/.ssh/config) and server config (/etc/ssh/sshd_config) control SSH behavior. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ls -l /etc/ssh/sshd_config\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sudo ls -l` | Inspect protected file. |\n\n## Expected output (example / simulated)\n```text\n-rw------- 1 root root 3424 /etc/ssh/sshd_config\n```\n\n## How to interpret the output\n- Shows server config permissions.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Editing wrong file (client vs server).\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Confirm which side you are configuring.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/ssh-key-generation",
      "/learn/04-ssh-security/understanding-sshd-config"
    ]
  },
  {
    "slug": "understanding-sshd-config",
    "title": "Understanding sshd_config",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "sshd_config sets server policy; always validate before reload.",
    "order": 7,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "sshd_config"
    ],
    "content": "# Understanding sshd_config\n\nsshd_config sets server policy; always validate before reload.\n\n## Learning objectives\n- Understand the core idea behind understanding sshd_config.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nsshd_config sets server policy; always validate before reload. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo sshd -t\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sshd` | SSH daemon. |\n| `-t` | Test config and exit. |\n\n## Expected output (example / simulated)\n```text\n# no output means syntax OK\n```\n\n## How to interpret the output\n- Tests SSH config syntax.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Applying broken config and restarting SSH.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Always run sshd -t before reload/restart.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/ssh-configuration-files",
      "/learn/04-ssh-security/disabling-root-ssh-login-safely"
    ]
  },
  {
    "slug": "disabling-root-ssh-login-safely",
    "title": "Disabling root SSH login safely",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "Disable direct root SSH login to reduce risk and improve accountability.",
    "order": 8,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "root",
      "ssh"
    ],
    "content": "# Disabling root SSH login safely\n\nDisable direct root SSH login to reduce risk and improve accountability.\n\n## Learning objectives\n- Understand the core idea behind disabling root ssh login safely.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nDisable direct root SSH login to reduce risk and improve accountability. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo sshd -T | grep permitrootlogin\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `grep permitrootlogin` | Find setting. |\n\n## Expected output (example / simulated)\n```text\npermitrootlogin no\n```\n\n## How to interpret the output\n- Checks effective PermitRootLogin.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Disabling root before sudo admin works.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Confirm sudo/admin access in another session.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/understanding-sshd-config",
      "/learn/04-ssh-security/restricting-ssh-users"
    ]
  },
  {
    "slug": "restricting-ssh-users",
    "title": "Restricting SSH users",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "Limit which users can SSH into a server.",
    "order": 9,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "allowusers"
    ],
    "content": "# Restricting SSH users\n\nLimit which users can SSH into a server.\n\n## Learning objectives\n- Understand the core idea behind restricting ssh users.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nLimit which users can SSH into a server. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo sshd -T | grep allowusers\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `grep allowusers` | Filter allowusers setting. |\n\n## Expected output (example / simulated)\n```text\nallowusers deploy admin\n```\n\n## How to interpret the output\n- Shows allowusers if configured.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Locking out all admins with typo.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Test config and keep backup session open.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/disabling-root-ssh-login-safely",
      "/learn/04-ssh-security/changing-ssh-settings-safely"
    ]
  },
  {
    "slug": "changing-ssh-settings-safely",
    "title": "Changing SSH settings safely",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "Use backups, validation, and a second session when changing remote access.",
    "order": 10,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "change-management"
    ],
    "content": "# Changing SSH settings safely\n\nUse backups, validation, and a second session when changing remote access.\n\n## Learning objectives\n- Understand the core idea behind changing ssh settings safely.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nUse backups, validation, and a second session when changing remote access. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `cp` | Copy file. |\n| `.bak` | Backup copy. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Backs up sshd config.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Editing without backup/rollback plan.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Backup, test, keep session, then reload.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/restricting-ssh-users",
      "/learn/04-ssh-security/testing-ssh-configuration"
    ]
  },
  {
    "slug": "testing-ssh-configuration",
    "title": "Testing SSH configuration",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "Validation catches syntax errors before they break access.",
    "order": 11,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "testing"
    ],
    "content": "# Testing SSH configuration\n\nValidation catches syntax errors before they break access.\n\n## Learning objectives\n- Understand the core idea behind testing ssh configuration.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nValidation catches syntax errors before they break access. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo sshd -t && echo OK\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sshd -t` | Syntax test. |\n| `&& echo OK` | Print success marker. |\n\n## Expected output (example / simulated)\n```text\nOK\n```\n\n## How to interpret the output\n- Tests config and prints OK on success.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Restarting before testing.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Always test then reload.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/changing-ssh-settings-safely",
      "/learn/04-ssh-security/ssh-security-best-practices"
    ]
  },
  {
    "slug": "ssh-security-best-practices",
    "title": "SSH security best practices",
    "category": "SSH Security",
    "categorySlug": "04-ssh-security",
    "description": "Combine keys, least privilege, firewalling, and monitoring for SSH defense.",
    "order": 12,
    "readingTime": 8,
    "difficulty": "Beginner",
    "tags": [
      "best-practices"
    ],
    "content": "# SSH security best practices\n\nCombine keys, least privilege, firewalling, and monitoring for SSH defense.\n\n## Learning objectives\n- Understand the core idea behind ssh security best practices.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nCombine keys, least privilege, firewalling, and monitoring for SSH defense. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo systemctl status ssh\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `systemctl status ssh` | Shows service health. |\n\n## Expected output (example / simulated)\n```text\nActive: active (running)\n```\n\n## How to interpret the output\n- Checks SSH service status.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Relying on one control only.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use layered controls and auditing.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/04-ssh-security/testing-ssh-configuration"
    ]
  },
  {
    "slug": "what-is-a-firewall",
    "title": "What is a firewall?",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "A firewall filters network traffic based on rules.",
    "order": 1,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "firewall"
    ],
    "content": "# What is a firewall?\n\nA firewall filters network traffic based on rules.\n\n## Learning objectives\n- Understand the core idea behind what is a firewall?.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nA firewall filters network traffic based on rules. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ufw status verbose\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sudo` | Firewall status may require root. |\n| `ufw` | Uncomplicated Firewall. |\n| `status verbose` | Detailed status. |\n\n## Expected output (example / simulated)\n```text\nStatus: inactive\n```\n\n## How to interpret the output\n- Shows UFW status and defaults.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming cloud firewall means host firewall unnecessary.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use layered defenses where appropriate.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/why-servers-need-firewalls"
    ]
  },
  {
    "slug": "why-servers-need-firewalls",
    "title": "Why servers need firewalls",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "Firewalls reduce accidental exposure and limit attack surface.",
    "order": 2,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "exposure"
    ],
    "content": "# Why servers need firewalls\n\nFirewalls reduce accidental exposure and limit attack surface.\n\n## Learning objectives\n- Understand the core idea behind why servers need firewalls.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nFirewalls reduce accidental exposure and limit attack surface. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nss -tuln\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ss -tuln` | List listening sockets. |\n\n## Expected output (example / simulated)\n```text\nLISTEN 0 128 0.0.0.0:22\n```\n\n## How to interpret the output\n- See what is listening before deciding firewall rules.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Opening ports first, thinking later.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Start from inventory then allow only needed ports.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/what-is-a-firewall",
      "/learn/05-firewall/incoming-and-outgoing-traffic"
    ]
  },
  {
    "slug": "incoming-and-outgoing-traffic",
    "title": "Incoming and outgoing traffic",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "Inbound rules protect services; outbound rules can limit exfiltration/mistakes.",
    "order": 3,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "traffic"
    ],
    "content": "# Incoming and outgoing traffic\n\nInbound rules protect services; outbound rules can limit exfiltration/mistakes.\n\n## Learning objectives\n- Understand the core idea behind incoming and outgoing traffic.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nInbound rules protect services; outbound rules can limit exfiltration/mistakes. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ufw default deny incoming\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ufw default` | Set default policy. |\n| `deny incoming` | Block unsolicited inbound. |\n\n## Expected output (example / simulated)\n```text\nDefault incoming policy changed to 'deny'\n```\n\n## How to interpret the output\n- Sets default deny for incoming.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Blocking outgoing blindly and breaking updates.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Understand impact before restricting outbound.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/why-servers-need-firewalls",
      "/learn/05-firewall/default-deny-policies"
    ]
  },
  {
    "slug": "default-deny-policies",
    "title": "Default deny policies",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "Default deny means only explicitly allowed traffic is accepted.",
    "order": 4,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "policy"
    ],
    "content": "# Default deny policies\n\nDefault deny means only explicitly allowed traffic is accepted.\n\n## Learning objectives\n- Understand the core idea behind default deny policies.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nDefault deny means only explicitly allowed traffic is accepted. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ufw default allow outgoing\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `allow outgoing` | Permits outbound connections. |\n\n## Expected output (example / simulated)\n```text\nDefault outgoing policy changed to 'allow'\n```\n\n## How to interpret the output\n- Allows outgoing by default.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- No default policy documentation.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Document firewall intent and exceptions.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/incoming-and-outgoing-traffic",
      "/learn/05-firewall/understanding-ufw"
    ]
  },
  {
    "slug": "understanding-ufw",
    "title": "Understanding UFW",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "UFW is a user-friendly frontend for iptables/nftables on Ubuntu.",
    "order": 5,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "ufw"
    ],
    "content": "# Understanding UFW\n\nUFW is a user-friendly frontend for iptables/nftables on Ubuntu.\n\n## Learning objectives\n- Understand the core idea behind understanding ufw.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nUFW is a user-friendly frontend for iptables/nftables on Ubuntu. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nufw --version\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ufw --version` | Version info. |\n\n## Expected output (example / simulated)\n```text\nufw 0.36.2\n```\n\n## How to interpret the output\n- Shows UFW version.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Editing raw iptables and UFW at same time without care.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Pick one management approach and be consistent.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/default-deny-policies",
      "/learn/05-firewall/installing-ufw"
    ]
  },
  {
    "slug": "installing-ufw",
    "title": "Installing UFW",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "Install UFW from trusted repositories.",
    "order": 6,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "install"
    ],
    "content": "# Installing UFW\n\nInstall UFW from trusted repositories.\n\n## Learning objectives\n- Understand the core idea behind installing ufw.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nInstall UFW from trusted repositories. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo apt install ufw -y\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `apt install` | Install package. |\n| `-y` | Auto-confirm (use carefully). |\n\n## Expected output (example / simulated)\n```text\nufw is already the newest version\n```\n\n## How to interpret the output\n- Installs UFW.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Installing during an incident without change control.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Install and configure during planned maintenance.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/understanding-ufw",
      "/learn/05-firewall/checking-firewall-status"
    ]
  },
  {
    "slug": "checking-firewall-status",
    "title": "Checking firewall status",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "Always check status before and after changes.",
    "order": 7,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "status"
    ],
    "content": "# Checking firewall status\n\nAlways check status before and after changes.\n\n## Learning objectives\n- Understand the core idea behind checking firewall status.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nAlways check status before and after changes. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ufw status numbered\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `status numbered` | Useful for deleting specific rules. |\n\n## Expected output (example / simulated)\n```text\nStatus: active\n[ 1] 22/tcp ALLOW IN Anywhere\n```\n\n## How to interpret the output\n- Shows rules with numbers.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming active means correctly configured.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Review actual rules, not just active state.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/installing-ufw",
      "/learn/05-firewall/allowing-ssh"
    ]
  },
  {
    "slug": "allowing-ssh",
    "title": "Allowing SSH",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "Allow SSH before enabling firewall on remote systems to avoid lockout.",
    "order": 8,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "ssh",
      "ufw"
    ],
    "content": "# Allowing SSH\n\nAllow SSH before enabling firewall on remote systems to avoid lockout.\n\n## Learning objectives\n- Understand the core idea behind allowing ssh.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nAllow SSH before enabling firewall on remote systems to avoid lockout. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ufw allow OpenSSH\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `allow OpenSSH` | Uses UFW app profile for SSH. |\n\n## Expected output (example / simulated)\n```text\nRules updated\n```\n\n## How to interpret the output\n- Allows SSH using app profile.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Enabling UFW before allowing SSH on remote VPS.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Allow SSH first, verify, then enable.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/checking-firewall-status",
      "/learn/05-firewall/allowing-http-and-https"
    ]
  },
  {
    "slug": "allowing-http-and-https",
    "title": "Allowing HTTP and HTTPS",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "Web servers need ports 80/443 when serving public traffic.",
    "order": 9,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "web"
    ],
    "content": "# Allowing HTTP and HTTPS\n\nWeb servers need ports 80/443 when serving public traffic.\n\n## Learning objectives\n- Understand the core idea behind allowing http and https.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nWeb servers need ports 80/443 when serving public traffic. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ufw allow 80/tcp && sudo ufw allow 443/tcp\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `80/tcp` | HTTP. |\n| `443/tcp` | HTTPS. |\n\n## Expected output (example / simulated)\n```text\nRules updated\n```\n\n## How to interpret the output\n- Allows web traffic.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Opening 80/443 on non-web servers.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Only allow ports required by actual services.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/allowing-ssh",
      "/learn/05-firewall/blocking-unnecessary-ports"
    ]
  },
  {
    "slug": "blocking-unnecessary-ports",
    "title": "Blocking unnecessary ports",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "Remove allow rules for services you don't need.",
    "order": 10,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "hardening"
    ],
    "content": "# Blocking unnecessary ports\n\nRemove allow rules for services you don't need.\n\n## Learning objectives\n- Understand the core idea behind blocking unnecessary ports.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nRemove allow rules for services you don't need. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ufw delete allow 8080/tcp\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `delete allow 8080/tcp` | Removes matching rule. |\n\n## Expected output (example / simulated)\n```text\nRule deleted\n```\n\n## How to interpret the output\n- Deletes a specific allow rule.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Deleting the wrong rule remotely.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use numbered rules and confirm before deleting.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/allowing-http-and-https",
      "/learn/05-firewall/managing-firewall-rules"
    ]
  },
  {
    "slug": "managing-firewall-rules",
    "title": "Managing firewall rules",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "Manage rules deliberately and keep them minimal.",
    "order": 11,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "rules"
    ],
    "content": "# Managing firewall rules\n\nManage rules deliberately and keep them minimal.\n\n## Learning objectives\n- Understand the core idea behind managing firewall rules.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nManage rules deliberately and keep them minimal. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ufw show added\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `show added` | Displays added rules. |\n\n## Expected output (example / simulated)\n```text\nAdded user rules...\n```\n\n## How to interpret the output\n- Shows rules added by user.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Accumulating stale rules.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Review rules periodically.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/blocking-unnecessary-ports",
      "/learn/05-firewall/firewall-troubleshooting"
    ]
  },
  {
    "slug": "firewall-troubleshooting",
    "title": "Firewall troubleshooting",
    "category": "Firewall Security",
    "categorySlug": "05-firewall",
    "description": "Troubleshoot by checking status, logs, and rule order.",
    "order": 12,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "troubleshooting"
    ],
    "content": "# Firewall troubleshooting\n\nTroubleshoot by checking status, logs, and rule order.\n\n## Learning objectives\n- Understand the core idea behind firewall troubleshooting.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nTroubleshoot by checking status, logs, and rule order. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ufw status verbose\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `status verbose` | Detailed view. |\n\n## Expected output (example / simulated)\n```text\nDefault: deny (incoming), allow (outgoing)\n```\n\n## How to interpret the output\n- Confirms defaults and active rules.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Disabling firewall entirely as first fix.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Identify the exact blocked flow and adjust narrowly.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/05-firewall/managing-firewall-rules"
    ]
  },
  {
    "slug": "what-is-brute-force",
    "title": "What is brute-force authentication?",
    "category": "Fail2ban and Intrusion Protection",
    "categorySlug": "06-fail2ban",
    "description": "Brute force tries many passwords/keys until one works.",
    "order": 1,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "brute-force"
    ],
    "content": "# What is brute-force authentication?\n\nBrute force tries many passwords/keys until one works.\n\n## Learning objectives\n- Understand the core idea behind what is brute-force authentication?.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nBrute force tries many passwords/keys until one works. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo grep 'Failed password' /var/log/auth.log | tail\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `grep 'Failed password'` | Filter failed attempts. |\n| `tail` | Show last lines. |\n\n## Expected output (example / simulated)\n```text\nFailed password for invalid user admin from 203.0.113.50 ...\n```\n\n## How to interpret the output\n- Shows recent failed password attempts (Debian/Ubuntu).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Ignoring repeated failures.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Monitor logs and enforce key-based auth + bans.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/06-fail2ban/understanding-failed-login-attempts"
    ]
  },
  {
    "slug": "understanding-failed-login-attempts",
    "title": "Understanding failed login attempts",
    "category": "Fail2ban and Intrusion Protection",
    "categorySlug": "06-fail2ban",
    "description": "Failed logins can indicate typos, misconfig, or attacks.",
    "order": 2,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "logs"
    ],
    "content": "# Understanding failed login attempts\n\nFailed logins can indicate typos, misconfig, or attacks.\n\n## Learning objectives\n- Understand the core idea behind understanding failed login attempts.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nFailed logins can indicate typos, misconfig, or attacks. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo lastb -n 10\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `lastb` | Bad logins. |\n| `-n 10` | Last 10. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Shows recent bad login attempts (if enabled).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming all failures are attacks.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Correlate source, volume, usernames, timing.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/06-fail2ban/what-is-brute-force",
      "/learn/06-fail2ban/what-is-fail2ban"
    ]
  },
  {
    "slug": "what-is-fail2ban",
    "title": "What is Fail2ban?",
    "category": "Fail2ban and Intrusion Protection",
    "categorySlug": "06-fail2ban",
    "description": "Fail2ban scans logs and bans IPs that show malicious patterns.",
    "order": 3,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "fail2ban"
    ],
    "content": "# What is Fail2ban?\n\nFail2ban scans logs and bans IPs that show malicious patterns.\n\n## Learning objectives\n- Understand the core idea behind what is fail2ban?.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nFail2ban scans logs and bans IPs that show malicious patterns. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nfail2ban-client --version\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `fail2ban-client` | Fail2ban CLI. |\n| `--version` | Version. |\n\n## Expected output (example / simulated)\n```text\nFail2Ban v1.0.2\n```\n\n## How to interpret the output\n- Shows Fail2ban version.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Relying on Fail2ban as only defense.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use with SSH hardening and firewall.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/06-fail2ban/understanding-failed-login-attempts",
      "/learn/06-fail2ban/installing-fail2ban"
    ]
  },
  {
    "slug": "installing-fail2ban",
    "title": "Installing Fail2ban",
    "category": "Fail2ban and Intrusion Protection",
    "categorySlug": "06-fail2ban",
    "description": "Install Fail2ban from distro packages.",
    "order": 4,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "install"
    ],
    "content": "# Installing Fail2ban\n\nInstall Fail2ban from distro packages.\n\n## Learning objectives\n- Understand the core idea behind installing fail2ban.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nInstall Fail2ban from distro packages. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo apt install fail2ban -y\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `apt install fail2ban` | Install package. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Installs Fail2ban.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Editing default jail.conf directly.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use jail.local overrides.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/06-fail2ban/what-is-fail2ban",
      "/learn/06-fail2ban/understanding-jail-configuration"
    ]
  },
  {
    "slug": "understanding-jail-configuration",
    "title": "Understanding jail configuration",
    "category": "Fail2ban and Intrusion Protection",
    "categorySlug": "06-fail2ban",
    "description": "Jails define which logs to watch and what ban action to take.",
    "order": 5,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "jail"
    ],
    "content": "# Understanding jail configuration\n\nJails define which logs to watch and what ban action to take.\n\n## Learning objectives\n- Understand the core idea behind understanding jail configuration.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nJails define which logs to watch and what ban action to take. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo test -f /etc/fail2ban/jail.local && echo exists\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `test -f` | File exists. |\n| `&& echo exists` | Print marker. |\n\n## Expected output (example / simulated)\n```text\nexists\n```\n\n## How to interpret the output\n- Checks for local override.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Copying random jail configs without understanding.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Start small: protect sshd with sane thresholds.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/06-fail2ban/installing-fail2ban",
      "/learn/06-fail2ban/protecting-ssh-with-fail2ban"
    ]
  },
  {
    "slug": "protecting-ssh-with-fail2ban",
    "title": "Protecting SSH with Fail2ban",
    "category": "Fail2ban and Intrusion Protection",
    "categorySlug": "06-fail2ban",
    "description": "An sshd jail bans IPs with repeated SSH auth failures.",
    "order": 6,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "sshd-jail"
    ],
    "content": "# Protecting SSH with Fail2ban\n\nAn sshd jail bans IPs with repeated SSH auth failures.\n\n## Learning objectives\n- Understand the core idea behind protecting ssh with fail2ban.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nAn sshd jail bans IPs with repeated SSH auth failures. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo fail2ban-client status sshd\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `status sshd` | Jail details. |\n\n## Expected output (example / simulated)\n```text\nStatus for the jail: sshd |-| Currently banned: 1\n```\n\n## How to interpret the output\n- Shows sshd jail status.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Banning your own IP with no recovery.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Set sane maxretry/findtime and keep console/VPN access.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/06-fail2ban/understanding-jail-configuration",
      "/learn/06-fail2ban/understanding-ban-thresholds"
    ]
  },
  {
    "slug": "understanding-ban-thresholds",
    "title": "Understanding ban thresholds",
    "category": "Fail2ban and Intrusion Protection",
    "categorySlug": "06-fail2ban",
    "description": "maxretry/findtime/bantime control sensitivity and ban duration.",
    "order": 7,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "maxretry",
      "bantime"
    ],
    "content": "# Understanding ban thresholds\n\nmaxretry/findtime/bantime control sensitivity and ban duration.\n\n## Learning objectives\n- Understand the core idea behind understanding ban thresholds.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nmaxretry/findtime/bantime control sensitivity and ban duration. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo fail2ban-client get sshd maxretry\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `get sshd maxretry` | Read jail setting. |\n\n## Expected output (example / simulated)\n```text\n3\n```\n\n## How to interpret the output\n- Shows maxretry for sshd jail.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Setting overly aggressive bans.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Tune based on real traffic and lockout risk.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/06-fail2ban/protecting-ssh-with-fail2ban",
      "/learn/06-fail2ban/checking-fail2ban-status"
    ]
  },
  {
    "slug": "checking-fail2ban-status",
    "title": "Checking Fail2ban status",
    "category": "Fail2ban and Intrusion Protection",
    "categorySlug": "06-fail2ban",
    "description": "Check service and jail health.",
    "order": 8,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "status"
    ],
    "content": "# Checking Fail2ban status\n\nCheck service and jail health.\n\n## Learning objectives\n- Understand the core idea behind checking fail2ban status.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nCheck service and jail health. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo systemctl status fail2ban --no-pager\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `systemctl status` | Service status. |\n| `--no-pager` | Plain output. |\n\n## Expected output (example / simulated)\n```text\nActive: active (running)\n```\n\n## How to interpret the output\n- Shows Fail2ban service state.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming installed means active.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Verify enabled and running.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/06-fail2ban/understanding-ban-thresholds",
      "/learn/06-fail2ban/unbanning-legitimate-users"
    ]
  },
  {
    "slug": "unbanning-legitimate-users",
    "title": "Unbanning legitimate users",
    "category": "Fail2ban and Intrusion Protection",
    "categorySlug": "06-fail2ban",
    "description": "Sometimes real users get banned; know the safe recovery command.",
    "order": 9,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "unban"
    ],
    "content": "# Unbanning legitimate users\n\nSometimes real users get banned; know the safe recovery command.\n\n## Learning objectives\n- Understand the core idea behind unbanning legitimate users.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nSometimes real users get banned; know the safe recovery command. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo fail2ban-client set sshd unbanip 203.0.113.10\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `set sshd unbanip` | Unban command. |\n| `IP` | Target address. |\n\n## Expected output (example / simulated)\n```text\n1\n```\n\n## How to interpret the output\n- Unbans an IP from sshd jail.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Whitelisting broad ranges carelessly.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Unban specific IPs and fix root cause.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/06-fail2ban/checking-fail2ban-status",
      "/learn/06-fail2ban/understanding-fail2ban-logs"
    ]
  },
  {
    "slug": "understanding-fail2ban-logs",
    "title": "Understanding Fail2ban logs",
    "category": "Fail2ban and Intrusion Protection",
    "categorySlug": "06-fail2ban",
    "description": "Fail2ban logs show bans/unbans and jail actions.",
    "order": 10,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "logs"
    ],
    "content": "# Understanding Fail2ban logs\n\nFail2ban logs show bans/unbans and jail actions.\n\n## Learning objectives\n- Understand the core idea behind understanding fail2ban logs.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nFail2ban logs show bans/unbans and jail actions. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo tail -n 20 /var/log/fail2ban.log\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `tail -n 20` | Last 20 lines. |\n\n## Expected output (example / simulated)\n```text\nFound 203.0.113.50 - 2026-04-10 12:00:00\n```\n\n## How to interpret the output\n- Shows recent Fail2ban log lines.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Ignoring timezone/log rotation context.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Correlate with auth logs and system time.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/06-fail2ban/unbanning-legitimate-users"
    ]
  },
  {
    "slug": "why-updates-matter",
    "title": "Why updates matter",
    "category": "Security Updates and Patch Management",
    "categorySlug": "07-security-updates",
    "description": "Updates fix known vulnerabilities and stability bugs.",
    "order": 1,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "patching"
    ],
    "content": "# Why updates matter\n\nUpdates fix known vulnerabilities and stability bugs.\n\n## Learning objectives\n- Understand the core idea behind why updates matter.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nUpdates fix known vulnerabilities and stability bugs. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\napt list --upgradable 2>/dev/null | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `apt list --upgradable` | List upgrade candidates. |\n\n## Expected output (example / simulated)\n```text\nopenssl/noble-updates ...\n```\n\n## How to interpret the output\n- Shows pending upgrades (sample).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Delaying critical security patches indefinitely.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use a regular patch schedule.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/07-security-updates/understanding-vulnerabilities"
    ]
  },
  {
    "slug": "understanding-vulnerabilities",
    "title": "Understanding vulnerabilities",
    "category": "Security Updates and Patch Management",
    "categorySlug": "07-security-updates",
    "description": "A vulnerability is a weakness that can be exploited; patches reduce exposure.",
    "order": 2,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "cve"
    ],
    "content": "# Understanding vulnerabilities\n\nA vulnerability is a weakness that can be exploited; patches reduce exposure.\n\n## Learning objectives\n- Understand the core idea behind understanding vulnerabilities.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nA vulnerability is a weakness that can be exploited; patches reduce exposure. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npro --version 2>/dev/null || echo 'pro not installed'\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `pro --version` | Ubuntu Pro client version. |\n\n## Expected output (example / simulated)\n```text\npro not installed\n```\n\n## How to interpret the output\n- Checks Ubuntu Pro client presence (optional).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming no CVE means safe forever.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Track advisories and patch regularly.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/07-security-updates/why-updates-matter",
      "/learn/07-security-updates/ubuntu-package-management"
    ]
  },
  {
    "slug": "ubuntu-package-management",
    "title": "Ubuntu package management",
    "category": "Security Updates and Patch Management",
    "categorySlug": "07-security-updates",
    "description": "APT manages packages from configured repositories.",
    "order": 3,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "apt"
    ],
    "content": "# Ubuntu package management\n\nAPT manages packages from configured repositories.\n\n## Learning objectives\n- Understand the core idea behind ubuntu package management.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nAPT manages packages from configured repositories. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\napt-cache policy openssh-server | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `apt-cache policy` | Version/policy info. |\n| `openssh-server` | Package name. |\n\n## Expected output (example / simulated)\n```text\nInstalled: 1:9.6p1...\n```\n\n## How to interpret the output\n- Shows installed/candidate versions.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Installing packages from untrusted repos.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use signed official repositories.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/07-security-updates/understanding-vulnerabilities",
      "/learn/07-security-updates/updating-package-lists"
    ]
  },
  {
    "slug": "updating-package-lists",
    "title": "Updating package lists",
    "category": "Security Updates and Patch Management",
    "categorySlug": "07-security-updates",
    "description": "apt update refreshes metadata; it does not upgrade packages.",
    "order": 4,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "apt-update"
    ],
    "content": "# Updating package lists\n\napt update refreshes metadata; it does not upgrade packages.\n\n## Learning objectives\n- Understand the core idea behind updating package lists.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\napt update refreshes metadata; it does not upgrade packages. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo apt update\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sudo apt update` | Update metadata. |\n\n## Expected output (example / simulated)\n```text\nReading package lists... Done\n```\n\n## How to interpret the output\n- Refreshes package lists.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Thinking apt update upgrades software.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Run apt update, review, then upgrade.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/07-security-updates/ubuntu-package-management",
      "/learn/07-security-updates/upgrading-installed-packages"
    ]
  },
  {
    "slug": "upgrading-installed-packages",
    "title": "Upgrading installed packages",
    "category": "Security Updates and Patch Management",
    "categorySlug": "07-security-updates",
    "description": "Upgrades install newer package versions.",
    "order": 5,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "apt-upgrade"
    ],
    "content": "# Upgrading installed packages\n\nUpgrades install newer package versions.\n\n## Learning objectives\n- Understand the core idea behind upgrading installed packages.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nUpgrades install newer package versions. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo apt upgrade --dry-run\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `--dry-run` | Show actions without changing system. |\n\n## Expected output (example / simulated)\n```text\nInst libc6 ...\n```\n\n## How to interpret the output\n- Simulates upgrade without applying.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Running upgrades on production without window/backup.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use dry-run and maintenance planning.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/07-security-updates/updating-package-lists",
      "/learn/07-security-updates/understanding-unattended-upgrades"
    ]
  },
  {
    "slug": "understanding-unattended-upgrades",
    "title": "Understanding unattended-upgrades",
    "category": "Security Updates and Patch Management",
    "categorySlug": "07-security-updates",
    "description": "Automatic security updates can reduce patch delay.",
    "order": 6,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "automation"
    ],
    "content": "# Understanding unattended-upgrades\n\nAutomatic security updates can reduce patch delay.\n\n## Learning objectives\n- Understand the core idea behind understanding unattended-upgrades.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nAutomatic security updates can reduce patch delay. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsystemctl status unattended-upgrades --no-pager 2>/dev/null | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `systemctl status` | Service state. |\n\n## Expected output (example / simulated)\n```text\nActive: active (running)\n```\n\n## How to interpret the output\n- Checks service status.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Enabling auto-reboot blindly on critical servers.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Configure reboot policy consciously.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/07-security-updates/upgrading-installed-packages",
      "/learn/07-security-updates/security-update-policies"
    ]
  },
  {
    "slug": "security-update-policies",
    "title": "Security update policies",
    "category": "Security Updates and Patch Management",
    "categorySlug": "07-security-updates",
    "description": "Define what updates auto-apply, when, and who approves.",
    "order": 7,
    "readingTime": 6,
    "difficulty": "Intermediate",
    "tags": [
      "policy"
    ],
    "content": "# Security update policies\n\nDefine what updates auto-apply, when, and who approves.\n\n## Learning objectives\n- Understand the core idea behind security update policies.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nDefine what updates auto-apply, when, and who approves. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\ncat /etc/apt/apt.conf.d/20auto-upgrades 2>/dev/null\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `cat` | Print config. |\n\n## Expected output (example / simulated)\n```text\nAPT::Periodic::Update-Package-Lists \"1\";\n```\n\n## How to interpret the output\n- Shows auto-upgrade settings if present.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- No documented patch policy.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Document and test update policy.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/07-security-updates/understanding-unattended-upgrades",
      "/learn/07-security-updates/reboot-management"
    ]
  },
  {
    "slug": "reboot-management",
    "title": "Reboot management",
    "category": "Security Updates and Patch Management",
    "categorySlug": "07-security-updates",
    "description": "Kernel/libc updates may require reboot.",
    "order": 8,
    "readingTime": 6,
    "difficulty": "Intermediate",
    "tags": [
      "reboot"
    ],
    "content": "# Reboot management\n\nKernel/libc updates may require reboot.\n\n## Learning objectives\n- Understand the core idea behind reboot management.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nKernel/libc updates may require reboot. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\ntest -f /var/run/reboot-required && echo reboot-required || echo no-reboot-required\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `test -f /var/run/reboot-required` | Reboot flag file. |\n\n## Expected output (example / simulated)\n```text\nno-reboot-required\n```\n\n## How to interpret the output\n- Checks reboot flag on Ubuntu.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Rebooting without notifying stakeholders.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Schedule and communicate reboots.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/07-security-updates/security-update-policies",
      "/learn/07-security-updates/verifying-installed-updates"
    ]
  },
  {
    "slug": "verifying-installed-updates",
    "title": "Verifying installed updates",
    "category": "Security Updates and Patch Management",
    "categorySlug": "07-security-updates",
    "description": "Verify package versions after patching.",
    "order": 9,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "verification"
    ],
    "content": "# Verifying installed updates\n\nVerify package versions after patching.\n\n## Learning objectives\n- Understand the core idea behind verifying installed updates.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nVerify package versions after patching. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\ndpkg -l openssh-server | tail -n 1\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `dpkg -l` | List package status. |\n\n## Expected output (example / simulated)\n```text\nii  openssh-server ...\n```\n\n## How to interpret the output\n- Shows installed openssh-server package status.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming update succeeded without verification.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Verify versions and service health after updates.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/07-security-updates/reboot-management"
    ]
  },
  {
    "slug": "what-are-linux-logs",
    "title": "What are Linux logs?",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "Logs record system and application events for troubleshooting and security.",
    "order": 1,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "logs"
    ],
    "content": "# What are Linux logs?\n\nLogs record system and application events for troubleshooting and security.\n\n## Learning objectives\n- Understand the core idea behind what are linux logs?.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nLogs record system and application events for troubleshooting and security. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nls /var/log | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ls /var/log` | Show log directory. |\n\n## Expected output (example / simulated)\n```text\nauth.log\nsyslog\nkern.log\n```\n\n## How to interpret the output\n- Lists common log files.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Deleting logs to 'clean up'.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Preserve and rotate logs securely.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/understanding-var-log"
    ]
  },
  {
    "slug": "understanding-var-log",
    "title": "Understanding /var/log",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "/var/log contains many traditional log files; paths vary by distro.",
    "order": 2,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "/var/log"
    ],
    "content": "# Understanding /var/log\n\n/var/log contains many traditional log files; paths vary by distro.\n\n## Learning objectives\n- Understand the core idea behind understanding /var/log.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\n/var/log contains many traditional log files; paths vary by distro. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\ndu -sh /var/log 2>/dev/null\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `du -sh` | Disk usage summary. |\n\n## Expected output (example / simulated)\n```text\n120M\t/var/log\n```\n\n## How to interpret the output\n- Shows log directory size.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Ignoring log growth until disk full.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Configure log rotation and monitoring.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/what-are-linux-logs",
      "/learn/08-logging/authentication-logs"
    ]
  },
  {
    "slug": "authentication-logs",
    "title": "Authentication logs",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "Auth logs record logins, sudo, SSH, and authentication failures.",
    "order": 3,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "auth.log"
    ],
    "content": "# Authentication logs\n\nAuth logs record logins, sudo, SSH, and authentication failures.\n\n## Learning objectives\n- Understand the core idea behind authentication logs.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nAuth logs record logins, sudo, SSH, and authentication failures. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo tail -n 20 /var/log/auth.log\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `tail -n 20` | Last 20 lines. |\n\n## Expected output (example / simulated)\n```text\nAccepted publickey for user ...\n```\n\n## How to interpret the output\n- Shows recent auth events (Ubuntu/Debian).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming auth.log exists on all distros.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- On some systems use journalctl -u ssh/sshd.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/understanding-var-log",
      "/learn/08-logging/understanding-journalctl"
    ]
  },
  {
    "slug": "understanding-journalctl",
    "title": "Understanding journalctl",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "journalctl queries systemd's journal.",
    "order": 4,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "journald"
    ],
    "content": "# Understanding journalctl\n\njournalctl queries systemd's journal.\n\n## Learning objectives\n- Understand the core idea behind understanding journalctl.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\njournalctl queries systemd's journal. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo journalctl -n 20 --no-pager\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `-n 20` | Last 20. |\n| `--no-pager` | Direct output. |\n\n## Expected output (example / simulated)\n```text\nApr 10 10:00:01 host sshd[123]: ...\n```\n\n## How to interpret the output\n- Shows last 20 journal entries.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Running huge journal queries on busy systems.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Filter by unit/time/priority.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/authentication-logs",
      "/learn/08-logging/monitoring-ssh-authentication"
    ]
  },
  {
    "slug": "monitoring-ssh-authentication",
    "title": "Monitoring SSH authentication",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "Monitor SSH logs for failures and unexpected successes.",
    "order": 5,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "ssh",
      "logs"
    ],
    "content": "# Monitoring SSH authentication\n\nMonitor SSH logs for failures and unexpected successes.\n\n## Learning objectives\n- Understand the core idea behind monitoring ssh authentication.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nMonitor SSH logs for failures and unexpected successes. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo journalctl -u ssh --since '1 hour ago' --no-pager | tail\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `-u ssh` | SSH unit. |\n| `--since '1 hour ago'` | Time filter. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Shows recent SSH logs.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Looking only at failures.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Also review unexpected successful logins.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/understanding-journalctl",
      "/learn/08-logging/failed-login-investigation"
    ]
  },
  {
    "slug": "failed-login-investigation",
    "title": "Failed login investigation",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "Investigate source IPs, usernames, timing, and volume.",
    "order": 6,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "investigation"
    ],
    "content": "# Failed login investigation\n\nInvestigate source IPs, usernames, timing, and volume.\n\n## Learning objectives\n- Understand the core idea behind failed login investigation.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nInvestigate source IPs, usernames, timing, and volume. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo grep 'Failed password' /var/log/auth.log | awk '{print }' | sort | uniq -c | sort -nr | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `awk` | Extract field. |\n| `sort|uniq -c` | Count unique values. |\n\n## Expected output (example / simulated)\n```text\n  45 203.0.113.50\n```\n\n## How to interpret the output\n- Counts failed attempts by IP (example).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Blocking internal IPs without context.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Confirm ownership and impact before blocking.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/monitoring-ssh-authentication",
      "/learn/08-logging/system-service-logs"
    ]
  },
  {
    "slug": "system-service-logs",
    "title": "System service logs",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "Service logs help diagnose failures and suspicious restarts.",
    "order": 7,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "services"
    ],
    "content": "# System service logs\n\nService logs help diagnose failures and suspicious restarts.\n\n## Learning objectives\n- Understand the core idea behind system service logs.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nService logs help diagnose failures and suspicious restarts. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo systemctl status nginx --no-pager\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `status nginx` | Service health/log snippet. |\n\n## Expected output (example / simulated)\n```text\nActive: inactive (dead)\n```\n\n## How to interpret the output\n- Shows nginx status and recent logs.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Ignoring crash loops.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Investigate root cause and persistence.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/failed-login-investigation",
      "/learn/08-logging/disk-usage-monitoring"
    ]
  },
  {
    "slug": "disk-usage-monitoring",
    "title": "Disk usage monitoring",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "Full disks can break logging, databases, and updates.",
    "order": 8,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "disk"
    ],
    "content": "# Disk usage monitoring\n\nFull disks can break logging, databases, and updates.\n\n## Learning objectives\n- Understand the core idea behind disk usage monitoring.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nFull disks can break logging, databases, and updates. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\ndf -h\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `df` | Disk free. |\n| `-h` | Human-readable. |\n\n## Expected output (example / simulated)\n```text\nFilesystem Size Used Avail Use% Mounted on\n```\n\n## How to interpret the output\n- Shows filesystem usage.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Deleting random files when disk is full.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Find largest dirs safely and understand data.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/system-service-logs",
      "/learn/08-logging/memory-monitoring"
    ]
  },
  {
    "slug": "memory-monitoring",
    "title": "Memory monitoring",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "Memory pressure can kill services or degrade performance.",
    "order": 9,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "memory"
    ],
    "content": "# Memory monitoring\n\nMemory pressure can kill services or degrade performance.\n\n## Learning objectives\n- Understand the core idea behind memory monitoring.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nMemory pressure can kill services or degrade performance. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nfree -h\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `free` | Memory stats. |\n| `-h` | Human-readable. |\n\n## Expected output (example / simulated)\n```text\nMem:  7.7Gi  2.1Gi ...\n```\n\n## How to interpret the output\n- Shows memory and swap usage.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Tuning swap/oom without evidence.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Observe trends and identify memory-heavy processes.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/disk-usage-monitoring",
      "/learn/08-logging/cpu-monitoring"
    ]
  },
  {
    "slug": "cpu-monitoring",
    "title": "CPU monitoring",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "CPU load helps detect runaway processes or abuse.",
    "order": 10,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "cpu"
    ],
    "content": "# CPU monitoring\n\nCPU load helps detect runaway processes or abuse.\n\n## Learning objectives\n- Understand the core idea behind cpu monitoring.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nCPU load helps detect runaway processes or abuse. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nuptime\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `uptime` | Uptime and load averages. |\n\n## Expected output (example / simulated)\n```text\nload average: 0.10, 0.08, 0.02\n```\n\n## How to interpret the output\n- Shows load averages.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Comparing load to 100% incorrectly.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Interpret load relative to CPU cores.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/memory-monitoring",
      "/learn/08-logging/log-rotation"
    ]
  },
  {
    "slug": "log-rotation",
    "title": "Log rotation",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "Log rotation prevents logs from consuming all disk.",
    "order": 11,
    "readingTime": 6,
    "difficulty": "Intermediate",
    "tags": [
      "logrotate"
    ],
    "content": "# Log rotation\n\nLog rotation prevents logs from consuming all disk.\n\n## Learning objectives\n- Understand the core idea behind log rotation.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nLog rotation prevents logs from consuming all disk. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nls /etc/logrotate.d | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ls /etc/logrotate.d` | Per-service rotation configs. |\n\n## Expected output (example / simulated)\n```text\nnginx\nrsyslog\n```\n\n## How to interpret the output\n- Lists logrotate configs.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Disabling rotation for noisy logs.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Fix noisy source and keep rotation.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/cpu-monitoring",
      "/learn/08-logging/security-event-investigation"
    ]
  },
  {
    "slug": "security-event-investigation",
    "title": "Security event investigation",
    "category": "Logging and Monitoring",
    "categorySlug": "08-logging",
    "description": "Investigate by timeline: what happened, where, impact, and containment.",
    "order": 12,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "incident"
    ],
    "content": "# Security event investigation\n\nInvestigate by timeline: what happened, where, impact, and containment.\n\n## Learning objectives\n- Understand the core idea behind security event investigation.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nInvestigate by timeline: what happened, where, impact, and containment. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo journalctl --since 'today' --no-pager | grep -i ssh | tail\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `grep -i ssh` | Case-insensitive SSH filter. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Filters today's SSH-related journal entries.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Making changes before preserving evidence.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Collect evidence before destructive remediation.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/08-logging/log-rotation"
    ]
  },
  {
    "slug": "what-is-a-security-audit",
    "title": "What is a security audit?",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "A security audit is a structured review of configuration, exposure, and controls.",
    "order": 1,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "audit"
    ],
    "content": "# What is a security audit?\n\nA security audit is a structured review of configuration, exposure, and controls.\n\n## Learning objectives\n- Understand the core idea behind what is a security audit?.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nA security audit is a structured review of configuration, exposure, and controls. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py scan --help\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `serverguard.py scan` | Run an audit/scan. |\n| `--help` | Show options. |\n\n## Expected output (example / simulated)\n```text\nusage: serverguard scan ...\n```\n\n## How to interpret the output\n- Shows ServerGuard scan options.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Treating an audit as automatic hardening.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Audit first, understand findings, then plan fixes.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/security-assessment-methodology"
    ]
  },
  {
    "slug": "security-assessment-methodology",
    "title": "Security assessment methodology",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "Use a repeatable method: inventory, assess, prioritize, remediate, verify.",
    "order": 2,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "methodology"
    ],
    "content": "# Security assessment methodology\n\nUse a repeatable method: inventory, assess, prioritize, remediate, verify.\n\n## Learning objectives\n- Understand the core idea behind security assessment methodology.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nUse a repeatable method: inventory, assess, prioritize, remediate, verify. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py scan --json --quiet\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `--json` | JSON output. |\n| `--quiet` | Less console noise. |\n\n## Expected output (example / simulated)\n```text\nJSON report printed/saved\n```\n\n## How to interpret the output\n- Runs a non-interactive scan producing JSON.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Fixing random findings without priorities.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Prioritize by severity and exposure.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/what-is-a-security-audit",
      "/learn/09-security-auditing/auditing-user-accounts"
    ]
  },
  {
    "slug": "auditing-user-accounts",
    "title": "Auditing user accounts",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "Look for unknown users, stale accounts, and unexpected shells.",
    "order": 3,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "users"
    ],
    "content": "# Auditing user accounts\n\nLook for unknown users, stale accounts, and unexpected shells.\n\n## Learning objectives\n- Understand the core idea behind auditing user accounts.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nLook for unknown users, stale accounts, and unexpected shells. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\ncut -d: -f1,3,7 /etc/passwd | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `cut -d:` | Split by colon. |\n| `-f1,3,7` | Selected fields. |\n\n## Expected output (example / simulated)\n```text\nroot:0:/bin/bash\n```\n\n## How to interpret the output\n- Lists username, UID, shell.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Ignoring service accounts context.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Compare accounts against known inventory.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/security-assessment-methodology",
      "/learn/09-security-auditing/identifying-privileged-users"
    ]
  },
  {
    "slug": "identifying-privileged-users",
    "title": "Identifying privileged users",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "Identify who can gain root and whether that's justified.",
    "order": 4,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "sudo"
    ],
    "content": "# Identifying privileged users\n\nIdentify who can gain root and whether that's justified.\n\n## Learning objectives\n- Understand the core idea behind identifying privileged users.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nIdentify who can gain root and whether that's justified. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\ngetent group sudo adm\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `getent group` | Query group DB. |\n| `sudo adm` | Groups to inspect. |\n\n## Expected output (example / simulated)\n```text\nsudo:x:27:admin\n```\n\n## How to interpret the output\n- Shows members of privileged groups.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Giving sudo temporarily and forgetting.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use least privilege and regular access reviews.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/auditing-user-accounts",
      "/learn/09-security-auditing/checking-uid-0-accounts"
    ]
  },
  {
    "slug": "checking-uid-0-accounts",
    "title": "Checking UID 0 accounts",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "Only root should normally have UID 0.",
    "order": 5,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "uid0"
    ],
    "content": "# Checking UID 0 accounts\n\nOnly root should normally have UID 0.\n\n## Learning objectives\n- Understand the core idea behind checking uid 0 accounts.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nOnly root should normally have UID 0. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nawk -F: '$3 == 0 {print $1}' /etc/passwd\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `awk -F:` | Parse colon-delimited file. |\n| `$3 == 0` | UID field is zero. |\n\n## Expected output (example / simulated)\n```text\nroot\n```\n\n## How to interpret the output\n- Lists UID 0 accounts.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Ignoring extra UID 0 accounts.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Investigate and remove unauthorized UID 0 users.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/identifying-privileged-users",
      "/learn/09-security-auditing/inspecting-open-ports"
    ]
  },
  {
    "slug": "inspecting-open-ports",
    "title": "Inspecting open ports",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "Open ports reveal network attack surface.",
    "order": 6,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "ports"
    ],
    "content": "# Inspecting open ports\n\nOpen ports reveal network attack surface.\n\n## Learning objectives\n- Understand the core idea behind inspecting open ports.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nOpen ports reveal network attack surface. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ss -tulpen\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `-tulpen` | TCP/UDP listening, process, numeric, extended. |\n\n## Expected output (example / simulated)\n```text\ntcp LISTEN ... 0.0.0.0:22 ... sshd\n```\n\n## How to interpret the output\n- Lists listening ports/processes.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming localhost-only means safe in all contexts.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Verify bind address and firewall rules.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/checking-uid-0-accounts",
      "/learn/09-security-auditing/reviewing-running-services"
    ]
  },
  {
    "slug": "reviewing-running-services",
    "title": "Reviewing running services",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "Running services should be required and maintained.",
    "order": 7,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "services"
    ],
    "content": "# Reviewing running services\n\nRunning services should be required and maintained.\n\n## Learning objectives\n- Understand the core idea behind reviewing running services.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nRunning services should be required and maintained. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsystemctl list-units --type=service --state=running --no-pager | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `list-units --type=service` | Service units. |\n| `--state=running` | Only active. |\n\n## Expected output (example / simulated)\n```text\nssh.service loaded active running OpenBSD Secure Shell server\n```\n\n## How to interpret the output\n- Lists running services.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Leaving default services enabled.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Disable unused services after validation.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/inspecting-open-ports",
      "/learn/09-security-auditing/auditing-ssh-configuration"
    ]
  },
  {
    "slug": "auditing-ssh-configuration",
    "title": "Auditing SSH configuration",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "Audit effective SSH config, not just file text.",
    "order": 8,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "ssh"
    ],
    "content": "# Auditing SSH configuration\n\nAudit effective SSH config, not just file text.\n\n## Learning objectives\n- Understand the core idea behind auditing ssh configuration.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nAudit effective SSH config, not just file text. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo sshd -T | egrep 'permitrootlogin|passwordauthentication|pubkeyauthentication|maxauthtries'\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `sshd -T` | Effective config. |\n| `egrep` | Filter multiple settings. |\n\n## Expected output (example / simulated)\n```text\npermitrootlogin no\n```\n\n## How to interpret the output\n- Shows key SSH settings.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Checking only sshd_config and missing includes.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use sshd -T for effective settings.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/reviewing-running-services",
      "/learn/09-security-auditing/auditing-firewall-rules"
    ]
  },
  {
    "slug": "auditing-firewall-rules",
    "title": "Auditing firewall rules",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "Verify firewall is active and rules match intended exposure.",
    "order": 9,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "ufw"
    ],
    "content": "# Auditing firewall rules\n\nVerify firewall is active and rules match intended exposure.\n\n## Learning objectives\n- Understand the core idea behind auditing firewall rules.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nVerify firewall is active and rules match intended exposure. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ufw status verbose\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `status verbose` | Detailed status. |\n\n## Expected output (example / simulated)\n```text\nStatus: active\n```\n\n## How to interpret the output\n- Shows policy and rules.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Trusting stale firewall docs.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Audit actual running rules.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/auditing-ssh-configuration",
      "/learn/09-security-auditing/checking-file-permissions"
    ]
  },
  {
    "slug": "checking-file-permissions",
    "title": "Checking file permissions",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "Sensitive files should have least-privilege modes.",
    "order": 10,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "permissions"
    ],
    "content": "# Checking file permissions\n\nSensitive files should have least-privilege modes.\n\n## Learning objectives\n- Understand the core idea behind checking file permissions.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nSensitive files should have least-privilege modes. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ls -l /etc/shadow /etc/ssh/sshd_config\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ls -l` | Show mode/owner. |\n\n## Expected output (example / simulated)\n```text\n-rw-r----- 1 root shadow ... /etc/shadow\n```\n\n## How to interpret the output\n- Checks sensitive file modes.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- World-readable private material.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Restrict permissions and monitor drift.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/auditing-firewall-rules",
      "/learn/09-security-auditing/reviewing-security-updates"
    ]
  },
  {
    "slug": "reviewing-security-updates",
    "title": "Reviewing security updates",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "Pending security updates indicate patch risk.",
    "order": 11,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "updates"
    ],
    "content": "# Reviewing security updates\n\nPending security updates indicate patch risk.\n\n## Learning objectives\n- Understand the core idea behind reviewing security updates.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nPending security updates indicate patch risk. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\napt list --upgradable 2>/dev/null | head\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `apt list --upgradable` | Pending package updates. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Lists upgrades.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- No owner for patch process.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Assign patch ownership and cadence.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/checking-file-permissions",
      "/learn/09-security-auditing/creating-security-reports"
    ]
  },
  {
    "slug": "creating-security-reports",
    "title": "Creating security reports",
    "category": "Linux Security Auditing",
    "categorySlug": "09-security-auditing",
    "description": "Reports make findings actionable and trackable.",
    "order": 12,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "reports"
    ],
    "content": "# Creating security reports\n\nReports make findings actionable and trackable.\n\n## Learning objectives\n- Understand the core idea behind creating security reports.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nReports make findings actionable and trackable. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py scan --output report.json\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `--output report.json` | Write report file. |\n\n## Expected output (example / simulated)\n```text\nReport saved to report.json\n```\n\n## How to interpret the output\n- Saves a JSON report.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Reporting without evidence/context.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Include evidence, severity, and remediation.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/09-security-auditing/reviewing-security-updates"
    ]
  },
  {
    "slug": "what-is-server-hardening",
    "title": "What is server hardening?",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Hardening reduces risk by applying secure configuration and least privilege.",
    "order": 1,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "hardening"
    ],
    "content": "# What is server hardening?\n\nHardening reduces risk by applying secure configuration and least privilege.\n\n## Learning objectives\n- Understand the core idea behind what is server hardening?.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nHardening reduces risk by applying secure configuration and least privilege. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py scan\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `scan` | Baseline audit. |\n\n## Expected output (example / simulated)\n```text\nOverall score: 74/100 (C)\n```\n\n## How to interpret the output\n- Run audit before hardening.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Hardening without baseline.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Audit before and after changes.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/server-hardening-methodology"
    ]
  },
  {
    "slug": "server-hardening-methodology",
    "title": "Server hardening methodology",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Plan, backup, change, test, verify, document.",
    "order": 2,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "methodology"
    ],
    "content": "# Server hardening methodology\n\nPlan, backup, change, test, verify, document.\n\n## Learning objectives\n- Understand the core idea behind server hardening methodology.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nPlan, backup, change, test, verify, document. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `cp` | Backup config. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Backup before change.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Changing multiple critical controls at once.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Make small, reversible changes.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/what-is-server-hardening",
      "/learn/10-server-hardening/removing-unnecessary-services"
    ]
  },
  {
    "slug": "removing-unnecessary-services",
    "title": "Removing unnecessary services",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Unused services increase attack surface.",
    "order": 3,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "services"
    ],
    "content": "# Removing unnecessary services\n\nUnused services increase attack surface.\n\n## Learning objectives\n- Understand the core idea behind removing unnecessary services.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nUnused services increase attack surface. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo systemctl disable --now avahi-daemon 2>/dev/null || true\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `disable --now` | Stop now and disable on boot. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Disables a sample unneeded service.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Disabling required services.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Confirm dependency and business need first.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/server-hardening-methodology",
      "/learn/10-server-hardening/securing-ssh"
    ]
  },
  {
    "slug": "securing-ssh",
    "title": "Securing SSH",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Use keys, disable risky options, and validate config.",
    "order": 4,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "ssh"
    ],
    "content": "# Securing SSH\n\nUse keys, disable risky options, and validate config.\n\n## Learning objectives\n- Understand the core idea behind securing ssh.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nUse keys, disable risky options, and validate config. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo sshd -t\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `-t` | Syntax test. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Validate sshd config.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Locking yourself out.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Keep backup session and test keys first.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/removing-unnecessary-services",
      "/learn/10-server-hardening/configuring-firewalls"
    ]
  },
  {
    "slug": "configuring-firewalls",
    "title": "Configuring firewalls",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Allow required ports, then enforce default deny.",
    "order": 5,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "ufw"
    ],
    "content": "# Configuring firewalls\n\nAllow required ports, then enforce default deny.\n\n## Learning objectives\n- Understand the core idea behind configuring firewalls.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nAllow required ports, then enforce default deny. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo ufw allow OpenSSH\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `allow OpenSSH` | Permit SSH. |\n\n## Expected output (example / simulated)\n```text\nRule added\n```\n\n## How to interpret the output\n- Allow SSH safely.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Enabling firewall remotely before allow rule.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Allow SSH first.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/securing-ssh",
      "/learn/10-server-hardening/managing-privileges"
    ]
  },
  {
    "slug": "managing-privileges",
    "title": "Managing privileges",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Limit sudo to required users and commands.",
    "order": 6,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "sudo"
    ],
    "content": "# Managing privileges\n\nLimit sudo to required users and commands.\n\n## Learning objectives\n- Understand the core idea behind managing privileges.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nLimit sudo to required users and commands. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo visudo -c\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `visudo -c` | Validate sudoers. |\n\n## Expected output (example / simulated)\n```text\n/etc/sudoers: parsed OK\n```\n\n## How to interpret the output\n- Checks sudoers syntax.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Editing sudoers with a normal editor.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use visudo and keep recovery access.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/configuring-firewalls",
      "/learn/10-server-hardening/securing-files"
    ]
  },
  {
    "slug": "securing-files",
    "title": "Securing files",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Protect sensitive config and credential files.",
    "order": 7,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "permissions"
    ],
    "content": "# Securing files\n\nProtect sensitive config and credential files.\n\n## Learning objectives\n- Understand the core idea behind securing files.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nProtect sensitive config and credential files. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo chmod 600 /etc/ssh/sshd_config\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `chmod 600` | Owner read/write only. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Restricts sshd_config to root read/write.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Applying recursive chmod blindly.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Target exact files and verify.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/managing-privileges",
      "/learn/10-server-hardening/applying-security-updates"
    ]
  },
  {
    "slug": "applying-security-updates",
    "title": "Applying security updates",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Patch known vulnerabilities promptly.",
    "order": 8,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "updates"
    ],
    "content": "# Applying security updates\n\nPatch known vulnerabilities promptly.\n\n## Learning objectives\n- Understand the core idea behind applying security updates.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nPatch known vulnerabilities promptly. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo apt upgrade -y\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `upgrade` | Install updates. |\n| `-y` | Auto-confirm (use in controlled contexts). |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Applies upgrades (use with care).\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- No rollback/maintenance plan.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Patch in controlled windows with backups.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/securing-files",
      "/learn/10-server-hardening/enabling-intrusion-protection"
    ]
  },
  {
    "slug": "enabling-intrusion-protection",
    "title": "Enabling intrusion protection",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Use Fail2ban to reduce brute-force effectiveness.",
    "order": 9,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "fail2ban"
    ],
    "content": "# Enabling intrusion protection\n\nUse Fail2ban to reduce brute-force effectiveness.\n\n## Learning objectives\n- Understand the core idea behind enabling intrusion protection.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nUse Fail2ban to reduce brute-force effectiveness. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nsudo systemctl enable --now fail2ban\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `enable --now` | Enable at boot and start now. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Enables and starts Fail2ban.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- No jail configuration.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Configure and test sshd jail.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/applying-security-updates",
      "/learn/10-server-hardening/backup-and-recovery"
    ]
  },
  {
    "slug": "backup-and-recovery",
    "title": "Backup and recovery",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Backups make hardening reversible and incidents survivable.",
    "order": 10,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "backup"
    ],
    "content": "# Backup and recovery\n\nBackups make hardening reversible and incidents survivable.\n\n## Learning objectives\n- Understand the core idea behind backup and recovery.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nBackups make hardening reversible and incidents survivable. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\ntar -czf etc-backup.tgz /etc/ssh 2>/dev/null\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `tar -czf` | Create compressed archive. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Creates a small config backup example.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Unencrypted backups with secrets.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Protect backups and test restore.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/enabling-intrusion-protection",
      "/learn/10-server-hardening/production-hardening-checklist"
    ]
  },
  {
    "slug": "production-hardening-checklist",
    "title": "Production hardening checklist",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Use a checklist to avoid missing critical controls.",
    "order": 11,
    "readingTime": 8,
    "difficulty": "Beginner",
    "tags": [
      "checklist"
    ],
    "content": "# Production hardening checklist\n\nUse a checklist to avoid missing critical controls.\n\n## Learning objectives\n- Understand the core idea behind production hardening checklist.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nUse a checklist to avoid missing critical controls. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\necho 'check ssh, firewall, updates, users, logs'\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `echo` | Print text. |\n\n## Expected output (example / simulated)\n```text\ncheck ssh, firewall, updates, users, logs\n```\n\n## How to interpret the output\n- Placeholder reminder command.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- No post-change verification.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Verify every checklist item.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/backup-and-recovery",
      "/learn/10-server-hardening/post-hardening-verification"
    ]
  },
  {
    "slug": "post-hardening-verification",
    "title": "Post-hardening verification",
    "category": "Server Hardening",
    "categorySlug": "10-server-hardening",
    "description": "Re-scan and test services after changes.",
    "order": 12,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "verification"
    ],
    "content": "# Post-hardening verification\n\nRe-scan and test services after changes.\n\n## Learning objectives\n- Understand the core idea behind post-hardening verification.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nRe-scan and test services after changes. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py scan --output after.json\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `--output after.json` | Save post-hardening report. |\n\n## Expected output (example / simulated)\n```text\nReport saved to after.json\n```\n\n## How to interpret the output\n- Re-run audit and save report.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Assuming hardening worked.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Compare before/after reports and test access.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/10-server-hardening/production-hardening-checklist"
    ]
  },
  {
    "slug": "introduction-to-serverguard",
    "title": "Introduction to ServerGuard",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "ServerGuard is a defensive Linux auditing/hardening CLI written in Python.",
    "order": 1,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "toolkit"
    ],
    "content": "# Introduction to ServerGuard\n\nServerGuard is a defensive Linux auditing/hardening CLI written in Python.\n\n## Learning objectives\n- Understand the core idea behind introduction to serverguard.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nServerGuard is a defensive Linux auditing/hardening CLI written in Python. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py --help\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `--help` | Usage help. |\n\n## Expected output (example / simulated)\n```text\nusage: serverguard ...\n```\n\n## How to interpret the output\n- Shows CLI commands.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Expecting it to be a web admin panel.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use it as a local CLI auditing tool.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/serverguard-architecture"
    ]
  },
  {
    "slug": "serverguard-architecture",
    "title": "ServerGuard architecture",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Scanner orchestrates system, users, ports, ssh, firewall, services, permissions, and intrusion modules.",
    "order": 2,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "architecture"
    ],
    "content": "# ServerGuard architecture\n\nScanner orchestrates system, users, ports, ssh, firewall, services, permissions, and intrusion modules.\n\n## Learning objectives\n- Understand the core idea behind serverguard architecture.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nScanner orchestrates system, users, ports, ssh, firewall, services, permissions, and intrusion modules. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 -m unittest discover -s tests -p \"test_*.py\" -v\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `unittest discover` | Run test suite. |\n\n## Expected output (example / simulated)\n```text\nRan 28 tests ... OK\n```\n\n## How to interpret the output\n- Runs tests.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Coupling modules to shell scripts.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Keep checks modular and testable.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/introduction-to-serverguard",
      "/learn/11-serverguard-toolkit/installing-serverguard"
    ]
  },
  {
    "slug": "installing-serverguard",
    "title": "Installing ServerGuard",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Copy the project and run it with Python 3.10+.",
    "order": 3,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "install"
    ],
    "content": "# Installing ServerGuard\n\nCopy the project and run it with Python 3.10+.\n\n## Learning objectives\n- Understand the core idea behind installing serverguard.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nCopy the project and run it with Python 3.10+. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 --version\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `--version` | Print version. |\n\n## Expected output (example / simulated)\n```text\nPython 3.11.x\n```\n\n## How to interpret the output\n- Checks Python version.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Using unsupported Python version.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use Python 3.10+ and virtual env if needed.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/serverguard-architecture",
      "/learn/11-serverguard-toolkit/understanding-project-structure"
    ]
  },
  {
    "slug": "understanding-project-structure",
    "title": "Understanding project structure",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Core modules, check modules, tests, docs, config, and CLI live in predictable folders.",
    "order": 4,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "structure"
    ],
    "content": "# Understanding project structure\n\nCore modules, check modules, tests, docs, config, and CLI live in predictable folders.\n\n## Learning objectives\n- Understand the core idea behind understanding project structure.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nCore modules, check modules, tests, docs, config, and CLI live in predictable folders. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\nls\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ls` | List files. |\n\n## Expected output (example / simulated)\n```text\ncore  modules  tests  serverguard.py\n```\n\n## How to interpret the output\n- List project root.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Editing generated reports by hand.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Treat reports as outputs; fix source.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/installing-serverguard",
      "/learn/11-serverguard-toolkit/understanding-python-modules"
    ]
  },
  {
    "slug": "understanding-python-modules",
    "title": "Understanding Python modules",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Each module returns normalized findings for the scanner/report system.",
    "order": 5,
    "readingTime": 8,
    "difficulty": "Intermediate",
    "tags": [
      "modules"
    ],
    "content": "# Understanding Python modules\n\nEach module returns normalized findings for the scanner/report system.\n\n## Learning objectives\n- Understand the core idea behind understanding python modules.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nEach module returns normalized findings for the scanner/report system. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py ssh\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `ssh` | Module-specific command. |\n\n## Expected output (example / simulated)\n```text\nSSH findings...\n```\n\n## How to interpret the output\n- Runs only SSH checks.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Monolithic scripts with no tests.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Keep modules focused and unit-tested.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/understanding-project-structure",
      "/learn/11-serverguard-toolkit/running-the-first-security-scan"
    ]
  },
  {
    "slug": "running-the-first-security-scan",
    "title": "Running the first security scan",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Run a safe read-only scan first.",
    "order": 6,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "scan"
    ],
    "content": "# Running the first security scan\n\nRun a safe read-only scan first.\n\n## Learning objectives\n- Understand the core idea behind running the first security scan.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nRun a safe read-only scan first. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py scan\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `scan` | All read-only checks. |\n\n## Expected output (example / simulated)\n```text\nOverall score: 86/100 (B)\n```\n\n## How to interpret the output\n- Runs full audit.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Running harden before scan.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Scan first.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/understanding-python-modules",
      "/learn/11-serverguard-toolkit/understanding-scanner-output"
    ]
  },
  {
    "slug": "understanding-scanner-output",
    "title": "Understanding scanner output",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Output includes findings, severities, evidence, and score.",
    "order": 7,
    "readingTime": 7,
    "difficulty": "Beginner",
    "tags": [
      "output"
    ],
    "content": "# Understanding scanner output\n\nOutput includes findings, severities, evidence, and score.\n\n## Learning objectives\n- Understand the core idea behind understanding scanner output.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nOutput includes findings, severities, evidence, and score. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py scan --json --quiet\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `--json` | JSON output. |\n| `--quiet` | Suppress banner/noise. |\n\n## Expected output (example / simulated)\n```text\n{\"score\": 86}\n```\n\n## How to interpret the output\n- Machine-readable output.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Ignoring UNKNOWN findings.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- UNKNOWN means verify manually.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/running-the-first-security-scan",
      "/learn/11-serverguard-toolkit/understanding-security-findings"
    ]
  },
  {
    "slug": "understanding-security-findings",
    "title": "Understanding security findings",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Each finding explains status, risk, evidence, and recommendation.",
    "order": 8,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "findings"
    ],
    "content": "# Understanding security findings\n\nEach finding explains status, risk, evidence, and recommendation.\n\n## Learning objectives\n- Understand the core idea behind understanding security findings.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nEach finding explains status, risk, evidence, and recommendation. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py firewall\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `firewall` | Focused check. |\n\n## Expected output (example / simulated)\n```text\n[PASS] UFW active\n```\n\n## How to interpret the output\n- Runs firewall checks only.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Treating PASS as forever.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Re-audit after changes/drift.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/understanding-scanner-output",
      "/learn/11-serverguard-toolkit/generating-json-reports"
    ]
  },
  {
    "slug": "generating-json-reports",
    "title": "Generating JSON reports",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "JSON reports support automation and evidence tracking.",
    "order": 9,
    "readingTime": 6,
    "difficulty": "Beginner",
    "tags": [
      "reports"
    ],
    "content": "# Generating JSON reports\n\nJSON reports support automation and evidence tracking.\n\n## Learning objectives\n- Understand the core idea behind generating json reports.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nJSON reports support automation and evidence tracking. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py scan --output reports/scan.json\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `--output` | Output file path. |\n\n## Expected output (example / simulated)\n```text\nReport saved\n```\n\n## How to interpret the output\n- Saves report.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Overwriting evidence reports.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use timestamped report names.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/understanding-security-findings",
      "/learn/11-serverguard-toolkit/understanding-severity-levels"
    ]
  },
  {
    "slug": "understanding-severity-levels",
    "title": "Understanding severity levels",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Severity indicates urgency/impact: info/low/medium/high/critical.",
    "order": 10,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "severity"
    ],
    "content": "# Understanding severity levels\n\nSeverity indicates urgency/impact: info/low/medium/high/critical.\n\n## Learning objectives\n- Understand the core idea behind understanding severity levels.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nSeverity indicates urgency/impact: info/low/medium/high/critical. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py scan --severity high\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `--severity high` | Show high+ only. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Filter by minimum severity.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Fixing only critical and ignoring highs.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Prioritize by severity and exposure.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/generating-json-reports",
      "/learn/11-serverguard-toolkit/understanding-remediation-recommendations"
    ]
  },
  {
    "slug": "understanding-remediation-recommendations",
    "title": "Understanding remediation recommendations",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Recommendations are guidance; apply with context and verification.",
    "order": 11,
    "readingTime": 7,
    "difficulty": "Intermediate",
    "tags": [
      "remediation"
    ],
    "content": "# Understanding remediation recommendations\n\nRecommendations are guidance; apply with context and verification.\n\n## Learning objectives\n- Understand the core idea behind understanding remediation recommendations.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nRecommendations are guidance; apply with context and verification. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py harden --dry-run\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `harden` | Remediation workflow. |\n| `--dry-run` | No changes applied. |\n\n## Expected output (example / simulated)\n```text\nDRY RUN: would ...\n```\n\n## How to interpret the output\n- Shows planned hardening actions.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Auto-applying on production.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Dry-run, review, confirm, verify.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/understanding-severity-levels",
      "/learn/11-serverguard-toolkit/testing-serverguard"
    ]
  },
  {
    "slug": "testing-serverguard",
    "title": "Testing ServerGuard",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Tests protect behavior and prevent regressions.",
    "order": 12,
    "readingTime": 5,
    "difficulty": "Beginner",
    "tags": [
      "tests"
    ],
    "content": "# Testing ServerGuard\n\nTests protect behavior and prevent regressions.\n\n## Learning objectives\n- Understand the core idea behind testing serverguard.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nTests protect behavior and prevent regressions. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 -m py_compile serverguard.py\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `py_compile` | Compile check. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- Syntax check entrypoint.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Skipping tests after edits.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Run compile/tests after changes.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/understanding-remediation-recommendations",
      "/learn/11-serverguard-toolkit/troubleshooting"
    ]
  },
  {
    "slug": "troubleshooting",
    "title": "Troubleshooting ServerGuard",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Common issues include missing Linux tools or permissions.",
    "order": 13,
    "readingTime": 6,
    "difficulty": "Intermediate",
    "tags": [
      "troubleshooting"
    ],
    "content": "# Troubleshooting ServerGuard\n\nCommon issues include missing Linux tools or permissions.\n\n## Learning objectives\n- Understand the core idea behind troubleshooting serverguard.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nCommon issues include missing Linux tools or permissions. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 serverguard.py scan --verbose\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `--verbose` | Verbose logs. |\n\n## Expected output (example / simulated)\n```text\n(output varies by system; no output can also be normal for some commands)\n```\n\n## How to interpret the output\n- More detail for troubleshooting.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Running Linux-only checks as root unnecessarily.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Use least privilege; expect UNKNOWN on unsupported OS.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/testing-serverguard",
      "/learn/11-serverguard-toolkit/extending-serverguard"
    ]
  },
  {
    "slug": "extending-serverguard",
    "title": "Extending ServerGuard",
    "category": "ServerGuard Python Toolkit",
    "categorySlug": "11-serverguard-toolkit",
    "description": "Add a module, return normalized findings, register in scanner, add tests.",
    "order": 14,
    "readingTime": 8,
    "difficulty": "Advanced",
    "tags": [
      "extending"
    ],
    "content": "# Extending ServerGuard\n\nAdd a module, return normalized findings, register in scanner, add tests.\n\n## Learning objectives\n- Understand the core idea behind extending serverguard.\n- Recognize why this matters for Linux server security.\n- Practice the concept with a safe, read-only command.\n\n## Prerequisites\n- Basic terminal access to a Linux system (or WSL/VM).\n- Permission to run read-only inspection commands.\n\n## Concept explanation\nAdd a module, return normalized findings, register in scanner, add tests. In real server environments, this knowledge helps you make safer decisions, reduce attack surface, and verify system state before and after changes.\n\n## Step-by-step guide\n1. Open a terminal on an authorized Linux system.\n2. Read the command below and understand each argument.\n3. Run the command and observe the output.\n4. Compare the result with the expected output and notes.\n5. Decide what action (if any) is needed based on evidence.\n\n## Command example\n```bash\npython3 -m unittest -v\n```\n\n## Command argument explanation\n| Argument / part | Meaning |\n|---|---|\n| `-v` | Verbose test names. |\n\n## Expected output (example / simulated)\n```text\nok\n```\n\n## How to interpret the output\n- Run all tests verbosely.\n- If the output differs, check your distribution, permissions, and whether the relevant service/package exists.\n- Use the result as evidence for an audit decision, not as a reason to make blind changes.\n\n## Common mistakes\n- Adding checks with no tests.\n- Running commands without understanding their impact.\n- Copying commands from the internet without checking the target system.\n\n## Security best practices\n- Add unit tests for every new check.\n- Prefer read-only checks before making changes.\n- Test configuration changes in a safe environment first.\n\n## Practical exercise\nRun the command on a lab VM or WSL system and write down: (1) what you observed, (2) whether it indicates risk, (3) what safe next step you would take.\n\n## Knowledge check\n1. What does this command help you verify?\n2. Which argument in the command changes its behavior?\n3. What would you check next if the output looks unexpected?\n\n## How this relates to ServerGuard\nServerGuard uses the same defensive auditing mindset: collect evidence, evaluate risk, and recommend safe remediation. This lesson maps to ServerGuard's Linux security checks and learning workflow.\n",
    "related": [
      "/learn/11-serverguard-toolkit/troubleshooting"
    ]
  }
] as DocArticle[]
