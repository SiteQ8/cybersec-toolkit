<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="about/logo-dark.svg">
    <img src="about/logo.svg" height="84" alt="CyberSec Toolkit">
  </picture>
</p>
<!-- /logo -->

# CyberSec Toolkit

A guide to twenty security tools for people who are starting out. For each one it says what the tool is for, three things to try first, and three rules for starting it safely.

[![The page: three hexagons that show the parts of an entry, and the first tool open under them](about/shot-en.webp)](https://siteq8.github.io/cybersec-toolkit/)

Open it at [siteq8.github.io/cybersec-toolkit](https://siteq8.github.io/cybersec-toolkit/), or clone the repository and open `index.html`. The links and the state of each tool were last checked in December 2026.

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

The repository also holds a workspace with the same tools, where you bookmark a tool, write notes and mark what you have done. It keeps everything in your browser. To run it you need Node.js 20.19 or later and [pnpm](https://pnpm.io):

```bash
git clone https://github.com/SiteQ8/cybersec-toolkit.git
cd cybersec-toolkit
pnpm install
pnpm dev
```

Then open the address it prints. `pnpm build` puts a finished copy in `dist/`. The workspace is in `src/`, and it takes the place of the page in `index.html` when Vite serves it.

## Before you use the tools

Use them only on systems you own or have written permission to test. Testing a system without permission is a crime in Kuwait and across the Gulf, whatever the intention. The names of the tools belong to their authors, and a tool in the guide is not a recommendation.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

CyberSec Toolkit is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). The guide says when a tool has changed its licence, as TheHive did with version 5, and the book’s recommendations to students are revised to match. It adds:

- Checking containers and code before they are released (chapter 9, Application Security and Open Banking)
- A first detection rule for a student to write, then to convert for the SIEM in use (chapter 19, Security Operations, Threat Intelligence and Incident Response)
- Three rules of safe practice before running each tool (chapter 21, People, Culture and Workforce)

The [About page](https://siteq8.github.io/cybersec-toolkit/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

&rlm;CyberSec Toolkit دليل إلى عشرين أداة في أمن المعلومات، يبين فائدة كل منها وما تجربه فيها أولا وكيف تبدأ بها من غير أن تمس نظاما ليس لك.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

يذكر الدليل كل أداة تغيرت رخصتها، كما صار الإصدار الخامس من TheHive منتجا تجاريا، وعلى ذلك تعدل توصيات الكتاب للطلاب.

- فحص الحاويات والشيفرة قبل نشرها (الفصل 9، أمن التطبيقات والتطوير الآمن)
- أول قاعدة كشف يكتبها الطالب، ثم تحويلها إلى لغة النظام الذي يعمل عليه (الفصل 14، مراقبة الأمن والعمليات الأمنية)
- ثلاث قواعد للسلامة قبل تشغيل كل أداة (الفصل 19، المسيرة المهنية في أمن المعلومات)

في [صفحة عن الأداة](https://siteq8.github.io/cybersec-toolkit/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE). The font of the page is Alexandria, under the SIL Open Font License.
