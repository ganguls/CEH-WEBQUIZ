import { Question } from '../types';

export const questions_61_90: Question[] = [
  {
    id: 61,
    text: "Jude employed a technique creating forged TCP sessions using multiple SYN, ACK, and RST/FIN packets to circumvent firewalls and execute DDoS attacks. (Repeated from Q36) What is this attack technique?",
    options: ["Spoofed session flood attack", "UDP flood attack", "Peer-to-peer attack", "Ping-of-death attack"],
    answer: 0,
    tag: "network",
    tagLabel: "DDoS Attacks",
    explanation: "A Spoofed Session Flood generates streams of packets with valid state sequences (SYN, ACK, RST) from spoofed IPs to overwhelm firewalls."
  },
  {
    id: 62,
    text: "Gerard used an automated tool that retrieves DNS zone data including domain names, computer names, IP addresses, DNS records, and Whois records for DNS footprinting. What is the tool employed?",
    options: ["Towelroot", "Knative", "zANTI", "Bluto"],
    answer: 3,
    tag: "network",
    tagLabel: "DNS Footprinting",
    explanation: "Bluto is a comprehensive DNS reconnaissance utility designed to scrape subdomains, attempt DNS zone transfers, and query WHOIS indexes."
  },
  {
    id: 63,
    text: "Tony gained access to a target system and found a list of hashed passwords. Which of the following tools would NOT be useful for cracking the hashed passwords?",
    options: ["Hashcat", "John the Ripper", "THC-Hydra", "netcat"],
    answer: 3,
    tag: "general",
    tagLabel: "Password Cracking",
    explanation: "Netcat is a generic networking utility/socket pipeline tool and does not provide cryptographic hash cracking features."
  },
  {
    id: 64,
    text: "You want to run an Nmap scan on a web server with common ports with the least amount of noise to evade IDS. Which command would you use?",
    options: [
      "nmap -A -Pn",
      "nmap -sP -p-65535 -T5",
      "nmap -sT -O -T0",
      "nmap -A --host-timeout 99 -T1"
    ],
    answer: 2,
    tag: "network",
    tagLabel: "Network Scanning",
    explanation: "The -T0 timing option slows down the frequency of probes significantly to avoid satisfying temporal threshold detection in basic IDS sensors."
  },
  {
    id: 65,
    text: "Abel broadcast forged DHCP requests and leased all the DHCP addresses in the scope until the server couldn't issue more IPs, resulting in a DoS attack. Which attack did Abel perform?",
    options: ["Rogue DHCP server attack", "VLAN hopping", "STP attack", "DHCP starvation"],
    answer: 3,
    tag: "network",
    tagLabel: "Network Attack",
    explanation: "DHCP Starvation attacks send streams of forged DHCP request frames with varied MACs to occupy all allocatable IP addresses in a pool."
  },
  {
    id: 66,
    text: "Matt responded to his friend's Facebook post about 'learning about your friends' by answering personal questions. Days later, Matt's bank account was accessed and password changed. What most likely happened?",
    options: [
      "Matt inadvertently provided the answers to his security questions when responding to the post.",
      "Matt inadvertently provided his password when responding to the post.",
      "Matt's computer was infected with a keylogger.",
      "Matt's bank-account login information was brute forced."
    ],
    answer: 0,
    tag: "social",
    tagLabel: "Social Engineering",
    explanation: "Gamified social questionnaires are frequently constructed to elicit specific security answers (e.g., initial pets, high schools, mothers' maiden names)."
  },
  {
    id: 67,
    text: "The pen test agreement states: 'The attacker must scan every port on the server several times using a set of spoofed source IP addresses.' Using Nmap, what flag satisfies this requirement?",
    options: ["The -g flag", "The -A flag", "The -f flag", "The -D flag"],
    answer: 3,
    tag: "network",
    tagLabel: "Network Scanning",
    explanation: "The '-D <decoy1,decoy2...>' flag instructs Nmap to launch simultaneous port probes from fake/spoofed decoy hosts, blending the scanner's real IP."
  },
  {
    id: 68,
    text: "Morris performed a vulnerability scan by sniffing the traffic on the network to identify active systems, network services, applications, and vulnerabilities, and obtained a list of current network users. What type of vulnerability assessment did Morris perform?",
    options: ["Credentialed assessment", "Internal assessment", "External assessment", "Passive assessment"],
    answer: 3,
    tag: "general",
    tagLabel: "Vulnerability Assessment",
    explanation: "Passive assessments extract vulnerabilities entirely from analyzing passive, ambient network traffic without directly transmitting active probes."
  },
  {
    id: 69,
    text: "Morris performed a vulnerability scan by sniffing the traffic on the network to identify active systems, services, applications, vulnerabilities, and current users. (Repeated Q68) What type of vulnerability assessment?",
    options: ["Credentialed assessment", "Internal assessment", "External assessment", "Passive assessment"],
    answer: 3,
    tag: "general",
    tagLabel: "Vulnerability Assessment",
    explanation: "Since the method is restricted entirely to reading network lines silently (sniffing), it falls under passive vulnerability assessment."
  },
  {
    id: 70,
    text: "An attacker uses a Wi-Fi Pineapple to run an access point with a legitimate-looking SSID for a nearby business to capture the wireless password. What kind of attack is this?",
    options: ["MAC spoofing attack", "War driving attack", "Phishing attack", "Evil-twin attack"],
    answer: 3,
    tag: "network",
    tagLabel: "Wireless Attack",
    explanation: "An Evil Twin attack clones the SSID profiles of business wireless APs using adjacent hardware to capture transit authorization secrets or credentials."
  },
  {
    id: 71,
    text: "Mike deployed countermeasures to handle jamming and scrambling attacks against DoS/DDoS. What countermeasure did Mike apply specifically for jamming and scrambling attacks?",
    options: [
      "Allow the transmission of all types of addressed packets at the ISP level",
      "Disable TCP SYN cookie protection",
      "Allow the usage of functions such as gets and strcpy",
      "Implement cognitive radios in the physical layer"
    ],
    answer: 3,
    tag: "network",
    tagLabel: "DoS Defense",
    explanation: "Cognitive radios mitigate physical-layer interference by automatically detecting channel scrambling and switching to noise-free frequencies."
  },
  {
    id: 72,
    text: "You harvested two employees' emails and are creating a client-side backdoor to send via email to test user awareness. Which stage of the cyber kill chain are you at?",
    options: ["Reconnaissance", "Weaponization", "Command and control", "Exploitation"],
    answer: 1,
    tag: "general",
    tagLabel: "Cyber Kill Chain",
    explanation: "Weaponization consists of coupling an exploit script with a custom backdoor into a structured file format (e.g., infected PDF or DOC) to prepare for delivery."
  },
  {
    id: 73,
    text: "Joe visits www.bank.com, the website appears but prompts him to re-enter credentials. The site appears insecure and the web address looks different. What type of attack is he experiencing?",
    options: ["DHCP spoofing", "DoS attack", "ARP cache poisoning", "DNS hijacking"],
    answer: 3,
    tag: "network",
    tagLabel: "Network Attack",
    explanation: "DNS hijacking intercepts client requests and presents customized fake web targets instead of resolving public authoritative IPs."
  },
  {
    id: 74,
    text: "Robert analyzed a compromised device to find incident details such as the type of attack, its severity, target, impact, method of propagation, and vulnerabilities exploited. What IH&R phase is Robert in?",
    options: ["Incident triage", "Preparation", "Incident recording and assignment", "Eradication"],
    answer: 0,
    tag: "general",
    tagLabel: "Incident Response",
    explanation: "Incident triage compiles details regarding the severity, scope, and impact metrics of an incoming threat vector to assign appropriate resolution tasks."
  },
  {
    id: 75,
    text: "Jane wants to test the response time of true/false responses and use a second command to determine whether the database returns true or false results for user IDs. Which two SQL injection types give her this result?",
    options: ["Out of band and boolean-based", "Union-based and error-based", "Time-based and union-based", "Time-based and boolean-based"],
    answer: 3,
    tag: "web",
    tagLabel: "SQL Injection",
    explanation: "Time-based tests response delay thresholds, whereas Boolean-based reads binary differences in page layout code content to extract true/false indexes."
  },
  {
    id: 76,
    text: "Daniel placed characters such as \"' or '1'='1'\" in basic injection statements like 'or 1=1' to evade an IDS that detects SQL injection based on predefined signatures. Which evasion technique is this?",
    options: ["Char encoding", "IP fragmentation", "Variation", "Null byte"],
    answer: 2,
    tag: "web",
    tagLabel: "IDS Evasion",
    explanation: "Variation implements alternative syntaxes (such as equivalent inline conditions or query structure formatting modification) to bypass standard regex blocks."
  },
  {
    id: 77,
    text: "What would be the fastest way to perform content enumeration on a given web server using the Gobuster tool?",
    options: [
      "Performing content enumeration using the bruteforce mode and 10 threads",
      "Performing content enumeration using the bruteforce mode and random file extensions",
      "Skipping SSL certificate verification",
      "Performing content enumeration using a wordlist"
    ],
    answer: 3,
    tag: "web",
    tagLabel: "Web Enumeration",
    explanation: "Directory busters are much faster when configured with pre-populated directories wordlists rather than attempting algorithmic brute force iterations."
  },
  {
    id: 78,
    text: "The system administrator noticed an IDS alert logged when the external router was accessed from the administrator's own computer to update the router configuration. What type of alert is this?",
    options: ["False negative", "True negative", "True positive", "False positive"],
    answer: 3,
    tag: "general",
    tagLabel: "IDS/IPS",
    explanation: "False Positives represent normal, policy-compliant, or legitimate network traffic that is erroneously mapped to signature profiles by monitoring systems."
  },
  {
    id: 79,
    text: "Widespread fraud at Enron, WorldCom, and Tyco led to a law improving accuracy and accountability of corporate disclosures, covering accounting firms. It came into effect in 2002. What is this law?",
    options: ["SOX", "FedRAMP", "HIPAA", "PCI DSS"],
    answer: 0,
    tag: "general",
    tagLabel: "Compliance/Regulations",
    explanation: "The Sarbanes-Oxley (SOX) Act of 2002 mandates stringent financial compliance auditing and internal verification protocols for US public corporations."
  },
  {
    id: 80,
    text: "A customer joins with a group of users or organizations to share a cloud environment, sharing costs and enjoying lower operations expenses. What is this cloud deployment option?",
    options: ["Private", "Community", "Public", "Hybrid"],
    answer: 1,
    tag: "cloud",
    tagLabel: "Cloud Deployment",
    explanation: "Community Cloud deployments share network infrastructure and costs across specific collaborative agencies running matching compatibility expectations."
  },
  {
    id: 81,
    text: "Which SQLi type leverages a database server's ability to make DNS requests to pass data to an attacker?",
    options: ["In-band SQLi", "Union-based SQLi", "Out-of-band SQLi", "Time-based blind SQLi"],
    answer: 2,
    tag: "web",
    tagLabel: "SQL Injection",
    explanation: "Out-Of-Band (OOB) SQLi invokes internal database modules capable of forcing DNS target queries to emit data directly to attacker-controlled authoritative nameservers."
  },
  {
    id: 82,
    text: "Boney sends his session ID using MITM technique, feeds it to a target employee, and the link connects the target to Boney's account. When the target enters payment details in a form, they're linked to Boney's account. What is this attack?",
    options: ["Forbidden attack", "CRIME attack", "Session donation attack", "Session fixation attack"],
    answer: 2,
    tag: "web",
    tagLabel: "Session Attack",
    explanation: "Session Donation consists of sending a pre-authenticated session link representing the attacker's account to a client, who then populates their confidential info into it."
  },
  {
    id: 83,
    text: "Johnson identified unusual traffic aimed to crack the authentication mechanism after a rogue access point was installed. He turned off the network and tested for weak/outdated security mechanisms. What type of vulnerability assessment was performed?",
    options: ["Wireless network assessment", "Application assessment", "Host-based assessment", "Distributed assessment"],
    answer: 0,
    tag: "network",
    tagLabel: "Wireless Security",
    explanation: "Wireless Network Assessment audits wireless channels, credentials strength, packet encryption algorithms, and rogue AP signals present near target boundaries."
  },
  {
    id: 84,
    text: "Which of the following Bluetooth hacking techniques refers to the theft of information from a wireless device through Bluetooth?",
    options: ["Bluesmacking", "Bluesnarfing", "Bluejacking", "Bluebugging"],
    answer: 1,
    tag: "network",
    tagLabel: "Bluetooth Attacks",
    explanation: "Bluesnarfing constitutes unauthorized connection and download profiles theft of lists, files, calendars or photos from Bluetooth-enabled devices."
  },
  {
    id: 85,
    text: "George used a short-range protocol based on IEEE 802.15.4 standard, used in devices that transfer data infrequently at low rate in restricted area (10-100m). What technology is this? (Repeated Q35)",
    options: ["LPWAN", "MQTT", "NB-IoT", "Zigbee"],
    answer: 3,
    tag: "network",
    tagLabel: "IoT Protocols",
    explanation: "Zigbee's architecture utilizes a low-tier physical standard designed directly to minimize power for short-haul telemetry interactions."
  },
  {
    id: 86,
    text: "Bill discovered unencrypted traffic on port UDP 161. What protocol is this and how can he secure it? (Repeated Q34)",
    options: [
      "RPC and the best practice is to disable RPC completely.",
      "SNMP and he should change it to SNMP V3.",
      "SNMP and he should change it to SNMP V2, which is encrypted.",
      "It is not necessary to perform any actions, as SNMP is not carrying important information."
    ],
    answer: 1,
    tag: "network",
    tagLabel: "Network Protocols",
    explanation: "SNMPv1/v2 transmit diagnostic strings via cleartext. Upgrading configured agents to SNMPv3 activates symmetric encrypted state transfer."
  },
  {
    id: 87,
    text: "Heather's company uses a cloud-hosted CRM solution where the only admin task is user account management. The provider handles hardware, OS, software, patching, and monitoring. What type of solution is this?",
    options: ["IaaS", "SaaS", "PaaS", "CaaS"],
    answer: 1,
    tag: "cloud",
    tagLabel: "Cloud Service Models",
    explanation: "Software As A Service is a model where complete user software packages run fully clientless, requiring zero back-end development tasks by client sysadmins."
  },
  {
    id: 88,
    text: "Without a VPN on a public Wi-Fi, how would you identify whether someone is performing an ARP spoofing attack on your laptop?",
    options: [
      "Check your ARP table and see if there is one IP address with two different MAC addresses.",
      "Scan the network using Nmap to check MAC addresses of all hosts and look for duplicates.",
      "Use netstat to check for suspicious connections with another IP address within the LAN.",
      "You cannot identify such an attack and must use a VPN to protect your traffic."
    ],
    answer: 0,
    tag: "network",
    tagLabel: "ARP Spoofing",
    explanation: "Double mapping in the local cache or duplicate MAC associations mapping both the router IP and an attacker IP reveals ARP redirect manipulation."
  },
  {
    id: 89,
    text: "A user is posting strange images on a forum with hidden code behind them. The security expert discovers PHP code hidden in the images. What issue occurred for users who clicked the image?",
    options: [
      "This php file silently executes the code and grabs the user's session cookie and session ID.",
      "The code redirects the user to another site.",
      "The code injects a new cookie to the browser.",
      "The code is a virus that is attempting to gather the user's username and password."
    ],
    answer: 0,
    tag: "web",
    tagLabel: "XSS/Web Attack",
    explanation: "Hiding executable blocks inside image metadata properties is a vector used to feed file systems with code executed server-side, or triggering clientless session extraction."
  },
  {
    id: 90,
    text: "Auditors found a critical finding with the service running on port 389. Which service is this and how can you resolve the issue?",
    options: [
      "The service is NTP, and you have to change it from UDP to TCP to encrypt it.",
      "The service is LDAP, and you must change it to 636, which is LDAPS.",
      "The findings do not require immediate actions.",
      "The service is SMTP, and you must change it to SMIME."
    ],
    answer: 1,
    tag: "network",
    tagLabel: "Network Services",
    explanation: "LDAP transmits queries across clear port 389. Re-routing systems directly to Secure Link port 636 (LDAPS) seals the authorization directories payload."
  }
];
