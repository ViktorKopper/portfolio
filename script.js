// Viktor Kopper Portfolio V3 JS — vanilla JS only.
const translations = {
  "en": {
    "nav.about": "~/about",
    "nav.expertise": "~/expertise",
    "nav.caseStudies": "~/case-studies",
    "nav.labs": "~/labs",
    "nav.notes": "~/notes",
    "nav.resume": "~/resume",
    "nav.contact": "ssh contact",
    "footer.text": "Built for reliable infrastructure, clean security, and practical engineering.",
    "footer.top": "cd /top",
    "hero.eyebrow": "Slovakia · EU · Remote · Canada-oriented opportunities",
    "hero.title": "Senior IT Infrastructure, Cybersecurity & DevOps Engineer",
    "hero.subtitle": "Building, securing, and automating production infrastructure across Linux, Windows, networking, monitoring, and hybrid cloud.",
    "hero.copy": "I work across infrastructure, security, networking, automation, and DevOps. My focus is simple: stable systems, clean architecture, proper access control, useful monitoring, and infrastructure that does not fall apart under pressure.",
    "hero.view": "./view-case-studies",
    "hero.resume": "cat resume.txt",
    "hero.contact": "ssh contact",
    "hero.years": "Years in IT",
    "hero.gov": "Public-sector infrastructure",
    "hero.sec": "Security-aware operations",
    "about.eyebrow": "$ cat ./about.md",
    "about.title": "Hands-on infrastructure ownership, not ticket-only administration.",
    "about.p1": "I am an IT infrastructure, cybersecurity, and DevOps engineer with more than six years of practical experience across Linux, Windows Server, Active Directory, enterprise networking, monitoring, automation, and public-sector IT environments.",
    "about.p2": "My work is centered on production systems: designing and maintaining server environments, securing access, improving visibility, troubleshooting incidents, documenting operations, and building automation that reduces repetitive manual work.",
    "expertise.eyebrow": "$ tree ./expertise",
    "expertise.title": "Infrastructure, security, networking, and automation under one roof.",
    "projects.eyebrow": "$ ls ./case-studies",
    "projects.title": "Sanitized production-inspired case studies.",
    "projects.copy": "Short cards stay on the homepage. Full standalone pages provide deeper context without exposing confidential details.",
    "projects.modalBtn": "less summary.md",
    "projects.pageBtn": "open full-case-study",
    "labs.eyebrow": "$ ./render-labs",
    "labs.title": "Architecture patterns and public lab projects.",
    "labs.copy": "Sanitized, production-inspired examples that show how systems connect.",
    "architecture.title": "$ ./render-architecture-lab",
    "labs.githubTitle": "$ git remote -v",
    "labs.status": "Planned / public lab",
    "labs.repo": "open repository",
    "labs.arch": "view architecture",
    "playbooks.title": "$ ls ./playbooks",
    "playbooks.status": "Template coming soon",
    "security.eyebrow": "$ grep -r security ./principles",
    "security.title": "Security mindset for infrastructure work.",
    "matrix.eyebrow": "$ ./skills --matrix",
    "matrix.title": "Technical matrix without fake percentages.",
    "ops.eyebrow": "$ cat ./ops/snippets.sh",
    "ops.title": "Operational examples, work style, and incident thinking.",
    "ops.copy": "copy",
    "how.title": "$ cat ./workflow.md",
    "incident.title": "$ ./incident-flow --methodical",
    "notes.eyebrow": "$ ls ./notes",
    "notes.title": "Technical writing that shows the thinking behind the work.",
    "notes.read": "less note.md",
    "notes.back": "Back to notes",
    "learning.eyebrow": "$ tail -f ./learning.log",
    "learning.title": "Current learning focus.",
    "learning.copy": "These are areas being expanded through labs, courses, documentation, and practical experimentation — without pretending to be an expert in everything.",
    "contact.eyebrow": "$ ssh viktor@contact",
    "contact.title": "Let’s build secure and reliable infrastructure.",
    "contact.copy": "Open to senior infrastructure, platform engineering, DevOps, DevSecOps, and cybersecurity / SecOps roles in Slovakia, the EU, Canada, and remote teams.",
    "case.back": "cd ../portfolio",
    "case.contact": "ssh contact"
  },
  "sk": {
    "nav.about": "~/o-mne",
    "nav.expertise": "~/expertiza",
    "nav.caseStudies": "~/case-studies",
    "nav.labs": "~/laby",
    "nav.notes": "~/poznamky",
    "nav.resume": "~/zivotopis",
    "nav.contact": "ssh kontakt",
    "footer.text": "Postavené pre spoľahlivú infraštruktúru, čistú bezpečnosť a praktické inžinierstvo.",
    "footer.top": "cd /top",
    "hero.eyebrow": "Slovensko · EU · Remote · príležitosti orientované aj na Kanadu",
    "hero.title": "Senior IT Infrastructure, Cybersecurity & DevOps Engineer",
    "hero.subtitle": "Budovanie, zabezpečovanie a automatizácia produkčnej infraštruktúry naprieč Linuxom, Windowsom, sieťami, monitoringom a hybridným cloudom.",
    "hero.copy": "Pracujem naprieč infraštruktúrou, bezpečnosťou, sieťami, automatizáciou a DevOps. Cieľ je jednoduchý: stabilné systémy, čistá architektúra, správne riadenie prístupov, užitočný monitoring a infraštruktúra, ktorá sa nezrúti pod tlakom.",
    "hero.view": "./zobraz-case-studies",
    "hero.resume": "cat zivotopis.txt",
    "hero.contact": "ssh kontakt",
    "hero.years": "Rokov v IT",
    "hero.gov": "Verejná infraštruktúra",
    "hero.sec": "Bezpečnostne zodpovedná prevádzka",
    "about.eyebrow": "$ cat ./o-mne.md",
    "about.title": "Vlastníctvo infraštruktúry v praxi, nie iba vybavovanie ticketov.",
    "about.p1": "Som IT infrastructure, cybersecurity a DevOps engineer s viac ako šiestimi rokmi praktických skúseností v Linuxe, Windows Serveri, Active Directory, enterprise sieťach, monitoringu, automatizácii a prostredí verejného sektora.",
    "about.p2": "Moja práca je postavená na produkčných systémoch: návrh a prevádzka serverových prostredí, zabezpečenie prístupov, zlepšovanie viditeľnosti, riešenie incidentov, dokumentácia prevádzky a automatizácia opakovanej manuálnej práce.",
    "expertise.eyebrow": "$ tree ./expertiza",
    "expertise.title": "Infraštruktúra, bezpečnosť, siete a automatizácia pod jednou strechou.",
    "projects.eyebrow": "$ ls ./case-studies",
    "projects.title": "Sanitizované case studies inšpirované produkčnou praxou.",
    "projects.copy": "Krátke karty zostávajú na homepage. Plné samostatné stránky dávajú hlbší kontext bez zverejnenia dôverných detailov.",
    "projects.modalBtn": "Zobraziť modal zhrnutie",
    "projects.pageBtn": "Otvoriť plnú case study",
    "labs.eyebrow": "$ ./render-laby",
    "labs.title": "Architekturné vzory a verejné lab projekty.",
    "labs.copy": "Sanitizované, produkčne inšpirované príklady ukazujúce, ako systémy spolu súvisia.",
    "architecture.title": "$ ./render-architekturny-lab",
    "labs.githubTitle": "$ git remote -v",
    "labs.status": "Plánovaný / verejný lab",
    "labs.repo": "Zobraziť repozitár",
    "labs.arch": "Zobraziť architektúru",
    "playbooks.title": "$ ls ./playbooky",
    "playbooks.status": "Template čoskoro",
    "security.eyebrow": "$ grep -r bezpecnost ./principy",
    "security.title": "Bezpečnostné myslenie pri práci s infraštruktúrou.",
    "matrix.eyebrow": "$ ./skills --matrix",
    "matrix.title": "Technologická matica bez fake percent.",
    "ops.eyebrow": "$ cat ./ops/snippets.sh",
    "ops.title": "Operačné príklady, štýl práce a incident thinking.",
    "ops.copy": "copy",
    "how.title": "$ cat ./workflow.md",
    "incident.title": "$ ./incident-flow --methodical",
    "notes.eyebrow": "$ ls ./poznamky",
    "notes.title": "Technické písanie, ktoré ukazuje spôsob premýšľania za prácou.",
    "notes.read": "less note.md",
    "notes.back": "Späť na poznámky",
    "learning.eyebrow": "$ tail -f ./rozvoj.log",
    "learning.title": "Aktuálne zameranie rozvoja.",
    "learning.copy": "Tieto oblasti rozširujem cez laby, kurzy, dokumentáciu a praktické experimentovanie — bez toho, aby som predstieral expertízu vo všetkom.",
    "contact.eyebrow": "$ ssh viktor@kontakt",
    "contact.title": "Poďme budovať bezpečnú a spoľahlivú infraštruktúru.",
    "contact.copy": "Otvorený pre senior infrastructure, platform engineering, DevOps, DevSecOps a cybersecurity / SecOps roly na Slovensku, v EU, Kanade a remote tímoch.",
    "case.back": "Späť na portfólio",
    "case.contact": "ssh kontakt"
  }
};
const caseSummaries = {
  "government-infrastructure-modernization": {
    "en": {
      "title": "Government Infrastructure Modernization",
      "summary": "Designed and improved infrastructure in a public-sector environment, focusing on server operations, network segmentation, access control, monitoring, documentation, and reliability.",
      "problem": "The environment required more structured infrastructure operations, better visibility, clearer segmentation, and more reliable support processes.",
      "result": "Cleaner operations, better visibility, more structured infrastructure ownership, and improved troubleshooting.",
      "link": "case-studies/government-infrastructure-modernization.html"
    },
    "sk": {
      "title": "Modernizácia verejnej infraštruktúry",
      "summary": "Návrh a zlepšovanie infraštruktúry vo verejnom prostredí so zameraním na serverové služby, segmentáciu siete, riadenie prístupov, monitoring, dokumentáciu a spoľahlivosť.",
      "problem": "Prostredie potrebovalo štruktúrovanejšiu prevádzku infraštruktúry, lepšiu viditeľnosť, jasnejšiu segmentáciu a spoľahlivejšie podporné procesy.",
      "result": "Čistejšia prevádzka, lepšia viditeľnosť, štruktúrovanejšie vlastníctvo infraštruktúry a efektívnejšie riešenie incidentov.",
      "link": "case-studies/government-infrastructure-modernization.html"
    }
  },
  "active-directory-file-server": {
    "en": {
      "title": "Secure Active Directory & File Server Architecture",
      "summary": "Designed and improved structured access management for file services using groups, OU design, GPOs, NTFS permissions, and least privilege.",
      "problem": "Access to shared folders and internal resources needed to be structured, easier to manage, auditable, and less dependent on direct user permissions.",
      "result": "Cleaner access model, easier troubleshooting, reduced permission chaos, and more predictable file server administration.",
      "link": "case-studies/active-directory-file-server.html"
    },
    "sk": {
      "title": "Bezpečná architektúra Active Directory a file servera",
      "summary": "Návrh a zlepšenie štruktúrovanej správy prístupov k file službám pomocou skupín, OU dizajnu, GPO, NTFS oprávnení a princípu najnižších oprávnení.",
      "problem": "Prístup k zdieľaným priečinkom a interným zdrojom musel byť štruktúrovaný, jednoduchší na správu, auditovateľný a menej závislý od priamych používateľských oprávnení.",
      "result": "Čistejší prístupový model, jednoduchšie riešenie problémov, menej chaosu v oprávneniach a predvídateľnejšia správa file servera.",
      "link": "case-studies/active-directory-file-server.html"
    }
  },
  "monitoring-security-visibility": {
    "en": {
      "title": "Monitoring & Security Visibility Stack",
      "summary": "Built and maintained monitoring and security visibility using Zabbix, Grafana, Wazuh, syslog, alerting, and dashboarding.",
      "problem": "Infrastructure needed better visibility into system health, service availability, logs, and security-relevant events.",
      "result": "Better infrastructure visibility, improved troubleshooting, faster detection of operational issues, and stronger security awareness.",
      "link": "case-studies/monitoring-security-visibility.html"
    },
    "sk": {
      "title": "Monitoring a bezpečnostná viditeľnosť",
      "summary": "Budovanie a prevádzka monitoringu a bezpečnostnej viditeľnosti pomocou Zabbix, Grafana, Wazuh, syslogu, alertingu a dashboardov.",
      "problem": "Infraštruktúra potrebovala lepšiu viditeľnosť stavu systémov, dostupnosti služieb, logov a bezpečnostne relevantných udalostí.",
      "result": "Lepšia viditeľnosť infraštruktúry, efektívnejšie troubleshooting procesy, rýchlejšia detekcia prevádzkových problémov a silnejšie bezpečnostné povedomie.",
      "link": "case-studies/monitoring-security-visibility.html"
    }
  },
  "devops-internal-platform-tooling": {
    "en": {
      "title": "DevOps & Internal Platform Tooling",
      "summary": "Worked with internal tooling for source control, ticketing, reverse proxy, containerized services, automation, and deployment workflows.",
      "problem": "Internal services and tooling needed more consistent deployment, access, routing, and operational structure.",
      "result": "More structured internal tooling, cleaner service publishing, and better maintainability of operational platforms.",
      "link": "case-studies/devops-internal-platform-tooling.html"
    },
    "sk": {
      "title": "DevOps a interné platformové nástroje",
      "summary": "Práca s internými nástrojmi pre source control, ticketing, reverse proxy, kontajnerizované služby, automatizáciu a deployment workflow.",
      "problem": "Interné služby a nástroje potrebovali konzistentnejší deployment, prístup, routovanie a prevádzkovú štruktúru.",
      "result": "Štruktúrovanejšie interné nástroje, čistejšie publikovanie služieb a lepšia udržiavateľnosť prevádzkových platforiem.",
      "link": "case-studies/devops-internal-platform-tooling.html"
    }
  },
  "network-segmentation-security-policy": {
    "en": {
      "title": "Network Segmentation & Security Policy Design",
      "summary": "Designed and maintained VLANs, firewall policies, VPN access, ACLs, and secure routing between users, servers, printers, and service networks.",
      "problem": "Different infrastructure zones required controlled communication, reduced unnecessary exposure, and clearer firewall policy logic.",
      "result": "More controlled network access, clearer traffic flows, better troubleshooting, and stronger infrastructure security posture.",
      "link": "case-studies/network-segmentation-security-policy.html"
    },
    "sk": {
      "title": "Segmentácia siete a návrh bezpečnostných politík",
      "summary": "Návrh a správa VLAN, firewall politík, VPN prístupov, ACL a bezpečného routovania medzi používateľmi, servermi, tlačiarňami a servisnými sieťami.",
      "problem": "Rôzne infraštruktúrne zóny vyžadovali kontrolovanú komunikáciu, zníženie zbytočnej expozície a jasnejšiu logiku firewall politík.",
      "result": "Kontrolovanejší sieťový prístup, jasnejšie toky komunikácie, lepší troubleshooting a silnejšia bezpečnostná pozícia infraštruktúry.",
      "link": "case-studies/network-segmentation-security-policy.html"
    }
  },
  "home-lab-continuous-learning": {
    "en": {
      "title": "Home Lab & Continuous Learning",
      "summary": "Runs a personal lab focused on DevOps, cybersecurity, Linux, monitoring, automation, Kubernetes, and infrastructure simulation.",
      "problem": "Continuous improvement requires a safe environment to test infrastructure, automation, monitoring, and security concepts without touching production.",
      "result": "Continuous technical growth, better understanding of modern infrastructure, and stronger ability to test before applying ideas in real environments.",
      "link": "case-studies/home-lab-continuous-learning.html"
    },
    "sk": {
      "title": "Homelab a kontinuálne vzdelávanie",
      "summary": "Prevádzka osobného labu zameraného na DevOps, kyberbezpečnosť, Linux, monitoring, automatizáciu, Kubernetes a simuláciu infraštruktúry.",
      "problem": "Kontinuálne zlepšovanie vyžaduje bezpečné prostredie na testovanie infraštruktúry, automatizácie, monitoringu a bezpečnostných konceptov mimo produkcie.",
      "result": "Kontinuálny technický rast, lepšie pochopenie modernej infraštruktúry a silnejšia schopnosť testovať nápady pred použitím v reálnom prostredí.",
      "link": "case-studies/home-lab-continuous-learning.html"
    }
  }
};
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
let currentLang = localStorage.getItem('vk-lang') || 'en';
let currentTheme = localStorage.getItem('vk-theme') || 'dark';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('vk-lang', lang);
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang] && translations[lang][key]) el.textContent = translations[lang][key];
  });
  $$('[data-lang-block]').forEach(el => { el.hidden = el.dataset.langBlock !== lang; });
  $$('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
}
function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem('vk-theme', theme);
  document.documentElement.dataset.theme = theme;
  $$('.theme-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.themeChoice === theme));
}
function initNav() {
  const navToggle = $('#navToggle'); const navPanel = $('#navPanel');
  if (navToggle && navPanel) {
    navToggle.addEventListener('click', () => { const isOpen = navPanel.classList.toggle('open'); navToggle.setAttribute('aria-expanded', String(isOpen)); });
    $$('#navPanel a').forEach(a => a.addEventListener('click', () => { navPanel.classList.remove('open'); navToggle.setAttribute('aria-expanded','false'); }));
  }
  $$('.lang-btn').forEach(btn => btn.addEventListener('click', () => applyLanguage(btn.dataset.lang)));
  $$('.theme-btn').forEach(btn => btn.addEventListener('click', () => applyTheme(btn.dataset.themeChoice)));
}
function initBackToTop() {
  const btn = $('#backToTop');
  function top() { window.scrollTo({top:0, behavior:'smooth'}); }
  $$('[data-scroll-top]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); top(); }));
  if (btn) window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 500), {passive:true});
}
function initReveal() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window)) return items.forEach(x => x.classList.add('visible'));
  const obs = new IntersectionObserver((entries, observer) => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:.12});
  items.forEach(x => obs.observe(x));
}
function initActiveNav() {
  const links = $$('.nav-links a[data-nav]');
  const sections = links.map(a => document.getElementById(a.getAttribute('href').split('#')[1])).filter(Boolean);
  if (!sections.length) return;
  const obs = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { links.forEach(l => l.classList.remove('active')); const active = $(`.nav-links a[href$="#${entry.target.id}"]`); if(active) active.classList.add('active'); } }); }, {rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(s => obs.observe(s));
}
function initCounters() {
  $$('[data-counter]').forEach(el => {
    const target = Number(el.dataset.counter); let current = 0; const step = () => { current += 1; el.textContent = current + '+'; if (current < target) requestAnimationFrame(step); }; step();
  });
}
function initCaseModal() {
  const modal = $('#caseModal'); const content = $('#caseModalContent'); if (!modal || !content) return;
  let lastFocus = null;
  function close() { modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); if (lastFocus) lastFocus.focus(); }
  function open(id, trigger) {
    const data = caseSummaries[id] && caseSummaries[id][currentLang]; if (!data) return;
    lastFocus = trigger;
    content.innerHTML = `<p class="eyebrow">Case Study</p><h2 id="caseModalTitle">${data.title}</h2><p>${data.summary}</p><div class="long-card"><h3>${currentLang==='sk'?'Problém':'Problem'}</h3><p>${data.problem}</p></div><div class="long-card"><h3>${currentLang==='sk'?'Výsledok':'Result'}</h3><p>${data.result}</p></div><a class="btn btn-primary" href="${data.link}">${currentLang==='sk'?'Otvoriť plnú case study':'Open full case study'}</a>`;
    modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open'); $('.modal-close', modal).focus();
  }
  $$('[data-case]').forEach(btn => btn.addEventListener('click', () => open(btn.dataset.case, btn)));
  $$('[data-modal-close]', modal).forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
}
function initCopyButtons() {
  $$('.copy-btn').forEach(btn => btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy); const old = btn.textContent; btn.textContent = currentLang === 'sk' ? 'Skopírované' : 'Copied'; setTimeout(() => btn.textContent = old, 1200); }
    catch { btn.textContent = currentLang === 'sk' ? 'Kopírovanie zlyhalo' : 'Copy failed'; }
  }));
}
function initPrint() { $$('[data-print]').forEach(btn => btn.addEventListener('click', () => window.print())); }
function initYear() { const y = $('#year'); if (y) y.textContent = new Date().getFullYear(); }

document.addEventListener('DOMContentLoaded', () => { applyTheme(currentTheme); applyLanguage(currentLang); initNav(); initBackToTop(); initReveal(); initActiveNav(); initCounters(); initCaseModal(); initCopyButtons(); initPrint(); initYear(); });
