import { Question } from '../types';

export const questions_91_126: Question[] = [
  {
    id: 91,
    text: "What firewall evasion scanning technique makes use of a zombie system that has low network activity as well as its fragment identification numbers?",
    options: ["Packet fragmentation scanning", "Spoof source address scanning", "Decoy scanning", "Idle scanning"],
    answer: 3,
    tag: "network",
    tagLabel: "Firewall Evasion",
    explanation: "Idle scanning (zombie scan) relays requests through a passive target, monitoring the target's IPID changes to learn if ports are open without writing the attacker's IP to logs."
  },
  {
    id: 92,
    text: "What firewall evasion scanning technique makes use of a zombie system with low network activity and its fragment identification numbers? (Repeated Q91)",
    options: ["Packet fragmentation scanning", "Spoof source address scanning", "Decoy scanning", "Idle scanning"],
    answer: 3,
    tag: "network",
    tagLabel: "Firewall Evasion",
    explanation: "Idle scanning leverages incremental IP identification statistics on another network agent to execute blind scan requests."
  },
  {
    id: 93,
    text: "For SQL injection testing on MS SQL Server, you enter credentials to test. Which SQL command would the server execute if vulnerable?",
    options: [
      "select * from Users where UserName = 'attack' ' or 1=1 -- and UserPassword = '123456'",
      "select * from Users where UserName = 'attack' or 1=1 -- and UserPassword = '123456'",
      "select * from Users where UserName = 'attack or 1=1 -- and UserPassword = '123456'",
      "select * from Users where UserName = 'attack' or 1=1 --' and UserPassword = '123456'"
    ],
    answer: 3,
    tag: "web",
    tagLabel: "SQL Injection",
    explanation: "Appending an un-sanitized apostrophe closes the SQL parameter string context, and the -- character comments out all subsequent blocks like password audits."
  },
  {
    id: 94,
    text: "Bella implemented a protocol that sends data using encryption and digital certificates after discovering that sensitive data was being shared in plaintext, enabling session hijacking. Which protocol is used?",
    options: ["FTPS", "FTP", "HTTPS", "IP"],
    answer: 0,
    tag: "crypto",
    tagLabel: "Secure Protocols",
    explanation: "FTPS (FTP over SSL) secures transmission commands and files payloads utilizing asymmetric certificates and symmetric data-channel encryption."
  },
  {
    id: 95,
    text: "Taylor uses a tool to monitor her company's website, analyze website traffic, and track the geographical location of website visitors. Which tool did Taylor employ?",
    options: ["Webroot", "Web-Stat", "WebSite-Watcher", "WAFW00F"],
    answer: 1,
    tag: "web",
    tagLabel: "Web Monitoring",
    explanation: "Web-Stat is a generic tracking statistics script that maps and details user localization coordinates and client devices properties of website traffic."
  },
  {
    id: 96,
    text: "While performing Nmap scan against a host, Paola determines the existence of a firewall. To determine whether the firewall is stateful or stateless, which option would be best?",
    options: ["-sA", "-sX", "-sT", "-sF"],
    answer: 0,
    tag: "network",
    tagLabel: "Firewall Detection",
    explanation: "ACK scans (-sA) yield matching RST responses from stateless packet-filter layers but receive filter blocks or timeouts across stateful state tracking firewalls."
  },
  {
    id: 97,
    text: "David is executing the process of applying fixes on vulnerable systems to reduce the impact and severity of vulnerabilities in a vulnerability management program. Which phase is David in?",
    options: ["Remediation", "Verification", "Risk assessment", "Vulnerability scan"],
    answer: 0,
    tag: "general",
    tagLabel: "Vulnerability Management",
    explanation: "Remediation constitutes the phase where vulnerabilities are directly resolved using patch applications or software config adjustments."
  },
  {
    id: 98,
    text: "John wants to use a security scanner to test web infrastructure, guard against web threats, and detect XSS, directory traversal, fault injection, SQL injection, and command execution. Which scanner helps?",
    options: ["AlienVault® OSSIM", "Syhunt Hybrid", "Saleae Logic Analyzer", "Cisco ASA"],
    answer: 1,
    tag: "web",
    tagLabel: "Web Security Tools",
    explanation: "Syhunt Hybrid combines static, dynamic, and mobile app analysis scanning capabilities to target complex server-side and client-side flaws."
  },
  {
    id: 99,
    text: "Infecting a system with malware and using phishing to gain credentials to a system or web application are examples of which phase of the ethical hacking methodology?",
    options: ["Scanning", "Gaining access", "Maintaining access", "Reconnaissance"],
    answer: 1,
    tag: "general",
    tagLabel: "Ethical Hacking Phases",
    explanation: "Gaining Access constitutes the operational escalation phase where the ethical hacker or penetrator activates exploitation payloads to acquire control tokens."
  },
  {
    id: 100,
    text: "Clark created and configured multiple domains pointing to the same host to switch quickly between domains and avoid detection. What adversary behavior is this?",
    options: ["Unspecified proxy activities", "Use of command-line interface", "Data staging", "Use of DNS tunneling"],
    answer: 0,
    tag: "general",
    tagLabel: "Adversary Behavior",
    explanation: "The behavior where operators map varied dynamic domains pointing over static assets to bypass network security controls is classified as Unspecified Proxy Activities."
  },
  {
    id: 101,
    text: "Harry sent spear-phishing emails and exploited vulnerabilities on public servers to deploy malware on the target system and establish an outbound connection. What APT lifecycle phase is Harry executing?",
    options: ["Initial intrusion", "Persistence", "Cleanup", "Preparation"],
    answer: 0,
    tag: "general",
    tagLabel: "APT Lifecycle",
    explanation: "Initial Intrusion comprises the entry deployment stage where actors launch malware payloads or hook targets via targeted spear phishing."
  },
  {
    id: 102,
    text: "Larry noticed abnormalities in web server user accounts. Which countermeasure must he implement to secure user accounts on the web server?",
    options: [
      "Retain all unused modules and application extensions.",
      "Limit the administrator or root-level access to the minimum number of users.",
      "Enable all non-interactive accounts that should exist but do not require interactive login.",
      "Enable unused default user accounts created during OS installation."
    ],
    answer: 1,
    tag: "general",
    tagLabel: "Web Server Security",
    explanation: "Restricting the absolute quantity of admin-level role allocations satisfies the core defensive principle of Least Privilege."
  },
  {
    id: 103,
    text: "Gilbert uses a centralized web API that uses HTTP methods PUT, POST, GET, DELETE and improves performance, visibility, scalability, reliability, and portability of an application. What type of web-service API is this?",
    options: ["RESTful API", "JSON-RPC", "SOAP API", "REST API"],
    answer: 0,
    tag: "web",
    tagLabel: "Web APIs",
    explanation: "A RESTful API represents a resource-oriented architecture utilizing standard stateless HTTP verbs directly for object state management."
  },
  {
    id: 104,
    text: "This symmetric key block cipher is characterized by a 128-bit block size, and its key size can be up to 256 bits. Which encryption algorithm is this?",
    options: ["HMAC encryption algorithm", "Twofish encryption algorithm", "IDEA", "Blowfish encryption algorithm"],
    answer: 1,
    tag: "crypto",
    tagLabel: "Cryptography",
    explanation: "Twofish parses plaintext using 128-bit blocks and scales up to 256-bit credentials, succeeding its ancestor Blowfish (which processed 64-bit blocks)."
  },
  {
    id: 105,
    text: "Which of the following allows attackers to draw a map or outline the target organization's network infrastructure to know about the actual environment they are going to hack?",
    options: ["Vulnerability analysis", "Malware analysis", "Scanning networks", "Enumeration"],
    answer: 2,
    tag: "network",
    tagLabel: "Network Scanning",
    explanation: "Scanning Networks implements scanning actions to identify live states, open connection ports and active router layouts to reconstruct network design maps."
  },
  {
    id: 106,
    text: "Which file is a rich target to discover the structure of a website during web-server footprinting?",
    options: ["domain.txt", "Robots.txt", "Document root", "index.html"],
    answer: 1,
    tag: "web",
    tagLabel: "Web Footprinting",
    explanation: "Robots.txt contains crawling directives which directly list hidden files path boundaries site administrators wish standard search crawlers to bypass."
  },
  {
    id: 107,
    text: "Don installed a gaming app from a third-party store. All legitimate apps on his smartphone were replaced by deceptive apps, and he received many advertisements. What attack was performed on Don?",
    options: ["SIM card attack", "Clickjacking", "SMS phishing attack", "Agent Smith attack"],
    answer: 3,
    tag: "mobile",
    tagLabel: "Mobile Security",
    explanation: "The Agent Smith malware replaces authentic and verified mobile applications with malicious replicates to generate fraudulent advertisement click flows."
  },
  {
    id: 108,
    text: "Simon disabled NetNTLMv1 security controls by modifying LMCompatibilityLevel, NTLMMinClientSec, and RestrictSendingNTLMTraffic, then extracted non-network logon tokens from active processes. What type of attack did Simon perform?",
    options: ["Combinator attack", "Dictionary attack", "Rainbow table attack", "Internal monologue attack"],
    answer: 3,
    tag: "general",
    tagLabel: "Authentication Attacks",
    explanation: "Internal Monologue exploits Windows authentication configurations by forcing local authentication down to NTLMv1 to bypass active network monitoring controls."
  },
  {
    id: 109,
    text: "Bob used an online tool to gather information related to the model of an IoT device and certifications granted to it. Which tool did Bob employ?",
    options: ["FCC ID search", "Google image search", "search.com", "EarthExplorer"],
    answer: 0,
    tag: "network",
    tagLabel: "IoT Reconnaissance",
    explanation: "Entering FCC IDs into public directories allows analysts to extract internal hardware photographs, testing files, and technical schematics."
  },
  {
    id: 110,
    text: "Henry used the Unicornscan tool to discover the OS of a target system and obtained a TTL value indicating Windows OS. Identify the TTL value. (Repeated Q37)",
    options: ["128", "255", "64", "138"],
    answer: 0,
    tag: "network",
    tagLabel: "OS Fingerprinting",
    explanation: "TTL values surrounding 128 signify responses generated natively by operating hosts running Windows families."
  },
  {
    id: 111,
    text: "Jude examined a network from a hacker's perspective using firewalls, routers, and servers to identify vulnerabilities accessible from outside and estimated the threat of network security attacks. What type of vulnerability assessment did Jude perform?",
    options: ["Application assessment", "External assessment", "Passive assessment", "Host-based assessment"],
    answer: 1,
    tag: "general",
    tagLabel: "Vulnerability Assessment",
    explanation: "External assessment analyzes vulnerabilities on outward-facing nodes to measure systemic resilience against external penetrators."
  },
  {
    id: 112,
    text: "George used a short-range communication protocol based on the IEEE 802.15.4 standard for low-rate data transfer within 10-100m range between industrial systems. What wireless technology is this? (Repeated Q35/85)",
    options: ["LPWAN", "MQTT", "NB-IoT", "Zigbee"],
    answer: 3,
    tag: "network",
    tagLabel: "IoT Protocols",
    explanation: "Zigbee is tailored specifically for low-overhead sensor-cluster telemetry operations over the IEEE 802.15.4 standard."
  },
  {
    id: 113,
    text: "Heather's company uses a cloud-hosted CRM solution where the provider manages hardware, OS, and software. Heather only manages user accounts. What type of solution is this? (Repeated Q87)",
    options: ["IaaS", "SaaS", "PaaS", "CaaS"],
    answer: 1,
    tag: "cloud",
    tagLabel: "Cloud Service Models",
    explanation: "The SaaS configuration ensures that computing and data frameworks run completely on vendor hardware, leaving clients pure logical user management."
  },
  {
    id: 114,
    text: "Andrew must discover all active devices hidden by a restrictive firewall in the IPv4 range. Which host discovery technique must he use? (Repeated Q32/33)",
    options: ["UDP scan", "ARP ping scan", "ACK flag probe scan", "TCP Maimon scan"],
    answer: 1,
    tag: "network",
    tagLabel: "Network Scanning",
    explanation: "ARP frames request L2 mappings and do not rely on standard L3 routing conditions, bypassing system level packet firewalls entirely."
  },
  {
    id: 115,
    text: "John used an automated tool to anonymously query the LDAP service for sensitive information such as usernames, addresses, departmental details, and server names. What tool is employed? (Repeated Q31)",
    options: ["ike-scan", "Zabasearch", "JXplorer", "EarthExplorer"],
    answer: 2,
    tag: "network",
    tagLabel: "LDAP Enumeration",
    explanation: "JXplorer works as a multi-platform LDAP manager allowing penetration testing operators to inspect and verify LDAP configurations."
  },
  {
    id: 116,
    text: "Kevin encoded packets with Unicode characters to evade an IDS that cannot recognize them, while the target web server can decode them. What technique did Kevin use?",
    options: ["Session splicing", "Urgency flag", "Obfuscating", "Desynchronization"],
    answer: 2,
    tag: "network",
    tagLabel: "IDS Evasion",
    explanation: "Obfuscating represents standard mutation operations where operators format inputs (e.g., applying Unicode or hex codes) to mask attacks from IDS checks while remaining valid for the parsing application server."
  },
  {
    id: 117,
    text: "Which of the following commands checks for valid users on an SMTP server?",
    options: ["RCPT", "CHK", "VRFY", "EXPM"],
    answer: 2,
    tag: "network",
    tagLabel: "SMTP Enumeration",
    explanation: "The VRFY command checks with the mail transport host to confirm if a specific user inbox represents an active address on the system."
  },
  {
    id: 118,
    text: "In CVSS v3.1 severity ratings, what range does medium vulnerability fall in?",
    options: ["4.0-6.0", "3.9-6.9", "3.0-6.9", "4.0-6.9"],
    answer: 3,
    tag: "general",
    tagLabel: "CVSS Scoring",
    explanation: "CVSS v3.1 structures severity ratings with 0.1-3.9 categorized as low risk, 4.0-6.9 labeled as medium threat, 7.0-8.9 scoped as high, and 9.0-10.0 marked as critical."
  },
  {
    id: 119,
    text: "Many patients are complaining that their personal medical records are fully exposed on the Internet and findable via Google search. Which regulation is mostly violated?",
    options: ["PCI DSS", "PII", "ISO 2002", "HIPAA/PHI"],
    answer: 3,
    tag: "general",
    tagLabel: "Compliance/Regulations",
    explanation: "HIPAA (Health Insurance Portability and Accountability Act) strictly regulates the disclosure and protection of personally identifiable Protected Health Information (PHI)."
  },
  {
    id: 120,
    text: "Allen found port 139 open and discovered the messenger service running for the logged-in user during NetBIOS enumeration. Which NetBIOS code identifies the messenger service?",
    options: ["<00>", "<20>", "<03>", "<18>"],
    answer: 2,
    tag: "network",
    tagLabel: "NetBIOS Enumeration",
    explanation: "NetBIOS configurations utilize type suffix <03> specifically to declare and direct requests to active client Messenger services."
  },
  {
    id: 121,
    text: "Daniel placed characters such as \"' or '1'='1'\" in basic SQL injection statements to evade an IDS detecting SQL injection based on predefined signatures. What evasion technique is used? (Repeated Q76)",
    options: ["Char encoding", "IP fragmentation", "Variation", "Null byte"],
    answer: 2,
    tag: "web",
    tagLabel: "IDS Evasion",
    explanation: "We utilize query Variation to reshape SQL payloads. Utilizing equivalents like '1'='1' instead of 1=1 allows bypassing simple regex patterns."
  },
  {
    id: 122,
    text: "In this attack, an adversary tricks a victim into reinstalling an already-in-use key by manipulating cryptographic handshake messages. When reinstalled, parameters like transmit/receive packet numbers reset to initial values. What is this attack?",
    options: ["Evil Twin", "Chop chop attack", "Wardriving", "KRACK"],
    answer: 3,
    tag: "network",
    tagLabel: "Wireless Attack",
    explanation: "KRACK (Key Reinstallation Attack) disrupts the 4-way handshake, tricking mobile agents into reinstalling matching session keys to trigger numeric reuse."
  },
  {
    id: 123,
    text: "John needs to perform a TCP SYN ping scan on a target network to identify open ports and check for firewall rules. Which Nmap command must he use?",
    options: [
      "nmap -sn -PO <target IP>",
      "nmap -sn -PS <target IP>",
      "nmap -sn -PA <target IP>",
      "nmap -sn -PP <target IP>"
    ],
    answer: 1,
    tag: "network",
    tagLabel: "Network Scanning",
    explanation: "The -PS option implements standard TCP SYN pings, which send empty connection requests and observe responses to trace active systems behind standard UDP packet blocks."
  },
  {
    id: 124,
    text: "What would be the fastest way to perform content enumeration on a given web server using Gobuster? (Repeated Q77)",
    options: [
      "Performing content enumeration using the bruteforce mode and 10 threads",
      "Performing content enumeration using the bruteforce mode and random file extensions",
      "Skipping SSL certificate verification",
      "Performing content enumeration using a wordlist"
    ],
    answer: 3,
    tag: "web",
    tagLabel: "Web Enumeration",
    explanation: "Content enumeration using Gobuster in wordlist mode matches server layouts with directories listed in security dictionaries, resulting in maximum crawling speed."
  },
  {
    id: 125,
    text: "What is the file that determines the basic configuration (specifically activities, services, broadcast receivers, etc.) in an Android application?",
    options: ["AndroidManifest.xml", "classes.dex", "APK.info", "Resources.asrc"],
    answer: 0,
    tag: "mobile",
    tagLabel: "Android Security",
    explanation: "AndroidManifest.xml acts as the authoritative Android metadata file, declaring package permissions and system components required to bind with services."
  },
  {
    id: 126,
    text: "Sam sends FIN/ACK probes and receives RST packets in response, indicating the port is closed. What port scanning technique is Sam using to discover open ports?",
    options: ["Xmas scan", "IDLE/PID header scan", "TCP Maimon scan", "ACK flag probe scan"],
    answer: 2,
    tag: "network",
    tagLabel: "Network Scanning",
    explanation: "The TCP Maimon scan uses FIN/ACK flags as probes. RFC 793 defines that target agents should ignore FIN/ACK on active open states, while closed channels return RST packets."
  }
];
