import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourcePath = path.join(root, 'src', 'data', 'docs.ts')
const outputPath = path.join(root, 'src', 'data', 'docs.ts')

let source = fs.readFileSync(sourcePath, 'utf8')
source = source
  .replace(/^import[^\n]*\n/gm, '')
  .replace(/export const docCategories: DocCategory\[\]/, 'const docCategories')
  .replace(/export const allArticles: DocArticle\[\]/, 'const allArticles')
  .replace(/\n\] as DocArticle\[\]\s*$/, '\n]')

const old = new Function(source + '\nreturn { docCategories, allArticles }')()
const oldMap = new Map(old.allArticles.map((article) => [article.categorySlug + '/' + article.slug, article]))

const R = {
  man: { title: 'Linux man-pages project', url: 'https://man7.org/linux/man-pages/', publisher: 'Linux man-pages project' },
  ubuntu: { title: 'Ubuntu Server documentation', url: 'https://documentation.ubuntu.com/server/', publisher: 'Canonical' },
  openssh: { title: 'OpenSSH manual pages', url: 'https://www.openssh.com/manual.html', publisher: 'OpenSSH project' },
  redhat: { title: 'Red Hat Enterprise Linux documentation', url: 'https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/', publisher: 'Red Hat' },
  debian: { title: 'Debian Administrator’s Handbook', url: 'https://debian-handbook.info/', publisher: 'Debian community' },
  kernel: { title: 'Linux Kernel documentation', url: 'https://www.kernel.org/doc/html/latest/', publisher: 'Linux Kernel community' },
  systemd: { title: 'systemd manual pages', url: 'https://www.freedesktop.org/software/systemd/man/latest/', publisher: 'systemd project' },
  nft: { title: 'nftables wiki', url: 'https://wiki.nftables.org/wiki-nftables/index.php/Main_Page', publisher: 'nftables project' },
  cisec: { title: 'CIS Benchmarks', url: 'https://www.cisecurity.org/cis-benchmarks', publisher: 'Center for Internet Security' },
  nist123: { title: 'NIST SP 800-123: Guide to General Server Security', url: 'https://csrc.nist.gov/pubs/sp/800/123/final', publisher: 'NIST' },
  owasp: { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', publisher: 'OWASP Foundation' },
  mitre: { title: 'MITRE ATT&CK', url: 'https://attack.mitre.org/', publisher: 'MITRE' },
  lynis: { title: 'Lynis', url: 'https://cisofy.com/lynis/', publisher: 'CISOfy' },
  openscap: { title: 'OpenSCAP', url: 'https://www.open-scap.org/', publisher: 'OpenSCAP project' },
  aide: { title: 'AIDE', url: 'https://aide.github.io/', publisher: 'AIDE project' },
  auditd: { title: 'Linux audit documentation', url: 'https://github.com/linux-audit/audit-documentation/wiki', publisher: 'Linux Audit project' },
  fail2ban: { title: 'Fail2ban', url: 'https://www.fail2ban.org/', publisher: 'Fail2ban project' },
  wireguard: { title: 'WireGuard', url: 'https://www.wireguard.com/', publisher: 'WireGuard project' },
  nmap: { title: 'Nmap network scanning guide', url: 'https://nmap.org/book/man.html', publisher: 'Nmap project' },
  wireshark: { title: 'Wireshark documentation', url: 'https://www.wireshark.org/docs/', publisher: 'Wireshark Foundation' },
  tcpdump: { title: 'tcpdump manual pages', url: 'https://www.tcpdump.org/manpages/', publisher: 'tcpdump project' },
  ubuntuCves: { title: 'Ubuntu CVE tracker', url: 'https://ubuntu.com/security/cves', publisher: 'Canonical' },
  exploitdb: { title: 'Exploit Database', url: 'https://www.exploit-db.com/', publisher: 'OffSec' },
  docker: { title: 'Docker Engine security', url: 'https://docs.docker.com/engine/security/', publisher: 'Docker' },
  kubernetes: { title: 'Kubernetes security concepts', url: 'https://kubernetes.io/docs/concepts/security/', publisher: 'Kubernetes project' },
  ansible: { title: 'Ansible documentation', url: 'https://docs.ansible.com/ansible/latest/', publisher: 'Red Hat' },
  apparmor: { title: 'AppArmor documentation', url: 'https://gitlab.com/apparmor/apparmor/-/wikis/Documentation', publisher: 'AppArmor project' },
  selinux: { title: 'SELinux project wiki', url: 'https://github.com/SELinuxProject/selinux/wiki', publisher: 'SELinux project' },
  sans: { title: 'SANS security posters', url: 'https://www.sans.org/posters/', publisher: 'SANS Institute' },
  sansWhite: { title: 'SANS white papers', url: 'https://www.sans.org/white-papers/', publisher: 'SANS Institute' },
  wooledge: { title: 'BashGuide (Wooledge)', url: 'https://mywiki.wooledge.org/BashGuide', publisher: 'Wooledge wiki community' },
  shellcheck: { title: 'ShellCheck', url: 'https://www.shellcheck.net/', publisher: 'ShellCheck project' },
  serverguard: { title: 'ServerGuard GitHub repository', url: 'https://github.com/alpha-odiero/server-guard', publisher: 'ServerGuard project' },
}

const V = {
  fcc50: { title: 'The 50 Most Popular Linux & Terminal Commands', url: 'https://www.youtube.com/watch?v=ZtqBQ68cfJc', channel: 'freeCodeCamp.org' },
  fccCrash: { title: 'Linux Operating System – Crash Course for Beginners', url: 'https://www.youtube.com/watch?v=ROjZy1WbCIA', channel: 'freeCodeCamp.org' },
  fccBash: { title: 'Bash Scripting Tutorial for Beginners', url: 'https://www.youtube.com/watch?v=tK9Oc6AEnR4', channel: 'freeCodeCamp.org' },
  fccServer: { title: 'Linux Server Course – System Configuration and Operation', url: 'https://www.youtube.com/watch?v=WMy3OzvBWc0', channel: 'freeCodeCamp.org' },
  fccNetwork: { title: 'Computer Networking Fundamentals Course', url: 'https://www.youtube.com/watch?v=fQbBPa0ADvs', channel: 'freeCodeCamp.org' },
  lltvCrash: { title: 'Linux Crash Course playlist', url: 'https://www.youtube.com/playlist?list=PLT98CRl2KxKHKd_tH3ssq0HPrThx2hESW', channel: 'Learn Linux TV' },
  lltvSystemd: { title: 'Systemd Explained: How to Manage Linux Services Easily', url: 'https://www.youtube.com/watch?v=Kzpm-rGAXos', channel: 'Learn Linux TV' },
  lltvSystemctl: { title: 'Linux Crash Course – Using the systemctl command', url: 'https://www.youtube.com/watch?v=5JVBpXiYMKo', channel: 'Learn Linux TV' },
  lltvSsh: { title: '5 Must Have Tweaks to Secure OpenSSH', url: 'https://www.youtube.com/watch?v=sBrAVQumqjs', channel: 'Learn Linux TV' },
  lltvSecurity: { title: 'Linux Security playlist', url: 'https://www.youtube.com/playlist?list=PLT98CRl2KxKHVD7tCyn8heKS-RJdnlbHg', channel: 'Learn Linux TV' },
  redhatDeep: { title: 'Linux Security Deep Dive: From Commands to Compliance', url: 'https://www.youtube.com/watch?v=6n0imnZC3Ps', channel: 'Red Hat Enterprise Linux' },
  dockerSecurity: { title: 'Docker Security Essentials', url: 'https://www.youtube.com/watch?v=KINjI1tlo2w', channel: 'HackerSploit' },
  dockerAudit: { title: 'Auditing Docker Security', url: 'https://www.youtube.com/watch?v=mQkVB6KMHCg', channel: 'HackerSploit' },
}

function s(slug, title, desc, command, output, mistake, best, extra = {}) {
  return { slug, title, desc, command, output, mistake, best, ...extra }
}

const modules = [
  {
    slug: '01-linux-foundations',
    title: 'Linux Foundations',
    description: 'What Linux is, how distributions differ, how the filesystem is organized, and how to work safely in the terminal.',
    icon: 'Terminal',
    difficulty: 'Beginner',
    how: 'Linux combines a kernel, user-space utilities, a package manager, and a service manager. Most server administration work happens through the shell, configuration files, and system services.',
    architecture: 'The kernel manages hardware and processes, systemd supervises services, the package manager controls installed software, and the filesystem exposes configuration under /etc, state under /var, and user data under /home.',
    real: 'Server administrators use these foundations to identify the host, navigate configuration, install software, and avoid destructive mistakes.',
    config: '```text\n/etc/os-release   distribution identity\n/etc/hostname     system hostname\n/etc/apt/sources.list   Ubuntu package sources\n```',
    security: ['Verify the host and distribution before copying commands.', 'Use read-only inspection commands first.', 'Understand a command before running it with sudo.'],
    resources: [R.man, R.ubuntu, R.debian],
    videos: [V.fcc50, V.fccCrash],
    lessons: [
      'o:01-linux-fundamentals/what-is-linux',
      'o:01-linux-fundamentals/what-is-a-linux-server',
      'o:01-linux-fundamentals/understanding-linux-distributions',
      'o:01-linux-fundamentals/understanding-ubuntu-server',
      'o:01-linux-fundamentals/linux-directory-structure',
      'o:01-linux-fundamentals/understanding-the-terminal',
      'o:01-linux-fundamentals/essential-linux-commands',
      'o:01-linux-fundamentals/managing-linux-packages',
      s('installing-linux', 'Installing Linux', 'Install Linux safely in a virtual machine and verify the result before configuring services.', 'cat /etc/os-release', 'PRETTY_NAME="Ubuntu 24.04 LTS"\nNAME="Ubuntu"\nVERSION_ID="24.04"', 'Installing directly onto production hardware before testing in a VM.', 'Snapshot or back up the VM before installation and configuration.', { tags: ['installation', 'vm', 'distribution'], difficulty: 'Beginner', minutes: 8 }),
      s('installing-debian', 'Installing Debian', 'Choose Debian installation options and verify packages, repositories, and boot behavior.', 'lsb_release -a', 'Distributor ID: Debian\nDescription: Debian GNU/Linux 12 (bookworm)\nRelease: 12', 'Mixing repositories from different Debian releases.', 'Use the repositories that match the installed release and keep package sources documented.', { tags: ['debian', 'installation', 'repositories'], difficulty: 'Beginner', minutes: 8 }),
      s('working-with-files-and-directories', 'Working with files and directories', 'Create, copy, move, inspect, and remove files safely with clear targets and reversible steps.', 'mkdir -p ~/lab/files && cp /etc/hostname ~/lab/files/hostname.copy && ls -l ~/lab/files', '-rw-r--r-- 1 student student 13 hostname.copy', 'Using recursive or wildcard deletion without checking the expanded target.', 'Use absolute paths and test destructive commands in a disposable directory first.', { tags: ['files', 'directories', 'safety'], difficulty: 'Beginner', minutes: 8 }),
    ],
  },
  {
    slug: '02-advanced-command-line',
    title: 'Advanced Command Line',
    description: 'Pipes, redirection, text processing, shell expansion, scripting, job control, and scheduled automation.',
    icon: 'Command',
    difficulty: 'Intermediate',
    how: 'The shell is a programmable command interpreter. It expands globs and variables, connects commands through pipes, redirects streams, and executes scripts.',
    architecture: 'Every command has standard input, standard output, and standard error. The shell wires these streams together, passes arguments, and tracks jobs and exit statuses.',
    real: 'Advanced command-line skills make audits repeatable: filter logs, extract fields, compare configuration, and automate evidence collection without manual copy-paste.',
    config: '```bash\n# ~/.bashrc example\nexport PATH="$HOME/bin:$PATH"\nalias ll="ls -lah"\n```',
    security: ['Quoted variables prevent word splitting and unexpected command arguments.', 'Scripts should use set -euo pipefail for safer failure handling.', 'Never pipe untrusted data into a shell.'],
    resources: [R.man, R.wooledge, R.shellcheck],
    videos: [V.fccBash, V.lltvCrash],
    lessons: [
      s('piping-and-redirection', 'Pipes and redirection', 'Connect commands and route output, errors, and input safely.', 'printf "ok\\n" | tee /tmp/lab-output.txt', 'ok\nok', 'Sending both stdout and stderr to an unintended file.', 'Test redirection in /tmp and confirm which stream each message uses.', { tags: ['pipes', 'redirection', 'streams'], difficulty: 'Intermediate', minutes: 8 }),
      s('searching-with-grep', 'Searching text with grep', 'Find configuration values and log evidence with recursive, line-numbered searches.', 'grep -RIn "PermitRootLogin" /etc/ssh 2>/dev/null', '/etc/ssh/sshd_config:39:PermitRootLogin no', 'Searching huge directories without limits and flooding the terminal.', 'Use -n for line numbers, -I to skip binary files, and a narrow path.', { tags: ['grep', 'search', 'logs'], difficulty: 'Beginner', minutes: 7 }),
      s('finding-files-with-find', 'Finding files with find', 'Locate files by name, type, permission, owner, and age without changing them.', 'find /etc -maxdepth 2 -type f -name "*.conf" | head', '/etc/ssh/ssh_config.d/20-systemd-ssh-proxy.conf', 'Running find across the entire filesystem without understanding mount points.', 'Limit depth and path first, then broaden the search if needed.', { tags: ['find', 'files', 'inspection'], difficulty: 'Intermediate', minutes: 8 }),
      s('text-processing-sed-awk', 'Text processing with sed and awk', 'Extract and transform structured text for reports and evidence.', "awk -F: '{print $1}' /etc/passwd | head", 'root\ndaemon\nbin', 'Editing files in place with sed before making a backup.', 'Use read-only extraction first; add backups and dry runs before edits.', { tags: ['sed', 'awk', 'text'], difficulty: 'Intermediate', minutes: 9 }),
      s('shell-expansion-globbing', 'Shell expansion and globbing', 'Understand how the shell expands variables, braces, globs, and command substitutions.', 'printf "%s\\n" /etc/*.conf | head', '/etc/adduser.conf\n/etc/ca-certificates.conf', 'Assuming a glob matched files when it actually expanded to itself.', 'Enable nullglob or test glob results with printf before destructive commands.', { tags: ['shell', 'glob', 'expansion'], difficulty: 'Intermediate', minutes: 8 }),
      s('job-control-background', 'Job control and background processes', 'Run, suspend, resume, and inspect jobs without losing track of processes.', 'sleep 30 & jobs', '[1]+  Running    sleep 30 &', 'Closing the terminal and expecting a background job to survive.', 'Use systemd services or nohup/tmux for durable processes, not ad-hoc background jobs.', { tags: ['jobs', 'background', 'processes'], difficulty: 'Intermediate', minutes: 7 }),
      s('writing-bash-scripts', 'Writing Bash scripts', 'Build a small, readable, defensive script and validate it before execution.', 'bash -n audit.sh', '(no output means syntax is valid)', 'Skipping syntax checks and running scripts that contain typos.', 'Use ShellCheck, set -euo pipefail, and test on a disposable VM.', { tags: ['bash', 'scripting', 'automation'], difficulty: 'Intermediate', minutes: 10 }),
      s('scheduling-tasks-cron', 'Scheduling tasks with cron and timers', 'Compare cron and systemd timers and inspect scheduled jobs safely.', 'systemctl list-timers --all --no-pager', 'NEXT  LEFT  LAST  PASSED  UNIT  ACTIVATES', 'Editing another user’s crontab or losing the PATH context.', 'Prefer systemd timers for logging and dependency control; document every schedule.', { tags: ['cron', 'timers', 'automation'], difficulty: 'Intermediate', minutes: 8 }),
      s('environment-shell-profiles', 'Environment variables and shell profiles', 'Inspect PATH and environment variables and understand profile load order.', 'printenv PATH', '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin', 'Putting secrets in shell profiles.', 'Keep secrets out of profiles and understand whether a file is for login, interactive, or non-interactive shells.', { tags: ['environment', 'shell', 'path'], difficulty: 'Intermediate', minutes: 7 }),
    ],
  },
  {
    slug: '03-users-and-permissions',
    title: 'Users and Permissions',
    description: 'Accounts, groups, UID/GID, file modes, ownership, umask, ACLs, sudo policy, PAM, and password policy.',
    icon: 'Lock',
    difficulty: 'Beginner',
    how: 'Linux authorization is built from identities (users and groups), file permission bits, ACLs, and privilege-escalation policy. PAM handles authentication and session policy.',
    architecture: 'The kernel enforces file and process ownership. User-space tools manage accounts and sudo policy, while PAM applies authentication rules for services such as SSH and login.',
    real: 'Misconfigured permissions are a common cause of both data exposure and outages. Administrators must grant the minimum access needed and verify the result.',
    config: '```text\n# /etc/sudoers (edit with visudo)\n%sudo ALL=(ALL:ALL) ALL\n# Prefer specific command rules for automation accounts\n```',
    security: ['Protect /etc/sudoers and use visudo.', 'Avoid world-writable files and directories.', 'Review UID 0 accounts and unnecessary group membership.'],
    resources: [R.man, R.ubuntu, R.redhat],
    videos: [V.lltvCrash],
    lessons: [
      'o:01-linux-fundamentals/understanding-users-and-groups',
      'o:01-linux-fundamentals/understanding-root-privileges',
      'o:01-linux-fundamentals/understanding-sudo',
      'o:02-permissions/introduction-to-linux-permissions',
      'o:02-permissions/file-ownership',
      'o:02-permissions/user-permissions',
      'o:02-permissions/group-permissions',
      'o:02-permissions/read-write-execute',
      'o:02-permissions/understanding-chmod',
      'o:02-permissions/understanding-chown',
      'o:02-permissions/understanding-umask',
      'o:02-permissions/special-permissions',
      'o:02-permissions/secure-directory-permissions',
      'o:02-permissions/protecting-sensitive-configuration-files',
      s('access-control-lists', 'Access control lists (ACLs)', 'Grant granular permissions to named users and groups without changing the file owner.', 'getfacl /etc/ssh/sshd_config', '# file: etc/ssh/sshd_config\n# owner: root\n# group: root\nuser::rw-\ngroup::---\nother::---', 'Assuming ACLs appear in ls -l output without a plus sign.', 'Use getfacl/setfacl and document why the extra access exists.', { tags: ['acl', 'permissions', 'granular'], difficulty: 'Intermediate', minutes: 8 }),
      s('pam-authentication', 'PAM authentication', 'Understand how PAM modules apply authentication, account, password, and session policy.', 'ls /etc/pam.d | head', 'common-account\ncommon-auth\ncommon-password', 'Editing PAM without a console session and locking out login.', 'Keep a root console open, back up the file, and test changes on a disposable VM.', { tags: ['pam', 'authentication', 'login'], difficulty: 'Advanced', minutes: 9, caution: 'PAM mistakes can lock out all logins. Use a disposable VM and keep console access.' }),
      s('password-policy', 'Password and account policy', 'Inspect password aging, lockout, and account expiration settings.', 'chage -l "$USER"', 'Last password change : ...\nPassword expires : ...', 'Applying a policy without considering service accounts and emergency access.', 'Document exceptions and test the policy before enforcement.', { tags: ['passwords', 'accounts', 'policy'], difficulty: 'Intermediate', minutes: 8 }),
      s('least-privilege-sudoers', 'Least-privilege sudo policy', 'Review and design sudo rules that grant only required commands.', 'sudo -l', 'User student may run the following commands...', 'Granting ALL=(ALL) NOPASSWD: ALL to automation accounts.', 'Use command allowlists and validate with visudo -c.', { tags: ['sudo', 'least-privilege', 'sudoers'], difficulty: 'Advanced', minutes: 9, caution: 'Invalid sudoers syntax can remove administrative access. Always use visudo and keep a console session.' }),
    ],
  },
  {
    slug: '04-processes-and-services',
    title: 'Processes and Services',
    description: 'Process inspection, signals, systemd services, unit files, logs, priorities, resources, and startup behavior.',
    icon: 'Cpu',
    difficulty: 'Intermediate',
    how: 'Processes are running instances of programs scheduled by the kernel. systemd starts and supervises services, exposes status, and collects logs through journald.',
    architecture: 'The kernel tracks PIDs, process states, resource usage, and parent-child relationships. systemd manages units, dependencies, restart policy, and boot targets.',
    real: 'Troubleshooting often starts with a failed service, a runaway process, or a port held by the wrong program. Administrators need evidence before restarting anything.',
    config: '```ini\n# /etc/systemd/system/example.service\n[Unit]\nDescription=Example service\nAfter=network.target\n[Service]\nExecStart=/usr/local/bin/example\nRestart=on-failure\n[Install]\nWantedBy=multi-user.target\n```',
    security: ['Avoid running services as root unless required.', 'Review unit files and drop-ins for unexpected ExecStart paths.', 'Use systemctl status and journalctl before restarting services.'],
    resources: [R.systemd, R.kernel, R.ubuntu],
    videos: [V.lltvSystemd, V.lltvSystemctl],
    lessons: [
      'o:01-linux-fundamentals/understanding-processes-and-services',
      s('inspecting-processes', 'Inspecting processes', 'Read process state, CPU, memory, parentage, and command lines.', 'ps -eo pid,ppid,user,stat,comm --sort=-%cpu | head', 'PID PPID USER STAT COMMAND\n1234 1 root Ss systemd', 'Killing a process by name without confirming which instance is targeted.', 'Confirm the PID, owner, parent, and command line before sending a signal.', { tags: ['ps', 'processes', 'troubleshooting'], difficulty: 'Beginner', minutes: 8 }),
      s('process-signals', 'Process signals', 'Understand SIGTERM, SIGKILL, SIGHUP, and safe signal selection.', 'kill -l', 'HUP INT QUIT ILL TRAP ABRT BUS FPE KILL USR1 SEGV USR2 PIPE ALRM TERM', 'Using kill -9 as a first response and losing evidence or data.', 'Try graceful termination first and document why a forced kill was needed.', { tags: ['signals', 'kill', 'processes'], difficulty: 'Intermediate', minutes: 7 }),
      s('managing-systemd-services', 'Managing systemd services', 'Start, stop, enable, mask, and inspect services with systemctl.', 'systemctl status ssh --no-pager', '● ssh.service - OpenBSD Secure Shell server\n   Loaded: loaded\n   Active: active (running)', 'Disabling a service without understanding dependencies.', 'Check status, logs, and dependencies before changing service state.', { tags: ['systemctl', 'services', 'systemd'], difficulty: 'Beginner', minutes: 8 }),
      s('creating-systemd-units', 'Creating systemd units', 'Inspect a unit file and understand unit sections, dependencies, and restart behavior.', 'systemctl cat ssh.service', '[Unit]\nDescription=OpenBSD Secure Shell server\n[Service]\nExecStart=/usr/sbin/sshd -D', 'Editing vendor unit files directly instead of using a drop-in.', 'Use systemctl edit for drop-ins and validate with systemd-analyze verify.', { tags: ['systemd', 'units', 'services'], difficulty: 'Advanced', minutes: 9 }),
      s('service-logs-and-status', 'Service logs and status', 'Use journalctl to investigate a service before restarting it.', 'journalctl -u ssh --since "1 hour ago" --no-pager', '-- Logs begin ...\nsshd[...]: Server listening on 0.0.0.0 port 22.', 'Restarting a service before reading its logs.', 'Capture the failure evidence first, then make a controlled change.', { tags: ['journalctl', 'logs', 'services'], difficulty: 'Intermediate', minutes: 8 }),
      s('process-priority-and-resources', 'Process priority and resource usage', 'Inspect nice values and resource pressure without changing system state.', 'ps -eo pid,ni,comm --sort=-ni | head', 'PID  NI COMMAND\n1234 19 backup', 'Applying a permanent priority change without measuring impact.', 'Measure first and use temporary changes for investigation.', { tags: ['nice', 'resources', 'performance'], difficulty: 'Intermediate', minutes: 8 }),
      s('startup-and-scheduling', 'Startup behavior and scheduling', 'Review enabled units, targets, cron jobs, and timers that run automatically.', 'systemctl list-unit-files --state=enabled --no-pager', 'ssh.service enabled\ncron.service enabled', 'Assuming a service is disabled because it is stopped now.', 'Inventory enabled units and scheduled jobs during every audit.', { tags: ['startup', 'timers', 'systemd'], difficulty: 'Intermediate', minutes: 8 }),
    ],
  },
  {
    slug: '05-linux-networking',
    title: 'Linux Networking',
    description: 'TCP/IP, addressing, ports, DNS, interfaces, routing, sockets, packet analysis, and network troubleshooting.',
    icon: 'Network',
    difficulty: 'Intermediate',
    how: 'Linux networking moves packets between interfaces using routes, neighbor tables, and transport sockets. Services bind to addresses and ports, and DNS maps names to addresses.',
    architecture: 'The kernel network stack handles interfaces, routing, filtering, and sockets. User-space tools such as ip, ss, dig, tcpdump, and curl inspect state and generate test traffic.',
    real: 'Most service outages and exposure findings involve networking: incorrect routes, unexpected listeners, DNS failures, or packet loss. Evidence beats guessing.',
    config: '```text\n# Ubuntu netplan example (verify with netplan generate)\nnetwork:\n  version: 2\n  ethernets:\n    ens33:\n      addresses: [192.0.2.10/24]\n      routes:\n        - to: default\n          via: 192.0.2.1\n```',
    security: ['Inventory listening sockets regularly.', 'Restrict services to trusted interfaces and sources.', 'Capture packets only with authorization and consider sensitive data.'],
    resources: [R.man, R.nft, R.wireshark, R.tcpdump],
    videos: [V.fccNetwork],
    lessons: [
      'o:03-networking/networking-fundamentals',
      'o:03-networking/ip-addresses',
      'o:03-networking/tcp-and-udp',
      'o:03-networking/ports-and-services',
      'o:03-networking/listening-ports',
      'o:03-networking/understanding-dns',
      'o:03-networking/understanding-ssh-connections',
      'o:03-networking/inspecting-network-interfaces',
      'o:03-networking/using-ss',
      'o:03-networking/using-ip',
      'o:03-networking/using-curl',
      'o:03-networking/identifying-unnecessary-network-exposure',
      s('routing-and-gateways', 'Routing and gateways', 'Read the routing table and understand how Linux chooses a path.', 'ip route', 'default via 192.0.2.1 dev ens33\n192.0.2.0/24 dev ens33 proto kernel scope link src 192.0.2.10', 'Changing a default route while connected remotely.', 'Use a console or second path for remote changes and document rollback.', { tags: ['routing', 'gateway', 'ip'], difficulty: 'Intermediate', minutes: 8, caution: 'Remote route changes can disconnect you. Use a console session and plan rollback.' }),
      s('packet-analysis-tcpdump', 'Packet analysis with tcpdump', 'Capture a small, targeted packet sample for troubleshooting.', 'sudo tcpdump -i any -c 5 -nn port 22', 'listening on any, link-type LINUX_SLL\nIP 192.0.2.10.22 > 192.0.2.20.50122: Flags [P.]', 'Capturing too much traffic or capturing sensitive production data without approval.', 'Use -c limits, narrow filters, and store captures securely.', { tags: ['tcpdump', 'packets', 'troubleshooting'], difficulty: 'Advanced', minutes: 9, caution: 'Packet captures may contain credentials and personal data. Capture only with authorization.' }),
      s('wireshark-analysis', 'Wireshark analysis', 'Use Wireshark to inspect captured traffic and filter protocol evidence.', 'tshark -D', '1. eth0\n2. any (Pseudo-device that captures on all interfaces)', 'Opening untrusted captures on a production workstation.', 'Analyze captures in an isolated environment and keep Wireshark updated.', { tags: ['wireshark', 'packets', 'analysis'], difficulty: 'Intermediate', minutes: 8 }),
      s('network-services-dns-dhcp', 'Network services: DNS and DHCP', 'Understand DNS resolution and DHCP leases and inspect system configuration.', 'resolvectl status', 'Link 2 (ens33)\n  Current DNS Server: 192.0.2.53\n  DNS Servers: 192.0.2.53', 'Hardcoding public DNS without considering internal names and policy.', 'Document DNS and DHCP design and test resolution after changes.', { tags: ['dns', 'dhcp', 'services'], difficulty: 'Intermediate', minutes: 8 }),
      s('network-troubleshooting-tools', 'Network troubleshooting tools', 'Use ping, traceroute, dig, curl, and ss in a structured troubleshooting sequence.', 'ping -c 3 192.0.2.1; ip route; ss -tuln', '3 packets transmitted, 3 received, 0% packet loss', 'Changing multiple variables at once and losing the causal signal.', 'Test one layer at a time: link, address, route, DNS, port, and application.', { tags: ['troubleshooting', 'ping', 'dns'], difficulty: 'Intermediate', minutes: 9 }),
    ],
  },
  {
    slug: '06-server-administration',
    title: 'Linux Server Administration',
    description: 'Storage, filesystems, packages, upgrades, backups, maintenance, boot, remote administration, and configuration management.',
    icon: 'Settings',
    difficulty: 'Intermediate',
    how: 'Server administration manages persistent state: disks and filesystems, installed packages, service configuration, backups, and boot behavior.',
    architecture: 'Block devices are partitioned, formatted, and mounted into the filesystem tree. Package managers install signed software, systemd manages boot and services, and backup tooling copies or snapshots data.',
    real: 'A secure server must also be operable: patches applied, disks monitored, backups restorable, and changes documented. Most outages come from change and capacity, not exotic attacks.',
    config: '```text\n# /etc/fstab example (verify with findmnt before reboot)\n/dev/disk/by-uuid/XXXX  /srv/data  ext4  defaults,noatime  0 2\n```',
    security: ['Test restore procedures, not just backups.', 'Review updates before applying them and plan reboots.', 'Monitor disk and inode usage before they fill.'],
    resources: [R.ubuntu, R.debian, R.systemd, R.ansible],
    videos: [V.fccServer],
    lessons: [
      'o:07-security-updates/why-updates-matter',
      'o:07-security-updates/understanding-vulnerabilities',
      'o:07-security-updates/ubuntu-package-management',
      'o:07-security-updates/updating-package-lists',
      'o:07-security-updates/upgrading-installed-packages',
      'o:07-security-updates/understanding-unattended-upgrades',
      'o:07-security-updates/security-update-policies',
      'o:07-security-updates/reboot-management',
      'o:07-security-updates/verifying-installed-updates',
      s('storage-and-partitions', 'Storage and partitions', 'Inventory block devices, partitions, filesystems, and UUIDs.', 'lsblk -f', 'NAME   FSTYPE FSVER LABEL UUID                                 MOUNTPOINTS\nsda\n└─sda1 ext4   1.0         a1b2c3d4-...                         /', 'Working on the wrong disk or partition.', 'Match size, model, serial, and mountpoint before any storage operation.', { tags: ['storage', 'partitions', 'lsblk'], difficulty: 'Intermediate', minutes: 8 }),
      s('filesystems-and-mounting', 'Filesystems and mounting', 'Inspect mounted filesystems and understand mount options.', 'findmnt --real', 'TARGET SOURCE FSTYPE OPTIONS\n/      /dev/sda1 ext4 rw,relatime', 'Changing mount options remotely and failing to boot.', 'Validate fstab with findmnt --verify and keep a recovery path.', { tags: ['filesystems', 'mount', 'fstab'], difficulty: 'Intermediate', minutes: 9, caution: 'Invalid /etc/fstab entries can prevent boot. Test in a VM and document rollback.' }),
      s('disk-usage-and-inodes', 'Disk usage and inodes', 'Check capacity and inode exhaustion before they cause outages.', 'df -h; df -i', 'Filesystem Size Used Avail Use% Mounted on\n/dev/sda1 40G 12G 26G 32% /', 'Checking only capacity and ignoring inode exhaustion.', 'Monitor both block usage and inode usage with alerts.', { tags: ['disk', 'inodes', 'monitoring'], difficulty: 'Beginner', minutes: 7 }),
      s('backup-strategies', 'Backup strategies', 'Design backup scope, frequency, retention, encryption, and restore testing.', 'rsync --dry-run -av /etc/ /tmp/etc-backup/', 'sending incremental file list\n./\nsshd_config', 'Assuming a copy exists without testing restore.', 'Use the 3-2-1 principle and schedule restore tests.', { tags: ['backup', 'restore', 'rsync'], difficulty: 'Intermediate', minutes: 9 }),
      s('system-maintenance', 'Routine system maintenance', 'Review failed units, logs, updates, certificates, and capacity on a schedule.', 'systemctl list-units --failed --no-pager', '0 loaded units listed.', 'Only reacting after an outage instead of maintaining a schedule.', 'Create a documented maintenance checklist with owners and evidence.', { tags: ['maintenance', 'operations', 'checklist'], difficulty: 'Intermediate', minutes: 8 }),
      s('remote-administration', 'Remote administration', 'Verify SSH client versions and safe remote-administration practices.', 'ssh -V', 'OpenSSH_9.6p1 Ubuntu-3ubuntu13', 'Using unencrypted or unmanaged remote-access channels.', 'Use SSH with keys, restricted access, logging, and a tested recovery path.', { tags: ['ssh', 'remote', 'administration'], difficulty: 'Beginner', minutes: 8 }),
      s('configuration-management-basics', 'Configuration management basics', 'Understand declarative configuration management with Ansible and verify tool availability.', 'command -v ansible >/dev/null && ansible --version | head -n 2 || echo "Ansible not installed"', 'ansible [core 2.16]', 'Using automation without version control or review.', 'Store automation in Git, review changes, and test against a lab host first.', { tags: ['ansible', 'automation', 'configuration'], difficulty: 'Intermediate', minutes: 8 }),
      s('server-boot-process', 'The Linux boot process', 'Trace firmware, bootloader, kernel, initramfs, and systemd targets.', 'systemctl list-units --type=target --no-pager', 'multi-user.target loaded active active Multi-User System', 'Assuming a service starts at boot because it is running now.', 'Verify enabled units and target dependencies when troubleshooting boot.', { tags: ['boot', 'grub', 'systemd'], difficulty: 'Intermediate', minutes: 9 }),
      s('resource-limits', 'Resource limits', 'Inspect shell and process resource limits and understand their security impact.', 'ulimit -a', 'open files (-n) 1024\nmax user processes (-u) 15485', 'Setting limits without understanding application requirements.', 'Test limits against application load and document changes.', { tags: ['ulimit', 'resources', 'limits'], difficulty: 'Intermediate', minutes: 8 }),
    ],
  },
  {
    slug: '07-security-fundamentals',
    title: 'Linux Security Fundamentals',
    description: 'CIA triad, threat modeling, attack surface, defense in depth, least privilege, authentication, cryptography, and risk.',
    icon: 'Shield',
    difficulty: 'Beginner',
    how: 'Security is a set of trade-offs: protect confidentiality, integrity, and availability while keeping the system usable. Threat modeling identifies what matters and how it could be attacked.',
    architecture: 'Controls are layered across identity, network, host, application, data, and monitoring. No single control is sufficient; prevention, detection, and recovery must work together.',
    real: 'Administrators use security principles to prioritize work: remove unnecessary exposure, enforce least privilege, and verify that controls actually work.',
    config: '```text\n# A simple control register entry\nControl: SSH key-only authentication\nRisk: Credential brute force\nEvidence: sshd_config + login test\nOwner: Platform team\nReview: Quarterly\n```',
    security: ['Start from assets and threats, not tools.', 'Prefer prevention and detection together.', 'Record assumptions and unknowns.'],
    resources: [R.nist123, R.owasp, R.mitre],
    videos: [V.redhatDeep, V.lltvSecurity],
    lessons: [
      s('cia-triad', 'The CIA triad', 'Apply confidentiality, integrity, and availability to Linux controls.', 'sha256sum /etc/hostname', 'a1b2c3...  /etc/hostname', 'Optimizing one security goal while silently breaking another.', 'Evaluate every control for its effect on confidentiality, integrity, and availability.', { tags: ['cia', 'risk', 'principles'], difficulty: 'Beginner', minutes: 7 }),
      s('threat-models', 'Threat modeling', 'Identify assets, adversaries, entry points, and mitigations for a Linux host.', 'ss -tuln', 'tcp LISTEN 0 128 0.0.0.0:22\nudp UNCONN 0 0 127.0.0.53:53', 'Building a threat model from assumptions without checking the actual system.', 'Validate the model with evidence from the host and network.', { tags: ['threat-model', 'risk', 'architecture'], difficulty: 'Intermediate', minutes: 9 }),
      s('attack-surface', 'Attack surface', 'Inventory services, accounts, permissions, and network exposure.', 'systemctl list-unit-files --state=enabled --no-pager', 'ssh.service enabled\ncron.service enabled', 'Counting a service as safe just because it is not publicly reachable now.', 'Reduce exposure and document why each service is required.', { tags: ['attack-surface', 'services', 'exposure'], difficulty: 'Beginner', minutes: 8 }),
      s('defense-in-depth', 'Defense in depth', 'Layer identity, network, host, application, and monitoring controls.', 'sudo ufw status verbose; getenforce 2>/dev/null || aa-status 2>/dev/null || true', 'Status: active\nDefault: deny (incoming), allow (outgoing)', 'Assuming one control is sufficient.', 'Verify each layer independently and monitor for control failure.', { tags: ['defense-in-depth', 'controls', 'layers'], difficulty: 'Intermediate', minutes: 8 }),
      s('least-privilege', 'Least privilege', 'Find privileged accounts and reduce standing access.', 'awk -F: \'$3==0 {print $1}\' /etc/passwd', 'root', 'Leaving shared administrative accounts and broad sudo rules.', 'Use named accounts, command-scoped sudo, and periodic access review.', { tags: ['least-privilege', 'accounts', 'sudo'], difficulty: 'Beginner', minutes: 8 }),
      s('authentication-vs-authorization', 'Authentication vs authorization', 'Distinguish identity verification from permission decisions.', 'id', 'uid=1000(student) gid=1000(student) groups=1000(student),27(sudo)', 'Confusing a successful login with permission to perform an action.', 'Test both identity and permission boundaries in a lab.', { tags: ['authentication', 'authorization', 'identity'], difficulty: 'Beginner', minutes: 7 }),
      s('cryptography-basics', 'Cryptography basics', 'Understand hashing, symmetric encryption, asymmetric keys, and TLS in Linux.', 'openssl version', 'OpenSSL 3.0.13 30 Jan 2024', 'Inventing custom cryptography or disabling certificate verification.', 'Use standard libraries and protocols; never disable verification to “make it work.”', { tags: ['cryptography', 'tls', 'openssl'], difficulty: 'Intermediate', minutes: 9 }),
      s('secure-configuration-principles', 'Secure configuration principles', 'Apply secure defaults, explicit permissions, and configuration validation.', 'stat -c \'%a %U:%G %n\' /etc/ssh/sshd_config', '644 root:root /etc/ssh/sshd_config', 'Changing multiple settings at once without testing.', 'Change one control at a time and verify the result.', { tags: ['configuration', 'defaults', 'verification'], difficulty: 'Intermediate', minutes: 8 }),
      s('risk-management', 'Risk management', 'Prioritize findings by likelihood, impact, evidence, and business context.', 'journalctl -p err --since "24 hours ago" --no-pager | head', '-- Logs begin ...\nerror...', 'Treating every finding as critical or ignoring all of them.', 'Rank by risk and document acceptance decisions.', { tags: ['risk', 'prioritization', 'governance'], difficulty: 'Intermediate', minutes: 8 }),
    ],
  },
  {
    slug: '08-ssh-security',
    title: 'SSH Security',
    description: 'SSH authentication, keys, sshd configuration, access restriction, MFA, certificates, tunneling, and Fail2ban.',
    icon: 'ShieldCheck',
    difficulty: 'Intermediate',
    how: 'SSH establishes an encrypted session and authenticates the server and user. Public-key authentication proves possession of a private key without sending it over the network.',
    architecture: 'The client and server negotiate algorithms, verify host keys, authenticate the user, and open channels. sshd reads configuration from /etc/ssh and can use PAM, keys, certificates, or MFA.',
    real: 'SSH is the primary administrative path to most Linux servers. A mistake can lock out the administrator; a weak configuration can expose the host to credential attacks.',
    config: '```text\n# /etc/ssh/sshd_config.d/10-hardening.conf\nPermitRootLogin no\nPasswordAuthentication no\nPubkeyAuthentication yes\nAllowGroups sudo\n```',
    security: ['Test sshd configuration with sshd -t before reloading.', 'Keep a second session, console, or snapshot open during changes.', 'Prefer keys or certificates and restrict source networks.'],
    resources: [R.openssh, R.ubuntu, R.fail2ban],
    videos: [V.lltvSsh, V.lltvSecurity],
    lessons: [
      'o:04-ssh-security/what-is-ssh',
      'o:04-ssh-security/how-ssh-authentication-works',
      'o:04-ssh-security/password-authentication',
      'o:04-ssh-security/public-key-authentication',
      'o:04-ssh-security/ssh-key-generation',
      'o:04-ssh-security/ssh-configuration-files',
      'o:04-ssh-security/understanding-sshd-config',
      'o:04-ssh-security/disabling-root-ssh-login-safely',
      'o:04-ssh-security/restricting-ssh-users',
      'o:04-ssh-security/changing-ssh-settings-safely',
      'o:04-ssh-security/testing-ssh-configuration',
      'o:04-ssh-security/ssh-security-best-practices',
      'o:06-fail2ban/what-is-brute-force',
      'o:06-fail2ban/understanding-failed-login-attempts',
      'o:06-fail2ban/what-is-fail2ban',
      'o:06-fail2ban/installing-fail2ban',
      'o:06-fail2ban/understanding-jail-configuration',
      'o:06-fail2ban/protecting-ssh-with-fail2ban',
      'o:06-fail2ban/understanding-ban-thresholds',
      'o:06-fail2ban/checking-fail2ban-status',
      'o:06-fail2ban/unbanning-legitimate-users',
      'o:06-fail2ban/understanding-fail2ban-logs',
      s('ssh-multi-factor-authentication', 'SSH multi-factor authentication', 'Add a second authentication factor to SSH using PAM and a supported MFA method.', 'grep -R "AuthenticationMethods" /etc/ssh/sshd_config /etc/ssh/sshd_config.d 2>/dev/null', 'AuthenticationMethods publickey,password', 'Enabling MFA without testing enrollment and recovery.', 'Test with a second session and document recovery for lost factors.', { tags: ['ssh', 'mfa', 'authentication'], difficulty: 'Advanced', minutes: 10, caution: 'MFA changes can lock out access. Test with console access and a recovery account.' }),
      s('ssh-certificates', 'SSH certificates', 'Understand short-lived SSH certificates signed by a trusted CA.', 'ssh-keygen -L -f /etc/ssh/ssh_host_ed25519_key.pub 2>/dev/null | head', 'Type: ssh-ed25519-cert-v01@openssh.com', 'Deploying a CA without revocation and inventory processes.', 'Document certificate lifetimes, principals, and revocation.', { tags: ['ssh', 'certificates', 'pki'], difficulty: 'Advanced', minutes: 10 }),
      s('ssh-tunneling-and-port-forwarding', 'SSH tunneling and port forwarding', 'Use local and remote forwarding to reach services securely.', 'ssh -L 8080:127.0.0.1:80 opsadmin@192.0.2.10 -N', '(no output while tunnel is active)', 'Leaving tunnels open or exposing internal services broadly.', 'Use narrow binds, document tunnels, and close them when finished.', { tags: ['ssh', 'tunnel', 'forwarding'], difficulty: 'Advanced', minutes: 10 }),
    ],
  },
  {
    slug: '09-firewall-network-defence',
    title: 'Firewall and Network Defence',
    description: 'Default-deny design, UFW, nftables, iptables, firewalld, segmentation, VPNs, IDS, and exposure assessment.',
    icon: 'Flame',
    difficulty: 'Intermediate',
    how: 'A firewall evaluates packets against rules and policies. Stateful firewalls track connections so replies to allowed flows can pass without broadly opening ports.',
    architecture: 'Netfilter hooks in the kernel inspect traffic. User-space tools such as ufw, nft, iptables, and firewalld manage rule sets. Segmentation and VPNs limit reachability.',
    real: 'Firewalls reduce exposure but can also cause outages. Rule order, source restrictions, and access preservation are as important as the default policy.',
    config: '```text\n# UFW plan example\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow from 192.0.2.0/24 to any port 22 proto tcp\nsudo ufw allow 80,443/tcp\n```',
    security: ['Allow management access before enabling default-deny inbound.', 'Document the business reason for every open port.', 'Test from an external host and keep a console recovery path.'],
    resources: [R.nft, R.wireguard, R.nmap, R.ubuntu],
    videos: [V.lltvSecurity, V.fccNetwork],
    lessons: [
      'o:05-firewall/what-is-a-firewall',
      'o:05-firewall/why-servers-need-firewalls',
      'o:05-firewall/incoming-and-outgoing-traffic',
      'o:05-firewall/default-deny-policies',
      'o:05-firewall/understanding-ufw',
      'o:05-firewall/installing-ufw',
      'o:05-firewall/checking-firewall-status',
      'o:05-firewall/allowing-ssh',
      'o:05-firewall/allowing-http-and-https',
      'o:05-firewall/blocking-unnecessary-ports',
      'o:05-firewall/managing-firewall-rules',
      'o:05-firewall/firewall-troubleshooting',
      s('nftables-fundamentals', 'nftables fundamentals', 'Read a modern nftables ruleset and understand tables, chains, and rules.', 'sudo nft list ruleset', 'table inet filter {\n  chain input {\n    type filter hook input priority 0; policy drop;\n  }\n}', 'Replacing a working ruleset without exporting it first.', 'Export and back up the ruleset before changes, and test with a console session.', { tags: ['nftables', 'firewall', 'rules'], difficulty: 'Advanced', minutes: 10 }),
      s('iptables-fundamentals', 'iptables fundamentals', 'Inspect legacy iptables rules and understand chains and targets.', 'sudo iptables -S', '-P INPUT DROP\n-A INPUT -p tcp --dport 22 -j ACCEPT', 'Assuming iptables and nftables are independent when the system uses compatibility layers.', 'Identify the active firewall backend before editing rules.', { tags: ['iptables', 'firewall', 'rules'], difficulty: 'Advanced', minutes: 9 }),
      s('firewalld-fundamentals', 'firewalld fundamentals', 'Inspect zones and services in a firewalld-managed system.', 'command -v firewall-cmd >/dev/null && sudo firewall-cmd --list-all || echo "firewalld not installed"', 'public (active)\n  services: ssh\n  ports: 443/tcp', 'Mixing direct rules with zone configuration.', 'Use the supported management interface and document zone intent.', { tags: ['firewalld', 'firewall', 'zones'], difficulty: 'Intermediate', minutes: 8 }),
      s('network-segmentation', 'Network segmentation', 'Use routing and network boundaries to limit lateral movement.', 'ip route', 'default via 192.0.2.1 dev ens33\n10.20.0.0/24 via 192.0.2.254 dev ens33', 'Segmenting networks on paper without enforcing rules.', 'Test reachability between segments and monitor denied traffic.', { tags: ['segmentation', 'network', 'zones'], difficulty: 'Intermediate', minutes: 9 }),
      s('wireguard-vpn', 'WireGuard VPN', 'Inspect a WireGuard interface and understand key-based tunnels.', 'sudo wg show', 'interface: wg0\n  listening port: 51820\n  peer: ...', 'Exposing the VPN management port to the entire internet without controls.', 'Restrict management access, rotate keys, and document peer inventory.', { tags: ['wireguard', 'vpn', 'encryption'], difficulty: 'Advanced', minutes: 10 }),
      s('intrusion-detection-systems', 'Intrusion detection systems', 'Understand network IDS placement, signatures, and alert tuning.', 'systemctl status suricata --no-pager 2>/dev/null || echo "Suricata not installed"', '● suricata.service - Suricata IDS/IPS', 'Deploying IDS signatures without a tuning and response process.', 'Tune alerts, define ownership, and test detection with safe traffic.', { tags: ['ids', 'suricata', 'monitoring'], difficulty: 'Advanced', minutes: 9 }),
      s('network-exposure-assessment', 'Network exposure assessment', 'Map listening sockets, bind addresses, and firewall scope.', 'sudo ss -tulnp', 'tcp LISTEN 0 128 0.0.0.0:22 users:(("sshd",pid=720,fd=3))', 'Treating every listening socket as internet-exposed without checking routing and firewall.', 'Correlate socket bind address, routing, firewall, and service purpose.', { tags: ['exposure', 'ss', 'assessment'], difficulty: 'Intermediate', minutes: 8 }),
    ],
  },
  {
    slug: '10-server-hardening',
    title: 'Linux Server Hardening',
    description: 'Hardening methodology, service minimization, kernel and filesystem hardening, GRUB, AppArmor, SELinux, and CIS baselines.',
    icon: 'Shield',
    difficulty: 'Advanced',
    how: 'Hardening removes unnecessary functionality and applies secure configuration. It must be evidence-based, reversible, and verified against the actual workload.',
    architecture: 'Controls span packages, services, accounts, permissions, kernel parameters, mandatory access control, boot integrity, and monitoring. Baselines make the desired state explicit.',
    real: 'Hardening reduces attack surface but can break applications. The safe pattern is baseline, change, verify, and document rollback.',
    config: '```text\n# /etc/sysctl.d/60-security.conf\nkernel.randomize_va_space = 2\nkernel.kptr_restrict = 2\nkernel.dmesg_restrict = 1\n```',
    security: ['Baseline before changing and keep a snapshot.', 'Verify each control with evidence.', 'Do not disable security features to make a broken application work.'],
    resources: [R.cisec, R.nist123, R.apparmor, R.selinux, R.redhat],
    videos: [V.redhatDeep, V.lltvSsh],
    lessons: [
      'o:10-server-hardening/what-is-server-hardening',
      'o:10-server-hardening/server-hardening-methodology',
      'o:10-server-hardening/removing-unnecessary-services',
      'o:10-server-hardening/securing-ssh',
      'o:10-server-hardening/configuring-firewalls',
      'o:10-server-hardening/managing-privileges',
      'o:10-server-hardening/securing-files',
      'o:10-server-hardening/applying-security-updates',
      'o:10-server-hardening/enabling-intrusion-protection',
      'o:10-server-hardening/backup-and-recovery',
      'o:10-server-hardening/production-hardening-checklist',
      'o:10-server-hardening/post-hardening-verification',
      s('cis-benchmarks', 'CIS benchmarks', 'Select and assess against a recognized secure configuration baseline.', 'command -v oscap >/dev/null && oscap --version || echo "OpenSCAP not installed"', 'OpenSCAP command line tool (oscap) 1.3.8', 'Applying benchmark controls without understanding application requirements.', 'Assess first, prioritize, and test changes in a lab.', { tags: ['cis', 'benchmark', 'compliance'], difficulty: 'Advanced', minutes: 10 }),
      s('kernel-hardening-sysctl', 'Kernel hardening with sysctl', 'Inspect security-relevant kernel parameters without changing them.', 'sysctl -a 2>/dev/null | grep -E "kernel\\.(randomize_va_space|kptr_restrict|dmesg_restrict)"', 'kernel.randomize_va_space = 2\nkernel.kptr_restrict = 2\nkernel.dmesg_restrict = 1', 'Applying sysctl changes without persistence or rollback.', 'Use /etc/sysctl.d, test in a VM, and verify with sysctl --system.', { tags: ['sysctl', 'kernel', 'hardening'], difficulty: 'Advanced', minutes: 9 }),
      s('filesystem-hardening', 'Filesystem hardening', 'Review mount options and sensitive filesystem permissions.', 'findmnt -o TARGET,SOURCE,FSTYPE,OPTIONS /tmp /var /home', 'TARGET SOURCE FSTYPE OPTIONS\n/tmp   tmpfs  tmpfs  rw,nosuid,nodev,noexec', 'Copying mount options without checking application requirements.', 'Test noexec/nosuid options against applications before production.', { tags: ['filesystem', 'mount', 'hardening'], difficulty: 'Advanced', minutes: 9 }),
      s('secure-boot-grub', 'Secure Boot and GRUB', 'Inspect boot integrity features and protect the bootloader configuration.', 'mokutil --sb-state 2>/dev/null || echo "mokutil not installed"; ls -l /boot/grub/grub.cfg 2>/dev/null', 'SecureBoot enabled\n-rw-r--r-- 1 root root ... /boot/grub/grub.cfg', 'Leaving the bootloader editable by unprivileged users.', 'Restrict bootloader permissions and document recovery procedures.', { tags: ['secure-boot', 'grub', 'boot'], difficulty: 'Advanced', minutes: 9 }),
      s('apparmor', 'AppArmor', 'Inspect AppArmor profiles and confinement status.', 'sudo aa-status', 'apparmor module is loaded.\nprofiles are loaded.', 'Disabling AppArmor globally instead of fixing the profile.', 'Prefer targeted profile updates and keep enforcement evidence.', { tags: ['apparmor', 'mac', 'hardening'], difficulty: 'Advanced', minutes: 9 }),
      s('selinux', 'SELinux', 'Inspect SELinux mode, policy, and denials.', 'getenforce 2>/dev/null; sestatus 2>/dev/null', 'Enforcing\nSELinux status: enabled', 'Setting SELinux to permissive permanently to avoid troubleshooting.', 'Use audit2why/audit2allow carefully and test policy changes.', { tags: ['selinux', 'mac', 'hardening'], difficulty: 'Advanced', minutes: 10 }),
      s('service-minimization', 'Service minimization', 'Find enabled services and justify each one.', 'systemctl list-unit-files --state=enabled --no-pager', 'ssh.service enabled\ncron.service enabled', 'Disabling services without checking dependencies.', 'Map services to business requirements and test after changes.', { tags: ['services', 'attack-surface', 'hardening'], difficulty: 'Intermediate', minutes: 8 }),
    ],
  },
  {
    slug: '11-security-auditing-monitoring',
    title: 'Security Auditing and Monitoring',
    description: 'Logs, journald, rsyslog, auditd, AIDE, Lynis, OpenSCAP, file integrity, alerting, and metrics.',
    icon: 'SearchCheck',
    difficulty: 'Advanced',
    how: 'Auditing collects evidence; monitoring detects change. Logs, audit rules, file-integrity baselines, and metrics provide different views of system behavior.',
    architecture: 'journald collects structured logs, rsyslog can forward them, auditd records security events, AIDE detects file changes, and tools such as Lynis and OpenSCAP assess configuration.',
    real: 'Detection depends on coverage and review. Logs that are collected but never reviewed do not improve security.',
    config: '```text\n# auditd rule example (load with augenrules --load)\n-w /etc/ssh/sshd_config -p wa -k ssh_config\n-w /etc/sudoers -p wa -k sudoers\n```',
    security: ['Protect logs from unauthorized modification.', 'Tune alerts to reduce noise.', 'Test detection rules with safe, authorized activity.'],
    resources: [R.auditd, R.aide, R.lynis, R.openscap, R.systemd],
    videos: [V.lltvSystemd, V.redhatDeep],
    lessons: [
      'o:08-logging/what-are-linux-logs',
      'o:08-logging/understanding-var-log',
      'o:08-logging/authentication-logs',
      'o:08-logging/understanding-journalctl',
      'o:08-logging/monitoring-ssh-authentication',
      'o:08-logging/failed-login-investigation',
      'o:08-logging/system-service-logs',
      'o:08-logging/disk-usage-monitoring',
      'o:08-logging/memory-monitoring',
      'o:08-logging/cpu-monitoring',
      'o:08-logging/log-rotation',
      'o:08-logging/security-event-investigation',
      s('auditd', 'The Linux audit daemon', 'Inspect audit rules and understand audit event collection.', 'sudo auditctl -l', '-w /etc/ssh/sshd_config -p wa -k ssh_config', 'Adding broad audit rules that generate huge volumes of noise.', 'Start with high-value files and tune the rule set.', { tags: ['auditd', 'auditing', 'events'], difficulty: 'Advanced', minutes: 10 }),
      s('file-integrity-aide', 'File integrity monitoring with AIDE', 'Use AIDE to compare filesystem state against a known baseline.', 'sudo aide --check', 'AIDE found differences between database and filesystem', 'Initializing the baseline after a compromise.', 'Initialize from a known-good state and store the database securely.', { tags: ['aide', 'file-integrity', 'monitoring'], difficulty: 'Advanced', minutes: 9 }),
      s('lynis-security-audit', 'Security auditing with Lynis', 'Run a read-only Lynis audit and interpret hardening suggestions.', 'sudo lynis audit system --quick', 'Lynis security scan\nHardening index: ...', 'Applying every suggestion without context.', 'Review findings against workload requirements and prioritize by risk.', { tags: ['lynis', 'auditing', 'hardening'], difficulty: 'Intermediate', minutes: 9 }),
      s('openscap-compliance', 'Compliance scanning with OpenSCAP', 'Understand SCAP content, profiles, and assessment reports.', 'oscap --version 2>/dev/null || echo "OpenSCAP not installed"', 'OpenSCAP command line tool (oscap)', 'Scanning with the wrong profile or content version.', 'Match content to the OS version and document the profile used.', { tags: ['openscap', 'scap', 'compliance'], difficulty: 'Advanced', minutes: 9 }),
      s('rsyslog-central-logging', 'Central logging with rsyslog', 'Validate rsyslog configuration and understand forwarding rules.', 'sudo rsyslogd -N1', 'rsyslogd: version ...\nrsyslogd: End of config validation run. Bye.', 'Forwarding logs over the public internet without encryption.', 'Use a private network or TLS and restrict the collector.', { tags: ['rsyslog', 'logging', 'central'], difficulty: 'Advanced', minutes: 9 }),
      s('security-alerting', 'Security alerting', 'Design low-noise alerts for high-value events.', 'journalctl -p warning --since "24 hours ago" --no-pager | head', '-- Logs begin ...\nwarning: ...', 'Alerting on every failed login and causing alert fatigue.', 'Alert on thresholds, source reputation, and high-value accounts.', { tags: ['alerting', 'detection', 'monitoring'], difficulty: 'Intermediate', minutes: 8 }),
      s('log-analysis-journalctl', 'Log analysis with journalctl', 'Filter logs by time, unit, priority, and boot.', 'journalctl --since "1 hour ago" -o short-iso --no-pager | tail -n 50', '2026-01-01T12:00:00+0000 host systemd[1]: ...', 'Reading only the last few lines without context.', 'Use time windows, units, and priorities together.', { tags: ['journalctl', 'logs', 'analysis'], difficulty: 'Intermediate', minutes: 8 }),
      s('monitoring-metrics', 'Monitoring key system metrics', 'Check uptime, memory, disk, and load as part of a monitoring baseline.', 'uptime; free -h; df -h', 'load average: 0.10, 0.08, 0.05\nMem: ...\n/dev/sda1 40G 12G 26G 32% /', 'Monitoring only CPU and ignoring disk and memory pressure.', 'Define thresholds and alert on trends, not just current values.', { tags: ['metrics', 'monitoring', 'capacity'], difficulty: 'Beginner', minutes: 7 }),
    ],
  },
  {
    slug: '12-vulnerability-assessment',
    title: 'Vulnerability Assessment',
    description: 'Vulnerability management, authorized enumeration, scanning, configuration audit, risk ranking, remediation, and verification.',
    icon: 'ScanSearch',
    difficulty: 'Advanced',
    how: 'Vulnerability assessment identifies weaknesses, validates exposure, and prioritizes remediation. A scanner finding is evidence to investigate, not proof of exploitation.',
    architecture: 'Assessment combines inventory, configuration review, authenticated scanning, version analysis, and risk context. Remediation is a change-management process with verification.',
    real: 'Teams use assessment to reduce risk systematically: inventory, scan, validate, prioritize, fix, and verify. Authorization and scope are mandatory.',
    config: '```text\n# Assessment record example\nScope: 192.0.2.0/24 (authorized lab)\nWindow: 2026-01-01 10:00-12:00 UTC\nTechnique: authenticated configuration review\nOwner: Security team\n```',
    security: ['Never scan without written authorization and a defined scope.', 'Validate findings before treating them as exploitable.', 'Retest after remediation and document exceptions.'],
    resources: [R.cisec, R.nmap, R.ubuntuCves, R.exploitdb, R.openscap],
    videos: [V.redhatDeep, V.lltvSecurity],
    lessons: [
      'o:09-security-auditing/what-is-a-security-audit',
      'o:09-security-auditing/security-assessment-methodology',
      'o:09-security-auditing/auditing-user-accounts',
      'o:09-security-auditing/identifying-privileged-users',
      'o:09-security-auditing/checking-uid-0-accounts',
      'o:09-security-auditing/inspecting-open-ports',
      'o:09-security-auditing/reviewing-running-services',
      'o:09-security-auditing/auditing-ssh-configuration',
      'o:09-security-auditing/auditing-firewall-rules',
      'o:09-security-auditing/checking-file-permissions',
      'o:09-security-auditing/reviewing-security-updates',
      'o:09-security-auditing/creating-security-reports',
      s('vulnerability-management', 'Vulnerability management', 'Track vulnerabilities from discovery through remediation and verification.', 'apt list --upgradable 2>/dev/null | head', 'Listing...\nopenssh-server/... [upgradable from: ...]', 'Tracking only scanner output without ownership or deadlines.', 'Assign owners, severity, deadlines, and retest evidence.', { tags: ['vulnerability', 'management', 'patching'], difficulty: 'Intermediate', minutes: 9 }),
      s('authenticated-vulnerability-scanning', 'Authenticated vulnerability scanning', 'Understand authenticated assessment and the additional visibility it provides.', 'nmap -sV 127.0.0.1', 'PORT   STATE SERVICE VERSION\n22/tcp open  ssh     OpenSSH ...', 'Scanning hosts outside the authorized scope.', 'Use written scope, rate limits, and a change window; scan localhost only in this lesson.', { tags: ['scanning', 'nmap', 'authorization'], difficulty: 'Advanced', minutes: 10, caution: 'Scanning networks without authorization can be illegal. This lesson scans localhost only.' }),
      s('risk-assessment', 'Risk assessment', 'Rank findings by exploitability, exposure, impact, and business context.', 'apt list --upgradable 2>/dev/null | wc -l', '12', 'Ranking by scanner severity alone without asset context.', 'Combine severity with exposure, criticality, and compensating controls.', { tags: ['risk', 'prioritization', 'context'], difficulty: 'Intermediate', minutes: 9 }),
      s('remediation-and-verification', 'Remediation and verification', 'Plan a fix, verify the package or configuration state, and retest evidence.', 'apt-cache policy openssh-server | head', 'Installed: 1:9.6p1-3ubuntu13\nCandidate: 1:9.6p1-3ubuntu13.1', 'Declaring a fix complete without verification evidence.', 'Retest the exact finding and record the evidence.', { tags: ['remediation', 'verification', 'patching'], difficulty: 'Intermediate', minutes: 9 }),
      s('penetration-testing-ethics', 'Penetration testing ethics and authorization', 'Distinguish assessment from exploitation and understand rules of engagement.', 'nmap --version | head -n 2', 'Nmap version 7.94', 'Testing without written authorization or outside the agreed scope.', 'Use a signed scope, rules of engagement, and emergency contacts.', { tags: ['ethics', 'authorization', 'scope'], difficulty: 'Beginner', minutes: 8 }),
    ],
  },
  {
    slug: '13-incident-response-forensics',
    title: 'Incident Response and Linux Forensics',
    description: 'Detection, volatile evidence, memory and disk forensics, logs, timelines, containment, recovery, and reporting.',
    icon: 'Siren',
    difficulty: 'Advanced',
    how: 'Incident response contains and recovers from security events while preserving evidence. Forensics answers what happened, when, and how, using ordered, documented collection.',
    architecture: 'Response follows preparation, detection, analysis, containment, eradication, recovery, and lessons learned. Evidence handling preserves integrity through notes, hashes, and chain of custody.',
    real: 'A Linux server incident might involve unauthorized access, malware, data exposure, or insider misuse. Actions taken before evidence collection can destroy the investigation.',
    config: '```text\n# Evidence log fields\nCase ID:\nHost:\nCollector:\nUTC time:\nCommand:\nSHA256:\nStorage location:\n```',
    security: ['Preserve volatile evidence before reboot or shutdown.', 'Assume compromised credentials remain valid until rotated.', 'Document every action and who authorized it.'],
    resources: [R.sans, R.sansWhite, R.mitre, R.auditd],
    videos: [V.lltvSecurity, V.redhatDeep],
    lessons: [
      s('incident-response-lifecycle', 'Incident response lifecycle', 'Apply preparation, detection, analysis, containment, eradication, recovery, and lessons learned.', 'date -u; uptime', '2026-01-01 12:00:00 UTC\n 12:00:00 up 3 days, 2:10, 1 user, load average: 0.10', 'Skipping preparation and improvising during an incident.', 'Define roles, contacts, evidence storage, and escalation before an incident.', { tags: ['incident-response', 'lifecycle', 'preparation'], difficulty: 'Intermediate', minutes: 9 }),
      s('detecting-compromise', 'Detecting a compromise', 'Use logins, processes, sockets, and integrity alerts to identify suspicious activity.', 'last -a | head; who', 'root pts/0 192.0.2.20 ... still logged in', 'Ignoring unusual successful logins because they did not fail.', 'Correlate successful access, new processes, network connections, and file changes.', { tags: ['detection', 'logs', 'accounts'], difficulty: 'Intermediate', minutes: 9 }),
      s('volatile-evidence-collection', 'Collecting volatile evidence', 'Capture processes, network state, logged-in users, and memory-backed data first.', 'ps auxf; ss -tulnp; last -a | head', 'USER PID %CPU %MEM COMMAND\nroot 1 0.0 0.1 /sbin/init', 'Rebooting before collecting volatile evidence.', 'Use read-only commands and record UTC timestamps for each collection step.', { tags: ['forensics', 'evidence', 'volatile'], difficulty: 'Advanced', minutes: 10 }),
      s('memory-process-forensics', 'Memory and process forensics', 'Analyze process trees, command lines, and memory consumers for suspicious behavior.', 'ps -eo pid,ppid,user,stat,comm,args --sort=-%mem | head', 'PID PPID USER STAT COMMAND\n...', 'Killing a suspicious process before capturing its details.', 'Record PID, parent, command line, executable path, and network connections first.', { tags: ['forensics', 'memory', 'processes'], difficulty: 'Advanced', minutes: 10 }),
      s('disk-filesystem-forensics', 'Disk and filesystem forensics', 'Inventory disks and mounts before acquiring or examining filesystem evidence.', 'lsblk -f; findmnt', 'NAME FSTYPE LABEL UUID MOUNTPOINTS\nsda1 ext4 ... /', 'Mounting a suspect disk read-write and altering metadata.', 'Use write blockers or read-only mounts and compute hashes.', { tags: ['forensics', 'disk', 'filesystem'], difficulty: 'Advanced', minutes: 10 }),
      s('log-forensics', 'Log forensics', 'Search authentication and system logs for patterns around an incident time window.', 'journalctl --since "24 hours ago" --no-pager | grep -Ei "failed|accepted|error" | tail -n 50', 'sshd[...]: Accepted publickey for opsadmin ...', 'Searching without a time window and missing the relevant events.', 'Anchor on known timestamps and expand the window methodically.', { tags: ['forensics', 'logs', 'timeline'], difficulty: 'Advanced', minutes: 9 }),
      s('timeline-analysis', 'Timeline analysis', 'Build a UTC timeline from logs, file timestamps, and command history.', 'journalctl --since "24 hours ago" -o short-iso --no-pager | tail -n 30', '2026-01-01T12:00:00+0000 host sshd[...]: ...', 'Mixing timezones and producing a misleading timeline.', 'Normalize all timestamps to UTC and cite the source for each event.', { tags: ['timeline', 'forensics', 'analysis'], difficulty: 'Advanced', minutes: 9 }),
      s('containment-and-eradication', 'Containment and eradication', 'Choose and document containment actions before removing the cause.', 'sudo ufw status verbose', 'Status: active\nDefault: deny (incoming), allow (outgoing)', 'Deleting files or rebuilding before evidence is preserved.', 'Coordinate containment, preserve evidence, and document authorization.', { tags: ['containment', 'response', 'eradication'], difficulty: 'Advanced', minutes: 9, caution: 'Containment can disrupt services. Obtain authorization and document every action.' }),
      s('recovery-and-lessons-learned', 'Recovery and lessons learned', 'Restore from trusted data, verify integrity, monitor closely, and improve controls.', 'systemctl list-units --failed --no-pager', '0 loaded units listed.', 'Returning to normal operations without monitoring for recurrence.', 'Recover from trusted sources, rotate credentials, and run an after-action review.', { tags: ['recovery', 'lessons', 'operations'], difficulty: 'Intermediate', minutes: 9 }),
      s('reporting-security-incidents', 'Reporting security incidents', 'Write a factual incident report with timeline, evidence, impact, and recommendations.', 'sha256sum /var/log/auth.log 2>/dev/null', 'a1b2c3...  /var/log/auth.log', 'Writing conclusions without citing evidence.', 'Separate observed facts, analysis, and recommendations.', { tags: ['reporting', 'incident-response', 'evidence'], difficulty: 'Intermediate', minutes: 9 }),
    ],
  },
  {
    slug: '14-devsecops-container-security',
    title: 'DevSecOps and Container Security',
    description: 'Secure pipelines, infrastructure as code, Docker, Kubernetes, secrets, supply chain, image scanning, and deployment.',
    icon: 'Layers',
    difficulty: 'Advanced',
    how: 'DevSecOps integrates security checks into development and operations. Containers package applications but share the host kernel, so isolation and configuration matter.',
    architecture: 'CI/CD pipelines build and test artifacts; registries store images; orchestrators schedule containers; runtime controls limit privileges and network access.',
    real: 'Most container incidents involve excessive privileges, exposed secrets, vulnerable images, or misconfigured orchestration. Prevention belongs in the pipeline.',
    config: '```dockerfile\n# Dockerfile hardening example\nFROM debian:bookworm-slim\nRUN useradd --system --uid 10001 app\nUSER 10001\nENTRYPOINT ["/usr/local/bin/app"]\n```',
    security: ['Never bake secrets into images or commit them to Git.', 'Run containers as non-root with read-only filesystems where possible.', 'Scan images and dependencies and pin versions by digest.'],
    resources: [R.docker, R.kubernetes, R.ansible, R.owasp],
    videos: [V.dockerSecurity, V.dockerAudit],
    lessons: [
      s('devsecops-principles', 'DevSecOps principles', 'Integrate security into planning, code, build, test, deploy, and operate.', 'git --version; docker --version 2>/dev/null || true', 'git version 2.43.0\ndocker version 26.1.3', 'Treating security as a final gate instead of an ongoing practice.', 'Automate checks and make security evidence visible in the pipeline.', { tags: ['devsecops', 'pipeline', 'culture'], difficulty: 'Intermediate', minutes: 8 }),
      s('infrastructure-as-code-security', 'Infrastructure as code security', 'Review IaC for least privilege, encryption, and unsafe defaults.', 'terraform --version 2>/dev/null || echo "Terraform not installed"', 'Terraform v1.8.5', 'Applying unreviewed infrastructure changes directly to production.', 'Store IaC in Git, review plans, and scan for misconfiguration.', { tags: ['iac', 'terraform', 'review'], difficulty: 'Advanced', minutes: 9 }),
      s('container-security-basics', 'Container security basics', 'Understand namespaces, cgroups, capabilities, and image layers.', 'docker info --format "{{.SecurityOptions}}" 2>/dev/null || echo "Docker not available"', '[name=seccomp,profile=builtin name=cgroupns]', 'Assuming containers are a complete security boundary.', 'Use non-root users, minimal images, and runtime controls.', { tags: ['containers', 'isolation', 'linux'], difficulty: 'Intermediate', minutes: 9 }),
      s('docker-security', 'Docker security', 'Inspect running containers and reduce privilege and network exposure.', 'docker ps --format "table {{.Names}}\\t{{.Image}}\\t{{.Ports}}" 2>/dev/null || echo "Docker not available"', 'NAMES IMAGE PORTS\nweb   nginx:1.27 0.0.0.0:8080->80/tcp', 'Publishing ports on all interfaces unintentionally.', 'Bind to specific addresses and restrict published ports.', { tags: ['docker', 'containers', 'hardening'], difficulty: 'Advanced', minutes: 9 }),
      s('kubernetes-security-basics', 'Kubernetes security basics', 'Understand RBAC, service accounts, network policies, admission, and secrets.', 'kubectl version --client 2>/dev/null || echo "kubectl not installed"', 'Client Version: v1.30.0', 'Granting cluster-admin to application service accounts.', 'Use least privilege RBAC and namespace-scoped permissions.', { tags: ['kubernetes', 'rbac', 'orchestration'], difficulty: 'Advanced', minutes: 10 }),
      s('secrets-management', 'Secrets management', 'Find accidental secret patterns and move secrets into a managed store.', 'grep -RIn --exclude-dir=.git --exclude-dir=node_modules "PASSWORD=" . 2>/dev/null | head', './example.ini:2:PASSWORD=REDACTED_EXAMPLE', 'Committing secrets and only removing them in the latest commit.', 'Rotate exposed secrets and use a secret manager; history must be cleaned too.', { tags: ['secrets', 'git', 'ci-cd'], difficulty: 'Intermediate', minutes: 9, caution: 'If this search finds a real secret, do not share it. Rotate it and follow your incident process.' }),
      s('ci-cd-security', 'CI/CD security', 'Review pipeline permissions, untrusted input, and artifact handling.', 'git status --short; git log --oneline -5', ' M README.md\nabc123 Update pipeline', 'Granting write tokens to untrusted pull-request workflows.', 'Use least-privilege tokens and require review for sensitive jobs.', { tags: ['ci-cd', 'pipeline', 'permissions'], difficulty: 'Advanced', minutes: 9 }),
      s('supply-chain-security', 'Supply chain security', 'Understand dependency, image, and build provenance risks.', 'docker images --digests 2>/dev/null || echo "Docker not available"', 'REPOSITORY TAG DIGEST ...', 'Using floating tags without verifying digests or provenance.', 'Pin versions, verify signatures, and scan dependencies.', { tags: ['supply-chain', 'images', 'provenance'], difficulty: 'Advanced', minutes: 9 }),
      s('image-scanning', 'Image scanning', 'Scan container images for known vulnerabilities and prioritize fixes.', 'trivy --version 2>/dev/null || docker scout version 2>/dev/null || echo "No scanner installed"', 'Version: 0.52.0', 'Treating every image finding as an immediate production emergency.', 'Prioritize exploitable and reachable vulnerabilities and rebuild images.', { tags: ['scanning', 'images', 'vulnerabilities'], difficulty: 'Advanced', minutes: 9 }),
      s('secure-deployment-pipeline', 'Secure deployment pipeline', 'Design a pipeline with review, tests, scanning, signing, and controlled rollout.', 'git log --oneline -5', 'abc123 Add security test\nf00dba Fix dependency', 'Skipping tests or approvals to speed up deployment.', 'Automate controls but preserve human approval for high-impact changes.', { tags: ['deployment', 'pipeline', 'controls'], difficulty: 'Advanced', minutes: 9 }),
    ],
  },
  {
    slug: '15-professional-projects',
    title: 'Professional Linux Infrastructure Projects',
    description: 'End-to-end projects: secure server build, SSH, firewall, logging, audit automation, web hardening, compliance, incident response, and capstone.',
    icon: 'GraduationCap',
    difficulty: 'Advanced',
    how: 'Professional projects combine technical controls with scope, evidence, rollback, verification, and documentation. The goal is a result another administrator can reproduce and trust.',
    architecture: 'Each project follows the same lifecycle: define scope, baseline, change safely, verify, document, and review. Evidence and authorization are part of the deliverable.',
    real: 'Employers value the ability to plan, execute, and explain a secure change—not just run commands. Build a portfolio with reproducible evidence.',
    config: '```text\n# Project evidence pack\n01-scope.md\n02-baseline/\n03-changes.diff\n04-verification/\n05-rollback.md\n06-lessons-learned.md\n```',
    security: ['Keep lab environments isolated.', 'Never use production credentials in coursework.', 'Document authorization and rollback for every change.'],
    resources: [R.nist123, R.cisec, R.lynis, R.sans],
    videos: [V.fccServer, V.lltvSecurity],
    lessons: [
      s('deploy-secure-ubuntu-server', 'Project: deploy and baseline Ubuntu Server', 'Install, baseline, and document a fresh Ubuntu Server VM.', 'hostnamectl; cat /etc/os-release', 'Static hostname: lab-server\nPRETTY_NAME="Ubuntu 24.04 LTS"', 'Installing packages and changing settings before recording a baseline.', 'Capture evidence, snapshot, and document rollback before changes.', { tags: ['project', 'ubuntu', 'baseline'], difficulty: 'Beginner', minutes: 12 }),
      s('secure-ssh-project', 'Project: harden SSH safely', 'Move to key-based access, restrict users, validate sshd, and test recovery.', 'sudo sshd -t', '(no output means syntax is valid)', 'Disabling password login before proving key access.', 'Keep a second session and console recovery open.', { tags: ['project', 'ssh', 'hardening'], difficulty: 'Intermediate', minutes: 12, caution: 'SSH changes can lock you out. Preserve console access and test in a new session.' }),
      s('production-firewall-project', 'Project: default-deny firewall', 'Plan, apply, verify, and roll back a default-deny firewall for a lab service.', 'sudo ufw status verbose', 'Status: active\nDefault: deny (incoming), allow (outgoing)', 'Enabling default-deny before allowing management access.', 'Allow management access first and test from a separate host.', { tags: ['project', 'firewall', 'verification'], difficulty: 'Intermediate', minutes: 12, caution: 'Firewall changes can interrupt access. Keep console access and document rollback.' }),
      s('centralized-logging-project', 'Project: centralized logging', 'Forward authentication logs to a collector and create a low-noise alert.', 'sudo rsyslogd -N1', 'rsyslogd: End of config validation run. Bye.', 'Opening the log collector to the internet.', 'Use a private network, restrict access, and encrypt transport.', { tags: ['project', 'logging', 'alerting'], difficulty: 'Advanced', minutes: 12 }),
      s('automated-security-audit', 'Project: automated security audit', 'Write and validate a read-only audit script with ShellCheck.', 'shellcheck audit.sh', '(no output means no issues found)', 'Writing a script that changes the system during an audit.', 'Keep it read-only by default and test missing-command handling.', { tags: ['project', 'bash', 'audit'], difficulty: 'Intermediate', minutes: 12 }),
      s('harden-web-server', 'Project: harden a web server', 'Minimize services, configure lab TLS, add headers, and verify exposure.', 'sudo nginx -t', 'nginx: configuration file ... test is successful', 'Exposing default sites or admin interfaces.', 'Remove defaults, test configuration, and verify externally.', { tags: ['project', 'web', 'hardening'], difficulty: 'Advanced', minutes: 12 }),
      s('cis-benchmark-assessment', 'Project: CIS-style benchmark assessment', 'Assess a lab host against a recognized baseline and rank remediation.', 'sudo lynis audit system --quick', 'Hardening index: ...', 'Marking controls compliant without evidence.', 'Record evidence for every result and document unknowns.', { tags: ['project', 'cis', 'assessment'], difficulty: 'Advanced', minutes: 12 }),
      s('incident-response-tabletop', 'Project: incident-response tabletop', 'Run a tabletop exercise for a compromised Linux server.', 'date -u; who', '2026-01-01 12:00:00 UTC\nopsadmin pts/0 ...', 'Rebooting before preserving volatile evidence.', 'Capture volatile data first and document chain of custody.', { tags: ['project', 'incident', 'forensics'], difficulty: 'Intermediate', minutes: 12 }),
      s('serverguard-integration-project', 'Project: integrate ServerGuard', 'Install ServerGuard in a lab, run a read-only scan, and design a review workflow.', 'python3 serverguard.py scan', 'ServerGuard security report\nFindings: ...\nJSON report saved to: reports/...', 'Running the toolkit against an unauthorized host.', 'Use only authorized systems and treat recommendations as review items.', { tags: ['project', 'serverguard', 'audit'], difficulty: 'Intermediate', minutes: 12 }),
      s('capstone-security-project', 'Capstone: secure and document a Linux service', 'Combine hardening, logging, auditing, backup, and incident readiness in one build.', 'systemctl list-units --failed --no-pager', '0 loaded units listed.', 'Hardening without a baseline or recovery test.', 'Produce an evidence pack with architecture, controls, and restore test.', { tags: ['project', 'capstone', 'portfolio'], difficulty: 'Advanced', minutes: 15 }),
    ],
  },
  {
    slug: '16-serverguard-applied-project',
    title: 'ServerGuard Applied Project',
    description: 'Study the ServerGuard Python repository: purpose, architecture, installation, configuration, safe scanning, findings, reporting, and extension.',
    icon: 'Github',
    difficulty: 'Intermediate',
    how: 'ServerGuard is a read-oriented Python CLI for auditing Linux security configuration. It collects evidence, evaluates findings, and produces reports for review.',
    architecture: 'The CLI parses commands, the scanner orchestrates modules, modules collect evidence, models normalize findings, and reporting produces JSON and human-readable output.',
    real: 'ServerGuard demonstrates how defensive tooling should behave: read-only by default, explain findings, and require authorization before remediation.',
    config: '```bash\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -e .\npython3 serverguard.py scan\n```',
    security: ['Run only on authorized systems.', 'Review findings; do not apply remediation blindly.', 'Treat reports as sensitive host data.'],
    resources: [R.serverguard, R.man, R.lynis],
    videos: [V.redhatDeep, V.lltvSecurity],
    lessons: [
      'o:11-serverguard-toolkit/introduction-to-serverguard',
      'o:11-serverguard-toolkit/serverguard-architecture',
      'o:11-serverguard-toolkit/installing-serverguard',
      'o:11-serverguard-toolkit/understanding-project-structure',
      'o:11-serverguard-toolkit/understanding-python-modules',
      'o:11-serverguard-toolkit/running-the-first-security-scan',
      'o:11-serverguard-toolkit/understanding-scanner-output',
      'o:11-serverguard-toolkit/understanding-security-findings',
      'o:11-serverguard-toolkit/generating-json-reports',
      'o:11-serverguard-toolkit/understanding-severity-levels',
      'o:11-serverguard-toolkit/understanding-remediation-recommendations',
      'o:11-serverguard-toolkit/testing-serverguard',
      'o:11-serverguard-toolkit/troubleshooting',
      'o:11-serverguard-toolkit/extending-serverguard',
    ],
  },
]

function sectionMap(markdown) {
  const map = {}
  const re = /^##\s+(.+?)\s*$/gm
  const matches = [...markdown.matchAll(re)]
  matches.forEach((match, index) => {
    const start = match.index + match[0].length
    const end = index + 1 < matches.length ? matches[index + 1].index : markdown.length
    map[match[1].trim().toLowerCase()] = markdown.slice(start, end).trim()
  })
  return map
}

function getSection(map, name) {
  const key = name.toLowerCase()
  if (map[key]) return map[key]
  const found = Object.keys(map).find((k) => k.startsWith(key))
  return found ? map[found] : ''
}

function bullets(text) {
  return text.split('\n')
    .map((line) => line.trim())
    .filter((line) => /^[-*]\s+/.test(line))
    .map((line) => line.replace(/^[-*]\s+/, '').replace(/\*\*/g, '').trim())
    .filter(Boolean)
}

function numbered(text) {
  return text.split('\n')
    .map((line) => line.trim())
    .filter((line) => /^\d+\.\s+/.test(line))
    .map((line) => line.replace(/^\d+\.\s+/, '').replace(/\*\*/g, '').trim())
    .filter(Boolean)
}

function codeBlock(text) {
  const match = text.match(/```(?:bash|sh|console|text)?\s*\n([\s\S]*?)```/)
  return match ? match[1].trim() : ''
}

function tableParts(text) {
  return [...text.matchAll(/^\|\s*`([^`]+)`\s*\|\s*(.+?)\s*\|$/gm)].map((match) => ({
    code: match[1].trim(),
    meaning: match[2].replace(/\|/g, '').trim(),
  }))
}

const commandMeanings = {
  sudo: 'Run with elevated privileges after confirming you are authorized and understand the impact.',
  systemctl: 'Manage systemd units and services.',
  journalctl: 'Query the systemd journal logs.',
  ss: 'Inspect network sockets.',
  ip: 'Inspect or manage network configuration; this example uses read-only inspection.',
  grep: 'Search text with a pattern.',
  find: 'Search the filesystem for matching files.',
  awk: 'Extract and transform text fields.',
  sed: 'Stream-edit text.',
  ps: 'Inspect process state.',
  kill: 'Send a signal to a process; confirm the target PID first.',
  chmod: 'Change file mode bits; confirm the target and desired mode.',
  chown: 'Change file owner or group; confirm the target first.',
  getfacl: 'Read access control lists.',
  setfacl: 'Modify access control lists; confirm the target and rationale.',
  ufw: 'Manage Ubuntu firewall policy.',
  nft: 'Manage nftables rules; confirm the active ruleset and recovery path.',
  iptables: 'Manage legacy iptables rules; confirm the active backend first.',
  'firewall-cmd': 'Manage firewalld configuration.',
  sshd: 'OpenSSH server; -t validates configuration.',
  ssh: 'OpenSSH client.',
  'ssh-keygen': 'Generate or inspect SSH keys.',
  apt: 'Manage Debian/Ubuntu packages.',
  dpkg: 'Query Debian package state.',
  lsblk: 'List block devices and filesystems.',
  findmnt: 'Inspect mounted filesystems.',
  df: 'Report filesystem capacity or inode usage.',
  free: 'Report memory usage.',
  uptime: 'Show uptime and load averages.',
  rsync: 'Synchronize files; this example uses --dry-run.',
  auditctl: 'Inspect or manage audit rules.',
  aide: 'File integrity checking tool.',
  lynis: 'Security auditing tool.',
  oscap: 'OpenSCAP compliance assessment tool.',
  rsyslogd: 'rsyslog daemon; -N1 validates configuration.',
  docker: 'Docker container management.',
  kubectl: 'Kubernetes command-line client.',
  git: 'Version control operations.',
  shellcheck: 'Static analysis for shell scripts.',
  nmap: 'Network scanner; use only with authorization.',
  tcpdump: 'Capture network packets; use limits and authorization.',
  wg: 'Inspect WireGuard interfaces and peers.',
  mokutil: 'Inspect Secure Boot state.',
  getenforce: 'Show SELinux enforcement mode.',
  sestatus: 'Show SELinux status.',
  id: 'Show identity and group membership.',
  stat: 'Display file metadata.',
  printenv: 'Print environment variables.',
  env: 'Display or set environment variables.',
  printf: 'Format and print data.',
  ls: 'List directory contents.',
  cat: 'Display file contents.',
  cp: 'Copy files or directories.',
  mkdir: 'Create directories.',
  last: 'Show recent login history.',
  who: 'Show logged-in users.',
  commander: 'Run a command.',
}

function autoParts(command) {
  const cleaned = command.replace(/`/g, '').split(/\\n|\n|;|\||&&/)[0]?.trim() || ''
  const tokens = cleaned.split(/\s+/).filter(Boolean)
  if (!tokens.length) return [{ code: 'command', meaning: 'The command shown in the lesson example.' }]
  const parts = []
  const first = tokens[0]
  parts.push({ code: first, meaning: commandMeanings[first] || 'Program or built-in used by the command.' })
  for (const token of tokens.slice(1, 5)) {
    if (token.startsWith('/')) parts.push({ code: token, meaning: 'Filesystem path used as the target of the command.' })
    else if (/^\d+$/.test(token)) parts.push({ code: token, meaning: 'Numeric argument or mode; confirm its meaning in the command manual.' })
    else if (token.startsWith('--')) parts.push({ code: token, meaning: 'Long option; read the command manual for exact behavior.' })
    else if (token.startsWith('-')) parts.push({ code: token, meaning: 'Command option or flag; read the man page before using it in a change.' })
    else parts.push({ code: token, meaning: 'Argument or target used by the command.' })
  }
  return parts
}

