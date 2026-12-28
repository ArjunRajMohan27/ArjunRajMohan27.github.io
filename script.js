/* =====================================================================
 * Portfolio Interactive Script — Arjun Raj Mohan
 * Bilingual (ID/EN), Dark/Light theme, Filters, Search, Modal & Toast
 * ===================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  let lang = localStorage.getItem("arjun_portfolio_lang") || "id";
  let theme = localStorage.getItem("arjun_portfolio_theme") || "light";
  let expFilter = "all";
  let projFilter = "all";
  let searchQuery = "";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function t(val) {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val[lang] || val.id || "";
  }

  function fileUrl(filename) {
    return "../" + encodeURIComponent(filename);
  }

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ================= Custom Illustrative SVG Previews ================= */
  function renderVisualSvg(type) {
    switch (type) {
      case "sld":
        return `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="gSld" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0c4a6e"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs>
          <rect width="420" height="180" fill="url(#gSld)"/>
          <g opacity="0.14" stroke="#fff" stroke-width="1">
            <path d="M0 30h420M0 60h420M0 90h420M0 120h420M0 150h420M40 0v180M100 0v180M160 0v180M220 0v180M280 0v180M340 0v180M400 0v180"/>
          </g>
          <rect x="24" y="24" width="372" height="132" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.22)"/>
          <line x1="65" y1="90" x2="355" y2="90" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="150" y1="90" x2="150" y2="52" stroke="#38bdf8" stroke-width="2.5"/>
          <line x1="250" y1="90" x2="250" y2="128" stroke="#38bdf8" stroke-width="2.5"/>
          <line x1="315" y1="90" x2="315" y2="56" stroke="#38bdf8" stroke-width="2.5"/>
          <circle cx="65" cy="90" r="10" fill="#fde047"/>
          <circle cx="150" cy="52" r="9" fill="#0f172a" stroke="#fff" stroke-width="2.5"/>
          <rect x="200" y="79" width="22" height="22" rx="4" fill="#ef4444" stroke="#fff" stroke-width="2"/>
          <circle cx="250" cy="128" r="9" fill="#22c55e" stroke="#fff" stroke-width="2.5"/>
          <polygon points="315,44 326,64 304,64" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
          <circle cx="355" cy="90" r="8" fill="#fff"/>
          <text x="165" y="56" fill="#e0f2fe" font-family="monospace" font-size="10" font-weight="700">GRD-01 · 100kVA</text>
          <text x="265" y="132" fill="#e0f2fe" font-family="monospace" font-size="10" font-weight="700">GRD-08 · 160kVA</text>
          <text x="172" y="114" fill="#fde68a" font-family="monospace" font-size="9">A3CS 150 · 20 kV</text>
          <text x="38" y="143" fill="rgba(255,255,255,0.75)" font-family="monospace" font-size="9">15 SVG FEEDERS · 2.438 INDEX</text>
        </svg>`;
      case "spkl":
        return `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="gSpkl" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#2563eb"/></linearGradient></defs>
          <rect width="420" height="180" fill="url(#gSpkl)"/>
          <rect x="44" y="28" width="332" height="124" rx="12" fill="#fff" opacity="0.96"/>
          <rect x="44" y="28" width="332" height="28" rx="12" fill="#1e40af"/>
          <rect x="44" y="44" width="332" height="12" fill="#1e40af"/>
          <circle cx="62" cy="42" r="4" fill="#fde047"/>
          <rect x="74" y="38" width="110" height="8" rx="4" fill="rgba(255,255,255,0.85)"/>
          <rect x="60" y="68" width="68" height="34" rx="7" fill="#fef3c7"/>
          <rect x="136" y="68" width="68" height="34" rx="7" fill="#d1fae5"/>
          <rect x="212" y="68" width="68" height="34" rx="7" fill="#fee2e2"/>
          <rect x="288" y="68" width="72" height="34" rx="7" fill="#e0f2fe"/>
          <text x="94" y="88" text-anchor="middle" fill="#b45309" font-family="sans-serif" font-size="11" font-weight="800">PENDING</text>
          <text x="170" y="88" text-anchor="middle" fill="#047857" font-family="sans-serif" font-size="11" font-weight="800">APPROVED</text>
          <text x="246" y="88" text-anchor="middle" fill="#b91c1c" font-family="sans-serif" font-size="11" font-weight="800">REJECTED</text>
          <text x="324" y="88" text-anchor="middle" fill="#0369a1" font-family="sans-serif" font-size="11" font-weight="800">TOTAL HRS</text>
          <rect x="60" y="114" width="300" height="10" rx="5" fill="#e2e8f0"/>
          <rect x="60" y="130" width="240" height="10" rx="5" fill="#e2e8f0"/>
          <rect x="308" y="128" width="52" height="14" rx="7" fill="#10b981"/>
        </svg>`;
      case "trafo":
        return `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="gTrafo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#0369a1"/></linearGradient></defs>
          <rect width="420" height="180" fill="url(#gTrafo)"/>
          <rect x="68" y="24" width="204" height="132" rx="11" fill="#fff"/>
          <rect x="84" y="40" width="120" height="9" rx="4" fill="#0f172a"/>
          <rect x="84" y="60" width="76" height="22" rx="6" fill="#0369a1"/>
          <rect x="168" y="60" width="76" height="22" rx="6" fill="#e2e8f0"/>
          <text x="122" y="75" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="10" font-weight="700">✓ YA</text>
          <text x="206" y="75" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="10" font-weight="700">TDK</text>
          <rect x="84" y="92" width="76" height="22" rx="6" fill="#e2e8f0"/>
          <rect x="168" y="92" width="76" height="22" rx="6" fill="#334155"/>
          <text x="122" y="107" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="10" font-weight="700">YA</text>
          <text x="206" y="107" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="10" font-weight="700">✓ TDK</text>
          <rect x="84" y="128" width="172" height="8" rx="4" fill="#e2e8f0"/>
          <rect x="84" y="128" width="126" height="8" rx="4" fill="#10b981"/>
          <rect x="288" y="38" width="74" height="104" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
          <text x="325" y="72" text-anchor="middle" fill="#92400e" font-family="monospace" font-size="12" font-weight="800">PDF A4</text>
          <text x="325" y="90" text-anchor="middle" fill="#b45309" font-family="monospace" font-size="9">26 CHECKS</text>
          <rect x="300" y="102" width="50" height="18" rx="4" fill="#f59e0b"/>
          <text x="325" y="114" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="8.5" font-weight="800">SPLN 64</text>
        </svg>`;
      case "invoice":
        return `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="gInv" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#134e4a"/><stop offset="100%" stop-color="#0d9488"/></linearGradient></defs>
          <rect width="420" height="180" fill="url(#gInv)"/>
          <rect x="92" y="20" width="236" height="140" rx="10" fill="#fff"/>
          <rect x="110" y="36" width="84" height="12" rx="4" fill="#0f766e"/>
          <rect x="242" y="36" width="68" height="18" rx="9" fill="#d1fae5"/>
          <text x="276" y="49" text-anchor="middle" fill="#047857" font-family="monospace" font-size="9" font-weight="800">LUNAS</text>
          <line x1="110" y1="64" x2="310" y2="64" stroke="#e2e8f0" stroke-width="1.5"/>
          <rect x="110" y="76" width="120" height="8" rx="4" fill="#cbd5e1"/>
          <rect x="252" y="76" width="58" height="8" rx="4" fill="#94a3b8"/>
          <rect x="110" y="94" width="102" height="8" rx="4" fill="#cbd5e1"/>
          <rect x="252" y="94" width="58" height="8" rx="4" fill="#94a3b8"/>
          <rect x="110" y="112" width="134" height="8" rx="4" fill="#cbd5e1"/>
          <rect x="252" y="112" width="58" height="8" rx="4" fill="#94a3b8"/>
          <rect x="110" y="130" width="200" height="18" rx="5" fill="#f0fdfa"/>
          <text x="120" y="142" fill="#0f766e" font-family="monospace" font-size="9" font-weight="700">RAB + PPN + TERBILANG</text>
        </svg>`;
      case "4dx":
        return `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="g4dx" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#312e81"/><stop offset="100%" stop-color="#4f46e5"/></linearGradient></defs>
          <rect width="420" height="180" fill="url(#g4dx)"/>
          <rect x="42" y="30" width="102" height="120" rx="10" fill="rgba(255,255,255,0.95)"/>
          <rect x="159" y="30" width="102" height="120" rx="10" fill="rgba(255,255,255,0.95)"/>
          <rect x="276" y="30" width="102" height="120" rx="10" fill="rgba(255,255,255,0.95)"/>
          <text x="93" y="54" text-anchor="middle" fill="#312e81" font-family="monospace" font-size="10" font-weight="800">LM-1</text>
          <rect x="60" y="68" width="66" height="24" rx="12" fill="#d1fae5"/>
          <text x="93" y="84" text-anchor="middle" fill="#047857" font-family="sans-serif" font-size="11" font-weight="800">WIN</text>
          <rect x="56" y="106" width="74" height="8" rx="4" fill="#e2e8f0"/><rect x="56" y="106" width="66" height="8" rx="4" fill="#10b981"/>
          <text x="93" y="132" text-anchor="middle" fill="#64748b" font-family="monospace" font-size="9">08:00 PAGI</text>
          <text x="210" y="54" text-anchor="middle" fill="#312e81" font-family="monospace" font-size="10" font-weight="800">LM-3</text>
          <rect x="177" y="68" width="66" height="24" rx="12" fill="#d1fae5"/>
          <text x="210" y="84" text-anchor="middle" fill="#047857" font-family="sans-serif" font-size="11" font-weight="800">WIN</text>
          <rect x="173" y="106" width="74" height="8" rx="4" fill="#e2e8f0"/><rect x="173" y="106" width="58" height="8" rx="4" fill="#10b981"/>
          <text x="210" y="132" text-anchor="middle" fill="#64748b" font-family="monospace" font-size="9">12:00 SIANG</text>
          <text x="327" y="54" text-anchor="middle" fill="#312e81" font-family="monospace" font-size="10" font-weight="800">WA AUTO</text>
          <rect x="294" y="68" width="66" height="24" rx="12" fill="#fef3c7"/>
          <text x="327" y="84" text-anchor="middle" fill="#b45309" font-family="sans-serif" font-size="10" font-weight="800">DRAFT</text>
          <rect x="290" y="106" width="74" height="8" rx="4" fill="#e2e8f0"/><rect x="290" y="106" width="46" height="8" rx="4" fill="#f59e0b"/>
          <text x="327" y="132" text-anchor="middle" fill="#64748b" font-family="monospace" font-size="9">18:00 SORE</text>
        </svg>`;
      case "sdn":
        return `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="gSdn" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>
          <rect width="420" height="180" fill="url(#gSdn)"/>
          <g stroke="#38bdf8" stroke-width="2.2" opacity="0.85">
            <line x1="90" y1="90" x2="210" y2="90"/>
            <line x1="210" y1="90" x2="328" y2="42"/>
            <line x1="210" y1="90" x2="328" y2="74"/>
            <line x1="210" y1="90" x2="328" y2="106"/>
            <line x1="210" y1="90" x2="328" y2="138"/>
          </g>
          <line x1="210" y1="36" x2="210" y2="72" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4 3"/>
          <rect x="170" y="16" width="80" height="22" rx="6" fill="#7c3aed"/>
          <text x="210" y="31" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9.5" font-weight="700">RYU CTRL</text>
          <rect x="50" y="72" width="60" height="36" rx="8" fill="#0ea5e9"/>
          <text x="80" y="94" text-anchor="middle" fill="#0f172a" font-family="monospace" font-size="10" font-weight="800">CLIENT</text>
          <rect x="180" y="70" width="60" height="40" rx="8" fill="#1e40af" stroke="#38bdf8" stroke-width="2"/>
          <text x="210" y="94" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9.5" font-weight="700">OVS</text>
          <rect x="318" y="30" width="58" height="22" rx="5" fill="#10b981"/><text x="347" y="45" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9" font-weight="700">SRV 1</text>
          <rect x="318" y="63" width="58" height="22" rx="5" fill="#10b981"/><text x="347" y="78" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9" font-weight="700">SRV 2</text>
          <rect x="318" y="95" width="58" height="22" rx="5" fill="#10b981"/><text x="347" y="110" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9" font-weight="700">SRV 3</text>
          <rect x="318" y="128" width="58" height="22" rx="5" fill="#10b981"/><text x="347" y="143" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9" font-weight="700">SRV 4</text>
          <text x="210" y="160" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9.5">MININET · OPENFLOW · ROUND ROBIN</text>
        </svg>`;
      case "iot":
        return `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="gIot" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7c2d12"/><stop offset="100%" stop-color="#ea580c"/></linearGradient></defs>
          <rect width="420" height="180" fill="url(#gIot)"/>
          <rect x="54" y="44" width="128" height="92" rx="12" fill="#0f172a" stroke="rgba(255,255,255,0.25)"/>
          <text x="118" y="76" text-anchor="middle" fill="#38bdf8" font-family="monospace" font-size="11" font-weight="800">ESP8266</text>
          <text x="118" y="95" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9">RTC DS3231</text>
          <text x="118" y="112" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-size="9">HC-SR04 + SERVO</text>
          <path d="M196 90 Q222 66 248 90" fill="none" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M204 102 Q222 86 240 102" fill="none" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="222" cy="112" r="4" fill="#fde68a"/>
          <rect x="262" y="28" width="104" height="124" rx="16" fill="#fff"/>
          <rect x="276" y="46" width="76" height="22" rx="6" fill="#10b981"/>
          <text x="314" y="61" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="9.5" font-weight="800">BLYNK CLOUD</text>
          <rect x="276" y="78" width="76" height="26" rx="6" fill="#f1f5f9"/>
          <text x="314" y="95" text-anchor="middle" fill="#0f172a" font-family="monospace" font-size="10" font-weight="700">07·12·16h</text>
          <rect x="276" y="114" width="76" height="22" rx="11" fill="#ea580c"/>
          <text x="314" y="129" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="9" font-weight="800">FEED NOW</text>
        </svg>`;
      case "fiber":
        return `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="gFib" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs>
          <rect width="420" height="180" fill="url(#gFib)"/>
          <path d="M24 90 C100 35, 160 145, 240 85 S340 45, 396 90" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
          <path d="M24 90 C100 35, 160 145, 240 85 S340 45, 396 90" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="10 8" opacity="0.85"/>
          <rect x="44" y="114" width="72" height="32" rx="8" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.3)"/>
          <text x="80" y="134" text-anchor="middle" fill="#fff" font-family="monospace" font-size="11" font-weight="800">OTB</text>
          <rect x="174" y="34" width="72" height="32" rx="8" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.3)"/>
          <text x="210" y="54" text-anchor="middle" fill="#fff" font-family="monospace" font-size="11" font-weight="800">ODP</text>
          <rect x="304" y="114" width="72" height="32" rx="8" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.3)"/>
          <text x="340" y="134" text-anchor="middle" fill="#fff" font-family="monospace" font-size="11" font-weight="800">ROSET</text>
          <circle cx="210" cy="98" r="7" fill="#f43f5e"/><circle cx="210" cy="98" r="14" fill="#f43f5e" opacity="0.25"/>
        </svg>`;
      default:
        return `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="gElec" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#064e3b"/><stop offset="100%" stop-color="#047857"/></linearGradient></defs>
          <rect width="420" height="180" fill="url(#gElec)"/>
          <g opacity="0.16" stroke="#a7f3d0" stroke-width="1">
            <path d="M0 45h420M0 90h420M0 135h420M70 0v180M140 0v180M210 0v180M280 0v180M350 0v180"/>
          </g>
          <path d="M24 90 Q59 24, 94 90 T164 90 T234 90 T304 90 T374 90" fill="none" stroke="#34d399" stroke-width="3.5" stroke-linecap="round"/>
          <polyline points="24,132 64,132 64,108 104,108 104,132 144,132 144,108 184,108 184,132 224,132" fill="none" stroke="#fde047" stroke-width="2" opacity="0.8"/>
          <text x="210" y="158" text-anchor="middle" fill="#d1fae5" font-family="monospace" font-size="10" font-weight="700">OSCILLOSCOPE · OHM · RC · IC 555/4017</text>
        </svg>`;
    }
  }

  function renderSkillIcon(name) {
    const icons = {
      code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      network: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><line x1="12" y1="8" x2="5" y2="16"/><line x1="12" y1="8" x2="19" y2="16"/></svg>`,
      cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
      chart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`
    };
    return icons[name] || icons.code;
  }

  /* ================= Renderers ================= */
  function applyI18n() {
    const dict = DATA.i18n[lang];
    $$("[data-i18n]").forEach((el) => {
      const val = getByPath(dict, el.getAttribute("data-i18n"));
      if (typeof val === "string") el.textContent = val;
    });
    $("#projectSearch").placeholder = dict.projects.searchPlaceholder;
    $("#langToggle").textContent = lang === "id" ? "EN" : "ID";
    $("#heroLoc").textContent = t(DATA.profile.location);
    document.documentElement.lang = lang;

    // Hero stats
    $("#heroStats").innerHTML = dict.hero.stats
      .map(
        (s) => `
      <div class="stat-item">
        <span class="stat-val">${escapeHtml(s.value)}</span>
        <span class="stat-lbl">${escapeHtml(s.label)}</span>
      </div>`
      )
      .join("");

    // Values
    $("#valuesGrid").innerHTML = dict.about.values
      .map(
        (v) => `
      <div class="value-card">
        <h4>${escapeHtml(v.title)}</h4>
        <p>${escapeHtml(v.desc)}</p>
      </div>`
      )
      .join("");

    // Education
    $("#eduList").innerHTML = dict.about.eduItems
      .map(
        (e) => `
      <div class="edu-item">
        <div class="edu-period">${escapeHtml(e.period)}</div>
        <div class="edu-school">${escapeHtml(e.school)}</div>
        <div class="edu-degree">${escapeHtml(e.degree)}</div>
        <div class="edu-note">${escapeHtml(e.note)}</div>
      </div>`
      )
      .join("");

    // Exp tabs
    $$("#expTabs .tab-btn").forEach((btn) => {
      const key = btn.getAttribute("data-exp-filter");
      btn.textContent = dict.experience.tabs[key];
      btn.classList.toggle("active", key === expFilter);
    });

    $("#expFootnote").textContent =
      lang === "id"
        ? ""
        : "";

    // Project filters
    const filterKeys = Object.keys(dict.projects.filters);
    $("#projectFilters").innerHTML = filterKeys
      .map(
        (k) => `
      <button type="button" class="filter-btn ${projFilter === k ? "active" : ""}" data-proj-filter="${k}">
        ${escapeHtml(dict.projects.filters[k])}
      </button>`
      )
      .join("");

    $$("#projectFilters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        projFilter = btn.getAttribute("data-proj-filter");
        $$("#projectFilters .filter-btn").forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-proj-filter") === projFilter)
        );
        renderProjects();
      });
    });

    $("#projectsExtraNote").textContent = dict.projects.extraNote;

    // Footer
    $("#footerText").textContent = `© 2026 ${DATA.profile.name} · ${dict.footer.note}`;

    renderExperience();
    renderProjects();
    renderSkills();
    renderCerts();
    renderContactList();
  }

  function renderExperience() {
    const items = DATA.experience.filter((item) => expFilter === "all" || item.type === expFilter);
    $("#expList").innerHTML = items
      .map(
        (e) => `
      <article class="exp-card">
        <div class="exp-top">
          <div>
            <h3 class="exp-org">${escapeHtml(e.org)}</h3>
            <p class="exp-role">${escapeHtml(t(e.role))}</p>
          </div>
          <div class="exp-meta">
            <span class="exp-period">${escapeHtml(t(e.period))}</span>
            <span class="pill pill-${e.badgeStyle}">${escapeHtml(t(e.badge))}</span>
          </div>
        </div>
        <div class="exp-loc">${escapeHtml(t(e.location))}</div>
        <p class="exp-summary">${escapeHtml(t(e.summary))}</p>
        <ul class="exp-bullets">
          ${t(e.bullets).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  function renderProjects() {
    const q = searchQuery.trim().toLowerCase();
    const dict = DATA.i18n[lang];
    const items = DATA.projects.filter((p) => {
      const catOk = projFilter === "all" || p.category === projFilter;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [
        t(p.title),
        t(p.shortDesc),
        t(p.badge),
        p.stack.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (!items.length) {
      $("#projectsGrid").innerHTML = `<div class="empty-state">${escapeHtml(dict.projects.empty)}</div>`;
      return;
    }

    $("#projectsGrid").innerHTML = items
      .map(
        (p) => `
      <article class="project-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="${escapeHtml(t(p.title))}">
        <div class="project-thumb">
          ${renderVisualSvg(p.visual)}
          <span class="project-badge-overlay">${escapeHtml(t(p.badge))}</span>
          <span class="project-year-overlay">${escapeHtml(p.year)}</span>
        </div>
        <div class="project-body">
          <h3>${escapeHtml(t(p.title))}</h3>
          <p class="project-desc">${escapeHtml(t(p.shortDesc))}</p>
          <div class="project-metrics">
            ${p.metrics
              .map(
                (m) => `
              <div>
                <div class="pm-val">${escapeHtml(m.val)}</div>
                <div class="pm-lbl">${escapeHtml(t(m.lbl))}</div>
              </div>`
              )
              .join("")}
          </div>
          <div class="tag-row">
            ${p.stack.slice(0, 3).map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")}
            ${p.stack.length > 3 ? `<span class="tag">+${p.stack.length - 3}</span>` : ""}
          </div>
          <div class="project-footer">
            <span>${escapeHtml(dict.projects.viewDetail)}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </div>
        </div>
      </article>`
      )
      .join("");

    $$("#projectsGrid .project-card").forEach((card) => {
      const open = () => openModal(card.getAttribute("data-project-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          open();
        }
      });
    });
  }

  function renderSkills() {
    $("#skillsGrid").innerHTML = DATA.skills
      .map(
        (g) => `
      <div class="skill-card">
        <div class="skill-card-head">
          <div class="skill-icon">${renderSkillIcon(g.icon)}</div>
          <h3>${escapeHtml(t(g.group))}</h3>
        </div>
        <div class="skill-chips">
          ${g.items.map((i) => `<span class="skill-chip">${escapeHtml(i)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  function renderCerts() {
    const dict = DATA.i18n[lang];
    $("#certsGrid").innerHTML = DATA.certificates
      .map(
        (c) => `
      <article class="cert-card" data-accent="${c.accent}">
        <div class="cert-issuer">${escapeHtml(c.issuer)}</div>
        <h3>${escapeHtml(c.title)}</h3>
        <p class="cert-sub">${escapeHtml(t(c.sub))}</p>
        <div class="cert-meta">
          <span>${escapeHtml(c.date)}</span>
          ${c.hours ? `<span>· ${escapeHtml(c.hours)}</span>` : ""}
          <span>· ${escapeHtml(c.id)}</span>
        </div>
        <div class="cert-actions">
          ${c.verifyUrl ? `<a href="${c.verifyUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">${escapeHtml(dict.certs.verifyBtn)} ↗</a>` : `<span class="tag">${lang === "id" ? "Sertifikat Tersimpan" : "Credential on File"}</span>`}
        </div>
      </article>`
      )
      .join("");
  }

  function renderContactList() {
    const p = DATA.profile;
    $("#contactList").innerHTML = `
      <a class="contact-item" href="mailto:${p.email}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
        <span><small>Email</small>${escapeHtml(p.email)}</span>
      </a>
      <a class="contact-item" href="tel:${p.phoneRaw}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span><small>Telepon / WhatsApp</small>${escapeHtml(p.phone)}</span>
      </a>
      <a class="contact-item" href="${p.linkedin}" target="_blank" rel="noopener">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
        <span><small>LinkedIn</small>linkedin.com/in/arjunraj-mohan</span>
      </a>
      <a class="contact-item" href="${p.instagram}" target="_blank" rel="noopener">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
        <span><small>Instagram</small>${escapeHtml(p.instagramHandle)}</span>
      </a>`;
  }

  /* ================= Modal ================= */
  function openModal(id) {
    const p = DATA.projects.find((x) => x.id === id);
    if (!p) return;
    const dict = DATA.i18n[lang];

    const visual = $("#modalVisual");
    const closeBtn = $("#modalClose");
    visual.innerHTML = renderVisualSvg(p.visual);
    visual.appendChild(closeBtn);

    $("#modalContent").innerHTML = `
      <div class="modal-header-row">
        <span class="pill pill-neutral">${escapeHtml(t(p.badge))}</span>
        <span class="tag">${escapeHtml(p.year)}</span>
      </div>
      <h2 id="modalTitle">${escapeHtml(t(p.title))}</h2>
      <p class="modal-lead">${escapeHtml(t(p.shortDesc))}</p>

      <div class="modal-metrics">
        ${p.metrics
          .map(
            (m) => `
          <div class="modal-metric-box">
            <strong>${escapeHtml(m.val)}</strong>
            <span>${escapeHtml(t(m.lbl))}</span>
          </div>`
          )
          .join("")}
      </div>

      <div class="modal-section">
        <h4>${escapeHtml(dict.modal.role)}</h4>
        <p>${escapeHtml(t(p.role))}</p>
      </div>

      <div class="modal-section">
        <h4>${escapeHtml(dict.modal.highlights)}</h4>
        <ul>
          ${t(p.highlights).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-section">
        <h4>${escapeHtml(dict.modal.stack)}</h4>
        <div class="tag-row">
          ${p.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")}
        </div>
      </div>

      <div class="modal-section" style="margin-bottom:0">
        <h4>${lang === "id" ? "Dokumentasi &amp; Lampiran" : "Documentation &amp; Artifacts"}</h4>
        <p style="font-size:0.86rem;color:var(--text-muted)">${lang === "id"
          ? "Manual book, presentasi, dan arsip kode proyek tersedia berdasarkan permintaan (tidak diunggah ke hosting publik demi menjaga kerahasiaan data internal instansi)."
          : "User manuals, slide decks, and source archives are available upon request (withheld from public hosting to protect internal organizational data)."}</p>
      </div>`;

    $("#projectModal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    $("#projectModal").classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ================= Theme & Toast ================= */
  function applyTheme(next) {
    theme = next;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("arjun_portfolio_theme", theme);
    $("#themeIcon").innerHTML =
      theme === "dark"
        ? `<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>`
        : `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
  }

  let toastTimer;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  /* ================= Init & Events ================= */
  function init() {
    applyTheme(theme);
    applyI18n();

    $("#langToggle").addEventListener("click", () => {
      lang = lang === "id" ? "en" : "id";
      localStorage.setItem("arjun_portfolio_lang", lang);
      applyI18n();
    });

    $("#themeToggle").addEventListener("click", () => {
      applyTheme(theme === "light" ? "dark" : "light");
    });

    $("#menuToggle").addEventListener("click", () => {
      $("#navLinks").classList.toggle("open");
    });

    $$("#navLinks a").forEach((a) => {
      a.addEventListener("click", () => $("#navLinks").classList.remove("open"));
    });

    $$("#expTabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        expFilter = btn.getAttribute("data-exp-filter");
        $$("#expTabs .tab-btn").forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-exp-filter") === expFilter)
        );
        renderExperience();
      });
    });

    $("#projectSearch").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProjects();
    });

    $("#modalClose").addEventListener("click", closeModal);
    $("#projectModal").addEventListener("click", (e) => {
      if (e.target.id === "projectModal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    $("#copyEmailBtn").addEventListener("click", async () => {
      const msg = DATA.i18n[lang].contact.copied;
      try {
        await navigator.clipboard.writeText(DATA.profile.email);
        showToast(msg);
      } catch {
        const tmp = document.createElement("input");
        tmp.value = DATA.profile.email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
        showToast(msg);
      }
    });

    // Scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    $$(".reveal").forEach((el) => observer.observe(el));

    // Active nav highlight on scroll
    const sections = $$("main section[id]");
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY + 120;
        let current = "";
        sections.forEach((sec) => {
          if (sec.offsetTop <= y) current = sec.id;
        });
        $$("#navLinks a").forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
        });
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", init);
})();
