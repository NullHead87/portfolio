/* Projektien SVG-kuvakkeet */
const arts = {
  network: `<path d="M150 31L55 103M150 31l95 72M55 103h190M150 31v72" stroke-dasharray="4 5"/><rect x="128" y="16" width="44" height="30" rx="5"/><rect x="33" y="88" width="44" height="30" rx="5"/><rect x="128" y="88" width="44" height="30" rx="5"/><rect x="223" y="88" width="44" height="30" rx="5"/><g fill="currentColor" stroke="none"><circle cx="150" cy="31" r="4"/><circle cx="55" cy="103" r="4"/><circle cx="150" cy="103" r="4"/><circle cx="245" cy="103" r="4"/></g>`,
  ai: `<path d="M65 70L107 25l83 8 45 37-45 42-83 5zM65 70l85 0 40-37m-83-8 43 45 40 42m-83 5 43-47 85 0"/><g fill="#102332">${[
    [65, 70],
    [107, 25],
    [190, 33],
    [235, 70],
    [190, 112],
    [107, 117],
    [150, 70],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${x === 150 ? 15 : 7}"/>`)
    .join("")}</g><circle cx="150" cy="70" r="5" fill="currentColor"/>`,
  layers: `<path d="M150 18l86 32-86 32-86-32zM64 68l86 32 86-32M64 86l86 32 86-32"/><path d="M138 49l9 9 18-18" stroke-width="3"/>`,
  target: `<circle cx="150" cy="70" r="52"/><circle cx="150" cy="70" r="35" stroke-dasharray="4 5"/><circle cx="150" cy="70" r="15"/><path d="M150 7v25m0 76v25M87 70h25m76 0h25"/><circle cx="150" cy="70" r="4" fill="currentColor"/>`,
  code: `<rect x="65" y="19" width="170" height="102" rx="7"/><path d="M65 39h170M123 58l-20 18 20 18m54-36 20 18-20 18m-15-43-24 50"/><g fill="currentColor" stroke="none"><circle cx="77" cy="29" r="2"/><circle cx="85" cy="29" r="2"/><circle cx="93" cy="29" r="2"/></g>`,
};
Object.assign(arts, {
  plan: '<path d="M66 18v103h178M80 34h70v11H80zM116 61h89v11h-89zM172 89h60v11h-60z"/><path d="M135 18v94M192 18v94" stroke-dasharray="3 5"/>',
  fuel: '<path d="M85 105a72 72 0 1 1 130 0M97 98a59 59 0 1 1 106 0" transform="translate(0 12)" stroke-dasharray="4 4"/><circle cx="150" cy="86" r="7"/><path d="M155 81l38-34M120 111h60" stroke-width="4"/>',
  api: '<rect x="38" y="46" width="72" height="48" rx="4"/><path d="M38 57h72M120 60h59l-8-8M179 80h-59l8 8"/><ellipse cx="222" cy="45" rx="30" ry="9"/><path d="M192 45v47a30 9 0 0 0 60 0V45M192 69a30 9 0 0 0 60 0"/>',
  bars: '<path d="M65 23v90h173M84 101V74h15v27zM116 101V52h15v49zM148 101V69h15v32zM180 101V39h15v62zM212 101V23h15v78z"/>',
  infra:
    '<path d="M60 44l45-24 45 24-45 24zM60 44v50l45 25 45-25V44M105 68v51M150 44l45-24 45 24-45 24zM150 94l45 25 45-25V44M195 68v51"/>',
});
// Projektirepon osoite. Muuta tämä, jos repon nimi on jokin muu.
const REPO = "https://github.com/NullHead87/ICT-Projects/tree/main/";
const FILE = REPO.replace("/tree/", "/blob/");
const MAIL = "kari.jankala@gmail.com";

/* Käännökset ja projektien sisältö */
const T = {
  fi: {
    start: "Lähtötilanne",
    part: "Oma osuuteni",
    results: "Tulokset",
    open: "Avaa projekti",
    close: "Sulje",
    pause: "Pysäytä liike",
    play: "Käynnistä liike",
    title: "Kari Jänkälä – kyberturvallisuuden opiskelija",
  },
  en: {
    start: "Starting point",
    part: "My contribution",
    results: "Results",
    open: "Open project",
    close: "Close",
    pause: "Pause motion",
    play: "Start motion",
    title: "Kari Jänkälä – cybersecurity student",
  },
};
const projects = [
  {
    id: "security-audit",
    art: "network",
    tags: ["Windows Server", "WSUS", "Nessus", "PowerShell"],
    links: [
      ["Tutki tuloksia", "Explore the results", "projects/audit/"],
      ["WSUS-raportti", "WSUS report", FILE + "security-audit/reports/wsus.md"],
      ["SRV01-raportti", "SRV01 report", FILE + "security-audit/reports/srv01.md"],
      ["WS01-raportti", "WS01 report", FILE + "security-audit/reports/ws01.md"],
    ],
    fi: {
      title: "Windows-ympäristön tietoturva-auditointi",
      type: "Ryhmätyö · JAMK 2026",
      score: "Täydet pisteet",
      desc: "Auditoin kaksi Windows-palvelinta ja kirjasin 25 löydöstä. Vakavin oli WSUS-palvelun haavoittuvuus CVE-2025-59287.",
      start:
        "Viiden hengen ryhmämme auditoi virtuaalisen oppimisympäristön palvelimet, työasemat ja palomuurin annettua tarkistuslistaa vasten.",
      part: [
        "Vastasin WSUS- ja SRV01-palvelimista. Työaseman WS01 auditoin yhdessä ryhmäläisen kanssa.",
        "Skannasin kohteet Nessuksella ja Nmapilla ja tarkistin havainnot palvelimilla PowerShellillä.",
      ],
      results: [
        "WSUS: 11 löydöstä, SRV01: 14 löydöstä. Viisi niistä oli riskiltään korkeita.",
        "Vahvistin haavoittuvuuden CVE-2025-59287 (CVSS 9,8) vertaamalla palvelun DLL-versiota korjattuun versioon. En yrittänyt hyväksikäyttöä.",
        "Huomasin, ettei päivityspalvelin ollut hakenut päivityksiä lokakuun 2023 jälkeen eikä sillä ollut yhtään asiakaskonetta.",
        "Kirjasin jokaiselle löydökselle riskin, varmistustavan ja korjaussuosituksen.",
      ],
    },
    en: {
      title: "Security audit of a Windows environment",
      type: "Group work · JAMK 2026",
      score: "Full marks",
      desc: "I audited two Windows servers and recorded 25 findings. The most serious was the WSUS vulnerability CVE-2025-59287.",
      start:
        "Our group of five audited the servers, workstations and firewall of a virtual learning environment against a given checklist.",
      part: [
        "I was responsible for the WSUS and SRV01 servers. I audited the workstation WS01 together with a teammate.",
        "I scanned the targets with Nessus and Nmap and checked the results on the servers with PowerShell.",
      ],
      results: [
        "WSUS: 11 findings, SRV01: 14 findings. Five of them were rated high.",
        "I confirmed CVE-2025-59287 (CVSS 9.8) by comparing the DLL version of the service with the fixed version. I did not attempt exploitation.",
        "I found that the update server had not synchronised since October 2023 and had no clients.",
        "Every finding has a risk rating, a validation method and a recommendation.",
      ],
    },
  },
  {
    id: "isms",
    art: "layers",
    color: "blue",
    tags: ["ISO/IEC 27001", "NIST CSF", "STRIDE", "GDPR"],
    links: [
      ["Tutki riskejä", "Explore the risks", "projects/isms/"],
      ["Lue suunnitelma (PDF)", "Read the plan (PDF)", FILE + "isms/isms-plan-pilvikeskus.pdf"],
    ],
    fi: {
      title: "Tietoturvan hallintajärjestelmä pilviyritykselle",
      type: "Parityö · JAMK 2026",
      score: "ISMS-projekti · 30/30",
      desc: "Suunnittelimme kuvitteelliselle 90 hengen SaaS-yritykselle ISO/IEC 27001 -standardiin perustuvan hallintajärjestelmän.",
      start:
        "Kuvitteellinen Pilvikeskus Oy tavoittelee ISO/IEC 27001 -sertifiointia. Yrityksellä oli hyviä käytäntöjä, mutta ei hallittua kokonaisuutta.",
      part: [
        "Teimme suunnitelman parityönä alusta loppuun: soveltamisala, riskit, hallintakeinot, jatkuvuus ja mittarit.",
      ],
      results: [
        "Riskirekisteri, jossa on 22 riskiä, ja käsittelysuunnitelma 13 vakavimmalle.",
        "Soveltuvuuslausunto, jossa on 23 valittua hallintakeinoa ja yksi perusteltu poissulku.",
        "Poikkeamien hallinnan prosessi ja jatkuvuussuunnitelma palautumistavoitteineen.",
        "Auditointivalmiuden tarkistus, joka kertoo avoimesti, mitä sertifiointiin vielä puuttuu.",
      ],
    },
    en: {
      title: "Information security management system for a cloud provider",
      type: "Pair project · JAMK 2026",
      score: "ISMS project · 30/30",
      desc: "We planned a management system based on ISO/IEC 27001 for a fictional SaaS company with 90 employees.",
      start:
        "The fictional company Pilvikeskus Oy aims for ISO/IEC 27001 certification. It had sound practices in place but lacked a unified approach to managing information security.",
      part: [
        "My project partner and I jointly defined the scope, assessed risks, selected controls and planned for continuity and performance monitoring.",
      ],
      results: [
        "A register of 22 risks and a treatment plan for the 13 most serious.",
        "A Statement of Applicability with 23 selected controls and one justified exclusion.",
        "An incident response process and a continuity plan with recovery targets.",
        "An audit-readiness check that states openly what is still missing before certification.",
      ],
    },
  },
  {
    id: "ovasjo",
    art: "target",
    color: "violet",
    tags: ["Kali Linux", "Nmap", "Metasploit", "Hashcat"],
    links: [
      [
        "Pyydä raportti sähköpostilla",
        "Request the report by email",
        "mailto:" + MAIL + "?subject=OvasjoChallenge",
      ],
    ],
    fi: {
      title: "OvasjoChallenge-penetraatiotestaus",
      type: "Yksilötyö · JAMK 2026",
      score: "30/30",
      desc: "Testasin harjoituskohteen ilman ennakkotietoja ja etenin verkkoskannauksesta pääkäyttäjän oikeuksiin.",
      start:
        "Black box -testi luvallisessa laboratorioympäristössä. Sain vain kohdeverkon, en tunnuksia tai dokumentaatiota.",
      part: ["Tein testauksen ja raportin yksin."],
      results: [
        "Ketjutin useita konfiguraatiovirheitä ja sain kohteeseen pääkäyttäjän oikeudet.",
        "Löysin kaikkiaan seitsemän lippua eli tehtävän tarkistuspistettä.",
        "Kirjasin myös umpikujat ja skannerin havainnot, joita en pystynyt vahvistamaan.",
        "Raportti on saatavilla pyynnöstä. En julkaise sitä, koska kohdetta käytetään yhä opetuksessa.",
      ],
    },
    en: {
      title: "OvasjoChallenge penetration test",
      type: "Individual work · JAMK 2026",
      score: "30/30",
      desc: "I assessed a lab system without prior knowledge of its configuration, progressing from a network scan to root access.",
      start:
        "A black-box test in an authorised lab. I was given only the target network, no credentials or documentation.",
      part: ["I conducted the assessment and wrote the report independently."],
      results: [
        "I chained several configuration errors and gained root access to the target.",
        "I found seven flags, the checkpoints of the exercise.",
        "I also recorded dead ends and scanner results that I could not confirm.",
        "The report is available on request. It is not published because the target is still used in teaching.",
      ],
    },
  },
  {
    id: "vuln-scanner",
    art: "bars",
    tags: ["Python", "FastAPI", "SQLite", "httpx"],
    links: [["Koodi GitHubissa", "Code on GitHub", "https://github.com/NullHead87/Vuln-Scanner"]],
    fi: {
      title: "Vulnerability Scanner API",
      type: "Oma projekti · kehitteillä",
      score: "",
      desc: "Kehitän rajapintaa ja selainkäyttöliittymää verkkosivustojen tietoturva-asetusten tarkistamiseen.",
      start:
        "Halusin työkalun, joka kokoaa sivuston perustarkistukset yhteen raporttiin ja selittää havainnot.",
      part: ["Oma projektini. Osa ominaisuuksista on vielä kesken."],
      results: [
        "Tarkistaa muun muassa HTTP-otsakkeet, TLS-varmenteen, evästeet, uudelleenohjaukset ja sähköpostin DNS-tietueet.",
        "Tallentaa tulokset SQLite-tietokantaan ja tekee niistä PDF-raportin.",
        "Tarkoitettu vain luvalliseen testaukseen.",
      ],
    },
    en: {
      title: "Vulnerability Scanner API",
      type: "Personal project · in development",
      score: "",
      desc: "I’m developing an API and a browser interface for checking website security settings.",
      start:
        "I wanted a tool that collects the basic checks of a site into one report and explains the findings.",
      part: ["My own project. Some features are still unfinished."],
      results: [
        "Checks HTTP headers, the TLS certificate, cookies, redirects and email DNS records, among others.",
        "Stores results in SQLite and creates a PDF report.",
        "Intended for authorised testing only.",
      ],
    },
  },
  {
    id: "owasp-toolkit",
    art: "code",
    color: "violet",
    tags: ["JavaScript", "OWASP Top 10", "CTF"],
    links: [["Koodi GitHubissa", "Code on GitHub", "https://github.com/NullHead87/OWASP-Toolkit"]],
    fi: {
      title: "OWASP Security Toolkit ja CTF Lab",
      type: "Oma projekti",
      score: "",
      desc: "Selaimessa ilman asennusta toimiva työkalupakki web-tietoturvan harjoitteluun sekä 12 tehtävän harjoitusalusta.",
      start:
        "Harjoittelussa tarvitsee monta pientä työkalua. Kokosin ne yhteen tiedostoon, joka toimii myös ilman verkkoyhteyttä.",
      part: ["Oma projektini."],
      results: [
        "Muun muassa koodaus- ja tiivistetyökalut, JWT-analysaattori ja vastausotsakkeiden tarkistus.",
        "Harjoitusalustalla on 12 tehtävää neljällä vaikeustasolla ja pisteytys.",
      ],
    },
    en: {
      title: "OWASP Security Toolkit and CTF Lab",
      type: "Personal project",
      score: "",
      desc: "A toolkit for practising web security that runs in the browser without installation, plus a lab with 12 challenges.",
      start: "Practice calls for many small tools. I collected them in one file that also works offline.",
      part: ["My own project."],
      results: [
        "Includes encoding and hashing tools, a JWT analyser and a response header check.",
        "The lab has 12 scored challenges on four levels of difficulty.",
      ],
    },
  },
];

/* Muut työnäytteet */
const more = [
  [
    "demos/backend/",
    "Backend-sovellukset",
    "Kolme Node.js-sovellusta: kirjautuminen, käyttäjäroolit, MongoDB ja PostgreSQL. Katso pyynnöt, vastaukset ja näkymät selaimessa ilman asennusta.",
    "Backend applications",
    "Three Node.js applications: login, user roles, MongoDB and PostgreSQL. See the requests, responses and views in the browser, no installation needed.",
  ],
  [
    "demos/fuel-tracker/",
    "Fuel Tracker",
    "Tankkauspäiväkirja, joka laskee kulutuksen ja piirtää siitä kuvaajan. React ja Redux Toolkit. Kokeile selaimessa suomeksi tai englanniksi.",
    "Fuel Tracker",
    "A refuelling log that calculates and charts consumption. React and Redux Toolkit. Try it in Finnish or English in your browser.",
  ],
  [
    REPO + "powershell",
    "PowerShell ja käyttäjähallinta",
    "Paikallisten Windows-käyttäjien luonti CSV-tiedostosta ja käyttäjätilien tarkastusraportti. Luontia voi kokeilla WhatIf-tilassa.",
    "PowerShell account management",
    "Create local Windows accounts from a CSV file and export an account review report. Preview account creation with WhatIf.",
  ],
  [
    REPO + "cryptography",
    "Satunnaisuus ja entropia",
    "Yksilötyö salausmenetelmien kurssilla: miksi tasaiselta näyttävä bittijono voi silti olla arvattavissa. Mukana Python-simulaatio. Täydet 20 pistettä.",
    "Randomness and entropy",
    "Individual work on a cryptography course: why bits that look evenly distributed can still be guessed. Includes a Python simulation. Full marks (20/20). Report in Finnish.",
  ],
  [
    "projects/ecsp1/",
    "ECSP1-projektisuunnitelma",
    "Projektipäällikön rooli harjoitusprojektissa: verkkokauppa-alustan aikataulu, 1 240 tunnin työmääräarvio, budjetti, riskit ja vaatimukset selattavana sivustona, englanniksi. Täydet pisteet.",
    "ECSP1 project plan",
    "Project manager role in a course simulation: schedule, a 1,240-hour effort estimate, budget, risks and requirements for an e-commerce platform, in an online report. Full marks.",
  ],
];