const dangerPattern = /(chmod\s+[0-7]|chown\s|usermod\s|useradd\s|passwd\s|visudo|systemctl\s+(restart|reload|stop|disable|mask|enable)|ufw\s+(allow|deny|delete|enable|disable|reset)|nft\s+(add|delete|flush)|iptables\s+-[AIDF]|sysctl\s+-w|auditctl\s+-w|rm\s|mkfs|dd\s+if=|mount\s|umount\s|ssh-keygen|python3\s+serverguard\.py\s+scan)/

function cautionFor(command) {
  if (!dangerPattern.test(command || '')) return ''
  return 'This example can change state or affect remote access. Use only on an authorized lab system, take a snapshot or backup, record the exact change, and confirm a rollback path before proceeding.'
}

function parseExisting(article) {
  const map = sectionMap(article.content || '')
  const command = codeBlock(getSection(map, 'Command example')) || 'man -k linux'
  const rawParts = tableParts(getSection(map, 'Command argument explanation'))
  return {
    slug: article.slug,
    title: article.title,
    desc: article.description,
    command,
    parts: rawParts.length ? rawParts : autoParts(command),
    output: codeBlock(getSection(map, 'Expected output')) || 'Illustrative output depends on the host, distribution, and available permissions.',
    concept: getSection(map, 'Concept explanation') || article.description,
    objectives: bullets(getSection(map, 'Learning objectives')),
    prereqs: bullets(getSection(map, 'Prerequisites')),
    steps: numbered(getSection(map, 'Step-by-step guide')),
    interpret: bullets(getSection(map, 'How to interpret the output')),
    mistakes: bullets(getSection(map, 'Common mistakes')),
    best: bullets(getSection(map, 'Security best practices')),
    exercise: getSection(map, 'Practical exercise'),
    check: numbered(getSection(map, 'Knowledge check')),
    related: article.related || [],
    difficulty: article.difficulty,
    readingTime: article.readingTime,
    tags: article.tags || [],
    extra: {},
  }
}

