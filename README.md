# <img src="about/mark.svg" width="36" height="36" alt="" align="center"> CyberSec Toolkit

<!-- film -->
![Ten seconds of the guide: Nmap lies open, then Wireshark is opened with its three first tries and its three rules](about/flow.gif)

Twenty tools for a beginner, and what to try first in each.

**[How it works](https://github.3li.info/cybersec-toolkit/)** | [بالعربية](#بالعربية)
<!-- /film -->

A guide to twenty security tools for people who are starting out. For each one it says what the tool is for, three things to try first, and three rules for starting it safely.

If you already know the job and want the name of a tool for it, look in [CyberArsenal](https://github.com/SiteQ8/CyberArsenal) instead.

## How to open it

Clone the repository and open `index.html` in a browser. It needs no server and no connection. The links and the state of each tool were last checked in December 2026.

```bash
git clone https://github.com/SiteQ8/cybersec-toolkit.git
```

The twenty tools are also on [one page in English and Arabic](https://github.3li.info/cybersec-toolkit/), where you choose a tool and see its three tries and its three rules.

## The tools

### Reconnaissance

- **Nmap**: finds the hosts on a network and the services they expose, so you know what you are responsible for.
- **Amass**: builds an inventory of the domains, names and addresses an organisation exposes.
- **BloodHound CE**: draws the permissions of a directory as a graph, so the paths to an administrator account can be seen and closed.

### Web security

- **Burp Suite Community**: sits between your browser and a web application and shows every request, so you can read it, change it and send it again. The source is not published.
- **ZAP**: scans a web application for known weaknesses, by itself or while you browse it. It used to be called OWASP ZAP.
- **ffuf**: tries the words of a list as paths or parameters, to find what a site does not link to.

### Blue team and incident response

- **Wireshark**: shows the traffic of a network packet by packet, to solve a fault or to follow an incident.
- **Wazuh**: collects events from computers and servers and raises alerts from rules you can read and write.
- **Velociraptor**: asks the same forensic question of many computers at once and collects the answers.
- **Sigma**: describes a detection once, in YAML, and converts it to the language of your SIEM.
- **TheHive**: keeps the tasks, evidence and notes of an incident in one case that a team can follow. The code is open up to version 4, which was archived in October 2026. Later versions are commercial, with a free edition for learning.

### GRC and threat intelligence

- **OpenVAS by Greenbone**: scans systems for known vulnerabilities and gives each finding a severity you can plan by.
- **MISP**: stores and shares threat indicators together with their source and how far to trust them.
- **MITRE ATT&CK**: lists the tactics and techniques of real attackers, so a team can name what it sees. A knowledge base, not a program.

### Application security

- **Trivy**: checks containers, file systems and configuration files for known vulnerabilities and mistakes.
- **Semgrep**: searches code for insecure patterns, with rules that look like the code itself.

### Research and analysis

- **Ghidra**: turns a compiled program back into code you can read, to understand what it does.
- **Hashcat**: shows how long passwords hold out against guessing, starting from their hashes.
- **John the Ripper**: finds the weak passwords in a file of hashes, on almost any system.
- **CyberChef**: encodes, decodes and converts data in the browser, as a recipe you can repeat.

## The workspace

The repository also holds a workspace with the same tools, where you save a tool, tick what you have tried and write notes. It keeps everything in your browser. To run it you need Node.js 20.19 or later and [pnpm](https://pnpm.io):

```bash
cd cybersec-toolkit
pnpm install
pnpm dev
```

Then open the address it prints. `pnpm build` puts a finished copy in `dist/`, and `pnpm serve` shows it. The workspace is in `src/`, and it takes the place of the page in `index.html` when Vite serves it. It reads the tools from that page, so a tool is added or corrected in one place.

## Before you use the tools

Use them only on systems you own or have written permission to test. Testing a system without permission is a crime in Kuwait and across the Gulf, whatever the intention. The names of the tools belong to their authors, and a tool in the guide is not a recommendation.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

The workforce chapter of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), wants students to hear in their first week that scanning without permission is a crime. In this guide that rule stands beside every tool.

CyberSec Toolkit is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
عشرون أداة لمن يبدأ، وما تجربه في كل منها أولا.

**[شرحها](https://github.3li.info/cybersec-toolkit/ar/)**
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

في فصل المسيرة المهنية من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) تدريب تبني فيه مختبرا في البيت من ثلاثة أجهزة افتراضية، وهذه أدوات تجربها فيه أولا.

&rlm;CyberSec Toolkit من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## Licence

MIT, see [LICENSE](LICENSE). The fonts of the page, Hanken Grotesk, Estedad and Red Hat Mono, are under the SIL Open Font License, see [OFL.txt](about/fonts/OFL.txt).
