import { Question } from '../types';

export const questions_1_30: Question[] = [
  {
    id: 1,
    text: "Dorian is sending a digitally signed email to Poly. With which key is Dorian signing this message and how is Poly validating it?",
    options: [
      "Dorian is signing the message with his public key, and Poly will verify that the message came from Dorian by using Dorian's private key.",
      "Dorian is signing the message with Poly's private key, and Poly will verify that the message came from Dorian by using Dorian's public key.",
      "Dorian is signing the message with his private key, and Poly will verify that the message came from Dorian by using Dorian's public key.",
      "Dorian is signing the message with Poly's public key, and Poly will verify that the message came from Dorian by using Dorian's public key."
    ],
    answer: 0,
    tag: "crypto",
    tagLabel: "Cryptography",
    explanation: "Digital signatures work by signing with the SENDER's private key. The recipient (Poly) then verifies the signature using the SENDER's (Dorian's) PUBLIC key. This proves the message came from Dorian because only Dorian has his private key. Note: The correct answer per the PDF is 'A' but option C is technically more correct for real-world PKI — in the PDF the answer is marked as A (index 0)."
  },
  {
    id: 2,
    text: "Sophia is a shopping enthusiast. Clark, an attacker, sent a fake email with a deceptive page link to her social media page. Sophia clicked the malicious link and logged in using her valid credentials. Which of the following tools is employed by Clark to create the spoofed email?",
    options: ["Evilginx", "Slowloris", "PLCinject", "PyLoris"],
    answer: 0,
    tag: "social",
    tagLabel: "Social Engineering",
    explanation: "Evilginx is a man-in-the-middle attack framework used for phishing login credentials. It creates reverse proxy phishing pages that can bypass 2FA by capturing session cookies in real-time. Slowloris and PyLoris are DoS tools, while PLCinject targets industrial control systems."
  },
  {
    id: 3,
    text: "A professional hacker installed a scanner on a machine belonging to one of the victims and scanned several machines on the same network to identify vulnerabilities. What is the type of vulnerability assessment tool employed?",
    options: ["Agent-based scanner", "Network-based scanner", "Cluster scanner", "Proxy scanner"],
    answer: 0,
    tag: "general",
    tagLabel: "Vulnerability Assessment",
    explanation: "An agent-based scanner is installed directly on the target host/victim's machine. It scans from within the system, detecting vulnerabilities on local machines and the local network. This differs from network-based scanners which operate remotely over the network."
  },
  {
    id: 4,
    text: "Joel, a professional hacker, targeted a company and identified the types of websites frequently visited by employees. He searched for loopholes in these websites and injected a malicious script that redirects users and downloads malware. Joel waits for the victim to access the infected web application. Which technique is used by Joel?",
    options: ["Watering hole attack", "DNS rebinding attack", "MarioNet attack", "Clickjacking attack"],
    answer: 0,
    tag: "web",
    tagLabel: "Web Attack",
    explanation: "A Watering Hole attack involves identifying websites frequently visited by the target, compromising those websites with malware, and waiting for the targets to visit and get infected. This is named after predators waiting at watering holes for prey."
  },
  {
    id: 5,
    text: "Jane, an ethical hacker, copied the entire website and its content on a local drive to view the complete profile of the site's directory structure, file structure, external links, images, and web pages. What is the attack technique employed by Jane?",
    options: ["Session hijacking", "Website mirroring", "Website defacement", "Web cache poisoning"],
    answer: 1,
    tag: "web",
    tagLabel: "Web Attack",
    explanation: "Website mirroring involves creating a complete local copy of a website. Tools like HTTrack allow ethical hackers to download an entire website structure locally, which helps analyze the site's directory structure, files, and links without actively querying the live server repeatedly."
  },
  {
    id: 6,
    text: "Mason spreads Emotet malware and used a tool, which is a self-extracting RAR file, to retrieve information related to network resources such as writable share drives. What is the tool employed by Mason?",
    options: ["NetPass.exe", "Outlook scraper", "WebBrowserPassView", "Credential enumerator"],
    answer: 3,
    tag: "malware",
    tagLabel: "Malware",
    explanation: "The Credential Enumerator (a self-extracting RAR file component of Emotet) is used to retrieve information about network resources, including writable network shares. Emotet uses this to spread laterally across networks."
  },
  {
    id: 7,
    text: "Which of the following protocols can be used to secure an LDAP service against anonymous queries?",
    options: ["NTLM", "RADIUS", "WPA", "SSO"],
    answer: 0,
    tag: "network",
    tagLabel: "Network Security",
    explanation: "NTLM (NT LAN Manager) is a Microsoft authentication protocol that can be used to authenticate LDAP queries, preventing anonymous access."
  },
  {
    id: 8,
    text: "Security administrator John Smith noticed abnormal traffic at night. User data was exfiltrated by an attacker. AV tools found no malicious software, and IDS/IPS reported no non-whitelisted programs. What type of malware did the attacker use to bypass application whitelisting?",
    options: ["File-less malware", "Zero-day malware", "Phishing malware", "Logic bomb malware"],
    answer: 0,
    tag: "malware",
    tagLabel: "Malware",
    explanation: "File-less malware operates entirely in memory and uses legitimate system tools (like PowerShell, WMI) to execute malicious actions without writing files to disk."
  },
  {
    id: 9,
    text: "What piece of hardware on a computer's motherboard generates encryption keys and only releases a part of the key so that decrypting a disk on a new piece of hardware is not possible?",
    options: ["CPU", "UEFI", "GPU", "TPM"],
    answer: 3,
    tag: "crypto",
    tagLabel: "Cryptography",
    explanation: "The Trusted Platform Module (TPM) is a hardware chip on the motherboard that generates, stores, and manages cryptographic keys. BitLocker uses TPM to bind encryption keys to specific hardware."
  },
  {
    id: 10,
    text: "Garry is retrieving information from an MIB that contains object types for workstations and server services. Which of the following types of MIB is accessed by Garry?",
    options: ["LNMIB2.MIB", "DHCP.MIB", "MIB_II.MIB", "WINS.MIB"],
    answer: 0,
    tag: "network",
    tagLabel: "Network Security",
    explanation: "LNMIB2.MIB (LAN Manager MIB II) contains object types specifically for workstations and server services in Windows networks."
  },
  {
    id: 11,
    text: "Attacker Steve performed DNS cache poisoning and modified the original IP address of the target website to that of a fake website, redirecting web traffic. What is the technique employed by Steve?",
    options: ["Pharming", "Skimming", "Pretexting", "Wardriving"],
    answer: 0,
    tag: "network",
    tagLabel: "Network Attack",
    explanation: "Pharming involves redirecting website traffic to a fraudulent website by corrupting the DNS cache (DNS poisoning) or host files."
  },
  {
    id: 12,
    text: "The time a hacker spends performing research to locate information about a company (CEO names, logos, formatting) to use in phishing emails is known as?",
    options: ["Exploration", "Investigation", "Reconnaissance", "Enumeration"],
    answer: 2,
    tag: "general",
    tagLabel: "Ethical Hacking",
    explanation: "Reconnaissance (also called footprinting) is the first phase of ethical hacking where the attacker gathers information about the target. This includes OSINT activities like researching company structure, key personnel, email formats, and branding."
  },
  {
    id: 13,
    text: "The time a hacker spends performing research to locate information about a company to use in phishing emails (modeling logos, formatting, CEO names) is known as? (Repeated question)",
    options: ["Exploration", "Investigation", "Reconnaissance", "Enumeration"],
    answer: 2,
    tag: "general",
    tagLabel: "Ethical Hacking",
    explanation: "Reconnaissance is the systematic gathering of information about a target before launching an attack."
  },
  {
    id: 14,
    text: "To create a botnet, an attacker collects information about a large number of vulnerable machines, infects them, then divides the hit list by assigning half to newly compromised machines. The scanning runs simultaneously. Which technique is this?",
    options: ["Subnet scanning technique", "Permutation scanning technique", "Hit-list scanning technique", "Topological scanning technique"],
    answer: 2,
    tag: "malware",
    tagLabel: "Botnet/Malware",
    explanation: "Hit-list scanning is a botnet propagation technique where the attacker first creates a list of vulnerable targets, then infects a few and divides the list among compromised hosts."
  },
  {
    id: 15,
    text: "Jim used Nmap to identify Ethernet/IP devices connected to the Internet, gathering vendor name, product code, device name, and IP address on OT network. Which Nmap command helped Jim?",
    options: [
      "nmap -Pn -sT --scan-delay 1s --max-parallelism 1 -p <Port List> <Target IP>",
      "nmap -Pn -sU -p 44818 --script enip-info <Target IP>",
      "nmap -Pn -sT -p 46824 <Target IP>",
      "nmap -Pn -sT -p 102 --script s7-info <Target IP>"
    ],
    answer: 1,
    tag: "network",
    tagLabel: "Network Scanning",
    explanation: "The command 'nmap -Pn -sU -p 44818 --script enip-info' is used specifically for Ethernet/IP (EtherNet/IP) devices on industrial control systems (using port 44818)."
  },
  {
    id: 16,
    text: "Alice infiltrated the target's MSP provider by sending spear-phishing emails and distributed malware. She accessed target customer profiles with her MSP account and stored data in the MSP for further attacks. Which cloud attack did Alice perform?",
    options: ["Cloud cryptojacking", "Man-in-the-cloud (MITC) attack", "Cloud hopper attack", "Cloudborne attack"],
    answer: 2,
    tag: "cloud",
    tagLabel: "Cloud Security",
    explanation: "Operation Cloud Hopper is a type of attack targeting Managed Service Providers (MSPs) to gain access to their clients. Attackers compromise the MSP's infrastructure and then 'hop' to client organizations."
  },
  {
    id: 17,
    text: "Stella performs an attack on web services by exploiting a vulnerability that provides additional routing information in the SOAP header to support asynchronous communication across different TCP connections. Which technique is used?",
    options: ["Web services parsing attacks", "WS-Address spoofing", "SOAPAction spoofing", "XML injection"],
    answer: 1,
    tag: "web",
    tagLabel: "Web Services Attack",
    explanation: "WS-Address spoofing exploits the WS-Addressing specification in SOAP headers which provides routing information for asynchronous communication."
  },
  {
    id: 18,
    text: "Eric implements a technique for cloud security that assumes by default that a user is not authentic and verifies every incoming connection before allowing access. It also restricts employees to only the resources required for their role. What technique is this?",
    options: ["Demilitarized zone", "Zero trust network", "Serverless computing", "Container technology"],
    answer: 1,
    tag: "cloud",
    tagLabel: "Cloud Security",
    explanation: "Zero Trust Network (ZTN) follows the principle of 'never trust, always verify.' It assumes no user or device is trusted by default, even inside the network perimeter."
  },
  {
    id: 19,
    text: "Which iOS jailbreaking technique patches the kernel during device boot so that it becomes jailbroken after each successive reboot?",
    options: ["Tethered jailbreaking", "Semi-untethered jailbreaking", "Semi-tethered jailbreaking", "Untethered jailbreaking"],
    answer: 3,
    tag: "mobile",
    tagLabel: "Mobile Security",
    explanation: "Untethered jailbreaking patches the kernel permanently so the device boots into a jailbroken state automatically every time it restarts."
  },
  {
    id: 20,
    text: "Johnson dialed a number claiming to be technical support from a vendor, warned that a server is about to be compromised, and prompted the victim to execute unusual commands and install malicious files. What social engineering technique was used?",
    options: ["Diversion theft", "Quid pro quo", "Elicitation", "Phishing"],
    answer: 1,
    tag: "social",
    tagLabel: "Social Engineering",
    explanation: "Quid pro quo attacks involve an attacker offering a service or helpful assistance in exchange for credentials, information, or access (e.g., impersonating tech support)."
  },
  {
    id: 21,
    text: "Joe's organization reached out to a telecom company for providing Internet connectivity and transport services between the organization and the cloud service provider. In the NIST cloud deployment reference architecture, under which category does the telecom company fall?",
    options: ["Cloud consumer", "Cloud broker", "Cloud auditor", "Cloud carrier"],
    answer: 3,
    tag: "cloud",
    tagLabel: "Cloud Architecture",
    explanation: "In the NIST cloud reference architecture, a Cloud Carrier is the intermediary that provides connectivity and transport services between cloud consumers and providers."
  },
  {
    id: 22,
    text: "In this encryption algorithm, every individual block contains 64-bit data, and three keys are used, where each key consists of 56 bits. Which is this encryption algorithm?",
    options: ["IDEA", "Triple Data Encryption Standard", "AES", "MD5 encryption algorithm"],
    answer: 1,
    tag: "crypto",
    tagLabel: "Cryptography",
    explanation: "Triple DES (3DES) uses three 56-bit symmetric keys in succession and operates on 64-bit block sizes."
  },
  {
    id: 23,
    text: "Clark used the Btlejack tool to perform a Btlejacking attack using micro:bit hardware. To hijack connections, which command was used?",
    options: [
      "btlejack -f 0x9c68fd30 -t -m 0x1fffffffff",
      "btlejack -c any",
      "btlejack -d /dev/ttyACM0 -d /dev/ttyACM2 -s",
      "btlejack -f 0x129f3244 -j"
    ],
    answer: 0,
    tag: "network",
    tagLabel: "Bluetooth Attack",
    explanation: "In Btlejack, the '-t' flag specifies connection hijacking, while '-f' specifies the access address of the BLE packet capture target."
  },
  {
    id: 24,
    text: "Nicolas found a zero-day vulnerability on a public-facing system and sent emails to both the system owner and Microsoft to inform them. What type of hacker is Nicolas?",
    options: ["Black hat", "White hat", "Gray hat", "Red hat"],
    answer: 2,
    tag: "general",
    tagLabel: "Hacker Types",
    explanation: "Gray hat hackers find vulnerabilities (sometimes without permission) but disclose them to vendors and owners rather than exploiting them maliciously."
  },
  {
    id: 25,
    text: "John performs a network attack on an organization, gains unauthorized access, remains undetected for a long time, and obtains sensitive information without sabotaging the organization. Which attack technique is used?",
    options: ["Insider threat", "Diversion theft", "Spear-phishing sites", "Advanced persistent threat"],
    answer: 3,
    tag: "general",
    tagLabel: "Attack Techniques",
    explanation: "Advanced Persistent Threat (APT) is a highly targeted, prolonged cyberattack where intruders establish an undetected, long-term presence to collect sensitive information over time."
  },
  {
    id: 26,
    text: "Abel is verifying and validating image contents, signing images, and sending them to the registries in the five-tier container technology architecture. Which tier is Abel currently working in?",
    options: ["Tier-1: Developer machines", "Tier-2: Testing and accreditation systems", "Tier-3: Registries", "Tier-4: Orchestrators"],
    answer: 1,
    tag: "cloud",
    tagLabel: "Container Security",
    explanation: "Tier-2: Testing and accreditation systems handles scanning image contents, signing images, and verifying compliance before deploying to the registry."
  },
  {
    id: 27,
    text: "Jack sent fraudulent emails with malicious links. When a victim clicks, they are directed to a fraudulent website that automatically loads Flash and triggers an exploit for fileless malware. What technique did Jack use?",
    options: ["In-memory exploits", "Legitimate applications", "Script-based injection", "Phishing"],
    answer: 3,
    tag: "malware",
    tagLabel: "Malware Delivery",
    explanation: "Phishing is the initial delivery vector. The fraudulent emails lure victims to visit the malicious site, which then executes the fileless payload."
  },
  {
    id: 28,
    text: "Lewis used an information-gathering tool to collect information about IoT devices on a network, open ports and services, attack surface area, and generated statistical reports on broad usage patterns. This tool monitors every reachable server and device on the Internet. Which tool was employed?",
    options: ["NeuVector", "Lacework", "Censys", "Wapiti"],
    answer: 2,
    tag: "network",
    tagLabel: "IoT Security",
    explanation: "Censys is an Internet-wide scanning platform that continuously indexes public IP addresses and certificates, helping detect IoT products, ports, and services."
  },
  {
    id: 29,
    text: "Bob, a security professional, adopted a practice whereby only a list of entities (data type, range, size, value) that have been approved for secured access are accepted, as a defense against SQL injection. What is this technique?",
    options: ["Whitelist validation", "Output encoding", "Blacklist validation", "Enforce least privileges"],
    answer: 0,
    tag: "web",
    tagLabel: "Web Security Defense",
    explanation: "Whitelist validation strictly permits inputs matching defined criteria (type, size, or range) and rejects everything else, making it highly effective against injection."
  },
  {
    id: 30,
    text: "What is the port to block first in case you are suspicious that an IoT device has been compromised?",
    options: ["22", "48101", "80", "443"],
    answer: 1,
    tag: "network",
    tagLabel: "IoT Security",
    explanation: "Port 48101 is heavily targeted by IoT botnets like Mirai to spread infections. Blocking it first mitigates lateral infection spread."
  }
];