function seedToLesson(seed) {
  return {
    slug: seed.slug,
    title: seed.title,
    desc: seed.desc,
    command: seed.command,
    parts: seed.parts || autoParts(seed.command),
    output: seed.output,
    concept: seed.desc,
    objectives: seed.objectives || [
      `Explain what ${seed.title.toLowerCase()} is and why it matters.`,
      `Inspect the relevant state safely using read-only commands.`,
      `Recognize the evidence that confirms correct or incorrect configuration.`,
      `Apply the concept in an authorized lab with a rollback plan.`,
      `Document the result for review by another administrator.`,
    ],
    prereqs: seed.prereqs || ['A Linux lab system or VM', 'Terminal access and sudo where required', 'Authorization to inspect the system', 'A notes file for evidence'],
    steps: seed.steps || [
      'Confirm the host, scope, and authorization for the lab.',
      'Read the command and each argument before running it.',
      'Run the example and capture the output with a UTC timestamp.',
      'Compare the result with the expected output and explain any difference.',
      'Record what you changed (if anything), how you verified it, and how to roll back.',
    ],
    interpret: seed.interpret || [
      'Read the output as evidence, not as a complete security verdict.',
      'Confirm the command actually produced the expected fields on your distribution.',
      'Record unknowns explicitly and investigate them before making decisions.',
    ],
    mistakes: seed.mistakes || [seed.mistake, 'Running a command without understanding its arguments.', 'Applying a change without a rollback plan.'],
    best: seed.bestPractices || [seed.best, 'Use read-only inspection first.', 'Test changes in a disposable lab and verify the result.'],
    exercise: seed.exercise || `In a lab, run the example on an authorized host, capture the output, and write a short note explaining what the evidence means and what safe next step you would take.`,
    check: seed.check || [
      `What is the primary purpose of ${seed.title.toLowerCase()}?`,
      'Which part of the command changes what is inspected or affected?',
      'What evidence would you capture before and after a change?',
    ],
    related: seed.related || [],
    difficulty: seed.difficulty,
    readingTime: seed.minutes,
    tags: seed.tags || [],
    extra: seed,
  }
}

