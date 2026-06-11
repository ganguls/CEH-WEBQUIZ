import { Question } from '../types';

export const questions_31_60: Question[] = [
  {
    id: 31,
    text: "John used an automated tool to anonymously query the LDAP service for sensitive information such as usernames, addresses, departmental details, and server names. What is the tool employed?",
    options: ["ike-scan", "Zabasearch", "JXplorer", "EarthExplorer"],
    answer: 2,
    tag: "network",
    tagLabel: "LDAP Enumeration",
    explanation: "JXplorer is an open-source LDAP browser that allows navigating directory structures and performing anonymous queries where permitted."
  },
  {
    id: 32,
    text: "Andrew was assigned to discover all active devices hidden by a restrictive firewall in the IPv4 range in a given target network. Which host discovery technique must he use?",
    options: ["UDP scan", "ARP ping scan", "ACK flag probe scan", "TCP Maimon scan"],
    answer: 1,
    tag: "network",
    tagLabel: "Network Scanning",
    explanation: "ARP ping scans operate at Layer 2. Within a local network, ARP requests can bypass host-level IP firewalls to reliably map alive systems."
  },
  {
    id: 33,
    text: "Andrew was assigned to discover all active devices hidden by a restrictive firewall in the IPv4 range. Which host discovery technique must he use? (Repeated question)",
    options: ["UDP scan", "ARP ping scan", "ACK flag probe scan", "TCP Maimon scan"],
    answer: 1,
    tag: "network",
    tagLabel: "Network Scanning",
    explanation: "ARP queries bypass Layer 3 standard firewall filtering, making them highly effective for local network asset discovery."
  },
  {
    id: 34,
    text: "Bill discovered unencrypted traffic on port UDP 161. What protocol is this and how can he secure it?",
    options: [
      "RPC and the best practice is to disable RPC completely.",
      "SNMP and he should change it to SNMP V3.",
      "SNMP and he should change it to SNMP V2, which is encrypted.",
      "It is not necessary to perform any actions, as SNMP is not carrying important information."
    ],
    answer: 1,
    tag: "network",
    tagLabel: "Network Protocols",
    explanation: "UDP port 161 is used by SNMP. Versions 1 and 2c send credentials in cleartext; SNMPv3 provides strong encryption and cryptographic authentication."
  },
  {
    id: 35,
    text: "George used a short-range communication protocol based on the IEEE 802.15.4 standard that transfers data infrequently at a low rate in a restricted area, within a range of 10-100m. What wireless technology did George use?",
    options: ["LPWAN", "MQTT", "NB-IoT", "Zigbee"],
    answer: 3,
    tag: "network",
    tagLabel: "IoT Protocols",
    explanation: "Zigbee is specifically built over IEEE 802.15.4 for short-range, low-power, and secure wireless networks."
  },
  {
    id: 36,
    text: "Jude employed a technique that creates forged TCP sessions using multiple SYN, ACK, and RST/FIN packets to circumvent firewalls and execute DDoS attacks that exhaust network resources. What is this attack technique?",
    options: ["Spoofed session flood attack", "UDP flood attack", "Peer-to-peer attack", "Ping-of-death attack"],
    answer: 0,
    tag: "network",
    tagLabel: "DDoS Attacks",
    explanation: "Spoofed session floods generate sequences of packets simulating a complete three-way handshake from spoofed targets, straining firewall session tables."
  },
  {
    id: 37,
    text: "Henry used the Unicornscan tool and obtained a TTL value indicating the target system is running Windows OS. Identify the TTL value that indicates Windows.",
    options: ["128", "255", "64", "138"],
    answer: 0,
    tag: "network",
    tagLabel: "OS Fingerprinting",
    explanation: "The default TTL for TCP/IP stacks on Windows is 128. Linux/Unix stacks typically default to 64, while networking hardware defaults to 255."
  },
  {
    id: 38,
    text: "Joel identified frequently visited websites and injected a malicious script that redirects users and downloads malware. He waits for victims to access the infected web application. Which technique is used? (Repeated)",
    options: ["Watering hole attack", "DNS rebinding attack", "MarioNet attack", "Clickjacking attack"],
    answer: 0,
    tag: "web",
    tagLabel: "Web Attack",
    explanation: "Watering Hole attacks target specific groups of people by compromising sites that are known to be trusted and regularly visited by them."
  },
  {
    id: 39,
    text: "During enumeration, Lawrence performs banner grabbing on a service that runs directly on TCP port 445. Which service is enumerated?",
    options: ["Remote procedure call (RPC)", "Telnet", "Server Message Block (SMB)", "Network File System (NFS)"],
    answer: 2,
    tag: "network",
    tagLabel: "Network Enumeration",
    explanation: "TCP Port 445 is standard for Microsoft SMB over TCP/IP, enabling direct network file sharing without NetBIOS."
  },
  {
    id: 40,
    text: "Martin found vulnerabilities such as native configuration tables, incorrect registry/file permissions, and software configuration errors in a system previously used by another employee. What type of vulnerability assessment did Martin perform?",
    options: ["Database assessment", "Host-based assessment", "Credentialed assessment", "Distributed assessment"],
    answer: 1,
    tag: "general",
    tagLabel: "Vulnerability Assessment",
    explanation: "Host-based assessments scan the files, configurations, permissions, and registry inside a specific computer to identify security flaws."
  },
  {
    id: 41,
    text: "Jane invited Alice and John, who accessed her wireless network without a password, despite Jane having a complex password on her router. What attack likely occurred?",
    options: ["Wardriving", "Wireless sniffing", "Evil twin", "Piggybacking"],
    answer: 2,
    tag: "network",
    tagLabel: "Wireless Attack",
    explanation: "In an Evil Twin attack, clients connect blindly to an attacker-controlled rogue AP configured with the same network name (SSID), bypassing the original security password."
  },
  {
    id: 42,
    text: "Samuel noticed that a web server permits SSLv2 connections, and the same private key certificate is used on another server allowing SSLv2. This vulnerability makes the server vulnerable to which attack?",
    options: ["Padding oracle attack", "DROWN attack", "DUHK attack", "Side-channel attack"],
    answer: 1,
    tag: "crypto",
    tagLabel: "Cryptographic Attacks",
    explanation: "DROWN exploits vulnerable SSLv2 services sharing a private key with a modern TLS service, allowing decryption of secure connections."
  },
  {
    id: 43,
    text: "Juliet used images as a search query to track the original source and details of photographs, profile pictures, and memes. Which footprinting technique did she use?",
    options: ["Google advanced search", "Meta search engines", "Reverse image search", "Advanced image search"],
    answer: 2,
    tag: "general",
    tagLabel: "Footprinting",
    explanation: "Reverse Image Search parses pixel values of an input image to discover occurrences of the same or similar files across indexed websites."
  },
  {
    id: 44,
    text: "Ricardo found a username and used a list of common passwords he found on the Internet, feeding it into his password-cracking application. What type of attack is this?",
    options: ["Brute force", "Known plaintext", "Dictionary", "Password spraying"],
    answer: 2,
    tag: "general",
    tagLabel: "Password Attacks",
    explanation: "A Dictionary attack consumes a pre-compiled wordlist containing popular phrases, common default passwords, or previous credential leaks."
  },
  {
    id: 45,
    text: "An organization connected industrial control systems to the Internet and wants to install an OT security tool that protects against cyber espionage, zero-day attacks, and malware. Which tool should they use?",
    options: ["Robotium", "BalenaCloud", "Flowmon", "IntentFuzzer"],
    answer: 2,
    tag: "network",
    tagLabel: "OT/ICS Security",
    explanation: "Flowmon analyzes OT networks and industrial control protocols to monitor performance, scan for malware anomalies, and map attack profiles."
  },
  {
    id: 46,
    text: "Susan uses user-defined HTTP callbacks or push APIs that are raised based on trigger events; when invoked, this feature supplies data to other applications for real-time information. Which technique is employed?",
    options: ["Web shells", "Webhooks", "REST API", "SOAP API"],
    answer: 1,
    tag: "web",
    tagLabel: "Web Technologies",
    explanation: "Webhooks allow automatic instant push communication by having the source app invoke a user-specified destination HTTP URL upon specific events."
  },
  {
    id: 47,
    text: "Which Google advanced search operator helps an attacker gather information about websites that are similar to a specified target URL?",
    options: ["[inurl:]", "[info:]", "[site:]", "[related:]"],
    answer: 3,
    tag: "general",
    tagLabel: "Google Hacking",
    explanation: "The Google Hacking operator 'related:<URL>' returns alternative indexing domains that share contextual patterns or industrial scope."
  },
  {
    id: 48,
    text: "This wireless security protocol allows 192-bit minimum-strength security and uses cryptographic tools such as GCMP-256, HMAC-SHA384, and ECDSA using a 384-bit elliptic curve. Which protocol is this?",
    options: ["WPA3-Personal", "WPA3-Enterprise", "WPA2-Enterprise", "WPA2-Personal"],
    answer: 1,
    tag: "network",
    tagLabel: "Wireless Security",
    explanation: "WPA3-Enterprise incorporates a 192-bit cryptographic mode which matches the criteria of elliptic curve signature curves (ECDSA/ECDH-384)."
  },
  {
    id: 49,
    text: "James scanned the organization by building an inventory of protocols on machines to detect email, web, and database servers. He then selected vulnerabilities on each machine and executed only relevant tests. What type of vulnerability assessment solution is this?",
    options: ["Service-based solutions", "Product-based solutions", "Tree-based assessment", "Inference-based assessment"],
    answer: 3,
    tag: "general",
    tagLabel: "Vulnerability Assessment",
    explanation: "Inference-based assessment first maps running systems and versions, and maps specific vulnerability checks only to known services to optimize efficiency."
  },
  {
    id: 50,
    text: "Bobby installed a fake communication tower between two authentic endpoints to intercept wireless communications. He manipulated traffic and redirected the victim to a malicious website by hijacking active sessions. What is this attack?",
    options: ["aLTEr attack", "Jamming signal attack", "Wardriving", "KRACK attack"],
    answer: 0,
    tag: "network",
    tagLabel: "Wireless Attack",
    explanation: "The aLTEr attack sets up a rogue base station to intercept LTE wireless data-link layer packets, enabling session alterations and secure redirect hijacking."
  },
  {
    id: 51,
    text: "Mary found password hashes in a breached system but doesn't have time to crack them. She needs to use these passwords to continue the penetration test. Which attack can she implement?",
    options: ["Pass the hash", "Internal monologue attack", "LLMNR/NBT-NS poisoning", "Pass the ticket"],
    answer: 0,
    tag: "general",
    tagLabel: "Authentication Attacks",
    explanation: "Pass-The-Hash attacks use the active NTLM hash of an account credentials directly across network services (like SMB) without cracking the plaintext."
  },
  {
    id: 52,
    text: "Alice uses _______________ to encrypt a confidential document, and Bryan uses _______________ to confirm Alice's digital signature.",
    options: [
      "Bryan's private key; Bryan's public key",
      "Alice's public key; Alice's public key",
      "Bryan's private key; Alice's public key",
      "Bryan's public key; Alice's public key"
    ],
    answer: 3,
    tag: "crypto",
    tagLabel: "PKI/Cryptography",
    explanation: "To secure a file for Bryan, Alice seals it with Bryan's Public Key. To verify Alice's signature, Bryan checks it against Alice's Public Key."
  },
  {
    id: 53,
    text: "Richard recorded the frequency used by IoT devices, captured original data from commands, used URH to segregate command sequences, and injected these sequences on the same frequency. What type of attack is this?",
    options: ["Cryptanalysis attack", "Reconnaissance attack", "Side-channel attack", "Replay attack"],
    answer: 3,
    tag: "network",
    tagLabel: "IoT Attack",
    explanation: "Replay attacks sniff active command sequences of a local controller and re-broadcast them directly to trigger identical state behavior."
  },
  {
    id: 54,
    text: "Steve created a fake social media profile, befriended Stella, started asking about her company details, and gradually gathered essential information. What social engineering technique was used?",
    options: ["Baiting", "Piggybacking", "Diversion theft", "Honey trap"],
    answer: 3,
    tag: "social",
    tagLabel: "Social Engineering",
    explanation: "Honey Trap exploits romantic or intense social connections utilizing fictitious social avatars to compromise targets and extract enterprise metrics."
  },
  {
    id: 55,
    text: "During a pen test under a user account, you connected to your machine via SMB and occasionally entered login credentials in plaintext. Which file do you need to clean to clear the password?",
    options: [".xsession-log", ".profile", ".bashrc", ".bash_history"],
    answer: 3,
    tag: "general",
    tagLabel: "Post-Exploitation",
    explanation: "Bash commands executed interactively (including passwords passed in commands explicitly) persist in .bash_history on disk."
  },
  {
    id: 56,
    text: "Which of the following Metasploit post-exploitation modules can be used to escalate privileges on Windows systems?",
    options: ["getsystem", "getuid", "keylogrecorder", "autoroute"],
    answer: 0,
    tag: "general",
    tagLabel: "Metasploit",
    explanation: "The Meterpreter 'getsystem' command executes several built-in techniques (privilege adjustments, service creation) to acquire SYSTEM tokens."
  },
  {
    id: 57,
    text: "You are testing the wireless network 'Brakeme-Internal' which uses WPA3 encryption. Which vulnerability is most promising to exploit?",
    options: ["Cross-site request forgery", "Dragonblood", "Key reinstallation attack", "AP misconfiguration"],
    answer: 1,
    tag: "network",
    tagLabel: "Wireless Security",
    explanation: "Dragonblood represents security exploits targeting the Dragonfly (SAE) authentication standard introduced in initial WPA3-Personal products."
  },
  {
    id: 58,
    text: "Jason used the URL https://xyz.com/feed.php?url=externalsite.com/feed/ and altered the input to the local host to view local resources on the target server. What type of attack did Jason perform?",
    options: ["Web server misconfiguration", "Server-side request forgery (SSRF) attack", "Web cache poisoning attack", "Website defacement"],
    answer: 1,
    tag: "web",
    tagLabel: "Web Attack",
    explanation: "Server-Side Request Forgery vulnerabilities enable web servers to fetch inputs on behalf of outsiders, exposing private internal networks/files."
  },
  {
    id: 59,
    text: "Annie utilizes a component of Docker that can process API requests and handle various Docker objects such as containers, volumes, images, and networks. What is this component?",
    options: ["Docker objects", "Docker daemon", "Docker client", "Docker registries"],
    answer: 1,
    tag: "cloud",
    tagLabel: "Docker/Container",
    explanation: "The Docker Daemon (dockerd) is the persistent server-side background engine that performs the orchestration and configuration of Docker components."
  },
  {
    id: 60,
    text: "At what stage of the cyber kill chain model does data exfiltration occur?",
    options: ["Weaponization", "Actions on objectives", "Command and control", "Installation"],
    answer: 1,
    tag: "general",
    tagLabel: "Cyber Kill Chain",
    explanation: "Actions on Objectives constitutes the final phase, where the attacker completes their planned mission targets (ransomware integration, exfiltration, etc.)."
  }
];