function renderContent(lesson, module, indexInModule) {
  const title = lesson.title
  const concept = lesson.concept || lesson.desc
  const command = lesson.command || 'man -k linux'
  const parts = (lesson.parts && lesson.parts.length ? lesson.parts : autoParts(command))
  const output = lesson.output || 'Illustrative output; actual results depend on the host and permissions.'
  const caution = lesson.extra?.caution || cautionFor(command)
  const objectives = lesson.objectives?.length ? lesson.objectives : [`Understand ${title.toLowerCase()} and its role in Linux security.`]
  const prereqs = lesson.prereqs?.length ? lesson.prereqs : ['A Linux lab system', 'Terminal access', 'Authorization to inspect the host']
  const steps = lesson.steps?.length ? lesson.steps : ['Confirm scope and authorization.', 'Read the command and its arguments.', 'Run the example in a lab.', 'Capture output and verify the result.', 'Document rollback.']
  const interpret = lesson.interpret?.length ? lesson.interpret : ['Treat output as evidence and verify it against the host context.']
  const mistakes = lesson.mistakes?.length ? lesson.mistakes : [lesson.extra?.mistake || 'Making changes without understanding the impact.']
  const best = lesson.best?.length ? lesson.best : [lesson.extra?.best || 'Prefer read-only checks and tested changes.']
  const terminology = lesson.tags?.length
    ? lesson.tags.map((tag) => `- **${tag}**: a concept used in this lesson. Confirm the exact meaning in the context of ${module.title.toLowerCase()} and your distribution.`)
    : ['- **Evidence**: output or configuration captured to support a security decision.', '- **Rollback**: the documented way to restore the previous state.']
  const further = module.resources.map((resource) => `- [${resource.title}](${resource.url}) — ${resource.publisher}`).join('\n')
  const videos = module.videos.length
    ? module.videos.map((video) => `- [${video.title}](${video.url}) — ${video.channel}`).join('\n')
    : '- [Video learning library](/videos)'
  const relatedInternal = [
    `- [Return to the module overview](/start)`,
    `- [Browse the resource library](/resources)`,
    `- [Open the video library](/videos)`,
    `- [Practice with the labs](/labs)`,
    ...(lesson.related || []).map((link) => `- [Related lesson](${link})`),
  ].join('\n')
  const config = lesson.extra?.config || module.config
  const checklist = [
    `I can explain ${title.toLowerCase()} in my own words.`,
    'I can safely inspect the relevant state with read-only commands.',
    'I can interpret the output and distinguish evidence from assumptions.',
    'I can describe the security risks and the controls that reduce them.',
    'I can document a change, verification step, and rollback in an authorized lab.',
  ].map((item) => `- [ ] ${item}`).join('\n')

  return [
    `## 1. Lesson introduction`,
    '',
    `${lesson.desc}`,
    '',
    `This lesson is part of **${module.title}**. It follows the academy’s evidence-first approach: inspect, verify, explain, and only then consider a controlled change.`,
    '',
    `## 2. Learning objectives`,
    '',
    objectives.map((item) => `- ${item}`).join('\n'),
    '',
    `## 3. Prerequisites`,
    '',
    prereqs.map((item) => `- ${item}`).join('\n'),
    '',
    `## 4. Core concepts`,
    '',
    concept,
    '',
    `## 5. How the underlying technology works`,
    '',
    module.how,
    '',
    `## 6. Architecture and internal mechanisms`,
    '',
    module.architecture,
    '',
    `## 7. Why this matters in real environments`,
    '',
    module.real,
    '',
    `## 8. Important terminology`,
    '',
    terminology.join('\n'),
    '',
    `## 9. Guided practical tutorial`,
    '',
    steps.map((step, i) => `${i + 1}. ${step}`).join('\n'),
    '',
    caution ? `> **Warning:** ${caution}` : '',
    '',
    `## 10. Commands and flags explained`,
    '',
    '```bash',
    command,
    '```',
    '',
    '| Part | Meaning |',
    '|---|---|',
    parts.map((part) => `| \`${part.code}\` | ${part.meaning.replace(/\|/g, '\\|')} |`).join('\n'),
    '',
    `## 11. Expected output and interpretation`,
    '',
    '**Illustrative output:**',
    '',
    '```text',
    output,
    '```',
    '',
    interpret.map((item) => `- ${item}`).join('\n'),
    '',
    `## 12. Configuration file examples`,
    '',
    config,
    '',
    `## 13. Troubleshooting`,
    '',
    `The most common mistake in this lesson is: **${lesson.extra?.mistake || mistakes[0]}**`,
    '',
    `- Confirm the command exists on your distribution: \`command -v <name>\`.`,
    `- Check permissions and whether the relevant service or package is installed.`,
    `- Compare your output with the example and explain every difference before changing anything.`,
    `- If a change caused the problem, use your documented rollback and re-verify.`,
    '',
    `## 14. Security implications`,
    '',
    module.security.map((item) => `- ${item}`).join('\n'),
    '',
    `## 15. Best practices`,
    '',
    best.map((item) => `- ${item}`).join('\n'),
    '',
    `## 16. Common mistakes`,
    '',
    mistakes.map((item) => `- ${item}`).join('\n'),
    '',
    `## 17. Practice exercises`,
    '',
    lesson.exercise || `Run the example in a lab and document the evidence.`,
    '',
    `1. Explain the purpose of each argument.`,
    `2. Capture the output before and after a safe lab change (if the lesson involves a change).`,
    `3. Write a short rollback note.`,
    '',
    `## 18. Knowledge assessment`,
    '',
    lesson.check.map((item, i) => `${i + 1}. ${item}`).join('\n'),
    '',
    `## 19. Further reading and official documentation`,
    '',
    further,
    '',
    `## 20. Related documentation and videos`,
    '',
    relatedInternal,
    '',
    videos,
    '',
    `## 21. Lesson summary`,
    '',
    `- **Topic:** ${title}.`,
    `- **Core idea:** ${lesson.desc}`,
    `- **Safe workflow:** inspect read-only, verify evidence, change only with authorization, and document rollback.`,
    `- **Module context:** ${module.description}`,
    '',
    `## 22. Professional competency checklist`,
    '',
    checklist,
  ].filter((line) => line !== null).join('\n')
}

const categories = []
const articles = []
const legacyAlias = new Map()
let total = 0

for (const module of modules) {
  const moduleArticles = []
  module.lessons.forEach((entry) => {
    let lesson
    if (typeof entry === 'string') {
      const key = entry.startsWith('o:') ? entry.slice(2) : entry
      const existing = oldMap.get(key)
      if (!existing) throw new Error('Missing old lesson: ' + key)
      lesson = parseExisting(existing)
      legacyAlias.set(key, `${module.slug}/${lesson.slug}`)
    } else {
      lesson = seedToLesson(entry)
    }
    const content = renderContent(lesson, module, moduleArticles.length)
    const words = content.split(/\s+/).filter(Boolean).length
    const article = {
      slug: lesson.slug,
      title: lesson.title,
      category: module.title,
      categorySlug: module.slug,
      description: lesson.desc,
      order: moduleArticles.length + 1,
      readingTime: lesson.readingTime || Math.max(7, Math.round(words / 220)),
      difficulty: lesson.difficulty || module.difficulty,
      tags: lesson.tags || [],
      content,
      related: lesson.related || [],
    }
    moduleArticles.push(article)
    articles.push(article)
    total += 1
  })
  categories.push({
    slug: module.slug,
    title: module.title,
    description: module.description,
    icon: module.icon,
    articles: moduleArticles.map((article) => ({
      slug: article.slug,
      title: article.title,
      description: article.description,
      order: article.order,
      readingTime: article.readingTime,
      difficulty: article.difficulty,
      tags: article.tags,
    })),
  })
}

const categoryAlias = {
  '01-linux-fundamentals': '01-linux-foundations',
  '02-permissions': '03-users-and-permissions',
  '03-networking': '05-linux-networking',
  '04-ssh-security': '08-ssh-security',
  '05-firewall': '09-firewall-network-defence',
  '06-fail2ban': '11-security-auditing-monitoring',
  '07-security-updates': '06-server-administration',
  '08-logging': '11-security-auditing-monitoring',
  '09-security-auditing': '11-security-auditing-monitoring',
  '10-server-hardening': '10-server-hardening',
  '11-serverguard-toolkit': '16-serverguard-applied-project',
}

const articlesByCategory = new Map()
for (const article of articles) {
  if (!articlesByCategory.has(article.categorySlug)) articlesByCategory.set(article.categorySlug, [])
  articlesByCategory.get(article.categorySlug).push(article)
}

function rewriteLearnLinks(text) {
  return text.replace(/\/learn\/([^/\s)]+)\/([^)\s]+)/g, (full, categorySlug, slug) => {
    const exact = legacyAlias.get(`${categorySlug}/${slug}`)
    if (exact) return `/learn/${exact}`
    const targetCategory = categoryAlias[categorySlug]
    if (targetCategory) {
      const first = articlesByCategory.get(targetCategory)?.[0]
      if (first) return `/learn/${targetCategory}/${first.slug}`
    }
    return '/start'
  })
}

for (const article of articles) {
  article.content = rewriteLearnLinks(article.content)
  article.related = (article.related || []).map(rewriteLearnLinks)
}

const header = `import type { DocArticle, DocCategory } from '@/types/documentation'

// Generated by scripts/build-curriculum.mjs. Edit the seed data in that script, then re-run:
// node scripts/build-curriculum.mjs
`
const output = `${header}\nexport const docCategories: DocCategory[] = ${JSON.stringify(categories, null, 2)}\n\nexport const allArticles: DocArticle[] = ${JSON.stringify(articles, null, 2)} as DocArticle[]\n`
fs.writeFileSync(outputPath, output, 'utf8')
console.log(`Generated ${total} lessons across ${categories.length} modules.`)
